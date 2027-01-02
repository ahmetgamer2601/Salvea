// Canavar Arenası: köydeki kapı ve bütün dövüş yerlerinde ortak kılıç çizimi.
// Her şey tuvale çizilir, dışarıdan resim indirilmez; ekrana yazılan metinler sabittir.
import { tuv, tuvO, kilicHD } from "./mahalle-sanat.js?v=2";
import { resimIste } from "./mahalle-bolge.js?v=1";
import { RKILIC, kilicR } from "./mahalle-royal.js?v=17";

const L = (g, x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((r, i) => q.addColorStop(i / (c.length - 1), r)); return q; };
const B = (g, x, y, r, ...c) => { const q = g.createRadialGradient(x, y, 0, x, y, r); c.forEach((e, i) => q.addColorStop(i / (c.length - 1), e)); return q; };
const D = (g, d, f, s, w = 1.4) => { const p = new Path2D(d); if (f) { g.fillStyle = f; g.fill(p); } if (s) { g.strokeStyle = s; g.lineWidth = w; g.stroke(p); } };
const O = (g, x, y, rx, ry, f, s, w = 1) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w; g.stroke(); } };
const K = (g, x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
const eh = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- KILIÇ: elde ve vuruşta aynı çizim ----------
const TEMEL = [["#5a6474", "#cfd6de", "#ffffff"], ["#2f6a9a", "#9fc4e8", "#e6f6ff"], ["#c23a0c", "#ff8a1f", "#ffe08a"], ["#3a1a78", "#8a5cff", "#f0e6ff"]], TEMEL_TAS = ["#c9202f", "#62d0ff", "#ffd257", "#5affea"];
/** Savaşta görünen kılıç: Royal kılıç takılıysa o, yoksa marketteki kılıcın kendisi */
export const silah = (rk, kd) => RKILIC[rk] ? { ad: "r" + rk, res: kilicR(rk), c: RKILIC[rk].c, e: RKILIC[rk].e } : { ad: "t" + kd, res: kilicHD(10 + kd, TEMEL[kd] || TEMEL[0], TEMEL_TAS[kd]), c: TEMEL[kd] || TEMEL[0], e: kd === 2 ? "alev" : kd === 3 ? "bosluk" : "" };
const don9 = new Map(), YON = 32;
/** x, y: elin yeri; a: namlunun yönü; o: ölçek. Dönmüş kareler bir kez üretilir, sonra hazır kullanılır */
export const kilicTut = (c, S, x, y, a, o = .5) => { const n = ((Math.round(a / 6.28319 * YON) % YON) + YON) % YON, key = S.ad + "_" + n + "_" + o; let v = don9.get(key);
  if (!v) { const b = Math.ceil(56 * o * 1.9); v = tuv(b, b, g => { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.translate(b / 2, b / 2); g.rotate(n / YON * 6.28319 + .785); g.scale(o, o); g.drawImage(S.res, -14.6, -41.4); }); don9.set(key, v); }
  c.drawImage(v, Math.round(x - v.width / 2), Math.round(y - v.height / 2)); };
/** Vuruşun arkasında kalan ışıklı yay. a0: başlangıç açısı, a: şimdiki açı */
export const vurusIzi = (c, S, x, y, a0, a, r, g0 = 1) => { const n = 9, d = Math.min(1.7, a - a0) / n; if (d <= 0) return; c.save(); c.lineCap = "butt"; for (let i = 0; i < n; i++) { const b = a - i * d, u = 1 - i / n; for (const [q, w, r9, g] of [[.72, .4, S.c[0], .45], [.84, .24, S.c[1], .75], [.97, .08, S.c[2], .95]]) { c.globalAlpha = u * g * g0; c.strokeStyle = r9; c.lineWidth = Math.max(1.5, r * w * (.45 + u * .55)); c.beginPath(); c.arc(x, y, r * q, b - d - .02, b); c.stroke(); } } c.restore(); };
/** Kılıcın etkisine göre isabet parçacıkları: [vx, vy, renk, ömür, boy] */
const ETKI = { buz: ["#ffffff", "#c4f2ff", "#6cc4f4"], zumrut: ["#ffd257", "#d6ffe6", "#4fdc8a"], ay: ["#ffffff", "#dfe6f6", "#9fb0ff"], alev: ["#fff09a", "#ff8a1f", "#e0301a"], bosluk: ["#f0dcff", "#9a5cff", "#5affea"], kral: ["#fffbe0", "#ffd95a", "#e0304a"], zaman: ["#fff6cc", "#62b8f0", "#ffd257"], simsek: ["#ffffff", "#7ab4ff", "#ffe05a"], kor: ["#ffe88a", "#ff6a1c", "#a81c08"], yildiz: ["#e8fffb", "#ff5a9a", "#5affea"] };
export const etkiParca = e => { const R = ETKI[e]; return R ? Array.from({ length: 10 }, (_, i) => { const a = i * .628 + Math.random() * .4, h = 30 + Math.random() * 55; return [Math.cos(a) * h, Math.sin(a) * h - (e === "alev" || e === "kor" ? 40 : 14), R[i % 3], .35 + Math.random() * .35, i % 3 ? 2 : 3]; }) : []; };
/** Yavaşlayan ya da donan canavarın üstündeki işaret */
export const yavasCiz = (c, x, y, w, zaman, t) => { if (zaman) { O(c, x, y - 4, 7, 7, "#fff6cc", "#a8640c", 1.5); const a = t * 5; c.strokeStyle = "#2a1a2e"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + Math.cos(a) * 5, y - 4 + Math.sin(a) * 5); c.moveTo(x, y - 4); c.lineTo(x, y - 7); c.stroke(); } else for (let i = 0; i < 5; i++) { const a = i * 1.26 + t, X = Math.round(x + Math.cos(a) * w * .5), Y = Math.round(y + 6 + Math.sin(a) * 4 + i % 2 * 6); K(c, X, Y - 2, 1, 5, "#e8fbff"); K(c, X - 2, Y, 5, 1, "#8fd8f8"); } };

