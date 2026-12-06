/* NLM search results page (/find). Uses the engine from nlm-search.js. Not related to Raptive. */
(function(){
var root=document.getElementById('nlmf');if(!root||root.dataset.on)return;root.dataset.on=1;
var S=window.NLMS;if(!S){setTimeout(arguments.callee,60);root.dataset.on='';return}
var PER=15,MAX=80,QUICK={Hub:1,Tools:1,'Daily games':1},PL={Guide:'Guides',Review:'Reviews',News:'News',Opinion:'Opinion','Rumor Mill':'Rumor Mill','Deep Dive':'Deep Dives'};
var ICO={s:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',a:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',c:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',f:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'};
var inp=root.querySelector('input'),box=root.querySelector('.f-sb'),out=root.querySelector('.f-out'),clr=root.querySelector('.f-clr');
var esc=S.esc,ex=0,cat='',shown=PER,extra=[],sq=0,tmr=0,last='';
function qp(){try{return new URLSearchParams(location.search).get('q')||''}catch(e){return''}}
function trim(x){x=String(x).trim();return /[.!?)]$/.test(x)?x:x.replace(/[\s,;:\-]+$/,'')+'\u2026'}function big(u){return u?u.replace('format=100w','format=500w'):''}
function card(d,toks){var c=d.c&&!QUICK[d.c]?'<span class="cat">'+esc(d.c)+'</span>':'';return'<a class="r" href="'+esc(d.u)+'" data-q="1"><span class="th"'+(d.i?' style="background-image:url(\''+esc(big(d.i))+'\')"':'')+'></span><span class="tx"><span class="tt">'+S.hl(d.t,toks)+'</span>'+(d.x?'<span class="ex">'+esc(trim(d.x))+'</span>':'')+'<span class="mt">'+c+(d.d?'<span>'+S.when(d.d)+'</span>':'')+'</span></span></a>'}
function chip(l,h,ic,k,dq){return'<a class="ch" href="'+esc(h)+'"'+(dq?' data-rq="'+esc(dq)+'"':'')+'>'+(ic?ICO[ic]:'')+esc(l)+(k?' <span class="k">'+esc(k)+'</span>':'')+'</a>'}
function idle(){var r=S.recent(),h='';if(r.length)h+='<div class="hd">Your recent searches</div><div class="chips">'+r.map(function(q){return chip(q,'/find?q='+encodeURIComponent(q),'c','',q)}).join('')+'</div>';h+='<div class="hd">People are looking at</div><div class="chips">'+S.TREND.map(function(t){return chip(t[0],t[1],'f')}).join('')+'</div>';out.innerHTML=h}
function skel(){var h='';for(var i=0;i<5;i++)h+='<div class="r sk"><i class="th"></i><span class="tx"><i style="width:70%"></i><i style="width:92%"></i><i style="width:30%"></i></span></div>';out.innerHTML='<div class="skw" aria-hidden="true">'+h+'</div>'}
function render(){var q=inp.value.trim();box.classList.toggle('val',!!q);if(!q){idle();return}var o=S.run(q,MAX,ex),seen={},quick=[],posts=[];
o.r.forEach(function(d){if(seen[d.u])return;seen[d.u]=1;(QUICK[d.c]?quick:posts).push(d)});
var v=S.ver();extra.forEach(function(d){if(!seen[d.u]&&(!v||d.d>v)){seen[d.u]=1;posts.unshift(d)}});
var toks=S.norm(o.fix||q),cats={},order=[];posts.forEach(function(d){if(!d.c)return;if(!cats[d.c]){cats[d.c]=0;order.push(d.c)}cats[d.c]++});
if(cat&&!cats[cat])cat='';var list=cat?posts.filter(function(d){return d.c===cat}):posts,h='';
if(o.fix)h+='<div class="dm">Showing results for <b>'+esc(o.fix)+'</b>. <a href="#" data-exact="1">Search for &ldquo;'+esc(q)+'&rdquo; instead</a></div>';
if(quick.length)h+='<div class="hd">Jump to</div><div class="chips">'+quick.slice(0,4).map(function(d){return chip(d.t,d.u,'a',d.c==='Daily games'?'Play':d.c)}).join('')+'</div>';
if(!posts.length){h+='<div class="em"><b>Nothing on &ldquo;'+esc(q)+'&rdquo; yet.</b> Try a game name on its own, or one of these.</div><div class="chips">'+S.TREND.map(function(t){return chip(t[0],t[1],'f')}).join('')+'</div>';out.innerHTML=h;return}
h+='<div class="bar"><span class="cnt">'+posts.length+(posts.length>=MAX?'+':'')+' article'+(posts.length===1?'':'s')+'</span>';
if(order.length>1)h+='<span class="fl" role="tablist"><button type="button" data-c=""'+(cat?'':' class="on"')+'>All</button>'+order.map(function(c){return'<button type="button" data-c="'+esc(c)+'"'+(cat===c?' class="on"':'')+'>'+esc(PL[c]||c)+' <span>'+cats[c]+'</span></button>'}).join('')+'</span>';
h+='</div><div class="rs">'+list.slice(0,shown).map(function(d){return card(d,toks)}).join('')+'</div>';
if(list.length>shown)h+='<button type="button" class="more">Show more</button>';
out.innerHTML=h}
function go(push){var q=inp.value.trim();if(q===last&&!push)return;last=q;shown=PER;cat='';
try{var u=q?'/find?q='+encodeURIComponent(q):'/find';history.replaceState(null,'',u)}catch(e){}
document.title=(q?q+' - ':'')+'Search - NeonLightsMedia';render();if(q)live(q)}
function live(q){var id=++sq,o=S.run(q,MAX,ex);fetch('/api/search/GeneralSearch?q='+encodeURIComponent(o.fix||q)+'&p=0&size=12').then(function(r){return r.json()}).then(function(j){if(id!==sq)return;extra=(j.items||[]).map(function(it){return{t:it.title,u:it.itemUrl||it.fullUrl||'',d:Math.floor((it.publishOn||0)/1000),c:(it.categories||[''])[0],g:[],x:'',i:it.imageUrl?it.imageUrl+(it.imageUrl.indexOf('?')<0?'?format=100w':''):''}}).filter(function(d){return d.u&&d.d});if(inp.value.trim()===q)render()}).catch(function(){})}
inp.addEventListener('input',function(){extra=[];ex=0;clearTimeout(tmr);tmr=setTimeout(go,110)});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();clearTimeout(tmr);go(1);if(inp.value.trim())S.remember(inp.value.trim());if(matchMedia('(max-width:640px)').matches)inp.blur()}else if(e.key==='Escape'){inp.value='';ex=0;go(1)}});
clr.addEventListener('click',function(){inp.value='';ex=0;go(1);inp.focus()});
out.addEventListener('click',function(e){var t=e.target.closest('button[data-c]');if(t){cat=t.getAttribute('data-c');shown=PER;render();return}
if(e.target.closest('.more')){shown+=PER;render();return}
var x=e.target.closest('[data-exact]');if(x){e.preventDefault();ex=1;last='';go(1);return}
var rq=e.target.closest('[data-rq]');if(rq){e.preventDefault();ex=0;inp.value=rq.getAttribute('data-rq');go(1);return}
if(e.target.closest('a[data-q]')&&inp.value.trim())S.remember(inp.value.trim())});
var form=root.querySelector('form');if(form)form.addEventListener('submit',function(e){e.preventDefault()});
document.addEventListener('keydown',function(e){if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;e.preventDefault();inp.focus()});
var q0=qp();inp.value=q0;box.classList.toggle('val',!!q0);last=q0;
if(q0){document.title=q0+' - Search - NeonLightsMedia';skel()}else idle();
S.load().then(function(){if(q0){render();live(q0)}else idle()});
if(!q0&&matchMedia('(min-width:900px)').matches)inp.focus({preventScroll:true});
})();
