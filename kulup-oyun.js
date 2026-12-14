// Kayıp Sinyal: Master Edition — 8 farklı beyin yakan mantık bulmacası, kaynak yönetimi ve derin bilim-kurgu kurgusu.
// Satır dili: A seyir defteri, K yapay zekâ Kıvılcım, N android Nova, ? seçim (seçenek>cevap[etki]), * bulmaca.
import { DURAK } from "./kulup-ek.js";

const BOLUM = [
// BÖLÜM 1: Kriptolu Devre Mantığı + 4x4 Reaktör Matrisi + Mantık Sorgusu
`A:Gece 02:14. Kulüp odasındaki eski kısa dalga telsiz, güç kablosu çekili olduğu halde kendi kendine cızırdamaya başladı.
A:Tozlu ekranda tek bir derin uzay koordinatı yanıp sönüyor: Sessizlik Kuşağı, Sektör 7 — Yasaklı Bölge.
N:...burada... kimse kaldı mı? Yirmi iki yıl... Frekans kırılıyor... Lütfen...
K:Sistemler uyandırılıyor. Ben Kıvılcım, Aurora-9 keşif gemisinin çekirdek yapay zekâsıyım. Tam yirmi iki yıldır derin uykudaydım.
K:Kaptan, bu sinyal sıradan bir yardım çağrısı değil. Sadece 22 yıl önce kaybolan "Icarus-4" filosunun yüksek güvenlikli şifresini kullanan bir üsten gelebilir.
?Sinyale hemen açık frekanstan yanıt verelim, yalnız kalmasın>Kıvılcım vericiyi açtı. "İyi karar kaptan. Uzayda sessizlik en ağır yüktür." [+5 Enerji]|Önce sinyalin kaynağını ve olası tuzakları tarayalım>Kıvılcım sensörleri çalıştırdı. "Temkinli liderlik... Kalkanları önceden hazırladım." [+5 Gövde]
A:Ana reaktör uyanırken güç dağıtım panosunun şeması silindi! Mantık ipuçlarını çözerek doğru kabloları bağlamalısın.
*kablo
K:Ana baralar dengelendi! Şimdi 4x4 reaktör çekirdek matrisinin tamamını eşzamanlı aktif etmelisin. Dokunduğun hücre komşularını da tersine çevirir!
*reaktor
K:Kalkış protokolü için son bir güvenlik doğrulaması gerekiyor kaptan. Mantık kilidini çöz:
*bilmece
A:Mavi plazma alevleri hangarı aydınlattı. Aurora-9 yerçekiminden kurtulup yıldızların arasına yükseldi.
?Mürettebata moral konuşması yapıp rotayı açıklayalım>Köprüde alkış koptu. Herkes bu gizemi çözmeye hazır. [+5 Enerji]|Tüm gücü hız motorlarına aktarıp sessizce ilerleyelim>Gemi hayalet gibi süzülmeye başladı. Hedefe varış süremiz kısaldı.
K:Atmosferden çıktık kaptan. İlk durağımız Ay’ın karanlık yüzündeki terk edilmiş röle istasyonu.`,

// BÖLÜM 2: Tersine 6'lı Hafıza + Mastermind Şifre Kırıcı + Kriptolu Devre
`K:Ay’ın karanlık yüzündeki krater hattına ulaştık. Aşağıda yarı yarıya ay tozuna gömülmüş eski bir röle istasyonu var.
A:İstasyonun kubbesi çatlamış ama tepesindeki mavi işaret lambası hâlâ kalp atışı gibi yanıp sönüyor.
K:Kara kutuya bağlandım. Güvenlik sistemi sinyali tersten doğrulamamı istiyor! Yanan 6 ışığı SONDAN BAŞA doğru girmelisin.
*hafiza
N:Kayıt 01... Ben Nova, 7. Sektör Bakım ve İletişim Ünitesi. Büyük güneş fırtınası vurduğunda ekip tahliye edildi. Veri aktarımını tamamlamak için geride kaldım.
N:Kayıt 118... Bugün de kimse dönmedi. Belki de bu istasyon haritalardan çoktan silinmiştir. Belki sesim artık sadece bir gürültüdür.
?Haritalardan silinmiş olsan bile seni biz bulduk Nova>Kıvılcım mesajı yüksek güçte uzaya fırlattı. "Mesaj yola çıktı kaptan." [+5 Enerji]|Kayıtların şifreli alt katmanını inceleyelim>Kayıtlarda tüyler ürpertici bir ayrıntı var: Tahliye emri fırtınadan üç saat önce verilmiş!
K:Kaptan, kara kutunun gizli bölümünde "Gölge Protokolü" adlı bir dosya buldum. 4 haneli şifreyi mantık yürüterek kırmalıyız!
*sifre
A:Dosya açıldı! Ekranda kırmızı harflerle tek bir cümle belirdi: "Icarus-4 deneyi kontrolden çıktı. Sektör 7 karantinaya alındı. Geri dönüş yasak."
K:Kara kutu kendini imha etmeye çalışıyor! Veri hatlarını acilen yeniden yönlendir!
*kablo
?Bu gizli emri tüm mürettebatla paylaşalım>Ekip şaşkın ama kararlı. "Saklanan bir şey varsa mutlaka ortaya çıkarmalıyız." [+5 Gövde]|Sadece Kıvılcım ile analiz edip ekibi paniğe sokmayalım>Kıvılcım verileri gizli kasaya aldı. "Stratejik bir hamle kaptan."
K:Rotayı Mars yörüngesindeki eski iletişim uydularına çeviriyorum. Sinyali güçlendirmemiz şart.`,

// BÖLÜM 3: Sınırlı Hamleli Vektör + Çift Harmonik Frekans + Asal Sayı Radarı
`A:Mars’ın kızıl toz fırtınaları gezegeni dev bir küre gibi sarmış. Yörüngedeki aktarıcı uydu fırtına yüzünden savruluyor.
K:Kaptan, uyduya kenetlenmek için sadece 4 itici darbesi hakkımız var! Açıyı tam hesaplayıp hedefe ulaşmalısın.
*rota
A:Geminin kenetlenme kıskaçları uyduya kilitlendi. Ancak dış antenler fırtınada tamamen yön değiştirmiş.
K:Kaptan, manuel vericiyi hizalamak için mürettebat arasında iş bölümü yapmalıyız. Fırtına gövdeyi dövüyor!
?Herkese yeteneğine en uygun teknik görevi verelim>Ekip saniyeler içinde yerini aldı. Kimse tereddüt etmedi, koordinasyon kusursuz. [+5 Gövde]|En çekingen üyeye de söz hakkı verip fikrini alalım>Arka planda bekleyen üye frekans modülasyonunu herkesten iyi biliyormuş! Büyük bir krizi önledi. [+5 Enerji]
K:Anten hizalandı! Şimdi X ve Y frekans kadranlarını iki bilinmeyenli denklem koşuluna göre ayarla kaptan.
*frekans
N:Bu... bu parazit değil! Bir gemi motoru sesi duyuyorum! Gerçekten birileri geldi mi?! Lütfen hattı kesmeyin!
A:Tam o anda fırtınanın sürüklediği kaya parçaları uyduya çarptı! Kalkanları sadece tehlikeli hedeflere kilitle!
*kalkan
K:Bağlantı kurtarıldı kaptan! Sesimiz yirmi iki yıl sonra ilk kez net bir şekilde karşı tarafa ulaştı.`,

// BÖLÜM 4: Asal Sayı Radarı + 4x4 Reaktör + Mastermind Şifre Kırıcı
`A:Mars’tan ayrıldıktan hemen sonra yoğun bir asteroit kuşağına girdik. Gövde sensörleri kırmızı alarm veriyor!
K:Kalkan aşırı yük altında! Göktaşlarını rastgele vuramayız, radar kuralına göre doğru hedefleri seçmelisin kaptan!
*kalkan
A:Büyük bir kaya parçası yan kanadı sıyırdı. Kontrol panelindeki genç mürettebat üyesi yanlış vanayı kapattığı için paniklemiş durumda.
?Sorun değil, ekip olmak hataları birlikte telafi etmektir>Gencin ellerinin titremesi durdu. Hemen yedek devreyi aktif edip basıncı dengeledi. [+5 Gövde]|Bir dahaki manevrada bu paneli iki kişi birlikte yönetelim>Sistematik yaklaşımın ekibe güven verdi. Artık hiçbir istasyon tek başına kalmayacak.
A:Çarpışma yüzünden ana güç çekirdeği dengesini kaybetti! 4x4 matrisi yeniden dengele!
*reaktor
N:Size bir gerçeği söylemeliyim... İstasyonun kalkanları çöktü. Buraya gelirseniz kendi geminizi de riske atarsınız. Lütfen geri dönün.
K:Kaptan, Nova’nın sinyalinin arkasında başka bir veri akışı daha var. Gizli sunucunun 4 haneli şifresini kır!
*sifre
K:Kilit çözüldü! "Gölge Protokolü" bir felaket değilmiş kaptan; üssün keşfettiği sınırsız temiz enerji çekirdeğini gizlemek için uydurulmuş bir yalanmış!
?Nova’ya gerçeği söyleyip moral verelim>"Yani... kimse beni terk etmedi, sadece kandırıldılar mı?" Nova’nın sesi umutla titredi. [+10 Enerji]|Önce üsse ulaşıp enerji çekirdeğini güvenceye alalım>Kıvılcım rotayı tam gaz Jüpiter geçişine kilitledi.`,

// BÖLÜM 5: Vektör Hesabı + Devre Mantığı + Mantık Sorgusu
`A:Jüpiter’in devasa manyetik fırtınası gemiyi yutuyor. Dış kameralarda sadece mor şimşekler ve gaz girdapları görünüyor.
K:Dürüst olacağım kaptan: Şu an geri dönersek gemiyi ve mürettebatı %100 kurtarırız. İlerlersek geri dönüş yakıtımız kalmayabilir.
?Geri dönmüyoruz, başladığımız işi bitireceğiz>Kıvılcım tüm köprü ışıklarını parlattı. "Aurora-9 ruhu işte budur kaptan." [+5 Enerji]|Kararı tüm mürettebatla birlikte oylayalım>Kısa bir sessizliğin ardından herkes aynı anda elini kaldırdı. Kimse Nova’yı geride bırakmak istemiyor. [+5 Gövde]
K:Manyetik girdap gemiyi çekiyor! Sınırlı itici darbesiyle rotayı tam açıya oturt kaptan!
*rota
A:Şimşek boşalması köprü panellerini kararttı! Yedek güç hatlarını mantık kurallarına göre bağla!
*kablo
K:Fırtınanın merkezindeki yapay zekâ güvenlik duvarı yolumuzu kesti! Geçiş şifresini çöz:
*bilmece
K:Fırtına çekirdeğinden çıktık! Güvenlik duvarı aşıldı ve yedek yakıt hücreleri devreye girdi.
N:Sizin için dış kapı kilidini şimdiden açtım... Ama hâlâ inanamıyorum. Gerçekten geliyorsunuz.`,

// BÖLÜM 6: Tersine 6'lı Hafıza + Çift Harmonik Frekans + 4x4 Reaktör
`A:Satürn’ün buz halkaları arasından süzülüyoruz. Kristal parçaları kokpit camına çarpıp melodi gibi sesler çıkarıyor.
K:Nova’nın istasyonuna giden son güvenlik geçidi 6 haneli ters optik şifre istiyor. Odaklan kaptan!
*hafiza
N:Radarımda ışıklarınızı görüyorum! Çok yakındasınız... Ama ya beni gördüğünüzde hayal kırıklığına uğrarsanız? Ben sadece eski bir bakım ünitesiyim.
?Biz bir makineyi değil, yirmi iki yıl umudunu kaybetmeyen bir dostu almaya geldik>Nova’nın vizöründe parlak bir ışık belirdi. "Bu... duyduğum en güzel veri." [+10 Enerji]|Önyargısız bir ekip olarak seni tanımak için sabırsızlanıyoruz>İstasyondan gelen sinyal bir anda güçlendi: "İniş pisti ışıklarını yaktım kaptan!"
K:İniş pisti kılavuz sinyalini yakalamamız gerek. İki frekansı denklem şartına göre eşitle!
*frekans
A:İniş iticileri devreye girerken 4x4 reaktör matrisi son kez tam denge istiyor!
*reaktor
K:İniş takımları kilitlendi. Tüm sistemler yeşil. Son yaklaşma manevrası tamamlandı kaptan.`,

// BÖLÜM 7: Mastermind Şifre + Vektör Hesabı + Mantık Sorgusu + Epik Final
`A:Sessizlik Kuşağı’ndaki küçük gezegenin yüzeyine yumuşak bir iniş yaptık. Dışarıda yıldızlar hiç olmadığı kadar parlak.
K:İstasyonun ana hava kilidi yirmi iki yıldır kapalı olduğu için kilitlenmiş. Ana kapı kodunu çözmelisin kaptan.
*sifre
A:Ağır metal kapılar tıslayarak iki yana açıldı. İçeriden gelen sıcak mavi ışık karanlık krateri aydınlattı.
A:Eşiğinde duran Nova, elinde sıcak içecek kaplarıyla bekliyor. Vizöründeki ışık sevinçle titreşiyor.
N:Hoş geldiniz kaptan... Kaç kişi geleceğinizi bilmediğim için masayı hep kalabalık kurdum.
?Aurora-9 mürettebatında senin yerin zaten hazırdı Nova>Nova gemiye adım attığı an tüm köprü sistemleri altın rengiyle parladı.|Bu istasyonu birlikte yeni bir keşif üssüne dönüştürelim>Mürettebat hemen malzemeleri indirdi; ıssız gezegen bir anda canlı bir merkeze dönüştü.
K:Kaptan, Nova’nın yirmi iki yıldır koruduğu temiz enerji çekirdeğini Aurora-9’a entegre ediyoruz. Son güvenlik doğrulaması ve dönüş vektörü gerekli!
*bilmece
*rota
N:Kaptan, evrende bizim gibi sinyal gönderip duyulmayı bekleyen başka kaç kişi vardır dersiniz?
K:Çoktur Nova. Bazen uzak galaksilerde, bazen de hemen yan sıramızda oturuyorlardır.
A:GÖREV TAMAMLANDI. Gerçek dünyadaki görevin: Bugün çevrende sessiz kalan, kendini yalnız hisseden birine ilk sinyali sen gönder.`
];

