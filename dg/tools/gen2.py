import re
def ESC(m):
    o=ord(m.group(0))
    if o>0xFFFF:o-=0x10000;return '\\u%04x\\u%04x'%(0xD800+(o>>10),0xDC00+(o&0x3FF))
    return '\\u%04x'%o
from gen import nav,PLAYJS,guess_variant
G=guess_variant('zoom')
CSS=G[G.index('<style>')+7:G.index('</style>')]
INFOCSS=''  # already in CSS

def common_js(key):
    return r"""
var R=document.getElementById('nlmdg');if(!R||R.dataset.on)return;R.dataset.on=1;
var BASE='https://kernelandshell-byte.github.io/gta6-map/dg/';
function Q(s,e){return(e||R).querySelector(s)}function QA(s,e){return Array.prototype.slice.call((e||R).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dec(s){var b=atob(s),k='nlm-dg',o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^k.charCodeAt(i%k.length));return JSON.parse(decodeURIComponent(escape(o)))}
var D=null;function dayNoOf(d){var s=d.s.split('-');return Math.max(1,Math.floor((Date.now()-Date.UTC(+s[0],+s[1]-1,+s[2]))/864e5)+1)}
function cdText(){var now=new Date(),nx=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1),s=Math.max(0,Math.floor((nx-now)/1000));return('0'+Math.floor(s/3600)).slice(-2)+':'+('0'+Math.floor(s%3600/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
"""+PLAYJS

RO_CSS=r"""
#nlmdg .rol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#nlmdg .rol li{display:flex;align-items:center;gap:12px;background:#120b19;border:1px solid var(--ln);border-radius:12px;padding:8px 10px 8px 8px;min-height:86px;transition:border-color .2s,background .2s}
#nlmdg .rol li.ok{border-color:var(--gr);background:rgba(47,208,122,.08)}
#nlmdg .rol li.bad{border-color:rgba(255,77,109,.6)}
#nlmdg .rol .ps{flex:none;width:26px;text-align:center;font:700 20px Oswald,Impact,sans-serif;color:var(--mu)}
#nlmdg .rol li.ok .ps{color:var(--gr)}
#nlmdg .rol img{flex:none;width:46px;height:69px;border-radius:6px;object-fit:cover;background:#1a1224}
#nlmdg .rol .nm{flex:1;min-width:0;font:600 16px/1.25 Inter,sans-serif;color:#fff;overflow-wrap:anywhere}
#nlmdg .rol .nm small{display:block;margin-top:3px;font:700 14px Oswald,Impact,sans-serif;letter-spacing:.03em;color:var(--gr)}
#nlmdg .rol .mv{flex:none;display:flex;flex-direction:column;gap:6px}
#nlmdg .rol .mv button{width:40px;height:32px;border-radius:9px;border:1px solid var(--ln);background:#1a1224;color:#fff;display:flex;align-items:center;justify-content:center}
#nlmdg .rol .mv button:hover:not(:disabled){border-color:var(--pk)}
#nlmdg .rol .mv button:disabled{opacity:.25;cursor:default}
#nlmdg .rol .mv svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
#nlmdg .ends.eb{margin:6px 0 0}#nlmdg .ends{display:flex;justify-content:space-between;margin:0 0 6px;padding:0 4px;font:600 11px/1 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}
#nlmdg .chk{display:flex;gap:8px;margin:14px 0 0}
#nlmdg .chk .go{flex:1;height:48px;border:0;border-radius:12px;background:var(--pk);color:#fff;font:700 16px Inter,sans-serif}
#nlmdg .tries{display:flex;gap:6px;justify-content:center;margin:12px 0 0}
#nlmdg .tries i{width:46px;height:8px;border-radius:4px;background:#2a2036}
#nlmdg .tries i.x{background:var(--rd)}#nlmdg .tries i.w{background:var(--gr)}
#nlmdg .res .ord{margin:12px auto 0;max-width:420px;text-align:left;list-style:none;padding:0;display:grid;gap:4px;font-size:14px;color:#cfc7da}
#nlmdg .res .ord b{display:inline-block;min-width:44px;color:var(--gr);font-family:Oswald,Impact,sans-serif;font-size:15px}
@media (max-width:640px){#nlmdg .rol li{gap:9px;min-height:76px}#nlmdg .rol img{width:40px;height:60px}#nlmdg .rol .nm{font-size:15px}}
"""
UP='<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>'
DN='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'
TOPBAR='<div class="top"><p class="no">Game #<span class="num">&hellip;</span><small class="dt">Today</small></p>\n<div class="ib"><button type="button" data-a="arc" aria-label="Past games"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg><span>Past games</span></button><button type="button" data-a="stats" aria-label="Your stats"><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg><span>Stats</span></button></div></div>'
MODAL='<div class="md hide" role="dialog" aria-modal="true"><div><button type="button" class="cl" data-a="close" aria-label="Close">&times;</button><div class="mdc"></div></div></div>'
REDDIT_ICON='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF4500"/><path d="M7.5 13.2c1.2 1.5 2.7 2.2 4.5 2.2s3.3-.7 4.5-2.2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'

