/* Parti Yolda — Microsoft Clarity (ısı haritası + oturum kaydı + AI özetleri).
   KVKK: yalnızca ziyaretçi "Kabul et" derse yüklenir. Proje kimliği config.js veya yönetim panelinden gelir. */
(function(){
var C=window.CFG||{}, B=window.B, ID=(C.clarity||"").trim(), K="beso_consent";
if(!ID) return;
function get(){ try{return localStorage.getItem(K);}catch(e){return null;} }
function put(v){ try{localStorage.setItem(K,v);}catch(e){} }
var loaded=false;
function load(){
  if(loaded) return; loaded=true;
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",ID);
  window.clarity("consent");
  // Huni olayları: sepete ekleme ve sipariş
  if(B){
    var add=B.addToCart; B.addToCart=function(pid,vid,qty){ var r=add.apply(this,arguments); try{ var p=B.byId[pid]; window.clarity("event","sepete_ekle"); if(p) window.clarity("set","son_urun",p.name); }catch(e){} return r; };
    if(B.API&&B.API.createOrder){ var co=B.API.createOrder; B.API.createOrder=function(o){ var r=co.apply(this,arguments); try{ window.clarity("event","siparis"); window.clarity("set","sepet_tutari",String(Math.round((o&&o.total)||0))); }catch(e){} return r; }; }
  }
  var lastRoute="";
  window.addEventListener("hashchange",function(){ var h=location.hash.split("?")[0]; if(h===lastRoute)return; lastRoute=h; try{ window.clarity("set","sayfa",h.replace(/^#\//,"")||"anasayfa"); }catch(e){} });
}
function banner(){
  var d=document.createElement("div"); d.className="consent"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","Çerez tercihi");
  d.innerHTML='<p><b>Sitemizi sizin için geliştiriyoruz.</b> Sayfaların nasıl kullanıldığını anlamak için Microsoft Clarity ile anonim kullanım analizi yapmak istiyoruz. Form alanlarına yazdıklarınız kaydedilmez. <a href="#/sayfa/cerez-politikasi">Çerez politikası</a></p><div class="cbtn"><button type="button" class="btn btn-line" data-c="no">Reddet</button><button type="button" class="btn btn-pink" data-c="yes">Kabul et</button></div>';
  d.addEventListener("click",function(e){ var b=e.target.closest("[data-c]"); if(!b) return; put(b.dataset.c==="yes"?"yes":"no"); if(b.dataset.c==="yes") load(); d.remove(); });
  document.body.appendChild(d);
}
var st=get();
if(st==="yes") load(); else if(st!=="no") (document.readyState==="loading"?document.addEventListener("DOMContentLoaded",banner):banner());
window.besoConsentReset=function(){ put(""); location.reload(); };
})();
