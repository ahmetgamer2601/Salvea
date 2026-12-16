// Salvea Mahallesi: 2.5D piksel köy oyunu. 1. adım: tek kişilik çekirdek (gezinme, hikâye, gece-gündüz, müzik).
// Çok oyunculu katman sonraki adımda `uzak` listesine oyuncu ekleyerek bağlanacak. Metinler sabit, kullanıcı girdisi yok.
export const html = `<div class="mh" id="mh"></div>`;
export const max = "100%";
const T = 16, MW = 44, MH = 34;
const rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const R = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x | 0, y | 0, w, h); };
const mk = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
const golge = (c, x, y, rx) => { c.fillStyle = "#0003"; c.beginPath(); c.ellipse(x, y, rx, 3, 0, 0, 7); c.fill(); };
const CSS = `.mh{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2000;background:#10182b;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;font-family:system-ui}
.mh canvas{width:100%;height:100%;display:block;image-rendering:pixelated}
.mh-ust{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:calc(8px + env(safe-area-inset-left,0px));right:calc(8px + env(safe-area-inset-right,0px));display:flex;gap:8px;align-items:center;pointer-events:none}
.mh-p{background:#0b1226d0;color:#fff;border:1px solid #ffffff30;border-radius:12px;padding:0 12px;min-height:40px;display:flex;align-items:center;font:700 13px system-ui;pointer-events:auto}
.mh-ust button.mh-p{width:40px;justify-content:center;padding:0;font-size:18px}.mh-bos{flex:1}
.mh-d{position:absolute;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom,0px));max-width:580px;margin:0 auto;background:#fff6df;color:#2b2112;border:3px solid #5a3b1e;border-radius:14px;padding:12px 16px 14px;font:600 15px/1.5 system-ui;box-shadow:0 6px 0 #5a3b1e55;animation:mh-y .25s cubic-bezier(.34,1.56,.64,1)}
.mh-d b{display:inline-block;background:#5a3b1e;color:#ffe9b8;border-radius:8px;padding:2px 10px;margin-bottom:6px;font-size:12px}.mh-d i{position:absolute;right:14px;bottom:6px;font-style:normal;animation:mh-z 1s infinite}
@keyframes mh-y{from{opacity:0;transform:translateY(14px)}}@keyframes mh-z{50%{transform:translateY(3px)}}
.mh-j{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;background:#ffffff18;border:2px solid #ffffff44;pointer-events:none}.mh-j i{position:absolute;left:36px;top:36px;width:40px;height:40px;border-radius:50%;background:#ffffffb0}
.mh-e{position:absolute;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(28px + env(safe-area-inset-bottom,0px));width:74px;height:74px;border-radius:50%;border:3px solid #fff9;background:#ffd257;color:#3b2a00;font:800 26px system-ui;display:none}
@media(pointer:coarse){.mh-e{display:block}}.mh-d~.mh-e{bottom:calc(150px + env(safe-area-inset-bottom,0px))}
.mh-t{position:absolute;left:50%;top:calc(64px + env(safe-area-inset-top,0px));transform:translateX(-50%);background:#ffd257;color:#3b2a00;font:800 14px system-ui;padding:9px 16px;border-radius:99px;animation:mh-y .3s cubic-bezier(.34,1.56,.64,1);white-space:nowrap}
.mh-b{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 30%,#2a3a78,#0b1226);z-index:3}
.mh-b h1{margin:0;font:800 clamp(28px,8vw,46px) system-ui;letter-spacing:.02em;text-shadow:0 3px 0 #0006}.mh-b p{margin:0;max-width:340px;line-height:1.5;color:#c9d3ff}
.mh-b button{min-height:52px;padding:0 34px;border:0;border-radius:16px;background:#ffd257;color:#3b2a00;font:800 18px system-ui;animation:mh-z 1.4s infinite}
@media(prefers-reduced-motion:reduce){.mh *{animation:none!important}}`;
let ac, ana, gec, kapali = false; try { kapali = localStorage.getItem("mh_ses") === "0"; } catch (_) {}
const sesHazir = () => { if (ac) return ac.resume(); ac = new (window.AudioContext || window.webkitAudioContext)(); ana = ac.createGain(); ana.gain.value = kapali ? 0 : .9; gec = ac.createDelay(1); gec.delayTime.value = .36; const g = ac.createGain(); g.gain.value = .33; gec.connect(g); g.connect(gec); gec.connect(ana); ana.connect(ac.destination); };
const nota = (f, s = .6, g = .06, tip = "triangle", a = .02, yank = true) => { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), k = ac.createGain(); o.type = tip; o.frequency.value = f; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + a); k.gain.exponentialRampToValueAtTime(.001, t + s); o.connect(k); k.connect(ana); if (yank) k.connect(gec); o.start(t); o.stop(t + s + .05); };
const GUN = [262, 294, 330, 392, 440], GECE = [220, 262, 294, 330, 392], KOK = [131, 110, 147, 98];
export default async function mount(ctx) {
  const kok = ctx.root.querySelector("#mh"), st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
  const kimlik = ctx.me && (ctx.me.uid || ctx.me.id) || "x", KEY = "mh_k_" + kimlik; let k = {}; try { k = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  k.kiv = k.kiv || [0, 0, 0]; const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch (_) {} };
  // ---------- Dünya ----------
  const zemin = [], engel = [], nesne = [], cicek = [], r = rng(42);
  for (let y = 0; y < MH; y++) { zemin.push(new Array(MW).fill(0)); engel.push(new Array(MW).fill(false)); }
  const yolY = 17, yolX = 22;
  for (let x = 2; x < MW - 2; x++) zemin[yolY][x] = zemin[yolY + 1][x] = 1;
  for (let y = 2; y < MH - 2; y++) zemin[y][yolX] = zemin[y][yolX + 1] = 1;
  for (let y = 14; y <= 20; y++) for (let x = 19; x <= 26; x++) if (Math.hypot(x - 22.5, y - 17.5) < 4) zemin[y][x] = 3;
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (Math.hypot((x - 9) / 4.3, (y - 7) / 3.2) < 1) { zemin[y][x] = 2; engel[y][x] = true; }
  const evler = [[15, 12, "#d9534f"], [28, 12, "#4a7fd6"], [15, 22, "#4fa35c"], [28, 22, "#8a5ac8"]];
  for (const [x, y, rk] of evler) { nesne.push({ t: "ev", x: x * T, y: (y + 2) * T, rk }); for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) engel[y + j][x + i] = true; }
  nesne.push({ t: "fener", x: 22 * T + 8, y: 17 * T }); engel[16][22] = true;
  const kiv = [[14, 8], [31, 9], [6, 27]], bos = (x, y) => kiv.some(([a, b]) => Math.abs(a - x) < 2 && Math.abs(b - y) < 2);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    if (zemin[y][x] !== 0 || engel[y][x]) continue; const kenar = x < 2 || y < 2 || x > MW - 3 || y > MH - 3, yakin = (a, b) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const xx = x + i, yy = y + j; if (xx >= 0 && yy >= 0 && xx < MW && yy < MH && (a(xx, yy))) return true; } return false; };
    if (bos(x, y) || yakin((a, b) => zemin[b][a] === 1 || zemin[b][a] === 3 || zemin[b][a] === 2 || (engel[b][a] && !nesne.find(n => n.t === "ag"))) && !kenar) { if (r() < .08) cicek.push({ x: x * T + 4 + r() * 6, y: y * T + 6 + r() * 6, c: (r() * 3) | 0 }); continue; }
    if (kenar ? r() < .8 : r() < .1) { nesne.push({ t: "ag", x: x * T + 8, y: y * T + T - 1 }); engel[y][x] = true; } else if (r() < .06) cicek.push({ x: x * T + 4 + r() * 6, y: y * T + 6 + r() * 6, c: (r() * 3) | 0 });
  }
  // ---------- Sprite'lar (kodla çizilir, dosya yok) ----------
  const S = {}; S.cim = [0, 1, 2].map(v => mk(16, 16, c => { R(c, "#68b856", 0, 0, 16, 16); const q = rng(v * 77 + 5); for (let i = 0; i < 14; i++) R(c, q() < .5 ? "#5aa84a" : "#79c866", q() * 15, q() * 15, 1, q() < .3 ? 2 : 1); }));
  S.yol = mk(16, 16, c => { R(c, "#d8b878", 0, 0, 16, 16); const q = rng(9); for (let i = 0; i < 12; i++) R(c, q() < .5 ? "#c9a766" : "#e6c98c", q() * 14, q() * 15, 2, 1); });
  S.tas = mk(16, 16, c => { R(c, "#aab4c8", 0, 0, 16, 16); R(c, "#8f9ab2", 0, 0, 16, 1); R(c, "#8f9ab2", 0, 0, 1, 16); R(c, "#c3cce0", 8, 8, 7, 1); });
  S.ag = mk(26, 36, c => { golge(c, 13, 33, 9); R(c, "#6b4423", 11, 22, 5, 11); R(c, "#4e3018", 11, 22, 2, 11); R(c, "#2f7d3a", 1, 9, 24, 15); R(c, "#3f9a48", 3, 4, 20, 16); R(c, "#58b95a", 6, 0, 14, 11); R(c, "#7fd070", 8, 3, 6, 3); R(c, "#7fd070", 15, 9, 4, 2); });
  S.cic = ["#ff6b8b", "#ffd257", "#ffffff"].map(k2 => mk(5, 5, c => { R(c, "#3f9a48", 2, 2, 1, 3); R(c, k2, 1, 0, 3, 3); R(c, "#ffd257", 2, 1, 1, 1); }));
  S.ev = {}; for (const [, , rk] of evler) S.ev[rk] = mk(64, 58, c => { golge(c, 32, 55, 30); R(c, "#f3e3c4", 4, 24, 56, 32); R(c, "#d8c5a0", 4, 50, 56, 6); c.fillStyle = rk; c.beginPath(); c.moveTo(0, 28); c.lineTo(14, 3); c.lineTo(50, 3); c.lineTo(64, 28); c.fill(); R(c, "#ffffff30", 14, 3, 36, 3); R(c, "#00000026", 0, 24, 64, 4); R(c, "#8a5a44", 46, 0, 7, 10); R(c, "#9fd8ff", 10, 33, 11, 11); R(c, "#9fd8ff", 43, 33, 11, 11); R(c, "#6b4423", 27, 38, 10, 18); R(c, "#ffd257", 34, 47, 1, 2); R(c, "#5a3b1e", 10, 38, 11, 1); R(c, "#5a3b1e", 43, 38, 11, 1); });
  const kisi = (c, x, y, yon, w, renk, sac) => { const b = w > 0 && ((w * 8) | 0) % 2; golge(c, x, y - 1, 6); R(c, "#3b3f66", x - 4, y - 5, 3, 5 - (b ? 1 : 0)); R(c, "#3b3f66", x + 1, y - 5, 3, 5 - (b || !(w > 0) ? 0 : 1)); R(c, renk, x - 5, y - 12 - (b ? 1 : 0), 10, 8); R(c, "#f1c9a0", x - 4, y - 19 - (b ? 1 : 0), 8, 7); const h = y - 20 - (b ? 1 : 0); R(c, sac, x - 4, h, 8, yon === 3 ? 7 : 3); if (yon !== 3) { R(c, sac, x - 4, h + 3, 1, 3); R(c, sac, x + 3, h + 3, 1, 3); } if (yon === 0) { R(c, "#222", x - 2, y - 16 - (b ? 1 : 0), 1, 2); R(c, "#222", x + 1, y - 16 - (b ? 1 : 0), 1, 2); } else if (yon === 1) R(c, "#222", x - 3, y - 16 - (b ? 1 : 0), 1, 2); else if (yon === 2) R(c, "#222", x + 2, y - 16 - (b ? 1 : 0), 1, 2); };
  // ---------- Durum ----------
  const p = { x: 22 * T + 12, y: 20 * T, yon: 0, w: 0 }, npc = { x: 19 * T + 8, y: 16 * T + 6 }, ucak = []; const uzak = [];
  let zaman = .42, dlg = null, yakin = null, W = 0, H = 0, z = 2, parcacik = [], son = performance.now(), raf, ayakT = 0, adim = 0, basladi = false, bildirim = 0;
  const tus = {}, joy = { a: false, x: 0, y: 0, ox: 0, oy: 0 };
  kok.innerHTML = `<canvas></canvas><div class="mh-ust"><button class="mh-p" id="mh-c" aria-label="Çık">←</button><span class="mh-p" id="mh-g"></span><span class="mh-p" id="mh-s"></span><span class="mh-bos"></span><button class="mh-p" id="mh-m" aria-label="Ses">♪</button></div><button class="mh-e" id="mh-e" aria-label="Etkileş">✋</button><div class="mh-j" id="mh-j" hidden><i></i></div><div class="mh-b" id="mh-b"><h1>Salvea Mahallesi</h1><p>Bir zamanlar her akşam Meydan Feneri yanardı. Şimdi mahalle karanlık ve sessiz.</p><button id="mh-bas">Başla</button></div>`;
  const cv = kok.querySelector("canvas"), c = cv.getContext("2d"), $ = id => kok.querySelector("#" + id), joyEl = $("mh-j"), knob = joyEl.firstChild;
  const boyut = () => { const a = kok.clientWidth || innerWidth, b = kok.clientHeight || innerHeight; z = Math.max(2, Math.round(Math.min(a, b) / 190)); W = Math.ceil(a / z); H = Math.ceil(b / z); cv.width = W; cv.height = H; c.imageSmoothingEnabled = false; };
  boyut(); addEventListener("resize", boyut);
  const bil = m => { kok.querySelector(".mh-t")?.remove(); const e = document.createElement("div"); e.className = "mh-t"; e.textContent = m; kok.append(e); setTimeout(() => e.remove(), 2400); };
  const karanlik = () => Math.max(0, Math.min(1, 1 - (.5 - .5 * Math.cos(zaman * 6.2832)) * 1.35));
  const hud = () => { const n = k.kiv.reduce((a, b) => a + b, 0); $("mh-g").textContent = k.fener ? "Fener yandı ✦" : k.konustu ? "✦ Kıvılcım " + n + "/3" : "Nine Pınar'la konuş"; const d = karanlik(); $("mh-s").textContent = zaman < .22 || zaman > .8 ? "Gece" : d > .35 ? (zaman < .5 ? "Şafak" : "Akşam") : "Gündüz"; };
  // ---------- Diyalog ve etkileşim ----------
  const diyalog = (ad, sat, bit) => { dlg = { ad, sat, i: 0, h: 0, bit }; kok.querySelector(".mh-d")?.remove(); const d = document.createElement("div"); d.className = "mh-d"; d.innerHTML = `<b></b><div></div><i>▼</i>`; d.firstChild.textContent = ad; d.onclick = eylem; kok.append(d); };
  const kapat = () => { kok.querySelector(".mh-d")?.remove(); const b = dlg && dlg.bit; dlg = null; if (b) b(); };
  const INTRO = ["Hoş geldin! Ben Nine Pınar. Bu mahallede en uzun yaşayan benim.", "Eskiden her akşam Meydan Feneri yanardı. Herkes çıkar, birlikte otururduk.", "Sonra kimse gelmez oldu. Herkes evine kapandı… Fener de söndü.", "Fener yalnız yanmaz: üç kıvılcım ister. Biri gölün yakınında, biri mavi evin arkasında, biri güneybatıdaki ormanda saklanıyor.", "Bulup Fener'e götürür müsün?"];
  const SON = ["İşte! Işık yandı… Yıllardır ilk kez.", "Gördün mü, kimse yalnız yanamaz ama biri başlayınca ötekiler de gelir.", "Yakında komşuların da buraya gelecek. Onları görünce el salla!"];
  const eylem = () => { sesHazir(); if (dlg) { const s = dlg.sat[dlg.i]; if (dlg.h < s.length) { dlg.h = s.length; return; } if (++dlg.i >= dlg.sat.length) return kapat(); dlg.h = 0; nota(660, .15, .03, "square", .01, false); return; }
    if (!yakin) return; const y = yakin, n = k.kiv.reduce((a, b) => a + b, 0);
    if (y.t === "kiv") { k.kiv[y.i] = 1; kaydet(); nota(784, .5, .07); setTimeout(() => nota(988, .5, .07), 120); setTimeout(() => nota(1319, .8, .07), 240); bil("Kıvılcım bulundu " + (n + 1) + "/3"); for (let i = 0; i < 18; i++) parcacik.push({ x: y.x, y: y.y - 6, vx: (Math.random() - .5) * 60, vy: -Math.random() * 60, o: 1 }); hud(); }
    else if (y.t === "npc") diyalog("Nine Pınar", k.fener ? SON : n === 3 ? ["Hepsini buldun! Hadi, Meydan Feneri seni bekliyor."] : k.konustu ? ["Kıvılcım " + n + "/3. Gölün yakını, mavi evin arkası, güneybatı orman…"] : INTRO, () => { if (!k.konustu) { k.konustu = 1; kaydet(); hud(); } });
    else if (y.t === "fener") { if (n < 3) bil("Fener soğuk. Üç kıvılcım gerek (" + n + "/3)"); else if (!k.fener) { k.fener = 1; kaydet(); hud(); [262, 330, 392, 523, 659].forEach((f, i) => setTimeout(() => nota(f, 1.6, .08), i * 160)); for (let i = 0; i < 50; i++) parcacik.push({ x: 22 * T + 8, y: 16 * T - 20, vx: (Math.random() - .5) * 90, vy: -Math.random() * 90, o: 1 }); setTimeout(() => diyalog("Nine Pınar", SON), 1400); } else bil("Fener ışıl ışıl ✦"); } };
  // ---------- Girdi ----------
  const tusAd = e => ({ ArrowUp: "u", w: "u", W: "u", z: "u", ArrowDown: "d", s: "d", S: "d", ArrowLeft: "l", a: "l", A: "l", q: "l", ArrowRight: "r", d: "r", D: "r" })[e.key];
  const kd = e => { const t = tusAd(e); if (t) { tus[t] = 1; e.preventDefault(); } else if (["e", "E", " ", "Enter"].includes(e.key) && basladi) { e.preventDefault(); if (!e.repeat) eylem(); } };
  const ku = e => { const t = tusAd(e); if (t) tus[t] = 0; };
  addEventListener("keydown", kd); addEventListener("keyup", ku);
  kok.addEventListener("pointerdown", e => { if (!basladi || e.target.closest("button,.mh-d")) return; joy.a = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joyEl.style.left = e.clientX + "px"; joyEl.style.top = e.clientY + "px"; joyEl.hidden = false; kok.setPointerCapture(e.pointerId); });
  kok.addEventListener("pointermove", e => { if (joy.a !== e.pointerId) return; let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const l = Math.hypot(dx, dy), m = 44; if (l > m) { dx *= m / l; dy *= m / l; } joy.x = dx / m; joy.y = dy / m; knob.style.transform = `translate(${dx}px,${dy}px)`; });
  const birak = e => { if (joy.a !== e.pointerId) return; joy.a = false; joy.x = joy.y = 0; joyEl.hidden = true; knob.style.transform = ""; };
  kok.addEventListener("pointerup", birak); kok.addEventListener("pointercancel", birak);
  $("mh-e").onclick = eylem; $("mh-c").onclick = () => { location.hash = "#/home"; };
  $("mh-m").onclick = () => { kapali = !kapali; if (ana) ana.gain.value = kapali ? 0 : .9; $("mh-m").style.opacity = kapali ? .45 : 1; try { localStorage.setItem("mh_ses", kapali ? "0" : "1"); } catch (_) {} }; $("mh-m").style.opacity = kapali ? .45 : 1;
  $("mh-bas").onclick = () => { sesHazir(); $("mh-b").remove(); basladi = true; hud(); if (!k.konustu) setTimeout(() => bil("Yürü: ok tuşları / ekranı sürükle"), 400); };
  // ---------- Müzik ----------
  const muzik = setInterval(() => { if (!ac || kapali || !basladi) return; const d = karanlik(), sk = d > .5 ? GECE : GUN; adim++; const kk = KOK[((adim / 8) | 0) % 4];
    if (adim % 8 === 1) [1, d > .5 ? 1.2 : 1.25, 1.5, 2].forEach(m => nota(kk * m * 2, 5, .028, "sine", 1.2, false));
    if (k.fener && adim % 4 === 1) nota(kk, .6, .09, "sine", .02, false);
    if (Math.random() < (d > .5 ? .3 : .5)) nota(sk[(Math.random() * 5) | 0] * (Math.random() < .3 ? 2 : 1), .9, .055);
    if (d < .3 && Math.random() < .07) { nota(2000, .09, .02, "sine", .01, false); setTimeout(() => nota(2600, .1, .02, "sine", .01, false), 130); }
    if (d > .6 && Math.random() < .25) [0, 90, 180].forEach(t => setTimeout(() => nota(4400, .05, .008, "sine", .005, false), t)); }, 600);
  // ---------- Güncelle ve çiz ----------
  const bos2 = (x, y) => { const a = (x - 4) / T | 0, b = (x + 3) / T | 0, d = (y - 5) / T | 0, e = (y) / T | 0; for (let j = d; j <= e; j++) for (let i = a; i <= b; i++) if (i < 0 || j < 0 || i >= MW || j >= MH || engel[j][i]) return false; return true; };
  const guncelle = dt => { zaman = (zaman + dt / 260) % 1; let dx = (tus.r || 0) - (tus.l || 0) + joy.x, dy = (tus.d || 0) - (tus.u || 0) + joy.y; const l = Math.hypot(dx, dy);
    if (dlg) { dx = dy = 0; const s = dlg.sat[dlg.i]; if (dlg.h < s.length) { dlg.h = Math.min(s.length, dlg.h + dt * 48); kok.querySelector(".mh-d div").textContent = s.slice(0, dlg.h | 0); if (((dlg.h | 0) % 3) === 0 && dlg.h < s.length) nota(520 + Math.random() * 60, .04, .012, "square", .005, false); } }
    if (l > .15 && basladi) { if (l > 1) { dx /= l; dy /= l; } const v = 54, nx = p.x + dx * v * dt, ny = p.y + dy * v * dt; if (bos2(nx, p.y)) p.x = nx; if (bos2(p.x, ny)) p.y = ny; p.yon = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0); p.w += dt; if ((ayakT -= dt) < 0) { ayakT = .27; nota(zemin[(p.y / T) | 0][(p.x / T) | 0] === 0 ? 95 : 140, .05, .02, "square", .005, false); } } else p.w = 0;
    yakin = null; let m = 1e9; const dene = (t, x, y, rr, o) => { const dd = Math.hypot(p.x - x, p.y - y); if (dd < rr && dd < m) { m = dd; yakin = { t, x, y, ...o }; } };
    if (!dlg && basladi) { kiv.forEach(([a, b], i) => { if (!k.kiv[i]) dene("kiv", a * T + 8, b * T + 12, 20, { i }); }); dene("npc", npc.x, npc.y, 26); dene("fener", 22 * T + 8, 17 * T + 4, 28); }
    parcacik = parcacik.filter(q => (q.o -= dt * .6) > 0); parcacik.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 30 * dt; });
    if (k.fener && Math.random() < .4) parcacik.push({ x: 22 * T + 8 + (Math.random() - .5) * 6, y: 16 * T - 22, vx: (Math.random() - .5) * 14, vy: -10 - Math.random() * 14, o: .9 }); if (bildirim++ % 30 === 0) hud(); };
  const ciz = t => { const d = karanlik(), kx = W >= MW * T ? (MW * T - W) / 2 : Math.max(0, Math.min(MW * T - W, p.x - W / 2)), ky = H >= MH * T ? (MH * T - H) / 2 : Math.max(0, Math.min(MH * T - H, p.y - 16 - H / 2)), ox = -Math.round(kx), oy = -Math.round(ky);
    R(c, "#10182b", 0, 0, W, H); const x0 = Math.max(0, (kx / T) | 0), x1 = Math.min(MW - 1, ((kx + W) / T) | 0), y0 = Math.max(0, (ky / T) | 0), y1 = Math.min(MH - 1, ((ky + H) / T) | 0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = zemin[y][x], px = x * T + ox, py = y * T + oy; if (q === 2) { R(c, "#3f8fd8", px, py, T, T); const o = Math.sin(t * 2 + x * 1.3 + y) * 2; R(c, "#7cc4f4", px + 3 + o, py + 5, 6, 1); R(c, "#2f78c0", px + 6 - o, py + 11, 6, 1); if (y > 0 && zemin[y - 1][x] !== 2) R(c, "#5aa84a", px, py, T, 2); if (y < MH - 1 && zemin[y + 1][x] !== 2) R(c, "#d8b878", px, py + T - 2, T, 2); } else c.drawImage(q === 1 ? S.yol : q === 3 ? S.tas : S.cim[(x * 7 + y * 13) % 3], px, py); }
    for (const f of cicek) if (f.x > kx - 8 && f.x < kx + W + 8 && f.y > ky - 8 && f.y < ky + H + 8) c.drawImage(S.cic[f.c], (f.x + ox) | 0, (f.y + oy) | 0);
    const L = [], gor = (x, y, m) => x > kx - m && x < kx + W + m && y > ky - 10 && y < ky + H + 70;
    for (const n of nesne) if (gor(n.x, n.y, 60)) L.push([n.y, () => { if (n.t === "ag") c.drawImage(S.ag, n.x - 13 + ox, n.y - 34 + oy); else if (n.t === "ev") c.drawImage(S.ev[n.rk], n.x + ox, n.y - 58 + oy); else { const X = n.x + ox, Y = n.y + oy; golge(c, X, Y - 1, 5); R(c, "#2d3248", X - 1, Y - 24, 3, 24); R(c, "#2d3248", X - 5, Y - 28, 11, 3); R(c, k.fener ? "#ffe08a" : "#5a627c", X - 4, Y - 38, 9, 10); R(c, "#2d3248", X - 6, Y - 40, 13, 3); } }]);
    kiv.forEach(([a, b], i) => { if (!k.kiv[i]) L.push([b * T + 12, () => { const X = a * T + 8 + ox, Y = b * T + 8 + oy + Math.sin(t * 3 + i) * 2; c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(X, Y, 0, X, Y, 14); g.addColorStop(0, "#ffe08acc"); g.addColorStop(1, "#ffe08a00"); c.fillStyle = g; c.fillRect(X - 14, Y - 14, 28, 28); c.globalCompositeOperation = "source-over"; R(c, "#fff6c0", X - 1, Y - 3, 3, 6); R(c, "#fff6c0", X - 3, Y - 1, 7, 2); }]); });
    L.push([npc.y, () => kisi(c, npc.x + ox, npc.y + oy, p.x < npc.x ? 1 : 2, 0, "#8a5ac8", "#e8e8f0")]); L.push([p.y, () => kisi(c, (p.x + ox) | 0, (p.y + oy) | 0, p.yon, p.w, "#e0584f", "#4a2e1a")]);
    for (const u of uzak) L.push([u.y, () => kisi(c, u.x + ox, u.y + oy, u.yon, u.w, "#3aa0a0", "#222")]);
    L.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
    if (yakin && !dlg) { const X = yakin.x + ox, Y = yakin.y + oy - (yakin.t === "fener" ? 46 : yakin.t === "npc" ? 26 : 14) + Math.sin(t * 5) * 1.5; R(c, "#fff", X - 5, Y - 5, 10, 10); R(c, "#2b2112", X - 1, Y - 3, 2, 4); R(c, "#2b2112", X - 1, Y + 2, 2, 1); }
    if (d > .02) { c.fillStyle = `rgba(10,16,70,${d * .62})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "lighter"; const luz = (x, y, rr, a, col) => { const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, col + Math.round(a * 255).toString(16).padStart(2, "0")); g.addColorStop(1, col + "00"); c.fillStyle = g; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); };
      luz(22 * T + 8 + ox, 16 * T - 32 + oy, k.fener ? 90 : 18, k.fener ? Math.min(.9, d) : .2 * d, "#ffd27a"); for (const [x, y] of evler) { luz(x * T + 16 + ox, (y + 2) * T - 18 + oy, 20, d * .8, "#ffb347"); luz(x * T + 48 + ox, (y + 2) * T - 18 + oy, 20, d * .8, "#ffb347"); } if (d > .3) for (let i = 0; i < 16; i++) { const fx = kx + ((Math.sin(t * .3 + i * 7.1) * .5 + .5) * W), fy = ky + ((Math.cos(t * .27 + i * 3.7) * .5 + .5) * H) + Math.sin(t + i) * 4; R(c, `rgba(255,240,140,${d * (.5 + Math.sin(t * 3 + i) * .4)})`, fx + ox + kx, fy + oy + ky, 2, 2); } c.globalCompositeOperation = "source-over"; }
    for (const q of parcacik) R(c, `rgba(255,224,138,${q.o})`, q.x + ox, q.y + oy, 2, 2); };
  const dongu = ts => { const dt = Math.min(.05, (ts - son) / 1000); son = ts; guncelle(dt); ciz(ts / 1000); raf = requestAnimationFrame(dongu); }; raf = requestAnimationFrame(dongu);
  const oncekiOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
  ctx.leave(() => { cancelAnimationFrame(raf); clearInterval(muzik); removeEventListener("resize", boyut); removeEventListener("keydown", kd); removeEventListener("keyup", ku); document.documentElement.style.overflow = oncekiOverflow; st.remove(); if (ana) ana.gain.value = 0; });
}
