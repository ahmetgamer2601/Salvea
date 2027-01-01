// Görünüm: sohbet (app.js yönlendiricisi tarafından yüklenir)
import { db } from "../firebase.js";
import { bellekten, sicakDinle, DK } from "../okuma.js";
import { resizeFit } from "../foto.js";
import { gunAnahtar, seriHesapla, petDurum, camurAdimim } from "../petmantik.js";
import { petEkraniAc } from "../pet-ekran.js";
import { sozSec } from "../pet-soz.js";
import { herkesIcinTemizle } from "../sohbet-sil.js";
import { miniKafa, alevSvg } from "../pet-cizim.js";
import { petBakim, gunlukOdul } from "../pet.js";
import { SORULAR } from "../veri.js";
import { ayarYukle, ayar, ayarKaydet, temaUygula, TEMALAR, BALONLAR, yerelOkundu, yerelOkunduYaz } from "../ayar.js";
import { bildir } from "../push.js";
import { okulUyesi, okulSohbetId, okulNesne, okulGizle, rehberOku, rehbereKatil, rehberTamamla } from "../okul-sohbet.js";
import { fotoTak } from "../profil-foto.js";
import { resimEl, sahibi, bekle as ckBekle, atildi as ckAtildi } from "./cikartma.js?v=1";
const ckEkran = () => import("./cikartma-ekran.js?v=2");   // çıkartma ekranı yalnız gerekince iner
import { collection, query, where, orderBy, limit, startAfter, getDocs, getDoc, doc, setDoc, updateDoc, writeBatch, serverTimestamp, Timestamp, deleteField } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const P = {
  plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M19 12H5M12 19l-7-7 7-7"/>', more: '<circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>', image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>', check2: '<path d="M2 12.5l4.5 4.5L16 7.5"/><path d="M9.5 15.5l1.5 1.5L21 7"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  reply: '<path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>', copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/><circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3a4.9 4.9 0 0 0 4.7-5C22 5.6 17.5 2 12 2z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', down: '<path d="M6 9l6 6 6-6"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>', cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>', flame: '<path d="M12 2c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.4 1 2 2 2 0-3-1-5 1-8z"/>',
  cik: '<path d="M20.5 13.5V7a3.5 3.5 0 0 0-3.5-3.5H7A3.5 3.5 0 0 0 3.5 7v10A3.5 3.5 0 0 0 7 20.5h6.5z"/><path d="M13.5 20.5V17a3.5 3.5 0 0 1 3.5-3.5h3.5"/><path d="M8.7 9.3v.1M14.8 9.3v.1M8.2 13c1 1.4 2.6 2 4.3 1.6"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2"/><circle cx="16" cy="16" r="1.2"/><circle cx="12" cy="12" r="1.2"/>'
};
const ic = (k, c = "") => '<svg class="i ' + c + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[k] + "</svg>";

export const html = `<div class="app" id="app">
<aside class="side">
<div class="sh"><b>Sohbetler</b><button class="ib" id="newb" type="button" aria-label="Yeni mesaj" title="Yeni mesaj">${ic("plus")}</button></div>
<div class="newp" id="newp" hidden></div>
<div id="clist" class="clist"></div>
</aside>
<section class="main">
<div class="emptym" id="emp"><div class="eic">${ic("chat")}</div><b>Bir sohbet seç</b><p>Ya da sağ üstteki artı ile yeni bir mesaj başlat.</p><small>Rehber öğretmenle yazışabilir, takım sohbetine katılabilirsin.</small></div>
<div class="chat" id="chat" hidden>
<header class="ch"><button class="ib" id="cback" type="button" aria-label="Sohbet listesine dön">${ic("back")}</button><button class="chp" id="chp" type="button"><span id="cavw"></span><span class="cht"><b id="ct"></b><small id="cs"></small></span><span class="cseri" id="cseri"></span></button><button class="ib" id="cmore" type="button" aria-label="Sohbet seçenekleri" aria-haspopup="dialog">${ic("more")}</button></header>
<div class="msgs" id="msgs" aria-live="polite"></div>
<button class="jb" id="jb" type="button" hidden aria-label="En alta git">${ic("down")}</button>
<div class="rbar" id="rbar" hidden><div class="q" id="rq"></div><button class="ib" id="rx" type="button" aria-label="Yanıtı kaldır">${ic("x")}</button></div>
<div class="pv" id="pv" hidden><img id="pvi" alt="Seçilen fotoğraf"><span class="pvt">Fotoğraf gönderilecek. İstersen yazı da ekle.</span><button class="ib" id="pvx" type="button" aria-label="Fotoğrafı kaldır">${ic("x")}</button></div>
<div class="qpanel" id="qpanel" hidden></div>
<div class="ckpanel" id="ckpanel" hidden></div>
<footer class="comp" id="comp"><button class="ib" id="qb" type="button" aria-label="Sohbet sorusu seç" title="Gruba sohbet sorusu at" hidden>${ic("bulb")}</button><button class="ib" id="ckb" type="button" aria-label="Çıkartmalar" title="Çıkartmalar">${ic("cik")}</button><label class="ib" for="pf" aria-label="Fotoğraf ekle">${ic("image")}</label><input type="file" id="pf" accept="image/*" hidden>
<textarea id="txt" rows="1" maxlength="1000" placeholder="Mesaj yaz" aria-label="Mesaj"></textarea><button class="send" id="send" type="button" aria-label="Gönder">${ic("send")}</button></footer>
<div class="closed" id="closed" hidden>${ic("lock")}<span>Bu sohbet kapandı. Dönem sona erdiği için mesajlar yalnızca okunabilir.</span></div>
</div></section></div>
<div class="lb" id="lb" hidden><button class="ib lbx" id="lbx" type="button" aria-label="Kapat">${ic("x")}</button><img id="lbi" alt="Fotoğraf"></div>
<div class="scrim2" id="scrim2" hidden></div>
<div class="sheet2" id="sheet2" hidden role="dialog" aria-modal="true"></div>`;
export const max = "none";

export default async function mount(ctx) {
  const me = ctx.me, $ = ctx.$, root = ctx.root;
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const I = (k, c) => { const s = el("span", "ico " + (c || "")); s.innerHTML = ic(k); return s; };
  const toast = (t, iyi) => { S.show(t, iyi); clearTimeout(toast.t); toast.t = setTimeout(() => S.$("msg").className = "msg", 3800); };
  const myName = me.role === "teacher" ? me.ad + " " + me.soyad : (me.takmaAd || me.ad);
  await ayarYukle(me.uid); temaUygula(root);
  const PAL = ["#2c5545", "#8a5a2b", "#4a6a8a", "#7a4a6a", "#5a7a3a", "#a0522d", "#3a6a6a", "#6a5a8a"];
  const colorOf = u => PAL[[...(u || "")].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
  const T = x => (x && x.toMillis ? x.toMillis() : typeof x === "number" ? x : 0);
  const hm = ms => new Date(ms).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  const dayLabel = ms => { const d = new Date(ms), t = new Date(), y = new Date(t); y.setDate(t.getDate() - 1); const k = x => x.toDateString(); return k(d) === k(t) ? "Bugün" : k(d) === k(y) ? "Dün" : d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }); };
  const mobil = () => matchMedia("(max-width:760px)").matches;
  let chats = {}, curId = null, msgs = [], nodes = new Map(), unsubMsg = null, unsubDur = null, hb = null, reply = null, pend = null, lastTyping = 0, firstLoad = true, lastDay = "", seen = {}, people = [], dur = {}, tumM = new Map(), ank = null, eskiBitti = false, eskiYukleniyor = false;
const bilinen = new Set();   // bu oturumda listede görülen sohbetler (çıkarılmayı anlamak için)
const LIM = 40;   // açılışta okunan mesaj sayısı (eskiden 120)
  let istenenSohbet = ctx.query.get("c"), istenenKisi = ctx.query.get("dm");
  const C = () => chats[curId];
  const other = c => c.uyeler.find(u => u !== me.uid);
  const title = c => c.tur === "dm" ? (c.uyeAd[other(c)] || "Sohbet") : c.ad;
  const engelVar = c => !!(c && c.tur === "dm" && c.engel && Object.keys(c.engel).length);   // öğrenci-öğrenci sohbette taraflardan biri engellediyse
  const okulKilit = c => c.tur === "okul" && c.yazan === "ogretmen" && me.role !== "teacher";   // yalnız öğretmenlerin yazdığı okul sohbeti
  const kapandi = c => c.kapali === true || (c.bitisTs && T(c.bitisTs) < Date.now());
