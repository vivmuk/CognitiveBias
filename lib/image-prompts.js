// Prompt builders for Venice image generation.
// Shared by server.js, the Netlify functions and scripts/generate-images.js, so every
// render of a bias uses the same canonical prompt (and can be cached by bias id).

const PLATES = require('../content/plates.js');

// Each domain is photographed on its own backdrop, which is also its colour on the site.
const BACKDROPS = {
    decision: 'saturated marigold yellow (#FFC02E)',
    social: 'warm coral orange (#FF8A66)',
    memory: 'clear sky blue (#8FCBF2)',
    probability: 'fresh leaf green (#7FCB93)'
};

const style = category => [
    `Everything sits on a seamless, perfectly even, flat ${BACKDROPS[category] || BACKDROPS.decision} backdrop that fills the whole frame edge to edge.`,
    'Hard direct sunlight from the upper left, one crisp dark shadow.',
    'Bold simple shapes, glossy and matte painted materials, vivid clean colour, playful and precise like a modern design magazine cover.',
    'The subject is centred and fills about half the frame, with empty backdrop all around.',
    'No purple, no violet, no lilac, no magenta. No text, letters, numbers, logos or watermarks.'
].join(' ');

function clip(text, max) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
}

// Canonical prompt for a bias's picture.
function biasImagePrompt(bias) {
    return `Contemporary studio still-life photograph. ${PLATES[bias.id]} ${style(bias.category)}`;
}

// Prompt for a learner's own scenario.
function scenarioImagePrompt(bias, scenario) {
    return [
        'Contemporary studio still-life photograph: a witty visual metaphor made of a few physical objects, with no people.',
        `It captures the cognitive bias "${clip(bias && bias.title, 80) || 'a cognitive bias'}" in this situation: ${clip(scenario, 600)}.`,
        style(bias && bias.category)
    ].join(' ');
}

module.exports = { PLATES, BACKDROPS, biasImagePrompt, scenarioImagePrompt, clip };
