// Salvea: çalgı atölyesi. Her çalgının sesi fiziğine göre bir kez hesaplanır (telin titreşimi, tahtanın tınısı,
// nefesin hışırtısı), sonra bellekten çalınır. Hazır ses dosyası yoktur; çalarken telefona yük binmez.
// Kullanım: const T = tiniKur(ac); T.cal("gitar", 60, { t, d, v, hedef });  T.hazirla(["gitar", ...]) boş anlarda hazırlar.

const SR = 32000, IP = Math.PI * 2;
const hz = n => 440 * 2 ** ((n - 69) / 12);
let tohum = 71;
const rs = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 1073741823.5 - 1; };
const bos = s => new Float32Array(Math.ceil(s * SR));
/** İki kutuplu süzgeç: "a" alçak, "b" bant, "y" yüksek geçiren. f sabit ya da i → frekans */
const suz = (d, tip, f, q = .8) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0 = 0, b1 = 0, b2 = 0, a1 = 0, a2 = 0; const fn = typeof f === "function", o = new Float32Array(d.length);
  const kur = F => { const w = IP * Math.min(.47, F / SR), c = Math.cos(w), al = Math.sin(w) / 2 / q, a0 = 1 + al; if (tip === "a") { b0 = b2 = (1 - c) / 2 / a0; b1 = (1 - c) / a0; } else if (tip === "y") { b0 = b2 = (1 + c) / 2 / a0; b1 = -(1 + c) / a0; } else { b0 = al / a0; b1 = 0; b2 = -b0; } a1 = -2 * c / a0; a2 = (1 - al) / a0; };
  if (!fn) kur(f);
  for (let i = 0; i < d.length; i++) { if (fn && !(i & 31)) kur(f(i / SR)); const x = d[i], y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; o[i] = y; } return o; };
const kat = (d, s, g = 1, at = 0) => { const k = Math.floor(at * SR); for (let i = 0; i < s.length && i + k < d.length; i++) d[i + k] += s[i] * g; return d; };
const gurul = (s, f) => { const d = bos(s); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = rs() * f(t); } return d; };
const zarfla = (d, f) => { for (let i = 0; i < d.length; i++) d[i] *= f(i / SR); return d; };
/** Sönen sinüsler: [frekans, güç, sönme süresi, (varsa) frekans kayması] */
const mod = (s, L) => { const d = bos(s); for (const [f, g, t6, dus] of L) { if (f > SR * .46) continue; const k = Math.exp(-1 / (t6 * SR)); if (dus) { let p = 0, e = g; for (let i = 0; i < d.length; i++) { p += IP * f * (1 + dus * Math.exp(-i / SR / .035)) / SR; d[i] += Math.sin(p) * e; e *= k; } } else { const c = 2 * Math.cos(IP * f / SR); let a = 0, b = Math.sin(IP * f / SR), e = g; for (let i = 0; i < d.length; i++) { d[i] += a * e; const n = c * b - a; a = b; b = n; e *= k; if (e < 2e-5) break; } } } return d; };
/** Tepeyi v'ye getirir, başı ve sonu tıkırtısız yapar */
const ayar = (d, v = .9) => { let m = 1e-6; for (const x of d) { const a = Math.abs(x); if (a > m) m = a; } const k = v / m, n = d.length, son = Math.min(n >> 2, 900); for (let i = 0; i < n; i++) d[i] *= k * (i < 24 ? i / 24 : 1) * (i > n - son ? (n - i) / son : 1); return d; };

// ---------- Çalgılar ----------
/** Çekilen tel: mızrabın yeri, telin sönmesi ve gövdenin tınısı */
const tel = (f, s, { par = .5, son = .996, yer = .18, yum = 0 } = {}) => { const P = SR / f - .98 - par * .5, N = Math.floor(P), fr = P - N, L = new Float32Array(N + 2), d = bos(s); let lp = 0; for (let i = 0; i < L.length; i++) { const x = rs(); lp = lp * yum + x * (1 - yum); L[i] = lp; }
  { const k = Math.max(1, Math.round(N * yer)), c = L.slice(); for (let i = 0; i < L.length; i++) L[i] = c[i] - c[(i + L.length - k) % L.length] * .9; }
  let j = 0, o1 = 0; const g = son ** (110 / f * .55 + .45), M = L.length; for (let i = 0; i < d.length; i++) { const a = L[j], b = L[(j + 1) % M], v = a + (b - a) * (1 - fr); const y = (v * (1 - par * .5) + o1 * par * .5) * g; o1 = v; d[i] = a; L[j] = y; j = (j + 1) % M; } return d; };
