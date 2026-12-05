// Soru görselleri: soru bankasındaki bildirimli (declarative) tanımlardan SVG üretir.
// Güvenlik: veri hiçbir zaman innerHTML ya da hazır SVG metni olarak sayfaya girmez; yalnızca bilinen öğe ve özellikler
// document.createElementNS ile oluşturulur, sayılar Number() ile doğrulanır, yazılar textContent ile yazılır.
const NS = "http://www.w3.org/2000/svg";
const SAYISAL = new Set(["x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "width", "height"]);
const METIN = new Set(["class", "points", "d", "viewBox", "role", "aria-label", "text-anchor", "aria-hidden"]);
const KIMLIK = /^#?[a-z0-9-]{1,40}$/;   // id ve href yalnızca bu biçimde kabul edilir
const f = v => { const n = Number(v); return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0; };
const mt = v => String(v == null ? "" : v);

function e(tag, at, txt) {
  const n = document.createElementNS(NS, tag);
  for (const k in (at || {})) {
    if (SAYISAL.has(k)) n.setAttribute(k, f(at[k]));
    else if (METIN.has(k)) n.setAttribute(k, mt(at[k]));
    else if ((k === "id" || k === "href") && KIMLIK.test(mt(at[k]))) n.setAttribute(k, mt(at[k]));
  }
  if (txt != null) n.textContent = mt(txt);
  return n;
}
const kok = (w, h, alt, vb) => { const s = e("svg", { viewBox: vb || "0 0 " + f(w) + " " + f(h), role: "img", "aria-label": alt || "Soru görseli", class: "g-svg" }); return s; };
const yaz = (x, y, m, cls, anchor) => e("text", { x, y, class: "g-yz " + (cls || ""), "text-anchor": anchor || "middle" }, m);
const nk = p => f(p[0]) + "," + f(p[1]);
const rad = d => d * Math.PI / 180;

// ---- Genel çizim (geometri, levha, koordinat düzlemi, izohips vb.)
function cizim(sp) {
  const svg = kok(sp.w, sp.h, sp.alt);
  const A = { m: "middle", s: "start", e: "end" };
  for (const o of sp.o || []) {
    const sty = mt(o.s);
    switch (o.t) {
      case "gen": svg.append(e("polygon", { points: o.p.map(nk).join(" "), class: "g-cz g-" + (sty.includes("d2") ? "d2" : "d1") + (o.k ? " k" : "") })); break;
      case "cok": svg.append(e("polyline", { points: o.p.map(nk).join(" "), class: "g-cz " + sty })); break;
      case "cz": svg.append(e("line", { x1: o.a[0], y1: o.a[1], x2: o.b[0], y2: o.b[1], class: "g-cz " + sty })); break;
      case "ok": {
        const [x1, y1] = o.a, [x2, y2] = o.b, ang = Math.atan2(y2 - y1, x2 - x1), L = 10, W = 5;
        svg.append(e("line", { x1, y1, x2: x2 - Math.cos(ang) * L * .6, y2: y2 - Math.sin(ang) * L * .6, class: "g-cz " + sty }));
        const p1 = [x2, y2], p2 = [x2 - Math.cos(ang) * L + Math.sin(ang) * W, y2 - Math.sin(ang) * L - Math.cos(ang) * W], p3 = [x2 - Math.cos(ang) * L - Math.sin(ang) * W, y2 - Math.sin(ang) * L + Math.cos(ang) * W];
        svg.append(e("polygon", { points: [p1, p2, p3].map(nk).join(" "), class: "g-okbas " + sty })); break;
      }
      case "daire": svg.append(e("circle", { cx: o.c[0], cy: o.c[1], r: o.r, class: "g-cz g-" + (sty.includes("d2") ? "d2" : sty.includes("d1") ? "d1" : "d0") + (sty.includes("bos") ? " bos" : "") + (o.k ? " k" : "") })); break;
      case "elips": svg.append(e("ellipse", { cx: o.c[0], cy: o.c[1], rx: o.rx, ry: o.ry, class: "g-cz g-" + (sty.includes("d1") ? "d1" : "d0") + (sty.includes("v") ? " v" : "") })); break;
      case "yay": {   // açılar matematikteki gibi: +x ekseninden saat yönünün tersine, derece
        const [cx, cy] = o.c, r = f(o.r), a1 = rad(o.a1), a2 = rad(o.a2);
        const P = a => [cx + r * Math.cos(a), cy - r * Math.sin(a)], p1 = P(a1), p2 = P(a2), buyuk = Math.abs(o.a2 - o.a1) > 180 ? 1 : 0, sw = o.a2 >= o.a1 ? 0 : 1;
        const d = "M" + nk(p1) + " A" + r + " " + r + " 0 " + buyuk + " " + sw + " " + nk(p2) + (o.dilim ? " L" + nk([cx, cy]) + " Z" : "");
        svg.append(e("path", { d, class: "g-cz g-" + (o.dilim ? (sty.includes("d2") ? "d2" : "d1") : "d0") + " " + sty })); break;
      }
      case "yz": svg.append(yaz(o.p[0], o.p[1], o.m, sty, A[o.h || "m"] === "middle" ? "middle" : A[o.h])); break;
      case "dik": {   // dik açı işareti: köşe p, iki yön birim vektörü
        const [x, y] = o.p, k = o.k || 10, [a, b] = o.v1, [c, d] = o.v2;
        svg.append(e("polyline", { points: [[x + a * k, y + b * k], [x + (a + c) * k, y + (b + d) * k], [x + c * k, y + d * k]].map(nk).join(" "), class: "g-cz i" })); break;
      }
      case "nokta": svg.append(e("circle", { cx: o.p[0], cy: o.p[1], r: o.r || 3.5, class: "g-nokta " + sty })); break;
    }
  }
  return svg;
}

// ---- Eksen ve ızgara (sütun/çizgi grafikleri için)
function eksenler(svg, L, T, W, H, ymin, ymax, adim, birim) {
  for (let v = ymin; v <= ymax + 1e-9; v += adim) {
    const y = T + H * (1 - (v - ymin) / (ymax - ymin));
    svg.append(e("line", { x1: L, y1: y, x2: L + W, y2: y, class: "g-izgara" }));
    svg.append(yaz(L - 6, y + 4, v, "k", "end"));
  }
  if (birim) svg.append(yaz(4, T - 10, birim, "k", "start"));
  svg.append(e("line", { x1: L, y1: T, x2: L, y2: T + H, class: "g-eksen" }));
  svg.append(e("line", { x1: L, y1: T + H, x2: L + W, y2: T + H, class: "g-eksen" }));
}
function sutunCizgi(sp, cizgiMi) {
  const W0 = 360, H0 = 230, L = 46, T = 28, W = 296, H = 150, svg = kok(W0, H0, sp.alt), ymin = sp.ymin || 0, n = sp.d.length, bw = W / n;
  eksenler(svg, L, T, W, H, ymin, sp.ymax, sp.adim, sp.birim);
  const Y = v => T + H * (1 - (v - ymin) / (sp.ymax - ymin));
  const pts = [];
  sp.d.forEach((v, i) => {
    const cx = L + bw * (i + .5);
    if (cizgiMi) { pts.push([cx, Y(v)]); }
    else svg.append(e("rect", { x: cx - bw * .3, y: Y(v), width: bw * .6, height: T + H - Y(v), class: "g-bar" }));
    svg.append(yaz(cx, T + H + 16, sp.e[i], "k"));
    if (sp.deger !== false) svg.append(yaz(cx, Y(v) - 6, v, ""));
  });
  if (cizgiMi) { svg.append(e("polyline", { points: pts.map(nk).join(" "), class: "g-line" })); pts.forEach(p => svg.append(e("circle", { cx: p[0], cy: p[1], r: 3.5, class: "g-pt" }))); }
  if (sp.baslik) svg.append(yaz(L + W / 2, 14, sp.baslik, "v"));
  return svg;
}

// ---- İklim grafiği: sütun = yağış (mm, sağ eksen), çizgi = sıcaklık (°C, sol eksen)
function iklim(sp) {
  const W0 = 360, H0 = 236, L = 40, T = 30, W = 280, H = 160, svg = kok(W0, H0, sp.alt), ay = ["O", "Ş", "M", "N", "M", "H", "T", "A", "E", "E", "K", "A"], bw = W / 12;
  const tmin = -10, tmax = 40, pmax = 200;
  for (let v = tmin; v <= tmax; v += 10) { const y = T + H * (1 - (v - tmin) / (tmax - tmin)); svg.append(e("line", { x1: L, y1: y, x2: L + W, y2: y, class: "g-izgara" })); svg.append(yaz(L - 5, y + 4, v, "k", "end")); }
  for (let v = 0; v <= pmax; v += 50) { const y = T + H * (1 - v / pmax); svg.append(yaz(L + W + 5, y + 4, v, "k", "start")); }
  svg.append(yaz(L - 5, T - 10, "°C", "k", "end")); svg.append(yaz(L + W + 5, T - 10, "mm", "k", "start"));
  svg.append(e("line", { x1: L, y1: T, x2: L, y2: T + H, class: "g-eksen" })); svg.append(e("line", { x1: L + W, y1: T, x2: L + W, y2: T + H, class: "g-eksen" }));
  const y0 = T + H * (1 - (0 - tmin) / (tmax - tmin));
  svg.append(e("line", { x1: L, y1: y0, x2: L + W, y2: y0, class: "g-eksen" }));
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const cx = L + bw * (i + .5), ph = H * sp.yag[i] / pmax;
    svg.append(e("rect", { x: cx - bw * .32, y: T + H - ph, width: bw * .64, height: ph, class: "g-bar" }));
    pts.push([cx, T + H * (1 - (sp.sic[i] - tmin) / (tmax - tmin))]);
    svg.append(yaz(cx, T + H + 16, ay[i], "k"));
  }
  svg.append(e("polyline", { points: pts.map(nk).join(" "), class: "g-line" })); pts.forEach(p => svg.append(e("circle", { cx: p[0], cy: p[1], r: 3, class: "g-pt" })));
  svg.append(yaz(L + W / 2, 14, sp.baslik || "Aylık sıcaklık ve yağış", "v"));
  svg.append(e("rect", { x: L + 4, y: H0 - 14, width: 10, height: 8, class: "g-bar" })); svg.append(yaz(L + 18, H0 - 6, "Yağış", "k", "start"));
  svg.append(e("line", { x1: L + 70, y1: H0 - 10, x2: L + 86, y2: H0 - 10, class: "g-line" })); svg.append(yaz(L + 90, H0 - 6, "Sıcaklık", "k", "start"));
  return svg;
}

// ---- Nüfus piramidi: yaş grupları alttan üste, yüzde değerleri
function piramit(sp) {
  const W0 = 360, H0 = 250, cx = 180, gap = 46, bw = 112, T = 28, rowH = 20, n = sp.erkek.length, mx = sp.mx || 15, svg = kok(W0, H0, sp.alt);
  const gruplar = sp.yas || ["0-9", "10-19", "20-29", "30-39", "40-49", "50-59", "60-69", "70-79", "80+"];
  svg.append(yaz(cx - gap / 2 - bw / 2, 16, "Erkek", "v")); svg.append(yaz(cx + gap / 2 + bw / 2, 16, "Kadın", "v"));
  for (let i = 0; i < n; i++) {
    const y = T + (n - 1 - i) * rowH, we = bw * sp.erkek[i] / mx, wk = bw * sp.kadin[i] / mx;
    svg.append(e("rect", { x: cx - gap / 2 - we, y: y + 2, width: we, height: rowH - 4, class: "g-erk" }));
    svg.append(e("rect", { x: cx + gap / 2, y: y + 2, width: wk, height: rowH - 4, class: "g-kad" }));
    svg.append(yaz(cx, y + rowH / 2 + 4, gruplar[i], "k"));
  }
  const yb = T + n * rowH;
  for (let v = 5; v <= mx; v += 5) {
    const dx = bw * v / mx;
    svg.append(yaz(cx - gap / 2 - dx, yb + 14, "%" + v, "k")); svg.append(yaz(cx + gap / 2 + dx, yb + 14, "%" + v, "k"));
  }
  return svg;
}

// ---- Yüzdelik yığılmış yatay çubuklar (ör. sektörlerin istihdamdaki payı)
function yigin(sp) {
  const W0 = 360, L = 78, W = 262, rowH = 38, T = 44, H0 = T + sp.s.length * rowH + 10, svg = kok(W0, H0, sp.alt);
  sp.e.forEach((et, i) => { const x = L + i * 88; svg.append(e("rect", { x, y: 12, width: 10, height: 10, class: "g-s" + (i + 1) })); svg.append(yaz(x + 14, 21, et, "k", "start")); });
  sp.s.forEach((sat, r) => {
    const y = T + r * rowH; let x = L;
    svg.append(yaz(L - 8, y + 21, sat.ad, "", "end"));
    sat.d.forEach((v, i) => { const w = W * v / 100; svg.append(e("rect", { x, y, width: w, height: 28, class: "g-s" + (i + 1) })); if (v >= 8) svg.append(yaz(x + w / 2, y + 19, "%" + v, "b-s")); x += w; });
  });
  return svg;
}

// ---- Türkiye haritası (il düzeyi). v: vurgulu il kimlikleri, v2: ikinci renk
// İl geometrisi sayfada yalnızca bir kez (gizli bir <svg> içinde) tutulur; her harita <use> ile ona başvurur. Böylece onlarca harita kartı
// belleği ve çizim süresini şişirmez.
let tanim = null;
function haritaTanimlari() {
  return tanim || (tanim = import("./harita-tr.js").then(({ HARITA, HARITA_VB }) => {
    if (!document.getElementById("sq-harita-tanim")) {
      const s = e("svg", { id: "sq-harita-tanim", class: "g-gizli", "aria-hidden": "true", width: 0, height: 0 }), d = e("defs");
      for (const id in HARITA) d.append(e("path", { id: "il-" + id, d: HARITA[id].d }));
      s.append(d); document.body.append(s);
    }
    return { HARITA, HARITA_VB };
  }));
}
async function harita(sp) {
  const { HARITA, HARITA_VB } = await haritaTanimlari();
  const svg = kok(0, 0, sp.alt, HARITA_VB), v = new Set(sp.v || []), v2 = new Set(sp.v2 || []);
  for (const id in HARITA) svg.append(e("use", { href: "#il-" + id, class: "g-il" + (v.has(id) ? " v" : v2.has(id) ? " v2" : "") }));
  if (v.size && v.size <= 3) for (const id of v) { const p = HARITA[id]; if (p) svg.append(e("circle", { cx: p.m[0], cy: p.m[1], r: 34, class: "g-halka" })); }   // küçük illeri gözle bulmak için halka
  svg.setAttribute("class", "g-svg g-harita");
  return svg;
}

const TURLER = { cizim, sutun: s => sutunCizgi(s, false), cizgi: s => sutunCizgi(s, true), iklim, piramit, yigin, harita };
export async function gorselOlustur(sp) {
  const fn = sp && TURLER[sp.t];
  if (!fn) throw new Error("Bilinmeyen görsel türü");
  return fn(sp);
}
