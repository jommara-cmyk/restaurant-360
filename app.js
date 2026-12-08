{
const S=window.SITE;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=v=>v.toLocaleString("en")+" "+S.currency;
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":String(n);
const ph=(k,s)=>`/img/dish/${k}${s?"-"+s:""}.webp`;
const src=(i,s)=>`src="${ph(i.img,s)}" style="object-position:${i.pos||"50% 50%"}"`;
const get=id=>S.items.find(i=>i.id===id);
const P=k=>{const [id,o]=String(k).split("~"),i=get(id);return{i,o:i&&i.opts&&o!=null?i.opts[+o]:null}};
const unit=k=>{const {i,o}=P(k);return o?o.p:i.p};
const label=k=>{const {i,o}=P(k);return i.n+(o?" — "+o.n:"")};
const from=i=>i.p?fmt(i.p):i.opts?"من "+fmt(Math.min(...i.opts.map(o=>o.p))):"السعر يتأكد عند الطلب";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const brN=Object.values(S.branches).flat().length, cities=Object.keys(S.branches);
let type="d",cart={},city=cities[0];
try{cart=JSON.parse(localStorage.getItem("cart:"+S.name)||"{}")||{}}catch(e){cart={}}
for(const k of Object.keys(cart)) if(!P(k).i||(P(k).i.opts&&!P(k).o)||!(cart[k]>0)) delete cart[k];
const save=()=>{try{localStorage.setItem("cart:"+S.name,JSON.stringify(cart))}catch(e){}};

/* header + hero text */
$("#rName").textContent=S.name;$("#rPhone").textContent=S.phone;$("#rCall").href="tel:"+S.phone;
if(S.hours){const t=s=>s.split(":").map(Number),[oh,om]=t(S.hours.open),[ch,cm]=t(S.hours.close),d=new Date(),m=d.getHours()*60+d.getMinutes(),o=oh*60+om,c=ch*60+cm,op=c>o?(m>=o&&m<c):(m>=o||m<c);$("#rStatus").textContent=op?"مفتوح الآن · يغلق "+S.hours.close:"مغلق · يفتح "+S.hours.open}
else $("#rStatus").textContent="توصيل واستلام من الفروع";
$("#rCities").textContent=S.cities||"";
$("#rTag").innerHTML=S.tag.map(w=>`<span class="w"><span>${esc(w)}</span></span>`).join("");
$("#rSub").textContent=S.sub;
const ig=S.social.find(s=>s.k==="instagram");
const setF=n=>{const e=$("#stF");if(!e)return;e.dataset.count=n>=1e3?(n/1e3).toFixed(1):n;e.dataset.suf=n>=1e3?"K":""};
if(ig&&ig.followers)setF(ig.followers);

/* add/qty control */
const ctl=(id,cls="")=>cart[id]?`<div class="qty"><button type="button" data-m="${id}" aria-label="إنقاص">−</button><span class="num">${cart[id]}</span><button type="button" data-p="${id}" aria-label="زيادة">+</button></div>`:`<button type="button" class="add ${cls}" data-p="${id}" aria-label="أضف للسلة"><svg><use href="#plus"/></svg></button>`;
const price=i=>`<span class="pr${i.p||i.opts?" ok":""}">${from(i)}</span>`;
const ctlI=(i,cls="")=>i.opts?`<button type="button" class="add ${cls}" data-d="${i.id}" aria-label="اختار ${esc(i.n)}"><svg><use href="#plus"/></svg></button>`:`<span data-q="${i.id}">${ctl(i.id,cls)}</span>`;
const opts=i=>`<div class="ops">${i.opts.map((o,k)=>`<div class="op"><span>${esc(o.n)}<b class="num">${o.p.toLocaleString("en")}</b></span><span data-q="${i.id}~${k}">${ctl(i.id+"~"+k)}</span></div>`).join("")}</div>`;

/* hero reel: cinematic slides + kinetic word + tilt */
const RL=S.reel||[],RD=5200;let rCur=-1,rT=0,rVis=true;
$("#slides").innerHTML=RL.map((r,n)=>`<img src="${ph(r.img)}" style="object-position:${r.pos||"50% 50%"}" alt="${esc((get(r.id)||{}).n||"")}" ${r.e?`data-e="${r.e}"`:""} ${n?'loading="lazy"':'fetchpriority="high"'} width="1080" height="1348">`).join("");
$("#segs").innerHTML=RL.map(()=>"<i></i>").join("");
document.documentElement.style.setProperty("--rdur",RD+"ms");
function reel(n){
 n=(n+RL.length)%RL.length;const prev=rCur;rCur=n;const r=RL[n],it=get(r.id);
 $$("#slides img").forEach((im,k)=>{im.classList.toggle("on",k===n);im.classList.toggle("out",k===prev&&k!==n);if(k===n){im.style.animation="none";void im.offsetWidth;im.style.animation=""}});
 $$("#segs i").forEach((s,k)=>{s.className=k<n?"done":k===n?"on":"";if(k===n){void s.offsetWidth}});
 const kw=$("#kw"),put=()=>{kw.classList.remove("out");kw.innerHTML=`<span>${esc(r.w)}</span>`};
 if(prev<0)put();else{kw.classList.add("out");setTimeout(put,380)}
 const ch=$("#rChip");ch.dataset.d=r.id;ch.innerHTML=`${esc(it.n)} <b class="num">${it.p||it.opts?from(it).replace(" "+S.currency,"").replace("من ",""):""}</b>${it.p||it.opts?`<small>${S.currency}</small>`:""}`;ch.classList.remove("chg");void ch.offsetWidth;if(prev>=0)ch.classList.add("chg");
 clearTimeout(rT);if(rVis&&!RM)rT=setTimeout(()=>reel(rCur+1),RD);
}
reel(0);
new IntersectionObserver(es=>{rVis=es[0].isIntersecting;$(".hero").classList.toggle("pause",!rVis);clearTimeout(rT);if(rVis&&!RM)rT=setTimeout(()=>reel(rCur+1),RD)},{threshold:.2}).observe($("#heroBg"));
{const hp=$("#heroBg");let x0=null,y0=0;
 hp.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 hp.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))reel(rCur+(dx>0?1:-1))});
 hp.addEventListener("click",e=>{if(e.target.closest(".tag"))return;const r=hp.getBoundingClientRect();reel(rCur+((e.clientX-r.left)<r.width/2?1:-1))});}