const govde = (d, L) => { const o = d.slice(); for (const [f, g, q] of L) kat(o, suz(d, "b", f, q), g); return o; };
const testere = (f, s, ds, vib = 0) => { const d = bos(s); for (const c of ds) { let p = Math.abs(rs()); const vf = 4.7 + rs() * .5, vp = rs() * 3; for (let i = 0; i < d.length; i++) { const dt = f * c * (1 + vib * Math.sin(IP * vf * i / SR + vp) * Math.min(1, i / SR / .5)) / SR; p += dt; if (p >= 1) p -= 1; let y = 2 * p - 1; if (p < dt) { const x = p / dt; y -= x + x - x * x - 1; } else if (p > 1 - dt) { const x = (p - 1) / dt; y -= x * x + x + x + 1; } d[i] += y; } } return d; };

const ez = (d, k) => { for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * k); return d; };
const savur = (s, f1, f2, or) => { const T = s * or, e = t => Math.exp(-(((t - T) / (s * .17)) ** 2)), d = suz(gurul(s, e), "b", t => f1 + (f2 - f1) * e(t), 1.5); kat(d, suz(gurul(s, e), "y", 4200, .7), .16); return d; };
const celik = (s, f, g) => { const L = []; [[1, .8, .5], [2.32, .9, .42], [2.76, .5, .36], [4.03, .7, .27], [5.4, .5, .18], [6.7, .42, .12], [8.1, .3, .08], [9.9, .22, .05]].forEach(([r, a, t]) => L.push([f * r, a, t * g], [f * r * 1.0042, a * .7, t * g * .8])); const d = mod(s, L); kat(d, suz(gurul(.05, t => Math.exp(-t / .004)), "y", 2600, .7), 3.4); kat(d, suz(gurul(.22, t => Math.min(1, t / .02) * Math.exp(-t / .05)), "b", 5200, 1), .9); kat(d, mod(.15, [[170, 1.1, .03, .4]])); return d; };
const darbe = (f, kes) => { const d = mod(.46, [[f, 1.1, .075, 1.1], [f * 1.9, .4, .04, .4]]); kat(d, suz(gurul(.16, t => Math.exp(-t / .017)), "a", kes, .8), 1.7); kat(d, suz(gurul(.2, t => Math.min(1, t / .015) * Math.exp(-t / .035) * (rs() > .1 ? 1 : .2)), "b", kes * 1.9, .8), .9, .012); return ez(d, 1.5); };
/** Gırtlak: titreşen ses telleri, ağız boşluğunun tınılarından geçer. fr: t → perde, F: [frekans, güç, keskinlik], e: t → güç, hv: nefes */
const girtlak = (s, fr, F, e, hv) => { const k = bos(s); let p = 0, q = 0; for (let i = 0; i < k.length; i++) { const t = i / SR; if (!(i & 15)) q += (fr(t) - q) * (i ? .35 : 1); p += q / SR; if (p >= 1) p -= 1; k[i] = ((p < .42 ? Math.sin(p / .42 * Math.PI) ** 2 - .4 : -.4) + rs() * hv) * e(t); } let o = 0; for (let i = 0; i < k.length; i++) { const x = k[i]; k[i] = x - o * .9; o = x; } const d = bos(s); for (const [f, g, r] of F) kat(d, suz(k, "b", f, r), g); return d; };
const sikke = L => { const d = bos(.7); L.forEach((a, i) => { const f = 3150 * (1 + i * .07); kat(d, mod(.45, [[f, .7, .1], [f * 1.51, .5, .075], [f * 2.18, .4, .05], [f * .62, .2, .03]]), 1 - i * .16, a); }); return d; };

