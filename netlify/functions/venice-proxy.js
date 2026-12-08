// Netlify Function: Venice chat proxy (POST /api/venice).
// Mirrors server.js but without streaming (Netlify buffers function responses).
const venice = require('../../lib/venice');
const { json, preflight, headersOf } = require('../../lib/netlify-http');

exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') return preflight();
    if (event.httpMethod !== 'POST') return json(405, { error: 'Use POST' });
    try {
        const body = JSON.parse(event.body || '{}');
        body.stream = false;
        const { key } = venice.resolveKey(headersOf(event));
        const { res, model } = await venice.chat(key, body);
        const data = await res.json();
        return json(200, data, { 'X-Venice-Model': model });
    } catch (err) {
        return json(err.status || 502, { error: err.message || 'Venice request failed', code: err.code || 'ERROR' });
    }
};
