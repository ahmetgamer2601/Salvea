// Ana ekranda canlı Salvion yarışması bandı. Canlı yarışma yoksa hiçbir şey çizilmez; × ile o yarışma için kapatılır.
// Öğrenci: tüm okula açık ve kendi sınıfına açık canlı yarışmaları dinler. Öğretmen/yönetici: okuldaki tüm canlı yarışmalar.
import { db } from "./firebase.js";
import { collection, query, where } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export function salvionBant(ctx) {
  const me = ctx.me, host = ctx.root; if (!me || !me.okulId || !host) return;
  const yonetici = me.role === "teacher" || me.admin === true, anahtar = "salvion_bant_" + me.uid;
  const kapali = () => { try { return new Set(JSON.parse(localStorage.getItem(anahtar) || "[]")); } catch (_) { return new Set(); } };
  const kapat = id => { try { const k = kapali(); k.add(id); localStorage.setItem(anahtar, JSON.stringify([...k].slice(-50))); } catch (_) {} };
  const yer = el("div", "sv-bant-yer"); host.prepend(yer);
  const kaynak = new Map();
  function ciz() {
    const kz = kapali(), L = [...kaynak.values()].flatMap(m => [...m.values()]).filter(e => e.stil === "salvion" && !kz.has(e.id)).sort((a, b) => (b.baslangic || 0) - (a.baslangic || 0)), e = L[0];
    if (!e) return yer.replaceChildren();
    if (yer.firstChild && yer.firstChild.dataset.id === e.id) return;
    const b = el("article", "sv-bant"), link = el("a", "sv-bant-link"), x = el("button", "sv-bant-x", "×"), ben = e.olusturan === me.uid;
    b.dataset.id = e.id; link.href = "#/salvion?id=" + encodeURIComponent(e.id);
    const ust = el("div", "sv-bant-ust"); ust.append(el("i", "sv-bant-nokta"), el("span", "", "CANLI · SALVION"));
    const orta = el("div", "sv-bant-orta"); orta.append(ust, el("b", "", e.baslik), el("small", "", (e.sorular || []).length + " soru · " + (ben ? "odayı yönet" : "katılmak için dokun")));
    link.append(orta, el("span", "sv-bant-btn", ben ? "Odaya git" : "Katıl"));
    x.type = "button"; x.setAttribute("aria-label", "Bandı kapat"); x.onclick = () => { kapat(e.id); b.classList.add("kapan"); setTimeout(() => { if (b.isConnected) ciz(); }, 260); };
    b.append(link, x); yer.replaceChildren(b);
  }
  const c = collection(db, "etkinlikler"), A = where("okulId", "==", me.okulId), B = where("durum", "==", "canli");
  const sor = yonetici ? [query(c, A, B)] : [query(c, A, B, where("kapsam", "==", "okul")), ...(me.sinif ? [query(c, A, B, where("siniflar", "array-contains", me.sinif + "-" + me.sube))] : [])];
  sor.forEach((q, i) => ctx.snap(q, s => { kaynak.set(i, new Map(s.docs.map(d => [d.id, { id: d.id, ...d.data() }]))); ciz(); }, () => {}));
}
