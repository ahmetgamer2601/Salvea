// Oyun Parkı: meydanın hemen güneybatısındaki iki oyun çadırı ve sohbet komutlarının yazım çözümü.
import { portre, yarasaHD } from "./mahalle-sanat.js?v=1";
const T = 16, mk = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; f(g); return c; }, R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const D = (g, r, x, y, a, b = a) => { g.fillStyle = r; for (let j = -b; j <= b; j++) { const w = Math.round(a * Math.sqrt(Math.max(0, 1 - j * j / (b * b)))); if (w) g.fillRect(x - w, y + j, w * 2, 1); } };
/** Karo cinsinden: taş zemin, iki çadırın oturduğu kapalı karolar ve etkileşim noktaları */
export const PARK = { z: [23, 44, 35, 48], x: 29 * T + 8, y: 47 * T, s: { x: 25.5 * T, y: 46 * T }, v: { x: 33.5 * T, y: 46 * T }, kapali: [[23, 27], [31, 35]], ky: 45 };

// ---- çizimler ----
const cadir = (ad, yazi, yaziW, [a1, a2, k, ic, lv, lk], icF, kis) => mk(88, 84, g => {
  R(g, "rgba(20,10,30,.22)", 4, 79, 80, 4); // gövde
  R(g, k, 6, 34, 76, 46); R(g, ic, 9, 36, 70, 30); icF(g);
  for (const x of [6, 78]) { R(g, "#4a2a18", x, 32, 5, 48); R(g, "#8a5a35", x, 32, 2, 48); }
  R(g, "#3a2014", 6, 62, 77, 18); R(g, "#a9743f", 7, 63, 75, 15); R(g, "#d29a5c", 7, 63, 75, 2); for (let x = 16; x < 80; x += 11) R(g, "#7a4d2a", x, 65, 1, 13); // tezgâh
  R(g, "#20122a", 26, 66, 36, 11); R(g, "#ffd257", 27, 67, 34, 9); { const y = "OYNA"; yazi(g, y, 44 - (yaziW(y) >> 1), 68, "#4a1f04"); }
  for (let i = 0; i < 8; i++) { const x = 2 + i * 10.5 | 0, r = i % 2 ? a2 : a1; R(g, "#1d1224", x - 1, 19, 13, 17); R(g, r, x, 20, 11, 13); R(g, r, x + 2, 33, 7, 2); R(g, "#ffffff30", x, 20, 11, 2); R(g, "#00000028", x, 30, 11, 3); } // tente
  R(g, "#1d1224", 0, 2, 88, 19); R(g, lk, 1, 3, 86, 17); R(g, lv, 3, 5, 82, 13); R(g, "#ffffff2e", 3, 5, 82, 2); for (const [x, y] of [[2, 4], [85, 4], [2, 18], [85, 18]]) R(g, "#fff3b0", x, y, 1, 1);
  const w = yaziW(ad); yazi(g, ad, 45 - (w >> 1), 9, "#1d0a24"); yazi(g, ad, 44 - (w >> 1), 8, "#fff3b0"); if (kis) { R(g, "#ffffff", 1, 0, 86, 3); for (let x = 3; x < 86; x += 7) R(g, "#ffffff", x, 3, 4, 1 + x % 3); } });
