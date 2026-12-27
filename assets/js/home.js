/* Errata — home: the wall of 99, and a finder for your own situation. */
(function () {
    'use strict';
    const { index, entry, chapterOfTheDay, Progress, UI } = CBH;
    const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
    UI.initChrome();

    // ------------------------------------------------------------ ask about your situation
    const form = $('#find'), box = $('#found'), said = $('#situation');
    // The reply is private notes, "Answer:", then lines of "id | sentence" (or a name in place of the id).
    function matches(text) {
        const seen = new Set();
        return text.split(/^\W*Answer\W*$/im).pop().split('\n').map(l => {
            const m = /^[\s*#-]*([^|]{1,60}?)[\s*]*\|\s*(.+)$/.exec(l);
            if (!m || /^notes/i.test(m[1])) return null;
            const name = m[1].toLowerCase(), b = /^\d+$/.test(m[1]) ? entry(m[1]) : index().find(x => name.includes(x.title.toLowerCase()));
            return b && !seen.has(b.id) && seen.add(b.id) ? [b, m[2].replace(/\*\*/g, '')] : null;
        }).filter(Boolean).slice(0, 3);
    }
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const t = said.value.trim(), go = form.querySelector('.btn');
        if (t.length < 10) { said.focus(); return UI.toast('Write a sentence about what’s going on.'); }
        go.disabled = true; go.textContent = 'Looking…';
        try {
            if ((await CBH.aiState()) === 'none') { const err = new Error(); err.code = 'NO_KEY'; throw err; }
            const ask = () => CBH.chat([{ role: 'user', content: t.slice(0, 1500) }], { mode: 'find', maxTokens: 700 });
            let hits = matches(await ask());
            if (!hits.length) hits = matches(await ask());
            if (!hits.length) throw new Error('No clear match came back. Try adding a detail or two.');
            box.innerHTML = '<ul>' + hits.map(([b, why]) => { return `<li class="g-${b.category}"><a href="${CBH.href(b.id)}"><img src="${CBH.thumb(b.id)}" alt=""><span><b>${CBH.esc(b.title)}</b>${CBH.esc(why)}</span></a></li>`; }).join('') + '</ul>';
        } catch (err) {
            const ex = UI.explain(err, 'This');
            box.innerHTML = `<p>${CBH.esc(ex.text)}</p>`;
            if (ex.key) UI.openKey(ex.text);
        } finally { go.disabled = false; go.textContent = 'Find my biases'; }
    });

    // ------------------------------------------------------------ the wall
    const wall = $('#wall'), tiles = $$('#wall .tile'), done = Progress.all();
    tiles.forEach(t => { if (done[t.dataset.id] === 'completed') t.insertAdjacentHTML('beforeend', '<span class="done" role="img" aria-label="Learned">✓</span>'); });
    const day = chapterOfTheDay(), big = tiles.find(t => Number(t.dataset.id) === day.id);
    big.classList.add('big');
    if (!(window.CBH_DRAWN || []).includes(day.id)) big.querySelector('img').src = `images/biases/bias-${day.id}.webp`;
    big.querySelector('b').insertAdjacentHTML('beforebegin', '<small class="when">Today’s bias</small>');
    big.querySelector('small:last-of-type').textContent = day.summary;
    wall.prepend(big);

    const params = new URLSearchParams(location.search);
    let f = params.get('domain') || 'all', q = '';
    const hay = Object.fromEntries(index().map(b => [b.id, `${b.title} ${b.subtitle} ${b.summary}`.toLowerCase()]));
    function draw() {
        let n = 0;
        tiles.forEach(t => {
            const b = entry(t.dataset.id), ok = (f === 'all' || b.category === f) && q.split(/\s+/).every(w => hay[b.id].includes(w));
            t.hidden = !ok; n += ok;
        });
        big.classList.toggle('big', f === 'all' && !q);
        $('#count').textContent = n === 99 ? '' : `${n} of 99`;
        $('#none').hidden = n > 0;
        $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
    }
    $$('[data-f]').forEach(b => b.addEventListener('click', () => { f = b.dataset.f; draw(); }));
    $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
})();
