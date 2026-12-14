// Kayıp Sinyal: Çok görevli, etkileşimli bilim-kurgu kokpit macerası.
// Satır dili: A seyir defteri, K yapay zekâ Kıvılcım, N android Nova, ? seçim (seçenek>cevap), * görev.
import { DURAK } from "./kulup-ek.js";

const BOLUM = [
// BÖLÜM 1: 2 Görev (kablo, reaktor) + 2 Karar
`A:Gece 02:14. Kulüp odasındaki eski kısa dalga telsiz, güç kablosu çekili olduğu halde kendi kendine cızırdamaya başladı.
A:Tozlu ekranda tek bir derin uzay koordinatı yanıp sönüyor: Sessizlik Kuşağı, Sektör 7.
N:...burada... biri kaldı mı? Frekans... kırılıyor... Lütfen...
K:Sistemler uyandırılıyor. Ben Kıvılcım, Aurora-9 keşif gemisinin çekirdek yapay zekâsıyım. Tam yirmi iki yıldır uykudaydım.
K:Kaptan, bu sinyal sıradan bir yardım çağrısı değil. Sadece bizim eski yüksek güvenlikli şifremizi kullanan bir üsten gelebilir.
?Sinyale hemen açık frekanstan yanıt verelim, yalnız kalmasın>Kıvılcım vericiyi açtı. "İyi karar kaptan. Uzayda sessizlik en ağır yüktür."|Önce sinyalin kaynağını ve olası tuzakları tarayalım>Kıvılcım sensörleri çalıştırdı. "Temkinli liderlik... Mürettebatın güvende kalmasını sağlayacak."
A:Ana reaktör uyanırken gövdeden derin bir uğultu yükseldi. Güç dağıtım panosu aşırı yüklenip kıvılcımlar saçıyor!
*kablo
K:Ana baralar dengelendi ama çekirdek basıncı kritik seviyede! İticileri ateşlemeden önce reaktörü sabitlemelisin.
*reaktor
A:Mavi plazma alevleri hangarı aydınlattı. Aurora-9 yerçekiminden kurtulup yıldızların arasına yükseldi.
?Mürettebata moral konuşması yapıp rotayı açıklayalım>Köprüde alkış koptu. Herkes bu gizemi çözmeye hazır.|Tüm enerjiyi hız motorlarına aktarıp sessizce ilerleyelim>Gemi hayalet gibi süzülmeye başladı. Hedefe varış süremiz kısaldı.
K:Atmosferden çıktık kaptan. İlk durağımız Ay’ın karanlık yüzündeki terk edilmiş röle istasyonu.`,

// BÖLÜM 2: 2 Görev (hafiza, sifre) + 2 Karar
`K:Ay’ın karanlık yüzündeki krater hattına ulaştık. Aşağıda yarı yarıya ay tozuna gömülmüş eski bir röle istasyonu var.
A:İstasyonun kubbesi çatlamış ama tepesindeki mavi işaret lambası hâlâ kalp atışı gibi yanıp sönüyor.
K:Kara kutuya uzaktan bağlandım. Ancak veri çekirdeği optik bir ışık kilidi ile korunuyor.
*hafiza
N:Kayıt 01... Ben Nova, 7. Sektör Bakım ve İletişim Ünitesi. Büyük güneş fırtınası vurduğunda ekip tahliye edildi. Veri aktarımını tamamlamak için geride kaldım.
N:Kayıt 118... Bugün de kimse dönmedi. Belki de bu istasyon haritalardan çoktan silinmiştir. Belki sesim artık sadece bir gürültüdür.
?Haritalardan silinmiş olsan bile seni biz bulduk Nova>Kıvılcım mesajı yüksek güçte uzaya fırlattı. "Mesaj yola çıktı kaptan."|Kayıtların şifreli alt katmanını inceleyelim>Kayıtlarda garip bir ayrıntı var: Tahliye emri fırtınadan üç saat önce verilmiş!
K:Kaptan, kara kutunun gizli bölümünde "Gölge Protokolü" adlı bir dosya buldum. Şifreyi kırmamız gerekiyor!
*sifre
A:Dosya açıldı! Ekranda kırmızı harflerle tek bir cümle belirdi: "Sektör 7 karantinaya alındı. Geri dönüş yasak."
?Bu gizli emri tüm mürettebatla paylaşalım>Ekip şaşkın ama kararlı. "Saklanan bir şey varsa mutlaka ortaya çıkarmalıyız."|Sadece Kıvılcım ile analiz edip ekibi paniğe sokmayalım>Kıvılcım verileri gizli kasaya aldı. "Stratejik bir hamle kaptan."
K:Rotayı Mars yörüngesindeki eski iletişim uydularına çeviriyorum. Sinyali güçlendirmemiz şart.`,

// BÖLÜM 3: 3 Görev (rota, frekans, kablo) + 2 Karar
`A:Mars’ın kızıl toz fırtınaları gezegeni dev bir küre gibi sarmış. Yörüngedeki aktarıcı uydu fırtına yüzünden savruluyor.
K:Kaptan, uyduya kenetlenmeden önce geminin yörünge vektörünü manyetik alana göre kalibre etmelisin!
*rota
A:Geminin kenetlenme kıskaçları uyduya kilitlendi. Ancak dış antenler fırtınada tamamen yön değiştirmiş.
K:Kaptan, manuel vericiyi hizalamak için mürettebat arasında iş bölümü yapmalıyız. Fırtına gövdeyi dövüyor!
?Herkese yeteneğine en uygun teknik görevi verelim>Ekip saniyeler içinde yerini aldı. Kimse tereddüt etmedi, koordinasyon kusursuz.|En çekingen üyeye de söz hakkı verip fikrini alalım>Arka planda bekleyen üye frekans modülasyonunu herkesten iyi biliyormuş! Büyük bir krizi önledi.
K:Anten hizalandı! Şimdi taşıyıcı dalgayı yakalayıp Nova’nın frekansına kilitlen kaptan.
*frekans
N:Bu... bu parazit değil! Bir gemi motoru sesi duyuyorum! Gerçekten birileri geldi mi?! Lütfen hattı kesmeyin!
A:Tam o anda uydudan gelen yüksek voltaj ana iletişim devresini yaktı! Bağlantı kopmak üzere!
*kablo
K:Bağlantı kurtarıldı kaptan! Sesimiz yirmi iki yıl sonra ilk kez net bir şekilde karşı tarafa ulaştı.`,

// BÖLÜM 4: 3 Görev (kalkan, reaktor, sifre) + 2 Karar
`A:Mars’tan ayrıldıktan hemen sonra yoğun bir asteroit kuşağına girdik. Gövde sensörleri kırmızı alarm veriyor!
K:Otomatik lazer savunması devre dışı! Kalkanları manuel olarak yönlendirip kayaları parçalamalısın kaptan!
*kalkan
A:Büyük bir kaya parçası yan kanadı sıyırdı. Kontrol panelindeki genç mürettebat üyesi yanlış vanayı kapattığı için paniklemiş durumda.
?Sorun değil, ekip olmak hataları birlikte telafi etmektir>Gencin ellerinin titremesi durdu. Hemen yedek devreyi aktif edip basıncı dengeledi.|Bir dahaki manevrada bu paneli iki kişi birlikte yönetelim>Sistematik yaklaşımın ekibe güven verdi. Artık hiçbir istasyon tek başına kalmayacak.
A:Çarpışma yüzünden ana güç çekirdeği dengesini kaybetti! Acil müdahale gerekiyor!
*reaktor
N:Size bir gerçeği söylemeliyim... İstasyonun kalkanları çöktü. Buraya gelirseniz kendi geminizi de riske atarsınız. Lütfen geri dönün.
K:Kaptan, Nova’nın sinyalinin arkasında başka bir veri akışı daha var. Biri bizim ilerlememizi engellemeye çalışıyor!
*sifre
K:Kilit çözüldü! "Gölge Protokolü" bir karantina değilmiş kaptan; üssün keşfettiği temiz enerji kaynağını gizlemek için uydurulmuş bir yalanmış!
?Nova’ya gerçeği söyleyip moral verelim>"Yani... kimse beni terk etmedi, sadece kandırıldılar mı?" Nova’nın sesi umutla titredi.|Önce üsse ulaşıp enerji çekirdeğini güvenceye alalım>Kıvılcım rotayı tam gaz Jüpiter geçişine kilitledi.`,

// BÖLÜM 5: 3 Görev (rota, kablo, kalkan) + 2 Karar
`A:Jüpiter’in devasa manyetik fırtınası gemiyi yutuyor. Dış kameralarda sadece mor şimşekler ve gaz girdapları görünüyor.
K:Dürüst olacağım kaptan: Şu an geri dönersek gemiyi ve mürettebatı %100 kurtarırız. İlerlersek geri dönüş yakıtımız kalmayabilir.
?Geri dönmüyoruz, başladığımız işi bitireceğiz>Kıvılcım tüm köprü ışıklarını parlattı. "Aurora-9 ruhu işte budur kaptan."|Kararı tüm mürettebatla birlikte oylayalım>Kısa bir sessizliğin ardından herkes aynı anda elini kaldırdı. Kimse Nova’yı geride bırakmak istemiyor.
K:Manyetik girdap gemiyi çekiyor! Rotayı manuel olarak düzelt kaptan!
*rota
A:Şimşek boşalması köprü panellerini kararttı! Yedek güç hatlarını acilen bağlamalıyız!
*kablo
A:Fırtınanın içinden kopan buz ve kaya parçaları kalkanlara çarpıyor! Son bir savunma hattı kur!
*kalkan
K:Fırtına çekirdeğinden çıktık! Güvenlik duvarı aşıldı ve yedek yakıt hücreleri devreye girdi.
N:Sizin için dış kapı kilidini şimdiden açtım... Ama hâlâ inanamıyorum. Gerçekten geliyorsunuz.`,

// BÖLÜM 6: 3 Görev (hafiza, frekans, reaktor) + 2 Karar
`A:Satürn’ün buz halkaları arasından süzülüyoruz. Kristal parçaları kokpit camına çarpıp melodi gibi sesler çıkarıyor.
K:Nova’nın istasyonuna giden son güvenlik geçidi çok katmanlı bir optik şifre istiyor. Odaklan kaptan!
*hafiza
N:Radarımda ışıklarınızı görüyorum! Çok yakındasınız... Ama ya beni gördüğünüzde hayal kırıklığına uğrarsanız? Ben sadece eski bir bakım ünitesiyim.
?Biz bir makineyi değil, yirmi iki yıl umudunu kaybetmeyen bir dostu almaya geldik>Nova’nın vizöründe parlak bir ışık belirdi. "Bu... duyduğum en güzel veri."|Önyargısız bir ekip olarak seni tanımak için sabırsızlanıyoruz>İstasyondan gelen sinyal bir anda güçlendi: "İniş pisti ışıklarını yaktım kaptan!"
K:İniş pisti kılavuz sinyalini yakalamamız gerek. İnce ayar zamanı!
*frekans
A:İniş iticileri devreye girerken reaktör son kez tam güç istiyor!
*reaktor
K:İniş takımları kilitlendi. Tüm sistemler yeşil. Son yaklaşma manevrası tamamlandı kaptan.`,

// BÖLÜM 7: 2 Görev (sifre, rota) + 2 Karar + Epik Final
`A:Sessizlik Kuşağı’ndaki küçük gezegenin yüzeyine yumuşak bir iniş yaptık. Dışarıda yıldızlar hiç olmadığı kadar parlak.
K:İstasyonun ana hava kilidi yirmi iki yıldır kapalı olduğu için paslanmış. Güvenlik kilidini içeriden açmamız gerek.
*sifre
A:Ağır metal kapılar tıslayarak iki yana açıldı. İçeriden gelen sıcak mavi ışık karanlık krateri aydınlattı.
A:Eşiğinde duran Nova, elinde sıcak içecek kaplarıyla bekliyor. Vizöründeki ışık sevinçle titreşiyor.
N:Hoş geldiniz kaptan... Kaç kişi geleceğinizi bilmediğim için masayı hep kalabalık kurdum.
?Aurora-9 mürettebatında senin yerin zaten hazırdı Nova>Nova gemiye adım attığı an tüm köprü sistemleri altın rengiyle parladı.|Bu istasyonu birlikte yeni bir keşif üssüne dönüştürelim>Mürettebat hemen malzemeleri indirdi; ıssız gezegen bir anda canlı bir merkeze dönüştü.
K:Kaptan, Nova’nın yirmi iki yıldır koruduğu temiz enerji çekirdeğini Aurora-9’a entegre ediyoruz. Dönüş rotasını hesapla!
*rota
N:Kaptan, evrende bizim gibi sinyal gönderip duyulmayı bekleyen başka kaç kişi vardır dersiniz?
K:Çoktur Nova. Bazen uzak galaksilerde, bazen de hemen yan sıramızda oturuyorlardır.
A:GÖREV TAMAMLANDI. Gerçek dünyadaki görevin: Bugün çevrende sessiz kalan, kendini yalnız hisseden birine ilk sinyali sen gönder.`
];