const S = {};
/** Çizim listesine ekler. o: { L, t, ox, oy, gor, luz, c, yazi, yaziW, kis } */
export const parkCiz = o => { const { L, t, ox, oy, gor, luz, c, yazi, yaziW, kis } = o; if (!gor(PARK.x, PARK.y, 180)) return; const X = v => Math.round(v + ox), Y = v => Math.round(v + oy), q = kis ? 1 : 0;
  const sk = S["s" + q] || (S["s" + q] = cadir("SAKLAMBAÇ", yazi, yaziW, ["#2f9a5a", "#fff6e0", "#1f5a3a", "#143a28", "#2a8a50", "#ffd257"], g => { for (const [x, y, r] of [[30, 58, 11], [46, 56, 13], [60, 59, 10]]) { D(g, "#0f3a22", x, y, r + 1); D(g, "#2f8a48", x, y, r); D(g, "#54b45e", x - 3, y - 4, r >> 1); } for (const [x, y] of [[26, 53], [57, 52], [50, 62], [36, 60]]) R(g, "#ff6a7a", x, y, 2, 2); }, kis));
  const vk = S["v" + q] || (S["v" + q] = cadir("VAMPİR KÖYLÜ", yazi, yaziW, ["#7a1f3a", "#2a1a44", "#1d1230", "#24123c", "#5a1838", "#ffb04a"], g => { D(g, "#ffe6a0", 22, 45, 6); D(g, "#fff6d0", 21, 44, 4); g.drawImage(portre(1), 24, 26, 60, 60); }, kis));
  const tb = S["t" + q] || (S["t" + q] = mk(78, 30, g => { R(g, "#1d1224", 0, 3, 78, 24); R(g, "#ffd257", 1, 4, 76, 22); R(g, "#6c3df4", 3, 6, 72, 18); R(g, "#8d64ff", 3, 6, 72, 3); const y = "OYUN PARKI", w = yaziW(y); yazi(g, y, 40 - (w >> 1), 12, "#24105a"); yazi(g, y, 39 - (w >> 1), 11, "#ffffff"); if (kis) { R(g, "#ffffff", 0, 1, 78, 4); for (let x = 4; x < 76; x += 9) R(g, "#ffffff", x, 5, 5, 1 + x % 2); } }));
  const py = PARK.y - 26; L.push([py, () => { for (const x of [-34, 31]) { R(c, "#3a2014", X(PARK.x + x), Y(py - 84), 4, 84); R(c, "#a9743f", X(PARK.x + x), Y(py - 84), 1, 84); } c.drawImage(tb, X(PARK.x) - 39, Y(py) - 108); const f = (t * 2.87 | 0) % 12; c.drawImage(S["ip" + f] || (S["ip" + f] = mk(232, 24, g => { for (let i = 0; i <= 34; i++) { const u = i / 34, a = 2 + u * 216, b = 12 - Math.sin(u * Math.PI) * 6 + Math.sin(u * Math.PI * 4) * 3 + Math.sin(f * .5236 + i * .5) * .7; if (Math.abs(u - .5) > .16) { const A = a | 0, B = b | 0; R(g, "#3a2418", A, B, 7, 1); if (i % 2) { const r = ["#ffd257", "#ff5a6a", "#5ad0ff", "#6ae89a"][(i >> 1) % 4]; R(g, r, A, B + 1, 4, 3); R(g, r, A + 1, B + 4, 2, 2); } } } })), X(PARK.x - 108) - 2, Y(py - 74) - 12); }]);
  L.push([PARK.s.y, () => { c.drawImage(sk, X(PARK.s.x) - 44, Y(PARK.s.y) - 80); const u = t % 5, k = u < .12 || u > 2.4 && u < 2.5, d = Math.round(Math.sin(t * .9) * 2); if (u < 4.2 && !k) for (const x of [-3, 5]) { R(c, "#ffffff", X(PARK.s.x) + x, Y(PARK.s.y) - 27, 5, 5); R(c, "#1d1224", X(PARK.s.x) + x + 2 + Math.sign(d), Y(PARK.s.y) - 25, 2, 3); } }]);
  L.push([PARK.v.y, () => { c.drawImage(vk, X(PARK.v.x) - 44, Y(PARK.v.y) - 80); const b = yarasaHD((t * 6 | 0) % 3); c.drawImage(b, X(PARK.v.x - 10 + Math.sin(t * .9) * 40) - (b.width >> 2), Y(PARK.v.y - 92 + Math.sin(t * 2.3) * 5), b.width >> 1, b.height >> 1); }]);
  luz.push([PARK.s.x, PARK.s.y - 30, 58, "ev"], [PARK.v.x, PARK.v.y - 30, 58, "ev"], [PARK.x, PARK.y - 90, 46, "ev"]); };

// ---- sohbet komutları ----
const HRF = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
export const sade = y => String(y).toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, h => HRF[h]).replace(/[^a-z0-9]/g, "");
/** Harf hatası sayısı; yan yana iki harfin yer değişmesi tek hata sayılır. */
const fark = (a, b) => { const M = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) M[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { M[i][j] = Math.min(M[i - 1][j] + 1, M[i][j - 1] + 1, M[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) M[i][j] = Math.min(M[i][j], M[i - 2][j - 2] + 1); } return M[a.length][b.length]; };
/** Yazılan komutu bulur: tam ad, sonra başlangıç, sonra küçük yazım hatası. K: [{ ad, es: [] }] */
export const komutBul = (y, K) => { const a = sade(y); if (!a) return null; const A = K.flatMap(k => [k.ad, ...k.es].map(n => [sade(n), k])), t = A.find(q => q[0] === a); if (t) return t[1]; if (a.length > 2) { const b = A.find(q => q[0].startsWith(a)); if (b) return b[1]; } const z = A.map(q => [fark(a, q[0]), q[1], q[0].length]).filter(q => q[0] <= (q[2] > 6 ? 3 : q[2] > 4 ? 2 : q[2] > 3 ? 1 : 0)).sort((m, n) => m[0] - n[0])[0]; return z ? z[1] : null; };
