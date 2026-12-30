/* ch6.js: Chapter 6, "Who lives where". One explorable, ch6-continuum ("From slide to explorable"):
   the same sign-off queue shown at five stops, from a slide with one number to a full explorable.
   Model: one server, random arrivals, sign-offs averaging one hour (M/M/1), as in the book bible §3.
   Classic IIFE; registers with BookKit; book.js runs it. No globals. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* MODEL START (the static figures in the chapter are computed from this block) */
    var MODEL = {
        /* Average wait before sign-off starts, in hours, at utilisation r (one-hour sign-offs). */
        wq: function (r) { return r / (1 - r); },
        /* Average number waiting (not counting the one being signed). */
        lq: function (r) { return r * r / (1 - r); },
        /* The five weeks of Priya's chart: the desk's load rising from 80% to 90% busy as the agents came on. */
        weeks: [0.80, 0.83, 0.86, 0.88, 0.90],
        /* n discharges at load r: arrivals at random (rate r per hour), exponential one-hour sign-offs,
           first come, first served. Returns the average wait, the arrival rate, and the number waiting
           counted at `glances` random moments (a nurse glancing at the board). */
        simulate: function (rng, r, n, glances) {
            var t = 0, free = 0, sumW = 0, i, k;
            var arr = new Float64Array(n), start = new Float64Array(n);
            for (i = 0; i < n; i++) {
                t += rng.exp(r);
                var s = rng.exp(1);
                var st = t > free ? t : free;
                sumW += st - t;
                arr[i] = t; start[i] = st;
                free = st + s;
            }
            var T = arr[n - 1], counted = 0;
            for (k = 0; k < glances; k++) {
                var u = rng() * T;
                counted += MODEL.upto(arr, u) - MODEL.upto(start, u);
            }
            return { wait: sumW / n, rate: n / T, counted: counted / glances };
        },
        /* How many entries of a sorted array are <= v (binary search). */
        upto: function (a, v) {
            var lo = 0, hi = a.length;
            while (lo < hi) { var m = (lo + hi) >> 1; if (a[m] <= v) lo = m + 1; else hi = m; }
            return lo;
        }
    };
    /* MODEL END */

    var N_SIM = 100000, GLANCES = 2000, SEED = 7;

    /* What the reader can do at each stop, and who could build it in an afternoon. */
    var STOPS = [
        { name: 'A slide', shows: 'One slide, one number: the average wait in week 1.',
          can: [['No', 'alert'], ['No', 'alert'], ['No', 'alert']],
          doNow: 'Read one number. You can’t ask what if, see where it came from, or tell where it stops being true.',
          who: 'Anyone with a phone and an AI, in five minutes.' },
        { name: 'A chart', shows: 'A chart of fixed numbers: five weeks of average waits.',
          can: [['No', 'alert'], ['Partly', ''], ['No', 'alert']],
          doNow: 'See a trend and check it against the spreadsheet. You still can’t ask what happens next, or why it is rising.',
          who: 'A journeyman with an agent, straight from the spreadsheet: Priya’s agent drew forty slides like this in four minutes.' },
        { name: 'Scenarios', shows: 'The same chart with three scenario buttons.',
          can: [['Three', ''], ['Partly', ''], ['No', 'alert']],
          doNow: 'Ask three what-ifs: the three the author chose. The fourth question (what about 93%?) has no button.',
          who: 'A journeyman with an agent, in an afternoon, once someone supplies the formula and says where it holds.' },
        { name: 'One knob', shows: 'One knob over the real model: wait = ρ ÷ (1 − ρ) hours.',
          can: [['Yes', 'good'], ['Yes', 'good'], ['Partly', '']],
          doNow: 'Ask any what-if from 50% to 98% busy, check the formula by hand, and see where the curve turns upward. This is where the presentation stops being one.',
          who: 'A journeyman with an agent and an expert’s model, or an expert with AI in an hour.' },
        { name: 'Explorable', shows: 'The knob, a bet first, your guess kept on screen, and a check you can run.',
          can: [['Yes', 'good'], ['Yes', 'good'], ['Yes', 'good']],
          doNow: 'Commit to a guess before you see the curve, push the knob, check the model against a simulation with Little’s law, and read where the model stops.',
          who: 'An expert with AI, in an afternoon: Arthur and Hora. The expert picks the bet, the check and the edge; the AI does the typing.' }
    ];

    function hrs(h) { return (h < 10 ? (Math.round(h * 10) / 10).toLocaleString('en-GB') : Math.round(h).toLocaleString('en-GB')) + ' h'; }
    function pct(r) { return Math.round(r * 100) + '%'; }

    K.register('ch6-continuum', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var state = { stop: 1, scenario: 0.9, knob: 0.9, guess: 8, locked: false, skipped: false, seed: SEED };

        var say = kit.live();
        say.classList.add('visually-hidden'); /* announced to screen readers; the same facts are visible on screen */
        var stopCtl = kit.slider({
            id: 'ch6-stop', label: 'Stop', min: 1, max: 5, step: 1, value: 1,
            format: function (v) { return v + ' of 5 · ' + STOPS[v - 1].name; },
            hint: 'Slide right, from a presentation towards an explorable. Same queue at every stop.',
            onInput: function (v) { state.stop = v; render(); announceStop(); }
        });
        var shows = kit.el('p', { class: 'explorable-note' });
        var stage = kit.el('div', { class: 'explorable-live' }); /* nested grid for spacing only */
        var rAsk = kit.readout('Ask what if'), rCheck = kit.readout('Check the claim'), rEdge = kit.readout('Find the edge');
        var doNow = kit.el('p', { class: 'explorable-note' });
        var who = kit.el('p', { class: 'explorable-note' });

        kit.append(live, [
            kit.el('div', { class: 'controls' }, [stopCtl.node]),
            shows, stage,
            kit.el('div', { class: 'readouts' }, [rAsk.node, rCheck.node, rEdge.node]),
            doNow, who, say
        ]);

        function announceStop() {
            var s = STOPS[state.stop - 1];
            say.textContent = 'Stop ' + state.stop + ' of 5, ' + s.name + '. Ask what if: ' + s.can[0][0] +
                '. Check the claim: ' + s.can[1][0] + '. Find the edge: ' + s.can[2][0] + '. ' + s.doNow;
        }

        /* ---------- drawing helpers ---------- */
        /* Narrow figures get a narrower viewBox, so chart text stays legible on phones. */
        function size() { return (fig.clientWidth || 640) < 560 ? { w: 380, h: 280 } : { w: 640, h: 300 }; }
        function curvePlot(o) {
            var d = size();
            var p = kit.plot({
                width: d.w, height: d.h, x: [0.5, 1], y: [0, o.ymax || 50],
                xTicks: [0.5, 0.6, 0.7, 0.8, 0.9, 1], xFmt: pct,
                yTicks: o.yTicks || [0, 10, 20, 30, 40, 50], yFmt: function (v) { return v + ' h'; },
                xLabel: 'How busy the sign-off desk is', yLabel: 'Average wait',
                title: o.title
            });
            p.svg.setAttribute('class', 'plot fig-svg');
            return p;
        }
        function drawCurve(p) {
            var pts = [];
            for (var r = 0.5; r <= 0.9801; r += 0.0025) pts.push([p.x(r), p.y(Math.min(MODEL.wq(r), 50))]);
            kit.svg('path', { d: kit.line(pts), class: 'f-none s-accent sw-3' }, p.g);
        }
        function drawMarker(p, r) {
            var w = MODEL.wq(r);
            kit.svg('line', { x1: p.x(r), x2: p.x(r), y1: p.h, y2: p.y(w), class: 's-muted sw-1 dash' }, p.g);
            kit.svg('circle', { cx: p.x(r), cy: p.y(w), r: 7, class: 'f-accent s-bg sw-2' }, p.g);
            var right = r < 0.9;
            kit.svg('text', { x: p.x(r) + (right ? 12 : -12), y: p.y(w) - 10, 'text-anchor': right ? 'start' : 'end', class: 't-strong', text: pct(r) + ' busy: ' + hrs(w) }, p.g);
        }
        function drawGhost(p) {
            var g = Math.max(0, Math.min(50, state.guess));
            var pts = [[p.x(0.5), p.y(1)], [p.x(0.8), p.y(4)], [p.x(0.95), p.y(g)]];
            kit.svg('path', { d: kit.line(pts), class: 'f-none s-info sw-2 dash' }, p.g);
            kit.svg('circle', { cx: p.x(0.95), cy: p.y(g), r: 5, class: 'f-info' }, p.g);
            kit.svg('text', { x: p.x(0.95) - 16, y: p.y(g) + (g > 40 ? 20 : -12), 'text-anchor': 'end', class: 't-fg', text: (p.w < 400 ? 'guess: ' + g + ' h' : 'your guess: ' + g + ' h at 95%') }, p.g);
        }
        function readoutsFor(r) {
            var a = kit.readout('Average wait'), b = kit.readout('Waiting, on average');
            a.set(hrs(MODEL.wq(r)), r >= 0.95 ? 'alert' : '');
            b.set((Math.round(MODEL.lq(r) * 10) / 10).toLocaleString('en-GB') + ' people', '');
            return kit.el('div', { class: 'readouts' }, [a.node, b.node]);
        }

        /* ---------- the five stops ---------- */
        function stopSlide() {
            var d = size(), W = d.w, H = d.h, cx = W / 2, cy = H * 0.56, k = W < 500 ? 1.45 : 2.2;
            var s = kit.svg('svg', { class: 'fig-svg', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'A slide titled Discharge sign-off, with one number: average wait 4 hours.' });
            kit.svg('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 10, class: 'f-bg s-line sw-1' }, s);
            kit.svg('rect', { x: 6, y: 6, width: W - 12, height: 8, class: 'f-brand' }, s);
            kit.svg('text', { x: 28, y: 50, class: 't-strong', text: 'Patient flow: discharge sign-off' }, s);
            kit.svg('text', { x: cx, y: cy, 'text-anchor': 'middle', class: 't-big', transform: 'translate(' + cx + ',' + cy + ') scale(' + k + ') translate(' + (-cx) + ',' + (-cy) + ')', text: 'Average wait: 4 hours' }, s);
            kit.svg('text', { x: 28, y: H - 28, class: 't-small', text: 'Source: sign-off log, week 1' }, s);
            return s;
        }
        function stopChart() {
            var d = size();
            var p = kit.plot({
                width: d.w, height: d.h, x: [0.4, 5.6], y: [0, 10],
                xTicks: [1, 2, 3, 4, 5], xFmt: function (v) { return (d.w < 500 ? 'Wk ' : 'Week ') + v; },
                yTicks: [0, 2, 4, 6, 8, 10], yFmt: function (v) { return v + ' h'; },
                yLabel: 'Average wait', title: 'Average wait before sign-off, weeks 1 to 5: 4.0, 4.9, 6.1, 7.3 and 9.0 hours.'
            });
            p.svg.setAttribute('class', 'plot fig-svg');
            MODEL.weeks.forEach(function (r, i) {
                var w = MODEL.wq(r), x = p.x(i + 1);
                var bw = d.w < 500 ? 40 : 68;
                kit.svg('rect', { x: x - bw / 2, y: p.y(w), width: bw, height: p.h - p.y(w), class: 'f-brand' }, p.g);
                kit.svg('text', { x: x, y: p.y(w) - 8, 'text-anchor': 'middle', class: 't-strong', text: (Math.round(w * 10) / 10).toFixed(1) + ' h' }, p.g);
            });
            return p.svg;
        }
        function stopScenarios() {
            var wrap = kit.el('div', { class: 'explorable-live' });
            var row = kit.el('div', { class: 'button-row', role: 'group', 'aria-label': 'Scenario' });
            var holder = kit.el('div', { class: 'explorable-live' });
            [0.8, 0.9, 0.95].forEach(function (r) {
                var b = kit.button(pct(r) + ' busy', function () { state.scenario = r; draw(); say.textContent = 'Scenario ' + pct(r) + ' busy: average wait ' + hrs(MODEL.wq(r)) + '.'; }, true);
                b.setAttribute('data-r', r);
                row.appendChild(b);
            });
            function draw() {
                Array.prototype.forEach.call(row.children, function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-r') === state.scenario ? 'true' : 'false'); b.classList.toggle('secondary', +b.getAttribute('data-r') !== state.scenario); });
                kit.clear(holder);
                var d = size();
                var p = kit.plot({
                    width: d.w, height: d.h, x: [0.5, 3.5], y: [0, 20],
                    xTicks: [1, 2, 3], xFmt: function (v) { return ['80% busy', '90% busy', '95% busy'][v - 1]; },
                    yTicks: [0, 5, 10, 15, 20], yFmt: function (v) { return v + ' h'; },
                    yLabel: 'Average wait', title: 'Scenario chart: at ' + pct(state.scenario) + ' busy the average wait is ' + hrs(MODEL.wq(state.scenario)) + '.'
                });
                p.svg.setAttribute('class', 'plot fig-svg');
                [0.8, 0.9, 0.95].forEach(function (r, i) {
                    var w = MODEL.wq(r), x = p.x(i + 1), on = r === state.scenario;
                    var bw = d.w < 500 ? 56 : 80;
                    kit.svg('rect', { x: x - bw / 2, y: p.y(w), width: bw, height: p.h - p.y(w), class: on ? 'f-accent' : 'f-none s-line sw-1 dash' }, p.g);
                    if (on) kit.svg('text', { x: x, y: p.y(w) - 8, 'text-anchor': 'middle', class: 't-strong', text: hrs(w) }, p.g);
                });
                holder.appendChild(p.svg);
                holder.appendChild(readoutsFor(state.scenario));
            }
            draw();
            kit.append(wrap, [row, holder]);
            return wrap;
        }
        function knob(onMove) {
            var k = kit.slider({
                id: 'ch6-busy', label: 'How busy the desk is', min: 50, max: 98, step: 1, value: Math.round(state.knob * 100),
                format: function (v) { return v + '%'; },
                onInput: function (v) { state.knob = v / 100; onMove(false); }
            });
            k.input.addEventListener('change', function () { onMove(true); });
            return k;
        }
        function stopKnob() {
            var wrap = kit.el('div', { class: 'explorable-live' }), holder = kit.el('div', { class: 'explorable-live' });
            var k = knob(draw);
            function draw(settled) {
                kit.clear(holder);
                var p = curvePlot({ title: 'Average wait against how busy the desk is; at ' + pct(state.knob) + ' busy, ' + hrs(MODEL.wq(state.knob)) + '.' });
                drawCurve(p); drawMarker(p, state.knob);
                holder.appendChild(p.svg);
                holder.appendChild(readoutsFor(state.knob));
                if (settled) say.textContent = 'At ' + pct(state.knob) + ' busy the average wait before sign-off is ' + hrs(MODEL.wq(state.knob)) + ', with about ' + Math.round(MODEL.lq(state.knob)) + ' people waiting.';
            }
            draw(false);
            kit.append(wrap, [kit.el('div', { class: 'controls' }, [k.node]),
                kit.el('p', { class: 'explorable-note', text: 'The model: average wait = ρ ÷ (1 − ρ) hours, where ρ is the share of time the desk is busy. Check one by hand: at 90%, 0.9 ÷ 0.1 = 9.' }),
                holder]);
            return wrap;
        }
        function stopFull() {
            var wrap = kit.el('div', { class: 'explorable-live' }), holder = kit.el('div', { class: 'explorable-live' });
            function plotNow() {
                kit.clear(holder);
                var p = curvePlot({ title: state.locked ? 'The model’s curve with your guess as a dashed line.' : 'Your guess as a dashed line, before the model is shown. Known point: 80% busy, 4 hours.' });
                if (state.locked) drawCurve(p);
                else {
                    kit.svg('circle', { cx: p.x(0.8), cy: p.y(4), r: 6, class: 'f-fg' }, p.g);
                    kit.svg('text', { x: p.x(0.8) - 10, y: p.y(4) - 10, 'text-anchor': 'end', class: 't-fg', text: 'now: 80%, 4 h' }, p.g);
                }
                if (!state.skipped) drawGhost(p);
                if (state.locked) drawMarker(p, state.knob);
                holder.appendChild(p.svg);
            }
            if (!state.locked) {
                var g = kit.slider({
                    id: 'ch6-guess', label: 'Your guess: the wait at 95% busy', min: 2, max: 40, step: 1, value: state.guess,
                    format: function (v) { return v + ' h'; },
                    onInput: function (v) { state.guess = v; plotNow(); }
                });
                var lock = kit.button('Lock in my guess', function () { state.locked = true; state.knob = 0.95; render(); say.textContent = 'You guessed ' + state.guess + ' hours at 95% busy. The model says ' + hrs(MODEL.wq(0.95)) + '.'; });
                var skip = kit.button('Skip and show me', function () { state.locked = true; state.skipped = true; state.knob = 0.95; render(); say.textContent = 'The model says ' + hrs(MODEL.wq(0.95)) + ' at 95% busy.'; }, true);
                kit.append(wrap, [
                    kit.el('p', { class: 'explorable-note', text: 'Bet first. The desk runs 80% busy now, and the average wait is 4 hours. If it runs 95% busy, how long will the average wait be?' }),
                    kit.el('div', { class: 'controls' }, [g.node]),
                    kit.el('div', { class: 'button-row' }, [lock, skip]),
                    holder
                ]);
                plotNow();
                return wrap;
            }
            var k = knob(function (settled) { plotNow(); if (settled) runCheck(); });
            var verdict = kit.el('p', { class: 'live-text', text: state.skipped ? 'At 95% busy the model says ' + hrs(MODEL.wq(0.95)) + ': the last few points of busy cost far more than the first.' : 'You guessed ' + state.guess + ' hours at 95% busy. The model says ' + hrs(MODEL.wq(0.95)) + (state.guess < 15 ? ': the last few points of busy cost far more than the first.' : '.') });
            var rCount = kit.readout('Counted waiting'), rProd = kit.readout('Arrivals × wait'), rSim = kit.readout('Simulated wait'), rForm = kit.readout('Formula');
            var simNote = kit.el('p', { class: 'explorable-note' });
            function runCheck() {
                var res = MODEL.simulate(kit.rng(state.seed), state.knob, N_SIM, GLANCES);
                rCount.set((Math.round(res.counted * 10) / 10).toLocaleString('en-GB'), '');
                rProd.set((Math.round(res.rate * res.wait * 10) / 10).toLocaleString('en-GB'), '');
                rSim.set(hrs(res.wait), '');
                rForm.set(hrs(MODEL.wq(state.knob)), '');
                simNote.textContent = '100,000 simulated discharges at ' + pct(state.knob) + ' busy (seed ' + state.seed + '). Glancing at the queue at 2,000 random moments counts ' +
                    (Math.round(res.counted * 10) / 10).toLocaleString('en-GB') + ' waiting on average; arrivals per hour times the average wait gives ' +
                    res.rate.toFixed(2) + ' × ' + res.wait.toFixed(1) + ' = ' + (res.rate * res.wait).toFixed(1) + '. Little’s law says the two must match, whatever the model; the gap is the noise of counting.' +
                    (state.knob >= 0.97 ? ' Near 100% busy even 100,000 discharges are too few for the average to settle, which is its own warning.' : '');
                say.textContent = 'Check at ' + pct(state.knob) + ' busy: counted ' + rCount.node.querySelector('.value').textContent + ' waiting; arrivals times wait ' + rProd.node.querySelector('.value').textContent + '.';
            }
            var again = kit.button('Run again', function () { state.seed += 1; runCheck(); }, true);
            kit.append(wrap, [
                verdict,
                kit.el('div', { class: 'controls' }, [k.node]),
                holder,
                kit.el('p', { class: 'explorable-note', text: 'Check it without trusting us: Little’s law. Count the queue at random moments; it should equal arrivals per hour times the average wait.' }),
                kit.el('div', { class: 'readouts' }, [rCount.node, rProd.node, rSim.node, rForm.node]),
                simNote,
                kit.el('div', { class: 'button-row' }, [again]),
                kit.el('p', { class: 'explorable-note', text: 'Where the model stops: one doctor, arrivals at random, sign-off times as variable as their average. Perfectly steady sign-offs would halve every wait; two doctors sharing one queue change the curve’s shape; at night the hour itself changes.' })
            ]);
            plotNow(); runCheck();
            return wrap;
        }

        function render() {
            var s = STOPS[state.stop - 1];
            shows.textContent = 'What you see: ' + s.shows;
            rAsk.set(s.can[0][0], s.can[0][1]); rCheck.set(s.can[1][0], s.can[1][1]); rEdge.set(s.can[2][0], s.can[2][1]);
            doNow.textContent = 'What you can do here: ' + s.doNow;
            who.textContent = 'Who could build it in an afternoon: ' + s.who;
            kit.clear(stage);
            stage.appendChild([stopSlide, stopChart, stopScenarios, stopKnob, stopFull][state.stop - 1]());
        }
        render();
    });
})();
