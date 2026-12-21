/* UI shell: header, footer, cart drawer, quick-add, product card, global events */
(function(){
"use strict";
var B=window.B, C=B.C, $=B.$, $$=B.$$, esc=B.esc, money=B.money, icon=B.icon;

function telHref(){ return C.company.telRaw ? "tel:+"+C.company.telRaw : "#/sayfa/iletisim"; }
function waHref(msg){ return C.company.telRaw ? "https://wa.me/"+C.company.telRaw+(msg?"?text="+encodeURIComponent(msg):"") : "#/sayfa/iletisim"; }

function shell(){
  var cats=B.CAT.categories.map(function(c){ return '<a href="#/magaza?cat='+c.id+'">'+esc(c.name)+'</a>'; }).join("");
  var themes=B.CAT.themes.map(function(t){ return '<a href="#/magaza?tema='+t.id+'">'+esc(t.name)+'</a>'; }).join("");
  var mcats=B.CAT.categories.map(function(c){ return '<a href="#/magaza?cat='+c.id+'">'+esc(c.name)+'</a>'; }).join("");
  var mthemes=B.CAT.themes.map(function(t){ return '<a href="#/magaza?tema='+t.id+'">'+esc(t.name)+'</a>'; }).join("");
  var zones=C.delivery.zones.map(function(z){return z.name;}).join(", ");
  var html=''
  +'<div class="fdbar" id="fdbar" data-open-cart role="button" tabindex="0"></div>'
  +'<div class="announce"><div class="wrap"><span class="live"><i class="dot"></i> Mersin içi 40 dk–2 saatte teslimat</span><span class="right"><a href="#/sayfa/teslimat">Teslimat bilgileri</a> &nbsp;·&nbsp; <a href="#/siparis-takip">Sipariş takibi</a></span></div></div>'
  +'<header class="hdr" id="hdr"><div class="wrap"><div class="hdr-main">'
  +'<button class="burger" id="burger" aria-label="Menüyü aç">'+icon("menu")+'</button>'
  +'<a class="logo" href="#/" aria-label="'+esc(C.brand)+' ana sayfa"><img src="img/logo.webp?v=7" alt="'+esc(C.brand)+'" height="96"></a>'
  +'<form class="search" id="searchForm" role="search"><label class="sr" for="q">Ürün ara</label><input id="q" type="search" placeholder="Balon, tabak, mum, konfeti ara…" autocomplete="off"><button type="submit" aria-label="Ara">'+icon("search")+'</button></form>'
  +'<div class="hdr-actions"><a class="hbtn track-l" href="#/siparis-takip">'+icon("box")+'<span>Sipariş Takip</span></a>'
  +'<button class="hbtn cart-btn" id="cartBtn" data-open-cart aria-label="Sepeti aç">'+icon("bag")+'<span class="lbl">Sepet</span><b class="cart-count" id="cartCount">0</b></button></div>'
  +'</div></div>'
  +'<div class="catbar" aria-label="Kategoriler"><div class="wrap"><div class="cb-scroll"><a href="#/magaza">Tümü</a><a href="#/paketler" class="cb-hot">Koleksiyonlar</a>'+cats+'</div></div></div>'
  +'<nav class="nav" aria-label="Ana menü"><div class="wrap"><ul>'
  +'<li><a class="nl" href="#/">Ana Sayfa</a></li>'
  +'<li><a class="nl" href="#/magaza">Tüm Ürünler</a></li>'
  +'<li><button class="nl" type="button">Kategoriler '+icon("caret","caret")+'</button><div class="drop">'+cats+'</div></li>'
  +'<li><button class="nl" type="button">Parti Temaları '+icon("caret","caret")+'</button><div class="drop">'+themes+'</div></li>'
  +'<li><a class="nl" href="#/paketler">Koleksiyonlar</a></li>'
  +'<li class="spacer"></li>'
  +'<li><a class="nl hot" href="#/sayfa/teslimat">'+icon("bolt")+' 40 dk–2 saatte Teslimat</a></li>'
  +'</ul></div></nav></header>'
  +'<main id="app" tabindex="-1"></main>'
  +'<footer class="ft"><div class="wrap">'
  +'<div class="ft-top"><div class="about"><img src="img/logo.webp?v=7" alt="'+esc(C.brand)+'"><p>Doğum günü, baby shower, söz, nişan, mezuniyet… Her kutlama için balon ve parti malzemeleri. Mersin içine 40 dk–2 saatte teslimat.</p></div>'
  +'<div><h4>Alışveriş</h4><ul><li><a href="#/magaza">Tüm ürünler</a></li>'+B.CAT.categories.slice(0,5).map(function(c){return '<li><a href="#/magaza?cat='+c.id+'">'+esc(c.name)+'</a></li>';}).join("")+'<li><a href="#/paketler">Koleksiyonlar</a></li></ul></div>'
  +'<div><h4>Müşteri hizmetleri</h4><ul><li><a href="#/siparis-takip">Sipariş takibi</a></li><li><a href="#/sayfa/teslimat">Teslimat bilgileri</a></li><li><a href="#/sayfa/iade-ve-iptal">İade ve iptal</a></li><li><a href="#/sayfa/odeme-guvenligi">Ödeme güvenliği</a></li><li><a href="#/sayfa/sss">Sık sorulan sorular</a></li><li><a href="#/sayfa/iletisim">İletişim</a></li></ul></div>'
  +'<div><h4>Kurumsal</h4><ul><li><a href="#/sayfa/hakkimizda">Hakkımızda</a></li><li><a href="#/sayfa/mesafeli-satis-sozlesmesi">Mesafeli satış sözleşmesi</a></li><li><a href="#/sayfa/on-bilgilendirme">Ön bilgilendirme formu</a></li><li><a href="#/sayfa/gizlilik-ve-kvkk">Gizlilik ve KVKK</a></li><li><a href="#/sayfa/cerez-politikasi">Çerez politikası</a></li></ul></div></div>'
  +'<div class="help"><div>'+icon("truck")+'<span>Teslimat bölgesi<small>Mersin: '+esc(zones)+'</small></span></div><div>'+icon("clock")+'<span>Çalışma saatleri<small>'+esc(C.company.saat)+'</small></span></div><div>'+icon("phone")+'<span>Bize ulaşın<small>'+esc(C.company.tel)+'</small></span></div></div>'
  +'<div class="ft-bot"><span>© '+new Date().getFullYear()+' '+esc(C.brand)+' — '+esc(C.company.unvan)+'. Tüm hakları saklıdır.</span><div class="paybadge"><img src="img/pay-band.svg" alt="iyzico ile Öde, Mastercard, Visa ve diğer kartlarla güvenli ödeme" width="429" height="32" loading="lazy"></div></div>'
  +'</div></footer>'
  +'<nav class="bnav" id="bnav" aria-label="Alt menü"><a href="#/" data-b="/">'+icon("home")+'<span>Ana Sayfa</span></a><button type="button" id="bCats" aria-label="Kategoriler">'+icon("grid")+'<span>Kategoriler</span></button><a href="#/paketler" data-b="/paketler">'+icon("gift")+'<span>Koleksiyon</span></a><a href="#/magaza" id="bSearch">'+icon("search")+'<span>Ara</span></a><button type="button" data-open-cart aria-label="Sepeti aç">'+icon("bag")+'<span>Sepet</span><b class="cart-count" id="cartCount2">0</b></button></nav>'
  +'<div class="scrim" id="scrim"></div>'
  +'<aside class="drawer" id="drawer" aria-label="Sepet" aria-hidden="true"></aside>'
  +'<div class="modal" id="modal" role="dialog" aria-modal="true"><div class="box" id="modalBox"></div></div>'
  +'<div class="mnav" id="mnav"><div class="mnav-top"><img src="img/logo.webp?v=7" height="72" alt="'+esc(C.brand)+'"><button class="xbtn" id="mclose" aria-label="Kapat">'+icon("x")+'</button></div><a href="#/">Ana Sayfa</a><a href="#/magaza">Tüm Ürünler</a><a href="#/paketler">Koleksiyonlar</a><a href="#/siparis-takip">Sipariş Takibi</a><h4>Kategoriler</h4>'+mcats+'<h4>Parti Temaları</h4>'+mthemes+'<h4>Bilgi</h4><a href="#/sayfa/teslimat">Teslimat</a><a href="#/sayfa/iade-ve-iptal">İade ve iptal</a><a href="#/sayfa/iletisim">İletişim</a></div>'
  +'<div class="toasts" id="toasts" aria-live="polite"></div><canvas id="confetti"></canvas>';
  document.body.insertAdjacentHTML("afterbegin", html);
}

/* ---------- product card ---------- */
function card(p, i){
  var pr=B.prices(p), st=B.totalStock(p), im=p.images[0], im2=p.images[1];
  var tag = st<=0 ? '<span class="tag out">Tükendi</span>' : '';
  var sw="";
  if(p.variants.length>1){
    var seen={},cols=[]; p.variants.forEach(function(v){ var nm=(v.o&&(v.o.Renk||v.o["Renk"]))||v.label; if(seen[nm])return; seen[nm]=1; var c=B.colorFor(nm); if(c) cols.push('<i style="--c:'+c+'" title="'+esc(nm)+'"></i>'); });
    var more=cols.length>5?'<em>+'+(cols.length-5)+'</em>':'';
    sw=cols.length?'<div class="sw">'+cols.slice(0,5).join("")+more+'</div>':'';
  }
  var price=money(pr.min)+(pr.min!==pr.max?'<small>\'den başlayan</small>':'');
  var bg=im&&im.bg?' style="background:'+im.bg+'"':"";
  return '<article class="card rv" style="--d:'+((i||0)%4)*0.06+'s">'
   +'<a class="ph'+(im&&im.bg?" has-bg":"")+'"'+bg+' href="#/urun/'+p.slug+'" aria-label="'+esc(p.name)+'">'+tag
   +'<img src="'+im.src+'" alt="'+esc(p.name)+'" loading="lazy" width="400" height="400">'
   +(im2?'<img class="alt" src="'+im2.src+'" alt="" loading="lazy" width="400" height="400">':'')+'</a>'
   +'<div class="info"><a class="nm" href="#/urun/'+p.slug+'">'+esc(p.name)+'</a>'+sw+'<div class="row"><span class="price">'+price+'</span></div>'+(st>0?'<button class="qa-btn" data-qa="'+p.id+'" aria-label="Sepete ekle: '+esc(p.name)+'">'+icon("bag")+' Sepete ekle</button>':'<span class="qa-out">Tükendi</span>')+'</div></article>';
}

/* ---------- customer reviews (entered by the shop from real customers, managed in admin) ---------- */
function reviews(pid){ var r=(B.INV.reviews||[]).filter(function(x){return x.on!==false&&x.text;}); return pid?r.filter(function(x){return x.pid===pid;}):r; }
function stars(n){ n=Math.round(n||5); var h=""; for(var i=1;i<=5;i++) h+='<i class="'+(i<=n?"on":"")+'">★</i>'; return '<span class="stars" aria-label="'+n+' / 5">'+h+'</span>'; }
function revHtml(list){ return '<div class="revs">'+list.map(function(r){ var p=r.pid&&B.byId[r.pid]; return '<figure class="rev rv">'+stars(r.stars)+'<blockquote>“'+esc(r.text)+'”</blockquote><figcaption><b>'+esc(r.name||"Müşterimiz")+'</b>'+(p?'<a href="#/urun/'+p.slug+'">'+esc(p.name)+'</a>':'')+'</figcaption></figure>'; }).join("")+'</div>'; }

/* ---------- complementary products (cross-sell) ---------- */
var COMP={"folyo-balon":["balon-aksesuar","konfeti","mum"],"lateks-tek":["balon-aksesuar","konfeti","susler"],"lateks-paket":["balon-aksesuar","konfeti","susler"],"balon-aksesuar":["lateks-tek","folyo-balon","konfeti"],"tabak-bardak":["pecete","sofra","mum"],"pecete":["tabak-bardak","sofra","mum"],"sofra":["tabak-bardak","pecete","pasta-susu"],"mum":["pasta-susu","konfeti","folyo-balon"],"pasta-susu":["mum","konfeti","susler"],"konfeti":["volkan","folyo-balon","mum"],"volkan":["konfeti","mum","folyo-balon"],"susler":["lateks-tek","konfeti","folyo-balon"],"aksesuar":["konfeti","susler","mum"]};
function complements(pids, n){
  var ex={}, cats=[]; pids.forEach(function(id){ ex[id]=1; var p=B.byId[id]; if(p) (COMP[p.cat]||[]).forEach(function(c){ if(cats.indexOf(c)<0) cats.push(c); }); });
  pids.forEach(function(id){ var p=B.byId[id]; if(p){ var i=cats.indexOf(p.cat); if(i>-1) cats.splice(i,1); } });
  var pools=cats.map(function(c){ return B.visible().filter(function(p){ return p.cat===c && !ex[p.id] && B.totalStock(p)>0; }); });
  var out=[], k=0; while(out.length<n && pools.some(function(x){return x.length;})){ var pl=pools[k%pools.length]; if(pl.length) out.push(pl.shift()); k++; }
  return out;
}
function sugHtml(list,title){
  return '<div class="sug"><h5>'+(title||'Yanına iyi gider')+'</h5><div class="sug-row">'+list.map(function(p){ var im=p.images[0]; return '<div class="sg"><a href="#/urun/'+p.slug+'" data-close><img src="'+im.src+'" alt="" loading="lazy"></a><span class="nm">'+esc(p.name)+'</span><b>'+money(B.prices(p).min)+'</b><button type="button" class="btn btn-line sm" data-sug="'+p.id+'">'+icon("plus")+' Ekle</button></div>'; }).join("")+'</div></div>';
}

/* ---------- free delivery helpers ---------- */
function fdInfo(sub){ var free=C.delivery.freeOver, fee=Math.max.apply(null,C.delivery.zones.map(function(z){return z.fee;})), rem=Math.max(0,free-sub); return {free:free,fee:fee,rem:rem,pct:Math.min(100,Math.round(sub/free*100)),ok:sub>=free}; }
function fdTop(){
  var el=$("#fdbar"); if(!el) return; var n=B.cartCount(), f=fdInfo(B.subtotal()), h;
  if(!n) h='<span>🚚 '+money(f.free)+' ve üzeri siparişte teslimat</span> <b>ÜCRETSİZ</b>';
  else if(!f.ok) h='<span>🚚 Ücretsiz teslimata</span> <b>'+money(f.rem)+'</b> <span>kaldı</span><div class="fdt"><i style="width:'+f.pct+'%"></i></div>';
  else h='<span>🎉 Tebrikler! Teslimatın</span> <b>ÜCRETSİZ</b>';
  el.className="fdbar"+(n&&f.ok?" ok":""); el.innerHTML=h;
}
function fdPdp(v,qty){
  var f=fdInfo(B.subtotal()+B.lineTotal(v.price,qty));
  if(f.ok) return '<div class="fdp ok"><div class="fh"><span>✅ Bunu eklersen teslimat</span> <b>ücretsiz olur!</b></div><div class="track"><i style="width:100%"></i></div></div>';
  return '<div class="fdp"><div class="fh"><span>🚚 Bunu eklersen ücretsiz teslimata</span> <b>'+money(f.rem)+'</b> <span>kalır</span></div><div class="track"><i style="width:'+f.pct+'%"></i></div></div>';
}
function fdCo(sub){
  var f=fdInfo(sub);
  if(f.ok) return '<div class="fdc ok"><span>🎉 Tebrikler! Teslimatın</span> <b>ÜCRETSİZ</b></div>';
  return '<div class="fdc"><span>🚚 Ücretsiz teslimata</span> <b>'+money(f.rem)+'</b> <span>kaldı</span> <a href="#/magaza">Ürün ekle</a></div>';
}
var NICHE_BOY=/örümcek|batman|araba|minecraft|roblox|sonic|maskeliler|patron|uzay|aslan|futbol/i;
var NICHE_GIRL=/barbie|frozen|karlar|prenses|unicorn|hello kitty|\blol\b|kız bebek|deniz kızı|maşa|miki|mini mouse|kelebek/i;
function niche(p){
  var n=(p.name||"").toLowerCase(), th=(p.themes||[])[0]||"";
  if(th==="sevgili") return "ask";
  if(th&&th!=="karakter") return th;
  if(NICHE_GIRL.test(n)) return "kiz";
  if(NICHE_BOY.test(n)) return "erkek";
  return "";
}
function finishers(rem,pids,n){
  var inCart={}, cats={}, cnt={}; pids.forEach(function(id){ inCart[id]=1; var p=B.byId[id]; if(p){ cats[p.cat]=1; var k=niche(p); if(k) cnt[k]=(cnt[k]||0)+1; } });
  var dom="", best=0; Object.keys(cnt).forEach(function(k){ if(cnt[k]>best){ best=cnt[k]; dom=k; } });
  var comp={}; pids.forEach(function(id){ var p=B.byId[id]; if(p) (COMP[p.cat]||[]).forEach(function(c){ comp[c]=1; }); });
  var pr=function(p){return B.prices(p).min;};
  var pool=B.visible().filter(function(p){
    if(inCart[p.id]||p.cat==="volkan"||B.totalStock(p)<=0) return false;
    var k=niche(p);
    if(dom){ if(k&&k!==dom) return false; if(!k&&dom!=="ask"&&dom!=="kiz"&&dom!=="erkek"&&false) return false; }
    else if(k) return false;
    return true;
  }).map(function(p){
    var k=niche(p), s=0;
    if(dom&&k===dom) s+=100;
    if(comp[p.cat]) s+=30; if(!cats[p.cat]) s+=10;
    if(p.variants.length===1&&!(p.pick&&p.pick.length)) s+=10;
    if(!f_ok(rem)){ var v=pr(p); if(v>=rem&&v<=Math.max(rem*2.5,rem+200)) s+=20; else if(v<rem) s+=8; }
    return {p:p,s:s};
  }).sort(function(a,b){ return b.s-a.s; });
  var out=[], used={};
  while(out.length<n && pool.length){
    var bi=0, bs=-1e9; pool.forEach(function(x,i){ var sc=x.s-(used[x.p.cat]||0)*25; if(sc>bs){ bs=sc; bi=i; } });
    var x=pool.splice(bi,1)[0]; out.push(x.p); used[x.p.cat]=(used[x.p.cat]||0)+1;
  }
  return out;
}
function f_ok(rem){ return rem<=0; }

/* ---------- cart drawer ---------- */
function renderDrawer(){
  var d=$("#drawer"); var lines=B.cartLines(); var sub=B.subtotal(); var cnt=B.cartCount(); fdTop();
  var cc=$("#cartCount"); if(cc) cc.textContent=cnt; var c2=$("#cartCount2"); if(c2) c2.textContent=cnt;
  var free=C.delivery.freeOver, rem=Math.max(0,free-sub), pct=Math.min(100,sub/free*100);
  var body;
  if(!lines.length){
    body='<div class="lines"><div class="cart-empty"><svg viewBox="0 0 100 150">'+B.balloon("#E40981","#B0065F").replace(/<\/?svg[^>]*>/g,"")+'</svg><h4>Sepetiniz boş</h4><p>Kutlamanıza uygun ürünleri keşfedin, 40 dk–2 saat içinde kapınızda.</p><a class="btn btn-pink mt-s" href="#/magaza" data-close>Alışverişe başla</a></div></div>';
  } else {
    var f=fdInfo(sub), fin=finishers(f.rem,lines.map(function(l){return l.pid;}),4);
    var fb=f.ok?'<div class="free-bar ok" style="--p:100%"><div class="fh"><span>🎉 Tebrikler! Teslimatın</span> <b>ÜCRETSİZ</b></div><div class="track"><i></i></div><p>'+money(f.fee)+' teslimat ücretini ödemiyorsun.</p></div>'
      :'<div class="free-bar" style="--p:'+f.pct+'%"><div class="fh"><span>🚚 Ücretsiz teslimata</span> <b>'+money(f.rem)+'</b> <span>kaldı</span></div><div class="track"><i></i></div><p>'+money(f.free)+' ve üzeri siparişte '+money(f.fee)+' teslimat ücreti yok.</p></div>';
    body=fb+'<div class="lines">'
    +lines.map(function(l){
      var im=l.v.images[0]||l.p.images[0];
      return '<div class="line"><a class="t" href="#/urun/'+l.p.slug+'" data-close><img src="'+im.src+'" alt=""></a><div><div class="nm">'+esc(l.p.name)+'</div>'+(l.label?'<div class="var">'+esc(l.label)+'</div>':'')
      +'<div class="bt"><div class="qty sm"><button data-qty="-1" data-pid="'+l.pid+'" data-vid="'+l.vid+'" aria-label="Azalt">'+icon("minus")+'</button><b>'+l.qty+'</b><button data-qty="1" data-pid="'+l.pid+'" data-vid="'+l.vid+'" aria-label="Arttır">'+icon("plus")+'</button></div><span class="lp">'+(l.off?'<s>'+money(l.full)+'</s> ':'')+money(l.line)+(l.off?'<small class="dsc">%'+l.off+' adet indirimi</small>':'')+'</span></div>'
      +'<button class="rm" data-rm data-pid="'+l.pid+'" data-vid="'+l.vid+'">Kaldır</button></div></div>';
    }).join("")+(function(){ var sg=fin.length?fin:complements(lines.map(function(l){return l.pid;}),4); return sg.length?sugHtml(sg,f.ok?'Yanına iyi gider':'Bunlardan birini ekle, teslimat ücretsiz olsun'):""; })()+'</div>';
  }
  var foot=lines.length?'<footer><div class="sum total"><span>Ara toplam</span><span>'+money(sub)+'</span></div><p class="note">Teslimat ücreti, adresinizdeki ilçeye göre ödeme adımında hesaplanır.</p><a class="btn btn-pink btn-lg btn-block" href="#/odeme" data-close>Güvenli ödemeye geç '+icon("arrow")+'</a></footer>':'';
  d.innerHTML='<header><h3>Sepetim ('+cnt+')</h3><button class="xbtn" data-close aria-label="Kapat">'+icon("x")+'</button></header>'+body+foot;
}
function openDrawer(){ renderDrawer(); $("#drawer").classList.add("open"); $("#scrim").classList.add("open"); $("#drawer").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeDrawer(){ $("#drawer").classList.remove("open"); $("#modal").classList.remove("open"); $("#scrim").classList.remove("open"); $("#drawer").setAttribute("aria-hidden","true"); document.body.style.overflow=""; }

/* ---------- variant chips (shared by modal & pdp) ---------- */
function chips(p, sel){
  return p.variants.map(function(v){
    var c=B.colorFor(v.label); var na=v.stock<=0;
    return '<button type="button" class="vchip'+(v.id===sel?" on":"")+(na?" na":"")+'" data-vid="'+v.id+'" '+(na?'aria-disabled="true"':'')+'>'+(c?'<i style="--c:'+c+'"></i>':'')+esc(v.label)+'</button>';
  }).join("");
}

/* ---------- option groups (size/color) + customer picks (digit/letter) ---------- */
function optsHtml(p, vid, pk){
  var v=B.variantOf(p,vid), h="";
  if(p.opts&&p.opts.length){
    p.opts.forEach(function(g){
      h+='<div class="opt"><h4>'+esc(g.n)+': <span>'+esc((v.o&&v.o[g.n])||"")+'</span></h4><div class="vchips">'+g.v.map(function(val){
        var c=/renk|color/i.test(g.n)?B.colorFor(val):null; var any=p.variants.some(function(x){return x.o&&x.o[g.n]===val&&x.stock>0;}); var on=v.o&&v.o[g.n]===val;
        return '<button type="button" class="vchip'+(on?" on":"")+(any?"":" na")+'" data-og="'+esc(g.n)+'" data-ov="'+esc(val)+'">'+(c?'<i style="--c:'+c+'"></i>':'')+esc(val)+'</button>'; }).join("")+'</div></div>';
    });
  } else if(p.variants.length>1){
    h+='<div class="opt"><h4>Seçenek: <span>'+esc(v.label)+'</span></h4><div class="vchips">'+chips(p,vid)+'</div></div>';
  } else h+='<div style="height:14px"></div>';
  (p.pick||[]).forEach(function(g){
    h+='<div class="opt"><h4>'+esc(g.n)+': <span>'+esc((pk&&pk[g.n])||"Seçin")+'</span></h4><div class="vchips picks">'+pickVals(g,v).map(function(val){
      return '<button type="button" class="vchip pk'+(pk&&pk[g.n]===val?" on":"")+'" data-pg="'+esc(g.n)+'" data-pv="'+esc(val)+'">'+esc(val)+'</button>'; }).join("")+'</div></div>';
  });
  return h;
}
function pickVals(g, v){
  var ex=g.x; if(!ex||!v||!v.o) return g.v; var hide=[];
  Object.keys(ex).forEach(function(on){ var m=ex[on]; var cur=v.o[on]; if(cur!=null&&m[cur]) hide=hide.concat(m[cur]); });
  return hide.length?g.v.filter(function(x){return hide.indexOf(x)<0;}):g.v;
}
function fixPicks(p, st){
  if(!st.pk) return; var v=B.variantOf(p,st.vid);
  (p.pick||[]).forEach(function(g){ if(st.pk[g.n]&&pickVals(g,v).indexOf(st.pk[g.n])<0) delete st.pk[g.n]; });
}
function pickVid(p, cur, g, val){
  var v=B.variantOf(p,cur), best=null, bs=-1;
  p.variants.forEach(function(x){ if(!x.o||x.o[g]!==val) return; var sc=(x.stock>0?100:0); (p.opts||[]).forEach(function(og){ if(og.n!==g&&v.o&&x.o[og.n]===v.o[og.n]) sc+=1; }); if(sc>bs){bs=sc;best=x;} });
  return best?best.id:cur;
}
function bindOpts(root, p, st, redraw){
  $$("[data-og]",root).forEach(function(b){ b.onclick=function(){ if(b.classList.contains("na")) return; st.vid=pickVid(p,st.vid,b.dataset.og,b.dataset.ov); fixPicks(p,st); st.img=0; st.qty=1; redraw(); }; });
  $$("[data-pv]",root).forEach(function(b){ b.onclick=function(){ st.pk=st.pk||{}; st.pk[b.dataset.pg]=b.dataset.pv; redraw(); }; });
  $$(".vchip[data-vid]",root).forEach(function(b){ b.onclick=function(){ if(b.classList.contains("na")) return; st.vid=b.dataset.vid; st.img=0; st.qty=1; redraw(); }; });
}
function cartKey(p, st){
  var ps=p.pick||[]; if(!ps.length) return st.vid; fixPicks(p,st);
  var vals=[]; for(var i=0;i<ps.length;i++){ var x=st.pk&&st.pk[ps[i].n]; if(!x){ B.toast("Lütfen "+ps[i].n+" seçin"); var el=document.querySelector(".picks"); if(el&&el.scrollIntoView) el.scrollIntoView({behavior:"smooth",block:"center"}); return null; } vals.push(x); }
  return st.vid+"|"+vals.join("/");
}
function stockLine(v){
  if(v.stock<=0) return '<div class="stock out"><i></i>Tükendi</div>';
  return '<div class="stock"><i></i>Stokta</div>';
}

/* ---------- quick add modal ---------- */
function openQuick(pid){
  var p=B.byId[pid]; if(!p) return;
  var first=p.variants.filter(function(v){return v.stock>0;})[0]||p.variants[0];
  var state={vid:first.id, qty:1};
  var box=$("#modalBox");
  function draw(){
    var v=B.variantOf(p,state.vid); var im=(v.images[0]||p.images[0]);
    box.innerHTML='<button class="xbtn" data-close aria-label="Kapat">'+icon("x")+'</button><div class="qv"><div class="im"><img src="'+im.src+'" alt="'+esc(p.name)+'" id="qvImg"></div><div><h3>'+esc(p.name)+'</h3><div class="big-price" style="font-family:var(--head);font-size:2rem;font-weight:800">'+money(v.price)+'</div>'+stockLine(v)
    +optsHtml(p,state.vid,state.pk)
    +'<div class="buyrow"><div class="qty"><button data-m="-1" aria-label="Azalt">'+icon("minus")+'</button><b>'+state.qty+'</b><button data-m="1" aria-label="Arttır">'+icon("plus")+'</button></div><button class="btn btn-pink" id="qvAdd" '+(v.stock<=0?"disabled":"")+'>'+icon("bag")+' Sepete ekle</button></div>'
    +'<p class="mt-s"><a class="link" href="#/urun/'+p.slug+'" data-close>Ürün detaylarını gör</a></p></div></div>';
    bindOpts(box,p,state,draw);
    $$("[data-m]",box).forEach(function(b){ b.onclick=function(){ state.qty=Math.max(1,Math.min(v.stock||1,state.qty+Number(b.dataset.m))); draw(); }; });
    var add=$("#qvAdd",box); if(add) add.onclick=function(){ var k=cartKey(p,state); if(!k) return; B.addToCart(p.id,k,state.qty); B.flyTo($("#qvImg",box), im.src); B.toast("Sepete eklendi"); closeDrawer(); setTimeout(openDrawer,500); };
  }
  draw(); $("#modal").classList.add("open"); $("#scrim").classList.add("open"); document.body.style.overflow="hidden";
}

/* ---------- global events ---------- */
function bind(){
  document.addEventListener("click", function(e){
    var t=e.target;
    var sgb=t.closest("[data-sug]"); if(sgb){ e.preventDefault(); var sp=B.byId[sgb.dataset.sug]; if(sp.variants.length===1&&!(sp.pick&&sp.pick.length)){ B.addToCart(sp.id,sp.variants[0].id,1); B.toast("Sepete eklendi"); renderDrawer(); } else { closeDrawer(); openQuick(sp.id); } return; }
    var q=t.closest("[data-qa]"); if(q){ e.preventDefault(); var p=B.byId[q.dataset.qa]; if(p.variants.length===1&&!(p.pick&&p.pick.length)){ var v=p.variants[0]; B.addToCart(p.id,v.id,1); B.flyTo(q.closest(".card").querySelector(".ph"), p.images[0].src); B.toast("Sepete eklendi"); setTimeout(openDrawer,650); } else openQuick(p.id); return; }
    if(t.closest("[data-open-cart]")){ openDrawer(); return; }
    if(t.closest("[data-close]")||t.id==="scrim"||t.id==="modal"){ closeDrawer(); return; }
    var qb=t.closest("[data-qty]"); if(qb){ var pid=qb.dataset.pid, vid=qb.dataset.vid; var l=B.cartLines().filter(function(x){return x.pid===pid&&x.vid===vid;})[0]; if(l){ B.setQty(pid,vid,l.qty+Number(qb.dataset.qty)); renderDrawer(); } return; }
    var rm=t.closest("[data-rm]"); if(rm){ B.setQty(rm.dataset.pid,rm.dataset.vid,0); renderDrawer(); return; }
  });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape"){ closeDrawer(); $("#mnav").classList.remove("open"); } });
  $("#bSearch").onclick=function(e){ e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); setTimeout(function(){ $("#q").focus(); },350); };
  $("#burger").onclick=function(){ $("#mnav").classList.add("open"); };
  $("#bCats").onclick=function(){ $("#mnav").classList.add("open"); };
  $("#mclose").onclick=function(){ $("#mnav").classList.remove("open"); };
  $("#searchForm").onsubmit=function(e){ e.preventDefault(); var v=$("#q").value.trim(); B.go("/magaza", v?{q:v}:{}); $("#q").blur(); };
  window.addEventListener("scroll", function(){ $("#hdr").classList.toggle("scrolled", scrollY>8); }, {passive:true});
  B.onCart(function(){ fdTop(); var cc=$("#cartCount"); if(cc) cc.textContent=B.cartCount(); var c2=$("#cartCount2"); if(c2) c2.textContent=B.cartCount(); if($("#drawer").classList.contains("open")) renderDrawer(); });
}

B.ui={fdPdp:fdPdp,fdCo:fdCo,fdTop:fdTop,complements:complements,sugHtml:sugHtml,reviews:reviews,stars:stars,revHtml:revHtml,shell:shell,card:card,bind:bind,renderDrawer:renderDrawer,openDrawer:openDrawer,closeDrawer:closeDrawer,chips:chips,stockLine:stockLine,optsHtml:optsHtml,bindOpts:bindOpts,cartKey:cartKey,telHref:telHref,waHref:waHref};
})();
