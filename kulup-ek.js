// Kulüp Roketi ve haftalık kulüp yarışı.
import { doc, setDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { SORU_BANKASI } from "./soru-bankasi.js";
import { gun } from "./kulup-veri.js";
const DURAK = [[0, "Rampa", "#8fd0ff", "#dff3ff"], [50, "Bulutlar", "#5aa9e8", "#bfe3ff"], [150, "Yörünge", "#27457e", "#4f7fc4"], [300, "Ay", "#141c45", "#35407c"], [600, "Mars", "#2a1238", "#6b2f55"], [1000, "Jüpiter", "#1b1030", "#4a3270"], [1600, "Yıldızlar", "#05061a", "#1d1650"]];
export const hafta = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return gun(d); };
export const puanla = (kayitlar, skorlar, id) => kayitlar.filter(k => k.kulup === id && k.tarih <= gun()).reduce((a, k) => a + (k.tur === "toplanti" ? 10 : 20) + 2 * (k.saat || 0), 0) + Math.round(skorlar.filter(s => s.kulup === id).reduce((a, s) => a + s.puan, 0) / 100);
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
export function roket(renk, puan) {
  let n = 0; DURAK.forEach((d, i) => { if (puan >= d[0]) n = i; });
  const [alt, ad, ust, ufuk] = DURAK[n], sonraki = DURAK[n + 1], s = el("section", "kl-roket");
  let yildiz = ""; for (let i = 0; i < n * 9; i++) yildiz += `<circle cx="${(i * 97) % 360}" cy="${(i * 53) % 150}" r="${1 + i % 2}" fill="#fff" style="animation-delay:-${i % 5 * .4}s"/>`;
  const gok = [`<path d="M0 190h360v30H0z" fill="#5a8f5a"/><path d="M130 190h100l-10-14h-80z" fill="#777"/>`, `<g fill="#fff" opacity=".85"><ellipse cx="60" cy="170" rx="60" ry="22"/><ellipse cx="300" cy="185" rx="70" ry="26"/></g>`, `<circle cx="180" cy="430" r="250" fill="#3f8fd0"/><path d="M90 200q40-20 90-5t80-2" stroke="#6fc08a" stroke-width="14" fill="none"/>`, `<circle cx="70" cy="70" r="34" fill="#e8e6da"/><circle cx="60" cy="60" r="8" fill="#cbc8ba"/><circle cx="82" cy="82" r="6" fill="#cbc8ba"/>`, `<circle cx="290" cy="80" r="38" fill="#d2603a"/><path d="M258 70q30 14 62 2" stroke="#a8432a" stroke-width="7" fill="none"/>`, `<circle cx="75" cy="85" r="46" fill="#d9a86c"/><path d="M32 72h86M30 92h90" stroke="#a86f45" stroke-width="9"/><ellipse cx="75" cy="88" rx="76" ry="12" fill="none" stroke="#f3d9a4" stroke-width="4"/>`, `<path d="M290 40l9 24 25 2-19 16 6 25-21-14-21 14 6-25-19-16 25-2z" fill="#ffd257"/>`][n];
  s.innerHTML = `<svg viewBox="0 0 360 220" aria-hidden="true" style="background:linear-gradient(${ust},${ufuk})"><g class="kl-yildiz">${yildiz}</g>${gok}<g class="kl-gemi"><path class="kl-alev" d="M168 156q12 46 24 0z" fill="#ffb627"/>${n > 1 ? `<path d="M152 112q-12 8-10 44h14zM208 112q12 8 10 44h-14z" fill="#d9d4c7"/>` : ""}<path d="M180 40c26 24 30 74 18 116h-36c-12-42-8-92 18-116z" fill="#fff6e8"/><path d="M180 40q14 13 20 33h-40q6-20 20-33z" fill="${n > 5 ? "#ffd257" : renk}"/><path d="M164 130l-20 34h22zM196 130l20 34h-22z" fill="${renk}"/><circle cx="180" cy="98" r="13" fill="#7fd6ff" stroke="${renk}" stroke-width="5"/>${n > 3 ? `<path d="M164 122h32" stroke="${renk}" stroke-width="6"/>` : ""}</g></svg>`;
  const cubuk = el("div", "kl-cubuk"), i = el("i"); i.style.transform = `scaleX(${sonraki ? (puan - alt) / (sonraki[0] - alt) : 1})`; cubuk.append(i);
  s.append(el("h2", "", "Kulüp Roketi · " + ad), cubuk, el("p", "", sonraki ? `${puan} yakıt. ${sonraki[1]} durağına ${sonraki[0] - puan} kaldı. Yakıt: toplantı 10, etkinlik 20, hizmet saati 2, yarışta her 100 puan 1.` : `${puan} yakıt. Son durağa ulaştınız!`));
  s.firstChild.onclick = () => s.firstChild.querySelector(".kl-gemi").animate([{ transform: "none" }, { transform: "translateY(14px)" }, { transform: "translateY(-230px)", offset: .7 }, { transform: "translateY(230px)", offset: .71 }, { transform: "none" }], { duration: 1600, easing: "ease-in-out" });
  return s;
}
// haftada bir: herkese aynı 5 soru. Belge başta 0 puanla açılır, böylece yenileyip tekrar denenemez.
export async function yarisOyna(db, kok, { uid, okulId, kulup }, bitince) {
  const h = hafta(), ref = doc(db, "kulupYaris", uid + "_" + h), L = SORU_BANKASI.filter(q => !q.g), tohum = Math.floor(Date.parse(h) / 6048e5), sorular = [...new Set([0, 1, 2, 3, 4].map(i => (tohum * 37 + i * 41) % L.length))].map(i => L[i]);
  await setDoc(ref, { okulId, kulup, uid, hafta: h, ay: h.slice(0, 7), puan: 0, ts: serverTimestamp() });
  const p = el("div", "kl-perde"), k = el("div", "kl-sihir"); p.append(k); kok.append(p); let n = 0, toplam = 0;
  const sor = () => {
    if (!p.isConnected) return;
    if (n === sorular.length) { updateDoc(ref, { puan: toplam }).catch(() => {}); const b = el("button", "kl-btn", "Bitir"); b.onclick = () => { p.remove(); bitince(); }; return k.replaceChildren(el("h2", "", "Yarış bitti!"), el("strong", "kl-sayi", toplam), el("p", "", "Puanın kulübüne yakıt oldu."), b); }
    const q = sorular[n], sure = el("div", "kl-cubuk kl-sure"), bas = Date.now(); sure.append(el("i"));
    let bitti = false;
    const cevap = (i, d) => { if (bitti) return; bitti = true; clearTimeout(z); if (i === q.d) toplam += 100 + Math.max(0, Math.round(100 - (Date.now() - bas) / 200)); [...liste.children].forEach((x, j) => { x.disabled = true; if (j === q.d) x.classList.add("dogru"); }); if (d && i !== q.d) d.classList.add("yanlis"); n++; setTimeout(sor, 900); };
    const liste = el("div", "kl-siklar"); q.o.forEach((o, i) => { const b = el("button", "kl-secenek", o); b.onclick = () => cevap(i, b); liste.append(b); });
    k.replaceChildren(el("small", "", `Soru ${n + 1}/${sorular.length}`), sure, el("h2", "", q.s), liste);
    const z = setTimeout(() => cevap(-1), 20000);
  };
  sor();
}
