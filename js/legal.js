/* Static / policy pages (Turkish). Company fields come from CFG.company; highlighted yellow = fill in. */
(function(){
"use strict";
var C=window.CFG, co=C.company, B=window.B;
function ph(s){ return /^\[/.test(s)?'<span class="ph">'+s+'</span>':s; }
var firm=ph(co.unvan), brand=C.brand;
var zones=C.delivery.zones.map(function(z){return z.name;}).join(", ");
var UPD="[Yayın tarihi]";
function faqItem(q,a){ return '<details><summary>'+q+B.icon("plus")+'</summary><div class="a">'+a+'</div></details>'; }

window.PAGES={
"hakkimizda":{title:"Hakkımızda",html:function(){return ''
+'<p><b>'+brand+'</b>, Mersin\'de doğum günü, baby shower, söz, nişan, mezuniyet ve her türlü kutlama için balon ve parti malzemeleri sunan bir mağazadır.</p>'
+'<h2>Neden '+brand+'?</h2><ul><li>Folyo ve lateks balonlar, tabak-bardak, mum, konfeti, banner ve daha fazlası tek yerde.</li><li>Mersin içi 40 dk–2 saatte teslimat (bölgeye göre).</li><li>Kolay sipariş: seç, sepete at, kartla öde.</li><li>Özenli paketleme.</li></ul>'
+'<h2>Satıcı bilgileri</h2><p>Ticari ünvan: '+firm+'<br>Vergi dairesi / no: '+ph(co.vergiDairesi)+' / '+ph(co.vergiNo)+'<br>Mersis no: '+ph(co.mersis)+'<br>Adres: '+ph(co.adres)+'<br>Telefon: '+ph(co.tel)+'<br>E-posta: '+ph(co.email)+'</p>';}},

"iletisim":{title:"İletişim",html:function(){
 var wa=B.ui.waHref("Merhaba, sipariş hakkında bilgi almak istiyorum.");
 return '<p>Sipariş, teslimat veya ürünlerle ilgili sorularınız için bize ulaşabilirsiniz.</p><div class="contact-grid">'
 +'<div class="cbox">'+B.icon("phone")+'<b>Telefon</b><p>'+ph(co.tel)+'</p></div>'
 +'<div class="cbox">'+B.icon("chat")+'<b>WhatsApp</b><p>'+(co.telRaw?'<a class="link" href="'+wa+'">Mesaj gönder</a>':ph('WhatsApp numarası eklenecek'))+'</p></div>'
 +'<div class="cbox">'+B.icon("mail")+'<b>E-posta</b><p>'+ph(co.email)+'</p></div>'
 +'<div class="cbox">'+B.icon("pin")+'<b>Adres</b><p>'+ph(co.adres)+'</p></div></div>'
 +'<h2>Çalışma saatleri</h2><p>'+ph(co.saat)+' (haftanın 7 günü — güncellenecek)</p>';}},

"teslimat":{title:"Teslimat Bilgileri",upd:UPD,html:function(){ var z=C.delivery.zones.map(function(x){return '<li>'+x.name+': '+x.fee+' ₺</li>';}).join(""); return ''
+'<h2>Teslimat bölgesi</h2><p>Teslimat yalnızca <b>Mersin il sınırları içinde</b> şu ilçelere yapılır: '+zones+'. Diğer bölgelere teslimat yapılamamaktadır.</p>'
+'<h2>Teslimat süresi</h2><p>Siparişler hazırlanıp kurye ile teslim edilir. Mersin içinde teslimat süresi bölgeye göre <b>yaklaşık 40 dk–2 saattir</b> (çalışma saatleri içinde verilen siparişlerde). Süre; hava durumu, trafik, adres uzaklığı, sipariş yoğunluğu ve ürün hazırlama süresine göre değişebilir. Gecikme olması hâlinde sizi bilgilendiririz.</p>'
+'<h2>Hizmet saatleri</h2><p>Siparişler '+ph(co.saat)+' saatleri arasında teslim edilir. Mesai dışında verilen siparişler ertesi gün ilk saatlerde hazırlanır veya seçtiğiniz zaman aralığında teslim edilir.</p>'
+'<h2>Teslimat ücreti</h2><p>Mersin içi teslimat ücreti sabit '+C.delivery.zones[0].fee+' ₺\'dir ve ödeme adımında toplamda görürsünüz. '+C.delivery.freeOver+' ₺ ve üzeri siparişlerde teslimat ücretsizdir.</p><ul>'+z+'</ul><p><small>'+ph('Ücretler örnektir, kesinleşince güncellenecek')+'</small></p>'
+'<h2>Teslimat sırasında</h2><ul><li>Lütfen adresi mahalle, sokak, bina ve daire numarasıyla eksiksiz yazın ve telefonunuza ulaşılabilir olun.</li><li>Alıcıya ulaşılamazsa kurye sizi arar; ulaşılamaması hâlinde sipariş geri getirilebilir ve yeniden teslimat ücrete tabi olabilir.</li><li>Teslim sırasında ürünleri kontrol edin; hasarlı ürün varsa kuryeye bildirin veya bize hemen yazın.</li><li>Balonlar şişirilmemiş olarak gönderilir; şişirilmiş balon talebi sipariş notunda belirtilmelidir.</li></ul>';}},

"iade-ve-iptal":{title:"İade, İptal ve Cayma Hakkı",upd:UPD,html:function(){return ''
+'<p>6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca aşağıdaki koşullar geçerlidir.</p>'
+'<h2>Cayma hakkı</h2><p>Tüketici, ürünün teslim alındığı tarihten itibaren <b>14 gün içinde</b> herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin sözleşmeden cayma hakkına sahiptir. Cayma bildirimi '+ph(co.email)+' adresine yazılı olarak veya '+ph(co.tel)+' numarasına iletilir.</p>'
+'<h2>Cayma hakkının kullanılamayacağı ürünler</h2><p>Yönetmelik gereği aşağıdaki ürünlerde cayma hakkı kullanılamaz:</p><ul><li>Tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan, kişiye özel (isim/yazı baskılı, özel tasarım) ürünler.</li><li>Çabuk bozulabilen veya son kullanma tarihi geçebilecek ürünler.</li><li>Teslimden sonra ambalajı açılmış; sağlık ve hijyen açısından iadesi uygun olmayan ürünler (örn. üfleme düdüğü, ağıza temas eden ürünler, açılmış mum/tabak/bardak paketleri).</li><li>Teslimden sonra başka ürünlerle karışan ve doğası gereği ayrıştırılması mümkün olmayan ürünler.</li><li>Şişirilmiş veya kullanılmış balonlar ve helyum ile doldurulan ürünler.</li></ul>'
+'<h2>İade koşulları</h2><ul><li>Ürün kullanılmamış, ambalajı açılmamış ve yeniden satılabilir durumda olmalıdır.</li><li>Fatura/sipariş numarası ile birlikte iade edilmelidir.</li><li>İade edilen ürünün bedeli, ürünün tarafımıza ulaşmasından itibaren en geç 14 gün içinde, ödemenin yapıldığı karta iade edilir. Bankanıza bağlı olarak iadenin kartınıza yansıması ek süre alabilir.</li><li>Cayma hakkı kapsamındaki iadelerde, ürünün geri gönderim bedeli '+ph('alıcıya / satıcıya ait olacak şekilde güncelleyin')+'.</li></ul>'
+'<h2>Hasarlı veya hatalı ürün</h2><p>Teslim aldığınız ürün hasarlı, eksik veya sipariş ettiğinizden farklı ise 48 saat içinde fotoğrafla birlikte bize bildirin; ürün değişimi veya bedel iadesi yapılır.</p>'
+'<h2>Sipariş iptali</h2><p>Sipariş kuryeye teslim edilmeden önce '+ph(co.tel)+' numarasından bize ulaşarak iptal talep edebilirsiniz. Hazırlanmaya başlanmış veya yola çıkmış siparişlerde iptal mümkün olmayabilir. Stokta kalmayan ürünlerde sizi bilgilendirir, ürünü çıkarır veya bedeli iade ederiz.</p>';}},

"odeme-guvenligi":{title:"Ödeme ve Güvenlik",html:function(){return ''
+'<p>Ödemeler <b>kredi/banka kartı</b> ile yapılır.</p><ul><li>Kart bilgileriniz bu web sitesinde girilmez, sunucularımızda tutulmaz ve saklanmaz.</li><li>Ödeme, BDDK lisanslı ödeme kuruluşunun '+ph('iyzico / PayTR — seçilecek')+' güvenli sayfasında 3D Secure doğrulamasıyla alınır.</li><li>Site, SSL (https) ile şifrelenir.</li><li>Kabul edilen kartlar: Visa, Mastercard, Troy.</li><li>Fiyatlar Türk Lirası ve KDV dahildir.</li></ul>'
+'<h2>Ödeme sorunları</h2><p>Ödeme alınamazsa siparişiniz oluşmaz. Kartınızdan çekim yapılıp sipariş görünmüyorsa bize ulaşın; tutar bankanız aracılığıyla iade edilir.</p>';}},

"sss":{title:"Sık Sorulan Sorular",html:function(){return '<div class="faq">'
+faqItem("Teslimat ne kadar sürer?","Mersin içinde siparişler, bölgeye göre yaklaşık 40 dk–2 saat içinde teslim edilir (çalışma saatleri içinde). Yoğunluk, trafik ve adres uzaklığına göre değişebilir.")
+faqItem("Hangi bölgelere teslimat yapıyorsunuz?","Yalnızca Mersin: "+zones+".")
+faqItem("Teslimat ücreti ne kadar?","Mersin içi teslimat ücreti "+C.delivery.zones[0].fee+" ₺\'dir ve ödeme adımında görürsünüz. "+C.delivery.freeOver+" ₺ ve üzeri siparişlerde ücretsizdir.")
+faqItem("Balonlar şişirilmiş mi geliyor?","Hayır, balonlar şişirilmemiş olarak gönderilir. Şişirme talebinizi sipariş notuna yazabilirsiniz.")
+faqItem("Nasıl ödeme yapabilirim?","Kredi veya banka kartıyla, 3D Secure güvenli ödeme sayfasında.")
+faqItem("Siparişimi nasıl takip ederim?","Sipariş numaranızla Sipariş Takibi sayfasından durumu görebilirsiniz.")
+faqItem("Siparişimi iptal edebilir miyim?","Kuryeye teslim edilmeden önce bizi arayarak iptal edebilirsiniz. Ayrıntılar için İade ve İptal sayfasına bakın.")
+faqItem("Ürünü iade edebilir miyim?","Kullanılmamış, ambalajı açılmamış ürünleri 14 gün içinde iade edebilirsiniz. Hijyen, kişiye özel ve şişirilmiş balon gibi ürünlerde yasal istisnalar vardır.")
+faqItem("Teslimatta kimse olmazsa ne olur?","Kurye sizi telefonla arar. Ulaşılamazsa sipariş geri getirilir ve yeniden teslimat ücrete tabi olabilir.")
+'</div>';}},

"mesafeli-satis-sozlesmesi":{title:"Mesafeli Satış Sözleşmesi",upd:UPD,html:function(){return ''
+'<p><small>'+ph('Bu metin bir şablondur; yayına almadan önce bir hukukçuya kontrol ettirin.')+'</small></p>'
+'<h2>1. Taraflar</h2><p><b>SATICI:</b> '+firm+' ('+brand+') — Adres: '+ph(co.adres)+' — Vergi dairesi/no: '+ph(co.vergiDairesi)+' / '+ph(co.vergiNo)+' — Telefon: '+ph(co.tel)+' — E-posta: '+ph(co.email)+'<br><b>ALICI:</b> Web sitesinde sipariş veren kişi; ad, adres ve iletişim bilgileri sipariş formunda belirtildiği gibidir.</p>'
+'<h2>2. Konu</h2><p>İşbu sözleşmenin konusu, ALICI\'nın SATICI\'ya ait web sitesi üzerinden sipariş verdiği ürünlerin satışı ve teslimine ilişkin 6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümlerinin uygulanmasıdır.</p>'
+'<h2>3. Ürün ve bedel</h2><p>Ürünlerin cinsi, adedi, KDV dahil satış bedeli, teslimat ücreti ve toplam tutar sipariş özetinde belirtilmiştir.</p>'
+'<h2>4. Ödeme</h2><p>Ödeme kredi/banka kartı ile ödeme kuruluşunun güvenli sayfasında yapılır. Ödeme gerçekleşmeden sipariş kesinleşmez.</p>'
+'<h2>5. Teslimat</h2><p>Ürünler yalnızca Mersin il sınırları içinde, ALICI\'nın belirttiği adrese teslim edilir. Teslimat, bölgeye göre yaklaşık 40 dk–2 saat içinde yapılır ve yasal azami süre olan 30 günü aşmaz. Teslimat masrafları sipariş toplamında gösterilir.</p>'
+'<h2>6. Cayma hakkı</h2><p>ALICI, teslim tarihinden itibaren 14 gün içinde cayma hakkını kullanabilir. Yönetmelikte sayılan istisnalar (kişiye özel ürünler, hijyen nedeniyle iadesi uygun olmayan açılmış ürünler vb.) için cayma hakkı kullanılamaz. Ayrıntılar “İade, İptal ve Cayma Hakkı” sayfasındadır. Bedel iadesi, cayma bildiriminden itibaren 14 gün içinde yapılır.</p>'
+'<h2>7. Ayıplı mal</h2><p>ALICI, ayıplı ürünlerde 6502 sayılı Kanun\'un 11. maddesindeki seçimlik haklara sahiptir.</p>'
+'<h2>8. Uyuşmazlık</h2><p>İşbu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığı\'nca her yıl belirlenen parasal sınırlar dâhilinde ALICI\'nın yerleşim yerindeki Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.</p>'
+'<h2>9. Yürürlük</h2><p>ALICI, siparişi onaylamakla işbu sözleşmenin tüm koşullarını kabul etmiş sayılır.</p>';}},

"on-bilgilendirme":{title:"Ön Bilgilendirme Formu",upd:UPD,html:function(){return ''
+'<p><small>'+ph('Bu metin bir şablondur; yayına almadan önce bir hukukçuya kontrol ettirin.')+'</small></p>'
+'<h2>Satıcı</h2><p>'+firm+' — '+ph(co.adres)+' — '+ph(co.tel)+' — '+ph(co.email)+'</p>'
+'<h2>Ürün ve fiyat</h2><p>Ürünlerin temel nitelikleri, KDV dahil satış fiyatı ve teslimat ücreti ürün sayfasında ve sipariş özetinde yer alır.</p>'
+'<h2>Ödeme ve teslimat</h2><p>Ödeme kredi/banka kartıyla yapılır. Teslimat Mersin içine, sipariş sırasında seçilen adrese yapılır; teslimat bölgeye göre yaklaşık 40 dk–2 saat içinde yapılır.</p>'
+'<h2>Cayma hakkı</h2><p>Ürünün tesliminden itibaren 14 gün içinde gerekçe göstermeksizin cayma hakkınız vardır. Kişiye özel, hijyen açısından iadesi uygun olmayan açılmış ve şişirilmiş/kullanılmış ürünlerde cayma hakkı kullanılamaz. Cayma bildirimi '+ph(co.email)+' adresine yapılır.</p>'
+'<h2>Şikâyet ve başvuru</h2><p>Şikâyet ve itirazlarınız için Tüketici Hakem Heyetleri ve Tüketici Mahkemelerine başvurabilirsiniz.</p>';}},

"gizlilik-ve-kvkk":{title:"Gizlilik Politikası ve KVKK Aydınlatma Metni",upd:UPD,html:function(){return ''
+'<p><small>'+ph('Bu metin bir şablondur; yayına almadan önce bir hukukçuya kontrol ettirin.')+'</small></p>'
+'<h2>Veri sorumlusu</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu '+firm+'\'dir ('+ph(co.adres)+', '+ph(co.email)+').</p>'
+'<h2>İşlenen veriler</h2><p>Ad-soyad, telefon, e-posta, teslimat adresi, sipariş ve ödeme durumu bilgileri. Kart bilgileriniz tarafımızca alınmaz ve saklanmaz; ödeme kuruluşu tarafından işlenir.</p>'
+'<h2>İşleme amaçları ve hukuki sebepler</h2><ul><li>Siparişin alınması, hazırlanması ve teslimi (sözleşmenin kurulması ve ifası).</li><li>Fatura ve muhasebe yükümlülükleri (kanuni yükümlülük).</li><li>Müşteri destek hizmetleri (meşru menfaat).</li><li>Açık rızanız hâlinde kampanya ve bilgilendirme iletileri.</li></ul>'
+'<h2>Aktarım</h2><p>Verileriniz; teslimat için kurye hizmeti, ödeme kuruluşu, muhasebe/mali müşavir ve yasal olarak yetkili kurumlarla, yalnızca amaçla sınırlı olarak paylaşılır.</p>'
+'<h2>Saklama süresi</h2><p>Verileriniz ilgili mevzuatta öngörülen süre boyunca saklanır, süre sonunda silinir veya anonim hâle getirilir.</p>'
+'<h2>Haklarınız (KVKK m.11)</h2><p>Verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltme, silme/yok etme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı '+ph(co.email)+' adresine iletebilirsiniz.</p>';}},

"cerez-politikasi":{title:"Çerez Politikası",upd:UPD,html:function(){return ''
+'<p>Sitemiz, sepetinizi ve sipariş bilgilerinizi hatırlamak için tarayıcınızın yerel depolama alanını kullanır; bunlar sitenin çalışması için zorunludur.</p>'
+'<ul><li><b>Zorunlu:</b> sepet içeriği ve sipariş formunda girdiğiniz bilgilerin hatırlanması.</li><li><b>Analitik (isteğe bağlı):</b> yalnızca onay vermeniz hâlinde Microsoft Clarity kullanılır. Clarity; tıklama, kaydırma ve sayfa gezinme bilgilerini anonim olarak toplayarak sitemizin nasıl kullanıldığını anlamamıza yardımcı olur (ısı haritaları ve oturum tekrarları). Form alanlarına yazdığınız bilgiler maskelenir ve kaydedilmez. Veriler Microsoft tarafından işlenir (<a href="https://privacy.microsoft.com/tr-tr/privacystatement" target="_blank" rel="noopener">Microsoft Gizlilik Bildirimi</a>).</li></ul>'
+'<p>Tercihinizi istediğiniz zaman değiştirebilirsiniz: <button type="button" class="btn btn-line sm" onclick="window.besoConsentReset&&window.besoConsentReset()">Çerez tercihini sıfırla</button></p>'
+'<p>Tarayıcı ayarlarınızdan çerezleri ve site verilerini silebilirsiniz; bu durumda sepetiniz sıfırlanır.</p>';}}
};
})();
