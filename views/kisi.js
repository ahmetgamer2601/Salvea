// Görünüm: profil (app.js yönlendiricisi tarafından yüklenir)
import { db } from "../firebase.js";
import { bellekten, DK } from "../okuma.js";
import { getProfile, setAvatar } from "../profilveri.js";
import { alevHaritasi, alevOku, alevUygula } from "../soruesi.js";
import { rozetSerit, rozetHazir, rcss } from "../rozetler.js";
import { collection, query, where, getDoc, doc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

export const html = `<header class="top"><div class="tile"><img src="logo.png" alt="Salvea"></div><div><b id="hi">Kişiler</b><span id="sc"></span></div></header>
<div id="app"></div>`;
export const max = "760px";

export default async function mount(ctx) {
  const me = ctx.me;
  const $ = ctx.$, teacher = me.role === "teacher";
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const empty = t => el("div", "empty", t);
  $("sc").textContent = me.okul || "";
  const uid = ctx.query.get("u");
  if (!me.okulId) $("app").replaceChildren(empty("Okulun henüz yönetici tarafından eşleştirilmedi."));
  else uid ? one(uid) : list();

  async function mine() { const p = await getProfile(me.uid, teacher); return p.empty || p.denied ? { ilgiler: [] } : p; }

  /* ---------- Öğretmen profili ---------- */
  function ogretmenGoster(u, t, back) {
    const parts = [back], head = el("div", "pf"), av = el("div", "av"), i = el("div"); setAvatar(av, t.foto, t.ad);
    const nm = el("b", "", t.ad); nm.style.cssText = "font-family:var(--serif);font-size:1.6rem;font-weight:500;display:block"; i.append(nm, el("small", "hint", t.brans || "Rehber öğretmen")); head.append(av, i); parts.push(head);
    if (t.tanitim) parts.push(el("h2", "s", "Hakkında"), el("p", "", t.tanitim));
    if (u !== me.uid) { const a = el("a", "btn sm", "Mesaj yaz"); a.href = "sohbet.html?dm=" + encodeURIComponent(u); a.style.cssText = "text-decoration:none;display:inline-block;margin-top:18px"; parts.push(a); }
    $("app").replaceChildren(...parts);
  }

  /* ---------- Tek profil ---------- */
  // Öğrenci, okulundaki herkese yazabilir (sınıfına onaylandıysa)
  const yazTus = u => { if (u === me.uid || (!teacher && me.sinifOnay !== true)) return []; const a = el("a", "pf-btn", "Mesaj yaz"); a.href = "sohbet.html?dm=" + encodeURIComponent(u); return [a]; };
  async function one(u) {
    $("hi").textContent = "Profil";
    const [p, my] = await Promise.all([getProfile(u, teacher), mine()]);
    const back = el("a", "link", "← Tüm kişiler"); back.href = "profil.html";
    if (p.denied || p.empty) { let t = null; try { const d = await getDoc(doc(db, "ogretmenler", u)); if (d.exists()) t = d.data(); } catch (_) {} if (t) return ogretmenGoster(u, t, back); }
    if (p.denied) return $("app").replaceChildren(back, empty(u === me.uid ? "Profilin okunamadı." : "Bu kişi profilini paylaşmamış."), ...yazTus(u));
    if (p.empty) return $("app").replaceChildren(back, empty("Bu kişi henüz profilini doldurmamış."), ...yazTus(u));
    let ad = p.takmaAd || "Öğrenci", alt = p.sinif ? p.sinif + ". sınıf" : "";
    if (teacher) { try { const x = (await getDoc(doc(db, "users", u))).data(); if (x) { ad = x.ad + " " + x.soyad; alt = x.sinif + "-" + x.sube; } } catch (_) {} }
    rcss(); let sn = 0;
    const parts = [back], hero = el("section", "pf-hero"), avw = el("div", "pf-av"), av = el("div", "av"), ib = el("div", "pf-bilgi"), ch = el("div", "pf-chiplar");
    setAvatar(av, p.foto, ad); avw.append(av); ch.append(el("span", "pf-chip", alt || "Öğrenci"));
    alevOku(u).then(async r => { if (!r) return; await rozetHazir(); if (r.alev) { avw.classList.add("alev" + r.alev); ch.append(el("span", "pf-chip alev", "Alev " + r.alev + " · " + r.toplam + " soru")); }
      if (r.rozet && r.rozet.length) { const a = el("a", "pf-roz"); a.href = "#/rozetler"; a.title = "Tüm rozetler"; a.append(rozetSerit(r.rozet, 34)); ib.append(a); } });
    ib.append(el("h1", "pf-ad", ad), ch); hero.append(avw, ib); parts.push(hero);
    const mineSet = new Set(my.ilgiler || []), ortak = (p.ilgiler || []).filter(x => mineSet.has(x));
    if (u !== me.uid && ortak.length) { const n = el("div", "pf-ortak"); n.append(el("b", "", "Ortak ilgi alanınız var"), el("span", "", ortak.join(", ") + " · konuşmak için güzel bir başlangıç!")); parts.push(n); }
    const kart = (t, node) => { const c = el("section", "pf-kart"); c.style.animationDelay = (++sn * 70) + "ms"; c.append(el("h3", "", t), node); parts.push(c); };
    const chipler = (L, on) => { const c = el("div", "pf-chips"); L.forEach(x => c.append(el("span", "pf-c" + (on && on.includes(x) ? " on" : ""), x))); return c; };
    if (p.tanitim) kart("Hakkında", el("p", "", p.tanitim));
    if ((p.ilgiler || []).length) kart("İlgi alanları", chipler(p.ilgiler, ortak));
    if ((p.aktiviteler || []).length) kart("Birlikte yapmak istedikleri", chipler(p.aktiviteler));
    if (p.bilgi) kart("İlginç bir şey", el("p", "pf-alinti", p.bilgi));
    if (u === me.uid) { const a = el("a", "pf-btn", "Profilimi düzenle"); a.href = "student.html"; parts.push(a); }
    else if (teacher) { const a = el("a", "pf-btn", "Mesaj yaz"); a.href = "sohbet.html?dm=" + encodeURIComponent(u); parts.push(a); }
    else { parts.push(...yazTus(u)); const c = el("section", "pf-kart"); c.append(el("h3", "", "Bir sorun mu var?"), el("p", "", "Rehber öğretmenine sohbetten yazabilirsin.")); const a = el("a", "pf-btn ikinci", "Sohbete git"); a.href = "sohbet.html"; c.append(a); parts.push(c); }
    $("app").replaceChildren(...parts);
  }

  /* ---------- Okuldakiler ---------- */
  async function list() {
    $("hi").textContent = "Okuldakiler";
    let rows = [];
    try { rows = (await bellekten("acikProfiller", 10 * DK, query(collection(db, "profiller"), where("okulId", "==", me.okulId), where("herkeseAcik", "==", true)))).docs.map(d => ({ uid: d.id, ...d.data() })).filter(p => p.uid !== me.uid); }
    catch (e) { return S.show("Liste okunamadı. Firestore kurallarını güncellediğinden emin ol. (" + (e.code || e.message) + ")"); }
    const AL = await alevHaritasi(me.okulId), my = await mine(), mineSet = new Set(my.ilgiler || []);
    const day = Math.floor(Date.now() / 864e5), h = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, day);
    rows.sort((a, b) => h(a.uid) - h(b.uid));   // sıra her gün değişir: kimse hep en üstte ya da hep en altta kalmaz
    const all = [...new Set(rows.flatMap(p => p.ilgiler || []))].sort((a, b) => a.localeCompare(b, "tr")); let f = "", k = "";
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); if (e.target._yukle) e.target._yukle(); } }), { rootMargin: "300px" }); ctx.leave(() => io.disconnect());
    const intro = el("p", "hint", "Profilini paylaşan öğrenciler burada. Sıralama her gün değişir. Ortak ilgi alanlarına göre filtreleyebilirsin."), si = el("input"), chips = el("div", "wk"), box = el("div"); si.type = "search"; si.placeholder = "Takma ad ara"; si.style.margin = "10px 0";
    const draw = () => {
      chips.replaceChildren(...["", ...all].slice(0, 14).map(x => { const b = el("button", "chip", x || "Hepsi"); b.type = "button"; b.setAttribute("aria-pressed", String(f === x)); b.onclick = () => { f = x; draw(); }; return b; }));
      const q = k.toLocaleLowerCase("tr"), r = rows.filter(p => (!f || (p.ilgiler || []).includes(f)) && (!q || (p.takmaAd || "").toLocaleLowerCase("tr").includes(q)));
      box.replaceChildren(...(r.length ? r.map(p => {
        const a = el("a", "row k pcard"), av = el("div", "av s"), t = el("div"), ch = el("div", "chips"), o = (p.ilgiler || []).filter(x => mineSet.has(x));
        a.href = "profil.html?u=" + p.uid; a.style.textDecoration = "none"; a.style.color = "inherit"; a.style.gridTemplateColumns = "auto 1fr"; setAvatar(av, null, p.takmaAd); alevUygula(av, AL[p.uid]); av._yukle = () => getProfile(p.uid).then(x => x.foto && setAvatar(av, x.foto, p.takmaAd)); io.observe(av);
        (p.ilgiler || []).slice(0, 4).forEach(x => ch.append(el("i", o.includes(x) ? "on" : "", x)));
        t.append(el("b", "", p.takmaAd || "Öğrenci"), el("small", "", (p.sinif ? p.sinif + ". sınıf" : "") + (o.length ? " · " + o.length + " ortak ilgi" : "")), ch); a.append(av, t); return a;
      }) : [empty(rows.length ? "Bu filtreyle kimse yok." : "Henüz profilini paylaşan kimse yok. Profilini paylaşıp ilk sen ol!")]));
    };
    si.oninput = () => { k = si.value; draw(); }; $("app").replaceChildren(intro, si, chips, box); draw();
  }
}
