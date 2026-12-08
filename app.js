{
const S=window.SITE;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=v=>v.toLocaleString("ar-IQ")+" "+S.currency;
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":String(n);
const ph=(k,sm)=>`/img/photo/${k}${sm?"-sm":""}.webp`, cut=k=>`/img/cut/${k}.webp`;
const get=id=>S.items.find(i=>i.id===id);
const brN=Object.values(S.branches).flat().length, cities=Object.keys(S.branches);
let type="d",cart={},city=cities[0];
try{cart=JSON.parse(localStorage.getItem("cart:"+S.name)||"{}")||{}}catch(e){cart={}}
for(const k of Object.keys(cart)) if(!get(k)||!(cart[k]>0)) delete cart[k];
const save=()=>{try{localStorage.setItem("cart:"+S.name,JSON.stringify(cart))}catch(e){}};

$("#rName").textContent=S.name;$("#rPhone").textContent=S.phone;$("#rCall").href="tel:"+S.phone;
if(S.hours){const t=s=>s.split(":").map(Number),[oh,om]=t(S.hours.open),[ch,cm]=t(S.hours.close),d=new Date(),m=d.getHours()*60+d.getMinutes(),o=oh*60+om,c=ch*60+cm,op=c>o?(m>=o&&m<c):(m>=o||m<c);$("#rStatus").textContent=op?"مفتوح الآن · يغلق "+S.hours.close:"مغلق · يفتح "+S.hours.open}
else $("#rStatus").textContent="توصيل واستلام من الفروع";
$("#rTag").innerHTML=S.tag;$("#rSub").textContent=S.sub;
$("#heroImg").src=cut(S.hero);
$("#sBr").textContent=brN;$("#sPh").textContent=S.phone;
const mq=`<span>${S.marquee.map(w=>`${esc(w)}<i>✦</i>`).join("")}</span>`;$("#mq").innerHTML=mq+mq;

const ctl=(id,big)=>cart[id]?`<div class="qty"><button type="button" data-m="${id}" aria-label="إنقاص">−</button><span class="num">${cart[id]}</span><button type="button" data-p="${id}" aria-label="زيادة">+</button></div>`:`<button type="button" class="${big?"add":"pl"}" data-p="${id}" aria-label="أضف للسلة"><svg><use href="#plus"/></svg></button>`;
const price=i=>i.p?`<span class="pr">${fmt(i.p)}</span>`:`<span class="pr na">السعر عند الطلب</span>`;

$("#rail").innerHTML=S.items.filter(i=>i.top&&i.cut).map(i=>`<article class="pc" data-d="${i.id}" role="button" tabindex="0" aria-label="${esc(i.n)}"><h3>${esc(i.n)}</h3><div class="pi"><img src="${cut(i.cut)}" alt="" loading="lazy"></div><div class="ft"><span class="pr">${i.p?fmt(i.p):"السعر عند الطلب"}</span><span data-q="${i.id}" data-big="1">${ctl(i.id,1)}</span></div></article>`).join("");

$("#chips").innerHTML=S.cats.map(([k,a])=>`<button class="chip" data-go="${k}">${a}</button>`).join("");
$("#menu").innerHTML=S.cats.map(([k,a,e])=>`<section class="cat" id="c-${k}" aria-label="${a}"><h3>${a}<small>${e}</small></h3><div class="list">${S.items.filter(i=>i.cat===k).map(i=>`<article class="row"><button class="th" data-d="${i.id}" aria-label="${esc(i.n)}"><img src="${ph(i.photo,1)}" alt="${esc(i.n)}" loading="lazy" width="100" height="100"></button><div class="tx"><b>${esc(i.n)}</b><p>${esc(i.d)}</p><div class="ft">${price(i)}<span data-q="${i.id}">${ctl(i.id)}</span></div></div></article>`).join("")}</div></section>`).join("");
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const k=x.target.id.slice(2);$$("#chips .chip").forEach(c=>c.setAttribute("aria-current",c.dataset.go===k));const a=$(`.chip[data-go="${k}"]`);a&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}}),{rootMargin:"-45% 0px -50% 0px"});
$$(".cat").forEach(s=>spy.observe(s));

const F=get(S.feature.id);
$("#ft").innerHTML=S.feature.line;$("#bandImg").src=cut(F.cut);$("#bandImg").alt=F.n;$("#bandBtn").dataset.p=F.id;$("#bandBtn").textContent="أضف "+F.n+" للسلة";

function social(){
 $("#soc").innerHTML=S.social.map(s=>`<a class="sc" href="${s.u}" target="_blank" rel="noopener"><span class="ic" style="background:${s.c}"><svg><use href="#${s.i}"/></svg></span><span class="t"><b>${s.n}</b><small class="num">${esc(s.h)}</small></span><span class="c"><b class="num dp">${s.followers?short(s.followers):"—"}</b><small>متابع</small></span></a>`).join("");
 $("#fSoc").innerHTML=S.social.map(s=>`<a href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}"><svg class="i"><use href="#${s.i}"/></svg></a>`).join("");
}
social();
fetch("/api/stats").then(r=>r.ok?r.json():{}).then(j=>{let ch=0;for(const s of S.social)if(j[s.k]&&j[s.k].followers){s.followers=j[s.k].followers;ch=1}if(ch){social();$("#updAt").textContent="الأرقام محدّثة تلقائياً"}}).catch(()=>{});

