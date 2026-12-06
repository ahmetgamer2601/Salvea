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
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { SORU_BANKASI, KONULAR, SEVIYELER } from "../soru-bankasi.js";
import { SABLONLAR } from "../salvion-sablon.js";
import { ISIMLER } from "../veri.js";
import { bildir } from "../push.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Salvion</b><span id="svSub"></span></div></header><div class="sv" id="sv"></div>`;
export const max = "760px";

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const ms = t => (t && t.toMillis ? t.toMillis() : 0);
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sk = m => m.sinif + "-" + m.sube;
const HARF = ["A", "B", "C", "D"];
const dugme = (x, fn, c = "btn sm") => { const b = el("button", c, x); b.type = "button"; b.onclick = fn; return b; };
let _g = null;
async function gorselCiz(kap, gs) { try { _g = _g || import("../gorsel.js"); const m = await _g; const svg = await m.gorselOlustur(JSON.parse(gs)); if (kap.isConnected) kap.replaceChildren(svg); } catch (_) { kap.remove(); } }

export default async function mount(ctx) {
  const me = ctx.me, root = ctx.$("sv"), yonetici = me.role === "teacher" || me.admin === true, id = ctx.query.get("id");
  ctx.$("svSub").textContent = me.okul || "";
  const toast = m => { const t = el("div", "sv-toast", m); t.setAttribute("role", "status"); root.append(t); setTimeout(() => t.remove(), 4000); };
  const hata = e => root.replaceChildren(el("div", "empty", "Bir sorun oluştu. (" + ((e && (e.code || e.message)) || e) + ")"));

  // ===================================================================== LİSTE
  function liste() {
    const kap = el("div", "sv-liste"), hero = el("section", "sv-hero"), bar = el("div", "sv-barust");
    hero.append(el("h2", "", "Canlı bilgi yarışması"), el("p", "", "Herkes kendi cihazından katılır, puanlar sınıfına yazılır. Her soruda doğruluk, hızdan daha çok puan getirir."));
    if (yonetici) bar.append(dugme("Yeni yarışma", olustur));
    bar.append(dugme("Yenile", yukle, "btn sm ghost"));
    root.replaceChildren(hero, bar, kap);
    ctx.every(() => { if (!document.hidden) yukle(); }, 45000);
    return yukle();
    async function yukle() {
      if (!me.okulId) return kap.replaceChildren(el("div", "empty", "Okul bilgin bulunamadı."));
      const c = collection(db, "etkinlikler"), A = where("okulId", "==", me.okulId), B = where("durum", "in", ["planli", "canli"]);
      const sor = yonetici ? [query(c, A, B)] : [query(c, A, B, where("kapsam", "==", "okul")), query(c, A, B, where("siniflar", "array-contains", sk(me)))];
      let h1 = null; const r = (await Promise.all(sor.map(q => getDocs(q).catch(e => { h1 = e; return null; })))).filter(Boolean);
      if (!r.length) return kap.replaceChildren(el("div", "empty", "Yarışmalar okunamadı: " + (h1.code || h1.message))); if (h1) console.warn("Salvion listesi kısmen okunamadı:", h1.message);
      const m = new Map(); r.forEach(s => s.forEach(d => m.set(d.id, { id: d.id, ...d.data() })));
      const L = [...m.values()].filter(e => e.stil === "salvion").sort((a, b) => (b.durum === "canli") - (a.durum === "canli") || (b.baslangic || 0) - (a.baslangic || 0));
      kap.replaceChildren(...(L.length ? L.map(kart) : [el("div", "empty", yonetici ? "Açık yarışma yok. “Yeni yarışma” ile başlat." : "Şu an açık bir yarışma yok. Öğretmenin başlattığında burada ve bildirim olarak göreceksin.")]));
    }
    function kart(e) {
      const k = el("article", "sv-kart"), canli = e.durum === "canli", r = el("div", "sv-satir");
      r.append(el("b", "", e.baslik), el("span", "sv-rozet" + (canli ? " canli" : ""), canli ? "Canlı" : "Planlı"));
      k.append(r, el("small", "", (e.sorular || []).length + " soru · " + (e.kapsam === "okul" ? "Tüm okul" : (e.siniflar || []).join(", ")) + (e.takimli ? " · Takımlı" : "") + " · " + (e.olusturanAd || "")));
      const a = el("a", "btn sm fcta", e.olusturan === me.uid ? "Yönet" : canli ? "Katıl" : "Bekle"); a.href = "#/salvion?id=" + encodeURIComponent(e.id); a.style.textDecoration = "none"; k.append(a);
      return k;
    }
  }

  // ===================================================================== OLUŞTUR
  async function olustur() {
    if (!me.okulId) return toast("Okul bilgin bulunamadı.");
    const F = { baslik: "", tema: "banka", dersler: new Set(Object.keys(KONULAR)), sv: 0, adet: 10, sure: 20, kapsam: "okul", sec: new Set(), takimli: false, secili: [], bekle: false };
    let siniflar = []; try { siniflar = (await getDocs(query(collection(db, "siniflar"), where("okulId", "==", me.okulId)))).docs.map(d => sk(d.data())).sort((a, b) => a.localeCompare(b, "tr")); } catch (_) {}
    const havuz = () => F.tema === "banka" ? SORU_BANKASI.filter(q => F.dersler.has(q.k) && (!F.sv || q.sv === F.sv)) : SABLONLAR[F.tema].sorular;
    const sec = () => { F.secili = karistir(havuz()).slice(0, F.adet); };
    sec(); ciz();
    function ciz() {
      const f = el("div", "sv-form"), alan = (t, ...c) => { const g = el("div", "sv-alan"); g.append(el("label", "", t), ...c); return g; };
      const gr = (L, aktif, fn) => { const g = el("div", "sv-chips"); L.forEach(([v, t]) => { const b = el("button", "sv-chip", t); b.type = "button"; b.setAttribute("aria-pressed", aktif(v) ? "true" : "false"); b.onclick = () => fn(v); g.append(b); }); return g; };
      const ad = el("input"); ad.type = "text"; ad.maxLength = 80; ad.placeholder = "Örn. Cuma bilgi yarışması"; ad.value = F.baslik; ad.oninput = () => { F.baslik = ad.value; };
      f.append(el("h2", "", "Yeni yarışma"), alan("Yarışmanın adı", ad));
      f.append(alan("Sorular nereden?", gr([["banka", "Okul dersleri"], ...Object.entries(SABLONLAR).map(([k, v]) => [k, v.ad])], v => F.tema === v, v => { F.tema = v; sec(); ciz(); })));
      if (F.tema === "banka") {
        f.append(alan("Dersler", gr(Object.entries(KONULAR), v => F.dersler.has(v), v => { F.dersler.has(v) ? F.dersler.delete(v) : F.dersler.add(v); if (!F.dersler.size) F.dersler.add(v); sec(); ciz(); })));
        f.append(alan("Seviye", gr([[0, "Karışık"], ...Object.entries(SEVIYELER).map(([k, t]) => [+k, t])], v => F.sv === v, v => { F.sv = v; sec(); ciz(); })));
      }
      f.append(alan("Soru sayısı", gr([5, 10, 15, 20].map(x => [x, String(x)]), v => F.adet === v, v => { F.adet = v; sec(); ciz(); })));
      f.append(alan("Her soru için süre", gr([15, 20, 30, 45].map(x => [x, x + " sn"]), v => F.sure === v, v => { F.sure = v; ciz(); })));
      f.append(alan("Kimler katılır?", gr([["okul", "Tüm okul"], ["siniflar", "Seçili sınıflar"]], v => F.kapsam === v, v => { F.kapsam = v; ciz(); })));
      if (F.kapsam === "siniflar") f.append(alan("Sınıflar (en çok 8)", siniflar.length ? gr(siniflar.map(x => [x, x]), v => F.sec.has(v), v => { if (F.sec.has(v)) F.sec.delete(v); else if (F.sec.size < 8) F.sec.add(v); ciz(); }) : el("small", "", "Okulunda sınıf bulunamadı.")));
      f.append(alan("Oyun biçimi", gr([[false, "Bireysel"], [true, "Rastgele takımlar (4-5 kişi)"]], v => F.takimli === v, v => { F.takimli = v; ciz(); })));
      const on = el("div", "sv-onizle"); on.append(el("b", "", F.secili.length + " soru seçildi"));
      F.secili.forEach((q, i) => { const s = el("div", "sv-onsatir"); s.append(el("span", "", q.s.length > 70 ? q.s.slice(0, 68) + "…" : q.s), dugme("×", () => { F.secili.splice(i, 1); ciz(); }, "sv-x")); s.lastChild.setAttribute("aria-label", "Soruyu çıkar"); on.append(s); });
      f.append(on, el("div", "sv-barust"));
      f.lastChild.append(dugme("Soruları yenile", () => { sec(); ciz(); }, "btn sm ghost"), dugme(F.bekle ? "Oluşturuluyor…" : "Yarışmayı oluştur", kaydet), dugme("Vazgeç", () => ctx.go("salvion"), "btn sm ghost"));
      root.replaceChildren(f);
    }
    async function kaydet() {
      if (F.bekle) return;
      const baslik = F.baslik.trim().slice(0, 80) || (F.tema === "banka" ? "Okul dersleri yarışması" : SABLONLAR[F.tema].ad + " yarışması");
      if (!F.secili.length) return toast("En az bir soru seç.");
      if (F.kapsam === "siniflar" && !F.sec.size) return toast("En az bir sınıf seç.");
      F.bekle = true; ciz();
      const d = [], a = [];
      const sorular = F.secili.map(q => {
        let o = q.o.slice(), dg = q.d;
        if (F.tema !== "banka" && !q.sabit) { const ix = karistir(o.map((_, i) => i)); o = ix.map(i => q.o[i]); dg = ix.indexOf(q.d); }
        d.push(dg); a.push((q.a || "").slice(0, 300));
        const x = { id: q.id, s: q.s, o, t: F.sure }; if (q.g) x.gs = JSON.stringify(q.g); return x;
      });
      try {
        const ek = doc(collection(db, "etkinlikler"));
        await setDoc(ek, { okulId: me.okulId, olusturan: me.uid, olusturanAd: (me.ad + " " + me.soyad).slice(0, 80), baslik, aciklama: (F.tema === "banka" ? "Okul dersleri" : SABLONLAR[F.tema].ad).slice(0, 300), tur: "quiz", stil: "salvion", baslangic: Date.now(), durum: "planli", kapsam: F.kapsam, siniflar: F.kapsam === "siniflar" ? [...F.sec] : [], takimli: F.takimli, takimBoyut: 4, sorular, onayGerekli: false, ts: serverTimestamp() });
        await setDoc(doc(db, "etkinlikler", ek.id, "gizli", "anahtar"), { d, a });
        await setDoc(doc(db, "etkinlikler", ek.id, "durum", "anlik"), { durum: "bekleme", soruNo: -1, sayac: {}, toplam: 0, ts: serverTimestamp() });
        await setDoc(doc(db, "etkinlikler", ek.id, "skor", "anlik"), { p: {}, no: -1 });
        ctx.go("salvion", "id=" + ek.id);
      } catch (e) { F.bekle = false; ciz(); toast("Oluşturulamadı: " + (e.code || e.message)); }
    }
  }

  // ===================================================================== ODA
  async function oda(id) {
    const etkRef = doc(db, "etkinlikler", id), durumRef = doc(db, "etkinlikler", id, "durum", "anlik"), skorRef = doc(db, "etkinlikler", id, "skor", "anlik");
    let e0; try { const s = await getDoc(etkRef); if (!s.exists()) return root.replaceChildren(el("div", "empty", "Bu yarışma bulunamadı ya da silinmiş.")); e0 = { id, ...s.data() }; } catch (e) { return hata(e); }
    if (e0.stil !== "salvion") return root.replaceChildren(el("div", "empty", "Bu etkinlik türü bu sürümde desteklenmiyor."));
    const host = e0.olusturan === me.uid, oyuncu = !host && me.role === "student";
    const S = { e: e0, d: null, skor: { p: {} }, kat: new Map(), katildim: false, cev: {}, kontrol: {}, otomatik: true, ui: null, anahtar: null };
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
      const kalan = Math.max(0, (S.bitis - Date.now()) / 1000);
      u.bar.style.transform = "scaleX(" + Math.min(1, kalan / (S.sure || 1)) + ")"; u.sn.textContent = String(Math.ceil(kalan)); u.bar.parentNode.classList.toggle("az", kalan <= 5);
    }, 250);

    const taban = () => { const t = {}; if (S.d) for (const k of ["sayac", "toplam", "takim", "takimAd"]) if (S.d[k] !== undefined) t[k] = S.d[k]; return t; };
    const sayacHesap = () => { const s = {}; S.kat.forEach(k => { const a = k.sinifKey || "?"; s[a] = (s[a] || 0) + 1; }); return s; };
    function sayacPlanla() { clearTimeout(S.sy); S.sy = setTimeout(() => { if (S.d && S.d.durum === "bekleme") updateDoc(durumRef, { sayac: sayacHesap(), toplam: S.kat.size }).catch(() => {}); }, 2500); }

    // ---- düzenleyen işlemleri
    async function ac() {
      try { await updateDoc(etkRef, { durum: "canli", canliTs: serverTimestamp() }); } catch (e) { return toast("Oda açılamadı: " + (e.code || e.message)); }
      bildir("etkinlik", { id }).then(r => { if (r && !r.hata && r.gonderilen != null) toast("Bildirim " + r.gonderilen + " kişiye gönderildi."); }).catch(() => {});
    }
    async function basla() {
      const uids = [...S.kat.keys()]; if (!uids.length) return toast("Henüz kimse katılmadı.");
      const yeni = { sayac: sayacHesap(), toplam: uids.length };
      if (S.e.takimli) { const k = karistir(uids), n = k.length < 4 ? 1 : Math.max(2, Math.ceil(k.length / 5)), takim = {}; k.forEach((u, i) => { takim[u] = i % n; }); yeni.takim = takim; yeni.takimAd = Array.from({ length: n }, (_, i) => ISIMLER[i % ISIMLER.length] + " Takımı"); }
      await soruyaGec(0, yeni);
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
        const q = S.e.sorular[i], dg = S.anahtar.d[i], baz = (S.skor && S.skor.p) || {}; let p = {}; const sayi = [0, 0, 0, 0];
        if (S.skor && S.skor.no === i) p = baz;
        else {
          const [ds, ys] = await Promise.all([getDoc(durumRef), getDocs(query(collection(db, "etkinlikler", id, "yanitlar"), where("soruNo", "==", i)))]);
          const bas = ms(ds.data().bas), yari = q.t / 2, kz = {};
          ys.forEach(y => { const v = y.data(); if (!S.kat.has(v.uid)) return; if (v.secim >= 0 && v.secim < q.o.length) sayi[v.secim]++; if (v.secim === dg) { const gec = Math.max(0, (ms(v.ts) - bas) / 1000); kz[v.uid] = gec <= yari ? 1000 : Math.round(1000 - 400 * Math.min(1, (gec - yari) / yari)); } });
          S.kat.forEach((_, u) => { const b = baz[u] || [0, 0, 0], k1 = kz[u] || 0; p[u] = [b[0] + k1, k1, (b[2] || 0) + (kz[u] ? 1 : 0)]; });
          await setDoc(skorRef, { p, no: i, ts: serverTimestamp() });
        }
        const top = enIyi(p, 5);
        await setDoc(durumRef, { ...taban(), durum: "sonuc", soruNo: i, sure: q.t, dogru: dg, aciklama: S.anahtar.a[i] || "", dagilim: sayi, top, ts: serverTimestamp() });
      } catch (e) { S.kapaniyor = -1; toast("Sonuç yazılamadı: " + (e.code || e.message)); }
    }
    const enIyi = (p, n) => [...S.kat].map(([u, k]) => ({ ad: k.ad, k: k.sinifKey || "", p: (p[u] || [0])[0], g: (p[u] || [0, 0, 0])[2] || 0 })).sort((a, b) => b.p - a.p || b.g - a.g || a.ad.localeCompare(b.ad, "tr")).slice(0, n).map(({ ad, k, p }) => ({ ad, k, p }));
    async function bitir() {
      try {
        const p = (S.skor && S.skor.p) || {}, n = S.e.sorular.length, sinif = {}, takim = {}; let dsum = 0;
        S.kat.forEach((k, u) => { const v = p[u] || [0, 0, 0], a = k.sinifKey || "?"; dsum += v[2] || 0; (sinif[a] = sinif[a] || { p: 0, n: 0 }); sinif[a].p += v[0]; sinif[a].n++; const t = S.d && S.d.takim ? S.d.takim[u] : undefined; if (t !== undefined) { (takim[t] = takim[t] || { p: 0, n: 0 }); takim[t].p += v[0]; takim[t].n++; } });
        const siniflar = Object.entries(sinif).map(([k, v]) => ({ k, p: Math.round(v.p / v.n), n: v.n })).sort((a, b) => b.p - a.p);
        const takimlar = Object.entries(takim).map(([t, v]) => ({ ad: S.d.takimAd[+t], p: Math.round(v.p / v.n) })).sort((a, b) => b.p - a.p);
        const basari = S.kat.size ? Math.round(100 * dsum / (S.kat.size * n)) : 0;
        await setDoc(durumRef, { ...taban(), durum: "bitti", top: enIyi(p, 5), siniflar, takimlar, basari, soru: n, ts: serverTimestamp() });
        await updateDoc(etkRef, { durum: "bitti" });
      } catch (e) { S.ilerledi = -1; toast("Yarışma bitirilemedi: " + (e.code || e.message)); }
    }
    async function sil() { if (!confirm("Bu yarışma silinsin mi?")) return; try { await deleteDoc(etkRef); ctx.go("salvion"); } catch (e) { toast("Silinemedi: " + (e.code || e.message)); } }

    // ---- oyuncu işlemleri
    async function katil() {
      try { await setDoc(doc(db, "etkinlikler", id, "katilimcilar", me.uid), { uid: me.uid, ad: me.takmaAd || me.ad, sinifKey: sk(me), ts: serverTimestamp() }); S.katildim = true; ciz(); } catch (e) { toast("Katılınamadı: " + (e.code || e.message)); }
    }
    async function cevapla(i, k) {
      if (S.cev[i] !== undefined) return; S.cev[i] = k; ciz();
      try { await setDoc(doc(db, "etkinlikler", id, "yanitlar", me.uid + "_" + i), { uid: me.uid, soruNo: i, secim: k, ts: serverTimestamp() }); }
      catch (e) { S.cev[i] = -1; ciz(); toast("Süre dolduğu için cevabın alınamadı."); }
    }
    function sira() {
      const p = (S.skor && S.skor.p) || {}, b = p[me.uid]; if (!b) return null;
      const h = Object.values(p); return { sira: 1 + h.filter(x => x[0] > b[0]).length, n: h.length, puan: b[0], son: b[1], dg: b[2] || 0 };
    }
    const siraMetni = r => !r ? "" : r.sira <= Math.ceil(r.n / 2) ? r.sira + ". sıradasın · " + r.puan + " puan" : r.puan + " puanın var · sıradaki soruda yükselebilirsin";

    // ---- ekranlar
    function ust() {
      const k = el("div", "sv-ust"), a = el("a", "sv-geri", "← Yarışmalar"); a.href = "#/salvion";
      const d = S.d, durum = S.e.durum === "bitti" ? "Bitti" : S.e.durum === "canli" ? "Canlı" : "Planlı";
      k.append(a, el("b", "", S.e.baslik), el("span", "sv-rozet" + (S.e.durum === "canli" ? " canli" : ""), durum));
      return k;
    }
    function bos(b, m) { const k = el("section", "sv-kart sv-orta"); k.append(el("h2", "", b), el("p", "", m)); return k; }
    function ekran() {
      S.ui = null; const d = S.d || { durum: "bekleme" }, k = [ust()];
      if (S.e.durum === "bitti" || d.durum === "bitti") k.push(d.durum === "bitti" ? final(d) : bos("Yarışma bitti", "Sonuçlar hazırlanıyor…"));
      else if (S.e.durum === "planli") k.push(host ? hostPlanli() : bos("Oda henüz açılmadı", "Öğretmenin odayı açınca burada Katıl düğmesi çıkar. Bu sayfayı açık tutabilirsin."));
      else if (d.durum === "soru") k.push(soruEkrani(d, false));
      else if (d.durum === "sonuc") k.push(soruEkrani(d, true));
      else k.push(lobi(d));
      root.replaceChildren(...k);
    }
    function hostPlanli() {
      const k = el("section", "sv-kart sv-orta"); k.append(el("h2", "", "Oda hazır"), el("p", "", S.e.sorular.length + " soru · " + (S.e.kapsam === "okul" ? "tüm okul" : S.e.siniflar.join(", ")) + (S.e.takimli ? " · takımlı" : "") + ". Odayı açınca öğrencilere bildirim gider ve katılmaya başlarlar."));
      const b = el("div", "sv-barust"); b.append(dugme("Odayı aç", ac), dugme("Sil", sil, "btn sm ghost")); k.append(b); return k;
    }
    function lobi(d) {
      const k = el("section", "sv-kart sv-orta"), say = host ? sayacHesap() : (d.sayac || {}), top = host ? S.kat.size : (d.toplam || 0);
      k.append(el("h2", "", "Bekleme odası"), el("p", "sv-buyuk", String(top)), el("p", "", "kişi katıldı"));
      const c = el("div", "sv-chips"); Object.entries(say).sort((a, b) => a[0].localeCompare(b[0], "tr")).forEach(([a, n]) => c.append(el("span", "sv-chip sv-say", a + ": " + n))); k.append(c);
      if (host) {
        const isimler = el("div", "sv-isimler"); [...S.kat.values()].forEach(x => isimler.append(el("span", "", x.ad))); k.append(isimler);
        const b = el("div", "sv-barust"); b.append(dugme("Başlat", basla), dugme("Bitir", () => { if (confirm("Yarışma sonlandırılsın mı?")) bitir(); }, "btn sm ghost")); k.append(b);
      } else if (oyuncu) k.append(S.katildim ? el("p", "sv-ok", "Katıldın. Öğretmenin başlatmasını bekle.") : dugme("Katıl", katil, "btn"));
      else k.append(el("p", "", "İzleyici olarak buradasın."));
      return k;
    }
    function soruEkrani(d, sonuc) {
      const i = d.soruNo, q = S.e.sorular[i]; if (!q) return bos("Soru bulunamadı", "Sayfayı yenile.");
      const k = el("section", "sv-soru"), bas = el("div", "sv-satir");
      bas.append(el("span", "sv-sayi", "Soru " + (i + 1) + " / " + S.e.sorular.length));
      if (!sonuc) {
        const sn = el("span", "sv-sn", String(q.t)); bas.append(sn);
        if (S.bitisNo !== i) { S.bitisNo = i; S.bitis = Date.now() + q.t * 1000; S.sure = q.t; }
        const z = el("div", "sv-zaman"), b = el("i"); z.append(b); k.append(bas, z); S.ui = { bar: b, sn };
        if (oyuncu && S.katildim && S.cev[i] === undefined && !S.kontrol[i]) { S.kontrol[i] = true; getDoc(doc(db, "etkinlikler", id, "yanitlar", me.uid + "_" + i)).then(s => { if (s.exists()) { S.cev[i] = s.data().secim; ciz(); } }).catch(() => {}); }
      } else k.append(bas);
      if (oyuncu && !S.katildim && !sonuc) { const b = el("div", "sv-uyari"); b.append(el("span", "", "Henüz katılmadın. "), dugme("Şimdi katıl", katil, "btn sm")); k.append(b); }
      k.append(el("h2", "sv-s", q.s));
      if (q.gs) { const g = el("div", "sq-gorsel sv-g"); k.append(g); gorselCiz(g, q.gs); }
      const sik = el("div", "sv-sikler"), benim = S.cev[i], toplamC = sonuc ? (d.dagilim || []).reduce((a, b) => a + b, 0) : 0;
      q.o.forEach((t, j) => {
        const aktif = oyuncu && S.katildim && !sonuc && benim === undefined, b = el(aktif ? "button" : "div", "sv-sik sv-s" + j);
        if (aktif) { b.type = "button"; b.onclick = () => cevapla(i, j); }
        if (benim === j) b.classList.add("sec"); if (sonuc && d.dogru === j) b.classList.add("dogru");
        if (sonuc && toplamC) { const m = el("i", "sv-dag"); m.style.width = Math.round(100 * (d.dagilim[j] || 0) / toplamC) + "%"; b.append(m); }
        b.append(el("span", "sv-hrf", HARF[j]), el("span", "sv-mt", t)); if (sonuc && toplamC) b.append(el("span", "sv-yz", "%" + Math.round(100 * (d.dagilim[j] || 0) / toplamC)));
        sik.append(b);
      });
      k.append(sik);
      if (!sonuc) { if (benim !== undefined && benim >= 0) k.append(el("p", "sv-ok", "Cevabın alındı. Diğerlerini bekle.")); if (benim === -1) k.append(el("p", "sv-ok", "Bu soruda süre dolmuştu.")); }
      else {
        if (oyuncu) { const r = sira(), ok = benim === d.dogru; k.append(el("p", "sv-ger " + (ok ? "ok" : ""), ok ? "Doğru! +" + (r ? r.son : 0) + " puan" : benim === undefined || benim === -1 ? "Bu soruyu cevaplayamadın. Sıradakinde şansın var." : "Bu sefer olmadı. Doğru cevap: " + HARF[d.dogru]), el("p", "sv-sira", siraMetni(r))); }
        if (d.aciklama) k.append(el("p", "sv-ac", d.aciklama));
        k.append(liste5(d.top || []));
        if (host) {
          const b = el("div", "sv-barust"), son = i + 1 >= S.e.sorular.length;
          b.append(dugme(son ? "Sonuçları göster" : "Sonraki soru", () => ileri(i)));
          const o = dugme(S.otomatik ? "Otomatik: açık" : "Otomatik: kapalı", () => { S.otomatik = !S.otomatik; clearTimeout(S.tm); if (S.otomatik) S.tm = setTimeout(() => ileri(i), 9000); ciz(); }, "btn sm ghost"); b.append(o); k.append(b);
        }
      }
      if (host && !sonuc) { const b = el("div", "sv-barust"); b.append(dugme("Soruyu şimdi bitir", () => kapat(i), "btn sm ghost")); k.append(b); }
      return k;
    }
    function liste5(top) {
      const o = el("ol", "sv-top"); top.forEach(t => { const li = el("li"); li.append(el("b", "", t.ad), el("small", "", t.k), el("span", "", t.p + " puan")); o.append(li); }); return o;
    }
    function podyum(top) {
      const k = el("div", "sv-pod");
      [1, 0, 2].forEach(i => { const t = top[i]; if (!t) return; const s = el("div", "sv-pod-s p" + (i + 1)); s.append(el("span", "sv-pod-ad", t.ad), el("span", "sv-pod-p", t.p + " puan"), el("div", "sv-pod-blok", String(i + 1))); k.append(s); });
      requestAnimationFrame(() => requestAnimationFrame(() => k.classList.add("ac"))); return k;
    }
    function ilk3(L, benimMi, yaz) {
      const o = el("ol", "sv-top"), g = L.slice(0, 3); let ben = L.findIndex(benimMi);
      g.forEach((x, i) => { const li = yaz(x, i); if (benimMi(x)) li.classList.add("ben"); o.append(li); });
      if (ben >= 3) { const li = yaz(L[ben], ben); li.classList.add("ben"); o.append(li); }
      return o;
    }
    function final(d) {
      const k = el("section", "sv-soru"), r = sira();
      k.append(el("h2", "sv-s", "Yarışma bitti"), podyum(d.top || []));
      if (oyuncu && r) { k.append(el("p", "sv-ger ok", r.sira <= 3 ? "Harikaydın! " + r.sira + ". oldun." : "Katıldığın için teşekkürler!"), el("p", "sv-sira", r.dg + " doğru · " + siraMetni(r))); }
      if ((d.top || []).length > 3) k.append(liste5(d.top.slice(3)));
      if ((d.siniflar || []).length) { k.append(el("h3", "", "Sınıf yarışı")); k.append(el("small", "sv-not", "Sınıf puanı = sınıfın toplam puanı ÷ o sınıftan katılan kişi sayısı")); k.append(ilk3(d.siniflar, x => x.k === sk(me), (x, i) => { const li = el("li"); li.append(el("b", "", (i + 1) + ". " + x.k), el("small", "", x.n + " kişi"), el("span", "", x.p + " puan")); return li; })); }
      if ((d.takimlar || []).length) { const mt = S.d.takim && S.d.takim[me.uid] !== undefined ? S.d.takimAd[S.d.takim[me.uid]] : null; k.append(el("h3", "", "Takım yarışı")); k.append(ilk3(d.takimlar, x => x.ad === mt, (x, i) => { const li = el("li"); li.append(el("b", "", (i + 1) + ". " + x.ad), el("span", "", x.p + " puan (ortalama)")); return li; })); }
      const h = el("div", "sv-hedef"), b = el("i"); b.style.width = (d.basari || 0) + "%"; h.append(b); k.append(el("h3", "", "Ortak başarı: %" + (d.basari || 0)), h, el("small", "sv-not", "Herkesin doğru cevapları birlikte bu barı doldurdu."));
      return k;
    }
    ekran();
  }

  return id ? oda(id) : liste();
}
