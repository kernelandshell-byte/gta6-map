/* NLM reader events for Google Analytics: how far people read, how long they stay, what they click. Not related to Raptive. */
(function () {
  'use strict';
  function send(name, p) { try { if (typeof window.gtag === 'function') window.gtag('event', name, p); } catch (e) {} }
  var body = document.querySelector('.blog-item-content') || document.querySelector('article');
  if (!body) return;
  var meta = {
    writer: ((document.querySelector('.blog-item-meta-wrapper .blog-author-name') || {}).textContent || '').trim(),
    post_category: ((document.querySelector('.blog-item-category') || document.querySelector('.blog-meta-item--categories a') || {}).textContent || '').trim()
  };
  function withMeta(p) { for (var k in meta) if (meta[k]) p[k] = meta[k]; return p; }

  /* How far through the article (body text only, not the related boxes underneath) */
  var marks = [25, 50, 75, 100], hit = {};
  function onScroll() {
    var r = body.getBoundingClientRect(), h = r.height;
    if (h < 200) return;
    var pct = Math.max(0, Math.min(100, ((window.innerHeight - r.top) / h) * 100));
    marks.forEach(function (m) {
      if (!hit[m] && pct >= m) { hit[m] = 1; send('article_progress', withMeta({ percent: m })); }
    });
  }
  var tick = false;
  window.addEventListener('scroll', function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; onScroll(); });
  }, { passive: true });

  /* Time actually spent on the page while the tab is visible */
  var secs = 0, steps = [30, 60, 120, 300], sent = {};
  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    secs += 5;
    steps.forEach(function (s) { if (!sent[s] && secs >= s) { sent[s] = 1; send('article_time', withMeta({ seconds: s })); } });
  }, 5000);

  /* Which internal links people use to keep reading */
  var AREAS = [
    ['.nlm-early', 'read_next_early'], ['.nlmx-rn', 'read_next_inline'], ['.nlmx-more', 'more_on_game'],
    ['.nlm-ab', 'writer_box'], ['.nlmdg-card', 'daily_game'], ['.blog-item-tag, .blog-item-tags', 'tags'],
    ['.nlm-toc, [class*="toc"]', 'table_of_contents'], ['.blog-item-pagination, .item-pagination', 'prev_next'],
    ['header, .header', 'header_menu'], ['footer, #footer-sections', 'footer']
  ];
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.hostname !== location.hostname) return;
    var area = 'other';
    for (var i = 0; i < AREAS.length; i++) { if (a.closest(AREAS[i][0])) { area = AREAS[i][1]; break; } }
    if (area === 'other' && body.contains(a)) area = 'in_text';
    send('internal_click', withMeta({ link_area: area, link_url: u.pathname }));
  }, true);
})();
