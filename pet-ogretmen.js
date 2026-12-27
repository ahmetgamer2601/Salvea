// Öğretmen paneli: sınıf hayvanları (yumurtadan çıkarma, büyütme, bakım, tatil, yıldız…) ve sınıf araçları (kura, grup kurma).
// Hayvan işlemlerini sunucu (worker) yapar; yetki orada denetlenir. Bu dosya yalnızca durumu gösterir ve isteği iletir.
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { petIstek } from "./push.js";
import { petDurum, oyKarari, HAYVANLAR, EVRELER, gunAnahtar, gunEkle, puanBakiye, isimTemizle, otoSecim } from "./petmantik.js";
import { petSvg, yumurtaSvg, yildizSvg } from "./pet-cizim.js";

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const toast = (t, ok) => { try { S.show(t, ok); } catch (_) {} };
const IK = {
  catlat: '<path d="M12 3c4 0 7 6 7 10.5A7 7 0 0 1 5 13.5C5 9 8 3 12 3z"/><path d="M5.4 12l3.2 2 2.4-2.6L13.6 14l2.4-2 2.7 1.6"/>',
  buyut: '<path d="M12 20V6"/><path d="M6 11l6-6 6 6"/><path d="M5 20h14"/>', kalp: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  yildiz: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>', tatil: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
  bul: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.6-4.6"/>', kalem: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>', don: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>',
  zar: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01"/>', grup: '<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.4"/><path d="M3 19c0-3 2-5 5-5s5 2 5 5M14.5 14.6c3-.6 6 1 6 4.4"/>'
};
const svg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IK[k] + "</svg>";
const dugme = (ikon, ad, fn, sinif = "") => { const b = el("button", "oh-b " + sinif); b.type = "button"; b.innerHTML = svg(ikon); b.append(el("span", "", ad)); if (sinif) b.classList.add("btn"); b.onclick = () => fn(b); return b; };
const trTarih = k => k.split("-").reverse().join(".");

/* ---------- küçük pencere ---------- */
function pencere(baslik, alt) {
  const d = el("dialog", "oh-pencere"), ic = el("div", "oh-p-ic"), h = el("h3", "", baslik), kapat = el("button", "oh-kapat", "×"); kapat.type = "button"; kapat.setAttribute("aria-label", "Kapat"); kapat.onclick = () => d.close();
  ic.append(h); if (alt) ic.append(el("p", "oh-p-alt", alt)); d.append(kapat, ic); d.setAttribute("aria-label", baslik); document.body.append(d);
  d.addEventListener("click", e => { if (e.target === d) d.close(); }); d.addEventListener("close", () => d.remove());
  addEventListener("hashchange", () => d.open && d.close(), { once: true }); d.showModal(); return { d, ic, kapat: () => d.close() };
}
const sor = (baslik, metin, evet) => new Promise(ok => {
  const p = pencere(baslik, metin), s = el("div", "oh-p-sira"), a = el("button", "btn ghost sm", "Vazgeç"), b = el("button", "btn sm", evet); a.type = b.type = "button"; let c = false;
  a.onclick = p.kapat; b.onclick = () => { c = true; p.kapat(); }; p.d.addEventListener("close", () => ok(c)); s.append(a, b); p.ic.append(s); b.focus();
});

