// #/rozetler — tüm rozetler, nasıl kazanılır, ilerleme ve alev seviyeleri. Metinler textContent ile yazılır.
import { db } from "../firebase.js";
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { hesapla, rozetSvg, rcss } from "../rozetler.js";
export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Rozetler</b><span>Kazandıkların ve nasıl kazanılır</span></div></header><main class="rzp" id="rzAna"></main>`;
export const max = "720px";
const NS = "http://www.w3.org/2000/svg";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const alevIk = c => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "28"); s.setAttribute("height", "28"); p.setAttribute("d", "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z"); p.setAttribute("fill", c); s.append(p); return s; };
export default async function mount(ctx) {
  rcss(); const me = ctx.me, ana = ctx.$("rzAna"), ogr = me.role === "student", uid = me.uid, sinif = me.sinif + "-" + me.sube;
  const st = { n: 0, toplam: 0, tamam: 0, mesaj: 0, gunSoru: 0, sinifArasi: 0, kisiler: 0 }, kisi = new Set();
  if (ogr && me.okulId) { try {
    (await getDocs(query(collection(db, "soruEsi"), where("uyeler", "array-contains", uid)))).forEach(x => { const e = x.data(); st.n++; st.toplam += (e.say || {})[uid] || 0;
      if (Object.values(e.say || {}).reduce((a, b) => a + b, 0) >= e.hedef) st.tamam++; st.mesaj += (e.mesajlar || []).filter(m => m.u === uid).length; st.gunSoru += Object.values(e.gun || {}).filter(g => g && g[uid] != null).length;
      let f = false; e.uyeler.forEach(u => { if (u !== uid) { kisi.add(u); if (((e.kisi || {})[u] || {}).sinif !== sinif) f = true; } }); if (f) st.sinifArasi++; });
    st.kisiler = kisi.size; } catch (_) {} }
  const liste = hesapla(st), kazan = liste.filter(r => r.ok).length;
  const hero = el("section", "rzp-hero"), sol = el("div"), bar = el("div", "rzp-bar"), dol = el("i");
  dol.style.width = Math.round(kazan / liste.length * 100) + "%"; bar.append(dol);
  sol.append(el("small", "", "ROZET KOLEKSİYONU"), el("b", "", ogr ? kazan + " / " + liste.length : String(liste.length)), el("span", "", ogr ? "rozet kazandın" : "farklı rozet var"), ogr ? bar : el("span"));
  hero.append(sol, rozetSvg(liste.find(r => r.ok) ? liste.filter(r => r.ok).pop().id : "baslangic", 84, !liste.some(r => r.ok) && ogr)); ana.append(hero);
  const g = el("div", "rzp-grid");
  liste.forEach((r, i) => { const k = el("div", "rzp-kart" + (r.ok ? " ok" : "")); k.style.animationDelay = i * 50 + "ms"; k.append(rozetSvg(r.id, 72, ogr && !r.ok), el("b", "", r.ad), el("p", "", r.ac));
    if (ogr) { if (r.ok) k.append(el("span", "rzp-ok", "✓ Kazandın")); else { const b = el("div", "rzp-bar kucuk"), c = el("i"); c.style.width = Math.round(r.cur / r.max * 100) + "%"; b.append(c); k.append(b, el("small", "", r.cur + " / " + r.max)); } } g.append(k); });
  ana.append(el("h3", "rzp-bas", "Tüm rozetler"), g);
  const al = el("section", "rzp-alev"); al.append(el("h3", "", "Alev seviyeleri"), el("p", "", "Çözdüğün soru arttıkça profil fotoğrafının çevresindeki halka yanar. Herkes görebilir."));
  [["#f59e0b", "Seviye 1", "50 soru"], ["#f97316", "Seviye 2", "150 soru"], ["#ef4444", "Seviye 3", "300 soru"]].forEach(([c, a, b], i) => { const r = el("div", "rzp-alr"), m = el("div"); r.style.animationDelay = i * 80 + "ms"; m.append(el("b", "", a), el("small", "", b + " çöz")); r.append(alevIk(c), m); al.append(r); });
  ana.append(al);
  const ip = el("section", "rzp-alev"); ip.append(el("h3", "", "Nasıl daha hızlı kazanırım?"), el("p", "", "Soru arkadaşına katıl, her gün birkaç soru çöz, günün ortak sorusunu cevapla ve eşine mesaj bırak. Farklı sınıftan biriyle eşleşmek ve yeni insanlarla tanışmak ayrı rozetler verir.")); ana.append(ip);
}
