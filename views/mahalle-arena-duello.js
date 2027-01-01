// Arena düellosu: iki raund alan kazanır. Kılıç, zırh ve üyelik gücü sayılmaz; iki taraf da aynı can ve aynı vuruşla başlar.
// Bağlantıyı ve çizimi arena savaşı yürütür; burada kurallar ve köylü rakiplerin aklı durur.
export const CAN = 220, VURUS = 16, RAUND = 60, ODUL = { kazan: 120, kaybet: 40, koylu: 50, gunluk: 5, koyluGun: 3 };
/** Sırayla güçlenen köylü rakipler */
export const RAKIP = [
  { ad: "Mert", o: { sac: "#1d1624", stil: 5, gom: "#e8963c", kiy: 0, ten: "#e8b88a", sap: 3, pant: "#44558f" } }, { ad: "Elif", o: { sac: "#e8c050", stil: 3, gom: "#8d5cf0", kiy: 2, ten: "#f8dcc0", sap: 0, pant: "#44558f" } },
  { ad: "Selim", o: { sac: "#2a1d14", stil: 6, gom: "#f4f0e4", kiy: 4, ten: "#d8a070", sap: 0, sak: 1, pant: "#44558f" } }, { ad: "Deniz", o: { sac: "#c9453f", stil: 4, gom: "#e0584f", kiy: 1, ten: "#f1c9a0", sap: 2, pant: "#3a4a3c" } },
  { ad: "Rıza", o: { sac: "#3a2a20", stil: 5, gom: "#2f8f5b", kiy: 3, ten: "#c98a5a", sap: 0, sak: 3, pant: "#3a3440" } }, { ad: "Nedim", o: { sac: "#8a8a92", stil: 7, gom: "#2f66b8", kiy: 1, ten: "#e8b88a", sap: 2, sak: 2, pant: "#44558f" } } ];
/** Kayıttaki düello bölümü: g gün, n bugünkü ödüllü online maç, b bugünkü ödüllü köylü maçı, w galibiyet, l yenilgi, s köylülere karşı galibiyet */
export const duKayit = (ar, gun) => { let q = ar.du; if (!q || typeof q !== "object") q = ar.du = {}; for (const a of ["n", "b", "w", "l", "s"]) q[a] = q[a] | 0; if (q.g !== gun) { q.g = gun; q.n = q.b = 0; } return q; };
/** Maç sonu altını; günlük hak bittiyse 0 */
export const duOdul = (q, koylu, kz) => { if (kz) { q.w++; if (koylu) q.s++; } else q.l++; if (koylu) return kz && q.b < ODUL.koyluGun ? (q.b++, ODUL.koylu) : 0; return q.n < ODUL.gunluk ? (q.n++, kz ? ODUL.kazan : ODUL.kaybet) : 0; };
/** Köylü rakip. PA: arenadaki ikinci oyuncu; Y: oyuncu; A: { frm, vur(hasar, açı), yer(x, y), isaret(), toz(x, y), rast } */
export const koyluKur = (PA, Y, sv, A) => { let hal = "yaklas", t = .6, inv = 0, yon = 1, kx = 0, ky = 0, seri = 0, guc = 7, son = 0; const hiz = 62 + sv * 5;
  const git = (x, y, dt) => { const a = PA.x + x * dt, b = PA.y + y * dt; if (A.frm(a, PA.y)) PA.x = a; else yon = -yon; if (A.frm(PA.x, b)) PA.y = b; else yon = -yon; PA.tx = PA.x; PA.ty = PA.y; };
  return { sifirla: () => { hal = "yaklas"; t = .6; inv = kx = ky = seri = 0; guc = 7; },
    /** Darbe alır; kaçarken ya da yeni vurulduysa işlemez */
    vurul: (dm, a) => { if (inv > 0 || PA.dead) return 0; inv = .45; PA.hp = Math.max(0, PA.hp - dm); kx = Math.cos(a) * 150; ky = Math.sin(a) * 120; if (hal === "hazirlan" && Math.random() < .5) { hal = "geri"; t = .4; } if (PA.hp <= 0) PA.dead = 1; return dm; },
    adim: dt => { inv -= dt; if (PA.dead || Y.dead) { PA.mv = 0; return; } const dx = Y.x - PA.x, dy = Y.y - PA.y, d = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx), ux = dx / d, uy = dy / d; t -= dt; guc -= dt; const s = Math.max(0, 1 - 9 * dt); kx *= s; ky *= s; if (Math.abs(kx) + Math.abs(ky) > 6) git(kx, ky, dt); if (PA.sw <= 0) PA.ang = a; PA.yon = Math.abs(ux) > Math.abs(uy) ? (ux < 0 ? 1 : 2) : uy < 0 ? 3 : 0; PA.mv = 0;
      // oyuncu yeni savurduysa bazen kenara sıçrar
      if (Y.sw > 0 && son <= 0 && d < 62 && hal !== "kac" && Math.random() < .1 + sv * .045) { hal = "kac"; t = .19; inv = Math.max(inv, .24); yon = Math.random() < .5 ? 1 : -1; A.toz(PA.x, PA.y); } son = Y.sw;
      if (hal === "kac") { git(-uy * yon * 270, ux * yon * 240, dt); if (t <= 0) { hal = "yaklas"; t = .2; } return; }
      if (hal === "hazirlan") { if (t <= 0) { PA.kb = seri % 3; PA.sw = .2; git(ux * 300, uy * 260, .05); A.vurdu(); if (Math.hypot(Y.x - PA.x, (Y.y - PA.y) * 1.1) < 50) A.vur(Math.round((VURUS * .68 + sv * .9) * (seri === 2 ? 1.4 : 1)), a); seri++; if (seri < 3 && Math.random() < .35 + sv * .07) t = .34; else { seri = 0; hal = "geri"; t = A.rast(.75, 1.3) - sv * .07; yon = Math.random() < .5 ? 1 : -1; } } return; }
      if (hal === "geri") { const u = d < 62 ? -1 : d > 96 ? .7 : 0; git((ux * u - uy * yon * .8) * hiz, (uy * u + ux * yon * .8) * hiz, dt); PA.mv = 1; if (t <= 0) hal = "yaklas"; return; }
      if (guc <= 0 && d < 190) { guc = A.rast(7, 10) - sv * .5; A.yer(Y.x, Y.y); if (sv > 2) A.yer(Y.x + A.rast(-46, 46), Y.y + A.rast(-34, 34)); }
      if (d > 38) { git(ux * hiz * 1.15, uy * hiz, dt); PA.mv = 1; } else { hal = "hazirlan"; t = .44 - sv * .035; A.isaret(); } } }; };
