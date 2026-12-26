// Ortak Oyunlar: tüm oyunların tek giriş sayfası. Yeni oyun eklemek için OYUNLAR listesine bir satır yeter.
export const html = `<div class="og" id="og"></div>`;
export const max = "960px";
const CSS = `.og h1{font:500 1.9rem var(--serif);margin:0 0 4px;color:var(--forest)}.og>p{margin:0 0 22px;color:var(--sage);line-height:1.5}
.og-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}
.og-k{position:relative;display:flex;flex-direction:column;text-decoration:none;color:var(--ink);background:var(--paper);border:1.5px solid rgba(125,155,132,.35);border-radius:20px;overflow:hidden;transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s}
.og-k:active{scale:.98}@media(hover:hover){.og-k:hover{transform:translateY(-4px);box-shadow:0 14px 30px -14px rgba(29,58,47,.45)}}
.og-k canvas,.og-k>img{display:block;width:100%;aspect-ratio:9/4;height:auto;object-fit:cover;image-rendering:pixelated;background:#cfe6b6}
.og-k canvas{object-fit:fill}.og-k>img{image-rendering:auto}
.og-y{position:absolute;top:10px;left:10px;background:var(--mor,#6c3df4);color:#fff;font:800 11px Manrope,system-ui;letter-spacing:.06em;padding:4px 9px;border-radius:99px;text-transform:uppercase}
.og-i{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px;flex:1}.og-i b{font:500 1.25rem var(--serif);color:var(--forest)}.og-i p{margin:0;font-size:.9rem;line-height:1.45;color:var(--ink);opacity:.85;flex:1}
.og-e{display:flex;gap:6px;flex-wrap:wrap}.og-e span{font-size:.72rem;font-weight:700;padding:3px 9px;border-radius:99px;background:rgba(125,155,132,.22);color:var(--forest)}
.og-s{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px}.og-s em{font-style:normal;font-size:.82rem;font-weight:700;color:var(--forest)}.og-s i{font-style:normal;background:var(--mor,#6c3df4);color:#fff;font-weight:800;font-size:.85rem;padding:9px 18px;border-radius:99px}
.og-b{border:2px dashed rgba(125,155,132,.5);border-radius:20px;display:grid;place-items:center;min-height:200px;text-align:center;padding:20px;color:var(--sage);font-weight:700;line-height:1.5}`;
const R = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h); };
const RESIM = {
  bahce: c => { R(c, "#f3ecdf", 0, 0, 64, 40); const k = ["#6c3df4", "#e0584f", "#2f8f6b", "#3f6fb5", "#e8a33d", "#d96aa8"]; for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) { const on = (x * 3 + y * 5) % 7 < 4; R(c, on ? k[(x + y * 2) % 6] : "#e6dcc8", 6 + x * 6, 4 + y * 8, 5, 7); if (on) R(c, "#ffffff55", 6 + x * 6, 4 + y * 8, 5, 1); } }
};
const OYUNLAR = [
  { id: "mahalle", ad: "Salvea Mahallesi", rota: "#/mahalle", yeni: 1, foto: "wiki/kart-mahalle.webp", acik: "Pikselli köyde komşularınla buluş; saklambaç oyna, balık tut, evini kur.", etiket: ["Çevrimiçi", "Aynı okul", "Hikâyeli"], durum: uid => { try { const k = JSON.parse(localStorage.getItem("mh_k_" + uid)); if (!k) return "Henüz başlamadın"; return k.fener ? "Fener yandı ✦" : "✦ Kıvılcım " + (k.kiv || []).reduce((a, b) => a + b, 0) + "/3"; } catch (_) { return "Henüz başlamadın"; } } },
  { id: "bahce", ad: "Salvea Bahçesi", rota: "#/bahce", acik: "Blokları yerleştir, bilgi tohumları topla ve bahçeni büyüt. Süre yok, acele yok.", etiket: ["Bulmaca", "Tek kişilik"], durum: uid => { try { const r = +localStorage.getItem("bahce_rekor_" + uid) || 0; return r ? "Rekorun: " + r + " puan" : "Henüz oynamadın"; } catch (_) { return "Henüz oynamadın"; } } },
  { id: "rehber", ad: "Mahalle Rehberi", rota: "#/wiki", foto: "wiki/kart-rehber.webp", dugme: "Oku", acik: "Saklambaç nasıl oynanır, altın nasıl kazanılır, ev nasıl alınır? Hepsi resimli.", etiket: ["Resimli anlatım", "Aramalı"], durum: () => "17 konu" }
];
export default async function mount(ctx) {
  const kok = ctx.root.querySelector("#og"), uid = ctx.me && (ctx.me.uid || ctx.me.id) || "x";
  if (!document.getElementById("og-css")) { const s = document.createElement("style"); s.id = "og-css"; s.textContent = CSS; document.head.append(s); }
  const h1 = document.createElement("h1"); h1.textContent = "Ortak Oyunlar"; const p = document.createElement("p"); p.textContent = "Arkadaşlarınla vakit geçir, bilgini eğlenceyle pekiştir.";
  const g = document.createElement("div"); g.className = "og-g";
  for (const o of OYUNLAR) {
    const a = document.createElement("a"); a.className = "og-k"; a.href = o.rota;
    if (o.foto) { const im = document.createElement("img"); im.src = o.foto; im.alt = ""; im.width = 900; im.height = 400; im.decoding = "async"; a.append(im); }
    else { const cv = document.createElement("canvas"); cv.width = 64; cv.height = 40; RESIM[o.id](cv.getContext("2d")); a.append(cv); }
    if (o.yeni) { const y = document.createElement("span"); y.className = "og-y"; y.textContent = "Yeni"; a.append(y); }
    const i = document.createElement("div"); i.className = "og-i";
    const b = document.createElement("b"); b.textContent = o.ad; const t = document.createElement("p"); t.textContent = o.acik;
    const e = document.createElement("div"); e.className = "og-e"; o.etiket.forEach(x => { const s = document.createElement("span"); s.textContent = x; e.append(s); });
    const s = document.createElement("div"); s.className = "og-s"; const em = document.createElement("em"); em.textContent = o.durum(uid); const bt = document.createElement("i"); bt.textContent = o.dugme || "Oyna"; s.append(em, bt);
    i.append(b, t, e, s); a.append(i); g.append(a);
  }
  const yak = document.createElement("div"); yak.className = "og-b"; yak.textContent = "Yeni oyunlar yolda. Önerin varsa öğretmenine söyle!"; g.append(yak);
  kok.append(h1, p, g);
}
