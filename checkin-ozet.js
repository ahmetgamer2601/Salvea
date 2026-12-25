// Check-in özeti: okuldaki her öğrencinin son iki cevabı tek belgede (checkinOzet/{okulId}). Panel yüzlerce cevap yerine 1 belge okur.
// Asıl kayıt "checkinler" koleksiyonudur; özet haftada bir ondan yeniden kurulur. Özet okunamazsa (kural eksikse) panel eskisi gibi çalışır.
import { db } from "./firebase.js";
import { bellekten, DK } from "./okuma.js";
import { collection, query, where, getDocs, getDoc, doc, setDoc, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
const HAFTA = 7 * 864e5, ref = okulId => doc(db, "checkinOzet", okulId);
const sade = c => ({ hafta: c.hafta, gun: c.gun || "", ruh: c.ruh, yalniz: c.yalniz, konusma: c.konusma });
const sonIki = l => [...l].sort((a, b) => a.hafta.localeCompare(b.hafta)).slice(-2).map(sade);
const duz = s => Object.entries(s || {}).flatMap(([uid, l]) => (Array.isArray(l) ? l : []).map(c => ({ uid, ...c })));
// Bütün cevaplar (CSV indirme ve özetin kurulması için)
export const tumCevaplar = async okulId => (await getDocs(query(collection(db, "checkinler"), where("okulId", "==", okulId)))).docs.map(d => d.data());

async function kur(okulId) {
  const tum = await tumCevaplar(okulId), kisi = {}, s = {};
  tum.forEach(c => { if (c.uid && typeof c.hafta === "string") (kisi[c.uid] = kisi[c.uid] || []).push(c); });
  for (const u in kisi) s[u] = sonIki(kisi[u]);
  try {
    await runTransaction(db, async tx => {
      const e = await tx.get(ref(okulId)), eski = (e.exists() && e.data().s) || {};
      // Biz okurken yeni haftanın cevabını yazan öğrencinin kaydı ezilmesin
      for (const u in eski) { const a = eski[u] && eski[u][eski[u].length - 1], b = s[u] && s[u][s[u].length - 1]; if (a && b && a.hafta > b.hafta) s[u] = eski[u]; }
      tx.set(ref(okulId), { okulId, s, tam: serverTimestamp() });
    });
  } catch (_) {}
  return duz(s);
}
export const sonCevaplar = okulId => bellekten("checkinOzet", 10 * DK, async () => {
  try { const d = await getDoc(ref(okulId)); if (d.exists()) { const t = d.data().tam; if (t && Date.now() - t.toMillis() < HAFTA) return duz(d.data().s); } } catch (_) {}
  return kur(okulId);
});
// Öğrenci yalnızca kendi satırını günceller; belgeyi okuyamaz. Özet henüz kurulmadıysa yazma reddedilir, öğretmen paneli açılınca kurulur.
export const cevabimiYaz = (me, cevaplar) => me.okulId ? setDoc(ref(me.okulId), { s: { [me.uid]: sonIki(cevaplar) } }, { merge: true }).catch(() => {}) : null;
