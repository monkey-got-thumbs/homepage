/* ch1.js: Chapter 1 explorables (classic IIFE; registers with BookKit, run by book.js).
   ch1-watchmakers: Simon's Hora and Tempus (1962), with the corrected arithmetic. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    var PARTS = 1000;              /* parts in one watch */
    var DAY = 8 * 3600;            /* one working day at one placement a second */
    var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };

    function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }

    /* Expected placements to finish one assembly of k items, when every placement carries
       chance p of an interruption that scatters the unfinished assembly:
       (1 - (1-p)^k) / (p (1-p)^k). A lone item is carried up a level at no cost. */
    function cost(k, p) {
        if (k <= 1) return 0;
        var q = Math.pow(1 - p, k);
        return (1 - q) / (p * q);
    }

    /* Hora's plan: at each level, put n items into ceil(n/k) assemblies, sized as evenly
       as possible and never larger than k. Returns the levels, each a list of sizes. */
    function plan(k, n) {
        var levels = [];
        while (n > 1) {
            var m = Math.ceil(n / k), base = Math.floor(n / m), extra = n - base * m, sizes = [];
            for (var i = 0; i < m; i++) sizes.push(i < extra ? base + 1 : base);
            levels.push(sizes);
            n = m;
        }
        return levels;
    }
    function planCost(levels, p) {
        var total = 0;
        levels.forEach(function (l) { l.forEach(function (s) { total += cost(s, p); }); });
        return total;
    }
    function countAssemblies(levels) {
        var c = 0;
        levels.forEach(function (l) { l.forEach(function (s) { if (s > 1) c++; }); });
        return c;
    }

    /* ---------- formatting ---------- */
    function big(n) {
        if (!isFinite(n)) return '∞';
        if (n < 1e6) return K.fmt.num(n);
        if (n < 1e9) return K.fmt.num(n / 1e6, n < 1e7 ? 2 : (n < 1e8 ? 1 : 0)) + ' million';
        if (n < 1e12) return K.fmt.num(n / 1e9, n < 1e10 ? 2 : (n < 1e11 ? 1 : 0)) + ' billion';
        var e = Math.floor(Math.log10(n)), m = n / Math.pow(10, e);
        if (m >= 9.95) { m /= 10; e += 1; }
        return m.toFixed(1) + ' × 10' + sup(e);
    }
    function times(r) { return (r < 10 ? K.fmt.num(r, 1) : big(r)) + ' times'; }
    function duration(sec) {
        if (sec < 3600) return Math.max(1, Math.round(sec / 60)) + ' min';
        if (sec < 2 * 86400) return K.fmt.num(sec / 3600, 1) + ' hours';
        var days = sec / 86400;
        if (days < 730) return K.fmt.num(days) + ' days';
        var years = days / 365.25;
        return (years < 1e6 ? K.fmt.num(years) : big(years)) + ' years';
    }
    function chanceText(p) {
        return K.fmt.num(p * 100, 1) + '% (1 in ' + K.fmt.num(1 / p) + ')';
    }

    K.register('ch1-watchmakers', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var state = { p: 0.01, k: 10, seed: 1 };
        /* On a phone, draw the charts on a narrower canvas so their text stays readable. */
        var narrow = (fig.clientWidth || 640) < 560;
        var W = narrow ? 380 : 640;

        /* ---------- controls ---------- */
        var pSlider = kit.slider({
            id: 'ch1-interrupt', label: 'Chance of an interruption per part', min: 1, max: 50, step: 1, value: 10,
            format: function (v) { return chanceText(v / 1000); },
            hint: 'Simon assumed 1 in 100.',
            onInput: function (v) { state.p = v / 1000; update(); }
        });
        var kSlider = kit.slider({
            id: 'ch1-subassembly', label: "Hora's sub-assembly size", min: 2, max: 50, step: 1, value: 10,
            format: function (v) { return v + ' parts'; },
            hint: 'Sizes that don’t divide 1,000 are split as evenly as possible.',
            onInput: function (v) { state.k = v; update(); }
        });

        var rT = kit.readout('Tempus, per watch');
        var rH = kit.readout('Hora, per watch');
        var rX = kit.readout('Tempus slower by');
        var rA = kit.readout("Hora's assemblies");
        var timeNote = kit.el('p', { class: 'explorable-note' });
        var announce = kit.live();

        /* ---------- chart: placements per watch against interruption chance (log scale) ---------- */
        var yFmt = function (v) { return v === 3 ? '1,000' : v === 6 ? '1 million' : v === 9 ? '1 billion' : '10' + sup(v); };
        var P = kit.plot({
            width: W, height: narrow ? 330 : 314, margin: { top: 30, right: 16, bottom: 48, left: narrow ? 66 : 78 },
            x: [0.001, 0.05], y: [2, 24],
            xTicks: narrow ? [0.001, 0.02, 0.04] : [0.001, 0.01, 0.02, 0.03, 0.04, 0.05],
            yTicks: narrow ? [3, 6, 9, 15, 21] : [3, 6, 9, 12, 15, 18, 21, 24],
            xFmt: function (v) { return K.fmt.num(v * 100, v < 0.01 ? 1 : 0) + '%'; },
            yFmt: yFmt,
            xLabel: narrow ? 'Interruption chance per part' : 'Chance of an interruption with each part placed',
            title: 'Part-placements per watch for Tempus and Hora as the interruption chance rises, on a logarithmic scale'
        });
        kit.svg('text', { x: narrow ? -58 : -70, y: -16, class: 't-fg', text: 'Placements per watch (log scale)' }, P.g);
        var tPath = kit.svg('path', { class: 'f-none s-bad sw-3' }, P.g);
        var hPath = kit.svg('path', { class: 'f-none s-accent sw-3' }, P.g);
        var marker = kit.svg('line', { class: 's-muted sw-1 dash', y1: 0, y2: P.h }, P.g);
        var tDot = kit.svg('circle', { r: 6, class: 'f-bad' }, P.g);
        var hDot = kit.svg('circle', { r: 6, class: 'f-accent' }, P.g);
        var tLabel = kit.svg('text', { class: 't-fg', 'text-anchor': 'end', text: 'Tempus, all at once' }, P.g);
        var hLabel = kit.svg('text', { class: 't-fg', 'text-anchor': 'end', text: 'Hora, in pieces' }, P.g);

        function ly(v) { return P.y(Math.min(24, Math.max(2, Math.log10(Math.max(v, 100))))); }

        /* ---------- one working day, simulated ---------- */
        var runBtn = kit.button('Run again', function () {
            state.seed += 1;
            simulate(true);
        });
        var sT = kit.readout('Tempus finished');
        var sH = kit.readout('Hora finished');
        var sB = kit.readout('Tempus’s best run');
        var seedNote = kit.el('p', { class: 'explorable-note' });
        var S = kit.plot({
            width: W, height: narrow ? 240 : 220, margin: { top: 30, right: 16, bottom: 44, left: narrow ? 52 : 78 },
            x: [0, 8], y: [0, 1000],
            xTicks: narrow ? [0, 2, 4, 6, 8] : [0, 1, 2, 3, 4, 5, 6, 7, 8], yTicks: narrow ? [0, 500, 1000] : [0, 250, 500, 750, 1000],
            xFmt: function (v) { return v + ' h'; }, yFmt: function (v) { return K.fmt.num(v); },
            xLabel: narrow ? 'Hours into the day' : 'Hours into an eight-hour day, one placement a second',
            title: 'Parts held in Tempus’s unfinished watch through one simulated day, with the moments Hora finished a watch'
        });
        kit.svg('line', { x1: 0, x2: S.w, y1: S.y(1000), y2: S.y(1000), class: 's-muted sw-1 dash' }, S.g);
        kit.svg('text', { x: narrow ? -44 : -70, y: -16, class: 't-fg', text: 'Parts in Tempus’s watch' }, S.g);
        var comb = kit.svg('path', { class: 'f-none s-bad sw-1' }, S.g);
        var doneMarks = kit.svg('g', {}, S.g);

        function simulate(say) {
            var rnd = kit.rng(state.seed * 7919 + 17);
            var p = state.p, buckets = narrow ? 160 : 320, per = DAY / buckets, peaks = new Array(buckets), i;
            for (i = 0; i < buckets; i++) peaks[i] = 0;
            /* Tempus */
            var cur = 0, tDone = 0, best = 0, t;
            for (t = 0; t < DAY; t++) {
                if (rnd() < p) { cur = 0; continue; }
                cur += 1;
                if (cur > best) best = cur;
                var b = Math.floor(t / per);
                if (cur > peaks[b]) peaks[b] = cur;
                if (cur === PARTS) { tDone += 1; cur = 0; }
            }
            /* Hora: all first-level assemblies, then the second level, and so on */
            var seq = [];
            plan(state.k, PARTS).forEach(function (l) { l.forEach(function (s) { if (s > 1) seq.push(s); }); });
            var idx = 0, held = 0, hDone = 0, finishes = [];
            for (t = 0; t < DAY; t++) {
                if (rnd() < p) { held = 0; continue; }
                held += 1;
                if (held === seq[idx]) {
                    held = 0; idx += 1;
                    if (idx === seq.length) { hDone += 1; idx = 0; finishes.push(t); }
                }
            }
            /* draw */
            var d = '';
            for (i = 0; i < buckets; i++) {
                if (!peaks[i]) continue;
                var x = S.x((i + 0.5) * per / 3600);
                d += 'M' + x.toFixed(1) + ',' + S.h + 'V' + S.y(peaks[i]).toFixed(1);
            }
            comb.setAttribute('d', d);
            kit.clear(doneMarks);
            finishes.forEach(function (tt) {
                kit.svg('circle', { cx: S.x(tt / 3600).toFixed(1), cy: S.y(1000), r: 4, class: 'f-accent' }, doneMarks);
            });
            sT.set(tDone + (tDone === 1 ? ' watch' : ' watches'), tDone ? '' : 'alert');
            sH.set(hDone + (hDone === 1 ? ' watch' : ' watches'), hDone ? 'good' : '');
            sB.set(K.fmt.num(best) + ' parts');
            seedNote.textContent = 'Run ' + state.seed + '. Red lines: the most parts Tempus held at once in each slice of the day, out of the 1,000 a watch needs. Green dots on the dashed line: each watch Hora finished.';
            if (say) {
                announce.textContent = 'Simulated day, run ' + state.seed + ': Tempus finished ' + tDone + ', and his longest run reached ' +
                    K.fmt.num(best) + ' of 1,000 parts. Hora finished ' + hDone + '.';
            }
        }

        function update(say) {
            var p = state.p, k = state.k;
            var levels = plan(k, PARTS);
            var T = cost(PARTS, p), H = planCost(levels, p), ratio = T / H;
            rT.set(big(T), 'alert');
            rH.set(big(H), 'good');
            rX.set(times(ratio));
            rA.set(countAssemblies(levels) + ' in ' + levels.length + (levels.length === 1 ? ' level' : ' levels'));
            timeNote.textContent = 'At one placement a second, Tempus needs about ' + duration(T) +
                ' of work per watch, restarts included; Hora needs about ' + duration(H) + '.';

            /* curves */
            var tp = [], hp = [], n = 120, j;
            for (j = 0; j <= n; j++) {
                var pp = 0.001 + (0.049 * j) / n;
                tp.push([P.x(pp), ly(cost(PARTS, pp))]);
                hp.push([P.x(pp), ly(planCost(levels, pp))]);
            }
            tPath.setAttribute('d', kit.line(tp));
            hPath.setAttribute('d', kit.line(hp));
            var xm = P.x(p);
            marker.setAttribute('x1', xm); marker.setAttribute('x2', xm);
            tDot.setAttribute('cx', xm); tDot.setAttribute('cy', ly(T));
            hDot.setAttribute('cx', xm); hDot.setAttribute('cy', ly(H));
            /* put Tempus's label just left of where his curve crosses 10^18 */
            var pc = 0.001;
            while (pc < 0.05 && Math.log10(cost(PARTS, pc)) < 18) pc += 0.0005;
            tLabel.setAttribute('x', P.x(pc) - 22); tLabel.setAttribute('y', P.y(18) - 6);
            hLabel.setAttribute('x', P.w - 4); hLabel.setAttribute('y', ly(planCost(levels, 0.05)) - 12);

            if (say) {
                announce.textContent = 'At ' + chanceText(p) + ' per part, with sub-assemblies of ' + k + ', Tempus needs about ' + big(T) +
                    ' placements per watch and Hora about ' + big(H) + ': Tempus takes ' + times(ratio) + ' as long.';
            }
            simulate(false);
        }

        [pSlider, kSlider].forEach(function (s) {
            s.input.addEventListener('change', function () { update(true); });
        });

        kit.append(live, [
            kit.el('div', { class: 'controls' }, [pSlider.node, kSlider.node]),
            kit.el('div', { class: 'readouts' }, [rT.node, rH.node, rX.node, rA.node]),
            timeNote,
            P.svg,
            kit.el('p', { class: 'explorable-note', text: 'Red: Tempus builds all 1,000 parts at once. Green: Hora builds in stable sub-assemblies of the size you set. The dashed line marks the interruption chance you chose. The scale is logarithmic: 1,000, then 1 million, then 1 billion, each a thousand times the last.' }),
            kit.el('p', { class: 'explorable-title', text: 'One working day' }),
            kit.el('div', { class: 'button-row' }, [runBtn]),
            kit.el('div', { class: 'readouts' }, [sT.node, sH.node, sB.node]),
            S.svg,
            seedNote,
            announce
        ]);
        update(false);
    });
})();
