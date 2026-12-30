/* ch10.js: Chapter 10 (Did it land?) explorables.
   ch10-rework-loop: busy reviewers, escaped errors and rework, solved as a fixed point.
   ch10-your-bets:   the reader's stored bets from across the book, read back from this browser. */
(function () {
    'use strict';
    var K = window.BookKit;
    if (!K) return;

    /* ======================================================================
       The rework loop
       Model (assumptions stated in the figure caption):
         new drafts arrive at l0 an hour; sign-off averages 1 hour (M/M/1);
         a share e of drafts carry an error; the reviewer catches
         c = 0.9 / (1 + s * Lq), where Lq = rho^2 / (1 - rho) is the average pile;
         every escaped error returns as one more draft, so
         rho = l0 / (1 - e * (1 - c)).
       Solved by going round the loop (fixed-point iteration from rho = l0).
       "Runs away" = no resting point below 99% busy.
       ====================================================================== */
    var C0 = 0.9;          /* errors caught with nothing waiting (assumed) */
    var HOURS_WEEK = 168;  /* the desk works day and night */
    var LIMIT = 0.99;

    function pile(r) { return r * r / (1 - r); }
    function waitHours(r) { return r / (1 - r); }
    function catchRate(r, s) { return C0 / (1 + s * pile(r)); }
    function nextRound(r, l0, e, s) { return l0 / (1 - e * (1 - catchRate(r, s))); }
    function sFromCatch8(c8) { return (C0 / c8 - 1) / 8; }

    function solve(l0, e, s) {
        var r = l0;
        for (var i = 0; i < 100000; i++) {
            if (r >= LIMIT) return null;
            var nr = nextRound(r, l0, e, s);
            if (Math.abs(nr - r) < 1e-13) return nr;
            r = nr;
        }
        return r < LIMIT ? r : null;
    }
    function rounds(l0, e, s, n) {
        var out = [l0], r = l0;
        for (var i = 0; i < n; i++) {
            if (r >= 1) break;
            r = nextRound(r, l0, e, s);
            out.push(r);
        }
        return out;
    }

    K.register('ch10-rework-loop', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var DEFAULTS = { drafts: 0.85, errors: 10, catch8: 50 };
        var ROUNDS = 12;

        var drafts = kit.slider({
            id: 'ch10-drafts', label: 'New drafts an hour', min: 0.5, max: 0.95, step: 0.01, value: DEFAULTS.drafts,
            format: function (v) { return v.toFixed(2); },
            hint: 'The desk signs about one an hour, so 0.85 keeps it 85% busy before any rework.',
            onInput: update
        });
        var errors = kit.slider({
            id: 'ch10-errors', label: 'Drafts with an error', min: 0, max: 30, step: 1, value: DEFAULTS.errors,
            format: function (v) { return v + '%'; },
            hint: 'Illustrative, not a measured rate for any real system.',
            onInput: update
        });
        var catch8 = kit.slider({
            id: 'ch10-catch', label: 'Errors caught with 8 drafts waiting', min: 20, max: 90, step: 5, value: DEFAULTS.catch8,
            format: function (v) { return v + '%'; },
            hint: 'With nothing waiting, 9 in 10 are caught (assumed). Eight waiting is the average pile at 90% busy; 90% here means checking never slips.',
            onInput: update
        });

        var reset = kit.button('Reset to the book’s settings', function () {
            drafts.set(DEFAULTS.drafts); errors.set(DEFAULTS.errors); catch8.set(DEFAULTS.catch8); update();
        }, true);

        var rBusy = kit.readout('Desk busy');
        var rWait = kit.readout('Average wait');
        var rCaught = kit.readout('Errors caught');
        var rEscaped = kit.readout('Escaped a week');
        var rLoop = kit.readout('The loop');
        var said = kit.live();
        var chartHolder = kit.el('div');

        kit.append(live, [
            kit.el('div', { class: 'controls' }, [drafts.node, errors.node, catch8.node]),
            kit.el('div', { class: 'button-row' }, [reset]),
            kit.el('div', { class: 'readouts' }, [rBusy.node, rWait.node, rCaught.node, rEscaped.node, rLoop.node]),
            chartHolder,
            said
        ]);

        function draw(l0, rs, settled) {
            kit.clear(chartHolder);
            var narrow = (fig.clientWidth || 640) < 560;
            var lo = Math.max(0.4, Math.floor((l0 - 0.03) * 20) / 20);
            var yt = [];
            for (var v = lo; v <= 1.0001; v += (1 - lo) > 0.3 ? 0.1 : 0.05) yt.push(+v.toFixed(2));
            if (yt[yt.length - 1] < 1) yt.push(1);
            var p = kit.plot({
                width: narrow ? 400 : 640, height: narrow ? 320 : 300,
                margin: { top: 18, right: narrow ? 92 : 150, bottom: 46, left: 58 },
                x: [0, ROUNDS], y: [lo, 1.0], xTicks: [0, 2, 4, 6, 8, 10, 12], yTicks: yt,
                yFmt: function (v) { return Math.round(v * 100) + '%'; },
                xLabel: 'Round of the loop', yLabel: 'Desk busy',
                title: 'How busy the sign-off desk gets, round by round, as escaped errors come back as rework'
            });
            p.svg.setAttribute('class', 'plot fig-svg');
            var g = p.g;
            /* 100% line and the new-drafts-alone line */
            kit.svg('line', { x1: 0, x2: p.w, y1: p.y(1), y2: p.y(1), class: 's-bad sw-1 dash' }, g);
            kit.svg('text', { x: p.w + 8, y: p.y(1) + 4, class: 't-small', text: narrow ? 'no end' : '100%: no end to the pile' }, g);
            kit.svg('line', { x1: 0, x2: p.w, y1: p.y(l0), y2: p.y(l0), class: 's-muted sw-1 dash' }, g);
            kit.svg('text', { x: p.w + 8, y: p.y(l0) + 16, class: 't-small', text: narrow ? 'no rework' : kit.fmt.pct(l0) + ': new drafts alone' }, g);
            /* the rounds */
            var pts = [], past = false;
            for (var i = 0; i < rs.length && i <= ROUNDS; i++) {
                var r = Math.min(rs[i], 1);
                pts.push([p.x(i), p.y(r)]);
                if (rs[i] >= 1) { past = true; break; }
            }
            kit.svg('path', { d: kit.line(pts), class: 'f-none ' + (settled ? 's-accent sw-3' : 's-bad sw-3') }, g);
            pts.forEach(function (pt, k) {
                kit.svg('circle', { cx: pt[0], cy: pt[1], r: 3.5, class: (past && k === pts.length - 1) ? 'f-bad' : (settled ? 'f-accent' : 'f-bad') }, g);
            });
            var last = pts[pts.length - 1];
            var label = settled ? (narrow ? '' : 'Settles at ') + kit.fmt.pct(rs[rs.length - 1])
                : (past ? (narrow ? 'Past 100%' : 'Past 100% in round ' + (pts.length - 1)) : (narrow ? 'Past 99%' : 'Creeps past 99%'));
            if (!settled && !past) {
                kit.svg('text', { x: last[0], y: last[1] + 22, 'text-anchor': 'end', class: 't-fg', text: label }, g);
            } else {
                kit.svg('text', { x: Math.min(last[0] + 8, p.w + 8), y: last[1] + (past ? 18 : -8), class: 't-fg', text: label }, g);
            }
            chartHolder.appendChild(p.svg);
        }

        function update() {
            var l0 = drafts.get(), e = errors.get() / 100, s = sFromCatch8(catch8.get() / 100);
            var rho = solve(l0, e, s);
            var rs = rounds(l0, e, s, ROUNDS);
            var lead = 'At ' + l0.toFixed(2) + ' new drafts an hour, with ' + errors.get() + '% carrying an error and ' +
                catch8.get() + '% of errors caught when 8 are waiting, ';
            if (rho === null) {
                rBusy.set('over 99%', 'alert');
                rWait.set('grows', 'alert');
                rCaught.set('falling', 'alert');
                rEscaped.set('grows', 'alert');
                rLoop.set('Runs away', 'alert');
                said.textContent = lead + 'the loop runs away: each round of rework makes the desk busier, checking slips further, and there is no resting point below 99% busy.';
                draw(l0, rs, false);
                return;
            }
            var c = catchRate(rho, s);
            var esc = rho * e * (1 - c) * HOURS_WEEK;
            var w = waitHours(rho);
            var barely = rho >= 0.95;
            rBusy.set(kit.fmt.pct(rho), barely ? 'alert' : '');
            rWait.set(kit.fmt.hours(w), w >= 19 ? 'alert' : '');
            rCaught.set(kit.fmt.pct(c), '');
            rEscaped.set(kit.fmt.num(esc, 0), '');
            rLoop.set(barely ? 'Settles, barely' : 'Settles', barely ? 'alert' : 'good');
            var reworkPts = Math.round((rho - l0) * 100);
            said.textContent = lead + 'the loop settles at ' + kit.fmt.pct(rho) + ' busy: an average wait of ' + kit.fmt.hours(w) +
                ' before sign-off, with about ' + kit.fmt.num(esc, 0) + ' errors a week getting past the desk. About ' + reworkPts +
                (reworkPts === 1 ? ' point' : ' points') + ' of that busy-ness is drafts coming back.';
            draw(l0, rs, true);
        }

        update();

        /* Redraw at the new width when the figure is resized (phone rotated, window narrowed). */
        var lastNarrow = (fig.clientWidth || 640) < 560, timer = 0;
        window.addEventListener('resize', function () {
            window.clearTimeout(timer);
            timer = window.setTimeout(function () {
                var n = (fig.clientWidth || 640) < 560;
                if (n !== lastNarrow) { lastNarrow = n; update(); }
            }, 150);
        });
    });

    /* ======================================================================
       Your bets across the book
       book.js stores each bet as localStorage 'mgt:bet:<id>' = JSON {q, pick, answer, right, page, t}.
       ====================================================================== */
    var CHAPTERS = {
        1: ['/chapters/1-the-amplifier/', 'Collaboration is the amplifier'],
        2: ['/chapters/2-the-benefit-of-the-doubt/', 'The benefit of the doubt'],
        3: ['/chapters/3-gravity/', 'Gravity'],
        4: ['/chapters/4-appliances/', 'Appliances'],
        5: ['/chapters/5-the-bubble/', 'Core, edge, penumbra, and the dragon'],
        6: ['/chapters/6-who-lives-where/', 'Who lives where'],
        7: ['/chapters/7-signposts/', 'Signposts'],
        8: ['/chapters/8-guided-sequences/', 'Guided sequences'],
        9: ['/chapters/9-explorables/', 'Explorables'],
        10: ['/chapters/10-did-it-land/', 'Did it land?'],
        11: ['/chapters/11-edges-move/', 'Edges move']
    };

    K.register('ch10-your-bets', function (fig, kit) {
        var live = fig.querySelector('.explorable-live');
        var summary = kit.el('p', { class: 'live-text', 'aria-live': 'polite' });
        var advice = kit.el('p', { class: 'explorable-note' });
        var tableHolder = kit.el('div');
        var armed = false;
        var refreshBtn = kit.button('Refresh the table', render, true);
        var clearBtn = kit.button('Clear my bets', onClear, true);

        kit.append(live, [summary, advice, tableHolder, kit.el('div', { class: 'button-row' }, [refreshBtn, clearBtn])]);

        function readBets() {
            var rows = [];
            kit.store.keys('bet:').forEach(function (key) {
                var id = key.slice(4);
                var rec = null;
                try { rec = JSON.parse(kit.store.get(key)); } catch (err) { rec = null; }
                if (!rec || typeof rec !== 'object') return;
                var m = /^bet-(\d+)-(\d+)$/.exec(id);
                rows.push({ key: key, id: id, ch: m ? +m[1] : null, n: m ? +m[2] : 0, rec: rec });
            });
            rows.sort(function (a, b) { return ((a.ch || 99) - (b.ch || 99)) || (a.n - b.n); });
            return rows;
        }

        function chapterLink(row) {
            var info = row.ch && CHAPTERS[row.ch];
            if (info) return kit.el('a', { href: info[0], text: 'Chapter ' + row.ch + ': ' + info[1] });
            var page = typeof row.rec.page === 'string' ? row.rec.page : '';
            if (/^\/chapters\/[a-z0-9-]+\/$/.test(page)) return kit.el('a', { href: page, text: page });
            return null;
        }

        function text(v, fallback) { return (typeof v === 'string' && v.trim()) ? v.trim() : fallback; }

        function render() {
            var rows = readBets();
            armed = false;
            clearBtn.textContent = 'Clear my bets';
            clearBtn.disabled = rows.length === 0;
            kit.clear(tableHolder);
            if (!rows.length) {
                summary.textContent = 'No bets are stored in this browser yet. Every chapter has a few, and each one you place is kept in this browser and nowhere else.';
                advice.textContent = 'This chapter has three: the board’s bet in the opening scene, Dr Ellery’s question, and the one about stories. Place one and it will appear in the table.';
                return;
            }
            var chapters = {}, skipped = 0, scored = 0, called = 0, open = 0;
            rows.forEach(function (row) {
                if (row.ch) chapters[row.ch] = true;
                var rec = row.rec;
                if (rec.pick === null || rec.pick === undefined) { skipped++; return; }
                if (rec.answer === null || rec.answer === undefined) { open++; return; }
                scored++;
                if (rec.right === true) called++;
            });
            var nChapters = Object.keys(chapters).length;
            var s = 'This browser holds ' + rows.length + ' of your bets from ' + nChapters +
                (nChapters === 1 ? ' chapter' : ' chapters');
            if (skipped) s += ', ' + skipped + ' of them skipped';
            s += '. ';
            if (scored) s += 'Of the ' + scored + ' you bet on that have a single answer, you called ' + called + '.';
            else s += 'None of the bets you placed has a single answer to score against yet.';
            if (open) s += (open === 1 ? ' One more has' : ' Another ' + open + ' have') + ' no single answer, by design.';
            summary.textContent = s;
            var missed = scored - called;
            if (!scored) advice.textContent = 'Place a bet before reading its reveal, then come back to see your first readings set beside the answers.';
            else if (missed === 0) advice.textContent = 'Every scored first reading matched the structure’s answer. The second-reading test still applies: can you say each answer back in one sentence, with the reason?';
            else if (missed === 1) advice.textContent = 'The bet you missed marks a place where a structure had work to do. Look away, say its answer in one sentence with the reason, then compare your sentence with the reveal in that chapter.';
            else advice.textContent = 'The ' + missed + ' bets you missed mark the places where a structure had work to do. Pick one, look away, and say its answer in one sentence with the reason; then compare your sentence with the reveal in that chapter.';

            var tbody = kit.el('tbody');
            rows.forEach(function (row) {
                var rec = row.rec;
                var link = chapterLink(row);
                var result = (rec.pick === null || rec.pick === undefined) ? 'Skipped'
                    : (rec.answer === null || rec.answer === undefined) ? 'No single answer'
                    : (rec.right === true ? 'Called it' : 'Missed');
                tbody.appendChild(kit.el('tr', null, [
                    kit.el('td', null, [kit.el('span', { text: text(rec.q, row.id) }), link ? kit.el('br') : null, link ? kit.el('span', { class: 'small' }, [link]) : null]),
                    kit.el('td', null, [kit.el('span', { text: text(rec.pick, '(skipped)') }), kit.el('br'), kit.el('span', { class: 'small muted', text: result })]),
                    kit.el('td', { text: text(rec.answer, '(no single answer)') })
                ]));
            });
            var table = kit.el('table', null, [
                kit.el('caption', { text: 'Your bets, in chapter order, read from this browser’s local storage.' }),
                kit.el('thead', null, kit.el('tr', null, [
                    kit.el('th', { scope: 'col', text: 'Bet' }),
                    kit.el('th', { scope: 'col', text: 'Your bet' }),
                    kit.el('th', { scope: 'col', text: 'The answer' })
                ])),
                tbody
            ]);
            tableHolder.appendChild(kit.el('div', { class: 'table-wrap' }, [table]));
        }

        function onClear() {
            var rows = readBets();
            if (!rows.length) return;
            if (!armed) {
                armed = true;
                clearBtn.textContent = 'Click again to clear ' + rows.length + (rows.length === 1 ? ' bet' : ' bets');
                return;
            }
            rows.forEach(function (row) {
                try { window.localStorage.removeItem('mgt:' + row.key); } catch (err) { /* storage blocked */ }
            });
            render();
            summary.textContent = 'Your bets are cleared from this browser. Reload a chapter to bet on it afresh.';
        }

        /* Bets placed on this page update the table as soon as book.js has stored them. */
        document.addEventListener('click', function (ev) {
            var t = ev.target;
            if (t && t.closest && t.closest('.bet-option, .bet-skip')) window.setTimeout(render, 0);
        });

        render();
    });
})();
