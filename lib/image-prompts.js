// Prompt builders for Venice image generation.
// Shared by server.js, the Netlify functions and scripts/generate-images.js, so every
// render of a bias uses the same canonical prompt (and can be cached by bias id).

const STYLE = [
    'Fine-art editorial still life photograph for the cover of a luxury print magazine.',
    'One single symbolic object or small arrangement on a seamless warm ivory paper backdrop,',
    'soft directional north-window light, long gentle shadow, shallow depth of field, medium-format film grain,',
    'restrained palette of bone, sand, graphite and deep ink black with a single vermilion red accent,',
    'generous negative space, precise minimalist composition, museum quality, quietly surreal.',
    'Absolutely no text, letters, numbers, signage, logos, captions, watermarks or human faces.'
].join(' ');

function clip(text, max) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
}

// Canonical prompt for a bias's plate image.
function biasImagePrompt(bias) {
    return [
        `A visual metaphor for the cognitive bias "${bias.title}" (${clip(bias.subtitle, 100)}).`,
        `The idea: ${clip(bias.summary, 300)}`,
        'Express it through everyday objects arranged as a clever, instantly readable visual pun.',
        STYLE
    ].join(' ');
}

// Prompt for a learner's own scenario.
function scenarioImagePrompt(bias, scenario) {
    return [
        `A conceptual still life that captures the cognitive bias "${clip(bias && bias.title, 80) || 'a cognitive bias'}" in this situation:`,
        `${clip(scenario, 600)}.`,
        'Use symbolic objects rather than people.',
        STYLE
    ].join(' ');
}

module.exports = { STYLE, biasImagePrompt, scenarioImagePrompt, clip };
