// Small response helpers shared by the Netlify functions.
const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, x-venice-key',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};

function json(statusCode, data, extra) {
    return {
        statusCode,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, ...(extra || {}) },
        body: JSON.stringify(data)
    };
}

function preflight() {
    return { statusCode: 204, headers: CORS, body: '' };
}

// Netlify lower-cases header names; normalise just in case.
function headersOf(event) {
    const out = {};
    for (const [k, v] of Object.entries(event.headers || {})) out[k.toLowerCase()] = v;
    return out;
}

module.exports = { json, preflight, headersOf };
