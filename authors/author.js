/* NLM writers: author page lists, profile links and post byline schema. Not related to Raptive. */
(function () {
  'use strict';
  // Old 2023 news posts: kept live for readers, out of Google's index.
  var NOINDEX = {"ea-sports-fc-24-the-new-football-game-on-the-block":1,"ea-ceo-wilson-thrilled-with-star-wars-jedi-survivor-sales-but-gamers-frustrated-with-technical-issues":1,"capcom-aims-for-a-knockout-with-10-million-street-fighter-6-sales-goal":1,"microsofts-activision-blizzard-acquisition-a-decade-of-delays":1,"asus-rog-ally-a-competitive-contender-starting-at-600-with-amd-z1-and-256gb-ssd":1,"ea-and-respawn-promise-fixes-for-star-wars-jedi-survivor-pc-performance-woes":1,"jedi-survivors-rocky-start-pc-gamers-facing-a-galactic-sized-mess":1,"bungies-legal-victory-destiny-2-cheat-seller-to-pay-12-million-in-damages":1,"xbox-game-pass-price-hike-looms-as-microsofts-activision-blizzard-takeover-faces-resistance":1,"doctor-who-meets-fortnite-timey-wimey-terrors-and-teasers-abound":1,"get-ready-to-fly-warner-bros-games-announces-harry-potter-quidditch-champions":1,"american-mcgee-tells-fans-to-stop-asking-about-alice-ea-controls-the-ip":1,"angry-birds-fly-to-sega-in-706-million-acquisition-deal":1,"call-of-duty-goes-underground-microsoft-advertises-potential-activision-blizzard-acquisition-in-london-tube-stations":1,"armored-core-vi-fires-of-rubicon-receives-rating-in-korea-confirming-2023-release":1,"microsoft-dismisses-gamers-antitrust-lawsuit-over-activision-blizzard-takeover-as-implausible":1,"peaches-from-the-super-mario-bros-movie-may-score-oscar-nomination-for-best-original-song":1,"diablo-4-promises-solid-quarterly-updates-with-new-narrative-content-features-and-mechanics":1,"half-life-alyx-without-the-vr-headset-novr-mod-opens-game-to-new-audience":1,"ea-to-stop-physical-game-distribution-in-south-africa-leaving-gamers-in-the-dark":1,"creator-of-dk-rap-not-mentioned-in-credits-of-the-super-mario-bros-movie":1,"feel-the-heat-sonys-new-patent-allows-playstation-controllers-to-adjust-temperature":1,"amazon-games-division-cuts-around-100-jobs-in-latest-cost-cutting-move":1,"nintendo-to-repair-joy-con-drift-for-free-in-europe-regardless-of-warranty-status":1,"netflix-may-bring-its-games-to-your-tv-screen-hints-new-code-in-ios-app":1,"ea-announces-restructuring-layoffs-and-shift-towards-community-focused-games":1,"next-gen-nintendo-switch-2-devkits-sent-to-developers-signaling-new-console-on-the-horizon":1,"cdpr-confirms-no-subway-system-in-future-cyberpunk-2077-patches-fans-express-disappointment":1,"ubisofts-paris-facility-faces-burnout-crisis-as-employees-suffer-from-crunch-culture-claims-french-union-and-survey":1,"congress-pressures-biden-administration-to-address-sonys-alleged-interference-with-xbox-in-japan":1,"ubisoft-pulls-out-of-e3-2023-opts-for-own-event-called-ubisoft-forward-live-instead":1,"female-footballers-criticize-their-digital-appearance-in-the-latest-fifa-game":1,"former-forza-horizon-and-fable-studio-head-gavin-raeburn-starts-lighthouse-games-with-a-new-aaa-ip-in-mind":1,"dark-and-darker-removed-from-steam-nexons-cease-and-desist-causes-legal-battle":1,"cyberpunk-2077s-overdrive-mode-will-be-bringing-full-ray-tracing-path-tracing-to-pc":1,"ubisofts-ghostwriter-ai-will-create-npc-dialogue-a-boon-or-bane-for-video-game-writers":1,"valve-unveils-counter-strike-2-which-promises-an-array-of-changes":1,"gamers-mourn-as-battlefield-1943-bad-company-bad-company-2-and-mirrors-edge-servers-are-announced-to-go-offline":1,"in-celebration-of-the-games-one-year-anniversary-bandai-namco-has-shared-some-interesting-statistics-about-the-player-experience-in-elden-ring":1,"microsoft-is-ready-to-take-on-the-mobile-gaming-giants-plans-to-launch-app-store-in-2024":1,"battlefield-2042-year-2-upgrade-spotted-on-origin-but-what-is-it":1,"european-commission-delays-ruling-on-microsofts-activision-blizzard-takeover":1,"actor-lance-reddick-passes-away-at-60-leaves-legacy-in-gaming-and-hollywood":1,"obsedian-would-love-falloutnewvegas-remaster":1,"final-fantasy-16-producer-reveals-pc-version-delay-in-order-to-deliver-the-ultimate-experience":1,"shigeru-miyamoto-says-nintendo-wont-change-after-his-retirement-because-of-shared-vision":1,"paradox-tectonic-and-rod-humble-set-to-unveil-competitor-to-the-sims-4":1,"elden-ring-shadow-of-the-erdtree-expansion-announced-prepare-for-new-adventures-in-the-lands-between":1,"microsoft-proposes-deal-to-release-all-future-activision-titles-on-all-platforms-for-10-years":1,"pokemon-scarlet-violet-hidden-treasure-area-zero-dlc":1,"ubisoft-goes-all-in-with-three-new-assassins-creed-titles-in-the-works-nebula-raid-and-echoes":1,"leaked-ea-survey-hints-at-possible-dead-space-2-and-3-remakes":1,"hogwarts-legacy-breaks-sale-records-for-warnerbros-sells-12-million-copies-in-just-two-weeks":1,"sons-of-the-forest-breaks-all-time-record-for-the-forest-by-almost-4x-within-24h-of-release":1,"ori-developers-new-game-set-to-revolutionize-arpg-genre-says-studio-boss":1,"schedule-for-all-steam-sales-and-fests-in-2023-has-been-leaked-on-reddit":1,"elden-ring-manages-to-sell-20-million-copies-in-just-one-year":1,"blumhouse-productions-expands-into-the-gaming-industry-with-blumhouse-games":1,"bungie-takes-aim-at-cheaters-and-wins-destiny-2-cheat-vendor-to-pay-multimillion-dollar-fine":1,"gran-turismo-7-adds-sophy-ai-capable-of-defeating-e-sports-drivers-alongside-playstation-vr2-support":1,"call-of-dutys-secret-plans-for-the-year-leaked-in-data-breach":1,"sonic-frontiers-director-morio-kishimoto-optimistic-about-future-of-the-blue-hedgehog-in-gaming":1,"tencent-scraps-plans-for-vr-hardware-due-to-bad-economic-outlook-sources-say":1,"star-wars-jedi-survivor-confirms-dismemberment-feature-in-recent-ign-gameplay-demo-video":1,"no-current-dlc-plans-for-hogwarts-legacy-according-to-developer-avalanche-software":1,"valve-lowers-expectations-for-upcoming-team-fortress-2-update-in-blog-post-edit":1,"game-composer-mick-gordon-donates-atomic-heart-soundtrack-earnings-to-red-cross-for-aid-in-ukraine":1};
  (function () {
    var s = location.pathname.replace(/\/$/, '').split('/').pop();
    if (!NOINDEX[s] || document.querySelector('meta[name="robots" i]')) return;
    var m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex, follow';
    document.head.appendChild(m);
  })();
  var SITE = 'https://www.neonlightsmedia.com';
  var LOGO = 'https://static1.squarespace.com/static/5f5a3ad1b3aa75691878d2a5/t/6b15e2fd49ce7d1d8be92879/1796596477714/nlm-home-social.jpg';
  // Profile links per writer: [label, url]. photo: shown on the author page only, never on posts.
  var W = {
    '63d4a80ab24cc745fcd52935': { slug: 'josh', name: 'Josh', role: 'Founder and editor-in-chief', links: [['LinkedIn','https://www.linkedin.com/in/joshua-sascha-miguel-van-den-toorn-2982a4375/'],['Steam','https://steamcommunity.com/id/AngryWalnut/'],['X','https://x.com/kernelandshell'],['TikTok','https://www.tiktok.com/@theangrywalnut']], photo: 'https://kernelandshell-byte.github.io/gta6-map/authors/photo/josh.webp',
      box: 'Founder and editor', bio: "Josh started NeonLightsMedia in 2022 and still runs it. He covers strategy games, shooters and European indie projects, has put an unhealthy number of hours into The Binding of Isaac, and will tell you straight when a game isn't worth your money." },
    '6a5a6d828698ed372eee5f76': { slug: 'harper', name: 'Harper', role: 'Guides writer', links: [['Steam','https://steamcommunity.com/id/c4ush/']],
      box: 'Guides and builds', bio: "Harper plays the long ones all the way to the credits, then goes back for 100%. Most weeks it's a quiet Stardew Valley farm one evening and Overwatch or Marvel Rivals lobbies the next." },
    '6a5aaaa09359ff0b374cd25b': { slug: 'jori', name: 'Jori', role: 'News and guides writer', links: [['Steam','https://steamcommunity.com/profiles/76561197967681169/'],['Bluesky','https://bsky.app/profile/arenaent.bsky.social']], photo: 'https://kernelandshell-byte.github.io/gta6-map/authors/photo/jori.webp',
      box: 'News and rumor mill', bio: "Jori runs the news desk, which mostly means reading a lot of patch notes and working out which leaks are real. Off the clock it's Battlefield, ARC Raiders or Fortnite." }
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
    if (w.photo) p.image = w.photo;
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
        // dateModified: Squarespace bumps it on every save, even a tag fix. Only a real update counts,
        // and those show the UPDATED label (set from the majorUpd list in the post injection).
        if (j.datePublished) {
          var mod = j.datePublished, up = document.querySelector('.blog-meta-item--date .updated-date-wrapper');
          var um = up && /(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})/.exec(up.textContent);
          if (um && MON.indexOf(um[2]) >= 0) {
            var iso = um[3] + '-' + ('0' + (MON.indexOf(um[2]) + 1)).slice(-2) + '-' + ('0' + um[1]).slice(-2);
            if (iso > j.datePublished.slice(0, 10)) mod = iso + 'T12:00:00' + (/[+-]\d{2}:?\d{2}$/.exec(j.datePublished) || ['+0100'])[0];
          }
          j.dateModified = mod;
          // Squarespace writes its own save time into this tag too, so keep both dates the same.
          var mm = document.querySelector('meta[itemprop="dateModified"]');
          if (mm) mm.setAttribute('content', mod);
        }
        if (typeof j.image === 'string') j.image = j.image.replace(/^http:/, 'https:');
        if (j.url && !j.mainEntityOfPage) j.mainEntityOfPage = { '@type': 'WebPage', '@id': j.url };
        var md = document.querySelector('meta[name="description"]');
        if (md && md.content && !j.description) j.description = md.content;
        s.textContent = JSON.stringify(j);
        extras(j);
      } catch (e) {}
    });
  }

  /* Breadcrumbs for every post, and a Review block (score out of 10) on reviews. */
  function addLd(id, obj) {
    if (document.getElementById(id)) return;
    var s = document.createElement('script');
    s.type = 'application/ld+json'; s.id = id; s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }
  function extras(art) {
    var CAT = { guide: 'Guides', review: 'Reviews', news: 'News', opinion: 'Opinion', 'rumor mill': 'Rumor Mill' };
    var c = document.querySelector('.blog-item-meta-wrapper a[href*="/blog/category/"], .blog-item-wrapper a[href*="/blog/category/"]');
    var items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }];
    if (c) {
      var cn = c.textContent.trim();
      items.push({ '@type': 'ListItem', position: 2, name: CAT[cn.toLowerCase()] || cn, item: SITE + new URL(c.getAttribute('href'), location.href).pathname });
    }
    items.push({ '@type': 'ListItem', position: items.length + 1, name: art.headline });
    addLd('nlm-ld-bc', { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items });

    var el = document.querySelector('article.h-entry');
    if (!el || !/(^|\s)category-review(\s|$)/.test(el.className)) return;
    var slug = location.pathname.replace(/\/$/, '').split('/').pop();
    fetch('https://kernelandshell-byte.github.io/gta6-map/authors/review-scores.json')
      .then(function (r) { return r.json(); })
      .then(function (m) {
        var r = m[slug];
        if (!r || !(r[1] >= 0 && r[1] <= 10)) return;
        addLd('nlm-ld-rv', { '@context': 'https://schema.org', '@type': 'Review', url: art.url, headline: art.headline,
          datePublished: art.datePublished, author: art.author, publisher: art.publisher,
          itemReviewed: { '@type': r[2] || 'VideoGame', name: r[0] },
          reviewRating: { '@type': 'Rating', ratingValue: r[1], bestRating: 10, worstRating: 0 } });
      })
      .catch(function () {});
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


