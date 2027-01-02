// Salvea uygulama kabuğu: giriş bir kez doğrulanır, gezinme çubuğu hep yerinde kalır, sayfalar kabuğun içinde değişir.
import { guard } from "./guard.js";
import { mountNav, setActive } from "./nav.js";
import { ayarYukle } from "./ayar.js";
import { senkronla, durum as pushDurum, hazir as pushHazir } from "./push.js";
import { rehberKontrol, rehberGoster } from "./rehber.js";
import { yoldasBaslat } from "./pet-yoldas.js";
import { onSnapshot } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const $g = id => document.getElementById(id);
const splashKapat = () => { if (window.Acilis) Acilis.tamam(); const s = $g("splash"); if (!s) return; s.classList.add("bit"); setTimeout(() => s.remove(), 450); };
const view = $g("view"), shell = $g("shell"), bar = $g("topbar");
const MAHALLE_PARCA = ["mahalle-dunya.js?v=2", "mahalle-oturma.js?v=1", "mahalle-yazi.js?v=1", "mahalle-yilbasi.js?v=1", "mahalle-mezat-cesit.js?v=1", "mahalle-piyango.js?v=2", "mahalle-harita.js?v=2", "mahalle-dost.js?v=2", "mahalle-sir.js?v=2", "mahalle-sanat.js?v=2", "mahalle-park.js?v=3", "mahalle-royal.js?v=17", "mahalle-arena.js?v=15", "mahalle-cami.js?v=5", "mahalle-hipodrom.js?v=5", "mahalle-ada.js?v=8", "mahalle-bolge.js?v=1", "mahalle-hiz.js?v=4", "mahalle-doga.js?v=2", "mahalle-suslu.js?v=2", "mahalle-uye.js?v=4", "mahalle-gezgin.js?v=1", "mahalle-aksam.js?v=1", "mahalle-balik.js?v=1", "mahalle-ziyaret.js?v=1", "cikartma.js?v=1", "mahalle-mars.js?v=1", "mahalle-sahne.js?v=6"];
// Mahalle büyük bir dosya: canlı bağlantı kütüphanesi yanında istenir, indirme yarıda koparsa bir kez daha denenir
const mahalleAl = () => { const u = "./views/mahalle.js?v=101", s = "https://www.gstatic.com/firebasejs/12.19.0/firebase-database.js";
  if (!document.querySelector(`link[href="${s}"]`)) { const l = document.createElement("link"); l.rel = "modulepreload"; l.href = s; document.head.append(l); }
  /* parçalar büyük dosya inerken yanında istenir, sıra beklemez */ for (const d of MAHALLE_PARCA) { const h = "./views/" + d; if (!document.querySelector(`link[href="${h}"]`)) { const l = document.createElement("link"); l.rel = "modulepreload"; l.href = h; document.head.append(l); } }
  return import(u).catch(() => new Promise(r => setTimeout(r, 900)).then(() => import(u + "&d=1"))); };
