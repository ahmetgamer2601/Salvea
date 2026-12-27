// Kahvehane okeyi: kurallar, bilgisayar oyuncular, çevrimiçi masa ve ekran. Yalnız okey açılınca indirilir.
// Çevrimiçi elde deste iki oyuncu tarafından ayrı ayrı karıştırılır (a: yer → taş, b: sıra → yer).
// Bir taşı görmek için iki parça da gerekir; veritabanı kuralları ikisini de yalnız taşın sahibine açar.

// ---------- Taşlar ve el çözümü ----------
export const TAS = 106, GOSTERGE = 57, ILK_CEKIS = 58;
const RENK = ["#c8202f", "#1d1a24", "#1f5fc4", "#d17a00"], RENK_AD = ["Kırmızı", "Siyah", "Mavi", "Sarı"];
export const turu = t => t % 52; // renk * 13 + (sayı - 1)
export const okeyTuru = g => g >= 104 ? 0 : (k => k % 13 === 12 ? k - 12 : k + 1)(turu(g)); // gösterge sahte okeyse okey kırmızı 1 olur
export const okeyMi = (t, o) => t < 104 && turu(t) === o;
const gercekTur = (t, o) => t >= 104 ? o : turu(t); // sahte okey, okey taşının yerine geçer

const PERLER = Array.from({ length: 52 }, () => []);
{
  const ekle = p => p.forEach(k => PERLER[k].push(p));
  for (let r = 0; r < 4; r++) for (let b = 0; b < 13; b++) for (let u = 3; u < 6; u++) if (b + u <= 14) ekle(Array.from({ length: u }, (_, i) => r * 13 + (b + i) % 13)); // 12-13-1 geçerli, 13-1-2 değil
  for (let s = 0; s < 13; s++) { ekle([0, 1, 2, 3].map(r => r * 13 + s)); for (let y = 0; y < 4; y++) ekle([0, 1, 2, 3].filter(r => r !== y).map(r => r * 13 + s)); }
}
const say = (el, o) => { const C = new Uint8Array(52); let J = 0; for (const t of el) okeyMi(t, o) ? J++ : C[gercekTur(t, o)]++; return [C, J]; };

/** En çok taşı pere sokan dizilim: { n: perdeki taş sayısı, p: perler }. */
export const enIyi = (el, o) => {
  const [C, J0] = say(el, o), bellek = new Map();
  const ara = (bas, J) => {
    while (bas < 52 && !C[bas]) bas++;
    if (bas === 52) return { n: 0, p: null };
    const ad = J + String.fromCharCode(...C), eski = bellek.get(ad); if (eski) return eski;
    C[bas]--; let iyi = ara(bas, J); C[bas]++;
    for (const p of PERLER[bas]) {
      let eksik = 0; for (const k of p) if (!C[k]) eksik++;
      if (eksik > J) continue;
      const var_ = p.map(k => C[k] > 0); p.forEach((k, i) => { if (var_[i]) C[k]--; });
      const s = ara(bas, J - eksik); p.forEach((k, i) => { if (var_[i]) C[k]++; });
      if (s.n + p.length > iyi.n) iyi = { n: s.n + p.length, p: [p, s.p] };
    }
    bellek.set(ad, iyi); return iyi;
  };
  const s = ara(0, J0), p = []; for (let q = s.p; q; q = q[1]) p.push(q[0]); return { n: s.n, p };
};
export const ciftSay = (el, o) => { const [C, J] = say(el, o); let c = 0, t = 0; for (const n of C) { c += n >> 1; t += n & 1; } const e = Math.min(J, t); return c + e + (J - e >> 1); };
/** 14 taş bitiyor mu: 0 hayır, 1 seri/grup, 2 yedi çift. */
export const bitti = (el, o) => el.length !== 14 ? 0 : ciftSay(el, o) === 7 ? 2 : enIyi(el, o).n === 14 ? 1 : 0;

/** Taşları perlere göre ayırır: [[taş…], …], kalanlar son dizide. nesne: { i, t } */
export const ayir = (L, o, cift) => {
  const kalan = [...L], al = f => { const i = kalan.findIndex(f); return i < 0 ? null : kalan.splice(i, 1)[0]; }, G = [];
  const sira = () => kalan.sort((a, b) => okeyMi(a.t, o) - okeyMi(b.t, o) || gercekTur(a.t, o) - gercekTur(b.t, o));
  if (cift) {
    sira(); for (let i = 0; i + 1 < kalan.length;) if (!okeyMi(kalan[i].t, o) && !okeyMi(kalan[i + 1].t, o) && gercekTur(kalan[i].t, o) === gercekTur(kalan[i + 1].t, o)) G.push(kalan.splice(i, 2)); else i++;
    for (let j; kalan.length > 1 && (j = al(q => okeyMi(q.t, o)));) G.push([kalan.shift(), j]);
  } else for (const p of enIyi(L.map(q => q.t), o).p) G.push(p.map(k => al(q => !okeyMi(q.t, o) && gercekTur(q.t, o) === k) || al(q => okeyMi(q.t, o))));
  sira(); return [...G, kalan];
};

export const rastgele = n => { const a = new Uint32Array(1), s = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(a); while (a[0] >= s); return a[0] % n; };
export const karistir = () => { const d = Array.from({ length: TAS }, (_, i) => i); for (let i = TAS - 1; i; i--) { const j = rastgele(i + 1); [d[i], d[j]] = [d[j], d[i]]; } return d; };

// ---------- Bilgisayar oyuncu ----------
const deger = (el, o) => {
  const s = enIyi(el, o), c = ciftSay(el, o), [C] = say(el, o); for (const p of s.p) for (const k of p) if (C[k]) C[k]--;
  let y = 0; for (let k = 0; k < 52; k++) if (C[k]) { const n = k % 13; for (let r = k + 13; r < 52; r += 13) if (C[r]) y += 2; if (n < 12 && C[k + 1]) y += 3; if (n < 11 && C[k + 2]) y += 2; if (n > 10 && C[k - n]) y += 1; if (n > 0 && n < 12) y += .3; }
  return Math.max(s.n * 10 + y, c > 4 ? c * 20 + 5 : 0);
};
export const botAt = (el, o) => { // 15 taştan atılacak olan: { x: dizin, b: bitiş türü }
  let iyi = -1e9, x = 0; const gor = new Set();
  for (let i = 0; i < el.length; i++) { const k = okeyMi(el[i], o) ? -1 : gercekTur(el[i], o); if (gor.has(k)) continue; gor.add(k); const r = el.filter((_, j) => j !== i), b = bitti(r, o); if (b) return { x: i, b }; const d = deger(r, o) - (k < 0 ? 500 : 0); if (d > iyi) { iyi = d; x = i; } }
  return { x, b: 0 };
};
export const botAlir = (el, t, o) => { if (okeyMi(t, o)) return true; const y = [...el, t], a = ciftSay(el, o); return enIyi(y, o).n > enIyi(el, o).n || a > 4 && ciftSay(y, o) > a; };

