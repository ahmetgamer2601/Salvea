// Arenanın verileri: canavarlar, dört bölge ve savaş müzikleri.
export const SVM = {
  balcik: { ad: "Balçık", hp: 32, dm: 7, sp: 26, r: 7, co: [3, 6], w: 18, h: 16 },
  yarasa: { ad: "Yarasa", hp: 22, dm: 6, sp: 58, r: 6, co: [4, 8], w: 22, h: 16, fly: 1 },
  kurt: { ad: "Kurt", hp: 62, dm: 12, sp: 46, r: 8, co: [8, 14], w: 28, h: 20 },
  iskelet: { ad: "İskelet", hp: 78, dm: 14, sp: 30, r: 7, co: [12, 20], w: 18, h: 28 },
  buyucu: { ad: "Gölge Büyücü", hp: 70, dm: 13, sp: 32, r: 7, co: [18, 28], w: 20, h: 30 },
  dev: { ad: "Kök Dev", hp: 520, dm: 24, sp: 20, r: 15, co: [160, 230], w: 48, h: 56, boss: 1 }
};
export const SVC = { balcik: "#4fae4a", yarasa: "#7a5aa8", kurt: "#b9c0cc", iskelet: "#e8e4d6", buyucu: "#8a5cff", dev: "#7a5232" };
Object.assign(SVM, {
  sulu: { ad: "Bataklık Sülüğü", hp: 46, dm: 9, sp: 30, r: 7, co: [6, 11], w: 18, h: 16, ai: "balcik" },
  zombi: { ad: "Zombi", hp: 130, dm: 16, sp: 22, r: 8, co: [20, 32], w: 18, h: 28, ai: "iskelet" },
  hayalet: { ad: "Hayalet", hp: 55, dm: 11, sp: 52, r: 6, co: [16, 26], w: 18, h: 20, fly: 1, ai: "yarasa" },
  kor: { ad: "Kor Ruhu", hp: 64, dm: 15, sp: 30, r: 6, co: [24, 36], w: 16, h: 22, fly: 1, ai: "buyucu", pc: "#ff8a1f" },
  kurtK: { ad: "Kor Kurdu", hp: 96, dm: 16, sp: 52, r: 8, co: [26, 40], w: 28, h: 20, ai: "kurt" },
  magma: { ad: "Magma Balçığı", hp: 84, dm: 14, sp: 26, r: 7, co: [22, 34], w: 18, h: 16, ai: "balcik" },
  cadi: { ad: "Bataklık Cadısı", hp: 640, dm: 15, sp: 30, r: 11, co: [220, 300], w: 34, h: 46, boss: 1, ai: "cadi", mu: "cadi" },
  kral: { ad: "Kemik Kral", hp: 820, dm: 18, sp: 34, r: 13, co: [260, 360], w: 40, h: 54, boss: 1, ai: "kral", mu: "kral" },
  golem: { ad: "Magma Golem", hp: 1100, dm: 22, sp: 16, r: 15, co: [320, 440], w: 48, h: 56, boss: 1, ai: "golem", mu: "golem" },
  golge: { ad: "Gölge Kral", hp: 1500, dm: 24, sp: 36, r: 13, co: [600, 800], w: 40, h: 56, boss: 1, rare: 1, ai: "golge", mu: "golge" }
});
SVM.dev.mu = "dev";
Object.assign(SVC, { sulu: "#2aa7b2", zombi: "#7fa35a", hayalet: "#cfe8ff", kor: "#ff8a1f", kurtK: "#e0522b", magma: "#ff6a1a", cadi: "#4fdc7a", kral: "#e8e4d6", golem: "#ff6a1a", golge: "#8a5cff" });
Object.assign(SVM, {
  orumcek: { ad: "Dev Örümcek", hp: 70, dm: 12, sp: 40, r: 8, co: [10, 18], w: 28, h: 18, ai: "buyucu", pc: "#dfeccb" },
  mantar: { ad: "Zehir Mantarı", hp: 64, dm: 10, sp: 22, r: 8, co: [8, 14], w: 20, h: 20, ai: "balcik" },
  kurbaga: { ad: "Zehirli Kurbağa", hp: 60, dm: 11, sp: 34, r: 8, co: [10, 16], w: 22, h: 16, ai: "balcik" },
  fener: { ad: "Sazlık Feneri", hp: 44, dm: 12, sp: 46, r: 6, co: [14, 22], w: 14, h: 22, fly: 1, ai: "buyucu", pc: "#7dffe0" },
  kafa: { ad: "Uçan Kafatası", hp: 52, dm: 13, sp: 64, r: 6, co: [16, 26], w: 18, h: 16, fly: 1, ai: "yarasa" },
  sovalye: { ad: "Zırhlı Şövalye", hp: 220, dm: 22, sp: 24, r: 9, co: [36, 52], w: 22, h: 32, ai: "iskelet" },
  akrep: { ad: "Kor Akrebi", hp: 112, dm: 17, sp: 54, r: 8, co: [28, 42], w: 30, h: 18, ai: "kurt" },
  nobetci: { ad: "Obsidyen Nöbetçi", hp: 260, dm: 25, sp: 20, r: 9, co: [40, 58], w: 24, h: 34, ai: "iskelet" }
});
Object.assign(SVC, { orumcek: "#46442f", mantar: "#b04ac0", kurbaga: "#2f9a64", fener: "#7dffe0", kafa: "#5ad2ff", sovalye: "#8a93a3", akrep: "#e8651f", nobetci: "#ff6a1a" });
/** Çizim boylarını ve son zorluk çarpanlarını bir kez işler. boy: ad -> [en, boy] */
let hazir = false; export const veriKur = boy => { if (hazir) return; hazir = true; for (const t in SVM) { const q = SVM[t], b = boy(t); q.hp = Math.round(q.hp * (q.boss ? 1.5 : 1.65)); q.dm = Math.round(q.dm * (q.boss ? 1.4 : 1.5)); q.sp = Math.round(q.sp * 1.12); q.r = Math.round(q.r * 1.2); q.w = b[0]; q.h = b[1]; }
  SVM.cin = { ad: "Hazine Cini", hp: 190, dm: 0, sp: 92, r: 10, w: 36, h: 38, ai: "cin" }; SVC.cin = "#86cc4a"; };
