// Dolap ekranı: sınıfın ORTAK yıldızıyla kıyafet alma ve giydirme. Ek okuma doğurmaz (sınıf belgesi zaten dinleniyor, yenileme "salvea-sohbetler" olayıyla gelir).
// Alım ve giydirme sınıf adınadır: herkes oy verir, oy yarıya ulaşınca ve yıldız yetince alınır, giydirmede en çok oy alan giyilir.
import { petSvg, dolapSimge } from "./pet-cizim.js";
import { petDurum, dolapDurum, SLOTLAR, KATALOG_ID, gunAnahtar, ogrenciListe } from "./petmantik.js";
import { alOyVer, giyOyVer, giyOyuSifirla, dolapAl } from "./pet.js";

const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const IK = {
  yildiz: '<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6 6.6 19.5l1.1-6.1L3.2 9.2l6.1-.8z" fill="currentColor" stroke="none"/>',
  geri: '<path d="M15 5l-7 7 7 7"/>', tik: '<path d="M5 12.5l4.2 4.2L19 7"/>',
};
const ik = (k, s = "") => `<svg class="dl-i ${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k]}</svg>`;
const buyuk = a => a.charAt(0).toLocaleUpperCase("tr") + a.slice(1);

export function dolapEkraniAc({ chatId, me, getChat, onKapat }) {
  if (document.querySelector(".dl-ov")) return null;
  const onceki = document.activeElement;
  const ov = el("div", "dl-ov"), sheet = el("div", "dl-sheet"), ust = el("div", "dl-ust"), sahne = el("div", "dl-sahne"), hayvanKutu = el("div", "dl-hayvan"), etiket = el("div", "dl-etiket"), govde = el("div", "dl-govde"), alt = el("div", "dl-alt"), bildirim = el("div", "dl-bildirim");
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Kıyafet dolabı");
  bildirim.setAttribute("role", "status"); bildirim.setAttribute("aria-live", "polite");
  const geriB = el("button", "dl-geri"); geriB.type = "button"; geriB.setAttribute("aria-label", "Dolabı kapat"); geriB.innerHTML = ik("geri");
  const baslik = el("h2", "", "Dolap"), yildizChip = el("div", "dl-yildiz"); yildizChip.title = "Sınıfın ortak yıldızı: her bakım günü 1, herkes katıldıysa haftalık bonus 3";
  ust.append(geriB, baslik, yildizChip);
  const sekmeler = el("div", "dl-sekme"); sekmeler.setAttribute("role", "tablist"); sekmeler.setAttribute("aria-label", "Kıyafet yuvaları");
  const izgara = el("div", "dl-izgara"), bilgi = el("p", "dl-bilgi", "Yıldız: her bakım günü +1, bir hafta boyunca herkes katılırsa +3. Alım ve giydirme sınıf adınadır; kimse tek başına harcayamaz."), eylem = el("div", "dl-eylem");
  const hepsiB = el("button", "dl-link", "Hepsini çıkar"), sifirB = el("button", "dl-link", "Varsayılana dön"); hepsiB.type = sifirB.type = "button"; eylem.append(hepsiB, sifirB);
  const dekor = el("div", "dl-dekor"); dekor.innerHTML = dolapSimge();
  sahne.append(dekor, hayvanKutu, etiket); govde.append(sekmeler, izgara, eylem, bilgi);
  sheet.append(ust, sahne, govde, alt, bildirim); ov.append(sheet); document.body.append(ov); document.body.classList.add("pe-kilit");
  requestAnimationFrame(() => ov.classList.add("ac")); setTimeout(() => geriB.focus({ preventScroll: true }), 60);

  let sek = "hepsi", secili = null, kapali = false, alimda = false, oncekiSahip = null, anahtar = "", busy = false, bildirimT = 0;
  const bildir = m => { bildirim.textContent = m; bildirim.classList.add("gor"); clearTimeout(bildirimT); bildirimT = setTimeout(() => bildirim.classList.remove("gor"), 3600); };
  const btn = (sinif, yazi, tikla, kapaliMi = false, basili = null) => { const b = el("button", "dl-btn " + sinif, yazi); b.type = "button"; b.disabled = kapaliMi; if (basili !== null) b.setAttribute("aria-pressed", String(basili)); b.onclick = tikla; return b; };

  async function islem(fn, basari) {
    if (busy) return; busy = true; ov.classList.add("mesgul");
    try { await fn(); if (basari) bildir(basari); } catch (e) { bildir((e && e.message) || "Olmadı, tekrar dene."); } finally { busy = false; ov.classList.remove("mesgul"); ciz(); }
  }
  const slotAd = s => (SLOTLAR.find(x => x.id === s) || {}).ad || s;

  function sahneCiz(d, dd) {
    const giy = {}; Object.entries(dd.giyilen).forEach(([s, g]) => { giy[s] = g.id; });
    const u = secili ? KATALOG_ID[secili] : null; if (u) giy[u.slot] = u.id;
    const ids = Object.values(giy), k = [d.tur.id, d.evre, ids.join(",")].join("|");
    if (k !== anahtar) {
      anahtar = k; const kap = el("div", "dl-oyun"); kap.innerHTML = petSvg({ tur: d.tur.id, evre: Math.max(1, d.evre), ruh: "mutlu", giysi: ids, kimlik: "dls" });
      hayvanKutu.replaceChildren(kap); kap.classList.add("pop");
    }
    const adlar = Object.values(dd.giyilen).map(g => g.ad);
    etiket.textContent = u ? (dd.giyilen[u.slot] && dd.giyilen[u.slot].id === u.id ? "Şu an üstünde: " : "Önizleme: ") + u.ad : adlar.length ? "Üstünde: " + adlar.join(", ") : "Üstünde kıyafet yok";
    etiket.classList.toggle("onizleme", !!u && !(dd.giyilen[u.slot] && dd.giyilen[u.slot].id === u.id));
  }
  function sekmeCiz(dd) {
    sekmeler.replaceChildren();
    [{ id: "hepsi", ad: "Hepsi" }, ...SLOTLAR].forEach(s => {
      const l = dd.urunler.filter(x => s.id === "hepsi" || x.slot === s.id), n = l.filter(x => x.sahip).length;
      const b = el("button", "dl-tab" + (sek === s.id ? " on" : ""), ""); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(sek === s.id)); b.dataset.sek = s.id;
      b.append(el("span", "", s.ad), el("small", "", n + "/" + l.length)); b.onclick = () => { sek = s.id; ciz(); }; sekmeler.append(b);
    });
  }
  function izgaraCiz(d, dd) {
    izgara.replaceChildren(); const evre = Math.max(1, d.evre);
    dd.urunler.filter(u => sek === "hepsi" || u.slot === sek).forEach(u => {
      const b = el("button", "dl-kart" + (u.sahip ? " sahip" : " kilit") + (u.giyili ? " giyili" : "") + (secili === u.id ? " secili" : "") + (u.id === yeniId ? " yeni" : "")); b.type = "button"; b.dataset.id = u.id; b.setAttribute("aria-pressed", String(secili === u.id));
      b.setAttribute("aria-label", u.ad + ", " + slotAd(u.slot) + ", " + (u.sahip ? "dolapta" + (u.giyili ? ", üstünde" : "") : u.fiyat + " yıldız, " + u.oy + " oy"));
      const mini = el("div", "dl-mini"); mini.innerHTML = petSvg({ tur: d.tur.id, evre, ruh: "mutlu", giysi: u.id, kimlik: "dk" + u.id }).replace('viewBox="0 0 200 200"', 'viewBox="22 26 156 156"').replace(/class="pet-svg[^"]*"/, 'class="pet-svg"');
      const ad = el("b", "", buyuk(u.ad)), alt2 = el("small", u.sahip ? "dl-durum" : "dl-fiyat");
      if (u.sahip) alt2.textContent = u.giyili ? "Üstünde" : "Dolapta"; else alt2.innerHTML = ik("yildiz", "dl-y") + "<span>" + u.fiyat + "</span><em>" + u.oy + " oy</em>";
      b.append(mini, ad, alt2); b.onclick = () => { secili = secili === u.id ? null : u.id; ciz(); }; izgara.append(b);
    });
  }
  function altCiz(dd, ogrMi, c) {
    alt.replaceChildren(); const u = secili && dd.urunler.find(x => x.id === secili);
    if (!u) { alt.append(el("p", "dl-ipucu", "Bir kıyafete dokun: üzerinde önizle, giy ya da almak için oy ver.")); return; }
    const ustS = el("div", "dl-a-ust"), ad = el("div", "dl-a-ad"); ad.append(el("b", "", buyuk(u.ad)), el("small", "", slotAd(u.slot) + (u.sahip ? " · dolapta" : " · " + u.fiyat + " yıldız"))); ustS.append(ad);
    const kapat2 = el("button", "dl-a-x"); kapat2.type = "button"; kapat2.setAttribute("aria-label", "Seçimi kapat"); kapat2.innerHTML = ik("tik").replace("M5 12.5l4.2 4.2L19 7", "M6 6l12 12M18 6L6 18"); kapat2.onclick = () => { secili = null; ciz(); }; ustS.append(kapat2); alt.append(ustS);
    const ogrNot = !ogrMi ? el("p", "dl-not", "Oylama öğrencilere açıktır. Öğretmen olarak önizleyebilirsin.") : null;
    if (u.sahip) {
      const benim = dd.benimGiyOy[u.slot], sinif = dd.giyilen[u.slot], b = el("div", "dl-b");
      b.append(btn("birincil", benim === u.id ? "Oyum: giy" : "Giy", () => islem(() => giyOyVer(getChat(), me.uid, { [u.slot]: benim === u.id ? null : u.id }), benim === u.id ? "Oyun geri alındı." : "Oyun kaydedildi. Sınıfta en çok oy alan giyilir."), !ogrMi, benim === u.id), btn("ikincil", "Bu yuvadan çıkar", () => islem(() => giyOyVer(getChat(), me.uid, { [u.slot]: benim === "-" ? null : "-" }), "Oyun kaydedildi."), !ogrMi, benim === "-"));
      alt.append(b, el("p", "dl-not", sinif && sinif.id === u.id ? "Şu an sınıfın seçimi bu." : "Sınıfta bu yuvada en çok oy alan parça giyilir."));
    } else {
      const gerek = dd.gerek, br = el("div", "dl-oy"), cubuk = el("i"); cubuk.style.width = Math.min(100, Math.round(u.oy / gerek * 100)) + "%"; br.append(cubuk); br.setAttribute("role", "img"); br.setAttribute("aria-label", u.oy + " / " + gerek + " oy");
      const satir = el("div", "dl-oy-s"); satir.append(el("span", "", u.oy + " / " + gerek + " oy"), el("span", "", "Sınıfın " + dd.bakiye + " yıldızı var")); alt.append(br, satir);
      alt.append(btn("birincil", u.benimOy ? "Oyumu geri al" : "Almak için oy ver", () => islem(() => u.benimOy ? alOyVer(getChat(), me.uid, null) : alOyVer(getChat(), me.uid, u.id), u.benimOy ? "Oyun geri alındı." : "Oyun kaydedildi. Oy yarıya ulaşınca ve yıldız yetince sınıf adına alınır."), !ogrMi, u.benimOy));
      alt.append(el("p", "dl-not", u.yetiyor ? "Yıldız yetiyor. Sınıfın yarısı oy verince alınır." : "Yıldız henüz yetmiyor: " + (u.fiyat - dd.bakiye) + " yıldız daha gerek. Her bakım günü 1 yıldız kazandırır."));
    }
    if (ogrNot) alt.append(ogrNot);
  }
  let yeniId = null;
  function ciz() {
    if (kapali) return;
    const c = getChat(), d = c ? petDurum(c) : { var: false };
    if (!c || !d.var || d.mod !== "yasiyor") { sekmeler.replaceChildren(); izgara.replaceChildren(el("p", "dl-bos", "Hayvan şu an dolaba hazır değil. Yeni bir yumurta çıkınca burası yine açılır.")); alt.replaceChildren(); etiket.textContent = ""; hayvanKutu.replaceChildren(); anahtar = ""; return; }
    const bk = gunAnahtar(new Date()), dd = dolapDurum(c, me.uid, bk), ogrMi = ogrenciListe(c).includes(me.uid);
    const sahipSet = new Set(dd.urunler.filter(u => u.sahip).map(u => u.id));
    if (oncekiSahip && sahipSet.size > oncekiSahip.size) { const y = [...sahipSet].find(i => !oncekiSahip.has(i)); if (y) { yeniId = y; secili = y; sek = "hepsi"; bildir("Sınıfınız yeni bir kıyafet aldı: " + KATALOG_ID[y].ad + "!"); } }
    oncekiSahip = sahipSet;
    if (dd.alinacak && !alimda) { alimda = true; dolapAl(chatId).catch(() => {}).finally(() => { alimda = false; }); }   // işlem içinde çalışır: iki kişi aynı anda bassa da bir kez harcanır
    yildizChip.innerHTML = ik("yildiz") + "<b>" + dd.bakiye + "</b><span>yıldız</span>"; yildizChip.setAttribute("aria-label", "Sınıfın ortak yıldızı: " + dd.bakiye);
    const odak = document.activeElement && ov.contains(document.activeElement) ? (document.activeElement.dataset.id ? '[data-id="' + document.activeElement.dataset.id + '"]' : document.activeElement.dataset.sek ? '[data-sek="' + document.activeElement.dataset.sek + '"]' : null) : null;
    sahneCiz(d, dd); sekmeCiz(dd); izgaraCiz(d, dd); altCiz(dd, ogrMi, c);
    hepsiB.disabled = sifirB.disabled = !ogrMi;
    if (odak) { const h = ov.querySelector(odak); if (h) h.focus({ preventScroll: true }); }
    yeniId = null;
  }
  hepsiB.onclick = () => { secili = null; islem(() => giyOyVer(getChat(), me.uid, { bas: "-", yuz: "-", boyun: "-", govde: "-" }), "Oyun kaydedildi: hepsi çıkarılsın. Sınıfın çoğunluğu aynı fikirdeyse çıkar.");
  sifirB.onclick = () => islem(() => giyOyuSifirla(getChat(), me.uid), "Oyun geri alındı. Hayvan kendi kıyafetini giyer."); };

  const tus = e => {
    if (e.key === "Escape") { e.stopPropagation(); kapat(); return; }
    if (e.key !== "Tab") return;
    const f = [...ov.querySelectorAll("button:not([disabled])")].filter(x => x.offsetParent !== null); if (!f.length) return;
    const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  function kapat() {
    if (kapali) return; kapali = true; clearTimeout(bildirimT); window.removeEventListener("salvea-sohbetler", ciz); document.removeEventListener("keydown", tus, true);
    ov.classList.remove("ac"); ov.classList.add("kapan");
    setTimeout(() => { ov.remove(); if (!document.querySelector(".pe-ov")) document.body.classList.remove("pe-kilit"); try { onceki && onceki.focus && onceki.focus({ preventScroll: true }); } catch (_) {} if (onKapat) onKapat(); }, 300);
  }
  geriB.onclick = kapat; ov.addEventListener("click", e => { if (e.target === ov) kapat(); });
  document.addEventListener("keydown", tus, true); window.addEventListener("salvea-sohbetler", ciz);
  ciz();
  return { kapat };
}
