import { auth, db } from "./firebase.js";
import { signOut } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { yerelOkundu } from "./ayar.js";
import { kapat as pushKapat } from "./push.js";
import { gelenDuyurular, okunmamis as duyuruOkunmamis, STILLER } from "./duyuru-veri.js";
import { fotoUnut } from "./profil-foto.js";
import { okulUyesi, okulSohbetId, okulNesne } from "./okul-sohbet.js";
import { doc, getDoc, collection, query, where, onSnapshot } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

import { rozetIzleBaslat } from "./rozet-izle.js";
const T = x => (x && x.toMillis ? x.toMillis() : typeof x === "number" ? x : 0);
const isPast = r => new Date(r.tarih + "T" + r.saat + ":00") < new Date();
const GUN = s => new Date(s + "T12:00:00").toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };

// Simgeler (24x24 çizgi stili)
const IC = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  akis: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  gorev: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  sohbet: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  kisi: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  randevu: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  program: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  rozetler: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  soruesi: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 1.7 6 5.5"/>',  kulup: '<path d="M12 3l9 5-9 5-9-5zM5 11v5c4 4 10 4 14 0v-5"/>',  bahce: '<path d="M12 21v-9M12 12C7 12 4 9 4 4c5 0 8 3 8 8zM12 15c0-4 3-7 8-7 0 5-3 7-8 7z"/>',  oyunlar: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 10v5M4.5 12.5h5M16 11h.01M18.5 14h.01"/>',  soruesirapor: '<path d="M5 3v18M5 4h12l-2 4 2 4H5"/>',  salvion: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',  soru: '<path d="M4 4h16v12H8l-4 4z"/><path d="M9.5 8.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.4M12 14h.01"/>',
  kultur: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  duyuru: '' + STILLER.duyuru.ikon,
  sinif: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  yardim: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
  destekler: '<path d="M4 5h16v11H9l-5 4z"/>',
  merkez: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0"/>',
  ayarlar: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'
};
const svg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + IC[k] + "</svg>";

// Rozetler: aynı sayı hem alttaki düğmede hem açılır menüdeki satırda görünür
const hosts = { sohbet: [], randevu: [], duyuru: [], merkez: [], destekler: [] };
function addBadge(key, host, label) { const b = el("span", "nbadge"); b.hidden = true; b.setAttribute("aria-hidden", "true"); host.append(b); host.dataset.label = label; hosts[key].push([b, host]); }
const setBadge = (key, n, what) => hosts[key].forEach(([b, h]) => { b.textContent = n > 9 ? "9+" : String(n); b.hidden = !n; h.setAttribute("aria-label", h.dataset.label + (n ? ", " + n + " " + what : "")); });
const titleCount = () => { const n = Object.values(window.__salveaBadge || {}).reduce((x, y) => x + y, 0); document.title = (n ? "(" + n + ") " : "") + (document.title.replace(/^\(\d+\) /, "")); };
const bump = (k, n) => { (window.__salveaBadge = window.__salveaBadge || {})[k] = n; titleCount(); };

/* Gezinme: 4 ana sayfa altta (geniş ekranda solda), geri kalanlar "Menü"nün içinde.
   Öğrenci: Ana sayfa · Keşfet · Görevler · Sohbet · Menü (Kişiler, Program, Randevu, Bilgi kartları, Çıkış)
   Öğretmen: Panel · Görevler · Sohbet · Randevu · Menü (Keşfet, Kişiler, Program, Bilgi kartları, Çıkış) */
