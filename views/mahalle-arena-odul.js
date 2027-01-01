// Arena ödülleri: sandık kademeleri, özel güçler ve dalga aralarındaki seçimler.
/** Özel güçler. b: bekleme (sn), n: sandıktan çıktığı en düşük kademe */
export const GUC = {
  kasirga: { ad: "Kasırga", ac: "Dönerek biçersin", b: 9, n: 1 }, simsek: { ad: "Şimşek", ac: "Düşmandan düşmana sıçrar", b: 8, n: 1 }, deprem: { ad: "Deprem", ac: "Yer yarılır, sersemletir", b: 10, n: 1 },
  ates: { ad: "Alev Seli", ac: "Önünde ateş sütunları", b: 9, n: 1 }, kalkan: { ad: "Işık Kalkanı", ac: "Korur ve iyileştirir", b: 17, n: 2 }, buz: { ad: "Buz Çağı", ac: "Çevrendeki herkes donar", b: 14, n: 2 }, meteor: { ad: "Göktaşı", ac: "Gökten taş yağar", b: 20, n: 3 } };
export const EN_SV = 5;
/** Dalga arasında sunaktan alınan, yalnız o savaş süren güçlendirmeler. en: kaç kat birikebilir; sinir: 1 olanlar ancak ötekiler dolunca çıkar */
export const LUTUF = {
  guc: { ad: "Demir Yumruk", ac: "%15 fazla hasar", en: 10 }, can: { ad: "Dev Yüreği", ac: "+30 can", en: 10 }, hiz: { ad: "Rüzgâr Adımı", ac: "%9 hızlı", en: 5 }, emme: { ad: "Can Emen", ac: "Vurdukça can", en: 6 }, kritik: { ad: "Keskin Göz", ac: "%9 kritik", en: 6 }, yanki: { ad: "Yankı", ac: "Güçler çabuk dolar", en: 6 },
  diken: { ad: "Dikenli Zırh", ac: "Vurana geri vurur", en: 5 }, zincir: { ad: "Kıvılcım", ac: "5. vuruş şimşek", en: 4 }, kor: { ad: "Kor Kılıç", ac: "Vurduğun yanar", en: 5 }, dev: { ad: "Uzun Kılıç", ac: "%12 uzağa vurur", en: 5 }, altin: { ad: "Altın Avcısı", ac: "%50 fazla altın", en: 4 },
  usta: { ad: "Ustalık", ac: "%4 hasar, +10 can", en: 999, son: 1, sim: "kupa" }, kese: { ad: "Altın Kesesi", ac: "Hemen altın verir", en: 999, son: 1, sim: "altin" }, sifa: { ad: "Şifa Kadehi", ac: "Canın tamamen dolar", en: 999, son: 1, sim: "iksir" } };
