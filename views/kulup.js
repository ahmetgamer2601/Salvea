// Kulüpler: kurulum, üyelik onayı, toplantı/etkinlik kaydı, takvim, rapor. Tüm kullanıcı metni textContent ile basılır.
import { db } from "../firebase.js";
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, collection, query, where, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { KULUP, gun, hafta, kalan } from "../kulup-veri.js";
export const html = `<div class="kl" id="kl"></div>`;
export const max = "720px";
const IK = { kalp: "M12 20s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z", yaprak: "M5 19C4 9 11 4 20 4c0 10-6 16-15 15zm1-1l9-9", el: "M8 12V5a1.5 1.5 0 013 0v5V3.500a1.5 1.5 0 013 0V10V5a1.5 1.5 0 013 0v9a7 7 0 01-12 5l-3-6c2-2 3 0 4 1", kalkan: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", sutun: "M4 9l8-5 8 5zm2 2v7m4-7v7m4-7v7m4-7v7M3 20h18", soz: "M4 5h16v11H10l-5 4v-4H4z", nota: "M9 18a3 2.500 0 11-3-2.500c1 0 3 .5 3 2.500V5l10-2v13a3 2.500 0 11-3-2.500", firca: "M20 4L10 14m-3 1c-3 0-2 4-4 5 4 1 8 0 7-3z", kitap: "M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zm0 0v14", ampul: "M9 18h6m-5 3h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11z" };
const tr = t => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

export default async function mount(ctx) {
  if (!document.getElementById("kl-css")) { const l = document.createElement("link"); l.id = "kl-css"; l.rel = "stylesheet"; l.href = "kulup.css?v=1"; document.head.append(l); }
  const kok = ctx.$("kl"), me = ctx.me, okul = me.okulId, ogr = me.role === "student", adSoyad = me.ad + " " + me.soyad;
  const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
  const btn = (m, f, c = "kl-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = async () => { b.disabled = true; try { await f(); } catch (_) { alert("İşlem yapılamadı. İnterneti ve yetkini kontrol et."); } b.disabled = false; }; return b; };
  const amblem = slug => { const k = KULUP.find(x => x[0] === slug), a = el("span", "kl-amblem"); a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[k ? k[3] : "ampul"]}"/></svg>`; return a; };
  const renk = (e, slug) => { e.style.setProperty("--r", (KULUP.find(x => x[0] === slug) || [0, 0, "#2f6f55"])[2]); return e; };
  const giris = (tip, yer, max) => { const i = el(tip === "textarea" ? "textarea" : "input", "kl-giris"); if (tip !== "textarea") i.type = tip; i.placeholder = yer; i.setAttribute("aria-label", yer); if (max) i.maxLength = max; return i; };
  if (!okul) { kok.textContent = "Kulüpler için bir okula bağlı olman gerekiyor."; return; }
  const liste = async (kol, ...k) => (await getDocs(query(collection(db, kol), where("okulId", "==", okul), ...k, limit(300)))).docs.map(d => ({ id: d.id, ...d.data() }));
  let ayar, kulupler, kayitlar, uyelik;
  async function yukle() {
    kok.replaceChildren(el("div", "kl-bekle"));
    try {
      [ayar, kulupler, kayitlar] = await Promise.all([getDoc(doc(db, "kulupAyar", okul)).then(d => d.data() || {}), liste("kulupler"), liste("kulupKayit")]);
      uyelik = ogr ? (await getDoc(doc(db, "kulupUyelik", me.uid))).data() : null; ana();
    } catch (_) { kok.replaceChildren(el("p", "kl-bos", "Kulüpler yüklenemedi. Firebase kuralları yayınlandı mı?"), btn("Tekrar dene", yukle)); }
  }
  const baslik = (b, a) => { const h = el("header", "kl-tepe"); h.append(el("h1", "", b), el("p", "", a)); return h; };
  const takvim = ids => [...kayitlar.filter(k => ids.includes(k.kulup) && k.tarih >= gun()), ...kulupler.filter(k => ids.includes(k.id)).map(k => { const h = hafta(k.slug); return h && { ...h, kulup: k.id }; }).filter(Boolean)].sort((a, b) => a.tarih.localeCompare(b.tarih)).slice(0, 8);
  function takvimKutu(ids) {
    const s = el("section", "kl-takvim"); s.append(el("h2", "", "Yaklaşanlar"));
    const L = takvim(ids); if (!L.length) s.append(el("p", "kl-bos", "Henüz planlanan bir şey yok."));
    L.forEach(o => { const k = kulupler.find(x => x.id === o.kulup), r = renk(el("div", "kl-olay"), k?.slug), g = el("div", "kl-yaprak"); g.append(el("b", "", new Date(o.tarih).getDate()), el("small", "", new Date(o.tarih).toLocaleDateString("tr-TR", { month: "short" }))); const m = el("div"); m.append(el("strong", "", o.baslik), el("span", "", `${k?.ad || ""} · ${kalan(o.tarih) <= 0 ? "bugün" : kalan(o.tarih) + " gün kaldı"}`)); r.append(g, m); s.append(r); });
    return s;
  }
  const kart = (k, i) => { const b = renk(el("article", "kl-kart"), k.slug); b.style.animationDelay = i * 60 + "ms"; const ay = gun().slice(0, 7); b.append(amblem(k.slug), el("h3", "", k.ad), el("p", "", "Danışman: " + k.danismanAd)); if (!ogr && !kayitlar.some(x => x.kulup === k.id && x.tur === "toplanti" && x.tarih.startsWith(ay))) b.append(el("em", "kl-uyari", "Bu ay toplanmadı")); return b; };
  function ana() {
    const izgara = el("div", "kl-izgara");
    if (ogr) {
      if (!ayar.tamam) return kok.replaceChildren(baslik("Kulüpler", "Öğretmenlerin kulüpleri hazırlıyor. Tamamlanınca burada seçeceksin."));
      const benim = uyelik && kulupler.find(k => k.id === uyelik.kulup);
      if (benim) return detay(benim);
      kulupler.forEach((k, i) => { const c = kart(k, i); c.append(btn("Bu kulüpteyim", async () => { if (!confirm(k.ad + " kulübünü seçiyorsun. Öğretmenin onaylayacak.")) return; await setDoc(doc(db, "kulupUyelik", me.uid), { okulId: okul, kulup: k.id, ad: adSoyad, sinif: me.sinif + "-" + me.sube, durum: "bekliyor", ts: serverTimestamp() }); await yukle(); })); izgara.append(c); });
      return kok.replaceChildren(baslik("Hangi kulüptesin?", "Okulda kayıtlı olduğun kulübü seç."), izgara);
    }
    const benimkiler = kulupler.filter(k => k.danisman === me.uid);
    kulupler.forEach((k, i) => { const c = kart(k, i); if (k.danisman === me.uid) c.append(btn("Kulübü yönet", () => detay(k))); izgara.append(c); });
    const kur = el("section", "kl-kur"); kur.append(el("h2", "", "Danışmanı olduğun kulübü ekle"));
    const cip = el("div", "kl-cipler");
    const ekle = async (slug, ad) => { await setDoc(doc(db, "kulupler", okul + "_" + slug), { okulId: okul, slug, ad, danisman: me.uid, danismanAd: adSoyad }); await yukle(); };
    KULUP.filter(k => !kulupler.some(x => x.slug === k[0])).forEach(k => cip.append(renk(btn("+ " + k[1], () => ekle(k[0], k[1]), "kl-cip"), k[0])));
    const ozel = giris("text", "Listede yoksa kulüp adı", 60);
    kur.append(cip, ozel, btn("Bu adla ekle", async () => { const ad = ozel.value.trim(); if (ad) await ekle("ozel" + Date.now().toString(36), ad); }, "kl-btn ikinci"),
      btn(ayar.tamam ? "Seçim açık. Kapat" : "Tüm kulüpler tamam, öğrencilere sor", async () => { await setDoc(doc(db, "kulupAyar", okul), { tamam: !ayar.tamam, ts: serverTimestamp() }); await yukle(); }));
    kok.replaceChildren(baslik("Kulüpler", `${kulupler.length} kulüp kayıtlı`), ...(benimkiler.length ? [takvimKutu(benimkiler.map(k => k.id))] : []), izgara, kur);
  }
  async function detay(k) {
    const yonet = !ogr && k.danisman === me.uid, tepe = renk(el("header", "kl-tepe renkli"), k.slug); tepe.append(amblem(k.slug), el("h1", "", k.ad), el("p", "", "Danışman: " + k.danismanAd));
    const P = [tepe]; if (!ogr) P.unshift(btn("‹ Tüm kulüpler", ana, "kl-geri"));
    if (ogr && uyelik.durum !== "onayli") P.push(el("p", "kl-bildirim", "Seçimin danışman öğretmenin onayını bekliyor."));
    P.push(takvimKutu([k.id]));
    const gecmis = kayitlar.filter(x => x.kulup === k.id).sort((a, b) => b.tarih.localeCompare(a.tarih));
    let uyeler = [];
    if (yonet) {
      uyeler = await liste("kulupUyelik", where("kulup", "==", k.id));
      const s = el("section"); s.append(el("h2", "", `Üyeler (${uyeler.filter(u => u.durum === "onayli").length})`));
      uyeler.sort((a, b) => a.durum.localeCompare(b.durum)).forEach(u => { const r = el("div", "kl-uye"), ref = doc(db, "kulupUyelik", u.id); r.append(el("span", "", `${u.ad} · ${u.sinif}`)); if (u.durum !== "onayli") r.append(btn("Onayla", async () => { await updateDoc(ref, { durum: "onayli" }); await detay(k); }, "kl-kucuk")); r.append(btn("Çıkar", async () => { if (confirm(u.ad + " kulüpten çıkarılsın mı?")) { await deleteDoc(ref); await detay(k); } }, "kl-kucuk sil")); s.append(r); });
      const f = el("section", "kl-form"), tur = el("select", "kl-giris"); [["toplanti", "Toplantı"], ["etkinlik", "Etkinlik"]].forEach(([v, a]) => { const o = el("option", "", a); o.value = v; tur.append(o); });
      const b = giris("text", "Başlık", 80), t = giris("date", "Tarih"), sa = giris("number", "Toplum hizmeti saati (yoksa boş)"), n = giris("textarea", "Gündem, görev dağılımı, kararlar", 600); t.value = gun();
      f.append(el("h2", "", "Kayıt ekle"), tur, b, t, sa, n, btn("Kaydet", async () => { if (!b.value.trim() || !t.value) return alert("Başlık ve tarih gerekli."); await addDoc(collection(db, "kulupKayit"), { okulId: okul, kulup: k.id, tur: tur.value, baslik: b.value.trim(), not: n.value.trim(), tarih: t.value, saat: Math.min(100, Math.max(0, Math.round(+sa.value || 0))), yazan: me.uid, ts: serverTimestamp() }); await yukle(); }));
      P.push(s, f);
    }
    const d = el("section"); d.append(el("h2", "", "Defter")); if (!gecmis.length) d.append(el("p", "kl-bos", "Henüz kayıt yok."));
    gecmis.forEach(x => { const r = el("div", "kl-kayit"); r.append(el("small", "", `${tr(x.tarih)} · ${x.tur === "toplanti" ? "Toplantı" : "Etkinlik"}${x.saat ? " · " + x.saat + " saat hizmet" : ""}`), el("strong", "", x.baslik), el("p", "", x.not)); if (yonet) r.append(btn("Sil", async () => { if (confirm("Kayıt silinsin mi?")) { await deleteDoc(doc(db, "kulupKayit", x.id)); await yukle(); } }, "kl-kucuk sil")); d.append(r); });
    if (yonet) d.append(btn("Çalışma raporunu kopyala", async () => { await navigator.clipboard.writeText([`${k.ad} Kulübü Çalışma Raporu`, `Danışman: ${k.danismanAd}`, `Üye sayısı: ${uyeler.filter(u => u.durum === "onayli").length}`, `Toplantı: ${gecmis.filter(x => x.tur === "toplanti").length}, Etkinlik: ${gecmis.filter(x => x.tur === "etkinlik").length}, Toplum hizmeti: ${gecmis.reduce((a, x) => a + (x.saat || 0), 0)} saat`, "", ...[...gecmis].reverse().map(x => `${tr(x.tarih)} - ${x.baslik}${x.not ? ": " + x.not : ""}`)].join("\n")); alert("Rapor kopyalandı."); }, "kl-btn ikinci"));
    P.push(d); kok.replaceChildren(...P);
  }
  await yukle();
}
