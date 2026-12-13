// Rozet sistemi: nadirlik katmanları, gizli rozetler, sınıf rozetleri ve her sayfada çıkan epik kutlama ekranı.
// Metinler textContent ile yazılır; yalnızca kendi (güvenilir) SVG dizelerimiz şablondan okunur.
import { db } from "./firebase.js";
import { collection, query, where, getDocs, getDoc, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
const NS = "http://www.w3.org/2000/svg";
const S = (t, a, ust) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (ust) ust.append(e); return e; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export function rcss() { if (!document.getElementById("rz-css")) { const l = el("link"); l.id = "rz-css"; l.rel = "stylesheet"; l.href = "rozetler.css?v=4"; document.head.append(l); } }
let PC = null, P = null, SAY = 0;
export const rozetHazir = () => P || (P = import("./pet-cizim.js").then(m => { PC = m; }).catch(() => {}));
rozetHazir();
export const NADIR = { yaygin: { ad: "Yaygın", r: "#6b7570" }, nadir: { ad: "Nadir", r: "#2563eb" }, epik: { ad: "Epik", r: "#9333ea" }, efsanevi: { ad: "Efsanevi", r: "#f59e0b" } };
const yil = (n, r1, r2) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? r2 : r1; return (40 + r * Math.cos(a)).toFixed(1) + "," + (38 + r * Math.sin(a)).toFixed(1); }).join(" ");
const SEKIL = {
  hex: [["polygon", { points: "40,6 70,22 70,54 40,70 10,54 10,22" }]], daire: [["circle", { cx: 40, cy: 38, r: 31 }]],
  kalkan: [["path", { d: "M40 6l28 8v22c0 17-12 29-28 36C24 65 12 53 12 36V14z" }]], kare: [["rect", { x: 10, y: 8, width: 60, height: 60, rx: 18 }]],
  sekiz: [["polygon", { points: "28,7 52,7 71,26 71,50 52,69 28,69 9,50 9,26" }]], tac: [["polygon", { points: yil(12, 33, 28) }]],
  elmas: [["polygon", { points: "40,4 72,38 40,72 8,38" }]], ev: [["polygon", { points: "40,5 71,24 62,66 18,66 9,24" }]],
  balon: [["path", { d: "M16 10h48a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H44L32 72V60H16a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" }]],
  kurdele: [["polygon", { points: "24,52 14,78 28,72 34,80 40,56" }], ["polygon", { points: "56,52 66,78 52,72 46,80 40,56" }], ["circle", { cx: 40, cy: 34, r: 28 }]],
  yumurta: [["path", { d: "M40 5C55 5 69 27 69 45a29 29 0 0 1-58 0C11 27 25 5 40 5z" }]], kalp: [["path", { d: "M40 71C15 53 7 39 7 27a17 17 0 0 1 33-5 17 17 0 0 1 33 5c0 12-8 26-33 44z" }]],
  yildiz5: [["polygon", { points: yil(5, 36, 17) }]], gem: [["path", { d: "M20 6h40l12 20-32 46L8 26z" }]], yaprak: [["path", { d: "M40 5C62 10 74 30 69 51 62 66 47 72 40 72 33 72 18 66 11 51 6 30 18 10 40 5z" }]],
  muhur: [["polygon", { points: yil(16, 34, 29) }]], yildiz6: [["polygon", { points: yil(6, 37, 22) }]], ucgen: [["path", { d: "M40 6l34 58a4 4 0 0 1-3.500 6H9.500A4 4 0 0 1 6 64z" }]], plaket: [["rect", { x: 14, y: 4, width: 52, height: 66, rx: 15 }]]
};
const IK = {
  rocket: "M12 3c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10zM9 16l-3 3M15 16l3 3M12 9.5h.01", target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z",
  kupa: "M8 4h8v6a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 14v4M9 20h6", kitap: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7",
  sapka: "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5", tac: "M3 8l4 4 5-7 5 7 4-4-2 11H5z", sohbet: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  ampul: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z", takas: "M7 7h11l-3-3M17 17H6l3 3", insan: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M17 10a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2 5 5",
  pati: "M12 20c-3 0-5-2-5-4s2-3 5-3 5 1 5 3-2 4-5 4zM6 11a1.7 2.2 0 1 0 0-4.4zM18 11a1.7 2.2 0 1 0 0-4.4zM10 8a1.7 2.2 0 1 0 0-4.4zM14 8a1.7 2.2 0 1 0 0-4.4z", bolt: "M13 2L4 14h7l-1 8 9-12h-7z", yildiz: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"
};
// k: kişisel ölçüt; meta: diğer rozetlere bağlı ölçüt. gizli: kazanılana dek silüet.
export const ROZET = [
  { id: "baslangic", ad: "Başlangıç", ac: "İlk soru arkadaşı eşleşmen", nadir: "yaygin", sekil: "hex", ik: "rocket", renk: ["#6c3df4", "#4a22bd", "#b9a4ff"], k: s => [Math.min(s.n, 1), 1] },
  { id: "hedef", ad: "Hedef Tamam", ac: "Bir ortak hedefi tamamladın", nadir: "yaygin", sekil: "daire", ik: "target", renk: ["#2f6f55", "#1f4d3b", "#9fd8bd"], k: s => [Math.min(s.tamam, 1), 1] },
  { id: "takim", ad: "Takım Ruhu", ac: "3 ortak hedef tamamla", nadir: "nadir", sekil: "kalkan", ik: "kupa", renk: ["#f59e0b", "#b45309", "#fde68a"], k: s => [Math.min(s.tamam, 3), 3] },
  { id: "caylak", ad: "Çaylak", ac: "Toplam 50 soru çöz", nadir: "yaygin", sekil: "kare", ik: "kitap", renk: ["#2563eb", "#1e40af", "#bfdbfe"], k: s => [Math.min(s.toplam, 50), 50] },
  { id: "usta", ad: "Usta", ac: "Toplam 150 soru çöz", nadir: "nadir", sekil: "sekiz", ik: "sapka", renk: ["#7c3aed", "#5b21b6", "#ddd6fe"], k: s => [Math.min(s.toplam, 150), 150] },
  { id: "efsane", ad: "Efsane", ac: "Toplam 300 soru çöz", nadir: "epik", sekil: "tac", ik: "tac", renk: ["#eab308", "#a16207", "#fef08a"], k: s => [Math.min(s.toplam, 300), 300] },
  { id: "konuskan", ad: "Konuşkan", ac: "Eşine 10 mesaj gönder", nadir: "yaygin", sekil: "balon", ik: "sohbet", renk: ["#0d9488", "#115e59", "#99f6e4"], k: s => [Math.min(s.mesaj, 10), 10] },
  { id: "dusunur", ad: "Düşünür", ac: "Günün ortak sorusunu 5 kez cevapla", nadir: "nadir", sekil: "elmas", ik: "ampul", renk: ["#f97316", "#c2410c", "#fed7aa"], k: s => [Math.min(s.gunSoru, 5), 5] },
  { id: "sinif", ad: "Sınıflar Arası", ac: "Başka sınıftan biriyle eşleş", nadir: "yaygin", sekil: "ev", ik: "takas", renk: ["#db2777", "#9d174d", "#fbcfe8"], k: s => [Math.min(s.sinifArasi, 1), 1] },
  { id: "tanis", ad: "Tanışma Ustası", ac: "5 farklı kişiyle eşleş", nadir: "nadir", sekil: "kurdele", ik: "insan", renk: ["#ef4444", "#b91c1c", "#fecaca"], k: s => [Math.min(s.kisiler, 5), 5] },
  { id: "civciv", ad: "Sabahçı Civciv", ac: "Eşine sabah 06.00–10.00 arası 3 mesaj gönder", nadir: "nadir", sekil: "yumurta", ik: "pati", hayvan: ["civciv", 3], renk: ["#fbbf24", "#b45309", "#fef3c7"], k: s => [Math.min(s.sabah, 3), 3] },
  { id: "kedi", ad: "Meraklı Kedi", ac: "Günün ortak sorusunu 10 kez cevapla", nadir: "nadir", sekil: "kalp", ik: "pati", hayvan: ["kedi", 3], renk: ["#ec4899", "#9d174d", "#fbcfe8"], k: s => [Math.min(s.gunSoru, 10), 10] },
  { id: "samur", ad: "Maraton Samuru", ac: "Tek bir eşleşmede 40 soru çöz", nadir: "epik", sekil: "yildiz5", ik: "pati", hayvan: ["samur", 3], renk: ["#d97706", "#92400e", "#fde68a"], k: s => [Math.min(s.enCok, 40), 40] },
  { id: "penguen", ad: "Sosyal Penguen", ac: "3 farklı sınıftan biriyle eşleş", nadir: "nadir", sekil: "gem", ik: "pati", hayvan: ["penguen", 3], renk: ["#0ea5e9", "#0369a1", "#bae6fd"], k: s => [Math.min(s.sinifSay, 3), 3] },
  { id: "timsah", ad: "Sabırlı Timsah", ac: "5 eşleşmeye katıl", nadir: "nadir", sekil: "yaprak", ik: "pati", hayvan: ["timsah", 3], renk: ["#22c55e", "#15803d", "#bbf7d0"], k: s => [Math.min(s.n, 5), 5] },
  { id: "tavsan", ad: "Çevik Tavşan", ac: "5 ortak hedef tamamla", nadir: "epik", sekil: "muhur", ik: "pati", hayvan: ["tavsan", 3], renk: ["#a855f7", "#7e22ce", "#e9d5ff"], k: s => [Math.min(s.tamam, 5), 5] },
  { id: "salvea", ad: "Salvea Efsanesi", ac: "Toplam 1000 soru çöz", nadir: "efsanevi", sekil: "yildiz6", ik: "tac", hayvan: ["kedi", 4, "tac"], renk: ["#f59e0b", "#92400e", "#fef08a"], k: s => [Math.min(s.toplam, 1000), 1000] },
  { id: "makine", ad: "Soru Makinesi", ac: "Toplam 500 soru çöz", nadir: "epik", sekil: "plaket", ik: "pati", hayvan: ["samur", 4], renk: ["#0891b2", "#155e75", "#a5f3fc"], k: s => [Math.min(s.toplam, 500), 500] },
  { id: "seri", ad: "Seri Ustası", ac: "Günün sorusunu 5 gün üst üste cevapla", nadir: "epik", sekil: "kalkan", ik: "bolt", renk: ["#e11d48", "#9f1239", "#fecdd3"], k: s => [Math.min(s.seri, 5), 5] },
  { id: "kral", ad: "Hedef Kralı", ac: "10 ortak hedef tamamla", nadir: "epik", sekil: "plaket", ik: "pati", hayvan: ["timsah", 4], renk: ["#65a30d", "#3f6212", "#d9f99d"], k: s => [Math.min(s.tamam, 10), 10] },
  { id: "uclu", ad: "Üçlü Güç", ac: "Üç kişilik bir grupta eşleş", ipucu: "Bazen eşin tek kişi değildir…", gizli: true, nadir: "epik", sekil: "ucgen", ik: "insan", renk: ["#14b8a6", "#0f766e", "#99f6e4"], k: s => [Math.min(s.uclu, 1), 1] },
  { id: "koleksiyon", ad: "Koleksiyoncu", ac: "12 rozet kazan", nadir: "nadir", sekil: "daire", ik: "yildiz", renk: ["#f43f5e", "#9f1239", "#fecdd3"], meta: L => [Math.min(L.filter(r => r.ok).length, 12), 12] },
  { id: "zoo", ad: "Hayvanat Bahçesi", ac: "6 hayvan rozetinin hepsini topla", ipucu: "Altı dost, tek koleksiyon.", gizli: true, nadir: "epik", sekil: "kare", ik: "pati", renk: ["#16a34a", "#166534", "#bbf7d0"], meta: L => { const n = ["civciv", "kedi", "samur", "penguen", "timsah", "tavsan"].filter(i => (L.find(r => r.id === i) || {}).ok).length; return [n, 6]; } },
  { id: "bahce", ad: "Usta Bahçıvan", ac: "Salvea Bahçesi'nde tek oyunda 6000 puan ve 12 bilgi tohumu", nadir: "efsanevi", sekil: "yaprak", ik: "yildiz", hayvan: ["tavsan", 4, "cicektac"], renk: ["#2f6f55", "#1f4d3b", "#bbf7d0"], k: s => [s.bahce || 0, 1] },
  { id: "pazarci", ad: "Dükkânın Gözdesi", ac: "Çiçek Dükkânı'ndan 7 parça al", nadir: "epik", sekil: "kurdele", ik: "takas", renk: ["#e5739d", "#8d2f5c", "#ffe3ee"], k: s => [s.pazarci || 0, 1] },
  { id: "hazine", ad: "Hazine Bahçesi", ac: "Salvea Bahçesi'nde toplam 6000 altın kazan", nadir: "efsanevi", sekil: "gem", ik: "tac", renk: ["#f0b43c", "#8a5d00", "#fff3b0"], k: s => [s.hazine || 0, 1] },
  { id: "tamtakim", ad: "Tam Takım", ac: "Diğer tüm kişisel rozetleri kazan", ipucu: "Hepsini toplayan olursa duyarız.", gizli: true, nadir: "efsanevi", sekil: "yildiz6", ik: "tac", hayvan: ["penguen", 4, "tac"], renk: ["#a855f7", "#581c87", "#f5d0fe"], meta: L => { const d = L.filter(r => r.id !== "tamtakim"); return [d.filter(r => r.ok).length, d.length]; } }
];
// Sınıfça birlikte kazanılan rozetler (sayaçları Worker tutar). alan: toplam | tamam | capraz | kadro
export const SINIF_ROZET = [
  { id: "sinifisinma", ad: "Isınma Turu", ac: "Sınıfça toplam 100 soru çözün", alan: "toplam", max: 100, nadir: "yaygin", sekil: "daire", ik: "rocket", renk: ["#3b82f6", "#1d4ed8", "#bfdbfe"] },
  { id: "sinifruhu", ad: "Sınıf Ruhu", ac: "Sınıfça toplam 500 soru çözün", alan: "toplam", max: 500, nadir: "nadir", sekil: "hex", ik: "insan", renk: ["#6c3df4", "#4a22bd", "#c4b5fd"] },
  { id: "gurur", ad: "Okulun Gururu", ac: "Sınıfça toplam 2000 soru çözün", alan: "toplam", max: 2000, nadir: "epik", sekil: "kalkan", ik: "kupa", renk: ["#f59e0b", "#b45309", "#fde68a"] },
  { id: "altin", ad: "Altın Sınıf", ac: "Sınıfça toplam 5000 soru çözün", ipucu: "Çok büyük bir sayı… birlikte yapılabilir.", gizli: true, alan: "toplam", max: 5000, nadir: "efsanevi", sekil: "yildiz6", ik: "tac", renk: ["#eab308", "#854d0e", "#fef9c3"] },
  { id: "hedefavci", ad: "Hedef Avcıları", ac: "Sınıfça 5 ortak hedef tamamlayın", alan: "tamam", max: 5, nadir: "nadir", sekil: "daire", ik: "target", renk: ["#2f6f55", "#1f4d3b", "#9fd8bd"] },
  { id: "fabrika", ad: "Hedef Fabrikası", ac: "Sınıfça 20 ortak hedef tamamlayın", alan: "tamam", max: 20, nadir: "epik", sekil: "sekiz", ik: "target", renk: ["#16a34a", "#14532d", "#bbf7d0"] },
  { id: "capraz", ad: "Çapraz Dostluk", ac: "3 farklı sınıfla eşleşin", alan: "capraz", max: 3, nadir: "nadir", sekil: "ev", ik: "takas", renk: ["#db2777", "#9d174d", "#fbcfe8"] },
  { id: "kardes", ad: "Okul Kardeşliği", ac: "8 farklı sınıfla eşleşin", alan: "capraz", max: 8, nadir: "epik", sekil: "kurdele", ik: "insan", renk: ["#ef4444", "#991b1b", "#fecaca"] },
  { id: "kadro", ad: "Tam Kadro", ac: "Sınıftan 20 öğrenci soru arkadaşına katılsın", alan: "kadro", max: 20, nadir: "epik", sekil: "tac", ik: "insan", renk: ["#0ea5e9", "#075985", "#bae6fd"] },
  { id: "aile", ad: "Bir Aile", ac: "Sınıftan 30 öğrenci soru arkadaşına katılsın", ipucu: "Herkes bir arada olursa…", gizli: true, alan: "kadro", max: 30, nadir: "efsanevi", sekil: "yildiz5", ik: "kalp", renk: ["#f43f5e", "#881337", "#fecdd3"] }
].map(r => ({ ...r, sinifli: true }));
IK.kalp = "M12 21C5 16 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 7.500-9 12.500z";
export const ROZET_ID = ROZET.map(r => r.id);
const bul = id => ROZET.find(r => r.id === id) || SINIF_ROZET.find(r => r.id === id);
export function hesapla(st) {
  const L = ROZET.filter(r => r.k).map(r => { const [cur, max] = r.k(st); return { id: r.id, ad: r.ad, ac: r.ac, gizli: r.gizli, ipucu: r.ipucu, nadir: r.nadir, cur, max, ok: cur >= max }; });
  ROZET.filter(r => r.meta).forEach(r => { const [cur, max] = r.meta(L); L.push({ id: r.id, ad: r.ad, ac: r.ac, gizli: r.gizli, ipucu: r.ipucu, nadir: r.nadir, cur, max, ok: cur >= max }); });
  return ROZET.map(r => L.find(x => x.id === r.id));
}
export const sinifListe = (d, etiket) => SINIF_ROZET.map(r => { const cur = Math.min((d && d[r.alan]) || 0, r.max); return { id: r.id, ad: r.ad, ac: r.ac, gizli: r.gizli, ipucu: r.ipucu, nadir: r.nadir, sinifli: true, etiket, cur, max: r.max, ok: cur >= r.max }; });
export function istatistik(L, uid, sinif) {
  const st = { n: L.length, toplam: 0, tamam: 0, mesaj: 0, sabah: 0, gunSoru: 0, sinifArasi: 0, kisiler: 0, enCok: 0, sinifSay: 0, uclu: 0, seri: 0 }, kisi = new Set(), sn = new Set(), gunler = new Set();
  try { st.bahce = localStorage.getItem("bahce_rozet_" + uid) ? 1 : 0; ["pazarci", "hazine"].forEach(id => { st[id] = +localStorage.getItem("bahce_rozet_" + id + "_" + uid) ? 1 : 0; }); } catch (_) {}
  L.forEach(e => { const say = e.say || {}, ben = say[uid] || 0; st.toplam += ben; st.enCok = Math.max(st.enCok, ben); if (Object.values(say).reduce((a, b) => a + b, 0) >= e.hedef) st.tamam++; if ((e.uyeler || []).length === 3) st.uclu++;
    (e.mesajlar || []).forEach(m => { if (m.u === uid) { st.mesaj++; const h = new Date(m.t).getHours(); if (h >= 6 && h < 10) st.sabah++; } });
    Object.entries(e.gun || {}).forEach(([g, v]) => { if (v && v[uid] != null) { st.gunSoru++; gunler.add(g); } }); let f = false;
    (e.uyeler || []).forEach(u => { if (u !== uid) { kisi.add(u); const sf = ((e.kisi || {})[u] || {}).sinif; if (sf && sf !== sinif) { f = true; sn.add(sf); } } }); if (f) st.sinifArasi++; });
  const g = [...gunler].sort(); let run = 0, prev = 0; g.forEach(x => { const t = Date.parse(x); run = prev && t - prev === 864e5 ? run + 1 : 1; prev = t; st.seri = Math.max(st.seri, run); });
  st.kisiler = kisi.size; st.sinifSay = sn.size; return st;
}
function hayvanEkle(g, [tur, evre, giysi], kilit) {
  if (!PC) return false;
  try { const t = document.createElement("template"); t.innerHTML = PC.petSvg({ tur, evre, ruh: "mutlu", giysi: giysi || null, kimlik: "rz" + (++SAY) }); const sv = t.content.firstElementChild; if (!sv) return false;
    sv.removeAttribute("class"); sv.setAttribute("x", 1); sv.setAttribute("y", -14); sv.setAttribute("width", 78); sv.setAttribute("height", 78); sv.setAttribute("overflow", "visible"); if (kilit) sv.style.filter = "grayscale(1) opacity(.55)"; g.append(document.importNode(sv, true)); return true; } catch (_) { return false; }
}
export function rozetSvg(id, boy = 64, kilit = false, opt = {}) {
  const d = bul(id) || ROZET[0], sil = kilit && d.gizli, nd = d.nadir || "yaygin", [ana, koyu, acik] = sil ? ["#3a4541", "#27302d", "#55615c"] : kilit ? ["#cfd6d2", "#aab3ae", "#e6ebe8"] : d.renk;
  const s = S("svg", { viewBox: "-8 -14 96 102", width: boy, height: Math.round(boy * 102 / 96), class: "rz-svg" + (kilit ? "" : " canli " + nd), "aria-hidden": "true" }), g = S("g", {}, s);
  if (!kilit && (nd === "epik" || nd === "efsanevi")) { S("circle", { cx: 40, cy: 38, r: 42, fill: "none", stroke: NADIR[nd].r, "stroke-width": 1.6, "stroke-dasharray": "2 5", "stroke-linecap": "round", class: "rz-halka" }, g); if (nd === "efsanevi") S("circle", { cx: 40, cy: 38, r: 47, fill: "none", stroke: NADIR[nd].r, "stroke-width": 1, "stroke-dasharray": "1 7", "stroke-linecap": "round", class: "rz-halka ters" }, g); }
  SEKIL[d.sekil].forEach(([t, a]) => S(t, { ...a, fill: koyu, transform: "translate(0 5)" }, g));
  SEKIL[d.sekil].forEach(([t, a]) => S(t, { ...a, fill: ana }, g));
  const ic = S("g", { transform: "translate(40 38) scale(.84) translate(-40 -38)", fill: "none", stroke: acik, "stroke-width": 2.4, "stroke-opacity": ".6" }, g); SEKIL[d.sekil].slice(-1).forEach(([t, a]) => S(t, a, ic));
  S("path", { d: "M18 22c5-8 14-12 24-12", stroke: "#fff", "stroke-opacity": ".5", "stroke-width": 3.4, "stroke-linecap": "round", fill: "none" }, g);
  if (sil) { const q = S("text", { x: 40, y: 52, "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#fff", "fill-opacity": ".85", class: "rz-soru" }, g); q.textContent = "?"; }
  else if (!(d.hayvan && hayvanEkle(g, d.hayvan, kilit))) { const i = S("g", { transform: "translate(40 " + (d.sinifli ? 30 : 38) + ") scale(" + (d.sinifli ? 1.2 : 1.5) + ") translate(-12 -12)", fill: "none", stroke: "#fff", "stroke-width": 1.9, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); S("path", { d: IK[d.ik] }, i); }
  if (d.sinifli && !sil) { const t = S("text", { x: 40, y: 60, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#fff", stroke: koyu, "stroke-width": 3, "paint-order": "stroke" }, g); t.textContent = opt.etiket || d.etiket || "SINIF"; }
  if (kilit && !sil) { S("circle", { cx: 62, cy: 66, r: 11, fill: "#6b7570" }, g); S("path", { d: "M57.5 66v-3a4.500 4.500 0 0 1 9 0v3M56 66h12v8H56z", fill: "none", stroke: "#fff", "stroke-width": 1.8, "stroke-linejoin": "round" }, g); }
  else if (!kilit) (nd === "efsanevi" ? [[70, 8, 0], [6, 60, 1], [76, 52, 2], [4, 14, 1], [66, 74, 0]] : [[70, 10, 0], [8, 62, 1], [74, 54, 2]]).forEach(([x, y, i]) => S("path", { d: "M0-5 1.4-1.4 5 0 1.4 1.4 0 5-1.4 1.4-5 0-1.4-1.4z", transform: "translate(" + x + " " + y + ")", fill: "#fff", class: "rz-par rz-p" + i }, g));
  return s;
}
export function hucre(r, i = 0) {
  rcss(); const gz = !r.ok && r.gizli, h = el("div", "rz-h n-" + (r.nadir || "yaygin") + (r.ok ? " ok" : "")); h.style.animationDelay = i * 45 + "ms"; h.title = gz ? "Gizli rozet" : r.ac;
  h.append(rozetSvg(r.id, 62, !r.ok, { etiket: r.etiket }), el("b", "", gz ? "Gizli rozet" : r.ad));
  if (r.ok) h.append(el("small", "", "Kazandın")); else if (gz) h.append(el("small", "gz", r.ipucu || "Keşfet!")); else { const b = el("div", "rz-bar"), c = el("i"); c.style.width = Math.round(r.cur / r.max * 100) + "%"; b.append(c); h.append(b, el("small", "", r.cur + " / " + r.max)); if (r.cur / r.max >= .8) h.append(el("em", "rz-yakin", "Çok yakın!")); }
  return h;
}
export function rozetSerit(ids, boy = 30) {
  rcss(); const k = el("div", "rz-serit"), L = ids.filter(i => ROZET_ID.includes(i));
  L.slice(0, 6).forEach(i => { const w = el("span", "rz-mini"); w.title = bul(i).ad; w.append(rozetSvg(i, boy)); k.append(w); });
  if (L.length > 6) k.append(el("span", "rz-plus", "+" + (L.length - 6))); return k;
}
// ---------- Epik kutlama: hangi sayfada olursa olsun tüm ekranı kaplar; birden çok rozet sıraya girer ----------
let Q = [], acik = false;
const azalt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function ses(n) {
  try { if ((localStorage.getItem("salvion_ses") || "tam") === "kapali") return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = new A(), N = [523.25, 659.25, 783.99, 1046.5].concat(n === "epik" || n === "efsanevi" ? [1318.5, 1568] : []);
    N.forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .11; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .55); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .6); }); setTimeout(() => c.close(), 2600); } catch (_) {}
}
function konfeti(o, adet, renkler) {
  const k = el("div", "rz-konf"); for (let i = 0; i < adet; i++) { const p = el("i"); p.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + (6 + Math.random() * 5).toFixed(0) + "px;height:" + (10 + Math.random() * 7).toFixed(0) + "px;background:" + renkler[i % renkler.length] + ";animation-duration:" + (2.4 + Math.random() * 2).toFixed(2) + "s;animation-delay:" + (Math.random() * .7).toFixed(2) + "s;--dx:" + ((Math.random() - .5) * 160).toFixed(0) + "px;--r:" + (360 + Math.random() * 540).toFixed(0) + "deg"; k.append(p); }
  o.append(k); setTimeout(() => k.remove(), 5200);
}
function siradaki() {
  const r = Q.shift(); if (!r) { acik = false; return; } acik = true; rcss(); document.querySelector(".rz-ov")?.remove();
  const d = bul(r.id) || ROZET[0], n = NADIR[d.nadir || "yaygin"], o = el("div", "rz-ov rz-" + (d.nadir || "yaygin")), k = el("div", "rz-k"), sira = Q.length;
  if (!azalt()) { const is = S("svg", { viewBox: "-100 -100 200 200", class: "rz-isin", "aria-hidden": "true" }); for (let i = 0; i < 14; i++) S("polygon", { points: "0,0 -10,-100 10,-100", fill: n.r, "fill-opacity": ".11", transform: "rotate(" + i * 360 / 14 + ")" }, is); o.append(is); }
  const sv = rozetSvg(d.id, 168, false, { etiket: r.etiket }); sv.classList.add("rz-buyuk");
  const et = el("small", "rz-etk", n.ad.toUpperCase() + " ROZET KAZANDIN!"); et.style.color = n.r;
  const btn = el("button", "rz-btn", sira ? "Sıradaki ›" : "Harika!"), alt = el("div", "rz-alt"); btn.type = "button"; o.setAttribute("role", "alertdialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Yeni rozet: " + d.ad);
  alt.append(btn); if (!sira) { const a = el("a", "rz-link", "Tüm rozetlerim ›"); a.href = "#/rozetler"; a.onclick = () => { o.remove(); acik = false; }; alt.append(a); }
  k.append(sv, et, el("h2", "", d.ad), el("p", "", d.ac)); if (sira) k.append(el("span", "rz-sira", "Sırada " + sira + " rozet daha var!")); k.append(alt); o.append(k);
  const kapat = () => { document.removeEventListener("keydown", esc); o.classList.add("kapan"); setTimeout(() => { o.remove(); setTimeout(siradaki, 150); }, 220); }, esc = e => { if (e.key === "Escape") kapat(); };
  btn.onclick = kapat; document.addEventListener("keydown", esc); document.body.append(o); btn.focus();
  if (!azalt()) { const pal = ["#6c3df4", "#f59e0b", "#16a34a", "#ef4444", "#0ea5e9", "#ec4899", n.r]; konfeti(o, d.nadir === "efsanevi" ? 90 : d.nadir === "epik" ? 70 : 48, pal); setTimeout(() => { if (o.isConnected) konfeti(o, 44, pal); }, 1500); }
  ses(d.nadir); try { navigator.vibrate && navigator.vibrate([40, 60, 40, 60, 140]); } catch (_) {}
}
export function kutla(r) { Q.push(r); if (!acik) siradaki(); }
export function rozetKontrol(liste, anahtar) {   // yeni kazanılanı bulur, kutlatır, kazanılanları kaydeder
  let eski = null; try { eski = JSON.parse(localStorage.getItem(anahtar) || "null"); } catch (_) {}
  const kazan = liste.filter(r => r.ok).map(r => r.id); if (Array.isArray(eski)) liste.filter(r => r.ok && !eski.includes(r.id)).forEach(kutla);
  try { localStorage.setItem(anahtar, JSON.stringify(kazan)); } catch (_) {} return kazan;
}
// Kişisel rozetleri hesapla, kutla ve (başkaları görsün diye) özet belgesine yaz
export async function rozetTara(me) {
  await rozetHazir(); const uid = me.uid, sinif = me.sinif + "-" + me.sube;
  try { const A = [["bahce", "bahce_rozet_" + uid], ["pazarci", "bahce_rozet_pazarci_" + uid], ["hazine", "bahce_rozet_hazine_" + uid]].filter(a => !localStorage.getItem(a[1])); if (A.length) { const L = (await getDoc(doc(db, "soruEsiRozet", uid))).data()?.rozet || []; A.forEach(([id, a]) => { if (L.includes(id)) localStorage.setItem(a, "1"); }); } } catch (_) {}   // başka cihazda kazanılan silinmesin
  const s = await getDocs(query(collection(db, "soruEsi"), where("uyeler", "array-contains", uid))), st = istatistik(s.docs.map(x => x.data()), uid, sinif), liste = hesapla(st), kazan = rozetKontrol(liste, "se_rg_" + uid);
  const alev = st.toplam >= 300 ? 3 : st.toplam >= 150 ? 2 : st.toplam >= 50 ? 1 : 0, imza = alev + ":" + st.toplam + ":" + kazan.join(","); let eski = ""; try { eski = localStorage.getItem("se_roz_" + uid) || ""; } catch (_) {}
  if ((alev || kazan.length) && imza !== eski && me.okulId) setDoc(doc(db, "soruEsiRozet", uid), { okulId: me.okulId, alev, toplam: st.toplam, tamam: st.tamam, rozet: kazan, ts: serverTimestamp() }).then(() => { try { localStorage.setItem("se_roz_" + uid, imza); } catch (_) {} }).catch(() => {});
  return { st, liste, alev };
}
export async function sinifDoc(me) { try { const d = await getDoc(doc(db, "sinifRozet", me.okulId + "_" + me.sinif + "-" + me.sube)); return d.exists() ? d.data() : null; } catch (_) { return null; } }
