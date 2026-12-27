// Sınıf evcil hayvanı: Firestore işlemleri. Mantık petmantik.js içinde; çizim ve sahne ayrı dosyada (4c).
// Okuma maliyeti: hiçbir yeni dinleyici yok. Durum zaten dinlenen sınıf sohbet belgesinde (`pet`) durur.
import { db } from "./firebase.js";
import { doc, runTransaction, updateDoc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { env, envYama } from "./ayar.js";
import { SABIT, HAYVANLAR, gunAnahtar, gunEkle, gerekSayisi, ogrenciListe, siraListesi, isimTemizle, oyKarari, bugunGorevler, yeniPet, gunuKapat, otoSecim, dondurulabilir, camurDurumu, camurAdimim, KATALOG_ID, alimDurumu, giyOyAyir, giyOyYaz, SERGI, sergiOzet, sergiImza, kacBaslatYama, kacSureYama, kacCevapla, kacCezaBorcu, tatilde, bugunTamam } from "./petmantik.js";

const ref = id => doc(db, "sohbetler", id);
const bugun = () => gunAnahtar(new Date());

// Tek belgede okuyup-yaz (aynı anda iki öğrenci kapanış yapmasın diye işlem içinde)
async function islem(id, fn) {
  return runTransaction(db, async tx => {
    const s = await tx.get(ref(id)); if (!s.exists()) return null;
    const yama = fn({ id, ...s.data() }); if (yama) tx.update(ref(id), yama); return yama || null;
  });
}

// Sınıf sohbeti açılınca çağrılır. Yerel kontrollerle başlar: gerek yoksa hiçbir okuma/yazma yapılmaz.
export async function petBakim(c, uid = null) {
  if (!c || c.tur !== "sinif" || c.kapali) return null;
  const p = c.pet, now = Date.now();
  if (uid) kacCezaOde(c, uid).catch(() => {});   // hayvan kendi dönmüşse bu kişi cezasını (kendi çantasından, bir kez) öder
  if (!p) return petKur(c.id);
  if (!p.tur && !p.olum && p.secimSon && now > p.secimSon + 3000) return petOtoSec(c.id);
  if (p.tur && !p.olum && (p.sonGun || "") < gunEkle(bugun(), -1)) return gunuKapatIsle(c.id);
  if (p.tur && !p.olum && (kacSureYama(c) || kacBaslatYama(c))) return kacKontrolIsle(c.id);   // süre doldu ya da bu hafta kaçma günü geldi
  if (p.tur && !p.olum && alimDurumu(c).alinacak) return dolapAl(c.id);   // oy yetti, yıldız yetti: sınıf adına al
  return null;
}
export const petKur = id => islem(id, c => c.tur !== "sinif" || c.pet ? null : { pet: yeniPet(Date.now(), 1) });
// Süre dolunca: en çok oy alan hayvan ve isim (oy yoksa sabit rastgele). Kuralda da süre kontrol edilir.
export const petOtoSec = id => islem(id, c => { const p = c.pet; if (!p || p.tur || p.olum || Date.now() <= (p.secimSon || 0) + 3000) return null; const k = oyKarari(c); return { "pet.tur": k.tur, "pet.ad": isimTemizle(k.ad), "pet.secildi": Date.now(), "pet.sonGun": bugun() }; });
export const gunuKapatIsle = id => islem(id, c => { const p = c.pet; if (!p) return null; const r = gunuKapat(p, bugun(), gerekSayisi(ogrenciListe(c).length), c, Date.now()); return r ? r.yama : null; });
// Hayvan yıldıza dönünce sınıf yeni bir yumurta alır (yeni seri, yeni hayvan)
export const yeniYumurta = id => islem(id, c => c.pet && c.pet.olum ? { pet: yeniPet(Date.now(), (c.pet.seriNo || 1) + 1, { puan: c.pet.puan, harc: c.pet.harc, dolap: c.pet.dolap }) } : null);   // yıldız ve dolap sınıfta kalır

// İlk seçim (3 gün içinde) ve tek seferlik değiştirme (mama ister)
export async function petSec(id, tur, ad, uid, degistir = false) {
  if (!HAYVANLAR.some(h => h.id === tur)) throw new Error("Bilinmeyen hayvan.");
  ad = String(ad || "").trim().slice(0, 20); if (!ad) throw new Error("Hayvanına bir isim ver.");
  if (degistir && env().mama < SABIT.DEGISTIR_MAMA) throw new Error("Hayvanı değiştirmek için " + SABIT.DEGISTIR_MAMA + " mama gerekir.");
  const s = await islem(id, c => {
    const p = c.pet; if (!p || p.olum) throw new Error("Şu an hayvan yok.");
    if (degistir) { if (!p.tur) throw new Error("Önce hayvanı seç."); if (p.degisti) throw new Error("Hayvan zaten bir kez değiştirildi."); return { "pet.tur": tur, "pet.ad": ad, "pet.degisti": true }; }
    throw new Error("İlk seçim oylamayla yapılır. Süre dolunca en çok oy alan hayvan gelir.");
  });
  if (degistir && s) await envYama(uid, { mama: -SABIT.DEGISTIR_MAMA });
  return s;
}

// Besleme / su / temizlik: yalnızca kendi anahtarına yazılır (kurallar da böyle ister). Liste en fazla 14 kayıt.
async function kendiListeye(c, alan, kayit, uid) {
  const l = ((c.pet && c.pet[alan]) || {})[uid] || []; if (l.includes(kayit)) return false;
  await updateDoc(ref(c.id), { ["pet." + alan + "." + uid]: [...l.slice(-13), kayit] }); return true;
}
export async function besle(c, tur, uid, saat = new Date().getHours()) {   // tur: "m" (mama) | "s" (su)
  const p = c.pet; if (!p || !p.tur || p.olum) throw new Error("Hayvan şu an beslenemez.");
  if (kayipMi(c)) throw new Error("Hayvan şu an sınıfta değil. Önce onu bulun.");
  if (tatilde(p, bugun())) throw new Error((p.ad || "Hayvanınız") + " tatilde, şimdilik bakım gerekmiyor.");
  if (bugunTamam(p, bugun())) throw new Error("Bugünkü bakım tamam. Mama ve suyunu yarına sakla.");
  // Önce o gün sırası gelen arkadaşlar beslesin; saat 12'den sonra herkes katılabilir
  if (ogrenciListe(c).includes(uid) && saat < SABIT.SIRA_SAATI && !siraListesi(c, bugun()).includes(uid)) throw new Error("Önce sırası gelen arkadaşların besleme şansı. Saat " + SABIT.SIRA_SAATI + "'den sonra sen de katılabilirsin.");
  if (((p.bes || {})[uid] || []).includes(bugun() + tur)) return { zatenVar: true };   // bugün zaten verdiyse çantaya bakma
  const k = tur === "m" ? "mama" : "su"; if (env()[k] < 1) throw new Error("Önce " + k + " kazanmalısın. Görevleri tamamlayınca kazanırsın.");
  const yazildi = await kendiListeye(c, "bes", bugun() + tur, uid);
  if (!yazildi) return { zatenVar: true };
  await envYama(uid, { [k]: -1 }); return { ok: true };
}
// Çamur temizliği iki adımdır: "a" (köpükle) sonra "b" (durula). Adım, sıra gelen ikiliye aittir; öğleden sonra herkes yardım edebilir.
export async function temizle(c, uid, saat = new Date().getHours()) {
  if (kayipMi(c)) throw new Error("Hayvan şu an sınıfta değil. Önce onu bulun.");
  const cm = camurDurumu(c, bugun(), saat); if (!cm.var) throw new Error("Bugün temizlenecek bir şey yok.");
  if (cm.temiz) throw new Error("Hayvan zaten tertemiz!");
  const adim = camurAdimim(cm, uid), ikilide = cm.a === uid || cm.b === uid;
  if (!adim) throw new Error(ikilide && !cm.adimA ? "Önce köpüklenmesi gerekiyor. Eşin başlayınca durulayabilirsin." : !cm.adimA ? "Köpükleme sırası ikilide. Öğleden sonra herkes yardım edebilir." : "Durulama sırası ikilide. Öğleden sonra herkes yardım edebilir.");
  const yazildi = await kendiListeye(c, "cam", bugun() + adim, uid);
  if (!yazildi) return { zatenVar: true, adim };
  await envYama(uid, { mama: SABIT.TEMIZLE_ODUL_MAMA }); return { ok: true, adim, bitti: adim === "b" };
}
export async function seriDondur(c, gun) {
  const k = dondurulabilir(c, gun); if (!k.ok) throw new Error(k.neden);
  await updateDoc(ref(c.id), { "pet.dondur": [...((c.pet && c.pet.dondur) || []).slice(-11), gun] }); return { ok: true };
}
// Günün ilk sınıf mesajı: 1 su kazandırır
export async function gunlukOdul(uid) {
  const bk = bugun(); if (env().odul === bk) return false;
  await envYama(uid, { su: SABIT.GUNLUK_ODUL_SU }, { odul: bk }); return true;
}

// İlk 3 gün: herkes oy verir, istediği kadar değiştirir (ücretsiz). Yalnızca kendi anahtarına yazar. Süre bitince en çok oy alan seçilir.
export async function oyVer(c, tur, ad, uid) {
  if (!HAYVANLAR.some(h => h.id === tur)) throw new Error("Bilinmeyen hayvan.");
  const p = c.pet; if (!p || p.tur || p.olum) throw new Error("Oylama sona erdi.");
  if (Date.now() > (p.secimSon || 0)) throw new Error("Oylama süresi doldu.");
  const deger = tur + "|" + isimTemizle(ad); if (((p.oy || {})[uid]) === deger) return { ayni: true };
  await updateDoc(ref(c.id), { ["pet.oy." + uid]: deger }); return { ok: true };
}

// Görev kanıtı gönderince mama kazan: aynı kanıt için bir kez (cihazda tutulan kısa liste + günlük çanta güncellemesi)
export async function gorevOdulu(uid, kanitId) {
  const k = "salvea_odul_k_" + uid; let liste = []; try { liste = JSON.parse(localStorage.getItem(k) || "[]"); } catch (_) {}
  if (liste.includes(kanitId)) return false;
  await envYama(uid, { mama: SABIT.GOREV_MAMA });
  try { localStorage.setItem(k, JSON.stringify([...liste.slice(-40), kanitId])); } catch (_) {} return true;
}

// Keşfet'i sonuna kadar gezen: günde 1 mama (uygulamada geçirilen zamanı artırır). Gün bilgisi çantada (kd) tutulur, cihaz değişse de bir kez.
export async function kesfetOdulu(uid) {
  const bk = bugun(); if (env().kd === bk) return false;
  await envYama(uid, { mama: SABIT.KESFET_MAMA }, { kd: bk }); return true;
}

/* ---------- dolap: oyla alım, oyla giydirme (sınıfın ortak yıldızı) ---------- */
// Alım oyu: yalnızca kendi anahtarına yazılır, istediğin kadar değiştirebilirsin
export async function alOyVer(c, uid, id) {   // id = null: oyunu geri al
  const p = c.pet; if (!p || !p.tur || p.olum) throw new Error("Şu an alışveriş yapılamaz.");
  if (id !== null) { if (!KATALOG_ID[id]) throw new Error("Bilinmeyen kıyafet."); if ((p.dolap || []).includes(id)) throw new Error("Bu kıyafet zaten dolapta."); }
  const yeni = id === null ? "" : id; if ((((p.alOy || {})[uid]) || "") === yeni) return { ayni: true };
  await updateDoc(ref(c.id), { ["pet.alOy." + uid]: yeni }); return { ok: true };
}
// Oy yarıya ulaştı ve yıldız yetiyorsa alır. İşlem içinde olduğu için iki kişi aynı anda bassa da bir kez harcanır.
export const dolapAl = id => islem(id, c => {
  const p = c.pet; if (!p || !p.tur || p.olum) return null;
  const a = alimDurumu(c); if (!a.alinacak) return null;
  return { "pet.dolap": [...(p.dolap || []), a.alinacak.id], "pet.harc": (p.harc || 0) + a.alinacak.fiyat };
});
// Giydirme oyu: secim = { bas: "hasir", yuz: "-" } (tire: çıkar). Yalnızca dolaptaki parçalar; kendi oyuna birleşir
export async function giyOyVer(c, uid, secim) {
  const p = c.pet; if (!p || !p.tur || p.olum) throw new Error("Şu an giydirilemez.");
  const sahip = p.dolap || [], b = giyOyAyir((p.giyOy || {})[uid]);   // değer null ise o yuvadaki oyun geri alınır
  Object.entries(secim || {}).forEach(([s, id]) => { if (id === null) delete b[s]; else if (id === "-" || sahip.includes(id)) Object.assign(b, giyOyAyir(giyOyYaz({ [s]: id }))); });
  const yeni = giyOyYaz(b);
  if (((p.giyOy || {})[uid] || "") === yeni) return { ayni: true };
  await updateDoc(ref(c.id), { ["pet.giyOy." + uid]: yeni }); return { ok: true };
}
export const giyOyuSifirla = (c, uid) => updateDoc(ref(c.id), { ["pet.giyOy." + uid]: "" });   // varsayılana dön (kendi oyunu geri çek)

/* ---------- hayvan sergisi: okul başına tek belge (sergi/{okulId}.s.{sinifId}), önbellekli okuma, seyrek yazma ---------- */
const lsOku = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (_) { return null; } };
const lsYaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
// Okuma: en fazla 30 dakikada bir sunucuya gider; "yenile" en az 5 dakika arayla. Belge tek, yani her gidiş 1 okuma.
export async function sergiOku(okulId, zorla = false) {   // zorla: true (en az 5 dk arayla) | "yeni" (önbelleği atla; kendi yazımımızdan sonra)
  const k = "salvea_sergi_" + okulId, o = lsOku(k), yas = o ? Date.now() - o.ts : Infinity;
  const omur = zorla === "yeni" ? 0 : zorla ? SERGI.YENILE_MS : (o && Object.keys(o.s || {}).length < 2 ? SERGI.KISA_OMUR_MS : SERGI.OMUR_MS);   // sergi neredeyse boşken boş sonuç uzun saklanmaz
  if (o && yas < omur) return { ts: o.ts, s: o.s || {}, onbellek: true };
  const sn = await getDoc(doc(db, "sergi", okulId)), s = sn.exists() ? (sn.data().s || {}) : {}, ts = Date.now();
  lsYaz(k, { ts, s }); return { ts, s, onbellek: false };
}
// Yazma: yalnızca öğrenci, yalnızca kendi sınıfının anahtarına; özet değişmediyse YAZMAZ (en fazla saatte 1, değişmese de haftada 1)
export async function sergiYaz(c, uid, rol, zorla = false) {   // zorla: sergide kendi sınıfım yoksa saat sınırını yok say
  if (rol !== "student" || !c || !c.okulId || !ogrenciListe(c).includes(uid)) return false;
  const o = sergiOzet(c, bugun()); if (!o) return false;
  const k = "salvea_sergi_y_" + c.id, son = lsOku(k), imza = sergiImza(o), simdi = Date.now();
  if (!zorla && son && ((son.i === imza && simdi - son.t < SERGI.TAZE_MS) || (son.i !== imza && simdi - son.t < SERGI.YAZ_ARA_MS))) return false;
  await setDoc(doc(db, "sergi", c.okulId), { s: { [c.sinifId]: { ...o, ts: simdi } } }, { merge: true });
  lsYaz(k, { i: imza, t: simdi }); return true;
}

