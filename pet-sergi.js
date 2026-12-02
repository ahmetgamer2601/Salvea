// Hayvan sergisi: okuldaki tüm sınıfların hayvanları, sınıf sınıf. Sıralama, puan ve karşılaştırma YOK (kimse utandırılmaz).
// Okuma maliyeti: okul başına tek belge, 30 dakika önbellek (pet.js sergiOku). Kendi sınıfın her zaman yerel veriden taze gösterilir.
import { petSvg } from "./pet-cizim.js";
import { sergiListe, sergiGrupla, sergiOzet, evreAdi, SERGI, gunAnahtar } from "./petmantik.js";
import { sergiOku, sergiYaz } from "./pet.js";

import { sheetSurukle } from "./sheet-surukle.js";

const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const geriIk = '<svg class="sg-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const yenileIk = '<svg class="sg-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/></svg>';
const yasYaz = ms => { const d = Math.max(0, Math.round(ms / 60000)); return d < 1 ? "az önce" : d < 60 ? d + " dakika önce" : Math.round(d / 60) + " saat önce"; };

export function sergiAc({ me, getChat, onKapat }) {
  if (document.querySelector(".sg-ov")) return null;
  const c0 = getChat(); if (!c0 || !c0.okulId) return null;
  const onceki = document.activeElement;
  const ov = el("div", "sg-ov"), sheet = el("div", "sg-sheet"), ust = el("div", "sg-ust"), govde = el("div", "sg-govde"), bildirim = el("div", "sg-bildirim");
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Hayvan sergisi"); bildirim.setAttribute("role", "status"); bildirim.setAttribute("aria-live", "polite");
  const geriB = el("button", "sg-geri"); geriB.type = "button"; geriB.setAttribute("aria-label", "Sergiyi kapat"); geriB.innerHTML = geriIk;
  const yenileB = el("button", "sg-geri"); yenileB.type = "button"; yenileB.setAttribute("aria-label", "Sergiyi yenile"); yenileB.innerHTML = yenileIk;
  ust.append(geriB, el("h2", "", "Hayvan sergisi"), yenileB); sheet.append(ust, govde, bildirim); ov.append(sheet); document.body.append(ov); document.body.classList.add("pe-kilit");
  requestAnimationFrame(() => ov.classList.add("ac")); setTimeout(() => geriB.focus({ preventScroll: true }), 60);

  let veri = null, hata = false, kapali = false, yukleniyor = true, bildirimT = 0, yazHata = "", denendi = false;
  const bildir = m => { bildirim.textContent = m; bildirim.classList.add("gor"); clearTimeout(bildirimT); bildirimT = setTimeout(() => bildirim.classList.remove("gor"), 3200); };

  function ciz() {
    if (kapali) return; govde.replaceChildren();
    govde.append(el("p", "sg-giris", "Okulumuzdaki sınıf hayvanları. Burada sıralama yok: her hayvan sınıfının ortak emeği."));
    if (yukleniyor) { govde.append(el("p", "sg-bos", "Sergi hazırlanıyor…")); return; }
    if (hata) { const b = el("button", "sg-btn", "Tekrar dene"); b.type = "button"; b.onclick = () => yukle(false); govde.append(el("p", "sg-bos", "Sergi şu an açılamadı."), b); return; }
    const c = getChat(), s = { ...(veri.s || {}) }, o = c && c.sinifId ? sergiOzet(c, gunAnahtar(new Date())) : null; if (o && c.sinifId) s[c.sinifId] = o;   // kendi sınıf: yerel, taze
    const gruplar = sergiGrupla(sergiListe(s, c && c.sinifId));
    if (yazHata) govde.append(el("p", "sg-uyari", yazHata));
    if (!gruplar.length) { govde.append(el("p", "sg-bos", "Henüz sergiye hayvan konmadı. Sınıflar hayvanlarına bakmaya başlayınca burada görünecekler.")); }
    gruplar.forEach(g => {
      const sec = el("section", "sg-grup"), h = el("h3", "", g.seviye + ". sınıflar"), izg = el("div", "sg-izgara"); sec.append(h, izg);
      g.sinifler.forEach(x => {
        const k = el("button", "sg-kart" + (x.ben ? " ben" : "")); k.type = "button";
        k.setAttribute("aria-label", x.ad + " sınıfının hayvanı " + (x.hy || "adsız") + ", " + evreAdi(x.evre).toLocaleLowerCase("tr") + (x.ben ? ", senin sınıfın" : ""));
        const r = el("div", "sg-hayvan"); r.innerHTML = petSvg({ tur: x.tur, evre: x.evre, ruh: "mutlu", giysi: x.giy, kimlik: "sg" + x.id.replace(/[^\w]/g, "") });
        const ad = el("b", "", x.hy || "Adsız"), alt = el("small", "", x.ad + " · " + evreAdi(x.evre)); k.append(r, ad, alt);
        if (x.ben) k.append(el("em", "sg-ben", "Senin sınıfın"));
        k.onclick = () => { k.classList.remove("selam"); void k.offsetWidth; k.classList.add("selam"); };   // dokununca hayvan zıplar
        izg.append(k);
      });
      govde.append(sec);
    });
    const kalan = veri.ts ? Date.now() - veri.ts : 0;
    govde.append(el("p", "sg-not", "Son güncelleme: " + yasYaz(kalan) + (veri.onbellek ? " (kayıtlı sürüm)" : "") + ". Hayvanlar ilk bakımda ve değişince sergiye yazılır."));
  }
  async function yukle(zorla) {
    yukleniyor = true; hata = false; ciz();
    try {
      const onceki2 = veri && veri.ts; veri = await sergiOku(c0.okulId, zorla); if (zorla === true && veri.onbellek && onceki2 === veri.ts) bildir("Sergi zaten güncel. Birkaç dakika sonra tekrar yenile.");
      // Sınıfım sergide yoksa (ilk kez ya da yazım başarısız olmuştu) bir kez yazmayı dene; nedeni ekranda göster, sessiz kalma
      const c = getChat();
      if (!denendi && c && c.sinifId && me.rol === "student" && !(veri.s || {})[c.sinifId] && sergiOzet(c, gunAnahtar(new Date()))) {
        denendi = true;
        try { if (await sergiYaz(c, me.uid, me.rol, true)) veri = await sergiOku(c0.okulId, "yeni"); }
        catch (e) { console.error("sergi yazılamadı", e); yazHata = "Sınıfının hayvanı sergiye yazılamadı (" + ((e && (e.code || e.message)) || "bilinmeyen hata") + "). Bu mesaj sürerse yöneticiye haber ver: sergi kuralı yayınlanmamış olabilir."; }
      }
    } catch (e) { console.error("sergi okunamadı", e); hata = true; }
    yukleniyor = false; ciz();
  }
  yenileB.onclick = () => yukle(true); yukle(false);

  const tus = e => {
    if (e.key === "Escape") { e.stopPropagation(); kapat(); return; }
    if (e.key !== "Tab") return;
    const f = [...ov.querySelectorAll("button:not([disabled])")].filter(x => x.offsetParent !== null); if (!f.length) return;
    const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  function kapat() {
    if (kapali) return; kapali = true; clearTimeout(bildirimT); document.removeEventListener("keydown", tus, true);
    ov.classList.remove("ac"); ov.classList.add("kapan");
    setTimeout(() => { ov.remove(); if (!document.querySelector(".pe-ov")) document.body.classList.remove("pe-kilit"); try { onceki && onceki.focus && onceki.focus({ preventScroll: true }); } catch (_) {} if (onKapat) onKapat(); }, 300);
  }
  geriB.onclick = kapat; ov.addEventListener("click", e => { if (e.target === ov) kapat(); });
  sheetSurukle(sheet, ov, kapat, [ust]); document.addEventListener("keydown", tus, true);
  return { kapat };
}
