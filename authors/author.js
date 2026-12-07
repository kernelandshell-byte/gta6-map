/* NLM writers: author page lists, profile links and post byline schema. Not related to Raptive. */
(function () {
  'use strict';
  var SITE = 'https://www.neonlightsmedia.com';
  var LOGO = 'https://static1.squarespace.com/static/5f5a3ad1b3aa75691878d2a5/t/6b15e2fd49ce7d1d8be92879/1796596477714/nlm-home-social.jpg';
  // Profile links per writer: [label, url]. Fill these in when the links are ready.
  var W = {
    '63d4a80ab24cc745fcd52935': { slug: 'josh', name: 'Josh', role: 'Founder and editor-in-chief', links: [],
      box: 'Founder and editor', bio: "Started NeonLightsMedia in 2022. Way too many hours in The Binding of Isaac, strong opinions on everything else, and he'll tell you straight when a game isn't worth your money." },
    '6a5a6d828698ed372eee5f76': { slug: 'harper', name: 'Harper', role: 'Guides writer', links: [],
      box: 'Guides and builds', bio: 'Plays the long ones to the credits, then goes back for 100%. Just as happy on a Stardew farm as in a sweaty Marvel Rivals lobby.' },
    '6a5aaaa09359ff0b374cd25b': { slug: 'jori', name: 'Jori', role: 'News and guides writer', links: [],
      box: 'News and rumor mill', bio: "Runs the news desk and the Rumor Mill, and works out which leaks are actually real. Off the clock it's Battlefield and ARC Raiders." }
  };
  var AV = 'https://kernelandshell-byte.github.io/gta6-map/authors/av/';
  var BY_NAME = {};
  Object.keys(W).forEach(function (id) { W[id].id = id; BY_NAME[W[id].name] = W[id]; });
  var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(t) { var d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function url(w) { return SITE + '/authors/' + w.slug; }
  function person(w) {
    var p = { '@type': 'Person', '@id': url(w) + '#person', name: w.name, url: url(w), jobTitle: w.role,
      worksFor: { '@type': 'Organization', name: 'NeonLightsMedia', url: SITE } };
    if (w.links.length) p.sameAs = w.links.map(function (l) { return l[1]; });
    return p;
  }
  function ldScripts() { return Array.prototype.slice.call(document.querySelectorAll('script[type="application/ld+json"]')); }

  /* Author pages */
  function authorPage() {
    Array.prototype.forEach.call(document.querySelectorAll('.nlma-list[data-author]'), function (box) {
      if (box.getAttribute('data-done')) return;
      box.setAttribute('data-done', '1');
      var id = box.getAttribute('data-author'), n = +(box.getAttribute('data-n') || 10), w = W[id];
      if (w) {
        if (w.links.length && !document.querySelector('.nlma .links')) {
          var h = document.createElement('div');
          h.innerHTML = '<h2>Find ' + esc(w.name) + ' online</h2><ul class="chips links">' + w.links.map(function (l) {
            return '<li><a href="' + esc(l[1]) + '" rel="me noopener" target="_blank">' + esc(l[0]) + '</a></li>';
          }).join('') + '</ul>';
          var bio = document.querySelector('.nlma .bio');
          if (bio) while (h.firstChild) bio.parentNode.insertBefore(h.lastChild, bio.nextSibling);
        }
        ldScripts().forEach(function (s) {
          try {
            var j = JSON.parse(s.textContent);
            if (j['@type'] === 'ProfilePage') { j.mainEntity = person(w); s.textContent = JSON.stringify(j); }
          } catch (e) {}
        });
      }
      fetch('/blog?author=' + id + '&format=json', { credentials: 'same-origin' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var items = (d.items || []).slice(0, n);
          if (!items.length) { box.innerHTML = ''; return; }
          box.innerHTML = items.map(function (i) {
            var img = i.assetUrl ? '<img src="' + esc(i.assetUrl + '?format=300w') + '" alt="" loading="lazy" width="120" height="68">' : '<span class="ph"></span>';
            var cat = (i.categories && i.categories[0]) || '';
            return '<a class="it" href="' + esc(i.fullUrl) + '">' + img + '<span class="tx"><span class="mt">' + esc(cat) + (cat ? ' &middot; ' : '') + day(i.publishOn) + '</span><span class="tt">' + esc(i.title) + '</span></span></a>';
          }).join('');
        })
        .catch(function () { box.innerHTML = ''; });
    });
  }

  /* Blog posts: byline links and Article author schema */
  function post() {
    if (!document.querySelector('.blog-item-wrapper, article.entry')) return;
    var nameEl = document.querySelector('.blog-item-meta-wrapper .blog-author-name');
    var name = nameEl ? nameEl.textContent.trim() : '';
    var w = BY_NAME[name];
    if (w) {
      Array.prototype.forEach.call(document.querySelectorAll('a[href*="author=' + w.id + '"]'), function (a) { a.href = '/authors/' + w.slug; });
      if (!document.querySelector('.nlm-ab')) {
        var box = document.createElement('aside');
        box.className = 'nlm-ab';
        box.innerHTML = '<img alt="' + esc(w.name + ', ' + w.box) + ' at NeonLightsMedia" width="88" height="88" loading="lazy" src="' + AV + w.slug + '.webp">' +
          '<div><p class="nlm-ab-k">' + esc(w.box) + '</p><p class="nlm-ab-n"><a href="/authors/' + w.slug + '" style="color:inherit;text-decoration:none">' + esc(w.name) + '</a></p>' +
          '<p class="nlm-ab-b">' + esc(w.bio) + '</p>' +
          '<p class="nlm-ab-more" style="margin:6px 0 0;font:600 13px/1.3 Inter,sans-serif"><a href="/authors/' + w.slug + '" style="color:#ff7ccc">More from ' + esc(w.name) + ' &rarr;</a></p></div>';
        var prof = document.querySelector('.blog-item-author-profile-wrapper');
        if (prof) { prof.style.display = 'none'; prof.parentNode.insertBefore(box, prof); }
        else { var cw = document.querySelector('.blog-item-content-wrapper'); if (cw) cw.appendChild(box); }
      }
    }
    ldScripts().forEach(function (s) {
      try {
        var j = JSON.parse(s.textContent);
        if (!j.headline || typeof j.author !== 'string') return;
        var a = j.author.trim();
        if (BY_NAME[a]) j.author = person(BY_NAME[a]);
        else if (/^NLM Guide Team$/i.test(a)) j.author = { '@type': 'Organization', name: 'NeonLightsMedia', url: SITE };
        else j.author = { '@type': 'Person', name: a };
        if (j.publisher) {
          j.publisher['@type'] = 'Organization';
          if (!j.publisher.url) j.publisher.url = SITE;
          if (j.publisher.logo && !j.publisher.logo.url) j.publisher.logo.url = LOGO;
        }
        s.textContent = JSON.stringify(j);
      } catch (e) {}
    });
  }

  function run() { authorPage(); post(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* Post page UI: highlight the section you're reading in the table of contents,
   and label the post navigation by date (the theme's "Previous" is the newer post). Not related to Raptive. */
(function () {
  'use strict';
  function toc(n) {
    var t = document.getElementById('custom-toc');
    if (!t) { if ((n || 0) < 10) setTimeout(function () { toc((n || 0) + 1); }, 300); return; }
    var items = [];
    Array.prototype.forEach.call(t.querySelectorAll('a[href^="#"]'), function (a) {
      var h = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      if (h) items.push({ a: a, h: h });
    });
    if (!items.length) return;
    var st = document.createElement('style');
    st.textContent = '#custom-toc a.nlm-on{color:#fff!important}';
    document.head.appendChild(st);
    var cur = null, queued = false;
    function upd() {
      queued = false;
      var line = window.innerHeight * 0.45, on = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].h.getBoundingClientRect().top <= line) on = items[i]; else break;
      }
      if (on === cur) return;
      if (cur) cur.a.classList.remove('nlm-on');
      if (on) on.a.classList.add('nlm-on');
      cur = on;
    }
    window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
  function pager() {
    var L = [['prev', 'Newer post'], ['next', 'Older post']];
    L.forEach(function (x) {
      Array.prototype.forEach.call(document.querySelectorAll('.item-pagination-link--' + x[0] + ' .item-pagination-prev-next, .item-pagination-link--' + x[0] + ' .visually-hidden'), function (e) { e.textContent = x[1]; });
    });
  }
  function run() { pager(); toc(0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
