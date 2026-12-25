/* Errata — home: the illusion, one live experiment and the wall of 99. */
(function () {
    'use strict';
    const { index, entry, chapterOfTheDay, Progress, UI } = CBH;
    const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
    UI.initChrome();

    // ------------------------------------------------------------ the illusion
    const hero = $('#illusion'), bridge = $('#bridge'), prove = $('#prove'), text = $('#ill-text'), before = text.textContent;
    function place() {
        const h = hero.getBoundingClientRect(), a = $('#sq1').getBoundingClientRect(), b = $('#sq2').getBoundingClientRect();
        // On phones the square is drawn inside its cell, 27vw wide.
        const small = matchMedia('(max-width: 760px)').matches, s = small ? innerWidth * .27 : a.width;
        const cy = a.top + a.height / 2 - h.top, x1 = a.left + a.width / 2 + s / 2 - 1, x2 = b.left + b.width / 2 - s / 2 + 1;
        Object.assign(bridge.style, { left: x1 - h.left + 'px', width: x2 - x1 + 'px', height: s * .56 + 'px', top: cy - s * .28 + 'px' });
    }
    prove.addEventListener('click', () => {
        const on = prove.getAttribute('aria-pressed') !== 'true';
        place();
        prove.setAttribute('aria-pressed', String(on));
        hero.style.setProperty('--p', on ? 1 : 0);
        prove.textContent = on ? 'Take it away' : 'Prove it';
        text.textContent = on ? 'One flat colour, edge to edge. Take the bridge away and they’ll look different again, even now that you know. That’s what a bias is.' : before;
    });
    addEventListener('resize', place); place();

    LAB.mount($('#lab'), 1);

    // ------------------------------------------------------------ the wall
    const wall = $('#wall'), tiles = $$('#wall .tile'), done = Progress.all();
    tiles.forEach(t => { if (done[t.dataset.id] === 'completed') t.insertAdjacentHTML('beforeend', '<span class="done" role="img" aria-label="Learned">✓</span>'); });
    const day = chapterOfTheDay(), big = tiles.find(t => Number(t.dataset.id) === day.id);
    big.classList.add('big');
    if (big.querySelector('img')) big.querySelector('img').src = `images/biases/bias-${day.id}.webp`;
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
