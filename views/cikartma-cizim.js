// Fotoğraftan pixel çıkartma: kes, renkleri azalt, çerçevele, küçük PNG yap (72x72, çoğu 2-4 KB)
import { yaz, yaziEn } from "./mahalle-uye-malzeme.js?v=4";
export const N = 72, IC = 62, KOYU = "#281822";
const O = N / 2, R0 = IC / 2, TAU = Math.PI * 2, hx = c => { const v = parseInt(c.slice(1), 16); return [v >> 16, v >> 8 & 255, v & 255]; }, mod = (a, b) => ((a % b) + b) % b;

// ---------- kesim biçimleri (u,v: -1..1) ----------
const yil = (u, v) => { const a = mod(Math.atan2(u, -v) + TAU / 10, TAU / 5) - TAU / 10, r = Math.hypot(u, v), x = r * Math.cos(a), y = Math.abs(r * Math.sin(a)); return x * .37 + y * .5 <= .39; };
export const BICIM = [["Kare", (u, v) => u ** 8 + v ** 8 <= 1], ["Yuvarlak", (u, v) => u * u + v * v <= 1.01], ["Kalp", (u, v) => { const a = u * 1.15, b = .16 - v * 1.12; return (a * a + b * b - 1) ** 3 - a * a * b ** 3 <= 0; }], ["Yıldız", (u, v) => yil(u, v + .06)], ["Çiçek", (u, v) => Math.hypot(u, v) <= .89 + .11 * Math.cos(Math.atan2(v, u) * 8)], ["Elle kes", null]];
export const maske = (f, n = N, ic = IC) => { const m = new Uint8Array(n * n), r = ic / 2; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (f((x + .5 - n / 2) / r, (y + .5 - n / 2) / r)) m[y * n + x] = 1; return m; };
/** Parmakla çizilen yolun maskesi. L: [[x,y]...] çıkartma pikseli cinsinden */
export const yolMaske = L => { const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d", { willReadFrequently: true }); g.beginPath(); L.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); const d = g.getImageData(0, 0, N, N).data, m = new Uint8Array(N * N); for (let y = 5; y < N - 5; y++) for (let x = 5; x < N - 5; x++) if (d[(y * N + x) * 4 + 3] > 127) m[y * N + x] = 1; return m; };
/** Her dış pikselin kesime uzaklığı (1..5), içerisi 0, uzağı 9 */
const uzaklik = (m, n) => { const d = new Uint8Array(n * n).fill(9); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (m[y * n + x]) { d[y * n + x] = 0; continue; } let e = 99; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < n && b < n && m[b * n + a]) { const q = Math.hypot(i, j); if (q < e) e = q; } } d[y * n + x] = e < 5.5 ? Math.max(1, Math.round(e)) : 9; } return d; };

// ---------- çerçeveler: (x, y, uzaklık, köşegen ışık 0..1, açı 0..1) ----------
const GK = ["#e8434f", "#f58a3c", "#ffd24a", "#58c46a", "#3fa8e0", "#7d5ae0"], sac = (x, y) => mod(x * 7 + y * 13 + (x * y | 0), 23);
export const CERCEVE = [
  ["Beyaz", (x, y, d, l) => l > .62 ? d > 3 ? "#c9c0ae" : "#e6dfd0" : "#fffdf6"],
  ["Altın", (x, y, d, l) => d === 4 && l > .55 ? "#8a5410" : d === 1 ? "#a86a18" : mod(x + y, 19) < 2 ? "#fff6c4" : l < .4 ? "#ffe27a" : l < .7 ? "#f4b832" : "#cf8a1e"],
  ["Buz", (x, y, d, l) => d === 1 ? "#5a9fd6" : mod(x * 3 - y, 17) < 2 ? "#ffffff" : l < .45 ? "#dff6ff" : l < .75 ? "#a4dcf6" : "#74bbe6"],
  ["Ahşap", (x, y, d, l) => d === 1 ? "#5a3218" : mod(y * 3 + (x >> 2), 11) < 2 ? "#6f4122" : l < .5 ? "#c98a4e" : "#a4683a"],
  ["Gökkuşağı", (x, y, d, l, a) => d === 1 ? "#fffdf6" : GK[Math.floor(a * 12) % 6]],
  ["Şeker", (x, y, d, l) => mod(x + y, 10) < 5 ? l > .6 ? "#b92a3a" : "#e2404e" : l > .6 ? "#e0d6cc" : "#fffaf2"],
  ["Gece", (x, y, d) => sac(x, y) === 0 ? "#fff2a8" : sac(x, y) === 9 && d > 1 ? "#a8b8ff" : d === 1 ? "#6a7ce0" : d > 3 ? "#1b2154" : "#2b347c"],
  ["Çimen", (x, y, d, l) => sac(x, y) === 3 ? "#ffd24a" : sac(x, y) === 11 ? "#ff8fb0" : d === 1 ? "#2c6b34" : mod(x * 5 + y * 3, 7) < 2 ? "#8bd05a" : l < .55 ? "#5fb14a" : "#459040"]
];
const halka = (m, n, ci) => { const d = uzaklik(m, n), f = CERCEVE[ci][1], o = new Array(n * n).fill(null); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = d[y * n + x]; if (q && q < 9) o[y * n + x] = q === 5 ? KOYU : f(x, y, q, (x + y) / (2 * n), (Math.atan2(y - n / 2, x - n / 2) / TAU + 1) % 1); } return o; };
/** Seçim düğmesi için küçük örnek */
export const ornek = (bi, ci, dolgu) => { const n = 30, m = maske(BICIM[bi][1] || ((u, v) => (u + .12) ** 2 * 1.5 + (v - .1 + Math.sin(u * 5) * .22) ** 2 <= .8), n, 20), h = halka(m, n, ci), c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = m[y * n + x] ? dolgu(x, y) : h[y * n + x]; if (q) { g.fillStyle = q; g.fillRect(x, y, 1, 1); } } return c; };

