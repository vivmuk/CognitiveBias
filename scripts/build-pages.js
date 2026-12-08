#!/usr/bin/env node
// Builds every HTML page from one template: index.html, dashboard.html, 404.html and
// bias-1.html … bias-99.html (content is pre-rendered for SEO / no-JS; JS enhances).
//
//   npm run build:pages

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const biases = require('../all-99-biases.js');

const ROOT = path.join(__dirname, '..');

// Mirrors assets/js/core.js
const CAT_IDS = {
    probability: [1, 2, 3, 19, 24, 26, 27, 28, 33, 55, 58, 61, 75, 95, 96, 97],
    social: [4, 6, 9, 18, 22, 25, 32, 35, 36, 37, 38, 45, 65, 66, 72, 77, 79, 86, 87, 89],
    memory: [13, 14, 43, 46, 62, 64, 70, 73, 78, 88, 93]
};
const CAT_LABEL = { decision: 'Decision Making', social: 'Social Dynamics', memory: 'Memory & Recall', probability: 'Probability & Logic' };
const ADVANCED = [7, 8, 15, 18, 19, 24, 25, 33, 55, 56, 58, 75, 76, 91, 92, 94, 97, 98, 99];
const BEGINNER = [1, 2, 4, 6, 10, 13, 22];
const categoryOf = id => Object.keys(CAT_IDS).find(k => CAT_IDS[k].includes(id)) || 'decision';
const difficultyOf = id => (ADVANCED.includes(id) ? 'Advanced' : BEGINNER.includes(id) ? 'Beginner' : 'Intermediate');
const pad = n => String(n).padStart(3, '0');
const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Cache-busting version from the asset contents.
const VERSION = crypto.createHash('sha1')
    .update(['assets/css/nexus.css', 'assets/js/core.js', 'assets/js/library.js', 'assets/js/bias-page.js', 'assets/js/dashboard.js', 'all-99-biases.js']
        .map(f => fs.readFileSync(path.join(ROOT, f))).join(''))
    .digest('hex').slice(0, 8);
const v = p => `${p}?v=${VERSION}`;

const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ef2ff"/><stop offset=".55" stop-color="#a98bff"/><stop offset="1" stop-color="#ff6ad5"/></linearGradient></defs>
    <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="none" stroke="url(#bm)" stroke-width="1.6"/>
    <polygon points="20,9 30,14.5 30,25.5 20,31 10,25.5 10,14.5" fill="url(#bm)" opacity=".16"/>
    <circle cx="20" cy="20" r="5.2" fill="none" stroke="url(#bm)" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="1.9" fill="#fff"/>
    <path d="M20 2v7M36 29l-6-3.5M4 29l6-3.5" stroke="url(#bm)" stroke-width="1.2"/>
</svg>`;

function head({ title, description, extra = '' }) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="theme-color" content="#04050d">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:type" content="website">
    <link rel="icon" type="image/x-icon" href="Cog/favicon.ico">
    <link rel="icon" type="image/png" sizes="32x32" href="Cog/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="96x96" href="Cog/favicon-96x96.png">
    <link rel="apple-touch-icon" sizes="180x180" href="Cog/apple-icon-180x180.png">
    <link rel="manifest" href="Cog/manifest.json">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Unbounded:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${v('assets/css/nexus.css')}">${extra}
</head>`;
}

