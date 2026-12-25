// Cognitive Bias Hub — zero-dependency Node server (Node 18+).
// Serves the static site and proxies Venice AI (chat + images) so keys stay server-side.
//
//   VENICE_API_KEY       optional server key (learners can also bring their own via the UI)
//   VENICE_TEXT_MODEL    comma-separated fallback list (default: claude-haiku-5-5,qwen-3-7-plus,default)
//   VENICE_IMAGE_MODEL   comma-separated fallback list (default: nano-banana-2,z-image-turbo)
//   IMAGE_DAILY_LIMIT    max images generated per day with the *server* key (default 150)
//   PORT                 default 3000

const http = require('http');
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const zlib = require('zlib');
const venice = require('./lib/venice');

const ROOT = __dirname;
const IMAGE_DIR = process.env.IMAGE_CACHE_DIR ? path.resolve(process.env.IMAGE_CACHE_DIR) : path.join(ROOT, 'images', 'biases');
const MANIFEST = path.join(IMAGE_DIR, 'manifest.json');
const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY = 256 * 1024;

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.woff2': 'font/woff2',
    '.webmanifest': 'application/manifest+json'
};
const COMPRESSIBLE = /^(text\/|application\/(json|xml|manifest)|image\/svg)/;

// Never serve server-side source, config or VCS data.
const DENY = [
    /^\/\./, /\/\./, /^\/node_modules\//, /^\/lib\//, /^\/scripts\//, /^\/test\//, /^\/netlify\//,
    /^\/content\//, /^\/server\.js$/, /^\/package(-lock)?\.json$/, /^\/railway\.json$/, /^\/netlify\.toml$/
];

// Old pages from earlier versions of the site.
const LEGACY = new Set(['/index.html', '/bias-learning-hub.html', '/enhanced-index.html', '/complete-54-biases.html', '/comprehensive-bias-guide.html']);

// ---------------------------------------------------------------------------
// Image cache (images/biases/bias-<id>.<ext> + manifest.json)
// ---------------------------------------------------------------------------
const imageCache = new Map(); // id -> filename
const inflight = new Map();   // id -> Promise
let dailyImages = { day: '', count: 0 };

function scanImageCache() {
    imageCache.clear();
    try {
        for (const f of fs.readdirSync(IMAGE_DIR)) {
            const m = /^bias-(\d+)\.(webp|png|jpg)$/.exec(f);
            if (m) imageCache.set(Number(m[1]), f);
        }
    } catch (_) { /* dir may not exist yet */ }
}

async function writeManifest() {
    const images = {};
    [...imageCache.keys()].sort((a, b) => a - b).forEach(id => { images[id] = imageCache.get(id); });
    try {
        await fsp.writeFile(MANIFEST, JSON.stringify({ version: 1, images }, null, 2) + '\n');
    } catch (e) {
        console.warn('Could not write image manifest:', e.message);
    }
}

async function cacheBiasImage(id, buffer, mime) {
    const file = `bias-${id}.${venice.extFor(mime)}`;
    try {
        await fsp.mkdir(IMAGE_DIR, { recursive: true });
        await fsp.writeFile(path.join(IMAGE_DIR, file), buffer);
        imageCache.set(id, file);
        await writeManifest();
    } catch (e) {
        console.warn('Could not cache image', id, e.message);
    }
    return file;
}

function consumeDailyImage() {
    const today = new Date().toISOString().slice(0, 10);
    if (dailyImages.day !== today) dailyImages = { day: today, count: 0 };
    const limit = Number(process.env.IMAGE_DAILY_LIMIT) || 150;
    if (dailyImages.count >= limit) return false;
    dailyImages.count += 1;
    return true;
}

// Generate (once) the canonical visual for a bias, de-duplicating concurrent requests.
function renderBiasImage(id, key) {
    if (inflight.has(id)) return inflight.get(id);
    const job = (async () => {
        const { prompt } = venice.imagePromptFor({ biasId: id });
        const img = await venice.generateImage(key, prompt);
        await cacheBiasImage(id, img.buffer, img.mime);
        return img;
    })().finally(() => inflight.delete(id));
    inflight.set(id, job);
    return job;
}

