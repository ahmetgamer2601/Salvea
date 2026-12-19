// Salvea hata gözcüsü: sayfa boş kalırsa nedenini ekranda gösterir (eski telefonlar için tanı aracı)
(function () {
  var log = [], kutu;
  function goster() {
    if (!kutu) {
      kutu = document.createElement("div");
      kutu.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#900;color:#fff;font:12px/1.4 monospace;padding:8px 10px;max-height:50%;overflow:auto;white-space:pre-wrap";
      kutu.onclick = function () { kutu.style.display = "none"; };
      (document.body || document.documentElement).appendChild(kutu);
    }
    kutu.style.display = "block";
    kutu.textContent = "SALVEA HATA (dokununca kapanir)\n" + log.join("\n") + "\n" + String(navigator.userAgent).replace(/^.*?\(/, "(").slice(0, 70);
  }
  function ekle(m) { log.push(String(m).slice(0, 220)); if (log.length > 4) log.shift(); goster(); }
  addEventListener("error", function (e) {
    var t = e.target;
    if (t && t !== window && (t.src || t.href)) ekle("YUKLENEMEDI: " + (t.src || t.href));
    else ekle((e.message || "hata") + " @" + String(e.filename || "").split("/").pop() + ":" + e.lineno + ":" + e.colno);
  }, true);
  addEventListener("unhandledrejection", function (e) { var r = e.reason; ekle("SOZ: " + ((r && (r.message || r.code)) || r)); });
  document.addEventListener("securitypolicyviolation", function (e) { ekle("CSP: " + e.blockedURI + " (" + e.violatedDirective + ")"); });
  setTimeout(function () { var v = document.getElementById("view"); if (v && !v.children.length && !log.length) ekle("8 sn sonra ekran hala bos (hata yakalanmadi)"); }, 8000);
})();
