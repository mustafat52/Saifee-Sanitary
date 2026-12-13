(()=>{
const WA='919985626269',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const F={'Chrome':'#7d8696','Brushed Gold':'#B8924A','Matte Black':'#1d1d22','Gloss White':'#c4bcaa','Royal Navy':'#0B1F4B'};
const S=d=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CATS=[
{k:'sanitaryware',n:'Sanitaryware',base:18000,mat:'Vitreous ceramic',w:'10 years',ic:S('<rect x="30" y="12" width="24" height="26" rx="3"/><path d="M24 44h52c0 20-11 32-26 32S24 64 24 44z"/><path d="M40 76v10h20V76M34 38h40"/>'),items:['Aurelia Wall-Hung WC','Regent One-Piece WC','Monaco Rimless WC','Vienna Back-to-Wall WC','Palazzo Smart Bidet WC','Siena Floor-Mount WC','Lumen Wall Urinal','Capri Water Closet','Grande Elongated WC','Oslo Compact WC','Verona Bidet Set','Milan Junior WC']},
{k:'bath-fittings',n:'Bath Fittings',base:6500,mat:'Solid brass',w:'7 years',ic:S('<path d="M28 84V44c0-14 8-22 22-22h18"/><path d="M68 22v16"/><rect x="20" y="76" width="16" height="10" rx="2"/><path d="M68 46c-4 6-4 10 0 10s4-4 0-10z"/>'),items:['Aqua Single-Lever Mixer','Opera Wall Mixer','Cascade Diverter','Orion Bib Cock','Velvet Pillar Cock','Zenith Concealed Stop Cock','Halo Angle Valve','Prism Bath Spout','Nova Basin Mixer','Arc Tall Mixer','Dune Wall Spout','Ridge Flush Cock']},
{k:'showers',n:'Showers',base:9000,mat:'Brass & SS304',w:'5 years',ic:S('<path d="M26 88V34c0-12 8-18 18-18h16"/><path d="M48 32a22 14 0 0 1 44 0z"/><path d="M58 44v5M70 48v5M82 44v5M64 58v5M76 60v5"/>'),items:['Rainfall Overhead 300','Mist Hand Shower Set','Eclipse Shower Panel','Monsoon Slim Rain 250','Nimbus Shower Column','Aero Multi-Flow Head','Tide Thermostatic Set','Pearl Health Faucet','Cirrus Rain Arm Set','Storm Body Jet Panel','Breeze Ceiling Rain','Glacier Hand Shower']},
{k:'basins',n:'Basins',base:12000,mat:'Premium ceramic',w:'10 years',ic:S('<path d="M10 54h80c0 18-16 28-40 28S10 72 10 54z"/><path d="M50 54V32c0-7 5-10 12-10h6"/><path d="M42 82v6h16v-6"/>'),items:['Lotus Counter-Top Basin','Oval Luxe Vessel','Marble Pedestal Basin','Orbit Wall-Hung Basin','Terra Semi-Recessed','Cube Console Basin','Shell Art Basin','Mono Under-Counter','Pearl Round Vessel','Alba Wash Trough','Crown Pedestal Set','Slate Rectangle Vessel']},
{k:'accessories',n:'Accessories',base:3500,mat:'SS304 & glass',w:'3 years',ic:S('<ellipse cx="50" cy="42" rx="26" ry="32"/><ellipse cx="50" cy="42" rx="21" ry="27"/><path d="M50 74v10M34 88h32"/>'),items:['Halo LED Mirror','Regal Towel Rail','Aura Soap Dispenser','Linea Robe Hook','Crest Paper Holder','Luna Round Mirror','Tier Corner Shelf','Gleam Tumbler Holder','Zen Towel Ring','Vista Shaving Mirror','Pure Dual Shelf','Onyx Bath Set']}];
const D=['Crafted with a flawless, easy-clean finish and timeless proportions.','Precision-engineered for quiet, long-lasting everyday performance.','A refined statement piece designed to elevate the entire bathroom.','Understated lines and a premium feel, built to be trusted for years.'];
const FK=Object.keys(F),PR=[];
CATS.forEach((c,ci)=>c.items.forEach((n,i)=>PR.push({id:ci+'-'+i,cat:c.k,catN:c.n,name:n,ic:c.ic,sku:`SF-${c.k.slice(0,2).toUpperCase()}-${101+i}`,price:Math.round(c.base*(.7+i*.11)/100)*100,fin:[0,1,2,3,4].map(x=>FK[(x+i+ci)%5]).slice(0,2+i%3),tag:i%6==0?'Bestseller':i%6==3?'New':'',d:D[(i+ci)%4],sp:[['Material',c.mat],['Size',`${40+i*3} × ${30+i*2} cm`],['Warranty',c.w],['SKU',`SF-${c.k.slice(0,2).toUpperCase()}-${101+i}`]]})));
const inr=n=>'₹ '+n.toLocaleString('en-IN');
let cat='all',list=[];try{list=JSON.parse(localStorage.getItem('sf')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('sf',JSON.stringify(list))}catch(e){}};
// tiles + tabs
$('#tiles').innerHTML=CATS.map((c,i)=>`<div class="tile rv" data-c="${c.k}" style="transition-delay:${i*90}ms">${c.ic}<h3>${c.n}</h3><span>${c.items.length} PIECES</span></div>`).join('');
$('#tabs').innerHTML=[['all','All']].concat(CATS.map(c=>[c.k,c.n])).map(([k,n])=>`<button data-c="${k}" class="${k=='all'?'on':''}">${n}</button>`).join('');
const setCat=k=>{cat=k;$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.c==k));draw()};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)setCat(b.dataset.c)};
$('#tiles').onclick=e=>{const t=e.target.closest('.tile');if(t){location.hash='#/catalog/'+t.dataset.c}};
function draw(){const q=$('#q').value.trim().toLowerCase(),s=$('#sort').value;
let r=PR.filter(p=>(cat=='all'||p.cat==cat)&&(!q||(p.name+p.catN+p.sku).toLowerCase().includes(q))&&FLT(p));
if(s)r.sort((a,b)=>s=='lo'?a.price-b.price:b.price-a.price);
$('#count').textContent=r.length+' pieces';
$('#grid').innerHTML=r.map((p,i)=>`<article class="card" data-id="${p.id}" style="animation-delay:${Math.min(i,12)*40}ms"><div class="art" style="color:${F[p.fin[0]]}">${p.ic}</div>${p.tag?`<span class="tag">${p.tag}</span>`:''}<button class="heart ${list.includes(p.id)?'on':''}" data-h="${p.id}" aria-label="Save">♥</button><div class="in"><small>${p.catN}</small><h4>${p.name}</h4><p>${inr(p.price)}</p></div></article>`).join('')||'<p class="empty">No pieces match your search.</p>'}
$('#q').oninput=draw;$('#sort').onchange=draw;
$('#grid').onclick=e=>{const h=e.target.closest('[data-h]');if(h){e.stopPropagation();toggle(h.dataset.h);h.classList.toggle('on');return}const c=e.target.closest('.card');if(c)open(c.dataset.id)};
// saved list
function toggle(id){list=list.includes(id)?list.filter(x=>x!=id):[...list,id];save();upd()}
function upd(){$('#cnt').textContent=list.length;const it=list.map(id=>PR.find(p=>p.id==id));
$('#dl').innerHTML=it.length?it.map(p=>`<div class="row"><div>${p.name}<small>${p.sku} · ${inr(p.price)}</small></div><button data-r="${p.id}">Remove</button></div>`).join(''):'<p class="empty">Tap the ♥ on any product to build your enquiry list, then send it to us in one message.</p>';
const m='Hello Saifee Sanitaryware, I would like to enquire about:\n'+it.map(p=>`• ${p.name} (${p.sku})`).join('\n');
$('#send').href=it.length?`https://wa.me/${WA}?text=${encodeURIComponent(m)}`:`https://wa.me/${WA}`}
$('#dl').onclick=e=>{const r=e.target.closest('[data-r]');if(r){toggle(r.dataset.r);draw()}};
$('#enqBtn').onclick=()=>$('#drawer').classList.add('on');$('#dx').onclick=()=>$('#drawer').classList.remove('on');
// modal
function oldOpen(id){const p=PR.find(x=>x.id==id);let f=p.fin[0];
const html=()=>`<button class="x" id="mx" aria-label="Close">✕</button><div class="art" id="ma" style="color:${F[f]}">${p.ic}</div><div class="bd"><small class="eyebrow" style="margin:0">${p.catN.toUpperCase()}</small><h3>${p.name}</h3><div class="pr">${inr(p.price)}</div><p class="d">${p.d}</p><small style="font-size:11px;letter-spacing:.2em;color:#6b7186">FINISH — ${f.toUpperCase()}</small><div class="sw">${p.fin.map(x=>`<button data-f="${x}" class="${x==f?'on':''}"><i style="background:${F[x]}"></i>${x}</button>`).join('')}</div><table>${p.sp.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="acts"><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hello Saifee Sanitaryware, I'd like to enquire about ${p.name} (${p.sku}) in ${f}.`)}">Enquire on WhatsApp</a><button class="btn ghost" id="ms">${list.includes(p.id)?'Saved ♥':'Save ♡'}</button></div></div>`;
const r=()=>{$('#sheet').innerHTML=html();$('#mx').onclick=close;$('#ms').onclick=()=>{toggle(p.id);draw();r()};$$('.sw button').forEach(b=>b.onclick=()=>{f=b.dataset.f;r()})};
r();$('#modal').classList.add('on');document.body.style.overflow='hidden'}
function close(){$('#modal').classList.remove('on');document.body.style.overflow=''}
$('#modal').onclick=e=>{if(e.target.id=='modal')close()};
addEventListener('keydown',e=>{if(e.key=='Escape'){close();$('#drawer').classList.remove('on')}});
// reveal + parallax
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
const b1=$('.b1'),b2=$('.b2');let t=0;
addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{const y=scrollY;if(y<1200){b1.style.transform=`translateY(${y*.15}px)`;b2.style.transform=`translateY(${-y*.1}px)`}t=0})},{passive:true});

