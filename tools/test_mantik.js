// WhatsApp mantık testi — js/veri.js ile birlikte (concat) çalıştırılır.
const assert = require("node:assert");

// fiyatTL tr-TR ₺ önde
assert.strictEqual(fiyatTL(1549), "₺1.549");
assert.strictEqual(fiyatTL(3000), "₺3.000");
console.log("[OK] fiyatTL tr-TR biçimi");

// waMesaj: ürün × adet = toplam, kargo, genel
const sepet = [
  { id: "a", ad: "Adidas Campus", fiyat: 2499, beden: 42, adet: 1 },
  { id: "b", ad: "Vans", fiyat: 1899, beden: 40, adet: 2 }
];
const mesaj = waMesaj(sepet);
assert.ok(mesaj.includes("1. Adidas Campus (Beden 42) x 1 = ₺2.499"));
assert.ok(mesaj.includes("2. Vans (Beden 40) x 2 = ₺3.798"));
assert.ok(mesaj.includes("*ARA TOPLAM: ₺6.297*"));
// kargo>0: 6297 >= 3000 -> bedava
assert.ok(mesaj.includes("*KARGO: Ücretsiz*"));
assert.ok(mesaj.includes("*GENEL TOPLAM: ₺6.297*"));
console.log("[OK] waMesaj içerik + kargo");

// teslimat bilgileri
const tl = waMesaj([{ id: "a", ad: "Vans", fiyat: 1899, beden: 40, adet: 1 }], { ad: "Ali", soyad: "Veli", telefon: "05551112233", adres: "İstanbul", not: "" });
assert.ok(tl.includes("👤 Ali Veli"));
assert.ok(tl.includes("📞 05551112233"));
assert.ok(tl.includes("📍 İstanbul"));
console.log("[OK] teslimat bilgileri");

// waLink
const link = waLink([{ id: "a", ad: "Vans", fiyat: 1899, beden: 40, adet: 1 }]);
assert.ok(link.startsWith("https://wa.me/905XXXXXXXXX?text="), "waLink temeli");
assert.ok(decodeURIComponent(link).includes("YENİ SİPARİŞ"));
console.log("[OK] waLink → wa.me + kodlanmış mesaj");

// ürün verisi bütünlüğü
assert.strictEqual(URUNLER.length, 19, "19 ürün olmalı");
[
  "adidas-adizero", "adidas-rc5", "converse", "ea-exchange-premium", "nike-p-6000"
].forEach((id) => assert.ok(urunBul(id), `${id} ürün olarak eklenmeli`));
URUNLER.forEach((u) => {
  assert.ok(u.galeri.length > 0, `${u.id} galerisi boş`);
  assert.ok(u.bedenler.length > 0, `${u.id} bedensiz`);
});
assert.strictEqual(
  sepetKalemBul([{ id: "vans", beden: 42 }], "vans", "42"),
  0,
  "Sepet satırı beden türü sayı/metin olsa da bulunmalı"
);
console.log(`[OK] ${URUNLER.length} ürün, hepsinin galerisi+beden var`);

console.log("== TÜM MANTIK TESTLERİ GEÇTİ ==");