/* tilt: follows the phone's tilt (gyroscope) or the finger/mouse, with a moving light */
if(!RM){const tl=$("#tilt"),gl=$("#glare");let tx=0,ty=0,cx=0,cy=0,run=0;
 const set=(x,y)=>{tx=Math.max(-1,Math.min(1,x));ty=Math.max(-1,Math.min(1,y));if(!run){run=1;requestAnimationFrame(loop)}};
 function loop(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;tl.style.transform=`rotateY(${cx*7}deg) rotateX(${-cy*6}deg) translateZ(0)`;gl.style.setProperty("--gx",(50+cx*35)+"%");gl.style.setProperty("--gy",(35+cy*30)+"%");if(Math.abs(tx-cx)+Math.abs(ty-cy)>.002)requestAnimationFrame(loop);else run=0}
 addEventListener("deviceorientation",e=>{if(e.gamma==null)return;set(e.gamma/25,(e.beta-45)/25)},{passive:true});
 $(".hero").addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||e.pressure>0){const r=e.currentTarget.getBoundingClientRect();set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)}});
 $(".hero").addEventListener("pointerleave",()=>set(0,0));}

/* best-sellers rail */
const top=S.items.filter(i=>i.top);
$("#rail").innerHTML=top.map((i,n)=>`<article class="pc" data-d="${i.id}" role="button" tabindex="0" aria-label="${esc(i.n)}"><div class="im"><img ${src(i,"m")} alt="" loading="lazy"></div><span class="no num">${String(n+1).padStart(2,"0")}</span><div class="bt"><h3>${esc(i.n)}<small>${from(i)}</small></h3>${ctlI(i)}</div></article>`).join("");
const rail=$("#rail"),cards=$$(".pc");
function railFx(){
 const r=rail.getBoundingClientRect(),mid=r.left+r.width/2;let best=0,bd=1e9;
 cards.forEach((c,n)=>{const b=c.getBoundingClientRect(),off=(b.left+b.width/2-mid)/r.width;if(!RM)c.firstElementChild.style.transform=`translateX(${off*-14}%)`;const d=Math.abs(off);if(d<bd){bd=d;best=n}});
 $("#rIx").textContent=String(best+1).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");
 const max=rail.scrollWidth-rail.clientWidth,p=max?Math.abs(rail.scrollLeft)/max:0;$("#rProg").style.width=(20+p*80)+"%";
}
rail.addEventListener("scroll",()=>requestAnimationFrame(railFx),{passive:true});railFx();

