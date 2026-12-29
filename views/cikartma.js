// Çıkartmalar: iki sohbetin (uygulama + mahalle) ortak deposu.
// Resim Realtime Database'de bir kez durur (mahalleCikartma/$uid/s0..s23, 72x72, birkaç KB); mesajda yalnız "uid.yer.sürüm" adresi gider.
// Her cihaz bir resmi bir kez indirir ve IndexedDB'de saklar: Firestore okuması yok, açık bağlantı yok (tek seferlik HTTPS isteği).
import { auth } from "../firebase.js";

export const KOK = "https://salvea-7583c-default-rtdb.europe-west1.firebasedatabase.app", YER = 24, MAKS = 6000;
const ADRES = /^([A-Za-z0-9_-]{1,64})\.(s(?:\d|1\d|2[0-3]))\.([0-9a-z]{1,10})$/, RESIM = /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/;

/** Oyun sohbetindeki mesajı çözer: "[ck:uid.s3.abc]" */
export const mesajdan = m => { const e = /^\[ck:([^\]]+)\]$/.exec(m || ""); return e && ADRES.test(e[1]) ? e[1] : ""; };
export const mesaja = adres => "[ck:" + adres + "]";
export const sahibi = adres => (ADRES.exec(adres) || [])[1] || "";
/** Yalnız bizim ürettiğimiz türden küçük PNG'yi kabul eder (en çok 96x96) */
export const gecerli = d => { if (typeof d !== "string" || d.length > MAKS || !RESIM.test(d)) return false; try { const b = atob(d.slice(22, 22 + 32)), n = i => (b.charCodeAt(i) << 24 | b.charCodeAt(i + 1) << 16 | b.charCodeAt(i + 2) << 8 | b.charCodeAt(i + 3)) >>> 0; return b.slice(1, 4) === "PNG" && n(16) > 0 && n(16) <= 96 && n(20) > 0 && n(20) <= 96; } catch (_) { return false; } };