/* ---------- veri ---------- */
const sakla = new Map(), HABER = "salvea_ogr_haber";   // aynı sayfada tekrar çizilince yeniden okunmasın
const haberAcik = () => { try { return localStorage.getItem(HABER) !== "0"; } catch (_) { return true; } };
async function getir(s, zorla) {
  const id = s.sohbetId || "sinif_" + s.id, o = sakla.get(id); if (!zorla && o && Date.now() - o.t < 60000) return o.c;
  const d = await getDoc(doc(db, "sohbetler", id)), c = d.exists() ? { id, ...d.data() } : null; sakla.set(id, { t: Date.now(), c }); return c;
}
async function gonder(s, islem, ek = {}) {
  const r = await petIstek(s.id, islem, { ...ek, haber: haberAcik() });
  if (r.hata === "bilinmeyen tür") throw new Error("Bu özellik için sunucu kodunun güncellenmesi gerekiyor. Yöneticine haber ver.");
  if (r.hata || !r.tamam) throw new Error(r.hata || "İşlem yapılamadı."); return r;
}
const kisaAd = s => s.sinif + "-" + s.sube;
const sinifHazir = c => !!c && c.tur === "sinif" && !c.kapali;
const yumurtada = c => { const d = petDurum(c); return !d.var || d.mod === "secim" || (d.mod === "yasiyor" && d.evre === 0); };
const secimVer = c => { const p = c.pet || {}; if (p.tur && !p.olum) return { hayvan: p.tur, ad: p.ad }; const k = p.olum ? otoSecim({ ...c, pet: { seriNo: (p.seriNo || 1) + 1 } }) : oyKarari(c); return { hayvan: k.tur, ad: isimTemizle(k.ad) }; };
const bakimGerek = c => { const d = petDurum(c), g = gunAnahtar(new Date()); return d.mod === "yasiyor" && d.evre > 0 && !d.kayip && !d.tatil && (d.ac > 0 || (!d.hs && c.pet.sonGun !== g)); };

