import re,json
SRC=open('block.src.html').read()
BASEURL='https://kernelandshell-byte.github.io/gta6-map/dg/'

GAMES=[('dg','/daily-game','Guess the Game'),('pc','/pixel-cover','Pixel Cover'),('ro','/release-order','Release Order')]

NAVCSS=r"""
#nlmdg .pnav{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:0 0 18px;min-height:34px}
#nlmdg .pnav a{display:inline-flex;align-items:center;height:32px;padding:0 13px;border-radius:999px;border:1px solid var(--ln);background:#140d1d;color:var(--mu);font:600 13px/1 Inter,sans-serif;text-decoration:none;white-space:nowrap}
#nlmdg .pnav a:hover{color:#fff;border-color:#5a4a6c}
#nlmdg .pnav a.cur{background:var(--pk);border-color:var(--pk);color:#fff}
#nlmdg .pnav a.ph{color:var(--pk2);border-color:rgba(255,0,157,.45);font-family:Oswald,Impact,sans-serif;font-size:14px;letter-spacing:.03em;text-transform:uppercase}
#nlmdg .pnav .stk{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 12px;border-radius:999px;background:#1a1224;color:var(--mu);font:600 13px/1 Inter,sans-serif;white-space:nowrap}
#nlmdg .pnav .stk b{color:#fff;font-variant-numeric:tabular-nums}
#nlmdg .pnav .stk .fi{font-size:13px}
#nlmdg .pnav .stk.on{background:rgba(255,140,0,.14);color:#ffb35c}
#nlmdg .pnav a.ph.cur{color:#fff}
@media (max-width:640px){#nlmdg .pnav{gap:5px}#nlmdg .pnav a{height:30px;padding:0 10px;font-size:12.5px}#nlmdg .pnav a.ph{font-size:13px}#nlmdg .pnav .stk{height:30px;font-size:0;padding:0 10px;gap:4px}#nlmdg .pnav .stk b{font-size:13px}#nlmdg .pnav .stk::before{content:'';}}
"""

NXCSS=r"""
#nlmdg .res .xl{margin:10px 0 0;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px}
#nlmdg .res .xl a{color:var(--pk2);font:600 14px/1.3 Inter,sans-serif;text-decoration:none}
#nlmdg .res .xl a:hover{text-decoration:underline}
#nlmdg .res .nxg{display:inline-flex;align-items:center;justify-content:center;margin:18px 0 0;min-height:46px;padding:0 24px;border-radius:999px;background:var(--pk);color:#fff!important;font:700 16px/1 Inter,sans-serif;text-decoration:none!important;box-shadow:0 8px 24px rgba(255,0,157,.25);transition:transform .15s}
#nlmdg .res .nxg:hover{transform:translateY(-1px)}
#nlmdg .res .nxs{margin:8px 0 0;color:var(--mu);font-size:13px}
#nlmdg .res .nxd{margin:16px 0 0;color:#fff;font-size:15px}
#nlmdg .res .nxd a{color:var(--pk2)}
"""
def nav(cur):
    h='<nav class="pnav" aria-label="NLM Play games"><a class="ph'+(' cur' if cur=='hub' else '')+'" href="/play">NLM Play</a>'
    for k,u,n in GAMES:h+='<a href="'+u+'"'+(' class="cur" aria-current="page"' if k==cur else '')+'>'+n+'</a>'
    return h+'<span class="stk" title="Days in a row you finished at least one NLM Play game"><span class="fi">&#x1F525;</span> <b>0</b> day streak</span></nav>'

