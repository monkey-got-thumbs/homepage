/* ch2.js: Chapter 2, "The benefit of the doubt".
   Explorable ch2-forgiveness: a noisy iterated prisoner's dilemma, played as a round robin.
   Payoffs T=5, R=3, P=1, S=0. Noise = chance that an intended move comes out flipped;
   both players see the move that was actually made. Seeded and repeatable.
   After Wu & Axelrod (1995) and Fudenberg, Rand & Dreber (2012). */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* MODEL START */
    var PAY = { CC: [3, 3], CD: [0, 5], DC: [5, 0], DD: [1, 1] };
    var ROUNDS = 200, REPS = 20;

    function mulberry(seed) {
        var a = (seed >>> 0) || 1;
        return function () {
            a = (a + 0x6D2B79F5) >>> 0;
            var t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    /* Each strategy: init() → state; intend(state, rnd, g) → 'C' | 'D'; update(state, mine, theirs). */
    var STRATS = [
        { key: 'tft', name: 'Tit for Tat', short: 'Tit for Tat',
          init: function () { return { last: 'C' }; },
          intend: function (s) { return s.last; },
          update: function (s, mine, theirs) { s.last = theirs; } },
        { key: 'gtft', name: 'Generous Tit for Tat', short: 'Generous',
          init: function () { return { last: 'C' }; },
          intend: function (s, rnd, g) { return s.last === 'C' ? 'C' : (rnd() < g ? 'C' : 'D'); },
          update: function (s, mine, theirs) { s.last = theirs; } },
        { key: 'ctft', name: 'Contrite Tit for Tat', short: 'Contrite',
          /* Standing: you lose good standing by defecting on a partner in good standing,
             and regain it by cooperating. Defect only when you are in good standing and they are not. */
          init: function () { return { me: true, them: true }; },
          intend: function (s) { return (s.me && !s.them) ? 'D' : 'C'; },
          update: function (s, mine, theirs) {
              var me = s.me, them = s.them;
              s.me = mine === 'C' ? true : !them;
              s.them = theirs === 'C' ? true : !me;
          } },
        { key: 'wsls', name: 'Win-Stay, Lose-Shift', short: 'Win-Stay',
          init: function () { return { next: 'C' }; },
          intend: function (s) { return s.next; },
          update: function (s, mine, theirs) {
              /* a payoff of 3 or 5 is a win: repeat; 0 or 1 is a loss: switch */
              s.next = theirs === 'C' ? mine : (mine === 'C' ? 'D' : 'C');
          } },
        { key: 'allc', name: 'Always Cooperate', short: 'Always C',
          init: function () { return {}; },
          intend: function () { return 'C'; },
          update: function () {} },
        { key: 'alld', name: 'Always Defect', short: 'Always D',
          init: function () { return {}; },
          intend: function () { return 'D'; },
          update: function () {} }
    ];
    var DEFAULT_KEYS = ['tft', 'gtft', 'ctft', 'allc', 'alld'];

    function flip(m) { return m === 'C' ? 'D' : 'C'; }
    function byKey(k) { for (var i = 0; i < STRATS.length; i++) if (STRATS[i].key === k) return STRATS[i]; return null; }

    /* One match. With slipAt set, there is no random noise: player A's move flips once, in that round. */
    function playMatch(A, B, rounds, noise, g, rnd, keep, slipAt) {
        var sa = A.init(), sb = B.init(), pa = 0, pb = 0, hist = keep ? [] : null;
        for (var r = 0; r < rounds; r++) {
            var ia = A.intend(sa, rnd, g), ib = B.intend(sb, rnd, g);
            var ma = ia, mb = ib, slipA = false, slipB = false;
            if (slipAt !== undefined && slipAt !== null) {
                if (r === slipAt) { ma = flip(ia); slipA = true; }
            } else {
                if (rnd() < noise) { ma = flip(ia); slipA = true; }
                if (rnd() < noise) { mb = flip(ib); slipB = true; }
            }
            var p = PAY[ma + mb];
            pa += p[0]; pb += p[1];
            if (hist) hist.push({ a: ma, b: mb, slipA: slipA, slipB: slipB });
            A.update(sa, ma, mb); B.update(sb, mb, ma);
        }
        return { a: pa / rounds, b: pb / rounds, hist: hist };
    }

    /* Round robin: every strategy meets every other and its own twin, REPS matches of ROUNDS rounds each.
       Score = average payoff per round across all its matches. */
    function tournament(keys, noise, g, seed) {
        var rnd = mulberry(seed);
        var list = STRATS.filter(function (s) { return keys.indexOf(s.key) >= 0; });
        var total = {}, games = {};
        list.forEach(function (s) { total[s.key] = 0; games[s.key] = 0; });
        for (var i = 0; i < list.length; i++) {
            for (var j = i; j < list.length; j++) {
                for (var k = 0; k < REPS; k++) {
                    var res = playMatch(list[i], list[j], ROUNDS, noise, g, rnd, false);
                    total[list[i].key] += res.a; games[list[i].key] += 1;
                    total[list[j].key] += res.b; games[list[j].key] += 1;
                }
            }
        }
        var out = list.map(function (s) { return { key: s.key, name: s.name, score: total[s.key] / games[s.key] }; });
        /* Equal scores share a rank (with no noise, Tit for Tat and Contrite play identically). */
        out.forEach(function (o) {
            o.rank = 1 + out.filter(function (p) { return p.score > o.score + 1e-9; }).length;
            o.tied = out.filter(function (p) { return Math.abs(p.score - o.score) <= 1e-9; }).length > 1;
        });
        return out;
    }

    /* One slip, replayed: the same pair, no other noise, A's move flips in round slipAt. */
    function slipReplay(keyA, keyB, rounds, slipAt, g, seed) {
        return playMatch(byKey(keyA), byKey(keyB), rounds, 0, g, mulberry(seed), true, slipAt).hist;
    }
    /* MODEL END */

    var ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
    var PAIRS = [
        ['tft', 'tft', 'Tit for Tat against Tit for Tat'],
        ['gtft', 'gtft', 'Generous against Generous'],
        ['ctft', 'ctft', 'Contrite against Contrite'],
        ['tft', 'gtft', 'Tit for Tat against Generous'],
        ['wsls', 'wsls', 'Win-Stay, Lose-Shift against itself']
    ];
    var SLIP_ROUNDS = 24, SLIP_AT = 4;
    function rankText(r) { return ORD[r.rank - 1] + (r.tied ? '=' : ''); }

    K.register('ch2-forgiveness', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var seed = 1;
        var on = {};
        STRATS.forEach(function (s) { on[s.key] = DEFAULT_KEYS.indexOf(s.key) >= 0; });

        var noise = kit.slider({ id: 'ch2-noise', label: 'Noise: chance a move comes out flipped', min: 0, max: 25, step: 1, value: 5,
            format: function (v) { return v + '%'; }, hint: 'A slip, a misread message, a dropped handover note.', onInput: schedule });
        var gen = kit.slider({ id: 'ch2-generosity', label: 'Generosity g', min: 0, max: 100, step: 1, value: 33,
            format: function (v) { return v + '%'; }, hint: 'How often Generous Tit for Tat lets a defection go.', onInput: schedule });
        var controls = kit.el('div', { class: 'controls' }, [noise.node, gen.node]);

        /* Strategy switches */
        var boxes = STRATS.map(function (s) {
            var id = 'ch2-s-' + s.key;
            var input = kit.el('input', { type: 'checkbox', id: id });
            input.checked = on[s.key];
            input.addEventListener('change', function () {
                var count = STRATS.filter(function (t) { return on[t.key]; }).length;
                if (!input.checked && count <= 2) { input.checked = true; say('At least two strategies have to play.'); return; }
                on[s.key] = input.checked; schedule();
            });
            return kit.el('label', { for: id, class: 'ch2-check' }, [input, ' ' + s.name]);
        });
        var field = kit.el('div', { role: 'group', 'aria-labelledby': 'ch2-who' }, [
            kit.el('p', { id: 'ch2-who', class: 'explorable-note', text: 'Who plays (Win-Stay, Lose-Shift sits out unless you add it):' }),
            kit.el('div', { class: 'button-row' }, boxes)]);

        var again = kit.button('Run again', function () { seed += 1; render(); });
        var reset = kit.button('Reset', function () {
            seed = 1; noise.set(5); gen.set(33);
            STRATS.forEach(function (s, i) { on[s.key] = DEFAULT_KEYS.indexOf(s.key) >= 0; boxes[i].querySelector('input').checked = on[s.key]; });
            pair.value = '0'; render();
        }, true);
        var buttons = kit.el('div', { class: 'button-row' }, [again, reset]);

        var rWin = kit.readout('Highest average');
        var rTft = kit.readout('Tit for Tat finishes');
        var rGap = kit.readout('Generous minus Tit for Tat');
        var readouts = kit.el('div', { class: 'readouts' }, [rWin.node, rTft.node, rGap.node]);

        var chart = kit.el('div', { class: 'ch2-chart' });
        var runNote = kit.el('p', { class: 'explorable-note' });
        var said = kit.live();

        /* The replay of a single slip */
        var pair = kit.el('select', { id: 'ch2-pair' });
        PAIRS.forEach(function (p, i) { pair.appendChild(kit.el('option', { value: String(i), text: p[2] })); });
        pair.addEventListener('change', renderReplay);
        var pairControl = kit.el('div', { class: 'control' }, [
            kit.el('label', { for: 'ch2-pair', text: 'One slip, replayed (no other noise)' }), pair,
            kit.el('span', { class: 'hint', text: 'Player A’s move flips once, in round 5. Watch what the pair does next.' })]);
        var replay = kit.el('div', { class: 'ch2-replay' });
        var replayNote = kit.el('p', { class: 'explorable-note' });

        kit.append(live, [controls, field, buttons, readouts, chart, runNote,
            kit.el('hr'), pairControl, replay, replayNote, said]);

        function say(t) { said.textContent = t; }
        /* The live box is still hidden on first render, so measure the always-visible title instead. */
        var ruler = fig.querySelector('.explorable-title') || fig;
        function width() {
            var w = live.getBoundingClientRect().width || ruler.getBoundingClientRect().width || 640;
            return Math.max(280, Math.min(760, Math.round(w)));
        }

        var pending = 0;
        function schedule() {
            if (pending) return;
            pending = requestAnimationFrame(function () { pending = 0; render(); });
        }

        function render() {
            var keys = STRATS.filter(function (s) { return on[s.key]; }).map(function (s) { return s.key; });
            var n = noise.get() / 100, g = gen.get() / 100;
            var res = tournament(keys, n, g, seed);
            drawBars(res);
            var tops = res.filter(function (r) { return r.rank === 1; });
            var best = tops[0];
            rWin.set(tops.map(function (r) { return r.name; }).join(' and '), '');
            var tft = res.filter(function (r) { return r.key === 'tft'; })[0];
            var gt = res.filter(function (r) { return r.key === 'gtft'; })[0];
            rTft.set(tft ? rankText(tft) + ' of ' + res.length : 'not playing', tft && tft.rank === 1 ? 'good' : '');
            if (tft && gt) {
                var d = gt.score - tft.score;
                rGap.set((d >= 0 ? '+' : '−') + Math.abs(d).toFixed(2) + ' a round', d >= 0 ? 'good' : 'alert');
            } else rGap.set('needs both', '');
            runNote.textContent = 'Run ' + seed + ': each pair played ' + REPS + ' matches of ' + ROUNDS +
                ' rounds, twins included. Bars show average points per round; 3 is what a pair earns by cooperating every round.';
            say('At ' + noise.get() + '% noise and ' + gen.get() + '% generosity, ' + tops.map(function (r) { return r.name; }).join(' and ') +
                (tops.length > 1 ? ' tie for first with ' : ' finishes first with ') + best.score.toFixed(2) + ' points a round' +
                (tft ? '; Tit for Tat finishes ' + rankText(tft) + ' with ' + tft.score.toFixed(2) : '') + '.');
            renderReplay();
        }

        function drawBars(res) {
            kit.clear(chart);
            var W = width(), rowH = 46, top = 8, H = top + res.length * rowH + 34;
            var left = 4, right = 64, x = kit.scale(0, 3, left, W - right);
            var s = kit.svg('svg', { class: 'fig-svg plot', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img',
                'aria-label': 'Average points per round: ' + res.map(function (r) { return r.name + ' ' + r.score.toFixed(2); }).join(', ') });
            [0, 1, 2, 3].forEach(function (v) {
                kit.svg('line', { x1: x(v), x2: x(v), y1: top, y2: H - 26, class: 's-grid sw-1' }, s);
                kit.svg('text', { x: x(v), y: H - 10, 'text-anchor': 'middle', text: String(v) }, s);
            });
            res.forEach(function (r, i) {
                var y = top + i * rowH;
                kit.svg('text', { x: left, y: y + 14, class: 't-fg', text: r.name }, s);
                kit.svg('rect', { x: x(0), y: y + 20, width: Math.max(2, x(r.score) - x(0)), height: 16, rx: 3,
                    class: 'f-brand' }, s);
                kit.svg('text', { x: x(r.score) + 6, y: y + 33, class: 't-strong', text: r.score.toFixed(2) }, s);
                kit.svg('text', { x: W - 4, y: y + 14, 'text-anchor': 'end', class: r.rank === 1 ? 't-accent t-strong' : '', text: rankText(r) }, s);
            });
            chart.appendChild(s);
        }

        function renderReplay() {
            var p = PAIRS[+pair.value];
            var g = gen.get() / 100;
            var hist = slipReplay(p[0], p[1], SLIP_ROUNDS, SLIP_AT, g, seed);
            kit.clear(replay);
            var W = width(), gap = 2, cell = Math.min(22, Math.floor((W - 8) / SLIP_ROUNDS) - gap);
            var rowY = [34, 34 + cell + 38], H = rowY[1] + cell + 34;
            var s = kit.svg('svg', { class: 'fig-svg plot', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img',
                'aria-label': 'Moves round by round for ' + p[2] + ' after one slip in round 5' });
            var names = [byKey(p[0]).name + ' (A)', byKey(p[1]).name + ' (B)'];
            [0, 1].forEach(function (row) {
                kit.svg('text', { x: 0, y: rowY[row] - 13, class: 't-fg', text: names[row] }, s);
                hist.forEach(function (h, r) {
                    var m = row === 0 ? h.a : h.b, slip = row === 0 ? h.slipA : h.slipB;
                    var cx = r * (cell + gap);
                    kit.svg('rect', { x: cx + 1, y: rowY[row] + 1, width: cell - 2, height: cell - 2, rx: 2,
                        class: m === 'C' ? 'f-brand' : 'f-card s-bad sw-2' }, s);
                    if (slip) kit.svg('path', { d: 'M' + (cx + cell / 2) + ' ' + (rowY[row] - 2) + 'l-5 -7h10z', class: 'f-accent' }, s);
                });
            });
            var ly = H - 10;
            kit.svg('rect', { x: 0, y: ly - 10, width: 12, height: 12, rx: 2, class: 'f-brand' }, s);
            kit.svg('text', { x: 17, y: ly, text: 'cooperate' }, s);
            kit.svg('rect', { x: 96, y: ly - 10, width: 12, height: 12, rx: 2, class: 'f-card s-bad sw-2' }, s);
            kit.svg('text', { x: 113, y: ly, text: 'defect' }, s);
            kit.svg('path', { d: 'M184 ' + (ly - 9) + 'l6 10h-12z', class: 'f-accent' }, s);
            kit.svg('text', { x: 196, y: ly, text: 'the slip' }, s);
            replay.appendChild(s);
            var after = hist.slice(SLIP_AT + 1);
            var off = after.filter(function (h) { return !(h.a === 'C' && h.b === 'C'); }).length;
            var pts = after.reduce(function (t, h) { return t + PAY[h.a + h.b][0] + PAY[h.a + h.b][1]; }, 0);
            replayNote.textContent = 'After the slip, this pair spent ' + off + ' of the next ' + after.length +
                ' rounds out of mutual cooperation and earned ' + pts + ' points between them, against ' + (after.length * 6) +
                ' if they had cooperated throughout.' + (p[0] === 'gtft' || p[1] === 'gtft' ? ' Generous forgiveness is random: press Run again to replay with new luck.' : '');
        }

        var resizeT = 0;
        window.addEventListener('resize', function () {
            clearTimeout(resizeT);
            resizeT = setTimeout(render, 150);
        });
        render();
        requestAnimationFrame(render); /* once the live box is visible, redraw at its real width */
    });
})();
