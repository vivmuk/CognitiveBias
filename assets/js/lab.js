/* Errata — live experiments. LAB.mount(element, chapterId) */
(function () {
    'use strict';
    const S = 'http://www.w3.org/2000/svg';
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const fmt = n => n.toLocaleString('en-US');
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
    const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
    const svg = (tag, attrs, parent) => { const e = document.createElementNS(S, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

    // Shared frame: a stage, controls and a live text line.
    function frame(el, stage, ask, controls) {
        el.innerHTML = `<div class="stage">${stage}</div><div class="lab-side"><div class="say" aria-live="polite">${ask}</div><div class="ctl">${controls || ''}</div></div>`;
        const q = s => el.querySelector(s);
        return { q, all: s => Array.from(el.querySelectorAll(s)), stage: q('.stage'), say: h => { q('.say').innerHTML = h; }, ctl: h => { q('.ctl').innerHTML = h; }, on: (s, f, ev = 'click') => el.querySelectorAll(s).forEach(x => x.addEventListener(ev, f)) };
    }
    const btn = (id, t, cls = '') => `<button class="btn ${cls}" type="button" id="${id}">${t}</button>`;
    const verdict = (big, text) => `<p class="res">${big}</p><p>${text}</p>`;
    const again = (u, run) => { u.ctl(btn('again', 'Run it again', 'line')); u.on('#again', run); };

    const LAB = {};

    // 1 — Wald's bombers
    LAB[1] = el => {
        const run = () => {
            const u = frame(el, '<svg viewBox="0 0 600 440" role="img" aria-label="Top view of a bomber marked with bullet holes"></svg>',
                '<p>These bombers made it home. Each dot is a bullet hole. You can armour only one part of the plane.</p><p><b>Tap the part you would protect.</b></p>');
            const s = u.q('svg');
            const parts = {
                wings: 'M20 176 L262 140 L338 140 L580 176 Q590 206 560 212 L338 226 L262 226 L40 212 Q10 206 20 176Z',
                body: 'M270 84 Q300 60 330 84 L334 330 Q300 372 266 330Z',
                tail: 'M196 352 L272 330 L328 330 L404 352 Q410 378 390 380 L300 388 L210 380 Q190 378 196 352Z',
                cockpit: 'M278 84 Q300 22 322 84 L322 122 L278 122Z',
                engines: 'M150 128 q17 -34 34 0 l0 74 l-34 0Z M416 128 q17 -34 34 0 l0 74 l-34 0Z'
            };
            const label = { wings: 'the wings', body: 'the fuselage', tail: 'the tail', cockpit: 'the cockpit', engines: 'the engines' };
            for (const k in parts) {
                const p = svg('path', { d: parts[k], class: 'part', tabindex: 0, role: 'button', 'aria-label': label[k] }, s);
                p.dataset.k = k;
            }
            const holes = [];
            const spots = [[48, 142, 180, 206], [462, 554, 180, 206], [192, 258, 158, 218], [342, 408, 158, 218], [276, 324, 140, 320], [276, 324, 140, 320], [220, 380, 350, 376]];
            while (holes.length < 84) {
                const [a, b, c, d] = pick(spots), x = a + Math.random() * (b - a), y = c + Math.random() * (d - c);
                if ((x > 142 && x < 192) || (x > 408 && x < 458 && y < 260)) continue;
                holes.push([x, y]);
            }
            holes.forEach(([x, y]) => svg('circle', { cx: x, cy: y, r: 4.2, class: 'hole' }, s));
            const choose = k => {
                u.all('.part').forEach(p => { p.classList.toggle('chosen', p.dataset.k === k); p.classList.add('done'); });
                const lost = [[156, 178, 112, 196], [422, 444, 112, 196], [284, 316, 60, 116]];
                for (let i = 0; i < 38; i++) { const [a, b, c, d] = pick(lost); svg('circle', { cx: a + Math.random() * (b - a), cy: c + Math.random() * (d - c), r: 4.2, class: 'hole lost', style: `animation-delay:${i * 25}ms` }, s); }
                const ok = k === 'engines' || k === 'cockpit';
                u.say(verdict(ok ? 'You looked for the missing planes.' : 'That’s where planes can take a hit.',
                    `${ok ? '' : `You chose ${label[k]}, where the holes are. But those planes came back. `}The red dots are the planes that never returned. Abraham Wald armoured the places with no holes. The holes here are drawn for illustration.`));
                again(u, run);
            };
            u.on('.part', e => { if (!e.currentTarget.classList.contains('done')) choose(e.currentTarget.dataset.k); });
            u.on('.part', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.dispatchEvent(new MouseEvent('click')); } }, 'keydown');
        };
        run();
    };

    // 3 — random versus evenly spread
    LAB[3] = el => {
        const run = () => {
            const rnd = Array.from({ length: 81 }, () => [6 + Math.random() * 188, 6 + Math.random() * 188]);
            const even = Array.from({ length: 81 }, (_, i) => [((i % 9) + .5) * 22.2 + (Math.random() - .5) * 15, (Math.floor(i / 9) + .5) * 22.2 + (Math.random() - .5) * 15]);
            const flip = Math.random() < .5, sets = flip ? [rnd, even] : [even, rnd], right = flip ? 0 : 1;
            const pic = (pts, i) => `<button type="button" class="dots" data-i="${i}" aria-label="Panel ${'AB'[i]}"><svg viewBox="0 0 200 200">${pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4"/>`).join('')}</svg><span>${'AB'[i]}</span></button>`;
            const u = frame(el, `<div class="pair">${sets.map(pic).join('')}</div>`, '<p>Both squares hold 81 dots. One set was scattered completely at random. The other was arranged.</p><p><b>Tap the random one.</b></p>');
            u.on('.dots', e => {
                const i = Number(e.currentTarget.dataset.i);
                u.all('.dots').forEach((d, n) => { d.disabled = true; d.classList.add(n === right ? 'yes' : 'no'); });
                u.say(verdict(i === right ? 'Right. Randomness is lumpy.' : `It was ${'AB'[right]}, the lumpy one.`,
                    'Real chance makes clumps and gaps. The tidy panel was built by nudging dots off a grid. We expect randomness to look even, so when it clumps, we go looking for a cause.'));
                again(u, run);
            });
        };
        run();
    };

    // 7 — Wason's 2-4-6
    LAB[7] = el => {
        const run = () => {
            const log = [[2, 4, 6, true]];
            const u = frame(el, '<ol class="tries"></ol>', '<p>I have a rule about three numbers. <b>2, 4, 6</b> follows it. Test as many sets as you like, then name the rule.</p>',
                `<form class="triple"><input id="n1" type="number" inputmode="numeric" aria-label="First number" required><input id="n2" type="number" inputmode="numeric" aria-label="Second number" required><input id="n3" type="number" inputmode="numeric" aria-label="Third number" required><button class="btn">Test</button></form>${btn('know', 'I know the rule', 'line')}`);
            const draw = () => { u.q('.tries').innerHTML = log.map(t => `<li class="${t[3] ? 'yes' : 'no'}"><b>${t.slice(0, 3).join(', ')}</b><span>${t[3] ? 'follows the rule' : 'breaks the rule'}</span></li>`).join(''); u.stage.scrollTop = 1e5; };
            draw();
            u.on('form', e => {
                e.preventDefault();
                const n = ['#n1', '#n2', '#n3'].map(s => Number(u.q(s).value));
                log.push([...n, n[0] < n[1] && n[1] < n[2]]); draw();
                e.target.reset(); u.q('#n1').focus();
            }, 'submit');
            u.on('#know', () => {
                const opts = ['Even numbers that go up by two', 'Each number is two more than the last', 'Any three numbers in rising order', 'The middle number is the average of the others'];
                u.say('<p><b>What’s the rule?</b></p>');
                u.ctl(opts.map((o, i) => `<button type="button" class="choice" data-i="${i}">${o}</button>`).join(''));
                u.on('.choice', e => {
                    const ok = e.currentTarget.dataset.i === '2', mine = log.slice(1), no = mine.filter(t => !t[3]).length;
                    u.say(verdict(ok ? 'That’s it: any rising numbers.' : 'The rule is just: rising numbers.',
                        `You ran ${mine.length} ${mine.length === 1 ? 'test' : 'tests'}, and ${no ? `${no} came back “no”` : 'none came back “no”'}. ${no ? 'Those are the ones that taught you something.' : 'Every “yes” felt like proof, but only a “no” can rule an idea out.'} When Peter Wason ran this in 1960, only 6 of 29 people got it right first time.`));
                    again(u, run);
                });
            });
        };
        run();
    };

    // 10 — simultaneous contrast, measured
    LAB[10] = el => {
        const run = () => {
            const target = 118 + Math.floor(Math.random() * 20);
            const start = Math.random() < .5 ? 70 : 190;
            const u = frame(el, `<div class="greys"><div style="background:#0d0d0d"><i style="background:rgb(${target},${target},${target})"></i></div><div style="background:#fff"><i id="mine" style="background:rgb(${start},${start},${start})"></i></div></div>`,
                '<p>Adjust the square on white until it looks exactly like the square on black.</p>',
                `<label class="sr-only" for="grey">Shade</label><input id="grey" type="range" min="40" max="220" value="${start}">${btn('done', 'They match')}`);
            u.on('#grey', e => { const v = e.target.value; u.q('#mine').style.background = `rgb(${v},${v},${v})`; }, 'input');
            u.on('#done', () => {
                const v = Number(u.q('#grey').value), off = Math.round((v - target) / 255 * 100);
                u.q('.greys').classList.add('same');
                u.say(verdict(off === 0 ? 'A perfect match. Rare.' : `You were ${Math.abs(off)}% too ${off > 0 ? 'light' : 'dark'}.`,
                    `Now both sit on the same background, so you can see your two greys as they are. ${off > 0 ? 'The black surround made the first square glow, so you matched it with something lighter.' : 'Most people end up too light, because a black surround makes a grey look brighter.'} You never see a value, only a comparison.`));
                again(u, run);
            });
        };
        run();
    };

    // 15 — calibration
    LAB[15] = el => {
        const Q = [['How tall is the Eiffel Tower, in metres?', 330], ['In what year was Mozart born?', 1756], ['How long is the Nile, in kilometres?', 6650], ['How many bones are in an adult human body?', 206], ['How far away is the Moon on average, in kilometres?', 384400]];
        const run = () => {
            const u = frame(el, `<form class="ranges" id="rf">${Q.map((q, i) => `<fieldset><legend>${q[0]}</legend><label>Low <input type="number" inputmode="numeric" id="lo${i}" required></label><label>High <input type="number" inputmode="numeric" id="hi${i}" required></label><output></output></fieldset>`).join('')}</form>`,
                '<p>For each question, give a low and a high number so that you’re <b>90% sure</b> the truth is in between. Make the range as wide as you need.</p>', '<button class="btn" form="rf">Check my ranges</button>');
            u.on('form', e => {
                e.preventDefault();
                let hit = 0;
                Q.forEach((q, i) => {
                    const a = Number(u.q('#lo' + i).value), b = Number(u.q('#hi' + i).value), ok = q[1] >= Math.min(a, b) && q[1] <= Math.max(a, b);
                    hit += ok;
                    const f = u.all('fieldset')[i]; f.className = ok ? 'yes' : 'no';
                    f.querySelector('output').textContent = (i === 1 ? q[1] : fmt(q[1])) + (ok ? ', inside your range' : ', outside your range');
                });
                u.say(verdict(`${hit} of 5 caught the truth.`, hit === 5 ? 'Well calibrated, or generously wide. Either way, you left room for being wrong, and most people don’t.' : `Someone who is really 90% sure would catch four or five. Your ranges were too narrow, and nothing stopped you from making them wider. That is overconfidence: not wrong facts, but wrong margins.`));
                again(u, run);
            }, 'submit');
        };
        run();
    };

    // 29 — fake a coin
    LAB[29] = el => {
        const N = 30;
        const longest = s => { let b = 1, c = 1; for (let i = 1; i < s.length; i++) { c = s[i] === s[i - 1] ? c + 1 : 1; if (c > b) b = c; } return b; };
        const toss = () => Array.from({ length: N }, () => (Math.random() < .5 ? 'H' : 'T'));
        const row = s => `<div class="coins">${s.map(c => `<i class="${c}">${c}</i>`).join('')}</div>`;
        const run = () => {
            let mine = [];
            const u = frame(el, '<div id="seq" class="coins"></div>', `<p>Invent ${N} coin tosses that look real. Don’t use a coin, just tap what feels random.</p>`, `${btn('H', 'Heads')}${btn('T', 'Tails')}`);
            const draw = () => { u.q('#seq').innerHTML = Array.from({ length: N }, (_, i) => `<i class="${mine[i] || ''}">${mine[i] || ''}</i>`).join(''); };
            draw();
            const add = c => {
                if (mine.length >= N) return;
                mine.push(c); draw();
                if (mine.length < N) return;
                const real = toss(), run1 = longest(mine), sw = mine.filter((c2, i) => i && c2 !== mine[i - 1]).length;
                let as = 0; for (let k = 0; k < 4000; k++) if (longest(toss()) > run1) as++;
                const pct = Math.round(as / 40);
                u.stage.innerHTML = `<p class="cap">Yours. Longest streak: ${run1}. Switched ${sw} times.</p>${row(mine)}<p class="cap">A real random sequence, tossed just now. Longest streak: ${longest(real)}.</p>${row(real)}`;
                u.say(verdict(pct >= 50 ? 'Your coin has a memory.' : 'Surprisingly coin-like.',
                    `Your longest streak was ${run1}. I just tossed 4,000 sets of ${N}, and ${pct}% of them had a longer one. ${pct >= 50 ? 'You broke up streaks because they felt suspicious. That feeling is the gambler’s fallacy.' : 'You let streaks run, which most people can’t bring themselves to do.'}`));
                again(u, run);
            };
            u.on('#H', () => add('H')); u.on('#T', () => add('T'));
        };
        run();
    };

    // 30 — the wheel
    LAB[30] = el => {
        const run = () => {
            const a = pick([10, 65]);
            const u = frame(el, '<div class="wheel"><b>0</b></div>', '<p>Spin the wheel for a random number between 0 and 100. Then I’ll ask you something it has nothing to do with.</p>', btn('spin', 'Spin'));
            u.on('#spin', async () => {
                u.q('#spin').disabled = true;
                const b = u.q('.wheel b');
                u.q('.wheel').classList.add('go');
                for (let i = 0; i < 22; i++) { b.textContent = Math.floor(Math.random() * 100); await wait(40 + i * 7); }
                b.textContent = a; u.q('.wheel').classList.remove('go');
                u.say(`<p>What share of the countries in the United Nations are African? <b>Is it more or less than ${a}%?</b></p>`);
                u.ctl(btn('more', 'More', 'line') + btn('less', 'Less', 'line'));
                u.on('#more, #less', () => {
                    u.say('<p><b>And your exact guess?</b></p>');
                    u.ctl('<form class="triple"><input id="g" type="number" min="0" max="100" inputmode="numeric" aria-label="Your guess in percent" required><span>%</span><button class="btn">That’s my guess</button></form>');
                    u.q('#g').focus();
                    u.on('form', e => {
                        e.preventDefault();
                        const g = Number(u.q('#g').value), near = Math.abs(g - a) < Math.abs(g - 28);
                        u.stage.innerHTML = `<div class="scale"><i style="left:28%"><b>28%</b>the truth</i><i class="mine" style="left:${g}%"><b>${g}%</b>you</i><i class="anch" style="left:${a}%"><b>${a}%</b>the wheel</i></div>`;
                        u.say(verdict(near && g !== 28 ? 'The wheel pulled you in.' : `You said ${g}%.`,
                            `The answer is 28%: 54 of 193 members. The wheel only ever stops at 10 or 65. In Tversky and Kahneman’s 1974 study, people who saw 10 guessed 25%, and people who saw 65 guessed 45%.`));
                        again(u, run);
                    }, 'submit');
                });
            });
        };
        run();
    };

    // 32 — find your loss-aversion ratio
    LAB[32] = el => {
        const run = () => {
            const u = frame(el, '<div class="flip"><div class="lose"><b>−$100</b>Heads, you lose</div><div class="win"><b id="w">+$100</b>Tails, you win</div></div>',
                '<p>One fair coin flip, real money. Slide until the win is <b>just big enough</b> that you’d take the bet.</p>',
                `<label class="sr-only" for="win">Win amount</label><input id="win" type="range" min="100" max="500" step="10" value="100">${btn('take', 'I’d flip for that')}`);
            u.on('#win', e => { const v = Number(e.target.value); u.q('#w').textContent = '+$' + v; u.q('.win').style.flexGrow = v / 100; }, 'input');
            u.on('#take', () => {
                const r = Number(u.q('#win').value) / 100;
                u.say(verdict(r === 1 ? 'You weigh them equally.' : `Losing hurts you ${String(+r.toFixed(1))} times as much.`,
                    r <= 1.1 ? 'That’s rare. A purely logical player accepts anything over $100, because the odds are even.' : `A purely logical player accepts anything over $100. You held out for $${Math.round(r * 100)}. Most studies put the ratio somewhere around two, so a loss has to be bought off with twice the gain.`));
                again(u, run);
            });
        };
        run();
    };

    // 34 — folding paper
    LAB[34] = el => {
        const marks = [[0.1, 'a sheet of paper'], [1.8e3, 'a person'], [3.3e5, 'the Eiffel Tower'], [8.849e6, 'Mount Everest'], [4.08e8, 'the Space Station'], [3.844e11, 'the Moon'], [1.496e14, 'the Sun']];
        const len = mm => (mm < 10 ? mm.toFixed(1) + ' mm' : mm < 1e3 ? (mm / 10).toFixed(0) + ' cm' : mm < 1e6 ? fmt(Math.round(mm / 1e3)) + ' m' : fmt(Math.round(mm / 1e6)) + ' km');
        const run = () => {
            const u = frame(el, '<div class="tower"><div class="col"><i></i></div><p class="res" id="h">0.1 mm</p><p id="near">One sheet of paper</p></div>',
                '<p>A sheet of paper is 0.1 mm thick. Every fold doubles it. <b>How many folds until it reaches the Moon?</b></p>',
                '<form class="triple"><input id="g" type="number" min="1" inputmode="numeric" aria-label="Number of folds" required><button class="btn">Guess</button></form>');
            u.on('form', e => {
                e.preventDefault();
                const g = Number(u.q('#g').value);
                u.say(verdict('42 folds.', `You guessed ${fmt(g)}. ${g > 60 ? 'Too many, which is the usual mistake: we picture adding, not doubling.' : g < 36 ? 'Too few, though most people err the other way.' : 'Very close.'} Drag to fold it yourself, and watch how little happens for the first twenty.`));
                u.ctl('<label for="f"><b id="fn">0 folds</b></label><input id="f" type="range" min="0" max="51" value="0">');
                u.on('#f', ev => {
                    const n = Number(ev.target.value), mm = 0.1 * 2 ** n, m = marks.filter(x => x[0] <= mm).pop();
                    u.q('#fn').textContent = `${n} fold${n === 1 ? '' : 's'}`;
                    u.q('#h').textContent = len(mm);
                    u.q('#near').textContent = n ? `Past ${m[1]}` : 'One sheet of paper';
                    u.q('.col i').style.height = Math.max(.6, Math.min(100, mm / (0.1 * 2 ** 42) * 100)) + '%';
                }, 'input');
            }, 'submit');
        };
        run();
    };

    // 55 — mean and median
    LAB[55] = el => {
        const base = [22, 28, 31, 35, 38, 41, 44, 48, 53, 60, 72].map(k => k * 1e3);
        const money = n => (n >= 1e9 ? '$' + (n / 1e9).toFixed(1) + ' billion' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + ' million' : '$' + fmt(Math.round(n / 1e3) * 1e3));
        const u = frame(el, `<div class="bar-people">${base.map(() => '<i></i>').join('')}<i class="new"></i></div><div class="two-num"><p><b id="mn"></b>average wealth</p><p><b id="md"></b>the person in the middle</p></div>`,
            '<p>Eleven people of ordinary means are in a bar. A twelfth walks in. <b>Drag to decide how rich they are.</b></p>', '<label for="r"><b id="rl"></b></label><input id="r" type="range" min="4.6" max="11" step="0.05" value="4.6">');
        const draw = () => {
            const x = 10 ** Number(u.q('#r').value), a = [...base, x];
            u.q('#rl').textContent = 'The newcomer has ' + money(x);
            u.q('#mn').textContent = money(mean(a)); u.q('#md').textContent = money(median(a));
            u.q('.new').style.transform = `scale(${1 + (Number(u.q('#r').value) - 4.6) * .55})`;
            if (x > 1e9) u.say(verdict('Everyone’s a millionaire, on average.', 'Nobody in the bar got a cent richer. One extreme value can own an average, while the middle person hardly moves. Always ask for the median.'));
        };
        u.on('#r', draw, 'input'); draw();
    };

    // 58 — Will Rogers
    LAB[58] = el => {
        const run = () => {
            const g = [[9, 8, 7, 5], [4, 3, 2, 1]], was = g.map(mean);
            const u = frame(el, '<div class="teams"></div>', '<p>Each ball is a salesperson and their score. <b>Move one person to the other team so that both averages go up.</b></p>');
            let ok = null;
            const draw = () => {
                u.stage.querySelector('.teams').innerHTML = g.map((t, i) => { const m = mean(t); return `<div><p><b>${m.toFixed(2).replace(/\.?0+$/, '')}</b>${['North', 'South'][i]} average${m > was[i] ? ', up' : m < was[i] ? ', down' : ''}</p><div class="balls">${t.map((n, k) => `<button type="button" data-g="${i}" data-k="${k}" aria-label="Move ${n}" ${ok !== null ? 'disabled' : ''}>${n}</button>`).join('')}</div></div>`; }).join('');
                u.on('.balls button', e => {
                    const { g: a, k } = e.currentTarget.dataset, n = g[a].splice(k, 1)[0];
                    g[1 - a].push(n); g[1 - a].sort((x, y) => y - x);
                    ok = mean(g[0]) > was[0] && mean(g[1]) > was[1]; draw();
                    u.say(ok ? verdict('Both teams improved. Nobody did.', 'The 5 was below North’s average and above South’s. Moving it lifts both numbers, while the company sells exactly what it sold before.')
                        : verdict('Not quite.', 'Look for someone who is below average on their own team but would be above average on the other.'));
                    again(u, run);
                });
            };
            draw();
        };
        run();
    };

    // 61 — two hospitals
    LAB[61] = el => {
        const run = () => {
            const u = frame(el, '<div class="hosp"><div><p><b id="sd">0</b>odd days, small hospital</p><div class="days" id="s"></div></div><div><p><b id="ld">0</b>odd days, large hospital</p><div class="days" id="l"></div></div></div>',
                '<p>A small hospital has 15 births a day. A large one has 45. An odd day is one when more than 60% of the babies are boys. <b>Which has more odd days in a year?</b></p>',
                btn('a', 'Small', 'line') + btn('b', 'Large', 'line') + btn('c', 'About the same', 'line'));
            u.on('#a, #b, #c', async e => {
                const guess = e.currentTarget.id;
                u.ctl('<p>Simulating 365 days…</p>');
                let s = 0, l = 0;
                const day = n => { let b = 0; for (let i = 0; i < n; i++) b += Math.random() < .5; return b / n > .6; };
                const S1 = u.q('#s'), L1 = u.q('#l');
                for (let d = 0; d < 365; d++) {
                    const x = day(15), y = day(45); s += x; l += y;
                    S1.insertAdjacentHTML('beforeend', `<i class="${x ? 'on' : ''}"></i>`); L1.insertAdjacentHTML('beforeend', `<i class="${y ? 'on' : ''}"></i>`);
                    if (d % 5 === 0) { u.q('#sd').textContent = s; u.q('#ld').textContent = l; await wait(12); }
                }
                u.q('#sd').textContent = s; u.q('#ld').textContent = l;
                u.say(verdict(guess === 'a' ? 'Right. Small means swingy.' : 'The small one.', `This year’s simulation gave ${s} odd days against ${l}. Fewer births means bigger swings by pure luck. Most people in Tversky and Kahneman’s study answered “about the same”.`));
                again(u, run);
            });
        };
        run();
    };

    // 73 — serial position
    LAB[73] = el => {
        const bank = 'lamp river button castle pepper violin carpet window tiger bottle ladder garden pencil mirror basket candle hammer pillow rocket saddle'.split(' ');
        const run = () => {
            const list = [...bank].sort(() => Math.random() - .5).slice(0, 15);
            const u = frame(el, '<div class="flash"></div>', '<p>Fifteen words will appear, about one a second. Then write down every one you remember, in any order.</p>', btn('go', 'Show me the words'));
            u.on('#go', async () => {
                u.ctl('');
                for (const w of list) { u.q('.flash').textContent = w; await wait(1100); u.q('.flash').textContent = ''; await wait(200); }
                u.say('<p><b>Which words do you remember?</b> Separate them with spaces.</p>');
                u.ctl('<form><label class="sr-only" for="words">Words</label><textarea id="words" rows="3"></textarea><button class="btn">That’s all I have</button></form>');
                u.q('#words').focus();
                u.on('form', e => {
                    e.preventDefault();
                    const got = new Set(u.q('#words').value.toLowerCase().split(/[^a-z]+/)), hit = list.map(w => got.has(w));
                    const n = hit.filter(Boolean).length, c = (a, b) => hit.slice(a, b).filter(Boolean).length;
                    u.stage.innerHTML = `<ol class="serial">${list.map((w, i) => `<li class="${hit[i] ? 'yes' : 'no'}">${w}</li>`).join('')}</ol>`;
                    const ends = c(0, 5) + c(10, 15), mid = c(5, 10);
                    u.say(verdict(`${n} of 15.`, `First five: ${c(0, 5)}. Middle five: ${mid}. Last five: ${c(10, 15)}. ${ends / 2 > mid ? 'The middle sank, as it usually does. It happens to job candidates, pitches and arguments too.' : 'Your middle held up, which is unusual. Try again: over several rounds the ends nearly always win.'}`));
                    again(u, run);
                }, 'submit');
            });
        };
        run();
    };

    // 88 — gradual change blindness
    LAB[88] = el => {
        const run = () => {
            const u = frame(el, '<canvas class="pit" width="800" height="560" role="img" aria-label="Bouncing balls"></canvas>', '<p>Watch only the <b>white</b> balls. Count every time one hits a wall. It lasts 14 seconds.</p>', btn('go', 'Start'));
            const c = u.q('canvas'), x = c.getContext('2d'), A = [143, 203, 242], B = [127, 203, 147];
            const mix = t => `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
            const balls = Array.from({ length: 7 }, (_, i) => { const a = Math.random() * 6.28, v = i < 3 ? 190 : 230; return { x: 80 + Math.random() * 640, y: 80 + Math.random() * 400, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: i < 3 }; });
            let hits = 0;
            const paint = t => { x.fillStyle = mix(t); x.fillRect(0, 0, 800, 560); balls.forEach(b => { x.fillStyle = b.w ? '#fff' : '#111411'; x.beginPath(); x.arc(b.x, b.y, 26, 0, 7); x.fill(); }); };
            paint(0);
            u.on('#go', () => {
                u.ctl('');
                const t0 = performance.now(); let last = t0;
                const step = now => {
                    if (!c.isConnected) return;
                    const dt = Math.min(.05, (now - last) / 1000); last = now;
                    balls.forEach(b => {
                        b.x += b.vx * dt; b.y += b.vy * dt;
                        if ((b.x < 26 && b.vx < 0) || (b.x > 774 && b.vx > 0)) { b.vx *= -1; if (b.w) hits++; }
                        if ((b.y < 26 && b.vy < 0) || (b.y > 534 && b.vy > 0)) { b.vy *= -1; if (b.w) hits++; }
                    });
                    const t = (now - t0) / 14000; paint(Math.min(1, t));
                    if (t < 1) return requestAnimationFrame(step);
                    u.say('<p><b>How many bounces?</b></p>');
                    u.ctl('<form class="triple"><input id="g" type="number" min="0" inputmode="numeric" aria-label="Bounces counted" required><button class="btn">Submit</button></form>');
                    u.q('#g').focus();
                    u.on('form', e => {
                        e.preventDefault(); const g = Number(u.q('#g').value);
                        u.say(`<p>You said ${g}. It was ${hits}. <b>One more question: did anything else change?</b></p>`);
                        u.ctl(btn('y', 'Yes', 'line') + btn('n', 'No', 'line'));
                        u.on('#y, #n', ev => {
                            u.stage.innerHTML = `<div class="pair chg"><div style="background:${mix(0)}">When you started</div><div style="background:${mix(1)}">When you finished</div></div>`;
                            u.say(verdict(ev.currentTarget.id === 'y' ? 'Did you spot the background?' : 'The whole background changed colour.', 'It slid from blue to green right behind the balls. Attention is a spotlight: aim it at one thing and a change that fills the screen can go by.'));
                            again(u, run);
                        });
                    }, 'submit');
                };
                requestAnimationFrame(step);
            });
        };
        run();
    };

    window.LAB = { mount(el, id) { if (!LAB[id]) return false; el.classList.add('lab'); LAB[id](el); return true; }, has: id => !!LAB[id] };
})();
