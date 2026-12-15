// Kulüpler: kurulum, üyelik onayı, toplantı/etkinlik kaydı, takvim, rapor. Tüm kullanıcı metni textContent ile basılır.
import { db } from "../firebase.js";
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, collection, query, where, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { sahne, tanitim, yarisOyna, puanla, hafta as yarisHaftasi } from "../kulup-ek.js?v=4";
import { oyunPaneli } from "../kulup-oyun2.js?v=9";
import { KULUP, gun, haftalar, kalan } from "../kulup-veri.js";
export const html = `<div class="kl" id="kl"></div>`;
export const max = "720px";
const IK = { kalp: "M12 20s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z", yaprak: "M5 19C4 9 11 4 20 4c0 10-6 16-15 15zm1-1l9-9", el: "M8 12V5a1.5 1.5 0 013 0v5V3.500a1.5 1.5 0 013 0V10V5a1.5 1.5 0 013 0v9a7 7 0 01-12 5l-3-6c2-2 3 0 4 1", kalkan: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", sutun: "M4 9l8-5 8 5zm2 2v7m4-7v7m4-7v7m4-7v7M3 20h18", soz: "M4 5h16v11H10l-5 4v-4H4z", nota: "M9 18a3 2.500 0 11-3-2.500c1 0 3 .5 3 2.500V5l10-2v13a3 2.500 0 11-3-2.500", firca: "M20 4L10 14m-3 1c-3 0-2 4-4 5 4 1 8 0 7-3z", kitap: "M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zm0 0v14", ampul: "M9 18h6m-5 3h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11z" };
const danis = k => k.danismanlar || (k.danisman ? [k.danisman] : []), adlar = k => (k.danismanAdlar || (k.danismanAd ? [k.danismanAd] : [])).join(", ") || "Danışman atanmadı";
const SABLON = { toplanti: ["Aylık kulüp toplantısı", "Yıllık plan toplantısı", "Görev dağılımı", "Dönem sonu değerlendirmesi"], etkinlik: ["Münazara", "Pano hazırlama", "Yardım kampanyası", "Bilgi yarışması", "Sergi", "Okul bahçesi çalışması", "Seminer", "Gezi"] };
const tr = t => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

export default async function mount(ctx) {
  if (!document.getElementById("kl-css")) { const l = document.createElement("link"); l.id = "kl-css"; l.rel = "stylesheet"; l.href = "kulup.css?v=8"; document.head.append(l); }
  const kok = ctx.$("kl"), me = ctx.me, yon = me.admin === true, ogr = me.role === "student" && !yon;
  let okul = me.okulId || (yon && sessionStorage.getItem("kl_okul"));
  const adSoyad = me.ad + " " + me.soyad;
  const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
  const btn = (m, f, c = "kl-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = async () => { b.disabled = true; try { await f(); } catch (e) { alert(e.code === "permission-denied" ? "Firebase izin vermedi. Güncel kulüp kurallarını yayınladığından emin ol." : "İşlem yapılamadı. İnternetini kontrol et."); } b.disabled = false; }; return b; };
  const amblem = slug => { const k = KULUP.find(x => x[0] === slug), a = el("span", "kl-amblem"); a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[k ? k[3] : "ampul"]}"/></svg>`; return a; };
  const renk = (e, slug) => { e.style.setProperty("--r", (KULUP.find(x => x[0] === slug) || [0, 0, "#2f6f55"])[2]); return e; };
  const giris = (tip, yer, max) => { const i = el(tip === "textarea" ? "textarea" : "input", "kl-giris"); if (tip !== "textarea") i.type = tip; i.placeholder = yer; i.setAttribute("aria-label", yer); if (max) i.maxLength = max; return i; };
  if (!okul && !yon) { kok.textContent = "Kulüpler için bir okula bağlı olman gerekiyor."; return; }
  async function okulSec() {
    const L = (await getDocs(query(collection(db, "okullar"), limit(100)))).docs, h = el("header", "kl-tepe"); h.append(el("h1", "", "Hangi okul?"));
    kok.replaceChildren(h, ...L.map(d => btn(d.data().ad, async () => { okul = d.id; sessionStorage.setItem("kl_okul", okul); await yukle(); }, "kl-btn ikinci")));
  }
  const liste = async (kol, ...k) => (await getDocs(query(collection(db, kol), where("okulId", "==", okul), ...k, limit(300)))).docs.map(d => ({ id: d.id, ...d.data() }));
  let ayar, kulupler, kayitlar, uyelik, skorlar = [];
  async function yukle() {
    kok.replaceChildren(el("div", "kl-bekle"));
    try {
      [ayar, kulupler, kayitlar] = await Promise.all([getDoc(doc(db, "kulupAyar", okul)).then(d => d.data() || {}), liste("kulupler"), liste("kulupKayit")]);
      skorlar = await liste("kulupYaris", where("ay", "==", yarisHaftasi().slice(0, 7))).catch(() => []);
      uyelik = ogr ? (await getDoc(doc(db, "kulupUyelik", me.uid))).data() : null; ana();
    } catch (_) { kok.replaceChildren(el("p", "kl-bos", "Kulüpler yüklenemedi. Firebase kuralları yayınlandı mı?"), btn("Tekrar dene", yukle)); }
  }
  const baslik = (b, a) => { const h = el("header", "kl-tepe"); h.append(el("h1", "", b), el("p", "", a)); return h; };
  const takvim = ids => [...kayitlar.filter(k => ids.includes(k.kulup) && k.tarih >= gun()), ...kulupler.filter(k => ids.includes(k.id)).flatMap(k => haftalar(k.slug).slice(0, 4).map(h => ({ ...h, kulup: k.id })))].sort((a, b) => a.tarih.localeCompare(b.tarih)).slice(0, 8);
  function takvimKutu(ids) {
    const s = el("section", "kl-takvim"); s.append(el("h2", "", "Yaklaşanlar"));
    const L = takvim(ids); if (!L.length) s.append(el("p", "kl-bos", "Henüz planlanan bir şey yok."));
    L.forEach(o => { const k = kulupler.find(x => x.id === o.kulup), r = renk(el("div", "kl-olay"), k?.slug), g = el("div", "kl-yaprak"); g.append(el("b", "", new Date(o.tarih).getDate()), el("small", "", new Date(o.tarih).toLocaleDateString("tr-TR", { month: "short" }))); const m = el("div"); m.append(el("strong", "", o.baslik), el("span", "", `${k?.ad || ""} · ${kalan(o.tarih) <= 0 ? "bugün" : kalan(o.tarih) + " gün kaldı"}`)); r.append(g, m); s.append(r); });
    return s;
  }
  const kart = (k, i) => { const b = renk(el("article", "kl-kart"), k.slug); b.style.animationDelay = i * 60 + "ms"; const ay = gun().slice(0, 7); b.append(amblem(k.slug), el("h3", "", k.ad), el("p", "", "Danışman: " + adlar(k))); if (!ogr && !kayitlar.some(x => x.kulup === k.id && x.tur === "toplanti" && x.tarih.startsWith(ay))) b.append(el("em", "kl-uyari", "Bu ay toplanmadı")); return b; };
  function siralama() {
    const s = el("section"); s.append(el("h2", "", "Bu ayın kulüp yarışı"));
    const L = kulupler.map(k => { const S = skorlar.filter(x => x.kulup === k.id && x.puan > 0); return { k, n: new Set(S.map(x => x.uid)).size, o: S.length ? Math.round(S.reduce((a, x) => a + x.puan, 0) / S.length) : 0 }; }).filter(x => x.n).sort((a, b) => b.o - a.o);
    if (!L.length) s.append(el("p", "kl-bos", "Bu ay henüz yarışan olmadı."));
    L.slice(0, 5).forEach((x, i) => { const r = renk(el("div", "kl-sira"), x.k.slug), d = el("i"); d.style.width = Math.max(8, x.o / L[0].o * 100) + "%"; r.append(el("b", "", i + 1), el("span", "", `${x.k.ad} · ortalama ${x.o} · ${x.n} kişi`), d); s.append(r); });
    return s;
  }
  async function kulupSil(k) {
    if (!confirm(k.ad + " kulübü, defteri ve üyelikleriyle birlikte silinsin mi? Geri alınamaz.")) return;
    for (const kol of ["kulupKayit", "kulupUyelik", "kulupYaris"]) for (const x of await liste(kol, where("kulup", "==", k.id))) await deleteDoc(doc(db, kol, x.id));
    await deleteDoc(doc(db, "kulupler", k.id)); await yukle();
  }
  function ana() {
    const izgara = el("div", "kl-izgara");
    if (ogr) {
      if (!ayar.tamam) return kok.replaceChildren(baslik("Kulüpler", "Öğretmenlerin kulüpleri hazırlıyor. Tamamlanınca burada seçeceksin."));
      const benim = uyelik && kulupler.find(k => k.id === uyelik.kulup);
      if (benim) return detay(benim);
      kulupler.forEach((k, i) => { const c = kart(k, i); c.append(btn("Bu kulüpteyim", async () => { if (!confirm(k.ad + " kulübünü seçiyorsun. Öğretmenin onaylayacak.")) return; await setDoc(doc(db, "kulupUyelik", me.uid), { okulId: okul, kulup: k.id, ad: adSoyad, sinif: me.sinif + "-" + me.sube, durum: "bekliyor", ts: serverTimestamp() }); await yukle(); })); izgara.append(c); });
      return kok.replaceChildren(baslik("Hangi kulüptesin?", "Okulda kayıtlı olduğun kulübü seç."), izgara);
    }
    const benimkiler = yon ? kulupler : kulupler.filter(k => danis(k).includes(me.uid));
    kulupler.forEach((k, i) => { const c = kart(k, i); if (yon || danis(k).includes(me.uid)) c.append(btn("Yönet", () => detay(k))); izgara.append(c); });
    const kur = el("section", "kl-kur"), cip = el("div", "kl-cipler"), secili = new Map(); kur.append(el("h2", "", "Kulüp oluştur"), el("p", "", "Okulunda olanları işaretle, sonra oluştur."));
    KULUP.filter(k => !kulupler.some(x => x.slug === k[0])).forEach(k => { const c = renk(el("button", "kl-cip", k[1]), k[0]); c.type = "button"; c.setAttribute("aria-pressed", "false"); c.onclick = () => { secili.has(k[0]) ? secili.delete(k[0]) : secili.set(k[0], k[1]); c.setAttribute("aria-pressed", secili.has(k[0])); }; cip.append(c); });
    const ozel = giris("text", "Listede yoksa kulüp adı yaz", 60);
    const benL = el("label", "kl-onay"), ben = el("input"); ben.type = "checkbox"; benL.append(ben, el("span", "", "Bu kulüplerin danışmanı ben olacağım")); kur.append(cip, ozel, ...(yon ? [] : [benL]), btn("Seçilenleri oluştur", async () => { if (ozel.value.trim()) secili.set("ozel" + Date.now().toString(36), ozel.value.trim()); if (!secili.size) return alert("Önce bir kulüp seç."); for (const [slug, ad] of secili) await setDoc(doc(db, "kulupler", okul + "_" + slug), { okulId: okul, slug, ad, danismanlar: ben.checked ? [me.uid] : [], danismanAdlar: ben.checked ? [adSoyad] : [] }); await yukle(); }),
      btn(ayar.tamam ? "Öğrenci seçimi açık. Kapat" : "Kulüpler tamam, öğrencilere sor", async () => { await setDoc(doc(db, "kulupAyar", okul), { tamam: !ayar.tamam, ts: serverTimestamp() }); await yukle(); }, "kl-btn ikinci"));
    kok.replaceChildren(baslik("Kulüpler", `${kulupler.length} kulüp`), ...(yon && !me.okulId ? [btn("Okul değiştir", okulSec, "kl-geri")] : []), ...(benimkiler.length ? [takvimKutu(benimkiler.map(k => k.id))] : []), izgara, siralama(), kur);
  }
  // yalnız yönetici: danışman ekle/çıkar ve ad değiştir
  async function ogretmenBolumu(k) {
    const s = el("section", "kl-panel"), sec = el("select", "kl-giris"), ref = doc(db, "kulupler", k.id), L = await liste("users", where("role", "==", "teacher")), d = danis(k), a = k.danismanAdlar || (k.danismanAd ? [k.danismanAd] : []);
    const yaz = async v => { await updateDoc(ref, v); Object.assign(k, v); await detay(k, "yonetim"); };
    s.append(el("h2", "", "Danışman öğretmenler"));
    if (!d.length) s.append(el("p", "kl-bos", "Bu kulübe henüz öğretmen atanmadı."));
    d.forEach((u, i) => { const r = el("div", "kl-uye"); r.append(el("span", "", a[i] || "Öğretmen"), btn("Çıkar", () => yaz({ danismanlar: d.filter((_, x) => x !== i), danismanAdlar: a.filter((_, x) => x !== i) }), "kl-kucuk sil")); s.append(r); });
    const bos = L.filter(u => u.onayli && !d.includes(u.id));
    if (bos.length) { bos.forEach(u => { const o = el("option", "", u.ad + " " + u.soyad); o.value = u.id; sec.append(o); }); s.append(sec, btn("Seçili öğretmeni ekle", () => yaz({ danismanlar: [...d, sec.value], danismanAdlar: [...a, sec.selectedOptions[0].textContent] }), "kl-btn ikinci")); }
    const ad = giris("text", "Kulüp adı", 60); ad.value = k.ad; s.append(el("h2", "", "Kulüp adı"), ad, btn("Adı değiştir", async () => { if (ad.value.trim()) await yaz({ ad: ad.value.trim() }); }, "kl-btn ikinci"));
    return s;
  }
  // adım adım kayıt: kaydırmalı sihirbaz
  function sihirbaz(k) {
    const v = { tur: "", baslik: "", tarih: gun(), saat: 0, not: "" }, p = el("div", "kl-perde"), kutu = el("div", "kl-sihir"), cubuk = el("div", "kl-cubuk"), dolu = el("i"), pencere = el("div", "kl-pencere"), ray = el("div", "kl-ray"), alt = el("div", "kl-alt"); let n = 0;
    const adim = (b, ...ic) => { const s = el("div", "kl-adim"); s.append(el("h2", "", b), ...ic); ray.append(s); return s; };
    const secenek = (ust, m, f) => { const b = el("button", "kl-secenek", m); b.type = "button"; b.onclick = () => { [...ust.children].forEach(x => x.classList.toggle("secili", x === b)); f(); }; ust.append(b); return b; };
    const turler = el("div", "kl-ikili"), hazir = el("div", "kl-cipler"), bas = giris("text", "Ya da kendin yaz", 80), tarih = giris("date", "Tarih"), hizli = el("div", "kl-cipler"), sayac = el("strong", "kl-sayi", "0"), say = el("div", "kl-sayac"), not = giris("textarea", "Gündem, görevler, kararlar (boş bırakılabilir)", 600), yt = giris("url", "YouTube bağlantısı (varsa)", 200), ozet = el("div", "kl-kayit");
    bas.oninput = () => { v.baslik = bas.value.trim(); }; tarih.value = v.tarih; tarih.onchange = () => { v.tarih = tarih.value; };
    [["toplanti", "Toplantı"], ["etkinlik", "Etkinlik"]].forEach(([t, m]) => secenek(turler, m, () => { v.tur = t; v.baslik = bas.value = ""; hazir.replaceChildren(); SABLON[t].forEach(x => secenek(hazir, x, () => { v.baslik = bas.value = x; })); setTimeout(() => git(1), 220); }));
    [["Bugün", 0], ["Yarın", 1], ["Haftaya", 7], ["2 hafta sonra", 14]].forEach(([m, g]) => secenek(hizli, m, () => { v.tarih = tarih.value = gun(new Date(Date.now() + g * 864e5)); }));
    const degis = f => { v.saat = Math.min(100, Math.max(0, v.saat + f)); sayac.textContent = v.saat; }; say.append(btn("−", () => degis(-1), "kl-yuvarlak"), sayac, btn("+", () => degis(1), "kl-yuvarlak"));
    adim("Ne ekliyorsun?", turler); adim("Adı ne olsun?", hazir, bas); adim("Ne zaman?", hizli, tarih); adim("Kaç saat toplum hizmeti?", el("p", "", "Yoksa 0 bırak."), say); adim("Not ya da video eklemek ister misin?", not, yt); adim("Her şey doğru mu?", ozet);
    const geri = btn("Geri", () => git(n - 1), "kl-btn ikinci"), ileri = btn("İleri", async () => {
      if (n < 5) return git(n + 1);
      await addDoc(collection(db, "kulupKayit"), { okulId: k.okulId, kulup: k.id, tur: v.tur, baslik: v.baslik, not: not.value.trim(), video: (yt.value.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/) || [])[1] || "", tarih: v.tarih, saat: v.saat, yazan: me.uid, ts: serverTimestamp() });
      alt.remove(); cubuk.remove(); const t = el("div", "kl-tamam"); t.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 15-17"/></svg>'; t.append(el("h2", "", "Kaydedildi!")); pencere.replaceChildren(t); setTimeout(async () => { p.remove(); await yukle(); const g = kulupler.find(x => x.id === k.id); if (g) await detay(g); }, 1300);
    });
    function git(i) {
      if (i > n && n === 0 && !v.tur) return alert("Önce türünü seç.");
      if (i > 1 && !v.baslik) { alert("Bir ad seç ya da yaz."); i = 1; }
      if (i > 2 && !v.tarih) { alert("Tarih seç."); i = 2; }
      n = Math.min(5, Math.max(0, i)); ray.style.transform = `translateX(${-n * 100}%)`; dolu.style.transform = `scaleX(${(n + 1) / 6})`; geri.style.visibility = n ? "visible" : "hidden"; ileri.textContent = n === 5 ? "Kaydet" : "İleri";
      [...ray.children].forEach((s, x) => { s.inert = x !== n; s.classList.toggle("aktif", x === n); });
      if (n === 5) ozet.replaceChildren(el("small", "", `${tr(v.tarih)} · ${v.tur === "toplanti" ? "Toplantı" : "Etkinlik"} · ${v.saat} saat`), el("strong", "", v.baslik), el("p", "", not.value));
    }
    let x0 = null; pencere.onpointerdown = e => { x0 = e.target.closest("input,textarea,button") ? null : e.clientX; }; pencere.onpointerup = e => { if (x0 === null) return; const f = e.clientX - x0; if (Math.abs(f) > 60) git(n + (f < 0 ? 1 : -1)); x0 = null; };
    const kapat = btn("×", () => p.remove(), "kl-kapat"); kapat.setAttribute("aria-label", "Kapat");
    cubuk.append(dolu); pencere.append(ray); alt.append(geri, ileri); kutu.append(kapat, cubuk, pencere, alt); p.append(kutu); kok.append(p); git(0);
  }
  async function detay(k, sekme = "gorev") {
    const yonet = !ogr && (yon || danis(k).includes(me.uid)), renkK = (KULUP.find(x => x[0] === k.slug) || [0, 0, "#2f6f55"])[2], tepe = renk(el("header", "kl-tepe renkli"), k.slug);
    tepe.append(amblem(k.slug), el("h1", "", k.ad), el("p", "", "Danışman: " + adlar(k)));
    const P = [tepe]; if (!ogr) P.unshift(btn("‹ Tüm kulüpler", ana, "kl-geri"));
    if (ogr && uyelik.durum !== "onayli") P.push(el("p", "kl-bildirim", "Seçimin danışman öğretmenin onayını bekliyor. Onaylanınca görevler açılır."));
    const S = await liste("kulupYaris", where("kulup", "==", k.id)).catch(() => []);
    const sek = el("div", "kl-sekme"); [["gorev", "Uzay görevi"], ["defter", "Defter ve takvim"], ["ekip", "Ekip"], ...(yonet ? [["yonetim", "Yönetim"]] : [])].forEach(([id, ad]) => sek.append(btn(ad, () => detay(k, id), id === sekme ? "secili" : ""))); P.push(sek);
    const gecmis = kayitlar.filter(x => x.kulup === k.id).sort((a, b) => b.tarih.localeCompare(a.tarih));
    const uyeler = yonet ? await liste("kulupUyelik", where("kulup", "==", k.id)) : [];
    if (sekme === "gorev") {
      const yakit = puanla(kayitlar, S, k.id); P.push(sahne(renkK, yakit), oyunPaneli(kok, { uid: me.uid, kulup: k.id, puan: yakit }));
      if (ogr && uyelik.durum === "onayli") { const oynadi = S.some(x => x.uid === me.uid && x.hafta === yarisHaftasi()); const b = btn(oynadi ? "Bu haftaki görevini tamamladın. Pazartesi yenisi gelecek." : "Haftalık görevi başlat (10 soru)", () => yarisOyna(db, kok, { uid: me.uid, okulId: okul, kulup: k.id, slug: k.slug }, yukle), "kl-btn kl-buyuk"); b.disabled = oynadi; if (oynadi) b.onclick = null; P.push(b); }
      if (!ogr) P.push(el("p", "kl-bildirim", "Haftalık 10 soruyu onaylı üye öğrenciler kendi ekranından çözer. Sonuç burada rokete yakıt olur."));
      P.push(siralama());
    } else if (sekme === "ekip") {
      const d = el("section", "kl-panel"), L = yonet ? uyeler.filter(u => u.durum === "onayli") : ogr && uyelik.durum === "onayli" ? await liste("kulupUyelik", where("kulup", "==", k.id), where("durum", "==", "onayli")) : null;
      d.append(el("h2", "", L ? `Kulüp üyeleri (${L.length})` : "Kulüp üyeleri"));
      if (!L) d.append(el("p", "kl-bos", "Üye listesini yalnız onaylı üyeler ve danışmanlar görür."));
      (L || []).sort((a, b) => a.ad.localeCompare(b.ad, "tr")).forEach(u => { const r = el("div", "kl-uye"); r.append(el("b", "kl-bas", u.ad[0]), el("span", "", u.ad), el("small", "", u.sinif)); d.append(r); });
      P.push(d);
    } else if (sekme === "defter") {
      const d = el("section"); d.append(el("h2", "", "Toplantı ve etkinlik defteri")); if (!gecmis.length) d.append(el("p", "kl-bos", "Henüz kayıt yok."));
      gecmis.forEach(x => { const r = el("div", "kl-kayit"); r.append(el("small", "", `${tr(x.tarih)} · ${x.tur === "toplanti" ? "Toplantı" : "Etkinlik"}${x.saat ? " · " + x.saat + " saat hizmet" : ""}`), el("strong", "", x.baslik), el("p", "", x.not)); if (/^[A-Za-z0-9_-]{11}$/.test(x.video || "")) { const l = el("a", "kl-video"), im = el("img"); l.href = "https://www.youtube.com/watch?v=" + x.video; l.target = "_blank"; l.rel = "noopener noreferrer"; l.setAttribute("aria-label", x.baslik + " videosunu aç"); im.src = `https://i.ytimg.com/vi/${x.video}/hqdefault.jpg`; im.alt = ""; im.loading = "lazy"; im.referrerPolicy = "no-referrer"; l.append(im, el("span", "", "▶")); r.append(l); } if (yonet) r.append(btn("Sil", async () => { if (confirm("Kayıt silinsin mi?")) { await deleteDoc(doc(db, "kulupKayit", x.id)); await yukle(); } }, "kl-kucuk sil")); d.append(r); });
      if (yonet) d.prepend(btn("+ Toplantı ya da etkinlik ekle", () => sihirbaz(k), "kl-btn kl-buyuk"));
      if (yonet) d.append(btn("Çalışma raporunu kopyala", async () => { await navigator.clipboard.writeText([`${k.ad} Kulübü Çalışma Raporu`, `Danışman: ${adlar(k)}`, `Üye sayısı: ${uyeler.filter(u => u.durum === "onayli").length}`, `Toplum hizmeti: ${gecmis.reduce((a, x) => a + (x.saat || 0), 0)} saat`, "", ...[...gecmis].reverse().map(x => `${tr(x.tarih)} - ${x.baslik}${x.not ? ": " + x.not : ""}`)].join("\n")); alert("Rapor kopyalandı."); }, "kl-btn ikinci"));
      P.push(d, takvimKutu([k.id]));
    } else {
      const s = el("section", "kl-panel"); s.append(el("h2", "", `Üyeler (${uyeler.filter(u => u.durum === "onayli").length})`)); if (!uyeler.length) s.append(el("p", "kl-bos", "Henüz bu kulübü seçen öğrenci yok."));
      uyeler.sort((a, b) => a.durum.localeCompare(b.durum)).forEach(u => { const r = el("div", "kl-uye"), ref = doc(db, "kulupUyelik", u.id); r.append(el("span", "", `${u.ad} · ${u.sinif}`)); if (u.durum !== "onayli") r.append(btn("Onayla", async () => { await updateDoc(ref, { durum: "onayli" }); await detay(k, "yonetim"); }, "kl-kucuk")); r.append(btn("Çıkar", async () => { if (confirm(u.ad + " kulüpten çıkarılsın mı?")) { await deleteDoc(ref); await detay(k, "yonetim"); } }, "kl-kucuk sil")); s.append(r); });
      P.push(s);
      if (yon) P.push(await ogretmenBolumu(k), btn("Kulübü tamamen kaldır", () => kulupSil(k), "kl-kucuk sil"));
      else P.push(el("p", "kl-bos", "Danışman ekleme ve kulüp adını değiştirme işlemlerini okul yöneticisi yapar."));
    }
    kok.replaceChildren(...P); if (sekme === "gorev") tanitim(kok);
  }
  if (!okul) await okulSec(); else await yukle();
}
