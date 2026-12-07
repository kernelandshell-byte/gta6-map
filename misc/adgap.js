/* NLM: collapse empty ad boxes when ads can't load (ad blocker, no fill). Does not touch Raptive code, only hides its empty slots. */
(function () {
  'use strict';
  var SEL = '.adthrive-ad,[id^="cls-video-container"]';
  var html = document.documentElement, done = false, seen = new WeakSet();
  function slots() { return [].slice.call(document.querySelectorAll(SEL)); }
  function filled() {
    return slots().some(function (s) { return s.querySelector('iframe,video'); });
  }
  function collapse() {
    if (done || filled()) return;
    done = true;
    var above = 0;
    slots().forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.bottom <= 0) {
        var c = getComputedStyle(s);
        above += r.height + (parseFloat(c.marginTop) || 0) + (parseFloat(c.marginBottom) || 0);
      }
    });
    var st = document.createElement('style');
    st.textContent = 'html.nlm-noads .adthrive-ad,html.nlm-noads [id^="cls-video-container"]{display:none!important}';
    document.head.appendChild(st);
    html.classList.add('nlm-noads');
    if (above) window.scrollBy(0, -above);
  }
  /* 1. Ad blocker: Google's ad script can't be fetched at all */
  function probe() {
    try {
      fetch('https://securepubads.g.doubleclick.net/tag/js/gpt.js', { mode: 'no-cors', cache: 'force-cache', credentials: 'omit' })
        .then(function () {}, function () { if (slots().length) collapse(); else setTimeout(function () { if (slots().length) collapse(); }, 3000); });
    } catch (e) {}
  }
  /* 2. No ads served: a slot sat in view for 8s and nothing on the page has filled */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var s = e.target;
      if (e.intersectionRatio >= 0.5) {
        if (!s._nlmT) s._nlmT = setTimeout(function () { if (!filled()) collapse(); }, 8000);
      } else if (s._nlmT) { clearTimeout(s._nlmT); s._nlmT = 0; }
    });
  }, { threshold: [0, 0.5] }) : null;
  function watch() {
    if (!io || done) return;
    slots().forEach(function (s) { if (!seen.has(s)) { seen.add(s); io.observe(s); } });
  }
  function startWatching() {
    watch();
    var n = 0, iv = setInterval(function () { watch(); if (done || ++n > 60) clearInterval(iv); }, 2000);
  }
  function afterConsent(cb) {
    if (typeof window.__tcfapi !== 'function') return cb();
    var fired = false;
    try {
      window.__tcfapi('addEventListener', 2, function (d, ok) {
        if (!fired && ok && d && (d.eventStatus === 'tcloaded' || d.eventStatus === 'useractioncomplete')) { fired = true; cb(); }
      });
    } catch (e) { cb(); }
  }
  function init() { probe(); afterConsent(startWatching); }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
