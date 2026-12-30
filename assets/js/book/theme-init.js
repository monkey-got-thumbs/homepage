/* theme-init.js: load synchronously in <head> (no defer) so the saved theme applies before first paint. */
(function () {
    'use strict';
    var root = document.documentElement;
    root.classList.add('js');
    try {
        var t = window.localStorage.getItem('mgt:theme');
        if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t);
    } catch (e) { /* storage blocked: keep the default dark theme */ }
})();
