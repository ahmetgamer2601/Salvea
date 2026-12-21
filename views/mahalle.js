// ARABA: dikey sürüş çizimi yeniden yapıldı, at yan görünüşü detaylandırıldı, araba üstündeki ünlem kaldırıldı (2026-12-20)
// BUILD 2026-12-20 (SAVAŞ: kılıçlar, Canavar Avcısı, Gölge Orman) | önceki: ONLINE KAPALI uyarısı
// Salvea Mahallesi v3: piksel çiftlik köyü. Normal yükleme → cızırtı → piksel yükleme, çiftlik müziği, detaylı karakterler, piksel tuşlar.
// Çok oyunculu katman sonraki adımda `uzak` listesine oyuncu ekleyerek bağlanacak. Metinler sabit; ad hesaptaki takma addan gelir.
export const html = `<div class="mh" id="mh"></div>`;
export const max = "100%";
const T = 16, VW = 96, VH = 76, MW = 128, MH = 192, OX = 24, OY = 19;
const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const R = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x | 0, y | 0, w, h); };
const mk = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; if (f) f(c.getContext("2d")); return c; };
const disk = (c, cx, cy, r, k) => { c.fillStyle = k; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y + r * .35)); c.fillRect(cx - w, cy + y, w * 2, 1); } };
const kon = (cv, col = [52, 36, 22]) => { const c = cv.getContext("2d"), w = cv.width, h = cv.height, d = c.getImageData(0, 0, w, h), a = d.data, o = new Uint8ClampedArray(a), A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] > 200; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (a[i + 3] < 10 && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) { o[i] = col[0]; o[i + 1] = col[1]; o[i + 2] = col[2]; o[i + 3] = 255; } } c.putImageData(new ImageData(o, w, h), 0, 0); return cv; };
const golge = (cv, cx, cy, rx, ry = 3) => { const c = cv.getContext("2d"); c.globalCompositeOperation = "destination-over"; c.fillStyle = "rgba(25,50,25,.30)"; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fill(); c.globalCompositeOperation = "source-over"; return cv; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixc = (h, t, a) => { const A = hex(h), B = hex(t); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * a).toString(16).padStart(2, "0")).join(""); };
const dk = (h, a = .28) => mixc(h, "#1a1030", a), lt = (h, a = .25) => mixc(h, "#ffffff", a);
const G = ["#7ab648", "#72ae42", "#84c04e"], GK = "#5b9439", GL = "#9bd15c", D1 = ["#cfa869", "#c79f5f", "#d8b57a"];
const PX = (n) => `polygon(0 ${n}px,${n}px ${n}px,${n}px 0,calc(100% - ${n}px) 0,calc(100% - ${n}px) ${n}px,100% ${n}px,100% calc(100% - ${n}px),calc(100% - ${n}px) calc(100% - ${n}px),calc(100% - ${n}px) 100%,${n}px 100%,${n}px calc(100% - ${n}px),0 calc(100% - ${n}px))`;
const CSS = `.mh{--k:${PX(4)};--k8:${PX(8)};position:fixed;left:0;top:0;z-index:2000;background:#0f211a;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:"Pixelify Sans","Press Start 2P","Courier New",monospace;font-weight:600;color:#1d3a2f;-webkit-font-smoothing:none}
.mh canvas.mh-cv{position:absolute;top:0;left:0;width:100%;height:100%;image-rendering:pixelated}.mh *{box-sizing:border-box;border-radius:0}.mh button{font-family:inherit;margin:0;-webkit-tap-highlight-color:transparent;cursor:pointer}
.mh-ekr{position:absolute;top:0;left:0;right:0;bottom:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:12px;padding:12px;text-align:center;color:#f4f0e4;background:radial-gradient(ellipse at 50% 20%,#2c5545,#0f211a 75%);transition:opacity .5s;overflow:auto;touch-action:pan-y}.mh-ekr.git{opacity:0;pointer-events:none}.mh-ekr::before,.mh-ekr::after{content:"";margin:auto}
.mh-ekr p{margin:0;max-width:380px;line-height:1.4;font-size:14px}
.mh-ekr.n1{font-family:Manrope,system-ui,sans-serif;font-weight:500}.n1 .mh-logo{width:76px;height:76px;border-radius:22px!important;background:#2c5545;border:2px solid #f4f0e4;display:grid;place-items:center;font:500 40px Fraunces,Georgia,serif;box-shadow:0 0 0 6px #6c3df433;animation:mh-n 1.8s ease-in-out infinite}
.n1 h1{margin:0;font:500 clamp(26px,5vw,40px) Fraunces,Georgia,serif}.n1 p{color:#cfe0d4}.n1 .mh-bar{width:min(300px,70%);height:8px;border-radius:9px!important;background:#ffffff26;overflow:hidden}.n1 .mh-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7e51f7,#b9a4ff);border-radius:9px!important}
@keyframes mh-n{50%{transform:scale(1.07)}}@keyframes mh-b{50%{opacity:.35}}
.mh-ekr.px1{background-color:#0f211a;background-image:conic-gradient(#12291f 25%,#0f211a 0 50%,#12291f 0 75%,#0f211a 0);background-size:16px 16px}.px1 h1{margin:0;font-size:clamp(20px,4.6vw,34px);letter-spacing:2px;color:#ffe08a;text-shadow:3px 3px 0 #4a22bd,6px 6px 0 #0006}
.px1 .mh-lg canvas{width:96px;height:96px;image-rendering:pixelated;display:block;animation:mh-z2 .9s steps(2) infinite}@keyframes mh-z2{50%{transform:translateY(-4px)}}
.mh-sg{display:flex;gap:3px;padding:4px;border:4px solid #f4f0e4;background:#0b1812;clip-path:var(--k)}.mh-sg i{width:13px;height:16px;background:#1f3d31}.mh-sg i.f{background:#ffd257;box-shadow:inset 0 -4px 0 #d9a441}
.px1 p{color:#cfe0d4}.mh-snd{color:#ffd257!important;animation:mh-b 1s steps(2) infinite}
.mh-gl{position:absolute;top:0;left:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:9}
.mh-bt{min-height:46px;padding:0 24px;border:4px solid #f4f0e4;background:#2c5545;color:#f4f0e4;font-weight:700;font-size:16px;clip-path:var(--k);box-shadow:inset -4px -4px 0 #0005,inset 4px 4px 0 #ffffff26}.mh-bt.a{background:#6c3df4;border-color:#d9ccff}.mh-bt:active{transform:translateY(2px);filter:brightness(1.15)}
.mh-kart{background:#fbf9f2;color:#1d3a2f;padding:14px 16px;display:flex;gap:16px;align-items:stretch;max-width:min(640px,98%);max-height:97%;clip-path:var(--k8);border:0;box-shadow:inset 0 0 0 4px #1d3a2f;text-align:left}.mh-kart .l{display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;flex:none}
.mh-kart canvas{width:120px;height:160px;image-rendering:pixelated;background:linear-gradient(#cfe6b6,#a8d27c);border:4px solid #1d3a2f;clip-path:var(--k)}.mh-kart .mh-bt{min-height:40px;padding:0 12px;font-size:14px}
.mh-opt{min-height:0;overflow-y:auto;touch-action:pan-y;padding-right:4px;min-width:200px}.mh-opt h2{margin:0 0 4px;font-size:20px}.mh-opt small{display:block;font-weight:700;font-size:11px;letter-spacing:.06em;color:#4f9473;margin:8px 0 4px;text-transform:uppercase}
.mh-sec{display:flex;gap:5px;flex-wrap:wrap}.mh-sec button{min-width:34px;height:32px;border:3px solid #1d3a2f55;background:#f4f0e4;font-weight:700;color:#1d3a2f;padding:0 9px;font-size:12px;clip-path:var(--k)}.mh-sec button.s{border-color:#6c3df4;background:#e6dcff}.mh-sec i{display:block;width:18px;height:18px;border:2px solid #0004}
.mh-ust{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:calc(8px + env(safe-area-inset-left,0px));right:calc(8px + env(safe-area-inset-right,0px));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:2}
.mh-c{background:#fbf9f2;color:#1d3a2f;border:3px solid #1d3a2f;padding:0 12px;min-height:36px;display:flex;align-items:center;font-weight:700;font-size:14px;pointer-events:auto;clip-path:var(--k);box-shadow:inset -3px -3px 0 #1d3a2f22}button.mh-c{width:42px;justify-content:center;padding:0;font-size:16px;background:#1d3a2f;color:#f4f0e4;border-color:#f4f0e4}.mh-bos{flex:1}
.mh-d{position:absolute;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:600px;margin:0 auto;background:#fbf9f2;color:#18261f;padding:12px 18px 14px;font-size:16px;line-height:1.45;clip-path:var(--k8);box-shadow:inset 0 0 0 4px #1d3a2f;animation:mh-y .2s steps(3);z-index:3;min-height:88px}
.mh-d b{display:inline-block;background:#1d3a2f;color:#ffe08a;padding:1px 10px;margin:2px 0 6px;font-size:14px}.mh-d i{position:absolute;right:16px;bottom:10px;font-style:normal;color:#6c3df4;animation:mh-z 1s steps(2) infinite}
@keyframes mh-y{from{opacity:0;transform:translateY(14px)}}@keyframes mh-z{50%{transform:translateY(3px)}}
.mh-pad{position:absolute;left:calc(18px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));width:150px;height:150px;display:none;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:3px;z-index:4;touch-action:none}
.mh-pad b{display:grid;place-items:center;background:#1d3a2fb0;color:#f4f0e4cc;border:3px solid #f4f0e480;font-size:18px;clip-path:var(--k);pointer-events:none}.mh-pad b.c{background:#1d3a2f55}.mh-pad b.on{background:#6c3df4;color:#fff;border-color:#d9ccff}
.mh-e{position:absolute;right:calc(22px + env(safe-area-inset-right,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));width:92px;height:92px;border:4px solid #f4f0e4aa;background:#3a4a58;color:#f4f0e4;font-weight:700;font-size:16px;z-index:4;opacity:.75;display:none;clip-path:var(--k8);box-shadow:inset -6px -6px 0 #0005,inset 6px 6px 0 #ffffff2a;touch-action:none}.mh-e.on{opacity:1;background:#6c3df4;border-color:#d9ccff;animation:mh-n 1s steps(2) infinite}.mh-e:active{filter:brightness(1.25)}
.mh.tch.oy:not(.dl) .mh-pad{display:grid}.mh.tch.oy .mh-e{display:block}.mh.tch.dl .mh-d{right:128px;left:10px;margin:0;max-width:none}
.mh-t{position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top,0px));transform:translateX(-50%);background:#6c3df4;color:#f4f0e4;font-weight:700;font-size:15px;padding:8px 18px;clip-path:var(--k);box-shadow:inset 0 -4px 0 #4a22bd;animation:mh-y .25s steps(3);white-space:nowrap;z-index:6}
.mh-men{background:#fbf9f2;color:#1d3a2f;padding:20px 22px;display:flex;flex-direction:column;gap:10px;min-width:min(300px,86%);clip-path:var(--k8);box-shadow:inset 0 0 0 4px #1d3a2f}.mh-men h2{margin:0 0 4px;font-size:24px}.mh-men .mh-bt{border-color:#1d3a2f;color:#1d3a2f;background:#f4f0e4}.mh-men .mh-bt.a{color:#f4f0e4;border-color:#1d3a2f;background:#6c3df4}
@media(prefers-reduced-motion:reduce){.mh *{animation:none!important}}`;
// ---------- Ses ve müzik ----------
// ---------- Ses (efekt) ve müzik: iki ayrı kanal ----------
let ac, ana, sfxG, musG, sfxD, musD, nz, getD = () => 0, getZ = () => "köy"; const SV = [0, .35, .7, 1], LBL = ["Kapalı", "%35", "%70", "%100"]; let sfxL = 3, musL = 2; const mus = { on: false, nx: 0, h: 0, a: 0, P: null, bar: 0, last: "", lroot: 0, had: 0 };
try { const a = localStorage.getItem("mh_sfx"), b = localStorage.getItem("mh_mus"), o = localStorage.getItem("mh_ses"); if (a != null && SV[+a] != null) sfxL = +a; else if (o === "0") sfxL = 0; if (b != null && SV[+b] != null) musL = +b; else if (o === "0") musL = 0; } catch (_) {}
const seviye = () => { try { localStorage.setItem("mh_sfx", sfxL); localStorage.setItem("mh_mus", musL); } catch (_) {} if (ac) { const t = ac.currentTime; sfxG.gain.setTargetAtTime(SV[sfxL] * .9, t, .05); musG.gain.setTargetAtTime(SV[musL] * .8, t, .05); } };
const sesHazir = () => { if (ac) { if (ac.state !== "running") ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return; } ana = ac.createGain(); ana.connect(ac.destination); sfxG = ac.createGain(); musG = ac.createGain(); sfxG.connect(ana); musG.connect(ana); sfxG.gain.value = SV[sfxL] * .9; musG.gain.value = SV[musL] * .8;
  const yank = hd => { const d = ac.createDelay(1); d.delayTime.value = .3; const g = ac.createGain(); g.gain.value = .3; d.connect(g); g.connect(d); d.connect(hd); return d; }; sfxD = yank(sfxG); musD = yank(musG); nz = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; };
const mf = n => 440 * 2 ** ((n - 69) / 12);
// m=true: müzik kanalı, değilse efekt kanalı
const nota = (f, s = .6, g = .06, tip = "triangle", a = .02, yank = true, at, m = false) => { if (!ac) return; const t = at == null ? ac.currentTime : at, o = ac.createOscillator(), k = ac.createGain(); o.type = tip; o.frequency.value = f; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + a); k.gain.exponentialRampToValueAtTime(.001, t + s); o.connect(k); k.connect(m ? musG : sfxG); if (yank) k.connect(m ? musD : sfxD); o.start(t); o.stop(t + s + .05); };
const glSes = ms => { if (!ac || SV[sfxL] === 0 || ac.state !== "running") return; const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = nz; s.loop = true; const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 3; const g = ac.createGain(); for (let i = 0; i < ms / 45; i++) { const tt = t + i * .045; bp.frequency.setValueAtTime(300 + Math.random() * 5000, tt); g.gain.setValueAtTime(Math.random() < .35 ? .02 : .1 + Math.random() * .1, tt); } g.gain.setValueAtTime(.0001, t + ms / 1000); s.connect(bp); bp.connect(g); g.connect(sfxG); s.start(t); s.stop(t + ms / 1000 + .05); for (let i = 0; i < 12; i++) nota(200 + Math.random() * 1600, .05, .03, "square", .002, false, t + Math.random() * ms / 1000); };
const kus = t => { const f0 = 2400 + Math.random() * 1400; for (let i = 0; i < 3; i++) nota(f0 * (1 + i * .1), .07, .016, "sine", .005, false, t + i * .09); };
// --- Enstrümanlar ---
const gurultu = (t, d, hp, g) => { const s = ac.createBufferSource(); s.buffer = nz; s.loop = true; const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = hp; const k = ac.createGain(); k.gain.setValueAtTime(g, t); k.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(k); k.connect(musG); s.start(t); s.stop(t + d + .02); };
const zarf = (g, t, a, v, d, r) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, d)); g.gain.exponentialRampToValueAtTime(.001, t + d + r); };
const MI = {
  pluck: (f, t, d, v) => { nota(f, Math.min(1.5, d * 1.5 + .2), v, "triangle", .006, true, t, true); nota(f * 2, .22, v * .22, "sine", .004, false, t, true); },
  bell: (f, t, d, v) => { nota(f, 2.2, v * .8, "sine", .004, true, t, true); nota(f * 2.76, .9, v * .16, "sine", .004, false, t, true); },
  box: (f, t, d, v) => { nota(f, 1.2, v * .9, "sine", .003, true, t, true); nota(f * 3, .35, v * .2, "sine", .003, false, t, true); },
  marimba: (f, t, d, v) => { nota(f, .45, v, "sine", .003, true, t, true); nota(f * 4, .12, v * .25, "sine", .002, false, t, true); },
  bas: (f, t, d, v) => nota(f, d + .3, v * 1.3, "triangle", .012, false, t, true),
  flute: (f, t, d, v) => { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); o.type = "sine"; o.frequency.value = f; l.frequency.value = 5.2; lg.gain.value = f * .006; l.connect(lg); lg.connect(o.frequency); zarf(g, t, .09, v * .9, d * .75, .15); o.connect(g); g.connect(musG); g.connect(musD); o.start(t); l.start(t); o.stop(t + d + .25); l.stop(t + d + .25); },
  pad: (f, t, d, v) => { for (const dt of [-6, 6]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f; o.detune.value = dt; zarf(g, t, Math.min(.6, d * .4), v * .5, d, 1.2); o.connect(g); g.connect(musG); g.connect(musD); o.start(t); o.stop(t + d + 1.3); } },
  akor: (f, t, d, v) => { const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1500; lp.connect(musG); lp.connect(musD); for (const dt of [-7, 7]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = dt; zarf(g, t, .04, v * .2, d * .8, .12); o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + .2); } },
  sak: (f, t, d, v) => gurultu(t, .06, 6500, v * .5),
  kick: (f, t, d, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + .12); g.gain.setValueAtTime(v * 1.2, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g); g.connect(musG); o.start(t); o.stop(t + .2); }
};
// --- Besteleme: her parça farklı tür, tonalite, tempo, akor dizisi ve melodi ---
const SK = { maj: [0, 2, 4, 5, 7, 9, 11], mix: [0, 2, 4, 5, 7, 9, 10], dor: [0, 2, 3, 5, 7, 9, 10], min: [0, 2, 3, 5, 7, 8, 10], lyd: [0, 2, 4, 6, 7, 9, 11] };
const PG = { maj: [[0, 4, 5, 3], [0, 3, 4, 0], [0, 5, 3, 4], [5, 3, 0, 4], [0, 2, 3, 4], [0, 4, 3, 0], [3, 0, 4, 5], [0, 5, 1, 4], [0, 3, 0, 4]], mix: [[0, 6, 3, 0], [0, 3, 6, 0], [0, 4, 6, 3], [0, 6, 0, 3], [0, 3, 0, 6]], dor: [[0, 3, 0, 6], [0, 2, 3, 0], [0, 6, 3, 0], [0, 3, 6, 0], [0, 4, 3, 0]], min: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 6], [0, 3, 6, 2], [5, 6, 0, 0], [0, 2, 6, 3]], lyd: [[0, 1, 0, 4], [0, 4, 0, 1], [0, 1, 4, 0], [0, 4, 5, 1]] };
const R8 = [[[0, 2], [2, 1], [3, 1], [4, 2], [6, 1], [7, 1]], [[0, 1], [1, 1], [2, 2], [4, 1], [5, 1], [6, 2]], [[0, 3], [3, 1], [4, 2], [6, 2]], [[0, 2], [2, 2], [4, 2], [6, 2]], [[1, 1], [2, 1], [3, 2], [5, 1], [6, 2]], [[0, 1], [2, 1], [3, 1], [4, 1], [6, 1], [7, 1]]];
const R6 = [[[0, 2], [2, 1], [3, 1], [4, 2]], [[0, 3], [3, 1], [4, 1], [5, 1]], [[0, 1], [1, 1], [2, 1], [3, 3]], [[0, 2], [2, 2], [4, 2]]];
const RS = [[[0, 4], [4, 2], [6, 2]], [[0, 2], [3, 3], [6, 2]], [[2, 3], [5, 3]], [[0, 6]], [[0, 3], [4, 4]]], RG = [[[0, 3], [3, 1], [4, 4]], [[1, 3], [4, 1], [5, 3]], [[0, 2], [2, 2], [4, 4]]];
const ST = {
  neşe: { n: 8, sd: .27, sc: ["maj", "mix"], ac: "arp8", mi: ["marimba", "pluck", "akor"], mv: .07, rest: .08, rh: R8 },
  vals: { n: 6, sd: .23, sc: ["maj", "mix", "dor"], ac: "vals6", mi: ["akor", "flute", "pluck"], mv: .07, rest: .06, rh: R6 },
  sakin: { n: 8, sd: .42, sc: ["maj", "lyd"], ac: "pad", mi: ["bell", "box", "flute"], mv: .06, rest: .35, rh: RS },
  hop: { n: 8, sd: .23, sc: ["maj", "mix", "dor"], ac: "oom", mi: ["akor", "marimba"], mv: .07, rest: .05, rh: R8, perc: 1 },
  akustik: { n: 8, sd: .3, sc: ["maj", "dor", "min"], ac: "fing", mi: ["flute", "pluck", "marimba"], mv: .065, rest: .15, rh: R8 },
  gizem: { n: 8, sd: .46, sc: ["min", "dor"], ac: "pad", mi: ["box", "bell"], mv: .05, rest: .45, rh: RS },
  göl: { n: 8, sd: .4, sc: ["lyd", "maj", "dor"], ac: "padarp", mi: ["flute"], mv: .06, rest: .2, rh: RG },
  gece: { n: 6, sd: .34, sc: ["maj", "lyd"], ac: "box", mi: ["box"], mv: .05, rest: .15, rh: R6 },
  gece2: { n: 8, sd: .5, sc: ["maj", "min", "lyd"], ac: "pad", mi: ["bell", "box"], mv: .045, rest: .45, rh: RS },
  gece3: { n: 8, sd: .38, sc: ["min", "dor"], ac: "slow", mi: ["box", "flute"], mv: .05, rest: .25, rh: R8 }
};
const ZS = { köy: ["neşe", "vals", "akustik", "sakin", "hop"], pazar: ["hop", "vals", "neşe"], çiftlik: ["akustik", "neşe", "vals"], göl: ["göl", "sakin", "akustik"], orman: ["gizem", "sakin", "göl"], kamp: ["akustik", "gizem", "sakin"], cami: ["sakin", "vals", "göl"], sahil: ["göl", "akustik", "neşe", "sakin"] };
const KOK = [46, 48, 50, 52, 53, 55, 57];
const pit = (P, d) => P.root + SK[P.sc][((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
const tri = (P, d) => [pit(P, d), pit(P, d + 2), pit(P, d + 4)];
const snap = (d, c) => { let b = d, bd = 99; for (const o of [0, 2, 4]) for (let k = -2; k <= 2; k++) { const x = c + o + 7 * k, dd = Math.abs(x - d); if (dd < bd) { bd = dd; b = x; } } return b; };
const gen = S => { const out = []; let d = 7 + ((Math.random() * 4) | 0); for (const [s, l] of pick(S.rh)) { const r = Math.random(); d += r < .15 ? 3 : r < .3 ? -3 : pick([-2, -1, -1, 0, 1, 1, 2]); d = Math.max(5, Math.min(14, d)); out.push({ s, l, d }); } return out; };
const barEv = (P, b) => { const S = ST[P.st], n = S.n, sd = S.sd, ch = P.prog[b % 4], cs = tri(P, ch), rt = pit(P, ch), fi = pit(P, ch + 4), ev = [], q = b % 4, son = (a, f) => a.map((x, i) => i === a.length - 1 ? f(x) : x);
  if (q === 0) { P.A = gen(S); P.cur = P.A; } else if (q === 1) P.cur = son(P.A, x => ({ ...x, d: x.d + pick([-2, -1, 1, 2]) })); else if (q === 2) { P.B = gen(S); P.cur = P.B; } else P.cur = son(P.A, x => ({ ...x, d: x.d - 1 }));
  for (const x of P.cur) { if (Math.random() < S.rest) continue; const dg = x.s % (n === 6 ? 3 : 4) === 0 ? snap(x.d, ch) : x.d; ev.push([x.s, P.mi, pit(P, dg), x.l * sd * .96, S.mv * (.85 + Math.random() * .3)]); }
  switch (S.ac) {
    case "arp8": ev.push([0, "bas", rt - 12, 3 * sd, .09], [4, "bas", fi - 12, 3 * sd, .07]); [0, 1, 2, 1, 0, 1, 2, 1].forEach((i, s) => ev.push([s, "pluck", cs[i] + 12, sd * 1.5, .028])); break;
    case "oom": ev.push([0, "bas", rt - 12, 2 * sd, .1], [4, "bas", fi - 12, 2 * sd, .08], [0, "kick", 0, 0, .09], [4, "kick", 0, 0, .08]); for (const s of [1, 3, 5, 7]) { cs.forEach(p => ev.push([s, "pluck", p + 12, sd * .9, .026])); ev.push([s, "sak", 0, 0, .06]); } break;
    case "vals6": ev.push([0, "bas", rt - 12, 2 * sd, .1]); for (const s of [2, 4]) cs.forEach(p => ev.push([s, "pluck", p + 12, sd * 1.8, .03])); break;
    case "pad": cs.forEach(p => ev.push([0, "pad", p, n * sd, .05])); ev.push([0, "bas", rt - 12, n * sd, .07]); if (Math.random() < .5) ev.push([pick([2, 4, 6]), "bell", cs[(Math.random() * 3) | 0] + 24, 1, .03]); break;
    case "fing": ev.push([0, "bas", rt - 12, 3 * sd, .09], [4, "bas", fi - 12, 3 * sd, .07]); [[1, 1], [2, 2], [3, 1], [5, 1], [6, 2], [7, 1]].forEach(([s, i]) => ev.push([s, "pluck", cs[i] + 12, sd * 1.6, .03])); break;
    case "padarp": cs.forEach(p => ev.push([0, "pad", p, n * sd, .04])); [0, 2, 4, 6].forEach((s, i) => ev.push([s, "box", cs[[0, 1, 2, 1][i]] + 12, 1, .025])); break;
    case "box": ev.push([0, "box", rt, 1, .05]); ev.push([2, "box", cs[1] + 24, 1, .03], [4, "box", cs[2] + 24, 1, .03]); break;
    case "slow": cs.forEach(p => ev.push([0, "pad", p, n * sd, .035])); [0, 2, 4, 6].forEach((s, i) => ev.push([s, "box", cs[[0, 1, 2, 1][i]] + 24, 1, .035])); break;
  }
  return ev; };
const yeniParca = () => { const gece = getD() > .5, hv = gece ? ["gece", "gece2", "gece3", "sakin"] : (ZS[getZ()] || ZS.köy); let st; for (let i = 0; i < 6; i++) { st = pick(hv); if (st !== mus.last) break; } mus.last = st; const S = ST[st]; let root; for (let i = 0; i < 6; i++) { root = pick(KOK); if (root !== mus.lroot) break; } mus.lroot = root; const sc = pick(S.sc); return { st, sc, root, prog: pick(PG[sc]), mi: pick(S.mi), len: 8 + 4 * ((Math.random() * 3) | 0) }; };
const muzikBaslat = () => { if (mus.on || !ac) return; mus.on = true; mus.nx = ac.currentTime + .3;
  mus.h = setInterval(() => { if (!ac) return; const now = ac.currentTime; if (SV[musL] === 0 || ac.state !== "running") { mus.nx = Math.max(mus.nx, now + .1); mus.P = null; return; } if (mus.nx < now) mus.nx = now + .05;
    while (mus.nx < now + .5) { if (!mus.P || mus.bar >= mus.P.len) { const ilk = !mus.had; mus.P = yeniParca(); mus.bar = 0; mus.had = 1; if (!ilk && Math.random() < .35) mus.nx += 5 + Math.random() * 9; if (mus.nx >= now + .5) break; } const S = ST[mus.P.st]; for (const e of barEv(mus.P, mus.bar)) MI[e[1]](mf(e[2]), mus.nx + e[0] * S.sd, e[3], e[4]); mus.nx += S.n * S.sd; mus.bar++; } }, 120);
  // doğa sesleri efekt kanalında: müzik kapalıyken de duyulur
  mus.a = setInterval(() => { if (!ac || ac.state !== "running" || SV[sfxL] === 0) return; const t = ac.currentTime + Math.random() * 1.5; if (getD() < .5) { if (Math.random() < .35) kus(t); } else { if (Math.random() < .6) for (let i = 0; i < 3; i++) nota(4300, .05, .01, "sine", .004, false, t + i * .12); if (Math.random() < .07) { nota(420, .5, .03, "sine", .03, true, t); nota(330, .8, .03, "sine", .03, true, t + .6); } } }, 1800); };
// ---------- Karakter çizimi (önbellekli kareler) ----------
// o: {sac, stil 0-4, gom, kiy 0-3, sap 0-3, ten, pant, onluk, gozluk}  yon: 0 ön, 1 sol, 2 sağ, 3 arka  f: 0,1,2,3 yürüyüş
const STIL = ["Kısa", "Uzun", "Topuz", "At kuyruğu", "Kıvırcık", "Dik saç", "Yan ayrık", "Tıraşlı"], KIY = ["Tişört", "Kapüşonlu", "Elbise", "Tulum", "Gömlek", "Yelek"], SAP = ["Yok", "Hasır", "Bere", "Bandana", "Kasket"], SAK = ["Yok", "Bıyık", "Kısa sakal", "Uzun sakal"];
const kareOn = new Map();
const yatOn = new Map();
const yatKare = o => { const key = JSON.stringify(o); if (yatOn.has(key)) return yatOn.get(key); const fr = kare(o, 0, 0); const cv = mk(32, 26, c => { c.translate(0, 25); c.rotate(-Math.PI / 2); c.drawImage(fr, 0, 0); c.setTransform(1, 0, 0, 1, 0, 0); R(c, "#1d1d22", 9, 10, 2, 7); R(c, "#555566", 9, 10, 1, 2); }); yatOn.set(key, cv); return cv; };
const oturOn = new Map();
const oturKare = (o, pose, yon = 0) => { const key = JSON.stringify(o) + pose + ":" + yon; if (oturOn.has(key)) return oturOn.get(key); const fr = kare(o, yon, 0), hd = pose ? kare(o, pose, 0) : fr, pc = o.kiy === 3 || o.kiy === 2 ? o.gom : (o.pant || "#44558f"), sh = o.kiy === 2 ? o.ten : pc;
  const cv = mk(24, 26, c => { c.drawImage(hd, 0, 0, 24, 13, 0, 0, 24, 13); c.drawImage(fr, 0, 13, 24, 4, 0, 13, 24, 4); c.drawImage(fr, 0, 20, 24, 2, 0, 17, 24, 2);
    R(c, pc, 5, 19, 14, 4); R(c, "rgba(255,255,255,.22)", 5, 19, 14, 1); R(c, "rgba(0,0,0,.3)", 11, 19, 2, 4); R(c, "rgba(0,0,0,.18)", 5, 22, 14, 1); R(c, "rgba(255,255,255,.14)", 6, 20, 4, 1); R(c, "rgba(255,255,255,.14)", 14, 20, 4, 1);
    R(c, o.ten, 4, 19, 2, 2); R(c, o.ten, 18, 19, 2, 2); R(c, sh, 6, 23, 4, 1); R(c, sh, 14, 23, 4, 1); R(c, "#4a2f1c", 5, 24, 6, 2); R(c, "#4a2f1c", 13, 24, 6, 2); R(c, "#6e4a2e", 5, 24, 6, 1); R(c, "#6e4a2e", 13, 24, 6, 1); });
  oturOn.set(key, cv); return cv; };
const kare = (o, yon, f) => { const key = JSON.stringify(o) + yon + f; if (kareOn.has(key)) return kareOn.get(key); const cv = mk(24, 32, c => {
  const ten = o.ten, tdk = dk(ten, .2), sac = o.sac, sdk = dk(sac, .32), slt = lt(sac, .28), g = o.gom, gdk = dk(g, .3), glt = lt(g, .3), kiy = o.kiy | 0, st = o.stil | 0, sp = o.sap | 0, sk = o.sak | 0, ey = "#2a1d14";
  const top = (kiy === 3 || kiy === 5) ? "#f1e6c8" : g, topd = dk(top, .2), pant = kiy === 3 ? g : (o.pant || "#44558f"), pdk = dk(pant, .3), shoe = "#4a2f1c", elb = kiy === 2;
  const yu = f === 1 || f === 3, b = yu ? 1 : 0, lL = f === 1 ? 1 : 0, lR = f === 3 ? 1 : 0, sw = f === 1 ? 1 : f === 3 ? -1 : 0, a = f === 1 ? 2 : f === 3 ? -2 : 0;
  if (yon === 2) { c.translate(24, 0); c.scale(-1, 1); }
  const ayak = (x, l, koyu) => { if (elb) { R(c, ten, x, 24, 3, 3 - l); R(c, tdk, x + 2, 24, 1, 3 - l); } else { R(c, koyu ? pdk : pant, x, 22, 3, 5 - l); R(c, koyu ? dk(pant, .45) : pdk, x + 2, 22, 1, 5 - l); } R(c, koyu ? dk(shoe, .3) : shoe, x - 1, 26 - l, 4, 2); R(c, lt(shoe, .25), x - 1, 26 - l, 4, 1); };
  const kol = (x, sy) => { const y = 14 - b + sy; if (kiy === 1 || kiy === 3 || kiy === 5) { const sl = (kiy === 3 || kiy === 5) ? "#f1e6c8" : g; R(c, sl, x, y, 2, 6); R(c, dk(sl, .22), x, y + 5, 2, 1); R(c, ten, x, y + 6, 2, 2); } else { R(c, g, x, y, 2, 3); R(c, gdk, x, y + 2, 2, 1); R(c, ten, x, y + 3, 2, 5); R(c, tdk, x, y + 6, 2, 1); } };
  const sapka = () => { if (sp === 1) { R(c, "#e8c777", 7, 1 - b, 10, 4); R(c, "#f6dd9a", 9, 1 - b, 4, 1); R(c, "#b8473e", 7, 4 - b, 10, 1); R(c, "#e8c777", 4, 5 - b, 16, 2); R(c, "#b8893a", 4, 6 - b, 16, 1); }
    else if (sp === 2) { R(c, g, 6, 1 - b, 12, 5); R(c, glt, 8, 1 - b, 5, 1); R(c, gdk, 6, 5 - b, 12, 2); for (let i = 7; i < 18; i += 2) R(c, dk(g, .45), i, 5 - b, 1, 2); R(c, "#f4f0e4", 11, 0 - b, 2, 1); }
    else if (sp === 3) { R(c, g, 6, 3 - b, 12, 3); R(c, glt, 6, 3 - b, 12, 1); R(c, gdk, 6, 5 - b, 12, 1); if (yon === 0) R(c, g, 17, 5 - b, 2, 3); else if (yon === 3) { R(c, g, 11, 5 - b, 3, 4); R(c, gdk, 11, 8 - b, 3, 1); } else R(c, g, 15, 4 - b, 3, 4); } else if (sp === 4) { const bk = dk(g, .35); if (yon === 0) { R(c, g, 6, 1 - b, 12, 5); R(c, glt, 8, 1 - b, 5, 1); R(c, gdk, 6, 5 - b, 12, 1); R(c, bk, 7, 6 - b, 10, 2); R(c, "#00000030", 7, 8 - b, 10, 1); } else if (yon === 3) { R(c, g, 6, 1 - b, 12, 6); R(c, glt, 8, 1 - b, 4, 1); R(c, gdk, 6, 6 - b, 12, 1); } else { R(c, g, 6, 1 - b, 11, 5); R(c, glt, 8, 1 - b, 4, 1); R(c, gdk, 6, 5 - b, 11, 1); R(c, bk, 2, 5 - b, 6, 2); } } };
  if (yon === 0 || yon === 3) {
    if (yon === 0) { if (st === 1) { R(c, sac, 5, 5 - b, 14, 12); R(c, sdk, 5, 15 - b, 14, 2); } if (st === 4) disk(c, 12, 6 - b, 7, sac); }
    ayak(8, lL); ayak(13, lR);
    R(c, top, 7, 13 - b, 10, 9); R(c, topd, 7, 20 - b, 10, 2); R(c, topd, 15, 14 - b, 2, 6); R(c, lt(top, .3), 8, 14 - b, 2, 1);
    kol(5, sw); kol(17, -sw);
    if (kiy === 0) { if (yon === 0) R(c, ten, 10, 13 - b, 4, 1); R(c, "#5a3b1e", 7, 21 - b, 10, 1); if (yon === 0) R(c, "#e8c777", 11, 21 - b, 2, 1); }
    if (kiy === 1) { R(c, glt, 8, 13 - b, 8, 2); R(c, gdk, 9, 18 - b, 6, 1); R(c, gdk, 9, 19 - b, 1, 2); R(c, gdk, 14, 19 - b, 1, 2); if (yon === 0) { R(c, "#f4f0e4", 10, 15 - b, 1, 3); R(c, "#f4f0e4", 13, 15 - b, 1, 3); } }
    if (kiy === 2) { if (yon === 0) R(c, ten, 10, 13 - b, 4, 1); R(c, "#f4f0e4", 7, 20 - b, 10, 1); R(c, g, 6, 21 - b, 12, 4); R(c, gdk, 6, 24 - b, 12, 1); R(c, glt, 7, 22 - b, 1, 2); R(c, gdk, 15, 22 - b, 2, 2); }
    if (kiy === 3) { R(c, g, 8, 13 - b, 2, 5); R(c, g, 14, 13 - b, 2, 5); R(c, g, 8, 17 - b, 8, 5); R(c, gdk, 8, 21 - b, 8, 1); if (yon === 0) { R(c, "#e8c777", 8, 17 - b, 1, 1); R(c, "#e8c777", 15, 17 - b, 1, 1); R(c, gdk, 10, 19 - b, 4, 1); } }
    if (kiy === 4) { R(c, "#f4f0e4", 8, 13 - b, 3, 2); R(c, "#f4f0e4", 13, 13 - b, 3, 2); if (yon === 0) { R(c, gdk, 12, 14 - b, 1, 8); for (const yy of [15, 17, 19]) R(c, "#f4f0e4", 12, yy - b, 1, 1); R(c, gdk, 8, 17 - b, 3, 3); R(c, glt, 8, 17 - b, 3, 1); } else R(c, gdk, 11, 14 - b, 2, 8); R(c, "#5a3b1e", 7, 21 - b, 10, 1); }
    if (kiy === 5) { if (yon === 0) { R(c, g, 7, 13 - b, 3, 9); R(c, g, 14, 13 - b, 3, 9); R(c, gdk, 10, 13 - b, 1, 9); R(c, gdk, 13, 13 - b, 1, 9); R(c, "#fff", 10, 13 - b, 1, 2); R(c, "#fff", 13, 13 - b, 1, 2); for (const yy of [16, 19]) R(c, "#e8c777", 12, yy - b, 1, 1); R(c, glt, 7, 14 - b, 1, 5); } else { R(c, g, 7, 13 - b, 10, 9); R(c, gdk, 7, 20 - b, 10, 2); R(c, glt, 8, 14 - b, 3, 1); R(c, gdk, 12, 13 - b, 1, 8); } R(c, "#5a3b1e", 7, 21 - b, 10, 1); }
    if (o.onluk && yon === 0) { R(c, "#f6f1e4", 8, 16 - b, 8, 9); R(c, "#d9d2bf", 8, 24 - b, 8, 1); R(c, "#d9d2bf", 10, 20 - b, 4, 1); R(c, "#d9d2bf", 10, 21 - b, 1, 2); R(c, "#d9d2bf", 13, 21 - b, 1, 2); }
    R(c, ten, 7, 4 - b, 10, 9); R(c, tdk, 7, 12 - b, 10, 1);
    if (yon === 0) {
      R(c, ten, 6, 8 - b, 1, 2); R(c, ten, 17, 8 - b, 1, 2); R(c, ey, 9, 8 - b, 2, 2); R(c, ey, 14, 8 - b, 2, 2); R(c, "#fff", 9, 8 - b, 1, 1); R(c, "#fff", 14, 8 - b, 1, 1); R(c, "#e8737380", 8, 10 - b, 2, 1); R(c, "#e8737380", 15, 10 - b, 2, 1); R(c, "#a8483f", 11, 11 - b, 3, 1);
      if (st === 7) { R(c, sac, 8, 2 - b, 8, 1); R(c, sac, 7, 3 - b, 10, 2); R(c, slt, 9, 3 - b, 5, 1); R(c, sdk, 7, 5 - b, 10, 1); R(c, sac, 6, 5 - b, 1, 3); R(c, sac, 17, 5 - b, 1, 3); } else { R(c, sac, 8, 1 - b, 8, 1); R(c, sac, 7, 2 - b, 10, 3); R(c, sac, 6, 4 - b, 1, 5); R(c, sac, 17, 4 - b, 1, 5); R(c, sac, 7, 5 - b, 10, 1); R(c, sac, 7, 6 - b, 2, 1); R(c, sac, 15, 6 - b, 2, 1); R(c, slt, 9, 2 - b, 5, 1); R(c, sdk, 8, 5 - b, 8, 1); R(c, sac, 7, 5 - b, 2, 1); R(c, sac, 15, 5 - b, 2, 1); }
      if (st === 1) { R(c, sac, 6, 4 - b, 1, 9); R(c, sac, 17, 4 - b, 1, 9); } if (st === 2) { disk(c, 12, 1 - b, 2, sac); R(c, slt, 11, 0 - b, 2, 1); } if (st === 3) { R(c, sac, 18, 5 - b, 2, 7); R(c, sdk, 19, 6 - b, 1, 5); R(c, "#e0584f", 18, 5 - b, 2, 1); }
      if (st === 4) { disk(c, 8, 3 - b, 3, sac); disk(c, 16, 3 - b, 3, sac); disk(c, 12, 2 - b, 3, sac); R(c, slt, 11, 0 - b, 3, 1); }
      if (st === 5) { for (const x of [7, 10, 13]) R(c, sac, x, 0 - b, 3, 2); R(c, slt, 11, 0 - b, 1, 1); R(c, sac, 6, 3 - b, 1, 2); R(c, sac, 17, 3 - b, 1, 2); }
      if (st === 6) { R(c, sac, 7, 5 - b, 6, 2); R(c, sdk, 11, 2 - b, 1, 3); R(c, slt, 12, 2 - b, 4, 1); R(c, sac, 14, 5 - b, 3, 1); }
      if (sk) { if (sk === 1) { R(c, sdk, 9, 10 - b, 7, 1); R(c, sdk, 9, 11 - b, 1, 1); R(c, sdk, 15, 11 - b, 1, 1); } else { R(c, sdk, 7, 8 - b, 1, 4); R(c, sdk, 16, 8 - b, 1, 4); R(c, sdk, 8, 10 - b, 9, 1); R(c, sdk, 8, 11 - b, 9, sk === 2 ? 2 : 5); R(c, sdk, 9, 12 - b, 7, sk === 2 ? 1 : 4); R(c, slt, 9, 11 - b, 2, 1); R(c, "#a8483f", 11, 11 - b, 3, 1); } }
      if (o.gozluk) { const fk = typeof o.gozluk === "string" ? o.gozluk : "#5a3b1e"; for (const x0 of [8, 13]) { R(c, "rgba(170,225,255,.22)", x0 + 1, 8 - b, 2, 2); R(c, fk, x0, 7 - b, 4, 1); R(c, fk, x0, 10 - b, 4, 1); R(c, fk, x0, 7 - b, 1, 4); R(c, fk, x0 + 3, 7 - b, 1, 4); R(c, "#ffffff33", x0 + 1, 7 - b, 2, 1); } R(c, fk, 12, 8 - b, 1, 1); R(c, fk, 7, 8 - b, 1, 1); }
    } else {
      if (st === 7) { R(c, sac, 7, 2 - b, 10, 6); R(c, sdk, 7, 7 - b, 10, 1); R(c, slt, 9, 3 - b, 4, 1); } else { R(c, sac, 6, 2 - b, 12, 11); R(c, sdk, 6, 10 - b, 12, 3); R(c, slt, 8, 3 - b, 4, 1); } if (st === 5) { for (const x of [7, 10, 13]) R(c, sac, x, 0 - b, 3, 2); } if (st === 6) R(c, slt, 11, 3 - b, 5, 1);
      if (st === 1) { R(c, sac, 6, 2 - b, 12, 15); R(c, sdk, 6, 15 - b, 12, 2); } if (st === 2) { disk(c, 12, 1 - b, 2, sac); R(c, slt, 11, 0 - b, 2, 1); }
      if (st === 3) { const sx = f === 1 ? -1 : f === 3 ? 1 : 0; R(c, "#e0584f", 11, 8 - b, 3, 1); R(c, sac, 11 + sx, 9 - b, 3, 8); R(c, sdk, 13 + sx, 10 - b, 1, 7); }
      if (st === 4) { disk(c, 12, 6 - b, 7, sac); R(c, slt, 9, 2 - b, 3, 1); }
    }
    sapka();
  } else {
    if (st === 1) { R(c, sac, 12, 5 - b, 6, 12); R(c, sdk, 12, 15 - b, 6, 2); } if (st === 4) disk(c, 13, 6 - b, 6, sac);
    ayak(10 - a, a > 0 ? 1 : 0, true); ayak(10 + a, a < 0 ? 1 : 0, false);
    R(c, top, 8, 13 - b, 8, 9); R(c, topd, 8, 20 - b, 8, 2); R(c, lt(top, .3), 9, 14 - b, 2, 1);
    if (kiy === 0) { R(c, "#5a3b1e", 8, 21 - b, 8, 1); } if (kiy === 1) { R(c, glt, 9, 13 - b, 6, 2); R(c, gdk, 9, 18 - b, 5, 1); } if (kiy === 2) { R(c, g, 7, 21 - b, 10, 4); R(c, gdk, 7, 24 - b, 10, 1); R(c, "#f4f0e4", 8, 20 - b, 8, 1); } if (kiy === 3) { R(c, g, 10, 13 - b, 2, 5); R(c, g, 9, 17 - b, 6, 5); R(c, "#e8c777", 9, 17 - b, 1, 1); }
    if (kiy === 4) { R(c, "#f4f0e4", 8, 13 - b, 3, 2); R(c, gdk, 9, 14 - b, 1, 8); R(c, "#5a3b1e", 8, 21 - b, 8, 1); }
    if (kiy === 5) { R(c, g, 10, 13 - b, 6, 9); R(c, gdk, 10, 13 - b, 1, 9); R(c, glt, 11, 14 - b, 2, 1); R(c, "#e8c777", 9, 17 - b, 1, 1); R(c, "#5a3b1e", 8, 21 - b, 8, 1); }
    if (o.onluk) R(c, "#f6f1e4", 8, 17 - b, 3, 8);
    R(c, ten, 7, 4 - b, 9, 9); R(c, ten, 6, 8 - b, 1, 2); R(c, tdk, 7, 12 - b, 9, 1); R(c, tdk, 12, 8 - b, 2, 2); R(c, ey, 8, 8 - b, 2, 2); R(c, "#fff", 8, 8 - b, 1, 1); R(c, "#e8737380", 8, 10 - b, 2, 1); R(c, "#a8483f", 7, 11 - b, 2, 1);
    if (st === 7) { R(c, sac, 7, 2 - b, 10, 3); R(c, sac, 12, 4 - b, 5, 4); R(c, slt, 9, 2 - b, 5, 1); R(c, sdk, 12, 7 - b, 5, 1); } else { R(c, sac, 7, 2 - b, 10, 3); R(c, sac, 12, 4 - b, 5, 8); R(c, sac, 7, 5 - b, 4, 2); R(c, sdk, 12, 10 - b, 5, 2); R(c, slt, 9, 2 - b, 5, 1); } if (st === 5) { for (const x of [7, 10, 13]) R(c, sac, x, 0 - b, 3, 2); } if (st === 6) { R(c, sac, 7, 5 - b, 6, 2); R(c, slt, 8, 2 - b, 5, 1); }
    if (st === 1) { R(c, sac, 12, 4 - b, 6, 13); R(c, sdk, 12, 15 - b, 6, 2); } if (st === 2) { disk(c, 14, 1 - b, 2, sac); R(c, slt, 13, 0 - b, 2, 1); }
    if (st === 3) { const sx = f === 1 ? 1 : 0; R(c, sac, 16 + sx, 6 - b, 2, 8); R(c, sdk, 17 + sx, 7 - b, 1, 6); R(c, "#e0584f", 16 + sx, 6 - b, 2, 1); } if (st === 4) { disk(c, 12, 3 - b, 3, sac); disk(c, 15, 4 - b, 3, sac); }
    if (sk === 1) R(c, sdk, 6, 10 - b, 3, 1); else if (sk > 1) { R(c, sdk, 7, 9 - b, 6, 1); R(c, sdk, 6, 10 - b, 6, sk === 2 ? 3 : 6); R(c, sdk, 7, 13 - b, 5, sk === 2 ? 0 : 3); R(c, "#a8483f", 6, 11 - b, 1, 1); }
    if (o.gozluk) { const fk = typeof o.gozluk === "string" ? o.gozluk : "#5a3b1e"; R(c, "rgba(170,225,255,.22)", 8, 8 - b, 2, 2); R(c, fk, 7, 7 - b, 4, 1); R(c, fk, 7, 10 - b, 4, 1); R(c, fk, 7, 7 - b, 1, 4); R(c, fk, 10, 7 - b, 1, 4); R(c, "#ffffff33", 8, 7 - b, 2, 1); R(c, fk, 11, 8 - b, 4, 1); }
    kol2: { const x = 11 - a, y = 14 - b; if (kiy === 1 || kiy === 3 || kiy === 5) { const sl = (kiy === 3 || kiy === 5) ? "#f1e6c8" : g; R(c, sl, x, y, 3, 6); R(c, dk(sl, .22), x, y + 5, 3, 1); R(c, ten, x, y + 6, 3, 2); } else { R(c, g, x, y, 3, 3); R(c, gdk, x, y + 2, 3, 1); R(c, ten, x, y + 3, 3, 5); } }
    sapka();
  } });
  kon(cv, [38, 24, 44]); golge(cv, 12, 28, 7, 2); kareOn.set(key, cv); return cv; };
// ---------- Kedi ----------
const kediK = [0, 1].map(f => golge(kon(mk(18, 14, c => { R(c, "#e8963c", 3, 5, 10, 6); R(c, "#e8963c", 10, 2, 6, 6); R(c, "#e8963c", 10, 0, 2, 3); R(c, "#e8963c", 14, 0, 2, 3); R(c, "#fff3d6", 12, 5, 3, 3); R(c, "#2a1d14", 12, 4, 1, 1); R(c, "#2a1d14", 14, 4, 1, 1); R(c, "#c97a2a", 5, 6, 2, 4); R(c, "#e8963c", f ? 0 : 1, f ? 2 : 4, 3, 2); R(c, "#e8963c", 1, f ? 1 : 3, 2, 3); R(c, "#e8963c", 4 + f, 11, 2, 2); R(c, "#e8963c", 10 - f, 11, 2, 2); })), 9, 12, 6, 2));
const TINT = [[0, 14, 20, 70, .6], [.2, 20, 26, 82, .52], [.29, 255, 150, 100, .2], [.38, 255, 235, 210, 0], [.62, 255, 235, 210, 0], [.72, 255, 140, 70, .2], [.8, 30, 30, 92, .5], [1, 14, 20, 70, .6]];
const renk = z => { for (let i = 1; i < TINT.length; i++) if (z <= TINT[i][0]) { const a = TINT[i - 1], b = TINT[i], t = (z - a[0]) / (b[0] - a[0]); return [1, 2, 3, 4].map(j => a[j] + (b[j] - a[j]) * t); } return TINT[7].slice(1); };
const tick = () => new Promise(r => setTimeout(r, 16)), bekle = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[(Math.random() * a.length) | 0];
const logoCiz = cv => { const g = cv.getContext("2d"); for (let i = 0; i < 5; i++) R(g, "#d9534f", 7 - i, 2 + i, 2 + i * 2, 1); R(g, "#963a34", 2, 7, 12, 1); R(g, "#ead5a6", 3, 8, 10, 6); R(g, "#6e4526", 7, 10, 3, 4); R(g, "#a9dff2", 4, 9, 2, 2); R(g, "#a9dff2", 11, 9, 2, 2); R(g, "#8d877e", 2, 14, 12, 1); R(g, "#6c3df4", 13, 3, 2, 3); R(g, "#ffe08a", 14, 1, 1, 1); R(g, "#ffe08a", 13, 2, 3, 1); R(g, "#2a1d14", 7, 8, 3, 1); };
const CSS2 = `.mh-ci{width:22px;height:22px;image-rendering:pixelated;display:block}.mh-c#mh-pa{gap:6px;color:#8a5a00}button.mh-c#mh-bg{width:42px}
.ms-canta-ekran{z-index:40!important;pointer-events:auto!important}.ms-canta-ekran .ms-pn,.ms-canta-ekran .ms-bt,.ms-canta-ekran button,.ms-canta-ekran .ms-sl{pointer-events:auto;touch-action:manipulation}.ms-pn{background:#fbf9f2;color:#1d3a2f;padding:14px 16px;display:flex;flex-direction:column;gap:8px;width:min(430px,96%);clip-path:var(--k8);box-shadow:inset 0 0 0 4px #1d3a2f;text-align:left}
.ms-bas{display:flex;justify-content:space-between;align-items:center;gap:8px}.ms-bas h2{margin:0;font-size:22px}.ms-bas small{font-size:11px;font-weight:700;letter-spacing:.06em;color:#4f9473;text-transform:uppercase}
.ms-pr{display:flex;align-items:center;gap:6px;background:#1d3a2f;color:#ffe08a;padding:4px 12px;font-size:18px;font-weight:700;clip-path:var(--k)}
.ms-izg{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-height:42vh;overflow-y:auto;padding-right:2px}
.ms-sl{position:relative;aspect-ratio:1;background:#e9e2cc;border:3px solid #1d3a2f40;display:grid;place-items:center;clip-path:var(--k)}.ms-sl.al{background:#f6e7b8}.ms-sl.s{border-color:#6c3df4;background:#e6dcff}
.ms-sl canvas{width:72%;image-rendering:pixelated}.ms-sl b{position:absolute;right:4px;bottom:1px;font-size:12px;color:#1d3a2f;text-shadow:1px 1px 0 #fbf9f2,-1px -1px 0 #fbf9f2,1px -1px 0 #fbf9f2,-1px 1px 0 #fbf9f2}
.ms-ac{min-height:36px;font-size:13px;line-height:1.35;font-weight:600}
#ms-ok{position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:8px;background:#fbf9f2;color:#1d3a2f;border:3px solid #1d3a2f;padding:4px 10px;font-size:13px;font-weight:700;pointer-events:none;white-space:nowrap}#ms-ok[hidden]{display:none}#ms-ok b{display:inline-block;font-size:20px;line-height:1}.ms-rh{display:flex;flex-direction:column;gap:6px;max-height:38vh;overflow-y:auto}.ms-rc{border:3px solid #1d3a2f;padding:6px 8px;font-size:13px;background:#f4f0e4;text-align:left}.ms-rc.s{background:#ffe08a}.ms-rc b{display:block}.mh-men{max-height:calc(100% - 16px);overflow-y:auto}@media (max-height:480px){.mh-men{gap:6px;padding:12px 16px}.mh-men .mh-bt{min-height:38px;font-size:14px}}#ms-ic{position:absolute;inset:0;z-index:3;background:#0f211a;opacity:0;transition:opacity .3s}#ms-ic.on{opacity:1}#ms-ic .w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}#ms-ic canvas{width:100%;height:100%;image-rendering:pixelated;display:block}.ms-bb{position:absolute;transform:translate(-50%,-100%);background:#fbf9f2;color:#1d3a2f;border:3px solid #1d3a2f;padding:4px 9px;font-size:13px;font-weight:700;width:max-content;max-width:70%;text-align:center;pointer-events:none;z-index:2}.ms-ia{position:absolute;right:calc(22px + env(safe-area-inset-right,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));width:92px;height:92px;border:4px solid #f4f0e4aa;background:#3a4a58;color:#f4f0e4;font-weight:700;font-size:15px;z-index:6;clip-path:var(--k8);display:none}.ms-ia.on{display:block}.ms-cik{position:absolute;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:6;min-height:38px;padding:0 18px;font-size:14px}.ms-icv .mh-e{display:none!important}.ms-sp{position:absolute;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;background:#0f211acc}.ms-sb{width:min(600px,96%);max-height:96%;display:flex;flex-direction:column;gap:8px;overflow:hidden}.ms-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px;overflow-y:auto;max-height:40vh}.ms-kt{display:flex;align-items:center;gap:8px;background:#f4f0e4;border:3px solid #1d3a2f;padding:5px 7px;text-align:left}.ms-kt.s{background:#ffe08a}.ms-kt canvas{width:36px;height:36px;image-rendering:pixelated;flex:none}.ms-kt .i{flex:1;min-width:0;font-size:12px;line-height:1.2}.ms-kt .i b{display:block;font-size:13px}.ms-kt .f{display:flex;flex-direction:column;align-items:flex-end;gap:3px;font-size:12px;font-weight:700}.ms-q{display:flex;align-items:center;gap:4px}.ms-q button{min-width:30px;height:30px;border:3px solid #1d3a2f;background:#fbf9f2;color:#1d3a2f;font-weight:900;font-size:15px;padding:0}.ms-q button.w{padding:0 8px}.ms-q i{min-width:18px;text-align:center;font-style:normal}.ms-tb{display:flex;gap:6px}.ms-tb .mh-bt{flex:1;min-height:36px;font-size:14px;padding:0 8px;border-color:#1d3a2f;color:#1d3a2f;background:#f4f0e4}.ms-tb .mh-bt.s{background:#ffd257}.ms-sb .ms-bt .mh-bt:disabled{opacity:.45}.ms-bt{display:flex;gap:8px}.ms-bt .mh-bt{flex:1;min-height:40px;font-size:14px;padding:0 10px;border-color:#1d3a2f;color:#1d3a2f;background:#f4f0e4}.ms-bt .mh-bt.a{color:#f4f0e4;background:#6c3df4}
.ms-jg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(480px,96%)}
.ms-jk{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;background:#fbf9f2;color:#1d3a2f;border:4px solid #1d3a2f;clip-path:var(--k);font-weight:700;font-size:14px;box-shadow:inset 0 -5px 0 var(--r)}
.ms-jk canvas{width:40px;height:40px;image-rendering:pixelated}.ms-jk.s{background:#ffe9a8;border-color:#f4f0e4;outline:0}
.ms-ji{max-width:480px;font-size:13px;line-height:1.4;color:#cfe0d4;min-height:54px}
.mh-pg{position:absolute;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:6;background:#fbf9f2;color:#1d3a2f;padding:8px 16px;display:flex;flex-direction:column;gap:6px;min-width:210px;clip-path:var(--k);box-shadow:inset 0 0 0 3px #1d3a2f;font-weight:700;font-size:14px;text-align:center}
.mh-pg div:not(.rt){height:12px;background:#1d3a2f;padding:2px}.mh-pg i{display:block;height:100%;width:0;background:#ffd257}.mh-pg .t i{background:#4aa3d0}.mh-pg.pl .t i{background:#d9534f}.mh-pg>span{font-size:16px}.mh-pg.w>span{color:#2f6fb5}.mh-pg.ok>span{color:#2f8f6b}.mh-pg.pl>span{color:#b8473e}.mh-pg.pl{box-shadow:inset 0 0 0 3px #b8473e}.mh-pg.by>span{color:#9a6a00;animation:mh-b .3s steps(2) infinite}.mh-pg.by{box-shadow:inset 0 0 0 3px #e8a33d}.mh-pg .rt{position:relative;height:22px;width:min(260px,70vw);overflow:hidden}.mh-pg .rt b{position:absolute;top:2px;bottom:2px;background:#4fbf6a}.mh-pg .rt i{position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#ffe08a;box-shadow:0 0 0 1px #1d3a2f;height:auto}.mh-pg small{font-size:11px;text-align:left;margin-bottom:-4px}.ms-ul{display:flex;flex-direction:column;gap:6px}.ms-ur{display:grid;grid-template-columns:40px 1fr auto;column-gap:10px;align-items:center;text-align:left;background:#e9e2cc;border:3px solid #1d3a2f40;padding:6px 10px;color:#1d3a2f;font-weight:700;font-size:15px;clip-path:var(--k);min-height:50px}.ms-ur canvas{grid-row:1/3;width:40px;height:40px;image-rendering:pixelated}.ms-ur em{font-style:normal;font-size:12px;color:#2f8f6b}.ms-ur b{grid-row:1/3;grid-column:3;background:#1d3a2f;color:#ffe08a;padding:5px 9px}.ms-ur:active{background:#ffe9a8}.mh canvas.mh-cv{z-index:-1}.ms-ch{position:absolute;left:8px;top:calc(58px + env(safe-area-inset-top,0px));z-index:7;width:min(310px,60%);max-height:58%;display:flex;flex-direction:column;gap:6px;background:#fbf9f2;color:#1d3a2f;padding:8px 10px;clip-path:var(--k8);box-shadow:inset 0 0 0 3px #1d3a2f;transform:translateX(-115%);opacity:0;pointer-events:none;transition:transform .22s steps(5),opacity .2s}.ms-ch.a{transform:none;opacity:1;pointer-events:auto}.ms-chh{display:flex;justify-content:space-between;align-items:center;gap:8px}.ms-chh b{font-size:16px;display:block}.ms-chh small{font-size:10px;color:#4f9473;font-weight:700}.ms-chx{width:30px;height:30px;background:#1d3a2f;color:#ffe08a;border:0;font-size:20px;line-height:1;clip-path:var(--k)}.ms-chl{flex:1;min-height:70px;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:3px;background:#e9e2cc;padding:5px 6px}.ms-cm{font-size:12px;line-height:1.3;word-break:break-word;font-weight:600}.ms-cm.b{background:#f6e7b8;padding:1px 4px}.ms-chq{display:none}.ms-chq button{font-size:11px;padding:3px 7px;background:#e6dcff;color:#1d3a2f;border:2px solid #1d3a2f;clip-path:var(--k)}.ms-chn{min-height:14px;font-size:11px;color:#b8473e;font-weight:700}.ms-chi{display:flex;gap:6px}.ms-chi input{flex:1;min-width:0;font:inherit;font-size:16px;padding:6px 8px;border:3px solid #1d3a2f;background:#fff;color:#1d3a2f;-webkit-user-select:text;user-select:text;-webkit-appearance:none}.ms-chi .mh-bt{min-height:38px;padding:0 10px;font-size:13px;color:#f4f0e4;background:#6c3df4;border-color:#1d3a2f}.ms-nk{position:absolute;top:1px;right:1px;width:11px;height:11px;background:#e0413a;border:2px solid #fbf9f2;display:none;animation:ms-p 1s steps(2) infinite}@keyframes ms-p{50%{background:#ff7a70}}button.mh-c#mh-ch{position:relative;width:42px}.mh.kb .ms-ch{top:calc(4px + env(safe-area-inset-top,0px));max-height:calc(100% - 8px);width:min(420px,70%);gap:3px;padding:5px 8px}.mh.kb .ms-chl{min-height:34px}.mh.kb .ms-chh small{display:none}.mh.kb .ms-chn{min-height:0}.mh.kb .ms-ch{top:calc(4px + env(safe-area-inset-top,0px));max-height:calc(100% - 8px);width:min(420px,70%);gap:3px;padding:5px 8px}.mh.kb .ms-chl{min-height:34px}.mh.kb .ms-chh small{display:none}.mh.kb .ms-chn{min-height:0}`;
const VOLEY_CSS = `.mh .mh-vly{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:clamp(6px,1.5vw,18px);background:radial-gradient(ellipse at 50% 16%,rgba(39,91,105,.86),rgba(7,20,28,.96) 72%);color:#f7f2e6;font-family:Manrope,system-ui,sans-serif;touch-action:pan-y;}
.mh .mh-vly-shell{width:min(980px,100%);max-height:100%;display:flex;flex-direction:column;gap:9px;padding:clamp(9px,1.7vw,16px);background:linear-gradient(145deg,#f9f2df,#e5d4ae);color:#173c3d;border:4px solid #173c3d;box-shadow:0 14px 40px #06151c99,inset 0 0 0 2px #fff8;overflow-y:auto;overscroll-behavior:contain;}
.mh .mh-vly-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}
.mh .mh-vly-title{display:flex;flex-direction:column;gap:2px;min-width:120px}.mh .mh-vly-title b{font-size:clamp(16px,2.2vw,22px);letter-spacing:.06em;font-weight:900;color:#173c3d}.mh .mh-vly-title small{font-size:11px;font-weight:800;letter-spacing:.1em;color:#6b7d6d}
.mh .mh-vly-score{display:flex;align-items:center;gap:9px;padding:5px 10px;background:#173c3d;color:#fff4d8;border:2px solid #d5a65a;min-width:210px;justify-content:center;box-shadow:inset 0 -3px 0 #091d20}.mh .mh-vly-team{display:flex;align-items:center;gap:7px}.mh .mh-vly-team small{font-size:9px;font-weight:900;letter-spacing:.06em;max-width:74px}.mh .mh-vly-team b{font:900 25px/1 Manrope,system-ui,sans-serif;color:#ffdc83;min-width:19px;text-align:center;font-variant-numeric:tabular-nums}.mh .mh-vly-score>i{font-style:normal;font-weight:900;color:#d5a65a}
.mh .mh-vly-status{display:flex;justify-content:center;align-items:center;min-height:27px;padding:4px 10px;text-align:center;font-size:12px;font-weight:900;letter-spacing:.04em;color:#244b41;background:#d1e4c1;border:1px solid #7b9f79}
.mh .mh-vly-stage{width:100%;display:flex;align-items:center;justify-content:center;position:relative;min-height:0;background:#b7dbe0;border:3px solid #173c3d;overflow:hidden;box-shadow:inset 0 0 0 2px #fff9}
.mh .mh-vly-cv{display:block;width:100%;height:auto;max-height:54vh;aspect-ratio:960/620;object-fit:contain;background:#ddbd83;touch-action:none}
.mh .mh-vly-footer{display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap}.mh .mh-vly-help{font-size:11px;line-height:1.35;font-weight:800;color:#456257;flex:1;min-width:160px}
.mh .mh-vly-controls{display:flex;align-items:center;justify-content:space-between;gap:10px}.mh .mh-vly-pad{display:none;grid-template-columns:repeat(3,40px);grid-template-rows:repeat(2,40px);gap:4px;touch-action:none;user-select:none}.mh .mh-vly-pad button,.mh .mh-vly-hit,.mh .mh-vly-close,.mh .mh-vly-replay{border:2px solid #173c3d;background:#fff8e8;color:#173c3d;font:900 15px Manrope,system-ui,sans-serif;min-width:38px;min-height:38px;box-shadow:inset 0 -3px 0 #173c3d24;touch-action:none;user-select:none}.mh .mh-vly-pad button:active,.mh .mh-vly-hit:active,.mh .mh-vly-close:active,.mh .mh-vly-replay:active{transform:translateY(2px);filter:brightness(1.06)}
.mh .mh-vly-pad [data-vdir=u]{grid-column:2;grid-row:1}.mh .mh-vly-pad [data-vdir=l]{grid-column:1;grid-row:2}.mh .mh-vly-pad [data-vdir=d]{grid-column:2;grid-row:2}.mh .mh-vly-pad [data-vdir=r]{grid-column:3;grid-row:2}
.mh .mh-vly-hit{min-width:116px;min-height:48px;padding:0 18px;background:linear-gradient(#ffdc83,#efa93e);color:#493116;border:3px solid #7b5426;font-size:14px;letter-spacing:.06em;box-shadow:inset 0 2px 0 #fff8,inset 0 -4px 0 #b9792b}
.mh .mh-vly-close,.mh .mh-vly-replay{padding:0 13px;min-height:38px;font-size:12px}.mh .mh-vly-replay{background:#1f7565;color:#fff8e8;border-color:#14493f}.mh .mh-vly-replay[hidden]{display:none!important}
@media(pointer:coarse){.mh .mh-vly-pad{display:grid}.mh .mh-vly-controls{gap:8px}.mh .mh-vly-help{font-size:10px}}
@media(max-width:600px){.mh .mh-vly{padding:5px}.mh .mh-vly-shell{gap:6px;padding:7px;border-width:3px}.mh .mh-vly-cv{max-height:43vh}.mh .mh-vly-score{min-width:166px;padding:4px 7px;gap:6px}.mh .mh-vly-team small{font-size:8px;max-width:57px}.mh .mh-vly-team b{font-size:21px}.mh .mh-vly-pad{grid-template-columns:repeat(3,40px);grid-template-rows:repeat(2,40px)}.mh .mh-vly-pad button{min-width:40px;min-height:40px}.mh .mh-vly-hit{min-width:94px;min-height:44px;padding:0 10px}.mh .mh-vly-close,.mh .mh-vly-replay{min-height:34px;padding:0 9px}}
@media(prefers-reduced-motion:reduce){.mh .mh-vly *{scroll-behavior:auto!important;animation:none!important;transition:none!important}}`;
export default async function mount(ctx) {
  // Harita oluşturulurken sahil dosyası oluşturulur; durumu ilk dünya kurulumundan önce tanımla.
  let voleybolSaha = null, voleybolAktif = false, voleybolKapatFn = null;
  const kok = ctx.root.querySelector("#mh"), st = document.createElement("style"); st.textContent = CSS + CSS2 + VOLEY_CSS; document.head.append(st);
  const fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;600;700&display=swap"; document.head.append(fl);
  const kimlik = (ctx.me && (ctx.me.uid || ctx.me.id)) || (() => { try { let v = localStorage.getItem("mh_anon"); if (!v) { v = "g" + Math.random().toString(36).slice(2, 10); localStorage.setItem("mh_anon", v); } return v; } catch (_) { return "g" + Math.random().toString(36).slice(2, 10); } })(), KEY = "mh_k_" + kimlik; let k = {}; try { k = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  const kaydet = () => { try { if (msGirdi && p && p.x) k.pos = [Math.round(p.x), Math.round(p.y)]; } catch (_) {} k.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(k)); } catch (_) {} msBulutKaydet(); };
var msMod = "auto", msYuk = false, msBag = false, msHata = 0, msFb = null, msGirdi = false, msBT = 0, msHaz = null, msKat = false, msOd = 0, msIv = 0, msUnsub = [], svAktif = false;
const msOda = String((ctx.me && ctx.me.okulId) || "genel").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || "genel";
console.log("MH oda:", msOda);
function msBulutKaydet(fl) { try { if (!msFb || !msYuk) return; const yaz = () => { msBT = 0; try { const rf = msFb.ref(msFb.db, "mahalleKayit/" + kimlik), dd = JSON.stringify(k); msFb.set(rf, { d: dd, t: msFb.serverTimestamp(), a: adim, p: k.para | 0, j: k.job || "", e: Object.keys(k.evlerim || {}).length }).catch(() => { msFb.set(rf, { d: dd, t: msFb.serverTimestamp() }).catch(() => {}); }); } catch (_) {} }; if (fl) { clearTimeout(msBT); yaz(); } else if (!msBT) msBT = setTimeout(yaz, 3000); } catch (_) {} }
  const adim = (ctx.me && (ctx.me.takmaAd || ctx.me.ad) || "Komşu").slice(0, 14);
  const dokunmatik = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0 || "ontouchstart" in window || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent); if (dokunmatik) kok.classList.add("tch");
  kok.innerHTML = `<canvas class="mh-cv"></canvas><div class="mh-ust" id="mh-u" hidden><button class="mh-c" id="mh-mn" aria-label="Menü">II</button><button class="mh-c" id="mh-hp" aria-label="Harita">M</button><span class="mh-c" id="mh-g"></span><span class="mh-bos"></span><span class="mh-c" id="mh-s"></span></div>
  <div class="mh-pad" id="mh-pad"><b data-x="-1" data-y="-1">◤</b><b data-x="0" data-y="-1">▲</b><b data-x="1" data-y="-1">◥</b><b data-x="-1" data-y="0">◀</b><b class="c"></b><b data-x="1" data-y="0">▶</b><b data-x="-1" data-y="1">◣</b><b data-x="0" data-y="1">▼</b><b data-x="1" data-y="1">◢</b></div><button class="mh-e" id="mh-e"></button>
  <div class="mh-ekr n1" id="mh-yk"><div class="mh-logo">S</div><h1>Salvea Mahallesi</h1><div class="mh-bar"><i id="mh-pr"></i></div><p id="mh-ip">Mahalle hazırlanıyor…</p></div>`;
  const cv = kok.querySelector(".mh-cv"), c = cv.getContext("2d"), $ = id => kok.querySelector("#" + id);
  // ---------- Ekran düzeni: yatay mod ----------
  let dondur = false, W = 0, H = 0, zd = 3, isik; const kd = {};
  const duzen = () => { const iw = innerWidth, ih = innerHeight, vv = window.visualViewport; dondur = dokunmatik && ih > iw; const tv = !dondur && !!vv && matchMedia("(pointer:coarse)").matches && !matchMedia("(pointer:fine)").matches; const kb = tv && !!document.activeElement && document.activeElement.tagName === "INPUT"; kok.classList.toggle("kb", kb); const w = tv ? Math.round(vv.width) : iw, h = tv ? Math.round(vv.height) : ih; const s = kok.style; s.left = (tv ? Math.round(vv.offsetLeft) : 0) + "px"; s.top = (tv ? Math.round(vv.offsetTop) : 0) + "px"; s.right = s.bottom = "auto"; if (dondur) { s.width = h + "px"; s.height = w + "px"; s.transformOrigin = "0 0"; s.transform = `translate(${w}px,0) rotate(90deg)`; } else { s.width = w + "px"; s.height = h + "px"; s.transform = "none"; }
    const a = kok.clientWidth, b = kok.clientHeight, dpr = window.devicePixelRatio || 1; if (!kok.classList.contains("kb")) zd = Math.max(dpr >= 2 ? 2 : 1, Math.round(Math.min(a, b) * dpr / 340)); const wd = Math.ceil(a * dpr), hd = Math.ceil(b * dpr); if (wd !== cv.width || hd !== cv.height) { cv.width = wd; cv.height = hd; } W = wd / zd; H = hd / zd; isik = mk(Math.ceil(W) + 1, Math.ceil(H) + 1); c.imageSmoothingEnabled = false; };
  duzen(); addEventListener("resize", duzen); addEventListener("orientationchange", duzen); if (window.visualViewport) { visualViewport.addEventListener("resize", duzen); visualViewport.addEventListener("scroll", duzen); } const msFi = () => setTimeout(duzen, 60), msFo = () => setTimeout(() => { duzen(); scrollTo(0, 0); }, 150); addEventListener("focusin", msFi); addEventListener("focusout", msFo);
  // ---------- Dünya ----------
  const zemin = Array.from({ length: MH }, () => new Uint8Array(MW)), engel = Array.from({ length: MH }, () => new Uint8Array(MW)), at = (x, y, v) => { if (x >= 0 && y >= 0 && x < MW && y < MH) zemin[y][x] = v; };
  const evler = [{ x: 17, y: 12, n: "Kırmızı Ev", duvar: "#ead5a6", k: "#d2b985", cati: "#b8473e", catiK: "#963a34", tente: "#d9534f" }, { x: 31, y: 12, n: "Mavi Ev", duvar: "#dce6ee", k: "#bccbd8", cati: "#3f6fb5", catiK: "#335b97", tente: "#4a7fd6" }, { x: 17, y: 25, n: "Yeşil Ev", duvar: "#ece3b8", k: "#d3c78f", cati: "#3f8f56", catiK: "#337645", tente: "#4fa35c" }, { x: 31, y: 25, n: "Mor Ev", duvar: "#efe6f5", k: "#d5c8e0", cati: "#6c3df4", catiK: "#5a2fe0", tente: "#6c3df4" }];
  evler.forEach(e => { e.x += OX; e.y += OY; });
  evler.push({ x: 20, y: 31, n: "Hasır Çatılı Kulübe", tip: 1, duvar: "#e9d9b0", k: "#cdb98a", cati: "#c9a85a", catiK: "#a98a3e", tente: "#e0a33d", yol: 37 },
    { x: 11, y: 31, n: "Fırın", tip: 2, duvar: "#f1dfc6", k: "#d8c19d", cati: "#8a4f3a", catiK: "#6e3d2c", tente: "#e8a33d", yol: 37 },
    { x: 80, y: 31, n: "Ahır", tip: 3, nodum: 1, duvar: "#a8473e", k: "#8f3a33", cati: "#5b4a42", catiK: "#463832", tente: "#f4f0e4", yol: 37 },
    { x: 80, y: 44, n: "Taş Ev", tip: 4, duvar: "#b9bcc2", k: "#9ca0a8", cati: "#4a5568", catiK: "#3a4452", tente: "#c4573f", yol: 50 },
    { x: 52, y: 16, n: "Cami", tip: 5, sh: 130, nodum: 1, duvar: "#efe9dc", k: "#d6cdb8", cati: "#4f7f9a", catiK: "#3d6a84", tente: "#2f8f6b", yol: 19 },
    { x: 62, y: 16, n: "Köy Okulu", tip: 6, sh: 130, nodum: 1, duvar: "#c4694f", k: "#a8523c", cati: "#5b4a42", catiK: "#463832", tente: "#f4f0e4", yol: 28 },
    { x: 41, y: 17, n: "Kahvehane", tip: 7, duvar: "#e6d2a8", k: "#c9b283", cati: "#9a5a3a", catiK: "#7e4528", tente: "#3f6fb5", yol: 20 });
  for (let x = 3; x < MW; x++) { at(x, 19 + OY, 1); at(x, 20 + OY, 1); } for (let y = 3; y < VH - 3; y++) { at(24 + OX, y, 1); at(25 + OX, y, 1); } for (let x = 17 + OX; x <= 35 + OX; x++) at(x, 31 + OY, 1);
  for (let x = 8; x <= VW - 9; x++) { at(x, 8, 1); at(x, VH - 9, 1); } for (let y = 8; y <= VH - 9; y++) { at(8, y, 1); at(VW - 9, y, 1); }
  for (let x = 56; x <= 86; x++) at(x, 50, 1);
  for (const e of evler) { const dx = e.x + 2, yo = e.yol || (e.y < 19 + OY ? 18 + OY : 31 + OY); for (let y = e.y + 3; y <= yo; y++) at(dx, y, 1); e.dx = dx; }
  for (let y = 15 + OY; y <= 24 + OY; y++) for (let x = 19 + OX; x <= 30 + OX; x++) if (Math.hypot(x - 24.5 - OX, y - 19.5 - OY) < 4.7) at(x, y, 3);
  const bah = [[38 + OX, 23 + OY, 43 + OX, 27 + OY], [11, 40, 19, 45], [11, 49, 19, 54], [VW - 24, 12, VW - 14, 18]];
  for (const [ba, bb, bc, bd] of bah) for (let y = bb; y <= bd; y++) for (let x = ba; x <= bc; x++) at(x, y, 4);
  for (let y = 29; y <= 37; y++) for (let x = 60; x <= 79; x++) at(x, y, 3);
  const ozel = [];
  for (let y = 20; y <= 23; y++) for (let x = 50; x <= 58; x++) at(x, y, 3);
  for (let y = 21; y <= 23; y++) for (let x = 40; x <= 47; x++) at(x, y, 3);
  for (let x = 26; x <= 40; x++) at(x, 50, 1);
  for (let y = 33; y <= 37; y++) { at(33, y, 1); at(34, y, 1); }
  for (let y = 54; y <= 63; y++) for (let x = 56; x <= 70; x++) at(x, y, 6);
  for (let y = 51; y <= 57; y++) for (let x = 24; x <= 32; x++) { engel[y][x] = 1; ozel.push([x, y]); }
  for (let y = 21; y <= 28; y++) for (let x = 67; x <= 75; x++) { const ring = x === 67 || x === 75 || y === 21 || y === 28; if (ring && !(y === 28 && (x === 70 || x === 71))) engel[y][x] = 1; else if (!ring) { engel[y][x] = 1; ozel.push([x, y]); } }
  const TEZ = [[63, 31], [66, 31], [73, 31], [76, 31], [64, 35], [67, 35], [72, 35], [75, 35]];
  TEZ.forEach(([x, y]) => { engel[y][x] = engel[y][x + 1] = 1; });
  engel[33][69] = engel[33][70] = engel[34][69] = engel[34][70] = 1;
  for (let y = 19; y <= 26; y++) for (let x = 78; x <= 85; x++) { const ring = x === 78 || x === 85 || y === 19 || y === 26; if (ring && !(y === 26 && (x === 81 || x === 82))) engel[y][x] = 1; else if (!ring) { engel[y][x] = 1; ozel.push([x, y]); } }
  for (let y = 45; y <= 46; y++) for (let x = 73; x <= 75; x++) engel[y][x] = 1;
  for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) if (Math.hypot((x - 9 - OX) / 5.2, (y - 9 - OY) / 3.7) < 1 || Math.hypot((x - (VW - 18)) / 6.5, (y - (VH - 16)) / 4.5) < 1) { zemin[y][x] = 2; engel[y][x] = 1; }
  for (let y = 27; y <= 32; y++) for (const x of [33, 34]) { zemin[y][x] = 5; engel[y][x] = 0; } for (const x of [32, 35]) { zemin[27][x] = 5; engel[27][x] = 0; }
  for (const e of evler) for (let j = 1; j < 3; j++) for (let i = 0; i < 5; i++) engel[e.y + j][e.x + i] = 1;
  engel[18 + OY][24 + OX] = engel[18 + OY][25 + OX] = 1; const kiv = [];
  // ---------- YENİ DİYAR: kuzeydoğu karanlık yol şeridi + büyük bölge (y>=80) ----------
  const B0 = 80, bz = (bx, by, v) => at(bx, B0 + by, v), bg = (bx, by) => zemin[B0 + by][bx], BH = MH - B0;
  const SEAF = (bx, by) => bx > 108 + 3 * Math.sin(by * .11) + 2 * Math.sin(by * .37) || by > 100 + 2 * Math.sin(bx * .13) + 1.5 * Math.sin(bx * .4);
  const DAG = bx => 6 + 3 * Math.sin(bx * .21) + 2 * Math.sin(bx * .5 + 1), NEHIR = by => 14 + 3 * Math.sin(by * .07) + Math.sin(by * .19);
  const seaM = Array.from({ length: BH }, (_, by) => Uint8Array.from({ length: MW }, (_, bx) => SEAF(bx, by) ? 1 : 0));
  for (let bx = 0; bx < MW; bx++) for (let by = 0; by < BH; by++) { if (by < DAG(bx)) { bz(bx, by, 8); engel[B0 + by][bx] = 1; } else if (seaM[by][bx]) { bz(bx, by, 9); engel[B0 + by][bx] = 1; } }
  for (let bx = 90; bx < MW; bx++) for (let by = 0; by < BH; by++) { if (seaM[by][bx] || bg(bx, by) !== 0) continue; let n = 0; for (let j = -4; j <= 4 && !n; j++) for (let i = -4; i <= 4; i++) { const a = bx + i, b = by + j; if (a >= 0 && b >= 0 && a < MW && b < BH && seaM[b][a] && i * i + j * j <= 18) { n = 1; break; } } if (n) bz(bx, by, 10); }
  for (let bx = 0; bx < 90; bx++) for (let by = 88; by < BH; by++) { if (seaM[by][bx] || bg(bx, by) !== 0) continue; let n = 0; for (let j = -4; j <= 4 && !n; j++) for (let i = -4; i <= 4; i++) { const a = bx + i, b = by + j; if (a >= 0 && b >= 0 && a < MW && b < BH && seaM[b][a] && i * i + j * j <= 18) { n = 1; break; } } if (n) bz(bx, by, 10); }
  for (let by = 9; by < BH; by++) { const c = Math.round(NEHIR(by)); for (let bx = c - 1; bx <= c + 1; bx++) if (bg(bx, by) === 0 || bg(bx, by) === 10) { bz(bx, by, 2); engel[B0 + by][bx] = 1; } }
  const yol = (bx, by) => { if (bx < 0 || bx >= MW || by < 0 || by >= BH) return; const z = bg(bx, by); if (z === 2) { bz(bx, by, 5); engel[B0 + by][bx] = 0; } else if (z === 0 || z === 10 || z === 6) bz(bx, by, 1); };
  for (let bx = 0; bx <= 104; bx++) { yol(bx, 52); yol(bx, 53); }
  for (let by = 11; by <= 93; by++) { yol(63, by); yol(64, by); }
  for (const sy of [27, 41, 64, 76, 88]) for (let bx = 22; bx <= 104; bx++) { yol(bx, sy); yol(bx, sy + 1); }
  const tahta = (bx, by) => { bz(bx, by, 5); engel[B0 + by][bx] = 0; };
  for (let bx = 105; bx <= 118; bx++) { tahta(bx, 52); tahta(bx, 53); }
  for (let bx = 56; bx <= 76; bx++) { tahta(bx, 94); tahta(bx, 95); }
  for (const x0 of [58, 66, 74]) for (let by = 96; by <= 105; by++) { tahta(x0, by); tahta(x0 + 1, by); }
  for (let by = 44; by <= 62; by++) for (let bx = 54; bx <= 74; bx++) if (Math.hypot(bx - 64, by - 53) < 9.2) { bz(bx, by, 3); engel[B0 + by][bx] = 0; }
  const MEY = (cx, cy, rx, ry) => { for (let by = Math.floor(cy - ry); by <= cy + ry; by++) for (let bx = Math.floor(cx - rx); bx <= cx + rx; bx++) if (Math.hypot((bx - cx) / rx, (by - cy) / ry) < 1 && bg(bx, by) === 0) bz(bx, by, 6); };
  MEY(36, 47, 12, 3); MEY(96, 46, 6, 2.6); MEY(30, 90, 9, 3); MEY(8, 70, 4, 6);
  for (const r of [[76, 44, 86, 46], [76, 48, 86, 50], [26, 82, 36, 84], [26, 85, 36, 87]]) { const q = [r[0], B0 + r[1], r[2], B0 + r[3]]; bah.push(q); for (let y = q[1]; y <= q[3]; y++) for (let x = q[0]; x <= q[2]; x++) if (zemin[y][x] === 0 || zemin[y][x] === 6) at(x, y, 4); }
  const ARSA = []; for (const py of [18, 31, 68]) for (const x0 of [24, 34, 44, 54, 66, 76, 86]) ARSA.push({ x0, py }); for (const x0 of [24, 34, 44, 76, 86]) ARSA.push({ x0, py: 56 }); for (const x0 of [24, 34, 44]) ARSA.push({ x0, py: 44 }); for (const x0 of [44, 54, 66, 76, 86]) ARSA.push({ x0, py: 80 });
  ARSA.forEach((a, i) => { a.i = i; a.sok = { 18: 27, 31: 41, 44: 52, 56: 64, 68: 76, 80: 88 }[a.py]; for (let y = a.py; y < a.py + 8; y++) for (let x = a.x0; x < a.x0 + 9; x++) if (bg(x, y) === 0 || bg(x, y) === 6) { bz(x, y, 0); engel[B0 + y][x] = 1; ozel.push([x, B0 + y]); } for (let y = a.py + 4; y < a.sok; y++) bz(a.x0 + 4, y, 1); });
  const CRS = [38, 41, 44, 47, 50, 53, 56, 59, 67, 70, 73, 76, 79, 82, 85, 88, 91, 94, 97, 100], CRY = 91, CRP = 61, CRUC = 100, CRMAX = 6;
  for (let by = 88; by <= 94; by++) for (let bx = 38; bx <= 103; bx++) { const z = bg(bx, by); if (z === 0 || z === 6 || z === 10) bz(bx, by, 3); }
  for (const sx of CRS) engel[B0 + CRY][sx] = engel[B0 + CRY][sx + 1] = 1; engel[B0 + CRY][CRP] = engel[B0 + CRY][CRP + 1] = 1;
  // Pazar kasaları ve fıçıları (çarşı + köy pazarı)
  const PZSUS = () => { [42, 52, 65, 74, 84, 96].forEach((x, i) => prop(["kasa", "varil", "balya"][i % 3], x, B0 + 89)); [["kasa", 61, 29], ["varil", 70, 29], ["balya", 78, 29], ["kasa", 62, 37], ["varil", 79, 36]].forEach(([t, x, y]) => prop(t, x, y)); };
  for (let y = 23; y <= 26; y++) for (let x = 13; x <= 27; x++) at(x, y, 3); for (let y = 27; y <= 37; y++) { at(17, y, 1); at(18, y, 1); } for (let y = 12; y <= 22; y++) for (let x = 12; x <= 28; x++) { engel[y][x] = 1; ozel.push([x, y]); }
  const nesne = [], dekor = [], tut = [], cit = []; const yaklas = (x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < MW && b < MH && (zemin[b][a] === 1 || zemin[b][a] === 3 || zemin[b][a] === 2 || zemin[b][a] === 4 || engel[b][a])) return true; } return kiv.some(([p, q]) => Math.hypot(p - x, q - y) < 2.6); };
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (zemin[y][x] !== 0 || engel[y][x]) continue; const bb = y >= B0, bx = x, by = y - B0, sv = x < VW && y < VH, ser = x >= VW && y < VH; let kenar, dens, cam = false, h = hash(x, y, 5), h2 = hash(x, y, 9);
    if (sv) { kenar = x < 3 || y < 3 || y > VH - 4; dens = x >= 18 && x <= 40 && y >= 46 && y <= 62 ? .3 : .085; } else if (ser) { const kor = y >= 36 && y <= 41; kenar = !kor; dens = kor ? .02 : .8; cam = h2 < .55; } else if (!bb) { kenar = true; dens = .8; cam = h2 < .55; } else { kenar = bx < 2; dens = by < 17 ? .3 : bx < 22 ? .4 : .035; cam = by < 17 || (bx < 22 && h2 < .6); if (kenar) { dens = .8; cam = true; } }
    if (!kenar && yaklas(x, y, 2)) { if (h2 < .1 && !yaklas(x, y, 0)) dekor.push({ x: x * T + 3 + h * 9, y: y * T + 4 + h2 * 80, c: (h * 7 | 0) % 4 }); continue; }
    if (h < dens) { nesne.push(cam ? { t: "cam", x: x * T + 8, y: y * T + 15 } : { t: "ag", v: kenar ? (h * 10 | 0) % 3 : h2 < .5 ? 0 : h2 < .8 ? 1 : 2, x: x * T + 8, y: y * T + 15 }); engel[y][x] = 1; }
    else if (h < .125) { nesne.push({ t: "calı", x: x * T + 8, y: y * T + 14 }); engel[y][x] = 1; } else if (h2 < .16) dekor.push({ x: x * T + 3 + h * 9, y: y * T + 5 + h2 * 30, c: (h2 * 40 | 0) % 4 }); else if (h2 < .42) tut.push({ x: x * T + 2 + h * 12, y: y * T + 6 + h2 * 20 }); }
  ozel.forEach(([x, y]) => { engel[y][x] = 0; });
  for (const e of evler) nesne.push({ t: "ev", e, x: e.x * T, y: (e.y + 3) * T });
  const U = x => (x + OX) * T, V = y => (y + OY) * T;
  nesne.push({ t: "fener", x: U(25), y: V(19) - 2 }); nesne.push({ t: "bank", x: U(22) + 8, y: V(17) + 12 }, { t: "bank", x: U(27) + 8, y: V(17) + 12 }, { t: "tabela", x: U(21) + 8, y: V(21) + 12 }, { t: "kuyu", x: U(12) + 8, y: V(26) + 14 }, { t: "korkuluk", x: U(40) + 16, y: V(25) + 10 }, { t: "varil", x: U(22) + 8, y: V(15) + 8 }, { t: "varil", x: U(36) + 8, y: V(15) + 8 });
  engel[21 + OY][21 + OX] = engel[26 + OY][12 + OX] = engel[25 + OY][40 + OX] = 1; engel[17 + OY][22 + OX] = engel[17 + OY][27 + OX] = 1;
  const hayvan = [], pazarci = [];
  const prop = (t, tx, ty, w2) => { nesne.push({ t, x: tx * T + (w2 ? 16 : 8), y: ty * T + 15 }); engel[ty][tx] = 1; if (w2) engel[ty][tx + 1] = 1; };
  TEZ.forEach(([x, y], i) => nesne.push({ t: "tz" + i, x: (x + 1) * T, y: (y + 1) * T - 1 }));
  nesne.push({ t: "cesme", x: 70 * T, y: 35 * T - 2 }, { t: "degirmen", x: 74 * T + 8, y: 47 * T - 2 }, { t: "cardak", x: 30 * T, y: 37 * T - 2 }); engel[36][29] = engel[36][30] = 1;
  [[44, 37], [53, 37], [60, 37], [36, 37], [44, 40], [53, 40], [60, 40], [34, 40], [47, 28], [47, 48], [47, 58], [62, 29], [77, 29], [68, 37], [26, 37], [84, 37]].forEach(([a, b]) => prop("lamba", a, b));
  prop("araba", 60, 36, 1); prop("araba", 80, 36, 1); prop("saman", 78, 34); prop("saman", 86, 32); prop("balya", 83, 36); prop("balya", 86, 36); prop("kovan", 71, 14); prop("kovan", 71, 16); prop("kovan", 83, 15); prop("kovan", 20, 42); prop("kovan", 20, 44);
  prop("odun", 16, 34); prop("posta", 42, 36); prop("kasa", 61, 31); prop("kasa", 61, 32); prop("kasa", 78, 30);
  for (let x = 78; x <= 85; x++) for (let y = 19; y <= 26; y++) if ((x === 78 || x === 85 || y === 19 || y === 26) && !(y === 26 && (x === 81 || x === 82))) cit.push({ x: x * T, y: y * T + 15, h: y === 19 || y === 26, k: x === 78 || x === 85 });
  // ---------- Yeni Diyar nesneleri ----------
  for (let bx = 4; bx < MW + 40; bx += 9) { const b2 = Math.min(bx, MW - 20), by = Math.round(DAG(b2)); nesne.push({ t: "dag", x: b2 * T, y: (B0 + by) * T + 4 }); }
  nesne.push({ t: "bcesme", x: 64 * T, y: (B0 + 55) * T }); for (let y = B0 + 52; y <= B0 + 54; y++) for (let x = 62; x <= 65; x++) engel[y][x] = 1;
  for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4; prop("bank", Math.round(64 + Math.cos(a) * 6.4), B0 + Math.round(53 + Math.sin(a) * 6.4)); prop("lamba", Math.round(64 + Math.cos(a) * 8), B0 + Math.round(53 + Math.sin(a) * 8)); }
  nesne.push({ t: "tabela", x: 67 * T + 8, y: (B0 + 49) * T + 14 }); engel[B0 + 49][67] = 1;
  nesne.push({ t: "tabela", x: 99 * T + 8, y: 37 * T + 14 }); engel[37][99] = 1; prop("lamba", 100, 37); prop("lamba", 108, 37); prop("lamba", 116, 37);
  for (let bx = 12; bx <= 100; bx += 11) if (bx < 52 || bx > 76) prop("lamba", bx, B0 + 54);
  const KOM = [["Yıldız Evi", "#e6c9c9", "#c9a5a5", "#8e4aa8", "#6e3a85", "#d96aa8", 0], ["Deniz Evi", "#d6e6f0", "#b4c9d8", "#2f7fb0", "#256691", "#4a7fd6", 0], ["Bahçe Evi", "#e4f0d6", "#c3d4aa", "#4a8f4a", "#38703a", "#e8a33d", 1], ["Taş Köşk", "#b9bcc2", "#9ca0a8", "#4a5568", "#3a4452", "#c4573f", 4]];
  [2, 9, 16, 21].forEach((ai, j) => { const a = ARSA[ai], q = KOM[j], e = { x: a.x0 + 2, y: B0 + a.py + 1, n: q[0], duvar: q[1], k: q[2], cati: q[3], catiK: q[4], tente: q[5], yol: B0 + a.sok, arsa: ai }; if (q[6]) e.tip = q[6]; e.dx = e.x + 2; evler.push(e); a.ev = e; nesne.push({ t: "ev", e, x: e.x * T, y: (e.y + 3) * T }); for (let jj = 1; jj < 3; jj++) for (let i = 0; i < 5; i++) engel[e.y + jj][e.x + i] = 1; });
  ARSA.forEach(a => { for (const [cx, cy] of [[0, 0], [8, 0], [0, 7], [8, 7]]) nesne.push({ t: "kazik", x: (a.x0 + cx) * T + 8, y: (B0 + a.py + cy) * T + 15 }); a.sx = (a.x0 + 2) * T + 8; a.sy = (B0 + a.py + 5) * T + 15; nesne.push({ t: a.ev ? "arsaD" : "arsa", x: a.sx, y: a.sy, a }); engel[B0 + a.py + 5][a.x0 + 2] = 1; });
  { const kb = { t: "ev", e: { x: 6, y: B0 + 46, n: "Orman Kulübesi", tip: 1, duvar: "#c9a97a", k: "#a98a5a", cati: "#6e8a4a", catiK: "#58703a", tente: "#8a5a35", yol: B0 + 51 } }; kb.e.dx = 8; evler.push(kb.e); kb.x = 6 * T; kb.y = (B0 + 49) * T;
    for (let i = nesne.length - 1; i >= 0; i--) { const n = nesne[i]; if ((n.t === "ag" || n.t === "cam") && n.x > 3 * T && n.x < 13 * T && n.y > (B0 + 42) * T && n.y < (B0 + 51) * T) { engel[(n.y / T) | 0][(n.x / T) | 0] = 0; nesne.splice(i, 1); } }
    nesne.push(kb); for (let y = B0 + 49; y <= B0 + 51; y++) at(8, y, 1); for (let jj = 1; jj < 3; jj++) for (let i = 0; i < 5; i++) engel[B0 + 46 + jj][6 + i] = 1; }
  prop("kasa", 58, B0 + 93); prop("varil", 60, B0 + 93); prop("varil", 69, B0 + 93); prop("kasa", 72, B0 + 93); prop("odun", 77, B0 + 93);
  [[62, 102], [70, 103], [79, 103]].forEach(([a, b]) => nesne.push({ t: "tekne", x: a * T + 8, y: (B0 + b) * T + 10 })); [[52, 104], [84, 105], [96, 107], [112, 62], [114, 40]].forEach(([a, b]) => nesne.push({ t: "yelken", x: a * T + 8, y: (B0 + b) * T + 10 }));
  nesne.push({ t: "denfener", x: 103 * T + 8, y: (B0 + 30) * T + 14 }); engel[B0 + 30][103] = engel[B0 + 29][103] = 1;
  for (let y = B0; y < MH; y++) for (let x = 0; x < MW; x++) { if (engel[y][x]) continue; const z = zemin[y][x], hh = hash(x, y, 77); if (z === 10) { if (hh < .05) { nesne.push({ t: "palm", x: x * T + 8, y: y * T + 15 }); engel[y][x] = 1; } else if (hh < .06 && !engel[y][x + 1] && zemin[y][x + 1] === 10) { prop("semsiye", x, y); nesne.push({ t: "sezlong", x: x * T + 8, y: y * T + 30 }); } } else if (z === 0 && hh < .006 && x > 2) { nesne.push({ t: "kaya", x: x * T + 8, y: y * T + 15 }); engel[y][x] = 1; } }
  // ---------- Sahil yaşamı ----------
  const kum = by => { if (B0 + by >= MH) return -1; for (let x = 90; x < MW; x++) if (zemin[B0 + by][x] === 10) return x; return -1; };
  const bosA = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const yy = B0 + y + j, xx = x + i; if (xx < 0 || xx >= MW || yy >= MH || engel[yy][xx] || ![0, 10, 6].includes(zemin[yy][xx])) return false; } return true; };
  const bul = (by0, w, h) => { for (let by = by0; by < by0 + 30; by++) { const k0 = kum(by); if (k0 < 0) continue; for (let x = k0 - 2; x <= k0 + 3; x++) if (bosA(x, by, w, h)) return [x, by]; } return null; };
  { let q;
    if (q = bul(66, 5, 4)) { const [bx, by] = q; nesne.push({ t: "bar", x: (bx + 2) * T + 8, y: (B0 + by + 2) * T }); for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) engel[B0 + by + j][bx + i] = 1; prop("bank", bx + 1, B0 + by + 3); prop("bank", bx + 3, B0 + by + 3);
      pazarci.push({ n: "Büfeci Cemil", x: (bx + 2) * T + 8, y: (B0 + by + 1) * T + 4, o: { sac: "#2b1d14", stil: 5, gom: "#f4f0e4", kiy: 1, ten: "#d9a77a", sap: 1, pant: "#2b3a54", cins: 1, sak: 1 }, s: ["Sahil Büfesi'ne hoş geldin! İçecekler buz gibi, deniz manzarası bedava.", "Şezlonga uzanıp güneşlen, hamakta sallan, kaptanın gelişini bekle."] }); }
    for (const b0 of [56, 84]) if (q = bul(b0, 4, 1)) { nesne.push({ t: "hamak", x: (q[0] + 2) * T, y: (B0 + q[1]) * T + 15 }); engel[B0 + q[1]][q[0]] = engel[B0 + q[1]][q[0] + 3] = 1; }
    if (q = bul(92, 4, 2)) { const vx = (q[0] + 2) * T, vy = (B0 + q[1]) * T + 15; voleybolSaha = { x: vx, y: vy, left: vx - 70, right: vx + 70, top: vy - 86, bottom: vy + 86 }; nesne.push({ t: "fileV", x: vx, y: vy, voleybol: 1 }); engel[B0 + q[1]][q[0]] = engel[B0 + q[1]][q[0] + 3] = 1; }
    for (const [b0, t] of [[38, "sorf"], [47, "kale"], [78, "kale"], [104, "sorf"]]) if (q = bul(b0, 1, 1)) { nesne.push({ t, x: q[0] * T + 8, y: (B0 + q[1]) * T + 14 }); engel[B0 + q[1]][q[0]] = 1; } }
  const SEZ = nesne.filter(n => n.t === "sezlong" || n.t === "hamak"); SEZ.forEach(n => { n.occ = 0; });
  const gozler = Array.from({ length: 16 }, (_, i) => ({ x: (106 + hash(i, 3, 1) * 17) * T, y: (hash(i, 5, 2) < .5 ? 28 + hash(i, 7, 3) * 6 : 43 + hash(i, 9, 4) * 6) * T, ph: i * 1.7 }));
  // ---------- Konukevi (ortak konaklama) ----------
  nesne.push({ t: "yurt", x: 20 * T, y: 22 * T }); for (let y = 19; y <= 21; y++) for (let x = 15; x <= 25; x++) engel[y][x] = 1;
  nesne.push({ t: "ates", x: 20 * T + 8, y: 25 * T + 10 }); engel[25][20] = 1; prop("bank", 18, 25); prop("bank", 22, 25); prop("bank", 16, 23); prop("bank", 24, 23);
  prop("lamba", 13, 23); prop("lamba", 27, 23); prop("lamba", 17, 22); prop("lamba", 23, 22); prop("odun", 14, 22); prop("kasa", 26, 22); prop("varil", 13, 21); prop("varil", 27, 21);
  nesne.push({ t: "tabela", x: 14 * T + 8, y: 26 * T + 14 }); engel[26][14] = 1;
  const yeniO = (sac, stil, gom, kiy, sap, ten, pant, cins, sak) => ({ sac, stil, gom, kiy, ten, sap, pant, cins, sak });
  // ---------- Yeni yerler: Piknik Çayırı (güney) ve Seyir Tepesi (kuzey) ----------
  { const bs = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH && !engel[y][x] && zemin[y][x] !== 2 && zemin[y][x] !== 9;
    const pr = (t, x, y, w2) => { if (bs(x, y) && (!w2 || bs(x + 1, y))) prop(t, x, y, w2); }, kt = (t, x, y, dy) => { if (bs(x, y)) { nesne.push({ t, x: x * T + 8, y: y * T + dy }); engel[y][x] = 1; } };
    for (let y = 68; y <= 75; y++) for (let x = 12; x <= 48; x++) if (bs(x, y)) at(x, y, hash(x, y, 7) < .2 ? 6 : 0);
    for (let y = 68; y <= 74; y++) at(30, y, 1); for (let y = 70; y <= 72; y++) for (let x = 27; x <= 33; x++) if (bs(x, y)) at(x, y, 3);
    pr("masa", 20, 71, 1); pr("semsiye", 22, 71); pr("masa", 37, 72, 1); pr("semsiye", 36, 72); pr("bank", 25, 69); pr("bank", 35, 69); pr("bank", 24, 73); pr("lamba", 27, 70); pr("lamba", 33, 70); pr("kovan", 14, 70); pr("kovan", 16, 72); kt("cinar", 13, 74, 15); kt("cinar", 45, 73, 15); kt("tabela", 29, 68, 14);
    for (let y = 1; y <= 6; y++) for (let x = 38; x <= 58; x++) if (bs(x, y) && Math.hypot((x - 48) / 9.5, (y - 3.5) / 3.3) < 1) at(x, y, 3);
    for (let y = 4; y <= 7; y++) at(48, y, 1);
    kt("fener", 43, 2, 14); kt("fener", 53, 2, 14); pr("bank", 45, 5); pr("bank", 51, 5); kt("kaya", 40, 4, 15); kt("kaya", 41, 2, 15); kt("kaya", 57, 3, 15); kt("tabela", 47, 7, 14);
    pazarci.push({ n: "Gözlemeci Zeynep", x: 30 * T + 8, y: 71 * T + 4, o: yeniO("#4a3226", 2, "#e8a33d", 2, 3, "#f1c9a0", "#5a4636", 0, 0), s: ["Hoş geldin! Piknik Çayırı'nda herkes ağırlanır. Gözlemem sıcak, çayım demli.", "Taze çiçekler, arı kovanları, gölgelik çınarlar… Ye, iç, dinlen. Afiyet olsun!"] });
    pazarci.push({ n: "Gözcü Ömer", x: 48 * T + 4, y: 3 * T + 8, o: yeniO("#9aa0a8", 5, "#4a7f5a", 1, 1, "#e0b48a", "#3a3a44", 1, 1), s: ["Burası Seyir Tepesi. Buradan bütün mahalle görünür, hele gün doğarken…", "Balıkçılar göle, oduncular ormana, çiftçiler bahçelere gider. Herkesin bir işi var burada.", "Karnın acıkırsa güneyde Piknik Çayırı'nda Zeynep'in gözlemesi, sahilde Cemil'in büfesi var."] }); }
  pazarci.push({ n: "Konukevi Müdürü Hacer", x: 23 * T, y: 24 * T + 8, o: yeniO("#d9d2e8", 2, "#b8473e", 2, 3, "#f1c9a0", "#5a4636", 0, 0), s: ["Konukevine hoş geldin! Yeni gelen herkes ilk burada buluşur, çorba ocakta, yataklar hazır.", "Kapıdan girip dinlenebilirsin. Sabah olunca herkes kendi yoluna gider, ama akşam yine burada toplanırız.", "Doğudaki karanlık yoldan Yeni Diyar'a geçilir. Orada kendi evini bile kurabilirsin."] },
    { n: "Gezgin Ayşe", x: 45 * T, y: 41 * T, o: yeniO("#5a3a22", 3, "#d96aa8", 2, 1, "#f1c9a0", "#44558f", 0, 0), s: ["Köyü baştan sona yürüyorum, her köşede yeni bir şey çıkıyor.", "Konukevinde yeni gelenlerle sohbet etmek çok keyifli."] },
    { n: "Postacı Kemal", x: 30 * T, y: 40 * T, o: yeniO("#2b1d14", 0, "#3f6fb5", 5, 0, "#d9a77a", "#2b3a54", 1, 0), s: ["Mektup var mektup! Ama kimseyi evde bulamıyorum.", "Posta kutusu pazarın yanında, ona bırakabilirsin."] },
    { n: "Çiftçi Mert", x: 70 * T, y: 41 * T, o: yeniO("#a8692e", 4, "#6e8a4a", 3, 2, "#d9a77a", "#5a4636", 1, 0), s: ["Hasat zamanı yaklaşıyor, ahırdaki inekler de huzursuz.", "Yel değirmeni yine güzel dönüyor bugün."] },
    { n: "Yaşlı Hanife", x: 20 * T, y: 37 * T, o: yeniO("#e4e4ee", 2, "#7d4aa8", 4, 3, "#f1c9a0", "#4a4036", 0, 0), s: ["Eskiden bu yol çok kalabalıktı. Şimdi yeniden dolmaya başladı, ne güzel.", "Çocuklar okuldan çıkınca meydan şenlenir."] },
    { n: "Gezgin Lale", x: 60 * T, y: (B0 + 47) * T, o: yeniO("#c9453f", 3, "#2f8f6b", 2, 0, "#f8d9b8", "#44558f", 0, 0), s: ["Çeşmenin başı en sevdiğim yer. Suyun sesi içimi rahatlatıyor.", "Bir arsa seçip ev kurmayı düşünüyorum, sen hangisini seçersin?"] },
    { n: "Mimar Ferit", x: 50 * T, y: (B0 + 60) * T, o: yeniO("#2b1d14", 7, "#4a5568", 4, 0, "#d9a77a", "#2b3a54", 1, 2), s: ["Her arsa dokuz çarpı sekiz karelik. Küçük bir ev, bahçe ve komşuluk için bire bir.", "Kırmızı çatılı olanlar en çok tutulanlar. Taş ev de kalıcıdır, rüzgâr almaz."] },
    { n: "Sahil Gezgini Elif", x: 97 * T, y: (B0 + 62) * T, o: yeniO("#a8692e", 3, "#4a7fd6", 1, 2, "#f1c9a0", "#d9d2c0", 0, 0), s: ["Kumsalda yürümek gibisi yok. Ayaklarının altındaki kumu hisset!", "Akşam olunca deniz feneri yanıyor, görmeye değer."] });
  { const GEZ = { "Çeşme Bekçisi Yadigâr": 4, "Kaptan Sadık": 4, "Balıkçı Poyraz": 2.5, "Ormancı Çınar": 6, "Balıkçı Nedim": 3, "Çiçekçi Aylin": 2.5, "Arıcı Hasan": 2.5, "Meyveci Rıza": 1.5, "Fırıncı Selim": 1.5, "Konukevi Müdürü Hacer": 2.5, "Gezgin Ayşe": 14, "Postacı Kemal": 16, "Çiftçi Mert": 12, "Yaşlı Hanife": 7, "Gezgin Lale": 10, "Mimar Ferit": 12, "Sahil Gezgini Elif": 10 }; for (const v of pazarci) { v.hx = v.x; v.hy = v.y; if (GEZ[v.n]) v.g = GEZ[v.n]; } }
  const BANK = nesne.filter(n => n.t === "bank"); BANK.forEach(n => { n.occ = [0, 0]; });
  const kutu = (k2, n, bx) => { for (let i = 0; i < n; i++) hayvan.push({ k: k2, x: (bx[0] + Math.random() * (bx[2] - bx[0])), y: (bx[1] + Math.random() * (bx[3] - bx[1])), vx: 0, vy: 0, t: Math.random() * 2, yon: Math.random() < .5 ? 1 : 2, box: bx, f: 0 }); };
  kutu("inek", 3, [79 * T + 14, 20 * T + 14, 85 * T - 14, 25 * T + 12]); kutu("koyun", 3, [79 * T + 10, 20 * T + 12, 85 * T - 10, 25 * T + 12]); kutu("tavuk", 5, [78 * T + 4, 35 * T + 6, 86 * T + 12, 37 * T + 12]); kutu("tavuk", 3, [41 * T, 51 * T, 59 * T, 53 * T]);
  const PZ = [{ n: "Pazarcı Hatice", o: { sac: "#5a3a22", stil: 2, gom: "#e0584f", kiy: 2, onluk: 1, ten: "#f1c9a0", sap: 3 }, s: ["Taze domates, biber, patlıcan! Bahçeden yeni geldi.", "Eskiden herkes pazara birlikte gelirdi. Şimdi yalnız ben varım, ama sen uğradın, ne güzel."] },
    { n: "Meyveci Rıza", o: { sac: "#2b1d14", stil: 0, gom: "#2f8f6b", kiy: 3, onluk: 1, ten: "#d9a77a", sap: 1 }, s: ["Elmalar tatlı, armutlar sulu!", "Pazar kalabalıkken ben bile sesimi duyurmak için bağırırdım. Yine öyle olsun isterim."] },
    { n: "Fırıncı Selim", o: { sac: "#d9d2e8", stil: 0, gom: "#f4f0e4", kiy: 0, onluk: 1, ten: "#f1c9a0", sap: 2, pant: "#5a4636" }, s: ["Sıcak simit, taze ekmek! Fırından yeni çıktı.", "Ekmeği tek başına yiyen doymaz derler. Paylaşınca daha çok doyuruyor."] },
    { n: "Balıkçı Nedim", o: { sac: "#a8692e", stil: 4, gom: "#3f6fb5", kiy: 1, ten: "#d9a77a", sap: 2 }, s: ["Gölden taze balık! Sabah çıkardım.", "Gölün doğu kıyısında bir şey parlıyordu. Bir bakarsan belki işine yarar."] },
    { n: "Çiçekçi Aylin", o: { sac: "#c9453f", stil: 3, gom: "#d96aa8", kiy: 2, ten: "#f8d9b8", sap: 0 }, s: ["Papatya, gelincik, lavanta! Evine bahar götür.", "Bir çiçek vermek, 'seni düşündüm' demenin en kolay yolu."] },
    { n: "Kumaşçı Zehra", o: { sac: "#2b1d14", stil: 1, gom: "#e8a33d", kiy: 2, onluk: 1, gozluk: 1, ten: "#a96f45", sap: 0 }, s: ["Desenli kumaşlar, el dokuması bezler!", "Her renk bir komşuya yakışır. Hepsi bir araya gelince mahalle çıkar ortaya."] },
    { n: "Arıcı Hasan", o: { sac: "#e4e4ee", stil: 0, gom: "#f4f0e4", kiy: 1, ten: "#f1c9a0", sap: 1, pant: "#3a3a44" }, s: ["Çiçek balı, kestane balı… Tadına bak!", "Arılar tek başına bal yapmaz. Kovanı birlikte doldururlar."] },
    { n: "Çömlekçi Fadime", o: { sac: "#5a3a22", stil: 2, gom: "#a8692e", kiy: 3, ten: "#7a4a2b", sap: 3 }, s: ["Çömlek, testi, kupa… Hepsi elde yapıldı.", "Kırılan çömlek yapıştırılır, küsen komşu da barıştırılır."] }];
  TEZ.forEach(([x, y], i) => { PZ[i].x = (x + 2) * T + 8; PZ[i].y = (y + 1) * T - 2; pazarci.push(PZ[i]); });
  Object.assign(PZ[1].o, { sak: 1, stil: 6 }); Object.assign(PZ[2].o, { sak: 2 }); Object.assign(PZ[3].o, { sak: 2 }); Object.assign(PZ[6].o, { sak: 3 });
  nesne.push({ t: "cinar", x: 38 * T + 8, y: 22 * T }, { t: "cinar", x: 60 * T + 8, y: 23 * T }); engel[21][38] = engel[22][60] = 1;
  prop("masa", 40, 22, 1); prop("masa", 45, 22, 1); prop("bank", 52, 22, 1); prop("bank", 56, 22, 1); [[50, 21], [58, 21], [40, 21], [47, 21], [32, 27], [35, 27]].forEach(([a, b]) => prop("lamba", a, b));
  prop("salincak", 69, 24); prop("kaydirak", 72, 24); prop("tahterevalli", 70, 26, 1); prop("bank", 73, 27, 1);
  for (let x = 67; x <= 75; x++) for (let y = 21; y <= 28; y++) if ((x === 67 || x === 75 || y === 21 || y === 28) && !(y === 28 && (x === 70 || x === 71))) cit.push({ x: x * T, y: y * T + 15, h: y === 21 || y === 28, k: x === 67 || x === 75 });
  nesne.push({ t: "sandal", x: 30 * T + 8, y: 29 * T + 10 }, { t: "sandal", x: 36 * T + 8, y: 28 * T + 10 });
  nesne.push({ t: "ates", x: 28 * T + 8, y: 55 * T + 10 }); engel[55][28] = 1; prop("cadir0", 24, 52, 1); prop("cadir1", 31, 52, 1); prop("kutuk", 25, 55); prop("kutuk", 31, 55); prop("kutuk", 28, 57);
  const kel = Array.from({ length: 12 }, (_, i) => ({ x: (56 + hash(i, 1, 2) * 14) * T, y: (54 + hash(i, 2, 3) * 9) * T, ph: i * 1.7, c: ["#ff9a4a", "#ffffff", "#ffd257", "#b49bff", "#ff6b8b"][i % 5] }));
  const KS = [{ n: "Kahveci Mehmet", x: 44 * T + 8, y: 21 * T + 10, o: { sac: "#e4e4ee", stil: 0, gom: "#f4f0e4", kiy: 4, ten: "#f1c9a0", sak: 1, sap: 0, pant: "#3a3a44", cins: 1 }, s: ["Hoş geldin evladım! Çay taze, tavla hazır.", "Bu kahvehane dedemden kalma. Kimseyi kapıdan çevirmeyiz, herkesin bir masası var."] },
    { n: "Tavlacı Ahmet", x: 40 * T + 8, y: 23 * T + 6, o: { sac: "#2b1d14", stil: 6, gom: "#3f6fb5", kiy: 5, ten: "#d9a77a", sak: 1, sap: 0, cins: 1 }, s: ["Şeş beş! Yine yendim seni Cemal.", "Tavlada zar şansı, hayatta sabır. İkisi de lazım."] },
    { n: "Tavlacı Cemal", x: 43 * T + 2, y: 23 * T + 6, o: { sac: "#5a3a22", stil: 7, gom: "#e8a33d", kiy: 4, ten: "#f1c9a0", sak: 2, sap: 4, cins: 1 }, s: ["Zarlar bugün bana küsmüş. Ama bir sonraki el benim!", "Çay soğudu ama oyun hâlâ kızışık."] },
    { n: "Bekçi Osman", x: 54 * T + 8, y: 22 * T + 6, o: { sac: "#d9d2e8", stil: 0, gom: "#2f3b34", kiy: 5, ten: "#f1c9a0", sak: 3, sap: 4, pant: "#2f3b34", cins: 1 }, s: ["Mahalleye gözüm kulağım, gündüz de gece de.", "Akşam olunca avluda ışıklar yanar. Tam bir huzur."] },
    { n: "Öğretmen Elif", x: 72 * T + 8, y: 27 * T + 4, o: { sac: "#5a3a22", stil: 2, gom: "#6c3df4", kiy: 2, gozluk: 1, ten: "#f8d9b8", sap: 0, cins: 0 }, s: ["Çocuklar salıncağı çok seviyor, ben de ara sıra sallanırım.", "Yarın bahar şenliği var. Pazardan çiçek almayı unutma!"] },
    { n: "Çoban Yaşar", x: 82 * T, y: 27 * T + 4, o: { sac: "#a8692e", stil: 5, gom: "#2f8f6b", kiy: 3, ten: "#d9a77a", sak: 2, sap: 1, cins: 1 }, s: ["İnekler sabah süt veriyor, koyunlar da yün. Hepsinin adı var.", "Tavuklar serbest dolaşır ama akşam kümese döner."] },
    { n: "Olta Dayı Kâzım", x: 33 * T + 16, y: 29 * T + 14, o: { sac: "#e4e4ee", stil: 7, gom: "#3f6fb5", kiy: 1, ten: "#d9a77a", sak: 3, sap: 1, cins: 1 }, s: ["Sessiz ol, balıklar ürkmesin.", "Göl sabahları ayna gibi olur. Tek bir balık bile gün kurtarır, çünkü sabır öğretir."] },
    { n: "Kampçı Deniz", x: 29 * T + 4, y: 56 * T + 4, o: { sac: "#c9453f", stil: 4, gom: "#e0584f", kiy: 1, ten: "#f1c9a0", sap: 2, cins: 0 }, s: ["Ateşin başında oturmak, günün en güzel işi.", "Çay bende, sohbet de. Biraz otur, ısın."] }];
  KS.forEach(v => pazarci.push(v));
  pazarci.push({ n: "Çeşme Bekçisi Yadigâr", x: 60 * T + 8, y: (B0 + 57) * T, o: { sac: "#d9d2e8", stil: 0, gom: "#2f8f6b", kiy: 4, ten: "#f1c9a0", sak: 2, sap: 0, pant: "#4a4036", cins: 1 }, s: ["Burası Yeni Diyar! Büyük çeşme meydanın kalbidir, herkes burada buluşur.", "Sokaklardaki boş arsalara yaklaşıp tabelayı incele. Kendi evini kurup komşularına katılabilirsin.", "Doğuda deniz, batıda çam ormanı, kuzeyde dağlar var. Kimseye dar gelmez burası."] },
    { n: "Kaptan Sadık", x: 64 * T + 8, y: (B0 + 92) * T + 8, o: { sac: "#e4e4ee", stil: 0, gom: "#3f6fb5", kiy: 1, ten: "#d9a77a", sak: 3, sap: 0, pant: "#2b3a54", cins: 1 }, s: ["Limana hoş geldin! Sabahları tekneler açılır, akşamları ağlar toplanır.", "Dalgaların sesini bir kez sevdin mi, bir daha kara sana dar gelir."] },
    { n: "Balıkçı Poyraz", x: 117 * T + 8, y: (B0 + 53) * T, o: { sac: "#2b1d14", stil: 4, gom: "#d9534f", kiy: 1, ten: "#c98f5f", sap: 2, cins: 1 }, s: ["Şu uzun iskeleden en iyi levrekler çıkar. Yeter ki sabırlı ol.", "Deniz feneri geceleri yolumuzu gösterir, kuzeyde, kumsalın yanında."] },
    { n: "Ormancı Çınar", x: 10 * T, y: (B0 + 54) * T, o: { sac: "#5a3a22", stil: 2, gom: "#58703a", kiy: 3, ten: "#f1c9a0", sak: 1, sap: 1, pant: "#4a4036", cins: 1 }, s: ["Çam ormanı çok derindir, ama yol işaretlerini izlersen kaybolmazsın.", "Nehrin kenarında kayalar arasında ördekler yüzer, bir bak."] });
  // Derya: sahil boyunca dolaşan fotoğrafçı NPC.
  const derya = { n: "Derya", x: 105 * T + 8, y: (B0 + 92) * T + 12,
    o: yeniO("#e4c18a", 3, "#66b8b3", 1, 3, "#f8d9b8", "#56799a", 0, 0),
    s: ["Selam! Ben Derya. Fotoğraf çekmeyi ve sahilde yeni yerler keşfetmeyi çok seviyorum.", "Birlikte fotoğraf çekelim mi? Şurada ışık harika, hadi gülümse!"] };
  derya.hx = derya.x; derya.hy = derya.y; derya.g = 3.2; derya.t = 1; derya.m = 0; derya.vx = 0; derya.vy = 0;
  pazarci.push(derya);
  for (let x = 37 + OX; x <= 44 + OX; x++) for (let y = 22 + OY; y <= 28 + OY; y++) if ((x === 37 + OX || x === 44 + OX || y === 22 + OY || y === 28 + OY) && !(y === 28 + OY && (x === 40 + OX || x === 41 + OX))) { cit.push({ x: x * T, y: y * T + 15, h: y === 22 + OY || y === 28 + OY, k: x === 37 + OX || x === 44 + OX }); engel[y][x] = 1; }
  const p = { x: 20 * T + (Math.random() - .5) * 70, y: 24 * T + 8, yon: 0, f: 0, ft: 0 }, pinar = { x: U(21.5), y: V(22.4) }, kedi = { x: 23 * T, y: 24 * T + 8, vx: 0, vy: 0, t: 0 }, uzak = [];
  let benO = null; const ben = () => benO || (benO = { sac: "#5a3a22", stil: 1, gom: "#6c3df4", kiy: 0, sap: 0, ten: "#f1c9a0", pant: "#44558f", ...(k.p || {}) });
  const PINAR = { sac: "#e4e4ee", stil: 2, gom: "#8a6bd1", kiy: 2, onluk: 1, gozluk: 1, ten: "#f1c9a0", sap: 0 };
  // ---------- Sprite üretimi ----------
  const S = { ag: [], tut: [], cic: [] }; let zeminCv;
  const zeminYap = () => { zeminCv = mk(MW * T, MH * T); const g = zeminCv.getContext("2d"), kenar = (x, y, ek) => { const sd = [[0, -1], [0, 1], [-1, 0], [1, 0]]; for (const [dx, dy] of sd) { const a = x + dx, b = y + dy; if (!(a < 0 || b < 0 || a >= MW || b >= MH || zemin[b][a] === 0)) continue; for (let i = 0; i < T; i++) { const hh = 1 + Math.floor(hash(x * T + i, y * T + i, dx * 3 + dy) * 3.6); for (let j = 0; j < hh + 1; j++) { const xx = dx === 0 ? i : dx < 0 ? j : T - 1 - j, yy = dy === 0 ? i : dy < 0 ? j : T - 1 - j; R(g, j === hh ? ek : j === hh - 1 ? GK : G[(i + j) % 3], x * T + xx, y * T + yy, 1, 1); } } } };
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const t = zemin[y][x], px = x * T, py = y * T; if (t === 2 || t === 9) continue;
      if (t === 0 || t === 6) { R(g, G[(hash(x >> 2, y >> 2, 1) * 3) | 0], px, py, T, T); for (let i = 0; i < 9; i++) { const a = hash(x, y, i) * 13 | 0, b = hash(y, x, i + 4) * 12 | 0; R(g, GK, px + a + 1, py + b + 2, 1, 1); R(g, GL, px + a, py + b + 1, 1, 1); R(g, GL, px + a + 2, py + b + 1, 1, 1); } }
      else if (t === 1) { R(g, D1[(hash(x, y, 3) * 3) | 0], px, py, T, T); for (let i = 0; i < 7; i++) R(g, i % 2 ? "#b58d52" : "#e3c48c", px + (hash(x, y, i) * 14 | 0), py + (hash(y, x, i) * 15 | 0), 2, 1); }
      else if (t === 3) { R(g, "#a8a198", px, py, T, T); for (let r2 = 0; r2 < 2; r2++) for (let q = 0; q < 2; q++) { const ox = px + q * 8 + (r2 ? 4 : 0) - (r2 && q ? 8 : 0); R(g, "#bdb7ad", ox, py + r2 * 8, 7, 7); R(g, "#d3cec4", ox, py + r2 * 8, 7, 1); R(g, "#8c867d", ox + 6, py + r2 * 8, 1, 7); R(g, "#8c867d", ox, py + r2 * 8 + 6, 7, 1); } }
      else if (t === 5) { R(g, "#a9743f", px, py, T, T); for (let i = 0; i < 4; i++) { R(g, i % 2 ? "#b9834c" : "#a06b3a", px, py + i * 4, T, 3); R(g, "#6e4526", px, py + i * 4 + 3, T, 1); R(g, "#4f351d", px + 2, py + i * 4 + 1, 1, 1); R(g, "#4f351d", px + 13, py + i * 4 + 1, 1, 1); } }
      else if (t === 10) { R(g, "#e6cf98", px, py, T, T); for (let i = 0; i < 12; i++) R(g, i % 3 ? "#d4ba80" : "#f3e2b5", px + (hash(x, y, 40 + i) * 15 | 0), py + (hash(y, x, 50 + i) * 15 | 0), 2, 1); }
      else if (t === 8) { R(g, "#7d7b79", px, py, T, T); const sn = y - B0 < 4; for (let i = 0; i < 6; i++) { const a = hash(x, y, 60 + i) * 11 | 0, b = hash(y, x, 70 + i) * 11 | 0; R(g, "#99968f", px + a, py + b, 5, 3); R(g, sn ? "#f2f5f8" : "#aaa7a0", px + a, py + b, 5, 1); R(g, "#5d5b5c", px + a + 1, py + b + 3, 4, 1); } }
      else { R(g, "#7a5233", px, py, T, T); for (let r2 = 0; r2 < 4; r2++) R(g, r2 % 2 ? "#5e3d24" : "#8c6240", px, py + r2 * 4 + 1, T, 2); } }
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (zemin[y][x] === 6) { const px = x * T, py = y * T; for (let i = 0; i < 10; i++) { const a = hash(x, y, 20 + i) * 13 | 0, b = hash(y, x, 30 + i) * 12 | 0, c2 = ["#ff6b8b", "#ffd257", "#ffffff", "#b49bff", "#ff9a4a", "#6cb9ff"][(hash(x + i, y, 7) * 6) | 0]; R(g, "#3f8a3a", px + a + 1, py + b + 2, 1, 2); R(g, c2, px + a, py + b, 3, 2); R(g, c2, px + a + 1, py + b - 1, 1, 1); R(g, "#ffb02e", px + a + 1, py + b, 1, 1); } }
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const t = zemin[y][x]; if (t && t !== 6 && t !== 9) kenar(x, y, t === 2 ? "#d9bd84" : t === 1 ? "#a98250" : t === 3 ? "#837d74" : t === 10 ? "#cdb274" : t === 8 ? "#5d5b5c" : "#5e3d24"); } };
  // ---------- Pazar havası: yerde sebze, saman; flama ipleri ----------
  const pzZemin = () => { const g = zeminCv.getContext("2d");
    for (const [x0, y0, x1, y1] of [[46, 29, 80, 39], [36, B0 + 80, 105, B0 + 94]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (zemin[y][x] !== 3 && zemin[y][x] !== 1) continue;
      for (let i = 0; i < 2; i++) { const h = hash(x, y, 90 + i), px = x * T + 1 + (hash(x, y, 93 + i) * 11 | 0), py = y * T + 2 + (hash(y, x, 96 + i) * 10 | 0);
        if (h < .09) { R(g, "#00000030", px, py + 3, 4, 1); R(g, "#d9342b", px, py, 4, 3); R(g, "#ff7b6b", px, py, 2, 1); R(g, "#3f8a3a", px + 1, py - 1, 2, 1); }
        else if (h < .12) { R(g, "#b9302a", px, py + 1, 5, 2); R(g, "#d9534f", px - 2, py, 2, 1); R(g, "#d9534f", px + 5, py + 3, 1, 1); R(g, "#ffd257", px + 2, py + 1, 1, 1); }
        else if (h < .17) { R(g, "#5b9439", px, py + 1, 4, 2); R(g, "#9bd15c", px + 1, py, 3, 1); }
        else if (h < .20) { R(g, "#ff9a2e", px, py + 1, 5, 2); R(g, "#3f8a3a", px - 2, py + 1, 2, 1); }
        else if (h < .22) { R(g, "#6c3a78", px, py, 3, 4); R(g, "#3f8a3a", px, py - 1, 3, 1); }
        else if (h < .34) { R(g, "#d9b860", px, py, 5, 1); R(g, "#e8c777", px + 2, py + 2, 4, 1); } } } };
  const pzFlama = (L, ox, oy, gor) => { for (const [x0, x1, ty] of [[60, 80, 29], [60, 80, 38], [38, 103, B0 + 88], [38, 103, B0 + 94]]) for (let x = x0; x < x1; x += 5) {
    const X = x * T, Y = ty * T + 8, W = Math.min(5, x1 - x) * T; if (!gor(X + W / 2, Y, 90)) continue;
    L.push([Y, () => { R(c, "#5b3d22", X + ox, Y + oy - 46, 2, 46); R(c, "#5b3d22", X + W + ox, Y + oy - 46, 2, 46);
      for (let i = 0; i <= W; i += 2) { const dy = Math.round(Math.sin(i / W * Math.PI) * 6); R(c, "#4a3320", X + i + ox, Y + dy + oy - 46, 2, 1); if (i % 10 === 4) { const k2 = ["#d9534f", "#f2c230", "#2f8f6b", "#4a7fd6"][(i / 10 | 0) % 4]; R(c, k2, X + i + ox - 2, Y + dy + oy - 45, 6, 2); R(c, k2, X + i + ox - 1, Y + dy + oy - 43, 4, 2); R(c, k2, X + i + ox, Y + dy + oy - 41, 2, 2); } } }]); } };
  let evSpr;
  const agYap = () => { const q = rng(7); for (let v = 0; v < 3; v++) S.ag.push(golge(kon(mk(46, 60, c => { R(c, "#6b4a2b", 20, 36, 7, 18); R(c, "#4f351d", 20, 36, 2, 18); R(c, "#85613a", 25, 38, 1, 12); R(c, "#6b4a2b", 17, 51, 13, 3); R(c, "#4f351d", 17, 53, 13, 1); disk(c, 23, 25, 16, "#2e6b32"); disk(c, 12, 29, 9, "#2e6b32"); disk(c, 34, 29, 9, "#2e6b32"); disk(c, 22, 21, 14, "#3f8a3a"); disk(c, 12, 26, 8, "#3f8a3a"); disk(c, 33, 25, 8, "#3f8a3a"); disk(c, 20, 17, 10, "#58a846"); disk(c, 29, 21, 6, "#58a846"); disk(c, 17, 13, 5, "#86d066"); for (let i = 0; i < 30; i++) { const a = 6 + q() * 34, b = 7 + q() * 30; if (Math.hypot(a - 23, b - 23) < 15) R(c, q() < .5 ? "#2e6b32" : "#8fd468", a, b, 2, 1); } if (v === 2) for (let i = 0; i < 8; i++) { const a = 10 + q() * 26, b = 14 + q() * 18; R(c, "#d9342b", a, b, 3, 3); R(c, "#ff7b6b", a, b, 1, 1); } if (v === 1) { R(c, "#8f6a3a", 10, 33, 3, 3); } })), 23, 54, 17, 4));
    S.cali = golge(kon(mk(22, 18, c => { disk(c, 11, 10, 7, "#3a7d3a"); disk(c, 8, 8, 5, "#4f9c4a"); disk(c, 14, 7, 4, "#6cb85a"); R(c, "#e85a8a", 8, 6, 2, 2); R(c, "#ffd257", 14, 9, 2, 2); })), 11, 16, 8, 2);
    for (let v = 0; v < 4; v++) S.cic.push(mk(7, 9, c => { const k2 = ["#ff6b8b", "#ffd257", "#ffffff", "#b49bff"][v]; R(c, "#3f8a3a", 3, 4, 1, 5); R(c, "#3f8a3a", 1, 6, 2, 1); R(c, k2, 2, 1, 3, 3); R(c, k2, 3, 0, 1, 5); R(c, "#ffb02e", 3, 2, 1, 1); }));
    for (let v = 0; v < 2; v++) S.tut.push(mk(9, 8, c => { R(c, GK, 4, 2 + v, 1, 6); R(c, "#5b9439", 2 - v, 4, 1, 4); R(c, "#9bd15c", 6, 3, 1, 5); R(c, "#6aa83a", 3, 3, 1, 5); R(c, GL, 4, 1, 1, 2); }));
    S.ek = mk(10, 10, c => { R(c, "#7a5233", 0, 0, 10, 10); R(c, "#4f9c4a", 4, 2, 2, 6); R(c, "#6cb85a", 2, 4, 2, 3); R(c, "#6cb85a", 6, 3, 2, 3); });
    S.bank = golge(kon(mk(30, 20, c => { R(c, "#8a5a35", 1, 6, 28, 5); R(c, "#a9743f", 1, 6, 28, 1); R(c, "#6e4526", 1, 3, 28, 3); R(c, "#4f351d", 3, 11, 3, 6); R(c, "#4f351d", 24, 11, 3, 6); })), 15, 17, 14, 2);
    S.tabela = golge(kon(mk(30, 30, c => { R(c, "#6e4526", 13, 12, 4, 16); R(c, "#a9743f", 1, 2, 28, 12); R(c, "#c98e52", 1, 2, 28, 2); R(c, "#6e4526", 4, 6, 22, 1); R(c, "#6e4526", 4, 9, 14, 1); R(c, "#6c3df4", 22, 9, 4, 3); })), 15, 28, 8, 2);
    S.kuyu = golge(kon(mk(28, 34, c => { R(c, "#a49e94", 3, 18, 22, 14); R(c, "#bdb7ad", 3, 18, 22, 2); R(c, "#837d74", 3, 28, 22, 4); R(c, "#2a4a63", 8, 20, 12, 3); R(c, "#6e4526", 4, 4, 3, 16); R(c, "#6e4526", 21, 4, 3, 16); R(c, "#a9743f", 2, 2, 24, 3); R(c, "#b8473e", 0, 0, 28, 3); R(c, "#8a5a35", 13, 6, 1, 8); })), 14, 31, 13, 3);
    S.korkuluk = golge(kon(mk(24, 34, c => { R(c, "#6e4526", 11, 8, 2, 24); R(c, "#6e4526", 2, 12, 20, 2); R(c, "#d9a441", 7, 0, 10, 3); R(c, "#e8c777", 8, 3, 8, 7); R(c, "#2a1d14", 10, 5, 1, 1); R(c, "#2a1d14", 13, 5, 1, 1); R(c, "#b8473e", 8, 14, 8, 10); R(c, "#d9a441", 2, 14, 2, 3); R(c, "#d9a441", 20, 14, 2, 3); })), 12, 32, 9, 2);
    S.varil = golge(kon(mk(14, 18, c => { R(c, "#8a5a35", 1, 2, 12, 14); R(c, "#a9743f", 1, 2, 3, 14); R(c, "#4f351d", 1, 5, 12, 1); R(c, "#4f351d", 1, 12, 12, 1); R(c, "#3a2a1c", 2, 1, 10, 2); })), 7, 16, 7, 2);
    S.citH = kon(mk(18, 16, c => { R(c, "#a9743f", 0, 6, 18, 2); R(c, "#a9743f", 0, 10, 18, 2); R(c, "#c98e52", 0, 6, 18, 1); R(c, "#8a5a35", 6, 2, 4, 12); R(c, "#c98e52", 6, 2, 4, 1); })); S.citV = kon(mk(8, 18, c => { R(c, "#8a5a35", 2, 0, 4, 16); R(c, "#c98e52", 2, 0, 4, 1); R(c, "#a9743f", 3, 4, 2, 12); }));
    S.fener = kon(mk(36, 70, c => { R(c, "#8c867d", 8, 62, 20, 6); R(c, "#a8a198", 11, 56, 14, 7); R(c, "#bdb7ad", 11, 56, 14, 1); R(c, "#2b3a34", 16, 26, 4, 32); R(c, "#3d5248", 16, 26, 1, 32); R(c, "#2b3a34", 13, 52, 10, 4); R(c, "#2b3a34", 9, 40, 3, 1); R(c, "#2b3a34", 24, 40, 3, 1); R(c, "#2b3a34", 7, 8, 22, 3); R(c, "#2b3a34", 8, 24, 20, 3); R(c, "#2b3a34", 7, 8, 2, 18); R(c, "#2b3a34", 27, 8, 2, 18); R(c, "#2b3a34", 17, 8, 2, 18); c.fillStyle = "#2b3a34"; c.beginPath(); c.moveTo(5, 8); c.lineTo(18, -2); c.lineTo(31, 8); c.fill(); R(c, "#6c3df4", 16, 0, 4, 4); R(c, "#3d5248", 8, 3, 20, 1); }));
    evSpr = e => e.tip ? yeniEv(e) : golge(kon(mk(82, 90, c => { c.translate(1, 3);
      R(c, e.duvar, 4, 40, 72, 40); for (let y = 44; y < 78; y += 5) R(c, e.k, 4, y, 72, 1); R(c, "#6e4b2a", 4, 40, 3, 40); R(c, "#6e4b2a", 73, 40, 3, 40); R(c, "#8d877e", 3, 76, 74, 5); R(c, "#a8a198", 3, 76, 74, 1); for (let x = 6; x < 76; x += 9) R(c, "#6f6a62", x, 77, 1, 4);
      c.save(); c.beginPath(); c.moveTo(0, 46); c.lineTo(14, 5); c.lineTo(66, 5); c.lineTo(80, 46); c.closePath(); c.clip(); R(c, e.cati, 0, 0, 80, 50); for (let r2 = 0; r2 < 9; r2++) for (let x = -6; x < 86; x += 8) { const ox = x + (r2 % 2) * 4; R(c, r2 % 2 ? e.cati : e.catiK, ox, 5 + r2 * 5, 7, 4); R(c, "#ffffff2a", ox, 5 + r2 * 5, 7, 1); R(c, "#0003", ox, 8 + r2 * 5, 7, 1); } R(c, "#ffffff44", 0, 5, 80, 2); c.restore(); R(c, "#0004", 4, 46, 72, 4);
      R(c, "#8a5a44", 55, 0, 9, 16); R(c, "#6e4526", 55, 0, 2, 16); R(c, "#a8a198", 53, 0, 13, 3); disk(c, 40, 26, 5, "#4a3320"); disk(c, 40, 26, 3, "#a9dff2");
      for (const wx of [12, 54]) { R(c, "#4a3320", wx - 1, 51, 16, 17); R(c, "#a9dff2", wx, 52, 14, 14); R(c, "#ffffff55", wx + 1, 53, 5, 3); R(c, "#4a3320", wx + 6, 52, 2, 14); R(c, "#4a3320", wx, 58, 14, 2); R(c, e.tente, wx - 4, 52, 3, 14); R(c, e.tente, wx + 15, 52, 3, 14); R(c, "#6e4b2a", wx - 2, 67, 18, 4); R(c, "#ff6b8b", wx, 65, 3, 3); R(c, "#ffd257", wx + 5, 64, 3, 4); R(c, "#ffffff", wx + 10, 65, 3, 3); R(c, "#3f8a3a", wx + 1, 67, 12, 1); }
      R(c, "#4a3320", 32, 55, 16, 25); R(c, "#8a5a35", 34, 57, 12, 23); R(c, "#a9743f", 34, 57, 2, 23); for (let y = 60; y < 78; y += 6) R(c, "#6e4526", 34, y, 12, 1); R(c, "#ffd257", 43, 69, 2, 2); R(c, "#a9dff2", 36, 59, 8, 4);
      for (let i = 0; i < 6; i++) R(c, i % 2 ? "#ffffff" : e.tente, 31 + i * 3, 50, 3, 5); R(c, "#0003", 31, 55, 18, 1); R(c, "#a8a198", 30, 80, 20, 4); R(c, "#bdb7ad", 30, 80, 20, 1); })), 41, 85, 38, 4); for (const e of evler) e.spr = evSpr(e); };
  // ---------- Yeni ev tipleri ----------
  function yeniEv(e) { const H = e.sh || 90; const cv = mk(82, H, c => { c.translate(1, 3 + H - 90); const D = e.duvar, K = e.k, C = e.cati, CK = e.catiK, TN = e.tente;
    const cam = (x, y, w, h) => { R(c, "#4a3320", x - 1, y - 1, w + 2, h + 2); R(c, "#a9dff2", x, y, w, h); R(c, "#ffffff55", x + 1, y + 1, 4, 2); R(c, "#4a3320", x + (w >> 1), y, 1, h); R(c, "#4a3320", x, y + (h >> 1), w, 1); };
    const kap = (x0, w) => { R(c, "#4a3320", x0, 55, w, 25); R(c, "#8a5a35", x0 + 2, 57, w - 4, 23); R(c, "#a9743f", x0 + 2, 57, 2, 23); for (let y = 60; y < 78; y += 6) R(c, "#6e4526", x0 + 2, y, w - 4, 1); R(c, "#ffd257", x0 + w - 6, 69, 2, 2); };
    if (e.tip === 1) { R(c, D, 8, 46, 64, 34); for (const x of [8, 28, 50, 69]) R(c, "#6e4b2a", x, 46, 3, 34); R(c, "#6e4b2a", 8, 60, 64, 2); R(c, "#8d877e", 6, 74, 68, 6); for (let x = 8; x < 72; x += 8) R(c, "#6f6a62", x, 76, 1, 4); R(c, "#8d877e", 54, 6, 10, 24); R(c, "#a8a198", 54, 6, 10, 2); R(c, "#6f6a62", 54, 14, 10, 1); R(c, "#6f6a62", 54, 22, 10, 1);
      c.save(); c.beginPath(); c.moveTo(-2, 54); c.lineTo(40, 6); c.lineTo(82, 54); c.closePath(); c.clip(); R(c, C, 0, 0, 82, 56); for (let y = 8; y < 56; y += 4) { R(c, CK, 0, y, 82, 1); for (let x = (y * 3) % 7; x < 82; x += 7) R(c, CK, x, y + 1, 1, 3); } R(c, "#ffffff33", 0, 6, 30, 3); c.restore(); for (let x = -1; x < 82; x += 3) R(c, x % 2 ? C : CK, x, 53 + ((x * 7) % 4), 3, 4);
      for (const wx of [14, 54]) { disk(c, wx + 7, 66, 8, "#4a3320"); disk(c, wx + 7, 66, 6, "#a9dff2"); R(c, "#4a3320", wx + 7, 60, 1, 12); R(c, "#4a3320", wx, 66, 14, 1); R(c, "#ffffff55", wx + 3, 62, 3, 2); R(c, "#6e4b2a", wx - 2, 73, 18, 3); R(c, "#ff6b8b", wx, 71, 3, 3); R(c, "#ffd257", wx + 5, 70, 3, 4); R(c, "#fff", wx + 10, 71, 3, 3); R(c, "#3f8a3a", wx + 1, 73, 12, 1); }
      kap(32, 16); disk(c, 40, 57, 8, "#4a3320"); disk(c, 40, 58, 6, "#8a5a35"); R(c, "#ffd257", 43, 69, 2, 2); R(c, "#3f8a3a", 6, 50, 2, 26); R(c, "#4f9c4a", 8, 56, 2, 4); R(c, "#4f9c4a", 4, 64, 2, 4); R(c, "#4f9c4a", 8, 70, 2, 4); R(c, "#a8a198", 30, 80, 20, 4); }
    else if (e.tip === 2) { R(c, D, 4, 36, 72, 44); for (let y = 38; y < 80; y += 4) { R(c, K, 4, y, 72, 1); for (let x = 4 + ((y >> 2) % 2) * 4; x < 76; x += 8) R(c, K, x, y, 1, 4); } R(c, "#8d877e", 3, 76, 74, 5); R(c, "#a8a198", 3, 76, 74, 1);
      R(c, "#8d6a55", 54, 0, 14, 26); R(c, "#6e4b3a", 54, 0, 3, 26); R(c, "#a8a198", 52, 0, 18, 3); for (let y = 6; y < 26; y += 4) R(c, "#5e3d2c", 54, y, 14, 1);
      c.save(); c.beginPath(); c.moveTo(0, 40); c.lineTo(10, 12); c.lineTo(70, 12); c.lineTo(80, 40); c.closePath(); c.clip(); R(c, C, 0, 0, 80, 44); for (let r = 0; r < 6; r++) for (let x = -6; x < 86; x += 8) { const o2 = x + (r % 2) * 4; R(c, r % 2 ? C : CK, o2, 12 + r * 5, 7, 4); R(c, "#ffffff2a", o2, 12 + r * 5, 7, 1); R(c, "#0003", o2, 15 + r * 5, 7, 1); } c.restore(); R(c, "#0004", 4, 40, 72, 3);
      R(c, "#6e4526", 24, 44, 32, 9); R(c, "#a9743f", 25, 45, 30, 7); disk(c, 40, 48, 3, "#d9a441"); R(c, "#e0b062", 38, 46, 4, 1); R(c, "#4a3320", 24, 44, 32, 1);
      for (let i = 0; i < 10; i++) R(c, i % 2 ? "#fff" : TN, 6 + i * 7, 54, 7, 5); for (let i = 0; i < 10; i++) R(c, i % 2 ? "#fff" : TN, 6 + i * 7, 59, 7, 1); R(c, "#0003", 6, 60, 70, 1);
      R(c, "#4a3320", 8, 62, 22, 14); R(c, "#a9dff2", 9, 63, 20, 12); R(c, "#ffffff55", 10, 64, 6, 2); R(c, "#6e4526", 9, 72, 20, 3); for (const [x, y] of [[11, 70], [17, 70], [23, 71]]) { R(c, "#c98e3a", x, y, 5, 3); R(c, "#e0b062", x, y, 5, 1); } cam(52, 63, 18, 12); R(c, "#6e4526", 52, 72, 18, 3);
      kap(32, 16); R(c, "#a9dff2", 36, 59, 8, 4); R(c, "#a8a198", 30, 80, 20, 4); }
    else if (e.tip === 3) { R(c, D, 2, 32, 76, 48); for (let x = 4; x < 78; x += 5) R(c, K, x, 32, 1, 48); R(c, "#f4f0e4", 2, 32, 3, 48); R(c, "#f4f0e4", 75, 32, 3, 48); R(c, "#f4f0e4", 2, 78, 76, 2);
      c.save(); c.beginPath(); c.moveTo(-2, 36); c.lineTo(8, 14); c.lineTo(22, 4); c.lineTo(58, 4); c.lineTo(72, 14); c.lineTo(82, 36); c.closePath(); c.clip(); R(c, C, 0, 0, 82, 40); for (let r = 0; r < 8; r++) for (let x = -6; x < 88; x += 7) { const o2 = x + (r % 2) * 3; R(c, r % 2 ? C : CK, o2, 4 + r * 5, 6, 4); R(c, "#ffffff22", o2, 4 + r * 5, 6, 1); R(c, "#0003", o2, 7 + r * 5, 6, 1); } c.restore(); R(c, "#f4f0e4", 8, 14, 3, 3); R(c, "#0004", 2, 36, 76, 3);
      R(c, "#4a3320", 31, 14, 20, 18); R(c, "#2e211a", 33, 16, 16, 16); R(c, "#e8c777", 34, 26, 14, 6); for (let i = 0; i < 6; i++) R(c, "#f4f0e4", 33 + i * 3, 16 + i * 3, 2, 2), R(c, "#f4f0e4", 47 - i * 3, 16 + i * 3, 2, 2); R(c, "#f4f0e4", 30, 13, 22, 2);
      R(c, "#4a3320", 26, 50, 28, 30); R(c, "#6e4526", 28, 52, 24, 28); R(c, "#f4f0e4", 28, 52, 24, 1); R(c, "#f4f0e4", 40, 52, 1, 28); for (let i = 0; i < 10; i++) { R(c, "#f4f0e4", 29 + i, 53 + i * 2, 1, 2); R(c, "#f4f0e4", 38 - i, 53 + i * 2, 1, 2); R(c, "#f4f0e4", 41 + i, 53 + i * 2, 1, 2); R(c, "#f4f0e4", 50 - i, 53 + i * 2, 1, 2); } R(c, "#a8a198", 26, 80, 28, 3);
      for (const wx of [8, 62]) { R(c, "#f4f0e4", wx, 52, 10, 10); R(c, "#2e211a", wx + 1, 53, 8, 8); R(c, "#a9dff2", wx + 2, 54, 6, 6); R(c, "#f4f0e4", wx + 4, 53, 1, 8); } R(c, "#e8c777", 58, 74, 14, 6); R(c, "#d4ae5a", 60, 72, 10, 3); }
    else if (e.tip === 5) { disk(c, 32, 34, 15, C); disk(c, 32, 34, 12, "#6f9fb8"); disk(c, 30, 31, 8, "#8fbad0"); disk(c, 32, 34, 15, "#0000"); R(c, D, 17, 34, 30, 16); for (const wx of [20, 30, 40]) { R(c, "#3a5a78", wx, 37, 5, 9); disk(c, wx + 2, 37, 2, "#3a5a78"); } R(c, "#d9a441", 17, 34, 30, 2); R(c, "#bdb7ad", 17, 48, 30, 2);
      R(c, "#d9a441", 31, 12, 2, 8); disk(c, 32, 11, 3, "#d9a441"); disk(c, 33, 11, 2, "#8fbad0");
      disk(c, 10, 52, 8, C); disk(c, 54, 52, 8, C); disk(c, 10, 52, 5, "#6f9fb8"); disk(c, 54, 52, 5, "#6f9fb8"); R(c, "#d9a441", 9, 42, 2, 3); R(c, "#d9a441", 53, 42, 2, 3);
      R(c, D, 2, 50, 62, 30); for (let y = 54; y < 78; y += 6) R(c, K, 2, y, 62, 1); R(c, "#d9a441", 2, 50, 62, 2); R(c, "#bdb7ad", 1, 76, 64, 5); R(c, "#a8a198", 1, 76, 64, 1);
      for (const wx of [7, 14, 46, 53]) { R(c, "#3a5a78", wx, 58, 5, 12); disk(c, wx + 2, 58, 2, "#3a5a78"); R(c, "#a9dff2", wx + 1, 59, 3, 10); R(c, "#ffffff55", wx + 1, 59, 1, 4); }
      R(c, "#4a3320", 25, 56, 18, 24); disk(c, 34, 57, 9, "#4a3320"); R(c, "#6e4526", 27, 58, 14, 22); disk(c, 34, 58, 7, "#6e4526"); R(c, "#4a3320", 34, 52, 1, 28); R(c, "#d9a441", 32, 68, 2, 2); R(c, "#d9a441", 36, 68, 2, 2); R(c, "#bdb7ad", 22, 80, 24, 4);
      R(c, D, 67, -18, 9, 94); for (let y = -12; y < 76; y += 8) R(c, K, 67, y, 9, 1); R(c, "#bdb7ad", 65, -6, 13, 3); R(c, "#8d877e", 65, -3, 13, 1); R(c, D, 68, -26, 7, 20); R(c, "#4a3320", 70, -18, 3, 5); R(c, "#4a3320", 70, 8, 3, 5); R(c, "#4a3320", 70, 34, 3, 5); R(c, "#d9a441", 67, 74, 9, 2);
      for (let y = -38; y < -26; y++) { const w = Math.max(1, Math.round((y + 38) * .6)); R(c, y % 3 ? C : CK, 71 - (w >> 1) + 0, y, w + 1, 1); } R(c, "#d9a441", 71, -42, 1, 5); R(c, "#bdb7ad", 66, 76, 11, 5); }
    else if (e.tip === 6) { R(c, D, 2, 48, 76, 32); for (let y = 50; y < 80; y += 4) { R(c, K, 2, y, 76, 1); for (let x = 2 + ((y >> 2) % 2) * 4; x < 78; x += 8) R(c, K, x, y, 1, 4); } R(c, "#bdb7ad", 1, 78, 78, 3); R(c, "#d9d2bf", 2, 48, 76, 2);
      c.save(); c.beginPath(); c.moveTo(-2, 52); c.lineTo(10, 38); c.lineTo(70, 38); c.lineTo(82, 52); c.closePath(); c.clip(); R(c, C, 0, 30, 82, 24); for (let r = 0; r < 4; r++) for (let x = -6; x < 88; x += 7) { const o2 = x + (r % 2) * 3; R(c, r % 2 ? C : CK, o2, 38 + r * 4, 6, 3); R(c, "#ffffff22", o2, 38 + r * 4, 6, 1); } c.restore(); R(c, "#0004", 2, 52, 76, 2);
      R(c, D, 26, 36, 28, 44); for (let y = 38; y < 80; y += 4) R(c, K, 26, y, 28, 1);
      c.save(); c.beginPath(); c.moveTo(23, 38); c.lineTo(40, 24); c.lineTo(57, 38); c.closePath(); c.clip(); R(c, C, 20, 20, 40, 20); for (let y = 26; y < 38; y += 3) R(c, CK, 20, y, 40, 1); c.restore();
      R(c, D, 34, 0, 12, 28); for (let y = 2; y < 28; y += 4) R(c, K, 34, y, 12, 1); R(c, "#2e211a", 37, 6, 6, 9); disk(c, 40, 6, 3, "#2e211a"); R(c, "#d9a441", 38, 9, 4, 4); disk(c, 40, 22, 4, "#f4f0e4"); R(c, "#2a1d14", 40, 19, 1, 4); R(c, "#2a1d14", 40, 22, 3, 1);
      for (let y = -12; y < 0; y++) { const w = 2 + (y + 12); R(c, y % 3 ? C : CK, 40 - (w >> 1), y, w, 1); } R(c, "#bdb7ad", 39, -16, 2, 5); R(c, "#d9534f", 41, -16, 5, 3);
      for (const wx of [8, 16, 58, 66]) { R(c, "#f4f0e4", wx - 1, 56, 9, 14); R(c, "#a9dff2", wx, 57, 7, 12); R(c, "#f4f0e4", wx + 3, 57, 1, 12); R(c, "#f4f0e4", wx, 62, 7, 1); R(c, "#ffffff55", wx + 1, 58, 2, 3); }
      kap(32, 16); R(c, "#1d3a2f", 30, 50, 20, 4); R(c, "#ffd257", 38, 51, 4, 2); R(c, "#bdb7ad", 28, 80, 24, 4); R(c, "#a8a198", 28, 80, 24, 1); }
    else if (e.tip === 7) { R(c, D, 4, 38, 72, 42); for (let y = 42; y < 80; y += 5) R(c, K, 4, y, 72, 1); R(c, "#6e4b2a", 4, 38, 3, 42); R(c, "#6e4b2a", 73, 38, 3, 42); R(c, "#8d877e", 3, 76, 74, 5);
      c.save(); c.beginPath(); c.moveTo(-2, 44); c.lineTo(10, 20); c.lineTo(70, 20); c.lineTo(82, 44); c.closePath(); c.clip(); R(c, C, 0, 10, 82, 36); for (let r = 0; r < 6; r++) for (let x = -6; x < 88; x += 8) { const o2 = x + (r % 2) * 4; R(c, r % 2 ? C : CK, o2, 20 + r * 4, 7, 3); R(c, "#ffffff22", o2, 20 + r * 4, 7, 1); R(c, "#0003", o2, 22 + r * 4, 7, 1); } c.restore(); R(c, "#0004", 4, 44, 72, 3);
      R(c, "#8d6a55", 58, 6, 9, 18); R(c, "#a8a198", 56, 6, 13, 3); R(c, "#6e4526", 24, 46, 32, 9); R(c, "#a9743f", 25, 47, 30, 7); R(c, "#4a3320", 24, 46, 32, 1); R(c, "#f4f0e4", 34, 48, 1, 5); R(c, "#f4f0e4", 36, 49, 8, 1); R(c, "#d9534f", 46, 48, 4, 5); R(c, "#fff", 46, 48, 4, 1);
      cam(10, 62, 18, 12); R(c, "#6e4526", 10, 72, 18, 3); cam(52, 62, 18, 12); R(c, "#6e4526", 52, 72, 18, 3); kap(32, 16);
      for (let i = 0; i < 12; i++) R(c, i % 2 ? "#fff" : TN, 4 + i * 6, 55, 6, 5); for (let i = 0; i < 12; i++) R(c, i % 2 ? "#fff" : TN, 4 + i * 6, 60, 6, 1); R(c, "#0003", 4, 61, 72, 1); R(c, "#6e4526", 5, 60, 2, 20); R(c, "#6e4526", 73, 60, 2, 20); R(c, "#a8a198", 30, 80, 20, 4); }
    else { R(c, D, 4, 36, 72, 44); for (let y = 38; y < 80; y += 6) { R(c, K, 4, y, 72, 1); for (let x = 4 + ((y / 6 | 0) % 2) * 6; x < 76; x += 12) R(c, K, x, y, 1, 6); } R(c, "#6e6a64", 4, 36, 4, 44); R(c, "#6e6a64", 72, 36, 4, 44); R(c, "#8d877e", 3, 76, 74, 5);
      for (const x of [10, 58]) { R(c, "#8d877e", x, 0, 12, 24); R(c, "#a8a198", x, 0, 12, 2); R(c, "#6f6a62", x + 9, 2, 3, 22); }
      c.save(); c.beginPath(); c.moveTo(0, 40); c.lineTo(18, 8); c.lineTo(62, 8); c.lineTo(80, 40); c.closePath(); c.clip(); R(c, C, 0, 0, 80, 44); for (let r = 0; r < 8; r++) for (let x = -6; x < 86; x += 6) { const o2 = x + (r % 2) * 3; R(c, r % 2 ? C : CK, o2, 8 + r * 4, 5, 4); R(c, "#ffffff22", o2, 8 + r * 4, 5, 1); } R(c, "#ffffff33", 0, 8, 80, 2); c.restore(); R(c, "#0004", 4, 40, 72, 4);
      for (const wx of [14, 54]) { R(c, "#4a3320", wx - 1, 49, 16, 21); disk(c, wx + 7, 51, 7, "#4a3320"); R(c, "#a9dff2", wx, 51, 14, 18); disk(c, wx + 7, 52, 6, "#a9dff2"); R(c, "#4a3320", wx + 6, 47, 2, 22); R(c, "#4a3320", wx, 58, 14, 2); R(c, TN, wx - 5, 48, 4, 22); R(c, TN, wx + 15, 48, 4, 22); R(c, "#0003", wx - 5, 48, 1, 22); R(c, "#8d877e", wx - 2, 70, 18, 3); }
      disk(c, 40, 59, 11, "#6f6a62"); R(c, "#6f6a62", 29, 59, 22, 21); disk(c, 40, 59, 9, "#8a5a35"); kap(32, 16); disk(c, 40, 58, 7, "#8a5a35"); R(c, "#a8a198", 28, 80, 24, 4); disk(c, 40, 30, 4, "#4a3320"); disk(c, 40, 30, 2, "#a9dff2"); } });
    return golge(kon(cv), 41, 85 + H - 90, 38, 4); }
  PZSUS();
  // ---------- Pazar, hayvanlar ve süsler ----------
  const flipC = cv => mk(cv.width, cv.height, g => { g.translate(cv.width, 0); g.scale(-1, 1); g.drawImage(cv, 0, 0); });
  const yeniYap = () => {
    const REN = [["#d9534f", "#f4f0e4"], ["#4a7fd6", "#f4f0e4"], ["#e8a33d", "#f4f0e4"], ["#2f8f6b", "#f4f0e4"], ["#d96aa8", "#f4f0e4"], ["#6c3df4", "#f4f0e4"], ["#e0b24a", "#8a5a35"], ["#a8692e", "#f4f0e4"]];
    for (let i = 0; i < 8; i++) S["tz" + i] = golge(kon(mk(36, 42, c => { const rn = REN[i];
      R(c, "#6e4526", 2, 10, 2, 30); R(c, "#6e4526", 32, 10, 2, 30); for (let x = 0; x < 36; x += 4) { R(c, rn[(x / 4) % 2], x, 4, 4, 10); R(c, rn[(x / 4) % 2], x, 14, 4, 2); } R(c, "#ffffff55", 0, 4, 36, 1); R(c, "#0003", 0, 16, 36, 1);
      R(c, "#a9743f", 1, 28, 34, 12); R(c, "#c98e52", 1, 28, 34, 2); R(c, "#6e4526", 1, 38, 34, 2); R(c, "#8a5a35", 12, 30, 1, 8); R(c, "#8a5a35", 24, 30, 1, 8);
      if (i === 0) { for (const x of [5, 11, 17]) { R(c, "#d9342b", x, 24, 5, 4); R(c, "#ff7b6b", x, 24, 2, 1); } R(c, "#7fc060", 24, 23, 6, 5); R(c, "#a9dc84", 25, 23, 2, 1); R(c, "#ff9a2e", 31, 24, 3, 4); }
      if (i === 1) for (let k2 = 0; k2 < 6; k2++) { const x = 5 + k2 * 5; disk(c, x + 2, 26, 2, k2 % 3 === 0 ? "#d9342b" : k2 % 3 === 1 ? "#ffa52e" : "#e8d64a"); R(c, "#fff", x + 1, 25, 1, 1); }
      if (i === 2) { R(c, "#c98e3a", 5, 24, 11, 4); R(c, "#e0b062", 5, 24, 11, 1); disk(c, 23, 25, 3, "#d9902f"); R(c, "#a9743f", 23, 25, 1, 1); disk(c, 30, 25, 3, "#d9902f"); R(c, "#a9743f", 30, 25, 1, 1); }
      if (i === 3) { R(c, "#dbeaf2", 3, 26, 30, 2); for (const x of [6, 20]) { R(c, "#7da0b8", x, 23, 9, 3); R(c, "#7da0b8", x + 9, 22, 2, 5); R(c, "#2a1d14", x + 1, 24, 1, 1); R(c, "#bcd2e0", x + 2, 23, 5, 1); } }
      if (i === 4) for (let k2 = 0; k2 < 4; k2++) { const x = 4 + k2 * 8, col = ["#ff6b8b", "#ffd257", "#ffffff", "#b49bff"][k2]; R(c, "#8a5a35", x, 26, 6, 3); R(c, "#3f8a3a", x + 3, 20, 1, 6); R(c, col, x + 1, 18, 4, 3); R(c, "#ffb02e", x + 2, 19, 2, 1); }
      if (i === 5) { for (let k2 = 0; k2 < 6; k2++) R(c, ["#e0584f", "#e8a33d", "#2f8f6b", "#3f6fb5", "#d96aa8", "#f4f0e4"][k2], 4 + k2 * 5, 22, 4, 6); R(c, "#e8a33d", 8, 16, 6, 7); R(c, "#d96aa8", 24, 16, 6, 8); }
      if (i === 6) for (let k2 = 0; k2 < 4; k2++) { const x = 4 + k2 * 8; R(c, "#e0a02e", x, 23, 5, 5); R(c, "#ffd257", x, 23, 1, 5); R(c, "#6e4526", x, 22, 5, 1); }
      if (i === 7) for (let k2 = 0; k2 < 4; k2++) { const x = 4 + k2 * 8; R(c, "#c0653a", x, 22, 6, 6); R(c, "#a14d2a", x, 26, 6, 2); R(c, "#d98055", x, 22, 6, 1); R(c, "#2a1d14", x + 1, 22, 4, 1); } })), 18, 40, 17, 2);
    S.cesme = golge(kon(mk(36, 34, c => { R(c, "#8d877e", 2, 20, 32, 12); R(c, "#bdb7ad", 2, 18, 32, 3); R(c, "#4aa3d0", 4, 20, 28, 6); R(c, "#8fd6ee", 8, 21, 8, 1); R(c, "#837d74", 2, 30, 32, 2); R(c, "#bdb7ad", 14, 6, 8, 14); R(c, "#a8a198", 18, 6, 4, 14); R(c, "#bdb7ad", 9, 3, 18, 4); R(c, "#4aa3d0", 11, 3, 14, 2); R(c, "#d9534f", 16, 0, 4, 3); })), 18, 32, 16, 2);
    S.lamba = golge(kon(mk(10, 44, c => { R(c, "#2b3a34", 4, 10, 2, 32); R(c, "#2b3a34", 2, 40, 6, 3); R(c, "#3d5248", 4, 10, 1, 32); R(c, "#2b3a34", 1, 2, 8, 10); R(c, "#d9c88a", 2, 4, 6, 7); R(c, "#2b3a34", 0, 0, 10, 3); })), 5, 42, 4, 1);
    S.araba = golge(kon(mk(40, 30, c => { R(c, "#e8c777", 5, 4, 28, 8); R(c, "#d4ae5a", 8, 4, 2, 8); R(c, "#f6dd9a", 6, 2, 8, 3); R(c, "#a9743f", 3, 12, 32, 8); R(c, "#c98e52", 3, 12, 32, 2); R(c, "#6e4526", 3, 19, 32, 2); R(c, "#6e4526", 33, 15, 7, 2); for (const wx of [10, 28]) { disk(c, wx, 22, 6, "#4f351d"); disk(c, wx, 22, 4, "#8a5a35"); R(c, "#4f351d", wx - 4, 22, 9, 1); R(c, "#4f351d", wx, 18, 1, 9); disk(c, wx, 22, 1, "#d9b07a"); } })), 20, 28, 17, 2);
    S.saman = golge(kon(mk(26, 26, c => { for (let y = 0; y < 24; y++) { const w = 4 + Math.round(y * .85); R(c, y % 3 ? "#e8c777" : "#d4ae5a", 13 - (w >> 1), y + 2, w, 1); } R(c, "#f6dd9a", 11, 3, 2, 5); R(c, "#e8c777", 9, 0, 1, 4); R(c, "#e8c777", 15, 1, 1, 4); R(c, "#a98a3e", 3, 24, 20, 1); })), 13, 24, 11, 2);
    S.balya = golge(kon(mk(20, 16, c => { R(c, "#e8c777", 1, 3, 18, 11); R(c, "#f6dd9a", 1, 3, 18, 2); R(c, "#d4ae5a", 1, 12, 18, 2); R(c, "#a98a3e", 6, 3, 1, 11); R(c, "#a98a3e", 13, 3, 1, 11); R(c, "#d4ae5a", 3, 7, 3, 1); R(c, "#d4ae5a", 15, 8, 3, 1); R(c, "#e8c777", 4, 1, 1, 3); R(c, "#e8c777", 12, 1, 1, 3); })), 10, 14, 9, 2);
    S.kovan = golge(kon(mk(14, 18, c => { R(c, "#6e4526", 1, 1, 12, 3); R(c, "#e0b24a", 2, 4, 10, 4); R(c, "#f4f0e4", 2, 8, 10, 6); R(c, "#d9d2bf", 2, 11, 10, 1); R(c, "#2a1d14", 5, 12, 4, 2); R(c, "#6e4526", 3, 14, 2, 4); R(c, "#6e4526", 9, 14, 2, 4); })), 7, 16, 6, 1);
    S.odun = golge(kon(mk(24, 14, c => { for (let r = 0; r < 3; r++) for (let x = 0; x < 3 + (2 - r) * 0; x++) { R(c, r % 2 ? "#8a5a35" : "#a9743f", 1 + x * 7 + (r % 2) * 3, 2 + r * 4, 7, 4); disk(c, 3 + x * 7 + (r % 2) * 3, 4 + r * 4, 2, "#d9b07a"); } R(c, "#6e4526", 1, 12, 22, 1); })), 12, 12, 10, 2);
    S.posta = golge(kon(mk(8, 18, c => { R(c, "#6e4526", 3, 8, 2, 10); R(c, "#4a7fd6", 0, 2, 8, 6); R(c, "#6fa0e8", 0, 2, 8, 1); R(c, "#d9534f", 6, 0, 2, 3); R(c, "#2a1d14", 2, 5, 4, 1); })), 4, 16, 4, 1);
    S.kasa = golge(kon(mk(20, 16, c => { R(c, "#a9743f", 1, 4, 18, 11); R(c, "#c98e52", 1, 4, 18, 2); R(c, "#6e4526", 1, 9, 18, 1); R(c, "#6e4526", 1, 14, 18, 1); R(c, "#d9342b", 4, 1, 4, 4); R(c, "#7fc060", 10, 1, 5, 4); R(c, "#ffa52e", 15, 2, 3, 3); })), 10, 14, 9, 2);
    S.cardak = golge(kon(mk(42, 46, c => { for (let y = 0; y < 13; y++) { const w = 6 + y * 3; R(c, y % 4 === 3 ? "#963a34" : "#b8473e", 21 - (w >> 1), y + 2, w, 1); } R(c, "#ffffff44", 14, 4, 6, 1); R(c, "#963a34", 2, 14, 38, 2); R(c, "#6e4526", 5, 16, 3, 28); R(c, "#6e4526", 34, 16, 3, 28); R(c, "#8a5a35", 5, 32, 32, 2); R(c, "#a9743f", 10, 36, 22, 4); R(c, "#6e4526", 11, 40, 2, 3); R(c, "#6e4526", 29, 40, 2, 3); R(c, "#ffd257", 20, 16, 2, 4); R(c, "#bdb7ad", 3, 43, 36, 3); })), 21, 44, 18, 2);
    S.degirmen = golge(kon(mk(56, 84, c => { for (let y = 30; y < 82; y++) { const w = 22 + Math.round((y - 30) * .38); R(c, (y % 6 < 1) ? "#b9b2a0" : "#d9d2bf", 28 - (w >> 1), y, w, 1); } for (let y = 32; y < 80; y += 6) for (let x = 14 + ((y / 6 | 0) % 2) * 5; x < 44; x += 10) R(c, "#b9b2a0", x, y, 1, 6); for (let y = 16; y < 31; y++) { const w = 6 + (y - 16) * 2; R(c, y % 4 === 0 ? "#963a34" : "#b8473e", 28 - (w >> 1), y, w, 1); } R(c, "#6e4526", 24, 66, 8, 16); R(c, "#8a5a35", 25, 67, 6, 15); R(c, "#4a3320", 24, 66, 8, 1); R(c, "#a9dff2", 25, 46, 6, 8); R(c, "#4a3320", 28, 46, 1, 8); R(c, "#8d877e", 10, 80, 36, 4); R(c, "#4f351d", 26, 26, 4, 4); })), 28, 82, 20, 3);
    S.pervane = []; for (let j = 0; j < 8; j++) S.pervane.push(kon(mk(52, 52, c => { const a0 = j * Math.PI / 16; for (let b = 0; b < 4; b++) { const an = a0 + b * Math.PI / 2, cs = Math.cos(an), sn = Math.sin(an); for (let r = 4; r < 25; r++) { const px = Math.round(26 + cs * r), py = Math.round(26 + sn * r); R(c, "#6e4526", px - 1, py - 1, 2, 2); if (r > 8) for (let w = 2; w <= 4; w++) R(c, (r + w) % 4 ? "#f4f0e4" : "#d9d2bf", Math.round(26 + cs * r - sn * w), Math.round(26 + sn * r + cs * w), 2, 2); } } disk(c, 26, 26, 3, "#4f351d"); })));
    const hv = (w, h, f) => { const r = [0, 1].map(fr => kon(mk(w, h, c => f(c, fr)), [38, 24, 44])); r.forEach(g => golge(g, w >> 1, h - 1, w / 2 - 2, 1)); return [r, r.map(flipC)]; };
    S.hv = { tavuk: hv(14, 13, (c, f) => { R(c, "#e8e4d8", 0, 4, 4, 4); R(c, "#fbf9f2", 3, 5, 8, 5); R(c, "#e8e4d8", 4, 8, 6, 1); R(c, "#fbf9f2", f ? 9 : 8, f ? 5 : 2, 4, 4); R(c, "#d9342b", f ? 10 : 9, f ? 4 : 1, 3, 2); R(c, "#ffb02e", f ? 12 : 11, f ? 7 : 4, 2, 1); R(c, "#2a1d14", f ? 11 : 10, f ? 6 : 3, 1, 1); R(c, "#ffb02e", 5, 10, 1, 2); R(c, "#ffb02e", 8, 10, 1, 2); }),
      inek: hv(30, 22, (c, f) => { R(c, "#fbf9f2", 4, 5, 18, 10); R(c, "#2a2a30", 7, 6, 5, 5); R(c, "#2a2a30", 15, 9, 5, 5); R(c, "#fbf9f2", 21, 3, 7, 8); R(c, "#e8a0a0", 25, 7, 4, 4); R(c, "#e8dcb0", 21, 1, 1, 3); R(c, "#e8dcb0", 26, 1, 1, 3); R(c, "#2a2a30", 23, 5, 1, 1); R(c, "#2a2a30", 21, 3, 2, 2); R(c, "#fbf9f2", 2, 5, 2, 8); R(c, "#2a2a30", 2, 12, 2, 2); R(c, "#e8a0a0", 12, 15, 4, 2); for (const [x, l] of [[5, f], [9, 1 - f], [16, 1 - f], [20, f]]) { R(c, "#fbf9f2", x, 15, 3, 5 - l); R(c, "#2a2a30", x, 19 - l, 3, 1); } }),
      koyun: hv(22, 17, (c, f) => { disk(c, 9, 8, 6, "#f4f0e4"); disk(c, 5, 7, 4, "#e8e4d8"); disk(c, 12, 6, 4, "#fbf9f2"); R(c, "#4a4048", 15, 6, 6, 6); R(c, "#2a1d14", 19, 8, 1, 1); R(c, "#4a4048", 14, 4, 2, 3); R(c, "#4a4048", 5, 13, 2, 4 - f); R(c, "#4a4048", 12, 13, 2, 3 + f); }) };
  };
  const yeniYap4 = () => {
    S.sezlong = golge(kon(mk(42, 26, c => { R(c, "#5b3d22", 6, 21, 3, 4); R(c, "#5b3d22", 33, 21, 3, 4); R(c, "#6e4526", 2, 12, 38, 10); R(c, "#a9743f", 3, 12, 36, 2); R(c, "#4a3018", 3, 20, 36, 2);
      for (let x = 5; x < 37; x += 3) { const b = ((x - 5) / 3 | 0) % 2; R(c, b ? "#3f6fb5" : "#f4f0e4", x, 10, 3, 10); R(c, b ? "#335b97" : "#d9d2c0", x, 18, 3, 2); }
      for (let x = 5; x < 18; x += 3) { const b = ((x - 5) / 3 | 0) % 2; R(c, b ? "#4a7fd6" : "#fffaf0", x, 6, 3, 5); } R(c, "#fffaf0", 6, 7, 9, 3); R(c, "#d9d2c0", 6, 9, 9, 1); R(c, "#6e4526", 17, 10, 1, 8); })), 21, 24, 17);
    S.hamak = golge(kon(mk(64, 34, c => { R(c, "#6e4526", 3, 4, 4, 28); R(c, "#8a5a35", 3, 4, 1, 28); R(c, "#6e4526", 57, 4, 4, 28); R(c, "#8a5a35", 57, 4, 1, 28); R(c, "#4a3018", 1, 2, 8, 3); R(c, "#4a3018", 55, 2, 8, 3);
      for (let i = 0; i < 6; i++) { R(c, "#d9c9a0", 6 + i, 5 + Math.round(i * .9), 1, 1); R(c, "#d9c9a0", 57 - i, 5 + Math.round(i * .9), 1, 1); }
      for (let x = 7; x < 57; x++) { const yy = 10 + Math.round(11 * Math.sin(Math.PI * (x - 7) / 50)); R(c, (x >> 2) % 2 ? "#e0584f" : "#f4f0e4", x, yy, 1, 5); R(c, "#b8473e", x, yy + 5, 1, 1); } })), 32, 32, 24);
    S.bar = golge(kon(mk(80, 72, c => { for (let r = 0; r < 26; r++) { const hw = 24 + Math.round(r * 1.05); R(c, r % 4 < 2 ? "#c9a85a" : "#b8943f", 40 - hw, 4 + r, hw * 2, 1); if (r % 4 === 0) R(c, "#e0c377", 40 - hw, 4 + r, hw * 2, 1); }
      for (let x = 12; x < 68; x += 3) R(c, "#a98a3e", x, 30, 2, 3 + (x % 2)); for (let x = 10; x < 70; x += 8) { R(c, "#e0584f", x, 34, 4, 5); R(c, "#f4f0e4", x + 4, 34, 4, 5); }
      R(c, "#6e4526", 6, 34, 4, 38); R(c, "#6e4526", 70, 34, 4, 38); R(c, "#8a5a35", 6, 34, 1, 38); R(c, "#3a2412", 30, 40, 20, 9); R(c, "#c98f4f", 31, 41, 18, 7); c.fillStyle = "#3a2412"; c.font = "bold 8px monospace"; c.textAlign = "center"; c.fillText("BÜFE", 40, 47);
      R(c, "#a9743f", 4, 56, 72, 16); R(c, "#c98e52", 4, 56, 72, 3); R(c, "#6e4526", 4, 68, 72, 4); for (let x = 10; x < 76; x += 8) R(c, "#8a5a35", x, 59, 1, 9);
      [["#4aa3d0", 16], ["#e8a33d", 25], ["#6fbf4a", 34], ["#d96aa8", 54], ["#e0584f", 63]].forEach(([col, x]) => { R(c, col, x, 49, 4, 7); R(c, "#f4f0e4", x + 1, 46, 2, 3); R(c, "#ffffff55", x, 50, 1, 5); }); R(c, "#ffd257", 44, 52, 5, 4); R(c, "#fff3b0", 44, 52, 5, 1); })), 40, 70, 34);
    S.fileV = golge(kon(mk(84, 42, c => {
      R(c, "#f4f0e4", 3, 3, 5, 36); R(c, "#d9d2c0", 5, 3, 2, 36); R(c, "#f4f0e4", 76, 3, 5, 36); R(c, "#d9d2c0", 78, 3, 2, 36);
      R(c, "#d9534f", 3, 3, 5, 4); R(c, "#d9534f", 76, 3, 5, 4); R(c, "#ffe08a", 8, 4, 68, 3); R(c, "#fbf9f2", 8, 7, 68, 2);
      R(c, "#d9d2c0", 8, 9, 68, 1); for (let x = 10; x < 76; x += 5) R(c, "#7a817d", x, 10, 1, 23); for (let y = 12; y < 34; y += 5) R(c, "#7a817d", 8, y, 68, 1);
      R(c, "#6e4526", 1, 38, 9, 3); R(c, "#6e4526", 74, 38, 9, 3); R(c, "#a9743f", 3, 36, 5, 2); R(c, "#a9743f", 76, 36, 5, 2);
      R(c, "#ffffff", 16, 7, 1, 2); R(c, "#ffffff", 67, 7, 1, 2);
    })), 42, 40, 36);
    S.sorf = golge(kon(mk(14, 40, c => { for (let y = 0; y < 38; y++) { const hw = Math.round(5.5 * Math.sqrt(1 - Math.pow((y - 19) / 19.5, 2))); R(c, y % 12 < 6 ? "#3fb5c9" : "#f4f0e4", 7 - hw, y, hw * 2, 1); R(c, "#e0584f", 6, y, 2, 1); } R(c, "#2b6f7a", 6, 33, 2, 4); R(c, "#0000002a", 7, 2, 4, 30); })), 7, 38, 6);
    S.kale = golge(kon(mk(26, 22, c => { R(c, "#e6c984", 2, 11, 22, 9); R(c, "#d2b46c", 2, 17, 22, 3); R(c, "#e6c984", 2, 5, 7, 8); R(c, "#e6c984", 17, 5, 7, 8); R(c, "#e6c984", 9, 8, 8, 6); for (const x of [2, 5, 17, 20]) R(c, "#c9a85a", x, 3, 2, 3); R(c, "#6e4526", 12, 1, 1, 8); R(c, "#d9534f", 13, 1, 5, 3); R(c, "#6e4526", 11, 14, 4, 6); })), 13, 20, 11);
  };
  const yeniYap3 = () => {
    const tri = (c, cx, y0, hh, ww, a, b, sn, sc, sd) => { for (let r = 0; r < hh; r++) { const hw = Math.round((r + 1) / hh * ww / 2), o = sn && r < sn; R(c, o ? sc : a, cx - hw, y0 + r, hw * 2 + 1, 1); R(c, o ? sd : b, cx + ((hw / 3) | 0), y0 + r, hw - ((hw / 3) | 0) + 1, 1); } };
    const ell = (c, cx, cy, rx, ry, col) => { for (let r = -ry; r <= ry; r++) { const w = Math.round(rx * Math.sqrt(1 - (r / ry) * (r / ry))); R(c, col, cx - w, cy + r, w * 2, 1); } };
    S.cam = golge(kon(mk(34, 58, c => { R(c, "#5b3d22", 14, 46, 6, 10); R(c, "#46301a", 14, 46, 2, 10); tri(c, 17, 2, 18, 20, "#3a7d44", "#2b6035"); tri(c, 17, 14, 20, 28, "#357540", "#27582f"); tri(c, 17, 28, 20, 32, "#2f6b3a", "#245530"); R(c, "#7fc07a", 16, 4, 1, 3); R(c, "#7fc07a", 11, 20, 2, 1); R(c, "#7fc07a", 9, 33, 2, 1); })), 17, 56, 9);
    S.dag = mk(120, 90, c => { tri(c, 36, 4, 86, 78, "#8f8c87", "#6e6b68", 26, "#f2f5f8", "#cfd8e2"); tri(c, 82, 26, 64, 64, "#999690", "#76736f", 18, "#f2f5f8", "#cfd8e2"); tri(c, 106, 48, 42, 30, "#8a8782", "#6b6865", 0); R(c, "#5d5b5c", 30, 40, 3, 14); R(c, "#5d5b5c", 76, 54, 3, 12); R(c, "#a9a6a0", 40, 58, 8, 2); });
    S.palm = golge(kon(mk(38, 62, c => { for (let i = 0; i < 12; i++) R(c, i % 3 ? "#8a6a42" : "#6e4f2c", 17 + Math.round(Math.sin(i * .28) * 3 + i * .15), 58 - i * 4, 4, 4); [-.15, .5, 1.2, 1.95, 2.7, 3.3].forEach(a => { for (let t = 0; t < 15; t++) { const x = 21 + Math.cos(a) * t, y = 12 + Math.sin(a) * t * .5 + t * t * .04; R(c, t % 2 ? "#3f9a45" : "#4fb255", x, y, 3, 2); } }); R(c, "#6e4526", 19, 15, 3, 3); R(c, "#6e4526", 23, 15, 3, 3); })), 19, 60, 8);
    S.kaya = golge(kon(mk(24, 18, c => { R(c, "#8a8782", 2, 7, 20, 9); R(c, "#8a8782", 5, 3, 13, 5); R(c, "#a9a6a0", 5, 3, 13, 2); R(c, "#a9a6a0", 3, 8, 4, 3); R(c, "#6b6865", 3, 14, 19, 2); R(c, "#6b6865", 17, 8, 5, 7); })), 12, 16, 9);
    S.bcesme = golge(kon(mk(80, 68, c => { ell(c, 40, 52, 38, 15, "#8d877e"); ell(c, 40, 49, 38, 15, "#bdb7ad"); ell(c, 40, 50, 34, 12, "#d3cec4"); ell(c, 40, 50, 31, 10, "#3b8dbd"); ell(c, 40, 49, 31, 9, "#4aa3d0"); R(c, "#8fd6ee", 22, 47, 10, 1); R(c, "#8fd6ee", 50, 52, 12, 1); R(c, "#a8a198", 33, 26, 14, 24); R(c, "#8c867d", 42, 26, 5, 24); R(c, "#d3cec4", 33, 26, 2, 24); ell(c, 40, 27, 17, 5, "#bdb7ad"); ell(c, 40, 27, 14, 3, "#4aa3d0"); R(c, "#a8a198", 37, 9, 6, 18); R(c, "#d3cec4", 37, 9, 1, 18); ell(c, 40, 8, 6, 3, "#bdb7ad"); R(c, "#ffd257", 39, 2, 2, 4); })), 40, 66, 36);
    S.semsiye = golge(kon(mk(30, 36, c => { R(c, "#8a5a35", 14, 12, 2, 22); for (let x = -13; x <= 13; x++) { const h = Math.round(10 * Math.sqrt(1 - (x / 13) * (x / 13))); R(c, Math.floor((x + 13) / 4) % 2 ? "#f4f0e4" : "#d9534f", 15 + x, 12 - h, 1, h); } R(c, "#a83a36", 2, 12, 26, 1); })), 15, 34, 7);
    S.sezlong = kon(mk(30, 16, c => { R(c, "#8a5a35", 3, 11, 2, 3); R(c, "#8a5a35", 25, 11, 2, 3); R(c, "#f4f0e4", 4, 7, 22, 4); for (let i = 0; i < 4; i++) R(c, "#3f6fb5", 6 + i * 5, 7, 2, 4); R(c, "#f4f0e4", 2, 2, 8, 6); R(c, "#3f6fb5", 4, 3, 2, 4); }));
    S.tekne = kon(mk(46, 24, c => { R(c, "#6e4526", 3, 12, 40, 8); R(c, "#8a5a35", 1, 8, 44, 6); R(c, "#a9743f", 1, 8, 44, 1); R(c, "#d9534f", 3, 12, 40, 2); R(c, "#f4f0e4", 14, 2, 14, 7); R(c, "#3f6fb5", 16, 4, 4, 3); R(c, "#6e4526", 4, 18, 36, 2); R(c, "#3b2a18", 22, 0, 2, 4); }));
    S.yelken = kon(mk(46, 66, c => { R(c, "#6e4526", 3, 54, 40, 8); R(c, "#8a5a35", 1, 50, 44, 6); R(c, "#a9743f", 1, 50, 44, 1); R(c, "#3f6fb5", 3, 55, 40, 2); R(c, "#6e4526", 22, 4, 2, 48); for (let r = 0; r < 42; r++) { R(c, "#f4f0e4", 24, 6 + r, Math.round(r * .5) + 1, 1); R(c, "#d9d2c0", 24, 6 + r, 2, 1); } for (let r = 0; r < 30; r++) R(c, "#e8e1d0", 21 - Math.round(r * .5), 14 + r, Math.round(r * .5) + 1, 1); R(c, "#d9534f", 24, 2, 8, 4); }));
    S.denfener = golge(kon(mk(30, 100, c => { for (let y = 0; y < 66; y++) { const w = 12 + Math.round(y * .09), x = 15 - (w >> 1); R(c, ((y / 11) | 0) % 2 ? "#f4f0e4" : "#d9534f", x, 30 + y, w, 1); R(c, "#00000022", x + w - 3, 30 + y, 3, 1); } R(c, "#5a4a42", 4, 26, 22, 4); R(c, "#3d3a3a", 4, 24, 22, 2); R(c, "#ffe08a", 9, 11, 12, 13); R(c, "#fff7c8", 11, 13, 3, 8); R(c, "#3d3a3a", 9, 11, 12, 1); R(c, "#d9534f", 7, 5, 16, 6); R(c, "#a83a36", 11, 1, 8, 5); R(c, "#8c867d", 4, 94, 22, 4); R(c, "#a8a198", 6, 90, 18, 5); R(c, "#2b3a34", 12, 82, 6, 12); })), 15, 98, 12);
    S.yurt = golge(kon(mk(176, 112, c => { R(c, "#b07a45", 8, 56, 160, 46); for (let y = 58; y < 100; y += 6) { R(c, "#8f6030", 8, y, 160, 1); R(c, "#c48b52", 8, y + 1, 160, 1); } R(c, "#8c867d", 6, 98, 164, 8); R(c, "#a8a198", 6, 98, 164, 2);
      for (let r = 0; r < 46; r++) { const hw = Math.min(88, 52 + Math.round(r * 1.1)); R(c, (r / 4 | 0) % 2 ? "#8a4f3a" : "#7a4332", 88 - hw, 12 + r, hw * 2, 1); if (r % 4 === 0) R(c, "#a65f47", 88 - hw, 12 + r, hw * 2, 1); }
      R(c, "#5b3425", 36, 10, 104, 3); R(c, "#6e6b68", 122, 2, 12, 22); R(c, "#8c8984", 122, 2, 3, 22); R(c, "#4a4846", 120, 0, 16, 3);
      for (const dx of [46, 118]) { R(c, "#7a4332", dx, 30, 22, 14); R(c, "#5b3425", dx, 28, 22, 3); R(c, "#f4f0e4", dx + 4, 33, 14, 10); R(c, "#9fd6ee", dx + 6, 35, 10, 7); R(c, "#f4f0e4", dx + 10, 35, 2, 7); }
      for (const wx of [20, 48, 112, 140]) { R(c, "#5b3d22", wx - 1, 66, 20, 20); R(c, "#f4f0e4", wx + 1, 68, 16, 16); R(c, "#9fd6ee", wx + 3, 70, 12, 12); R(c, "#f4f0e4", wx + 8, 70, 2, 12); R(c, "#f4f0e4", wx + 3, 75, 12, 2); R(c, "#4f9c4a", wx - 1, 86, 20, 4); R(c, "#ff6b8b", wx + 2, 85, 2, 2); R(c, "#ffd257", wx + 8, 85, 2, 2); R(c, "#ff6b8b", wx + 13, 85, 2, 2); }
      R(c, "#3a2412", 74, 68, 28, 36); R(c, "#5b3d22", 76, 70, 11, 34); R(c, "#5b3d22", 89, 70, 11, 34); R(c, "#ffd257", 84, 88, 2, 3); R(c, "#ffd257", 90, 88, 2, 3); R(c, "#bdb7ad", 70, 102, 36, 4);
      R(c, "#3a2412", 62, 48, 52, 15); R(c, "#c98f4f", 64, 50, 48, 11); R(c, "#e0a85f", 64, 50, 48, 1); R(c, "#3a2412", 70, 44, 2, 5); R(c, "#3a2412", 104, 44, 2, 5); c.fillStyle = "#3a2412"; c.font = "bold 9px monospace"; c.textAlign = "center"; c.fillText("KONUKEVİ", 88, 59); })), 88, 108, 84, 5);
    S.arsa = golge(kon(mk(28, 36, c => { R(c, "#6e4526", 12, 14, 4, 20); R(c, "#c98f4f", 1, 2, 26, 15); R(c, "#e0a85f", 1, 2, 26, 2); R(c, "#6e4526", 1, 15, 26, 2); R(c, "#2f8f6b", 12, 5, 4, 9); R(c, "#2f8f6b", 9, 8, 10, 3); })), 14, 34, 7);
    S.arsaD = golge(kon(mk(28, 36, c => { R(c, "#6e4526", 12, 14, 4, 20); R(c, "#c98f4f", 1, 2, 26, 15); R(c, "#e0a85f", 1, 2, 26, 2); R(c, "#6e4526", 1, 15, 26, 2); R(c, "#b8473e", 8, 4, 12, 4); R(c, "#f4f0e4", 9, 8, 10, 6); R(c, "#6c3df4", 13, 10, 3, 4); })), 14, 34, 7);
    S.kazik = mk(8, 16, c => { R(c, "#6e4526", 3, 4, 2, 11); R(c, "#d9534f", 1, 0, 6, 4); R(c, "#f4f0e4", 1, 0, 6, 1); });
    S.varil = golge(kon(mk(14, 18, c => { R(c, "#8a5a35", 1, 2, 12, 14); R(c, "#a9743f", 1, 2, 12, 2); R(c, "#4f351d", 1, 6, 12, 1); R(c, "#4f351d", 1, 12, 12, 1); R(c, "#6e4526", 9, 3, 3, 13); })), 7, 17, 6);
    S.agi = mk(20, 12, c => { R(c, "#6e4526", 0, 4, 20, 1); R(c, "#b9a77a", 2, 5, 16, 1); R(c, "#b9a77a", 4, 7, 12, 1); R(c, "#b9a77a", 7, 9, 6, 1); });
  };
  const yeniYap2 = () => { const q = rng(11);
    S.cinar = golge(kon(mk(76, 88, c => { R(c, "#8a7a62", 31, 46, 14, 38); R(c, "#a89a82", 33, 48, 4, 30); R(c, "#6e6250", 41, 48, 3, 34); R(c, "#8a7a62", 27, 80, 22, 5); R(c, "#6e6250", 27, 83, 22, 2); R(c, "#8a7a62", 22, 66, 9, 3); R(c, "#8a7a62", 45, 62, 10, 3);
      disk(c, 38, 32, 30, "#2c6b34"); disk(c, 18, 42, 16, "#2c6b34"); disk(c, 58, 42, 16, "#2c6b34"); disk(c, 36, 28, 26, "#3f8a3a"); disk(c, 20, 38, 12, "#3f8a3a"); disk(c, 56, 36, 12, "#3f8a3a"); disk(c, 32, 22, 15, "#58a846"); disk(c, 48, 26, 10, "#58a846"); disk(c, 26, 18, 6, "#86d066");
      for (let i = 0; i < 40; i++) { const a = 8 + q() * 60, b = 6 + q() * 44; if (Math.hypot(a - 38, b - 32) < 28) R(c, q() < .5 ? "#2c6b34" : "#8fd468", a, b, 2, 1); } })), 38, 86, 24, 4);
    S.masa = golge(kon(mk(34, 26, c => { R(c, "#6e4526", 8, 14, 2, 9); R(c, "#6e4526", 24, 14, 2, 9); R(c, "#c98e52", 4, 8, 26, 4); R(c, "#a9743f", 4, 12, 26, 2); R(c, "#6e4526", 14, 9, 8, 2); R(c, "#f4f0e4", 15, 8, 2, 1); R(c, "#2a1d14", 18, 8, 2, 1);
      for (const x of [8, 24]) { R(c, "#d9534f", x, 4, 3, 4); R(c, "#fff", x, 4, 3, 1); R(c, "#e8e4d8", x - 1, 8, 5, 1); } R(c, "#8a5a35", 0, 16, 6, 3); R(c, "#6e4526", 1, 19, 1, 5); R(c, "#6e4526", 4, 19, 1, 5); R(c, "#8a5a35", 28, 16, 6, 3); R(c, "#6e4526", 29, 19, 1, 5); R(c, "#6e4526", 32, 19, 1, 5); })), 17, 24, 15, 2);
    S.salincak = golge(kon(mk(32, 36, c => { R(c, "#6e4526", 3, 4, 26, 3); R(c, "#8a5a35", 3, 4, 26, 1); R(c, "#6e4526", 3, 6, 3, 28); R(c, "#6e4526", 26, 6, 3, 28); R(c, "#4f351d", 5, 14, 2, 1); R(c, "#8a8478", 11, 7, 1, 18); R(c, "#8a8478", 20, 7, 1, 18); R(c, "#d9534f", 10, 25, 12, 3); R(c, "#a83a36", 10, 27, 12, 1); })), 16, 34, 14, 2);
    S.kaydirak = golge(kon(mk(32, 34, c => { R(c, "#6e4526", 3, 6, 2, 28); R(c, "#6e4526", 10, 6, 2, 28); R(c, "#d9a441", 1, 4, 12, 3); R(c, "#e8c777", 1, 4, 12, 1); for (let y = 10; y < 32; y += 4) R(c, "#8a5a35", 3, y, 9, 1); for (let i = 0; i < 18; i++) { R(c, "#4a7fd6", 13 + i, 7 + Math.round(i * 1.3), 3, 2); R(c, "#7fa6ee", 13 + i, 7 + Math.round(i * 1.3), 3, 1); } R(c, "#335b97", 28, 31, 4, 2); })), 16, 32, 14, 2);
    S.tahterevalli = golge(kon(mk(36, 18, c => { for (let x = 2; x < 34; x++) { const y = 8 - Math.round((x - 18) * .2); R(c, x % 8 < 1 ? "#a9743f" : "#c98e52", x, y, 1, 3); } R(c, "#6e4526", 15, 10, 6, 7); R(c, "#d9534f", 3, 6, 2, 3); R(c, "#d9534f", 31, 11, 2, 3); })), 18, 16, 14, 2);
    S.sandal = kon(mk(36, 16, c => { R(c, "#8a5a35", 3, 8, 30, 4); R(c, "#a9743f", 1, 5, 34, 4); R(c, "#6e4526", 4, 11, 28, 2); R(c, "#d9534f", 2, 7, 32, 1); R(c, "#8a5a35", 0, 4, 3, 3); R(c, "#8a5a35", 33, 4, 3, 3); R(c, "#c98e52", 10, 1, 1, 8); R(c, "#c98e52", 24, 1, 1, 8); R(c, "#e8c777", 9, 0, 3, 2); R(c, "#e8c777", 23, 0, 3, 2); R(c, "#4aa3d0", 4, 13, 28, 1); }));
    for (let v = 0; v < 2; v++) S["cadir" + v] = golge(kon(mk(44, 34, c => { const a = v ? "#2f8f6b" : "#e8963c", b = v ? "#237256" : "#c97a2a", l = v ? "#5bbf94" : "#f4b868";
      for (let y = 0; y < 28; y++) { const w = 4 + Math.round(y * 1.4); R(c, y % 6 < 3 ? a : b, 22 - (w >> 1), y + 3, w, 1); } for (let y = 6; y < 28; y++) { const w = Math.round((y - 6) * .7); R(c, "#2e211a", 22 - (w >> 1), y + 3, w, 1); } R(c, l, 21, 3, 2, 8); R(c, "#6e4526", 22, 0, 1, 5); R(c, "#d9534f", 23, 0, 4, 2); R(c, "#6e4526", 1, 30, 3, 2); R(c, "#6e4526", 40, 30, 3, 2); })), 22, 32, 20, 2);
    S.ates = golge(kon(mk(22, 20, c => { for (const [x, y] of [[2, 12], [6, 15], [11, 16], [16, 15], [19, 12], [4, 9], [17, 9]]) { R(c, "#8d877e", x, y, 4, 3); R(c, "#bdb7ad", x, y, 4, 1); } R(c, "#4f351d", 5, 11, 12, 3); R(c, "#6e4526", 6, 10, 10, 2); R(c, "#2a1d14", 7, 13, 8, 2); })), 11, 17, 10, 2);
    S.kutuk = golge(kon(mk(28, 12, c => { R(c, "#8a5a35", 3, 3, 22, 7); R(c, "#a9743f", 3, 3, 22, 1); R(c, "#6e4526", 3, 9, 22, 1); disk(c, 4, 6, 3, "#d9b07a"); R(c, "#a9743f", 3, 5, 2, 1); disk(c, 24, 6, 3, "#8a5a35"); })), 14, 10, 12, 2); };
  // ---------- Dünya durumu, girdi ----------
  let hazir = false, zaman = .42, dlg = null, yakin = null, parcacik = [], son = performance.now(), raf, ayakT = 0, basladi = false, dur = true, bildirim = 0;
  const tus = {}, joy = { x: 0, y: 0 };
  const ui = () => { kok.classList.toggle("oy", basladi && !dur); kok.classList.toggle("dl", !!dlg); };
  const bil = m => { kok.querySelector(".mh-t")?.remove(); const e = document.createElement("div"); e.className = "mh-t"; e.textContent = m; kok.append(e); setTimeout(() => e.remove(), 2400); };
  const kar = () => Math.max(0, Math.min(1, 1 - (.5 - .5 * Math.cos(zaman * 6.2832)) * 1.35)); getD = kar;
  const YER = [{ n: "Konukevi", z: "köy", r: [12, 12, 28, 27] }, { n: "Pazar Yeri", z: "pazar", r: [62, 29, 77, 37] }, { n: "Köy Okulu", z: "köy", r: [61, 15, 76, 28] }, { n: "Cami Avlusu", z: "cami", r: [50, 15, 60, 24] }, { n: "Kahvehane", z: "köy", r: [37, 16, 49, 24] }, { n: "Çiftlik", z: "çiftlik", r: [77, 18, 87, 37] }, { n: "Yel Değirmeni", z: "çiftlik", r: [68, 41, 79, 48] }, { n: "Meydan", z: "köy", r: [42, 33, 55, 44] }, { n: "Göl İskelesi", z: "göl", r: [26, 23, 40, 34] }, { n: "Güney Gölü", z: "göl", r: [70, 53, 87, 66] }, { n: "Kamp Alanı", z: "kamp", r: [22, 49, 34, 59] }, { n: "Çiçek Tarlası", z: "köy", r: [55, 53, 71, 64] }, { n: "Sebze Bahçeleri", z: "köy", r: [9, 39, 21, 56] }, { n: "Orman", z: "orman", r: [17, 45, 41, 63] }, { n: "Karanlık Yol", z: "orman", r: [96, 0, 127, 75] }, { n: "Çeşme Meydanı", z: "köy", r: [54, 124, 74, 142] }, { n: "Liman", z: "sahil", r: [54, 170, 78, 191] }, { n: "Deniz Feneri", z: "sahil", r: [96, 102, 108, 116] }, { n: "Nehir Kenarı", z: "göl", r: [8, 89, 21, 180] }, { n: "Çam Ormanı", z: "orman", r: [0, 97, 21, 191] }, { n: "Dağ Eteği", z: "orman", r: [0, 80, 127, 96] }, { n: "Arsalar Mahallesi", z: "köy", r: [22, 97, 105, 169] }, { n: "Güney Sahili", z: "sahil", r: [0, 176, 127, 191] }, { n: "Sahil", z: "sahil", r: [100, 80, 127, 191] }], DEF = { n: "Salvea Mahallesi", z: "köy" }, DEFB = { n: "Yeni Diyar", z: "köy" }; let sonYer = null;
  YER.push({ n: "Piknik Çayırı", z: "köy", r: [12, 68, 48, 75] }, { n: "Seyir Tepesi", z: "köy", r: [38, 0, 58, 7] });
  const yer = () => { const tx = p.x / T, ty = p.y / T; return YER.find(a => tx >= a.r[0] && tx <= a.r[2] && ty >= a.r[1] && ty <= a.r[3]) || (ty >= 80 ? DEFB : DEF); }; getZ = () => yer().z;
  const karan = () => { const tx = p.x / T, ty = p.y / T; let v = 0; if (ty < VH) v = (tx - 98) / 26; else if (ty >= 80) v = (22 - tx) / 20; return Math.max(0, Math.min(1, v)); };
  const karart = (t, ox, oy, pxq, pyq) => { const k2 = karan(); if (!(k2 > .01)) return; if (k2 > .3) for (const g of gozler) { const X = g.x + ox, Y = g.y + oy; if (X < -8 || X > W + 8 || Y < -8 || Y > H + 8) continue; if (Math.sin(t * .9 + g.ph) > -.6) { R(c, "#ffd257", X, Y, 2, 2); R(c, "#ffd257", X + 5, Y, 2, 2); } } const cx = pxq + ox, cy = pyq - 10 + oy, r0 = 26 + (1 - k2) * 260, gr = c.createRadialGradient(cx, cy, r0 * .3, cx, cy, r0 + 40); gr.addColorStop(0, "rgba(2,3,10,0)"); gr.addColorStop(1, `rgba(2,3,10,${Math.min(.97, k2 * 1.25)})`); c.fillStyle = gr; c.fillRect(0, 0, W, H); };
  let geciste = false, otur = null, yat = null;
  const kalk = () => { if (!otur) return; const o = otur; o.n.occ[o.s] = 0; otur = null; let ok = 0; for (const [dx, dy] of [[0, 10], [-16, 2], [16, 2], [0, -22]]) if (bos(o.x + dx, o.n.y + dy)) { p.x = o.x + dx; p.y = o.n.y + dy; ok = 1; break; } if (!ok) { p.x = o.x; p.y = o.n.y + 10; } p.yon = 0; };
  const gecis = async h => { geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; const e = ekran(`<div class="mh-lg"><canvas width="16" height="16" id="gl"></canvas></div><h1>${h === "B" ? "YENİ DİYAR" : "SALVEA MAHALLESİ"}</h1><div class="mh-sg" id="gs">${"<i></i>".repeat(14)}</div><p id="gp"></p>`); e.classList.add("px1"); e.style.opacity = 0; logoCiz(e.querySelector("#gl")); const sg = [...e.querySelectorAll("#gs i")], ip2 = e.querySelector("#gp"), TIP = h === "B" ? ["Yol karanlıkta uzayıp gidiyor…", "Uzaktan deniz sesi geliyor…", "Çeşmenin sesi yaklaşıyor…"] : ["Fenerlerin ışığı görünüyor…", "Köy kokusu geliyor…", "Eve dönülüyor…"]; e.style.transition = "opacity .6s"; void e.offsetWidth; e.style.opacity = 1; await bekle(650);
    for (let i = 0; i <= 14; i++) { sg.forEach((q, j) => q.classList.toggle("f", j < i)); ip2.textContent = TIP[Math.min(2, (i / 5) | 0)]; if (i === 7) { if (h === "B") { p.x = 5 * T; p.y = (B0 + 53) * T + 4; p.yon = 2; } else { p.x = 119 * T; p.y = 39 * T + 4; p.yon = 1; } kedi.x = p.x + 12; kedi.y = p.y; k.x = p.x; k.y = p.y; kaydet(); } await bekle(170); }
    e.style.opacity = 0; await bekle(650); e.remove(); geciste = false; };
  const EV_STIL = [["Kırmızı Ev", 0, "#ead5a6", "#d2b985", "#b8473e", "#963a34", "#d9534f"], ["Mavi Ev", 0, "#dce6ee", "#bccbd8", "#3f6fb5", "#335b97", "#4a7fd6"], ["Yeşil Ev", 0, "#e4f0d6", "#c3d4aa", "#4a8f4a", "#38703a", "#e8a33d"], ["Mor Ev", 0, "#ead9ee", "#cdb4d6", "#7d4aa8", "#633a85", "#d96aa8"], ["Hasır Kulübe", 1, "#e9d9b0", "#cdb98a", "#c9a85a", "#a98a3e", "#e0a33d"], ["Ahşap Kulübe", 1, "#c9a97a", "#a98a5a", "#6e8a4a", "#58703a", "#8a5a35"], ["Taş Ev", 4, "#b9bcc2", "#9ca0a8", "#4a5568", "#3a4452", "#c4573f"], ["Mavi Taş Ev", 4, "#c9d2dc", "#a9b4c0", "#2f5f8f", "#264c73", "#4a7fd6"]];
  const stilE = (si, n) => { const q = EV_STIL[si]; const e = { n, duvar: q[2], k: q[3], cati: q[4], catiK: q[5], tente: q[6] }; if (q[1]) e.tip = q[1]; return e; };
  const evSil = a => { if (!a.ev) return; const e = a.ev; const i = evler.indexOf(e); if (i >= 0) evler.splice(i, 1); const j = nesne.findIndex(n => n.e === e); if (j >= 0) nesne.splice(j, 1); for (let jj = 1; jj < 3; jj++) for (let i2 = 0; i2 < 5; i2++) engel[e.y + jj][e.x + i2] = 0; a.ev = null; const sg = nesne.find(n => n.a === a); if (sg) sg.t = "arsa"; };
  const evKur = (a, si, ad, mn) => { evSil(a); const e = stilE(si, (ad || adim) + " Evi"); Object.assign(e, { x: a.x0 + 2, y: B0 + a.py + 1, yol: B0 + a.sok, arsa: a.i, mine: mn === 0 ? 0 : 1, si }); e.dx = e.x + 2; e.spr = evSpr(e); evler.push(e); a.ev = e; nesne.push({ t: "ev", e, x: e.x * T, y: (e.y + 3) * T }); for (let jj = 1; jj < 3; jj++) for (let i2 = 0; i2 < 5; i2++) engel[e.y + jj][e.x + i2] = 1; const sg = nesne.find(n => n.a === a); if (sg) sg.t = "arsaD"; };
  const evFy = a => a.x0 >= 76 || a.py >= 68 ? 8000 : 7500;
  const insaMenu = a => { geciste = true; const mine = a.ev && a.ev.mine; let si = mine ? a.ev.si : 0; const e = ekran(`<h1 style="margin:0;font-size:clamp(18px,4vw,28px);color:#ffe08a;text-shadow:3px 3px 0 #4a22bd">ARSA NO ${a.i + 1}</h1><canvas id="ip" width="82" height="90" style="width:123px;height:135px;image-rendering:pixelated;background:linear-gradient(#cfe6b6,#a8d27c);border:4px solid #1d3a2f"></canvas><div id="is" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:520px"></div><div style="display:flex;gap:8px"><button class="mh-bt a" id="ik">${mine ? "Stili uygula" : "Satın al: " + evFy(a)}</button>${mine ? '<button class="mh-bt" id="ig2">Evi kaldır</button>' : ""}<button class="mh-bt" id="iv">Vazgeç</button></div>`); e.classList.add("px1"); const cvp = e.querySelector("#ip"), box = e.querySelector("#is");
    const ciz2 = () => { const g = cvp.getContext("2d"); g.clearRect(0, 0, 82, 90); const q = stilE(si, "x"); q.x = 0; q.y = 0; g.drawImage(evSpr(q), 0, 0); [...box.children].forEach((b, i) => b.classList.toggle("a", i === si)); };
    EV_STIL.forEach((q, i) => { const b = document.createElement("button"); b.className = "mh-bt"; b.style.minHeight = "36px"; b.style.padding = "0 12px"; b.style.fontSize = "13px"; b.textContent = q[0]; b.onclick = () => { si = i; ciz2(); nota(660, .08, .04, "square", .005, false); }; box.append(b); }); ciz2();
    const kapa = () => { e.remove(); geciste = false; };
    const ikB = e.querySelector("#ik"); ikB.onclick = async () => { if (ikB.disabled) return; if (!mine && k.para < evFy(a)) return bil("Altının yetmiyor: " + evFy(a)); ikB.disabled = true; window.__mhEvErr = 0; const ok = await msEvAl(a.i, si); if (!ok) { ikB.disabled = false; return bil(window.__mhEvErr ? "Sunucu hatası: " + window.__mhEvErr : "Bu arsa az önce başkası tarafından alındı!"); } if (!mine) { if (k.para < evFy(a)) { msEvSil(a.i); ikB.disabled = false; return bil("Altının yetmiyor: " + evFy(a)); } k.para -= evFy(a); msHud(); } evKur(a, si); k.evlerim = k.evlerim || {}; k.evlerim[a.i] = si; kaydet(); msBulutKaydet(1); kapa(); bil("Evin hazır! Artık herkes görebilir."); nota(880, .2, .05, "square", .01, false); };
    const g2 = e.querySelector("#ig2"); if (g2) g2.onclick = () => { evSil(a); msEvSil(a.i); k.para += evFy(a) >> 1; msHud(); if (k.evlerim) delete k.evlerim[a.i]; kaydet(); msBulutKaydet(1); kapa(); bil("Ev kaldırıldı"); };
    e.querySelector("#iv").onclick = kapa; };
  const kalkY = () => { if (!yat) return; const y0 = yat; y0.n.occ = 0; yat = null; p.x = y0.px; p.y = y0.py; p.yon = 0; };
  const yatCiz = (t, ox, oy) => { const n = yat.n, ham = n.t === "hamak"; if (yat.t0 === null) yat.t0 = t; const X = Math.round(n.x + ox), Y = Math.round(n.y + oy), u = Math.round(Math.sin(t * (ham ? 1.4 : .9)) * (ham ? 1.5 : .6)), cy = (ham ? Y - 13 : Y - 12) + u; c.drawImage(yatKare(ben()), X - 16, cy - 13); if (t - yat.t0 > 5) { const zz = ((t * 5) | 0) % 20; c.globalAlpha = 1 - zz / 20; c.fillStyle = "#f4f0e4"; c.font = "bold 8px monospace"; c.textAlign = "left"; c.fillText("z", X - 18 - zz * .3, cy - 14 - zz * .8); c.globalAlpha = 1; } };
  const uyu = async () => { geciste = true; const e = ekran(`<h1 style="margin:0;color:#ffe08a;text-shadow:3px 3px 0 #4a22bd">Z z z…</h1><p>Sıcak bir yatak, tatlı bir uyku…</p>`); e.classList.add("px1"); e.style.opacity = 0; e.style.transition = "opacity .8s"; void e.offsetWidth; e.style.opacity = 1; await bekle(1600); zaman = .3; p.x = 20 * T; p.y = 24 * T + 8; await bekle(900); e.style.opacity = 0; await bekle(800); e.remove(); geciste = false; bil("Günaydın! İyi dinlendin."); };
  const odaAc = () => { geciste = true; k.oda = k.oda || {}; const ODA = 6, YIG = 30, e = ekran(`<div class="ms-pn"><div class="ms-bas"><div><h2>Konukevi Odası</h2><small>Ücretsiz dolap · ${ODA} bölme</small></div></div><div class="ms-ac">Çanta eşyasına dokun: dolaba bırakır. Dolaptakine dokun: çantaya alır.</div><small>Çantan</small><div class="ms-izg" id="oc"></div><small>Dolap</small><div class="ms-izg" id="od"></div><div class="ms-bt"><button class="mh-bt a" id="ok2">Kapat</button></div></div>`); e.style.background = "#0f211acc";
    const yen = () => { for (const [s2, kay] of [["#oc", k.env], ["#od", k.oda]]) { const g = e.querySelector(s2); g.innerHTML = ""; for (const id of Object.keys(kay)) { const d = msIk(id, kay[id], !(msE[id] && msE[id][1])); d.onclick = () => tasi(id, kay === k.env); g.append(d); } } };
    const tasi = (id, gir) => { if (gir) { if (!msE[id] || !msE[id][1]) return bil("Bu eşya taşınamaz; eski sürümden kalmış olabilir."); if (!k.oda[id] && Object.keys(k.oda).length >= ODA) return bil("Dolap dolu"); const n = Math.min(k.env[id], YIG - (k.oda[id] || 0)); if (n <= 0) return bil("Bu bölme dolu"); k.oda[id] = (k.oda[id] || 0) + n; if (!(k.env[id] -= n)) delete k.env[id]; } else { const kp = msKap(); if (!k.env[id] && Object.keys(k.env).length >= kp.tur) return bil("Çantanda yer yok"); const n = Math.min(k.oda[id], kp.yig - (k.env[id] || 0)); if (n <= 0) return bil("Çantana sığmaz"); k.env[id] = (k.env[id] || 0) + n; if (!(k.oda[id] -= n)) delete k.oda[id]; } kaydet(); nota(560, .05, .03, "square", .004, false); yen(); };
    e.querySelector("#ok2").onclick = () => { e.remove(); geciste = false; }; yen(); };
  const konakla = () => { geciste = true; const e = ekran(`<h1 style="margin:0;color:#ffe08a;text-shadow:3px 3px 0 #4a22bd">KONUKEVİ</h1><p>Yatağa uzanıp sabaha kadar dinlenmek ister misin?</p><div style="display:flex;gap:8px"><button class="mh-bt a" id="uy">Dinlen</button><button class="mh-bt" id="od2">Oda dolabı</button><button class="mh-bt" id="uv">Vazgeç</button></div>`); e.classList.add("px1"); e.querySelector("#uv").onclick = () => { e.remove(); geciste = false; }; e.querySelector("#od2").onclick = () => { e.remove(); geciste = false; odaAc(); }; e.querySelector("#uy").onclick = () => { e.remove(); geciste = false; uyu(); }; };
  const hud = () => { const a = yer(); $("mh-g").textContent = "◆ " + a.n; if (sonYer && sonYer !== a && basladi && !dlg) bil(a.n); sonYer = a; const d = kar(); $("mh-s").textContent = zaman < .22 || zaman > .8 ? "☾ Gece" : d > .3 ? (zaman < .5 ? "☀ Şafak" : "☀ Akşam") : "☀ Gündüz"; };
  const diyalog = (ad, sat, bit) => { dlg = { ad, sat, i: 0, h: 0, bit }; kok.querySelector(".mh-d")?.remove(); const d = document.createElement("div"); d.className = "mh-d"; d.innerHTML = `<b></b><div></div><i>▼</i>`; d.firstChild.textContent = ad; d.onclick = eylem; kok.append(d); ui(); };
  const kapat = () => { kok.querySelector(".mh-d")?.remove(); const b = dlg && dlg.bit; dlg = null; ui(); if (b) b(); };
  let deryaSohbet = 0;
  const deryaFoto = () => {
    geciste = true;
    const e = document.createElement("div"); e.className = "mh-ekr"; e.style.zIndex = "30";
    e.innerHTML = `<div class="mh-men" style="width:min(700px,96vw);max-height:94vh;overflow:auto;align-items:center;text-align:center">
      <h2 style="margin:0">Derya'nın fotoğrafı</h2>
      <p>Güzel bir anı yakaladık! Fotoğrafı PNG olarak kaydedebilirsin.</p>
      <canvas id="mh-derya-shot" style="display:block;width:min(620px,78vw);max-height:52vh;height:auto;object-fit:contain;image-rendering:pixelated;border:4px solid #1d3a2f;background:#0f211a"></canvas>
      <button class="mh-bt a" id="mh-derya-save">Fotoğrafı indir</button>
      <button class="mh-bt" id="mh-derya-close">Kapat</button>
    </div>`;
    const shot = e.querySelector("#mh-derya-shot"); shot.width = cv.width; shot.height = cv.height;
    const sc = shot.getContext("2d"); sc.imageSmoothingEnabled = false; sc.drawImage(cv, 0, 0);
    e.querySelector("#mh-derya-save").onclick = () => {
      const a = document.createElement("a"); a.href = shot.toDataURL("image/png"); a.download = "Salvea-Derya-Fotografi.png"; a.click();
      bil("Fotoğraf indiriliyor!");
    };
    e.querySelector("#mh-derya-close").onclick = () => { e.remove(); geciste = false; };
    kok.append(e); nota(1500, .07, .035, "square", .003, false); nota(950, .1, .025, "square", .003, false, ac && ac.currentTime + .08);
  };
  const deryaKonus = () => {
    const sat = deryaSohbet++ % 2 === 0
      ? ["Selam! Ben Derya. Fotoğraf çekmeyi ve sahilde yeni yerler keşfetmeyi çok seviyorum.", "Birlikte fotoğraf çekelim mi? Şurada ışık harika… Üç, iki, bir, gülümse!"]
      : ["Yine karşılaştık! Bugün denizin rengi harika, tam fotoğraflık.", "Hazırsan bir kare daha alıyorum. Tamamdır, bu da albüme!"];
    diyalog("Derya", sat, deryaFoto);
  };
  const PIN = [["Hoş geldin " + adim + "! Ben Nine Pınar, mahallenin en eski sakiniyim.", "Pazara uğra, fırından sıcak simit al. Göl kıyısında balıkçılar, ahırda inekler var.", "Biraz yürürsen ormanın içinde bir kamp ateşi de bulursun."], ["Kahvehanede tavla sesi hiç eksik olmaz. Çaylar bol şekerli, dikkat et!", "Çınarın gölgesi yazın en serin yerdir, orada oturmayı sevenler çoktur."], ["Okulun bahçesinde çocuklar salıncakta sallanır. Akşam olunca sessizlik çöker, ama güzel bir sessizlik.", "Yel değirmeni doğuda. Rüzgâr çıkınca kanatları nasıl döner, görmelisin."], ["Gölün kıyısında sandallar var. Balıkçı Kâzım sabahtan beri orada, olta bırakıp düşüncelere dalar.", "Çiçek tarlasının kelebekleri bu mevsim bir başka. Güneyde, yolun ilerisinde."]];
  const PINN = [["Akşam olunca Meydan Feneri'nin altı bir başka güzel olur.", "Gece buralar sakin. Kandiller, pencereler… hepsi sıcak sıcak yanar."], ["Cırcır böceklerini duyuyor musun? Her gece aynı şarkıyı söylerler, ama hiç sıkmaz.", "Bekçi Osman turundadır, ona da selam ver."]]; let pin = 0;
  const EVS = { "Kırmızı Ev": ["İçeriden bir ses: “Kapı kapalı ama gönlüm açık! Pazarda görüşürüz komşu.”"], "Mavi Ev": ["“Balkondan seni gördüm! Çay demledim, birazdan çıkarım.”"], "Yeşil Ev": ["“Bahçeden domates topluyorum, sonra uğra!”"], "Mor Ev": ["“Şu an resim yapıyorum, akşam konuşuruz olur mu?”"], "Hasır Çatılı Kulübe": ["“Çaydanlık fokurduyor, hemen geliyorum…” Sonra sesler kesildi."], "Fırın": ["Fırından sıcak ekmek kokusu geliyor. “Sabah ekmeği bitti, akşama yenisi çıkacak!”"], "Ahır": ["İçeriden samanların hışırtısı ve uzun bir inek böğürmesi geliyor."], "Taş Ev": ["“Kalın duvarlarımız yazın serin, kışın sıcak tutar. Bir ara gel!”"], "Köy Okulu": ["Kapıda bir not asılı: “Yarın bahar şenliği için resim getirin!”"], "Cami": ["Kapının yanında küçük bir not: “Misafirler için avluda çay ve su var.”"], "Kahvehane": ["“Hoş geldin! Çay taze demlendi, masalardan birine otur.”"] };
  const ETIKET = { npc: "Konuş", kapi: "Çal", tabela: "Oku", pazarci: "Konuş", yolt: "Oku", yurt: "Gir", bank: "Otur", sezlong: "Uzan", arsa: "İncele", crt: "Tezgâh", crpano: "Talepler", arabaci: "Arabacı", araba: "Arabaya bin", arin: "İn · Park et", arbin: "Yolcu ol", voleybol: "Oyna" };
  function eylem() { if (msTap()) return; sesHazir(); if (dur || geciste) return; if (dlg) { const s = dlg.sat[dlg.i]; if (dlg.h < s.length) { dlg.h = s.length; return; } if (++dlg.i >= dlg.sat.length) return kapat(); dlg.h = 0; nota(660, .15, .03, "square", .01, false); return; }
    if (otur) return kalk(); if (yat) return kalkY();
    if (!yakin) return; const y = yakin;
    if (y.t === "npc") { const gece = getD() > .5 && Math.random() < .7; diyalog("Nine Pınar", gece ? pick(PINN) : k.ilkPin ? PIN[1 + (pin++ % 3)] : PIN[0]); if (!k.ilkPin) { k.ilkPin = 1; kaydet(); } }
    else if (y.t === "pazarci") { if (pazarci[y.i] && pazarci[y.i].n === "Derya") deryaKonus(); else msPz(y.i); } else if (y.t === "is") msIs(y.s); else if (y.t === "market") msMarket(); else if (y.t === "svorman") svGir();
    else if (y.t === "arabaci") arDukkan(); else if (y.t === "araba") arBin(); else if (y.t === "arin") arIn(); else if (y.t === "arbin") arYolBin(y.u); else if (y.t === "tabela") diyalog("Tabela", ["Salvea Mahallesi", "→ Pazar Yeri, Çiftlik   ← Göl İskelesi, Fırın   ↑ Cami, Kahvehane, Okul   ↓ Orman ve Kamp Alanı"]);
    else if (y.t === "sezlong") { const n = y.n; if (n.occ) return; n.occ = 1; yat = { n, px: p.x, py: p.y, t0: null }; p.x = n.x; p.y = n.y - 2; p.sp = 0; nota(300, .08, .03, "square", .005, false); } else if (y.t === "bank") { const n = y.n, s2 = y.s; if (n.occ[s2]) return; n.occ[s2] = 1; otur = { n, s: s2, x: n.x + (s2 ? 7 : -7) }; p.x = otur.x; p.y = n.y - 1; p.yon = 0; p.sp = 0; nota(300, .08, .03, "square", .005, false); } else if (y.t === "yurt") konakla(); else if (y.t === "yolt") diyalog("Tabela", y.j === 2 ? ["Konukevi Duyuru Panosu", "Yeni gelenler önce buraya uğrar. İçeride dinlenip sabaha kadar uyuyabilirsin.", "Gezmek için: doğu yolu karanlık ormandan geçip Yeni Diyar'a çıkar."] : y.j ? ["Yeni Diyar Meydanı", "↑ Dağlar ve arsalar   → Deniz, Liman, Deniz Feneri   ← Çam ormanı, Nehir   ↓ Güney sahili"] : ["Yeni Diyar →", "Bu yol karanlık ormandan geçer. Işığı takip et, sonunda büyük bir meydana çıkarsın."]);
    else if (y.t === "arsa") diyalog("Arsa No " + (y.a.i + 1), y.a.ev ? (y.a.ev.mine ? ["Bu senin evin!", "Stilini değiştirebilir ya da kaldırabilirsin."] : ["Burada " + y.a.ev.n + " yaşıyor.", "Kapıyı çalarak selam verebilirsin."]) : ["Boş arsa! Burada kendi evini kurabilirsin.", "Bir stil seç, ev anında kurulsun."], !y.a.ev || y.a.ev.mine ? () => insaMenu(y.a) : null);
    else if (y.t === "crt") crTezgah(y.s); else if (y.t === "crpano") crPano(); else if (y.t === "kapi") diyalog(y.n, EVS[y.n] || ["Kapıyı çaldın ama kimse açmadı."]); else if (y.t === "voleybol") voleybolBaslat(); }
  const tusAd = e => ({ ArrowUp: "u", w: "u", W: "u", z: "u", ArrowDown: "d", s: "d", S: "d", ArrowLeft: "l", a: "l", A: "l", q: "l", ArrowRight: "r", d: "r", D: "r" })[e.key];
  kd.k = e => { const t = tusAd(e); if (t) { tus[t] = 1; e.preventDefault(); } else if (["e", "E", " ", "Enter"].includes(e.key) && basladi) { e.preventDefault(); if (!e.repeat) eylem(); } else if (e.key === "Escape" && basladi) menu(!dur); };
  kd.u = e => { const t = tusAd(e); if (t) tus[t] = 0; };
  addEventListener("keydown", kd.k); addEventListener("keyup", kd.u);
  const gest = () => { if (ac) { if (ac.state !== "running") ac.resume(); } else sesHazir(); }; const GE = ["pointerdown", "keydown", "touchstart", "click"]; GE.forEach(n => addEventListener(n, gest, { passive: true }));
  // Piksel yön tuşları (8 yön): basılı tutup kaydırınca yön değişir
  const pad = $("mh-pad"), hucre = [...pad.querySelectorAll("b[data-x]")]; let padId = null;
  const padAyar = e => { const r = pad.getBoundingClientRect(), sx = e.clientX - (r.left + r.width / 2), sy = e.clientY - (r.top + r.height / 2), lx = dondur ? sy : sx, ly = dondur ? -sx : sy, l = Math.hypot(lx, ly); let x = 0, y = 0; if (l > 14) { const s = Math.round(Math.atan2(ly, lx) / (Math.PI / 4)); x = Math.round(Math.cos(s * Math.PI / 4)); y = Math.round(Math.sin(s * Math.PI / 4)); } joy.x = x; joy.y = y; hucre.forEach(h => h.classList.toggle("on", +h.dataset.x === x && +h.dataset.y === y && (x || y))); };
  const padBirak = e => { if (padId !== e.pointerId) return; padId = null; joy.x = joy.y = 0; hucre.forEach(h => h.classList.remove("on")); };
  pad.addEventListener("pointerdown", e => { e.preventDefault(); padId = e.pointerId; try { pad.setPointerCapture(e.pointerId); } catch (_) {} padAyar(e); });
  pad.addEventListener("pointermove", e => { if (padId === e.pointerId) padAyar(e); }); pad.addEventListener("pointerup", padBirak); pad.addEventListener("pointercancel", padBirak); pad.addEventListener("lostpointercapture", padBirak);
  $("mh-e").addEventListener("pointerdown", e => { e.preventDefault(); eylem(); });
  // ---------- Güncelle ----------
  const bos = (x, y) => { const a = (x - 4) / T | 0, b = (x + 3) / T | 0, d = (y - 4) / T | 0, e = y / T | 0; for (let j = d; j <= e; j++) for (let i = a; i <= b; i++) if (i < 0 || j < 0 || i >= MW || j >= MH || engel[j][i]) return false; return true; };
  const guncelle = dt => { msUzak(dt); if (dur) return; zaman = (zaman + dt / 260) % 1; let dx = (tus.r || 0) - (tus.l || 0) + joy.x, dy = (tus.d || 0) - (tus.u || 0) + joy.y; const l = Math.hypot(dx, dy);
    if (dlg) { dx = dy = 0; const s = dlg.sat[dlg.i]; if (dlg.h < s.length) { dlg.h = Math.min(s.length, dlg.h + dt * 48); kok.querySelector(".mh-d div").textContent = s.slice(0, dlg.h | 0); if (((dlg.h | 0) % 3) === 0 && dlg.h < s.length) nota(520 + Math.random() * 60, .04, .012, "square", .005, false); } }
    if (otur && l > .15 && !dlg) kalk(); if (yat && l > .15 && !dlg) kalkY();
    arGun(); if (l > .15 && !dlg && !geciste && !arYol) { if (l > 1) { dx /= l; dy /= l; } p.sp = Math.min(1, (p.sp || 0) + dt * 6); const v = 66 * (arSur ? 1.55 : 1) * p.sp * (k.tok > 20 ? 1 : k.tok > 0 ? .85 : .65), nx = p.x + dx * v * dt, ny = p.y + dy * v * dt; if (bos(nx, p.y) && !uCarp(nx, p.y)) p.x = nx; if (bos(p.x, ny) && !uCarp(p.x, ny)) p.y = ny;
      const ax = Math.abs(dx), ay = Math.abs(dy), yatay = p.yon === 1 || p.yon === 2; if (yatay ? ax >= ay * .55 : ax > ay * 1.8) p.yon = dx < 0 ? 1 : 2; else p.yon = dy < 0 ? 3 : 0; if (arSur) p.arYn = p.yon;
      p.ft += dt * 7.5 * (.5 + .5 * p.sp); p.f = [0, 1, 0, 3][(p.ft | 0) % 4]; if ((ayakT -= dt) < 0) { ayakT = arSur ? .17 : .3; const tz = zemin[(p.y / T) | 0][(p.x / T) | 0]; nota(tz === 0 ? 95 : 150, .05, .02, "square", .005, false); } } else { p.f = 0; p.ft = 0; p.sp = 0; }
    for (const v of pazarci) { if (!v.g) continue; if (dlg && Math.hypot(p.x - v.x, p.y - v.y) < 44) { v.m = 0; continue; } if ((v.t = (v.t || 0) - dt) <= 0) { v.t = 1.5 + Math.random() * 3.5; if (Math.random() < .65) { const a = Math.random() * 6.283; v.vx = Math.cos(a) * 17; v.vy = Math.sin(a) * 17; v.m = 1; } else v.m = 0; }
      if (v.m) { const nx = v.x + v.vx * dt, ny = v.y + v.vy * dt; if (Math.hypot(nx - v.hx, ny - v.hy) < v.g * T && bos(nx, ny) && Math.hypot(nx - p.x, ny - p.y) > 14) { v.x = nx; v.y = ny; v.ft = (v.ft || 0) + dt * 6; v.f = [0, 1, 0, 3][(v.ft | 0) % 4]; v.yon = Math.abs(v.vx) > Math.abs(v.vy) ? (v.vx < 0 ? 1 : 2) : (v.vy < 0 ? 3 : 0); } else { v.m = 0; v.t = .4; } } }
    kedi.t -= dt; if (kedi.t < 0) { kedi.t = 1 + Math.random() * 3; const a = Math.random() * 6.28, m = Math.random() < .55; kedi.vx = m ? Math.cos(a) * 14 : 0; kedi.vy = m ? Math.sin(a) * 14 : 0; } const kx = kedi.x + kedi.vx * dt, ky = kedi.y + kedi.vy * dt; if (bos(kx, ky) && Math.hypot(kx - p.x, ky - p.y) > 10) { kedi.x = kx; kedi.y = ky; } else kedi.vx = kedi.vy = 0;
    for (const a of hayvan) { a.t -= dt; if (a.t < 0) { a.t = 1 + Math.random() * 3; const mv = Math.random() < .5, an = Math.random() * 6.28, sp = a.k === "tavuk" ? 11 : 8; a.vx = mv ? Math.cos(an) * sp : 0; a.vy = mv ? Math.sin(an) * sp : 0; if (a.vx) a.yon = a.vx < 0 ? 1 : 2; } const hx = a.x + a.vx * dt, hy = a.y + a.vy * dt, bb = a.box; if (hx > bb[0] && hx < bb[2] && hy > bb[1] && hy < bb[3] && bos(hx, hy) && Math.hypot(hx - p.x, hy - p.y) > 9) { a.x = hx; a.y = hy; } else { a.vx = a.vy = 0; } }
    if (Math.abs(p.x - 64 * T) < 420 && p.y > 80 * T) for (let q = 0; q < 2; q++) parcacik.push({ x: 64 * T + (Math.random() - .5) * 5, y: (B0 + 55) * T - 58, vx: (Math.random() - .5) * 34, vy: -34 - Math.random() * 16, o: .7, r: 1, m: 1 });
    if (Math.random() < .4) parcacik.push({ x: 70 * T + (Math.random() - .5) * 4, y: 33 * T + 8, vx: (Math.random() - .5) * 26, vy: -26 - Math.random() * 14, o: .6, r: 1, m: 1 });
    if (Math.random() < .3) parcacik.push({ x: 28 * T + 8 + (Math.random() - .5) * 6, y: 55 * T + 2, vx: (Math.random() - .5) * 12, vy: -22 - Math.random() * 20, o: .7 });
    yakin = null; let m = 1e9; const dene = (t, x, y, rr, o) => { const dd = Math.hypot(p.x - x, p.y - y); if (dd < rr && dd < m) { m = dd; yakin = { t, x, y, ...o }; } };
    if (!dlg && !otur && !yat && (arSur || arYol)) arDene(dene); else if (!dlg && !otur && !yat) { arDene(dene); dene("npc", pinar.x, pinar.y, 26); pazarci.forEach((v, i) => dene("pazarci", v.x, v.y - 6, 22, { i })); dene("tabela", U(21) + 8, V(21) + 12, 20); dene("yolt", 99 * T + 8, 37 * T + 14, 22, { j: 0 }); dene("yolt", 14 * T + 8, 26 * T + 14, 22, { j: 2 }); dene("yurt", 20 * T, 22 * T + 8, 30); dene("yolt", 67 * T + 8, (B0 + 49) * T + 14, 22, { j: 1 }); for (const a of ARSA) dene("arsa", a.sx, a.sy, 22, { a }); for (const n of BANK) for (let s2 = 0; s2 < 2; s2++) if (!n.occ[s2] && Math.abs(n.x - p.x) < 40) dene("bank", n.x + (s2 ? 7 : -7), n.y + 6, 20, { n, s: s2 }); for (const n of SEZ) if (!n.occ && Math.abs(n.x - p.x) < 50) dene("sezlong", n.x, n.y + 8, 24, { n }); if (voleybolSaha) dene("voleybol", voleybolSaha.x, voleybolSaha.y, 54); for (const e of evler) dene("kapi", (e.dx) * T + 8, (e.y + 3) * T + 2, 24, { n: e.n }); msDene(dene); }
    const eb = $("mh-e"); eb.classList.toggle("on", !!yakin || !!otur || !!yat); eb.textContent = otur || yat ? "Kalk" : yakin && !dlg ? ETIKET[yakin.t] : dlg ? "İleri" : "···";
    parcacik = parcacik.filter(q => (q.o -= dt * (q.r ? .6 : .35)) > 0); parcacik.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; if (q.r) q.vy += 30 * dt; });
    if (Math.random() < .05) for (const e of evler) if (!e.nodum && Math.random() < .5) parcacik.push({ x: e.x * T + 59, y: (e.y + 3) * T - 78, vx: 3 + Math.random() * 3, vy: -8 - Math.random() * 4, o: .7, s: 1 });
    if (!geciste && basladi) { const tx = p.x / T, ty = p.y / T; if (ty < VH && tx >= 124) gecis("B"); else if (ty >= 80 && tx <= 1.6) gecis("K"); }
    if (bildirim++ % 30 === 0) hud(); };
  // ---------- Çiz ----------
  const ciz = t => { const R = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h); }, Q = v => Math.round(v * zd) / zd; c.setTransform(zd, 0, 0, zd, 0, 0); c.imageSmoothingEnabled = false; const d = kar(), sky = renk(zaman), pxq = Q(p.x), pyq = Q(p.y), Wd = cv.width, Hd = cv.height;
    const cdx = Math.max(0, Math.min(MW * T * zd - Wd, Math.round(p.x * zd) - (Wd >> 1))), cdy = Math.max(0, Math.min(MH * T * zd - Hd, Math.round(p.y * zd) - Math.round(14 * zd) - (Hd >> 1))), kx = cdx / zd, ky = cdy / zd, ox = -kx, oy = -ky;
    R(c, "#10182b", 0, 0, W, H); const x0 = Math.max(0, (kx / T) | 0), x1 = Math.min(MW - 1, ((kx + W) / T) | 0), y0 = Math.max(0, (ky / T) | 0), y1 = Math.min(MH - 1, ((ky + H) / T) | 0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (zemin[y][x] === 9) { const px = x * T + ox, py = y * T + oy, o = Math.sin(t * 1.4 + x * .9 + y * .6), o2 = Math.sin(t * .9 + x * .5 - y * 1.1); R(c, "#2f7fb0", px, py, T, T); R(c, "#2a6fa0", px, py + 8, T, 8); R(c, "#5fb4dc", px + 2 + Math.round(o * 3), py + 3, 6, 1); R(c, "#5fb4dc", px + 8 - Math.round(o2 * 3), py + 11, 5, 1); R(c, "#245f8c", px + 1, py + 14, 4, 1); const fm = 1 + Math.round(Math.sin(t * 2 + x + y) + 1), zs = (a, b) => zemin[y + b] && zemin[y + b][x + a] === 10; if (zs(0, -1)) R(c, "#eaf7fb", px, py, T, fm); if (zs(0, 1)) R(c, "#eaf7fb", px, py + T - fm, T, fm); if (zs(-1, 0)) R(c, "#eaf7fb", px, py, fm, T); if (zs(1, 0)) R(c, "#eaf7fb", px + T - fm, py, fm, T); } else if (zemin[y][x] === 2) { const px = x * T + ox, py = y * T + oy, o = Math.sin(t * 1.6 + x * 1.3 + y * .7); R(c, "#4aa3d0", px, py, T, T); R(c, "#3b8dbd", px, py + 9, T, 7); R(c, "#8fd6ee", px + 3 + Math.round(o * 2), py + 4, 7, 1); R(c, "#8fd6ee", px + 8 - Math.round(o * 2), py + 11, 5, 1); R(c, "#2f78a8", px + 2, py + 14 + (o > .5 ? 0 : -1), 5, 1); if (y > 40 && y < VH && hash(x, y, 3) < .1) { const bb = Math.round(Math.sin(t * 1.2 + x) * 1); R(c, "#3f8a3a", px + 2 + bb, py + 6, 10, 6); R(c, "#58a846", px + 3 + bb, py + 6, 7, 1); R(c, "#4aa3d0", px + 10 + bb, py + 8, 2, 1); if (hash(x, y, 4) < .5) { R(c, "#ff9fc0", px + 6 + bb, py + 4, 4, 3); R(c, "#ffffff", px + 7 + bb, py + 5, 2, 1); R(c, "#ffd257", px + 8 + bb, py + 5, 1, 1); } } }
    c.drawImage(zeminCv, ox, oy);
    if (voleybolSaha) {
      const vx = voleybolSaha.x + ox, vy = voleybolSaha.y + oy;
      if (vx > -180 && vx < W + 180 && vy > -210 && vy < H + 210) {
        c.save(); c.globalAlpha = .9;
        c.fillStyle = "rgba(255,247,224,.10)"; c.fillRect(vx - 70, vy - 86, 140, 172);
        c.strokeStyle = "rgba(255,255,255,.88)"; c.lineWidth = 1.5;
        c.strokeRect(vx - 68, vy - 84, 136, 168);
        c.beginPath(); c.moveTo(vx - 68, vy - 48); c.lineTo(vx + 68, vy - 48); c.moveTo(vx - 68, vy + 48); c.lineTo(vx + 68, vy + 48); c.stroke();
        c.strokeStyle = "rgba(255,224,138,.85)"; c.lineWidth = 1; c.beginPath(); c.moveTo(vx - 68, vy); c.lineTo(vx + 68, vy); c.stroke();
        c.globalAlpha = 1; c.restore();
      }
    }
    for (const q of tut) if (q.x > kx - 9 && q.x < kx + W && q.y > ky - 4 && q.y < ky + H + 8) c.drawImage(S.tut[((q.x * 3 + q.y) | 0) % 2], Q(q.x + ox + Math.sin(t * 1.8 + q.x * .3) * .8), Q(q.y + oy));
    for (const q of dekor) if (q.x > kx - 9 && q.x < kx + W && q.y > ky - 4 && q.y < ky + H + 8) c.drawImage(S.cic[q.c], Q(q.x + ox), Q(q.y + oy));
    for (const [ba, bb, bc, bd] of bah) for (let y = bb; y <= bd; y++) for (let x = ba; x <= bc; x++) if (x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1) c.drawImage(S.ek, x * T + 3 + ox, y * T + 3 + oy + Math.round(Math.sin(t * 2 + x) * .4));
    const L = [], gor = (x, y, mx) => x > kx - mx && x < kx + W + mx && y > ky - 10 && y < ky + H + 110, luz = [];
    for (const n of nesne) { if (!gor(n.x, n.y, 90)) continue; L.push([n.y, () => { const X = n.x + ox, Y = n.y + oy;
      if (n.t === "ag") { const s = S.ag[n.v] ? S.ag[n.v] : S.ag[0], sw = Math.sin(t * 1.3 + n.x * .17) * 1.2, h2 = 38; c.drawImage(s, 0, 0, 46, h2, Q(X - 23 + sw), Y - 55, 46, h2); c.drawImage(s, 0, h2, 46, 22, X - 23, Y - 55 + h2, 46, 22); }
      else if (n.t === "calı") c.drawImage(S.cali, X - 11, Y - 17); else if (n.t === "ev") { c.drawImage(n.e.spr, X - 1, Y - (n.e.spr.height - 3)); }
      else if (n.t === "fener") { const kn = d > .22; R(c, kn ? "#ffe08a" : "#3d4a58", X - 11, Y - 62, 22, 18); if (kn) { R(c, "#fff7c8", X - 5, Y - 58, 10, 10); } c.drawImage(S.fener, X - 18, Y - 70); } else if (S[n.t]) { c.drawImage(S[n.t], X - (S[n.t].width >> 1), Y - S[n.t].height + 2 + (n.t === "sandal" ? Math.round(Math.sin(t * 1.5 + n.x)) : 0)); if (n.t === "bcesme") { const o = Math.sin(t * 2.2); R(c, "#8fd6ee", X - 24 + Math.round(o * 4), Y - 22, 10, 1); R(c, "#cdeef9", X + 10 - Math.round(o * 4), Y - 16, 12, 1); R(c, "#8fd6ee", X - 6 + Math.round(o * 3), Y - 12, 8, 1); R(c, "#cdeef9", X - 1, Y - 66 + ((t * 20) | 0) % 5, 2, 8); } if (n.t === "degirmen") c.drawImage(S.pervane[((t * 5) | 0) % 8], X - 26, Y - 80); if (n.t === "ates") { const fl = 7 + Math.round(Math.sin(t * 13 + n.x) * 1.5 + Math.sin(t * 8.3)); R(c, "#d9342b", X - 5, Y - 4 - fl, 10, fl); R(c, "#ff9a2e", X - 4, Y - 2 - fl, 8, fl - 2); R(c, "#ffd257", X - 2, Y - fl + 1, 4, fl - 4); R(c, "#d9342b", X - 1, Y - 7 - fl, 2, 3); } } }]); if (n.t === "ev") for (const wx of [19, 61]) luz.push([n.x + wx, n.y - 28, 30, "ev"]); if (n.t === "lamba") luz.push([n.x, n.y - 34, 46, "ev"]); if (n.t.startsWith("tz")) luz.push([n.x, n.y - 22, 34, "ev"]); if (n.t === "ates") luz.push([n.x, n.y - 10, 66, "ev"]); if (n.t === "cesme") luz.push([n.x, n.y - 10, 22, "ev"]); if (n.t === "yurt") for (const wx of [30, 58, 122, 150]) luz.push([n.x - 88 + wx, n.y - 38, 34, "ev"]); if (n.t === "bcesme") luz.push([n.x, n.y - 20, 80, "ev"]); if (n.t === "denfener") luz.push([n.x, n.y - 86, 160, "fener"]); if (n.t === "fener") luz.push([n.x, n.y - 54, 120, "fener"]); }
    for (const q of cit) if (gor(q.x, q.y, 20)) L.push([q.y, () => { const X = q.x + ox, Y = q.y + oy; if (q.h) c.drawImage(S.citH, X - 1, Y - 17); if (q.k) c.drawImage(S.citV, X + 4, Y - 18); }]);
    for (const a of hayvan) if (gor(a.x, a.y, 30)) L.push([a.y, () => { const im = S.hv[a.k][a.yon === 1 ? 1 : 0][(a.vx || a.vy) ? ((t * 5) | 0) % 2 : a.k === "tavuk" ? ((t * 1.5 + a.x) | 0) % 2 : 0]; c.drawImage(im, Q(a.x) + ox - (im.width >> 1), Q(a.y) + oy - im.height + 3); }]);
    if (d < .45) L.push([1e9, () => { for (const b of kel) { const X = Q(b.x + Math.sin(t * .7 + b.ph) * 46 + ox), Y = Q(b.y + Math.cos(t * .9 + b.ph * 1.3) * 26 + Math.sin(t * 6 + b.ph) * 1.5 + oy); if (X > -6 && X < W + 6 && Y > -6 && Y < H + 6) { const fl = ((t * 9 + b.ph) | 0) % 2; R(c, b.c, X - 2, Y - fl, 2, 2 + fl); R(c, b.c, X + 1, Y - fl, 2, 2 + fl); R(c, "#2a1d14", X, Y, 1, 2); } } }]);
    for (const v of pazarci) if (gor(v.x, v.y, 30)) L.push([v.y, () => c.drawImage(kare(v.o, v.m ? v.yon : Math.abs(p.x - v.x) < 40 && Math.abs(p.y - v.y) < 30 ? (p.x < v.x ? 1 : 2) : 0, v.m ? v.f : 0), v.x + ox - 12, v.y + oy - 28)]);
    L.push([pinar.y, () => c.drawImage(kare(PINAR, p.x < pinar.x ? 1 : 2, 0), Math.round(pinar.x) + ox - 12, Math.round(pinar.y) + oy - 28)]); L.push([kedi.y, () => c.drawImage(kediK[(t * 4 | 0) % 2 * (kedi.vx || kedi.vy ? 1 : 0)], Q(kedi.x) + ox - 9, Q(kedi.y) + oy - 12)]);
    L.push([otur ? otur.n.y + 3 : yat ? yat.n.y + 1 : p.y, () => { if (arYol) return; if (arSur) arCizSur(t, ox, oy, pxq, pyq); else if (yat) yatCiz(t, ox, oy); else if (!otur) c.drawImage(kare(ben(), p.yon, p.f), pxq + ox - 12, pyq + oy - 28); else { const o2 = ben(), u = (t + otur.n.x * .013 + otur.s * 2.3) % 8, pose = u < 1.3 ? 1 : (u > 4 && u < 5.3 ? 2 : 0), X = Math.round(otur.x + ox), Y = Math.round(otur.n.y + oy); R(c, "rgba(0,0,0,.2)", X - 9, Y, 18, 3); c.drawImage(oturKare(o2, pose), X - 12, Y - 25); } }]); for (const u of uzak) L.push([u.y + (u.s === 1 ? 4 : u.s >= 2 ? 3 : 0), () => msUzCiz(u, t, ox, oy, Q)]);
    msCiz(L, ox, oy, t, gor, luz, d); svCiz(L, ox, oy, t, gor); msBubLC(L, ox, oy); L.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
    if (d < .5) for (let i = 0; i < 5; i++) { const bx = Math.round((Math.sin(t * .3 + i * 4.1) * .5 + .5) * W), by = Math.round((Math.cos(t * .25 + i * 2.3) * .5 + .5) * H), ff = Math.sin(t * 14 + i) > 0 ? 1 : 0; R(c, ["#ffd257", "#ff8fb1", "#ffffff", "#b49bff", "#ffb347"][i], bx, by - ff, 2, 2 + ff); }
    if (yakin && !dlg && yakin.t !== "araba" && yakin.t !== "arin" && yakin.t !== "arbin") { const X = yakin.x + ox, Y = Q(yakin.y + oy - (yakin.t === "fener" ? 78 : yakin.t === "npc" || yakin.t === "pazarci" ? 34 : yakin.t === "kapi" ? 40 : 20) + Math.sin(t * 5) * 1.5); R(c, "#1d3a2f", X - 6, Y - 6, 12, 12); R(c, "#fbf9f2", X - 5, Y - 5, 10, 10); R(c, "#6c3df4", X - 1, Y - 3, 2, 4); R(c, "#6c3df4", X - 1, Y + 2, 2, 1); }
    for (const q of parcacik) { c.globalAlpha = Math.min(1, q.o); R(c, q.m ? "#9fe0f5" : q.s ? "#e8e8ee" : "#ffe08a", Q(q.x + ox), Q(q.y + oy), q.s ? 3 : 2, q.s ? 3 : 2); } c.globalAlpha = 1;
    if (sky[3] > .01) { const lc = isik.getContext("2d"); lc.globalCompositeOperation = "source-over"; lc.clearRect(0, 0, W, H); lc.fillStyle = `rgba(${sky[0] | 0},${sky[1] | 0},${sky[2] | 0},${sky[3]})`; lc.fillRect(0, 0, W, H); lc.globalCompositeOperation = "destination-out";
      const gl = (x, y, rr, a) => { const g = lc.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, "rgba(0,0,0,0)"); lc.fillStyle = g; lc.fillRect(x - rr, y - rr, rr * 2, rr * 2); };
      if (d > .12) { for (const [x, y, rr, ty] of luz) if (ty !== "kiv" || d > .2) gl(x + ox, y + oy, rr, Math.min(1, d * 1.1)); gl(pxq + ox, pyq - 10 + oy, 46, d * .55); } c.drawImage(isik, 0, 0);
      if (d > .12) { c.globalCompositeOperation = "lighter"; for (const [x, y, rr, ty] of luz) { const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rr * .7); g.addColorStop(0, ty === "kiv" ? `rgba(126,81,247,${d * .5})` : `rgba(255,170,60,${d * .4})`); g.addColorStop(1, "rgba(255,170,60,0)"); c.fillStyle = g; c.fillRect(x + ox - rr, y + oy - rr, rr * 2, rr * 2); } c.globalCompositeOperation = "source-over"; } }
    karart(t, ox, oy, pxq, pyq); };
  // ---------- Meslek, çanta ve para ----------
const msJ = [
  { id: "balikci", ad: "Balıkçı", alet: "olta", r: "#4a7fd6", ey: "Olta at", ms: "Olta atılıyor…", yr: "Göl İskelesi, Güney Gölü", ac: "Göl kıyısında olta at, balığı Pazar'da Balıkçı Nedim'e sat.", u: [["sazan", .65], ["alabalik", .35]] },
  { id: "oduncu", ad: "Oduncu", alet: "balta", r: "#58703a", ey: "Ağaç kes", ms: "Balta sallanıyor…", yr: "Orman", ac: "Ormanda ağaç kes, odunu Kampçı Deniz'e sat.", u: [["odun", .7], ["kutuk", .3]] },
  { id: "ciftci", ad: "Çiftçi", alet: "capa", r: "#a8692e", ey: "Hasat et", ms: "Hasat yapılıyor…", yr: "Sebze Bahçesi, Çiftlik tarlası", ac: "Ürünlerin tam olgunlaşmasını bekleyip hasat et; Pazarcı Hatice ve Fırıncı Selim alır.", u: [["domates", .4], ["havuc", .3], ["bugday", .3]] },
  { id: "manav", ad: "Manav", alet: "sepet", r: "#d9534f", ey: "Meyve topla", ms: "Meyve toplanıyor…", yr: "Meyve Bahçesi (Meydan)", ac: "Düşen meyveleri sepete yakala, çürüklere dokunma; Pazar'da Meyveci Rıza'ya sat.", u: [["elma", .4], ["armut", .35], ["uzum", .25]] },
  { id: "firinci", ad: "Fırıncı", alet: "merdane", r: "#e8a33d", ey: "Hamur aç", ms: "Hamur yoğruluyor…", yr: "Fırın önü", ac: "Müşteri siparişine uygun ürünü tepsiden al; Fırıncı Selim'e sat.", u: [["simit", .55], ["ekmek", .45]] },
  { id: "coban", ad: "Çoban", alet: "degnek", r: "#2f8f6b", ey: "Hayvana bak", ms: "Hayvanlara bakılıyor…", yr: "Çiftlik ağılı", ac: "Düdük ritmini dinle ve aynen çal; ürünleri Çiftçi Mert'e sat.", u: [["sut", .4], ["yun", .3], ["yumurta", .3]] }
];
const msE = { olta: ["Olta"], balta: ["Balta"], capa: ["Çapa"], sepet: ["Sepet"], merdane: ["Merdane"], degnek: ["Çoban Değneği"], sazan: ["Sazan", 6], alabalik: ["Alabalık", 11], odun: ["Odun", 3], kutuk: ["Meşe Kütük", 10], domates: ["Domates", 5], havuc: ["Havuç", 4], bugday: ["Buğday", 6], elma: ["Elma", 4], armut: ["Armut", 5], uzum: ["Üzüm", 7], simit: ["Simit", 5], ekmek: ["Ekmek", 6], sut: ["Süt", 6], yun: ["Yün", 10], yumurta: ["Yumurta", 3], yayin: ["Yayın Balığı", 30], altinbalik: ["Altın Balık", 100], carik: ["Eski Çizme", 1] };
const msA = { "Balıkçı Nedim": ["sazan", "alabalik", "yayin", "altinbalik", "carik"], "Kampçı Deniz": ["odun", "kutuk"], "Pazarcı Hatice": ["domates", "havuc", "yumurta"], "Fırıncı Selim": ["bugday", "simit", "ekmek"], "Meyveci Rıza": ["elma", "armut", "uzum"], "Çiftçi Mert": ["sut", "yun", "yumurta"] };
const msS = [["balikci", 33, 31, 1], ["balikci", 34, 29, 2], ["balikci", 71, 60, 2], ["balikci", 78, 65, 3], ["oduncu", 30, 54], ["oduncu", 36, 58], ["oduncu", 32, 62], ["oduncu", 27, 58], ["oduncu", 38, 52], ["oduncu", 28, 48], ["ciftci", 14, 42], ["ciftci", 17, 52], ["ciftci", 76, 15], ["manav", 54, 43], ["manav", 58, 43], ["manav", 56, 40], ["firinci", 11, 36], ["firinci", 15, 36], ["coban", 80, 22], ["coban", 83, 24]].map(([j, x, y, d]) => ({ j, x: x * T + 8, y: y * T + 12, cd: 0, d }));
// --- Piksel ikonlar (12x12, kontürlü) ---
const msF = (a, b) => g => { R(g, a, 1, 4, 8, 5); R(g, a, 3, 3, 4, 1); R(g, a, 9, 3, 2, 2); R(g, a, 9, 8, 2, 2); R(g, a, 9, 5, 1, 3); R(g, b, 2, 7, 6, 2); R(g, b, 4, 2, 3, 1); R(g, "#2a1d14", 2, 5, 1, 1); };
const msD = {
  coin: g => { disk(g, 6, 6, 5, "#b8862e"); disk(g, 6, 6, 4, "#e8b83e"); disk(g, 6, 6, 3, "#ffd257"); R(g, "#b8862e", 5, 4, 2, 5); R(g, "#fff3b0", 3, 3, 2, 1); R(g, "#fff3b0", 3, 4, 1, 1); },
  canta: g => { R(g, "#6e4526", 3, 0, 6, 2); R(g, "#a9743f", 1, 2, 10, 9); R(g, "#c98e52", 1, 2, 10, 1); R(g, "#8a5a35", 1, 2, 10, 3); R(g, "#6e4526", 1, 9, 10, 2); R(g, "#ffd257", 5, 5, 2, 2); R(g, "#8a5a35", 3, 7, 6, 2); },
  olta: g => { for (let i = 0; i < 9; i++) R(g, "#a9743f", 1 + i, 10 - i, 2, 1); R(g, "#f4f0e4", 10, 1, 1, 7); R(g, "#d9534f", 9, 8, 3, 3); R(g, "#fff", 9, 8, 1, 1); },
  balta: g => { R(g, "#8a5a35", 5, 3, 2, 9); R(g, "#6e4526", 6, 3, 1, 9); R(g, "#bdb7ad", 1, 1, 6, 5); R(g, "#e8e8ee", 1, 1, 1, 5); R(g, "#8d877e", 5, 5, 2, 1); },
  capa: g => { R(g, "#8a5a35", 5, 0, 2, 10); R(g, "#6e4526", 6, 0, 1, 10); R(g, "#bdb7ad", 1, 9, 9, 2); R(g, "#e8e8ee", 1, 9, 9, 1); },
  sepet: g => { R(g, "#a9743f", 2, 1, 1, 4); R(g, "#a9743f", 9, 1, 1, 4); R(g, "#a9743f", 2, 1, 8, 1); R(g, "#d9534f", 3, 4, 2, 2); R(g, "#7ab648", 6, 4, 2, 2); R(g, "#c98e52", 1, 5, 10, 6); R(g, "#a9743f", 1, 7, 10, 1); R(g, "#8a5a35", 1, 10, 10, 1); },
  merdane: g => { R(g, "#a9743f", 0, 5, 2, 2); R(g, "#a9743f", 10, 5, 2, 2); R(g, "#e0b062", 2, 3, 8, 6); R(g, "#f6dd9a", 2, 3, 8, 1); R(g, "#c98f3a", 2, 8, 8, 1); },
  degnek: g => { R(g, "#8a5a35", 7, 3, 2, 9); R(g, "#a9743f", 8, 3, 1, 9); R(g, "#8a5a35", 4, 1, 5, 2); R(g, "#8a5a35", 3, 2, 2, 4); },
  sazan: msF("#c98f3a", "#e8c777"),
  alabalik: g => { msF("#8fb0c8", "#dbeaf2")(g); R(g, "#d9534f", 4, 5, 1, 1); R(g, "#d9534f", 6, 6, 1, 1); R(g, "#d9534f", 5, 4, 1, 1); },
  odun: g => { R(g, "#8a5a35", 0, 2, 11, 4); R(g, "#a9743f", 0, 6, 11, 4); R(g, "#e0b062", 0, 2, 2, 4); R(g, "#e0b062", 0, 6, 2, 4); R(g, "#6e4526", 3, 5, 7, 1); },
  kutuk: g => { R(g, "#8a5a35", 0, 3, 9, 7); R(g, "#a9743f", 0, 3, 9, 1); disk(g, 9, 6, 3, "#e0b062"); disk(g, 9, 6, 1, "#a9743f"); },
  domates: g => { disk(g, 6, 7, 4, "#d9342b"); R(g, "#ff7b6b", 4, 5, 2, 1); R(g, "#3f8a3a", 3, 2, 6, 2); R(g, "#3f8a3a", 5, 1, 2, 1); },
  havuc: g => { R(g, "#e8963c", 3, 3, 4, 2); R(g, "#e8963c", 4, 5, 4, 2); R(g, "#e8963c", 5, 7, 3, 2); R(g, "#e8963c", 7, 9, 2, 1); R(g, "#c97a2a", 5, 5, 1, 1); R(g, "#4f9c4a", 0, 0, 3, 2); R(g, "#6cb85a", 1, 2, 3, 1); },
  bugday: g => { R(g, "#d4ae5a", 5, 4, 1, 8); for (const [y, x] of [[0, 5], [2, 3], [2, 7], [4, 3], [4, 7]]) R(g, "#e8c777", x, y, 2, 2); R(g, "#f6dd9a", 5, 0, 1, 2); },
  elma: g => { disk(g, 6, 7, 4, "#d9534f"); R(g, "#ff8a7a", 4, 5, 2, 1); R(g, "#6e4526", 6, 2, 1, 2); R(g, "#4f9c4a", 7, 2, 3, 2); },
  armut: g => { disk(g, 6, 8, 4, "#b9c23c"); disk(g, 6, 4, 2, "#b9c23c"); R(g, "#d9e06a", 4, 7, 1, 2); R(g, "#6e4526", 6, 0, 1, 2); },
  uzum: g => { for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) disk(g, 2 + r + i * 2, 3 + r * 2, 1, (i + r) % 2 ? "#6c3df4" : "#8a5de8"); R(g, "#4f9c4a", 5, 0, 3, 2); },
  simit: g => { disk(g, 6, 6, 5, "#c98f3a"); g.clearRect(4, 4, 4, 4); R(g, "#e0b062", 3, 2, 6, 1); for (const [x, y] of [[2, 5], [9, 5], [5, 2], [6, 9], [3, 8], [8, 3]]) R(g, "#f4f0e4", x, y, 1, 1); },
  ekmek: g => { R(g, "#c98f3a", 1, 4, 10, 6); R(g, "#e0b062", 2, 3, 8, 2); R(g, "#a9743f", 1, 9, 10, 1); for (const x of [3, 6, 9]) R(g, "#a9743f", x, 4, 1, 3); },
  sut: g => { R(g, "#f4f0e4", 3, 4, 6, 8); R(g, "#d9d2bf", 3, 10, 6, 2); R(g, "#f4f0e4", 4, 1, 4, 3); R(g, "#4a7fd6", 3, 0, 6, 2); R(g, "#9fd6ee", 4, 6, 4, 3); },
  yun: g => { disk(g, 6, 6, 5, "#f4f0e4"); disk(g, 4, 4, 3, "#fbf9f2"); R(g, "#d9d2bf", 5, 9, 5, 1); R(g, "#d9d2bf", 8, 5, 1, 3); },
  yumurta: g => { disk(g, 6, 8, 3, "#f1e6c8"); disk(g, 6, 5, 2, "#f1e6c8"); R(g, "#fff", 5, 4, 1, 2); R(g, "#d9c9a0", 5, 10, 3, 1); },
  yayin: g => { msF("#5b6b7a", "#9aa8b4")(g); R(g, "#5b6b7a", 0, 6, 2, 1); R(g, "#5b6b7a", 0, 8, 2, 1); R(g, "#3d4a56", 3, 4, 5, 1); },
  altinbalik: g => { msF("#ffb52e", "#ffe08a")(g); R(g, "#fff3b0", 4, 4, 2, 1); R(g, "#fff", 10, 0, 1, 3); R(g, "#fff", 9, 1, 3, 1); },
  carik: g => { R(g, "#6e4526", 3, 0, 4, 8); R(g, "#6e4526", 3, 7, 8, 3); R(g, "#8a5a35", 3, 0, 1, 8); R(g, "#4f351d", 3, 9, 8, 1); R(g, "#4f9c4a", 8, 6, 2, 1); }
};
Object.assign(msD, {
  limonata: g => { R(g, "#cfeefa", 2, 3, 1, 8); R(g, "#cfeefa", 9, 3, 1, 8); R(g, "#cfeefa", 2, 11, 8, 1); R(g, "#fff3a0", 3, 4, 6, 7); R(g, "#ffe066", 3, 4, 6, 1); R(g, "#f4f0e4", 2, 3, 8, 1); R(g, "#d9534f", 6, 0, 1, 5); disk(g, 9, 3, 2, "#ffd257"); },
  ayran: g => { R(g, "#cfd9e6", 2, 3, 1, 8); R(g, "#cfd9e6", 9, 3, 1, 8); R(g, "#cfd9e6", 2, 11, 8, 1); R(g, "#f4f0e4", 3, 3, 6, 8); R(g, "#ffffff", 3, 2, 6, 2); R(g, "#dfe6ee", 3, 9, 6, 2); R(g, "#d9534f", 4, 0, 1, 3); },
  portakal: g => { R(g, "#cfeefa", 2, 3, 1, 8); R(g, "#cfeefa", 9, 3, 1, 8); R(g, "#cfeefa", 2, 11, 8, 1); R(g, "#ff9f2e", 3, 4, 6, 7); R(g, "#ffb85c", 3, 4, 6, 1); R(g, "#f4f0e4", 2, 3, 8, 1); disk(g, 9, 3, 2, "#ff8a1f"); R(g, "#ffd08a", 9, 2, 1, 2); },
  soguk: g => { R(g, "#cfeefa", 2, 3, 1, 8); R(g, "#cfeefa", 9, 3, 1, 8); R(g, "#cfeefa", 2, 11, 8, 1); R(g, "#c9792f", 3, 4, 6, 7); R(g, "#e6f6ff", 4, 5, 2, 2); R(g, "#e6f6ff", 7, 7, 2, 2); R(g, "#6cb85a", 8, 1, 2, 2); R(g, "#f4f0e4", 2, 3, 8, 1); },
  cay: g => { R(g, "#f4f0e4", 1, 10, 10, 2); R(g, "#d9d2bf", 1, 11, 10, 1); R(g, "#f1e6c8", 3, 3, 6, 1); R(g, "#b8472e", 3, 4, 6, 4); R(g, "#d9603f", 3, 4, 1, 4); R(g, "#b8472e", 4, 8, 4, 2); R(g, "#f4f0e4", 5, 0, 1, 2); R(g, "#f4f0e4", 7, 1, 1, 2); },
  gozleme: g => { disk(g, 6, 6, 5, "#e8c777"); disk(g, 6, 6, 4, "#f2d58a"); for (const [x, y] of [[3, 4], [8, 3], [5, 8], [8, 7], [4, 6]]) R(g, "#b8862e", x, y, 2, 1); R(g, "#c99a3e", 2, 6, 9, 1); R(g, "#4f9c4a", 6, 3, 1, 1); },
  misir: g => { R(g, "#ffd257", 4, 0, 4, 9); R(g, "#ffe38a", 4, 0, 1, 9); for (let y = 1; y < 9; y += 2) R(g, "#d9a441", 4, y, 4, 1); R(g, "#7ab648", 3, 6, 6, 5); R(g, "#4f9c4a", 3, 8, 6, 3); R(g, "#a9743f", 5, 11, 2, 1); }
});
const msIC = {}, msSP = {};
const msI = id => msIC[id] || (msIC[id] = kon(mk(14, 14, g => {
  g.translate(1, 1);
  const ciz = msD[id];
  if (typeof ciz === "function") ciz(g);
  else {
    // Önceki sürümden kalmış tanımsız eşyalar için güvenli ikon.
    R(g, "#7b8794", 2, 2, 9, 9); R(g, "#e8edf2", 3, 3, 7, 7);
    R(g, "#536170", 5, 4, 3, 1); R(g, "#536170", 7, 5, 1, 2);
    R(g, "#536170", 5, 8, 3, 1);
  }
}), [52, 36, 22]));
const msSpr = j => msSP[j.id] || (msSP[j.id] = golge(kon(mk(26, 36, c => { R(c, "#6e4526", 12, 20, 2, 14); R(c, "#8a5a35", 12, 20, 1, 14); R(c, "#6e4526", 1, 1, 24, 20); R(c, "#a9743f", 2, 2, 22, 18); R(c, j.r, 2, 2, 22, 3); R(c, "#c98e52", 2, 5, 22, 1); R(c, "#ffffff30", 2, 6, 22, 1); c.drawImage(msI(j.alet), 6, 5); }), [38, 24, 44]), 13, 34, 8, 2));
const msJb = () => msJ.find(j => j.id === k.job);
if (!k.env) k.env = {}; k.para = k.para | 0;
const msHud = () => { const b = kok.querySelector("#mh-pa b"); if (b) b.textContent = k.para; };
const msEkle = (id, n, nb) => { const jb = msJb(), kp = msKap(); if (!nb && jb && k.usta && k.usta[jb.id] && jb.u.some(u => u[0] === id) && Math.random() < .25) n++; if (!k.env[id] && Object.keys(k.env).length >= kp.tur) return false; if ((k.env[id] || 0) + n > kp.yig) return false; k.env[id] = (k.env[id] || 0) + n; kaydet(); return true; };
const msIk = (id, n, al) => { const d = document.createElement("div"); d.className = "ms-sl" + (al ? " al" : ""); d.innerHTML = '<canvas width="14" height="14"></canvas>' + (n > 1 ? "<b></b>" : ""); d.querySelector("canvas").getContext("2d").drawImage(msI(id), 0, 0); if (n > 1) d.querySelector("b").textContent = n; return d; };
{ const u = $("mh-u"), pa = document.createElement("span"), bg = document.createElement("button"); pa.className = "mh-c"; pa.id = "mh-pa"; pa.innerHTML = '<canvas class="mh-ci" width="14" height="14"></canvas><b></b>'; bg.className = "mh-c"; bg.id = "mh-bg"; bg.setAttribute("aria-label", "Çanta"); bg.innerHTML = '<canvas class="mh-ci" width="14" height="14"></canvas>'; u.append(pa, bg); pa.querySelector("canvas").getContext("2d").drawImage(msI("coin"), 0, 0); bg.querySelector("canvas").getContext("2d").drawImage(msI("canta"), 0, 0); msHud(); bg.onclick = () => msAc(); }
// ---------- Açlık ----------
const msYem = { sazan: 12, alabalik: 18, yayin: 35, domates: 8, havuc: 8, elma: 10, armut: 10, uzum: 8, simit: 20, ekmek: 25, sut: 15, yumurta: 12 };
if (typeof k.tok !== "number") k.tok = 80;
const msTok = () => { const nn = kok.querySelector("#mh-acn"); if (nn) nn.textContent = Math.round(k.tok) + "%"; const b = kok.querySelector("#mh-acb"); if (b) { b.style.width = Math.max(0, k.tok) + "%"; b.style.background = k.tok < 20 ? "#d9534f" : k.tok < 45 ? "#e8a33d" : "#6fbf4a"; } };
{ const ac = document.createElement("span"); ac.className = "mh-c"; ac.id = "mh-ac"; ac.innerHTML = '<canvas class="mh-ci" width="14" height="14"></canvas><i style="display:inline-block;width:54px;height:10px;border:2px solid #1d3a2f;background:#3a3a44;vertical-align:middle;margin:0 4px"><i id="mh-acb" style="display:block;height:100%"></i></i><b id="mh-acn" style="font-size:12px"></b>'; ac.querySelector("canvas").getContext("2d").drawImage(msI("simit"), 0, 0); ac.title = "Tokluk"; $("mh-u").append(ac); msTok();
  let sa = 0; const id = setInterval(() => { if (!kok.isConnected) return clearInterval(id); if (!basladi || dur || geciste) return; const o = k.tok; k.tok = Math.max(0, k.tok - .06); if (o >= 20 && k.tok < 20) bil("Karnın acıkıyor…"); if (o > 0 && k.tok === 0) bil("Çok açsın! Yavaş yürüyorsun, bir şeyler ye"); msTok(); if (++sa % 20 === 0) kaydet(); }, 1000); }
let msMg = null;
Object.defineProperty(ETIKET, "is", { get: () => msMg ? msMg.lb : (msJb() || {}).ey || "Çalış" });
const msDene = dene => { crDene(dene); dene("market", MK.x, MK.y + 6, 30); { const q = svNokta(); if (q) dene("svorman", q.x, q.y, 28); } if (k.job) for (const s of msS) if (s.j === k.job && !(s.j === "oduncu" && performance.now() < s.cd)) dene("is", s.x, s.y, 24, { s }); };
const msCiz = (L, ox, oy, t, gor, luz, d) => { pzFlama(L, ox, oy, gor); crCiz(L, ox, oy, t, gor, luz, d); arCiz(L, ox, oy, t, gor); const j = msJb(); if (!j) return; if (msMg && msMg.d) { const m = msMg, hx = p.x + (m.d[0] > 0 ? 9 : m.d[0] < 0 ? -9 : 0), hy = p.y - 14; L.push([p.y + 1, () => { const bx = p.x + m.d[0], by = p.y + m.d[1] + Math.sin(t * 3) + (m.ph === "bite" ? Math.abs(Math.sin(t * 30)) * 4 : 0); for (let i = 0; i <= 14; i++) { const u = i / 14; R(c, "#f4f0e4", Math.round(hx + (bx - hx) * u + ox), Math.round(hy + (by - hy) * u + Math.sin(u * 3.14) * -5 + oy), 1, 1); } R(c, "#f4f0e4", Math.round(bx + ox) - 1, Math.round(by + oy) - 3, 3, 2); R(c, "#d9534f", Math.round(bx + ox) - 1, Math.round(by + oy) - 1, 3, 2); if (m.ph === "bite") R(c, "#9fe0f5", Math.round(bx + ox) - 4, Math.round(by + oy) + 1, 9, 1); }]); }
  const now = performance.now(); for (const s of msS) if (s.j === "oduncu") { const tx = s.x / T | 0, ty = s.y / T | 0; engel[ty][tx] = j.id === "oduncu" && now >= s.cd && Math.hypot(p.x - s.x, p.y - s.y) > 16 ? 1 : 0; }
  if (j.id === "oduncu") { for (const s of msS) if (s.j === "oduncu" && gor(s.x, s.y, 40)) L.push([s.y, () => { const X = Math.round(s.x + ox), Y = Math.round(s.y + oy), fa = now - (s.fa || -9e9);
    if (fa < 700) { const a = Math.min(1, fa / 700); c.save(); c.translate(X, Y + 3); c.rotate(s.fd * a * a * 1.45); c.drawImage(S.cam, -17, -57); c.restore(); } else if (now < s.cd) { if (s.cd - now > 5000) c.drawImage(S.kutuk, X - 14, Y - 7); else { c.drawImage(S.cali, X - 11, Y - 17); } } else { const sh = now - (s.sh || -9e9) < 220 ? Math.round(Math.sin(now * .06) * 2) : 0; c.drawImage(S.cam, X - 17 + sh, Y - 54); if (now >= (s.kilit || 0)) { const b = Math.round(Math.sin(t * 4 + s.x) * 1.5); R(c, "#1d3a2f", X - 4, Y - 66 + b, 8, 8); R(c, "#ffd257", X - 3, Y - 65 + b, 6, 6); R(c, "#fff3b0", X - 2, Y - 64 + b, 2, 2); } } }]); return; }
  for (const s of msS) if (s.j === j.id && gor(s.x, s.y, 24)) L.push([s.y, () => { const X = Math.round(s.x + ox), Y = Math.round(s.y + oy), bk = now < s.cd; c.globalAlpha = bk ? .55 : 1; c.drawImage(msSpr(j), X - 13, Y - 34); c.globalAlpha = 1; if (!bk) { const b = Math.round(Math.sin(t * 4 + s.x) * 1.5); R(c, "#1d3a2f", X - 4, Y - 44 + b, 8, 8); R(c, "#ffd257", X - 3, Y - 43 + b, 6, 6); R(c, "#fff3b0", X - 2, Y - 42 + b, 2, 2); } }]); };
const msVer = id => { if (!k.env) k.env = {}; for (const j of msJ) delete k.env[j.alet]; k.job = id; k.env[msJb().alet] = 1; kaydet(); };
const msIs = async s => { const j = msJb(); if (!j) return; const bt = dokunmatik ? "sağdaki düğmeye" : "E tuşuna"; k.rg = k.rg || {}; if (!k.rg[j.id] && MSR[j.id]) { k.rg[j.id] = 1; kaydet(); return diyalog("Rehber", MSR[j.id].map(x => x.replace("{b}", bt)), () => msIs(s)); }
  if (j.id === "balikci") return msBalik(s); if (j.id === "ciftci") return msHasat(s); if (j.id === "manav") return msMeyve(s); if (j.id === "firinci") return msFirin(s); if (j.id === "coban") return msKoyun(s); if (j.id === "oduncu") { const n = performance.now(); if (n < s.cd) return bil("Ağaç yeniden büyüyor…"); if (n < (s.kilit || 0)) return bil("Elin acıyor, biraz dinlen."); const kp = msKap(); if ((k.env.odun || 0) > kp.yig - 4 || (!k.env.odun && Object.keys(k.env).length >= kp.tur)) return bil("Çantan dolu, önce sat!"); return msKes(s); } if (performance.now() < s.cd) return bil("Burası yenileniyor, biraz bekle."); geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0; const pg = document.createElement("div"); pg.className = "mh-pg"; pg.innerHTML = "<span></span><div><i></i></div>"; pg.firstChild.textContent = j.ms; kok.append(pg); const br = pg.querySelector("i");
  for (let i = 1; i <= 10; i++) { await bekle(110); br.style.width = i * 10 + "%"; if (i % 3 === 0) nota(300 + i * 30, .05, .03, "square", .004, false); } pg.remove(); geciste = false;
  let r = Math.random(), id = j.u[j.u.length - 1][0]; for (const [i2, pr] of j.u) if ((r -= pr) < 0) { id = i2; break; } const n = Math.random() < .3 ? 2 : 1;
  if (!msEkle(id, n)) return bil("Çantan dolu!"); s.cd = performance.now() + 8000; bil("+" + n + " " + msE[id][0]); nota(880, .1, .04, "triangle", .005, false); nota(1175, .12, .03, "triangle", .005, false, ac && ac.currentTime + .08); for (let i = 0; i < 5; i++) parcacik.push({ x: s.x + (Math.random() - .5) * 10, y: s.y - 24, vx: (Math.random() - .5) * 24, vy: -14 - Math.random() * 16, o: 1 }); };
const MSR = { firinci: ["Fırıncılıkta müşteri siparişi gelir: SİMİT mi EKMEK mi isteniyor, dikkat et.", "Tepsi sırayla simit, ekmek ve yanık ürünleri gösterir. İstenen ürün görünce {b} bas.", "Yanlış ürün ya da YANIK ürüne basarsan müşteri geri çevirir. Hiç basmazsan müşteri sıkılıp gider.", "4 siparişin dördünü de doğru yaparsan ekstra ürün kazanırsın. Fırın yaklaşık 45 saniye dinlenir."], coban: ["Çobanlıkta düdük ritmi çalarsın. Önce çoban bir ritim çalar, ekranda noktalar belirir.", "Ritim bitince aynı aralıklarla {b} bas. Kısa ve uzun beklemeleri aynen tekrarla.", "3 tur vardır, her tur bir nota daha uzar. Ritim tutarsa sürü sakinleşir ve ürün verir.", "Çiftlik yaklaşık 45 saniye dinlenir."], ciftci: ["Hasat 3 bitkiden oluşur. Her bitki yavaşça olgunlaşır; çubukta yeşil bir alan çıkar.", "Çizgi YEŞİL alana girince {b} bas. Erken basarsan ürün ham kalır, geç kalırsan çürür.", "Yeşilin tam ortası MÜKEMMEL hasattır ve bazen fazladan ürün verir. Her bitki bir öncekinden hızlı olgunlaşır.", "Tarla hasattan sonra yaklaşık 35 saniye dinlenir."], manav: ["Meyve toplama 5 meyveden oluşur. Meyve düşerken sepet alanı yeşil görünür.", "Meyve sepet alanına girince {b} bas ve yakala. Erken basarsan kaçar, geç kalırsan yere düşer.", "Kırmızı uyarılı ÇÜRÜK meyveye dokunma! Dokunursan sepetteki bir ürün bozulur.", "Ağaç topladıktan sonra yaklaşık 45 saniye dinlenir."], balikci: ["Balık tutmak 3 adımdır. 1) Olta atınca şamandırayı izle ve bekle.", "2) Şamandıra batıp ekranda ŞİMDİ BAS yazınca hemen {b} bas. Geç kalırsan balık kaçar, erken basarsan ürker.", "3) Balığı sar: {b} art arda bas. Uyarı KIRMIZI olunca (ÇEKİYOR!) basma, yoksa ip kopar ve 2 altın kaybedersin.", "Nadir balıklar çok direnir ama çok değerlidir. İyi şanslar!"], oduncu: ["Ağaca yaklaş ve {b} bas. Çubukta yeşil bir alan çıkar.", "Gezen çizgi yeşil alandayken {b} bas ve ağaca vur. Yeşilin tam ortası MÜKEMMEL vuruştur.", "3 doğru vuruşta ağaç devrilir. Mükemmel vuruşlar fazladan odun ve nadir meşe kütük getirir.", "3 kez ıskalarsan balta seker, elin acır ve ağacın başında bir süre dinlenirsin.", "Kesilen ağaç yaklaşık 14 saniyede yeniden büyür."] };
const msKes = async s => { geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0; p.yon = p.x < s.x ? 2 : 1;
  const pg = document.createElement("div"); pg.className = "mh-pg w"; pg.innerHTML = '<span></span><div class="rt"><b></b><i></i></div><small></small>'; kok.append(pg); const tx = pg.querySelector("span"), zn = pg.querySelector("b"), mr = pg.querySelector("i"), sm = pg.querySelector("small");
  let hit = 0, miss = 0, per = 0, pos = 0, dr = 1, zl = 0, spd = .9, fin; const zw = () => 26 - hit * 3, yz = () => { zl = 8 + Math.random() * (84 - zw()); zn.style.left = zl + "%"; zn.style.width = zw() + "%"; }, st = () => { sm.textContent = "Doğru vuruş " + hit + "/3   ·   Iskalama " + miss + "/3"; };
  tx.textContent = "Çizgi YEŞİLDEYKEN düğmeye bas!";
  const son = await new Promise(res => { yz(); st(); let last = performance.now(); const iv = setInterval(() => { const n = performance.now(); pos += dr * spd * (n - last) / 1000; last = n; if (pos >= 1) { pos = 1; dr = -1; } else if (pos <= 0) { pos = 0; dr = 1; } mr.style.left = pos * 100 + "%"; }, 30); fin = x => { clearInterval(iv); res(x); };
    msMg = { lb: "VUR!", tap() { const w = zw(), ok = pos * 100 >= zl && pos * 100 <= zl + w, pf = ok && Math.abs(pos * 100 - (zl + w / 2)) < w * .22; s.sh = performance.now();
      if (ok) { hit++; if (pf) per++; tx.textContent = pf ? "MÜKEMMEL!" : "İyi vuruş!"; nota(130, .08, .07, "square", .003, false); nota(pf ? 520 : 330, .05, .03, "triangle", .003, false); for (let i = 0; i < 4; i++) parcacik.push({ x: s.x + (Math.random() - .5) * 8, y: s.y - 14, vx: (Math.random() - .5) * 30, vy: -10 - Math.random() * 16, o: .8 }); spd += .25; if (hit >= 3) return fin("ok"); yz(); }
      else { miss++; tx.textContent = "Balta sekti!"; nota(90, .15, .05, "sawtooth", .003, false); if (miss >= 3) return fin("sekti"); } st(); } }; });
  msMg = null; pg.remove(); geciste = false; const now = performance.now();
  if (son === "sekti") { s.kilit = now + 4000; return bil("Balta sekti, elin acıdı! Biraz dinlen."); }
  s.cd = now + 14000; s.fa = now; s.fd = p.x < s.x ? 1 : -1; const n = 1 + (per >= 2 ? 1 : 0) + (Math.random() < .2 ? 1 : 0), kt = Math.random() < .06 + .12 * per; msEkle("odun", n); if (kt) msEkle("kutuk", 1);
  bil("+" + n + " Odun" + (kt ? " ve nadir Meşe Kütük!" : "") + (per ? "  (" + per + " mükemmel)" : "")); [392, 523, 659].forEach((f, i) => nota(f, .12, .04, "square", .004, false, ac && ac.currentTime + i * .06)); };
const msFB = [["sazan", .5, 1, .45], ["alabalik", .28, 1.4, .55], ["yayin", .1, 2.3, .75], ["altinbalik", .04, 2.8, .9], ["carik", .08, 0, 0]];
const msTap = () => { if (!msMg) return false; msMg.tap(); return true; };
const msBalik = async s => { const D = { 0: [0, 26], 1: [-28, 4], 2: [28, 4], 3: [0, -26] }, yn = s.d | 0; geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0; p.yon = yn;
  const pg = document.createElement("div"); pg.className = "mh-pg"; pg.innerHTML = '<span></span><small>Yakalama</small><div><i></i></div><small>İp gerilimi (dolmasın!)</small><div class="t"><i></i></div>'; kok.append(pg); const tx = pg.querySelector("span"), bi = pg.querySelector("div i"), ti = pg.querySelector(".t i"), say = (m, c, lb) => { tx.textContent = m; pg.className = "mh-pg " + c; if (msMg && lb) msMg.lb = lb; };
  const gece = getD() > .5, wf = f => f[1] * (gece && f[2] > 2 ? 2 : 1); let F = msFB[0], r = Math.random() * msFB.reduce((a, f) => a + wf(f), 0); for (const f of msFB) { r -= wf(f); if (r < 0) { F = f; break; } }
  const son = await new Promise(res => { let ph = "wait", t0 = performance.now(), last = t0, wt = 2000 + Math.random() * 3200, pr = 0, ge = 0, pull = false, pt = 0, iv;
    const fin = x => { clearInterval(iv); res(x); }; say("1/3  BEKLE: şamandıra batınca düğmeye bas", "w"); nota(240, .12, .04, "triangle", .005, false);
    msMg = { lb: "Bekle", d: D[yn], get ph() { return ph; }, tap() { if (ph === "wait") fin("erken"); else if (ph === "bite") { if (F[0] === "carik") return fin("ok"); ph = "fight"; pt = 600; say("3/3  SAR: düğmeye art arda bas", "ok", "SAR!"); nota(700, .1, .05, "square", .005, false); } else if (ph === "fight") { if (pull) ge += 26; else { pr += 9 / Math.max(.6, F[2]); ge += 7; } nota(420 + pr * 3, .04, .02, "square", .003, false); } } };
    iv = setInterval(() => { const n = performance.now(), dt = Math.min(.1, (n - last) / 1000); last = n;
      if (ph === "wait" && n - t0 > wt) { ph = "bite"; t0 = n; say("2/3  ŞİMDİ BAS! Balık yedi!", "by", "ÇEK!"); nota(900, .15, .06, "square", .004, false); } else if (ph === "bite" && n - t0 > 900) fin("kacti");
      else if (ph === "fight") { pt -= dt * 1000; if (pt <= 0) { pull = !pull; pt = pull ? 500 + Math.random() * 600 * F[3] + 300 : (900 + Math.random() * 900) / (.6 + F[3]); if (pull) say("ÇEKİYOR! Basma, bırak!", "pl", "BIRAK"); else say("SAR! Art arda bas", "ok", "SAR!"); } if (pull) { ge += 16 * dt * (.6 + F[3]); pr = Math.max(0, pr - 5 * dt * F[2]); } else ge = Math.max(0, ge - 40 * dt); if (pr >= 100) fin("ok"); else if (ge >= 100) fin("kopti"); }
      bi.style.width = Math.min(100, pr) + "%"; ti.style.width = Math.min(100, ge) + "%"; }, 50); });
  msMg = null; pg.remove(); geciste = false;
  if (son === "erken") return bil("Erken çektin, balık ürktü."); if (son === "kacti") return bil("Geç kaldın, balık kaçtı!");
  if (son === "kopti") { const z = Math.min(k.para, 2); k.para -= z; kaydet(); msHud(); nota(160, .3, .06, "sawtooth", .005, false); return bil("İp koptu, balık kaçtı!" + (z ? " (-" + z + " altın)" : "")); }
  if (!msEkle(F[0], 1)) return bil("Çantan dolu!"); const nd = F[2] > 2; bil((nd ? "NADİR! " : "") + msE[F[0]][0] + " yakaladın!"); [523, 659, 784, 1047].forEach((f, i) => nota(f, .14, .05, "square", .004, false, ac && ac.currentTime + i * .07)); for (let i = 0; i < (nd ? 14 : 5); i++) parcacik.push({ x: p.x + (Math.random() - .5) * 12, y: p.y - 20, vx: (Math.random() - .5) * 30, vy: -14 - Math.random() * 20, o: 1 }); };
const msSes = (a, d = .12) => a.forEach((f, i) => nota(f, d, .04, "square", .004, false, ac && ac.currentTime + i * .06));
const msTur = j => { let r = Math.random(); for (const [i2, pr] of j.u) if ((r -= pr) < 0) return i2; return j.u[j.u.length - 1][0]; };
const msOturum = async (s, j, adet, cd, tur) => {
  if (performance.now() < s.cd) return bil("Burası yenileniyor, biraz bekle.");
  if (Object.keys(k.env).length >= msKap().tur - 1) return bil("Çantan dolu, önce sat!");
  geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0;
  const pg = document.createElement("div"); pg.className = "mh-pg w"; pg.innerHTML = '<span></span><div class="rt"><b></b><i></i></div><small></small>'; kok.append(pg);
  const tx = pg.querySelector("span"), zn = pg.querySelector("b"), mr = pg.querySelector("i"), sm = pg.querySelector("small"), kz = {};
  const tek = (hiz, zl, zw, lb, bad) => new Promise(done => { let pos = 0, last = performance.now(), fin; zn.style.left = zl + "%"; zn.style.width = zw + "%"; mr.style.left = "0%";
    const iv = setInterval(() => { const n = performance.now(); pos += hiz * (n - last) / 1000; last = n; mr.style.left = Math.min(pos, 1) * 100 + "%"; if (pos >= 1) fin("gec"); }, 30);
    fin = x => { clearInterval(iv); msMg = null; done(x); };
    msMg = { lb, tap() { const v = pos * 100; fin(v < zl ? "erken" : v <= zl + zw ? (Math.abs(v - (zl + zw / 2)) < zw * .25 ? "mukemmel" : "iyi") : "gec"); } }; });
  const ekle = (id, n) => { kz[id] = (kz[id] || 0) + n; }, dus = () => { const l = Object.keys(kz).filter(i => kz[i] > 0); if (l.length) kz[l[l.length - 1]]--; };
  for (let i = 0; i < adet; i++) { await tur(i, { pg, tx, sm, tek, ekle, dus }); }
  msMg = null; pg.remove(); geciste = false; s.cd = performance.now() + cd;
  const l = Object.keys(kz).filter(id => kz[id] > 0); if (!l.length) { nota(160, .25, .05, "sawtooth", .005, false); return bil("Bu sefer eline bir şey geçmedi."); }
  let ok = [], dolu = false; for (const id of l) { if (msEkle(id, kz[id])) ok.push("+" + kz[id] + " " + msE[id][0]); else dolu = true; }
  if (!ok.length) return bil("Çantan dolu!"); bil(ok.join(", ") + (dolu ? " (çanta doldu)" : "")); msSes([523, 659, 784, 1047], .14);
  for (let i = 0; i < 6; i++) parcacik.push({ x: s.x + (Math.random() - .5) * 12, y: s.y - 22, vx: (Math.random() - .5) * 26, vy: -14 - Math.random() * 16, o: 1 });
};
const msHasat = s => { const j = msJb(); return msOturum(s, j, 3, 35000, async (i, c) => {
  c.pg.className = "mh-pg w"; c.sm.textContent = "Bitki " + (i + 1) + "/3"; c.tx.textContent = "Bitki olgunlaşıyor… YEŞİLDE hasat et, erken kesersen ham kalır!";
  await bekle(350 + Math.random() * 500); const id = msTur(j), zw = 22 - i * 3, zl = 52 + Math.random() * (40 - zw);
  const r = await c.tek(.3 + i * .08, zl, zw, "HASAT!"); const e = { mukemmel: "MÜKEMMEL! Birinci kalite.", iyi: "Güzel hasat!", erken: "Ham kaldı, ürün çıkmadı.", gec: "Fazla olgunlaştı, çürüdü." }[r];
  c.tx.textContent = e; if (r === "iyi" || r === "mukemmel") { c.ekle(id, 1 + (r === "mukemmel" && Math.random() < .4 ? 1 : 0)); nota(r === "iyi" ? 440 : 660, .08, .04, "triangle", .004, false); } else nota(150, .15, .04, "sawtooth", .004, false); await bekle(650); }); };
const msMeyve = s => { const j = msJb(), bozuk = Math.random() < .4 ? 2 : 1, B = new Set(); while (B.size < bozuk) B.add(1 + Math.floor(Math.random() * 4)); return msOturum(s, j, 5, 45000, async (i, c) => {
  const kt = B.has(i), id = msTur(j); c.pg.className = "mh-pg w"; c.sm.textContent = "Meyve " + (i + 1) + "/5"; c.tx.textContent = "Hazır ol…"; await bekle(450 + Math.random() * 700);
  c.pg.className = kt ? "mh-pg pl" : "mh-pg w"; c.tx.textContent = kt ? "ÇÜRÜK meyve! Dokunma, geçsin." : msE[id][0] + " düşüyor! Sepete gelince bas.";
  const r = await c.tek(.5 + i * .09, 68, 24 - i * 2, kt ? "DUR!" : "TUT!"); c.pg.className = "mh-pg w";
  if (kt) { if (r === "gec") c.tx.textContent = "İyi ki dokunmadın."; else { c.tx.textContent = "Çürük meyve! Sepetteki bir ürün bozuldu."; c.dus(); nota(150, .2, .05, "sawtooth", .004, false); } }
  else if (r === "iyi" || r === "mukemmel") { c.ekle(id, 1 + (r === "mukemmel" && Math.random() < .35 ? 1 : 0)); c.tx.textContent = r === "mukemmel" ? "MÜKEMMEL tutuş!" : "Yakaladın!"; nota(r === "iyi" ? 520 : 780, .08, .04, "triangle", .004, false); }
  else { c.tx.textContent = r === "erken" ? "Çok erken, meyve kaçtı." : "Yere düştü!"; nota(150, .12, .04, "sawtooth", .004, false); } await bekle(550); }); };
const msFirin = s => { const j = msJb(), ID = ["simit", "ekmek"], AD = { simit: "SİMİT", ekmek: "EKMEK", yanik: "YANIK!" }; let dg = 0;
  return msOturum(s, j, 4, 45000, async (i, c) => {
    c.pg.querySelector(".rt").style.display = "none"; c.pg.className = "mh-pg w"; const w = ID[Math.random() * 2 | 0];
    c.sm.textContent = "Sipariş " + (i + 1) + "/4"; c.tx.textContent = "Müşteri " + AD[w] + " istiyor! Tepside " + AD[w] + " görünce bas."; msMg = { lb: "Hazırlan", tap() {} }; await bekle(1100);
    const seq = []; for (let r = 0; r < 3; r++) seq.push(...["simit", "ekmek", "yanik"].sort(() => Math.random() - .5));
    const ms = Math.max(460, 720 - i * 70); let ix = 0, res = "gec";
    await new Promise(done => { let iv; const fin = x => { clearInterval(iv); msMg = null; res = x; done(); }, goster = () => { const y = seq[ix]; c.pg.className = y === "yanik" ? "mh-pg pl" : "mh-pg w"; c.sm.textContent = "Tepsi: " + AD[y]; nota(y === "yanik" ? 150 : 380 + (ix % 3) * 60, .05, .02, "square", .003, false); };
      msMg = { lb: "AL!", tap() { fin(seq[ix] === w ? "ok" : "yanlis"); } }; goster(); iv = setInterval(() => { if (++ix >= seq.length) return fin("gec"); goster(); }, ms); });
    c.pg.className = "mh-pg w";
    if (res === "ok") { dg++; c.ekle(w, 1); c.tx.textContent = "Taze ve sıcak! Müşteri memnun."; nota(660, .08, .04, "triangle", .004, false); }
    else { c.tx.textContent = res === "yanlis" ? "Yanlış ürün! Müşteri geri çevirdi." : "Müşteri beklemekten sıkıldı."; nota(150, .15, .04, "sawtooth", .004, false); }
    if (i === 3 && dg === 4) { c.ekle(ID[Math.random() * 2 | 0], 1); c.tx.textContent = "4/4 USTA FIRINCI! Ekstra ürün kazandın."; }
    await bekle(700); }); };
const msKoyun = s => { const j = msJb(); return msOturum(s, j, 3, 45000, async (i, c) => {
  c.pg.querySelector(".rt").style.display = "none"; c.pg.className = "mh-pg w"; const n = 3 + i, G = Array.from({ length: n - 1 }, () => Math.random() < .5 ? 420 : 760);
  c.sm.textContent = "○".repeat(n); c.tx.textContent = "Düdük " + (i + 1) + "/3 — Dinle: ritmi aklında tut…"; msMg = { lb: "Dinle", tap() {} }; await bekle(900);
  for (let b = 0; b < n; b++) { c.sm.textContent = "●".repeat(b + 1) + "○".repeat(n - b - 1); nota(700, .12, .04, "triangle", .004, false); if (b < n - 1) await bekle(G[b]); }
  await bekle(600); c.tx.textContent = "Şimdi sen çal! Aynı ritmi tekrarla."; c.sm.textContent = "○".repeat(n); const T0 = [];
  const r = await new Promise(done => { let tm; const fin = x => { clearTimeout(tm); msMg = null; done(x); };
    msMg = { lb: "ÇAL!", tap() { T0.push(performance.now()); nota(700, .1, .04, "triangle", .004, false); c.sm.textContent = "●".repeat(T0.length) + "○".repeat(n - T0.length); if (T0.length === 1) { clearTimeout(tm); tm = setTimeout(() => fin("gec"), G.reduce((a, b) => a + b, 0) + 2500); } if (T0.length >= n) fin("tam"); } };
    tm = setTimeout(() => fin("gec"), 6000); });
  let q = "kotu"; if (T0.length >= n) { const h = G.reduce((a, g, x) => a + Math.abs(T0[x + 1] - T0[x] - g), 0) / G.length; q = h < 100 ? "mukemmel" : h < 190 ? "iyi" : "kotu"; } else q = "yarim";
  if (q === "iyi" || q === "mukemmel") { c.ekle(msTur(j), 1 + (q === "mukemmel" && Math.random() < .4 ? 1 : 0)); c.tx.textContent = q === "mukemmel" ? "MÜKEMMEL ritim! Sürü sana güveniyor." : "Güzel! Sürü sakinleşti."; nota(q === "iyi" ? 520 : 780, .1, .04, "triangle", .004, false); }
  else { c.tx.textContent = q === "yarim" ? "Ritim yarım kaldı, sürü dağıldı." : "Ritim tutmadı, sürü ürktü."; nota(150, .15, .04, "sawtooth", .004, false); } await bekle(700); }); };
let msRhAcik = null, msHedef = !!k.rh;
const msRhKapa = () => { if (!msRhAcik) return; msRhAcik.remove(); msRhAcik = null; dur = false; ui(); };
const msRh = () => { if (msRhAcik) return msRhKapa(); if (!basladi || geciste || dlg || msAcik) return; kok.querySelector("#mh-dm")?.remove(); dur = true; ui(); sesHazir(); const cj = msJb();
  const e = msRhAcik = ekran(`<div class="ms-pn"><div class="ms-bas"><div><h2>Meslek Rehberi</h2><small>Nerede çalışılır?</small></div></div><div class="ms-rh"></div><div class="ms-ac"></div><div class="ms-bt"><button class="mh-bt a" id="rg"></button><button class="mh-bt" id="rk">Kapat</button></div></div>`); e.style.background = "#0f211acc";
  const L = e.querySelector(".ms-rh"), A = e.querySelector(".ms-ac"), rg = e.querySelector("#rg");
  for (const j of msJ) { const sc = cj && j.id === cj.id, d = document.createElement("div"), b = document.createElement("b"), t = document.createElement("span"); d.className = "ms-rc" + (sc ? " s" : ""); b.textContent = j.ad + (sc ? " (seçili)" : ""); t.textContent = j.yr + ". " + j.ac; d.append(b, t); L.append(d); }
  const yz = () => { rg.textContent = msHedef ? "Yönlendirmeyi kapat" : "Seçili mesleğe yönlendir"; rg.disabled = !cj; A.textContent = cj ? (msHedef ? "Ekranın üstündeki ok seni " + cj.ad + " çalışma yerine götürüyor." : "Seçili meslek: " + cj.ad + ". Çalışma yeri: " + cj.yr + ".") : "Önce çanta ekranından bir meslek seç."; };
  yz(); rg.onclick = () => { msHedef = !msHedef; k.rh = msHedef ? 1 : 0; kaydet(); yz(); if (msHedef) { msRhKapa(); bil("Yönlendirme açık: oku takip et"); } }; e.querySelector("#rk").onclick = msRhKapa; };
addEventListener("keydown", e => { if (e.repeat || !basladi) return; if (e.key === "g" || e.key === "G") { e.preventDefault(); msRh(); } else if (e.key === "Escape" && msRhAcik) msRhKapa(); });
{ const ok = document.createElement("div"); ok.id = "ms-ok"; ok.hidden = true; ok.innerHTML = "<b>&#10148;</b><span></span>"; kok.append(ok); const ob = ok.firstChild, ot = ok.lastChild;
  setInterval(() => { const j = msJb(); if (!msHedef || !j || !basladi || dur || geciste) { ok.hidden = true; return; } const n = performance.now(); let b = null, bd = 1e9;
    for (const s of msS) if (s.j === j.id) { const d = Math.hypot(s.x - p.x, s.y - p.y) + (n < s.cd ? 4000 : 0); if (d < bd) { bd = d; b = s; } }
    const d = b ? Math.hypot(b.x - p.x, b.y - p.y) : 0; if (!b || d < 30) { ok.hidden = true; return; } ok.hidden = false; ob.style.transform = "rotate(" + Math.atan2(b.y - p.y, b.x - p.x) * 180 / Math.PI + "deg)"; ot.textContent = j.ad + ": " + Math.round(d / T) + " adım" + (n < b.cd ? " (yenileniyor)" : ""); }, 120); }
// ---------- Market: fiyatlar, usta aletler, dış görünüm, iç mekân, alışveriş ----------
const msB = {}; for (const id in msE) if (msE[id][1]) { msB[id] = msE[id][1]; msE[id][1] = Math.max(1, Math.round(msE[id][1])); }
for (const j of msJ) { const id = "usta" + j.alet; msD[id] = g => { msD[j.alet](g); R(g, "#ffd257", 0, 0, 3, 1); R(g, "#ffd257", 0, 0, 1, 3); R(g, "#fff3b0", 1, 1, 1, 1); R(g, "#ffd257", 10, 9, 2, 2); }; msE[id] = ["Usta " + msE[j.alet][0]]; }
const MK = { x: 50 * T, y: (B0 + 51) * T };
{ const x0 = 45 * T, x1 = 55 * T, y0 = (B0 + 42) * T, y1 = (B0 + 51) * T;
  for (let i = nesne.length - 1; i >= 0; i--) { const n = nesne[i]; if (n.x > x0 && n.x < x1 && n.y > y0 && n.y < y1 && (n.t === "ag" || n.t === "cam" || n.t === "calı")) { engel[(n.y / T) | 0][(n.x / T) | 0] = 0; nesne.splice(i, 1); } }
  for (const arr of [dekor, tut]) for (let i = arr.length - 1; i >= 0; i--) { const d = arr[i]; if (d.x > x0 && d.x < x1 && d.y > y0 && d.y < y1) arr.splice(i, 1); }
  for (let y = B0 + 45; y <= B0 + 50; y++) for (let x = 46; x <= 53; x++) engel[y][x] = 1;
  for (let x = 49; x <= 51; x++) { at(x, B0 + 51, 1); engel[B0 + 51][x] = 0; }
  nesne.push({ t: "market", x: MK.x, y: MK.y }); ETIKET.market = "Gir"; }
S.market = golge(kon(mk(136, 108, c => {
  R(c, "#8c867d", 6, 92, 124, 12); for (let x = 8; x < 128; x += 12) { R(c, "#a8a198", x, 93, 10, 4); R(c, "#a8a198", x + 5, 99, 10, 4); }
  R(c, "#d2a46a", 8, 52, 120, 40); for (let x = 8; x < 128; x += 6) R(c, "#b9854e", x, 52, 1, 40); R(c, "#8a5a35", 8, 70, 120, 2);
  for (let r = 0; r < 46; r++) { const w = (96 + r * .85) | 0, x = 68 - (w >> 1); R(c, (r >> 2) & 1 ? "#b4453e" : "#cb5a50", x, 6 + r, w, 1); if (r % 4 === 3) R(c, "#8e332f", x, 6 + r, w, 1); }
  R(c, "#5a2724", 20, 6, 96, 2); R(c, "#e8786d", 22, 8, 92, 1);
  R(c, "#4a3524", 36, 22, 64, 20); R(c, "#f4f0e4", 38, 24, 60, 16); R(c, "#d9534f", 38, 24, 60, 2); c.fillStyle = "#1d3a2f"; c.font = "bold 12px monospace"; c.textAlign = "center"; c.fillText("MARKET", 68, 37);
  for (let i = 0; i < 15; i++) { const q = i % 2 ? "#f4f0e4" : "#d9534f", x = 8 + i * 8; R(c, q, x, 52, 8, 12); R(c, q, x + 1, 64, 6, 2); R(c, q, x + 2, 66, 4, 1); } R(c, "#00000030", 8, 67, 120, 2);
  for (const x of [14, 100]) { R(c, "#6e4526", x - 2, 71, 28, 24); R(c, "#9fd0e6", x, 73, 24, 20); R(c, "#6e4526", x + 11, 73, 2, 20); R(c, "#6e4526", x, 82, 24, 2); R(c, "#e8f6fb", x + 2, 75, 5, 2); R(c, "#8a5a35", x - 3, 95, 30, 4); [["#e0584f", 2], ["#ffd257", 9], ["#d96aa8", 16], ["#6c3df4", 22]].forEach(([q, d]) => R(c, q, x + d - 1, 92, 3, 3)); }
  R(c, "#4a3524", 53, 68, 30, 36); R(c, "#8a5a35", 55, 70, 26, 34); R(c, "#6e4526", 67, 70, 1, 34); R(c, "#cfe8f3", 58, 73, 8, 12); R(c, "#cfe8f3", 69, 73, 8, 12); R(c, "#ffd257", 64, 90, 2, 3); R(c, "#ffd257", 70, 90, 2, 3);
  R(c, "#e8a33d", 85, 80, 11, 7); R(c, "#6e4526", 85, 80, 11, 1); R(c, "#6e4526", 89, 76, 1, 4);
  R(c, "#a9743f", 38, 94, 13, 10); R(c, "#6e4526", 38, 94, 13, 1); c.drawImage(msI("elma"), 38, 82); c.drawImage(msI("armut"), 44, 84);
  R(c, "#d9c9a0", 100, 92, 11, 12); R(c, "#b8a674", 100, 92, 11, 2); c.drawImage(msI("bugday"), 98, 82); R(c, "#a9743f", 112, 96, 12, 8); c.drawImage(msI("domates"), 110, 87);
}), [52, 36, 22]), 68, 104, 58);

const msKap = () => { const l = k.cn | 0; return { tur: 12 + 4 * l, yig: 30 + 10 * l }; };
const MCANTA = [["Büyük Çanta", 2500, "Çanta 12 → 16 bölme, her üründen 30 → 40 taşırsın"], ["Gezgin Çantası", 4250, "Çanta 16 → 20 bölme, her üründen 40 → 50 taşırsın"], ["Usta Sırt Çantası", 5000, "Çanta 20 → 24 bölme, her üründen 50 → 60 taşırsın"]];
const msFy = id => id.startsWith("kilic") ? SVK[+id.slice(5)].fy : id.startsWith("usta") ? 2500 : id.startsWith("canta") ? MCANTA[+id.slice(5)][1] : Math.max(msE[id][1] + 1, Math.round(msE[id][1] * 1.3));
const msLg = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const msIcOlustur = (W, H) => {
  const FL = 78, cx0 = W - 122, wC = W - 8 - cx0, KY = 144, Pc = [], bg = mk(W, H), c = bg.getContext("2d"), pc = (cv, x, by) => Pc.push({ cv, x, by, w: cv.width }); c.imageSmoothingEnabled = false;
  const kasaP = (w, h, ids) => kon(mk(w, h, g => { R(g, "#a9743f", 0, 14, w, h - 14); R(g, "#6e4526", 0, 14, w, 2); R(g, "#6e4526", 0, h - 2, w, 2); R(g, "#6e4526", 0, 14, 2, h - 14); R(g, "#6e4526", w - 2, 14, 2, h - 14); for (let y = 22; y < h - 4; y += 7) R(g, "#8a5a35", 3, y, w - 6, 1); R(g, "#c98e52", 2, 16, w - 4, 1); const st = ids.length > 1 ? Math.min(12, Math.floor((w - 18) / (ids.length - 1))) : 0, sx = Math.round((w - (14 + (ids.length - 1) * st)) / 2); ids.forEach((id, i) => g.drawImage(msI(id), sx + i * st, 3)); }));
  const sakP = (col, id) => kon(mk(28, 28, g => { R(g, col, 3, 8, 22, 18); R(g, "#00000022", 3, 22, 22, 4); R(g, "#ffffff30", 5, 9, 6, 2); R(g, col, 6, 4, 16, 5); R(g, "#8a7a4a", 11, 2, 6, 4); g.drawImage(msI(id), 7, 10); }));
  const varP = () => kon(mk(22, 36, g => { R(g, "#8a5a35", 2, 6, 18, 28); R(g, "#6e4526", 7, 6, 1, 28); R(g, "#6e4526", 14, 6, 1, 28); R(g, "#a9743f", 3, 6, 3, 28); R(g, "#3a3a44", 2, 11, 18, 2); R(g, "#3a3a44", 2, 27, 18, 2); R(g, "#c98e52", 2, 4, 18, 4); R(g, "#6e4526", 2, 4, 18, 1); }));
  const masaP = () => kon(mk(66, 54, g => { for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) R(g, (i + j) % 2 ? "#f4f0e4" : "#d9534f", 2 + i * 6, 18 + j * 4, 6, 4); R(g, "#b8423f", 2, 26, 62, 1); for (let i = 0; i < 11; i++) R(g, i % 2 ? "#e8e2d2" : "#c9453f", 2 + i * 6, 27, 6, 11); R(g, "#6e4526", 5, 38, 4, 16); R(g, "#6e4526", 57, 38, 4, 16); R(g, "#a9743f", 6, 11, 24, 9); R(g, "#6e4526", 6, 11, 24, 1); g.drawImage(msI("simit"), 8, 3); g.drawImage(msI("ekmek"), 17, 4); g.drawImage(msI("armut"), 38, 5); g.drawImage(msI("elma"), 46, 5); g.drawImage(msI("uzum"), 52, 6); }));
  const bitkiP = () => kon(mk(26, 42, g => { R(g, "#a8692e", 7, 30, 12, 12); R(g, "#8a5430", 5, 28, 16, 3); R(g, "#c9803a", 8, 31, 2, 10); disk(g, 13, 20, 8, "#2f8f4a"); disk(g, 7, 24, 5, "#3aa85a"); disk(g, 19, 24, 5, "#3aa85a"); disk(g, 13, 12, 5, "#4fb86a"); R(g, "#e0584f", 12, 9, 2, 2); R(g, "#ffd257", 6, 21, 2, 2); R(g, "#e0584f", 19, 20, 2, 2); }));
  const sehP = () => kon(mk(30, 44, g => { R(g, "#6e4526", 5, 22, 2, 22); R(g, "#6e4526", 23, 22, 2, 22); R(g, "#6e4526", 14, 28, 2, 16); R(g, "#233a2c", 2, 3, 26, 22); R(g, "#f4f0e4", 2, 3, 26, 1); R(g, "#f4f0e4", 2, 24, 26, 1); R(g, "#f4f0e4", 2, 3, 1, 22); R(g, "#f4f0e4", 27, 3, 1, 22); const glf = { T: ["###", ".#.", ".#.", ".#.", ".#."], A: [".#.", "#.#", "###", "#.#", "#.#"], Z: ["###", "..#", ".#.", "#..", "###"], E: ["###", "#..", "###", "#..", "###"] }; [..."TAZE"].forEach((ch, ci) => glf[ch].forEach((rw, ry) => [...rw].forEach((px, rx) => px === "#" && R(g, "#ffffff", 7 + ci * 4 + rx, 7 + ry, 1, 1)))); R(g, "#e0584f", 9, 16, 4, 4); R(g, "#58b86a", 10, 15, 2, 1); R(g, "#ffd257", 17, 16, 4, 4); R(g, "#58b86a", 18, 15, 2, 1); }));
  const tezP = () => kon(mk(wC + 6, 72, g => { const w = wC + 6;
    R(g, "#8a5a35", 3, 41, wC, 27); R(g, "#6e4526", 3, 41, wC, 2); R(g, "#4a3020", 3, 66, wC, 2); for (let x = 7; x < wC - 6; x += 17) { R(g, "#6e4526", x, 46, 14, 17); R(g, "#9c6a3c", x + 1, 47, 12, 15); R(g, "#b27b45", x + 1, 47, 12, 1); }
    R(g, "#c99a62", 0, 34, w, 8); R(g, "#e0b883", 0, 34, w, 1); R(g, "#a77c4c", 0, 41, w, 1);
    R(g, "#3a4a58", w - 44, 22, 22, 12); R(g, "#566a7c", w - 44, 22, 22, 2); R(g, "#2a3744", w - 42, 8, 18, 14); R(g, "#9fd0e6", w - 40, 10, 14, 9); R(g, "#e8b83e", w - 40, 26, 4, 2); R(g, "#d9534f", w - 33, 26, 4, 2); R(g, "#f4f0e4", w - 18, 28, 12, 6); R(g, "#d9d2c0", w - 18, 33, 12, 1);
    R(g, "#a9743f", 6, 24, 22, 10); R(g, "#6e4526", 6, 24, 22, 1); [8, 14, 20].forEach(x => g.drawImage(msI("elma"), x, 11)); disk(g, 44, 29, 4, "#f4f0e4"); R(g, "#d9534f", 43, 25, 2, 2); }));
 const kA = kasaP(52, 38, ["elma", "armut", "elma", "armut"]), kB = kasaP(44, 36, ["domates", "havuc", "domates"]), kC = kasaP(44, 36, ["sazan", "alabalik", "sazan"]);
const tx = Math.max(154, Math.min(cx0 - 116, (W * .4) | 0)), sk = tx + 150 < cx0 - 46;
pc(kA, 14, 156); pc(kB, 72, 150); pc(kC, 26, 170); pc(varP(), 122, 148); pc(masaP(), tx, 152);
  if (sk) { pc(sakP("#d9c9a0", "bugday"), tx + 84, 152); pc(sakP("#c9b88a", "havuc"), tx + 114, 148); }
  pc(bitkiP(), cx0 - 40, 148); pc(bitkiP(), (W >> 1) - 96, H - 16); pc(sehP(), (W >> 1) + 62, H - 18); pc(tezP(), cx0 - 3, KY);
  // duvar
  R(c, "#e8d9b0", 0, 0, W, FL); for (let x = 0; x < W; x += 10) { R(c, "#dccb9e", x, 0, 1, 58); R(c, "#f3e8c8", x + 1, 0, 1, 58); }
  R(c, "#9c6f42", 0, 58, W, 20); for (let x = 0; x < W; x += 12) { R(c, "#7e5532", x, 60, 1, 18); R(c, "#b0824f", x + 1, 60, 1, 17); }
  R(c, "#6e4526", 0, 56, W, 3); R(c, "#e0b883", 0, 56, W, 1); R(c, "#4a3524", 0, 76, W, 3);
  c.fillStyle = msLg(c, 0, 58, "rgba(60,35,10,.22)", "rgba(60,35,10,0)"); c.fillRect(0, 0, W, 58);
  // zemin
  for (let y = FL, r = 0; y < H; y += 9, r++) { let x = -((r * 29) % 50); while (x < W) { const w = 38 + ((hash(x, r, 3) * 36) | 0), tn = ["#c2915a", "#b88650", "#c99a62", "#bd8d56"][(hash(x, r, 5) * 4) | 0]; R(c, tn, x, y, w, 9); R(c, "#d6a86e", x, y, w, 1); R(c, "#8f6538", x, y + 8, w, 1); R(c, "#8f6538", x + w - 1, y, 1, 9); R(c, "#00000012", x + 4, y + 4, Math.max(2, w - 12), 1); x += w; } }
  c.fillStyle = msLg(c, FL, H, "rgba(40,20,5,.34)", "rgba(40,20,5,0)"); c.fillRect(0, FL, W, H - FL);
  // pencere
  const pen = (x, y, w, h) => { R(c, "#4a3020", x - 3, y - 3, w + 6, h + 6); c.fillStyle = msLg(c, y, y + h, "#9fd4ee", "#e6f6fb"); c.fillRect(x, y, w, h); R(c, "#8fc47a", x, y + h - 9, w, 9); R(c, "#6fae62", x, y + h - 5, w, 5); disk(c, x + 10, y + h - 11, 6, "#4f9a52"); disk(c, x + w - 12, y + h - 12, 7, "#4f9a52");
    R(c, "#fff", x + 6, y + 6, 12, 3); R(c, "#fff", x + 9, y + 4, 8, 3); R(c, "#fff", x + w - 20, y + 10, 10, 3); R(c, "#6e4526", x + (w >> 1) - 1, y, 2, h); R(c, "#6e4526", x, y + (h >> 1), w, 2);
    R(c, "#8a5a35", x - 5, y + h + 3, w + 10, 4); R(c, "#d9534f", x - 3, y - 2, 7, h + 6); R(c, "#d9534f", x + w - 4, y - 2, 7, h + 6); R(c, "#b8423f", x + 1, y - 2, 1, h + 6); R(c, "#b8423f", x + w - 2, y - 2, 1, h + 6);
    const g = c.createLinearGradient(0, FL, 0, FL + 120); g.addColorStop(0, "rgba(255,244,190,.28)"); g.addColorStop(1, "rgba(255,244,190,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(x, FL); c.lineTo(x + w, FL); c.lineTo(x + w + 64, FL + 120); c.lineTo(x + 28, FL + 120); c.fill(); };
  pen(22, 14, 40, 38); pen(cx0 + 8, 14, 40, 38);
  // raf
const xs = 80, xe = cx0 - 16, A = ["sazan", "alabalik", "domates", "elma", "simit", "ekmek", "sut", "yumurta", "uzum", "havuc"], B = ["olta", "balta", "capa", "sepet", "merdane", "degnek", "yun", "odun", "kutuk", "armut"];
const n = Math.min(A.length, B.length, Math.max(2, ((xe - xs - 8) / 20) | 0)), step = (xe - xs - 8) / n;
R(c, "#b98a55", xs, 26, xe - xs, 48); R(c, "#00000018", xs, 26, xe - xs, 5); R(c, "#4a3020", xs - 3, 25, 3, 50); R(c, "#4a3020", xe, 25, 3, 50);
[[A, 45], [B, 68]].forEach(([L, y]) => { R(c, "#4a3020", xs - 3, y, xe - xs + 6, 4); R(c, "#8a5a35", xs - 3, y, xe - xs + 6, 2); R(c, "#00000030", xs, y + 4, xe - xs, 3); for (let i = 0; i < n; i++) { const xi = Math.round(xs + 4 + i * step + (step - 14) / 2); c.drawImage(msI(L[i]), xi, y - 14); R(c, "#f4f0e4", xi + 2, y + 1, 10, 3); R(c, "#d9534f", xi + 3, y + 2, 2, 1); } });
  disk(c, cx0 + 92, 28, 8, "#4a3020"); disk(c, cx0 + 92, 28, 7, "#f4f0e4"); R(c, "#1d3a2f", cx0 + 92, 22, 1, 7); R(c, "#1d3a2f", cx0 + 92, 28, 4, 1);
  // bayraklar
  const bay = ["#d9534f", "#ffd257", "#4a7fd6", "#58a05a", "#d96aa8"]; [[0, W / 3], [W / 3, 2 * W / 3], [2 * W / 3, W]].forEach(([a, b]) => { for (let x = a | 0; x < b; x += 2) { const t = (x - a) / (b - a), y = 11 + ((1 - Math.pow(2 * t - 1, 2)) * 9 | 0); R(c, "#3e2815", x, y, 2, 1); if ((x - a) % 14 < 2 && x > a + 4) { const q = bay[((x / 14) | 0) % 5]; R(c, q, x - 3, y + 1, 7, 2); R(c, q, x - 2, y + 3, 5, 2); R(c, q, x - 1, y + 5, 3, 2); R(c, "#00000020", x - 3, y + 1, 7, 1); } } });
  R(c, "#5a3a22", 0, 0, W, 9); R(c, "#7a5230", 0, 0, W, 2); R(c, "#3e2815", 0, 8, W, 1); for (let x = 14; x < W; x += 58) { R(c, "#3e2815", x, 0, 6, 12); R(c, "#6e4526", x, 0, 2, 12); }
  const lamps = [(W * .22) | 0, (W * .5) | 0, (W * .78) | 0]; for (const lx of lamps) { R(c, "#3a3a44", lx, 9, 1, 9); R(c, "#2f6b4a", lx - 7, 18, 15, 3); R(c, "#3f8a62", lx - 10, 21, 21, 3); R(c, "#2a5a3e", lx - 12, 24, 25, 2); R(c, "#ffe9a0", lx - 5, 26, 11, 2); R(c, "#fff6cf", lx - 2, 27, 5, 1); }
  // zemin dekor: gölgeler
  for (const q of Pc) { c.fillStyle = "rgba(40,20,5,.24)"; c.beginPath(); c.ellipse(q.x + q.w / 2, q.by - 1, q.w * .56, 4, 0, 0, 7); c.fill(); }
  // halı
  const rx = (W >> 1) - 58, ry = Math.min(H - 60, Math.max(156, H - 62)); R(c, "#4a1e1e", rx, ry, 116, 40); R(c, "#7d2e2e", rx + 2, ry + 2, 112, 36); R(c, "#c9453f", rx + 6, ry + 5, 104, 30); R(c, "#e8d8b0", rx + 12, ry + 10, 92, 20); for (let x = rx + 18; x < rx + 100; x += 10) R(c, "#7d2e2e", x, ry + 14, 4, 12); for (let x = rx; x < rx + 116; x += 3) { R(c, "#e8d8b0", x, ry - 2, 1, 2); R(c, "#e8d8b0", x, ry + 40, 1, 2); }
  // ön duvar ve kapı
  const dx = (W >> 1) - 18; R(c, "#4a3524", 0, H - 10, W, 10); R(c, "#6e4526", 0, H - 10, W, 2); R(c, "#eaf6d0", dx, H - 10, 36, 10); R(c, "#6e4526", dx - 3, H - 10, 3, 10); R(c, "#6e4526", dx + 36, H - 10, 3, 10); R(c, "#7d2e2e", dx - 2, H - 18, 40, 8); R(c, "#c9453f", dx, H - 17, 36, 6);
  const v = c.createRadialGradient(W / 2, H * .55, H * .35, W / 2, H * .55, W * .62); v.addColorStop(0, "rgba(20,8,0,0)"); v.addColorStop(1, "rgba(20,8,0,.42)"); c.fillStyle = v; c.fillRect(0, 0, W, H);
  const gl = mk(W, H), g2 = gl.getContext("2d"); for (const lx of lamps) { const g = g2.createRadialGradient(lx, 28, 4, lx, 44, 96); g.addColorStop(0, "rgba(255,224,140,.34)"); g.addColorStop(1, "rgba(255,224,140,0)"); g2.fillStyle = g; g2.fillRect(lx - 100, 0, 200, 150); }
  const fp = Pc.map(q => [q.x + 2, q.by - 12, q.x + q.w - 2, q.by + 1]); fp.push([cx0 - 2, 94, W, KY + 2]);
  return { bg, gl, Pc, fp, cx0, FL, lamps, wx: 22 };
};
const msMO = { sac: "#8f96a0", stil: 6, gom: "#2f6b57", kiy: 4, onluk: 1, gozluk: "#2c2a35", ten: "#f1c9a0", pant: "#3a3a44", sap: 0, sak: 0, cins: 1 };
const msDukkan = (kapa, say) => {
  const sp = document.createElement("div"); sp.className = "ms-sp";
  sp.innerHTML = '<div class="ms-pn ms-sb"><div class="ms-bas"><div><h2>Remzi Abi</h2><small>Aletler, çantalar ve stok ürünler</small></div><div class="ms-pr"><canvas class="mh-ci" width="14" height="14"></canvas><b></b></div></div><div class="ms-tb"><button class="mh-bt" data-t="a">Aletler</button><button class="mh-bt" data-t="c">Çanta</button><button class="mh-bt" data-t="s">Silahlar</button><button class="mh-bt" data-t="u">Ürünler</button></div><div class="ms-gr"></div><div class="ms-ac"></div><div class="ms-bt"><button class="mh-bt a" id="al">Satın al</button><button class="mh-bt" id="gr">Geri</button></div></div>'; kok.append(sp);
  const gr = sp.querySelector(".ms-gr"), ac2 = sp.querySelector(".ms-ac"), alb = sp.querySelector("#al"), tbs = sp.querySelectorAll(".ms-tb button"), cart = {}; let tab = "a";
  sp.querySelector(".ms-pr canvas").getContext("2d").drawImage(msI("coin"), 0, 0);
  const urun = ["sazan", "alabalik", "odun", "kutuk", "domates", "havuc", "bugday", "elma", "armut", "uzum", "simit", "ekmek", "sut", "yun", "yumurta"], top = () => Object.entries(cart).reduce((a, [id, n]) => a + n * msFy(id), 0);
  const ciz = () => { const cj = (msJb() || {}).id, cn = k.cn | 0, yg = msKap().yig; sp.querySelector(".ms-pr b").textContent = k.para; tbs.forEach(b => b.classList.toggle("s", b.dataset.t === tab)); gr.textContent = "";
    const L = tab === "a" ? msJ.map(j => ({ id: "usta" + j.alet, ik: "usta" + j.alet, j: j.id, ad: msE["usta" + j.alet][0], ac: j.ad + ": her üründe %25 ek ürün şansı", own: k.usta && k.usta[j.id] })).sort((a, b) => (b.j === cj) - (a.j === cj))
      : tab === "s" ? SVK.map((q, i) => [q, i]).filter(o => !o[0].rare).map(([q, i]) => ({ id: "kilic" + i, ik: "kilic" + i, ad: q.ad, ac: q.ac, own: i < (k.kilic | 0) })) : tab === "c" ? MCANTA.map((q, i) => ({ id: "canta" + i, ik: "canta", ad: q[0], ac: q[2], own: i < cn, kilit: i > cn })) : urun.map(id => ({ id, ik: id, ad: msE[id][0], ac: (msYem[id] ? "Yenir: +" + msYem[id] + " tokluk" : "Stok ürünü") }));
    for (const it of L) { const d = document.createElement("div"); d.className = "ms-kt"; d.innerHTML = '<canvas width="14" height="14"></canvas><div class="i"><b></b><small></small></div><div class="f"><span></span><div class="ms-q"></div></div>';
      d.querySelector("canvas").getContext("2d").drawImage(msI(it.ik), 0, 0); d.querySelector("b").textContent = it.ad; d.querySelector("small").textContent = it.ac; d.querySelector("span").textContent = msFy(it.id) + " altın"; const q = d.querySelector(".ms-q");
      if (tab !== "u") { if (it.own) q.textContent = "Sahipsin"; else if (it.kilit) q.textContent = "Önce öncekini al"; else { const b = document.createElement("button"); b.className = "w"; b.textContent = cart[it.id] ? "Seçildi" : "Seç"; b.onclick = () => { cart[it.id] = cart[it.id] ? 0 : 1; if (cart[it.id] && it.id.startsWith("kilic")) SVK.forEach((_, o) => { if ("kilic" + o !== it.id) cart["kilic" + o] = 0; }); ciz(); }; q.append(b); } }
      else { const m = document.createElement("button"), pl = document.createElement("button"), v = document.createElement("i"); m.textContent = "−"; pl.textContent = "+"; v.textContent = cart[it.id] || 0; m.onclick = () => { cart[it.id] = Math.max(0, (cart[it.id] || 0) - 1); ciz(); }; pl.onclick = () => { cart[it.id] = Math.min(yg, (cart[it.id] || 0) + 1); ciz(); }; q.append(m, v, pl); }
      if (cart[it.id]) d.classList.add("s"); gr.append(d); }
    const t2 = top(); ac2.textContent = t2 ? "Sepet toplamı: " + t2 + " altın" + (t2 > k.para ? " (altının yetmiyor)" : "") : "Almak istediklerini seç."; alb.disabled = !t2; };
  tbs.forEach(b => b.onclick = () => { tab = b.dataset.t; nota(520, .06, .03, "square", .004, false); ciz(); });
  const kapat = () => { removeEventListener("keydown", kd); sp.remove(); kapa(); }, kd = e => { if (e.key === "Escape") kapat(); };
  addEventListener("keydown", kd); sp.querySelector("#gr").onclick = kapat;
  alb.onclick = () => { const t2 = top(); if (!t2) return; if (t2 > k.para) { say("Altının yetmiyor, biraz daha çalış!", 2600); return bil("Yeterli altının yok"); }
    const cn2 = Math.min(MCANTA.length, (k.cn | 0) + (cart.canta0 || cart.canta1 || cart.canta2 ? 1 : 0)), kp = { tur: 12 + 4 * cn2, yig: 30 + 10 * cn2 }, e2 = { ...k.env };
    for (const [id, n] of Object.entries(cart)) if (n && !id.startsWith("usta") && !id.startsWith("canta") && !id.startsWith("kilic")) { if (!e2[id] && Object.keys(e2).length >= kp.tur) return bil("Çantanda yer yok! Daha büyük çanta alabilirsin."); if ((e2[id] || 0) + n > kp.yig) return bil("Çantana bu kadar " + msE[id][0] + " sığmaz!"); e2[id] = (e2[id] || 0) + n; }
    k.usta = k.usta || {}; for (const [id, n] of Object.entries(cart)) if (n) { if (id.startsWith("usta")) k.usta[msJ.find(x => "usta" + x.alet === id).id] = 1; else if (id.startsWith("canta")) k.cn = Math.max(k.cn | 0, Math.min(MCANTA.length, +id.slice(5) + 1)); else if (id.startsWith("kilic")) svKilicAl(+id.slice(5)); }
    for (const [id, n] of Object.entries(cart)) if (n && !id.startsWith("usta") && !id.startsWith("canta") && !id.startsWith("kilic")) msEkle(id, n, true);
    k.para -= t2; kaydet(); msHud(); for (const id in cart) delete cart[id]; [784, 988, 1175, 1568].forEach((f, i) => nota(f, .12, .04, "square", .004, false, ac && ac.currentTime + i * .06)); say("Teşekkürler! Yine bekleriz.", 2800); ciz(); };
  ciz(); return sp; };
const msMarket = () => {
  if (geciste) return; geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0; sesHazir();
  const ic = document.createElement("div"); ic.id = "ms-ic"; ic.innerHTML = '<div class="w"><canvas></canvas></div><button class="ms-ia"></button><button class="mh-bt ms-cik">Çık</button>'; kok.append(ic); kok.classList.add("ms-icv"); requestAnimationFrame(() => ic.classList.add("on"));
  const wr = ic.firstChild, cv = wr.firstChild, c = cv.getContext("2d"), ia = ic.querySelector(".ms-ia"), cik = ic.querySelector(".ms-cik"), bb = document.createElement("div"); bb.className = "ms-bb"; bb.hidden = true; wr.append(bb);
  let W = 0, H = 0, L = null; const P = { x: 0, y: 0, yon: 3, fr: 0, mv: 0 }, M = { x: 0, y: 0, yon: 0, fr: 0, mv: 0, hz: 0, path: [] }, ch = {}, SP = (o, n, y, f) => ch[n + y + f] || (ch[n + y + f] = kare(o, y, f));
  let son = performance.now(), t0 = son, raf = 0, bt = 0, dk = null, kp = false;
  const konus = (m, ms = 3200) => { bb.textContent = m; bb.hidden = false; bt = performance.now() + ms; };
  const bos = (x, y) => { if (!L || x < 12 || x > W - 12 || y < L.FL + 14) return false; const inDoor = Math.abs(x - (W >> 1)) <= 16; if (y > (inDoor ? H - 2 : H - 12)) return false; for (const [x0, y0, x1, y1] of L.fp) if (x + 5 > x0 && x - 5 < x1 && y > y0 && y - 6 < y1) return false; return true; };
  const boyut = () => { const cw = ic.clientWidth || kok.clientWidth, ch2 = ic.clientHeight || kok.clientHeight; if (!cw || !ch2) return;
    const ar = cw / ch2; let nH = 240, nW = Math.round(nH * ar); if (nW < 400) { nW = 400; nH = Math.round(nW / ar); } if (nW > 560) { nW = 560; nH = Math.round(nW / ar); } nH = Math.max(216, Math.min(340, nH));
    const sc = Math.min(cw / nW, ch2 / nH);
    if (nW === W && nH === H && L) { wr.style.width = (W * sc | 0) + "px"; wr.style.height = (H * sc | 0) + "px"; return; }
    const eski = !!L, rx = eski ? P.x / W : .5, ry = eski ? P.y / H : 0; W = nW; H = nH; cv.width = W; cv.height = H; c.imageSmoothingEnabled = false; L = msIcOlustur(W, H);
    if (!eski) { P.x = W >> 1; P.y = H - 16; P.yon = 3; M.x = L.cx0 + 18; M.y = 117; M.yon = 2; M.hz = 0; M.path = [[L.cx0 + 58, 117]]; }
    else { P.x = Math.max(14, Math.min(W - 14, rx * W)); P.y = Math.max(L.FL + 14, Math.min(H - 16, ry * H)); if (!bos(P.x, P.y)) { P.x = W >> 1; P.y = H - 20; } M.x = L.cx0 + 58; M.y = 117; if (M.path.length) M.path = [[L.cx0 + 58, 117]]; }
    wr.style.width = (W * sc | 0) + "px"; wr.style.height = (H * sc | 0) + "px"; };
  const onRz = () => setTimeout(boyut, 0);
  boyut(); addEventListener("resize", onRz); addEventListener("orientationchange", onRz);
  nota(988, .12, .04, "triangle", .004, false); nota(1319, .16, .03, "triangle", .004, false, ac && ac.currentTime + .1);
  const aks = () => { if (dk || kp) return; if (ia.dataset.a === "Alışveriş") { M.yon = 0; konus("Buyur, bakalım ne alacaksın?", 2200); dk = msDukkan(() => { dk = null; }, konus); } else if (ia.dataset.a === "Çık") cik.onclick(); };
  const kd = e => { if (e.repeat) return; if (e.key === "e" || e.key === "E" || e.key === "Enter") { e.preventDefault(); aks(); } else if (e.key === "Escape" && !dk) cik.onclick(); };
  addEventListener("keydown", kd); ia.onclick = aks;
  cik.onclick = () => { if (kp || dk) return; kp = true; cancelAnimationFrame(raf); removeEventListener("keydown", kd); removeEventListener("resize", onRz); removeEventListener("orientationchange", onRz); ic.classList.remove("on"); setTimeout(() => { ic.remove(); kok.classList.remove("ms-icv"); geciste = false; p.x = MK.x; p.y = MK.y + 24; p.yon = 0; p.sp = 0; }, 320); };
  const dongu = ts => { raf = requestAnimationFrame(dongu); if (!L) return; const dt = Math.min(.05, (ts - son) / 1000); son = ts; const n = performance.now();
    if (!dk) { let dx = (tus.r || 0) - (tus.l || 0) + joy.x, dy = (tus.d || 0) - (tus.u || 0) + joy.y; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
      if (l > .1) { const nx = P.x + dx * 62 * dt, ny = P.y + dy * 62 * dt; if (bos(nx, P.y)) P.x = nx; if (bos(P.x, ny)) P.y = ny; P.yon = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0); P.fr += dt * 8; P.mv = 1; } else P.mv = 0; }
    if (!dk && P.y > H - 8 && Math.abs(P.x - (W >> 1)) <= 16 && n - t0 > 900) return cik.onclick();
    if (M.path.length) { const [tx, ty] = M.path[0], ex = tx - M.x, ey = ty - M.y, d = Math.hypot(ex, ey), st = 40 * dt; M.mv = 1;
      if (d <= st) { M.x = tx; M.y = ty; M.path.shift(); if (!M.path.length) { M.mv = 0; M.yon = 0; M.hz = 1; konus("Hoş geldin " + adim + "! Ne lazımsa bir bak, tezgâh senin.", 4200); nota(784, .1, .04, "triangle", .004, false); } } else { M.x += ex / d * st; M.y += ey / d * st; M.yon = Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? 1 : 2) : (ey < 0 ? 3 : 0); M.fr += dt * 7; } }
    else if (M.hz && !dk) M.yon = P.x < M.x - 56 ? 1 : P.x > M.x + 56 ? 2 : 0;
    const yak = M.hz && Math.abs(P.x - M.x) < 42 && P.y > 140 && P.y < 176 && P.x > L.cx0 - 8 ? "Alışveriş" : P.y > H - 30 && Math.abs(P.x - (W >> 1)) < 28 ? "Çık" : "";
    ia.dataset.a = yak; ia.textContent = yak; ia.classList.toggle("on", !!yak && !dk);
    c.drawImage(L.bg, 0, 0);
    const Q = L.Pc.map(q => [q.by, () => c.drawImage(q.cv, q.x, q.by - q.cv.height)]);
    const drC = (e, nm, o) => { c.fillStyle = "rgba(40,25,10,.28)"; c.beginPath(); c.ellipse(e.x, e.y, 8, 3, 0, 0, 7); c.fill(); c.drawImage(SP(o, nm, e.yon, e.mv ? [0, 1, 0, 3][(e.fr | 0) % 4] : 0), (e.x - 12) | 0, (e.y - 31) | 0); };
    Q.push([M.y, () => drC(M, "m", msMO)], [P.y, () => drC(P, "p", ben())]);
    Q.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
    c.save(); c.globalAlpha = .88 + Math.sin(n * .003) * .08; c.drawImage(L.gl, 0, 0); c.restore();
    c.fillStyle = "rgba(255,248,200,.55)"; for (let i = 0; i < 6; i++) { const mx = (L.wx + 10 + i * 11 + Math.sin(n * .0007 + i * 2) * 8) | 0, my = (L.FL + 8 + ((n * .006 + i * 19) % 86)) | 0; c.fillRect(mx, my, 1, 1); }
    if (yak === "Alışveriş" && !dk) { const bx = M.x | 0, by = (M.y - 37 + Math.sin(n * .005) * 1.5) | 0; R(c, "#1d3a2f", bx - 5, by - 5, 10, 10); R(c, "#fbf9f2", bx - 4, by - 4, 8, 8); R(c, "#6c3df4", bx - 1, by - 3, 2, 4); R(c, "#6c3df4", bx - 1, by + 2, 2, 1); }
    if (n > bt) bb.hidden = true; else { bb.style.left = Math.min(82, Math.max(18, M.x / W * 100)) + "%"; bb.style.top = Math.max(10, (M.y - 34) / H * 100) + "%"; } };
  raf = requestAnimationFrame(dongu); };
// ---------- SAVAŞ: kılıçlar, Canavar Avcısı mesleği, Gölge Orman (kişisel sahne) ----------
const SVK = [
  { ad: "Demir Kılıç", fy: 300, dm: 12, ac: "Hasar 12 · Gölge Orman'a giriş izni ve Canavar Avcısı mesleği", c: ["#cfd6de", "#ffffff", "#8a5a35"] },
  { ad: "Çelik Kılıç", fy: 900, dm: 20, ac: "Hasar 20 · Daha hızlı vuruş, +20 can", c: ["#9fc4e8", "#e6f6ff", "#e8b84a"] },
  { ad: "Alev Kılıcı", fy: 2200, dm: 34, ac: "Hasar 34 · Efsanevi, alev izli, +40 can", c: ["#ff8a1f", "#ffe08a", "#7a2418"] },
  { ad: "Ruh Biçen", fy: 60000, dm: 62, rare: 1, ac: "Hasar 62 · Çok nadir: vurdukça can çalar, +60 can", c: ["#8a5cff", "#f0e6ff", "#1a0f2e"] }
];
SVK.forEach((q, i) => { msD["kilic" + i] = g => { R(g, "#6e4526", 1, 10, 2, 2); R(g, "#8a5a35", 2, 9, 2, 1); for (let j = 0; j < 8; j++) { R(g, q.c[0], 4 + j, 8 - j, 2, 2); R(g, q.c[1], 4 + j, 8 - j, 1, 1); } for (const [x, y] of [[3, 6], [4, 7], [6, 9], [7, 10]]) R(g, q.c[2], x, y, 2, 1); if (i >= 2) { R(g, "#ffd257", 10, 0, 1, 1); R(g, "#fff3b0", 11, 3, 1, 1); R(g, "#ffd257", 8, 1, 1, 1); } }; });
const svRut = n => n >= 300 ? "Efsane Avcı" : n >= 100 ? "Usta Avcı" : n >= 25 ? "Avcı" : "Avcı Çırağı";
const svSt = document.createElement("style");
svSt.textContent = `#sv{position:absolute;inset:0;z-index:3;background:#070a14;opacity:0;transition:opacity .3s}#sv.on{opacity:1}#sv .w{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}#sv canvas.m{width:100%;height:100%;image-rendering:pixelated;display:block}
.sv-h{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:calc(8px + env(safe-area-inset-left,0px));right:calc(8px + env(safe-area-inset-right,0px));display:flex;gap:6px;flex-wrap:wrap;align-items:center;z-index:5;pointer-events:none}
.sv-c{background:#fbf9f2;color:#1d3a2f;border:3px solid #1d3a2f;padding:0 10px;min-height:32px;display:flex;align-items:center;gap:6px;font-weight:700;font-size:13px;clip-path:var(--k);box-shadow:inset -3px -3px 0 #1d3a2f22}
.sv-hp i{display:block;width:96px;height:12px;background:#3a3a44;border:2px solid #1d3a2f;padding:1px}.sv-hp u{display:block;height:100%;width:100%;background:#d9534f;box-shadow:inset 0 3px 0 #ff8a7a66;text-decoration:none}
.sv-bs{position:absolute;top:calc(52px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:5;width:min(260px,60%);text-align:center;color:#ffe08a;font-size:12px;font-weight:700;text-shadow:2px 2px 0 #000;pointer-events:none}.sv-bs i{display:block;height:10px;background:#1a1020;border:2px solid #ffe08a;padding:1px;margin-top:2px}.sv-bs u{display:block;height:100%;width:100%;background:#9a3dd0;text-decoration:none}.sv-bs[hidden]{display:none}
.sv-ms{position:absolute;left:50%;top:36%;transform:translate(-50%,-50%);z-index:6;padding:8px 16px;background:#0b0814ee;border:3px solid #ffe08a;color:#ffe08a;font-weight:700;font-size:16px;letter-spacing:1px;text-align:center;pointer-events:none;clip-path:var(--k);max-width:86%}.sv-ms[hidden]{display:none}
.sv-tt{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;pointer-events:none;color:#ffe08a;font-size:clamp(22px,6vw,40px);letter-spacing:4px;text-shadow:3px 3px 0 #4a22bd,6px 6px 0 #0008;animation:sv-tt 2.8s steps(14) forwards}.sv-tt small{font-size:13px;letter-spacing:1px;color:#cfe0d4;text-shadow:2px 2px 0 #000}@keyframes sv-tt{0%{opacity:0}15%,75%{opacity:1}100%{opacity:0;visibility:hidden}}
.sv-dd{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;background:#5a0a0acc;color:#fff;font-size:clamp(24px,7vw,46px);letter-spacing:4px;text-shadow:3px 3px 0 #000;opacity:0;pointer-events:none;transition:opacity .4s}.sv-dd.on{opacity:1}
.sv-bn{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,#3a1f7acc,#0a0614f2 75%);transition:opacity .3s}.sv-bn.git{opacity:0}.sv-bp{background:#fbf9f2;color:#1d3a2f;padding:16px 22px 18px;max-width:min(430px,92%);max-height:96%;overflow:auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;clip-path:var(--k8);box-shadow:inset 0 0 0 4px #1d3a2f;animation:sv-pop .5s steps(8)}.sv-bp small{font-size:12px;letter-spacing:2px;color:#6c3df4}.sv-bp h2{margin:0;font-size:clamp(20px,4.4vw,28px);color:#b8473e;text-shadow:2px 2px 0 #ffd257}.sv-bp h3{margin:0;font-size:clamp(18px,4vw,24px)}.sv-bp canvas{width:84px;height:84px;image-rendering:pixelated;animation:mh-z2 .9s steps(2) infinite}.sv-bp p{margin:0;font-size:13px;line-height:1.35}.sv-bp .mh-bt{margin-top:4px}@keyframes sv-pop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}`;
document.head.append(svSt);
const svBanner = (bas, alt, sat, ik) => {
  sesHazir(); const e = document.createElement("div"); e.className = "sv-bn";
  e.innerHTML = '<div class="sv-bp"><small></small><h2></h2><canvas width="14" height="14"></canvas><h3></h3><p></p><button class="mh-bt a">Harika!</button></div>';
  e.querySelector("small").textContent = "★ ★ ★"; e.querySelector("h2").textContent = bas; e.querySelector("h3").textContent = alt; e.querySelector("p").textContent = sat.join(" ");
  e.querySelector("canvas").getContext("2d").drawImage(msI(ik), 0, 0); kok.append(e);
  [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, .2, .05, "square", .004, false, ac && ac.currentTime + i * .09)); nota(262, .6, .06, "triangle", .01, true, ac && ac.currentTime);
  const bt = e.querySelector("button"); bt.onclick = () => { e.classList.add("git"); setTimeout(() => e.remove(), 320); }; bt.focus && bt.focus();
};
const svKilicAl = i => {
  const eski = k.kilic | 0; k.kilic = Math.max(eski, i + 1); k.avci = 1; kaydet();
  setTimeout(() => eski ? svBanner("YENİ KILIÇ!", SVK[i].ad, ["Gölge Orman'da artık daha güçlü vuruyorsun.", "Hasar: " + SVK[i].dm + "."], "kilic" + i) : svBanner("YENİ MESLEK AÇILDI!", "CANAVAR AVCISI", ["Satın aldığın kılıçla artık canavar avlayabilirsin.", "Kamp Alanı yakınındaki ormanda gizli bir patika var. Orada Gölge Orman seni bekliyor. Canavarları kes, altın kazan!"], "kilic" + i), 500);
};
// --- Ormandaki gizli patikanın dünyadaki yeri ---
let svNk = null;
const svNokta = () => {
  if (svNk) return svNk; if (!hazir) return null;
  const od = msS.filter(s => s.j === "oduncu"), of = [[-30, 6], [30, 6], [0, 28], [-24, -18], [24, -18], [0, -22]];
  for (const s of [od[5], od[4], od[0], od[1], od[2], od[3]]) { if (!s) continue; for (const [a, b] of of) { const x = s.x + a, y = s.y + b; if (bos(x, y) && bos(x - 10, y) && bos(x + 10, y) && bos(x, y + 10)) return svNk = { x, y }; } }
  return svNk = od[0] ? { x: od[0].x - 30, y: od[0].y + 6 } : null;
};
const svGs = {};
const svGirisSpr = a => svGs[a] || (svGs[a] = golge(kon(mk(44, 46, g => {
  R(g, "#3b2a1d", 3, 14, 8, 30); R(g, "#55402a", 4, 14, 2, 30); R(g, "#3b2a1d", 33, 14, 8, 30); R(g, "#55402a", 34, 14, 2, 30);
  disk(g, 9, 12, 9, "#18402c"); disk(g, 35, 12, 9, "#18402c"); disk(g, 22, 8, 12, "#1f5236"); disk(g, 15, 7, 6, "#2a6a45"); disk(g, 29, 8, 6, "#2a6a45");
  R(g, "#0b0814", 12, 16, 20, 28); R(g, "#150e26", 14, 18, 16, 26);
  if (a) { for (let i = 0; i < 5; i++) R(g, i % 2 ? "#6c3df4" : "#9a7bff", 15 + i * 3, 20 + (i % 3) * 6, 2, 3); R(g, "#7a5aff", 20, 14, 4, 2); R(g, "#c9a6ff", 21, 14, 2, 1); R(g, "#7a4a2a", 4, 40, 6, 3); R(g, "#7a4a2a", 34, 40, 6, 3); }
  else { for (let i = 0; i < 9; i++) { R(g, "#5a2a22", 12 + i * 2, 20 + (i * 7) % 18, 3, 2); R(g, "#8a3a2c", 13 + i * 2, 18 + (i * 5) % 20, 1, 4); } R(g, "#3a1a14", 12, 30, 20, 2); R(g, "#a84a38", 16, 26, 2, 3); R(g, "#a84a38", 26, 34, 2, 3); }
}), [10, 18, 16]), 22, 44, 17, 3));
const svCiz = (L, ox, oy, t, gor) => {
  const q = svNokta(); if (!q || !gor(q.x, q.y, 40)) return;
  L.push([q.y - 4, () => { const X = Math.round(q.x + ox), Y = Math.round(q.y + oy), a = !!k.kilic; if (a) { c.save(); c.globalAlpha = .22 + Math.sin(t * 3) * .08; c.fillStyle = "#7a5aff"; c.beginPath(); c.ellipse(X, Y - 14, 9, 14, 0, 0, 7); c.fill(); c.restore(); } c.drawImage(svGirisSpr(a), X - 22, Y - 44); }]);
};
ETIKET.svorman = "Patikaya gir";
// --- Canavar ve ağaç çizimleri ---
const SVW = 44, SVH = 34, SVT = 16;
const SVM = {
  balcik: { ad: "Balçık", hp: 32, dm: 7, sp: 26, r: 7, co: [3, 6], w: 18, h: 16 },
  yarasa: { ad: "Yarasa", hp: 22, dm: 6, sp: 58, r: 6, co: [4, 8], w: 22, h: 16, fly: 1 },
  kurt: { ad: "Kurt", hp: 62, dm: 12, sp: 46, r: 8, co: [8, 14], w: 28, h: 20 },
  iskelet: { ad: "İskelet", hp: 78, dm: 14, sp: 30, r: 7, co: [12, 20], w: 18, h: 28 },
  buyucu: { ad: "Gölge Büyücü", hp: 70, dm: 13, sp: 32, r: 7, co: [18, 28], w: 20, h: 30 },
  dev: { ad: "Kök Dev", hp: 520, dm: 24, sp: 20, r: 15, co: [160, 230], w: 48, h: 56, boss: 1 }
};
const SVC = { balcik: "#4fae4a", yarasa: "#7a5aa8", kurt: "#b9c0cc", iskelet: "#e8e4d6", buyucu: "#8a5cff", dev: "#7a5232" };
const svSpc = {}, svBy = new Map();
const svBeyaz = cv => { let b = svBy.get(cv); if (!b) { b = mk(cv.width, cv.height, g => { g.drawImage(cv, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); }); svBy.set(cv, b); } return b; };
const svSpr = (t, f, raw) => {
  const key = t + f; if (!raw && svSpc[key]) return svSpc[key]; const q = SVM[t]; let cv;
  if (t === "balcik") cv = mk(q.w, q.h, g => { const top = f ? 3 : 6; for (let y = top; y <= 14; y++) { const u = (y - top + .5) / (15 - top), w = Math.round(8.4 * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u)))); R(g, y > 12 ? "#2f7a34" : y > 9 ? "#43a043" : "#58bd52", 9 - w, y, w * 2, 1); } R(g, "#9aeb8e", 5, top + 2, 3, 2); R(g, "#fff", 5, top + 5, 3, 3); R(g, "#fff", 10, top + 5, 3, 3); R(g, "#1a1024", 6, top + 6, 2, 2); R(g, "#1a1024", 11, top + 6, 2, 2); R(g, "#1d4a22", 8, top + 9, 3, 1); });
  else if (t === "yarasa") cv = mk(q.w, q.h, g => { for (let i = 0; i < 8; i++) { const hh = 3 + ((i * .4) | 0), y = (f ? 6 + i * .5 : 7 - i * .6) | 0; R(g, "#2a1c40", 2 + i, y, 1, hh); R(g, "#2a1c40", 19 - i, y, 1, hh); R(g, "#4a3470", 2 + i, y, 1, 1); R(g, "#4a3470", 19 - i, y, 1, 1); } disk(g, 11, 9, 4, "#3b2a55"); R(g, "#3b2a55", 8, 3, 2, 3); R(g, "#3b2a55", 12, 3, 2, 3); R(g, "#ff4d4d", 9, 8, 1, 1); R(g, "#ff4d4d", 12, 8, 1, 1); R(g, "#fff", 9, 11, 1, 1); R(g, "#fff", 12, 11, 1, 1); });
  else if (t === "kurt") cv = mk(q.w, q.h, g => { R(g, "#565c68", 7 + f * 2, 14, 2, 5); R(g, "#565c68", 11 - f * 2, 14, 2, 5); R(g, "#565c68", 17 + f * 2, 14, 2, 5); R(g, "#565c68", 21 - f * 2, 14, 2, 5); R(g, "#6b7280", 5, 6, 17, 8); R(g, "#8b93a3", 5, 6, 17, 3); R(g, "#4e5560", 6, 12, 15, 2); R(g, "#6b7280", 20, 3, 7, 7); R(g, "#5a606c", 25, 6, 3, 3); R(g, "#111", 27, 6, 1, 1); R(g, "#6b7280", 21, 1, 2, 3); R(g, "#6b7280", 24, 1, 2, 3); R(g, "#ffd257", 24, 5, 2, 1); R(g, "#fff", 25, 9, 1, 1); R(g, "#6b7280", 2, 5, 4, 2); R(g, "#8b93a3", 1, 4, 2, 2); });
  else if (t === "iskelet") cv = mk(q.w, q.h, g => { R(g, "#d8d3c2", 6 + f, 21, 2, 6); R(g, "#d8d3c2", 10 - f, 21, 2, 6); R(g, "#d8d3c2", 6, 20, 6, 2); R(g, "#d8d3c2", 8, 12, 2, 8); for (const y of [13, 15, 17]) R(g, "#e8e4d6", 5, y, 8, 1); R(g, "#d8d3c2", 4, 13, 1, 7); R(g, "#d8d3c2", 13, 13, 1, 7); R(g, "#9a6a3a", 14, 19, 1, 3); R(g, "#a9b2bb", 14, 8, 1, 11); R(g, "#e8e4d6", 5, 1, 8, 9); R(g, "#d8d3c2", 6, 10, 6, 2); R(g, "#1a1a24", 6, 4, 2, 3); R(g, "#1a1a24", 10, 4, 2, 3); R(g, "#ff5a3a", 7, 5, 1, 1); R(g, "#ff5a3a", 11, 5, 1, 1); R(g, "#1a1a24", 8, 8, 2, 1); R(g, "#1a1a24", 7, 10, 1, 2); R(g, "#1a1a24", 10, 10, 1, 2); });
  else if (t === "buyucu") cv = mk(q.w, q.h, g => { const b = f ? 1 : 0; R(g, "#1b1230", 4, 12 + b, 12, 15); R(g, "#2a1b4a", 5, 12 + b, 10, 3); R(g, "#120b22", 3, 26, 14, 3); R(g, "#2a1b4a", 6, 5 + b, 8, 8); R(g, "#120b22", 7, 7 + b, 6, 5); R(g, "#b58cff", 8, 9 + b, 1, 2); R(g, "#b58cff", 11, 9 + b, 1, 2); R(g, "#3a2860", 4, 16 + b, 2, 8); R(g, "#6a4a2a", 17, 8, 1, 20); disk(g, 17, 6 + b, 2, "#8a5cff"); R(g, "#e6d4ff", 17, 5 + b, 1, 1); });
  else if (q.sk) { const b0 = svSpr(q.sk, f, 1); cv = mk(b0.width, b0.height, g => { g.drawImage(b0, 0, 0); g.globalCompositeOperation = "source-atop"; g.globalAlpha = q.ta || .5; g.fillStyle = q.tn; g.fillRect(0, 0, b0.width, b0.height); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; if (q.dec) q.dec(g, f); }); }
  else if (SVN[t]) cv = SVN[t](q, f);
  else cv = mk(q.w, q.h, g => { R(g, "#4a2f1a", 12, 46, 6, 8); R(g, "#4a2f1a", 30, 46, 6, 8); R(g, "#4a2f1a", 8, 52, 10, 3); R(g, "#4a2f1a", 30, 52, 10, 3); R(g, "#5a3b22", 14, 14, 20, 34); R(g, "#7a5232", 14, 14, 4, 34); R(g, "#3a2414", 30, 14, 4, 34); for (const y of [20, 28, 38]) R(g, "#3a2414", 18, y, 8, 1); const ay = f ? 12 : 28; for (let i = 0; i < 6; i++) { R(g, "#5a3b22", 13 - i * 2, 28 - ((28 - ay) * i / 5 | 0), 3, 4); R(g, "#5a3b22", 32 + i * 2, 28 - ((28 - ay) * i / 5 | 0), 3, 4); } disk(g, 3, ay + 1, 5, "#2f7a43"); disk(g, 45, ay + 1, 5, "#2f7a43"); disk(g, 24, 10, 12, "#1f5a37"); disk(g, 12, 15, 8, "#1b4a31"); disk(g, 36, 15, 8, "#1b4a31"); disk(g, 20, 7, 6, "#2f7a43"); disk(g, 30, 9, 4, "#2f7a43"); R(g, "#ffe14a", 18, 24, 4, 3); R(g, "#ffe14a", 27, 24, 4, 3); R(g, "#ff8a1f", 19, 25, 2, 1); R(g, "#ff8a1f", 28, 25, 2, 1); R(g, "#1a0f08", 19, 33, 11, 5); R(g, "#e8d9a8", 20, 33, 2, 2); R(g, "#e8d9a8", 24, 33, 2, 2); R(g, "#e8d9a8", 27, 33, 2, 2); });
  return raw ? cv : (svSpc[key] = kon(cv, [18, 10, 28]));
};
const svTr = [0, 1].map(v => kon(mk(40, 58, g => {
  R(g, "#4a3322", 17, 38, 7, 19); R(g, "#6a4a30", 17, 38, 2, 19); R(g, "#2f2014", 22, 40, 2, 17); disk(g, 20, 26, 17, v ? "#143a2a" : "#173d2b"); disk(g, 13, 30, 11, "#1b4a31"); disk(g, 28, 29, 11, "#1b4a31"); disk(g, 20, 16, 12, "#1f5236"); disk(g, 15, 14, 7, "#2a6a45"); disk(g, 26, 20, 6, "#2a6a45");
  const r = rng(v * 77 + 5); for (let i = 0; i < 26; i++) R(g, r() < .5 ? "#3a8a58" : "#102c20", 4 + (r() * 32 | 0), 4 + (r() * 40 | 0), 2, 1); if (v) { R(g, "#c9a6ff", 9, 31, 2, 2); R(g, "#c9a6ff", 31, 28, 2, 2); }
}), [8, 16, 14]));
// ---------- ORMAN GENİŞLEMESİ: yeni alanlar, canavarlar, bosslar, müzikler, nadir kılıç (BAŞLA) ----------
const SVNADIR = { boss: .012, golge: .2, mob: .0003, golgeSp: .05 };
Object.assign(SVM, {
  sulu: { ad: "Bataklık Sülüğü", hp: 46, dm: 9, sp: 30, r: 7, co: [6, 11], w: 18, h: 16, ai: "balcik", sk: "balcik", tn: "#1f6f78", ta: .55 },
  zombi: { ad: "Zombi", hp: 130, dm: 16, sp: 22, r: 8, co: [20, 32], w: 18, h: 28, ai: "iskelet", sk: "iskelet", tn: "#5f8a4a", ta: .5 },
  hayalet: { ad: "Hayalet", hp: 55, dm: 11, sp: 52, r: 6, co: [16, 26], w: 18, h: 20, fly: 1, ai: "yarasa" },
  kor: { ad: "Kor Ruhu", hp: 64, dm: 15, sp: 30, r: 6, co: [24, 36], w: 16, h: 22, fly: 1, ai: "buyucu", pc: "#ff8a1f" },
  kurtK: { ad: "Kor Kurdu", hp: 96, dm: 16, sp: 52, r: 8, co: [26, 40], w: 28, h: 20, ai: "kurt", sk: "kurt", tn: "#e0522b", ta: .5 },
  magma: { ad: "Magma Balçığı", hp: 84, dm: 14, sp: 26, r: 7, co: [22, 34], w: 18, h: 16, ai: "balcik", sk: "balcik", tn: "#ff6a1a", ta: .6 },
  cadi: { ad: "Bataklık Cadısı", hp: 640, dm: 15, sp: 30, r: 11, co: [220, 300], w: 34, h: 46, boss: 1, ai: "cadi", mu: "cadi" },
  kral: { ad: "Kemik Kral", hp: 820, dm: 18, sp: 34, r: 13, co: [260, 360], w: 40, h: 54, boss: 1, ai: "kral", mu: "kral" },
  golem: { ad: "Magma Golem", hp: 1100, dm: 22, sp: 16, r: 15, co: [320, 440], w: 48, h: 56, boss: 1, ai: "golem", mu: "golem" },
  golge: { ad: "Gölge Kral", hp: 1500, dm: 24, sp: 36, r: 13, co: [600, 800], w: 40, h: 56, boss: 1, rare: 1, ai: "golge", mu: "golge" }
});
SVM.dev.mu = "dev";
Object.assign(SVC, { sulu: "#2aa7b2", zombi: "#7fa35a", hayalet: "#cfe8ff", kor: "#ff8a1f", kurtK: "#e0522b", magma: "#ff6a1a", cadi: "#4fdc7a", kral: "#e8e4d6", golem: "#ff6a1a", golge: "#8a5cff" });
SVM.sulu.dec = g => { R(g, "#c9f5f0", 6, 12, 1, 2); R(g, "#c9f5f0", 11, 12, 1, 2); };
SVM.zombi.dec = g => { R(g, "#5a4630", 4, 14, 10, 2); R(g, "#5a4630", 6, 16, 2, 3); R(g, "#5a4630", 11, 16, 2, 4); };
SVM.kurtK.dec = g => { R(g, "#ffd257", 3, 5, 1, 1); R(g, "#ffb84a", 12, 4, 1, 1); R(g, "#ffd257", 18, 5, 1, 1); R(g, "#ff6a1a", 20, 1, 2, 2); };
SVM.magma.dec = g => { R(g, "#2a1c19", 5, 6, 3, 2); R(g, "#2a1c19", 11, 9, 4, 2); R(g, "#ffd257", 8, 11, 2, 1); };
const SVN = {
  hayalet: (q, f) => mk(18, 20, g => { const b = f ? 1 : 0; disk(g, 9, 8 + b, 7, "#dcecff"); R(g, "#dcecff", 2, 9 + b, 14, 7); for (let x = 2; x < 16; x += 4) R(g, "#dcecff", x, 16 + b + (x % 8 ? 1 : 0), 3, 2); R(g, "#b8d4f4", 2, 12 + b, 14, 2); R(g, "#1a1a30", 6, 7 + b, 2, 3); R(g, "#1a1a30", 11, 7 + b, 2, 3); R(g, "#1a1a30", 8, 12 + b, 3, 2); }),
  kor: (q, f) => mk(16, 22, g => { const b = f ? 1 : 0; R(g, "#ff6a1a", 5, 4 + b, 7, 15); R(g, "#ff8a1f", 3, 9 + b, 11, 9); R(g, "#ffb84a", 5, 8 + b, 7, 9); R(g, "#ffe08a", 6, 12 + b, 5, 5); R(g, "#ff6a1a", 7, 1 + b, 3, 4); R(g, "#ff8a1f", 8, 0 + b, 1, 2); R(g, "#2a0f08", 5, 9 + b, 2, 2); R(g, "#2a0f08", 10, 9 + b, 2, 2); }),
  cadi: (q, f) => mk(34, 46, g => { const b = f ? 1 : 0; R(g, "#14301f", 9, 20 + b, 16, 24); R(g, "#1d4a2e", 10, 20 + b, 14, 4); R(g, "#0c1f14", 7, 42, 20, 3); R(g, "#27613c", 12, 26 + b, 3, 14); R(g, "#3a8a58", 10, 16 + b, 3, 8); R(g, "#3a8a58", 21, 16 + b, 3, 8); R(g, "#d9c7a0", 13, 12 + b, 8, 9); R(g, "#1a1024", 15, 15 + b, 1, 2); R(g, "#1a1024", 19, 15 + b, 1, 2); R(g, "#7a2a2a", 16, 19 + b, 3, 1); R(g, "#3a8a58", 12, 20 + b, 10, 2); R(g, "#241a3a", 7, 10 + b, 20, 3); R(g, "#241a3a", 11, 4 + b, 12, 7); R(g, "#241a3a", 14, 0 + b, 6, 5); R(g, "#6c3df4", 11, 10 + b, 12, 1); R(g, "#6a4a2a", 27, 10, 2, 34); disk(g, 28, 9 + b, 3, "#7dff9a"); R(g, "#eafff0", 28, 8 + b, 1, 1); }),
  kral: (q, f) => mk(40, 54, g => { const b = f ? 1 : 0; R(g, "#6e1620", 8, 18 + b, 24, 32); R(g, "#8a1d2b", 8, 18 + b, 5, 32); R(g, "#d8d3c2", 15, 24 + b, 10, 14); for (const y of [26, 29, 32, 35]) R(g, "#a9a496", 15, y + b, 10, 1); R(g, "#d8d3c2", 14, 38, 4, 13); R(g, "#d8d3c2", 22, 38, 4, 13); R(g, "#d8d3c2", 12, 50, 7, 3); R(g, "#d8d3c2", 21, 50, 7, 3); R(g, "#e8e4d6", 14, 8 + b, 12, 13); R(g, "#1a1a24", 16, 12 + b, 3, 4); R(g, "#1a1a24", 21, 12 + b, 3, 4); R(g, "#4dd0ff", 17, 13 + b, 1, 2); R(g, "#4dd0ff", 22, 13 + b, 1, 2); R(g, "#1a1a24", 18, 18 + b, 4, 2); R(g, "#ffd257", 13, 3 + b, 14, 5); for (const x of [13, 17, 21, 25]) R(g, "#ffd257", x, 0 + b, 2, 4); R(g, "#ff4d5e", 19, 4 + b, 2, 2); R(g, "#d8d3c2", 10, 24 + b, 4, 3); R(g, "#d8d3c2", 26, 24 + b, 4, 3); disk(g, 10, 22 + b, 3, "#4a5059"); disk(g, 30, 22 + b, 3, "#4a5059"); R(g, "#a9b2bb", 33, 4, 2, 30); R(g, "#e8e4d6", 33, 4, 1, 30); R(g, "#9a6a3a", 31, 32, 6, 2); R(g, "#6e4526", 33, 34, 2, 5); }),
  golem: (q, f) => mk(48, 56, g => { const b = f ? 1 : 0, ay = f ? 20 : 30; R(g, "#3a2a26", 11, 40, 10, 14); R(g, "#3a2a26", 27, 40, 10, 14); R(g, "#2a1c19", 9, 52, 14, 4); R(g, "#2a1c19", 25, 52, 14, 4); R(g, "#4a3630", 8, 14 + b, 32, 28); R(g, "#5a4238", 8, 14 + b, 6, 28); R(g, "#2e211d", 34, 14 + b, 6, 28); for (const [x, y, w, h] of [[18, 18, 2, 10], [24, 24, 8, 2], [16, 32, 2, 6], [30, 30, 2, 10], [20, 36, 6, 2]]) { R(g, "#ff6a1a", x, y + b, w, h); R(g, "#ffd257", x, y + b, 1, 1); } R(g, "#4a3630", 1, ay, 8, 16); R(g, "#4a3630", 39, ay, 8, 16); disk(g, 5, ay + 17, 5, "#3a2a26"); disk(g, 43, ay + 17, 5, "#3a2a26"); R(g, "#5a4238", 16, 3 + b, 16, 13); R(g, "#2e211d", 18, 5 + b, 12, 2); R(g, "#ffd257", 19, 9 + b, 4, 3); R(g, "#ffd257", 26, 9 + b, 4, 3); R(g, "#ff6a1a", 20, 10 + b, 2, 1); R(g, "#ff6a1a", 27, 10 + b, 2, 1); R(g, "#ff6a1a", 20, 13 + b, 8, 2); }),
  golge: (q, f) => mk(40, 56, g => { const b = f ? 1 : 0; R(g, "#150d26", 6, 14 + b, 28, 38); R(g, "#241640", 6, 14 + b, 6, 38); R(g, "#0b0716", 28, 14 + b, 6, 38); for (let x = 6; x < 34; x += 4) R(g, "#150d26", x, 52 + (x % 8 ? 2 : 0), 4, 3); R(g, "#2a2a3c", 13, 16 + b, 14, 16); R(g, "#4a4a64", 13, 16 + b, 14, 3); R(g, "#8a5cff", 19, 22 + b, 2, 6); R(g, "#2a2a3c", 13, 3 + b, 14, 13); R(g, "#4a4a64", 13, 3 + b, 14, 3); R(g, "#4a4a64", 10, 2 + b, 3, 6); R(g, "#4a4a64", 27, 2 + b, 3, 6); R(g, "#4a4a64", 8, 0 + b, 2, 3); R(g, "#4a4a64", 30, 0 + b, 2, 3); R(g, "#c9a6ff", 16, 10 + b, 3, 2); R(g, "#c9a6ff", 22, 10 + b, 3, 2); R(g, "#fff", 17, 10 + b, 1, 1); R(g, "#fff", 23, 10 + b, 1, 1); R(g, "#2a2a3c", 28, 24 + b, 5, 4); R(g, "#8a5cff", 33, 6, 3, 34); R(g, "#e6d4ff", 33, 6, 1, 34); R(g, "#4a4a64", 30, 38, 9, 3); R(g, "#1a1a24", 33, 41, 3, 7); for (const [x, y] of [[3, 10], [36, 20], [4, 36], [35, 44], [2, 24]]) R(g, "#8a5cff99", x, y + b, 2, 2); })
};
// -- alan ağaç/engel çizimleri (40x58)
const SVT2 = {
  batak: [g => { R(g, "#3b3326", 16, 34, 8, 23); R(g, "#4d4333", 16, 34, 2, 23); R(g, "#2a2318", 22, 36, 2, 21); R(g, "#3b3326", 10, 52, 6, 5); R(g, "#3b3326", 24, 52, 7, 5); disk(g, 20, 24, 15, "#26402a"); disk(g, 12, 28, 9, "#2f4d2f"); disk(g, 29, 27, 9, "#2f4d2f"); disk(g, 20, 15, 10, "#3a5a35"); for (const [x, y, h2] of [[8, 34, 10], [15, 38, 8], [26, 36, 12], [32, 32, 9]]) R(g, "#7d9a5a", x, y, 1, h2); R(g, "#9fe3a0", 11, 26, 2, 2); R(g, "#9fe3a0", 27, 22, 2, 2); },
    g => { R(g, "#3b3326", 15, 30, 10, 27); R(g, "#4d4333", 15, 30, 3, 27); R(g, "#2a2318", 23, 32, 2, 25); R(g, "#3b3326", 11, 28, 5, 3); R(g, "#3b3326", 24, 24, 6, 3); R(g, "#3fd6b0", 12, 38, 3, 2); R(g, "#7dffe0", 13, 38, 1, 1); R(g, "#3fd6b0", 25, 44, 4, 2); R(g, "#7dffe0", 26, 44, 1, 1); R(g, "#4d6a3a", 14, 56, 12, 2); }],
  mezar: [g => { R(g, "#2d2530", 17, 24, 6, 33); R(g, "#463a4a", 17, 24, 2, 33); R(g, "#2d2530", 10, 20, 8, 3); R(g, "#2d2530", 8, 14, 3, 7); R(g, "#2d2530", 22, 16, 9, 3); R(g, "#2d2530", 29, 9, 3, 8); R(g, "#2d2530", 14, 10, 3, 10); R(g, "#2d2530", 19, 6, 3, 10); R(g, "#463a4a", 10, 20, 8, 1); },
    g => { R(g, "#7a7f8a", 12, 34, 16, 22); R(g, "#9aa0ac", 12, 34, 16, 3); R(g, "#5a5f6a", 24, 36, 4, 20); R(g, "#3a3f4a", 19, 40, 2, 9); R(g, "#3a3f4a", 16, 43, 8, 2); R(g, "#4a7a4a", 12, 54, 16, 3); }],
  volkan: [g => { for (const [x, h2, w] of [[10, 30, 7], [18, 44, 8], [27, 34, 7]]) { R(g, "#1c1424", x, 58 - h2, w, h2); R(g, "#2e2240", x, 58 - h2, 2, h2); R(g, "#0f0a18", x + w - 2, 62 - h2, 2, h2 - 4); } R(g, "#ff6a1a", 20, 40, 1, 8); R(g, "#ffb84a", 20, 41, 1, 2); R(g, "#ff6a1a", 12, 46, 1, 6); R(g, "#ff6a1a", 29, 44, 1, 7); },
    g => { disk(g, 20, 44, 13, "#3a2a26"); disk(g, 17, 41, 9, "#4e3a33"); R(g, "#2a1c19", 26, 48, 8, 6); R(g, "#ff6a1a", 14, 42, 6, 1); R(g, "#ff6a1a", 22, 47, 8, 1); R(g, "#ffb84a", 15, 42, 2, 1); R(g, "#ff6a1a", 20, 36, 1, 6); }]
};
const svTrC = {}, svTrs = AL => AL.id === "orman" ? svTr : svTrC[AL.id] || (svTrC[AL.id] = SVT2[AL.id].map(fn => kon(mk(40, 58, fn), AL.ko)));
const SVA = [
  { id: "orman", ad: "Gölge Orman", alt: "Karanlıkta ışığın tek dostun kılıcın", ac: "Kök Dev · başlangıç bölgesi", need: 0, gc: ["#2d5a3a", "#295236", "#315f3e", "#264d33"], dc: ["#6b5a3a", "#625233", "#74643f"], dt: ["#8a7850", "#4f4128"], gt: ["#3f7a4a", "#1d4430"], cr: ["#7ad6ff", "#c9a6ff"], dk: "rgba(6,8,28,.58)", ff: "210,255,120", fg: "rgba(160,190,210,.045)", mu: "orman", boss: "dev", zs: 1, cm: 1, dz: 1, ko: [8, 16, 14], ic: ["#2d5a3a", "#8a6bff"], hz: null, hk: "", hs: 1,
    sp: (sk, r) => { if (sk < 4) return r < .65 ? "balcik" : "yarasa"; if (sk < 10) return r < .35 ? "balcik" : r < .6 ? "yarasa" : "kurt"; if (sk >= 14 && r > .82) return "buyucu"; return r < .25 ? "balcik" : r < .45 ? "yarasa" : r < .72 ? "kurt" : "iskelet"; } },
  { id: "batak", ad: "Çürük Bataklık", alt: "Çamur seni yavaşlatır, sis her şeyi gizler", ac: "Bataklık Cadısı · çamur yavaşlatır", need: 1, gc: ["#2a3d2b", "#27382a", "#2f4630", "#233626"], dc: ["#4a4a34", "#444430", "#52523a"], dt: ["#6a6a48", "#2e2e20"], gt: ["#4a6a3a", "#1c3322"], cr: ["#9fffd0", "#7dffa0"], dk: "rgba(8,26,18,.6)", ff: "120,255,170", fg: "rgba(120,180,140,.07)", mu: "batak", boss: "cadi", zs: 1.25, cm: 1.35, dz: 1.15, ko: [10, 20, 14], ic: ["#2f4d2f", "#7dffa0"], hz: ["#2c4a3a", "#4f8a6a", "#1f3a2c"], hk: "s", hs: 7,
    sp: (sk, r) => sk < 3 ? (r < .7 ? "sulu" : "yarasa") : sk < 9 ? (r < .4 ? "sulu" : r < .65 ? "yarasa" : "zombi") : (sk >= 12 && r > .8 ? "hayalet" : r < .3 ? "sulu" : r < .55 ? "zombi" : r < .8 ? "yarasa" : "kurt") },
  { id: "mezar", ad: "Unutulmuş Mezarlık", alt: "Ölüler uyumuyor", ac: "Kemik Kral · ölü ordusu", need: 3, gc: ["#2f3340", "#2b2f3b", "#343847", "#282c38"], dc: ["#4a4658", "#443f52", "#514c60"], dt: ["#6e6a80", "#2b2838"], gt: ["#4a5568", "#1c2230"], cr: ["#9fd0ff", "#c9d6ff"], dk: "rgba(10,8,30,.64)", ff: "170,200,255", fg: "rgba(170,180,230,.06)", mu: "mezar", boss: "kral", zs: 1.5, cm: 1.7, dz: 1.3, ko: [14, 10, 24], ic: ["#2f3340", "#9fd0ff"], hz: null, hk: "", hs: 3,
    sp: (sk, r) => sk < 3 ? (r < .6 ? "iskelet" : "yarasa") : sk < 9 ? (r < .4 ? "iskelet" : r < .7 ? "zombi" : "hayalet") : (sk >= 10 && r > .82 ? "buyucu" : r < .3 ? "iskelet" : r < .55 ? "zombi" : r < .8 ? "hayalet" : "kurt") },
  { id: "volkan", ad: "Kor Dağı", alt: "Lav akar, yere basmak ölümdür", ac: "Magma Golem · lav havuzları yakar", need: 5, gc: ["#3a2a28", "#35261f", "#402e2a", "#2f2120"], dc: ["#5a3a2a", "#54352a", "#64402e"], dt: ["#8a5a3a", "#2a160f"], gt: ["#5a3a30", "#241410"], cr: ["#ffb84a", "#ff6a1a"], dk: "rgba(46,8,4,.5)", ff: "255,150,60", fg: "rgba(255,120,80,.05)", mu: "volkan", boss: "golem", zs: 1.8, cm: 2.1, dz: 1.45, ko: [24, 10, 6], ic: ["#5a2a1a", "#ff8a1f"], hz: ["#ff5a1a", "#ffb84a", "#8a1f0a"], hk: "l", hs: 11,
    sp: (sk, r) => sk < 3 ? (r < .65 ? "magma" : "kor") : sk < 9 ? (r < .35 ? "magma" : r < .65 ? "kurtK" : "kor") : (r < .25 ? "magma" : r < .5 ? "kurtK" : r < .75 ? "kor" : "iskelet") }
];
// -- müzik temaları (8 adımlık ölçüler): bpm, bas notaları, melodi, davul adımları, tını
const TH = {
  orman: { bpm: 138, rt: [55, 55, 43.65, 49], ld: [220, 261.6, 293.7, 329.6, 392, 329.6, 293.7, 261.6], kk: [0, 4], yk: [6], sn: [2, 6], hh: 1 },
  batak: { bpm: 88, rt: [41.2, 41.2, 36.71, 38.89], ld: [164.8, 0, 174.6, 0, 196, 0, 146.8, 164.8], kk: [0], sn: [4], bw: "sine", bg: .2, lw: "sine", lg: .06, ls: 1.6, lm: 1, pd: .045, ar: [4, 0, 6, 0, 5, 0, 7, 0] },
  mezar: { bpm: 104, rt: [55, 49, 43.65, 46.25], ld: [220, 207.7, 220, 261.6, 246.9, 220, 207.7, 164.8], kk: [0, 4], sn: [4], lw: "square", lg: .03, lm: 1, hw: "triangle", ar: [4, 6, 8, 6] },
  volkan: { bpm: 156, rt: [49, 49, 58.27, 43.65], ld: [196, 233.1, 261.6, 311.1, 392, 311.1, 261.6, 233.1], kk: [0, 2, 4, 6], yk: [7], sn: [2, 6], hh: 1, bw: "sawtooth", bg: .12, lw: "square", lg: .035, lm: 1, ar: [4, 8, 6, 8] },
  dev: { bpm: 152, rt: [55, 55, 43.65, 49], ld: [220, 329.6, 293.7, 392, 349.2, 329.6, 293.7, 261.6], kk: [0, 3, 4, 7], sn: [2, 6], hh: 1, lm: 1, ar: [4, 6, 8, 6] },
  cadi: { bpm: 112, rt: [46.25, 43.65, 51.91, 46.25], ld: [185, 207.7, 233.1, 277.2, 233.1, 207.7, 174.6, 185], kk: [0, 3], sn: [4], lw: "triangle", lg: .05, lm: 1, ar: [4, 5.66, 6, 5.66], pd: .04 },
  kral: { bpm: 100, rt: [51.91, 51.91, 43.65, 46.25], ld: [207.7, 0, 207.7, 233.1, 0, 261.6, 233.1, 0], kk: [0, 4], sn: [0, 2, 4, 6], lw: "square", lg: .035, lm: 1, hh: 1 },
  golem: { bpm: 78, rt: [36.71, 36.71, 32.7, 34.65], ld: [146.8, 0, 0, 0, 130.8, 0, 0, 0], kk: [0, 2, 4, 6], sn: [4], bw: "sawtooth", bg: .2, lw: "sawtooth", lg: .05, ls: 2, lm: 1 },
  golge: { bpm: 172, rt: [55, 51.91, 49, 43.65], ld: [440, 392, 349.2, 329.6, 392, 440, 523.3, 440], kk: [0, 2, 4, 6], yk: [7], sn: [2, 6], hh: 1, lm: 1, ar: [4, 6, 8, 12], pd: .05 }
};
// -- alan seçimi
const svGir = () => {
  if (geciste || svS) return; if (!(k.kilic | 0)) return diyalog("Gizli Patika", ["Dikenli çalılar patikayı tamamen kapatmış.", "Karanlığın içinden hırlama sesleri geliyor…", "Silahsız girmek delilik! Markette Remzi Abi'nin tezgâhında kılıçlar var."]);
  dur = true; ui(); const e = ekran('<div class="ms-pn"><div class="ms-bas"><div><h2>Nereye gidiyorsun?</h2><small>Canavar Avcısı · ' + (k.bossK | 0) + ' boss yenildi</small></div></div><div class="ms-ul"></div><div class="ms-bt"><button class="mh-bt" id="avx">Vazgeç</button></div></div>'); e.style.background = "#0f211acc"; const ul = e.querySelector(".ms-ul");
  for (const A of SVA) { const ok = (k.bossK | 0) >= A.need, b = document.createElement("button"); b.className = "ms-ur"; b.innerHTML = '<canvas width="14" height="14"></canvas><span></span><em></em><b></b>'; const g = b.querySelector("canvas").getContext("2d"); R(g, ok ? A.ic[0] : "#555", 1, 1, 12, 12); R(g, ok ? A.ic[1] : "#333", 4, 4, 6, 6); b.querySelector("span").textContent = A.ad; b.querySelector("em").textContent = ok ? A.ac : "Kilitli: " + A.need + " boss yen"; b.querySelector("b").textContent = ok ? "Gir" : "Kilitli";
    b.onclick = () => { if (!ok) return bil("Önce " + A.need + " boss yenmelisin (şu an " + (k.bossK | 0) + ")"); e.remove(); dur = false; ui(); svBas(A); }; ul.append(b); }
  e.querySelector("#avx").onclick = () => { e.remove(); dur = false; ui(); }; };
// ---------- ORMAN GENİŞLEMESİ (BİTİŞ) ----------
const svYap = AL => {
  const W2 = SVW * SVT, H2 = SVH * SVT, bg = mk(W2, H2), g = bg.getContext("2d"), blk = new Uint8Array(SVW * SVH), TR = [];
  const px = y => 22 + Math.sin(y * .33) * 3 + Math.sin(y * .11) * 2, GC = AL.gc, DC = AL.dc;
  const kil = (x, y) => Math.hypot(x - 22, y - 15) < 7.8 || (y > 19 && Math.abs(x + .5 - px(y)) < 3.2);
  for (let y = 0; y < SVH; y++) for (let x = 0; x < SVW; x++) {
    const dr = Math.hypot(x - 22, y - 15) < 7 || (y > 18 && Math.abs(x + .5 - px(y)) < 1.9);
    R(g, dr ? DC[(hash(x, y) * 3) | 0] : GC[(hash(x, y, 1) * 4) | 0], x * SVT, y * SVT, SVT, SVT);
    for (let i = 0; i < 4; i++) { const hx = hash(x, y, 20 + i), hy = hash(x, y, 30 + i), ax = x * SVT + (hx * 30 | 0) % 14, ay = y * SVT + (hy * 30 | 0) % 14; if (dr) { if (hx < .5) R(g, hy < .5 ? AL.dt[0] : AL.dt[1], ax, ay, 2, 1); } else R(g, hy < .45 ? AL.gt[0] : AL.gt[1], ax, ay, 1, 2); }
  }
  const cx = 22 * SVT, cy = 15 * SVT; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; R(g, "#8a6bff", cx + Math.cos(a) * 58, cy + Math.sin(a) * 40, 2, 2); if (i % 2) R(g, "#6c3df4", cx + Math.cos(a) * 36, cy + Math.sin(a) * 25, 2, 2); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; R(g, "#c9a6ff", cx + Math.cos(a) * 58, cy + Math.sin(a) * 40, 3, 3); } disk(g, cx, cy, 8, "#4a5059"); disk(g, cx, cy - 1, 6, "#6a717c"); R(g, "#9a7bff", cx - 1, cy - 4, 2, 6);
  for (let y = 0; y < SVH; y++) for (let x = 0; x < SVW; x++) {
    const gap = y > SVH - 5 && Math.abs(x - 22) < 3, edge = x < 3 || x > SVW - 4 || y < 3 || y > SVH - 3, h = hash(x, y, 7); if (gap) continue;
    if (x < 2 || x > SVW - 3 || y < 2 || y > SVH - 3) blk[y * SVW + x] = 1;
    if (edge ? h < .62 : (h < .045 && !kil(x, y) && Math.hypot(x - 22, y - 15) > 8.5)) { blk[y * SVW + x] = 1; TR.push({ x: x * SVT + 8 + ((hash(x, y, 8) - .5) * 6 | 0), y: y * SVT + 15, v: hash(x, y, 9) < .5 ? 0 : 1 }); }
  }
  for (let y = 3; y < SVH - 3; y++) for (let x = 3; x < SVW - 3; x++) {
    if (blk[y * SVW + x] || kil(x, y)) continue; const h = hash(x, y, 5), mx = x * SVT + 8, my = y * SVT + 10;
    if (h < .012) { blk[y * SVW + x] = 1; disk(g, mx, my, 7, "#4a5059"); disk(g, mx - 1, my - 2, 5, "#6a717c"); R(g, "#8a929e", mx - 3, my - 5, 3, 1); R(g, "#3f7a4a", mx - 5, my + 1, 4, 2); }
    else if (h > .982) { disk(g, mx, my, 6, "rgba(120,200,255,.16)"); R(g, "#d9d2bf", mx, my, 1, 3); R(g, h > .991 ? AL.cr[0] : AL.cr[1], mx - 2, my - 2, 5, 2); R(g, "#fff", mx - 1, my - 2, 1, 1); }
  }
  const hz = new Uint8Array(SVW * SVH);
  if (AL.hz) { const hr = rng(AL.hs); for (let n = 0; n < 11; n++) { const cx = 4 + hr() * (SVW - 8), cy = 4 + hr() * (SVH - 8), rr = 1.6 + hr() * 1.7; if (Math.hypot(cx - 22, cy - 15) < 11 || (cy > SVH - 8 && Math.abs(cx - 22) < 6)) continue; for (let y = 0; y < SVH; y++) for (let x = 0; x < SVW; x++) if (Math.hypot(x + .5 - cx, (y + .5 - cy) * 1.25) < rr && !blk[y * SVW + x]) hz[y * SVW + x] = 1; }
    for (let y = 0; y < SVH; y++) for (let x = 0; x < SVW; x++) if (hz[y * SVW + x]) { R(g, AL.hz[2], x * SVT, y * SVT, SVT, SVT); R(g, AL.hz[0], x * SVT + 1, y * SVT + 1, SVT - 2, SVT - 2); for (let i = 0; i < 3; i++) { const hx = hash(x, y, 40 + i), hy = hash(x, y, 50 + i); R(g, AL.hz[1], x * SVT + 2 + (hx * 11 | 0), y * SVT + 2 + (hy * 11 | 0), 2, 1); } } }
  TR.sort((a, b) => a.y - b.y); return { bg, blk, TR, hz, trs: svTrs(AL) };
};
// --- Gölge Orman sahnesi (kişisel: girince diğer oyunculardan gizlenirsin) ---
let svS = null;
const svBas = AL => {
  if (geciste || svS) return;
  if (!(k.kilic | 0)) return diyalog("Gizli Patika", ["Dikenli çalılar patikayı tamamen kapatmış.", "Karanlığın içinden hırlama sesleri geliyor…", "Silahsız girmek delilik! Markette Remzi Abi'nin tezgâhında kılıçlar var."]);
  geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; p.sp = 0; sesHazir();
  const geri = { x: p.x, y: p.y, yon: p.yon }; svAktif = true;
  try { if (msFb && msOd) { msFb.remove(msFb.ref(msFb.db, "mahalle/" + msOda + "/" + kimlik)).catch(() => {}); msOd = 0; } msSon = ""; } catch (_) {}
  const ic = document.createElement("div"); ic.id = "sv";
  ic.innerHTML = '<div class="w"><canvas class="m"></canvas></div><div class="sv-h"><div class="sv-c sv-hp"><span>♥</span><i><u></u></i><b></b></div><div class="sv-c"><canvas class="mh-ci" width="14" height="14"></canvas><b class="co"></b></div><div class="sv-c ki"></div><div class="sv-c ru"></div></div><div class="sv-bs" hidden><span></span><i><u></u></i></div><div class="sv-ms" hidden></div><div class="sv-tt">' + AL.ad.toUpperCase() + '<small>' + AL.alt + '</small></div><div class="sv-dd">YENİLDİN</div><button class="ms-ia on">Saldır</button><button class="mh-bt ms-cik">Çık</button>';
  kok.append(ic); kok.classList.add("ms-icv"); requestAnimationFrame(() => ic.classList.add("on"));
  const wr = ic.querySelector(".w"), cv = wr.firstChild, c = cv.getContext("2d"), ia = ic.querySelector(".ms-ia"), cikB = ic.querySelector(".ms-cik"), $q = s => ic.querySelector(s), hpU = $q(".sv-hp u"), hpB = $q(".sv-hp b"), coB = $q(".co"), kiB = $q(".ki"), ruB = $q(".ru"), bsE = $q(".sv-bs"), msE2 = $q(".sv-ms"), dd = $q(".sv-dd");
  $q(".sv-c canvas.mh-ci").getContext("2d").drawImage(msI("coin"), 0, 0);
  let tier = Math.min(SVK.length, Math.max(1, k.kilic | 0)) - 1, SW = SVK[tier], DM = SW.dm, CD = [.38, .32, .27, .2][tier];
  const D = svYap(AL), M = [], C = [], PT = [], FT = [], PR = [], FF = Array.from({ length: 16 }, (_, i) => ({ x: hash(i, 1, 3) * SVW * SVT, y: hash(i, 2, 3) * SVH * SVT, ph: i * 1.7 }));
  const Y = { x: 22 * SVT + 8, y: (SVH - 3) * SVT, ang: -1.57, yon: 3, fr: 0, mv: 0, mh: 100 + 20 * tier, hp: 0, inv: 1.2, at: 0, sw: 0, ls: 99, kx: 0, ky: 0, dead: 0 }; Y.hp = Y.mh;
  let W = 0, H = 0, ls = null, lsC = null, raf2 = 0, son2 = performance.now(), t0 = son2, kp = false, sk = 0, nextBoss = 20, bossLive = null, spT = 1.2, sh = 0, hs = 0, fl = 0, kirli = 0, sonK = 0, camx = 0, camy = 0, zt = 0, mid = 0, msT = 0, hpS = -1, zor = AL.dz, bK = k.bossK | 0;
  const lg = mk(260, 260, g => { const r = g.createRadialGradient(130, 130, 10, 130, 130, 130); r.addColorStop(0, "rgba(0,0,0,1)"); r.addColorStop(.55, "rgba(0,0,0,.8)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, 260, 260); });
  const sol = (x, y) => { const i = x / SVT | 0, j = y / SVT | 0; return x < 0 || y < 0 || i >= SVW || j >= SVH || D.blk[j * SVW + i]; };
  const frm = (x, y, r = 4) => !(sol(x - r, y) || sol(x + r, y) || sol(x - r, y - 4) || sol(x + r, y - 4));
  const msg = (m, ms = 2400) => { msE2.textContent = m; msE2.hidden = false; msT = performance.now() + ms; };
  const hudYen = () => { coB.textContent = k.para; kiB.textContent = "☠ " + (k.svk | 0); ruB.textContent = svRut(k.svk | 0) + " · " + SW.ad; msHud(); };
  const hpYen = () => { const v = Math.max(0, Math.round(Y.hp)); if (v === hpS) return; hpS = v; hpU.style.width = (v / Y.mh * 100) + "%"; hpB.textContent = v + "/" + Y.mh; };
  const kusan = () => { tier = Math.min(SVK.length, Math.max(1, k.kilic | 0)) - 1; SW = SVK[tier]; DM = SW.dm; CD = [.38, .32, .27, .2][tier]; Y.mh = 100 + 20 * tier; Y.hp = Y.mh; hudYen(); hpYen(); };
  const svBossTur = () => (k.bossK | 0) >= 6 && Math.random() < SVNADIR.golgeSp ? "golge" : AL.boss;
  const svNadir = () => { if ((k.kilic | 0) >= 4) return; k.kilic = 4; k.avci = 1; kusan(); kaydet(); msBulutKaydet(1); sh = 12; svT(220, 880, 1.2, .2, "triangle"); svN(.9, 300, 3000, .12); for (let i = 0; i < 40; i++) pt(Y.x, Y.y - 14, i % 2 ? "#c9a6ff" : "#fff", 1, 3); setTimeout(() => svBanner("EFSANEVİ KILIÇ!", SVK[3].ad, ["Çok nadir bir ganimet! Vurdukça can çalar.", "Hasar: " + SVK[3].dm + ". Kılıcı kuşandın."], "kilic3"), 600); };
  const pt = (x, y, col, n = 1, s = 2) => { for (let i = 0; i < n; i++) PT.push({ x, y, vx: (Math.random() - .5) * 90, vy: -20 - Math.random() * 60, l: .4 + Math.random() * .3, c: col, s }); };
  // --- ses ---
  const svN = (d, f1, f2, g, tip = "bandpass") => { if (!ac || !nz || ac.state !== "running" || !SV[sfxL]) return; const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = nz; s.loop = true; const f = ac.createBiquadFilter(); f.type = tip; f.Q.value = 1.2; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + d); const q = ac.createGain(); q.gain.setValueAtTime(g, t); q.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(q); q.connect(sfxG); s.start(t); s.stop(t + d + .02); };
  const svT = (f1, f2, d, g, tip = "square") => { if (!ac || ac.state !== "running" || !SV[sfxL]) return; const t = ac.currentTime, o = ac.createOscillator(), q = ac.createGain(); o.type = tip; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); q.gain.setValueAtTime(g, t); q.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(q); q.connect(sfxG); o.start(t); o.stop(t + d + .02); };
  const coinS = () => { nota(1319, .08, .04, "square", .002, false); nota(1760, .12, .035, "square", .002, false, ac && ac.currentTime + .05); };
  // --- müzik (savaş teması) ---
  let mG = null, mIv = 0, mT = 0, mB = 0, TM = TH[AL.mu]; const bt = () => 60 / TM.bpm / 2;
  const mn = (f, t, d, g, tip) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = tip; o.frequency.value = f; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(g, t + .008); q.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(q); q.connect(mG); o.start(t); o.stop(t + d + .03); };
  const kick = t => { const o = ac.createOscillator(), q = ac.createGain(); o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); q.gain.setValueAtTime(.55, t); q.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(q); q.connect(mG); o.start(t); o.stop(t + .22); };
  const snr = (t, g) => { const s = ac.createBufferSource(); s.buffer = nz; s.loop = true; const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = g > .1 ? 1400 : 6000; const q = ac.createGain(); q.gain.setValueAtTime(g, t); q.gain.exponentialRampToValueAtTime(.001, t + (g > .1 ? .14 : .04)); s.connect(f); f.connect(q); q.connect(mG); s.start(t); s.stop(t + .18); };
  const barMu = (t, b) => { const BT = bt(), r = TM.rt[b % TM.rt.length] * 2, yog = M.length >= 3 || bossLive; for (let i = 0; i < 8; i++) { const tt = t + i * BT, ln = TM.ld[(i + b * 3) % TM.ld.length]; mn(r, tt, BT * .85, TM.bg || .16, TM.bw || "triangle"); mn(r * 2, tt, BT * .5, .035, TM.hw || "square"); if (TM.kk.includes(i) || (yog && TM.yk && TM.yk.includes(i))) kick(tt); if (TM.sn.includes(i)) snr(tt, .14); if (TM.hh && (yog || i % 2)) snr(tt + BT * .5, .035); if (TM.ar && TM.ar[i % TM.ar.length]) mn(r * TM.ar[i % TM.ar.length], tt, BT * .45, .028, "square"); if (ln && (b % 2 === 1 || yog || TM.lm)) mn(ln, tt, BT * (TM.ls || .8), TM.lg || .04, TM.lw || "sawtooth"); } mn(r * 4, t, BT * 7.5, TM.pd || .03, "sine"); mn(r * 6, t, BT * 7.5, (TM.pd || .03) * .66, "sine"); };
  if (ac && ana) { mG = ac.createGain(); mG.gain.value = SV[musL] * .5; mG.connect(ana); mT = ac.currentTime + .25; if (musG) musG.gain.setTargetAtTime(0, ac.currentTime, .15);
    mIv = setInterval(() => { if (!ac || !mG) return; const v = SV[musL]; mG.gain.setTargetAtTime(v * .5, ac.currentTime, .1); if (!v || ac.state !== "running") { mT = Math.max(mT, ac.currentTime + .1); return; } if (mT < ac.currentTime) mT = ac.currentTime + .05; while (mT < ac.currentTime + .6) { barMu(mT, mB++); mT += bt() * 8; } }, 120); }
  // --- savaş mantığı ---
  const dogur = (t, x, y) => { const q = SVM[t], hh = Math.round(q.hp * AL.zs * (q.boss ? 1 + Math.min(3, bK * .35) : 1 + Math.min(.9, sk * .012))); M.push({ id: ++mid, t, ai: q.ai || t, x, y, hp: hh, mh: hh, st: "ag", tm: q.boss ? 2.2 : .3 + Math.random(), kx: 0, ky: 0, fl: 0, sp: .6, fx: 1, f: 0, ph: Math.random() * 6, n: 0, dx: 0, dy: 0 }); for (let i = 0; i < 6; i++) pt(x, y - 6, "#6c3df4", 1); };
  const yeniMon = (boss) => { const ty = boss ? svBossTur() : AL.sp(sk, Math.random()), q = SVM[ty];
    for (let i = 0; i < 14; i++) { const a = Math.random() * 6.283, d = 150 + Math.random() * 110, x = Y.x + Math.cos(a) * d, y = Y.y + Math.sin(a) * d; if (x < 40 || y < 40 || x > SVW * SVT - 40 || y > SVH * SVT - 56) continue; if (!q.fly && !frm(x, y, 8)) continue; if (boss && Math.hypot(x - Y.x, y - Y.y) < 120) continue; dogur(ty, x, y); return M[M.length - 1]; } return null; };
  const hit = (m, ang) => { const q = SVM[m.t], cr = Math.random() < .15, dm = Math.round(DM * (.85 + Math.random() * .3) * (cr ? 2 : 1)); m.hp -= dm; if (tier === 3) { Y.hp = Math.min(Y.mh, Y.hp + Math.max(1, dm * .07)); hpYen(); } m.fl = .12; const kb = q.boss ? 35 : 150 + tier * 20; m.kx = Math.cos(ang) * kb; m.ky = Math.sin(ang) * kb; if (m.st === "wn" && !q.boss && m.ai !== "kurt") { m.tm += .15; } hs = .07; sh = Math.max(sh, cr ? 5 : 2.5);
    FT.push({ x: m.x, y: m.y - q.h, t: String(dm) + (cr ? "!" : ""), l: .8, c: cr ? "#ffd257" : "#fff", s: cr ? 12 : 9 }); pt(m.x, m.y - q.h / 2, SVC[m.t], cr ? 10 : 6, 2); PT.push({ x: m.x, y: m.y - q.h / 2, vx: 0, vy: 0, l: .1, c: "#fff", s: 6 });
    svN(.09, 1800, 300, .17, "lowpass"); svT(160, 60, .12, .13, "square"); if (cr) svT(880, 1320, .1, .05, "triangle"); if (m.ai === "iskelet") svN(.12, 2600, 1200, .06); if (m.hp <= 0) ol(m); };
  const ol = m => { const q = SVM[m.t], i = M.indexOf(m); if (i < 0) return; M.splice(i, 1); sk++; zor = AL.dz * (1 + Math.min(.7, sk * .008)); if (!((k.kilic | 0) >= 4) && Math.random() < (q.rare ? SVNADIR.golge : q.boss ? SVNADIR.boss : SVNADIR.mob)) setTimeout(svNadir, 400); k.svk = (k.svk | 0) + 1; kirli = 1; pt(m.x, m.y - q.h / 2, SVC[m.t], q.boss ? 30 : 12, 3); pt(m.x, m.y - q.h / 2, "#fff", 4, 2);
    const n = q.boss ? 14 : 1 + (Math.random() * 2 | 0), tp = Math.round((q.co[0] + Math.floor(Math.random() * (q.co[1] - q.co[0] + 1))) * AL.cm * (q.boss ? .2 : .18)), pn = Math.min(n, Math.max(1, tp)); for (let j = 0; j < pn; j++) C.push({ x: m.x, y: m.y - 2, vx: (Math.random() - .5) * 80, vy: (Math.random() - .5) * 50, z: 8, vz: 60 + Math.random() * 50, v: Math.max(1, Math.round(tp / pn)), l: 0 });
    if (Math.random() < (q.boss ? 1 : .1)) C.push({ x: m.x, y: m.y - 2, vx: (Math.random() - .5) * 50, vy: -20, z: 8, vz: 80, v: 0, h: 1, l: 0 });
    svT(300, 60, q.boss ? .8 : .3, q.boss ? .18 : .1, "sawtooth"); if (q.boss) { bossLive = null; nextBoss = sk + 28; bK++; k.bossK = bK; msg(q.ad.toUpperCase() + " YENİLDİ!", 3600); TM = TH[AL.mu]; sh = 10; bsE.hidden = true; kaydet(); msBulutKaydet(1); } hudYen(); };
  const yenil = () => { Y.hp = 0; Y.dead = 1; dd.classList.add("on"); svT(200, 40, 1, .18, "sawtooth"); setTimeout(() => { if (kp) return; M.length = 0; C.length = 0; PR.length = 0; bossLive = null; TM = TH[AL.mu]; bsE.hidden = true; Y.x = 22 * SVT + 8; Y.y = (SVH - 3) * SVT; Y.hp = Y.mh; Y.inv = 2; Y.dead = 0; Y.kx = Y.ky = 0; dd.classList.remove("on"); hpYen(); msg("Yaralarını sardın. Tekrar dene!", 2600); spT = 2; }, 2000); };
  const yar = (dm, ax, ay) => { if (Y.inv > 0 || Y.dead) return; dm = Math.round(dm * zor * (.9 + Math.random() * .2)); Y.hp -= dm; Y.inv = .85; Y.ls = 0; const d = Math.hypot(Y.x - ax, Y.y - ay) || 1; Y.kx = (Y.x - ax) / d * 140; Y.ky = (Y.y - ay) / d * 140; fl = .35; sh = Math.max(sh, 5); hs = .05; FT.push({ x: Y.x, y: Y.y - 30, t: "-" + dm, l: .9, c: "#ff5a4a", s: 11 }); svT(230, 70, .28, .16, "sawtooth"); svN(.22, 600, 120, .14, "lowpass"); pt(Y.x, Y.y - 14, "#c0392b", 7); hpYen(); if (Y.hp <= 0) yenil(); };
  const angF = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
  const ates = (x, y, ang, sp, dm, col, r = 4, l = 3) => { PR.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, dm, c: col, r, l }); };
  const vur = () => { if (Y.at > 0 || Y.dead || kp) return; let hd = null, bd = 58; for (const m of M) { if (m.sp > 0) continue; const d = Math.hypot(m.x - Y.x, m.y - Y.y); if (d < bd) { bd = d; hd = m; } } if (hd) Y.ang = Math.atan2(hd.y - Y.y, hd.x - Y.x); Y.at = CD; Y.sw = .2; svN(.14, 700, 3400, .1); const rg = 30 + tier * 4;
    for (const m of M.slice()) { if (m.sp > 0) continue; const dx = m.x - Y.x, dy = m.y - 6 - (Y.y - 14), d = Math.hypot(dx, m.y - Y.y); if (d < rg + SVM[m.t].r && Math.abs(angF(Math.atan2(m.y - Y.y, dx), Y.ang)) < 1.15) hit(m, Math.atan2(m.y - Y.y, dx)); }
    for (let i = PR.length - 1; i >= 0; i--) { const o = PR[i], d = Math.hypot(o.x - Y.x, o.y - (Y.y - 14)); if (d < rg + 8 && Math.abs(angF(Math.atan2(o.y - (Y.y - 14), o.x - Y.x), Y.ang)) < 1.3) { pt(o.x, o.y, "#fff", 6, 2); svT(900, 1500, .08, .06, "triangle"); PR.splice(i, 1); } }
    const nx = Y.x + Math.cos(Y.ang) * 3, ny = Y.y + Math.sin(Y.ang) * 3; if (frm(nx, Y.y)) Y.x = nx; if (frm(Y.x, ny)) Y.y = ny; };
  // --- çizim parçaları ---
  const kilicCiz = (ox, oy) => { const q = SW.c; let hx = Y.x + ox + (Y.yon === 1 ? -5 : Y.yon === 3 ? -4 : 5), hy = Y.y - 13 + oy, a, L0;
    if (Y.sw > 0) { const u = 1 - Y.sw / .2; a = Y.ang - 1.35 + u * 2.7; L0 = 24 + tier * 3; for (let j = 1; j <= 9; j++) { const a2 = a - j * .15; c.globalAlpha = (1 - j / 10) * .55; c.fillStyle = tier === 3 ? "#c9a6ff" : tier === 2 ? "#ffb84a" : "#dfe9f5"; for (let r = L0 - 6; r <= L0 + 2; r += 3) c.fillRect((hx + Math.cos(a2) * r) | 0, (hy + Math.sin(a2) * r) | 0, 2, 2); } c.globalAlpha = 1; } else { a = [1.9, 2.5, .65, 1.2][Y.yon]; L0 = 11; }
    for (let r = 3; r <= L0; r++) R(c, r > L0 - 3 && Y.sw > 0 ? q[1] : q[0], (hx + Math.cos(a) * r) | 0, (hy + Math.sin(a) * r) | 0, 2, 2); for (let r = 5; r <= L0; r += 3) R(c, q[1], (hx + Math.cos(a) * r) | 0, (hy + Math.sin(a) * r) | 0, 1, 1);
    const gx = hx + Math.cos(a) * 3, gy = hy + Math.sin(a) * 3; for (let s = -2; s <= 2; s++) R(c, q[2], (gx - Math.sin(a) * s) | 0, (gy + Math.cos(a) * s) | 0, 2, 2); R(c, "#4a2f1c", hx | 0, hy | 0, 2, 2); if (tier >= 2 && Y.sw > 0) { c.fillStyle = "#ffd257"; c.fillRect((hx + Math.cos(a) * L0) | 0, (hy + Math.sin(a) * L0 - 2) | 0, 2, 2); } };
  const monCiz = (m, ox, oy, n) => { const q = SVM[m.t], X = Math.round(m.x + ox), Yy = Math.round(m.y + oy), z = q.fly ? 14 + Math.sin(zt * 6 + m.ph) * 3 : 0; if (m.sp > 0) { c.globalAlpha = Math.max(0, 1 - m.sp / .6); }
    c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(X, Yy, q.w * .32, q.h * .12 + 1, 0, 0, 7); c.fill();
    if (m.ai === "kurt" && m.st === "wn") { c.fillStyle = "rgba(255,210,80,.35)"; c.beginPath(); c.ellipse(X, Yy, 12 + (m.tm * 10), 5, 0, 0, 7); c.fill(); }
    if ((m.ai === "dev" || m.ai === "golem") && m.st === "sl") { const u = 1 - m.tm / .95; c.fillStyle = "rgba(220,40,40," + (.18 + u * .3) + ")"; c.beginPath(); c.ellipse(X, Yy, 52 * u, 26 * u, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(255,90,90,.8)"; c.lineWidth = 1; c.beginPath(); c.ellipse(X, Yy, 52, 26, 0, 0, 7); c.stroke(); }
    if (m.ra) { c.fillStyle = "rgba(255,60,40," + (.12 + Math.sin(zt * 10) * .06) + ")"; c.beginPath(); c.ellipse(X, Yy - q.h / 2, q.w * .8, q.h * .6, 0, 0, 7); c.fill(); } let sp = svSpr(m.t, m.f); if (m.fl > 0) sp = svBeyaz(sp); const sq = m.ai === "balcik" && m.st === "hop" ? 1 : 0, lift = m.ai === "balcik" && m.st === "hop" ? 4 : 0;
    c.save(); c.translate(X, Yy - z - lift); if (m.fx < 0) c.scale(-1, 1); c.drawImage(sp, -q.w / 2 | 0, -q.h + 1); c.restore();
    if (m.ai === "buyucu" && m.st === "wn") { c.fillStyle = "#b58cff"; c.beginPath(); c.arc(X + m.fx * 8, Yy - q.h + 4, 2 + (1 - Math.max(0, m.tm) / .6) * 4, 0, 7); c.fill(); } if (m.ai === "iskelet" && m.st === "wn") { c.fillStyle = "#ff5a3a"; c.fillRect(X - 1, Yy - q.h - 5, 2, 4); c.fillRect(X - 1, Yy - q.h, 2, 2); } if (m.ai === "kurt" && m.st === "wn") { c.fillStyle = "#ffd257"; c.fillRect(X - 1, Yy - q.h - 5, 2, 4); c.fillRect(X - 1, Yy - q.h, 2, 2); }
    if (!q.boss && m.hp < m.mh) { c.fillStyle = "#1a0f18"; c.fillRect(X - 8, Yy - q.h - 6 - z, 16, 3); c.fillStyle = "#d9534f"; c.fillRect(X - 7, Yy - q.h - 5 - z, Math.max(0, 14 * m.hp / m.mh), 1); } c.globalAlpha = 1; };
  const boyut = () => { const cw = ic.clientWidth || kok.clientWidth, ch = ic.clientHeight || kok.clientHeight; if (!cw || !ch) return; const ar = cw / ch; let nW = Math.max(340, Math.min(520, Math.round(216 * ar))), nH = Math.max(190, Math.min(300, Math.round(nW / ar))); const sc = Math.min(cw / nW, ch / nH);
    if (nW !== W || nH !== H) { W = nW; H = nH; cv.width = W; cv.height = H; c.imageSmoothingEnabled = false; ls = mk(W, H); lsC = ls.getContext("2d"); } wr.style.width = (W * sc | 0) + "px"; wr.style.height = (H * sc | 0) + "px"; };
  const onRz = () => setTimeout(boyut, 0); boyut(); camx = Math.max(0, Math.min(SVW * SVT - W, Y.x - W / 2)); camy = Math.max(0, Math.min(SVH * SVT - H, Y.y - H / 2 - 6)); addEventListener("resize", onRz); addEventListener("orientationchange", onRz);
  const kd2 = e => { const kk = e.key; if (kk === "e" || kk === "E" || kk === " " || kk === "j" || kk === "J" || kk === "Enter") { e.preventDefault(); vur(); } else if (kk === "Escape") cik(); };
  addEventListener("keydown", kd2); ia.onpointerdown = e => { e.preventDefault(); vur(); }; wr.addEventListener("pointerdown", e => { if (e.target === cv) vur(); }); cikB.onclick = () => cik();
  const cik = () => { if (kp) return; kp = true; svS = null; cancelAnimationFrame(raf2); removeEventListener("keydown", kd2); removeEventListener("resize", onRz); removeEventListener("orientationchange", onRz); clearInterval(mIv); if (mG && ac) { mG.gain.setTargetAtTime(0, ac.currentTime, .1); const g0 = mG; setTimeout(() => { try { g0.disconnect(); } catch (_) {} }, 1500); } mG = null; kaydet(); msBulutKaydet(1); ic.classList.remove("on");
    setTimeout(() => { ic.remove(); kok.classList.remove("ms-icv"); geciste = false; p.x = geri.x; p.y = geri.y; p.yon = geri.yon; p.sp = 0; svAktif = false; msSon = ""; seviye(); }, 320); };
  svS = { kapat: cik }; hudYen(); hpYen(); nota(196, .6, .05, "sawtooth", .02, true); nota(147, .9, .05, "sawtooth", .02, true, ac && ac.currentTime + .15);
  const dongu = ts => {
    raf2 = requestAnimationFrame(dongu); if (!W || kp) return; const rd = Math.min(.05, (ts - son2) / 1000); son2 = ts; let dt = rd; const n = performance.now(); if (hs > 0) { hs -= rd; dt = rd * .15; } zt += dt;
    if (msT && n > msT) { msE2.hidden = true; msT = 0; }
    if (!Y.dead) { let dx = (tus.r || 0) - (tus.l || 0) + joy.x, dy = (tus.d || 0) - (tus.u || 0) + joy.y; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } const hzT = D.hz[((Y.y / SVT) | 0) * SVW + ((Y.x / SVT) | 0)], spd = (Y.at > CD - .2 ? 34 : 68) * (hzT && AL.hk === "s" ? .55 : 1); if (hzT && AL.hk === "l") yar(7, Y.x, Y.y + 6);
      if (l > .1) { const nx = Y.x + dx * spd * dt, ny = Y.y + dy * spd * dt; if (frm(nx, Y.y)) Y.x = nx; if (frm(Y.x, ny)) Y.y = ny; if (Y.sw <= 0) Y.ang = Math.atan2(dy, dx); Y.fr += dt * 8; Y.mv = 1; } else Y.mv = 0;
      Y.yon = Math.abs(Math.cos(Y.ang)) > Math.abs(Math.sin(Y.ang)) ? (Math.cos(Y.ang) < 0 ? 1 : 2) : (Math.sin(Y.ang) < 0 ? 3 : 0);
      if (Y.kx || Y.ky) { const nx = Y.x + Y.kx * dt, ny = Y.y + Y.ky * dt; if (frm(nx, Y.y)) Y.x = nx; if (frm(Y.x, ny)) Y.y = ny; const kb = Math.max(0, 1 - 9 * dt); Y.kx *= kb; Y.ky *= kb; }
      Y.at -= dt; Y.sw -= dt; Y.inv -= dt; Y.ls += dt; if (Y.ls > 5 && Y.hp < Y.mh) { Y.hp = Math.min(Y.mh, Y.hp + 4 * dt); hpYen(); }
      if (Y.y > SVH * SVT - 9 && Math.abs(Y.x - (22 * SVT + 8)) < 40 && n - t0 > 1500) return cik(); }
    spT -= dt; const alive = M.filter(m => !SVM[m.t].boss).length; if (spT <= 0 && !Y.dead) { spT = 1.4 + Math.random() * 1.6; if (alive < Math.min(8, 3 + (sk / 6 | 0))) yeniMon(false); }
    if (!bossLive && sk >= nextBoss && !Y.dead) { bossLive = yeniMon(true); if (bossLive) { msg(SVM[bossLive.t].ad.toUpperCase() + " UYANDI!", 3000); TM = TH[SVM[bossLive.t].mu]; svT(70, 40, 1, .2, "sawtooth"); svN(.8, 500, 80, .14, "lowpass"); sh = 6; } }
    for (const m of M.slice()) { const q = SVM[m.t]; if (m.sp > 0) { m.sp -= dt; continue; } if (q.boss && !m.ra && m.hp < m.mh * .5) { m.ra = 1; msg(q.ad.toUpperCase() + " ÖFKELENDİ!", 2600); sh = 8; svT(55, 35, .9, .2, "sawtooth"); svN(.6, 600, 80, .15, "lowpass"); } m.fl -= dt; m.tm -= dt * (m.ra ? 1.35 : 1);
      const dx = Y.x - m.x, dy = Y.y - m.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; let vx = 0, vy = 0;
      if (!Y.dead) {
        if (m.ai === "balcik") { if (m.st === "hop") { vx = ux * q.sp * 2.6; vy = uy * q.sp * 2.6; if (m.tm <= 0) { m.st = "ag"; m.tm = .7 + Math.random() * .6; } } else if (m.tm <= 0) { m.st = "hop"; m.tm = .36; } }
        else if (m.ai === "yarasa") { const a = Math.atan2(dy, dx) + Math.sin(zt * 4 + m.ph) * 1.1 * (d > 40 ? 1 : .3), s = q.sp * (m.st === "bk" ? -.9 : 1); vx = Math.cos(a) * s; vy = Math.sin(a) * s; if (m.st === "bk" && m.tm <= 0) m.st = "ag"; }
        else if (m.ai === "kurt") { if (m.st === "ag") { const a = Math.atan2(dy, dx) + (d < 110 ? 1.1 : 0); vx = Math.cos(a) * q.sp; vy = Math.sin(a) * q.sp; if (d < 85 && m.tm <= 0) { m.st = "wn"; m.tm = .5; svT(95, 55, .45, .08, "sawtooth"); } } else if (m.st === "wn") { m.fx = ux >= 0 ? 1 : -1; if (m.tm <= 0) { m.st = "ds"; m.tm = .34; m.dx = ux; m.dy = uy; } } else if (m.st === "ds") { vx = m.dx * 175; vy = m.dy * 175; if (m.tm <= 0) { m.st = "rs"; m.tm = .7; } } else if (m.tm <= 0) { m.st = "ag"; m.tm = .6; } }
        else if (m.ai === "buyucu") { m.fx = ux >= 0 ? 1 : -1; if (m.st === "ag") { const sg = m.ph > 3 ? 1 : -1; if (d > 150) { vx = ux * q.sp; vy = uy * q.sp; } else if (d < 90) { vx = -ux * q.sp * 1.3; vy = -uy * q.sp * 1.3; } else { vx = -uy * q.sp * .7 * sg; vy = ux * q.sp * .7 * sg; } if (m.tm <= 0 && d < 280) { m.st = "wn"; m.tm = .6; svT(520, 880, .5, .06, "triangle"); } } else if (m.st === "wn") { if (m.tm <= 0) { const a0 = Math.atan2(dy, dx), nn = sk >= 24 ? 3 : 1; for (let i = 0; i < nn; i++) ates(m.x, m.y - 18, a0 + (i - (nn - 1) / 2) * .28, 95, q.dm, q.pc || "#b58cff"); svT(300, 700, .2, .08, "sawtooth"); m.st = "rs"; m.tm = .5; } } else if (m.tm <= 0) { m.st = "ag"; m.tm = 1.4 + Math.random() * 1.2; } }
        else if (m.ai === "iskelet") { if (m.st === "ag") { if (d > 24) { vx = ux * q.sp; vy = uy * q.sp; } if (d < 28 && m.tm <= 0) { m.st = "wn"; m.tm = .55; svN(.18, 2400, 900, .07); } } else if (m.st === "wn") { if (m.tm <= 0) { if (d < 40) yar(q.dm, m.x, m.y); svN(.12, 3000, 800, .09); m.st = "rs"; m.tm = .8; } } else if (m.tm <= 0) { m.st = "ag"; m.tm = .3; } }
        else if (m.ai === "dev") { if (m.st === "ag") { vx = ux * q.sp * (m.ra ? 1.6 : 1); vy = uy * q.sp * (m.ra ? 1.6 : 1); if (m.tm <= 0) { m.st = "sl"; m.tm = .95; svT(60, 90, .9, .1, "sawtooth"); } } else if (m.st === "sl") { if (m.tm <= 0) { sh = 9; svT(70, 28, .55, .22, "sine"); svN(.45, 400, 60, .2, "lowpass"); if (Math.hypot(Y.x - m.x, Y.y - m.y) < 52) yar(q.dm, m.x, m.y); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; PT.push({ x: m.x + Math.cos(a) * 20, y: m.y + Math.sin(a) * 10, vx: Math.cos(a) * 60, vy: Math.sin(a) * 30 - 20, l: .6, c: "#7a5232", s: 2 }); } if (m.ra) for (let i = 0; i < 10; i++) ates(m.x, m.y - 14, i / 10 * 6.283 + m.n * .3, 80, 11, "#c9763a", 3, 2.6); if (++m.n % 2 === 0) for (let i = 0; i < 2; i++) dogur("balcik", m.x + (i ? 26 : -26), m.y + 8); m.st = "rs"; m.tm = .9; } } else if (m.tm <= 0) { m.st = "ag"; m.tm = (m.ra ? 1.6 : 2.6) + Math.random() * 1.2; } }
        else if (m.ai === "cadi") { m.fx = ux >= 0 ? 1 : -1; if (m.st === "ag") { const sg = m.ph > 3 ? 1 : -1; if (d > 190) { vx = ux * q.sp; vy = uy * q.sp; } else if (d < 110) { vx = -ux * q.sp * 1.2; vy = -uy * q.sp * 1.2; } else { vx = -uy * q.sp * .8 * sg; vy = ux * q.sp * .8 * sg; } if (m.tm <= 0) { m.st = "wn"; m.tm = m.ra ? .6 : .85; svT(520, 880, .5, .07, "triangle"); } }
          else if (m.st === "wn") { if (m.tm <= 0) { const a0 = Math.atan2(dy, dx), nn = m.ra ? 9 : 7; m.n++; if (m.n % 3 === 0) { if (M.length < 14) { dogur("sulu", m.x + 26, m.y + 10); dogur("sulu", m.x - 26, m.y + 10); } svN(.3, 300, 900, .08); } else for (let i = 0; i < nn; i++) ates(m.x, m.y - 24, a0 + (i - (nn - 1) / 2) * .26, 82, q.dm - 3, "#5be37a", 4, 3.2); if (m.ra && m.n % 2 === 0) for (let i = 0; i < 12; i++) ates(m.x, m.y - 20, i / 12 * 6.283, 62, 8, "#9aff7a", 3, 3); svT(300, 700, .22, .09, "sawtooth"); m.st = "rs"; m.tm = .5; } }
          else if (m.tm <= 0) { if (m.ra && Math.random() < .5) for (let t2 = 0; t2 < 8; t2++) { const a = Math.random() * 6.283, x = Y.x + Math.cos(a) * 120, y = Y.y + Math.sin(a) * 90; if (frm(x, y, 8)) { pt(m.x, m.y - 20, "#5be37a", 10, 2); m.x = x; m.y = y; pt(x, y - 20, "#5be37a", 10, 2); break; } } m.st = "ag"; m.tm = 1.4 + Math.random(); } }
        else if (m.ai === "kral") { const sp2 = q.sp * (m.ra ? 1.4 : 1); if (m.st === "ag") { vx = ux * sp2; vy = uy * sp2; if (m.tm <= 0) { m.n++; const r = m.n % 3; if (r === 0) { m.st = "wn"; m.tm = .7; svT(90, 50, .7, .12, "sawtooth"); } else if (r === 1) { m.st = "br"; m.tm = .8; svT(140, 300, .6, .1, "square"); } else { m.st = "su"; m.tm = .6; } } }
          else if (m.st === "wn") { m.fx = ux >= 0 ? 1 : -1; if (m.tm <= 0) { m.st = "ds"; m.tm = .55; m.dx = ux; m.dy = uy; svN(.3, 600, 2400, .12); } }
          else if (m.st === "ds") { vx = m.dx * 210; vy = m.dy * 210; if (m.tm <= 0) { m.st = "rs"; m.tm = .8; } }
          else if (m.st === "br") { if (m.tm <= 0) { const nn = m.ra ? 18 : 12; for (let i = 0; i < nn; i++) ates(m.x, m.y - 20, i / nn * 6.283 + m.n * .2, 74, 10, "#e8e4d6", 3, 3); svT(220, 90, .3, .12, "square"); m.st = "rs"; m.tm = .7; } }
          else if (m.st === "su") { if (m.tm <= 0) { if (M.length < 14) { dogur("iskelet", m.x + 30, m.y + 8); dogur("iskelet", m.x - 30, m.y + 8); if (m.ra) dogur("zombi", m.x, m.y + 22); } svN(.4, 200, 800, .1); m.st = "rs"; m.tm = .9; } }
          else if (m.tm <= 0) { m.st = "ag"; m.tm = 1.2; } }
        else if (m.ai === "golem") { if (m.st === "ag") { vx = ux * q.sp * (m.ra ? 1.7 : 1); vy = uy * q.sp * (m.ra ? 1.7 : 1); if (m.tm <= 0) { m.n++; m.st = m.n % 3 === 0 ? "th" : "sl"; m.tm = m.st === "sl" ? .95 : .8; svT(60, 90, .9, .1, "sawtooth"); } }
          else if (m.st === "sl") { if (m.tm <= 0) { sh = 11; svT(70, 28, .55, .24, "sine"); svN(.5, 400, 60, .22, "lowpass"); if (Math.hypot(Y.x - m.x, Y.y - m.y) < 68) yar(q.dm, m.x, m.y); const nn = m.ra ? 16 : 10; for (let i = 0; i < nn; i++) ates(m.x, m.y - 10, i / nn * 6.283 + m.n * .4, 70, 9, "#ff7a2a", 4, 3); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; PT.push({ x: m.x + Math.cos(a) * 24, y: m.y + Math.sin(a) * 12, vx: Math.cos(a) * 80, vy: Math.sin(a) * 40 - 20, l: .6, c: "#ff6a1a", s: 2 }); } m.st = "rs"; m.tm = .9; } }
          else if (m.st === "th") { m.fx = ux >= 0 ? 1 : -1; if (m.tm <= 0) { const a0 = Math.atan2(dy, dx); for (let i = -1; i <= 1; i++) ates(m.x, m.y - 30, a0 + i * .22, 120, q.dm - 6, "#ff8a1f", 6, 3); svT(180, 60, .3, .14, "sawtooth"); m.st = "rs"; m.tm = .7; } }
          else if (m.tm <= 0) { m.st = "ag"; m.tm = (m.ra ? 1.4 : 2.2) + Math.random(); } }
        else if (m.ai === "golge") { m.fx = ux >= 0 ? 1 : -1; if (m.st === "ag") { vx = ux * q.sp * (m.ra ? 1.5 : 1); vy = uy * q.sp * (m.ra ? 1.5 : 1); if (m.tm <= 0) { m.n++; const r = m.n % 4; m.st = r === 0 ? "su" : r === 1 ? "fn" : r === 2 ? "tp" : "ds"; m.tm = r === 3 ? .6 : .7; svT(300, 80, .6, .1, "sawtooth"); if (r === 3) { m.dx = ux; m.dy = uy; } } }
          else if (m.st === "fn") { if (m.tm <= 0) { const a0 = Math.atan2(dy, dx), nn = m.ra ? 7 : 5; for (let i = 0; i < nn; i++) ates(m.x, m.y - 24, a0 + (i - (nn - 1) / 2) * .3, 100, q.dm - 6, "#8a5cff", 5, 3.2); svT(260, 700, .25, .1, "sawtooth"); m.st = "rs"; m.tm = .5; } }
          else if (m.st === "tp") { if (m.tm <= 0) { for (let t2 = 0; t2 < 10; t2++) { const a = Math.random() * 6.283, x = Y.x + Math.cos(a) * 46, y = Y.y + Math.sin(a) * 34; if (frm(x, y, 8)) { pt(m.x, m.y - 20, "#8a5cff", 14, 2); m.x = x; m.y = y; pt(x, y - 20, "#c9a6ff", 14, 2); break; } } svN(.3, 2000, 300, .1); m.st = "wn"; m.tm = .35; } }
          else if (m.st === "wn") { if (m.tm <= 0) { svN(.15, 3000, 800, .1); if (Math.hypot(Y.x - m.x, Y.y - m.y) < 52) yar(q.dm + 4, m.x, m.y); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; PT.push({ x: m.x, y: m.y - 14, vx: Math.cos(a) * 90, vy: Math.sin(a) * 60, l: .4, c: "#c9a6ff", s: 2 }); } m.st = "rs"; m.tm = .7; } }
          else if (m.st === "ds") { vx = m.dx * 200; vy = m.dy * 200; if (m.tm <= 0) { m.st = "rs"; m.tm = .7; } }
          else if (m.st === "su") { if (m.tm <= 0) { if (M.length < 14) for (let i = 0; i < 2 + (m.ra ? 1 : 0); i++) dogur("hayalet", m.x + (i - .5) * 34, m.y - 10); m.st = "rs"; m.tm = .8; } }
          else if (m.tm <= 0) { m.st = "ag"; m.tm = m.ra ? .9 : 1.4; } }
        if (d < q.r + 5 + (m.ai === "dev" ? 4 : 0)) { if (m.ai === "balcik") yar(q.dm, m.x, m.y); else if (m.ai === "dev") yar(14, m.x, m.y); else if (q.boss) yar(Math.max(8, q.dm - 6), m.x, m.y); else if (m.ai === "yarasa") { yar(q.dm, m.x, m.y); m.st = "bk"; m.tm = .8; } else if (m.ai === "kurt" && m.st === "ds") yar(q.dm, m.x, m.y); }
      }
      const kb = Math.max(0, 1 - 8 * dt); m.kx *= kb; m.ky *= kb; const tx = m.x + (vx + m.kx) * dt, ty = m.y + (vy + m.ky) * dt;
      if (q.fly) { m.x = Math.max(24, Math.min(SVW * SVT - 24, tx)); m.y = Math.max(24, Math.min(SVH * SVT - 24, ty)); } else { const rr = Math.min(q.r, 8); if (frm(tx, m.y, rr)) m.x = tx; if (frm(m.x, ty, rr)) m.y = ty; }
      if (Math.abs(vx) > 4) m.fx = vx > 0 ? 1 : -1; m.f = ((zt * (q.fly ? 14 : 6) + m.ph) | 0) & 1; }
    for (let i = PR.length - 1; i >= 0; i--) { const o = PR[i]; o.l -= dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.l <= 0 || sol(o.x, o.y)) { pt(o.x, o.y, o.c, 3, 1); PR.splice(i, 1); continue; } if (!Y.dead && Math.hypot(Y.x - o.x, Y.y - 14 - o.y) < o.r + 6) { yar(o.dm, o.x - o.vx * .05, o.y - o.vy * .05); pt(o.x, o.y, o.c, 5, 2); PR.splice(i, 1); } }
    for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i], b = M[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, mn2 = SVM[a.t].r + SVM[b.t].r; if (d < mn2) { const s = (mn2 - d) / 2 / d; if (!SVM[a.t].boss && !SVM[a.t].fly && frm(a.x - dx * s, a.y - dy * s, 6)) { a.x -= dx * s; a.y -= dy * s; } if (!SVM[b.t].boss && !SVM[b.t].fly && frm(b.x + dx * s, b.y + dy * s, 6)) { b.x += dx * s; b.y += dy * s; } } }
    for (let i = C.length - 1; i >= 0; i--) { const o = C[i]; o.l += dt; o.x += o.vx * dt; o.y += o.vy * dt; o.vx *= Math.max(0, 1 - 3 * dt); o.vy *= Math.max(0, 1 - 3 * dt); o.vz -= 260 * dt; o.z += o.vz * dt; if (o.z < 0) { o.z = 0; o.vz = o.vz < -40 ? -o.vz * .45 : 0; }
      if (o.l > .45 && !Y.dead) { const dx = Y.x - o.x, dy = Y.y - 6 - o.y, d = Math.hypot(dx, dy) || 1; if (d < 70) { const s = 150 + (70 - d) * 3; o.x += dx / d * s * dt; o.y += dy / d * s * dt; } if (d < 9) { if (o.h) { Y.hp = Math.min(Y.mh, Y.hp + Y.mh * .2); FT.push({ x: Y.x, y: Y.y - 34, t: "+CAN", l: .9, c: "#ff7a8a", s: 10 }); svT(660, 990, .15, .05, "triangle"); hpYen(); } else { k.para += o.v; kirli = 1; FT.push({ x: Y.x, y: Y.y - 34, t: "+" + o.v, l: .8, c: "#ffd257", s: 10 }); coinS(); hudYen(); } C.splice(i, 1); } } else if (o.l > 25) C.splice(i, 1); }
    for (let i = PT.length - 1; i >= 0; i--) { const q = PT[i]; q.l -= dt; if (q.l <= 0) { PT.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt; }
    for (let i = FT.length - 1; i >= 0; i--) { const f = FT[i]; f.l -= dt; f.y -= 22 * dt; if (f.l <= 0) FT.splice(i, 1); }
    if (kirli && n - sonK > 2500) { kaydet(); sonK = n; kirli = 0; }
    if (fl > 0) fl -= rd; sh = Math.max(0, sh - 22 * rd);
    // --- çizim ---
    const tx = Math.max(0, Math.min(SVW * SVT - W, Y.x - W / 2)), ty = Math.max(0, Math.min(SVH * SVT - H, Y.y - H / 2 - 6)); camx += (tx - camx) * Math.min(1, 9 * rd); camy += (ty - camy) * Math.min(1, 9 * rd);
    const sx = sh ? Math.round((Math.random() - .5) * sh) : 0, sy = sh ? Math.round((Math.random() - .5) * sh) : 0, ox = -(camx | 0) + sx, oy = -(camy | 0) + sy;
    c.fillStyle = "#070a14"; c.fillRect(0, 0, W, H); c.drawImage(D.bg, ox, oy);
    { const cx = 22 * SVT + ox, cy = 15 * SVT + oy; c.save(); c.globalAlpha = .18 + Math.sin(zt * 2) * .07; c.strokeStyle = "#9a7bff"; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, 58, 40, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(cx, cy, 36, 25, 0, 0, 7); c.stroke(); c.restore(); }
    for (const o of C) { const X = Math.round(o.x + ox), Yy = Math.round(o.y + oy); c.fillStyle = "rgba(0,0,0,.3)"; c.fillRect(X - 2, Yy, 5, 1); }
    const Lz = []; for (const t of D.TR) { const X = t.x + ox, Yy = t.y + oy; if (X < -30 || X > W + 30 || Yy < -4 || Yy > H + 64) continue; Lz.push([t.y, () => { const beh = Y.y < t.y && Math.abs(Y.x - t.x) < 18 && Y.y > t.y - 40; if (beh) c.globalAlpha = .5; c.drawImage(D.trs[t.v], Math.round(X - 20), Math.round(Yy - 57)); c.globalAlpha = 1; }]); }
    for (const m of M) Lz.push([m.y, () => monCiz(m, ox, oy, n)]);
    for (const o of C) Lz.push([o.y, () => { const X = Math.round(o.x + ox), Yy = Math.round(o.y - o.z + oy); if (o.h) { R(c, "#5a0a14", X - 3, Yy - 6, 7, 6); R(c, "#ff4d5e", X - 2, Yy - 6, 2, 3); R(c, "#ff4d5e", X + 1, Yy - 6, 2, 3); R(c, "#ff4d5e", X - 2, Yy - 4, 5, 3); R(c, "#ff4d5e", X - 1, Yy - 2, 3, 2); R(c, "#ffb3bb", X - 2, Yy - 5, 1, 1); } else { R(c, "#7a4a10", X - 2, Yy - 5, 5, 5); R(c, "#ffd257", X - 2, Yy - 5, 4, 4); R(c, "#fff3b0", X - 1, Yy - 4, 1, 2); } }]);
    Lz.push([Y.y, () => { c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.ellipse(Y.x + ox, Y.y + oy, 8, 3, 0, 0, 7); c.fill(); const fr = Y.mv ? [0, 1, 0, 3][(Y.fr | 0) % 4] : 0; if (Y.dead) c.globalAlpha = .4; else if (Y.inv > 0 && ((Y.inv * 14) | 0) % 2 === 0) c.globalAlpha = .45; if (Y.yon === 3) kilicCiz(ox, oy); c.drawImage(kare(ben(), Y.yon, fr), (Y.x - 12 + ox) | 0, (Y.y - 31 + oy) | 0); if (Y.yon !== 3) kilicCiz(ox, oy); c.globalAlpha = 1; }]);
    Lz.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
    for (const q of PT) { c.globalAlpha = Math.min(1, q.l * 3); c.fillStyle = q.c; c.fillRect((q.x + ox) | 0, (q.y + oy) | 0, q.s, q.s); } c.globalAlpha = 1;
    // karanlık ve ışık
    lsC.globalCompositeOperation = "source-over"; lsC.clearRect(0, 0, W, H); lsC.fillStyle = AL.dk; lsC.fillRect(0, 0, W, H); lsC.globalCompositeOperation = "destination-out"; lsC.drawImage(lg, (Y.x + ox - 130) | 0, (Y.y - 14 + oy - 130) | 0); if (tier >= 2 && Y.sw > 0) lsC.drawImage(lg, (Y.x + Math.cos(Y.ang) * 20 + ox - 130) | 0, (Y.y - 14 + Math.sin(Y.ang) * 20 + oy - 130) | 0); c.drawImage(ls, 0, 0);
    for (const o of PR) { const X = Math.round(o.x + ox), Yy = Math.round(o.y + oy); c.globalAlpha = .3; c.fillStyle = o.c; c.beginPath(); c.arc(X, Yy, o.r + 3, 0, 7); c.fill(); c.globalAlpha = 1; c.fillStyle = o.c; c.beginPath(); c.arc(X, Yy, o.r, 0, 7); c.fill(); c.fillStyle = "#fff"; c.fillRect(X - 1, Yy - 1, 2, 2); }
    c.fillStyle = AL.fg; for (let i = 0; i < 5; i++) { const fx = ((zt * 6 + i * 130) % (W + 240)) - 120, fy = 30 + i * 46 + Math.sin(zt * .4 + i) * 10; c.beginPath(); c.ellipse(fx, fy, 110, 22, 0, 0, 7); c.fill(); }
    for (const m of M) { if (m.sp > 0) continue; const d = Math.hypot(m.x - Y.x, m.y - Y.y); if (d > 100) { const X = Math.round(m.x + ox), Yy = Math.round(m.y + oy - SVM[m.t].h * .6); if (X > -4 && X < W + 4 && Yy > -4 && Yy < H + 4) { c.fillStyle = SVM[m.t].boss ? "#ffe14a" : m.ai === "yarasa" || m.ai === "iskelet" ? "#ff4d4d" : "#ffd257"; c.fillRect(X - 3, Yy, 2, 1); c.fillRect(X + 1, Yy, 2, 1); } } }
    for (const f of FF) { f.x += Math.sin(zt * .7 + f.ph) * 6 * rd; f.y += Math.cos(zt * .5 + f.ph * 2) * 5 * rd; const X = Math.round(f.x + ox), Yy = Math.round(f.y + oy); if (X < 0 || X > W || Yy < 0 || Yy > H) continue; c.fillStyle = "rgba(" + AL.ff + "," + (.35 + Math.sin(zt * 3 + f.ph) * .3) + ")"; c.fillRect(X, Yy, 2, 2); }
    if (fl > 0) { c.fillStyle = "rgba(200,20,20," + Math.min(.4, fl) + ")"; c.fillRect(0, 0, W, H); }
    c.textAlign = "center"; c.lineWidth = 3; c.strokeStyle = "#000"; for (const f of FT) { c.globalAlpha = Math.min(1, f.l * 2.5); c.font = "700 " + f.s + 'px "Pixelify Sans",monospace'; c.strokeText(f.t, (f.x + ox) | 0, (f.y + oy) | 0); c.fillStyle = f.c; c.fillText(f.t, (f.x + ox) | 0, (f.y + oy) | 0); } c.globalAlpha = 1;
    if (bossLive) { bsE.hidden = false; bsE.firstChild.textContent = SVM[bossLive.t].ad.toUpperCase() + (bossLive.ra ? " · ÖFKELİ" : ""); bsE.querySelector("u").style.width = Math.max(0, bossLive.hp / bossLive.mh * 100) + "%"; }
  };
  raf2 = requestAnimationFrame(dongu);
};
// Kayıtlı konum bir engelin (ağaç vb.) içindeyse en yakın boş yere taşı
const msSerbest = () => { try { if (bos(p.x, p.y)) return; for (let r = 4; r < 480; r += 4) for (let a = 0; a < 24; a++) { const x = p.x + Math.cos(a * .2618) * r, y = p.y + Math.sin(a * .2618) * r; if (bos(x, y)) { p.x = x; p.y = y; return; } } } catch (_) {} };
const msBf = { "Büfeci Cemil": [["limonata", 6, 12], ["ayran", 5, 14], ["portakal", 9, 22], ["soguk", 4, 8]], "Gözlemeci Zeynep": [["cay", 2, 5], ["misir", 8, 22], ["gozleme", 14, 40]] };
const msBfN = { limonata: "Limonata", ayran: "Ayran", portakal: "Taze Portakal Suyu", soguk: "Soğuk Çay", cay: "Çay", misir: "Közlenmiş Mısır", gozleme: "Gözleme" };
const msMenu = v => { geciste = true; const e = ekran(`<div class="ms-pn"><div class="ms-bas"><div><h2></h2><small>Menü · hemen tüketilir</small></div><div class="ms-pr"><canvas class="mh-ci" width="14" height="14"></canvas><b></b></div></div><div class="ms-ul"></div><div class="ms-ac"></div><div class="ms-bt"><button class="mh-bt a" id="mk">Kapat</button></div></div>`); e.style.background = "#0f211acc"; e.querySelector("h2").textContent = v.n; e.querySelector("canvas").getContext("2d").drawImage(msI("coin"), 0, 0);
  const pb = e.querySelector(".ms-pr b"), ad = e.querySelector(".ms-ac"), yen = () => { pb.textContent = k.para; ad.textContent = "Tokluk: %" + Math.round(k.tok) + ". Aldığın çantaya girmez, hemen tüketilir."; };
  for (const [id, fy, tk] of msBf[v.n]) { const b = document.createElement("button"); b.className = "ms-ur"; b.innerHTML = '<canvas width="14" height="14"></canvas><span></span><em></em><b></b>'; b.querySelector("canvas").getContext("2d").drawImage(msI(id), 0, 0); b.querySelector("span").textContent = msBfN[id]; b.querySelector("em").textContent = "+" + tk + " tokluk"; b.querySelector("b").textContent = fy + " altın";
    b.onclick = () => { if (k.tok >= 97) return bil("Karnın tok, şimdi bir şey sığmaz."); if (k.para < fy) return bil("Yetmiyor: " + fy + " altın lazım."); k.para -= fy; k.tok = Math.min(100, k.tok + tk); kaydet(); msHud(); msTok(); yen(); bil(msBfN[id] + (["cay", "limonata", "ayran", "portakal", "soguk"].includes(id) ? " içtin" : " yedin") + ": +" + tk + " tokluk"); [620, 520, 440].forEach((f, i) => nota(f, .09, .04, "sine", .01, false, ac && ac.currentTime + i * .08)); }; e.querySelector(".ms-ul").append(b); }
  yen(); e.querySelector("#mk").onclick = () => { e.remove(); geciste = false; }; };
const msPz = i => { const v = pazarci[i], al = msA[v.n]; if (msBf[v.n]) return diyalog(v.n, [v.s[0], "Ne alırsın? Aldığın hemen tüketilir, karnını doyurur."], () => msMenu(v)); if (!al || !al.some(id => k.env[id])) return diyalog(v.n, v.s); diyalog(v.n, [v.s[0], "Elindeki ürünlere bakayım… Satmak ister misin?"], () => msSat(v, al)); };
const msSat = (v, al) => { const l = al.filter(id => k.env[id]); if (!l.length) return; let tp = 0; l.forEach(id => tp += k.env[id] * msE[id][1]); geciste = true;
  const e = ekran(`<div class="ms-pn"><div class="ms-bas"><div><h2></h2><small>Satış</small></div><div class="ms-pr"><canvas class="mh-ci" width="14" height="14"></canvas><b>+${tp}</b></div></div><div class="ms-izg"></div><div class="ms-ac">Hepsini satıp ${tp} altın kazanacaksın.</div><div class="ms-bt"><button class="mh-bt a" id="sy">Sat</button><button class="mh-bt" id="sn">Vazgeç</button></div></div>`); e.style.background = "#0f211acc"; e.querySelector("h2").textContent = v.n; e.querySelector("canvas").getContext("2d").drawImage(msI("coin"), 0, 0); l.forEach(id => e.querySelector(".ms-izg").append(msIk(id, k.env[id])));
  e.querySelector("#sn").onclick = () => { e.remove(); geciste = false; };
  e.querySelector("#sy").onclick = () => { l.forEach(id => delete k.env[id]); k.para += tp; kaydet(); msHud(); e.remove(); geciste = false; bil("+" + tp + " altın"); [784, 988, 1175, 1568].forEach((f, i) => nota(f, .12, .04, "square", .004, false, ac && ac.currentTime + i * .06)); }; };
let msAcik = null;
const msCantaTusSifirla = () => {
  tus.u = tus.d = tus.l = tus.r = 0;
  joy.x = joy.y = 0;
  p.sp = 0;
};
const msKapa = () => {
  if (!msAcik) { msCantaTusSifirla(); return; }
  const eski = msAcik;
  msAcik = null;
  try { eski.remove(); } catch (_) {}
  msCantaTusSifirla();
  dur = false;
  ui();
};
const msAc = () => {
  if (msAcik) return msKapa();
  if (!basladi || dur || geciste || dlg) return;
  msCantaTusSifirla();
  dur = true;
  ui();
  sesHazir();
  const j = msJb();
  const e = msAcik = ekran(`<div class="ms-pn"><div class="ms-bas"><div><h2>Çanta</h2><small></small></div><div class="ms-pr"><canvas class="mh-ci" width="14" height="14"></canvas><b>${k.para}</b></div></div><div class="ms-izg"></div><div class="ms-ac"></div><div class="ms-bt"><button class="mh-bt" id="ye" type="button" hidden>Ye</button><button class="mh-bt" id="mj" type="button">Mesleği değiştir</button><button class="mh-bt a" id="kp" type="button">Kapat</button></div></div>`);
  e.classList.add("ms-canta-ekran");
  e.style.background = "#0f211acc";
  e.style.zIndex = "40";
  e.style.pointerEvents = "auto";

  // Kapatma olayı envanter çizilmeden önce bağlanır: eşya verisi bozuk olsa bile pencere kapanır.
  const kp = e.querySelector("#kp");
  if (kp) kp.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); msKapa(); });
  e.addEventListener("click", ev => { if (ev.target === e) msKapa(); });
  // Diğer işlem düğmeleri de envanter içeriği çizilmeden önce bağlanır.
  e.querySelector("#ye").addEventListener("click", () => {
    const id = e.querySelector("#ye").dataset.id;
    if (!id || !k.env[id] || !msYem[id] || !msE[id]) return;
    if (k.tok >= 98) return bil("Karnın tok!");
    k.tok = Math.min(100, k.tok + msYem[id]);
    if (!--k.env[id]) delete k.env[id];
    kaydet(); msTok(); bil(msE[id][0] + " yedin (+" + msYem[id] + ")");
    msKapa(); msAc();
  });
  e.querySelector("#mj").addEventListener("click", async ev => {
    ev.preventDefault();
    msKapa(); dur = true; ui();
    try { await msSec(); }
    catch (err) { console.error("MH meslek seçme hatası", err); }
    dur = false; ui();
    bil("Mesleğin: " + (msJb() ? msJb().ad : "-"));
  });

  e.querySelector("small").textContent = (j ? j.ad : "Mesleksiz") + (k.kilic ? " · Canavar Avcısı" : "");
  e.querySelector("canvas").getContext("2d").drawImage(msI("coin"), 0, 0);
  const iz = e.querySelector(".ms-izg"), ad = e.querySelector(".ms-ac");
  const ids = Object.keys(k.env || {}).filter(id => Number.isFinite(Number(k.env[id])) && Number(k.env[id]) > 0).slice(0, 12);
  const sl = [];
  ad.textContent = j ? j.ac + " Çalışma yerleri: " + j.yr + "." : "";
  for (let i = 0; i < 12; i++) {
    const id = ids[i];
    let d;
    if (id) {
      try { d = msIk(id, k.env[id], !(msE[id] && msE[id][1])); }
      catch (err) {
        console.warn("MH çanta eşya ikonu çizilemedi:", id, err);
        d = Object.assign(document.createElement("div"), { className: "ms-sl" });
        const sp = document.createElement("span"); sp.textContent = "?"; sp.title = "Tanınmayan eşya"; d.append(sp);
      }
      d.setAttribute("role", "button");
      d.tabIndex = 0;
      const sec = () => {
        sl.forEach(x => x.classList.remove("s")); d.classList.add("s");
        const meta = msE[id];
        const yb = e.querySelector("#ye");
        if (!meta) {
          ad.textContent = "Bu eşya eski bir kayıt sürümünden kalmış ve bu sürümde tanınmıyor (" + id + "). Eşya kaydın silinmedi.";
          yb.hidden = true; delete yb.dataset.id;
          return;
        }
        ad.textContent = meta[0] + " ×" + k.env[id] + (meta[1] ? " — tanesi " + meta[1] + " altın" : " — mesleğinin aleti");
        nota(560, .05, .03, "square", .004, false);
        yb.dataset.id = id; yb.hidden = !msYem[id];
        if (msYem[id]) yb.textContent = "Ye (+" + msYem[id] + ")";
      };
      d.addEventListener("click", sec);
      d.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); sec(); } });
    } else d = Object.assign(document.createElement("div"), { className: "ms-sl" });
    iz.append(d); sl.push(d);
  }
};
const msUc = id => { if (!k.job || id === k.job) return 0; if (!(k.tried && k.tried[id])) return 0; return (k.hak | 0) < 2 ? 0 : 400; };
const msSec = () => new Promise(bit => { let sc = msJ.some(x => x.id === k.job) ? k.job : msJ[0].id; const e = ekran(`<h1>MESLEK SEÇ</h1><div class="ms-jg"></div><div class="ms-ji"></div><button class="mh-bt a" id="jok">Bu mesleği seç</button>${k.job ? '<button class="mh-bt" id="jvz">Vazgeç</button>' : ""}`); e.classList.add("px1"); const g = e.querySelector(".ms-jg"), ji = e.querySelector(".ms-ji"), bs = [];
  const yen = () => { bs.forEach(([b, j]) => b.classList.toggle("s", j.id === sc)); const j = msJ.find(x => x.id === sc); ji.textContent = j.ac + " Başlangıç eşyan: " + msE[j.alet][0] + ". Çalışma yerleri: " + j.yr + "."; { const u = msUc(sc), jb = e.querySelector("#jok"); if (jb) jb.textContent = u ? "Seç (" + u + " altın)" : "Bu mesleği seç"; if (k.job) ji.textContent += " Ücretsiz değişim hakkı: " + Math.max(0, 2 - (k.hak | 0)) + "."; } };
  for (const j of msJ) { const b = document.createElement("button"); b.className = "ms-jk"; b.innerHTML = '<canvas width="14" height="14"></canvas><span></span>'; b.querySelector("canvas").getContext("2d").drawImage(msI(j.alet), 0, 0); b.querySelector("span").textContent = j.ad; b.style.setProperty("--r", j.r); b.onclick = () => { sc = j.id; yen(); nota(520, .06, .03, "square", .004, false); }; g.append(b); bs.push([b, j]); }
  yen(); const jvz = e.querySelector("#jvz"); if (jvz) jvz.onclick = () => { e.remove(); bit(); }; e.querySelector("#jok").onclick = () => { const uc = msUc(sc); if (uc > k.para) return bil("Altının yetmiyor: " + uc); if (uc) { k.para -= uc; msHud(); } else if (k.job && sc !== k.job && k.tried && k.tried[sc]) k.hak = (k.hak | 0) + 1; k.tried = k.tried || {}; if (k.job) k.tried[k.job] = 1; k.tried[sc] = 1; try { msVer(sc); } catch (er) { console.error("MH meslek hatası", er); k.job = sc; k.env = k.env || {}; } e.remove(); bit(); }; });
const msKd = e => {
  if (!basladi || voleybolAktif) return;
  const toggle = e.key === "i" || e.key === "I" || e.key === "Tab" || e.key === "Escape";
  const hedef = e.target, yaziyor = !!(hedef && (hedef.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(hedef.tagName || "")));
  if (!msAcik && yaziyor) return;
  // Çanta açıkken ok tuşları ve Escape genel oyun/menü dinleyicilerine ulaşmasın.
  if (msAcik) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (!e.repeat && toggle) msKapa();
    return;
  }
  if (e.repeat) return;
  if (e.key === "i" || e.key === "I" || e.key === "Tab") {
    e.preventDefault(); e.stopImmediatePropagation(); msAc();
  }
};
addEventListener("keydown", msKd, true);
// ---------- Çok oyunculu: Firebase Realtime Database (oyuncular, çarpışma, bulut kayıt) ----------
const msUz = new Map(), msRk = v => typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v);
const msOK = str => { const r = {}; try { const o = JSON.parse(str); for (const a of ["sac", "gom", "ten", "pant"]) if (msRk(o[a])) r[a] = o[a]; for (const a of ["stil", "kiy", "sap", "cins", "sak"]) if (Number.isInteger(o[a]) && o[a] >= 0 && o[a] < 40) r[a] = o[a]; } catch (_) {} return { sac: "#5a3a22", stil: 1, gom: "#6c3df4", kiy: 0, sap: 0, ten: "#f1c9a0", pant: "#44558f", ...r }; };
const msAl = sn => { const u = sn.key, v = sn.val(); if (u === kimlik || !v || typeof v.x !== "number" || typeof v.y !== "number") return; let r = msUz.get(u); if (!r) { r = { u, x: v.x, y: v.y, yon: 0, f: 0, ft: 0, o: msOK("{}"), ad: "", lt: 0 }; msUz.set(u, r); } r.tx = v.x; r.ty = v.y; r.yon = (v.d | 0) & 3; r.s = v.s | 0; r.fi = v.f | 0; r.ar = (v.r | 0) === 1 || (v.r | 0) === 2 ? v.r | 0 : 0; r.ad = String(v.a || "").slice(0, 24); if (typeof v.o === "string" && v.o !== r.os) { r.os = v.o; r.o = msOK(v.o); } r.lt = performance.now(); };
const msUzak = dt => { const n = performance.now(); for (const [id, r] of msUz) { if (n - r.lt > 600000) { msUz.delete(id); continue; } const dx = r.tx - r.x, dy = r.ty - r.y, d = Math.hypot(dx, dy); if (d > 120 || r.s) { r.x = r.tx; r.y = r.ty; } else if (d > .3) { const st = Math.min(d, Math.max(66, d * 7) * dt); r.x += dx / d * st; r.y += dy / d * st; } if (d > 1.5) r.mt = n; if (n - (r.mt || 0) < 180) { r.ft += dt * 7.5; r.f = [0, 1, 0, 3][(r.ft | 0) % 4]; } else { r.f = 0; r.ft = 0; } } if (uzak.length !== msUz.size || !uzak.every(u => msUz.get(u.u) === u)) { uzak.length = 0; for (const r of msUz.values()) uzak.push(r); } };
const uCarp = (x, y) => { for (const u of uzak) { if (u.ar) continue; const dn = Math.hypot(x - u.x, (y - u.y) * 1.3), dc = Math.hypot(p.x - u.x, (p.y - u.y) * 1.3); if (dn < 11 && dn < dc) return true; } return false; };
const MSF = {}; ("A:.#.|#.#|###|#.#|#.#;B:##.|#.#|##.|#.#|##.;C:.##|#..|#..|#..|.##;D:##.|#.#|#.#|#.#|##.;E:###|#..|##.|#..|###;F:###|#..|##.|#..|#..;G:.##|#..|#.#|#.#|.##;H:#.#|#.#|###|#.#|#.#;I:###|.#.|.#.|.#.|###;J:..#|..#|..#|#.#|.#.;K:#.#|#.#|##.|#.#|#.#;L:#..|#..|#..|#..|###;M:#...#|##.##|#.#.#|#...#|#...#;N:#..#|##.#|#.##|#..#|#..#;O:.#.|#.#|#.#|#.#|.#.;P:##.|#.#|##.|#..|#..;Q:.#.|#.#|#.#|##.|.##;R:##.|#.#|##.|#.#|#.#;S:.##|#..|.#.|..#|##.;T:###|.#.|.#.|.#.|.#.;U:#.#|#.#|#.#|#.#|###;V:#.#|#.#|#.#|#.#|.#.;W:#...#|#...#|#.#.#|##.##|#...#;X:#.#|#.#|.#.|#.#|#.#;Y:#.#|#.#|.#.|.#.|.#.;Z:###|..#|.#.|#..|###;0:###|#.#|#.#|#.#|###;1:.#.|##.|.#.|.#.|###;2:##.|..#|.#.|#..|###;3:##.|..#|.#.|..#|##.;4:#.#|#.#|###|..#|..#;5:###|#..|##.|..#|##.;6:.##|#..|###|#.#|###;7:###|..#|.#.|.#.|.#.;8:###|#.#|###|#.#|###;9:###|#.#|###|..#|##.;.:.|.|.|.|#;-:...|...|###|...|...;_:...|...|...|...|###;?:##.|..#|.#.|...|.#.").split(";").forEach(s => { MSF[s[0]] = s.slice(2).split("|"); });
const MSD = { "Ç": ["C", "b"], "Ş": ["S", "b"], "Ğ": ["G", "g"], "İ": ["I", "d"], "Ö": ["O", "u"], "Ü": ["U", "u"] };
const msGl = ch => { const d = MSD[ch], b = d ? d[0] : ch; return { g: MSF[b] || MSF["?"], m: d ? d[1] : "" }; };
const msTw = (s, sc = 1) => { let w = 0; for (const ch of s) w += (ch === " " ? 2 : msGl(ch).g[0].length) + 1; return Math.max(0, w - 1) * sc; };
const msTx = (g, s, x, y, col, sc = 1) => { for (const ch of s) { if (ch === " ") { x += 3 * sc; continue; } const { g: rows, m } = msGl(ch), w = rows[0].length; rows.forEach((r, j) => { for (let i = 0; i < w; i++) if (r[i] === "#") R(g, col, x + i * sc, y + (1 + j) * sc, sc, sc); }); if (m === "b") R(g, col, x + (w >> 1) * sc, y + 6 * sc, sc, sc); else if (m === "u") { R(g, col, x, y, sc, sc); R(g, col, x + (w - 1) * sc, y, sc, sc); } else if (m === "d") R(g, col, x + (w >> 1) * sc, y, sc, sc); else if (m === "g") R(g, col, x, y, w * sc, sc); x += (w + 1) * sc; } return x; };
const msNm = new Map(), msNmCv = ad => { const s = String(ad || "?").toLocaleUpperCase("tr-TR").slice(0, 12); let cv = msNm.get(s); if (cv) return cv; const w = msTw(s) + 6, h = 11;
  cv = mk(w, h + 2, g => { R(g, "#10231b", 1, 0, w - 2, h); R(g, "#10231b", 0, 1, w, h - 2); R(g, "#2d5a45", 1, 1, w - 2, 1); R(g, "#10231b", (w >> 1) - 1, h, 3, 1); R(g, "#10231b", w >> 1, h + 1, 1, 1); msTx(g, s, 3, 2, "#000000"); msTx(g, s, 3, 1, "#fff8e1"); });
  if (msNm.size > 80) msNm.clear(); msNm.set(s, cv); return cv; };
const msEt = (ad, X, Y) => { const cv = msNmCv(ad); c.drawImage(cv, Math.round(X - cv.width / 2), Math.round(Y - cv.height + 4)); };
const msUzCiz = (u, t, ox, oy, Q) => { const X = Q(u.x) + ox, Y = Q(u.y) + oy; msBub(u.bub, X, Y - 40); if (u.ar === 2) return; if (u.ar === 1) return arUzCiz(u, t, ox, oy, Q);
  if (u.s === 1) { const XX = Math.round(u.x + ox), YY = Math.round(u.y + 1 + oy), w = (t + u.x * .013 + (u.y % 7)) % 8, pose = w < 1.3 ? 1 : (w > 4 && w < 5.3 ? 2 : 0); R(c, "rgba(0,0,0,.2)", XX - 9, YY, 18, 3); c.drawImage(oturKare(u.o, pose), XX - 12, YY - 25); msEt(u.ad, XX, YY - 29); return; }
  if (u.s >= 2) { const ham = u.s === 3, XX = Math.round(u.x + ox), YY = Math.round(u.y + 2 + oy), sw = Math.round(Math.sin(t * (ham ? 1.4 : .9)) * (ham ? 1.5 : .6)), cy = (ham ? YY - 13 : YY - 12) + sw, zz = ((t * 5) | 0) % 20;
    c.drawImage(yatKare(u.o), XX - 16, cy - 13); msEt(u.ad, XX, cy - 17); c.globalAlpha = 1 - zz / 20; msTx(c, "Z", Math.round(XX - 15 - zz * .3), Math.round(cy - 24 - zz * .8), "#f4f0e4"); c.globalAlpha = 1; return; }
  c.drawImage(kare(u.o, u.yon, u.f), X - 12, Y - 28); msEt(u.ad, X, Y - 31);
  if (u.fi) { const D = [[0, 26], [-28, 4], [28, 4], [0, -26]][(u.fi - 1) & 3], hx = u.x + (D[0] > 0 ? 9 : D[0] < 0 ? -9 : 0), hy = u.y - 14, bx = u.x + D[0], by = u.y + D[1] + Math.sin(t * 3);
    for (let i = 0; i <= 14; i++) { const q = i / 14; R(c, "#f4f0e4", Math.round(hx + (bx - hx) * q + ox), Math.round(hy + (by - hy) * q + Math.sin(q * 3.14) * -5 + oy), 1, 1); } R(c, "#f4f0e4", Math.round(bx + ox) - 1, Math.round(by + oy) - 3, 3, 2); R(c, "#d9534f", Math.round(bx + ox) - 1, Math.round(by + oy) - 1, 3, 2); } };
// ---------- Mini harita ----------
{ const st = document.createElement("style"); st.textContent = ".mh-mm{position:absolute;right:calc(8px + env(safe-area-inset-right,0px));top:calc(54px + env(safe-area-inset-top,0px));z-index:4;display:none;image-rendering:pixelated;pointer-events:auto;opacity:.93;touch-action:manipulation;cursor:pointer}.oy .mh-mm{display:block}.mh-mm[hidden],.ms-icv .mh-mm{display:none!important}.ms-hp{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px;padding:calc(8px + env(safe-area-inset-top,0px)) calc(10px + env(safe-area-inset-right,0px)) calc(8px + env(safe-area-inset-bottom,0px)) calc(10px + env(safe-area-inset-left,0px))}.ms-hb{display:flex;gap:6px;align-items:center}.ms-hb .mh-bt,.ms-hf .mh-bt{width:auto;flex:none;min-height:38px;padding:0 14px;font-size:14px}.ms-hb .mh-bt.s{background:#ffd257;color:#1d3a2f}.ms-hs{margin-left:auto;color:#ffd257;font-weight:700;font-size:13px}.ms-hw{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.ms-hw canvas{image-rendering:pixelated}.ms-hf{display:flex;gap:6px;justify-content:center}"; document.head.append(st); }
const msMmC = document.createElement("canvas"); msMmC.className = "mh-mm"; kok.append(msMmC); const msMmG = msMmC.getContext("2d"), msMmT = [null, null], msMmS = ["", ""], msHC = {};
let msMmB = (innerWidth >= 1100 && matchMedia("(pointer: fine)").matches) ? 1 : 0, msMmGiz = 0; try { msMmGiz = localStorage.getItem("mh_mmg") === "1" ? 1 : 0; } catch (_) {}
msMmC.onpointerdown = e => { e.preventDefault(); msHarAc(); };
addEventListener("keydown", e => { if (e.repeat || !basladi) return; if (e.key === "m" || e.key === "M") msHarAc(); else if (e.key === "Escape" && msHarEl) msHarAc(); });
const msMmYap = a => { const off = a ? 80 : 0, rows = a ? 112 : 76; return mk(128, rows, g => {
  const su = (x, y) => y >= 0 && y < MH && x >= 0 && x < MW && (zemin[y][x] === 9 || zemin[y][x] === 2);
  for (let y = 0; y < rows; y++) for (let x = 0; x < MW; x++) { const Y = y + off, t = zemin[Y][x], h = hash(x, Y, 7); let col;
    if (t === 9 || t === 2) col = (!su(x - 1, Y) || !su(x + 1, Y) || !su(x, Y - 1) || !su(x, Y + 1)) ? "#79c3e3" : h < .5 ? "#2f7fb0" : "#3589ba";
    else if (t === 1) col = h < .5 ? "#d9bb80" : "#cfae72"; else if (t === 3) col = "#bdb7ad"; else if (t === 4) col = "#a9926a"; else if (t === 5) col = "#a9743f"; else if (t === 10) col = "#e6cf98";
    else if (t === 6) col = h > .82 ? "#e8a0c0" : h > .65 ? "#ffd86b" : "#78b86a"; else col = h < .34 ? "#6aa95c" : h < .67 ? "#62a055" : "#70b064";
    R(g, col, x, y, 1, 1); }
  for (const n of nesne) { const x = (n.x / T) | 0, y = ((n.y / T) | 0) - off, t = n.t; if (y < 0 || y >= rows) continue;
    if (t === "ag" || t === "cam" || t === "cinar" || t === "palm" || t === "calı") R(g, t === "palm" ? "#3f9a5a" : "#2f7a3d", x, y, 1, 1); else if (t === "kaya" || t === "dag") R(g, "#8f8f98", x, y, 1, 1);
    else if (t === "cesme" || t === "bcesme") R(g, "#a8e0f4", x, y, 1, 1); else if (t === "fener") R(g, "#ffd257", x, y, 1, 1); else if (t === "tekne" || t === "yelken") R(g, "#f4f0e4", x, y, 1, 1); }
  for (const e of evler) { const y = e.y - off; if (y < 1 || y > rows - 4) continue; R(g, "#10231b", e.x - 1, y - 1, 7, 6); R(g, e.cati || "#b4453e", e.x, y, 5, 2); R(g, e.duvar || "#e9d9b0", e.x, y + 2, 5, 2); }
  if (a) { const y = 45; R(g, "#10231b", 45, y - 1, 10, 8); R(g, "#c9453f", 46, y, 8, 3); R(g, "#f4f0e4", 46, y + 3, 8, 1); R(g, "#d2a46a", 46, y + 4, 8, 2); } }); };
const msHead = o => { const key = (o.sac || "") + (o.ten || "") + (o.sap | 0); return msHC[key] || (msHC[key] = mk(7, 7, g => { const sh = [".HHH.", "HHHHH", "HSSSH", "SESES", ".SSS."], pk = { H: o.sac || "#5a3a22", S: o.ten || "#f1c9a0", E: "#2a1d14" };
  for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2], [0, 0], [2, 0], [0, 2], [2, 2]]) sh.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] !== ".") R(g, "#10231b", i + dx, j + dy, 1, 1); });
  sh.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] !== ".") R(g, pk[r[i]], i + 1, j + 1, 1, 1); }); })); };
const msMmCiz = () => { if (!kok.isConnected) return clearInterval(msMmIv); msMmC.hidden = !!msMmGiz; if (msMmGiz || !kok.classList.contains("oy")) return; const z = msMmB ? 2 : 1, a = p.y / T < 78 ? 0 : 1, off = a ? 80 : 0, rows = a ? 112 : 76, mw = 128 * z, mh = rows * z, cw = mw + 6, chh = mh + 18, mx = 3, my = 14, g = msMmG;
  if (msMmC.width !== cw || msMmC.height !== chh) { msMmC.width = cw; msMmC.height = chh; } const sig = evler.length + "," + nesne.length; if (!msMmT[a] || msMmS[a] !== sig) { msMmT[a] = msMmYap(a); msMmS[a] = sig; }
  g.imageSmoothingEnabled = false; g.clearRect(0, 0, cw, chh); R(g, "#10231b", 1, 0, cw - 2, chh); R(g, "#10231b", 0, 1, cw, chh - 2); R(g, "#f4f0e4", 1, 1, cw - 2, 1); R(g, "#f4f0e4", 1, 1, 1, chh - 2); R(g, "#f4f0e4", cw - 2, 1, 1, chh - 2); R(g, "#f4f0e4", 1, chh - 2, cw - 2, 1); R(g, "#1d3a2f", 2, 2, cw - 4, chh - 4);
  msTx(g, a ? "YENİ DİYAR" : "MAHALLE", 5, 4, "#ffd257"); const cs = (1 + uzak.length) + " KİŞİ"; msTx(g, cs, cw - 5 - msTw(cs), 4, "#cfe0d4");
  R(g, "#10231b", mx - 1, my - 1, mw + 2, mh + 2); g.drawImage(msMmT[a], 0, 0, 128, rows, mx, my, mw, mh);
  try { const kx = Math.max(0, Math.min(MW * T - W, p.x - W / 2)), ky = Math.max(0, Math.min(MH * T - H, p.y - 14 - H / 2)), vx = mx + kx / T * z, vy = my + (ky / T - off) * z, vw = W / T * z, vh = H / T * z; g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.fillStyle = "rgba(255,255,255,.9)"; g.fillRect(vx | 0, vy | 0, vw, 1); g.fillRect(vx | 0, (vy + vh - 1) | 0, vw, 1); g.fillRect(vx | 0, vy | 0, 1, vh); g.fillRect((vx + vw - 1) | 0, vy | 0, 1, vh); g.restore(); } catch (_) {}
  const baş = (u, ben2) => { const hx = Math.round(mx + u.x / T * z - 3), hy = Math.round(my + (u.y / T - off) * z - 6); g.drawImage(msHead(ben2 ? ben() : u.o), hx, hy); return [hx, hy]; };
  for (const u of uzak) if ((u.y / T < 78 ? 0 : 1) === a) baş(u, 0);
  const [sx, sy] = baş(p, 1); if (performance.now() % 900 < 520) { R(g, "#ffd257", sx, sy - 5, 7, 1); R(g, "#ffd257", sx + 1, sy - 4, 5, 1); R(g, "#ffd257", sx + 2, sy - 3, 3, 1); R(g, "#ffd257", sx + 3, sy - 2, 1, 1); } };
const msMmIv = setInterval(msMmCiz, 100);
let msHarEl = null, msHarIv = 0;
const msHarCol = (x, Y) => { const t = zemin[Y][x], h = hash(x, Y, 7), su = (xx, yy) => yy >= 0 && yy < MH && xx >= 0 && xx < MW && (zemin[yy][xx] === 9 || zemin[yy][xx] === 2);
  if (t === 9 || t === 2) return (!su(x - 1, Y) || !su(x + 1, Y) || !su(x, Y - 1) || !su(x, Y + 1)) ? "#79c3e3" : h < .5 ? "#2f7fb0" : "#3589ba";
  if (t === 1) return h < .5 ? "#d9bb80" : "#cfae72"; if (t === 3) return "#bdb7ad"; if (t === 4) return "#a9926a"; if (t === 5) return "#a9743f"; if (t === 10) return "#e6cf98";
  if (t === 6) return h > .82 ? "#e8a0c0" : h > .65 ? "#ffd86b" : "#78b86a"; return h < .34 ? "#6aa95c" : h < .67 ? "#62a055" : "#70b064"; };
const msHarYap = (a, z) => { const off = a ? 80 : 0, rows = a ? 112 : 76; return mk(128 * z, rows * z, g => {
  for (let y = 0; y < rows; y++) for (let x = 0; x < MW; x++) { const Y = y + off, px = x * z, py = y * z; R(g, msHarCol(x, Y), px, py, z, z);
    if (z >= 3) { const t = zemin[Y][x], h2 = hash(x, Y, 11), h3 = hash(Y, x, 12); if (t === 0 || t === 6) { if (h2 > .55) R(g, "#59974d", px + (h2 * z | 0) % z, py + (h3 * z | 0) % z, 1, 1); } else if (t === 9 || t === 2) { if (h2 > .6) R(g, "#8fd0ee", px + 1, py + (z >> 1), Math.max(1, z >> 1), 1); } else if (t === 1 && h2 > .5) R(g, "#b58d52", px + (h3 * z | 0) % z, py + (h2 * z | 0) % z, 1, 1); } }
  for (const n of nesne) { const x = (n.x / T) | 0, y = ((n.y / T) | 0) - off, t = n.t; if (y < 0 || y >= rows) continue; const cx = x * z + z / 2, cy = y * z + z / 2;
    if (t === "ag" || t === "cam" || t === "cinar" || t === "palm" || t === "calı") { const r = Math.max(1, z * .6); if (z >= 3) disk(g, cx, cy, r + 1, "#1f5a2a"); disk(g, cx, cy, r, t === "palm" ? "#3f9a5a" : "#2f7a3d"); if (z >= 4) disk(g, cx - 1, cy - 1, r * .45, "#4aa055"); }
    else if (t === "kaya" || t === "dag") { R(g, "#5a5a62", x * z, y * z, z, z); R(g, "#8f8f98", x * z, y * z, Math.max(1, z - 1), Math.max(1, z - 1)); }
    else if (t === "cesme" || t === "bcesme") { disk(g, cx, cy, z * .9 + 1, "#10231b"); disk(g, cx, cy, z * .9, "#a8e0f4"); }
    else if (t === "fener") { R(g, "#ffd257", cx - 1, cy - 1, 2, 2); } else if (t === "tekne" || t === "yelken") R(g, "#f4f0e4", x * z, y * z, z, Math.max(1, z >> 1)); }
  const ev = (x, y, w, h, roof, wall) => { const x0 = x * z, y0 = (y - off) * z, W2 = w * z, H2 = h * z, rh = (H2 * .5) | 0; R(g, "#10231b", x0 - 1, y0 - 1, W2 + 2, H2 + 2); R(g, roof, x0, y0, W2, rh); R(g, "rgba(0,0,0,.18)", x0, y0 + rh - 1, W2, 1); R(g, wall, x0, y0 + rh, W2, H2 - rh); const dw = Math.max(2, z * .8 | 0), dh = Math.max(2, z | 0); R(g, "#6e4526", x0 + (W2 >> 1) - (dw >> 1), y0 + H2 - dh, dw, dh); if (z >= 4) { R(g, "#9fd0e6", x0 + z, y0 + rh + 1, z, z >> 1 || 1); R(g, "#9fd0e6", x0 + W2 - 2 * z, y0 + rh + 1, z, z >> 1 || 1); } };
  for (const e of evler) { const y = e.y - off; if (y >= 1 && y <= rows - 4) ev(e.x, e.y, 5, 4, e.cati || "#b4453e", e.duvar || "#e9d9b0"); }
  if (a) ev(46, 45, 8, 6, "#c9453f", "#d2a46a");
  const lb = []; for (const q of YER) { const cy = ((q.r[1] + q.r[3]) / 2 - off) * z; if (cy < 0 || cy > rows * z) continue; const s = String(q.n).toLocaleUpperCase("tr-TR").slice(0, 18), sc = z >= 5 ? 2 : 1, tw = msTw(s, sc), bw = tw + 4, bh = 7 * sc + 3; let bx = Math.round((q.r[0] + q.r[2]) / 2 * z - bw / 2); bx = Math.max(1, Math.min(bx, 128 * z - bw - 1)); const by = Math.round(cy - bh / 2);
    if (lb.some(r => bx < r[0] + r[2] && bx + bw > r[0] && by < r[1] + r[3] && by + bh > r[1])) continue; lb.push([bx, by, bw, bh]); g.fillStyle = "rgba(16,35,27,.8)"; g.fillRect(bx, by, bw, bh); msTx(g, s, bx + 2, by + 1, "#fff8e1", sc); }
  if (a) { const s = "MARKET", sc = z >= 5 ? 2 : 1, tw = msTw(s, sc), bx = Math.round(50 * z - tw / 2), by = Math.round((43 - off) * z - 3 * sc); g.fillStyle = "rgba(201,69,63,.92)"; g.fillRect(bx - 2, by, tw + 4, 7 * sc + 3); msTx(g, s, bx, by + 1, "#fff8e1", sc); } }); };
const msHarAc = () => {
  if (msHarEl) { clearInterval(msHarIv); msHarEl.remove(); msHarEl = null; dur = false; ui(); return; }
  if (!basladi || dur || geciste || dlg || msAcik) return; dur = true; ui(); sesHazir(); nota(660, .06, .03, "square", .004, false);
  let a = p.y / T < 78 ? 0 : 1, kc = null, ksig = ""; const e = msHarEl = ekran('<div class="ms-hp"><div class="ms-hb"><button class="mh-bt" data-a="0">Mahalle</button><button class="mh-bt" data-a="1">Yeni Diyar</button><span class="ms-hs"></span></div><div class="ms-hw"><canvas></canvas></div><div class="ms-hf"><button class="mh-bt" id="hg"></button><button class="mh-bt a" id="hk">Kapat</button></div></div>'); e.style.background = "#0f211af2";
  const cv = e.querySelector("canvas"), ws = e.querySelector(".ms-hw"), g = cv.getContext("2d"), tabs = [...e.querySelectorAll(".ms-hb [data-a]")], hs = e.querySelector(".ms-hs"), hg = e.querySelector("#hg");
  const gl = () => { hg.textContent = "Mini harita: " + (msMmGiz ? "Kapalı" : "Açık"); }; gl(); hg.onclick = () => { msMmGiz ^= 1; try { localStorage.setItem("mh_mmg", msMmGiz); } catch (_) {} gl(); };
  e.querySelector("#hk").onclick = msHarAc; tabs.forEach(b => b.onclick = () => { a = +b.dataset.a; });
  const ciz = () => { if (!kok.isConnected) return clearInterval(msHarIv); const off = a ? 80 : 0, rows = a ? 112 : 76, z = Math.max(1, Math.floor(Math.min((ws.clientWidth - 8) / 128, (ws.clientHeight - 8) / rows))), W2 = 128 * z + 8, H2 = rows * z + 8, mx = 4, my = 4;
    if (cv.width !== W2 || cv.height !== H2) { cv.width = W2; cv.height = H2; } const sig = a + "," + z + "," + evler.length + "," + nesne.length; if (ksig !== sig) { kc = msHarYap(a, z); ksig = sig; }
    g.imageSmoothingEnabled = false; R(g, "#10231b", 0, 0, W2, H2); R(g, "#f4f0e4", 1, 1, W2 - 2, H2 - 2); R(g, "#10231b", 3, 3, W2 - 6, H2 - 6); g.drawImage(kc, mx, my);
    try { const kx = Math.max(0, Math.min(MW * T - W, p.x - W / 2)), ky = Math.max(0, Math.min(MH * T - H, p.y - 14 - H / 2)); if ((p.y / T < 78 ? 0 : 1) === a) { const vx = mx + kx / T * z, vy = my + (ky / T - off) * z, vw = W / T * z, vh = H / T * z; g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(vx | 0, vy | 0, vw, 1); g.fillRect(vx | 0, (vy + vh - 1) | 0, vw, 1); g.fillRect(vx | 0, vy | 0, 1, vh); g.fillRect((vx + vw - 1) | 0, vy | 0, 1, vh); } } catch (_) {}
    const hz = Math.max(1, Math.min(4, Math.round(z / 2.5))), ns = z >= 6 ? 2 : 1, dot = (u, me, nm) => { const hx = mx + u.x / T * z, hy = my + (u.y / T - off) * z, pl = msNmCv(nm), ph = pl.height * ns, py = Math.round(hy - 7 * hz - ph - 1); g.drawImage(msHead(me ? ben() : u.o), Math.round(hx - 3.5 * hz), Math.round(hy - 7 * hz), 7 * hz, 7 * hz); g.drawImage(pl, Math.round(hx - pl.width * ns / 2), py, pl.width * ns, ph); return [hx, py]; };
    for (const u of uzak) if ((u.y / T < 78 ? 0 : 1) === a) dot(u, 0, u.ad); if ((p.y / T < 78 ? 0 : 1) === a) { const [hx, py] = dot(p, 1, adim); if (performance.now() % 900 < 520) { const q = ns * 2; R(g, "#ffd257", Math.round(hx) - 3 * q, py - 4 * q, 6 * q, q); R(g, "#ffd257", Math.round(hx) - 2 * q, py - 3 * q, 4 * q, q); R(g, "#ffd257", Math.round(hx) - q, py - 2 * q, 2 * q, q); } }
    const n0 = uzak.filter(u => u.y / T < 78).length + (p.y / T < 78 ? 1 : 0), n1 = uzak.length + 1 - n0; tabs[0].textContent = "Mahalle (" + n0 + ")"; tabs[1].textContent = "Yeni Diyar (" + n1 + ")"; tabs.forEach(b => b.classList.toggle("s", +b.dataset.a === a)); hs.textContent = (uzak.length + 1) + " kişi çevrimiçi"; };
  ciz(); msHarIv = setInterval(ciz, 100); };


const msSade = o => { const r = {}; for (const a of ["sac", "gom", "ten", "pant", "stil", "kiy", "sap", "cins", "sak"]) if (o[a] != null) r[a] = o[a]; return r; }, msHt = e => { msHata++; msOd = 0; msSon = ""; console.error("MH yazma hatası", e); const n = performance.now(); if (!msHt.t || n - msHt.t > 8000) { msHt.t = n;  } }, msOk = () => { if (!window.__mhOk) { window.__mhOk = 1;  } };
const msUygula = nk => { for (const a of Object.keys(k)) delete k[a]; Object.assign(k, nk); if (!k.env) k.env = {}; k.para = k.para | 0; if (typeof k.tok !== "number") k.tok = 80; benO = null; msHud(); msTok(); try { localStorage.setItem(KEY, JSON.stringify(k)); } catch (_) {} };
let msSon = "", msHb = 0;
const msGonder = () => { try { if (svAktif || !msFb || !msKat || !basladi || (msHata > 6 && performance.now() - msHb < 15000) || kok.isConnected === false) return; const n = performance.now(), x = Math.round(p.x), y = Math.round(p.y), ar = arSur ? 1 : arYol ? 2 : 0, d = ar === 1 ? (p.arYn == null ? 2 : p.arYn) : p.yon | 0, m = (p.sp || 0) > .05 ? 1 : 0, j = k.job || "", ss = yat ? (yat.n.t === "hamak" ? 3 : 2) : otur ? 1 : 0, fi = (msMg && msMg.d) ? (p.yon | 0) + 1 : 0, key = x + "," + y + "," + d + m + j + ss + fi + ar; if (key === msSon && n - msHb < 12000) return; msSon = key; msHb = n; const r = msFb.ref(msFb.db, "mahalle/" + msOda + "/" + kimlik); if (!msOd) { msOd = 1; msFb.set(r, { a: adim, x, y, d, m, j, s: ss, f: fi, r: ar || null, o: JSON.stringify(msSade(ben())), t: msFb.serverTimestamp() }).then(msOk).catch(msHt); msFb.onDisconnect(r).remove(); } else msFb.update(r, { a: adim, x, y, d, m, j, s: ss, f: fi, r: ar || null, o: JSON.stringify(msSade(ben())), t: msFb.serverTimestamp() }).then(msOk).catch(msHt); } catch (_) {} };
const msKapat = () => { clearInterval(msIv); msUnsub.splice(0).forEach(f => { try { f(); } catch (_) {} }); try { if (msFb && msOd) msFb.remove(msFb.ref(msFb.db, "mahalle/" + msOda + "/" + kimlik)).catch(() => {}); } catch (_) {} msBulutKaydet(1); uzak.length = 0; msUz.clear(); arYolcuEs.clear(); msKat = false; };
const msEvRef = i => msFb.ref(msFb.db, "mahalleEvler/" + msOda + "/" + i);
const msEvAl = async (i, si) => { if (!msFb) { bil("Sunucuya bağlanılamadı: " + (window.__mhErr || "?")); return true; } try { const r = await msFb.runTransaction(msEvRef(i), cur => { if (cur && cur.u && cur.u !== kimlik) return; return { u: kimlik, a: adim, s: si, t: Date.now() }; }); return !!r.committed; } catch (er) { console.error("MH ev kayıt hatası", er); window.__mhEvErr = String(er && (er.code || er.message) || "hata"); bil("Ev sunucuya yazılamadı: " + window.__mhEvErr); return false; } };
const msEvSil = i => { try { if (msFb) msFb.remove(msEvRef(i)).catch(() => {}); } catch (_) {} };
const msEvDinle = () => { crBasla(); const ev = msFb.ref(msFb.db, "mahalleEvler/" + msOda);
  const al = sn => { try { const i = +sn.key, v = sn.val(), a = ARSA[i]; if (!a || !v || !v.u) return; const ben2 = v.u === kimlik;
    if (a.ev && a.ev.si === v.s && !!a.ev.mine === ben2) return;
    if (a.ev && a.ev.mine && !ben2) { if (k.evlerim) delete k.evlerim[i]; k.para += evFy(a); msHud(); bil("Arsa " + (i + 1) + " başkasına ait çıktı, ev ücretin iade edildi."); kaydet(); }
    if (ben2) { k.evlerim = k.evlerim || {}; k.evlerim[i] = v.s; }
    evKur(a, v.s, ben2 ? adim : v.a, ben2 ? 1 : 0); } catch (_) {} };
  msUnsub.push(msFb.onChildAdded(ev, al, er => { console.error("MH ev okuma hatası", er); bil("Evler okunamadı: " + (er && (er.code || er.message))); }), msFb.onChildChanged(ev, al), msFb.onChildRemoved(ev, sn => { try { const a = ARSA[+sn.key]; if (a && a.ev) { if (a.ev.mine && k.evlerim) delete k.evlerim[+sn.key]; evSil(a); } } catch (_) {} }));
  msFb.get(ev).then(sn => { const v = sn.val() || {}; for (const [i, si] of Object.entries(k.evlerim || {})) if (!v[i]) msEvAl(+i, si); }).catch(er => { console.error("MH ev okuma hatası", er); bil("Evler okunamadı: " + (er && (er.code || er.message))); }); };
const msKatil = () => { if (msKat) return; if (!msFb) return void msHaz.then(() => { if (msFb) msKatil(); }); msKat = true; setTimeout(() => { if (!msBag) { try { localStorage.setItem("mh_tr", msMod === "auto" ? "lp" : msMod === "lp" ? "ws" : "lp"); } catch (_) {}  } }, 10000); try { const od = msFb.ref(msFb.db, "mahalle/" + msOda); msUnsub.push(msFb.onChildAdded(od, msAl, e => console.error("MH okuma hatası", e)), msFb.onChildChanged(od, msAl), msFb.onChildRemoved(od, sn => { msUz.delete(sn.key); }), msFb.onValue(msFb.ref(msFb.db, ".info/connected"), s => { msBag = s.val() === true; if (msBag) msYenile(); }));
  msFb.get(od).then(sn => { let n = 0; sn.forEach(ch => { if (ch.key !== kimlik) n++; }); if (n) bil("Mahallede şu an " + n + " komşun çevrimiçi"); }).catch(() => {}); msIv = setInterval(msGonder, 120); msSohbetBaslat(); msEvDinle(); if (false) { const dbg = document.createElement("div"); dbg.style.cssText = "position:absolute;left:8px;top:56px;z-index:9;background:#000b;color:#fff;font:11px monospace;padding:3px 6px;pointer-events:none;max-width:70%"; kok.append(dbg); setInterval(() => { msFb.get(od).then(sn => { const l = []; sn.forEach(c => { const v = c.val() || {}; l.push((c.key === kimlik ? "BEN:" : "") + String(v.a || "?").slice(0, 6) + "/" + Math.round((Date.now() - v.t) / 1000) + "s"); }); dbg.textContent = "DB:" + l.length + " ekran:" + msUz.size + " " + l.join(" "); }).catch(e => { dbg.textContent = "DB hata " + (e && e.code); }); }, 4000); } ctx.leave && ctx.leave(msKapat); addEventListener("pagehide", msPh); } catch (_) {} };
const msYenile = oku => { if (!msKat || !msFb) return; msOd = 0; msSon = ""; msHata = 0; if (!oku) return; const n = performance.now(); for (const r of msUz.values()) r.lt = n; msFb.get(msFb.ref(msFb.db, "mahalle/" + msOda)).then(sn => { const v = new Set(); sn.forEach(ch => { v.add(ch.key); msAl(ch); }); for (const id of [...msUz.keys()]) if (!v.has(id)) msUz.delete(id); }).catch(() => {}); };
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") msYenile(true); else msBulutKaydet(1); }); addEventListener("pageshow", () => msYenile(true)); addEventListener("online", () => msYenile(true));
const msPh = () => { msBulutKaydet(1); try { if (msFb && msOd) msFb.remove(msFb.ref(msFb.db, "mahalle/" + msOda + "/" + kimlik)); } catch (_) {} };
const msDbgEl = document.createElement("div"); msDbgEl.style.cssText = "position:fixed;left:4px;bottom:4px;z-index:2147483646;background:#000c;color:#0f0;font:10px/1.3 monospace;padding:3px 5px;pointer-events:none;max-width:90vw;white-space:pre-wrap"; const msDbg = () => {};
const msSnap = () => {}; const msSnapX = () => setTimeout(() => { try { const q = kok.querySelectorAll(".mh-ekr"), l = q[q.length - 1]; if (!l) return msDbg("ekr yok (katman yok)"); const r = l.getBoundingClientRect(), cs = getComputedStyle(l), t = document.elementFromPoint(innerWidth / 2, innerHeight / 2); msDbg("ekr:" + q.length + " rect:" + [r.left, r.top, r.width, r.height].map(Math.round) + " op:" + cs.opacity + " disp:" + cs.display + " z:" + cs.zIndex + " ust:" + (t && (t.className || t.tagName))); } catch (e) { msDbg("snap hata " + e); } }, 2500);
msDbg("v20 1 mount " + innerWidth + "x" + innerHeight + " dpr" + devicePixelRatio); ctx.leave && ctx.leave(() => msDbgEl.remove());
const msSt = document.createElement("div"); msSt.style.cssText = "position:absolute;left:8px;top:56px;z-index:9;background:#1d3a2fcc;color:#fff;font:11px monospace;padding:2px 6px;pointer-events:none;display:none"; kok.append(msSt);
{ const eb = document.createElement("div"); eb.style.cssText = "position:absolute;left:6px;right:6px;bottom:6px;z-index:99;background:#900d;color:#fff;font:11px monospace;padding:4px 8px;display:none;max-height:40%;overflow:auto"; kok.append(eb);
  const eh = e => { return; const m = String((e && (e.message || (e.reason && (e.reason.message || e.reason)))) || "?"); if (/play|abort|notallowed|resizeobserver/i.test(m)) return; eb.style.display = "block"; eb.textContent = "v20 HATA: " + m.slice(0, 160) + " @" + String((e && e.filename) || "").split("/").pop() + ":" + (e && e.lineno) + ":" + (e && e.colno) + " | " + navigator.userAgent.replace(/.*(iPhone OS [\d_]+|Android [\d.]+).*/, "$1"); eb.onclick = () => { eb.style.display = "none"; }; };
  addEventListener("error", eh); addEventListener("unhandledrejection", eh); const cs = ev => { return; eb.style.display = "block"; eb.textContent = "v20 CSP ENGELLEDİ: " + ev.blockedURI + " (" + ev.violatedDirective + ")"; }; document.addEventListener("securitypolicyviolation", cs); ctx.leave && ctx.leave(() => { document.removeEventListener("securitypolicyviolation", cs); removeEventListener("error", eh); removeEventListener("unhandledrejection", eh); eb.remove(); msSt.remove(); }); }
msHaz = (async () => { try { const [A, D] = await Promise.all([import("https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js"), import("https://www.gstatic.com/firebasejs/12.19.0/firebase-database.js")]); try { const md = localStorage.getItem("mh_tr") || ""; msMod = md || "auto"; if (md === "lp" && D.forceLongPolling) D.forceLongPolling(); else if (md === "ws" && D.forceWebSockets) D.forceWebSockets(); } catch (_) {} const db = D.getDatabase(A.getApp(), "https://salvea-7583c-default-rtdb.europe-west1.firebasedatabase.app"); msFb = { db, ...D };
    const oku = () => Promise.race([D.get(D.ref(db, "mahalleKayit/" + kimlik)), new Promise((_, r) => setTimeout(() => r(new Error("kayit-zaman-asimi")), 4000))]);
    try { const v = (await oku()).val(); msYuk = true; if (!msGirdi && v && typeof v.d === "string") { const nk = JSON.parse(v.d); if ((nk.ts || 0) > (k.ts || 0)) msUygula(nk); } }
    catch (e) { window.__mhErr = String((e && (e.code || e.message)) || e).slice(0, 70); (async () => { for (let i = 0; i < 8 && !msYuk; i++) { await new Promise(r => setTimeout(r, 6000)); try { const v = (await oku()).val(); if (v && typeof v.d === "string" && (JSON.parse(v.d).ts || 0) > (k.ts || 0)) { bil("Başka cihazda daha yeni kayıt var, sayfayı yenile"); return; } msYuk = true; msBulutKaydet(); } catch (_) {} } })(); }
  } catch (e) { msFb = msFb || null; window.__mhErr = String((e && (e.code || e.message)) || e).slice(0, 70); } })();
const msBulutHazir = async () => { await Promise.race([msHaz, new Promise(r => setTimeout(r, 3500))]); try { if (k.pos && bos(k.pos[0], k.pos[1])) { p.x = k.pos[0]; p.y = k.pos[1]; } } catch (_) {} msGirdi = true; msKatil(); msBulutKaydet(); msHaz.then(() => { if (!msFb) { const d = document.createElement("div"); d.style.cssText = "position:absolute;left:8px;top:56px;z-index:9;background:#900c;color:#fff;font:11px monospace;padding:3px 6px;pointer-events:none;max-width:80%"; d.textContent = ""; } }); };
// ---------- Sohbet (açılır panel, filtre, hız sınırı, 10 dk ömür) ----------
Object.assign(msD, { sohbet: g => { R(g, "#f4f0e4", 1, 1, 10, 7); R(g, "#cfc9b6", 1, 7, 10, 1); R(g, "#f4f0e4", 2, 8, 3, 2); R(g, "#cfc9b6", 2, 9, 2, 1); for (const x of [2, 5, 8]) R(g, "#1d3a2f", x, 3, 2, 2); } });
const msNz = t => String(t).toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").replace(/[âä]/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/[4@]/g, "a").replace(/[5$]/g, "s").replace(/7/g, "t");
const msDup = s => s.replace(/(.)\1+/g, "$1");
const msKL = ["orospu", "orspu", "oruspu", "amcik", "yarak", "pezevenk", "siktir", "sikeyim", "sikerim", "sikis", "sikik", "kaltak", "fahise", "dalyarak", "serefsiz", "gerizekali", "yavsak", "surtuk", "aminakoy", "aminakod", "amina", "gotveren", "gotlek", "kahpe", "haysiyetsiz", "beyinsiz", "embesil", "porno", "pornografi"].map(msDup);
const msKT = ["ibne", "pust", "gavat", "aptal", "salak"].map(msDup);
const msKX = new Set(["amk", "aq", "mk", "sg", "oc", "ocu", "pic", "pici", "picin", "picler", "got", "gotu", "gotun", "gotunu", "gotune", "sik", "sikim", "siki", "sikin", "sikime", "seks", "sex", "seksi", "sakso"]);
const msKufur = t => { const raw = String(t);
  if (/https?:|www\.|\.(com|net|org|tr|me|gg|io|ly)\b|\/\/|@\w{3,}/i.test(raw) || /\d[\d\s.\-]{6,}\d/.test(raw) || /insta|snap|whatsapp|tiktok|discord|telegram|youtube/i.test(msNz(raw))) return "kisisel";
  const tk0 = msNz(raw).replace(/[^a-z]+/g, " ").trim().split(" ").filter(Boolean).map(msDup), tk = [];
  for (let i = 0; i < tk0.length; i++) { if (tk0[i].length === 1) { let j = i, s = ""; while (j < tk0.length && tk0[j].length === 1) s += tk0[j++]; if (j - i >= 3) { tk.push(s); i = j - 1; continue; } } tk.push(tk0[i]); }
  for (let i = 0; i < tk.length; i++) { const w = tk[i]; if (msKX.has(w) || msKT.some(x => w.startsWith(x)) || msKL.some(x => w.includes(x))) return "kufur"; const w2 = i + 1 < tk.length && w.length <= 4 && (tk[i + 1].length <= 3 || (w.length >= 3 && tk[i + 1].length <= 4)) ? w + tk[i + 1] : ""; if (w2 && msKL.some(x => w2.includes(x))) return "kufur"; }
  return ""; };
const msWrap = m => { const l = []; let cur = ""; for (const x of m.split(" ")) { if ((cur + " " + x).trim().length > 22) { if (cur) l.push(cur); cur = x.slice(0, 22); } else cur = (cur + " " + x).trim(); if (l.length >= 3) break; } if (cur && l.length < 3) l.push(cur); return l; };
const msBub = (b, X, Y) => { if (!b || performance.now() > b.till) return; c.font = "bold 7px monospace"; c.textAlign = "left"; const w = Math.ceil(Math.max(...b.l.map(s => c.measureText(s).width))) + 8, h = b.l.length * 9 + 4, x = Math.round(X - w / 2), y = Math.round(Y - h);
  R(c, "#1d3a2f", x - 1, y - 1, w + 2, h + 2); R(c, "#fbf9f2", x, y, w, h); R(c, "#1d3a2f", Math.round(X) - 2, y + h + 1, 4, 2); R(c, "#fbf9f2", Math.round(X) - 1, y + h, 2, 2); c.fillStyle = "#1d3a2f"; b.l.forEach((s, i) => c.fillText(s, x + 4, y + 8 + i * 9)); };
let msBubL = null; const msBubLC = (L, ox, oy) => { if (msBubL) L.push([p.y + 3, () => msBub(msBubL, Math.round(p.x) + ox, Math.round(p.y) + oy - 34)]); };
let msChAcik = false, msChHaz = false, msChSon = { t: 0, m: "" }; const msChGor = {};
const msChEl = document.createElement("div"); msChEl.className = "ms-ch"; msChEl.innerHTML = '<div class="ms-chh"><div><b>Sohbet</b><small>Mahalledeki herkes görür</small></div><button class="ms-chx" aria-label="Kapat">×</button></div><div class="ms-chl"></div><div class="ms-chq"></div><div class="ms-chn"></div><div class="ms-chi"><input type="text" maxlength="120" placeholder="Mesaj yaz…" enterkeyhint="send" autocomplete="off" autocorrect="off"><button class="mh-bt a">Gönder</button></div>'; kok.append(msChEl);
const msChL = msChEl.querySelector(".ms-chl"), msChN = msChEl.querySelector(".ms-chn"), msChI = msChEl.querySelector("input");
{ const u = $("mh-u"), b = document.createElement("button"); b.className = "mh-c"; b.id = "mh-ch"; b.setAttribute("aria-label", "Sohbet"); b.innerHTML = '<canvas class="mh-ci" width="14" height="14"></canvas><i class="ms-nk"></i>'; u.append(b); b.querySelector("canvas").getContext("2d").drawImage(msI("sohbet"), 0, 0); b.onclick = () => msChAc(); msChEl.querySelector(".ms-chx").onclick = () => msChKapa(); }
const msChNot = m => { msChN.textContent = m; clearTimeout(msChN.t); msChN.t = setTimeout(() => { msChN.textContent = ""; }, 2600); };
const msChAc = () => { if (msChAcik) return msChKapa(); msChAcik = true; msChEl.classList.add("a"); kok.querySelector(".ms-nk").style.display = "none"; msChL.scrollTop = 1e6; if (!dokunmatik) setTimeout(() => msChI.focus(), 50); };
const msChKapa = () => { msChAcik = false; msChEl.classList.remove("a"); msChI.blur(); };
const msChYolla = txt => { txt = String(txt).replace(/\s+/g, " ").trim().slice(0, 120); if (!txt) return; const n = performance.now();
  if (!msFb || !msKat || msHata > 6) return msChNot("Çevrimdışısın, mesaj gönderilemez."); if (n - msChSon.t < 2500) return msChNot("Biraz yavaş yaz :)"); if (txt === msChSon.m) return msChNot("Aynı mesajı tekrar gönderme.");
  const kf = msKufur(txt); if (kf) return msChNot(kf === "kisisel" ? "Kişisel bilgi veya bağlantı paylaşma." : "Bu mesaj uygun değil, gönderilmedi.");
  const r = msFb.push(msFb.ref(msFb.db, "mahalleSohbet/" + msOda)), up = {}; up["mahalleSohbet/" + msOda + "/" + r.key] = { a: adim, u: kimlik, m: txt, t: msFb.serverTimestamp() }; up["mahalleSohbetSon/" + msOda + "/" + kimlik] = msFb.serverTimestamp();
  msChSon = { t: n, m: txt }; msChI.value = ""; msFb.update(msFb.ref(msFb.db), up).catch(() => msChNot("Mesaj gönderilemedi.")); };
const msChGel = sn => { const v = sn.val(); if (!v || typeof v.m !== "string" || typeof v.u !== "string" || msChGor[sn.key]) return; msChGor[sn.key] = 1; const ben = v.u === kimlik; let m = v.m.replace(/\s+/g, " ").slice(0, 120); const ad = String(v.a || "?").slice(0, 24), gizli = !ben && !!msKufur(m); if (gizli) m = "(uygunsuz mesaj gizlendi)";
  const d = document.createElement("div"); d.className = "ms-cm" + (ben ? " b" : ""); let h = 0; for (const ch of ad) h = (h * 31 + ch.charCodeAt(0)) % 360; const nm = document.createElement("b"); nm.textContent = ad + ": "; nm.style.color = "hsl(" + h + ",55%,32%)"; const tx = document.createElement("span"); tx.textContent = m; d.append(nm, tx); msChL.append(d); while (msChL.children.length > 30) msChL.firstChild.remove(); msChL.scrollTop = 1e6;
  if (!gizli) { const b = { l: msWrap(m), till: performance.now() + 6000 }; if (ben) msBubL = b; else { const r = msUz.get(v.u); if (r) r.bub = b; } }
  if (!ben && !msChAcik && msChHaz) { kok.querySelector(".ms-nk").style.display = "block"; nota(700, .05, .02, "sine", .004, false); } };
const msSohbetBaslat = () => { try { const od = msFb.ref(msFb.db, "mahalleSohbet/" + msOda); msUnsub.push(msFb.onChildAdded(msFb.query(od, msFb.limitToLast(30)), msChGel)); setTimeout(() => { msChHaz = true; }, 2500);
  msFb.get(msFb.query(od, msFb.orderByChild("t"), msFb.endAt(Date.now() - 11 * 60000), msFb.limitToFirst(25))).then(sn => sn.forEach(ch => { msFb.remove(ch.ref).catch(() => {}); })).catch(() => {}); } catch (_) {} };
msChI.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); msChYolla(msChI.value); } else if (e.key === "Escape") msChKapa(); }); msChI.addEventListener("keyup", e => e.stopPropagation()); msChI.addEventListener("keypress", e => e.stopPropagation());
msChEl.querySelector(".ms-chi .mh-bt").onclick = () => msChYolla(msChI.value);
for (const q of []) { const b = document.createElement("button"); b.textContent = q; b.onclick = () => msChYolla(q); msChEl.querySelector(".ms-chq").append(b); }
const msChKd = e => { if (!basladi || e.repeat || (e.key !== "t" && e.key !== "T") || msChAcik || e.target === msChI) return; e.preventDefault(); msChAc(); }; addEventListener("keydown", msChKd); ctx.leave && ctx.leave(() => { removeEventListener("keydown", msChKd); msChEl.remove(); });
// ---------- Menü, karakter ve akış ----------
  const ekran = h => { const e = document.createElement("div"); e.className = "mh-ekr"; e.innerHTML = h; kok.append(e); return e; };
  // ---------- Sahil Voleybolu: bağımsız, dokunmatik ve klavye destekli mini oyun ----------
  const voleybolBaslat = () => {
    if (!voleybolSaha || voleybolAktif || !basladi) return;
    sesHazir(); voleybolAktif = true; dur = true; geciste = true; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; ui();
    const panel = document.createElement("div"); panel.className = "mh-vly"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Sahil voleybol maçı"); panel.setAttribute("aria-modal", "true");
    panel.innerHTML = `<div class="mh-vly-shell">
      <div class="mh-vly-head"><div class="mh-vly-title"><b>SAHİL VOLEYBOLU</b><small>3'E 3 · KUM SAHASI</small></div>
        <div class="mh-vly-score"><span class="mh-vly-team"><small>SALVEA</small><b id="mh-vly-home">0</b></span><i>:</i><span class="mh-vly-team"><b id="mh-vly-away">0</b><small>RAKİP</small></span></div>
        <button type="button" class="mh-vly-close" id="mh-vly-close">Çık</button>
      </div>
      <div class="mh-vly-status" id="mh-vly-status" aria-live="polite">SERVİS SENDE · TOPA VUR!</div>
      <div class="mh-vly-stage"><canvas class="mh-vly-cv" id="mh-vly-canvas" width="960" height="620" aria-label="Voleybol sahası, oyuncular ve top"></canvas></div>
      <div class="mh-vly-controls"><div class="mh-vly-pad" aria-label="Hareket tuşları">
        <button type="button" data-vdir="u" aria-label="Yukarı">▲</button><button type="button" data-vdir="l" aria-label="Sola">◀</button><button type="button" data-vdir="d" aria-label="Aşağı">▼</button><button type="button" data-vdir="r" aria-label="Sağa">▶</button>
      </div><button type="button" class="mh-vly-hit" id="mh-vly-hit">VUR / SERVİS</button></div>
      <div class="mh-vly-footer"><div class="mh-vly-help" id="mh-vly-help">PC: WASD / yön tuşları ile hareket et, SPACE veya E ile vur. Telefonda yön tuşlarını kullan.</div><button type="button" class="mh-vly-replay" id="mh-vly-replay" hidden>YENİ MAÇ</button></div>
    </div>`;
    kok.append(panel);
    const canvas = panel.querySelector("#mh-vly-canvas"), g = canvas.getContext("2d");
    const homeScore = panel.querySelector("#mh-vly-home"), awayScore = panel.querySelector("#mh-vly-away"), statusEl = panel.querySelector("#mh-vly-status"), helpEl = panel.querySelector("#mh-vly-help"), replayEl = panel.querySelector("#mh-vly-replay");
    const V = { w: 960, h: 620, left: 130, right: 830, top: 110, bottom: 510, net: 310, t: 0, homeScore: 0, awayScore: 0, pointPause: 0, finished: false, server: "home", lastPoint: "", trail: [], dust: [], serveHint: 0, netFlash: 0, lastHit: 0 };
    const vKeys = { u: false, d: false, l: false, r: false };
    const avatarlar = [
      { sac: "#34231b", stil: 1, gom: "#e0584f", kiy: 0, ten: "#e8ba91", sap: 0, pant: "#304c70", cins: 1 },
      { sac: "#5a3425", stil: 3, gom: "#2f8f78", kiy: 0, ten: "#f2c9a4", sap: 0, pant: "#4d5574", cins: 0 },
      { sac: "#25202a", stil: 4, gom: "#e8a33d", kiy: 1, ten: "#c98f67", sap: 0, pant: "#394b58", cins: 1 },
      { sac: "#a45c32", stil: 5, gom: "#4a7fd6", kiy: 0, ten: "#f1c9a0", sap: 0, pant: "#394d75", cins: 1 },
      { sac: "#35251f", stil: 2, gom: "#d96aa8", kiy: 0, ten: "#edbd94", sap: 0, pant: "#58604c", cins: 0 }
    ];
    const mkActor = (x, y, avatar, side, name, homeUser = false) => ({ x, y, tx: x, ty: y, vx: 0, vy: 0, avatar, side, name, homeUser, swing: 0, jump: 0, walk: 0, phase: Math.random() * 6.28 });
    const player = mkActor(480, 458, { ...ben() }, "home", adim || "SEN", true);
    const teammates = [mkActor(285, 465, avatarlar[0], "home", "TAKIM"), mkActor(675, 465, avatarlar[1], "home", "TAKIM")];
    const rivals = [mkActor(285, 160, avatarlar[2], "away", "RAKİP"), mkActor(480, 158, avatarlar[3], "away", "RAKİP"), mkActor(675, 160, avatarlar[4], "away", "RAKİP")];
    const actors = [player, ...teammates, ...rivals];
    const clampV = (n, a, b) => Math.max(a, Math.min(b, n));
    const setStatus = (msg) => { statusEl.textContent = msg; };
    const updateScore = () => { homeScore.textContent = String(V.homeScore); awayScore.textContent = String(V.awayScore); };
    const addDust = (x, y, col = "#f3d49c", n = 9) => { for (let i = 0; i < n; i++) V.dust.push({ x, y, vx: (Math.random() - .5) * 110, vy: -Math.random() * 90, life: .35 + Math.random() * .35, max: .7, color: col, size: 2 + Math.random() * 2 }); };
    const newBall = () => ({ x: player.x, y: player.y - 30, z: 24, vx: 0, vy: 0, vz: 0, inPlay: false, serving: true, lastTouch: "home", crossed: false, prevY: player.y - 30, spin: 0, hitGlow: .4 });
    V.ball = newBall();
    const prepareServe = () => {
      player.x = 480; player.y = 458; player.vx = player.vy = 0; player.swing = 0;
      teammates[0].x = 285; teammates[0].y = 465; teammates[1].x = 675; teammates[1].y = 465;
      rivals.forEach((a, i) => { a.x = [285, 480, 675][i]; a.y = 160; a.swing = 0; });
      V.trail.length = 0; V.ball = newBall();
      if (V.server === "away") {
        V.ball = { x: 480 + (Math.random() - .5) * 70, y: V.net - 50, z: 24, vx: (Math.random() - .5) * 45, vy: 165, vz: 360, inPlay: true, serving: false, lastTouch: "away", crossed: false, prevY: V.net - 50, spin: 0, hitGlow: .4 };
        setStatus("RAKİP SERVİS ATIYOR · TOPU KARŞILA!");
      } else setStatus("SERVİS SENDE · VUR / SERVİS TUŞUNA BAS!");
      V.serveHint = 1;
    };
    const newMatch = () => { V.homeScore = 0; V.awayScore = 0; V.pointPause = 0; V.finished = false; V.server = "home"; replayEl.hidden = true; updateScore(); prepareServe(); };
    const point = winner => {
      if (V.pointPause > 0 || V.finished) return;
      if (winner === "home") { V.homeScore++; setStatus("SAYI SENİN! GÜZEL VURUŞ!"); nota(880, .18, .06, "triangle", .008, false); }
      else { V.awayScore++; setStatus("RAKİP SAYI ALDI · YENİ SERVİSE HAZIRLAN!"); nota(250, .16, .035, "square", .006, false); }
      V.server = winner; updateScore(); V.pointPause = 1.55; V.trail.length = 0; V.ball.inPlay = false; V.ball.serving = false; addDust(V.ball.x, V.ball.y, winner === "home" ? "#ffe08a" : "#f5f0df", 18);
      const won = (V.homeScore >= 7 || V.awayScore >= 7) && Math.abs(V.homeScore - V.awayScore) >= 2;
      if (won) { V.finished = true; V.pointPause = 999; setStatus(winner === "home" ? "MAÇ SENİN! HARİKA OYNADIN!" : "MAÇ BİTTİ · BİR SONRAKİ MAÇTA SEN ALIRSIN!"); replayEl.hidden = false; helpEl.textContent = "YENİ MAÇ düğmesiyle skoru sıfırlayıp tekrar oynayabilirsin."; }
    };
    const vHit = () => {
      if (!active || V.finished || V.pointPause > 0) return;
      const b = V.ball;
      if (b.serving && V.server === "home") {
        b.serving = false; b.inPlay = true; b.lastTouch = "home"; b.x = player.x; b.y = player.y - 28; b.z = 26;
        b.vx = (player.x - 480) * .16; b.vy = -194; b.vz = 430; b.spin = 3.5; b.aiTouched = false; b.teamTouched = false; b.netTouched = false; player.swing = .42; player.jump = .18; V.lastHit = V.t; setStatus("SERVİS! RAKİP KARŞILIYOR!");
        addDust(player.x, player.y, "#e9cb98", 7); nota(610, .1, .05, "triangle", .005, false); return;
      }
      const by = b.y - b.z * .22, distance = Math.hypot(player.x - b.x, player.y - by);
      if (b.inPlay && b.y > V.net - 12 && b.z < 174 && distance < 112) {
        const side = (vKeys.r ? 1 : 0) - (vKeys.l ? 1 : 0);
        b.vx = clampV((b.x - player.x) * 1.05 + side * 58, -190, 190);
        b.vy = -clampV(188 - distance * .12, 168, 188); b.vz = clampV(445 - b.z * .18, 365, 455); b.lastTouch = "home"; b.aiTouched = false; b.teamTouched = false; b.netTouched = false; b.spin = 7; b.hitGlow = .5;
        player.swing = .46; player.jump = .28; player.walk = 0; V.lastHit = V.t; setStatus("TEMİZ VURUŞ! TOP FİLEYE DOĞRU!"); addDust(player.x, player.y, "#fff0c1", 12);
        nota(700 + Math.random() * 180, .12, .055, "triangle", .006, false); return;
      }
      setStatus(distance >= 112 ? "TOPA YAKLAŞ, SONRA VUR!" : "TOPU BEKLE · ZAMANLAMANI AYARLA!");
      nota(190, .06, .018, "square", .003, false);
    };
    const vAIHit = (actor, side) => {
      const b = V.ball; if (!b.inPlay || V.pointPause > 0) return;
      const toward = side === "away" ? 1 : -1;
      b.vx = clampV((side === "away" ? 480 : 480) - b.x, -180, 180) * .34 + (Math.random() - .5) * 70;
      b.vy = toward * (218 + Math.random() * 18); b.vz = 395 + Math.random() * 42; b.lastTouch = side; b.aiTouched = false; b.teamTouched = false; b.netTouched = false; b.spin = 6; b.hitGlow = .35;
      actor.swing = .38; actor.jump = .24; addDust(actor.x, actor.y, "#f8dfa9", 8);
      if (side === "away") setStatus("RAKİP GERİ GÖNDERDİ · TOPA YETİŞ!"); else setStatus("TAKIM ARKADAŞIN TOPU KURTARDI!");
      nota(side === "away" ? 470 : 560, .09, .035, "triangle", .004, false);
    };
    const approach = (actor, tx, ty, speed, dt) => {
      actor.tx = tx; actor.ty = ty; const dx = tx - actor.x, dy = ty - actor.y, d = Math.hypot(dx, dy); actor.walk = d > 3 ? 1 : 0;
      if (d > 1) { const step = Math.min(d, speed * dt); actor.vx = dx / d * step / Math.max(dt, .001); actor.vy = dy / d * step / Math.max(dt, .001); actor.x += dx / d * step; actor.y += dy / d * step; }
      if (Math.abs(dx) > 5) actor.face = dx < 0 ? 1 : 2; else actor.face = actor.side === "home" ? 3 : 0;
    };
    const updateGame = dt => {
      V.t += dt;
      for (const a of actors) { a.swing = Math.max(0, a.swing - dt); a.jump = Math.max(0, a.jump - dt); a.phase += dt * (a.walk ? 8 : 2); }
      const ix = (vKeys.r ? 1 : 0) - (vKeys.l ? 1 : 0), iy = (vKeys.d ? 1 : 0) - (vKeys.u ? 1 : 0), il = Math.hypot(ix, iy) || 1;
      const mx = ix / il, my = iy / il, oldX = player.x, oldY = player.y;
      player.x = clampV(player.x + mx * 258 * dt, V.left + 30, V.right - 30);
      player.y = clampV(player.y + my * 248 * dt, V.net + 42, V.bottom - 22);
      player.walk = Math.hypot(player.x - oldX, player.y - oldY) > .2 ? 1 : 0;
      player.face = Math.abs(mx) > Math.abs(my) && ix ? (ix < 0 ? 1 : 2) : 3;
      const b = V.ball;
      // Teammates cover space while leaving the main player in full control.
      teammates.forEach((a, i) => {
        const base = i ? 675 : 285, targetX = clampV(base + (b.inPlay && b.y > V.net ? (b.x - 480) * .18 : 0), V.left + 48, V.right - 48);
        const targetY = b.inPlay && b.y > V.net + 45 && Math.abs(b.x - base) < 190 ? clampV(b.y + 18, V.net + 60, V.bottom - 38) : 463;
        approach(a, targetX, targetY, 112, dt);
      });
      // Opponents track the incoming ball and move independently.
      const nearestRival = rivals.reduce((best, a) => Math.hypot(a.x - b.x, a.y - b.y) < Math.hypot(best.x - b.x, best.y - b.y) ? a : best, rivals[0]);
      rivals.forEach((a, i) => {
        const base = [285, 480, 675][i];
        let tx = clampV(base + (b.inPlay && b.y < V.net ? (b.x - 480) * .40 : 0), V.left + 42, V.right - 42);
        let ty = b.inPlay && b.y < V.net + 10 && a === nearestRival ? clampV(b.y + 34, V.top + 44, V.net - 42) : 158;
        if (b.inPlay && b.y < V.net + 60 && Math.abs(b.x - a.x) < 155) tx = clampV(b.x + (i - 1) * 42, V.left + 38, V.right - 38);
        approach(a, tx, ty, a === nearestRival ? 168 : 118, dt);
      });
      if (V.pointPause > 0 && !V.finished) {
        V.pointPause -= dt;
        if (V.pointPause <= 0) prepareServe();
      }
      if (b.inPlay && V.pointPause <= 0) {
        const prevY = b.y; b.prevY = prevY;
        b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vz -= 620 * dt; b.vx *= Math.pow(.992, dt * 60); b.spin += dt * 6; b.hitGlow = Math.max(0, b.hitGlow - dt);
        V.trail.push({ x: b.x, y: b.y - b.z * .22, z: b.z, life: .24 }); if (V.trail.length > 9) V.trail.shift();
        // A low ball clips the top tape and drops back instead of passing through the net.
        if ((prevY - V.net) * (b.y - V.net) <= 0 && Math.abs(prevY - b.y) > .1 && b.z < 76 && !b.netTouched) {
          b.netTouched = true; b.vy *= -.26; b.vz = Math.max(92, b.vz * .24); b.vx *= .55; V.netFlash = .28; setStatus("TOP FİLEYE TAKILDI!");
          for (let i = 0; i < 8; i++) V.dust.push({ x: V.left + 5 + Math.random() * (V.right - V.left - 10), y: V.net, vx: (Math.random() - .5) * 90, vy: -35 - Math.random() * 35, life: .3, max: .3, color: "#fff3c9", size: 2 });
        }
        b.x = clampV(b.x, V.left - 24, V.right + 24);
        // AI returns the ball on the far side; sometimes the defence mistimes it.
        if (b.y < V.net - 22 && b.y > V.top + 18 && b.z < 118 && !b.aiTouched && nearestRival && Math.hypot(nearestRival.x - b.x, nearestRival.y - b.y) < 72) {
          b.aiTouched = true;
          if (Math.random() < .86) vAIHit(nearestRival, "away");
          else { nearestRival.swing = .2; setStatus("RAKİP TOPU KAÇIRDI!"); }
        }
        // A teammate can occasionally save a ball that is clearly on their side.
        if (b.y > V.net + 28 && b.y < V.bottom - 5 && b.z < 74 && !b.teamTouched) {
          const mate = teammates.reduce((best, a) => Math.hypot(a.x - b.x, a.y - b.y) < Math.hypot(best.x - b.x, best.y - b.y) ? a : best, teammates[0]);
          if (Math.hypot(mate.x - b.x, mate.y - b.y) < 48) { b.teamTouched = true; if (Math.random() < .48) vAIHit(mate, "home"); }
        }
        if (b.z <= 0) {
          b.z = 0; b.inPlay = false;
          const outside = b.x < V.left || b.x > V.right || b.y < V.top || b.y > V.bottom;
          const winner = outside ? (b.lastTouch === "home" ? "away" : "home") : (b.y < V.net ? "home" : "away");
          point(winner);
        }
      }
      V.netFlash = Math.max(0, V.netFlash - dt);
      V.dust = V.dust.filter(q => (q.life -= dt) > 0); V.dust.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 70 * dt; });
      V.trail.forEach(q => q.life -= dt); V.trail = V.trail.filter(q => q.life > 0);
    };
    const drawGame = () => {
      const sx = canvas.width / V.w, sy = canvas.height / V.h; g.setTransform(sx, 0, 0, sy, 0, 0); g.clearRect(0, 0, V.w, V.h);
      const sand = g.createLinearGradient(0, 0, 0, V.h); sand.addColorStop(0, "#d7c08d"); sand.addColorStop(.48, "#f0d49c"); sand.addColorStop(1, "#d5b47b"); g.fillStyle = sand; g.fillRect(0, 0, V.w, V.h);
      const sea = g.createLinearGradient(0, 0, 0, 90); sea.addColorStop(0, "#65b8cf"); sea.addColorStop(1, "#a3d9df"); g.fillStyle = sea; g.fillRect(0, 0, V.w, 54);
      for (let i = 0; i < 10; i++) { const yy = 13 + i * 4 + Math.sin(V.t * 1.3 + i) * 2; g.strokeStyle = i % 2 ? "rgba(255,255,255,.42)" : "rgba(26,111,137,.22)"; g.lineWidth = 2; g.beginPath(); g.moveTo((V.t * 26 + i * 97) % 1000 - 20, yy); g.bezierCurveTo(210, yy - 4, 580, yy + 3, 980, yy - 1); g.stroke(); }
      // Sunlit sand grain details.
      for (let i = 0; i < 230; i++) { const x = (i * 131 + 27) % 960, y = 62 + ((i * 79 + 17) % 545); g.fillStyle = i % 3 ? "rgba(130,91,43,.12)" : "rgba(255,255,255,.28)"; g.fillRect(x, y, i % 5 === 0 ? 3 : 2, 1); }
      // Court shadow, warm sand, regulation-like lines and safe space.
      g.save(); g.shadowColor = "rgba(84,54,23,.24)"; g.shadowBlur = 18; g.fillStyle = "#e5c58c"; g.fillRect(V.left - 5, V.top - 5, V.right - V.left + 10, V.bottom - V.top + 10); g.restore();
      g.fillStyle = "#e9c98f"; g.fillRect(V.left, V.top, V.right - V.left, V.bottom - V.top);
      for (let i = 0; i < 120; i++) { const x = V.left + (i * 53) % (V.right - V.left), y = V.top + (i * 37) % (V.bottom - V.top); g.fillStyle = i % 2 ? "rgba(155,111,51,.10)" : "rgba(255,247,216,.28)"; g.fillRect(x, y, 2, 1); }
      g.strokeStyle = "rgba(255,250,229,.96)"; g.lineWidth = 3; g.strokeRect(V.left + 1.5, V.top + 1.5, V.right - V.left - 3, V.bottom - V.top - 3);
      g.strokeStyle = "rgba(255,250,229,.7)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(V.left + 2, V.net); g.lineTo(V.right - 2, V.net); g.stroke();
      // A few calm beach props outside the boundary keep the view grounded.
      for (const [ux, uy, uc] of [[72, 112, "#df704f"], [888, 119, "#f4d36b"], [72, 506, "#5c9e86"], [888, 500, "#e28d61"]]) { g.fillStyle = "rgba(62,48,29,.17)"; g.beginPath(); g.ellipse(ux + 3, uy + 10, 30, 9, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = uc; g.beginPath(); g.arc(ux, uy, 15, Math.PI, 0); g.lineTo(ux + 15, uy + 3); g.lineTo(ux - 15, uy + 3); g.closePath(); g.fill(); g.fillStyle = "#8a5a35"; g.fillRect(ux - 2, uy + 2, 4, 20); }
      // Net and mesh are drawn above the playing surface.
      g.fillStyle = "rgba(30,48,45,.18)"; g.fillRect(V.left + 4, V.net + 8, V.right - V.left - 8, 5);
      g.fillStyle = "#6e4526"; g.fillRect(V.left - 4, V.net - 68, 9, 86); g.fillRect(V.right - 5, V.net - 68, 9, 86);
      g.fillStyle = "#d9d2c0"; g.fillRect(V.left - 2, V.net - 66, 4, 80); g.fillRect(V.right - 3, V.net - 66, 4, 80);
      g.fillStyle = "#fbf9f2"; g.fillRect(V.left, V.net - 62, V.right - V.left, 7); g.fillStyle = "#d9d2c0"; g.fillRect(V.left, V.net - 55, V.right - V.left, 2);
      g.fillStyle = "rgba(50,67,64,.50)"; g.fillRect(V.left, V.net - 53, V.right - V.left, 35);
      g.strokeStyle = "rgba(244,240,228,.78)"; g.lineWidth = 1; for (let x = V.left + 4; x < V.right; x += 9) { g.beginPath(); g.moveTo(x, V.net - 53); g.lineTo(x, V.net - 18); g.stroke(); } for (let y = V.net - 48; y < V.net - 18; y += 7) { g.beginPath(); g.moveTo(V.left, y); g.lineTo(V.right, y); g.stroke(); }
      g.fillStyle = "#d9534f"; g.fillRect(V.left - 4, V.net - 70, 9, 6); g.fillRect(V.right - 5, V.net - 70, 9, 6);
      // Team and player sprites, animated with the same pixel-character renderer as the village.
      const drawActor = a => {
        const bob = a.jump > 0 ? -Math.sin((a.jump / .28) * Math.PI) * 14 : a.walk ? Math.sin(a.phase * 2) * 2 : Math.sin(V.t * 2 + a.phase) * 1;
        g.fillStyle = "rgba(74,53,27,.25)"; g.beginPath(); g.ellipse(a.x, a.y + 2, 15, 5, 0, 0, Math.PI * 2); g.fill();
        const face = a.face == null ? (a.side === "home" ? 3 : 0) : a.face;
        const frame = a.swing > 0 ? 1 : a.walk ? [0, 1, 0, 3][Math.floor(a.phase * 1.3) % 4] : 0;
        const im = kare(a.avatar, face, frame); g.imageSmoothingEnabled = false; g.drawImage(im, a.x - 18, a.y - 43 + bob, 36, 48);
        g.fillStyle = "rgba(20,49,44,.78)"; const tagW = a.homeUser ? 68 : 48; g.fillRect(a.x - tagW / 2, a.y - 59 + bob, tagW, 13); g.fillStyle = a.homeUser ? "#ffe08a" : "#fff8e8"; g.font = "900 9px Manrope,system-ui,sans-serif"; g.textAlign = "center"; g.fillText(a.name.slice(0, 12), a.x, a.y - 50 + bob);
      };
      // Players are sorted by their court depth for natural overlap.
      [...actors].sort((a, b) => a.y - b.y).forEach(drawActor);
      // Ball shadow and short motion trail.
      const b = V.ball;
      for (const q of V.trail) { g.globalAlpha = Math.max(0, q.life / .24) * .28; g.fillStyle = "#fff8df"; g.beginPath(); g.arc(q.x, q.y, 3 + q.life * 9, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
      g.fillStyle = "rgba(43,42,32,.24)"; g.beginPath(); g.ellipse(b.x, b.y + 2, Math.max(4, 12 - b.z * .025), Math.max(2, 5 - b.z * .012), 0, 0, Math.PI * 2); g.fill();
      const bx = b.x, by = b.y - b.z * .22 - 12, br = 11;
      g.save(); g.translate(bx, by); g.rotate(b.spin); g.fillStyle = b.hitGlow > 0 ? "#fff8ce" : "#fffdf2"; g.beginPath(); g.arc(0, 0, br, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#b4a37c"; g.lineWidth = 1.6; g.stroke();
      g.strokeStyle = "#df6a4e"; g.lineWidth = 2; g.beginPath(); g.arc(-1, 0, 8, -1.05, 1.1); g.stroke(); g.beginPath(); g.arc(2, 0, 8, 2.1, 4.2); g.stroke(); g.restore();
      if (V.netFlash > 0) { g.fillStyle = `rgba(255,247,210,${V.netFlash * 1.2})`; g.fillRect(V.left, V.net - 60, V.right - V.left, 5); }
      for (const q of V.dust) { g.globalAlpha = Math.max(0, q.life / q.max); g.fillStyle = q.color; g.fillRect(q.x, q.y, q.size, q.size); } g.globalAlpha = 1;
      if (b.serving && V.server === "home") { g.strokeStyle = `rgba(255,224,138,${.45 + Math.sin(V.t * 5) * .2})`; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); g.moveTo(player.x, player.y - 36); g.lineTo(player.x + (player.x < 480 ? 80 : -80), player.y - 100); g.stroke(); g.setLineDash([]); }
      g.textAlign = "center"; g.font = "900 12px Manrope,system-ui,sans-serif"; g.fillStyle = "rgba(30,63,58,.78)"; g.fillText("SALVEA TAKIMI", 480, 595);
      g.fillStyle = "rgba(30,63,58,.62)"; g.font = "800 10px Manrope,system-ui,sans-serif"; g.fillText("RAKİP TAKIM", 480, 91);
      if (V.finished) { g.fillStyle = "rgba(12,32,33,.70)"; g.fillRect(0, 0, V.w, V.h); g.fillStyle = "#ffe08a"; g.font = "900 34px Manrope,system-ui,sans-serif"; g.fillText(V.homeScore > V.awayScore ? "MAÇ SENİN!" : "MAÇ BİTTİ", 480, 290); g.fillStyle = "#fff8e8"; g.font = "800 18px Manrope,system-ui,sans-serif"; g.fillText(`${V.homeScore}  -  ${V.awayScore}`, 480, 328); }
    };
    let active = true, vRaf = 0, lastFrame = performance.now(), resizeObs = null;
    const resize = () => { const r = canvas.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr)); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; drawGame(); } };
    if (typeof ResizeObserver !== "undefined") { resizeObs = new ResizeObserver(resize); resizeObs.observe(canvas); } else addEventListener("resize", resize);
    const vLoop = now => { if (!active) return; const dt = Math.min(.04, Math.max(0, (now - lastFrame) / 1000)); lastFrame = now; updateGame(dt || .016); drawGame(); vRaf = requestAnimationFrame(vLoop); };
    const vKeyDown = e => {
      if (!active) return;
      const key = e.key, map = { ArrowUp: "u", w: "u", W: "u", z: "u", ArrowDown: "d", s: "d", S: "d", ArrowLeft: "l", a: "l", A: "l", q: "l", ArrowRight: "r", d: "r", D: "r" };
      if (map[key]) vKeys[map[key]] = true;
      if ((e.code === "Space" || key === " " || key === "e" || key === "E" || key === "Enter") && !e.repeat) vHit();
      if (key === "Escape" && !e.repeat) vClose(false);
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    };
    const vKeyUp = e => {
      if (!active) return;
      const map = { ArrowUp: "u", w: "u", W: "u", z: "u", ArrowDown: "d", s: "d", S: "d", ArrowLeft: "l", a: "l", A: "l", q: "l", ArrowRight: "r", d: "r", D: "r" };
      if (map[e.key]) vKeys[map[e.key]] = false;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    };
    const bindHold = (el, key) => {
      let pid = null;
      const down = e => { e.preventDefault(); e.stopPropagation(); pid = e.pointerId; vKeys[key] = true; try { el.setPointerCapture(pid); } catch (_) {} };
      const up = e => { if (pid !== null && e.pointerId !== pid) return; pid = null; vKeys[key] = false; };
      el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("lostpointercapture", up);
    };
    panel.querySelectorAll("[data-vdir]").forEach(el => bindHold(el, el.dataset.vdir));
    panel.querySelector("#mh-vly-hit").addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); vHit(); });
    panel.querySelector("#mh-vly-close").addEventListener("click", () => vClose(false));
    replayEl.addEventListener("click", () => { newMatch(); helpEl.textContent = "PC: WASD / yön tuşları ile hareket et, SPACE veya E ile vur. Telefonda yön tuşlarını kullan."; });
    addEventListener("keydown", vKeyDown, true); addEventListener("keyup", vKeyUp, true);
    function vClose(force) {
      if (!active) return; active = false; cancelAnimationFrame(vRaf); if (resizeObs) resizeObs.disconnect(); else removeEventListener("resize", resize);
      removeEventListener("keydown", vKeyDown, true); removeEventListener("keyup", vKeyUp, true); Object.keys(vKeys).forEach(q => vKeys[q] = false); panel.remove();
      voleybolAktif = false; voleybolKapatFn = null; dur = false; geciste = false; joy.x = joy.y = 0; tus.u = tus.d = tus.l = tus.r = 0; ui();
      if (!force) { bil("Sahadan ayrıldın. İyi oyunlar!"); nota(430, .08, .025, "square", .004, false); }
    }
    voleybolKapatFn = vClose;
    panel.querySelector("#mh-vly-close").focus({ preventScroll: true });
    resize(); drawGame(); vRaf = requestAnimationFrame(vLoop);
  };
  const menu = ac2 => { kok.querySelector("#mh-dm")?.remove(); if (!ac2) { dur = false; ui(); return; } dur = true; ui(); const e = ekran(`<div class="mh-men"><h2>Duraklatıldı</h2><button class="mh-bt a" id="m1">Devam et</button><button class="mh-bt" id="m2"></button><button class="mh-bt" id="m5"></button><button class="mh-bt" id="m6">Meslek rehberi</button><button class="mh-bt" id="m7"></button><button class="mh-bt" id="m3">Karakteri değiştir</button><button class="mh-bt" id="m4">Mahalleden çık</button></div>`); e.id = "mh-dm"; e.style.background = "#0f211acc";
    const ses = () => { e.querySelector("#m2").textContent = "Ses efektleri: " + LBL[sfxL]; e.querySelector("#m5").textContent = "Müzik: " + LBL[musL]; }; ses(); e.querySelector("#m1").onclick = () => menu(false); e.querySelector("#m6").onclick = () => { e.remove(); msRh(); }; const mg = () => { e.querySelector("#m7").textContent = "Mini harita: " + (msMmGiz ? "Kapalı" : "Açık"); }; mg(); e.querySelector("#m7").onclick = () => { msMmGiz ^= 1; try { localStorage.setItem("mh_mmg", msMmGiz); } catch (_) {} mg(); };
    e.querySelector("#m2").onclick = () => { sfxL = (sfxL + 1) % 4; sesHazir(); seviye(); nota(660, .1, .05, "square", .005, false); ses(); }; e.querySelector("#m5").onclick = () => { musL = (musL + 1) % 4; sesHazir(); seviye(); ses(); }; e.querySelector("#m3").onclick = () => { e.remove(); karakter(true); }; e.querySelector("#m4").onclick = () => { k.x = p.x; k.y = p.y; k.v = 2; kaydet(); location.hash = "#/home"; }; };
  $("mh-mn").onclick = () => menu(true); $("mh-hp").onclick = () => msHarAc();
  const karakter = degis => new Promise(bit => { const o = { sac: "#5a3a22", stil: 1, gom: "#6c3df4", kiy: 0, sap: 0, ten: "#f1c9a0", pant: "#44558f", cins: 0, sak: 0, ...(k.p || {}) };
    const e = ekran(`<div class="mh-kart"><div class="l"><canvas width="24" height="32"></canvas><button class="mh-bt a" id="ok">Mahalleye gir</button></div><div class="mh-opt" id="op"><h2>Karakterini seç</h2><small>Görünürsün: ${adim.replace(/</g, "")}</small></div></div>`);
    const pv = e.querySelector("canvas").getContext("2d"), op = e.querySelector("#op"); let yon = 0, fr = 0, sy = 0; const btn = [];
    const yen = () => { pv.clearRect(0, 0, 24, 32); pv.drawImage(kare(o, yon, [0, 1, 0, 3][fr % 4]), 0, 0); btn.forEach(([b, al, v, iz]) => { b.hidden = !!iz && !iz(o.cins | 0).includes(v); b.classList.toggle("s", String(o[al]) === String(v)); }); gr.forEach(([h, s, , iz]) => { h.hidden = s.hidden = !!iz && iz(o.cins | 0).length === 0; }); };
    const gr = [], uygun = () => { for (const [, , al, iz] of gr) { const ok = iz ? iz(o.cins | 0) : null; if (ok && !ok.includes(o[al])) o[al] = ok[0]; } };
    const grup = (bas, al, liste, renkli, iz) => { const h = document.createElement("small"); h.textContent = bas; const s = document.createElement("div"); s.className = "mh-sec"; liste.forEach((v, i) => { const b = document.createElement("button"), val = renkli ? v : i; if (renkli) b.innerHTML = `<i style="background:${v}"></i>`; else b.textContent = v; b.onclick = () => { o[al] = val; if (al === "cins") uygun(); yen(); }; btn.push([b, al, val, iz]); s.append(b); }); op.append(h, s); gr.push([h, s, al, iz]); };
    grup("Görünüm", "cins", ["Kız", "Erkek"]); grup("Saç stili", "stil", STIL, 0, c => c ? [0, 5, 6, 7, 4] : [0, 1, 2, 3, 4]); grup("Saç rengi", "sac", ["#2b1d14", "#5a3a22", "#a8692e", "#e0b24a", "#c9453f", "#d9d2e8"], 1); grup("Sakal / bıyık", "sak", SAK, 0, c => c ? [0, 1, 2, 3] : []); grup("Kıyafet", "kiy", KIY, 0, c => c ? [0, 1, 3, 4, 5] : [0, 1, 2, 3]); grup("Kıyafet rengi", "gom", ["#6c3df4", "#e0584f", "#2f8f6b", "#3f6fb5", "#e8a33d", "#d96aa8", "#f4f0e4", "#3a3a44"], 1); grup("Pantolon", "pant", ["#44558f", "#5a4636", "#2f3b34", "#7a3f4a", "#3a3a44"], 1); grup("Şapka", "sap", SAP); grup("Ten", "ten", ["#f8d9b8", "#f1c9a0", "#d9a77a", "#a96f45", "#7a4a2b"], 1);
    const an = setInterval(() => { fr++; if (fr % 10 === 0) yon = [0, 2, 3, 1][(++sy) % 4]; yen(); }, 140); yen();
    e.querySelector("#ok").onclick = () => { clearInterval(an); k.p = o; benO = null; kaydet(); e.remove(); sesHazir(); bit(); if (degis) menu(false); }; });
// ---------- ÇARŞI: oyuncu tezgâhları + talep panosu (BAŞLA) ----------
const crT = {}, crP = {}, crQ = {}, crSt = { pt: "liste" }; let crAcik = null, crBen = -1, crMes = 0, crTp = 0, crBas = false;
const AWN = ["#d9534f", "#4a7fd6", "#2f8f6b", "#e8a33d", "#d96aa8", "#8a5acb", "#1fb5b0", "#f26b3a", "#7fbf3f", "#8a2f4a", "#2b3a67", "#f2c230"], AWNN = ["Kırmızı", "Mavi", "Yeşil", "Turuncu", "Pembe", "Mor", "Turkuaz", "Mercan", "Fıstık", "Bordo", "Lacivert", "Altın"];
const crSw = id => /^kilic[0-9]$/.test(id) || id === "araba";
const crOk = id => typeof id === "string" && (id === "araba" ? true : crSw(id) ? !!SVK[+id[5]] : !!(msE[id] && msE[id][1]));
const crAd = id => id === "araba" ? "At Arabası" : crSw(id) ? SVK[+id[5]].ad : msE[id][0];
const crTaban = id => id === "araba" ? AR_FY : crSw(id) ? SVK[+id[5]].fy : msE[id][1];
const crEsc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const crH = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const crIc = {}, crImg = id => msD[id] ? '<img class="cri" src="' + (crIc[id] || (crIc[id] = msI(id).toDataURL())) + '">' : '<span class="cri"></span>';
const crSigar = (id, n) => { if (id === "araba") return !k.araba; if (crSw(id)) return (k.kilic | 0) < +id[5] + 1; const kp = msKap(); return !(!k.env[id] && Object.keys(k.env).length >= kp.tur) && (k.env[id] || 0) + n <= kp.yig; };
const crEnv = () => { const l = Object.keys(k.env).filter(id => crOk(id) && k.env[id] > 0).map(id => ({ id, n: k.env[id] })), s = (k.kilic | 0) - 1; if (s >= 0 && SVK[s]) l.push({ id: "kilic" + s, n: 1 }); if (k.araba) l.push({ id: "araba", n: 1 }); return l; };
const crKat = () => [...Object.keys(msE).filter(id => msE[id][1] && msD[id]), ...SVK.map((_, i) => "kilic" + i), "araba"];
const crVar = id => Object.values(crT).some(t => t.i && t.i[id]);
const crRef = s => msFb.ref(msFb.db, "mahalleTezgah/" + msOda + "/" + s);
const crHata = (e, m) => { console.error("MH çarşı", e); bil(m + ": " + ((e && (e.code || e.message)) || "?")); };
const crSty = document.createElement("style"); crSty.textContent = ".cr .crl{display:flex;flex-direction:column;gap:6px;max-height:44vh;overflow-y:auto}.cr-r{display:flex;align-items:center;gap:8px;background:#e9e2cc;border:3px solid #1d3a2f40;padding:5px 8px;clip-path:var(--k)}.cri{width:28px;height:28px;image-rendering:pixelated;flex:none}.cr-m{flex:1;min-width:0;display:flex;flex-direction:column;font-size:14px;font-weight:700}.cr-m em{font-style:normal;font-size:12px;color:#2f8f6b}.cr-q{display:flex;align-items:center;gap:4px;font-weight:700}.cr .cr-k{font-family:inherit;font-weight:700;color:#1d3a2f;background:#f4f0e4;border:3px solid #1d3a2f;min-height:32px;min-width:32px;padding:0 8px;clip-path:var(--k);cursor:pointer}.cr .cr-k.cr-b{background:#ffd257}.cr .cr-k:disabled{opacity:.45}.cr .cr-k.s{background:#ffe9a8}.cr-g{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}.cr-c{position:relative;aspect-ratio:1;display:grid;place-items:center;padding:0!important}.cr-c.s{background:#e6dcff!important;border-color:#6c3df4!important}.cr-c b{position:absolute;right:3px;bottom:0;font-size:12px}.cr-f{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:13px;font-weight:700}.cr-f span{min-width:28px;text-align:center}"; crSty.textContent += `.cr{background:linear-gradient(160deg,#fbf9f2,#efe7cf)!important;animation:crIn .3s cubic-bezier(.2,1.2,.4,1)}@keyframes crIn{from{transform:translateY(16px) scale(.96);opacity:0}to{transform:none;opacity:1}}.cr-in{width:60px;min-height:32px;text-align:center;font-family:inherit;font-weight:700;font-size:15px;color:#1d3a2f;background:#fffdf5;border:3px solid #1d3a2f;clip-path:var(--k);outline:none;padding:0 4px}.cr-in:focus{background:#fff3c4}.cr .cr-k.cr-b{background:linear-gradient(110deg,#ffd257 40%,#fff3b0 50%,#ffd257 60%);background-size:200% 100%;animation:crSh 3s linear infinite}.cr .cr-k.cr-b:disabled{animation:none;background:#d9cfae}@keyframes crSh{to{background-position:-200% 0}}.cr .cr-k:not(:disabled):active{transform:scale(.94)}.cr-pvw{display:flex;align-items:center;justify-content:center;gap:10px}.cr-pv{width:144px;height:150px;image-rendering:pixelated;border:3px solid #1d3a2f}.cr-sw{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.cr .cr-k.cr-s{background:var(--c)!important;min-height:30px;padding:0;transition:transform .15s}.cr .cr-k.cr-s:hover{transform:translateY(-2px) scale(1.08)}.cr .cr-k.cr-s.s{outline:3px solid #1d3a2f;outline-offset:2px;animation:crP 1.2s infinite}@keyframes crP{50%{transform:scale(1.1)}}`; document.head.append(crSty); ctx.leave && ctx.leave(() => crSty.remove());
// -- sunucu dinleme
const crBasla = () => { if (crBas || !msFb) return; crBas = true;
  const rf = msFb.ref(msFb.db, "mahalleTezgah/" + msOda), al = sn => { const v = sn.val(); if (/^\d+$/.test(sn.key) && +sn.key < CRS.length && v && typeof v.u === "string") crT[sn.key] = crTemiz(v); else delete crT[sn.key]; crYen(); };
  msUnsub.push(msFb.onChildAdded(rf, al, e => crHata(e, "Tezgâhlar okunamadı")), msFb.onChildChanged(rf, al), msFb.onChildRemoved(rf, sn => { delete crT[sn.key]; crYen(); }));
  const tf = msFb.ref(msFb.db, "mahalleTalep/" + msOda), tl = sn => { const v = sn.val(); if (v && typeof v.u === "string") crP[sn.key] = v; else delete crP[sn.key]; if (crAcik && crAcik.pano) crYenile(); };
  msUnsub.push(msFb.onChildAdded(tf, tl, e => console.error("MH talep okuma", e)), msFb.onChildChanged(tf, tl), msFb.onChildRemoved(tf, sn => { delete crP[sn.key]; if (crAcik && crAcik.pano) crYenile(); }));
  const iv = setInterval(() => { if (basladi && crBen >= 0 && crT[crBen] && crT[crBen].g > 0) crTopla(); }, 3000); msUnsub.push(() => { crBas = false; clearInterval(iv); }); };
const crYen = () => { crBen = -1; for (const s in crT) if (crT[s].u === kimlik) { crBen = +s; break; } if (basladi && crBen >= 0 && crT[crBen].g > 0) crTopla(); if (crAcik) crYenile(); };
const crTopla = async () => { if (crTp || crBen < 0 || !msFb) return; crTp = 1; let al = 0; try { const r = await msFb.runTransaction(crRef(crBen), cur => { al = 0; if (!cur || cur.u !== kimlik || !(cur.g > 0)) return; al = cur.g; return { ...cur, g: 0 }; }); if (r.committed && al > 0) { k.para += al; kaydet(); msBulutKaydet(1); msHud(); bil("Tezgâhından " + al + " altın kazandın!"); [784, 988, 1175].forEach((f, i) => nota(f, .12, .04, "triangle", .004, false, ac && ac.currentTime + i * .07)); } } catch (e) { crHata(e, "Kazanç alınamadı"); } crTp = 0; };
// -- paneller
const crKapa = () => { if (!crAcik) return; crAcik.e.remove(); crAcik = null; dur = false; ui(); };
const crGoster = o => { if (crAcik) crAcik.e.remove(); else { dur = true; ui(); } const e = ekran('<div class="ms-pn cr"></div>'); e.style.background = "#0f211acc"; crAcik = { e, ...o }; crInKur(e.firstChild); crYenile(true); };
const crYenile = ilk => { if (!crAcik) return; const box = crAcik.e.firstChild, l0 = box.querySelector(".crl"), sc = l0 ? l0.scrollTop : 0; const ae = document.activeElement, fk = ae && ae.classList && ae.classList.contains("cr-in") && box.contains(ae) ? [ae.dataset.k, ae.dataset.id, ae.value, ae.selectionStart] : null; try { box.innerHTML = crAcik.yap(); } catch (er) { console.error("MH çarşı panel", er); box.innerHTML = '<div class="ms-ac">Panel hatası</div><div class="ms-bt"><button class="mh-bt a" data-a="x">Kapat</button></div>'; } const l = box.querySelector(".crl"); if (l && !ilk) l.scrollTop = sc; if (fk) { const ni = [...box.querySelectorAll(".cr-in")].find(x => x.dataset.k === fk[0] && x.dataset.id === fk[1]); if (ni) { ni.value = fk[2]; ni.focus(); try { ni.setSelectionRange(fk[3], fk[3]); } catch (_) {} } } crPrev(box); box.onclick = ev => { const b = ev.target.closest("[data-a]"); if (b && !b.disabled) crEylem(b.dataset.a, b.dataset.id, b.dataset.v); }; };
const crBas2 = (b, a) => '<div class="ms-bas"><div><h2>' + b + '</h2><small>' + a + '</small></div><div class="ms-pr"><b>' + k.para + '</b></div></div>';
const crYapBos = s => crBas2("Boş tezgâh", "Çarşı · " + (s + 1) + ". tezgâh") + '<div class="ms-ac">' + (crBen >= 0 ? "Zaten bir tezgâhın var (" + (crBen + 1) + ". tezgâh). Herkes tek tezgâh açabilir." : "Tezgâh açmak " + CRUC + " altın, bir kereye mahsus. Ürünlerini koyarsın; sen çevrimdışıyken de satılır, kazancın tezgâhta birikir ve oyuna girince sana verilir. Kapatırsan ücret iade edilmez.") + '</div><div class="ms-bt">' + (crBen < 0 ? '<button class="mh-bt a" data-a="ac"' + (k.para < CRUC ? " disabled" : "") + '>Aç (' + CRUC + ' altın)</button>' : "") + '<button class="mh-bt" data-a="x">Kapat</button></div>';
const crYapMus = (s, v) => { const rows = Object.keys(v.i || {}).filter(crOk).map(id => { const it = v.i[id], sw = crSw(id), key = s + ":" + id, q = sw ? 1 : Math.max(1, Math.min(it.n, (crQ[key] | 0) || 1)); crQ[key] = q; return '<div class="cr-r">' + crImg(id) + '<div class="cr-m"><b>' + crEsc(crAd(id)) + '</b><em>' + it.f + ' altın · stokta ' + it.n + '</em></div>' + (sw ? "" : '<div class="cr-q"><button class="cr-k" data-a="q" data-id="' + id + '" data-v="-1">−</button><input class="cr-in" inputmode="numeric" autocomplete="off" maxlength="5" data-k="q" data-id="' + id + '" value="' + q + '"><button class="cr-k" data-a="q" data-id="' + id + '" data-v="1">+</button><button class="cr-k" data-a="q" data-id="' + id + '" data-v="max">Hepsi</button></div>') + '<button class="cr-k cr-b" data-a="al" data-id="' + id + '" data-f="' + it.f + '"' + (k.para < it.f * q ? " disabled" : "") + '>Al ' + it.f * q + '</button></div>'; }).join("");
  return crBas2(crEsc(v.a) + " Tezgâhı", "Çarşı · " + (crAcik.s + 1) + ". tezgâh") + '<div class="crl">' + (rows || '<div class="ms-ac">Bu tezgâhta şu an ürün yok.</div>') + '</div><div class="ms-bt"><button class="mh-bt a" data-a="x">Kapat</button></div>'; };
const crYapBen = (s, v) => { const ids = Object.keys(v.i || {}).filter(crOk), env = crEnv(); if (!env.find(x => x.id === crSt.sec)) { crSt.sec = env[0] ? env[0].id : null; if (crSt.sec) { crSt.n = 1; crSt.f = Math.max(1, Math.round(crTaban(crSt.sec) * 1.2)); } } const cur = env.find(x => x.id === crSt.sec); if (cur) { crSt.n = Math.max(1, Math.min(cur.n, crSt.n | 0 || 1)); crSt.f = Math.max(1, Math.min(99999, crSt.f | 0 || 1)); }
  const rows = ids.map(id => { const it = v.i[id]; return '<div class="cr-r">' + crImg(id) + '<div class="cr-m"><b>' + crEsc(crAd(id)) + ' ×' + it.n + '</b><em>tanesi ' + it.f + ' altın</em></div><button class="cr-k" data-a="geri" data-id="' + id + '">Geri al</button></div>'; }).join("");
  const grid = env.map(x => '<button class="cr-k cr-c' + (x.id === crSt.sec ? " s" : "") + '" data-a="sec" data-id="' + x.id + '">' + crImg(x.id) + (x.n > 1 ? '<b>' + x.n + '</b>' : "") + '</button>').join("");
  const form = cur ? '<div class="ms-ac"><b>' + crEsc(crAd(cur.id)) + '</b> · önerilen ' + crTaban(cur.id) + ' altın</div><div class="cr-f">' + (crSw(cur.id) ? "" : 'Adet <button class="cr-k" data-a="n" data-v="-5">−5</button><button class="cr-k" data-a="n" data-v="-1">−</button><input class="cr-in" inputmode="numeric" autocomplete="off" maxlength="5" data-k="n" data-id="" value="' + crSt.n + '"><button class="cr-k" data-a="n" data-v="1">+</button><button class="cr-k" data-a="n" data-v="5">+5</button><button class="cr-k" data-a="n" data-v="max">Hepsi</button>') + '</div><div class="cr-f">Fiyat <button class="cr-k" data-a="f" data-v="-10">−10</button><button class="cr-k" data-a="f" data-v="-1">−</button><input class="cr-in" inputmode="numeric" autocomplete="off" maxlength="5" data-k="f" data-id="" value="' + crSt.f + '"><button class="cr-k" data-a="f" data-v="1">+</button><button class="cr-k" data-a="f" data-v="10">+10</button></div><button class="cr-k cr-b cr-koy" data-a="koy">Tezgâha koy (' + (crSw(cur.id) ? 1 : crSt.n) + ' × ' + crSt.f + ')</button>' : '<div class="ms-ac">Satılacak ürünün yok. Avlan, topla, sonra tezgâha koy. (Aletler satılmaz.)</div>';
  return crBas2("Tezgâhım", "Çarşı · " + (s + 1) + ". tezgâh" + (v.g > 0 ? " · bekleyen " + v.g + " altın" : "")) + crSekme() + '<div class="crl">' + (crSt.bt === "gor" ? crGorHtml(v) : '<small>Tezgâhta (' + ids.length + '/' + CRMAX + ')</small>' + (rows || '<div class="ms-ac">Tezgâhın boş.</div>') + '<small>Çantandan koy</small><div class="cr-g">' + grid + '</div>' + form) + '</div><div class="ms-bt"><button class="mh-bt" data-a="kapat">Tezgâhı kapat</button><button class="mh-bt a" data-a="x">Kapat</button></div>'; };
const crYapPano = () => { const now = Date.now(), sen = Object.values(crP).filter(x => x.u === kimlik).length;
  const liste = Object.entries(crP).filter(([, x]) => crOk(x.i) && now - (x.t || now) < 6048e5).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).map(([key, x]) => '<div class="cr-r">' + crImg(x.i) + '<div class="cr-m"><b>' + crEsc(crAd(x.i)) + ' ×' + (x.n | 0) + '</b><em>' + crEsc(x.a) + ' · tanesine ' + (x.f | 0) + ' altın' + (crVar(x.i) ? " · tezgâhta var ✓" : "") + '</em></div>' + (x.u === kimlik ? '<button class="cr-k" data-a="tsil" data-id="' + key + '">Sil</button>' : "") + '</div>').join("");
  let gov; if (crSt.pt === "yeni") { const kat = crKat(); if (!kat.includes(crSt.ts)) { crSt.ts = kat[0]; crSt.tn = 1; crSt.tf = Math.max(1, Math.round(crTaban(kat[0]) * 1.2)); } const grid = kat.map(id => '<button class="cr-k cr-c' + (id === crSt.ts ? " s" : "") + '" data-a="tsec" data-id="' + id + '">' + crImg(id) + '</button>').join(""); gov = '<div class="crl"><div class="cr-g">' + grid + '</div><div class="ms-ac"><b>' + crEsc(crAd(crSt.ts)) + '</b> · önerilen ' + crTaban(crSt.ts) + ' altın</div><div class="cr-f">Adet <button class="cr-k" data-a="tn" data-v="-1">−</button><input class="cr-in" inputmode="numeric" autocomplete="off" maxlength="5" data-k="tn" data-id="" value="' + crSt.tn + '"><button class="cr-k" data-a="tn" data-v="1">+</button></div><div class="cr-f">Teklif (tanesi) <button class="cr-k" data-a="tf" data-v="-10">−10</button><button class="cr-k" data-a="tf" data-v="-1">−</button><input class="cr-in" inputmode="numeric" autocomplete="off" maxlength="5" data-k="tf" data-id="" value="' + crSt.tf + '"><button class="cr-k" data-a="tf" data-v="1">+</button><button class="cr-k" data-a="tf" data-v="10">+10</button></div><button class="cr-k cr-b" data-a="tekle"' + (sen >= 3 ? " disabled" : "") + '>Panoya as (' + sen + '/3)</button></div>'; } else gov = '<div class="crl">' + (liste || '<div class="ms-ac">Henüz talep yok. Çarşıda olmasını istediğin bir ürün için talep as; satıcılar görür.</div>') + '</div>';
  return crBas2("Talep Panosu", "Çarşıda görmek istediklerin") + '<div class="ms-tb"><button class="mh-bt' + (crSt.pt === "yeni" ? "" : " s") + '" data-a="ptab" data-v="liste">Talepler</button><button class="mh-bt' + (crSt.pt === "yeni" ? " s" : "") + '" data-a="ptab" data-v="yeni">Talep ekle</button></div>' + gov + '<div class="ms-bt"><button class="mh-bt a" data-a="x">Kapat</button></div>'; };
const crTezgah = s => { if (!msFb || !crBas) return bil("Çarşı sunucuya bağlanınca açılır, biraz bekle"); crGoster({ s, yap: () => { const v = crT[s]; return !v ? crYapBos(s) : v.u === kimlik ? crYapBen(s, v) : crYapMus(s, v); } }); };
const crPano = () => { if (!msFb || !crBas) return bil("Pano sunucuya bağlanınca açılır, biraz bekle"); crGoster({ pano: 1, yap: crYapPano }); };
const crEylem = (a, id, v) => { sesHazir();
  if (a === "arAl") return arAl(); if (a === "arGet") { if (!arSur && !arYol) { k.arPos = null; kaydet(); bil("Araban dükkânın önüne getirildi"); crYenile(); } return; } if (a === "x") return crKapa(); if (a === "ac") return crAcT(crAcik.s);
  if (a === "q") { const s = crAcik.s, key = s + ":" + id, it = crT[s] && crT[s].i && crT[s].i[id]; if (it) crQ[key] = v === "max" ? it.n : Math.max(1, Math.min(it.n, ((crQ[key] | 0) || 1) + +v)); return crYenile(); }
  if (a === "al") return crAl(crAcik.s, id, crQ[crAcik.s + ":" + id] | 0 || 1);
  if (a === "sec") { crSt.sec = id; crSt.n = 1; crSt.f = Math.max(1, Math.round(crTaban(id) * 1.2)); return crYenile(); }
  if (a === "n") { crSt.n = v === "max" ? 1e9 : Math.max(1, (crSt.n | 0) + +v); return crYenile(); }
  if (a === "f") { crSt.f = Math.max(1, Math.min(99999, (crSt.f | 0) + +v)); return crYenile(); }
  if (a === "koy") return crKoy(crSt.sec, crSt.n | 0, crSt.f | 0); if (a === "geri") return crGeri(id); if (a === "kapat") return crTezKapat();
  if (a === "btab") { crSt.bt = v; return crYenile(); } if (a === "pg") { crSt.pg = !crSt.pg; return crYenile(); } if (a === "gc" || a === "gd" || a === "gs") return crGor(a[1], +v);
  if (a === "ptab") { crSt.pt = v; return crYenile(); }
  if (a === "tsec") { crSt.ts = id; crSt.tn = 1; crSt.tf = Math.max(1, Math.round(crTaban(id) * 1.2)); return crYenile(); }
  if (a === "tn") { crSt.tn = Math.max(1, Math.min(20, (crSt.tn | 0) + +v)); return crYenile(); }
  if (a === "tf") { crSt.tf = Math.max(1, Math.min(99999, (crSt.tf | 0) + +v)); return crYenile(); }
  if (a === "tekle") return crTalepEkle(crSt.ts, crSt.tn | 0, crSt.tf | 0); if (a === "tsil") return crTalepSil(id); };
// -- işlemler (sunucu tek doğru kaynak; önce yerelden düş, sunucu reddederse geri ver)
const crAcT = async s => { if (crMes || crBen >= 0 || !msFb) return; if (k.para < CRUC) return bil("Altının yetmiyor: " + CRUC); crMes = 1; k.para -= CRUC; kaydet(); msHud(); let ok = false, er = null; try { const r = await msFb.runTransaction(crRef(s), cur => { if (cur && cur.u && cur.u !== kimlik) return; return cur && cur.u === kimlik ? cur : { u: kimlik, a: adim, t: Date.now(), g: 0 }; }); ok = r.committed; } catch (e) { er = e; }
  if (!ok) { k.para += CRUC; kaydet(); msHud(); crMes = 0; return er ? crHata(er, "Tezgâh açılamadı") : bil("Bu tezgâh az önce başkası tarafından alındı!"); } msBulutKaydet(1); crMes = 0; bil("Tezgâhın hazır!"); nota(880, .2, .05, "square", .01, false); crYenile(); };
const crKoy = async (id, n, f) => { const s = crBen, v = crT[s]; if (crMes || s < 0 || !v || !id || !crOk(id) || n < 1 || f < 1) return; if (!(v.i && v.i[id]) && Object.keys(v.i || {}).length >= CRMAX) return bil("Tezgâh dolu (en çok " + CRMAX + " çeşit)");
  if (id === "araba") { if (!k.araba) return bil("Araban yok"); n = 1; } else if (crSw(id)) { if ((k.kilic | 0) - 1 !== +id[5]) return bil("Sadece en iyi kılıcını satabilirsin"); n = 1; } else if ((k.env[id] || 0) < n) return bil("Çantanda yeterli yok");
  crMes = 1; if (id === "araba") { if (arSur) arIn(); k.araba = 0; k.arPos = null; } else if (crSw(id)) k.kilic -= 1; else { k.env[id] -= n; if (k.env[id] <= 0) delete k.env[id]; } kaydet(); msBulutKaydet(1); let ok = false, er = null;
  try { const r = await msFb.runTransaction(crRef(s), cur => { if (!cur || cur.u !== kimlik) return; const ni = { ...(cur.i || {}) }, x = ni[id]; if (!x && Object.keys(ni).length >= CRMAX) return; ni[id] = { n: (x ? x.n : 0) + n, f }; return { ...cur, i: ni }; }); ok = r.committed; } catch (e) { er = e; }
  if (!ok) { if (id === "araba") k.araba = 1; else if (crSw(id)) k.kilic = Math.max(k.kilic | 0, +id[5] + 1); else k.env[id] = (k.env[id] || 0) + n; kaydet(); msBulutKaydet(1); if (er) crHata(er, "Tezgâha konamadı"); else bil("Tezgâha konamadı, ürün çantana döndü"); } else { bil(crAd(id) + " tezgâha kondu"); nota(660, .1, .04, "triangle", .005, false); } crMes = 0; crYenile(); };
const crGeri = async id => { const s = crBen, it = crT[s] && crT[s].i && crT[s].i[id]; if (crMes || !it) return; if (id === "araba") { if (k.araba) return bil("Zaten bir araban var."); } else if (crSw(id)) { if ((k.kilic | 0) >= +id[5] + 1) return bil("Zaten bu kılıçtan iyisine sahipsin."); } else if (!crSigar(id, it.n)) return bil("Çantana sığmaz!"); crMes = 1; let al = null;
  try { const r = await msFb.runTransaction(crRef(s), cur => { al = null; const x = cur && cur.u === kimlik && cur.i && cur.i[id]; if (!x) return; al = x; const ni = { ...cur.i }; delete ni[id]; return { ...cur, i: ni }; }); if (r.committed && al) { if (id === "araba") { k.araba = 1; k.arPos = null; } else if (crSw(id)) k.kilic = Math.max(k.kilic | 0, +id[5] + 1); else msEkle(id, al.n, true); kaydet(); msBulutKaydet(1); bil(crAd(id) + " çantana döndü"); } } catch (e) { crHata(e, "Geri alınamadı"); } crMes = 0; crYenile(); };
const crTezKapat = async () => { const s = crBen, v = crT[s]; if (crMes || !v) return; if (Object.keys(v.i || {}).length || v.g > 0) return bil("Önce ürünlerini geri al"); crMes = 1; try { await msFb.remove(crRef(s)); bil("Tezgâh kapatıldı"); } catch (e) { crHata(e, "Kapatılamadı"); } crMes = 0; crKapa(); };
const crAl = async (s, id, n) => { const v = crT[s], it = v && v.i && v.i[id]; if (crMes || !it || !crOk(id)) return; if (v.u === kimlik) return; if (id === "araba") { n = 1; if (k.araba) return bil("Zaten bir araban var."); } else if (crSw(id)) { n = 1; if ((k.kilic | 0) >= +id[5] + 1) return bil("Zaten bu kılıçtan iyisine sahipsin."); } else if (n > it.n) return bil("Stok yetmiyor"); else if (!crSigar(id, n)) return bil("Çantana sığmaz!");
  const f = it.f, top = f * n; if (k.para < top) return bil("Altının yetmiyor: " + top); crMes = 1; k.para -= top; kaydet(); msHud(); let ok = false, er = null;
  try { const r = await msFb.runTransaction(crRef(s), cur => { const x = cur && cur.i && cur.i[id]; if (!x || x.n < n || x.f !== f || cur.u !== v.u) return; const ni = { ...cur.i }; if (x.n - n > 0) ni[id] = { n: x.n - n, f: x.f }; else delete ni[id]; return { ...cur, i: ni, g: (cur.g || 0) + top }; }); ok = r.committed; } catch (e) { er = e; }
  if (!ok) { k.para += top; kaydet(); msHud(); crMes = 0; crYenile(); return er ? crHata(er, "Satın alınamadı") : bil("Ürün az önce satıldı ya da fiyat değişti"); }
  if (id === "araba") { k.araba = 1; k.arPos = null; } else if (crSw(id)) svKilicAl(+id[5]); else msEkle(id, n, true); kaydet(); msBulutKaydet(1); crQ[s + ":" + id] = 1; bil(crAd(id) + (n > 1 ? " ×" + n : "") + " satın aldın (-" + top + ")"); [784, 988].forEach((fr, i) => nota(fr, .1, .04, "triangle", .004, false, ac && ac.currentTime + i * .06)); crMes = 0; crYenile(); };
const crTalepEkle = async (id, n, f) => { if (!crOk(id) || n < 1 || f < 1) return; if (Object.values(crP).filter(x => x.u === kimlik).length >= 3) return bil("En fazla 3 talebin olabilir"); try { await msFb.push(msFb.ref(msFb.db, "mahalleTalep/" + msOda), { u: kimlik, a: adim, i: id, n, f, t: msFb.serverTimestamp() }); bil("Talebin panoya asıldı"); crSt.pt = "liste"; crYenile(); } catch (e) { crHata(e, "Talep eklenemedi"); } };
const crTalepSil = key => { msFb.remove(msFb.ref(msFb.db, "mahalleTalep/" + msOda + "/" + key)).catch(e => crHata(e, "Silinemedi")); };
// -- tente / süs / gece
const crTemiz = v => { const o = { u: v.u, a: String(v.a == null ? "" : v.a).slice(0, 24), g: Math.max(0, Math.min(1e9, +v.g | 0)), t: +v.t || 0, i: {} };
  o.c = Number.isInteger(v.c) && v.c >= 0 && v.c < AWN.length ? v.c : crH(v.u) % 6; o.d = Number.isInteger(v.d) && v.d >= 0 && v.d < 4 ? v.d : 0; o.s = Number.isInteger(v.s) && v.s >= 0 && v.s < 5 ? v.s : 0;
  if (v.i && typeof v.i === "object") for (const id of Object.keys(v.i)) { const x = v.i[id]; if (crOk(id) && x && Number.isInteger(x.n) && Number.isInteger(x.f) && x.n > 0 && x.n < 1e6 && x.f > 0 && x.f <= 99999) o.i[id] = { n: x.n, f: x.f }; }
  return o; };
const crTente = (g, X, Y, v, t, gece) => { const bos = !v, col = bos ? "#9aa39a" : AWN[v.c], cr = bos ? "#d9ddd4" : "#f4f0e4", di = bos ? 0 : v.d;
  if (di === 3) { R(g, col, X, Y - 44, 32, 9); R(g, col, X + 1, Y - 35, 30, 2); R(g, "#ffd257", X, Y - 44, 32, 1); R(g, "#00000033", X, Y - 36, 32, 1); for (let i = 0; i < 4; i++) R(g, cr, X + 3 + i * 8, Y - 40, 2, 2); }
  else if (di === 2) { for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) R(g, (i + r) % 2 ? cr : col, X + i * 4, Y - 44 + r * 3, 4, 3); R(g, col, X + 1, Y - 35, 30, 2); }
  else for (let i = 0; i < 4; i++) { const cc = i % 2 ? cr : col; R(g, cc, X + i * 8, Y - 44, 8, 9); R(g, cc, X + i * 8 + 1, Y - 35, 6, 2); if (di === 1) R(g, cc, X + i * 8 + 2, Y - 33 + (Math.sin(t * 2.5 + i * 1.3) > 0 ? 1 : 0), 4, 1); }
  R(g, "#ffffff55", X, Y - 44, 32, 1); R(g, "#00000026", X, Y - 34, 32, 1); if (gece && !bos) R(g, "#ffd25726", X, Y - 40, 32, 5); };
const crSus = (g, X, Y, v, t, gece) => { if (!v || !v.s) return; const s = v.s;
  if (s === 1) for (const fx of [-6, 33]) { const sw = Math.round(Math.sin(t * 2.2 + fx)); R(g, "#5b3d22", X + fx + 2 + sw, Y - 35, 1, 3); R(g, "#3d2a18", X + fx + sw, Y - 32, 5, 1); R(g, gece ? "#ffe08a" : "#c9a85a", X + fx + sw, Y - 31, 5, 5); if (gece) R(g, "#fff7c8", X + fx + 1 + sw, Y - 30, 3, 3); R(g, "#3d2a18", X + fx + sw, Y - 26, 5, 1); }
  else if (s === 2) for (let i = 0; i < 7; i++) { const fx = (X + 1 + i * 4.5) | 0, fy = Y - 33 + (Math.sin(t * 4 + i) > .7 ? 1 : 0), cc = ["#ffd257", "#ff6b8b", "#7fd6ff", "#fbf9f2"][i % 4]; R(g, cc, fx, fy, 3, 1); R(g, cc, fx + 1, fy + 1, 1, 1); }
  else if (s === 3) for (let i = 0; i < 8; i++) { const on = gece && (i + ((t * 2) | 0)) % 3 !== 0; R(g, "#2a1d14", X + 2 + i * 4, Y - 34, 1, 1); R(g, on ? ["#ffd257", "#ff7b8b", "#8fe0ff"][i % 3] : "#7a7468", X + 2 + i * 4, Y - 33, 2, 2); if (on) { g.globalAlpha = .3; R(g, "#fff2b0", X + 1 + i * 4, Y - 34, 4, 4); g.globalAlpha = 1; } }
  else if (s === 4) for (const fx of [-7, 34]) { const sw = Math.round(Math.sin(t * 1.7 + fx) * .6); R(g, "#a14d2a", X + fx, Y - 7, 5, 5); R(g, "#d98055", X + fx, Y - 7, 5, 1); R(g, "#3f8a3a", X + fx + 2, Y - 11, 1, 4); R(g, fx > 0 ? "#ffd257" : "#ff6b8b", X + fx + 1 + sw, Y - 14, 3, 3); R(g, "#fff", X + fx + 2 + sw, Y - 13, 1, 1); }
  if (gece && (s === 1 || s === 3)) for (let i = 0; i < 3; i++) { const a = t * 1.3 + i * 2.1; g.globalAlpha = .5 + .5 * Math.sin(t * 6 + i * 2); R(g, "#ffec8a", (X + 16 + Math.cos(a) * (20 + i * 4)) | 0, (Y - 26 + Math.sin(a * 1.4) * 9) | 0, 1, 1); g.globalAlpha = 1; } };
const crStall = (g, X, Y, v, t, gece) => { R(g, "rgba(25,50,25,.3)", X, Y - 2, 32, 4); R(g, "#5b3d22", X + 1, Y - 38, 2, 36); R(g, "#5b3d22", X + 29, Y - 38, 2, 36); R(g, "#8a5a35", X + 2, Y - 13, 28, 11); R(g, "#6b4a2b", X + 2, Y - 4, 28, 2); R(g, "#a8743f", X, Y - 15, 32, 3);
  crTente(g, X, Y, v, t, gece);
  if (v && v.i) Object.keys(v.i).filter(id => crOk(id) && msD[id]).slice(0, 2).forEach((id, j) => g.drawImage(msI(id), X + 2 + j * 15, Y - 30, 14, 14)); else if (!v) { R(g, "#fbf9f2", X + 8, Y - 28, 16, 10); R(g, "#1d3a2f", X + 10, Y - 26, 12, 1); R(g, "#1d3a2f", X + 10, Y - 23, 8, 1); }
  crSus(g, X, Y, v, t, gece);
  if (gece && v) { const cx = X + 16, cy = Y - 22, rr = v.s === 1 || v.s === 3 ? 50 : 34, gr = g.createRadialGradient(cx, cy, 2, cx, cy, rr); gr.addColorStop(0, "rgba(255,190,90,.30)"); gr.addColorStop(1, "rgba(255,190,90,0)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = gr; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); g.restore(); } };
// -- panel yardımcıları
const crSekme = () => '<div class="ms-tb"><button class="mh-bt' + (crSt.bt === "gor" ? "" : " s") + '" data-a="btab" data-v="urun">Ürünler</button><button class="mh-bt' + (crSt.bt === "gor" ? " s" : "") + '" data-a="btab" data-v="gor">Görünüm</button></div>';
const crGorHtml = v => '<div class="cr-pvw"><canvas class="cr-pv" id="crPv" width="48" height="50"></canvas><button class="cr-k" data-a="pg">' + (crSt.pg ? "☀ Gündüz" : "☾ Gece") + '</button></div><small>Tente rengi</small><div class="cr-sw">' + AWN.map((c, i) => '<button class="cr-k cr-s' + (v.c === i ? " s" : "") + '" style="--c:' + c + '" title="' + AWNN[i] + '" data-a="gc" data-v="' + i + '"></button>').join("") + '</div><small>Desen</small><div class="cr-f">' + ["Çizgili", "Dalgalı", "Kareli", "Düz"].map((n, i) => '<button class="cr-k' + (v.d === i ? " s" : "") + '" data-a="gd" data-v="' + i + '">' + n + '</button>').join("") + '</div><small>Süs</small><div class="cr-f">' + ["Yok", "Fener", "Flama", "Işıklar", "Çiçek"].map((n, i) => '<button class="cr-k' + (v.s === i ? " s" : "") + '" data-a="gs" data-v="' + i + '">' + n + '</button>').join("") + '</div><div class="ms-ac">Seçimin herkese görünür. Gece fener ve ışıklar yanar, ateşböcekleri gelir.</div>';
let crGT = 0, crPvI = 0;
const crGor = (kk, val) => { const s = crBen, v = crT[s], mx = { c: AWN.length, d: 4, s: 5 }[kk]; if (s < 0 || !v || !mx || !Number.isInteger(val) || val < 0 || val >= mx) return; v[kk] = val; crYenile(); nota(740, .06, .03, "triangle", .003, false);
  clearTimeout(crGT); crGT = setTimeout(async () => { const w = crT[s]; if (!w || w.u !== kimlik || !msFb) return; const g2 = { c: w.c, d: w.d, s: w.s }; try { await msFb.runTransaction(crRef(s), cur => { if (!cur || cur.u !== kimlik) return; return { ...cur, ...g2 }; }); } catch (e) { crHata(e, "Görünüm kaydedilemedi"); } }, 350); };
const crPrev = box => { if (!box.querySelector("#crPv")) return; const dr = () => { const e2 = crAcik && crAcik.e.querySelector("#crPv"), v = crT[crBen]; if (!e2 || !v) { clearInterval(crPvI); crPvI = 0; return; } const g = e2.getContext("2d"), gc = !!crSt.pg; g.clearRect(0, 0, 48, 50); R(g, gc ? "#1b2a4a" : "#bfe6f5", 0, 0, 48, 50); R(g, gc ? "#27402b" : "#7fc060", 0, 44, 48, 6); if (gc) for (let i = 0; i < 7; i++) R(g, "#fff", (i * 17 + 5) % 46, (i * 7) % 16, 1, 1); crStall(g, 8, 46, v, performance.now() / 1000, gc); }; dr(); if (!crPvI) crPvI = setInterval(dr, 110); };
const crMax = (kd, id) => { if (kd === "q") { const v = crT[crAcik.s], it = v && v.i && v.i[id]; return it ? it.n : 1; } if (kd === "n") { const x = crEnv().find(z => z.id === crSt.sec); return x ? x.n : 1; } return kd === "tn" ? 20 : 99999; };
const crSetIn = (kd, id, n) => { if (kd === "q") crQ[crAcik.s + ":" + id] = n; else crSt[kd] = n; };
const crSon = box => { box.querySelectorAll(".cr-r").forEach(r => { const b = r.querySelector(".cr-b[data-a=al]"), i = r.querySelector(".cr-in"); if (b && i) { const tp = (+b.dataset.f || 0) * (+i.value || 1); b.textContent = "Al " + tp; b.disabled = k.para < tp; } }); const kb = box.querySelector(".cr-koy"); if (kb) kb.textContent = "Tezgâha koy (" + (crSw(crSt.sec || "") ? 1 : crSt.n) + " × " + crSt.f + ")"; };
const crInKur = box => { const ci = e => e.target.classList && e.target.classList.contains("cr-in");
  box.addEventListener("keyup", e => { if (ci(e)) e.stopPropagation(); }); box.addEventListener("keypress", e => { if (ci(e)) e.stopPropagation(); });
  box.addEventListener("keydown", e => { if (!ci(e)) return; e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); e.target.blur(); } });
  box.addEventListener("input", e => { if (!ci(e) || !crAcik) return; const el = e.target, dg = el.value.replace(/\D/g, "").slice(0, 5); if (dg !== el.value) el.value = dg; if (!dg || !+dg) return; const n = Math.min(+dg, crMax(el.dataset.k, el.dataset.id)); if (n < +dg) el.value = n; crSetIn(el.dataset.k, el.dataset.id, n); crSon(box); });
  box.addEventListener("change", e => { if (!ci(e) || !crAcik) return; const el = e.target, n = Math.max(1, Math.min(crMax(el.dataset.k, el.dataset.id), +el.value.replace(/\D/g, "") || 1)); el.value = n; crSetIn(el.dataset.k, el.dataset.id, n); crSon(box); }); };
// -- at arabası
const AR_FY = 3500, ARO = { sac: "#2b1d14", stil: 1, gom: "#8a3d2f", kiy: 2, onluk: 1, ten: "#d9a77a", sap: 2, pant: "#44558f" };
let arSur = false, arYol = null, arY = null, ARS = null, ARD = null;
// Yolcu-sürücü eşleşmesini ağ gecikmelerinde koru; veritabanına yeni alan eklemez.
const arYolcuEs = new Map();
msD.araba = g => { R(g, "#3d2a18", 1, 9, 3, 3); R(g, "#3d2a18", 8, 9, 3, 3); R(g, "#e0b24a", 2, 10, 1, 1); R(g, "#e0b24a", 9, 10, 1, 1); R(g, "#8a3d2f", 0, 4, 11, 5); R(g, "#c9594a", 0, 4, 11, 1); R(g, "#e0b24a", 0, 7, 11, 1); R(g, "#3f6fb5", 2, 2, 7, 2); R(g, "#6e4526", 10, 7, 2, 1); };
const arPix = (g, f) => {
  for (const wx of [10, 27]) { disk(g, wx, 32, 6, "#3d2a18"); disk(g, wx, 32, 4, "#a9743f"); R(g, "#3d2a18", wx - 4, 32, 9, 1); R(g, "#3d2a18", wx, 28, 1, 9); disk(g, wx, 32, 1, "#e0b24a"); }
  R(g, "#8a3d2f", 3, 22, 33, 8); R(g, "#c9594a", 3, 22, 33, 2); R(g, "#e0b24a", 3, 26, 33, 1); R(g, "#5a2a1f", 3, 29, 33, 2);
  R(g, "#6e2f27", 3, 12, 3, 10); R(g, "#e0b24a", 3, 12, 3, 1); R(g, "#3f6fb5", 8, 20, 17, 2); R(g, "#3f6fb5", 28, 20, 8, 2); R(g, "#6e4526", 35, 24, 4, 6); R(g, "#5b3d22", 36, 26, 12, 2);
  // ---- AT (sağa bakar; sola dönükken ayna görüntüsü kullanılır) ----
  const K = "#2b1d14", K2 = "#3b2118", BR = "#5a2f1d", GV = "#8a5a35", AC = "#a9743f", PA = "#c98e52";
  // kuyruk: kavisli, uçları dalgalı
  for (const [y, x, w] of [[17, 45, 3], [19, 44, 3], [21, 43, 3], [23, 43, 3], [25, 43, 4], [27, 43, 3], [29, 44, 3], [31, 44, 2]]) { R(g, K, x, y, w, 2); R(g, "#4a281b", x + 1, y, 1, 2); }
  // bacaklar: arka çift ve ön çift, adım animasyonu
  const bacak = (x, y0, d, on) => { const ax = x + d; R(g, K, ax, y0, 4, 7); R(g, on ? GV : BR, ax + 1, y0, 2, 6); R(g, PA, ax + 1, y0 + 1, 1, 3); R(g, K, ax + (d > 0 ? 0 : 1), y0 + 7, 3, 6); R(g, BR, ax + (d > 0 ? 1 : 2), y0 + 7, 1, 5); R(g, "#17110d", ax + (d > 0 ? -1 : 0), y0 + 13, 5, 2); R(g, "#6e4526", ax + (d > 0 ? 0 : 1), y0 + 13, 2, 1); };
  bacak(48, 24, f ? -2 : 2, 0); bacak(60, 24, f ? 2 : -2, 0); bacak(53, 24, f ? 2 : -2, 1); bacak(65, 24, f ? -2 : 2, 1);
  // gövde (yuvarlak silüet) + gölgeler
  for (const [y, x, w] of [[14, 49, 15], [15, 47, 19], [17, 46, 21], [21, 46, 21], [24, 47, 19], [26, 49, 15]]) R(g, K, x, y, w, y === 14 ? 1 : y === 15 ? 2 : y === 17 ? 4 : y === 21 ? 3 : y === 24 ? 2 : 1);
  for (const [y, x, w, h] of [[15, 49, 15, 1], [16, 47, 19, 2], [18, 47, 20, 5], [23, 48, 18, 2], [25, 50, 14, 1]]) R(g, GV, x, y, w, h);
  R(g, AC, 51, 16, 13, 2); R(g, PA, 54, 16, 7, 1); R(g, BR, 49, 24, 16, 2); R(g, "#6f3c25", 50, 22, 3, 2); R(g, AC, 49, 18, 3, 4); // sağrı parlaması
  // boyun: omuzdan yukarı doğru kavis
  for (const [y, x, w] of [[13, 61, 8], [11, 62, 8], [9, 63, 7], [7, 64, 7], [5, 65, 6]]) { R(g, K, x - 1, y, w + 1, 2); R(g, GV, x, y, w - 1, 2); }
  R(g, AC, 66, 8, 3, 4); R(g, BR, 62, 13, 6, 1);
  // yele: boynun arka kenarında koyu şerit
  for (const [y, x] of [[5, 63], [7, 62], [9, 61], [11, 60], [13, 59]]) { R(g, K2, x, y, 3, 2); R(g, "#6e3d27", x + 1, y, 1, 1); }
  // baş: alından buruna eğimli
  R(g, K, 64, 2, 7, 6); R(g, GV, 65, 3, 5, 4); R(g, AC, 66, 3, 3, 1); R(g, K, 69, 5, 6, 6); R(g, "#6e4526", 70, 6, 4, 4); R(g, "#d6a06b", 71, 8, 3, 2); R(g, "#21150f", 73, 8, 1, 1);
  R(g, K, 65, 0, 3, 3); R(g, BR, 66, 1, 1, 2); R(g, "#d6a06b", 66, 1, 1, 1); // kulak
  R(g, "#f4e0bd", 68, 4, 2, 2); R(g, "#21150f", 69, 5, 1, 1); // göz
  R(g, K2, 64, 3, 2, 5); // kâkül
  // koşum: göğüs kayışı, boyun bağı, sırt kayışı
  R(g, "#8a3d2f", 60, 16, 3, 9); R(g, "#c9594a", 60, 16, 1, 9); R(g, "#e0b24a", 60, 19, 3, 2); R(g, "#8a3d2f", 54, 15, 2, 11); R(g, "#e0b24a", 54, 19, 2, 2); R(g, "#6e2f27", 46, 21, 14, 1);
  // çeki kolları
  R(g, "#5b3d22", 36, 26, 12, 2); R(g, "#8a6a42", 37, 26, 11, 1);
};
const arSpr = () => ARS || (ARS = [0, 1].map(f => { const a = golge(kon(mk(76, 42, g => arPix(g, f))), 38, 39, 32, 2); return [a, mk(76, 42, g => { g.translate(76, 0); g.scale(-1, 1); g.drawImage(a, 0, 0); })]; }));
// Dikey sürüş: 3/4 yukarıdan bakış, 48x56 gerçek piksel (ölçekleme yok). at: ön görünüşte izleyiciye doğru, arka görünüşte uzaklaşıyor.
const arDikeyPix = (g, f, geri = false) => {
  const K = "#2b1d14", K2 = "#3b2118", BR = "#5a2f1d", GV = "#8a5a35", AC = "#a9743f", PA = "#c98e52", KR = "#e8c777", AL = "#e0b24a", KZ = "#8a3d2f", KZ2 = "#c9594a", KZ3 = "#6e2f27", MV = "#3f6fb5", MV2 = "#6e9bd0", MV3 = "#2b4c83";
  const st = f ? 2 : 0;
  const teker = (x, y) => { R(g, K, x + 1, y, 3, 16); R(g, K, x, y + 1, 5, 14); R(g, "#4a2f1c", x + 1, y + 1, 3, 14); R(g, AC, x + 2, y + 3, 1, 10); R(g, PA, x + 1, y + 2, 1, 3); R(g, AL, x + 1, y + 7, 3, 2); R(g, KR, x + 2, y + 7, 1, 1); R(g, K, x + 1, y + 5, 3, 1); R(g, K, x + 1, y + 10, 3, 1); };
  const govdeDz = (x0, y0, W, H) => { // yuvarlatılmış dolu gövde (renkli katmanlar)
    R(g, BR, x0 + 2, y0, W - 4, H); R(g, BR, x0, y0 + 2, W, H - 4); R(g, GV, x0 + 3, y0 + 1, W - 6, H - 2); R(g, GV, x0 + 1, y0 + 3, W - 2, H - 6); R(g, AC, x0 + 4, y0 + 2, W - 8, 3); R(g, PA, x0 + 6, y0 + 3, W - 12, 1); R(g, BR, x0 + 3, y0 + H - 3, W - 6, 2); };
  if (!geri) {
    // ---- ARABA (uzak, yukarıda) ----
    teker(2, 9); teker(41, 9);
    R(g, K, 7, 2, 34, 25); R(g, KZ3, 8, 3, 32, 23); R(g, KZ2, 8, 3, 32, 2); R(g, AL, 8, 5, 32, 1); R(g, KZ, 8, 6, 32, 15);
    R(g, K, 11, 8, 26, 12); R(g, MV, 12, 9, 24, 10); R(g, MV2, 13, 10, 22, 2); R(g, MV3, 13, 17, 22, 2); R(g, "#35599a", 23, 9, 1, 10); // minder dikişi
    R(g, KZ, 8, 20, 32, 5); R(g, KZ2, 8, 20, 32, 1); R(g, AL, 8, 22, 32, 1); R(g, KZ3, 8, 24, 32, 2); R(g, K, 7, 26, 34, 1);
    for (const x of [7, 38]) { R(g, K2, x, 2, 3, 24); R(g, AC, x + 1, 3, 1, 21); R(g, AL, x, 2, 3, 2); R(g, KR, x + 1, 2, 1, 1); }
    R(g, KR, 22, 22, 4, 2); // arka kapı tokası
    // ---- ÇEKİ ----
    R(g, K2, 17, 27, 3, 13); R(g, AC, 18, 28, 1, 11); R(g, K2, 28, 27, 3, 13); R(g, AC, 29, 28, 1, 11);
    // ---- AT (önde, izleyiciye doğru) ----
    // arka bacaklar: sağrının iki yanında, adım atarken hafifçe kayar
    for (const [x, d] of [[11, -st / 2], [32, st / 2]]) { R(g, K, x, 33 + d, 5, 12); R(g, BR, x + 1, 34 + d, 3, 10); R(g, PA, x + 1, 35 + d, 1, 4); R(g, K2, x, 43 + d, 5, 3); R(g, "#17110d", x, 45 + d, 5, 1); }
    // gövde: arkada geniş sağrı, önde daralan göğüs
    for (const [y, x, w] of [[28, 18, 12], [29, 16, 16], [30, 15, 18], [32, 14, 20], [36, 14, 20], [40, 15, 18], [43, 17, 14]]) R(g, BR, x, y, w, y === 43 ? 3 : y === 40 ? 3 : y === 36 ? 4 : y === 32 ? 4 : y === 30 ? 2 : 1);
    for (const [y, x, w] of [[29, 18, 12], [31, 16, 16], [33, 15, 18], [36, 15, 18], [40, 16, 16], [43, 18, 12]]) R(g, GV, x, y, w, y === 29 ? 1 : y === 31 ? 2 : y === 33 ? 3 : y === 36 ? 4 : y === 40 ? 3 : 2);
    R(g, AC, 19, 30, 10, 3); R(g, PA, 21, 31, 6, 1); R(g, AC, 18, 36, 3, 4); R(g, AC, 28, 36, 3, 4);
    // kuyruk kökü ve omurga yelesi
    R(g, K2, 22, 28, 4, 3); R(g, K, 23, 30, 2, 2); R(g, K2, 23, 32, 2, 13); R(g, "#6e3d27", 23, 35, 1, 8);
    // koşum
    R(g, KZ, 14, 36, 20, 2); R(g, KZ2, 14, 36, 20, 1); R(g, AL, 17, 36, 2, 2); R(g, AL, 29, 36, 2, 2);
    // ön bacaklar: göğsün iki yanında, biri ileri biri geri
    for (const [x, d] of [[14, st / 2], [30, -st / 2]]) { R(g, K, x, 40, 5, 13 + d); R(g, BR, x + 1, 41, 3, 11 + d); R(g, PA, x + 1, 42, 1, 5); R(g, K2, x, 50 + d, 5, 3); R(g, "#17110d", x, 52 + d, 5, 1); }
    // boyun
    R(g, K, 19, 42, 11, 8); R(g, BR, 20, 42, 9, 8); R(g, GV, 21, 43, 7, 6); R(g, AC, 23, 44, 3, 3);
    R(g, K2, 23, 42, 3, 7); R(g, "#6e3d27", 24, 43, 1, 4); // yele
    // kulaklar
    R(g, K, 20, 43, 3, 5); R(g, K, 26, 43, 3, 5); R(g, BR, 21, 44, 1, 3); R(g, BR, 27, 44, 1, 3); R(g, "#d6a06b", 21, 45, 1, 1); R(g, "#d6a06b", 27, 45, 1, 1);
    // baş: dar ve uzun
    R(g, K, 20, 46, 9, 11); R(g, K, 21, 45, 7, 1); R(g, BR, 21, 46, 7, 10); R(g, GV, 22, 47, 5, 8); R(g, AC, 23, 47, 2, 4);
    R(g, K2, 22, 46, 5, 3); R(g, "#4a281b", 23, 47, 3, 4); // kâkül
    R(g, "#21150f", 20, 49, 2, 3); R(g, "#21150f", 27, 49, 2, 3); R(g, "#f4e0bd", 20, 49, 1, 1); R(g, "#f4e0bd", 27, 49, 1, 1); // gözler
    R(g, K, 21, 53, 7, 4); R(g, "#c98e75", 22, 53, 5, 3); R(g, "#e8b49a", 22, 53, 5, 1); R(g, K2, 22, 55, 1, 1); R(g, K2, 26, 55, 1, 1); // burun
  } else {
    // ---- AT (uzakta, yukarıda; arkadan görünüş) ----
    R(g, K, 19, 0, 3, 6); R(g, K, 27, 0, 3, 6); R(g, BR, 20, 1, 1, 4); R(g, BR, 28, 1, 1, 4);
    R(g, K, 20, 3, 9, 9); R(g, BR, 21, 4, 7, 7); R(g, GV, 22, 5, 5, 5); R(g, AC, 23, 5, 3, 2); R(g, K2, 23, 3, 3, 3); // baş üstü + kâkül
    R(g, K, 19, 10, 11, 8); R(g, BR, 20, 10, 9, 7); R(g, GV, 20, 11, 3, 5); R(g, GV, 26, 11, 3, 5); R(g, K2, 22, 10, 5, 8); R(g, "#6e3d27", 24, 11, 1, 6); // boyun + yele
    // ön bacaklar yanlarda
    R(g, K, 14, 20 + st / 2, 4, 9); R(g, BR, 15, 21 + st / 2, 2, 7); R(g, K, 32, 20 - st / 2, 4, 9); R(g, BR, 33, 21 - st / 2, 2, 7);
    govdeDz(15, 15, 20, 21);
    R(g, GV, 19, 16, 12, 2); R(g, PA, 21, 17, 8, 1);
    R(g, K2, 23, 16, 3, 5); // omurga/yele devamı
    // koşum
    R(g, "#8a3d2f", 15, 22, 20, 2); R(g, KZ2, 15, 22, 20, 1); R(g, AL, 18, 22, 2, 2); R(g, AL, 30, 22, 2, 2);
    // arka bacaklar (iki yan) + kuyruk
    R(g, K, 17, 34 + st / 2, 6, 11 - st / 2); R(g, BR, 18, 35 + st / 2, 4, 8 - st / 2); R(g, PA, 18, 36 + st / 2, 1, 4); R(g, "#17110d", 17, 43, 6, 2);
    R(g, K, 27, 34 - st / 2, 6, 11 + st / 2); R(g, BR, 28, 35 - st / 2, 4, 8 + st / 2); R(g, PA, 28, 36 - st / 2, 1, 4); R(g, "#17110d", 27, 43, 6, 2);
    R(g, K, 21, 26, 8, 14); R(g, K2, 22, 27, 6, 12); R(g, "#4a281b", 23, 28, 2, 9); R(g, K, 22, 38, 6, 3); // kuyruk
    // çeki
    R(g, K2, 17, 44, 3, 6); R(g, AC, 18, 44, 1, 5); R(g, K2, 28, 44, 3, 6); R(g, AC, 29, 44, 1, 5);
    // ---- ARABA (yakın, aşağıda; arkadan) ----
    teker(2, 40); teker(41, 40);
    R(g, K, 7, 38, 34, 18); R(g, KZ3, 8, 39, 32, 16);
    R(g, K, 11, 40, 26, 8); R(g, MV, 12, 41, 24, 6); R(g, MV2, 13, 41, 22, 1); R(g, MV3, 13, 46, 22, 1); // bank/minder (yukarıdan)
    R(g, KZ2, 8, 47, 32, 2); R(g, KZ, 8, 49, 32, 5); R(g, AL, 8, 51, 32, 1); R(g, KZ3, 8, 53, 32, 2); R(g, K, 7, 55, 34, 1);
    for (const x of [7, 38]) { R(g, K2, x, 38, 3, 17); R(g, AC, x + 1, 39, 1, 14); R(g, AL, x, 38, 3, 2); R(g, KR, x + 1, 38, 1, 1); }
    R(g, KR, 22, 50, 4, 2); R(g, AL, 15, 50, 2, 1); R(g, AL, 31, 50, 2, 1);
  }
};
const arDikeySpr = () => ARD || (ARD = [0, 1].map(f => [0, 1].map(geri => golge(kon(mk(48, 58, g => arDikeyPix(g, f, !!geri))), 24, 55, 19, 2))));

const arCiz1 = (X, Y, yn, fr, so, po) => { try {
  const yon = (yn | 0) & 3, dikey = yon === 0 || yon === 3;
  if (!dikey) {
    const x0 = Math.round(X) - 38, y0 = Math.round(Y) - 40, fl = yon === 1;
    c.drawImage(arSpr()[fr & 1][fl ? 1 : 0], x0, y0);
    if (po) c.drawImage(oturKare(po, 0, yon), x0 + (fl ? 59 : 17) - 12, y0 + 2);
    if (so) c.drawImage(oturKare(so, 0, yon), x0 + (fl ? 43 : 33) - 12, y0 + 2);
  } else {
    const im = arDikeySpr()[fr & 1][yon === 3 ? 1 : 0], x0 = Math.round(X) - 24, y0 = Math.round(Y) - 56;
    c.drawImage(im, x0, y0);
    // Sürücü ve yolcu, arabanın minderine oturur (yarı ölçek).
    const sy = y0 + (yon === 0 ? 6 : 34);
    if (po) c.drawImage(oturKare(po, 0, yon), x0 + 10, sy, 12, 13);
    if (so) c.drawImage(oturKare(so, 0, yon), x0 + 25, sy, 12, 13);
  }
} catch (_) {} };
const arSurucuAktif = id => id === kimlik ? arSur : !!(msUz.get(id) && msUz.get(id).ar === 1);
const arYolcuBul = (surucuId, x, y) => {
  if (arYol === surucuId) return { o: ben(), u: kimlik, x: p.x, y: p.y };
  if (!arSurucuAktif(surucuId)) return null;
  // Eski eşleşmeleri temizle; sadece gerçekten arabada görünen yolcular tutulur.
  for (const [pid, did] of arYolcuEs) {
    const yolcu = msUz.get(pid);
    if (!yolcu || yolcu.ar !== 2 || !arSurucuAktif(did)) arYolcuEs.delete(pid);
  }
  // Daha önce eşleşmiş yolcu, ağ gecikmesiyle koordinatı kısa süre ayrı düşse bile kaybolmaz.
  for (const [pid, did] of arYolcuEs) if (did === surucuId) {
    const yolcu = msUz.get(pid);
    if (yolcu && yolcu.ar === 2) return yolcu;
    arYolcuEs.delete(pid);
  }
  // Yeni yolcu yalnızca boş koltuğa atanır. 48px eşiği ağ gecikmesinde çok dardı.
  if ([...arYolcuEs.values()].includes(surucuId)) return null;
  let enYakin = null, enUzak = 176;
  for (const z of uzak) {
    if (z.ar !== 2 || arYolcuEs.has(z.u) || performance.now() - (z.lt || 0) > 2500) continue;
    const d = Math.hypot(z.x - x, z.y - y);
    if (d < enUzak) { enUzak = d; enYakin = z; }
  }
  if (enYakin) arYolcuEs.set(enYakin.u, surucuId);
  return enYakin;
};
const arCizSur = (t, ox, oy, X, Y) => { const pas = arYolcuBul(kimlik, p.x, p.y); arCiz1(X + ox, Y + oy, p.arYn == null ? 2 : p.arYn, (p.sp || 0) > .05 ? ((t * 8) | 0) % 2 : 0, ben(), pas && pas.o); };
const arUzCiz = (u, t, ox, oy, Q) => { const pas = arYol === u.u ? { o: ben() } : arYolcuBul(u.u, u.x, u.y); arCiz1(Q(u.x) + ox, Q(u.y) + oy, u.yon, performance.now() - (u.mt || 0) < 180 ? ((t * 8) | 0) % 2 : 0, u.o, pas && pas.o); msEt(u.ad, Math.round(u.x + ox), Math.round(u.y + oy) - (u.yon === 0 || u.yon === 3 ? 56 : 40)); };
const arYer = () => { if (arY) return arY; try { const cand = []; for (let ty = 24; ty < 50; ty++) for (let tx = 44; tx < 62; tx++) cand.push([tx, ty, Math.hypot(tx - 58, ty - 38)]); cand.sort((a, b) => a[2] - b[2]); for (const [tx, ty] of cand) { let ok = true; for (let j = -2; j <= 1 && ok; j++) for (let i = -1; i <= 9; i++) { const a = tx + i, b = ty + j; if (a < 0 || b < 0 || a >= MW || b >= MH || engel[b][a] || zemin[b][a] === 9) { ok = false; break; } } if (ok) return arY = { x: tx * T, y: ty * T + 8 }; } } catch (_) {} return arY = { x: 56 * T, y: 38 * T }; };
const arKonum = () => { const y = arYer(), q = k.arPos; return q ? { x: q[0], y: q[1], yn: Number.isInteger(q[2]) ? (q[2] & 3) : 2 } : { x: y.x + 100, y: y.y + 10, yn: 2 }; };
const arCiz = (L, ox, oy, t, gor) => { try { const y = arYer(), q = arKonum();
  if (gor(y.x + 80, y.y, 160)) L.push([y.y + 1, () => { const X = Math.round(y.x + 16 + ox), Y = Math.round(y.y + oy), sx = Math.round(y.x + 44 + ox); R(c, "rgba(0,0,0,.2)", X - 9, Y, 18, 3); c.drawImage(kare(ARO, Math.abs(p.x - y.x) < 90 ? (p.x < y.x + 16 ? 1 : 2) : 2, 0), X - 12, Y - 28); R(c, "#5b3d22", sx, Y - 24, 2, 24); R(c, "#a8743f", sx - 14, Y - 36, 30, 12); R(c, "#6b4a2b", sx - 14, Y - 36, 30, 2); R(c, "#e0b24a", sx - 12, Y - 33, 26, 1); crYazi("ARABACI", sx + 1, Y - 28); if (Math.hypot(p.x - (y.x + 16), p.y - y.y) < 90) crYazi("Arabacı Yaren", X, Y - 32); }]);
  if (!arSur && gor(q.x, q.y, 100)) L.push([q.y, () => { arCiz1(q.x + ox, q.y + oy, q.yn, 0, null, null); if (!k.araba && Math.hypot(p.x - q.x, p.y - q.y) < 110) crYazi("SATILIK · " + AR_FY + " altın", Math.round(q.x + ox), Math.round(q.y + oy) - 44); }]); } catch (_) {} };
const arDene = dene => { if (arSur || arYol) return dene("arin", p.x, p.y, 99); try { const y = arYer(); dene("arabaci", y.x + 16, y.y, 26); } catch (_) {} if (k.araba) { const q = arKonum(); dene("araba", q.x, q.y, 34); } for (const u of uzak) if (u.ar === 1 && !arYolcuBul(u.u, u.x, u.y)) dene("arbin", u.x, u.y, 36, { u: u.u }); };
const arGun = () => { if (arSur && (svAktif || yat || otur)) arIn(); if (arYol) { const d0 = msUz.get(arYol); if (!d0 || d0.ar !== 1 || svAktif) arIn(); else { p.x = d0.x; p.y = d0.y + 1; p.yon = d0.yon & 3; } } };
const arIn = () => { if (arSur) { arSur = false; k.arPos = [Math.round(p.x), Math.round(p.y), (p.arYn == null ? 2 : p.arYn) & 3]; if (bos(p.x, p.y + 14)) p.y += 14; p.sp = 0; kaydet(); bil("Arabayı park ettin"); } else if (arYol) { arYol = null; if (bos(p.x, p.y + 14)) p.y += 14; p.sp = 0; } msSon = ""; };
const arBin = () => { if (!k.araba || arSur || arYol) return; const q = arKonum(); p.x = q.x; p.y = q.y; p.arYn = q.yn; p.sp = 0; arSur = true; msSon = ""; bil("Arabadasın! İnmek için İn düğmesine bas"); [392, 523].forEach((f, i) => nota(f, .1, .04, "triangle", .004, false, ac && ac.currentTime + i * .07)); };
const arYolBin = u => { const d0 = msUz.get(u); if (!d0 || d0.ar !== 1 || arSur || arYol) return; if (arYolcuBul(u, d0.x, d0.y)) return bil("Arabada yer yok"); arYol = u; p.sp = 0; msSon = ""; bil(d0.ad + " ile yolculuğa çıktın"); };
const arAl = () => { if (k.araba || k.para < AR_FY) return; k.para -= AR_FY; k.araba = 1; k.arPos = null; kaydet(); msBulutKaydet(1); msHud(); crYenile(); bil("At araban hazır! Yanına gidip bin."); [523, 659, 784, 1047].forEach((f, i) => nota(f, .14, .05, "triangle", .004, false, ac && ac.currentTime + i * .08)); };
const arDukkan = () => crGoster({ yap: () => crBas2("Arabacı Yaren", "At Arabası") + '<div class="ms-ac">' + (k.araba ? "Araban yerinde. Yanına gidip bin; park etmek için arabadayken İn de. İstersen pazarda satabilirsin." : "İki kişilik, yürümekten yüzde elli hızlı bir at arabası. Bir komşun arkana oturabilir. Pazarda da satabilirsin.") + '</div><div class="ms-bt">' + (k.araba ? '<button class="mh-bt a" data-a="arGet">Arabamı buraya getir</button>' : '<button class="mh-bt a" data-a="arAl"' + (k.para < AR_FY ? " disabled" : "") + '>Satın al (' + AR_FY + ' altın)</button>') + '<button class="mh-bt" data-a="x">Kapat</button></div>' });
// -- dünyada etkileşim ve çizim
const crDene = dene => { if (p.y < (B0 + 84) * T) return; CRS.forEach((sx, s) => dene("crt", (sx + 1) * T, (B0 + CRY + 1) * T + 8, 26, { s })); dene("crpano", (CRP + 1) * T, (B0 + CRY + 1) * T + 8, 26); };
const crYazi = (tx, x, y) => { c.save(); c.font = "700 8px 'Pixelify Sans','Courier New',monospace"; c.textAlign = "center"; c.lineWidth = 2; c.strokeStyle = "#1d3a2f"; c.fillStyle = "#fff"; c.strokeText(tx, x, y); c.fillText(tx, x, y); c.restore(); };
const crCiz = (L, ox, oy, t, gor, luz, d) => { if (p.y < (B0 + 82) * T) return; const Yb = (B0 + CRY + 1) * T;
  CRS.forEach((sx, s) => { const X0 = sx * T; if (!gor(X0 + 16, Yb, 60)) return; const v = crT[s], gece = d > .2; if (v && gece) luz.push([X0 + 16, Yb - 22, (v.s === 1 || v.s === 3 ? 56 : 40) + Math.sin(t * 5 + s) * 2, "ev"]);
    L.push([Yb - 1, () => { try { crStall(c, X0 + ox, Yb + oy, v, t, gece); if (v && Math.hypot(p.x - (X0 + 16), p.y - Yb) < 80) crYazi(String(v.a), X0 + ox + 16, Yb + oy - 48); } catch (_) {} }]); });
  const X0 = CRP * T; if (gor(X0 + 16, Yb, 60)) L.push([Yb - 1, () => { try { const X = X0 + ox, Y = Yb + oy; R(c, "rgba(25,50,25,.3)", X, Y - 2, 32, 4); R(c, "#5b3d22", X + 3, Y - 34, 3, 32); R(c, "#5b3d22", X + 26, Y - 34, 3, 32); R(c, "#a8743f", X, Y - 40, 32, 22); R(c, "#6b4a2b", X, Y - 40, 32, 2); R(c, "#6b4a2b", X, Y - 20, 32, 2);
    [["#fbf9f2", 3, -37], ["#ffe08a", 13, -38], ["#cfe6b6", 22, -36], ["#f3b6c6", 6, -29], ["#fbf9f2", 17, -30]].forEach(([cl, x, y]) => { R(c, cl, X + x, Y + y, 7, 7); R(c, "#1d3a2f66", X + x + 1, Y + y + 2, 5, 1); });
    if (Math.hypot(p.x - (X0 + 16), p.y - Yb) < 90) crYazi("Talepler (" + Object.keys(crP).length + ")", X + 16, Y - 44); } catch (_) {} }]); };
// ---------- ÇARŞI (BİTİŞ) ----------
  const baslat = async () => { msDbg("3 baslat"); try { cv.style.visibility = "hidden"; } catch (_) {} await msBulutHazir(); msDbg("4 bulut tamam " + msMod); if (!k.p) { msDbg("5 karakter"); msSnap(); await karakter(); } if (!k.job) { msDbg("6 meslek"); msSnap(); await msSec(); } const e = ekran(`<div class="mh-lg"><canvas width="16" height="16" id="lg2" style="width:80px;height:80px;image-rendering:pixelated"></canvas></div><h1 style="margin:0;font-size:clamp(20px,4.6vw,32px);color:#ffe08a;text-shadow:3px 3px 0 #4a22bd">SALVEA MAHALLESİ</h1><p>Pazar kuruldu, fırın sıcak, göl dingin. Mahalleyi gez, komşularla tanış.</p><button class="mh-bt a" id="oyna">${k.ilk ? "Devam et" : "Oyna"}</button><button class="mh-bt" id="cik">Geri dön</button>`); e.classList.add("px1"); logoCiz(e.querySelector("#lg2")); msDbg("7 baslik ekrani"); msSnap();
    e.querySelector("#cik").onclick = () => { location.hash = "#/home"; };
    e.querySelector("#oyna").onclick = async () => { sesHazir(); if (dokunmatik) { try { const de = document.documentElement; if (de.requestFullscreen && !document.fullscreenElement) de.requestFullscreen().catch(() => {}); } catch (_) {} try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); } catch (_) {} } duzen(); [120, 400, 900].forEach(ms => setTimeout(duzen, ms)); e.classList.add("git"); setTimeout(() => e.remove(), 500); basladi = true; try { cv.style.visibility = ""; } catch (_) {} msDbg("8 basladi"); setTimeout(() => msDbgEl.remove(), 8000); dur = false; ui(); $("mh-u").hidden = false; if (k.x && k.v === 2) { p.x = k.x; p.y = k.y; } msSerbest(); hud(); if (!k.ilk) { k.ilk = 1; kaydet(); setTimeout(() => bil(dokunmatik ? "Soldaki tuşlarla yürü, sağdaki tuşla etkileş" : "Yürümek için ok tuşları, etkileşim için E"), 500); } }; };
  raf = requestAnimationFrame(function dongu(ts) { const dt = Math.min(.05, (ts - son) / 1000); son = ts; if (hazir) { guncelle(dt); ciz(ts / 1000); } raf = requestAnimationFrame(dongu); });
  // ---------- Yükleme: normal → cızırtı → piksel ----------
  const yk = $("mh-yk"), pr0 = $("mh-pr"); sesHazir();
  const glt = ms => new Promise(res => { const o = document.createElement("canvas"); o.className = "mh-gl"; const cw = Math.ceil(kok.clientWidth / 8), ch = Math.ceil(kok.clientHeight / 8); o.width = cw; o.height = ch; yk.append(o); const g = o.getContext("2d"), t0 = performance.now(); glSes(ms);
    const cerceve = () => { const pp = (performance.now() - t0) / ms; if (pp >= 1) { g.fillStyle = "#0f211a"; g.fillRect(0, 0, cw, ch); return res({ o, g, cw, ch }); } g.clearRect(0, 0, cw, ch);
      for (let i = 0, n = 3 + (pp * 16 | 0); i < n; i++) { g.globalAlpha = .55; g.fillStyle = pick(["#00ffff", "#ff00ff", "#ffffff", "#000000", "#ff4b4b", "#6c3df4"]); g.fillRect((Math.random() * cw) | 0, (Math.random() * ch) | 0, 2 + ((Math.random() * cw * .8) | 0), 1 + ((Math.random() * 3) | 0)); }
      g.globalAlpha = 1; for (let i = 0, n = pp * cw * ch * .06; i < n; i++) { g.fillStyle = pick(["#ffffff", "#9aa", "#222"]); g.fillRect((Math.random() * cw) | 0, (Math.random() * ch) | 0, 1, 1); }
      if (pp > .7) { const dn = (pp - .7) / .3; for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (Math.random() < dn * .9) { g.fillStyle = pick(["#0f211a", "#1d3a2f", "#2c5545", "#6c3df4", "#12291f"]); g.fillRect(x, y, 1, 1); } }
      yk.style.transform = `translate(${((Math.random() - .5) * pp * 36) | 0}px,0) skewX(${((Math.random() - .5) * pp * 12).toFixed(1)}deg)`; yk.style.filter = Math.random() < .5 ? `hue-rotate(${(Math.random() * 360) | 0}deg) saturate(2)` : "contrast(1.6)"; yk.style.clipPath = Math.random() < .3 ? `inset(${(Math.random() * 70) | 0}% 0 ${(Math.random() * 10) | 0}% 0)` : "none";
      const ipt = yk.querySelector("#mh-ip"); if (ipt && Math.random() < .4) ipt.textContent = pick(["Mahalle hazırlanıyor…", "M4h@ll3 h4z1rl4n1y0r…", "█▓▒░ ▒▓█ ░▒▓", "Salvea… Sal… Sa…"]);
      setTimeout(cerceve, 35 + Math.random() * 45); }; cerceve(); });
  const bas = performance.now(); { const t1 = performance.now(); await new Promise(r => { const f = () => { const a = Math.min(1, (performance.now() - t1) / 1600); pr0.style.width = (a * 62) + "%"; if (a < 1) requestAnimationFrame(f); else r(); }; f(); }); }
  const gl = await glt(1150);
  yk.style.transform = yk.style.filter = yk.style.clipPath = ""; yk.className = "mh-ekr px1"; yk.innerHTML = `<div class="mh-lg"><canvas width="16" height="16" id="lg"></canvas></div><h1>SALVEA MAHALLESİ</h1><div class="mh-sg" id="mh-sg">${"<i></i>".repeat(14)}</div><p id="mh-ip"></p><p class="mh-snd" id="mh-snd" hidden>♪ Müzik için ekrana dokun</p>`; logoCiz(yk.querySelector("#lg")); yk.append(gl.o);
  if (ac && ac.state === "running" && sfxL > 0) [523, 659, 784, 1047].forEach((f, i) => nota(f, .12, .04, "square", .004, false, ac.currentTime + i * .07)); muzikBaslat();
  const hintT = setInterval(() => { const s = $("mh-snd"); if (s) s.hidden = !ac || ac.state === "running" || (sfxL === 0 && musL === 0); }, 400);
  (async () => { for (let s = 1; s >= 0; s -= .12) { gl.g.clearRect(0, 0, gl.cw, gl.ch); for (let y = 0; y < gl.ch; y++) for (let x = 0; x < gl.cw; x++) if (Math.random() < s) { gl.g.fillStyle = pick(["#0f211a", "#1d3a2f", "#2c5545", "#6c3df4"]); gl.g.fillRect(x, y, 1, 1); } await bekle(45); } gl.o.remove(); })();
  const segs = [...yk.querySelectorAll("#mh-sg i")], setP = v => segs.forEach((s, i) => s.classList.toggle("f", i < Math.round(v * segs.length)));
  const ipucu = ["Pazarcılarla konuş, hepsinin bir hikâyesi var.", "Göl iskelesine ve ormandaki kampa da uğra.", "Gece olunca pencerelerin ışığını izle.", "Kedi seni takip etmez ama sever."], ip = yk.querySelector("#mh-ip");
  const is = [["Zemin hazırlanıyor…", () => { zeminYap(); pzZemin(); }], ["Ağaçlar dikiliyor…", agYap], ["Pazar ve evler kuruluyor…", () => { yeniYap(); yeniYap2(); yeniYap3(); yeniYap4(); }], ["Komşular uyanıyor…", () => { for (const [i, si] of Object.entries(k.evlerim || {})) if (ARSA[i] && !ARSA[i].ev) evKur(ARSA[i], si); }]];
  const bas2 = performance.now(); setP(.1); for (let i = 0; i < is.length; i++) { ip.textContent = is[i][0] + "  " + ipucu[i]; setP(.1 + i / is.length * .9); await tick(); await bekle(260); is[i][1](); await tick(); } setP(1); await bekle(Math.max(0, 2300 - (performance.now() - bas2)));
  hazir = true; msDbg("2 yukleme bitti"); yk.classList.add("git"); setTimeout(() => yk.remove(), 500); try { await baslat(); } catch (e) { msDbg("HATA baslat: " + (e && (e.message || e))); throw e; }
  ctx.leave(() => { try { if (voleybolKapatFn) voleybolKapatFn(true); } catch (_) {} try { svS && svS.kapat(); } catch (_) {} try { msKapat(); } catch (_) {} if (otur) kalk(); if (yat) kalkY(); k.x = p.x; k.y = p.y; k.v = 2; kaydet(); cancelAnimationFrame(raf); clearInterval(mus.h); clearInterval(mus.a); mus.on = false; clearInterval(hintT); GE.forEach(n => removeEventListener(n, gest)); removeEventListener("resize", duzen); removeEventListener("orientationchange", duzen); if (window.visualViewport) { visualViewport.removeEventListener("resize", duzen); visualViewport.removeEventListener("scroll", duzen); } removeEventListener("focusin", msFi); removeEventListener("focusout", msFo); removeEventListener("keydown", kd.k); removeEventListener("keydown", msKd); removeEventListener("keyup", kd.u); try { document.fullscreenElement && document.exitFullscreen && document.exitFullscreen(); screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); } catch (_) {} st.remove(); svSt.remove(); try { delete window.mhDev; } catch (_) {} fl.remove(); if (ana) ana.gain.value = 0; try { ac && ac.suspend(); } catch (_) {} });
}
