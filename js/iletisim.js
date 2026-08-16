/* ============================================================
   KYRO Ayakkabıcılık — iletisim.js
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

  const mesaj = encodeURIComponent("Merhaba KYRO, bir sorum var.");
  const link = `https://wa.me/${SITE.whatsapp}?text=${mesaj}`;

  document.querySelectorAll("#wa-alt, #foot-wa").forEach((a) => {
    if (a) a.setAttribute("href", link);
    if (a) a.setAttribute("target", "_blank");
    if (a) a.setAttribute("rel", "noopener");
  });

  const mail = document.getElementById("mail");
  if (mail) mail.setAttribute("href", "mailto:info@kyro.com");
});