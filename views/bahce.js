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
["Yalnızca kendi görüşünü duyduğun ortama ne denir?", "Yankı odası", "Kamuoyu", "Beyin fırtınası"],
["Klasik koşullanmayı köpek deneyleriyle kim gösterdi?", "Pavlov", "Skinner", "Bandura"],
["Gözleyerek (sosyal) öğrenme kuramı kimindir?", "Bandura", "Pavlov", "Freud"],
["Bir olumlu özellikten kişinin her yönünü iyi sanmaya ne denir?", "Hale etkisi", "Seyirci etkisi", "Anomi"],
["“Sosyoloji” terimini kim ortaya attı?", "Auguste Comte", "Max Weber", "Karl Marx"],
["“Toplum Sözleşmesi” kimin eseridir?", "Rousseau", "Montesquieu", "Voltaire"],
["“Ütopya” adlı eseri kim yazdı?", "Thomas More", "Francis Bacon", "Campanella"],
["İlk yerli Türk romanı sayılan eser hangisi?", "Taaşşuk-ı Talat ve Fitnat", "İntibah", "Araba Sevdası"],
["“Safahat” kimin eseridir?", "Mehmet Akif Ersoy", "Tevfik Fikret", "Yahya Kemal"],
["Magna Carta hangi yıl imzalandı?", "1215", "1453", "1789"],
["Fransız İhtilali hangi yıl başladı?", "1789", "1776", "1848"],
["Yüzölçümü en büyük ilimiz hangisi?", "Konya", "Sivas", "Ankara"],
["Tamamı Türkiye'de olan en uzun akarsu hangisi?", "Kızılırmak", "Sakarya", "Seyhan"],
["Hücrede enerji üretimiyle öne çıkan organel hangisi?", "Mitokondri", "Ribozom", "Golgi aygıtı"],
["İki zar atınca toplamın 7 gelme olasılığı nedir?", "1/6", "1/7", "1/12"],
["İngilizcede “although” cümleye ne anlamı katar?", "Zıtlık", "Neden", "Koşul"],
["Siber zorbalığa uğrayan biri ne yapmalı?", "Kanıtı saklayıp güvendiği bir yetişkine söylemeli", "Aynı şekilde karşılık vermeli", "Tek başına katlanmalı"]];
const SOZ = ["Harika gidiyorsun!", "Her karo bir adım", "Bahçen büyüyor", "Sabır çiçek açtırır", "Çok iyi düşündün", "Vazgeçmek yok", "Birlikte daha güzel", "Sen yaparsın"];
const URUN = [["z", "bahce", "Toprak Bahçe", 0, "a"], ["z", "gunbatimi", "Gün Batımı", 600, "a"], ["z", "deniz", "Deniz Kıyısı", 1200, "a"], ["z", "gece", "Yıldızlı Gece", 25, "e"], ["z", "kiraz", "Kiraz Bahçesi", 40, "e"],
["s", "klasik", "Klasik Karo", 0, "a"], ["s", "seker", "Şeker", 800, "a"], ["s", "ahsap", "Ahşap", 1500, "a"], ["s", "kristal", "Kristal", 35, "e"], ["s", "altin", "Altın", 60, "e"]];
const IKON = {"ayar": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M10 2h4l.5 3 2 1 2.8-1.6 2 3.5L19 10v3l2.3 2.1-2 3.5-2.8-1.2-2 1.2L14 22h-4l-.5-3.4-2-1.2-2.8 1.2-2-3.5L5 13v-3L2.7 7.900l2-3.500L7.500 6l2-1zM12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z\"/></svg>", "dukkan": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M4 3h16l2 6a3 3 0 01-5 2 3 3 0 01-5 0 3 3 0 01-5 0 3 3 0 01-5-2zM5 13h14v8h-5v-5h-4v5H5z\"/></svg>", "altin": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#f0b43c\" stroke=\"#a96f0a\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"#ffd874\"/><path d=\"M12 8c3 2 3 6 0 8-3-2-3-6 0-8z\" fill=\"#c98a12\"/></svg>", "elmas": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 4h12l4 6-10 11L2 10z\" fill=\"#3fb6e8\" stroke=\"#146a98\" stroke-width=\"1.6\"/><path d=\"M6 4l3 6h6l3-6M2 10h20M9 10l3 11 3-11\" stroke=\"#d9f6ff\" stroke-width=\"1.2\" fill=\"none\"/></svg>"};
const ikon = a => { const s = document.createElement("span"); s.className = "bh-ik"; s.innerHTML = IKON[a]; return s; };   // yalnız sabit SVG
const acik = a => { try { return localStorage.getItem("bahce_" + a) !== "0"; } catch (_) { return true; } };
const titre = ms => { if (acik("titresim")) navigator.vibrate?.(ms); };
const TUR = ["yaprak", "tohum", "cicek", "toprak", "mantar", "gunes"], ROZET_PUAN = 3000, ROZET_BILGI = 8;
const soz = () => acik("soz") ? SOZ[rnd(SOZ.length)] : "";
const az = () => matchMedia("(prefers-reduced-motion: reduce)").matches || localStorage.getItem("bahce_efekt") === "0";
const rnd = n => Math.floor(Math.random() * n);

export default async function mount(ctx) {
  if (!document.getElementById("bh-css")) { const l = document.createElement("link"); l.id = "bh-css"; l.rel = "stylesheet"; l.href = "bahce.css?v=8"; document.head.append(l); }
  const kok = ctx.$("bh"), uid = ctx.me.uid, oku = k => { try { return +localStorage.getItem(k) || 0; } catch (_) { return 0; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  let S, hayalet = null, ac = null;
  const sessiz = () => !acik("ses");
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
    zm = setInterval(() => { if (document.hidden || ac.state !== "running") return; if (!kok.isConnected) return muzikDur(); const a = AKOR[Math.floor(vurus / 8) % 4]; if (vurus % 8 === 0) a.forEach(h => nota(h / 2, 0, .025, 3)); if (vurus % 2 === 0 || Math.random() < .35) nota(a[[0, 1, 2, 1][vurus % 4]] * (Math.random() < .25 ? 4 : 2), 0, .022, .9); vurus++; }, 380); };
  function konfeti(n = 40) { if (az() || document.querySelectorAll(".bh-konfeti").length > 50) return; for (let i = 0; i < n; i++) { const s = el("i", "bh-konfeti"); s.style.cssText = `left:${rnd(100)}vw;background:${["#e5739d", "#f0b43c", "#5bbf8a", "#8d6bff", "#4ab3f4"][i % 5]}`; kok.append(s); s.animate([{ transform: "translateY(0) rotate(0)", opacity: 1 }, { transform: `translate(${rnd(120) - 60}px,105vh) rotate(${rnd(900)}deg)`, opacity: .7 }], { duration: 1300 + rnd(900), delay: rnd(250), easing: "ease-in", fill: "backwards" }).onfinish = () => s.remove(); } }
  const temizleHayalet = () => { hayalet?.remove(); hayalet = null; };
  ctx.leave(() => { gonder(); clearInterval(esitleyici); document.removeEventListener("visibilitychange", gizlenince); S = null; document.body.classList.remove("bh-acik"); document.body.className = document.body.className.replace(/ ?bh-[zs]-\w+/g, ""); muzikDur(); temizleHayalet(); ac?.close(); });
  const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
  const dugme = (m, f, c = "bh-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };

  const KASA = "bahce_kasa_" + uid;
  const kasa = () => { let k = {}; try { k = JSON.parse(localStorage.getItem(KASA)) || {}; } catch (_) {} return { a: Math.max(0, +k.a || 0), e: Math.max(0, +k.e || 0), t: Math.max(0, +k.t || 0), d: +k.d || 0, sahip: Array.isArray(k.sahip) ? k.sahip : [], z: k.z || "bahce", s: k.s || "klasik" }; };
  const giydir = () => { const k = kasa(); document.body.className = document.body.className.replace(/ ?bh-[zs]-\w+/g, ""); document.body.classList.add("bh-z-" + k.z, "bh-s-" + k.s); };
  const cuzdanCiz = () => { const k = kasa(); kok.querySelectorAll(".bh-cuzdan").forEach(c => { c.replaceChildren(ikon("altin"), el("b", "", k.a), ikon("elmas"), el("b", "", k.e)); }); };
  const rozetBak = () => { const k = kasa(); [["pazarci", k.sahip.length >= 5], ["hazine", k.t >= 2500]].forEach(([id, tamam]) => { const anahtar = "bahce_rozet_" + id + "_" + uid; if (!tamam || oku(anahtar)) return; yaz(anahtar, 1); ucan("Yeni rozet!", id === "pazarci" ? "Dükkânın Gözdesi" : "Hazine Bahçesi"); konfeti(); if (ctx.me.role === "student") import("../rozetler.js").then(m => m.rozetTara(ctx.me)).catch(() => {}); }); };
  const kazan = (a, e) => { const k = kasa(); k.a += a; k.t += a; k.e += e; kasaYaz(k); cuzdanCiz(); rozetBak(); };
  const ikonDugme = (a, etiket, f) => { const b = dugme("", f, "bh-cik bh-yuvarlak"); b.append(ikon(a)); b.setAttribute("aria-label", etiket); b.title = etiket; return b; };
  function ayarlar() {
    const p = el("div", "bh-perde"), k = el("div", "bh-kart"), kapat = () => { p.remove(); if (S) S.son = Date.now(); };
    const satir = ([anahtar, ad, acikla]) => { const b = el("button", "bh-ayar"), y = el("span"), d = el("i", "bh-anahtar"); b.type = "button"; b.setAttribute("role", "switch"); y.append(el("b", "", ad), el("small", "", acikla)); b.append(y, d); const ciz4 = () => b.setAttribute("aria-checked", acik(anahtar)); ciz4(); b.onclick = () => { yaz("bahce_" + anahtar, acik(anahtar) ? "0" : "1"); ciz4(); if (anahtar === "muzik") { acik("muzik") ? muzikBasla() : muzikDur(); } }; return b; };
    k.append(el("h2", "", "Ayarlar"), ...[["ses", "Ses efektleri", "Karo ve kutlama sesleri"], ["muzik", "Müzik", "Arkadaki hafif tıngırtı"], ["titresim", "Titreşim", "Destekleyen telefonlarda"], ["efekt", "Animasyon ve konfeti", "Kapatınca eski telefonda hızlanır"], ["yardimci", "Hayvan yardımı", "Bekleyince gelip yardım eder"], ["soz", "Motive sözler", "Hamlelerde kısa cümleler"]].map(satir));
    if (S) { const k2 = kayitli() ? S.kisi : 1, yeni = dugme("Yeni oyun başlat", () => { if (yeni.textContent !== "Emin misin? Bu tahta silinir") { yeni.textContent = "Emin misin? Bu tahta silinir"; return; } p.remove(); basla(k2); }, "bh-btn ikinci"); k.append(yeni); }
    k.append(dugme("Kapat", kapat)); p.append(k); kok.append(p);
  }
  function magaza() {
    const p = el("div", "bh-perde"), k = el("div", "bh-kart bh-dukkan"), c = el("div", "bh-cuzdan"), sek = el("div", "bh-sekme"), liste = el("div", "bh-urunler"); let onay = "", tip = "z";
    const ciz3 = () => { const s = kasa(); sek.replaceChildren(...[["z", "Arka planlar"], ["s", "Karolar"]].map(([t, ad]) => dugme(ad, () => { tip = t; onay = ""; ciz3(); }, t === tip ? "secili" : "")));
      liste.replaceChildren(...URUN.filter(u => u[0] === tip).map(([t, id, ad, fiyat, para]) => {
        const var_ = !fiyat || s.sahip.includes(t + id), secili = s[t] === id, u = el("div", "bh-urun" + (secili ? " secili" : "")), vitrin = el("div", "bh-vitrin");
        if (t === "z") vitrin.append(el("i", "bh-onizle z-" + id)); else vitrin.append(...["cicek", "yaprak", "mantar"].map(x => el("i", `bh-onizle dolu ${x} s-${id}`)));
        const b = dugme("", () => { const y = kasa(); if (!var_) { const eksik = fiyat - y[para]; if (eksik > 0) { b.textContent = eksik + " eksik"; return; } if (onay !== t + id) { onay = t + id; return ciz3(); } y[para] -= fiyat; y.sahip.push(t + id); ses("seviye"); konfeti(); }
          y[t] = id; onay = ""; kasaYaz(y); giydir(); cuzdanCiz(); ciz3(); rozetBak(); }, "bh-fiyat" + (var_ ? " sahip" : ""));
        if (secili) b.textContent = "Kullanılıyor"; else if (var_) b.textContent = "Kullan"; else if (onay === t + id) b.textContent = "Satın al?"; else b.append(ikon(para === "a" ? "altin" : "elmas"), el("span", "", fiyat));
        b.disabled = secili; u.append(vitrin, el("span", "", ad), b); return u; })); };
    k.append(el("div", "bh-tente"), el("h2", "", "Çiçek Dükkânı"), c, sek, liste, el("p", "bh-not", "Altın: sıra doldur. Elmas: bilgi sorusu, her 3 seviye ve günün ilk rekoru."), dugme("Dükkândan çık", () => { p.remove(); if (S) S.son = Date.now(); })); p.append(k); kok.append(p); cuzdanCiz(); ciz3();
  }
  const kasaYaz = k => { k.d = Date.now(); yaz(KASA, JSON.stringify(k)); };
  // ---- hesap eşitleme (bahceKasa/{uid}): okuma başarısız olursa buluta hiç yazılmaz, veri ezilmez
  let bulut = null, gonderilen = "";
  const paket = () => { const k = kasa(); return { a: Math.round(k.a), e: Math.round(k.e), t: Math.round(k.t), sahip: k.sahip.slice(0, 20), z: k.z, s: k.s, rekor: oku("bahce_rekor_" + uid), d: k.d }; };
  const gonder = () => { if (!bulut) return; const v = paket(), m = JSON.stringify(v); if (m === gonderilen) return; gonderilen = m; bulut.F.setDoc(bulut.ref, v).catch(() => { gonderilen = ""; }); };
  (async () => { try {
    const [{ db }, F] = await Promise.all([import("../firebase.js"), import("https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js")]);
    const ref = F.doc(db, "bahceKasa", uid), c = (await F.getDoc(ref)).data();
    if (c) { const k = kasa(), yeni = c.d > k.d, sahip = [...new Set([...k.sahip, ...(c.sahip || [])])];
      yaz(KASA, JSON.stringify({ ...(yeni ? { a: c.a, e: c.e, z: c.z, s: c.s, d: c.d } : k), t: Math.max(k.t, c.t || 0), sahip }));
      if (c.rekor > oku("bahce_rekor_" + uid)) yaz("bahce_rekor_" + uid, c.rekor);
      if (kok.isConnected) { giydir(); if (S) ciz(); else if (!kok.querySelector(".bh-perde")) giris(); cuzdanCiz(); } }
    bulut = { F, ref }; gonder();
  } catch (_) {} })();
  const esitleyici = setInterval(gonder, 15000), gizlenince = () => { if (document.hidden) gonder(); };
  document.addEventListener("visibilitychange", gizlenince);
  const KAYIT = "bahce_oyun_" + uid;
  const kayitli = () => { try { const k = JSON.parse(localStorage.getItem(KAYIT)); return k && Array.isArray(k.g) && k.g.length === N * N && Array.isArray(k.el) ? k : null; } catch (_) { return null; } };
  const kaydet = () => { const { g, el: e, puan, seri, bilgi, sev, kisi, sira, sayac, eski, soru, sira2, kurtarildi, yardim, kutlandi, takas } = S; yaz(KAYIT, JSON.stringify({ g, el: e, puan, seri, bilgi, sev, kisi, sira, sayac, eski, soru, sira2, kurtarildi, yardim, kutlandi, takas })); };

  // ---- sınıf hayvanı: oyunda ayrı bir oyuncu
  let hayvan = { tur: "samur", evre: 3 };
  (async () => { try {
    const [{ db }, F, M] = await Promise.all([import("../firebase.js"), import("https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js"), import("../petmantik.js")]);
    const s = await F.getDocs(F.query(F.collection(db, "sohbetler"), F.where("uyeler", "array-contains", uid)));
    const c = s.docs.map(d => ({ id: d.id, ...d.data() })).filter(c => c.tur === "sinif" && c.pet && c.pet.tur && !c.pet.olum)[0]; if (!c) return;
    const d = M.petDurum(c); hayvan = { tur: d.tur.id, evre: Math.max(1, d.evre), giysi: Object.values(M.giyilenler(c, M.gunAnahtar(new Date()))).map(x => x.id) };
  } catch (_) {} })();
  const bekle = ms => new Promise(r => setTimeout(r, az() ? 60 : ms));
  const orta = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  async function oyuncu() {
    const { petSvg } = await import("../pet-cizim.js");
    const a = el("div", "bh-pet"), golge = el("i", "bh-golge"), govde = el("div", "bh-govde"), ciz_ = el("div", "bh-cizim"), yuk = el("div", "bh-yuk"), balon = el("div", "bh-balon");
    ciz_.innerHTML = petSvg({ ...hayvan, ruh: "mutlu", kimlik: "bh" });   // yalnızca kendi SVG üreticimiz
    balon.hidden = true; balon.setAttribute("role", "status"); govde.append(el("i", "bh-pati"), el("i", "bh-pati sag"), ciz_, yuk); a.append(golge, govde, balon); kok.append(a);
    const P = { a, govde, yuk, x: -100, y: innerHeight * .65 };
    const yer = (x, y) => `translate(${x - 52}px,${y - 92}px)`;
    a.style.transform = yer(P.x, P.y);
    P.git = async (x, y, sicra = 16, sure) => {
      const x0 = P.x, y0 = P.y, uz = Math.hypot(x - x0, y - y0), n = sicra > 40 ? 1 : Math.max(1, Math.round(uz / 60)), t = az() ? 1 : sure || Math.max(380, n * 230);
      const yol = [], zip = [];
      for (let i = 0; i <= n * 8; i++) { const o = i / (n * 8), f = (o * n) % 1, h = i === n * 8 ? 0 : Math.sin(f * Math.PI); yol.push({ transform: yer(x0 + (x - x0) * o, y0 + (y - y0) * o) }); zip.push({ transform: `translateY(${-h * sicra}px) rotate(${(Math.floor(o * n) % 2 ? 1 : -1) * h * 7}deg) scale(${1.14 - h * .2},${.86 + h * .24})` }); }
      zip[0] = zip[zip.length - 1] = { transform: "none" }; P.x = x; P.y = y; a.style.transform = yer(x, y);
      govde.animate(zip, { duration: t }); await a.animate(yol, { duration: t }).finished.catch(() => {});
      govde.animate([{ transform: "scale(1.22,.76)" }, { transform: "scale(.92,1.1)" }, { transform: "none" }], { duration: 240, easing: "ease-out" });
    };
    P.de = m => { balon.textContent = m; balon.hidden = !m; balon.classList.toggle("sag", P.x > innerWidth / 2); };
    P.cik = async () => { P.de(""); await P.git(-110, P.y, 22); a.remove(); };
    return P;
  }
  const bosta = () => S && !S.kilit && !hayalet && !document.hidden && S.tahta.isConnected && !kok.querySelector(".bh-perde");
  function enIyi() {
    let en = null;
    S.el.forEach((p, n) => { if (p) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (sigar(p, x, y)) {
      const ek = p.h.map(([a, b]) => (y + b) * N + x + a), dolu = k => S.g[k] || ek.includes(k);
      let puan = hatlar(dolu).length * 100; ek.forEach(k => { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const u = k % N + dx, v = Math.floor(k / N) + dy; if (u < 0 || v < 0 || u >= N || v >= N || S.g[v * N + u]) puan++; }); });
      if (!en || puan > en.puan) en = { n, x, y, puan };
    } });
    return en;
  }
  async function yardimEt() {
    const h = enIyi(); if (!h) return; const oyun = S, p = S.el[h.n]; S.kilit = true; S.sec = -1; ciz();
    const P = await oyuncu(), surer = () => oyun === S && P.a.isConnected;
    const raf = S.raf.children[h.n], [rx, ry] = orta(raf);
    await P.git(34, ry + 40, 20); P.de("Hımm… bakayım");
    await P.govde.animate([{ transform: "none" }, { transform: "rotate(-12deg)" }, { transform: "rotate(-12deg)" }, { transform: "rotate(10deg)" }, { transform: "rotate(10deg)" }, { transform: "none" }], { duration: az() ? 1 : 1900, easing: "ease-in-out" }).finished; if (!surer()) return;
    P.de("Ben yardım edeyim!"); await P.git(rx, ry + 46, 24); await bekle(250); if (!surer()) return;
    const k0 = S.kare[0].getBoundingClientRect(), adim = S.kare[1].getBoundingClientRect().left - k0.left, sk = sekil(p);
    sk.style.setProperty("--boy", adim - 3 + "px"); P.yuk.append(sk); raf.replaceChildren(); P.a.classList.add("tasiyor"); P.de(""); ses("al");
    sk.animate([{ transform: "translateY(60px) scale(.4)" }, { transform: "translateY(-14px) scale(1.08)" }, { transform: "none" }], { duration: 380, easing: "ease-out" }); await bekle(450);
    const w = Math.max(...p.h.map(q => q[0])) + 1, yk = Math.max(...p.h.map(q => q[1])) + 1, hx = k0.left + (h.x + w / 2) * adim, alt = k0.top + (h.y + yk) * adim;
    await P.git(hx, alt + 74, 12, 1300); if (!surer()) return;
    const s = sk.getBoundingClientRect();
    await sk.animate([{ transform: "none" }, { transform: `translate(0,-22px) rotate(-6deg)`, offset: .35 }, { transform: `translate(${k0.left + h.x * adim - s.left}px,${k0.top + h.y * adim - s.top}px)` }], { duration: az() ? 1 : 520, easing: "cubic-bezier(.5,0,.7,1)", fill: "forwards" }).finished; if (!surer()) return;
    sk.remove(); P.a.classList.remove("tasiyor"); S.kilit = false; koy(h.n, h.x, h.y); P.de("İşte oldu!"); P.govde.animate([{ transform: "none" }, { transform: "translateY(-26px) rotate(12deg)" }, { transform: "none" }], { duration: 420 }); await bekle(900); await P.cik();
  }
  async function kurtar() {
    const oyun = S; S.kilit = true; ses("bitti"); const P = await oyuncu(), surer = () => oyun === S && P.a.isConnected;
    const [tx, ty] = orta(S.tahta); await P.git(34, ty, 24); P.de("Dur! Yalnız değilsin."); await bekle(1400);
    for (let t = 0; t < 3; t++) {
      if (!surer()) return; let en = [0, -1];
      for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { let n = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (S.g[(y + b) * N + x + a]) n++; if (n > en[1]) en = [y * N + x, n]; }
      const m = en[0], [mx, my] = orta(S.kare[m]); P.de("");
      await P.govde.animate([{ transform: "none" }, { transform: "scale(1.25,.7)" }], { duration: az() ? 1 : 200, fill: "none" }).finished;
      await P.git(mx, my + 20, 120, 620); if (!surer()) return;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = m + b * N + a; if (S.g[k]) { sacil(k); sacil(k); S.g[k] = null; S.kare[k].classList.add("acti"); } }
      ses("sil", t + 1); titre(60); if (!az()) S.tahta.animate([{ transform: "none" }, { transform: "translateY(9px) scale(1.02,.98)" }, { transform: "translateY(-5px)" }, { transform: "none" }], 300);
      await bekle(420); ciz();
    }
    await P.git(tx, ty + 60, 50); P.de("Arkadaşlık bunun içindir!"); konfeti(); ses("seviye"); await bekle(2200); if (!surer()) return;
    S.kurtarildi = true; if (!S.el.some(p => p && yeriVar(p))) dagit(); S.kilit = false; S.son = Date.now(); ciz(); await P.cik();
  }
  const bekci = setInterval(() => { if (acik("yardimci") && bosta() && Date.now() - S.son > 15000 && (S.yardim || 0) < 2) { S.yardim = (S.yardim || 0) + 1; S.son = Date.now(); yardimEt().catch(() => { if (S) S.kilit = false; }); } }, 1000);
  document.body.classList.add("bh-acik"); giydir();
  kok.addEventListener("pointerdown", () => { if (S) S.son = Date.now(); ac?.resume(); });

  function giris() {
    muzikDur(); S = null;
    const hero = el("div", "bh-hero"); hero.append(...["yaprak", "cicek", "tohum", "toprak"].map((t, i) => { const k = el("i", "dolu " + t); k.style.animationDelay = i * -.6 + "s"; return k; }));
    const nasil = el("ol", "bh-nasil"); [["Yerleştir", "Alttaki parçaları sürükle, tahtaya bırak."], ["Çiçek açtır", "Satır ya da sütunu doldur; üst üste yaparsan seri puanı gelir."], ["Bilgi tohumu", "Altın karoyu temizle, soruyu bil, çevresi açılsın."], ["Zorlaşır", "Her 300 puanda seviye atlarsın: parçalar büyür, taşlar çıkar."]].forEach(([b, a]) => { const li = el("li"); li.append(el("b", "", b), el("span", "", a)); nasil.append(li); });
    const s = el("div", "bh-mod"), coklu = el("div", "bh-coklu"); coklu.append(...[2, 3, 4].map(n => dugme(n + " kişi", () => basla(n), "bh-btn ikinci"))); const k0 = kayitli(); if (k0) s.append(dugme(`Devam et (${k0.puan} puan)`, () => basla(k0.kisi, k0))); s.append(dugme("Tek başıma oyna", () => basla(1)), el("p", "bh-not", "Yan yana, sırayla:"), coklu);
    kok.replaceChildren(hero, el("h1", "", "Salvea Bahçesi"), el("p", "", "Bahçeyi karo karo büyüt. Süre yok, acele yok."), nasil, s, el("div", "bh-cuzdan"), (() => { const d = el("div", "bh-ikili"), a = dugme(" Dükkân", magaza, "bh-btn ikinci"), b = dugme(" Ayarlar", ayarlar, "bh-btn ikinci"); a.prepend(ikon("dukkan")); b.prepend(ikon("ayar")); d.append(a, b); return d; })(), el("p", "bh-not", `Rekorun: ${oku("bahce_rekor_" + uid)}. Usta Bahçıvan rozeti: tek başına bir oyunda ${ROZET_PUAN} puan ve ${ROZET_BILGI} doğru bilgi tohumu (en çok 3 yeni tohum takviyesiyle).`)); cuzdanCiz();
  }
  function parca(tohum) { const L = S.sev, kolay = [0, 1, 2, 4, 6, 7, 8, 9, 10], zor = [3, 5, 11, 12, 13, 14, 15, 16, 17, 18]; const h = SEKIL[Math.random() < Math.min(.65, .1 + L * .08) ? zor[rnd(zor.length)] : kolay[rnd(kolay.length)]]; return { h, t: TUR[rnd(TUR.length)], b: tohum ? rnd(h.length) : -1 }; }
  const sigar = (p, x, y) => p.h.every(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < N && y + b < N && !S.g[(y + b) * N + x + a]);
  const yeriVar = p => S.g.some((_, i) => sigar(p, i % N, Math.floor(i / N)));
  function dagit() { S.el = [0, 1, 2].map(() => sigan(++S.sayac % 12 === 0)); }
  // her parça dağıtıldığı anda tahtaya sığar; tek karo, boş yer oldukça hep sığar
  function sigan(tohum, kucuk) { for (let t = 0; t < 30; t++) { const p = parca(tohum); if ((!kucuk || p.h.length < 4) && yeriVar(p)) return p; } return { h: [[0, 0]], t: TUR[rnd(TUR.length)], b: tohum ? 0 : -1 }; }
  function yeniTohum() {
    S.takas = (S.takas || 0) + 1;
    for (let t = 0; t < 4 && S.g.filter(v => !v).length < 18; t++) { let en = [0, -1]; for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { let n = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (S.g[(y + b) * N + x + a]) n++; if (n > en[1]) en = [y * N + x, n]; } for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const h = en[0] + b * N + a; if (S.g[h]) { sacil(h); S.g[h] = null; } } }
    S.el = [0, 1, 2].map(() => sigan(false, true)); S.kilit = false; ses("seviye"); ucan("Yeni tohumlar!", "Yol hep açık"); ciz();
  }

  function basla(kisi, kayit) {
    S = { eski: oku("bahce_rekor_" + uid), sira2: 0, sev: 1, g: Array(N * N).fill(null), puan: 0, seri: 0, bilgi: 0, kisi, sira: 0, sec: -1, sayac: 0, kilit: false, soru: rnd(SORU.length) }; if (kayit) Object.assign(S, kayit); S.son = Date.now();
    const ust = el("div", "bh-ust"); S.pEl = el("strong", "", "0"); S.bEl = el("span", "bh-bilgi"); ust.append(dugme("Çık", giris, "bh-cik"), S.pEl, S.bEl, ikonDugme("ayar", "Ayarlar", ayarlar)); S.cubuk = el("div", "bh-sev"); S.dolgu = el("i"); S.sEl = el("span"); S.cubuk.append(S.dolgu, S.sEl);
    S.durum = el("p", "bh-durum"); S.durum.setAttribute("aria-live", "polite");
    S.tahta = el("div", "bh-tahta"); S.kare = S.g.map((_, i) => { const k = dugme("", () => { if (S.sec >= 0) koy(S.sec, i % N, Math.floor(i / N)); }, "bh-kare"); k.setAttribute("aria-label", `Satır ${Math.floor(i / N) + 1}, sütun ${i % N + 1}`); return k; }); S.tahta.append(...S.kare);
    S.raf = el("div", "bh-raf"); const alt = el("div", "bh-alt"); S.rEl = el("b"); alt.append(S.rEl, el("span", "bh-cuzdan"), ikonDugme("dukkan", "Dükkân", magaza)); kok.replaceChildren(ust, S.cubuk, S.durum, S.tahta, S.raf, alt); cuzdanCiz(); if (!kayit || S.el.every(x => !x)) dagit(); ciz(); muzikBasla(); if (kayit && !S.el.some(p => p && yeriVar(p))) { if (S.kurtarildi) yeniTohum(); else kurtar(); }
  }
  function ciz() {
    kaydet();
    S.kare.forEach((k, i) => { const d = S.g[i]; k.className = "bh-kare" + (d ? " dolu " + d.t + (d.b ? " bilgi" : "") : ""); });
    const rekor = oku("bahce_rekor_" + uid); if (S.kisi === 1 && S.puan > rekor) { yaz("bahce_rekor_" + uid, S.puan); if (S.eski && !S.kutlandi) { S.kutlandi = true; { const gun = new Date().toDateString(); if (localStorage.getItem("bahce_rekor_odul") !== gun) { yaz("bahce_rekor_odul", gun); kazan(0, 2); } } ucan("Yeni rekor!", "Kendini geçtin"); konfeti(); } } S.rEl.textContent = "Rekorun: " + Math.max(rekor, S.kisi === 1 ? S.puan : 0); S.pEl.textContent = S.puan; S.sEl.textContent = "Seviye " + S.sev; S.dolgu.style.transform = `scaleX(${(S.puan % 300) / 300})`; S.bEl.textContent = "Bilgi " + S.bilgi;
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
    if (hat.length) { S.seri++; S.puan += 15 * hat.length * hat.length + 5 * (S.seri - 1); ses("sil", Math.min(4, hat.length + S.seri - 2)); kazan(4 * hat.length * hat.length + S.seri - 1, 0); titre(25); } else { S.seri = 0; ses("koy"); }
    ciz(); S.kilit = true;
    if (!az()) p.h.forEach(([a, b]) => S.kare[(y + b) * N + x + a].classList.add("kondu"));
    let i = 0; sil.forEach(k => { S.kare[k].classList.add("acti"); if (i++ % 2 === 0) sacil(k); S.g[k] = null; }); kaydet(); S.son = Date.now();
    if (hat.length) { ucan(`+${S.puan - once}`, S.seri > 1 ? S.seri + " seri! " + soz() : soz()); if (hat.length > 1 && !az()) S.tahta.animate([{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], 280); }
    if (hat.length > 1) konfeti(); else if (!hat.length && ++S.sira2 % 6 === 0) ucan("", soz());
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
    const sn = oku("bahce_soru") || S.soru; yaz("bahce_soru", sn + 1); const q = SORU[sn % SORU.length], p = el("div", "bh-perde"), k = el("div", "bh-kart"), oyun = S; S.kilit = true;
    const sik = q.slice(1).map((t, i) => ({ t, ok: !i })).sort(() => Math.random() - .5);
    k.append(el("h2", "", q[0]), ...sik.map(s => dugme(s.t, function () {
      k.querySelectorAll("button").forEach(b => { b.disabled = true; }); this.classList.add(s.ok ? "dogru" : "yanlis");
      if (s.ok) { oyun.bilgi++; kazan(0, 1); oyun.puan += 50; const mx = m % N, my = Math.floor(m / N); oyun.g.forEach((_, i) => { if (Math.abs(i % N - mx) < 2 && Math.abs(Math.floor(i / N) - my) < 2) oyun.g[i] = null; }); ses("seviye"); konfeti(); }
      k.append(el("p", "", s.ok ? "Doğru! Tohum açtı, çevresi temizlendi. +50" : "Doğrusu: " + q[1]), dugme("Devam et", () => { p.remove(); oyun.kilit = false; sonraki(); }));
    }, "bh-sik")));
    p.setAttribute("role", "dialog"); p.append(k); kok.append(p);
  }
  function sonraki() {
    if (S.el.every(x => !x)) dagit(); S.sira = (S.sira + 1) % S.kisi;
    const sev = 1 + Math.floor(S.puan / 300);
    if (sev > S.sev) { S.sev = sev; if (sev % 3 === 0) kazan(0, 1); ses("seviye"); konfeti(); ucan("Seviye " + sev, sev >= 3 ? "Taş çıktı!" : "Parçalar büyüyor"); if (sev >= 3) { const bos = S.g.map((v, i) => v ? -1 : i).filter(i => i >= 0); for (let i = 0; i < Math.min(sev - 2, 4) && bos.length > 20; i++) S.g[bos.splice(rnd(bos.length), 1)[0]] = { t: "tas" }; } }
    ciz();
    if (S.kisi === 1 && S.puan >= ROZET_PUAN && S.bilgi >= ROZET_BILGI && (S.takas || 0) <= 3 && !oku("bahce_rozet_" + uid)) { yaz("bahce_rozet_" + uid, 1); if (ctx.me.role === "student") import("../rozetler.js").then(m => m.rozetTara(ctx.me)).catch(() => {}); }
    if (!S.el.some(p => p && yeriVar(p))) { if (S.kurtarildi) yeniTohum(); else kurtar(); }
  }
  const son = kayitli(); if (son) basla(son.kisi, son); else giris();   // yarım oyun doğrudan açılır
}
