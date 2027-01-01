/* Core: helpers, data access, cart, orders (mock API), router, effects */
(function(){
"use strict";
var CAT = window.__CATALOG__, C = window.CFG;
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function money(n){ var r=Math.round(n*100)/100; return r.toLocaleString("tr-TR",{minimumFractionDigits:r%1?2:0,maximumFractionDigits:2}) + " ₺"; }
function lsGet(k, d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function trLower(s){ return String(s).toLocaleLowerCase("tr-TR"); }

/* ---------- catalog access ---------- */
/* ---------- inventory overlay (prices/stock/visibility set from the admin) ---------- */
var INV = window.__INVENTORY__ || {};
try{ var LOC = JSON.parse(localStorage.getItem("beso_inv")||"null"); if(LOC && (LOC.updated||0) > (INV.updated||0)) INV = LOC; }catch(e){}
(function(){
  if(INV.cfg){ var g=INV.cfg;
    if(g.company){ for(var k in g.company){ if(g.company[k]!=="" && g.company[k]!=null) C.company[k]=g.company[k]; } }
    if(g.freeOver!=null) C.delivery.freeOver=Number(g.freeOver);
    if(g.minutes!=null) C.delivery.minutes=Number(g.minutes);
    if(g.discount){ var dd=g.discount; if(dd.minPrice!=null) C.discount.minPrice=Number(dd.minPrice); if(dd.p2!=null) C.discount.p2=Number(dd.p2); if(dd.p3!=null) C.discount.p3=Number(dd.p3); }
    if(g.zones){ C.delivery.zones.forEach(function(z){ if(g.zones[z.id]!=null) z.fee=Number(g.zones[z.id]); }); }
    if(g.demo!=null) C.demo=!!g.demo;
    if(g.clarity) C.clarity=String(g.clarity).trim();
  }
  if(INV.cats && INV.cats.length) CAT.categories = INV.cats.map(function(c){ return {id:c.id,name:c.name}; });
  var prod=INV.prod||{}, del=INV.del||{}, have={};
  CAT.products = CAT.products.filter(function(p){ return !del[p.id]; });
  CAT.products.forEach(function(p){ have[p.id]=1; var o=prod[p.id]; if(o){ for(var k in o){ if(k!=="id") p[k]=JSON.parse(JSON.stringify(o[k])); } } });
  Object.keys(prod).forEach(function(id){ if(!have[id] && !del[id]){ var n=JSON.parse(JSON.stringify(prod[id])); n.id=id; CAT.products.unshift(n); } });
  CAT.products.forEach(function(p){
    p.themes=p.themes||[]; p.images=p.images||[]; p.variants=p.variants||[];
    if(!p.variants.length) p.variants=[{id:p.id+"-v1",label:"",images:[],sku:"",price:0,stock:0}];
    if(!p.images.length){ var im=[]; p.variants.forEach(function(v){ (v.images||[]).forEach(function(x){ im.push(x); }); }); p.images=im.length?im:[{src:"img/logo.webp",bg:null}]; }
    p.variants.forEach(function(v){ v.images=v.images||[]; var o=INV.v&&INV.v[v.id]; if(o){ if(o.price!=null) v.price=Number(o.price); if(o.stock!=null) v.stock=Number(o.stock); } });
    p.price=Math.min.apply(null,p.variants.map(function(v){return v.price;}));
    var po=INV.p&&INV.p[p.id]; if(po&&po.online!=null) p.online=!!po.online;
  });
})();
/* ---------- Shopify is the source of truth for price and sellable quantity (what checkout charges) ---------- */
/* rows: [sku, product title, variant title, price, stock|null]. Some SKUs repeat (gold/silver), so titles decide. */
var SHOP = window.__SHOP__ || null;
if(SHOP && !SHOP.length) SHOP=null;
function norm(s){ return String(s||"").toLocaleUpperCase("tr").replace(/[\s\u00b7\/\-]+/g,""); }
function indexRows(rows){ var m={}; rows.forEach(function(r){ (m[r[0]]=m[r[0]]||[]).push(r); }); return m; }
function shopMatch(idx,p,v){
  var c=idx[v.sku]||[]; if(c.length<2) return c[0]||null;
  var d=c.filter(function(r){ return norm(r[2])===norm(v.label); });
  if(d.length!==1) d=(d.length?d:c).filter(function(r){ return norm(r[1])===norm(p._n0||p.name); });
  return d.length===1 ? d[0] : null;
}
var shopIdx = SHOP ? indexRows(SHOP) : null;
CAT.products.forEach(function(p){ p._n0=p._n0||p.name; });
function applyShop(){
  if(!SHOP) return;
  C.discount={minPrice:100,p2:5,p3:10}; /* must stay equal to the automatic discounts in Shopify */
  CAT.products.forEach(function(p){
    p.variants.forEach(function(v){ var s=shopMatch(shopIdx,p,v); if(!s){ v.stock=0; return; } v.price=s[3]; if(s[4]!=null) v.stock=Math.max(0,Math.min(v.stock,s[4])); });
    p.price=Math.min.apply(null,p.variants.map(function(v){return v.price;}));
  });
}
applyShop();

var byId = {}, bySlug = {};
CAT.products.forEach(function(p){ byId[p.id]=p; bySlug[p.slug]=p; p._hay = trLower(p.name+" "+p.desc+" "+p.variants.map(function(v){return v.label;}).join(" ")); });
var catName = {}; CAT.categories.forEach(function(c){ catName[c.id]=c.name; });
var themeName = {}; CAT.themes.forEach(function(t){ themeName[t.id]=t.name; });
function visible(){ return CAT.products.filter(function(p){ return p.online; }); }
function variantOf(p, vid){ var b=String(vid).split("|")[0]; for(var i=0;i<p.variants.length;i++) if(p.variants[i].id===b) return p.variants[i]; return p.variants[0]; }
function lineLabel(p, v, vid){ var pk=String(vid||"").split("|")[1]||""; var a=[]; if(v.label&&(p.variants.length>1||p.opts)) a.push(v.label); if(pk) a.push(pk.split("/").join(" · ")); return a.join(" · "); }
function totalStock(p){ return p.variants.reduce(function(a,v){return a+v.stock;},0); }
function prices(p){ var a=p.variants.map(function(v){return v.price;}); return {min:Math.min.apply(null,a), max:Math.max.apply(null,a)}; }
var COLORS = {"gold":"#D9A93B","altın":"#D9A93B","gümüş":"#C9CDD2","silver":"#C9CDD2","pembe":"#F472B6","rose":"#E8A0A8","roze":"#E8A0A8","kırmızı":"#E11D2E","mavi":"#3B82F6","açık mavi":"#7DC4F5","lacivert":"#1E3A8A","siyah":"#17121A","beyaz":"#FFFFFF","mor":"#8B5CF6","lila":"#C4A5F5","yeşil":"#22A06B","turuncu":"#F97316","sarı":"#FACC15","krem":"#F3E3C3","bordo":"#7F1D2D","turkuaz":"#14B8A6","fuşya":"#E40981","renkli":"conic-gradient(#f43f5e,#facc15,#22c55e,#3b82f6,#a855f7,#f43f5e)"};
function colorFor(label){ var l=trLower(label); if(COLORS[l]) return COLORS[l]; for(var k in COLORS){ if(l.indexOf(k)>-1) return COLORS[k]; } return null; }

/* ---------- cart ---------- */
var cart = lsGet("beso_cart", []);
if(SHOP){ cart=cart.filter(function(l){ var p=byId[l.pid]; if(!p) return false; var v=variantOf(p,l.vid); if(v.stock<=0) return false; if(l.qty>v.stock) l.qty=v.stock; return true; }); lsSet("beso_cart",cart); }
var listeners = [];
function saveCart(){ lsSet("beso_cart", cart); listeners.forEach(function(f){ f(); }); }
function discRate(price,q){ var d=C.discount; if(!d||price<d.minPrice) return 0; return q>=3?(d.p3||0):(q>=2?(d.p2||0):0); }
function lineTotal(price,q,tierQty){ var r=discRate(price,tierQty||q); return Math.round(price*q*(100-r))/100; }
/* In Shopify the quantity discount counts all eligible pieces in the cart together (a product is eligible if any variant reaches minPrice). */
function eligible(p){ var d=C.discount; return !!d && p.variants.some(function(v){ return v.price>=d.minPrice; }); }
function cartLines(){
  var tot={}, all=0; cart.forEach(function(l){ tot[l.pid]=(tot[l.pid]||0)+l.qty; var p=byId[l.pid]; if(SHOP&&p&&eligible(p)) all+=l.qty; });
  var out=[]; cart.forEach(function(l){ var p=byId[l.pid]; if(!p) return; var v=variantOf(p,l.vid);
    var off = SHOP ? (eligible(p) ? discRate(C.discount.minPrice,all) : 0) : discRate(v.price,tot[l.pid]);
    out.push({pid:p.id,vid:l.vid,qty:l.qty,p:p,v:v,off:off,full:v.price*l.qty,line:Math.round(v.price*l.qty*(100-off))/100,label:lineLabel(p,v,l.vid)}); }); return out;
}
function cartCount(){ return cart.reduce(function(a,l){return a+l.qty;},0); }
function subtotal(){ return cartLines().reduce(function(a,l){return a+l.line;},0); }
function addToCart(pid, vid, qty){
  var p=byId[pid]; if(!p) return false; var v=variantOf(p,vid); qty=qty||1;
  if(v.stock<=0) return false;
  var key=String(vid).indexOf("|")>-1?vid:v.id;
  var ex=cart.filter(function(l){return l.pid===pid&&l.vid===key;})[0];
  var cur=ex?ex.qty:0; var nq=Math.min(v.stock, cur+qty);
  if(ex) ex.qty=nq; else cart.push({pid:pid,vid:key,qty:nq});
  saveCart(); return nq>cur;
}
function setQty(pid, vid, qty){
  var l=cart.filter(function(x){return x.pid===pid&&x.vid===vid;})[0]; if(!l) return;
  var v=variantOf(byId[pid],vid); if(qty<=0){ cart=cart.filter(function(x){return x!==l;}); } else l.qty=Math.min(qty,v.stock);
  saveCart();
}
function clearCart(){ cart=[]; saveCart(); }
function zoneById(id){ return C.delivery.zones.filter(function(z){return z.id===id;})[0]; }
function deliveryFee(zoneId, sub){
  var z=zoneById(zoneId); if(!z) return null; if(sub>=C.delivery.freeOver) return 0; return z.fee;
}

/* ---------- mock API (swap for real backend later) ---------- */
var API = {
  orders: function(){ return lsGet("beso_orders", []); },
  createOrder: function(data){
    var d=new Date(); var no="BG-"+String(d.getFullYear()).slice(2)+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.floor(1000+Math.random()*9000);
    var o={no:no, created:d.toISOString(), status:"alindi", demo:!!C.demo, lines:data.lines, customer:data.customer, address:data.address, zone:data.zone, note:data.note, mode:data.mode, sub:data.sub, fee:data.fee, total:data.total, pay:"kart"};
    var all=API.orders(); all.unshift(o); lsSet("beso_orders", all.slice(0,30)); return o;
  },
  getOrder: function(no){ no=String(no||"").trim().toUpperCase(); return API.orders().filter(function(o){return o.no===no;})[0]||null; }
};

/* ---------- toast / effects ---------- */
function toast(msg){
  var box=$("#toasts"); var t=document.createElement("div"); t.className="toast"; t.innerHTML=icon("check")+"<span>"+esc(msg)+"</span>"; box.appendChild(t); setTimeout(function(){ t.remove(); },3200);
}
function flyTo(srcEl, imgSrc){
  var target=$("#cartBtn"); if(!srcEl||!target||!imgSrc||!target.animate) return;
  var a=srcEl.getBoundingClientRect(), b=target.getBoundingClientRect();
  var f=document.createElement("div"); f.className="fly"; f.innerHTML='<img src="'+esc(imgSrc)+'" alt="">';
  f.style.left=(a.left+a.width/2-45)+"px"; f.style.top=(a.top+a.height/2-45)+"px"; document.body.appendChild(f);
  var dx=b.left+b.width/2-(a.left+a.width/2), dy=b.top+b.height/2-(a.top+a.height/2);
  var an=f.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+dx*0.5+"px,"+(dy*0.5-90)+"px) scale(.8)",opacity:1,offset:.55},{transform:"translate("+dx+"px,"+dy+"px) scale(.2)",opacity:.2}],{duration:750,easing:"cubic-bezier(.5,0,.7,.4)"});
  an.onfinish=function(){ f.remove(); var c=$(".cart-count"); if(c){ c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); } };
}
function confetti(){
  if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cv=$("#confetti"); if(!cv) return; var ctx=cv.getContext("2d"); cv.width=innerWidth; cv.height=innerHeight;
  var cols=["#E40981","#FFE08A","#CFEBFF","#17121A","#D7F3E3","#FFFFFF"]; var P=[];
  for(var i=0;i<150;i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.55,vx:(Math.random()-.5)*16,vy:-Math.random()*17-4,s:6+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[i%cols.length],sh:Math.random()>.5});
  var t0=performance.now();
  (function step(t){ var el=t-t0; ctx.clearRect(0,0,cv.width,cv.height);
    P.forEach(function(p){ p.vy+=.34; p.vx*=.992; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; if(p.sh){ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);} else {ctx.beginPath();ctx.arc(0,0,p.s/2.4,0,6.3);ctx.fill();} ctx.restore(); });
    if(el<3200) requestAnimationFrame(step); else ctx.clearRect(0,0,cv.width,cv.height);
  })(t0);
}
var io=null;
function reveal(root){
  var els=$$(".rv:not(.in)", root||document);
  if(!("IntersectionObserver" in window)){ els.forEach(function(e){e.classList.add("in");}); return; }
  if(!io) io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); if(e.target.classList.contains("route")) e.target.classList.add("go"); io.unobserve(e.target);} }); },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  els.forEach(function(e){ io.observe(e); });
}

