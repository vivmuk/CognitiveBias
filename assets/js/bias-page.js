/* Bias detail page — visual, quiz, AI mentor, holo-render */
(function () {
    'use strict';
    const { getBias, Progress, visualFor, generateVisual, status, chat, markdown, esc, sigil, UI } = window.CBH;

    const ID = Number(document.body.dataset.biasId);
    const bias = getBias(ID);
    if (!bias) return;
    const $ = id => document.getElementById(id);

    UI.initChrome();
    Progress.set(ID, 'in-progress');
    reflectComplete();
    beam();
    subnav();
    heroVisual();
    nextVisual();
    quiz();
    mentor();
    holoRender();
    keyNav();

    // ------------------------------------------------------------ reading beam
    function beam() {
        const el = document.querySelector('.beam');
        if (!el) return;
        const upd = () => {
            const h = document.documentElement.scrollHeight - innerHeight;
            el.style.width = (h > 0 ? Math.min(100, (scrollY / h) * 100) : 0) + '%';
        };
        addEventListener('scroll', upd, { passive: true });
        upd();
    }

    function subnav() {
        const links = [...document.querySelectorAll('.subnav a[href^="#"]')];
        if (!('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(entries => entries.forEach(en => {
            if (!en.isIntersecting) return;
            links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
        }), { rootMargin: '-45% 0px -50% 0px' });
        links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
    }

    function keyNav() {
        document.addEventListener('keydown', e => {
            if (/INPUT|TEXTAREA/.test(document.activeElement.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.key === 'ArrowRight') location.href = document.querySelector('[data-next]').href;
            if (e.key === 'ArrowLeft') location.href = document.querySelector('[data-prev]').href;
        });
    }

    // ------------------------------------------------------------ completion
    function reflectComplete() {
        const done = Progress.status(ID) === 'completed';
        document.querySelectorAll('[data-complete]').forEach(b => {
            b.textContent = done ? '✓ Mastered' : 'Mark as mastered';
            b.classList.toggle('btn-ghost', done);
        });
    }
    document.querySelectorAll('[data-complete]').forEach(b => b.addEventListener('click', () => {
        if (Progress.status(ID) === 'completed') {
            Progress.set(ID, 'in-progress');
            UI.toast('Moved back into orbit.');
        } else {
            Progress.set(ID, 'completed');
            const next = document.querySelector('[data-next]');
            UI.toast(`◈ <span><b>${esc(bias.title)}</b> mastered.</span><a href="${next.href}">Next bias →</a>`, 6000);
        }
        reflectComplete();
    }));

    // ------------------------------------------------------------ hero visual
    function showImage(frame, src, label) {
        return new Promise(resolve => {
            const img = new Image();
            img.alt = `Generated visual metaphor for ${bias.title}`;
            img.onload = () => {
                frame.querySelectorAll('img').forEach(o => o.remove());
                frame.insertBefore(img, frame.firstChild);
                const svg = frame.querySelector('svg.sigil');
                if (svg) setTimeout(() => svg.remove(), 900);
                if (label) frame.querySelector('[data-visual-label]').textContent = label;
                resolve(true);
            };
            img.onerror = () => resolve(false);
            img.src = src;
        });
    }

    async function heroVisual() {
        const frame = $('heroFrame');
        const btn = $('renderBtn');
        const cached = await visualFor(ID);
        if (cached && await showImage(frame, cached, 'Venice render')) {
            btn.textContent = 'Re-render';
            btn.dataset.mode = 'regen';
        } else {
            const s = await status();
            // On the Node server, a shared key + disk cache means one render serves everyone.
            if (s.serverKey && s.imageCache) materialize(false, true);
        }
        btn.addEventListener('click', () => materialize(btn.dataset.mode === 'regen'));
    }

    async function materialize(regenerate, auto) {
        const frame = $('heroFrame');
        const btn = $('renderBtn');
        const st = frame.querySelector('.frame-status');
        frame.classList.add('loading');
        btn.disabled = true;
        st.hidden = false;
        st.textContent = 'Materializing…';
        try {
            const out = await generateVisual({ biasId: ID, regenerate: !!regenerate });
            await showImage(frame, out.src, out.model ? `Venice · ${out.model}` : 'Venice render');
            btn.textContent = 'Re-render';
            btn.dataset.mode = 'regen';
        } catch (err) {
            if (!auto) UI.toast(esc(UI.handleError(err, 'visual renders')));
        } finally {
            frame.classList.remove('loading');
            st.hidden = true;
            btn.disabled = false;
        }
    }

    async function nextVisual() {
        const media = document.querySelector('.next .card-media');
        if (!media) return;
        const id = Number(media.dataset.id);
        const src = await visualFor(id);
        if (!src) return;
        const img = new Image();
        img.alt = '';
        img.onload = () => { media.innerHTML = ''; media.appendChild(img); };
        img.src = src;
    }

    // ------------------------------------------------------------ quiz
    function quiz() {
        const wrap = $('options');
        const q = bias.quiz || {};
        const opts = (q.incorrect || []).map(t => ({ t, ok: false })).concat([{ t: q.correct || '', ok: true }]);
        for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
        wrap.innerHTML = opts.map((o, i) =>
            `<button class="option" data-ok="${o.ok}"><span class="k">${'ABCD'[i] || i + 1}</span><span>${esc(o.t)}</span></button>`).join('');

        const verdict = $('verdict');
        const prior = Progress.quiz()[ID];
        if (prior != null) $('quizPrior').textContent = prior === 100 ? 'Previously: correct' : 'Previously: missed — try again';

        function answer(btn) {
            const all = [...wrap.querySelectorAll('.option')];
            all.forEach(b => { b.disabled = true; if (b.dataset.ok === 'true') b.classList.add('is-correct'); });
            const ok = btn.dataset.ok === 'true';
            if (!ok) btn.classList.add('is-wrong');
            Progress.setQuiz(ID, ok ? 100 : 0);
            verdict.className = 'verdict show ' + (ok ? 'good' : 'bad');
            verdict.innerHTML = `<h4>${ok ? 'Signal locked.' : 'Not quite.'}</h4>
                <p>${esc(ok ? bias.psychologyInsight : 'The bias pulled you in. ' + bias.howToDetect)}</p>
                <div class="actions">
                    ${ok ? '<button class="btn btn-sm" data-complete-q>Mark as mastered</button>' : ''}
                    <button class="btn btn-ghost btn-sm" data-retry>Shuffle &amp; retry</button>
                </div>`;
            const c = verdict.querySelector('[data-complete-q]');
            if (c) c.addEventListener('click', () => { document.querySelector('[data-complete]').click(); c.remove(); });
            verdict.querySelector('[data-retry]').addEventListener('click', () => { verdict.className = 'verdict'; quiz(); });
        }
        wrap.onclick = e => { const b = e.target.closest('.option'); if (b && !b.disabled) answer(b); };
        wrap.onkeydown = e => {
            const idx = 'abcd'.indexOf(e.key.toLowerCase());
            const b = wrap.querySelectorAll('.option')[idx];
            if (b && !b.disabled) answer(b);
        };
    }

    // ------------------------------------------------------------ AI mentor
    function mentor() {
        const thread = $('thread');
        const input = $('ask');
        const send = $('send');
        const history = [];
        let controller = null;

        const system = [
            'You are NEXUS, the AI mentor inside the Cognitive Bias Hub, a learning app covering the 99 thinking errors from Rolf Dobelli\'s "The Art of Thinking Clearly".',
            `The learner is studying "${bias.title}" (${bias.subtitle}). Summary: ${bias.summary}`,
            'Be precise, evidence-based and practical. Use Markdown with short headings and bullet lists. Keep answers under about 400 words unless asked for more.',
            'When you mention research, name the authors and year; never invent citations or statistics. Flag uncertainty honestly.',
            'Finish with one short reflective question for the learner.'
        ].join(' ');

        const LENSES = {
            business: { label: 'Business & leadership', prompt: `How does ${bias.title} distort decisions in business, leadership, investing and product strategy? Give three concrete scenarios and a debiasing playbook a team could adopt.` },
            personal: { label: 'Everyday life', prompt: `Where does ${bias.title} show up in everyday life (money, relationships, health, habits)? Give relatable examples and simple counter-habits.` },
            neuro: { label: 'Mind & brain', prompt: `Explain the cognitive and neural mechanisms behind ${bias.title}: dual-process accounts, the brain systems involved, and the key experiments that demonstrated it.`, search: 'auto' },
            history: { label: 'History', prompt: `Walk through two or three well-documented historical episodes where ${bias.title} shaped events. Be accurate and flag uncertainty.`, search: 'auto' },
            drill: { label: '5-minute drill', prompt: `Design a 5-minute practice drill to train me against ${bias.title}: a realistic scenario, the trap, and the better reasoning path step by step.` }
        };
        $('lenses').innerHTML = Object.entries(LENSES).map(([k, v]) =>
            `<button class="chip" data-lens="${k}"><i></i>${esc(v.label)}</button>`).join('');
        $('lenses').addEventListener('click', e => {
            const b = e.target.closest('[data-lens]');
            if (b) ask(LENSES[b.dataset.lens].prompt, LENSES[b.dataset.lens].search, LENSES[b.dataset.lens].label);
        });
        document.querySelectorAll('[data-suggest]').forEach(b => b.addEventListener('click', () => ask(b.textContent.trim())));

        send.addEventListener('click', () => {
            if (controller) { controller.abort(); return; }
            const q = input.value.trim();
            if (q) { input.value = ''; ask(q); }
        });
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send.click(); }
        });
        $('clearThread').addEventListener('click', () => { history.length = 0; thread.innerHTML = ''; });

        function bubble(role, html) {
            const el = document.createElement('div');
            el.className = 'msg ' + role;
            el.innerHTML = role === 'ai'
                ? '<div class="who mono"><i></i>Nexus mentor</div><div class="prose"></div>'
                : html;
            thread.appendChild(el);
            el.scrollIntoView({ behavior: 'smooth', block: 'end' });
            return el;
        }

        async function ask(question, search, label) {
            if (controller) return;
            bubble('user', esc(label ? `${label}: ${question}` : question));
            history.push({ role: 'user', content: question });
            const ai = bubble('ai');
            const out = ai.querySelector('.prose');
            out.classList.add('typing');
            out.innerHTML = '<p class="mono">Establishing uplink…</p>';
            controller = new AbortController();
            send.textContent = 'Stop';
            let pending = null;
            try {
                const text = await chat([{ role: 'system', content: system }, ...history], {
                    search: search || 'off',
                    signal: controller.signal,
                    onUpdate: full => {
                        if (pending) return;
                        pending = requestAnimationFrame(() => { pending = null; out.innerHTML = markdown(full) || '<p class="mono">Thinking…</p>'; });
                    }
                });
                if (pending) cancelAnimationFrame(pending);
                out.innerHTML = markdown(text) || '<p>No answer came back. Try rephrasing.</p>';
                history.push({ role: 'assistant', content: text });
            } catch (err) {
                history.pop();
                ai.classList.add('error');
                out.innerHTML = err.name === 'AbortError'
                    ? '<p class="muted">Stopped.</p>'
                    : `<p>${esc(UI.handleError(err, 'the AI mentor'))}</p>`;
            } finally {
                out.classList.remove('typing');
                controller = null;
                send.textContent = 'Transmit';
            }
        }
    }

    // ------------------------------------------------------------ holo-render (scenario)
    function holoRender() {
        const btn = $('holoBtn');
        const field = $('holoText');
        const out = $('holoOut');
        if (!btn) return;
        btn.addEventListener('click', async () => {
            const scenario = field.value.trim();
            if (scenario.length < 8) { field.focus(); UI.toast('Describe a situation first: who, where, what decision?'); return; }
            btn.disabled = true;
            btn.textContent = 'Rendering…';
            out.classList.add('loading');
            out.querySelector('.frame-status').hidden = false;
            try {
                const res = await generateVisual({ biasId: ID, scenario });
                await showImage(out, res.src, res.model ? `Venice · ${res.model}` : 'Venice render');
                const dl = $('holoDl');
                dl.href = res.src;
                dl.hidden = false;
            } catch (err) {
                UI.toast(esc(UI.handleError(err, 'holo-renders')));
            } finally {
                btn.disabled = false;
                btn.textContent = 'Render scenario';
                out.classList.remove('loading');
                out.querySelector('.frame-status').hidden = true;
            }
        });
        // Seed the scenario frame with this bias' emblem.
        if (!out.querySelector('svg')) out.insertAdjacentHTML('afterbegin', sigil(ID + 500, bias.category, { animate: true }));
    }
})();
