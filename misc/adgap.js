/* NLM: hide Raptive's empty ad boxes when ads can't run (ad blocker etc). Does not touch Raptive code. If ads start later, the boxes come back. */
(function () {
  'use strict';
  var SEL = '.adthrive-ad,[id^="cls-video-container"]';
  var html = document.documentElement, start = Date.now(), styled = false;
  function slots() { return [].slice.call(document.querySelectorAll(SEL)); }
  function alive() {
    var gt = window.googletag;
    if (gt && gt.apiReady === true && typeof gt.pubads === 'function') return true;
    return slots().some(function (s) { return s.querySelector('iframe,video'); });
  }
  function aboveHeight() {
    var h = 0;
    slots().forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.height && r.bottom <= 0) {
        var c = getComputedStyle(s);
        h += r.height + (parseFloat(c.marginTop) || 0) + (parseFloat(c.marginBottom) || 0);
      }
    });
    return h;
  }
  function collapse() {
    if (html.classList.contains('nlm-noads')) return;
    if (!styled) {
      var st = document.createElement('style');
      st.textContent = 'html.nlm-noads .adthrive-ad,html.nlm-noads [id^="cls-video-container"]{display:none!important}';
      document.head.appendChild(st); styled = true;
    }
    var up = aboveHeight();
    html.classList.add('nlm-noads');
    if (up) window.scrollBy(0, -up);
  }
  function restore() {
    if (!html.classList.contains('nlm-noads')) return;
    html.classList.remove('nlm-noads');
    var down = aboveHeight();
    if (down) window.scrollBy(0, down);
  }
  function consentPending(cb) {
    if (typeof window.__tcfapi !== 'function') return cb(false);
    var answered = false;
    setTimeout(function () { if (!answered) { answered = true; cb(false); } }, 1500);
    try {
      window.__tcfapi('getTCData', 2, function (d, ok) {
        if (answered) return; answered = true;
        cb(!!(ok && d && d.eventStatus === 'cmpuishown'));
      });
    } catch (e) { if (!answered) { answered = true; cb(false); } }
  }
  function check() {
    if (alive()) { restore(); return; }
    if (!slots().length || Date.now() - start < 3000) return;
    consentPending(function (pending) { if (!pending && !alive()) collapse(); });
  }
  function init() {
    start = Date.now();
    var n = 0, iv = setInterval(function () { check(); if (++n > 120) clearInterval(iv); }, 1000);
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
