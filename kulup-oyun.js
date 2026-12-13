// Kayıp Sinyal: Geliştirilmiş birinci şahıs kokpit bilim-kurgu oyunu.
// Satır dili: A seyir defteri, K yapay zekâ Kıvılcım, N android Nova, ? seçim (seçenek>cevap), * görev.
import { DURAK } from "./kulup-ek.js";

const BOLUM = [
`A:Saat 02:14. Kulüp odasındaki eski kısa dalga telsiz, fişi çekili olduğu halde kendi kendine cızırdamaya başladı.
A:Ekranda tek bir koordinat yanıp sönüyor: Sessizlik Kuşağı, Sektör 7.
N:...burada... biri kaldı mı? Frekans... kırılıyor...
K:Sistemler uyandırılıyor. Ben Kıvılcım, Aurora-9 keşif gemisinin çekirdek zekâsıyım. Tam yirmi iki yıldır uykudaydım.
K:Kaptan, bu sinyal sıradan bir yardım çağrısı değil. Sadece bizim eski askeri şifremizi kullanan bir üsten gelebilir.
?Sinyale hemen yanıt verelim, yalnız kalmasın>Kıvılcım vericiyi açtı. "İyi karar kaptan. Sessizlik en ağır yüktür."|Önce sinyalin kaynağını ve riskini tarayalım>Kıvılcım sensörleri çalıştırdı. "Temkinli liderlik... Mürettebatın güvende kalmasını sağlayacak."
A:Ana reaktör devreye girerken gövdeden metalik bir gıcırtı yükseldi. Güç dağıtım panosu kıvılcımlar saçıyor!
*kablo
K:Ana baralar dengelendi! Motorlar %100 güçte. Kemerleri bağlayın kaptan, atmosferden çıkıyoruz.`,

`K:Ay’ın karanlık yüzündeki krater hattına ulaştık. Aşağıda terk edilmiş bir röle istasyonu var.
A:İstasyonun kubbesi yarı yarıya tozla örtülmüş ama tepesindeki mavi işaret lambası hâlâ nabız gibi atıyor.
K:İstasyonun kara kutusuna bağlandım. Ancak veri çekirdeği optik bir kilit ile korunuyor.
*hafiza
N:Kayıt 01... Ben Nova. Keşif ekibi fırtına yüzünden tahliye edildiğinde, veri aktarımını tamamlamak için geride kaldım.
N:Kayıt 118... Bugün de kimse dönmedi. Belki de bu istasyon haritalardan çoktan silinmiştir.
?Haritalardan silinmiş olsan bile seni biz bulduk Nova>Kıvılcım mesajı yüksek frekanstan uzaya fırlattı. "Mesaj yola çıktı kaptan."|Kayıtların devamını dinleyip ipucu arayalım>Kayıt sonuna kadar çözüldü. Nova’nın bataryası kritik seviyeye inmiş.
K:Rotayı Mars yörüngesindeki eski uydulara çeviriyorum. Sinyali güçlendirmemiz şart.`,

`A:Mars’ın kızıl toz bulutları ufku tamamen kapatmış durumda. Eski iletişim kulesi fırtınada yan yatmış.
K:Kaptan, kuledeki manuel vericiyi hizalamak için mürettebat arasında iş bölümü yapmalıyız. Fırtına şiddetleniyor.
?Herkese yeteneğine en uygun görevi verelim>Ekip saniyeler içinde yerini aldı. Kimse tereddüt etmedi, koordinasyon kusursuz.|En çekingen üyeye de söz hakkı verip fikrini alalım>Arka planda bekleyen üye frekans modülasyonunu herkesten iyi biliyormuş! Büyük bir krizi önledi.
K:Verici hizalandı! Şimdi taşıyıcı dalgayı yakalayıp sinyali sabitle kaptan.
*frekans
N:Bu... bu parazit değil! Bir gemi motoru sesi duyuyorum! Gerçekten birileri geldi mi?!
K:Bağlantı kuruldu kaptan! Sesimiz yirmi iki yıl sonra ilk kez karşı tarafa ulaştı.`,

`A:Mars’tan ayrıldıktan hemen sonra yoğun bir asteroit kuşağına girdik. Gövde sensörleri kırmızı alarm veriyor.
K:Otomatik savunma sistemi devre dışı! Kalkanları manuel olarak yönlendirmelisin kaptan.
*kalkan
A:Büyük bir kaya parçası yan kanadı sıyırdı. Kontrol panelindeki genç mürettebat üyesi yanlış vanayı kapattığı için paniklemiş durumda.
?Sorun değil, ekip olmak hataları birlikte telafi etmektir>Gencin ellerinin titremesi durdu. Hemen yedek devreyi aktif edip basıncı dengeledi.|Bir dahaki manevrada bu paneli iki kişi birlikte yönetelim>Sistematik yaklaşımın ekibe güven verdi. Artık hiçbir istasyon tek başına kalmayacak.
N:Size bir gerçeği söylemeliyim... İstasyonun kalkanları çöktü. Buraya gelirseniz kendi geminizi de riske atarsınız.
K:Kaptan, gemi kayıtlarında gizli bir protokol buldum. Yirmi iki yıl önce bu görev bilerek iptal edilmiş.`,

`A:Jüpiter’in devasa manyetik fırtınası gemiyi sarsıyor. Dış kameralarda sadece mor şimşekler görünüyor.
K:Dürüst olacağım kaptan: Şu an geri dönersek gemiyi ve mürettebatı %100 kurtarırız. İlerlersek geri dönüş yakıtımız kalmayabilir.
?Geri dönmüyoruz, başladığımız işi bitireceğiz>Kıvılcım tüm köprü ışıklarını parlattı. "Aurora-9 ruhu işte budur kaptan."|Kararı tüm mürettebatla birlikte oylayalım>Kısa bir sessizliğin ardından herkes aynı anda elini kaldırdı. Kimse Nova’yı geride bırakmak istemiyor.
*kablo
*sifre
K:Fırtına çekirdeğinden çıktık! Güvenlik duvarı aşıldı ve yedek yakıt hücreleri devreye girdi.
N:Sizin için dış kapı kilidini şimdiden açtım... Ama hâlâ inanamıyorum.`,

`A:Satürn’ün buz halkaları arasından süzülüyoruz. Kristal parçaları kokpit camına çarpıp melodi gibi sesler çıkarıyor.
K:Nova’nın istasyonuna giden son güvenlik geçidi şifreli bir dizi istiyor. Odaklan kaptan.
*hafiza
N:Radarımda ışıklarınızı görüyorum! Çok yakındasınız... Ama ya beni gördüğünüzde hayal kırıklığına uğrarsanız? Ben sadece eski bir bakım ünitesiyim.
?Biz bir makineyi değil, yirmi iki yıl umudunu kaybetmeyen bir dostu almaya geldik>Nova’nın vizöründe parlak bir ışık belirdi. "Bu... duyduğum en güzel veri."|Önyargısız bir ekip olarak seni tanımak için sabırsızlanıyoruz>İstasyondan gelen sinyal bir anda güçlendi: "İniş pisti ışıklarını yaktım kaptan!"
*frekans
K:İniş takımları kilitlendi. Son yaklaşma manevrası başlıyor.`,

`A:Sessizlik Kuşağı’ndaki küçük gezegenin yüzeyine yumuşak bir iniş yaptık. Dışarıda yıldızlar hiç olmadığı kadar parlak.
A:Hava kilidi açıldığında, elinde sıcak içecek kaplarıyla bekleyen Nova’nın mavi ışığı karanlığı aydınlattı.
N:Hoş geldiniz kaptan... Kaç kişi geleceğinizi bilmediğim için masayı hep kalabalık kurdum.
?Aurora-9 mürettebatında senin yerin zaten hazırdı Nova>Nova gemiye adım attığı an tüm köprü sistemleri altın rengiyle parladı.|Bu istasyonu birlikte yeni bir keşif üssüne dönüştürelim>Mürettebat hemen malzemeleri indirdi; ıssız gezegen bir anda canlı bir merkeze dönüştü.
N:Kaptan, evrende bizim gibi sinyal gönderip duyulmayı bekleyen başka kaç kişi vardır dersiniz?
K:Çoktur Nova. Bazen uzak galaksilerde, bazen de hemen yan sıramızda oturuyorlardır.
A:GÖREV TAMAMLANDI. Gerçek dünyadaki görevin: Bugün çevrende sessiz kalan, kendini yalnız hisseden birine ilk sinyali sen gönder.`
];

