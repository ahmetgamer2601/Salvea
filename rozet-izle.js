// Hangi sayfada olursa olsun yeni rozeti yakalar ve kutlatır (öğrenci için). Okuma yükü düşük: 2-3 belge dinleyici + en çok 15 dakikada bir tarama.
import { db } from "./firebase.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { rozetTara, sinifListe, rozetKontrol } from "./rozetler.js";
let basladi = false;
export function rozetIzleBaslat(me) {
  if (basladi || me.role !== "student" || !me.okulId || me.sinifOnay !== true) return; basladi = true;
  const key = me.sinif + "-" + me.sube; let son = 0, t = 0;
  const tara = gec => { clearTimeout(t); const bekle = Math.max(gec, son + 9e5 - Date.now()); t = setTimeout(() => { son = Date.now(); rozetTara(me).catch(() => {}); }, bekle); };
  tara(4000);
  onSnapshot(doc(db, "sinifRozet", me.okulId + "_" + key), s => { if (s.exists()) rozetKontrol(sinifListe(s.data(), key), "se_rgs_" + key); }, () => {});
  let un = null, id = null;
  onSnapshot(doc(db, "soruEsiKatilim", me.uid), s => { const e = s.exists() ? s.data().esId : null; if (e !== id) { if (un) un(); un = null; id = e; if (e) un = onSnapshot(doc(db, "soruEsi", e), () => tara(20000), () => {}); } }, () => {});
}
