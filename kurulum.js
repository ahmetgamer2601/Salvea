// Ana ekrana ekleme: tarayıcı izin veriyorsa tek dokunuş, vermiyorsa o tarayıcıya göre kısa tarif.
// Kurulum isteği (beforeinstallprompt) sayfa yüklenirken gelir; acilis.js yakalayıp window.SalveaKur'da saklar.
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), ANDROID = /Android/.test(UA);
// Instagram, Facebook gibi uygulamaların kendi içindeki tarayıcı: buradan ana ekrana ekleme yapılamaz
const ICERIDE = /Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|musical_ly|Bytedance|Snapchat|Twitter|; wv\)/i.test(UA) || (IOS && !/Safari\//.test(UA));
const ADRES = new URL("app.html", location.href).href;
export const kurulu = () => navigator.standalone === true || ["standalone", "fullscreen", "minimal-ui"].some(m => matchMedia("(display-mode: " + m + ")").matches);
export const kurulabilir = () => !kurulu() && (IOS || ANDROID || !!window.SalveaKur);

const I = {
  paylas: '<path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/>',
  nokta: '<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g>',
  cizgi: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  arti: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  tamam: '<path d="M4 12.5l5.5 5.5L20 7"/>',
  pusula: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'
};
function tarif() {
  if (IOS && ICERIDE) return [["pusula", "Safari'yi aç, adres çubuğuna yapıştır"], ["arti", "Menü → Rehber'in son sayfasına gel"]];
  if (IOS) return [["paylas", "Paylaş simgesine dokun", /CriOS|FxiOS|EdgiOS|OPT\//.test(UA) ? "Göremiyorsan tarayıcının menüsüne bak" : "Göremiyorsan önce ••• düğmesine dokun"], ["arti", "Ana Ekrana Ekle'yi seç", "Listeyi biraz yukarı kaydır"], ["tamam", "Ekle'ye dokun"]];
  if (/SamsungBrowser/.test(UA)) return [["cizgi", "Alttaki menüye dokun"], ["arti", "Sayfayı ekle → Ana ekran'ı seç"], ["tamam", "Ekle'ye dokun"]];
  return [["nokta", "Tarayıcının menüsüne dokun"], ["arti", "Ana ekrana ekle'yi seç", "Bazı telefonlarda “Uygulamayı yükle” yazar"], ["tamam", "Ekle'ye dokun"]];
}
function adimlar() {
  const o = el("ol", "rh-adim");
  tarif().forEach(([ik, b, alt], k) => { const li = el("li"), s = el("span", "rh-adim-ik"), y = el("span", "rh-adim-y"); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + I[ik] + "</svg>"; y.append(el("b", "", b)); if (alt) y.append(el("small", "", alt)); li.style.animationDelay = 0.2 + k * 0.12 + "s"; li.append(s, y); o.append(li); });
  return o;
}
async function kopyala(b) {
  try { await navigator.clipboard.writeText(ADRES); b.textContent = "Kopyalandı ✓"; }
  catch (_) { const t = el("input", "rh-adres"); t.readOnly = true; t.value = ADRES; b.replaceWith(t); t.focus(); t.select(); }
}
// Kutuyu doldurur; kaldırma işlevini döndürür (sayfa değişince dinleyiciler temizlenir)
export function kurulumEk(k) {
  let durum = "";
  const dugme = (yazi, f) => { const b = el("button", "btn rh-kur", yazi); b.type = "button"; b.onclick = () => f(b); return b; };
  const bitti = () => { durum = "bitti"; k.replaceChildren(el("p", "rh-ok", "Eklendi ✓ Salvea artık ana ekranında.")); };
  function ciz() {
    if (durum) return;
    if (kurulu()) return bitti();
    if (window.SalveaKur) return k.replaceChildren(dugme("Ana ekranıma ekle", iste));
    if (ANDROID && ICERIDE) {
      const a = el("a", "btn rh-kur", "Chrome'da aç"), u = new URL(ADRES); a.href = "intent://" + u.host + u.pathname + "#Intent;scheme=" + u.protocol.slice(0, -1) + ";package=com.android.chrome;end";
      return k.replaceChildren(a, el("p", "rh-not", "Bu pencereden eklenemiyor. Chrome'da giriş yapınca Menü → Rehber'in son sayfasından ekleyebilirsin."));
    }
    k.replaceChildren(adimlar());
    if (IOS && ICERIDE) k.prepend(dugme("Bağlantıyı kopyala", kopyala));
    else if (IOS) k.append(el("p", "rh-not", "Yeni simgeden ilk açışta bir kez daha giriş yaparsın."));
  }
  async function iste(b) {
    const e = window.SalveaKur; if (!e) return ciz();
    b.disabled = true; window.SalveaKur = null;   // aynı istek yalnız bir kez kullanılabilir
    let s = null; try { await e.prompt(); s = (await e.userChoice).outcome; } catch (_) {}
    if (durum) return;
    if (s === "accepted") { durum = "ekleniyor"; k.replaceChildren(el("p", "rh-ok", "Ekleniyor… Birazdan ana ekranında olacak.")); } else ciz();
  }
  addEventListener("salvea-kur", ciz); addEventListener("appinstalled", bitti); ciz();
  return () => { removeEventListener("salvea-kur", ciz); removeEventListener("appinstalled", bitti); };
}
