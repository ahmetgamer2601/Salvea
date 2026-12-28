// Işıklı piksel çizim aracı: şekiller bir yükseklik haritasına dizilir, sonra her piksel yönlü ışık, gölge, parlama ve dokuyla boyanır.
// Renkler az sayıda tona indirilir ve tonlar arası noktalı geçişle bağlanır; sonuç gerçek piksel sanatı olarak kalır.
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], KOY = [40, 24, 34], KOD = [26, 12, 20];
export const eh2 = (i, j = 0) => { const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); };
// Tam sayı noktalar için hazır tablo: gürültü her pikselde sinüs hesaplamaz
const TB = new Float32Array(65536); for (let i = 0; i < 65536; i++) TB[i] = eh2(i >> 8, i & 255);
const et = (a, b) => TB[(a & 255) << 8 | b & 255];
/** Yumuşak gürültü (0..1) */
export const gur = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return (et(a, b) * (1 - p) + et(a + 1, b) * p) * (1 - q) + (et(a, b + 1) * (1 - p) + et(a + 1, b + 1) * p) * q; };
export const fgur = (x, y) => gur(x, y) * .57 + gur(x * 2.13 + 7, y * 2.13) * .29 + gur(x * 4.3, y * 4.3 + 3) * .14;
export const hex = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
/** Anahtar renklerden n tonluk palet */
export const ton = (L, n = 9) => { const K = L.map(hex), o = []; for (let i = 0; i < n; i++) { const p = i / (n - 1) * (K.length - 1), a = Math.min(K.length - 2, Math.floor(p)), u = p - a; o.push(K[a].map((v, j) => Math.round(v + (K[a + 1][j] - v) * u))); } return o; };
/** Voronoi hücresi: [en yakın uzaklık, ikinci uzaklık, hücre no] */
export const hucre = (x, y) => { const a = Math.floor(x), b = Math.floor(y); let d1 = 81, d2 = 81, id = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = x - a - i - .15 - et(a + i, b + j) * .7, q = y - b - j - .15 - et(b + j, a + i + 40) * .7, d = p * p + q * q; if (d < d1) { d2 = d1; d1 = d; id = et(a + i + 9, b + j + 3); } else if (d < d2) d2 = d; } return [Math.sqrt(d1), Math.sqrt(d2), id]; };