/* rizo flavour switcher: auto-plays, tap a tab or swipe the photo */
const ST=S.story,stI=ST.ids.map(get),DUR=4200;
$("#stF2").innerHTML=stI.map((i,n)=>`<img ${src(i)} alt="${esc(i.n)}" ${n?'loading="lazy"':""}>`).join("");
$("#stD").innerHTML=stI.map((i,n)=>`<button class="ftab" role="tab" data-fl="${n}" aria-selected="false">${esc(i.n.replace("ريزو ",""))}<i></i></button>`).join("");
let stCur=-1,stTimer=0,stVis=false;
function stSet(n){
 n=(n+stI.length)%stI.length;const first=stCur<0,prev=stCur;stCur=n;const i=stI[n];
 $$("#stF2 img").forEach((im,k)=>{im.classList.toggle("on",k===n);im.classList.toggle("out",k===prev&&k!==n)});
 $$("#stD .ftab").forEach((t,k)=>{t.setAttribute("aria-selected",k===n);const bar=t.querySelector("i");bar.style.animation="none";void bar.offsetWidth;bar.style.animation=""});
 const x=$("#stX");const put=()=>{$("#stN").textContent=i.n;$("#stP").textContent=i.d;$("#stA").innerHTML=ctlI(i,"o");x.classList.remove("sw")};
 if(first||RM)put();else{x.classList.add("sw");setTimeout(put,240)}
 clearTimeout(stTimer);if(stVis&&!RM)stTimer=setTimeout(()=>stSet(stCur+1),DUR);
}
document.documentElement.style.setProperty("--dur",DUR+"ms");
new IntersectionObserver(es=>{stVis=es[0].isIntersecting;$("#story").classList.toggle("pause",!stVis);clearTimeout(stTimer);if(stVis&&!RM)stTimer=setTimeout(()=>stSet(stCur+1),DUR)},{threshold:.35}).observe($("#story"));
let tx0=null;const fr=$("#stF2");
fr.addEventListener("touchstart",e=>{tx0=e.touches[0].clientX},{passive:true});
fr.addEventListener("touchend",e=>{if(tx0==null)return;const dx=e.changedTouches[0].clientX-tx0;tx0=null;if(Math.abs(dx)>40)stSet(stCur+(dx>0?1:-1))});
fr.addEventListener("click",()=>stSet(stCur+1));
stSet(0);

/* menu */
$("#chips").innerHTML=S.cats.map(([k,a])=>`<button class="chip" data-go="${k}">${a}</button>`).join("");
$("#menuL").innerHTML=S.cats.map(([k,a,e])=>`<section class="cat" id="c-${k}" aria-label="${a}"><h3>${a}<small>${e}</small></h3>${S.items.filter(i=>i.cat===k).map(i=>`<article class="row rw${i.img?"":" nt"}">${i.img?`<button class="th" data-d="${i.id}" aria-label="${esc(i.n)}"><img ${src(i,"s")} alt="${esc(i.n)}" loading="lazy" width="104" height="116"></button>`:""}<div class="tx"><b>${esc(i.n)}</b>${i.d?`<p>${esc(i.d)}</p>`:""}${i.opts?opts(i):`<div class="ft">${price(i)}<span data-q="${i.id}">${ctl(i.id)}</span></div>`}</div></article>`).join("")}</section>`).join("");
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const k=x.target.id.slice(2);$$("#chips .chip").forEach(c=>c.setAttribute("aria-current",c.dataset.go===k));const a=$(`.chip[data-go="${k}"]`);a&&a.parentElement.scrollTo({left:a.offsetLeft-a.parentElement.clientWidth/2+a.clientWidth/2,behavior:"smooth"})}}),{rootMargin:"-40% 0px -55% 0px"});
$$(".cat").forEach(s=>spy.observe(s));

/* feature band */
const F=get(S.feature.id);
$("#ft").innerHTML=S.feature.line;$("#bandImg").src=ph(F.img);$("#bandImg").alt=F.n;$("#bandBtn").setAttribute(F.opts?"data-d":"data-p",F.id);$("#bandBtn").textContent=F.opts?"اطلب "+F.n+" · "+from(F):"أضف "+F.n+" للسلة";

