// #/soruesi — soru arkadaşı ekranı. Tüm kullanıcı metinleri textContent ile yazılır.
import { db } from "../firebase.js";
import { doc, setDoc, updateDoc, arrayUnion, serverTimestamp, collection, query, where, getDocs, FieldPath } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { SORU_BANKASI } from "../soru-bankasi.js";
import { el, css, halka, kalan, izle } from "../soruesi.js";
import { hesapla, hucre, kutla } from "../rozetler.js";
import { bildir } from "../push.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Soru arkadaşı</b><span id="seSub">2 günlük ortak çalışma</span></div></header><main id="seMain" class="se" aria-live="polite"></main>`;
export const max = "720px";
const DERS = ["Matematik", "Fizik", "Kimya", "Biyoloji", "Edebiyat", "Tarih", "Coğrafya", "Felsefe", "İngilizce", "Sosyoloji", "Psikoloji", "Hiçbiri"];
const ZAMAN = ["Sabah", "Okul çıkışı", "Akşam", "Hafta sonu", "Fark etmez"];
const HAZIR = ["Hadi!", "Helal!", "Ben buradayım", "Birlikte yaparız", "Bugün kaç soru?", "Teşekkürler", "Bir sorum var", "Yardım eder misin?", "Harika gidiyorsun", "Yarın devam?", "Çok iyiydi", "Başaracağız!"];
const BANKA = Object.fromEntries(SORU_BANKASI.map(q => [q.id, q]));