const ROTA = {
  home: { key: "home", mod: me => me.role === "teacher" ? import("./views/teacher.js") : import("./views/student.js") },
  akis: { key: "akis", baslik: "Keşfet", mod: () => import("./views/akis.js") },
  kisi: { key: "kisi", baslik: "Kişiler", mod: () => import("./views/kisi.js") },
  gorev: { key: "gorev", baslik: "Görevler", mod: () => import("./views/gorev.js") },
  program: { key: "program", baslik: "Program", mod: () => import("./views/program.js") },
  kultur: { key: "kultur", baslik: "Bilgi kartları", mod: () => import("./views/kultur.js") },
  soru: { key: "soru", baslik: "Soru akışı", mod: () => import("./views/soru.js") },
  kulup: { key: "kulup", baslik: "Kulüpler", mod: () => import("./views/kulup.js") },
  oyunlar: { key: "oyunlar", baslik: "Ortak Oyunlar", mod: () => import("./views/oyunlar.js?v=2") },
  bahce: { key: "oyunlar", baslik: "Salvea Bahçesi", mod: () => import("./views/bahce.js") },
  mahalle: { key: "oyunlar", baslik: "Salvea Mahallesi", mod: mahalleAl },
  wiki: { key: "oyunlar", baslik: "Mahalle Rehberi", mod: () => import("./views/mahalle-wiki.js?v=28") },
  salvion: { key: "salvion", baslik: "Salvion", mod: () => import("./views/salvion.js") },
  etkinlik: { key: "salvion", baslik: "Salvion", mod: () => import("./views/salvion.js") },
  sablon: { key: "salvion", baslik: "Şablonlar", mod: () => import("./views/sablon.js") },
  destekler: { key: "merkez", baslik: "Destek kutusu", mod: () => import("./views/destekler.js") },
  rozetler: { key: "soruesi", baslik: "Rozetler", mod: () => import("./views/rozetler.js") },
  merkez: { key: "merkez", baslik: "Merkez", mod: () => import("./views/merkez.js") },
  soruesi: { key: "soruesi", baslik: "Soru arkadaşı", mod: () => import("./views/soruesi.js") },
  soruesirapor: { key: "soruesi", baslik: "Soru arkadaşı bildirimleri", mod: () => import("./views/soruesirapor.js") },
  sohbet: { key: "sohbet", baslik: "Sohbet", mod: () => import("./views/sohbet.js") },
  randevu: { key: "randevu", baslik: "Randevu", mod: () => import("./views/randevu.js") },
  ayarlar: { key: "ayarlar", baslik: "Ayarlar", mod: () => import("./views/ayarlar.js") },
  duyuru: { key: "duyuru", baslik: "Duyurular", mod: () => import("./views/duyuru.js") },
  sinif: { key: "sinif", baslik: "Sınıfım", mod: () => import("./views/sinif.js") }
};
// Eski .html bağlantıları (sayfa içi kartlar, geri düğmeleri) kabuk içinde açılır
const ESKI = { akis: "akis", profil: "kisi", gorevler: "gorev", program: "program", kultur: "kultur", sohbet: "sohbet", randevu: "randevu", student: "home", teacher: "home" };

