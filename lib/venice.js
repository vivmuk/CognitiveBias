// Shared Venice AI client used by server.js and the Netlify functions.
// Zero dependencies — relies on the global fetch available in Node 18+.

const biases = require('../all-99-biases.js');
const { biasImagePrompt, scenarioImagePrompt } = require('./image-prompts');

const API_BASE = (process.env.VENICE_API_BASE || 'https://api.venice.ai/api/v1').replace(/\/+$/, '');

function list(envValue, fallback) {
    return String(envValue || fallback).split(',').map(s => s.trim()).filter(Boolean);
}

// Models are tried in order; the next one is used when Venice rejects the previous
// (unknown / retired / Pro-only model). Override with comma-separated env vars.
const TEXT_MODELS = () => list(process.env.VENICE_TEXT_MODEL, 'zai-org-glm-5-1,venice-uncensored,llama-3.3-70b');
const IMAGE_MODELS = () => list(process.env.VENICE_IMAGE_MODEL, 'nano-banana-2,z-image-turbo');

const LIMITS = {
    maxMessages: 24,
    maxChars: 24000,
    maxTokens: 2400
};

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
    const byok = h['x-venice-key'] || h['X-Venice-Key'] || '';
    const key = String(byok).trim() || String(process.env.VENICE_API_KEY || '').trim();
    return { key, source: String(byok).trim() ? 'user' : (key ? 'server' : 'none') };
}

function requireKey(key) {
    if (!key) {
        throw new VeniceError(401,
            'No Venice API key available. Add your own key in the app (⚙ Key) or set VENICE_API_KEY on the server.',
            'NO_KEY');
    }
}

// A failed attempt that is worth retrying with the next model in the list.
function isModelProblem(status, bodyText) {
    if (status === 402 || status === 429 || status >= 500) return false;
    if (status === 404) return true;
    if (status === 400 || status === 401 || status === 403) {
        return /model|not found|not available|unsupported|pro/i.test(bodyText || '');
    }
    return false;
}

async function upstream(path, key, body, signal) {
    return fetch(API_BASE + path, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal
    });
}

async function readError(res) {
    const text = await res.text().catch(() => '');
    let message = text;
    try {
        const j = JSON.parse(text);
        message = (j && (j.error && (j.error.message || j.error)) || j.message || j.details) || text;
        if (typeof message !== 'string') message = JSON.stringify(message);
    } catch (_) { /* plain text */ }
    return { text, message: (message || res.statusText || 'Venice request failed').slice(0, 500) };
}

// --- Chat -----------------------------------------------------------------

function sanitizeChat(input) {
    const body = input && typeof input === 'object' ? input : {};
    const raw = Array.isArray(body.messages) ? body.messages : [];
    const messages = raw
        .filter(m => m && ['system', 'user', 'assistant'].includes(m.role) && typeof m.content === 'string')
        .slice(-LIMITS.maxMessages)
        .map(m => ({ role: m.role, content: m.content }));

    if (!messages.length || !messages.some(m => m.role === 'user')) {
        throw new VeniceError(400, 'Request must include at least one user message.', 'BAD_REQUEST');
    }
    const chars = messages.reduce((n, m) => n + m.content.length, 0);
    if (chars > LIMITS.maxChars) {
        throw new VeniceError(413, 'Conversation is too long. Start a new thread.', 'TOO_LARGE');
    }

    const vp = body.venice_parameters || {};
    const search = ['off', 'auto', 'on'].includes(vp.enable_web_search) ? vp.enable_web_search : 'off';

    return {
        messages,
        stream: body.stream === true,
        temperature: clampNum(body.temperature, 0, 1.5, 0.7),
        max_tokens: Math.round(clampNum(body.max_tokens, 64, LIMITS.maxTokens, 1600)),
        venice_parameters: {
            enable_web_search: search,
            enable_web_citations: search !== 'off',
            include_venice_system_prompt: false,
            strip_thinking_response: true
        }
    };
}

function clampNum(v, min, max, dflt) {
    const n = Number(v);
    if (!Number.isFinite(n)) return dflt;
    return Math.min(max, Math.max(min, n));
}

// Returns the raw upstream Response (so callers can stream it) plus the model used.
async function chat(key, input, signal) {
    requireKey(key);
    const payload = sanitizeChat(input);
    let last;
    for (const model of TEXT_MODELS()) {
        const res = await upstream('/chat/completions', key, { ...payload, model }, signal);
        if (res.ok) return { res, model, stream: payload.stream };
        const err = await readError(res);
        last = new VeniceError(res.status, err.message);
        if (!isModelProblem(res.status, err.text)) break;
    }
    throw last || new VeniceError(502, 'No text model available.');
}

// --- Images -----------------------------------------------------------------

function findBias(id) {
    const n = Number(id);
    return biases.find(b => b.id === n) || null;
}

function imageBody(model, prompt) {
    const base = { model, prompt, format: 'webp', safe_mode: true, hide_watermark: true, return_binary: false };
    // Nano Banana / GPT-image style models size by aspect ratio; diffusion models by pixels.
    if (/nano-banana|gpt-image|imagen|seedream/i.test(model)) {
        return { ...base, aspect_ratio: '1:1', resolution: '1K' };
    }
    return { ...base, width: 1024, height: 1024 };
}

function sniffMime(buf) {
    if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
    if (buf[0] === 0x89 && buf[1] === 0x50) return 'image/png';
    if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg';
    return 'image/webp';
}

// Build the prompt for a request: a canonical bias visual (cacheable) or a custom scenario.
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
    for (const model of IMAGE_MODELS()) {
        const res = await upstream('/image/generate', key, imageBody(model, prompt));
        if (res.ok) {
            const data = await res.json();
            const b64 = data && Array.isArray(data.images) && data.images[0];
            if (!b64) { last = new VeniceError(502, 'Venice returned no image.'); continue; }
            const buffer = Buffer.from(String(b64).replace(/^data:[^,]+,/, ''), 'base64');
            return { buffer, mime: sniffMime(buffer), model };
        }
        const err = await readError(res);
        last = new VeniceError(res.status, err.message);
        if (!isModelProblem(res.status, err.text)) break;
    }
    throw last || new VeniceError(502, 'No image model available.');
}

function extFor(mime) {
    return mime === 'image/png' ? 'png' : mime === 'image/jpeg' ? 'jpg' : 'webp';
}

module.exports = {
    API_BASE, LIMITS, TEXT_MODELS, IMAGE_MODELS,
    VeniceError, resolveKey, chat, sanitizeChat,
    imagePromptFor, generateImage, findBias, sniffMime, extFor
};
