// Netlify Function: GET /api/status — tells the UI which AI features are available.
const venice = require('../../lib/venice');
const { json } = require('../../lib/netlify-http');

exports.handler = async () => json(200, {
    ok: true,
    serverKey: venice.resolveKey({}).source === 'server',
    streaming: false,
    imageCache: false,
    cached: [],
    models: { text: venice.TEXT_MODELS(), image: venice.IMAGE_MODELS() },
    biases: venice.biases.length,
    time: new Date().toISOString()
});
