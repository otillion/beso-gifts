/* Pages: home, shop, product, packages, checkout, success, track, static */
(function(){
"use strict";
var B=window.B, C=B.C, $=B.$, $$=B.$$, esc=B.esc, money=B.money, icon=B.icon, ui=B.ui;
var TINTS=["t-pink","t-butter","t-sky","t-mint","t-lilac","t-peach"];
var TINTC=["#FFE3F2","#FFF0C2","#CFEBFF","#D7F3E3","#EADCFF","#FFDCCB"];

function online(){ return B.visible().filter(function(p){ return B.totalStock(p)>0; }); }
function firstIn(cat, theme){
  var l=online().filter(function(p){ return p.cat===cat && (!theme || p.themes.indexOf(theme)>-1); });
  if(!l.length) l=online().filter(function(p){return p.cat===cat;});
  return l[0];
}
function secHead(eyebrow,title,sub,link){
  return '<div class="sec-head rv"><div><span class="eyebrow">'+eyebrow+'</span><h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div>'+(link?'<a class="btn btn-line" href="'+link[0]+'">'+link[1]+' '+icon("arrow")+'</a>':'')+'</div>';
}

/* ================= HOME ================= */
B.route(/^\/$/, function(){
  var pf=firstIn("folyo-balon"), pt=firstIn("tabak-bardak"), pk=firstIn("konfeti")||firstIn("susler");
  var cats=B.CAT.categories.map(function(c,i){ var p=online().filter(function(x){return x.cat===c.id&&!x.images[0].bg;})[0]||firstIn(c.id); var n=B.visible().filter(function(x){return x.cat===c.id;}).length; if(!p||!n) return ""; return '<a class="cat rv" style="--d:'+i*.05+'s" href="#/magaza?cat='+c.id+'"><span class="circ" style="background:'+TINTC[i%6]+'"><img src="img/cat-'+c.id+'.webp?v=7" alt="" loading="lazy"></span><span>'+esc(c.name)+'<small>'+n+' ürün</small></span></a>'; }).join("");
  var pop=online().slice().sort(function(a,b){ return (a.id<b.id?-1:1); });
  var picks=["p001","p145","p146","p047","p038","p103","p111","p106"].map(function(id){return online().filter(function(p){return p.id===id;})[0];}).filter(Boolean);
  picks=picks.slice(0,8);
  var themes=B.CAT.themes.map(function(t,i){ var ps=online().filter(function(p){return p.themes.indexOf(t.id)>-1;}); ps.sort(function(a,b){return (a.images[0].bg?1:0)-(b.images[0].bg?1:0);}); var sn={},u=ps.filter(function(x){var k=x.images[0].src;if(sn[k])return false;sn[k]=1;return true;}); return {t:t,ps:u.length>=2?u:ps,n:ps.length}; }).filter(function(x){return x.ps.length>=2;}).slice(0,8)
   .map(function(x,i){ return '<a class="theme '+TINTS[i%6]+' rv" style="--d:'+(i%4)*.07+'s" href="#/magaza?tema='+x.t.id+'"><div class="imgs"><img src="'+x.ps[0].images[0].src+'" alt="" loading="lazy"><img src="'+x.ps[1].images[0].src+'" alt="" loading="lazy"></div><h3>'+esc(x.t.name)+'</h3><p>'+x.n+' ürün</p><span class="go">'+icon("arrow")+'</span></a>'; }).join("");
  var mq=["40 dk–2 saatte teslimat","Folyo balonlar","Lateks balonlar","Tabak & bardak","Mum & pasta süsleri","Konfeti & efekt","Banner & süsler","Kartla güvenli ödeme","Mersin içi hızlı teslimat"];
  var mqh=mq.map(function(s){return "<span>"+s+"</span>";}).join(""); mqh+=mqh;
  var scooter='<svg class="scoot" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="#17121A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="58" r="9" fill="#fff"/><circle cx="62" cy="58" r="9" fill="#fff"/><path d="M18 58h18l10-24h10M44 34l-4-8M56 34l4 24"/></g><rect x="26" y="44" width="22" height="14" rx="3" fill="#E40981"/><g transform="translate(34 14)"><path d="M10 0C4 0 1 5 1 10c0 6 5 10 9 11 4-1 9-5 9-11 0-5-3-10-9-10Z" fill="#FFE08A"/><path d="M10 21c-2 3 2 5 0 9" stroke="#17121A" stroke-width="1.5" fill="none"/></g></svg>';
  function bouquet(){
    var bs=[[200,112,66,78,"#E40981",0],[108,186,54,64,"#1F1A22",1],[294,186,54,64,"#E3A91F",2],[150,58,44,54,"#FFB3DA",3],[258,60,44,54,"#C10770",4],[62,110,34,42,"#FFD35C",5],[342,112,34,42,"#7FD0FF",6]];
    var str="",bal="";
    bs.forEach(function(b){ var cx=b[0],cy=b[1],rx=b[2],ry=b[3],c=b[4];
      var by=cy+ry; str+='<path d="M'+cx+' '+by+' C'+cx+' '+(by+70)+' 200 330 200 398" />';
      bal+='<g class="bb" style="--i:'+b[5]+'"><path d="M'+cx+' '+cy+' m'+(-rx)+' 0 a'+rx+' '+ry+' 0 1 1 '+(2*rx)+' 0 c0 '+(ry*.55)+' -'+(rx*.55)+' '+(ry*.95)+' -'+rx+' '+ry+' c-'+(rx*.45)+' -'+(ry*.05)+' -'+rx+' -'+(ry*.45)+' -'+rx+' -'+ry+'Z" fill="'+c+'"/><ellipse cx="'+(cx-rx*.38)+'" cy="'+(cy-ry*.38)+'" rx="'+(rx*.16)+'" ry="'+(ry*.3)+'" fill="#fff" opacity=".4" transform="rotate(25 '+(cx-rx*.38)+' '+(cy-ry*.38)+')"/><path d="M'+(cx-7)+' '+(by+9)+' l7 -9 l7 9Z" fill="'+c+'"/></g>';
    });
    return '<svg class="bouq" viewBox="0 0 400 470"><g class="strs" fill="none" stroke="#17121A" stroke-opacity=".45" stroke-width="2" stroke-linecap="round">'+str+'</g>'+bal
     +'<g><rect x="150" y="402" width="100" height="56" rx="8" fill="#E40981"/><rect x="190" y="402" width="20" height="56" fill="#FFE08A"/><rect x="143" y="392" width="114" height="18" rx="7" fill="#C10770"/><path d="M200 392c-30-30-52-12-34 0zM200 392c30-30 52-12 34 0z" fill="#FFE08A"/></g></svg>';
  }
  function confetti(){
    var cs=["#E40981","#FFC933","#4CB5F5","#17121A","#7DD3A8","#FFB3DA"],h="";
    for(var i=0;i<18;i++){ h+='<i class="cf" style="left:'+((i*37+11)%96)+'%;--c:'+cs[i%6]+';--t:'+(6+(i%5)*1.3)+'s;--dl:-'+((i*0.9)%7).toFixed(1)+'s;--w:'+(7+(i%3)*3)+'px"></i>'; }
    return '<div class="cfs">'+h+'</div>';
  }

  function heroScene(){
    function bal(c){return '<svg viewBox="0 0 40 60"><path d="M20 2C9 2 3 11 3 21c0 11 9 20 17 21 8-1 17-10 17-21C37 11 31 2 20 2Z" fill="'+c+'"/><ellipse cx="12" cy="14" rx="4" ry="7" fill="#fff" opacity=".42" transform="rotate(25 12 14)"/><path d="M15 44l5-5 5 5Z" fill="'+c+'"/><path d="M20 44c-3 5 3 8 0 14" stroke="#17121A" stroke-opacity=".45" fill="none" stroke-width="1.6"/></svg>';}
    function star(c){return '<svg viewBox="0 0 24 24"><path fill="'+c+'" d="M12 1.5l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.1 5.6 20.8l1.6-7.1L1.8 8.9l7.2-.8z"/></svg>';}
    function gift(c){return '<svg viewBox="0 0 50 50"><rect x="6" y="20" width="38" height="26" rx="4" fill="'+c+'"/><rect x="3" y="13" width="44" height="10" rx="3.5" fill="#17121A" opacity=".18"/><rect x="3" y="13" width="44" height="10" rx="3.5" fill="'+c+'"/><rect x="22" y="13" width="6" height="33" fill="#FFE08A"/><path d="M25 13C17 1 8 6 14 13zM25 13C33 1 42 6 36 13z" fill="#FFE08A"/></svg>';}
    function hat(c){return '<svg viewBox="0 0 50 58"><path d="M25 6L45 52H5Z" fill="'+c+'"/><path d="M17 30l16 0 4 9H13zM9 44h32l2 6H7z" fill="#fff" opacity=".55"/><circle cx="25" cy="6" r="5.5" fill="#FFC933"/></svg>';}
    function cup(c){return '<svg viewBox="0 0 50 60"><rect x="23" y="2" width="4" height="12" rx="2" fill="#4CB5F5"/><path d="M25 0c3 3 2 5 0 5s-3-2 0-5z" fill="#FFC933"/><path d="M8 28c0-9 7-14 17-14s17 5 17 14z" fill="#FFB3DA"/><circle cx="25" cy="13" r="3.4" fill="#FC0A8A"/><path d="M8 28h34l-5 26H13z" fill="'+c+'"/><path d="M17 28l2 26M25 28v26M33 28l-2 26" stroke="#fff" stroke-opacity=".45" stroke-width="2"/></svg>';}
    var P="#FC0A8A",V="#7A0BC0",Y="#FFC933",B="#4CB5F5";
    var items=[[bal(P),4,9,10,"a",5.2,0],[star(Y),20,2,6,"d",6.5,-2],[bal(B),35,3,10,"b",5.8,-1],[hat(V),53,9,10,"c",6.2,-3],
      [star(P),69,27,5,"a",7,-4,"x"],[gift(V),83,38,12,"b",6.4,-2],[cup(Y),62,29,9,"d",5.6,-1,"x"],[bal(V),88,20,9,"a",6.8,-5],[bal(Y),45,21,8,"c",5.4,-2,"x"],[star(B),10,33,5,"b",6,-3,"x"]];
    var fl=items.map(function(it){return '<span class="fl '+it[4]+(it[7]?' '+it[7]:'')+'" style="left:'+it[1]+'%;top:'+it[2]+'%;width:'+it[3]+'%;--t:'+it[5]+'s;--dl:'+it[6]+'s">'+it[0]+'</span>';}).join("");
    var strs='<g fill="none" stroke="#17121A" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"><path d="M22 30Q4 4 -6 -30"/><path d="M40 30Q30 -20 24 -64"/><path d="M58 30Q64 -10 64 -44"/><path d="M22 30Q-4 24 -26 20"/></g>';
    function ub(x,y,c){return '<use href="#pyb" x="'+x+'" y="'+y+'" width="36" height="54" style="color:'+c+'"/>';}
    var svg='<svg class="scene" viewBox="-40 -120 380 320" preserveAspectRatio="xMidYMax meet">'
     +'<defs><symbol id="pyb" viewBox="0 0 40 60"><path d="M20 2C9 2 3 11 3 21c0 11 9 20 17 21 8-1 17-10 17-21C37 11 31 2 20 2Z" fill="currentColor"/><ellipse cx="12" cy="14" rx="4" ry="7" fill="#fff" opacity=".42" transform="rotate(25 12 14)"/><path d="M15 44l5-5 5 5Z" fill="currentColor"/></symbol></defs>'
     +'<ellipse cx="150" cy="190" rx="130" ry="5" fill="#17121A" opacity=".12"/>'
     +'<path class="road" d="M-40 188H340"/>'
     +'<g class="spd"><path d="M-30 110h30"/><path d="M-38 132h40" style="--o:.12s"/><path d="M-26 154h26" style="--o:.24s"/></g>'
     +'<g class="ride">'
       +'<path class="beam" d="M236 80L340 52V108Z"/>'
       +'<g class="wheel"><circle cx="70" cy="160" r="26" fill="#17121A"/><circle cx="70" cy="160" r="15" fill="#fff"/><path d="M70 146v28M56 160h28M60 150l20 20M80 150l-20 20" stroke="#B9AEC2" stroke-width="2.6"/><circle cx="70" cy="160" r="4.5" fill="#17121A"/></g>'
       +'<g class="wheel"><circle cx="240" cy="160" r="26" fill="#17121A"/><circle cx="240" cy="160" r="15" fill="#fff"/><path d="M240 146v28M226 160h28M230 150l20 20M250 150l-20 20" stroke="#B9AEC2" stroke-width="2.6"/><circle cx="240" cy="160" r="4.5" fill="#17121A"/></g>'
       +'<g class="balls">'+strs+ub(-24,-70,P)+ub(6,-104,Y)+ub(46,-84,V)+ub(-44,-20,B)+'</g>'
       +'<rect x="150" y="142" width="74" height="13" rx="6" fill="#5E0899"/>'
       +'<path d="M38 150C34 112 62 96 100 96H150C168 96 176 110 180 128L184 152C130 164 70 162 38 150Z" fill="#7A0BC0"/>'
       +'<path d="M46 150C50 138 90 138 96 152" fill="none" stroke="#5E0899" stroke-width="5" stroke-linecap="round"/>'
       +'<path d="M188 150L196 84C197 76 214 76 216 86L228 150Z" fill="#7A0BC0"/>'
       +'<path d="M214 88L240 160" stroke="#17121A" stroke-width="7" stroke-linecap="round"/>'
       +'<path d="M218 150C226 128 256 128 264 150Z" fill="#5E0899"/>'
       +'<circle cx="222" cy="82" r="9" fill="#FFE08A" stroke="#17121A" stroke-width="2.2"/>'
       +'<path d="M206 88L212 66L228 60" fill="none" stroke="#17121A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
       +'<path d="M78 82C78 76 84 74 92 74H138C148 74 152 80 150 88L82 92Z" fill="#17121A"/>'
       +'<rect x="8" y="34" width="66" height="58" rx="9" fill="#FC0A8A"/><rect x="4" y="26" width="74" height="14" rx="6" fill="#D6077A"/>'
       +'<text x="41" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Poppins,Inter,Arial,sans-serif">Parti</text><text x="41" y="80" text-anchor="middle" font-size="14" font-weight="800" fill="#FFE08A" font-family="Poppins,Inter,Arial,sans-serif">Yolda</text>'
       +'<path d="M112 84L158 96L164 140" fill="none" stroke="#2A2230" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'
       +'<rect x="152" y="134" width="28" height="11" rx="5" fill="#17121A"/>'
       +'<path d="M98 88C94 64 98 46 112 40C124 36 134 44 134 58C134 72 132 82 128 90Z" fill="#FFC933"/>'
       +'<path d="M124 52Q170 52 226 62" fill="none" stroke="#FFC933" stroke-width="10" stroke-linecap="round"/><circle cx="228" cy="62" r="6" fill="#17121A"/>'
       +'<circle cx="124" cy="26" r="15" fill="#F4C7A1"/>'
       +'<path d="M108 28C108 10 122 6 134 10C142 13 142 24 140 28Z" fill="#FC0A8A"/><path d="M116 12C122 9 130 9 136 12" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>'
       +'<path d="M126 24H142V31C136 34 130 33 126 30Z" fill="#17121A" opacity=".88"/>'
     +'</g></svg>';
    return '<div class="fls">'+fl+'</div>'+svg
     +'<div class="eta-badge"><small>Teslimat</small><b>40 dk – 2 saat</b></div>';
  }
  function hp(id){return online().filter(function(p){return p.id===id;})[0];}
  function htile(id,cls,tint){var p=hp(id); if(!p) return ""; return '<a class="ht '+cls+'" style="--tn:'+tint+'" href="#/urun/'+(p.slug||p.id)+'"><img src="'+p.images[0].src+'" alt="'+esc(p.name)+'" loading="eager"><span>'+esc(p.name)+'</span></a>';}
  var heroL=htile("p001","a","#FFE3F2")+htile("p047","b","#CFEBFF");
  var heroR=htile("p145","a","#FFF0C2")+htile("p111","b","#D7F3E3");
  var colls=["orumcek","karlar","unicorn","fenerbahce","galatasaray","besiktas","miki","barbie","batman"].map(function(t,i){
    var x=(window.__SETS__||[]).filter(function(z){return z.theme===t&&z.size==="orta";})[0]; if(!x) return "";
    var it=setItems(x), tot=0, ims=[], bl=[];
    it.forEach(function(u){ tot+=B.lineTotal(u.v.price,u.q); if(u.p.id==="p145"||u.p.id==="p145k") bl.push(u.img.src); else if(!u.img.bg&&ims.indexOf(u.img.src)<0) ims.push(u.img.src); });
    bl.forEach(function(src){ if(ims.indexOf(src)<0) ims.push(src); });
    ims=ims.slice(0,4);
    if(ims.length<2) return "";
    return '<a class="coll rv" style="--d:'+(i%3)*.07+'s" href="#/paketler"><div class="cv" style="--c:'+x.bg+'"><div class="collage n'+ims.length+'">'+ims.map(function(src){return '<i><img src="'+src+'" alt="" loading="lazy"></i>';}).join("")+'</div></div><h3>'+esc(x.themeName)+'</h3><p><b>'+money(tot)+'</b><span> · ~'+x.guests+' kişilik</span></p></a>';
  }).join("");
  var collCss='<style>@media(max-width:700px){.colls.c3{grid-template-columns:repeat(3,1fr);gap:16px 8px}.colls.c3 .cv{padding:5px;border-radius:14px}.colls.c3 .collage{gap:4px}.colls.c3 h3{font-size:.92rem;line-height:1.2;margin:8px 2px 2px}.colls.c3 p{font-size:.92rem;margin:0 2px}.colls.c3 p span{display:none}}</style>';
  var html=''
  +'<section class="hero"><div class="wrap hero-grid"><div>'
  +'<span class="eyebrow">Mersin\'in parti malzemeleri mağazası</span>'
  +'<h1><span class="w"><i style="--i:0">Her kutlama,</i></span> <span class="w"><i style="--i:1"><em>balonlarla<svg viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M3 14C60 4 120 4 180 9s90 4 117-3"/></svg></em></i></span> <span class="w"><i style="--i:2">daha güzel.</i></span></h1>'
  +'<p class="lead">Balon, tabak, mum ve konfeti… Seçin, sepete atın, kartla güvenle ödeyin. Mersin içinde bölgeye göre 40 dakika ile 2 saat arasında kapınıza getirelim.</p>'
  +'<div class="hero-cta"><a class="btn btn-pink btn-lg" href="#/magaza">Alışverişe başla '+icon("arrow")+'</a><a class="btn btn-line btn-lg" href="#/paketler">Hazır koleksiyonlar</a></div>'
  +'<div class="hero-points"><span>'+icon("bolt")+'40 dk–2 saatte teslimat</span><span>'+icon("shield")+'Güvenli kart ödemesi</span><span>'+icon("gift")+'Kolay sipariş</span></div></div>'
  +'<div class="hero-art" aria-hidden="true"><div class="halo"></div>'+heroScene()
  +'</div></div></section>'
  +'<div class="marquee" aria-hidden="true"><div class="track">'+mqh+'</div></div>'
  +'<section class="sec"><div class="wrap">'+secHead("Kategoriler","Ne arıyorsunuz?","Tüm parti malzemeleri tek yerde.",["#/magaza","Tüm ürünler"])+'<div class="cat-row">'+cats+'</div></div></section>'
  +'<section class="sec sec-soft"><div class="wrap">'+secHead("Öne çıkanlar","Sepete atmaya hazır","Sık tercih edilen ürünlerden bir seçki.",["#/magaza","Hepsini gör"])+'<div class="grid">'+picks.map(ui.card).join("")+'</div></div></section>'
  +(colls?'<section class="sec"><div class="wrap">'+secHead("Hazır koleksiyonlar","Tek dokunuşla tüm parti","Tema seçin, boyutu seçin, tüm set sepete eklensin.",["#/paketler","Tüm koleksiyonlar"])+collCss+'<div class="colls c3">'+colls+'</div></div></section>':'')
  +'<section class="sec"><div class="wrap">'+secHead("Nasıl çalışır?","3 adımda kapınızda","Hiç zorlanmadan, birkaç dokunuşla.")
  +'<div class="how"><div class="step rv"><span class="n">1</span><div class="ic">'+icon("gift")+'</div><h3>Ürünleri seçin</h3><p>Balon, tabak, mum, konfeti… Beğendiklerinizi sepete atın.</p></div><div class="step rv" style="--d:.1s"><span class="n">2</span><div class="ic">'+icon("card")+'</div><h3>Kartla ödeyin</h3><p>Adresinizi yazın, güvenli ödeme sayfasında kartınızla ödeyin.</p></div><div class="step rv" style="--d:.2s"><span class="n">3</span><div class="ic">'+icon("truck")+'</div><h3>Kapınızda</h3><p>Siparişiniz hazırlanıp motokuryeyle Mersin içinde 1–2 saat içinde size ulaşır.</p></div></div>'
  +'<div class="route rv"><svg viewBox="0 0 1180 80" preserveAspectRatio="none"><path d="M0,40 C200,0 340,80 560,40 S 900,0 1180,40"/></svg>'+scooter+'</div></div></section>'
  +'<section class="sec sec-soft"><div class="wrap">'+secHead("Parti temaları","Her kutlamaya uygun","Temayı seçin, uyumlu ürünler karşınıza gelsin.")+'<div class="themes">'+themes+'</div></div></section>'
  +(function(){ var r=ui.reviews().slice(0,6); return r.length?'<section class="sec"><div class="wrap">'+secHead("Yorumlar","Müşterilerimiz ne diyor")+ui.revHtml(r)+'</div></section>':''; })()
  +'<section class="sec"><div class="wrap"><div class="trust rv"><div>'+icon("truck")+'<span><b>40 dk–2 saatte teslimat</b><p>Mersin içi, bölgeye göre 1–2 saat içinde kapınızda</p></span></div><div>'+icon("shield")+'<span><b>Güvenli ödeme</b><p>3D Secure ile kart ödemesi</p></span></div><div>'+icon("box")+'<span><b>Özenli paketleme</b><p>Balonlar şişmeden/hasarsız ulaşır</p></span></div><div>'+icon("chat")+'<span><b>Destek</b><p>Siparişiniz için yanınızdayız</p></span></div></div></div></section>'
  +'<section class="sec" style="padding-top:0"><div class="wrap"><div class="ring rv"><div><h2>Parti hazırlığı bu kadar kolay.</h2><p>Hazır koleksiyonlarla tek dokunuşta bütün parti malzemelerinizi sepete ekleyin.</p><a class="btn btn-white btn-lg" href="#/paketler">Koleksiyonlara göz at '+icon("arrow")+'</a></div><div class="art">'+(pf?'<div class="disc float"><img src="'+pf.images[0].src+'" alt=""></div>':'')+'</div></div></div></section>';
  return {html:html,title:"Balon & Parti Malzemeleri · Mersin 40 dk–2 saatte Teslimat"};
});

/* ================= SHOP ================= */
var PAGE=24;
B.route(/^\/magaza$/, function(m,q){
  var list=B.visible().slice();
  var cat=q.cat||"", alt=q.alt||"", tema=q.tema||"", s=(q.q||"").trim(), sort=q.sort||"", n=Number(q.n)||PAGE;
  if(cat) list=list.filter(function(p){return p.cat===cat;});
  if(cat&&alt) list=list.filter(function(p){return p.sub===alt;});
  if(tema) list=list.filter(function(p){return p.themes.indexOf(tema)>-1;});
  if(s){ var toks=B.trLower(s).split(/\s+/); list=list.filter(function(p){ return toks.every(function(t){return p._hay.indexOf(t)>-1;}); }); }
  var inStock=function(p){return B.totalStock(p)>0?0:1;};
  list.sort(function(a,b){
    if(sort==="artan") return B.prices(a).min-B.prices(b).min; if(sort==="azalan") return B.prices(b).min-B.prices(a).min; if(sort==="az") return a.name.localeCompare(b.name,"tr");
    return inStock(a)-inStock(b)|| (a.id<b.id?-1:1);
  });
  var total=list.length, shown=list.slice(0,n);
  function link(extra){ var o={cat:cat,alt:alt,tema:tema,q:s,sort:sort}; for(var k in extra) o[k]=extra[k]; var parts=[]; for(var k2 in o){ if(o[k2]) parts.push(k2+"="+encodeURIComponent(o[k2])); } return "#/magaza"+(parts.length?"?"+parts.join("&"):""); }
  var all=B.visible();
  var fcats='<a href="'+link({cat:"",alt:""})+'" class="'+(!cat?"on":"")+'">Tümü <small>'+all.length+'</small></a>'+B.CAT.categories.map(function(c){ var k=all.filter(function(p){return p.cat===c.id;}).length; return k?'<a href="'+link({cat:c.id,alt:""})+'" class="'+(cat===c.id?"on":"")+'">'+esc(c.name)+' <small>'+k+'</small></a>':""; }).join("");
  var fthemes=B.CAT.themes.map(function(t){ var k=all.filter(function(p){return p.themes.indexOf(t.id)>-1;}).length; return k?'<a href="'+link({tema:tema===t.id?"":t.id})+'" class="'+(tema===t.id?"on":"")+'">'+esc(t.name)+' <small>'+k+'</small></a>':""; }).join("");
  var chips='<div class="chips"><a href="'+link({cat:"",alt:""})+'" class="'+(!cat?"on":"")+'">Tümü</a>'+B.CAT.categories.map(function(c){return '<a href="'+link({cat:c.id,alt:""})+'" class="'+(cat===c.id?"on":"")+'">'+esc(c.name)+'</a>';}).join("")+'</div>';
  var subl=(cat&&B.CAT.subs&&B.CAT.subs[cat])||[], inCat=B.visible().filter(function(p){return p.cat===cat;});
  var subchips=subl.length?'<div class="subchips"><a href="'+link({alt:""})+'" class="'+(!alt?"on":"")+'">Hepsi <small>'+inCat.length+'</small></a>'+subl.map(function(c){var k=inCat.filter(function(p){return p.sub===c.id;}).length; return k?'<a href="'+link({alt:c.id})+'" class="'+(alt===c.id?"on":"")+'">'+esc(c.name)+' <small>'+k+'</small></a>':"";}).join("")+'</div>':"";
  var title=s?'“'+esc(s)+'” için sonuçlar':(cat?esc(B.catName[cat])+(alt&&subl.length?' · '+esc((subl.filter(function(c){return c.id===alt;})[0]||{name:''}).name):''):(tema?esc(B.themeName[tema]):"Tüm Ürünler"));
  var html='<div class="wrap"><div class="shop-head"><div class="crumbs"><a href="#/">Ana Sayfa</a><span class="sep">/</span><span>Mağaza</span></div><h1>'+title+'</h1><p>Seçin, sepete atın — Mersin içinde 40 dk–2 saat içinde kapınızda.</p></div>'+chips+subchips
  +'<div class="shop"><aside class="filters"><div class="fgroup"><h4>Kategoriler</h4>'+fcats+'</div><div class="fgroup"><h4>Parti temaları</h4>'+fthemes+'</div></aside><div>'
  +'<div class="toolbar"><span class="count">'+total+' ürün</span><select class="select" id="sort" aria-label="Sırala"><option value="">Önerilen sıralama</option><option value="artan"'+(sort==="artan"?" selected":"")+'>Fiyat: düşükten yükseğe</option><option value="azalan"'+(sort==="azalan"?" selected":"")+'>Fiyat: yüksekten düşüğe</option><option value="az"'+(sort==="az"?" selected":"")+'>Ada göre (A-Z)</option></select></div>'
  +(total?'<div class="grid">'+shown.map(ui.card).join("")+'</div>'+(total>n?'<div class="center" style="margin-top:44px"><a class="btn btn-line btn-lg" href="'+link({n:n+PAGE})+'">Daha fazla göster ('+(total-n)+')</a></div>':""):'<div class="empty"><h3>Sonuç bulunamadı</h3><p>Başka bir kelime deneyin veya kategorilere göz atın.</p><a class="btn btn-pink mt-s" href="#/magaza">Tüm ürünler</a></div>')
  +'</div></div></div>';
  return {html:html,title:title.replace(/&[^;]+;/g,""),after:function(){ var sel=$("#sort"); if(sel) sel.onchange=function(){ location.hash=link({sort:sel.value}).slice(1); }; var qi=$("#q"); if(qi) qi.value=s; }};
});

/* ================= PRODUCT ================= */
B.route(/^\/urun\/([\w-]+)$/, function(m){
  var p=B.bySlug[m[1]];
  if(!p||!p.online) return {html:'<div class="wrap"><div class="empty"><h3>Ürün bulunamadı</h3><p>Bu ürün şu anda satışta değil.</p><a class="btn btn-pink mt-s" href="#/magaza">Mağazaya dön</a></div></div>',title:"Ürün bulunamadı"};
  var first=p.variants.filter(function(v){return v.stock>0;})[0]||p.variants[0];
  var st={vid:first.id,img:0,qty:1};
  var rel=online().filter(function(x){return x.cat===p.cat&&x.id!==p.id;}).slice(0,4);
  var comp=ui.complements([p.id],4), prv=ui.reviews(p.id);
  var html='<div class="wrap"><div class="crumbs" style="padding-top:22px"><a href="#/">Ana Sayfa</a><span class="sep">/</span><a href="#/magaza?cat='+p.cat+'">'+esc(B.catName[p.cat])+'</a><span class="sep">/</span><span>'+esc(p.name)+'</span></div><div class="pdp" id="pdp"></div>'
  +(prv.length?'<section class="sec" id="revs" style="padding-top:20px">'+secHead("Yorumlar","Müşterilerimiz ne diyor")+ui.revHtml(prv)+'</section>':"")
  +(comp.length?'<section class="sec" style="padding-top:20px">'+secHead("Kutlamayı tamamlayın","Yanına iyi gider","Bu ürünle birlikte sık alınanlar.")+'<div class="grid">'+comp.map(ui.card).join("")+'</div></section>':"")
  +(rel.length?'<section class="sec" style="padding-top:20px">'+secHead("Aynı kategoriden","Bunlar da hoşunuza gidebilir")+'<div class="grid">'+rel.map(ui.card).join("")+'</div></section>':"")+'</div>';
  function qtyCards(v){
    var max=v.stock>0?v.stock:1, opts=[1,3,5,10].filter(function(q){return q<=max;});
    if(opts.length<2) return "";
    return '<div class="qcards" role="group" aria-label="Adet seçin">'+opts.map(function(q){return '<button type="button" data-q="'+q+'" class="'+(st.qty===q?"on":"")+'"><b>'+q+' adet</b><span>'+money(B.lineTotal(v.price,q))+'</span>'+(B.discRate(v.price,q)?'<em>%'+B.discRate(v.price,q)+' indirim</em>':'')+'</button>';}).join("")+'</div>';
  }
  function eta(){
    var D=C.delivery, n=new Date(), h=n.getHours()+n.getMinutes()/60, openNow=h>=D.open&&h<D.close-0.0;
    var win=D.window||"40 dk–2 saat";
    var cd=openNow?'<p class="etacd">Şimdi sipariş verin, <b>'+win+'</b> içinde kapınızda.</p>':'<p class="etacd">Şu an çalışma saati dışındayız; sipariş <b>yarın '+D.open+':00</b>\'dan itibaren '+win+' içinde teslim edilir.</p>';
    return '<div class="eta">'+cd+'<div class="etl"><div><i>1</i><b>Sipariş</b><span>Şimdi</span></div><div><i>2</i><b>Hazırlık</b><span>Özenle paketlenir</span></div><div><i>3</i><b>Teslim</b><span>'+win+'</span></div></div></div>';
  }
  function draw(){
    var v=B.variantOf(p,st.vid); var imgs=v.images.length?v.images:p.images; if(st.img>=imgs.length) st.img=0;
    var cur=imgs[st.img];
    var zones=C.delivery.zones.map(function(z){return z.name;}).join(", ");
    $("#pdp").innerHTML='<div class="gal"><div class="main"'+(cur.bg?' style="background:'+cur.bg+'"':"")+'><img id="pimg" src="'+cur.src+'" alt="'+esc(p.name)+'" style="'+(cur.bg?"mix-blend-mode:normal":"")+'"></div>'
    +(imgs.length>1?'<div class="thumbs">'+imgs.map(function(im,i){return '<button data-i="'+i+'" class="'+(i===st.img?"on":"")+'" aria-label="Görsel '+(i+1)+'"><img src="'+im.src+'" alt=""></button>';}).join("")+'</div>':"")+'</div>'
    +'<div class="pinfo"><span class="pill">'+esc(B.catName[p.cat])+'</span><h1 style="margin-top:12px">'+esc(p.name)+'</h1>'+(prv.length?'<button type="button" class="rate" onclick="document.getElementById(\'revs\').scrollIntoView({behavior:\'smooth\'})">'+ui.stars(prv.reduce(function(a,r){return a+(r.stars||5);},0)/prv.length)+' <span>'+prv.length+' yorum</span></button>':'')+'<div class="big-price">'+money(v.price)+'<small>KDV dahil</small></div>'+ui.stockLine(v)
    +ui.optsHtml(p,st.vid,st.pk)
    +qtyCards(v)
    +'<div class="buyrow"><div class="qty"><button data-m="-1" aria-label="Azalt">'+icon("minus")+'</button><b>'+st.qty+'</b><button data-m="1" aria-label="Arttır">'+icon("plus")+'</button></div><button class="btn btn-pink" id="padd" '+(v.stock<=0?"disabled":"")+'>'+icon("bag")+' Sepete ekle</button></div>'
    +ui.fdPdp(v,st.qty)
    +'<div class="buyrow" style="margin-top:12px"><button class="btn btn-ink btn-block" id="pbuy" '+(v.stock<=0?"disabled":"")+'>'+icon("bolt")+' Hemen satın al</button></div>'
    +(C.discount&&v.price>=C.discount.minPrice?'<p class="discnote"><b>Adet indirimi:</b> 2 adette %'+C.discount.p2+', 3 ve üzeri adette %'+C.discount.p3+' indirim'+(st.qty>1&&B.discRate(v.price,st.qty)?' — <u>uygulandı ✓</u>':'')+'</p>':'')
    +'<p class="shipnote">'+money(C.delivery.freeOver)+' üzeri ücretsiz teslimat &nbsp;·&nbsp; Güvenli ödeme</p>'
    +eta()
    +'<div class="tgrid"><div><b>40 dk–2 saat</b><span>Mersin içi teslimat</span></div><div><b>Güvenli</b><span>Kart ile ödeme</span></div><div><b>Özenle</b><span>Paketlenir</span></div><div><b>'+money(C.delivery.freeOver)+'+</b><span>Ücretsiz teslimat</span></div></div>'
    +'<div class="dbox">'+icon("truck")+'<div><b>Mersin içi 40 dk–2 saatte teslimat</b><p>'+esc(zones)+' ilçelerine teslimat. '+money(C.delivery.freeOver)+' üzeri ücretsiz.</p></div></div>'
    +'<div class="acc"><details open><summary>Ürün açıklaması '+icon("plus")+'</summary><div class="body"><p>'+esc(p.desc)+'</p><p>Ürün kodu: '+esc(v.sku)+'</p></div></details>'
    +'<details><summary>Teslimat '+icon("plus")+'</summary><div class="body"><p>Siparişiniz hazırlanıp kurye ile adresinize ulaştırılır. Teslimat yalnızca Mersin içindir; süre yoğunluğa ve adrese göre değişebilir. <a class="link" href="#/sayfa/teslimat">Ayrıntılar</a></p></div></details>'
    +'<details><summary>İade ve değişim '+icon("plus")+'</summary><div class="body"><p>Hijyen, kişiye özel ve şişirilmiş balon gibi ürünlerde yasal istisnalar uygulanır. <a class="link" href="#/sayfa/iade-ve-iptal">İade koşullarını okuyun</a></p></div></details></div></div>'
    $("#pdp").insertAdjacentHTML("beforeend",'<div class="buybar"><div class="bp">'+money(B.lineTotal(v.price,st.qty))+'<small>'+(st.qty>1?st.qty+' adet'+(B.discRate(v.price,st.qty)?' · %'+B.discRate(v.price,st.qty)+' indirim':''):'KDV dahil')+'</small></div><button class="btn btn-pink" id="padd2" '+(v.stock<=0?"disabled":"")+'>'+icon("bag")+' Sepete ekle</button></div>');
    $$(".thumbs button").forEach(function(b){ b.onclick=function(){ st.img=Number(b.dataset.i); draw(); }; });
    ui.bindOpts($("#pdp"),p,st,draw);
    $$("[data-m]").forEach(function(b){ b.onclick=function(){ st.qty=Math.max(1,Math.min(v.stock||1,st.qty+Number(b.dataset.m))); draw(); }; });
    $$("[data-q]").forEach(function(b){ b.onclick=function(){ st.qty=Number(b.dataset.q); draw(); }; });
    var add=$("#padd"); if(add) add.onclick=function(){ var k=ui.cartKey(p,st); if(!k) return; B.addToCart(p.id,k,st.qty); B.flyTo($("#pimg"),cur.src); B.toast("Sepete eklendi"); setTimeout(ui.openDrawer,650); };
    var add2=$("#padd2"); if(add2) add2.onclick=function(){ var k=ui.cartKey(p,st); if(!k) return; B.addToCart(p.id,k,st.qty); B.toast("Sepete eklendi"); setTimeout(ui.openDrawer,450); };
    var buy=$("#pbuy"); if(buy) buy.onclick=function(){ var k=ui.cartKey(p,st); if(!k) return; B.addToCart(p.id,k,st.qty); B.go("/odeme"); };
  }
  return {html:html,title:p.name,after:function(){ draw(); }};
});

/* ================= COLLECTIONS (themed ready sets, 4 sizes) ================= */
var GROUPS=["Tümü","Karakter","Kız","Erkek","Taraftar","Özel Gün","Şık","1 Yaş"];
var SIZES=[["mini","Mini"],["orta","Orta"],["buyuk","Büyük"],["mega","Mega"]];
var GEN=["p094","p111","p106","p029","p028","p105","p034"];
function setItems(s){
  var out=[]; (s.lines||[]).forEach(function(l){ var p=B.byId&&B.byId[l.p]; if(!p) p=(B.CAT.products||[]).filter(function(x){return x.id===l.p;})[0]; if(!p||!p.online) return; var v=B.variantOf(p,l.v), want=l.q; if(v&&v.stock<=0&&l.p==="p145k"){ var sp=B.byId.p145, sid="p145-v"+(parseInt(l.v.split("-v")[1],10)-1), sv=sp&&sp.variants.filter(function(x){return x.id===sid;})[0]; if(sv&&sv.stock>0){ p=sp; v=sv; want=l.q*100; } } if(!v||v.stock<=0) return; var q=Math.min(want,v.stock); var im=(v.images&&v.images[0])||p.images[0]; out.push({p:p,v:v,q:q,img:im}); });
  return out;
}
B.route(/^\/paketler$/, function(){
  var SETS=window.__SETS__||[], grp="Tümü", themes=[], sel={};
  SETS.forEach(function(s){ if(themes.indexOf(s.theme)<0) themes.push(s.theme); });
  var FIRST=["orumcek","karlar","unicorn","fenerbahce","galatasaray","besiktas"], rank=function(t){ var i=FIRST.indexOf(t); return i<0?FIRST.length:i; };
  themes.sort(function(a,b){ return rank(a)-rank(b); });
  function bySize(t,sz){ return SETS.filter(function(s){return s.theme===t&&s.size===sz;})[0]; }
  function cover(it){
    var ims=[]; it.forEach(function(x){ if(ims.length<4&&GEN.indexOf(x.p.id)<0&&x.p.id!=="p145"&&!x.img.bg&&ims.indexOf(x.img.src)<0) ims.push(x.img.src); });
    var bl=it.filter(function(x){return x.p.id==="p145";}); bl.forEach(function(x){ if(ims.length<4&&ims.indexOf(x.img.src)<0) ims.push(x.img.src); });
    ims=ims.slice(0,4);
    return '<div class="collage n'+ims.length+'">'+ims.map(function(src){return '<i><img src="'+src+'" alt="" loading="lazy"></i>';}).join("")+'</div>';
  }
  function card(t){
    var sz=sel[t]||"orta", s=bySize(t,sz)||bySize(t,"mini"); if(!s) return "";
    var it=setItems(s); if(it.length<3) return "";
    var tot=it.reduce(function(a,x){return a+B.lineTotal(x.v.price,x.q);},0), n=it.reduce(function(a,x){return a+x.q;},0);
    return '<article class="set" data-t="'+t+'"><div class="cv" style="--c:'+s.bg+'">'+cover(it)+'</div>'
    +'<h3>'+esc(s.name)+'</h3>'
    +'<div class="szchips">'+SIZES.map(function(z){ var ok=!!bySize(t,z[0]); return ok?'<button type="button" data-sz="'+z[0]+'" class="'+(z[0]===s.size?"on":"")+'">'+z[1]+'</button>':""; }).join("")+'</div>'
    +'<p>'+esc(s.blurb)+'</p>'
    +'<div class="set-pr"><span class="price">'+money(tot)+'</span><small>'+n+' parça · ~'+s.guests+' kişilik</small></div>'
    +'<details><summary>Set içeriği ('+it.length+' ürün) '+icon("plus")+'</summary><ul class="set-items">'+it.map(function(x){ var o=x.v.o?Object.keys(x.v.o).map(function(k){return x.v.o[k];}).join(" · "):(x.v.label||""); return '<li><img src="'+x.img.src+'" alt="" loading="lazy"><span><b>'+esc(x.p.name)+'</b>'+(o?'<small>'+esc(o)+'</small>':'')+'</span><em>× '+x.q+'</em></li>'; }).join("")+'</ul></details>'
    +'<button class="btn btn-pink btn-block" data-set="'+s.id+'">'+icon("bag")+' Tüm seti sepete ekle</button></article>';
  }
  function body(){
    var cards=themes.filter(function(t){ var s=bySize(t,"mini"); return s&&(grp==="Tümü"||s.group===grp); }).map(card).join("");
    return cards?'<div class="set-grid">'+cards+'</div>':'<div class="empty"><h3>Bu seçim için set yok</h3><a class="btn btn-pink mt-s" href="#/magaza">Tüm ürünler</a></div>';
  }
  var html='<div class="wrap"><div class="shop-head"><div class="crumbs"><a href="#/">Ana Sayfa</a><span class="sep">/</span><span>Koleksiyonlar</span></div><h1>Hazır parti koleksiyonları</h1><p>Her koleksiyon tek bir temadan oluşur. Boyutu seçin (Mini, Orta, Büyük, Mega), tek dokunuşla sepete ekleyin; sepette dilediğiniz gibi değiştirebilirsiniz.</p></div>'
  +'<div class="agechips" id="agechips">'+GROUPS.map(function(g){return '<button type="button" data-g="'+g+'" class="'+(g==="Tümü"?"on":"")+'">'+g+'</button>';}).join("")+'</div>'
  +'<div id="sets">'+body()+'</div><div style="height:80px"></div></div>';
  return {html:html,title:"Hazır Parti Koleksiyonları",after:function(){
    function bind(){
      $$("[data-set]").forEach(function(b){ b.onclick=function(){ var s=SETS.filter(function(x){return x.id===b.dataset.set;})[0]; var it=setItems(s); it.forEach(function(x){ B.addToCart(x.p.id,x.v.id,x.q); }); B.toast("Set sepete eklendi ("+it.length+" ürün)"); setTimeout(ui.openDrawer,500); }; });
      $$("[data-sz]").forEach(function(b){ b.onclick=function(){ var art=b.closest(".set"), t=art.dataset.t; sel[t]=b.dataset.sz; var open=art.querySelector("details").open; var tmp=document.createElement("div"); tmp.innerHTML=card(t); var n=tmp.firstChild; if(open) n.querySelector("details").open=true; art.parentNode.replaceChild(n,art); bind(); }; });
    }
    $$("[data-g]").forEach(function(b){ b.onclick=function(){ grp=b.dataset.g; $$("[data-g]").forEach(function(x){x.classList.toggle("on",x===b);}); $("#sets").innerHTML=body(); bind(); }; });
    bind();
  }};
});

/* ================= CHECKOUT ================= */
function slots(){
  var out=[]; var d=new Date(); var h=d.getHours()+ (d.getMinutes()>0?2:1);
  for(var x=Math.max(h,9); x<=21; x++){ out.push("Bugün "+("0"+x).slice(-2)+":00 – "+("0"+(x+1)).slice(-2)+":00"); }
  ["10:00","12:00","14:00","16:00"].forEach(function(t,i){ var e=("0"+(parseInt(t)+2)).slice(-2)+":00"; out.push("Yarın "+t+" – "+e); });
  return out;
}
B.route(/^\/odeme$/, function(){
  var lines=B.cartLines();
  if(!lines.length) return {html:'<div class="wrap"><div class="empty"><h3>Sepetiniz boş</h3><p>Ödeme için önce ürün ekleyin.</p><a class="btn btn-pink mt-s" href="#/magaza">Alışverişe başla</a></div></div>',title:"Ödeme"};
  var sub=B.subtotal(); var saved=B.lsGet("beso_cust",{});
  var zopts='<option value="">İlçe seçin</option>'+C.delivery.zones.map(function(z){return '<option value="'+z.id+'"'+(saved.zone===z.id?" selected":"")+'>'+esc(z.name)+'</option>';}).join("");
  var sl=slots(); var slopts=sl.map(function(s){return '<option>'+s+'</option>';}).join("");
  function fld(id,label,type,ph,val,extra){ return '<div class="fld" data-f="'+id+'"><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" type="'+type+'" placeholder="'+(ph||"")+'" value="'+esc(val||"")+'" '+(extra||"")+'><div class="msg"></div></div>'; }
  var sumLines=lines.map(function(l){ var im=l.v.images[0]||l.p.images[0]; return '<div class="sline"><div class="t"><img src="'+im.src+'" alt=""><b>'+l.qty+'</b></div><div><div class="nm">'+esc(l.p.name)+'</div>'+(l.label?'<div class="v">'+esc(l.label)+'</div>':"")+'</div><div class="p">'+(l.off?'<s>'+money(l.full)+'</s> ':'')+money(l.line)+'</div></div>'; }).join("");
  var html='<div class="wrap"><div class="co"><form id="coForm" novalidate><div class="crumbs"><a href="#/">Ana Sayfa</a><span class="sep">/</span><span>Ödeme</span></div><h1>Siparişi tamamla</h1>'
  +'<div class="cobox"><h2><span class="n">1</span>İletişim bilgileri</h2><div class="form"><div class="f2">'+fld("ad","Ad Soyad","text","Adınız Soyadınız",saved.ad,'autocomplete="name"')+fld("tel","Telefon","tel","05XX XXX XX XX",saved.tel,'autocomplete="tel" inputmode="tel"')+'</div>'+fld("mail","E-posta <em>(sipariş bilgilendirmesi için)</em>","email","ornek@mail.com",saved.mail,'autocomplete="email"')+'</div></div>'
  +'<div class="cobox"><h2><span class="n">2</span>Teslimat adresi (Mersin)</h2><div class="form"><div class="fld" data-f="zone"><label for="zone">İlçe</label><select id="zone">'+zopts+'</select><div class="msg"></div></div>'+fld("hood","Mahalle","text","Mahalle adı",saved.hood)+'<div class="fld" data-f="addr"><label for="addr">Açık adres</label><textarea id="addr" placeholder="Cadde / sokak, bina no, daire no, kat…">'+esc(saved.addr||"")+'</textarea><div class="msg"></div></div>'
  +'<div class="fld"><label for="note">Kurye / hediye notu <em>(isteğe bağlı)</em></label><input id="note" type="text" placeholder="Örn: Zili çalmayın, kapıya bırakın"></div>'
  +'<div class="radios" id="modes"><label class="radio on"><input type="radio" name="mode" value="now" checked><span class="rb"></span><span><b>Hemen teslimat</b><small>40 dk–2 saat içinde, bölgeye göre</small></span></label><label class="radio"><input type="radio" name="mode" value="slot"><span class="rb"></span><span><b>Saat seçerek teslimat</b><small>İstediğiniz zaman aralığında</small></span></label></div>'
  +'<div class="fld hide" id="slotBox"><label for="slot">Teslimat zamanı</label><select id="slot">'+slopts+'</select></div></div></div>'
  +'<div class="cobox"><h2><span class="n">3</span>Ödeme</h2><div class="radios"><label class="radio on"><input type="radio" name="pay" checked><span class="rb"></span><span><b>Kredi / banka kartı</b><small>3D Secure ile güvenli ödeme sayfasında ödenir</small></span><span class="rt">'+icon("card")+'</span></label></div><div class="paybadge co"><img src="img/iyzico-ile-ode.svg" alt="iyzico ile Öde" height="44"><img src="img/pay-band.svg" alt="Mastercard, Visa ve diğer kartlar" height="34"></div>'
  +'<div class="secure">'+icon("lock")+'<span>Kart bilgileriniz bu sitede girilmez ve saklanmaz; lisanslı ödeme kuruluşunun güvenli sayfasında alınır.</span></div><div class="cards-logos"><span>VISA</span><span>MASTERCARD</span><span>TROY</span></div>'
  +(C.demo?'<p class="doc" style="padding:14px 0 0"><span class="ph">DEMO:</span> Bu sürümde gerçek ödeme alınmaz; “Siparişi onayla” butonu siparişi simüle eder.</p>':'')+'</div>'
  +'<div class="cobox"><div class="form"><label class="chk" data-f="c1"><input type="checkbox" id="c1"><span><a href="#/sayfa/on-bilgilendirme" target="_blank">Ön Bilgilendirme Formu</a>\'nu ve <a href="#/sayfa/mesafeli-satis-sozlesmesi" target="_blank">Mesafeli Satış Sözleşmesi</a>\'ni okudum, onaylıyorum.</span></label><label class="chk" data-f="c2"><input type="checkbox" id="c2"><span><a href="#/sayfa/gizlilik-ve-kvkk" target="_blank">Kişisel Verilerin Korunması Aydınlatma Metni</a>\'ni okudum.</span></label></div></div>'
  +'<button class="btn btn-pink btn-lg btn-block" id="submitBtn" type="submit">'+icon("lock")+' <span id="submitTxt">Siparişi onayla</span></button></form>'
  +'<aside class="summary"><h2>Sipariş özeti</h2>'+sumLines+'<div class="sumrows"><div><span>Ara toplam</span><span id="rSub">'+money(sub)+'</span></div><div><span>Teslimat</span><span id="rFee">İlçe seçin</span></div><div class="tt"><span>Toplam</span><span id="rTot">'+money(sub)+'</span></div></div>'+ui.fdCo(sub)+'<div class="secure">'+icon("clock")+'<span>Mersin içi 40 dk–2 saatte teslimat</span></div></aside></div></div>';
  return {html:html,title:"Ödeme",after:function(){
    var form=$("#coForm"), zone=$("#zone");
    function fee(){ var f=B.deliveryFee(zone.value,sub); $("#rFee").textContent=f===null?"İlçe seçin":(f===0?"Ücretsiz":money(f)); $("#rTot").textContent=money(sub+(f||0)); return f; }
    zone.onchange=fee; fee();
    $$("#modes .radio").forEach(function(r){ r.onclick=function(){ $$("#modes .radio").forEach(function(x){x.classList.remove("on");}); r.classList.add("on"); r.querySelector("input").checked=true; $("#slotBox").classList.toggle("hide", r.querySelector("input").value!=="slot"); }; });
    function err(id,msg){ var f=form.querySelector('[data-f="'+id+'"]'); if(!f) return; f.classList.add("err"); var m=f.querySelector(".msg"); if(m) m.textContent=msg; }
    $$("input,select,textarea",form).forEach(function(i){ i.addEventListener("input",function(){ var f=i.closest("[data-f]"); if(f) f.classList.remove("err"); }); });
    form.onsubmit=function(e){
      e.preventDefault(); $$(".err",form).forEach(function(x){x.classList.remove("err");}); var bad=null;
      var ad=$("#ad").value.trim(), tel=$("#tel").value.replace(/[\s()-]/g,""), mail=$("#mail").value.trim(), hood=$("#hood").value.trim(), addr=$("#addr").value.trim();
      if(ad.length<3){ err("ad","Adınızı ve soyadınızı yazın"); bad=bad||"ad"; }
      if(!/^(\+?90|0)?5\d{9}$/.test(tel)){ err("tel","Geçerli bir cep telefonu yazın (05XX…)"); bad=bad||"tel"; }
      if(!/^\S+@\S+\.\S+$/.test(mail)){ err("mail","Geçerli bir e-posta yazın"); bad=bad||"mail"; }
      if(!zone.value){ err("zone","İlçe seçin"); bad=bad||"zone"; }
      if(hood.length<2){ err("hood","Mahalleyi yazın"); bad=bad||"hood"; }
      if(addr.length<8){ err("addr","Açık adresi eksiksiz yazın"); bad=bad||"addr"; }
      if(!$("#c1").checked){ err("c1",""); bad=bad||"c1"; }
      if(!$("#c2").checked){ err("c2",""); bad=bad||"c2"; }
      if(bad){ var el=form.querySelector('[data-f="'+bad+'"]'); if(el) el.scrollIntoView({behavior:"smooth",block:"center"}); B.toast("Lütfen işaretli alanları kontrol edin"); return; }
      var f=fee(); var mode=form.querySelector('input[name="mode"]:checked').value;
      B.lsSet("beso_cust",{ad:ad,tel:$("#tel").value,mail:mail,zone:zone.value,hood:hood,addr:addr});
      var btn=$("#submitBtn"); btn.disabled=true; $("#submitTxt").textContent="Güvenli ödeme hazırlanıyor…";
      setTimeout(function(){
        var o=B.API.createOrder({lines:lines.map(function(l){return {name:l.p.name,variant:l.label,qty:l.qty,price:Math.round(l.line/l.qty*100)/100,img:(l.v.images[0]||l.p.images[0]).src};}),customer:{ad:ad,tel:$("#tel").value,mail:mail},address:hood+" Mah. "+addr,zone:B.zoneById(zone.value).name,note:$("#note").value.trim(),mode:mode==="slot"?$("#slot").value:"Hemen (40 dk–2 saat)",sub:sub,fee:f,total:sub+f});
        B.clearCart(); B.go("/siparis/"+o.no);
      },1400);
    };
  }};
});

/* ================= ORDER SUCCESS / TRACK ================= */
var STEPS=[["Sipariş alındı","check"],["Hazırlanıyor","gift"],["Yolda","truck"],["Teslim edildi","pin"]];
function statusIdx(o){ if(!o.demo) return {alindi:0,hazirlaniyor:1,yolda:2,teslim:3}[o.status]||0; var min=(Date.now()-new Date(o.created).getTime())/60000; return min<2?0:(min<12?1:(min<40?2:3)); }
function timeline(o){ var i=statusIdx(o); return '<div class="tl" style="--w:'+(i/3*75)+'%">'+STEPS.map(function(s,k){ return '<div class="'+(k<=i?"on ":"")+(k===i?"cur":"")+'"><i>'+icon(s[1])+'</i>'+s[0]+'</div>'; }).join("")+'</div>'; }
function orderBox(o){
  return '<div class="ordbox"><div class="sumrows" style="margin:0">'+o.lines.map(function(l){return '<div><span>'+l.qty+' × '+esc(l.name)+(l.variant?' ('+esc(l.variant)+')':'')+'</span><span>'+money(l.qty*l.price)+'</span></div>';}).join("")+'<div><span>Teslimat</span><span>'+(o.fee?money(o.fee):"Ücretsiz")+'</span></div><div class="tt"><span>Toplam</span><span>'+money(o.total)+'</span></div></div><p style="margin-top:18px"><b>Teslimat adresi:</b> '+esc(o.zone)+' — '+esc(o.address)+'<br><b>Teslimat zamanı:</b> '+esc(o.mode)+'</p></div>';
}
B.route(/^\/siparis\/([\w-]+)$/, function(m){
  var o=B.API.getOrder(m[1]);
  if(!o) return {html:'<div class="wrap"><div class="empty"><h3>Sipariş bulunamadı</h3><a class="btn btn-pink mt-s" href="#/siparis-takip">Sipariş takibi</a></div></div>',title:"Sipariş"};
  var html='<div class="wrap"><div class="done"><svg class="tick" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><path d="M28 52l16 16 28-32"/></svg><h1>Siparişiniz alındı!</h1><p>Teşekkür ederiz. Siparişiniz hazırlanıyor ve en kısa sürede yola çıkacak.</p><div class="no">'+esc(o.no)+'</div>'+(o.demo?'<p><span class="pill">DEMO sipariş — gerçek değildir</span></p>':'<p>Onay bilgisi '+esc(o.customer.mail)+' adresine gönderildi.</p>')+timeline(o)+orderBox(o)+'<div class="hero-cta" style="justify-content:center;margin-top:30px"><a class="btn btn-pink" href="#/magaza">Alışverişe devam et</a><a class="btn btn-line" href="#/siparis-takip">Sipariş takibi</a></div></div></div>';
  return {html:html,title:"Sipariş alındı",after:function(){ B.confetti(); }};
});
B.route(/^\/siparis-takip$/, function(m,q){
  var o=q.no?B.API.getOrder(q.no):null;
  var html='<div class="wrap"><div class="doc"><h1>Sipariş takibi</h1><p class="upd">Sipariş numaranızı girerek durumunu görün.</p><form id="trk" class="form" style="grid-template-columns:1fr auto;align-items:end;gap:14px"><div class="fld"><label for="no">Sipariş numarası</label><input id="no" placeholder="BG-241201-1234" value="'+esc(q.no||"")+'"></div><button class="btn btn-pink" type="submit">Sorgula</button></form>'
  +(q.no&&!o?'<p style="margin-top:22px;color:#DC2626;font-weight:700">Bu numarayla sipariş bulunamadı. Numarayı kontrol edin.</p>':"")
  +(o?'<div style="margin-top:30px"><h2>'+esc(o.no)+'</h2>'+timeline(o)+orderBox(o)+'</div>':"")+'</div></div>';
  return {html:html,title:"Sipariş takibi",after:function(){ var f=$("#trk"); if(f) f.onsubmit=function(e){ e.preventDefault(); B.go("/siparis-takip",{no:$("#no").value.trim()}); }; }};
});

/* ================= STATIC PAGES ================= */
B.route(/^\/sayfa\/([\w-]+)$/, function(m){
  var pg=window.PAGES&&window.PAGES[m[1]];
  if(!pg) return {html:'<div class="wrap"><div class="empty"><h3>Sayfa bulunamadı</h3><a class="btn btn-pink mt-s" href="#/">Ana sayfa</a></div></div>',title:"Sayfa bulunamadı"};
  return {html:'<div class="wrap"><div class="doc"><div class="crumbs"><a href="#/">Ana Sayfa</a><span class="sep">/</span><span>'+esc(pg.title)+'</span></div><h1>'+esc(pg.title)+'</h1>'+(pg.upd?'<p class="upd">Son güncelleme: '+pg.upd+'</p>':"")+pg.html()+'</div></div>',title:pg.title};
});

/* fallback 404 (must be last) */
B.route(/.*/, function(){ return {html:'<div class="wrap"><div class="empty"><h3>Sayfa bulunamadı</h3><a class="btn btn-pink mt-s" href="#/">Ana sayfaya dön</a></div></div>',title:"Bulunamadı"}; });
})();
