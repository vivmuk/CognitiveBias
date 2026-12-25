// Netlify Function: Venice image generation (POST /api/venice/image).
// Netlify has no persistent disk, so nothing is cached here — commit pre-rendered
// visuals with `npm run images` (see scripts/generate-images.js) for zero-cost loads.
const venice = require('../../lib/venice');
const { json, preflight, headersOf } = require('../../lib/netlify-http');

exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') return preflight();
    if (event.httpMethod !== 'POST') return json(405, { error: 'Use POST' });
    try {
        const body = JSON.parse(event.body || '{}');
        const { prompt, bias } = venice.imagePromptFor(body);
        const { key } = venice.resolveKey(headersOf(event));
        const img = await venice.generateImage(key, prompt);
        return json(200, {
            image: `data:${img.mime};base64,${img.buffer.toString('base64')}`,
            url: null,
            model: img.model,
            cached: false,
            biasId: bias ? bias.id : null
        });
    } catch (err) {
        return json(err.status || 502, { error: err.message || 'Image generation failed', code: err.code || 'ERROR' });
    }
};
