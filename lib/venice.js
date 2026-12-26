// Shared Venice AI client used by server.js, the Netlify functions and the scripts.
// Zero dependencies — relies on the global fetch available in Node 18+.

const { findBias, biases } = require('./data');
const { biasImagePrompt, scenarioImagePrompt } = require('./image-prompts');
const { mentorSystemPrompt, finderSystemPrompt } = require('./mentor');

const API_BASE = (process.env.VENICE_API_BASE || 'https://api.venice.ai/api/v1').replace(/\/+$/, '');

function list(envValue, fallback) {
    return String(envValue || fallback).split(',').map(s => s.trim()).filter(Boolean);
}

// Models are tried in order. The next one is used when Venice rejects the previous
// (unknown / retired / Pro-only model) or when it answers with nothing usable.
const TEXT_MODELS = () => list(process.env.VENICE_TEXT_MODEL, 'claude-haiku-5-5,qwen-3-7-plus,default');
const IMAGE_MODELS = () => list(process.env.VENICE_IMAGE_MODEL, 'nano-banana-2,z-image-turbo');

const LIMITS = { maxMessages: 24, maxChars: 24000, maxTokens: 2400 };

class VeniceError extends Error {
    constructor(status, message, code) {
        super(message);
        this.status = status;
        this.code = code || 'VENICE_ERROR';
    }
}

// Pick the key: a learner's own key (BYOK header) wins, then the server's env key.
function resolveKey(headers) {
    const h = headers || {};
    const byok = String(h['x-venice-key'] || h['X-Venice-Key'] || '').trim();
    const key = byok || String(process.env.VENICE_API_KEY || '').trim();
    return { key, source: byok ? 'user' : (key ? 'server' : 'none') };
}

function requireKey(key) {
    if (!key) {
        throw new VeniceError(401,
            'No Venice API key is available. Add your own key in the app, or set VENICE_API_KEY on the server.',
            'NO_KEY');
    }
}

// A failed attempt worth retrying with the next model in the list.
function isModelProblem(status, bodyText) {
    if (status === 402 || status === 429 || status >= 500) return false;
    if (status === 404) return true;
    if (status === 400 || status === 401 || status === 403) {
        return /model|not found|not available|unsupported|pro\b|parameter|invalid/i.test(bodyText || '');
    }
    return false;
}

function upstream(path, key, body, signal) {
    return fetch(API_BASE + path, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: body.stream ? 'text/event-stream' : 'application/json' },
        body: JSON.stringify(body),
        signal
    });
}

function errorMessage(j, fallback) {
    let m = j && ((j.error && (j.error.message || j.error)) || j.message || j.details);
    if (m && typeof m !== 'string') m = JSON.stringify(m);
    return (m || fallback || 'Venice request failed').slice(0, 500);
}

async function readError(res) {
    const text = await res.text().catch(() => '');
    let message = text;
    try { message = errorMessage(JSON.parse(text), text); } catch (_) { /* plain text */ }
    return { text, message: (message || res.statusText || 'Venice request failed').slice(0, 500) };
}

function friendly(status, message) {
    if (status === 401) return new VeniceError(401, 'Venice rejected the API key. Check the key and try again.', 'BAD_KEY');
    if (status === 402) return new VeniceError(402, 'The Venice account is out of credits.', 'NO_CREDITS');
    if (status === 429) return new VeniceError(429, 'Venice is rate-limiting requests. Wait a moment and try again.', 'RATE_LIMITED');
    return new VeniceError(status, message);
}

// --- Chat -------------------------------------------------------------------

const textOf = c => typeof c === 'string' ? c
    : Array.isArray(c) ? c.map(p => (p && (p.text || (typeof p === 'string' ? p : ''))) || '').join('') : '';

const stripThinking = s => String(s || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/^[\s\S]*?<\/think>/, '').replace(/<think>[\s\S]*$/, '');