# shared streak lib (JS). Q must exist in scope.
PLAYJS=r"""
var PK='nlmplay:v1';function pget(){try{var o=JSON.parse(localStorage.getItem(PK));if(o&&o.d)return o}catch(e){}return{d:{}}}
function pdone(e){if(!e)return false;for(var g in e)if(e[g]&&e[g]!='p')return true;return false}
function pstreak(){var o=pget(),d=new Date(),t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),k=function(x){return new Date(x).toISOString().slice(0,10)},n=0;if(!pdone(o.d[k(t)]))t-=864e5;while(pdone(o.d[k(t)])){n++;t-=864e5}
var ks=Object.keys(o.d).filter(function(x){return pdone(o.d[x])}).sort(),best=0,run=0,prev=null;ks.forEach(function(x){var tt=Date.parse(x);run=(prev!==null&&tt-prev===864e5)?run+1:1;best=Math.max(best,run);prev=tt});return{cur:n,best:best}}
function pfill(){var s=pstreak();QA('.pnav .stk').forEach(function(el){el.querySelector('b').textContent=s.cur;el.classList.toggle('on',s.cur>0);el.lastChild.nodeValue=s.cur==1?' day streak':' day streak'})}
function pmark(g,v,date){var o=pget();o.d[date]=o.d[date]||{};var c=o.d[date][g];if(c&&c!='p'&&v=='p')return;o.d[date][g]=v;try{localStorage.setItem(PK,JSON.stringify(o))}catch(e){}pfill()}
var PLINKS={'Grand Theft Auto VI':[['/gta-6','Everything on GTA 6'],['/tier-list-maker#gta-6-characters','Rank the GTA 6 characters']],'ARC Raiders':[['/arc-raiders','Our ARC Raiders hub'],['/tier-list-maker#arc-raiders-guns','Rank the ARC Raiders guns']],'Crimson Desert':[['/crimson-desert','Our Crimson Desert hub']],'Palworld':[['/palworld','Our Palworld hub'],['/tier-list-maker#palworld-pals','Rank the Pals']],'007 First Light':[['/007-first-light','Our 007 First Light hub']],'Overwatch 2':[['/tier-list-maker#overwatch-heroes','Rank the Overwatch heroes']],'Valorant':[['/tier-list-maker#valorant-agents','Rank the Valorant agents']],'Marvel Rivals':[['/tier-list-maker#marvel-rivals-heroes','Rank the Marvel Rivals heroes']],'Deadlock':[['/tier-list-maker#deadlock-heroes','Rank the Deadlock heroes']],'Dota 2':[['/tier-list-maker#dota-2-heroes','Rank the Dota 2 heroes']],'League of Legends':[['/tier-list-maker#lol-champions','Rank the LoL champions']],'Counter-Strike 2':[['/tier-list-maker#cs2-maps','Rank the CS2 maps']],'Super Smash Bros. Ultimate':[['/tier-list-maker#smash-ultimate-fighters','Rank the Smash fighters']],'The Binding of Isaac: Rebirth':[['/tier-list-maker#isaac-characters','Rank the Isaac characters']]};
function pextra(n){var L=PLINKS[n];return L?'<p class="xl">'+L.map(function(l){return'<a href="'+l[0]+'">'+l[1]+' \u2192</a>'}).join('')+'</p>':''}
function pnext(cur){var o=pget(),d=o.d[new Date().toISOString().slice(0,10)]||{},G=[['dg','/daily-game','Guess the Game'],['pc','/pixel-cover','Pixel Cover'],['ro','/release-order','Release Order']],n=G.filter(function(g){return g[0]!=cur&&(!d[g[0]]||d[g[0]]=='p')});if(n.length)return'<a class="nxg" href="'+n[0][1]+'">'+(d[n[0][0]]=='p'?'Finish ':'Next up: ')+n[0][2]+' \u2192</a>'+(n.length>1?'<p class="nxs">'+n.length+' daily games left today</p>':'<p class="nxs">Last one left today</p>');var s=pstreak().cur;return'<p class="nxd">All three done today'+(s?' \u00b7 \ud83d\udd25 '+s+'-day streak':'')+'. <a href="/tier-list-maker">Make a tier list</a> while you wait.</p>'}
function dateOf(n){var s=D.s.split('-');return new Date(Date.UTC(+s[0],+s[1]-1,+s[2]+n-1)).toISOString().slice(0,10)}
"""

