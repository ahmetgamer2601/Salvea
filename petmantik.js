import { SORULAR } from "./sorular.js";
// Sınıf evcil hayvanı ve sohbet serisi: SAF mantık. Hiçbir dış bağımlılığı yok (tarayıcıda da node'da da çalışır, test edilebilir).
// Durum, sınıf sohbet belgesindeki `pet` alanında durur; zaten dinlenen belge olduğu için ek okuma doğurmaz.

export const SABIT = { GOREV_MAMA: 3, KESFET_MAMA: 1, SIRA_SAATI: 12, YAN_GOREV_SAYI: 3, SECIM_GUN: 3, ACLIK_OLUM: 3, DEGISTIR_MAMA: 5, DONDUR_AYLIK: 2, GUNLUK_ODUL_SU: 1, TEMIZLE_ODUL_MAMA: 1, GUN_YILDIZ: 1, HAFTA_YILDIZ: 3, KAC_ADIM: 5, KAC_SURE_GUN: 2, KAC_CEZA_MAMA: 1, KAC_ACIK: true /* özellik anahtarı: false yapılırsa hiçbir sınıfta yeni kaçış başlamaz (süren aramalar normal biter) */ };

export const HAYVANLAR = [
  { id: "civciv", ad: "Civciv", renk: "#f5c542", ozellik: "Meraklı ve pofuduk", isimler: ["Pofuduk", "Limon", "Mısır", "Cıvıl", "Sarı"] },
  { id: "samur", ad: "Su samuru", renk: "#9b6b4a", ozellik: "Oyuncu ve neşeli", isimler: ["Çıtır", "Dalga", "Fındık", "Nehir", "Çağıl"] },
  { id: "penguen", ad: "Penguen", renk: "#3c4b5c", ozellik: "Sakin ve sevimli", isimler: ["Buz", "Frak", "Kar", "Pıtır", "Kutup"] },
  { id: "timsah", ad: "Yavru timsah", renk: "#6aa84f", ozellik: "Cesur ve yumuşak huylu", isimler: ["Yeşil", "Zıpzıp", "Kaya", "Nilüfer", "Bataklık"] },
  { id: "tavsan", ad: "Tavşan", renk: "#e7c9d4", ozellik: "Çevik ve utangaç", isimler: ["Pamuk", "Havuç", "Tüy", "Zıpır", "Bulut"] },
  { id: "kedi", ad: "Kedi yavrusu", renk: "#d99a5b", ozellik: "Şımarık ve sevecen", isimler: ["Mırnav", "Tarçın", "Boncuk", "Pati", "Gölge"] },
];
// gelisim = bakım yapılan okul günü sayısı
export const EVRELER = [
  { id: "yumurta", ad: "Yumurta", min: 0 },
  { id: "yavru", ad: "Yavru", min: 1 },
  { id: "cocuk", ad: "Çocuk", min: 5 },
  { id: "genc", ad: "Genç", min: 12 },
  { id: "yetiskin", ad: "Yetişkin", min: 24 },
];

export function hash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/* ---------- kıyafetler: her evrede farklı; sınıfa göre sabit seçilir. Kazanılmaz/satın alınmaz (mama ekonomisiyle ilgisi yok): büyüdükçe kendiliğinden gelir ---------- */
export const GIYSILER = {
  1: [{ id: "bere", ad: "kırmızı bere" }, { id: "onluk", ad: "mavi önlük" }, { id: "fiyonk", ad: "pembe fiyonk" }],
  2: [{ id: "atki", ad: "çizgili atkı" }, { id: "kasket", ad: "mavi kasket" }, { id: "gozluk", ad: "yuvarlak gözlük" }],
  3: [{ id: "pelerin", ad: "kahraman pelerini" }, { id: "gunes", ad: "güneş gözlüğü" }, { id: "kulaklik", ad: "kulaklık" }],
  4: [{ id: "tac", ad: "altın taç" }, { id: "papyon", ad: "papyon" }, { id: "madalya", ad: "madalya" }],
};
export const giysiOf = (c, evre) => { const l = GIYSILER[evre]; return l ? l[hash((c.id || "") + ":giysi:" + evre + ":" + ((c.pet && c.pet.seriNo) || 1)) % l.length] : null; };
export const giysiGecmisi = (c, evre) => [1, 2, 3, 4].filter(e => e <= evre).map(e => ({ evre: e, ...giysiOf(c, e) }));

/* ---------- dolap: sınıfın ORTAK yıldızıyla alınan kıyafetler ----------
   Yıldız kazanma: her başarılı bakım günü 1, bir haftanın (Pzt-Cum) sonunda "herkes katıldı" ise +3 (gunuKapat içinde).
   Harcama sınıf adına: kim ne almak istiyorsa oy verir (`pet.alOy`), oy sayısı sınıfın yarısına ulaşınca ve yıldız yetince alınır.
   Giydirme de oylamayla: her kişi her yuva için bir oy verir (`pet.giyOy`), en çok oy alan giyilir (eşitlikte gün+sınıfa göre sabit, "ilk davranan" yok).
   Evre kıyafetleri (GIYSILER) ücretsiz ve kendiliğinden gelir; dolaptaki bir kıyafet aynı yuvadaki evre kıyafetinin yerine geçer. */
