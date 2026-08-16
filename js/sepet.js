/* ============================================================
   KYRO Ayakkabıcılık — sepet.js (Sepet sayfası)
   Sepet listesi + miktar + özet + form + WhatsApp sipariş
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  badgeGuncelle();

  // Mobil menü
  const menuBtn = document.getElementById("menu-buton");
  const nav = document.getElementById("navigasyon");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("acik"));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("acik")));
  }

  const listeEl = document.getElementById("sepet-listesi");
  const bosEl = document.getElementById("sepet-bos");
  const ozetEl = document.getElementById("ozet");

  function ciz() {
    const sepet = sepetOku();
    badgeGuncelle();

    if (!sepet.length) {
      listeEl.innerHTML = "";
      bosEl.hidden = false;
      ozetEl.style.display = "none";
      return;
    }
    bosEl.hidden = true;
    ozetEl.style.display = "flex";

    listeEl.innerHTML = sepet.map((i) => `
      <div class="sepet-kart" data-id="${i.id}" data-beden="${i.beden ?? ""}">
        <div class="kucuk-gorsel"><img src="${i.img}" alt="${i.ad}"></div>
        <div class="detay">
          <span class="ad">${i.ad}</span>
          <span class="beden">${i.beden ? "Beden " + i.beden : "Tek beden"}</span>
          <span class="fiyat-birim">${fiyatTL(i.fiyat)} / adet</span>
          <div class="alt-satir">
            <div class="adet-kontrol">
              <button class="adet-az" type="button" aria-label="Azalt">−</button>
              <span>${i.adet}</span>
              <button class="adet-art" type="button" aria-label="Arttır">+</button>
            </div>
            <span class="satir-toplam">${fiyatTL(i.fiyat * i.adet)}</span>
            <button class="sil-buton" type="button" aria-label="Kaldır">&times;</button>
          </div>
        </div>
      </div>
    `).join("");

    ozetGuncelle();
  }

  function ozetGuncelle() {
    const sepet = sepetOku();
    const urunTop = sepet.reduce((t, i) => t + i.fiyat * i.adet, 0);
    const kargo = urunTop >= SITE.ucretSizSinir ? 0 : SITE.kargo;
    const genel = urunTop + kargo;

    const eUrun = document.getElementById("ozet-urunler");
    const eKargo = document.getElementById("ozet-kargo");
    const eGenel = document.getElementById("ozet-toplam");
    const eNot = document.getElementById("kargo-not");
    if (eUrun) eUrun.textContent = fiyatTL(urunTop);
    if (eKargo) eKargo.textContent = kargo === 0 ? "Ücretsiz" : fiyatTL(kargo);
    if (eGenel) eGenel.textContent = fiyatTL(genel);
    if (eNot) {
      eNot.className = "kargo-not" + (kargo === 0 ? "" : " para");
      if (kargo === 0) eNot.textContent = "🎉 Kargo bedava!";
      else eNot.textContent = `₺${SITE.ucretSizSinir} üzeri kargo ücretsiz.`;
    }
  }

  // miktar / silme
  listeEl.addEventListener("click", (e) => {
    const kart = e.target.closest(".sepet-kart");
    if (!kart) return;
    let sepet = sepetOku();
    const id = kart.dataset.id;
    const beden = kart.dataset.beden;
    const idx = sepetKalemBul(sepet, id, beden);

    if (e.target.closest(".adet-art")) {
      if (idx > -1) sepet[idx].adet += 1;
    } else if (e.target.closest(".adet-az")) {
      if (idx > -1) {
        sepet[idx].adet -= 1;
        if (sepet[idx].adet <= 0) sepet.splice(idx, 1);
      }
    } else if (e.target.closest(".sil-buton")) {
      if (idx > -1) sepet.splice(idx, 1);
    }
    sepetKaydet(sepet);
    ciz();
  });

  // Form validasyonu + WhatsApp sipariş
  const form = document.getElementById("teslimat-form");
  const siparisBtn = document.getElementById("siparis-buton");

  function hataGoster(el, bol, mesaj) {
    const satir = bol.closest(".form-satir");
    satir.classList.add("hata");
    const msj = satir.querySelector(".hata-msj");
    if (msj) msj.textContent = mesaj || "";
  }
  function hataTemizle(bol) {
    bol.closest(".form-satir").classList.remove("hata");
  }

  [form.querySelector("#ad"), form.querySelector("#telefon"), form.querySelector("#adres")]
    .forEach((el) => el && el.addEventListener("input", () => hataTemizle(el)));

  siparisBtn.addEventListener("click", () => {
    const sepet = sepetOku();
    if (!sepet.length) { toast("Sepetin boş — önce ürün ekle."); return; }

    const ad = document.getElementById("ad");
    const telefon = document.getElementById("telefon");
    const adres = document.getElementById("adres");
    const not = document.getElementById("not");

    let gecerli = true;
    if (ad.value.trim().length < 2) { hataGoster(null, ad, "Ad soyad gerekli."); gecerli = false; }
    if (!/^[0-9+()\s-]{10,17}$/.test(telefon.value.trim())) { hataGoster(null, telefon, "Geçerli bir telefon girin."); gecerli = false; }
    if (adres.value.trim().length < 5) { hataGoster(null, adres, "Geçerli bir adres girin."); gecerli = false; }

    if (!gecerli) { toast("Lütfen zorunlu alanları doldur."); return; }

    const teslimat = { ad: ad.value.trim(), soyad: "", telefon: telefon.value.trim(), adres: adres.value.trim(), not: not ? not.value.trim() : "" };
    const link = waLink(sepet, teslimat);
    window.open(link, "_blank", "noopener");
  });

  // Sepeti temizle
  const temizle = document.getElementById("temizle");
  if (temizle) temizle.addEventListener("click", () => {
    if (sepetOku().length) { sepetKaydet([]); ciz(); toast("Sepet temizlendi."); }
  });

  ciz();
});