const CALGI = {
  gitar: { al: 40, ust: 84, ara: 4, s: 2.6, yap: f => { const d = govde(tel(f, 2.6, { par: .42, son: .9965, yer: .21, yum: .45 }), [[108, .9, 2.2], [215, .7, 2.5], [420, .35, 2]]); kat(d, suz(gurul(.03, t => Math.exp(-t / .006)), "b", 1900, .7), .5); return suz(d, "a", 5200, .7); } },
  ukulele: { al: 55, ust: 88, ara: 4, s: 1.5, yap: f => { const d = govde(tel(f, 1.5, { par: .62, son: .991, yer: .3, yum: .5 }), [[270, 1, 2], [520, .8, 2.4], [900, .3, 2]]); return suz(d, "a", 4300, .7); } },
  saz: { al: 45, ust: 88, ara: 4, s: 2, yap: f => { const d = tel(f, 2, { par: .22, son: .9945, yer: .1, yum: .15 }); kat(d, tel(f * 1.004, 2, { par: .24, son: .994, yer: .12, yum: .15 }), .85, .004); kat(d, tel(f * 2.003, 2, { par: .3, son: .99, yer: .1, yum: .1 }), .28, .007); return suz(govde(d, [[320, .7, 2], [640, .7, 2.4], [1500, .35, 1.6]]), "a", 7000, .7); } },
  kontrbas: { al: 28, ust: 57, ara: 5, s: 2, yap: f => { const d = govde(tel(f, 2, { par: .9, son: .9925, yer: .3, yum: .82 }), [[82, .4, 1.6], [160, .6, 2]]); kat(d, mod(2, [[f, .55, .55], [f * 2, .2, .3]])); return suz(d, "a", 1500, .7); } },
  piyano: { al: 31, ust: 96, ara: 4, s: 3.4, yap: f => { const L = [], B = .00035, n = Math.min(15, Math.floor(9000 / f)); for (let k = 1; k <= n; k++) { const F = k * f * Math.sqrt(1 + B * k * k), g = (Math.sin(k * Math.PI * .125) * .9 + .25) / k ** 1.15 * Math.exp(-k * f / 5200), t = 2.1 * (180 / (f + 90)) ** .45 / (1 + k * .22); L.push([F * .9996, g * .6, t], [F * 1.0005, g * .5, t * .62], [F, g * .3, t * .16]); } const d = mod(3.4, L); kat(d, suz(gurul(.05, t => Math.exp(-t / .009)), "b", 700 + f * .5, .8), .12); return d; } },
  kalimba: { al: 55, ust: 98, ara: 5, s: 1.9, yap: f => { const d = mod(1.9, [[f, 1, .62], [f * 2.002, .12, .3], [f * 5.4, .13, .07], [f * 6.3, .05, .05]]); kat(d, suz(gurul(.03, t => Math.exp(-t / .005)), "b", 2300, 1), .22); kat(d, mod(.1, [[190, .25, .025]])); return d; } },
  marimba: { al: 48, ust: 96, ara: 5, s: 1.1, yap: f => { const d = mod(1.1, [[f, 1, .3 * (300 / (f + 120)) ** .5], [f * 3.98, .3, .07], [f * 9.2, .08, .025]]); kat(d, suz(gurul(.02, t => Math.exp(-t / .004)), "b", 1500, .8), .2); return d; } },
  flut: { al: 60, ust: 96, ara: 5, s: 3.6, yap: f => { const d = bos(3.6), n = suz(gurul(3.6, t => .5 + Math.exp(-t / .04) * 2.2), "b", Math.min(6000, f * 2.2), 1.1); let p = 0; for (let i = 0; i < d.length; i++) { const t = i / SR, v = Math.min(1, Math.max(0, t - .18) / .45), vb = Math.sin(IP * 4.9 * t); p += IP * f * (1 + .0042 * v * vb - .012 * Math.exp(-t / .025)) / SR; const a = Math.min(1, t / .055) * (1 + .1 * v * vb); d[i] = (Math.sin(p) + .3 * Math.sin(2 * p + .4) * (1 + .2 * v * vb) + .13 * Math.sin(3 * p) + .035 * Math.sin(4 * p)) * a + n[i] * .1 * a; } return d; } },
  yayli: { al: 36, ust: 91, ara: 5, s: 4.6, yap: f => { let d = testere(f, 4.6, [.9945, .9978, 1.0006, 1.0031, 1.0058], .0028); d = suz(d, "a", t => Math.min(5200, 500 + f * 2.4) * (.55 + .45 * Math.min(1, t / .7)), .6); return zarfla(govde(d, [[300, .4, 1.6], [980, .3, 1.8]]), t => Math.min(1, t / .16)); } },
  spic: { al: 33, ust: 84, ara: 5, s: .5, yap: f => { const n = suz(gurul(.5, t => Math.exp(-t / .03)), "b", 2600, .8); let d = testere(f, .5, [.996, 1, 1.0043]); d = suz(d, "a", t => 700 + f * 5 * Math.exp(-t / .07) + 1500 * Math.exp(-t / .03), .75); zarfla(d, t => Math.min(1, t / .008) * Math.exp(-t / .13)); kat(d, n, .5); return govde(d, [[240, .5, 1.8], [500, .35, 2]]); } },
  pirinc: { al: 33, ust: 77, ara: 4, s: 3.2, yap: f => { let d = testere(f, 3.2, [.9962, 1, 1.0035], .002); d = suz(d, "a", t => f * (1.4 + 5.5 * Math.min(1, t / .09) * (.72 + .28 * Math.exp(-t / .3))), .85); return zarfla(govde(d, [[420, .5, 1.2], [1150, .3, 1.5]]), t => Math.min(1, t / .045)); } },
  koro: { al: 40, ust: 81, ara: 5, s: 4.8, yap: f => { const s = testere(f, 4.8, [.989, .9945, 1, 1.0052, 1.0108], .006), d = bos(4.8); for (const [F, g, q] of [[650, 1, 5], [1080, .55, 7], [2500, .16, 8], [3300, .08, 8]]) kat(d, suz(s, "b", F, q), g); kat(d, suz(s, "a", 420, .7), .3); return zarfla(d, t => Math.min(1, t / .45)); } },
  // --- Vurmalılar: tek sesli ---
  dum: { s: .7, yap: () => { const d = mod(.7, [[78, 1, .17, .9], [146, .35, .09, .4], [226, .16, .05]]); kat(d, suz(gurul(.04, t => Math.exp(-t / .008)), "a", 900, .7), .5); return d; } },
  tek: { s: .3, yap: () => { const d = mod(.3, [[385, .6, .035, .2], [845, .5, .03], [1390, .4, .022], [2240, .25, .016]]); kat(d, suz(gurul(.12, t => Math.exp(-t / .018)), "y", 1500, .7), .6); return d; } },
  kasnak: { s: .5, yap: () => { const d = mod(.5, [[205, .7, .08, .25], [330, .4, .06], [520, .2, .04]]); kat(d, suz(gurul(.3, t => Math.exp(-t / .05)), "b", 3800, .6), .5); return d; } },
  marakas: { s: .16, yap: () => suz(gurul(.16, t => Math.min(1, t / .022) * Math.exp(-Math.max(0, t - .022) / .026)), "b", 6100, .8) },
  alkis: { s: .32, yap: () => suz(gurul(.32, t => { let g = 0; for (const a of [0, .011, .021, .034]) if (t >= a) g += Math.exp(-(t - a) / (a > .03 ? .05 : .005)); return g; }), "b", 1350, .8) },
  firca: { s: .3, yap: () => suz(gurul(.3, t => Math.min(1, t / .012) * Math.exp(-t / .07)), "b", 3300, .5) },
  taiko: { s: 1.7, yap: () => { const d = mod(1.7, [[52, 1, .42, 1.1], [83, .5, .26, .6], [121, .3, .16, .3], [176, .16, .1]]); kat(d, suz(gurul(.12, t => Math.exp(-t / .02)), "a", 1300, .7), 1); kat(d, suz(gurul(.03, t => Math.exp(-t / .004)), "b", 2600, .8), .4); for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * 1.5); return d; } },
  tom: { s: .8, yap: () => { const d = mod(.8, [[104, 1, .16, .7], [171, .4, .1, .3], [262, .2, .06]]); kat(d, suz(gurul(.06, t => Math.exp(-t / .012)), "b", 1100, .7), .6); for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * 1.4); return d; } },
  trampet: { s: .5, yap: () => { const d = mod(.5, [[188, .8, .06, .3], [332, .4, .045]]); kat(d, suz(gurul(.5, t => Math.exp(-t / .075)), "y", 1500, .7), .7); return suz(d, "a", 8000, .7); } },
  ors: { s: 1.6, yap: () => { const d = mod(1.6, [[523, .5, .3], [871, .45, .42], [1307, .5, .33], [1986, .4, .26], [2741, .35, .2], [3873, .25, .13], [5212, .16, .08]]); kat(d, suz(gurul(.04, t => Math.exp(-t / .006)), "y", 2500, .7), 1); return d; } },
  zil: { s: 2.8, yap: () => { const L = []; for (let i = 0; i < 34; i++) L.push([2100 + i * 301 + rs() * 190, .06, .35 + Math.abs(rs()) * .6]); const d = mod(2.8, L); kat(d, suz(gurul(2.8, t => Math.exp(-t / .5)), "y", 5200, .7), .7); return zarfla(d, t => Math.min(1, t / .004)); } },
  yuksel: { s: 2, yap: () => suz(gurul(2, t => (t / 2) ** 2.4), "b", t => 500 + 4200 * (t / 2) ** 2, 1.1) },
  // ---------- Efektler ----------
  // savuruş: kılıcın havayı yarması, ucunda hafif çelik ıslığı
  savur1: { s: .34, yap: () => savur(.34, 520, 2700, .42) }, savur2: { s: .3, yap: () => savur(.3, 700, 3300, .38) }, savur3: { s: .5, yap: () => { const d = savur(.5, 300, 2300, .45); kat(d, suz(gurul(.5, t => Math.exp(-(((t - .22) / .09) ** 2))), "a", 320, .7), 1.6); return d; } },
  // çelik: çubuğun kendi titreşimleri, ikişer ikişer dalgalanır
  celik1: { s: 1.3, yap: () => celik(1.3, 1150, 1) }, celik2: { s: 1.2, yap: () => celik(1.2, 1390, .8) }, celik3: { s: 1.5, yap: () => celik(1.5, 930, 1.2) },
  // et ve deri: tok darbe, arkasından yarılma
  darbe1: { s: .42, yap: () => darbe(84, 1500) }, darbe2: { s: .4, yap: () => darbe(97, 1900) }, darbe3: { s: .46, yap: () => darbe(70, 1250) },
  kemik: { s: .4, yap: () => { const d = bos(.4); for (const [a, f, g] of [[0, 1240, 1], [.028, 1620, .6], [.061, 980, .5], [.11, 1450, .25]]) kat(d, mod(.12, [[f, .7, .016], [f * 1.73, .4, .01], [f * 2.61, .2, .006]]), g, a); kat(d, suz(gurul(.09, t => Math.exp(-t / .012)), "b", 2100, .8), .7); kat(d, mod(.2, [[120, .5, .04, .4]])); return d; } },
  tas: { s: .7, yap: () => { const d = mod(.7, [[66, .9, .12, .6], [139, .4, .06], [410, .3, .03], [733, .25, .022]]); kat(d, suz(gurul(.7, t => Math.exp(-t / .03) + .25 * Math.exp(-t / .16) * (rs() > .6 ? 1 : .15)), "b", 1300, .5), 1.1); return ez(d, 1.6); } },
  sap: { s: .5, yap: () => { const d = mod(.5, [[310, .6, .06], [742, .5, .09], [1180, .35, .07], [1990, .2, .04]]); kat(d, suz(gurul(.1, t => Math.exp(-t / .012)), "a", 2600, .7), 1); kat(d, mod(.4, [[92, .9, .07, .5]])); return ez(d, 1.3); } },
  yara: { s: .5, yap: () => { const d = darbe(76, 1000); kat(d, celik(.3, 720, .3), .16, .015); for (let i = 0; i < 5; i++) kat(d, mod(.07, [[2300 + rs() * 700, .1, .012], [3400 + rs() * 600, .07, .009]]), 1, .03 + i * .024); return d; } },
  yer: { s: 1.5, yap: () => { const d = mod(1.5, [[43, 1.2, .3, 1.4], [71, .5, .18, .8]]); kat(d, suz(gurul(1.5, t => Math.exp(-t / .05) + .3 * Math.exp(-t / .28)), "a", t => 1500 * Math.exp(-t / .12) + 190, .7), 1.5); for (let i = 0; i < 16; i++) kat(d, suz(gurul(.05, t => Math.exp(-t / .007)), "b", 900 + Math.abs(rs()) * 2300, 1.2), .24 * (1 - i / 18), .07 + Math.abs(rs()) * .7); return ez(d, 1.7); } },
  patla: { s: 1.7, yap: () => { const d = mod(1.7, [[52, 1, .24, 1.6]]); kat(d, suz(gurul(1.7, t => Math.min(1, t / .004) * (Math.exp(-t / .09) + .32 * Math.exp(-t / .42))), "a", t => 5200 * Math.exp(-t / .1) + 260, .6), 1.7); return ez(d, 2); } },
  ok: { s: .45, yap: () => { const d = mod(.45, [[148, .6, .06, .25], [297, .45, .05, .2], [446, .25, .035, .2]]); kat(d, savur(.4, 1500, 4600, .22), .5, .012); return d; } },
  olum: { s: .8, yap: () => { const d = bos(.8); kat(d, darbe(62, 900), 1, .16); kat(d, suz(suz(gurul(.42, t => Math.min(1, t / .03) * Math.exp(-t / .14)), "b", t => 640 - t * 900, 2.4), "a", 1800, .7), 1.5); return d; } },
  kukre: { s: 1.8, yap: () => { const d = girtlak(1.8, t => 74 + 34 * Math.sin(Math.min(1, t / 1.5) * Math.PI) + rs() * 16, [[330, 1, 3], [760, .8, 4], [1750, .35, 4], [2700, .14, 4]], t => Math.min(1, t / .12) * Math.min(1, (1.8 - t) / .7), .75); return ez(d, 2.6); } },
  hirla: { s: .9, yap: () => ez(girtlak(.9, t => 82 - t * 22 + rs() * 12, [[290, 1, 3], [620, .7, 4], [1500, .25, 4]], t => Math.min(1, t / .06) * Math.min(1, (.9 - t) / .4) * (.6 + .4 * Math.sin(IP * 27 * t)), .6), 2) },
  buyu: { s: 1.3, yap: () => { const d = bos(1.3); [0, 4, 7, 11, 14, 19].forEach((n, i) => kat(d, mod(.9, [[hz(76 + n), .3, .24], [hz(76 + n) * 2.76, .1, .1]]), 1 - i * .09, i * .045)); kat(d, suz(gurul(1.3, t => Math.min(1, t / .2) * Math.exp(-t / .3)), "b", t => 1800 + t * 4200, 1.6), .5); return d; } },
  ates: { s: .8, yap: () => suz(gurul(.8, t => Math.min(1, t / .05) * Math.exp(-t / .2) * (.7 + .3 * Math.sin(IP * 31 * t + rs()))), "b", t => 420 + 1500 * Math.exp(-t / .16), .7) },
  buzl: { s: .9, yap: () => { const d = suz(gurul(.9, t => Math.exp(-t / .04)), "y", 3000, .7); for (let i = 0; i < 9; i++) kat(d, mod(.3, [[2300 + Math.abs(rs()) * 3600, .3, .05]]), 1 - i * .08, i * i * .006 + .004); return d; } },
  simsek: { s: 1, yap: () => ez(suz(gurul(1, t => (Math.exp(-t / .03) + .4 * Math.exp(-t / .22)) * (rs() > -.1 ? 1 : .1)), "a", t => 7500 * Math.exp(-t / .13) + 400, .6), 1.8) },
  // köy ve çiftlik
  para1: { s: .7, yap: () => sikke([0, .055, .13]) }, para2: { s: .5, yap: () => sikke([0, .07]) },
  tahta: { s: .3, yap: () => { const d = mod(.3, [[238, .8, .035, .2], [517, .5, .024], [905, .3, .016]]); kat(d, suz(gurul(.03, t => Math.exp(-t / .004)), "b", 1700, .8), .7); return d; } },
  tik: { s: .09, yap: () => { const d = mod(.09, [[1180, .6, .012], [1920, .3, .008]]); kat(d, suz(gurul(.02, t => Math.exp(-t / .002)), "b", 2600, .8), .6); return d; } },
  olmaz: { s: .34, yap: () => { const d = bos(.34); for (const a of [0, .1]) kat(d, mod(.2, [[196 - a * 260, .8, .05], [402 - a * 500, .3, .03]]), 1, a); return d; } },
  kir: { s: .6, yap: () => { const d = bos(.6); for (let i = 0; i < 9; i++) kat(d, mod(.12, [[260 + Math.abs(rs()) * 700, .6, .018], [900 + Math.abs(rs()) * 1100, .3, .01]]), 1 - i * .08, i ? Math.abs(rs()) * .2 : 0); kat(d, suz(gurul(.4, t => Math.exp(-t / .05)), "b", 1500, .5), 1); return d; } },
  toprak: { s: .26, yap: () => { const d = suz(gurul(.26, t => Math.min(1, t / .01) * Math.exp(-t / .05) * (rs() > .2 ? 1 : .3)), "b", 950, .6); kat(d, mod(.12, [[135, .35, .03]])); return d; } },
  bic: { s: .4, yap: () => { const d = savur(.3, 1900, 5600, .3); for (let i = 0; i < 12; i++) kat(d, suz(gurul(.022, t => Math.exp(-t / .004)), "b", 3200 + Math.abs(rs()) * 2600, 1), .55, .05 + i * .012); return d; } },
  pit: { s: .14, yap: () => mod(.14, [[660, .8, .03, -.45], [1330, .2, .015]]) },
  kagit: { s: .32, yap: () => suz(gurul(.32, t => Math.exp(-(((t - .07) / .045) ** 2)) + .6 * Math.exp(-(((t - .19) / .04) ** 2))), "b", 4300, .6) },
  cim: { s: .16, yap: () => suz(gurul(.16, t => Math.min(1, t / .018) * Math.exp(-t / .035)), "b", 1900, .6) },
  motor: { s: 1.8, yap: () => { const d = bos(1.8); let p = 0; for (let i = 0; i < d.length; i++) { const t = i / SR, f = 13 + 13 * Math.min(1, t / .8); p += f / SR; if (p >= 1) p -= 1; d[i] = (Math.exp(-p * 9) * Math.sin(p * 44) + rs() * .16 * Math.exp(-p * 7)) * Math.min(1, t / .05) * Math.min(1, (1.8 - t) / .6); } return ez(suz(d, "a", 900, .9), 2); } },
  tavuk: { s: .75, yap: () => { const d = bos(.75); for (const [a, u, f] of [[0, .07, 520], [.13, .07, 540], [.26, .07, 530], [.4, .28, 690]]) kat(d, girtlak(u + .02, t => f * (1 + .35 * Math.sin(Math.min(1, t / u) * Math.PI)), [[1150, 1, 3], [2500, .6, 4]], t => Math.min(1, t / .012) * Math.max(0, 1 - t / u), .12), 1, a); return d; } },
  ari: { s: 1.1, yap: () => girtlak(1.1, t => 205 + 26 * Math.sin(IP * 2.1 * t) + 12 * Math.sin(IP * 7 * t), [[430, 1, 2], [1300, .8, 2], [2900, .5, 2]], t => Math.min(1, t / .18) * Math.min(1, (1.1 - t) / .4), .05) },
  koyun: { s: .95, yap: () => girtlak(.95, t => 292 + 24 * Math.sin(IP * 8.2 * t) - t * 24, [[720, 1, 4], [1650, .7, 5], [2700, .3, 5]], t => Math.min(1, t / .05) * Math.min(1, (.95 - t) / .3) * (.72 + .28 * Math.sin(IP * 8.2 * t)), .12) },
  keci: { s: .8, yap: () => girtlak(.8, t => 385 + 42 * Math.sin(IP * 10.5 * t) - t * 40, [[880, 1, 4], [1900, .8, 5], [2950, .35, 5]], t => Math.min(1, t / .03) * Math.min(1, (.8 - t) / .25) * (.66 + .34 * Math.sin(IP * 10.5 * t)), .12) },
  inek: { s: 1.6, yap: () => girtlak(1.6, t => 104 + 34 * Math.sin(Math.min(1, t / 1.3) * Math.PI) - Math.max(0, t - 1.1) * 40, [[270, 1, 4], [610, .8, 5], [1500, .2, 5]], t => Math.min(1, t / .16) * Math.min(1, (1.6 - t) / .45), .05) },
  kaz: { s: .6, yap: () => { const d = bos(.6); for (const [a, f] of [[0, 330], [.24, 420]]) kat(d, girtlak(.26, t => f * (1 + .12 * Math.sin(t / .26 * Math.PI)), [[1000, 1, 5], [2100, .9, 6]], t => Math.min(1, t / .01) * Math.max(0, 1 - t / .26), .14), 1, a); return d; } },
  alpaka: { s: .9, yap: () => girtlak(.9, t => 440 - 110 * t + 16 * Math.sin(IP * 6 * t), [[540, 1, 5], [1250, .4, 5]], t => Math.min(1, t / .1) * Math.min(1, (.9 - t) / .4), .06) },
  devekusu: { s: 1.5, yap: () => { const d = bos(1.5); for (const [a, u, f] of [[0, .22, 92], [.32, .22, 96], [.66, .7, 88]]) kat(d, girtlak(u + .04, t => f + 14 * Math.sin(Math.min(1, t / u) * Math.PI), [[180, 1, 3], [390, .5, 4]], t => Math.min(1, t / .04) * Math.max(0, Math.min(1, (u - t) / .12)), .03), 1, a); return d; } }
};