const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c = "ko-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const rnd = n => Math.floor(Math.random() * n);

// Yeni, detaylı, çok katmanlı fütüristik android/robot Nova SVG'si
const NOVA = `
<svg viewBox="0 0 140 150" aria-hidden="true">
  <defs>
    <linearGradient id="nv-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f7fa"/>
      <stop offset="100%" stop-color="#80deea"/>
    </linearGradient>
    <linearGradient id="nv-visor" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#071929"/>
      <stop offset="100%" stop-color="#103754"/>
    </linearGradient>
    <radialGradient id="nv-glow">
      <stop offset="0%" stop-color="#00e5ff" stop-opacity=".6"/>
      <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Alt Hologram Halesi -->
  <ellipse cx="70" cy="140" rx="44" ry="7" fill="url(#nv-glow)"/>
  <ellipse cx="70" cy="140" rx="26" ry="3.5" fill="none" stroke="#4dd0e1" stroke-width="1.5" opacity=".7"/>
  
  <!-- Omuzlar ve Gövde -->
  <path d="M36 128 C36 102, 104 102, 104 128 Z" fill="url(#nv-body)" stroke="#26c6da" stroke-width="2"/>
  <rect x="27" y="108" width="12" height="16" rx="6" fill="#4dd0e1"/>
  <rect x="101" y="108" width="12" height="16" rx="6" fill="#4dd0e1"/>
  <!-- Göğüs Reaktörü -->
  <circle cx="70" cy="117" r="7" fill="#0b2942" stroke="#00e5ff" stroke-width="2"/>
  <circle class="ko-cekirdek" cx="70" cy="117" r="3.5" fill="#7ef9ff"/>

  <!-- Boyun Bağlantısı -->
  <rect x="61" y="92" width="18" height="12" rx="4" fill="#263238"/>
  <line x1="64" y1="96" x2="76" y2="96" stroke="#00e5ff" stroke-width="1.5"/>

  <!-- Kulak Antenleri -->
  <rect x="24" y="52" width="9" height="24" rx="4.5" fill="#26c6da"/>
  <rect x="107" y="52" width="9" height="24" rx="4.5" fill="#26c6da"/>
  <path d="M70 28 V13" stroke="#80deea" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="70" cy="11" r="5" fill="#00e5ff"/>
  <circle cx="70" cy="11" r="9" fill="none" stroke="#00e5ff" stroke-width="1.2" opacity=".6"/>

  <!-- Kask / Kafa -->
  <rect x="31" y="28" width="78" height="66" rx="30" fill="url(#nv-body)" stroke="#4dd0e1" stroke-width="2.5"/>
  <!-- Alın Çizgisi -->
  <path d="M54 34 H86" stroke="#00acc1" stroke-width="2.5" stroke-linecap="round"/>

  <!-- Dijital Vizör Ekranı -->
  <rect x="39" y="42" width="62" height="42" rx="18" fill="url(#nv-visor)" stroke="#00e5ff" stroke-width="1.8"/>
  
  <!-- İfade Gözleri ve Yanak LED'leri -->
  <g class="ko-goz">
    <ellipse cx="55" cy="61" rx="6.5" ry="8" fill="#7ef9ff"/>
    <circle cx="57" cy="58" r="2.2" fill="#ffffff"/>
    <ellipse cx="85" cy="61" rx="6.5" ry="8" fill="#7ef9ff"/>
    <circle cx="87" cy="58" r="2.2" fill="#ffffff"/>
  </g>
  <rect x="45" y="71" width="7" height="3" rx="1.5" fill="#ff80ab" opacity=".8"/>
  <rect x="88" y="71" width="7" height="3" rx="1.5" fill="#ff80ab" opacity=".8"/>
  <path d="M63 72 Q70 77 77 72" stroke="#7ef9ff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
</svg>`;