// ---------------------------------------------------------------------------
// Tiny per-IP rate limiter (only applies when the *server's* key pays)
// ---------------------------------------------------------------------------
const buckets = new Map();
function rateLimited(ip, bucket, max, windowMs) {
    const k = bucket + ':' + ip;
    const now = Date.now();
    const hits = (buckets.get(k) || []).filter(t => now - t < windowMs);
    if (hits.length >= max) { buckets.set(k, hits); return true; }
    hits.push(now);
    buckets.set(k, hits);
    return false;
}
setInterval(() => {
    const now = Date.now();
    for (const [k, hits] of buckets) if (!hits.some(t => now - t < 3600e3)) buckets.delete(k);
}, 600e3).unref();

function clientIp(req) {
    const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    return fwd || req.socket.remoteAddress || 'unknown';
}

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------
function securityHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
}

function sendJson(res, status, data) {
    if (res.headersSent) return res.end();
    const body = JSON.stringify(data);
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(body);
}

function sendError(res, err) {
    const status = err && err.status && err.status >= 400 && err.status < 600 ? err.status : 502;
    if (!(err instanceof venice.VeniceError)) console.error('API error:', err);
    sendJson(res, status, {
        error: err && err.message ? err.message : 'Unexpected error',
        code: (err && err.code) || 'ERROR'
    });
}

function readJson(req) {
    return new Promise((resolve, reject) => {
        let size = 0;
        const chunks = [];
        req.on('data', c => {
            size += c.length;
            if (size > MAX_BODY) {
                reject(new venice.VeniceError(413, 'Request body too large.', 'TOO_LARGE'));
                req.destroy();
                return;
            }
            chunks.push(c);
        });
        req.on('end', () => {
            try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); }
            catch (_) { reject(new venice.VeniceError(400, 'Body must be valid JSON.', 'BAD_REQUEST')); }
        });
        req.on('error', reject);
    });
}

const gzipCache = new Map();
async function serveStatic(req, res, pathname) {
    let rel;
    try { rel = decodeURIComponent(pathname); } catch (_) { return notFound(res); }
    if (rel.includes('\0') || DENY.some(r => r.test(rel))) return notFound(res);
    if (rel.endsWith('/')) rel += 'index.html';
    // Extensionless URLs such as /dashboard resolve to dashboard.html.
    else if (!path.extname(rel) && fs.existsSync(path.join(ROOT, rel + '.html'))) rel += '.html';

    const file = path.join(ROOT, path.normalize(rel));
    if (!file.startsWith(ROOT + path.sep)) return notFound(res);
    return serveFile(req, res, file, rel, pathname);
}

async function serveFile(req, res, file, rel, pathname = rel) {
    let stat;
    try { stat = await fsp.stat(file); } catch (_) { return notFound(res); }
    if (stat.isDirectory()) return redirect(res, pathname.replace(/\/?$/, '/'));

    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext];
    if (!type) return notFound(res);

    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    const cache = ext === '.html' || file === MANIFEST
        ? 'no-cache'
        : /\/images\/biases\//.test(rel) ? 'public, max-age=604800'
            : /\.(css|js)$/.test(ext) ? 'public, max-age=3600, must-revalidate'
                : 'public, max-age=86400';

    res.setHeader('ETag', etag);
    res.setHeader('Cache-Control', cache);
    res.setHeader('Content-Type', type);
    if (req.headers['if-none-match'] === etag) { res.writeHead(304); return res.end(); }

    const wantsGzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '') && COMPRESSIBLE.test(type) && stat.size > 1024;
    if (wantsGzip) {
        const key = file + etag;
        let buf = gzipCache.get(key);
        if (!buf) {
            buf = zlib.gzipSync(await fsp.readFile(file));
            gzipCache.set(key, buf);
        }
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Content-Length', buf.length);
        res.writeHead(200);
        return req.method === 'HEAD' ? res.end() : res.end(buf);
    }
    res.setHeader('Content-Length', stat.size);
    res.writeHead(200);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
}

