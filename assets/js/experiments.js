/* Errata — experiments: the illusion and a live experiment. */
(function () {
    'use strict';
    const $ = s => document.querySelector(s);
    CBH.UI.initChrome();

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
})();
