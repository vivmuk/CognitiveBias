// Prompt builders for Venice image generation.
// Shared by server.js, the Netlify functions and scripts/generate-images.js so every
// render of a bias uses the same canonical prompt (and can be cached by bias id).

const STYLE = [
    'Cinematic conceptual artwork from the 23rd century.',
    'A luminous holographic diorama floating inside a dark orbital observatory,',
    'iridescent glass and light-filament sculpture, volumetric god-rays, fine particle haze,',
    'deep indigo and near-black background with cyan, violet and soft amber glows,',
    'elegant minimal composition with one clear focal subject, ultra detailed, 8k.',
    'Absolutely no text, letters, numbers, captions, logos, UI or watermarks.'
].join(' ');

function clip(text, max) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
}

// Canonical prompt for a bias' hero visual.
function biasImagePrompt(bias) {
    return [
        `A visual metaphor for the cognitive bias "${bias.title}" — ${clip(bias.subtitle, 120)}.`,
        `Depict this idea symbolically: ${clip(bias.summary, 380)}`,
        STYLE
    ].join(' ');
}

// Prompt for a learner's own scenario ("holo-render" feature).
function scenarioImagePrompt(bias, scenario) {
    return [
        `An illustrative scene showing the cognitive bias "${clip(bias && bias.title, 80) || 'a cognitive bias'}" at work in this situation:`,
        `${clip(scenario, 600)}.`,
        STYLE
    ].join(' ');
}

module.exports = { STYLE, biasImagePrompt, scenarioImagePrompt, clip };
