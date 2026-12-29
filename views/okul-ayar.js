// Okul sohbetini oluşturma ve özelleştirme penceresi (yalnız öğretmen; sohbet.js gerekince yükler)
import { db } from "../firebase.js";
import { resize } from "../foto.js";
import { okulSohbetId, KURAL_YOK } from "../okul-sohbet.js";
import { doc, setDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const KAP = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/></svg>';
const KAM = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>';

// c: var olan sohbet ya da null (yeni). bitti(yeniMi) kayıttan sonra çağrılır.
export function okulAyar({ me, c, toast, bitti }) {
  const yeni = !c, d = { logo: (c && c.logo) || null, yazan: (c && c.yazan) || "herkes", fotoAcik: !c || c.fotoAcik !== false, kapali: !!(c && c.kapali) };
  const kok = el("div", "oa"), ust = el("div", "oa-ust"), foto = el("label", "oa-foto"), yer = el("span", "oa-yer"), kam = el("span", "oa-kam"), dosya = el("input"), kaldir = el("button", "oa-kaldir", "Fotoğrafı kaldır");
  dosya.type = "file"; dosya.accept = "image/*"; dosya.className = "oa-dosya"; dosya.setAttribute("aria-label", "Sohbet fotoğrafı seç"); kaldir.type = "button"; kam.innerHTML = KAM;
  const ciz = () => { if (d.logo) { const im = el("img"); im.src = d.logo; im.alt = "Sohbet fotoğrafı"; yer.replaceChildren(im); } else yer.innerHTML = KAP; kaldir.hidden = !d.logo; };
  dosya.onchange = async () => { const f = dosya.files[0]; dosya.value = ""; if (!f) return; try { const u = await resize(f, 160); if (u.length > 38000) throw new Error("Fotoğraf çok ayrıntılı, başka bir tane dene."); d.logo = u; ciz(); } catch (e) { toast((e && e.message) || "Fotoğraf okunamadı."); } };
  kaldir.onclick = () => { d.logo = null; ciz(); };
  foto.append(yer, kam, dosya); ust.append(foto, kaldir); ciz();
  const alan = (ad, deger, uz, yazi) => { const l = el("label", "oa-alan"), i = el("input"); i.type = "text"; i.maxLength = uz; i.value = deger; i.placeholder = yazi; l.append(el("span", "", ad), i); return [l, i]; };
  const [l1, ad] = alan("Sohbetin adı", (c && c.ad) || ((me.okul || "Okul") + " Sohbeti").slice(0, 40), 40, "Okul Sohbeti"), [l2, ac] = alan("Açıklama", (c && c.aciklama) || "", 80, "İstersen kısa bir not yaz");
  const anahtar = (b, s, acik, f) => { const r = el("div", "setrow"), m = el("div"), t = el("button", "swt"); t.type = "button"; t.setAttribute("role", "switch"); t.setAttribute("aria-checked", String(acik)); t.setAttribute("aria-label", b); t.append(el("i")); m.append(el("b", "", b)); if (s) m.append(el("small", "", s)); t.onclick = () => { const v = t.getAttribute("aria-checked") !== "true"; t.setAttribute("aria-checked", String(v)); f(v); }; r.append(m, t); return r; };
  const kay = el("button", "btn", yeni ? "Okul sohbetini oluştur" : "Kaydet"); kay.type = "button";
  kay.onclick = async () => {
    const a = ad.value.trim(); if (!a) { ad.focus(); return toast("Sohbete bir ad ver."); }
    kay.disabled = true; const v = { ad: a, aciklama: ac.value.trim(), logo: d.logo, yazan: d.yazan, fotoAcik: d.fotoAcik, kapali: d.kapali }, r = doc(db, "sohbetler", okulSohbetId(me));
    try { if (yeni) await setDoc(r, { ...v, tur: "okul", okulId: me.okulId, uyeler: [], uyeAd: {}, olusturma: serverTimestamp(), son: null, sonTs: serverTimestamp() }); else await updateDoc(r, v); bitti(yeni); }
    catch (e) { kay.disabled = false; toast(e.code === "permission-denied" ? KURAL_YOK : "Kaydedilemedi: " + (e.code || e.message)); }
  };
  kok.append(ust, l1, l2, anahtar("Öğrenciler yazabilsin", "Kapalıyken yalnız öğretmenler yazar, öğrenciler okur", d.yazan === "herkes", v => d.yazan = v ? "herkes" : "ogretmen"), anahtar("Öğrenciler fotoğraf atabilsin", null, d.fotoAcik, v => d.fotoAcik = v), ...(yeni ? [] : [anahtar("Sohbeti dondur", "Kimse yazamaz, eski mesajlar okunur", d.kapali, v => d.kapali = v)]), kay);
  return kok;
}
