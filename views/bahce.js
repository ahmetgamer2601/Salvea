// Salvea Bahçesi: özgün blok bulmacası. Tek başına ya da aynı telefonda sırayla. Metinlerin hepsi sabit (kullanıcı girdisi yok).
export const html = `<div class="bh" id="bh"></div>`;
export const max = "720px";
const N = 8, SEKIL = ["1","11","111","1111","1|1","1|1|1","11|11","11|10","11|01","10|11","01|11","111|010","010|111","100|111","001|111","111|111","111|111|111","110|011","011|110"].map(s => s.split("|").flatMap((r, y) => [...r].map((c, x) => c === "1" ? [x, y] : null).filter(Boolean)));
const SORU = [
["Yeni gelen biri tek başına oturuyor. İlk adım ne olabilir?", "Selam verip yanına davet etmek", "Alışmasını uzaktan beklemek", "Arkasından konuşmak"],
["Grup sohbetinde biriyle alay ediliyor. En doğrusu?", "Destek olup bir yetişkine haber vermek", "Gülüp geçmek", "Ekran görüntüsünü yaymak"],
["Empati ne demektir?", "Karşındakinin hissini anlamaya çalışmak", "Herkesle aynı fikirde olmak", "Sorunu yok saymak"],
["Sosyoloji neyi inceler?", "Toplumu ve toplumsal ilişkileri", "Yer kabuğunu", "Hücreleri"],
["“Düşünüyorum, öyleyse varım” kime aittir?", "Descartes", "Aristoteles", "Kant"],
["Kutadgu Bilig'i kim yazdı?", "Yusuf Has Hacib", "Kaşgarlı Mahmud", "Ali Şir Nevai"],
["Grup ödevinde biri hiç konuşamıyor. Ne yaparsın?", "Fikrini sorup sırayı ona veririm", "Onun yerine karar veririm", "Adını listeden çıkarırım"],
["Ön yargı nedir?", "Tanımadan hüküm vermek", "Kanıtla karar vermek", "Soru sormak"],
["Fotosentez hangi gazı kullanır?", "Karbondioksit", "Azot", "Helyum"],
["Lozan Antlaşması hangi yıl imzalandı?", "1923", "1919", "1938"]];
const TUR = ["yaprak", "tohum", "cicek", "toprak"], ROZET_PUAN = 3000, ROZET_BILGI = 8;
const az = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = n => Math.floor(Math.random() * n);

