// 32. Koltuk: ses motoru (gerilim müziği + efekt) ve 1. bölüm bilmeceleri
let ac, ana, muzik = [], nabiz = 0, hiz = 1100;
let kapali = false; try { kapali = localStorage.getItem("kl_ses") === "0"; } catch (_) {}
const hazirla = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); ana = ac.createGain(); ana.gain.value = kapali ? 0 : 1; ana.connect(ac.destination); } ac.resume(); };
export const bip = (f, s = .12, g = .06, tip = "sine", son) => { try { hazirla(); const o = ac.createOscillator(), k = ac.createGain(), t = ac.currentTime; o.type = tip; o.frequency.setValueAtTime(f, t); if (son) o.frequency.exponentialRampToValueAtTime(son, t + s); k.gain.setValueAtTime(g, t); k.gain.exponentialRampToValueAtTime(.001, t + s); o.connect(k).connect(ana); o.start(); o.stop(t + s); } catch (_) {} };
const vur = () => { bip(62, .18, .3, "sine", 38); setTimeout(() => bip(55, .16, .18, "sine", 35), 190); if (Math.random() < .2) bip(1180, 1.4, .015, "triangle", 880); nabiz = setTimeout(vur, hiz); };
export const MUZIK = {
  basla() { try { hazirla(); this.dur(); const f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); f.type = "lowpass"; f.frequency.value = 260; g.gain.value = .05; l.frequency.value = .09; lg.gain.value = 140; l.connect(lg).connect(f.frequency); f.connect(g).connect(ana);
    muzik = [55, 55.7, 82.4].map(h => { const o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = h; o.connect(f); o.start(); return o; }); l.start(); muzik.push(l); vur(); } catch (_) {} },
  dur() { muzik.forEach(o => { try { o.stop(); } catch (_) {} }); muzik = []; clearTimeout(nabiz); hiz = 1100; },
  gerilim(artir) { hiz = artir ? Math.max(520, hiz - 140) : 1100; },
  sessiz() { kapali = !kapali; if (ana) ana.gain.value = kapali ? 0 : 1; try { localStorage.setItem("kl_ses", kapali ? "0" : "1"); } catch (_) {} return kapali; },
  get kapali() { return kapali; }
};
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c) => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const yanlis = (kutu, yazi, m) => { yazi.textContent = m; yazi.classList.add("kotu"); MUZIK.gerilim(true); bip(180, .5, .16, "square", 60); kutu.classList.remove("titre"); void kutu.offsetWidth; kutu.classList.add("titre"); };
const dogru = (yazi, m, bitti) => { yazi.textContent = m; yazi.className = "bm-not iyi"; MUZIK.gerilim(false); setTimeout(bitti, 1100); };
const ipucu = m => btn("İpucu", e => { e.target.replaceWith(el("p", "bm-ipucu", m)); bip(900, .2); }, "bm-link");

export const BULMACA = {
  kilit(a, bitti) { const k = el("div", "bm"), L = el("ul", "bm-izler"), D = el("div", "bm-kilit"), not = el("p", "bm-not", "Üç rakamlı kodu ipuçlarından çıkar."), R = [0, 0, 0];
    [["682", "1 rakam doğru, yeri de doğru"], ["614", "2 rakam doğru, yalnız biri yerinde"], ["206", "1 rakam doğru, yeri yanlış"], ["738", "Hiçbiri yok"], ["780", "Hiçbiri yok"], ["041", "2 rakam doğru, ikisi de yanlış yerde"]].forEach(([s, m]) => { const li = el("li"); li.append(el("b", "", s), el("span", "", m)); L.append(li); });
    R.forEach((_, i) => { const s = el("div", "bm-carki"), n = el("output", "", "0"), don = y => () => { R[i] = (R[i] + y + 10) % 10; n.textContent = R[i]; bip(1500, .03, .05, "square"); }; const u = btn("▲", don(1)), d = btn("▼", don(-1)); u.setAttribute("aria-label", "Artır"); d.setAttribute("aria-label", "Azalt"); s.append(u, n, d); D.append(s); });
    const ac_ = btn("Kilidi aç", () => { if (R.join("") !== "412") return yanlis(k, not, "Kilit direndi. İpuçlarını yeniden oku."); ac_.disabled = true; bip(523, .6, .1, "triangle", 1046); dogru(not, "Kilit açıldı. 412… Bu sayıyı unutma.", bitti); }, "bm-ana");
    k.append(L, D, not, ac_, ipucu("Önce hiç olmayan rakamları ele: 7, 3, 8 ve 0.")); a.append(k); },
  hat(a, bitti) { const k = el("div", "bm"), L = el("div", "bm-lambalar"), S = el("div", "bm-salter"), not = el("p", "bm-not", "Beş lambanın hepsini aynı anda yak. Her şalter birkaç lambayı birden değiştirir."), M = [3, 14, 20, 25, 8], H = ["A", "B", "C", "D", "E"]; let d = 0, kilit = false;
    for (let i = 0; i < 5; i++) L.append(el("i"));
    const ciz = () => [...L.children].forEach((x, i) => x.classList.toggle("yan", !!(d >> i & 1)));
    M.forEach((m, j) => { const b = btn(H[j], () => { if (kilit) return; d ^= m; b.classList.toggle("acik"); bip(110 + j * 40, .12, .15, "square"); ciz(); if (d === 31) { kilit = true; bip(220, .9, .12, "sawtooth", 880); dogru(not, "Hat canlandı. Ucu planlarda olmayan bir odaya gidiyor.", bitti); } }); S.append(b); });
    k.append(L, S, not, btn("Sıfırla", () => { if (kilit) return; d = 0; [...S.children].forEach(b => b.classList.remove("acik")); ciz(); }, "bm-link"), ipucu("Aynı şaltere iki kez basmak hiçbir şeyi değiştirmez. E tek lambayı yönetir.")); a.append(k); },
  fisilti(a, bitti) { const ABC = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", ASIL = "HERKES SÖYLER, SAHİBİ EN AZ KULLANIR.", kaydir = n => [...ASIL].map(h => { const i = ABC.indexOf(h); return i < 0 ? h : ABC[(i + n + 29) % 29]; }).join("");
    const k = el("div", "bm"), M = el("p", "bm-mesaj", kaydir(4)), not = el("p", "bm-not", "Anahtar: sahipsiz koltuk sayısı + bu bölümdeki görev sayısı."), C = el("div", "bm-cevap"), T = el("div", "bm-tus"); let n = 0;
    const cevir = y => () => { n = (n + y + 29) % 29; g.textContent = n; M.textContent = kaydir(4 - n); bip(700 + n * 20, .05, .05, "triangle"); const ok = n === 4; M.classList.toggle("net", ok); C.hidden = !ok; if (ok) not.textContent = "Ses netleşti. Şimdi bilmeceyi cevapla."; };
    const g = el("output", "", "0"), eksi = btn("−", cevir(-1)), arti = btn("+", cevir(1)); eksi.setAttribute("aria-label", "Geri"); arti.setAttribute("aria-label", "İleri"); T.append(eksi, g, arti);
    ["GÖLGE", "SIR", "AD", "SES"].forEach(x => C.append(btn(x, e => { if (x !== "AD") return yanlis(k, not, "Parazit arttı. Bir daha düşün: senin ama başkaları kullanıyor."); e.target.classList.add("acik"); [...C.children].forEach(b => b.disabled = true); bip(659, .8, .1, "triangle", 1318); dogru(not, "“Adım…” dedi ses. “Adımı kimse söylemiyor.”", bitti); })));
    C.hidden = true; k.append(M, T, not, C); a.append(k); }
};
