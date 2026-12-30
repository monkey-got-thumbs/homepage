/* ch5.js: Chapter 5 explorables (Core, edge, penumbra, and the dragon).
   ch5-readings: nine statements about the sign-off queue, placed in the context bubble by readings,
                 or plotted as truth against readings.
   ch5-kingman:  the core waiting curve, ρ/(1 − ρ), against Kingman's approximation with variability.
   Classic IIFE; registers with BookKit only. Statement data is generated from the same model
   as the static figure (book-build scratch gen.py), so the default view matches it. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /*GEN:statements*/
var STATEMENTS = [
 {
  "n": 1,
  "label": "The formula",
  "ring": "core",
  "status": "established",
  "a": "1",
  "text": "With one sign-off desk, drafts arriving at random and sign-offs of random length averaging an hour, the average wait before sign-off is ρ/(1 − ρ) hours: 4 hours at 80% busy.",
  "readings": [
   "Under exactly those assumptions, the long-run average wait is the desk’s busy time divided by its idle time, in hours."
  ],
  "why": "One reading, held, and the strongest true claim in the bubble. Everything else is placed by its distance from this.",
  "x": 240.0,
  "y": 239.0
 },
 {
  "n": 2,
  "label": "Variability",
  "ring": "edge",
  "status": "established",
  "a": "1.1",
  "text": "How long drafts wait depends on how uneven the arrivals and sign-offs are, as well as on how busy the desk is.",
  "readings": [
   "Precisely: the core’s wait multiplied by (ca² + cs²)/2, Kingman’s approximation, which is exact when drafts arrive at random.",
   "Loosely: smoothing the work shortens the wait without adding a doctor."
  ],
  "why": "True, with conditions attached. The extra 0.1 is the cases it handles: sign-offs that all take an hour, drafts that arrive in bursts.",
  "x": 199.2,
  "y": 204.7
 },
 {
  "n": 3,
  "label": "Ward size",
  "ring": "edge",
  "status": "established",
  "a": "1.1",
  "text": "A 10-bed unit and a 200-bed hospital at the same 85% occupancy are not equally safe.",
  "readings": [
   "In an idealised model, the 10-bed unit is full about a third of the time and the 200-bed hospital about once in 400 arrivals.",
   "No single occupancy figure can be a safe target for every ward."
  ],
  "why": "True, and it carries the edge case that broke the 85% rule: size.",
  "x": 280.8,
  "y": 204.7
 },
 {
  "n": 4,
  "label": "“Exponentially”",
  "ring": "fringe",
  "status": "refuted",
  "a": "–",
  "text": "Queues grow exponentially as the desk gets busier.",
  "readings": [
   "Literally: the wait follows an exponential curve. False: it follows ρ/(1 − ρ), which has no ceiling at 100% busy.",
   "Loosely: the wait climbs much faster than you would guess. Fair, and better said without the word."
  ],
  "why": "Printed by a respected practitioner and displaced by the arithmetic. It allows few readings and is no longer held, so it sits in the fringe.",
  "x": 161.1,
  "y": 200.7
 },
 {
  "n": 5,
  "label": "Erlang’s 85%",
  "ring": "fringe",
  "status": "refuted",
  "a": "–",
  "text": "The 85% bed-occupancy rule comes from Erlang.",
  "readings": [
   "The figure was derived by A. K. Erlang. It was not: it comes from one simulated 200-bed hospital, published in 1999."
  ],
  "why": "A precise attribution that was held in print and has been displaced. It has one reading, but it is no longer held, so it drops into the fringe however few readings it allows.",
  "x": 318.9,
  "y": 200.7
 },
 {
  "n": 6,
  "label": "The other lane",
  "ring": "penumbra",
  "status": "contested",
  "a": "–",
  "text": "The other lane is always faster.",
  "readings": [
   "You notice being overtaken more than overtaking, so it only feels faster (Redelmeier and Tibshirani).",
   "Slow lanes hold more cars, so you are more likely to be in one, and the other lane often is faster (Bostrom).",
   "At this particular junction or till, one lane really is quicker.",
   "A grumble about luck, with no claim in it at all."
  ],
  "why": "An anecdote with four readings. Experts now argue over two of them, which is why its label says contested.",
  "x": 115.8,
  "y": 194.7
 },
 {
  "n": 7,
  "label": "Fridays",
  "ring": "penumbra",
  "status": "hearsay",
  "a": "–",
  "text": "Never discharge on a Friday.",
  "readings": [
   "Friday discharges come back after the weekend.",
   "Nobody is around at the weekend to sort out problems.",
   "Friday sign-offs get rushed.",
   "It is bad luck."
  ],
  "why": "Tomasz gives a different reason each time he tells it, and nobody has pinned any of them down.",
  "x": 167.9,
  "y": 134.7
 },
 {
  "n": 8,
  "label": "Houston",
  "ring": "penumbra",
  "status": "hearsay",
  "a": "–",
  "text": "An airport stopped baggage complaints by making passengers walk further to the carousel.",
  "readings": [
   "Occupied time feels shorter than empty time.",
   "Complaints measure boredom, not minutes.",
   "Airports manage passengers, not bags.",
   "Walking is the cure for waiting."
  ],
  "why": "Retold everywhere, never dated, with no named official and no airport record. Hearsay.",
  "x": 312.1,
  "y": 134.7
 },
 {
  "n": 9,
  "label": "Tea",
  "ring": "beyond",
  "status": "established",
  "a": "1",
  "text": "A porter with no time for his tea is a porter you’ll wait all day for.",
  "readings": [
   "A server with no idle time makes a wait with no ceiling: the formula, word for word.",
   "Porters deserve their breaks.",
   "Hire more porters.",
   "Busy people are slow people.",
   "Don’t ask busy people for things.",
   "It is a joke about tea."
  ],
  "why": "a = 1: the same fact as the core. But it allows six readings, so it sits outside the penumbra. This is the dragon.",
  "x": 360.1,
  "y": 96.3
 }
];
/*/GEN:statements*/

    var STATUS_STROKE = { established: 's-good', contested: 's-warn', hearsay: 's-brand', refuted: 's-bad' };
    var RING_NAME = { core: 'sits in the core', edge: 'sits at the edge', fringe: 'sits in the fringe', penumbra: 'sits in the penumbra', beyond: 'sits beyond the penumbra' };

    /* ------------------------------------------------------------ ch5-readings */
    K.register('ch5-readings', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var CX = 240, CY = 250;
        var R = { core: 40, edge: 82, fringe: 104, penumbra: 168, beyond: 222 };
        var MID = { core: 22, edge: 61, fringe: 93, penumbra: 136, beyond: 195 };
        var ROWS = ['established', 'contested', 'hearsay', 'refuted'];
        var ROW_Y = { established: 48, contested: 102, hearsay: 156, refuted: 210 };
        function gridX(n) { return 118 + (Math.min(n, 6) - 1) * 64; }
        var JITTER = { 2: -13, 3: 13, 7: -13, 8: 13 };

        var view = 'bubble';
        var selected = null;
        var narrow = (fig.clientWidth || 640) < 560;
        var DOT_R = narrow ? 12 : 10;
        var NUM_CLASS = narrow ? 't-big' : 't-strong t-small';
        var NUM_DY = narrow ? 6.5 : 4.5;

        /* controls */
        var bBubble = kit.button('The bubble', function () { setView('bubble'); });
        var bGrid = kit.button('Truth against readings', function () { setView('grid'); }, true);
        bBubble.setAttribute('aria-pressed', 'true');
        bGrid.setAttribute('aria-pressed', 'false');
        var viewRow = kit.el('div', { class: 'button-row', role: 'group', 'aria-label': 'View' }, [bBubble, bGrid]);

        /* svg */
        var svg = kit.svg('svg', { class: 'plot', viewBox: '14 8 452 292', role: 'img', 'aria-label': 'Nine statements about the sign-off queue, placed by readings and coloured by status' });
        var gRings = kit.svg('g', {}, svg);
        var gGrid = kit.svg('g', {}, svg);
        var gDots = kit.svg('g', {}, svg);

        function half(r) { return 'M' + (CX - r) + ',' + CY + ' A' + r + ',' + r + ' 0 0 1 ' + (CX + r) + ',' + CY + ' Z'; }
        kit.svg('path', { d: 'M' + (CX - R.beyond) + ',' + CY + ' A' + R.beyond + ',' + R.beyond + ' 0 0 1 ' + (CX + R.beyond) + ',' + CY, class: 'f-none s-line sw-1 dash' }, gRings);
        [['penumbra', 'f-brand', 0.16], ['fringe', 'f-bad', 0.22], ['edge', 'f-warn', 0.18], ['core', 'f-good', 0.34]].forEach(function (b) {
            kit.svg('path', { d: half(R[b[0]]), class: b[1] + ' s-line sw-1', 'fill-opacity': b[2] }, gRings);
        });
        kit.svg('line', { x1: CX - R.beyond - 6, y1: CY, x2: CX + R.beyond + 6, y2: CY, class: 's-line sw-1' }, gRings);
        var RING_CLASS = narrow ? 't-big' : 't-fg';
        [['core', CY - 25, narrow ? 't-big' : 't-fg t-small'], ['edge', CY - MID.edge + 4, RING_CLASS], ['fringe', CY - MID.fringe + 4, RING_CLASS], ['penumbra', CY - MID.penumbra + 4, RING_CLASS], ['beyond the penumbra', CY - MID.beyond + 4, RING_CLASS]].forEach(function (t) {
            kit.svg('text', { x: CX, y: t[1], 'text-anchor': 'middle', class: t[2], text: t[0] }, gRings);
        });
        kit.svg('line', { x1: CX + 50, y1: CY + 16, x2: CX + 210, y2: CY + 16, class: 's-fg sw-2' }, gRings);
        kit.svg('polygon', { points: (CX + 208) + ',' + (CY + 10) + ' ' + (CX + 220) + ',' + (CY + 16) + ' ' + (CX + 208) + ',' + (CY + 22), class: 'f-fg' }, gRings);
        kit.svg('text', { x: CX + 135, y: CY + 40, 'text-anchor': 'middle', class: narrow ? 't-big' : 't-fg', text: 'more readings' }, gRings);

        /* grid view furniture */
        ROWS.forEach(function (r) {
            kit.svg('line', { x1: 96, x2: 462, y1: ROW_Y[r], y2: ROW_Y[r], class: 'gridline' }, gGrid);
            kit.svg('text', { x: 88, y: ROW_Y[r] + 4, 'text-anchor': 'end', class: 't-fg', text: r }, gGrid);
        });
        for (var n = 1; n <= 6; n++) {
            kit.svg('text', { x: gridX(n), y: 240, 'text-anchor': 'middle', text: n === 6 ? '6+' : String(n) }, gGrid);
        }
        kit.svg('text', { x: 290, y: 262, 'text-anchor': 'middle', class: 't-fg', text: 'readings the statement allows →' }, gGrid);
        kit.svg('line', { x1: gridX(1), y1: ROW_Y.established, x2: gridX(6), y2: ROW_Y.refuted, class: 's-muted sw-1 dash' }, gGrid);
        kit.svg('text', { x: 290, y: 18, 'text-anchor': 'middle', class: 't-small', text: 'dashed: if truth and readings were one axis' }, gGrid);
        gGrid.setAttribute('visibility', 'hidden');

        /* dots */
        var halo = kit.svg('circle', { r: narrow ? 17 : 15, class: 'f-none s-accent sw-3', visibility: 'hidden' }, gDots);
        var dots = STATEMENTS.map(function (s) {
            var g = kit.svg('g', { 'data-n': s.n }, gDots);
            var c = kit.svg('circle', { r: DOT_R, class: 'f-card ' + STATUS_STROKE[s.status] + ' sw-3' }, g);
            var t = kit.svg('text', { 'text-anchor': 'middle', class: NUM_CLASS, text: String(s.n) }, g);
            g.addEventListener('click', function () { select(s.n); });
            var d = { s: s, g: g, c: c, t: t, x: s.x, y: s.y };
            place(d, s.x, s.y);
            return d;
        });
        function target(d) {
            if (view === 'bubble') return [d.s.x, d.s.y];
            return [gridX(d.s.readings.length) + (JITTER[d.s.n] || 0), ROW_Y[d.s.status]];
        }
        function place(d, x, y) {
            d.x = x; d.y = y;
            d.c.setAttribute('cx', x.toFixed(1)); d.c.setAttribute('cy', y.toFixed(1));
            d.t.setAttribute('x', x.toFixed(1)); d.t.setAttribute('y', (y + NUM_DY).toFixed(1));
            if (selected === d.s.n) { halo.setAttribute('cx', x.toFixed(1)); halo.setAttribute('cy', y.toFixed(1)); }
        }

        /* statement picker and card */
        var picks = kit.el('div', { class: 'button-row', role: 'group', 'aria-label': 'Statements' });
        var pickButtons = STATEMENTS.map(function (s) {
            var b = kit.button(s.n + ' · ' + s.label, function () { select(s.n); }, true);
            b.setAttribute('aria-pressed', 'false');
            picks.appendChild(b);
            return b;
        });
        var card = kit.el('div', { class: 'readout' });
        var announce = kit.live();

        function renderCard() {
            kit.clear(card);
            if (!selected) {
                card.appendChild(kit.el('p', { class: 'explorable-note', text: 'Pick a statement to see its readings, its status and why it sits where it does.' }));
                return;
            }
            var s = STATEMENTS[selected - 1];
            card.appendChild(kit.el('span', { class: 'label', text: s.n + ' · ' + s.label + ' · ' + RING_NAME[s.ring] }));
            card.appendChild(kit.el('p', { text: '“' + s.text + '”' }));
            var meta = kit.el('p', { class: 'small' }, [
                kit.el('span', { class: 'status status--' + s.status, text: s.status }),
                '  a = ' + (s.a === '–' ? 'not defined (it does not state the core fact)' : s.a) + ' · ' + s.readings.length + (s.readings.length === 1 ? ' reading' : ' readings')
            ]);
            card.appendChild(meta);
            var ol = kit.el('ol', { class: 'small' });
            s.readings.forEach(function (r) { ol.appendChild(kit.el('li', { text: r })); });
            card.appendChild(ol);
            card.appendChild(kit.el('p', { class: 'small muted', text: s.why }));
        }

        function select(n) {
            selected = n;
            pickButtons.forEach(function (b, i) {
                var on = i + 1 === n;
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
                b.classList.toggle('secondary', !on);
            });
            var d = dots[n - 1];
            halo.setAttribute('visibility', 'visible');
            halo.setAttribute('cx', d.x.toFixed(1)); halo.setAttribute('cy', d.y.toFixed(1));
            renderCard();
            var s = d.s;
            announce.textContent = 'Statement ' + s.n + ', ' + s.label + ': ' + s.status + ', ' + s.readings.length + (s.readings.length === 1 ? ' reading' : ' readings') + ', ' + RING_NAME[s.ring] + '.';
        }

        var raf = 0;
        function setView(v) {
            if (v === view) return;
            view = v;
            bBubble.setAttribute('aria-pressed', v === 'bubble' ? 'true' : 'false');
            bGrid.setAttribute('aria-pressed', v === 'grid' ? 'true' : 'false');
            bBubble.classList.toggle('secondary', v !== 'bubble');
            bGrid.classList.toggle('secondary', v !== 'grid');
            gRings.setAttribute('visibility', v === 'bubble' ? 'visible' : 'hidden');
            gGrid.setAttribute('visibility', v === 'grid' ? 'visible' : 'hidden');
            var from = dots.map(function (d) { return [d.x, d.y]; });
            var to = dots.map(target);
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            if (kit.reducedMotion || !window.requestAnimationFrame) {
                dots.forEach(function (d, i) { place(d, to[i][0], to[i][1]); });
            } else {
                var start = 0;
                var step = function (now) {
                    if (!start) start = now;
                    var t = Math.min(1, (now - start) / 500);
                    var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                    dots.forEach(function (d, i) { place(d, from[i][0] + (to[i][0] - from[i][0]) * e, from[i][1] + (to[i][1] - from[i][1]) * e); });
                    raf = t < 1 ? requestAnimationFrame(step) : 0;
                };
                raf = requestAnimationFrame(step);
            }
            announce.textContent = v === 'bubble'
                ? 'The bubble: statements placed by how many readings they allow. The tea saying sits outside the penumbra.'
                : 'Truth against readings: status up the side, readings along the bottom. The tea saying is top right, true with six readings; the refuted claims are bottom left, with one or two.';
        }

        var key = kit.el('p', { class: 'explorable-note' }, ['Ring colour shows each statement’s status: ']);
        ['established', 'contested', 'hearsay', 'refuted'].forEach(function (st, i) {
            if (i) key.appendChild(document.createTextNode(' '));
            key.appendChild(kit.el('span', { class: 'status status--' + st, text: st }));
        });

        renderCard();
        live.appendChild(viewRow);
        live.appendChild(svg);
        live.appendChild(key);
        live.appendChild(picks);
        live.appendChild(card);
        live.appendChild(announce);
    });

    /* ------------------------------------------------------------ ch5-kingman */
    K.register('ch5-kingman', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var st = { rho: 0.8, ca: 1, cs: 0 };
        var YMAX = 40;

        function wait(rho, ca, cs) { return rho / (1 - rho) * (ca * ca + cs * cs) / 2; }
        function hrs(h) {
            if (h === 0) return '0 h';
            if (h < 1) return Math.round(h * 60) + ' min';
            if (h < 100) return (Math.round(h * 10) / 10).toLocaleString('en-GB') + ' h';
            return Math.round(h).toLocaleString('en-GB') + ' h';
        }
        function times(r) {
            if (r === 1) return 'the same';
            if (r === 0) return 'no wait';
            if (Math.abs(r - 0.5) < 1e-9) return 'half';
            return '× ' + (Math.round(r * 100) / 100).toLocaleString('en-GB');
        }

        var sRho = kit.slider({ id: 'ch5-rho', label: 'How busy the desk is', min: 50, max: 97, step: 1, value: 80,
            format: function (v) { return v + '%'; }, hint: 'Utilisation, ρ', onInput: function (v) { st.rho = v / 100; draw(); } });
        var sCa = kit.slider({ id: 'ch5-ca', label: 'Arrival variability, cₐ', min: 0, max: 2, step: 0.1, value: 1,
            format: function (v) { return v.toFixed(1); }, hint: '0 = drafts arrive like clockwork; 1 = at random; 2 = in bursts', onInput: function (v) { st.ca = v; draw(); } });
        var sCs = kit.slider({ id: 'ch5-cs', label: 'Sign-off variability, cₛ', min: 0, max: 2, step: 0.1, value: 0,
            format: function (v) { return v.toFixed(1); }, hint: '0 = every sign-off exactly an hour; 1 = the core’s spread', onInput: function (v) { st.cs = v; draw(); } });

        function preset(ca, cs) { return function () { st.ca = ca; st.cs = cs; sCa.set(ca); sCs.set(cs); draw(); }; }
        var presets = kit.el('div', { class: 'button-row', role: 'group', 'aria-label': 'Presets' }, [
            kit.button('The core: random everything', preset(1, 1), true),
            kit.button('Every sign-off exactly an hour', preset(1, 0), true),
            kit.button('Clockwork drafts and sign-offs', preset(0, 0), true),
            kit.button('Drafts in bursts', preset(2, 1), true)
        ]);

        var rCore = kit.readout('Core (M/M/1)');
        var rEdge = kit.readout('With your variability');
        var rRatio = kit.readout('Compared with the core');
        var readouts = kit.el('div', { class: 'readouts' }, [rCore.node, rEdge.node, rRatio.node]);
        var note = kit.el('p', { class: 'explorable-note' });
        var announce = kit.live();

        var narrow = (fig.clientWidth || 640) < 520;
        var P = kit.plot({
            width: narrow ? 360 : 600, height: narrow ? 290 : 320,
            margin: { top: 14, right: 16, bottom: 46, left: 58 },
            x: [0.5, 0.97], y: [0, YMAX],
            xTicks: [0.5, 0.6, 0.7, 0.8, 0.9], yTicks: [0, 10, 20, 30, 40],
            xFmt: function (v) { return Math.round(v * 100) + '%'; }, yFmt: function (v) { return v + ' h'; },
            xLabel: 'How busy the sign-off desk is', yLabel: 'Average wait before sign-off',
            title: 'Average wait before sign-off against utilisation: the core curve and Kingman’s curve with the chosen variability'
        });
        var guide = kit.svg('line', { class: 's-line sw-1 dash', y1: 0, y2: P.h }, P.g);
        var coreLine = kit.svg('path', { class: 'f-none s-fg sw-2 dash' }, P.g);
        var edgeLine = kit.svg('path', { class: 'f-none s-accent sw-3' }, P.g);
        var coreDot = kit.svg('circle', { r: 5, class: 'f-fg' }, P.g);
        var edgeDot = kit.svg('circle', { r: 5.5, class: 'f-accent' }, P.g);
        var offText = kit.svg('text', { class: 't-accent', 'text-anchor': 'end' }, P.g);
        kit.svg('line', { x1: 12, x2: 40, y1: 12, y2: 12, class: 's-fg sw-2 dash' }, P.g);
        kit.svg('text', { x: 46, y: 16, class: 't-fg', text: 'core (M/M/1)' }, P.g);
        kit.svg('line', { x1: 12, x2: 40, y1: 32, y2: 32, class: 's-accent sw-3' }, P.g);
        kit.svg('text', { x: 46, y: 36, class: 't-fg', text: 'Kingman, your settings' }, P.g);

        function curve(fn) {
            var pts = [], r;
            for (r = 0.5; r <= 0.97 + 1e-9; r += 0.0025) {
                var v = fn(r);
                if (v > YMAX) {
                    var lo = r - 0.0025, hi = r;
                    for (var k = 0; k < 30; k++) { var mid = (lo + hi) / 2; if (fn(mid) > YMAX) hi = mid; else lo = mid; }
                    pts.push([P.x(lo), P.y(YMAX)]);
                    break;
                }
                pts.push([P.x(r), P.y(v)]);
            }
            return kit.line(pts);
        }

        function draw() {
            var core = wait(st.rho, 1, 1);
            var edge = wait(st.rho, st.ca, st.cs);
            var f = (st.ca * st.ca + st.cs * st.cs) / 2;
            coreLine.setAttribute('d', curve(function (r) { return wait(r, 1, 1); }));
            edgeLine.setAttribute('d', curve(function (r) { return wait(r, st.ca, st.cs); }));
            var gx = P.x(st.rho);
            guide.setAttribute('x1', gx); guide.setAttribute('x2', gx);
            coreDot.setAttribute('cx', gx); coreDot.setAttribute('cy', P.y(Math.min(core, YMAX)));
            edgeDot.setAttribute('cx', gx); edgeDot.setAttribute('cy', P.y(Math.min(edge, YMAX)));
            offText.textContent = edge > YMAX ? '↑ ' + hrs(edge) + ' (off the chart)' : '';
            offText.setAttribute('x', gx - 8); offText.setAttribute('y', 56);
            rCore.set(hrs(core), core > 12 ? 'alert' : '');
            rEdge.set(hrs(edge), edge > 12 ? 'alert' : (edge < core ? 'good' : ''));
            rRatio.set(times(f), '');
            var exact = Math.abs(st.ca - 1) < 1e-9;
            note.textContent = exact
                ? 'With random arrivals (cₐ = 1) Kingman’s curve is exact (Pollaczek–Khinchine).'
                : st.ca < 1
                    ? 'With cₐ below 1 the curve is an approximation: best near full load, and a little pessimistic for regular arrivals at low load.'
                    : 'With cₐ above 1 the curve is an approximation, best near full load.';
            announce.textContent = 'At ' + Math.round(st.rho * 100) + '% busy the core says ' + hrs(core) + '; with cₐ = ' + st.ca.toFixed(1) + ' and cₛ = ' + st.cs.toFixed(1) + ' Kingman says ' + hrs(edge) + ': ' + (f === 1 ? 'the same as the core' : f === 0 ? 'no wait at all' : Math.abs(f - 0.5) < 1e-9 ? 'half the core’s wait' : (Math.round(f * 100) / 100).toLocaleString('en-GB') + ' times the core’s wait') + '.';
        }

        live.appendChild(kit.el('div', { class: 'controls' }, [sRho.node, sCa.node, sCs.node]));
        live.appendChild(presets);
        live.appendChild(readouts);
        live.appendChild(P.svg);
        live.appendChild(note);
        live.appendChild(announce);
        draw();
    });
})();
