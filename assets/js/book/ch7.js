/* ch7.js: Chapter 7 (Signposts) explorables. Classic IIFE; registers with BookKit only. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* SIM-START */
    function erlangC(c, a) {
        var term = 1, sum = 1;                    /* k = 0 */
        for (var k = 1; k < c; k++) { term *= a / k; sum += term; }
        var top = term * a / c * (c / (c - a));   /* a^c / c! * c/(c-a) */
        return top / (sum + top);
    }
    function exact(c, rho, ts) {
        var C = erlangC(c, c * rho);
        var poolMean = C / (c * (1 - rho)) * ts;
        var poolP90 = C <= 0.1 ? 0 : Math.log(C / 0.1) / (c * (1 - rho)) * ts;
        var laneMean = rho / (1 - rho) * ts;
        var laneP90 = rho <= 0.1 ? 0 : Math.log(rho / 0.1) / (1 - rho) * ts;
        return { C: C, poolMean: poolMean, poolP90: poolP90, laneMean: laneMean, laneP90: laneP90,
            poolTail: function (t) { return C * Math.exp(-c * (1 - rho) * t / ts); },
            laneTail: function (t) { return rho * Math.exp(-(1 - rho) * t / ts); } };
    }
    /* Shoppers arrive at random (Poisson) at c × rho / ts per minute; each takes an exponential time, mean ts.
       The same shoppers, with the same arrival times and the same till times, are run through each set-up. */
    function shoppers(seed, n, c, rho, ts, rngMaker) {
        var r = rngMaker(seed), t = 0, arr = new Float64Array(n), svc = new Float64Array(n);
        var lam = c * rho / ts;
        for (var i = 0; i < n; i++) { t += r.exp(lam); arr[i] = t; svc[i] = r.exp(1 / ts); }
        return { arr: arr, svc: svc, n: n, c: c, seed: seed };
    }
    function runPooled(S) {
        var c = S.c, n = S.n, free = new Float64Array(c), start = new Float64Array(n), srv = new Int8Array(n);
        for (var i = 0; i < n; i++) {
            var k = 0;
            for (var j = 1; j < c; j++) if (free[j] < free[k]) k = j;
            var s = Math.max(S.arr[i], free[k]);
            start[i] = s; srv[i] = k; free[k] = s + S.svc[i];
        }
        return { start: start, lane: srv, quicker: null };
    }
    /* policy 'random': pick a line at random; 'shortest': the line with fewest people in it (ties at random).
       Nobody switches. quicker[i] = 1 if, at the moment shopper i joined, some other line would have got
       them to a till sooner (worked out from the work already in each line). */
    function runLanes(S, policy, rngMaker) {
        var c = S.c, n = S.n, r = rngMaker(S.seed + 7919);
        var free = new Float64Array(c), start = new Float64Array(n), lane = new Int8Array(n), quicker = new Uint8Array(n);
        var ends = []; for (var q = 0; q < c; q++) ends.push([]);
        var heads = new Int32Array(c);
        for (var i = 0; i < n; i++) {
            var t = S.arr[i], k;
            if (policy === 'shortest') {
                var best = Infinity, ties = [];
                for (var j = 0; j < c; j++) {
                    while (heads[j] < ends[j].length && ends[j][heads[j]] <= t) heads[j]++;
                    var cnt = ends[j].length - heads[j];
                    if (cnt < best) { best = cnt; ties = [j]; } else if (cnt === best) ties.push(j);
                }
                k = ties.length === 1 ? ties[0] : ties[Math.floor(r() * ties.length)];
            } else {
                k = Math.floor(r() * c);
            }
            var mine = Math.max(0, free[k] - t), other = Infinity;
            for (var m = 0; m < c; m++) if (m !== k) other = Math.min(other, Math.max(0, free[m] - t));
            quicker[i] = other < mine ? 1 : 0;
            var s = Math.max(t, free[k]);
            start[i] = s; lane[i] = k; free[k] = s + S.svc[i];
            ends[k].push(free[k]);
        }
        return { start: start, lane: lane, quicker: quicker };
    }
    function summarise(S, R, warm) {
        var n = S.n, w = [], sum = 0, over = 0, quick = 0, waited = 0, minLater = Infinity;
        var overtaken = new Uint8Array(n);
        for (var i = n - 1; i >= 0; i--) { overtaken[i] = minLater < R.start[i] ? 1 : 0; if (R.start[i] < minLater) minLater = R.start[i]; }
        for (var i2 = warm; i2 < n; i2++) {
            var wt = R.start[i2] - S.arr[i2];
            w.push(wt); sum += wt; if (wt > 1e-9) waited++;
            over += overtaken[i2]; if (R.quicker) quick += R.quicker[i2];
        }
        w.sort(function (a, b) { return a - b; });
        var m = w.length;
        return { mean: sum / m, p90: w[Math.floor(0.9 * m)], p50: w[Math.floor(0.5 * m)], max: w[m - 1],
            waited: waited / m, overtaken: over / m, quicker: R.quicker ? quick / m : null, waits: w };
    }
    /* SIM-END */

    var TS = 2, N = 60000, WARM = 3000, SEED0 = 20261016;

    function upperBound(a, v) { var lo = 0, hi = a.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (a[mid] <= v) lo = mid + 1; else hi = mid; } return lo; }
    function mins(v) { return v.toFixed(1); }
    function pct(v) { return Math.round(v * 100) + '%'; }

    K.register('ch7-other-lane', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var state = { c: 4, rho: 0.85, policy: 'random', seed: SEED0, runs: 0 };
        var res = null;
        var moment = { t: 0, you: 0, t0: 0, t1: 0, speed: 1 };
        var timer = 0;
        /* Narrow screens get a narrower drawing, so the text in it stays readable. */
        function widthNow() { return (fig.clientWidth || 640) < 560 ? 360 : 640; }
        var W = widthNow();

        /* ---------- controls ---------- */
        var sC = kit.slider({ id: 'ch7-tills', label: 'Checkouts', min: 2, max: 6, step: 1, value: 4,
            format: function (v) { return v + ' tills'; }, onInput: function (v) { state.c = v; schedule(); } });
        var sR = kit.slider({ id: 'ch7-busy', label: 'How busy each till is', min: 70, max: 95, step: 1, value: 85,
            format: function (v) { return v + '%'; }, onInput: function (v) { state.rho = v / 100; schedule(); } });
        var sel = kit.el('select', { id: 'ch7-pick' }, [
            kit.el('option', { value: 'random', text: 'pick a line at random' }),
            kit.el('option', { value: 'shortest', text: 'pick the shortest line' })
        ]);
        var selNode = kit.el('div', { class: 'control' }, [
            kit.el('label', { for: 'ch7-pick' }, [kit.el('span', { text: 'In the moment below, shoppers in separate lines' })]),
            sel,
            kit.el('span', { class: 'hint', text: 'The table always shows both ways of choosing.' })
        ]);
        sel.addEventListener('change', function () { state.policy = sel.value; pickYou(); drawMoment(); say(momentText()); });
        var controls = kit.el('div', { class: 'controls' }, [sC.node, sR.node, selNode]);

        /* ---------- results table ---------- */
        var cells = {};
        /* Each measure gets its own label row above its three values, so the table needs no label column
           and fits a phone without sideways scrolling. */
        function row(key, label) {
            var tds = ['pool', 'rand', 'short'].map(function (k) { var td = kit.el('td', { class: 'num', text: '–' }); cells[key + ':' + k] = td; return td; });
            return [kit.el('tr', null, [kit.el('th', { scope: 'colgroup', colspan: '3', text: label })]), kit.el('tr', null, tds)];
        }
        var caption = kit.el('caption', { text: '' });
        var table = kit.el('table', null, [
            caption,
            kit.el('thead', null, kit.el('tr', null, [
                kit.el('th', { scope: 'col', class: 'num', text: 'One shared line' }),
                kit.el('th', { scope: 'col', class: 'num', text: 'Separate lines, random' }),
                kit.el('th', { scope: 'col', class: 'num', text: 'Separate lines, shortest' })
            ])),
            kit.el('tbody', null, [].concat(
                row('mean', 'Average wait in minutes (formula in brackets)'),
                row('p90', 'One shopper in ten waits longer than (minutes)'),
                row('over', 'Overtaken by someone who arrived later'),
                row('quick', 'Another line would have been quicker')
            ))
        ]);

        /* ---------- chart: share still waiting after t minutes ---------- */
        var chartBox = kit.el('div');
        var tableWrap = kit.el('div', null, table);
        tableWrap.style.overflowX = 'auto';   /* a scroll container, so a wide table can't widen the explorable */

        /* ---------- the moment in the shop ---------- */
        var mSvg = kit.svg('svg', { class: 'fig-svg', viewBox: '0 0 640 300', role: 'img', 'aria-label': 'One moment in the shop' });
        var clock = kit.readout('Minutes since you arrived');
        var btnStep = kit.button('Step 1 minute', function () { stopPlay(); stepBy(1); }, true);
        var btnBack = kit.button('Back to when you arrive', function () { stopPlay(); moment.t = moment.t0; drawMoment(); say(momentText()); }, true);
        var btnPlay = null, anim = null;
        if (!kit.reducedMotion) {
            btnPlay = kit.button('Play', function () {
                if (anim && anim.running()) { stopPlay(); say(momentText()); return; }
                if (moment.t >= moment.t1) moment.t = moment.t0;
                btnPlay.textContent = 'Pause';
                anim.start();
            });
            anim = kit.loop(fig, function (dt) {
                moment.t = Math.min(moment.t1, moment.t + dt * moment.speed);
                drawMoment();
                if (moment.t >= moment.t1) { btnPlay.textContent = 'Play'; say(momentText()); return false; }
            });
        }
        function stopPlay() { if (anim) { anim.stop(); if (btnPlay) btnPlay.textContent = 'Play'; } }
        function stepBy(m) { moment.t = Math.min(moment.t1, moment.t + m); drawMoment(); say(momentText()); }

        var btnAgain = kit.button('Run again (new shoppers)', function () {
            state.runs += 1; state.seed = SEED0 + state.runs * 7907; stopPlay(); run();
        });
        var btnReset = kit.button('Back to the default run', function () {
            state.runs = 0; state.seed = SEED0; state.c = 4; state.rho = 0.85; state.policy = 'random';
            sC.set(4); sR.set(85); sel.value = 'random'; stopPlay(); run();
        }, true);

        var liveText = kit.live();
        var note = kit.el('p', { class: 'explorable-note' });

        kit.append(live, [
            controls,
            kit.el('div', { class: 'button-row' }, [btnAgain, btnReset]),
            note,
            tableWrap,
            chartBox,
            kit.el('p', { class: 'explorable-note', text: 'One moment in the shop. The same shoppers go through both kinds of line. You are the ringed dot: a shopper whose wait in separate lines is typical for this run (between the middle wait and the one that three in four beat). Orange dots arrived after you and have already reached a till.' }),
            mSvg,
            kit.el('div', { class: 'button-row' }, [btnPlay, btnStep, btnBack]),
            kit.el('div', { class: 'readouts' }, [clock.node]),
            liveText
        ]);

        function say(t) { liveText.textContent = t; }
        function schedule() { stopPlay(); clearTimeout(timer); timer = setTimeout(run, 90); }

        /* ---------- run the model ---------- */
        function run() {
            var c = state.c, rho = state.rho;
            var sh = shoppers(state.seed, N, c, rho, TS, kit.rng);
            var pool = runPooled(sh), rand = runLanes(sh, 'random', kit.rng), short = runLanes(sh, 'shortest', kit.rng);
            res = {
                c: c, rho: rho, sh: sh, pool: pool, rand: rand, short: short, E: exact(c, rho, TS),
                P: summarise(sh, pool, WARM), R: summarise(sh, rand, WARM), J: summarise(sh, short, WARM)
            };
            fillTable(); drawChart(); pickYou(); drawMoment();
            say(summaryText());
        }

        function fillTable() {
            var P = res.P, R = res.R, J = res.J, E = res.E;
            caption.textContent = res.c + ' tills, each ' + Math.round(res.rho * 100) + '% busy, 2 minutes at the till on average, ' +
                N.toLocaleString('en-GB') + ' shoppers' +
                (state.seed === SEED0 && res.c === 4 && Math.round(res.rho * 100) === 85 ? ' (the default run, as in the table without JavaScript)' : state.runs ? ' (new shoppers, run ' + (state.runs + 1) + ')' : '') + '.';
            cells['mean:pool'].textContent = mins(P.mean) + ' (' + mins(E.poolMean) + ')';
            cells['mean:rand'].textContent = mins(R.mean) + ' (' + mins(E.laneMean) + ')';
            cells['mean:short'].textContent = mins(J.mean);
            cells['p90:pool'].textContent = mins(P.p90) + ' (' + mins(E.poolP90) + ')';
            cells['p90:rand'].textContent = mins(R.p90) + ' (' + mins(E.laneP90) + ')';
            cells['p90:short'].textContent = mins(J.p90);
            cells['over:pool'].textContent = pct(P.overtaken);
            cells['over:rand'].textContent = pct(R.overtaken);
            cells['over:short'].textContent = pct(J.overtaken);
            cells['quick:pool'].textContent = 'none';
            cells['quick:rand'].textContent = pct(R.quicker);
            cells['quick:short'].textContent = pct(J.quicker);
            note.textContent = 'With ' + res.c + ' lines picked at random, your own line is the quickest only about one time in ' + res.c +
                ', so another line would have been quicker for up to ' + pct(1 - 1 / res.c) + ' of shoppers; this run gives ' + pct(R.quicker) + '.';
        }

        function drawChart() {
            kit.clear(chartBox);
            var E = res.E;
            var xmax = Math.max(10, Math.ceil(E.laneP90 * 1.4 / 5) * 5);
            var narrow = W < 640;
            var p = kit.plot({ width: W, height: narrow ? 260 : 300, x: [0, xmax], xTicks: kit.ticks(0, xmax, narrow ? 4 : 6), y: [0, 1], yFmt: function (v) { return Math.round(v * 100) + '%'; },
                xLabel: 'Minutes waiting before reaching a till', yLabel: 'Shoppers still waiting',
                title: 'Share of shoppers still waiting after each number of minutes, for the three set-ups, with the formulas as dashed lines' });
            function surv(w) {
                var pts = [], m = w.length;
                for (var i = 0; i <= 160; i++) { var t = xmax * i / 160; pts.push([p.x(t), p.y((m - upperBound(w, t)) / m)]); }
                return pts;
            }
            function formula(f) {
                var pts = [];
                for (var i = 0; i <= 160; i++) { var t = xmax * i / 160; pts.push([p.x(t), p.y(Math.min(1, f(Math.max(t, 1e-9))))]); }
                return pts;
            }
            kit.svg('path', { d: kit.line(formula(E.laneTail)), class: 'f-none s-brand sw-1 dash' }, p.g);
            kit.svg('path', { d: kit.line(formula(E.poolTail)), class: 'f-none s-accent sw-1 dash' }, p.g);
            kit.svg('path', { d: kit.line(surv(res.R.waits)), class: 'f-none s-brand sw-3' }, p.g);
            kit.svg('path', { d: kit.line(surv(res.J.waits)), class: 'f-none s-warn sw-2' }, p.g);
            kit.svg('path', { d: kit.line(surv(res.P.waits)), class: 'f-none s-accent sw-3' }, p.g);
            var lx = p.w - (narrow ? 150 : 230), ly = 8;
            var names = narrow ? ['Shared line', 'Separate, at random', 'Separate, shortest', 'Formula'] : ['One shared line', 'Separate lines, at random', 'Separate lines, shortest picked', 'Formula'];
            [['s-accent sw-3', names[0]], ['s-brand sw-3', names[1]], ['s-warn sw-2', names[2]], ['s-muted sw-1 dash', names[3]]].forEach(function (L, i) {
                kit.svg('line', { x1: lx, x2: lx + 26, y1: ly + i * 18, y2: ly + i * 18, class: L[0] }, p.g);
                kit.svg('text', { x: lx + 32, y: ly + i * 18 + 4, class: 't-fg', text: L[1] }, p.g);
            });
            chartBox.appendChild(p.svg);
        }

        /* ---------- the moment ---------- */
        function lanesRun() { return state.policy === 'shortest' ? res.short : res.rand; }
        function lanesSum() { return state.policy === 'shortest' ? res.J : res.R; }
        function pickYou() {
            var L = lanesRun(), S = lanesSum(), arr = res.sh.arr, w = S.waits, m = w.length;
            var lo = w[Math.floor(0.5 * m)], hi = w[Math.floor(0.75 * m)];
            var you = WARM + 500;
            for (var i = WARM + 500; i < res.sh.n - 1; i++) {
                var wt = L.start[i] - arr[i];
                if (wt >= lo && wt <= hi && wt > 0.05) { you = i; break; }
            }
            moment.you = you;
            moment.t0 = arr[you];
            var endL = L.start[you] + res.sh.svc[you], endP = res.pool.start[you] + res.sh.svc[you];
            moment.t1 = Math.max(endL, endP) + 1;
            moment.t = moment.t0;
            moment.speed = Math.max(1, (moment.t1 - moment.t0) / 9);
        }
        function youState(run, T) {
            var i = moment.you, s = run.start[i], e = s + res.sh.svc[i], a = res.sh.arr[i];
            if (T < s) return { text: 'You: waiting, ' + mins(T - a) + ' min so far', waiting: true };
            if (T < e) return { text: 'You: at a till after ' + mins(s - a) + ' min', waiting: false };
            return { text: 'You: done, after waiting ' + mins(s - a) + ' min', waiting: false };
        }
        function overtakers(run, T) {
            var i = moment.you, arr = res.sh.arr, sYou = run.start[i], n = 0;
            for (var j = i + 1; j < res.sh.n && arr[j] <= T; j++) if (run.start[j] <= T && run.start[j] < sYou) n++;
            return n;
        }
        function drawMoment() {
            if (!res) return;
            var c = res.c, T = moment.t, arr = res.sh.arr, svc = res.sh.svc, you = moment.you;
            var rowH = 26, top = 46, panelH = top + c * rowH, gap = 18, H = panelH * 2 + gap + 4;
            var tillX = W - 74, qx = tillX - 30, maxDots = Math.floor((qx - 44) / 14) + 1;
            kit.clear(mSvg);
            mSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
            var hi = upperBound(arr, T) - 1, lo = Math.max(0, hi - 5000);
            var L = lanesRun();
            panel(0, 'One shared line', res.pool, true);
            panel(panelH + gap, 'Separate lines, ' + (state.policy === 'shortest' ? 'shortest picked' : 'picked at random'), L, false);
            clock.set(mins(Math.max(0, T - moment.t0)));
            mSvg.setAttribute('aria-label', momentText());

            function dotClass(i, run, atTill, shared) {
                if (i === you) return 'f-accent s-fg sw-2';
                if (!shared && arr[i] > arr[you] && atTill && run.start[i] < run.start[you]) return 'f-warn';
                return atTill ? 'f-brand' : 'f-muted';
            }
            function panel(y0, title, run, shared) {
                var ys = youState(run, T);
                kit.svg('text', { x: 4, y: y0 + 16, class: 't-strong', text: title }, mSvg);
                var extra = shared ? '' : ' · overtaken by ' + overtakers(run, T);
                kit.svg('text', { x: 4, y: y0 + 34, class: 't-fg', text: ys.text + extra }, mSvg);
                var queues = [], till = [];
                for (var k = 0; k < c; k++) { queues.push([]); till.push(-1); }
                for (var i = lo; i <= hi; i++) {
                    var s = run.start[i];
                    if (s + svc[i] <= T) continue;
                    if (s > T) queues[shared ? 0 : run.lane[i]].push(i); else till[run.lane[i]] = i;
                }
                for (var k2 = 0; k2 < c; k2++) {
                    var yr = y0 + top + k2 * rowH;
                    kit.svg('rect', { x: tillX, y: yr, width: 66, height: rowH - 6, rx: 4, class: 'f-card s-line sw-1' }, mSvg);
                    kit.svg('text', { x: tillX + 46, y: yr + 14, 'text-anchor': 'middle', class: 't-small', text: 'till ' + (k2 + 1) }, mSvg);
                    if (till[k2] >= 0) kit.svg('circle', { cx: tillX + 14, cy: yr + 10, r: 7, class: dotClass(till[k2], run, true, shared) }, mSvg);
                }
                var rowsQ = shared ? 1 : c;
                for (var q = 0; q < rowsQ; q++) {
                    var yq = shared ? y0 + top + (c * rowH - 6) / 2 : y0 + top + q * rowH + 10;
                    if (shared) for (var f = 0; f < c; f++) kit.svg('line', { x1: tillX - 20, y1: yq, x2: tillX, y2: y0 + top + f * rowH + 10, class: 's-grid sw-1' }, mSvg);
                    var list = queues[q].slice(0, maxDots);
                    /* keep "you" visible when the line is longer than the drawing */
                    if (queues[q].length > maxDots && queues[q].indexOf(you) >= maxDots) list[maxDots - 1] = you;
                    for (var d = 0; d < list.length; d++) {
                        kit.svg('circle', { cx: qx - d * 14, cy: yq, r: 5.5, class: dotClass(list[d], run, false, shared) }, mSvg);
                    }
                    if (queues[q].length > maxDots) {
                        kit.svg('text', { x: qx - maxDots * 14 + 4, y: yq + 4, 'text-anchor': 'end', class: 't-small', text: '+' + (queues[q].length - maxDots) }, mSvg);
                    }
                }
            }
        }
        function momentText() {
            if (!res) return '';
            var T = moment.t, P = youState(res.pool, T), Ls = youState(lanesRun(), T);
            return 'Minute ' + mins(Math.max(0, T - moment.t0)) + ' after you arrive. One shared line: ' + P.text.replace('You: ', 'you are ') +
                '. Separate lines: ' + Ls.text.replace('You: ', 'you are ') + ', and ' + overtakers(lanesRun(), T) +
                ' people who arrived after you have reached a till before you.';
        }
        function summaryText() {
            return res.c + ' tills, each ' + Math.round(res.rho * 100) + '% busy. Average wait with one shared line ' + mins(res.P.mean) +
                ' minutes (formula ' + mins(res.E.poolMean) + '); separate lines picked at random ' + mins(res.R.mean) + ' (formula ' + mins(res.E.laneMean) +
                '); separate lines, shortest picked, ' + mins(res.J.mean) + '. Another line would have been quicker for ' + pct(res.R.quicker) +
                ' of shoppers picking at random and ' + pct(res.J.quicker) + ' picking the shortest; in the shared line nobody is overtaken.';
        }

        run();
        window.addEventListener('resize', function () {
            var w = widthNow();
            if (w !== W && res) { W = w; drawChart(); drawMoment(); }
        });
    });
})();
