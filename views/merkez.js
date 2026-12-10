// #/merkez — Bildirimler, Tercihler, Yardım, Destek. Metinler textContent ile yazılır.
import { db } from "../firebase.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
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
      const k = el("div", "mr-destek"); if (!ogr) { k.append(el("p", "mr-bos", "Öğrencilerin yazdıkları öğretmen panelinde görünür.")); return k; }
      let tur = "Görüş"; const chips = el("div", "mr-chips");
      ["Görüş", "Sorun", "Öneri", "Diğer"].forEach((t, i) => { const c = el("button", "mr-chip", t); c.type = "button"; c.setAttribute("aria-pressed", String(i === 0)); c.onclick = () => { tur = t; chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === c))); }; chips.append(c); });
      const ta = el("textarea"); ta.maxLength = 260; ta.rows = 5; ta.placeholder = "Ne söylemek istersin? Öğretmenlerin okuyacak."; ta.setAttribute("aria-label", "Mesajın");
      const sy = el("small", "mr-say", "0 / 260"); ta.oninput = () => { sy.textContent = ta.value.length + " / 260"; };
      const g = el("button", "mr-btn", "Gönder"); g.type = "button"; const du = el("p", "mr-not", "Mesajın isminle sınıf öğretmenlerine ve yöneticiye ulaşır."); du.setAttribute("aria-live", "polite");
      g.onclick = async () => {
        const t = ta.value.trim(); if (!t || !me.okulId) return; try { if (Date.now() - (+localStorage.getItem("mr_son") || 0) < 12e4) { du.textContent = "Biraz bekle, az önce bir mesaj gönderdin."; return; } } catch (_) {}
        g.disabled = true;
        try { await setDoc(doc(db, "yardim", me.uid + "_" + Date.now()), { uid: me.uid, okulId: me.okulId, ad: me.ad + " " + me.soyad, sinif: me.sinif + "-" + me.sube, not: ("[" + tur + "] " + t).slice(0, 300), durum: "yeni", tarih: serverTimestamp() });
          try { localStorage.setItem("mr_son", String(Date.now())); } catch (_) {}
          k.replaceChildren(el("div", "mr-tik", "✓"), el("h3", "", "Mesajın iletildi"), el("p", "mr-bos", "En kısa sürede dönüş yapılır. Teşekkürler!")); }
        catch (_) { g.disabled = false; du.textContent = "Gönderilemedi. Bağlantını kontrol edip tekrar dene."; }
      };
      k.append(el("h3", "", "Bize ulaş"), el("p", "mr-bos", "Bir sorun mu yaşıyorsun, bir fikrin mi var? Buradan yaz."), chips, ta, sy, g, du); return k;
    }
  };
  const ciz = i => { aktif = i; ana.style.setProperty("--i", i); bar.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-selected", String(j === i))); const e = sekmeler[SEK[i][0]](); e.classList.add("mr-gir"); icerik.replaceChildren(e); };
  SEK.forEach(([k, t], i) => { const b = el("button", "", t); b.type = "button"; b.setAttribute("role", "tab"); b.onclick = () => ciz(i); bar.append(b); });
  ana.append(bar, icerik); ciz(aktif);
}
