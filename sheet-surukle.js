// Alt sayfayı (bottom sheet) yukarıdan aşağı sürükleyerek kapatma: mobil uygulama hissi.
// Yalnızca verilen alanlardan (başlık, sahne) tutulur; düğmeler ve kaydırılan içerik etkilenmez. Hızlı çekiş ya da yeterli mesafede kapanır, aksi halde yayla geri döner.
export function sheetSurukle(sheet, ov, kapat, alanlar) {
  let aktif = false, id = null, y0 = 0, dy = 0, t0 = 0;
  const bas = e => {
    if (aktif || (e.pointerType === "mouse" && e.button !== 0) || e.target.closest("button, a, input, select, textarea")) return;
    aktif = true; id = e.pointerId; y0 = e.clientY; dy = 0; t0 = performance.now(); sheet.style.transition = "none";
    try { e.currentTarget.setPointerCapture(id); } catch (_) {}
  };
  const hareket = e => {
    if (!aktif || e.pointerId !== id) return; dy = Math.max(0, e.clientY - y0);
    sheet.style.transform = "translate3d(0," + Math.round(dy) + "px,0)"; ov.style.setProperty("--ort", String(Math.max(0, 1 - dy / 420)));
  };
  const bit = e => {
    if (!aktif || (e && e.pointerId !== id)) return; aktif = false;
    const hiz = dy / Math.max(1, performance.now() - t0), kapanir = dy > 120 || (dy > 36 && hiz > 0.55);
    sheet.style.transition = ""; sheet.style.transform = ""; ov.style.removeProperty("--ort");
    if (kapanir) kapat();
  };
  alanlar.forEach(a => { if (!a) return; a.addEventListener("pointerdown", bas); a.addEventListener("pointermove", hareket); a.addEventListener("pointerup", bit); a.addEventListener("pointercancel", bit); a.classList.add("surukle"); });
}
