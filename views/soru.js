// Görünüm: soru (app.js yönlendiricisi tarafından yüklenir)
// Soru akışı: dikey kaydırmalı, tek soru = tek kart. Sorular dosyada hazır olduğu için Firestore'a hiç okuma/yazma yapılmaz;
// ilerleme yalnızca bu cihazda (localStorage) tutulur. Tüm metinler textContent ile yazılır (innerHTML'e veri girmez).
//
// Sığma: akışın yüksekliği ekrana göre ölçülür (olc); görsel, kalan boşluğa sığacak biçimde küçülür. Dar ekranda yine de sığmayan
// bir şey olursa kartın sağ üstündeki "büyüt" düğmesi soruyu, görseli ve şıkları tam ekran bir pencerede gösterir.
// Performans/bellek: yalnızca ekrana yakın birkaç kartın içi doldurulur (diğerleri boş kabuk), görseller o sırada çizilir, harita geometrisi tek kez tutulur.
import { KONULAR, SEVIYELER, SORU_BANKASI } from "../soru-bankasi.js";
import { soruEsiSay } from "../soruesi.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Soru akışı</b><span id="sqSub"></span></div><button type="button" class="sq-ftr" id="sqFtr" aria-controls="sqFiltre" aria-expanded="true">Filtre</button></header>
<div class="sq-bar" aria-hidden="true"><i id="sqProg"></i></div>
<div class="sq-stats" role="status" aria-live="polite"><span><b id="sqDogru">0</b> doğru</span><span id="sqSeriK"><b id="sqSeri">0</b> seri</span><span><b id="sqKalan">0</b> kalan</span></div>
<div class="sq-filtre" id="sqFiltre"><div class="sq-chips" id="sqKonu" role="group" aria-label="Ders"></div><div class="sq-chips" id="sqSev" role="group" aria-label="Seviye ve sınıf"></div></div>
<div class="sq-feed" id="sqFeed" tabindex="0" aria-label="Soru akışı: aşağı kaydırarak sıradaki soruya geç"></div>`;
export const max = "1000px";

const BANKA = Object.fromEntries(SORU_BANKASI.map(q => [q.id, q]));
const NS = "http://www.w3.org/2000/svg";
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const karistir = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const azalt = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const IKON = {
  mat: "M4 9h16M4 15h16M10 3 8 21M16 3l-2 18", geo: "M12 4 3 20h18Z",
  edb: "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4ZM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6Z", tar: "M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",
  cog: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18", fen: "M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3",
  buyut: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", kapat: "M6 6l12 12M18 6 6 18"
};
const ikon = (k, boy = 15) => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", boy); s.setAttribute("height", boy); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "sq-ikon"); p.setAttribute("d", IKON[k]); s.append(p); return s; };

export default async function mount(ctx) {
  const { me, $ } = ctx, KEY = "salvea_soru_" + me.uid;
  const kayit = {};   // soru kimliği -> 1 (son cevap doğru) | 0 (yanlış)
  try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); for (const id in v) if (BANKA[id] && (v[id] === 0 || v[id] === 1)) kayit[id] = v[id]; } catch (_) {}
  const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(kayit)); } catch (_) {} };
  // Çökme koruması: açılışta bayrak konur. Sayfa çökerse bir sonraki açılış 1 gün boyunca "hafif mod"da başlar (görsel ve animasyon kapalı).
  let hafif = false;
  try { const z = +localStorage.getItem("sq_acik") || 0; if (Date.now() - z < 20000) localStorage.setItem("sq_hafif", String(Date.now() + 864e5)); hafif = (+localStorage.getItem("sq_hafif") || 0) > Date.now(); localStorage.setItem("sq_acik", String(Date.now())); setTimeout(() => { try { localStorage.removeItem("sq_acik"); } catch (_) {} }, 6000); } catch (_) {}

  const feed = $("sqFeed"), filtre = $("sqFiltre"), ftr = $("sqFtr"), S = { konu: "hepsi", sv: 0, sinif: 0, deste: [], dogru: 0, seri: 0, cevap: 0 };
  let aktif = null, sonKart = null, _m = null;
  const modul = () => _m || (_m = import("../gorsel.js"));
  if (hafif) { ctx.root.classList.add("sq-hafif"); const nt = el("button", "sq-hafifnot", "Hafif mod açık (sayfa daha önce kapandı) · normale dön"); nt.type = "button"; nt.onclick = () => { try { localStorage.removeItem("sq_hafif"); } catch (_) {} location.reload(); }; feed.before(nt); }
  $("sqSub").textContent = SORU_BANKASI.length + " soru · " + SORU_BANKASI.filter(q => q.g).length + " görselli";

  // ---- Ekrana sığdırma: akışın yüksekliğini cihaza göre ölç
  let sonH = 0, tetik = [], bekle = 0;
  function olc() {
    const vv = window.visualViewport, vh = Math.round(vv ? vv.height : innerHeight);
    const ust = feed.getBoundingClientRect().top + window.scrollY, alt = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    const h = Math.max(330, vh - ust - alt - 8);
    if (Math.abs(h - sonH) < 2) return false;   // değişmediyse hiçbir şeye dokunma
    sonH = h; feed.style.setProperty("--sq-h", h + "px");
    const b = h < 480 ? "s" : h < 610 ? "m" : "l"; if (feed.dataset.b !== b) feed.dataset.b = b;
    return true;
  }
  const olcSoon = () => {
    if (bekle) return; const t = Date.now(); tetik = tetik.filter(x => t - x < 3000); if (tetik.push(t) > 12) return;   // 3 sn'de 12'den fazla tetik = döngü, durdur
    bekle = requestAnimationFrame(() => { bekle = 0; if (olc() && aktif && aktif.isConnected) feed.scrollTop = aktif.getBoundingClientRect().top - feed.getBoundingClientRect().top + feed.scrollTop; });
  };
  ctx.on(window, "resize", olcSoon);
  if (window.visualViewport) ctx.on(window.visualViewport, "resize", olcSoon);
  const ftrAyar = ac => { filtre.hidden = !ac; ftr.setAttribute("aria-expanded", String(ac)); ftr.classList.toggle("ac", ac); olcSoon(); };
  ftr.onclick = () => ftrAyar(filtre.hidden);
  ftrAyar(window.innerHeight >= 780);   // küçük ekranda filtreler kapalı başlar: soruya daha çok yer kalır
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(olcSoon);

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

  // Bellek tasarrufu: her soru için hafif bir "kabuk" vardır; içi yalnızca ekrana yakınken doldurulur (doldur), uzaklaşınca boşaltılır (bosalt).
  // Cevap durumu kabukta (_st) saklanır; kart yeniden doldurulunca cevaplanmış hâliyle çizilir.
  function kabuk(q, i, n) {
    const c = el("section", "sq-card kk-" + q.k + (q.g ? "" : " sq-metin")); c.dataset.id = q.id;
    c._i = i; c._n = n; c._st = { sira: karistir([0, 1, 2, 3]), cevap: null };
    return c;
  }

  function doldur(c) {
    if (c.classList.contains("hid")) return;
    const q = BANKA[c.dataset.id], st = c._st;
    const ust = el("div", "sq-ust"), kn = el("span", "sq-konu k-" + q.k); kn.append(ikon(q.k), document.createTextNode(KONULAR[q.k]));
    ust.append(kn, pips(q.sv));
    if (q.cikti) { const ct = el("span", "sq-cikti", q.cikti); ct.title = q.sinif + ". sınıf Maarif öğrenme çıktısı"; ust.append(ct); }
    ust.append(el("span", "sq-no", (c._i + 1) + " / " + c._n));
    if (q.g || q.s.length > 90) { const bt = el("button", "sq-buyut"); bt.type = "button"; bt.setAttribute("aria-label", "Soruyu büyüt"); bt.title = "Soruyu büyüt"; bt.append(ikon("buyut", 17)); ust.append(bt); }
    const sol = el("div", "sq-sol"); sol.append(el("h2", "sq-soru" + (q.s.length > 110 ? " uzun" : ""), q.s));
    if (q.g) { const g = el("div", "sq-gorsel"); g.title = "Büyütmek için dokun"; sol.append(g); }
    const sag = el("div", "sq-sag"), sec = el("div", "sq-sec"); sec.setAttribute("role", "group"); sec.setAttribute("aria-label", "Seçenekler");
    st.sira.forEach((oi, p) => {
      const b = el("button", "sq-opt"); b.type = "button"; b.dataset.oi = String(oi);
      b.append(el("i", "sq-harf", "ABCD"[p]), el("span", "", q.o[oi])); sec.append(b);
    });
    const fb = el("div", "sq-fb"); fb.hidden = true;
    sag.append(sec, fb, el("div", "sq-ipucu", "Cevapla, sonra kaydır"));
    c.append(ust, sol, sag); c.classList.add("hid");
    if (st.cevap !== null) cevapGoster(c, q, st.cevap, false);
    if (q.g) gorselCiz(c);
  }

  function bosalt(c) {
    if (!c.classList.contains("hid")) return;
    c.replaceChildren(); c.classList.remove("hid", "in", "kisa", "dogru", "yanlis", "kapali");
  }

  function son() {
    sonKart = el("section", "sq-card sq-son");
    const b1 = el("button", "btn sq-again", "Yeniden başla"), b2 = el("button", "sq-reset", "Geçmişi sıfırla");
    b1.type = b2.type = "button";
    const sol = el("div", "sq-sol"); sol.append(el("h2", "sq-soru", "Tur tamamlandı"), el("p", "sq-ozet", ""), el("p", "sq-alt", "Yanlış yaptıkların bir sonraki turda önce gelir."), b1, b2);
    sonKart.append(sol);
    return sonKart;
  }

  function bos() {
    const c = el("section", "sq-card sq-son"), sol = el("div", "sq-sol");
    sol.append(el("h2", "sq-soru", "Bu seçimde soru yok"), el("p", "sq-alt", S.sinif ? "Bu sınıf için etiketli soru bu derste henüz yok. Başka bir ders seç ya da “Tüm sorular”a dön." : "Başka bir ders ya da seviye seç."));
    c.append(sol); return c;
  }

  function sayac() {
    const n = S.deste.length;
    $("sqDogru").textContent = S.dogru; $("sqSeri").textContent = S.seri; $("sqKalan").textContent = Math.max(0, n - S.cevap);
    $("sqSeriK").classList.toggle("hot", S.seri >= 3);
    $("sqProg").style.width = (n ? Math.round(S.cevap / n * 100) : 0) + "%";
    const ozet = sonKart && sonKart.querySelector(".sq-ozet");
    if (ozet) ozet.textContent = S.cevap ? S.dogru + " / " + S.cevap + " doğru (%" + Math.round(S.dogru / S.cevap * 100) + ")" : "";
  }
  const pop = id => { const b = $(id); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };

  // ---- Görseller: kartın içi doldurulurken çizilir
  async function gorselCiz(card) {
    const k = card.querySelector(".sq-gorsel"); if (!k) return;
    if (hafif) { k.textContent = "Görsel hafif modda gizli."; return; }
    if (k._soz) return k._soz;
    k._soz = (async () => {
      try { const m = await modul(); const svg = await m.gorselOlustur(BANKA[card.dataset.id].g); if (k.isConnected) k.replaceChildren(svg); }
      catch (_) { if (k.isConnected) k.textContent = "Görsel yüklenemedi."; }
    })();
    return k._soz;
  }
  // ekrana 1,5 ekran mesafesindeki kartlar dolu, daha uzaktakiler boş kabuk
  const ioYakin = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) doldur(e.target); else bosalt(e.target); }), { root: feed, rootMargin: "150% 0px 150% 0px" });
  const ioAktif = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { aktif = e.target; e.target.classList.add("in"); } }), { root: feed, threshold: 0.6 });
  ctx.leave(() => { ioYakin.disconnect(); ioAktif.disconnect(); });

  // ---- Deste: önce hiç çözülmemişler, sonra yanlışlar, en sonda doğrular
  function kur() {
    const liste = SORU_BANKASI.filter(q => (S.konu === "hepsi" || q.k === S.konu) && (!S.sv || q.sv === S.sv) && (!S.sinif || q.sinif === S.sinif));
    const grup = x => karistir(liste.filter(q => kayit[q.id] === x));
    S.deste = [...karistir(liste.filter(q => kayit[q.id] === undefined)), ...grup(0), ...grup(1)];
    S.dogru = S.seri = S.cevap = 0; aktif = null; sonKart = null;
    ioYakin.disconnect(); ioAktif.disconnect();
    const parca = document.createDocumentFragment();
    if (!S.deste.length) parca.append(bos());
    else { S.deste.forEach((q, i) => parca.append(kabuk(q, i, S.deste.length))); parca.append(son()); }
    feed.replaceChildren(parca); feed.scrollTop = 0;
    olc();
    feed.querySelectorAll(".sq-card[data-id]").forEach(c => { ioYakin.observe(c); ioAktif.observe(c); });
    sayac();
  }

  // ---- Doğru cevapta küçük konfeti (yalnızca transform/opacity; en çok 18 parça, bir saniyede silinir)
  function konfeti(card, btn) {
    if (azalt()) return;
    const r = btn.getBoundingClientRect(), cr = card.getBoundingClientRect(), fx = el("div", "sq-fx");
    for (let i = 0; i < 18; i++) {
      const p = el("i", "sq-kon"), a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
      p.style.left = Math.round(r.left - cr.left + r.width / 2) + "px"; p.style.top = Math.round(r.top - cr.top + r.height / 2) + "px";
      p.style.setProperty("--dx", Math.round(Math.cos(a) * d) + "px"); p.style.setProperty("--dy", Math.round(Math.sin(a) * d - 30) + "px");
      p.style.setProperty("--r", Math.round(Math.random() * 540 - 270) + "deg"); p.style.setProperty("--o", Math.round(Math.random() * 70 - 20));
      fx.append(p);
    }
    card.append(fx); setTimeout(() => fx.remove(), 1000);
  }

  // Cevap durumunu karta çizer. canli=false: kart bellekten yeniden doldurulurken (animasyonsuz).
  function cevapGoster(card, q, secilen, canli) {
    const dogru = secilen === q.d;
    card.querySelectorAll(".sq-opt").forEach(b => { b.disabled = true; const oi = +b.dataset.oi; b.classList.add(oi === q.d ? "ok" : oi === secilen ? "no" : "sol"); });
    card.classList.add(dogru ? "dogru" : "yanlis"); if (!canli) card.classList.add("kapali");
    const fb = card.querySelector(".sq-fb"), nx = el("button", "btn sm sq-next", card.nextElementSibling && card.nextElementSibling.classList.contains("sq-son") ? "Özeti gör" : "Sonraki soru");
    nx.type = "button";
    fb.append(el("b", dogru ? "ok" : "no", dogru ? "Doğru!" : "Doğru cevap: " + q.o[q.d]));
    if (canli && dogru && S.seri >= 3) fb.append(el("span", "sq-rozet", S.seri + " doğru üst üste"));
    fb.append(el("p", "", q.a), nx); fb.hidden = false;
    card.querySelector(".sq-ipucu").hidden = true;
    return { dogru, fb, nx };
  }

  function cevapla(card, btn) {
    if (card._st.cevap !== null) return;
    const q = BANKA[card.dataset.id], secilen = +btn.dataset.oi, dogru = secilen === q.d;
    card._st.cevap = secilen; card.dataset.done = "1";
    S.cevap++; S.seri = dogru ? S.seri + 1 : 0; if (dogru) S.dogru++;
    kayit[q.id] = dogru ? 1 : 0; kaydet(); soruEsiSay(me.uid);
    const { fb, nx } = cevapGoster(card, q, secilen, true);
    sayac(); pop("sqDogru"); if (dogru) { pop("sqSeri"); konfeti(card, btn); }
    if (!dogru && navigator.vibrate) { try { navigator.vibrate(20); } catch (_) {} }
    nx.focus({ preventScroll: true });
    // Şıklar çekildikten sonra hâlâ yer yetmiyorsa görseli küçült; açıklama ve "Sonraki" düğmesi her zaman görünür kalsın
    setTimeout(() => {
      if (!card.isConnected || !card.classList.contains("hid")) return;
      if (card.scrollHeight > card.clientHeight + 2 && card.querySelector(".sq-gorsel")) card.classList.add("kisa");
      fb.scrollIntoView({ block: "nearest", behavior: azalt() ? "auto" : "smooth" });
    }, 640);
  }

  const sonraki = card => { const n = card && card.nextElementSibling; if (n) n.scrollIntoView({ behavior: azalt() ? "auto" : "smooth", block: "start" }); };

  // ---- Büyütme penceresi (<dialog>: odak tuzağı ve Esc tarayıcıdan gelir)
  const dlg = document.createElement("dialog"); dlg.className = "sq-dlg"; dlg.setAttribute("aria-label", "Büyütülmüş soru");
  const kutu = el("div", "sq-dlg-kutu"), dUst = el("div", "sq-dlg-ust"), dKonu = el("span", "sq-konu"), dZ = el("div", "sq-dlg-z"), dSoru = el("h2", "sq-dlg-soru"), dG = el("div", "sq-dlg-g"), dSec = el("ol", "sq-dlg-sec");
  let zoom = 1;
  const zUygula = () => { const s = dG.querySelector("svg"); if (s) s.style.width = Math.round(zoom * 100) + "%"; };
  const dBtn = (txt, aria, fn, cls) => { const b = el("button", "sq-dlg-b" + (cls ? " " + cls : ""), txt); b.type = "button"; b.setAttribute("aria-label", aria); b.onclick = fn; return b; };
  const kapatB = dBtn("", "Kapat", () => dlg.close(), "kapat"); kapatB.append(ikon("kapat", 18));
  dZ.append(dBtn("−", "Küçült", () => { zoom = Math.max(1, +(zoom - 0.5).toFixed(1)); zUygula(); }), dBtn("+", "Yakınlaştır", () => { zoom = Math.min(4, +(zoom + 0.5).toFixed(1)); zUygula(); }), dBtn("Sığdır", "Ekrana sığdır", () => { zoom = 1; zUygula(); dG.scrollTo(0, 0); }));
  dUst.append(dKonu, dZ, kapatB); kutu.append(dUst, dSoru, dG, dSec); dlg.append(kutu); document.body.append(dlg);
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dG.addEventListener("dblclick", () => { zoom = zoom > 1 ? 1 : 2; zUygula(); });
  ctx.leave(() => { try { dlg.close(); } catch (_) {} dlg.remove(); });

  async function dialogAc(card) {
    const q = BANKA[card.dataset.id]; if (!q) return;
    dKonu.className = "sq-konu k-" + q.k; dKonu.replaceChildren(ikon(q.k), document.createTextNode(KONULAR[q.k]));
    kutu.className = "sq-dlg-kutu k-" + q.k; dSoru.textContent = q.s; dG.replaceChildren(); dSec.replaceChildren(); zoom = 1;
    dG.hidden = !q.g;
    if (q.g) { await gorselCiz(card); const src = card.querySelector(".sq-gorsel svg"); if (src) { dG.append(src.cloneNode(true)); zUygula(); } }
    dZ.hidden = !q.g;
    card.querySelectorAll(".sq-opt").forEach(b => {
      const li = el("li", b.classList.contains("ok") ? "ok" : b.classList.contains("no") ? "no" : ""); li.append(el("i", "sq-harf", b.querySelector(".sq-harf").textContent), el("span", "", b.querySelector("span").textContent)); dSec.append(li);
    });
    if (!dlg.open) dlg.showModal();
  }

  ctx.on(feed, "click", e => {
    const card = e.target.closest(".sq-card");
    if (e.target.closest(".sq-buyut") || e.target.closest(".sq-gorsel")) { if (card && card.dataset.id) dialogAc(card); return; }
    const opt = e.target.closest(".sq-opt");
    if (opt && card) return cevapla(card, opt);
    if (e.target.closest(".sq-next")) return sonraki(card);
    if (e.target.closest(".sq-again")) return kur();
    if (e.target.closest(".sq-reset")) { for (const k of Object.keys(kayit)) delete kayit[k]; kaydet(); kur(); }
  });

  // Klavye: A–D ya da 1–4 ile cevapla; cevaptan sonra Enter/Boşluk sıradaki soruya geçer
  ctx.on(document, "keydown", e => {
    if (dlg.open || e.altKey || e.ctrlKey || e.metaKey || !aktif || !aktif.dataset.id) return;
    if (aktif.dataset.done && (e.key === "Enter" || e.key === " ") && document.activeElement === feed) { e.preventDefault(); return sonraki(aktif); }
    if (e.key.length !== 1 || aktif.dataset.done) return;
    const n = "abcd".indexOf(e.key.toLowerCase()) >= 0 ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
    const b = n >= 0 && aktif.querySelectorAll(".sq-opt")[n]; if (b) cevapla(aktif, b);
  });

  kur();
  requestAnimationFrame(olcSoon);
}
