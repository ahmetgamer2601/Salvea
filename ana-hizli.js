// Ana ekran: hızlı erişim kartları (öğrenci ve öğretmen). Sayfa açılınca app.js tarafından eklenir.
const IK = {
  gorev: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  sohbet: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  oyunlar: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 10v5M4.5 12.5h5M16 11h.01M18.5 14h.01"/>',
  soru: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  kulup: '<path d="M12 3l9 5-9 5-9-5zM5 11v5c4 4 10 4 14 0v-5"/>',
  salvion: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  rozetler: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  program: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  randevu: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  duyuru: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  sinif: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'
};
const REN = { y: ["rgba(47,143,107,.16)", "#2f8f6b"], b: ["rgba(63,111,181,.15)", "#3f6fb5"], m: ["rgba(108,61,244,.14)", "#6c3df4"], a: ["rgba(232,163,61,.2)", "#c27d12"], t: ["rgba(30,150,160,.16)", "#1e96a0"], p: ["rgba(217,106,168,.16)", "#d0509a"], s: ["rgba(214,177,40,.2)", "#b8920f"], g: ["rgba(100,120,150,.16)", "#5a6e8a"] };
const OGR = [["gorev", "Görevler", "#/gorev", "y"], ["sohbet", "Sohbet", "#/sohbet", "b"], ["oyunlar", "Oyunlar", "#/oyunlar", "m"], ["soru", "Soru akışı", "#/soru", "a"], ["kulup", "Kulüpler", "#/kulup", "t"], ["salvion", "Salvion", "#/salvion", "p"], ["rozetler", "Rozetler", "#/rozetler", "s"], ["program", "Program", "#/program", "g"]];
const OGT = [["gorev", "Görevler", "#/gorev", "y"], ["sohbet", "Sohbet", "#/sohbet", "b"], ["randevu", "Randevu", "#/randevu", "a"], ["salvion", "Salvion", "#/salvion", "p"], ["kulup", "Kulüpler", "#/kulup", "t"], ["duyuru", "Duyurular", "#/duyuru", "m"], ["sinif", "Sınıfım", "#/sinif", "s"], ["program", "Program", "#/program", "g"]];
export function hizli(ctx) {
  try {
    const root = ctx.root; if (!root.isConnected || root.querySelector("#hz")) return;
    const n = document.createElement("nav"); n.className = "hz"; n.id = "hz"; n.setAttribute("aria-label", "Hızlı erişim");
    (ctx.me.role === "teacher" ? OGT : OGR).forEach(([ik, ad, href, r], i) => {
      const a = document.createElement("a"); a.href = href; a.style.setProperty("--i", i); a.style.setProperty("--c1", REN[r][0]); a.style.setProperty("--c2", REN[r][1]);
      const k = document.createElement("i"); k.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[ik] + "</svg>"; const s = document.createElement("span"); s.textContent = ad; a.append(k, s); n.append(a);
    });
    const top = root.querySelector(".top"); if (top) top.after(n); else root.prepend(n);
  } catch (_) {}
}
