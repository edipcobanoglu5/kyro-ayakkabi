# -*- coding: utf-8 -*-
"""KYRO site doğrulayıcı: HTML bağlantıları + görsel referansları."""
import os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
err = []
ok = 0

htmls = ["index.html", "urunler.html", "sepet.html", "iletisim.html"]

for h in htmls:
    p = os.path.join(ROOT, h)
    if not os.path.exists(p):
        err.append(f"[E] {h} YOK"); continue
    t = open(p, encoding="utf-8").read()
    refs = re.findall(r'(?:href|src)="([^"#]+)"', t)
    for r in refs:
        if r.startswith(("http", "mailto", "tel:")): continue
        fp = os.path.normpath(os.path.join(ROOT, r))
        if os.path.exists(fp):
            ok += 1
        else:
            err.append(f"[E] {h} -> {r} YOK")
    # her sayfa kendi css/js'ini bağlıyor mu
    stem = h.replace(".html", "")
    if not os.path.exists(os.path.join(ROOT, f"css/{stem}.css")):
        err.append(f"[E] {h} css/{stem}.css yok")
    if not os.path.exists(os.path.join(ROOT, f"js/{stem}.js")):
        err.append(f"[E] {h} js/{stem}.js yok")

# görsel referansları veri.js içinden (${G}/...jpeg)
vj = open(os.path.join(ROOT, "js", "veri.js"), encoding="utf-8").read()
gorseller = set(re.findall(r'\$\{G\}/([^`"]+\.jpeg)', vj))
for g in sorted(gorseller):
    fp = os.path.normpath(os.path.join(ROOT, "img", "ürünler", g))
    if os.path.exists(fp):
        ok += 1
    else:
        err.append(f"[E] img/{g} YOK")

print(f"Kontrol: OK={ok}, Hata={len(err)}")
for e in err:
    print(e)
sys.exit(1 if err else 0)