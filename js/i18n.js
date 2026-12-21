/* i18n: Turkish is the base language. English is applied by translating the rendered DOM. */
(function(){
"use strict";
var EN=window.__EN__; if(!EN) return;
var LANG="tr"; try{ LANG=localStorage.getItem("py_lang")==="en"?"en":"tr"; }catch(e){}
window.LANG=LANG;
document.documentElement.lang=LANG;
function setLang(l){ try{ localStorage.setItem("py_lang",l); }catch(e){} location.reload(); }
window.setLang=setLang;

var UI=EN.ui, W=EN.w;
function word(x){ return Object.prototype.hasOwnProperty.call(W,x)?W[x]:null; }
function colors(s){ return s.split(" ve ").map(function(c){ var w=word(c); return w===null?c:w; }).join(" and "); }
function lab(s){
  if(/^[\d\s.,\/xX-]*$/.test(s)) return null;
  var parts=s.split(" · "), out=[], hit=false;
  for(var i=0;i<parts.length;i++){
    var p=parts[i], w=word(p);
    if(w===null){
      var sub=p.split("-"), ok=sub.length>1, o2=[];
      if(ok){ for(var j=0;j<sub.length;j++){ var ww=word(sub[j]); if(ww===null&&!/^[A-Za-z0-9]{1,3}$/.test(sub[j])){ ok=false;break } o2.push(ww===null?sub[j]:ww); } }
      if(ok){ out.push(o2.join("-")); hit=true; }
      else if(/^[A-Za-z0-9ÇĞİÖŞÜ]{1,3}$/.test(p)||/^[\d.,]+$/.test(p)) out.push(p);
      else return null;
    } else { out.push(w); hit=true; }
  }
  return hit?out.join(" · "):null;
}
var RULES=[
 [/^🚚 ([\d.]+ ₺) ve üzeri siparişte teslimat$/, function(m){return "🚚 Delivery on orders over "+m[1]+" is"}],
 [/^ÜCRETSİZ$/, function(){return "FREE"}],
 [/^🚚 Ücretsiz teslimata$/, function(){return "🚚 Only"}],
 [/^kaldı\.?$/, function(){return "left for free delivery"}],
 [/^🎉 Tebrikler! Teslimatın$/, function(){return "🎉 Congratulations! Your delivery is"}],
 [/^🚚 Bunu eklersen ücretsiz teslimata$/, function(){return "🚚 Add this and you are only"}],
 [/^kalır$/, function(){return "away from free delivery"}],
 [/^✅ Bunu eklersen teslimat$/, function(){return "✅ Add this and delivery"}],
 [/^ücretsiz olur!$/, function(){return "is free!"}],
 [/^([\d.]+ ₺) ve üzeri siparişte ([\d.]+ ₺) teslimat ücreti yok\.$/, function(m){return "No "+m[2]+" delivery fee on orders over "+m[1]+"."}],
 [/^([\d.]+ ₺) teslimat ücretini ödemiyorsun\.$/, function(m){return "You don't pay the "+m[1]+" delivery fee."}],
 [/^Bunlardan birini ekle, teslimat ücretsiz olsun$/, function(){return "Add one of these for free delivery"}],
 [/^Ürün ekle$/, function(){return "Add items"}],
 [/^(\d+) ürün$/, function(m){return m[1]+(m[1]==="1"?" item":" items")}],
 [/^(\d+) adet$/, function(m){return m[1]+" pcs"}],
 [/^(\d+) parça · ~(\d+) kişilik$/, function(m){return m[1]+" pieces · ~"+m[2]+" people"}],
 [/^Sepetim \((\d+)\)$/, function(m){return "My cart ("+m[1]+")"}],
 [/^Set içeriği \((\d+) ürün\) ?$/, function(m){return "Set contents ("+m[1]+" items)"}],
 [/^Daha fazla göster \((\d+)\)$/, function(m){return "Show more ("+m[1]+")"}],
 [/^Sepete ekle: (.+)$/, function(m){var n=T(m[1]);return "Add to cart: "+(n||m[1])}],
 [/^Set sepete eklendi \((\d+) ürün\)$/, function(m){return "Set added to cart ("+m[1]+" items)"}],
 [/^(Bugün|Yarın) (.+)$/, function(m){return (m[1]==="Bugün"?"Today ":"Tomorrow ")+m[2]}],
 [/^yarın (\d+:\d+)$/, function(m){return "tomorrow "+m[1]}],
 [/^Ürün kodu: (.+)$/, function(m){return "Product code: "+m[1]}],
 [/^%(\d+) ad.*$/, function(m){return m[1]+"% quantity discount"}],
 [/^2 adette %(\d+), 3 ve üzeri adette %(\d+) indirim\s*(—)?\s*$/, function(m){return "Buy 2: "+m[1]+"% off, buy 3 or more: "+m[2]+"% off"+(m[3]?" —":"")}],
 [/^(Mini|Orta|Büyük|Mega): (\d+\+\d+) balon \((.+)\)\. Sadece bu temaya ait ürünler\.$/, function(m){return EN.z[m[1]]+": "+m[2]+" balloons ("+colors(m[3])+"). Only products from this theme."}],
 [/^(Mini|Orta|Büyük|Mega): 100'lü (\d+) paket balon \((.+)\)\. Sadece bu temaya ait ürünler\.$/, function(m){return EN.z[m[1]]+": "+m[2]+" packs of 100 balloons ("+colors(m[3])+"). Only products from this theme."}]
];
var HO=Object.prototype.hasOwnProperty;
function T(s){
  var ks=["ui","n","c","t","sub","s","d","z"];
  for(var k=0;k<ks.length;k++){ var o=EN[ks[k]]; if(HO.call(o,s)) return o[s]; }
  for(var i=0;i<RULES.length;i++){ var m=RULES[i][0].exec(s); if(m) return RULES[i][1](m); }
  return lab(s);
}
function tx(v){
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(v); if(!m||!m[2]) return null;
  var core=m[2].replace(/\s+/g," "), r=T(core);
  return (r===null||r===undefined)?null:m[1]+r+m[3];
}
var ATTRS=["placeholder","aria-label","title","alt"];
function doNode(n){
  if(n.nodeType===3){
    var p=n.parentNode; if(!p||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName)) return;
    if(n.__en===n.nodeValue) return;
    var r=tx(n.nodeValue); if(r!==null&&r!==n.nodeValue){ n.nodeValue=r; n.__en=r; }
  } else if(n.nodeType===1){
    if(/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.nodeName)) return;
    for(var i=0;i<ATTRS.length;i++){ var a=ATTRS[i]; if(n.hasAttribute(a)){ var v=n.getAttribute(a), r2=tx(v); if(r2!==null&&r2!==v) n.setAttribute(a,r2); } }
    if(n.tagName==="OPTION"&&!n.firstElementChild){ /* text handled by text walker */ }
    for(var c=n.firstChild;c;c=c.nextSibling) doNode(c);
  }
}
function switcher(){
  var tg=document.getElementById("langSw"); if(tg) return;
  var box=document.querySelector(".hdr-actions"); if(!box) return;
  var d=document.createElement("div"); d.className="langsw"; d.id="langSw"; d.setAttribute("role","group"); d.setAttribute("aria-label","Language / Dil");
  d.innerHTML='<button type="button" data-l="tr" aria-pressed="'+(LANG==="tr")+'">TR</button><button type="button" data-l="en" aria-pressed="'+(LANG==="en")+'">EN</button>';
  d.addEventListener("click",function(e){ var b=e.target.closest("button[data-l]"); if(b&&b.dataset.l!==LANG) setLang(b.dataset.l); });
  box.insertBefore(d,box.firstChild);
  var mt=document.querySelector(".mnav-top");
  if(mt&&!document.getElementById("langSw2")){ var d2=d.cloneNode(true); d2.id="langSw2"; d2.className="langsw lg"; d2.addEventListener("click",function(e){ var b=e.target.closest("button[data-l]"); if(b&&b.dataset.l!==LANG) setLang(b.dataset.l); }); mt.insertBefore(d2,mt.lastElementChild); }
}
var busy=false, pend=false;
function run(){
  switcher();
  if(LANG!=="en") return;
  doNode(document.body);
  var t=document.title, r=tx(t); if(r&&r!==t) document.title=r;
}
function init(){
  switcher();
  if(LANG!=="en") { new MutationObserver(function(){ switcher(); }).observe(document.body,{childList:true,subtree:true}); return; }
  var meta=document.querySelector('meta[name="description"]');
  if(meta) meta.setAttribute("content","Fast delivery in Mersin in 40 min–2 hours: foil balloons, latex balloons, plates, cups, candles, confetti and party supplies. Secure card payment.");
  document.title="Balloons & Party Supplies · Mersin Delivery in 40 min–2 hours · Parti Yolda";
  var mo=new MutationObserver(function(muts){
    if(busy) return; busy=true;
    try{
      switcher();
      muts.forEach(function(m){
        if(m.type==="characterData"){ doNode(m.target); }
        else if(m.type==="attributes"){ doNode(m.target); }
        else m.addedNodes.forEach(function(n){ doNode(n); });
      });
      var t=document.title, r=tx(t); if(r&&r!==t) document.title=r;
    } finally { busy=false; }
  });
  var ti=document.querySelector("title"); if(ti) new MutationObserver(function(){ var t=document.title, r=tx(t); if(r&&r!==t) document.title=r; }).observe(ti,{childList:true,characterData:true,subtree:true});
  mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  run();
}
if(document.body) init(); else document.addEventListener("DOMContentLoaded",init);
})();