/* ---------- kaçan hayvan ---------- */
// Tek işlemde: süre dolduysa "kayboldu", yoksa bu hafta kaçış başlamalıysa başlat (iki öğrenci aynı anda açsa da bir kez yazılır)
export const kacKontrolIsle = id => islem(id, c => kacSureYama(c) || kacBaslatYama(c) || null);
// Bir cevap: işlem içinde yeniden doğrulanır (araya başkası girdiyse sıra harcanmaz). Dönüş: { hata } | { eski } | { dogru, bitti }
export async function kacCevap(id, uid, secim, adim) {
  return runTransaction(db, async tx => {
    const s = await tx.get(ref(id)); if (!s.exists()) return { hata: "Sohbet bulunamadı." };
    const r = kacCevapla({ id, ...s.data() }, uid, secim, adim, new Date());
    if (!r.yama) return r; tx.update(ref(id), r.yama); return { dogru: r.dogru, bitti: r.bitti };
  });
}
// Ceza: hayvan kendi dönmüşse herkes kendi çantasından bir kez mama öder. `env.cz` ödenen son kaçışın kimliğidir; çantada mama yoksa borç kalmaz.
const cezaOdeniyor = new Set();   // aynı oturumda art arda gelen anlık görüntülerde iki kez düşmesin
export async function kacCezaOde(c, uid) {
  if (!uid || !ogrenciListe(c).includes(uid) || !kacCezaBorcu(c, env().cz)) return false;
  const k = uid + "|" + c.pet.kac.id; if (cezaOdeniyor.has(k)) return false; cezaOdeniyor.add(k);
  try { await envYama(uid, { mama: -SABIT.KAC_CEZA_MAMA }, { cz: c.pet.kac.id }); return true; } catch (e) { cezaOdeniyor.delete(k); throw e; }
}
// Hayvan kayıpken beslenemez, temizlenemez (evde yok)
const kayipMi = c => { const k = c.pet && c.pet.kac; return !!k && k.durum === "kayip" && bugun() <= k.son; };
