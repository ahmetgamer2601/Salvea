// Okul sohbeti ve okul rehberi (öğrencilerin tüm okula yazabilmesi için kişi listesi).
// Okuma tasarrufu: üye listesi tutulmaz (okulundaki herkes üyedir) ve bütün öğrenciler TEK belgede durur; liste kaç kişi olursa olsun 1 okuma.
import { db } from "./firebase.js";
import { bellekten, unut, DK } from "./okuma.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

export const okulUyesi = me => !!me.okulId && (me.role === "teacher" || me.sinifOnay === true);   // öğrenci sınıfına onaylanmış olmalı
export const okulSohbetId = me => "okul_" + me.okulId;
export const KURAL_YOK = "Okul sohbeti henüz açılmadı. Yönetici yeni Firestore kurallarını eklemeli.";
const GK = (me, id) => "salvea_okgizli_" + me.uid + "_" + id;
export const okulGizle = (me, id) => { try { localStorage.setItem(GK(me, id), String(Date.now())); } catch (_) {} };
// Sohbet ekranının beklediği biçime çevirir; "geçmişi temizle" tercihi okul sohbetinde yalnız bu cihazda durur
export function okulNesne(me, id, d) {
  let g = 0; try { g = +localStorage.getItem(GK(me, id)) || 0; } catch (_) {}
  return { ...d, id, tur: "okul", uyeler: [me.uid], uyeAd: {}, okundu: {}, gizli: { [me.uid]: g } };
}

const ref = me => doc(db, "okulRehber", me.okulId), adim = me => ({ a: String(me.takmaAd || me.ad || "").slice(0, 60), s: me.sinif + "-" + me.sube });
const kisiler = k => Object.entries(k || {}).map(([uid, v]) => ({ uid, ad: (v && v.a) || "Öğrenci", alt: (v && v.s) || "", ogr: true }));
export async function rehberOku(me, sure = 10 * DK) {
  const s = await bellekten("okulRehber", sure, () => getDoc(ref(me)));
  return s.exists() ? kisiler(s.data().k) : [];
}
// Öğrenci: kendi adını bir kez ekler (adı ya da sınıfı değişirse yeniden)
export async function rehbereKatil(me) {
  if (me.role !== "student" || !okulUyesi(me)) return;
  const b = adim(me), ak = "salvea_rehberde_" + me.uid, im = me.okulId + "|" + b.a + "|" + b.s;
  try { if (localStorage.getItem(ak) === im) return; } catch (_) {}
  try { await setDoc(ref(me), { k: { [me.uid]: b } }, { merge: true }); try { localStorage.setItem(ak, im); } catch (_) {} unut("okulRehber"); } catch (_) {}
}
// Öğretmen: elindeki öğrenci listesiyle rehberi tamamlar; yalnız değişmişse yazar
export async function rehberTamamla(me, ogrenciler) {
  const k = {}; ogrenciler.filter(o => o.sinifOnay === true && o.engelli !== true).forEach(o => k[o.uid] = adim(o));
  try {
    const eski = (await rehberOku(me)).map(x => x.uid + "|" + x.ad + "|" + x.alt).sort().join(), yeni = kisiler(k).map(x => x.uid + "|" + x.ad + "|" + x.alt).sort().join();
    if (eski === yeni) return; await setDoc(ref(me), { k }); unut("okulRehber");
  } catch (_) {}
}