function sanitizeChat(input) {
    const body = input && typeof input === 'object' ? input : {};
    const raw = Array.isArray(body.messages) ? body.messages : [];
    const bias = body.biasId != null ? findBias(body.biasId) : null;
    if (body.biasId != null && !bias) throw new VeniceError(404, 'Unknown bias id.', 'NOT_FOUND');

    let messages = raw
        .filter(m => m && ['system', 'user', 'assistant'].includes(m.role) && textOf(m.content).trim())
        .map(m => ({ role: m.role, content: textOf(m.content) }));
    // With a biasId the server owns the system prompt, built from the full chapter.
    const find = !bias && body.mode === 'find';
    if (bias || find) messages = messages.filter(m => m.role !== 'system');
    messages = messages.slice(-LIMITS.maxMessages);
    if (bias) messages.unshift({ role: 'system', content: mentorSystemPrompt(bias) });
    if (find) messages.unshift({ role: 'system', content: finderSystemPrompt(biases) });

    if (!messages.some(m => m.role === 'user')) {
        throw new VeniceError(400, 'Request must include at least one user message.', 'BAD_REQUEST');
    }
    const chars = messages.reduce((n, m) => n + m.content.length, 0);
    if (chars > LIMITS.maxChars) {
        throw new VeniceError(413, 'This conversation is too long. Start a new one.', 'TOO_LARGE');
    }

    const vp = body.venice_parameters || {};
    const search = ['off', 'auto', 'on'].includes(vp.enable_web_search) ? vp.enable_web_search : 'off';

    return {
        messages,
        stream: body.stream === true,
        temperature: find ? 0.2 : clampNum(body.temperature, 0, 1.5, 0.7),
        max_tokens: Math.round(clampNum(body.max_tokens, 64, LIMITS.maxTokens, 1400)),
        venice_parameters: {
            enable_web_search: search,
            enable_web_citations: search !== 'off',
            include_venice_system_prompt: false,
            strip_thinking_response: true,
            disable_thinking: true
        }
    };
}

function clampNum(v, min, max, dflt) {
    const n = Number(v);
    if (!Number.isFinite(n)) return dflt;
    return Math.min(max, Math.max(min, n));
}

// Parses an OpenAI-style SSE body. Calls onEvent(json) for every data payload.
async function readSSE(body, onEvent) {
    const reader = body.getReader();
    const dec = new TextDecoder();
    let buf = '';
    const handle = line => {
        const t = line.trim();
        if (!t.startsWith('data:')) return;
        const payload = t.slice(5).trim();
        if (!payload || payload === '[DONE]') return;
        let j;
        try { j = JSON.parse(payload); } catch (_) { return; }
        onEvent(j);
    };
    for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/);
        buf = lines.pop();
        lines.forEach(handle);
    }
    buf += dec.decode();
    if (buf) handle(buf);
}

// Streams a reply, trying each model in turn. onDelta(text) receives visible text only
// (thinking stripped). A model that fails before producing any text is skipped.
// Returns { model, text }.
async function chatStream(key, input, { onDelta, signal } = {}) {
    requireKey(key);
    const payload = { ...sanitizeChat(input), stream: true };
    let last;
    for (const model of TEXT_MODELS()) {
        const res = await upstream('/chat/completions', key, { ...payload, model }, signal);
        if (!res.ok) {
            const err = await readError(res);
            last = friendly(res.status, err.message);
            if (isModelProblem(res.status, err.text)) continue;
            throw last;
        }
        const type = res.headers.get('content-type') || '';
        if (!type.includes('event-stream') || !res.body) {
            // Upstream ignored stream:true — treat as a single completion.
            const data = await res.json().catch(() => null);
            const text = stripThinking(textOf(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content)).trim();
            if (text) { onDelta && onDelta(text); return { model, text }; }
            last = new VeniceError(502, errorMessage(data, `${model} returned an empty answer.`), 'EMPTY');
            continue;
        }

        let raw = '';      // everything received, thinking included
        let sent = 0;      // visible characters already forwarded
        let streamErr = null;
        await readSSE(res.body, j => {
            if (j.error) { streamErr = j; return; }
            const choice = j.choices && j.choices[0];
            if (!choice) return;
            const piece = textOf((choice.delta && choice.delta.content) || (choice.message && choice.message.content));
            if (!piece) return; // reasoning_content and role-only chunks carry no visible text
            raw += piece;
            // Visible text so far, holding back a possible partial "<think" tag at the end.
            const safe = stripThinking(raw).replace(/^\s+/, '').replace(/<\/?t?h?i?n?k?$/, '');
            if (safe.length > sent) {
                onDelta && onDelta(safe.slice(sent));
                sent = safe.length;
            }
        });
        const text = stripThinking(raw).trim();
        if (text) return { model, text, error: streamErr ? errorMessage(streamErr) : null };
        last = streamErr
            ? friendly(Number(streamErr.error && streamErr.error.code) || 502, errorMessage(streamErr))
            : new VeniceError(502, `${model} returned an empty answer.`, 'EMPTY');
        if (streamErr && [401, 402, 429].includes(last.status)) throw last;
    }
    throw last || new VeniceError(502, 'No text model is available.', 'NO_MODEL');
}

