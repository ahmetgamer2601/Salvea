// Görünüm: soru (app.js yönlendiricisi tarafından yüklenir)
// Soru akışı: dikey kaydırmalı, tek soru = tek kart. Sorular dosyada hazır olduğu için Firestore'a hiç okuma/yazma yapılmaz;
// ilerleme yalnızca bu cihazda (localStorage) tutulur. Tüm metinler textContent ile yazılır (innerHTML'e veri girmez).
import { KONULAR, SEVIYELER, SORU_BANKASI } from "../soru-bankasi.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Soru akışı</b><span id="sqSub"></span></div></header>
<div class="sq-bar" aria-hidden="true"><i id="sqProg"></i></div>
<div class="sq-stats" role="status" aria-live="polite"><span><b id="sqDogru">0</b> doğru</span><span><b id="sqSeri">0</b> seri</span><span><b id="sqKalan">0</b> kalan</span></div>
<div class="sq-chips" id="sqKonu" role="group" aria-label="Ders"></div>
<div class="sq-chips" id="sqSev" role="group" aria-label="Seviye"></div>
<div class="sq-feed" id="sqFeed" tabindex="0" aria-label="Soru akışı: aşağı kaydırarak sıradaki soruya geç"></div>`;
export const max = "620px";

const BANKA = Object.fromEntries(SORU_BANKASI.map(q => [q.id, q]));
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const azalt = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

export default async function mount(ctx) {
  const { me, $ } = ctx, KEY = "salvea_soru_" + me.uid;
  const kayit = {};   // soru kimliği -> 1 (son cevap doğru) | 0 (yanlış)
  try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); for (const id in v) if (BANKA[id] && (v[id] === 0 || v[id] === 1)) kayit[id] = v[id]; } catch (_) {}
  const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(kayit)); } catch (_) {} };

  const feed = $("sqFeed"), S = { konu: "hepsi", sv: 0, sinif: 0, deste: [], dogru: 0, seri: 0, cevap: 0 };
  let aktif = null, sonKart = null;
  $("sqSub").textContent = SORU_BANKASI.length + " soru · " + SORU_BANKASI.filter(q => q.g).length + " görselli";

  // ---- Filtre düğmeleri
  const chipGrubu = (host, liste, secili, sec, grup) => {
    liste.forEach(([anahtar, etiket]) => {
      const b = el("button", "sq-chip", etiket); b.type = "button"; b.dataset.v = String(anahtar); b.dataset.g = grup;
      b.setAttribute("aria-pressed", String(String(anahtar) === String(secili)));
      b.onclick = () => { host.querySelectorAll('.sq-chip[data-g="' + grup + '"]').forEach(x => x.setAttribute("aria-pressed", String(x === b))); sec(anahtar); kur(); };
      host.append(b);
    });
  };
  chipGrubu($("sqKonu"), [["hepsi", "Tümü"], ...Object.entries(KONULAR)], "hepsi", v => { S.konu = v; }, "k");
  chipGrubu($("sqSev"), [[0, "Her seviye"], ...Object.entries(SEVIYELER)], 0, v => { S.sv = +v; }, "sv");
  $("sqSev").append(el("span", "sq-ayrac"));
  chipGrubu($("sqSev"), [[0, "Tüm sorular"], [9, "9. sınıf"], [10, "10. sınıf"], [11, "11. sınıf"]], 0, v => { S.sinif = +v; }, "sn");

  // ---- Kart parçaları
  const pips = sv => { const p = el("span", "sq-pips"); p.setAttribute("role", "img"); p.setAttribute("aria-label", "Seviye: " + SEVIYELER[sv]); p.dataset.sv = String(sv); for (let i = 1; i <= 3; i++) p.append(el("i", i <= sv ? "on" : "")); p.append(el("em", "", SEVIYELER[sv])); return p; };

  function kart(q, i, n) {
    const c = el("section", "sq-card"); c.dataset.id = q.id;
    const ust = el("div", "sq-ust");
    ust.append(el("span", "sq-konu k-" + q.k, KONULAR[q.k]), pips(q.sv));
    if (q.cikti) { const ct = el("span", "sq-cikti", q.cikti); ct.title = q.sinif + ". sınıf Maarif öğrenme çıktısı"; ust.append(ct); }
    ust.append(el("span", "sq-no", (i + 1) + " / " + n));
    const sec = el("div", "sq-sec"); sec.setAttribute("role", "group"); sec.setAttribute("aria-label", "Seçenekler");
    karistir([0, 1, 2, 3]).forEach((oi, p) => {
      const b = el("button", "sq-opt"); b.type = "button"; b.dataset.oi = String(oi);
      b.append(el("i", "sq-harf", "ABCD"[p]), el("span", "", q.o[oi])); sec.append(b);
    });
    const fb = el("div", "sq-fb"); fb.hidden = true;
    c.append(ust, el("h2", "sq-soru", q.s));
    if (q.g) c.append(el("div", "sq-gorsel"));
    c.append(sec, fb, el("div", "sq-ipucu", "Cevapla, sonra kaydır"));
    return c;
  }

  function son() {
    sonKart = el("section", "sq-card sq-son");
    const b1 = el("button", "btn sq-again", "Yeniden başla"), b2 = el("button", "sq-reset", "Geçmişi sıfırla");
    b1.type = b2.type = "button";
    sonKart.append(el("h2", "sq-soru", "Tur tamamlandı"), el("p", "sq-ozet", ""), el("p", "sq-alt", "Yanlış yaptıkların bir sonraki turda önce gelir."), b1, b2);
    return sonKart;
  }

  function bos() {
    const c = el("section", "sq-card sq-son"); c.append(el("h2", "sq-soru", "Bu seçimde soru yok"), el("p", "sq-alt", S.sinif ? "Bu sınıf için etiketli soru bu derste henüz yok. Başka bir ders seç ya da “Tüm sorular”a dön." : "Başka bir ders ya da seviye seç."));
    return c;
  }

  function sayac() {
    const n = S.deste.length;
    $("sqDogru").textContent = S.dogru; $("sqSeri").textContent = S.seri; $("sqKalan").textContent = Math.max(0, n - S.cevap);
    $("sqProg").style.width = (n ? Math.round(S.cevap / n * 100) : 0) + "%";
    const ozet = sonKart && sonKart.querySelector(".sq-ozet");
    if (ozet) ozet.textContent = S.cevap ? S.dogru + " / " + S.cevap + " doğru (%" + Math.round(S.dogru / S.cevap * 100) + ")" : "";
  }
  const pop = id => { const b = $(id); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };

  // ---- Deste: önce hiç çözülmemişler, sonra yanlışlar, en sonda doğrular
  function kur() {
    const liste = SORU_BANKASI.filter(q => (S.konu === "hepsi" || q.k === S.konu) && (!S.sv || q.sv === S.sv) && (!S.sinif || q.sinif === S.sinif));
    const grup = x => karistir(liste.filter(q => kayit[q.id] === x));
    S.deste = [...karistir(liste.filter(q => kayit[q.id] === undefined)), ...grup(0), ...grup(1)];
    S.dogru = S.seri = S.cevap = 0; aktif = null; sonKart = null;
    io.disconnect(); feed.replaceChildren();
    if (!S.deste.length) feed.append(bos());
    else { S.deste.forEach((q, i) => feed.append(kart(q, i, S.deste.length))); feed.append(son()); }
    feed.scrollTop = 0;
    feed.querySelectorAll(".sq-card").forEach(c => io.observe(c));
    sayac(); gorselleriYukle();
  }

  // Görsel motoru yalnızca görselli bir soru varsa yüklenir (harita verisi de ancak harita sorusu varsa).
  async function gorselleriYukle() {
    const kutular = [...feed.querySelectorAll(".sq-gorsel")];
    if (!kutular.length) return;
    let m; try { m = await import("../gorsel.js"); } catch (_) { kutular.forEach(k => { k.textContent = "Görsel yüklenemedi."; }); return; }
    for (const k of kutular) {
      const q = BANKA[k.parentElement.dataset.id];
      try { const svg = await m.gorselOlustur(q.g); if (k.isConnected) k.replaceChildren(svg); } catch (_) { if (k.isConnected) k.textContent = "Görsel yüklenemedi."; }
    }
  }

  function cevapla(card, btn) {
    if (card.dataset.done) return;
    const q = BANKA[card.dataset.id], dogru = +btn.dataset.oi === q.d; card.dataset.done = "1";
    card.querySelectorAll(".sq-opt").forEach(b => { b.disabled = true; const oi = +b.dataset.oi; b.classList.add(oi === q.d ? "ok" : b === btn ? "no" : "sol"); });
    card.classList.add(dogru ? "dogru" : "yanlis");
    S.cevap++; S.seri = dogru ? S.seri + 1 : 0; if (dogru) S.dogru++;
    kayit[q.id] = dogru ? 1 : 0; kaydet();
    const fb = card.querySelector(".sq-fb"), nx = el("button", "btn sm sq-next", card.nextElementSibling && card.nextElementSibling.classList.contains("sq-son") ? "Özeti gör" : "Sonraki soru");
    nx.type = "button";
    fb.append(el("b", dogru ? "ok" : "no", dogru ? "Doğru!" : "Doğru cevap: " + q.o[q.d]));
    if (dogru && S.seri >= 3) fb.append(el("span", "sq-rozet", S.seri + " doğru üst üste"));
    fb.append(el("p", "", q.a), nx); fb.hidden = false;
    card.querySelector(".sq-ipucu").hidden = true;
    sayac(); pop("sqDogru"); if (dogru) pop("sqSeri");
    if (!dogru && navigator.vibrate) { try { navigator.vibrate(20); } catch (_) {} }
  }

  const sonraki = card => { const n = card && card.nextElementSibling; if (n) n.scrollIntoView({ behavior: azalt() ? "auto" : "smooth", block: "start" }); };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { aktif = e.target; e.target.classList.add("in"); } }), { root: feed, threshold: 0.6 });
  ctx.leave(() => io.disconnect());

  ctx.on(feed, "click", e => {
    const opt = e.target.closest(".sq-opt"), card = e.target.closest(".sq-card");
    if (opt && card) return cevapla(card, opt);
    if (e.target.closest(".sq-next")) return sonraki(card);
    if (e.target.closest(".sq-again")) return kur();
    if (e.target.closest(".sq-reset")) { for (const k of Object.keys(kayit)) delete kayit[k]; kaydet(); kur(); }
  });

  // Klavye: A–D ya da 1–4 ile görünen soruyu cevapla
  ctx.on(document, "keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.key.length !== 1) return;
    const n = "abcd".indexOf(e.key.toLowerCase()) >= 0 ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
    if (n < 0 || !aktif || !aktif.dataset.id || aktif.dataset.done) return;
    const b = aktif.querySelectorAll(".sq-opt")[n]; if (b) cevapla(aktif, b);
  });

  kur();
}
