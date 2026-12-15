// 32. Koltuk: birinci şahıs kokpit oyunu. Satır dili: A anlatıcı, K gemi yapay zekâsı, N Nova, ? seçim (seçenek>cevap), * görev.
import { DURAK } from "./kulup-ek.js?v=4";
import { bip, MUZIK, BULMACA } from "./kulup-bulmaca.js?v=1";
// her bölümde 3 görev; A anlatıcı, K gemi aklı PUSULA, N Deren, ? seçim, * görev
const BOLUM = [
`A:Ufuk-7 okul gemisi. Sabah yoklaması. Gemide 31 öğrenci var, ekranda ise 32 koltuk yanıyor.
K:Günaydın kaptan. 32. koltuk ısınıyor ve altındaki kutu kilitli. Orada kimse oturmuyor.
*kilit
A:Koltuğun altından yıpranmış bir yaka kartı çıktı. Fotoğrafı kazınmış, adı silinmiş.
K:Kayıtlarıma baktım. Böyle biri hiç olmamış. Sorun şu: kayıtlarımda tam 412 günlük bir boşluk var.
?Koltuğun sahibini arayalım>PUSULA duraksadı. “Aramaya başlarsan bulacakların hoşuna gitmeyebilir.”|Önce mürettebata soralım>Herkese sordun. Otuz kişi “bilmiyorum” dedi. Biri gözlerini kaçırdı.
K:Koltuğun güç hattı geminin altına gidiyor. Hattı onarırsan nereye bağlı olduğunu görürüz.
*hat
A:Ekranda bir harita belirdi. Hat, planlarda olmayan bir odada bitiyor.
A:Tam o sırada hoparlörden fısıltı gibi bir ses geldi.
N:Yoklamada... benim adım neden okunmadı?
*fisilti
K:Gemi sarsıldı. Kaptan, o ses bir kayıt değil. Canlı.`,
`K:Güvenlik kameralarını açıyorum. Kamera 4 bozuk. Daha doğrusu biri onu bozmuş.
*dalga
A:Görüntü netleşti. Yemekhane. Uzun bir masa, kahkahalar. En uçta tek başına oturan bir kız.
A:Tepsisini kaldırıp yanlarına geliyor. Sandalye çeken olmuyor. Geri dönüyor.
?Görüntüyü durdurup yüzüne bak>Yüzü tanıdık. Sanki her gün yanından geçmişsin de hiç bakmamışsın.|Masadakilere bak>Masadakilerin arasında kendini gördün. Gülüyorsun. Onu fark etmiyorsun.
K:Tarih 412 gün öncesi. Kayıtlarımın bittiği gün.
*eslestir
A:Eşleşen her kartta masadan bir ayrıntı geri geldi: mavi bir atkı, bir defter, iki kişilik bir bilet.
K:Biletin ikinci yarısı kullanılmamış.
N:Gelmeyeceğinizi söyleseydiniz beklemezdim.
K:Ses alt güverteden geliyor. Kapı şifreli ve ışıklarla konuşuyor.
*isik`,
`A:Alt güverte. Lambalar tek tek yanıp sönüyor. Duvarlarda tebeşirle çizilmiş gün sayıları.
K:Dört yüz on iki çizgi. Her sabah biri saymış.
*rota
A:Koridorun sonunda küçük bir oda. Battaniye, sulanmış bir fesleğen ve radyo.
A:Kapının arkasından biri konuştu.
N:Yaklaşmayın. Beni görünce yine unutursunuz. Unutulmak, hiç bulunmamaktan kötü.
?Adını söyle, not edeyim>“Deren.” Adı deftere yazar yazmaz odanın lambası güçlendi.|Kapının önüne oturup bekle>Uzun süre kimse konuşmadı. Sonra kapının altından bir kâğıt geldi: “Deren.”
*sifre:DEREN
K:Adı sisteme girmeye çalışıyorum. Reddediliyor. Biri bu adı engellemiş.
K:Engel emrinin altında bir imza var. Kaptanlık imzası.
*devre
A:İmza açıldı. Ekrandaki imza senin.`,
`A:Elin titriyor. Böyle bir emir verdiğini hatırlamıyorsun.
K:Sakin ol. Gemide o gece büyük bir arıza olmuş. Herkesin belleği etkilenmiş olabilir.
N:Arıza bahane. Siz beni arızadan önce de görmüyordunuz.
?Haklısın, özür dilerim>Deren sustu. “Ne için özür dilediğini bile bilmiyorsun.” Haklıydı.|Neler olduğunu senden duymak istiyorum>Kapı bir parmak açıldı. “Kimse sormamıştı.”
K:Uyarı! Gemi yakıt bulutuna giriyor. Kalkanlar elle!
*kalkan
A:Sarsıntıda alt güvertenin yolu çöktü. Deren öbür tarafta kaldı.
*rota
N:Geri döndünüz. Bırakıp gideceğinizi sandım.
A:Deren’in eli soğuk. Bir an elinin içinden duvarı gördün.
K:Kaptan, soluyor. Kimse onu hatırlamadıkça var olmakta zorlanıyor.
*eslestir
A:Geri gelen anılar Deren’i biraz daha görünür yaptı.`,
`K:Silinen 412 günü onarabilirim. Ama bunu yapınca herkes her şeyi hatırlayacak. Kötü olanı da.
*devre
A:İlk kayıt: Deren doğum günü davetiyesi dağıtıyor. Kimse gelmiyor.
A:İkinci kayıt: biri mürettebat sohbetinde onunla alay ediyor. Kırk bir kişi görüyor, kimse bir şey demiyor.
*dalga
A:Üçüncü kayıt, arıza gecesi. PUSULA soruyor: “Kurtarma listesine kimleri yazayım?”
A:Senin sesin yorgun: “Herkesi.” Sonra otuz bir ad okuyorsun.
K:Listeyi ben tamamlayabilirdim. Koltuk sayısını biliyordum. Sormadım.
?İkimiz de sorumluyuz>PUSULA’nın ışığı kısıldı. “Bir makine için bile ağır bir cümle.”|Suç bende, ama şimdi düzeltebiliriz>“Düzeltmek için onun izin vermesi gerek,” dedi PUSULA.
*sifre:ONAY
N:Kendi kaydımı geri istiyorum. Ama unutulduğum günler silinmesin. Onlar da oldu.`,
`A:Deren sana yıpranmış defterini uzatıyor. İlk sayfada: “Bugün biri adımı söylerse not edeceğim.”
A:Sayfaların çoğu boş.
*eslestir
N:Kırk yedinci gün biri kapıya çarpıp “pardon” dedi. Onu da yazdım. Sayılır diye düşündüm.
?O pardonu diyen bendim sanırım>Deren güldü, sonra ağladı. “En güzel günlerimden biriydi.”|Bundan sonrasını birlikte yazalım>Deren kalemi ortadan ikiye kırdı, yarısını sana verdi.
K:Kötü haber. Gemi yarın limana yanaşacak. Listede olmayan kimse inemez, sistem onu yok sayar.
*isik
A:Işık kilidi açıldı: liste yalnızca mürettebatın tamamı onaylarsa değişiyor.
N:Otuz bir kişi mi? Bir tanesi bile hayır derse?
*kalkan
K:O zaman herkesle tek tek konuşacaksın.`,
`A:Yemekhane. Otuz bir kişi aynı uzun masada. Sen ayaktasın.
?Kayıtları herkese izlet>Kimse gülmedi. Gözlerini kaçıran öğrenci ayağa kalktı: “O mesajı ben yazdım.”|Önce kendi hatanı anlat>Sen susunca biri devam etti: “Ben de gördüm. Ben de sustum.”
*dalga
A:Birer birer onay ışıkları yanıyor. Yirmi sekiz. Yirmi dokuz. Otuz.
A:Sonuncusu kollarını bağlamış: “Hatırlamıyorum. Hatırlamadığım şey için niye utanayım?”
N:Utanma. Sadece bana bak. Şimdi görüyor musun?
*devre
A:Uzun bir sessizlik. Otuz birinci ışık yandı.
*sifre:BERABER
K:Yoklamayı okuyorum, kaptan. İstersen son adı sen söyle.
?Deren>“Burada,” dedi. 32. koltuk artık boş değil.|Sandalyeni çek ve yanına otur, sonra adını söyle>Deren oturdu. “Burada,” dedi. Bu kez bütün masa duydu.
A:Gemi limana yanaştı. PUSULA listeye bir not ekledi: “Her sabah koltukları say.”
A:Senin sınıfında da bir 32. koltuk olabilir. Yarın say.`];
const tam = i => BOLUM[i].split("\n");
const AD = ["Fazladan Koltuk", "Kamera 4", "Alt Güverte", "Silinen İmza", "412 Gün", "Deren’in Defteri", "32. Koltuk"];
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c = "ko-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const rnd = n => Math.floor(Math.random() * n);
const svg = (v, ic) => `<svg viewBox="${v}" aria-hidden="true">${ic}</svg>`;
const YUZ = {
  N: svg("0 0 200 220", `<defs><radialGradient id="kc" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#dff" stop-opacity=".55"/><stop offset=".7" stop-color="#6ad" stop-opacity=".12"/><stop offset="1" stop-color="#9ff" stop-opacity=".5"/></radialGradient></defs><path d="M40 220c4-52 28-68 60-68s56 16 60 68z" fill="#e8ecf8"/><path d="M78 160h44l-8 24H86z" fill="#e8628f"/><circle cx="100" cy="92" r="76" fill="#1c2657"/><path d="M52 112C36 40 82 30 104 34c40 2 62 34 46 84l-14-6V74Q104 86 66 66v46z" fill="#4a2c22"/><ellipse cx="100" cy="100" rx="39" ry="45" fill="#f6c9a0"/><path d="M60 88q8-44 46-40 30 4 36 40-28 2-46-18-12 18-36 18z" fill="#5c382a"/><g class="ko-goz"><ellipse cx="84" cy="102" rx="7" ry="9" fill="#2a1c18"/><ellipse cx="116" cy="102" rx="7" ry="9" fill="#2a1c18"/><circle cx="87" cy="99" r="2.6" fill="#fff"/><circle cx="119" cy="99" r="2.6" fill="#fff"/></g><path d="M76 88q8-5 15-1M109 87q8-4 15 1" stroke="#4a2c22" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M89 124q11 7 22 0" stroke="#a5524a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#f08a8a" opacity=".45"><circle cx="73" cy="115" r="7"/><circle cx="127" cy="115" r="7"/></g><circle cx="100" cy="92" r="76" fill="url(#kc)" stroke="#cdeeff" stroke-width="4"/><path d="M42 66q14-32 46-42" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`),
  K: svg("0 0 200 220", `<defs><radialGradient id="kd" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#c9cde0"/><stop offset="1" stop-color="#6b7092"/></radialGradient><radialGradient id="ke"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#ffb02e"/><stop offset="1" stop-color="#a8480a"/></radialGradient></defs><ellipse class="ko-halka" cx="100" cy="112" rx="92" ry="24" fill="none" stroke="#ffb02e" stroke-width="3" stroke-dasharray="30 14"/><path d="M100 46V22" stroke="#aab" stroke-width="5"/><circle cx="100" cy="18" r="9" fill="#ffb02e"/><circle cx="100" cy="112" r="66" fill="url(#kd)"/><path d="M36 100q64-24 128 0M40 140q60 22 120 0" stroke="#565c80" stroke-width="3" fill="none"/><circle cx="100" cy="112" r="34" fill="#171b36" stroke="#8a90b4" stroke-width="7"/><circle class="ko-goz" cx="100" cy="112" r="21" fill="url(#ke)"/><circle cx="91" cy="103" r="6" fill="#fff" opacity=".85"/><g fill="#565c80"><rect x="22" y="100" width="16" height="30" rx="8"/><rect x="162" y="100" width="16" height="30" rx="8"/></g>`)
};
const MANZARA = [`<path d="M0 100V78q50-12 100 0t100-4v26z" fill="#0b1030"/><path d="M40 78l8-30 8 30M48 48a9 5 0 01-10-6" stroke="#8aa" stroke-width="2" fill="none"/>`, `<path d="M0 100V76q60-18 120-2t80-6v32z" fill="#4a4a55"/><path d="M146 76l6-48h12l6 48z" fill="#2b2b38"/><circle cx="158" cy="24" r="7" fill="#ffd257"/>`, `<path d="M0 100V70l40 10 35-22 40 24 45-18 40 14v22z" fill="#6b2416"/><path d="M70 82l45-38M106 36a14 10 40 0119 16" stroke="#d9a58a" stroke-width="3" fill="none"/>`, `<g fill="#6d5846"><path d="M10 80l20-14 24 8-6 18-28 2z"/><path d="M150 60l18-12 22 10-10 18z"/><circle cx="100" cy="88" r="9"/></g>`, `<g stroke="#f2c88a" stroke-width="5" fill="none" opacity=".35"><path d="M0 62q50-18 100 0t100 0M0 80q50 18 100 0t100 0M0 95q50-14 100 0t100 0"/></g>`, `<ellipse cx="100" cy="88" rx="150" ry="20" fill="none" stroke="#f6dfa0" stroke-width="9" opacity=".5"/><g fill="#dff"><path d="M30 70l6-12 6 12-6 12zM160 82l5-10 5 10-5 10z"/></g>`, `<path d="M0 100q100-44 200 0z" fill="#3a3560"/><path d="M84 78V58l16-13 16 13v20z" fill="#232043"/><rect x="94" y="62" width="12" height="11" fill="#ffd257"/>`];
const GOREV = {
  sifre(a, bitti, kelime) { const h = [...kelime]; let karisik; do { karisik = [...h].sort(() => Math.random() - .5); } while (karisik.join("") === kelime); let n = 0; const yuva = el("div", "ko-yuva"), tas = el("div", "ko-harfler"); h.forEach(() => yuva.append(el("b")));
    karisik.forEach(x => { const b = btn(x, () => { if (x !== h[n]) { bip(120, .3); b.classList.add("hata"); return setTimeout(() => b.classList.remove("hata"), 350); } yuva.children[n].textContent = x; yuva.children[n].classList.add("dolu"); b.disabled = true; bip(440 + n * 70); if (++n === h.length) setTimeout(bitti, 700); }, "ko-harf"); tas.append(b); });
    a.append(el("p", "", "Karışan harfleri doğru sırayla seç."), yuva, tas); },
  eslestir(a, bitti) { const S = ["★", "☾", "♥", "✦", "☀", "♫"], k = el("div", "ko-kartlar"); let acik = null, kilit = false, n = 0;
    [...S, ...S].sort(() => Math.random() - .5).forEach(s => { const b = btn("", () => { if (kilit || b.classList.contains("acik")) return; b.classList.add("acik"); b.textContent = s; bip(500, .08); if (!acik) { acik = b; return; } const o = acik; acik = null; if (o.textContent === s) { bip(780, .3); if (++n === 6) setTimeout(bitti, 600); return; } kilit = true; setTimeout(() => { [o, b].forEach(x => { x.classList.remove("acik"); x.textContent = ""; }); kilit = false; }, 750); }, "ko-kart"); b.setAttribute("aria-label", "Kart"); k.append(b); });
    a.append(el("p", "", "Aynı iki sembolü bul."), k); },
  rota(a, bitti) { const N = 5, k = el("div", "ko-harita"), yol = new Set([20]); let p = 20; while (p !== 4) { const yukari = p >= N, sag = p % N < N - 1; p += yukari && (!sag || Math.random() < .5) ? -N : 1; yol.add(p); }
    const sis = new Set(); while (sis.size < 8) { const x = rnd(25); if (!yol.has(x)) sis.add(x); } let yer = 20, gizli = false; const yaz = el("p", "", "Haritayı ezberle: ışıklar birazdan sönecek.");
    const ciz = () => [...k.children].forEach((b, i) => { b.className = "ko-kare" + (i === yer ? " gemi" : "") + (i === 4 ? " hedef" : "") + (!gizli && sis.has(i) ? " sis" : ""); });
    for (let i = 0; i < 25; i++) { const b = btn("", () => { if (!gizli || Math.abs(i % N - yer % N) + Math.abs((i / N | 0) - (yer / N | 0)) !== 1) return; if (sis.has(i)) { bip(100, .4); b.classList.add("sis"); yer = 20; yaz.textContent = "Karanlığa girdin, başa döndün."; return setTimeout(ciz, 700); } yer = i; bip(360 + i * 15, .08); ciz(); if (yer === 4) { gizli = false; ciz(); bip(880, .4); setTimeout(bitti, 700); } }); b.setAttribute("aria-label", "Harita karesi " + (i + 1)); k.append(b); }
    a.append(yaz, k); ciz(); setTimeout(() => { gizli = true; yaz.textContent = "Komşu karelere dokunarak sağ üstteki ışığa ulaş."; ciz(); }, 3500); },
  devre(a, bitti) { const N = 4, don = m => ((m << 1) | (m >> 3)) & 15, yon = [[1, -1, 0, 4], [2, 0, 1, 8], [4, 1, 0, 1], [8, 0, -1, 2]], M = Array.from({ length: 16 }, () => [5, 3, 7][rnd(3)]);
    let r = rnd(4), c = 0, gir = 8; const bas = r, gezildi = new Set(); while (true) { gezildi.add(r * N + c); const sec = [2, 1, 4].filter(d => d === 2 || (d === 1 ? r > 0 : r < 3) && !gezildi.has((d === 1 ? r - 1 : r + 1) * N + c)), d = sec[rnd(sec.length)]; M[r * N + c] = gir | d; if (d === 2) { if (c === 3) break; c++; gir = 8; } else { r += d === 1 ? -1 : 1; gir = d === 1 ? 4 : 1; } }
    const son = r; M.forEach((m, i) => { for (let t = 1 + rnd(3); t--;) M[i] = don(M[i]); });
    const k = el("div", "ko-devre"); k.style.setProperty("--g", bas); k.style.setProperty("--c", son);
    const tas = M.map((_, i) => btn("", () => { M[i] = don(M[i]); bip(240 + i * 20, .07); ciz(); }, "ko-tas"));
    const ciz = () => { const G = new Set(), q = M[bas * N] & 8 ? [bas * N] : []; q.forEach(i => G.add(i)); while (q.length) { const i = q.pop(); for (const [bit, dr, dc, ters] of yon) { const y = (i / N | 0) + dr, x = i % N + dc, t = y * N + x; if (M[i] & bit && y >= 0 && y < N && x >= 0 && x < N && M[t] & ters && !G.has(t)) { G.add(t); q.push(t); } } }
      tas.forEach((b, i) => { b.classList.toggle("akim", G.has(i)); b.innerHTML = svg("0 0 40 40", yon.filter(v => M[i] & v[0]).map(([, dr, dc]) => `<path d="M20 20l${dc * 20} ${dr * 20}"/>`).join("") + '<circle cx="20" cy="20" r="5"/>'); b.setAttribute("aria-label", "Devre karosu " + (i + 1)); });
      if (G.has(son * N + 3) && M[son * N + 3] & 2) { tas.forEach(b => { b.disabled = true; }); bip(880, .5); setTimeout(bitti, 700); } };
    k.append(...tas); a.append(el("p", "", "Karoları döndür: akımı soldaki girişten sağdaki çıkışa ulaştır."), k); ciz(); },
  dalga(a, bitti) { const hf = 2 + rnd(5), hg = 2 + rnd(4), d = el("div", "ko-ekran"), r1 = el("input", "ko-ayar"), r2 = el("input", "ko-ayar"); let tut = false;
    [[r1, 1, 8, "Sıklık"], [r2, 1, 6, "Güç"]].forEach(([r, x, y, ad]) => { r.type = "range"; r.min = x; r.max = y; r.value = x; r.setAttribute("aria-label", ad); });
    const yol = (f, g) => "M" + Array.from({ length: 61 }, (_, i) => `${i * 5} ${50 - Math.sin(i / 60 * Math.PI * 2 * f) * g * 7}`).join("L");
    const ciz = () => { d.innerHTML = svg("0 0 300 100", `<path class="hedef" d="${yol(hf, hg)}"/><path class="benim" d="${yol(+r1.value, +r2.value)}"/>`); bip(200 + r1.value * 60 + r2.value * 10, .08, .03); if (!tut && +r1.value === hf && +r2.value === hg) { tut = true; r1.disabled = r2.disabled = true; d.classList.add("tamam"); bip(880, .6); setTimeout(bitti, 900); } };
    r1.oninput = r2.oninput = ciz; a.append(d, el("small", "", "Sıklık"), r1, el("small", "", "Güç"), r2); ciz(); },
  isik(a, bitti) { const k = el("div", "ko-isik"), seri = Array.from({ length: 5 }, () => rnd(4)), R = ["#ff5d73", "#ffd257", "#4be08a", "#5ab8ff"]; let n = 0, acik = false;
    const yak = i => { const b = k.children[i]; b.classList.add("yan"); bip([262, 330, 392, 523][i], .35); setTimeout(() => b.classList.remove("yan"), 330); };
    const goster = () => { acik = false; n = 0; seri.forEach((x, i) => setTimeout(() => { if (k.isConnected) { yak(x); if (i === 4) acik = true; } }, 700 + i * 560)); };
    R.forEach((r, i) => { const b = btn("", () => { if (!acik) return; yak(i); if (seri[n] !== i) { bip(110, .4); return goster(); } if (++n === 5) { acik = false; setTimeout(bitti, 600); } }, "ko-kristal"); b.style.setProperty("--r", r); b.setAttribute("aria-label", "Kristal " + (i + 1)); k.append(b); });
    a.append(el("p", "", "Kristallerin sırasını izle, sonra aynısını çal."), k, btn("Tekrar göster", goster, "ko-btn ince")); goster(); },
  kalkan(a, bitti) { const k = el("div", "ko-radar"), yaz = el("p"), gemi = el("div", "ko-gemi"); let n = 0; const say = () => { yaz.textContent = `Kayalar gemiye değmeden dokun: ${n}/12`; };
    gemi.innerHTML = svg("0 0 40 40", '<circle cx="20" cy="20" r="18" fill="#4be0c022" stroke="#4be0c0"/><path d="M20 6c8 8 8 17 5 25H15c-3-8-3-17 5-25z" fill="#eef"/><circle cx="20" cy="18" r="4" fill="#5ab8ff"/>'); k.append(gemi);
    const yeni = () => { if (!k.isConnected || n >= 12) return; const b = btn("", () => {}, "ko-kaya"), aci = Math.random() * 6.28; b.setAttribute("aria-label", "Asteroit"); k.append(b);
      const an = b.animate([{ transform: `translate(${Math.cos(aci) * 170}px,${Math.sin(aci) * 130}px) rotate(0)` }, { transform: "translate(0,0) rotate(300deg)" }], { duration: 2600 - n * 80, fill: "forwards" });
      b.onpointerdown = () => { an.cancel(); b.remove(); n++; bip(200 + n * 45, .12); say(); if (n === 12) { k.querySelectorAll(".ko-kaya").forEach(x => x.remove()); setTimeout(bitti, 500); } };
      an.onfinish = () => { if (!b.isConnected) return; b.remove(); n = Math.max(0, n - 2); say(); bip(90, .4); gemi.animate([{ transform: "scale(1.5)", filter: "hue-rotate(160deg)" }, { transform: "none" }], 350); };
      setTimeout(yeni, 850 - n * 25); };
    say(); a.append(yaz, k); setTimeout(yeni, 600); }
};
Object.assign(GOREV, BULMACA);
function oynat(kok, i, bitince) {
  if (!document.getElementById("k32-css")) { const l = el("link"); l.id = "k32-css"; l.rel = "stylesheet"; l.href = "kulup-32.css?v=1"; document.head.append(l); }
  const p = el("div", "k32"), c = el("div", "ko-cihaz"), uzay = el("div", "ko-uzay"), gez = el("i", "ko-gezegen"), kisi = el("div", "ko-kisi"), man = el("div", "ko-manzara"), konsol = el("div", "ko-konsol"), cubuk = el("i", "ko-ilerleme"), satir = tam(i), gorevSay = satir.filter(x => x[0] === "*").length, ara = "kl_32ara_" + i; let n = 0, zm = 0; try { n = Math.min(satir.length - 1, +localStorage.getItem(ara) || 0); } catch (_) {}
  gez.style.setProperty("--a", DURAK[i][2]); gez.style.setProperty("--b", DURAK[i][3]); man.innerHTML = svg("0 0 200 100", MANZARA[i]);
  const sesDugme = btn("♪", () => sesDugme.classList.toggle("kapali", MUZIK.sessiz()), "ko-ses" + (MUZIK.kapali ? " kapali" : "")); sesDugme.setAttribute("aria-label", "Sesi aç veya kapat");
  const kapat = () => { clearInterval(zm); MUZIK.dur(); p.remove(); removeEventListener("hashchange", kapat); };
  uzay.append(el("i", "ko-yildiz"), el("i", "ko-yildiz iki"), gez, man, kisi, btn("×", () => kapat(), "ko-kapat"), sesDugme, el("b", "ko-baslik", `Bölüm ${i + 1} · ${AD[i]}`), cubuk);
  uzay.onpointermove = e => { const r = uzay.getBoundingClientRect(); uzay.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5).toFixed(2)); uzay.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5).toFixed(2)); };
  const perde = el("div", "ko-perde"); perde.append(el("small", "", `BÖLÜM ${i + 1}`), el("h2", "", AD[i]), el("p", "", n ? "Kaldığın yerden devam ediyorsun." : "32. Koltuk"));
  c.append(uzay, konsol, perde); p.append(c); document.body.append(p); addEventListener("hashchange", kapat); MUZIK.basla(); setTimeout(() => perde.remove(), 2600);
  const goster = k => { kisi.innerHTML = YUZ[k] || ""; kisi.className = "ko-kisi " + (YUZ[k] ? "var " + k : ""); };
  const yaz = (kim, metin, sonra) => { clearInterval(zm); goster(kim); const t = el("p", "ko-soz " + kim); konsol.replaceChildren(el("small", "ko-kim " + kim, { A: "Seyir defteri", K: "PUSULA", N: "Deren" }[kim]), t); let h = 0;
    const tam = () => { clearInterval(zm); h = metin.length; t.textContent = metin; if (!konsol.querySelector(".ko-btn")) konsol.append(btn("Devam ▸", sonra)); };
    zm = setInterval(() => { t.textContent = metin.slice(0, ++h); if (h % 3 === 0 && kim !== "A") bip(kim === "N" ? 640 : 380, .03, .03); if (h >= metin.length) tam(); }, 24); t.onclick = tam; };
  const ileri = () => {
    if (!p.isConnected) return; cubuk.style.width = n / satir.length * 100 + "%"; if (n >= satir.length) { try { localStorage.removeItem(ara); } catch (_) {} kapat(); return bitince(); } try { localStorage.setItem(ara, n); } catch (_) {} const s = satir[n++]; p.classList.toggle("gorevde", s[0] === "*"); konsol.scrollTop = 0;
    if (s[0] === "?") { goster(""); const L = el("div", "ko-secim"); s.slice(1).split("|").forEach(x => { const [sec, cevap] = x.split(">"); L.append(btn(sec, () => yaz("A", cevap, ileri), "ko-sec")); }); return konsol.replaceChildren(el("small", "ko-kim K", "Kararın"), L); }
    if (s[0] === "*") { goster(""); konsol.replaceChildren(el("small", "ko-kim K", `Görev ${satir.slice(0, n).filter(x => x[0] === "*").length}/${gorevSay}`)); const [ad, arg] = s.slice(1).split(":"); uzay.classList.add("sars"); setTimeout(() => uzay.classList.remove("sars"), 500); return GOREV[ad](konsol, () => { if (!p.isConnected) return; [523, 659, 784].forEach((h, x) => setTimeout(() => bip(h, .3), x * 110)); const t = el("div", "ko-zafer", "✓ Görev tamam"); c.append(t); setTimeout(() => { t.remove(); if (p.isConnected) ileri(); }, 1300); }, arg); }
    yaz(s[0], s.slice(2), ileri);
  };
  ileri();
}
export function oyunPaneli(kok, { uid, kulup, puan }) {
  const anahtar = `kl_32_${uid}_${kulup}`, oku = () => { try { return +localStorage.getItem(anahtar) || 0; } catch (_) { return 0; } }, s = el("section", "ko-panel");
  const ciz = () => { const bitti = oku(); s.replaceChildren(el("h2", "", "32. Koltuk: gizemi çöz"), el("p", "", "Kokpite geç, kararları sen ver. Her bölümde 3 görev var. Yeni bölümler kulübün yakıtıyla açılır."));
    DURAK.forEach((d, i) => { const acik = puan >= d[0] && i <= bitti, b = btn("", () => oynat(kok, i, () => { try { localStorage.setItem(anahtar, Math.max(oku(), i + 1)); } catch (_) {} ciz(); }), "ko-bolum" + (i < bitti ? " bitti" : "")); b.disabled = !acik;
      b.append(el("b", "", i + 1), el("span", "", i <= bitti || puan >= d[0] ? AD[i] : "???"), el("small", "", i < bitti ? "Tekrar oyna" : acik ? "Oyna ▶" : puan < d[0] ? `${d[0] - puan} yakıt gerek` : "Önceki bölümü bitir")); s.append(b); }); };
  ciz(); return s;
}