export const SVA = [
  { id: "orman", ad: "Gölge Orman", alt: "Yosunlu taşlar, aç kurtlar", ac: "Kök Dev · başlangıç bölgesi", need: 0, cr: ["#7ad6ff", "#c9a6ff"], ff: "210,255,120", mu: "orman", boss: "dev", zs: 1, dz: 1, hk: "",
    sp: (sk, r) => { if (sk < 4) return r < .65 ? "balcik" : "yarasa"; if (sk < 10) return r < .35 ? "balcik" : r < .6 ? "yarasa" : "kurt"; if (sk >= 14 && r > .82) return "buyucu"; return r < .25 ? "balcik" : r < .45 ? "yarasa" : r < .72 ? "kurt" : "iskelet"; } },
  { id: "batak", ad: "Çürük Bataklık", alt: "Çamur seni yavaşlatır, sis her şeyi gizler", ac: "Bataklık Cadısı · çamur yavaşlatır", need: 1, cr: ["#9fffd0", "#7dffa0"], ff: "120,255,170", mu: "batak", boss: "cadi", zs: 1.25, dz: 1.15, hk: "s",
    sp: (sk, r) => sk < 3 ? (r < .7 ? "sulu" : "yarasa") : sk < 9 ? (r < .4 ? "sulu" : r < .65 ? "yarasa" : "zombi") : (sk >= 12 && r > .8 ? "hayalet" : r < .3 ? "sulu" : r < .55 ? "zombi" : r < .8 ? "yarasa" : "kurt") },
  { id: "mezar", ad: "Unutulmuş Mezarlık", alt: "Ölüler uyumuyor", ac: "Kemik Kral · ölü ordusu", need: 3, cr: ["#9fd0ff", "#c9d6ff"], ff: "170,200,255", mu: "mezar", boss: "kral", zs: 1.5, dz: 1.3, hk: "",
    sp: (sk, r) => sk < 3 ? (r < .6 ? "iskelet" : "yarasa") : sk < 9 ? (r < .4 ? "iskelet" : r < .7 ? "zombi" : "hayalet") : (sk >= 10 && r > .82 ? "buyucu" : r < .3 ? "iskelet" : r < .55 ? "zombi" : r < .8 ? "hayalet" : "kurt") },
  { id: "volkan", ad: "Kor Dağı", alt: "Lav akar, yere basmak ölümdür", ac: "Magma Golem · lav havuzları yakar", need: 5, cr: ["#ffb84a", "#ff6a1a"], ff: "255,150,60", mu: "volkan", boss: "golem", zs: 1.8, dz: 1.45, hk: "l",
    sp: (sk, r) => sk < 3 ? (r < .65 ? "magma" : "kor") : sk < 9 ? (r < .35 ? "magma" : r < .65 ? "kurtK" : "kor") : (r < .25 ? "magma" : r < .5 ? "kurtK" : r < .75 ? "kor" : "iskelet") }
];
{ const ek = (i, fn) => { const o = SVA[i].sp; SVA[i].sp = (sk, r) => fn(sk, Math.random()) || o(sk, r); };
  ek(0, (sk, x) => sk >= 3 && x < .2 ? (x < .1 ? "mantar" : "orumcek") : 0);
  ek(1, (sk, x) => sk >= 3 && x < .24 ? (x < .12 ? "kurbaga" : "fener") : 0);
  ek(2, (sk, x) => sk >= 3 && x < .16 ? "kafa" : sk >= 8 && x < .26 ? "sovalye" : 0);
  ek(3, (sk, x) => sk >= 3 && x < .14 ? "akrep" : sk >= 8 && x < .24 ? "nobetci" : 0); }
// -- müzik temaları (8 adımlık ölçüler): bpm, bas notaları, melodi, davul adımları, tını
export const TH = {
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
