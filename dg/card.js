(function(){
var B='https://kernelandshell-byte.github.io/gta6-map/dg/',U='/daily-game';
var els=document.querySelectorAll('.nlmdg-card:not([data-on])');if(!els.length)return;
if(!document.getElementById('nlmdg-card-css')){var st=document.createElement('style');st.id='nlmdg-card-css';st.textContent=
'.nlmdg-card{min-height:132px}'+
'.nlmdg-card a.nlmdg-c{display:flex;align-items:center;gap:18px;height:132px;box-sizing:border-box;padding:0 18px 0 0;background:linear-gradient(120deg,#1c1028,#120a19);border:1px solid #3a2550;border-radius:14px;overflow:hidden;text-decoration:none!important;color:#f3eef8!important;transition:border-color .2s,box-shadow .2s}'+
'.nlmdg-card a.nlmdg-c:hover{border-color:#FF009D;box-shadow:0 8px 28px rgba(255,0,157,.18)}'+
'.nlmdg-card .im{flex:none;position:relative;width:233px;height:130px;background:#120a1a no-repeat;overflow:hidden}'+
'.nlmdg-card .im i{position:absolute;left:8px;top:8px;background:rgba(8,4,12,.8);border-radius:999px;padding:2px 8px;font:700 11px/1.4 Inter,sans-serif;font-style:normal;color:#fff}'+
'.nlmdg-card .tx{display:flex;flex-direction:column;gap:3px;min-width:0;font-family:Inter,sans-serif}'+
'.nlmdg-card .k{font:600 11px/1.2 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f40c9b}'+
'.nlmdg-card b{font:700 22px/1.1 Oswald,Impact,sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.01em}'+
'.nlmdg-card .s{font-size:14px;line-height:1.35;color:#a99bb8}'+
'.nlmdg-card .go{margin-top:4px;font-size:14px;font-weight:700;color:#FF009D}'+
'@media (max-width:560px){.nlmdg-card a.nlmdg-c{gap:12px;padding-right:12px}.nlmdg-card .im{width:150px}.nlmdg-card b{font-size:18px}.nlmdg-card .s{display:none}}';
document.head.appendChild(st)}
function dec(s){var b=atob(s),k='nlm-dg',o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^k.charCodeAt(i%k.length));return JSON.parse(decodeURIComponent(escape(o)))}
fetch(B+'puzzles.json?d='+new Date().toISOString().slice(0,10)).then(function(r){return r.json()}).then(function(D){
var s=D.s.split('-'),no=Math.max(1,Math.floor((Date.now()-Date.UTC(+s[0],+s[1]-1,+s[2]))/864e5)+1),P=dec(D.p[(no-1)%D.p.length]),done=false,won=0;
try{var r=(JSON.parse(localStorage.getItem('nlmdg:v1'))||{r:{}}).r[no];if(r){var w=r.g.indexOf(P.a);done=w>=0||r.g.length>=6;won=w>=0?w+1:0}}catch(e){}
var stk=0;try{var o=JSON.parse(localStorage.getItem('nlmplay:v1'))||{d:{}},dd=function(e){if(!e)return false;for(var g in e)if(e[g]&&e[g]!='p')return true;return false},nw=new Date(),t=Date.UTC(nw.getUTCFullYear(),nw.getUTCMonth(),nw.getUTCDate()),k=function(x){return new Date(x).toISOString().slice(0,10)};if(!dd(o.d[k(t)]))t-=864e5;while(dd(o.d[k(t)])){stk++;t-=864e5}}catch(e){}
Array.prototype.forEach.call(els,function(el){el.setAttribute('data-on','1');
el.innerHTML='<a class="nlmdg-c" href="'+(done?'/play':U)+'"><span class="im" role="img" aria-label="Zoomed-in mystery frame" style="background-image:url('+B+'i/'+P.i+'.webp);background-size:'+(P.z*100)+'% auto;background-position:'+P.f[0]+'% '+P.f[1]+'%"><i>#'+no+'</i></span><span class="tx"><span class="k">NLM Daily Game</span><b>'+(done?(won?'You got it in '+won:'Today\u2019s got you'):'Can you name this game?')+'</b><span class="s">'+(stk?'\ud83d\udd25 '+stk+'-day NLM Play streak. '+(done?'Pixel Cover and Release Order are up too.':'Keep it going.'):(done?'Pixel Cover and Release Order are up too.':'One zoomed-in frame from a trailer. Six guesses.'))+'</span><span class="go">'+(done?'More daily games \u2192':'Play today\u2019s game \u2192')+'</span></span></a>'})
}).catch(function(){})})();
