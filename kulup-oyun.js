// Kayıp Sinyal: birinci şahıs kokpit oyunu. Satır dili: A anlatıcı, K gemi yapay zekâsı, N Nova, ? seçim (seçenek>cevap), * görev.
import { DURAK } from "./kulup-ek.js";
const BOLUM = [
`A:Kulübün tozlu radyosu gece yarısı kendi kendine açıldı.
N:...orada... biri var mı?
K:Ben Kıvılcım, bu eski geminin zekâsı. Yirmi yıldır kimse beni çalıştırmamıştı.
K:O ses çok uzaktan geliyor. Cevap verecek miyiz, kaptan?
?Elbette, biri yardım istiyor>Güzel. İlk kuralımız bu olsun: kimse cevapsız kalmayacak.|Önce kim olduğunu öğrenelim>Temkinli kaptan. Sevdim. Ama sinyal zayıflıyor.
A:Motorlar öksürdü. Konsolun altından kıvılcımlar çıktı.
*kablo
K:Güç geldi! Mürettebat koltuklarına. Kalkıyoruz.`,
`K:Ay’ın karanlık yüzündeyiz. Şu paslı feneri görüyor musun?
A:Fenerin içinde bir kayıt cihazı yanıp sönüyor.
K:Kayıt şifreli. Işıkların sırasını aklında tut.
*hafiza
N:Kayıt 1. Adım Nova. Küçük gezegenimde herkes gitti. Ben nöbette kaldım.
N:Kayıt 40. Bugün de kimse cevap vermedi. Belki sesim çirkindir.
?Sesin çirkin değil, biz duyduk>Kıvılcım mesajını kaydetti. Belki bir gün Nova’ya ulaşır.|Sessizce dinlemeye devam et>Bazen dinlemek de cevaptır. Kayıt sonuna kadar çaldı.
K:Rotayı Mars’a çeviriyorum. Sıradaki verici orada.`,
`A:Mars’ta kızıl fırtına. Verici kulesi yan yatmış.
K:Anteni tek kişi tutamaz. Herkese bir iş vermeliyiz.
?Herkes güçlü olduğu işi seçsin>Mürettebat hızla dağıldı. Kimse boşta kalmadı.|En sessiz üyeye de ne istediğini sor>Az konuşan üye frekanstan en iyi anlayanmış. Sormasan bilemezdik.
K:Şimdi frekansı yakala. Çubuklar dolunca sabit tut.
*frekans
N:Biri mi var? Cızırtı değil bu... Gerçekten biri mi var?
K:Bizi duydu, kaptan. İlk kez.`,
`K:Asteroit kuşağı. Kalkanlar elle çalışıyor, hazır ol.
*kalkan
A:Bir kaya gövdeyi sıyırdı. Mürettebattan biri yanlış düğmeye bastığı için ağlamaklı.
?Herkes hata yapar, birlikte düzeltelim>Omuzları rahatladı. Beş dakika sonra arızayı o buldu.|Bir dahaki sefere o düğmeyi birlikte kontrol edelim>Plan yapmak iyi geldi. Artık her düğmenin iki bekçisi var.
N:Size bir sır: yol tarif edemem. Çünkü birinin geleceğine inanmayı bırakmıştım.
K:O zaman haritayı biz çizeriz.`,
`A:Jüpiter’in dev fırtınası gemiyi yutuyor. Yakıt göstergesi titriyor.
K:Dürüst olayım: dönersek güvendeyiz. Devam edersek zor olacak.
?Devam ediyoruz>Kıvılcım ışıklarını parlattı. “Biliyordum,” dedi.|Mürettebata danışalım>Tek tek konuştunuz. Korkan da oldu, ama kimse Nova’yı bırakmak istemedi.
*kablo
*kalkan
N:Kimsenin geleceğini sanmıyordum. Işığı açık bırakacağım.`,
`A:Satürn’ün halkaları buzdan bir labirent gibi.
K:Geçidi Nova’nın ışık şifresi açıyor.
*hafiza
N:Sizi görüyorum! Ama... ya beni sevmezseniz?
?Tanışmadan bilemeyiz, biz de heyecanlıyız>Nova güldü. İlk kez.|Seni olduğun gibi tanımak istiyoruz>Uzun bir sessizlik. Sonra: “Peki. Gelin.”
*frekans
K:Son yaklaşma. Nefes alın, kaptan.`,
`A:Gezegen küçücük ve loş. Tek bir pencerede ışık yanıyor.
N:Kapı açık. Çay yaptım. Kaç kişi olduğunuzu bilmediğim için hep fazla yaptım.
?Mürettebatta sana bir koltuk ayırdık>Nova koltuğa dokundu. Gezegen bir anda ışıkla doldu.|Burayı birlikte güzelleştirelim>Herkes bir lamba astı. Gezegen yıldız gibi parladı.
N:Bir şey soracağım. Başka yerlerde de sinyal gönderen var mıdır?
K:Vardır. Belki yan sırada oturuyordur.
A:Görev tamamlandı. Gerçek dünyada bir sinyal ara: bugün yalnız duran birine selam ver.`];
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c = "ko-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const rnd = n => Math.floor(Math.random() * n);
const NOVA = '<svg viewBox="0 0 100 130" aria-hidden="true"><ellipse cx="50" cy="122" rx="34" ry="6" fill="#7ff" opacity=".35"/><g fill="#8ff6ff" opacity=".85"><path d="M28 118q0-42 22-42t22 42z"/><circle cx="50" cy="50" r="30"/><path d="M50 20V6" stroke="#8ff6ff" stroke-width="3"/><circle cx="50" cy="6" r="5"/></g><ellipse cx="50" cy="52" rx="22" ry="19" fill="#0b2a44"/><g class="ko-goz" fill="#fff"><circle cx="42" cy="49" r="4"/><circle cx="58" cy="49" r="4"/></g><path d="M43 61q7 4 14 0" stroke="#fff" stroke-width="2" fill="none"/></svg>';
let ses = null;
const bip = (h, s = .12) => { try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); ses.resume(); const o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime; o.frequency.value = h; g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + s); o.connect(g).connect(ses.destination); o.start(); o.stop(t + s); } catch (_) {} };
const GOREV = {
  kablo(a, bitti) { const R = ["#ff5d73", "#ffd257", "#4be08a", "#5ab8ff"], sag = [...R].sort(() => Math.random() - .5); let sec = null, n = 0; const k = el("div", "ko-kablo"), L = el("div"), S = el("div");
    R.forEach((r, i) => { const b = btn("●", () => { sec = b; [...L.children].forEach(x => x.classList.toggle("sec", x === b)); bip(300 + i * 80); }, "ko-uc"); b.style.color = r; b.dataset.r = r; L.append(b); });
    sag.forEach(r => { const b = btn("●", () => { if (!sec) return; if (sec.dataset.r !== r) { bip(120, .3); return; } b.disabled = sec.disabled = true; b.classList.add("tamam"); sec.classList.add("tamam"); sec = null; bip(700); if (++n === 4) bitti(); }, "ko-uc"); b.style.color = r; S.append(b); });
    k.append(L, S); a.append(el("p", "", "Kabloları onar: soldan bir renk seç, sağda aynısına dokun."), k); },
  hafiza(a, bitti) { const k = el("div", "ko-isik"), seri = Array.from({ length: 5 }, () => rnd(4)), R = ["#ff5d73", "#ffd257", "#4be08a", "#5ab8ff"]; let n = 0, acik = false;
    const yak = i => { const b = k.children[i]; b.classList.add("yan"); bip(330 + i * 110, .25); setTimeout(() => b.classList.remove("yan"), 320); };
    const goster = () => { acik = false; n = 0; seri.forEach((x, i) => setTimeout(() => { if (k.isConnected) { yak(x); if (i === seri.length - 1) acik = true; } }, 600 + i * 560)); };
    R.forEach((r, i) => { const b = btn("", () => { if (!acik) return; yak(i); if (seri[n] !== i) { bip(110, .4); return setTimeout(goster, 500); } if (++n === seri.length) { acik = false; bitti(); } }, "ko-dugme"); b.style.setProperty("--r", r); b.setAttribute("aria-label", "Işık " + (i + 1)); k.append(b); });
    a.append(el("p", "", "Işıkların sırasını izle, sonra aynısını tekrarla."), k, btn("Tekrar göster", goster, "ko-btn ince")); goster(); },
  frekans(a, bitti) { const hedef = 12 + rnd(76), r = el("input", "ko-ayar"), d = el("div", "ko-dalga"); let tut = 0; r.type = "range"; r.min = 0; r.max = 100; r.value = hedef > 50 ? 5 : 95; r.setAttribute("aria-label", "Frekans"); for (let i = 0; i < 16; i++) d.append(el("i"));
    const z = setInterval(() => { if (!d.isConnected) return clearInterval(z); const y = Math.max(0, 1 - Math.abs(r.value - hedef) / 35); [...d.children].forEach((c, i) => c.style.transform = `scaleY(${.08 + y * (.5 + .5 * Math.abs(Math.sin(Date.now() / 120 + i)))})`); tut = y > .88 ? tut + 1 : 0; if (tut > 14) { clearInterval(z); bip(880, .4); bitti(); } }, 90);
    a.append(el("p", "", "Kadranı çevir. Dalga en yükseğe çıkınca sabit tut."), d, r); },
  kalkan(a, bitti) { const k = el("div", "ko-radar"); let n = 0; const yaz = el("p", "", "Kayalara dokunarak patlat: 0/10");
    const yeni = () => { if (!k.isConnected || n >= 10) return; const b = btn("", () => { b.remove(); bip(200 + n * 50); yaz.textContent = `Kayalara dokunarak patlat: ${++n}/10`; if (n === 10) { k.replaceChildren(); bitti(); } }, "ko-kaya"); b.setAttribute("aria-label", "Asteroit"); b.style.left = 5 + rnd(78) + "%"; b.style.top = 5 + rnd(68) + "%"; k.append(b); setTimeout(() => b.remove(), 2200); setTimeout(yeni, 620); };
    a.append(yaz, k); setTimeout(yeni, 300); }
};
function oynat(kok, i, bitince) {
  const p = el("div", "ko"), uzay = el("div", "ko-uzay"), gez = el("i", "ko-gezegen"), nova = el("div", "ko-nova"), konsol = el("div", "ko-konsol"), satir = BOLUM[i].split("\n"); let n = 0, zm = 0;
  gez.style.setProperty("--a", DURAK[i][2]); gez.style.setProperty("--b", DURAK[i][3]); nova.innerHTML = NOVA;
  uzay.append(el("i", "ko-yildiz"), el("i", "ko-yildiz iki"), gez, nova, el("i", "ko-cam"), btn("×", () => { clearInterval(zm); p.remove(); }, "ko-kapat"), el("b", "ko-baslik", `Bölüm ${i + 1}: ${DURAK[i][1]}`));
  uzay.onpointermove = e => { const r = uzay.getBoundingClientRect(); uzay.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5).toFixed(2)); uzay.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5).toFixed(2)); };
  p.append(uzay, konsol); kok.append(p);
  const yaz = (kim, metin, sonra) => { clearInterval(zm); const ad = { A: "Seyir defteri", K: "Kıvılcım", N: "Nova" }[kim], t = el("p", "ko-soz"); nova.classList.toggle("var", kim === "N"); konsol.replaceChildren(el("small", "ko-kim " + kim, ad), t); let c = 0;
    const tam = () => { clearInterval(zm); c = metin.length; t.textContent = metin; if (!konsol.querySelector(".ko-btn")) konsol.append(btn("Devam ▸", sonra)); };
    zm = setInterval(() => { t.textContent = metin.slice(0, ++c); if (c % 3 === 0) bip(kim === "N" ? 620 : 420, .03); if (c >= metin.length) tam(); }, 28); t.onclick = tam; };
  const ileri = () => {
    if (!p.isConnected) return; if (n >= satir.length) { p.remove(); return bitince(); } const s = satir[n++];
    if (s[0] === "?") { const L = el("div", "ko-secim"); s.slice(1).split("|").forEach(x => { const [sec, cevap] = x.split(">"); L.append(btn(sec, () => yaz("A", cevap, ileri), "ko-sec")); }); nova.classList.remove("var"); return konsol.replaceChildren(el("small", "ko-kim K", "Kararın"), L); }
    if (s[0] === "*") { nova.classList.remove("var"); konsol.replaceChildren(el("small", "ko-kim K", "Görev")); uzay.classList.add("sars"); setTimeout(() => uzay.classList.remove("sars"), 500); return GOREV[s.slice(1)](konsol, () => setTimeout(() => yaz("K", "Görev tamam. Harika iş, kaptan.", ileri), 350)); }
    yaz(s[0], s.slice(2), ileri);
  };
  ileri();
}
export function oyunPaneli(kok, { uid, kulup, puan }) {
  const anahtar = `kl_oyun_${uid}_${kulup}`, oku = () => { try { return +localStorage.getItem(anahtar) || 0; } catch (_) { return 0; } }, s = el("section", "ko-panel");
  const ciz = () => { const bitti = oku(); s.replaceChildren(el("h2", "", "Kayıp Sinyal: oyunu oyna"), el("p", "", "Kokpite geç, kararları sen ver. Yeni bölümler kulübün yakıtıyla açılır."));
    DURAK.forEach((d, i) => { const acik = puan >= d[0] && i <= bitti, b = btn("", () => oynat(kok, i, () => { try { localStorage.setItem(anahtar, Math.max(oku(), i + 1)); } catch (_) {} ciz(); }), "ko-bolum" + (i < bitti ? " bitti" : "")); b.disabled = !acik;
      b.append(el("b", "", i + 1), el("span", "", i <= bitti || puan >= d[0] ? d[1] : "???"), el("small", "", i < bitti ? "Tekrar oyna" : acik ? "Oyna ▶" : puan < d[0] ? `${d[0] - puan} yakıt gerek` : "Önceki bölümü bitir")); s.append(b); }); };
  ciz(); return s;
}
