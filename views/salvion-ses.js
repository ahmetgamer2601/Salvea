// Salvion ses motoru. Tüm sesler Web Audio ile üretilir (ses dosyası yok, telif yok), kapalı sekmede durur.
// Kulağa göre ince ayar için yalnızca AYAR değerlerini değiştirmen yeterli.
const AYAR = {
  lobi: { bpm: 90, ses: 1.25, swing: 0.14 },   // yumuşak, hafif sallanan lo-fi tınısı
  soru: { bpm: 118, ses: 0.7, swing: 0.04 },  // soruyu bastırmayan hafif tempo
  efekt: 1.7, ana: 0.85
};
const KEY = "salvion_ses";   // "tam" | "efekt" | "kapali"
export const mod = () => { try { return localStorage.getItem(KEY) || "tam"; } catch (_) { return "tam"; } };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- ses grafiği ---------- */
function kur(C) {
  const g = { C }, ana = C.createGain(), sik = C.createDynamicsCompressor();
  ana.gain.value = AYAR.ana; sik.threshold.value = -20; sik.ratio.value = 3; sik.attack.value = 0.01; sik.release.value = 0.25;
  ana.connect(sik); sik.connect(C.destination);
  const gecikme = C.createDelay(1), geri = C.createGain(), tonF = C.createBiquadFilter(), islak = C.createGain();
  gecikme.delayTime.value = 0.33; geri.gain.value = 0.3; tonF.type = "lowpass"; tonF.frequency.value = 2200; islak.gain.value = 0.32;
  gecikme.connect(tonF); tonF.connect(geri); geri.connect(gecikme); tonF.connect(islak); islak.connect(ana);
  g.muzikVol = C.createGain(); g.muzikVol.gain.value = 0;
  const lp = C.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 4800;
  g.muzikVol.connect(lp); lp.connect(ana); lp.connect(gecikme); g.muzik = g.muzikVol;
  g.efekt = C.createGain(); g.efekt.gain.value = AYAR.efekt; g.efekt.connect(ana); g.efekt.connect(gecikme);
  const n = C.createBuffer(1, C.sampleRate, C.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; g.nz = n;
  return g;
}
function ton(g, tip, f, t, d, v, hedef, a = 0.008, f2) {
  const o = g.C.createOscillator(), e = g.C.createGain(); o.type = tip; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(e); e.connect(hedef); o.start(t); o.stop(t + d + 0.05);
}
function hava(g, t, d, v, hedef, tip = "highpass", f = 7000) {
  const s = g.C.createBufferSource(), fl = g.C.createBiquadFilter(), e = g.C.createGain(); s.buffer = g.nz; fl.type = tip; fl.frequency.value = f;
  e.gain.setValueAtTime(v, t); e.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(fl); fl.connect(e); e.connect(hedef); s.start(t, 0.1 + (t % 0.5)); s.stop(t + d + 0.02);
}

/* ---------- müzik: 8'lik adımlar, 4 ölçülük döngü ---------- */
const LOBI = {
  kok: [45, 41, 48, 43],                                           // Am9 · Fmaj7 · Cmaj7 · G6
  pad: [[57, 60, 64, 67, 71], [57, 60, 64, 65], [55, 59, 64, 67], [55, 59, 62, 64]],
  arp: [[76, 0, 72, 0, 79, 76, 0, 72], [77, 0, 72, 0, 81, 77, 0, 76], [79, 0, 76, 72, 0, 79, 0, 84], [74, 0, 71, 0, 79, 74, 0, 76]]
};
const SORU = { kok: [40, 48, 43, 50], arp: [[76, 0, 0, 83, 0, 0, 79, 0], [72, 0, 0, 79, 0, 0, 76, 0], [74, 0, 0, 79, 0, 0, 83, 0], [74, 0, 0, 81, 0, 0, 78, 0]] };
function adim(g, ad, n, t, sd) {
  const bar = Math.floor(n / 8) % 4, s = n % 8, m = g.muzik;
  if (ad === "lobi") {
    if (s === 0) { LOBI.pad[bar].forEach((x, i) => ton(g, i % 2 ? "triangle" : "sine", hz(x), t, sd * 8, 0.05, m, 0.35)); }
    if (s === 0 || s === 4) { ton(g, "sine", 135, t, 0.2, 0.34, m, 0.004, 46); }
    if (s === 0 || s === 3 || s === 6) ton(g, "sine", hz(LOBI.kok[bar] + (s === 6 ? 7 : 0)), t, sd * (s === 0 ? 2.6 : 1.4), s === 0 ? 0.3 : 0.2, m, 0.01);
    const a = LOBI.arp[bar][s]; if (a) ton(g, "triangle", hz(a), t, 0.55, 0.12 - (s === 7 ? 0.03 : 0), m, 0.006);
    if (s % 2) hava(g, t, s === 3 ? 0.09 : 0.045, s === 3 ? 0.07 : 0.045, m);
    if (s === 2 || s === 6) hava(g, t, 0.07, 0.05, m, "bandpass", 1800);
  } else {
    const r = SORU.kok[bar]; if (s % 2 === 0 || s === 5) ton(g, "triangle", hz(r + (s === 4 ? 12 : 0)), t, sd * 1.1, 0.26, m, 0.006);
    if (s === 0 || s === 4) ton(g, "sine", 120, t, 0.12, 0.2, m, 0.004, 55);
    hava(g, t, 0.03, s % 2 ? 0.05 : 0.03, m);
    const a = SORU.arp[bar][s]; if (a) ton(g, "sine", hz(a), t, 0.35, 0.09, m, 0.005);
  }
}

/* ---------- efektler ---------- */
const E = {
  tik: (g, t) => ton(g, "sine", 1046, t, 0.07, 0.24, g.efekt, 0.003),
  son: (g, t) => ton(g, "sine", 1568, t, 0.14, 0.3, g.efekt, 0.003),
  sec: (g, t) => ton(g, "sine", 700, t, 0.06, 0.14, g.efekt, 0.003),
  katil: (g, t) => { ton(g, "sine", 520, t, 0.18, 0.28, g.efekt, 0.006, 780); ton(g, "sine", 1040, t + 0.09, 0.16, 0.14, g.efekt); },
  soru: (g, t) => { ton(g, "sine", 988, t, 0.7, 0.24, g.efekt, 0.005); ton(g, "sine", 1976, t, 0.45, 0.07, g.efekt, 0.005); },
  basla: (g, t) => { hava(g, t, 0.5, 0.2, g.efekt, "bandpass", 1400); [523, 659, 784, 1046].forEach((f, i) => ton(g, "triangle", f, t + 0.12 + i * 0.07, 0.4, 0.2, g.efekt)); },
  dogru: (g, t) => { [[659, 0], [880, 0.09], [1319, 0.18]].forEach(([f, d]) => { ton(g, "triangle", f, t + d, d === 0.18 ? 0.55 : 0.25, 0.24, g.efekt); ton(g, "sine", f * 2, t + d, 0.3, 0.05, g.efekt); }); },
  yanlis: (g, t) => { ton(g, "triangle", 392, t, 0.3, 0.2, g.efekt, 0.01, 330); ton(g, "triangle", 330, t + 0.15, 0.5, 0.18, g.efekt, 0.01, 262); },
  podyum: (g, t) => { [523, 659, 784, 1046, 1319].forEach((f, i) => { ton(g, "triangle", f, t + i * 0.1, 0.45, 0.22, g.efekt); ton(g, "sine", f * 2, t + i * 0.1, 0.5, 0.05, g.efekt); }); [523, 659, 784].forEach(f => ton(g, "triangle", f, t + 0.55, 1.4, 0.16, g.efekt, 0.02)); }
};

/* ---------- çalışma zamanı ---------- */
let G = null, istek = null, calan = null, sn = 0, tm = null, sonraki = 0;
const sdOf = ad => 60 / AYAR[ad].bpm / 2;
function ctxAl() { if (G) return G; const C = new (window.AudioContext || window.webkitAudioContext)(); G = kur(C); return G; }
function planla() {
  if (!G || !calan) return; const sd = sdOf(calan), sw = AYAR[calan].swing;
  while (sonraki < G.C.currentTime + 0.25) { adim(G, calan, sn, sonraki + (sn % 2 ? sd * sw : 0), sd); sonraki += sd; sn++; }
}
function calis() {
  if (!istek || mod() !== "tam" || !G || G.C.state !== "running" || document.hidden) return;
  if (calan === istek) return; sustur(false);
  calan = istek; sn = 0; sonraki = G.C.currentTime + 0.08;
  G.muzikVol.gain.cancelScheduledValues(G.C.currentTime); G.muzikVol.gain.setValueAtTime(G.muzikVol.gain.value, G.C.currentTime); G.muzikVol.gain.linearRampToValueAtTime(AYAR[calan].ses, G.C.currentTime + 0.7);
  planla(); tm = setInterval(planla, 40);
}
function sustur(unut = true) {
  if (unut) istek = null; clearInterval(tm); tm = null; calan = null;
  if (G) { const t = G.C.currentTime; G.muzikVol.gain.cancelScheduledValues(t); G.muzikVol.gain.setValueAtTime(G.muzikVol.gain.value, t); G.muzikVol.gain.linearRampToValueAtTime(0, t + 0.25); }
}
export function ac() { try { if (mod() === "kapali" && !G) return; const g = ctxAl(); if (g.C.state !== "running") g.C.resume().then(calis).catch(() => {}); else calis(); } catch (_) {} }
export function muzik(ad) { try { istek = ad; if (!ad) return sustur(); calis(); } catch (_) {} }
export function efekt(ad) { try { if (mod() === "kapali" || !E[ad]) return; const g = ctxAl(); if (g.C.state !== "running") { g.C.resume().catch(() => {}); return; } E[ad](g, g.C.currentTime + 0.01); } catch (_) {} }
export function dur() { try { sustur(); } catch (_) {} }
export function modAyarla(m) { try { localStorage.setItem(KEY, m); } catch (_) {} if (m !== "tam") sustur(false); else { calis(); } }
export function modSonraki() { const s = { tam: "efekt", efekt: "kapali", kapali: "tam" }[mod()] || "tam"; modAyarla(s); if (s !== "kapali") ac(); return s; }
export const modAdi = m => ({ tam: "Ses: müzik ve efekt", efekt: "Ses: yalnız efekt", kapali: "Ses: kapalı" }[m || mod()]);
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (document.hidden) sustur(false); else calis(); });

/* ---------- çevrimdışı çizim (test ve önizleme için) ---------- */
export async function __ciz(ad, saniye, oran = 22050) {
  const C = new OfflineAudioContext(1, oran * saniye, oran), g = kur(C); const sd = sdOf(ad), sw = AYAR[ad].swing;
  g.muzikVol.gain.value = AYAR[ad].ses; for (let n = 0, t = 0.05; t < saniye - 0.4; n++, t += sd) adim(g, ad, n, t + (n % 2 ? sd * sw : 0), sd);
  return (await C.startRendering()).getChannelData(0);
}
export async function __efektler(oran = 22050) {
  const adlar = ["katil", "basla", "soru", "tik", "tik", "son", "dogru", "yanlis", "sec", "podyum"], toplam = adlar.length * 1.6 + 2, C = new OfflineAudioContext(1, oran * toplam, oran), g = kur(C);
  adlar.forEach((a, i) => E[a](g, 0.1 + i * 1.6)); return (await C.startRendering()).getChannelData(0);
}
export const modKisa = m => ({ tam: "Ses: tam", efekt: "Ses: efekt", kapali: "Ses: kapalı" }[m || mod()]);
