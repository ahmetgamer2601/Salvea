// Salvea arenası: savaş müziği. Dört ana tema on beş bölge ve boss için kendi perdesinde, kendi hızında çalınır.
// Müzik savaşı dinler: kapıda tedirgin, kalabalıkta davullu, bossta korolu; canın azalınca kalp atışı girer.
import { BOSS as BO1 } from "./mahalle-arena-boss1.js?v=1";
import { BOSS as BO2 } from "./mahalle-arena-boss2.js?v=1";
import { tiniKur } from "./mahalle-tini.js?v=1";
import { oku, akor } from "./mahalle-beste.js?v=1";

const _ = null, Q = (os, ak, ez) => ({ os, ak: akor(ak), ez: oku(ez) });
const ANA = {
  akin: Q([0, 0, 7, 0, 3, 0, 7, 0, 0, 0, 8, 0, 3, 0, 2, 0], "Dm Dm Bb C Gm Dm Bb A", "d4/3 e4 f4/4|a4/3 g4 f4/2 e4/2|d4/2 f4/2 bb4/4|a4/2 g4/2 e4/4|g4/3 a4 bb4/4|a4/3 f4 d4/4|bb4/2 a4/2 g4/2 f4/2|e4/4 c#4/4"),
  pusu: Q([0, _, _, 0, _, _, 1, _, 0, _, _, 0, _, 3, 1, _], "Dm Eb Dm Cm Dm Eb Gm A", "d4/6 eb4/2|g4/4 eb4/4|d4/8|c4/4 eb4/4|d4/6 f4/2|g4/4 bb4/4|a4/4 g4/4|a4/8"),
  boss: Q([0, 0, 0, 1, 0, 0, 4, 0, 0, 0, 5, 0, 4, 0, 1, 0], "D Eb D Cm D Eb Gm A", "d4/2 eb4/2 f#4/4|g4/3 f#4 eb4/4|d4/2 a4/2 g4/2 f#4/2|eb4/4 c4/4|f#4/2 g4/2 a4/4|bb4/3 a4 g4/4|d5/3 c5 bb4/2 a4/2|a4/8"),
  dev: Q([0, _, 0, 0, _, _, 0, _, 3, _, 3, 3, _, _, 2, _], "Dm Dm F C Gm Bb Dm A", "d4/4 f4/4|a4/6 g4/2|c5/4 a4/4|g4/8|bb4/4 g4/4|f4/4 d4/4|a4/3 g4 f4/4|e4/8")
};
// bölge ya da boss → [tema, perde, tempo]
const TEMA = { orman: ["akin", 0, 138], batak: ["pusu", -1, 92], mezar: ["pusu", 2, 104], volkan: ["akin", -2, 152], dev: ["boss", 0, 148], cadi: ["pusu", -3, 112], kral: ["dev", 0, 100], golem: ["dev", -4, 82], buzul: ["akin", 3, 128], piramit: ["boss", 1, 118], firtina: ["akin", -4, 158], yeti: ["dev", -2, 94], firavun: ["boss", 2, 132], ejder: ["boss", -3, 164], golge: ["boss", -1, 162] };
// on altılık adımlarda davul: seviye arttıkça sıklaşır
const DV = [[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, .5, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, .5, 0, .8, 0, 0, 0, 0, 0, .5, 0], [1, 0, 0, .6, 0, 0, .7, 0, .9, 0, .5, .5, 0, 0, .7, .5], [1, 0, .5, .6, 0, .5, .7, 0, 1, 0, .6, .6, 0, .5, .8, .7]];