$("#brCount").textContent=brN+" فرع في "+cities.length+" مدن";
function branches(){
 $("#cities").innerHTML=cities.map(c=>`<button class="chip" data-city="${c}" aria-current="${c===city}">${c} <span class="num">${S.branches[c].length}</span></button>`).join("");
 $("#bl").innerHTML=S.branches[city].map(b=>`<div class="br"><span class="ic"><svg class="i"><use href="#pin"/></svg></span><div class="t"><b>${esc(b)}</b><small>${esc(city)}</small></div><a href="https://www.google.com/maps/search/${encodeURIComponent(S.name+" "+b+" "+city)}" target="_blank" rel="noopener">الخريطة</a></div>`).join("");
}
branches();
$("#brs").innerHTML=cities.map(c=>`<optgroup label="${c}">${S.branches[c].map(b=>`<option>${esc(c+" - "+b)}</option>`).join("")}</optgroup>`).join("");
$("#fAbout").textContent=S.about;$("#fCall").textContent=S.phone;$("#fCall").href="tel:"+S.phone;
$("#fCopy").textContent="© "+new Date().getFullYear()+" "+S.name;

function totals(){const ids=Object.keys(cart),n=ids.reduce((a,k)=>a+cart[k],0),priced=ids.every(k=>get(k).p),sum=ids.reduce((a,k)=>a+(get(k).p||0)*cart[k],0);return{ids,n,priced,sum}}
function render(bump){
 const t=totals();
 $("#bar").classList.toggle("on",t.n>0);
 const bn=$("#bn");bn.textContent=t.n;if(bump){bn.classList.remove("pop");void bn.offsetWidth;bn.classList.add("pop")}
 $("#bc").textContent=t.n===1?"صنف واحد":t.n+" أصناف";
 $("#bs").textContent=t.priced&&t.n?fmt(t.sum):"السعر يتأكد عند الطلب";
 $$("[data-q]").forEach(e=>e.innerHTML=ctl(e.dataset.q,e.dataset.big));
 $("#lines").innerHTML=t.ids.map(k=>{const i=get(k);return `<div class="ln"><img src="${ph(i.photo,1)}" alt=""><div class="t"><b>${esc(i.n)}</b><small>${i.p?fmt(i.p*cart[k]):"السعر عند الطلب"}</small></div>${ctl(k)}</div>`}).join("")||`<p style="color:var(--mut)">السلة فارغة.</p>`;
 $("#tot").innerHTML=t.n&&t.priced?`<span>المجموع</span><span>${fmt(t.sum)}</span>`:"";
 $("#acts").innerHTML=(S.whatsapp?`<button type="submit" class="btn wab" data-a="wa"><svg class="i"><use href="#wa"/></svg>أرسل الطلب على واتساب</button>`:"")+`<button type="submit" class="btn bo" data-a="cl"><svg class="i"><use href="#ph"/></svg>اتصل وأكّد · <span class="num">${S.phone}</span></button><button type="submit" class="btn cpb" data-a="cp">نسخ نص الطلب</button><p class="msg" id="msg"></p>`;
 save();
}
function detail(id){
 const i=get(id);
 $("#detp").innerHTML=`<div class="grab"></div><div class="pt"><h2 id="dn">${esc(i.n)}</h2><button class="x" data-close aria-label="إغلاق">×</button></div><div class="dimg"><img src="${ph(i.photo)}" alt="${esc(i.n)}"></div><p class="dd">${esc(i.d)}</p><div class="dft">${price(i)}<span data-q="${i.id}">${ctl(i.id)}</span></div>`;
 open("#det");
}
let last=null;
function open(s){last=document.activeElement;$(s).classList.add("on");document.body.style.overflow="hidden";$(s+" [data-close]").focus()}
function close(){$$(".ov.on").forEach(o=>o.classList.remove("on"));document.body.style.overflow="";if(last)last.focus()}
function text(){const t=totals();return ["طلب جديد — "+S.name,...t.ids.map(k=>`• ${get(k).n} × ${cart[k]}`),t.priced?"المجموع: "+fmt(t.sum):"",type==="d"?"توصيل":"استلام من الفرع","الاسم: "+$("#nm").value.trim(),"الهاتف: "+$("#ph").value.trim(),type==="d"?"العنوان: "+$("#ad").value.trim():"الفرع: "+$("#brs").value,$("#nt").value.trim()?"ملاحظات: "+$("#nt").value.trim():""].filter(Boolean).join("\n")}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-p],[data-m],[data-go],[data-city],[data-d],[data-close],[data-t]");if(!b)return;
 if(b.dataset.p){e.preventDefault();e.stopPropagation();cart[b.dataset.p]=(cart[b.dataset.p]||0)+1;render(1);return}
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
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.15});
$$(".rv").forEach(el=>io.observe(el));
render();
}
