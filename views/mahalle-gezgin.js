// Gezgin Işıltı Tezgâhı: midillinin çektiği süslü araba köy yollarında tur atar.
// Yeri sunucu saatinden hesaplanır; hiçbir şey gönderilmeden herkes onu aynı anda aynı yerde görür.
const KOY = "#281822", R0 = Math.round, T = 16;
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(R0(x), R0(y), R0(w), R0(h)); };
const tuv = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; if (f) f(g); return c; };
const oval = (g, c, x, y, rx, ry = rx) => { for (let j = -R0(ry); j <= R0(ry); j++) { const w = R0(rx * Math.sqrt(Math.max(0, 1 - j * j / (ry * ry + .6)))); R(g, c, R0(x) - w, R0(y) + j, w * 2 + 1, 1); } };
/** Çizimin dışına tek piksel koyu çizgi geçirir */
const cizgili = (w, h, f) => { const a = tuv(w, h, f), s = tuv(w, h, g => { g.drawImage(a, 0, 0); g.globalCompositeOperation = "source-in"; R(g, KOY, 0, 0, w, h); }); return tuv(w, h, g => { for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(s, x, y); g.drawImage(a, 0, 0); }); };
const SAK = new Map(), S = (ad, f) => { let c = SAK.get(ad); if (!c) SAK.set(ad, c = f()); return c; };

// ---------- Tur: [x, y] köşeler (kare), DUR: durakların köşe kenarındaki yeri ----------
const KOSE = [[49, 39.7], [87.6, 39.7], [87.6, 50.7], [49, 50.7], [49, 67.6], [9.2, 67.6], [9.2, 39.7], [49, 39.7]];
const HIZ = 27, BEKLE = 11, KENAR = []; let TOP = 0;
for (let i = 0; i < KOSE.length - 1; i++) { const [a, b] = KOSE[i], [c, d] = KOSE[i + 1], u = (Math.abs(c - a) + Math.abs(d - b)) * T; KENAR.push({ s: TOP, u, x: a * T, y: b * T, dx: Math.sign(c - a), dy: Math.sign(d - b) }); TOP += u; }
// Duraklar yalnız yatay yollarda: tezgâhın önü hep oyuncuya bakar
const DUR = [[0, 4], [0, 17], [0, 30], [2, 6], [2, 21], [4, 8], [4, 26], [6, 9], [6, 27]].map(([k, x]) => KENAR[k].s + x * T);
export const TUR = TOP / HIZ + DUR.length * BEKLE;
/** ms anındaki yeri: { x, y, yon 0 aşağı 1 sol 2 sağ 3 yukarı, dur, s alınan yol } */
export const gezginYer = ms => { let t = (ms / 1000) % TUR, s = 0, dur = false; for (const d of DUR) { const v = (d - s) / HIZ; if (t < v) break; t -= v; s = d; if (t < BEKLE) { dur = true; t = 0; break; } t -= BEKLE; } if (!dur) s += t * HIZ; s = Math.min(s, TOP - .01); const k = KENAR.findLast ? KENAR.findLast(q => q.s <= s) : [...KENAR].reverse().find(q => q.s <= s), u = s - k.s; return { x: k.x + k.dx * u, y: k.y + k.dy * u, yon: k.dy > 0 ? 0 : k.dy < 0 ? 3 : k.dx < 0 ? 1 : 2, dur, s }; };

