/* Dashboard — mastery telemetry */
(function () {
    'use strict';
    const { allBiases, CATEGORIES, Progress, pad, esc, UI } = window.CBH;
    UI.initChrome();

    const biases = allBiases();
    const p = Progress.all();
    const quiz = Progress.quiz();
    const done = biases.filter(b => p[b.id] === 'completed');
    const active = biases.filter(b => p[b.id] === 'in-progress');
    const scores = Object.values(quiz);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    const pct = Math.round((done.length / biases.length) * 100);

    // Gauge
    const ring = document.querySelector('.gauge .val');
    const C = 2 * Math.PI * 88;
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C;
    requestAnimationFrame(() => requestAnimationFrame(() => { ring.style.strokeDashoffset = C * (1 - pct / 100); }));
    document.getElementById('pct').textContent = pct + '%';

    const set = (id, v) => { document.getElementById(id).textContent = v; };
    set('tDone', done.length);
    set('tActive', active.length);
    set('tQuiz', avg == null ? '—' : avg + '%');
    set('tQuizN', scores.length ? `${scores.length} quiz${scores.length === 1 ? '' : 'zes'} taken` : 'No quizzes yet');
    set('tStreak', Progress.streak());

    // Category bars
    document.getElementById('bars').innerHTML = Object.entries(CATEGORIES).map(([k, v]) => {
        const all = biases.filter(b => b.category === k);
        const n = all.filter(b => p[b.id] === 'completed').length;
        return `<div class="bar-row" data-cat="${k}"><div class="top"><span>${esc(v.label)}</span><span>${n}/${all.length}</span></div>
            <div class="rail"><i data-w="${all.length ? (n / all.length) * 100 : 0}"></i></div></div>`;
    }).join('');
    requestAnimationFrame(() => document.querySelectorAll('.rail i').forEach(i => { i.style.width = i.dataset.w + '%'; }));

    // 99-cell matrix
    document.getElementById('matrix').innerHTML = biases.map(b => {
        const s = p[b.id];
        return `<a href="bias-${b.id}.html" data-cat="${b.category}" class="${s === 'completed' ? 'done' : s === 'in-progress' ? 'active' : ''}"
            title="${esc(b.title)}${s === 'completed' ? ' · mastered' : s === 'in-progress' ? ' · in orbit' : ''}">${b.id}</a>`;
    }).join('');

    // Next up: first in-progress, else first untouched
    const next = active[0] || biases.find(b => !p[b.id]) || biases[0];
    const nx = document.getElementById('nextUp');
    nx.href = `bias-${next.id}.html`;
    nx.querySelector('[data-t]').textContent = `BX·${pad(next.id)} — ${next.title}`;

    document.getElementById('reset').addEventListener('click', () => {
        if (confirm('Reset all progress, quiz scores and streak on this device?')) { Progress.reset(); location.reload(); }
    });
})();
