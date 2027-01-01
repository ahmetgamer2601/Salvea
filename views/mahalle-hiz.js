// Oyun ekranlarının çizim temposu: telefon yetişiyorsa saniyede 60, yetişemiyorsa takılmadan düzgün 30 kare.
let agirK = 0; /* bu oturumda telefonun kaç kez yetişemediği: sonraki oyun doğrudan 30 kareyle açılır */
/**
 * @param {() => boolean} [yavas] pil tasarrufu ya da köyün ölçtüğü zayıf telefon
 * @returns {(t: number) => number} çizim zamanı geldiyse geçen saniye, değilse 0
 */
export const tempo = yavas => {
  let son = 0, once = 0, ort = 16.7, say = 0, hz = 16.7, yari = agirK > 1, bitis = 0, L = [];
  return t => {
    const d = t - once; once = t;
    if (d > 0 && d < 250) {
      /* ekranın yenileme hızı: 60, 90 ya da 120 Hz */
      if (d > 5 && d < 40) { L.push(d); if (L.length >= 40) { L.sort((a, b) => a - b); hz = L[12]; L = []; } }
      ort += (d - ort) * .04; say++;
      if (!yari && say > 90 && ort > 24) { yari = true; agirK++; bitis = t + 2e4 * agirK; }
      else if (yari && bitis && t > bitis && ort < 18.5) { yari = false; say = 0; bitis = 0; }
    }
    const g = t - son;
    if (g < (yari || yavas && yavas() ? 30 : hz > 9.6 && hz < 13.5 ? 9 : 14)) return 0;
    son = t; return Math.min(.1, g / 1000);
  };
};
/** Harita ekranı açıkken oyun çizilmez; o sırada hazırlık işlemcinin yarısını kullanabilir */
const bekle = [];
export const hazirlik = {
  hizli: false,
  /** Arka plan işi sırasını bekler; oyun kareyi bitirince artan süreyi (ms) verir. `agir`: bölünemeyen parça, oyuncu dururken yapılır. */
  sira: agir => hazirlik.hizli ? new Promise(ok => setTimeout(ok, 8, 10)) : new Promise(ok => {
    const is = { agir, ver: ms => { clearTimeout(z); ok(ms); } };
    const z = setTimeout(() => { const i = bekle.indexOf(is); if (i >= 0) bekle.splice(i, 1); ok(3); }, agir ? 12000 : 70);
    bekle.push(is);
  }),
  /** Oyun döngüsü her karenin sonunda çağırır: kareden artan süre ve oyuncunun durup durmadığı */
  kare: (ms, sakin) => { if (ms < 1.5 || !bekle.length) return; const i = sakin ? 0 : bekle.findIndex(q => !q.agir); if (i >= 0) bekle.splice(i, 1)[0].ver(Math.min(ms, sakin ? 8 : 4)); }
};
/**
 * Ağır bir hazırlığı dilim dilim yapar: oyuncu yaklaşırken arkada başlar, varınca oyun donmaz.
 * @param {() => Generator} uret sonucu döndüren üreteç; her `yield` bir dilimin sonudur
 * @param {() => boolean} acele ekran karanlıkken doğru döner, o zaman dilimler büyür
 * @param {() => Promise} [on] üretime başlamadan önce işçide yapılacak ağır hesap
 * @returns al: hemen gerekiyorsa kalanı bitirip verir; hazir: bitti mi; isit: arkada hazırla
 */
export const dilimli = (uret, acele, on) => {
  let it = null, son, bitti = false, soz = null;
  const adim = () => { const r = (it || (it = uret())).next(); if (r.done) { son = r.value; bitti = true; it = null; } };
  return {
    al: () => { while (!bitti) adim(); return son; },
    hazir: () => bitti,
    isit: () => soz || (soz = (async () => { let pay = 3; if (on && !it && !bitti) await on();
      while (!bitti) {
        const h = acele(), t0 = performance.now();
        while (!bitti && performance.now() - t0 < (h ? 40 : pay)) adim();
        /* oyun oynanırken yalnız karelerden artan süre kullanılır */
        if (h) await new Promise(r => setTimeout(r, 0)); else pay = await hazirlik.sira();
      }
    })().catch(() => { it = null; soz = null; }))
  };
};