export const SLOTLAR = [{ id: "bas", ad: "Baş" }, { id: "yuz", ad: "Yüz" }, { id: "boyun", ad: "Boyun" }, { id: "govde", ad: "Gövde" }];
export const KATALOG = [
  { id: "hasir", ad: "hasır şapka", slot: "bas", fiyat: 3 }, { id: "kask", ad: "bisiklet kaskı", slot: "bas", fiyat: 3 }, { id: "asci", ad: "aşçı şapkası", slot: "bas", fiyat: 4 },
  { id: "cicektac", ad: "çiçek tacı", slot: "bas", fiyat: 5 }, { id: "korsan", ad: "korsan şapkası", slot: "bas", fiyat: 6 }, { id: "buyucu", ad: "büyücü şapkası", slot: "bas", fiyat: 6 },
  { id: "kalingozluk", ad: "kalın çerçeveli gözlük", slot: "yuz", fiyat: 3 }, { id: "biyik", ad: "kıvrık bıyık", slot: "yuz", fiyat: 4 }, { id: "maske", ad: "kahraman maskesi", slot: "yuz", fiyat: 5 },
  { id: "snorkel", ad: "dalış gözlüğü", slot: "yuz", fiyat: 5 }, { id: "yildizgoz", ad: "yıldız gözlük", slot: "yuz", fiyat: 6 },
  { id: "kravat", ad: "çizgili kravat", slot: "boyun", fiyat: 3 }, { id: "bandana", ad: "bandana", slot: "boyun", fiyat: 3 }, { id: "kolye", ad: "yıldız kolye", slot: "boyun", fiyat: 4 },
  { id: "fular", ad: "ipek fular", slot: "boyun", fiyat: 4 }, { id: "cicekcelenk", ad: "çiçek çelengi", slot: "boyun", fiyat: 5 },
  { id: "canta", ad: "sırt çantası", slot: "govde", fiyat: 4 }, { id: "forma", ad: "sınıf forması", slot: "govde", fiyat: 5 }, { id: "kazak", ad: "kalın kazak", slot: "govde", fiyat: 5 },
  { id: "yagmurluk", ad: "sarı yağmurluk", slot: "govde", fiyat: 6 }, { id: "kanat", ad: "melek kanadı", slot: "govde", fiyat: 8 },
  // Salvion sezon şampiyonu seti: satın alınamaz (özel), Worker sınıfın dolabına verir ve şampiyon olunan ayı izleyen ay otomatik giyilir
  { id: "sampiyonpelerin", ad: "şampiyon pelerini", slot: "govde", fiyat: 999, ozel: true }, { id: "sampiyontac", ad: "şampiyon tacı", slot: "bas", fiyat: 999, ozel: true },
];
export const KATALOG_ID = Object.fromEntries(KATALOG.map(k => [k.id, k]));
const SLOT_ID = SLOTLAR.map(s => s.id);
const EVRE_SLOT = { bere: "bas", onluk: "govde", fiyonk: "boyun", atki: "boyun", kasket: "bas", gozluk: "yuz", pelerin: "govde", gunes: "yuz", kulaklik: "bas", tac: "bas", papyon: "boyun", madalya: "govde" };
export const giysiSlot = id => (KATALOG_ID[id] || {}).slot || EVRE_SLOT[id] || null;
export const puanBakiye = p => Math.max(0, ((p && p.puan) || 0) - ((p && p.harc) || 0));
// Giydirme oyu: "bas:hasir,yuz:-" (tire = bu yuvada hiçbir şey olmasın). Geçersiz parçalar yok sayılır.
export function giyOyAyir(s) {
  const o = {}; String(s || "").split(",").forEach(x => { const [k, v] = x.split(":"); if (SLOT_ID.includes(k) && (v === "-" || (KATALOG_ID[v] && KATALOG_ID[v].slot === k))) o[k] = v; });
  return o;
}
export const giyOyYaz = o => SLOT_ID.filter(k => o && o[k]).map(k => k + ":" + o[k]).join(",");
const ogrOylar = (c, alan) => { const ogr = new Set(ogrenciListe(c)), oy = (c.pet || {})[alan] || {}; return Object.keys(oy).filter(u => ogr.has(u)).map(u => [u, oy[u]]); };
// Şu an hayvanın üstündekiler: { yuva: {id, ad, kaynak:"evre"|"dolap"} }
// Salvion şampiyonu: pet.sampiyon = kazanılan sezon ("YYYY-MM"); izleyen ay boyunca set otomatik giyilir.
export const SAMPIYON_SET = { govde: "sampiyonpelerin", bas: "sampiyontac" };
export function sampiyonAktif(p, gun) {
  if (!p || typeof p.sampiyon !== "string" || !/^\d{4}-\d{2}$/.test(p.sampiyon)) return false;
  const [y, m] = p.sampiyon.split("-").map(Number), d = new Date(Date.UTC(y, m, 1));
  return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") === String(gun).slice(0, 7);
}
export function giyilenler(c, gun) {
  const p = c.pet || {}, sahip = new Set(p.dolap || []), out = {}, g = giysiOf(c, evreOf(p.gelisim));
  if (g && giysiSlot(g.id)) out[giysiSlot(g.id)] = { id: g.id, ad: g.ad, kaynak: "evre" };
  const oylar = ogrOylar(c, "giyOy").map(([, v]) => giyOyAyir(v));
  SLOT_ID.forEach(s => {
    const say = {}; oylar.forEach(o => { const k = o[s]; if (k && (k === "-" || sahip.has(k))) say[k] = (say[k] || 0) + 1; });
    const ids = Object.keys(say).sort(); if (!ids.length) return;
    const en = Math.max(...ids.map(i => say[i])), adaylar = ids.filter(i => say[i] === en), kazan = adaylar[hash((c.id || "") + ":giy:" + gun + ":" + s) % adaylar.length];
    if (kazan === "-") delete out[s]; else out[s] = { id: kazan, ad: KATALOG_ID[kazan].ad, kaynak: "dolap" };
  });
  if (sampiyonAktif(p, gun)) for (const [s, id] of Object.entries(SAMPIYON_SET)) out[s] = { id, ad: KATALOG_ID[id].ad, kaynak: "sampiyon" };
  return out;
}
// Alım: en çok oy alan, oyu sınıfın yarısına ulaşmış ve yıldızı yeten parça (eşitlikte sınıfa göre sabit sıra). Kimse tek başına harcayamaz.
export function alimDurumu(c) {
  const p = c.pet || {}, sahip = new Set(p.dolap || []), say = {}, gerek = gerekSayisi(ogrenciListe(c).length), bakiye = puanBakiye(p);
  ogrOylar(c, "alOy").forEach(([, id]) => { if (KATALOG_ID[id] && !KATALOG_ID[id].ozel && !sahip.has(id)) say[id] = (say[id] || 0) + 1; });
  const sira = Object.keys(say).sort((a, b) => say[b] - say[a] || hash((c.id || "") + ":al:" + (p.harc || 0) + ":" + a) - hash((c.id || "") + ":al:" + (p.harc || 0) + ":" + b));
  const id = sira.find(i => say[i] >= gerek && KATALOG_ID[i].fiyat <= bakiye) || null;
  return { say, gerek, bakiye, alinacak: id ? { ...KATALOG_ID[id], oy: say[id] } : null };
}
// Dolap ekranının tek kaynağı
export function dolapDurum(c, uid, gun) {
  const p = c.pet || {}, sahip = new Set(p.dolap || []), a = alimDurumu(c), giy = giyilenler(c, gun), benim = giyOyAyir((p.giyOy || {})[uid]), benAl = (p.alOy || {})[uid] || null;
  return {
    puan: p.puan || 0, harc: p.harc || 0, bakiye: a.bakiye, gerek: a.gerek, alinacak: a.alinacak, giyilen: giy, benimGiyOy: benim,
    urunler: KATALOG.filter(k => !k.ozel || sahip.has(k.id)).map(k => ({ ...k, sahip: sahip.has(k.id), oy: a.say[k.id] || 0, benimOy: benAl === k.id, giyili: !!giy[k.slot] && giy[k.slot].id === k.id, yetiyor: k.fiyat <= a.bakiye })),
  };
}

