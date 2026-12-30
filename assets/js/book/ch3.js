/* ch3.js: explorables for Chapter 3, "Gravity" (classic IIFE; load with defer after kit.js, before book.js).
   ch3-focal-points  Play Schelling's and Crawford et al.'s coordination questions, then see how often strangers match.
   ch3-littles-law   A seeded simulation of the sign-off queue: L = λW holds whatever the arrivals and sign-offs. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* SIM-START: the sign-off queue model (pure functions; the static table in the page was computed with this code) */
    var ARRIVALS = {
        steady: 'Steady: one every 75 minutes',
        random: 'Random, at any moment',
        bunched: 'Bunched: in groups of four'
    };
    var SIGNOFFS = {
        fixed: 'Fixed: always 1 hour',
        varied: 'Varied: many short, a few long',
        very: 'Very varied: 1 in 9 very long'
    };
    var RATE = 0.8;          /* arrivals per hour */
    var WEEKS = 52;          /* the desk takes new patients for a year, then works until nobody is waiting */
    var VERY_P = (1 + Math.sqrt(3 / 5)) / 2;   /* balanced two-type mix with squared coefficient of variation 4 */

    function serviceTime(kind, r) {
        if (kind === 'fixed') return 1;
        if (kind === 'varied') return r.exp(1);                       /* exponential, mean 1 h */
        /* very varied: a mix of two kinds, mean 1 h, squared coefficient of variation 4.
           Most (about 8 in 9) average 34 minutes; the rest average about 4.4 hours. */
        return r() < VERY_P ? r.exp(2 * VERY_P) : r.exp(2 * (1 - VERY_P));
    }

    function arrivalTimes(kind, r, horizon) {
        var out = [], t = 0, k;
        if (kind === 'steady') {
            for (t = 1 / RATE; t <= horizon; t += 1 / RATE) out.push(t);
        } else if (kind === 'random') {
            for (t = r.exp(RATE); t <= horizon; t += r.exp(RATE)) out.push(t);
        } else {
            for (t = r.exp(RATE / 4); t <= horizon; t += r.exp(RATE / 4)) { for (k = 0; k < 4; k++) out.push(t); }
        }
        return out;
    }

    /* One run: first come, first served, one desk. Returns the averages, with L counted a second, independent way. */
    function simulate(arrivalKind, signoffKind, seed, rng, chartHours) {
        var r = rng(seed);
        var horizon = WEEKS * 168;
        var arr = arrivalTimes(arrivalKind, r, horizon);
        var n = arr.length, free = 0, waitSum = 0, maxWait = 0, i;
        var starts = new Array(n);
        for (i = 0; i < n; i++) {
            var start = Math.max(arr[i], free);
            var w = start - arr[i];
            starts[i] = start;
            waitSum += w;
            if (w > maxWait) maxWait = w;
            free = start + serviceTime(signoffKind, r);
        }
        var end = Math.max(horizon, n ? starts[n - 1] : 0);
        /* Count the other way: walk through time, adding up (number waiting × time) for every stretch. */
        var events = [];
        for (i = 0; i < n; i++) { events.push([arr[i], 1]); events.push([starts[i], -1]); }
        events.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        var q = 0, last = 0, area = 0, maxQ = 0, chart = [[0, 0]];
        for (i = 0; i < events.length; i++) {
            var e = events[i];
            area += q * (e[0] - last);
            last = e[0];
            q += e[1];
            if (q > maxQ) maxQ = q;
            if (chartHours && e[0] <= chartHours) chart.push([e[0], q]);
        }
        area += q * (end - last);
        if (chartHours) chart.push([chartHours, chart[chart.length - 1][1]]);
        var lambda = n / end, W = waitSum / n, L = area / end;
        return { n: n, hours: end, lambda: lambda, W: W, L: L, lambdaW: lambda * W, maxWait: maxWait, maxQ: maxQ, chart: chart };
    }
    /* SIM-END */

    /* ---------- small helpers ---------- */
    function n2(v) { return K.fmt.num(v, 2); }
    function hrs(v) { return K.fmt.num(v, 2) + ' h'; }
    function pct(v) { return Math.round(v * 100) + '%'; }
    /* A narrower viewBox on small screens keeps chart text legible (the SVG scales to the column). */
    function chartWidth(fig) { return (fig.clientWidth || 600) < 560 ? 380 : 520; }

    function selectControl(id, label, options, value, onChange, hint) {
        var sel = K.el('select', { id: id });
        Object.keys(options).forEach(function (k) {
            var o = K.el('option', { value: k, text: options[k] });
            if (k === value) o.selected = true;
            sel.appendChild(o);
        });
        sel.addEventListener('change', function () { onChange(sel.value); });
        return K.el('div', { class: 'control' }, [K.el('label', { for: id }, [K.el('span', { text: label })]), sel, hint ? K.el('span', { class: 'hint', text: hint }) : null]);
    }

    function stepPath(points, x, y) {
        var d = '', i;
        for (i = 0; i < points.length; i++) {
            var px = x(points[i][0]).toFixed(1), py = y(points[i][1]).toFixed(1);
            if (i === 0) d = 'M' + px + ',' + py;
            else d += 'H' + px + 'V' + py;
        }
        return d;
    }

    /* =====================================================================
       ch3-littles-law: the sign-off queue, measured two ways
       ===================================================================== */
    K.register('ch3-littles-law', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var SHORT_A = { steady: 'Steady', random: 'Random', bunched: 'Bunched' };
        var SHORT_S = { fixed: 'Fixed', varied: 'Varied', very: 'Very varied' };
        var state = { arrivals: 'random', signoffs: 'varied', seed: 1 };
        var runs = [];

        var controls = kit.el('div', { class: 'controls' }, [
            selectControl('ch3-arrivals', 'How patients arrive', ARRIVALS, state.arrivals, function (v) { state.arrivals = v; run(); }, 'Always 0.8 an hour on average.'),
            selectControl('ch3-signoffs', 'How long sign-offs take', SIGNOFFS, state.signoffs, function (v) { state.signoffs = v; run(); }, 'Always 1 hour on average.')
        ]);
        var again = kit.button('Run another year', function () { state.seed += 1; run(); });
        var clear = kit.button('Clear the list', function () { runs = []; state.seed = 1; run(); }, true);
        again.id = 'ch3-run-again';
        var buttons = kit.el('div', { class: 'button-row' }, [again, clear]);

        var rLam = kit.readout('Arrivals per hour');
        var rW = kit.readout('Average wait (W)');
        var rL = kit.readout('Number waiting (L)');
        var rLW = kit.readout('Arrivals × wait');
        var rMaxW = kit.readout('Longest wait');
        var rMaxQ = kit.readout('Most waiting at once');
        var readouts = kit.el('div', { class: 'readouts' }, [rLam.node, rW.node, rL.node, rLW.node, rMaxW.node, rMaxQ.node]);

        var chartBox = kit.el('div', { class: 'ch3-chart' });
        var msg = kit.live();
        var tableBox = kit.el('div');
        var note = kit.el('p', { class: 'explorable-note', text: 'Each run is one simulated year at the desk. The chart shows its first two weeks. Every run is added to the list below, so you can compare them.' });

        kit.append(live, [controls, buttons, readouts, msg, chartBox, note, tableBox]);

        function drawChart(r) {
            kit.clear(chartBox);
            var top = 4;
            r.chart.forEach(function (p) { if (p[1] > top) top = p[1]; });
            top = Math.max(4, Math.ceil(top / 2) * 2);
            var P = kit.plot({
                width: chartWidth(fig), height: 252, margin: { top: 26, right: 14, bottom: 44, left: 48 },
                x: [0, 336], y: [0, top],
                xTicks: chartWidth(fig) < 500 ? [0, 96, 192, 288] : [0, 48, 96, 144, 192, 240, 288, 336], xFmt: function (v) { return 'day ' + v / 24; },
                yTicks: kit.ticks(0, top, 4),
                xLabel: 'The first two weeks of the year', yLabel: 'Patients waiting',
                title: 'Number of patients waiting for sign-off over the first two weeks of the simulated year'
            });
            kit.svg('path', { d: stepPath(r.chart, P.x, P.y), class: 's-good sw-2 f-none' }, P.g);
            if (r.L <= top) {
                var yy = P.y(r.L);
                kit.svg('line', { x1: 0, x2: P.w, y1: yy, y2: yy, class: 's-brand sw-2 dash' }, P.g);
                /* The label sits above the plot, clear of the trace; the dashed line carries no text of its own. */
                kit.svg('text', { x: P.w, y: -9, 'text-anchor': 'end', text: 'dashed line: the year’s average, L = ' + n2(r.L) }, P.g);
            }
            chartBox.appendChild(P.svg);
        }

        function drawTable() {
            kit.clear(tableBox);
            tableBox.appendChild(kit.el('p', { class: 'explorable-note', text: 'Your runs so far. W and L change a great deal from setting to setting and from year to year; λ × W and L agree every time.' }));
            tableBox.appendChild(kit.el('ol', { class: 'explorable-note' }, runs.map(function (x) {
                return kit.el('li', { text: SHORT_A[x.a] + ' arrivals, ' + SHORT_S[x.s].toLowerCase() + ' sign-offs: λ ' + n2(x.r.lambda) +
                    ' × W ' + hrs(x.r.W) + ' = ' + n2(x.r.lambdaW) + '; L = ' + n2(x.r.L) + '.' });
            })));
        }

        function run() {
            var r = simulate(state.arrivals, state.signoffs, state.seed, kit.rng, 336);
            runs.push({ k: runs.length + 1, a: state.arrivals, s: state.signoffs, r: r });
            if (runs.length > 12) runs.shift();
            rLam.set(n2(r.lambda));
            rW.set(hrs(r.W));
            rL.set(n2(r.L));
            rLW.set(n2(r.lambdaW), Math.abs(r.L - r.lambdaW) < 0.005 ? 'good' : 'alert');
            rMaxW.set(hrs(r.maxWait));
            rMaxQ.set(String(r.maxQ));
            drawChart(r);
            drawTable();
            msg.textContent = SHORT_A[state.arrivals] + ' arrivals, ' + SHORT_S[state.signoffs].toLowerCase() + ' sign-offs: ' +
                K.fmt.num(r.n) + ' patients in ' + K.fmt.num(r.hours) + ' hours. λ ' + n2(r.lambda) + ' × W ' + hrs(r.W) +
                ' = ' + n2(r.lambdaW) + '. The average number waiting, counted moment by moment, was ' + n2(r.L) +
                (Math.abs(r.L - r.lambdaW) < 0.005 ? '. Little’s law held.' : '.');
        }

        run();
    });

    /* =====================================================================
       ch3-focal-points: play the matching questions, then see how often strangers meet
       ===================================================================== */
    var QUESTIONS = [
        {
            id: 'coin', q: 'Heads or tails? You and an unseen partner win only if you both call the same.',
            options: ['Heads', 'Tails'], common: 'Heads',
            result: 'Of the 22 people Thomas Schelling asked, 16 said heads (73%). Pair any two of them at random and they would match about 60% of the time.'
        },
        {
            id: 'split', q: 'You and an unseen partner each write down how to split $100 between you. You are paid only if your two splits agree.',
            options: ['$50 each', '$60 to me, $40 to them', '$40 to me, $60 to them', 'All $100 to me'], common: '$50 each',
            result: 'In Schelling’s version of the question, 36 of 40 people chose an even split (90%).'
        },
        {
            id: 'tower', q: 'Two buildings in Chicago: the Sears Tower, the tallest in the city, and the AT&T Building across the street. You and an unseen partner each get $100 if you pick the same one.',
            options: ['The Sears Tower', 'The AT&T Building'], common: 'The Sears Tower',
            result: 'In Crawford, Gneezy and Rottenstreich’s experiment, 90% of 60 players chose the Sears Tower, so a random pair matched about 82% of the time.'
        },
        {
            id: 'tilt', q: 'The same two buildings, with one dollar of difference: if you both pick the AT&T Building you get $101 and your partner $100; if you both pick the Sears Tower, your partner gets the $101.',
            options: ['The Sears Tower', 'The AT&T Building'], common: null,
            result: 'With a one-dollar asymmetry, only 60% of 99 players chose the Sears Tower, and a random pair matched about 52% of the time: almost a coin toss.'
        }
    ];
    var MARKERS = [
        { p: 0.5, label: 'coin toss', dx: 8, dy: 30 },
        { p: 0.6, label: '$101 game', dx: 8, dy: 16 },
        { p: 16 / 22, label: 'heads', dx: 8, dy: 18 },
        { p: 0.9, label: 'equal pay', dx: -12, dy: -10 }
    ];
    function matchRate(p) { return p * p + (1 - p) * (1 - p); }

    K.register('ch3-focal-points', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var answers = {};
        var msg = kit.live();
        var score = kit.el('p', { class: 'explorable-note' });

        var cards = QUESTIONS.map(function (Q, qi) {
            var res = kit.el('p', { class: 'explorable-note', 'aria-live': 'polite' });
            var buttons = Q.options.map(function (opt) {
                return kit.el('button', { type: 'button', class: 'bet-option', 'aria-pressed': 'false', text: opt });
            });
            buttons.forEach(function (b) {
                b.addEventListener('click', function () {
                    answers[Q.id] = b.textContent;
                    buttons.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
                    res.textContent = 'Your answer: ' + b.textContent + '. ' + Q.result;
                    updateScore();
                });
            });
            var qid = 'ch3-q-' + Q.id;
            return kit.el('div', { class: 'control', role: 'group', 'aria-labelledby': qid }, [
                kit.el('p', { id: qid, class: 'control-label', text: (qi + 1) + '. ' + Q.q }),
                kit.el('ul', { class: 'bet-options' }, buttons.map(function (b) { return kit.el('li', null, [b]); })),
                res
            ]);
        });

        function updateScore() {
            var asked = 0, hit = 0;
            QUESTIONS.forEach(function (Q) {
                if (!Q.common || !answers[Q.id]) return;
                asked += 1; if (answers[Q.id] === Q.common) hit += 1;
            });
            score.textContent = asked ? 'So far you have given the most common answer ' + hit + (hit === 1 ? ' time' : ' times') + ' out of ' + asked + '.' : '';
        }

        /* Part 2: how often do two strangers meet? */
        var slider = kit.slider({
            id: 'ch3-focal-share', label: 'Share of players who pick the obvious answer', min: 50, max: 100, step: 1, value: 90,
            format: function (v) { return v + '%'; },
            hint: 'Two strangers match if both pick it, or both pick the other answer.',
            onInput: function (v) { update(v / 100); }
        });
        var rMatch = kit.readout('Chance two strangers match');
        var plotBox = kit.el('div');
        var P = kit.plot({
            width: chartWidth(fig), height: 270, margin: { top: 16, right: 18, bottom: 46, left: 52 },
            x: [0.5, 1], y: [0.4, 1], xTicks: [0.5, 0.6, 0.7, 0.8, 0.9, 1], yTicks: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
            xFmt: pct, yFmt: pct, xLabel: 'Share who pick the obvious answer', yLabel: 'Pairs who match',
            title: 'Chance that two strangers match, against the share of people who pick the obvious answer'
        });
        var pts = [], i;
        for (i = 0; i <= 50; i++) { var p = 0.5 + i / 100; pts.push([P.x(p), P.y(matchRate(p))]); }
        kit.svg('path', { d: kit.line(pts), class: 's-good sw-2 f-none' }, P.g);
        /* Labels sit in the empty space beside a rising, bowed curve: below and right for the lower points,
           staggered so the two near 50% don't touch on a phone; above and left for the top point. */
        MARKERS.forEach(function (m) {
            var cx = P.x(m.p), cy = P.y(matchRate(m.p));
            kit.svg('circle', { cx: cx, cy: cy, r: 4.5, class: 'f-brand' }, P.g);
            kit.svg('text', { x: cx + m.dx, y: cy + m.dy, 'text-anchor': m.dx < 0 ? 'end' : 'start', text: m.label + ' ' + pct(matchRate(m.p)) }, P.g);
        });
        var dot = kit.svg('circle', { r: 7, class: 'f-good s-bg sw-2' }, P.g);
        plotBox.appendChild(P.svg);

        function update(p) {
            dot.setAttribute('cx', P.x(p)); dot.setAttribute('cy', P.y(matchRate(p)));
            rMatch.set(pct(matchRate(p)));
            msg.textContent = 'If ' + pct(p) + ' pick the obvious answer, two strangers match ' + pct(matchRate(p)) + ' of the time.';
        }

        kit.append(live, [
            kit.el('p', { class: 'explorable-note', text: 'Part 1. Answer as if you were trying to match a stranger, not as you would like to answer.' })
        ].concat(cards).concat([
            score,
            kit.el('p', { class: 'explorable-note', text: 'Part 2. A focal point needs a large majority before strangers reliably meet.' }),
            kit.el('div', { class: 'controls' }, [slider.node, kit.el('div', { class: 'readouts' }, [rMatch.node])]),
            msg, plotBox,
            kit.el('p', { class: 'explorable-note', text: 'Points: a coin toss; the $101 game, the Sears Tower when one player stood to get a dollar more (60% chose it); heads, Schelling’s heads or tails (73%); equal pay, the Sears Tower at $100 each (90%).' })
        ]));
        update(0.9);
    });
})();