// ---------- Renkler ----------
const M = ["#4a2088", "#7440c4", "#9a68ec", "#c4a0ff"], A = ["#a8641c", "#e8a82c", "#ffd86a", "#fff4b0"], AH = ["#5a3218", "#8a5228", "#b87a44", "#e0a468"], P = ["#a83068", "#e0508a", "#ff9ac0"], TU = ["#14606e", "#2391a0", "#4cc4cc", "#a4f0ec"], KR = ["#d8c0a4", "#fff0dc", "#ffffff"];
const yildiz = (g, x, y) => { R(g, A[2], x + 2, y, 1, 5); R(g, A[2], x, y + 2, 5, 1); R(g, A[3], x + 1, y + 1, 3, 3); };
const kalp = (g, x, y, c = P[1], a = "#ffd0dc") => { R(g, c, x, y, 2, 2); R(g, c, x + 3, y, 2, 2); R(g, c, x, y + 1, 5, 2); R(g, c, x + 1, y + 3, 3, 1); R(g, c, x + 2, y + 4, 1, 1); R(g, a, x, y, 1, 1); };
const cicek = (g, x, y, c) => { R(g, c, x + 1, y, 1, 3); R(g, c, x, y + 1, 3, 1); R(g, "#ffe07a", x + 1, y + 1, 1, 1); };
/** Kubbeli çatı: x0-x1 arası, tepesi y0 */
const cati = (g, x0, x1, y0, h, kis) => { const w = x1 - x0; for (let j = 0; j < h; j++) { const u = 1 - j / h, i = Math.pow(u, 2.4) * 11, c = j < 3 ? TU[3] : j < h * .45 ? TU[2] : j < h * .8 ? TU[1] : TU[0]; R(g, c, x0 + i, y0 + j, w - i * 2, 1); } for (let x = x0 + 9; x < x1 - 6; x += 9) { g.globalAlpha = .4; R(g, TU[0], x, y0 + 2, 1, h - 3); R(g, TU[3], x + 1, y0 + 2, 1, h - 5); g.globalAlpha = 1; }
  if (kis) { for (let j = 0; j < 5; j++) { const i = Math.pow(1 - j / h, 2.4) * 11; R(g, j < 3 ? "#ffffff" : "#e4eefa", x0 + i, y0 + j, w - i * 2, 1); } for (let x = x0 + 4, n = 0; x < x1 - 8; x += 7, n++) R(g, n % 3 ? "#ffffff" : "#e4eefa", x, y0 + 4, 5, 2 + n * 3 % 4); }
  R(g, A[1], x0 - 2, y0 + h, w + 4, 3); R(g, A[2], x0 - 2, y0 + h, w + 4, 1); R(g, A[0], x0 - 2, y0 + h + 2, w + 4, 1); for (let x = x0; x < x1; x += 6) { R(g, A[1], x, y0 + h + 3, 4, 1); R(g, A[0], x + 1, y0 + h + 4, 2, 1); } };