def guess_variant(mode):
    s=SRC
    def rep(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(mode,a[:80],s.count(a));s=s.replace(a,b)
    code='dg' if mode=='zoom' else 'pc'
    rep('#nlmdg .lede{margin:10px auto 0;max-width:560px;color:var(--mu);font-size:15px}','#nlmdg .lede{margin:10px auto 0;max-width:560px;color:var(--mu);font-size:15px}'+NAVCSS)
    rep('<header class="hd">',nav(code)+'\n<header class="hd">')
    rep("<p class=\"kick\">NLM Daily Game</p>","<p class=\"kick\">NLM Play \\u00b7 Daily game</p>".replace('\\u00b7','&middot;'))
    rep("function dayNo(){",PLAYJS+"\nfunction dayNo(){")
    # mark progress / result for today's game
    rep("Q('.gf').classList.toggle('hide',done);","Q('.gf').classList.toggle('hide',done);if(no===today&&r.g.length)pmark('"+code+"',done?(won?'w'+r.g.length:'x'):'p',dateOf(no));")
    rep("load(h>=1&&h<=today?h:today)}","load(h>=1&&h<=today?h:today);pfill()}")
    rep("#nlmdg .res .nx{margin:14px 0 0;color:var(--mu);font-size:14px}","#nlmdg .res .nx{margin:14px 0 0;color:var(--mu);font-size:14px}"+NXCSS)
    rep("<p class=\"meta\">'+esc(P.y+' \\u00b7 '+P.d)+'</p>","<p class=\"meta\">'+esc(P.y+' \\u00b7 '+P.d)+'</p>'+pextra(T[P.a][0])+'")
    rep("</div><p class=\"nx\">'+(no===today?'Next game in","</div>'+(no===today?pnext('"+code+"'):'')+'<p class=\"nx\">'+(no===today?'Next game in")
    rep("NLM Daily Game #'+no+' '","NLM "+('Guess the Game' if mode=='zoom' else 'Pixel Cover')+" #'+no+' '")
    rep("encodeURIComponent('NLM Daily Game #'+no+': '","encodeURIComponent('NLM "+('Guess the Game' if mode=='zoom' else 'Pixel Cover')+" #'+no+': '")
    if mode=='zoom':
        return s
    # ---- pixel cover variant ----
    rep("<h1>Guess the game</h1>","<h1>Pixel cover</h1>")
    rep("<p class=\"lede\">One frame from an official trailer, zoomed way in. You get six guesses, and every miss zooms out and hands you a clue.</p>",
        "<p class=\"lede\">A game&rsquo;s cover art, crushed down to a handful of pixels. Six guesses, and every miss sharpens the picture and hands you a clue.</p>")
    rep('<div class="stage"><div class="ld">Loading today&rsquo;s frame&hellip;</div><img alt="Mystery frame from a game trailer" draggable="false"><span class="zl hide"></span></div>',
        '<div class="stage pix"><div class="ld">Loading today&rsquo;s cover&hellip;</div><canvas width="400" height="600" role="img" aria-label="Pixelated cover of a mystery game"></canvas><span class="zl hide"></span></div>')
    rep("#nlmdg .stage img.on{opacity:1}","#nlmdg .stage img.on{opacity:1}\n#nlmdg .stage.pix{aspect-ratio:2/3;max-width:340px;margin:0 auto}\n#nlmdg .stage.pix canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:0;transition:opacity .3s}\n#nlmdg .stage.pix canvas.on{opacity:1}\n@media (max-width:640px){#nlmdg .stage.pix{max-width:280px;margin:0 auto}}")
    rep("var BASE='https://kernelandshell-byte.github.io/gta6-map/dg/',KEY='nlmdg:v1',URL0='https://www.neonlightsmedia.com/daily-game';",
        "var BASE='https://kernelandshell-byte.github.io/gta6-map/dg/',KEY='nlmpc:v1',URL0='https://www.neonlightsmedia.com/pixel-cover',PX=[8,12,18,28,48,0],cim=null;")
    rep("var img=Q('.stage img'),","var img=Q('.stage canvas'),")
    rep("function zs(i){","function drawPix(i){if(!cim||!cim.complete||!cim.naturalWidth)return;var c=img,x=c.getContext('2d'),W=c.width,H=c.height;x.clearRect(0,0,W,H);if(!PX[i]){x.imageSmoothingEnabled=true;x.drawImage(cim,0,0,W,H);return}var w=PX[i],h=Math.round(w*1.5),t=document.createElement('canvas');t.width=w;t.height=h;var tx=t.getContext('2d');tx.imageSmoothingEnabled=true;tx.drawImage(cim,0,0,w,h);x.imageSmoothingEnabled=false;x.drawImage(t,0,0,w,h,0,0,W,H)}\nfunction zs(i){")
    rep("img.classList.remove('on');Q('.stage .ld').classList.remove('hide');var r=rec(n);img.style.transformOrigin=P.f[0]+'% '+P.f[1]+'%';img.style.transition='none';img.style.transform='scale('+(isDone(r,P)?1:zs(r.g.length))+')';\nimg.onload=function(){Q('.stage .ld').classList.add('hide');img.classList.add('on');setTimeout(function(){img.style.transition=''},50)};img.src=BASE+'i/'+P.i+'.webp';draw()}",
        "img.classList.remove('on');Q('.stage .ld').classList.remove('hide');cim=new Image();cim.crossOrigin='anonymous';cim.onload=function(){Q('.stage .ld').classList.add('hide');img.classList.add('on');draw()};cim.src=BASE+'c/'+P.i+'.webp';draw()}")
    rep("img.style.transform='scale('+z+')';var zl=Q('.zl');zl.textContent=z>1?'Zoom '+(Math.round(z*10)/10)+'x':'Full frame';zl.classList.remove('hide');",
        "var st=done?5:Math.min(r.g.length,5);drawPix(st);var zl=Q('.zl');zl.textContent=st<5?'Step '+(st+1)+' of 6':'Full cover';zl.classList.remove('hide');")
    rep("'Nope. Zooming out.'","'Nope. Sharpening it up.'")
    rep("'Skipped. Zooming out.'","'Skipped. Sharpening it up.'")
    rep("fetch(BASE+'puzzles.json?d='","fetch(BASE+'covers.json?d='")
    rep("Couldn\\u2019t load today\\u2019s game.","Couldn\\u2019t load today\\u2019s cover.")
    # info text
    rep("You start on a tight crop of a single frame.","You start on a cover squashed down to a few chunky pixels.")
    rep("Get it wrong (or hit Skip) and the picture zooms out a step and a clue unlocks: first the release year, then the genre, then the developer, then the first letter. After five misses you see the whole frame, and you get one last shot.",
        "Get it wrong (or hit Skip) and the picture gets sharper and a clue unlocks: first the release year, then the genre, then the developer, then the first letter. After five misses you see the real cover, and you get one last shot.")
    rep("<h2>Where the frames come from</h2>","<h2>Where the covers come from</h2>")
    rep("<p>Every picture is a frame we pulled from that game&rsquo;s official trailer, and we picked shots that aren&rsquo;t the obvious hero moment. The pool mixes big 2026 releases with older games people still play, from indie hits to the usual blockbusters. A new game drops every day at midnight UTC.</p>",
        "<p>Every picture is the game&rsquo;s official store cover. Yes, the logo is on it, which is why the first few steps are so blocky. The pool mixes big 2026 releases with older games people still play, and it never uses the same game as today&rsquo;s Guess the Game. A new cover drops every day at midnight UTC.</p>")
    rep('"name":"NLM Daily Game: Guess the Game","url":"https://www.neonlightsmedia.com/daily-game"','"name":"NLM Pixel Cover","url":"https://www.neonlightsmedia.com/pixel-cover"')
    rep('"description":"A free daily guessing game: name the video game from one zoomed-in frame of its official trailer, with six guesses and a clue after every miss."','"description":"A free daily guessing game: name the video game from its pixelated cover art, with six guesses and a sharper picture and a clue after every miss."')
    return s

if __name__=='__main__':
    for m,f in [('zoom','out/block_guess.html'),('pix','out/block_cover.html')]:
        s=guess_variant(m);assert not re.search(r'[^\x00-\x7f]',s),m;open(f,'w').write(s);print(f,len(s))
