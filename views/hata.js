// 404 ve "sayfa yüklenemedi" ekranı. Metinler textContent ile yazılır.
export const html = `<section class="ht" id="ht"></section>`;
export const max = "560px";
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export default async function mount(ctx) {
  if (!document.getElementById("mr-css")) { const l = el("link"); l.id = "mr-css"; l.rel = "stylesheet"; l.href = "merkez.css?v=4"; document.head.append(l); }
  const d = ctx.$("ht"), yok = ctx.tur === "404", me = ctx.me;
  const kod = el("div", "ht-kod"); (yok ? "404" : "!").split("").forEach((c, i) => { const s = el("span", "", c); s.style.animationDelay = i * 120 + "ms"; kod.append(s); });
  d.append(kod, el("h1", "", yok ? "Bu sayfa bulunamadı" : navigator.onLine ? "Sayfa yüklenemedi" : "İnternet bağlantın yok"),
    el("p", "", yok ? "Aradığın sayfa taşınmış ya da hiç olmamış olabilir. Ana sayfadan devam edebilirsin." : "Bağlantın zayıf olabilir ya da sayfa beklenmedik bir sorunla karşılaştı. Aşağıdakilerden birini dene."));
  const b = el("div", "ht-btn"), dugme = (t, f, ana) => { const x = el("button", ana ? "mr-btn" : "mr-btn ikinci", t); x.type = "button"; x.onclick = f; b.append(x); };
  dugme("Ana sayfaya dön", () => ctx.go(me.role === "teacher" ? "home" : "akis"), true);
  dugme("Yeniden dene", () => location.reload());
  if (!yok) dugme("Hafif modda aç", () => { try { localStorage.setItem("sq_hafif", String(Date.now() + 864e5)); } catch (_) {} location.hash = "#/" + (me.role === "teacher" ? "home" : "akis"); location.reload(); });
  dugme("Bize ulaş", () => ctx.go("merkez", "sekme=destek"));
  d.append(b);
  if (ctx.ayrinti) { const dt = el("details", "ht-ayr"); dt.append(el("summary", "", "Teknik ayrıntı"), el("code", "", String(ctx.ayrinti).slice(0, 200))); d.append(dt); }
}