def ro_block():
    rows=''.join('<li><span class="ps">%d</span><img alt="" width="46" height="69"><span class="nm">&nbsp;</span><span class="mv"><button type="button" disabled aria-label="Move up">%s</button><button type="button" disabled aria-label="Move down">%s</button></span></li>'%(i+1,UP,DN) for i in range(5))
    html='<style>'+CSS+RO_CSS+'</style>\n<div id="nlmdg">\n'+nav('ro')+"""
<header class="hd">
<p class="kick">NLM Play &middot; Daily game</p>
<h1>Release order</h1>
<p class="lede">Five games. Put them in the order they came out, newest at the top. You get three tries, and every game you place right locks in and shows its year.</p>
</header>
"""+TOPBAR+"""
<div class="ends"><span>Newest</span></div>
<ol class="rol" aria-live="polite">"""+rows+"""</ol><div class="ends eb"><span>Oldest</span></div>
<div class="chk"><button type="button" class="go" data-a="check">Check order</button></div>
<div class="tries" aria-hidden="true"><i></i><i></i><i></i></div>
<p class="note" aria-live="polite"></p>
<div class="res hide" aria-live="polite"></div>
"""+MODAL+"""
<section class="info">
<h2>How to play</h2>
<p>Use the arrows to move each game up or down until the list runs from the newest release at the top to the oldest at the bottom, then hit Check order. Games in the right spot turn green, lock in place and show their release year, which usually helps you sort out the rest. You get three checks.</p>
<p>The year is the first full release of that exact game, not an early access date or a later remaster. Everything you play is saved in your browser, and Past games has every earlier puzzle.</p>
<h2>More daily games</h2>
<p>Release Order is part of <a href="/play">NLM Play</a>, next to <a href="/daily-game">Guess the Game</a> and <a href="/pixel-cover">Pixel Cover</a>. Finish at least one of them a day to keep your streak going.</p>
</section>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"NLM Release Order","url":"https://www.neonlightsmedia.com/release-order","applicationCategory":"GameApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"description":"A free daily puzzle: put five video games in the order they were released, with three tries.","publisher":{"@type":"Organization","name":"NeonLightsMedia","url":"https://www.neonlightsmedia.com/"}}</script>
</div>
<script>
(function(){"""+common_js('ro')+r"""
var KEY='nlmro:v1',URL0='https://www.neonlightsmedia.com/release-order',today=1,no=1,P=null;
function ld(){try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.r)return o}catch(e){}return{r:{}}}var S=ld();function sv(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function pz(n){return dec(D.p[(n-1)%D.p.length])}
function rec(n,p){var r=S.r[n];if(!r){r={o:p.o.slice(),t:[]}}return r}
function locked(r){var L=[0,0,0,0,0];if(r.t.length){var last=r.t[r.t.length-1];for(var i=0;i<5;i++)if(last[i]&&r.o[i]===i)L[i]=1}return L}
function isDone(r){return r.t.length>=3||(r.t.length&&r.t[r.t.length-1].every(Boolean))}
function won(r){return r.t.length&&r.t[r.t.length-1].every(Boolean)}
function msg(t){Q('.note').textContent=t||''}
function fmtDate(n){var s=D.s.split('-'),d=new Date(Date.UTC(+s[0],+s[1]-1,+s[2]+n-1));return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}
function load(n){no=n;P=pz(n);msg('');Q('.num').textContent=n;Q('.dt').textContent=n===today?'Today':fmtDate(n);draw()}
function target(r,L,i,d){var j=i+d;while(j>=0&&j<5&&L[j])j+=d;return j>=0&&j<5?j:-1}
function draw(){var r=rec(no,P),done=isDone(r),L=locked(r),lis=QA('.rol li');
for(var i=0;i<5;i++){var g=P.g[r.o[i]],li=lis[4-i],ok=done?r.o[i]===i:L[i];li.className=ok?'ok':(done?'bad':'');var im=li.querySelector('img');var src=BASE+'c/'+g[2]+'.webp';if(im.getAttribute('src')!==src){im.setAttribute('src',src)}
li.querySelector('.nm').innerHTML=esc(g[0])+((ok||done)?'<small>'+g[1]+'</small>':'');var b=li.querySelectorAll('.mv button');b[0].disabled=done||L[i]||target(r,L,i,1)<0;b[1].disabled=done||L[i]||target(r,L,i,-1)<0;b[0].dataset.mv='1';b[1].dataset.mv='-1';b[0].dataset.i=i;b[1].dataset.i=i}
QA('.tries i').forEach(function(e,k){e.className=k<r.t.length?(r.t[k].every(Boolean)?'w':'x'):''});
Q('.chk').classList.toggle('hide',done);
var rs=Q('.res');if(!done){rs.classList.add('hide');return}rs.classList.remove('hide');var w=won(r);
rs.innerHTML='<h2>'+(w?(r.t.length==1?'Perfect first try':'Sorted in '+r.t.length):'Not quite')+'</h2><p class="meta">'+(w?'Every game in the right spot.':'Here&rsquo;s the real order:')+'</p>'+(w?'':'<ol class="ord">'+P.g.slice().reverse().map(function(g){return'<li><b>'+g[1]+'</b>'+esc(g[0])+'</li>'}).join('')+'</ol>')+'<p class="grid" aria-label="Your checks">'+gridTxt(r).replace(/\n/g,'<br>')+'</p><div class="acts"><button type="button" class="pr" data-a="copy">Copy result</button>'+(navigator.share&&matchMedia('(pointer:coarse)').matches?'<button type="button" data-a="share">Share</button>':'')+'<button type="button" class="rd" data-a="reddit">"""+REDDIT_ICON+r"""Post on r/neonlightsmedia</button></div>'+(no===today?pnext('ro'):'')+'<p class="nx">'+(no===today?'Next game in <b class="cd">'+cdText()+'</b> &middot; <a href="/play">All daily games</a>':'This was game #'+no+'. <a href="#" data-a="today">Back to today&rsquo;s game</a>')+'</p>'}
function gridTxt(r){return r.t.map(function(t){return t.slice().reverse().map(function(x){return x?'🟩':'🟥'}).join('')}).join('\n')}
function resText(){var r=rec(no,P);return'NLM Release Order #'+no+' '+(won(r)?r.t.length:'X')+'/3\n'+gridTxt(r)+'\n'+URL0}
function move(i,d){var r=rec(no,P);if(isDone(r))return;var L=locked(r),j=target(r,L,i,d);if(j<0||L[i])return;var t=r.o[i];r.o[i]=r.o[j];r.o[j]=t;S.r[no]=r;sv();draw();var bt=QA('.rol li')[4-j].querySelectorAll('.mv button')[d>0?0:1];if(bt&&!bt.disabled)bt.focus();else{var o=QA('.rol li')[4-j].querySelector('.mv button:not(:disabled)');if(o)o.focus()}}
function check(){var r=rec(no,P);if(isDone(r))return;var res=r.o.map(function(v,i){return v===i});r.t.push(res);S.r[no]=r;sv();var n=res.filter(Boolean).length;
msg(won(r)?'':isDone(r)?'':n+' of 5 in the right spot. '+(3-r.t.length)+' '+(3-r.t.length==1?'try':'tries')+' left.');draw();if(no===today)pmark('ro',isDone(r)?(won(r)?'w'+r.t.length:'x'):'p',dateOf(no))}
function modal(h){Q('.mdc').innerHTML=h;Q('.md').classList.remove('hide');var c=Q('.md .cl');if(c)c.focus()}
function stats(){var pl=0,wn=0,dist=[0,0,0],run=0,best=0,res={};for(var n=1;n<=today;n++){var r=S.r[n];if(!r)continue;var p=pz(n);if(!isDone(r))continue;pl++;var w=won(r);res[n]=w;if(w){wn++;dist[r.t.length-1]++}}
for(var n2=1;n2<=today;n2++){if(res[n2]===true){run++;best=Math.max(best,run)}else if(res[n2]===false||n2<today)run=0}
var mx=Math.max.apply(null,dist.concat([1]));modal('<h3>Your stats</h3><div class="stt"><div><b>'+pl+'</b><span>Played</span></div><div><b>'+(pl?Math.round(100*wn/pl):0)+'%</b><span>Won</span></div><div><b>'+run+'</b><span>Streak</span></div><div><b>'+best+'</b><span>Best streak</span></div></div><div class="dist">'+dist.map(function(c,i){return'<div><span>'+(i+1)+'</span><i style="width:'+Math.max(8,Math.round(100*c/mx))+'%">'+c+'</i></div>'}).join('')+'</div>')}
function archive(){var h='';for(var n=today;n>=1;n--){var r=S.r[n],c=r?(isDone(r)?(won(r)?'w':'l'):(r.t.length?'p':'')):'';h+='<button type="button" data-go="'+n+'" class="'+c+(n===no?' cur':'')+'" aria-label="Game '+n+'">'+n+'</button>'}
modal('<h3>Past games</h3><p style="margin:0 0 12px;color:#a99bb8;font-size:14px">Green is a win, red a miss, yellow still in progress.</p><div class="arc">'+h+'</div>')}
function copy(t,ok){var done=function(){msg(ok)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){msg('Couldn’t copy, sorry.')}ta.remove()}}
function go2(n){if(n<1||n>today)n=today;try{history.replaceState(null,'',n===today?location.pathname+location.search:'#'+n)}catch(e){}load(n);if(R.getBoundingClientRect().top<0)R.scrollIntoView({block:'start'})}
R.addEventListener('click',function(e){var b=e.target.closest('[data-a],[data-go],[data-mv]');if(!b||!P)return;if(b.dataset.mv){move(+b.dataset.i,+b.dataset.mv);return}if(b.dataset.go){e.preventDefault();Q('.md').classList.add('hide');go2(+b.dataset.go);return}var a=b.dataset.a;
if(a=='check')check();else if(a=='stats')stats();else if(a=='arc')archive();else if(a=='close')Q('.md').classList.add('hide');else if(a=='copy')copy(resText(),'Result copied. Paste it wherever.');else if(a=='today'){e.preventDefault();go2(today)}
else if(a=='share'){try{navigator.share({text:resText()}).catch(function(){})}catch(er){}}
else if(a=='reddit'){var r=rec(no,P);window.open('https://www.reddit.com/r/neonlightsmedia/submit/?type=TEXT&title='+encodeURIComponent('NLM Release Order #'+no+': '+(won(r)?'sorted in '+r.t.length:'missed it'))+'&text='+encodeURIComponent(resText()),'_blank','noopener')}});
Q('.md').addEventListener('click',function(e){if(e.target===Q('.md'))Q('.md').classList.add('hide')});
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&!Q('.md').classList.contains('hide'))Q('.md').classList.add('hide')});
setInterval(function(){var el=Q('.res .cd');if(el)el.textContent=cdText()},1000);
fetch(BASE+'ro.json?d='+new Date().toISOString().slice(0,10)).then(function(r){return r.json()}).then(function(d){D=d;today=dayNoOf(d);var h=parseInt((location.hash||'').slice(1),10);load(h>=1&&h<=today?h:today);pfill()}).catch(function(){msg('Couldn’t load today’s game. Try a refresh.')});
window.addEventListener('hashchange',function(){var h=parseInt(location.hash.slice(1),10);if(D&&h>=1&&h<=today&&h!==no)load(h)});
})();
</script>
"""
    return html