// Non-streaming completion with the same fallbacks. Returns { model, text }.
async function chatComplete(key, input, signal) {
    requireKey(key);
    const payload = { ...sanitizeChat(input), stream: false };
    let last;
    for (const model of TEXT_MODELS()) {
        const res = await upstream('/chat/completions', key, { ...payload, model }, signal);
        if (!res.ok) {
            const err = await readError(res);
            last = friendly(res.status, err.message);
            if (isModelProblem(res.status, err.text)) continue;
            throw last;
        }
        const data = await res.json().catch(() => null);
        const msg = data && data.choices && data.choices[0] && data.choices[0].message;
        const text = stripThinking(textOf(msg && msg.content)).trim();
        if (text) return { model, text, citations: data.venice_parameters && data.venice_parameters.web_search_citations };
        last = new VeniceError(502, errorMessage(data, `${model} returned an empty answer.`), 'EMPTY');
    }
    throw last || new VeniceError(502, 'No text model is available.', 'NO_MODEL');
}

// OpenAI-shaped body for a finished completion, so any client can read it.
function completionBody({ model, text }) {
    return {
        object: 'chat.completion',
        model,
        choices: [{ index: 0, finish_reason: 'stop', message: { role: 'assistant', content: text } }]
    };
}

// --- Images -----------------------------------------------------------------

// Each model gets a portrait 4:5 attempt first, then a square one if Venice rejects the size.
function imageBodies(model, prompt) {
    const base = { model, prompt, format: 'webp', safe_mode: true, hide_watermark: true, return_binary: false };
    if (/nano-banana|gpt-image|imagen|seedream/i.test(model)) {
        return [{ ...base, aspect_ratio: '4:5', resolution: '1K' }, { ...base, aspect_ratio: '1:1', resolution: '1K' }];
    }
    return [{ ...base, width: 896, height: 1120 }, { ...base, width: 1024, height: 1024 }];
}

function sniffMime(buf) {
    if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
    if (buf[0] === 0x89 && buf[1] === 0x50) return 'image/png';
    if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg';
    return 'image/webp';
}

// Build the prompt for a request: a canonical bias plate (cacheable) or a learner's scenario.
function imagePromptFor(input) {
    const body = input && typeof input === 'object' ? input : {};
    const bias = body.biasId != null ? findBias(body.biasId) : null;
    if (body.biasId != null && !bias) throw new VeniceError(404, 'Unknown bias id.', 'NOT_FOUND');
    const scenario = typeof body.scenario === 'string' ? body.scenario.trim() : '';
    if (scenario) {
        if (scenario.length < 8) throw new VeniceError(400, 'Describe the scenario in a few more words.', 'BAD_REQUEST');
        return { prompt: scenarioImagePrompt(bias, scenario), cacheable: false, bias };
    }
    if (!bias) throw new VeniceError(400, 'Provide a biasId or a scenario.', 'BAD_REQUEST');
    return { prompt: biasImagePrompt(bias), cacheable: true, bias };
}

// Generates one image. Returns { buffer, mime, model }.
async function generateImage(key, prompt) {
    requireKey(key);
    let last;
    outer:
    for (const model of IMAGE_MODELS()) {
        const bodies = imageBodies(model, prompt);
        for (let i = 0; i < bodies.length; i++) {
            const res = await upstream('/image/generate', key, bodies[i]);
            if (res.ok) {
                const data = await res.json().catch(() => null);
                const b64 = data && Array.isArray(data.images) && data.images[0];
                if (!b64) { last = new VeniceError(502, 'Venice returned no image.'); continue outer; }
                const buffer = Buffer.from(String(b64).replace(/^data:[^,]+,/, ''), 'base64');
                return { buffer, mime: sniffMime(buffer), model };
            }
            const err = await readError(res);
            last = friendly(res.status, err.message);
            // Size rejected? Try the square variant of the same model.
            if (res.status === 400 && i < bodies.length - 1 && /aspect|ratio|size|width|height|resolution|dimension/i.test(err.text)) continue;
            if (isModelProblem(res.status, err.text)) continue outer;
            throw last;
        }
    }
    throw last || new VeniceError(502, 'No image model is available.', 'NO_MODEL');
}

function extFor(mime) {
    return mime === 'image/png' ? 'png' : mime === 'image/jpeg' ? 'jpg' : 'webp';
}

module.exports = {
    API_BASE, LIMITS, TEXT_MODELS, IMAGE_MODELS, biases,
    VeniceError, resolveKey, sanitizeChat, chatStream, chatComplete, completionBody, stripThinking,
    imagePromptFor, generateImage, findBias, sniffMime, extFor
};