let ses = null;
const bip = (h, s = .12, tip = "sine") => {
  try {
    ses = ses || new (window.AudioContext || window.webkitAudioContext)();
    ses.resume();
    const o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime;
    o.type = tip;
    o.frequency.value = h;
    g.gain.setValueAtTime(.06, t);
    g.gain.exponentialRampToValueAtTime(.001, t + s);
    o.connect(g).connect(ses.destination);
    o.start();
    o.stop(t + s);
  } catch (_) {}
};

const GOREV = {
  // 1. Geliştirilmiş SVG Kablo Çizimli Onarım Görevi
  kablo(a, bitti) {
    const R = ["#ff5d73", "#ffd257", "#4be08a", "#38bdf8"];
    const sag = [...R].sort(() => Math.random() - .5);
    let sec = null, n = 0;
    const kutu = el("div", "ko-gorev-kutu");
    const pano = el("div", "ko-pano");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const L = el("div", "ko-sutun"), S = el("div", "ko-sutun");

    const cizKablo = (solBtn, sagBtn, renk) => {
      const pr = pano.getBoundingClientRect();
      const r1 = solBtn.getBoundingClientRect();
      const r2 = sagBtn.getBoundingClientRect();
      const x1 = r1.right - pr.left - 4, y1 = r1.top + r1.height / 2 - pr.top;
      const x2 = r2.left - pr.left + 4, y2 = r2.top + r2.height / 2 - pr.top;
      const cx = (x1 + x2) / 2;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
      path.setAttribute("stroke", renk);
      path.setAttribute("stroke-width", "6");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("fill", "none");
      path.style.filter = `drop-shadow(0 0 6px ${renk})`;
      svg.append(path);
    };

    R.forEach((r, i) => {
      const b = el("button", "ko-uc");
      b.type = "button";
      b.style.color = r;
      b.dataset.r = r;
      b.append(el("i"));
      b.onclick = () => {
        if (b.disabled) return;
        sec = b;
        [...L.children].forEach(x => x.classList.toggle("sec", x === b));
        bip(320 + i * 90, .1, "triangle");
      };
      L.append(b);
    });

    sag.forEach(r => {
      const b = el("button", "ko-uc");
      b.type = "button";
      b.style.color = r;
      b.append(el("i"));
      b.onclick = () => {
        if (!sec || b.disabled) return;
        if (sec.dataset.r !== r) {
          bip(110, .28, "sawtooth");
          sec.classList.remove("sec");
          sec = null;
          return;
        }
        b.disabled = sec.disabled = true;
        b.classList.add("tamam");
        sec.classList.remove("sec");
        sec.classList.add("tamam");
        cizKablo(sec, b, r);
        sec = null;
        bip(680, .15, "triangle");
        if (++n === 4) setTimeout(bitti, 350);
      };
      S.append(b);
    });

    pano.append(svg, L, S);
    kutu.append(el("p", "ko-gorev-baslik", "⚡ Güç Panosu: Soldaki soketi seçip sağdaki aynı renkle birleştir."), pano);
    a.append(kutu);
  },

  // 2. Hafıza Matrisi
  hafiza(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const k = el("div", "ko-isik");
    const seri = Array.from({ length: 5 }, () => rnd(4));
    const R = ["#ff5d73", "#ffd257", "#4be08a", "#38bdf8"];
    let n = 0, acik = false;

    const yak = i => {
      const b = k.children[i];
      b.classList.add("yan");
      bip(340 + i * 115, .24);
      setTimeout(() => b.classList.remove("yan"), 320);
    };

    const goster = () => {
      acik = false;
      n = 0;
      seri.forEach((x, i) => setTimeout(() => {
        if (k.isConnected) {
          yak(x);
          if (i === seri.length - 1) setTimeout(() => { acik = true; }, 250);
        }
      }, 550 + i * 540));
    };

    R.forEach((r, i) => {
      const b = btn("", () => {
        if (!acik) return;
        yak(i);
        if (seri[n] !== i) {
          bip(110, .35, "sawtooth");
          acik = false;
          return setTimeout(goster, 600);
        }
        if (++n === seri.length) {
          acik = false;
          setTimeout(bitti, 300);
        }
      }, "ko-dugme");
      b.style.setProperty("--r", r);
      b.setAttribute("aria-label", "Sinyal Işığı " + (i + 1));
      k.append(b);
    });

    kutu.append(el("p", "ko-gorev-baslik", "🔐 Optik Kilit: Sinyal sırasını izle ve aynısını tekrarla."), k, btn("Sırayı Tekrar İzle", goster, "ko-btn ince"));
    a.append(kutu);
    goster();
  },

  // 3. Frekans Osiloskopu
  frekans(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const hedef = 14 + rnd(72);
    const r = el("input", "ko-ayar");
    const d = el("div", "ko-dalga");
    const durum = el("p", "ko-gorev-baslik", "📡 Frekans Ayarı: Dalga zirveye ulaştığında sabit tut.");
    let tut = 0;

    r.type = "range"; r.min = 0; r.max = 100;
    r.value = hedef > 50 ? 6 : 94;
    r.setAttribute("aria-label", "Frekans Kadranı");
    for (let i = 0; i < 18; i++) d.append(el("i"));

    const z = setInterval(() => {
      if (!d.isConnected) return clearInterval(z);
      const y = Math.max(0, 1 - Math.abs(r.value - hedef) / 30);
      [...d.children].forEach((c, i) => {
        c.style.transform = `scaleY(${.08 + y * (.55 + .45 * Math.abs(Math.sin(Date.now() / 110 + i * .7)))})`;
      });
      if (y > .88) {
        tut++;
        durum.textContent = `📡 Sinyal kilitleniyor... %${Math.min(100, Math.round(tut / 15 * 100))}`;
        if (tut % 4 === 0) bip(520 + tut * 20, .06);
      } else {
        tut = 0;
        durum.textContent = "📡 Frekans Ayarı: Dalga zirveye ulaştığında sabit tut.";
      }
      if (tut > 15) {
        clearInterval(z);
        bip(880, .35);
        bitti();
      }
    }, 85);

    kutu.append(durum, d, r);
    a.append(kutu);
  },

  // 4. Lazer Kalkan Radarı
  kalkan(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const k = el("div", "ko-radar");
    let n = 0;
    const yaz = el("p", "ko-gorev-baslik", "🛡️ Kalkan Radarı: Göktaşlarını gemiye çarpmadan vur (0/10)");

    const yeni = () => {
      if (!k.isConnected || n >= 10) return;
      const b = btn("", () => {
        b.remove();
        bip(240 + n * 45, .1, "square");
        yaz.textContent = `🛡️ Kalkan Radarı: Göktaşlarını gemiye çarpmadan vur (${++n}/10)`;
        if (n === 10) {
          k.replaceChildren();
          setTimeout(bitti, 250);
        }
      }, "ko-kaya");
      b.setAttribute("aria-label", "Göktaşı");
      b.style.left = 6 + rnd(76) + "%";
      b.style.top = 6 + rnd(66) + "%";
      k.append(b);
      setTimeout(() => b.remove(), 2200);
      setTimeout(yeni, 580);
    };

    kutu.append(yaz, k);
    a.append(kutu);
    setTimeout(yeni, 300);
  },

  // 5. Yeni Görev: Şifre Kırıcı Matris
  sifre(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const havuz = ["AX-9", "K7-B", "NV-4", "Z2-M", "Q8-R", "T5-L", "P3-X", "V6-D"];
    const hedef = havuz[rnd(havuz.length)];
    const matris = el("div", "ko-matris");
    let kalan = 3;
    const baslik = el("p", "ko-gorev-baslik", `🔓 Şifre Kırıcı: Matristeki "${hedef}" protokolünü bul (Kalan: 3)`);

    const diz = () => {
      matris.replaceChildren();
      const liste = Array.from({ length: 8 }, (_, i) => i === 0 ? hedef : havuz[(rnd(havuz.length - 1) + 1) % havuz.length]);
      if (!liste.includes(hedef)) liste[0] = hedef;
      liste.sort(() => Math.random() - .5).forEach(kod => {
        const b = btn(kod, () => {
          if (kod === hedef) {
            b.classList.add("dogru");
            bip(740, .2);
            if (--kalan === 0) setTimeout(bitti, 300);
            else {
              baslik.textContent = `🔓 Şifre Kırıcı: "${hedef}" protokolünü bul (Kalan: ${kalan})`;
              setTimeout(diz, 260);
            }
          } else {
            b.classList.add("yanlis");
            bip(120, .25, "sawtooth");
          }
        }, "ko-kod");
        matris.append(b);
      });
    };

    diz();
    kutu.append(baslik, matris);
    a.append(kutu);
  }
};

