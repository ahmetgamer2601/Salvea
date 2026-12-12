// Salvea Bahçesi: özgün blok bulmacası. Tek başına ya da aynı telefonda sırayla. Metinlerin hepsi sabit (kullanıcı girdisi yok).
export const html = `<div class="bh" id="bh"></div>`;
export const max = "720px";
const N = 8, SEKIL = ["1","11","111","1111","1|1","1|1|1","11|11","11|10","11|01","10|11","01|11","111|010","010|111","100|111","001|111","111|111","111|111|111","110|011","011|110"].map(s => s.split("|").flatMap((r, y) => [...r].map((c, x) => c === "1" ? [x, y] : null).filter(Boolean)));
const SORU = [
["Tanık sayısı arttıkça yardım etme olasılığının azalmasına ne denir?", "Seyirci etkisi", "Hale etkisi", "Plasebo etkisi"],
["Asch'in çizgi deneyleri en çok neyi gösterdi?", "Grup baskısıyla uymayı", "Otoriteye itaati", "Klasik koşullanmayı"],
["Milgram deneyi neyi araştırdı?", "Otoriteye itaati", "Kısa süreli belleği", "Bağlanma stillerini"],
["Damgalama (stigma) üzerine klasik çalışma kimindir?", "Erving Goffman", "Auguste Comte", "Herbert Spencer"],
["Durkheim'ın kuralsızlık durumuna verdiği ad nedir?", "Anomi", "Asimilasyon", "Difüzyon"],
["“Kendini gerçekleştiren kehanet” kavramını kim adlandırdı?", "Robert K. Merton", "Ivan Pavlov", "Jean Piaget"],
["Maslow'da ait olma ihtiyacının hemen altında hangisi var?", "Güvenlik", "Saygı", "Kendini gerçekleştirme"],
["Mukaddime'nin yazarı kimdir?", "İbn Haldun", "Farabi", "Gazali"],
["Koşulsuz buyruk (kategorik imperatif) hangi filozofundur?", "Kant", "Mill", "Hume"],
["Tanzimat Fermanı hangi yıl ilan edildi?", "1839", "1856", "1876"],
["Dîvânu Lugâti't-Türk kime aittir?", "Kaşgarlı Mahmud", "Yusuf Has Hacib", "Edip Ahmet Yükneki"],
["Yalnızca kendi görüşünü duyduğun ortama ne denir?", "Yankı odası", "Kamuoyu", "Beyin fırtınası"]];
const SOZ = ["Harika gidiyorsun!", "Her karo bir adım", "Bahçen büyüyor", "Sabır çiçek açtırır", "Çok iyi düşündün", "Vazgeçmek yok", "Birlikte daha güzel", "Sen yaparsın"];
const TUR = ["yaprak", "tohum", "cicek", "toprak"], ROZET_PUAN = 3000, ROZET_BILGI = 8;
const az = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = n => Math.floor(Math.random() * n);

