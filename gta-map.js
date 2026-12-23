/* NLM GTA 6 checklist map. <div class="nlm-map" data-gta="gta-6/leonida/"></div> plus leaflet.js and map.css */
(function () {
  'use strict';
  var REGIONS = ['Vice City', 'Vice-Dale County', 'Kelly County', 'Lummox County', 'Leonard County', 'Mariana County'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(key, fallback) {
    var mem = fallback;
    return {
      get: function () { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : mem; } catch (e) { return mem; } },
      set: function (v) { mem = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
    };
  }
  // WAiNK blip as it shows on the in-game map: dark disc, white eight-point burst
  var BLIP = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.5" class="bg"/><g class="burst">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M16 16 L14.4 10 Q16 4.6 17.6 10 Z" transform="rotate(' + a + ' 16 16)"/>'; }).join('') + '</g></svg>';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init(root) {
    var base = root.getAttribute('data-gta') || '';
    root.innerHTML =
      '<aside class="nlm-side">' +
        '<div class="nlm-top"><div class="nlm-title"><b>Loading map…</b></div><button class="nlm-btn nlm-toggle" type="button" aria-expanded="true">Menu</button></div>' +
        '<div class="nlm-search"><input type="search" placeholder="Search shops, collectibles, landmarks" aria-label="Search the map" autocomplete="off"><ul class="nlm-results" hidden aria-live="polite"></ul></div>' +
        '<div class="nlm-progress"><div class="nlm-bar"><i></i></div><span></span></div>' +
        '<div class="nlm-tabs" role="tablist" style="grid-template-columns:auto auto auto auto auto">' +
          '<button role="tab" data-tab="cats" aria-selected="true" aria-controls="nlm-p-cats">Map</button><button role="tab" data-tab="cards" aria-selected="false" aria-controls="nlm-p-cards">Cards</button><button role="tab" data-tab="list" aria-selected="false" aria-controls="nlm-p-list">WAiNK</button><button role="tab" data-tab="route" aria-selected="false" aria-controls="nlm-p-route">Route <span class="nlm-badge" hidden></span></button><button role="tab" data-tab="more" aria-selected="false" aria-controls="nlm-p-more">Save</button>' +
        '</div>' +
        '<div class="nlm-pane" role="tabpanel" id="nlm-p-cats" data-pane="cats"></div><div class="nlm-pane" role="tabpanel" id="nlm-p-cards" data-pane="cards" hidden></div><div class="nlm-pane" role="tabpanel" id="nlm-p-list" data-pane="list" hidden></div><div class="nlm-pane" role="tabpanel" id="nlm-p-route" data-pane="route" hidden></div><div class="nlm-pane" role="tabpanel" id="nlm-p-more" data-pane="more" hidden></div>' +
      '</aside>' +
      '<div class="nlm-canvas"><div class="nlm-leaflet"></div><div class="nlm-banner" hidden></div></div>';
    var $ = function (s) { return root.querySelector(s); };
    var side = $('.nlm-side'), input = $('.nlm-search input'), results = $('.nlm-results'), banner = $('.nlm-banner');
    var panes = {}; Array.prototype.forEach.call(root.querySelectorAll('.nlm-pane'), function (p) { panes[p.dataset.pane] = p; });

    var getJSON = function (u) { return fetch(base + u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); };
    Promise.all([getJSON('landmarks.json'), getJSON('markers.json').catch(function () { return null; }), getJSON('labels.json').catch(function () { return []; })]).then(function (r) { build(r[0], r[1], r[2]); })
      .catch(function () { $('.nlm-title').textContent = 'The map could not load. Try a refresh.'; });

    function build(data, extra, labels) {
      var X = extra || { cats: [], markers: [] };
      var B = data.bounds, T = data.tiles;
      var foundStore = store('nlm-found-' + data.map, {}), found = foundStore.get();
      // personal notes on any place, kept in this browser and in the progress code
      var noteStore = store('nlm-notes-' + data.map, {}), notes = noteStore.get(), editing = {};
      function noteBlock(id) {
        if (editing[id]) return '<div class="nlm-noteedit"><textarea maxlength="500" rows="3" aria-label="Your note" placeholder="Anything worth remembering, like where the code is or the best time to go">' + esc(notes[id] || '') + '</textarea>' +
          '<div class="nlm-actions"><button class="nlm-btn on" data-act="notesave" type="button">Save note</button><button class="nlm-btn" data-act="notecancel" type="button">Cancel</button>' + (notes[id] ? '<button class="nlm-btn" data-act="notedel" type="button">Delete</button>' : '') + '</div></div>';
        return notes[id] ? '<p class="nlm-note"><b>Your note</b>' + esc(notes[id]) + '</p>' : '';
      }
      function noteAct(id, act, el) {
        if (act === 'note') editing[id] = 1;
        else if (act === 'notecancel') delete editing[id];
        else if (act === 'notesave') { var v = el.querySelector('.nlm-noteedit textarea').value.trim(); if (v) notes[id] = v.slice(0, 500); else delete notes[id]; noteStore.set(notes); delete editing[id]; }
        else if (act === 'notedel') { delete notes[id]; noteStore.set(notes); delete editing[id]; }
        else return false;
        return true;
      }
      function noteBtn(id) { return editing[id] ? '' : '<button class="nlm-btn" data-act="note" type="button">' + (notes[id] ? 'Edit note' : 'Add note') + '</button>'; }
      function focusNote(mk) { var t = mk.getPopup().getElement() && mk.getPopup().getElement().querySelector('.nlm-noteedit textarea'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }
      var routeStore = store('nlm-route-' + data.map, []), route = routeStore.get();
      var state = { regions: {}, irlOnly: false, hideFound: false, lmOn: true };
      REGIONS.forEach(function (r) { state.regions[r] = true; });
      var byId = {}; data.markers.forEach(function (m) { byId[m.id] = m; });
      route = route.filter(function (id) { return byId[id]; });
      $('.nlm-title').innerHTML = X.markers.length ? '<b>GTA 6 Interactive Map</b><span>' + (X.markers.length + data.markers.length).toLocaleString('en') + ' places · all double-checked</span>' : '<b>' + esc(data.title) + '</b><span>All ' + data.markers.length + ' scan spots · checked ' + esc(data.checked) + '</span>';

      var maxZ = T.maxNative + 1;
      var map = L.map($('.nlm-leaflet'), { crs: L.CRS.Simple, fadeAnimation: false, minZoom: -1, maxZoom: maxZ, zoomSnap: 1, zoomDelta: 1, wheelPxPerZoomLevel: 120, attributionControl: false });
      $('.nlm-leaflet').style.background = T.sea;
      var bounds = L.latLngBounds([[-B[1][1], B[0][0]], [-B[0][1], B[1][0]]]);
      var coverB = T.cover ? L.latLngBounds([[-T.cover[1][1], T.cover[0][0]], [-T.cover[0][1], T.cover[1][0]]]) : bounds;
      if (T.overview) { map.createPane('nlm-under').style.zIndex = 150; L.imageOverlay(base + T.overview, coverB, { interactive: false, pane: 'nlm-under' }).addTo(map); }
      L.tileLayer(base + T.path, { tileSize: T.size, minZoom: T.overview ? (T.minNative || 0) : -1, maxZoom: maxZ, minNativeZoom: T.minNative || 0, maxNativeZoom: T.maxNative, noWrap: true, keepBuffer: 1, bounds: T.cover ? L.latLngBounds([[-T.cover[1][1], T.cover[0][0]], [-T.cover[0][1], T.cover[1][0]]]) : undefined }).addTo(map);
      map.setMaxBounds(bounds.pad(0.25));
      map.fitBounds(bounds);
      var ll = function (m) { return m._ll || (m._ll = L.latLng(-m.pos[1], m.pos[0])); };
      L.control.attribution({ prefix: false }).addAttribution('Map © Rockstar Games · tiles and area names via <a href="https://map.gtadb.org" target="_blank" rel="noopener">GTADB</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>').addTo(map);
      map.createPane('nlm-labels').style.zIndex = 650;
      (labels || []).forEach(function (l) {
        L.marker(L.latLng(-l.pos[1], l.pos[0]), { pane: 'nlm-labels', interactive: false, keyboard: false, icon: L.divIcon({ className: 'nlm-label t' + l.tier, iconSize: null, html: '<span>' + esc(l.t) + '</span>' }) }).addTo(map);
      });
      var sizeByZoom = function () { var z = Math.round(map.getZoom()); root.setAttribute('data-z', z); root.classList.toggle('nlm-far', z < 1); root.classList.toggle('nlm-vfar', z < 0); };
      map.on('zoomend', sizeByZoom); sizeByZoom();

      var layers = {};
      data.markers.forEach(function (m) {
        var icon = L.divIcon({ className: '', iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14], html: '<div class="nlm-num' + (m.irl ? ' irl' : '') + '" data-id="' + esc(m.id) + '">' + BLIP + '<b>' + m.n + '</b></div>' });
        var mk = L.marker(ll(m), { icon: icon, title: m.n + '. ' + m.name, riseOnHover: true });
        mk.bindPopup(function () { return popup(m); }, { maxWidth: 300, minWidth: 240, autoPanPadding: [30, 30] });
        mk.on('popupopen', function () { wire(m, mk); post(m.id); });
        layers[m.id] = mk;
      });
      var SETS = [], cards = [], cardSet = null, line2;
      function isFound(m) { return !!found[m.id]; }
      var line = L.polyline([], { color: '#ff2e88', weight: 4, opacity: 0.9, lineJoin: 'round', interactive: false }).addTo(map);
      line2 = L.polyline([], { color: '#ff2e88', weight: 4, opacity: 0.9, lineJoin: 'round', interactive: false }).addTo(map);

      function popup(m) {
        var inR = route.indexOf(m.id) >= 0;
        return '<div class="nlm-pop"><h3>' + m.n + '. ' + esc(m.name) + '</h3><div class="cat">WAiNK Landmark · ' + esc(m.place) + ', ' + esc(m.region) + '</div>' +
          (m.irl ? '<p class="irl"><b>Real-life match:</b> ' + esc(m.irl) + '</p>' : '') +
          '<p class="mute">Scan it on foot with the WAiNK app on your phone. It won\'t scan from a vehicle.</p>' + noteBlock(m.id) +
          (editing[m.id] ? '' : '<div class="nlm-actions"><button class="nlm-btn" data-act="found" type="button">' + (found[m.id] ? '✓ Scanned' : 'Mark as scanned') + '</button>' +
          '<button class="nlm-btn" data-act="route" type="button">' + (inR ? 'In route ✓' : 'Add to route') + '</button>' + noteBtn(m.id) +
          '<button class="nlm-btn" data-act="link" type="button">Copy link</button></div>') + '</div>';
      }
      function wire(m, mk) {
        var el = mk.getPopup().getElement(); if (!el) return;
        el.onclick = function (e) {
          var b = e.target.closest('button'); if (!b) return;
          e.stopPropagation();
          var rerender = function () { setTimeout(function () { if (mk.isPopupOpen()) { mk.setPopupContent(popup(m)); wire(m, mk); focusNote(mk); } }, 0); };
          if (noteAct(m.id, b.dataset.act, el)) { refresh(); rerender(); return; }
          if (b.dataset.act === 'found') { toggleFound(m.id); rerender(); }
          if (b.dataset.act === 'route') { var i = route.indexOf(m.id); if (i >= 0) route.splice(i, 1); else route.push(m.id); saveRoute(); rerender(); }
          if (b.dataset.act === 'link') copy((root.getAttribute('data-share') || location.href.split('#')[0]) + '#' + m.id, b);
        };
      }
      function toggleFound(id) { if (found[id]) delete found[id]; else found[id] = 1; foundStore.set(found); refresh(); }
      function copy(text, btn) {
        var done = function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1400); };
        var show = function () { banner.hidden = false; banner.innerHTML = 'Copy this: <input readonly value="' + esc(text) + '"> <button class="nlm-btn" type="button">Close</button>'; banner.querySelector('input').select(); banner.querySelector('button').onclick = function () { banner.hidden = true; }; };
        try { navigator.clipboard.writeText(text).then(done, show); } catch (e) { show(); }
      }
      function post(id) {
        try { history.replaceState(null, '', '#' + id); } catch (e) {}
        try { if (window.parent !== window) window.parent.postMessage({ type: 'nlm-map', id: id }, '*'); } catch (e) {}
      }

      function visible(m) {
        if (!state.lmOn || cardSet) return false;
        if (!state.regions[m.region]) return false;
        if (state.irlOnly && !m.irl) return false;
        if (state.hideFound && found[m.id]) return false;
        return true;
      }
      function refresh() {
        data.markers.forEach(function (m) {
          var mk = layers[m.id], on = visible(m);
          if (on && !map.hasLayer(mk)) mk.addTo(map);
          if (!on && map.hasLayer(mk)) mk.remove();
          var el = mk.getElement(); if (el && el.firstElementChild) { el.firstElementChild.classList.toggle('found', !!found[m.id]); el.firstElementChild.classList.toggle('noted', !!notes[m.id]); }
        });
        var n = data.markers.filter(function (m) { return found[m.id]; }).length;
        var onCards = !panes.cards.hidden && cards.length, cn = onCards ? cards.filter(isFound).length : 0;
        $('.nlm-progress i').style.width = (onCards ? 100 * cn / cards.length : 100 * n / data.markers.length) + '%';
        $('.nlm-progress span').textContent = onCards ? cn + ' of ' + cards.length + ' cards found' : n + ' of ' + data.markers.length + ' landmarks scanned';
        renderList(); renderRoute(); renderCats(); renderCards(); renderNotes(); cull();
      }

      // checklist, grouped by region, in-game order inside each group
      function renderList() {
        var html = REGIONS.map(function (r) {
          var list = data.markers.filter(function (m) { return m.region === r; });
          if (!list.length) return '';
          var f = list.filter(function (m) { return found[m.id]; }).length;
          return '<div class="nlm-group' + (state.regions[r] ? '' : ' off') + '"><div class="nlm-ghead"><b>' + esc(r) + '</b><span>' + f + '/' + list.length + '</span></div><ul class="nlm-check">' +
            list.map(function (m) {
              return '<li class="' + (found[m.id] ? 'done' : '') + (visible(m) ? '' : ' hid') + '"><label><input type="checkbox" data-found="' + esc(m.id) + '"' + (found[m.id] ? ' checked' : '') + '><span class="no">' + m.n + '</span></label>' +
                '<button type="button" data-go="' + esc(m.id) + '">' + esc(m.name) + (m.irl ? ' <i class="tw" title="Has a real-life match">IRL</i>' : '') + '<em>' + esc(m.place) + '</em></button></li>';
            }).join('') + '</ul></div>';
        }).join('');
        panes.list.innerHTML = '<div class="nlm-chips">' + REGIONS.map(function (r) {
          var c = data.markers.filter(function (m) { return m.region === r; }).length;
          return '<button class="nlm-chip" type="button" data-region="' + esc(r) + '" aria-pressed="' + state.regions[r] + '"><span class="l">' + esc(r) + '</span><span class="n">' + c + '</span></button>';
        }).join('') + '</div><div class="nlm-row"><button class="nlm-btn' + (state.irlOnly ? ' on' : '') + '" type="button" data-act="irl" aria-pressed="' + state.irlOnly + '">Only real-life matches</button></div>' + html;
      }
      panes.list.addEventListener('change', function (e) { var c = e.target.closest('[data-found]'); if (c) toggleFound(c.dataset.found); });
      panes.list.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go) return focusId(b.dataset.go, true);
        if (b.dataset.region) { state.regions[b.dataset.region] = !state.regions[b.dataset.region]; refresh(); }
        if (b.dataset.act === 'irl') { state.irlOnly = !state.irlOnly; refresh(); }
      });

      // filters + save
      function renderMore() {
        panes.more.innerHTML = '<p class="nlm-help">Your ticks and notes are saved in this browser. To carry them to another device, copy your progress code and paste it there.</p>' +
          '<div class="nlm-row"><button class="nlm-btn" type="button" data-act="export">Save progress</button><button class="nlm-btn" type="button" data-act="import">Load progress</button><button class="nlm-btn" type="button" data-act="reset">Reset ticks</button></div><div class="nlm-io" hidden></div><div class="nlm-mynotes"></div>';
        renderNotes();
      }
      panes.more.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var io = panes.more.querySelector('.nlm-io'), act = b.dataset.act;
        if (b.dataset.goNote) { if (byId[b.dataset.goNote]) focusId(b.dataset.goNote, true); else focusMk(b.dataset.goNote, true); return; }
        if (act === 'export') { var code = btoa(unescape(encodeURIComponent(JSON.stringify({ f: Object.keys(found), r: route, n: notes })))); io.hidden = false; io.innerHTML = '<textarea readonly rows="3">' + esc(code) + '</textarea><div class="nlm-row"><button class="nlm-btn" type="button" data-act="copycode">Copy code</button></div>'; io.querySelector('textarea').select(); }
        if (act === 'copycode') copy(io.querySelector('textarea').value, b);
        if (act === 'import') { io.hidden = false; io.innerHTML = '<textarea rows="3" placeholder="Paste your code"></textarea><div class="nlm-row"><button class="nlm-btn" type="button" data-act="doimport">Load</button></div><p class="mute"></p>'; io.querySelector('textarea').focus(); }
        if (act === 'doimport') {
          try { var o = JSON.parse(decodeURIComponent(escape(atob(io.querySelector('textarea').value.trim())))); found = {}; if (o.n) { notes = {}; Object.keys(o.n).forEach(function (id) { if ((byId[id] || mkById[id]) && typeof o.n[id] === 'string') notes[id] = o.n[id].slice(0, 500); }); noteStore.set(notes); Object.keys(made).forEach(function (id) { made[id].setIcon(iconFor(mkById[id])); }); } (o.f || []).forEach(function (id) { if (byId[id] || mkById[id]) found[id] = 1; }); route = (o.r || []).filter(function (id) { return byId[id]; }); foundStore.set(found); routeStore.set(route); io.hidden = true; refresh(); }
          catch (err) { io.querySelector('p').textContent = 'That code did not work. Check you copied all of it.'; }
        }
        if (act === 'reset') { if (b.dataset.arm) { found = {}; foundStore.set(found); Object.keys(made).forEach(function (id) { made[id].setIcon(iconFor(mkById[id])); }); refresh(); b.textContent = 'Reset'; delete b.dataset.arm; } else { b.dataset.arm = 1; b.textContent = 'Tap again to clear'; setTimeout(function () { if (b.isConnected) { b.textContent = 'Reset'; delete b.dataset.arm; } }, 3000); } }
      });

      // route planner: shortest order by road through what's left (nearest neighbour, then 2-opt).
      // roads.json holds road distances and road paths between every pair of landmarks, worked out from the roads on the map.
      var roads = null, RI = {}, roadsP = null;
      function loadRoads() {
        if (!roadsP) roadsP = fetch(base + 'roads.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (j) { roads = j; j.ids.forEach(function (id, i) { RI[id] = i; }); }).catch(function () { roads = null; });
        return roadsP;
      }
      function d(a, b) {
        if (roads && a.id in RI && b.id in RI) return roads.m[RI[a.id]][RI[b.id]];
        var dx = a.pos[0] - b.pos[0], dy = a.pos[1] - b.pos[1]; return Math.sqrt(dx * dx + dy * dy) * 27;
      }
      function leg(a, b) {
        if (!roads || !(a.id in RI) || !(b.id in RI)) return [ll(a), ll(b)];
        var i = RI[a.id], j = RI[b.id], p = roads.paths[Math.min(i, j) + '-' + Math.max(i, j)] || [];
        var pts = p.map(function (q) { return L.latLng(-q[1], q[0]); }); if (i > j) pts.reverse();
        return [ll(a)].concat(pts, [ll(b)]);
      }
      function km(m) { return m >= 1000 ? (m / 1000).toFixed(1) + ' km' : Math.round(m / 50) * 50 + ' m'; }
      function plan(startId, ids) {
        var left = ids.filter(function (id) { return id !== startId; }), tour = [startId];
        while (left.length) { var cur = byId[tour[tour.length - 1]], bi = 0, bd = 1e12; left.forEach(function (id, i) { var x = d(cur, byId[id]); if (x < bd) { bd = x; bi = i; } }); tour.push(left.splice(bi, 1)[0]); }
        var improved = true, guard = 0;
        while (improved && guard++ < 50) {
          improved = false;
          for (var i = 1; i < tour.length - 2; i++) for (var k = i + 1; k < tour.length - 1; k++) {
            var a = byId[tour[i - 1]], b = byId[tour[i]], c = byId[tour[k]], e = byId[tour[k + 1]];
            if (d(a, c) + d(b, e) < d(a, b) + d(c, e) - 0.01) { tour = tour.slice(0, i).concat(tour.slice(i, k + 1).reverse(), tour.slice(k + 1)); improved = true; }
          }
        }
        return tour;
      }
      function saveRoute() { routeStore.set(route); renderRoute(); }
      function renderRoute() {
        var ms = route.map(function (id) { return byId[id]; });
        var path = [], total = 0;
        for (var li = 1; li < ms.length; li++) { path = path.concat(leg(ms[li - 1], ms[li])); total += d(ms[li - 1], ms[li]); }
        line.setLatLngs(ms.length > 1 && !cardSet ? path : []);
        var badge = root.querySelector('.nlm-badge'); badge.hidden = !ms.length; badge.textContent = ms.length;
        var left = data.markers.filter(function (m) { return !found[m.id] && visible(m); });
        var opts = data.markers.map(function (m) { return '<option value="' + esc(m.id) + '">' + m.n + '. ' + esc(m.name) + '</option>'; }).join('');
        panes.route.innerHTML = '<p class="nlm-help">Get the shortest order by road through every landmark you still need, starting wherever you pick. The line follows the roads on the map, bridges to the Keys included.</p>' +
          '<label class="nlm-sel"><span>Start at</span><select data-start>' + opts + '</select></label>' +
          '<div class="nlm-row"><button class="nlm-btn on" type="button" data-plan>Plan route through ' + left.length + ' left</button>' + (ms.length ? '<button class="nlm-btn" type="button" data-clear>Clear</button>' : '') + '</div>' +
          (ms.length > 1 && roads ? '<p class="nlm-total">About <b>' + km(total) + '</b> by road for ' + ms.length + ' stops</p>' : '') +
          (ms.length ? '<ol class="nlm-route">' + ms.map(function (m, i) { return '<li class="' + (found[m.id] ? 'done' : '') + '"><span class="no">' + (i + 1) + '</span><button type="button" data-go="' + esc(m.id) + '">' + esc(m.name) + '</button><span class="rn">' + (i && roads ? km(d(ms[i - 1], m)) : '#' + m.n) + '</span></li>'; }).join('') + '</ol>' : '');
        var sel = panes.route.querySelector('[data-start]'); if (ms.length) sel.value = ms[0].id; else if (left.length) sel.value = left[0].id;
      }
      panes.route.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go) return focusId(b.dataset.go, true);
        if (b.hasAttribute('data-clear')) { route = []; saveRoute(); return; }
        if (b.hasAttribute('data-plan')) {
          var start = panes.route.querySelector('[data-start]').value;
          var ids = data.markers.filter(function (m) { return !found[m.id] && visible(m); }).map(function (m) { return m.id; });
          if (ids.indexOf(start) < 0) ids.unshift(start);
          b.disabled = true; b.textContent = 'Planning…';
          loadRoads().then(function () {
            route = plan(start, ids); saveRoute();
            if (line.getLatLngs().length) map.flyToBounds(line.getBounds().pad(0.15), { duration: reduced ? 0 : 0.6 });
          });
        }
      });

      // tabs, menu, search, deep links
      function showTab(t) {
        if (t !== 'cards' && cardSet) { cardSet = null; line2.setLatLngs([]); }
        Array.prototype.forEach.call(root.querySelectorAll('.nlm-tabs button'), function (b) { b.setAttribute('aria-selected', b.dataset.tab === t); });
        Object.keys(panes).forEach(function (k) { panes[k].hidden = k !== t; });
        if (t === 'route') loadRoads().then(renderRoute);
        refresh();
        if (side.classList.contains('closed')) toggleSide(false);
      }
      $('.nlm-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showTab(b.dataset.tab); });
      var tog = $('.nlm-toggle'), narrow = window.matchMedia && matchMedia('(max-width:760px)');
      function toggleSide(close) { side.classList.toggle('closed', close); tog.setAttribute('aria-expanded', !close); tog.textContent = close ? 'Menu' : 'Map'; setTimeout(function () { map.invalidateSize(); }, 60); }
      tog.addEventListener('click', function () { toggleSide(!side.classList.contains('closed')); });
      if (narrow && narrow.matches) { toggleSide(true); map.zoomControl.setPosition('bottomright'); }
      // full screen, where the browser allows it (not on iPhone)
      var de = document.documentElement;
      if (document.fullscreenEnabled && de.requestFullscreen) {
        var FS = L.Control.extend({ options: { position: narrow && narrow.matches ? 'bottomright' : 'topleft' }, onAdd: function () {
          var d = L.DomUtil.create('div', 'leaflet-bar nlm-fs'), a = L.DomUtil.create('a', '', d);
          a.href = '#'; a.setAttribute('role', 'button'); a.title = 'Full screen'; a.setAttribute('aria-label', 'Full screen');
          a.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
          L.DomEvent.on(a, 'click', function (e) { L.DomEvent.preventDefault(e); L.DomEvent.stopPropagation(e); if (document.fullscreenElement) document.exitFullscreen(); else de.requestFullscreen().catch(function () {}); });
          document.addEventListener('fullscreenchange', function () { var on = !!document.fullscreenElement; a.title = on ? 'Exit full screen' : 'Full screen'; a.setAttribute('aria-label', a.title); a.classList.toggle('on', on); setTimeout(function () { map.invalidateSize(); }, 80); });
          return d;
        } });
        map.addControl(new FS());
      }
      function focusId(id, closeSide) {
        var m = byId[id]; if (!m) return;
        if (cardSet) { cardSet = null; line2.setLatLngs([]); } state.lmOn = true; catOn.waink_landmarks = true; state.regions[m.region] = true; if (state.irlOnly && !m.irl) state.irlOnly = false; if (state.hideFound && found[id]) state.hideFound = false;
        refresh(); renderMore();
        if (closeSide && narrow && narrow.matches) toggleSide(true);
        var mk = layers[id];
        map.flyTo(mk.getLatLng(), Math.max(map.getZoom(), 2.5), { duration: reduced ? 0 : 0.6 });
        map.once('moveend', function () { mk.openPopup(); });
      }
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase(); if (!q) { results.hidden = true; return; }
        var hits = data.markers.filter(function (m) { return (m.n + ' ' + m.name + ' ' + m.place + ' ' + m.region + ' ' + (m.irl || '') + ' ' + (notes[m.id] || '')).toLowerCase().indexOf(q) >= 0; }).slice(0, 6);
        var more = mks.filter(function (m) { return (m.name + ' ' + m.cat.label + ' ' + (m.set ? m.set.name : '') + ' ' + (notes[m.id] || '')).toLowerCase().indexOf(q) >= 0; });
        results.hidden = false;
        results.innerHTML = (hits.length || more.length) ? hits.map(function (m) { return '<li><button type="button" data-id="' + esc(m.id) + '"><span class="no">' + m.n + '</span>' + esc(m.name) + '<em>' + esc(m.place) + '</em></button></li>'; }).join('') +
          more.slice(0, 12 - hits.length).map(function (m) { return '<li><button type="button" data-id="' + esc(m.id) + '"><span class="ic">' + NLM_ICONS.svg(m.cat.id, m.cat.group, 20) + '</span>' + esc(m.name) + '<em>' + esc(m.set ? m.set.name : m.cat.label) + '</em></button></li>'; }).join('') +
          (more.length > 12 - hits.length ? '<li class="none">' + (more.length - (12 - hits.length)) + ' more, keep typing to narrow it down</li>' : '') : '<li class="none">Nothing on the map matches that.</li>';
      });
      results.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; results.hidden = true; input.value = ''; if (mkById[b.dataset.id]) focusMk(b.dataset.id, true); else focusId(b.dataset.id, true); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = results.querySelector('button'); if (b) b.click(); } if (e.key === 'Escape') { input.value = ''; results.hidden = true; } });
      function showCats(ids) {
        var cs = X.cats.filter(function (c) { return ids.indexOf(c.id) >= 0 && c.n; }); if (!cs.length) return;
        X.cats.forEach(function (c) { catOn[c.id] = false; }); focusCats = {};
        cs.forEach(function (c) { catOn[c.id] = true; focusCats[c.id] = 1; });
        state.lmOn = !!catOn.waink_landmarks; refresh();
        var pts = []; cs.forEach(function (c) { (byCat[c.id] || []).forEach(function (m) { pts.push(ll(m)); }); });
        if (c0(cs, 'waink_landmarks')) data.markers.forEach(function (m) { pts.push(layers[m.id].getLatLng()); });
        if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.08), { animate: false, maxZoom: 4 });
      }
      function c0(cs, id) { return cs.some(function (c) { return c.id === id; }); }
      function fromHash(h) { h = decodeURIComponent((h || '').replace(/^#/, '')); var sm = /^set=([a-z0-9-]*)$/.exec(h); if (sm) { setTimeout(function () { showTab('cards'); if (SETS.some(function (x) { return x.id === sm[1]; })) openSet(sm[1]); else { cardSet = null; map.closePopup(); refresh(); if (narrow && narrow.matches) toggleSide(false); } }, 250); return; } if (/^show=[a-z0-9_,]+$/.test(h)) { var ids = h.slice(5).split(','); setTimeout(function () { showCats(ids); }, 250); return; } if (byId[h]) setTimeout(function () { focusId(h); }, 250); else if (mkById[h]) setTimeout(function () { focusMk(h); }, 250); }
      window.addEventListener('hashchange', function () { fromHash(location.hash); });
      window.addEventListener('message', function (e) {
        if (!e.data || typeof e.data !== 'object') return;
        if (e.data.type === 'nlm-map-open' && typeof e.data.id === 'string') fromHash(e.data.id);
        if (e.data.type === 'nlm-map-host' && /^https?:\/\//.test(e.data.url || '')) root.setAttribute('data-share', String(e.data.url).split('#')[0]);
      });
      // every other place on the map: in-game style blips, filtered by category, drawn only where you're looking
      var DENSE = { bus: 3, atms: 3, towables: 3, chargers: 3, street_food: 2, safes: 2, bars: 2, convenience: 2, cafes: 2 };
      var focusCats = {};
      function minZ(c) { return focusCats[c.id] ? -1 : c.id in DENSE ? DENSE[c.id] : c.n >= 150 ? 2 : c.n >= 25 ? 1 : c.n >= 8 ? 0 : -1; }
      var catStore = store('nlm-cats-' + data.map, null), catOn = catStore.get();
      if (!catOn) { catOn = {}; X.cats.forEach(function (c) { catOn[c.id] = ['bus', 'atms', 'towables', 'chargers', 'street_food', 'encounters'].indexOf(c.id) < 0; }); }
      catOn.waink_landmarks = catOn.waink_landmarks !== false; state.lmOn = catOn.waink_landmarks;
      var mks = X.markers.map(function (a) { var c = X.cats[a[0]]; return { id: c.id + '-' + Math.round(a[1] * 10) + '-' + Math.round(a[2] * 10), cat: c, pos: [a[1], a[2]], name: a[3], k: a[4] || 2, c: a[5] || 1, set: a[6] == null ? null : (X.sets || [])[a[6]] }; });
      var mkById = {}; mks.forEach(function (m) { mkById[m.id] = m; });
      SETS = X.sets || []; cards = mks.filter(function (m) { return m.set; });
      var GROUPS = []; X.cats.forEach(function (c) { if (c.n && GROUPS.indexOf(c.group) < 0) GROUPS.push(c.group); });
      var mgroup = L.layerGroup().addTo(map), made = {};
      function iconFor(m) { return L.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12], html: '<div class="nlm-blip' + (found[m.id] ? ' found' : '') + (notes[m.id] ? ' noted' : '') + '" style="background-image:url(\'' + NLM_ICONS.url(m.cat.id, m.cat.group) + '\')"></div>' }); }
      function mpop(m) {
        var a = areaOf(m.pos);
        return '<div class="nlm-pop"><h3>' + esc(m.name) + '</h3><div class="cat">' + (m.set ? esc(m.set.name) + ' card' : esc(m.cat.label)) + (a ? ' · near ' + esc(a) : '') + '</div>' + noteBlock(m.id) +
          (editing[m.id] ? '' : '<div class="nlm-actions"><button class="nlm-btn" data-act="found" type="button">' + (found[m.id] ? '✓ Done' : 'Mark as done') + '</button>' + (m.set && !(cardSet && cardSet.id === m.set.id) ? '<button class="nlm-btn" data-act="set" type="button">Open this set</button>' : '') + noteBtn(m.id) + '<button class="nlm-btn" data-act="link" type="button">Copy link</button></div>') + '</div>';
      }
      function mwire(m, mk) {
        var el = mk.getPopup().getElement(); if (!el) return;
        el.onclick = function (e) {
          var b = e.target.closest('button'); if (!b) return;
          e.stopPropagation();
          var rerender = function () { setTimeout(function () { if (mk.isPopupOpen()) { mk.setPopupContent(mpop(m)); mwire(m, mk); focusNote(mk); } }, 0); };
          if (noteAct(m.id, b.dataset.act, el)) { mk.setIcon(iconFor(m)); renderNotes(); rerender(); return; }
          if (b.dataset.act === 'found') { if (found[m.id]) delete found[m.id]; else found[m.id] = 1; foundStore.set(found); mk.setIcon(iconFor(m)); if (m.set) refresh(); else renderCats(); rerender(); }
          if (b.dataset.act === 'set') { mk.closePopup(); showTab('cards'); openSet(m.set.id); }
          if (b.dataset.act === 'link') copy((root.getAttribute('data-share') || location.href.split('#')[0]) + '#' + m.id, b);
        };
      }
      function areaOf(pos) {
        var best = null, bd = 1e9;
        (labels || []).forEach(function (l) { var dx = l.pos[0] - pos[0], dy = l.pos[1] - pos[1], d2 = dx * dx + dy * dy; if (d2 < bd) { bd = d2; best = l; } });
        return best && bd < 60 * 60 ? best.t : '';
      }
      function renderNotes() {
        var box = panes.more.querySelector('.nlm-mynotes'); if (!box) return;
        var ids = Object.keys(notes).filter(function (id) { return byId[id] || mkById[id]; });
        box.innerHTML = ids.length ? '<p class="nlm-help">Your notes (' + ids.length + ')</p><ul class="nlm-notelist">' + ids.map(function (id) {
          var m = byId[id] || mkById[id];
          return '<li><button type="button" data-go-note="' + esc(id) + '"><b>' + esc(m.name) + '</b><em>' + esc(notes[id]) + '</em></button></li>';
        }).join('') + '</ul>' : '<p class="nlm-help">Open any place and hit Add note to leave yourself a reminder. Notes show up here and in search.</p>';
      }
      var byCat = {}; mks.forEach(function (m) { (byCat[m.cat.id] = byCat[m.cat.id] || []).push(m); });
      function cull() {
        var bb = map.getBounds().pad(0.3), z = map.getZoom(), keep = {};
        X.cats.forEach(function (c) {
          if (cardSet ? c.id !== 'cards' : !catOn[c.id] || z < minZ(c)) return;
          (byCat[c.id] || []).forEach(function (m) {
          if (cardSet && m.set !== cardSet) return;
          if ((state.hideFound && found[m.id]) || !bb.contains(ll(m))) return;
          keep[m.id] = 1; var mk = made[m.id];
            if (!mk) {
              mk = made[m.id] = L.marker(ll(m), { icon: iconFor(m), title: m.name, riseOnHover: true });
              mk.bindPopup(function () { return mpop(m); }, { maxWidth: 280, minWidth: 220, autoPanPadding: [30, 30] });
              mk.on('popupopen', function () { mwire(m, mk); post(m.id); });
              mk._nlmId = m.id;
            }
            if (!mgroup.hasLayer(mk)) mgroup.addLayer(mk);
          });
        });
        mgroup.eachLayer(function (mk) { if (!keep[mk._nlmId] && !mk.isPopupOpen()) mgroup.removeLayer(mk); });
      }
      map.on('moveend', cull);
      function catCount(c) {
        if (c.id === 'waink_landmarks') return [data.markers.filter(function (m) { return found[m.id]; }).length, data.markers.length];
        var list = mks.filter(function (m) { return m.cat === c; }), sum = function (l) { return l.reduce(function (t, m) { return t + m.c; }, 0); };
        return [sum(list.filter(function (m) { return found[m.id]; })), sum(list)];
      }
      function renderCats() {
        if (!X.cats.length) { panes.cats.innerHTML = '<p class="nlm-help">Only the landmarks are on this map for now.</p>'; return; }
        panes.cats.innerHTML = '<div class="nlm-row"><button class="nlm-btn" type="button" data-all="1">Show all</button><button class="nlm-btn" type="button" data-all="0">Hide all</button><button class="nlm-btn' + (state.hideFound ? ' on' : '') + '" type="button" data-act="hidefound" aria-pressed="' + state.hideFound + '">Hide done</button></div>' +
          '<p class="nlm-help">Busy layers like cards, bars and ATMs fill in as you zoom.</p>' +
          GROUPS.map(function (g) {
            var cs = X.cats.filter(function (c) { return c.group === g && c.n; });
            var on = cs.filter(function (c) { return catOn[c.id]; }).length;
            return '<div class="nlm-group"><div class="nlm-ghead"><b>' + esc(g) + '</b><button type="button" class="nlm-link" data-grp="' + esc(g) + '">' + (on === cs.length ? 'Hide' : 'Show') + ' all</button></div><div class="nlm-cats">' +
              cs.map(function (c) { var n = catCount(c); return '<button type="button" class="nlm-cat" data-cat="' + esc(c.id) + '" aria-pressed="' + !!catOn[c.id] + '">' + NLM_ICONS.svg(c.id, c.group, 22) + '<span class="l">' + esc(c.label) + '</span><span class="n">' + (n[0] ? n[0] + '/' : '') + n[1] + '</span></button>'; }).join('') +
              '</div></div>';
          }).join('');
      }
      panes.cats.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.act === 'hidefound') state.hideFound = !state.hideFound;
        if (b.dataset.cat) catOn[b.dataset.cat] = !catOn[b.dataset.cat];
        if (b.dataset.grp) { var cs = X.cats.filter(function (c) { return c.group === b.dataset.grp && c.n; }), all = cs.every(function (c) { return catOn[c.id]; }); cs.forEach(function (c) { catOn[c.id] = !all; }); }
        if (b.dataset.all) X.cats.forEach(function (c) { catOn[c.id] = b.dataset.all === '1'; }); focusCats = {};
        state.lmOn = catOn.waink_landmarks !== false; catStore.set(catOn); refresh();
      });
      function focusMk(id, closeSide) {
        var m = mkById[id]; if (!m) return;
        if (cardSet && m.set !== cardSet) { cardSet = null; line2.setLatLngs([]); refresh(); }
        catOn[m.cat.id] = true; catStore.set(catOn); if (state.hideFound && found[id]) state.hideFound = false;
        if (closeSide && narrow && narrow.matches) toggleSide(true);
        map.flyTo(ll(m), Math.max(map.getZoom(), 3), { duration: reduced ? 0 : 0.6 });
        map.once('moveend', function () { cull(); renderCats(); if (made[id]) made[id].openPopup(); });
      }

      // card sets: pick one, tick cards off, and get the shortest drive through the ones that are left.
      // cards/<set>.json holds road distances and paths between every pair of cards in that set.
      var tripStore = store('nlm-cardtrips-' + data.map, {}), trips = tripStore.get(), setRoads = {};
      function ofSet(x) { return cards.filter(function (m) { return m.set === x; }); }
      function loadSet(id) {
        if (setRoads[id]) return Promise.resolve(setRoads[id]);
        return fetch(base + 'cards/' + id + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (j) { j.ix = {}; j.ids.forEach(function (c, i) { j.ix[c] = i; }); j.sea = {}; j.boat.forEach(function (p) { j.sea[p[0] + '-' + p[1]] = 1; }); return (setRoads[id] = j); });
      }
      function pairKey(j, a, b) { var x = j.ix[a], y = j.ix[b]; return Math.min(x, y) + '-' + Math.max(x, y); }
      function pairPath(j, a, b) {
        var f = j.paths[pairKey(j, a, b)] || [], pts = [];
        for (var i = 0; i < f.length; i += 2) pts.push(L.latLng(-f[i + 1], f[i]));
        if (j.ix[a] > j.ix[b]) pts.reverse();
        return [ll(mkById[a])].concat(pts, [ll(mkById[b])]);
      }
      function shortest(j, ids, start) {
        var n = ids.length, D = ids.map(function (a) { return ids.map(function (b) { return j.m[j.ix[a]][j.ix[b]]; }); });
        function len(t) { for (var s = 0, i = 1; i < n; i++) s += D[t[i - 1]][t[i]]; return s; }
        function from(s) {
          var left = [], t = [s], i, k, l; for (i = 0; i < n; i++) if (i !== s) left.push(i);
          while (left.length) { var c = t[t.length - 1], b = 0; for (i = 1; i < left.length; i++) if (D[c][left[i]] < D[c][left[b]]) b = i; t.push(left.splice(b, 1)[0]); }
          for (var better = true, guard = 0; better && guard < 60; guard++) {
            better = false;
            for (i = 1; i < n; i++) for (k = i; k < n; k++) { // turn a stretch around
              var o = D[t[i - 1]][t[i]] + (k + 1 < n ? D[t[k]][t[k + 1]] : 0), w = D[t[i - 1]][t[k]] + (k + 1 < n ? D[t[i]][t[k + 1]] : 0);
              if (w < o - 0.01) { t = t.slice(0, i).concat(t.slice(i, k + 1).reverse(), t.slice(k + 1)); better = true; }
            }
            for (l = 1; l <= 3; l++) for (i = 1; i + l <= n; i++) { // move up to three stops somewhere else
              var seg = t.slice(i, i + l), rest = t.slice(0, i).concat(t.slice(i + l)), was = len(t);
              for (k = 1; k <= rest.length; k++) { var u = rest.slice(0, k).concat(seg, rest.slice(k)); if (len(u) < was - 0.01) { t = u; was = len(u); better = true; } }
            }
          }
          return t;
        }
        var best = null, bl = 1e12;
        (start && ids.indexOf(start) >= 0 ? [ids.indexOf(start)] : ids.map(function (a, i) { return i; })).forEach(function (s) { var t = from(s), q = len(t); if (q < bl) { bl = q; best = t; } });
        return best.map(function (i) { return ids[i]; });
      }
      function openSet(id) {
        var x = SETS.filter(function (y) { return y.id === id; })[0]; if (!x) return;
        cardSet = x; map.closePopup(); refresh(); panes.cards.scrollIntoView && side.scrollTo(0, 0);
        map.fitBounds(L.latLngBounds(ofSet(x).map(ll)).pad(0.08), { animate: false, maxZoom: 4 });
        try { history.replaceState(null, '', '#set=' + id); } catch (e) {}
        try { if (window.parent !== window) window.parent.postMessage({ type: 'nlm-map', id: 'set=' + id }, '*'); } catch (e) {}
        if (trips[id]) loadSet(id).then(renderCards, function () {});
      }
      function renderCards() {
        if (panes.cards.hidden) return;
        if (!SETS.length) { panes.cards.innerHTML = '<p class="nlm-help">The cards could not load. Try a refresh.</p>'; return; }
        if (!cardSet) {
          line2.setLatLngs([]);
          var full = 0, rows = SETS.map(function (x, i) { var l = ofSet(x), f = l.filter(isFound).length; if (f === l.length) full++; return { x: x, n: l.length, f: f, left: l.length - f, i: i }; })
            .sort(function (a, b) { return (a.left ? 0 : 1) - (b.left ? 0 : 1) || a.left - b.left || a.i - b.i; });
          panes.cards.innerHTML = '<p class="nlm-help"><b>' + full + ' of ' + SETS.length + ' sets finished.</b> You need 15 for 100%, so you can skip any three. The sets with the fewest cards left come first.</p>' +
            '<div class="nlm-sets">' + rows.map(function (r) {
              return '<button type="button" class="nlm-set' + (r.left ? '' : ' done') + '" data-set="' + esc(r.x.id) + '"><span class="l">' + esc(r.x.name) + '</span><span class="n">' + (r.left ? r.f + '/' + r.n : '✓ ' + r.n + '/' + r.n) + '</span><i class="nlm-bar"><i style="width:' + (100 * r.f / r.n) + '%"></i></i></button>';
            }).join('') + '</div>';
          return;
        }
        var x = cardSet, all = ofSet(x), left = all.filter(function (m) { return !isFound(m); }), j = setRoads[x.id];
        var trip = j && trips[x.id] ? trips[x.id].filter(function (c) { return c in j.ix && mkById[c] && !found[c]; }) : null;
        // a card that was unticked after planning goes back in at the end
        if (trip) left.forEach(function (m) { if (trip.indexOf(m.id) < 0) trip.push(m.id); });
        var total = 0, sea = 0, path = [], legs = {};
        if (trip) for (var i = 1; i < trip.length; i++) {
          var q = j.m[j.ix[trip[i - 1]]][j.ix[trip[i]]], wet = j.sea[pairKey(j, trip[i - 1], trip[i])]; total += q; if (wet) sea++;
          legs[trip[i]] = km(q) + (wet ? ' by boat' : ''); path = path.concat(pairPath(j, trip[i - 1], trip[i]));
        }
        line2.setLatLngs(path);
        var keepStart = panes.cards.querySelector('[data-cstart]'), sv = keepStart ? keepStart.value : '';
        var row = function (m, no) {
          var a = areaOf(m.pos);
          return '<li class="' + (found[m.id] ? 'done' : '') + '"><label><input type="checkbox" data-card="' + esc(m.id) + '"' + (found[m.id] ? ' checked' : '') + ' aria-label="Found ' + esc(m.name) + '">' + (no ? '<span class="no">' + no + '</span>' : '') + '</label>' +
            '<button type="button" data-go="' + esc(m.id) + '">' + esc(m.name) + '<em>' + (a ? 'Near ' + esc(a) : 'Away from any town') + (legs[m.id] ? ' · ' + legs[m.id] : '') + '</em></button></li>';
        };
        var got = all.filter(isFound);
        panes.cards.innerHTML = '<div class="nlm-row"><button class="nlm-btn" type="button" data-sets>← All sets</button><button class="nlm-btn" type="button" data-setlink>Copy link</button></div>' +
          '<div class="nlm-sethead"><b>' + esc(x.name) + '</b><span>' + got.length + ' of ' + all.length + ' found</span></div>' +
          (left.length > 1 ? '<label class="nlm-sel"><span>Start at</span><select data-cstart><option value="">Wherever makes it shortest</option>' + left.map(function (m) { var a = areaOf(m.pos); return '<option value="' + esc(m.id) + '">' + esc(m.name) + (a ? ', near ' + esc(a) : '') + '</option>'; }).join('') + '</select></label>' +
            '<div class="nlm-row"><button class="nlm-btn on" type="button" data-drive>' + (trip ? 'Plan it again' : 'Plan the drive to ' + left.length + ' cards') + '</button>' + (trip ? '<button class="nlm-btn" type="button" data-nodrive>Clear the drive</button>' : '') + '</div>' : '') +
          (trip && trip.length > 1 ? '<p class="nlm-total">About <b>' + km(total) + '</b> for ' + trip.length + ' cards' + (sea ? ', with ' + sea + (sea === 1 ? ' leg' : ' legs') + ' by boat' : '') + '</p>' : '') +
          (left.length ? '<ul class="nlm-check nlm-cardlist">' + (trip ? trip.map(function (c, n) { return row(mkById[c], n + 1); }) : left.map(function (m) { return row(m); })).join('') + '</ul>' : '<p class="nlm-total"><b>That\'s the whole set.</b></p>') +
          (got.length ? '<p class="nlm-help">Found</p><ul class="nlm-check nlm-cardlist">' + got.map(function (m) { return row(m); }).join('') + '</ul>' : '');
        var sel = panes.cards.querySelector('[data-cstart]'); if (sel && sv && left.some(function (m) { return m.id === sv; })) sel.value = sv;
      }
      panes.cards.addEventListener('change', function (e) {
        var c = e.target.closest('[data-card]'); if (!c) return; var id = c.dataset.card;
        if (found[id]) delete found[id]; else found[id] = 1; foundStore.set(found);
        if (made[id]) made[id].setIcon(iconFor(mkById[id])); refresh();
      });
      panes.cards.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.set) return openSet(b.dataset.set);
        if (b.dataset.go) return focusMk(b.dataset.go, true);
        if (b.hasAttribute('data-sets')) { cardSet = null; map.closePopup(); refresh(); return; }
        if (b.hasAttribute('data-setlink')) return copy((root.getAttribute('data-share') || location.href.split('#')[0]) + '#set=' + cardSet.id, b);
        if (b.hasAttribute('data-nodrive')) { delete trips[cardSet.id]; tripStore.set(trips); renderCards(); return; }
        if (b.hasAttribute('data-drive')) {
          var x = cardSet, start = panes.cards.querySelector('[data-cstart]').value;
          b.disabled = true; b.textContent = 'Planning…';
          loadSet(x.id).then(function (j) {
            trips[x.id] = shortest(j, ofSet(x).filter(function (m) { return !isFound(m); }).map(function (m) { return m.id; }), start); tripStore.set(trips);
            if (cardSet !== x) return; renderCards();
            if (line2.getLatLngs().length) map.flyToBounds(line2.getBounds().pad(0.12), { duration: reduced ? 0 : 0.6 });
          }).catch(function () { b.disabled = false; b.textContent = 'That did not load, try again'; });
        }
      });
      renderMore(); refresh(); fromHash(location.hash);
      if (route.length) loadRoads().then(renderRoute);
      try { if (window.parent !== window) window.parent.postMessage({ type: 'nlm-map-ready' }, '*'); } catch (e) {}
    }
  }
  function boot() { Array.prototype.forEach.call(document.querySelectorAll('.nlm-map[data-gta]'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
