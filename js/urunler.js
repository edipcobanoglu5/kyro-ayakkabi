/* ============================================================
   KYRO Ayakkabıcılık — urunler.js (Ürünler sayfası)
   Filtre + arama + sıralama + sepete hızlı ekleme
   ============================================================ */

let aktifKategori = "Tümü";
let aramaMetni = "";

const SEÇİM_ONEM = (u) => (u.etiket ? 0 : 1);

document.addEventListener("DOMContentLoaded", () => {
  badgeGuncelle();

  // Mobil menü
  const menuBtn = document.getElementById("menu-buton");
  const nav = document.getElementById("navigasyon");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("acik"));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("acik")));
  }

  // Filtre butonları (Tümü + KATEGORILER)
  const filtreler = document.getElementById("filtreler");
  if (filtreler) {
    ["Tümü", ...KATEGORILER].forEach((k) => {
      const b = document.createElement("button");
      b.className = "filtre-b" + (k === "Tümü" ? " aktif" : "");
      b.textContent = k;
      b.dataset.k = k;
      b.addEventListener("click", () => {
        aktifKategori = k;
        filtreler.querySelectorAll(".filtre-b").forEach((x) => x.classList.toggle("aktif", x.dataset.k === k));
        ciz();
      });
      filtreler.appendChild(b);
    });
  }

  // Arama
  const arama = document.getElementById("arama");
  if (arama) arama.addEventListener("input", (e) => { aramaMetni = e.target.value.trim().toLowerCase(); ciz(); });

  // Sıralama
  const siralama = document.getElementById("siralama");
  if (siralama) siralama.addEventListener("change", ciz);

  // Filtreleri temizle
  const sifirla = document.getElementById("sifirla");
  if (sifirla) sifirla.addEventListener("click", () => {
    aktifKategori = "Tümü";
    aramaMetni = "";
    filtreler.querySelectorAll(".filtre-b").forEach((x) => x.classList.toggle("aktif", x.dataset.k === "Tümü"));
    arama.value = "";
    siralama.value = "onem";
    ciz();
  });

  const wa = document.getElementById("foot-wa");
  if (wa) wa.setAttribute("href", `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Merhaba KYRO, ürünleriniz hakkında bilgi almak istiyorum.")}`);

  ciz();
});

function listeyiHazirla() {
  let liste = [...URUNLER];
  if (aktifKategori !== "Tümü") liste = liste.filter((u) => u.kategori === aktifKategori);
  if (aramaMetni) liste = liste.filter((u) => (u.ad + " " + u.kategori).toLowerCase().includes(aramaMetni));

  const sirala = document.getElementById("siralama")?.value || "onem";
  switch (sirala) {
    case "fiyat-artan": liste.sort((a, b) => a.fiyat - b.fiyat); break;
    case "fiyat-azalan": liste.sort((a, b) => b.fiyat - a.fiyat); break;
    case "yeni": liste.sort((a, b) => b.id.localeCompare(a.id)); break;
    default: liste.sort((a, b) => SEÇİM_ONEM(a) - SEÇİM_ONEM(b));
  }
  return liste;
}

function ciz() {
  const liste = listeyiHazirla();
  const grid = document.getElementById("urun-grid");
  const sonuc = document.getElementById("sonuc");
  const bos = document.getElementById("bos");

  if (sonuc) sonuc.textContent = `${liste.length} ürün gösteriliyor`;

  if (!liste.length) {
    grid.innerHTML = "";
    bos.hidden = false;
    return;
  }
  bos.hidden = true;
  grid.innerHTML = liste.map(kartHtml).join("");
}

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