const boru = (g, x, y, kis) => { R(g, "#5c5470", x, y + 3, 6, 11); R(g, "#8a82a0", x, y + 3, 2, 11); R(g, "#3a3448", x - 1, y, 8, 3); R(g, kis ? "#ffffff" : "#8a82a0", x - 1, y, 8, 1); };
/** Yan görünüş (sağa bakar): gövde 0-82, zemin y=88 */
const yan = kis => S("yan" + kis, () => cizgili(90, 92, g => { g.translate(4, 2); boru(g, 12, 1, kis); cati(g, 5, 75, 8, 14, kis);
  // iç oda: sıcak ışık, raflar
  R(g, AH[0], 4, 27, 72, 28); R(g, "#3a1f4a", 8, 27, 64, 26); R(g, "#56306a", 8, 27, 64, 5); for (let i = 0; i < 6; i++) { g.globalAlpha = .1; oval(g, "#ffcf7a", 40, 44, 32 - i * 5, 17 - i * 2.6); g.globalAlpha = 1; }
  for (const [x, w] of [[9, 17], [54, 17]]) { R(g, AH[2], x, 41, w, 2); R(g, AH[3], x, 41, w, 1); R(g, KOY, x, 43, w, 1); }
  oval(g, "#8accf0", 14, 37, 3); R(g, "#ffffff", 12, 38, 5, 1); R(g, "#ffffff", 13, 35, 1, 1); R(g, A[1], 11, 40, 7, 1); kalp(g, 20, 35); R(g, "#d8c0a4", 22, 40, 1, 1); yildiz(g, 55, 36); R(g, A[1], 62, 36, 8, 5); R(g, A[3], 62, 36, 8, 1); R(g, "#e0304a", 65, 38, 2, 2);
  cicek(g, 10, 47, "#ff8ab0"); cicek(g, 14, 46, "#ffffff"); cicek(g, 18, 47, "#ffc24a"); R(g, "#3f8a4c", 11, 50, 9, 1); R(g, TU[1], 11, 51, 9, 2); R(g, "#7fd07a", 56, 47, 4, 5); R(g, "#ff9ac0", 62, 46, 4, 6); R(g, "#8ad4ff", 68, 48, 3, 4); R(g, "#ffffff80", 57, 47, 1, 4); R(g, "#ffffff80", 63, 46, 1, 5);
  // oymalı direkler
  for (const x of [4, 72]) { R(g, AH[2], x, 25, 4, 29); R(g, AH[3], x, 25, 1, 29); R(g, AH[1], x + 3, 25, 1, 29); for (const y of [30, 38, 46]) R(g, A[2], x, y, 4, 2); }
  // tente: dilimli, öne taşar
  for (let i = 0; i < 9; i++) { const x = i * 9 - .5, c = i & 1 ? KR : P; R(g, c[1], x, 24, 9, 9); R(g, c[2], x + 1, 24, 7, 2); R(g, c[0], x, 31, 9, 2); R(g, c[1], x + 1, 33, 7, 1); R(g, c[0], x + 2, 34, 5, 1); }
  // tezgâh tablası ve gövde
  R(g, AH[3], -1, 53, 82, 3); R(g, KR[1], -1, 53, 82, 1); R(g, AH[1], -1, 56, 82, 2); R(g, M[1], 3, 58, 74, 15); R(g, M[2], 3, 58, 74, 2); R(g, M[0], 3, 70, 74, 3);
  for (let i = 0; i < 4; i++) { const x = 6 + i * 18; R(g, A[1], x, 60, 15, 10); R(g, M[0], x + 1, 61, 13, 8); R(g, M[1], x + 1, 62, 13, 7); if (i & 1) kalp(g, x + 5, 62, "#ff7aa0"); else yildiz(g, x + 5, 62); R(g, A[3], x, 60, 15, 1); }
  R(g, A[1], 1, 73, 78, 3); R(g, A[2], 1, 73, 78, 1); R(g, A[0], 1, 75, 78, 1); R(g, AH[0], 8, 76, 64, 3); if (kis) { R(g, "#ffffff", -1, 53, 6, 1); R(g, "#ffffff", 74, 53, 7, 1); } }));
/** Ön (0) ve arka (3) görünüş: 52 genişlik, zemin y=88 */
const dik = (yon, kis) => S("dik" + yon + kis, () => cizgili(64, 92, g => { g.translate(6, 2); for (const x of [-2, 49]) { R(g, "#8e1626", x, 60, 5, 26); R(g, "#c8283a", x + 1, 61, 2, 24); R(g, A[2], x + 1, 70, 3, 6); } boru(g, 36, 0, kis);
  for (let j = 0; j < 22; j++) { const w = Math.sqrt(1 - Math.pow(1 - j / 22, 2)) * 26, c = j < 3 ? TU[3] : j < 11 ? TU[2] : TU[1]; R(g, kis && j < 8 ? j < 6 ? "#ffffff" : "#e4eefa" : c, 26 - w, 7 + j, w * 2, 1); } for (let j = 0; j < 14; j++) { const w = Math.sqrt(1 - Math.pow(1 - j / 14, 2)) * 20; R(g, j < 2 ? A[2] : M[1], 26 - w, 15 + j, w * 2, 1); } yildiz(g, 24, 19);
  R(g, A[1], -1, 29, 54, 3); R(g, A[3], -1, 29, 54, 1); R(g, M[1], 3, 32, 46, 41); R(g, M[2], 3, 32, 46, 2); R(g, M[0], 3, 69, 46, 4); for (const x of [3, 45]) { R(g, AH[2], x, 32, 4, 41); R(g, AH[3], x, 32, 1, 41); for (const y of [38, 50, 62]) R(g, A[2], x, y, 4, 2); }
  R(g, A[1], 16, 36, 20, 35); R(g, yon ? AH[2] : "#3a1f4a", 18, 38, 16, 33); if (yon) { for (const x of [23, 28]) R(g, AH[1], x, 38, 1, 33); R(g, "#ffe9a0", 21, 42, 10, 9); kalp(g, 23, 44); R(g, A[2], 31, 56, 2, 2); R(g, AH[3], 15, 73, 22, 3); R(g, AH[1], 15, 76, 22, 2); R(g, AH[3], 13, 80, 26, 3); R(g, AH[1], 13, 83, 26, 2); } else { for (let i = 0; i < 5; i++) { g.globalAlpha = .14; oval(g, "#ffcf7a", 26, 54, 8 - i, 15 - i * 2); g.globalAlpha = 1; } }
  for (const x of [9, 38]) { R(g, A[1], x, 40, 5, 9); R(g, "#ffe9a0", x + 1, 41, 3, 7); R(g, P[1], x, 51, 5, 3); cicek(g, x + 1, 49, "#ffffff"); } R(g, A[1], 1, 73, 50, 3); R(g, A[2], 1, 73, 50, 1); }));
