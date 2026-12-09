// #/soruesirapor — öğretmen: öğrencilerin bildirdiği soru arkadaşı notları. Metinler textContent ile yazılır.
import { db } from "../firebase.js";
import { collection, query, where, getDocs, getDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { el, css } from "../soruesi.js";
export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b>Soru arkadaşı bildirimleri</b><span id="srSub"></span></div></header><main id="srMain" class="se"></main>`;
export const max = "720px";
export default async function mount(ctx) {
  css(); const me = ctx.me, ana = ctx.$("srMain");
  if (me.role !== "teacher" || !me.okulId) return ana.replaceChildren(el("p", "se-bos", "Bu sayfa yalnızca öğretmenler içindir."));
  const ad = async u => { try { const d = (await getDoc(doc(db, "users", u))).data(); return d ? (d.takmaAd || d.ad) + " (" + d.sinif + "-" + d.sube + ")" : "?"; } catch (_) { return "?"; } };
  const s = await getDocs(query(collection(db, "soruEsiRapor"), where("okulId", "==", me.okulId)));
  const L = s.docs.map(d => ({ id: d.id, ...d.data() })).filter(r => r.durum !== "tamam").sort((a, b) => (b.ts ? b.ts.toMillis() : 0) - (a.ts ? a.ts.toMillis() : 0)).slice(0, 30);
  ctx.$("srSub").textContent = L.length + " açık bildirim";
  if (!L.length) return ana.replaceChildren(el("p", "se-bos", "Açık bildirim yok."));
  for (const r of L) {
    const k = el("section", "se-kart"), [y, b] = await Promise.all([ad(r.yazan), ad(r.bildiren)]), d = el("div", "se-chips");
    for (const [t, v] of [["İnceleniyor", "inceleniyor"], ["Tamamlandı", "tamam"]]) { const x = el("button", "se-chip", t); x.type = "button"; x.onclick = async () => { x.disabled = true; try { await updateDoc(doc(db, "soruEsiRapor", r.id), { durum: v }); if (v === "tamam") k.remove(); } catch (_) { x.disabled = false; } }; d.append(x); }
    k.append(el("p", "se-gs", "“" + r.metin + "”"), el("p", "se-bos", "Yazan: " + y + " · Bildiren: " + b + " · Durum: " + r.durum), d); ana.append(k);
  }
}
