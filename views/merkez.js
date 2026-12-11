// #/merkez — Bildirimler, Tercihler, Yardım, Destek. Metinler textContent ile yazılır.
import { db } from "../firebase.js";
import { bildir } from "../push.js";
import { doc, collection, query, orderBy, limit, writeBatch, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Merkez</b><span>Bildirim, yardım ve destek</span></div></header><main class="mr" id="mrAna"></main>`;
export const max = "720px";
const NS = "http://www.w3.org/2000/svg";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const ic = d => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); p.setAttribute("d", d); s.append(p); return s; };
const IC = { bell: "M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0", chat: "M4 5h16v11H9l-5 4z", pen: "M4 20l1-5L16 4l4 4L9 19z", help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01", set: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6", people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M17 10a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2 5 5" };
const SEK = [["bildirim", "Bildirimler"], ["tercih", "Tercihler"], ["yardim", "Yardım"], ["destek", "Destek"]];
const SSS = [
  ["Soru arkadaşı nasıl çalışır?", "Katıl dediğinde okuldan rastgele biriyle (bazen üç kişilik grup) 2 gün eşleşirsin. Soru çözdükçe ortak hedef dolar, günün ortak sorusunu birlikte cevaplarsınız, hazır mesajlarla destekleşirsiniz."],
  ["Neden eşleşmedim?", "Katıl'a basman ve sınıf öğretmeninin seni onaylamış olması gerekir. Eşleşmeler 08.00–22.00 arasında birkaç dakikada bir yapılır. Tek kişi kalırsan yeni biri katılana kadar beklersin."],
  ["Bildirim gelmiyor.", "iPhone'da önce Salvea'yı ana ekrana ekle, sonra Ayarlar'dan bildirimleri aç. 22.00–08.00 arası soru arkadaşı bildirimleri sessizdir."],
  ["Sayfa kapanıyor veya donuyor.", "Tercihler sekmesinden Hafif modu aç. Ağır görselleri ve animasyonları kapatır."],
  ["Mesajlarımı kimler görür?", "Soru arkadaşı mesajlarını yalnızca eşin görür. Bildirdiğin bir not öğretmenlerine iletilir. Destek sekmesinden yazdıkların isminle öğretmenlerine ulaşır."],
  ["Görüşümü nasıl iletirim?", "Destek sekmesine yaz. Görüş, sorun ve öneri seçeneklerinden birini seçebilirsin."]
];
// Her sekmeye kendine özgü, animasyonlu SVG başlık (yalnızca transform/opacity)
const HERO = {
  bildirim: ["Haberler tek yerde", "Duyurular, sohbet ve soru arkadaşı", [["path", { d: "M20 42c0-13 4-22 12-22s12 9 12 22l4 6H16z", class: "s1 mr-cal" }], ["circle", { cx: 32, cy: 54, r: 4, class: "f1 mr-cal" }], ["path", { d: "M12 22c-2 4-2 8 0 12M52 22c2 4 2 8 0 12", class: "s2" }]]],
  tercih: ["Sana göre ayarla", "Bildirim ve görünüm tercihlerin", [["path", { d: "M10 20h44M10 32h44M10 44h44", class: "s2" }], ["circle", { cx: 18, cy: 20, r: 5, class: "f1 mr-kay" }], ["circle", { cx: 18, cy: 32, r: 5, class: "f2 mr-kay b" }], ["circle", { cx: 18, cy: 44, r: 5, class: "f1 mr-kay c" }]]],
  yardim: ["Takıldığın yer mi var?", "Sık sorulanlar burada", [["circle", { cx: 32, cy: 32, r: 18, class: "s1" }], ["path", { d: "M26 28a6 6 0 1 1 8 5.5c-1.5.8-2 1.8-2 3.5M32 44h.01", class: "s1" }], ["g", { class: "mr-yor" }, [["circle", { cx: 32, cy: 8, r: 3.5, class: "f2" }]]]]],
  destek: ["Bize ulaş", "Öğretmenlerin ve yönetim yanıt verir", [["path", { d: "M10 14h30v20H22l-10 8z", class: "s1" }], ["path", { d: "M30 30h24v17H45l-9 8z", class: "s2" }], ["circle", { cx: 18, cy: 24, r: 2, class: "f1 mr-nok" }], ["circle", { cx: 25, cy: 24, r: 2, class: "f1 mr-nok b" }], ["circle", { cx: 32, cy: 24, r: 2, class: "f1 mr-nok c" }]]]
};
function svgYap(parca, ust) { for (const [t, a, ic2] of parca) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (ic2) svgYap(ic2, e); ust.append(e); } return ust; }
function hero(k) { const [a, b, p] = HERO[k], h = el("div", "mr-hero"), s = document.createElementNS(NS, "svg"), m = el("div"); s.setAttribute("viewBox", "0 0 64 64"); s.setAttribute("aria-hidden", "true"); svgYap(p, s); m.append(el("h2", "", a), el("p", "", b)); h.append(s, m); return h; }
export default async function mount(ctx) {
  if (!document.getElementById("mr-css")) { const l = el("link"); l.id = "mr-css"; l.rel = "stylesheet"; l.href = "merkez.css"; document.head.append(l); }
  const me = ctx.me, ana = ctx.$("mrAna"), ogr = me.role === "student";
  let aktif = Math.max(0, SEK.findIndex(x => x[0] === ctx.query.get("sekme")));
  const bar = el("div", "mr-bar"), gos = el("i", "mr-gos"), icerik = el("div", "mr-icerik"); bar.setAttribute("role", "tablist"); bar.append(gos);
  const satir = (ikon, a, b, h, f) => { const x = el(h ? "a" : "button", "mr-satir"); if (h) x.href = h; else x.type = "button"; const s = el("span", "mr-ik"); s.append(ic(IC[ikon])); const m = el("div"); m.append(el("b", "", a), el("small", "", b)); x.append(s, m, el("span", "mr-ok", "›")); if (f) x.onclick = f; return x; };
  const sekmeler = {
    bildirim() { const k = el("div", "mr-liste"); k.append(satir("bell", "Duyurular", "Öğretmenlerinden ve yönetimden gelen duyurular", "#/duyuru"), satir("chat", "Sohbet", "Sınıf ve birebir mesajların", "#/sohbet")); if (ogr) k.append(satir("people", "Soru arkadaşı", "Eşin, ortak hedef ve günün sorusu", "#/soruesi")); return k; },
    tercih() {
      const k = el("div", "mr-liste"); k.append(satir("set", "Bildirim ve sohbet ayarları", "Bildirim türleri, sohbet teması", "#/ayarlar"));
      let acik = false; try { acik = (+localStorage.getItem("sq_hafif") || 0) > Date.now(); } catch (_) {}
      const r = el("div", "mr-satir"), s = el("span", "mr-ik"), m = el("div"), sw = el("button", "mr-sw"); s.append(ic(IC.set)); m.append(el("b", "", "Hafif mod"), el("small", "", "Telefonun yavaşsa ya da sayfa kapanıyorsa: görsel ve animasyonları kapatır")); sw.type = "button"; sw.setAttribute("role", "switch"); sw.setAttribute("aria-checked", String(acik)); sw.append(el("i"));
      sw.onclick = () => { acik = !acik; try { acik ? localStorage.setItem("sq_hafif", String(Date.now() + 864e5 * 30)) : localStorage.removeItem("sq_hafif"); } catch (_) {} sw.setAttribute("aria-checked", String(acik)); };
      r.append(s, m, sw); k.append(r); return k;
    },
    yardim() { const k = el("div", "mr-liste"); SSS.forEach(([q, a], i) => { const d = el("details", "mr-sss"); d.style.animationDelay = i * 60 + "ms"; d.append(el("summary", "", q), el("p", "", a)); k.append(d); }); return k; },
    destek() {
      const k = el("div", "mr-chat"); if (!ogr) { k.append(el("p", "mr-bos", "Öğrencilerin yazdıkları Destek kutusunda görünür.")); return k; }
      const bas = el("div", "mr-chat-bas"), av = el("span", "mr-chat-av"), bm = el("div"); av.append(ic(IC.chat)); bm.append(el("b", "", "Destek ekibi"), el("small", "", "Öğretmenlerin ve yönetim yanıt verir · yanıt anında gelmeyebilir")); const kp = el("button", "mr-chip mr-kapat", "Görüşmeyi kapat"); kp.type = "button"; kp.hidden = true; kp.onclick = () => updateDoc(doc(db, "destek", me.uid), { durum: "kapali" }).catch(() => {}); bas.append(av, bm, kp);
      const liste = el("div", "mr-ml"), yz = el("div", "mr-yaz"), ta = el("textarea"), g = el("button", "mr-btn k", "Gönder"), du = el("p", "mr-not"), tRef = doc(db, "destek", me.uid); let sonG = 0;
      ta.maxLength = 500; ta.rows = 2; ta.placeholder = "Mesajını yaz..."; ta.setAttribute("aria-label", "Mesajın"); g.type = "button"; du.setAttribute("aria-live", "polite"); yz.append(ta, g);
      ctx.snap(tRef, s => { const t = s.data(); kp.hidden = !(t && t.durum === "acik"); if (t && t.okuOgr === false) updateDoc(tRef, { okuOgr: true }).catch(() => {}); if (t && t.durum === "kapali") du.textContent = "Bu görüşme kapatıldı. Yeni bir mesaj yazarsan yeniden açılır."; }, () => {});
      ctx.snap(query(collection(db, "destek", me.uid, "mesajlar"), orderBy("ts", "desc"), limit(50)), s => {
        liste.replaceChildren(); const L = s.docs.map(d => d.data()).reverse();
        if (!L.length) { const b = el("div", "mr-bosk"); b.append(el("b", "", "Merhaba! Nasıl yardımcı olabiliriz?"), el("small", "", "Bir sorun, görüş ya da önerini yaz. Mesajın isminle iletilir.")); const c = el("div", "mr-chips"); ["Görüş", "Sorun", "Öneri"].forEach(t => { const x = el("button", "mr-chip", t); x.type = "button"; x.onclick = () => { ta.value = "[" + t + "] "; ta.focus(); }; c.append(x); }); b.append(c); liste.append(b); }
        L.forEach(x => { const b = el("div", "mr-m" + (x.rol === "ogr" ? " ben" : "")); if (x.rol !== "ogr") b.append(el("small", "", x.ad + " · Destek")); b.append(el("span", "", x.metin)); liste.append(b); }); liste.scrollTop = liste.scrollHeight; }, () => {});
      g.onclick = async () => {
        const t = ta.value.trim(); if (!t || !me.okulId || Date.now() - sonG < 2000) return; sonG = Date.now(); g.disabled = true;
        try { const b = writeBatch(db); b.set(doc(collection(db, "destek", me.uid, "mesajlar")), { uid: me.uid, ad: me.ad + " " + me.soyad, rol: "ogr", metin: t, ts: serverTimestamp() });
          b.set(tRef, { okulId: me.okulId, ad: me.ad + " " + me.soyad, sinif: me.sinif + "-" + me.sube, durum: "acik", son: t.slice(0, 120), sonRol: "ogr", sonTs: serverTimestamp(), okuOgr: true, okuYon: false }, { merge: true }); await b.commit(); ta.value = ""; du.textContent = ""; bildir("destekBildir", { id: me.uid }).catch(() => {}); }
        catch (_) { du.textContent = "Gönderilemedi. Bağlantını kontrol edip tekrar dene."; } g.disabled = false; };
      k.append(bas, liste, yz, du); return k;
    }
  };
  const ciz = i => { const onc = aktif; aktif = i; ana.style.setProperty("--i", i); bar.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-selected", String(j === i))); const e = sekmeler[SEK[i][0]](), w = el("div", "mr-sar " + (i >= onc ? "mr-sag" : "mr-sol")); w.append(hero(SEK[i][0]), e); icerik.replaceChildren(w); };
  SEK.forEach(([k, t], i) => { const b = el("button", "", t); b.type = "button"; b.setAttribute("role", "tab"); b.onclick = () => ciz(i); bar.append(b); });
  ana.append(bar, icerik); ciz(aktif);
}
