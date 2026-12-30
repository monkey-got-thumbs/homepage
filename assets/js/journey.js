/* Journey continuity — a gentle "next step" handoff at the foot of each stage,
   so the IA's Discover → Explore loop is felt, not just labelled. CSP-safe
   (external). Injected above <mgt-footer>; no-ops elsewhere.
   The blurb adapts to the reading-level setter (data-level on <html>). */
(function () {
  "use strict";
  if (document.querySelector(".journey-next") || document.querySelector(".path-next")) return;
  var p = location.pathname.replace(/index\.html$/, "");

  // s = [low (frustrated/verbose), mid (default), high (patronising/terse)]
  // The arc: discover (see a field at a glance) → explore (poke it) → round again,
  // with community as the place shared ideas get passed on.
  var MAP = [
    [/^\/(discover|infographics)(\/|$)/, { href: "/explore/", t: "Explore it for real",
      s: ["When one of those maps catches your eye, drop down into it and start poking — change things and watch the whole picture reason back at you.",
          "Caught your eye? Drop into it and poke — change something and watch it respond.",
          "Next: explore it hands-on."] }],
    [/^\/(explore|explorables)(\/|$)/, { href: "/discover/", t: "Round the loop again",
      s: ["Once you can feel how something works, step back and take in another field at a glance — each one makes the next easier to see.",
          "Feel how it works now? Step back and take in another field at a glance.",
          "And the loop begins again."] }],
    [/^\/community(\/|$)/, { href: "/begin/", t: "Keep getting better",
      s: ["Want to keep getting better at this? Wander back to the start whenever you feel like it — there's no rush at all.",
          "Back to the start whenever you fancy it.",
          "Back to the start."] }]
  ];

  var next = null;
  for (var i = 0; i < MAP.length; i++) { if (MAP[i][0].test(p)) { next = MAP[i][1]; break; } }
  if (!next) return;

  var footer = document.querySelector("mgt-footer") || document.querySelector("footer");
  if (!footer) return;

  var el = document.createElement("aside");
  el.className = "journey-next";
  el.setAttribute("aria-label", "Suggested next step");
  el.innerHTML =
    '<div class="journey-inner"><span class="journey-kicker">Next step</span>' +
    '<a class="journey-link" href="' + next.href + '"><strong>' + next.t +
    ' →</strong><span class="journey-sub"></span></a></div>';
  footer.parentNode.insertBefore(el, footer);
  var sub = el.querySelector(".journey-sub");

  function tier() {
    var lv = parseInt(document.documentElement.getAttribute("data-level") || "3", 10) || 3;
    return lv <= 2 ? 0 : lv === 3 ? 1 : 2;
  }
  function paint() { sub.textContent = next.s[tier()]; }
  paint();

  // re-render the blurb when the reading-level setter changes data-level
  if (window.MutationObserver) {
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-level"] });
  }
})();