/* Post page: "Start here" strip for hub games, and same-game links in the post navigation.
   Both only change things that are off screen (no layout shift) and never sit next to an ad. Not related to Raptive. */
(function () {
  'use strict';
  if (window.__nlmHubPost) return;
  window.__nlmHubPost = 1;
  // tag -> hub page, display name and the three "Start here" guides (short label, path). Keep in step with the hub pages.
  var HUBS = {
    'GTA VI': { u: '/gta-6', n: 'GTA VI', s: [['Trophy list', '/blog/gta-6-trophy-list'], ['Every mission in order', '/blog/gta-vi-mission-list'], ['Focus explained', '/blog/gta-6-focus-ability']] },
    'ARC Raiders': { u: '/arc-raiders', n: 'ARC Raiders', s: [['10 tips that keep you alive', '/blog/arc-raiders-10-advanced-tips'], ['Grenades and throwables', '/blog/arc-raiders-complete-throwables-grenade-guide'], ['Skill trees', '/blog/arc-raiders-skill-tree-guide']] },
    'Crimson Desert': { u: '/crimson-desert', n: 'Crimson Desert', s: [["Beginner's guide", '/blog/crimson-desert-beginner-tips-guide'], ['Every boss location', '/blog/crimson-desert-all-boss-locations'], ['Marriage', '/blog/crimson-desert-marriage-guide']] },
    'Windrose': { u: '/windrose', n: 'Windrose', s: [["Beginner's guide", '/blog/windrose-beginners-guide-tips'], ['Hidden mechanics', '/blog/windrose-hidden-mechanics-advanced-tips'], ['Resources', '/blog/windrose-resources-guide']] },
    '007 First Light': { u: '/007-first-light', n: '007 First Light', s: [['All collectibles', '/blog/007-first-light-all-collectibles-hub'], ['Villains explained', '/blog/007-first-light-villains-explained'], ['Gadget tier list', '/blog/007-first-light-gadget-tier-list-guide']] },
    'Palworld': { u: '/palworld', n: 'Palworld', s: [["Beginner's guide", '/blog/palworld-1-0-beginner-guide-starter-tips'], ['New passive skills', '/blog/palworld-all-new-passives-1-0-guide'], ['Fastest flying mounts', '/blog/palworld-best-flying-mounts-speed-tier-list']] },
    'Fortnite': { u: '/fortnite', n: 'Fortnite', s: [['Infinite Season 1 map', '/blog/fortnite-infinite-season-1-map-pois-where-to-land'], ['Best weapons', '/blog/fortnite-infinite-season-1-best-weapons'], ['Treasure Hunters quests', '/blog/fortnite-treasure-hunters-weekly-quests']] },
    'Resident Evil': { u: '/resident-evil', n: 'Resident Evil Requiem', s: [["Beginner's guide", '/blog/resident-evil-requiem-beginners-guide'], ['All safe codes', '/blog/resident-evil-requiem-all-safe-codes-locations'], ['Endings', '/blog/resident-evil-requiem-endings-guide-elpis']] },
    'Slay the Spire 2': { u: '/slay-the-spire-2', n: 'Slay the Spire 2', s: [["Beginner's guide", '/blog/slay-the-spire-2-beginners-guide-survival'], ['Character tier list', '/blog/slay-the-spire-2-tier-list-unlocks'], ['Best relics', '/blog/slay-the-spire-2-best-relics-guide']] },
    'Tomodachi Life': { u: '/tomodachi-life', n: 'Tomodachi Life', s: [['Daily routine', '/blog/tomodachi-life-beginners-guide-tips-daily-routine'], ['Marriage and romance', '/blog/tomodachi-life-how-to-get-married-guide'], ['Money and upgrades', '/blog/tomodachi-life-money-shops-island-size']] },
    'Pokemon': { u: '/pokemon', n: 'Pok\u00e9mon', s: [["Pokopia beginner's guide", '/blog/pokemon-pokopia-ultimate-beginners-guide'], ['Pokopia habitats', '/blog/pokemon-pokopia-habitat-guide'], ['Champions starter tier list', '/blog/pokemon-champions-starter-tier-list']] }
  };
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function path(h) { try { return new URL(h, location.href).pathname.replace(/\/$/, ''); } catch (e) { return ''; } }
  function isAd(el) { return !!el && /adthrive|raptive/i.test((el.className || '') + ' ' + (el.id || '')); }
  var here = path(location.href);

  function hubOf() {
    var wrap = document.querySelector('.blog-item-wrapper');
    if (!wrap) return null;
    var hit = null;
    $$('a[href*="/blog/tag/"]', wrap).some(function (a) { var t = a.textContent.trim(); if (HUBS[t]) { hit = HUBS[t]; return true; } return false; });
    return hit;
  }

  function startHere() {
    var content = document.querySelector('.blog-item-content');
    var hub = hubOf();
    if (!content || !hub || document.querySelector('.nlm-sh')) return;
    var links = hub.s.filter(function (l) { return l[1] !== here; });
    if (!links.length) return;
    var h = $$('h3', content).filter(function (x) { return !x.closest('.nlmx-cl,.nlmx-ac'); })[0];
    if (!h) return;
    // never move what the reader is looking at, and stay away from ad slots
    if (h.getBoundingClientRect().top < window.innerHeight + 200) return;
    var prev = h.parentElement && h === h.parentElement.firstElementChild ? h.closest('.sqs-block') : h;
    if (prev && isAd(prev.previousElementSibling)) return;
    if (!document.getElementById('nlm-sh-css')) {
      var st = document.createElement('style');
      st.id = 'nlm-sh-css';
      st.textContent = '.nlm-sh{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:26px 0;padding:12px 14px;border:1px solid rgba(244,12,155,.35);border-radius:12px;background:#0d0716;font:600 13px/1.3 Inter,"NLM Inter A","NLM Inter R",sans-serif}' +
        '.nlm-sh .k{font:700 13px/1 Oswald,"NLM Oswald A","NLM Oswald R",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#f40c9b;margin-right:2px}' +
        '.nlm-sh a{color:#fff!important;text-decoration:none!important;background:#22153a;border:1px solid #3a2858;border-radius:999px;padding:6px 12px;transition:border-color .2s,color .2s}' +
        '.nlm-sh a:hover,.nlm-sh a:focus{border-color:#f40c9b;color:#f40c9b!important}' +
        '.nlm-sh a.all{background:none;border-color:transparent;color:#ff7ccc!important;padding-left:2px}';
      document.head.appendChild(st);
    }
    var box = document.createElement('nav');
    box.className = 'nlm-sh';
    box.setAttribute('aria-label', 'Start here: ' + hub.n);
    box.innerHTML = '<span class="k">New to ' + esc(hub.n) + '? Start here</span>' +
      links.map(function (l) { return '<a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>'; }).join('') +
      '<a class="all" href="' + esc(hub.u) + '">All ' + esc(hub.n) + ' guides &rarr;</a>';
    h.parentNode.insertBefore(box, h);
  }

  // Bottom navigation: point "newer / older" at posts about the same game when the site's
  // "More on <game>" list has loaded. Falls back to the normal date order otherwise.
  var tries = 0;
  function pager() {
    var box = document.querySelector('.nlmx-more');
    if (!box) { if (++tries < 600) setTimeout(pager, 1000); return; }
    var hd = box.querySelector('h2');
    var m = hd && /^More on (.+)$/.exec(hd.textContent.trim());
    if (!m) return;
    var game = m[1], hub = HUBS[game];
    if (hub) { var all = box.querySelector('a.all'); if (all && path(all.getAttribute('href')) !== hub.u) { all.href = hub.u; all.innerHTML = 'Everything on ' + esc(hub.n) + ' &rarr;'; } }
    var raw = null;
    try { raw = JSON.parse(sessionStorage.getItem('nlmx2:/blog/tag/' + encodeURIComponent(game) + '?format=main-content') || 'null'); } catch (e) {}
    if (!raw || !raw.d) return;
    var d = new DOMParser().parseFromString(raw.d, 'text/html'), list = [];
    $$('article', d).forEach(function (a) {
      var l = a.querySelector('.blog-title a, h1 a');
      if (l) list.push({ u: path(l.getAttribute('href')), t: l.textContent.trim() });
    });
    var i = -1;
    list.forEach(function (p, k) { if (p.u === here) i = k; });
    if (i < 0 || list.length < 2) return;
    var nav = document.querySelector('.item-pagination');
    if (!nav || nav.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave it
    [['prev', list[i - 1], 'Newer on '], ['next', list[i + 1], 'Older on ']].forEach(function (x) {
      var a = nav.querySelector('.item-pagination-link--' + x[0]), p = x[1];
      if (!a || !p) return;
      var t = a.querySelector('.item-pagination-title');
      if (!t) return;
      a.href = p.u;
      t.textContent = p.t;
      $$('.item-pagination-prev-next, .visually-hidden', a).forEach(function (e) { e.textContent = x[2] + game; });
    });
  }

  function run() { try { startHere(); } catch (e) {} pager(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
