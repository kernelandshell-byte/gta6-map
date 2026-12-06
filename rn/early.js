/* NLM early Read next card.
   Adds one extra same-game card near the top of a post, before the 2nd H3
   (or before the 4th paragraph on posts without sections).
   Reuses the "More on <game>" list the site script already loaded, so no extra request.
   At most one card per ~600 words in total, never on screen (no layout shift),
   never next to an ad, never close to another Read next card. */
(function () {
  'use strict';
  if (window.__nlmEarly) return;
  window.__nlmEarly = 1;
  var content = document.querySelector('.blog-item-content');
  if (!content) return;

  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function path(h) { try { return new URL(h, location.href).pathname.replace(/\/$/, ''); } catch (e) { return ''; } }
  function words(el) { return (el.textContent || '').trim().split(/\s+/).filter(Boolean).length; }
  function isAd(el) { return !!el && /adthrive|raptive/i.test((el.className || '') + ' ' + (el.id || '')); }
  function after(a, b) { return !!(a.compareDocumentPosition(b) & 4); } // b comes after a

  var tries = 0;
  function wait() {
    var box = document.querySelector('.nlmx-more');
    if (box) { try { go(box); } catch (e) {} return; }
    // the site script only loads its list once the reader nears the 2nd H3 (later on phones), so keep checking cheaply
    if (++tries < 600) setTimeout(wait, 1000);
  }

  function go(box) {
    var hd = box.querySelector('h2');
    var m = hd && /^More on (.+)$/.exec(hd.textContent.trim());
    if (!m) return; // only same-game links, never the generic feed
    var game = m[1], raw = null;
    try { raw = JSON.parse(sessionStorage.getItem('nlmx2:/blog/tag/' + encodeURIComponent(game) + '?format=main-content') || 'null'); } catch (e) {}
    if (!raw || !raw.d) return;

    var used = {};
    used[path(location.href)] = 1;
    $$('a[href]', content).concat($$('a[href]', box), $$('a.nlmx-rn')).forEach(function (a) { used[path(a.getAttribute('href'))] = 1; });

    var d = new DOMParser().parseFromString(raw.d, 'text/html'), pick = null;
    $$('article', d).some(function (a) {
      var l = a.querySelector('.blog-title a, h1 a');
      if (!l) return false;
      var u = path(l.getAttribute('href'));
      if (!u || used[u]) return false;
      var im = a.querySelector('img');
      pick = { u: u, t: l.textContent.trim(), img: im ? (im.getAttribute('data-src') || im.getAttribute('src') || '') : '' };
      return true;
    });
    if (!pick) return;

    var hs = $$('h3', content).filter(function (h) { return !h.closest('.nlmx-cl'); });
    var ps = $$('p', content).filter(function (p) { return !p.closest('li, blockquote, .nlmx-cl, a') && words(p) > 6; });
    // all running text, lists included, to measure where things sit
    var txt = $$('p', content).filter(function (p) { return !p.closest('.nlmx-cl, a'); });
    function wpos(el) { var w = 0; txt.forEach(function (p) { if (after(p, el)) w += words(p); }); return w; }
    var total = 0;
    txt.forEach(function (p) { total += words(p); });
    if (total < 350) return;
    var rn = $$('a.nlmx-rn', content);
    // roughly one card per 600 words, like the big guide sites: 1 under 700 words, 2 under 1,400, 3 above
    var budget = total < 700 ? 1 : (total < 1400 ? 2 : 3);
    if (rn.length >= budget) return;

    // spots to try, in order: before the 2nd H3, inside the 2nd section after its first paragraph,
    // before the 3rd H3 (only if that is still in the first half), or before the 4th paragraph on posts without sections
    var cands = [];
    if (hs.length >= 2) {
      cands.push(hs[1]);
      var inSec = ps.filter(function (p) { return after(hs[1], p) && (!hs[2] || after(p, hs[2])); });
      if (inSec.length >= 2) cands.push(inSec[1]);
      if (hs[2] && hs.length >= 6) cands.push(hs[2]);
    } else if (ps.length >= 6) {
      cands.push(ps[3]);
    }

    function okSpot(t) {
      // enough reading above it, so it never sits right under the hook
      var at = wpos(t);
      if (at < 120) return false;
      // well before the first card the site script placed (at least 300 words of reading in between)
      if (rn.length) {
        if (!after(t, rn[0])) return false;
        if (wpos(rn[0]) - at < 300) return false;
      }
      // never touching an ad
      var host = t.parentElement && t === t.parentElement.firstElementChild ? (t.closest('.sqs-block') || t) : t;
      if (isAd(t) || isAd(host) || isAd(host.previousElementSibling) || isAd(t.previousElementSibling)) return false;
      // only while it is still below the screen, so nothing the reader sees moves
      if (t.getBoundingClientRect().top < window.innerHeight + 150) return false;
      return true;
    }
    var target = null;
    cands.some(function (t) { if (okSpot(t)) { target = t; return true; } return false; });
    if (!target) return;

    var a = document.createElement('a');
    a.className = 'nlmx-rn nlm-early';
    a.href = pick.u;
    a.innerHTML = (pick.img ? '<img src="' + esc(pick.img + (pick.img.indexOf('?') < 0 ? '?' : '&') + 'format=300w') + '" alt="" loading="lazy" width="112" height="63">' : '') +
      '<span><span class="k">Read next</span><span class="t">' + esc(pick.t) + '</span></span>';
    target.parentNode.insertBefore(a, target);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wait);
  else wait();
})();