/* ---------- iyilik görevleri (yan görevler): iletişim, empati, yardım, takım. Dürüstlük esaslı; sınıfça konuşmayı ve yardımlaşmayı artırır ---------- */
export const YAN_GOREVLER = [
  { id: "i1", kat: "iletişim", tur: "mama", metin: "Bugün sınıftan birine teşekkür et." }, { id: "i2", kat: "iletişim", tur: "su", metin: "Bir arkadaşına güzel bir söz söyle." },
  { id: "i3", kat: "iletişim", tur: "mama", metin: "Pek konuşmadığın bir arkadaşına bir soru sor." }, { id: "i4", kat: "iletişim", tur: "su", metin: "Bir arkadaşınla adını söyleyerek selamlaş." },
  { id: "i5", kat: "iletişim", tur: "mama", metin: "Bugün yeni biriyle birkaç cümle sohbet et." }, { id: "i6", kat: "iletişim", tur: "su", metin: "Birini sözünü kesmeden sonuna kadar dinle." },
  { id: "e1", kat: "empati", tur: "mama", metin: "Yalnız görünen birine gülümse ya da yanına otur." }, { id: "e2", kat: "empati", tur: "su", metin: "Bir arkadaşına “nasılsın?” diye gerçekten sor." },
  { id: "e3", kat: "empati", tur: "mama", metin: "Birinin üzgün olduğunu fark edersen yanına git." }, { id: "e4", kat: "empati", tur: "su", metin: "Bir arkadaşına onun güzel bir yanını söyle." },
  { id: "e5", kat: "empati", tur: "mama", metin: "Farklı düşünen birini önce dinle, sonra konuş." }, { id: "e6", kat: "empati", tur: "su", metin: "Bir tartışmada karşındakinin yerine kendini koy." },
  { id: "y1", kat: "yardım", tur: "mama", metin: "Bir arkadaşına ders ya da ödevde yardım teklif et." }, { id: "y2", kat: "yardım", tur: "su", metin: "Sınıfta toplanması gereken bir şeye yardım et." },
  { id: "y3", kat: "yardım", tur: "mama", metin: "Birine ihtiyacı olan bir şeyi ödünç ver." }, { id: "y4", kat: "yardım", tur: "su", metin: "Yeni ya da çekingen birine okulu tanıt." },
  { id: "y5", kat: "yardım", tur: "mama", metin: "Bir arkadaşına moral ver." }, { id: "y6", kat: "yardım", tur: "su", metin: "Öğretmenine küçük bir iyilik yap ya da teşekkür et." },
  { id: "t1", kat: "takım", tur: "mama", metin: "Takım arkadaşına görevde nasıl yardım edebileceğini sor." }, { id: "t2", kat: "takım", tur: "su", metin: "Gruba katılmayan birini çalışmaya ya da oyuna davet et." },
  { id: "t3", kat: "takım", tur: "mama", metin: "Sınıfta birinin iyi bir fikrini destekle." }, { id: "t4", kat: "takım", tur: "su", metin: "Bir hata yaptıysan özür dile." },
  { id: "t5", kat: "takım", tur: "mama", metin: "Pek konuşmadığın biriyle ortak bir ilgi alanı bul." }, { id: "t6", kat: "takım", tur: "su", metin: "Bir arkadaşına “iyi ki varsın” de." },
];
// Her öğrenciye her gün 3 farklı kategoriden 3 görev; kişiye ve güne göre sabit (ek okuma/yazma yok)
export function bugunGorevler(uid, gun) {
  const kats = ["iletişim", "empati", "yardım", "takım"].map(k => [hash(uid + ":" + gun + ":k:" + k), k]).sort((a, b) => a[0] - b[0]).slice(0, SABIT.YAN_GOREV_SAYI).map(x => x[1]);
  return kats.map(k => { const l = YAN_GOREVLER.filter(g => g.kat === k); return l[hash(uid + ":" + gun + ":" + k) % l.length]; });
}
// Sınıf hedefleri: kimseyi sıralamadan ortak ilerleme
export function hedefler(c, simdi = new Date()) {
  const sr = seriHesapla(c, simdi), h = [], sonraki = [3, 7, 14, 30, 60, 100].find(x => x > sr.n) || sr.n + 50;
  h.push({ id: "seri", ad: sonraki + " günlük seri", n: sr.n, hedef: sonraki });
  const d = c.pet && c.pet.tur && !c.pet.olum ? petDurum(c, simdi) : null;
  if (d && d.sonrakiEvre) { const e0 = EVRELER[d.evre].min, e1 = EVRELER[d.evre + 1].min; h.push({ id: "evre", ad: d.sonrakiEvre.ad + " olmak", n: d.gelisim - e0, hedef: e1 - e0 }); }
  return h;
}

