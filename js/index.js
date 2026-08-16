/* ============================================================
   KYRO Ayakkabıcılık — index.js (Ana Sayfa)
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  badgeGuncelle();

  // Mobil menü
  const menuBtn = document.getElementById("menu-buton");
  const nav = document.getElementById("navigasyon");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("acik"));
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("acik"))
    );
  }

  // Öne çıkan ürünler
  const grid = document.getElementById("urun-grid");
  if (grid) {
    const onemli = URUNLER.filter((u) => u.etiket);
    const diger = URUNLER.filter((u) => !u.etiket);
    const secim = [...onemli, ...diger].slice(0, 8);
    grid.innerHTML = secim.map(kartHtml).join("");
  }

  // Footer yılı + WhatsApp bağlantısı
  const yil = document.getElementById("foot-yil");
  if (yil) yil.textContent = `© ${new Date().getFullYear()} KYRO Ayakkabıcılık · Tüm hakları saklıdır.`;
  const wa = document.getElementById("foot-wa");
  if (wa)
    wa.setAttribute(
      "href",
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Merhaba KYRO, ürünleriniz hakkında bilgi almak istiyorum.")}`
    );
});

function kartHtml(u) {
  const eski = u.eskiFiyat ? `<span class="fiyat-eski">${fiyatTL(u.eskiFiyat)}</span>` : "";
  const rozet = u.etiket ? `<span class="etiket">${u.etiket}</span>` : "";
  return `
  <article class="urun-kart">
    <div class="gorsel" data-id="${u.id}" role="button" tabindex="0" aria-label="${u.ad} galerisi">
      ${rozet}
      <img src="${u.img}" alt="${u.ad}" loading="lazy">
      <span class="zoom-z"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>Görüntüle</span>
    </div>
    <div class="bilgi">
      <span class="kategori">${u.kategori}</span>
      <h3 class="ad">${u.ad}</h3>
      <div class="fiyat"><span class="fiyat-aktif">${fiyatTL(u.fiyat)}</span>${eski}</div>
      <button class="sepete" data-id="${u.id}">Sepete Ekle</button>
    </div>
  </article>`;
}

// Kart tıklamaları: sepete ekle → hızlı ekleme; görsele tıkla → galeri
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".sepete");
  if (btn) {
    const u = urunBul(btn.dataset.id);
    if (!u) return;
    const beden = u.bedenler[0];
    sepeteEkle(u, beden, 1);
    badgeGuncelle();
    toast(`${u.ad} sepete eklendi (Beden ${beden})`);
    return;
  }
  const gor = e.target.closest(".gorsel");
  if (gor) {
    const u = urunBul(gor.dataset.id);
    if (u) galeriAc(u.id);
  }
});