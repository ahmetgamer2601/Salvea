// Arenanın verileri: canavarlar, yedi bölge ve savaş müzikleri.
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
// üst bölgeler
Object.assign(SVM, {
  ayazkurt: { ad: "Ayaz Kurdu", hp: 118, dm: 18, sp: 56, r: 8, co: [30, 44], w: 28, h: 20, ai: "kurt" },
  kardan: { ad: "Kötü Kardan Adam", hp: 120, dm: 17, sp: 26, r: 8, co: [30, 44], w: 22, h: 26, ai: "buyucu", pc: "#e8f8ff" },
  karruh: { ad: "Buz Kristali", hp: 78, dm: 15, sp: 66, r: 7, co: [24, 36], w: 20, h: 22, fly: 1, ai: "yarasa" },
  buzsav: { ad: "Donmuş Savaşçı", hp: 280, dm: 27, sp: 24, r: 9, co: [44, 62], w: 24, h: 32, ai: "iskelet" },
  yeti: { ad: "Ayaz Yeti", hp: 1400, dm: 26, sp: 24, r: 16, co: [380, 520], w: 56, h: 56, boss: 1, ai: "yeti", mu: "yeti" },
  skarab: { ad: "Kutsal Böcek", hp: 122, dm: 19, sp: 58, r: 9, co: [32, 48], w: 30, h: 20, ai: "kurt" },
  mumya: { ad: "Mumya", hp: 210, dm: 24, sp: 27, r: 8, co: [36, 52], w: 20, h: 30, ai: "iskelet" },
  kobra: { ad: "Altın Kobra", hp: 130, dm: 19, sp: 30, r: 8, co: [34, 50], w: 24, h: 28, ai: "buyucu", pc: "#8aff5a" },
  kumruh: { ad: "Kum Girdabı", hp: 96, dm: 17, sp: 70, r: 7, co: [28, 42], w: 22, h: 26, fly: 1, ai: "yarasa" },
  firavun: { ad: "Lanetli Firavun", hp: 1650, dm: 27, sp: 30, r: 13, co: [450, 600], w: 46, h: 60, boss: 1, ai: "firavun", mu: "firavun" },
  harpi: { ad: "Harpi", hp: 110, dm: 19, sp: 74, r: 8, co: [32, 48], w: 30, h: 26, fly: 1, ai: "yarasa" },
  gargoyl: { ad: "Gargoyl", hp: 190, dm: 24, sp: 56, r: 9, co: [42, 60], w: 30, h: 26, ai: "kurt" },
  simruh: { ad: "Fırtına Bulutu", hp: 128, dm: 20, sp: 40, r: 8, co: [38, 54], w: 24, h: 26, fly: 1, ai: "buyucu", pc: "#ffe05a" },
  firmuhafiz: { ad: "Fırtına Muhafızı", hp: 340, dm: 31, sp: 24, r: 10, co: [56, 80], w: 28, h: 36, ai: "iskelet" },
  ejder: { ad: "Fırtına Ejderi", hp: 2100, dm: 29, sp: 38, r: 18, co: [700, 950], w: 80, h: 64, fly: 1, boss: 1, ai: "ejder", mu: "ejder" }
});
Object.assign(SVC, { ayazkurt: "#a8d8f8", kardan: "#f0f8ff", karruh: "#8fe0ff", buzsav: "#7ab8e0", yeti: "#d4e4f2", skarab: "#4ac8c8", mumya: "#d8c69c", kobra: "#c89a2c", kumruh: "#e0b860", firavun: "#e8b030", harpi: "#8a98d8", gargoyl: "#7a809a", simruh: "#5a6ab8", firmuhafiz: "#4a58a0", ejder: "#4a5cc0" });
/** Çizim boylarını ve son zorluk çarpanlarını bir kez işler. boy: ad -> [en, boy] */
let hazir = false; export const veriKur = boy => { if (hazir) return; hazir = true; for (const t in SVM) { const q = SVM[t], b = boy(t); q.hp = Math.round(q.hp * (q.boss ? 1.95 : 1.95)); q.dm = Math.round(q.dm * (q.boss ? 1.65 : 1.72)); q.sp = Math.round(q.sp * 1.2); q.r = Math.round(q.r * 1.2); q.w = b[0]; q.h = b[1]; }
  SVM.cin = { ad: "Hazine Cini", hp: 190, dm: 0, sp: 92, r: 10, w: 36, h: 38, ai: "cin" }; SVC.cin = "#86cc4a"; };
