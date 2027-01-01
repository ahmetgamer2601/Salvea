// Tek dünya: köy, vadi, ova ve Şenlik Adası yan yana durur. Kayıtlar ve sunucu her bölgenin kendi koordinatını kullanmayı sürdürür;
// bu dosya bölgeleri ortak bir düzlemde birleştirir, kamerayı sınırların ötesine açar ve yürürken bir bölgeden öbürüne geçirir.
const T = 16, R0 = Math.round, KOY = "#281822";
/** Ortak düzlemde bölgelerin yeri (piksel): x, y, genişlik, yükseklik */
export const YERI = { "": [0, 0, 2048, 4480], vadi: [-1600, 80, 1600, 1024], ova: [-2048, 1104, 2048, 2128], senlik: [2120, 146, 464, 1030], magara: [-1376, -704, 1152, 768] };
/** Bölgelerin kendi koordinatındaki sol üst köşesi */
const YEREL = { "": [0, 0], vadi: [0, 4800], ova: [0, 7680], senlik: [1624, 4820], magara: [0, 6144] };
const BOGAZ = 2096, KPY = 624, SAY = 2240;
const gur = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const yum = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = q => q * q * (3 - 2 * q), k = s(u), m = s(v), p = gur(a, b), q = gur(a + 1, b), r = gur(a, b + 1), t = gur(a + 1, b + 1); return (p + (q - p) * k) * (1 - m) + (r + (t - r) * k) * m; };
const guz = (x, y) => { const r = gur(x, y), b = Math.sin(x * .045 + Math.sin(y * .03) * 2) + Math.sin(y * .052 + x * .013); return r < .09 ? "#a87c36" : r > .955 || b > .9 ? "#c89a48" : b < -1 ? "#86803a" : b < -.4 ? "#9a7a32" : "#b88c3c"; };
const YAPRAK = ["#d4483a", "#e8883a", "#f2c038", "#a32a34"], bas = (v, a, b) => Math.max(a, Math.min(b, v));

