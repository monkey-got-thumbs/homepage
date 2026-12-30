/* kit.js: small shared toolkit for the book's explorables (classic IIFE, load with defer, first).
   Exposes window.BookKit. Chapter files (ch1.js … ch11.js) register explorables with
   BookKit.register('name', function (root, kit) { … }); book.js runs them after load.
   No libraries, no inline handlers (the site's CSP forbids inline script). */
(function () {
    'use strict';

    var SVGNS = 'http://www.w3.org/2000/svg';
    var registry = {};

    function register(name, init) { registry[name] = init; }

    /* ---------- DOM ---------- */
    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        setAttrs(node, attrs);
        append(node, children);
        return node;
    }
    function svg(tag, attrs, parent) {
        var node = document.createElementNS(SVGNS, tag);
        setAttrs(node, attrs);
        if (parent) parent.appendChild(node);
        return node;
    }
    function setAttrs(node, attrs) {
        if (!attrs) return;
        Object.keys(attrs).forEach(function (k) {
            var v = attrs[k];
            if (v === null || v === undefined || v === false) return;
            if (k === 'text') node.textContent = v;
            else if (k === 'class') node.setAttribute('class', v);
            else node.setAttribute(k, v === true ? '' : String(v));
        });
    }
    function append(node, children) {
        if (children === null || children === undefined) return;
        if (!Array.isArray(children)) children = [children];
        children.forEach(function (c) {
            if (c === null || c === undefined || c === false) return;
            node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
        });
    }
    function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

    /* ---------- Numbers ---------- */
    function scale(d0, d1, r0, r1) {
        var f = function (v) { return r0 + (v - d0) * (r1 - r0) / (d1 - d0); };
        f.invert = function (p) { return d0 + (p - r0) * (d1 - d0) / (r1 - r0); };
        f.domain = [d0, d1]; f.range = [r0, r1];
        return f;
    }
    function ticks(d0, d1, count) {
        var span = d1 - d0, step = Math.pow(10, Math.floor(Math.log10(span / (count || 5))));
        var err = (count || 5) / span * step;
        if (err <= 0.15) step *= 10; else if (err <= 0.35) step *= 5; else if (err <= 0.75) step *= 2;
        var out = [], start = Math.ceil(d0 / step) * step;
        for (var v = start; v <= d1 + step * 1e-9; v += step) out.push(+v.toFixed(10));
        return out;
    }
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    /* Seeded generator (mulberry32) so simulations are repeatable: same seed, same run. */
    function rng(seed) {
        var a = (seed >>> 0) || 1;
        var next = function () {
            a = (a + 0x6D2B79F5) >>> 0;
            var t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        next.exp = function (rate) { return -Math.log(1 - next()) / rate; };            /* exponential, mean 1/rate */
        next.int = function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); }; /* inclusive */
        next.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
        next.normal = function () { var u = 1 - next(), v = next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
        return next;
    }

    var fmt = {
        num: function (v, d) { return (v === Infinity || isNaN(v)) ? '∞' : Number(v).toLocaleString('en-GB', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); },
        pct: function (v, d) { return fmt.num(v * 100, d || 0) + '%'; },
        hours: function (h) {
            if (h === Infinity || isNaN(h) || h > 1e5) return 'never ends';
            if (h < 1) return Math.round(h * 60) + ' min';
            if (h < 10) return (Math.round(h * 2) / 2).toLocaleString('en-GB') + ' h';
            if (h < 72) return Math.round(h) + ' h';
            return (Math.round(h / 24 * 10) / 10).toLocaleString('en-GB') + ' days';
        }
    };

    /* ---------- Controls ---------- */
    /* slider({ id, label, min, max, step, value, format, hint, onInput }) → { node, input, output, get(), set(v) } */
    function slider(o) {
        var input = el('input', { type: 'range', id: o.id, min: o.min, max: o.max, step: o.step || 1, value: o.value });
        var output = el('output', { for: o.id });
        var show = function () { output.textContent = o.format ? o.format(+input.value) : input.value; };
        var label = el('label', { for: o.id }, [el('span', { text: o.label }), output]);
        var node = el('div', { class: 'control' }, [label, input, o.hint ? el('span', { class: 'hint', text: o.hint }) : null]);
        input.addEventListener('input', function () { show(); if (o.onInput) o.onInput(+input.value); });
        show();
        return { node: node, input: input, output: output, get: function () { return +input.value; }, set: function (v) { input.value = v; show(); } };
    }
    function button(text, onClick, secondary) {
        var b = el('button', { type: 'button', class: 'btn-book' + (secondary ? ' secondary' : ''), text: text });
        b.addEventListener('click', onClick);
        return b;
    }
    /* readout('Average wait') → { node, set(text, state) }  state: 'alert' | 'good' | '' */
    function readout(label) {
        var value = el('span', { class: 'value', text: '–' });
        var node = el('div', { class: 'readout' }, [el('span', { class: 'label', text: label }), value]);
        return { node: node, set: function (t, state) { value.textContent = t; node.classList.toggle('is-alert', state === 'alert'); node.classList.toggle('is-good', state === 'good'); } };
    }
    /* live(text) → a polite live region for announcing results to screen readers */
    function live() { return el('p', { class: 'live-text', 'aria-live': 'polite' }); }

    /* ---------- Plotting ---------- */
    /* plot({ width, height, margin, x:[d0,d1], y:[d0,d1], xTicks, yTicks, xFmt, yFmt, xLabel, yLabel, title })
       → { svg, g, x, y, w, h }  Draws grid + axes; you draw marks into g using x() and y(). */
    function plot(o) {
        var W = o.width || 640, H = o.height || 320;
        var m = o.margin || { top: 16, right: 18, bottom: 44, left: 56 };
        var s = svg('svg', { class: 'plot', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': o.title || '' });
        /* On narrow screens the chart shrinks with its viewBox, and so would its text. Grow the text in
           chart units by the same factor (up to 1.9x) so labels stay near 12px on a phone. */
        var avail = Math.max(240, (document.documentElement.clientWidth || 1024) - 64);
        if (W > avail) s.style.setProperty('--plot-fs', (12 * Math.min(W / avail, 1.9)).toFixed(1) + 'px');
        var w = W - m.left - m.right, h = H - m.top - m.bottom;
        var x = scale(o.x[0], o.x[1], 0, w), y = scale(o.y[0], o.y[1], h, 0);
        var g = svg('g', { transform: 'translate(' + m.left + ',' + m.top + ')' }, s);
        var grid = svg('g', { class: 'grid' }, g);
        var xt = o.xTicks || ticks(o.x[0], o.x[1], 6), yt = o.yTicks || ticks(o.y[0], o.y[1], 5);
        yt.forEach(function (v) { svg('line', { class: 'gridline', x1: 0, x2: w, y1: y(v), y2: y(v) }, grid); });
        var ax = svg('g', { class: 'axis' }, g);
        svg('line', { x1: 0, x2: w, y1: h, y2: h }, ax);
        svg('line', { x1: 0, x2: 0, y1: 0, y2: h }, ax);
        xt.forEach(function (v) {
            svg('line', { x1: x(v), x2: x(v), y1: h, y2: h + 5 }, ax);
            svg('text', { x: x(v), y: h + 18, 'text-anchor': 'middle', text: o.xFmt ? o.xFmt(v) : v }, ax);
        });
        yt.forEach(function (v) {
            svg('text', { x: -8, y: y(v) + 4, 'text-anchor': 'end', text: o.yFmt ? o.yFmt(v) : v }, ax);
        });
        if (o.xLabel) svg('text', { x: w / 2, y: h + 38, 'text-anchor': 'middle', class: 't-fg', text: o.xLabel }, ax);
        if (o.yLabel) svg('text', { x: -h / 2, y: -42, transform: 'rotate(-90)', 'text-anchor': 'middle', class: 't-fg', text: o.yLabel }, ax);
        var marks = svg('g', { class: 'marks' }, g);
        return { svg: s, g: marks, x: x, y: y, w: w, h: h };
    }
    /* path d-string from points [[x,y], …] already in pixels */
    function line(points) {
        return points.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('');
    }

    /* ---------- Motion ---------- */
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* loop(step) runs step(dtSeconds) each frame while the root is on screen; returns { stop, start, running } */
    function loop(root, step) {
        var raf = 0, last = 0, visible = true, wanted = false;
        function frame(t) {
            var dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
            last = t;
            if (step(dt) === false) { wanted = false; raf = 0; return; }
            raf = requestAnimationFrame(frame);
        }
        function start() { wanted = true; if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } }
        function stop() { wanted = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
                else if (visible && wanted && !raf) { last = 0; raf = requestAnimationFrame(frame); }
            }).observe(root);
        }
        return { start: start, stop: stop, running: function () { return wanted; } };
    }

    /* ---------- Storage (per-reader conveniences only; may be unavailable) ---------- */
    var store = {
        get: function (k) { try { return window.localStorage.getItem('mgt:' + k); } catch (e) { return null; } },
        set: function (k, v) { try { window.localStorage.setItem('mgt:' + k, v); } catch (e) { /* storage blocked */ } },
        keys: function (prefix) {
            var out = [];
            try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('mgt:' + prefix) === 0) out.push(k.slice(4)); } } catch (e) { /* storage blocked */ }
            return out;
        }
    };

    window.BookKit = {
        register: register, registry: registry,
        el: el, svg: svg, clear: clear, append: append,
        scale: scale, ticks: ticks, clamp: clamp, rng: rng, fmt: fmt,
        slider: slider, button: button, readout: readout, live: live,
        plot: plot, line: line,
        reducedMotion: reducedMotion, loop: loop, store: store
    };
})();
