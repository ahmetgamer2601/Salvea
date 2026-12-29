// Sohbetteki yuvarlaklarda profil fotoğrafı. Öğrencinin fotoğrafı yalnız kendisi iki izni de açtıysa görünür (profilim görünsün + fotoğrafım görünsün).
// Okuma tasarrufu: yalnız ekrana giren kişiler okunur; 96 piksellik küçük kopya 6 saat cihazda durur, çıkış yapınca silinir (oturum geçiciyse yalnız sekmede kalır).
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const ON = "salvea_pfoto_", SURE = 6 * 36e5, HATA_SURE = 10 * 6e4, EN_COK = 90;
let kim = "", H = {}, yolda = new Map(), z = 0;
const depo = () => { for (let i = 0; i < sessionStorage.length; i++) if (sessionStorage.key(i).startsWith("firebase:authUser")) return sessionStorage; return localStorage; };
export function fotoUnut() {
  clearTimeout(z); kim = ""; H = {}; yolda = new Map();
  for (const ad of ["localStorage", "sessionStorage"]) try { const d = window[ad]; Object.keys(d).filter(k => k.startsWith(ON)).forEach(k => d.removeItem(k)); } catch (_) {}
}
function ac(me) {
  if (kim === me.uid) return;
  let v = null; try { v = JSON.parse(depo().getItem(ON + me.uid)); } catch (_) {}
  fotoUnut(); kim = me.uid; H = v && typeof v === "object" ? v : {}; if (v) yaz();   // cihazdaki başka hesabın kopyaları silinir
}
const yaz = () => { clearTimeout(z); const u = kim; z = setTimeout(() => {
  if (kim !== u) return; const s = Date.now(), L = Object.entries(H).filter(([, v]) => v && s < v.t).sort((a, b) => b[1].t - a[1].t).slice(0, EN_COK);
  try { depo().setItem(ON + u, JSON.stringify(Object.fromEntries(L))); } catch (_) {}
}, 600); };
const gecerli = f => typeof f === "string" && f.startsWith("data:image/jpeg;base64,");
const kucult = f => new Promise(r => { const i = new Image(); i.onerror = () => r(null); i.onload = () => { try {
  const n = 96, s = Math.min(i.width, i.height), c = document.createElement("canvas"); c.width = c.height = n;
  c.getContext("2d").drawImage(i, (i.width - s) / 2, (i.height - s) / 2, s, s, 0, 0, n, n); r(c.toDataURL("image/jpeg", .8));
} catch (_) { r(null); } }; i.src = f; });
const belge = async (yol, uid) => { try { const s = await getDoc(doc(db, yol, uid)); return s.exists() ? s.data() : null; } catch (e) { if (e.code === "permission-denied") return null; throw e; } };
async function oku(uid, ogretmen) {
  if (ogretmen !== true) {
    const p = await belge("profiller", uid);
    if (p) { if (!p.fotoPaylas || !p.herkeseAcik) return null; const f = await belge("fotolar", uid); return f && f.foto; }
    if (ogretmen === false) return null;
  }
  const t = await belge("ogretmenler", uid); return t && t.foto;
}
function getir(uid, ogretmen) {
  if (!yolda.has(uid)) {
    const u = kim, bu = yolda;
    bu.set(uid, (async () => {
      let f = null, sure = SURE; try { f = await oku(uid, ogretmen); f = gecerli(f) ? await kucult(f) : null; } catch (_) { sure = HATA_SURE; }
      bu.delete(uid); if (kim !== u) return null; H[uid] = { t: Date.now() + sure, f }; yaz(); return f;
    })());
  }
  return yolda.get(uid);
}
const koy = (kutu, f) => { const i = document.createElement("img"); i.className = "avimg"; i.alt = ""; i.src = f; kutu.replaceChildren(i); };
const goz = "IntersectionObserver" in window ? new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { goz.unobserve(e.target); e.target._pf && e.target._pf(); } }), { rootMargin: "80px" }) : null;
// kutu: baş harfi yazılı yuvarlak. ogretmen: true / false / bilinmiyorsa boş. yalnizHazir: yeni okuma yapma, elde varsa göster.
export function fotoTak(me, kutu, uid, ogretmen, yalnizHazir) {
  if (!uid || !me.okulId) return kutu; ac(me);
  const v = H[uid]; if (v && Date.now() < v.t) { if (gecerli(v.f)) koy(kutu, v.f); return kutu; }
  if (yalnizHazir) return kutu;
  kutu._pf = () => getir(uid, ogretmen).then(f => { if (f) koy(kutu, f); });
  goz ? goz.observe(kutu) : kutu._pf(); return kutu;
}
