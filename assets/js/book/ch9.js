/* ch9.js: Chapter 9's explorables (classic IIFE, load with defer after kit.js, before book.js).
   Registers ch9-busier-slower, ch9-beer-game and ch9-bed-occupancy.
   Every number these figures show comes from the model functions in the first block. The static
   versions in the page were computed from the same functions, run in Node. The models are also
   attached to each registered explorable as `.model`, so a reader or an agent driving a browser can
   call them directly, e.g. BookKit.registry['ch9-busier-slower'].model.wait(0.95, 1) → 19. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* ======================================================================
       Models (pure functions; no DOM)
       ====================================================================== */

    /* M/M/1: mean wait before work starts, in units of the mean job time ts.
       Wq = rho / (1 - rho) × ts. Infinite at rho >= 1: the queue grows without limit. */
    function waitMM1(rho, ts) {
        if (rho >= 1) return Infinity;
        /* Rounded to nine decimals so floating-point noise never shows: wait(0.95, 1) gives 19, not 18.999…98. */
        return Math.round(rho / (1 - rho) * (ts || 1) * 1e9) / 1e9;
    }
    /* The misconception, drawn as the ghost: waiting grows in step with busyness.
       Anchored to agree with the model at 80% (Wn = 5 × rho × ts). */
    function waitGuess(rho, ts) { return 5 * rho * (ts || 1); }
    /* Mean number of jobs waiting, not yet started: rho² / (1 - rho). */
    function queueMM1(rho) { return rho >= 1 ? Infinity : rho * rho / (1 - rho); }

    /* Erlang B (the loss formula): the share of arrivals who find all n beds full,
       when the offered load is a (arrival rate × mean stay). */
    function erlangB(n, a) {
        var b = 1;
        for (var k = 1; k <= n; k++) b = a * b / (k + a * b);
        return b;
    }
    function bisect(f, lo, hi) {
        for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2; if (f(m)) lo = m; else hi = m; }
        return (lo + hi) / 2;
    }
    /* Mean occupancy = mean beds full ÷ beds = a × (1 - B) / n. */
    function occupancy(n, a) { return a * (1 - erlangB(n, a)) / n; }
    /* The highest mean occupancy that keeps the turned-away share at `share`. */
    function safeOccupancy(n, share) {
        var a = bisect(function (m) { return erlangB(n, m) < share; }, 0, n * 5);
        return occupancy(n, a);
    }
    /* The offered load that gives mean occupancy occ, and the share turned away there. */
    function loadForOccupancy(n, occ) { return bisect(function (m) { return occupancy(n, m) < occ; }, 0, n * 20); }
    function shareAtOccupancy(n, occ) { return erlangB(n, loadForOccupancy(n, occ)); }
    /* Probability that exactly k of n beds are full (a truncated Poisson), computed in logs. */
    function bedDistribution(n, a) {
        var lp = [0], max = 0, k;
        for (k = 1; k <= n; k++) { lp.push(lp[k - 1] + Math.log(a) - Math.log(k)); if (lp[k] > max) max = lp[k]; }
        var p = lp.map(function (v) { return Math.exp(v - max); });
        var s = p.reduce(function (x, y) { return x + y; }, 0);
        return p.map(function (v) { return v / s; });
    }
    /* Where the safe-occupancy curve crosses a given occupancy (smallest ward that can run that full). */
    function bedsForOccupancy(occ, share) {
        for (var n = 2; n <= 2000; n++) if (safeOccupancy(n, share) >= occ) return n;
        return Infinity;
    }

    /* The Beer Game, played as Port Hallam's chain. Link 0 faces the front door; link 3 is furthest back.
       Each week every link: receives the places that were on their way; receives the requests sent to it;
       hands over what it can (the rest is owed); updates its forecast; then asks the link behind it for
       more, using Sterman's anchoring-and-adjustment rule:
           request = forecast + alpha × [(buffer wanted − buffer held) + beta × (pipeline wanted − pipeline held)]
       forecast: exponential smoothing (theta) of the requests it sees, or of front-door demand when the
       board is shared. beta is how much of what it has already asked for (and not received) it counts.
       The parameter values are this book's choices, not Sterman's fitted estimates. */
    var BEER = {
        weeks: 40, base: 12, surge: 4, surgeWeek: 4,
        requestDelay: 2, deliveryDelay: 2,
        buffer: 1, alpha: 0.25, theta: 0.3, beta: 0.3,
        wobble: 1, seed: 4, shared: false
    };
    function beerGame(opts) {
        var o = {}, key;
        for (key in BEER) o[key] = BEER[key];
        for (key in (opts || {})) o[key] = opts[key];
        var n = 4, lead = o.requestDelay + o.deliveryDelay, r = K.rng(o.seed);
        var t, i, k, demand = [];
        for (t = 0; t < o.weeks; t++) {
            var d = o.base + (t >= o.surgeWeek ? o.surge : 0) + (o.wobble ? o.wobble * r.normal() : 0);
            demand.push(Math.max(0, Math.round(d)));
        }
        var want = o.buffer * o.base;
        var stock = [], owed = [], fc = [], coming = [], asked = [], out = { demand: demand, requests: [], stock: [], owed: [] };
        for (i = 0; i < n; i++) {
            stock.push(want); owed.push(0); fc.push(o.base);
            var c = [], q = [];
            for (k = 0; k < o.deliveryDelay; k++) c.push(o.base);
            for (k = 0; k < o.requestDelay; k++) q.push(o.base);
            coming.push(c); asked.push(q);
            out.requests.push([]); out.stock.push([]); out.owed.push([]);
        }
        var source = [];
        for (k = 0; k < o.requestDelay; k++) source.push(o.base);
        function sum(a) { var s = 0; for (var j = 0; j < a.length; j++) s += a[j]; return s; }
        for (t = 0; t < o.weeks; t++) {
            for (i = 0; i < n; i++) stock[i] += coming[i].shift();
            for (i = 0; i < n; i++) {
                var incoming = i === 0 ? demand[t] : asked[i].shift();
                var need = owed[i] + incoming, sent = Math.min(stock[i], need);
                stock[i] -= sent; owed[i] = need - sent;
                if (i > 0) coming[i - 1].push(sent);
                fc[i] += o.theta * ((o.shared ? demand[t] : incoming) - fc[i]);
            }
            coming[n - 1].push(source.shift());   /* beyond the last link, supply always arrives, late */
            var placed = [];
            for (i = 0; i < n; i++) {
                var pipeline = sum(coming[i]) + (i < n - 1 ? sum(asked[i + 1]) + owed[i + 1] : sum(source));
                var held = stock[i] - owed[i];
                var req = fc[i] + o.alpha * ((want - held) + o.beta * (fc[i] * lead - pipeline));
                req = Math.max(0, Math.round(req));
                placed.push(req);
                out.requests[i].push(req); out.stock[i].push(stock[i]); out.owed[i].push(owed[i]);
            }
            for (i = 0; i < n; i++) { if (i < n - 1) asked[i + 1].push(placed[i]); else source.push(placed[i]); }
        }
        return out;
    }
    function beerSummary(run) {
        var last = run.requests[3];
        return {
            demandPeak: Math.max.apply(null, run.demand),
            peaks: run.requests.map(function (a) { return Math.max.apply(null, a); }),
            backPeak: Math.max.apply(null, last),
            zeroWeeks: last.filter(function (x) { return x === 0; }).length,
            lowAfterSurge: Math.min.apply(null, last.slice(BEER.surgeWeek + 2)),
            corridorPeak: Math.max.apply(null, run.owed[0])
        };
    }

    /* ======================================================================
       Shared helpers
       ====================================================================== */
    function chartWidth(fig) {
        var w = (fig.clientWidth || 672) - 32;
        return Math.max(300, Math.min(640, Math.round(w)));
    }
    function hours(h) {
        if (!isFinite(h)) return 'never ends';
        if (h < 1) return Math.round(h * 60) + ' min';
        if (h < 100) return String(Math.round(h * 10) / 10) + ' h';
        return (Math.round(h / 24 * 10) / 10) + ' days';
    }
    function pct(v, d) { return (Math.round(v * 100 * Math.pow(10, d || 0)) / Math.pow(10, d || 0)) + '%'; }
    function oneIn(b) {
        if (b <= 0) return 'never';
        var r = 1 / b;
        if (r < 15) return 'about 1 in ' + Math.round(r);
        if (r < 100) return 'about 1 in ' + Math.round(r / 5) * 5;
        if (r < 1000) return 'about 1 in ' + Math.round(r / 50) * 50;
        if (r < 10000) return 'about 1 in ' + (Math.round(r / 100) * 100).toLocaleString('en-GB');
        return 'fewer than 1 in 10,000';
    }
    function control(id, labelText, input) {
        return K.el('div', { class: 'control' }, [K.el('label', { for: id }, [K.el('span', { text: labelText })]), input]);
    }
    function select(id, options, value) {
        var s = K.el('select', { id: id });
        options.forEach(function (o) {
            var opt = K.el('option', { value: o[0], text: o[1] });
            if (String(o[0]) === String(value)) opt.selected = true;
            s.appendChild(opt);
        });
        return s;
    }
    function toggle(textFor, pressed, onChange) {
        var b = K.button(textFor(pressed), function () {
            pressed = !pressed;
            b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
            b.textContent = textFor(pressed);
            onChange(pressed);
        }, true);
        b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
        return b;
    }

    /* ======================================================================
       1. Busier means slower (fig-9-2)
       ====================================================================== */
    K.register('ch9-busier-slower', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var W = chartWidth(fig), H = W < 520 ? 300 : 330;
        var rho = 0.8, step = 0, predicted = null;
        var say = kit.live();

        /* --- guided steps --- */
        var stepLabel = kit.el('p', { class: 'explorable-note' });
        var stepText = kit.el('p');
        var predictRow = kit.el('div', { class: 'button-row' });
        [['About 11½ hours', 11.5], ['About 14 hours', 14], ['About 19 hours', 19]].forEach(function (o) {
            predictRow.appendChild(kit.button(o[0], function () { predicted = o; showStep(2, true); }, true));
        });
        var backBtn = kit.button('Back', function () { showStep(Math.max(0, step - 1)); }, true);
        var nextBtn = kit.button('Next step', function () { showStep(Math.min(3, step + 1)); });
        var skipBtn = kit.button('Skip to the sandbox', function () { showStep(3); }, true);
        var nav = kit.el('div', { class: 'button-row' }, [backBtn, nextBtn, skipBtn]);

        /* --- the chart: the model's curve and the misconception's ghost --- */
        var p = kit.plot({
            width: W, height: H, margin: { top: 18, right: 16, bottom: 46, left: 54 },
            x: [0, 1], y: [0, 50], xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], yTicks: [0, 10, 20, 30, 40, 50],
            xFmt: function (v) { return Math.round(v * 100) + '%'; }, yFmt: function (v) { return v + ' h'; },
            xLabel: 'How busy the sign-off desk is (utilisation)', yLabel: 'Wait before sign-off starts',
            title: 'Average wait before sign-off starts, against how busy the desk is, with the straight-line guess drawn as a dashed ghost'
        });
        var g = p.g, i, pts = [];
        var ghost = [];
        for (i = 0; i <= 100; i++) ghost.push([p.x(i / 100), p.y(waitGuess(i / 100, 1))]);
        kit.svg('path', { d: kit.line(ghost), class: 'f-none s-muted sw-2 dash' }, g);
        for (i = 0; i <= 490; i++) { var r = i / 500; pts.push([p.x(r), p.y(Math.min(50, waitMM1(r, 1)))]); }
        kit.svg('path', { d: kit.line(pts), class: 'f-none s-info sw-3' }, g);
        kit.svg('text', { x: p.x(0.3), y: p.y(waitGuess(0.3, 1)) - 10, 'text-anchor': 'middle', class: 't-fg', text: 'the straight-line guess' }, g);
        kit.svg('text', { x: p.x(0.955) - 6, y: p.y(34), 'text-anchor': 'end', class: 't-fg', text: 'the model: ρ ÷ (1 − ρ)' }, g);
        var mark = kit.svg('g', null, g);

        function drawMark() {
            kit.clear(mark);
            var w = waitMM1(rho, 1), gs = waitGuess(rho, 1), x = p.x(rho);
            var off = w > 50, yw = p.y(Math.min(50, w)), yg = p.y(gs);
            kit.svg('line', { x1: x, x2: x, y1: p.h, y2: yw, class: 's-line sw-1 dash' }, mark);
            kit.svg('line', { x1: x, x2: x, y1: yg, y2: yw, class: 's-bad sw-2' }, mark);
            kit.svg('circle', { cx: x, cy: yg, r: 5, class: 'f-muted s-bg sw-2' }, mark);
            kit.svg('circle', { cx: x, cy: yw, r: 6.5, class: 'f-info s-bg sw-2' }, mark);
            var left = rho > 0.62, dx = left ? -10 : 10, anchor = left ? 'end' : 'start';
            kit.svg('text', { x: x + dx, y: off ? 14 : Math.max(14, yw - 10), 'text-anchor': anchor, class: 't-strong', text: hours(w) + (off ? ' (off the chart)' : '') }, mark);
            /* On a phone the plot is short, so the guess's value is left to the readout below the chart. */
            if (W >= 520) kit.svg('text', { x: x + dx, y: Math.min(p.h - 4, yg + 18), 'text-anchor': anchor, class: 't-fg', text: 'guess ' + hours(gs) }, mark);
        }

        /* --- the knob and the readouts --- */
        var util = kit.slider({
            id: 'ch9-util', label: 'How busy the sign-off desk is', min: 50, max: 99, step: 1, value: 80,
            format: function (v) { return v + '%'; },
            hint: 'One sign-off takes an hour on average; drafts arrive at random.',
            onInput: function (v) { if (step !== 3) showStep(3, false, true); setRho(v / 100); }
        });
        var rWait = kit.readout('Wait before sign-off starts');
        var rGuess = kit.readout('The straight-line guess');
        var rQueue = kit.readout('Drafts waiting, on average');
        var rSpare = kit.readout('Spare time');
        var readouts = kit.el('div', { class: 'readouts' }, [rWait.node, rGuess.node, rQueue.node, rSpare.node]);

        function setRho(v, quiet) {
            rho = v;
            util.set(Math.round(v * 100));
            var w = waitMM1(rho, 1);
            rWait.set(hours(w), rho >= 0.9 ? 'alert' : '');
            rGuess.set(hours(waitGuess(rho, 1)));
            rQueue.set(String(Math.round(queueMM1(rho) * 10) / 10));
            rSpare.set(pct(1 - rho));
            drawMark();
            sim.rate();
            if (!quiet) say.textContent = 'At ' + pct(rho) + ' busy, a draft waits about ' + hours(w) + ' before sign-off starts. The straight-line guess says ' + hours(waitGuess(rho, 1)) + '.';
        }

        var STEPS = [
            { label: 'Step 1 of 3 · 80% busy', rho: 0.8, text: 'The desk is busy four hours in five. A draft waits about 4 hours before anyone starts it. The dashed line is the usual guess: waiting grows in step with how busy the desk is. At 80% the guess and the model agree.' },
            { label: 'Step 2 of 3 · 90% busy', rho: 0.9, text: 'Ten more points of busy, the kind a few more agent drafts a day would add. The guess says 4.5 hours. The model says 9: the wait more than doubled. Spare time went from 20% to 10%. It halved.' },
            { label: 'Step 3 of 3 · your prediction', rho: 0.9, text: 'Spare time halves again, from 10% to 5%. Before you look: at 95% busy, how long will a draft wait before sign-off starts?' },
            { label: 'Sandbox', rho: null, text: 'Drag the slider anywhere from 50% to 99%. Try 92%, the number Helen asked about, then 98%. Watch the gap between the dot and the dashed guess.' }
        ];
        function showStep(s, answered, fromSlider) {
            step = s;
            var st = STEPS[s], done = !!(answered || predicted);
            stepLabel.textContent = st.label;
            predictRow.hidden = !(s === 2 && !done);
            backBtn.disabled = s === 0;
            nextBtn.disabled = s === 3 || (s === 2 && !done);
            skipBtn.hidden = s === 3;
            if (s === 2 && done) {
                stepText.textContent = 'You said ' + predicted[0].toLowerCase() + '. The model says 19 hours. Spare time halved and the wait roughly doubled again: 4, then 9, then 19. Halve the slack, double the wait. Press Next for the sandbox.';
                setRho(0.95);
                return;
            }
            stepText.textContent = st.text;
            if (st.rho !== null && !fromSlider) setRho(st.rho);
            if (s === 2) say.textContent = st.text;
        }

        /* --- the queue: patients waiting for sign-off (a seeded M/M/1 simulation) --- */
        var QH = 112;
        var qsvg = kit.svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + QH, role: 'img', 'aria-label': 'Animated queue of drafts waiting at the sign-off desk' });
        var qg = kit.svg('g', null, qsvg);
        var rNow = kit.readout('Waiting now');
        var rAvg = kit.readout('Simulated average wait at this level');
        var rClock = kit.readout('Simulated time');
        var simReadouts = kit.el('div', { class: 'readouts' }, [rNow.node, rAvg.node, rClock.node]);
        var sim = (function () {
            var seed = 7, rnd, t, nextArr, queue, busyUntil, started, totalWait, summary = '', simRho = rho;
            function reset() {
                simRho = rho; rnd = kit.rng(seed); t = 0; queue = []; busyUntil = -1; started = 0; totalWait = 0;
                nextArr = rnd.exp(rho);
            }
            function advance(to) {
                for (var guard = 0; guard < 100000; guard++) {
                    var nextDone = busyUntil >= 0 ? busyUntil : Infinity;
                    var ev = Math.min(nextArr, nextDone);
                    if (ev > to) break;
                    t = ev;
                    if (ev === nextArr) {
                        if (busyUntil < 0) { busyUntil = t + rnd.exp(1); started++; }
                        else queue.push(t);
                        nextArr = t + rnd.exp(rho);
                    } else {
                        if (queue.length) { var a = queue.shift(); totalWait += t - a; started++; busyUntil = t + rnd.exp(1); }
                        else busyUntil = -1;
                    }
                }
                t = to;
            }
            function draw() {
                kit.clear(qg);
                var deskX = W - 96;
                kit.svg('rect', { x: deskX, y: 30, width: 84, height: 56, rx: 8, class: 'f-card s-line sw-1' }, qg);
                kit.svg('text', { x: deskX + 42, y: 22, 'text-anchor': 'middle', class: 't-fg', text: 'Sign-off desk' }, qg);
                if (busyUntil >= 0) kit.svg('circle', { cx: deskX + 42, cy: 58, r: 9, class: 'f-info' }, qg);
                var space = Math.floor((deskX - 40) / 17), shown = Math.min(queue.length, space);
                for (var k = 0; k < shown; k++) {
                    kit.svg('circle', { cx: deskX - 16 - k * 17, cy: 58, r: 6.5, class: 'f-brand' }, qg);
                }
                if (queue.length > space) kit.svg('text', { x: 6, y: 62, class: 't-strong', text: '+' + (queue.length - space) }, qg);
                kit.svg('text', { x: 6, y: 104, class: 't-small', text: busyUntil >= 0 ? 'Purple: drafts waiting. Blue: being signed off.' : 'Purple: drafts waiting. The desk is free.' }, qg);
                rNow.set(String(queue.length), queue.length >= 10 ? 'alert' : '');
                rAvg.set(started ? hours(totalWait / started) : '–');
                summary = queue.length + ' drafts waiting now; simulated average wait at this busy level ' + (started ? hours(totalWait / started) : 'not yet measured') + '.';
                var day = Math.floor(t / 24) + 1, hr = Math.floor(t % 24);
                rClock.set('Day ' + day + ', ' + (hr < 10 ? '0' : '') + hr + ':00');
            }
            reset(); advance(48);
            return {
                reset: function () { reset(); advance(48); draw(); },
                again: function () { seed += 1; reset(); advance(48); draw(); },
                run: function (h) { advance(t + h); draw(); },
                rate: function () {
                    if (!rnd || rho === simRho) return;
                    simRho = rho; nextArr = t + rnd.exp(rho); started = 0; totalWait = 0; draw();
                },
                draw: draw,
                summary: function () { return summary; }
            };
        })();
        var playing = false;
        var anim = kit.loop(fig, function (dt) { sim.run(dt * 1.6); return playing; });
        var playBtn = kit.button('Play', function () {
            playing = !playing;
            playBtn.textContent = playing ? 'Pause' : 'Play';
            if (playing) anim.start(); else anim.stop();
        });
        var dayBtn = kit.button('Skip ahead a day', function () { sim.run(24); say.textContent = 'Skipped a day. ' + sim.summary(); }, true);
        var weekBtn = kit.button('Skip ahead a month', function () { sim.run(720); say.textContent = 'Skipped a month. ' + sim.summary(); }, true);
        var againBtn = kit.button('Run again', function () { sim.again(); say.textContent = 'A new run with different random arrivals, two simulated days in.'; }, true);
        var simRow = kit.el('div', { class: 'button-row' }, [playBtn, dayBtn, weekBtn, againBtn]);
        if (kit.reducedMotion) playBtn.textContent = 'Play (moving)';

        kit.append(live, [
            stepLabel, stepText, predictRow, nav,
            p.svg,
            kit.el('div', { class: 'controls' }, [util.node]),
            readouts,
            kit.el('p', { class: 'explorable-note', text: 'The same desk, one draft at a time, at the busy level above. After you move the slider the queue takes time to build, and near 100% the simulated average wanders a long way before it settles towards the model.' }),
            qsvg, simReadouts, simRow, say
        ]);
        showStep(0);
        sim.draw();
    });
    K.registry['ch9-busier-slower'].model = { wait: waitMM1, guess: waitGuess, queue: queueMM1 };

    /* ======================================================================
       2. The Beer Game, as the hospital's chain (fig-9-3)
       ====================================================================== */
    var CHAIN = {
        hospital: {
            links: ['Emergency department', 'Ward 7', 'Sign-off desk', 'Care homes'],
            verbs: ['asks for up to', 'asks for up to', 'asks for up to', 'ask for up to'],
            unit: 'places', last: 'Care homes: most new rooms asked for in a week', zero: 'Weeks the care homes asked for no new rooms',
            waiting: 'Most patients waiting for a bed'
        },
        beer: {
            links: ['Retailer', 'Wholesaler', 'Distributor', 'Factory'],
            verbs: ['orders up to', 'orders up to', 'orders up to', 'brews up to'],
            unit: 'cases', last: 'Factory: most brewed in a week', zero: 'Weeks the factory brewed nothing',
            waiting: 'Most customer orders unfilled'
        }
    };
    K.register('ch9-beer-game', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var W = chartWidth(fig);
        var st = { shared: false, beta: BEER.beta, seed: BEER.seed, names: 'hospital' };
        var say = kit.live();

        var boardBtn = toggle(function (on) { return on ? 'Shared board: on' : 'Shared board: off'; }, false, function (on) { st.shared = on; update(true); });
        var supply = kit.slider({
            id: 'ch9-supply', label: 'How much each link counts what it has already asked for', min: 0, max: 100, step: 10, value: BEER.beta * 100,
            format: function (v) { return v + '%'; },
            hint: '30% is a cautious human. 100% counts every place already on its way.',
            onInput: function (v) { st.beta = v / 100; update(true); }
        });
        var names = select('ch9-names', [['hospital', 'Port Hallam’s chain'], ['beer', 'The original Beer Game']], 'hospital');
        names.addEventListener('change', function () { st.names = names.value; update(true); });
        var againBtn = kit.button('Run again', function () { st.seed += 1; update(true); }, true);
        var resetBtn = kit.button('Reset', function () {
            st.shared = false; st.beta = BEER.beta; st.seed = BEER.seed;
            boardBtn.setAttribute('aria-pressed', 'false'); boardBtn.textContent = 'Shared board: off';
            supply.set(BEER.beta * 100); update(true);
        }, true);

        var rFront = kit.readout('Front door, busiest week');
        var rLast = kit.readout('');
        var rZero = kit.readout('');
        var rCorr = kit.readout('');
        var readouts = kit.el('div', { class: 'readouts' }, [rFront.node, rLast.node, rZero.node, rCorr.node]);

        var PH = 84, GAP = 34, TOP = 6, H = TOP + 4 * (PH + GAP) + 28, LEFT = 40, RIGHT = 10;
        var svg = kit.svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Four small charts, one per link in the chain, each showing the requests that link sends back, week by week, against front-door demand' });
        var x = kit.scale(0, BEER.weeks - 1, LEFT, W - RIGHT);

        function update(announce) {
            var run = beerGame({ shared: st.shared, beta: st.beta, seed: st.seed });
            var s = beerSummary(run), c = CHAIN[st.names];
            var top = Math.max(60, Math.ceil(Math.max(s.demandPeak, Math.max.apply(null, s.peaks)) / 20) * 20);
            kit.clear(svg);
            for (var i = 0; i < 4; i++) {
                var y0 = TOP + i * (PH + GAP) + GAP - 8;
                var y = kit.scale(0, top, y0 + PH, y0);
                kit.svg('text', { x: LEFT, y: y0 - 10, class: 't-strong', text: c.links[i] }, svg);
                kit.svg('text', { x: W - RIGHT, y: y0 - 10, 'text-anchor': 'end', class: 't-fg', text: c.verbs[i] + ' ' + s.peaks[i] }, svg);
                [0, top / 2, top].forEach(function (v) {
                    kit.svg('line', { x1: LEFT, x2: W - RIGHT, y1: y(v), y2: y(v), class: 's-grid sw-1' }, svg);
                    kit.svg('text', { x: LEFT - 6, y: y(v) + 4, 'text-anchor': 'end', class: 't-small', text: String(v) }, svg);
                });
                kit.svg('line', { x1: x(BEER.surgeWeek), x2: x(BEER.surgeWeek), y1: y(0), y2: y(top), class: 's-line sw-1 dash' }, svg);
                kit.svg('path', { d: kit.line(run.demand.map(function (v, t) { return [x(t), y(v)]; })), class: 'f-none s-muted sw-2' }, svg);
                kit.svg('path', { d: kit.line(run.requests[i].map(function (v, t) { return [x(t), y(v)]; })), class: 'f-none s-info sw-2' }, svg);
            }
            var yb = TOP + 4 * (PH + GAP) + 6;
            [0, 10, 20, 30, 39].forEach(function (t) { kit.svg('text', { x: x(t), y: yb + 12, 'text-anchor': 'middle', class: 't-small', text: t === 0 ? 'week 0' : String(t) }, svg); });
            kit.svg('text', { x: x(BEER.surgeWeek) + 4, y: TOP + GAP - 8 + 12, class: 't-small', text: 'surge' }, svg);
            rFront.set(s.demandPeak + ' ' + c.unit);
            rLast.node.querySelector('.label').textContent = c.last;
            rLast.set(s.peaks[3] + ' ' + c.unit, s.peaks[3] > 2 * s.demandPeak ? 'alert' : '');
            rZero.node.querySelector('.label').textContent = c.zero;
            rZero.set(String(s.zeroWeeks), s.zeroWeeks > 4 ? 'alert' : '');
            rCorr.node.querySelector('.label').textContent = c.waiting;
            rCorr.set(String(s.corridorPeak));
            if (announce) {
                say.textContent = 'Shared board ' + (st.shared ? 'on' : 'off') + ', counting ' + Math.round(st.beta * 100) + '% of what is already on its way. Front-door demand peaked at ' + s.demandPeak + ' ' + c.unit + ' a week. At the far end, the ' + c.links[3].toLowerCase() + ' went up to ' + s.peaks[3] + ' in a week, ' + (s.zeroWeeks ? 'and to nothing in ' + s.zeroWeeks + ' of the ' + BEER.weeks + ' weeks.' : 'and never fell to nothing.');
            }
        }

        var namesCtl = control('ch9-names', 'Names on the chain', names);
        kit.append(live, [
            kit.el('div', { class: 'button-row' }, [boardBtn, againBtn, resetBtn]),
            kit.el('div', { class: 'controls' }, [supply.node, namesCtl]),
            readouts,
            svg,
            kit.el('p', { class: 'explorable-note', text: 'Grey: front-door demand, the same in every panel. Blue: what that link asks the next link for. The dashed line marks the winter surge, from 12 to 16 a week, plus an everyday wobble of a place or two.' }),
            say
        ]);
        update(false);
    });
    K.registry['ch9-beer-game'].model = { run: beerGame, summary: beerSummary, defaults: BEER };

    /* ======================================================================
       3. The 85% rule (fig-9-4)
       ====================================================================== */
    var SIZES = [10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450, 500];
    K.register('ch9-bed-occupancy', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var W = chartWidth(fig), H = W < 520 ? 290 : 310, H2 = 200;
        var st = { n: 28, share: 0.05 };
        var say = kit.live();
        var LOG10 = function (v) { return Math.log(v) / Math.LN10; };

        var beds = kit.slider({
            id: 'ch9-beds', label: 'Beds in the pool', min: 0, max: SIZES.length - 1, step: 1, value: SIZES.indexOf(28),
            format: function (v) { return SIZES[v] + ' beds'; },
            onInput: function (v) { st.n = SIZES[v]; update(true); }
        });
        var share = select('ch9-share', [['0.01', '1 in 100 (1%)'], ['0.02', '1 in 50 (2%)'], ['0.05', '1 in 20 (5%)'], ['0.1', '1 in 10 (10%)']], '0.05');
        share.addEventListener('change', function () { st.share = +share.value; drawCurve(); update(true); });
        var presets = kit.el('div', { class: 'button-row' }, [[10, 'A 10-bed unit'], [28, 'Ward 7 (28)'], [200, 'Bagust’s pool (200)'], [300, 'Port Hallam (300)']].map(function (o) {
            return kit.button(o[1], function () { st.n = o[0]; beds.set(SIZES.indexOf(o[0])); update(true); }, true);
        }));

        var rSafe = kit.readout('Safe average occupancy');
        var rAt85 = kit.readout('Turned away at 85%');
        var rFree = kit.readout('Empty beds at the safe level');
        var readouts = kit.el('div', { class: 'readouts' }, [rSafe.node, rAt85.node, rFree.node]);

        /* chart 1: safe occupancy against pool size, with the single rule as a ghost */
        var p = kit.plot({
            width: W, height: H, margin: { top: 18, right: 16, bottom: 46, left: 54 },
            x: [1, LOG10(500)], y: [0.4, 1], xTicks: [1, LOG10(20), LOG10(50), 2, LOG10(200), LOG10(500)], yTicks: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
            xFmt: function (v) { return String(Math.round(Math.pow(10, v))); }, yFmt: function (v) { return Math.round(v * 100) + '%'; },
            xLabel: 'Beds in the pool (log scale)', yLabel: 'Safe average occupancy',
            title: 'The highest average occupancy that keeps the chance of finding no bed at the chosen level, against the number of beds, with the single 85% rule drawn as a dashed ghost'
        });
        kit.svg('line', { x1: 0, x2: p.w, y1: p.y(0.85), y2: p.y(0.85), class: 's-muted sw-2 dash' }, p.g);
        /* Below the dashed line at the right, where the curve has already risen above it, so the two never cross. */
        kit.svg('text', { x: p.w - 4, y: p.y(0.85) + 16, 'text-anchor': 'end', class: 't-fg', text: W < 520 ? 'the single 85% rule' : 'the single rule: 85% for every size' }, p.g);
        var curve = kit.svg('g', null, p.g), mark = kit.svg('g', null, p.g);
        function drawCurve() {
            kit.clear(curve);
            var pts = [];
            for (var n = 10; n <= 500; n += (n < 60 ? 1 : n < 200 ? 5 : 10)) pts.push([p.x(LOG10(n)), p.y(safeOccupancy(n, st.share))]);
            kit.svg('path', { d: kit.line(pts), class: 'f-none s-info sw-3' }, curve);
            var cross = bedsForOccupancy(0.85, st.share);
            if (cross <= 500) {
                kit.svg('line', { x1: p.x(LOG10(cross)), x2: p.x(LOG10(cross)), y1: p.y(0.85), y2: p.h, class: 's-line sw-1 dash' }, curve);
                kit.svg('text', { x: p.x(LOG10(cross)) + 6, y: p.h - 8, class: 't-small', text: '← below ' + cross + ' beds, 85% is too full' }, curve);
            }
        }
        /* chart 2: one ward, at the letter's 85% average, how many beds are full at a random moment */
        var d2 = kit.svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + H2, role: 'img', 'aria-label': 'How often each number of beds is full when the ward averages 85% occupancy, with the all-full bar highlighted' });
        var g2 = kit.svg('g', null, d2);

        function update(announce) {
            var n = st.n, safe = safeOccupancy(n, st.share), b85 = shareAtOccupancy(n, 0.85);
            kit.clear(mark);
            var mx = p.x(LOG10(n)), my = p.y(safe);
            kit.svg('line', { x1: mx, x2: mx, y1: p.h, y2: my, class: 's-line sw-1 dash' }, mark);
            kit.svg('circle', { cx: mx, cy: my, r: 6.5, class: 'f-info s-bg sw-2' }, mark);
            var left = mx > p.w * 0.6;
            kit.svg('text', { x: mx + (left ? -10 : 10), y: left ? my - 12 : my + 22, 'text-anchor': left ? 'end' : 'start', class: 't-strong', text: n + ' beds: ' + pct(safe, 1) }, mark);
            rSafe.set(pct(safe, 1), safe < 0.85 ? 'alert' : 'good');
            rAt85.set(pct(b85, b85 < 0.001 ? 3 : b85 < 0.01 ? 2 : 1) + ', ' + oneIn(b85), b85 > st.share ? 'alert' : 'good');
            rFree.set(String(Math.round(n * (1 - safe) * 10) / 10));

            /* distribution at 85% */
            kit.clear(g2);
            var a = loadForOccupancy(n, 0.85), dist = bedDistribution(n, a);
            var sd = Math.sqrt(a), lo = Math.max(0, Math.floor(0.85 * n - 4.5 * sd));
            var top = Math.max.apply(null, dist.slice(lo));
            var L = 54, R = 16, T = 14, B = 40, w = W - L - R, h = H2 - T - B;
            var xs = kit.scale(lo - 0.5, n + 0.5, L, L + w), ys = kit.scale(0, top * 1.15, T + h, T);
            kit.svg('line', { x1: L, x2: L + w, y1: T + h, y2: T + h, class: 's-line sw-1' }, g2);
            var bw = Math.max(1, (w / (n - lo + 1)) - (n - lo < 60 ? 2 : 0));
            for (var k = lo; k <= n; k++) {
                var hgt = T + h - ys(dist[k]);
                if (hgt < 0.3) continue;
                kit.svg('rect', { x: xs(k) - bw / 2, y: ys(dist[k]), width: bw, height: hgt, class: k === n ? 'f-bad' : 'f-brand' }, g2);
            }
            [lo, Math.round((lo + n) / 2), n].forEach(function (v) { kit.svg('text', { x: xs(v), y: T + h + 16, 'text-anchor': 'middle', class: 't-small', text: String(v) }, g2); });
            kit.svg('text', { x: L + w / 2, y: T + h + 34, 'text-anchor': 'middle', class: 't-fg', text: 'Beds full at a random moment, averaging 85%' }, g2);
            kit.svg('text', { x: xs(n) - 6, y: dist[n] < top * 0.25 ? T + 4 : Math.max(T + 10, ys(dist[n]) - 8), 'text-anchor': 'end', class: 't-strong', text: 'all ' + n + ' full: ' + pct(dist[n], dist[n] < 0.001 ? 3 : dist[n] < 0.01 ? 2 : 1) + ' of the time' }, g2);

            if (announce) say.textContent = n + ' beds. At an average of 85% full, an arriving patient finds every bed taken ' + pct(b85, b85 < 0.001 ? 3 : b85 < 0.01 ? 2 : 1) + ' of the time, ' + oneIn(b85) + '. To keep that to ' + share.options[share.selectedIndex].text.split(' (')[0] + ', the pool can average at most ' + pct(safe, 1) + ' full.';
        }

        kit.append(live, [
            kit.el('div', { class: 'controls' }, [beds.node, control('ch9-share', 'Acceptable share who find no bed', share)]),
            presets,
            readouts,
            p.svg,
            kit.el('p', { class: 'explorable-note', text: 'One pool, close up: when it averages the letter’s 85%, this is how often each number of beds is full. The red bar is every bed taken: the next patient has nowhere to go.' }),
            d2,
            say
        ]);
        drawCurve();
        update(false);
    });
    K.registry['ch9-bed-occupancy'].model = { erlangB: erlangB, safeOccupancy: safeOccupancy, shareAtOccupancy: shareAtOccupancy, bedsForOccupancy: bedsForOccupancy };
})();