const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c = "ko-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const rnd = n => Math.floor(Math.random() * n);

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
  <ellipse cx="70" cy="140" rx="44" ry="7" fill="url(#nv-glow)"/>
  <ellipse cx="70" cy="140" rx="26" ry="3.5" fill="none" stroke="#4dd0e1" stroke-width="1.5" opacity=".7"/>
  <path d="M36 128 C36 102, 104 102, 104 128 Z" fill="url(#nv-body)" stroke="#26c6da" stroke-width="2"/>
  <rect x="27" y="108" width="12" height="16" rx="6" fill="#4dd0e1"/>
  <rect x="101" y="108" width="12" height="16" rx="6" fill="#4dd0e1"/>
  <circle cx="70" cy="117" r="7" fill="#0b2942" stroke="#00e5ff" stroke-width="2"/>
  <circle class="ko-cekirdek" cx="70" cy="117" r="3.5" fill="#7ef9ff"/>
  <rect x="61" y="92" width="18" height="12" rx="4" fill="#263238"/>
  <line x1="64" y1="96" x2="76" y2="96" stroke="#00e5ff" stroke-width="1.5"/>
  <rect x="24" y="52" width="9" height="24" rx="4.5" fill="#26c6da"/>
  <rect x="107" y="52" width="9" height="24" rx="4.5" fill="#26c6da"/>
  <path d="M70 28 V13" stroke="#80deea" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="70" cy="11" r="5" fill="#00e5ff"/>
  <circle cx="70" cy="11" r="9" fill="none" stroke="#00e5ff" stroke-width="1.2" opacity=".6"/>
  <rect x="31" y="28" width="78" height="66" rx="30" fill="url(#nv-body)" stroke="#4dd0e1" stroke-width="2.5"/>
  <path d="M54 34 H86" stroke="#00acc1" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="39" y="42" width="62" height="42" rx="18" fill="url(#nv-visor)" stroke="#00e5ff" stroke-width="1.8"/>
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
  // 1. SVG Kablo Çizimli Onarım Görevi
  kablo(a, bitti, hasar) {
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
          hasar(6);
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
        if (++n === 4) setTimeout(bitti, 320);
      };
      S.append(b);
    });

    pano.append(svg, L, S);
    kutu.append(el("p", "ko-gorev-baslik", "⚡ Güç Panosu: Soldaki soketi seçip sağdaki aynı renkle birleştir."), pano);
    a.append(kutu);
  },

  // 2. Hafıza Matrisi
  hafiza(a, bitti, hasar) {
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
      }, 500 + i * 500));
    };

    R.forEach((r, i) => {
      const b = btn("", () => {
        if (!acik) return;
        yak(i);
        if (seri[n] !== i) {
          bip(110, .35, "sawtooth");
          hasar(5);
          acik = false;
          return setTimeout(goster, 600);
        }
        if (++n === seri.length) {
          acik = false;
          setTimeout(bitti, 280);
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
        durum.textContent = `📡 Sinyal kilitleniyor... %${Math.min(100, Math.round(tut / 14 * 100))}`;
        if (tut % 4 === 0) bip(520 + tut * 20, .06);
      } else {
        tut = 0;
        durum.textContent = "📡 Frekans Ayarı: Dalga zirveye ulaştığında sabit tut.";
      }
      if (tut > 14) {
        clearInterval(z);
        bip(880, .35);
        bitti();
      }
    }, 85);

    kutu.append(durum, d, r);
    a.append(kutu);
  },

  // 4. Lazer Kalkan Radarı
  kalkan(a, bitti, hasar) {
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
          setTimeout(bitti, 240);
        }
      }, "ko-kaya");
      b.setAttribute("aria-label", "Göktaşı");
      b.style.left = 6 + rnd(76) + "%";
      b.style.top = 6 + rnd(66) + "%";
      k.append(b);
      setTimeout(() => {
        if (b.isConnected) {
          b.remove();
          hasar(4);
        }
      }, 2200);
      setTimeout(yeni, 560);
    };

    kutu.append(yaz, k);
    a.append(kutu);
    setTimeout(yeni, 300);
  },

  // 5. Şifre Kırıcı Matris
  sifre(a, bitti, hasar) {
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
            if (--kalan === 0) setTimeout(bitti, 280);
            else {
              baslik.textContent = `🔓 Şifre Kırıcı: "${hedef}" protokolünü bul (Kalan: ${kalan})`;
              setTimeout(diz, 240);
            }
          } else {
            b.classList.add("yanlis");
            bip(120, .25, "sawtooth");
            hasar(5);
          }
        }, "ko-kod");
        matris.append(b);
      });
    };

    diz();
    kutu.append(baslik, matris);
    a.append(kutu);
  },

  // 6. Yeni Görev: Çekirdek Reaktör Dengeleme
  reaktor(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const bar = el("div", "ko-reaktor-bar");
    const hedef = el("div", "ko-reaktor-hedef");
    const ibre = el("div", "ko-reaktor-ibre");
    const sarj = el("div", "ko-sarj");
    let sol = 36 + rnd(20), gen = 22, pos = 0, yon = 1, dolan = 0;

    hedef.style.left = sol + "%";
    hedef.style.width = gen + "%";
    for (let i = 0; i < 3; i++) sarj.append(el("i"));
    bar.append(hedef, ibre);

    const z = setInterval(() => {
      if (!bar.isConnected) return clearInterval(z);
      pos += yon * 2.4;
      if (pos >= 98) { pos = 98; yon = -1; }
      if (pos <= 0) { pos = 0; yon = 1; }
      ibre.style.left = pos + "%";
    }, 24);

    const tetik = btn("⚡ ENERJİ HÜCRESİNİ KİLİTLE", () => {
      if (pos >= sol && pos <= sol + gen) {
        sarj.children[dolan].classList.add("dolu");
        bip(580 + dolan * 140, .2, "triangle");
        if (++dolan === 3) {
          clearInterval(z);
          setTimeout(bitti, 280);
        } else {
          sol = 15 + rnd(62);
          hedef.style.left = sol + "%";
        }
      } else {
        bip(115, .3, "sawtooth");
        hasar(6);
      }
    });

    kutu.append(el("p", "ko-gorev-baslik", "☢️ Reaktör Çekirdeği: İbre yeşil bölgedeyken 3 hücreyi şarj et."), sarj, bar, tetik);
    a.append(kutu);
  },

  // 7. Yeni Görev: Yörünge Kalibrasyonu
  rota(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const alan = el("div", "ko-rota-alan");
    const pusula = el("div", "ko-pusula");
    const hedefEl = el("div", "ko-pusula-hedef");
    const okEl = el("div", "ko-pusula-ok");
    const tuslar = el("div", "ko-rota-tuslar");

    const hedefAci = (2 + rnd(10)) * 30;
    let aci = (hedefAci + 150) % 360;
    hedefEl.style.setProperty("--h", hedefAci + "deg");
    okEl.style.setProperty("--a", aci + "deg");
    pusula.append(hedefEl, okEl);

    const guncelle = fark => {
      aci = (aci + fark + 360) % 360;
      okEl.style.setProperty("--a", aci + "deg");
      bip(420, .06);
      if (aci === hedefAci) {
        bip(820, .3, "triangle");
        setTimeout(bitti, 300);
      }
    };

    tuslar.append(
      btn("↺ İtici Sol (-30°)", () => guncelle(-30), "ko-btn ince"),
      btn("↻ İtici Sağ (+30°)", () => guncelle(30), "ko-btn ince")
    );
    alan.append(pusula, tuslar);
    kutu.append(el("p", "ko-gorev-baslik", "🧭 Yörünge Vektörü: Sarı ibreyi yeşil hedef işaretine hizala."), alan);
    a.append(kutu);
  }
};

