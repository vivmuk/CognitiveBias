/* Errata — home: chapter of the day, domain shelves and the filterable index. */
(function () {
    'use strict';
    const { index, entry, pad, href, Progress, CATEGORIES, plate, visualFor, esc, store, UI } = CBH;
    const $ = s => document.querySelector(s);
    const $$ = s => Array.from(document.querySelectorAll(s));

    UI.initChrome();
    const progress = Progress.all();
    const list = index();

    // ------------------------------------------------------------ feature
    const day = CBH.chapterOfTheDay();
    if (day) {
        $('#feature').href = href(day.id);
        $('#feature').classList.add('cat-' + day.category);
        $('#feature-no').textContent = 'Nº ' + pad(day.id);
        $('#feature-cat').textContent = CATEGORIES[day.category].label;
        $('#feature-title').textContent = day.title;
        $('#feature-sub').textContent = day.summary;
        $('#today-label').textContent = 'The error of the day · ' + new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
        plate($('#feature-plate'), day.id, day.category);
    }

    // Continue where the reader left off.
    const unfinished = list.find(b => progress[b.id] === 'in-progress') || list.find(b => progress[b.id] !== 'completed');
    const done = list.filter(b => progress[b.id] === 'completed').length;
    if (Object.keys(progress).length && unfinished) {
        const c = $('#continue');
        c.href = href(unfinished.id);
        c.textContent = `Continue: ${unfinished.title}`;
    }
    $('#fig-mastered').textContent = done;

    // ------------------------------------------------------------ domains
    $$('.domain').forEach(btn => {
        const k = btn.dataset.domain;
        const ids = list.filter(b => b.category === k);
        const pct = ids.length ? ids.filter(b => progress[b.id] === 'completed').length / ids.length : 0;
        setTimeout(() => { btn.querySelector('.bar i').style.width = (pct * 100).toFixed(1) + '%'; }, 300);
        btn.addEventListener('click', () => {
            setFilter(k);
            document.getElementById('index').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ------------------------------------------------------------ index
    const rowsEl = $('#rows'), cardsEl = $('#cards'), emptyEl = $('#empty'), countEl = $('#count');
    const rows = $$('#rows .row');
    const params = new URLSearchParams(location.search);
    const state = {
        q: params.get('q') || '',
        domain: CATEGORIES[params.get('domain')] ? params.get('domain') : 'all',
        status: 'all',
        view: store.readStr(store.LS.view) === 'plates' ? 'plates' : 'list'
    };
    $('#q').value = state.q;

    // Progress labels on the pre-rendered rows.
    rows.forEach(a => {
        const s = progress[a.dataset.id];
        const st = a.querySelector('.st');
        if (s === 'completed') { st.dataset.s = s; st.textContent = '✓ Mastered'; }
        else if (s === 'in-progress') { st.dataset.s = s; st.textContent = 'Reading'; }
    });

    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const haystack = Object.fromEntries(list.map(b => [b.id, norm(`${b.title} ${b.subtitle} ${b.summary} ${CATEGORIES[b.category].label}`)]));

    function matches(b) {
        if (state.domain !== 'all' && b.category !== state.domain) return false;
        const s = progress[b.id];
        if (state.status === 'done' && s !== 'completed') return false;
        if (state.status === 'todo' && s === 'completed') return false;
        if (!state.q) return true;
        const q = norm(state.q.trim());
        return String(b.id) === q || q.split(/\s+/).every(w => haystack[b.id].includes(w));
    }

    let cardsBuilt = false;
    function buildCards() {
        if (cardsBuilt) return;
        cardsBuilt = true;
        cardsEl.innerHTML = list.map(b => `
            <a class="card cat-${b.category}" href="${href(b.id)}" data-id="${b.id}">
                <figure class="plate" data-plate="${b.id}"></figure>
                <div class="meta"><span class="label">Nº ${pad(b.id)}</span><span class="cat-dot"></span></div>
                <h3>${esc(b.title)}</h3>
                <p>${esc(b.subtitle)}</p>
            </a>`).join('');
        const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const b = entry(e.target.dataset.plate);
            plate(e.target, b.id, b.category);
        }), { rootMargin: '300px' }) : null;
        $$('#cards [data-plate]').forEach(el => {
            if (io) io.observe(el); else { const b = entry(el.dataset.plate); plate(el, b.id, b.category); }
        });
    }

    function render() {
        const shown = list.filter(matches);
        const ids = new Set(shown.map(b => b.id));
        rows.forEach(a => { a.parentElement.hidden = !ids.has(Number(a.dataset.id)); });
        if (state.view === 'plates') {
            buildCards();
            $$('#cards .card').forEach(c => { c.hidden = !ids.has(Number(c.dataset.id)); });
        }
        rowsEl.hidden = state.view !== 'list' || !shown.length;
        cardsEl.hidden = state.view !== 'plates' || !shown.length;
        emptyEl.hidden = !!shown.length;
        countEl.textContent = shown.length === list.length ? `${list.length} chapters` : `${shown.length} of ${list.length}`;
        $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === state.domain)));
        $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));

        const p = new URLSearchParams();
        if (state.q) p.set('q', state.q);
        if (state.domain !== 'all') p.set('domain', state.domain);
        const qs = p.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    }
    function setFilter(d) { state.domain = d; render(); }

    let t;
    $('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; render(); }, 80); });
    $('#status').addEventListener('change', e => { state.status = e.target.value; render(); });
    $$('[data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
    $$('[data-view]').forEach(b => b.addEventListener('click', () => {
        state.view = b.dataset.view;
        store.writeStr(store.LS.view, state.view);
        render();
    }));
    $('#clear').addEventListener('click', () => {
        state.q = ''; state.domain = 'all'; state.status = 'all';
        $('#q').value = ''; $('#status').value = 'all';
        render();
    });
    document.addEventListener('keydown', e => {
        if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
            e.preventDefault();
            $('#q').focus();
            $('#q').scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
    });
    render();
    if (params.get('domain') && location.hash === '#index') setTimeout(() => document.getElementById('index').scrollIntoView(), 60);

    // ------------------------------------------------------------ hover preview
    const preview = $('#preview');
    if (preview && matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let current = 0, x = 0, y = 0, raf = 0;
        const move = () => {
            raf = 0;
            const w = preview.offsetWidth, h = preview.offsetHeight;
            const px = Math.min(window.innerWidth - w - 16, x + 28);
            const py = Math.max(16, Math.min(window.innerHeight - h - 16, y - h / 2));
            preview.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(-2deg)`;
        };
        rowsEl.addEventListener('pointermove', e => {
            x = e.clientX; y = e.clientY;
            if (!raf) raf = requestAnimationFrame(move);
        });
        rowsEl.addEventListener('pointerover', e => {
            const row = e.target.closest('.row');
            if (!row) return;
            const id = Number(row.dataset.id);
            if (id !== current) {
                current = id;
                const b = entry(id);
                preview.className = 'preview plate on cat-' + b.category;
                preview.innerHTML = CBH.emblem(b.id, b.category);
                visualFor(b.id).then(src => { if (src && current === id) CBH.showImage(preview, src); });
            } else preview.classList.add('on');
        });
        rowsEl.addEventListener('pointerleave', () => { preview.classList.remove('on'); current = 0; });
    }
})();