export function mountNav(me, active) {
  if (document.querySelector(".dock")) return;
  const t = me.role === "teacher";
  const P = {
    home: [t ? "Panel" : "Ana sayfa", "#/home", ""],
    akis: ["Keşfet", "#/akis", "Günün kartları ve yeni fikirler"],
    kisi: ["Kişiler", "#/kisi", "Okuldakilerle tanış"],
    gorev: ["Görevler", "#/gorev", ""],
    program: ["Program", "#/program", "Ders ve çalışma planın"],
    rozetler: ["Rozetler", "#/rozetler", "Kazandıkların ve nasıl kazanılır"],
    soruesi: ["Soru arkadaşı", "#/soruesi", "2 günlük ortak çalışma"],
    soruesirapor: ["Soru arkadaşı bildirimleri", "#/soruesirapor", "Öğrenci bildirimleri"],
    kulup: ["Kulüpler", "#/kulup", "Okul kulüpleri ve takvim"],
    bahce: ["Bahçe", "#/bahce", "Salvea Bahçesi oyunu"],
    oyunlar: ["Ortak Oyunlar", "#/oyunlar", "Bahçe, Mahalle ve daha fazlası"],
    salvion: ["Salvion", "#/salvion", t ? "Canlı yarışma başlat" : "Canlı bilgi yarışması"],
    soru: ["Soru akışı", "#/soru", "Ders soruları: kolay, orta, zor"],
    kultur: ["Bilgi kartları", "#/kultur", "Öğren, eğlen, tekrar et"],
    sohbet: ["Sohbet", "#/sohbet", ""],
    randevu: ["Randevu", "#/randevu", t ? "Randevuları yönet" : "Rehber öğretmenle görüş"],
    destekler: ["Destek kutusu", "#/destekler", "Öğrenci mesajları"],
    merkez: ["Merkez", "#/merkez", "Bildirim, yardım ve destek"],
    ayarlar: ["Ayarlar", "#/ayarlar", "Bildirimler ve sohbet görünümü"],
    duyuru: ["Duyurular", "#/duyuru", t ? "Duyuru yaz ve gönder" : "Öğretmenlerinden haberler"],
    sinif: ["Sınıfım", "#/sinif", t ? "Sınıf sohbeti, onaylar, otomatik sorular" : "Sınıf öğretmenin ve sınıf sohbeti"]
  };
  const prim = t ? ["home", "gorev", "sohbet", "randevu"] : ["home", "akis", "gorev", "sohbet"];
  const more = t ? ["salvion", "kulup", "oyunlar", "soruesirapor", "akis", "soru", "kisi", "sinif", "duyuru", "program", "kultur", "destekler", "merkez", "ayarlar"] : ["salvion", "kulup", "oyunlar", "soruesi", "rozetler", "soru", "kisi", "sinif", "duyuru", "program", "randevu", "kultur", "merkez", "ayarlar"];

  const dock = el("nav", "dock"); dock.setAttribute("aria-label", "Ana gezinme");
  prim.forEach(k => {
    const a = el("a", "dk"); a.href = P[k][1]; a.innerHTML = svg(k) + "<span>" + P[k][0] + "</span>";
    (items[k] = items[k] || []).push(a);
    if (k in hosts) addBadge(k, a, P[k][0]);
    dock.append(a);
  });

  const mb = el("button", "dk mm"); mb.type = "button"; mb.innerHTML = svg("more") + "<span>Menü</span>";
  mb.setAttribute("aria-haspopup", "true"); mb.setAttribute("aria-expanded", "false"); mb.setAttribute("aria-controls", "navsheet");
  menuKeys = more; menuBtn = mb;
  if (more.includes("randevu")) addBadge("randevu", mb, "Menü");
  addBadge(t ? "destekler" : "merkez", mb, "Menü");

  const sheet = el("div", "sheet"); sheet.id = "navsheet"; sheet.hidden = true; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Menü");
  const who = el("div", "sh-me"), nm = el("b"), sc = el("small");
  nm.textContent = t ? me.ad + " " + me.soyad : (me.takmaAd || me.ad); sc.textContent = me.okul || ""; who.append(nm, sc); sheet.append(who);
  more.forEach(k => {
    const a = el("a", "sh-i"); a.href = P[k][1]; a.innerHTML = svg(k) + "<span><b>" + P[k][0] + "</b><small>" + P[k][2] + "</small></span>";
    (items[k] = items[k] || []).push(a);
    if (k in hosts) addBadge(k, a, P[k][0]);
    sheet.append(a);
  });
  const yh = el("button", "sh-i"); yh.type = "button"; yh.innerHTML = svg("yardim") + "<span><b>Rehber</b><small>Salvea nasıl kullanılır?</small></span>"; yh.onclick = () => { close(false); window.dispatchEvent(new Event("salvea-rehber")); };
  const out = el("button", "sh-i out"); out.type = "button"; out.innerHTML = svg("out") + "<span><b>Çıkış yap</b></span>"; sheet.append(yh, out);

  const scrim = el("div", "scrim"); scrim.hidden = true;
  const close = back => { sheet.hidden = scrim.hidden = true; mb.setAttribute("aria-expanded", "false"); if (back) mb.focus(); };
  const open = () => { sheet.hidden = scrim.hidden = false; mb.setAttribute("aria-expanded", "true"); const f = sheet.querySelector("a"); if (f) f.focus(); };
  mb.onclick = () => sheet.hidden ? open() : close(true);
  scrim.onclick = () => close(false);
  sheet.addEventListener("click", e => { if (e.target.closest("a")) close(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) close(true); });
  out.onclick = async () => { out.disabled = true; fotoUnut(); try { await Promise.race([pushKapat(me), new Promise(r => setTimeout(r, 5000))]); } catch (_) {} try { await signOut(auth); } catch (_) {}   // bu cihazın bildirim aboneliği de kapanır (ortak cihazlarda başkası görmesin)
    location.replace("index.html"); };

  dock.append(mb);
  document.body.classList.add("hasdock");
  document.body.append(dock, scrim, sheet);
  setActive(active);
  watchChat(me);
  watchDestek(me);
  rozetIzleBaslat(me);
  watchRandevu(me);
  watchDuyuru(me);
}

