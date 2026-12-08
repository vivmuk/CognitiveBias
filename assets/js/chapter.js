/* Errata — chapter page: plate, reading progress, quiz, mentor and "your own case". */
(function () {
    'use strict';
    const { Progress, UI, esc, markdown, plate, showImage, generateVisual, aiState, Key } = CBH;
    const $ = s => document.querySelector(s);
    const $$ = s => Array.from(document.querySelectorAll(s));
    const data = JSON.parse(document.getElementById('chapter-data').textContent);
    const ID = data.id;

    UI.initChrome();
    if (Progress.status(ID) === 'not-started') Progress.set(ID, 'in-progress');

    const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    function failed(err, what) {
        const ex = UI.explain(err, what);
        if (ex.key) UI.openKey(ex.text); else UI.toast(ex.text, 5200);
        return ex;
    }

    // ------------------------------------------------------------ mastered toggle
    const mark = $('[data-mark]');
    function syncMark() {
        const done = Progress.status(ID) === 'completed';
        mark.setAttribute('aria-pressed', String(done));
        mark.textContent = done ? '✓ Mastered' : 'Mark as mastered';
    }
    mark.addEventListener('click', () => {
        const done = Progress.status(ID) === 'completed';
        Progress.set(ID, done ? 'in-progress' : 'completed');
        syncMark();
        if (!done) UI.toast('Chapter marked as mastered.');
    });
    syncMark();

    // ------------------------------------------------------------ plate
    const plateEl = $('#plate'), cap = $('#plate-cap'), renderBtn = $('#render');
    let hasImage = false;
    plate(plateEl, ID, data.category, { fetchCached: false });
    CBH.visualFor(ID).then(src => {
        if (!src) return;
        hasImage = true;
        showImage(plateEl, src, `Plate for ${data.title}`);
        cap.textContent = `Plate ${ID} · Rendered with Venice`;
        renderBtn.textContent = 'Render a new version';
    });
    renderBtn.addEventListener('click', async () => {
        const loading = plateEl.querySelector('.loading');
        renderBtn.disabled = true;
        loading.hidden = false;
        cap.textContent = 'Rendering… usually 10–30 seconds';
        try {
            const out = await generateVisual({ biasId: ID, regenerate: hasImage });
            showImage(plateEl, out.src, `Plate for ${data.title}`);
            hasImage = true;
            cap.textContent = `Plate ${ID} · Rendered with Venice`;
            renderBtn.textContent = 'Render a new version';
        } catch (err) {
            cap.textContent = hasImage ? `Plate ${ID} · Rendered with Venice` : `Plate ${ID} · Emblem`;
            failed(err, 'Rendering a plate');
        } finally {
            loading.hidden = true;
            renderBtn.disabled = false;
        }
    });

    // ------------------------------------------------------------ table of contents
    const links = $$('.toc a');
    const sections = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
    const meter = $('#meter');
    let ticking = false;
    function onScroll() {
        ticking = false;
        const y = window.scrollY + window.innerHeight * 0.3;
        let cur = 0;
        sections.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
        links.forEach((a, i) => a.classList.toggle('on', i === cur));
        const art = document.querySelector('article');
        const p = Math.min(1, Math.max(0, (window.scrollY - art.offsetTop + window.innerHeight * 0.5) / art.offsetHeight));
        if (meter) meter.style.width = (p * 100).toFixed(1) + '%';
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    // ← / → between chapters
    document.addEventListener('keydown', e => {
        if (typing() || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.modal.open')) return;
        if (e.key === 'ArrowLeft') location.href = $('[data-prev]').href;
        if (e.key === 'ArrowRight') location.href = $('[data-next]').href;
    });

    // ------------------------------------------------------------ quiz
    const quizEl = $('#quiz'), best = $('#best');
    const LETTERS = ['A', 'B', 'C', 'D'];
    const quiz = { i: 0, picks: [], answered: false };

    function showBest() {
        const r = Progress.quiz()[ID];
        best.textContent = r ? `Last score ${r.score}/${r.total}` : '3 questions';
    }
    function steps() {
        return `<div class="steps" aria-hidden="true">${data.quiz.map((q, n) => {
            const p = quiz.picks[n];
            const cls = p == null ? (n === quiz.i ? 'on' : '') : (p === q.answer ? 'ok' : 'no');
            return `<i class="${cls}"></i>`;
        }).join('')}</div>`;
    }
    function renderQuestion() {
        const q = data.quiz[quiz.i];
        quiz.answered = false;
        quizEl.innerHTML = `
            <div class="quiz-top"><span class="label">Question <b>${quiz.i + 1}</b> of ${data.quiz.length}</span>${steps()}</div>
            <div class="quiz-body">
                <p class="quiz-q" id="qq" tabindex="-1">${esc(q.q)}</p>
                <div class="opts" role="group" aria-labelledby="qq">
                    ${q.options.map((o, n) => `<button class="opt" type="button" data-n="${n}"><span class="k">${LETTERS[n]}</span><span>${esc(o)}</span></button>`).join('')}
                </div>
                <div id="after" aria-live="polite"></div>
            </div>`;
        quizEl.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answer(Number(b.dataset.n))));
    }
    function answer(n) {
        if (quiz.answered) return;
        quiz.answered = true;
        const q = data.quiz[quiz.i];
        quiz.picks[quiz.i] = n;
        const ok = n === q.answer;
        quizEl.querySelectorAll('.opt').forEach(b => {
            const k = Number(b.dataset.n);
            b.disabled = true;
            if (k === q.answer) b.classList.add('right');
            else if (k === n) b.classList.add('wrong');
            else b.classList.add('dim');
        });
        quizEl.querySelector('.steps').outerHTML = steps();
        const last = quiz.i === data.quiz.length - 1;
        $('#after').innerHTML = `
            <div class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b>${esc(q.why)}</div>
            <div class="quiz-foot"><span class="label">${ok ? 'Well spotted' : `The answer was ${LETTERS[q.answer]}`}</span>
            <button class="btn btn-sm" type="button" id="qnext">${last ? 'See your result' : 'Next question'} <span class="arrow">→</span></button></div>`;
        const next = $('#qnext');
        next.addEventListener('click', () => {
            if (last) return finish();
            quiz.i++;
            renderQuestion();
            $('#qq').focus({ preventScroll: true });
        });
        next.focus({ preventScroll: true });
    }
    function finish() {
        const score = data.quiz.reduce((n, q, i) => n + (quiz.picks[i] === q.answer ? 1 : 0), 0);
        const total = data.quiz.length;
        Progress.setQuiz(ID, score, total);
        if (score === total && Progress.status(ID) !== 'completed') { Progress.set(ID, 'completed'); syncMark(); UI.toast('Three out of three. Chapter mastered.'); }
        showBest();
        const verdict = score === total ? 'Clear sight. You can spot this one in the wild.'
            : score === total - 1 ? 'Nearly. One case slipped past, which is exactly how this bias works.'
                : 'This one is slippery. Reread the classic case, or ask the mentor about what you missed.';
        const missed = data.quiz.map((q, i) => ({ q, i })).filter(x => quiz.picks[x.i] !== x.q.answer);
        quizEl.innerHTML = `
            <div class="quiz-top"><span class="label">Result</span>${steps()}</div>
            <div class="quiz-body score">
                <div class="big" aria-label="${score} out of ${total}"><em>${score}</em>/${total}</div>
                <p>${verdict}</p>
                <ul class="review">${data.quiz.map((q, i) => `<li class="${quiz.picks[i] === q.answer ? '' : 'no'}"><span><b style="color:var(--ink)">${esc(q.options[q.answer])}</b>: ${esc(q.why)}</span></li>`).join('')}</ul>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                    <button class="btn btn-sm btn-line" type="button" id="qagain">Try again</button>
                    ${missed.length ? '<button class="btn btn-sm" type="button" id="qask">Ask the mentor what I missed</button>' : ''}
                </div>
            </div>`;
        $('#qagain').addEventListener('click', () => { quiz.i = 0; quiz.picks = []; renderQuestion(); });
        const ask = $('#qask');
        if (ask) ask.addEventListener('click', () => {
            const m = missed[0];
            const mine = data.quiz[m.i].options[quiz.picks[m.i]];
            document.getElementById('mentor').scrollIntoView({ behavior: 'smooth' });
            send(`In the quiz I was asked: “${m.q.q}” I answered “${mine}”, but the answer is “${m.q.options[m.q.answer]}”. Help me see why my intuition went wrong, with another example.`);
        });
    }
    document.addEventListener('keydown', e => {
        if (typing() || quiz.answered || e.metaKey || e.ctrlKey) return;
        const n = 'abcd'.indexOf(e.key.toLowerCase()) >= 0 ? 'abcd'.indexOf(e.key.toLowerCase()) : '1234'.indexOf(e.key);
        if (n < 0 || !quizEl.querySelector('.opt')) return;
        const r = quizEl.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) answer(n);
    });
    showBest();
    renderQuestion();

    // ------------------------------------------------------------ mentor
    const thread = $('#thread'), ask = $('#ask'), sendBtn = $('#send'), form = $('#composer');
    const probes = $('#probes'), nokey = $('#nokey'), stateLbl = $('#mentor-state'), web = $('#web');
    const SKEY = 'errata-thread-' + ID;
    const intro = thread.innerHTML;
    let messages = [];
    let controller = null;

    try { messages = JSON.parse(sessionStorage.getItem(SKEY)) || []; } catch (_) { messages = []; }
    const save = () => { try { sessionStorage.setItem(SKEY, JSON.stringify(messages.slice(-20))); } catch (_) { /* blocked */ } };

    function bubble(role, html) {
        const d = document.createElement('div');
        d.className = 'msg ' + role;
        d.innerHTML = html;
        thread.appendChild(d);
        thread.scrollTop = thread.scrollHeight;
        return d;
    }
    function drawThread() {
        thread.innerHTML = messages.length ? '' : intro;
        messages.forEach(m => bubble(m.role === 'user' ? 'me' : 'ai', m.role === 'user' ? esc(m.content) : markdown(m.content)));
        probes.hidden = messages.length > 0;
    }

    async function syncState() {
        const s = await aiState();
        nokey.hidden = s !== 'none';
        stateLbl.textContent = {
            user: `On ${data.title} · your key`,
            server: `On ${data.title}`,
            none: 'Needs a Venice key',
            offline: 'Offline: the AI service is unreachable'
        }[s];
        return s;
    }
    syncState();
    window.addEventListener('cbh:key', syncState);
    $('#nokey-save').addEventListener('click', () => {
        const v = $('#nokey-input').value.trim();
        if (!v) return $('#nokey-input').focus();
        Key.set(v);
        UI.toast('Key saved. Ask away.');
        ask.focus();
    });

    function setBusy(on) {
        sendBtn.textContent = on ? 'Stop' : 'Send';
        sendBtn.classList.toggle('btn-line', on);
        ask.disabled = on;
    }

    async function send(text) {
        text = String(text || '').trim();
        if (!text) return;
        if (controller) return;
        if ((await syncState()) === 'none') {
            nokey.hidden = false;
            $('#nokey-input').focus();
            UI.toast('Add a Venice key to talk to the mentor.');
            return;
        }
        if (!messages.length) thread.innerHTML = '';
        probes.hidden = true;
        messages.push({ role: 'user', content: text });
        save();
        bubble('me', esc(text));
        ask.value = '';
        grow();
        await reply();
    }

    async function reply() {
        const out = bubble('ai', '<span class="thinking" aria-label="The mentor is writing"><i></i><i></i><i></i></span>');
        controller = new AbortController();
        setBusy(true);
        let latest = '';
        let pinned = true;
        const onScroll = () => { pinned = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 40; };
        thread.addEventListener('scroll', onScroll);
        try {
            const text = await CBH.chat(messages, {
                biasId: ID,
                search: web.checked ? 'auto' : 'off',
                signal: controller.signal,
                onUpdate: t => {
                    latest = t;
                    out.innerHTML = markdown(t) + '<span class="caret"></span>';
                    if (pinned) thread.scrollTop = thread.scrollHeight;
                }
            });
            out.innerHTML = markdown(text);
            messages.push({ role: 'assistant', content: text });
            save();
        } catch (err) {
            const partial = err.partial || latest;
            if (err.name === 'AbortError') {
                if (partial) { out.innerHTML = markdown(partial); messages.push({ role: 'assistant', content: partial }); save(); }
                else { out.remove(); messages.pop(); save(); }
            } else if (partial) {
                out.innerHTML = markdown(partial) + '<p class="muted" style="font-size:13px">The answer was cut off.</p>';
                messages.push({ role: 'assistant', content: partial });
                save();
            } else {
                out.remove();
                const ex = UI.explain(err, 'The mentor');
                const e = bubble('err', `<div>${esc(ex.text)}</div><div class="row-actions"><button class="link" type="button" data-retry>Try again</button>${ex.key ? '<button class="link" type="button" data-key>Add or change key</button>' : ''}</div>`);
                e.querySelector('[data-retry]').addEventListener('click', () => { e.remove(); reply(); });
                const k = e.querySelector('[data-key]');
                if (k) k.addEventListener('click', () => UI.openKey(ex.text));
            }
        } finally {
            thread.removeEventListener('scroll', onScroll);
            controller = null;
            setBusy(false);
            if (!matchMedia('(hover: none)').matches) ask.focus({ preventScroll: true });
        }
    }

    function grow() { ask.style.height = 'auto'; ask.style.height = Math.min(180, ask.scrollHeight + 2) + 'px'; }
    ask.addEventListener('input', grow);
    ask.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : send(ask.value); }
    });
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (controller) { controller.abort(); return; }
        send(ask.value);
    });
    probes.addEventListener('click', e => { const b = e.target.closest('.probe'); if (b) send(b.textContent); });
    $('#new-thread').addEventListener('click', () => {
        if (controller) controller.abort();
        messages = [];
        save();
        drawThread();
        ask.focus();
    });
    drawThread();

    // ------------------------------------------------------------ your own case
    const scenario = $('#scenario'), go = $('#scenario-go'), sPlate = $('#scenario-plate'), dl = $('#scenario-dl');
    sPlate.classList.add('cat-' + data.category);
    sPlate.insertAdjacentHTML('afterbegin', CBH.emblem(ID + 1000, data.category));
    go.addEventListener('click', async () => {
        const text = scenario.value.trim();
        if (text.length < 12) { scenario.focus(); UI.toast('Describe your case in a sentence or two.'); return; }
        const loading = sPlate.querySelector('.loading');
        go.disabled = true;
        go.textContent = 'Rendering…';
        loading.hidden = false;
        try {
            const out = await generateVisual({ biasId: ID, scenario: text });
            showImage(sPlate, out.src, 'Your case, rendered');
            dl.href = out.src;
            dl.hidden = false;
        } catch (err) {
            failed(err, 'Rendering your case');
        } finally {
            loading.hidden = true;
            go.disabled = false;
            go.textContent = 'Render my case';
        }
    });
})();
