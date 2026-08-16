/* ============================================================
   KYRO Ayakkabıcılık — Ortak Veri Dosyası (ürünler + yardımcılar)
   Her ürünün `galeri` alanı, o ürünü temsil eden img klasöründeki
   tüm fotoğrafları içerir; `img` alanı kapak görselidir (ilk foto).
   ============================================================ */

const SITE = {
  marka: "KYRO Ayakkabıcılık",
  kisa: "KYRO",
  slogan: "Adımını kalıcı kıl.",
  whatsapp: "905XXXXXXXXX", // ⚠️ GERÇEK NUMARANI BURAYA YAZ (90 + numara, artı/yok, 0'sız)
  ucretSizSinir: 3000,
  kargo: 99
};

const KATEGORILER = ["Günlük", "Koşu", "Terlik"];

const G = "img/ürünler";

/* ---------------- Ürünler ----------------
   Not: fiyatlar YER TUTUCU'dur; gerçek fiyatları buradan güncelle.  */
const URUNLER = [
  {
    id: "adidas-campus",
    marka: "Adidas",
    ad: "Adidas Campus",
    kategori: "Günlük",
    fiyat: 2499,
    eskiFiyat: null,
    img: `${G}/adidas campus/campus1.jpeg`,
    galeri: [
      `${G}/adidas campus/campus1.jpeg`, `${G}/adidas campus/campus2.jpeg`,
      `${G}/adidas campus/campus3.jpeg`, `${G}/adidas campus/campus4.jpeg`,
      `${G}/adidas campus/campus5.jpeg`, `${G}/adidas campus/campus6.jpeg`,
      `${G}/adidas campus/campus7.jpeg`, `${G}/adidas campus/campus8.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Zamansız klasik görünümüyle her kombini kurtaran ikonik Adidas Campus.",
    ozellikler: ["Süet üst yüzey", "Tamponlu orta taban", "Günlük kullanıma uygun"]
  },
  {
    id: "adidas-samba",
    marka: "Adidas",
    ad: "Adidas Samba",
    kategori: "Günlük",
    fiyat: 2599,
    eskiFiyat: null,
    img: `${G}/adidas samba/adidas samba1.jpeg`,
    galeri: [
      `${G}/adidas samba/adidas samba1.jpeg`, `${G}/adidas samba/adidas samba2.jpeg`,
      `${G}/adidas samba/adidas samba3.jpeg`, `${G}/adidas samba/adidas samba4.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: "ÇOK SATAN",
    aciklama: "Futbol sahasından sokaklara, retro çizgisiyle efsane Adidas Samba.",
    ozellikler: ["Deri üst yüzey", "Zigzag dış taban", "Yumuşak iç astar"]
  },
  {
    id: "adidas-spezial",
    marka: "Adidas",
    ad: "Adidas Spezial",
    kategori: "Günlük",
    fiyat: 2699,
    eskiFiyat: null,
    img: `${G}/adidas spezial/adidas spezial1.jpeg`,
    galeri: [
      `${G}/adidas spezial/adidas spezial1.jpeg`, `${G}/adidas spezial/adidas spezial2.jpeg`,
      `${G}/adidas spezial/adidas spezial3.jpeg`, `${G}/adidas spezial/adidas spezial4.jpeg`,
      `${G}/adidas spezial/adidas spezial5.jpeg`, `${G}/adidas spezial/adidas spezial6.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Handball mirası, sade şıklığıyla günlük stilin favorisi Adidas Spezial.",
    ozellikler: ["Kauçuk dış taban", "Rahat kalıp", "Dayanıklı yapı"]
  },
  {
    id: "ck-street",
    marka: "Calvin Klein",
    ad: "CK Street",
    kategori: "Günlük",
    fiyat: 3199,
    eskiFiyat: null,
    img: `${G}/ck street/ck street1.jpeg`,
    galeri: [
      `${G}/ck street/ck street1.jpeg`, `${G}/ck street/ck street2.jpeg`,
      `${G}/ck street/ck street3.jpeg`, `${G}/ck street/ck street4.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Modern şehir estetiğiyle Calvin Klein farkını hissettiren street sneaker.",
    ozellikler: ["Premium malzeme", "Esnek taban", "Şık detaylar"]
  },
  {
    id: "crocs-terlik",
    marka: "Crocs",
    ad: "Crocs Terlik",
    kategori: "Terlik",
    fiyat: 899,
    eskiFiyat: null,
    img: `${G}/crocs terlik/crocs1.jpeg`,
    galeri: [
      `${G}/crocs terlik/crocs1.jpeg`, `${G}/crocs terlik/crocs2.jpeg`,
      `${G}/crocs terlik/crocs3.jpeg`, `${G}/crocs terlik/crocs4.jpeg`,
      `${G}/crocs terlik/crocs5.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Hafif ve rahat yapısıyla gün boyu konfor sunan ikonik Crocs terlik.",
    ozellikler: ["Su geçirmez", "Ekstra hafif", "Kolay temizlik"]
  },
  {
    id: "lacoste-l003",
    marka: "Lacoste",
    ad: "Lacoste L.003",
    kategori: "Günlük",
    fiyat: 2899,
    eskiFiyat: null,
    img: `${G}/lacoste l003/l003 1.jpeg`,
    galeri: [
      `${G}/lacoste l003/l003 1.jpeg`, `${G}/lacoste l003/l003 2.jpeg`,
      `${G}/lacoste l003/l003 3.jpeg`, `${G}/lacoste l003/l003 4.jpeg`,
      `${G}/lacoste l003/l003 5.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Fransız zarafeti ve sportif rahatlığı bir araya getiren Lacoste L.003.",
    ozellikler: ["Nefes alan üst", "Yastıklı taban", "Lacoste detayı"]
  },
  {
    id: "lacoste-lerond",
    marka: "Lacoste",
    ad: "Lacoste Lerond",
    kategori: "Günlük",
    fiyat: 3599,
    eskiFiyat: null,
    img: `${G}/lacoste lerond/lacoste1.jpeg`,
    galeri: [
      `${G}/lacoste lerond/lacoste1.jpeg`, `${G}/lacoste lerond/lacoste2.jpeg`,
      `${G}/lacoste lerond/lacoste3.jpeg`, `${G}/lacoste lerond/lacoste4.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: "YENİ",
    aciklama: "Timeless tasarımıyla Lacoste Lerond, şık ve konforlu bir klasik.",
    ozellikler: ["Deri üst yüzey", "Görsel dikiş detay", "Kaymaz taban"]
  },
  {
    id: "lanes",
    marka: "Lanes",
    ad: "Lanes",
    kategori: "Günlük",
    fiyat: 1799,
    eskiFiyat: null,
    img: `${G}/lanes/lanes siyah cilt.jpeg`,
    galeri: [
      `${G}/lanes/lanes beyaz cilt.jpeg`, `${G}/lanes/lanes siyah cilt.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: "ÇOK SATAN",
    aciklama: "Deri (cilt) görünümlü, hem beyaz hem siyah seçenekleriyle sade şıklık.",
    ozellikler: ["Deri görünüm", "Hafif yapı", "Klasik kalıp"]
  },
  {
    id: "nike-air-dunk",
    marka: "Nike",
    ad: "Nike Air Dunk",
    kategori: "Günlük",
    fiyat: 2799,
    eskiFiyat: null,
    img: `${G}/nike air dunk/nike1.jpeg`,
    galeri: [
      `${G}/nike air dunk/nike1.jpeg`, `${G}/nike air dunk/nike2.jpeg`,
      `${G}/nike air dunk/nike3.jpeg`, `${G}/nike air dunk/nike4.jpeg`,
      `${G}/nike air dunk/nike5.jpeg`, `${G}/nike air dunk/nike6.jpeg`,
      `${G}/nike air dunk/nike7.jpeg`, `${G}/nike air dunk/nike8.jpeg`,
      `${G}/nike air dunk/nike9.jpeg`, `${G}/nike air dunk/nike10.jpeg`,
      `${G}/nike air dunk/nike11.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Skate ve street kültürünün sakini, ikonik Nike Air Dunk.",
    ozellikler: ["Yastıklı yaka", "Pivot dairesi taban", "Dayanıklı yapı"]
  },
  {
    id: "nike-air-up-tempo",
    marka: "Nike",
    ad: "Nike Air Up Tempo",
    kategori: "Günlük",
    fiyat: 3499,
    eskiFiyat: null,
    img: `${G}/nike air up tempo/nike tempo1.jpeg`,
    galeri: [
      `${G}/nike air up tempo/nike tempo1.jpeg`, `${G}/nike air up tempo/nike tempo2.jpeg`,
      `${G}/nike air up tempo/nike tempo3.jpeg`, `${G}/nike air up tempo/nike tempo4.jpeg`,
      `${G}/nike air up tempo/nike tempo5.jpeg`, `${G}/nike air up tempo/nike tempo6.jpeg`,
      `${G}/nike air up tempo/nike tempo7.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: "YENİ",
    aciklama: "90'ların enerjisini geri getiren, dikkat çeken görünümlü Nike Air Up Tempo.",
    ozellikler: ["Air yastıklaması", "Retro tasarım", "Sıkı destek"]
  },
  {
    id: "nike-air-zoom",
    marka: "Nike",
    ad: "Nike Air Zoom",
    kategori: "Koşu",
    fiyat: 3299,
    eskiFiyat: null,
    img: `${G}/nike air zoom/nike zoom1.jpeg`,
    galeri: [
      `${G}/nike air zoom/nike zoom1.jpeg`, `${G}/nike air zoom/nike zoom2.jpeg`,
      `${G}/nike air zoom/nike zoom3.jpeg`, `${G}/nike air zoom/nike zoom4.jpeg`,
      `${G}/nike air zoom/nike zoom5.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Yüksek geri dönüş ve hız için tasarlanan performans odaklı Nike Air Zoom.",
    ozellikler: ["Zoom hava yastığı", "Esnek dış taban", "Nefes alan üst"]
  },
  {
    id: "nike-airmax",
    marka: "Nike",
    ad: "Nike Air Max",
    kategori: "Günlük",
    fiyat: 3099,
    eskiFiyat: null,
    img: `${G}/nike airmax/nike airmax1.jpeg`,
    galeri: [
      `${G}/nike airmax/nike airmax1.jpeg`, `${G}/nike airmax/nike airmax2.jpeg`,
      `${G}/nike airmax/nike airmax3.jpeg`, `${G}/nike airmax/nike airmax4.jpeg`,
      `${G}/nike airmax/nike airmax5.jpeg`, `${G}/nike airmax/nike airmax6.jpeg`,
      `${G}/nike airmax/nike airmax7.jpeg`, `${G}/nike airmax/nike airmax8.jpeg`,
      `${G}/nike airmax/nike airmax9.jpeg`, `${G}/nike airmax/nike airmax10.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: "ÇOK SATAN",
    aciklama: "Açık hava ünitesiyle ikonik yastıklama sunan efsane Nike Air Max.",
    ozellikler: ["Görünür Air ünitesi", "Yastıklı konfor", "Zamansız siluet"]
  },
  {
    id: "nike-calm-terlik",
    marka: "Nike",
    ad: "Nike Calm Terlik",
    kategori: "Terlik",
    fiyat: 1099,
    eskiFiyat: null,
    img: `${G}/nike terlik/nike calm terlik1.jpeg`,
    galeri: [
      `${G}/nike terlik/nike calm terlik1.jpeg`, `${G}/nike terlik/nike calm terlik2.jpeg`,
      `${G}/nike terlik/nike calm terlik3.jpeg`, `${G}/nike terlik/nike calm terlik4.jpeg`,
      `${G}/nike terlik/nike calm terlik5.jpeg`
    ],
    bedenler: [38, 39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Günlük rahatlık için konfor sunan Nike Calm terlik.",
    ozellikler: ["Yumuşak köpük", "Kaymaz dış taban", "Suya dayanıklı"]
  },
  {
    id: "vans",
    marka: "Vans",
    ad: "Vans",
    kategori: "Günlük",
    fiyat: 1899,
    eskiFiyat: null,
    img: `${G}/vans/vans1.jpeg`,
    galeri: [
      `${G}/vans/vans1.jpeg`, `${G}/vans/vans2.jpeg`, `${G}/vans/vans3.jpeg`
    ],
    bedenler: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    etiket: null,
    aciklama: "Kaykay kültürünün simgesi, sade ve dayanıklı Vans günlük sneaker.",
    ozellikler: ["Kanvas üst yüzey", "Kauçuk dış taban", "Çok yönlü"]
  },
  {
    id: "adidas-adizero",
    marka: "Adidas",
    ad: "Adidas Adizero",
    kategori: "Koşu",
    fiyat: 3399,
    eskiFiyat: null,
    img: `${G}/adidas adizero/adidas1.jpeg`,
    galeri: [
      `${G}/adidas adizero/adidas1.jpeg`, `${G}/adidas adizero/adidas2.jpeg`,
      `${G}/adidas adizero/adidas3.jpeg`, `${G}/adidas adizero/adidas4.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: "YENİ",
    aciklama: "Hafif yapısı ve dinamik yastıklamasıyla tempolu koşular için Adidas Adizero.",
    ozellikler: ["Hafif üst yüzey", "Yastıklamalı orta taban", "Tutuş sağlayan dış taban"]
  },
  {
    id: "adidas-rc5",
    marka: "Adidas",
    ad: "Adidas RC5",
    kategori: "Koşu",
    fiyat: 2999,
    eskiFiyat: null,
    img: `${G}/adidas rc5/adidas1.jpeg`,
    galeri: [
      `${G}/adidas rc5/adidas1.jpeg`, `${G}/adidas rc5/adidas2.jpeg`,
      `${G}/adidas rc5/adidas3.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "Günlük antrenmanlarda rahatlık ve denge sunan Adidas RC5.",
    ozellikler: ["Nefes alan saya", "Esnek taban", "Hafif yapı"]
  },
  {
    id: "converse",
    marka: "Converse",
    ad: "Converse",
    kategori: "Günlük",
    fiyat: 2199,
    eskiFiyat: null,
    img: `${G}/converse/converse1.jpeg`,
    galeri: [
      `${G}/converse/converse1.jpeg`, `${G}/converse/converse2.jpeg`
    ],
    bedenler: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    etiket: null,
    aciklama: "Her kombine uyum sağlayan, zamansız Converse günlük sneaker.",
    ozellikler: ["Kanvas üst yüzey", "Kauçuk dış taban", "Klasik siluet"]
  },
  {
    id: "ea-exchange-premium",
    marka: "EA",
    ad: "EA Exchange Premium",
    kategori: "Günlük",
    fiyat: 3299,
    eskiFiyat: null,
    img: `${G}/ea exchange premium/premium1.jpeg`,
    galeri: [
      `${G}/ea exchange premium/premium1.jpeg`, `${G}/ea exchange premium/premium2.jpeg`,
      `${G}/ea exchange premium/premium3.jpeg`, `${G}/ea exchange premium/premium4.jpeg`,
      `${G}/ea exchange premium/premium5.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: "YENİ",
    aciklama: "Premium detaylarıyla şehir stilini tamamlayan EA Exchange sneaker.",
    ozellikler: ["Premium malzeme", "Yastıklamalı iç taban", "Dayanıklı dış taban"]
  },
  {
    id: "nike-p-6000",
    marka: "Nike",
    ad: "Nike P-6000",
    kategori: "Koşu",
    fiyat: 3199,
    eskiFiyat: null,
    img: `${G}/nike p-6000/nike1.jpeg`,
    galeri: [
      `${G}/nike p-6000/nike1.jpeg`, `${G}/nike p-6000/nike2.jpeg`,
      `${G}/nike p-6000/nike3.jpeg`, `${G}/nike p-6000/nike4.jpeg`,
      `${G}/nike p-6000/nike5.jpeg`
    ],
    bedenler: [39, 40, 41, 42, 43, 44, 45],
    etiket: null,
    aciklama: "2000'lerin koşu stilinden ilham alan, konforlu Nike P-6000.",
    ozellikler: ["Katmanlı file üst", "Yastıklamalı orta taban", "Kaymaz dış taban"]
  }
];

/* ---------------- Yardımcılar ---------------- */
const fiyatTL = (n) =>
  new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(n);

const urunBul = (id) => URUNLER.find((u) => u.id === id);

/* ---------------- Sepet (localStorage) ---------------- */
const SEPET_KEY = "kyro_sepet_v1";
const sepetOku = () => {
  try { return JSON.parse(localStorage.getItem(SEPET_KEY)) || []; }
  catch { return []; }
};
const sepetKaydet = (liste) => localStorage.setItem(SEPET_KEY, JSON.stringify(liste));
const sepetAdet = () => sepetOku().reduce((t, i) => t + i.adet, 0);
const sepetKalemBul = (liste, id, beden) =>
  liste.findIndex((i) => i.id === id && String(i.beden ?? "") === String(beden ?? ""));

function sepeteEkle(urun, beden = null, adet = 1) {
  const liste = sepetOku();
  const idx = sepetKalemBul(liste, urun.id, beden);
  if (idx > -1) liste[idx].adet += adet;
  else liste.push({ id: urun.id, ad: urun.ad, fiyat: urun.fiyat, img: urun.img, beden, adet });
  sepetKaydet(liste);
  return liste;
}

function sepetToplam() {
  return sepetOku().reduce((t, i) => t + i.fiyat * i.adet, 0);
}

/* ---------------- WhatsApp sipariş mesajı ---------------- */
function waMesaj(sepet, teslimat = null) {
  const satirlar = [];
  satirlar.push("*YENİ SİPARİŞ — KYRO AYKKABICILIĞI*");
  satirlar.push("*ÜRÜNLER:*");
  sepet.forEach((i, n) => {
    const beden = i.beden ? ` (Beden ${i.beden})` : "";
    satirlar.push(`${n + 1}. ${i.ad}${beden} x ${i.adet} = ${fiyatTL(i.fiyat * i.adet)}`);
  });
  const toplam = sepet.reduce((t, i) => t + i.fiyat * i.adet, 0);
  const kargo = toplam >= SITE.ucretSizSinir ? 0 : SITE.kargo;
  const genel = toplam + kargo;
  satirlar.push(`*ARA TOPLAM: ${fiyatTL(toplam)}*`);
  satirlar.push(`*KARGO: ${kargo === 0 ? "Ücretsiz" : fiyatTL(kargo)}*`);
  satirlar.push(`*GENEL TOPLAM: ${fiyatTL(genel)}*`);
  if (teslimat) {
    satirlar.push("");
    satirlar.push("*TESLİMAT BİLGİLERİ:*");
    satirlar.push(`👤 ${teslimat.ad} ${teslimat.soyad}`);
    satirlar.push(`📞 ${teslimat.telefon}`);
    satirlar.push(`📍 ${teslimat.adres}`);
    if (teslimat.not) satirlar.push(`📝 ${teslimat.not}`);
  }
  return satirlar.join("\n");
}

const waLink = (sepet, teslimat = null) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(waMesaj(sepet, teslimat))}`;

/* ---------------- Toast ---------------- */
function toast(msj) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msj;
  t.classList.add("goster");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("goster"), 2400);
}

/* ---------------- Header badge ---------------- */
function badgeGuncelle() {
  const b = document.getElementById("sepet-sayac");
  const n = sepetAdet();
  if (b) {
    b.textContent = n;
    b.style.display = n > 0 ? "grid" : "none";
  }
}

/* ============================================================
   ÜRÜN GALERİ MODALI (index + urunler sayfalarında kullanılır)
   ============================================================ */

function galeriAc(id) {
  const u = urunBul(id);
  if (!u) return;

  let m = document.getElementById("galeri-modal");
  if (!m) m = urunGaleriModaliKur();

  m._urun = u;
  m.style.display = "flex";
  document.body.style.overflow = "hidden";

  const ana = m.querySelector(".galeri-ana-img");
  const mini = m.querySelector(".galeri-mini");
  const fiyat = m.querySelector(".galeri-fiyat");
  const ad = m.querySelector(".galeri-ad");
  const kat = m.querySelector(".galeri-kategori");

  ad.textContent = u.ad;
  kat.textContent = `${u.marka} · ${u.kategori}`;
  fiyat.textContent = fiyatTL(u.fiyat);
  ana.src = u.img;

  mini.innerHTML = "";
  u.galeri.forEach((src, idx) => {
    const th = document.createElement("button");
    th.type = "button";
    th.className = "galeri-thumb" + (idx === 0 ? " aktif" : "");
    th.innerHTML = `<img src="${src}" alt="${u.ad} görsel ${idx + 1}" loading="lazy">`;
    th.addEventListener("click", () => {
      ana.src = src;
      m.querySelectorAll(".galeri-thumb").forEach((x) => x.classList.remove("aktif"));
      th.classList.add("aktif");
    });
    mini.appendChild(th);
  });

  let secilen = u.bedenler[0];
  const bedenKap = m.querySelector(".galeri-bedenler");
  bedenKap.innerHTML = "";
  u.bedenler.forEach((b) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = b;
    btn.className = "beden-b" + (b === secilen ? " aktif" : "");
    btn.addEventListener("click", () => {
      secilen = b;
      bedenKap.querySelectorAll(".beden-b").forEach((x) => x.classList.toggle("aktif", x.textContent === String(b)));
    });
    bedenKap.appendChild(btn);
  });

  function linkTek() {
    return waLink([{ id: u.id, ad: u.ad, fiyat: u.fiyat, img: u.img, beden: secilen, adet: 1 }]);
  }

  m.querySelector(".galeri-sepete").onclick = () => {
    sepeteEkle(u, secilen, 1);
    badgeGuncelle();
    toast(`${u.ad} sepete eklendi (Beden ${secilen})`);
  };
  const wa = m.querySelector(".galeri-wa");
  wa.setAttribute("href", linkTek());
  wa.setAttribute("target", "_blank");
  wa.setAttribute("rel", "noopener");
  wa.addEventListener("click", () => wa.setAttribute("href", linkTek()));
}

function urunGaleriModaliKur() {
  const m = document.createElement("div");
  m.className = "galeri-modal";
  m.id = "galeri-modal";
  m.innerHTML = `
    <div class="galeri-overlay"></div>
    <div class="galeri-panel" role="dialog" aria-modal="true" aria-label="Ürün galerisi">
      <button class="galeri-kapat" type="button" aria-label="Kapat">&times;</button>
      <div class="galeri-sol">
        <img class="galeri-ana-img" alt="Ürün görseli">
        <div class="galeri-mini"></div>
      </div>
      <div class="galeri-sag">
        <p class="galeri-kategori"></p>
        <h3 class="galeri-ad"></h3>
        <div class="galeri-fiyat"></div>
        <p class="galeri-aciklama">Orijinal kalite garantili ürün. Bedenini seç, siparişini WhatsApp ile gönder.</p>
        <div class="galeri-beden-alani">
          <span>Beden</span>
          <div class="galeri-bedenler"></div>
        </div>
        <button type="button" class="galeri-sepete">Sepete Ekle</button>
        <a class="galeri-wa">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2.2-.3.5-.3.6-.3h.4c.1 0 .3 0 .5.4.2.5.6 1.8.7 1.9.1.1.1.3 0 .5-.1.2-.1.3-.3.5l-.4.5c-.1.1-.3.3-.1.6.2.3.9 1.4 1.9 2.3 1.3 1.1 2.4 1.5 2.7 1.6.3.1.5.1.7-.1.2-.2.8-1 .9-1.3.2-.3.3-.3.6-.2.4.1 1.9.9 2.2 1.1.3.2.4.3.5.4.1.3.1 1-.1 1.2z"/></svg>
          Hemen Sipariş Ver (WhatsApp)
        </a>
      </div>
    </div>`;

  const kapat = () => {
    m.style.display = "none";
    document.body.style.overflow = "";
  };

  m.querySelector(".galeri-kapat").addEventListener("click", kapat);
  m.querySelector(".galeri-overlay").addEventListener("click", (e) => {
    if (e.target.classList.contains("galeri-overlay")) kapat();
  });
  m.addEventListener("click", (e) => {
    if (e.target === m) kapat();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && m.style.display === "flex") kapat();
  });

  document.body.appendChild(m);
  return m;
}