/* ---------- icons ---------- */
var ICONS={
 bag:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
 truck:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
 shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8Zm0 0c2-4 6-4 6-1.5S15 8 12 8Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4V5Z"/>',
 pin:'<path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
 box:'<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 caret:'<path d="m6 9 6 6 6-6"/>',
 star:'<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7L12 3Z"/>',
 insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'
};
function icon(n, cls){ return '<svg class="ico '+(cls||"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||"")+'</svg>'; }
function balloon(c, shade){
  return '<svg viewBox="0 0 100 150"><defs><radialGradient id="g'+c.slice(1)+'" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="'+c+'"/><stop offset="1" stop-color="'+(shade||c)+'"/></radialGradient></defs><path d="M50 4C22 4 6 28 6 54c0 30 26 52 44 56 18-4 44-26 44-56C94 28 78 4 50 4Z" fill="url(#g'+c.slice(1)+')"/><path d="M45 112h10l3 9H42l3-9Z" fill="'+c+'"/><path d="M50 121c-8 10 8 16 0 28" stroke="#17121A" stroke-opacity=".45" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
}

/* ---------- router ---------- */
var routes=[]; var cleanup=null;
function route(re, fn){ routes.push({re:re, fn:fn}); }
function parseHash(){
  var h=location.hash.replace(/^#/,"")||"/"; var q={}; var i=h.indexOf("?");
  if(i>-1){ h.slice(i+1).split("&").forEach(function(kv){ var a=kv.split("="); if(a[0]) q[decodeURIComponent(a[0])]=decodeURIComponent((a[1]||"").replace(/\+/g," ")); }); h=h.slice(0,i); }
  return {path:h, q:q};
}
function go(path, q){
  var s=path; if(q){ var parts=[]; for(var k in q){ if(q[k]!==""&&q[k]!=null) parts.push(encodeURIComponent(k)+"="+encodeURIComponent(q[k])); } if(parts.length) s+="?"+parts.join("&"); }
  if(("#"+s)===location.hash) render(); else location.hash=s;
}
function render(){
  var r=parseHash(); var app=$("#app"); if(typeof cleanup==="function"){ cleanup(); cleanup=null; }
  var found=null, m=null;
  for(var i=0;i<routes.length;i++){ m=routes[i].re.exec(r.path); if(m){ found=routes[i]; break; } }
  if(!found){ m=[]; found=routes[routes.length-1]; }
  closeAll();
  var res=found.fn(m, r.q, app);
  if(res&&res.html!==undefined){ app.innerHTML='<div class="view">'+res.html+'</div>'; document.title=(res.title?res.title+" · ":"")+C.brand; if(res.after) cleanup=res.after(app)||null; }
  window.scrollTo(0,0); reveal(app); markNav(r.path);
  var mn=$("#mnav"); if(mn) mn.classList.remove("open");
}
function markNav(p){ $$(".bnav a[data-b]").forEach(function(a){ var h=a.dataset.b; a.classList.toggle("on", h==="/"?p==="/":p.indexOf(h)===0); }); $$(".nav a.nl").forEach(function(a){ var h=a.getAttribute("href").replace("#",""); a.classList.toggle("on", h===p || (h!=="/" && p.indexOf(h)===0 && h.length>2 && h!=="/magaza")); }); }
function closeAll(){ $$(".drawer.open,.scrim.open,.modal.open").forEach(function(e){e.classList.remove("open");}); document.body.style.overflow=""; }
window.addEventListener("hashchange", render);


/* ---------- live data from Firestore (shared with the shop systems): stock qty, site prices, product info; public read only ---------- */
(function(){
  var f=C.fb; if(!f||!f.projectId) return; var map={}, info={};
  var base="https://firestore.googleapis.com/v1/projects/"+f.projectId+"/databases/(default)/documents/";
  function num(x){ return x==null?null:Number(x.integerValue!=null?x.integerValue:x.doubleValue); }
  function pull(col,tok,fn){
    return fetch(base+col+"?pageSize=300"+(tok?"&pageToken="+tok:""),{cache:"no-store"}).then(function(r){return r.ok?r.json():{};}).then(function(d){
      (d.documents||[]).forEach(function(x){ fn(x.name.split("/").pop(), x.fields||{}); });
      return d.nextPageToken?pull(col,d.nextPageToken,fn):null; });
  }
  function apply(){ var n=0;
    CAT.products.forEach(function(p){
      var o=info[p.id]; var rv=((o&&o.rv&&o.rv.arrayValue&&o.rv.arrayValue.values)||[]).map(function(x){return x.stringValue}); if(!p._av) p._av=p.variants.slice(); var nv=p._av.filter(function(v){return rv.indexOf(v.id)<0}); if(nv.length) p.variants=nv; if(rv.length) n++;
      if(o){ if(o.name&&o.name.stringValue) p.name=o.name.stringValue; if(o.desc&&o.desc.stringValue!=null) p.desc=o.desc.stringValue; if(o.online&&o.online.booleanValue!=null) p.online=o.online.booleanValue; n++; }
      p.variants.forEach(function(v){ var m=map[v.id]; if(m){ if(m.q!=null) v.stock=Math.max(0,m.q); if(m.p!=null&&m.p>0) v.price=m.p; n++; } });
      p.price=Math.min.apply(null,p.variants.map(function(v){return v.price;}));
    });
    applyShop();
    cart=cart.filter(function(l){ var p=byId[l.pid]; if(!p||!p.online) return false; var v=variantOf(p,l.vid); if(v.stock<=0) return false; if(l.qty>v.stock) l.qty=v.stock; return true; }); return n; }
  function run(){
    Promise.all([pull("stock",null,function(id,fl){ map[id]={q:num(fl.q),p:num(fl.p)}; }), pull("pinfo",null,function(id,fl){ info[id]=fl; })])
      .then(function(){ if(apply()){ saveCart(); render(); } }).catch(function(){});
  }
  setTimeout(run,0); setInterval(run,60000);
})();

window.B = {CAT:CAT,C:C,$:$,$$:$$,esc:esc,money:money,lsGet:lsGet,lsSet:lsSet,trLower:trLower,byId:byId,bySlug:bySlug,catName:catName,themeName:themeName,visible:visible,variantOf:variantOf,totalStock:totalStock,prices:prices,colorFor:colorFor,
  cartLines:cartLines,shopMatch:shopMatch,indexRows:indexRows,discRate:discRate,lineTotal:lineTotal,cartCount:cartCount,subtotal:subtotal,addToCart:addToCart,setQty:setQty,clearCart:clearCart,onCart:function(f){listeners.push(f);},zoneById:zoneById,lineLabel:lineLabel,deliveryFee:deliveryFee,
  INV:INV,API:API,toast:toast,flyTo:flyTo,confetti:confetti,reveal:reveal,icon:icon,balloon:balloon,route:route,go:go,render:render,closeAll:closeAll};
})();