for (const B of [BO1, BO2]) for (const t in B) TEMA[t] = B[t].muz;
export const savasKur = (ac, hedef, { hafif = false } = {}) => {
  const T = tiniKur(ac), ana = ac.createGain(), yk = ac.createGain(); yk.gain.value = .85; yk.connect(ana); ana.gain.value = 1.3; ana.connect(hedef); const yan = T.salon(yk, 1.5, hafif); let tm = TEMA.orman, ad = "", nx = 0, b = 0, sv = 0;
  const v = (a, n, t, d, g, ek) => T.cal(a, n, { t: Math.max(ac.currentTime + .004, t + (Math.random() - .5) * .007), d, v: g * (.92 + Math.random() * .16), hedef: ana, yan, yv: .25, ...ek }), al = (n, k) => { let x = n + k; while (x > 47) x -= 12; while (x < 36) x += 12; return x; };
  const hazir = () => { const q = ANA[tm[0]], H = new Map(), e = (a, n) => H.set(a + n, [a, n]); for (const a of ["taiko", "tom", "kasnak", "trampet"]) e(a, 0); for (const c of q.ak) { const r = al(c[0], tm[1]); for (const o of new Set(q.os)) if (o != null) { e("spic", r + o + 12); e("spic", r + o); } e("kontrbas", r - 12); e("yayli", r); e("yayli", r + 7); } for (const m of q.ez) for (const [n] of m) if (n) e("pirinc", n + tm[1]); for (const c of q.ak) for (const z of c[1]) e("koro", al(c[0], tm[1]) + z + 12); e("ors", 0); e("zil", 0); e("yuksel", 0); T.hazirla([...H.values()]); };
  const olcu = (t, can) => { const q = ANA[tm[0]], i = b % 8, u = 60 / tm[2] / 4, bar = u * 16, C = q.ak[i], r = al(C[0], tm[1]), i4 = b % 4;
    // alttan yürüyen dem
    v("yayli", r, t, bar * .98, .05, { b: .3, yv: .3 }); v("yayli", r + 7, t, bar * .98, .045, { b: .3, p: .3 }); v("kontrbas", r - 12, t, bar * .4, .15, { yv: .06 });
    // kısa yaylılar: durmayan koşu
    q.os.forEach((o, s) => { if (o == null || !sv && s % 4 && s % 8 !== 6) return; const w = (s % 4 === 0 ? 1.25 : s % 2 ? .72 : .92) * [.1, .13, .15, .16][sv]; v("spic", r + 12 + o, t + s * u, u * 1.2, w, { p: -.35, b: .06, yv: .13 }); if (sv > 1 && s % 4 === 0) v("spic", r + o, t + s * u, u * 1.4, w * .9, { p: .3, b: .06, yv: .13 }); });
    // davullar
    DV[sv].forEach((g, s) => { if (g) v("taiko", 0, t + s * u, 2, .25 * g * [.6, .8, 1, 1.05][sv], { yv: .13, c: .95 + Math.random() * .07 }); }); if (sv) for (let s = 0; s < 16; s++) if (s % 2 === 0 || sv > 2) v("kasnak", 0, t + s * u, 1, s % 4 === 2 ? .085 : .04, { p: .35, yv: .13 }); if (sv > 1) { v("trampet", 0, t + 4 * u, 1, .15); v("trampet", 0, t + 12 * u, 1, .17); if (sv > 2) for (const s of [10, 15]) v("trampet", 0, t + s * u, 1, .06); }
    if (i4 === 3 && sv) [10, 11, 12, 13, 14, 15].forEach((s, j) => v("tom", 0, t + s * u, 1, .13 + j * .035, { p: -.4 + j * .16, c: 1.25 - j * .08 }));
    if (i4 === 0 && sv > 1) v("zil", 0, t, 3, .12); if (sv > 2 && (i === 0 || i === 4)) v("ors", 0, t, 2, .13, { yv: .5 }); if (i === 7 && sv) v("yuksel", 0, t + Math.max(0, bar - 2), 2, .1);
    // korno ezgisi: kalabalıkta her cümle, sakinken cümle atlayarak
    if (sv > 1 || sv && b % 16 > 7) { let s = 0; for (const [n, L] of q.ez[i]) { if (n) { v("pirinc", n + tm[1], t + s * 2 * u, L * 2 * u * .9, sv > 2 ? .15 : .12, { p: .12, b: .12, yv: .38 }); if (sv > 2) v("pirinc", n + tm[1] - 12, t + s * 2 * u, L * 2 * u * .9, .1, { p: -.15, b: .12 }); } s += L; } }
    if (sv > 2) C[1].forEach((z, j) => v("koro", r + 12 + z, t, bar * .96, .06, { p: (j - 1) * .4, b: .4, yv: .5 }));
    if (!sv && i4 === 2) v("yayli", r + 25, t + bar / 2, bar * .45, .022, { b: .8, yv: .63 });
    if (can) for (const s of [0, 3, 8, 11]) v("tom", 0, t + s * u, 1, s % 8 ? .16 : .26, { c: .55, yv: .06 }); b++; return bar; };
  return { T, tema: a => { if (a === ad || !TEMA[a]) return; ad = a; tm = TEMA[a]; b = 0; hazir(); },
    /** Her 120 ms: sev 0 tedirgin, 1 çatışma, 2 kalabalık, 3 boss; can: canı azaldı mı */
    tik: (now, sev, can) => { if (T.bekleyen > 14 && !b) { nx = now + .3; return; } if (nx < now) nx = now + .05; while (nx < now + .55) { sv = sev; nx += olcu(nx, can); } } };
};
