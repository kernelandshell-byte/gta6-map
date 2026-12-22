(function(){
var B='https://kernelandshell-byte.github.io/gta6-map/dg/';
var els=document.querySelectorAll('.nlmdg-card:not([data-on])');if(!els.length)return;
Array.prototype.forEach.call(els,function(el){el.setAttribute('data-on','1')});
if(!document.getElementById('nlmdg-card-css')){var st=document.createElement('style');st.id='nlmdg-card-css';st.textContent=
'.nlmdg-card{min-height:132px}'+
'.nlmdg-card a.nlmdg-c{display:flex;align-items:center;gap:18px;height:132px;box-sizing:border-box;padding:0 18px 0 0;background:linear-gradient(120deg,#1c1028,#120a19);border:1px solid #3a2550;border-radius:14px;overflow:hidden;text-decoration:none!important;color:#f3eef8!important;transition:border-color .2s,box-shadow .2s}'+
'.nlmdg-card a.nlmdg-c:hover{border-color:#f40c9b;box-shadow:0 8px 28px rgba(244,12,155,.18)}'+
'.nlmdg-card .im{flex:none;position:relative;width:233px;height:130px;background:#120a1a no-repeat;overflow:hidden}'+
'.nlmdg-card .im i{position:absolute;left:8px;top:8px;z-index:2;background:rgba(8,4,12,.8);border-radius:999px;padding:2px 8px;font:700 11px/1.4 Inter,"NLM Inter A","NLM Inter R",sans-serif;font-style:normal;color:#fff}'+
'.nlmdg-card .im canvas{position:absolute;left:50%;top:0;height:130px;width:87px;margin-left:-43px;image-rendering:pixelated}'+
'.nlmdg-card .five{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:5px;padding:0 8px}'+
'.nlmdg-card .five span{flex:0 1 40px;aspect-ratio:2/3;border-radius:4px;background:#241634 center/cover no-repeat;box-shadow:0 3px 10px rgba(0,0,0,.5)}'+
'.nlmdg-card .tx{display:flex;flex-direction:column;gap:3px;min-width:0;font-family:Inter,"NLM Inter A","NLM Inter R",sans-serif}'+
'.nlmdg-card .k{font:600 11px/1.2 Inter,"NLM Inter A","NLM Inter R",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f40c9b}'+
'.nlmdg-card b{font:700 22px/1.1 Oswald,"NLM Oswald A","NLM Oswald R",Impact,sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.01em}'+
'.nlmdg-card .s{font-size:14px;line-height:1.35;color:#a99bb8}'+
'.nlmdg-card .go{margin-top:4px;font-size:14px;font-weight:700;color:#f40c9b}'+
'@media (max-width:560px){.nlmdg-card a.nlmdg-c{gap:12px;padding-right:12px}.nlmdg-card .im{width:150px}.nlmdg-card .five{gap:3px;padding:0 5px}.nlmdg-card b{font-size:18px}.nlmdg-card .s{display:none}}';
document.head.appendChild(st)}
function dec(s){var b=atob(s),k='nlm-dg',o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^k.charCodeAt(i%k.length));return JSON.parse(decodeURIComponent(escape(o)))}
var G={
dg:{f:'puzzles.json',u:'/daily-game',k:'NLM Guess the Game',b:'Can you name this game?',s:'We zoomed in way too far. Six tries.',go:'Play Guess the Game \u2192',n:'Guess the Game'},
pc:{f:'covers.json',u:'/pixel-cover',k:'NLM Pixel Cover',b:'Name this pixelated cover',s:'Box art, but crunchy. Six tries.',go:'Play Pixel Cover \u2192',n:'Pixel Cover'},
ro:{f:'ro.json',u:'/release-order',k:'NLM Release Order',b:'Which one came out first?',s:'Put five games in release order. Three tries.',go:'Play Release Order \u2192',n:'Release Order'}};
G.wl={f:'wil.json',u:'/where-in-leonida',k:'NLM Where in Leonida',b:'Where in Leonida is this?',s:'Five spots from the GTA 6 map. Drop your pin.',go:'Play Where in Leonida \u2192',n:'Where in Leonida'};
var today=new Date().toISOString().slice(0,10),day={},stk=0;
try{var o=JSON.parse(localStorage.getItem('nlmplay:v1'))||{d:{}};day=o.d[today]||{};var dd=function(e){if(!e)return false;for(var g in e)if(e[g]&&e[g]!='p')return true;return false},nw=new Date(),t=Date.UTC(nw.getUTCFullYear(),nw.getUTCMonth(),nw.getUTCDate()),kk=function(x){return new Date(x).toISOString().slice(0,10)};if(!dd(o.d[kk(t)]))t-=864e5;while(dd(o.d[kk(t)])){stk++;t-=864e5}}catch(e){}
var ids=['dg','pc','ro','wl'],open=ids.filter(function(g){return !day[g]||day[g]=='p'}),all=!open.length,pool=all?ids:open,g=pool[Math.floor(Math.random()*pool.length)];
// GTA 6 posts always get the GTA 6 map game until it's done for the day
if(!all&&open.indexOf('wl')>=0&&/^\/blog\/.*gta-(6|vi)\b/.test(location.pathname))g='wl';
var C=G[g];
var nd=4-open.length,s=all?'\ud83d\udd25 '+stk+'-day streak. New puzzles at midnight UTC.':(stk?'\ud83d\udd25 '+stk+'-day NLM Play streak. '+(nd?nd+' of 4 done today.':'Play one to keep it alive.'):C.s);
var b=all?'All four done today':(day[g]=='p'?'You started this one':C.b),go=all?'See today\u2019s results \u2192':(day[g]=='p'?'Finish '+C.n+' \u2192':C.go),href=all?'/play':C.u,k=all?'NLM Play':C.k;
function nlmStart(){fetch(B+C.f+'?d='+today).then(function(r){return r.json()}).then(function(D){
var sp=D.s.split('-'),no=Math.max(1,Math.floor((Date.now()-Date.UTC(+sp[0],+sp[1]-1,+sp[2]))/864e5)+1),P=dec(D.p[(no-1)%D.p.length]),im='';
if(g=='dg')im='<span class="im" role="img" aria-label="Zoomed-in mystery frame" style="background-image:url('+B+'i/'+P.i+'.webp);background-size:'+(P.z*100)+'% auto;background-position:'+P.f[0]+'% '+P.f[1]+'%"><i>#'+no+'</i></span>';
else if(g=='wl')im='<span class="im" role="img" aria-label="A piece of the GTA 6 map" style="background-image:url('+B+'../tiles/5/'+Math.floor(P[0][0]/16)+'/'+Math.floor(P[0][1]/16)+'.webp);background-size:cover;background-position:center"><i>#'+no+'</i></span>';
else if(g=='pc')im='<span class="im" role="img" aria-label="Pixelated mystery cover"><canvas width="8" height="12"></canvas><i>#'+no+'</i></span>';
else{im='<span class="im" role="img" aria-label="Five game covers to sort"><span class="five">';P.o.forEach(function(ix){im+='<span style="background-image:url('+B+'c/'+P.g[ix][2]+'.webp)"></span>'});im+='</span><i>#'+no+'</i></span>'}
Array.prototype.forEach.call(els,function(el){
el.innerHTML='<a class="nlmdg-c" href="'+href+'">'+im+'<span class="tx"><span class="k">'+k+'</span><b>'+b+'</b><span class="s">'+s+'</span><span class="go">'+go+'</span></span></a>';
if(g=='pc'){var cv=el.querySelector('canvas'),x=cv.getContext('2d'),m=new Image();m.onload=function(){x.imageSmoothingEnabled=false;x.drawImage(m,0,0,8,12)};m.src=B+'c/'+P.i+'.webp'}})
}).catch(function(){})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){io.disconnect();nlmStart();return}},{rootMargin:'800px 0px'});Array.prototype.forEach.call(els,function(el){io.observe(el)})}else nlmStart()})();