/** Sunaklara konacak üç güçlendirme: dolanlar bir daha çıkmaz, yerlerini ustalık, kese ve şifa alır */
export const lutufSec = L => { const kar = A => A.map(a => [Math.random(), a]).sort((x, y) => x[0] - y[0]).map(q => q[1]), H = Object.keys(LUTUF); return [...kar(H.filter(a => !LUTUF[a].son && (L[a] | 0) < LUTUF[a].en)), ...H.filter(a => LUTUF[a].son)].slice(0, 3); };
/** Sandıktan çıkma ihtimalleri (binde): küçük sandık, boss sandığı */
export const SANS = [[620, 265, 92, 20, 3], [0, 600, 318, 73, 9]];
const ALTIN = [[30, 60], [120, 220], [450, 800], [2000, 3500], [15000, 15000]], ara = ([a, b]) => Math.round((a + Math.random() * (b - a)) / 5) * 5;
/** Kayıttaki arena bölümü; eksikse kurar, bozuksa düzeltir */
export const arKayit = k => { let q = k.ar; if (!q || typeof q !== "object" || Array.isArray(q)) q = k.ar = {}; if (!q.g || typeof q.g !== "object") q.g = {}; for (const a in q.g) if (!GUC[a]) delete q.g[a]; else q.g[a] = Math.max(1, Math.min(EN_SV, q.g[a] | 0)); if (!q.g.kasirga) q.g.kasirga = 1; if (!q.g.simsek) q.g.simsek = 1; if (!Array.isArray(q.s) || q.s.length !== 2 || q.s[0] === q.s[1] || q.s.some(a => !q.g[a])) q.s = ["kasirga", "simsek"]; if (!q.r || typeof q.r !== "object") q.r = {}; if (!Array.isArray(q.m) || q.m.length !== 5) q.m = [0, 0, 0, 0, 0]; if (!q.sz || typeof q.sz !== "object") q.sz = { d: 0 }; q.sz.d = q.sz.d | 0; { const a = q.sz.k; if (a && (typeof a !== "object" || !((a.w | 0) > 0) || !a.L || typeof a.L !== "object")) delete q.sz.k; } q.pd = q.pd | 0; q.pe = q.pe | 0; return q; };
/** Kademe çeker. Uzun süre iyi sandık çıkmadıysa bir sonraki garantidir: 10 sandıkta Destansı, 45 sandıkta Efsanevi */
export const kademeCek = (k, buyuk, enAz = 0) => { const q = arKayit(k), L = SANS[buyuk ? 1 : 0]; let r = Math.random() * 1000, n = 0; while (n < 4 && r >= L[n]) r -= L[n++]; n = Math.max(n, enAz); q.pd++; q.pe++; if (q.pe >= 45 && n < 3) n = 3; else if (q.pd >= 10 && n < 2) n = 2; if (n >= 2) q.pd = 0; if (n >= 3) q.pe = 0; q.m[n]++; return n; };
/** Sandığın içini belirler ve kayda işler. X.kilic(i): arena kılıcını verir, zaten varsa false; X.uyelik(): 3 günlük üyelik verir, adını döner.
    Döner: { n, tur, ad, alt, sim } */
export const odulVer = (k, n, X) => { const q = arKayit(k), r = Math.random(), altin = (c = 1) => { const a = ara(ALTIN[n]) * c; k.para += a; return { n, tur: "altin", ad: a.toLocaleString("tr-TR") + " altın", alt: n === 4 ? "Büyük hazine!" : "", sim: "altin", a }; };
  const guc = s => { const L = Object.keys(GUC).filter(a => GUC[a].n <= n && (q.g[a] | 0) < EN_SV); if (!L.length) return altin(); const yeni = L.filter(a => !q.g[a]), S = yeni.length && Math.random() < .7 ? yeni : L, a = S[Math.floor(Math.random() * S.length)], v = q.g[a] | 0; q.g[a] = Math.min(EN_SV, v + s); return { n, tur: "guc", id: a, ad: GUC[a].ad, alt: v ? "Seviye " + q.g[a] : "Yeni güç!", sim: a, yeni: !v }; };
  const iks = s => { if ((k.iks | 0) >= 10) return altin(); k.iks = Math.min(10, (k.iks | 0) + s); return { n, tur: "iksir", ad: s > 1 ? s + " can iksiri" : "Can iksiri", alt: "", sim: "iksir" }; }, kilic = i => { const a = X.kilic(i); return a ? { n, tur: "kilic", i, ad: a, alt: "Yeni kılıç!", sim: "kilic" } : altin(); };
  if (n === 0) return r < .3 ? iks(1) : altin(); if (n === 1) return r < .4 ? guc(1) : r < .55 ? iks(3) : altin();
  if (n === 2) { if (r < .08) return kilic(0); if (r < .5) return guc(2); if (r < .62 && (k.tuy | 0) < 3) { k.tuy = (k.tuy | 0) + 1; return { n, tur: "tuy", ad: "Anka Tüyü", alt: "Düşünce ayağa kaldırır", sim: "tuy" }; } return altin(); }
  if (n === 3) return r < .32 ? kilic(1) : r < .58 ? guc(3) : altin(); if (r < .35) return kilic(2); if (r < .55) { const a = X.uyelik(); if (a) return { n, tur: "uye", ad: "3 gün " + a, alt: "Üyelik hediyesi!", sim: "kupa" }; } return altin(); };