const me = await guard();
ayarYukle(me.uid).then(() => rehberKontrol(me));   // ilk girişte rehber (bir kez)
senkronla(me);   // bildirim aboneliğini her açılışta tazele
let tok = 0, temizlik = [];
const durdur = () => { temizlik.splice(0).forEach(f => { try { f(); } catch (_) {} }); };
const ayril = (t, f) => t === tok ? temizlik.push(f) : f();   // sayfa terk edildiyse geç kayıtlar hemen temizlenir
const varsayilan = me.role === "teacher" ? "home" : "akis";
const ayir = () => { const [r, qs = ""] = location.hash.replace(/^#\/?/, "").split("?"); return { rota: r, query: new URLSearchParams(qs) }; };
export function go(rota, qs = "") { const h = "#/" + rota + (qs ? "?" + qs : ""); if (location.hash === h) render(); else location.hash = h; }

const baglam = (root, query, t) => ({
  me, root, query, go,
  $: id => root.querySelector("#" + CSS.escape(id)),
  on: (hedef, tur, fn, o) => { hedef.addEventListener(tur, fn, o); ayril(t, () => hedef.removeEventListener(tur, fn, o)); },
  every: (fn, ms) => { const id = setInterval(fn, ms); ayril(t, () => clearInterval(id)); return id; },
  snap: (...a) => { const un = onSnapshot(...a); ayril(t, un); return un; },
  leave: fn => ayril(t, fn),
  alive: () => t === tok
});

function hata(e) {
  const d = document.createElement("div"); d.className = "empty";
  d.append("Sayfa yüklenemedi. Bağlantını kontrol edip yeniden dene. (" + (e.code || e.message) + ") ");
  const b = document.createElement("button"); b.className = "btn sm"; b.type = "button"; b.textContent = "Yeniden dene"; b.onclick = render; d.append(b);
  view.replaceChildren(d);
}

// İnternet kopunca üstte ince bir uyarı (sayfa beyaza düşmez)
{ const cb = document.createElement("div"); cb.setAttribute("role", "status"); cb.hidden = navigator.onLine; cb.textContent = "İnternet bağlantın yok. Bağlanınca kaldığın yerden devam edersin.";
  Object.assign(cb.style, { position: "fixed", top: "0", left: "0", right: "0", zIndex: "9999", padding: "calc(8px + env(safe-area-inset-top)) 12px 8px", textAlign: "center", fontSize: ".82rem", background: "#1f4d3b", color: "#fff" });
  document.body.append(cb); addEventListener("offline", () => { cb.hidden = false; }); addEventListener("online", () => { cb.hidden = true; }); }
// 404 ve yükleme hatası için tasarlı sayfa; o da açılamazsa eski kısa uyarı gösterilir
async function hataSayfasi(tur, ayrinti) {
  const t = ++tok; durdur(); bar.hidden = true;
  try {
    const mod = await import("./views/hata.js"), root = document.createElement("div"); root.className = "view v-hata"; root.innerHTML = mod.html;
    view.replaceChildren(root); shell.style.maxWidth = mod.max || ""; document.title = "Salvea · " + (tur === "404" ? "Sayfa bulunamadı" : "Bir sorun oluştu");
    await mod.default({ ...baglam(root, new URLSearchParams(), t), tur, ayrinti }); splashKapat();
  } catch (e) { hata({ message: ayrinti || tur }); splashKapat(); }
}

async function render() {
  let { rota, query } = ayir();
  if (!ROTA[rota] && rota && rota !== "home") { hataSayfasi("404", rota); return; }
  if (!ROTA[rota]) { rota = varsayilan; history.replaceState(null, "", "#/" + rota); }
  const r = ROTA[rota], t = ++tok;
  durdur(); bar.hidden = false;
  const m = $g("msg"); m.className = "msg"; m.textContent = "";
  let mod;
  const bekleT = rota === "mahalle" ? setTimeout(() => { if (t !== tok) return; const d = document.createElement("div"); d.className = "empty"; d.setAttribute("role", "status"); d.textContent = "Mahalle indiriliyor…"; view.replaceChildren(d); splashKapat(); }, 350) : 0;
  try { mod = await r.mod(me); } catch (e) { if (t === tok) { bar.hidden = true; hataSayfasi("yukleme", e.code || e.message || ""); } return; } finally { clearTimeout(bekleT); }
  if (t !== tok) return;
  const root = document.createElement("div"); root.className = "view v-" + rota; root.innerHTML = mod.html;
  view.replaceChildren(root);
  shell.style.maxWidth = mod.max || "";
  document.body.classList.toggle("chatmode", rota === "sohbet");
  document.title = "Salvea · " + (r.baslik || (me.role === "teacher" ? "Panel" : "Ana sayfa"));
  window.__route = rota; setActive(r.key); window.scrollTo(0, 0);
  setTimeout(() => { if (t === tok) splashKapat(); }, rota === "mahalle" ? 200 : 2500);   // veri geç gelse de logo ekranı sayfayı örtmesin
  try { await mod.default(baglam(root, query, t)); }
  catch (e) { console.error(e); if (t === tok) S.show("Sayfa tam yüklenemedi: " + (e.code || e.message)); }
  if (rota === "home" && t === tok) import("./kulup-bant.js").then(m => m.kulupBant({ me, root })).catch(() => {});
  if (t === tok) bar.hidden = true;
  uyariDene();
  splashKapat();
  if (rota === "oyunlar" && !cokYavas) bosta(() => onyukle("mahalle"));   // oyun listesindeyken mahalle arkada iner
}

// Bildirimler kapalıysa (3 günde bir) ince bir hatırlatma çubuğu göster
let uyariDenendi = false;
function uyariDene() {
  if (uyariDenendi) return; uyariDenendi = true;
  setTimeout(async () => {
    try {
      const k = "salvea_bildirim_uyari_" + me.uid; if (Date.now() - (+localStorage.getItem(k) || 0) < 3 * 864e5) return;
      if (!pushHazir() || document.body.classList.contains("rh-acik") || ["ayarlar", "sohbet"].includes(window.__route)) { uyariDenendi = false; return; }
      const d = await pushDurum(me); if (d.abone || d.izin === "denied" || (!d.destek && !d.ios)) return;
      const b = document.createElement("div"), m = document.createElement("span"), a = document.createElement("a"), x = document.createElement("button");
      b.className = "nbar"; m.textContent = d.ios ? "iPhone'da bildirim için önce uygulamayı ana ekrana ekle." : "Bildirimler kapalı: yeni mesaj ve görevleri kaçırabilirsin."; a.href = "#/ayarlar"; a.textContent = "Aç";
      x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", "Kapat"); x.onclick = () => { try { localStorage.setItem(k, String(Date.now())); } catch (_) {} b.remove(); };
      b.append(m, a, x); shell.insertBefore(b, view);
    } catch (_) {}
  }, 4000);
}
window.addEventListener("salvea-rehber", e => rehberGoster(me, !!(e.detail && e.detail.son)));
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]"); if (!a || a.target) return;
  const m = /^([a-z]+)\.html(\?.*)?$/.exec(a.getAttribute("href"));
  if (!m || !ESKI[m[1]]) return;
  e.preventDefault(); go(ESKI[m[1]], m[2] ? m[2].slice(1) : "");
});
window.addEventListener("hashchange", render);
// Telefondaki bildirime dokunulunca uygulama zaten açıksa ilgili sayfaya geç
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { const g = e.data && e.data.git; if (g && g.startsWith("#/")) { if (location.hash === g) render(); else location.hash = g; } });
// Hız 1: zayıf cihazda yalnız cam bulanıklığı kapanır (animasyonlar kalır); sekme gizliyken animasyonlar durur
{ const d = document.documentElement, k = navigator.connection || {}, zayif = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || k.saveData;
  d.classList.toggle("hafif", !!zayif); document.addEventListener("visibilitychange", () => d.classList.toggle("gizli", document.hidden)); }
