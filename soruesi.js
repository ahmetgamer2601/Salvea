// Soru arkadaşı: izleme, soru sayacı ve ana ekran paneli. Tüm metinler textContent ile yazılır (innerHTML'e veri girmez).
import { db } from "./firebase.js";
import { bellekten, DK } from "./okuma.js";
import { bildir } from "./push.js";
import { doc, updateDoc, increment, collection, query, where, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export function css() { if (!document.getElementById("se-css")) { const l = el("link"); l.id = "se-css"; l.rel = "stylesheet"; l.href = "soruesi.css"; document.head.append(l); } }
const NS = "http://www.w3.org/2000/svg";
// Ortak hedef halkası (yalnızca stroke-dashoffset geçişi)
export function halka(oran, boyut = 96) {
  const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("class", "se-halka"); s.style.width = s.style.height = boyut + "px";
  for (const [c, o] of [["iz", 1], ["dolu", Math.max(0, Math.min(1, oran))]]) {
    const k = document.createElementNS(NS, "circle"); k.setAttribute("class", "se-" + c); k.setAttribute("cx", 50); k.setAttribute("cy", 50); k.setAttribute("r", 42);
    k.setAttribute("pathLength", 100); k.style.strokeDasharray = "100"; k.style.strokeDashoffset = c === "iz" ? "0" : "100"; s.append(k);
    if (c === "dolu") requestAnimationFrame(() => requestAnimationFrame(() => { k.style.strokeDashoffset = String(100 - o * 100); }));
  }
  return s;
}
export const kalan = bit => { const dk = Math.max(0, Math.round((bit - Date.now()) / 6e4)), s = Math.floor(dk / 60); return s >= 1 ? s + " sa " + (dk % 60) + " dk" : dk + " dk"; };

// ---- sayaç: her 5 soruda bir (ve sayfadan çıkarken) tek yazma
export function soruEsiSay(uid) {
  try {
    const e = JSON.parse(localStorage.getItem("se_" + uid) || "null"); if (!e || e.bit <= Date.now()) return;
    const n = (+localStorage.getItem("se_n_" + uid) || 0) + 1; localStorage.setItem("se_n_" + uid, String(n)); if (n >= 5) soruEsiAkit(uid);
  } catch (_) {}
}
export async function soruEsiAkit(uid) {
  try {
    const t = +localStorage.getItem("se_n_" + uid) || 0, e = JSON.parse(localStorage.getItem("se_" + uid) || "null"), n = Math.min(t, 5); if (!n || !e || e.bit <= Date.now()) return;
    localStorage.setItem("se_n_" + uid, String(t - n));
    await updateDoc(doc(db, "soruEsi", e.id), { ["say." + uid]: increment(n) });
    const son = +localStorage.getItem("se_b_" + uid) || 0;   // eşe haber: 30 dakikada en çok bir kez (Worker ayrıca 3 saat ve sessiz saat uygular)
    if (Date.now() - son > 18e5) { localStorage.setItem("se_b_" + uid, String(Date.now())); bildir("soruEsi", { id: e.id }).catch(() => {}); }
  } catch (_) {}
}
let dinleyici = false;
// ---- izleme: katılım belgesi + (varsa) eşleşme belgesi; toplam 2 dinleyici
export async function izle(ctx, cb) {
  const { onSnapshot } = await import("https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js"), uid = ctx.me.uid;
  let k = null, es = null, id = null, un = null;
  if (!dinleyici) { dinleyici = true; document.addEventListener("visibilitychange", () => { if (document.hidden) soruEsiAkit(uid); }); addEventListener("pagehide", () => soruEsiAkit(uid)); }
  ctx.leave(() => { if (un) un(); soruEsiAkit(uid); });
  ctx.snap(doc(db, "soruEsiKatilim", uid), s => {
    k = s.exists() ? s.data() : null;
    const bit = k && k.bit ? k.bit.toMillis() : 0, yeni = k && k.esId ? k.esId : null;
    if (yeni !== id) {
      if (un) un(); un = null; id = yeni; es = null;
      if (id) { try { localStorage.setItem("se_" + uid, JSON.stringify({ id, bit })); } catch (_) {} un = onSnapshot(doc(db, "soruEsi", id), x => { es = x.exists() ? { id: x.id, ...x.data() } : null; cb({ k, es, bit }); }, () => {}); }
      else try { localStorage.removeItem("se_" + uid); } catch (_) {}
    }
    cb({ k, es, bit });
  }, () => cb({ k: null, es: null, bit: 0 }));
}
// ---- ana ekran paneli (yalnızca sınıf onaylı öğrenci)
export function soruEsiPanel(ctx) {
  const me = ctx.me; if (!me || me.role !== "student" || me.sinifOnay !== true || !me.okulId || !ctx.root) return;
  css(); const yer = el("div", "se-pano-yer"); ctx.root.prepend(yer);
  izle(ctx, ({ k, es, bit }) => {
    const a = el("a", "se-pano"); a.href = "#/soruesi";
    const metin = el("div", "se-pano-m");
    if (es && es.bit && bit > Date.now()) {
      const top = Object.values(es.say || {}).reduce((x, y) => x + y, 0), es2 = es.uyeler.filter(u => u !== me.uid).map(u => (es.kisi[u] || {}).ad || "Eşin");
      a.append(halka(top / es.hedef, 56)); metin.append(el("small", "", "SORU ARKADAŞIN"), el("b", "", es2.join(" & ")), el("span", "", top + " / " + es.hedef + " soru · " + kalan(bit) + " kaldı"));
    } else if (k && k.bekliyor) { a.classList.add("bek"); a.append(el("i", "se-orbit")); metin.append(el("small", "", "SORU ARKADAŞI"), el("b", "", "Eşin aranıyor"), el("span", "", "Eşleşmeler her gün 16.00'da yapılır"));
    } else { const lg = el("img", "se-logo-k"); lg.src = "soruesi-logo.svg"; lg.alt = ""; a.append(lg); metin.append(el("small", "", "SORU ARKADAŞI"), el("b", "", "Seninle soru çözecek biri var"), el("span", "", "2 gün birlikte çöz, ortak kart kazan")); }
    a.append(metin, el("span", "se-ok", "›")); yer.replaceChildren(a);
  });
}

// ---- başkalarının göreceği alev (soruEsiRozet: yalnızca alev >= 1 olanlar belge açar)
export async function alevHaritasi(okulId) { css(); const m = {}; try { (await bellekten("alevler", 30 * DK, query(collection(db, "soruEsiRozet"), where("okulId", "==", okulId)))).forEach(d => { m[d.id] = d.data(); }); } catch (_) {} return m; }
export async function alevOku(uid) { css(); try { const d = await getDoc(doc(db, "soruEsiRozet", uid)); return d.exists() ? d.data() : null; } catch (_) { return null; } }
export function alevUygula(av, r) { if (av && r && r.alev) av.classList.add("alev" + r.alev); }