/** Royal kılıçların vuruşa kattığı: hasar ve kritik. boss: yavaşlamayan ortak dev */
export const vurusHesap = (e, dm, boss) => { const kr = Math.random() < (e === "ay" ? .3 : e === "yildiz" ? .24 : .15), k = e === "yildiz" ? 1.15 : e === "kral" ? 1.12 : boss && (e === "buz" || e === "zaman") ? 1.08 : boss && e === "alev" ? 1.15 : boss && e === "kor" ? 1.25 : boss && e === "simsek" ? 1.12 : 1; return { dm: Math.max(1, Math.round(dm * k * (.85 + Math.random() * .3) * (kr ? 2 : 1))), kr }; };
/** Canavara yavaşlama (1) ya da donma (2) işler */
export const yavasla = (m, now, boss, n) => { if (n === 1) { if (m.yz && m.yv > now) return; m.yv = now + (boss ? 800 : 1700); m.yk = boss ? .75 : .45; m.yz = 0; } else if (n === 2) { m.yv = now + (boss ? 450 : 1300); m.yk = 0; m.yz = 1; } };
export const etkiNo = e => e === "buz" ? 1 : e === "zaman" && Math.random() < .16 ? 2 : 0;

// ---------- KAPI ----------
export const KW = 208, KH = 164, KX = 104, KZ = 150;
const mesaleler = [[KX - 37, KZ - 46], [KX + 37, KZ - 46]];
const kapi0 = new Map();
/** Taş arena, köydeki binalarla aynı ızgarada: her nokta tam bir piksel, renkler düz tonlu, dışı koyu çizgili.
    Kıvrımlı cephe sütun sütun hesaplanır; içeride tribün ve kum, ortada zafer kapısı. */
