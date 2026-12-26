// İstiklal Marşı töreni: okulun önünde bayrak göndere çekilir, marş çalar.
// Söz: Mehmet Âkif Ersoy. Beste: Osman Zeki Üngör. Ses hazır kayıt değildir, notalardan orada üretilir.
const VUR = .56, SON = 104; // bir vuruş (sn), toplam vuruş
export const MARS_SURE = SON * VUR + 1.5;
// Bir kıtanın ezgisi: [vuruş, nota (MIDI), süre]
const EZGI = [[7, 60, .95], [8, 65, .95], [9, 67, .95], [10, 68, .95], [11, 64, .72], [11.75, 67, .22], [12, 65, 2.5], [15, 65, .95], [16, 70, .95], [17, 72, .95], [18, 73, .72], [18.75, 72, .22], [19, 69, .72], [19.75, 72, .22], [20, 70, 2.5],
  [23, 72, .3], [23.333, 71, .3], [23.667, 72, .3], [24, 67, .95], [25, 67, 1.7], [26.75, 70, .22], [27, 68, .72], [27.75, 64, .22], [28, 65, .72], [28.75, 67, .22], [29, 68, .72], [29.75, 70, .22], [30, 72, .72], [30.75, 73, .22], [31, 75, .72], [31.75, 77, .22], [32, 75, .95],
  [33, 63, .3], [33.333, 62, .3], [33.667, 63, .3], [34, 72, .95], [35, 70, .95], [36, 68, 2.5], [39, 60, .3], [39.333, 59, .3], [39.667, 60, .3], [40, 67, .95], [41, 60, .95], [42, 72, .72], [42.75, 70, .22], [43, 68, .3], [43.333, 67, .3], [43.667, 68, .3], [44, 65, .95],
  [45, 77, 1.7], [46.75, 75, .22], [47, 73, .72], [47.75, 72, .22], [48, 70, .72], [48.75, 68, .22], [49, 67, .72], [49.75, 65, .22], [50, 72, .95], [51, 60, .95], [52, 65, 2.5]];
const AK = { C: [60, 64, 67], F: [60, 65, 69], f: [60, 65, 68], b: [61, 65, 70], A: [60, 63, 68], E: [58, 63, 67], g: [59, 62, 67] };
// Eşlik: 8. vuruştan başlayarak her vuruşta [bas, akor]; 0 = sus
const ESLIK = [[41, "f"], [40, "C"], [41, "f"], [36, "C"], [41, "f"], [41, "f"], [41, "f"], 0, [46, "b"], [45, "F"], [46, "b"], [41, "F"], [46, "b"], [46, "b"], [46, "b"], 0, [48, "C"], [36, "C"], [48, "C"], [48, "C"], [41, "f"], [39, "f"], [36, "A"], [44, "A"], [39, "A"], 0, [39, "A"], [39, "E"], [44, "A"], [44, "A"], [44, "A"], 0, [48, "C"], [48, "C"], [48, "C"], [36, "C"], [41, "f"], [41, "F"], [41, "F"], [41, "b"], [46, "b"], [49, "g"], [48, "f"], [48, "C"], [41, "f"], [41, "f"], [41, "f"], 0];
const SOZ = [[7, "Korkma, sönmez bu şafaklarda yüzen al sancak;"], [23, "Sönmeden yurdumun üstünde tüten en son ocak."], [33, "O benim milletimin yıldızıdır, parlayacak;"], [43, "O benimdir, o benim milletimindir ancak."],
  [55, "Çatma, kurban olayım, çehreni ey nazlı hilâl!"], [71, "Kahraman ırkıma bir gül! Ne bu şiddet, bu celâl?"], [81, "Sana olmaz dökülen kanlarımız sonra helâl;"], [91, "Hakkıdır, Hakk'a tapan, milletimin istiklâl!"]];
/** s: marşın başından beri geçen saniye */
export const marsSoz = s => { const b = s / VUR; let i = -1; while (i + 1 < SOZ.length && SOZ[i + 1][0] <= b + .4) i++; return i < 0 ? ["İstiklal Marşı", SOZ[0][1]] : [SOZ[i][1], b > SON - 1 ? "" : (SOZ[i + 1] || [0, ""])[1]]; };
/** Bayrağın göndere çekilme oranı, 0 ile 1 arası */
export const marsBayrak = s => Math.max(0, Math.min(1, (s / VUR - 7) / 90));

