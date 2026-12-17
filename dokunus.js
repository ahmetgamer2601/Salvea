// Dokunuş hareketleri ve geri bildirimler: dalga efekti, hafif titreşim, kenardan geri, aşağı çekip yenile, menüyü sürükleyip kapat.
const ac = k => { try { return localStorage.getItem(k) !== "0"; } catch (_) { return true; } };
const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tik = ms => { if (navigator.vibrate && ac("titresim")) try { navigator.vibrate(ms); } catch (_) {} };
const ayakta = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const rota = () => location.hash.replace(/^#\/?/, "").split("?")[0] || "home";
const OYUN = ["sohbet", "soru", "mahalle", "bahce", "salvion", "kulup"];
const kaydirilir = el => { for (; el && el !== document.body; el = el.parentElement) { const s = getComputedStyle(el); if ((s.overflowY === "auto" || s.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 2) return true; } return false; };
const ok = (ic, c) => { const d = document.createElement("div"); d.className = c; d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ic + "</svg>"; document.body.append(d); return d; };
export function baslat() {
  if (window.__dokunus) return; window.__dokunus = 1;
  // 1) dokununca dalga efekti ve hafif titreşim
  document.addEventListener("pointerdown", e => {
    const t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    const h = t.closest(".btn,.chip,.tabs button,.sh-i,.og-k,.dk"); if (!h || h.disabled) return; tik(6);
    if (az || h.classList.contains("dk")) return; const r = h.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, s = document.createElement("span");
    s.className = "rpl"; s.style.cssText = "left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px;width:" + d + "px;height:" + d + "px"; h.append(s); s.addEventListener("animationend", () => s.remove());
  }, { passive: true });
  // 2) etkin sekmeye tekrar dokununca en üste kay
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest(".dk[aria-current]"); if (a) window.scrollTo({ top: 0, behavior: az ? "auto" : "smooth" }); });
  // 3) ekranın sol kenarından sağa kaydır: geri (uygulama olarak eklenmişse; tarayıcıda zaten kendi hareketi var)
  const gri = ok('<path d="M15 6l-6 6 6 6"/>', "gri"); let eg = null;
  const sifirla = () => { const v = document.getElementById("view"); if (v) { v.style.transition = "transform .25s,opacity .25s"; v.style.transform = ""; v.style.opacity = ""; setTimeout(() => { v.style.transition = ""; }, 270); } gri.style.transform = ""; };
  document.addEventListener("touchstart", e => { eg = null; if (!ayakta() || e.touches.length !== 1 || document.querySelector(".mh") || ["home", "mahalle", "bahce"].includes(rota()) || history.length < 2) return; const t = e.touches[0]; if (t.clientX <= 24) eg = { x: t.clientX, y: t.clientY, dx: 0 }; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!eg) return; const t = e.touches[0], dx = t.clientX - eg.x, dy = t.clientY - eg.y; if (Math.abs(dy) > Math.abs(dx) * 1.2 && dx < 24) { eg = null; sifirla(); return; } eg.dx = Math.max(0, dx); const v = document.getElementById("view"); if (v) { v.style.transition = "none"; v.style.transform = "translateX(" + Math.min(eg.dx * .5, 90) + "px)"; v.style.opacity = 1 - Math.min(eg.dx / 500, .3); } gri.style.transform = "translateX(" + (Math.min(eg.dx, 90) - 50) + "px)"; }, { passive: true });
  // 4) sayfanın en üstündeyken aşağı çek: yenile
  const ptr = ok('<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>', "ptr"); let pl = null;
  const gizle = () => { ptr.style.transition = ""; ptr.classList.remove("don"); ptr.style.opacity = ""; ptr.style.transform = ""; };
  document.addEventListener("touchstart", e => { pl = null; if (window.scrollY > 0 || e.touches.length !== 1 || OYUN.includes(rota()) || document.querySelector(".mh,.sheet:not([hidden])")) return; const h = e.target; if (!h.closest || h.closest("input,textarea,select,[contenteditable]") || kaydirilir(h) || e.touches[0].clientX <= 24) return; pl = { y: e.touches[0].clientY, d: 0 }; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!pl) return; const dy = e.touches[0].clientY - pl.y; if (dy <= 0) { if (pl.d > 0) gizle(); pl.d = 0; return; } if (e.cancelable && dy > 6) e.preventDefault(); pl.d = Math.min(dy * .5, 90); ptr.style.transition = "none"; ptr.style.opacity = Math.min(1, pl.d / 50); ptr.style.transform = "translateY(" + (pl.d + 4) + "px) rotate(" + pl.d * 5 + "deg)"; }, { passive: false });
  // 5) açılır menüyü aşağı sürükleyip kapat
  let sd = null;
  document.addEventListener("touchstart", e => { sd = null; const sh = e.target.closest && e.target.closest(".sheet"); if (!sh || sh.hidden || sh.scrollTop > 0 || innerWidth >= 900) return; sd = { y: e.touches[0].clientY, sh, d: 0 }; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!sd) return; const dy = e.touches[0].clientY - sd.y; if (dy <= 0) { sd.d = 0; sd.sh.style.transform = ""; return; } sd.d = dy; sd.sh.style.transition = "none"; sd.sh.style.transform = "translateY(" + dy + "px)"; }, { passive: true });
  const bit = () => {
    if (eg) { if (eg.dx > 90) { tik(10); history.back(); } sifirla(); eg = null; }
    if (pl) { const tamam = pl.d >= 56; pl = null; if (tamam) { ptr.style.transition = "transform .2s,opacity .2s"; ptr.classList.add("don"); ptr.style.transform = "translateY(50px)"; ptr.style.opacity = 1; tik(14); window.dispatchEvent(new Event("hashchange")); setTimeout(gizle, 900); } else { ptr.style.transition = "transform .25s,opacity .25s"; gizle(); } }
    if (sd) { const { sh, d } = sd; sd = null; sh.style.transition = "transform .25s cubic-bezier(.22,1,.36,1)"; if (d > 90) { tik(8); sh.style.transform = "translateY(120%)"; setTimeout(() => { const sc = document.querySelector(".scrim"); if (sc) sc.click(); sh.style.transition = ""; sh.style.transform = ""; }, 190); } else { sh.style.transform = ""; setTimeout(() => { sh.style.transition = ""; }, 270); } }
  };
  document.addEventListener("touchend", bit, { passive: true }); document.addEventListener("touchcancel", bit, { passive: true });
}