const TAS = ["#4e3a30", "#7a5c42", "#a07c56", "#c4a070", "#dfc192", "#f2dfb6", "#fff4d8"], KOY = "#281822";
export const kapiPx = (acik, kis) => { const key = (acik ? 1 : 0) + "_" + (kis ? 1 : 0); let v = kapi0.get(key); if (v) return v; const m = KX, RX = 94, T1 = 46, RY = 20, N = 15, z = KZ - 4;
  v = tuvO(KW, KH, g => { const P = (x, y, f) => K(g, x, y, 1, 1, f), kt = (x, y, w, h, f, i, a) => { K(g, x - 1, y - 1, w + 2, h + 2, KOY); K(g, x, y, w, h, f); if (i) K(g, x, y, w, 1, i); if (a) { K(g, x, y + h - 1, w, 1, a); K(g, x + w - 1, y + 1, 1, h - 1, a); } };
    // iç: arka duvar, tribün basamakları, seyirci ve kum
    for (let y = -RY; y <= RY; y++) for (let x = -RX; x <= RX; x++) { const r = Math.hypot(x / RX, y / RY); if (r > 1) continue; const b = Math.floor((1 - r) * 15), ay = Math.floor((Math.atan2(y / RY, x / RX) + 3.1416) / 6.2832 * 44) % 6 === 0; P(m + x, T1 + y, b < 1 ? TAS[5] : b < 2 ? TAS[2] : r < .47 ? (y > -7 ? (eh(x, y) < .1 ? "#d8ab62" : "#efcf8e") : "#c89a5a") : ay ? TAS[1] : b % 2 ? TAS[3] : TAS[2]); }
    for (let i = 0; i < 90; i++) { const a = Math.PI + (.04 + eh(i, 3) * .92) * Math.PI, r = .57 + (i % 4) * .1, x = Math.round(m + Math.cos(a) * RX * r), y = Math.round(T1 + Math.sin(a) * RY * r); K(g, x, y - 1, 2, 2, ["#c8323c", "#3f6fb5", "#f0b83a", "#4a9450", "#8b5cf6", "#f4f0e4"][i % 6]); K(g, x, y - 3, 2, 2, ["#f1c9a0", "#c98a5a"][i % 2]); }
    // cephe
    for (let x = -RX; x <= RX; x++) { const u = x / RX, d = Math.sqrt(1 - u * u), y0 = Math.round(T1 + d * RY), y1 = Math.round(KZ - 36 + d * 24), aci = Math.acos(-u) / Math.PI * N, k = Math.floor(aci), fr = aci - k - .5, bw = Math.PI / N * RX * d, dx = fr * bw, l = 4.7 - Math.abs(u + .22) * 3.3;
      for (let y = y0; y <= y1; y++) { const h = (y - y0) / (y1 - y0) * 76; let s = Math.floor(l + ((x + y) & 1 ? .28 : -.02)); const sira = Math.floor(h / 5), der = h - sira * 5; if (der < 1) s--; else { const t = (aci * 3 + (sira & 1) * .5) % 1; if (t * bw / 3 < 1) s--; else if (eh(sira, Math.floor(aci * 3 + (sira & 1) * .5)) < .2) s++; }
        if (Math.abs(fr) * bw > bw / 2 - 1.5) s = Math.floor(l) + (fr > 0 ? -2 : 1); // kemer arası sütunlar
        let f = null; for (const [alt, boy, en] of [[27, 17, 4.6], [54, 18, 5]]) { const w = Math.max(1, en * d), q = alt - h, kes = q > boy - w ? Math.sqrt(Math.max(0, w * w - (q - boy + w) ** 2)) : w; if (q >= 0 && q < boy && Math.abs(dx) < kes) { f = q > boy - 3 ? "#1d1220" : dx < -w + 1.4 ? "#1d1220" : "#3a2230"; if ((k + (alt > 30)) % 2 && q > 1 && q < 9 && Math.abs(dx) < w * .5) f = q > 6 ? "#ff9a3a" : q > 3 ? "#ffd257" : "#e0701a"; if (q < 1.5) f = TAS[5]; } else if (q >= 0 && q < boy + 1.6 && Math.abs(dx) < kes + 1.6) s = 6; }
        if (h < 4 || (h > 29 && h < 33) || (h > 57 && h < 61)) s = Math.floor(l) + (h % 28 < 2 || (h > 29 && h < 30.5) || (h > 57 && h < 58.5) ? 2 : 0); if ((h >= 4 && h < 5.3) || (h >= 33 && h < 34.3) || (h >= 61 && h < 62.300)) s = 1; if (h > 70) s = Math.floor(l) - 1 - (h < 71.4 ? 1 : 0);
        P(m + x, y, f || TAS[Math.max(0, Math.min(6, s))]); }
      // mazgal dişleri
      if (Math.floor(Math.acos(-u) / Math.PI * 58) % 2 === 0) { const s = Math.max(1, Math.min(6, Math.floor(l) + 1)); K(g, m + x, y0 - 5, 1, 5, TAS[s]); P(m + x, y0 - 5, kis ? "#ffffff" : TAS[6]); if (kis) P(m + x, y0 - 4, "#e4eef8"); } }
    // bayraklar
    for (const [q, r, r2] of [[-86, "#c8323c", "#8a1c2c"], [-57, "#6a48d8", "#43289a"], [57, "#6a48d8", "#43289a"], [86, "#c8323c", "#8a1c2c"]]) { const x = m + q, y = Math.round(T1 + Math.sqrt(1 - (q / RX) ** 2) * RY) - 6; K(g, x - 1, y - 25, 4, 26, KOY); K(g, x, y - 24, 2, 25, "#8a5a34"); K(g, x, y - 24, 1, 25, "#c08a52"); K(g, x - 1, y - 27, 4, 4, KOY); K(g, x, y - 26, 2, 2, "#ffd257"); for (let i = 0; i < 16; i++) { const o = Math.round(Math.sin(i * .55) * 1.4), b = i > 11 ? 9 - (i - 11) : 9; if (i > 11) { K(g, x + 2 + i, y - 24 + o, 1, 4, KOY); K(g, x + 2 + i, y - 17 + o, 1, 4, KOY); K(g, x + 2 + i, y - 23 + o, 1, 16 - i > 2 ? 2 : 1, r); K(g, x + 2 + i, y - 16 + o, 1, 2, r2); } else { K(g, x + 2 + i, y - 24 + o, 1, b + 2, KOY); K(g, x + 2 + i, y - 23 + o, 1, 6, r); K(g, x + 2 + i, y - 17 + o, 1, 3, r2); } } K(g, x + 6, y - 20, 3, 3, "#ffd257"); }
    // zafer kapısı: basamak, gövde, sütunlar
    for (let i = 0; i < 3; i++) kt(m - 33 - i * 4, z - 4 + i * 4, 66 + i * 8, 4, [TAS[5], TAS[4], TAS[3]][i], TAS[6], TAS[2]);
    kt(m - 30, 68, 60, z - 73, TAS[4]); for (let j = 0; j < 14; j++) { K(g, m - 30, 73 + j * 5, 60, 1, TAS[3]); for (let i = 0; i < 9; i++) { const x = m - 34 + i * 8 + (j & 1) * 4; if (x >= m - 30 && x < m + 30) K(g, x, 69 + j * 5, 1, 4, TAS[3]); if (eh(i, j) < .25 && x > m - 30 && x < m + 22) K(g, x + 1, 69 + j * 5, 7, 4, TAS[5]); } } K(g, m + 24, 69, 6, z - 75, TAS[3]);
    // alınlık
    for (let i = 0; i < 24; i++) { const w = Math.round(34 * (i + 1) / 24); K(g, m - w - 1, 38 + i, w * 2 + 2, 1, KOY); K(g, m - w, 38 + i, w * 2, 1, TAS[5]); K(g, m + Math.round(w * .3), 38 + i, w - Math.round(w * .3), 1, TAS[3]); if (i > 5 && i < 21) { const q = Math.round((i - 5) * 1.42); K(g, m - q - 1, 38 + i, q * 2 + 2, 1, "#ffd257"); K(g, m - q, 38 + i, q * 2, 1, i < 12 ? "#a02038" : "#841830"); } } P(m, 37, KOY); P(m - 1, 37, KOY); kt(m - 36, 61, 72, 6, TAS[5], TAS[6], TAS[2]); K(g, m - 36, 64, 72, 1, TAS[3]);
    // arma: kalkan ve çapraz kılıçlar
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) K(g, m - 1 + s * (4 + i), 56 - i + (i > 6 ? 0 : 0), 2, 1, i < 2 ? "#ffd257" : "#e8eef8"); for (let i = 0; i < 11; i++) { const w = i < 6 ? 5 : 11 - i; K(g, m - w - 1, 47 + i, w * 2 + 2, 1, KOY); K(g, m - w, 47 + i, w * 2, 1, "#ffd257"); if (i > 0 && w > 1) { K(g, m - w + 1, 47 + i, w - 1, 1, "#7a5cf0"); K(g, m, 47 + i, w - 1, 1, "#5a3cc8"); } } K(g, m - 1, 50, 2, 4, "#ffd257"); K(g, m - 2, 51, 4, 2, "#ffd257");
    for (const x of [m - 28, m + 21]) { kt(x, 72, 7, z - 78, TAS[5]); K(g, x, 72, 2, z - 78, TAS[6]); K(g, x + 3, 74, 1, z - 82, TAS[3]); K(g, x + 5, 72, 2, z - 78, TAS[3]); kt(x - 1, 68, 9, 4, "#ffd257", "#fff0a8", "#b87f22"); kt(x - 1, z - 8, 9, 4, TAS[4], TAS[6], TAS[2]); }
    // kemer: koyu ağız, altın çerçeve, taşlar
    const ic = (x, y, w, h) => { const q = z - 4 - y; if (q < 0 || q > h) return false; const o = h - w; return q <= o ? Math.abs(x) <= w : x * x + (q - o) ** 2 <= w * w; };
    for (let y = z - 62; y < z - 4; y++) for (let x = -23; x <= 23; x++) { const X = x + .5; if (ic(X, y, 17.4, 49)) P(m + x, y, "#170a2c"); else if (ic(X, y, 18.4, 50)) P(m + x, y, KOY); else if (ic(X, y, 20.6, 52.2)) P(m + x, y, X < 0 ? "#ffe08a" : "#e0a030"); else if (ic(X, y, 21.6, 53.2)) P(m + x, y, KOY); }
    for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) / 7 * Math.PI, x = Math.round(m + Math.cos(a) * 19.500), y = Math.round(z - 36 + Math.sin(a) * 19.500); K(g, x - 1, y - 1, 3, 3, KOY); K(g, x - 1, y - 1, 2, 2, i & 1 ? "#e8404e" : "#62d0ff"); }
    if (!acik) { for (let i = 0; i < 6; i++) { const x = m - 15 + i * 6; K(g, x - 1, z - 50, 3, 46, KOY); K(g, x, z - 50, 1, 46, "#9aa6ba"); } for (const y of [z - 40, z - 26, z - 12]) { K(g, m - 17, y - 1, 34, 4, KOY); K(g, m - 17, y, 34, 1, "#c4cede"); K(g, m - 17, y + 1, 34, 1, "#6a748a"); } kt(m - 6, z - 32, 12, 11, "#f0b83a", "#fff0a8", "#a86a14"); K(g, m - 1, z - 29, 2, 5, KOY); K(g, m - 3, z - 37, 6, 5, KOY); K(g, m - 2, z - 36, 4, 4, "#170a2c"); }
    for (const [x, y] of mesaleler) { kt(x - 2, y + 2, 3, 9, "#7a4a2a", "#a8693c"); kt(x - 5, y - 2, 9, 4, "#d89a3a", "#ffd257", "#8a5418"); }
    if (kis) for (let x = -RX; x <= RX; x++) { if (Math.abs(x) < 38) continue; const d = Math.sqrt(1 - (x / RX) ** 2), y = Math.round(KZ - 36 + d * 24), h = 3 + Math.round(eh(x >> 2, 5) * 3); K(g, m + x, y - h, 1, h + 2, "#ffffff"); P(m + x, y + 1, "#c4d4e8"); }
    // gladyatör heykelleri
    for (const s of [-1, 1]) { const X = m + s * 47, Y = z + 6, k = (x, y, w, h, f) => K(g, s > 0 ? X + x : X - x - w, Y + y, w, h, f), T = ["#6a645e", "#a29a8e", "#cfc8ba", "#f0ece0"]; k(-11, -12, 22, 13, KOY); k(-10, -11, 20, 3, TAS[6]); k(-9, -8, 18, 8, TAS[4]); k(5, -8, 4, 8, TAS[3]); k(-10, -1, 20, 1, TAS[2]);
      k(-7, -31, 14, 20, KOY); k(-5, -19, 4, 7, T[1]); k(1, -19, 4, 7, T[2]); k(-5, -13, 4, 2, T[0]); k(1, -13, 4, 2, T[1]); k(-6, -30, 12, 9, T[2]); k(-6, -30, 4, 9, T[3]); k(3, -30, 3, 9, T[1]); k(-6, -22, 12, 4, "#8a5a34"); for (const q of [-4, -1, 2]) k(q, -21, 1, 3, "#c08a52"); k(-1, -29, 1, 6, T[1]);
      k(-5, -41, 10, 11, KOY); k(-4, -40, 8, 9, T[2]); k(-4, -40, 3, 9, T[3]); k(0, -36, 4, 2, KOY); k(1, -34, 2, 3, KOY); k(-4, -46, 9, 6, KOY); k(-3, -45, 7, 4, "#c8323c"); k(-3, -45, 7, 1, "#f06a5a"); k(-6, -44, 3, 9, KOY); k(-5, -43, 2, 7, "#a02038");
      k(-14, -30, 10, 14, KOY); k(-13, -29, 8, 12, "#d8a23a"); k(-13, -29, 8, 2, "#ffe08a"); k(-13, -19, 8, 2, "#9a6a1c"); k(-11, -25, 4, 4, "#fff0b0"); k(-10, -24, 2, 2, "#9a6a1c"); k(5, -28, 6, 5, KOY); k(5, -27, 5, 3, T[2]); k(8, -47, 5, 27, KOY); k(9, -46, 3, 21, "#b8c4d8"); k(9, -46, 1, 21, "#ffffff"); k(7, -26, 7, 3, KOY); k(8, -25, 5, 1, "#ffd257"); k(9, -23, 3, 3, "#8a5a34"); }
    if (kis) { for (let i = 0; i < 24; i++) { const w = Math.round(34 * (i + 1) / 24); for (const s of [-1, 1]) K(g, s < 0 ? m - w : m + w - Math.min(w, 5), 38 + i, Math.min(w, 5), 1, i % 5 === 4 ? "#e4eef8" : "#ffffff"); } K(g, m - 36, 60, 72, 2, "#ffffff"); for (let x = -36; x < 36; x += 5) K(g, m + x, 62, 3, eh(x, 1) < .5 ? 1 : 2, "#ffffff"); } });
  // dış çizgi
  { const g = v.getContext("2d"), d = g.getImageData(0, 0, KW, KH), a = d.data, o = new Uint8ClampedArray(a), dol = (x, y) => x >= 0 && y >= 0 && x < KW && y < KH && a[(y * KW + x) * 4 + 3] > 0; for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) if (!dol(x, y) && (dol(x - 1, y) || dol(x + 1, y) || dol(x, y - 1) || dol(x, y + 1))) { const i = (y * KW + x) * 4; o[i] = 40; o[i + 1] = 24; o[i + 2] = 34; o[i + 3] = 255; } for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) { const i = (y * KW + x) * 4, u = (x - KX) / 102, w = (y - KZ + 12) / 25; if (!o[i + 3] && u * u + w * w < 1) { o[i] = 25; o[i + 1] = 20; o[i + 2] = 40; o[i + 3] = 70; } } d.data.set(o); g.putImageData(d, 0, 0); }
  kapi0.set(key, v); return v; };
