// Ana ekran: kulüp seçimi sorusu ve 14 gün içindeki kulüp haftası.
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { hafta, kalan } from "./kulup-veri.js";
export async function kulupBant(ctx) {
  try {
    const me = ctx.me; if (me.role !== "student" || !me.okulId) return;
    const u = (await getDoc(doc(db, "kulupUyelik", me.uid))).data(); let metin;
    if (!u) { if (!(await getDoc(doc(db, "kulupAyar", me.okulId))).data()?.tamam) return; metin = "Okulda hangi kulüptesin? Seçmek için dokun."; }
    else { const h = hafta(u.kulup.slice(me.okulId.length + 1)); if (!h || kalan(h.tarih) > 14) return; metin = `Kulübün için ${h.baslik} yaklaşıyor: ${Math.max(0, kalan(h.tarih))} gün`; }
    const b = document.createElement("a"); b.href = "#/kulup"; b.textContent = metin; b.style.cssText = "display:block;margin:10px 0;padding:14px 18px;border-radius:18px;background:linear-gradient(120deg,#2f6f55,#1f4d3b);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 5px 0 #14362a";
    if (ctx.root.isConnected) ctx.root.prepend(b);
  } catch (_) {}
}
