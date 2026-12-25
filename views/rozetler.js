// #/rozetler — kişisel + sınıf rozetleri, gizli rozetler, nadirlik ve ilerleme. Metinler textContent ile yazılır.
import { rozetSvg, rcss, rozetHazir, rozetTara, sinifDoc, sinifListe, hesapla, istatistik, ROZET, SINIF_ROZET, NADIR } from "../rozetler.js";
export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Rozetler</b><span>Kazandıkların ve nasıl kazanılır</span></div></header><main class="rzp" id="rzAna"></main>`;
export const max = "720px";
const NS = "http://www.w3.org/2000/svg";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const alevIk = c => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "28"); s.setAttribute("height", "28"); p.setAttribute("d", "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z"); p.setAttribute("fill", c); s.append(p); return s; };
export default async function mount(ctx) {
  rcss(); const me = ctx.me, ana = ctx.$("rzAna"), ogr = me.role === "student", etiket = me.sinif ? me.sinif + "-" + me.sube : "Sınıf"; await rozetHazir();
  let liste = hesapla(istatistik([], me.uid, etiket)), sinifL = sinifListe(null, etiket);
  if (ogr && me.okulId) { try { const [t, sd] = await Promise.all([rozetTara(me), sinifDoc(me)]); liste = t.liste; sinifL = sinifListe(sd, etiket); } catch (_) {} }
  const kazan = liste.filter(r => r.ok), sk = sinifL.filter(r => r.ok);
  const hero = el("section", "rzp-hero"), sol = el("div"), bar = el("div", "rzp-bar"), dol = el("i"); dol.style.width = Math.round(kazan.length / liste.length * 100) + "%"; bar.append(dol);
  sol.append(el("small", "", "ROZET KOLEKSİYONU"), el("b", "", ogr ? kazan.length + " / " + liste.length : String(liste.length + sinifL.length)), el("span", "", ogr ? "kişisel rozet · " + sk.length + " sınıf rozeti" : "farklı rozet var"), ogr ? bar : el("span"));
  const vit = kazan.length ? kazan.reduce((a, r) => (["yaygin", "nadir", "epik", "efsanevi"].indexOf(r.nadir) >= ["yaygin", "nadir", "epik", "efsanevi"].indexOf(a.nadir) ? r : a)) : null;
  hero.append(sol, rozetSvg(vit ? vit.id : "baslangic", 92, ogr && !vit)); ana.append(hero);
  // nadirlik göstergesi
  const nd = el("div", "rzp-nad"); Object.entries(NADIR).forEach(([k, v]) => { const c = el("span", "rzp-n n-" + k); c.style.setProperty("--n", v.r); c.append(el("i"), document.createTextNode(v.ad + " " + (ogr ? liste.filter(r => r.nadir === k && r.ok).length + "/" : "") + liste.filter(r => r.nadir === k).length)); nd.append(c); }); ana.append(nd);
  // filtre
  let fl = "hepsi"; const fb = el("div", "rzp-f"), kap = el("div");
  const ciz = () => { kap.replaceChildren(); const kart = (r, i) => { const gz = ogr && !r.ok && r.gizli, k = el("div", "rzp-kart n-" + (r.nadir || "yaygin") + (r.ok ? " ok" : "")); k.style.animationDelay = Math.min(i, 12) * 45 + "ms"; k.style.setProperty("--n", NADIR[r.nadir || "yaygin"].r);
      k.append(el("span", "rzp-nd", NADIR[r.nadir || "yaygin"].ad), rozetSvg(r.id, 72, ogr && !r.ok, { etiket: r.etiket }), el("b", "", gz ? "Gizli rozet" : r.ad), el("p", "", gz ? (r.ipucu || "Keşfetmek için oyna!") : r.ac));
      if (ogr) { if (r.ok) k.append(el("span", "rzp-ok", "✓ Kazandın")); else if (!gz) { const b = el("div", "rzp-bar kucuk"), c = el("i"); c.style.width = Math.round(r.cur / r.max * 100) + "%"; b.append(c); k.append(b, el("small", "", r.cur + " / " + r.max)); if (r.cur / r.max >= .8) k.append(el("em", "rz-yakin", "Çok yakın!")); } } return k; };
    const suz = L => L.filter(r => fl === "hepsi" || (fl === "kazandim") === r.ok);
    const bol = (b, a, L) => { const S2 = suz(L); if (!S2.length) return; const g = el("div", "rzp-grid"); S2.forEach((r, i) => g.append(kart(r, i))); kap.append(el("h3", "rzp-bas", b), a ? el("p", "rzp-acik", a) : el("span"), g); };
    bol("Kişisel rozetler", "", liste); bol("Sınıf rozetleri · " + etiket, "Sınıfın hepsi birlikte kazanır. Sıralama ya da karşılaştırma yok, hedef hep beraber.", sinifL);
    if (!kap.children.length) kap.append(el("p", "rzp-acik", "Bu filtrede rozet yok.")); };
  [["hepsi", "Tümü"], ["kazandim", "Kazandıklarım"], ["kilitli", "Kilitli"]].forEach(([k, t]) => { const b = el("button", "mr-chip", t); b.type = "button"; b.setAttribute("aria-pressed", String(k === fl)); b.onclick = () => { fl = k; fb.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); ciz(); }; fb.append(b); });
  if (ogr) ana.append(fb); ana.append(kap); ciz();
  const al = el("section", "rzp-alev"); al.append(el("h3", "", "Alev seviyeleri"), el("p", "", "Çözdüğün soru arttıkça profil fotoğrafının çevresindeki halka yanar. Herkes görebilir."));
  [["#f59e0b", "Seviye 1", "50 soru"], ["#f97316", "Seviye 2", "150 soru"], ["#ef4444", "Seviye 3", "300 soru"]].forEach(([c, a, b], i) => { const r = el("div", "rzp-alr"), m = el("div"); r.style.animationDelay = i * 80 + "ms"; m.append(el("b", "", a), el("small", "", b + " çöz")); r.append(alevIk(c), m); al.append(r); });
  const ip = el("section", "rzp-alev"); ip.append(el("h3", "", "Nasıl daha hızlı kazanırım?"), el("p", "", "Soru arkadaşına katıl, her gün birkaç soru çöz, günün ortak sorusunu cevapla ve eşine mesaj bırak. Gizli rozetleri bulmak için farklı şeyler dene; bazıları sürpriz!")); ana.append(al, ip);
}