function oynat(kok, i, bitince) {
  const p = el("div", "ko");
  const kabin = el("div", "ko-kabin");
  const ilerleme = el("div", "ko-ilerleme");
  const ilerlemeDolu = el("i");
  const uzay = el("div", "ko-uzay");
  const gez = el("i", "ko-gezegen");
  const nova = el("div", "ko-nova");
  const konsol = el("div", "ko-konsol");
  const satir = BOLUM[i].split("\n");
  let n = 0, zm = 0, govde = 100;

  ilerleme.append(ilerlemeDolu);
  gez.style.setProperty("--a", DURAK[i][2]);
  gez.style.setProperty("--b", DURAK[i][3]);
  nova.innerHTML = NOVA;

  const ustBar = el("div", "ko-ustbar");
  ustBar.append(
    el("span", "ko-baslik", `BÖLÜM 0${i + 1} // ${DURAK[i][1].toUpperCase()}`),
    btn("×", () => { clearInterval(zm); p.remove(); }, "ko-kapat")
  );

  const hud = el("div", "ko-hud");
  const led = el("i", "ko-led");
  const hullTxt = el("span", "", "GÖVDE: %100");
  const solHud = el("div", "ko-hud-grup");
  solHud.append(led, hullTxt);
  hud.append(solHud, el("span", "", `SEKTÖR-0${i + 1}`));

  const hasar = miktar => {
    govde = Math.max(15, govde - miktar);
    hullTxt.textContent = `GÖVDE: %${govde}`;
    led.classList.add("uyari");
    kabin.classList.add("alarm");
    uzay.classList.add("sars");
    setTimeout(() => {
      uzay.classList.remove("sars");
      kabin.classList.remove("alarm");
      if (govde > 40) led.classList.remove("uyari");
    }, 450);
  };

  uzay.append(el("i", "ko-yildiz"), el("i", "ko-yildiz iki"), gez, nova, el("i", "ko-cam"), ustBar, hud);
  uzay.onpointermove = e => {
    const r = uzay.getBoundingClientRect();
    uzay.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5).toFixed(2));
    uzay.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5).toFixed(2));
  };

  kabin.append(ilerleme, uzay, konsol);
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
    }, 22);
    t.onclick = tam;
  };

  const ileri = () => {
    if (!p.isConnected) return;
    ilerlemeDolu.style.width = Math.round((n / satir.length) * 100) + "%";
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
      return GOREV[gorevAdi](kutu, () => setTimeout(() => yaz("K", "Sistem stabilize edildi. Harika iş çıkardın kaptan.", ileri), 300), hasar);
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
