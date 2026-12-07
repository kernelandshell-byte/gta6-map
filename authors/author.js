/* NLM author pages: latest posts by this writer. Not related to Raptive. */
(function () {
  'use strict';
  var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(t) { var d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function run() {
    Array.prototype.forEach.call(document.querySelectorAll('.nlma-list[data-author]'), function (box) {
      if (box.getAttribute('data-done')) return;
      box.setAttribute('data-done', '1');
      var id = box.getAttribute('data-author'), n = +(box.getAttribute('data-n') || 10);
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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