export default async function mount(ctx) {
  css(); const me = ctx.me, ana = ctx.$("seMain"), uid = me.uid, ad = me.takmaAd || me.ad, sinif = me.sinif + "-" + me.sube;
  const tn = { sev: 0, zor: 1, zaman: 4 }; let son = null, bitis = 0;
  const kRef = doc(db, "soruEsiKatilim", uid), katil = bekle => setDoc(kRef, { okulId: me.okulId, ad, sinif, bekliyor: bekle, tanisma: tn }, { merge: true });
  const chips = (baslik, liste, anahtar) => {
    const k = el("section", "se-kart"), g = el("div", "se-chips"); k.append(el("h3", "", baslik));
    liste.forEach((t, i) => { const b = el("button", "se-chip", t); b.type = "button"; b.setAttribute("aria-pressed", String(tn[anahtar] === i)); b.onclick = () => { tn[anahtar] = i; g.querySelectorAll("button").forEach((x, j) => x.setAttribute("aria-pressed", String(j === i))); }; g.append(b); });
    k.append(g); return k;
  };
  let roz = null, alev = 0; const istendi = new Set(); const odul = es => { if (topla(es) >= es.hedef && !es.odul && !istendi.has(es.id)) { istendi.add(es.id); bildir("soruEsiBitir", { id: es.id }).catch(() => {}); } };
  const topla = es => Object.values(es.say || {}).reduce((x, y) => x + y, 0), uzun = (es) => es.uyeler.filter(u => u !== uid).map(u => (es.kisi[u] || {}).ad || "Eşin").join(" & ");
  const avatar = (t, i) => { const a = el("span", "se-av", (t || "?")[0].toUpperCase()); a.style.background = "hsl(" + (i * 47 % 360) + " 70% 90%)"; return a; };
  const NS = "http://www.w3.org/2000/svg";
  async function rozetYukle() {
    try {
      const s = await getDocs(query(collection(db, "soruEsi"), where("uyeler", "array-contains", uid))), st = { n: s.size, toplam: 0, tamam: 0, mesaj: 0, gunSoru: 0, sinifArasi: 0, kisiler: 0 }, kisi = new Set();
      s.forEach(x => { const e = x.data(); st.toplam += (e.say || {})[uid] || 0; if (topla(e) >= e.hedef) st.tamam++; st.mesaj += (e.mesajlar || []).filter(m => m.u === uid).length; st.gunSoru += Object.values(e.gun || {}).filter(g => g && g[uid] != null).length;
        let f = false; e.uyeler.forEach(u => { if (u !== uid) { kisi.add(u); if (((e.kisi || {})[u] || {}).sinif !== sinif) f = true; } }); if (f) st.sinifArasi++; });
      st.kisiler = kisi.size; const liste = hesapla(st); roz = { ...st, liste }; alev = st.toplam >= 300 ? 3 : st.toplam >= 150 ? 2 : st.toplam >= 50 ? 1 : 0;
      const kazan = liste.filter(r => r.ok).map(r => r.id); let onceki = null; try { onceki = JSON.parse(localStorage.getItem("se_rg_" + uid) || "null"); } catch (_) {}
      if (Array.isArray(onceki)) { const yeni = liste.find(r => r.ok && !onceki.includes(r.id)); if (yeni) kutla(yeni); }   // yeni rozet kutlaması
      try { localStorage.setItem("se_rg_" + uid, JSON.stringify(kazan)); } catch (_) {}
      const imza = alev + ":" + st.toplam + ":" + kazan.join(","); let eski = ""; try { eski = localStorage.getItem("se_roz_" + uid) || ""; } catch (_) {}
      if ((alev || kazan.length) && imza !== eski) setDoc(doc(db, "soruEsiRozet", uid), { okulId: me.okulId, alev, toplam: st.toplam, tamam: st.tamam, rozet: kazan, ts: serverTimestamp() }).then(() => { try { localStorage.setItem("se_roz_" + uid, imza); } catch (_) {} }).catch(() => {});
      if (son) ciz(son);
    } catch (_) {}
  }
  function rozetKart() {
    const k = el("section", "se-kart se-roz"), g = el("div", "rz-grid"), f = el("div", "se-alev-satir"), al = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"), say2 = roz.liste.filter(r => r.ok).length;
    al.setAttribute("viewBox", "0 0 24 24"); al.setAttribute("class", "se-alev-ic a" + alev); p.setAttribute("d", "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z"); al.append(p);
    f.append(al, el("span", "", alev ? "Alev seviyesi " + alev : "Alevini yakmak için 50 soru çöz")); roz.liste.forEach((r, i) => g.append(hucre(r, i)));
    const tum = el("a", "se-link", "Tüm rozetler ve nasıl kazanılır ›"); tum.href = "#/rozetler"; k.append(el("h3", "", "Rozet vitrini · " + say2 + "/" + roz.liste.length), f, g, tum); return k;
  }
  function sayac(e, hedef) { const t0 = performance.now(); (function adim(t) { const o = Math.min(1, (t - t0) / 1200); e.textContent = Math.round(hedef * (1 - Math.pow(1 - o, 3))); if (o < 1) requestAnimationFrame(adim); })(t0); }
  function bitisKarti(es) {
    odul(es);
    const top = topla(es), tamam = top >= es.hedef, h = el("section", "se-hero se-son"), b = el("b", "se-buyuk", "0");
    h.append(el("small", "", tamam ? "ORTAK HEDEF TAMAM" : "EŞLEŞME BİTTİ"), el("h2", "", uzun(es) + " ile"), b, el("p", "", "soruyu birlikte çözdünüz · hedef " + es.hedef));
    const sy = el("div", "se-say"); es.uyeler.forEach((u, i) => { const r = el("div", u === uid ? "ben" : ""); r.append(avatar(u === uid ? ad : (es.kisi[u] || {}).ad, i), el("b", "", u === uid ? "Sen" : (es.kisi[u] || {}).ad), el("span", "", (es.say[u] || 0) + " soru")); sy.append(r); });
    const y = el("button", "se-btn", "Yeni tura katıl"); y.type = "button"; y.onclick = async () => { y.disabled = true; try { await katil(true); } catch (_) { y.disabled = false; } };
    h.append(sy, y);
    if (tamam) { const c = el("div", "se-konfeti"); for (let i = 0; i < 16; i++) { const p = el("i"); p.style.left = (i * 6 + 3) + "%"; p.style.animationDelay = (i % 5) * 0.12 + "s"; p.style.background = ["#6c3df4", "#f59e0b", "#16a34a", "#ef4444"][i % 4]; c.append(p); } h.append(c); }
    ana.replaceChildren(h); sayac(b, top);
  }
  const simge = d => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.append(p); return s; };
  const kutuV = (a, b) => { const d = el("div"); d.append(el("b", "", a), el("span", "", b)); return d; };
  function nasil(aktif) {   // ilk girişte "bu ne, ne yapacağım" açıklaması
    const k = el("section", "se-nasil");
    [["Katıl", "Üç kısa seçim yap. Eşin rastgele belirlenir."], ["Eşleş", "Okuldan biriyle 2 gün boyunca eşleşirsin."], ["Birlikte çöz", "Soru çöz, günün ortak sorusunu cevapla, mesajlaş. Hedefi tutturunca ortak kart kazanırsınız."]].forEach(([a, b], i) => {
      const c = el("div", "se-ns" + (i === aktif ? " on" : "")); c.style.animationDelay = i * 110 + "ms"; c.append(el("i", "", String(i + 1)), el("b", "", a), el("p", "", b)); k.append(c); });
    return k;
  }
  function bag(es) { const b = el("div", "se-bag"); es.uyeler.forEach((u, i) => { if (i) b.append(el("i", "se-hat")); b.append(avatar(u === uid ? ad : (es.kisi[u] || {}).ad, i)); }); return b; }
  function bugun(es) {   // kullanıcıya net görev listesi
    const g = new Date().toISOString().slice(0, 10), cev = (es.gun || {})[g] || {}, d0 = new Date(); d0.setHours(0, 0, 0, 0);
    const mes = (es.mesajlar || []).some(m => m.u === uid && m.t >= d0.getTime()), k = el("section", "se-kart se-bugun"); k.append(el("h3", "", "Bugün ne yapacaksın?"));
    [[(es.say || {})[uid] > 0, "Soru çöz", "Çözdüğün her soru ortak hedefe eklenir", "#/soru"], [cev[uid] != null, "Günün ortak sorusunu cevapla", "Aşağıdaki karttan seç; eşinle karşılaştırırsınız", null], [mes, "Eşine bir mesaj bırak", "Hazır bir ifade yeterli", null]].forEach(([ok, a, b, h], i) => {
      const r = el("div", "se-adim" + (ok ? " tam" : "")); r.style.animationDelay = i * 90 + "ms"; r.append(el("i", "se-tik", ok ? "✓" : String(i + 1)), kutuV(a, b));
      if (h && !ok) { const x = el("a", "se-git", "Başla"); x.href = h; r.append(x); } k.append(r); });
    return k;
  }
  function gunKart(es) {
    const g = new Date().toISOString().slice(0, 10); let t = 0; for (const c of es.id + g) t = (t * 31 + c.charCodeAt(0)) >>> 0;
    const q = SORU_BANKASI[t % SORU_BANKASI.length], cev = (es.gun || {})[g] || {}, ben = cev[uid], hep = es.uyeler.every(u => cev[u] != null), k = el("section", "se-kart se-gun"), bas = el("div", "se-gun-bas"), ik = el("span", "se-gun-ik"), bl = el("div");
    ik.append(simge("M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3zM9.5 19h5M10.5 22h3")); bl.append(el("h3", "", "Günün ortak sorusu"), el("small", "", "NOT YOK · BİRLİKTE DÜŞÜNÜN")); bas.append(ik, bl);
    const l = el("div", "se-sec"); q.o.forEach((o, i) => { const b = el("button", "se-secb"); b.type = "button"; b.disabled = ben != null; b.style.animationDelay = i * 70 + "ms"; b.setAttribute("aria-pressed", String(ben === i)); b.append(el("i", "se-harf", "ABCD"[i]), el("span", "se-metin", o));
      if (hep) { if (i === q.d) b.classList.add("dogru"); const kim = es.uyeler.filter(u => cev[u] === i); if (kim.length) b.append(el("small", "se-kim", kim.map(u => u === uid ? "Sen" : (es.kisi[u] || {}).ad).join(", "))); }
      b.onclick = () => { b.classList.add("sec"); updateDoc(doc(db, "soruEsi", es.id), new FieldPath("gun", g, uid), i).catch(() => {}); }; l.append(b); });
    const dr = el("div", "se-durum"); es.uyeler.forEach(u => dr.append(el("span", "se-pil" + (cev[u] != null ? " tam" : ""), (u === uid ? "Sen" : (es.kisi[u] || {}).ad) + (cev[u] != null ? " ✓" : " …"))));
    k.append(bas, el("p", "se-gun-ac", "Bu bir sınav değil, puan getirmez. İkiniz de cevap verince doğru cevap açılır ve kimin ne seçtiğini görürsünüz."), el("p", "se-gs", q.s), l, dr);
    if (hep) k.append(el("div", "se-acik", "Doğru cevap " + "ABCD"[q.d] + ". " + q.a)); return k;
  }
  function acilis(es) {   // kasa açılışı: yalnızca transform geçişi, 26 hafif kart
    const bitir = () => { try { localStorage.setItem("se_gor_" + es.id, "1"); } catch (_) {} ciz(son); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return bitir();
    const N = 26, F = N - 3, ad2 = uzun(es), kutu = el("section", "se-acilis"), pen = el("div", "se-pencere"), seri = el("div", "se-seri"), H = 72;
    for (let i = 0; i < N; i++) { const c = el("div", "se-ac" + (i === F ? " son" : "")); c.append(avatar(i === F ? ad2 : "ABCÇDEFGHİJKLMNOPRSŞTUÜVYZ"[(i * 7) % 26], i), el("b", "", i === F ? ad2 : "• • •")); seri.append(c); }
    const cerceve = el("i", "se-cerc"), d = el("button", "se-btn", "Atla"); d.type = "button"; pen.append(seri, cerceve);
    kutu.append(el("small", "", "SORU ARKADAŞIN BELİRLENİYOR"), pen, d); ana.replaceChildren(kutu);
    let bit = false; const son2 = () => { if (bit) return; bit = true; kutu.classList.add("bitti"); d.textContent = "Devam"; d.onclick = bitir; };
    d.onclick = bitir; seri.addEventListener("transitionend", son2); setTimeout(son2, 5300);
    requestAnimationFrame(() => requestAnimationFrame(() => { seri.style.transform = "translateY(" + (-(F - 1) * H) + "px)"; }));
  }
  function giris(k) {
    const h = el("section", "se-hero"), lg = el("img", "se-logo-b"); lg.src = "soruesi-logo.svg"; lg.alt = ""; h.append(lg, el("small", "", "SORU ARKADAŞI"), el("h2", "", "Okuldan biriyle 2 gün birlikte çöz"), el("p", "", "Eşin rastgele seçilir; ikiniz de yalnızca ilk adınızı ve sınıfınızı görürsünüz. İstediğin an ayrılabilirsin."));
    const f = el("div", "se-form"), b = el("button", "se-btn", k && k.bekliyor === false && bitis ? "Yeni tura katıl" : "Katıl"); b.type = "button";
    b.onclick = async () => { b.disabled = true; try { await katil(true); } catch (_) { b.disabled = false; b.textContent = "Olmadı, tekrar dene"; } };
    f.append(chips("En sevdiğin ders", DERS, "sev"), chips("Zorlandığın ders", DERS, "zor"), chips("Ne zaman çalışırsın?", ZAMAN, "zaman"), b); ana.replaceChildren(h, nasil(0), f);
  }
  function bekliyor() {
    const h = el("section", "se-hero se-bek"); h.append(el("i", "se-orbit b"), el("h2", "", "Eşin aranıyor"), el("p", "", "Eşleşmeler her gün 16.00 ile 19.00 arasında yapılır. Bu sayfayı açık tutman gerekmez."));
    const c = el("button", "se-link", "Bu tur yokum"); c.type = "button"; c.onclick = () => katil(false); h.append(c); ana.replaceChildren(h, nasil(1));
  }
  function eslesme(es) {
    odul(es);
    const diger = es.uyeler.filter(u => u !== uid), top = Object.values(es.say || {}).reduce((x, y) => x + y, 0), kapali = Object.keys(es.engel || {}).length > 0;
    const h = el("section", "se-hero"), ust = el("div", "se-ust"), ad2 = diger.map(u => (es.kisi[u] || {}).ad || "Eşin").join(" & ");
    const sol = el("div", ""); sol.append(el("small", "", "SORU ARKADAŞIN"), el("h2", "", ad2), el("p", "", kalan(bitis) + " kaldı"));
    const hl = el("div", "se-hl"); hl.append(halka(top / es.hedef), el("b", "", top + "/" + es.hedef)); ust.append(sol, hl); h.append(ust, bag(es));
    const sy = el("div", "se-say"); es.uyeler.forEach(u => { const r = el("div", u === uid ? "ben" : ""); r.append(el("span", "se-av" + (u === uid && alev ? " alev" + alev : ""), ((u === uid ? ad : (es.kisi[u] || {}).ad || "?")[0] || "?").toUpperCase()), el("b", "", u === uid ? "Sen" : (es.kisi[u] || {}).ad), el("span", "", (es.say[u] || 0) + " soru")); sy.append(r); }); h.append(sy);
    const tz = diger.map(u => (es.kisi[u] || {}).tanisma).find(Boolean);
    if (tz) h.append(el("p", "se-tan", "Sevdiği ders: " + (DERS[tz.sev] || "—") + " · Zorlandığı: " + (DERS[tz.zor] || "—") + " · Çalışma zamanı: " + (ZAMAN[tz.zaman] || "—")));
    const kutu = el("section", "se-kart se-mes"), liste = el("div", "se-liste"); kutu.append(el("h3", "", "Mesajlar"), liste);
    (es.mesajlar || []).forEach((m, i) => { const ben = m.u === uid, b = el("div", "se-b" + (ben ? " ben" : ""), m.m != null ? m.m : HAZIR[m.h] || ""); if (!ben && m.m != null) { const r = el("button", "se-bildir", "Bildir"); r.type = "button"; r.onclick = async () => { r.disabled = true; try { await setDoc(doc(db, "soruEsiRapor", es.id + "_" + i + "_" + uid), { okulId: es.okulId, esId: es.id, sira: i, metin: m.m, yazan: m.u, bildiren: uid, durum: "yeni", ts: serverTimestamp() }); r.textContent = "Bildirildi"; } catch (_) { r.textContent = "Olmadı"; } }; b.append(r); } liste.append(b); });
    if (!(es.mesajlar || []).length) liste.append(el("p", "se-bos", "Henüz mesaj yok. Bir hazır mesajla merhaba de."));
    const yolla = async o => { try { await updateDoc(doc(db, "soruEsi", es.id), { mesajlar: arrayUnion({ u: uid, t: Date.now(), ...o }) }); } catch (_) {} };
    if (kapali) kutu.append(el("p", "se-bos", "Bu eşleşmede mesajlar kapatıldı."));
    else if ((es.mesajlar || []).length >= 40) kutu.append(el("p", "se-bos", "Mesaj sınırına ulaşıldı."));
    else {
      const hz = el("div", "se-chips"); HAZIR.forEach((t, i) => { const b = el("button", "se-chip", t); b.type = "button"; b.onclick = () => yolla({ h: i }); hz.append(b); });
      const f = el("div", "se-yaz"), inp = el("input"), g = el("button", "se-btn k", "Gönder"); inp.maxLength = 140; inp.placeholder = "Kısa not (en çok 140 karakter)"; inp.setAttribute("aria-label", "Kısa not"); g.type = "button";
      g.onclick = () => { const m = inp.value.trim(); if (m) { inp.value = ""; yolla({ m }); } }; f.append(inp, g); kutu.append(hz, f);
    }
    const eng = el("button", "se-link yok", "Bu eşleşmeden mesajları kapat"); eng.type = "button"; eng.hidden = kapali; eng.onclick = () => confirm("Mesajlar bu eşleşme boyunca iki taraf için de kapanır. Emin misin?") && updateDoc(doc(db, "soruEsi", es.id), { ["engel." + uid]: true }).catch(() => {});
    ana.replaceChildren(h, bugun(es), gunKart(es), kutu, eng);
    const l = ana.querySelector(".se-liste"); if (l) l.scrollTop = l.scrollHeight;
  }
  function ciz(d) { cizIc(d); if (roz && !ana.querySelector('.se-acilis')) ana.append(rozetKart()); }
  function cizIc(d) {
    son = d; bitis = d.bit; ctx.$("seSub").textContent = d.es ? "Birlikte çözüyorsunuz" : "2 günlük ortak çalışma";
    if (me.role !== "student" || me.sinifOnay !== true) return ana.replaceChildren(el("p", "se-bos", "Soru arkadaşı için sınıf öğretmeninin seni onaylaması gerekir."));
    if (d.es && d.bit > Date.now()) { let g = 0; try { g = localStorage.getItem("se_gor_" + d.es.id); } catch (_) {} return g ? eslesme(d.es) : acilis(d.es); }
    if (d.k && d.k.bekliyor) return bekliyor();
    if (d.es && d.bit) return bitisKarti(d.es);
    giris(d.k);
  }
  await izle(ctx, ciz); rozetYukle(); ctx.every(() => { if (son && son.es && son.bit > Date.now() && !ana.contains(document.activeElement)) ciz(son); }, 6e4);
}