function notFound(res) {
    const page = path.join(ROOT, '404.html');
    if (fs.existsSync(page)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
        return fs.createReadStream(page).pipe(res);
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
}

function redirect(res, location, code = 301) {
    res.writeHead(code, { Location: location });
    res.end();
}

// ---------------------------------------------------------------------------
// API handlers
// ---------------------------------------------------------------------------
async function handleChat(req, res) {
    const body = await readJson(req);
    const { key, source } = venice.resolveKey(req.headers);
    if (source === 'server' && rateLimited(clientIp(req), 'chat', 40, 600e3)) {
        throw new venice.VeniceError(429, 'The shared AI quota is busy. Wait a few minutes or add your own Venice key.', 'RATE_LIMITED');
    }

    const abort = new AbortController();
    res.on('close', () => { if (!res.writableEnded) abort.abort(); });

    if (body.stream !== true) {
        const out = await venice.chatComplete(key, body, abort.signal);
        res.setHeader('X-Venice-Model', out.model);
        return sendJson(res, 200, venice.completionBody(out));
    }

    // Normalised SSE: OpenAI-style content deltas only (thinking stripped), then a
    // final meta event and [DONE]. Headers are sent with the first visible text, so a
    // model that fails before answering is replaced by the next one transparently.
    const send = obj => res.write(`data: ${JSON.stringify(obj)}\n\n`);
    const open = () => {
        if (res.headersSent) return;
        res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Accel-Buffering': 'no'
        });
    };
    try {
        const out = await venice.chatStream(key, body, {
            signal: abort.signal,
            onDelta: text => { open(); send({ choices: [{ index: 0, delta: { content: text } }] }); }
        });
        open();
        send({ meta: { model: out.model, warning: out.error || undefined } });
        res.end('data: [DONE]\n\n');
    } catch (err) {
        if (!res.headersSent) throw err;
        if (err && err.name === 'AbortError') return res.end();
        send({ error: { message: err.message || 'The stream was interrupted.', status: err.status || 502, code: err.code || 'ERROR' } });
        res.end('data: [DONE]\n\n');
    }
}

// GET /api/diagnose — a real round trip to Venice with the server key, so a deployer can
// confirm the chatbot works. Rate-limited because it spends a few tokens.
async function handleDiagnose(req, res) {
    const { key, source } = venice.resolveKey(req.headers);
    const report = {
        ok: false,
        keySource: source,
        models: { text: venice.TEXT_MODELS(), image: venice.IMAGE_MODELS() },
        upstream: venice.API_BASE.replace(/\/api\/v1$/, ''),
        node: process.version,
        biases: venice.biases.length,
        time: new Date().toISOString()
    };
    if (!key) {
        report.hint = 'No VENICE_API_KEY on the server. Set it in your host\'s environment variables, or send your own key in the x-venice-key header.';
        return sendJson(res, 200, report);
    }
    if (rateLimited(clientIp(req), 'diagnose', 6, 600e3)) {
        throw new venice.VeniceError(429, 'Diagnose was run too often. Try again in a few minutes.', 'RATE_LIMITED');
    }
    const t0 = Date.now();
    try {
        let streamed = '';
        const out = await venice.chatStream(key, {
            biasId: 30,
            max_tokens: 60,
            temperature: 0,
            messages: [{ role: 'user', content: 'Reply with one short sentence that defines anchoring.' }]
        }, { onDelta: t => { streamed += t; } });
        report.ok = true;
        report.chat = { model: out.model, ms: Date.now() - t0, sample: out.text.slice(0, 200), streamedChars: streamed.length };
    } catch (err) {
        report.chat = { error: err.message, status: err.status || 502, code: err.code || 'ERROR', ms: Date.now() - t0 };
        report.hint = err.status === 401 ? 'Venice rejected the key: check VENICE_API_KEY.'
            : err.status === 402 ? 'The Venice account has no credits left.'
                : 'Check the model names in VENICE_TEXT_MODEL, or Venice\'s status page.';
    }
    sendJson(res, 200, report);
}