// ---------- cihaz deposu ----------
let dbS = null;
const depo = () => dbS || (dbS = new Promise(ok => { try { const r = indexedDB.open("salvea-cikartma", 1); r.onupgradeneeded = () => r.result.createObjectStore("r"); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (_) { ok(null); } }));
const oku = async k => { const d = await depo(); return d ? new Promise(ok => { try { const r = d.transaction("r").objectStore("r").get(k); r.onsuccess = () => ok(r.result); r.onerror = () => ok(); } catch (_) { ok(); } }) : undefined; };
const yaz = async (k, v) => { const d = await depo(); if (d) try { const s = d.transaction("r", "readwrite").objectStore("r"); v === null ? s.delete(k) : s.put(v, k); } catch (_) {} };
// 600'den fazla resim birikirse en eski görülenlerin yarısı bırakılır
const seyrelt = async () => { const d = await depo(); if (!d) return; try { const s = d.transaction("r", "readwrite").objectStore("r"), n = s.count(); n.onsuccess = () => { if (n.result < 600) return; const L = [], c = s.openCursor(); c.onsuccess = () => { const q = c.result; if (q) { if (q.key[0] !== "@") L.push([q.value.g || 0, q.key]); return q.continue(); } L.sort((a, b) => a[0] - b[0]).slice(0, L.length >> 1).forEach(x => s.delete(x[1])); }; }; } catch (_) {} };
setTimeout(seyrelt, 20000);

// ---------- sunucu ----------
const istek = async (yol, m = "GET", v) => {
  const u = auth.currentUser; if (!u) throw Object.assign(new Error("giriş yok"), { code: "giris" });
  const k = new AbortController(), z = setTimeout(() => k.abort(), 12000);
  try {
    const r = await fetch(KOK + "/mahalleCikartma/" + yol + ".json?auth=" + encodeURIComponent(await u.getIdToken()), { method: m, signal: k.signal, cache: "no-store", ...(v === undefined ? {} : { body: JSON.stringify(v) }) });
    if (!r.ok) throw Object.assign(new Error("sunucu " + r.status), { code: r.status === 401 || r.status === 403 ? "kural" : "ag" });
    return await r.json();
  } finally { clearTimeout(z); }
};
const surum = t => Math.round(+t || 0).toString(36);

// ---------- resim ----------
const bel = new Map(), yolda = new Map();
/** Adresin resmini verir. "" = kaldırılmış, undefined = şu an indirilemedi (sonra yeniden denenir) */
export const resim = adres => {
  if (bel.has(adres)) return Promise.resolve(bel.get(adres)); if (yolda.has(adres)) return yolda.get(adres);
  const e = ADRES.exec(adres); if (!e) return Promise.resolve("");
  const p = (async () => {
    const y = await oku(adres); if (y && gecerli(y.d)) { bel.set(adres, y.d); if (Date.now() - (y.g || 0) > 864e5) yaz(adres, { d: y.d, g: Date.now() }); return y.d; }
    try { const v = await istek(e[1] + "/" + e[2]), d = v && surum(v.t) === e[3] && gecerli(v.d) ? v.d : ""; bel.set(adres, d); if (d) yaz(adres, { d, g: Date.now() }); return d; }
    catch (h) { if (h.code === "kural") { bel.set(adres, ""); return ""; } return undefined; }
  })().finally(() => yolda.delete(adres)); yolda.set(adres, p); return p;
};
export const unut = adres => { bel.set(adres, ""); yaz(adres, null); };
/** Mesajda gösterilecek resim öğesi: önce boş yaprak, sonra çıkartma */
export const resimEl = (adres, sinif, bitti) => { const im = document.createElement("img"); im.className = "ck-r " + (sinif || ""); im.alt = "Çıkartma"; im.draggable = false; let n = 0; im.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"; im.classList.add("bos"); const f = () => resim(adres).then(d => { if (d) { im.src = d; im.classList.remove("bos"); bitti && bitti(d, im); } else if (d === "") { im.classList.replace("bos", "yok"); im.alt = "Kaldırılmış çıkartma"; bitti && bitti("", im); } else if (n++ < 4) setTimeout(() => im.isConnected && f(), 4000 * n); }); f(); return im; };

// ---------- kişinin çıkartma defteri ----------
let def = null, defU = "", taze = false;
const defYaz = () => yaz("@" + defU, { L: def });
/** Defterdeki çıkartmalar [{id,d,t,adres}]. Cihazdaki kopya hemen gelir, sunucuya oturumda bir kez bakılır. */
export const defter = async (yenilendi) => {
  const u = auth.currentUser && auth.currentUser.uid; if (!u) return []; if (defU !== u) { def = null; defU = u; taze = false; }
  if (!def) { const y = await oku("@" + u); if (y && Array.isArray(y.L)) def = y.L.filter(q => gecerli(q.d)); }
  if (!taze) {
    const cek = istek(u).then(v => { if (defU !== u) return def || []; taze = true; const L = Object.entries(v || {}).filter(([, q]) => q && gecerli(q.d)).map(([id, q]) => ({ id, d: q.d, t: q.t, adres: u + "." + id + "." + surum(q.t) })).sort((a, b) => b.t - a.t); const ayni = def && def.length === L.length && L.every((q, i) => q.adres === def[i].adres); def = L; for (const q of L) bel.set(q.adres, q.d); defYaz(); if (!ayni && yenilendi) yenilendi(L); return L; });
    if (!def) return cek; cek.catch(() => {});
  }
  return def;
};
export const ekle = async d => {
  if (!gecerli(d)) throw new Error("Çıkartma hazırlanamadı."); const L = await defter(), u = defU; if (L.some(q => q.d === d)) return L.find(q => q.d === d);
  if (!taze) await istek(u).then(v => { taze = true; def = Object.entries(v || {}).filter(([, q]) => q && gecerli(q.d)).map(([id, q]) => ({ id, d: q.d, t: q.t, adres: u + "." + id + "." + surum(q.t) })).sort((a, b) => b.t - a.t); });
  const dolu = new Set(def.map(q => q.id)); let id = ""; for (let i = 0; i < YER && !id; i++) if (!dolu.has("s" + i)) id = "s" + i;
  if (!id) throw Object.assign(new Error("Defterin dolu. Yer açmak için birini sil."), { code: "dolu" });
  const v = await istek(u + "/" + id, "PUT", { d, t: { ".sv": "timestamp" } }), q = { id, d, t: v.t, adres: u + "." + id + "." + surum(v.t) };
  def.unshift(q); bel.set(q.adres, d); yaz(q.adres, { d, g: Date.now() }); defYaz(); return q;
};
export const sil = async id => { const u = defU; await istek(u + "/" + id, "DELETE"); def = (def || []).filter(q => q.id !== id); defYaz(); };
/** Yetkili: uygunsuz çıkartmayı sahibinin defterinden de kaldırır */
export const kaldir = async adres => { const e = ADRES.exec(adres); if (!e) return; const v = await istek(e[1] + "/" + e[2]); if (v && surum(v.t) === e[3]) await istek(e[1] + "/" + e[2], "DELETE"); unut(adres); };
export const hataYaz = e => e && e.code === "kural" ? "Çıkartmalar henüz açılmadı. Yönetici yeni kuralları yüklemeli." : e && e.code === "dolu" ? e.message : e && /hazırlanamadı/.test(e.message) ? e.message : "Bağlantı kurulamadı, tekrar dene.";

// ---------- peş peşe atmayı önler: en az 5,2 saniye ara, dakikada en çok 5 ----------
const son = [];
export const bekle = () => { const n = Date.now(); while (son.length && n - son[0] > 6e4) son.shift(); const a = son.length ? 5200 - (n - son[son.length - 1]) : 0, b = son.length >= 5 ? 6e4 - (n - son[0]) : 0; return Math.max(0, Math.ceil(Math.max(a, b) / 1000)); };
export const atildi = () => { son.push(Date.now()); };