/* ---------- bir sınıfın hayvan kartı ---------- */
export function hayvanKarti(s) {
  const k = el("div", "oh-kart"); k.append(el("div", "oh-bekle")); let c = null, mesgul = false;
  const yukle = async zorla => { try { c = await getir(s, zorla); ciz(); } catch (e) { k.replaceChildren(el("p", "hint", "Hayvan bilgisi okunamadı.")); const b = el("button", "btn ghost sm", "Tekrar dene"); b.type = "button"; b.onclick = () => yukle(true); k.append(b); } };
  const yap = async (islem, ek, tamam) => {
    if (mesgul) return false; mesgul = true; k.classList.add("mesgul"); let oldu = false;
    try { await gonder(s, islem, ek); oldu = true; toast(tamam, true); await yukle(true); if (["cikar", "yeni", "buyut", "canlandir", "bul"].includes(islem)) kutla(); } catch (e) { toast(e.message || "İşlem yapılamadı."); if (!oldu) yukle(true); }
    mesgul = false; k.classList.remove("mesgul"); return oldu;
  };
  function kutla() {
    const sh = k.querySelector(".oh-sahne"); if (!sh) return; sh.classList.add("kutla"); setTimeout(() => sh.classList.remove("kutla"), 1000);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 22; i++) { const x = el("i", "oh-kon"); x.style.cssText = `--x:${Math.random() * 180 - 90}px;--y:${-40 - Math.random() * 90}px;--r:${Math.random() * 600 - 300}deg;background:${["#e2b84b", "#7fb28f", "#ef8fa5", "#7cc4f0"][i % 4]}`; sh.append(x); setTimeout(() => x.remove(), 1300); }
  }
  async function hizliCikar() {
    const d = petDurum(c), v = secimVer(c), h = HAYVANLAR.find(x => x.id === v.hayvan), n = d.oyDurumu ? d.oyDurumu.toplam : 0;
    if (d.mod === "secim" || !d.var) { if (!await sor("Yumurta çatlasın mı?", (n ? n + " oy verildi, en çok oyu " + h.ad.toLocaleLowerCase("tr") + " aldı. " : "Henüz oy yok, hayvan rastgele seçildi. ") + v.ad + " adında bir " + h.ad.toLocaleLowerCase("tr") + " çıkacak ve oylama bitecek.", "Yumurtadan çıkar")) return; }
    yap("cikar", v, v.ad + " yumurtadan çıktı!");
  }
  function secerek(islem) {
    const p = pencere(islem === "yeni" ? "Yeni yumurta" : "Hayvanı sen seç", kisaAd(s) + " sınıfı için bir hayvan ve isim belirle."), iz = el("div", "oh-izgara"), v = secimVer(c), inp = el("input"); let sec = v.hayvan;
    inp.maxLength = 20; inp.value = v.ad || ""; inp.setAttribute("aria-label", "Hayvanın adı"); inp.placeholder = "İsim";
    const kur = () => iz.replaceChildren(...HAYVANLAR.map(h => { const b = el("button", "oh-sec"); b.type = "button"; b.setAttribute("aria-pressed", String(sec === h.id)); b.innerHTML = petSvg({ tur: h.id, evre: 2, kimlik: "os" + h.id }); b.append(el("b", "", h.ad)); b.onclick = () => { if (!inp.value.trim() || HAYVANLAR.some(x => x.isimler.includes(inp.value))) inp.value = h.isimler[Math.floor(Math.random() * h.isimler.length)]; sec = h.id; kur(); }; return b; })); kur();
    const b = el("button", "btn", "Yumurtadan çıkar"); b.type = "button"; b.onclick = () => { const ad = isimTemizle(inp.value); if (!ad) { inp.focus(); return; } p.kapat(); yap(islem, { hayvan: sec, ad }, ad + " yumurtadan çıktı!"); }; p.ic.append(iz, inp, b);
  }
  function yildizVer(d) {
    const p = pencere("Yıldız ver", "Sınıf, yıldızla " + d.ad + " için kıyafet alır."), g = el("div", "oh-yildizlar");
    [[1, "Güzel gün"], [3, "Harika iş"], [5, "Olağanüstü"]].forEach(([n, t]) => { const b = el("button", "oh-yv"); b.type = "button"; b.innerHTML = svg("yildiz"); b.append(el("b", "", "+" + n), el("small", "", t)); b.onclick = () => { p.kapat(); yap("yildiz", { yildiz: n }, kisaAd(s) + " sınıfına " + n + " yıldız verildi."); }; g.append(b); }); p.ic.append(g);
  }
  function tatilSec(d) {
    const p = pencere("Tatile çıkar", d.ad + " seçtiğin güne kadar acıkmaz, kirlenmez ve kaçmaz."), bg = gunAnahtar(new Date()), g = el("div", "oh-hizli"), inp = el("input"); inp.type = "date"; inp.min = gunEkle(bg, 1); inp.max = gunEkle(bg, 100); inp.value = gunEkle(bg, 7); inp.setAttribute("aria-label", "Tatilin son günü");
    [["1 hafta", 7], ["2 hafta", 14], ["3 ay", 90]].forEach(([t, n]) => { const b = el("button", "btn ghost sm", t); b.type = "button"; b.onclick = () => { inp.value = gunEkle(bg, n); }; g.append(b); });
    const l = el("label", "", "Tatilin son günü"), b = el("button", "btn", "Tatili başlat"); l.append(inp); b.type = "button"; b.onclick = () => { if (!inp.value || inp.value < inp.min || inp.value > inp.max) { toast("Yarından başlayarak en fazla 100 gün seçebilirsin."); return; } const t = inp.value; p.kapat(); yap("tatil", { bitis: t }, d.ad + " " + trTarih(t) + " gününe kadar tatilde."); }; p.ic.append(g, l, b);
  }
  function isimVer(d) {
    const p = pencere("İsmi değiştir"), inp = el("input"), b = el("button", "btn", "Kaydet"); inp.maxLength = 20; inp.value = d.ad || ""; inp.setAttribute("aria-label", "Yeni isim"); b.type = "button";
    b.onclick = () => { const ad = isimTemizle(inp.value); if (!ad) { inp.focus(); return; } p.kapat(); if (ad !== d.ad) yap("isim", { ad }, "Yeni adı: " + ad); }; inp.onkeydown = e => { if (e.key === "Enter") b.click(); }; p.ic.append(inp, b); inp.focus();
  }
  function ciz() {
    if (!sinifHazir(c)) return k.replaceChildren(el("p", "hint", "Hayvanın gelmesi için önce “Sınıf sohbetini kur / güncelle” düğmesine bas."));
    const d = petDurum(c), v = d.var ? d : { mod: "secim", evre: 0, ad: null, oyDurumu: null }, yum = v.mod === "secim" || (v.mod === "yasiyor" && v.evre === 0), sh = el("div", "oh-sahne" + (v.kayip ? " kayip" : v.tatil ? " tatil" : v.mod === "yildiz" ? " gok" : "")), cz = el("div", "oh-cizim"), bilgi = el("div", "oh-bilgi"), etiket = el("div", "oh-etiket"), et = (t, r = "") => etiket.append(el("span", r, t)), kim = "oh" + s.id.replace(/\W/g, "");
    cz.innerHTML = v.mod === "yildiz" ? yildizSvg() : v.mod === "secim" ? yumurtaSvg(null, { kimlik: kim, catlak: 1 }) : v.evre === 0 ? yumurtaSvg(v.tur.id, { kimlik: kim, catlak: 1 }) : petSvg({ tur: v.tur.id, evre: v.evre, ruh: v.ruh, kirli: v.ruh === "kirli", kimlik: kim }); sh.append(cz);
    const bas = el("div", "oh-ad"); bas.append(el("b", "", v.mod === "secim" ? "Yumurta" : v.ad || "Hayvan"));
    if (v.mod === "yasiyor") { const b = el("button", "oh-kalem"); b.type = "button"; b.setAttribute("aria-label", "İsmi değiştir"); b.innerHTML = svg("kalem"); b.onclick = () => isimVer(v); bas.append(b); }
    if (v.mod === "secim") et(v.oyDurumu && v.oyDurumu.toplam ? v.oyDurumu.toplam + " oy verildi" : "Oylama sürüyor");
    else if (v.mod === "yildiz") et("Yıldız oldu", "kotu");
    else { et(v.evreAd); if (v.kayip) et("Kayıp", "kotu"); else if (v.tatil) et("Tatilde, " + trTarih(v.tatil), "iyi"); else if (v.ac > 0) et(v.ac >= 2 ? "Çok aç" : "Aç", "kotu"); else if (v.ruh === "kirli") et("Çamurlu", "uyari"); else if (v.evre > 0) et("Mutlu", "iyi"); }
    if (d.var && v.mod !== "yildiz") et(puanBakiye(c.pet) + " yıldız");
    const yol = el("div", "oh-yol"); yol.setAttribute("role", "img"); yol.setAttribute("aria-label", "Evre: " + EVRELER[v.evre].ad); if (v.mod !== "yildiz") EVRELER.forEach((e, i) => yol.append(el("i", i <= v.evre ? "dolu" : "")));
    bilgi.append(bas, etiket, yol); const ust = el("div", "oh-ust"), a = el("div", "oh-eylem"); ust.append(sh, bilgi);
    if (v.mod === "yildiz") a.append(dugme("don", "Geri getir", () => yap("canlandir", {}, v.ad + " geri döndü!"), "ana"), dugme("catlat", "Yeni yumurta", () => secerek("yeni")));
    else if (yum) { a.append(dugme("catlat", "Yumurtadan çıkar", hizliCikar, "ana")); if (v.mod === "secim") a.append(dugme("kalem", "Hayvanı ben seçeyim", () => secerek("cikar"))); }
    else {
      if (v.kayip) a.append(dugme("bul", "Bul ve getir", () => yap("bul", {}, v.ad + " bulundu!"), "ana"));
      else if (v.tatil) a.append(dugme("don", "Tatili bitir", () => yap("tatilBitir", {}, v.ad + " tatilden döndü."), "ana"));
      else { const b = dugme("kalp", bakimGerek(c) ? "Bakımını yap" : "Bakım tamam", () => yap("bakim", {}, v.ad + " doydu ve temizlendi."), "ana"); b.disabled = !bakimGerek(c); a.append(b); }
      if (v.evre < 4) a.append(dugme("buyut", EVRELER[v.evre + 1].ad + " yap", async () => { if (await sor(v.ad + " büyüsün mü?", EVRELER[v.evre + 1].ad + " evresine geçecek. Bu geri alınamaz.", "Büyüt")) yap("buyut", {}, v.ad + " büyüdü!"); }));
      a.append(dugme("yildiz", "Yıldız ver", () => yildizVer(v))); if (!v.tatil) a.append(dugme("tatil", "Tatile çıkar", () => tatilSec(v)));
    }
    k.replaceChildren(ust, a);
  }
  const izle = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) { izle.disconnect(); yukle(false); } }, { rootMargin: "300px" }); izle.observe(k);   // görünmeyen sınıf okunmaz
  k.yenile = () => { izle.disconnect(); return yukle(false); }; return k;
}