const girdap = tuvO(35, 50, () => {}), gg = girdap.getContext("2d"), gIm = gg.createImageData(35, 50), gP = new Uint32Array(gIm.data.buffer), GR = ["#170a2c", "#2c1258", "#5a22b0", "#9a4aff", "#dca8ff", "#ffffff"].map(r => { const n = parseInt(r.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; }); let gT = -1;
/** Kapıdaki girdap: her nokta bir piksel, beş düz ton */
const girdapCiz = t => { const n = t * 10 | 0; if (n === gT) return girdap; gT = n; for (let y = 0; y < 50; y++) for (let x = 0; x < 35; x++) { const X = x - 17, q = 49 - y; if (q > 32 ? X * X + (q - 32) ** 2 > 289 : false) continue; const Y = (y - 26) * .74, r = Math.hypot(X, Y), a = Math.sin(Math.atan2(Y, X) * 3 + r * .55 - n * .42), s = r < 3 ? 5 : r < 5 ? 4 : a > .72 ? (r < 11 ? 4 : 3) : a > .2 ? 2 : a > -.4 ? 1 : 0; gP[y * 35 + x] = GR[s]; } gg.putImageData(gIm, 0, 0); return girdap; };
/** Kapının iki hâli oyuncu gelmeden arkada hazırlanır */
export const kapiIsit = async kis => { for (const acik of [0, 1]) { const key = acik + "_" + (kis ? 1 : 0); if (kapi0.has(key)) continue; const c = await resimIste(import.meta.url, "kapiPx", [acik, kis]); if (c && !kapi0.has(key)) kapi0.set(key, c); } };
/** X, Y: kapı eşiğinin ortası (zemin). yazi: oyunun piksel yazı çizicisi */
export const kapiCiz = (c, X, Y, t, acik, kis, yazi, yaziW) => { X = Math.round(X); Y = Math.round(Y); const x0 = X - KX, y0 = Y - KZ; c.imageSmoothingEnabled = false; c.drawImage(kapiPx(acik, kis), x0, y0);
  if (acik) { c.drawImage(girdapCiz(t), X - 18, Y - 58); for (let i = 0; i < 9; i++) { const u = (t * .5 + i / 9) % 1, a = i * 2.4; K(c, Math.round(X + Math.cos(a) * (6 + u * 18)), Math.round(Y - 10 - u * 50), 2, 2, i % 3 ? "#c98aff" : "#ffe9ff"); } K(c, X - 17, Y - 9, 34, 1, "#c98aff"); }
  const f = t * 9 | 0; for (const [x, y] of mesaleler) { const s = (f + (x > KX ? 1 : 0)) % 3, k = (a, b, w, h, r) => K(c, x0 + x - 1 + a, y0 + y - 3 + b, w, h, r); k(-4, -5, 8, 7, "#c8321e"); k(-3 + (s === 1 ? 1 : 0), -9, 5, 4, "#c8321e"); k(-1 + s - 1, -12 - (s === 2 ? 1 : 0), 2, 3, "#e8553f"); k(-3, -4, 6, 6, "#ff8a1f"); k(-2, -7, 3 + (s === 0 ? 1 : 0), 3, "#ff8a1f"); k(-2, -2, 4, 4, "#ffd24a"); k(-1, -4, 2, 2, "#ffd24a"); k(-1, 0, 2, 2, "#fffbd8"); }
  const y = "ARENA", w = yaziW(y) + 18, q = Y - 83, l = Math.round(X - w / 2); K(c, l - 2, q - 2, w + 4, 16, KOY); K(c, l - 1, q - 1, w + 2, 14, "#ffd257"); K(c, l, q, w, 12, "#7a1428"); K(c, l, q, w, 1, "#c8323c"); yazi(c, y, Math.round(X - yaziW(y) / 2), q + 2, "#fff6c0"); };