export default async function mount(ctx) {
  if (!document.getElementById("bh-css")) { const l = document.createElement("link"); l.id = "bh-css"; l.rel = "stylesheet"; l.href = "bahce.css?v=3"; document.head.append(l); }
  const kok = ctx.$("bh"), uid = ctx.me.uid, oku = k => { try { return +localStorage.getItem(k) || 0; } catch (_) { return 0; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  let S, hayalet = null, ac = null;
  const sessiz = () => { try { return localStorage.getItem("bahce_ses") === "0"; } catch (_) { return false; } };
  const ctxA = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; };
  const nota = (hz, t = 0, guc = .12, sure = .35) => { [[1, 1], [3.9, .18]].forEach(([kat, g2]) => { const o = ac.createOscillator(), g = ac.createGain(), b = ac.currentTime + t; o.frequency.value = hz * kat; g.gain.setValueAtTime(.0001, b); g.gain.exponentialRampToValueAtTime(guc * g2, b + .008); g.gain.exponentialRampToValueAtTime(.0001, b + sure / kat); o.connect(g).connect(ac.destination); o.start(b); o.stop(b + sure + .05); }); };
  const PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const ses = (tur, n = 0) => { if (sessiz()) return; try { ctxA();
    if (tur === "al") nota(880, 0, .05, .12);
    else if (tur === "koy") { nota(196, 0, .16, .18); nota(392, .02, .07, .15); }
    else if (tur === "sil") { for (let i = 0; i < 4 + n; i++) nota(PENTA[Math.min(8, i + n)], i * .055, .1, .5); const L = ac.sampleRate * .35, buf = ac.createBuffer(1, L, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / L); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = "bandpass"; f.frequency.setValueAtTime(600, ac.currentTime); f.frequency.exponentialRampToValueAtTime(5000, ac.currentTime + .35); g.gain.value = .07; s.connect(f).connect(g).connect(ac.destination); s.start(); }
    else if (tur === "seviye") [523, 659, 784, 1047, 784, 1319].forEach((h, i) => nota(h, i * .09, .12, .55));
    else if (tur === "bitti") [659, 523, 440, 330].forEach((h, i) => nota(h, i * .16, .1, .5));
  } catch (_) {} };
  let zm = 0, vurus = 0;
  const muzikKapali = () => { try { return localStorage.getItem("bahce_muzik") === "0"; } catch (_) { return false; } };
  const muzikDur = () => { clearInterval(zm); zm = 0; };
  const muzikBasla = () => { if (zm || muzikKapali()) return; try { ctxA(); } catch (_) { return; }
    const AKOR = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]];
    zm = setInterval(() => { if (document.hidden) return; if (!kok.isConnected) return muzikDur(); const a = AKOR[Math.floor(vurus / 8) % 4]; if (vurus % 8 === 0) a.forEach(h => nota(h / 2, 0, .025, 3)); if (vurus % 2 === 0 || Math.random() < .35) nota(a[[0, 1, 2, 1][vurus % 4]] * (Math.random() < .25 ? 4 : 2), 0, .022, .9); vurus++; }, 380); };
  function konfeti(n = 40) { if (az() || document.querySelectorAll(".bh-konfeti").length > 50) return; for (let i = 0; i < n; i++) { const s = el("i", "bh-konfeti"); s.style.cssText = `left:${rnd(100)}vw;background:${["#e5739d", "#f0b43c", "#5bbf8a", "#8d6bff", "#4ab3f4"][i % 5]}`; kok.append(s); s.animate([{ transform: "translateY(0) rotate(0)", opacity: 1 }, { transform: `translate(${rnd(120) - 60}px,105vh) rotate(${rnd(900)}deg)`, opacity: .7 }], { duration: 1300 + rnd(900), delay: rnd(250), easing: "ease-in", fill: "backwards" }).onfinish = () => s.remove(); } }
  const temizleHayalet = () => { hayalet?.remove(); hayalet = null; };
  ctx.leave(() => { muzikDur(); temizleHayalet(); ac?.close(); });
  const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
  const dugme = (m, f, c = "bh-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };

  function giris() {
    muzikDur();
    const hero = el("div", "bh-hero"); hero.append(...["yaprak", "cicek", "tohum", "toprak"].map((t, i) => { const k = el("i", "dolu " + t); k.style.animationDelay = i * -.6 + "s"; return k; }));
    const nasil = el("ol", "bh-nasil"); [["Yerleştir", "Alttaki parçaları sürükle, tahtaya bırak."], ["Çiçek açtır", "Satır ya da sütunu doldur; üst üste yaparsan seri puanı gelir."], ["Bilgi tohumu", "Altın karoyu temizle, soruyu bil, çevresi açılsın."], ["Zorlaşır", "Her 300 puanda seviye atlarsın: parçalar büyür, taşlar çıkar."]].forEach(([b, a]) => { const li = el("li"); li.append(el("b", "", b), el("span", "", a)); nasil.append(li); });
    const s = el("div", "bh-mod"), coklu = el("div", "bh-coklu"); coklu.append(...[2, 3, 4].map(n => dugme(n + " kişi", () => basla(n), "bh-btn ikinci"))); s.append(dugme("Tek başıma oyna", () => basla(1)), el("p", "bh-not", "Yan yana, sırayla:"), coklu);
    kok.replaceChildren(hero, el("h1", "", "Salvea Bahçesi"), el("p", "", "Bahçeyi karo karo büyüt. Süre yok, acele yok."), nasil, s, el("p", "bh-not", `Rekorun: ${oku("bahce_rekor_" + uid)}. Usta Bahçıvan rozeti: tek başına bir oyunda ${ROZET_PUAN} puan ve ${ROZET_BILGI} doğru bilgi tohumu.`));
  }
  function parca(tohum) { const L = S.sev, kolay = [0, 1, 2, 4, 6, 7, 8, 9, 10], zor = [3, 5, 11, 12, 13, 14, 15, 16, 17, 18]; const h = SEKIL[Math.random() < Math.min(.65, .1 + L * .08) ? zor[rnd(zor.length)] : kolay[rnd(kolay.length)]]; return { h, t: TUR[rnd(4)], b: tohum ? rnd(h.length) : -1 }; }
  const sigar = (p, x, y) => p.h.every(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < N && y + b < N && !S.g[(y + b) * N + x + a]);
  const yeriVar = p => S.g.some((_, i) => sigar(p, i % N, Math.floor(i / N)));
  function dagit() { let dene = 0; do { S.el = [0, 1, 2].map(() => parca(++S.sayac % 5 === 0)); } while (!S.el.some(yeriVar) && ++dene < Math.max(1, 6 - S.sev)); }

  function basla(kisi) {
    S = { eski: oku("bahce_rekor_" + uid), sira2: 0, sev: 1, g: Array(N * N).fill(null), puan: 0, seri: 0, bilgi: 0, kisi, sira: 0, sec: -1, sayac: 0, kilit: false, soru: rnd(SORU.length) };
    const ust = el("div", "bh-ust"); S.pEl = el("strong", "", "0"); S.bEl = el("span", "bh-bilgi"); const sb = dugme(sessiz() ? "Ses kapalı" : "Ses açık", () => { yaz("bahce_ses", sessiz() ? "1" : "0"); sb.textContent = sessiz() ? "Ses kapalı" : "Ses açık"; }, "bh-cik"); ust.append(dugme("Çık", giris, "bh-cik"), S.pEl, S.bEl, sb); S.cubuk = el("div", "bh-sev"); S.dolgu = el("i"); S.sEl = el("span"); S.cubuk.append(S.dolgu, S.sEl);
    S.durum = el("p", "bh-durum"); S.durum.setAttribute("aria-live", "polite");
    S.tahta = el("div", "bh-tahta"); S.kare = S.g.map((_, i) => { const k = dugme("", () => { if (S.sec >= 0) koy(S.sec, i % N, Math.floor(i / N)); }, "bh-kare"); k.setAttribute("aria-label", `Satır ${Math.floor(i / N) + 1}, sütun ${i % N + 1}`); return k; }); S.tahta.append(...S.kare);
    S.raf = el("div", "bh-raf"); const alt = el("div", "bh-alt"), mb = dugme(muzikKapali() ? "Müzik kapalı" : "Müzik açık", () => { yaz("bahce_muzik", muzikKapali() ? "1" : "0"); muzikKapali() ? muzikDur() : muzikBasla(); mb.textContent = muzikKapali() ? "Müzik kapalı" : "Müzik açık"; }, "bh-cik"); S.rEl = el("b"); alt.append(S.rEl, mb); kok.replaceChildren(ust, S.cubuk, S.durum, S.tahta, S.raf, alt); dagit(); ciz(); muzikBasla();
  }
  function ciz() {
    S.kare.forEach((k, i) => { const d = S.g[i]; k.className = "bh-kare" + (d ? " dolu " + d.t + (d.b ? " bilgi" : "") : ""); });
    const rekor = oku("bahce_rekor_" + uid); if (S.kisi === 1 && S.puan > rekor) { yaz("bahce_rekor_" + uid, S.puan); if (S.eski && !S.kutlandi) { S.kutlandi = true; ucan("Yeni rekor!", "Kendini geçtin"); konfeti(); } } S.rEl.textContent = "Rekorun: " + Math.max(rekor, S.kisi === 1 ? S.puan : 0); S.pEl.textContent = S.puan; S.sEl.textContent = "Seviye " + S.sev; S.dolgu.style.transform = `scaleX(${(S.puan % 300) / 300})`; S.bEl.textContent = "Bilgi " + S.bilgi;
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
    let son = "", raf = 0, olay = null; ses("al");
    const boya = () => { S.kare.forEach(k => { k.classList.remove("parlar"); if (k.classList.contains("golge")) k.classList.remove("golge", "dolu", p.t); }); if (!yer) return; const ek = p.h.map(([a, b]) => (yer[1] + b) * N + yer[0] + a); ek.forEach(k => S.kare[k].classList.add("golge", "dolu", p.t)); hatlar(k => S.g[k] || ek.includes(k)).flat().forEach(k => S.kare[k].classList.add("parlar")); };
    const ciz2 = () => { raf = 0; const v = olay; if (!tasindi && Math.hypot(v.clientX - x0, v.clientY - y0) < 8) return; tasindi = true;
      const r = S.kare[0].getBoundingClientRect(), c = S.kare[1].getBoundingClientRect().left - r.left, w = Math.max(...p.h.map(q => q[0])) + 1, h = Math.max(...p.h.map(q => q[1])) + 1;
      if (!hayalet) { hayalet = sekil(p); hayalet.classList.add("hayalet"); hayalet.style.setProperty("--boy", c - 3 + "px"); document.body.append(hayalet); }
      const sol = v.clientX - w * c / 2, ust = v.clientY - (v.pointerType === "touch" ? h * c + 30 : h * c / 2);
      hayalet.style.transform = `translate(${sol}px,${ust}px)`;
      const fx = (sol - r.left) / c, fy = (ust - r.top) / c; let en = 1.2; yer = null;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const gx = Math.round(fx) + dx, gy = Math.round(fy) + dy, u = Math.hypot(gx - fx, gy - fy); if (u < en && sigar(p, gx, gy)) { en = u; yer = [gx, gy]; } } if (son !== String(yer)) { son = String(yer); boya(); }
    };
    const git = v => { if (v.pointerId !== id) return; olay = v; if (!raf) raf = requestAnimationFrame(ciz2); };
    const bit = v => {
      if (v.pointerId !== id) return; if (raf) { cancelAnimationFrame(raf); ciz2(); } removeEventListener("pointermove", git); removeEventListener("pointerup", bit); removeEventListener("pointercancel", bit); temizleHayalet();
      if (v.type === "pointercancel") { yer = null; boya(); return; }
      if (!tasindi) { S.sec = S.sec === n ? -1 : n; ciz(); } else if (yer) koy(n, ...yer); else boya();
    };
    addEventListener("pointermove", git); addEventListener("pointerup", bit); addEventListener("pointercancel", bit);
  }
  function koy(n, x, y) {
    const p = S.el[n]; if (S.kilit || !p || !sigar(p, x, y)) return;
    p.h.forEach(([a, b], i) => { S.g[(y + b) * N + x + a] = { t: p.t, b: i === p.b }; });
    S.el[n] = null; S.sec = -1; S.puan += p.h.length;
    const hat = hatlar(k => S.g[k]), sil = new Set(hat.flat()), tohum = [...sil].find(k => S.g[k].b), once = S.puan - p.h.length;
    if (hat.length) { S.seri++; S.puan += 15 * hat.length * hat.length + 5 * (S.seri - 1); ses("sil", Math.min(4, hat.length + S.seri - 2)); navigator.vibrate?.(25); } else { S.seri = 0; ses("koy"); }
    ciz(); S.kilit = true;
    if (!az()) p.h.forEach(([a, b]) => S.kare[(y + b) * N + x + a].classList.add("kondu"));
    let i = 0; sil.forEach(k => { S.kare[k].classList.add("acti"); if (i++ % 2 === 0) sacil(k); S.g[k] = null; });
    if (hat.length) { ucan(`+${S.puan - once}`, S.seri > 1 ? S.seri + " seri! " + SOZ[rnd(SOZ.length)] : SOZ[rnd(SOZ.length)]); if (hat.length > 1 && !az()) S.tahta.animate([{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], 280); }
    if (hat.length > 1) konfeti(); else if (!hat.length && ++S.sira2 % 6 === 0) ucan("", SOZ[rnd(SOZ.length)]);
    setTimeout(() => { if (!kok.isConnected) return; S.kilit = false; if (tohum != null) sor(tohum); else sonraki(); }, sil.size && !az() ? 460 : 60);
  }
  function hatlar(dolu) { const L = []; for (let i = 0; i < N; i++) [[...Array(N)].map((_, j) => i * N + j), [...Array(N)].map((_, j) => j * N + i)].forEach(h => { if (h.every(dolu)) L.push(h); }); return L; }
  function sacil(k) {
    if (az() || document.querySelectorAll(".bh-yaprakcik").length > 36) return;
    const r = S.kare[k].getBoundingClientRect();
    for (let i = 0; i < 2; i++) { const s = el("i", "bh-yaprakcik"); s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${["#e5739d", "#f0b43c", "#5bbf8a", "#8d6bff"][rnd(4)]}`; kok.append(s); s.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${rnd(140) - 70}px,${rnd(120) - 30}px) rotate(${rnd(540)}deg) scale(.3)`, opacity: 0 }], { duration: 750, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => s.remove(); }
  }
  function ucan(a, b) { const u = el("div", "bh-ucan"); u.append(el("strong", "", a), el("span", "", b)); kok.append(u); setTimeout(() => u.remove(), 900); }
  function sor(m) {
    const q = SORU[S.soru++ % SORU.length], p = el("div", "bh-perde"), k = el("div", "bh-kart"), oyun = S; S.kilit = true;
    const sik = q.slice(1).map((t, i) => ({ t, ok: !i })).sort(() => Math.random() - .5);
    k.append(el("h2", "", q[0]), ...sik.map(s => dugme(s.t, function () {
      k.querySelectorAll("button").forEach(b => { b.disabled = true; }); this.classList.add(s.ok ? "dogru" : "yanlis");
      if (s.ok) { oyun.bilgi++; oyun.puan += 50; const mx = m % N, my = Math.floor(m / N); oyun.g.forEach((_, i) => { if (Math.abs(i % N - mx) < 2 && Math.abs(Math.floor(i / N) - my) < 2) oyun.g[i] = null; }); ses("seviye"); konfeti(); }
      k.append(el("p", "", s.ok ? "Doğru! Tohum açtı, çevresi temizlendi. +50" : "Doğrusu: " + q[1]), dugme("Devam et", () => { p.remove(); oyun.kilit = false; sonraki(); }));
    }, "bh-sik")));
    p.setAttribute("role", "dialog"); p.append(k); kok.append(p);
  }
  function sonraki() {
    if (S.el.every(x => !x)) dagit(); S.sira = (S.sira + 1) % S.kisi;
    const sev = 1 + Math.floor(S.puan / 300);
    if (sev > S.sev) { S.sev = sev; ses("seviye"); konfeti(); ucan("Seviye " + sev, sev >= 3 ? "Taş çıktı!" : "Parçalar büyüyor"); if (sev >= 3) { const bos = S.g.map((v, i) => v ? -1 : i).filter(i => i >= 0); for (let i = 0; i < Math.min(sev - 2, 4) && bos.length > 20; i++) S.g[bos.splice(rnd(bos.length), 1)[0]] = { t: "tas" }; } }
    ciz();
    if (S.kisi === 1 && S.puan >= ROZET_PUAN && S.bilgi >= ROZET_BILGI && !oku("bahce_rozet_" + uid)) { yaz("bahce_rozet_" + uid, 1); if (ctx.me.role === "student") import("../rozetler.js").then(m => m.rozetTara(ctx.me)).catch(() => {}); }
    if (!S.el.some(p => p && yeriVar(p))) bitir();
  }
  function bitir() {
    S.kilit = true; const eski = S.eski; muzikDur(); if (S.kisi === 1 && S.puan > eski) konfeti();
    ses("bitti"); const p = el("div", "bh-perde"), k = el("div", "bh-kart");
    k.append(el("h2", "", S.kisi > 1 ? "Bahçeyi birlikte büyüttünüz" : S.puan > eski ? "Yeni rekor!" : "Bahçe doldu"), el("p", "", `${S.puan} puan, ${S.bilgi} bilgi tohumu.`), dugme("Yeniden oyna", () => basla(S.kisi)), dugme("Menü", giris, "bh-btn ikinci")); p.append(k); kok.append(p);
  }
  giris();
}