const SORULAR = [
  {
    s: "SİSTEM SORGUSU: Bir uzay istasyonundaki 3 güneş paneli 3 dakikada 3 birim enerji üretiyorsa, 9 güneş paneli 9 dakikada kaç birim enerji üretir?",
    sec: ["9 birim", "27 birim", "81 birim", "18 birim"],
    dogru: 1
  },
  {
    s: "SİSTEM SORGUSU: Aurora-9'un yakıt tankı her dakika iki katına çıkarak 20. dakikada tamamen doluyor. Tankın YARISI kaçıncı dakikada dolmuştur?",
    sec: ["10. dakikada", "15. dakikada", "19. dakikada", "18. dakikada"],
    dogru: 2
  },
  {
    s: "SİSTEM SORGUSU: Kıvılcım 3 farklı anahtarı karıştırdı. En fazla kaç denemede hangi anahtarın hangi kilide ait olduğunu KESİN olarak bulur?",
    sec: ["2 denemede", "3 denemede", "5 denemede", "6 denemede"],
    dogru: 1
  },
  {
    s: "SİSTEM SORGUSU: Yörüngede 5 uydu yan yana dizilidir. A uydusu B'nin solunda, C uydusu D'nin sağındadır. B, D'nin solundaysa ve E en sağdaysa ortadaki uydu hangisidir?",
    sec: ["B uydusu", "D uydusu", "C uydusu", "A uydusu"],
    dogru: 1
  },
  {
    s: "SİSTEM SORGUSU: Bir şifre dizisi şu şekilde ilerliyor: 2 - 6 - 12 - 20 - 30 - ? Sıradaki sayı kaç olmalıdır?",
    sec: ["36", "40", "42", "44"],
    dogru: 2
  }
];

