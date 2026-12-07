// Görünüm: sablon (#/sablon). Salvion şablon kitaplığı: kendi sorularını yaz, paylaş, kitaplıktan oyun başlat.
//  salvionSablon/{id}              şablon (sorular cevapsız) · salvionSablon/{id}/gizli/anahtar  doğru cevaplar
//  Öğretmen/yönetici şablonu doğrudan yayınlanır; yetkili öğrencinin şablonu öğretmen onaylayana kadar "bekliyor" kalır.
//  Görseller yalnız öğretmen/yönetici ekler; tarayıcıda küçük JPEG'e çevrilir ve belgenin içinde saklanır (harici adres yok).
import { db } from "../firebase.js";
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { etkinlikKaydet, tipOf } from "./salvion.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Şablonlar</b><span id="svSub"></span></div></header><div class="sv" id="sv"></div>`;
export const max = "760px";

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const dugme = (x, fn, c = "btn sm") => { const b = el("button", c, x); b.type = "button"; b.onclick = fn; return b; };
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sk = m => m.sinif + "-" + m.sube;
const TURLER = [["sec", "Çoktan seçmeli"], ["dy", "Doğru / Yanlış"], ["emoji", "Emoji bilmecesi"], ["anket", "Anket (puansız)"], ["yaz", "Yazarak cevap"], ["sira", "Sıralama"]];
const TEMALAR = ["Genel kültür", "Sosyal bilimler", "İngilizce", "Matematik", "Fen", "Edebiyat", "Tarih-Coğrafya", "Eğlence", "Diğer"];
const DURUM = { yayinda: "Yayında", bekliyor: "Onay bekliyor", reddedildi: "Reddedildi" };
const MAXRESIM = 4;

async function jpegYap(file) {
  const url = URL.createObjectURL(file), img = new Image(); img.src = url;
  try { await img.decode(); } finally { URL.revokeObjectURL(url); }
  for (const boy of [800, 640, 480]) {
    const oran = Math.min(1, boy / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.naturalWidth * oran)); c.height = Math.max(1, Math.round(img.naturalHeight * oran));
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    for (const k of [0.78, 0.66, 0.54, 0.42]) { const u = c.toDataURL("image/jpeg", k); if (u.length < 95000) return u; }
  }
  throw new Error("Görsel çok büyük, daha küçük bir görsel dene.");
}

