// Rozet sistemi: her rozetin kendine özgü gövdesi, rengi ve simgesi var; hayvan rozetlerinde sitenin kendi hayvan çizimleri kullanılır.
// Metinler textContent ile yazılır; yalnızca kendi (güvenilir) SVG dizelerimiz şablondan okunur.
const NS = "http://www.w3.org/2000/svg";
const S = (t, a, ust) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (ust) ust.append(e); return e; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export function rcss() { if (!document.getElementById("rz-css")) { const l = el("link"); l.id = "rz-css"; l.rel = "stylesheet"; l.href = "rozetler.css?v=3"; document.head.append(l); } }
let PC = null, P = null, SAY = 0;
export const rozetHazir = () => P || (P = import("./pet-cizim.js").then(m => { PC = m; }).catch(() => {}));   // hayvan çizimleri bir kez yüklenir
rozetHazir();
const yil = (n, r1, r2) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? r2 : r1; return (40 + r * Math.cos(a)).toFixed(1) + "," + (38 + r * Math.sin(a)).toFixed(1); }).join(" ");
const SEKIL = {
  hex: [["polygon", { points: "40,6 70,22 70,54 40,70 10,54 10,22" }]], daire: [["circle", { cx: 40, cy: 38, r: 31 }]],
  kalkan: [["path", { d: "M40 6l28 8v22c0 17-12 29-28 36C24 65 12 53 12 36V14z" }]], kare: [["rect", { x: 10, y: 8, width: 60, height: 60, rx: 18 }]],
  sekiz: [["polygon", { points: "28,7 52,7 71,26 71,50 52,69 28,69 9,50 9,26" }]], tac: [["polygon", { points: yil(12, 33, 28) }]],
  elmas: [["polygon", { points: "40,4 72,38 40,72 8,38" }]], ev: [["polygon", { points: "40,5 71,24 62,66 18,66 9,24" }]],
  balon: [["path", { d: "M16 10h48a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H44L32 72V60H16a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" }]],
  kurdele: [["polygon", { points: "24,52 14,78 28,72 34,80 40,56" }], ["polygon", { points: "56,52 66,78 52,72 46,80 40,56" }], ["circle", { cx: 40, cy: 34, r: 28 }]],
  yumurta: [["path", { d: "M40 5C55 5 69 27 69 45a29 29 0 0 1-58 0C11 27 25 5 40 5z" }]],
  kalp: [["path", { d: "M40 71C15 53 7 39 7 27a17 17 0 0 1 33-5 17 17 0 0 1 33 5c0 12-8 26-33 44z" }]],
  yildiz5: [["polygon", { points: yil(5, 36, 17) }]], gem: [["path", { d: "M20 6h40l12 20-32 46L8 26z" }]],
  yaprak: [["path", { d: "M40 5C62 10 74 30 69 51 62 66 47 72 40 72 33 72 18 66 11 51 6 30 18 10 40 5z" }]],
  mühür: [["polygon", { points: yil(16, 34, 29) }]], yildiz6: [["polygon", { points: yil(6, 37, 22) }]]
};
const IK = {
  rocket: "M12 3c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10zM9 16l-3 3M15 16l3 3M12 9.5h.01", target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z",
  kupa: "M8 4h8v6a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 14v4M9 20h6", kitap: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7",
  sapka: "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5", tac: "M3 8l4 4 5-7 5 7 4-4-2 11H5z", sohbet: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  ampul: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z", takas: "M7 7h11l-3-3M17 17H6l3 3", insan: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M17 10a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2 5 5", pati: "M12 20c-3 0-5-2-5-4s2-3 5-3 5 1 5 3-2 4-5 4zM6 11a1.7 2.2 0 1 0 0-4.400zM18 11a1.7 2.2 0 1 0 0-4.400zM10 8a1.7 2.2 0 1 0 0-4.400zM14 8a1.7 2.2 0 1 0 0-4.400z"
};
// renk: [ana, koyu, açık]; hayvan: [tür, evre]
export const ROZET = [
  { id: "baslangic", ad: "Başlangıç", ac: "İlk soru arkadaşı eşleşmen", sekil: "hex", ik: "rocket", renk: ["#6c3df4", "#4a22bd", "#b9a4ff"], k: s => [Math.min(s.n, 1), 1] },
  { id: "hedef", ad: "Hedef Tamam", ac: "Bir ortak hedefi tamamladın", sekil: "daire", ik: "target", renk: ["#2f6f55", "#1f4d3b", "#9fd8bd"], k: s => [Math.min(s.tamam, 1), 1] },
  { id: "takim", ad: "Takım Ruhu", ac: "3 ortak hedef tamamla", sekil: "kalkan", ik: "kupa", renk: ["#f59e0b", "#b45309", "#fde68a"], k: s => [Math.min(s.tamam, 3), 3] },
  { id: "caylak", ad: "Çaylak", ac: "Toplam 50 soru çöz", sekil: "kare", ik: "kitap", renk: ["#2563eb", "#1e40af", "#bfdbfe"], k: s => [Math.min(s.toplam, 50), 50] },
  { id: "usta", ad: "Usta", ac: "Toplam 150 soru çöz", sekil: "sekiz", ik: "sapka", renk: ["#7c3aed", "#5b21b6", "#ddd6fe"], k: s => [Math.min(s.toplam, 150), 150] },
  { id: "efsane", ad: "Efsane", ac: "Toplam 300 soru çöz", sekil: "tac", ik: "tac", renk: ["#eab308", "#a16207", "#fef08a"], k: s => [Math.min(s.toplam, 300), 300] },
  { id: "konuskan", ad: "Konuşkan", ac: "Eşine 10 mesaj gönder", sekil: "balon", ik: "sohbet", renk: ["#0d9488", "#115e59", "#99f6e4"], k: s => [Math.min(s.mesaj, 10), 10] },
  { id: "dusunur", ad: "Düşünür", ac: "Günün ortak sorusunu 5 kez cevapla", sekil: "elmas", ik: "ampul", renk: ["#f97316", "#c2410c", "#fed7aa"], k: s => [Math.min(s.gunSoru, 5), 5] },
  { id: "sinif", ad: "Sınıflar Arası", ac: "Başka sınıftan biriyle eşleş", sekil: "ev", ik: "takas", renk: ["#db2777", "#9d174d", "#fbcfe8"], k: s => [Math.min(s.sinifArasi, 1), 1] },
  { id: "tanis", ad: "Tanışma Ustası", ac: "5 farklı kişiyle eşleş", sekil: "kurdele", ik: "insan", renk: ["#ef4444", "#b91c1c", "#fecaca"], k: s => [Math.min(s.kisiler, 5), 5] },
  { id: "civciv", ad: "Sabahçı Civciv", ac: "Eşine sabah 06.00–10.00 arası 3 mesaj gönder", sekil: "yumurta", ik: "pati", hayvan: ["civciv", 3], renk: ["#fbbf24", "#b45309", "#fef3c7"], k: s => [Math.min(s.sabah, 3), 3] },
  { id: "kedi", ad: "Meraklı Kedi", ac: "Günün ortak sorusunu 10 kez cevapla", sekil: "kalp", ik: "pati", hayvan: ["kedi", 3], renk: ["#ec4899", "#9d174d", "#fbcfe8"], k: s => [Math.min(s.gunSoru, 10), 10] },
  { id: "samur", ad: "Maraton Samuru", ac: "Tek bir eşleşmede 40 soru çöz", sekil: "yildiz5", ik: "pati", hayvan: ["samur", 3], renk: ["#d97706", "#92400e", "#fde68a"], k: s => [Math.min(s.enCok, 40), 40] },
  { id: "penguen", ad: "Sosyal Penguen", ac: "3 farklı sınıftan biriyle eşleş", sekil: "gem", ik: "pati", hayvan: ["penguen", 3], renk: ["#0ea5e9", "#0369a1", "#bae6fd"], k: s => [Math.min(s.sinifSay, 3), 3] },
  { id: "timsah", ad: "Sabırlı Timsah", ac: "5 eşleşmeye katıl", sekil: "yaprak", ik: "pati", hayvan: ["timsah", 3], renk: ["#22c55e", "#15803d", "#bbf7d0"], k: s => [Math.min(s.n, 5), 5] },
  { id: "tavsan", ad: "Çevik Tavşan", ac: "5 ortak hedef tamamla", sekil: "mühür", ik: "pati", hayvan: ["tavsan", 3], renk: ["#a855f7", "#7e22ce", "#e9d5ff"], k: s => [Math.min(s.tamam, 5), 5] },
  { id: "salvea", ad: "Salvea Efsanesi", ac: "Toplam 1000 soru çöz (en zor rozet)", sekil: "yildiz6", ik: "tac", hayvan: ["kedi", 4, "tac"], renk: ["#f59e0b", "#92400e", "#fef08a"], k: s => [Math.min(s.toplam, 1000), 1000] }
];
export const ROZET_ID = ROZET.map(r => r.id);
export const hesapla = st => ROZET.map(r => { const [cur, max] = r.k(st); return { id: r.id, ad: r.ad, ac: r.ac, cur, max, ok: cur >= max }; });
// Eşleşme belgelerinden kişisel istatistik (Firestore'dan gelen düz veri listesi)
export function istatistik(L, uid, sinif) {
  const st = { n: L.length, toplam: 0, tamam: 0, mesaj: 0, sabah: 0, gunSoru: 0, sinifArasi: 0, kisiler: 0, enCok: 0, sinifSay: 0 }, kisi = new Set(), sn = new Set();
  L.forEach(e => { const say = e.say || {}, ben = say[uid] || 0; st.toplam += ben; st.enCok = Math.max(st.enCok, ben); if (Object.values(say).reduce((a, b) => a + b, 0) >= e.hedef) st.tamam++;
    (e.mesajlar || []).forEach(m => { if (m.u === uid) { st.mesaj++; const h = new Date(m.t).getHours(); if (h >= 6 && h < 10) st.sabah++; } });
    st.gunSoru += Object.values(e.gun || {}).filter(g => g && g[uid] != null).length; let f = false;
    (e.uyeler || []).forEach(u => { if (u !== uid) { kisi.add(u); const sf = ((e.kisi || {})[u] || {}).sinif; if (sf && sf !== sinif) { f = true; sn.add(sf); } } }); if (f) st.sinifArasi++; });
  st.kisiler = kisi.size; st.sinifSay = sn.size; return st;
}
function hayvanEkle(g, [tur, evre, giysi], kilit) {
  if (!PC) return false;
  try { const t = document.createElement("template"); t.innerHTML = PC.petSvg({ tur, evre, ruh: "mutlu", giysi: giysi || null, kimlik: "rz" + (++SAY) }); const sv = t.content.firstElementChild; if (!sv) return false;
    sv.removeAttribute("class"); sv.setAttribute("x", 1); sv.setAttribute("y", -14); sv.setAttribute("width", 78); sv.setAttribute("height", 78); sv.setAttribute("overflow", "visible"); if (kilit) sv.style.filter = "grayscale(1) opacity(.55)"; g.append(document.importNode(sv, true)); return true; } catch (_) { return false; }
}
export function rozetSvg(id, boy = 64, kilit = false) {
  const d = ROZET.find(r => r.id === id) || ROZET[0], [ana, koyu, acik] = kilit ? ["#cfd6d2", "#aab3ae", "#e6ebe8"] : d.renk;
  const s = S("svg", { viewBox: "-4 -12 88 98", width: boy, height: Math.round(boy * 98 / 88), class: "rz-svg" + (kilit ? "" : " canli"), "aria-hidden": "true" }), g = S("g", {}, s);
  SEKIL[d.sekil].forEach(([t, a]) => S(t, { ...a, fill: koyu, transform: "translate(0 5)" }, g));
  SEKIL[d.sekil].forEach(([t, a]) => S(t, { ...a, fill: ana }, g));
  const ic = S("g", { transform: "translate(40 38) scale(.84) translate(-40 -38)", fill: "none", stroke: acik, "stroke-width": 2.4, "stroke-opacity": ".6" }, g); SEKIL[d.sekil].slice(-1).forEach(([t, a]) => S(t, a, ic));
  S("path", { d: "M18 22c5-8 14-12 24-12", stroke: "#fff", "stroke-opacity": ".5", "stroke-width": 3.4, "stroke-linecap": "round", fill: "none" }, g);
  if (!(d.hayvan && hayvanEkle(g, d.hayvan, kilit))) { const i = S("g", { transform: "translate(40 38) scale(1.5) translate(-12 -12)", fill: "none", stroke: "#fff", "stroke-width": 1.9, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); S("path", { d: IK[d.ik === "pati" && !d.hayvan ? "pati" : d.ik] }, i); }
  if (kilit) { S("circle", { cx: 62, cy: 66, r: 11, fill: "#6b7570" }, g); S("path", { d: "M57.5 66v-3a4.5 4.5 0 0 1 9 0v3M56 66h12v8H56z", fill: "none", stroke: "#fff", "stroke-width": 1.8, "stroke-linejoin": "round" }, g); }
  else { [[70, 10, 0], [8, 62, 1], [74, 54, 2]].forEach(([x, y, i]) => S("path", { d: "M0-5 1.4-1.4 5 0 1.4 1.4 0 5-1.4 1.4-5 0-1.4-1.4z", transform: "translate(" + x + " " + y + ")", fill: "#fff", class: "rz-par rz-p" + i }, g)); }   // parıltılar
  return s;
}
export function hucre(r, i = 0) {
  rcss(); const h = el("div", "rz-h" + (r.ok ? " ok" : "")); h.style.animationDelay = i * 45 + "ms"; h.title = r.ac; h.append(rozetSvg(r.id, 62, !r.ok), el("b", "", r.ad));
  if (r.ok) h.append(el("small", "", "Kazandın")); else { const b = el("div", "rz-bar"), c = el("i"); c.style.width = Math.round(r.cur / r.max * 100) + "%"; b.append(c); h.append(b, el("small", "", r.cur + " / " + r.max)); }
  return h;
}
export function rozetSerit(ids, boy = 30) {
  rcss(); const k = el("div", "rz-serit"), L = ids.filter(i => ROZET_ID.includes(i));
  L.slice(0, 6).forEach(i => { const w = el("span", "rz-mini"); w.title = ROZET.find(r => r.id === i).ad; w.append(rozetSvg(i, boy)); k.append(w); });
  if (L.length > 6) k.append(el("span", "rz-plus", "+" + (L.length - 6))); return k;
}
export function kutla(r) {
  rcss(); document.querySelector(".rz-ov")?.remove();
  const o = el("div", "rz-ov"), k = el("div", "rz-k"), b = el("button", "rz-btn", "Harika!"), hl = el("i", "rz-hl"); b.type = "button"; o.setAttribute("role", "alertdialog"); o.setAttribute("aria-modal", "true");
  const sv = rozetSvg(r.id, 120); sv.classList.add("rz-buyuk"); k.append(hl, sv, el("small", "", "YENİ ROZET!"), el("h2", "", r.ad), el("p", "", r.ac), b); o.append(k); b.onclick = () => o.remove(); document.body.append(o); b.focus();
}
