// Netlify Function: GET /api/diagnose — one real round trip to Venice with the site key,
// so a deployer can confirm the mentor works.
const venice = require('../../lib/venice');
const { json, headersOf } = require('../../lib/netlify-http');

exports.handler = async (event) => {
    const { key, source } = venice.resolveKey(headersOf(event));
    const report = { ok: false, keySource: source, models: { text: venice.TEXT_MODELS(), image: venice.IMAGE_MODELS() }, biases: venice.biases.length, time: new Date().toISOString() };
    if (!key) return json(200, { ...report, hint: 'No VENICE_API_KEY set in the site’s environment variables.' });
    const t0 = Date.now();
    try {
        const out = await venice.chatComplete(key, { biasId: 30, max_tokens: 60, temperature: 0, messages: [{ role: 'user', content: 'Reply with one short sentence that defines anchoring.' }] });
        return json(200, { ...report, ok: true, chat: { model: out.model, ms: Date.now() - t0, sample: out.text.slice(0, 200) } });
    } catch (err) {
        return json(200, { ...report, chat: { error: err.message, status: err.status || 502, code: err.code || 'ERROR', ms: Date.now() - t0 } });
    }
};