/** Midilli: yan (sağa) 44x46, ön 26x44; f 0-3 adım */
const AT = ["#d8b890", "#f6e2c0", "#fff6e4"], YL = ["#c8386a", "#ff7aa0", "#ffb4cc"];
const atYan = f => S("aty" + f, () => cizgili(46, 46, g => { const b = [[0, 0, 0, 0], [2, -2, -2, 2], [0, 0, 0, 0], [-2, 2, 2, -2]][f]; [[8, 1], [13, 0], [24, 1], [29, 0]].forEach(([x, ar], i) => { const k = b[i]; R(g, ar ? AT[0] : AT[1], x + k * .5, 28, 4, 8); R(g, ar ? AT[0] : AT[1], x + k, 35, 3, 6 - (k ? 1 : 0)); R(g, "#6e4a5a", x + k, 40 - (k ? 1 : 0), 4, 3); });
  for (let i = 0; i < 12; i++) R(g, i < 3 ? YL[2] : i < 8 ? YL[1] : YL[0], 3 - Math.min(3, i * .5), 18 + i, 4, 1); oval(g, AT[0], 19, 25, 14, 7); oval(g, AT[1], 19, 23, 14, 6); R(g, AT[2], 9, 18, 18, 2);
  for (let i = 0; i < 12; i++) R(g, AT[1], 26 + i * .5, 21 - i, 8, 1); R(g, AT[1], 31, 6, 9, 8); R(g, AT[1], 37, 9, 6, 6); R(g, AT[2], 32, 6, 6, 1); R(g, "#f0b8a8", 39, 11, 4, 4); R(g, KOY, 42, 12, 1, 1); R(g, KOY, 36, 9, 2, 2); R(g, "#ffffff", 36, 9, 1, 1); R(g, "#ffa8b4", 35, 12, 2, 1); R(g, AT[1], 32, 2, 3, 5); R(g, "#f0b8a8", 33, 3, 1, 3);
  for (let i = 0; i < 15; i++) R(g, i % 5 < 2 ? YL[2] : i % 5 < 4 ? YL[1] : YL[0], 30 - i * .45 - (i & 1), 4 + i, 4, 1); R(g, YL[1], 34, 4, 4, 3); R(g, YL[2], 35, 4, 2, 1); R(g, M[1], 13, 17, 11, 11); R(g, M[2], 13, 17, 11, 1); R(g, A[2], 13, 27, 11, 2); kalp(g, 16, 20, "#ff7aa0"); R(g, "#c8283a", 27, 19, 9, 2); R(g, A[2], 32, 21, 3, 3); R(g, A[0], 33, 23, 1, 1); R(g, "#c8283a", 37, 8, 1, 6); }));
