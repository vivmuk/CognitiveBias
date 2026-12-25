/* Errata — progress. */
(function () {
    'use strict';
    const { index, entry, Plan, Progress, CATEGORIES, href, thumb, esc, UI } = CBH;
    const $ = s => document.querySelector(s);
    UI.initChrome();

    const plans = JSON.parse(document.getElementById('plans').textContent);
    function renderPlan() {
        const p = Plan.all(), ids = Object.keys(p).sort((a, b) => p[b].at - p[a].at);
        $('#mine').innerHTML = ids.map(id => { const b = entry(id), x = plans[id]; return `<li class="g-${b.category}"><a href="${href(id)}">${esc(b.title)}</a><p>If ${esc(x[0])}, ${esc(x[1])}</p><div class="acts"><button class="btn" type="button" data-caught="${id}">I caught it${p[id].n ? `: ${p[id].n}` : ''}</button><button class="btn line" type="button" data-drop="${id}">Remove</button></div></li>`; }).join('');
        $('#mine-empty').hidden = ids.length > 0;
    }
    $('#mine').addEventListener('click', e => {
        const c = e.target.dataset.caught, d = e.target.dataset.drop;
        if (c) Plan.caught(c); else if (d) Plan.toggle(d); else return;
        renderPlan();
    });
    renderPlan();

    function render() {
        const list = index(), p = Progress.all(), quiz = Progress.quiz();
        const done = list.filter(b => p[b.id] === 'completed'), open = list.filter(b => p[b.id] === 'in-progress');
        const res = Object.values(quiz), right = res.reduce((n, r) => n + r.score, 0), asked = res.reduce((n, r) => n + r.total, 0), streak = Progress.streak();
        $('#pct').textContent = `${done.length} of 99`;
        $('#line').textContent = done.length || open.length
            ? `${done.length ? `You’ve learned ${done.length}${open.length ? ` and opened ${open.length} more` : ''}.` : `You’ve opened ${open.length} so far.`}${asked ? ` You got ${right} of ${asked} questions right.` : ''}${streak > 1 ? ` That’s ${streak} days in a row.` : ''}`
            : 'Each picture below appears once you’ve learned that bias. Get all three questions right, or mark it yourself.';
        const next = open[0] || list.find(b => !p[b.id]) || list[0];
        $('#next-up').href = href(next.id);
        $('#next-up').textContent = open.length ? `Continue with ${next.title}` : `Next up: ${next.title}`;
        $('#mini').innerHTML = list.map(b => `<a class="g-${b.category} ${{ 'in-progress': 'half', completed: 'full' }[p[b.id]] || ''}" href="${href(b.id)}" title="${esc(b.title)}">${p[b.id] === 'completed' ? `<img src="${thumb(b.id)}" alt="${esc(b.title)}, learned" loading="lazy" onerror="this.remove()">` : ''}${esc(b.title)}</a>`).join('');
        $('#bars').innerHTML = Object.entries(CATEGORIES).map(([k, c]) => {
            const all = list.filter(b => b.category === k), d = all.filter(b => p[b.id] === 'completed').length;
            return `<div class="g-${k}"><span>${esc(c.label)}</span><i style="--v:${(d / all.length * 100).toFixed(1)}%"></i><b>${d}/${all.length}</b></div>`;
        }).join('');
        const re = list.filter(b => quiz[b.id] && quiz[b.id].score < quiz[b.id].total);
        $('#again').innerHTML = re.map(b => `<a href="${href(b.id)}#test"><span>${esc(b.title)}</span><span>${quiz[b.id].score}/${quiz[b.id].total}</span></a>`).join('') || '<p>Biases where you miss a question will be listed here.</p>';
    }
    $('#reset').addEventListener('click', () => {
        if (!confirm('Reset all progress and quiz scores on this device?')) return;
        Progress.reset(); render(); UI.toast('Progress reset.');
    });
    render();
})();