function hud(active) {
    const link = (href, label, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
    return `
<div class="cosmos" aria-hidden="true"><canvas id="neural"></canvas></div>
<a class="sr-only" href="#main">Skip to content</a>
<header class="hud">
    <div class="wrap">
        <a class="brand" href="./" aria-label="Cognitive Bias Hub — home">${BRAND_MARK}
            <span class="full">Cognitive Bias Hub<small>NEURAL ATLAS · 2300</small></span></a>
        <nav class="hud-links" aria-label="Primary">
            ${link('./', 'Atlas', 'atlas')}
            ${link('dashboard.html', 'Telemetry', 'dash')}
        </nav>
        <button class="key-btn" data-open-key type="button"><span class="key-dot"></span><span class="lbl">AI key</span></button>
    </div>
</header>`;
}

function foot() {
    return `
<footer class="foot">
    <div class="wrap">
        <span>Cognitive Bias Hub · concepts from Rolf Dobelli’s <em>The Art of Thinking Clearly</em></span>
        <span>AI mentor &amp; visuals by <a href="https://venice.ai/chat?ref=yN8qqI" target="_blank" rel="noopener">Venice AI</a> · progress stays on your device</span>
    </div>
</footer>`;
}

const scripts = (...files) => ['all-99-biases.js', 'assets/js/core.js', ...files]
    .map(f => `<script src="${v(f)}"></script>`).join('\n');

// ------------------------------------------------------------------ index
function indexPage() {
    return `${head({
        title: 'Cognitive Bias Hub · Neural Atlas',
        description: 'An interactive atlas of 99 cognitive biases with quizzes, an AI mentor and generated visuals, powered by Venice AI.'
    })}
<body>
${hud('atlas')}
<main id="main">
    <section class="hero wrap">
        <div class="hero-grid">
            <div class="reveal">
                <span class="mono eyebrow">Neural atlas · 99 thinking errors</span>
                <h1 class="display h1">Debug the<br><span class="grad-text">human mind.</span></h1>
                <p class="lead">Every cognitive bias from <em>The Art of Thinking Clearly</em>, rebuilt as a living field guide. Spot each one, train against it in a quiz, and question it with an AI mentor.</p>
                <div class="search">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                    <label class="sr-only" for="search">Search biases</label>
                    <input id="search" data-search type="search" placeholder="Search a bias: anchoring, sunk cost, regret…" autocomplete="off">
                    <kbd>/</kbd>
                </div>
            </div>
            <div class="readouts reveal">
                <div class="readout glass" id="rDone"><span class="mono">Mastered</span><b>0</b><span class="muted" style="font-size:.8rem">of 99</span><div class="bar"><i></i></div></div>
                <div class="readout glass" id="rActive"><span class="mono">In orbit</span><b>0</b><span class="muted" style="font-size:.8rem">exploring</span><div class="bar"><i></i></div></div>
                <div class="readout glass" id="rStreak"><span class="mono">Streak</span><b>0</b><span class="muted" style="font-size:.8rem">days</span><div class="bar"><i></i></div></div>
            </div>
        </div>
    </section>

    <section class="wrap" aria-label="Bias library">
        <div class="toolbar">
            <div class="chips" id="chips" role="group" aria-label="Filter by category"></div>
            <div style="display:flex;gap:12px;align-items:center">
                <label class="sr-only" for="statusFilter">Progress filter</label>
                <select id="statusFilter" class="chip select">
                    <option value="all">All progress</option>
                    <option value="todo">Not mastered</option>
                    <option value="done">Mastered</option>
                </select>
                <span class="result-count" id="resultCount" aria-live="polite"></span>
            </div>
        </div>
        <div class="grid" id="grid">
            <noscript><p class="empty">Enable JavaScript to browse the atlas, or open <a href="bias-1.html">bias #1</a>.</p></noscript>
        </div>
    </section>
</main>
${foot()}
${scripts('assets/js/library.js')}
</body>
</html>
`;
}

// ------------------------------------------------------------------ dashboard
function dashboardPage() {
    return `${head({ title: 'Telemetry · Cognitive Bias Hub', description: 'Your mastery telemetry across all 99 cognitive biases.' })}
<body>
${hud('dash')}
<main id="main" class="wrap">
    <section class="dash-hero">
        <div class="gauge reveal">
            <svg viewBox="0 0 200 200" aria-hidden="true">
                <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ef2ff"/><stop offset=".55" stop-color="#a98bff"/><stop offset="1" stop-color="#ff6ad5"/></linearGradient></defs>
                <circle class="track" cx="100" cy="100" r="88" fill="none" stroke-width="10"/>
                <circle class="val" cx="100" cy="100" r="88" fill="none" stroke-width="10"/>
            </svg>
            <div class="center"><div><b id="pct">0%</b><span class="mono">Total mastery</span></div></div>
        </div>
        <div class="reveal">
            <span class="mono eyebrow">Telemetry</span>
            <h1 class="display h2" style="font-size:clamp(2rem,4.6vw,3.6rem);margin:18px 0 16px">Your mind,<br><span class="grad-text">instrumented.</span></h1>
            <p class="lead">Progress is stored only in this browser. Master a bias from its page, or pass its quiz, and it lights up below.</p>
            <div class="actions" style="margin-top:24px">
                <a class="btn" id="nextUp" href="bias-1.html"><span data-t>Continue</span> →</a>
                <a class="btn btn-ghost" href="./">Open the atlas</a>
            </div>
        </div>
    </section>

    <section class="tiles">
        <div class="tile glass reveal" data-cat="probability"><span class="mono">Mastered</span><b id="tDone">0</b><p>biases locked in</p></div>
        <div class="tile glass reveal" data-cat="memory"><span class="mono">In orbit</span><b id="tActive">0</b><p>opened, not yet mastered</p></div>
        <div class="tile glass reveal" data-cat="social"><span class="mono">Quiz accuracy</span><b id="tQuiz">—</b><p id="tQuizN">No quizzes yet</p></div>
        <div class="tile glass reveal"><span class="mono">Streak</span><b id="tStreak">0</b><p>consecutive active days</p></div>
    </section>

    <section class="split" style="margin-bottom:28px">
        <div class="glass section reveal">
            <div class="section-head"><div><span class="mono eyebrow">Domains</span><h2 class="display h2">Mastery by domain</h2></div></div>
            <div class="bars" id="bars"></div>
        </div>
        <div class="glass section reveal">
            <div class="section-head"><div><span class="mono eyebrow">Neural matrix</span><h2 class="display h2">All 99 nodes</h2></div></div>
            <div class="matrix" id="matrix"></div>
            <div class="legend">
                <span><i style="background:var(--cyan)"></i>Mastered</span>
                <span><i style="border:1px solid var(--cyan);background:rgba(94,242,255,.14)"></i>In orbit</span>
                <span><i style="background:rgba(255,255,255,.05);border:1px solid var(--line)"></i>Unexplored</span>
            </div>
        </div>
    </section>
    <div style="text-align:center;padding:10px 0 80px"><button class="btn btn-ghost btn-sm" id="reset">Reset progress on this device</button></div>
</main>
${foot()}
${scripts('assets/js/dashboard.js')}
</body>
</html>
`;
}

// ------------------------------------------------------------------ 404
function notFoundPage() {
    return `${head({ title: 'Signal lost · Cognitive Bias Hub', description: 'Page not found.' })}
<body>
${hud('')}
<main id="main" class="wrap" style="min-height:70vh;display:grid;place-items:center;text-align:center">
    <div>
        <span class="mono eyebrow">Error 404 · signal lost</span>
        <h1 class="display h1" style="margin:20px 0"><span class="grad-text">Nothing here.</span></h1>
        <p class="lead" style="margin:0 auto 28px">Maybe it never existed. That’s the survivorship bias talking.</p>
        <a class="btn" href="./">Return to the atlas</a>
    </div>
</main>
${scripts()}
<script>CBH.UI.initChrome();</script>
</body>
</html>
`;
}

// ------------------------------------------------------------------ bias pages
const SUGGESTIONS = title => [
    `How can I catch ${title} in real time, before it shapes my decision?`,
    `What are surprising ways ${title} shows up in modern life?`,
    `How does ${title} interact with social media and algorithms?`,
    `Which other biases amplify ${title}?`
];

function biasPage(b) {
    const cat = categoryOf(b.id);
    const prev = b.id === 1 ? 99 : b.id - 1;
    const next = b.id === 99 ? 1 : b.id + 1;
    const nb = biases.find(x => x.id === next);
    const counters = (b.countermeasures || []).map(c => `<li>${esc(c)}</li>`).join('');

    return `${head({
        title: `${b.title} · Cognitive Bias Hub`,
        description: b.summary
    })}
<body data-bias-id="${b.id}" data-cat="${cat}">
<div class="beam" aria-hidden="true"></div>
${hud('')}
<main id="main">
    <div class="wrap">
        <div class="crumbs">
            <a class="back" href="./"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Atlas</a>
            <div class="pager">
                <a class="icon-btn" data-prev href="bias-${prev}.html" aria-label="Previous bias" title="Previous (←)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></a>
                <span class="count">BX·${pad(b.id)} / 099</span>
                <a class="icon-btn" data-next href="bias-${next}.html" aria-label="Next bias" title="Next (→)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a>
            </div>
        </div>

        <header class="bias-hero">
            <div class="reveal">
                <span class="mono eyebrow">${esc(CAT_LABEL[cat])} · Chapter ${String(b.id).padStart(2, '0')}</span>
                <h1 class="display h1">${esc(b.title)}</h1>
                <p class="tagline">${esc(b.subtitle)}</p>
                <p class="lead">${esc(b.summary)}</p>
                <div class="meta">
                    <span class="pill accent">${esc(CAT_LABEL[cat])}</span>
                    <span class="pill">${difficultyOf(b.id)}</span>
                    <span class="pill">≈ 6 min</span>
                </div>
                <div class="actions">
                    <button class="btn" type="button" data-complete>Mark as mastered</button>
                    <a class="btn btn-ghost" href="#quiz">Take the quiz</a>
                    <a class="btn btn-ghost" href="#mentor">Ask the mentor</a>
                </div>
            </div>
            <figure class="frame glass brackets reveal" id="heroFrame" style="margin:0">
                <span class="bk tl"></span><span class="bk tr"></span><span class="bk bl"></span><span class="bk br"></span>
                <div class="veil"></div><div class="scan"></div>
                <span class="frame-status" hidden>Materializing…</span>
                <figcaption class="frame-meta">
                    <span class="mono" data-visual-label>Generative emblem</span>
                    <button class="btn btn-ghost btn-sm" id="renderBtn" type="button">Render with Venice</button>
                </figcaption>
            </figure>
        </header>
    </div>

    <nav class="subnav" aria-label="Sections">
        <div class="wrap">
            <a href="#signal"><b>01</b>Signal</a>
            <a href="#mechanism"><b>02</b>Mechanism</a>
            <a href="#field"><b>03</b>Field case</a>
            <a href="#quiz"><b>04</b>Quiz</a>
            <a href="#mentor"><b>05</b>AI mentor</a>
            <a href="#render"><b>06</b>Holo-render</a>
        </div>
    </nav>

    <div class="wrap">
        <section id="signal" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">01 · Spot the signal</span><h2 class="display h2">Catch it before it catches you</h2>
                <p>The cues that show this bias is steering a conversation, including the one in your head.</p></div>
                <span class="tag">Field notes</span>
            </div>
            <div class="tri">
                <article class="cell"><span class="mono">Where it shows up</span><p>${esc(b.summary)}</p></article>
                <article class="cell"><span class="mono">What to watch</span><p>${esc(b.howToDetect)}</p></article>
                <article class="cell"><span class="mono">Why it fools us</span><p>${esc(b.psychologyInsight)}</p></article>
            </div>
        </section>

        <section id="mechanism" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">02 · Mechanism</span><h2 class="display h2">How it works and how to counter it</h2>
                <p>Turn awareness into a repeatable protocol.</p></div>
                <span class="tag">Practice</span>
            </div>
            <div class="split">
                <div>
                    <p class="prose-lg">${esc(b.detailedExplanation)}</p>
                    <div class="callout"><span class="mono">Detection cue</span><p>${esc(b.howToDetect)}</p></div>
                </div>
                <div>
                    <span class="mono" style="display:block;margin-bottom:12px">Countermeasure protocols</span>
                    <ol class="protocols">${counters || '<li>Pause, name the bias, and look for the evidence you are not seeing.</li>'}</ol>
                </div>
            </div>
        </section>

        <section id="field" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">03 · Field case</span><h2 class="display h2">${esc(b.title)} in the wild</h2>
                <p>A concrete scenario to anchor the concept.</p></div>
                <span class="tag">Case study</span>
            </div>
            <div class="case">
                <p class="quote">${esc(b.realWorldExample)}</p>
                <div class="callout"><span class="mono">Why it matters</span><p>${esc(b.psychologyInsight)}</p></div>
            </div>
            <div class="steps">
                <div class="step"><span class="n">01</span><h4>Spot it</h4><p>${esc(b.howToDetect)}</p></div>
                <div class="step"><span class="n">02</span><h4>Evaluate</h4><p>${esc((b.countermeasures || [])[1] || b.summary)}</p></div>
                <div class="step"><span class="n">03</span><h4>Respond</h4><p>${esc((b.countermeasures || [])[0] || 'Translate awareness into a concrete action.')}</p></div>
            </div>
        </section>

        <section id="quiz" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">04 · Calibration</span><h2 class="display h2">Test your intuition</h2>
                <p id="quizPrior">One question. Answer with a click or press A–D.</p></div>
                <span class="tag">≈ 1 min</span>
            </div>
            <p class="quiz-q">${esc(b.quiz && b.quiz.question)}</p>
            <div class="options" id="options" role="group" aria-label="Answers"></div>
            <div class="verdict" id="verdict" aria-live="polite"></div>
        </section>

        <section id="mentor" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">05 · AI mentor</span><h2 class="display h2">Interrogate the bias</h2>
                <p>Pick a lens or ask anything. Answers stream live from Venice AI.</p></div>
                <button class="btn btn-ghost btn-sm" id="clearThread" type="button">New thread</button>
            </div>
            <div class="mentor-grid">
                <div>
                    <div class="lenses" id="lenses"></div>
                    <div class="thread" id="thread" data-empty="Choose a lens above or transmit a question" aria-live="polite"></div>
                    <div class="composer">
                        <label class="sr-only" for="ask">Ask the mentor</label>
                        <textarea id="ask" rows="2" placeholder="Ask anything about ${esc(b.title)}…"></textarea>
                        <button class="btn btn-sm" id="send" type="button">Transmit</button>
                    </div>
                </div>
                <aside class="side-stack">
                    <span class="mono">Quick probes</span>
                    ${SUGGESTIONS(b.title).map(q => `<button class="suggest" type="button" data-suggest>${esc(q)}</button>`).join('\n                    ')}
                </aside>
            </div>
        </section>

        <section id="render" class="glass section reveal">
            <div class="section-head">
                <div><span class="mono eyebrow">06 · Holo-render</span><h2 class="display h2">Picture your own case</h2>
                <p>Describe a moment where this bias caught you. Venice will render it as an image to remember it by.</p></div>
                <span class="tag">Venice image</span>
            </div>
            <div class="render-grid">
                <div>
                    <label class="mono" for="holoText">Your scenario</label>
                    <textarea id="holoText" maxlength="600" placeholder="e.g. A product team keeps funding a failing feature because of all the months already invested…"></textarea>
                    <div class="actions">
                        <button class="btn" id="holoBtn" type="button">Render scenario</button>
                        <a class="btn btn-ghost" id="holoDl" download="${esc(b.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase())}-render.webp" hidden>Download</a>
                    </div>
                </div>
                <figure class="frame glass brackets render-out" id="holoOut" style="margin:0">
                    <span class="bk tl"></span><span class="bk tr"></span><span class="bk bl"></span><span class="bk br"></span>
                    <div class="veil"></div><div class="scan"></div>
                    <span class="frame-status" hidden>Rendering…</span>
                    <figcaption class="frame-meta"><span class="mono" data-visual-label>Awaiting scenario</span></figcaption>
                </figure>
            </div>
        </section>

        <a class="next glass reveal" href="bias-${next}.html" data-cat="${categoryOf(next)}">
            <div class="card-media" data-id="${next}"></div>
            <div>
                <span class="mono eyebrow">Next transmission · BX·${pad(next)}</span>
                <h3 class="display h2" style="margin:10px 0 6px">${esc(nb.title)}</h3>
                <p class="muted" style="margin:0">${esc(nb.subtitle)}</p>
            </div>
            <span class="icon-btn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></span>
        </a>
    </div>
</main>
${foot()}
${scripts()}
<script>
    (function () {
        var b = CBH.getBias(${b.id}), n = CBH.getBias(${next});
        document.getElementById('heroFrame').insertAdjacentHTML('afterbegin', CBH.sigil(b.id, b.category, { animate: true }));
        var m = document.querySelector('.next .card-media');
        if (m && !m.firstChild) m.innerHTML = CBH.sigil(n.id, n.category);
    })();
</script>
<script src="${v('assets/js/bias-page.js')}"></script>
</body>
</html>
`;
}

// ------------------------------------------------------------------ write
function write(file, html) {
    fs.writeFileSync(path.join(ROOT, file), html);
}

write('index.html', indexPage());
write('dashboard.html', dashboardPage());
write('404.html', notFoundPage());
biases.forEach(b => write(`bias-${b.id}.html`, biasPage(b)));
console.log(`Built index, dashboard, 404 and ${biases.length} bias pages (assets v=${VERSION}).`);
