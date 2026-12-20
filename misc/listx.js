/* NLM list pages (homepage, sections, tags, writers): clear dates and a Load more button.
   Dates: "06/12/2026" and "23 November 2026" become "6 Dec 2026" (same width, no layout shift).
   Load more: the Older Posts link stays a real link for crawlers; a click adds the next page in place.
   Not related to Raptive. */
(function () {
  'use strict';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function fixDates(root) {
    var r = root || document;
    Array.prototype.forEach.call(r.querySelectorAll('time.blog-date:not([data-nd])'), function (t) {
      var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t.textContent.trim());
      if (m && +m[2] >= 1 && +m[2] <= 12) {
        t.setAttribute('datetime', m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2));
        t.textContent = (+m[1]) + ' ' + MON[+m[2] - 1] + ' ' + m[3];
      }
      t.setAttribute('data-nd', '1');
    });
    Array.prototype.forEach.call(r.querySelectorAll('time.summary-metadata-item--date[datetime]:not([data-nd])'), function (t) {
      var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(t.getAttribute('datetime'));
      if (m) t.textContent = (+m[3]) + ' ' + MON[+m[2] - 1] + ' ' + m[1];
      t.setAttribute('data-nd', '1');
    });
  }

  function prepImages(scope, ref) {
    var sizes = ref ? ref.getAttribute('sizes') : '';
    var style = ref ? ref.getAttribute('style') : '';
    Array.prototype.forEach.call(scope.querySelectorAll('img[data-src]'), function (img) {
      if (img.getAttribute('src')) return;
      var base = img.getAttribute('data-src');
      var done = false;
      try { if (window.ImageLoader && window.ImageLoader.load) { window.ImageLoader.load(img, { load: true }); done = !!img.getAttribute('src'); } } catch (e) {}
      if (done) return;
      img.setAttribute('srcset', [300, 500, 750, 1000, 1500].map(function (w) { return base + '?format=' + w + 'w ' + w + 'w'; }).join(', '));
      if (sizes) img.setAttribute('sizes', sizes);
      if (style) img.setAttribute('style', style);
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.setAttribute('src', base + '?format=750w');
    });
  }

  function loadMore() {
    var nav = document.querySelector('.blog-list-pagination');
    if (!nav) return;
    var grid = nav.parentElement;
    var older = nav.querySelector('.older a');
    if (!older || !grid || grid.querySelectorAll('article').length === 0) return;
    older.textContent = 'Load more posts';
    older.classList.add('nlm-lm');
    var busy = false;
    older.addEventListener('click', function (e) {
      var kb = e.detail === 0; // keyboard activation: move focus to the new posts
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      var href = older.getAttribute('href');
      older.textContent = 'Loading…';
      older.setAttribute('aria-busy', 'true');
      fetch(href + (href.indexOf('?') < 0 ? '?' : '&') + 'format=main-content', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
        .then(function (txt) {
          var d = new DOMParser().parseFromString(txt, 'text/html');
          var g = d.querySelector('.blog-basic-grid');
          if (!g) throw new Error('grid');
          var ref = grid.querySelector('article img[src]');
          var arts = Array.prototype.filter.call(g.children, function (n) { return n.tagName === 'ARTICLE'; });
          if (!arts.length) throw new Error('empty');
          var added = [];
          arts.forEach(function (a) {
            var n = document.importNode(a, true);
            Array.prototype.forEach.call(n.querySelectorAll('[data-animation-role]'), function (el) { el.removeAttribute('data-animation-role'); });
            n.removeAttribute('data-animation-role');
            grid.insertBefore(n, nav);
            added.push(n);
          });
          added.forEach(function (n) { prepImages(n, ref); headings(n.parentNode); });
          featAlt(grid);
          fixDates(grid);
          var first = added[0] && added[0].querySelector('a[href]');
          if (kb && first) { try { first.focus({ preventScroll: true }); } catch (e2) {} }
          var nx = d.querySelector('.blog-list-pagination .older a');
          if (nx) {
            older.setAttribute('href', nx.getAttribute('href'));
            older.textContent = 'Load more posts';
            older.removeAttribute('aria-busy');
            busy = false;
          } else {
            var o = nav.querySelector('.older');
            if (o) o.remove();
            if (!nav.querySelector('a')) nav.remove();
          }
        })
        .catch(function () { location.href = href; });
    });
  }


  // Homepage: label the main feed so it doesn't read as part of "Your games" above it.
  function latestHead() {
    var yg = document.querySelector('.nlmx-yg');
    if (!yg || yg.__nlmLt) return;
    var g = yg.nextElementSibling;
    if (!g || !g.classList.contains('blog-list') || getComputedStyle(yg).display === 'none') return;
    var h = document.createElement('div');
    h.className = 'nlm-latest';
    h.innerHTML = '<h2>Latest posts</h2>';
    h.style.cssText = 'border-bottom:2px solid #f40c9b;padding-bottom:8px;margin:34px 0 0';
    h.firstChild.style.cssText = 'font:700 24px/1.1 Oswald,"NLM Oswald A","NLM Oswald R",sans-serif;text-transform:uppercase;color:#f40c9b;margin:0';
    yg.appendChild(h); // inside the Your games block so it shares its side padding
    // The Your games block re-renders when someone follows a game: put the heading back.
    if (window.MutationObserver && !yg.__nlmLt) {
      yg.__nlmLt = 1;
      new MutationObserver(function () { if (!yg.querySelector('.nlm-latest')) yg.appendChild(h); }).observe(yg, { childList: true });
    }
  }

  // A tag or category with no posts left (for example a tag that was retired) should not be indexed.
  function emptyList() {
    if (!/^\/blog\/(tag|category)\//.test(location.pathname)) return;
    if (document.querySelector('.blog-basic-grid article, .blog-list article')) return;
    if (document.querySelector('meta[name="robots"][data-nlm]')) return;
    var m = document.createElement('meta');
    m.name = 'robots'; m.content = 'noindex, follow'; m.setAttribute('data-nlm', '1');
    document.head.appendChild(m);
  }

  // Reviews section: link to the table of every review by score.
  function reviewScores() {
    if (!/^\/blog\/category\/Review\/?$/i.test(location.pathname)) return;
    var h = document.querySelector('.nlmlh h1');
    if (!h || document.querySelector('.nlmlh .nlm-rs')) return;
    var a = document.createElement('a');
    a.className = 'tm nlm-rs';
    a.href = '/review-scores';
    a.innerHTML = 'Every review by score &rarr;';
    h.parentNode.insertBefore(a, h.nextSibling);
  }

  // One H1 per page: post titles in the feed become H2 (same classes, so they look the same).
  // Category, tag and writer pages already have their own H1; on the homepage the site name takes it.
  function headings(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('.blog-basic-grid h1.blog-title, .blog-list h1.blog-title'), function (h) {
      var n = document.createElement('h2');
      Array.prototype.forEach.call(h.attributes, function (a) { n.setAttribute(a.name, a.value); });
      while (h.firstChild) n.appendChild(h.firstChild);
      h.parentNode.replaceChild(n, h);
    });
    if (root || document.querySelector('h1')) return;
    // the header prints the site name twice (desktop and mobile bar): use the one on screen
    var ts = Array.prototype.slice.call(document.querySelectorAll('.header-title-text'));
    var t = ts.filter(function (e) { return e.offsetWidth > 0; })[0] || ts[0];
    var a = t && t.querySelector('a');
    if (a && !t.querySelector('h1')) {
      var h1 = document.createElement('h1');
      h1.style.cssText = 'all:unset;display:contents'; // no box of its own, so nothing moves
      a.parentNode.insertBefore(h1, a);
      h1.appendChild(a);
    }
  }

  // Category, tag, writer and older-posts pages hide Editor's Picks. Stop its six cover images from
  // being fetched at full size while hidden (this runs before the theme's image loader).
  function skipHidden() {
    if (!document.documentElement.classList.contains('nlm-f')) return;
    Array.prototype.forEach.call(document.querySelectorAll('section[data-section-id="63c15eaf5d1ebd0900457dc8"] img'), function (img) {
      if (img.getAttribute('src')) return;
      ['data-src', 'data-image', 'data-load', 'srcset'].forEach(function (a) { img.removeAttribute(a); });
      img.setAttribute('loading', 'lazy');
    });
  }

  // Homepage "Your games" picker: offer every game that has a hub, not only the first six.
  var MORE_HUBS = ['Fortnite', 'Resident Evil', 'Slay the Spire 2', 'Tomodachi Life', 'Pokemon'];
  function moreGames() {
    var yg = document.querySelector('.nlmx-yg');
    if (!yg) return;
    var add = function () {
      var gl = yg.querySelector('.gl');
      if (!gl || !gl.querySelector('button.pick[data-g]')) return; // only while the picker is showing
      MORE_HUBS.forEach(function (g) {
        if (gl.querySelector('button[data-g="' + g + '"]')) return;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'pick'; b.setAttribute('data-g', g); b.setAttribute('aria-pressed', 'false');
        b.textContent = '+ ' + g;
        gl.appendChild(b);
      });
    };
    add();
    if (window.MutationObserver && !yg.__nlmMg) {
      yg.__nlmMg = 1;
      new MutationObserver(add).observe(yg, { childList: true });
    }
  }


  // Featured images: Squarespace prints them with an empty alt (and Editor's Picks just repeats the title),
  // and there is no field for it. Fill in a description from misc/feat-alt.json, keyed by file name.
  // Anything not in the file falls back to the post title.
  var ALT = null, ALT_WAIT = [];
  function featAlt(root) {
    var r = root || document;
    var imgs = Array.prototype.filter.call(r.querySelectorAll('article .image-wrapper img, .summary-thumbnail img, section[data-section-id="63c15eaf5d1ebd0900457dc8"] img'), function (img) { return !img.hasAttribute('data-nalt'); });
    if (!imgs.length) return;
    if (!ALT) {
      ALT_WAIT.push(root || null);
      if (ALT_WAIT.length > 1) return;
      fetch('https://kernelandshell-byte.github.io/gta6-map/misc/feat-alt.json')
        .then(function (x) { return x.json(); })
        .catch(function () { return {}; })
        .then(function (m) { ALT = m || {}; var w = ALT_WAIT; ALT_WAIT = []; w.forEach(function (x) { featAlt(x); }); });
      return;
    }
    imgs.forEach(function (img) {
      var u = img.getAttribute('data-src') || img.getAttribute('data-image') || img.getAttribute('src') || '';
      var f = u.split('?')[0].replace(/\/+$/, '').split('/').pop() || '';
      try { f = decodeURIComponent(f.replace(/\+/g, ' ')); } catch (e) {}
      var a = ALT[f];
      if (!a && !img.getAttribute('alt')) {
        var card = img.closest('article, .summary-item');
        var t = card && card.querySelector('.blog-title, .summary-title, h1, h2');
        a = t ? t.textContent.trim() : '';
      }
      if (a) img.setAttribute('alt', a);
      img.setAttribute('data-nalt', '1');
    });
  }

  function init() { skipHidden(); headings(); fixDates(); loadMore(); latestHead(); moreGames(); emptyList(); reviewScores(); featAlt(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', function () { fixDates(); latestHead(); moreGames(); featAlt(); setTimeout(function () { latestHead(); moreGames(); }, 1500); });
})();
