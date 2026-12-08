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
    const json = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
    assert.deepEqual(json, biases.map(indexEntry));
    for (const b of [biases[0], biases[62], biases[98]]) {
        const html = fs.readFileSync(path.join(ROOT, `bias-${b.id}.html`), 'utf8');
        const m = /<script type="application\/json" id="chapter-data">([\s\S]*?)<\/script>/.exec(html);
        assert.ok(m, `bias-${b.id}.html has chapter data`);
        assert.deepEqual(JSON.parse(m[1]).quiz, b.quiz);
    }
});