const FE={sanitaryware:['Rimless flush for easier cleaning','Soft-close slim seat cover','Dual-flush, water-saving 3/6 L','Anti-bacterial, stain-resistant glaze','Hidden-trap, easy-clean design'],'bath-fittings':['Solid brass body for long life','Ceramic disc cartridge, silent and drip-free','Scratch-resistant PVD finish','Anti-scale aerator','Smooth, precise flow control'],showers:['Anti-clog silicone nozzles','Wide, even coverage','Corrosion-proof SS304 arm','Easy-clean surface','Balanced, comfortable pressure'],basins:['Stain-resistant glazed ceramic','Smooth overflow channel','Pre-drilled for easy fitting','Scratch-resistant surface','Timeless, easy-to-pair shape'],accessories:['Rust-proof SS304 construction','Concealed fixings for a clean look','Mirror-polish finish','Fits standard walls','Matches our fittings range']};
const LG={sanitaryware:'Designed around comfort and hygiene, this piece pairs a refined silhouette with a flawless glaze that stays bright for years. Engineered for efficient flushing and effortless cleaning.',"bath-fittings":'Precision-machined in solid brass with a premium finish, this fitting delivers smooth, controlled flow and a satisfying, solid feel every time you use it.','showers':'Transform your daily routine with an even, enveloping spray. Built to resist scale and clogging, with a finish that stays beautiful in a humid bathroom.',basins:'A sculpted statement for the vanity. Smooth, glossy ceramic that resists stains and scratches, with proportions that suit both modern and classic bathrooms.',accessories:'The finishing touch that completes the room. Built from corrosion-proof materials and detailed to match our fittings, so the whole bathroom feels designed together.'};
const MT={sanitaryware:'Floor / wall mounted',"bath-fittings":'Deck / wall mounted',showers:'Wall / ceiling mounted',basins:'Counter-top / wall mounted',accessories:'Wall mounted'};
const pdp=$('#pdp'),cardHTML=p=>`<article class="card" data-id="${p.id}"><div class="art" style="color:${F[p.fin[0]]}">${p.ic}</div>${p.tag?`<span class="tag">${p.tag}</span>`:''}<button class="heart ${list.includes(p.id)?'on':''}" data-h="${p.id}" aria-label="Save">♥</button><div class="in"><small>${p.catN}</small><h4>${p.name}</h4><p>${inr(p.price)}</p></div></article>`;
const open=id=>{location.hash='#/p/'+id};
const cc=e=>{const h=e.target.closest('[data-h]');if(h){e.stopPropagation();toggle(h.dataset.h);h.classList.toggle('on');return}const c=e.target.closest('.card');if(c)open(c.dataset.id)};
$('#feat').innerHTML=PR.filter(p=>p.tag=='Bestseller').map(cardHTML).join('');$('#feat').onclick=cc;
function renderP(id,st){const p=PR.find(x=>x.id==id),c=CATS.find(x=>x.k==p.cat),f=st?st.f:p.fin[0],v=st?st.v:0,i=PR.indexOf(p),rel=PR.filter(x=>x.cat==p.cat&&x!=p).slice(0,4),pv=PR[(i+PR.length-1)%PR.length],nx=PR[(i+1)%PR.length],col=F[f];
pdp.dataset.id=id;pdp.dataset.f=f;pdp.dataset.v=v;
const sp=[['Material',c.mat],['Dimensions',p.sp[1][1]],['Weight',(2+i*.7).toFixed(1)+' kg'],['Selected finish',f],['Finish options',p.fin.join(', ')],['Mounting',p.mount],['Warranty',c.w],['SKU',p.sku],['Range','Saifee Signature']];
pdp.innerHTML=`<div class="pw"><div class="crumb"><a href="#/catalog">Catalog</a><span>/</span><a href="#/catalog/${p.cat}">${p.catN}</a><span>/</span>${p.name}</div>
<div class="pgrid"><div class="gal"><div class="gm v${v}" style="color:${col}">${p.ic}</div><div class="gt">${['Front','Side','Detail','Showroom'].map((n,k)=>`<button data-v="${k}" class="${k==v?'on':''}"><div class="gm v${k}" style="color:${col}">${p.ic}</div><small>${n}</small></button>`).join('')}</div></div>
<div class="pinfo"><small class="eyebrow" style="margin:0">${p.catN.toUpperCase()} · ${p.sku}</small><h1>${p.name}</h1><div class="pr big">${inr(p.price)}<em>incl. taxes · demo price</em></div><p class="ld">${LG[p.cat]}</p>
<div class="lbl">FINISH — ${f.toUpperCase()}</div><div class="sw">${p.fin.map(x=>`<button data-f="${x}" class="${x==f?'on':''}"><i style="background:${F[x]}"></i>${x}</button>`).join('')}</div>
<div class="acts"><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hello Saifee Sanitaryware, I'd like to enquire about ${p.name} (${p.sku}) in ${f}.`)}">Enquire on WhatsApp</a><button class="btn ghost" data-save>${list.includes(p.id)?'Saved ♥':'Save ♡'}</button></div><a class="call" href="tel:+919985626269">Or call 99856 26269</a>
<ul class="fe">${FE[p.cat].map(x=>`<li>${x}</li>`).join('')}</ul><div class="trust"><div><b>Genuine</b>Authentic product</div><div><b>${c.w}</b>Warranty</div><div><b>Free</b>Selection advice</div></div></div></div>
<div class="acc"><details open><summary>Specifications</summary><table>${sp.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></details><details><summary>Description</summary><p>${LG[p.cat]} ${p.d}</p></details><details><summary>Installation &amp; care</summary><p>Installation by a qualified plumber is recommended. Clean with a soft cloth and mild soap; avoid abrasive pads and acidic cleaners to protect the finish. Our team can guide your fitter on request.</p></details><details><summary>Delivery &amp; warranty</summary><p>Delivery is arranged across Hyderabad and can be coordinated for other locations. This product carries a ${c.w} warranty against manufacturing defects.</p></details></div>
<h3 class="rh">You may also like</h3><div class="rel">${rel.map(cardHTML).join('')}</div>
<div class="pn"><a href="#/p/${pv.id}">← ${pv.name}</a><a href="#/p/${nx.id}">${nx.name} →</a></div></div>`}
pdp.onclick=e=>{const cl=e.target.closest('a[data-c]');if(cl){setCat(cl.dataset.c);return}const f=e.target.closest('[data-f]'),v=e.target.closest('[data-v]'),s=e.target.closest('[data-save]'),id=pdp.dataset.id,st={f:pdp.dataset.f,v:+pdp.dataset.v};
if(f){st.f=f.dataset.f;renderP(id,st)}else if(v){st.v=+v.dataset.v;renderP(id,st)}else if(s){toggle(id);draw();renderP(id,st)}else cc(e)};
let sy=0;const top0=()=>{scrollTo({top:0,behavior:'instant'});dispatchEvent(new Event('scroll'))};
const route=()=>{const h=location.hash,m=h.match(/^#\/p\/(.+)$/),c=h.match(/^#\/catalog(?:\/([\w-]+))?$/),B=document.body,P=B.classList.contains('pdp');
if(m&&PR.find(x=>x.id==m[1])){if(!P)sy=scrollY;renderP(m[1]);B.classList.add('pdp');B.classList.remove('cpg');top0()}
else if(c){if(!P)sy=scrollY;setCat(CATS.some(x=>x.k==c[1])?c[1]:'all');renderF();B.classList.add('pdp','cpg');top0()}
else if(P){B.classList.remove('pdp','cpg');dispatchEvent(new Event('resize'));let t=null;try{t=h&&document.querySelector(h)}catch(e){}t?t.scrollIntoView():scrollTo({top:sy,behavior:'instant'});dispatchEvent(new Event('scroll'))}};
addEventListener('hashchange',route);

const MO={sanitaryware:['Floor mounted','Wall mounted'],'bath-fittings':['Deck mounted','Wall mounted','Concealed'],showers:['Wall mounted','Ceiling mounted','Hand-held'],basins:['Counter-top','Wall-hung','Pedestal','Under-counter'],accessories:['Wall mounted','Free-standing']};
PR.forEach(p=>{const c=CATS.find(x=>x.k==p.cat),j=+p.id.split('-')[1];p.mount=MO[p.cat][j%MO[p.cat].length];p.mat=c.mat;p.yrs=parseInt(c.w)});
const FL={fin:new Set,pr:new Set,mt:new Set,ma:new Set,tg:new Set,yr:0},PRG={a:[0,5000],b:[5000,10000],c:[10000,20000],d:[20000,1e9]},PL={a:'Under ₹5,000',b:'₹5,000 – 10,000',c:'₹10,000 – 20,000',d:'₹20,000+'};
const FLT=p=>(!FL.fin.size||p.fin.some(x=>FL.fin.has(x)))&&(!FL.pr.size||[...FL.pr].some(k=>p.price>=PRG[k][0]&&p.price<PRG[k][1]))&&(!FL.mt.size||FL.mt.has(p.mount))&&(!FL.ma.size||FL.ma.has(p.mat))&&(!FL.yr||p.yrs>=FL.yr)&&(!FL.tg.size||FL.tg.has(p.tag));
const uq=k=>[...new Set(PR.map(p=>p[k]))],on=(k,v)=>k=='yr'?FL.yr==+v:FL[k].has(v);
const ch=(k,v,l,sw)=>`<button class="chip ${on(k,v)?'on':''}" data-g="${k}" data-v="${v}">${sw?`<i style="background:${sw}"></i>`:''}${l}</button>`,G=(t,b)=>`<details open class="fg"><summary>${t}</summary><div class="chips">${b}</div></details>`;
function renderF(){$('#ff').innerHTML=G('Finish',FK.map(x=>ch('fin',x,x,F[x])).join(''))+G('Price',Object.keys(PL).map(k=>ch('pr',k,PL[k])).join(''))+G('Mounting',uq('mount').map(x=>ch('mt',x,x)).join(''))+G('Material',uq('mat').map(x=>ch('ma',x,x)).join(''))+G('Warranty',[5,7,10].map(y=>ch('yr',y,y==10?'10 years':y+'+ years')).join(''))+G('Highlights',['Bestseller','New'].map(x=>ch('tg',x,x)).join(''));
const a=[];for(const k in FL){if(k=='yr'){if(FL.yr)a.push(['yr',FL.yr,FL.yr+'+ yrs'])}else FL[k].forEach(v=>a.push([k,v,k=='pr'?PL[v]:v]))}
$('#act').innerHTML=a.map(([k,v,l])=>`<button class="chip on" data-g="${k}" data-v="${v}">${l} ✕</button>`).join('')}
const fc=e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.dataset.g,v=b.dataset.v;if(k=='yr')FL.yr=FL.yr==+v?0:+v;else FL[k].has(v)?FL[k].delete(v):FL[k].add(v);renderF();draw()};
$('#ff').onclick=fc;$('#act').onclick=fc;
$('#fclr').onclick=()=>{for(const k in FL){if(k=='yr')FL.yr=0;else FL[k].clear()}$('#q').value='';renderF();draw()};
$('#fopen').onclick=()=>$('#cside').classList.add('on');$('#cx').onclick=()=>$('#cside').classList.remove('on');
$('#cblocks').innerHTML=CATS.map((c,ci)=>{const ps=PR.filter(p=>p.cat==c.k);return `<div class="cb rv"><div class="cbh"><div><small>0${ci+1} / ${ps.length} PIECES</small><h3>${c.n}</h3></div><a class="more" href="#/catalog/${c.k}">Explore all ${c.n} ↗</a></div><div class="cbg">${[0,3,1].map(i=>cardHTML(ps[i])).join('')}</div></div>`}).join('')+`<a class="btn gold bigcta" href="#/catalog">View the full catalog — ${PR.length} pieces</a>`;
$('#cblocks').onclick=cc;renderF();
draw();upd();route();
})();