/* social */
function social(){
 $("#soc").innerHTML=S.social.map(s=>`<a class="sc rv" href="${s.u}" target="_blank" rel="noopener"><span class="ic" style="background:${s.c}"><svg><use href="#${s.i}"/></svg></span><span class="t"><b>${s.n}</b><small class="num">${esc(s.h)}</small></span><span class="c"><b class="num" ${s.followers>=1e3?`data-count="${(s.followers/1e3).toFixed(1)}" data-suf="K"`:""}>${s.followers?short(s.followers):"—"}</b><small>متابع</small></span></a>`).join("");
 $("#fSoc").innerHTML=S.social.map(s=>`<a class="s" href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}"><svg class="i"><use href="#${s.i}"/></svg></a>`).join("");
 $$("#soc .rv").forEach(el=>io.observe(el));if(typeof cio!=="undefined")$$("#soc [data-count]").forEach(el=>cio.observe(el));
}
fetch("/api/stats").then(r=>r.ok?r.json():{}).then(j=>{let ch=0;for(const s of S.social)if(j[s.k]&&j[s.k].followers){s.followers=j[s.k].followers;ch=1}if(ch){social();if(ig)setF(ig.followers);$("#updAt").textContent="الأرقام تتحدث تلقائياً"}}).catch(()=>{});

/* branches */
$("#brCount").textContent=brN+" فرع في "+cities.length+" محافظات";
function branches(){
 $("#cities").innerHTML=cities.map(c=>`<button class="chip" data-city="${c}" aria-current="${c===city}">${c}<span class="num">${S.branches[c].length}</span></button>`).join("");
 $("#bl").innerHTML=S.branches[city].map(b=>`<div class="br"><span class="ic"><svg class="i"><use href="#pin"/></svg></span><div class="t"><b>${esc(b)}</b><small>${esc(city)}</small></div><a href="https://www.google.com/maps/search/${encodeURIComponent(S.name+" "+b+" "+city)}" target="_blank" rel="noopener">الخريطة</a></div>`).join("");
}
branches();
$("#brs").innerHTML=cities.map(c=>`<optgroup label="${c}">${S.branches[c].map(b=>`<option>${esc(c+" - "+b)}</option>`).join("")}</optgroup>`).join("");
$("#fAbout").textContent=S.about;$("#fCall").innerHTML=`<svg class="i"><use href="#ph"/></svg>اتصل <span class="num">${S.phone}</span>`;$("#fCall").href="tel:"+S.phone;
$("#fCopy").textContent="© "+new Date().getFullYear()+" "+S.name;