export default async function mount(ctx) {
  if (!document.getElementById("bh-css")) { const l = document.createElement("link"); l.id = "bh-css"; l.rel = "stylesheet"; l.href = "bahce.css?v=1"; document.head.append(l); }
  const kok = ctx.$("bh"), uid = ctx.me.uid, oku = k => { try { return +localStorage.getItem(k) || 0; } catch (_) { return 0; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  let S, hayalet = null, ac = null;
  const ses = f => { try { if (localStorage.getItem("salvion_ses") === "kapali") return; ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); f.forEach((h, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .07; o.frequency.value = h; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2); }); } catch (_) {} };
  const temizleHayalet = () => { hayalet?.remove(); hayalet = null; };
  ctx.leave(() => { temizleHayalet(); ac?.close(); });
  const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
  const dugme = (m, f, c = "bh-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };

  function giris() {
    kok.replaceChildren(el("h1", "", "Salvea Bahçesi"), el("p", "", "Karoları yerleştir, sıraları doldur, bahçeyi çiçeklendir. Altın bilgi tohumunu temizlersen soru çıkar."));
    const s = el("div", "bh-mod"); s.append(dugme("Tek başıma", () => basla(1)), ...[2, 3, 4].map(n => dugme(n + " kişi, yan yana", () => basla(n), "bh-btn ikinci")));
    kok.append(s, el("p", "bh-not", `Rekorun: ${oku("bahce_rekor_" + uid)}. Usta Bahçıvan rozeti: tek başına bir oyunda ${ROZET_PUAN} puan ve ${ROZET_BILGI} doğru bilgi tohumu.`));
  }
  function parca(tohum) { const h = SEKIL[rnd(SEKIL.length)]; return { h, t: TUR[rnd(4)], b: tohum ? rnd(h.length) : -1 }; }
  const sigar = (p, x, y) => p.h.every(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < N && y + b < N && !S.g[(y + b) * N + x + a]);
  const yeriVar = p => S.g.some((_, i) => sigar(p, i % N, Math.floor(i / N)));
  function dagit() { let dene = 0; do { S.el = [0, 1, 2].map(() => parca(++S.sayac % 5 === 0)); } while (!S.el.some(yeriVar) && ++dene < 4); }

  function basla(kisi) {
    S = { g: Array(N * N).fill(null), puan: 0, seri: 0, bilgi: 0, kisi, sira: 0, sec: -1, sayac: 0, kilit: false, soru: rnd(SORU.length) };
    const ust = el("div", "bh-ust"); S.pEl = el("strong", "", "0"); S.bEl = el("span", "bh-bilgi"); ust.append(dugme("Çık", giris, "bh-cik"), S.pEl, S.bEl);
    S.durum = el("p", "bh-durum"); S.durum.setAttribute("aria-live", "polite");
    S.tahta = el("div", "bh-tahta"); S.kare = S.g.map((_, i) => { const k = dugme("", () => { if (S.sec >= 0) koy(S.sec, i % N, Math.floor(i / N)); }, "bh-kare"); k.setAttribute("aria-label", `Satır ${Math.floor(i / N) + 1}, sütun ${i % N + 1}`); return k; }); S.tahta.append(...S.kare);
    S.raf = el("div", "bh-raf"); kok.replaceChildren(ust, S.durum, S.tahta, S.raf); dagit(); ciz();
  }
  function ciz() {
    S.kare.forEach((k, i) => { const d = S.g[i]; k.className = "bh-kare" + (d ? " dolu " + d.t + (d.b ? " bilgi" : "") : ""); });
    S.pEl.textContent = S.puan; S.bEl.textContent = "Bilgi " + S.bilgi;
    S.durum.textContent = S.kisi > 1 ? `Sıra ${S.sira + 1}. oyuncuda. Bahçe ortak.` : S.seri > 1 ? `${S.seri} seri! Puan katlanıyor.` : "Bir parçayı sürükle ya da seçip kareye dokun.";
    S.raf.replaceChildren(...S.el.map((p, n) => {
      const b = el("button", "bh-parca" + (S.sec === n ? " secili" : "") + (p && !yeriVar(p) ? " sigmaz" : "")); b.type = "button"; if (!p) { b.disabled = true; return b; }
      b.setAttribute("aria-label", `Parça ${n + 1}, ${p.h.length} karo`); b.append(sekil(p)); b.onpointerdown = e => surukle(e, n); b.onclick = e => { if (!e.detail) { S.sec = n; ciz(); } }; return b;
    }));
  }
  function sekil(p) { const s = el("span", "bh-sekil"); s.style.setProperty("--w", Math.max(...p.h.map(c => c[0])) + 1); p.h.forEach(([x, y], i) => { const k = el("i", "dolu " + p.t + (i === p.b ? " bilgi" : "")); k.style.gridArea = `${y + 1}/${x + 1}`; s.append(k); }); return s; }
  function surukle(e, n) {
    if (S.kilit || hayalet) return; e.preventDefault();
    const p = S.el[n], x0 = e.clientX, y0 = e.clientY, id = e.pointerId; let yer = null, tasindi = false;
    const boya = () => { S.kare.forEach(k => k.classList.remove("iz")); if (yer) p.h.forEach(([a, b]) => S.kare[(yer[1] + b) * N + yer[0] + a].classList.add("iz")); };
    const git = v => {
      if (v.pointerId !== id) return; if (!tasindi && Math.hypot(v.clientX - x0, v.clientY - y0) < 8) return; tasindi = true;
      const r = S.tahta.getBoundingClientRect(), c = r.width / N, w = Math.max(...p.h.map(q => q[0])) + 1, h = Math.max(...p.h.map(q => q[1])) + 1;
      if (!hayalet) { hayalet = sekil(p); hayalet.classList.add("hayalet"); hayalet.style.setProperty("--k", c - 3 + "px"); document.body.append(hayalet); }
      const sol = v.clientX - w * c / 2, ust = v.clientY - h * c - (v.pointerType === "touch" ? 40 : -h * c / 2);
      hayalet.style.transform = `translate(${sol}px,${ust}px)`;
      const gx = Math.round((sol - r.left) / c), gy = Math.round((ust - r.top) / c); yer = sigar(p, gx, gy) ? [gx, gy] : null; boya();
    };
    const bit = v => {
      if (v.pointerId !== id) return; removeEventListener("pointermove", git); removeEventListener("pointerup", bit); removeEventListener("pointercancel", bit); temizleHayalet();
      if (v.type === "pointercancel") { yer = null; boya(); return; }
      if (!tasindi) { S.sec = S.sec === n ? -1 : n; ciz(); } else if (yer) koy(n, ...yer); else boya();
    };
    addEventListener("pointermove", git); addEventListener("pointerup", bit); addEventListener("pointercancel", bit);
  }
  function koy(n, x, y) {
    const p = S.el[n]; if (S.kilit || !p || !sigar(p, x, y)) return;
    p.h.forEach(([a, b], i) => { S.g[(y + b) * N + x + a] = { t: p.t, b: i === p.b }; });
    S.el[n] = null; S.sec = -1; S.puan += p.h.length;
    const hat = []; for (let i = 0; i < N; i++) { const sat = [...Array(N)].map((_, j) => i * N + j), sut = [...Array(N)].map((_, j) => j * N + i); [sat, sut].forEach(h => { if (h.every(k => S.g[k])) hat.push(h); }); }
    const sil = new Set(hat.flat()), tohum = [...sil].find(k => S.g[k].b);
    if (hat.length) { S.seri++; S.puan += 15 * hat.length * hat.length + 5 * (S.seri - 1); ses([523, 659, 784, 1047].slice(0, 2 + hat.length)); navigator.vibrate?.(25); } else { S.seri = 0; ses([220]); }
    ciz(); S.kilit = true;
    sil.forEach(k => { S.kare[k].classList.add("acti"); S.g[k] = null; });
    setTimeout(() => { if (!kok.isConnected) return; S.kilit = false; if (tohum != null) sor(tohum); else sonraki(); }, sil.size && !az() ? 520 : 30);
  }
  function sor(m) {
    const q = SORU[S.soru++ % SORU.length], p = el("div", "bh-perde"), k = el("div", "bh-kart"), oyun = S; S.kilit = true;
    const sik = q.slice(1).map((t, i) => ({ t, ok: !i })).sort(() => Math.random() - .5);
    k.append(el("h2", "", q[0]), ...sik.map(s => dugme(s.t, function () {
      k.querySelectorAll("button").forEach(b => { b.disabled = true; }); this.classList.add(s.ok ? "dogru" : "yanlis");
      if (s.ok) { oyun.bilgi++; oyun.puan += 50; const mx = m % N, my = Math.floor(m / N); oyun.g.forEach((_, i) => { if (Math.abs(i % N - mx) < 2 && Math.abs(Math.floor(i / N) - my) < 2) oyun.g[i] = null; }); ses([659, 880, 1319]); }
      k.append(el("p", "", s.ok ? "Doğru! Tohum açtı, çevresi temizlendi. +50" : "Doğrusu: " + q[1]), dugme("Devam et", () => { p.remove(); oyun.kilit = false; sonraki(); }));
    }, "bh-sik")));
    p.setAttribute("role", "dialog"); p.append(k); kok.append(p);
  }
  function sonraki() {
    if (S.el.every(x => !x)) dagit(); S.sira = (S.sira + 1) % S.kisi; ciz();
    if (S.kisi === 1 && S.puan >= ROZET_PUAN && S.bilgi >= ROZET_BILGI && !oku("bahce_rozet_" + uid)) { yaz("bahce_rozet_" + uid, 1); if (ctx.me.role === "student") import("../rozetler.js").then(m => m.rozetTara(ctx.me)).catch(() => {}); }
    if (!S.el.some(p => p && yeriVar(p))) bitir();
  }
  function bitir() {
    S.kilit = true; const eski = oku("bahce_rekor_" + uid); if (S.kisi === 1 && S.puan > eski) yaz("bahce_rekor_" + uid, S.puan);
    const p = el("div", "bh-perde"), k = el("div", "bh-kart");
    k.append(el("h2", "", S.kisi > 1 ? "Bahçeyi birlikte büyüttünüz" : S.puan > eski ? "Yeni rekor!" : "Bahçe doldu"), el("p", "", `${S.puan} puan, ${S.bilgi} bilgi tohumu.`), dugme("Yeniden oyna", () => basla(S.kisi)), dugme("Menü", giris, "bh-btn ikinci")); p.append(k); kok.append(p);
  }
  giris();
}