/* ---------- bütün sınıflar için tek dokunuş ---------- */
export function topluKart(siniflar, kartlar) {
  const k = el("section", "sn-kart oh-toplu"), bas = el("div", "sn-bas"), a = el("div", "oh-eylem"); bas.append(el("h2", "", "Sınıf hayvanları"), el("small", "", siniflar.length + " sınıf"));
  const toplu = (uygun, islem, soru, yok, bitti) => async b => {
    const yazi = b.querySelector("span"), ilk = yazi.textContent; a.querySelectorAll("button").forEach(x => x.disabled = true); yazi.textContent = "Bakılıyor…";
    try {
      const hepsi = await Promise.all(siniflar.map(async s => ({ s, c: await getir(s, true).catch(() => null) }))), u = hepsi.filter(x => sinifHazir(x.c) && uygun(x.c));
      if (!u.length) toast(yok, true);
      else if (await sor(soru, u.map(x => kisaAd(x.s)).join(", ") + (islem === "cikar" ? ". En çok oy alan hayvan gelir, süren oylamalar biter." : "."), "Evet, " + u.length + " sınıf")) {
        let n = 0; const olmadi = []; for (const x of u) { yazi.textContent = (n + olmadi.length + 1) + "/" + u.length; try { await gonder(x.s, islem, islem === "cikar" ? secimVer(x.c) : {}); n++; } catch (e) { olmadi.push(kisaAd(x.s) + ": " + e.message); } sakla.delete(x.c.id); }
        toast(olmadi.length ? n + " sınıfta oldu. Olmayan: " + olmadi[0] + (olmadi.length > 1 ? " (+" + (olmadi.length - 1) + ")" : "") : n + " sınıfta " + bitti, !olmadi.length); kartlar.forEach(x => x.yenile());
      }
    } catch (e) { toast(e.message || "İşlem yapılamadı."); }
    yazi.textContent = ilk; a.querySelectorAll("button").forEach(x => x.disabled = false);
  };
  if (siniflar.length > 1) a.append(dugme("catlat", "Bütün yumurtaları çıkar", toplu(c => yumurtada(c) && !(c.pet && c.pet.olum), "cikar", "Bütün yumurtalar çatlasın mı?", "Yumurtada bekleyen hayvan yok.", "yumurta çatladı!"), "ana"), dugme("kalp", "Hepsinin bakımını yap", toplu(bakimGerek, "bakim", "Hepsinin bakımı yapılsın mı?", "Hepsinin bakımı tamam.", "bakım yapıldı.")));
  const sat = el("div", "sn-ayar"), t = el("div"), sw = el("button", "swt"); t.append(el("b", "", "Sınıfa haber ver"), el("small", "", "Yaptığın işlem sınıf sohbetine yazılır.")); sw.type = "button"; sw.setAttribute("role", "switch"); sw.setAttribute("aria-label", "Sınıfa haber ver"); sw.setAttribute("aria-checked", String(haberAcik())); sw.append(el("i"));
  sw.onclick = () => { const v = !haberAcik(); try { localStorage.setItem(HABER, v ? "1" : "0"); } catch (_) {} sw.setAttribute("aria-checked", String(haberAcik())); }; sat.append(t, sw);
  k.append(bas); if (a.childElementCount) k.append(a); k.append(sat); return k;
}

