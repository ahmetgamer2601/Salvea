// Salvea: ses efektleri. Her olayın sesi birkaç tabakadan kurulur ve her seferinde az farklı çıkar, tekrar kulak yormaz.
// Kullanım: const ef = efektKur(ac, efektKanali); ef("kilic"); ef("celik", { v: .8, p: -.3 });
import { tiniKur } from "./mahalle-tini.js?v=1";

// tabaka: [ses, güç, gecikme, nota]; "ses*3": üç çeşidinden biri
const O = {
  // arena
  kilic: [["savur1", .3, 0]], kilic2: [["savur2", .28, 0]], kilicAgir: [["savur3", .42, 0]], darbe: [["darbe*3", .5, 0], ["celik*3", .055, .003]], celik: [["celik*3", .2, 0], ["darbe*3", .24, .004]], kemik: [["kemik", .42, 0], ["darbe2", .22, 0]], tas: [["tas", .5, 0], ["celik3", .07, 0]],
  kritik: [["darbe3", .6, 0], ["celik3", .24, .008], ["taiko", .3, 0]], kalkan: [["sap", .5, 0], ["celik1", .1, 0]], yara: [["yara", .6, 0]], yer: [["yer", .72, 0]], patla: [["patla", .66, 0]], ok: [["ok", .42, 0]], olum: [["olum", .5, 0]], bossOlum: [["kukre", .5, 0], ["yer", .7, .5], ["zil", .2, .5]],
  kukre: [["kukre", .55, 0]], hirla: [["hirla", .3, 0]], buyu: [["buyu", .32, 0]], ates: [["ates", .45, 0]], buz: [["buzl", .32, 0]], simsek: [["simsek", .5, 0]], kirilma: [["kir", .42, 0]], kac: [["savur3", .2, 0], ["cim", .16, .1]], ofke: [["kukre", .4, 0], ["taiko", .5, 0], ["zil", .16, .05]], davul: [["taiko", .6, 0]],
  zafer: [["pirinc", .13, 0, 62, .16], ["pirinc", .13, .17, 66, .16], ["pirinc", .15, .34, 69, .7], ["pirinc", .1, .34, 62, .7], ["taiko", .5, .34], ["zil", .16, .34]], yenilgi: [["pirinc", .12, 0, 57, .4], ["pirinc", .12, .45, 53, .4], ["pirinc", .13, .9, 50, 1.2], ["taiko", .4, .9]], gong: [["ors", .3, 0], ["taiko", .5, 0], ["taiko", .4, .22]],
  odul: [["kalimba", .28, 0, 72], ["kalimba", .28, .09, 76], ["kalimba", .28, .18, 79], ["kalimba", .3, .27, 84], ["para1", .14, .3]],
  // köy ve çiftlik
  para: [["para*2", .16, 0]], al: [["tahta", .22, 0], ["para1", .15, .05]], tik: [["tik", .22, 0]], olmaz: [["olmaz", .3, 0]], ek: [["toprak", .4, 0]], bic: [["bic", .34, 0]], topla: [["pit", .24, 0], ["cim", .2, 0]], pit: [["pit", .16, 0]], koy: [["tahta", .4, 0], ["toprak", .2, .01]], adim: [["cim", .1, 0]], kart: [["kagit", .22, 0]], motor: [["motor", .36, 0]],
  tamam: [["kalimba", .3, 0, 72], ["kalimba", .28, .1, 76], ["kalimba", .3, .2, 79]],
hay0: [["tavuk", .3, 0]], hay1: [["kaz", .28, 0]], hay2: [["ari", .3, 0]], hay3: [["koyun", .3, 0]], hay4: [["keci", .28, 0]], hay5: [["inek", .4, 0]], hay6: [["alpaka", .28, 0]], hay7: [["devekusu", .4, 0]]
};
export const ADLAR = Object.keys(O);
const ces = s => { const m = /^(\w+)\*(\d)$/.exec(s); return m ? Array.from({ length: +m[2] }, (_, i) => m[1] + (i + 1)) : [s]; };

export const efektKur = (ac, hedef, { hafif = false } = {}) => {
  const T = tiniKur(ac), ana = ac.createGain(); ana.gain.value = 1.3; let cikis = ana;
  if (ac.createDynamicsCompressor) { cikis = ac.createDynamicsCompressor(); cikis.threshold.value = -10; cikis.ratio.value = 5; cikis.attack.value = .003; cikis.release.value = .12; ana.connect(cikis); } cikis.connect(hedef);
  const yan = T.salon(ana, .8, hafif), son = new Map(), sayi = new Map();
  /** Bir olayın sesi. o: { v: güç, p: yön, h: perde, at: gecikme } */
  const ef = (ad, o = {}) => { const L = O[ad]; if (!L || ac.state === "suspended" && !o.at) return; const t0 = ac.currentTime + (o.at || .003); if (!o.at) { const q = son.get(ad) || 0; if (t0 - q < .035) return; son.set(ad, t0); }
    for (const [s, v, g, n = 0, d] of L) { const c = ces(s), k = sayi.get(s) || 0, a = c[(k + (c.length > 2 && Math.random() < .4 ? 2 : 1)) % c.length]; sayi.set(s, k + 1); T.cal(a, n, { t: t0 + g, d: d || 4, b: .12, v: v * (o.v ?? 1) * (.88 + Math.random() * .22), p: o.p || 0, hedef: ana, yan, yv: .13, c: n ? 1 : (o.h || 1) * (.94 + Math.random() * .12) }); } };
  ef.hazirla = L => { const Q = []; for (const ad of L) for (const [s, , , n = 0] of O[ad] || []) for (const a of ces(s)) Q.push([a, n]); T.hazirla(Q); };
  /** Melodik uyarı sesi: köyün küçük bildirimleri marimba gibi tınlar */
  ef.nota = (n, v, t, s) => T.var(s > .5 ? "kalimba" : "marimba", n) && T.cal(s > .5 ? "kalimba" : "marimba", n, { t: Math.max(ac.currentTime, t), d: Math.max(.12, s), b: .1, v, hedef: ana, yan, yv: .25 });
  Object.defineProperty(ef, "bekleyen", { get: () => T.bekleyen }); return ef;
};