// Hız 2: sayfa dosyaları önceden indirilir (boşta sırayla; menüye dokunur dokunmaz o sayfa da), geçişler anında açılır
const onyuklenen = new Set(), bosta = f => (window.requestIdleCallback || (g => setTimeout(g, 1200)))(f);
const onyukle = k => { if (!ROTA[k] || onyuklenen.has(k) || k === ayir().rota) return; onyuklenen.add(k); try { Promise.resolve(ROTA[k].mod(me)).catch(() => onyuklenen.delete(k)); } catch (_) { onyuklenen.delete(k); } };
for (const t of ["pointerdown", "touchstart", "mouseover"]) document.addEventListener(t, e => { const a = e.target.closest && e.target.closest('a[href^="#/"]'); if (a) onyukle(a.getAttribute("href").replace(/^#\/?/, "").split("?")[0]); }, { passive: true, capture: true });
const yavas = (navigator.connection || {}), cokYavas = yavas.saveData || /(^|-)2g$/.test(yavas.effectiveType || "");
if (!cokYavas) setTimeout(() => { let i = 0; const sira = ["akis", "gorev", "sohbet", "kisi", "soru", "program", "salvion", "kulup", "oyunlar", "ayarlar"], adim = () => { if (i < sira.length) { onyukle(sira[i++]); bosta(adim); } }; bosta(adim); }, 2500);
try { mountNav(me, (ROTA[ayir().rota] || ROTA[varsayilan]).key); } catch (e) { console.error(e); }   // menü kurulamasa da sayfa açılsın
import("./dokunus.js").then(m => m.baslat()).catch(() => {});
render();
try { yoldasBaslat(me); } catch (_) {}   // sınıf hayvanı sayfalar arasında seni takip eder (ayarlardan kapatılır)
