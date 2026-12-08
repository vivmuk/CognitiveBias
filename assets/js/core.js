/* ==========================================================================
   Errata — shared client runtime
   Data · progress · Venice client (chat + images) · key sheet · markdown ·
   generative emblems · theme · quick-jump palette
   ========================================================================== */
(function (global) {
    'use strict';

    const API = (global.CBH_API_BASE || '').replace(/\/+$/, '');
    const LS = { key: 'venice_user_api_key', progress: 'biasProgress', quiz: 'quizScores', activity: 'biasActivity', theme: 'cbh-theme', view: 'cbh-view' };

    // ---------------------------------------------------------------- storage
    function readJson(k, dflt) {
        try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? dflt : v; } catch (_) { return dflt; }
    }
    function writeJson(k, v) {
        try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode */ }
    }
    function readStr(k) { try { return localStorage.getItem(k) || ''; } catch (_) { return ''; } }
    function writeStr(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (_) { /* blocked */ } }

    // ---------------------------------------------------------------- data
    const CATEGORIES = {
        decision: { label: 'Decision & Judgment', short: 'Decision', blurb: 'How we weigh options, time and risk.' },
        social: { label: 'Social Forces', short: 'Social', blurb: 'How other people bend what we think.' },
        memory: { label: 'Memory & Perception', short: 'Perception', blurb: 'How we notice, store and retell.' },
        probability: { label: 'Probability & Evidence', short: 'Evidence', blurb: 'How we misread chance and data.' }
    };
    const index = () => global.CBH_INDEX || [];
    const entry = id => index().find(b => b.id === Number(id)) || null;
    const pad = n => String(n).padStart(3, '0');
    const href = id => `bias-${id}.html`;

    // Same chapter for everyone on a given day.
    function chapterOfTheDay(date = new Date()) {
        const list = index();
        if (!list.length) return null;
        const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
        return list[(day * 37) % list.length];
    }

    // ---------------------------------------------------------------- progress
    const Progress = {
        all() { return readJson(LS.progress, {}); },
        status(id) { return this.all()[id] || 'not-started'; },
        set(id, status) {
            const p = this.all();
            if (status === 'in-progress' && p[id] === 'completed') return;
            if (status === 'not-started') delete p[id]; else p[id] = status;
            writeJson(LS.progress, p);
            this.touch();
        },
        // Quiz results: { [id]: { score, total, at } }. Older builds stored a bare percentage.
        quiz() {
            const raw = readJson(LS.quiz, {});
            const out = {};
            for (const [k, v] of Object.entries(raw)) {
                out[k] = typeof v === 'number' ? { score: Math.round(v / 100 * 3), total: 3, at: 0 } : v;
            }
            return out;
        },
        setQuiz(id, score, total) {
            const q = readJson(LS.quiz, {});
            q[id] = { score, total, at: Date.now() };
            writeJson(LS.quiz, q);
            this.touch();
        },
        touch() {
            const days = readJson(LS.activity, []);
            const today = new Date().toISOString().slice(0, 10);
            if (days[days.length - 1] !== today) { days.push(today); writeJson(LS.activity, days.slice(-400)); }
        },
        streak() {
            const days = new Set(readJson(LS.activity, []));
            let n = 0;
            const d = new Date();
            if (!days.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
            while (days.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
            return n;
        },
        reset() { [LS.progress, LS.quiz, LS.activity].forEach(k => writeStr(k, '')); }
    };

    // ---------------------------------------------------------------- key (BYOK)
    const Key = {
        get() { return readStr(LS.key).trim(); },
        set(v) { writeStr(LS.key, String(v || '').trim()); UI.refreshAI(); dispatch('cbh:key'); },
        clear() { writeStr(LS.key, ''); UI.refreshAI(); dispatch('cbh:key'); }
    };
    function dispatch(name, detail) { try { global.dispatchEvent(new CustomEvent(name, { detail })); } catch (_) { /* old browsers */ } }

    function headers() {
        const h = { 'Content-Type': 'application/json' };
        const k = Key.get();
        if (k) h['x-venice-key'] = k;
        return h;
    }

    // ---------------------------------------------------------------- server status
    let statusPromise = null;
    function status(force) {
        if (!statusPromise || force) {
            statusPromise = fetch(API + '/api/status', { cache: 'no-store' })
                .then(r => (r.ok ? r.json() : Promise.reject(new Error('status ' + r.status))))
                .catch(() => ({ ok: false, offline: true, serverKey: false, cached: [], streaming: false }));
        }
        return statusPromise;
    }
    // 'user' | 'server' | 'none' | 'offline'
    async function aiState() {
        if (Key.get()) return 'user';
        const s = await status();
        if (s.offline) return 'offline';
        return s.serverKey ? 'server' : 'none';
    }

    async function apiError(res) {
        let data = {};
        try { data = await res.json(); } catch (_) { /* not JSON */ }
        const err = new Error(data.error || `Request failed (${res.status})`);
        err.status = res.status;
        err.code = data.code || '';
        return err;
    }

    // ---------------------------------------------------------------- images
    let manifestPromise = null;
    function manifest() {
        if (!manifestPromise) {
            manifestPromise = fetch('images/biases/manifest.json', { cache: 'no-cache' })
                .then(r => (r.ok ? r.json() : { images: {} }))
                .catch(() => ({ images: {} }));
        }
        return manifestPromise;
    }
    const LOCAL_CACHE = 'errata-plates-v1';
    async function localVisual(id) {
        try {
            if (!global.caches) return null;
            const c = await caches.open(LOCAL_CACHE);
            const hit = await c.match(`/local-plate/${id}`);
            return hit ? URL.createObjectURL(await hit.blob()) : null;
        } catch (_) { return null; }
    }
    async function storeLocalVisual(id, dataUrl) {
        try {
            if (!global.caches) return;
            const blob = await (await fetch(dataUrl)).blob();
            const c = await caches.open(LOCAL_CACHE);
            await c.put(`/local-plate/${id}`, new Response(blob, { headers: { 'Content-Type': blob.type } }));
        } catch (_) { /* storage blocked */ }
    }

    // Best available plate for a bias without spending anything (or null).
    async function visualFor(id) {
        const m = await manifest();
        if (m.images && m.images[id]) return 'images/biases/' + m.images[id];
        const s = await status();
        if (s.cached && s.cached.includes(Number(id))) return API + '/api/bias-image/' + id;
        return localVisual(id);
    }

    // Generate with Venice. opts: { biasId, scenario, regenerate }
    async function generateVisual(opts) {
        const res = await fetch(API + '/api/venice/image', { method: 'POST', headers: headers(), body: JSON.stringify(opts || {}) });
        if (!res.ok) throw await apiError(res);
        const data = await res.json();
        const src = data.url ? (API ? API + '/' + data.url : data.url) : data.image;
        if (opts.biasId && !opts.scenario && data.image) storeLocalVisual(opts.biasId, data.image);
        return { src, ...data };
    }

    // Fill a .plate element with the emblem, then fade in a cached render if one exists.
    function plate(el, id, category, { fetchCached = true } = {}) {
        if (!el) return;
        el.classList.add('cat-' + category);
        if (!el.querySelector('svg.emblem')) el.insertAdjacentHTML('afterbegin', emblem(id, category));
        if (fetchCached) visualFor(id).then(src => { if (src) showImage(el, src); });
    }
    function showImage(el, src, alt = '') {
        let img = el.querySelector('img');
        if (!img) { img = document.createElement('img'); img.alt = alt; img.decoding = 'async'; el.appendChild(img); }
        img.classList.remove('in');
        img.onload = () => img.classList.add('in');
        img.onerror = () => img.remove();
        img.src = src;
    }

    // ---------------------------------------------------------------- chat
    // messages: [{role, content}] (user/assistant only — the server adds the chapter's
    // system prompt from biasId). onUpdate(fullText) fires as text arrives.
    async function chat(messages, { biasId, onUpdate, search = 'off', signal, maxTokens = 1400 } = {}) {
        const body = { biasId, messages, temperature: 0.7, max_tokens: maxTokens, venice_parameters: { enable_web_search: search } };

        const once = async stream => {
            const res = await fetch(API + '/api/venice', { method: 'POST', headers: headers(), signal, body: JSON.stringify({ ...body, stream }) });
            if (!res.ok) throw await apiError(res);
            const type = res.headers.get('content-type') || '';
            if (!type.includes('event-stream') || !res.body) {
                const data = await res.json().catch(() => ({}));
                if (data.error) { const e = new Error(typeof data.error === 'string' ? data.error : data.error.message); e.status = 502; throw e; }
                const msg = data.choices && data.choices[0] && (data.choices[0].message || data.choices[0].delta);
                const text = stripThinking(contentText(msg && msg.content));
                onUpdate && onUpdate(text);
                return text;
            }
            let full = '';
            let streamErr = null;
            const reader = res.body.getReader();
            const dec = new TextDecoder();
            let buf = '';
            const handle = line => {
                const t = line.trim();
                if (!t.startsWith('data:')) return;
                const payload = t.slice(5).trim();
                if (!payload || payload === '[DONE]') return;
                let j;
                try { j = JSON.parse(payload); } catch (_) { return; }
                if (j.error) { streamErr = j.error; return; }
                const c = j.choices && j.choices[0];
                const piece = c && contentText((c.delta && c.delta.content) || (c.message && c.message.content));
                if (piece) { full += piece; onUpdate && onUpdate(stripThinking(full)); }
            };
            for (;;) {
                const { value, done } = await reader.read();
                if (done) break;
                buf += dec.decode(value, { stream: true });
                const lines = buf.split(/\r?\n/);
                buf = lines.pop();
                lines.forEach(handle);
            }
            if (buf) handle(buf);
            const text = stripThinking(full);
            if (streamErr && !text) {
                const e = new Error(streamErr.message || 'The answer was interrupted.');
                e.status = streamErr.status || 502; e.code = streamErr.code || '';
                throw e;
            }
            if (streamErr) { const e = new Error(streamErr.message || 'The answer was cut off.'); e.partial = text; e.status = 502; throw e; }
            return text;
        };

        let text = await once(true);
        // Some proxies swallow event streams: fall back to one buffered request.
        if (!text.trim() && !(signal && signal.aborted)) text = await once(false);
        if (!text.trim()) { const e = new Error('The mentor returned an empty answer. Try again.'); e.status = 502; throw e; }
        return text;
    }

    function contentText(c) {
        if (typeof c === 'string') return c;
        if (Array.isArray(c)) return c.map(p => (typeof p === 'string' ? p : (p && p.text) || '')).join('');
        return '';
    }
    function stripThinking(s) {
        return String(s || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/^[\s\S]*?<\/think>/, '').replace(/<think>[\s\S]*$/, '').replace(/^\s+/, '');
    }

    // ---------------------------------------------------------------- markdown (safe)
    const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    function inline(s) {
        return s
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/__([^_]+)__/g, '<strong>$1</strong>')
            .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>')
            .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
            .replace(/\^([\d,\s]+)\^/g, '<sup>[$1]</sup>');
    }

    function markdown(src) {
        const lines = esc(stripThinking(src)).split(/\r?\n/);
        let html = '';
        let para = [];
        let list = null;
        const flush = () => { if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } };
        const close = () => { if (list) { html += `</${list}>`; list = null; } };
        for (const raw of lines) {
            const line = raw.trimEnd();
            let m;
            if (!line.trim()) { flush(); close(); continue; }
            if ((m = /^(#{1,6})\s+(.*)$/.exec(line))) {
                flush(); close();
                html += `<h3>${inline(m[2].replace(/#+$/, ''))}</h3>`;
            } else if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
                flush(); close(); html += '<hr>';
            } else if ((m = /^\s*[-*•]\s+(.*)$/.exec(line))) {
                flush(); if (list !== 'ul') { close(); html += '<ul>'; list = 'ul'; }
                html += '<li>' + inline(m[1]) + '</li>';
            } else if ((m = /^\s*\d+[.)]\s+(.*)$/.exec(line))) {
                flush(); if (list !== 'ol') { close(); html += '<ol>'; list = 'ol'; }
                html += '<li>' + inline(m[1]) + '</li>';
            } else if ((m = /^&gt;\s?(.*)$/.exec(line))) {
                flush(); close(); html += '<blockquote>' + inline(m[1]) + '</blockquote>';
            } else {
                if (list) close();
                para.push(line.trim());
            }
        }
        flush(); close();
        return html;
    }

    // ---------------------------------------------------------------- emblems
    function rng(seed) {
        let a = seed >>> 0;
        return () => {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const f = n => Math.round(n * 10) / 10;

    // Deterministic Swiss-style composition, 4:5. Colours come from CSS classes so the
    // emblem follows the light / dark theme and the chapter's domain.
    function emblem(id, category) {
        const r = rng(id * 7919 + 101);
        const W = 400, H = 500;
        const pick = (a, b) => a + r() * (b - a);
        let g = '';
        // faint construction grid
        let grid = '<g class="grid">';
        for (let x = 100; x < W; x += 100) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke-width="1"/>`;
        for (let y = 100; y < H; y += 100) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke-width="1"/>`;
        grid += '</g>';

        switch (id % 6) {
            case 0: { // orb and horizon
                const cx = pick(140, 260), cy = pick(190, 260), rad = pick(105, 140);
                const hy = f(cy + rad * pick(.2, .6));
                g += `<circle class="cat" cx="${f(cx)}" cy="${f(cy)}" r="${f(rad)}"/>`;
                g += `<rect class="bg" x="0" y="${hy}" width="${W}" height="${H - hy}"/>`;
                g += `<line class="ink-s" x1="40" y1="${hy}" x2="${W - 40}" y2="${hy}" stroke-width="2"/>`;
                g += `<circle class="ink-s" cx="${f(cx + pick(-30, 30))}" cy="${f(hy + pick(60, 110))}" r="${f(rad * .38)}" stroke-width="1.5"/>`;
                g += `<circle class="acc" cx="${f(pick(70, 330))}" cy="${f(pick(60, 110))}" r="9"/>`;
                break;
            }
            case 1: { // offset halves
                const cx = 200 + pick(-30, 30), cy = pick(220, 270), rad = pick(110, 140), d = pick(28, 64);
                g += `<path class="cat" d="M ${f(cx - rad - d / 2)} ${f(cy)} A ${f(rad)} ${f(rad)} 0 0 1 ${f(cx + rad - d / 2)} ${f(cy)} Z"/>`;
                g += `<path class="ink" d="M ${f(cx - rad + d / 2)} ${f(cy + 14)} A ${f(rad)} ${f(rad)} 0 0 0 ${f(cx + rad + d / 2)} ${f(cy + 14)} Z"/>`;
                g += `<rect class="acc" x="${f(pick(50, 300))}" y="${f(pick(50, 90))}" width="26" height="26"/>`;
                break;
            }
            case 2: { // bars
                const n = 6 + Math.floor(r() * 3), bw = 22, gap = (W - 80 - n * bw) / (n - 1), base = 420;
                const hot = Math.floor(r() * n);
                for (let i = 0; i < n; i++) {
                    const h = f(pick(50, 270));
                    g += `<rect class="${i === hot ? 'acc' : 'ink'}" x="${f(40 + i * (bw + gap))}" y="${f(base - h)}" width="${bw}" height="${h}"/>`;
                }
                g += `<line class="ink-s" x1="40" y1="${base}" x2="${W - 40}" y2="${base}" stroke-width="2"/>`;
                g += `<circle class="cat" cx="${f(pick(110, 290))}" cy="${f(pick(85, 120))}" r="${f(pick(34, 52))}"/>`;
                break;
            }
            case 3: { // field of dots, one out of place
                const cols = 6, rows = 8, sx = 56, sy = 52, ox = 60, oy = 70;
                const oc = Math.floor(r() * cols), orow = Math.floor(r() * rows);
                g += `<circle class="cat" cx="${f(pick(150, 250))}" cy="${f(pick(200, 300))}" r="${f(pick(110, 150))}" opacity=".9"/>`;
                for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
                    if (i === oc && j === orow) continue;
                    g += `<circle class="ink" cx="${ox + i * sx}" cy="${oy + j * sy}" r="4.5"/>`;
                }
                g += `<circle class="acc" cx="${f(ox + oc * sx + pick(18, 30))}" cy="${f(oy + orow * sy + pick(14, 24))}" r="10"/>`;
                break;
            }
            case 4: { // quarter arcs from a corner
                const corner = Math.floor(r() * 4);
                const cx = corner % 2 ? W - 40 : 40, cy = corner > 1 ? H - 40 : 40;
                const n = 5 + Math.floor(r() * 3);
                for (let i = 1; i <= n; i++) {
                    const rad = i * 52;
                    g += `<circle class="${i === n ? 'cat-s' : 'ink-s'}" cx="${cx}" cy="${cy}" r="${rad}" stroke-width="${i === n ? 14 : 1.5}"/>`;
                }
                g += `<rect class="bg" x="-1" y="-1" width="${W + 2}" height="40"/><rect class="bg" x="-1" y="${H - 40}" width="${W + 2}" height="41"/>`;
                g += `<rect class="bg" x="-1" y="-1" width="40" height="${H + 2}"/><rect class="bg" x="${W - 40}" y="-1" width="41" height="${H + 2}"/>`;
                const a = pick(.2, 1.3), rad = n * 52;
                const ax = corner % 2 ? cx - Math.cos(a) * rad : cx + Math.cos(a) * rad;
                const ay = corner > 1 ? cy - Math.sin(a) * rad : cy + Math.sin(a) * rad;
                if (ax > 50 && ax < W - 50 && ay > 50 && ay < H - 50) g += `<circle class="acc" cx="${f(ax)}" cy="${f(ay)}" r="12"/>`;
                else g += `<circle class="acc" cx="${W / 2}" cy="${H / 2}" r="12"/>`;
                break;
            }
            default: { // stacked sheets
                const n = 3 + Math.floor(r() * 3), w = pick(170, 220), h = pick(220, 270);
                const x0 = pick(60, 110), y0 = pick(70, 110), dx = pick(14, 26), dy = pick(14, 26);
                for (let i = 0; i < n; i++) {
                    const last = i === n - 1;
                    g += `<rect class="${last ? 'cat' : 'bg'}" x="${f(x0 + i * dx)}" y="${f(y0 + i * dy)}" width="${f(w)}" height="${f(h)}"/>`;
                    g += `<rect class="ink-s" x="${f(x0 + i * dx)}" y="${f(y0 + i * dy)}" width="${f(w)}" height="${f(h)}" stroke-width="1.5"/>`;
                }
                const lx = f(x0 + (n - 1) * dx), ly = f(y0 + (n - 1) * dy + h + 40);
                g += `<line class="ink-s" x1="${lx}" y1="${ly}" x2="${f(Math.min(W - 40, lx + w))}" y2="${ly}" stroke-width="2"/>`;
                g += `<rect class="acc" x="${f(Math.min(W - 60, lx + w - 20))}" y="${f(ly - 9)}" width="18" height="18" transform="rotate(45 ${f(Math.min(W - 51, lx + w - 11))} ${ly})"/>`;
            }
        }
        return `<svg class="emblem cat-${category}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="bg" width="${W}" height="${H}"/>${grid}${g}</svg>`;
    }

    // ---------------------------------------------------------------- UI chrome
    const ICON = {
        sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
        moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z"/></svg>'
    };

    const UI = {
        toast(text, ms = 3800) {
            let zone = document.querySelector('.toasts');
            if (!zone) { zone = document.createElement('div'); zone.className = 'toasts'; zone.setAttribute('role', 'status'); document.body.appendChild(zone); }
            const t = document.createElement('div');
            t.className = 'toast';
            t.textContent = text;
            zone.appendChild(t);
            setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, ms);
        },

        async refreshAI() {
            const pill = document.querySelector('.ai-pill');
            if (!pill) return;
            const s = await aiState();
            pill.dataset.state = s;
            const lbl = pill.querySelector('.lbl');
            const text = { user: 'Your key', server: 'Mentor online', none: 'Add AI key', offline: 'Offline' }[s];
            if (lbl) lbl.textContent = text;
            pill.title = {
                user: 'The mentor and plates use your Venice key.',
                server: 'The mentor and plates are powered by this site’s Venice key.',
                none: 'Add a Venice API key to enable the mentor and image plates.',
                offline: 'The AI proxy is unreachable. Reading and quizzes still work.'
            }[s];
        },

        openKey(reason) {
            let m = document.getElementById('key-sheet');
            if (!m) {
                m = document.createElement('div');
                m.id = 'key-sheet';
                m.className = 'modal';
                m.setAttribute('role', 'dialog');
                m.setAttribute('aria-modal', 'true');
                m.setAttribute('aria-labelledby', 'key-title');
                m.innerHTML = `
                    <div class="sheet">
                        <span class="label">AI access</span>
                        <h3 id="key-title">Your Venice key</h3>
                        <p>The mentor and image plates run on Venice AI. Your key stays in this browser and is forwarded to Venice only with your own requests; the server never stores it.</p>
                        <p class="reason" hidden></p>
                        <p class="server-note" hidden>This site already provides a shared key, so yours is optional. Add one for higher limits.</p>
                        <label class="sr-only" for="key-input">Venice API key</label>
                        <input id="key-input" class="field" type="password" placeholder="Paste your Venice API key" autocomplete="off" spellcheck="false">
                        <div class="row-actions">
                            <button class="btn btn-sm" type="button" data-act="save">Save key</button>
                            <button class="link" type="button" data-act="clear">Remove</button>
                            <button class="link" type="button" data-act="close" style="margin-left:auto">Close</button>
                        </div>
                        <p style="margin:18px 0 0"><a class="link" href="https://venice.ai/settings/api" target="_blank" rel="noopener">Get a key at venice.ai ↗</a></p>
                    </div>`;
                document.body.appendChild(m);
                const input = m.querySelector('input');
                const close = () => { m.classList.remove('open'); if (UI._lastFocus) UI._lastFocus.focus(); };
                m.addEventListener('click', e => {
                    const act = e.target.dataset && e.target.dataset.act;
                    if (e.target === m || act === 'close') close();
                    if (act === 'save' && input.value.trim()) { Key.set(input.value); close(); UI.toast('Key saved. The mentor is ready.'); }
                    if (act === 'clear') { Key.clear(); input.value = ''; UI.toast('Key removed from this browser.'); }
                });
                m.addEventListener('keydown', e => {
                    if (e.key === 'Escape') close();
                    if (e.key === 'Enter' && e.target === input) m.querySelector('[data-act=save]').click();
                });
            }
            UI._lastFocus = document.activeElement;
            const r = m.querySelector('.reason');
            r.textContent = reason || '';
            r.hidden = !reason;
            status().then(s => { m.querySelector('.server-note').hidden = !s.serverKey; });
            m.querySelector('input').value = Key.get();
            m.classList.add('open');
            setTimeout(() => m.querySelector('input').focus(), 30);
        },

        // Translate API failures into the next step for the learner.
        explain(err, what) {
            if (err && (err.code === 'NO_KEY' || err.code === 'BAD_KEY' || err.status === 401)) {
                return { text: err.code === 'NO_KEY' ? `${what} needs a Venice API key.` : 'Venice rejected the API key. Check it and try again.', key: true };
            }
            if (err && err.status === 402) return { text: 'The Venice account is out of credits. Top it up at venice.ai, or use another key.', key: true };
            if (err && err.status === 429) return { text: err.message || 'Too many requests. Give it a minute.' };
            if (err && /Failed to fetch|NetworkError|Load failed/i.test(err.message)) return { text: 'Couldn’t reach the AI service. Check your connection and try again.' };
            return { text: (err && err.message) || 'Something went wrong.' };
        },

        theme() {
            const cur = document.documentElement.dataset.theme
                || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            const next = cur === 'dark' ? 'light' : 'dark';
            document.documentElement.dataset.theme = next;
            writeStr(LS.theme, next);
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.content = next === 'dark' ? '#11100e' : '#f3efe6';
        },

        // ⌘K / "/" quick jump to any chapter.
        openJump() {
            let m = document.getElementById('jump');
            if (!m) {
                m = document.createElement('div');
                m.id = 'jump';
                m.className = 'modal';
                m.setAttribute('role', 'dialog');
                m.setAttribute('aria-modal', 'true');
                m.setAttribute('aria-label', 'Jump to a chapter');
                m.innerHTML = `<div class="sheet jump">
                    <input type="search" placeholder="Jump to a bias…" aria-label="Search chapters" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="jump-list">
                    <ul id="jump-list" role="listbox"></ul>
                    <div class="hint label"><span>↑↓ to move</span><span>↵ to open</span><span>esc to close</span></div>
                </div>`;
                document.body.appendChild(m);
                const input = m.querySelector('input');
                const ul = m.querySelector('ul');
                let sel = 0, items = [];
                const draw = () => {
                    const q = input.value.trim().toLowerCase();
                    items = index().filter(b => !q || b.title.toLowerCase().includes(q) || b.subtitle.toLowerCase().includes(q) || String(b.id) === q).slice(0, 40);
                    sel = Math.min(sel, Math.max(0, items.length - 1));
                    ul.innerHTML = items.map((b, i) => `<li><a role="option" href="${href(b.id)}" aria-selected="${i === sel}"><span class="label">${pad(b.id)}</span><span class="t">${esc(b.title)}</span><span class="cat-dot cat-${b.category}"></span></a></li>`).join('')
                        || '<li class="muted" style="padding:16px">No chapter matches.</li>';
                    const a = ul.querySelector('[aria-selected="true"]');
                    if (a) a.scrollIntoView({ block: 'nearest' });
                };
                input.addEventListener('input', () => { sel = 0; draw(); });
                m.addEventListener('keydown', e => {
                    if (e.key === 'Escape') m.classList.remove('open');
                    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); draw(); }
                    if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
                    if (e.key === 'Enter' && items[sel]) location.href = href(items[sel].id);
                });
                m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
                m._draw = draw;
            }
            m.classList.add('open');
            const input = m.querySelector('input');
            input.value = '';
            m._draw();
            input.focus();
        },

        reveal() {
            const els = document.querySelectorAll('.rise');
            if (!('IntersectionObserver' in global)) { els.forEach(e => e.classList.add('in')); return; }
            const io = new IntersectionObserver(entries => entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            }), { rootMargin: '0px 0px -6% 0px' });
            els.forEach(e => io.observe(e));
        },

        initChrome() {
            document.querySelectorAll('[data-open-key]').forEach(b => b.addEventListener('click', () => UI.openKey()));
            document.querySelectorAll('[data-theme-toggle]').forEach(b => {
                if (!b.innerHTML.trim()) b.innerHTML = ICON.sun + ICON.moon;
                b.addEventListener('click', UI.theme);
            });
            document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', UI.openJump));
            document.querySelectorAll('[data-random]').forEach(a => a.addEventListener('click', e => {
                const list = index();
                if (!list.length) return;
                e.preventDefault();
                location.href = href(list[Math.floor(Math.random() * list.length)].id);
            }));
            document.addEventListener('keydown', e => {
                const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
                if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !document.querySelector('[data-search]'))) {
                    e.preventDefault(); UI.openJump();
                }
            });
            UI.refreshAI();
            UI.reveal();
        }
    };

    global.CBH = {
        API, CATEGORIES, index, entry, pad, href, chapterOfTheDay,
        Progress, Key, status, aiState, manifest, visualFor, generateVisual, plate, showImage,
        chat, markdown, esc, emblem, rng, UI, store: { readStr, writeStr, LS }
    };
})(window);