const OLAY = (() => { const L = [], ek = (b, t, f, d, v) => L.push([b * VUR, t, f, d * VUR, v]);
  // giriş: iki uzun akor, ardından dört vurgu
  for (const [b, d, a] of [[0, 1.45, "C"], [2, 1.45, "f"], [4, .45, "C"], [4.5, .45, "C"], [5, .45, "C"], [5.5, .45, "C"], [6, .95, "C"]]) { for (const n of AK[a]) ek(b, "a", n, d, 1); ek(b, "m", 72, d, .8); }
  for (const b of [1.5, 1.75, 3.5, 3.75]) { ek(b, "m", 72, .2, .7); ek(b, "a", 60, .2, .8); }
  for (const [b, n, d] of [[0, 36, 1.9], [2, 36, 1.9], [4, 36, .45], [4.5, 40, .45], [5, 43, .45], [5.5, 40, .45], [6, 36, .95]]) ek(b, "s", n, d, 1); ek(0, "d", 0, 1, 1); ek(6, "d", 0, 1, 1);
  for (const o of [0, 48]) { for (const [b, n, d] of EZGI) ek(b + o, "m", n, d, b >= 45 && b < 50 ? 1.12 : 1); ESLIK.forEach((q, i) => { if (!q) return; const b = 8 + i + o; ek(b, "s", q[0], .92, 1); for (const n of AK[q[1]]) ek(b, "a", n, .85, .8); if (i % 4 === 0) ek(b, "d", 0, 1, .8); }); }
  return L.sort((a, b) => a[0] - b[0]); })();
const hz = n => 440 * 2 ** ((n - 69) / 12);
/** Marşı çalan küçük bando. cal(s): marşın s. saniyesinden itibaren sıradaki notaları kurar, saniyede birkaç kez çağrılır. */
export const marsKur = (ac, cikis) => { const ana = ac.createGain(), yum = ac.createBiquadFilter(), gec = ac.createDelay(1), geri = ac.createGain(), isl = ac.createGain(); yum.type = "lowpass"; yum.frequency.value = 3600; gec.delayTime.value = .11; geri.gain.value = .32; isl.gain.value = .3; ana.connect(yum); yum.connect(cikis); yum.connect(gec); gec.connect(geri); geri.connect(gec); gec.connect(isl); isl.connect(cikis);
  const dal = L => ac.createPeriodicWave(new Float32Array(L.length), new Float32Array(L)), BORU = dal([0, 1, .72, .5, .3, .18, .1, .05]), KLR = dal([0, 1, .14, .42, .07, .16, .03]), TUBA = dal([0, 1, .5, .22, .1, .04]);
  const ses = (w, f, t, d, v, ak, det = 0) => { const o = ac.createOscillator(), g = ac.createGain(), e = t + Math.max(.09, d); o.setPeriodicWave(w); o.frequency.value = f; o.detune.value = det; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + ak); g.gain.linearRampToValueAtTime(v * .74, Math.max(t + ak + .01, t + Math.min(.22, d * .5))); g.gain.setValueAtTime(v * .74, Math.max(t + ak + .02, e - .05)); g.gain.linearRampToValueAtTime(0, e + .05); o.connect(g); g.connect(ana); o.start(t); o.stop(e + .08); };
  const davul = (t, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(46, t + .22); g.gain.setValueAtTime(.2 * v, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(ana); o.start(t); o.stop(t + .55); };
  let i = 0, onc = -9;
  return { cal: s => { if (s < onc - .2 || s > onc + 1.5) { i = 0; while (i < OLAY.length && OLAY[i][0] < s - .03) i++; } onc = s; const n = ac.currentTime; ana.gain.setTargetAtTime(1, n, .02); while (i < OLAY.length && OLAY[i][0] < s + .7) { const [b, t, f, d, v] = OLAY[i++], w = n + Math.max(.005, b - s); if (t === "m") { ses(BORU, hz(f), w, d, .1 * v, .022, -4); ses(KLR, hz(f), w, d, .075 * v, .03, 5); } else if (t === "a") ses(KLR, hz(f), w, d, .03 * v, .03); else if (t === "s") ses(TUBA, hz(f), w, d, .12 * v, .025); else davul(w, v); } },
    sus: () => { onc = -9; i = 0; ana.gain.setTargetAtTime(0, ac.currentTime, .12); } }; };

