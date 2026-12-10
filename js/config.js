/* Beso Gifts — site settings. Edit here; everything on the site reads from this file. */
window.CFG = {
  brand: "Beso Gifts",
  slogan: "Doğum günü & parti malzemeleri",
  demo: true, // true: fiyatlar/stoklar örnektir, ödeme simülasyondur
  currency: "₺",
  company: {
    unvan: "[Ticari ünvan]",
    vergiDairesi: "[Vergi dairesi]",
    vergiNo: "[Vergi no / TC]",
    mersis: "[Mersis no]",
    adres: "[Açık adres], Mersin",
    tel: "[0 5XX XXX XX XX]",
    telRaw: "",            // örn: "905001234567"  (WhatsApp ve arama için)
    email: "[info@alanadi.com]",
    instagram: "",         // örn: "besogifts"
    saat: "09:00 – 22:00"
  },
  delivery: {
    minutes: 60,           // hedef süre (dakika)
    cutoff: 20,            // bugün teslim için son sipariş saati (24 saat)
    freeOver: 750,         // bu tutarın üstü ücretsiz teslimat
    minOrder: 0,
    zones: [               // ilçe bazlı teslimat ücretleri (örnek değerler)
      { id: "yenisehir", name: "Yenişehir", fee: 50 },
      { id: "mezitli",   name: "Mezitli",   fee: 60 },
      { id: "toroslar",  name: "Toroslar",  fee: 60 },
      { id: "akdeniz",   name: "Akdeniz",   fee: 70 }
    ]
  },
  lowStock: 5,
  clarity: "zqe2mjver9"           // Microsoft Clarity proje kimliği (örn: "abc123xyz") — boşsa analiz kapalı
};
