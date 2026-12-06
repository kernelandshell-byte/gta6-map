/* NLM site search: typo-tolerant instant results on top of Squarespace search. Not related to Raptive. */
(function(){
if(window.__nlmSearch)return;window.__nlmSearch=1;
var IDXV=0,BASE='https://kernelandshell-byte.github.io/gta6-map/search/',IDX=null,LOADING=null,VOC=null;
var STOP={the:1,a:1,an:1,of:1,in:1,on:1,to:1,and:1,for:1,is:1,are:1,how:1,what:1,where:1,when:1,why:1,with:1,your:1,you:1,it:1,its:1,at:1,by:1,from:1,all:1,every:1,do:1,does:1,i:1,my:1,vs:1,or:1};
var RN={i:'1',ii:'2',iii:'3',iv:'4',v:'5',vi:'6',vii:'7',viii:'8',ix:'9',x:'10',xi:'11',xii:'12',xiii:'13',xiv:'14',xv:'15',xvi:'16',one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10'};
var PH=[['grand theft auto','gta'],['call of duty','cod'],['red dead redemption','rdr'],['final fantasy','ff'],['league of legends','lol'],['counter strike','cs'],['the legend of zelda','zelda'],['legend of zelda','zelda'],['baldurs gate','bg'],['breath of the wild','botw'],['tears of the kingdom','totk'],['the last of us','tlou'],['assassins creed','ac'],['world of warcraft','wow'],['playstation','ps'],['nintendo switch','switch'],['animal crossing','animal crossing'],['god of war','gow'],['marvel rivals','marvel rivals']];
function norm(s){s=' '+String(s||'').toLowerCase()+' ';if(s.normalize)s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');s=s.replace(/[\u2018\u2019']/g,'').replace(/&/g,' and ').replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d)([a-z])/g,'$1 $2').replace(/[^a-z0-9]+/g,' ');for(var k=0;k<PH.length;k++)s=s.split(' '+PH[k][0]+' ').join(' '+PH[k][1]+' ');return s.trim().split(' ').map(function(w){return w.length<6&&RN[w]&&w!=='i'?RN[w]:w}).filter(Boolean)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dl(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++)d[i]=[i];for(j=0;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++){var mn=99;for(j=1;j<=n;j++){var c=a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a.charAt(i-1)===b.charAt(j-2)&&a.charAt(i-2)===b.charAt(j-1))d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);if(d[i][j]<mn)mn=d[i][j]}if(mn>max)return max+1}return d[m][n]}
function load(){if(LOADING)return LOADING;LOADING=fetch(BASE+'index.json?v='+Math.floor(Date.now()/864e5)).then(function(r){return r.json()}).then(function(o){VOC={};IDXV=o.v||0;IDX=o.p.map(function(r){var d={t:r[0],u:r[1].charAt(0)==='/'?r[1]:o.up+r[1],d:r[2],c:r[3],g:r[4],x:r[5],i:r[6]?o.ip+r[6]+'?format=100w':''};d.tt=norm(d.t);d.gt=norm(d.c+' '+d.g.join(' '));d.xt=norm(d.x);d.tj=' '+d.tt.join(' ')+' ';d.tc=d.tt.join('');d.tt.concat(d.gt).forEach(function(w){VOC[w]=(VOC[w]||0)+1});return d});VOC.__k=Object.keys(VOC);return IDX}).catch(function(){LOADING=null;return null});return LOADING}
function fix(tok,last){if(VOC[tok]||/^\d+$/.test(tok)||tok.length<4)return tok;if(last){for(var k=0;k<VOC.__k.length;k++)if(VOC.__k[k].indexOf(tok)===0)return tok}var max=tok.length>=7?2:1,best=null,bd=9,bf=0;for(var k=0;k<VOC.__k.length;k++){var w=VOC.__k[k];if(w.length<3||w.charAt(0)!==tok.charAt(0))continue;var d=dl(tok,w,max);if(d<=max&&(d<bd||(d===bd&&VOC[w]>bf))){bd=d;best=w;bf=VOC[w]}}return best||tok}
function run(q,lim,ex){var raw=norm(q);if(!raw.length||!IDX)return{r:[],fix:null};var raw0=raw.join(' ');for(var m=0;m<raw.length-1;m++){if(!VOC[raw[m]+raw[m+1]])continue;if(VOC[raw[m]]&&VOC[raw[m+1]]&&VOC[raw[m]]>2&&VOC[raw[m+1]]>2)continue;raw.splice(m,2,raw[m]+raw[m+1])}var toks=raw.map(function(t,i){return ex?t:fix(t,i===raw.length-1&&!/\s$/.test(q))}),changed=toks.join(' ')!==raw0;
var key=toks.filter(function(t){return !STOP[t]});if(!key.length)key=toks;var lastTok=toks[toks.length-1],pref=!/\s$/.test(q),phrase=' '+toks.join(' ')+' ',comp=toks.join(''),now=Date.now()/1000,res=[];
var full=[],part=[];for(var n=0;n<IDX.length;n++){var d=IDX[n],s=0,hit=0,strong=0,th=0;for(var k=0;k<key.length;k++){var t=key[k],sc=0;if(d.tj.indexOf(' '+t+' ')>=0)sc=10;else if(pref&&t===lastTok&&t.length>=2&&d.tj.indexOf(' '+t)>=0)sc=7;else if((' '+d.gt.join(' ')+' ').indexOf(' '+t+' ')>=0)sc=5;else if((' '+d.xt.join(' ')+' ').indexOf(' '+t+' ')>=0)sc=2;else if(t.length>=4&&d.tc.indexOf(t)>=0)sc=4;if(sc){hit++;s+=sc;if(t.length>=3&&!/^\d+$/.test(t)){strong++;if(sc>=7)th++}}}
if(!hit)continue;if(d.tj.indexOf(phrase)>=0)s+=12;if(d.d)s+=Math.max(0,3-(now-d.d)/(86400*120));else s+=d.c==='Hub'||d.c==='Tools'||d.c==='Daily games'?4:0;if(hit===key.length)full.push([s,d]);else if(th&&hit/key.length>0.5)part.push([s*0.5,d])}
var srt=function(a,b){return b[0]-a[0]||b[1].d-a[1].d};full.sort(srt);part.sort(srt);var res=lim?(full.length>=5?full:full.concat(part.slice(0,20))):(full.length>=3?full:full.concat(part.slice(0,full.length?5:8)));return{r:res.slice(0,lim||12).map(function(x){return x[1]}),fix:changed?toks.join(' '):null}}
var TREND=[['GTA 6','/gta-6'],['GTA 6 map','/gta-6-map'],['ARC Raiders','/arc-raiders'],['Crimson Desert','/crimson-desert'],['Daily games','/play'],['Tier list maker','/tier-list-maker'],['Release calendar','/release-calendar']];
var QUICK={Hub:1,Tools:1,'Daily games':1};
var ICO={search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',fire:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
var CSS=[
'.nlms{position:relative}',
'.nlms input.search-input{background-image:none!important;padding-left:48px!important;padding-right:84px!important;transition:border-color .15s,box-shadow .15s,background-color .15s}',
'.nlms input.search-input::-webkit-search-cancel-button{display:none}',
'.nlms.on input.search-input{background-color:#140a20!important}',
'.nlms .nlms-ic{position:absolute;left:18px;top:24px;width:18px;height:18px;margin-top:-9px;pointer-events:none;stroke:#8f86a0;fill:none;stroke-width:2.2;stroke-linecap:round;transition:stroke .15s}',
'.nlms.on .nlms-ic{stroke:#f40c9b}',
'.nlms .nlms-kbd{position:absolute;right:16px;top:24px;margin-top:-11px;height:22px;min-width:22px;padding:0 6px;box-sizing:border-box;border:1px solid #3a2858;border-radius:6px;font:600 12px/20px Inter,"NLM Inter A","NLM Inter R",sans-serif;color:#8f86a0;text-align:center;pointer-events:none}',
'.nlms .nlms-clr{position:absolute;right:10px;top:24px;margin-top:-16px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:none;align-items:center;justify-content:center;padding:0}',
'.nlms .nlms-clr svg{width:16px;height:16px;stroke:#b9b0c8;fill:none;stroke-width:2.2;stroke-linecap:round}',
'.nlms .nlms-clr:hover{background:#22153a}.nlms .nlms-clr:hover svg{stroke:#fff}',
'.nlms.val .nlms-clr{display:flex}.nlms.val .nlms-kbd,.nlms.on .nlms-kbd{display:none}',
'@media (hover:none),(max-width:767px){.nlms .nlms-kbd{display:none}.nlms input.search-input{padding-right:48px!important}}',
'.nlms-pop{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:9999;background:linear-gradient(180deg,#130a1f,#0d0616);border:1px solid #2e1d45;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.65),0 0 0 1px rgba(244,12,155,.06);padding:8px;max-height:min(72vh,600px);overflow:auto;overscroll-behavior:contain;font:400 14px/1.35 Inter,"NLM Inter A","NLM Inter R",sans-serif;color:#e9e3f3;text-align:left;animation:nlmsIn .14s ease-out}',
'@media (min-width:768px){.nlms-pop{left:50%;right:auto;width:max(100%,600px);max-width:calc(100vw - 48px);transform:translateX(-50%);animation-name:nlmsInC}}',
'@keyframes nlmsInC{from{opacity:0;transform:translate(-50%,-4px)}to{opacity:1;transform:translate(-50%,0)}}',
'@keyframes nlmsIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}',
'.nlms-pop[hidden]{display:none}',
'.nlms-pop .hd{display:flex;align-items:center;justify-content:space-between;padding:8px 10px 6px;font:600 11px/1.2 Inter,"NLM Inter A","NLM Inter R",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8f86a0}',
'.nlms-pop .hd button{border:0;background:none;color:#8f86a0;font:inherit;letter-spacing:.06em;cursor:pointer;padding:0}.nlms-pop .hd button:hover{color:#fff}',
'.nlms-pop .chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 8px 10px}',
'.nlms-pop a.ch{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border:1px solid #2e1d45;border-radius:999px;background:#1a0f29;color:#e9e3f3!important;font-weight:600;font-size:13px;text-decoration:none!important;transition:border-color .15s,background .15s}',
'.nlms-pop a.ch svg{width:14px;height:14px;stroke:#f40c9b;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.nlms-pop a.ch:hover,.nlms-pop a.ch.on{border-color:#f40c9b;background:#24123a}',
'.nlms-pop a.ch .k{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#f40c9b}',
'.nlms-pop a.it{display:flex;gap:12px;align-items:center;padding:8px 10px;border-radius:12px;color:#e9e3f3!important;text-decoration:none!important;position:relative}',
'.nlms-pop a.it:hover,.nlms-pop a.it.on{background:#1e1130}',
'.nlms-pop a.it.on::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:3px;background:#f40c9b}',
'.nlms-pop .th{flex:none;width:76px;height:43px;border-radius:8px;background:#241634 center/cover no-repeat;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}',
'.nlms-pop .tx{min-width:0;flex:1}',
'.nlms-pop .tt{font-weight:600;color:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}',
'.nlms-pop .tt mark{background:none;color:#ff4fb8}',
'.nlms-pop .mt{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:12px;color:#8f86a0}',
'.nlms-pop .cat{padding:2px 7px;border-radius:999px;background:#24123a;color:#ff7ccc;font-weight:600;font-size:11px}',
'.nlms-pop .dm{margin:2px 2px 6px;padding:8px 10px;border-radius:10px;background:#1a0f29;font-size:13px;color:#b9b0c8}.nlms-pop .dm b{color:#fff}',
'.nlms-pop .ft{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:6px;padding:8px 6px 2px;border-top:1px solid #241634}',
'.nlms-pop a.al{white-space:nowrap;display:inline-flex;align-items:center;gap:6px;padding:8px 10px;border-radius:10px;color:#f40c9b!important;font-weight:700;text-decoration:none!important}',
'.nlms-pop a.al svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.nlms-pop a.al:hover,.nlms-pop a.al.on{background:#1e1130}',
'.nlms-pop .keys{font-size:11px;color:#6f6585;white-space:nowrap}.nlms-pop .keys b{display:inline-block;min-width:16px;padding:0 4px;margin:0 2px;border:1px solid #2e1d45;border-radius:4px;color:#8f86a0;font-weight:600;text-align:center}',
'@media (hover:none),(max-width:767px){.nlms-pop .keys{display:none}}',
'.nlms-pop .em{padding:14px 10px 6px;color:#b9b0c8}.nlms-pop .em b{color:#fff}',
'.nlms-pop .sk{display:flex;gap:12px;align-items:center;padding:8px 10px}.nlms-pop .sk i{display:block;border-radius:8px;background:linear-gradient(90deg,#1a0f29 25%,#261638 50%,#1a0f29 75%);background-size:200% 100%;animation:nlmsSk 1.1s linear infinite}',
'@keyframes nlmsSk{from{background-position:200% 0}to{background-position:-200% 0}}',
'@media (prefers-reduced-motion:reduce){.nlms-pop,.nlms-pop .sk i{animation:none}}'
].join('');
function hl(t,toks){var s=esc(t);toks.forEach(function(w){if(w.length<2||STOP[w])return;s=s.replace(new RegExp('(^|[^a-z0-9])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[a-z0-9]*)','ig'),'$1<mark>$2</mark>')});return s}
function when(ts){if(!ts)return'';var diff=(Date.now()/1000-ts)/86400;if(diff<1)return'Today';if(diff<2)return'Yesterday';if(diff<7)return Math.floor(diff)+' days ago';var d=new Date(ts*1000);return d.getUTCDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]+' '+d.getUTCFullYear()}
var RK='nlmsearch:recent';function recent(){try{return JSON.parse(localStorage.getItem(RK))||[]}catch(e){return[]}}function remember(q){q=String(q).trim();if(q.length<2)return;try{var r=recent().filter(function(x){return x.toLowerCase()!==q.toLowerCase()});r.unshift(q);localStorage.setItem(RK,JSON.stringify(r.slice(0,5)))}catch(e){}}
function enhance(old){if(old.dataset.nlms)return;var inp=old.cloneNode(true);inp.dataset.nlms=1;old.parentNode.replaceChild(inp,old);inp.setAttribute('autocomplete','off');inp.setAttribute('autocapitalize','off');inp.setAttribute('spellcheck','false');inp.setAttribute('enterkeyhint','search');inp.setAttribute('role','combobox');inp.setAttribute('aria-expanded','false');inp.setAttribute('aria-autocomplete','list');inp.placeholder='Search guides, news and games';inp.setAttribute('aria-label','Search NeonLightsMedia');
var wrap=inp.closest('.sqs-search-ui-text-input')||inp.parentNode;wrap.classList.add('nlms');var host=inp.closest('.sqs-search-wrapper');if(host){var pv=host.querySelector('.sqs-search-preview-ui');if(pv)pv.style.display='none';var sp=host.querySelector('.spinner-wrapper');if(sp)sp.style.display='none'}
var ic=document.createElement('span');ic.innerHTML=ICO.search;ic=ic.firstChild;ic.setAttribute('class','nlms-ic');wrap.appendChild(ic);
var kb=document.createElement('span');kb.className='nlms-kbd';kb.textContent='/';wrap.appendChild(kb);
var clr=document.createElement('button');clr.type='button';clr.className='nlms-clr';clr.setAttribute('aria-label','Clear search');clr.innerHTML=ICO.x;wrap.appendChild(clr);
var pop=document.createElement('div');pop.className='nlms-pop';pop.hidden=true;pop.setAttribute('role','listbox');pop.id='nlms-'+Math.random().toString(36).slice(2,8);inp.setAttribute('aria-controls',pop.id);wrap.appendChild(pop);
var sel=-1,tm=null,sq=0,extra=[];
var lift=[inp.closest('.fe-block'),inp.closest('.sqs-block'),inp.closest('section')].filter(Boolean);function up(on){lift.forEach(function(e){e.style.zIndex=on?'60':'';if(on&&getComputedStyle(e).position==='static')e.style.position='relative'})}
function links(){return pop.querySelectorAll('a')}
function mark(i){var L=links();for(var k=0;k<L.length;k++)L[k].classList.toggle('on',k===i);sel=i;if(L[i])L[i].scrollIntoView({block:'nearest'})}
function open(h){pop.innerHTML=h;pop.hidden=false;up(true);wrap.classList.add('on');inp.setAttribute('aria-expanded','true');sel=-1}
function close(){pop.hidden=true;inp.setAttribute('aria-expanded','false');sel=-1;up(false);if(document.activeElement!==inp)wrap.classList.remove('on')}
function allUrl(q){return'/find?q='+encodeURIComponent(q)}
function chip(label,href,icon,k){return'<a class="ch" href="'+esc(href)+'">'+(icon?ICO[icon]:'')+esc(label)+(k?' <span class="k">'+esc(k)+'</span>':'')+'</a>'}
function idle(){var r=recent(),h='';if(r.length){h+='<div class="hd">Recent<button type="button" data-clear="1">Clear</button></div><div class="chips">'+r.map(function(q){return'<a class="ch" href="'+allUrl(q)+'" data-q="'+esc(q)+'">'+ICO.clock+esc(q)+'</a>'}).join('')+'</div>'}
h+='<div class="hd">Popular right now</div><div class="chips">'+TREND.map(function(t){return chip(t[0],t[1],'fire')}).join('')+'</div>';open(h)}
function skeleton(){var h='';for(var i=0;i<3;i++)h+='<div class="sk"><i style="width:76px;height:43px"></i><span style="flex:1"><i style="height:12px;width:'+(70+i*8)+'%;margin-bottom:8px"></i><i style="height:10px;width:30%"></i></span></div>';return h}
function render(){var q=inp.value;wrap.classList.toggle('val',!!q);if(!q.trim()){idle();return}if(!IDX){open(skeleton());return}var o=run(q),seen={},quick=[],posts=[];o.r.forEach(function(d){if(seen[d.u])return;seen[d.u]=1;(QUICK[d.c]?quick:posts).push(d)});extra.forEach(function(d){if(!seen[d.u]&&(!IDXV||d.d>IDXV)){seen[d.u]=1;posts.push(d)}});posts=posts.slice(0,7);var toks=norm(o.fix||q),h='';
if(o.fix)h+='<div class="dm">Showing results for <b>'+esc(o.fix)+'</b></div>';
if(quick.length)h+='<div class="hd">Jump to</div><div class="chips">'+quick.slice(0,4).map(function(d){return chip(d.t.replace(/:.*$/,''),d.u,'arrow',d.c==='Daily games'?'Play':d.c)}).join('')+'</div>';
if(posts.length){h+='<div class="hd">Articles</div>';posts.forEach(function(d){h+='<a class="it" role="option" href="'+esc(d.u)+'"><span class="th"'+(d.i?' style="background-image:url('+esc(d.i)+')"':'')+'></span><span class="tx"><span class="tt">'+hl(d.t,toks)+'</span><span class="mt">'+(d.c?'<span class="cat">'+esc(d.c)+'</span>':'')+'<span>'+esc(when(d.d))+'</span></span></span></a>'})}
if(!posts.length&&!quick.length)h+='<div class="em">Nothing on <b>'+esc(q)+'</b> yet. Maybe one of these?</div><div class="chips">'+TREND.slice(0,5).map(function(t){return chip(t[0],t[1],'fire')}).join('')+'</div>';
h+='<div class="ft"><a class="al" href="'+allUrl(o.fix||q)+'">All results for \u201c'+esc(o.fix||q)+'\u201d'+ICO.arrow+'</a><span class="keys"><b>\u2191</b><b>\u2193</b> move <b>\u21b5</b> open <b>esc</b> close</span></div>';open(h)}
function live(q){var id=++sq,ch=inp.closest('[data-collection]'),col=ch?ch.getAttribute('data-collection'):'',o=IDX?run(q):{fix:null};fetch('/api/search/GeneralSearch?q='+encodeURIComponent(o.fix||q)+'&p=0&size=8'+(col?'&f_collectionId='+col:'')).then(function(r){return r.json()}).then(function(j){if(id!==sq)return;extra=(j.items||[]).map(function(it){return{t:it.title,u:it.itemUrl||it.fullUrl||'',d:Math.floor((it.publishOn||0)/1000),c:(it.categories||[''])[0],g:[],x:'',i:it.imageUrl?it.imageUrl+(it.imageUrl.indexOf('?')<0?'?format=100w':''):''}}).filter(function(d){return d.u});if(inp.value===q&&!pop.hidden)render()}).catch(function(){})}
inp.addEventListener('focus',function(){wrap.classList.add('on');render();load().then(function(){if(document.activeElement===inp)render()});if(innerWidth<768){var r=inp.getBoundingClientRect();if(r.top>innerHeight*0.35)window.scrollBy({top:r.top-90,behavior:'smooth'})}});
inp.addEventListener('blur',function(){setTimeout(function(){if(document.activeElement!==inp&&!pop.contains(document.activeElement)){wrap.classList.remove('on');if(!inp.value)close()}},150)});
inp.addEventListener('input',function(){var q=inp.value;extra=[];sq++;load().then(render);render();clearTimeout(tm);if(q.trim().length>=2)tm=setTimeout(function(){live(q)},300)});
function onKey(e){var L=links();if(e.key==='ArrowDown'){e.preventDefault();if(pop.hidden)render();mark(Math.min(L.length-1,sel+1))}else if(e.key==='ArrowUp'){e.preventDefault();mark(Math.max(-1,sel-1))}else if(e.key==='Escape'){if(inp.value&&pop.hidden){inp.value='';wrap.classList.remove('val')}close();inp.blur()}else if(e.key==='Enter'){e.preventDefault();var q=inp.value.trim();if(sel>=0&&L[sel]){if(q)remember(q);location.href=L[sel].href;return}if(!q)return;var o=IDX?run(q):{fix:null};remember(o.fix||q);location.href=allUrl(o.fix||q)}}
['keydown','keyup','keypress','search'].forEach(function(t){window.addEventListener(t,function(e){if(e.target!==inp)return;if(t==='search'||/^(ArrowDown|ArrowUp|Escape|Enter)$/.test(e.key)){e.stopImmediatePropagation();if(t==='keydown')onKey(e);else e.preventDefault()}},true)});
clr.addEventListener('click',function(){inp.value='';wrap.classList.remove('val');inp.focus();render()});
pop.addEventListener('mousedown',function(e){if(e.target.closest('button'))e.preventDefault()});
pop.addEventListener('click',function(e){var b=e.target.closest('[data-clear]');if(b){try{localStorage.removeItem(RK)}catch(x){}render();inp.focus();return}var a=e.target.closest('a');if(a){var q=a.getAttribute('data-q')||inp.value;remember(q)}});
document.addEventListener('click',function(e){if(!wrap.contains(e.target))close()});
var form=inp.closest('form');if(form)form.addEventListener('submit',function(e){e.preventDefault()})}
var KEYB=0;function init(){if(!document.getElementById('nlms-css')){var st=document.createElement('style');st.id='nlms-css';st.textContent=CSS;document.head.appendChild(st)}var L=document.querySelectorAll('.sqs-search-wrapper input.search-input, input.nlm-search');for(var i=0;i<L.length;i++)enhance(L[i]);
if(!KEYB){KEYB=1;document.addEventListener('keydown',function(e){if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;var i=document.querySelector('input[data-nlms]');if(!i||!i.offsetParent)return;var r=i.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)i.scrollIntoView({block:'center'});e.preventDefault();i.focus()})}}
window.NLMS={load:load,run:run,norm:norm,esc:esc,hl:hl,when:when,remember:remember,recent:recent,ver:function(){return IDXV},TREND:TREND};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,1500);
})();
