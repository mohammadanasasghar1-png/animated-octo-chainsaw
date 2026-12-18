/* Covalent page-time beacon (first-party, no third parties). Measures, for this page view only:
   active time (tab visible), deepest scroll, time each section was on screen, and link/button clicks.
   Sends small deltas to /_cv when the tab is hidden or closed. Cookie-free: the Worker sets the visitor cookie. */
(function () {
  if (!navigator.sendBeacon || location.protocol !== "https:" || window.top !== window) return;  // not inside the replay player
  var S = sessionStorage, sid = S.getItem("cv_sid");
  if (!sid) { sid = Math.random().toString(36).slice(2) + Date.now().toString(36); S.setItem("cv_sid", sid); }
  var pv = Math.random().toString(36).slice(2) + Date.now().toString(36), t0 = Date.now();
  var active = 0, since = document.visibilityState === "visible" ? Date.now() : 0, maxScroll = 0, clicks = [], secMs = {}, onScreen = new Map();
  function label(el, i) {
    var h = el.querySelector("h1,h2,h3"); var t = (el.id || (h && h.textContent) || "section " + (i + 1)).trim();
    return t.replace(/\s+/g, " ").slice(0, 60);
  }
  function tickSections(now) { onScreen.forEach(function (start, lab) { secMs[lab] = (secMs[lab] || 0) + (now - start); onScreen.set(lab, now); }); }
  var secs = Array.prototype.slice.call(document.querySelectorAll("section, header.hero, [data-cv]"));
  var labels = new Map(secs.map(function (el, i) { return [el, el.getAttribute("data-cv") || label(el, i)]; }));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      var now = Date.now(); es.forEach(function (e) {
        var lab = labels.get(e.target);
        if (e.isIntersecting && document.visibilityState === "visible") { if (!onScreen.has(lab)) onScreen.set(lab, now); }
        else if (onScreen.has(lab)) { secMs[lab] = (secMs[lab] || 0) + (now - onScreen.get(lab)); onScreen.delete(lab); }
      });
    }, { threshold: 0.35 });
    secs.forEach(function (s) { io.observe(s); });
  }
  addEventListener("scroll", function () {
    var d = document.documentElement, h = d.scrollHeight - innerHeight;
    var p = h > 0 ? Math.round(100 * scrollY / h) : 100; if (p > maxScroll) maxScroll = Math.min(p, 100);
  }, { passive: true });
  addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a,button"); if (!a || clicks.length >= 50) return;
    clicks.push([Date.now() - t0, (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60), (a.getAttribute("href") || "").slice(0, 200)]);
  }, true);
  var copies = 0, prints = 0, first = true;
  // Grid trail: GRID columns across the page; square cells, so row = docY / cell.
  var GRID = 64, trail = [], lastCell = "", lastT = 0;
  // Set of grids: every section is its own grid. secAt(docY) = index of the section the point falls in (-1 = none).
  var secTops = [];
  function measure() { secTops = secs.map(function (el) { var r = el.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; }); }
  function secAt(y) { for (var i = 0; i < secTops.length; i++) if (y >= secTops[i][0] && y < secTops[i][1]) return i; return -1; }
  measure(); addEventListener("load", measure); addEventListener("resize", measure);
  function cell() { return Math.max(document.documentElement.scrollWidth, 1) / GRID; }
  function rec(type, x, y) {
    var c = cell(), col = Math.min(GRID - 1, Math.max(0, Math.floor(x / c))), row = Math.max(0, Math.floor(y / c));
    var t = Date.now() - t0, key = type + col + "," + row;
    if (type === "m" && (key === lastCell || t - lastT < 60)) return;
    lastCell = key; lastT = t; if (trail.length < 6000) trail.push([t, type, col, row, secAt(y)]);
  }
  addEventListener("mousemove", function (e) { rec("m", e.pageX, e.pageY); }, { passive: true });
  addEventListener("touchmove", function (e) { var p = e.touches[0]; if (p) rec("t", p.pageX, p.pageY); }, { passive: true });
  addEventListener("mousedown", function (e) { rec("c", e.pageX, e.pageY); }, true);
  var sT = 0; addEventListener("scroll", function () {
    var now = Date.now(); if (now - sT < 150) return; sT = now; var c = cell();
    trail.push([now - t0, "s", Math.round(innerHeight / c), Math.floor(scrollY / c), secAt(scrollY + innerHeight / 2)]);
  }, { passive: true });
  document.addEventListener("copy", function () { copies++; });
  addEventListener("beforeprint", function () { prints++; });
  function send() {
    var now = Date.now(); if (since) { active += now - since; since = now; } tickSections(now);
    if (active < 300 && !clicks.length && !trail.length) return;
    var body = JSON.stringify({ sid: sid, pv: pv, path: location.pathname, active_ms: active, max_scroll: maxScroll, sections: secMs, clicks: clicks,
      screen: screen.width + "x" + screen.height, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ""),
      viewport: innerWidth + "x" + innerHeight, dpr: devicePixelRatio, touch: navigator.maxTouchPoints > 0,
      dark: matchMedia("(prefers-color-scheme: dark)").matches, net: (navigator.connection && navigator.connection.effectiveType) || "",
      mem: navigator.deviceMemory || 0, cores: navigator.hardwareConcurrency || 0, copies: copies, prints: prints,
      entry_ref: first ? document.referrer : "",
      grid: GRID, sec_rows: secTops.map(function (s, i) { var c = cell(); return [labels.get(secs[i]), Math.floor(s[0] / c), Math.ceil(s[1] / c)]; }), doc_rows: Math.ceil(document.documentElement.scrollHeight / cell()), trail: trail.splice(0, 4000) });
    if (navigator.sendBeacon("/_cv", body)) { active = 0; secMs = {}; clicks = []; copies = 0; prints = 0; first = false; }
  }
  document.addEventListener("visibilitychange", function () {
    var now = Date.now();
    if (document.visibilityState === "hidden") { send(); since = 0; onScreen.clear(); }
    else { since = now; }
  });
  addEventListener("pagehide", send);
})();