/* ---------- sınıf araçları: kura ve grup (yalnızca bu cihazda, hiçbir yere yazılmaz) ---------- */
const rast = n => { const s = 4294967296 - 4294967296 % n, r = new Uint32Array(1); do crypto.getRandomValues(r); while (r[0] >= s); return r[0] % n; };
export const karistir = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = rast(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function grupla(l, boy) {   // artan kişiler tek kalmasın: gruplar olabildiğince eşit
  const a = karistir(l), n = Math.max(1, Math.round(a.length / boy)), g = Array.from({ length: n }, () => []); a.forEach((x, i) => g[i % n].push(x)); return g;
}
export function aracKarti(s, roster) {
  const a = el("div", "oh-eylem"), l = roster.map(o => ({ id: o.uid, ad: [o.ad, o.soyad].filter(Boolean).join(" ") })); if (l.length < 2) return null; const yok = new Set(); let cikan = new Set();
  const gelenler = degisti => { const kt = el("details", "oh-gelen"), oz = el("summary"), g = el("div", "oh-kisiler"), yaz = () => { oz.textContent = "Bugün sınıfta: " + (l.length - yok.size) + "/" + l.length; }; l.forEach(o => { const b = el("button", "", o.ad); b.type = "button"; b.setAttribute("aria-pressed", String(!yok.has(o.id))); b.onclick = () => { yok.has(o.id) ? yok.delete(o.id) : yok.add(o.id); b.setAttribute("aria-pressed", String(!yok.has(o.id))); yaz(); degisti && degisti(); }; g.append(b); }); yaz(); kt.append(oz, el("p", "hint", "Olmayanlara dokun."), g); return kt; };
  const var_ = () => l.filter(o => !yok.has(o.id));
  a.append(dugme("zar", "Kura çek", () => {
    const p = pencere("Kura", "Herkese sıra gelmeden aynı kişi tekrar çıkmaz."), e = el("div", "oh-kura", "?"), n = el("p", "oh-p-alt oh-orta"), b = el("button", "btn", "Çek"); e.setAttribute("aria-live", "polite"); b.type = "button"; let z = 0;
    b.onclick = () => {
      let h = var_().filter(o => !cikan.has(o.id)); if (!var_().length) { n.textContent = "Listede kimse yok."; return; } if (!h.length) { cikan = new Set(); h = var_(); }
      const sec = h[rast(h.length)]; cikan.add(sec.id); b.disabled = true; e.classList.remove("cikti"); let i = 0; const son = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 14, hepsi = var_(); e.setAttribute("aria-busy", "true");
      const don = () => { if (i++ >= son) { e.textContent = sec.ad; e.removeAttribute("aria-busy"); e.classList.add("cikti"); b.disabled = false; b.textContent = "Bir daha çek"; n.textContent = var_().filter(o => !cikan.has(o.id)).length + " kişi kaldı"; return; } e.textContent = hepsi[rast(hepsi.length)].ad; z = setTimeout(don, 45 + i * 9); }; don();
    }; p.d.addEventListener("close", () => clearTimeout(z)); p.ic.append(e, n, b, gelenler());
  }), dugme("grup", "Gruplara ayır", () => {
    const p = pencere("Gruplara ayır"), boylar = el("div", "oh-hizli"), li = el("div", "oh-gruplar"), s2 = el("div", "oh-p-sira"), yeni = el("button", "btn sm", "Yeniden karıştır"), kop = el("button", "btn ghost sm", "Kopyala"); let boy = 4, g = [];
    const kur = () => { g = grupla(var_(), boy); li.replaceChildren(...g.map((x, i) => { const k = el("div"); k.append(el("b", "", "Grup " + (i + 1)), ...x.map(o => el("span", "", o.ad))); return k; })); [...boylar.children].forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.n === boy))); };
    [2, 3, 4, 5, 6].forEach(n => { const b = el("button", "btn ghost sm", n + " kişi"); b.type = "button"; b.dataset.n = n; b.onclick = () => { boy = n; kur(); }; boylar.append(b); }); yeni.type = kop.type = "button"; yeni.onclick = kur;
    kop.onclick = async () => { try { await navigator.clipboard.writeText(kisaAd(s) + " grupları\n" + g.map((x, i) => "Grup " + (i + 1) + ": " + x.map(o => o.ad).join(", ")).join("\n")); kop.textContent = "Kopyalandı"; setTimeout(() => { kop.textContent = "Kopyala"; }, 1500); } catch (_) { kop.textContent = "Kopyalanamadı"; } };
    s2.append(kop, yeni); p.ic.append(boylar, li, s2, gelenler(kur)); kur();
  })); return a;
}
