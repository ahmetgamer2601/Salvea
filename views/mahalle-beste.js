// Salvea: köyün müzikleri. Ezgiler nota nota elle yazılmıştır; her parçanın girişi, kıtası, nakaratı ve bitişi vardır.
// Aynı parça her çalışında başka çalgıyla, başka perdeden ve başka düzenlemeyle gelir; insan eli gibi hafif oynar.
import { tiniKur } from "./mahalle-tini.js?v=1";

const SES = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
/** "g#4/2" → [68, 2]; "-/2" susar; sayı yoksa sekizlik */
const oku = s => s.split("|").map(b => b.trim().split(/\s+/).map(x => { const [n, d] = x.split("/"), m = /^([a-g])([#b]?)(\d)$/.exec(n); return [m ? 12 * (+m[3] + 1) + SES[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) : 0, d ? +d : 1]; }));
const TUR = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], M: [0, 4, 7, 11], m7: [0, 3, 7, 10], s: [0, 5, 7], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9] };
const akor = s => s.split(/\s+/).map(x => { const m = /^([A-G])([#b]?)(m7|m6|m|M|7|6|s)?$/.exec(x); return [SES[m[1].toLowerCase()] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0), TUR[m[3] || ""]]; });
const P = (o) => { for (const k of ["A", "B"]) o[k] = { e: oku(o[k][1]), c: akor(o[k][0]) }; return o; };

const PARCA = {
  sabah: P({ n: 8, bpm: 98, sal: .08, es: "tarak", bz: "kontrbas", ez: ["flut", "piyano", "gitar"], vur: "hafif", dem: 1,
    A: ["G D Em C G C D G", "b4/3 d5 b4/2 a4 g4|a4/3 b4 a4/2 f#4/2|g4/3 a4 b4/2 d5/2|e5/4 d5/2 b4/2|b4/3 d5 b4/2 a4 g4|e4/3 g4 a4/2 g4/2|a4/2 b4 a4 f#4/2 d4/2|g4/6 -/2"],
    B: ["Em Bm C G Am C D D", "e5/3 d5 e5/2 g5/2|f#5/3 e5 d5/4|e5/2 d5 c5 e5/2 d5/2|b4/6 -/2|c5/3 b4 a4/2 c5/2|e5/3 d5 c5/2 e5/2|d5/4 a4/2 b4/2|a4/6 -/2"] }),
  kiyi: P({ n: 6, bpm: 58, sal: 0, es: "dalga", bz: "kontrbas", ez: ["flut", "piyano", "yayli"], vur: "yok", dem: 1,
    A: ["D A Bm G D G A D", "f#5/3 e5/2 d5|c#5/3 a4/3|d5/2 e5 f#5/2 d5|b4/6|a4/3 d5/2 e5|g5/2 f#5 e5/2 d5|e5/3 c#5/3|d5/6"],
    B: ["G A F#m Bm Em G A A", "b4/2 d5 g5/3|a5/2 g5 e5/3|f#5/2 e5 c#5/3|d5/6|e5/2 f#5 g5/3|b5/2 a5 g5/3|a5/6|e5/3 -/3"] }),
  carsi: P({ n: 9, bpm: 118, sal: 0, es: "dokuz", bz: "kontrbas", ez: ["saz", "flut", "saz"], vur: "dokuz", dem: 0,
    A: ["Am G F E Am G E Am", "a4/2 c5/2 b4/2 a4/3|g4/2 b4/2 d5/2 b4/3|c5/2 b4/2 a4/2 f4/3|g#4/2 a4/2 b4/2 e4/3|a4 b4 c5/2 e5/2 d5/3|d5 c5 b4/2 d5/2 b4/3|c5/2 b4/2 a4/2 g#4/3|a4/6 -/3"],
    B: ["Dm Am G C Dm Am E Am", "d5/2 f5/2 e5/2 d5/3|c5/2 e5/2 d5/2 c5/3|b4/2 d5/2 c5/2 b4/3|c5/6 e5/3|f5/2 e5/2 d5/2 f5/3|e5/2 d5/2 c5/2 e5/3|d5 c5 b4/2 a4/2 g#4/3|a4/6 -/3"] }),
  hasat: P({ n: 8, bpm: 112, sal: .14, es: "zipzip", bz: "kontrbas", ez: ["ukulele", "flut", "saz"], vur: "alkis", dem: 0,
    A: ["C F C G C F G C", "g4 a4 c5/2 e5/2 d5 c5|a4/2 c5 a4 f4/2 a4/2|g4 a4 c5/2 e5/2 g5/2|d5/6 -/2|e5 g5 e5 c5 d5/2 c5/2|a4 c5/2 a4 c5/2 f5/2|e5/2 d5/2 b4/2 d5/2|c5/6 -/2"],
    B: ["F C G Am F C G G", "a4/2 c5 f5 e5/2 d5/2|e5/3 c5 g4/4|b4/2 d5 g5 f5/2 d5/2|e5/6 -/2|f5/2 e5 d5 c5/2 a4/2|g4/2 c5 e5 g5/4|f5/2 e5 d5 b4/2 a4/2|g4/6 -/2"] }),
  koru: P({ n: 8, bpm: 78, sal: .04, es: "tarak", bz: "kontrbas", ez: ["piyano", "kalimba", "flut"], vur: "yok", dem: 1,
    A: ["Dm C Dm G Bb F C Dm", "d5/3 a4 f5/2 e5/2|g4/3 c5 e5/4|f5/2 e5 d5 a4/2 c5/2|b4/8|d5/3 f5 d5/2 bb4/2|c5/3 a4 f4/4|g4/2 c5/2 e5/2 d5/2|d5/8"],
    B: ["F C Gm Dm Bb F C Dm", "a4/2 c5/2 f5/4|e5/3 d5 c5/4|d5/3 bb4 g4/4|a4/6 -/2|f5/3 d5 bb4/4|c5/3 a4 f4/4|e4/2 g4/2 c5/2 e5/2|d5/6 -/2"] }),
  kahve: P({ n: 8, bpm: 92, sal: .24, es: "kahve", bz: "kontrbas", ez: ["piyano", "gitar", "flut"], vur: "firca", dem: 0,
    A: ["CM Am7 Dm7 G7 CM Am7 Dm7 C6", "e5/2 g5 e5/3 d5 c5|c5/2 a4/4 -/2|f5/2 a5 f5/3 e5 d5|b4/2 d5/4 -/2|e5/2 g5 b5/3 a5 g5|a5/2 e5/4 c5/2|d5/2 f5 a5/3 g5 f5|e5/6 -/2"],
    B: ["FM Fm6 Em7 Am7 Dm7 G7 C6 C6", "a4/3 c5 e5/4|ab4/3 c5 d5/4|g4/3 b4 d5/4|c5/6 -/2|f5/3 e5 d5/4|d5/3 c5 b4/4|c5/3 g4 e5/4|c5/6 -/2"] }),
  ninni: P({ n: 6, bpm: 50, sal: 0, es: "dalga", bz: "yok", ez: ["kalimba", "piyano", "flut"], vur: "yok", dem: 1,
    A: ["F C Dm Bb F Bb C F", "a4/3 c5/3|g4/3 c5/2 bb4|a4/3 f4/3|d5/6|c5/2 a4 f4/3|d4/2 f4 bb4/3|a4/3 g4/3|f4/6"],
    B: ["Bb C Am Dm Gm Bb C C", "d5/3 f5/3|e5/3 c5/3|c5/2 a4 e5/3|d5/6|bb4/3 d5/3|f5/2 d5 bb4/3|c5/3 g4/3|c5/6"] }),
  yildiz: P({ n: 8, bpm: 66, sal: 0, es: "seyrek", bz: "yok", ez: ["piyano", "kalimba", "piyano"], vur: "yok", dem: 1,
    A: ["Em C G D Em C G D", "b4/4 g5/4|e5/6 d5/2|b4/4 d5/4|a4/8|b4/4 e5/4|g5/3 f#5 e5/4|d5/4 b4/4|a4/4 f#4/4"],
    B: ["C D Bm Em C G Am B", "e5/4 g5/4|f#5/6 a5/2|d5/4 b4/4|e5/8|c5/4 e5/4|d5/3 b4 g4/4|c5/4 a4/4|b4/8"] })
};
const YER = { köy: ["sabah", "kahve", "hasat", "kiyi"], pazar: ["carsi", "hasat", "kahve"], çiftlik: ["hasat", "sabah", "carsi"], göl: ["kiyi", "koru", "sabah"], orman: ["koru", "kiyi", "sabah"], kamp: ["koru", "sabah", "kahve"], cami: ["kiyi", "koru"], sahil: ["kiyi", "kahve", "sabah"], ova: ["hasat", "sabah", "kahve", "carsi"] }, GECE = ["ninni", "yildiz", "kiyi", "koru"];
const sec = a => a[(Math.random() * a.length) | 0];

/** ac: ses aygıtı, hedef: müzik kanalı, S: { gece(), yer(), hafif } */
export { oku, akor };
export const besteKur = (ac, hedef, S) => {
  const T = tiniKur(ac), ana = ac.createGain(), yk = ac.createGain(); ana.gain.value = 1.55; yk.gain.value = 1.3; ana.connect(hedef); yk.connect(hedef); const yan = T.salon(yk, 1.8, S.hafif);
  let par = null, nx = 0, ol = 0, son = "", sonT = 0;
  const v = (a, n, t, d, g, ek) => T.cal(a, n, { t: Math.max(ac.currentTime + .005, t + (Math.random() - .5) * .014), d, v: g * (.9 + Math.random() * .2), hedef: ana, yan, ...ek });
  /** Düzenleme: her bölüm bir öncekinden başka çalınır */
  const yeni = ad => { const q = PARCA[ad]; let k; do k = sec([-3, -2, 0, 0, 2, 3]); while (k === sonT); sonT = k; const e1 = sec(q.ez), e2 = sec(q.ez.filter(x => x !== e1).concat(q.ez.length < 2 ? q.ez : [])) || e1, uz = Math.random() < .5;
    const L = [["G", 0, 0]]; for (const [b, e, y] of uz ? [["A", e1, 1], ["A", e1, 2], ["B", e2, 2], ["A", e1, 3], ["B", e2, 3], ["A", e2, 3]] : [["A", e1, 1], ["B", e2, 2], ["A", e1, 3], ["A", e2, 2]]) L.push([b, e, y]); L.push(["S", e1, 0]);
    const O = []; for (const [b, e, y] of L) { const B = q[b === "B" ? "B" : "A"], n = b === "G" ? 4 : b === "S" ? 2 : 8; for (let i = 0; i < n; i++) O.push({ b, e, y, i, c: B.c[b === "S" ? (i ? 0 : 6) : i], m: b === "G" || b === "S" ? null : B.e[i], n1: B.e[i + 1] }); }
    par = { q, k, O, bpm: q.bpm * (.96 + Math.random() * .08), ad }; ol = 0; son = ad;
    const H = new Map(), ek = (a, n) => H.set(a + n, [a, n]); for (const o of O) { for (const x of o.m || []) if (x[0]) ek(o.e, x[0] + k); for (const z of o.c[1]) for (const u of [48, 60]) { const nn = u + o.c[0] + z + k; ek(es(q), nn); if (q.dem) ek("yayli", nn); } if (q.bz !== "yok") { ek(q.bz, bas(o.c[0] + k)); ek(q.bz, bas(o.c[0] + 7 + k)); } }
    for (const a of { hafif: ["marakas", "kasnak"], dokuz: ["dum", "tek", "marakas"], alkis: ["dum", "alkis", "marakas"], firca: ["firca", "marakas"], yok: [] }[q.vur]) H.set(a, [a, 0]); T.hazirla([...H.values()]); };
  const es = q => ({ tarak: "gitar", dalga: "piyano", dokuz: "saz", zipzip: "ukulele", kahve: "gitar", seyrek: "piyano" })[q.es], bas = n => 33 + ((n - 33) % 12 + 12) % 12;
  const olcu = (o, t, u) => { const { q, k } = par, C = o.c[1], kk = o.c[0] + k, n3 = i => { const z = C[i % C.length] + 12 * (i / C.length | 0); let x = 48 + kk + z; if (kk > 7) x -= 12; return x; }, y = o.y, sal = i => i * u + (i % 2 ? q.sal * u : 0), giris = o.b === "G", kapa = o.b === "S" && o.i;
    if (kapa) { const a = es(q); for (let i = 0; i < 5; i++) v(a, n3(i), t + i * .07, 3, .15 - i * .012, { yv: .5 }); if (q.bz !== "yok") v(q.bz, bas(kk), t, 2.4, .2); if (q.dem) for (let i = 0; i < 3; i++) v("yayli", 12 + n3(i), t, 2.4, .035, { b: 1.4, yv: .6 }); return; }
    // eşlik
    const g = giris ? .15 : y > 1 ? .115 : .13;
    if (q.es === "tarak") [0, 2, 3, 1, 4, 2, 3, 1].forEach((x, i) => { if (y < 2 && !giris && i === 5) return; v("gitar", n3(x), t + sal(i), u * 2.4, g * (i % 4 ? .8 : 1.1), { p: -.28, yv: .16 }); });
    else if (q.es === "dalga") [0, 2, 3, 4, 3, 2].forEach((x, i) => v("piyano", n3(x), t + sal(i), u * 2.8, g * .72 * (i ? .75 : 1.15), { p: -.15, b: .5, yv: .35 }));
    else if (q.es === "seyrek") { v("piyano", n3(0) - (kk > 7 ? 0 : 12), t, u * 7, .13, { b: .8, yv: .4 }); [2, 3, 4].forEach((x, i) => v("piyano", n3(x), t + (2 + i * 2) * u, u * 4, .06, { b: .7, yv: .45 })); }
    else if (q.es === "zipzip") for (const s of [1, 3, 5, 7]) { const ust = s % 4 === 1; [2, 3, 4].forEach((x, i) => v("ukulele", n3(x), t + sal(s) + (ust ? i : 2 - i) * .011, u * .8, g * .68, { p: -.25, b: .08, yv: .1 })); }
    else if (q.es === "kahve") for (const [s, d] of [[0, 1.6], [3, .8], [6, 1]]) C.forEach((z, i) => v("gitar", n3(i), t + sal(s) + i * .014, u * d, g * .62, { p: -.22, b: .1, yv: .15 }));
    else if (q.es === "dokuz") for (const [s, x] of [[0, 0], [1, 2], [2, 3], [3, 2], [4, 1], [5, 3], [6, 0], [7, 2], [8, 3]]) v("saz", n3(x), t + s * u, u * .9, g * .5 * ([0, 2, 4, 6].includes(s) ? 1.25 : .8), { p: -.3, b: .1, yv: .12 });
    // bas
    if (q.bz !== "yok" && !(giris && o.i < 2)) { const b = bas(kk), b5 = bas(kk + 7), z = (s, n, d, w = 1) => v(q.bz, n, t + sal(s), u * d, .19 * w, { yv: .05 }); if (q.n === 6) { z(0, b, 3.6); if (y > 1) z(4, b5, 1.6, .7); } else if (q.n === 9) { z(0, b, 1.6); z(4, b5, 1.4, .8); z(6, b, 2, .9); } else if (q.es === "zipzip") { z(0, b, 1.5); z(4, b5, 1.5, .9); if (o.i % 4 === 3) z(6, b5 + (b5 < 40 ? 2 : -1), 1, .7); } else if (q.es === "kahve") { z(0, b, 2.6); z(3, b, .8, .6); z(4, b5, 2, .85); z(7, b5 + 1, .8, .5); } else { z(0, b, 2.8); if (y > 1 || giris) z(4, b5, 2.4, .75); if (o.i % 4 === 3) z(6, b5, 1.4, .6); } }
    // yaylı dem: ikinci kıtadan sonra arkadan yükselir
    if (q.dem && y > 1) for (let i = 0; i < 3; i++) v("yayli", 12 + n3(i), t, u * q.n * .96, (y > 2 ? .036 : .026), { p: (i - 1) * .4, b: .7, yv: .6 });
    // vurmalılar
    const d = (a, s, w, p = .2) => v(a, 0, t + sal(s), 2, w, { p, yv: .1, c: .97 + Math.random() * .06 }), dol = o.i % 8 === 7;
    if (y > 0 || giris && o.i > 1) { if (q.vur === "hafif" && y !== 1) { for (let s = 0; s < 8; s++) d("marakas", s, s % 2 ? .028 : .045, .35); d("kasnak", 4, .05, .1); if (dol) d("kasnak", 7, .035, .1); } else if (q.vur === "dokuz") { d("dum", 0, .24, 0); d("tek", 2, .1); d("tek", 3, .05); d("dum", 4, .17, 0); d("tek", 6, .12); d("tek", 7, .055); d("tek", 8, .085); if (dol) { d("tek", 5, .07); d("tek", 7.5, .06); } } else if (q.vur === "alkis") { d("dum", 0, .2, 0); d("dum", 4, .16, 0); if (y > 1) { d("alkis", 2, .1, .3); d("alkis", 6, .11, .3); } for (const s of [1, 3, 5, 7]) d("marakas", s, .04, .35); if (dol) d("alkis", 7, .08, .3); } else if (q.vur === "firca") { d("firca", 2, .09); d("firca", 6, .1); for (const s of [0, 2, 3, 4, 6, 7]) d("marakas", s, .026, .35); } }
    // ezgi: cümleye göre kabarır, uzun notalar önünde ara sıra süs sesi
    if (!o.m) return; let s = 0; const kab = [.86, .95, 1.04, .94, .95, 1.06, 1.1, .92][o.i], E = o.e, uf = E === "flut" || E === "yayli", eg = { flut: .13, piyano: .23, gitar: .27, saz: .2, ukulele: .26, kalimba: .25, yayli: .1 }[E];
    for (const [n, L] of o.m) { if (n) { const m = n + k, tt = t + sal(s) + (s && !uf ? .006 : 0), w = eg * kab * (s % (q.n === 6 ? 3 : 4) === 0 ? 1.08 : .92); if (L >= 3 && Math.random() < .16 && q.es !== "seyrek") v(E, m + (Math.random() < .5 ? 2 : -1), tt - .07, .06, w * .5, { p: .14, b: .05 }); v(E, m, tt, L * u * (uf ? .94 : 1.1), w, { p: .14, b: uf ? .14 : .4, yv: uf ? .4 : .28 }); if (y > 2 && L > 1) { const al = [3, 4, 5].map(z => m - z).find(z => C.some(x => ((z - kk - x) % 12 + 12) % 12 === 0)); if (al) v(E === "flut" ? "piyano" : E, al, tt + .01, L * u, w * .42, { p: -.1, b: .3 }); } } s += L; }
  };
  return { parcalar: Object.keys(PARCA), get simdi() { return par && par.ad; }, T,
    zorla: ad => { yeni(ad); nx = ac.currentTime + .4; },
    sustur: () => { par = null; nx = ac.currentTime + .4; },
    /** Her 120 ms çağrılır; önündeki yarım saniyeyi yazar */
    tik: now => { if (!par && nx > now + .8) return; if (nx < now) nx = now + .06; if (!par) { const L = S.gece() ? GECE : YER[S.yer()] || YER.köy; let a; for (let i = 0; i < 8; i++) { a = sec(L); if (a !== son) break; } yeni(a); nx = Math.max(nx, now + .7); return; } if (ol === 0 && T.bekleyen) { nx = Math.max(nx, now + .35); return; }
      while (par && nx < now + .55) { const o = par.O[ol], son2 = ol >= par.O.length - 2, u = 60 / par.bpm / (par.q.n === 6 ? 3 : 2) * (son2 ? 1.06 : 1); olcu(o, nx, u); nx += u * par.q.n; if (++ol >= par.O.length) { par = null; nx += 5 + Math.random() * 9; return; } } } };
};
