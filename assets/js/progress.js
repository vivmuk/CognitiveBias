/* Errata — progress ledger. */
(function () {
    'use strict';
    const { index, Progress, CATEGORIES, pad, href, esc, UI } = CBH;
    const $ = s => document.querySelector(s);

    UI.initChrome();

    function render() {
        const list = index();
        const p = Progress.all();
        const quiz = Progress.quiz();
        const done = list.filter(b => p[b.id] === 'completed');
        const active = list.filter(b => p[b.id] === 'in-progress');
        const pct = Math.round(done.length / list.length * 100);

        $('#pct').innerHTML = `${pct}<em>%</em>`;
        $('#t-done').textContent = done.length;
        $('#t-active').textContent = active.length;
        $('#t-streak').textContent = Progress.streak();

        const results = Object.values(quiz);
        const right = results.reduce((n, r) => n + r.score, 0);
        const asked = results.reduce((n, r) => n + r.total, 0);
        $('#t-quiz').textContent = asked ? Math.round(right / asked * 100) + '%' : '—';
        $('#t-quiz-n').textContent = asked ? `${right} of ${asked} answers across ${results.length} chapter${results.length === 1 ? '' : 's'}` : 'no questions answered yet';

        const next = active[0] || list.find(b => !p[b.id]) || list[0];
        $('#next-up').href = href(next.id);
        $('#next-up').firstChild.textContent = (active.length ? `Continue: ${next.title} ` : `Next: ${next.title} `);

        $('#ledger').innerHTML = Object.entries(CATEGORIES).map(([k, c]) => {
            const all = list.filter(b => b.category === k);
            const d = all.filter(b => p[b.id] === 'completed').length;
            return `<tr class="cat-${k}"><td><span class="domain-name"><span class="cat-dot"></span>${esc(c.label)}</span></td>
                <td style="width:40%"><div class="bar"><i style="width:${(d / all.length * 100).toFixed(1)}%"></i></div></td>
                <td class="n">${d}<span class="muted" style="font-size:.6em">/${all.length}</span></td></tr>`;
        }).join('');

        $('#matrix').innerHTML = list.map(b => {
            const s = p[b.id] || 'not-started';
            return `<a class="cat-${b.category}" href="${href(b.id)}" data-s="${s}" title="${esc(b.title)}${s === 'completed' ? ' · mastered' : s === 'in-progress' ? ' · reading' : ''}" aria-label="${b.id}. ${esc(b.title)}, ${s.replace('-', ' ')}">${b.id}</a>`;
        }).join('');

        const review = list
            .filter(b => quiz[b.id] && quiz[b.id].score < quiz[b.id].total)
            .sort((a, b) => quiz[a.id].score / quiz[a.id].total - quiz[b.id].score / quiz[b.id].total);
        $('#rev-n').textContent = review.length ? `${review.length} chapter${review.length > 1 ? 's' : ''}` : '';
        $('#review').innerHTML = review.length
            ? review.map(b => `<li><a href="${href(b.id)}#test"><span class="label">${pad(b.id)}</span><span class="t">${esc(b.title)}</span><span class="label">${quiz[b.id].score}/${quiz[b.id].total}</span></a></li>`).join('')
            : '<li class="muted" style="padding:16px 0">Chapters where you missed a question will appear here, so you can retake them.</li>';
    }

    $('#reset').addEventListener('click', () => {
        if (!confirm('Reset all progress, quiz scores and your streak on this device?')) return;
        Progress.reset();
        render();
        UI.toast('Progress reset.');
    });
    render();
})();