const atOn = f => S("ato" + f, () => cizgili(28, 48, g => { const k = f & 1 ? (f === 1 ? 1 : -1) : 0; for (const [x, s] of [[7, 1], [16, -1]]) { const u = k * s > 0 ? 2 : 0; R(g, AT[0], x, 30, 5, 13 - u); R(g, "#6e4a5a", x, 41 - u, 5, 3); } oval(g, AT[0], 14, 27, 9, 8); oval(g, AT[1], 14, 25, 9, 7); R(g, M[1], 4, 22, 3, 10); R(g, M[1], 21, 22, 3, 10); R(g, A[2], 4, 31, 3, 1); R(g, A[2], 21, 31, 3, 1); R(g, "#c8283a", 7, 25, 14, 3); oval(g, A[2], 14, 29, 2); R(g, A[0], 14, 30, 1, 1);
  R(g, AT[1], 9, 6, 10, 15); R(g, AT[2], 10, 6, 8, 2); R(g, "#f0b8a8", 9, 16, 10, 6); R(g, KOY, 11, 18, 1, 2); R(g, KOY, 16, 18, 1, 2); for (const x of [9, 17]) { R(g, KOY, x, 11, 2, 3); R(g, "#ffffff", x, 11, 1, 1); } R(g, AT[1], 7, 1, 4, 6); R(g, AT[1], 17, 1, 4, 6); R(g, "#f0b8a8", 8, 2, 2, 4); R(g, "#f0b8a8", 18, 2, 2, 4); R(g, YL[1], 11, 2, 6, 7); R(g, YL[2], 12, 2, 2, 6); R(g, YL[0], 15, 6, 2, 4); }));