// ---------- BAYRAK ----------
const BY = 30, BX = 45, DILIM = [0, 7, 15, 21, 29, 37, BX]; let byCv = null, dkCv = null;
const byk = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
// Türk Bayrağı Kanunu ölçüleri: en G, boy 1,5G; hilal dış çapı G/2, iç çapı 0,4G, merkezler arası 0,0625G; yıldız iç dairenin solundan G/3 ötede, çapı G/4
const YLD = ["..#....", "..##..#", "..####.", "#####..", "..####.", "..##..#", "..#...."];
const bayrak = () => byCv || (byCv = byk(BX, BY, g => { const G = BY, ma = G / 2, mi = ma + G * .0625, my = G / 2; g.fillStyle = "#e30a17"; g.fillRect(0, 0, BX, BY); g.fillStyle = "#ffffff"; for (let y = 0; y < BY; y++) for (let x = 0; x < BX; x++) if (Math.hypot(x + .5 - ma, y + .5 - my) < G / 4 + .1 && Math.hypot(x + .5 - mi, y + .5 - my) > G * .2) g.fillRect(x, y, 1, 1); YLD.forEach((q, j) => { for (let i = 0; i < 7; i++) if (q[i] === "#") g.fillRect(21 + i, 11 + j, 1, 1); }); }));
const direk = kis => dkCv && dkCv.k === kis ? dkCv : (dkCv = byk(30, 112, g => { const R = (f, x, y, w, h) => { g.fillStyle = f; g.fillRect(x, y, w, h); }; R("rgba(25,30,40,.26)", 1, 108, 28, 4); for (const [x, y, w, h] of [[2, 102, 26, 8], [6, 96, 18, 7]]) { R("#281822", x - 1, y - 1, w + 2, h + 1); R("#d8d2c6", x, y, w, h - 1); R("#f6f1e6", x, y, w, 2); R("#a49c8e", x, y + h - 2, w, 1); R("#b9b2a4", x + w - 3, y + 2, 3, h - 4); if (kis) R("#ffffff", x, y - 1, w, 2); } R("#281822", 13, 4, 5, 92); R("#e6eaf0", 14, 4, 1, 92); R("#b9c2ce", 15, 4, 1, 92); R("#7f8a9a", 16, 4, 1, 92); R("#281822", 12, 0, 7, 6); R("#ffd257", 13, 1, 5, 4); R("#fff3b0", 14, 1, 2, 2); R("#8a93a2", 12, 78, 2, 5); }), dkCv.k = kis, dkCv);
/** x, y: kaidenin alt ortası. oran: 0 dipte, 1 tepede */
export const bayrakCiz = (c, x, y, t, oran, kis) => { x = Math.round(x); y = Math.round(y); c.drawImage(direk(!!kis), x - 15, y - 110); const s = bayrak(), Y = y - 103 + Math.round((1 - oran) * 52); c.fillStyle = "#c9ced8"; c.fillRect(x + 3, y - 102, 1, 74);
  for (let k = 0; k < DILIM.length - 1; k++) { const i = DILIM[k], w = DILIM[k + 1] - i, f = t * 3.6 - k * .95, d = k ? Math.round(Math.sin(f) * (k > 3 ? 1.6 : 1.1)) : 0, e = Math.cos(f); c.drawImage(s, i, 0, w, BY, x + 4 + i, Y + d, w, BY); if (k > 0) { c.fillStyle = e > .35 ? "rgba(70,0,12,.16)" : e < -.35 ? "rgba(255,255,255,.12)" : "rgba(0,0,0,0)"; c.fillRect(x + 4 + i, Y + d, w, BY); } } };
