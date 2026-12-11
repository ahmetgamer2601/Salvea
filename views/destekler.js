// #/destekler — öğretmen/yönetici destek kutusu. Metinler textContent ile yazılır.
import { db } from "../firebase.js";
import { bildir } from "../push.js";
import { collection, query, where, orderBy, limit, doc, writeBatch, updateDoc, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Destek kutusu</b><span id="dkSub">Öğrenci mesajları</span></div></header><main class="mr" id="dkAna"></main>`;
export const max = "720px";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const once = ts => { const d = ts && ts.toMillis ? Date.now() - ts.toMillis() : 0, dk = Math.round(d / 6e4); return dk < 1 ? "şimdi" : dk < 60 ? dk + " dk" : dk < 1440 ? Math.round(dk / 60) + " sa" : Math.round(dk / 1440) + " gün"; };
export default async function mount(ctx) {
  if (!document.getElementById("mr-css")) { const l = el("link"); l.id = "mr-css"; l.rel = "stylesheet"; l.href = "merkez.css"; document.head.append(l); }
  const me = ctx.me, ana = ctx.$("dkAna"); let liste = [], acik = null, unM = null, sonG = 0, filt = "acik", ara = "";
  const onay = (b, f) => { const t0 = b.textContent; let bek = 0; b.onclick = () => { if (!bek) { bek = 1; b.textContent = "Emin misin? Tekrar dokun"; b.classList.add("tehlike"); setTimeout(() => { bek = 0; b.textContent = t0; b.classList.remove("tehlike"); }, 3500); } else f(); }; };
  async function sil(id) { for (;;) { const ms = await getDocs(query(collection(db, "destek", id, "mesajlar"), limit(400))), b = writeBatch(db); ms.forEach(x => b.delete(x.ref)); if (ms.size < 400) { b.delete(doc(db, "destek", id)); await b.commit(); return; } await b.commit(); } }
  if (me.role !== "teacher" || (!me.okulId && !me.admin)) return ana.replaceChildren(el("p", "mr-bos", "Bu sayfa yalnızca öğretmenler ve yönetici içindir."));
  function cizListe() {
    const a = liste.filter(x => x.durum === "acik" && x.okuYon === false).length; ctx.$("dkSub").textContent = a ? a + " yeni mesaj" : "Yeni mesaj yok";
    const bar = el("div", "dk-filtre"), say = f => liste.filter(x => f === "hepsi" || (f === "kapali") === (x.durum === "kapali")).length;
    [["acik", "Açık"], ["kapali", "Kapalı"], ["hepsi", "Tümü"]].forEach(([f, t]) => { const c = el("button", "mr-chip", t + " · " + say(f)); c.type = "button"; c.setAttribute("aria-pressed", String(filt === f)); c.onclick = () => { filt = f; cizListe(); }; bar.append(c); });
    const ip = el("input", "dk-ara"); ip.type = "search"; ip.placeholder = "İsim ara"; ip.value = ara; ip.setAttribute("aria-label", "İsim ara"); ip.oninput = () => { ara = ip.value; const p = ip.selectionStart; cizListe(); const n2 = ana.querySelector(".dk-ara"); n2.focus(); n2.setSelectionRange(p, p); };
    const L = liste.filter(x => (filt === "hepsi" || (filt === "kapali") === (x.durum === "kapali")) && (x.ad || "").toLowerCase().includes(ara.toLowerCase())), k = el("div", "mr-liste");
    L.forEach((t, i) => { const b = el("button", "mr-satir dk" + (t.okuYon === false ? " yeni" : "")); b.type = "button"; b.style.animationDelay = Math.min(i, 8) * 40 + "ms"; const av = el("span", "mr-ik", (t.ad || "?")[0].toUpperCase()), m = el("div"); m.append(el("b", "", t.ad + " · " + t.sinif), el("small", "", (t.sonRol === "yon" ? "Sen: " : "") + t.son)); b.append(av, m, el("small", "dk-z", once(t.sonTs) + (t.durum === "kapali" ? " · kapalı" : ""))); b.onclick = () => ac(t); k.append(b); });
    if (!L.length) k.append(el("p", "mr-bos", liste.length ? "Bu filtrede görüşme yok." : "Henüz destek mesajı yok."));
    const kap = liste.filter(x => x.durum === "kapali"), alt = el("div", "dk-alt");
    if (kap.length) { const t = el("button", "mr-chip", "Kapalıları temizle (" + kap.length + ")"); t.type = "button"; onay(t, async () => { t.disabled = true; try { for (const x of kap) await sil(x.id); } catch (_) {} }); alt.append(t); }
    ana.replaceChildren(bar, ip, k, alt);
  }
  function ac(t) {
    acik = t.id; if (t.okuYon === false) updateDoc(doc(db, "destek", t.id), { okuYon: true }).catch(() => {});
    const geri = el("button", "mr-chip", "‹ Tüm görüşmeler"); geri.type = "button"; geri.onclick = () => { acik = null; if (unM) unM(); unM = null; cizListe(); };
    const kp = el("button", "mr-chip", t.durum === "kapali" ? "Yeniden aç" : "Görüşmeyi kapat"); kp.type = "button"; kp.onclick = async () => { kp.disabled = true; try { await updateDoc(doc(db, "destek", t.id), { durum: t.durum === "kapali" ? "acik" : "kapali" }); t.durum = t.durum === "kapali" ? "acik" : "kapali"; kp.textContent = t.durum === "kapali" ? "Yeniden aç" : "Görüşmeyi kapat"; } catch (_) {} kp.disabled = false; };
    const ust = el("div", "mr-chat-bas"), bm = el("div"); bm.append(el("b", "", t.ad), el("small", "", t.sinif)); ust.append(el("span", "mr-chat-av", (t.ad || "?")[0].toUpperCase()), bm);
    const ml = el("div", "mr-ml"), ta = el("textarea"), g = el("button", "mr-btn k", "Yanıtla"), du = el("p", "mr-not"), yz = el("div", "mr-yaz"); ta.maxLength = 500; ta.rows = 2; ta.placeholder = "Yanıtını yaz..."; g.type = "button"; yz.append(ta, g);
    const sl = el("button", "mr-chip", "Kaydı sil"); sl.type = "button"; onay(sl, async () => { sl.disabled = true; try { await sil(t.id); acik = null; if (unM) unM(); unM = null; cizListe(); } catch (_) { sl.disabled = false; sl.textContent = "Silinemedi"; } });
    const bar = el("div", "dk-bar"); bar.append(geri, kp, sl);
    if (unM) unM(); unM = ctx.snap(query(collection(db, "destek", t.id, "mesajlar"), orderBy("ts", "desc"), limit(50)), s => { ml.replaceChildren(); s.docs.map(d => d.data()).reverse().forEach(x => { const b = el("div", "mr-m" + (x.rol === "yon" ? " ben" : "")); b.append(el("small", "", x.rol === "yon" ? x.ad + " · Destek" : x.ad), el("span", "", x.metin)); ml.append(b); }); ml.scrollTop = ml.scrollHeight; });
    g.onclick = async () => { const m = ta.value.trim(); if (!m || Date.now() - sonG < 1500) return; sonG = Date.now(); g.disabled = true;
      try { const b = writeBatch(db); b.set(doc(collection(db, "destek", t.id, "mesajlar")), { uid: me.uid, ad: me.ad + " " + me.soyad, rol: "yon", metin: m, ts: serverTimestamp() });
        b.update(doc(db, "destek", t.id), { durum: "acik", son: m.slice(0, 120), sonRol: "yon", sonTs: serverTimestamp(), okuOgr: false, okuYon: true }); await b.commit(); ta.value = ""; du.textContent = ""; bildir("destekBildir", { id: t.id }).catch(() => {}); }
      catch (_) { du.textContent = "Gönderilemedi, tekrar dene."; } g.disabled = false; };
    const k = el("div", "mr-chat"); k.append(bar, ust, ml, yz, du); ana.replaceChildren(k);
  }
  const q0 = me.admin ? collection(db, "destek") : query(collection(db, "destek"), where("okulId", "==", me.okulId));
  ctx.snap(q0, s => { liste = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.sonTs ? b.sonTs.toMillis() : 0) - (a.sonTs ? a.sonTs.toMillis() : 0)).slice(0, 60); if (!acik) cizListe(); }, () => ana.replaceChildren(el("p", "mr-bos", "Mesajlar yüklenemedi.")));
}
