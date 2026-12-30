/* book.js: page behaviour for every book page (classic IIFE, load with defer, after kit.js and any chN.js).
   Theme toggle, "you are here" label, bets, and starting the chapter's explorables. */
(function () {
    'use strict';
    var kit = window.BookKit;
    var root = document.documentElement;

    /* ---------- Theme ---------- */
    var toggle = document.querySelector('.theme-toggle');
    function themeNow() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
    function paintToggle() {
        if (!toggle) return;
        var next = themeNow() === 'light' ? 'dark' : 'light';
        toggle.textContent = next === 'light' ? 'Light pages' : 'Dark pages';
        toggle.setAttribute('aria-label', 'Switch to ' + next + ' pages');
    }
    if (toggle) {
        toggle.hidden = false;
        paintToggle();
        toggle.addEventListener('click', function () {
            var next = themeNow() === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', next);
            if (kit) kit.store.set('theme', next);
            paintToggle();
        });
    }

    /* ---------- "You are here" in the top bar ---------- */
    var here = document.querySelector('.book-bar__here');
    var heads = Array.prototype.slice.call(document.querySelectorAll('main section[id] > h2'));
    if (here && heads.length && 'IntersectionObserver' in window) {
        var current = null;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { current = e.target; }
                else if (e.boundingClientRect.top > 0 && current === e.target) {
                    var i = heads.indexOf(e.target); current = i > 0 ? heads[i - 1] : null;
                }
            });
            here.textContent = current ? current.textContent : '';
        }, { rootMargin: '0px 0px -70% 0px' });
        heads.forEach(function (h) { io.observe(h); });
    }

    /* ---------- Bets ---------- */
    function betRecord(id) {
        var raw = kit ? kit.store.get('bet:' + id) : null;
        if (!raw) return null;
        try { return JSON.parse(raw); } catch (e) { return null; }
    }
    Array.prototype.forEach.call(document.querySelectorAll('.bet'), function (bet) {
        var id = bet.id;
        var options = Array.prototype.slice.call(bet.querySelectorAll('.bet-option'));
        var reveal = bet.querySelector('.bet-reveal');
        var status = bet.querySelector('.bet-status');
        var question = bet.querySelector('.bet-question');
        var answer = options.filter(function (b) { return b.hasAttribute('data-answer'); })[0];
        if (!options.length || !reveal) return;

        var skip = document.createElement('button');
        skip.type = 'button'; skip.className = 'bet-skip'; skip.textContent = 'Skip the bet and show me';

        function settle(choice, silent) {
            options.forEach(function (b) {
                b.setAttribute('aria-pressed', b === choice ? 'true' : 'false');
                b.disabled = true;
                if (b === answer) b.classList.add('is-answer');
            });
            reveal.hidden = false;
            reveal.open = true;
            if (skip.parentNode) skip.parentNode.removeChild(skip);
            if (status) {
                var msg = choice ? 'You bet: ' + choice.textContent.trim() + '.' : 'You skipped this bet.';
                if (answer) msg += choice === answer ? ' You called it.' : ' The answer: ' + answer.textContent.trim() + '.';
                status.textContent = msg;
            }
            if (!silent && kit) {
                kit.store.set('bet:' + id, JSON.stringify({
                    q: question ? question.textContent.trim() : id,
                    pick: choice ? choice.textContent.trim() : null,
                    answer: answer ? answer.textContent.trim() : null,
                    right: answer && choice ? choice === answer : null,
                    page: location.pathname, t: Date.now()
                }));
            }
        }

        options.forEach(function (b) {
            b.setAttribute('aria-pressed', 'false');
            b.addEventListener('click', function () { settle(b, false); });
        });
        skip.addEventListener('click', function () { settle(null, false); });

        var saved = id ? betRecord(id) : null;
        if (saved) {
            var match = options.filter(function (b) { return b.textContent.trim() === saved.pick; })[0] || null;
            settle(match, true);
        } else {
            reveal.hidden = true;
            reveal.parentNode.insertBefore(skip, reveal);
        }
    });

    /* ---------- Explorables ---------- */
    if (kit) {
        Array.prototype.forEach.call(document.querySelectorAll('[data-explorable]'), function (fig) {
            var name = fig.getAttribute('data-explorable');
            var init = kit.registry[name];
            if (!init) return;
            try {
                init(fig, kit);
                var live = fig.querySelector('.explorable-live');
                if (live) live.hidden = false;
                fig.classList.add('is-live');
            } catch (err) {
                /* Leave the static version in place; it carries the same content. */
                if (window.console) console.error('Explorable "' + name + '" failed:', err);
            }
        });
    }
})();