function oynat(kok, i, bitince) {
  const p = el("div", "ko");
  const kabin = el("div", "ko-kabin");
  const uzay = el("div", "ko-uzay");
  const gez = el("i", "ko-gezegen");
  const nova = el("div", "ko-nova");
  const konsol = el("div", "ko-konsol");
  const satir = BOLUM[i].split("\n");
  let n = 0, zm = 0;

  gez.style.setProperty("--a", DURAK[i][2]);
  gez.style.setProperty("--b", DURAK[i][3]);
  nova.innerHTML = NOVA;

  const ustBar = el("div", "ko-ustbar");
  ustBar.append(
    el("span", "ko-baslik", `BÖLÜM 0${i + 1} // ${DURAK[i][1].toUpperCase()}`),
    btn("×", () => { clearInterval(zm); p.remove(); }, "ko-kapat")
  );

  const hud = el("div", "ko-hud");
  hud.append(el("span", "", "SYS: ONLINE"), el("span", "", `SEC-0${i + 1}`));

  uzay.append(el("i", "ko-yildiz"), el("i", "ko-yildiz iki"), gez, nova, el("i", "ko-cam"), ustBar, hud);
  uzay.onpointermove = e => {
    const r = uzay.getBoundingClientRect();
    uzay.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5).toFixed(2));
    uzay.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5).toFixed(2));
  };

  kabin.append(uzay, konsol);
  p.append(kabin);
  kok.append(p);

  const yaz = (kim, metin, sonra) => {
    clearInterval(zm);
    const ad = { A: "Seyir Defteri", K: "Yapay Zekâ · Kıvılcım", N: "Ünite · Nova" }[kim];
    const kutu = el("div", "ko-diyalog");
    const t = el("p", "ko-soz");
    nova.classList.toggle("var", kim === "N");
    kutu.append(el("small", "ko-kim " + kim, ad), t);
    konsol.replaceChildren(kutu);

    let c = 0;
    const tam = () => {
      clearInterval(zm);
      c = metin.length;
      t.textContent = metin;
      if (!konsol.querySelector(".ko-btn")) {
        konsol.append(btn("Devam Et ▸", sonra));
      }
    };

    zm = setInterval(() => {
      t.textContent = metin.slice(0, ++c);
      if (c % 3 === 0) bip(kim === "N" ? 640 : kim === "K" ? 440 : 320, .025);
      if (c >= metin.length) tam();
    }, 24);
    t.onclick = tam;
  };

  const ileri = () => {
    if (!p.isConnected) return;
    if (n >= satir.length) {
      p.remove();
      return bitince();
    }
    const s = satir[n++];
    if (s[0] === "?") {
      const kutu = el("div", "ko-diyalog");
      const L = el("div", "ko-secim");
      s.slice(1).split("|").forEach(x => {
        const [sec, cevap] = x.split(">");
        L.append(btn("▸ " + sec, () => yaz("K", cevap, ileri), "ko-sec"));
      });
      nova.classList.remove("var");
      kutu.append(el("small", "ko-kim K", "Kaptan Kararı Bekleniyor"), L);
      return konsol.replaceChildren(kutu);
    }
    if (s[0] === "*") {
      nova.classList.remove("var");
      uzay.classList.add("sars");
      setTimeout(() => uzay.classList.remove("sars"), 500);
      const gorevAdi = s.slice(1);
      const kutu = el("div", "ko-diyalog");
      kutu.append(el("small", "ko-kim K", "Sistem Müdahalesi"));
      konsol.replaceChildren(kutu);
      return GOREV[gorevAdi](kutu, () => setTimeout(() => yaz("K", "Sistem stabilize edildi. Harika iş çıkardın kaptan.", ileri), 320));
    }
    yaz(s[0], s.slice(2), ileri);
  };

  ileri();
}