// Gezinme çubuğunda şu anki sayfayı işaretler (sayfalar kabuğun içinde değiştiği için çubuk yeniden kurulmaz)
const items = {}; let menuKeys = [], menuBtn = null;
export function setActive(key) {
  Object.entries(items).forEach(([k, list]) => list.forEach(a => k === key ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  if (menuBtn) { if (menuKeys.includes(key)) menuBtn.setAttribute("aria-current", "page"); else menuBtn.removeAttribute("aria-current"); }
}

// ---- Sohbet: okunmamış mesaj rozeti ve kısa bildirim
// Sohbetten çıkarılan kişiye anında uyarı (ek okuma yok: zaten dinlenen sohbet listesinden gelir)
const cikarUyarilan = {};
window.__salveaCikarildi = (id, ad) => {
  if (cikarUyarilan[id] && Date.now() - cikarUyarilan[id] < 15000) return; cikarUyarilan[id] = Date.now();
  document.querySelector(".cikar-ov")?.remove();
  const ov = el("div", "cikar-ov"), k = el("div", "cikar-k"), b = el("button", "btn", "Tamam"); b.type = "button"; b.onclick = () => ov.remove();
  ov.setAttribute("role", "alertdialog"); ov.setAttribute("aria-modal", "true");
  k.append(el("h3", "", "Sohbetten çıkarıldın"), el("p", "", (ad ? "“" + ad + "” sohbetinin" : "Bu sohbetin") + " üyesi olmadığın için mesajları göremez ve yazamazsın. Bir yanlışlık olduğunu düşünüyorsan sınıf öğretmenine yaz."), b);
  ov.append(k); document.body.append(ov); b.focus();
  window.dispatchEvent(new CustomEvent("salvea-cikarildi", { detail: { id } }));
};
// Destek rozeti: öğrencide "yeni yanıt" (1 belge dinler), öğretmende okunmamış görüşme sayısı (yalnızca okunmamışları getirir)
function watchDestek(me) {
  try {
    if (me.role === "student") { if (!me.okulId) return; onSnapshot(doc(db, "destek", me.uid), s => { const k = s.exists() && s.data().okuOgr === false ? 1 : 0; setBadge("merkez", k, "yeni yanıt"); bump("destek", k); }, () => {}); }
    else if (me.role === "teacher" && (me.okulId || me.admin)) {
      const q0 = me.admin ? query(collection(db, "destek"), where("okuYon", "==", false)) : query(collection(db, "destek"), where("okulId", "==", me.okulId), where("okuYon", "==", false));
      onSnapshot(q0, s => { setBadge("destekler", s.size, "yeni mesaj"); bump("destek", s.size); }, () => {});
    }
  } catch (_) {}
}
function watchChat(me) {
  window.__salveaSohbetler = null;
  const seen = {}; let first = true, son = [];
  const unread = (c, id) => c.son && c.son.uid !== me.uid && T(c.sonTs) > Math.max(T(c.okundu && c.okundu[me.uid]), yerelOkundu(me.uid, id));
  const est = d => d.data({ serverTimestamps: "estimate" });
  const say = () => { const o = window.__salveaOkul, n = son.filter(([id, c]) => unread(c, id)).length + (o && unread(o, o.id) ? 1 : 0); setBadge("sohbet", n, "okunmamış"); bump("chat", n); };
  // Okul sohbeti: rozet için açılışta ve 10 dakikada bir tek belge okunur; sohbet ekranı açıkken canlı gelir
  if (okulUyesi(me)) { const id = okulSohbetId(me), bak = () => { if (!document.hidden && window.__route !== "sohbet") getDoc(doc(db, "sohbetler", id)).then(s => { if (window.__route === "sohbet" && window.__salveaOkul) return; window.__salveaOkul = s.exists() ? okulNesne(me, id, est(s)) : null; say(); }).catch(() => {}); }; bak(); setInterval(bak, 10 * 60e3); window.addEventListener("salvea-okul", say); }
  window.addEventListener("salvea-okundu", say);   // okundu bilgisi kapalıyken rozet yine de güncellensin
  onSnapshot(query(collection(db, "sohbetler"), where("uyeler", "array-contains", me.uid)), snap => {
    son = []; snap.forEach(d => { const c = est(d); son.push([d.id, c]); if (first && c.son) seen[d.id] = c.son.id; });
    window.__salveaSohbetler = snap; window.dispatchEvent(new Event("salvea-sohbetler"));   // sohbet ekranı aynı sonucu kullanır
    say();
    if (!first) snap.docChanges().forEach(ch => { if (ch.type === "removed") { const rc = est(ch.doc); window.__salveaCikarildi(ch.doc.id, rc.tur === "dm" ? "" : rc.ad); return; } const c = est(ch.doc); if (unread(c, ch.doc.id) && c.son.id !== seen[ch.doc.id]) { seen[ch.doc.id] = c.son.id; if (window.__route !== "sohbet") toast("💬 " + (c.son.ad || "Yeni mesaj"), c.son.foto ? "📷 Fotoğraf" : (c.son.metin || ""), "#/sohbet?c=" + ch.doc.id); } });
    first = false;
  }, () => {});
}

// ---- Duyurular: okunmamış sayısı (açılışta, 15 dakikada bir ve duyurular okununca)
function watchDuyuru(me) {
  let sonSay = Date.now(); const say = async () => { sonSay = Date.now(); try { setBadge("duyuru", duyuruOkunmamis(me, await gelenDuyurular(me)), "yeni duyuru"); } catch (_) {} };
  say(); setInterval(() => { if (!document.hidden) say(); }, 15 * 60e3); window.addEventListener("salvea-duyuru", () => setBadge("duyuru", 0, "yeni duyuru")); document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - sonSay > 10 * 60e3) say(); });
}