/** Oda yankısı: sönen iki kanallı gürültü */
const odaYap = (ac, s) => { const n = Math.floor(s * ac.sampleRate), b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const u = i / n, k = .55 - u * .42; l += (rs() - l) * k; d[i] = l * (1 - u) ** 2 * Math.exp(-u * 4.2) * (i < 400 ? i / 400 : 1); } } return b; };

const uret = (a, k) => ayar(CALGI[a].yap(k ? hz(k) : 0));
if (typeof document === "undefined" && typeof postMessage === "function") onmessage = e => { const [a, k] = e.data, d = uret(a, k); postMessage({ a, k, d }, [d.buffer]); };

const atolye = new WeakMap();
export const tiniKur = ac => { let T = atolye.get(ac); if (!T) atolye.set(ac, T = tiniYap(ac)); return T; };
const tiniYap = ac => {
  const B = new Map(), kuy = []; let tik = 0;
  const kok = (a, n) => { const q = CALGI[a]; return q.al ? Math.min(q.ust, q.al + Math.round((n - q.al) / q.ara) * q.ara) : 0; };
  // Bellek: en çok yaklaşık 24 MB ses tutulur, uzun süredir çalmayan bırakılır (küçük bildirim sesleri hep kalır)
  let yer = 0; const temizle = () => { if (yer < 6e6) return; for (const [k, b] of [...B].sort((x, y) => (x[1].kul || 0) - (y[1].kul || 0))) { if (yer < 4.4e6) return; if (/^(kalimba|marimba)/.test(k) || b.kul > ac.currentTime - 8) continue; B.delete(k); yer -= b.length; } };
  const koy = (a, k, d) => { const b = ac.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); B.set(a + k, b); yer += d.length; };
  // Hesap arka planda yapılır; tarayıcı izin vermezse boş anlara bölünür
  let isci = null, bekler = null; try { isci = new Worker(import.meta.url, { type: "module" }); isci.onmessage = e => { const { a, k, d } = e.data; bekler = null; koy(a, k, d); isle(); }; isci.onerror = () => { isci = null; if (bekler) kuy.unshift(bekler); bekler = null; tik = setTimeout(isle, 60); }; } catch (_) { isci = null; }
  const isle = () => { tik = 0; const q = kuy.shift(); if (!q) return; if (isci) { bekler = q; tik = 1; isci.postMessage(q); return; } koy(q[0], q[1], uret(q[0], q[1])); tik = setTimeout(isle, 90); };
  // Aynı yönden gelen sesler ortak yoldan geçer: nota başına iki düğüm yeter
  const Y = new Map(), yol = (h, yan, p, yv) => { let L = Y.get(h); if (!L) Y.set(h, L = new Map()); const k = p * 100 + yv; let o = L.get(k); if (o) return o; o = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (o.pan) o.pan.value = p; o.connect(h); if (yv) { const g = ac.createGain(); g.gain.value = yv; o.connect(g); g.connect(yan); } L.set(k, o); return o; };
  /** Gereken sesleri oyun takılmasın diye teker teker, aralıklarla hazırlar */
  const hazirla = L => { temizle(); for (const [a, n] of L) { const k = kok(a, n); if (!B.has(a + k) && !kuy.some(q => q[0] === a && q[1] === k) && !(bekler && bekler[0] === a && bekler[1] === k)) kuy.push([a, k]); } if (!tik && kuy.length) tik = setTimeout(isle, 30); };
  return { hazirla, var: (a, n) => B.has(a + kok(a, n)),
    get bekleyen() { return kuy.length + (bekler ? 1 : 0); }, get adet() { return B.size; },
    /** n: nota numarası, d: süre, v: güç, b: bırakınca sönme, p: sağ sol (-1..1), yan: yankı yolu */
    cal: (a, n, { t, d = 1, v = .2, b = .18, p = 0, hedef, yan = null, yv = .25, c = 1 }) => { const k = kok(a, n), buf = B.get(a + k); if (!buf) { hazirla([[a, n]]); return false; } buf.kul = t; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = (k ? 2 ** ((n - k) / 12) : 1) * c; g.gain.setValueAtTime(v, t); const son = Math.min(buf.duration / s.playbackRate.value, d + b); if (d + b < buf.duration / s.playbackRate.value) { g.gain.setValueAtTime(v, t + d); g.gain.setTargetAtTime(0, t + d, b / 3); } s.connect(g); g.connect(yol(hedef, yan, Math.round(p * 5) / 5, yan ? Math.round(yv * 8) / 8 : 0)); s.start(t); s.stop(t + son + .03); return true; },
    /** Salon: yankı girişi. hafif: güçsüz telefonda tek gecikmeyle yetinir */
    salon: (cikis, s = 1.7, hafif = false) => { if (hafif) { const d = ac.createDelay(1), g = ac.createGain(), l = ac.createBiquadFilter(); d.delayTime.value = .21; g.gain.value = .32; l.type = "lowpass"; l.frequency.value = 2200; d.connect(l); l.connect(g); g.connect(d); l.connect(cikis); return d; } const c = ac.createConvolver(); c.buffer = odaYap(ac, s); c.connect(cikis); return c; }
  };
};
export { CALGI, SR, IP, hz, rs, bos, suz, kat, gurul, zarfla, mod, ayar, testere };
