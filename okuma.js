// Okuma tasarrufu: okul listeleri gibi seyrek değişen sorguların sonucu kısa süre bellekte tutulur, sayfaya her dönüşte baştan okunmaz.
// Yalnızca sekmenin belleğinde durur, diske yazılmaz: çıkış yapınca ya da sayfa yenilenince silinir (ortak okul cihazında öğrenci verisi kalmasın).
import { getDocs, onSnapshot } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
export const DK = 60e3;
const H = new Map();
// sure = 0: her zaman sunucudan okur, sonucu diğer sayfalar için saklar. Hatalı sonuç saklanmaz. sorgu yerine işlev de verilebilir.
export function bellekten(anahtar, sure, sorgu) {
  const x = H.get(anahtar); if (x && Date.now() - x.t < sure) return x.p;
  const y = { t: Date.now(), p: typeof sorgu === "function" ? sorgu() : getDocs(sorgu) }; H.set(anahtar, y);
  y.p.catch(() => { if (H.get(anahtar) === y) H.delete(anahtar); });
  return y.p;
}
// Bu kişi bir kaydı değiştirince ilgili liste unutulur; kendi değişikliğini hemen görür
export const unut = (...anahtarlar) => anahtarlar.forEach(a => H.delete(a));

// Sohbetten çıkınca mesaj dinleyicisi 3 dakika daha açık kalır: aynı sohbete dönünce son mesajlar yeniden okunmaz ve anında görünür
const SICAK = new Map(), BEKLE = 3 * DK, EN_COK = 3;
const kapat = id => { const k = SICAK.get(id); if (!k) return; clearTimeout(k.z); SICAK.delete(id); k.un(); };
export function sicakDinle(id, sorgu, al, hata) {
  let k = SICAK.get(id);
  if (!k) {
    k = { son: null, al: null, hata: null, z: 0, un: () => {} }; SICAK.set(id, k); const b = k;
    b.un = onSnapshot(sorgu, s => { b.son = s; if (b.al) b.al(s); }, e => { if (SICAK.get(id) === b) SICAK.delete(id); clearTimeout(b.z); if (b.hata) b.hata(e); });
  }
  clearTimeout(k.z); SICAK.delete(id); SICAK.set(id, k);   // en son açılan en sona
  const bu = k; bu.al = al; bu.hata = hata;
  if (bu.son) Promise.resolve().then(() => { if (bu.al === al) al(bu.son); });
  return () => {
    if (bu.al !== al) return; bu.al = bu.hata = null; if (SICAK.get(id) !== bu) return;
    bu.z = setTimeout(() => kapat(id), BEKLE);
    const bos = [...SICAK].filter(([, v]) => !v.al); if (bos.length > EN_COK) kapat(bos[0][0]);
  };
}