export function oyunPaneli(kok, { uid, kulup, puan }) {
  const anahtar = `kl_oyun_${uid}_${kulup}`;
  const oku = () => { try { return +localStorage.getItem(anahtar) || 0; } catch (_) { return 0; } };
  const s = el("section", "ko-panel");

  const ciz = () => {
    const bitti = oku();
    s.replaceChildren(
      el("h2", "", "Kayıp Sinyal: Komuta Köprüsü"),
      el("p", "", "Aurora-9 kokpitine geç, kararları sen ver. Yeni sektörler kulübünün topladığı yakıtla açılır.")
    );
    DURAK.forEach((d, i) => {
      const acik = puan >= d[0] && i <= bitti;
      const b = btn("", () => oynat(kok, i, () => {
        try { localStorage.setItem(anahtar, Math.max(oku(), i + 1)); } catch (_) {}
        ciz();
      }), "ko-bolum" + (i < bitti ? " bitti" : ""));
      b.disabled = !acik;
      b.append(
        el("b", "", "0" + (i + 1)),
        el("span", "", i <= bitti || puan >= d[0] ? d[1] : "Şifreli Sektör"),
        el("small", "", i < bitti ? "TAMAMLANDI ↺" : acik ? "BAŞLAT ▶" : puan < d[0] ? `${d[0] - puan} YAKIT` : "KİLİTLİ")
      );
      s.append(b);
    });
  };

  ciz();
  return s;
}