async function handleImage(req, res) {
    const body = await readJson(req);
    const { key, source } = venice.resolveKey(req.headers);
    const { prompt, cacheable, bias } = venice.imagePromptFor(body);

    // Canonical bias visuals are cached: serve them without spending anything.
    if (cacheable && imageCache.has(bias.id) && !body.regenerate) {
        return sendJson(res, 200, { url: `images/biases/${imageCache.get(bias.id)}`, cached: true, biasId: bias.id });
    }
    if (source === 'server') {
        if (rateLimited(clientIp(req), 'image', 8, 600e3) || !consumeDailyImage()) {
            throw new venice.VeniceError(429, 'The shared image quota is used up for now — add your own Venice key to keep rendering.', 'RATE_LIMITED');
        }
    } else if (!key) {
        throw new venice.VeniceError(401, 'Add your Venice API key (⚙ Key) to render visuals.', 'NO_KEY');
    }

    let img, url = null;
    if (cacheable) {
        // regenerate=true replaces the cached file; otherwise de-duplicate concurrent renders.
        img = body.regenerate ? await venice.generateImage(key, prompt) : await renderBiasImage(bias.id, key);
        if (body.regenerate) await cacheBiasImage(bias.id, img.buffer, img.mime);
        url = `images/biases/${imageCache.get(bias.id)}?v=${Date.now().toString(36)}`;
    } else {
        img = await venice.generateImage(key, prompt);
    }
    sendJson(res, 200, {
        image: `data:${img.mime};base64,${img.buffer.toString('base64')}`,
        url,
        model: img.model,
        cached: false,
        biasId: bias ? bias.id : null
    });
}

// GET /api/bias-image/:id — cached image, or generate once with the server key.
async function handleBiasImage(req, res, id) {
    const bias = venice.findBias(id);
    if (!bias) throw new venice.VeniceError(404, 'Unknown bias id.', 'NOT_FOUND');
    if (imageCache.has(bias.id)) return redirect(res, `/images/biases/${imageCache.get(bias.id)}`, 302);

    const { key, source } = venice.resolveKey({});
    if (source !== 'server') throw new venice.VeniceError(404, 'No cached image and no server key configured.', 'NO_KEY');
    if (!inflight.has(bias.id) && !consumeDailyImage()) {
        throw new venice.VeniceError(429, 'Daily image budget reached.', 'RATE_LIMITED');
    }
    const img = await renderBiasImage(bias.id, key);
    res.writeHead(200, { 'Content-Type': img.mime, 'Cache-Control': 'public, max-age=604800', 'Content-Length': img.buffer.length });
    res.end(img.buffer);
}

function status() {
    return {
        ok: true,
        serverKey: venice.resolveKey({}).source === 'server',
        streaming: true,
        imageCache: true,
        cached: [...imageCache.keys()].sort((a, b) => a - b),
        models: { text: venice.TEXT_MODELS(), image: venice.IMAGE_MODELS() },
        biases: venice.biases.length,
        time: new Date().toISOString()
    };
}

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------
async function handler(req, res) {
    securityHeaders(res);
    const url = new URL(req.url, 'http://localhost');
    const p = url.pathname;

    try {
        if (p === '/health' || p === '/api/health') {
            return sendJson(res, 200, { status: 'ok', timestamp: new Date().toISOString() });
        }
        if (p === '/api/status' && req.method === 'GET') return sendJson(res, 200, status());
        if (p === '/api/diagnose' && req.method === 'GET') return await handleDiagnose(req, res);

        if (p === '/api/venice' || p === '/api/chat') {
            if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST' });
            return await handleChat(req, res);
        }
        if (p === '/api/venice/image' || p === '/api/image') {
            if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST' });
            return await handleImage(req, res);
        }
        const m = /^\/api\/bias-image\/(\d{1,3})$/.exec(p);
        if (m && (req.method === 'GET' || req.method === 'HEAD')) return await handleBiasImage(req, res, Number(m[1]));
        if (p.startsWith('/api/')) return sendJson(res, 404, { error: 'Unknown API route' });

        if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed' });
        if (LEGACY.has(p)) return redirect(res, '/' + url.search);
        if (IMAGE_DIR !== path.join(ROOT, 'images', 'biases') && p.startsWith('/images/biases/')) {
            return await serveFile(req, res, path.join(IMAGE_DIR, path.basename(p)), p);
        }
        return await serveStatic(req, res, p);
    } catch (err) {
        if (err && err.name === 'AbortError') return res.end();
        return sendError(res, err);
    }
}

function start(port = PORT) {
    scanImageCache();
    const server = http.createServer(handler);
    server.listen(port, '0.0.0.0', () => {
        const s = status();
        console.log(`◈ Cognitive Bias Hub online → http://localhost:${server.address().port}`);
        console.log(`  Venice server key: ${s.serverKey ? 'configured' : 'not set (learners can bring their own)'}`);
        console.log(`  Cached bias visuals: ${s.cached.length}/99`);
    });
    return server;
}

if (require.main === module) start();

module.exports = { start, handler };
