/* ch11.js: Chapter 11, "Edges move". One explorable: ch11-bottleneck-moves.
   A day-by-day model of one winter at Port Hallam: emergency department → Ward 7 beds → sign-off desk →
   care-home placements. Every patient's treatment length and placement need are drawn on arrival from one
   seeded stream, so changing a capacity changes nothing else about the winter. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* ---------- The model (identical to the one that computed the chapter's static table) ---------- */
    function poisson(r, mean) {
        if (mean <= 0) return 0;
        var L = Math.exp(-mean), k = 0, p = 1;
        do { k++; p *= r(); } while (p > L);
        return k - 1;
    }
    function demandOn(day, o) {
        var s = 0;
        if (day > 15 && day < 75) { var x = Math.sin(Math.PI * (day - 15) / 60); s = x * x; }
        return o.base + (o.peak - o.base) * s;
    }
    function simulate(o, rng) {
        var r = rng(o.seed);
        function patient() { return { stay: 1 + poisson(r, o.stay - 1), place: r() < o.share }; }
        var q = [[], [], [], []];
        var ward = [];
        var start = Math.round(o.base * o.stay);
        for (var w0 = 0; w0 < start && w0 < o.beds; w0++) { var p0 = patient(); ward.push({ left: p0.stay, p: p0 }); }
        var arrivals = [];
        for (var d0 = 0; d0 < o.days; d0++) {
            var n0 = poisson(r, demandOn(d0, o)), today = [];
            for (var i0 = 0; i0 < n0; i0++) today.push(patient());
            arrivals.push(today);
        }
        var series = [[], [], [], []], out = 0, entered = [0, 0, 0, 0];
        var credit = [0, 0, 0, 0];
        function take(st, cap) {
            var c = credit[st] + cap, n = Math.min(q[st].length, Math.floor(c));
            credit[st] = (c - n) % 1;
            return q[st].splice(0, n);
        }
        for (var day = 0; day < o.days; day++) {
            q[0] = q[0].concat(arrivals[day]); entered[0] += arrivals[day].length;
            var seen = take(0, o.ed);
            q[1] = q[1].concat(seen); entered[1] += seen.length;
            var still = [];
            for (var i = 0; i < ward.length; i++) {
                if (ward[i].left <= 1) { q[2].push(ward[i].p); entered[2]++; } else { ward[i].left--; still.push(ward[i]); }
            }
            ward = still;
            var signed = take(2, o.sign);
            for (var j = 0; j < signed.length; j++) {
                if (signed[j].place) { q[3].push(signed[j]); entered[3]++; } else out++;
            }
            out += take(3, o.place).length;
            var held = o.blocking ? q[2].length + q[3].length : 0;
            var free = o.beds - ward.length - held;
            var admit = q[1].splice(0, Math.max(0, free));
            for (var k = 0; k < admit.length; k++) ward.push({ left: admit[k].stay, p: admit[k] });
            for (var s = 0; s < 4; s++) series[s].push(q[s].length);
        }
        return { series: series, out: out, entered: entered };
    }
    function capacities(o) { return [o.ed, o.beds / o.stay, o.sign, o.place / o.share]; }

    var STAGES = ['Emergency department', 'Ward 7 beds', 'Sign-off desk', 'Care-home placements'];
    var SHORT = ['emergency department', 'Ward 7’s beds', 'the sign-off desk', 'care-home placements'];
    var QUEUE = ['Waiting to be seen in the emergency department', 'Waiting for a Ward 7 bed (the corridor)', 'Waiting for sign-off', 'Waiting for a care-home place'];
    var QSHORT = ['to be seen', 'for a bed', 'for sign-off', 'for a place'];
    var DEFAULTS = { days: 90, base: 4.4, peak: 5.8, ed: 10, beds: 28, stay: 3.5, sign: 4.9, place: 1.35, share: 0.25, blocking: false, seed: 19 };
    var SCENARIOS = [
        { label: 'One signer', set: { sign: 4.9, place: 1.35 } },
        { label: 'Second signer', set: { sign: 8.5, place: 1.35 } },
        { label: 'More care-home places', set: { sign: 8.5, place: 2.25 } }
    ];

    K.register('ch11-bottleneck-moves', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var o = {};
        Object.keys(DEFAULTS).forEach(function (k) { o[k] = DEFAULTS[k]; });
        var one = function (v) { return kit.fmt.num(v, 1); };

        /* Controls */
        var sliders = {
            ed: kit.slider({ id: 'ch11-ed', label: 'Emergency department: patients seen a day', min: 4, max: 14, step: 0.5, value: o.ed, format: one, onInput: function (v) { o.ed = v; run(); } }),
            beds: kit.slider({ id: 'ch11-beds', label: 'Ward 7: beds', min: 14, max: 40, step: 1, value: o.beds,
                format: function (v) { return v + ' (' + one(v / o.stay) + ' a day)'; },
                hint: 'Each patient needs ' + one(o.stay) + ' days of treatment on average, so the bracket shows the patients a day the beds can treat.', onInput: function (v) { o.beds = v; run(); } }),
            sign: kit.slider({ id: 'ch11-sign', label: 'Sign-off desk: sign-offs a day', min: 3, max: 12, step: 0.1, value: o.sign, format: one,
                hint: 'One signer: about 4.9. With the second signer at busy hours: about 8.5.', onInput: function (v) { o.sign = v; run(); } }),
            place: kit.slider({ id: 'ch11-place', label: 'Care-home places found a day', min: 0.5, max: 3, step: 0.05, value: o.place,
                format: function (v) { return kit.fmt.num(v, 2) + ' (' + one(v / o.share) + ' a day)'; },
                hint: 'One patient in four needs a place, so each place a day clears four patients a day: the bracket shows how many.', onInput: function (v) { o.place = v; run(); } }),
            peak: kit.slider({ id: 'ch11-peak', label: 'Winter peak: arrivals a day', min: 4.4, max: 9, step: 0.1, value: o.peak, format: one,
                hint: 'Autumn: ' + one(o.base) + ' a day.', onInput: function (v) { o.peak = v; run(); } })
        };
        var box = kit.el('input', { type: 'checkbox', id: 'ch11-block' });
        box.addEventListener('change', function () { o.blocking = box.checked; run(); });
        var boxControl = kit.el('div', { class: 'control' }, [
            kit.el('label', { for: 'ch11-block' }, [kit.el('span', { text: 'Waiting patients keep their beds' }), box]),
            kit.el('span', { class: 'hint', text: 'As on Ward 7: people waiting for sign-off or a place stay in their bed.' })
        ]);
        var controls = kit.el('div', { class: 'controls' }, [sliders.ed.node, sliders.beds.node, sliders.sign.node, sliders.place.node, sliders.peak.node, boxControl]);

        var buttons = kit.el('div', { class: 'button-row' });
        var scenarioButtons = SCENARIOS.map(function (sc) {
            var b = kit.button(sc.label, function () {
                o.sign = sc.set.sign; o.place = sc.set.place;
                sliders.sign.set(o.sign); sliders.place.set(o.place);
                run();
            }, true);
            buttons.appendChild(b);
            return b;
        });
        function markScenario() {
            SCENARIOS.forEach(function (sc, i) {
                var on = Math.abs(o.sign - sc.set.sign) < 1e-9 && Math.abs(o.place - sc.set.place) < 1e-9;
                scenarioButtons[i].classList.toggle('secondary', !on);
                scenarioButtons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        }
        buttons.appendChild(kit.button('Run again', function () { o.seed += 1; run(); }, true));
        buttons.appendChild(kit.button('Reset', function () {
            Object.keys(DEFAULTS).forEach(function (k) { o[k] = DEFAULTS[k]; });
            ['ed', 'beds', 'sign', 'place', 'peak'].forEach(function (k) { sliders[k].set(o[k]); });
            box.checked = false;
            run();
        }, true));

        /* Readouts */
        var rSlow = kit.readout('Slowest stage');
        var rMost = kit.readout('Most waiting at once');
        var rOut = kit.readout('Patients out in 90 days');
        var readouts = kit.el('div', { class: 'readouts' }, [rSlow.node, rMost.node, rOut.node]);
        var said = kit.live();

        /* Charts: demand against the slowest stage, then one row per queue on a shared scale */
        var demandWrap = kit.el('div');
        var rows = kit.el('div');
        var scaleNote = kit.el('p', { class: 'explorable-note' });

        kit.append(live, [controls, buttons, readouts, said, demandWrap, rows, scaleNote]);

        function narrow() { return (live.clientWidth || fig.clientWidth || 640) < 520; }
        function drawDemand(caps, slow) {
            kit.clear(demandWrap);
            var top = Math.max(10, Math.ceil(Math.max(o.peak, caps[slow]) + 1));
            var thin = narrow();
            var pl = kit.plot({ width: thin ? 360 : 640, height: thin ? 220 : 200, margin: { top: 12, right: 12, bottom: 40, left: 44 }, x: [0, 90], y: [0, top],
                xTicks: thin ? [0, 30, 60, 90] : [0, 15, 30, 45, 60, 75, 90], xLabel: 'Day of winter', yLabel: 'Patients a day',
                title: 'Arrivals a day over the winter, against the slowest stage’s capacity of ' + one(caps[slow]) + ' a day' });
            var pts = [];
            for (var d = 0; d <= 90; d++) pts.push([pl.x(d), pl.y(demandOn(d, o))]);
            kit.svg('line', { x1: 0, x2: pl.w, y1: pl.y(caps[slow]), y2: pl.y(caps[slow]), class: 's-bad sw-2 dash' }, pl.g);
            kit.svg('path', { d: kit.line(pts), class: 'f-none s-accent sw-3' }, pl.g);
            demandWrap.appendChild(kit.el('p', { class: 'explorable-note', text: 'Solid line: average arrivals a day. Dashed line: what the slowest stage, ' + SHORT[slow] + ', can handle (' + one(caps[slow]) + ' a day). Where the solid line rises above the dashed one, the queue grows.' }));
            demandWrap.appendChild(pl.svg);
        }

        function drawRows(res, caps, slow) {
            kit.clear(rows);
            var peaks = res.series.map(function (s) { return Math.max.apply(null, s); });
            var top = Math.max(5, Math.max.apply(null, peaks));
            var W = narrow() ? 360 : 600, H = narrow() ? 48 : 56;
            for (var i = 0; i < 4; i++) {
                var head = kit.el('p', { class: 'explorable-note' }, [
                    kit.el('strong', { text: QUEUE[i] }),
                    ' · ' + STAGES[i] + ' handles ' + one(caps[i]) + ' a day · most waiting: ' + peaks[i] + (i === slow ? ' · slowest stage' : '')
                ]);
                var svgEl = kit.svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + H, role: 'img',
                    'aria-label': QUEUE[i] + ': at most ' + peaks[i] + ' people' + (peaks[i] ? ', on day ' + (res.series[i].indexOf(peaks[i]) + 1) : '') + '.' });
                kit.svg('rect', { x: 0, y: 0, width: W, height: H, class: 'f-bg' }, svgEl);
                var d = 'M0,' + H;
                res.series[i].forEach(function (v, day) {
                    var x = day / 89 * W, y = H - v / top * (H - 4);
                    d += 'L' + x.toFixed(1) + ',' + y.toFixed(1);
                });
                d += 'L' + W + ',' + H + 'Z';
                kit.svg('path', { d: d, class: (i === slow ? 'f-accent' : 'f-brand') + ' s-none' }, svgEl);
                kit.svg('line', { x1: 0, x2: W, y1: H - 0.5, y2: H - 0.5, class: 's-line sw-1' }, svgEl);
                rows.appendChild(kit.el('div', null, [head, svgEl]));
            }
            scaleNote.textContent = 'The four rows share one scale: a full-height band is ' + top + ' people waiting. Days run from 1 on the left to 90 on the right; the surge peaks on day 45.';
            return peaks;
        }

        function run() {
            markScenario();
            var caps = capacities(o);
            var slow = caps.indexOf(Math.min.apply(null, caps));
            var res = simulate(o, kit.rng);
            drawDemand(caps, slow);
            var peaks = drawRows(res, caps, slow);
            var most = peaks.indexOf(Math.max.apply(null, peaks));
            var mostDay = res.series[most].indexOf(peaks[most]) + 1;
            var overloaded = o.peak > caps[slow];
            rSlow.set(STAGES[slow] + ', ' + one(caps[slow]) + ' a day', overloaded ? 'alert' : 'good');
            rMost.set(peaks[most] ? peaks[most] + ' ' + QSHORT[most] + ' (day ' + mostDay + ')' : 'nobody', peaks[most] >= 10 ? 'alert' : '');
            rOut.set(kit.fmt.num(res.out), '');
            var text = 'The slowest stage is ' + SHORT[slow] + ', at ' + one(caps[slow]) + ' patients a day against a winter peak of ' + one(o.peak) + '. ';
            text += overloaded ? 'At the peak, more arrive than it can handle, so a queue builds. '
                : 'Even at the peak it keeps up, so the only queues left are small ones made by chance. ';
            if (peaks[most]) text += 'The longest queue is ' + peaks[most] + ' people waiting ' + QSHORT[most] + ', on day ' + mostDay + '.';
            if (o.blocking && most !== slow && peaks[most] > 0) text += ' Waiting patients are keeping their beds, so the queue shows up away from the slow stage.';
            said.textContent = text;
        }
        var wasNarrow = narrow();
        window.addEventListener('resize', function () {
            if (narrow() !== wasNarrow) { wasNarrow = narrow(); run(); }
        });
        run();
    });
})();
