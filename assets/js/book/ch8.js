/* ch8.js: Chapter 8, Guided sequences. One explorable: Goldratt's matchsticks and dice.
   Classic IIFE; registers with BookKit; no globals. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* SIM-START
       The model. A line of stations. Station 1 has an endless supply. Each round the stations act in order,
       1 to n: each rolls a die (or, in the no-dice mode, moves exactly 3.5) and passes on up to that many
       matches from the pile in front of it. A match can travel the whole line in one round.
       The static figure in the chapter was computed by running exactly this block in Node. */
    var CONSTANT = 3.5;
    function playLine(stations, rounds, buffer, constant, rand) {
        var piles = [], log = [], cum = [0], snapshots = [], delivered = 0, r, i;
        for (i = 0; i < stations; i++) piles.push(i === 0 ? 0 : buffer);
        snapshots.push(piles.slice());
        for (r = 0; r < rounds; r++) {
            var rolls = [], moved = [];
            for (i = 0; i < stations; i++) {
                var cap = constant ? CONSTANT : 1 + Math.floor(rand() * 6);
                var m = i === 0 ? cap : Math.min(cap, piles[i]);
                if (i > 0) piles[i] -= m;
                if (i < stations - 1) piles[i + 1] += m; else delivered += m;
                rolls.push(cap); moved.push(m);
            }
            log.push({ rolls: rolls, moved: moved });
            cum.push(delivered);
            snapshots.push(piles.slice());
        }
        return { delivered: delivered, cum: cum, snapshots: snapshots, log: log };
    }
    function pick(sorted, f) { return sorted[Math.floor(f * (sorted.length - 1))]; }
    function byNumber(a, b) { return a - b; }
    function manyRuns(stations, rounds, buffer, constant, rand, runs) {
        var finals = [], byRound = [], wip = 0, r, k, i;
        for (r = 0; r <= rounds; r++) byRound.push([]);
        for (k = 0; k < runs; k++) {
            var res = playLine(stations, rounds, buffer, constant, rand);
            finals.push(res.delivered);
            for (r = 0; r <= rounds; r++) byRound[r].push(res.cum[r]);
            var last = res.snapshots[rounds];
            for (i = 1; i < last.length; i++) wip += last[i];
        }
        finals.sort(byNumber);
        var total = 0, reach = 0;
        for (k = 0; k < runs; k++) { total += finals[k]; if (finals[k] >= CONSTANT * rounds) reach++; }
        var lo = [], hi = [], avg = [];
        for (r = 0; r <= rounds; r++) {
            var col = byRound[r].sort(byNumber), s = 0;
            for (k = 0; k < runs; k++) s += col[k];
            lo.push(pick(col, 0.05)); hi.push(pick(col, 0.95)); avg.push(s / runs);
        }
        return { mean: total / runs, p5: pick(finals, 0.05), p95: pick(finals, 0.95), wip: wip / runs,
                 reach: reach / runs, lo: lo, hi: hi, avg: avg };
    }
    var RUNS = 2000, SUMMARY_SEED = 8003;
    function runSeed(run) { return 8000 + run; }
    /* SIM-END */

    K.register('ch8-dice-game', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var state = { stations: 5, rounds: 20, buffer: 0, constant: false, run: 1, shown: 20 };
        var result = null, summary = null, player = null, acc = 0;
        var compact = fig.clientWidth < 560, resizeTimer = 0;

        function num(v) { return kit.fmt.num(v, v % 1 ? 1 : 0); }
        function matches(v) { return num(v) + (v === 1 ? ' match' : ' matches'); }

        /* ---------- controls ---------- */
        var sRounds = kit.slider({ id: 'ch8-rounds', label: 'Rounds', min: 10, max: 50, step: 1, value: 20,
            hint: 'The promise is 3.5 × rounds.', onInput: function (v) { state.rounds = v; rebuild(); } });
        var sStations = kit.slider({ id: 'ch8-stations', label: 'Stations', min: 2, max: 10, step: 1, value: 5,
            hint: 'Station 1 never runs out.', onInput: function (v) { state.stations = v; rebuild(); } });
        var sBuffer = kit.slider({ id: 'ch8-buffer', label: 'Starting pile', min: 0, max: 10, step: 1, value: 0,
            format: function (v) { return v + ' per bowl'; }, hint: 'Matches waiting in front of stations 2 onwards.',
            onInput: function (v) { state.buffer = v; rebuild(); } });
        var mode = kit.el('select', { id: 'ch8-mode' }, [
            kit.el('option', { value: 'dice', text: 'Dice: each station moves 1 to 6' }),
            kit.el('option', { value: 'constant', text: 'No dice: each moves exactly 3.5' })
        ]);
        mode.addEventListener('change', function () { state.constant = mode.value === 'constant'; rebuild(); });
        var modeCtl = kit.el('div', { class: 'control' }, [
            kit.el('label', { for: 'ch8-mode' }, [kit.el('span', { text: 'Capacity each round' })]),
            mode,
            kit.el('span', { class: 'hint', text: 'Same average, with or without the luck.' })
        ]);

        var bStep = kit.button('Step one round', stepOnce, true);
        var bPlay = kit.button(kit.reducedMotion ? 'Show every round' : 'Play the rounds', togglePlay, true);
        var bAgain = kit.button('Run again with new dice', runAgain);
        bStep.id = 'ch8-step'; bPlay.id = 'ch8-play'; bAgain.id = 'ch8-again';

        /* ---------- readouts ---------- */
        var rDelivered = kit.readout('Delivered');
        var rPromised = kit.readout('Promised: 3.5 × rounds');
        var rShort = kit.readout('Shortfall');
        var rStuck = kit.readout('Stuck in the piles');
        var rRound = kit.readout('Round');

        var lineBox = kit.el('div');
        var plotBox = kit.el('div');
        var legend = kit.el('p', { class: 'explorable-note', text: 'Green dashed line: the promise, 3.5 matches a round. Blue line: this run. Grey line and shaded band: the average and the middle 90% of 2,000 runs with the same settings.' });
        var wipText = kit.el('p', { class: 'explorable-note' });
        var announce = kit.live();

        kit.append(live, [
            kit.el('div', { class: 'controls' }, [sRounds.node, sStations.node, sBuffer.node, modeCtl]),
            kit.el('div', { class: 'button-row' }, [bStep, bPlay, bAgain]),
            kit.el('div', { class: 'readouts' }, [rDelivered.node, rPromised.node, rShort.node, rStuck.node, rRound.node]),
            lineBox, wipText, plotBox, legend, announce
        ]);

        /* ---------- model runs ---------- */
        function rebuild() {
            stopPlaying();
            result = playLine(state.stations, state.rounds, state.buffer, state.constant, kit.rng(runSeed(state.run)));
            summary = manyRuns(state.stations, state.rounds, state.buffer, state.constant, kit.rng(SUMMARY_SEED), RUNS);
            state.shown = state.rounds;
            draw();
            say(summaryText());
        }
        function runAgain() {
            stopPlaying();
            state.run += 1;
            result = playLine(state.stations, state.rounds, state.buffer, state.constant, kit.rng(runSeed(state.run)));
            state.shown = state.rounds;
            draw();
            say(summaryText());
        }
        function stepOnce() {
            stopPlaying();
            if (state.shown >= state.rounds) state.shown = 0;
            state.shown += 1;
            draw();
            say(roundText(state.shown));
        }
        function togglePlay() {
            if (player && player.running()) { stopPlaying(); say(roundText(state.shown)); return; }
            if (state.shown >= state.rounds) state.shown = 0;
            if (kit.reducedMotion) { state.shown = state.rounds; draw(); say(summaryText()); return; }
            acc = 0;
            bPlay.textContent = 'Pause';
            if (!player) player = kit.loop(fig, tick);
            draw();
            player.start();
        }
        function tick(dt) {
            acc += dt;
            if (acc < 0.28) return true;
            acc = 0;
            state.shown += 1;
            draw();
            if (state.shown >= state.rounds) { bPlay.textContent = 'Play the rounds'; say(summaryText()); return false; }
            return true;
        }
        function stopPlaying() {
            if (player) player.stop();
            bPlay.textContent = kit.reducedMotion ? 'Show every round' : 'Play the rounds';
        }

        /* ---------- words ---------- */
        function say(t) { announce.textContent = t; }
        function summaryText() {
            var promise = CONSTANT * state.rounds;
            var t = 'Run ' + state.run + ': the line delivered ' + matches(result.delivered) + ' in ' + state.rounds +
                ' rounds against ' + num(promise) + ' promised. ';
            if (state.constant) return t + 'Without dice every run is the same, and nothing piles up beyond the starting piles.';
            return t + 'Across ' + kit.fmt.num(RUNS) + ' runs with these settings: average ' + kit.fmt.num(summary.mean, 1) +
                ', and 90% of runs between ' + num(summary.p5) + ' and ' + num(summary.p95) + '.';
        }
        function roundText(k) {
            var e = result.log[k - 1];
            var parts = e.rolls.map(function (roll, i) {
                return i === 0 ? 'station 1 moved ' + num(e.moved[0])
                    : 'station ' + (i + 1) + ' ' + (state.constant ? 'could move ' : 'rolled ') + num(roll) + ', moved ' + num(e.moved[i]);
            });
            return 'Round ' + k + ': ' + parts.join('; ') + '. Delivered so far: ' + num(result.cum[k]) + ' of ' + num(CONSTANT * k) + ' promised.';
        }

        /* ---------- drawing ---------- */
        function draw() {
            var k = state.shown, piles = result.snapshots[k];
            var promise = CONSTANT * k, got = result.cum[k], stuck = 0, big = 1, i;
            for (i = 1; i < piles.length; i++) { stuck += piles[i]; if (piles[i] > piles[big]) big = i; }
            rDelivered.set(num(got), got < promise ? 'alert' : 'good');
            rPromised.set(num(promise));
            rShort.set(promise > 0 ? kit.fmt.pct(Math.max(0, promise - got) / promise) : '–', promise - got > 0.001 ? 'alert' : '');
            rStuck.set(num(stuck));
            rRound.set(k + ' of ' + state.rounds);
            wipText.textContent = 'Piles in front of each station now: ' + piles.slice(1).map(function (p, j) {
                return 'station ' + (j + 2) + ', ' + num(p);
            }).join('; ') + '.';
            bAgain.disabled = state.constant;
            kit.clear(lineBox); lineBox.appendChild(drawLine(piles, big, got));
            kit.clear(plotBox); plotBox.appendChild(drawPlot(k));
        }

        function drawLine(piles, big, got) {
            /* Wide layout for desktop; a narrower viewBox on phones so the labels stay legible. */
            var n = piles.length, W = compact ? 360 : 640, H = 190, base = 150, left = compact ? 64 : 70, right = compact ? 290 : 560;
            var bucket = W - 52;
            var step = (right - left) / Math.max(1, n - 1);
            var top = 0, i, r;
            for (r = 0; r <= state.shown; r++) for (i = 1; i < n; i++) top = Math.max(top, result.snapshots[r][i]);
            var hScale = kit.scale(0, Math.max(10, top), 0, 92);
            var s = kit.svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + H, role: 'img',
                'aria-label': 'The line of stations after round ' + state.shown + ', with the pile of matches waiting in front of each station' });
            kit.svg('line', { x1: compact ? 2 : 20, x2: W - 20, y1: base, y2: base, class: 's-line sw-1' }, s);
            kit.svg('text', { x: compact ? 2 : 22, y: base - 36, class: 't-fg', text: 'endless' }, s);
            kit.svg('text', { x: compact ? 2 : 22, y: base - 20, class: 't-fg', text: 'supply' }, s);
            for (i = 0; i < n; i++) {
                var cx = left + i * step;
                if (i > 0) {
                    var bw = Math.min(26, step * 0.45), px = cx - step / 2, bh = hScale(piles[i]);
                    if (bh > 0) kit.svg('rect', { x: px - bw / 2, y: base - 18 - bh, width: bw, height: bh, rx: 3,
                        class: (i === big && piles[i] > 0 ? 'f-warn' : 'f-info') }, s);
                    kit.svg('text', { x: px, y: base - 24 - bh, 'text-anchor': 'middle', class: 't-fg', text: num(piles[i]) }, s);
                }
                kit.svg('circle', { cx: cx, cy: base, r: Math.min(13, step * 0.42), class: 'f-card s-fg sw-2' }, s);
                kit.svg('text', { x: cx, y: base + 4.5, 'text-anchor': 'middle', class: 't-fg', text: String(i + 1) }, s);
            }
            kit.svg('rect', { x: bucket, y: base - 22, width: 44, height: 34, rx: 6, class: 'f-card s-good sw-2' }, s);
            kit.svg('text', { x: bucket + 22, y: base, 'text-anchor': 'middle', class: 't-fg', text: num(got) }, s);
            kit.svg('text', { x: bucket + 22, y: base + 32, 'text-anchor': 'middle', class: 't-fg', text: 'delivered' }, s);
            kit.svg('text', { x: left, y: base + 32, 'text-anchor': 'middle', text: 'station' }, s);
            if (piles[big] > 0 && n > 2) {
                var bx = left + big * step - step / 2;
                kit.svg('text', { x: bx, y: base - 42 - hScale(piles[big]), 'text-anchor': 'middle', class: 't-fg', text: 'biggest pile' }, s);
            }
            return s;
        }

        function drawPlot(k) {
            var R = state.rounds, promiseEnd = CONSTANT * R;
            var ymax = Math.max(promiseEnd, summary.hi[R], result.cum[R]) * 1.08;
            var p = kit.plot({ width: compact ? 360 : 640, height: compact ? 250 : 300, x: [0, R], y: [0, ymax],
                margin: compact ? { top: 12, right: 12, bottom: 44, left: 52 } : undefined,
                xTicks: compact ? kit.ticks(0, R, 4) : undefined, xLabel: 'Round', yLabel: 'Matches delivered',
                title: 'Matches delivered by round: the promise, this run, and the spread of 2,000 runs' });
            var band = [], r;
            for (r = 0; r <= R; r++) band.push([p.x(r), p.y(summary.hi[r])]);
            for (r = R; r >= 0; r--) band.push([p.x(r), p.y(summary.lo[r])]);
            kit.svg('path', { d: kit.line(band) + 'Z', class: 'f-line s-none' }, p.g);
            var avg = [], run = [];
            for (r = 0; r <= R; r++) avg.push([p.x(r), p.y(summary.avg[r])]);
            kit.svg('path', { d: kit.line(avg), class: 'f-none s-muted sw-2' }, p.g);
            kit.svg('path', { d: kit.line([[p.x(0), p.y(0)], [p.x(R), p.y(promiseEnd)]]), class: 'f-none s-good sw-2 dash' }, p.g);
            for (r = 0; r <= k; r++) run.push([p.x(r), p.y(result.cum[r])]);
            kit.svg('path', { d: kit.line(run), class: 'f-none s-info sw-3' }, p.g);
            kit.svg('circle', { cx: p.x(k), cy: p.y(result.cum[k]), r: 4.5, class: 'f-info' }, p.g);
            return p.svg;
        }

        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                var now = fig.clientWidth < 560;
                if (now !== compact) { compact = now; draw(); }
            }, 150);
        });

        result = playLine(state.stations, state.rounds, state.buffer, state.constant, kit.rng(runSeed(state.run)));
        summary = manyRuns(state.stations, state.rounds, state.buffer, state.constant, kit.rng(SUMMARY_SEED), RUNS);
        draw();
        announce.textContent = summaryText();
    });
})();
