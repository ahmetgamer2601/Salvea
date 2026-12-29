// Açılış gözcüsü: uygulama açılamazsa logo ekranda takılı kalmaz; anlaşılır bir açıklama ve "Yeniden dene" düğmesi çıkar.
// Modül DEĞİLDİR ve eski söz dizimiyle yazılmıştır: asıl kod hiç yüklenemese de (eski telefon, kopuk ağ) çalışmalıdır.
(function () {
  var SURE = 20000, bitti = false, sayac;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function yenile() { location.reload(); }
  // Yalnız dosya önbelleği silinir; oturum ve bildirim aboneliği korunur
  function temizle() {
    var son = false, git = function () { if (!son) { son = true; yenile(); } };
    setTimeout(git, 3000);
    if (!window.caches) return git();
    caches.keys().then(function (k) { return Promise.all(k.map(function (x) { return caches.delete(x); })); }).then(git, git);
  }
  function hata(kod, baslik, metin) {
    var s = document.getElementById("splash"); if (bitti || !s || s.querySelector(".ac-kutu")) return;
    clearTimeout(sayac);
    var cevrimdisi = navigator.onLine === false, k = el("div", "ac-kutu"), b = el("button", "btn", "Yeniden dene"), t = el("button", "btn ghost", "Önbelleği temizle ve aç");
    k.setAttribute("role", "alert"); b.type = t.type = "button"; b.onclick = yenile; t.onclick = function () { t.disabled = b.disabled = true; temizle(); };
    k.appendChild(el("h1", "", cevrimdisi ? "İnternet bağlantın yok" : baslik || "Salvea açılamadı"));
    k.appendChild(el("p", "", cevrimdisi ? "Wi-Fi'yi ya da mobil veriyi kontrol edip yeniden dene." : metin || "Bağlantın zayıf olabilir. Yeniden dene; düzelmezse önbelleği temizle."));
    k.appendChild(b); if (!cevrimdisi) k.appendChild(t);
    if (kod) k.appendChild(el("small", "", "Hata kodu: " + String(kod).slice(0, 120)));
    s.className += " ac-hata"; s.appendChild(k);
  }
  // Eski telefon tarayıcısında olmayan küçük parçalar
  if (!Array.prototype.at) Object.defineProperty(Array.prototype, "at", { value: function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; }, writable: true, configurable: true });
  if (!String.prototype.replaceAll) Object.defineProperty(String.prototype, "replaceAll", { value: function (a, b) { return a instanceof RegExp ? this.replace(a, b) : this.split(a).join(b); }, writable: true, configurable: true });
  // Ana ekrana ekleme isteği sayfa yüklenirken gelir; rehberdeki düğme kullanabilsin diye saklanır (kurulum.js)
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); window.SalveaKur = e; dispatchEvent(new Event("salvea-kur")); });
  addEventListener("appinstalled", function () { window.SalveaKur = null; });
  window.Acilis = { hata: hata, tamam: function () { bitti = true; clearTimeout(sayac); } };
  addEventListener("error", function (e) {
    var h = e.target;
    if (h && h !== window && h.tagName) { if (h.tagName === "SCRIPT") hata("dosya-yuklenemedi"); return; }   // görsel/yazı tipi hatası açılışı engellemez
    if (e.error instanceof SyntaxError || /SyntaxError/.test(e.message || "")) hata("surum-uyumsuz", "Salvea açılamadı", "Önce önbelleği temizlemeyi dene. Düzelmezse telefonunun tarayıcısını güncelle.");
    else if (/app\.js|nav\.js|guard\.js/.test(e.filename || "")) hata(e.message);
  }, true);
  sayac = setTimeout(function () { hata("zaman-asimi", "Açılış uzun sürdü"); }, SURE);
})();
