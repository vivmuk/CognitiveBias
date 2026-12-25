/* Errata — chapter: experiment, quiz, mentor panel and "your own case". */
(function () {
    'use strict';
    const { Progress, Plan, UI, esc, markdown, generateVisual, aiState } = CBH;
    const $ = s => document.querySelector(s);
    const data = JSON.parse($('#chapter-data').textContent), ID = data.id;
    UI.initChrome();
    if (Progress.status(ID) === 'not-started') Progress.set(ID, 'in-progress');
    if ($('#lab')) LAB.mount($('#lab'), ID);

    const mark = $('[data-mark]');
    const learned = () => Progress.status(ID) === 'completed';
    const sync = () => { mark.setAttribute('aria-pressed', String(learned())); mark.textContent = learned() ? 'Learned ✓' : 'Mark as learned'; };
    mark.addEventListener('click', () => {
        const was = learned();
        if (was) Progress.set(ID, 'not-started');
        Progress.set(ID, was ? 'in-progress' : 'completed'); sync();
    });
    sync();

    // ------------------------------------------------------------ my plan
    const keepBtn = $('#keep');
    const syncPlan = () => { const on = Plan.has(ID); keepBtn.setAttribute('aria-pressed', String(on)); keepBtn.textContent = on ? 'In my plan ✓' : 'Add to my plan'; };
    keepBtn.addEventListener('click', () => { UI.toast(Plan.toggle(ID) ? 'Added. Count each time you catch it on the My plan page.' : 'Removed from your plan.'); syncPlan(); });
    syncPlan();

    // ------------------------------------------------------------ your life + AI
    const life = $('#life');
    const jobs = {
        check: t => `Here’s something I’m dealing with: ${t}\n\nIs ${data.title} at work here, or is it something else? Point to the exact detail that shows it, then give me one thing to do next.`,
        plan: t => `About me: ${t}\n\nThe standard plan for this chapter is: If ${data.when}, ${data.then}\nRewrite it so it fits my actual days. Give me three specific if-then plans with real times, places or people from what I told you, and one sentence I can say out loud in the moment.`,
        practise: t => `Let’s role-play so I can practise with ${data.title}.${t ? ` Base it on my life: ${t}` : ' Pick an everyday situation.'}\n\nPlay the other person. Set the scene in one sentence, then speak in character, one short message at a time, and wait for my reply. After my third reply, step out of character and tell me what I caught, what I missed and one better line I could have used.`
    };
    const names = { check: 'Check this for me', plan: 'Make this plan fit my life', practise: 'Let me practise with you' };
    document.querySelectorAll('[data-job]').forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.job, t = life.value.trim();
        if (k !== 'practise' && t.length < 10) { life.focus(); return UI.toast('Write a sentence about your situation first.'); }
        open(); send(jobs[k](t), names[k] + (t ? `: ${t}` : '.'));
    }));

    // ------------------------------------------------------------ quiz
    const box = $('#quiz');
    let i = 0, picks = [];
    function question(focus) {
        const q = data.quiz[i];
        box.innerHTML = `<p class="where">Question ${i + 1} of ${data.quiz.length}</p><p class="qq" tabindex="-1">${esc(q.q)}</p><div class="opts">${q.options.map((o, n) => `<button class="opt" type="button" data-n="${n}">${esc(o)}</button>`).join('')}</div><div aria-live="polite" id="after"></div>`;
        box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answer(Number(b.dataset.n))));
        if (focus) $('.qq').focus({ preventScroll: true });
    }
    function answer(n) {
        const q = data.quiz[i], ok = n === q.answer, last = i === data.quiz.length - 1;
        picks[i] = n;
        box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('right'); else if (k === n) b.classList.add('wrong'); });
        $('#after').innerHTML = `<div class="why"><p><b>${ok ? 'Right.' : 'Not this time.'}</b>${esc(q.why)}</p><button class="btn" type="button" id="go">${last ? 'See my score' : 'Next question'}</button></div>`;
        $('#go').addEventListener('click', () => { if (last) return finish(); i++; question(true); });
        $('#go').focus({ preventScroll: true });
    }
    function finish() {
        const total = data.quiz.length, score = data.quiz.filter((q, k) => picks[k] === q.answer).length, miss = data.quiz.findIndex((q, k) => picks[k] !== q.answer);
        Progress.setQuiz(ID, score, total);
        if (score === total) { Progress.set(ID, 'completed'); sync(); }
        box.innerHTML = `<div class="end"><div class="score">${score}/${total}</div><p>${score === total ? 'All of them. This one counts as learned.' : 'The mentor can walk you through what tripped you up, using your own answer.'}</p><div class="acts">${miss >= 0 ? '<button class="btn" type="button" id="qask">Why did I miss it?</button>' : ''}<button class="btn line" type="button" id="qagain">Try again</button></div></div>`;
        $('#qagain').addEventListener('click', () => { i = 0; picks = []; question(true); });
        if (miss >= 0) $('#qask').addEventListener('click', () => {
            const q = data.quiz[miss];
            open(); send(`In the quiz I was asked: “${q.q}” I answered “${q.options[picks[miss]]}”, but the answer is “${q.options[q.answer]}”. Help me see why my intuition went wrong, with another example.`);
        });
    }
    question();

    // ------------------------------------------------------------ mentor
    const panel = $('#mentor'), thread = $('#thread'), ask = $('#ask'), sendBtn = $('#send'), dock = $('#dock'), SKEY = 'errata-thread-' + ID;
    let messages = [], controller = null, back = null;
    try { messages = JSON.parse(sessionStorage.getItem(SKEY)) || []; } catch (_) { messages = []; }
    const save = () => { try { sessionStorage.setItem(SKEY, JSON.stringify(messages.slice(-20))); } catch (_) { /* blocked */ } };
    const bubble = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; thread.appendChild(d); thread.scrollTop = thread.scrollHeight; return d; };

    function draw() {
        thread.innerHTML = '';
        if (messages.length) return messages.forEach(m => bubble(m.role === 'user' ? 'me' : 'ai', m.role === 'user' ? esc(m.show || m.content) : markdown(m.content)));
        bubble('ai', '<p>I’ve read this chapter. Bring me a decision you’re facing, argue with the research, or start here:</p>');
        bubble('probes', data.probes.map(p => `<button type="button">${esc(p)}</button>`).join('')).addEventListener('click', e => { if (e.target.tagName === 'BUTTON') send(e.target.textContent); });
    }
    function open() { if (!panel.hidden) return; back = document.activeElement; panel.hidden = false; dock.hidden = true; ask.focus({ preventScroll: true }); thread.scrollTop = thread.scrollHeight; }
    function shut() { panel.hidden = true; dock.hidden = false; if (back) back.focus({ preventScroll: true }); }
    $('#shut').addEventListener('click', shut);
    $('#fresh').addEventListener('click', () => { if (controller) controller.abort(); messages = []; save(); draw(); ask.focus(); });
    dock.addEventListener('submit', e => { e.preventDefault(); const t = $('#dock-in').value; $('#dock-in').value = ''; open(); send(t); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]')) shut(); });

    async function send(text, show) {
        text = String(text || '').trim();
        if (!text || controller) return;
        if (!messages.length) thread.innerHTML = '';
        messages.push({ role: 'user', content: text, show }); save();
        bubble('me', esc(show || text));
        ask.value = ''; grow();
        await reply();
    }
    function fail(ex) {
        const e = bubble('err', `<p>${esc(ex.text)}</p><div class="acts"><button type="button" class="r">Try again</button>${ex.key ? '<button type="button" class="k">Add a key</button>' : ''}</div>`);
        e.querySelector('.r').addEventListener('click', () => { e.remove(); reply(); });
        if (ex.key) e.querySelector('.k').addEventListener('click', () => UI.openKey(''));
    }
    async function reply() {
        if (controller) return;
        if ((await aiState()) === 'none') return fail({ text: 'The mentor needs a Venice API key. This site has no shared one, so add yours.', key: true });
        const out = bubble('ai', '<p class="dots3" aria-label="Thinking"><i></i><i></i><i></i></p>');
        controller = new AbortController(); sendBtn.textContent = 'Stop';
        let latest = '';
        const keep = (t, cut) => { out.innerHTML = markdown(t) + (cut ? '<p><em>The answer was cut off.</em></p>' : ''); messages.push({ role: 'assistant', content: t }); save(); };
        try {
            keep(await CBH.chat(messages, {
                biasId: ID, search: $('#web').checked ? 'auto' : 'off', signal: controller.signal,
                onUpdate: t => { const pinned = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 80; latest = t; out.innerHTML = markdown(t); if (pinned) thread.scrollTop = thread.scrollHeight; }
            }));
        } catch (err) {
            const partial = err.partial || latest, stopped = err.name === 'AbortError';
            if (partial) keep(partial, !stopped);
            else { out.remove(); if (stopped) { messages.pop(); save(); } else fail(UI.explain(err, 'The mentor')); }
        } finally { controller = null; sendBtn.textContent = 'Send'; }
    }
    function grow() { ask.style.height = 'auto'; ask.style.height = Math.min(160, ask.scrollHeight + 4) + 'px'; }
    ask.addEventListener('input', grow);
    ask.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!controller) send(ask.value); } });
    $('#composer').addEventListener('submit', e => { e.preventDefault(); if (controller) controller.abort(); else send(ask.value); });
    draw();
    // The ask bar steps aside where something else needs the space.
    const busy = new Set(), io = new IntersectionObserver(es => { es.forEach(e => busy[e.isIntersecting ? 'add' : 'delete'](e.target)); dock.classList.toggle('away', busy.size > 0); }, { rootMargin: '-35% 0px 0px' });
    ['#lab', '.plan', '.life', '#quiz', '.own'].forEach(q => { const el = $(q); if (el) io.observe(el); });

    // ------------------------------------------------------------ your own case
    const go = $('#render'), fig = $('#out'), dl = $('#save');
    go.addEventListener('click', async () => {
        const text = $('#scenario').value.trim();
        if (text.length < 12) { $('#scenario').focus(); return UI.toast('Write a sentence or two first.'); }
        go.disabled = true; fig.classList.add('busy'); fig.innerHTML = '<span>Making it. This takes about 20 seconds.</span>';
        try {
            const r = await generateVisual({ biasId: ID, scenario: text }), im = new Image();
            im.alt = 'Your story as a picture'; im.src = r.src; fig.replaceChildren(im); dl.href = r.src; dl.hidden = false;
        } catch (err) {
            const ex = UI.explain(err, 'Making a picture');
            fig.innerHTML = `<span>${esc(ex.text)}</span>`; if (ex.key) UI.openKey(ex.text);
        } finally { go.disabled = false; fig.classList.remove('busy'); }
    });
})();
