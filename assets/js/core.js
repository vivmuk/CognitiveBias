/* ==========================================================================
   Errata — shared client runtime
   Data · progress · Venice client (chat + images) · key sheet · markdown ·
   theme · quick jump
   ========================================================================== */
(function (global) {
    'use strict';

    const API = (global.CBH_API_BASE || '').replace(/\/+$/, '');
    const LS = { key: 'venice_user_api_key', progress: 'biasProgress', quiz: 'quizScores', activity: 'biasActivity', theme: 'cbh-theme' };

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
    const thumb = id => ((global.CBH_DRAWN || []).includes(Number(id)) ? `images/biases/drawn/${id}.svg` : `images/biases/thumbs/${id}.webp`);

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

    // ---------------------------------------------------------------- my plan
    // If-then plans the learner chose to practise: { [id]: { n: times caught, at } }
    const Plan = {
        all() { return readJson('errata-plan', {}); },
        has(id) { return !!this.all()[id]; },
        toggle(id) { const p = this.all(); if (p[id]) delete p[id]; else p[id] = { n: 0, at: Date.now() }; writeJson('errata-plan', p); return !!p[id]; },
        caught(id) { const p = this.all(); if (p[id]) { p[id].n++; writeJson('errata-plan', p); Progress.touch(); } }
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
    // Generate with Venice. opts: { biasId, scenario }
    async function generateVisual(opts) {
        const res = await fetch(API + '/api/venice/image', { method: 'POST', headers: headers(), body: JSON.stringify(opts || {}) });
        if (!res.ok) throw await apiError(res);
        const data = await res.json();
        return { ...data, src: data.image || (API ? API + '/' + data.url : data.url) };
    }

    // ---------------------------------------------------------------- chat
    // messages: [{role, content}] (user/assistant only — the server adds the chapter's
    // system prompt from biasId). onUpdate(fullText) fires as text arrives.
    async function chat(messages, { biasId, mode, onUpdate, search = 'off', signal, maxTokens = 1400 } = {}) {
        const body = { biasId, mode, messages: messages.map(m => ({ role: m.role, content: m.content })), temperature: 0.7, max_tokens: maxTokens, venice_parameters: { enable_web_search: search } };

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

    // ---------------------------------------------------------------- UI
    const UI = {
        toast(text, ms = 3800) {
            let zone = document.querySelector('.toasts');
            if (!zone) { zone = document.createElement('div'); zone.className = 'toasts'; zone.setAttribute('role', 'status'); document.body.appendChild(zone); }
            const t = document.createElement('div');
            t.className = 'toast'; t.textContent = text; zone.appendChild(t);
            setTimeout(() => t.remove(), ms);
        },

        async refreshAI() {
            const b = document.querySelector('[data-open-key]');
            if (!b) return;
            const s = await aiState();
            b.textContent = { user: 'Your AI key', server: 'AI key', none: 'Add AI key', offline: 'AI offline' }[s];
            b.classList.toggle('attn', s === 'none');
        },

        dialog(id, html, cls = '') {
            let d = document.getElementById(id);
            if (d) return d;
            d = document.createElement('dialog');
            d.id = id; d.className = cls; d.innerHTML = html;
            document.body.appendChild(d);
            d.addEventListener('click', e => { if (e.target === d || (e.target.closest && e.target.closest('[data-close]'))) d.close(); });
            return d;
        },

        openKey(reason) {
            const d = UI.dialog('key-sheet', `
                <form method="dialog"><h2>Your Venice key</h2>
                <p class="reason"></p>
                <p>The mentor and the pictures of your own cases run on Venice AI. A key you add here stays in this browser and is sent only with your own requests. The server never stores it.</p>
                <p class="note" hidden>This site already has a shared key, so yours is optional.</p>
                <label for="key-input">Venice API key</label>
                <input id="key-input" type="password" autocomplete="off" spellcheck="false">
                <div class="acts"><button class="btn" value="save">Save key</button><button class="btn line" value="clear">Remove</button><button class="btn line" value="">Close</button></div>
                <p><a href="https://venice.ai/settings/api" target="_blank" rel="noopener">Get a key at venice.ai</a></p></form>`);
            const input = d.querySelector('input');
            d.querySelector('.reason').textContent = reason || '';
            input.value = Key.get();
            status().then(s => { d.querySelector('.note').hidden = !s.serverKey; });
            d.returnValue = '';
            d.onclose = () => {
                if (d.returnValue === 'save' && input.value.trim()) { Key.set(input.value); UI.toast('Key saved.'); }
                if (d.returnValue === 'clear') { Key.clear(); UI.toast('Key removed from this browser.'); }
            };
            d.showModal(); input.focus();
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

        // ⌘K or "/" jumps to any chapter.
        openJump() {
            const d = UI.dialog('jump', '<input type="search" placeholder="Find a bias" aria-label="Find a bias" autocomplete="off"><ul></ul>', 'jump');
            const input = d.querySelector('input'), ul = d.querySelector('ul');
            let sel = 0, items = [];
            const draw = () => {
                const q = input.value.trim().toLowerCase();
                items = index().filter(b => !q || (b.title + ' ' + b.subtitle).toLowerCase().includes(q) || String(b.id) === q);
                sel = Math.max(0, Math.min(sel, items.length - 1));
                ul.innerHTML = items.map((b, i) => `<li><a href="${href(b.id)}" class="g-${b.category}${i === sel ? ' on' : ''}"><img src="${thumb(b.id)}" alt="" loading="lazy" width="40" height="50" onerror="this.style.visibility='hidden'"><b>${esc(b.title)}</b><span>${esc(b.subtitle)}</span></a></li>`).join('') || '<li class="none">No bias matches that.</li>';
                const on = ul.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
            };
            input.oninput = () => { sel = 0; draw(); };
            d.onkeydown = e => {
                if (e.key === 'ArrowDown') { e.preventDefault(); sel++; draw(); }
                if (e.key === 'ArrowUp') { e.preventDefault(); sel--; draw(); }
                if (e.key === 'Enter' && items[sel]) { e.preventDefault(); location.href = href(items[sel].id); }
            };
            input.value = ''; draw();
            if (!d.open) d.showModal();
            input.focus();
        },

        initChrome() {
            document.querySelectorAll('[data-open-key]').forEach(b => b.addEventListener('click', () => UI.openKey()));
            document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', UI.openJump));
            document.querySelectorAll('[data-random]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); location.href = href(1 + Math.floor(Math.random() * 99)); }));
            document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => {
                const v = b.dataset.themeSet;
                if (v) document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme;
                writeStr(LS.theme, v); marks();
            }));
            const marks = () => document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === (document.documentElement.dataset.theme || ''))));
            marks();
            document.addEventListener('keydown', e => {
                const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
                if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); UI.openJump(); }
            });
            UI.refreshAI();
        }
    };

    global.CBH = { API, CATEGORIES, index, entry, pad, href, thumb, chapterOfTheDay, Progress, Plan, Key, status, aiState, generateVisual, chat, markdown, esc, UI };
})(window);