export default async function mount(ctx) {
  const me = ctx.me, root = ctx.$("sv"), yonetici = me.role === "teacher" || me.admin === true, yazar = yonetici || me.salvionYetki === true;
  ctx.$("svSub").textContent = "Şablon kitaplığı";
  const toast = m => { const t = el("div", "sv-toast", m); t.setAttribute("role", "status"); root.append(t); setTimeout(() => t.remove(), 4200); };
  const bosEkran = (b, m) => { const k = el("section", "sv-kart sv-orta"); k.append(el("h2", "", b), el("p", "", m)); const a = el("a", "btn sm", "← Yarışmalar"); a.href = "#/salvion"; a.style.textDecoration = "none"; k.append(a); root.replaceChildren(k); };
  if (!yazar) return bosEkran("Bu bölüm yetkililere açık", "Şablon hazırlamak ve paylaşılan şablonlarla oyun başlatmak için öğretmeninden Salvion yetkisi istemelisin.");
  if (!me.okulId) return bosEkran("Okul bilgin bulunamadı", "Yönetici hesabında bir okul seçili olmalı.");

  let sekme = "kitap";
  const kisi = x => (x.rol === "student" ? "Öğrenci" : "Öğretmen") + " · " + (x.olusturanAd || "");
  const menu = () => {
    const m = el("div", "sv-chips sv-sekme"), A = [["kitap", "Kitaplık"], ["benim", "Şablonlarım"]]; if (yonetici) A.push(["onay", "Onay bekleyenler"], ["yetki", "Yetkili öğrenciler"]);
    A.forEach(([k, t]) => { const b = el("button", "sv-chip", t); b.type = "button"; b.setAttribute("aria-pressed", sekme === k ? "true" : "false"); b.onclick = () => { sekme = k; goster(); }; m.append(b); }); return m;
  };
  const ustBar = () => { const b = el("div", "sv-barust"), a = el("a", "btn sm ghost", "← Yarışmalar"); a.href = "#/salvion"; a.style.textDecoration = "none"; b.append(a, dugme("Yeni şablon", () => duzenle(null))); return b; };
  async function goster() {
    const kap = el("div", "sv-liste"); root.replaceChildren(ustBar(), menu(), kap);
    try {
      if (sekme === "kitap") await kitap(kap); else if (sekme === "benim") await benim(kap); else if (sekme === "onay") await onay(kap); else await yetki(kap);
    } catch (e) { kap.replaceChildren(el("div", "empty", "Okunamadı: " + (e.code || e.message))); }
  }
  const getir = async (...filtre) => { const sn = await getDocs(query(collection(db, "salvionSablon"), where("okulId", "==", me.okulId), ...filtre)); return sn.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => ((b.ts && b.ts.toMillis ? b.ts.toMillis() : 0) - (a.ts && a.ts.toMillis ? a.ts.toMillis() : 0))); };
  function kart(x, ek) {
    const k = el("article", "sv-kart"), r = el("div", "sv-satir"); r.append(el("b", "", x.baslik), el("span", "sv-rozet" + (x.durum === "yayinda" ? " canli" : ""), DURUM[x.durum] || x.durum));
    k.append(r, el("small", "", (x.sayi || (x.sorular || []).length) + " soru · " + (x.tema || "Genel") + " · " + kisi(x)));
    if (x.aciklama) k.append(el("p", "sv-aciklama", x.aciklama));
    const b = el("div", "sv-barust"); ek(b); k.append(b); return k;
  }
  async function kitap(kap) {
    const L = await getir(where("durum", "==", "yayinda"));
    kap.replaceChildren(...(L.length ? L.map(x => kart(x, b => { b.append(dugme("Bu şablonla oyna", () => oyna(x), "btn sm fcta")); if (x.olusturan === me.uid) b.append(dugme("Düzenle", () => duzenle(x), "btn sm ghost")); if (x.olusturan === me.uid || yonetici) b.append(dugme("Sil", () => sil(x), "btn sm ghost")); })) : [el("div", "empty", "Kitaplıkta henüz şablon yok. “Yeni şablon” ile ilkini sen ekle.")]));
  }
  async function benim(kap) {
    const L = await getir(where("olusturan", "==", me.uid));
    kap.replaceChildren(...(L.length ? L.map(x => kart(x, b => { if (x.durum === "yayinda") b.append(dugme("Oyna", () => oyna(x), "btn sm fcta")); b.append(dugme("Düzenle", () => duzenle(x), "btn sm ghost"), dugme("Sil", () => sil(x), "btn sm ghost")); })) : [el("div", "empty", "Henüz şablon hazırlamadın.")]));
  }
  async function onay(kap) {
    const L = await getir(where("durum", "==", "bekliyor"));
    kap.replaceChildren(...(L.length ? L.map(x => kart(x, b => { b.append(dugme("İncele ve karar ver", () => incele(x), "btn sm fcta")); })) : [el("div", "empty", "Onay bekleyen şablon yok.")]));
  }
  async function sil(x) {
    if (!confirm("“" + x.baslik + "” silinsin mi?")) return;
    try { await deleteDoc(doc(db, "salvionSablon", x.id, "gizli", "anahtar")).catch(() => {}); await deleteDoc(doc(db, "salvionSablon", x.id)); toast("Silindi."); goster(); } catch (e) { toast("Silinemedi: " + (e.code || e.message)); }
  }
  // ---- onay: sorular ve doğru cevaplar gösterilir
  function sorular(x, ank) {
    const o = el("div", "sv-incele");
    x.sorular.forEach((q, n) => {
      const k = el("div", "sv-iq"), tip = tipOf(q), dg = ank.d[n]; k.append(el("b", "", (n + 1) + ". " + q.s)); if (q.im && /^data:image\/jpeg;base64,/.test(q.im)) { const im = el("img", "sv-im"); im.src = q.im; im.alt = ""; k.append(im); }
      if (tip === "yaz") k.append(el("small", "", "Kabul edilen: " + String(dg).split("|").join(" · ")));
      else if (tip === "sira") k.append(el("small", "", "Doğru sıra: " + String(dg).split("").map(i => q.o[+i]).join(" → ")));
      else (q.o || []).forEach((t, j) => k.append(el("small", dg === j ? "sv-dg" : "", (dg === j ? "✓ " : "· ") + t)));
      if (ank.a[n]) k.append(el("small", "sv-not", "Açıklama: " + ank.a[n])); o.append(k);
    });
    return o;
  }
  async function incele(x) {
    let ank; try { ank = (await getDoc(doc(db, "salvionSablon", x.id, "gizli", "anahtar"))).data(); } catch (e) { return toast("Okunamadı: " + (e.code || e.message)); }
    const k = el("section", "sv-kart"), b = el("div", "sv-barust"); k.append(el("h2", "", x.baslik), el("small", "", kisi(x) + " · " + x.sorular.length + " soru"), sorular(x, ank));
    const karar = async d => { try { await updateDoc(doc(db, "salvionSablon", x.id), { durum: d }); toast(d === "yayinda" ? "Şablon yayınlandı." : "Şablon reddedildi."); sekme = "onay"; goster(); } catch (e) { toast("Kaydedilemedi: " + (e.code || e.message)); } };
    b.append(dugme("Onayla ve yayınla", () => karar("yayinda"), "btn sm fcta"), dugme("Reddet", () => karar("reddedildi"), "btn sm ghost"), dugme("Geri", goster, "btn sm ghost")); k.append(b);
    root.replaceChildren(k);
  }
  // ---- yetkili öğrenciler (öğretmen / yönetici)
  async function yetki(kap) {
    const siniflar = (await getDocs(query(collection(db, "siniflar"), where("okulId", "==", me.okulId)))).docs.map(d => d.data()).sort((a, b) => sk(a).localeCompare(sk(b), "tr"));
    const liste = el("div", "sv-liste"), seg = el("div", "sv-chips");
    kap.replaceChildren(el("p", "sv-not", "Yetki verdiğin öğrenci şablon hazırlayabilir (onayına kadar yayınlanmaz) ve yayınlanmış şablonlarla yalnızca kendi sınıfı için yarışma başlatabilir."), seg, liste);
    siniflar.forEach(s => { const b = el("button", "sv-chip", sk(s)); b.type = "button"; b.onclick = async () => { [...seg.children].forEach(c => c.setAttribute("aria-pressed", c === b ? "true" : "false")); await ogrenciler(liste, s); }; seg.append(b); });
    if (!siniflar.length) liste.append(el("div", "empty", "Okulunda sınıf bulunamadı."));
  }
  async function ogrenciler(liste, s) {
    liste.replaceChildren(el("p", "sv-not", "Yükleniyor…"));
    let L; try { L = (await getDocs(query(collection(db, "users"), where("okulId", "==", me.okulId), where("role", "==", "student"), where("sinif", "==", s.sinif), where("sube", "==", s.sube)))).docs.map(d => ({ id: d.id, ...d.data() })); } catch (e) { return liste.replaceChildren(el("div", "empty", "Okunamadı: " + (e.code || e.message))); }
    L.sort((a, b) => (a.ad + a.soyad).localeCompare(b.ad + b.soyad, "tr"));
    liste.replaceChildren(...(L.length ? L.map(u => {
      const k = el("article", "sv-kart sv-yetkisatir"), ad = el("b", "", (u.ad || "") + " " + (u.soyad || "")), d = dugme(u.salvionYetki ? "Yetkiyi kaldır" : "Yetki ver", async () => {
        try { await updateDoc(doc(db, "users", u.id), { salvionYetki: !u.salvionYetki }); u.salvionYetki = !u.salvionYetki; d.textContent = u.salvionYetki ? "Yetkiyi kaldır" : "Yetki ver"; rozet.textContent = u.salvionYetki ? "Yetkili" : ""; } catch (e) { toast("Kaydedilemedi: " + (e.code || e.message)); }
      }, "btn sm ghost"), rozet = el("span", "sv-rozet canli", u.salvionYetki ? "Yetkili" : ""); k.append(ad, rozet, d); return k;
    }) : [el("div", "empty", "Bu sınıfta öğrenci bulunamadı.")]));
  }
  // ---- şablondan oyun başlat
  async function oyna(x) {
    let ank; try { ank = (await getDoc(doc(db, "salvionSablon", x.id, "gizli", "anahtar"))).data(); } catch (e) { return toast("Şablon okunamadı: " + (e.code || e.message)); }
    let siniflar = []; if (yonetici) { try { siniflar = (await getDocs(query(collection(db, "siniflar"), where("okulId", "==", me.okulId)))).docs.map(d => sk(d.data())).sort((a, b) => a.localeCompare(b, "tr")); } catch (_) {} }
    const F = { sure: 20, kapsam: yonetici ? "okul" : "siniflar", sec: new Set(), takimli: false, bekle: false };
    ciz();
    function ciz() {
      const f = el("section", "sv-kart sv-form anim"), gr = (L, aktif, fn) => { const g = el("div", "sv-seg"); L.forEach(([v, t]) => { const b = el("button", "sv-chip", t); b.type = "button"; b.setAttribute("aria-pressed", aktif(v) ? "true" : "false"); b.onclick = () => fn(v); g.append(b); }); return g; };
      const alan = (t, ...c) => { const g = el("div", "sv-alan"); g.append(el("label", "", t), ...c); return g; };
      f.append(el("h2", "", x.baslik), el("small", "", x.sorular.length + " soru · " + kisi(x)));
      f.append(alan("Her soru için süre", gr([15, 20, 30, 45, 60].map(v => [v, v + " sn"]), v => F.sure === v, v => { F.sure = v; ciz(); })));
      if (yonetici) {
        f.append(alan("Kimler katılır?", gr([["okul", "Tüm okul"], ["siniflar", "Seçili sınıflar"]], v => F.kapsam === v, v => { F.kapsam = v; ciz(); })));
        if (F.kapsam === "siniflar") f.append(alan("Sınıflar (en çok 8)", siniflar.length ? gr(siniflar.map(v => [v, v]), v => F.sec.has(v), v => { if (F.sec.has(v)) F.sec.delete(v); else if (F.sec.size < 8) F.sec.add(v); ciz(); }) : el("small", "sv-not", "Sınıf bulunamadı.")));
      } else f.append(el("small", "sv-not", "Yarışma yalnızca kendi sınıfın (" + sk(me) + ") için açılır."));
      f.append(alan("Oyun biçimi", gr([[false, "Bireysel"], [true, "Rastgele takımlar"]], v => F.takimli === v, v => { F.takimli = v; ciz(); })));
      const b = el("div", "sv-barust"); b.append(dugme(F.bekle ? "Oluşturuluyor…" : "Yarışmayı oluştur", basla), dugme("Vazgeç", goster, "btn sm ghost")); f.append(b); root.replaceChildren(f);
    }
    async function basla() {
      if (F.bekle) return; const siniflarSec = yonetici ? [...F.sec] : [sk(me)];
      if (F.kapsam === "siniflar" && !siniflarSec.length) return toast("En az bir sınıf seç.");
      F.bekle = true; ciz(); const d = [], a = [];
      const S = x.sorular.map((q, n) => {
        let o = (q.o || []).slice(), dg = ank.d[n]; const tur = q.tur || "sec";
        if ((tur === "sec" || tur === "emoji") && o.length > 1) { const ix = karistir(o.map((_, i) => i)); o = ix.map(i => q.o[i]); dg = ix.indexOf(dg); }
        d.push(dg); a.push(ank.a[n] || ""); const y = { ...q, o, t: F.sure }; return y;
      });
      try { const id = await etkinlikKaydet(me, { baslik: x.baslik, aciklama: x.tema || "Şablon", kapsam: F.kapsam, siniflar: siniflarSec, takimli: F.takimli, sorular: S, d, a }); ctx.go("salvion", "id=" + id); }
      catch (e) { F.bekle = false; ciz(); toast("Oluşturulamadı: " + (e.code || e.message)); }
    }
  }
  // ---- editör
  async function duzenle(mevcut) {
    const Q = [], F = { baslik: mevcut ? mevcut.baslik : "", tema: mevcut ? mevcut.tema || "Genel kültür" : "Genel kültür", aciklama: mevcut ? mevcut.aciklama || "" : "", bekle: false };
    const yeniSoru = () => ({ tur: "sec", s: "", o: ["", "", "", ""], dogru: 0, items: ["", "", "", ""], yaz: "", a: "", im: null });
    if (mevcut) {
      let ank; try { ank = (await getDoc(doc(db, "salvionSablon", mevcut.id, "gizli", "anahtar"))).data(); } catch (e) { return toast("Okunamadı: " + (e.code || e.message)); }
      mevcut.sorular.forEach((o, n) => { const q = yeniSoru(), dg = ank.d[n]; q.tur = o.tur || "sec"; q.s = o.s; q.a = ank.a[n] || ""; q.im = o.im || null;
        if (q.tur === "dy") q.dogru = dg; else if (q.tur === "yaz") q.yaz = String(dg).split("|").join(", "); else if (q.tur === "sira") String(dg).split("").map(i => o.o[+i]).forEach((t, i) => { q.items[i] = t; }); else { o.o.forEach((t, i) => { q.o[i] = t; }); q.dogru = dg >= 0 ? dg : 0; } Q.push(q); });
    } else Q.push(yeniSoru());
    ciz();
    function ciz() {
      const f = el("div", "sv-form anim"), alan = (t, ...c) => { const g = el("div", "sv-alan"); g.append(el("label", "", t), ...c); return g; };
      const girdi = (deger, ph, uz, fn, tag = "input") => { const i = el(tag); if (tag === "input") i.type = "text"; i.maxLength = uz; i.placeholder = ph; i.value = deger; i.oninput = () => fn(i.value); return i; };
      const ad = girdi(F.baslik, "Şablonun adı", 80, v => { F.baslik = v; }), tema = el("select"); TEMALAR.forEach(t => { const o = el("option", "", t); o.value = t; if (t === F.tema) o.selected = true; tema.append(o); }); tema.onchange = () => { F.tema = tema.value; };
      f.append(el("h2", "sv-ba", mevcut ? "Şablonu düzenle" : "Yeni şablon"), alan("Ad", ad), alan("Konu", tema), alan("Kısa açıklama (isteğe bağlı)", girdi(F.aciklama, "Örn. 10. sınıf felsefe tekrarı", 300, v => { F.aciklama = v; })));
      Q.forEach((q, n) => f.append(soruKarti(q, n, girdi)));
      const ek = el("div", "sv-barust"); if (Q.length < 30) ek.append(dugme("+ Soru ekle", () => { Q.push(yeniSoru()); ciz(); }, "btn sm"));
      f.append(ek, el("small", "sv-not", yonetici ? "Kaydedince şablon hemen kitaplıkta yayınlanır." : "Kaydedince şablon öğretmenin onayına gider; onaylanınca kitaplıkta görünür."));
      const b = el("div", "sv-ozetbar"), bt = el("div", "sv-barust"); bt.append(dugme(F.bekle ? "Kaydediliyor…" : "Kaydet", kaydet), dugme("Vazgeç", goster, "btn sm ghost")); b.append(el("b", "", Q.length + " soru"), bt); f.append(b);
      const yer = window.scrollY; root.replaceChildren(f); window.scrollTo(0, yer);
    }
    function soruKarti(q, n, girdi) {
      const k = el("section", "sv-soruk"), ust = el("div", "sv-satir"), t = el("select"); TURLER.forEach(([v, ad]) => { const o = el("option", "", ad); o.value = v; if (v === q.tur) o.selected = true; t.append(o); }); t.onchange = () => { q.tur = t.value; ciz(); };
      const islem = el("div", "sv-islem"); islem.append(dugme("▲", () => { if (n > 0) { [Q[n - 1], Q[n]] = [Q[n], Q[n - 1]]; ciz(); } }, "sv-x"), dugme("▼", () => { if (n < Q.length - 1) { [Q[n + 1], Q[n]] = [Q[n], Q[n + 1]]; ciz(); } }, "sv-x"), dugme("×", () => { if (Q.length > 1) { Q.splice(n, 1); ciz(); } }, "sv-x"));
      ust.append(el("b", "", "Soru " + (n + 1)), t, islem); k.append(ust);
      k.append(girdi(q.s, q.tur === "emoji" ? "Emojilerle yaz: 🌍✈️🗼 → ?" : q.tur === "dy" ? "Doğru ya da yanlış olabilecek bir ifade yaz" : "Soru metni", 200, v => { q.s = v; }, "textarea"));
      if (q.tur === "sec" || q.tur === "emoji" || q.tur === "anket") { const L = el("div", "sv-secenekler"); for (let i = 0; i < 4; i++) { const r = el("div", "sv-sat"); if (q.tur !== "anket") { const d = el("input"); d.type = "radio"; d.name = "dg" + n; d.checked = q.dogru === i; d.setAttribute("aria-label", "Doğru cevap"); d.onchange = () => { q.dogru = i; }; r.append(d); } r.append(girdi(q.o[i], "Şık " + "ABCD"[i] + (i > 1 ? " (isteğe bağlı)" : ""), 80, v => { q.o[i] = v; })); L.append(r); } k.append(L, el("small", "sv-not", q.tur === "anket" ? "Anketin doğru cevabı yoktur; sonuçta dağılım gösterilir." : "Doğru şıkkı soldaki daireyle işaretle.")); }
      else if (q.tur === "dy") { const g = el("div", "sv-seg"); [["Doğru", 0], ["Yanlış", 1]].forEach(([ad, v]) => { const b = el("button", "sv-chip", ad); b.type = "button"; b.setAttribute("aria-pressed", q.dogru === v ? "true" : "false"); b.onclick = () => { q.dogru = v; ciz(); }; g.append(b); }); k.append(el("small", "sv-not", "Bu ifadenin doğru cevabı:"), g); }
      else if (q.tur === "yaz") k.append(girdi(q.yaz, "Kabul edilen cevaplar, virgülle ayır (örn. istanbul, stanbul)", 120, v => { q.yaz = v; }), el("small", "sv-not", "Büyük/küçük harf, Türkçe karakter ve noktalama farkı önemsenmez."));
      else { const L = el("div", "sv-secenekler"); for (let i = 0; i < 4; i++) { const r = el("div", "sv-sat"); r.append(el("span", "sv-no", String(i + 1)), girdi(q.items[i], i + 1 + ". sıradaki" + (i > 2 ? " (isteğe bağlı)" : ""), 60, v => { q.items[i] = v; })); L.append(r); } k.append(L, el("small", "sv-not", "Öğeleri DOĞRU SIRAYLA yaz; öğrenciler karışık görür.")); }
      k.append(girdi(q.a, "Açıklama (isteğe bağlı, sonuçta gösterilir)", 200, v => { q.a = v; }));
      if (yonetici) {
        const r = el("div", "sv-resim"), im = Q.filter(x => x.im).length;
        if (q.im) { const i = el("img", "sv-im"); i.src = q.im; i.alt = ""; r.append(i, dugme("Görseli kaldır", () => { q.im = null; ciz(); }, "btn sm ghost")); }
        else if (im < MAXRESIM) { const l = el("label", "btn sm ghost", "Görsel ekle"), d = el("input"); d.type = "file"; d.accept = "image/*"; d.hidden = true; d.onchange = async () => { const dosya = d.files && d.files[0]; if (!dosya) return; try { q.im = await jpegYap(dosya); ciz(); } catch (e) { toast(e.message || "Görsel eklenemedi."); } }; l.append(d); r.append(l, el("small", "sv-not", "Görsel küçültülür ve fotoğraf bilgileri silinir. Çocukların yüzü görünen fotoğraf kullanma.")); }
        k.append(r);
      }
      return k;
    }
    function derle() {
      const sorular = [], d = [], a = []; if (!F.baslik.trim()) throw new Error("Şablona bir ad ver.");
      Q.forEach((q, n) => {
        const s = q.s.trim(), no = (n + 1) + ". soru: "; if (!s) throw new Error(no + "metin boş."); const o = { id: "q" + (n + 1), s: s.slice(0, 200) }; if (q.tur !== "sec") o.tur = q.tur; if (q.im) o.im = q.im; let dg;
        if (q.tur === "dy") { o.o = ["Doğru", "Yanlış"]; dg = q.dogru === 1 ? 1 : 0; }
        else if (q.tur === "yaz") { const alt = q.yaz.split(",").map(x => x.trim().replace(/\|/g, "")).filter(Boolean); if (!alt.length) throw new Error(no + "en az bir kabul edilen cevap yaz."); o.o = []; dg = alt.join("|").slice(0, 120); }
        else if (q.tur === "sira") { const it = q.items.map(x => x.trim().slice(0, 60)).filter(Boolean); if (it.length < 3) throw new Error(no + "en az 3 öğe yaz."); let perm; do perm = karistir(it.map((_, i) => i)); while (perm.every((v, i) => v === i)); o.o = perm.map(i => it[i]); dg = it.map((_, j) => perm.indexOf(j)).join(""); }
        else { const L = q.o.map((t, i) => ({ t: t.trim().slice(0, 80), i })).filter(x => x.t); if (L.length < 2) throw new Error(no + "en az 2 şık yaz."); o.o = L.map(x => x.t); if (q.tur === "anket") dg = -1; else { dg = L.findIndex(x => x.i === q.dogru); if (dg < 0) throw new Error(no + "doğru şık boş bir şık olamaz."); } }
        sorular.push(o); d.push(dg); a.push(q.a.trim().slice(0, 200));
      });
      return { sorular, d, a };
    }
    async function kaydet() {
      if (F.bekle) return; let r; try { r = derle(); } catch (e) { return toast(e.message); }
      F.bekle = true; ciz();
      const durum = yonetici ? "yayinda" : "bekliyor", ortak = { baslik: F.baslik.trim().slice(0, 80), aciklama: F.aciklama.trim().slice(0, 300), tema: F.tema, sorular: r.sorular, sayi: r.sorular.length, durum, ts: serverTimestamp() };
      try {
        if (mevcut) { await setDoc(doc(db, "salvionSablon", mevcut.id, "gizli", "anahtar"), { d: r.d, a: r.a }); await updateDoc(doc(db, "salvionSablon", mevcut.id), ortak); }
        else { const ref = doc(collection(db, "salvionSablon")); await setDoc(ref, { okulId: me.okulId, olusturan: me.uid, olusturanAd: (me.ad + " " + (me.soyad || "")).trim().slice(0, 80), rol: me.role === "student" ? "student" : "teacher", ...ortak }); await setDoc(doc(db, "salvionSablon", ref.id, "gizli", "anahtar"), { d: r.d, a: r.a }); }
        toast(yonetici ? "Şablon yayınlandı." : "Şablon onaya gönderildi."); sekme = "benim"; goster();
      } catch (e) { F.bekle = false; ciz(); toast("Kaydedilemedi: " + (e.code || e.message)); }
    }
  }
  goster();
}
