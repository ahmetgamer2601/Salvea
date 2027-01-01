// Çıkartma ekranları: defter (seç ve at), kesim masası (fotoğraftan çıkartma yap), kart (başkasının çıkartmasını al)
import { yaz, yaziEn } from "./mahalle-uye-malzeme.js?v=4";
import { YER, MAKS, defter, ekle, sil, kaldir, resim, sahibi, hataYaz } from "./cikartma.js?v=1";
import { N, BICIM, CERCEVE, KOYU, maske, yolMaske, ornek, uret, goster, kaydet } from "./cikartma-cizim.js?v=2";

const el = (t, c, ...i) => { const e = document.createElement(t); if (c) e.className = c; if (t === "button") e.type = "button"; e.append(...i); return e; };
const tuval = (w, h, f) => { const c = el("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); f(g, (r, x, y, a, b) => { g.fillStyle = r; g.fillRect(x, y, a, b); }); return c; };
/** Pixel yazı. k: 1 kalın, b: kaç kat büyük, dis: dış çizgi rengi */
const yazi = (s, R = ["#fffdf6", "#ffe7b0"], k = 1, b = 2, dis = KOYU) => { const w = yaziEn(s, 1 + k) + 4, c = tuval(w, 14, g => yaz(g, s, 2, 3, R, dis, k)); c.style.cssText = `width:${w * b}px;height:${14 * b}px`; c.setAttribute("aria-hidden", "true"); return c; };
const dugme = (ad, sinif, bas, R) => { const b = el("button", "ck-b " + (sinif || ""), yazi(ad, R)); b.setAttribute("aria-label", ad); b.onclick = bas; return b; };
const simge = (L, R, b = 2) => { const c = tuval(L[0].length, L.length, (g, r) => L.forEach((s, y) => [...s].forEach((h, x) => R[h] && r(R[h], x, y, 1, 1)))); c.style.cssText = `width:${L[0].length * b}px;height:${L.length * b}px`; return c; };
const S_KAPAT = ["kk.....kk", "krk...krk", ".krk.krk.", "..krkrk..", "...krk...", "..krkrk..", ".krk.krk.", "krk...krk", "kk.....kk"], S_COP = ["....kkk....", ".kkkgggkkk.", "kgggggggggk", "kkkkkkkkkkk", ".kwgwgwgdk.", ".kwgwgwgdk.", ".kwgwgwgdk.", ".kwgwgwgdk.", ".kwgwgwgdk.", ".kkkkkkkkk."], S_FOTO = ["......kkkkkk......", ".....kddddddk.....", "kkkkkkmmmmmmkkkkkk", "kwwwwwwwwwwwwwwyyk", "kmmmmkkkkkkkmmmmmk", "kmmmkbbbbbbbkmmmmk", "kmmkbbwwbbbbbkmmmk", "kmmkbwwbbbbbbkmmmk", "kmmkbbbbbbbcbkmmmk", "kmmkbbbbbbccbkmmmk", "kmmmkbbbbccbkmmmmk", "kddddkkkkkkkdddddk", "kkkkkkkkkkkkkkkkkk"];
/** Sohbet düğmesindeki simge: köşesi kıvrık gülen çıkartma */
const S_CIK = ["...kkkkkkkk...", ".kkwwwwwwwwkk.", ".kwwyyyyyywwk.", "kwwyyyyyyyywwk", "kwyyykyykyyywk", "kwyyykyykyyywk", "kwyyyyyyyyyywk", "kwyyrkkkkryywk", "kwyyykrrkyyooo", "kwwyyykkyyoeek", ".kwwyyyyyoeek.", ".kkwwwwwoeek..", "...kkkkkkkk..."];
export const cikSimge = b => simge(S_CIK, { k: KOYU, w: "#fffdf6", y: "#ffd24a", r: "#f0708a", o: "#d8a03a", e: "#f4e6c8" }, b);

let stilH = 0;
const stil = () => {
  if (stilH) return; stilH = 1; const u = c => `url(${c.toDataURL()})`;
  const kagit = tuval(48, 48, (g, r) => { r("#ecd9b0", 0, 0, 48, 48); for (let i = 0; i < 150; i++) r(["#e4cd9e", "#f3e4c2", "#dcc18e"][i % 3], (i * 37 + (i * i >> 2)) % 48, (i * 23 + (i >> 1)) % 48, 1 + i % 2, 1); });
  const tel = tuval(16, 16, (g, r) => { r("#7c4a2a", 0, 0, 16, 9); r("#9a6238", 0, 0, 16, 2); r("#5a3218", 0, 8, 16, 1); r("#281822", 0, 9, 16, 1); r("#281822", 5, 1, 6, 14); r("#aeb8c6", 6, 2, 4, 12); r("#eef4fa", 6, 2, 1, 11); r("#6d7888", 9, 3, 1, 11); r("#281822", 5, 14, 6, 1); r("#c9b182", 4, 12, 8, 1); });
  const mat = tuval(48, 48, (g, r) => { r("#1c5f52", 0, 0, 48, 48); for (let i = 0; i < 48; i += 12) { r(i ? "#26705f" : "#3f9480", i, 0, 1, 48); r(i ? "#26705f" : "#3f9480", 0, i, 48, 1); } for (let i = 0; i < 48; i += 3) r("#3f9480", i, 1, 1, i % 12 ? 1 : 3); for (let i = 0; i < 60; i++) r(i % 2 ? "#195547" : "#216859", (i * 31) % 48, (i * 17 + i) % 48, 1, 1); });
  const st = el("style"); st.id = "ck-stil"; st.textContent = `
.ck-r{image-rendering:pixelated;display:block;-webkit-user-drag:none;user-select:none;-webkit-touch-callout:none}.ck-r.bos{background:#28182214;outline:2px dashed #28182255;outline-offset:-4px}.ck-r.yok{background:repeating-linear-gradient(135deg,#28182222 0 4px,#28182211 4px 8px);opacity:.7}
.ck-d,.ck-y,.ck-k{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}.ck-d *,.ck-y *,.ck-k *{box-sizing:border-box}.ck-d canvas,.ck-y canvas,.ck-k canvas{image-rendering:pixelated;display:block}
.ck-d{position:relative;display:flex;flex-direction:column;min-height:0;background:${u(tel)} 0 0/32px 32px repeat-x,${u(kagit)} 0 0/96px 96px;border:3px solid #281822;padding:30px 6px 6px}
.ck-du{display:flex;align-items:center;gap:6px;padding:0 2px 4px}.ck-du>canvas:first-child{max-width:60%;object-fit:contain;object-position:left}.ck-du i{flex:1}
.ck-i{width:36px;height:36px;flex:none;padding:0;border:0;border-radius:0;background:none;display:grid;place-items:center;cursor:pointer;touch-action:manipulation}.ck-i.on{background:#e8434f55;outline:2px solid #281822}
.ck-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--ck,64px),1fr));gap:5px;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;min-height:0;padding:2px 2px 4px}
.ck-h{position:relative;aspect-ratio:1;min-width:0;padding:0;border:0;border-radius:0;background:#fff6dc66;outline:2px dashed #b8955c;outline-offset:-3px;display:grid;place-items:center;cursor:pointer;color:transparent;font-size:0;touch-action:pan-y}.ck-h img{width:92%;height:92%;object-fit:contain;filter:drop-shadow(2px 2px 0 #28182244);transition:transform .12s steps(2)}.ck-h:active img{transform:translateY(-4px)}
.ck-h.ek{background:#fffdf6;outline:3px solid #281822;box-shadow:inset 0 -5px 0 #d8c8a4,inset 0 0 0 3px #281822}.ck-h.ek input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;font-size:0}.ck-h.sl::after{content:"";position:absolute;right:0;top:0;width:18px;height:18px;background:linear-gradient(#fff,#fff) center/10px 4px no-repeat,#d8323f;box-shadow:0 0 0 2px #281822}
.ck-n{min-height:0;font:700 12px/1.25 monospace;color:#5a2a18;text-align:center;overflow-wrap:anywhere}.ck-n:empty{display:none}.ck-n:not(:empty){padding:3px 4px}
.ck-b{position:relative;min-height:44px;padding:4px 18px;border:0;border-radius:0;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;background:repeating-linear-gradient(135deg,#0000 0 6px,#ffffff2e 6px 12px),var(--bt,#4f8fd0);clip-path:polygon(0 0,100% 0,calc(100% - 6px) 12%,100% 25%,calc(100% - 6px) 37%,100% 50%,calc(100% - 6px) 62%,100% 75%,calc(100% - 6px) 87%,100% 100%,0 100%,6px 87%,0 75%,6px 62%,0 50%,6px 37%,0 25%,6px 12%)}.ck-b:active{transform:translateY(2px)}.ck-b:disabled{opacity:.5}.ck-b.ye{--bt:#4aa24e}.ck-b.ki{--bt:#cf4450}.ck-b.gr{--bt:#8d8478}.ck-b canvas{max-width:100%;object-fit:contain}
.ck-y{position:absolute;inset:0;z-index:1200;overflow:auto;background:${u(mat)} 0 0/96px 96px;display:flex;align-items:center;justify-content:center;gap:14px;padding:calc(8px + env(safe-area-inset-top,0px)) calc(10px + env(safe-area-inset-right,0px)) calc(8px + env(safe-area-inset-bottom,0px)) calc(10px + env(safe-area-inset-left,0px));touch-action:none;overscroll-behavior:contain}
.ck-o{position:relative;flex:none;width:var(--o);height:var(--o);touch-action:none;cursor:grab;background:repeating-conic-gradient(#ffffff12 0 25%,#0000 0 50%) 0 0/24px 24px}.ck-o.ciz{cursor:crosshair}.ck-o canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.ck-o .go{filter:drop-shadow(4px 5px 0 #0b2a2466)}
.ck-ip{position:absolute;left:50%;top:6px;transform:translateX(-50%);background:#281822d8;padding:3px 8px;pointer-events:none;z-index:2;max-width:100%}.ck-ip canvas{position:static!important;width:auto;height:auto}
.ck-a{display:flex;flex-direction:column;gap:7px;width:min(380px,100%);min-width:0}.ck-s{display:grid;grid-auto-flow:column;grid-auto-columns:46px;gap:4px;overflow-x:auto;touch-action:pan-x;padding:2px;scrollbar-width:none}.ck-s::-webkit-scrollbar{display:none}.ck-s button{width:46px;height:46px;padding:0;border:0;border-radius:0;background:#12463c;box-shadow:inset 0 0 0 2px #0d352d;display:grid;place-items:center;cursor:pointer}.ck-s button canvas{width:40px;height:40px}.ck-s button.on{background:#fff6dc;box-shadow:0 0 0 2px #ffd24a,inset 0 0 0 2px #281822}
.ck-z{display:flex;align-items:center;gap:6px}.ck-z input[type=range]{flex:1;min-width:0;height:36px;margin:0;-webkit-appearance:none;appearance:none;background:repeating-linear-gradient(90deg,#281822 0 2px,#0000 2px 12px) 4px 100%/100% 9px no-repeat,linear-gradient(#ffd98a,#f0b84e) center/100% 24px no-repeat;border-radius:0;touch-action:none;cursor:pointer;accent-color:#281822}.ck-z input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:34px;background:#fffdf6;border:3px solid #281822;border-radius:0;box-shadow:inset 0 -5px 0 #c9c0ae}.ck-z input[type=range]::-moz-range-thumb{width:10px;height:28px;background:#fffdf6;border:3px solid #281822;border-radius:0}
.ck-z input[type=text]{flex:1;min-width:0;height:40px;font:700 16px 'Pixelify Sans',monospace;padding:4px 10px;border:3px solid #281822;border-radius:0;background:#fffdf6;color:#281822;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.ck-f{display:flex;gap:8px}.ck-f .ck-b{flex:1}.ck-y .ck-n,.ck-k .ck-n{color:#ffe39a}
@media(orientation:portrait){.ck-y{flex-direction:column}}@media(max-height:380px){.ck-a{gap:4px}.ck-y .ck-b{min-height:40px}}
.ck-k{position:absolute;inset:0;z-index:1190;background:#120a14c4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:10px;touch-action:none}.ck-k>img[hidden]{display:none}.ck-k>img{width:min(216px,52vh);height:auto;aspect-ratio:1;filter:drop-shadow(5px 6px 0 #0008);animation:ck-g .28s steps(5)}.ck-k .ck-f{flex-wrap:wrap;justify-content:center}.ck-k .ck-b{flex:none}
@keyframes ck-g{0%{transform:scale(.4) rotate(-14deg)}70%{transform:scale(1.1) rotate(4deg)}100%{transform:none}}@media(prefers-reduced-motion:reduce){.ck-k>img{animation:none}}`; document.head.append(st);
};
const sustur = e => { for (const n of ["keydown", "keyup", "keypress", "pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "touchend", "wheel", "contextmenu"]) e.addEventListener(n, o => o.stopPropagation(), { passive: true }); };
const kacis = o => { const f = q => { if (q.key === "Escape") { q.stopPropagation(); o(); } }; addEventListener("keydown", f, true); return () => removeEventListener("keydown", f, true); };

// ---------- defter ----------
/** o: {kok: üst katman yeri, boy: göz boyu, sec(adres,d), kapat(), denetle(yazi)} → defter öğesi */
export const defterAc = o => {
  stil(); const e = el("div", "ck-d"), g = el("div", "ck-g"), not = el("div", "ck-n"), ust = el("div", "ck-du"), sy = el("span"); let silK = false, L = [], z = 0; if (o.boy) e.style.setProperty("--ck", o.boy + "px");
  const de = m => { not.textContent = m || ""; clearTimeout(z); if (m) z = setTimeout(() => { not.textContent = ""; }, 4500); };
  const cop = el("button", "ck-i", simge(S_COP, { k: KOYU, g: "#9aa6b8", w: "#dfe6f0", d: "#6d7888" })), kp = el("button", "ck-i", simge(S_KAPAT, { k: KOYU, r: "#e8434f" })); cop.setAttribute("aria-label", "Çıkartma sil"); kp.setAttribute("aria-label", "Çıkartmaları kapat"); cop.onclick = () => { silK = !silK; de(silK ? "Silmek istediğine iki kez dokun." : ""); ciz(); }; kp.onclick = () => o.kapat();
  ust.append(yazi("Çıkartmalarım", ["#5a2a18", "#7a3c1e"], 1, 2, ""), sy, el("i"), cop, kp); e.append(ust, g, not); sustur(e);
  const ekD = () => { const b = el("label", "ck-h ek", simge(S_FOTO, { k: KOYU, w: "#c9d3e2", m: "#8b98ae", d: "#5f6b80", y: "#ffd24a", b: "#2f6fb5", c: "#8fd0f0" }, 2)), i = el("input"); i.type = "file"; i.accept = "image/*"; i.setAttribute("aria-label", "Fotoğraftan çıkartma yap"); i.onchange = () => { const f = i.files[0]; i.value = ""; if (f) yapAc({ kok: o.kok, dosya: f, denetle: o.denetle, hata: de, bitti: q => { L = [q, ...L.filter(x => x.adres !== q.adres)]; g.scrollTop = 0; ciz(); de("Çıkartman hazır, dokununca gider."); } }); }; b.append(i); return b; };
  const ciz = () => { sy.replaceChildren(yazi(L.length + "/" + YER, ["#a0622c", "#a0622c"], 0, 2, "")); cop.classList.toggle("on", silK); cop.hidden = !L.length; const K = []; if (L.length < YER) K.push(ekD());
    for (const q of L) { const b = el("button", "ck-h" + (silK ? " sl" : "")), im = el("img", "ck-r"); im.src = q.d; im.alt = ""; b.setAttribute("aria-label", silK ? "Çıkartmayı sil" : "Çıkartmayı gönder"); b.append(im); b.onclick = async () => { if (!silK) return o.sec(q.adres, q.d, de); if (!b.dataset.e) { b.dataset.e = 1; de("Bir daha dokunursan silinir."); setTimeout(() => delete b.dataset.e, 3000); return; } b.disabled = true; try { await sil(q.id); L = L.filter(x => x !== q); if (!L.length) silK = false; ciz(); de("Silindi."); } catch (h) { b.disabled = false; de(hataYaz(h)); } }; K.push(b); }
    for (let i = K.length; i < 5; i++) { const b = el("div", "ck-h"); b.style.cursor = "default"; K.push(b); } g.replaceChildren(...K); };
  ciz(); defter(Y => { L = Y.slice(); if (e.isConnected) ciz(); }).then(Y => { L = Y.slice(); ciz(); if (!L.length) de("Fotoğraf makinesine dokun, ilk çıkartmanı yap."); }, h => de(hataYaz(h)));
  return e;
};

// ---------- kesim masası ----------
const fotoOku = f => new Promise((ok, no) => {
  if (!f || !(f.type || "image/").startsWith("image/")) return no(new Error("Bir fotoğraf seç.")); if (f.size > 25e6) return no(new Error("Fotoğraf çok büyük, başka bir tane seç."));
  const im = new Image(), u = URL.createObjectURL(f); im.onerror = () => { URL.revokeObjectURL(u); no(new Error("Fotoğraf açılamadı, başka bir tane dene.")); };
  im.onload = () => { const w = im.naturalWidth, h = im.naturalHeight, r = Math.min(1, 640 / Math.max(w, h)); if (!w || !h) { URL.revokeObjectURL(u); return no(new Error("Fotoğraf açılamadı, başka bir tane dene.")); } const c = el("canvas"); c.width = Math.max(1, Math.round(w * r)); c.height = Math.max(1, Math.round(h * r)); const g = c.getContext("2d"); g.fillStyle = "#efe7d6"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); im.src = ""; ok(c); }; im.src = u; });
/** o: {kok, dosya, bitti(cikartma), hata(yazi), denetle(yazi)} */
export const yapAc = async o => {
  stil(); let kay; try { kay = await fotoOku(o.dosya); } catch (h) { return o.hata && o.hata(h.message); }
  const e = el("div", "ck-y"); e.setAttribute("role", "dialog"); e.setAttribute("aria-label", "Çıkartma yap"); sustur(e);
  const enAz = 62 / Math.min(kay.width, kay.height), enCok = enAz * 6, G = { x: kay.width / 2, y: kay.height / 2, o: enAz }; let bi = 0, ci = 0, met = "", yol = null, cizer = false, M = maske(BICIM[0][1]), bekler = 0, bitti = false;
  const on = el("div", "ck-o"), go = tuval(N, N, () => {}), iz = tuval(N * 2, N * 2, () => {}), ip = el("div", "ck-ip"), not = el("div", "ck-n"); go.className = "go"; on.append(go, iz, ip);
  const ipu = s => { ip.hidden = !s; ip.replaceChildren(...(s ? [yazi(s, ["#fffdf6", "#ffe7b0"], 0, 2, "")] : [])); };
  const olcu = () => { const w = e.clientWidth, h = e.clientHeight, yan = w > h, k = Math.max(2, Math.min(6, Math.floor((yan ? Math.min(h - 18, w - 330) : Math.min(w - 24, h - 330)) / N))); on.style.setProperty("--o", k * N + "px"); };
  const sinirla = () => { G.o = Math.max(enAz * .6, Math.min(enCok, G.o)); G.x = Math.max(0, Math.min(kay.width, G.x)); G.y = Math.max(0, Math.min(kay.height, G.y)); };
  const TAM = new Uint8Array(N * N).fill(1);
  const ciz = () => { bekler = 0; if (bitti) return; if (yol && !cizer) M = yolMaske(yol.map(([x, y]) => [(x - G.x) * G.o + N / 2, (y - G.y) * G.o + N / 2])); goster(go.getContext("2d"), uret(kay, G, cizer ? TAM : M, ci, cizer ? "" : met)); const g = iz.getContext("2d"); g.clearRect(0, 0, N * 2, N * 2); if (cizer && yol) { const P = yol.map(([x, y]) => [((x - G.x) * G.o + N / 2) * 2, ((y - G.y) * G.o + N / 2) * 2]); for (const [r, b] of [[KOYU, 4], ["#ffd24a", 2]]) for (let i = 1; i < P.length; i++) { const [a, c] = P[i - 1], [d, f] = P[i], n = Math.max(1, Math.ceil(Math.hypot(d - a, f - c))); for (let j = 0; j <= n; j++) { g.fillStyle = r; g.fillRect(Math.round(a + (d - a) * j / n) - b / 2, Math.round(c + (f - c) * j / n) - b / 2, b, b); } } } };
  const iste = () => { if (!bekler) bekler = requestAnimationFrame(ciz); };

  const bs = el("div", "ck-s"), cs = el("div", "ck-s"), FR = kay.getContext("2d").getImageData(kay.width >> 1, kay.height >> 1, 1, 1).data, dol = (x, y) => (x + y) % 9 < 3 ? "#f3d9a8" : `rgb(${FR[0]},${FR[1]},${FR[2]})`;
  const biCiz = () => [...bs.children].forEach((b, i) => b.classList.toggle("on", i === bi)), ciCiz = () => [...cs.children].forEach((b, i) => { b.classList.toggle("on", i === ci); });
  BICIM.forEach(([ad, f], i) => { const b = el("button", "", ornek(i, 0, dol)); b.setAttribute("aria-label", ad); b.onclick = () => { bi = i; yol = null; cizer = !f; on.classList.toggle("ciz", cizer); if (f) M = maske(f); ipu(cizer ? "Çevresini çiz" : ""); biCiz(); iste(); }; bs.append(b); });
  CERCEVE.forEach(([ad], i) => { const b = el("button", "", ornek(0, i, dol)); b.setAttribute("aria-label", ad + " çerçeve"); b.onclick = () => { ci = i; ciCiz(); iste(); }; cs.append(b); });
  const ks = el("input"); ks.type = "range"; ks.min = 0; ks.max = 100; ks.setAttribute("aria-label", "Yakınlaştır"); const ksYaz = () => { ks.value = Math.log(G.o / (enAz * .6)) / Math.log(enCok / (enAz * .6)) * 100; }; ks.oninput = () => { G.o = enAz * .6 * (enCok / (enAz * .6)) ** (ks.value / 100); sinirla(); iste(); };
  const yi = el("input"); yi.type = "text"; yi.maxLength = 10; yi.placeholder = "Yazı ekle"; yi.setAttribute("aria-label", "Çıkartma yazısı"); yi.autocomplete = "off"; yi.oninput = () => { met = yi.value.replace(/[^\p{L}\d !?.%+\-]/gu, "").trim(); iste(); }; yi.onkeydown = q => { q.stopPropagation(); if (q.key === "Enter") yi.blur(); };
  const kapa = () => { if (bitti) return; bitti = true; esc(); removeEventListener("resize", olcu); cancelAnimationFrame(bekler); e.remove(); }, esc = kacis(kapa);
  const kd = dugme("Kaydet", "ye", async () => { if (cizer) { not.textContent = "Önce parmağınla çevresini çiz."; return; } const m = met && o.denetle ? o.denetle(met) : ""; if (m) { not.textContent = m; return; } kd.disabled = true; not.textContent = ""; try { ciz(); const q = await ekle(await kaydet(kay, G, M, ci, met, MAKS - 100)); kapa(); o.bitti(q); } catch (h) { not.textContent = hataYaz(h); kd.disabled = false; } });
  const a = el("div", "ck-a", bs, cs, el("div", "ck-z", ks), el("div", "ck-z", yi), not, el("div", "ck-f", dugme("Vazgeç", "gr", kapa), kd)); e.append(on, a);

  // tek parmak taşır (ya da keser), iki parmak ve tekerlek yakınlaştırır. offsetX kullanılır: oyun ekranı döndürülmüş olsa da doğru yeri verir.
  const P = new Map(), yer = q => [q.offsetX / on.clientWidth * N, q.offsetY / on.clientHeight * N], kaynak = ([x, y]) => [(x - N / 2) / G.o + G.x, (y - N / 2) / G.o + G.y];
  on.addEventListener("pointerdown", q => { q.preventDefault(); if (document.activeElement === yi) yi.blur(); try { on.setPointerCapture(q.pointerId); } catch (_) {} P.set(q.pointerId, yer(q)); if (cizer) { yol = P.size === 1 ? [kaynak(yer(q))] : null; ipu(""); iste(); } });
  on.addEventListener("pointermove", q => { const e0 = P.get(q.pointerId); if (!e0) return; const y = yer(q); if (cizer) { if (P.size === 1 && yol) { const k = kaynak(y), s = yol[yol.length - 1]; if (Math.hypot(k[0] - s[0], k[1] - s[1]) * G.o > .8) { yol.push(k); iste(); } } P.set(q.pointerId, y); return; }
    if (P.size === 1) { G.x -= (y[0] - e0[0]) / G.o; G.y -= (y[1] - e0[1]) / G.o; P.set(q.pointerId, y); } else { const [i1] = [...P.keys()].filter(i => i !== q.pointerId), d = P.get(i1), a0 = Math.hypot(e0[0] - d[0], e0[1] - d[1]), a1 = Math.hypot(y[0] - d[0], y[1] - d[1]); if (a0 > 1) G.o *= a1 / a0; G.x -= (y[0] - e0[0]) / 2 / G.o; G.y -= (y[1] - e0[1]) / 2 / G.o; P.set(q.pointerId, y); ksYaz(); } sinirla(); iste(); });
  const birak = q => { if (!P.delete(q.pointerId) || !cizer || P.size) return; if (!yol || yol.length < 8) { yol = null; ipu("Çevresini çiz"); return iste(); } const X = yol.map(p => p[0]), Y = yol.map(p => p[1]), w = Math.max(...X) - Math.min(...X), h = Math.max(...Y) - Math.min(...Y); if (Math.max(w, h) * G.o < 10) { yol = null; ipu("Biraz daha büyük çiz"); return iste(); }
    cizer = false; on.classList.remove("ciz"); G.x = (Math.max(...X) + Math.min(...X)) / 2; G.y = (Math.max(...Y) + Math.min(...Y)) / 2; G.o = 60 / Math.max(w, h); ksYaz(); ciz(); if (M.reduce((s, v) => s + v, 0) < 200) { yol = null; cizer = true; ipu("Tek çizgiyle çevresini dön"); G.o = enAz; ksYaz(); iste(); } };
  on.addEventListener("pointerup", birak); on.addEventListener("pointercancel", birak); on.addEventListener("wheel", q => { q.preventDefault(); if (cizer) return; G.o *= q.deltaY < 0 ? 1.1 : 1 / 1.1; sinirla(); ksYaz(); iste(); }, { passive: false });
  o.kok.append(e); addEventListener("resize", olcu); olcu(); ksYaz(); biCiz(); ciCiz(); ipu(""); ciz();
};

// ---------- kart: sohbetteki çıkartmaya dokununca ----------
/** o: {kok, adres, benim, yetkili, sil()} */
export const kartAc = async o => {
  stil(); const d = await resim(o.adres); if (!d && !o.sil) return; const e = el("div", "ck-k"), im = el("img", "ck-r"), f = el("div", "ck-f"), not = el("div", "ck-n"); e.setAttribute("role", "dialog"); e.setAttribute("aria-label", "Çıkartma"); if (d) im.src = d; else { im.hidden = true; not.textContent = "Bu çıkartma kaldırılmış."; } im.alt = "Çıkartma"; sustur(e);
  const kapa = () => { esc(); e.remove(); }, esc = kacis(kapa); e.onclick = q => { if (q.target === e) kapa(); };
  const is = (b, p, m) => { b.disabled = true; p.then(() => { not.textContent = m; b.remove(); }, h => { b.disabled = false; not.textContent = hataYaz(h); }); };
  if (d && !o.benim) { const L = await defter().catch(() => []); if (L.some(q => q.d === d)) not.textContent = "Bu çıkartma defterinde var."; else { const b = dugme("Defterime ekle", "ye", () => is(b, ekle(d), "Defterine eklendi!")); f.append(b); } }
  if (o.sil) { const b = dugme("Mesajı sil", "ki", () => is(b, Promise.resolve(o.sil()), "Mesaj silindi.")); f.append(b); }
  if (d && o.yetkili && sahibi(o.adres)) { let n = 0; const b = dugme("Çıkartmayı kaldır", "ki", () => { if (!n++) { not.textContent = "Sahibinin defterinden de silinir. Bir daha dokun."; return; } is(b, kaldir(o.adres), "Çıkartma kaldırıldı."); }); f.append(b); }
  f.append(dugme("Kapat", "gr", kapa)); e.append(im, not, f); o.kok.append(e);
};