// ---------- renk azaltma: ortanca kesim, sonra iki tur düzeltme ----------
const palet = (P, k) => {
  let K = [P]; while (K.length < k) { let en = -1, eb = 0, ek = 0; K.forEach((L, i) => { if (L.length < 2) return; for (let c = 0; c < 3; c++) { let a = 255, b = 0; for (const p of L) { if (p[c] < a) a = p[c]; if (p[c] > b) b = p[c]; } const s = (b - a) * Math.sqrt(L.length) * [1, 1.25, .8][c]; if (s > eb) { eb = s; en = i; ek = c; } } }); if (en < 0) break; const L = K[en].sort((p, q) => p[ek] - q[ek]), o = L.length >> 1; K.splice(en, 1, L.slice(0, o), L.slice(o)); }
  let C = K.filter(L => L.length).map(L => [0, 1, 2].map(c => L.reduce((s, p) => s + p[c], 0) / L.length));
  for (let t = 0; t < 2; t++) { const S = C.map(() => [0, 0, 0, 0]); for (const p of P) { const s = S[yakin(C, p)]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; } C = C.map((c, i) => S[i][3] ? [S[i][0] / S[i][3], S[i][1] / S[i][3], S[i][2] / S[i][3]] : c); }
  return C.map(c => c.map(Math.round));
};
const yakin = (C, p) => { let e = 1e9, n = 0; for (let i = 0; i < C.length; i++) { const a = C[i][0] - p[0], b = C[i][1] - p[1], c = C[i][2] - p[2], q = a * a * 2 + b * b * 4 + c * c * 3; if (q < e) { e = q; n = i; } } return n; };

// ---------- küçültme ----------
const ara = document.createElement("canvas"), son = document.createElement("canvas"); ara.width = ara.height = N * 3; son.width = son.height = N;
/** G: {x,y,o} kaynağın (x,y) noktası ortada, 1 kaynak pikseli = o çıkartma pikseli */
const kucult = (kay, G) => { const a = ara.getContext("2d", { willReadFrequently: true }), s = son.getContext("2d", { willReadFrequently: true }), z = G.o * 3; a.fillStyle = "#efe7d6"; a.fillRect(0, 0, N * 3, N * 3); a.imageSmoothingEnabled = true; a.imageSmoothingQuality = "high"; a.setTransform(z, 0, 0, z, N * 1.5 - G.x * z, N * 1.5 - G.y * z); a.drawImage(kay, 0, 0); a.setTransform(1, 0, 0, 1, 0, 0);
  const A = a.getImageData(0, 0, N * 3, N * 3).data, d = new Float32Array(N * N * 3); for (let y = 0; y < N * 3; y++) for (let x = 0; x < N * 3; x++) { const i = (y * N * 3 + x) * 4, j = ((y / 3 | 0) * N + (x / 3 | 0)) * 3; d[j] += A[i] / 9; d[j + 1] += A[i + 1] / 9; d[j + 2] += A[i + 2] / 9; } return d; };