const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; };
const btn = (m, f, c = "ko-btn") => { const b = el("button", c, m); b.type = "button"; b.onclick = f; return b; };
const rnd = n => Math.floor(Math.random() * n);
const asalMi = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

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
  // 1. Kriptolu Mantık Devresi (Dolaylı Çıkarım Bulmacası)
  kablo(a, bitti, hasar) {
    const solKod = ["A-1", "B-2", "C-3", "D-4"];
    const sagKod = ["P-1", "Q-2", "R-3", "S-4"];
    const renkler = ["#ff5d73", "#ffd257", "#4be08a", "#38bdf8"];
    const perm = [0, 1, 2, 3].sort(() => Math.random() - .5);
    const eslesme = {};
    solKod.forEach((k, i) => { eslesme[k] = sagKod[perm[i]]; });

    // Gerçek mantık çıkarımı gerektiren 4 ipucu
    const ipuclari = [
      `• ${solKod[0]} portu, ${eslesme[solKod[0]]} çıkışına doğrudan bağlıdır.`,
      `• ${solKod[1]} ve ${solKod[2]} hatları ${eslesme[solKod[3]]} çıkışını KULLANMAZ.`,
      `• ${solKod[2]} hattı, ${eslesme[solKod[1]]} çıkışına BAĞLI DEĞİLDİR.`,
      `• Tüm hatlar birebir eşleşmelidir.`
    ];

    let sec = null, n = 0;
    const kutu = el("div", "ko-gorev-kutu");
    const ipucuKutu = el("div", "ko-ipucu-liste");
    ipuclari.forEach(t => ipucuKutu.append(el("div", "", t)));

    const pano = el("div", "ko-pano");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const L = el("div", "ko-sutun"), S = el("div", "ko-sutun");

    const cizKablo = (solBtn, sagBtn, renk) => {
      const pr = pano.getBoundingClientRect();
      const r1 = solBtn.getBoundingClientRect();
      const r2 = sagBtn.getBoundingClientRect();
      const x1 = r1.right - pr.left - 2, y1 = r1.top + r1.height / 2 - pr.top;
      const x2 = r2.left - pr.left + 2, y2 = r2.top + r2.height / 2 - pr.top;
      const cx = (x1 + x2) / 2;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
      path.setAttribute("stroke", renk);
      path.setAttribute("stroke-width", "5");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("fill", "none");
      svg.append(path);
    };

    solKod.forEach((kod, i) => {
      const b = btn(kod, () => {
        if (b.disabled) return;
        sec = b;
        [...L.children].forEach(x => x.classList.toggle("sec", x === b));
        bip(320 + i * 80, .1, "triangle");
      }, "ko-uc");
      b.dataset.kod = kod;
      b.dataset.renk = renkler[i];
      L.append(b);
    });

    sagKod.forEach(kod => {
      const b = btn(kod, () => {
        if (!sec || b.disabled) return;
        if (eslesme[sec.dataset.kod] !== kod) {
          bip(110, .3, "sawtooth");
          hasar(15);
          sec.classList.remove("sec");
          sec = null;
          return;
        }
        b.disabled = sec.disabled = true;
        b.classList.add("tamam");
        sec.classList.remove("sec");
        sec.classList.add("tamam");
        cizKablo(sec, b, sec.dataset.renk);
        sec = null;
        bip(720, .15, "triangle");
        if (++n === 4) setTimeout(bitti, 350);
      }, "ko-uc");
      S.append(b);
    });

    pano.append(svg, L, S);
    kutu.append(el("p", "ko-gorev-baslik", "⚡ Mantık Devresi: Önermeleri analiz edip hatları eşleştir (Hata: -15% Gövde)."), ipucuKutu, pano);
    a.append(kutu);
  },

  // 2. Tersine 6'lı Hafıza Matrisi
  hafiza(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const k = el("div", "ko-isik");
    const seri = Array.from({ length: 6 }, () => rnd(6));
    const tersSeri = [...seri].reverse();
    const R = ["#ff5d73", "#ffd257", "#4be08a", "#38bdf8", "#c084fc", "#fb923c"];
    const etiket = ["1", "2", "3", "4", "5", "6"];
    let n = 0, acik = false;
    const baslik = el("p", "ko-gorev-baslik", "🔐 Ters Optik Kilit: Yanan 6 ışığı izle ve SONDAN BAŞA doğru gir!");

    const yak = i => {
      const b = k.children[i];
      b.classList.add("yan");
      bip(300 + i * 95, .22);
      setTimeout(() => b.classList.remove("yan"), 290);
    };

    const goster = () => {
      acik = false;
      n = 0;
      baslik.textContent = "🔐 Sinyal akışı gösteriliyor... Dikkatle izle!";
      seri.forEach((x, i) => setTimeout(() => {
        if (k.isConnected) {
          yak(x);
          if (i === seri.length - 1) setTimeout(() => {
            acik = true;
            baslik.textContent = "🔐 Şimdi SONDAN BAŞA (6. ışıktan 1. ışığa) doğru gir! (0/6)";
          }, 300);
        }
      }, 480 + i * 480));
    };

    R.forEach((r, i) => {
      const b = btn(etiket[i], () => {
        if (!acik) return;
        yak(i);
        if (tersSeri[n] !== i) {
          bip(110, .35, "sawtooth");
          hasar(12);
          acik = false;
          baslik.textContent = "❌ Hatalı sıra (-12% Gövde)! Dizi yeniden oynatılıyor...";
          return setTimeout(goster, 800);
        }
        n++;
        baslik.textContent = `🔐 Doğru! Devam et... (${n}/6)`;
        if (n === tersSeri.length) {
          acik = false;
          setTimeout(bitti, 300);
        }
      }, "ko-dugme");
      b.style.setProperty("--r", r);
      k.append(b);
    });

    kutu.append(baslik, k, btn("Sırayı Tekrar İzle (-5 Enerji)", () => { hasar(0, 5); goster(); }, "ko-btn ince"));
    a.append(kutu);
    goster();
  },

  // 3. Çift Harmonik Frekans Denklemi
  frekans(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const yHedef = 18 + rnd(28); // 18..45
    const xHedef = yHedef * 2 + 10; // 46..100
    const toplam = xHedef + yHedef;

    const rX = el("input", "ko-ayar"); rX.type = "range"; rX.min = 10; rX.max = 100; rX.value = 15;
    const rY = el("input", "ko-ayar"); rY.type = "range"; rY.min = 10; rY.max = 100; rY.value = 85;
    const lblX = el("span", "", "X Frekansı: 15 MHz");
    const lblY = el("span", "", "Y Modülatör: 85 MHz");

    const denklem = el("div", "ko-ipucu-liste");
    denklem.append(
      el("div", "", `1. Denklem: X + Y = ${toplam} MHz`),
      el("div", "", `2. Denklem: X = 2Y + 10 (X, Y'nin 2 katından 10 fazla)`)
    );

    const gX = el("div", "ko-ayar-grup"); gX.append(lblX, rX);
    const gY = el("div", "ko-ayar-grup"); gY.append(lblY, rY);
    const cift = el("div", "ko-cift-ayar"); cift.append(gX, gY);

    const kontrol = () => {
      const x = +rX.value, y = +rY.value;
      lblX.textContent = `X Frekansı: ${x} MHz`;
      lblY.textContent = `Y Modülatör: ${y} MHz`;
      bip(250 + (x + y) * 2, .04);
      if (x + y === toplam && x === y * 2 + 10) {
        rX.disabled = rY.disabled = true;
        bip(880, .35, "triangle");
        setTimeout(bitti, 350);
      }
    };
    rX.oninput = kontrol;
    rY.oninput = kontrol;

    kutu.append(el("p", "ko-gorev-baslik", "📡 Harmonik Denklem: İki bilinmeyenli denklemi çözüp kadranları kilitle."), denklem, cift);
    a.append(kutu);
  },

  // 4. Mastermind 4 Haneli Şifre Kırıcı
  sifre(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const rakamlar = ["1", "2", "3", "4", "5", "6", "7", "8", "9"].sort(() => Math.random() - .5).slice(0, 4);
    let tahmin = ["1", "2", "3", "4"], aktifHane = 0, hak = 6;

    const baslik = el("p", "ko-gorev-baslik", "🔓 Kripto Kasa (4 Farklı Rakam): İpuçlarıyla şifreyi çöz! (Kalan Hak: 6)");
    const ipucuBilgi = el("div", "ko-ipucu-liste", "🟢 Rakam ve yeri doğru  |  🟡 Rakam var ama yeri yanlış");
    const gecmis = el("div", "ko-mm-gecmis");
    const girisAlan = el("div", "ko-mm-giris");

    const haneler = tahmin.map((v, i) => {
      const b = btn(v, () => {
        aktifHane = i;
        haneler.forEach((h, idx) => h.classList.toggle("aktif", idx === i));
      }, "ko-mm-hane" + (i === 0 ? " aktif" : ""));
      girisAlan.append(b);
      return b;
    });

    const tuslar = el("div", "ko-rakam-tuslar");
    ["1", "2", "3", "4", "5", "6", "7", "8", "9"].forEach(rk => {
      tuslar.append(btn(rk, () => {
        tahmin[aktifHane] = rk;
        haneler[aktifHane].textContent = rk;
        aktifHane = (aktifHane + 1) % 4;
        haneler.forEach((h, idx) => h.classList.toggle("aktif", idx === aktifHane));
        bip(450, .06);
      }, "ko-rakam"));
    });

    const deneBtn = btn("ŞİFREYİ TEST ET ▸", () => {
      if (new Set(tahmin).size < 4) {
        bip(120, .2, "sawtooth");
        baslik.textContent = "⚠️ 4 rakamın tamamı birbirinden FARKLI olmalı!";
        return;
      }
      let tam = 0, yakin = 0;
      tahmin.forEach((rk, idx) => {
        if (rk === rakamlar[idx]) tam++;
        else if (rakamlar.includes(rk)) yakin++;
      });

      const satir = el("div", "ko-mm-satir");
      satir.append(el("span", "", tahmin.join(" ")), el("span", "", `🟢 ${tam}   🟡 ${yakin}`));
      gecmis.prepend(satir);

      if (tam === 4) {
        deneBtn.disabled = true;
        bip(860, .4, "triangle");
        setTimeout(bitti, 350);
        return;
      }
      hak--;
      bip(180, .2);
      if (hak <= 0) {
        hasar(22);
        hak = 5;
        gecmis.replaceChildren();
        baslik.textContent = "🚨 Güvenlik Alarmı (-22% Gövde)! Tekrar dene (Hak: 5)";
      } else {
        baslik.textContent = `🔓 Kripto Kasa: İpuçlarını analiz et! (Kalan Hak: ${hak})`;
      }
    });

    kutu.append(baslik, ipucuBilgi, gecmis, girisAlan, tuslar, deneBtn);
    a.append(kutu);
  },

  // 5. 4x4 Reaktör Matrisi (16 Hücreli Lights Out)
  reaktor(a, bitti) {
    const kutu = el("div", "ko-gorev-kutu");
    const grid = el("div", "ko-grid4");
    const durum = Array(16).fill(true);
    const komsular = i => {
      const r = Math.floor(i / 4), c = i % 4, list = [i];
      if (r > 0) list.push(i - 4);
      if (r < 3) list.push(i + 4);
      if (c > 0) list.push(i - 1);
      if (c < 3) list.push(i + 1);
      return list;
    };
    const bas = i => komsular(i).forEach(idx => { durum[idx] = !durum[idx]; });
    // Çözülebilir olması için tam dolu durumdan 4 farklı hücreye basarak karıştır
    [0, 3, 5, 6, 9, 10, 12, 15].sort(() => Math.random() - .5).slice(0, 4).forEach(bas);
    if (durum.every(Boolean)) bas(5);

    const guncelle = () => {
      [...grid.children].forEach((b, i) => {
        b.classList.toggle("acik", durum[i]);
        b.textContent = durum[i] ? "ON" : "OFF";
      });
    };

    for (let i = 0; i < 16; i++) {
      grid.append(btn("", () => {
        bas(i);
        guncelle();
        bip(durum[i] ? 540 : 310, .09, "triangle");
        if (durum.every(Boolean)) setTimeout(bitti, 320);
      }, "ko-hucre"));
    }
    guncelle();

    kutu.append(el("p", "ko-gorev-baslik", "☢️ 4x4 Reaktör Matrisi: Dokunduğun hücre ve (+) komşuları tersine döner. 16 hücreyi de ON yap!"), grid);
    a.append(kutu);
  },

  // 6. Sınırlı Hamleli Vektör Hesabı
  rota(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const alan = el("div", "ko-rota-alan");
    const pusula = el("div", "ko-pusula");
    const hedefEl = el("div", "ko-pusula-hedef");
    const okEl = el("div", "ko-pusula-ok");
    const tuslar = el("div", "ko-rota-tuslar");

    const adimlar = [45, -30, 15];
    const baslangic = 0;
    let hedefAci = baslangic;
    for (let k = 0; k < 3; k++) hedefAci = (hedefAci + adimlar[rnd(adimlar.length)] + 360) % 360;
    if (hedefAci === baslangic) hedefAci = 75;

    let aci = baslangic, hamle = 4;
    const baslik = el("p", "ko-gorev-baslik", `🧭 Vektör Hesabı: 0° konumundan ${hedefAci}° hedefine TAM 4 hamlede ulaş!`);

    hedefEl.style.setProperty("--h", hedefAci + "deg");
    okEl.style.setProperty("--a", aci + "deg");
    pusula.append(hedefEl, okEl);

    const uygula = fark => {
      if (hamle <= 0) return;
      aci = (aci + fark + 360) % 360;
      hamle--;
      okEl.style.setProperty("--a", aci + "deg");
      bip(440, .08);

      if (aci === hedefAci) {
        bip(850, .35, "triangle");
        setTimeout(bitti, 300);
      } else if (hamle === 0) {
        hasar(12);
        bip(120, .3, "sawtooth");
        baslik.textContent = `❌ Hamle bitti (${aci}°)! Sapma hasarı (-12% Gövde). Sıfırlanıyor...`;
        setTimeout(() => {
          aci = baslangic;
          hamle = 4;
          okEl.style.setProperty("--a", "0deg");
          baslik.textContent = `🧭 Vektör Hesabı: 0° konumundan ${hedefAci}° hedefine ulaş! (Kalan Hamle: 4)`;
        }, 900);
      } else {
        baslik.textContent = `🧭 Mevcut Açı: ${aci}° → Hedef: ${hedefAci}° (Kalan Hamle: ${hamle})`;
      }
    };

    tuslar.append(
      btn("+45° İtici", () => uygula(45), "ko-btn ince"),
      btn("-30° İtici", () => uygula(-30), "ko-btn ince"),
      btn("+15° İtici", () => uygula(15), "ko-btn ince"),
      btn("↺ Sıfırla", () => { aci = baslangic; hamle = 4; okEl.style.setProperty("--a", "0deg"); baslik.textContent = `🧭 Vektör Hesabı: 0° → ${hedefAci}° (Kalan Hamle: 4)`; }, "ko-btn ince")
    );
    alan.append(pusula, tuslar);
    kutu.append(baslik, alan);
    a.append(kutu);
  },

  // 7. Asal Sayı Seçici Radar (Filtreli İmha)
  kalkan(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const grid = el("div", "ko-radar-grid");
    const havuzAsal = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
    const havuzNormal = [12, 14, 15, 18, 21, 24, 25, 27, 32, 33, 35, 39, 42, 45, 49, 51, 57, 63];

    const secilenAsallar = havuzAsal.sort(() => Math.random() - .5).slice(0, 4);
    const secilenNormaller = havuzNormal.sort(() => Math.random() - .5).slice(0, 5);
    const tumu = [...secilenAsallar, ...secilenNormaller].sort(() => Math.random() - .5);
    let vurulan = 0;

    const baslik = el("p", "ko-gorev-baslik", "🛡️ Lazer Filtresi: Sadece ASAL SAYI kodlu 4 çekirdeği imha et! Diğerlerine dokunma!");

    tumu.forEach(sayi => {
      const b = btn(String(sayi), () => {
        if (asalMi(sayi)) {
          b.classList.add("vurulmus");
          bip(360 + vurulan * 90, .12, "square");
          vurulan++;
          if (vurulan === 4) setTimeout(bitti, 280);
        } else {
          bip(110, .35, "sawtooth");
          hasar(16);
          baslik.textContent = `🚨 ${sayi} asal sayı değil! Kalkan geri tepti (-16% Gövde)!`;
        }
      }, "ko-hedef-tas");
      grid.append(b);
    });

    kutu.append(baslik, grid);
    a.append(kutu);
  },

  // 8. Yapay Zekâ Mantık Sorgusu
  bilmece(a, bitti, hasar) {
    const kutu = el("div", "ko-gorev-kutu");
    const q = SORULAR[rnd(SORULAR.length)];
    const siklar = el("div", "ko-sorgu-siklar");
    const baslik = el("p", "ko-gorev-baslik", "🧠 " + q.s);

    q.sec.forEach((metin, idx) => {
      siklar.append(btn(metin, () => {
        if (idx === q.dogru) {
          bip(840, .35, "triangle");
          setTimeout(bitti, 280);
        } else {
          bip(110, .35, "sawtooth");
          hasar(18);
          baslik.textContent = "❌ Yanlış analiz (-18% Gövde)! Tekrar düşün: " + q.s;
        }
      }, "ko-sorgu-btn"));
    });

    kutu.append(baslik, siklar);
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
  let n = 0, zm = 0, govde = 100, enerji = 100;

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
  const hullTxt = el("span", "", "GÖVDE:%100");
  const enrTxt = el("span", "", "ENERJİ:%100");
  const solHud = el("div", "ko-hud-grup");
  solHud.append(led, hullTxt, enrTxt);
  hud.append(solHud, el("span", "", `SEC-0${i + 1}`));

  const guncelleHUD = () => {
    hullTxt.textContent = `GÖVDE:%${govde}`;
    enrTxt.textContent = `ENERJİ:%${enerji}`;
    led.classList.toggle("uyari", govde <= 40 || enerji <= 30);
  };

  const durumDegis = (gFark = 0, eFark = 0) => {
    govde = Math.min(100, Math.max(0, govde - gFark));
    enerji = Math.min(100, Math.max(0, enerji - eFark));
    guncelleHUD();

    if (gFark > 0 || eFark > 0) {
      kabin.classList.add("alarm");
      uzay.classList.add("sars");
      setTimeout(() => { uzay.classList.remove("sars"); kabin.classList.remove("alarm"); }, 450);
    } else if (gFark < 0 || eFark < 0) {
      kabin.classList.add("odul");
      setTimeout(() => kabin.classList.remove("odul"), 500);
    }

    if (govde <= 0 || enerji <= 0) {
      clearInterval(zm);
      const go = el("div", "ko-gameover");
      go.append(
        el("h3", "", govde <= 0 ? "💥 GÖVDE BÜTÜNLÜĞÜ ÇÖKTÜ!" : "🔋 ENERJİ TAMAMEN TÜKENDİ!"),
        el("p", "", "Aurora-9 kritik hasar aldı ve acil durum protokolüyle üsse geri çekildi."),
        btn("Bölümü Baştan Dene ↺", () => { p.remove(); oynat(kok, i, bitince); })
      );
      konsol.replaceChildren(go);
    }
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
    if (govde <= 0 || enerji <= 0) return;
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
    if (!p.isConnected || govde <= 0 || enerji <= 0) return;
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
        L.append(btn("▸ " + sec, () => {
          if (cevap.includes("[+5 Gövde]")) durumDegis(-5, 0);
          if (cevap.includes("[+5 Enerji]")) durumDegis(0, -5);
          if (cevap.includes("[+10 Enerji]")) durumDegis(0, -10);
          yaz("K", cevap, ileri);
        }, "ko-sec"));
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
      kutu.append(el("small", "ko-kim K", "Yüksek Güvenlik Kilidi"));
      konsol.replaceChildren(kutu);
      return GOREV[gorevAdi](kutu, () => setTimeout(() => yaz("K", "Kilitleme başarılı! Tüm alt sistemler yeniden çevrimiçi.", ileri), 300), durumDegis);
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
      el("p", "", "Aurora-9 kokpitine geç, mantık kilitlerini çöz ve kararları sen ver. Yeni sektörler kulübünün yakıtıyla açılır.")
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
