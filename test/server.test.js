// End-to-end tests for server.js against a mock Venice API (no network, no real key).
//   npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

// 1x1 WebP
const WEBP = Buffer.from('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==', 'base64');
const seen = [];
let mock, app, base;

function listen(server) {
    return new Promise(r => server.listen(0, '127.0.0.1', () => r(server.address().port)));
}

before(async () => {
    mock = http.createServer((req, res) => {
        let body = '';
        req.on('data', c => { body += c; });
        req.on('end', () => {
            const json = body ? JSON.parse(body) : {};
            seen.push({ url: req.url, auth: req.headers.authorization, body: json });
            // Simulate a retired first-choice model so the fallback path is exercised.
            if (json.model === 'retired-model') {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: 'Specified model not found' }));
            }
            if (req.url === '/chat/completions' && json.stream) {
                res.writeHead(200, { 'Content-Type': 'text/event-stream' });
                res.write('data: {"choices":[{"delta":{"content":"Hello "}}]}\n\n');
                res.write('data: {"choices":[{"delta":{"content":"mind"}}]}\n\n');
                return res.end('data: [DONE]\n\n');
            }
            if (req.url === '/chat/completions') {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: 'Hello mind' } }] }));
            }
            if (req.url === '/image/generate') {
                if (/broke/.test(json.prompt)) { res.writeHead(402); return res.end(JSON.stringify({ error: 'Insufficient balance' })); }
                res.writeHead(200, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ id: 'x', images: [WEBP.toString('base64')] }));
            }
            res.writeHead(404); res.end('{}');
        });
    });
    const mockPort = await listen(mock);

    process.env.VENICE_API_BASE = `http://127.0.0.1:${mockPort}`;
    process.env.VENICE_TEXT_MODEL = 'retired-model,good-text';
    process.env.VENICE_IMAGE_MODEL = 'retired-model,nano-banana-2';
    process.env.IMAGE_CACHE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'cbh-img-'));
    delete process.env.VENICE_API_KEY;

    const { start } = require('../server');
    app = start(0);
    await new Promise(r => app.once('listening', r));
    base = `http://127.0.0.1:${app.address().port}`;
});

after(() => { app && app.close(); mock && mock.close(); });

const post = (p, body, headers = {}) => fetch(base + p, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body)
});

test('serves the atlas at / and redirects legacy hub URL', async () => {
    const res = await fetch(base + '/');
    assert.equal(res.status, 200);
    assert.match(await res.text(), /Cognitive Bias Hub/);
    const legacy = await fetch(base + '/bias-learning-hub.html', { redirect: 'manual' });
    assert.equal(legacy.status, 301);
    assert.equal(legacy.headers.get('location'), '/');
});

test('serves all 99 bias pages and blocks server source', async () => {
    for (const id of [1, 50, 99]) assert.equal((await fetch(`${base}/bias-${id}.html`)).status, 200);
    for (const p of ['/server.js', '/lib/venice.js', '/package.json', '/.git/config', '/../etc/passwd']) {
        assert.equal((await fetch(base + p)).status, 404, p);
    }
});

test('health + status', async () => {
    assert.equal((await (await fetch(base + '/api/health')).json()).status, 'ok');
    const s = await (await fetch(base + '/api/status')).json();
    assert.equal(s.serverKey, false);
    assert.deepEqual(s.models.text, ['retired-model', 'good-text']);
});

test('chat without any key returns NO_KEY', async () => {
    const res = await post('/api/venice', { messages: [{ role: 'user', content: 'hi' }] });
    assert.equal(res.status, 401);
    assert.equal((await res.json()).code, 'NO_KEY');
});

test('chat with BYOK key falls back to next model and forwards the key', async () => {
    const res = await post('/api/venice', { messages: [{ role: 'user', content: 'hi' }], max_tokens: 99999 }, { 'x-venice-key': 'user-key' });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-venice-model'), 'good-text');
    assert.equal((await res.json()).choices[0].message.content, 'Hello mind');
    const call = seen.filter(s => s.url === '/chat/completions').pop();
    assert.equal(call.auth, 'Bearer user-key');
    assert.equal(call.body.model, 'good-text');
    assert.ok(call.body.max_tokens <= 2400, 'max_tokens is clamped');
    assert.equal(call.body.venice_parameters.include_venice_system_prompt, false);
});

test('chat streams SSE through the proxy', async () => {
    const res = await post('/api/venice', { stream: true, messages: [{ role: 'user', content: 'hi' }] }, { 'x-venice-key': 'k' });
    assert.match(res.headers.get('content-type'), /event-stream/);
    const text = await res.text();
    assert.match(text, /Hello /);
    assert.match(text, /\[DONE\]/);
});

test('chat rejects malformed requests', async () => {
    const res = await post('/api/venice', { messages: [{ role: 'system', content: 'x' }] }, { 'x-venice-key': 'k' });
    assert.equal(res.status, 400);
});

test('bias image renders once, is cached to disk, then served free', async () => {
    const first = await post('/api/venice/image', { biasId: 5 }, { 'x-venice-key': 'k' });
    assert.equal(first.status, 200);
    const a = await first.json();
    assert.match(a.image, /^data:image\/webp;base64,/);
    assert.match(a.url, /^images\/biases\/bias-5\.webp/);
    const gen = seen.filter(s => s.url === '/image/generate').pop();
    assert.equal(gen.body.model, 'nano-banana-2');
    assert.equal(gen.body.aspect_ratio, '1:1');
    assert.match(gen.body.prompt, /Sunk Cost/);

    const before = seen.length;
    const second = await (await post('/api/venice/image', { biasId: 5 })).json();
    assert.equal(second.cached, true);
    assert.equal(seen.length, before, 'no upstream call for cached image');

    const s = await (await fetch(base + '/api/status')).json();
    assert.deepEqual(s.cached, [5]);
    const img = await fetch(base + '/api/bias-image/5');
    assert.equal(img.status, 200);
    assert.equal(img.headers.get('content-type'), 'image/webp');
    const manifest = JSON.parse(fs.readFileSync(path.join(process.env.IMAGE_CACHE_DIR, 'manifest.json'), 'utf8'));
    assert.equal(manifest.images['5'], 'bias-5.webp');
});

test('scenario image is generated but not cached; errors pass through', async () => {
    const ok = await post('/api/venice/image', { biasId: 5, scenario: 'Funding a doomed project for another year' }, { 'x-venice-key': 'k' });
    assert.equal(ok.status, 200);
    assert.equal((await ok.json()).url, null);

    const broke = await post('/api/venice/image', { biasId: 5, scenario: 'the company is broke and keeps going' }, { 'x-venice-key': 'k' });
    assert.equal(broke.status, 402);

    assert.equal((await post('/api/venice/image', { biasId: 500 }, { 'x-venice-key': 'k' })).status, 404);
    assert.equal((await post('/api/venice/image', { biasId: 6 })).status, 401);
});
