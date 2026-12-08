/* Library — the 99-bias atlas grid */
(function () {
    'use strict';
    const { allBiases, CATEGORIES, Progress, visualFor, sigil, pad, esc, UI } = window.CBH;

    const state = { cat: 'all', q: '', status: 'all' };
    let biases = [];
    const grid = document.getElementById('grid');
    const count = document.getElementById('resultCount');

    function init() {
        biases = allBiases();
        if (!biases.length) {
            grid.innerHTML = '<p class="empty">Bias data failed to load.</p>';
            return;
        }
        readouts();
        chips();
        bindSearch();
        restoreFromUrl();
        render();
    }

    function readouts() {
        const p = Progress.all();
        const done = Object.values(p).filter(s => s === 'completed').length;
        const active = Object.values(p).filter(s => s === 'in-progress').length;
        setReadout('rDone', done, done / 99);
        setReadout('rActive', active, active / 99);
        setReadout('rStreak', Progress.streak(), Math.min(1, Progress.streak() / 30));
    }
    function setReadout(id, val, frac) {
        const el = document.getElementById(id);
        if (!el) return;
        el.querySelector('b').textContent = val;
        requestAnimationFrame(() => { el.querySelector('.bar i').style.width = (frac * 100).toFixed(1) + '%'; });
    }

    function chips() {
        const wrap = document.getElementById('chips');
        const counts = { all: biases.length };
        biases.forEach(b => { counts[b.category] = (counts[b.category] || 0) + 1; });
        const defs = [['all', 'All biases']].concat(Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]));
        wrap.innerHTML = defs.map(([k, label]) =>
            `<button class="chip" data-cat="${k === 'all' ? '' : k}" data-filter="${k}" aria-pressed="${k === state.cat}">` +
            `${k === 'all' ? '' : '<i></i>'}${esc(label)} <span class="n">${counts[k] || 0}</span></button>`).join('');
        wrap.addEventListener('click', e => {
            const b = e.target.closest('[data-filter]');
            if (!b) return;
            state.cat = b.dataset.filter;
            wrap.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
            render(); syncUrl();
        });
        const st = document.getElementById('statusFilter');
        if (st) st.addEventListener('change', () => { state.status = st.value; render(); syncUrl(); });
    }

    function bindSearch() {
        const input = document.getElementById('search');
        let t;
        input.addEventListener('input', () => {
            clearTimeout(t);
            t = setTimeout(() => { state.q = input.value.trim().toLowerCase(); render(); syncUrl(); }, 120);
        });
    }

    function restoreFromUrl() {
        const u = new URLSearchParams(location.search);
        if (u.get('q')) { state.q = u.get('q').toLowerCase(); document.getElementById('search').value = u.get('q'); }
        if (u.get('cat') && (u.get('cat') === 'all' || CATEGORIES[u.get('cat')])) {
            state.cat = u.get('cat');
            document.querySelectorAll('#chips .chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === state.cat)));
        }
    }
    function syncUrl() {
        const u = new URLSearchParams();
        if (state.q) u.set('q', state.q);
        if (state.cat !== 'all') u.set('cat', state.cat);
        history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    }

    function matches(b) {
        if (state.cat !== 'all' && b.category !== state.cat) return false;
        const s = Progress.status(b.id);
        if (state.status === 'todo' && s === 'completed') return false;
        if (state.status === 'done' && s !== 'completed') return false;
        if (!state.q) return true;
        const hay = `${b.id} ${b.title} ${b.subtitle} ${b.summary} ${CATEGORIES[b.category].label}`.toLowerCase();
        return state.q.split(/\s+/).every(w => hay.includes(w));
    }

    function render() {
        const list = biases.filter(matches);
        count.textContent = `${list.length} / 99 signals`;
        if (!list.length) {
            grid.innerHTML = '<div class="empty"><p class="display h3">No signal found.</p><p>Try another word or clear the filters.</p></div>';
            return;
        }
        const frag = document.createDocumentFragment();
        list.forEach((b, i) => frag.appendChild(card(b, i)));
        grid.replaceChildren(frag);
        hydrateImages();
    }

    function card(b, i) {
        const s = Progress.status(b.id);
        const el = document.createElement('a');
        el.className = 'card glass';
        el.href = `bias-${b.id}.html`;
        el.dataset.cat = b.category;
        el.dataset.id = b.id;
        el.style.animationDelay = Math.min(i, 12) * 40 + 'ms';
        el.innerHTML = `
            <div class="card-media">${sigil(b.id, b.category)}
                <span class="card-id">BX·${pad(b.id)}</span>
                ${s === 'completed' ? '<span class="status done">Mastered</span>' : s === 'in-progress' ? '<span class="status active">In orbit</span>' : ''}
            </div>
            <div class="card-body">
                <h3 class="card-title">${esc(b.title)}</h3>
                <p class="card-sub">${esc(b.subtitle)}</p>
                <p class="card-sum">${esc(b.summary)}</p>
                <div class="card-foot">
                    <span class="mono">${esc(CATEGORIES[b.category].short)} · ${esc(b.difficulty)}</span>
                    <span class="go">Enter <span>→</span></span>
                </div>
            </div>`;
        UI.tilt(el);
        return el;
    }

    // Swap generative sigils for Venice renders as cards scroll into view.
    let io;
    function hydrateImages() {
        if (io) io.disconnect();
        const load = async card => {
            const id = Number(card.dataset.id);
            const src = await visualFor(id);
            if (!src) return;
            const img = new Image();
            img.alt = '';
            img.decoding = 'async';
            img.loading = 'lazy';
            img.onload = () => {
                const media = card.querySelector('.card-media');
                const old = media.querySelector('svg.sigil');
                img.style.opacity = '0';
                media.insertBefore(img, media.firstChild);
                requestAnimationFrame(() => { img.style.opacity = '1'; });
                if (old) setTimeout(() => old.remove(), 600);
            };
            img.src = src;
        };
        if (!('IntersectionObserver' in window)) { grid.querySelectorAll('.card').forEach(load); return; }
        io = new IntersectionObserver(entries => entries.forEach(en => {
            if (en.isIntersecting) { io.unobserve(en.target); load(en.target); }
        }), { rootMargin: '300px' });
        grid.querySelectorAll('.card').forEach(c => io.observe(c));
    }

    UI.initChrome();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
