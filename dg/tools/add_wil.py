#!/usr/bin/env python3
"""One-off: adds Where in Leonida to the live NLM Play blocks and card.js, then builds block_wil.html from wil.src.html.
The block_*.html files are the source now (gen.py and gen2.py are older than the live pages). Safe to run again."""
import re
D = 'dg/'
rd = lambda f: open(D + f, encoding='utf-8').read()
def sub(s, a, b, f, n=1):
    if b in s: return s
    assert s.count(a) == n, (f, a[:70], s.count(a)); return s.replace(a, b)

files = ['block.html', 'block_cover.html', 'block_ro.html', 'block_hub.html']
for f in files:
    s = rd(f)
    s = sub(s, '<a href="/release-order">Release Order</a><span class="stk"', '<a href="/release-order">Release Order</a><a href="/where-in-leonida">Where in Leonida</a><span class="stk"', f) if f != 'block_ro.html' else \
        sub(s, 'aria-current="page">Release Order</a><span class="stk"', 'aria-current="page">Release Order</a><a href="/where-in-leonida">Where in Leonida</a><span class="stk"', f)
    s = sub(s, "['ro','/release-order','Release Order']]", "['ro','/release-order','Release Order'],['wl','/where-in-leonida','Where in Leonida']]", f)
    s = sub(s, 'All three done today', 'All four done today', f)
    if f == 'block_ro.html':
        s = sub(s, 'Release Order is one of three <a href="/play">NLM Play</a> games, next to <a href="/daily-game">Guess the Game</a> and <a href="/pixel-cover">Pixel Cover</a>.',
                   'Release Order is one of four <a href="/play">NLM Play</a> games, next to <a href="/daily-game">Guess the Game</a>, <a href="/pixel-cover">Pixel Cover</a> and <a href="/where-in-leonida">Where in Leonida</a>.', f)
    if f == 'block_hub.html':
        s = sub(s, 'Three quick games about games', 'Four quick games about games', f)
        s = sub(s, '<em>of 3 done</em>', '<em>of 4 done</em>', f)
        s = sub(s, '<div class="gms">', '<div class="gms"><a class="gm" data-g="wl" href="/where-in-leonida"><div class="th"><i>#&hellip;</i></div><div class="bd"><h3>Where in Leonida</h3><p>Five spots from the GTA 6 map. Drop your pin.</p><div class="ft"><span class="sts">Not played yet</span><span class="cta">Play &rarr;</span></div></div></a>', f)
        s = sub(s, "['dg','pc','ro'].forEach", "['wl','dg','pc','ro'].forEach", f)
        s = sub(s, "if(v[0]=='w'){el.classList.add('w')", "if(v[0]=='s'){el.classList.add('w');el.textContent=(+v.slice(1)).toLocaleString('en-US')+' points';c.innerHTML='See it &rarr;';return}if(v[0]=='w'){el.classList.add('w')", f)
        s = sub(s, "fetch(BASE+'covers.json'+q)", "fetch(BASE+'wil.json'+q).then(function(r){return r.json()}).then(function(d){var n=dayNoOf(d),p=dec(d.p[(n-1)%d.p.length])[0],th=Q('.gm[data-g=\"wl\"] .th');th.querySelector('i').textContent='#'+n;th.style.backgroundImage='url(https://kernelandshell-byte.github.io/gta6-map/tiles/5/'+Math.floor(p[0]/16)+'/'+Math.floor(p[1]/16)+'.webp)';th.style.backgroundSize='cover';th.style.backgroundPosition='center'}).catch(function(){});\nfetch(BASE+'covers.json'+q)", f)
        s = sub(s, 'Three free daily video game puzzles: Guess the Game, Pixel Cover and Release Order, with a daily streak.', 'Four free daily video game puzzles: Where in Leonida, Guess the Game, Pixel Cover and Release Order, with a daily streak.', f)
        s = sub(s, '"hasPart":[', '"hasPart":[{"@type":"WebApplication","name":"Where in Leonida","url":"https://www.neonlightsmedia.com/where-in-leonida","applicationCategory":"GameApplication"},', f)
    open(D + f, 'w', encoding='utf-8').write(s)

c = rd('card.js')
c = sub(c, "var today=new Date().toISOString()", "G.wl={f:'wil.json',u:'/where-in-leonida',k:'NLM Where in Leonida',b:'Where in Leonida is this?',s:'Five spots from the GTA 6 map. Drop your pin.',go:'Play Where in Leonida \\u2192',n:'Where in Leonida'};\nvar today=new Date().toISOString()", 'card')
c = sub(c, "ids=['dg','pc','ro']", "ids=['dg','pc','ro','wl']", 'card')
c = sub(c, "g=pool[Math.floor(Math.random()*pool.length)],C=G[g];", "g=pool[Math.floor(Math.random()*pool.length)];\n// GTA 6 posts always get the GTA 6 map game until it's done for the day\nif(!all&&open.indexOf('wl')>=0&&/^\\/blog\\/.*gta-(6|vi)\\b/.test(location.pathname))g='wl';\nvar C=G[g];", 'card')
c = sub(c, 'var nd=3-open.length', 'var nd=4-open.length', 'card')
c = sub(c, "nd+' of 3 done today.'", "nd+' of 4 done today.'", 'card')
c = sub(c, 'All three done today', 'All four done today', 'card')
c = sub(c, "else if(g=='pc')im=", "else if(g=='wl')im='<span class=\"im\" role=\"img\" aria-label=\"A piece of the GTA 6 map\" style=\"background-image:url('+B+'../tiles/5/'+Math.floor(P[0][0]/16)+'/'+Math.floor(P[0][1]/16)+'.webp);background-size:cover;background-position:center\"><i>#'+no+'</i></span>';\nelse if(g=='pc')im=", 'card')
open(D + 'card.js', 'w', encoding='utf-8').write(c)

ro = rd('block_ro.html'); css = ro[ro.index('<style>') + 7:ro.index('</style>')]; css = css[:css.index('#nlmdg .rol{')]
nav = re.search(r'<nav class="pnav".*?</nav>', ro, re.S).group(0).replace(' class="cur" aria-current="page"', '').replace('href="/where-in-leonida"', 'href="/where-in-leonida" class="cur" aria-current="page"')
js = ro[ro.index("var R=document.getElementById('nlmdg')"):ro.index("var KEY='nlmro:v1'")]
w = open(D + 'tools/wil.src.html', encoding='utf-8').read()
i = w.index('</style>')
fx = lambda t: t.replace('Oswald,Impact,sans-serif', 'Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif').replace(' Inter,sans-serif', ' Inter,"NLM Inter A","NLM Inter R",sans-serif')
w = fx(w[:i]).replace('{{CSS}}', css) + w[i:]
w = w.replace('{{NAV}}', nav).replace('{{COMMON}}', js)
assert '{{' not in w
open(D + 'block_wil.html', 'w', encoding='utf-8').write(w); print('block_wil', len(w))
