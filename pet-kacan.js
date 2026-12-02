// Kaçan hayvan: kayıp kartı (pencerede) ve sıralı soru ekranı. Herkesin YALNIZ BİR sırası var: doğru cevap bir iz buldurur, yanlış cevap sadece o kişinin
// sırasını harcar (kimin yanlış yaptığı hiçbir yerde gösterilmez). Doğru cevaplar kodda durur; kural yazıyı bir adımla ve kişinin kendi sırasıyla sınırlar.
import { kacDurum, SABIT } from "./petmantik.js";
import { kacCevap } from "./pet.js";
import { kacIzSatiri } from "./pet-cizim.js";
import { KATEGORILER } from "./sorular.js";

import { sheetSurukle } from "./sheet-surukle.js";

const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const geriIk = '<svg class="kc-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const HARF = ["A", "B", "C", "D"];

// Pencerede kayıp kartı (panelin içinde)
export function kacKartCiz({ d, c, me, ac }) {
  const kd = kacDurum(c, me.uid), k = el("div", "pe-kac");
  if (!kd || !kd.kayip) return k;
  const ust = el("div", "pe-kac-ust"); ust.append(el("b", "", (d.ad || "Hayvanımız") + " kayıp!"), el("small", "", kd.kalanGun <= 1 ? "Son okul günü" : kd.kalanGun + " okul günü kaldı"));
  const iz = el("div", "pe-kac-iz"); iz.innerHTML = kacIzSatiri(kd.adim, kd.top); iz.setAttribute("role", "img"); iz.setAttribute("aria-label", kd.top + " izden " + kd.adim + " tanesi bulundu");
  const not = el("p", "pe-kac-not", kd.benHakkim ? "Her öğrencinin bir sorusu var. Doğru cevap bir iz buldurur. Hep birlikte " + (kd.top - kd.adim) + " iz daha bulmalıyız." : kd.benYaptim ? "Sıran bitti, teşekkürler! Arkadaşların devam edecek." : "Soruları öğrenciler cevaplar. Sen ilerlemeyi izleyebilirsin.");
  const b = el("button", "pe-kac-btn", kd.benHakkim ? "Soruyu çöz" : "Aramayı gör"); b.type = "button"; b.onclick = ac;
  k.append(ust, iz, not, b); if (kd.katilan) k.append(el("small", "pe-kac-say", kd.katilan + " kişi katıldı"));
  return k;
}

