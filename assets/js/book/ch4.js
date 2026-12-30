/* ch4.js: Chapter 4 (Appliances) explorables. Classic IIFE; registers with BookKit.
   ch4-erlang: an Erlang C calculator for the sign-off desk ("the appliance in your hands"). */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* ---------- The model: Erlang C (M/M/c, one shared queue, first come first served) ---------- */
    /* Chance an arriving patient has to wait, for c servers and offered load a = λS (erlangs). */
    function erlangC(c, a) {
        if (a >= c) return 1;
        var term = 1, sum = 0;           /* term = a^k / k! */
        for (var k = 0; k < c; k++) {
            sum += term;
            term = term * a / (k + 1);
        }
        var top = term * c / (c - a);    /* a^c / c! · c/(c − a) */
        return top / (sum + top);
    }
    /* All outputs for c signers, λ patients per hour, S hours per sign-off, tail threshold t hours. */
    function model(c, lam, S, t) {
        var mu = 1 / S, a = lam * S, rho = a / c;
        if (rho >= 1) return { rho: rho, a: a, C: 1, W: Infinity, tail: 1, L: Infinity, over: true };
        var C = erlangC(c, a);
        var gap = c * mu - lam;          /* cμ − λ, per hour */
        var W = C / gap;
        return { rho: rho, a: a, C: C, W: W, tail: C * Math.exp(-gap * t), L: lam * W, gap: gap, mu: mu, over: false };
    }
    /* Average wait at utilisation rho for c signers and sign-off time S. */
    function waitAt(c, rho, S) { return model(c, rho * c / S, S, 8).W; }

    /* ---------- Formatting ---------- */
    function n(v, d) { return Number(v).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); }
    function hours(h) {
        if (!isFinite(h)) return 'grows without limit';
        if (h < 1 / 60) return 'under 1 min';
        if (h < 1) return Math.round(h * 60) + ' min';
        if (h < 100) return n(h, 1) + ' h';
        return n(h / 24, 1) + ' days';
    }
    function pct(p) {
        if (p >= 0.995 && p < 1) return '>99%';
        if (p > 0 && p < 0.005) return '<1%';
        return Math.round(p * 100) + '%';
    }
    function duration(S) {
        var mins = Math.round(S * 60), h = Math.floor(mins / 60), m = mins % 60;
        if (!h) return m + ' min';
        return h + ' h' + (m ? ' ' + m + ' min' : '');
    }
    function niceMax(raw) {
        var t = K.ticks(0, raw, 6), step = t.length > 1 ? t[1] - t[0] : raw;
        return Math.ceil(raw / step - 1e-9) * step;
    }

    K.register('ch4-erlang', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var T = 8; /* hours: the "more than a working day" threshold */

        /* ----- Controls ----- */
        var cS = kit.slider({ id: 'ch4-signers', label: 'Signers sharing the queue', min: 1, max: 6, step: 1, value: 1,
            format: function (v) { return v + (v === 1 ? ' signer' : ' signers'); },
            hint: 'Dr Ellery alone is 1.', onInput: update });
        var lS = kit.slider({ id: 'ch4-arrivals', label: 'Patients ready per hour', min: 0.05, max: 6, step: 0.05, value: 0.8,
            format: function (v) { return n(v, 2) + ' an hour'; },
            hint: 'λ: how often a patient becomes ready for sign-off.', onInput: update });
        var sS = kit.slider({ id: 'ch4-signoff', label: 'Average sign-off time', min: 0.25, max: 3, step: 0.05, value: 1,
            format: duration,
            hint: 'S: reading the draft, checking medicines, talking to the patient.', onInput: update });

        var scenarios = [
            { text: 'Ellery alone at 80%', c: 1, lam: 0.8, S: 1 },
            { text: 'Alone at 95%', c: 1, lam: 0.95, S: 1 },
            { text: 'Two signers, one queue, each at 95%', c: 2, lam: 1.9, S: 1 },
            { text: 'Two signers at 80%', c: 2, lam: 1.6, S: 1 }
        ];
        var scenarioButtons = scenarios.map(function (sc) {
            var b = kit.button(sc.text, function () {
                cS.set(sc.c); lS.set(sc.lam); sS.set(sc.S); update();
            }, true);
            b.setAttribute('aria-pressed', 'false');
            sc.button = b;
            return b;
        });
        var row = kit.el('div', { class: 'button-row', role: 'group', 'aria-label': 'Scenarios' }, scenarioButtons);

        /* ----- Readouts ----- */
        var rU = kit.readout('Each signer busy');
        var rC = kit.readout('Chance a patient waits');
        var rW = kit.readout('Average wait before sign-off');
        var rT = kit.readout('Chance of waiting over 8 h');
        var rL = kit.readout('Patients waiting, on average');
        var readouts = kit.el('div', { class: 'readouts' }, [rU.node, rC.node, rW.node, rT.node, rL.node]);

        var formula = kit.el('p', { class: 'explorable-note' });
        var chartBox = kit.el('div');
        var hoverNote = kit.el('p', { class: 'explorable-note', text: 'Point at the chart, or drag the sliders, to read the wait for one, two and three signers at any utilisation.' });
        var said = kit.live();

        kit.append(live, [row, kit.el('div', { class: 'controls' }, [cS.node, lS.node, sS.node]), readouts, formula, chartBox, hoverNote, said]);

        /* ----- Chart ----- */
        var SERIES = [
            { c: 1, cls: 's-fg', label: '1 signer' },
            { c: 2, cls: 's-info', label: '2 signers, one queue' },
            { c: 3, cls: 's-brand', label: '3 signers, one queue', dash: true }
        ];
        var X0 = 0.5, X1 = 1.0;

        function curvePath(p, c, S, yMax) {
            var pts = [], prev = null;
            for (var r = X0; r < 0.9995; r = Math.round((r + 0.005) * 1e6) / 1e6) {
                var v = waitAt(c, r, S);
                if (v > yMax) {
                    if (prev) {
                        var rc = prev[0] + (yMax - prev[1]) / (v - prev[1]) * (r - prev[0]);
                        pts.push([p.x(rc), p.y(yMax)]);
                    }
                    break;
                }
                pts.push([p.x(r), p.y(v)]);
                prev = [r, v];
            }
            return kit.line(pts);
        }

        /* Narrow screens get a narrower drawing, so its text stays legible when scaled down. */
        function chartWidth() { var w = fig.clientWidth || 800; return w < 560 ? 360 : 560; }
        var drawnWidth = 0;

        function drawChart(c, S, m) {
            kit.clear(chartBox);
            var yMax = niceMax(30 * S);
            var W = chartWidth(), M = { top: 20, right: 16, bottom: 48, left: 52 };
            drawnWidth = W;
            var p = kit.plot({
                width: W, height: 300, margin: M,
                x: [X0, X1], y: [0, yMax],
                xTicks: [0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
                xFmt: function (v) { return Math.round(v * 100) + '%'; },
                yFmt: function (v) { return n(v, v % 1 ? 1 : 0); },
                xLabel: 'How busy each signer is (utilisation)',
                yLabel: 'Average wait (hours)',
                title: 'Average wait before sign-off against utilisation for one, two and three signers sharing one queue, average sign-off ' + duration(S) + '.'
            });
            p.svg.setAttribute('class', 'plot fig-svg');
            var series = SERIES.slice();
            if (c > 3) series.push({ c: c, cls: 's-muted', label: c + ' signers, one queue' });
            series.slice().reverse().forEach(function (s) {
                kit.svg('path', { d: curvePath(p, s.c, S, yMax), class: 'f-none ' + s.cls + (s.c === c ? ' sw-3' : ' sw-2') + (s.dash ? ' dash' : '') }, p.g);
            });
            /* Legend, top left, where the curves are flat */
            var lg = kit.svg('g', { transform: 'translate(12,12)' }, p.g);
            series.forEach(function (s, i) {
                kit.svg('line', { x1: 0, x2: 22, y1: i * 20, y2: i * 20, class: s.cls + (s.c === c ? ' sw-3' : ' sw-2') + (s.dash ? ' dash' : '') }, lg);
                kit.svg('text', { x: 30, y: i * 20 + 4, class: 't-fg' + (s.c === c ? ' t-strong' : ''), text: s.label }, lg);
            });
            /* Where you are: a marker on the curve, labelled in the legend so the label never crosses a curve */
            var ky = series.length * 20, youText;
            if (!m.over && m.rho >= X0) {
                var inY = m.W <= yMax;
                kit.svg('circle', { cx: p.x(m.rho), cy: p.y(inY ? m.W : yMax), r: 6, class: 'f-accent s-fg sw-2' }, p.g);
                youText = 'You: ' + Math.round(m.rho * 100) + '% busy, ' + hours(m.W) + (inY ? '' : ' (off the top)');
            } else {
                youText = m.over ? 'You: overloaded, the queue never settles' : 'You: under 50% busy, off the left edge';
            }
            kit.svg('circle', { cx: 11, cy: ky, r: 5, class: 'f-accent s-fg sw-2' }, lg);
            kit.svg('text', { x: 30, y: ky + 4, class: 't-fg t-strong', text: youText }, lg);
            /* Hover layer: a crosshair that reads all three curves at one utilisation */
            var cross = kit.svg('g', { class: 'crosshair' }, p.g);
            var hit = kit.svg('rect', { x: 0, y: 0, width: p.w, height: p.h, class: 'f-none', 'pointer-events': 'all' }, p.g);
            function show(evt) {
                var box = p.svg.getBoundingClientRect();
                var scale = W / box.width;
                var px = (evt.clientX - box.left) * scale - M.left;
                var r = kit.clamp(p.x.invert(px), X0, 0.99);
                kit.clear(cross);
                kit.svg('line', { x1: p.x(r), x2: p.x(r), y1: 0, y2: p.h, class: 's-muted sw-1 dash' }, cross);
                var parts = series.map(function (s) { return s.c + ': ' + hours(waitAt(s.c, r, S)); });
                hoverNote.textContent = 'At ' + Math.round(r * 100) + '% busy, average wait by number of signers. ' + parts.join(' · ');
            }
            hit.addEventListener('pointermove', show);
            hit.addEventListener('pointerdown', show);
            hit.addEventListener('pointerleave', function () { kit.clear(cross); });
            chartBox.appendChild(p.svg);
        }

        /* ----- Update ----- */
        function update() {
            var c = cS.get(), lam = lS.get(), S = sS.get();
            var m = model(c, lam, S, T);
            scenarios.forEach(function (sc) {
                var on = sc.c === c && Math.abs(sc.lam - lam) < 1e-9 && Math.abs(sc.S - S) < 1e-9;
                sc.button.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            if (m.over) {
                rU.set(pct(m.rho), 'alert');
                rC.set('100%', 'alert');
                rW.set('no limit', 'alert');
                rT.set('→ 100%', 'alert');
                rL.set('no limit', 'alert');
                formula.textContent = 'Load a = λS = ' + n(m.a, 2) + ' erlangs on ' + c + (c === 1 ? ' signer' : ' signers') +
                    '. Utilisation ρ = a/c = ' + n(m.rho, 2) + ', at or above 1: patients become ready faster than the signers can clear them, so there is no steady wait to compute.';
                said.textContent = 'Overloaded: ' + pct(m.rho) + ' busy. The queue grows without limit.';
            } else {
                rU.set(pct(m.rho), '');
                rC.set(pct(m.C), '');
                rW.set(hours(m.W), m.W >= T ? 'alert' : '');
                rT.set(pct(m.tail), m.tail >= 0.25 ? 'alert' : '');
                rL.set(n(m.L, 1), '');
                formula.textContent = 'Load a = λS = ' + n(m.a, 2) + ' erlangs; ρ = a/c = ' + n(m.rho, 3) +
                    '. Erlang C gives C = ' + n(m.C, 3) +
                    '. Average wait W = C ÷ (cμ − λ) = ' + n(m.C, 3) + ' ÷ ' + n(m.gap, 3) + ' per hour = ' + hours(m.W) +
                    '. P(W > 8 h) = C · e^(−(cμ − λ) × 8) = ' + pct(m.tail) +
                    '. Patients waiting = λW = ' + n(m.L, 1) + ' (Little’s law).';
                said.textContent = c + (c === 1 ? ' signer' : ' signers') + ', each ' + pct(m.rho) + ' busy: average wait ' + hours(m.W) +
                    ' before sign-off; ' + pct(m.tail) + ' wait more than 8 hours.';
            }
            drawChart(c, S, m);
        }
        update();
        window.addEventListener('resize', function () {
            if (chartWidth() !== drawnWidth) update();
        });
    });
})();
