/* Parti Yolda — site settings. Edit here; everything on the site reads from this file. */
window.CFG = {
  brand: "Parti Yolda",
  slogan: "Doğum günü & parti malzemeleri",
  demo: true, // true: fiyatlar/stoklar örnektir, ödeme simülasyondur
  fb: null, // shared live stock: {projectId:"..."} (Firebase project id; set after Firebase setup)
  currency: "₺",
  company: {
    unvan: "M. Basem Jalab (Parti Yolda)",
    vergiDairesi: "İstiklal V.D.",
    vergiNo: "4840791921",
    mersis: "Şahıs işletmesi (Mersis kaydı yok)",
    adres: "Merkez Mah. 52136 Sk. No: 6/AB, Mezitli / Mersin",
    tel: "[0 5XX XXX XX XX]",
    telRaw: "",            // örn: "905001234567"  (WhatsApp ve arama için)
    email: "[info@alanadi.com]",
    instagram: "",         // örn: "partiyolda"
    saat: "09:00 – 22:00"
  },
  delivery: {
    minutes: 60,
    window: "40 dk–2 saat",    // vaat edilen teslimat süresi (bölgeye göre)
    open: 9, close: 22,    // çalışma saatleri (sipariş bu saatlerde hazırlanır)
    cutoff: 20,
    freeOver: 1500,        // bu tutar ve üstü ücretsiz teslimat
    minOrder: 0,
    zones: [               // teslimat ücreti: tüm ilçelerde 150 TL (freeOver ve üstü ücretsiz)
      { id: "yenisehir", name: "Yenişehir", fee: 150 },
      { id: "mezitli",   name: "Mezitli",   fee: 150 },
      { id: "toroslar",  name: "Toroslar",  fee: 150 },
      { id: "akdeniz",   name: "Akdeniz",   fee: 150 }
    ]
  },
  discount: { minPrice: 100, p2: 5, p3: 10 },   // birim fiyatı minPrice ve üzeri ürünlerde: 2 adet %p2, 3+ adet %p3 indirim
  lowStock: 5,
  clarity: "zqe2mjver9"           // Microsoft Clarity proje kimliği (örn: "abc123xyz") — boşsa analiz kapalı
};