/* cart */
function totals(){const ids=Object.keys(cart),n=ids.reduce((a,k)=>a+cart[k],0),priced=ids.every(k=>unit(k)),sum=ids.reduce((a,k)=>a+(unit(k)||0)*cart[k],0);return{ids,n,priced,sum}}
function render(bump){
 const t=totals();
 $("#bar").classList.toggle("on",t.n>0);
 const bn=$("#bn");bn.textContent=t.n;if(bump){bn.classList.remove("pop");void bn.offsetWidth;bn.classList.add("pop")}
 $("#bc").textContent=t.n===1?"صنف واحد":t.n+" أصناف";
 $("#bs").textContent=t.n?(t.priced?fmt(t.sum):(t.sum?fmt(t.sum)+" + أصناف سعرها عند الطلب":"السعر يتأكد عند الطلب")):"";
 $$("[data-q]").forEach(e=>e.innerHTML=ctl(e.dataset.q,e.id==="stA"?"o":""));
 $("#lines").innerHTML=t.ids.map(k=>{const {i}=P(k),u=unit(k);return `<div class="ln">${i.img?`<img ${src(i,"s")} alt="">`:`<span class="ph0">360</span>`}<div class="t"><b>${esc(label(k))}</b><small>${u?fmt(u*cart[k]):"السعر عند الطلب"}</small></div>${ctl(k)}</div>`}).join("")||`<p style="color:var(--mut)">السلة فارغة.</p>`;
 $("#tot").innerHTML=t.n&&t.sum?`<span>المجموع${t.priced?"":" (بدون الأصناف غير المسعّرة)"}</span><span>${fmt(t.sum)}</span>`:"";$("#pnote").textContent=S.priceNote||"";
 $("#acts").innerHTML=(S.whatsapp?`<button type="submit" class="btn wab" data-a="wa"><svg class="i"><use href="#wa"/></svg>أرسل الطلب على واتساب</button>`:"")+`<button type="submit" class="btn bo" data-a="cl"><svg class="i"><use href="#ph"/></svg>اتصل وأكّد · <span class="num">${S.phone}</span></button><button type="submit" class="btn cpb" data-a="cp">نسخ نص الطلب</button><p class="msg" id="msg"></p>`;
 save();
}
function fly(from,id){
 if(RM)return;const {i}=P(id),r=from.getBoundingClientRect(),bar=$("#bar"),wasOn=bar.classList.contains("on");
 const f=document.createElement("div");f.className="fly";f.innerHTML=i.img?`<img src="${ph(i.img,"s")}" alt="">`:`<span class="ph0">360</span>`;
 const s=64;Object.assign(f.style,{width:s+"px",height:s+"px",left:(r.left+r.width/2-s/2)+"px",top:(r.top+r.height/2-s/2)+"px"});document.body.appendChild(f);
 requestAnimationFrame(()=>{const tb=$("#bar .bg2").getBoundingClientRect(),tx=tb.left+tb.width/2-(r.left+r.width/2),ty=(wasOn?tb.top:innerHeight-60)+tb.height/2-(r.top+r.height/2);
  f.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${tx*.5}px,${ty*.5-80}px) scale(.8)`,opacity:1,offset:.5},{transform:`translate(${tx}px,${ty}px) scale(.25)`,opacity:.2}],{duration:720,easing:"cubic-bezier(.5,0,.2,1)"}).onfinish=()=>f.remove()});
}
function detail(id){
 const i=get(id);
 const xo=i.opts&&i.opts.find(o=>o.x);
 $("#detp").innerHTML=`<div class="grab"></div><div class="pt"><h2 id="dn">${esc(i.n)}</h2><button class="x" data-close aria-label="إغلاق">×</button></div>${i.img?`<div class="dimg"><img ${src(i)} alt="${esc(i.n)}"></div>`:""}<p class="dd">${esc(i.d)}</p>${i.opts?`<div class="dops">${opts(i)}${xo?`<p class="pr">${esc(xo.n)}: ${esc(xo.x)}</p>`:""}</div>`:`<div class="dft">${price(i)}<span data-q="${i.id}">${ctl(i.id)}</span></div>`}`;
 open("#det");
}
let last=null;
function open(s){const was=!!$(".ov.on");if(was)$$(".ov.on").forEach(o=>o.classList.remove("on"));else last=document.activeElement;const o=$(s),p=o.querySelector(".pn");p.style.transform="";p.scrollTop=0;o.classList.add("on");document.body.style.overflow="hidden";$(s+" [data-close]").focus({preventScroll:true});if(!was)try{history.pushState({sheet:1},"")}catch(e){}}
function close(fromBack){if(!$(".ov.on"))return;$$(".ov.on").forEach(o=>{o.classList.remove("on");o.style.background="";o.querySelector(".pn").style.transform=""});document.body.style.overflow="";if(last)last.focus({preventScroll:true});if(!fromBack&&history.state&&history.state.sheet)try{history.back()}catch(e){}}
/* phone back button closes the sheet instead of leaving the site */
addEventListener("popstate",()=>close(true));
/* drag the sheet down to close it */
$$(".ov").forEach(o=>{const p=o.querySelector(".pn");let y0=null,dy=0,t0=0,drag=false;
 p.addEventListener("touchstart",e=>{if(p.scrollTop>0&&!e.target.closest(".grab,.pt"))return;y0=e.touches[0].clientY;dy=0;t0=performance.now();drag=false},{passive:true});
 p.addEventListener("touchmove",e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(!drag){if(dy>8&&(p.scrollTop<=0||e.target.closest(".grab,.pt"))){drag=true;p.style.transition="none"}else if(dy<0){y0=null;return}}if(drag){e.preventDefault();const d=Math.max(0,dy);p.style.transform=`translateY(${d}px)`;o.style.background=`rgba(22,17,13,${.5*Math.max(0,1-d/p.offsetHeight)})`}},{passive:false});
 const end=()=>{if(y0==null)return;y0=null;if(!drag)return;drag=false;p.style.transition="";const v=dy/Math.max(1,performance.now()-t0);if(dy>p.offsetHeight*.22||v>.6){p.style.transform=`translateY(100%)`;setTimeout(()=>close(),220)}else{p.style.transform="";o.style.background=""}};
 p.addEventListener("touchend",end);p.addEventListener("touchcancel",end);});
function text(){const t=totals();return ["طلب جديد — "+S.name,...t.ids.map(k=>`• ${label(k)} × ${cart[k]}${unit(k)?" = "+fmt(unit(k)*cart[k]):""}`),t.sum?"المجموع: "+fmt(t.sum)+(t.priced?"":" + أصناف سعرها عند الطلب"):"",type==="d"?"توصيل":"استلام من الفرع","الاسم: "+$("#nm").value.trim(),"الهاتف: "+$("#ph").value.trim(),type==="d"?"العنوان: "+$("#ad").value.trim():"الفرع: "+$("#brs").value,$("#nt").value.trim()?"ملاحظات: "+$("#nt").value.trim():""].filter(Boolean).join("\n")}
document.addEventListener("click",e=>{
 const fl=e.target.closest("[data-fl]");if(fl){stSet(+fl.dataset.fl);return}
 const b=e.target.closest("[data-p],[data-m],[data-go],[data-city],[data-d],[data-close],[data-t]");if(!b)return;
 if(b.dataset.p){e.preventDefault();e.stopPropagation();const bb=b;setTimeout(()=>{const nb=document.querySelector(`[data-q="${bb.dataset.p}"] .qty .num`);nb&&nb.classList.add("tap")},0);const id=b.dataset.p,isNew=!cart[id];cart[id]=(cart[id]||0)+1;if(isNew||!b.closest(".ov"))fly(b,id);render(1);return}
 if(b.dataset.m){e.stopPropagation();const k=b.dataset.m;cart[k]--;if(cart[k]<=0)delete cart[k];render();return}
 if(b.dataset.go){$("#c-"+b.dataset.go).scrollIntoView({behavior:"smooth"});return}
 if(b.dataset.city){city=b.dataset.city;branches();return}
 if(b.dataset.d){detail(b.dataset.d);return}
 if(b.hasAttribute("data-close")){close();return}
 if(b.dataset.t){type=b.dataset.t;$$("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#dW").hidden=type!=="d";$("#pW").hidden=type==="d"}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="Enter"&&e.target.matches(".pc"))detail(e.target.dataset.d)});
$$(".ov").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)close()}));
$("#openCart").onclick=()=>open("#cart");
let action="cl";
$("#acts").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)action=b.dataset.a});
$("#form").addEventListener("submit",async e=>{
 e.preventDefault();const err=$("#err");
 if(!totals().n){err.textContent="السلة فارغة";return}
 if(!$("#nm").value.trim()||!$("#ph").value.trim()||(type==="d"&&!$("#ad").value.trim())){err.textContent=type==="d"?"اكتب الاسم والهاتف والعنوان":"اكتب الاسم والهاتف";return}
 err.textContent="";const msg=text();
 if(action==="wa"){location.href="https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(msg);return}
 let ok=false;try{await navigator.clipboard.writeText(msg);ok=true}catch(x){}
 if(action==="cl"){$("#msg").textContent=(ok?"انتسخ طلبك. ":"")+"إذا ما انفتح الاتصال، اتصل على "+S.phone;location.href="tel:"+S.phone;return}
 $("#msg").textContent=ok?"انتسخ الطلب، الصقه برسالة للمطعم":"ما گدرنا ننسخ، اتصل على "+S.phone;
});

/* reveals + counters */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
$$(".rv,.clip,.rw,.rail").forEach(el=>io.observe(el));$$(".pc").forEach((c,n)=>c.style.transitionDelay=(n*.08)+"s");
var cio;social();
cio=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;cio.unobserve(x.target);const el=x.target,to=parseFloat(el.dataset.count),dec=String(el.dataset.count).includes(".")?1:0,suf=el.dataset.suf||"";if(RM){el.textContent=to.toFixed(dec)+suf;return}const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$("[data-count]").forEach(el=>cio.observe(el));

/* scroll: header state, hero + band parallax, story */
const hd=$("#hd"),hb=$("#heroBg"),htx=$(".htx"),bn3=$(".bgnum"),bi=$("#bandIm"),band=$("#band");let tick=0;
function onScroll(){tick=0;const y=scrollY;hd.classList.toggle("s",y>40);
 if(!RM){if(y<innerHeight*1.4){if(hb.getAnimations().every(x=>x.playState!=="running")){hb.style.transform=`scale(${1+y*.00045})`;hb.style.transformOrigin="50% 30%"}htx.style.transform=`translateY(${y*-.35}px)`;htx.style.opacity=Math.max(0,1-y/(innerHeight*.45));bn3.style.translate=`0 ${y*.3}px`;bn3.style.rotate=`${y*-.012}deg`}const r=band.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(r.top+r.height/2-innerHeight/2)/innerHeight;bi.style.transform=`translateY(${p*-12}%)`}}
}
addEventListener("scroll",()=>{if(!tick){tick=1;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();render();
}
