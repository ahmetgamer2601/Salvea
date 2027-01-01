// Uzak bölgelerin zemin pikselleri. Hesap telefonun ikinci çekirdeğinde (işçi) yapılır, oyun hiç beklemez;
// işçi açılamazsa aynı üreteçler oyunun içinde dilim dilim çalışır.
const T = 16, renk = h => { const n = parseInt(h.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; };
const mdGur = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Maden Vadisi */
export const vadiPx = function* ({ W, H, VD, MDW, MDH, kopru }) { const vAl = (x, y) => x < 0 || y < 0 || x >= MDW || y >= MDH ? 0 : VD[y * MDW + x];
      const P = new Uint32Array(W * H);
      const C = {}; for (const h of ["#5c63b4", "#666ebf", "#555aa6", "#8890dc", "#4a4e92", "#a87c36", "#b88c3c", "#9a7a32", "#86803a", "#c89a48", "#7d6a54", "#b4a48e", "#cbbda6", "#9c8c78", "#e2d8c4", "#8a5a46", "#6e4434", "#533228", "#d8a454", "#a4723e", "#8a5c30", "#6a4222", "#857688", "#9e90a0", "#6c5e72", "#b4a8b6", "#a4a8ea"]) C[h] = renk(h);
      const tip = (x, y) => vAl(x >> 4, y >> 4);
      const org = (x, y) => { const wx = x + Math.round(Math.sin(y * .23) * 2.5 + Math.sin(x * .11 + y * .07) * 3), wy = y + Math.round(Math.cos(x * .19) * 2.5 + Math.sin(y * .13 - x * .05) * 3); const t0 = tip(x, y); return t0 === 2 || t0 === 4 ? t0 : tip(wx, wy) === 2 ? tip(x, y) : tip(wx, wy); };
      const M = new Uint8Array(W * H); for (let y = 0; y < H; y++) { yield; for (let x = 0; x < W; x++) M[y * W + x] = org(x, y); }
      const al = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : M[y * W + x];
      for (let y = 0; y < H; y++) { yield; for (let x = 0; x < W; x++) { const t0 = M[y * W + x], r = mdGur(x, y); let c2;
        if (t0 === 0) { let yuk = 0; for (let q = 1; q <= 14; q++) if (al(x, y - q)) { yuk = q; break; }
          if (yuk) { if (yuk <= 10) { c2 = C[(x + (yuk >> 2) * 5) % 11 < 2 ? "#533228" : yuk % 4 === 0 ? "#6e4434" : "#8a5a46"]; if (yuk === 1) c2 = C["#533228"]; } else c2 = C[yuk === 11 && r < .6 ? "#a4a8ea" : "#4a4e92"]; }
          else { const b = Math.sin(x * .031) + Math.sin(y * .043) + Math.sin((x + y) * .017); c2 = C[b > 1.1 ? "#666ebf" : b < -1.1 ? "#555aa6" : "#5c63b4"]; if (((x + y * 2) % 16 === 0 && (x - y * 2) % 8 === 0) || r < .0015) c2 = C["#8890dc"]; if (al(x - 2, y) || al(x + 2, y) || al(x, y + 2)) c2 = C["#8890dc"]; } }
        else if (t0 === 1) { const b = Math.sin(x * .045 + Math.sin(y * .03) * 2) + Math.sin(y * .052 + x * .013); c2 = C[b > .9 ? "#c89a48" : b < -1 ? "#86803a" : b < -.4 ? "#9a7a32" : "#b88c3c"]; if (r < .09) c2 = C["#a87c36"]; else if (r > .955) c2 = C["#c89a48"]; if (!al(x, y + 3) || !al(x, y - 2) || !al(x - 2, y) || !al(x + 2, y)) c2 = C["#d8a454"]; }
        else if (t0 === 3) { const sy = y / 7 | 0, sx = (x + (sy % 2) * 5) / 10 | 0, ix = (x + (sy % 2) * 5) % 10, iy = y % 7, h = mdGur(sx, sy); c2 = C[ix === 0 || iy === 0 ? "#7d6a54" : h < .33 ? "#9c8c78" : h < .75 ? "#b4a48e" : "#cbbda6"]; if ((iy === 1 && ix > 1 && ix < 8) && h > .2) c2 = C["#e2d8c4"]; if ((ix === 1 || ix === 9) && (iy === 1 || iy === 6)) c2 = C["#7d6a54"]; }
        else if (t0 === 5) { const gx = x / 10 | 0, gy = y / 9 | 0; let d1 = 999, d2 = 999, h = 0, yx = 0, yy2 = 0; for (let j = -1; j <= 1; j++) for (let q = -1; q <= 1; q++) { const X = gx + q, Y = gy + j, h1 = mdGur(X + 90, Y), px = X * 10 + (Y & 1) * 5 + 2 + h1 * 6, py = Y * 9 + 2 + mdGur(X, Y + 70) * 5, u = Math.hypot(x - px, (y - py) * 1.12); if (u < d1) { d2 = d1; d1 = u; h = h1; yx = x - px; yy2 = y - py; } else if (u < d2) d2 = u; } c2 = C[d2 - d1 < 1.5 ? "#7d6a54" : yy2 < -1.5 && yx < 2 ? "#e2d8c4" : yy2 > 2 ? "#9c8c78" : h < .5 ? "#b4a48e" : "#cbbda6"]; if (!al(x, y + 3) || !al(x + 3, y) || !al(x - 3, y)) c2 = C["#d8a454"]; }
        else if (t0 === 4) { const ust = y - 3 * 16 - (Math.sin(x * .07) * 4 + Math.sin(x * .023) * 6 | 0); if (ust < 30) { c2 = C[r < .1 ? "#a87c36" : r > .93 ? "#c89a48" : Math.sin(x * .06) + Math.sin(y * .09) > .7 ? "#86803a" : "#9a7a32"]; if (ust > 26) c2 = C["#d8a454"]; }
          else { const bh = 15, gy = (y + (Math.sin(x * .045) * 5 | 0)) / bh | 0, iy = (y + (Math.sin(x * .045) * 5 | 0)) % bh, gen = 17 + (mdGur(gy, 3) * 9 | 0), kx = x + (gy * 11), gx = kx / gen | 0, ix = kx % gen, h = mdGur(gx, gy + 40), kose = (ix < 3 && iy < 3) || (ix > gen - 4 && iy < 3) || (ix < 3 && iy > bh - 4);
            c2 = C[ix < 1 || iy < 1 || kose ? "#533228" : iy < 3 ? "#a4723e" : ix < 3 ? "#8a5c30" : iy > bh - 4 ? "#533228" : h < .5 ? "#8a5a46" : "#6e4434"]; if (r < .05) c2 = C["#a4723e"]; if (ust < 34) c2 = C["#533228"]; } }
        else { const ix = x % 7, dikey = kopru.some(q => q[3] - q[1] > q[2] - q[0] && x >= q[0] * T - 4 && x < q[2] * T + 20 && y >= q[1] * T - 8 && y < q[3] * T + 24); const u = dikey ? y % 7 : ix; c2 = C[u === 0 ? "#6a4222" : u === 1 ? "#d8a454" : mdGur(dikey ? y / 7 | 0 : x / 7 | 0, dikey ? x / 30 | 0 : y / 30 | 0) < .5 ? "#a4723e" : "#8a5c30"]; if (r < .03) c2 = C["#6a4222"]; }
        P[y * W + x] = c2; } }
      return { M, P };
};
/** Mağara */
export const magaraPx = function* ({ W, H, MGm, MGW, MGH }) { const gAl = (x, y) => x < 0 || y < 0 || x >= MGW || y >= MGH ? 0 : MGm[y * MGW + x];
      const P = new Uint32Array(W * H), C = {}; for (const h of ["#453a54", "#3e344c", "#4e425e", "#2e2640", "#5a4e6c", "#171022", "#1f1730", "#2a2040", "#6a5a80", "#7e6c94", "#544668", "#3a2e4a", "#1e4a7a", "#2a6a9a", "#5ab0d0"]) C[h] = renk(h);
      const al = (x, y) => { const wx = x + Math.round(Math.sin(y * .21) * 3 + Math.sin(x * .13 + y * .09) * 3), wy = y + Math.round(Math.cos(x * .17) * 3 + Math.sin(y * .15 - x * .06) * 3); return gAl(wx >> 4, wy >> 4); };
      const M = new Uint8Array(W * H); for (let y = 0; y < H; y++) { if (y % 6 === 5) yield; for (let x = 0; x < W; x++) M[y * W + x] = al(x, y); }
      const m = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : M[y * W + x];
      for (let y = 0; y < H; y++) { if (y % 4 === 3) yield; for (let x = 0; x < W; x++) { const t0 = M[y * W + x], r = mdGur(x + 7, y); let c2;
        if (t0 === 0) { let yuk = 0; for (let q = 1; q <= 22; q++) if (m(x, y + q)) { yuk = q; break; }
          if (yuk) { const ix = (x + (yuk >> 3) * 9) % 19; c2 = C[yuk > 20 ? "#7e6c94" : yuk < 3 ? "#1f1730" : ix < 2 ? "#3a2e4a" : (yuk + (Math.sin(x * .12) * 3 | 0)) % 8 < 2 ? "#3a2e4a" : ix < 8 ? "#6a5a80" : "#544668"]; }
          else { const kx = (x + (y / 13 | 0) * 7) / 17 | 0, ky = y / 13 | 0; c2 = C[mdGur(kx, ky) < .5 ? "#171022" : "#1f1730"]; if ((x + (y / 13 | 0) * 7) % 17 === 1 || y % 13 === 1) c2 = C["#2a2040"]; if (m(x - 3, y) || m(x + 3, y) || m(x, y - 3)) c2 = C["#544668"]; } }
        else if (t0 === 2) { c2 = C[(x + y * 3) % 23 < 3 && y % 5 === 0 ? "#5ab0d0" : Math.sin(x * .07) + Math.sin(y * .09) > .5 ? "#2a6a9a" : "#1e4a7a"]; if (m(x, y - 3) !== 2) c2 = C["#171022"]; }
        else { const b = Math.sin(x * .05 + Math.sin(y * .04) * 2) + Math.sin(y * .06 + x * .02); c2 = C[b > .9 ? "#4e425e" : b < -.9 ? "#3e344c" : "#453a54"]; if (r < .07) c2 = C["#3e344c"]; else if (r > .97) c2 = C["#5a4e6c"]; if (!m(x, y - 7)) c2 = C["#2e2640"]; }
        P[y * W + x] = c2; } }
      return { M, P };
};
const bitir = it => { for (;;) { const r = it.next(); if (r.done) return r.value; } };
/* büyük resimler: çizen dosya işçide açılır, pikselleri geri gönderilir */
const resim = async v => { if (!globalThis.document) globalThis.document = { createElement: () => new OffscreenCanvas(1, 1) }; const c = (await import(v.dosya))[v.is](...v.arg); return { P: c.getContext("2d").getImageData(0, 0, c.width, c.height).data, B: Int32Array.of(c.width, c.height) }; };
const URET = { resim, vadi: async v => bitir(vadiPx(v)), magara: async v => bitir(magaraPx(v)), /* adanın ve ovanın kuralları kendi dosyalarında: dosyayı isteyen, adresini de gönderir */ ada: async v => ({ B: (await import(v.dosya)).adaPx(v.kis) }), ova: async v => bitir((await import(v.dosya)).ovaPx()) };
if (typeof document === "undefined") onmessage = async e => { const { no, ad, veri } = e.data; try { const r = await URET[ad](veri); postMessage({ no, r }, Object.values(r).map(q => q.buffer)); } catch (er) { postMessage({ no, hata: String(er) }); } };
/** Biten bölgeler: üreteç buradan alır, yoksa kendisi hesaplar */
export const bolgeP = {};
let isci = null, bozuk = false, no = 0, uyku = 0; const bek = new Map(), birak = () => { bozuk = true; if (isci) isci.terminate(); isci = null; for (const f of bek.values()) f(null); bek.clear(); };
/** Bölgeyi işçide hesaplatır, sonucu bolgeP içine koyar. İşçi yoksa sessizce döner. */
export const bolgeIste = async (ad, veri, anahtar = ad) => { if (bozuk || bolgeP[anahtar]) return; try { if (!isci) { isci = new Worker(import.meta.url, { type: "module" }); isci.onmessage = e => { const f = bek.get(e.data.no); bek.delete(e.data.no); if (f) f(e.data.r || null); }; isci.onerror = e => { e.preventDefault && e.preventDefault(); birak(); }; } const n = ++no; const r = await new Promise(ok => { bek.set(n, ok); isci.postMessage({ no: n, ad, veri }); setTimeout(() => { if (bek.delete(n)) ok(null); }, 40000); }); if (r) bolgeP[anahtar] = r; /* boş kalan işçi belleği bırakır */ clearTimeout(uyku); uyku = setTimeout(() => { if (isci && !bek.size) { isci.terminate(); isci = null; } }, 20000); } catch (_) { birak(); } };
/** Resmi işçide çizdirir; işçi ya da tarayıcı yapamazsa null döner, resim eskisi gibi oyunda çizilir */
export const resimIste = async (dosya, is, arg) => { const ad = is + arg; await bolgeIste("resim", { dosya, is, arg }, ad); const r = bolgeP[ad]; if (!r) return null; delete bolgeP[ad]; const c = document.createElement("canvas"); c.width = r.B[0]; c.height = r.B[1]; c.getContext("2d").putImageData(new ImageData(r.P, r.B[0], r.B[1]), 0, 0); return c; };
