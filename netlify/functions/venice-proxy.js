// Netlify Function: Venice chat proxy (POST /api/venice).
// Mirrors server.js but without streaming (Netlify buffers function responses).
const venice = require('../../lib/venice');
const { json, preflight, headersOf } = require('../../lib/netlify-http');

exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') return preflight();
    if (event.httpMethod !== 'POST') return json(405, { error: 'Use POST' });
    try {
        let body;
        try { body = JSON.parse(event.body || '{}'); } catch (_) { return json(400, { error: 'Body must be valid JSON.', code: 'BAD_REQUEST' }); }
        const { key } = venice.resolveKey(headersOf(event));
        const out = await venice.chatComplete(key, { ...body, stream: false });
        return json(200, venice.completionBody(out), { 'X-Venice-Model': out.model });
    } catch (err) {
        return json(err.status || 502, { error: err.message || 'Venice request failed', code: err.code || 'ERROR' });
    }
};