const teker = (r, a) => S("tk" + r + a, () => cizgili(r * 2 + 4, r * 2 + 4, g => { const m = r + 2; oval(g, "#8e1626", m, m, r); oval(g, "#e0384a", m, m, r - 1); g.globalCompositeOperation = "destination-out"; oval(g, "#000", m, m, r - 3); g.globalCompositeOperation = "source-over"; for (let i = 0; i < 8; i++) { const b = (i + a / 4) * .7854; for (let j = 1; j < r - 2; j++) R(g, i & 1 ? A[1] : A[2], m + Math.cos(b) * j, m + Math.sin(b) * j, 1, 1); } oval(g, A[1], m, m, 2); R(g, A[3], m - 1, m - 1, 2, 2); }));
const fener = (g, x, y, t, yan) => { const s = R0(Math.sin(t * 2.2 + x) * 1.2); R(g, KOY, x, y, 1, 3); R(g, KOY, x + s - 3, y + 3, 7, 9); R(g, A[1], x + s - 2, y + 4, 5, 7); R(g, yan ? "#fff6c4" : "#ffe07a", x + s - 1, y + 5, 3, 5); R(g, A[0], x + s - 2, y + 11, 5, 1); };
const AMP = ["#ffe07a", "#ff8ab0", "#8ad4ff", "#a4f08a"];
/** Arabayı çizer: (X, Y) tekerleklerin bastığı orta nokta. q: gezginYer sonucu, kisi(yon, f): satıcının karesi */
export const gezginCiz = (g, q, X, Y, t, kis, gece, kisi) => { X = R0(X); Y = R0(Y); const f = q.dur ? 0 : (t * 6 | 0) & 3, sek = q.dur ? 0 : (t * 6 | 0) & 1, el = ((q.s / 3 | 0) % 4 + 4) % 4;
  if (q.yon === 1 || q.yon === 2) { const ters = q.yon === 1; g.save(); g.translate(X, 0); if (ters) g.scale(-1, 1); // arabanın yazısı yok: aynası bozulmaz
    g.globalAlpha = .25; oval(g, "#140c1e", -14, Y, 46, 4); oval(g, "#140c1e", 50, Y, 18, 3); g.globalAlpha = 1;
    R(g, KOY, 22, Y - 19, 24, 4); R(g, AH[2], 23, Y - 18, 22, 2); g.drawImage(teker(11, el), -46, Y - 25); g.drawImage(teker(9, el), 4, Y - 21);
    const y = Y - 91 - sek; g.drawImage(yan(kis), -58, y); if (kisi) g.drawImage(kisi(q.dur ? 0 : ters ? 0 : 0, 0), 0, 0, 24, 23, -26, y + 33, 24, 23); // satıcı tentenin altında, tablanın arkasında
    g.drawImage(yan(kis), 0, 24, 90, 13, -58, y + 24, 90, 13); g.drawImage(yan(kis), 0, 54, 90, 6, -58, y + 54, 90, 6);
    g.drawImage(teker(11, el), -46, Y - 25); g.drawImage(teker(9, el), 4, Y - 21); for (let i = 0; i < 9; i++) { const k = (i + (t * 2.5 | 0)) % 4; R(g, KOY, -53 + i * 9, y + 36 + (i & 1), 3, 4); R(g, (i + (t * 2.5 | 0)) % 3 || gece ? AMP[k] : "#8a7a90", -52 + i * 9, y + 37 + (i & 1), 1, 2); }
    fener(g, 27, y + 30, t, gece); g.drawImage(atYan(f), 32, Y - 44 + (sek && !q.dur ? -1 : 0)); if (q.dur) R(g, YL[1], 33, Y - 20 + Math.sin(t * 3) * 2, 2, 5);
    // çatıdaki flama
    R(g, KOY, -16, y - 5, 2, 15); for (let i = 0; i < 13; i++) { const b = Math.sin(t * 6 - i * .5) * (i * .13); R(g, KOY, -14 - i - (0), y - 6 + b + i * .25, 1, 8 - i * .5); if (i < 12) R(g, i % 6 < 3 ? P[1] : A[2], -14 - i, y - 5 + b + i * .25, 1, 6 - i * .5); } g.restore(); }
  else { g.globalAlpha = .25; oval(g, "#140c1e", X, Y, 32, 5); g.globalAlpha = 1; const y = Y - 91 - sek - (q.yon ? 0 : 8); g.drawImage(dik(q.yon, kis), X - 32, y); for (const m of [-31, 30]) fener(g, X + m - (m > 0 ? 3 : -3), y + 33, t + m, gece); if (!q.yon) { g.drawImage(atOn(f), X - 14, Y - 44); } }
  // baca dumanı ve ışıltılar
  const bx = q.yon === 2 ? X - 39 : q.yon === 1 ? X + 39 : X + 13; for (let i = 0; i < 4; i++) { const u = (t * .45 + i / 4) % 1; g.globalAlpha = (1 - u) * .75; oval(g, i & 1 ? "#ffffff" : "#e6dcf6", bx + Math.sin(u * 5 + i) * 3 - u * 6, Y - 92 - u * 24, 1.5 + u * 3.5); g.globalAlpha = 1; }
  for (let i = 0; i < 5; i++) { const u = (t * .6 + i * .37) % 1; if (u > .55) continue; const sx = X + Math.sin(i * 2.4 + (t * .6 + i * .37 | 0)) * 44, sy = Y - 40 - (i * 13 % 44), n = u < .15 || u > .4 ? 1 : 2; R(g, A[3], sx - n, sy, n * 2 + 1, 1); R(g, A[3], sx, sy - n, 1, n * 2 + 1); } };
/** Haritadaki küçük simge (13x12) */
export const gezginSimge = () => S("simge", () => cizgili(15, 14, g => { g.translate(1, 1); R(g, TU[2], 2, 0, 9, 2); R(g, TU[1], 1, 2, 11, 1); for (let i = 0; i < 4; i++) R(g, i & 1 ? KR[1] : P[1], 1 + i * 3 - (i > 2 ? 0 : 0), 3, 3, 2); R(g, "#3a1f4a", 2, 5, 9, 2); R(g, A[2], 6, 5, 2, 2); R(g, M[1], 1, 7, 11, 3); R(g, A[2], 1, 7, 11, 1); for (const x of [2, 8]) { R(g, "#e0384a", x, 9, 3, 3); R(g, A[2], x + 1, 10, 1, 1); } }));
