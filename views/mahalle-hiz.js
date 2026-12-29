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
export const hazirlik = { hizli: false };
/**
 * Ağır bir hazırlığı dilim dilim yapar: oyuncu yaklaşırken arkada başlar, varınca oyun donmaz.
 * @param {() => Generator} uret sonucu döndüren üreteç; her `yield` bir dilimin sonudur
 * @param {() => boolean} acele ekran karanlıkken doğru döner, o zaman dilimler büyür
 * @returns al: hemen gerekiyorsa kalanı bitirip verir; hazir: bitti mi; isit: arkada hazırla
 */
export const dilimli = (uret, acele) => {
  let it = null, son, bitti = false, soz = null;
  const adim = () => { const r = (it || (it = uret())).next(); if (r.done) { son = r.value; bitti = true; it = null; } };
  return {
    al: () => { while (!bitti) adim(); return son; },
    hazir: () => bitti,
    isit: () => soz || (soz = (async () => {
      while (!bitti) {
        const h = acele(), t0 = performance.now();
        while (!bitti && performance.now() - t0 < (h ? 40 : hazirlik.hizli ? 10 : 4)) adim();
        /* oyun oynanırken işlemcinin en çok beşte biri kullanılır */
        await new Promise(r => setTimeout(r, h ? 0 : hazirlik.hizli ? Math.max(8, performance.now() - t0) : Math.max(16, (performance.now() - t0) * 4)));
      }
    })().catch(() => { it = null; soz = null; }))
  };
};