/** w, h: çıktı pikseli; s: birim başına piksel; ox, oy: birim cinsinden kaydırma */
export const blok = (w, h, s = 1, ox = 0, oy = 0) => { const N = w * h, z = new Float32Array(N).fill(-1e3), m = new Uint8Array(N), M = [null]; let D = null;
  const nk = (x, y) => D ? [D[0] + x * D[2] - y * D[3], D[1] + x * D[3] + y * D[2]] : [x, y];
  const kut = (x0, y0, x1, y1, f) => { const a = Math.max(0, Math.floor((x0 + ox) * s)), b = Math.max(0, Math.floor((y0 + oy) * s)), c = Math.min(w - 1, Math.ceil((x1 + ox) * s)), e = Math.min(h - 1, Math.ceil((y1 + oy) * s)); for (let j = b; j <= e; j++) for (let i = a; i <= c; i++) f((i + .5) / s - ox, (j + .5) / s - oy, j * w + i); };
  const yaz = (i, v, k) => { if (v > z[i]) { z[i] = v; m[i] = k; } };
  const B = { w, h, z, m,
    /** r: palet, d(x,y): doku (-1..1), p: parlama, s: parlama keskinliği, g: kendi ışığı, t: tüy pürüzü */
    mal: q => { M.push({ p: 0, s: 14, g: 0, t: 0, ...q, r: ton(q.r) }); return M.length - 1; },
    don: (x, y, a) => { D = x == null ? null : [x, y, Math.cos(a), Math.sin(a)]; return B; },
    /** Uçlara doğru incelebilen boru: [x, y, yarıçap, ...] */
    zin: (k, d, P, bas = 1) => { const t = M[k].t; for (let q = 0; q + 5 < P.length; q += 3) { const [x0, y0] = nk(P[q], P[q + 1]), [x1, y1] = nk(P[q + 3], P[q + 4]), r0 = P[q + 2], r1 = P[q + 5], r = Math.max(r0, r1) + t, dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1e-6; kut(Math.min(x0, x1) - r, Math.min(y0, y1) - r, Math.max(x0, x1) + r, Math.max(y0, y1) + r, (x, y, i) => { const u = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l)); let e = r0 + (r1 - r0) * u; const a = x - x0 - dx * u, b = y - y0 - dy * u; const c = a * a + b * b; let v = e * e - c; if (t) { const n = e + (gur(x * 1.4 + 3, y * 1.4) - .45) * t * 2; if (n * n <= c || n < 0) return; v = Math.max(v, .02) + (gur(x * 1.1, y * 1.8) - .5) * t * e * .22; if (v < .02) v = .02; } if (v > 0) yaz(i, d + Math.sqrt(v) * bas, k); }); } return B; },
    elp: (k, d, cx, cy, rx, ry, a = 0, bas = 0) => { const [x0, y0] = nk(cx, cy), A = a + (D ? Math.atan2(D[3], D[2]) : 0), c = Math.cos(A), n = Math.sin(A), r = Math.max(rx, ry) + M[k].t, hz = bas || Math.min(rx, ry), t = M[k].t; kut(x0 - r, y0 - r, x0 + r, y0 + r, (x, y, i) => { const a1 = ((x - x0) * c + (y - y0) * n) / rx, b1 = (-(x - x0) * n + (y - y0) * c) / ry; let v = 1 - a1 * a1 - b1 * b1; if (t) { if (v + (gur(x * 1.4 + 3, y * 1.4) - .45) * t * .5 <= 0) return; v = Math.max(.01, v); } if (v > 0) yaz(i, d + Math.sqrt(v) * hz, k); }); return B; },
    /** Kenarı pahlı çokgen: [x, y, ...]; b: pah genişliği, e: pah yüksekliği */
    cok: (k, d, P, b = 2, e = b, f) => { const Q = []; for (let i = 0; i < P.length; i += 2) Q.push(nk(P[i], P[i + 1])); const X = Q.map(q => q[0]), Y = Q.map(q => q[1]); kut(Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y), (x, y, i) => { let ic = false, u = 1e9; for (let a = 0, c = Q.length - 1; a < Q.length; c = a++) { const [x0, y0] = Q[a], [x1, y1] = Q[c]; if (y0 > y !== y1 > y && x < (x1 - x0) * (y - y0) / (y1 - y0) + x0) ic = !ic; const dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1e-6))); u = Math.min(u, (x - x0 - dx * t) ** 2 + (y - y0 - dy * t) ** 2); } if (ic) yaz(i, d + Math.min(1, Math.sqrt(u) / b) * e + (f ? f(x, y) : 0), k); }); return B; },
    /** Serbest yüzey: f(x, y) yükseklik döndürür ya da null */
    yuz: (k, x0, y0, x1, y1, f) => { kut(x0, y0, x1, y1, (x, y, i) => { const v = f(x, y); if (v != null) yaz(i, v, k); }); return B; },
    /** Var olan yüzeyi kazır ya da yükseltir; f: [yükseklik farkı, yeni malzeme] */
    oy: (x0, y0, x1, y1, f) => { kut(x0, y0, x1, y1, (x, y, i) => { if (z[i] < -900) return; const v = f(x, y, m[i]); if (v) { z[i] += v[0]; if (v[1]) m[i] = v[1]; } }); return B; },
    dolu: (x, y) => { const a = Math.floor((x + ox) * s), b = Math.floor((y + oy) * s); return a >= 0 && b >= 0 && a < w && b < h && z[b * w + a] > -900; },
    /** Işığı uygular ve tuvale döker. duz: noktalı geçiş ve parlama olmadan iri, düz ton basamakları. i: ışık yönü, a: ortam ışığı, k: kenar ışığı rengi, dis: dış çizgi */
    ciz: ({ i: I = [-.5, -.66, .56], a: amb = .2, k: rk = null, kv = .5, dis = 1, yum = 1, golge = 1, duz = 0 } = {}) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"), im = g.createImageData(w, h), o = im.data, Z = new Float32Array(N), pr = rk && hex(rk);
      // aynı malzemenin küçük eklem izleri yumuşatılır
      Z.set(z); for (let q = 0; q < yum * Math.max(1, Math.round(s)); q++) { const c = Z.slice(); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const p = j * w + i; if (c[p] < -900) continue; let t = c[p] * 2, n = 2; for (const e of [-1, 1, -w, w]) if (m[p + e] === m[p] && Math.abs(c[p + e] - c[p]) < 2.5) { t += c[p + e]; n++; } Z[p] = t / n; } }
      const glow = new Float32Array(N), gm = new Uint8Array(N), G = Math.round(4 * s); let isik = 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i; if (Z[p] > -900 && M[m[p]].g) { isik = 1; if ((i + j) % 2) continue; for (let b = -G; b <= G; b++) for (let a = -G; a <= G; a++) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h) continue; const e = 1 - Math.hypot(a, b) / G; if (e > 0) { const t = y * w + x; glow[t] += e * e * .34 * M[m[p]].g; gm[t] = m[p]; } } } }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i, P = p * 4; if (Z[p] < -900) { if (dis) { let k = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < w && y < h && Z[y * w + x] > -900 && !(M[m[y * w + x]].g > 1)) k = 1; } if (k) { const c = duz ? KOD : KOY; o[P] = c[0]; o[P + 1] = c[1]; o[P + 2] = c[2]; o[P + 3] = 255; } } continue; }
        const q = M[m[p]], X = (i + .5) / s - ox, Y = (j + .5) / s - oy, al = (a, b) => { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h) return Z[p] - 1.2 / s; const v = Z[y * w + x]; return v < -900 ? Z[p] - 1.6 / s : Math.max(Z[p] - 3 / s, Math.min(Z[p] + 3 / s, v)); };
        let nx = (al(-1, 0) - al(1, 0)) * s / 2, ny = (al(0, -1) - al(0, 1)) * s / 2; const dk = q.d ? q.d(X, Y) : 0, L = Math.hypot(nx, ny, 1); nx /= L; ny /= L; const nz = 1 / L; let v = Math.max(0, nx * I[0] + ny * I[1] + nz * I[2]) * .92 + amb;
        if (golge && !q.g) { let sh = 0, ao = 0; for (let t = 1; t < 9; t++) { const x = Math.round(i + I[0] * t * s * 1.1), y = Math.round(j + I[1] * t * s * 1.1); if (x < 0 || y < 0 || x >= w || y >= h) break; if (Z[y * w + x] > Z[p] + t * 1.1 + .8) { sh = 1; break; } } const r = Math.round(2 * s); for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < w && y < h) ao += Math.min(1, Math.max(0, Z[y * w + x] - Z[p] - .5) / 4); } v -= sh * .22 + ao * .09; }
        v += dk * .3 + (q.b || 0); if (q.g) v = .5 + dk * .5 + nz * .3 - (q.b || 0); const n = q.r.length; let t = duz ? Math.round(Math.max(0, Math.min(1, v)) * 4) * (n - 1) >> 2 : Math.round(Math.max(0, Math.min(1, v)) * (n - 1) + (BY[(j & 3) * 4 + (i & 3)] / 16 - .47) * .75); t = Math.max(0, Math.min(n - 1, t)); let c = q.r[t];
        let ic = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < w && y < h && Z[y * w + x] > Z[p] + 3.2) ic = 1; } if (ic && !q.g) c = q.r[0].map((e, a) => (e + KOY[a]) >> 1);
        if (q.p && !ic && !duz) { const hx = I[0], hy = I[1], hz = I[2] + 1, hl = Math.hypot(hx, hy, hz), e = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), q.s) * q.p; if (e > .6) c = q.r[n - 1].map(a => Math.min(255, a + 40)); else if (e > .4) c = q.r[Math.min(n - 1, t + 2)]; }
        if (pr && !ic && !q.g && !duz) { const e = nx * .8 + ny * -.15 - nz * .25; if (e > .34 + (BY[(j & 3) * 4 + (i & 3)] / 16) * .16) c = c.map((a, b) => a + (pr[b] - a) * kv); }
        if (isik && !q.g && glow[p] > .12) { const e = Math.min(.4, Math.floor(glow[p] * 5 + BY[(j & 3) * 4 + (i & 3)] / 20) / 11), r = M[gm[p]].r[3]; c = c.map((a, b) => Math.min(255, a + r[b] * e * .8)); }
        o[P] = c[0]; o[P + 1] = c[1]; o[P + 2] = c[2]; o[P + 3] = 255; }
      g.putImageData(im, 0, 0); return cv; } };
  return B; };

/** Noktalı geçişli zemin: f(x, y) 0..1 arası ton döndürür ya da [ton, palet no] */
export const boya = (w, h, PL, f, y0 = 0) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"), im = g.createImageData(w, h), o = im.data, T = PL.map(q => ton(q, 10)); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = f(i, j + y0), v = q.length ? q[0] : q, r = T[q.length ? q[1] : 0], n = r.length, t = Math.max(0, Math.min(n - 1, Math.round(v * (n - 1) + (BY[(j + y0 & 3) * 4 + (i & 3)] / 16 - .47) * .9))), c = r[t], p = (j * w + i) * 4; o[p] = c[0]; o[p + 1] = c[1]; o[p + 2] = c[2]; o[p + 3] = 255; } g.putImageData(im, 0, 0); return cv; };
