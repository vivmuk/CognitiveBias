// Netlify function handlers against a mock Venice API.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');

let mock;
before(async () => {
    mock = http.createServer((req, res) => {
        let body = '';
        req.on('data', c => { body += c; });
        req.on('end', () => {
            const j = JSON.parse(body || '{}');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            if (req.url === '/chat/completions') {
                return res.end(JSON.stringify({ stream: j.stream, choices: [{ message: { content: `ok:${j.stream}:${req.headers.authorization}` } }] }));
            }
            return res.end(JSON.stringify({ images: [Buffer.from('RIFF0000WEBPVP8 ').toString('base64')] }));
        });
    });
    await new Promise(r => mock.listen(0, '127.0.0.1', r));
    process.env.VENICE_API_BASE = `http://127.0.0.1:${mock.address().port}`;
    process.env.VENICE_API_KEY = 'site-key';
});
after(() => mock.close());

test('venice-proxy: forces non-streaming, prefers the learner key', async () => {
    const { handler } = require('../netlify/functions/venice-proxy');
    const res = await handler({
        httpMethod: 'POST',
        headers: { 'x-venice-key': 'learner' },
        body: JSON.stringify({ stream: true, messages: [{ role: 'user', content: 'hi' }] })
    });
    assert.equal(res.statusCode, 200);
    const data = JSON.parse(res.body);
    assert.equal(data.choices[0].message.content, 'ok:false:Bearer learner');
    assert.equal((await handler({ httpMethod: 'GET' })).statusCode, 405);
    assert.equal((await handler({ httpMethod: 'OPTIONS' })).statusCode, 204);
});

test('venice-image: returns a data URL; status reports server key', async () => {
    const { handler } = require('../netlify/functions/venice-image');
    const res = await handler({ httpMethod: 'POST', headers: {}, body: JSON.stringify({ biasId: 1 }) });
    assert.equal(res.statusCode, 200);
    assert.match(JSON.parse(res.body).image, /^data:image\/webp;base64,/);
    const bad = await handler({ httpMethod: 'POST', headers: {}, body: JSON.stringify({}) });
    assert.equal(bad.statusCode, 400);

    const status = JSON.parse((await require('../netlify/functions/status').handler()).body);
    assert.equal(status.serverKey, true);
    assert.equal(status.imageCache, false);
    assert.equal(status.biases, 99);

    const diag = JSON.parse((await require('../netlify/functions/diagnose').handler({ headers: {} })).body);
    assert.equal(diag.ok, true);
    assert.match(diag.chat.sample, /^ok:false:Bearer site-key/);
});
