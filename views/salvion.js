// Görünüm: salvion (#/salvion ve eski #/etkinlik bağlantıları). Canlı bilgi yarışması.
// Mevcut "etkinlikler" kurallarının üstünde çalışır, kural değişikliği gerekmez:
//   etkinlikler/{id}               yarışma (sorular herkese açık, doğru cevaplar YOK)
//   etkinlikler/{id}/gizli/anahtar doğru şıklar ve açıklamalar (yalnız düzenleyen okur)
//   etkinlikler/{id}/durum/anlik   oyunun anlık hâli (düzenleyen yazar, herkes dinler)
//   etkinlikler/{id}/skor/anlik    puanlar (düzenleyen yazar)
//   etkinlikler/{id}/katilimcilar/{uid} ve yanitlar/{uid_soruNo}: oyuncu yazar
// Puanı düzenleyenin tarayıcısı hesaplar; süre sunucu saatiyle ölçülür (bas ve ts = serverTimestamp).
// Tüm metinler textContent ile yazılır (innerHTML'e veri girmez). Hafif DOM: tek soru ekranı, sürekli animasyon yok.
import { db } from "../firebase.js";
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, orderBy, limit, writeBatch, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { SORU_BANKASI, KONULAR, SEVIYELER } from "../soru-bankasi.js";
import { SABLONLAR } from "../salvion-sablon.js";
import { ISIMLER } from "../veri.js";
import { bildir } from "../push.js";
// Ses dosyası sitede yoksa oyun yine de çalışır (yalnız ses olmaz)
const Ses = await import("../salvion-ses.js").catch(e => { console.warn("Salvion sesi yüklenemedi (salvion-ses.js sitede var mı?):", e.message); const yok = () => {}; return { ac: yok, efekt: yok, muzik: yok, dur: yok, modSonraki: () => "kapali", modKisa: () => "Ses: yok", modAdi: () => "Ses: yok", mod: () => "kapali" }; });

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Salvion</b><span id="svSub"></span></div></header><div class="sv" id="sv"></div>`;
export const max = "760px";

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const ms = t => (t && t.toMillis ? t.toMillis() : 0);
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sk = m => m.sinif + "-" + m.sube;
const HARF = ["A", "B", "C", "D"];
const dugme = (x, fn, c = "btn sm") => { const b = el("button", c, x); b.type = "button"; b.onclick = fn; return b; };
const hafif = () => { try { return localStorage.getItem("salvion_hafif") === "1" || !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (_) { return false; } };
const NS = "http://www.w3.org/2000/svg";
const ikon = (d, boy = 26) => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", boy); s.setAttribute("height", boy); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "1.8"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); s.append(p); return s; };
const nokta = (x, y) => "M" + x + " " + y + "m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0";
const IK = {
  banka: "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4ZM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6Z",
  eglence: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01",
  uzay: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.4 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z",
  hayvan: "M12 12.5c-2.3 0-4.3 1.9-4.3 4 0 1.6 1.4 2.5 4.3 2.5s4.3-.9 4.3-2.5c0-2.1-2-4-4.3-4Z" + nokta(5.6, 10.2) + nokta(9.4, 6.6) + nokta(14.6, 6.6) + nokta(18.4, 10.2),
  ingilizce: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  genel: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z",
  sosyal: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a2.5 2.5 0 1 0 0-5M17.5 14.2c2 .4 3.5 2.4 3.5 4.8",
  karisik: "M3 7h4c3 0 5 10 9 10h5M3 17h4c1.5 0 2.7-1.5 3.8-3.4M21 17l-3-3m3 3-3 3M21 7h-5c-1.8 0-3 1.2-4 2.6M21 7l-3-3m3 3-3 3",
  kupa: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"
};
const DH = { mat: 210, geo: 265, edb: 335, tar: 28, cog: 150, fen: 188 };
const logo = c => { const i = el("img", "sv-logo " + (c || "")); i.src = "salvion-logo.png"; i.alt = "Salvion"; i.decoding = "async"; return i; };
function sayac(kap, hedef, on = "", son = "") {
  if (hafif()) { kap.textContent = on + hedef + son; return; }
  const t0 = performance.now(), D = 800, f = t => { if (!kap.isConnected) return; const k = Math.min(1, (t - t0) / D); kap.textContent = on + Math.round(hedef * (1 - Math.pow(1 - k, 3))) + son; if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
function konfeti() {
  if (hafif()) return; const k = el("div", "sv-konfeti"); k.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 24; i++) { const x = el("i"); x.style.cssText = "left:" + Math.round(Math.random() * 100) + "%;--r:" + Math.round(Math.random() * 540) + "deg;--x:" + Math.round(Math.random() * 120 - 60) + "px;animation-delay:" + Math.round(Math.random() * 400) + "ms;background:hsl(" + Math.round(Math.random() * 360) + " 70% 55%)"; k.append(x); }
  document.body.append(k); setTimeout(() => k.remove(), 2600);
}
const titret = p => { try { if (!hafif() && navigator.vibrate) navigator.vibrate(p); } catch (_) {} };
/* Soru türleri: sec (çoktan seçmeli, doğru/yanlış, emoji), anket (puansız), yaz (yazarak cevap), sira (sıralama) */
export const tipOf = q => q.tur === "anket" || q.tur === "yaz" || q.tur === "sira" ? q.tur : "sec";
const kat = x => String(x || "").toLocaleLowerCase("tr").replace(/[çğıöşü]/g, c => ({ "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u" }[c])).replace(/[^a-z0-9]+/g, "");
export const eslesir = (y, anah) => { const k = kat(y); return !!k && String(anah).split("|").some(a => kat(a) === k); };
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const sezonKod = (kaydir = 0) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + kaydir); return d.toISOString().slice(0, 7); };
const sezonAd = kod => AYLAR[+kod.slice(5, 7) - 1] + " Ligi";
/* Yarışma + gizli anahtar + oda belgelerini yazar (liste ekranı ve şablon kitaplığı kullanır). sorular: t alanı dahil, cevapsız. */
export async function etkinlikKaydet(me, o) {
  const ek = doc(collection(db, "etkinlikler"));
  await setDoc(ek, { okulId: me.okulId, olusturan: me.uid, olusturanAd: (me.ad + " " + (me.soyad || "")).trim().slice(0, 80), baslik: o.baslik, aciklama: (o.aciklama || "").slice(0, 300), tur: "quiz", stil: "salvion", baslangic: Date.now(), durum: "planli", kapsam: o.kapsam, siniflar: o.kapsam === "siniflar" ? o.siniflar : [], takimli: !!o.takimli, takimBoyut: 4, sorular: o.sorular, onayGerekli: false, ts: serverTimestamp() });
  await setDoc(doc(db, "etkinlikler", ek.id, "gizli", "anahtar"), { d: o.d, a: o.a });
  await setDoc(doc(db, "etkinlikler", ek.id, "durum", "anlik"), { durum: "bekleme", soruNo: -1, sayac: {}, toplam: 0, ts: serverTimestamp() });
  await setDoc(doc(db, "etkinlikler", ek.id, "skor", "anlik"), { p: {}, no: -1 });
  return ek.id;
}
function ilk3(L, benimMi, yaz) {
  const o = el("ol", "sv-top"), mx = Math.max(1, ...L.map(x => x.p)), ben = L.findIndex(benimMi), g = L.slice(0, 3).map((x, i) => [x, i]);
  if (ben >= 3) g.push([L[ben], ben]);
  g.forEach(([x, i]) => { const li = yaz(x, i); if (benimMi(x)) li.classList.add("ben"); const b = el("i", "sv-cb"); b.style.setProperty("--w", Math.max(6, Math.round(100 * x.p / mx)) + "%"); li.prepend(b); o.append(li); });
  return o;
}
/* Yarışmayı ve alt belgelerini siler (yalnız düzenleyen/yönetici). Cevaplar 10'arlı gruplarla silinir. */
export async function etkinlikSil(id) {
  const grup = async alt => { try { const sn = await getDocs(collection(db, "etkinlikler", id, alt)); for (let i = 0; i < sn.docs.length; i += 10) { const b = writeBatch(db); sn.docs.slice(i, i + 10).forEach(d => b.delete(doc(db, "etkinlikler", id, alt, d.id))); await b.commit(); } } catch (_) {} };
  await grup("yanitlar"); await grup("katilimcilar");
  for (const [k, dd] of [["gizli", "anahtar"], ["durum", "anlik"], ["skor", "anlik"]]) await deleteDoc(doc(db, "etkinlikler", id, k, dd)).catch(() => {});
  await deleteDoc(doc(db, "etkinlikler", id));
}
let _g = null;
async function gorselCiz(kap, gs) { try { _g = _g || import("../gorsel.js"); const m = await _g; const svg = await m.gorselOlustur(JSON.parse(gs)); if (kap.isConnected) kap.replaceChildren(svg); } catch (_) { kap.remove(); } }

export default async function mount(ctx) {
  const me = ctx.me, root = ctx.$("sv"), yonetici = me.role === "teacher" || me.admin === true, yazar = (me.role === "teacher" || me.admin === true) || me.salvionYetki === true, id = ctx.query.get("id");
  ctx.$("svSub").textContent = (me.okul ? me.okul + " · " : "") + "Salvea'nın yarışma salonu";
  const toast = m => { const t = el("div", "sv-toast", m); t.setAttribute("role", "status"); root.append(t); setTimeout(() => t.remove(), 4000); };
  const sesAc = () => Ses.ac(); document.addEventListener("pointerdown", sesAc, true); ctx.leave(() => { document.removeEventListener("pointerdown", sesAc, true); Ses.dur(); });
  const hata = e => root.replaceChildren(el("div", "empty", "Bir sorun oluştu. (" + ((e && (e.code || e.message)) || e) + ")"));

  // ===================================================================== LİSTE
  function liste() {
    const kap = el("div", "sv-liste"), hero = el("section", "sv-hero"), bar = el("div", "sv-barust"), ligK = el("section", "sv-lig"), gecK = el("section", "sv-gecmis");
    const oz = el("div", "sv-ozellik"); ["Canlı yarış", "Sınıf ligi", "Herkese yer var"].forEach(x => oz.append(el("span", "", x)));
    hero.append(logo("sv-logo-b"), el("p", "sv-slogan", "Salvea'nın yarışma salonu"), el("p", "", "Herkes kendi cihazından katılır, puanlar sınıfına yazılır. Doğruluk, hızdan daha çok puan getirir; kimse dışarıda kalmaz."), oz);
    if (yonetici) bar.append(dugme("Yeni yarışma", olustur));
    if (yazar) bar.append(dugme("Şablon kitaplığı", () => ctx.go("sablon"), "btn sm ghost"));
    bar.append(dugme("Yenile", yukle, "btn sm ghost"));
    const ef = dugme(hafif() ? "Efektler: kapalı" : "Efektler: açık", () => { try { localStorage.setItem("salvion_hafif", hafif() ? "0" : "1"); } catch (_) {} ef.textContent = hafif() ? "Efektler: kapalı" : "Efektler: açık"; }, "btn sm ghost");
    const sb = dugme(Ses.modKisa(), () => { Ses.modSonraki(); sb.textContent = Ses.modKisa(); }, "btn sm ghost"); bar.append(ef, sb);
    root.replaceChildren(hero, bar, kap, ligK, gecK);
    ctx.every(() => { if (!document.hidden) yukle(); }, 45000);
    ligYukle(); gecmisYukle();
    return yukle();
    async function yukle() {
      if (!me.okulId) return kap.replaceChildren(el("div", "empty", "Okul bilgin bulunamadı."));
      const c = collection(db, "etkinlikler"), A = where("okulId", "==", me.okulId), B = where("durum", "in", ["planli", "canli"]);
      const sor = yonetici ? [query(c, A, B)] : [query(c, A, B, where("kapsam", "==", "okul")), query(c, A, B, where("siniflar", "array-contains", sk(me)))];
      let h1 = null; const r = (await Promise.all(sor.map(q => getDocs(q).catch(e => { h1 = e; return null; })))).filter(Boolean);
      if (!r.length) return kap.replaceChildren(el("div", "empty", "Yarışmalar okunamadı: " + (h1.code || h1.message))); if (h1) console.warn("Salvion listesi kısmen okunamadı:", h1.message);
      const m = new Map(); r.forEach(s => s.forEach(d => m.set(d.id, { id: d.id, ...d.data() })));
      const L = [...m.values()].filter(e => e.stil === "salvion").sort((a, b) => (b.durum === "canli") - (a.durum === "canli") || (b.baslangic || 0) - (a.baslangic || 0));
      kap.replaceChildren(...(L.length ? L.map(kart) : [el("div", "empty", yazar ? "Açık yarışma yok. Yeni yarışma ya da şablon kitaplığıyla başlayabilirsin." : "Şu an açık bir yarışma yok. Öğretmenin başlattığında burada ve bildirim olarak göreceksin.")]));
    }
    function kart(e) {
      const k = el("article", "sv-kart"), canli = e.durum === "canli", r = el("div", "sv-satir");
      r.append(el("b", "", e.baslik), el("span", "sv-rozet" + (canli ? " canli" : ""), canli ? "Canlı" : "Planlı"));
      k.append(r, el("small", "", (e.sorular || []).length + " soru · " + (e.kapsam === "okul" ? "Tüm okul" : (e.siniflar || []).join(", ")) + (e.takimli ? " · Takımlı" : "") + " · " + (e.olusturanAd || "")));
      const a = el("a", "btn sm fcta", e.olusturan === me.uid ? "Yönet" : canli ? "Katıl" : "Bekle"); a.href = "#/salvion?id=" + encodeURIComponent(e.id); a.style.textDecoration = "none"; k.append(a);
      return k;
    }
    async function ligYukle() {
      if (!me.okulId) return;
      const oku = async k => { try { const s = await getDoc(doc(db, "salvionLig", me.okulId + "_" + k)); return s.exists() ? s.data() : null; } catch (_) { return null; } };
      const [bu, onceki] = await Promise.all([oku(sezonKod()), oku(sezonKod(-1))]);
      ligK.replaceChildren(el("h3", "", sezonAd(sezonKod())));
      const L = Object.entries((bu && bu.siniflar) || {}).map(([k, v]) => ({ k, p: v.p || 0, m: v.m || 0 })).sort((a, b) => b.p - a.p);
      if (!L.length) ligK.append(el("p", "sv-not", "Bu ay henüz sayılan bir maç yok. İlk maçtan sonra sınıf sıralaması burada belirir."));
      else {
        ligK.append(ilk3(L, x => x.k === sk(me), (x, i) => { const li = el("li"); li.append(el("b", "", (i + 1) + ". " + x.k), el("small", "", x.m + " maç"), el("span", "", x.p + " puan")); return li; }));
        const son = ((bu && bu.sonuclar) || []).slice(-3).reverse(); if (son.length) { const o = el("div", "sv-sonmac"); son.forEach(x => o.append(el("small", "", x.baslik + (x.ilk && x.ilk[0] ? " · 1. " + x.ilk[0].k : "")))); ligK.append(o); }
      }
      if (onceki && onceki.sampiyon) ligK.append(el("p", "sv-sampiyon", "Geçen ayın şampiyonu: " + onceki.sampiyon.k + " · " + onceki.sampiyon.p + " puan"));
    }
    async function gecmisYukle() {
      if (!me.okulId) return;
      const gAnahtar = "salvion_gizli_" + me.uid, gizli = () => { try { return new Set(JSON.parse(localStorage.getItem(gAnahtar) || "[]")); } catch (_) { return new Set(); } };
      const gizle = ids => { try { const g = gizli(); ids.forEach(x => g.add(x)); localStorage.setItem(gAnahtar, JSON.stringify([...g].slice(-200))); } catch (_) {} };
      const benimki = e => e.olusturan === me.uid || me.admin === true;
      const c = collection(db, "etkinlikler"), A = where("okulId", "==", me.okulId), B = where("durum", "==", "bitti"), O = orderBy("baslangic", "desc"), Lm = limit(12);
      const sor = yonetici ? [query(c, A, B, O, Lm)] : [query(c, A, B, where("kapsam", "==", "okul"), O, Lm), query(c, A, B, where("siniflar", "array-contains", sk(me)), O, Lm)];
      const r = (await Promise.all(sor.map(q => getDocs(q).catch(e => { console.warn("Salvion geçmişi için Firestore dizini gerekebilir:", e.message); return null; })))).filter(Boolean);
      const m = new Map(); r.forEach(sn => sn.forEach(d => m.set(d.id, { id: d.id, ...d.data() })));
      const L = [...m.values()].filter(e => e.stil === "salvion" && !gizli().has(e.id)).sort((a, b) => (b.baslangic || 0) - (a.baslangic || 0)).slice(0, 8);
      if (!L.length) return gecK.replaceChildren();
      const temizle = dugme("Listeyi temizle", async () => {
        if (!confirm("Bu liste temizlensin mi? Kendi düzenlediğin yarışmalar silinir, diğerleri yalnızca senin listenden kaldırılır.")) return;
        temizle.disabled = true; const gizlenecek = [];
        for (const e of L) { if (benimki(e)) { try { await etkinlikSil(e.id); } catch (_) { gizlenecek.push(e.id); } } else gizlenecek.push(e.id); }
        gizle(gizlenecek); gecmisYukle();
      }, "btn sm ghost");
      const baslik = el("div", "sv-satir"); baslik.append(el("h3", "", "Son sonuçlar"), temizle);
      gecK.replaceChildren(baslik, ...L.map(e => {
        const satir = el("div", "sv-gecsatir"), k = el("a", "sv-gec"), sil = dugme("×", async () => {
          if (benimki(e)) { if (!confirm("“" + e.baslik + "” ve sonuçları herkes için silinsin mi?")) return; try { await etkinlikSil(e.id); } catch (x) { return toast("Silinemedi: " + (x.code || x.message)); } }
          else gizle([e.id]); satir.remove(); if (!gecK.querySelector(".sv-gecsatir")) gecK.replaceChildren();
        }, "sv-x"); sil.setAttribute("aria-label", benimki(e) ? "Yarışmayı sil" : "Listeden kaldır"); sil.title = benimki(e) ? "Sil" : "Listeden kaldır";
        k.href = "#/salvion?id=" + encodeURIComponent(e.id); k.append(el("b", "", e.baslik), el("small", "", new Date(e.baslangic).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + " · " + (e.sorular || []).length + " soru"));
        satir.append(k, sil); return satir;
      }));
    }
  }

  // ===================================================================== OLUŞTUR
  async function olustur() {
    if (!me.okulId) return toast("Okul bilgin bulunamadı.");
    const F = { baslik: "", tema: "banka", dersler: new Set(Object.keys(KONULAR)), sv: 0, adet: 10, sure: 20, kapsam: "okul", sec: new Set(), takimli: false, secili: [], bekle: false };
    let siniflar = []; try { siniflar = (await getDocs(query(collection(db, "siniflar"), where("okulId", "==", me.okulId)))).docs.map(d => sk(d.data())).sort((a, b) => a.localeCompare(b, "tr")); } catch (_) {}
    let K = {}; try { const sn = await getDoc(doc(db, "salvionKullanim", me.okulId)); if (sn.exists()) K = sn.data().ids || {}; } catch (_) {}
    const DERS = { ...KONULAR };
    const TEMA = [["banka", { ad: "Okul dersleri", h: 150, ik: "banka", ac: "Matematik, geometri, edebiyat, tarih, coğrafya, fen" }], ...["sosyal", "ingilizce", "genel", "eglence", "uzay", "hayvan"].map(k => [k, SABLONLAR[k]]), ["karisik", { ad: "Karışık", h: 95, ik: "karisik", ac: "Her konudan bir tutam" }]];
    const tumTema = () => Object.values(SABLONLAR).flatMap(t => t.sorular), HQ = {}; Object.values(SABLONLAR).forEach(t => t.sorular.forEach(q => { HQ[q.id] = t.h; }));
    const renk = q => q.k ? DH[q.k] : HQ[q.id] || 150, temaAd = () => TEMA.find(t => t[0] === F.tema)[1].ad;
    const havuz = () => F.tema === "banka" ? SORU_BANKASI.filter(q => F.dersler.has(q.k) && (!F.sv || q.sv === F.sv)) : F.tema === "karisik" ? [...SORU_BANKASI, ...tumTema()] : SABLONLAR[F.tema].sorular;
    const sayiTema = k => k === "banka" ? SORU_BANKASI.length : k === "karisik" ? SORU_BANKASI.length + tumTema().length : SABLONLAR[k].sorular.length;
    // Her yarışmada yepyeni sorular: okulda daha önce sorulmamışlar önce gelir; yetmezse en eski sorulanlar tekrar kullanılır.
    const sec = () => { const h = havuz(), taze = karistir(h.filter(q => !K[q.id])), eski = h.filter(q => K[q.id]).sort((a, b) => K[a.id] - K[b.id]); F.secili = [...taze, ...eski].slice(0, F.adet); };
    sec(); ciz();
    function ciz() {
      const f = el("div", "sv-form anim");
      const ba = (n, t, ...c) => { const b = el("section", "sv-adim"), h = el("h3"); h.append(el("span", "sv-no", String(n)), document.createTextNode(t)); b.append(h, ...c); return b; };
      const seg = (L, aktif, fn, c = "") => { const g = el("div", "sv-seg " + c); L.forEach(([v, t, h]) => { const b = el("button", "sv-chip" + (h != null ? " sv-ders" : ""), t); if (h != null) b.style.setProperty("--h", h); b.type = "button"; b.setAttribute("aria-pressed", aktif(v) ? "true" : "false"); b.onclick = () => fn(v); g.append(b); }); return g; };
      const buyuk = (L, aktif, fn) => { const g = el("div", "sv-buyuk2"); L.forEach(([v, t, a]) => { const b = el("button", "sv-sec"); b.type = "button"; b.setAttribute("aria-pressed", aktif(v) ? "true" : "false"); b.append(el("b", "", t), el("small", "", a)); b.onclick = () => fn(v); g.append(b); }); return g; };
      const ad = el("input"); ad.type = "text"; ad.maxLength = 80; ad.placeholder = temaAd() + " yarışması"; ad.value = F.baslik; ad.oninput = () => { F.baslik = ad.value; };
      const an = el("div", "sv-alan"); an.append(el("label", "", "Yarışmanın adı (isteğe bağlı)"), ad);
      const gr = el("div", "sv-temalar");
      TEMA.forEach(([k, v], i) => { const b = el("button", "sv-tema"), ic = el("span", "sv-tema-ik"); b.type = "button"; b.style.setProperty("--h", v.h); b.style.setProperty("--i", i); b.setAttribute("aria-pressed", F.tema === k ? "true" : "false"); ic.append(ikon(IK[v.ik], 28)); b.append(ic, el("b", "", v.ad), el("small", "", sayiTema(k) + " soru"), el("em", "", v.ac)); b.onclick = () => { F.tema = k; sec(); ciz(); }; gr.append(b); });
      const konu = [gr];
      if (F.tema === "banka") {
        konu.push(seg(Object.entries(DERS).map(([k, t]) => [k, t + " · " + SORU_BANKASI.filter(q => q.k === k).length, DH[k]]), v => F.dersler.has(v), v => { F.dersler.has(v) ? F.dersler.delete(v) : F.dersler.add(v); if (!F.dersler.size) F.dersler.add(v); sec(); ciz(); }, "wrap"));
        konu.push(seg([[0, "Her seviye"], [1, "Kolay"], [2, "Orta"], [3, "Zor"]], v => F.sv === v, v => { F.sv = v; sec(); ciz(); }));
      }
      const dk = Math.max(1, Math.round(F.secili.length * (F.sure + 10) / 60)), yetmez = havuz().length < F.adet;
      const ayar = [seg([5, 10, 15, 20, 30].map(x => [x, x + " soru"]), v => F.adet === v, v => { F.adet = v; sec(); ciz(); }), seg([15, 20, 30, 45, 60].map(x => [x, x + " sn"]), v => F.sure === v, v => { F.sure = v; ciz(); })];
      if (yetmez) ayar.push(el("small", "sv-not", "Bu seçimde yalnızca " + havuz().length + " soru var."));
      const kim = [buyuk([["okul", "Tüm okul", "Okuldaki herkes katılabilir"], ["siniflar", "Seçili sınıflar", "Yalnızca seçtiğin sınıflar"]], v => F.kapsam === v, v => { F.kapsam = v; ciz(); })];
      if (F.kapsam === "siniflar") kim.push(siniflar.length ? seg(siniflar.map(x => [x, x]), v => F.sec.has(v), v => { if (F.sec.has(v)) F.sec.delete(v); else if (F.sec.size < 8) F.sec.add(v); ciz(); }, "wrap") : el("small", "sv-not", "Okulunda sınıf bulunamadı."));
      kim.push(buyuk([[false, "Bireysel", "Herkes kendi puanı için yarışır"], [true, "Takımlı", "Rastgele 4-5 kişilik takımlar, puanlar ortalanır"]], v => F.takimli === v, v => { F.takimli = v; ciz(); }));
      const on = el("div", "sv-onizle");
      F.secili.forEach((q, i) => { const s = el("div", "sv-onsatir"); s.style.setProperty("--h", renk(q)); s.append(el("span", "sv-onm", (i + 1) + ". " + (q.s.length > 72 ? q.s.slice(0, 70) + "…" : q.s))); if (q.sv) s.append(el("span", "sv-sev", "●".repeat(q.sv) + "○".repeat(3 - q.sv))); const x = dugme("×", () => { F.secili.splice(i, 1); ciz(); }, "sv-x"); x.setAttribute("aria-label", "Soruyu çıkar"); s.append(x); on.append(s); });
      const ozet = el("div", "sv-ozetbar"), bt = el("div", "sv-barust");
      bt.append(dugme("Soruları yenile", () => { sec(); ciz(); }, "btn sm ghost"), dugme(F.bekle ? "Oluşturuluyor…" : "Yarışmayı oluştur", kaydet), dugme("Vazgeç", () => ctx.go("salvion"), "btn sm ghost"));
      ozet.append(el("b", "", F.secili.length + " soru · " + F.sure + " sn · yaklaşık " + dk + " dk"), bt);
      f.append(el("h2", "sv-ba", "Yeni yarışma"), ba(1, "Konu seç", ...konu), ba(2, "Soru sayısı ve süre", ...ayar), ba(3, "Kimler, nasıl yarışsın?", ...kim), ba(4, "Soruları gözden geçir", el("small", "sv-not", F.secili.filter(q => !K[q.id]).length + " yeni, " + F.secili.filter(q => K[q.id]).length + " daha önce sorulmuş soru"), on, dugme("Soru geçmişini sıfırla", async () => { if (!confirm("Okulun soru geçmişi sıfırlansın mı? Tüm sorular yeniden “yeni” sayılır.")) return; try { await setDoc(doc(db, "salvionKullanim", me.okulId), { ids: {}, ts: serverTimestamp() }); K = {}; sec(); ciz(); } catch (e) { toast("Sıfırlanamadı: " + (e.code || e.message)); } }, "btn sm ghost")), an, ozet);
      root.replaceChildren(f);
    }
    async function kaydet() {
      if (F.bekle) return;
      const baslik = F.baslik.trim().slice(0, 80) || temaAd() + " yarışması";
      if (!F.secili.length) return toast("En az bir soru seç.");
      if (F.kapsam === "siniflar" && !F.sec.size) return toast("En az bir sınıf seç.");
      F.bekle = true; ciz();
      const d = [], a = [];
      const sorular = F.secili.map(q => {
        let o = q.o.slice(), dg = q.d;
        if (!q.k && !q.sabit) { const ix = karistir(o.map((_, i) => i)); o = ix.map(i => q.o[i]); dg = ix.indexOf(q.d); }
        d.push(dg); a.push((q.a || "").slice(0, 300));
        const x = { id: q.id, s: q.s, o, t: F.sure }; if (q.g) x.gs = JSON.stringify(q.g); return x;
      });
      try {
        const eid = await etkinlikKaydet(me, { baslik, aciklama: temaAd(), kapsam: F.kapsam, siniflar: [...F.sec], takimli: F.takimli, sorular, d, a });
        try { const yeni = { ...K }, simdi = Date.now(); F.secili.forEach(q => { yeni[q.id] = simdi; }); const ks = Object.keys(yeni); if (ks.length > 900) ks.sort((a, b) => yeni[a] - yeni[b]).slice(0, ks.length - 900).forEach(k => { delete yeni[k]; }); await setDoc(doc(db, "salvionKullanim", me.okulId), { ids: yeni, ts: serverTimestamp() }); } catch (_) {}
        ctx.go("salvion", "id=" + eid);
      } catch (e) { F.bekle = false; ciz(); toast("Oluşturulamadı: " + (e.code || e.message)); }
    }
  }

  // ===================================================================== ODA
  async function oda(id) {
    const etkRef = doc(db, "etkinlikler", id), durumRef = doc(db, "etkinlikler", id, "durum", "anlik"), skorRef = doc(db, "etkinlikler", id, "skor", "anlik");
    let e0; try { const s = await getDoc(etkRef); if (!s.exists()) return root.replaceChildren(el("div", "empty", "Bu yarışma bulunamadı ya da silinmiş.")); e0 = { id, ...s.data() }; } catch (e) { return hata(e); }
    if (e0.stil !== "salvion") return root.replaceChildren(el("div", "empty", "Bu etkinlik türü bu sürümde desteklenmiyor."));
    const host = e0.olusturan === me.uid, oyuncu = !host && me.role === "student";
    const S = { e: e0, d: null, skor: { p: {} }, kat: new Map(), katildim: false, cev: {}, kontrol: {}, say: {}, gor: new Set(), sira: {}, yaz: {}, otomatik: true, ui: null, anahtar: null };
    if (host) { try { S.anahtar = (await getDoc(doc(db, "etkinlikler", id, "gizli", "anahtar"))).data(); } catch (e) { return hata(e); } }
    if (oyuncu) { try { S.katildim = (await getDoc(doc(db, "etkinlikler", id, "katilimcilar", me.uid))).exists(); } catch (_) {} }

    // ---- dinleyiciler
    let bek = false; const ciz = () => { if (bek) return; bek = true; queueMicrotask(() => { bek = false; ekran(); }); };
    ctx.snap(etkRef, s => { if (s.exists()) { S.e = { id, ...s.data() }; ciz(); } }, hata);
    ctx.snap(durumRef, { includeMetadataChanges: true }, s => { if (!s.exists()) return; S.d = s.data({ serverTimestamps: "estimate" }); hostZaman(S.d, s.metadata.hasPendingWrites); ciz(); }, hata);
    ctx.snap(skorRef, s => { S.skor = s.exists() ? s.data() : { p: {} }; ciz(); }, () => {});
    if (host) ctx.snap(collection(db, "etkinlikler", id, "katilimcilar"), s => { S.kat = new Map(s.docs.map(d => [d.id, d.data()])); sayacPlanla(); ciz(); }, hata);
    ctx.leave(() => { clearTimeout(S.tm); clearTimeout(S.sy); });
    ctx.every(() => {
      const u = S.ui; if (!u || !u.bar.isConnected || !S.bitis) return;
      const kalan = Math.max(0, (S.bitis - Date.now()) / 1000), sn = Math.ceil(kalan);
      u.bar.style.transform = "scaleX(" + Math.min(1, kalan / (S.sure || 1)) + ")"; u.sn.textContent = String(sn); u.bar.parentNode.classList.toggle("az", kalan <= 5);
      if (sn >= 1 && sn <= 5 && S.sonTik !== S.bitisNo + ":" + sn) { S.sonTik = S.bitisNo + ":" + sn; Ses.efekt(sn === 1 ? "son" : "tik"); }
    }, 250);

    const taban = () => { const t = {}; if (S.d) for (const k of ["sayac", "toplam", "takim", "takimAd"]) if (S.d[k] !== undefined) t[k] = S.d[k]; return t; };
    const sayacHesap = () => { const s = {}; S.kat.forEach(k => { const a = k.sinifKey || "?"; s[a] = (s[a] || 0) + 1; }); return s; };
    function sayacPlanla() { clearTimeout(S.sy); S.sy = setTimeout(() => { if (S.d && S.d.durum === "bekleme") updateDoc(durumRef, { sayac: sayacHesap(), toplam: S.kat.size }).catch(() => {}); }, 2500); }

    // ---- düzenleyen işlemleri
    async function ac() {
      Ses.ac();
      try { await updateDoc(etkRef, { durum: "canli", canliTs: serverTimestamp() }); } catch (e) { return toast("Oda açılamadı: " + (e.code || e.message)); }
      bildir("etkinlik", { id }).then(r => { if (r && !r.hata && r.gonderilen != null) toast("Bildirim " + r.gonderilen + " kişiye gönderildi."); }).catch(() => {});
    }
    async function basla() {
      const uids = [...S.kat.keys()]; if (!uids.length) return toast("Henüz kimse katılmadı.");
      const yeni = { sayac: sayacHesap(), toplam: uids.length };
      if (S.e.takimli) { const k = karistir(uids), n = k.length < 4 ? 1 : Math.max(2, Math.ceil(k.length / 5)), takim = {}; k.forEach((u, i) => { takim[u] = i % n; }); yeni.takim = takim; yeni.takimAd = Array.from({ length: n }, (_, i) => ISIMLER[i % ISIMLER.length] + " Takımı"); }
      Ses.efekt("basla"); await soruyaGec(0, yeni);
    }
    async function soruyaGec(i, yeni) {
      try { await setDoc(durumRef, { ...(yeni || taban()), durum: "soru", soruNo: i, sure: S.e.sorular[i].t, bas: serverTimestamp(), ts: serverTimestamp() }); } catch (e) { S.ilerledi = -1; toast("Soru açılamadı: " + (e.code || e.message)); }
    }
    function hostZaman(d, bekleyen) {
      if (!host || bekleyen) return;
      if (d.durum === "soru" && S.zSoru !== d.soruNo) { S.zSoru = d.soruNo; clearTimeout(S.tm); S.tm = setTimeout(() => kapat(d.soruNo), (d.sure + 1.5) * 1000); }
      if (d.durum === "sonuc" && S.zSonuc !== d.soruNo) { S.zSonuc = d.soruNo; clearTimeout(S.tm); if (S.otomatik) S.tm = setTimeout(() => ileri(d.soruNo), 9000); }
    }
    const ileri = i => { if (S.ilerledi === i) return; S.ilerledi = i; clearTimeout(S.tm); return i + 1 < S.e.sorular.length ? soruyaGec(i + 1) : bitir(); };
    async function kapat(i) {
      if (S.kapaniyor === i) return; S.kapaniyor = i; clearTimeout(S.tm);
      try {
        const q = S.e.sorular[i], tip = tipOf(q), dg = S.anahtar.d[i], baz = (S.skor && S.skor.p) || {}; let p = {}; const sayi = [0, 0, 0, 0];
        if (S.skor && S.skor.no === i) p = baz;
        else {
          const [ds, ys] = await Promise.all([getDoc(durumRef), getDocs(query(collection(db, "etkinlikler", id, "yanitlar"), where("soruNo", "==", i)))]);
          const bas = ms(ds.data().bas), yari = q.t / 2, kz = {};
          ys.forEach(y => {
            const v = y.data(); if (!S.kat.has(v.uid)) return; let dogru = false;
            if (tip === "sec" || tip === "anket") { if (v.secim >= 0 && v.secim < q.o.length) sayi[v.secim]++; dogru = tip === "sec" && v.secim === dg; }
            else { dogru = tip === "yaz" ? eslesir(v.yanit, dg) : v.yanit === dg; sayi[dogru ? 0 : 1]++; }
            if (dogru) { const gec = Math.max(0, (ms(v.ts) - bas) / 1000); kz[v.uid] = gec <= yari ? 1000 : Math.round(1000 - 400 * Math.min(1, (gec - yari) / yari)); }
          });
          S.kat.forEach((_, u) => { const b = baz[u] || [0, 0, 0], k1 = kz[u] || 0; p[u] = [b[0] + k1, k1, (b[2] || 0) + (kz[u] ? 1 : 0)]; });
          await setDoc(skorRef, { p, no: i, ts: serverTimestamp() });
        }
        await setDoc(durumRef, { ...taban(), durum: "sonuc", soruNo: i, sure: q.t, dogru: dg, aciklama: S.anahtar.a[i] || "", dagilim: sayi, top: enIyi(p, 5), ts: serverTimestamp() });
      } catch (e) { S.kapaniyor = -1; toast("Sonuç yazılamadı: " + (e.code || e.message)); }
    }
    const enIyi = (p, n) => [...S.kat].map(([u, k]) => ({ ad: k.ad, k: k.sinifKey || "", p: (p[u] || [0])[0], g: (p[u] || [0, 0, 0])[2] || 0 })).sort((a, b) => b.p - a.p || b.g - a.g || a.ad.localeCompare(b.ad, "tr")).slice(0, n).map(({ ad, k, p }) => ({ ad, k, p }));
    async function bitir() {
      try {
        const p = (S.skor && S.skor.p) || {}, n = S.e.sorular.length, sinif = {}, takim = {}; let dsum = 0;
        S.kat.forEach((k, u) => { const v = p[u] || [0, 0, 0], a = k.sinifKey || "?"; dsum += v[2] || 0; (sinif[a] = sinif[a] || { p: 0, n: 0 }); sinif[a].p += v[0]; sinif[a].n++; const t = S.d && S.d.takim ? S.d.takim[u] : undefined; if (t !== undefined) { (takim[t] = takim[t] || { p: 0, n: 0 }); takim[t].p += v[0]; takim[t].n++; } });
        const siniflar = Object.entries(sinif).map(([k, v]) => ({ k, p: Math.round(v.p / v.n), n: v.n })).sort((a, b) => b.p - a.p);
        const takimlar = Object.entries(takim).map(([t, v]) => ({ ad: S.d.takimAd[+t], p: Math.round(v.p / v.n) })).sort((a, b) => b.p - a.p);
        const puanli = S.e.sorular.filter(q => tipOf(q) !== "anket").length || 1, basari = S.kat.size ? Math.round(100 * dsum / (S.kat.size * puanli)) : 0;
        await setDoc(durumRef, { ...taban(), durum: "bitti", top: enIyi(p, 5), siniflar, takimlar, basari, soru: puanli, ts: serverTimestamp() });
        await updateDoc(etkRef, { durum: "bitti" });
        bildir("salvionBitir", { id }).then(r => { if (r && r.eklenen) toast("Lig puanları işlendi."); }).catch(() => {});
      } catch (e) { S.ilerledi = -1; toast("Yarışma bitirilemedi: " + (e.code || e.message)); }
    }
    async function sil() {
      if (!confirm("Bu yarışma silinsin mi?")) return;
      try { await etkinlikSil(id); ctx.go("salvion"); } catch (e) { toast("Silinemedi: " + (e.code || e.message)); }
    }

    // ---- oyuncu işlemleri
    async function katil() {
      Ses.ac();
      try { await setDoc(doc(db, "etkinlikler", id, "katilimcilar", me.uid), { uid: me.uid, ad: me.takmaAd || me.ad, sinifKey: sk(me), ts: serverTimestamp() }); S.katildim = true; Ses.efekt("katil"); titret(25); ciz(); } catch (e) { toast("Katılınamadı: " + (e.code || e.message)); }
    }
    async function cevapla(i, k) {
      if (S.cev[i] !== undefined) return; S.cev[i] = k; Ses.efekt("sec"); titret(15); ciz();
      const veri = { uid: me.uid, soruNo: i, ts: serverTimestamp() }; if (typeof k === "number") veri.secim = k; else veri.yanit = String(k).slice(0, 40);
      try { await setDoc(doc(db, "etkinlikler", id, "yanitlar", me.uid + "_" + i), veri); }
      catch (e) { S.cev[i] = -1; ciz(); toast("Süre dolduğu için cevabın alınamadı."); }
    }
    function sira() {
      const p = (S.skor && S.skor.p) || {}, b = p[me.uid]; if (!b) return null;
      const h = Object.values(p); return { sira: 1 + h.filter(x => x[0] > b[0]).length, n: h.length, puan: b[0], son: b[1], dg: b[2] || 0 };
    }
    const siraMetni = r => !r ? "" : r.sira <= Math.ceil(r.n / 2) ? r.sira + ". sıradasın · " + r.puan + " puan" : r.puan + " puanın var · sıradaki soruda yükselebilirsin";

    // ---- ekranlar
    function ust() {
      const k = el("div", "sv-ust"), r1 = el("div", "sv-ust1"), r2 = el("div", "sv-ust2"), a = el("a", "btn sm ghost sv-ayril");
      a.href = "#/salvion"; a.append(ikon(oyuncu ? "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" : "M15 6l-6 6 6 6", 18), document.createTextNode(oyuncu ? "Yarışmadan ayrıl" : "Yarışmalar")); a.title = oyuncu ? "Odadan çık (istediğin zaman geri dönebilirsin)" : "Yarışma listesine dön";
      const durum = S.e.durum === "bitti" ? "Bitti" : S.e.durum === "canli" ? "Canlı" : "Planlı", sb = dugme(Ses.modKisa(), () => { Ses.modSonraki(); ciz(); }, "btn sm ghost sv-sesbtn");
      r1.append(a, sb); r2.append(el("b", "", S.e.baslik), el("span", "sv-rozet" + (S.e.durum === "canli" ? " canli" : ""), durum)); k.append(r1, r2);
      return k;
    }
    function bos(b, m) { const k = el("section", "sv-kart sv-orta"); k.append(logo("sv-logo-k"), el("h2", "", b), el("p", "", m)); return k; }
    function ekran() {
      S.ui = null; const d = S.d || { durum: "bekleme" }, bitti = S.e.durum === "bitti" || d.durum === "bitti", ak = (bitti ? "bitti" : d.durum) + ":" + d.soruNo + ":" + S.e.durum;
      S.yeni = S.ak !== ak; S.ak = ak; const k = [ust()];
      if (S.yeni) {
        if (bitti) { Ses.muzik(null); Ses.efekt("podyum"); titret([60, 40, 60]); }
        else if (S.e.durum === "canli" && d.durum === "soru") { Ses.muzik("soru"); Ses.efekt("soru"); }
        else if (S.e.durum === "canli" && d.durum === "sonuc") Ses.muzik(null);
        else if (S.e.durum === "canli") Ses.muzik("lobi"); else Ses.muzik(null);
      }
      if (bitti) k.push(d.durum === "bitti" ? final(d) : bos("Yarışma bitti", "Sonuçlar hazırlanıyor…"));
      else if (S.e.durum === "planli") k.push(host ? hostPlanli() : bos("Oda henüz açılmadı", "Öğretmenin odayı açınca burada Katıl düğmesi çıkar. Bu sayfayı açık tutabilirsin."));
      else if (d.durum === "soru") k.push(soruEkrani(d, false));
      else if (d.durum === "sonuc") k.push(soruEkrani(d, true));
      else k.push(lobi(d));
      root.replaceChildren(...k);
    }
    function hostPlanli() {
      const k = el("section", "sv-kart sv-orta"); k.append(logo("sv-logo-k"), el("h2", "", "Oda hazır"), el("p", "", S.e.sorular.length + " soru · " + (S.e.kapsam === "okul" ? "tüm okul" : S.e.siniflar.join(", ")) + (S.e.takimli ? " · takımlı" : "") + ". Odayı açınca öğrencilere bildirim gider ve katılmaya başlarlar."));
      const b = el("div", "sv-barust"); b.append(dugme("Odayı aç", ac), dugme("Sil", sil, "btn sm ghost")); k.append(b); return k;
    }
    function lobi(d) {
      const k = el("section", "sv-kart sv-orta sv-lobi" + (S.yeni ? " anim" : "")), say = host ? sayacHesap() : (d.sayac || {}), top = host ? S.kat.size : (d.toplam || 0);
      const n = el("p", "sv-buyuk", String(top)); if (S.sonTop !== undefined && S.sonTop !== top && !hafif()) n.classList.add("bump"); S.sonTop = top;
      k.append(logo("sv-logo-k"), el("h2", "", "Bekleme odası"), n, el("p", "", "kişi katıldı"));
      const c = el("div", "sv-chips"); Object.entries(say).sort((a, b) => a[0].localeCompare(b[0], "tr")).forEach(([a, m]) => c.append(el("span", "sv-chip sv-say", a + ": " + m))); k.append(c);
      if (host) {
        const isimler = el("div", "sv-isimler"); [...S.kat.values()].forEach(x => { isimler.append(el("span", S.gor.has(x.ad) ? "" : "yeni", x.ad)); S.gor.add(x.ad); }); k.append(isimler);
        const b = el("div", "sv-barust"); b.append(dugme("Başlat", basla), dugme("Bitir", () => { if (confirm("Yarışma sonlandırılsın mı?")) bitir(); }, "btn sm ghost")); k.append(b);
      } else if (oyuncu) k.append(S.katildim ? el("p", "sv-ok", "Katıldın. Öğretmenin başlatmasını bekle.") : dugme("Katıl", katil, "btn"));
      else k.append(el("p", "", "İzleyici olarak buradasın."));
      return k;
    }
    function soruEkrani(d, sonuc) {
      const i = d.soruNo, q = S.e.sorular[i], n = S.e.sorular.length; if (!q) return bos("Soru bulunamadı", "Sayfayı yenile.");
      const tip = tipOf(q), k = el("section", "sv-soru" + (S.yeni ? " anim" : "")), bas = el("div", "sv-satir"), nk = el("div", "sv-nokta");
      bas.append(el("span", "sv-sayi", "Soru " + (i + 1) + " / " + n + (tip === "anket" ? " · anket" : "")));
      for (let j = 0; j < n; j++) nk.append(el("i", j < i ? "bit" : j === i ? "su" : ""));
      if (!sonuc) {
        const sn = el("span", "sv-sn", String(q.t)); bas.append(sn);
        if (S.bitisNo !== i) { S.bitisNo = i; S.bitis = Date.now() + q.t * 1000; S.sure = q.t; }
        const z = el("div", "sv-zaman"), b = el("i"); z.append(b); k.append(bas, nk, z); S.ui = { bar: b, sn };
        if (oyuncu && S.katildim && S.cev[i] === undefined && !S.kontrol[i]) { S.kontrol[i] = true; getDoc(doc(db, "etkinlikler", id, "yanitlar", me.uid + "_" + i)).then(s => { if (s.exists()) { const v = s.data(); S.cev[i] = v.secim !== undefined ? v.secim : v.yanit; ciz(); } }).catch(() => {}); }
      } else k.append(bas, nk);
      if (oyuncu && !S.katildim && !sonuc) { const b = el("div", "sv-uyari"); b.append(el("span", "", "Henüz katılmadın. "), dugme("Şimdi katıl", katil, "btn sm")); k.append(b); }
      k.append(el("h2", "sv-s" + (q.tur === "emoji" ? " sv-emoji" : ""), q.s));
      if (q.im && /^data:image\/jpeg;base64,/.test(q.im)) { const im = el("img", "sv-im"); im.src = q.im; im.alt = ""; k.append(im); }
      if (q.gs) { const g = el("div", "sq-gorsel sv-g"); k.append(g); gorselCiz(g, q.gs); }
      const benim = S.cev[i], aktif = oyuncu && S.katildim && !sonuc && benim === undefined;
      if (tip === "sec" || tip === "anket") {
        const sik = el("div", "sv-sikler"), toplamC = sonuc ? (d.dagilim || []).reduce((a, b) => a + b, 0) : 0;
        q.o.forEach((t, j) => {
          const b = el(aktif ? "button" : "div", "sv-sik sv-s" + j); b.style.setProperty("--i", j);
          if (aktif) { b.type = "button"; b.onclick = () => cevapla(i, j); }
          if (benim === j) b.classList.add("sec"); if (sonuc && d.dogru === j) b.classList.add("dogru");
          if (sonuc && toplamC) { const m = el("i", "sv-dag"); m.style.width = Math.round(100 * (d.dagilim[j] || 0) / toplamC) + "%"; b.append(m); }
          b.append(el("span", "sv-hrf", HARF[j]), el("span", "sv-mt", t)); if (sonuc && toplamC) b.append(el("span", "sv-yz", "%" + Math.round(100 * (d.dagilim[j] || 0) / toplamC)));
          sik.append(b);
        });
        k.append(sik);
      } else if (tip === "yaz") {
        const kutu = el("div", "sv-yaz");
        if (!sonuc) {
          if (aktif) { const inp = el("input"), gon = dugme("Gönder", () => { const v = inp.value.trim(); if (v) cevapla(i, v); }, "btn"); inp.type = "text"; inp.maxLength = 40; inp.placeholder = "Cevabını yaz"; inp.autocomplete = "off"; inp.value = S.yaz[i] || ""; inp.oninput = () => { S.yaz[i] = inp.value; }; inp.onkeydown = e => { if (e.key === "Enter") gon.click(); }; kutu.append(inp, gon); }
          else if (typeof benim === "string") kutu.append(el("p", "sv-ok", "Cevabın: " + benim));
          else if (!oyuncu) kutu.append(el("p", "sv-ok", "Öğrenciler yazarak cevaplıyor…"));
        } else {
          kutu.append(el("p", "sv-dogrucev", "Doğru cevap: " + String(d.dogru).split("|")[0]));
          if (typeof benim === "string") kutu.append(el("p", "sv-sira", "Senin cevabın: " + benim));
          const tp = (d.dagilim[0] || 0) + (d.dagilim[1] || 0); if (tp) kutu.append(el("p", "sv-sira", "Doğru bilenler: %" + Math.round(100 * d.dagilim[0] / tp)));
        }
        k.append(kutu);
      } else {
        const sec = S.sira[i] || (S.sira[i] = []), L = el("div", "sv-sikler");
        if (!sonuc) {
          const gonderilen = typeof benim === "string" ? benim.split("").map(Number) : sec;
          q.o.forEach((t, j) => {
            const pos = gonderilen.indexOf(j), b = el(aktif && pos < 0 ? "button" : "div", "sv-sik sv-s" + (j % 4)); b.style.setProperty("--i", j); if (pos >= 0) b.classList.add("sec");
            b.append(el("span", "sv-hrf", pos >= 0 ? String(pos + 1) : "·"), el("span", "sv-mt", t));
            if (aktif && pos < 0) { b.type = "button"; b.onclick = () => { sec.push(j); if (sec.length === q.o.length) cevapla(i, sec.join("")); else { Ses.efekt("sec"); ciz(); } }; }
            L.append(b);
          });
          k.append(L); if (aktif) { if (sec.length) k.append(dugme("Geri al", () => { sec.pop(); ciz(); }, "btn sm ghost")); k.append(el("small", "sv-not", "Doğru sıraya göre öğelere sırayla dokun.")); }
        } else {
          const dogruS = String(d.dogru).split("").map(x => q.o[+x]), o = el("ol", "sv-top"); dogruS.forEach((t, j) => { const li = el("li"); li.append(el("b", "", (j + 1) + ". " + t)); o.append(li); });
          const tp = (d.dagilim[0] || 0) + (d.dagilim[1] || 0); k.append(el("p", "sv-dogrucev", "Doğru sıralama"), o); if (tp) k.append(el("p", "sv-sira", "Doğru sıralayanlar: %" + Math.round(100 * d.dagilim[0] / tp)));
        }
      }
      if (!sonuc) { if (benim !== undefined && benim !== -1) k.append(el("p", "sv-ok", "Cevabın alındı. Diğerlerini bekle.")); if (benim === -1) k.append(el("p", "sv-ok", "Bu soruda süre dolmuştu.")); }
      else {
        if (oyuncu) {
          const r = sira(), hazir = !!(S.skor && S.skor.no === i), ilk = hazir && !S.say[i], cevapsiz = benim === undefined || benim === -1; if (ilk) S.say[i] = true;
          const ok = tip === "sec" ? benim === d.dogru : tip === "yaz" ? typeof benim === "string" && eslesir(benim, d.dogru) : tip === "sira" ? benim === d.dogru : null;
          const gb = el("div", "sv-fb" + (ok ? " ok" : ""));
          gb.append(el("b", "", ok === null ? (cevapsiz ? "Bu soruyu cevaplamadın" : "Teşekkürler, cevabın kaydedildi") : ok ? "Doğru!" : cevapsiz ? "Bu soruyu cevaplayamadın" : "Bu sefer olmadı"));
          if (ok) { const pz = el("span", "sv-pz"); gb.append(pz); if (!hazir) pz.textContent = "…"; else if (ilk) sayac(pz, r ? r.son : 0, "+", " puan"); else pz.textContent = "+" + (r ? r.son : 0) + " puan"; if (ilk) { konfeti(); Ses.efekt("dogru"); titret(40); } }
          else { gb.append(el("span", "", ok === null ? "" : cevapsiz ? "Sıradakinde şansın var." : tip === "sec" ? "Doğru cevap: " + HARF[d.dogru] : "")); if (ilk && ok === false && !cevapsiz) { Ses.efekt("yanlis"); titret([20, 40, 20]); } }
          k.append(gb, el("p", "sv-sira", tip === "anket" ? "" : siraMetni(r)));
        }
        if (d.aciklama) k.append(el("p", "sv-ac", d.aciklama));
        if (tip !== "anket") k.append(liste5(d.top || []));
        if (host) {
          const b = el("div", "sv-barust"), son = i + 1 >= n;
          b.append(dugme(son ? "Sonuçları göster" : "Sonraki soru", () => ileri(i)));
          b.append(dugme(S.otomatik ? "Otomatik: açık" : "Otomatik: kapalı", () => { S.otomatik = !S.otomatik; clearTimeout(S.tm); if (S.otomatik) S.tm = setTimeout(() => ileri(i), 9000); ciz(); }, "btn sm ghost")); k.append(b);
        }
      }
      if (host && !sonuc) { const b = el("div", "sv-barust"); b.append(dugme("Soruyu şimdi bitir", () => kapat(i), "btn sm ghost")); k.append(b); }
      return k;
    }
    function liste5(top) {
      const o = el("ol", "sv-top"); top.forEach(t => { const li = el("li"); li.append(el("b", "", t.ad), el("small", "", t.k), el("span", "", t.p + " puan")); o.append(li); }); return o;
    }
    function podyum(top, anim) {
      const k = el("div", "sv-pod");
      [1, 0, 2].forEach(i => { const t = top[i]; if (!t) return; const s = el("div", "sv-pod-s p" + (i + 1)); if (i === 0) { const tr = ikon(IK.kupa, 34); tr.setAttribute("class", "sv-kupa"); s.append(tr); } s.append(el("span", "sv-pod-ad", t.ad), el("span", "sv-pod-p", t.p + " puan"), el("div", "sv-pod-blok", String(i + 1))); k.append(s); });
      if (anim) requestAnimationFrame(() => requestAnimationFrame(() => k.classList.add("ac"))); else k.classList.add("ac");
      return k;
    }
    function final(d) {
      const anim = S.yeni, k = el("section", "sv-soru sv-final" + (anim ? " anim" : "")), r = sira();
      k.append(logo("sv-logo-k"), el("h2", "sv-s sv-orta2", "Yarışma bitti"), podyum(d.top || [], anim));
      if (oyuncu && r) {
        const t = (e, c) => { const x = el("div", "sv-tile"); x.append(c, el("small", "", e)); return x; }, pz = el("b", "", String(r.puan)), tiles = el("div", "sv-tiles");
        if (anim) sayac(pz, r.puan);
        tiles.append(t("Puan", pz), t("Doğru", el("b", "", r.dg + " / " + d.soru)), t("Sıra", el("b", "", r.sira <= Math.ceil(r.n / 2) ? r.sira + "." : "Katıldın ✓")));
        k.append(el("p", "sv-ger ok", r.sira <= 3 ? "Harikaydın! " + r.sira + ". oldun." : "Katıldığın için teşekkürler!"), tiles);
      }
      if ((d.top || []).length > 3) k.append(liste5(d.top.slice(3)));
      if ((d.siniflar || []).length) { k.append(el("h3", "", "Sınıf yarışı"), el("small", "sv-not", "Sınıf puanı = sınıfın toplam puanı ÷ o sınıftan katılan kişi sayısı"), ilk3(d.siniflar, x => x.k === sk(me), (x, i) => { const li = el("li"); li.append(el("b", "", (i + 1) + ". " + x.k), el("small", "", x.n + " kişi"), el("span", "", x.p + " puan")); return li; })); }
      if ((d.takimlar || []).length) { const mt = S.d.takim && S.d.takim[me.uid] !== undefined ? S.d.takimAd[S.d.takim[me.uid]] : null; k.append(el("h3", "", "Takım yarışı"), ilk3(d.takimlar, x => x.ad === mt, (x, i) => { const li = el("li"); li.append(el("b", "", (i + 1) + ". " + x.ad), el("span", "", x.p + " puan (ortalama)")); return li; })); }
      const h = el("div", "sv-hedef"), b = el("i"), bh = el("h3"), bn = el("span", "", "0"); b.style.setProperty("--w", (d.basari || 0) + "%"); h.append(b); bh.append("Ortak başarı: %", bn);
      if (anim) sayac(bn, d.basari || 0); else bn.textContent = String(d.basari || 0);
      k.append(bh, h, el("small", "sv-not", "Herkesin doğru cevapları birlikte bu barı doldurdu."));
      if (anim) { requestAnimationFrame(() => requestAnimationFrame(() => k.classList.add("ac"))); konfeti(); } else k.classList.add("ac");
      return k;
    }
    ekran();
  }

  return id ? oda(id) : liste();
}