// ---- Randevu: öğretmende bekleyen talepler, öğrencide yanıt gelen talepler
const SKEY = me => "salvea_rv_" + me.uid;
const readSeen = me => { try { return JSON.parse(localStorage.getItem(SKEY(me)) || "{}"); } catch (_) { return {}; } };
let rvRows = [];
const rvSay = me => { const t = me.role === "teacher", seen = t ? {} : readSeen(me); const n = t ? rvRows.filter(r => !isPast(r)).length : rvRows.filter(r => (r.durum === "onaylandi" || r.durum === "reddedildi") && seen[r.id] !== r.durum).length; setBadge("randevu", n, t ? "bekleyen talep" : "yeni yanıt"); bump("rv", n); };
export function markRandevuSeen(me, list) { if (me.role === "teacher") return; const s = readSeen(me); list.forEach(r => s[r.id] = r.durum); try { localStorage.setItem(SKEY(me), JSON.stringify(s)); } catch (_) {} rvSay(me); }
function watchRandevu(me) {
  const col = collection(db, "randevular"), t = me.role === "teacher", last = {}; let first = true;
  const qy = t ? query(col, where("ogretmen", "==", me.uid), where("durum", "==", "bekliyor")) : query(col, where("ogrenci", "==", me.uid), where("durum", "in", ["onaylandi", "reddedildi"]));
  onSnapshot(qy, snap => {
    const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    rvRows = rows; rvSay(me);
    if (!first) rows.forEach(r => {
      if (last[r.id] === r.durum) return;
      if (t && r.durum === "bekliyor") toast("📅 Yeni randevu talebi", r.ogrenciAd + " · " + GUN(r.tarih) + " " + r.saat, "#/randevu");
      if (!t && r.durum === "onaylandi") toast("✅ Randevun onaylandı", GUN(r.tarih) + " " + r.saat + (r.yanit ? " · " + r.yanit : ""), "#/randevu");
      if (!t && r.durum === "reddedildi") toast("Randevu talebin yanıtlandı", GUN(r.tarih) + " " + r.saat + (r.yanit ? " · " + r.yanit : ""), "#/randevu");
    });
    rows.forEach(r => last[r.id] = r.durum); first = false;
  }, () => {});
}

function toast(title, text, href) {
  document.querySelector(".ntoast")?.remove();
  const a = el("a", "ntoast"); a.href = href; a.setAttribute("role", "status");
  const b = el("b"), s = el("span"); b.textContent = title; s.textContent = text; a.append(b, s); document.body.append(a); setTimeout(() => a.remove(), 7000);
}