export function kacAc({ chatId, me, getChat, onKapat }) {
  if (document.querySelector(".kc-ov")) return null;
  const onceki = document.activeElement;
  const ov = el("div", "kc-ov"), sheet = el("div", "kc-sheet"), ust = el("div", "kc-ust"), govde = el("div", "kc-govde"), canli = el("div", "kc-canli");
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Kayıp hayvanı bulalım"); canli.setAttribute("role", "status"); canli.setAttribute("aria-live", "polite");
  const geriB = el("button", "kc-geri"); geriB.type = "button"; geriB.setAttribute("aria-label", "Kapat"); geriB.innerHTML = geriIk;
  const baslik = el("h2", "", "Kayıp hayvanı bulalım"), chip = el("div", "kc-chip");
  ust.append(geriB, baslik, chip); sheet.append(ust, govde, canli); ov.append(sheet); document.body.append(ov); document.body.classList.add("pe-kilit");
  requestAnimationFrame(() => ov.classList.add("ac")); setTimeout(() => geriB.focus({ preventScroll: true }), 60);

  let secim = null, sonuc = null, busy = false, kapali = false, gorulenAdim = -1;
  const duyur = m => { canli.textContent = m; };

  function ciz() {
    if (kapali) return;
    const c = getChat(), kd = c ? kacDurum(c, me.uid) : null; govde.replaceChildren();
    if (!kd) { govde.append(el("p", "kc-bos", "Şu an kayıp bir hayvan yok.")); chip.textContent = ""; return; }
    chip.textContent = kd.kayip ? (kd.kalanGun <= 1 ? "Son okul günü" : kd.kalanGun + " okul günü kaldı") : "";
    const iz = el("div", "kc-iz"); iz.innerHTML = kacIzSatiri(kd.adim + (kd.durum === "dondu" ? 0 : 0), kd.top); iz.setAttribute("role", "img"); iz.setAttribute("aria-label", kd.top + " izden " + kd.adim + " tanesi bulundu"); govde.append(iz);
    if (kd.durum === "dondu") { govde.append(el("h3", "kc-baslik", "Hayvan eve döndü!"), el("p", "kc-yazi", "Bütün izler bulundu. Hepinizin emeği var: her cevap bir iz buldurdu."), kapatBtn()); return; }
    if (kd.durum === "kayboldu" || kd.sureDoldu) { govde.append(el("h3", "kc-baslik", "Hayvan kendi yolunu buldu"), el("p", "kc-yazi", "Süre doldu ama hayvan kendi geri döndü: aç ve yorgun. Bu sefer herkesin çantasından " + SABIT.KAC_CEZA_MAMA + " mama düştü. Haftaya birlikte daha çabuk buluruz."), kapatBtn()); return; }
    if (sonuc) { govde.append(sonucCiz(sonuc)); return; }
    if (kd.benHakkim && kd.soru) { sorucuCiz(kd); return; }
    govde.append(el("h3", "kc-baslik", kd.benYaptim ? "Sıran bitti, teşekkürler!" : "Arama sürüyor"), el("p", "kc-yazi", kd.benYaptim ? "Arkadaşların sırayla devam ediyor. " + (kd.top - kd.adim) + " iz daha bulunmalı." : "Soruları öğrenciler cevaplar. " + (kd.top - kd.adim) + " iz daha bulunmalı."), el("p", "kc-not", kd.katilan + " kişi katıldı. Kimin ne cevapladığı gösterilmez."), kapatBtn());
  }
  function kapatBtn() { const b = el("button", "kc-btn ikincil", "Kapat"); b.type = "button"; b.onclick = kapat; return b; }
  function sonucCiz(s) {
    const k = el("div", "kc-sonuc " + (s.dogru ? "dogru" : "yanlis")); k.append(el("h3", "kc-baslik", s.baslik), el("p", "kc-yazi", s.yazi), kapatBtn()); duyur(s.baslik + ". " + s.yazi); return k;
  }
  function sorucuCiz(kd) {
    const q = kd.soru, kart = el("div", "kc-soru"); if (gorulenAdim !== kd.adim) { secim = null; gorulenAdim = kd.adim; }
    kart.append(el("small", "kc-kat", (KATEGORILER[q.k] || "Genel") + " · " + (kd.adim + 1) + ". iz"), el("h3", "kc-s", q.s));
    const liste = el("div", "kc-secenekler"); liste.setAttribute("role", "radiogroup"); liste.setAttribute("aria-label", "Cevap seçenekleri");
    q.o.forEach((o, i) => {
      const b = el("button", "kc-sec" + (secim === i ? " on" : "")); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(secim === i)); b.dataset.i = i;
      b.append(el("span", "kc-harf", HARF[i]), el("span", "kc-metin", o)); b.onclick = () => { if (busy) return; secim = i; ciz(); const y = govde.querySelector('.kc-sec[data-i="' + i + '"]'); if (y) y.focus({ preventScroll: true }); }; liste.append(b);
    });
    const gonder = el("button", "kc-btn birincil", "Cevabı gönder"); gonder.type = "button"; gonder.disabled = secim === null || busy;
    gonder.onclick = async () => {
      if (busy || secim === null) return; busy = true; ov.classList.add("mesgul"); gonder.disabled = true;
      try {
        const r = await kacCevap(chatId, me.uid, secim, kd.adim);
        if (r.hata) sonuc = { dogru: false, baslik: "Olmadı", yazi: r.hata };
        else if (r.eski) { secim = null; duyur("Bu arada bir arkadaşın cevapladı, yeni soru geldi."); }
        else if (r.dogru) sonuc = { dogru: true, baslik: r.bitti ? "Hayvan eve döndü!" : "Doğru! Bir iz buldun", yazi: r.bitti ? "Son izi sen buldun, ama hepiniz bu işin parçasısınız." : "Sıran bitti, teşekkürler! Arkadaşların bir sonraki izi arayacak." };
        else sonuc = { dogru: false, baslik: "Bu sefer olmadı", yazi: "Sıran bitti ama sorun değil. Arkadaşların aramaya devam edecek, yanlış cevaplar kimseye gösterilmez." };
      } catch (e) { sonuc = { dogru: false, baslik: "Bağlantı sorunu", yazi: "Cevabın gönderilemedi. Sıran harcanmadı, biraz sonra tekrar dene." }; }
      finally { busy = false; ov.classList.remove("mesgul"); ciz(); }
    };
    kart.append(liste, gonder, el("p", "kc-not", "Her öğrencinin tek sırası var. İyi düşün, sonra gönder."));
    govde.append(kart);
  }

  const tus = e => {
    if (e.key === "Escape") { e.stopPropagation(); kapat(); return; }
    if (e.key !== "Tab") return; const f = [...ov.querySelectorAll("button:not([disabled])")].filter(x => x.offsetParent !== null); if (!f.length) return;
    const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  function kapat() {
    if (kapali) return; kapali = true; window.removeEventListener("salvea-sohbetler", ciz); document.removeEventListener("keydown", tus, true); ov.classList.remove("ac"); ov.classList.add("kapan");
    setTimeout(() => { ov.remove(); if (!document.querySelector(".pe-ov")) document.body.classList.remove("pe-kilit"); try { onceki && onceki.focus && onceki.focus({ preventScroll: true }); } catch (_) {} if (onKapat) onKapat(); }, 300);
  }
  geriB.onclick = kapat; ov.addEventListener("click", e => { if (e.target === ov) kapat(); });
  sheetSurukle(sheet, ov, kapat, [ust]); document.addEventListener("keydown", tus, true); window.addEventListener("salvea-sohbetler", ciz);
  ciz(); return { kapat };
}
