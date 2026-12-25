// The single source of truth for bias content.
// Merges content/biases-01.js … biases-10.js, adds derived fields, and shuffles
// quiz options deterministically so the correct answer isn't always in the same slot.

const path = require('path');

const CATEGORIES = {
    decision: { label: 'Decision & Judgment', short: 'Decision', blurb: 'How we weigh options, time and risk.' },
    social: { label: 'Social Forces', short: 'Social', blurb: 'How other people bend what we think.' },
    memory: { label: 'Memory & Perception', short: 'Perception', blurb: 'How we notice, store and retell.' },
    probability: { label: 'Probability & Evidence', short: 'Evidence', blurb: 'How we misread chance and data.' }
};

// Seeded PRNG (mulberry32).
function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Options that refer to the other options ("Both…", "Neither…", "Cannot be determined")
// read best in last place, so they stay put while the rest are shuffled.
const PINNED = /^(both|neither|none of|all of|cannot be|it depends|no difference|nothing changes)/i;

function shuffleQuestion(q, seed) {
    const r = rng(seed);
    const idx = q.options.map((_, i) => i);
    const free = idx.filter(i => !PINNED.test(q.options[i]));
    const pinned = idx.filter(i => PINNED.test(q.options[i]));
    for (let i = free.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [free[i], free[j]] = [free[j], free[i]];
    }
    const order = free.concat(pinned);
    return { q: q.q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer), why: q.why };
}

// How each chapter applies to daily life (content/daily-*.js).
const DAILY = Object.assign({}, ...[1, 2, 3].map(i => require(`../content/daily-${i}.js`)));

function load() {
    const out = [];
    for (let i = 1; i <= 10; i++) {
        out.push(...require(path.join(__dirname, '..', 'content', `biases-${String(i).padStart(2, '0')}.js`)));
    }
    return out.map(b => ({
        ...b,
        daily: DAILY[b.id],
        categoryLabel: CATEGORIES[b.category].label,
        readMinutes: Math.max(3, Math.round([b.summary, b.explanation, b.example, b.detect, b.insight, ...b.counter]
            .join(' ').split(/\s+/).length / 140) + 2),
        quiz: b.quiz.map((q, n) => shuffleQuestion(q, b.id * 101 + n * 7 + 3))
    }));
}

const biases = load();
const byId = new Map(biases.map(b => [b.id, b]));

function findBias(id) {
    return byId.get(Number(id)) || null;
}

// Compact list for the browser index (no long text, no quiz answers).
function indexEntry(b) {
    return { id: b.id, title: b.title, subtitle: b.subtitle, summary: b.summary, category: b.category, readMinutes: b.readMinutes };
}

module.exports = { biases, CATEGORIES, findBias, indexEntry, rng };