// ---------- Ortak durum ----------
// e: d(0 bekleme,1 dağıtım,2 oyun,3 bitti) g(başlayan) s(sıra) f(0 çek,1 at) p(sıradaki taş) q(hamle) y(alınabilir son taş) b(kazanan) r(el no) x,w(karıştıranlar) z(zaman)
export const BOS_E = { d: 0, g: 0, s: 0, f: 0, p: ILK_CEKIS, q: 0, y: -1, b: -1, r: 0, x: 0, w: 0 };
export const sahip = (S, i) => { const c = S.c && S.c[i]; return c != null ? c : i < 56 ? i / 14 | 0 : i === 56 ? S.e.g : -1; };
export const elYer = (S, s) => { const L = []; for (let i = 0; i < TAS; i++) if (i !== GOSTERGE && sahip(S, i) === s) L.push(i); return L; };
export const oturan = (S, s) => !!(S.u && S.u["u" + s]);
export const sonraki = (S, s) => { for (let i = 1; i < 5; i++) if (oturan(S, (s + i) % 4)) return (s + i) % 4; return s; };
const atilan = S => Object.entries(S.at || {}).filter(q => q[1]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
const TUR_SN = 40;

/** Bilgisayara karşı el: aynı durum yapısı, ağ yok. */
export const yerelMasa = (ad, bekle = ms => new Promise(r => setTimeout(r, ms))) => {
  const D = karistir(), g = rastgele(4), S = { e: { ...BOS_E, d: 2, g, s: g, f: 1, r: 1, z: Date.now() }, u: { u0: "ben", u1: "b", u2: "b", u3: "b" }, n: { u0: ad, u1: "Kahveci", u2: "Hasan Dayı", u3: "Nuri Usta" }, c: {}, at: {} };
  let kapali = false, calis = false; const o = okeyTuru(D[GOSTERGE]);
  const M = { S, ben: 0, ag: false, degis: () => {}, tas: i => D[i], hepsi: async () => D,
    cek: async () => { const e = S.e; if (e.d !== 2 || e.f || e.p >= TAS) return false; S.c[e.p] = e.s; e.p++; e.f = 1; e.q++; dur(); return true; },
    al: async () => { const e = S.e; if (e.d !== 2 || e.f || e.y < 0) return false; S.c[e.y] = e.s; e.y = -1; e.f = 1; e.q++; dur(); return true; },
    at: async (i, bitir) => { const e = S.e; if (e.d !== 2 || !e.f || sahip(S, i) !== e.s) return false; S.c[i] = 9; S.at[e.q] = { i, t: D[i], s: e.s }; e.y = i; e.q++; if (bitir) { e.d = 3; e.b = e.s; } else { e.f = 0; e.s = sonraki(S, e.s); if (e.p >= TAS) e.d = 3; } dur(); oyna(); return true; },
    kapat: () => { kapali = true; }, ayril: async () => { kapali = true; } };
  const dur = () => { S.e.z = Date.now(); M.degis(); };
  const oyna = async () => { if (calis) return; calis = true; while (!kapali && S.e.d === 2 && S.e.s !== 0) {
    const s = S.e.s, el = () => elYer(S, s).map(i => D[i]); await bekle(650 + rastgele(500)); if (kapali) break;
    if (!S.e.f) { if (S.e.y >= 0 && botAlir(el(), D[S.e.y], o)) await M.al(); else await M.cek(); await bekle(600 + rastgele(500)); if (kapali) break; }
    const L = elYer(S, s), q = botAt(L.map(i => D[i]), o); await M.at(L[q.x], q.b > 0); } calis = false; };
  const LAF = ["Hadi bakalım!", "Çayları tazele!", "Bu el benim.", "Taş gelmiyor ki…", "Güzel attın.", "Acele etme, düşün.", "Eline sağlık.", "Bir tur daha döner bu."];
  M.soz = () => {}; M.soyle = async y => { M.soz(0, y); setTimeout(() => { if (!kapali) M.soz(1 + rastgele(3), LAF[rastgele(LAF.length)]); }, 1200 + rastgele(1500)); return true; };
  M.basla = () => oyna(); return M;
};

// ---------- Çevrimiçi masa ----------
const MASALAR = ["m0", "m1", "m2", "m3", "m4", "m5", "m6", "m7"];
const dolu = S => S && S.u ? [0, 1, 2, 3].filter(s => oturan(S, s)) : [];
const bosalmis = (S, n) => !S || !S.e || !dolu(S).length || n - S.e.z > 6e5 || S.e.d === 3 && n - S.e.z > 3e4;

const agMasa = (X, m, S0) => {
  const fb = X.msFb, yol = "mahalleOkey/" + X.oda + "/" + m, gizli = "mahalleOkeyTas/" + X.oda + "/" + m, R = p => fb.ref(fb.db, p), T = fb.serverTimestamp();
  const bil = new Map(); let r = -1, kes = null, kop = null, kapali = false, dagit = 0, iv = 0, istek = new Set();
  const yaz = o => fb.update(R(yol), o).then(() => true, () => false);
  const M = { S: S0, ad: m, ben: -1, ag: true, degis: () => {}, atildi: () => {}, tas: i => bil.has(i) ? bil.get(i) : null };
  const getir = async i => { if (bil.has(i) || istek.has(i)) return; istek.add(i); const el = r; for (let d = 0; d < 6 && !kapali && el === r; d++) { try { const b = (await fb.get(R(gizli + "/b/t/" + i))).val(), a = b && (await fb.get(R(gizli + "/a/t/" + b.j))).val(); if (Number.isInteger(a) && el === r) { bil.set(i, a); M.degis(); break; } } catch (_) {} await new Promise(q => setTimeout(q, 200 + d * 250)); } istek.delete(i); };
  const dagitim = async S => { const e = S.e; if (dagit === e.r) return; dagit = e.r; const d = karistir(), v = Array(TAS); d.forEach((x, i) => { v[x] = i; });
    try { if (e.x === M.ben) await fb.set(R(gizli + "/a"), { r: e.r, t: d, v }); if (e.w === M.ben) await fb.set(R(gizli + "/b"), { r: e.r, t: d.map((j, i) => ({ j, i })), v }); } catch (_) { dagit = 0; } };
  const geldi = sn => { if (kapali) return; const S = sn.val(); if (!S || !S.e) { M.ben = -1; return M.atildi(); } const b = S.k && S.k[X.kimlik], once = M.S && M.S.e && M.S.e.d;
    if (M.S && M.S.e && M.S.e.d === 3 && M.ben >= 0 && S.e.r !== M.S.e.r) return; // sonuç ekrandayken masa yenilendi
    M.S = S; if (b == null) { if (M.ben >= 0 && S.e.d !== 3) { M.ben = -1; return M.atildi(); } if (M.ben < 0) return; } else M.ben = b;
    if (S.e.r !== r) { r = S.e.r; bil.clear(); istek = new Set(); }
    if (S.e.d === 0 && !kop) { kop = fb.onDisconnect(R(yol)); kop.update({ ["u/u" + M.ben]: null, ["k/" + X.kimlik]: null, ["n/u" + M.ben]: null }).catch(() => {}); } else if (S.e.d && kop) { kop.cancel().catch(() => {}); kop = null; }
    if (S.e.d === 1) dagitim(S);
    if (S.e.d >= 2) { for (const q of atilan(S)) bil.set(q.i, q.t); if (S.e.d === 2 || once === 2) { getir(GOSTERGE); if (S.e.d === 2) elYer(S, M.ben).forEach(getir); } }
    M.degis(); };
  const sira = () => M.S.e.d === 2 && M.S.e.s === M.ben, e2 = o => ({ ...M.S.e, z: T, ...o });
  // Masa sohbeti: her oyuncunun yalnız son sözü saklanır, eskiler birikmez
  const sozYol = "mahalleOkeySoz/" + X.oda + "/" + m; let sozKes = null; const sozSon = {}, sozT0 = X.simdi();
  const sozDinle = () => { if (sozKes || kapali || M.ben < 0) return; const f = sn => { const v = sn.val(); if (!v || typeof v.m !== "string" || !(v.t > sozT0 - 2000)) return; const e0 = sozSon[sn.key]; sozSon[sn.key] = v; if (e0 && e0.m === v.m && Math.abs(v.t - e0.t) < 1400) return; /* kendi sözümüz önce tahmini, sonra kesin saatle gelir */ const s = M.S && M.S.k && M.S.k[sn.key]; if (s != null) M.soz(s, v.m.slice(0, 80)); }, h = () => { sozKes = null; }, a = fb.onChildAdded(R(sozYol), f, h), b = fb.onChildChanged(R(sozYol), f, h); sozKes = () => { a(); b(); }; };
  M.soz = () => {}; M.soyle = y => fb.set(R(sozYol + "/" + X.kimlik), { m: y, t: T }).then(() => true, () => false);
  // Bağlantı ya da oturum yenilenirken dinleyici düşerse masa kapatılmaz, yeniden bağlanılır
  let kopus = 0; const dinle = () => { kes = fb.onValue(R(yol), sn => { kopus = 0; geldi(sn); sozDinle(); }, () => { if (kapali) return; if (++kopus > (M.ben < 0 ? 1 : 6)) return M.atildi("kural"); setTimeout(() => { if (!kapali) dinle(); }, 1500 * kopus); }); };
  M.basla = () => { dinle(); iv = setInterval(bak, 1500); };
  M.cek = async () => { const e = M.S.e; return sira() && !e.f && e.p < TAS && yaz({ e: e2({ p: e.p + 1, q: e.q + 1, f: 1 }), ["c/" + e.p]: M.ben }); };
  M.al = async () => { const e = M.S.e; return sira() && !e.f && e.y >= 0 && yaz({ e: e2({ y: -1, q: e.q + 1, f: 1 }), ["c/" + e.y]: M.ben }); };
  M.at = async (i, bitir) => { const e = M.S.e; if (!sira() || !e.f || !bil.has(i)) return false; return yaz({ e: e2({ y: i, q: e.q + 1, ...(bitir ? { d: 3, b: M.ben } : { f: 0, s: sonraki(M.S, M.ben) }) }), ["c/" + i]: 9, ["at/" + e.q]: { i, t: bil.get(i), s: M.ben } }); };
  M.baslat = () => { const L = dolu(M.S); if (L.length < 2 || M.S.e.d) return Promise.resolve(false); const x = rastgele(L.length), w = (x + 1 + rastgele(L.length - 1)) % L.length, g = L[rastgele(L.length)]; return yaz({ e: { ...BOS_E, d: 1, g, s: g, f: 1, r: T, x: L[x], w: L[w], z: T } }); };
  const cikar = (s, u) => { const S = M.S, e = S.e, o = { ["u/u" + s]: null, ["k/" + u]: null, ["n/u" + s]: null }; if (e.d === 1) o.e = { ...BOS_E, z: T }; else if (e.d === 2 && e.s === s) o.e = e2({ s: sonraki(S, s), f: 0, q: e.q + 1 }); return yaz(o); };
  M.kapat = () => { kapali = true; clearInterval(iv); if (kes) kes(); if (sozKes) { sozKes(); sozKes = null; } if (kop) { kop.cancel().catch(() => {}); kop = null; } };
  M.ayril = async () => { const s = M.ben, var_ = s >= 0 && M.S && M.S.k && M.S.k[X.kimlik] != null; M.kapat(); if (var_) await cikar(s, X.kimlik); };
  M.hepsi = async () => { for (let d = 0; d < 4; d++) { try { const [a, b] = (await Promise.all(["a", "b"].map(q => fb.get(R(gizli + "/" + q))))).map(q => q.val()); if (a && b && a.r === r && b.r === r) return b.t.map(q => a.t[q.j]); } catch (_) {} await new Promise(q => setTimeout(q, 350)); } return null; };
  let mesgul = false; const bak = async () => { const S = M.S; if (mesgul || kapali || !S || !S.e || M.ben < 0) return; const e = S.e, g = X.simdi() - e.z, L = dolu(S); mesgul = true;
    try {
      if (e.d === 0 && L[0] === M.ben && g > 24e4) await yaz({ e: e2({}) });
      if (e.d === 1) { if (g > 900) await yaz({ e: e2({ d: 2 }) }); if (g > 17e3 && M.S.e.d === 1) { const kim = async (q, s) => (await fb.get(R(gizli + "/" + q + "/r"))).val() === e.r ? null : s, y = [await kim("a", e.x), await kim("b", e.w)].find(q => q != null && q !== M.ben); if (y != null) await cikar(y, S.u["u" + y]); else await yaz({ e: { ...BOS_E, z: T } }); } }
      if (e.d === 2) { if (L.length === 1) await yaz({ e: e2({ d: 3, b: M.ben }) }); else if (!e.f && e.p >= TAS) await yaz({ e: e2({ d: 3 }) }); else if (e.s !== M.ben && g > 78e3 + M.ben * 1500) await cikar(e.s, S.u["u" + e.s]); }
    } catch (_) {} mesgul = false; };
  return M;
};

// ---------- Ekran ----------
const STIL = `.ok9 .pn{width:min(960px,99%)!important;height:min(620px,98%)!important}.ok9 .ic{overflow:hidden;gap:5px;padding:0}.ok9 .ic.kay{overflow-y:auto}.ok9 .ust b{flex:1;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ok-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:7px}.ok-k{display:flex;flex-direction:column;gap:6px;padding:9px;background:#1f6b4c;color:#fff;clip-path:var(--k);box-shadow:inset 0 0 0 3px #123f2d;font-size:13px}.ok-k b{font-size:15px}.ok-k.ds{background:#4e6a5e}.ok-k .kt{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;min-height:36px}.ok-k .kt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ok-k .kt .bs{color:#b9d8c9}.ok-k .b8{min-height:44px}
.ok-m{flex:1!important;min-height:0;position:relative;background:#23784f;clip-path:var(--k8);box-shadow:inset 0 0 0 5px #6a3a20,inset 0 0 0 7px #3f2010;color:#fff;font-size:12px;touch-action:none}
.ok-o{position:absolute;display:flex;align-items:center;gap:5px;padding:3px 8px;background:#123f2d;clip-path:var(--k);max-width:30%;font-weight:700}.ok-o span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ok-o i{width:9px;height:9px;flex:none;background:#4b7a67}.ok-o.s{background:#ffd257;color:#1d3a2f}.ok-o.s i{background:#c8202f;animation:ok-y .8s steps(2) infinite}@keyframes ok-y{50%{opacity:.25}}
.ok-o{--k2:calc(14px + var(--tw)*1.15 + 7px)}.ok-o.p1{right:var(--k2);top:12px}.ok-o.p2{left:var(--k2);top:12px}.ok-o.p3{left:var(--k2);bottom:12px}
.ok-y{position:absolute;width:calc(var(--tw)*1.15);height:calc(var(--th)*1.12);display:flex;align-items:center;justify-content:center;background:#ffffff14;box-shadow:inset 0 0 0 2px #ffffff30;border:0;padding:0;color:#fff;font:700 11px inherit}.ok-y.a0{right:14px;bottom:11px}.ok-y.a1{right:14px;top:11px}.ok-y.a2{left:14px;top:11px}.ok-y.a3{left:14px;bottom:11px}.ok-y.h{box-shadow:inset 0 0 0 3px #ffd257;cursor:pointer;animation:ok-p 1s ease-in-out infinite}@keyframes ok-p{50%{background:#ffd25755}}.ok-y>small{font-size:13px}
.ok-c{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:14px;align-items:flex-end;text-align:center;font-weight:700}.ok-c>div{display:flex;flex-direction:column;align-items:center;gap:3px}.ok-c .ok-y{position:relative}
.ok-t{width:var(--tw);height:var(--th);flex:none;position:relative;background:#fff8e4;box-shadow:inset 0 0 0 2px #281822,inset 0 5px 0 #ffffff,inset 0 -7px 0 #d9c08a,0 3px 0 #0005;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 calc(var(--tw)*.56)/1 system-ui,sans-serif;user-select:none;-webkit-user-select:none}.ok-t canvas{height:.95em;width:auto;image-rendering:pixelated;display:block}.ok-t::after{content:"";width:20%;aspect-ratio:1;clip-path:polygon(25% 0,75% 0,75% 25%,100% 25%,100% 75%,75% 75%,75% 100%,25% 100%,25% 75%,0 75%,0 25%,25% 25%);background:currentColor;margin-top:9%;opacity:.85}.ok-t.sh::after{display:none}.ok-t.ok{background:#ffd257}.ok-t.ark{background:#d8c48e;color:#0000}.ok-t.sec{transform:translateY(-14%);box-shadow:0 0 0 3px #2fbf71,0 5px 8px #0006}.ok-t.yen{animation:ok-g .5s ease-out}@keyframes ok-g{0%{transform:translateY(-60%);opacity:0}}
.ok-i{display:grid;grid-template-columns:repeat(15,var(--tw));justify-content:center;gap:5px 1px;padding:6px 5px 8px;background:#8a5230;box-shadow:inset 0 0 0 3px #4a2614,inset 0 7px 0 #b57847,inset 0 -7px 0 #6d3c1e;clip-path:var(--k);touch-action:none}.ok-i>div{width:var(--tw);height:var(--th);background:#0000001c}.ok-i>div.uz{background:#ffd25766}
.ok9 .alt .b8{min-height:42px}.ok9 .ust .alt{flex:1;flex-wrap:nowrap}.ok9 .ust .alt .b8{padding:0 4px}.ok9.kis .ust>b{display:none}.ok9 .sr{height:5px;background:#1d3a2f33}.ok9 .sr i{display:block;height:100%;background:#2fbf71;width:0}.ok9 .sr i.az{background:#c8202f}.ok-s{position:absolute;inset:0;z-index:4;background:#fbf9f2;color:#1d3a2f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;text-align:center;--tw:min(5.6%,40px)}.ok-s h2{margin:0;font-size:24px}.ok-s .ps{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;width:100%}.ok-s .ps>div{display:flex;gap:1px}.ok-s .alt{width:min(420px,100%)}.ok-g{display:grid;grid-template-columns:1fr 1fr;gap:7px}.ok-g>div{padding:11px;background:#1f6b4c;color:#fff;font-weight:700;clip-path:var(--k);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ok-g>div.bs{background:#dfe5d6;color:#5b6f63}
.ok-o{max-width:21%;padding:3px 8px 3px 4px}.ok-o .yz{width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;background:#2b8a62;box-shadow:inset 0 0 0 2px #281822;color:#fff;font-size:12px;image-rendering:pixelated}.ok-o.s{outline:2px solid #fff3b0;box-shadow:0 0 14px #ffd257}
.ok-n{position:absolute;top:9px;left:50%;transform:translateX(-50%);z-index:2;max-width:40%;padding:4px 12px;background:#0f2f22;color:#fff;font-weight:700;font-size:13px;line-height:1.25;text-align:center;clip-path:var(--k);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ok-n b{color:#ffd257}.ok-n.b{background:#ffd257;color:#1d3a2f}.ok-n.b b{color:#8a1220}.ok-n.az{background:#c8202f;color:#fff}.ok-n.az b{color:#fff}
.ok-c{top:59%!important}.ok-i.b{box-shadow:inset 0 0 0 3px #ffd257,inset 0 6px 0 #b57847}.ok-t.per{box-shadow:inset 0 0 0 2px #281822,inset 0 5px 0 #ffffff,inset 0 -8px 0 #2fbf71,0 3px 0 #0005}.ok-t.uc{animation:ok-u .32s ease-out}@keyframes ok-u{0%{transform:translate(var(--ux,0),var(--uy,0)) scale(1.25);opacity:.3}}.ok-y.son{box-shadow:inset 0 0 0 3px #fff3b0}
.ok-dv{position:absolute;left:50%;top:50%;z-index:6;pointer-events:none;padding:10px 22px;background:#ffd257;color:#1d3a2f;font-weight:700;font-size:22px;clip-path:var(--k8);animation:ok-d 1.15s ease-out forwards}@keyframes ok-d{0%{transform:translate(-50%,-50%) scale(.6);opacity:0}18%{transform:translate(-50%,-50%) scale(1.08);opacity:1}75%{transform:translate(-50%,-50%);opacity:1}100%{transform:translate(-50%,-70%);opacity:0}}
.ok9.sh .ok-b{display:none}.ok9.sh .ok-o{max-width:25%}.ok-em{position:absolute;z-index:6;font-size:44px;line-height:1;pointer-events:none}.ok-uc{position:absolute;z-index:8;pointer-events:none;left:0;top:0;filter:drop-shadow(0 6px 5px #0007)}.ok-o.s{animation:ok-n9 1.3s ease-in-out infinite}@keyframes ok-n9{50%{box-shadow:0 0 22px 3px #ffd257}}.ok-n.b{animation:ok-n8 1.1s ease-in-out infinite}@keyframes ok-n8{50%{background:#fff3b0}}.ok-m::before{content:"";position:absolute;inset:7px;background:repeating-linear-gradient(45deg,#ffffff08 0 2px,#0000 2px 9px),repeating-linear-gradient(-45deg,#00000010 0 2px,#0000 2px 9px);pointer-events:none}.ok-t.dg{animation:ok-dg .38s cubic-bezier(.2,.9,.3,1.15) backwards}@keyframes ok-dg{0%{transform:translate(var(--ux,0),-170%) rotate(-14deg) scale(.7);opacity:0}}.ok-t.ok{overflow:hidden}.ok-t.ok::before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,#fff0 38%,#fffc 50%,#fff0 62%) 200% 0/250% 100%;animation:ok-pr 2.6s linear infinite}@keyframes ok-pr{60%,100%{background-position:-60% 0}}.ok-s h2{animation:ok-kz .6s cubic-bezier(.2,1.7,.4,1)}@keyframes ok-kz{0%{transform:scale(.3);opacity:0}}
.ok9 .b8.hz{animation:ok-h .8s steps(2) infinite}@keyframes ok-h{50%{background:#2fbf71;color:#fff}}
.ok-b{position:absolute;z-index:5;max-width:27%;padding:5px 9px;background:#fffaf0;color:#1d3a2f;font-weight:700;font-size:12px;line-height:1.25;clip-path:var(--k);overflow-wrap:anywhere;pointer-events:none;animation:ok-g .25s ease-out}.ok-b.b0{right:calc(14px + var(--tw)*1.15 + 8px);bottom:10px}.ok-b.b1{right:calc(14px + var(--tw)*1.15 + 8px);top:42px}.ok-b.b2{left:calc(14px + var(--tw)*1.15 + 8px);top:42px}.ok-b.b3{left:calc(14px + var(--tw)*1.15 + 8px);bottom:42px}
.ok9 .sb{position:relative;width:42px;height:42px;flex:none;border:3px solid #1d3a2f;background:#fbf9f2;padding:0;clip-path:var(--k);display:flex;align-items:center;justify-content:center}.ok9 .sb canvas{width:24px;height:24px;image-rendering:pixelated}.ok9 .sb.y::after{content:"";position:absolute;right:4px;top:4px;width:9px;height:9px;background:#c8202f}
.ok9{--sw:clamp(176px,31%,290px)}.ok9.sh .ic{margin-right:calc(var(--sw) + 6px)}.ok-h{position:absolute;z-index:7;right:11px;top:var(--ht,60px);height:var(--hh,60%);width:var(--sw);animation:ok-sh .22s ease-out;display:flex;flex-direction:column;gap:6px;padding:8px;background:#f3ecd8;color:#1d3a2f;box-shadow:inset 0 0 0 4px #1d3a2f}@keyframes ok-sh{0%{transform:translateX(24%);opacity:0}}.kb .ok9.sh .ic{margin-right:0}.kb .ok-h{left:6px;right:6px;top:auto;bottom:5px;width:auto;height:auto;padding:5px;z-index:8}.kb .ok-h .lg,.kb .ok-h .bs{display:none}.ok-h[hidden]{display:none}.ok-h .bs{display:flex;align-items:center;gap:6px;font-size:14px}.ok-h .x{width:34px!important;height:34px!important}.ok-h .gn .b8{padding:0 9px;min-height:42px}.ok-h .lg b{cursor:pointer}.ok-h .lg div.bn{background:#fff1b8;box-shadow:inset 4px 0 0 #e8960c}.ok-h .bs b{flex:1}.ok-h .lg{flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;display:flex;flex-direction:column;gap:4px;font-size:13px;line-height:1.3}.ok-h .lg div{padding:4px 7px;background:#fff;overflow-wrap:anywhere}.ok-h .lg div.b{background:#d9f2e3}.ok-h .hz9 button.em{padding:0 5px;background:#fff;font-size:19px;min-width:38px}.ok-h .hz9{display:flex;gap:5px;overflow-x:auto;touch-action:pan-x;flex:none;scrollbar-width:none}.ok-h .hz9 button{flex:none;min-height:36px;padding:0 9px;border:2px solid #1d3a2f;background:#ffd257;color:#1d3a2f;font:inherit;font-weight:700;font-size:12px}.ok-h .gn{display:flex;gap:5px}.ok-h input{flex:1;min-width:0;height:42px;border:3px solid #1d3a2f;background:#fff;color:#1d3a2f;font:inherit;font-size:16px;padding:0 8px;border-radius:0}.kb .ok-h .hz9{display:none}
@media(prefers-reduced-motion:reduce){.ok9 *{animation:none!important}}`;

/** X: mahalle.js'in verdiği yardımcılar. masa: davetle gelindiyse masa adı. */
export const okeyAc = (X, masa) => {
  const { el8, dg8 } = X; if (!document.getElementById("ok9-st")) { const s = el8("style", "", STIL); s.id = "ok9-st"; document.head.append(s); }
  const P = X.pen8(), bas = el8("b", "", "Okey"), x = el8("button", "x", "×"); P.sp.classList.add("ok9"); P.u.append(bas, x); x.setAttribute("aria-label", "Kapat");
  let M = null, L = {}, kes = null, temiz = null, kapali = false, mesgul = false, oturum = 0; const bilgi = y => { P.bl.textContent = y; };
  const birak = () => { if (temiz) { temiz(); temiz = null; } if (kes) { kes(); kes = null; } P.ic.replaceChildren(); P.ic.className = "ic"; P.pn.querySelectorAll(":scope>.alt,.ust>.alt,.sb,.ok-h").forEach(q => q.remove()); P.sp.classList.remove("kis", "sh"); P.pn.querySelector(":scope>.ok-s")?.remove(); x.emin = 0; };
  const kapa = () => { if (kapali) return; kapali = true; oturum++; birak(); clearInterval(iv); if (M) M.ayril(); M = null; P.sp.remove(); X.kapandi(); };
  x.onclick = () => { if (M && M.S.e.d === 2 && !x.emin) { x.emin = 1; bilgi("Çıkarsan eli bırakmış olursun. Çıkmak için bir daha dokun."); setTimeout(() => { x.emin = 0; }, 4000); return; } if (M && M.ag) { const m = M; M = null; m.ayril(); return liste(); } kapa(); };
  const iv = setInterval(() => { if (!P.sp.isConnected) kapa(); }, 1500);

  // --- Masa sohbeti ---
  const EMO = ["👏", "😂", "😮", "🔥", "❤️", "😢"], HAZIR = [...EMO, "Selam!", "Kolay gelsin", "Hadi bakalım", "Güzel attın", "Az kaldı!", "Şanslısın", "Bekle biraz", "Eline sağlık", "Bir el daha?"];
  const sohbet = (Y, balon) => { const L9 = Y.kayit = Y.kayit || [], sb = el8("button", "sb"), h = el8("div", "ok-h"), lg = el8("div", "lg"), bs = el8("div", "bs"), k2 = el8("button", "x", "×"), hz = el8("div", "hz9"), gn = el8("div", "gn"), gi = el8("input"); let son = -1e9, sonM = "";
    sb.setAttribute("aria-label", "Masa sohbeti"); k2.setAttribute("aria-label", "Sohbeti kapat"); sb.append(X.sim("sohbet")); h.hidden = true; bs.append(el8("b", "", "Masa sohbeti"), k2); gi.type = "text"; gi.maxLength = 80; gi.placeholder = "Mesaj yaz…"; gi.autocomplete = "off"; gi.enterKeyHint = "send";
    const not = y => { const d = el8("div", "", y); d.style.color = "#a01828"; lg.append(d); lg.scrollTop = 1e6; setTimeout(() => d.remove(), 3500); };
    const yolla = async y => { y = String(y).replace(/\s+/g, " ").trim().slice(0, 80); const n = performance.now(); if (!y) return; if (n - son < 2000) return not("Biraz yavaş yaz :)"); adlar(); const kf = X.kufur(y); if (kf) return not(kf === "kisisel" ? "Kişisel bilgi veya bağlantı paylaşma." : "Bu mesaj uygun değil, gönderilmedi."); son = n; sonM = y; if (gi.value.trim() === y) gi.value = ""; if (!await Y.soyle(y)) { not("Mesaj gönderilemedi. Susturulmuş olabilirsin ya da yeni kurallar yüklenmemiş."); if (!gi.value) gi.value = sonM; } };
    const ekle = ([ad, y, ben]) => { const d = el8("div", ben ? "b" : ""), b = el8("b", "", ad + ": "); d.append(b); X.etYaz(d, y, ""); if (!ben) { b.title = "Etiketle"; b.onclick = () => { gi.value = ((gi.value.trimEnd() + " @" + ad).trim() + " ").slice(0, 80); gi.focus(); }; if (X.etBana(y, "")) d.classList.add("bn"); } lg.append(d); while (lg.childElementCount > 40) lg.firstChild.remove(); lg.scrollTop = 1e6; }; const adlar = () => { for (const a in Y.S.n || {}) X.etEkle(Y.S.n[a]); }; adlar(); L9.forEach(ekle);
    Y.soz = (s, y) => { const ben = s === (Y.ben < 0 ? 0 : Y.ben); adlar(); if (!ben && X.kufur(y, 1)) y = "(uygunsuz mesaj gizlendi)"; const q = [String(Y.S.n && Y.S.n["u" + s] || "Oyuncu").slice(0, 24), y, ben]; L9.push(q); if (L9.length > 40) L9.shift(); ekle(q); if (balon) balon(s, y); if (!ben) { if (h.hidden) sb.classList.add("y"); if (X.etBana(y, "")) X.etCal("ok" + s, q[0] + " seni etiketledi", () => ac(true)); else X.nota(760, .05, .02, "sine", .004, false); } };
    for (const y of HAZIR) { const b = el8("button", "", y); if (EMO.includes(y)) b.className = "em"; b.onclick = () => yolla(y); hz.append(b); }
    const yerl = () => { h.style.setProperty("--ht", P.ic.offsetTop + "px"); h.style.setProperty("--hh", P.ic.offsetHeight + "px"); }, hr = new ResizeObserver(() => { if (!h.isConnected) return hr.disconnect(); yerl(); }); hr.observe(P.ic); hr.observe(P.pn);
    const ac = v => { h.hidden = !v; P.sp.classList.toggle("sh", v); yerl(); if (Y.degis && balon) Y.degis(); if (v) { sb.classList.remove("y"); lg.scrollTop = 1e6; } else gi.blur(); }; sb.onclick = () => ac(h.hidden); k2.onclick = () => ac(false); for (const t of ["keydown", "keyup", "keypress"]) gi.addEventListener(t, e => { e.stopPropagation(); if (t === "keydown" && e.key === "Enter") { e.preventDefault(); yolla(gi.value); } else if (t === "keydown" && e.key === "Escape") ac(false); });
    gn.append(gi, dg8("Gönder", () => yolla(gi.value), "a")); h.append(bs, lg, hz, gn); P.u.insertBefore(sb, x); P.pn.append(h); if (getComputedStyle(P.pn).position === "static") P.pn.style.position = "relative"; };

  // --- Masa listesi ---
  const liste = () => {
    oturum++; birak(); bas.textContent = "Kahvehane · Okey"; bilgi(""); P.ic.classList.add("kay"); const h = X.hak();
    P.ic.append(X.sat8(X.ik8("zar"), "Kahvecilerle oyna", "Üç bilgisayar oyuncusu, hemen başlar", dg8("Oyna", () => oyun(yerelMasa(X.adim)), "a")), el8("div", "not", "Giriş ücretsiz. Komşularla oynarsan kazanana 2 kişide 60, 3 kişide 90, 4 kişide 120 altın; yedi çiftle ya da okey atarak bitiren iki katını alır. " + (h ? "Bugün " + h + " ödüllü galibiyetin kaldı." : "Bugünkü ödüllerini aldın, keyfine oynayabilirsin.")), el8("h3", "", "Komşularla oyna"));
    const g = el8("div", "ok-l"); P.ic.append(g); if (!X.var8()) return void g.replaceWith(el8("div", "not", "Çevrimiçi masalar için bağlantı bekleniyor. Birazdan tekrar aç."));
    const ciz = () => { const n = X.simdi(); g.replaceChildren(...MASALAR.map((m, i) => { const S = L[m], bos = bosalmis(S, n), D = bos ? [] : dolu(S), oyn = !bos && S.e.d > 0, d = el8("div", "ok-k" + (oyn ? " ds" : "")), k = el8("div", "kt"); for (let s = 0; s < 4; s++) k.append(el8("span", D.includes(s) ? "" : "bs", D.includes(s) ? String(S.n && S.n["u" + s] || "Oyuncu").slice(0, 24) : "Boş")); const benim = !bos && S.k && S.k[X.kimlik] != null; d.append(el8("b", "", "Masa " + (i + 1)), k, oyn && !benim ? el8("span", "", "Oyun sürüyor") : D.length > 3 && !benim ? el8("span", "", "Masa dolu") : dg8(benim ? "Masana dön" : D.length ? "Otur" : "Masa aç", () => otur(m), "a")); return d; })); };
    const son = X.msFb.onValue(X.yol8("mahalleOkey", X.oda), sn => { L = sn.val() || {}; ciz(); }, () => { g.replaceWith(el8("div", "not", "Çevrimiçi okey henüz açılmadı. Oyunun sahibi yeni kuralları yüklemeli. Bilgisayara karşı oynayabilirsin.")); }); kes = son; ciz();
  };
  const otur = async m => { if (mesgul) return; mesgul = true; bilgi("Masaya oturuluyor…"); const no = ++oturum, fb = X.msFb, yol = "mahalleOkey/" + X.oda + "/" + m, T = fb.serverTimestamp(), ad = String(X.adim).slice(0, 24); let S = null, ok = false;
    for (let d = 0; d < 5 && !ok; d++) { try { S = (await fb.get(fb.ref(fb.db, yol))).val(); } catch (_) { break; } const n = X.simdi();
      if (S && S.k && S.k[X.kimlik] != null && !bosalmis(S, n) && S.e.d < 3) { ok = true; break; }
      try { if (bosalmis(S, n) || S.e.d === 3 && S.k && S.k[X.kimlik] != null) await fb.set(fb.ref(fb.db, yol), { e: { ...BOS_E, z: T }, u: { u0: X.kimlik }, k: { [X.kimlik]: 0 }, n: { u0: ad } }); else { if (S.e.d) { if (S.e.d < 3) break; } const s = [0, 1, 2, 3].find(q => !oturan(S, q)); if (s == null) break; await fb.update(fb.ref(fb.db, yol), { ["u/u" + s]: X.kimlik, ["k/" + X.kimlik]: s, ["n/u" + s]: ad }); } S = (await fb.get(fb.ref(fb.db, yol))).val(); ok = !!(S && S.k && S.k[X.kimlik] != null); } catch (_) { await new Promise(q => setTimeout(q, 400 + d * 500)); } }
    mesgul = false; if (kapali || no !== oturum) return; if (!ok) { liste(); return bilgi(S && S.e && S.e.d ? "Bu masada oyun başlamış." : "Masaya oturulamadı. Başka bir masa dene."); } bekleme(agMasa(X, m, S), m); };

  // --- Bekleme ---
  const bekleme = (Y, m) => {
    birak(); M = Y; const no = +m.slice(1) + 1; bas.textContent = "Okey · Masa " + no; P.ic.classList.add("kay"); const g = el8("div", "ok-g"), alt = el8("div", "alt"), bs = dg8("Başlat", async b => { b.disabled = true; if (!await Y.baslat()) { b.disabled = false; bilgi("Başlatılamadı, tekrar dene."); } }, "a"), kom = el8("div"); kom.style.cssText = "display:flex;flex-direction:column;gap:6px"; alt.append(bs); P.pn.append(alt); P.ic.append(g, el8("h3", "", "Komşunu çağır"), kom);
    const cagrilan = new Map(); let sig = "";
    const komsu = () => { const U = [...X.uzak()].filter(u => !(M && M.S.k && M.S.k[u.u] != null)).sort((a, b) => X.ark9(b.u) - X.ark9(a.u)).slice(0, 25), y = U.map(u => u.u).join(); if (y === sig && kom.childElementCount) return; sig = y; kom.replaceChildren(...U.map(u => X.sat8(X.yuz8(u.o), u.ad, X.ark9(u.u) ? "Arkadaşın" : "Masana çağır", dg8(cagrilan.has(u.u) ? "Çağrıldı" : "Çağır", async b => { b.disabled = true; try { await X.davet(u.u, "o:" + m); cagrilan.set(u.u, 1); b.textContent = "Çağrıldı"; } catch (_) { b.disabled = false; bilgi("Davet gönderilemedi. Şu an meşgul olabilir."); } }, "", cagrilan.has(u.u))))); if (!U.length) kom.append(el8("div", "not", "Şu an çevrimiçi başka oyuncu yok. Masan açık, gelen oturabilir.")); };
    const ciz = () => { const S = Y.S; if (S.e.d >= 2) return oyun(Y); const D = dolu(S); g.replaceChildren(...[0, 1, 2, 3].map(s => el8("div", D.includes(s) ? "" : "bs", D.includes(s) ? String(S.n && S.n["u" + s] || "Oyuncu").slice(0, 24) + (s === Y.ben ? " (sen)" : "") : "Boş sandalye"))); const ilk = D[0] === Y.ben; bs.hidden = !ilk || S.e.d > 0; bs.disabled = D.length < 2; bilgi(S.e.d === 1 ? "Taşlar karıştırılıyor…" : D.length < 2 ? "En az iki kişi gerekli. Komşularını bekle ya da çağır." : ilk ? "Hazırsanız başlat. " + D.length + " kişisiniz." : String(S.n && S.n["u" + D[0]] || "Masa sahibi") + " oyunu başlatacak."); komsu(); };
    Y.degis = ciz; Y.atildi = n => { if (M !== Y) return; M = null; Y.kapat(); liste(); bilgi(n === "kural" ? "Çevrimiçi okey henüz açılmadı. Oyunun sahibi yeni kuralları yüklemeli." : "Masadan ayrıldın."); }; const t = setInterval(komsu, 4000); temiz = () => clearInterval(t); sohbet(Y, null); Y.basla(); };

  // --- Oyun ---
  const oyun = Y => {
    birak(); M = Y; bas.textContent = Y.ag ? "Okey" : "Okey · Bilgisayara karşı"; const masa = el8("div", "ok-m"), ist = el8("div", "ok-i"), sr = el8("div", "sr"), cb = el8("i"), alt = el8("div", "alt"); sr.append(cb);
    const O = [1, 2, 3].map(i => { const d = el8("div", "ok-o p" + i), a = el8("span"); d.y = el8("span", "yz"); d.append(d.y, a); d.a = a; masa.append(d); return d; }), A = [0, 1, 2, 3].map(i => { const b = el8("button", "ok-y a" + i); masa.append(b); return b; });
    const orta = el8("div", "ok-c"), gk = el8("div"), gy = el8("div", "ok-y"), dk = el8("div"), dy = el8("button", "ok-y"), dn = el8("span"); gk.append(gy, el8("span", "", "Gösterge")); dk.append(dy, dn); orta.append(gk, dk); const bant = el8("div", "ok-n"); bant.setAttribute("role", "status"); bant.setAttribute("aria-live", "polite"); masa.append(orta, bant);
    // --- Canlandırmalar: taş gerçek yerinden kalkıp gideceği yere uçar; hareket azaltma açıksa hiçbiri çalışmaz ---
    const dur9 = matchMedia("(prefers-reduced-motion:reduce)").matches, yer9 = el => { let x9 = 0, y9 = 0, q = el; while (q && q !== P.pn) { x9 += q.offsetLeft; y9 += q.offsetTop; if (q === orta || q === bant) { x9 -= q.offsetWidth / 2; if (q === orta) y9 -= q.offsetHeight / 2; } q = q.offsetParent; } return [x9 + el.offsetWidth / 2, y9 + el.offsetHeight / 2]; };
    const ucur = (a, b, tas, gizle) => { if (dur9 || !a || !b || !a.offsetParent || !b.offsetParent || document.hidden) return; const A9 = yer9(a), B9 = yer9(b), d = tas, w = dy.offsetWidth * .87, h9 = w * 1.32; d.classList.remove("uc", "yen", "sec", "per"); d.classList.add("ok-uc"); d.style.cssText += `;position:absolute;width:${w}px;height:${h9}px;font-size:${w * .56}px`; P.pn.append(d); if (gizle) gizle.style.visibility = "hidden"; const k = (p, s, r) => `translate(${p[0] - w / 2}px,${p[1] - h9 / 2}px) scale(${s}) rotate(${r}deg)`, o9 = [(A9[0] + B9[0]) / 2, (A9[1] + B9[1]) / 2 - 22], z = d.animate([{ transform: k(A9, 1, 0) }, { transform: k(o9, 1.3, 9) }, { transform: k(B9, 1, 0) }], { duration: 340, easing: "cubic-bezier(.3,.1,.3,1)" }); z.onfinish = z.oncancel = () => { d.remove(); if (gizle) gizle.style.visibility = ""; }; };
    const ifade = (i, y) => { const d = el8("div", "ok-em", y), a = yer9(i ? O[i - 1] : A[0]), b = yer9(masa); P.pn.append(d); const w = 44, k = (t, s, r) => `translate(${a[0] + (b[0] - a[0]) * t - w / 2}px,${a[1] + (b[1] - a[1]) * t - w / 2}px) scale(${s}) rotate(${r}deg)`; if (dur9) { d.style.left = d.style.top = 0; d.style.transform = k(.3, 1, 0); return void setTimeout(() => d.remove(), 1600); } d.style.left = d.style.top = 0; const z = d.animate([{ transform: k(0, .2, -20), opacity: 0 }, { transform: k(.28, 1.35, 10), opacity: 1, offset: .2 }, { transform: k(.32, 1, -8), offset: .4 }, { transform: k(.34, 1.12, 8), offset: .6 }, { transform: k(.36, 1, 0), opacity: 1, offset: .8 }, { transform: k(.42, .7, 0), opacity: 0 }], { duration: 2100, easing: "ease-out" }); z.onfinish = z.oncancel = () => d.remove(); };
    const balT = [0, 0, 0, 0], balon = (s, y) => { const i = (s - Y.ben + 4) % 4; masa.querySelector(".ok-b.b" + i)?.remove(); clearTimeout(balT[i]); if (EMO.includes(y)) return ifade(i, y); const d = el8("div", "ok-b b" + i); X.etYaz(d, y, ""); masa.append(d); balT[i] = setTimeout(() => d.remove(), 5000); };
    let sonSira = -1, sonAt = "", e9 = null; const adi = s => String(Y.S.n && Y.S.n["u" + s] || "Oyuncu").slice(0, 24);
    // Sıranın kimde olduğu masanın üstünde hep yazar; süre de burada sayılır
    const bantYaz = () => { const e = Y.S.e, ben = benSira(); if (e.d !== 2) { bant.textContent = "El bitti"; bant.className = "ok-n"; return; } const kl = Y.ag ? Math.max(0, Math.ceil(TUR_SN - (X.simdi() - e.z) / 1000)) : -1, y1 = ben ? "SIRA SENDE" : "SIRA: " + adi(e.s), dar9 = P.sp.classList.contains("sh") && masa.clientWidth < 640, y2 = dar9 ? "" : e.f ? ben ? " · taş at" : " · taş atacak" : ben ? " · taş çek" : " · taş çekecek", sg = y1 + y2 + kl; if (bant.sg === sg) return; bant.sg = sg; bant.className = "ok-n" + (ben ? kl >= 0 && kl <= 10 ? " b az" : " b" : ""); bant.replaceChildren(document.createTextNode(y1 + y2)); if (kl >= 0) bant.append(" ", el8("b", "", kl + " sn")); };
    const Y9 = Array.from({ length: 30 }, (_, i) => { const d = el8("div"); d.dataset.y = i; ist.append(d); return d; }), raf = Array(30).fill(-1); let sec = -1, yeni = -1, mes = false, bit9 = false, oto = 0, sonQ = -1, ilk = true, hedef = -1, uyari = 0;
    const bS = dg8("Seri diz", () => diz(false)), bC = dg8("Çift diz", () => diz(true)), bA = dg8("Taş at", () => at(sec)), bB = dg8("Bitir", () => bitir(), "a"); alt.append(bS, bC, bA, bB); P.ic.append(masa, sr, ist); P.pn.append(alt);
    const olc = () => { const kis = P.pn.clientHeight < 440; P.sp.classList.toggle("kis", kis); if (kis ? alt.parentNode !== P.u : alt.parentNode !== P.pn) kis ? P.u.insertBefore(alt, x) : P.pn.append(alt); // kısa ekranda düğmeler üst sırada, masa daha geniş
      const w = P.ic.clientWidth, h = P.ic.clientHeight, tw = Math.max(18, Math.floor(Math.min((w - 26) / 15, (h - 34) * .27 / 1.32))), th = Math.round(tw * 1.32), t2 = Math.max(16, Math.min(th, (h - 2 * th - 34 - 36) / 2.3)); for (const [d, a, b] of [[P.ic, tw, th], [masa, t2 / 1.32, t2]]) { d.style.setProperty("--tw", a + "px"); d.style.setProperty("--th", b + "px"); } }; const ro = new ResizeObserver(olc); ro.observe(P.ic); olc();
    const okey = () => { const g = Y.tas(GOSTERGE); return g == null ? -1 : okeyTuru(g); };
    const rakam = (n, r) => { const c = document.createElement("canvas"), s = String(n); c.width = X.yaziW(s) + 1; c.height = 7; X.yazi(c.getContext("2d"), s, 0, 0, r); return c; };
    const tasEl = (t, o) => { const d = el8("div", "ok-t"); if (t == null) { d.classList.add("ark"); return d; } if (t >= 104) { d.textContent = "★"; d.classList.add("sh"); d.style.color = "#2a8c5a"; d.setAttribute("aria-label", "Sahte okey"); return d; } const k = turu(t); d.append(rakam(k % 13 + 1, RENK[k / 13 | 0])); d.style.color = RENK[k / 13 | 0]; if (k === o) d.classList.add("ok"); d.setAttribute("aria-label", RENK_AD[k / 13 | 0] + " " + (k % 13 + 1) + (k === o ? ", okey" : "")); return d; };
    const benSira = () => Y.S.e.d === 2 && Y.S.e.s === Y.ben, elim = () => elYer(Y.S, Y.ben);
    const yerles = () => { const E = elim(), v = new Set(E); for (let i = 0; i < 30; i++) if (!v.has(raf[i])) raf[i] = -1; const r2 = new Set(raf); for (const i of E) if (!r2.has(i)) { let y = hedef >= 0 && raf[hedef] < 0 ? hedef : -1; hedef = -1; if (y < 0) y = raf.lastIndexOf(-1); raf[y] = i; if (!ilk) yeni = i; } if (!v.has(sec)) sec = -1; };
    const diz = cift => { const o = okey(), E = elim().map(i => ({ i, t: Y.tas(i) })); if (o < 0 || E.some(q => q.t == null)) return; const G = ayir(E, o, cift), K = G.pop(); raf.fill(-1); let s = 0, z = 0; const S2 = [0, 0]; for (const g of G) { s = S2[0] + g.length <= 15 ? 0 : S2[1] + g.length <= 15 ? 1 : -1; if (s < 0) { K.push(...g); continue; } for (const q of g) raf[s * 15 + S2[s]++] = q.i; S2[s]++; } z = 29; for (const q of K.reverse()) { while (raf[z] >= 0) z--; raf[z] = q.i; } sec = -1; ciz(); };
    const ciz = () => {
      const S = Y.S, e = S.e, o = okey(), at_ = atilan(S), ben = benSira(); yerles();
      O.forEach((d, i) => { const s = (Y.ben + i + 1) % 4, v = oturan(S, s); d.hidden = !v; d.style.display = v ? "" : "none"; d.a.textContent = adi(s); d.classList.toggle("s", e.d === 2 && e.s === s); const uid = S.u && S.u["u" + s]; if (v && d.uid !== uid) { d.uid = uid; const u = Y.ag && [...X.uzak()].find(q => q.u === uid); let yz = null; try { const o9 = u ? u.o : Y.ag ? null : X.botlar[[0, 2, 0, 6][s]]; yz = o9 && X.yuz8(o9); if (yz) yz.style.cssText = "width:36px;height:36px;image-rendering:pixelated"; } catch (_) {} d.y.replaceChildren(yz || document.createTextNode(adi(s).slice(0, 1).toLocaleUpperCase("tr"))); } });
      const sA = at_[at_.length - 1], sAk = sA ? at_.length + ":" + sA.i : "";
      A.forEach((b, i) => { const s = (Y.ben + i) % 4, l = at_.filter(q => q.s === s && S.c[q.i] === 9), q = l[l.length - 1], al = ben && !e.f && q && q.i === e.y, atY = i === 0 && ben && e.f; const tE = q ? tasEl(q.t, o) : el8("small", "", i === 0 ? "At" : ""); if (q && q === sA && sAk !== sonAt && !ilk) { tE.classList.add("uc"); tE.style.setProperty("--ux", [-90, 0, 90, 0][i] + "px"); tE.style.setProperty("--uy", [40, 60, 0, -60][i] + "px"); } b.classList.toggle("son", !!q && q === sA && S.c[q.i] === 9); b.replaceChildren(tE); b.classList.toggle("h", !!(al || atY)); b.style.display = q || i === 0 || oturan(S, s) ? "" : "none"; b.onclick = al ? () => al9() : atY ? () => at(sec) : null; b.setAttribute("aria-label", al ? "Atılan taşı al" : i === 0 ? "Taş at" : "Atılan taş"); });
      sonAt = sAk; const g = Y.tas(GOSTERGE); gy.replaceChildren(tasEl(g, -1)); dy.replaceChildren(tasEl(null)); dy.classList.toggle("h", ben && !e.f); dy.onclick = () => cek(); dy.setAttribute("aria-label", "Desteden çek"); dn.textContent = "Deste " + Math.max(0, TAS - e.p);
      Y9.forEach((d, i) => { const p = raf[i]; if (p < 0) return d.replaceChildren(); const t = tasEl(Y.tas(p), o); t.dataset.i = p; if (p === sec) t.classList.add("sec"); if (p === yeni) t.classList.add("yen"); d.replaceChildren(t); }); yeni = -1; ist.classList.toggle("b", ben);
      // Istakada yan yana duran geçerli perler yeşil altlıkla gösterilir
      let per = 0; if (o >= 0) for (const b0 of [0, 15]) for (let i = b0; i < b0 + 15;) { let j = i; while (j < b0 + 15 && raf[j] >= 0) j++; const L = raf.slice(i, j), T2 = L.map(q => Y.tas(q)); if (T2.length > 1 && !T2.includes(null) && (T2.length > 2 && enIyi(T2, o).n === T2.length)) { per += T2.length; for (let z = i; z < j; z++) Y9[z].firstChild.classList.add("per"); } i = Math.max(j, i) + 1; }
      // Son hamle: kim çekti, kim aldı, kim attı
      if (e9 && e.q === e9.q + 1 && e.d >= 2) { const s = e9.s, i = (s - Y.ben + 4) % 4, kos = i ? O[i - 1] : null; if (!e9.f && e.f) { const al = e.y < 0 && e9.y >= 0 && e.p === e9.p, a = al ? A[(i + 3) % 4] : dy, no = al ? e9.y : e9.p, yr = i ? kos : Y9[raf.indexOf(no)]; ucur(a, yr, tasEl(al ? Y.tas(no) : null, o), i ? null : yr && yr.firstChild); } else if (e9.f && !e.f && sA) ucur(kos || A[0], i ? A[i] : null, tasEl(sA.t, o), i ? A[i].firstChild : null); }
      e9 = { ...e };
      const E9 = elim().map(q => Y.tas(q)), hz = ben && e.f && o >= 0 && !E9.includes(null) && (ciftSay(E9, o) >= 7 || enIyi(E9, o).n >= 14) && E9.some((_, i) => bitti(E9.filter((_, j) => j !== i), o)); bB.classList.toggle("hz", !!hz);
      const sr2 = e.d === 2 ? e.s : -1; if (sr2 !== sonSira) { if (ben && !hz) { const d = el8("div", "ok-dv", "Sıra sende!"); masa.append(d); setTimeout(() => d.remove(), 1200); if (sonSira >= 0) try { navigator.vibrate && navigator.vibrate(70); } catch (_) {} } sonSira = sr2; } bantYaz();
      bA.disabled = !ben || !e.f || sec < 0; bB.disabled = !ben || !e.f; if (e.q !== sonQ) { if (sonQ >= 0) X.nota(e.f ? 520 : 360, .06, .05, "square", .002, false); sonQ = e.q; if (ben && !e.f) X.nota(700, .12, .05, "triangle", .01, false); }
      if (e.d === 3) return sonuc(); if (!x.emin && Date.now() > uyari) bilgi(hz ? "Elin tamam! Bitir'e bas." : ben ? e.f ? "Atacağın taşa dokun, sonra Taş at'a bas ya da sağ köşeye sürükle." : e.y >= 0 ? "Desteden çek ya da yanıp sönen taşı al." : "Desteden bir taş çek." : "Dizili " + per + " / 14 taş. Beklerken taşlarını düzenleyebilirsin.");
      if (ilk && o >= 0 && elim().every(i => Y.tas(i) != null)) { ilk = false; diz(false); if (!dur9 && e.q < 1) { let j = 0; for (const d of Y9) if (d.firstChild) { d.firstChild.classList.add("dg"); d.firstChild.style.animationDelay = j++ * 45 + "ms"; } for (let i = 0; i < 5; i++) setTimeout(() => { if (M === Y && !kapali) X.nota(300 + i * 40, .03, .03, "square", .002, false); }, i * 130); } } };
    const uyar = y => { uyari = Date.now() + 2500; bilgi(y); };
    const is = async f => { if (mes) return false; mes = true; let r = false; try { r = await f(); } catch (_) {} mes = false; if (!r && !kapali && M === Y) uyar("Hamle gitmedi, tekrar dene."); return r; };
    const cek = () => { if (!benSira() || Y.S.e.f) return uyar(benSira() ? "Zaten taş aldın, şimdi bir taş at." : "Sıranı bekle."); return is(() => Y.cek()); }, al9 = () => is(() => Y.al());
    const at = i => { if (!benSira()) return uyar("Sıranı bekle."); if (!Y.S.e.f) return uyar("Önce bir taş çek."); if (i < 0) return uyar("Önce atacağın taşa dokun."); if (okeyMi(Y.tas(i), okey()) && at.o !== i) { at.o = i; setTimeout(() => { at.o = -1; }, 4000); return uyar("Bu taş okey! Atmak için bir daha dokun."); } oto = 0; return is(() => Y.at(i)); };
    const bitir = () => { const o = okey(), E = elim(); if (!benSira() || !Y.S.e.f || E.some(i => Y.tas(i) == null)) return; const olur = i => bitti(E.filter(q => q !== i).map(q => Y.tas(q)), o); let s = sec >= 0 && olur(sec) ? sec : -1; if (s < 0) { const U = E.filter(olur); s = U.find(i => okeyMi(Y.tas(i), o)) ?? U[0] ?? -1; } if (s < 0) return uyar("Elin henüz bitmiyor. Bütün taşlar per ya da yedi çift olmalı."); return is(() => Y.at(s, true)); };
    // Sürükleme: ekran dönükken (dik tutulan telefon) parmak yönü de çevrilir
    let sur = null; const uzYer = e => { const d = document.elementFromPoint(e.clientX, e.clientY); return d && (d.closest("[data-y]") || d.closest(".ok-y.a0")); };
    const isaret = d => { ist.querySelector(".uz")?.classList.remove("uz"); if (d && d.dataset.y) d.classList.add("uz"); };
    const tasi = (i, y) => { const b = raf.indexOf(i); if (b === y) return; raf[b] = -1; if (raf[y] >= 0) { const son = y < 15 ? 15 : 30; let z = y; while (z < son && raf[z] >= 0) z++; if (z < son) for (; z > y; z--) raf[z] = raf[z - 1]; else raf[b] = raf[y]; } raf[y] = i; };
    ist.addEventListener("pointerdown", e => { const t = e.target.closest(".ok-t"), y = e.target.closest("[data-y]"); if (!y || sur) return; e.preventDefault(); if (!t) { if (sec >= 0) { tasi(sec, +y.dataset.y); sec = -1; ciz(); } return; } sur = { id: e.pointerId, i: +t.dataset.i, x: e.clientX, y: e.clientY, t, on: false }; });
    const kay = e => { if (!sur || e.pointerId !== sur.id) return; const a = e.clientX - sur.x, b = e.clientY - sur.y; if (!sur.on && Math.hypot(a, b) < 7) return; e.preventDefault(); if (!sur.t.isConnected) sur.t = ist.querySelector(`[data-i="${sur.i}"]`) || sur.t; sur.on = true; const [X2, Y2] = X.don() ? [b, -a] : [a, b]; sur.t.style.cssText += `;transform:translate(${X2}px,${Y2}px) scale(1.12);z-index:9;pointer-events:none;transition:none`; ist.style.clipPath = "none"; isaret(uzYer(e)); };
    const birakti = e => { if (!sur || e.pointerId !== sur.id) return; const s = sur; sur = null; ist.style.clipPath = ""; isaret(null); if (e.type === "pointercancel") return ciz(); if (!s.on) { sec = sec === s.i ? -1 : s.i; X.nota(620, .03, .03, "square", .002, false); return ciz(); } s.t.style.pointerEvents = "none"; const d = uzYer(e); if (d && d.dataset.y) { tasi(s.i, +d.dataset.y); sec = -1; ciz(); } else if (d) { ciz(); at(s.i); } else ciz(); };
    addEventListener("pointermove", kay, { passive: false }); addEventListener("pointerup", birakti); addEventListener("pointercancel", birakti);
    sohbet(Y, balon); const t = setInterval(() => { if (bit9 || M !== Y) return; bantYaz(); const e = Y.S.e, g = (Y.ag ? X.simdi() : Date.now()) - e.z, k = 1 - g / (TUR_SN * 1000), ben = benSira(); sr.style.visibility = Y.ag ? "" : "hidden"; cb.style.width = Math.max(0, Math.min(1, k)) * 100 + "%"; cb.className = k < .3 ? "az" : "";
      if (Y.ag && ben && k <= 0 && !mes) { if (++oto > 4) { M = null; Y.ayril(); liste(); return bilgi("Uzun süre oynamadığın için masadan kaldırıldın."); } mes = true; (async () => { try { if (!Y.S.e.f && await Y.cek()) await new Promise(q => setTimeout(q, 900)); if (benSira() && Y.S.e.f) { const E = elim(), o = okey(), L = E.filter(i => Y.tas(i) != null); if (L.length === E.length) await Y.at(L[botAt(L.map(i => Y.tas(i)), o).x]); } } catch (_) {} mes = false; })(); } }, 400);
    temiz = () => { clearInterval(t); balT.forEach(clearTimeout); ro.disconnect(); removeEventListener("pointermove", kay); removeEventListener("pointerup", birakti); removeEventListener("pointercancel", birakti); };
    const sonuc = async () => {
      if (bit9) return; bit9 = true; const S = Y.S, e = S.e, kz = e.b, ben = kz === Y.ben, D = kz >= 0 ? await Y.hepsi() : null; if (kapali || M !== Y) return;
      P.pn.querySelectorAll(":scope>.ok-h").forEach(h => { h.hidden = true; }); P.sp.classList.remove("sh"); const s = el8("div", "ok-s"), ad = kz >= 0 ? String(S.n && S.n["u" + kz] || "Oyuncu").slice(0, 24) : "", tek = dolu(S).length < 2; let bas2 = "Deste bitti", alt2 = "Bu eli kimse bitiremedi.", od = 0;
      if (kz >= 0 && tek) { bas2 = ben ? "Kazandın!" : ad + " kazandı"; alt2 = "Diğer oyuncular masadan kalktı."; if (ben && e.q > 15) od = 30; }
      else if (kz >= 0) { const o = D ? okeyTuru(D[GOSTERGE]) : -1, E = D ? elYer(S, kz).map(i => ({ i, t: D[i] })) : [], tur = D ? bitti(E.map(q => q.t), o) : 0, son = atilan(S).pop(), okA = !!(D && son && okeyMi(D[son.i], o));
        if (!tur) { bas2 = D ? "El geçersiz" : "Oyun bitti"; alt2 = D ? "Biten el kurallara uymuyor, kimse ödül almadı." : "Sonuç doğrulanamadı."; }
        else { bas2 = ben ? "Kazandın!" : ad + " kazandı"; alt2 = (tur === 2 ? "Yedi çiftle bitti" : "Seri ve gruplarla bitti") + (okA ? ", okey atarak!" : "."); const p = el8("div", "ps"); for (const g of ayir(E, o, tur === 2)) if (g.length) { const d = el8("div"); d.append(...g.map(q => tasEl(q.t, o))); p.append(d); } s.p = p; const kat = tur === 2 || okA ? 2 : 1; if (ben) od = Y.ag ? Math.max(2, Object.keys(S.at || {}).length ? new Set(atilan(S).map(q => q.s)).size : 2) * 30 * kat : 25 * kat; } }
      const al = od ? X.odul(od, Y.ag ? e.r : 0) : 0; X.bitti(); if (ben && (al || s.p)) { X.sevin(); setTimeout(() => X.konfeti(s), 60); } else X.nota(220, .3, .05, "square", .01, false);
      s.append(el8("h2", "", bas2), el8("div", "", alt2)); if (s.p) s.append(s.p); if (ben && od) s.append(el8("b", "", al ? "+" + al + " altın" : "Bugünkü ödüllerini aldın, bu el keyfineydi."));
      const r = el8("div", "alt"), yn = dg8("Yeni el", () => { if (Y.ag) { const m = Y.ad; M = null; Y.kapat(); birak(); otur(m); } else oyun(yerelMasa(X.adim)); }, "a", Y.ag); if (Y.ag) setTimeout(() => { yn.disabled = false; }, 5500); r.append(yn, dg8("Masalara dön", () => { const m = M; M = null; if (m) m.ayril(); liste(); })); s.append(r); P.pn.append(s); s.style.setProperty("--th", "auto"); s.querySelectorAll(".ok-t").forEach(q => { q.style.cssText += ";width:clamp(22px,4.6vmin,40px);height:auto;aspect-ratio:1/1.32;font-size:16px"; }); bilgi(""); };
    Y.degis = () => { if (M === Y && !bit9) ciz(); }; Y.atildi = () => { if (M !== Y || bit9) return; M = null; Y.kapat(); liste(); bilgi("Süren dolduğu için masadan kaldırıldın."); }; ciz(); if (!Y.ag) Y.basla(); };

  if (masa && MASALAR.includes(masa)) otur(masa); else liste();
  return { kapa, get M() { return M; } };
};