export const dunyaKur = X => {
  const { p } = X;
  /** Yerel koordinata eklenince ortak düzlemdeki yeri verir; ovalar batıya doğru dizilir */
  const kay = (yer, y = 0) => { const V = YERI[yer]; if (!V) return null; const s = yer === "ova" ? X.sayfa(y) : 0, Y = YEREL[yer]; return [V[0] - Y[0] - s * 2048, V[1] - Y[1] - s * SAY]; };
  const acik = yer => yer === "" || yer === "vadi" || yer === "ova" || yer === "senlik";
  // ---- yürüyerek geçiş ----
  const yolY = y => y > 594 && y < 652, bag = y => y > 1570 && y < 1630 || y > 2754 && y < 2814;
  /** Sınırdaki yollarda haritanın dışına adım atılabilir: 1 yürünür, 0 bu kural karışmaz */
  const serit = (x, y) => {
    if (X.araba()) return 0; const yer = X.yer(y, x), s = yer === "ova" ? X.sayfa(y) : 0;
    if (yer === "") return x < 5 && x > -16 && (yolY(y) || bag(y)) || x > 2040 && x < 2120 && y > KPY - 16 && y < KPY + 13 ? 1 : 0;
    if (yer === "vadi") return x > 1594 && x < 1616 && yolY(y - 4720) || y > 5806 && Math.abs(x - 1424) < 15 ? 1 : 0;
    if (yer === "senlik") return x > 1580 && x < 1652 && y > 5282 && y < 5311 ? 1 : 0;
    if (yer === "ova") { const Y = y - 7680 - s * SAY, b = bag(Y + 1104); return s === 0 && Y < 8 && Math.abs(x - 1872) < 15 || b && (x > 2040 && x < 2064 || x < 8 && x > -16 && s < X.sonOva()) ? 1 : 0; }
    return 0;
  };
  /** Ortak düzlemdeki noktanın bölgesi */
  const bul = (x, y) => { if (x >= BOGAZ) return ["senlik", 0]; if (x >= 0) return ["", 0]; if (y < 1104) return ["vadi", 0]; return ["ova", Math.floor(-x / 2048 - 1e-6)]; };
  const gun = () => {
    const yer = X.yer(); if (!acik(yer)) return; const s = yer === "ova" ? X.sayfa(p.y) : 0, k = kay(yer, p.y), x = p.x + k[0], y = p.y + k[1];
    /* iki piksellik pay: sınırda durunca gidip gelmesin */
    const V = YERI[yer], sol = V[0] - s * 2048, dis = yer === "" ? x < -2 || x > BOGAZ + 2 : yer === "vadi" ? x > 2 || y > 1106 : yer === "senlik" ? x < BOGAZ - 2 : x > sol + 2050 || x < sol - 2 || y < 1102;
    if (!dis) return; const [h, n] = bul(x, y); if (h === yer && n === s) return; const Y = YEREL[h], H = YERI[h];
    X.gec(h, x - H[0] + Y[0] + n * 2048, y - H[1] + Y[1] + n * SAY);
  };
  // ---- kamera ----
  const hz = { vadi: 0, ova: 0, senlik: 0 }; let sonK = 0;
  /** Görüşün sol üst köşesini (yerel) sınırlar. Hazır olmayan komşunun tarafı kapalı kalır, hazır olunca yavaşça açılır */
  const kamera = (yer, kx, ky, W, H) => {
    const n = performance.now(), d = Math.min(.1, (n - sonK) / 1000); sonK = n; for (const q in hz) hz[q] = X.hazir(q) ? Math.min(1, hz[q] + d * 1.6) : 0;
    const k = kay(yer, p.y); let x = kx + k[0], y = ky + k[1];
    if (yer === "") {
      y = bas(y, 0, 4480 - H); const v = Math.min(y - 80, 1104 - y - H) * 3, o = Math.min(y - 80, 3232 - y - H) * 3, w = y > 1104 ? 1 : hz.vadi;
      x = bas(x, -Math.max(bas(v, 0, W) * hz.vadi, bas(o, 0, W) * Math.min(w, hz.ova)), 2048 - W + bas((1280 - y - H) * 3, 0, W) * hz.senlik);
    } else if (yer === "vadi") { x = Math.max(x, -1600); y = bas(y, 80, 1104 - H + H * hz.ova); }
    else if (yer === "senlik") { x = Math.min(x, 2640 - W); y = bas(y, 0, 1290 - H); if (H > 1290) y = (1290 - H) / 2; }
    else { x = Math.max(x, -2048 * (1 + Math.max(X.sonOva(), X.sayfa(p.y)))); y = bas(y, 1104 - bas((x + 1600) * 3, 0, H) * hz.vadi, 3232 - H); }
    return [x - k[0], y - k[1]];
  };
  /** Görüşe giren öbür bölgeler: yer, yerelden yerele kayma ve kapladığı dikdörtgen (oyuncunun koordinatında) */
  const komsu = (yer, kx, ky, W, H) => {
    if (!acik(yer)) return []; const k = kay(yer, p.y), x = kx + k[0], y = ky + k[1], s = yer === "ova" ? X.sayfa(p.y) : -1, L = [];
    const ek = (h, n, r) => { const a = Math.max(x, r[0]), b = Math.max(y, r[1]), c = Math.min(x + W, r[0] + r[2]), d = Math.min(y + H, r[1] + r[3]); if (c <= a || d <= b) return; const Y = YEREL[h], V = YERI[h]; L.push({ yer: h, dx: V[0] - n * 2048 - Y[0] - k[0], dy: V[1] - n * SAY - Y[1] - k[1], r: [a - k[0], b - k[1], c - a, d - b] }); };
    if (yer !== "") ek("", 0, YERI[""]);
    if (yer !== "vadi" && hz.vadi > 0) ek("vadi", 0, YERI.vadi);
    if (yer !== "senlik" && hz.senlik > 0) ek("senlik", 0, [2048, -400, 2000, 2400]);
    if (hz.ova > 0) for (let n = 0; n <= X.sonOva(); n++) if (n !== s) ek("ova", n, [-2048 * (n + 1), 1104, 2048, 2128]);
    return L;
  };
  // ---- kıyılar ve köprü: sınır çizgisi görünmesin diye iki yanı kaynaştıran şeritler ----
  const tuv = (w, h, f, oku) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d", oku ? { willReadFrequently: true } : undefined); g.imageSmoothingEnabled = false; f(g, w, h); return c; };
  const boya = (g, w, h, f) => { const im = g.createImageData(w, h), P = new Uint32Array(im.data.buffer), M = new Map(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = f(x, y); if (!c) continue; let v = M.get(c); if (v === undefined) { const n = parseInt(c.slice(1), 16); M.set(c, v = (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0); } P[y * w + x] = v; } g.putImageData(im, 0, 0); };
  const dok = (g, w, h, n, ic) => { for (let i = 0; i < n; i++) { const x = gur(i, 5) * w | 0, y = gur(5, i) * h | 0; if (!ic(x, y)) continue; if (i % 3) { g.fillStyle = YAPRAK[i & 3]; g.fillRect(x, y, 3, 2); g.fillRect(x + 1, y - 1, 1, 4); } else { g.fillStyle = "#6e6a28"; g.fillRect(x, y - 3, 1, 4); g.fillStyle = "#8f8a3a"; g.fillRect(x + 2, y - 4, 1, 5); } } };
  const su = (x, y) => X.vadiSu(x >> 4, y >> 4);
  const KIYI = [
    /* vadinin doğu kıyısı: köyün batı ormanına yaslanan güz toprağı */
    { x: -72, y: 80, w: 104, h: 1024, yap: (g, w, h) => { const d = y => 40 + (yum(y / 46, 3) - .5) * 44 + (yum(y / 11, 8) - .5) * 9, ic = (x, y) => x < 72 && x > 72 - d(y) && su(1528 + x, y); boya(g, w, h, (x, y) => { if (x >= 72) { const u = (x - 72) / 32; return Math.abs(y + 80 - 624) < 44 && x > 74 ? null : yum(x / 5, y / 7) * .75 + gur(x, y) * .25 > u + .12 ? guz(x, y) : null; } if (!su(1528 + x, y)) return null; const q = x - 72 + d(y); return q < -3 ? null : q < -1 ? "#8890dc" : q < 1 ? "#533228" : q < 3 ? "#d8a454" : guz(x, y); }); dok(g, w, h, 420, ic); } },
    /* vadinin güney kıyısı: ovanın üst kenarı */
    { x: -1600, y: 1032, w: 1600, h: 72, yap: (g, w, h) => { const d = x => 34 + (yum(x / 52, 21) - .5) * 40 + (yum(x / 12, 4) - .5) * 8, ic = (x, y) => y > 74 - d(x) && su(x, 952 + y); boya(g, w, h, (x, y) => { if (!su(x, 952 + y)) return null; const q = y - 72 + d(x); return q < -3 ? null : q < -1 ? "#8890dc" : q < 1 ? "#533228" : q < 3 ? "#d8a454" : guz(x, y + 40); }); dok(g, w, h, 520, ic); } },
    /* ovanın doğusu: güz çayırı ormana karışır */
    { x: 0, y: 1104, w: 30, h: 2128, yap: (g, w, h) => { boya(g, w, h, (x, y) => bag(y + 1104 - 8) || bag(y + 1104 + 8) ? null : yum(x / 5, y / 7) * .75 + gur(x, y) * .25 > x / 30 + .1 ? guz(x, y) : null); dok(g, 14, h, 260, () => true); } },
    /* köyün doğu kıyısı: son sütunlar aynalanır, kumsala ve denize iner */
    { x: 2048, y: 0, w: 60, h: 1400, son: 1, yap: (g, w, h) => { const d = y => 26 + (yum(y / 58, 31) - .5) * 22 + (yum(y / 13, 6) - .5) * 7, kis = X.kis(); const k = X.koyZemin(2018, 0, 30, h); g.save(); g.scale(-1, 1); g.drawImage(k, -30, 0); g.restore(); const im = g.getImageData(0, 0, w, h), P = new Uint32Array(im.data.buffer), rk = c => { const n = parseInt(c.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; }, K = [rk(kis ? "#f0e6d0" : "#f4dca0"), rk(kis ? "#e0d2b4" : "#e2c482"), rk("#c8f4fa"), rk("#5cc0e0")]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = x - d(y); if (q < 0) continue; P[y * w + x] = q < 11 ? (gur(x >> 1, y >> 1) < .1 ? K[1] : K[0]) : q < 12 ? K[2] : q < 17 ? K[3] : q < 19 ? K[2] : 0; } g.putImageData(im, 0, 0); } },
    /* boğaz köprüsü */
    { x: 2050, y: KPY - 30, w: 92, h: 54, son: 1, ust: 1, yap: (g, w) => { const K = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); }; K("rgba(20,40,70,.3)", 4, 46, w - 8, 6); K(KOY, 0, 10, w, 36); for (let x = 0; x < w; x++) { const i = x / 7 | 0, u = x % 7; K(u === 0 ? "#6a4222" : u === 1 ? "#d8a454" : gur(i, 7) < .5 ? "#a4723e" : "#8a5c30", x, 12, 1, 31); if (u > 1 && gur(x, 3) < .3) K("#6a4222", x, 14 + (gur(3, x) * 26 | 0), 1, 3); } K("#4e2c1e", 0, 43, w, 3); for (const y of [8, 41]) { K(KOY, 0, y - 1, w, 5); K("#7a4a26", 0, y, w, 3); K("#c98e52", 0, y, w, 1); for (let x = 2; x < w; x += 22) { K(KOY, x - 1, y - 9, 7, 16); K("#8a5c30", x, y - 8, 5, 14); K("#d8a454", x, y - 8, 5, 2); } } } }
  ];
  let kur = 0; const kiyiKur = () => { if (kur) return; const k = KIYI.find(q => !q.cv && (!q.son || X.koyHazir())); if (!k) return; kur = 1; setTimeout(() => { kur = 0; if (!X.sag()) return; try { k.cv = tuv(k.w, k.h, k.yap, k.son); } catch (er) { k.cv = tuv(1, 1, () => {}); console.warn("MH kıyı", er); } }, 60); };
  const kiyi = (c, yer, ox, oy, kx, ky, W, H) => { kiyiKur(); const k = kay(yer, p.y); for (const q of KIYI) { const x = q.x - k[0], y = q.y - k[1]; if (!q.cv || x > kx + W || x + q.w < kx || y > ky + H || y + q.h < ky) continue; /* denizi olmayan yere kıyı da çizilmez */ if (q.son && yer !== "senlik" && !(hz.senlik > 0)) continue; const a = Math.max(0, Math.floor(ky - y)), b = Math.min(q.h, Math.ceil(ky + H - y) + 1); if (b > a) c.drawImage(q.cv, 0, a, q.w, b - a, x + ox, y + a + oy, q.w, b - a); } };
  /** Harita açılınca kıyıların hepsi hazırlanır */
  const kiyiTam = () => { const n = KIYI.find(q => !q.cv && (!q.son || X.koyHazir())); if (n) { kiyiKur(); setTimeout(kiyiTam, 90); } };
  return { kiyiTam, kay, acik, serit, gun, kamera, komsu, kiyi, kiyilar: KIYI, bul, hz };
};
