/* ==========================================================================
   Cognitive Bias Hub — shared client runtime
   Data helpers · progress store · Venice client (chat + images) · BYOK key
   modal · markdown renderer · generative sigils · cosmos backdrop
   ========================================================================== */
(function (global) {
    'use strict';

    const API = (global.CBH_API_BASE || '').replace(/\/+$/, '');
    const LS = {
        key: 'venice_user_api_key',
        progress: 'biasProgress',
        quiz: 'quizScores',
        activity: 'biasActivity'
    };

    // ---------------------------------------------------------------- storage
    function readJson(k, dflt) {
        try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? dflt : v; } catch (_) { return dflt; }
    }
    function writeJson(k, v) {
        try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode */ }
    }

    // ---------------------------------------------------------------- data
    const CATEGORIES = {
        decision: { label: 'Decision Making', short: 'Decision' },
        social: { label: 'Social Dynamics', short: 'Social' },
        memory: { label: 'Memory & Recall', short: 'Memory' },
        probability: { label: 'Probability & Logic', short: 'Probability' }
    };
    const CAT_IDS = {
        probability: [1, 2, 3, 19, 24, 26, 27, 28, 33, 55, 58, 61, 75, 95, 96, 97],
        social: [4, 6, 9, 18, 22, 25, 32, 35, 36, 37, 38, 45, 65, 66, 72, 77, 79, 86, 87, 89],
        memory: [13, 14, 43, 46, 62, 64, 70, 73, 78, 88, 93]
    };
    const ADVANCED = [7, 8, 15, 18, 19, 24, 25, 33, 55, 56, 58, 75, 76, 91, 92, 94, 97, 98, 99];
    const BEGINNER = [1, 2, 4, 6, 10, 13, 22];

    function categoryOf(id) {
        for (const [cat, ids] of Object.entries(CAT_IDS)) if (ids.includes(id)) return cat;
        return 'decision';
    }
    function difficultyOf(id) {
        return ADVANCED.includes(id) ? 'Advanced' : BEGINNER.includes(id) ? 'Beginner' : 'Intermediate';
    }
    let cache = null;
    function allBiases() {
        if (cache) return cache;
        // all-99-biases.js declares a top-level const, which is global but not on window.
        // eslint-disable-next-line no-undef
        const src = typeof all99CognitiveBiases !== 'undefined' ? all99CognitiveBiases : (global.all99CognitiveBiases || []);
        cache = src.map(b => ({ ...b, category: categoryOf(b.id), difficulty: difficultyOf(b.id) }));
        return cache;
    }
    function getBias(id) { return allBiases().find(b => b.id === Number(id)) || null; }
    const pad = n => String(n).padStart(3, '0');

    // ---------------------------------------------------------------- progress
    const Progress = {
        all() { return readJson(LS.progress, {}); },
        status(id) { return this.all()[id] || 'not-started'; },
        set(id, status) {
            const p = this.all();
            if (status === 'in-progress' && p[id] === 'completed') return;
            p[id] = status;
            writeJson(LS.progress, p);
            this.touch();
        },
        quiz() { return readJson(LS.quiz, {}); },
        setQuiz(id, score) { const q = this.quiz(); q[id] = score; writeJson(LS.quiz, q); this.touch(); },
        touch() {
            const days = readJson(LS.activity, []);
            const today = new Date().toISOString().slice(0, 10);
            if (days[days.length - 1] !== today) { days.push(today); writeJson(LS.activity, days.slice(-400)); }
        },
        streak() {
            const days = new Set(readJson(LS.activity, []));
            let n = 0;
            const d = new Date();
            if (!days.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1); // streak survives until tomorrow
            while (days.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
            return n;
        },
        reset() {
            [LS.progress, LS.quiz, LS.activity].forEach(k => { try { localStorage.removeItem(k); } catch (_) {} });
        }
    };

    // ---------------------------------------------------------------- key (BYOK)
    const Key = {
        get() { try { return (localStorage.getItem(LS.key) || '').trim(); } catch (_) { return ''; } },
        set(v) { try { localStorage.setItem(LS.key, String(v).trim()); } catch (_) {} UI.refreshKey(); },
        clear() { try { localStorage.removeItem(LS.key); } catch (_) {} UI.refreshKey(); }
    };
    // Backwards-compatible globals used by the old byok.js kit.
    global.getVeniceKey = () => Key.get();

    function headers() {
        const h = { 'Content-Type': 'application/json' };
        const k = Key.get();
        if (k) h['x-venice-key'] = k;
        return h;
    }

    // ---------------------------------------------------------------- server status
    let statusPromise = null;
    function status() {
        if (!statusPromise) {
            statusPromise = fetch(API + '/api/status', { cache: 'no-store' })
                .then(r => (r.ok ? r.json() : Promise.reject(new Error('status ' + r.status))))
                .catch(() => ({ ok: false, offline: true, serverKey: false, cached: [], streaming: false }));
        }
        return statusPromise;
    }
    async function aiAvailable() {
        const s = await status();
        return { ok: !s.offline && (s.serverKey || !!Key.get()), status: s };
    }

    async function apiError(res) {
        let data = {};
        try { data = await res.json(); } catch (_) {}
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
    const LOCAL_CACHE = 'cbh-visuals-v1';
    async function localVisual(id) {
        try {
            if (!global.caches) return null;
            const c = await caches.open(LOCAL_CACHE);
            const hit = await c.match(`/local-visual/${id}`);
            return hit ? URL.createObjectURL(await hit.blob()) : null;
        } catch (_) { return null; }
    }
    async function storeLocalVisual(id, dataUrl) {
        try {
            if (!global.caches) return;
            const blob = await (await fetch(dataUrl)).blob();
            const c = await caches.open(LOCAL_CACHE);
            await c.put(`/local-visual/${id}`, new Response(blob, { headers: { 'Content-Type': blob.type } }));
        } catch (_) { /* storage blocked */ }
    }

    // Best available visual for a bias without spending anything (or null).
    async function visualFor(id) {
        const m = await manifest();
        if (m.images && m.images[id]) return 'images/biases/' + m.images[id];
        const s = await status();
        if (s.cached && s.cached.includes(id)) return API + '/api/bias-image/' + id;
        return localVisual(id);
    }

    // Generate via Venice. opts: { biasId, scenario, regenerate }
    async function generateVisual(opts) {
        const res = await fetch(API + '/api/venice/image', {
            method: 'POST', headers: headers(), body: JSON.stringify(opts || {})
        });
        if (!res.ok) throw await apiError(res);
        const data = await res.json();
        const src = data.url ? (API ? API + '/' + data.url : data.url) : data.image;
        if (opts.biasId && !opts.scenario && data.image) storeLocalVisual(opts.biasId, data.image);
        return { src, ...data };
    }

    // ---------------------------------------------------------------- chat
    // messages: [{role, content}]. onUpdate(fullText) called as tokens arrive.
    async function chat(messages, { onUpdate, search = 'off', signal, maxTokens = 1600 } = {}) {
        const res = await fetch(API + '/api/venice', {
            method: 'POST',
            headers: headers(),
            signal,
            body: JSON.stringify({
                messages, stream: true, temperature: 0.7, max_tokens: maxTokens,
                venice_parameters: { enable_web_search: search }
            })
        });
        if (!res.ok) throw await apiError(res);

        let full = '';
        const type = res.headers.get('content-type') || '';
        if (type.includes('event-stream') && res.body) {
            const reader = res.body.getReader();
            const dec = new TextDecoder();
            let buf = '';
            for (;;) {
                const { value, done } = await reader.read();
                if (done) break;
                buf += dec.decode(value, { stream: true });
                const lines = buf.split('\n');
                buf = lines.pop();
                for (const line of lines) {
                    const t = line.trim();
                    if (!t.startsWith('data:')) continue;
                    const payload = t.slice(5).trim();
                    if (payload === '[DONE]') continue;
                    try {
                        const j = JSON.parse(payload);
                        const delta = j.choices && j.choices[0] && (j.choices[0].delta || {}).content;
                        if (delta) { full += delta; onUpdate && onUpdate(full); }
                    } catch (_) { /* keep-alive or partial */ }
                }
            }
        } else {
            const data = await res.json();
            full = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
            onUpdate && onUpdate(full);
        }
        return stripThinking(full);
    }

    function stripThinking(s) {
        return String(s || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/<think>[\s\S]*$/, '').trim();
    }

    // ---------------------------------------------------------------- markdown (safe)
    const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    function inline(s) {
        return s
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/__([^_]+)__/g, '<strong>$1</strong>')
            .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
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
                const lvl = m[1].length <= 2 ? 2 : m[1].length === 3 ? 3 : 4;
                html += `<h${lvl}>${inline(m[2].replace(/#+$/, ''))}</h${lvl}>`;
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

    // ---------------------------------------------------------------- generative sigil
    function rng(seed) {
        let a = seed >>> 0;
        return () => {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const ACCENTS = { decision: '#5ef2ff', social: '#b49bff', memory: '#ffc46b', probability: '#6dffc0' };

    // Deterministic holographic emblem used until/unless a Venice render exists.
    function sigil(id, category, { animate = false } = {}) {
        const r = rng(id * 7919 + 17);
        const c = ACCENTS[category] || ACCENTS.decision;
        const uid = 's' + id + '_' + Math.floor(Math.random() * 1e6);
        const cx = 200, cy = 200;
        const rings = 3 + Math.floor(r() * 3);
        const sides = 3 + (id % 6);
        let body = '';
        const nodes = [];
        for (let i = 0; i < rings; i++) {
            const rad = 52 + i * (118 / rings) + r() * 10;
            const dash = `${2 + Math.floor(r() * 14)} ${4 + Math.floor(r() * 18)}`;
            body += `<circle cx="${cx}" cy="${cy}" r="${rad.toFixed(1)}" fill="none" stroke="${c}" stroke-opacity="${(0.18 + r() * 0.3).toFixed(2)}" stroke-width="${(0.6 + r() * 1.2).toFixed(2)}" stroke-dasharray="${dash}">` +
                (animate ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${i % 2 ? -360 : 360} ${cx} ${cy}" dur="${40 + i * 18}s" repeatCount="indefinite"/>` : '') +
                '</circle>';
            const count = 2 + Math.floor(r() * 4);
            for (let k = 0; k < count; k++) {
                const a = r() * Math.PI * 2;
                nodes.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
            }
        }
        for (let i = 0; i < nodes.length; i++) {
            const j = Math.floor(r() * nodes.length);
            if (i === j) continue;
            body += `<line x1="${nodes[i][0].toFixed(1)}" y1="${nodes[i][1].toFixed(1)}" x2="${nodes[j][0].toFixed(1)}" y2="${nodes[j][1].toFixed(1)}" stroke="${c}" stroke-opacity=".16" stroke-width=".8"/>`;
        }
        nodes.forEach(([x, y]) => {
            body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6 + r() * 2.4).toFixed(1)}" fill="${c}" filter="url(#${uid}b)"/>`;
        });
        const poly = (rad, rot) => Array.from({ length: sides }, (_, i) => {
            const a = rot + (i / sides) * Math.PI * 2;
            return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
        }).join(' ');
        const rot = r() * Math.PI;
        body += `<polygon points="${poly(40, rot)}" fill="url(#${uid}g)" stroke="${c}" stroke-width="1.4" filter="url(#${uid}b)"/>`;
        body += `<polygon points="${poly(24, rot + Math.PI / sides)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>`;
        body += `<circle cx="${cx}" cy="${cy}" r="4" fill="#fff"/>`;

        return `<svg class="sigil" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generative emblem">` +
            `<defs><radialGradient id="${uid}r" cx="50%" cy="50%" r="65%"><stop offset="0" stop-color="${c}" stop-opacity=".28"/><stop offset=".55" stop-color="#1a1650" stop-opacity=".55"/><stop offset="1" stop-color="#04050d"/></radialGradient>` +
            `<linearGradient id="${uid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="#a98bff" stop-opacity=".15"/></linearGradient>` +
            `<filter id="${uid}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
            `<rect width="400" height="400" fill="url(#${uid}r)"/>${body}</svg>`;
    }

    // ---------------------------------------------------------------- UI chrome
    const UI = {
        toast(html, ms = 4200) {
            let zone = document.querySelector('.toast-zone');
            if (!zone) { zone = document.createElement('div'); zone.className = 'toast-zone'; zone.setAttribute('role', 'status'); document.body.appendChild(zone); }
            const t = document.createElement('div');
            t.className = 'toast';
            t.innerHTML = html;
            zone.appendChild(t);
            setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, ms);
        },

        async refreshKey() {
            const dot = document.querySelector('.key-dot');
            const lbl = document.querySelector('.key-btn .lbl');
            if (!dot) return;
            const s = await status();
            const mine = !!Key.get();
            dot.className = 'key-dot' + (mine ? ' on' : s.serverKey ? ' server' : '');
            if (lbl) lbl.textContent = mine ? 'Your key' : s.serverKey ? 'AI online' : 'Add key';
            dot.parentElement.title = mine ? 'Using your Venice key' : s.serverKey ? 'Using the hub’s shared Venice key' : 'No Venice key — AI features need one';
        },

        openKey(reason) {
            let m = document.getElementById('key-modal');
            if (!m) {
                m = document.createElement('div');
                m.id = 'key-modal';
                m.className = 'modal';
                m.setAttribute('role', 'dialog');
                m.setAttribute('aria-modal', 'true');
                m.setAttribute('aria-labelledby', 'key-title');
                m.innerHTML = `
                    <div class="modal-card glass">
                        <span class="mono eyebrow">Neural uplink</span>
                        <h3 id="key-title">Your Venice API key</h3>
                        <p>Powers the AI mentor and visual renders. Stored only in this browser and sent with your requests to this hub's proxy, which forwards it to Venice. It is never stored on the server.</p>
                        <p class="reason" hidden></p>
                        <p class="server-note" hidden>This hub already has a shared key, so yours is optional. Add one for higher limits.</p>
                        <label class="sr-only" for="key-input">Venice API key</label>
                        <input id="key-input" type="password" placeholder="Paste your Venice API key" autocomplete="off" spellcheck="false">
                        <div class="row">
                            <button class="btn btn-sm" data-act="save">Save key</button>
                            <button class="btn btn-ghost btn-sm" data-act="clear">Remove</button>
                            <button class="btn btn-ghost btn-sm" data-act="close" style="margin-left:auto">Close</button>
                        </div>
                        <a class="ref" href="https://venice.ai/chat?ref=yN8qqI" target="_blank" rel="noopener">No key yet? Get one at venice.ai ↗</a>
                    </div>`;
                document.body.appendChild(m);
                const input = m.querySelector('input');
                const close = () => { m.classList.remove('open'); if (UI._lastFocus) UI._lastFocus.focus(); };
                m.addEventListener('click', e => {
                    const act = e.target.dataset && e.target.dataset.act;
                    if (e.target === m || act === 'close') close();
                    if (act === 'save' && input.value.trim()) { Key.set(input.value); close(); UI.toast('◈ Key saved. AI features are online.'); }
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

        // Translate API failures into the right next step for the learner.
        handleError(err, what) {
            if (err && (err.code === 'NO_KEY' || err.status === 401)) {
                UI.openKey(err.code === 'NO_KEY' ? `Add a Venice key to use ${what}.` : 'Venice rejected the key. Check it and try again.');
                return 'A Venice API key is needed for this.';
            }
            if (err && err.status === 402) return 'The Venice account is out of credits. Top it up at venice.ai or use a different key.';
            if (err && err.status === 429) return err.message || 'Rate limited. Give it a minute.';
            if (err && /Failed to fetch|NetworkError/i.test(err.message)) return 'Could not reach the hub’s AI proxy. Is the server running?';
            return (err && err.message) || 'Something went wrong.';
        },

        initChrome() {
            document.querySelectorAll('[data-open-key]').forEach(b => b.addEventListener('click', () => UI.openKey()));
            UI.refreshKey();
            UI.cosmos();
            UI.reveal();
            document.addEventListener('keydown', e => {
                if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
                    const s = document.querySelector('[data-search]');
                    if (s) { e.preventDefault(); s.focus(); }
                }
            });
        },

        reveal() {
            const els = document.querySelectorAll('.reveal');
            if (!('IntersectionObserver' in global)) { els.forEach(e => e.classList.add('in')); return; }
            const io = new IntersectionObserver(entries => entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            }), { rootMargin: '0px 0px -8% 0px' });
            els.forEach(e => io.observe(e));
        },

        tilt(el) {
            if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
            el.addEventListener('pointermove', e => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                el.style.setProperty('--ry', ((x - 0.5) * 8).toFixed(2) + 'deg');
                el.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
                el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
                el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            });
            el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
        },

        // Drifting neural constellation behind every page.
        cosmos() {
            const canvas = document.getElementById('neural');
            if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const ctx = canvas.getContext('2d');
            let w, h, dpr, pts = [], raf, mouse = { x: -1e4, y: -1e4 };
            const colors = ['94,242,255', '169,139,255', '255,106,213'];
            function size() {
                dpr = Math.min(global.devicePixelRatio || 1, 2);
                w = canvas.clientWidth; h = canvas.clientHeight;
                canvas.width = w * dpr; canvas.height = h * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                const n = Math.min(90, Math.round((w * h) / 22000));
                pts = Array.from({ length: n }, () => ({
                    x: Math.random() * w, y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
                    r: Math.random() * 1.4 + 0.4, c: colors[Math.floor(Math.random() * colors.length)]
                }));
            }
            function frame() {
                ctx.clearRect(0, 0, w, h);
                for (const p of pts) {
                    p.x += p.vx; p.y += p.vy;
                    if (p.x < 0 || p.x > w) p.vx *= -1;
                    if (p.y < 0 || p.y > h) p.vy *= -1;
                    const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
                    if (d < 160) { p.x += dx * 0.002; p.y += dy * 0.002; }
                }
                for (let i = 0; i < pts.length; i++) {
                    for (let j = i + 1; j < pts.length; j++) {
                        const a = pts[i], b = pts[j];
                        const d = Math.hypot(a.x - b.x, a.y - b.y);
                        if (d < 130) {
                            ctx.strokeStyle = `rgba(${a.c},${(1 - d / 130) * 0.22})`;
                            ctx.lineWidth = 0.6;
                            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                        }
                    }
                }
                for (const p of pts) {
                    ctx.fillStyle = `rgba(${p.c},.85)`;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
                }
                raf = requestAnimationFrame(frame);
            }
            size();
            frame();
            let t;
            global.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(size, 200); });
            global.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) cancelAnimationFrame(raf); else frame();
            });
        }
    };

    global.CBH = {
        API, CATEGORIES, categoryOf, difficultyOf, allBiases, getBias, pad,
        Progress, Key, status, aiAvailable, manifest, visualFor, generateVisual,
        chat, markdown, esc, sigil, UI
    };
})(window);