HUB_CSS=r"""
#nlmdg .stp{display:grid;grid-template-columns:auto 1fr 1fr;gap:10px;align-items:stretch;margin:0 0 18px}
#nlmdg .stp>div{background:linear-gradient(160deg,#1c1028,#120a19);border:1px solid #3a2550;border-radius:14px;padding:14px 18px}
#nlmdg .stp .big{display:flex;align-items:center;gap:12px}
#nlmdg .stp .big b{font:700 46px/1 Oswald,Impact,sans-serif;color:#fff;font-variant-numeric:tabular-nums}
#nlmdg .stp .big span{font:600 13px/1.3 Inter,sans-serif;color:var(--mu);margin-left:7px}
#nlmdg .stp .big .fl{font-size:34px;line-height:1;filter:grayscale(1);opacity:.5}
#nlmdg .stp .big.on .fl{filter:none;opacity:1}
#nlmdg .stp small{display:block;font:600 11px/1.2 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--pk2);margin-bottom:6px}
#nlmdg .stp .v{font:700 26px/1 Oswald,Impact,sans-serif;color:#fff}
#nlmdg .stp .v em{font:500 14px Inter,sans-serif;font-style:normal;color:var(--mu);margin-left:6px}
#nlmdg .gms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
#nlmdg .gm{display:flex;flex-direction:column;background:#120b19;border:1px solid var(--ln);border-radius:16px;overflow:hidden;color:var(--tx)!important;text-decoration:none!important;transition:border-color .2s,transform .2s,box-shadow .2s}
#nlmdg .gm:hover{border-color:var(--pk);transform:translateY(-2px);box-shadow:0 10px 28px rgba(255,0,157,.18)}
#nlmdg .gm .th{position:relative;aspect-ratio:16/9;background:#1a1222 no-repeat;overflow:hidden}
#nlmdg .gm .th canvas{position:absolute;top:0;left:50%;height:100%;width:auto;aspect-ratio:2/3;transform:translateX(-50%);image-rendering:pixelated}
#nlmdg .gm .th .five{position:absolute;inset:10px;display:flex;gap:6px;align-items:center;justify-content:center}
#nlmdg .gm .th .five span{flex:1;max-width:19%;aspect-ratio:2/3;border-radius:5px;background:#241833 center/cover no-repeat;box-shadow:0 4px 10px rgba(0,0,0,.4)}
#nlmdg .gm .th i{position:absolute;left:8px;top:8px;background:rgba(8,4,12,.82);border-radius:999px;padding:3px 9px;font:700 11px/1.3 Inter,sans-serif;font-style:normal;color:#fff;z-index:1}
#nlmdg .gm .bd{display:flex;flex-direction:column;gap:6px;padding:14px 16px 16px;flex:1}
#nlmdg .gm h3{margin:0;font:700 22px/1.1 Oswald,Impact,sans-serif;text-transform:uppercase;color:#fff}
#nlmdg .gm p{margin:0;color:var(--mu);font-size:14px;line-height:1.4;flex:1}
#nlmdg .gm .ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}
#nlmdg .gm .sts{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;font:700 12px/1 Inter,sans-serif;background:#2a2036;color:var(--mu)}
#nlmdg .gm .sts.w{background:rgba(47,208,122,.15);color:var(--gr)}#nlmdg .gm .sts.x{background:rgba(255,77,109,.15);color:var(--rd)}#nlmdg .gm .sts.p{background:rgba(255,197,49,.15);color:var(--ye)}
#nlmdg .gm .cta{font:700 14px Inter,sans-serif;color:var(--pk)}
#nlmdg .cdl{margin:16px 0 0;text-align:center;color:var(--mu);font-size:14px}
#nlmdg .cdl b{color:#fff;font-variant-numeric:tabular-nums}
@media (max-width:860px){#nlmdg .gms{grid-template-columns:1fr}#nlmdg .gm{flex-direction:row}#nlmdg .gm .th{flex:none;width:42%;aspect-ratio:auto;min-height:132px}#nlmdg .gm .bd{padding:12px 14px}#nlmdg .gm h3{font-size:19px}#nlmdg .gm p{font-size:13px}}
@media (max-width:640px){#nlmdg .stp{grid-template-columns:1fr 1fr}#nlmdg .stp .big{grid-column:1/-1}#nlmdg .gm .th{width:38%}#nlmdg .gm .cta{display:none}}
"""
def hub_block():
    cards=''
    for k,u,n,d in [('dg','/daily-game','Guess the Game','Name the game from one zoomed-in frame of its trailer.'),('pc','/pixel-cover','Pixel Cover','Name the game from its cover art, starting at a handful of pixels.'),('ro','/release-order','Release Order','Put five games in the order they came out. Three tries.')]:
        th='<div class="th"><i>#&hellip;</i></div>' if k=='dg' else ('<div class="th"><i>#&hellip;</i><canvas width="400" height="600"></canvas></div>' if k=='pc' else '<div class="th"><i>#&hellip;</i><div class="five">'+'<span></span>'*5+'</div></div>')
        cards+='<a class="gm" data-g="'+k+'" href="'+u+'">'+th+'<div class="bd"><h3>'+n+'</h3><p>'+d+'</p><div class="ft"><span class="sts">Not played yet</span><span class="cta">Play &rarr;</span></div></div></a>'
    html='<style>'+CSS+HUB_CSS+'</style>\n<div id="nlmdg">\n'+nav('hub')+"""
<header class="hd">
<p class="kick">NeonLightsMedia</p>
<h1>NLM Play</h1>
<p class="lede">Three quick daily games about games. New puzzles every day at midnight UTC, and your streak keeps going as long as you finish at least one.</p>
</header>
<div class="stp"><div class="big"><span class="fl" aria-hidden="true">&#x1F525;</span><div><b class="cur">0</b><span>day streak</span></div></div><div><small>Best streak</small><div class="v bst">0<em>days</em></div></div><div><small>Today</small><div class="v tdy">0<em>of 3 done</em></div></div></div>
<div class="gms">"""+cards+"""</div>
<p class="cdl">New games in <b class="cd">--:--:--</b></p>
<section class="info">
<h2>How NLM Play works</h2>
<p>Every day at midnight UTC there&rsquo;s a new Guess the Game, a new Pixel Cover and a new Release Order. Everyone gets the same puzzles, so you can compare results with friends or on <a href="https://www.reddit.com/r/neonlightsmedia/" target="_blank" rel="noopener">r/neonlightsmedia</a>. Each game takes a minute or two.</p>
<h2>Streaks</h2>
<p>Your streak counts the days in a row you finished at least one of the three games, win or lose. Miss a whole day and it starts over. Each game also keeps its own win streak in its Stats. Everything is saved in your browser, so there&rsquo;s no account to make, but switching phones or clearing your browser data resets it.</p>
<h2>Missed a day?</h2>
<p>Every game has a Past games button with all earlier puzzles. Playing old ones doesn&rsquo;t count toward your streak, but it&rsquo;s a good way to warm up. Into ranking games instead? Try the <a href="/tier-list-maker">tier list maker</a>.</p>
</section>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"CollectionPage","name":"NLM Play: daily video game puzzles","url":"https://www.neonlightsmedia.com/play","description":"Three free daily video game puzzles: Guess the Game, Pixel Cover and Release Order, with a daily streak.","hasPart":[{"@type":"WebApplication","name":"Guess the Game","url":"https://www.neonlightsmedia.com/daily-game","applicationCategory":"GameApplication"},{"@type":"WebApplication","name":"Pixel Cover","url":"https://www.neonlightsmedia.com/pixel-cover","applicationCategory":"GameApplication"},{"@type":"WebApplication","name":"Release Order","url":"https://www.neonlightsmedia.com/release-order","applicationCategory":"GameApplication"}],"publisher":{"@type":"Organization","name":"NeonLightsMedia","url":"https://www.neonlightsmedia.com/"}}</script>
</div>
<script>
(function(){"""+common_js('hub')+r"""
function st(g,v){var el=Q('.gm[data-g="'+g+'"] .sts'),c=Q('.gm[data-g="'+g+'"] .cta');el.className='sts';if(!v){el.textContent='Not played yet';c.innerHTML='Play &rarr;';return}if(v=='p'){el.classList.add('p');el.textContent='In progress';c.innerHTML='Finish it &rarr;';return}if(v[0]=='w'){el.classList.add('w');el.textContent=g=='ro'?'Sorted in '+v.slice(1):'Solved in '+v.slice(1);c.innerHTML='See it &rarr;';return}el.classList.add('x');el.textContent='Missed today';c.innerHTML='See it &rarr;'}
function fill(){var s=pstreak(),dt=new Date().toISOString().slice(0,10),e=pget().d[dt]||{},n=0;['dg','pc','ro'].forEach(function(g){st(g,e[g]);if(e[g]&&e[g]!='p')n++});
Q('.stp .cur').textContent=s.cur;Q('.stp .big').classList.toggle('on',s.cur>0);Q('.stp .bst').firstChild.nodeValue=s.best;Q('.stp .bst em').textContent=s.best==1?'day':'days';Q('.stp .tdy').firstChild.nodeValue=n;pfill()}
fill();window.addEventListener('pageshow',fill);document.addEventListener('visibilitychange',function(){if(!document.hidden)fill()});
setInterval(function(){Q('.cdl .cd').textContent=cdText()},1000);Q('.cdl .cd').textContent=cdText();
var q='?d='+new Date().toISOString().slice(0,10);
fetch(BASE+'puzzles.json'+q).then(function(r){return r.json()}).then(function(d){var n=dayNoOf(d),p=dec(d.p[(n-1)%d.p.length]),th=Q('.gm[data-g="dg"] .th');th.querySelector('i').textContent='#'+n;th.style.backgroundImage='url('+BASE+'i/'+p.i+'.webp)';th.style.backgroundSize=(p.z*100)+'% auto';th.style.backgroundPosition=p.f[0]+'% '+p.f[1]+'%'}).catch(function(){});
fetch(BASE+'covers.json'+q).then(function(r){return r.json()}).then(function(d){var n=dayNoOf(d),p=dec(d.p[(n-1)%d.p.length]),th=Q('.gm[data-g="pc"] .th');th.querySelector('i').textContent='#'+n;var im=new Image();im.crossOrigin='anonymous';im.onload=function(){var c=th.querySelector('canvas'),x=c.getContext('2d'),t=document.createElement('canvas');t.width=8;t.height=12;t.getContext('2d').drawImage(im,0,0,8,12);x.imageSmoothingEnabled=false;x.drawImage(t,0,0,8,12,0,0,c.width,c.height)};im.src=BASE+'c/'+p.i+'.webp'}).catch(function(){});
fetch(BASE+'ro.json'+q).then(function(r){return r.json()}).then(function(d){var n=dayNoOf(d),p=dec(d.p[(n-1)%d.p.length]),th=Q('.gm[data-g="ro"] .th');th.querySelector('i').textContent='#'+n;var sp=th.querySelectorAll('.five span');p.o.forEach(function(ix,k){sp[k].style.backgroundImage='url('+BASE+'c/'+p.g[ix][2]+'.webp)'})}).catch(function(){});
})();
</script>
"""
    return html

if __name__=='__main__':
    for f,s in [('out/block_ro.html',ro_block()),('out/block_hub.html',hub_block())]:
        s=re.sub(r'[^\x00-\x7f]',ESC,s);open(f,'w').write(s);print(f,len(s))
