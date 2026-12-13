// Ana ekran: kulüp seçimi sorusu ve 14 gün içindeki kulüp haftası.
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { hafta, kalan } from "./kulup-veri.js";
export async function kulupBant(ctx) {
  try {
    const me = ctx.me; if (me.role !== "student" || !me.okulId) return;
    const u = (await getDoc(doc(db, "kulupUyelik", me.uid))).data(); let metin;
    if (!u) { if (!(await getDoc(doc(db, "kulupAyar", me.okulId))).data()?.tamam || document.getElementById("kl-uyari")) return;
      const p = document.createElement("div"), k = document.createElement("div"), h = document.createElement("h2"), git = document.createElement("a"), sonra = document.createElement("button");
      p.id = "kl-uyari"; p.setAttribute("role", "dialog"); p.style.cssText = "position:fixed;inset:0;z-index:995;display:grid;place-items:center;padding:20px;background:#0e2219d9";
      k.style.cssText = "width:min(100%,360px);display:grid;gap:14px;padding:28px 22px;border-radius:28px;text-align:center;background:#fffaf0;color:#1f3d31;box-shadow:0 20px 50px #0007";
      h.textContent = "Kulübünü seç! Okulda hangi kulüptesin?"; git.textContent = "Kulübümü seç"; git.href = "#/kulup"; git.style.cssText = "padding:14px;border-radius:16px;background:#2f6f55;color:#fff;font-weight:800;text-decoration:none"; sonra.textContent = "Sonra"; sonra.style.cssText = "border:0;background:none;color:inherit;padding:8px";
      git.onclick = sonra.onclick = () => p.remove(); k.append(h, git, sonra); p.append(k); document.body.append(p); return; }
    else { const h = hafta(u.kulup.slice(me.okulId.length + 1)); if (!h || kalan(h.tarih) > 14) return; metin = `Kulübün için ${h.baslik} yaklaşıyor: ${Math.max(0, kalan(h.tarih))} gün`; }
    const b = document.createElement("a"); b.href = "#/kulup"; b.textContent = metin; b.style.cssText = "display:block;margin:10px 0;padding:14px 18px;border-radius:18px;background:linear-gradient(120deg,#2f6f55,#1f4d3b);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 5px 0 #14362a";
    if (ctx.root.isConnected) ctx.root.prepend(b);
  } catch (_) {}
}
