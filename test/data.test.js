// Content integrity: every chapter is complete, quizzes are well-formed, and the
// generated browser data and pages are in sync with content/*.js.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { biases, CATEGORIES, indexEntry } = require('../lib/data');
const { mentorSystemPrompt } = require('../lib/mentor');

const ROOT = path.join(__dirname, '..');

test('99 chapters, numbered 1–99, unique titles', () => {
    assert.equal(biases.length, 99);
    biases.forEach((b, i) => assert.equal(b.id, i + 1));
    assert.equal(new Set(biases.map(b => b.title.toLowerCase())).size, 99);
});

test('every chapter is complete', () => {
    for (const b of biases) {
        for (const k of ['title', 'subtitle', 'summary', 'explanation', 'example', 'detect', 'insight']) {
            assert.ok(typeof b[k] === 'string' && b[k].length > 20 || k === 'title' || k === 'subtitle', `${b.id}.${k}`);
        }
        assert.ok(CATEGORIES[b.category], `${b.id} category`);
        assert.equal(b.counter.length, 3, `${b.id} counter`);
        assert.equal(b.probes.length, 3, `${b.id} probes`);
    }
});

test('three well-formed questions per chapter, answers spread across positions', () => {
    const pos = [0, 0, 0, 0];
    for (const b of biases) {
        assert.equal(b.quiz.length, 3, `${b.id} quiz`);
        const qs = new Set();
        for (const q of b.quiz) {
            assert.equal(q.options.length, 4, `${b.id}: ${q.q}`);
            assert.equal(new Set(q.options).size, 4, `${b.id}: duplicate options`);
            assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `${b.id}: answer index`);
            assert.ok(q.why && q.why.length > 20, `${b.id}: explanation`);
            qs.add(q.q);
            pos[q.answer]++;
        }
        assert.equal(qs.size, 3, `${b.id}: repeated question`);
    }
    for (const n of pos) assert.ok(n > 297 * 0.12 && n < 297 * 0.4, `answer positions ${pos}`);
});

test('quiz answers survive the shuffle', () => {
    const raw = require('../content/biases-01.js')[0];
    const b = biases[0];
    raw.quiz.forEach((q, i) => assert.equal(b.quiz[i].options[b.quiz[i].answer], q.options[q.answer]));
});

test('mentor prompt is grounded in the chapter', () => {
    const p = mentorSystemPrompt(biases[89]);
    assert.match(p, /Overthinking/);
    assert.match(p, /Wilson and Schooler/);
    assert.match(p, /Never invent studies/);
});

test('generated browser index and pages match the content (run npm run build:pages)', () => {
    const src = fs.readFileSync(path.join(ROOT, 'assets/data/index.js'), 'utf8');
    const json = JSON.parse(/CBH_INDEX = (\[[\s\S]*\]);/.exec(src)[1]);
    assert.deepEqual(json, biases.map(indexEntry));
    for (const b of [biases[0], biases[62], biases[98]]) {
        const html = fs.readFileSync(path.join(ROOT, `bias-${b.id}.html`), 'utf8');
        const m = /<script type="application\/json" id="chapter-data">([\s\S]*?)<\/script>/.exec(html);
        assert.ok(m, `bias-${b.id}.html has chapter data`);
        assert.deepEqual(JSON.parse(m[1]).quiz, b.quiz);
    }
});

test('every chapter has art direction, every experiment has code, and pictures come with thumbnails', () => {
    const { PLATES, biasImagePrompt } = require('../lib/image-prompts');
    for (const b of biases) assert.ok(PLATES[b.id] && biasImagePrompt(b).includes(PLATES[b.id]), `${b.id} plate`);
    assert.equal(new Set(Object.values(PLATES)).size, 99);
    const lab = fs.readFileSync(path.join(ROOT, 'assets/js/lab.js'), 'utf8');
    for (const id of Object.keys(require('../content/experiments.js'))) assert.ok(lab.includes(`LAB[${id}] = `), `experiment ${id}`);
    const { images } = JSON.parse(fs.readFileSync(path.join(ROOT, 'images/biases/manifest.json'), 'utf8'));
    const grounds = JSON.parse(fs.readFileSync(path.join(ROOT, 'images/biases/grounds.json'), 'utf8'));
    for (const id of Object.keys(images)) {
        assert.ok(fs.existsSync(path.join(ROOT, 'images/biases/thumbs', `${id}.webp`)), `thumb ${id}`);
        // black text must stay readable on the picture's own backdrop colour
        const [r, g, b] = [1, 3, 5].map(i => parseInt(grounds[id].slice(i, i + 2), 16) / 255).map(v => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4));
        assert.ok((0.2126 * r + 0.7152 * g + 0.0722 * b + .05) / .056 > 4.5, `ground ${id} contrast`);
    }
});

test('every chapter says how to use it in daily life', () => {
    const keys = new Set();
    for (const b of biases) {
        const d = b.daily;
        assert.ok(d, `${b.id} daily`);
        for (const k of ['key', 'when', 'then', 'ask', 'week', 'fine']) assert.ok(d[k] && d[k].length > 10, `${b.id}.${k}`);
        assert.ok(!/^if /i.test(d.when) && /^I’ll /.test(d.then), `${b.id} reads as “If …, I’ll …”`);
        assert.equal(d.scenes.length, 3);
        d.scenes.forEach(s => assert.equal(s.length, 3, `${b.id} scene`));
        assert.ok(biases[d.near[0] - 1] && d.near[0] !== b.id && d.near[1], `${b.id} near`);
        keys.add(d.key);
        assert.ok(mentorSystemPrompt(b).includes(d.key), `${b.id} mentor knows it`);
    }
    assert.equal(keys.size, 99);
});
