/* Covalent page-time beacon (first-party, no third parties). Measures, for this page view only:
   active time (tab visible), deepest scroll, time each section was on screen, link/button clicks, the pointer grid trail,
   film watching, page speed and device settings. Never reads typed text. Full list: /privacy.html
   Sends small deltas to /_cv when the tab is hidden or closed. Cookie-free: the Worker sets the visitor cookie. */
(function () {
  // Addresses are shown without .html; old .html links still open and are tidied in the address bar.
  if (window.top === window && /\.html$/.test(location.pathname))
    history.replaceState(history.state, "", location.pathname.replace(/(\/index)?\.html$/, function (m, i) { return i ? "/" : ""; }) + location.search + location.hash);
  // One page = one name in the visitor log, whichever form of the address was opened: /results is logged as /results.html.
  var logPath = location.pathname.replace(/\/([\w-]+)$/, "/$1.html");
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
  // --- events: small typed records inside this page view ---
  var ev = []; function E(type, data) { if (ev.length < 120) ev.push([Date.now() - t0, type, data == null ? "" : data]); }
  // nth visit of this browser (first-party storage only)
  var visitN = 0, firstSeen = "";
  try { var L = localStorage; firstSeen = L.getItem("cv_first") || new Date().toISOString().slice(0, 10); L.setItem("cv_first", firstSeen);
    if (!S.getItem("cv_counted")) { L.setItem("cv_n", (+L.getItem("cv_n") || 0) + 1); S.setItem("cv_counted", "1"); } visitN = +L.getItem("cv_n") || 1; } catch (e) {}
  // automation flags (bot detection only)
  var auto = [navigator.webdriver ? "wd" : "", (navigator.plugins || []).length === 0 ? "np" : "", (navigator.languages || []).length === 0 ? "nl" : "",
    /Headless/.test(navigator.userAgent) ? "hl" : "", (window.outerWidth === 0 && window.outerHeight === 0) ? "nw" : ""].filter(Boolean).join(",");
  // video engagement
  Array.prototype.forEach.call(document.querySelectorAll("video"), function (v, i) {
    var q = 0, id = "v" + i, prevT = 0, muted = v.muted;
    v.addEventListener("play", function () { E("vplay", id + "@" + Math.round(v.currentTime)); });
    v.addEventListener("pause", function () { if (!v.ended) E("vpause", id + "@" + Math.round(v.currentTime)); });
    v.addEventListener("ended", function () { E("vend", id); });
    v.addEventListener("timeupdate", function () { if (!v.seeking) prevT = v.currentTime; if (!v.duration) return; var n = Math.floor(4 * v.currentTime / v.duration);
      if (n > q && n < 4) { q = n; E("vq", id + ":" + (25 * n)); } });
    v.addEventListener("seeked", function () { E("vseek", id + "@" + Math.round(prevT) + ">" + Math.round(v.currentTime)); prevT = v.currentTime; });
    v.addEventListener("volumechange", function () { var m = v.muted || v.volume === 0; if (m !== muted) { muted = m; E("vmute", id + ":" + (m ? 1 : 0)); } });
  });
  document.addEventListener("fullscreenchange", function () { E("vfull", document.fullscreenElement ? "1" : "0"); });
  function videoPlaying() { var vs = document.querySelectorAll("video"); for (var i = 0; i < vs.length; i++) if (!vs[i].paused && !vs[i].ended) return true; return false; }
  // link intent: file downloads, outbound links, mailto, menu navigation; rage clicks
  var lastClicks = [];
  addEventListener("click", function (e) {
    var now = Date.now(); lastClicks = lastClicks.filter(function (c) { return now - c[0] < 700; });
    lastClicks.push([now, e.pageX, e.pageY]);
    if (lastClicks.length === 3 && Math.abs(lastClicks[0][1] - e.pageX) < 30 && Math.abs(lastClicks[0][2] - e.pageY) < 30) E("rage", secLabelAt(e.pageY));
    var t = e.target;
    if (t && t.closest && !t.closest("a,button,video,input,select,textarea,summary,label,[role=button],[onclick]")) {
      try { if (getComputedStyle(t).cursor === "pointer") E("dead", secLabelAt(e.pageY)); } catch (x) {} }
    var a = t.closest && t.closest("a[href]"); if (!a) return; var h = a.getAttribute("href") || "";
    if (/\.(pdf|zip|pptx?|docx?|xlsx?|csv|mp4)(\?|#|$)/i.test(h)) E("dl", h.slice(0, 120));
    else if (/^mailto:/i.test(h)) E("mail", "");
    else if (/^https?:/i.test(h) && a.host !== location.host) E("out", a.host);
    else if (a.closest("nav, header, footer, .menu")) E("nav", h.slice(0, 80));
    else if (h.charAt(0) !== "#") E("in", h.slice(0, 80));
  }, true);
  document.addEventListener("copy", function () { var s = String(getSelection ? getSelection() : ""), r = null;
    try { r = getSelection().getRangeAt(0).getBoundingClientRect(); } catch (x) {}
    E("copy", s.length + " chars in " + (r ? secLabelAt(r.top + scrollY) : "?")); });
  var selT = 0; document.addEventListener("mouseup", function () { var s = String(getSelection ? getSelection() : ""), now = Date.now();
    if (s.length < 20 || now - selT < 3000) return; selT = now; var r = null; try { r = getSelection().getRangeAt(0).getBoundingClientRect(); } catch (x) {}
    E("sel", s.length + " chars in " + (r ? secLabelAt(r.top + scrollY) : "?")); });
  // key presses: only the fact that find / save / print was pressed. No other key is ever read.
  addEventListener("keydown", function (e) { if (!(e.ctrlKey || e.metaKey)) return; var k = (e.key || "").toLowerCase();
    if (k === "f") E("find", ""); else if (k === "s") E("save", ""); else if (k === "p") E("print", ""); }, true);
  addEventListener("contextmenu", function (e) { E("ctx", ((e.target && e.target.tagName) || "").toLowerCase() + " in " + secLabelAt(e.pageY)); }, true);
  var rzT = 0; addEventListener("resize", function () { clearTimeout(rzT); rzT = setTimeout(function () { E("resize", innerWidth + "x" + innerHeight + "@" + devicePixelRatio); }, 800); });
  // scroll reversals (scrolling back up = re-reading)
  var revs = 0, lastY = scrollY, dir = 0, run = 0;
  addEventListener("scroll", function () { var d = scrollY - lastY; lastY = scrollY; if (!d) return; var nd = d > 0 ? 1 : -1;
    if (nd === dir) run += Math.abs(d); else { if (dir && run > 200) revs++; dir = nd; run = Math.abs(d); } }, { passive: true });
  // device settings beyond the basics (sent with the first beacon of a page view)
  function mq(q) { try { return matchMedia(q).matches; } catch (e) { return false; } }
  var adblock = 0;
  try { var bait = document.createElement("div"); bait.className = "adsbox ad-banner ad-placement"; bait.style.cssText = "position:absolute;left:-999px;top:0;height:10px;width:10px";
    document.body.appendChild(bait); setTimeout(function () { adblock = bait.offsetHeight === 0 ? 1 : 0; bait.remove(); }, 400); } catch (e) {}
  function devInfo() { var w = {}; secs.forEach(function (el) { w[labels.get(el)] = ((el.innerText || el.textContent || "").match(/\S+/g) || []).length; });
    return { langs: (navigator.languages || []).slice(0, 5).join(","), plat: navigator.platform || "", depth: screen.colorDepth || 0,
      orient: (screen.orientation && screen.orientation.type) || "", motion: mq("(prefers-reduced-motion: reduce)") ? 1 : 0, contrast: mq("(prefers-contrast: more)") ? 1 : 0,
      ck: navigator.cookieEnabled ? 1 : 0, dnt: navigator.doNotTrack === "1" ? 1 : 0, gpc: navigator.globalPrivacyControl ? 1 : 0, adb: adblock, w: w }; }
  // page speed as this visitor experienced it
  try {
    new PerformanceObserver(function (l) { var e = l.getEntries(); var x = e[e.length - 1]; if (x) lcp = Math.round(x.startTime); }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { if (!x.hadRecentInput) cls += x.value; }); }).observe({ type: "layout-shift", buffered: true });
  } catch (e) {}
  var lcp = 0, cls = 0, vitalsSent = false;
  function vitals() { if (vitalsSent) return; vitalsSent = true; var n = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {};
    E("vital", "ttfb=" + Math.round(n.responseStart || 0) + ";load=" + Math.round(n.loadEventEnd || 0) + ";lcp=" + lcp + ";cls=" + cls.toFixed(3) + ";type=" + (n.type || "")); }
  addEventListener("error", function (e) { E("err", String(e.message || "").slice(0, 100)); });
  // idle: stop the active clock after 60 s without input (unless a video is playing)
  var lastInput = Date.now(), idle = false;
  ["mousemove", "keydown", "scroll", "touchstart", "click"].forEach(function (n) { addEventListener(n, function () {
    lastInput = Date.now(); if (idle) { idle = false; since = document.visibilityState === "visible" ? Date.now() : 0; E("back", ""); } }, { passive: true, capture: true }); });
  setInterval(function () { if (!idle && since && Date.now() - lastInput > 60000 && !videoPlaying()) {
    active += Math.max(0, lastInput + 5000 - since); since = 0; idle = true; onScreen.clear(); E("idle", ""); } }, 5000);
  // Grid trail: GRID columns across the page; square cells, so row = docY / cell.
  var GRID = 64, trail = [], lastCell = "", lastT = 0;
  // Set of grids: every section is its own grid. secAt(docY) = index of the section the point falls in (-1 = none).
  var secTops = [];
  function measure() { secTops = secs.map(function (el) { var r = el.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; }); }
  function secAt(y) { for (var i = 0; i < secTops.length; i++) if (y >= secTops[i][0] && y < secTops[i][1]) return i; return -1; }
  measure(); addEventListener("load", measure); addEventListener("resize", measure);
  function secLabelAt(y) { var i = secAt(y); return i < 0 ? "-" : labels.get(secs[i]); }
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
    vitals(); if (revs) { E("revs", String(revs)); revs = 0; }
    var now = Date.now(); if (since) { active += now - since; since = now; } tickSections(now);
    if (active < 300 && !clicks.length && !trail.length && !ev.length) return;
    var body = JSON.stringify({ sid: sid, pv: pv, path: logPath, active_ms: active, max_scroll: maxScroll, sections: secMs, clicks: clicks,
      screen: screen.width + "x" + screen.height, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ""),
      viewport: innerWidth + "x" + innerHeight, dpr: devicePixelRatio, touch: navigator.maxTouchPoints > 0,
      dark: matchMedia("(prefers-color-scheme: dark)").matches, net: (navigator.connection && navigator.connection.effectiveType) || "",
      mem: navigator.deviceMemory || 0, cores: navigator.hardwareConcurrency || 0, copies: copies, prints: prints,
      entry_ref: first ? document.referrer : "", auto: auto, visit_n: visitN, first_seen: firstSeen, dev: first ? devInfo() : null, events: ev.splice(0, 60),
      grid: GRID, sec_rows: secTops.map(function (s, i) { var c = cell(); return [labels.get(secs[i]), Math.floor(s[0] / c), Math.ceil(s[1] / c)]; }), doc_rows: Math.ceil(document.documentElement.scrollHeight / cell()), trail: trail.splice(0, 2500) });
    if (navigator.sendBeacon("/_cv", body)) { active = 0; secMs = {}; clicks = []; copies = 0; prints = 0; first = false; }
  }
  document.addEventListener("visibilitychange", function () {
    var now = Date.now();
    if (document.visibilityState === "hidden") { E("hide", ""); send(); since = 0; onScreen.clear(); }
    else { since = idle ? 0 : now; E("show", ""); }
  });
  addEventListener("pagehide", send);
  // long sessions: flush before the 64 KB beacon limit
  setInterval(function () { if (document.visibilityState === "visible" && (trail.length >= 1500 || ev.length >= 40)) send(); }, 15000);
})();
