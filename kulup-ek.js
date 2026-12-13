// Kulüp Roketi ve haftalık kulüp yarışı.
import { doc, setDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { SORU_BANKASI } from "./soru-bankasi.js";
import { gun } from "./kulup-veri.js";
// Hikâye: Kayıp Sinyal. [gereken yakıt, yer, gezegen renkleri, bölüm metni]
export const DURAK = [[0, "Dünya", "#7fe0a0", "#1b6fb8", "Bir gece kulübün eski radyosundan cılız bir ses duyuldu: “Orada biri var mı?” Kimse cevap vermemiş. Siz vermeye karar verdiniz."],
[80, "Ay", "#f4f1e4", "#8d8a84", "Ay’daki paslı fenerde bir not buldunuz. Sinyalin sahibinin adı Nova. Uzun zamandır tek başına."],
[180, "Mars", "#ffb08a", "#a8361f", "Kızıl fırtına anteni devirmek üzere. Herkes bir ucundan tutunca anten ayakta kaldı ve ses netleşti."],
[290, "Asteroit Kuşağı", "#d9c3a5", "#5e4a3a", "Her mürettebat üyesi kayaların arasında farklı bir geçit görüyor. Yol, ancak herkes dinlenince bulundu."],
[410, "Jüpiter", "#ffe2b0", "#b5733c", "Dev fırtınada vazgeçmek üzereydiniz. Nova’dan mesaj geldi: “Kimsenin geleceğini sanmıyordum.” Geri dönmediniz."],
[540, "Satürn", "#fbe9b0", "#c29a45", "Halkaların ardında küçücük, loş bir gezegen görünüyor. Tek penceresinde bir ışık yanıp sönüyor."],
[680, "Nova’nın Gezegeni", "#f7c6ff", "#6c3df4", "Kapıyı Nova açtı. “Artık mürettebatta bir kişi daha var,” dediniz. Gezegen ışıl ışıl oldu. Görev tamam."]];
export const hafta = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return gun(d); };
export function puanla(kayitlar, skorlar, id) {
  const H = {}; skorlar.filter(s => s.kulup === id && s.puan > 0).forEach(s => { (H[s.hafta] ||= []).push(s.puan); });
  return kayitlar.filter(k => k.kulup === id && k.tarih <= gun()).reduce((a, k) => a + (k.tur === "toplanti" ? 10 : 20) + 2 * (k.saat || 0), 0) + Object.values(H).reduce((a, L) => a + Math.round(L.reduce((x, y) => x + y, 0) / L.length / 10), 0);
}
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const gezegen = (i, x, y, r) => { const d = DURAK[i]; return `<radialGradient id="klg${i}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${d[2]}"/><stop offset="1" stop-color="${d[3]}"/></radialGradient><circle cx="${x}" cy="${y}" r="${r * 1.18}" fill="${d[2]}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#klg${i})"/>` + [`<path d="M${x - r * .6} ${y - r * .2}q${r * .4}-${r * .5} ${r * .8}-${r * .1}t-${r * .1} ${r * .5}q-${r * .5} ${r * .3}-${r * .7}-${r * .4}z" fill="#57c27e"/>`, `<g fill="#0002"><circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .22}"/><circle cx="${x + r * .35}" cy="${y + r * .3}" r="${r * .15}"/></g>`, `<path d="M${x - r * .8} ${y}q${r * .8} ${r * .35} ${r * 1.6}-${r * .1}" stroke="#7d2413" stroke-width="${r * .14}" fill="none"/>`, `<g fill="#c9ad8c"><circle cx="${x - r * 1.5}" cy="${y + r * .4}" r="${r * .22}"/><circle cx="${x + r * 1.5}" cy="${y - r * .5}" r="${r * .3}"/><circle cx="${x + r * 1.9}" cy="${y + r * .3}" r="${r * .14}"/></g>`, `<g stroke="#8a4a22" stroke-width="${r * .16}" opacity=".6"><path d="M${x - r * .92} ${y - r * .35}h${r * 1.84}M${x - r * .95} ${y + r * .25}h${r * 1.9}"/></g><ellipse cx="${x + r * .35}" cy="${y + r * .45}" rx="${r * .22}" ry="${r * .13}" fill="#c0502e"/>`, `<ellipse cx="${x}" cy="${y}" rx="${r * 1.75}" ry="${r * .42}" fill="none" stroke="#f6dfa0" stroke-width="${r * .16}" transform="rotate(-16 ${x} ${y})"/>`, `<circle cx="${x + r * .25}" cy="${y - r * .1}" r="${r * .14}" fill="#fff3a8"/>`][i]; };
export function sahne(renk, puan) {
  let n = 0; DURAK.forEach((d, i) => { if (puan >= d[0]) n = i; });
  const sonraki = DURAK[n + 1], s = el("section", "kl-roket"), hedef = Math.min(6, n + 1);
  let yildiz = ""; for (let i = 0; i < 70; i++) yildiz += `<circle cx="${(i * 137) % 400}" cy="${(i * 71) % 300}" r="${i % 9 ? .8 : 1.7}" fill="#fff" style="animation-delay:-${i % 7 * .3}s"/>`;
  s.innerHTML = `<svg viewBox="0 0 400 300" aria-hidden="true"><defs><linearGradient id="klgovde"><stop offset="0" stop-color="#c9c2d6"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#9c93b4"/></linearGradient><radialGradient id="klneb"><stop offset="0" stop-color="${renk}" stop-opacity=".55"/><stop offset="1" stop-color="${renk}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="300" fill="#080a22"/><ellipse cx="90" cy="220" rx="170" ry="110" fill="url(#klneb)"/><ellipse cx="330" cy="50" rx="130" ry="90" fill="url(#klneb)"/><g class="kl-yildiz">${yildiz}</g>${gezegen(n, 70, 250, 58)}${n < 6 ? gezegen(hedef, 342, 52, 26) : ""}<path d="M110 215Q200 210 318 68" stroke="#fff" stroke-width="2" stroke-dasharray="3 8" fill="none" opacity=".6"/><g transform="translate(205 160) rotate(42)"><g class="kl-gemi"><g class="kl-alev"><path d="M-17 52Q0 138 17 52z" fill="#ff7a2f"/><path d="M-10 52Q0 108 10 52z" fill="#ffd257"/><path d="M-5 52Q0 82 5 52z" fill="#fff"/></g><path d="M-26 8Q-52 28-48 66L-22 44zM26 8Q52 28 48 66L22 44z" fill="${renk}" stroke="#0003" stroke-width="2"/><path d="M0-78C30-52 34 0 22 50H-22C-34 0-30-52 0-78z" fill="url(#klgovde)"/><path d="M0-78Q17-63 23-42H-23Q-17-63 0-78z" fill="${renk}"/><rect x="-25" y="26" width="50" height="8" fill="${renk}"/><circle cy="-14" r="17" fill="#eef" stroke="${renk}" stroke-width="5"/><circle cy="-14" r="12" fill="#123a66"/><circle cy="-11" r="7" fill="#ffd9b3"/><path d="M-7-14q7-9 14 0" fill="#5a3a22"/><path d="M-9-20q4-5 9-5" stroke="#fff" stroke-width="2" fill="none"/><path d="M-8 50h16l4 7h-24z" fill="#6d6788"/><g fill="#8b84a3"><circle cx="-17" cy="14" r="1.8"/><circle cx="17" cy="14" r="1.8"/><circle cy="42" r="1.8"/></g></g></g></svg>`;
  const yol = el("div", "kl-yol"); DURAK.forEach((d, i) => { const p = el("span", i < n ? "gecti" : i === n ? "burada" : ""); p.style.setProperty("--p", d[3]); p.append(el("i"), el("small", "", i > n + 1 ? "???" : d[1])); yol.append(p); });
  const kitap = el("div", "kl-bolum"); kitap.append(el("small", "", `Bölüm ${n + 1}/7`), el("h2", "", DURAK[n][1]), el("p", "", DURAK[n][4]));
  const cubuk = el("div", "kl-cubuk"), dolu = el("i"); dolu.style.transform = `scaleX(${sonraki ? (puan - DURAK[n][0]) / (sonraki[0] - DURAK[n][0]) : 1})`; cubuk.append(dolu);
  s.append(s.firstChild, yol, kitap, el("strong", "", sonraki ? `Sıradaki durak: ${sonraki[1]}. ${sonraki[0] - puan} yakıt daha gerekiyor.` : "Yolculuk tamamlandı!"), cubuk);
  return s;
}
export function tanitim(kok) {
  try { if (localStorage.getItem("kl_tanitim")) return; localStorage.setItem("kl_tanitim", "1"); } catch (_) {}
  const S = [["Kayıp Sinyal", DURAK[0][4]], ["Roket nasıl ilerler?", "Her toplantı 10, her etkinlik 20, her hizmet saati 2 yakıt verir. Haftalık görevde kulübün ortalaması da yakıta eklenir. Yolculuk yaklaşık 5-7 hafta sürer."], ["Senin görevin", "Her hafta 10 soruluk görevi çöz. Sorular zorlayıcı; bir kısmı kulübünle ilgili. Ne kadar iyi çözersen roket o kadar hızlanır."]];
  let n = 0; const p = el("div", "kl-perde"), k = el("div", "kl-sihir"), ciz = () => { const b = el("button", "kl-btn", n < 2 ? "Devam" : "Göreve hazırım"); b.onclick = () => { if (++n > 2) p.remove(); else ciz(); }; k.replaceChildren(el("small", "", `${n + 1}/3`), el("h2", "", S[n][0]), el("p", "", S[n][1]), b); }; ciz(); p.append(k); kok.append(p);
}
// kulübe özel sorular: doğru cevap ilk sırada
const OZEL = Object.fromEntries(`kizilay|Kızılay’ın temel amacı?;İnsani yardım;Ticaret;Spor|Kan bağışı için genel yaş alt sınırı?;18;15;21
yesilay|Yeşilay ne ile mücadele eder?;Bağımlılıklar;Deprem;Trafik|Yeşilay Haftası hangi aydadır?;Mart;Mayıs;Ekim
beyazay|Erişilebilirlik ne demektir?;Herkesin eşit kullanabilmesi;Hızlı internet;Ucuz ulaşım|Görme engellilerin dokunarak okuduğu alfabe?;Braille;Mors;Latin
siberay|Güçlü parola hangisidir?;Uzun ve benzersiz olan;Doğum tarihi;123456|Sahte e-postayla bilgi çalmaya ne denir?;Oltalama;Yedekleme;Güncelleme
tarih|Göbeklitepe hangi ildedir?;Şanlıurfa;Konya;İzmir|Selimiye Camii’nin mimarı?;Mimar Sinan;Sedefkâr Mehmed Ağa;Balyan ailesi
cevre|En geç yok olan atık hangisi?;Cam;Kâğıt;Muz kabuğu|Ana sera gazlarından biri?;Karbondioksit;Azot;Argon
saglik|Lise çağı için önerilen uyku süresi?;8-10 saat;4-5 saat;12-14 saat|Vücudun ana yapı taşı besin?;Protein;Tuz;Su
felsefe|Mantıkta iki öncülden sonuca varmaya ne denir?;Tasım;Benzetme;Varsayım|Kişiye saldırarak tartışma hatasının adı?;Ad hominem;Ockham;Diyalektik
kutuphane|Kitabın kimlik numarası?;ISBN;IBAN;IMEI|Antik çağın ünlü kütüphanesi?;İskenderiye;Sparta;Kartaca
afet|Deprem anında doğru davranış?;Çök-kapan-tutun;Merdivene koş;Asansöre bin|Afet çantasında hangisi öncelikli?;Su;Televizyon;Süs eşyası
nezaket|Etkin dinleme nedir?;Sözü kesmeden anlamaya çalışmak;Cevabı önceden hazırlamak;Telefona bakmak|“Ben dili”ne örnek?;“Üzüldüm çünkü...”;“Sen hep böylesin”;“Herkes öyle diyor”
kapsayici|Kapsayıcılık neyi hedefler?;Herkesin katılabilmesini;Herkesin aynı olmasını;Yarışı artırmayı|Grupta birinin sürekli dışarıda bırakılması?;Sosyal dışlanma;Uzlaşma;İş bölümü`.split("\n").map(l => { const [a, ...q] = l.split("|"); return [a, q.map(x => { const [s, ...o] = x.split(";"); return { s, o, d: 0 }; })]; }));
export async function yarisOyna(db, kok, { uid, okulId, kulup, slug }, bitince) {
  const h = hafta(), ref = doc(db, "kulupYaris", uid + "_" + h), t = Math.floor(Date.parse(h) / 6048e5);
  const zor = SORU_BANKASI.filter(q => !q.g && q.sv === 3), orta = SORU_BANKASI.filter(q => !q.g && q.sv === 2), sec = (L, n) => [...L].map((q, i) => [(i * 7919 + t * 104729) % 1009, q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
  const ozel = OZEL[slug] || [], sorular = [...ozel, ...sec(zor, 7), ...sec(orta, 3)].slice(0, 10).map(q => { const sik = q.o.map((m, i) => ({ m, ok: i === q.d })).sort(() => Math.random() - .5); return { s: q.s, sik, ozel: ozel.includes(q) }; });
  await setDoc(ref, { okulId, kulup, uid, hafta: h, ay: h.slice(0, 7), puan: 0, ts: serverTimestamp() });
  const p = el("div", "kl-perde"), k = el("div", "kl-sihir"); p.append(k); kok.append(p); let n = 0, toplam = 0;
  const sor = () => {
    if (!p.isConnected) return;
    if (n === sorular.length) { updateDoc(ref, { puan: toplam }).catch(() => {}); const b = el("button", "kl-btn", "Rokete yakıtı yükle"); b.onclick = () => { p.remove(); bitince(); }; return k.replaceChildren(el("h2", "", "Görev tamam!"), el("strong", "kl-sayi", toplam), el("p", "", "1000 üzerinden puanın kulübün ortalamasına eklendi."), b); }
    const q = sorular[n], sure = el("div", "kl-cubuk kl-sure"), liste = el("div", "kl-siklar"), bas = Date.now(); sure.append(el("i")); let bitti = false;
    const cevap = sira => { if (bitti) return; bitti = true; clearTimeout(z); if (q.sik[sira]?.ok) toplam += 70 + Math.max(0, Math.round(30 - (Date.now() - bas) / 1000)); [...liste.children].forEach((x, j) => { x.disabled = true; if (q.sik[j].ok) x.classList.add("dogru"); else if (j === sira) x.classList.add("yanlis"); }); n++; setTimeout(sor, 1100); };
    q.sik.forEach((o, i) => { const b = el("button", "kl-secenek", o.m); b.onclick = () => cevap(i); liste.append(b); });
    k.replaceChildren(el("small", "", `Soru ${n + 1}/${sorular.length}${q.ozel ? " · kulüp sorusu" : ""}`), sure, el("h2", "", q.s), liste);
    const z = setTimeout(() => cevap(-1), 30000);
  };
  sor();
}