/* ---------- tarih yardımcıları (yerel saat; Türkiye tek saat dilimi) ---------- */
export const gunAnahtar = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
export const tarih = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12); };
export const gunEkle = (k, n) => { const d = tarih(k); d.setDate(d.getDate() + n); return gunAnahtar(d); };
export const haftaSonu = d => d.getDay() === 0 || d.getDay() === 6;
export const ayAnahtar = k => k.slice(0, 7);

/* ---------- üyeler ---------- */
export const uyeListe = c => (c.uyeler || []).filter(u => u !== "salvea");
// Öğrenciler: öğretmenler (sunucunun yazdığı `ogrt` listesi) çıkarılır. Liste henüz yoksa herkes sayılır.
export const ogrenciListe = c => { const o = c.ogrt || []; return uyeListe(c).filter(u => !o.includes(u)); };
// Bir günde mama ve su için gereken kişi sayısı: sınıfın yarısı (yukarı yuvarlanır)
export const gerekSayisi = n => Math.max(1, Math.ceil((n || 0) / 2));

/* ---------- sohbet serisi (dondurma destekli) ---------- */
// Her gün yazışmaya devam edince seri büyür. Birebir: iki kişi de; takım: yarısı; sınıf: %25'i (en az 3).
// Hafta sonu ve dondurulmuş günler seriyi ne artırır ne bozar.
export function seriHesapla(c, simdi = new Date()) {
  const uyeler = uyeListe(c), g = c.gunler || {}, sayim = {}; uyeler.forEach(u => (g[u] || []).forEach(d => sayim[d] = (sayim[d] || 0) + 1));
  const don = new Set((c.pet && c.pet.dondur) || []);
  const esik = c.tur === "dm" ? 2 : c.tur === "sinif" ? Math.max(3, Math.ceil(uyeler.length * 0.25)) : Math.max(2, Math.ceil(uyeler.length / 2));
  const tamam = k => (sayim[k] || 0) >= esik, bugun = simdi, bk = gunAnahtar(bugun), atla = d => haftaSonu(d) || don.has(gunAnahtar(d));
  let d = new Date(bugun), n = 0, say = 0; if (!tamam(bk) && !atla(d)) d.setDate(d.getDate() - 1);
  while (say++ < 400) { if (atla(d)) { d.setDate(d.getDate() - 1); continue; } if (!tamam(gunAnahtar(d))) break; n++; d.setDate(d.getDate() - 1); }
  return { n, bugunSayi: sayim[bk] || 0, esik, tehlike: n > 0 && !tamam(bk) && !atla(bugun) && bugun.getHours() >= 16, dondurulmus: don.has(bk) };
}
// Seri dondurma: ayda 2 hak. Yalnızca bugün ya da dünkü iş günü, tamamlanmamışsa ve daha önce dondurulmamışsa.
export function dondurHakki(c, simdi = new Date()) {
  const am = ayAnahtar(gunAnahtar(simdi)), kullanilan = ((c.pet && c.pet.dondur) || []).filter(k => ayAnahtar(k) === am).length;
  return { kullanilan, kalan: Math.max(0, SABIT.DONDUR_AYLIK - kullanilan) };
}
export function dondurulabilir(c, gun, simdi = new Date()) {
  const bk = gunAnahtar(simdi), dun = gunEkle(bk, -1);
  if (gun !== bk && gun !== dun) return { ok: false, neden: "Yalnızca bugünü ya da dünü dondurabilirsin." };
  if (haftaSonu(tarih(gun))) return { ok: false, neden: "Hafta sonu zaten seriyi bozmaz." };
  if (((c.pet && c.pet.dondur) || []).includes(gun)) return { ok: false, neden: "Bu gün zaten dondurulmuş." };
  if (dondurHakki(c, simdi).kalan < 1) return { ok: false, neden: "Bu ay " + SABIT.DONDUR_AYLIK + " dondurma hakkını da kullandınız." };
  const g = c.gunler || {}, esik = seriHesapla(c, simdi).esik; let say = 0; uyeListe(c).forEach(u => { if ((g[u] || []).includes(gun)) say++; });
  if (say >= esik) return { ok: false, neden: "O gün seri zaten tamam." };
  return { ok: true };
}