const closed = c => okulKilit(c) || c.kapali === true || (c.bitisTs && T(c.bitisTs) < Date.now()) || engelVar(c);
  const unread = c => c.son && c.son.uid !== me.uid && T(c.sonTs) > Math.max(T(c.okundu && c.okundu[me.uid]), yerelOkundu(me.uid, c.id));
  const gizliMs = c => Math.max(T(c.gizli && c.gizli[me.uid]), T(c.temizTs));   // benim temizlemem ya da öğretmenin herkes için temizlemesi   // "geçmişi temizle / sohbeti sil": yalnızca benim ekranımı etkiler
  const ref = () => doc(db, "sohbetler", curId);
  const durRef = () => doc(db, "sohbetler", curId, "durum", "anlik");   // çevrimiçi/yazıyor bilgisi ayrı belgede: sohbet listesini ve rozetleri gereksiz tetiklemez
  const profilGit = uid => { kapatSheet(); ctx.go("kisi", "u=" + encodeURIComponent(uid)); };
  const initial = s => (s || "?").trim().charAt(0).toLocaleUpperCase("tr");
  const avc = (c, cls) => { const a = el("div", "avc" + (cls ? " " + cls : "")); a.style.background = colorOf(c.tur === "dm" ? other(c) : c.id); if (c.tur === "dm") { a.textContent = initial(title(c)); fotoTak(me, a, other(c), c.ogrOgr ? false : me.role === "teacher" ? undefined : true); } else if (c.tur === "okul" && c.logo) { const im = el("img", "avimg"); im.src = c.logo; im.alt = ""; a.append(im); } else a.append(I(c.tur === "sinif" || c.tur === "okul" ? "cap" : "users")); return a; };
  const avUser = (uid, ad, cls, hazir) => { const a = el("div", "avc " + (cls || "s"), initial(ad)); a.style.background = colorOf(uid); return fotoTak(me, a, uid, undefined, hazir); };

  /* ---------- Alt sayfa (sheet) ---------- */
  function kapatSheet() { $("sheet2").hidden = $("scrim2").hidden = true; $("sheet2").replaceChildren(); }
  function acSheet(baslik, ...cocuklar) { const s = $("sheet2"); s.replaceChildren(el("div", "grip"), ...(baslik ? [el("h3", "", baslik)] : []), ...cocuklar); s.hidden = $("scrim2").hidden = false; const f = s.querySelector("button"); if (f) f.focus(); }
  const satir = (ikon, ad, ip, f, tehlike) => { const b = el("button", "srow" + (tehlike ? " dng" : "")); b.type = "button"; b.append(I(ikon)); const m = el("span"); m.append(el("b", "", ad)); if (ip) m.append(el("small", "", ip)); b.append(m); b.onclick = () => { kapatSheet(); f(); }; return b; };
  $("scrim2").onclick = kapatSheet;
  ctx.on(document, "keydown", e => { if (e.key === "Escape") { kapatSheet(); $("lb").hidden = true; } });
  $("lb").onclick = () => $("lb").hidden = true;

  /* ---------- Sohbet serisi ---------- */
  // Her gün yazışmaya devam edince seri büyür. Birebir: iki kişi de; takım: yarısı; sınıf: %25'i (en az 3). Hafta sonu seriyi ne artırır ne bozar.
  // gunAnahtar ve seriHesapla artık petmantik.js içinde (dondurma desteğiyle, test edilebilir)
  function gunlerYama(c) { const bk = gunAnahtar(new Date()), onceki = (c.gunler || {})[me.uid] || []; return onceki.includes(bk) ? {} : { ["gunler." + me.uid]: [...onceki.slice(-34), bk] }; }
  function seriChip(n, tehlike) { const s = el("span", "seri-chip" + (tehlike ? " tehlike" : "") + (n >= 30 ? " b3" : n >= 7 ? " b2" : "")); s.innerHTML = alevSvg(n); s.append(String(n)); s.title = n + " günlük seri" + (tehlike ? ". Bugün yazarsan sürer!" : ""); return s; }
  function petAc(id) { petEkraniAc({ chatId: id, me: { uid: me.uid, rol: me.role, ad: String(me.takmaAd || me.ad || "").split(" ")[0] }, getChat: () => chats[id] }); }
  // Hayvan paneli açılmadan da arada laf atar (başlıktaki küçük hayvanın altında kısa bir balon)
  let cpetSon = 0;
  function cpetTik(zorla) {
    if (document.hidden || document.querySelector(".pe-ov,.hr-ov,.rh")) return; const c = C(); if (!c || c.tur !== "sinif" || !c.pet || !c.pet.tur || c.pet.olum) return;
    if (!zorla && (Date.now() - cpetSon < 150000 || Math.random() > 0.2)) return;
    const gk = "salvea_csoz_" + gunAnahtar(new Date()); let n = 0; try { n = +localStorage.getItem(gk) || 0; } catch (_) {} if (!zorla && n >= 5) return;
    const d = petDurum(c), chip = document.querySelector("#chat .cpet"); if (!chip || d.mod !== "yasiyor" || d.evre < 1) return; cpetSon = Date.now(); try { localStorage.setItem(gk, String(n + 1)); } catch (_) {}
    const sr = seriHesapla(c), m = sozSec(d, { ad: String(me.takmaAd || me.ad || "").split(" ")[0], saat: new Date().getHours(), seri: sr.n, siraBende: d.sira.includes(me.uid) });
    document.querySelectorAll(".cpet-balon").forEach(x => x.remove()); const b = el("button", "cpet-balon", m), r = chip.getBoundingClientRect(); b.type = "button"; document.body.append(b);
    const w = Math.min(220, innerWidth - 24); b.style.width = w + "px"; b.style.top = Math.round(r.bottom + 8) + "px"; const sol = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)); b.style.left = Math.round(sol) + "px"; b.style.setProperty("--ok", Math.round(r.left + r.width / 2 - sol) + "px");
    chip.classList.remove("konusuyor"); void chip.offsetWidth; chip.classList.add("konusuyor"); requestAnimationFrame(() => b.classList.add("goster"));
    b.onclick = () => { b.remove(); petAc(c.id); }; setTimeout(() => { b.classList.remove("goster"); setTimeout(() => b.remove(), 300); }, 5000);
  }
  window.__cpetTik = cpetTik; ctx.every(() => cpetTik(false), 20000); ctx.leave(() => document.querySelectorAll(".cpet-balon").forEach(x => x.remove()));
  function seriGoster(c) {
    const k = $("cseri"); if (!k) return; const sr = seriHesapla(c), oge = [], ac = e => { e.stopPropagation(); petAc(c.id); };
    if (c.tur === "sinif" && c.pet) {   // sınıf hayvanı: başlıkta küçük, dokununca tam pencere
      const d = petDurum(c), b = el("span", "cpet"), bk = gunAnahtar(new Date()), l = ((c.pet.bes || {})[me.uid]) || [], temizSirasi = d.mod === "yasiyor" && camurAdimim(d.camur, me.uid) && (d.camur.a === me.uid || d.camur.b === me.uid);
      b.setAttribute("role", "button"); b.tabIndex = 0; b.setAttribute("aria-label", d.kayip ? "Sınıf hayvanı kayıp! Aramaya katılmak için dokun" : "Sınıf hayvanı: " + (d.ad || "yumurta")); b.title = d.kayip ? (d.ad || "Hayvanımız") + " kayıp, aramaya katıl" : d.ad || "Sınıfın hayvanı";
      b.innerHTML = miniKafa(d.tur && d.tur.id, d.mod === "yasiyor" ? d.evre : 0, "hy", d.mod === "yildiz");
      if (d.mod === "secim" || d.mod === "yildiz" || temizSirasi || (d.mod === "yasiyor" && d.evre > 0 && !d.doymus && !d.hs && (!l.includes(bk + "m") || !l.includes(bk + "s")))) b.classList.add("dikkat");
      if (d.kayip) b.classList.add("kayip", "dikkat");   // kayıp hayvan: rozet soluk ve titrek turuncu uyarı noktası
      b.onclick = ac; b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ac(e); } }; oge.push(b);
    }
    if (sr.n >= 1) { const ch = seriChip(sr.n, sr.tehlike); if (c.tur === "sinif" && c.pet) ch.onclick = ac; oge.push(ch); }
    k.replaceChildren(...oge);
  }
  function kutlaKontrol(c) {
    if (!c) return; const sr = seriHesapla(c); if (![3, 7, 14, 30, 50, 100].includes(sr.n)) return; const ak = "salvea_seri_" + me.uid + "_" + c.id + "_" + sr.n; try { if (localStorage.getItem(ak)) return; localStorage.setItem(ak, "1"); } catch (_) {}
    const k = el("div", "seri-kutla"), a = el("div", "seri-alev"); a.innerHTML = ic("flame"); k.append(a, el("b", "", sr.n + " günlük seri!"), el("span", "", c.tur === "dm" ? "Her gün yazışmaya devam edin." : "Bu sohbet her gün canlı.")); root.append(k); setTimeout(() => k.classList.add("kapan"), 3000); setTimeout(() => k.remove(), 3500);
  }

  /* ---------- Sohbet listesi ---------- */
  const listeKaynak = snap => {
    chats = {}; snap.forEach(d => chats[d.id] = { id: d.id, ...d.data({ serverTimestamps: "estimate" }) }); if (okul) chats[okul.id] = okul;
    snap.forEach(d => bilinen.add(d.id)); if (curId && bilinen.has(curId) && !chats[curId]) cikarildi(curId);   // sohbetten çıkarıldın
    renderList();
    if (curId && chats[curId]) { sub(); comp(); updTicks(); markRead(); }
    if (istenenSohbet && chats[istenenSohbet]) { const id = istenenSohbet; istenenSohbet = null; open(id); }
    if (istenenKisi) { const u = istenenKisi; istenenKisi = null; kisiyeYaz(u); }
  };
  // Liste, nav.js'in zaten dinlediği sorgudan gelir: aynı sorguyu ikinci kez dinlemek okumayı ikiye katlıyordu.
  const listeAl = () => { if (window.__salveaSohbetler) listeKaynak(window.__salveaSohbetler); };
  ctx.on(window, "salvea-sohbetler", listeAl);
  { let kendi = false; const fb = setTimeout(() => { if (!window.__salveaSohbetler && !kendi) { kendi = true; ctx.snap(query(collection(db, "sohbetler"), where("uyeler", "array-contains", me.uid)), listeKaynak, e => toast("Sohbetler okunamadı: " + (e.code || e.message))); } }, 5000); ctx.leave(() => clearTimeout(fb)); }
  /* ---------- Okul sohbeti: tek belge dinlenir, üye listesi yoktur ---------- */
  const okId = okulUyesi(me) ? okulSohbetId(me) : null; let okul = null, okulYok = false;
  if (okId) {
    if (window.__salveaOkul && window.__salveaOkul.id === okId) okul = chats[okId] = okulNesne(me, okId, window.__salveaOkul);
    rehbereKatil(me);
    ctx.snap(doc(db, "sohbetler", okId), s => {
      okulYok = !s.exists(); okul = okulYok ? null : okulNesne(me, okId, s.data({ serverTimestamps: "estimate" }));
      if (okul) chats[okId] = okul; else delete chats[okId];
      window.__salveaOkul = okul; window.dispatchEvent(new Event("salvea-okul"));
      if (curId === okId && okul) { baslik(); sub(); comp(); updTicks(); markRead(); }
      renderList(); if (okul && istenenSohbet === okId) { istenenSohbet = null; open(okId); }
    }, () => { okulYok = !okul; renderList(); });
  }
  const baslik = () => { const c = C(); $("ct").textContent = title(c); $("cavw").replaceChildren(avc(c)); };
  async function okulAyarAc() {
    const c = okul;
    try {
      const { okulAyar } = await import("./okul-ayar.js");
      acSheet(c ? "Okul sohbetini düzenle" : "Okul sohbeti oluştur", okulAyar({ me, c, toast, bitti: yeni => { kapatSheet(); toast(yeni ? "Okul sohbeti hazır." : "Kaydedildi.", true); if (yeni) { istenenSohbet = okId; if (chats[okId]) { istenenSohbet = null; open(okId); } ogrencileriAl().then(L => rehberTamamla(me, L)).catch(() => {}); } } }));
    } catch (_) { toast("Pencere açılamadı. Bağlantını kontrol et."); }
  }
  function okulBilgi(c) {
    const k = el("div", "ok-bilgi"); k.append(avc(c, "dev"), el("b", "", c.ad)); if (c.aciklama) k.append(el("p", "", c.aciklama)); k.append(el("small", "", "Okulundaki bütün öğrenciler ve öğretmenler burada."));
    acSheet("", k, ...(me.role === "teacher" ? [satir("palette", "Okul sohbetini düzenle", "Fotoğraf, ad, kimler yazabilir", okulAyarAc)] : []));
  }
  function onizleme(c) {
    const f = document.createDocumentFragment(); if (!c.son) { f.append("Henüz mesaj yok"); return f; }
    if (c.son.uid === me.uid) f.append("Sen: "); else if (c.tur === "takim" || c.tur === "okul") f.append((c.son.ad || "").split(" ")[0] + ": ");
    if (c.son.foto) f.append(I("image", "mini"));
    const t = (c.son.metin || "").replace(/^💡 /, ""); if (c.son.metin && c.son.metin.startsWith("💡 ")) f.append(I("bulb", "mini")); f.append(c.son.foto && !c.son.metin ? "Fotoğraf" : t); return f;
  }
  // Liste parmak altındayken yeniden çizilmez (dokunulan satır silinince telefonda kaydırma takılıyordu); kaydırma durunca güncellenir
  let parmakListede = false, listeMesgul = false, listeBekliyor = false, listeZ = 0;
  const listeBirak = () => { clearTimeout(listeZ); listeZ = setTimeout(() => { listeMesgul = false; if (listeBekliyor) renderList(); }, 250); };
  { const cl = $("clist"), bit = () => { parmakListede = false; listeBirak(); };
    cl.addEventListener("touchstart", () => { clearTimeout(listeZ); parmakListede = listeMesgul = true; }, { passive: true });
    cl.addEventListener("touchend", bit, { passive: true }); cl.addEventListener("touchcancel", bit, { passive: true });
    cl.addEventListener("scroll", () => { if (listeMesgul && !parmakListede) listeBirak(); }, { passive: true });
    ctx.leave(() => clearTimeout(listeZ)); }
  // Yalnızca değişen satırlar yenilenir, diğerleri yerinde kalır
  function listeYaz(yeni) {
    const cl = $("clist"), eski = new Map([...cl.children].filter(x => x.dataset.id).map(x => [x.dataset.id, x]));
    const son = yeni.map(n => { const e = eski.get(n.dataset.id); return e && e.outerHTML === n.outerHTML ? e : n; }), kalan = new Set(son);
    [...cl.children].forEach(x => { if (!kalan.has(x)) x.remove(); });
    son.forEach((n, i) => { if (cl.children[i] !== n) cl.insertBefore(n, cl.children[i] || null); });
  }
  function renderList() {
    rozet();
    if (listeMesgul) { listeBekliyor = true; return; } listeBekliyor = false;
    // Kendi "sil / listemden kaldır" tercihim: özel mesaj ve takım sohbetlerinde, yeni mesaj gelene kadar listeden kalkar (sınıf sohbeti hiç kalkmaz; öğretmenin herkes için temizlemesi listeyi etkilemez)
    const benGizli = c => (c.tur === "dm" || c.tur === "takim") && T(c.gizli && c.gizli[me.uid]) && T(c.gizli[me.uid]) >= T(c.sonTs);
    const list = Object.values(chats).filter(c => !benGizli(c)).sort((a, b) => (T(b.sonTs) || T(b.olusturma)) - (T(a.sonTs) || T(a.olusturma)));
    const yeniOkul = me.role === "teacher" && okId && okulYok && !chats[okId] ? [okulEkle()] : [];
    if (!list.length && !yeniOkul.length) return $("clist").replaceChildren(el("div", "emptym kucuk", "Henüz sohbetin yok. Artı düğmesiyle rehber öğretmenine yazabilirsin."));
    listeYaz(yeniOkul.concat(list.map(c => {
      const b = el("button", "citem" + (c.id === curId ? " on" : "") + (unread(c) ? " un" : "")), mid = el("div", "cm"), nm = el("div", "t", title(c)), tm = el("div", "tm"), p = el("div", "p");
      b.type = "button"; if (c.tur === "okul" ? c.kapali : closed(c)) nm.append(el("span", "clo", c.tur === "okul" ? "donduruldu" : "kapandı"));
      p.append(onizleme(c)); mid.append(nm, p);
      if (c.sonTs && c.son) tm.append(el("div", "", hm(T(c.sonTs)))); if (unread(c)) tm.append(el("span", "udot")); { const sr = seriHesapla(c); if (sr.n >= 2) tm.append(seriChip(sr.n, sr.tehlike)); }
      if (unread(c) && seen[c.id] && seen[c.id] !== T(c.sonTs) && c.id !== curId) b.classList.add("flash");
      seen[c.id] = T(c.sonTs);
      b.dataset.id = c.id; b.append(avc(c), mid, tm); b.onclick = () => open(c.id); return b;
    })));
  }
  function okulEkle() { const b = el("button", "citem okul-yeni"), a = el("div", "avc"), m = el("div", "cm"); b.type = "button"; b.dataset.id = "okul-yeni"; a.append(I("plus")); m.append(el("div", "t", "Okul sohbeti oluştur"), el("div", "p", "Bütün okul tek sohbette")); b.append(a, m); b.onclick = okulAyarAc; return b; }

  /* ---------- Sohbeti aç / kapat ---------- */
  function open(id) {
    if (!chats[id]) return;   // üyesi olmadığın sohbet açılmaz
    if (unsubMsg) unsubMsg(); if (unsubDur) unsubDur(); dur = {}; clearInterval(hb);
    curId = id; msgs = []; nodes = new Map(); lastDay = ""; firstLoad = true; tumM = new Map(); ank = null; eskiBitti = false; eskiYukleniyor = false; reply = null; pend = null; kapatSheet();
    $("msgs").replaceChildren(); updReply(); updPv(); $("newp").hidden = true;
    ckKapat(); $("app").classList.add("inchat"); $("emp").hidden = true; $("chat").hidden = false;
    if (mobil() && !(history.state && history.state.sohbet)) history.pushState({ sohbet: id }, "");   // telefonun geri tuşu önce listeye dönsün
    const c = C(); baslik();
    sub(); comp(); renderList();
    petBakim(c, me.uid).catch(() => {}); dur = {}; if (c.tur === "dm") unsubDur = ctx.snap(durRef(), s => { dur = s.exists() ? s.data() : {}; sub(); }, () => {});   // çevrimiçi/yazıyor yalnızca birebir sohbette (grupta her yazı herkese okuma olarak yansıyordu)
    unsubMsg = sicakDinle(id, query(collection(db, "sohbetler", id, "mesajlar"), orderBy("ts", "desc"), limit(LIM)), snap => {
      snap.docs.forEach(d => tumM.set(d.id, mesajOlustur(d))); if (!ank) ank = snap.docs[snap.docs.length - 1] || null; if (!eskiBitti && !snap.metadata.fromCache && snap.docs.length < LIM) eskiBitti = true; msgs = msgListe(id);
      paint(); eskiDugme(); markRead();
    }, e => { if (e.code === "permission-denied" && curId === id) return cikarildi(id); toast("Mesajlar okunamadı: " + (e.code || e.message)); }); ctx.leave(unsubMsg);
    beat(); hb = ctx.every(beat, 60000);
  }
  // Üyelikten çıkarılınca: ekranı hemen kapat, mesajları sil, uyarı göster (nav.js uyarıyı bir kez gösterir)
  function cikarildi(id) {
    const ad = chats[id] ? title(chats[id]) : "", acikti = curId === id; delete chats[id];
    if (acikti) { tumM = new Map(); msgs = []; nodes = new Map(); lastDay = ""; $("msgs").replaceChildren(); kapatSohbet(); }
    renderList(); if (window.__salveaCikarildi) window.__salveaCikarildi(id, ad);
  }
  // Hayvan penceresinden "eşine yaz": öğrenci-öğrenci özel sohbeti aç (kişi bilgisi zaten sohbet belgesinde, ek okuma yok)
  ctx.on(window, "salvea-dmac", e => { const d = e.detail || {}, c = chats[d.chatId]; if (!c || !d.uid || d.uid === me.uid) return; startDm({ uid: d.uid, ad: (c.uyeAd && c.uyeAd[d.uid]) || "Arkadaşın", ogr: true }); });
  ctx.on(window, "salvea-cikarildi", e => { const id = e.detail && e.detail.id; if (id && (curId === id || chats[id])) cikarildi(id); });
  function kapatSohbet() {
    if (unsubMsg) unsubMsg(); if (unsubDur) unsubDur(); unsubMsg = unsubDur = null; clearInterval(hb); curId = null; kapatSheet();
    const ap = $("app"), chp = $("chat"), emp = $("emp"); ap.classList.remove("inchat");
    const bitir = () => { if (!ap.classList.contains("inchat")) { chp.hidden = true; emp.hidden = false; } };
    if (mobil()) setTimeout(bitir, 340); else bitir();   // telefonda panel kayarak kapanırken içerik kaybolmasın
    renderList();
  }
  $("cback").onclick = () => { if (history.state && history.state.sohbet) history.back(); else kapatSohbet(); };
  ctx.on(window, "popstate", () => { if ($("app").classList.contains("inchat") && !(history.state && history.state.sohbet)) kapatSohbet(); });

  /* ---------- Üst bilgi: yazıyor / çevrimiçi ---------- */
  function sub() {
    const c = C(); if (!c) return; seriGoster(c); const now = Date.now(), others = c.uyeler.filter(u => u !== me.uid), s = $("cs"); s.className = "";
    if (c.tur === "okul") return void (s.textContent = c.kapali ? "Donduruldu" : c.aciklama || "Bütün okul");
    if (closed(c)) return void (s.textContent = engelVar(c) ? "" : "Bu sohbet kapandı");
    const typing = others.filter(u => now - T(dur.yaziyor && dur.yaziyor[u]) < 8000);
    if (typing.length) { s.className = "typing"; s.replaceChildren(el("span", "", c.tur === "dm" ? "yazıyor" : typing.map(u => (c.uyeAd[u] || "").split(" ")[0]).join(", ") + " yazıyor")); const d = el("span", "dots"); d.append(el("i"), el("i"), el("i")); s.append(d); return; }
    const online = others.filter(u => now - T(dur.aktif && dur.aktif[u]) < 150000);
    s.className = online.length ? "on" : "";
    if (c.tur === "dm") { const t = T(dur.aktif && dur.aktif[others[0]]); s.textContent = online.length ? "çevrimiçi" : t ? "son görülme " + dayLabel(t).toLowerCase() + " " + hm(t) : "çevrimdışı"; }
    else { const sr = seriHesapla(c); s.textContent = c.uyeler.length + " üye" + (c.tur === "sinif" ? " · bugün " + sr.bugunSayi + " kişi yazdı" : "") + (online.length ? " · " + online.length + " çevrimiçi" : ""); }
  }
  ctx.every(sub, 4000);
  function beat() { if (!curId || document.hidden || !C() || closed(C()) || C().tur !== "dm") return; setDoc(durRef(), { aktif: { [me.uid]: Date.now() } }, { merge: true }).catch(() => {}); }
  ctx.on(document, "visibilitychange", () => { if (!document.hidden) { beat(); markRead(); } });
  $("chp").onclick = () => { const c = C(); if (!c) return; if (c.tur === "dm") profilGit(other(c)); else if (c.tur === "okul") okulBilgi(c); else uyeler(c); };
  $("cmore").onclick = () => {
    const c = C(); if (!c) return;
    acSheet(title(c), satir("palette", "Görünümü özelleştir", "Sohbet rengi, mesaj rengi, okundu bilgisi", gorunum),
      c.tur === "dm" ? satir("user", "Profili gör", null, () => profilGit(other(c))) : c.tur === "okul" ? (me.role === "teacher" ? satir("palette", "Okul sohbetini düzenle", "Fotoğraf, ad, kimler yazabilir", okulAyarAc) : satir("users", "Sohbet bilgisi", null, () => okulBilgi(c))) : satir("users", "Üyeleri gör", c.uyeler.length + " kişi", () => uyeler(c)),
      satir("bell", "Bildirim ayarları", null, () => ctx.go("ayarlar")),
      ...(c.tur === "dm" && c.ogrOgr && (!engelVar(c) || c.engel[me.uid]) ? [c.engel && c.engel[me.uid] ? satir("ban", "Engeli kaldır", "Tekrar mesajlaşabilirsiniz", () => engelle(c, false)) : satir("ban", "Engelle", "Birbirinize mesaj yazamazsınız. İstediğin zaman kaldırabilirsin.", () => onayla("Bu kişi engellensin mi?", "Siz birbirinize mesaj gönderemezsiniz. Engeli istediğin zaman kaldırabilirsin. Rahatsız edici bir mesaj varsa mesaja uzun basıp bildirmeyi de unutma.", () => engelle(c, true)), true)] : []),
      ...(c.tur === "sinif" ? [satir("cap", "Sınıf sayfası", "Öğretmenler ve ayarlar", () => ctx.go("sinif"))] : []),
      satir("trash", "Geçmişi temizle", "Yalnızca senin ekranından silinir", () => onayla("Geçmiş temizlensin mi?", "Bu sohbetteki eski mesajlar yalnızca senin ekranında gizlenir.", () => temizle(false))),
      ...(c.tur === "takim" ? [satir("trash", "Sohbeti listemden kaldır", "Yalnızca senin listenden kalkar; yeni mesaj gelirse yeniden görünür", () => onayla("Sohbet listenden kaldırılsın mı?", "Bu takım sohbeti yalnızca senin listenden kalkar. Diğer üyeler etkilenmez.", () => temizle(true)), true)] : []),
      ...(me.role === "teacher" && (c.tur === "sinif" || c.tur === "takim" || c.tur === "okul") ? [satir("trash", "Tüm geçmişi herkes için sil", "Bu sohbetteki bütün mesajlar kalıcı silinir", () => onayla("Tüm geçmiş herkes için silinsin mi?", "Bu sohbetteki bütün mesajlar KALICI olarak silinir ve geri getirilemez. Sınıfı yayına almadan önce deneme mesajlarını temizlemek için kullan.", () => herkesTemizle(c.id)), true)] : []),
      ...(c.tur === "dm" ? [satir("trash", "Sohbeti sil", "Listeden kaldırır; yeni mesaj gelirse yeniden görünür", () => onayla("Sohbet silinsin mi?", "Sohbet yalnızca senin listenden kaldırılır. Karşındaki kişi etkilenmez.", () => temizle(true)), true)] : []));
  };
  async function engelle(c, ac) {
    try {
      await updateDoc(doc(db, "sohbetler", c.id), { ["engel." + me.uid]: ac ? true : deleteField() });
      const e0 = { ...(chats[c.id] && chats[c.id].engel || {}) }; if (ac) e0[me.uid] = true; else delete e0[me.uid];
      chats[c.id] = { ...chats[c.id], engel: e0 }; comp(); sub(); toast(ac ? "Engellendi." : "Engel kaldırıldı.");
    } catch (e) { toast("İşlem yapılamadı: " + (e.code || e.message)); }
  }
  function onayla(baslik, metin, f) {
    const evet = el("button", "btn", "Evet"), iptal = el("button", "btn ghost", "Vazgeç"), k = el("div", "onay"); evet.type = iptal.type = "button"; evet.onclick = () => { kapatSheet(); f(); }; iptal.onclick = kapatSheet; k.append(evet, iptal); acSheet(baslik, el("p", "bilgi", metin), k);
  }
  async function herkesTemizle(id) {
    try { toast("Siliniyor…"); const n = await herkesIcinTemizle(id, k => toast(k + " mesaj silindi…")); tumM = new Map(); msgs = []; nodes.forEach(x => x.remove()); nodes = new Map(); lastDay = ""; $("msgs").replaceChildren(); toast(n + " mesaj herkes için silindi.", true); }
    catch (e) { toast("Silinemedi: " + (e.code || e.message)); }
  }
  async function temizle(sohbetiKapat) {
    const id = curId; if (!id) return;
    if (chats[id].tur === "okul") okulGizle(me, id);   // yalnız bu cihazda: herkes yazsaydı bütün okula okuma olarak yansırdı
    else try { await updateDoc(doc(db, "sohbetler", id), { ["gizli." + me.uid]: serverTimestamp() }); } catch (e) { return toast("İşlem yapılamadı: " + (e.code || e.message)); }
    chats[id] = { ...chats[id], gizli: { ...(chats[id].gizli || {}), [me.uid]: Date.now() } }; if (okul && id === okul.id) okul = chats[id]; msgs = []; nodes.forEach(n => n.remove()); nodes = new Map(); lastDay = ""; $("msgs").replaceChildren();
    if (sohbetiKapat) kapatSohbet(); else { renderList(); toast("Geçmiş temizlendi."); }
  }
  async function rapor(m) {
    try { const id = curId + "_" + m.id + "_" + me.uid; await setDoc(doc(db, "raporlar", id), { okulId: me.okulId, sohbetId: curId, mesajId: m.id, mesajUid: m.uid, mesajAd: m.ad || "", metin: (m.metin || "Fotoğraf").slice(0, 300), bildiren: me.uid, bildirenAd: myName, durum: "yeni", ts: serverTimestamp() }); bildir("rapor", { id }); toast("Bildirildi. Öğretmenlerin inceleyecek."); }
    catch (e) { toast(e.code === "permission-denied" ? "Bu mesajı zaten bildirdin." : "Bildirilemedi: " + (e.code || e.message)); }
  }
  function uyeler(c) {
    acSheet(c.ad, ...c.uyeler.map(u => { const b = el("button", "srow"); b.type = "button"; const nm = (c.uyeAd[u] || "Üye"); b.append(avUser(u, nm), (() => { const m = el("span"); m.append(el("b", "", nm + (u === me.uid ? " (sen)" : ""))); m.append(el("small", "", "Profili gör")); return m; })()); b.onclick = () => profilGit(u); return b; }));
  }
  function gorunum() {
    const kayit = (() => { let t; return y => { clearTimeout(t); t = setTimeout(() => ayarKaydet(me.uid, y).catch(e => toast("Kaydedilemedi: " + (e.code || e.message))), 400); }; })();
    const grup = (liste, alan, renk) => { const g = el("div", "swg"); const ciz = () => g.replaceChildren(...liste.map(x => { const b = el("button", "swb"); b.type = "button"; b.setAttribute("aria-pressed", String(ayar()[alan] === x.id)); b.setAttribute("aria-label", x.ad); const d = el("span", "swc"); d.style.background = renk(x); b.append(d, el("small", "", x.ad)); b.onclick = () => { Object.assign(ayar(), { [alan]: x.id }); temaUygula(root); ciz(); kayit({ [alan]: x.id }); }; return b; })); ciz(); return g; };
    const ok = el("div", "setrow"), okm = el("div"), okb = el("button", "swt"); okb.type = "button"; okb.setAttribute("role", "switch"); okb.setAttribute("aria-checked", String(!ayar().okunduGizle)); okb.setAttribute("aria-label", "Okundu bilgisini göster"); okb.append(el("i"));
    okm.append(el("b", "", "Okundu bilgisini göster"), el("small", "", "Kapatırsan başkaları mesajlarını ne zaman okuduğunu göremez; sen de onların okundu bilgisini göremezsin."));
    okb.onclick = () => { const v = okb.getAttribute("aria-checked") !== "true"; okb.setAttribute("aria-checked", String(v)); Object.assign(ayar(), { okunduGizle: !v }); tumunuYenile(); kayit({ okunduGizle: !v }); if (v) markRead(); };
    ok.append(okm, okb);
    acSheet("Sohbet görünümü", el("h4", "", "Sohbet rengi"), grup(TEMALAR, "sohbetTema", x => x.bg), el("h4", "", "Mesaj rengi"), grup(BALONLAR, "balonRenk", x => x.bg), ok);
  }
  const tumunuYenile = () => { nodes.forEach(n => n._sig = ""); updTicks(); };

  /* ---------- Mesaj havuzu ve eski mesajlar (kota: açılışta az oku, gerekirse sayfa sayfa getir) ---------- */
  const mesajOlustur = d => ({ id: d.id, ...d.data({ serverTimestamps: "estimate" }), pending: d.metadata.hasPendingWrites });
  const msgListe = id => [...tumM.values()].filter(m => !m.ts || T(m.ts) > gizliMs(chats[id] || {})).sort((a, b) => ((T(a.ts) || Infinity) - (T(b.ts) || Infinity)) || (a.id < b.id ? -1 : 1));
  function eskiDugme() {
    const box = $("msgs"), b0 = box.querySelector(".eski-btn");
    if (eskiBitti || !ank) { if (b0) b0.remove(); return; }
    if (b0) return;
    const b = el("button", "eski-btn", "Daha eski mesajlar"); b.type = "button"; b.onclick = eskiYukle; box.prepend(b);
  }
  function yenidenCiz() {
    const box = $("msgs"), h0 = box.scrollHeight, t0 = box.scrollTop;
    hazir = nodes; box.replaceChildren(); nodes = new Map(); lastDay = ""; firstLoad = true;   // çizilmiş mesajlar aynen kullanılır, fotoğraflar yeniden yüklenmez
    paint(); hazir = null; eskiDugme();
    altta = false; box.scrollTop = t0 + (box.scrollHeight - h0);   // okuduğun yerde kal
  }
  async function eskiYukle() {
    const cid = curId; if (!cid || !ank || eskiYukleniyor) return;
    eskiYukleniyor = true; const b = $("msgs").querySelector(".eski-btn"); if (b) { b.disabled = true; b.textContent = "Yükleniyor…"; }
    try {
      const s = await getDocs(query(collection(db, "sohbetler", cid, "mesajlar"), orderBy("ts", "desc"), startAfter(ank), limit(LIM)));
      if (cid !== curId) return;
      s.docs.forEach(d => tumM.set(d.id, mesajOlustur(d))); if (s.docs.length) ank = s.docs[s.docs.length - 1]; if (s.docs.length < LIM) eskiBitti = true;
      msgs = msgListe(cid); yenidenCiz();
    } catch (e) { toast("Eski mesajlar okunamadı: " + (e.code || e.message)); const b2 = $("msgs").querySelector(".eski-btn"); if (b2) { b2.disabled = false; b2.textContent = "Daha eski mesajlar"; } }
    finally { eskiYukleniyor = false; }
  }

  /* ---------- Mesajları çiz ---------- */
  // Çıkartma mesajı: resim Firestore'da değil, yalnız adresi mesajın "yanit" alanında durur (başkasının çıkartması kullanılamaz)
  const ckOf = m => { const a = !m.silindi && m.yanit && typeof m.yanit.ck === "string" ? m.yanit.ck : ""; return a && sahibi(a) === m.uid ? a : ""; };
  function readState(m) {
    if (m.uid !== me.uid) return ""; const c = C(), mt = T(m.ts); if (!mt || m.pending) return "p";
    if (ayar().okunduGizle) return "s";
    const o = c.uyeler.filter(u => u !== me.uid), n = o.filter(u => T(c.okundu && c.okundu[u]) >= mt).length;
    return n === o.length && n > 0 ? "r" : n > 0 ? "h" : "s";
  }
  const sigOf = m => [m.silindi, T(m.ts), m.pending, readState(m), m.foto ? 1 : 0, ayar().okunduGizle].join("|");
  let hazir = null, altta = true;   // altta: kullanıcı en son mesajları mı okuyor
  function paint() {
    const box = $("msgs"), first = firstLoad, near = box.scrollHeight - box.scrollTop - box.clientHeight < 150, ids = new Set(msgs.map(m => m.id));
    nodes.forEach((n, id) => { if (!ids.has(id)) { n.remove(); nodes.delete(id); } });
    let added = false, mine = false;
    msgs.forEach(m => {
      let n = nodes.get(m.id);
      if (!n) {
        const d = dayLabel(T(m.ts) || Date.now()); if (d !== lastDay) { box.append(el("div", "sep", d)); lastDay = d; }
        n = (hazir && hazir.get(m.id)) || el("div", "row " + (m.uid === me.uid ? "me" : "them") + (first ? "" : " anim")); n.dataset.id = m.id; nodes.set(m.id, n); box.append(n); added = true; if (m.uid === me.uid) mine = true;
      }
      const sig = sigOf(m); if (n._sig !== sig) { n._sig = sig; fill(n, m); }
    });
    firstLoad = false;
    if (first) altta = true;
    if (added && (first || near || mine)) box.scrollTo({ top: box.scrollHeight, behavior: first ? "auto" : "smooth" });
  }
  function updTicks() { msgs.forEach(m => { const n = nodes.get(m.id); if (!n) return; const sig = sigOf(m); if (n._sig !== sig) { n._sig = sig; fill(n, m); } }); }
  const tikSpan = st => { const s = el("span", "tick" + (st === "r" ? " read" : "")); s.setAttribute("aria-label", st === "p" ? "Gönderiliyor" : st === "s" ? "Gönderildi" : st === "r" ? "Okundu" : "Teslim edildi"); s.innerHTML = ic(st === "p" ? "clock" : st === "s" ? "check" : "check2"); return s; };
  function fill(n, m) {
    const c = C(), mine = m.uid === me.uid, grp = c.tur !== "dm", ck = ckOf(m), bot = m.uid === "salvea" || m.bot === true, b = el("div", "bub");
    if (m.silindi) { b.classList.add("del"); b.append(I("ban"), el("span", "", m.silan && m.silan !== m.uid ? "Bu mesaj rehber öğretmen tarafından silindi" : "Bu mesaj silindi")); }
    else {
      if (bot) { b.classList.add("bot"); b.append(el("span", "nm bot-nm", "Salvea" + (m.etiket ? " · " + m.etiket : ""))); }
      else if (grp && !mine) { const nm = el("button", "nm", m.ad); nm.type = "button"; nm.style.color = colorOf(m.uid); nm.onclick = () => profilGit(m.uid); b.append(nm); }
      if (m.yanit && m.yanit.id) { const q = el("button", "quote"); q.type = "button"; const qs = el("span"); if (m.yanit.foto) qs.append(I("image", "mini")); qs.append(m.yanit.metin || (m.yanit.foto ? "Fotoğraf" : "")); q.append(el("b", "", m.yanit.ad), qs); q.onclick = () => jump(m.yanit.id); b.append(q); }
      if (m.fotoSil && (!m.foto || T(m.fotoSil) < Date.now())) { const e = el("em", "tx exp"); e.append(I("image", "mini"), "Fotoğrafın saklama süresi doldu"); b.append(e); }
      else if (m.foto) { const im = el("img", "ph"); im.src = m.foto; im.alt = "Gönderilen fotoğraf"; im.onclick = () => { $("lbi").src = m.foto; $("lb").hidden = false; }; b.append(im); }
      if (ck) { b.classList.add("ckm"); const im = resimEl(ck, "ckr"); im.onclick = () => ckEkran().then(E => E.kartAc({ kok: document.body, adres: ck, benim: mine })).catch(() => toast("Çıkartma açılamadı.")); b.append(im); }
      else if (m.metin) { if (m.metin.startsWith("💡 ")) { b.classList.add("soru"); b.append(I("bulb", "qi")); b.append(el("span", "tx", m.metin.slice(3))); } else b.append(el("span", "tx", m.metin)); }
    }
    const mt = el("span", "mt"); if (m.ts) mt.append(el("time", "", hm(T(m.ts)))); if (mine && !m.silindi) mt.append(tikSpan(readState(m)));
    b.append(mt);
    n.replaceChildren();
    if (grp && !mine) { const av = el("button", "mav"); av.type = "button"; av.setAttribute("aria-label", m.ad + " profilini aç"); if (bot) { const im = el("img", "botav"); im.src = "logo.png"; im.alt = "Salvea"; av.append(im); av.style.cursor = "default"; } else { av.append(avUser(m.uid, m.ad, "xs")); av.onclick = () => profilGit(m.uid); } n.append(av); }
    n.append(b);
    if (!m.silindi) {
      const mb = el("button", "mb"); mb.type = "button"; mb.setAttribute("aria-label", "Mesaj seçenekleri"); mb.innerHTML = ic("down"); mb.onclick = e => { e.stopPropagation(); aksiyon(m); }; b.append(mb);
      basili(b, m); kaydir(n, b, m);
    }
  }
  function jump(id) { const n = nodes.get(id); if (!n) return toast("Yanıtlanan mesaj artık listede yok."); n.scrollIntoView({ behavior: "smooth", block: "center" }); n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); setTimeout(() => n.classList.remove("flash"), 1500); }
  const box0 = $("msgs"), jb = $("jb"); let sonTop = 0;   // içerik uzaması değil, yalnız yukarı kaydırma "altta" durumunu bozar
  box0.onscroll = () => { const k = box0.scrollHeight - box0.scrollTop - box0.clientHeight; if (k < 60) altta = true; else if (box0.scrollTop < sonTop - 1) altta = false; sonTop = box0.scrollTop; jb.hidden = k < 320; };
  // Fotoğraf sonradan yüklenip sohbeti uzatınca, en alttaki kullanıcı en altta kalır
  box0.addEventListener("load", () => { if (altta) box0.scrollTop = box0.scrollHeight; }, true);
  jb.onclick = () => box0.scrollTo({ top: box0.scrollHeight, behavior: "smooth" });

  /* ---------- Mesaj işlemleri: basılı tut, sağ tık ya da (bilgisayarda) ok düğmesi ---------- */
  function basili(b, m) {
    let t, x0 = 0, y0 = 0; const iptal = () => clearTimeout(t);
    b.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") return; x0 = e.clientX; y0 = e.clientY; t = setTimeout(() => { if (navigator.vibrate) navigator.vibrate(12); aksiyon(m); }, 430); });
    b.addEventListener("pointermove", e => { if (Math.abs(e.clientX - x0) > 8 || Math.abs(e.clientY - y0) > 8) iptal(); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(ev => b.addEventListener(ev, iptal));
    b.addEventListener("contextmenu", e => { e.preventDefault(); aksiyon(m); });
  }
  // Mesajı sağa kaydırınca yanıtla (telefonda)
  function kaydir(n, b, m) {
    let x0 = 0, y0 = 0, dx = 0, yon = null;
    n.addEventListener("touchstart", e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; yon = null; }, { passive: true });
    n.addEventListener("touchmove", e => { const t = e.touches[0], ax = t.clientX - x0, ay = t.clientY - y0; if (yon === null && (Math.abs(ax) > 10 || Math.abs(ay) > 10)) yon = ax > 0 && Math.abs(ax) > Math.abs(ay) * 1.4 ? "x" : "y"; if (yon !== "x") return; dx = Math.min(ax, 80); b.style.transform = "translateX(" + dx + "px)"; n.classList.toggle("sw", dx > 56); }, { passive: true });
    const bit = () => { if (yon === "x" && dx > 56 && !closed(C())) { if (navigator.vibrate) navigator.vibrate(8); reply = m; updReply(); $("txt").focus(); } b.style.transform = ""; n.classList.remove("sw"); yon = null; dx = 0; };
    n.addEventListener("touchend", bit); n.addEventListener("touchcancel", bit);
  }
  function aksiyon(m) {
    const c = C(); if (!c || m.silindi) return;
    const onizle = el("div", "msgp"); onizle.textContent = m.metin ? m.metin.replace(/^💡 /, "").slice(0, 90) : "Fotoğraf";
    const satirlar = [onizle];
    if (!closed(c)) satirlar.push(satir("reply", "Yanıtla", null, () => { reply = m; updReply(); $("txt").focus(); }));
    if (m.metin && !ckOf(m)) satirlar.push(satir("copy", "Kopyala", null, () => kopyala(m.metin.replace(/^💡 /, ""))));
    if (m.uid !== me.uid && m.uid !== "salvea" && !m.bot) satirlar.push(satir("flag", "Öğretmene bildir", "Uygunsuz bir mesajı öğretmenlerine iletir", () => onayla("Mesaj bildirilsin mi?", "Mesajın bir kopyası öğretmenlerine gider. Yanlışlıkla bildirmek sorun değil.", () => rapor(m))));
    if (m.uid === me.uid && c.tur === "dm" && !ayar().okunduGizle) { const o = c.uyeler.filter(u => u !== me.uid), rd = o.filter(u => T(c.okundu && c.okundu[u]) >= T(m.ts)).map(u => (c.uyeAd[u] || "").split(" ")[0]); satirlar.push(el("p", "bilgi", rd.length ? "Okuyanlar: " + rd.join(", ") : "Henüz okunmadı")); }
    if (!closed(c) && (m.uid === me.uid || (me.role === "teacher" && c.tur !== "dm"))) satirlar.push(satir("trash", "Herkesten sil", "Mesaj ve fotoğrafı kalıcı olarak silinir", () => del(m), true));
    acSheet("", ...satirlar);
  }
  async function kopyala(t) { try { await navigator.clipboard.writeText(t); toast("Kopyalandı."); } catch (_) { const a = el("textarea"); a.value = t; document.body.append(a); a.select(); try { document.execCommand("copy"); toast("Kopyalandı."); } catch (__) { toast("Kopyalanamadı."); } a.remove(); } }
  async function del(m) {
    const c = C(), bt = writeBatch(db);
    bt.update(doc(db, "sohbetler", curId, "mesajlar", m.id), { silindi: true, metin: "", foto: null, silan: me.uid });
    if (c.son && c.son.id === m.id) bt.update(ref(), { "son.metin": "Bu mesaj silindi", "son.foto": false });
    try { await bt.commit(); } catch (e) { toast("Silinemedi: " + (e.code || e.message)); }
  }
  function updReply() {
    $("rbar").hidden = !reply; if (!reply) return;
    const s = el("span"); if (reply.foto) s.append(I("image", "mini")); s.append((reply.metin || "Fotoğraf").replace(/^💡 /, ""));
    $("rq").replaceChildren(el("b", "", reply.uid === me.uid ? "Sen" : reply.ad), s);
  }
  $("rx").onclick = () => { reply = null; updReply(); };

  /* ---------- Okundu bilgisi ---------- */
  function markRead() {
    const c = C(); if (!c || document.hidden || !msgs.length) return;
    const lo = [...msgs].reverse().find(m => m.uid !== me.uid && !m.pending); if (!lo) return;
    yerelOkunduYaz(me.uid, c.id, c.tur === "okul" ? Math.max(T(lo.ts), T(c.sonTs)) : T(lo.ts));   // bu cihazdaki rozetler için
    if (c.tur !== "dm" || ayar().okunduGizle) return renderList();   // grupta okundu bilgisi sunucuya yazılmaz (üye sayısı kadar okuma doğuruyordu)
    if (T(lo.ts) > T(c.okundu && c.okundu[me.uid])) updateDoc(ref(), { ["okundu." + me.uid]: serverTimestamp() }).catch(() => {});
    renderList();
  }

  /* ---------- Yazma alanı ---------- */
  function comp() { const c = C(), k = closed(c); root.querySelector('label[for="pf"]').hidden = c.tur === "okul" && c.fotoAcik === false && me.role !== "teacher"; if (k) { const sp = $("closed").querySelector("span"); if (sp) sp.textContent = engelVar(c) ? (c.engel[me.uid] ? "Bu kişiyi engelledin. Mesaj gönderemezsin; menüden engeli kaldırabilirsin." : "Bu sohbette mesaj gönderemezsin.") : c.tur === "okul" ? (c.kapali ? "Öğretmenin bu sohbeti şimdilik dondurdu." : "Burada öğretmenler yazıyor, sen okuyabilirsin.") : "Bu sohbet kapandı. Dönem sona erdiği için mesajlar yalnızca okunabilir."; } $("comp").hidden = k; $("closed").hidden = !k; $("qb").hidden = !c || c.tur !== "takim" || k; if (k) ckKapat(); if (k || $("qb").hidden) $("qpanel").hidden = true; if (k) { $("rbar").hidden = true; $("pv").hidden = true; } }
  /* ---------- Çıkartmalar ---------- */
  function ckKapat() { const p = $("ckpanel"); p.hidden = true; p.replaceChildren(); $("ckb").classList.remove("on"); }
  $("ckb").onclick = async () => {
    const p = $("ckpanel"); if (!p.hidden) return ckKapat(); $("qpanel").hidden = true; const cid = curId;
    try { const E = await ckEkran(); if (cid !== curId || !p.hidden) return; $("txt").blur(); p.replaceChildren(E.defterAc({ kok: document.body, boy: 66, kapat: ckKapat, sec: (adres, d, de) => { const s = ckBekle(); if (s) return de(s + " saniye sonra yeniden atabilirsin."); ckAtildi(); ckKapat(); send("Çıkartma", adres); } })); p.hidden = false; $("ckb").classList.add("on"); if (altta) $("msgs").scrollTop = $("msgs").scrollHeight; }
    catch (_) { toast("Çıkartmalar açılamadı. Bağlantını kontrol et."); }
  };
  ctx.leave(() => document.querySelectorAll("body>.ck-y,body>.ck-k").forEach(x => x.remove()));
  function updPv() { $("pv").hidden = !pend; if (pend) $("pvi").src = pend; sendDurum(); }
  $("pvx").onclick = () => { pend = null; updPv(); };
  $("pf").onchange = async () => {
    const f = $("pf").files[0]; $("pf").value = ""; if (!f) return;
    if (!f.type.startsWith("image/")) return toast("Lütfen bir görsel seç.");
    try { pend = await resizeFit(f, 900, 0.72, 380000); updPv(); } catch (e) { toast(e && e.message ? e.message : "Fotoğraf okunamadı."); }
  };
  const sendDurum = () => $("send").classList.toggle("on", !!($("txt").value.trim() || pend));
  const grow = () => { const t = $("txt"); t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 120) + "px"; sendDurum(); };
  $("txt").oninput = () => {
    grow();
    if (curId && C() && C().tur === "dm" && Date.now() - lastTyping > 2500) { lastTyping = Date.now(); setDoc(durRef(), { yaziyor: { [me.uid]: Date.now() } }, { merge: true }).catch(() => {}); }
  };
  // Bilgisayarda Enter gönderir; telefonda Enter yeni satırdır (gönder düğmesi gönderir)
  $("txt").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); send(); } };
  // Gönder'e basınca odak yazı alanında kalır: klavye kapanıp açılmaz, ekran zıplamaz
  { const sb = $("send"); let sonDokun = 0;
    sb.addEventListener("mousedown", e => e.preventDefault());
    sb.addEventListener("touchend", e => { e.preventDefault(); sonDokun = Date.now(); send(); }, { passive: false });
    sb.onclick = () => { if (Date.now() - sonDokun < 700) return; send(); }; }
  let okSonAtis = 0;
  // Okul sohbeti: önce mesaj, sonra (20 sn'de en çok bir kez) liste önizlemesi yazılır. Her mesajda yazılsa bütün okula ek okuma olurdu.
  async function okulaYolla(c, mref, m) {
    await setDoc(mref, m); if (c.son && Date.now() - T(c.sonTs) < 2e4) return;
    updateDoc(doc(db, "sohbetler", c.id), { son: { id: mref.id, uid: me.uid, ad: myName, metin: (m.metin || "Fotoğraf").slice(0, 120), foto: !!m.foto }, sonTs: serverTimestamp() }).catch(() => {});
  }
  async function send(over, ck) {
    const custom = typeof over === "string", c = C(), cid = curId, text = custom ? over : $("txt").value.trim(); if (!c || (!text && (custom || !pend)) || closed(c)) return;
    const okulda = c.tur === "okul"; if (okulda && !ck) { if (Date.now() - okSonAtis < 3000) return toast("Biraz yavaş, birkaç saniye sonra tekrar gönder."); okSonAtis = Date.now(); }
    const mref = doc(collection(db, "sohbetler", cid, "mesajlar")), foto = custom ? null : pend, yn = custom && !ck ? null : reply;
    const m = { uid: me.uid, ad: myName, metin: text, foto: foto || null, yanit: yn ? { id: yn.id, ad: yn.uid === me.uid ? "Sen" : yn.ad, metin: (yn.metin || "").slice(0, 80), foto: !!yn.foto, ...(ck ? { ck } : {}) } : ck ? { ad: myName, metin: "", ck } : null, silindi: false, ts: serverTimestamp() };
    if (foto) m.fotoSil = Timestamp.fromMillis(Date.now() + 7 * 864e5);   // fotoğraf 7 gün sonra otomatik silinir
    if (ck) { reply = null; updReply(); }
    if (!custom) { $("txt").value = ""; grow(); pend = null; reply = null; updPv(); updReply(); lastTyping = 0; }
    if (okulda) { try { await okulaYolla(c, mref, m); } catch (e) { toast("Mesaj gönderilemedi: " + (e.code || e.message)); if (!custom) { $("txt").value = text; grow(); } } return; }
    const b = writeBatch(db);
    b.set(mref, m);
    b.update(ref(), { son: { id: mref.id, uid: me.uid, ad: myName, metin: text || "Fotoğraf", foto: !!foto }, sonTs: serverTimestamp(), ["okundu." + me.uid]: serverTimestamp(), ...gunlerYama(c) });
    try { await b.commit(); if (c.tur === "dm") setDoc(durRef(), { yaziyor: { [me.uid]: 0 } }, { merge: true }).catch(() => {}); bildir("sohbet", { sohbet: cid, mesaj: mref.id }); if (c.tur === "sinif") gunlukOdul(me.uid).catch(() => {}); setTimeout(() => kutlaKontrol(chats[cid]), 900); }
    catch (e) { toast("Mesaj gönderilemedi: " + (e.code || e.message)); if (!custom) { $("txt").value = text; grow(); } }
  }

  /* ---------- Sohbet soruları ---------- */
  $("qb").onclick = () => {
    const p = $("qpanel"); ckKapat(); p.hidden = !p.hidden; if (p.hidden) return;
    const go = s => { p.hidden = true; send("💡 " + s); };
    const rnd = el("button", "qitem rnd"); rnd.type = "button"; rnd.append(I("dice"), "Rastgele bir soru at"); rnd.onclick = () => go(SORULAR[Math.floor(Math.random() * SORULAR.length)]);
    p.replaceChildren(el("small", "hint", "Bir soru seç, takım sohbetine gönderilsin:"), rnd, ...SORULAR.map(s => { const b = el("button", "qitem", s); b.type = "button"; b.onclick = () => go(s); return b; }));
  };

  /* ---------- Yeni mesaj ---------- */
  const ogrencileriAl = async () => (await bellekten("ogrenciler", 10 * DK, query(collection(db, "users"), where("role", "==", "student"), where("okulId", "==", me.okulId)))).docs.map(d => ({ uid: d.id, ...d.data() }));
  $("newb").onclick = async () => {
    const p = $("newp"); p.hidden = !p.hidden; if (p.hidden) return;
    if (!me.okulId) return p.replaceChildren(el("small", "hint", "Okulun henüz yönetici tarafından eşleştirilmedi. Eşleştirilince sohbet başlatabilirsin."));
    p.replaceChildren(el("small", "hint", "Yükleniyor…"));
    try {
      const KC = window.__salveaKisiler, taze = !!(KC && KC.uid === me.uid && KC.rol === me.role && Date.now() - KC.t < 18e5);   // liste 30 dk bellekte tutulur (tekrar tekrar okumasın)
      if (taze) people = KC.people.slice();
      else if (me.role === "teacher") { const L = await ogrencileriAl(); rehberTamamla(me, L); people = L.map(d => ({ uid: d.uid, ad: d.ad + " " + d.soyad, alt: d.sinif + "-" + d.sube })); }
      else {
        const roller = {}; try { const sd = await getDoc(doc(db, "siniflar", me.okulId + "_" + me.sinif + "-" + me.sube)); if (sd.exists()) { (sd.data().sinifOgretmenleri || []).forEach(u => roller[u] = "Sınıf öğretmenin"); (sd.data().rehberOgretmenleri || []).forEach(u => roller[u] = (roller[u] ? roller[u] + " · " : "") + "Rehber öğretmenin"); } } catch (_) {}
        people = (await bellekten("ogretmenler", 30 * DK, query(collection(db, "ogretmenler"), where("okulId", "==", me.okulId)))).docs.filter(d => d.id !== me.uid).map(d => ({ uid: d.id, ad: d.data().ad, alt: roller[d.id] || d.data().brans || "Öğretmen", sira: roller[d.id] ? 0 : 1 }));
      }
    if (!taze) window.__salveaKisiler = { uid: me.uid, rol: me.role, t: Date.now(), people: people.slice() };
    } catch (e) { return p.replaceChildren(el("small", "hint", "Liste okunamadı: " + (e.code || e.message))); }
    // Öğrenci: öğretmenler + sınıf/takım arkadaşları (zaten yüklü sohbet belgelerinden) + okulun geri kalanı (tek belgelik okul rehberi)
    let okuldakiler = []; if (me.role !== "teacher" && okId) try { okuldakiler = await rehberOku(me); } catch (_) {}
    const liste = me.role === "teacher" ? people : (() => { const ogrt = new Set(people.map(x => x.uid)), gor = new Set([me.uid]), ark = []; Object.values(chats).filter(c => c.tur === "sinif" || c.tur === "takim").forEach(c => c.uyeler.forEach(u => { if (!ogrt.has(u) && !gor.has(u)) { gor.add(u); ark.push({ uid: u, ad: (c.uyeAd && c.uyeAd[u]) || "Öğrenci", alt: c.tur === "sinif" ? "Sınıf arkadaşın" : "Takım arkadaşın", sira: 2, ogr: true }); } })); const rh = new Map(okuldakiler.map(x => [x.uid, x])); ark.forEach(x => { const r = rh.get(x.uid); if (r && r.alt) x.alt = r.alt + " · " + x.alt; }); return people.concat(ark, okuldakiler.filter(x => !ogrt.has(x.uid) && !gor.has(x.uid)).map(x => ({ ...x, sira: 3 }))); })();
    const inp = el("input"); inp.type = "search"; inp.placeholder = "Ad ya da sınıf ara"; const box = el("div"), sek = el("div", "np-sek"); let sekme = "", kac = 60;
    const SEK = [["", "Hepsi", () => true], ["o", "Öğretmenler", x => !x.ogr], ["s", "Arkadaşlarım", x => x.sira === 2], ["d", "Tüm okul", x => x.ogr]];
    if (me.role !== "teacher") sek.append(...SEK.map(([k, a]) => { const b = el("button", k ? "" : "on", a); b.type = "button"; b.onclick = () => { sekme = k; kac = 60; [...sek.children].forEach(y => y.classList.toggle("on", y === b)); draw(); }; return b; }));
    const draw = () => { const q = inp.value.trim().toLocaleLowerCase("tr"); const rows = liste.filter(x => (!q || (x.ad + " " + (x.alt || "")).toLocaleLowerCase("tr").includes(q)) && SEK.find(s => s[0] === sekme)[2](x)).sort((a, b) => ((a.sira || 0) - (b.sira || 0)) || a.ad.localeCompare(b.ad, "tr"));
      box.replaceChildren(...(rows.length ? rows.slice(0, kac).map(x => { const b = el("button", "pp"), d = el("div"); d.append(el("b", "", x.ad), el("small", "", x.alt)); b.type = "button"; b.append(avUser(x.uid, x.ad, "m", true), d); b.onclick = () => startDm(x); return b; }) : [el("small", "hint", me.role === "teacher" ? "Öğrenci bulunamadı." : "Kimse bulunamadı.")])); if (rows.length > kac) { const d = el("button", "np-daha", "Daha fazla göster"); d.type = "button"; d.onclick = () => { kac += 100; draw(); }; box.append(d); } };
    inp.oninput = () => { kac = 60; draw(); }; p.replaceChildren(inp, sek, box); draw();
  };
  async function startDm(x) {
    const t = me.role === "teacher", [s, tu] = x.ogr ? [me.uid, x.uid].sort() : t ? [x.uid, me.uid] : [me.uid, x.uid], id = "dm_" + s + "_" + tu;
    if (!chats[id]) {
      const data = { tur: "dm", okulId: me.okulId, ad: "", uyeler: [s, tu], uyeAd: { [me.uid]: myName, [x.uid]: x.ad }, ...(x.ogr ? { ogrOgr: true } : {}), kapali: false, olusturma: serverTimestamp(), son: null, sonTs: serverTimestamp(), okundu: {}, yaziyor: {}, aktif: {} };
      try { await setDoc(doc(db, "sohbetler", id), data); } catch (e) { return toast(x.ogr && e.code === "permission-denied" ? (me.sinifOnay === true ? "Bu kişiye şu an yazılamıyor." : "Arkadaşlarına yazabilmek için sınıf öğretmeninin seni onaylaması gerekiyor.") : "Sohbet başlatılamadı: " + (e.code || e.message)); }
      chats[id] = { id, ...data, sonTs: null, olusturma: null };
    }
    open(id);
  }
  // Profil sayfasındaki "Mesaj yaz" düğmesi buraya gelir (#/sohbet?dm=KULLANICI)
  async function kisiyeYaz(uid) {
    try {
      if (me.role === "teacher") { const d = await getDoc(doc(db, "users", uid)); if (d.exists() && d.data().role === "student") startDm({ uid, ad: d.data().ad + " " + d.data().soyad }); }
      else if (okId) { const a = (await rehberOku(me).catch(() => [])).find(x => x.uid === uid); if (a) return startDm(a); const d = await getDoc(doc(db, "ogretmenler", uid)).catch(() => null); if (d && d.exists()) startDm({ uid, ad: d.data().ad }); else toast("Bu kişiye sohbetten yazamazsın."); }
      else { const d = await getDoc(doc(db, "ogretmenler", uid)); if (d.exists()) startDm({ uid, ad: d.data().ad }); else if (uid !== me.uid) { const u = await getDoc(doc(db, "users", uid)); if (u.exists() && u.data().role === "student" && u.data().okulId === me.okulId) startDm({ uid, ad: u.data().ad + " " + u.data().soyad, ogr: true }); else toast("Bu kişiye sohbetten yazamazsın."); } }
    } catch (e) { toast("Sohbet başlatılamadı: " + (e.code || e.message)); }
  }

  // Süresi dolan fotoğrafları temizler: yalnızca öğretmen oturumu, bu cihazda saatte bir
  if (me.role === "teacher") {
    const sk = "salvea_sweep_" + me.uid;
    const tmo = setTimeout(async () => {
      if (Date.now() - +(localStorage.getItem(sk) || 0) < 864e5) return;
      try {
        localStorage.setItem(sk, String(Date.now()));
        for (const id of Object.values(chats).sort((a, b) => T(b.sonTs) - T(a.sonTs)).slice(0, 8).map(c => c.id)) {
          const s = await getDocs(query(collection(db, "sohbetler", id, "mesajlar"), where("fotoSil", "<", Timestamp.now()), limit(20)));
          for (const d of s.docs) if (d.data().foto) await updateDoc(d.ref, { foto: null }).catch(() => {});
        }
      } catch (_) {}
    }, 6000);
    ctx.leave(() => clearTimeout(tmo));
  }
  /* ---------- Geri düğmesi rozeti: başka sohbetlere gelen mesajlar ---------- */
  { const bd = el("span", "cb-bdg"); bd.hidden = true; $("cback").append(bd); }
  function rozet() {
    const bd = $("cback") && $("cback").querySelector(".cb-bdg"); if (!bd) return;
    const n = Object.values(chats).filter(c => c.id !== curId && unread(c)).length;
    bd.hidden = !n; bd.textContent = n > 9 ? "9+" : String(n);
    $("cback").setAttribute("aria-label", n ? "Sohbet listesine dön, " + n + " okunmamış sohbet var" : "Sohbet listesine dön");
  }

  /* ---------- Klavye/ekran kayması: görünür alanı CSS'e yaz, alt kısım (yazı alanı + gönder) yerinde dursun ---------- */
  { const vv = window.visualViewport, kok = document.documentElement; let raf = 0, sonH = 0;
    const guncelle = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const box = $("msgs"), h = vv ? vv.height : innerHeight, sabitle = altta && Math.abs(h - sonH) > 1; sonH = h;   // yalnız ekran boyu değişince ve zaten en alttaysa; yukarı bakanı aşağı atmaz
      kok.style.setProperty("--vvh", h + "px"); kok.style.setProperty("--vvt", (vv ? vv.offsetTop : 0) + "px");
      if (sabitle && box) box.scrollTop = box.scrollHeight;
    }); };
    guncelle();
    if (vv) { ctx.on(vv, "resize", guncelle); ctx.on(vv, "scroll", guncelle); }
    ctx.on(window, "resize", guncelle); ctx.on(window, "orientationchange", guncelle);
    const t = $("txt");
    ctx.on(t, "focus", () => { $("app").classList.add("klavye"); guncelle(); });
    ctx.on(t, "blur", () => setTimeout(() => { if (document.activeElement !== t) { $("app").classList.remove("klavye"); guncelle(); setTimeout(guncelle, 350); } }, 120));   // iPhone klavyesi kapanışını geç bildirir
    ctx.leave(() => { cancelAnimationFrame(raf); kok.style.removeProperty("--vvh"); kok.style.removeProperty("--vvt"); }); }

  listeAl();   // nav.js'ten hazır liste varsa hemen çiz (tüm değişkenler tanımlandıktan sonra, her rol için)
}