export const SVA = [
  { id: "orman", ad: "Gölge Orman", alt: "Yosunlu taşlar, aç kurtlar", ac: "Kök Dev · başlangıç bölgesi", need: 0, cr: ["#7ad6ff", "#c9a6ff"], ff: "210,255,120", mu: "orman", boss: "dev", zs: 1, dz: 1, hk: "",
    sp: (sk, r) => { if (sk < 4) return r < .65 ? "balcik" : "yarasa"; if (sk < 10) return r < .35 ? "balcik" : r < .6 ? "yarasa" : "kurt"; if (sk >= 14 && r > .82) return "buyucu"; return r < .25 ? "balcik" : r < .45 ? "yarasa" : r < .72 ? "kurt" : "iskelet"; } },
  { id: "batak", ad: "Çürük Bataklık", alt: "Çamur seni yavaşlatır, sis her şeyi gizler", ac: "Bataklık Cadısı · çamur yavaşlatır", need: 1, cr: ["#9fffd0", "#7dffa0"], ff: "120,255,170", mu: "batak", boss: "cadi", zs: 1.25, dz: 1.15, hk: "s",
    sp: (sk, r) => sk < 3 ? (r < .7 ? "sulu" : "yarasa") : sk < 9 ? (r < .4 ? "sulu" : r < .65 ? "yarasa" : "zombi") : (sk >= 12 && r > .8 ? "hayalet" : r < .3 ? "sulu" : r < .55 ? "zombi" : r < .8 ? "yarasa" : "kurt") },
  { id: "mezar", ad: "Unutulmuş Mezarlık", alt: "Ölüler uyumuyor", ac: "Kemik Kral · ölü ordusu", need: 3, cr: ["#9fd0ff", "#c9d6ff"], ff: "170,200,255", mu: "mezar", boss: "kral", zs: 1.5, dz: 1.3, hk: "",
    sp: (sk, r) => sk < 3 ? (r < .6 ? "iskelet" : "yarasa") : sk < 9 ? (r < .4 ? "iskelet" : r < .7 ? "zombi" : "hayalet") : (sk >= 10 && r > .82 ? "buyucu" : r < .3 ? "iskelet" : r < .55 ? "zombi" : r < .8 ? "hayalet" : "kurt") },
  { id: "volkan", ad: "Kor Dağı", alt: "Lav akar, yere basmak ölümdür", ac: "Magma Golem · lav havuzları yakar", need: 5, cr: ["#ffb84a", "#ff6a1a"], ff: "255,150,60", mu: "volkan", boss: "golem", zs: 1.8, dz: 1.45, hk: "l",
    sp: (sk, r) => sk < 3 ? (r < .65 ? "magma" : "kor") : sk < 9 ? (r < .35 ? "magma" : r < .65 ? "kurtK" : "kor") : (r < .25 ? "magma" : r < .5 ? "kurtK" : r < .75 ? "kor" : "iskelet") },
  { id: "buzul", ad: "Ayaz Zirvesi", alt: "Buzda ayağın kayar", ac: "Ayaz Yeti", need: 8, cr: ["#e8fbff", "#8fe0ff"], ff: "235,250,255", mu: "buzul", boss: "yeti", zs: 2.1, dz: 1.52, hk: "b",
    sp: (sk, r) => sk < 3 ? (r < .6 ? "ayazkurt" : "karruh") : sk < 9 ? (r < .35 ? "ayazkurt" : r < .65 ? "karruh" : "kardan") : (r < .3 ? "ayazkurt" : r < .52 ? "karruh" : r < .78 ? "kardan" : "buzsav") },
  { id: "piramit", ad: "Kayıp Piramit", alt: "Bataklık kum içine çeker", ac: "Lanetli Firavun", need: 12, cr: ["#ffe08a", "#5ae8e0"], ff: "255,220,130", mu: "piramit", boss: "firavun", zs: 2.45, dz: 1.64, hk: "s",
    sp: (sk, r) => sk < 3 ? (r < .6 ? "skarab" : "kumruh") : sk < 9 ? (r < .35 ? "skarab" : r < .7 ? "mumya" : "kumruh") : (r < .28 ? "skarab" : r < .55 ? "mumya" : r < .78 ? "kobra" : "kumruh") },
  { id: "firtina", ad: "Fırtına Kalesi", alt: "Gökten yıldırım iner", ac: "Fırtına Ejderi", need: 17, cr: ["#8ac8ff", "#ffe05a"], ff: "190,215,255", mu: "firtina", boss: "ejder", zs: 2.85, dz: 1.76, hk: "y",
    sp: (sk, r) => sk < 3 ? (r < .6 ? "harpi" : "gargoyl") : sk < 9 ? (r < .35 ? "harpi" : r < .7 ? "gargoyl" : "simruh") : (r < .26 ? "harpi" : r < .52 ? "gargoyl" : r < .76 ? "simruh" : "firmuhafiz") }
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
  buzul: { bpm: 126, rt: [49, 49, 58.27, 55], ld: [392, 466.2, 587.3, 523.3, 466.2, 392, 349.2, 392], kk: [0, 4], yk: [6], sn: [4], hh: 1, bw: "sine", bg: .2, lw: "triangle", lg: .05, ls: 1.3, lm: 1, ar: [8, 12, 16, 12], pd: .04 },
  piramit: { bpm: 118, rt: [55, 58.27, 55, 49], ld: [220, 233.1, 277.2, 293.7, 277.2, 233.1, 220, 196], kk: [0, 3, 6], sn: [2, 5], lw: "sawtooth", lg: .035, lm: 1, ar: [4, 4.24, 5.04, 4.24], hh: 1 },
  firtina: { bpm: 164, rt: [43.65, 43.65, 51.91, 49], ld: [349.2, 415.3, 523.3, 466.2, 415.3, 349.2, 311.1, 349.2], kk: [0, 2, 4, 6], yk: [3, 7], sn: [2, 6], hh: 1, bw: "sawtooth", bg: .12, lw: "square", lg: .03, lm: 1, ar: [4, 6, 8, 12] },
  yeti: { bpm: 96, rt: [43.65, 43.65, 41.2, 46.25], ld: [174.6, 0, 207.7, 0, 233.1, 207.7, 0, 164.8], kk: [0, 2, 4, 5], sn: [4], bw: "sawtooth", bg: .2, lw: "sawtooth", lg: .045, ls: 1.6, lm: 1, ar: [8, 0, 12, 0] },
  firavun: { bpm: 132, rt: [55, 58.27, 69.3, 58.27], ld: [440, 466.2, 554.4, 587.3, 554.4, 466.2, 440, 415.3], kk: [0, 3, 4, 6], sn: [2, 6], hh: 1, lw: "triangle", lg: .05, lm: 1, ar: [4, 4.24, 5.04, 6] },
  ejder: { bpm: 176, rt: [43.65, 51.91, 49, 58.27], ld: [523.3, 466.2, 415.3, 523.3, 622.3, 523.3, 466.2, 415.3], kk: [0, 2, 4, 6], yk: [1, 5], sn: [2, 6], hh: 1, bw: "sawtooth", bg: .14, lw: "square", lg: .035, lm: 1, ar: [4, 8, 6, 12], pd: .05 },
  golge: { bpm: 172, rt: [55, 51.91, 49, 43.65], ld: [440, 392, 349.2, 329.6, 392, 440, 523.3, 440], kk: [0, 2, 4, 6], yk: [7], sn: [2, 6], hh: 1, lm: 1, ar: [4, 6, 8, 12], pd: .05 }
};