/* ---------- hayvan durumu ---------- */
export const yeniPet = (now, seriNo = 1, miras = null) => ({ seriNo, dogum: now, secimSon: now + SABIT.SECIM_GUN * 864e5, degisti: false, gelisim: 0, ac: 0, bes: {}, cam: {}, dondur: [], sonGun: gunAnahtar(new Date(now)), ...(miras ? { puan: miras.puan || 0, harc: miras.harc || 0, dolap: miras.dolap || [] } : {}) });
export const evreOf = g => { let i = 0; EVRELER.forEach((e, k) => { if ((g || 0) >= e.min) i = k; }); return i; };
export function otoSecim(c) {
  const p = c.pet || {}, h = hash(c.id + ":" + (p.seriNo || 1)), tur = HAYVANLAR[h % HAYVANLAR.length];
  return { tur: tur.id, ad: tur.isimler[(h >>> 8) % tur.isimler.length] };
}
// o gün kaç kişi mama / su verdi
export function besSayim(c, gun) {
  let mama = 0, su = 0; const b = (c.pet && c.pet.bes) || {};
  Object.keys(b).forEach(u => { const l = b[u] || []; if (l.includes(gun + "m")) mama++; if (l.includes(gun + "s")) su++; });
  return { mama, su };
}
// Bugün sırası gelen kişiler (herkes besleyebilir; sıra, görev gibi öne çıkarılır). Gün ve sınıfa göre sabit, adil dağılım.
export function siraListesi(c, gun) {
  const u = ogrenciListe(c), gerek = gerekSayisi(u.length);
  return u.map(x => [hash(c.id + ":" + gun + ":" + x), x]).sort((a, b) => a[0] - b[0]).slice(0, gerek).map(x => x[1]);
}
// Okul günü sırası (Pazartesi 2020-01-06'dan beri; hafta sonları sayılmaz). Adil dönüşüm için kullanılır.
export const okulGunNo = gun => { const fark = Math.round((tarih(gun) - tarih("2020-01-06")) / 864e5); return Math.floor(fark / 7) * 5 + Math.min(((fark % 7) + 7) % 7, 4); };
// Her sınıfta o gün çamur ikilisi: iki öğrenci. Dönüşüm sırayla ilerler (N öğrenci => her ~N/2 günde herkese sıra gelir), her turda sıralama yeniden karışır.
export function ikiliSec(c, gun) {
  const u = ogrenciListe(c); if (!u.length) return [];
  if (u.length === 1) return [u[0]];
  const idx = okulGunNo(gun) * 2, tur = Math.floor(idx / u.length), sirali = u.map(x => [hash(c.id + ":ikili:" + tur + ":" + x), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return [sirali[idx % u.length], sirali[(idx + 1) % u.length]];
}
// Tatil: öğretmen tatile çıkarınca `sonGun` ileri bir güne yazılır; o güne kadar bakım, çamur ve kaçış olmaz (gunuKapat zaten atlar)
export const tatilde = (p, gun) => !!p && !!p.tur && !p.olum && (p.sonGun || "") > gun;
// Öğretmen bugünkü bakımı tamamladıysa (ya da hayvanı bugün yumurtadan çıkardıysa) o gün kapanmıştır: öğrencinin maması boşa gitmesin
export const bugunTamam = (p, gun) => !!p && !!p.tur && !p.olum && evreOf(p.gelisim) > 0 && p.sonGun === gun;
// Çamur günü: her okul günü (hayvan yumurtadan çıktıysa). Temizlik iki kişilik bir iş: 1. kişi köpükler (a), 2. kişi durular (b).
// 2. adım ancak 1. adımdan sonra yapılır: ikili birbirine yazmak zorunda kalır. Öğleden sonra (>=14) sınıfın herhangi biri yardım edebilir.
export function camurDurumu(c, gun, saat = 12) {
  const p = c.pet; if (!p || !p.tur || p.olum || haftaSonu(tarih(gun)) || evreOf(p.gelisim) < 1 || tatilde(p, gun)) return { var: false };
  const ik = ikiliSec(c, gun); if (!ik.length) return { var: false };
  const cam = p.cam || {}, yapti = (u, ad) => ((cam[u] || []).includes(gun + ad)), kimlerA = Object.keys(cam).filter(u => yapti(u, "a")), kimlerB = Object.keys(cam).filter(u => yapti(u, "b"));
  const adimA = kimlerA.length > 0, adimB = kimlerB.length > 0;
  return { var: true, ikili: ik, a: ik[0], b: ik[1] || ik[0], tek: ik.length < 2, adimA, adimB, yapanA: kimlerA[0] || null, yapanB: kimlerB[0] || null, temiz: adimA && adimB, yardim: saat >= 14 };
}
// bir kişi şu an hangi adımı yapabilir? ("a" | "b" | null)
export function camurAdimim(cm, uid) {
  if (!cm.var || cm.temiz) return null;
  const ben = (cm.a === uid ? "a" : "") + (cm.b === uid ? "b" : "");
  if (!cm.adimA) return (ben.includes("a") || cm.yardim) ? "a" : null;
  if (!cm.adimB) return (ben.includes("b") || cm.yardim) ? "b" : null;
  return null;
}
/* ---------- ilk seçim: hepsi oy verir, "önce davranan" değil ---------- */
// oy değeri "tur|isim". Üç gün boyunca herkes istediği kadar değiştirebilir (ücretsiz). Süre bitince en çok oy alan kazanır.
export const oyAyir = s => { s = String(s || ""); const i = s.indexOf("|"); return i < 0 ? { tur: s, ad: "" } : { tur: s.slice(0, i), ad: s.slice(i + 1) }; };
export const isimTemizle = a => String(a || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
export function oySayim(c) {
  const oy = (c.pet && c.pet.oy) || {}, uyeler = new Set(uyeListe(c)), dag = {}, oylar = {};
  Object.keys(oy).forEach(u => { if (!uyeler.has(u)) return; const { tur, ad } = oyAyir(oy[u]); if (!HAYVANLAR.some(h => h.id === tur)) return; dag[tur] = (dag[tur] || 0) + 1; (oylar[tur] = oylar[tur] || []).push({ uid: u, ad: isimTemizle(ad) }); });
  return { dag, oylar, toplam: Object.values(dag).reduce((a, b) => a + b, 0), kisi: uyeler.size };
}
// Karar: en çok oy; beraberlikte kimin önce oy verdiğine değil sabit bir sıralamaya bakılır. İsim: kazanan hayvana verilen en çok önerilen isim.
export function oyKarari(c) {
  const s = oySayim(c), seriNo = (c.pet && c.pet.seriNo) || 1;
  if (!s.toplam) return { ...otoSecim(c), oyVar: false, oy: 0 };
  const enCok = Math.max(...Object.values(s.dag)), tur = Object.keys(s.dag).filter(t => s.dag[t] === enCok).sort((a, b) => hash(c.id + ":" + seriNo + ":" + a) - hash(c.id + ":" + seriNo + ":" + b))[0];
  const isimler = {}; (s.oylar[tur] || []).forEach(o => { if (!o.ad) return; const k = o.ad.toLocaleLowerCase("tr"); (isimler[k] = isimler[k] || { ad: o.ad, n: 0 }).n++; });
  const liste = Object.values(isimler).sort((a, b) => b.n - a.n || hash(c.id + a.ad) - hash(c.id + b.ad)), h = HAYVANLAR.find(x => x.id === tur);
  return { tur, ad: liste.length ? liste[0].ad : h.isimler[hash(c.id + ":ad:" + seriNo) % h.isimler.length], oyVar: true, oy: enCok };
}
// Bakım ekibi: kim ne yaptı, kimin sırası. Sıralama katkıya göre DEĞİL (kimse "geride" gösterilmez): görevi olanlar önce, sonra ada göre.
export function bakimEkibi(c, simdi = new Date()) {
  const p = c.pet || {}, bes = p.bes || {}, bk = gunAnahtar(simdi), son7 = new Set(Array.from({ length: 7 }, (_, i) => gunAnahtar(new Date(simdi.getTime() - i * 864e5))));
  const sira = new Set(tatilde(p, bk) || bugunTamam(p, bk) ? [] : siraListesi(c, bk)), cm = camurDurumu(c, bk, simdi.getHours()), oy = p.oy || {};
  return ogrenciListe(c).map(u => {
    const l = bes[u] || [], adim = cm.var ? (cm.a === u ? "a" : cm.b === u ? "b" : null) : null;
    return { uid: u, ad: (c.uyeAd || {})[u] || "Öğrenci", mama: l.includes(bk + "m"), su: l.includes(bk + "s"), hafta: l.filter(x => son7.has(x.slice(0, 10))).length, sira: sira.has(u), temiz: adim, temizYapti: !!(adim === "a" ? cm.adimA : adim === "b" ? cm.adimB : false), oy: oy[u] ? oyAyir(oy[u]).tur : null };
  }).sort((x, y) => ((y.sira || y.temiz) ? 1 : 0) - ((x.sira || x.temiz) ? 1 : 0) || x.ad.localeCompare(y.ad, "tr"));
}
// Haftalık "herkes katıldı": Cuma günü başarılıysa ve o haftanın (Pzt-Cum) günlerinde her öğrenci en az bir kez mama ya da su verdiyse true
function haftaTamam(pet, c, d) {
  if (tarih(d).getDay() !== 5) return false;
  const ogr = ogrenciListe(c); if (!ogr.length) return false;
  const gunler = [0, 1, 2, 3, 4].map(i => gunEkle(d, -i)), bes = (pet && pet.bes) || {};
  return ogr.every(u => (bes[u] || []).some(x => gunler.includes(String(x).slice(0, 10))));
}
// Gün kapanışı: geçmiş okul günlerini değerlendirir. Yeterince beslendiyse gelişir, değilse acıkır; 3 okul günü aç kalırsa yıldıza döner.
// Hafta sonu bakım gerekmez (ne gelişir ne acıkır). Döndürülen `yama`, updateDoc için noktalı alan yollarıdır.
export function gunuKapat(pet, bugun, gerek, c, now = Date.now()) {
  if (!pet || !pet.tur || pet.olum) return null;
  const son = pet.sonGun || bugun, dun = gunEkle(bugun, -1); if (son >= dun) return null;
  let gel = pet.gelisim || 0, ac = pet.ac || 0, olum = null, d = gunEkle(son, 1), say = 0, yil = 0;
  while (d <= dun && say++ < 14) {
    if (!haftaSonu(tarih(d)) && !kayipGunu(pet, d)) {   // hayvan kayıpken (kaçmışken) o gün ne gelişir ne acıkır
      const s = besSayim(c, d);
      if (s.mama >= gerek && s.su >= gerek) { gel++; ac = 0; yil += SABIT.GUN_YILDIZ + (haftaTamam(pet, c, d) ? SABIT.HAFTA_YILDIZ : 0); } else { ac++; if (ac >= SABIT.ACLIK_OLUM) { olum = now; break; } }
    }
    d = gunEkle(d, 1);
  }
  const yama = { "pet.sonGun": dun };
  if (gel !== (pet.gelisim || 0)) yama["pet.gelisim"] = gel;
  if (ac !== (pet.ac || 0)) yama["pet.ac"] = ac;
  if (olum) yama["pet.olum"] = olum;
  if (yil) yama["pet.puan"] = (pet.puan || 0) + yil;
  return { yama, gelisim: gel, ac, olum, yildiz: yil };
}
// Arayüzün tek kaynağı: her şeyi hesaplanmış verir
export function petDurum(c, simdi = new Date()) {
  const p = c && c.pet; if (!p) return { var: false };
  const ms = simdi.getTime(), bk = gunAnahtar(simdi), u = uyeListe(c), gerek = gerekSayisi(ogrenciListe(c).length), bugun = besSayim(c, bk), h = HAYVANLAR.find(x => x.id === p.tur) || null;
  const ev = evreOf(p.gelisim), sonraki = EVRELER[ev + 1] || null, cam = camurDurumu(c, bk, simdi.getHours());
  const hs = haftaSonu(simdi), doymus = bugun.mama >= gerek && bugun.su >= gerek;
  const mod = p.olum ? "yildiz" : !p.tur ? "secim" : "yasiyor";
  let ruh = "mutlu";
  if (mod === "yildiz") ruh = "yildiz"; else if (mod === "secim") ruh = "yumurta";
  else if ((p.ac || 0) >= 2) ruh = "cokac"; else if ((p.ac || 0) >= 1 && !doymus && !hs) ruh = "ac"; else if (cam.var && !cam.temiz) ruh = "kirli";
  return {
    var: true, mod, ruh, p, tur: h, ad: p.ad || null, evre: ev, evreAd: EVRELER[ev].ad, gelisim: p.gelisim || 0,
    sonrakiEvre: sonraki ? { ad: sonraki.ad, kalan: sonraki.min - (p.gelisim || 0) } : null,
    ac: p.ac || 0, olmeyeKalan: Math.max(0, SABIT.ACLIK_OLUM - (p.ac || 0)),
    secimKalanMs: !p.tur && !p.olum ? Math.max(0, (p.secimSon || 0) - ms) : 0, secimBitti: !p.tur && !p.olum && ms > (p.secimSon || 0),
    degistirilebilir: !!p.tur && !p.olum && !p.degisti, oyDurumu: mod === "secim" ? oySayim(c) : null,
    gerek, bugun, doymus, hs, sira: tatilde(p, bk) || bugunTamam(p, bk) ? [] : siraListesi(c, bk), camur: cam, dondur: dondurHakki(c, simdi), tatil: tatilde(p, bk) ? p.sonGun : null, tamamBugun: bugunTamam(p, bk), kayip: mod === "yasiyor" && !!p.kac && p.kac.durum === "kayip" && bk <= p.kac.son,
  };
}

/* ---------- hayvan sergisi: okuldaki sınıf hayvanlarının küçük özeti (okul başına TEK belge, sıralama ve puan yok) ---------- */
export const SERGI = { OMUR_MS: 30 * 60 * 1000, KISA_OMUR_MS: 2 * 60 * 1000, YENILE_MS: 5 * 60 * 1000, YAZ_ARA_MS: 60 * 60 * 1000, TAZE_MS: 7 * 864e5 };
export const evreAdi = e => (EVRELER[Math.max(0, Math.min(EVRELER.length - 1, e | 0))] || {}).ad || "";
const GIYSI_TUM = new Set([...KATALOG.map(k => k.id), ...Object.values(GIYSILER).flat().map(g => g.id)]);
// Sınıfın özeti (yalnızca yaşayan hayvan): { ad: "9-A", tur, hy: hayvanın adı, evre 0-4, giy: [kıyafet kimlikleri] }
export function sergiOzet(c, gun) {
  const d = petDurum(c); if (!d.var || d.mod !== "yasiyor" || !d.tur) return null;
  const sid = String(c.sinifId || ""), i = sid.indexOf("_"), ad = (i >= 0 ? sid.slice(i + 1) : sid).slice(0, 24); if (!ad) return null;
  return { ad, tur: d.tur.id, hy: String(d.ad || "").slice(0, 20), evre: d.evre, giy: d.evre >= 1 ? Object.values(giyilenler(c, gun)).map(g => g.id).slice(0, 4) : [] };
}
export const sergiImza = o => o ? [o.ad, o.tur, o.hy, o.evre, (o.giy || []).join(",")].join("|") : "";
// Belgeden gelen ham veriyi güvenli listeye çevirir (bilinmeyen tür/evre/kıyafet atılır)
export function sergiListe(s, benId) {
  const out = [];
  Object.entries(s || {}).forEach(([id, o]) => {
    if (!o || typeof o !== "object") return;
    const ev = o.evre, ad = String(o.ad || "").slice(0, 24);
    if (!HAYVANLAR.some(h => h.id === o.tur) || !Number.isInteger(ev) || ev < 0 || ev > 4 || !ad) return;
    out.push({ id, ad, tur: o.tur, hy: String(o.hy || "").slice(0, 20), evre: ev, giy: Array.isArray(o.giy) ? o.giy.filter(g => GIYSI_TUM.has(g)).slice(0, 4) : [], ben: id === benId, seviye: ad.split("-")[0] });
  });
  return out;
}
// Seviyeye göre gruplar; sıra yalnızca sayı/ad sırası (başarıya göre değil)
export function sergiGrupla(liste) {
  const g = {}; liste.forEach(x => { (g[x.seviye] = g[x.seviye] || []).push(x); });
  const sayi = v => (/^\d+$/.test(v) ? +v : 1e6);
  return Object.keys(g).sort((a, b) => sayi(a) - sayi(b) || a.localeCompare(b, "tr")).map(sv => ({ seviye: sv, sinifler: g[sv].sort((a, b) => a.ad.localeCompare(b.ad, "tr", { numeric: true })) }));
}

/* ---------- kaçan hayvan: haftada bir kaçar, sınıf sıralı sorularla geri getirir ----------
   Hafta başına bir kaçış (Pzt/Sal/Çar'dan biri, sınıfa özel sabit gün). Hayvan 3 okul günü içinde (başladığı gün + 2) geri getirilmezse
   kendi döner ama aç ve yorgundur: sınıftaki herkesten 1 mama düşer (herkes kendi çantasından, kendi `env.cz` kaydıyla bir kez).
   Quiz: adım sayısı kadar soru (sınıf büyüklüğüne göre 2-5), her öğrencinin YALNIZ BİR sırası var; doğru cevap bir adım ilerletir,
   yanlış cevap sadece o kişinin sırasını harcar (kimin yanlış yaptığı hiçbir yerde gösterilmez). Böylece herkes katılır, kimse tek başına çözemez.
   Hayvan kayıpken bakım gerekmez (gunuKapat o günleri atlar). */
export const haftaBasi = k => gunEkle(k, -((tarih(k).getDay() + 6) % 7));   // o haftanın Pazartesi'si
export const okulGunuMu = k => !haftaSonu(tarih(k));
export function okulGunuEkle(k, n) { let d = k, say = 0; while (say < n) { d = gunEkle(d, 1); if (okulGunuMu(d)) say++; } return d; }
export const kacGunu = (c, hk) => gunEkle(hk, hash((c.id || "") + ":kac:" + hk) % 3);   // Pazartesi, Salı ya da Çarşamba
export const kacAdimSayisi = n => Math.max(2, Math.min(SABIT.KAC_ADIM, Math.round((n || 0) / 2)));
export const kacHikayeNo = (c, k, n = 6) => hash((c.id || "") + ":hik:" + (k && k.id)) % n;
// O gün hayvan evde değil mi? (süren ya da bitmiş aramanın gün aralığı)
export function kayipGunu(pet, d) {
  const k = pet && pet.kac; if (!k || !k.basla) return false;
  const bitis = k.durum === "kayip" ? k.son : (k.bitis || k.basla); return k.basla <= d && d <= bitis;
}
// Bu hafta kaçış başlamalı mı? Evet ise yazılacak yama, hayır ise null. Yalnızca yaşayan, yumurtadan çıkmış hayvan; okul günü; sınıfta en az 2 öğrenci.
export function kacBaslatYama(c, simdi = new Date()) {
  if (!SABIT.KAC_ACIK) return null;
  const p = c && c.pet; if (!p || !p.tur || p.olum || evreOf(p.gelisim) < 1) return null;
  const bk = gunAnahtar(simdi); if (!okulGunuMu(bk) || tatilde(p, bk)) return null;
  const D = kacGunu(c, haftaBasi(bk)); if (bk < D) return null;
  if (p.kac && (p.kac.id >= D || p.kac.durum === "kayip")) return null;   // bu hafta zaten oldu ya da sürüyor
  const n = ogrenciListe(c).length; if (n < 2) return null;
  return { "pet.kac": { id: D, basla: bk, son: okulGunuEkle(bk, SABIT.KAC_SURE_GUN), durum: "kayip", adim: 0, top: kacAdimSayisi(n), yanlis: 0, kim: {} } };
}
// Süre dolduysa: hayvan kendi döner (durum "kayboldu"), herkesten mama düşecek
export function kacSureYama(c, simdi = new Date()) {
  const k = c && c.pet && c.pet.kac; if (!k || k.durum !== "kayip" || gunAnahtar(simdi) <= k.son) return null;
  return { "pet.kac.durum": "kayboldu", "pet.kac.bitis": k.son };
}
// Bu aramanın sorusu (sınıfa ve aramaya özel sabit seçim; kategori başına en çok 2; seçenek sırası da sınıfa özel karışık)
export function kacSorulari(c, kac) {
  const tohum = (c.id || "") + "|" + kac.id, sira = SORULAR.slice().sort((a, b) => hash(tohum + a.id) - hash(tohum + b.id) || (a.id < b.id ? -1 : 1)), sec = [], say = {};
  for (const q of sira) { if (sec.length >= kac.top) break; if ((say[q.k] || 0) >= 2) continue; say[q.k] = (say[q.k] || 0) + 1; sec.push(q); }
  for (const q of sira) { if (sec.length >= kac.top) break; if (!sec.includes(q)) sec.push(q); }
  return sec.map(q => { const ix = q.o.map((_, i) => i).sort((a, b) => hash(tohum + q.id + ":" + a) - hash(tohum + q.id + ":" + b) || a - b); return { id: q.id, k: q.k, s: q.s, o: ix.map(i => q.o[i]), d: ix.indexOf(q.d) }; });
}
export const kacSorusu = (c, kac, adim) => kacSorulari(c, kac)[adim] || null;
// Bir cevap: { hata } | { eski: true } (araya başkası girdi, sıra harcanmaz) | { yama, dogru, bitti }
export function kacCevapla(c, uid, secim, beklenenAdim, simdi = new Date()) {
  const k = c && c.pet && c.pet.kac, bk = gunAnahtar(simdi);
  if (!k || k.durum !== "kayip") return { hata: "Hayvan şu an kayıp değil." };
  if (!ogrenciListe(c).includes(uid)) return { hata: "Soruları öğrenciler cevaplar." };
  if (bk > k.son) return { hata: "Arama süresi doldu." };
  if ((k.kim || {})[uid]) return { hata: "Bu aramada senin sıran bitti. Arkadaşların devam edecek." };
  const adim = k.adim || 0; if (adim !== beklenenAdim) return { eski: true };
  const q = kacSorusu(c, k, adim); if (!q || !Number.isInteger(secim) || secim < 0 || secim >= q.o.length) return { hata: "Geçersiz cevap." };
  const dogru = secim === q.d, yama = { ["pet.kac.kim." + uid]: 1 };
  if (dogru) { yama["pet.kac.adim"] = adim + 1; if (adim + 1 >= k.top) { yama["pet.kac.durum"] = "dondu"; yama["pet.kac.bitis"] = bk; } } else yama["pet.kac.yanlis"] = (k.yanlis || 0) + 1;
  return { yama, dogru, bitti: dogru && adim + 1 >= k.top };
}
// Ekranın tek kaynağı
export function kacDurum(c, uid, simdi = new Date()) {
  const k = c && c.pet && c.pet.kac; if (!k) return null;
  const bk = gunAnahtar(simdi), ogr = ogrenciListe(c), kim = k.kim || {}, kayip = k.durum === "kayip" && bk <= k.son, adim = k.adim || 0;
  let kalanGun = 0; if (kayip) for (let d = bk; d <= k.son; d = gunEkle(d, 1)) if (okulGunuMu(d)) kalanGun++;
  return { id: k.id, durum: k.durum, kayip, sureDoldu: k.durum === "kayip" && bk > k.son, adim, top: k.top || 0, yanlis: k.yanlis || 0, son: k.son, kalanGun, katilan: Object.keys(kim).length,
    benHakkim: kayip && ogr.includes(uid) && !kim[uid], benYaptim: !!kim[uid], soru: kayip ? kacSorusu(c, k, adim) : null, hikaye: kacHikayeNo(c, k) };
}
// Süre dolup hayvan kendi dönmüşse ve bu kişi cezayı henüz ödemediyse true (env.cz = en son ödenen kaçış kimliği)
export const kacCezaBorcu = (c, cz) => { const k = c && c.pet && c.pet.kac; return !!k && k.durum === "kayboldu" && String(cz || "") !== k.id; };