/** Çıkartmayı üretir: {W: palet, I: her pikselin sırası}. 0 saydamdır. */
export const uret = (kay, G, m, ci, yazi, renk = 28) => {
  const d = kucult(kay, G), P = [], is = []; let lo = 255, hi = 0; const H = new Uint32Array(256); let n = 0;
  for (let i = 0; i < N * N; i++) if (m[i]) { H[Math.min(255, d[i * 3] * .3 + d[i * 3 + 1] * .59 + d[i * 3 + 2] * .11) | 0]++; n++; }
  let t = 0; for (let i = 0; i < 256; i++) { t += H[i]; if (t < n * .02) lo = i; if (t < n * .98) hi = i; } if (lo === 255) lo = 0; lo = Math.min(lo, 60); hi = Math.max(hi, 175); const kt = 245 / Math.max(60, hi - lo + 6);
  // ışığı aç, renkleri canlandır, kenarları biraz keskinleştir: küçülünce yüz okunaklı kalsın
  const al = (x, y, c) => d[(Math.max(0, Math.min(N - 1, y)) * N + Math.max(0, Math.min(N - 1, x))) * 3 + c];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (!m[i]) continue; const p = [0, 1, 2].map(c => { const v = al(x, y, c), b = (al(x - 1, y, c) + al(x + 1, y, c) + al(x, y - 1, c) + al(x, y + 1, c)) / 4; return (v + (v - b) * .55 - lo) * kt + 6; }), l = p[0] * .3 + p[1] * .59 + p[2] * .11; P.push(p.map(v => Math.max(0, Math.min(255, l + (v - l) * 1.22)))); is.push(i); }
  const W = [[0, 0, 0]], I = new Uint8Array(N * N), sira = new Map(), no = c => { let k = sira.get(c); if (k == null) { k = W.length; W.push(hx(c)); sira.set(c, k); } return k; };
  const h = halka(m, N, ci); for (let i = 0; i < N * N; i++) if (h[i]) I[i] = no(h[i]);
  if (P.length) { const C = palet(P.slice(), renk), b = W.length; W.push(...C); P.forEach((p, i) => { I[is[i]] = b + yakin(C, p); }); }
  if (yazi) { const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d", { willReadFrequently: true }), kl = yaziEn(yazi, 2) + 5 <= N - 4 ? 1 : 0, w = yaziEn(yazi, 1 + kl); yaz(g, yazi, Math.round((N - w) / 2), N - 15, ["#ffffff", "#ffe39a"], KOYU, kl); const q = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N; i++) if (q[i * 4 + 3] > 127) I[i] = no("#" + [0, 1, 2].map(k => q[i * 4 + k].toString(16).padStart(2, "0")).join("")); }
  return { W, I };
};
export const goster = (g, { W, I }) => { const q = g.createImageData(N, N); for (let i = 0; i < N * N; i++) if (I[i]) { const c = W[I[i]]; q.data[i * 4] = c[0]; q.data[i * 4 + 1] = c[1]; q.data[i * 4 + 2] = c[2]; q.data[i * 4 + 3] = 255; } g.putImageData(q, 0, 0); };

// ---------- paletli PNG ----------
const CRC = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n; }), crc = b => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ c >>> 8; return (c ^ 0xffffffff) >>> 0; }, u32 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255];
const parca = (ad, v) => { const g = [...[...ad].map(c => c.charCodeAt(0)), ...v]; return [...u32(v.length), ...g, ...u32(crc(g))]; };
const sikistir = async v => { if (typeof CompressionStream === "function") try { const s = new Blob([v]).stream().pipeThrough(new CompressionStream("deflate")); return new Uint8Array(await new Response(s).arrayBuffer()); } catch (_) {} let a = 1, b = 0; for (const x of v) { a = (a + x) % 65521; b = (b + a) % 65521; } return new Uint8Array([0x78, 1, 1, v.length & 255, v.length >> 8, ~v.length & 255, ~v.length >> 8 & 255, ...v, b >> 8, b & 255, a >> 8, a & 255]); };
const png = async ({ W, I }) => { const dort = W.length <= 16, en = dort ? N / 2 : N, v = new Uint8Array((en + 1) * N); for (let y = 0; y < N; y++) for (let x = 0; x < en; x++) v[y * (en + 1) + 1 + x] = dort ? I[y * N + x * 2] << 4 | I[y * N + x * 2 + 1] : I[y * N + x]; const b = [137, 80, 78, 71, 13, 10, 26, 10, ...parca("IHDR", [...u32(N), ...u32(N), dort ? 4 : 8, 3, 0, 0, 0]), ...parca("PLTE", W.flat()), ...parca("tRNS", [0]), ...parca("IDAT", await sikistir(v)), ...parca("IEND", [])]; let s = ""; for (let i = 0; i < b.length; i += 4096) s += String.fromCharCode(...b.slice(i, i + 4096)); return "data:image/png;base64," + btoa(s); };
/** Sınıra sığana kadar renk sayısını azaltır */
export const kaydet = async (kay, G, m, ci, yazi, sinir) => { for (const r of [28, 20, 14, 10, 6, 4]) { const d = await png(uret(kay, G, m, ci, yazi, r)); if (d.length <= sinir) return d; } const c = uret(kay, G, m, 0, "", 8), d = await png(c); if (d.length <= sinir) return d; throw new Error("Çıkartma hazırlanamadı."); };
