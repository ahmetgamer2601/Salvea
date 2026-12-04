// Soru akışı bankası (özgün, tek doğru cevaplı). Kimlikler (s001...) asla değişmez ya da yeniden kullanılmaz.
// k = ders, sv = seviye (1 kolay, 2 orta, 3 zor), o = seçenekler, d = doğru seçeneğin sırası (0-3), a = kısa çözüm/açıklama.
// Yeni soru eklerken listenin SONUNA ekle; her ders ve seviye için en az 3 soru olması akışı dengeli tutar.
export const KONULAR = { mat: "Matematik", geo: "Geometri", edb: "Edebiyat", tar: "Tarih", cog: "Coğrafya", fen: "Fen Bilimleri" };
export const SEVIYELER = { 1: "Kolay", 2: "Orta", 3: "Zor" };
export const SORU_BANKASI = [
  // ---- Matematik
  { id: "s001", k: "mat", sv: 1, s: "3x + 5 = 20 ise x kaçtır?", o: ["3", "4", "5", "6"], d: 2, a: "3x = 15 olduğundan x = 5 bulunur." },
  { id: "s002", k: "mat", sv: 1, s: "2⁵ işleminin sonucu kaçtır?", o: ["10", "16", "25", "32"], d: 3, a: "2⁵ = 2·2·2·2·2 = 32." },
  { id: "s003", k: "mat", sv: 1, s: "120 sayısının %25'i kaçtır?", o: ["20", "25", "30", "35"], d: 2, a: "120 · 25/100 = 30." },
  { id: "s004", k: "mat", sv: 2, s: "Toplamları 24 olan iki ardışık tek sayıdan küçüğü kaçtır?", o: ["9", "11", "13", "15"], d: 1, a: "Sayılar n ve n + 2 olsun: 2n + 2 = 24, n = 11 (diğer sayı 13)." },
  { id: "s005", k: "mat", sv: 2, s: "Bir ürün %20 indirimle 240 TL'ye satılıyor. Ürünün indirimsiz fiyatı kaç TL'dir?", o: ["288", "300", "320", "360"], d: 1, a: "İndirimli fiyat etiket fiyatının %80'idir: 240 ÷ 0,8 = 300." },
  { id: "s006", k: "mat", sv: 2, s: "5 kişilik bir gruptan 2 kişilik bir ekip kaç farklı şekilde seçilebilir?", o: ["5", "10", "15", "20"], d: 1, a: "C(5,2) = (5·4) / (2·1) = 10." },
  { id: "s007", k: "mat", sv: 3, s: "x² − 6x + k = 0 denkleminin köklerinden biri 2 ise k kaçtır?", o: ["4", "6", "8", "12"], d: 2, a: "x = 2 yazılırsa 4 − 12 + k = 0 olur, k = 8 bulunur (diğer kök 4)." },
  { id: "s008", k: "mat", sv: 3, s: "Bir torbada 3 kırmızı ve 2 mavi top vardır. Geri koymadan art arda 2 top çekiliyor. İkisinin de kırmızı olma olasılığı kaçtır?", o: ["1/5", "3/10", "2/5", "9/25"], d: 1, a: "(3/5) · (2/4) = 6/20 = 3/10." },
  { id: "s009", k: "mat", sv: 3, s: "a + b = 7 ve a·b = 10 ise a² + b² kaçtır?", o: ["24", "29", "39", "49"], d: 1, a: "a² + b² = (a + b)² − 2ab = 49 − 20 = 29." },
  // ---- Geometri
  { id: "s010", k: "geo", sv: 1, s: "Bir üçgenin iç açılarının ölçüleri toplamı kaç derecedir?", o: ["90°", "180°", "270°", "360°"], d: 1, a: "Her üçgende iç açıların toplamı 180°'dir." },
  { id: "s011", k: "geo", sv: 1, s: "Bir kenarı 6 cm olan karenin çevresi kaç cm'dir?", o: ["12", "24", "36", "48"], d: 1, a: "Karenin çevresi 4 · 6 = 24 cm'dir." },
  { id: "s012", k: "geo", sv: 1, s: "Yarıçapı 3 cm olan dairenin alanı kaç cm²'dir?", o: ["3π", "6π", "9π", "12π"], d: 2, a: "Alan = π · r² = π · 9 = 9π." },
  { id: "s013", k: "geo", sv: 2, s: "Dik kenar uzunlukları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm'dir?", o: ["9", "10", "12", "14"], d: 1, a: "Pisagor: 6² + 8² = 100, hipotenüs = 10 cm." },
  { id: "s014", k: "geo", sv: 2, s: "Tepe açısı 40° olan bir ikizkenar üçgenin taban açılarından her biri kaç derecedir?", o: ["40°", "50°", "70°", "80°"], d: 2, a: "Taban açıları eşittir: (180° − 40°) ÷ 2 = 70°." },
  { id: "s015", k: "geo", sv: 2, s: "Düzgün bir altıgenin bir iç açısı kaç derecedir?", o: ["108°", "120°", "135°", "150°"], d: 1, a: "n kenarlı düzgün çokgenin iç açısı (n − 2) · 180° / n'dir; n = 6 için 120°." },
  { id: "s016", k: "geo", sv: 3, s: "Köşegen uzunluğu 10 cm olan karenin alanı kaç cm²'dir?", o: ["25", "50", "75", "100"], d: 1, a: "Karenin alanı köşegen² / 2'dir: 100 / 2 = 50 cm²." },
  { id: "s017", k: "geo", sv: 3, s: "Yarıçapı 5 cm olan bir çemberde, merkeze 3 cm uzaklıktaki kirişin uzunluğu kaç cm'dir?", o: ["4", "6", "8", "10"], d: 2, a: "Kirişin yarısı √(5² − 3²) = 4 olduğundan kiriş 8 cm'dir." },
  { id: "s018", k: "geo", sv: 3, s: "Kenar uzunlukları 5, 12 ve 13 cm olan üçgenin çevrel çemberinin yarıçapı kaç cm'dir?", o: ["5", "6", "6,5", "13"], d: 2, a: "5² + 12² = 13² olduğundan üçgen diktir; çevrel çemberin çapı hipotenüstür: 13 ÷ 2 = 6,5 cm." },
  // ---- Edebiyat
  { id: "s019", k: "edb", sv: 1, s: "“Çalıkuşu” romanının yazarı kimdir?", o: ["Halide Edib Adıvar", "Reşat Nuri Güntekin", "Yakup Kadri Karaosmanoğlu", "Refik Halit Karay"], d: 1, a: "Çalıkuşu, Reşat Nuri Güntekin'in en bilinen romanıdır." },
  { id: "s020", k: "edb", sv: 1, s: "Aşağıdakilerden hangisi bir sözcük türü değildir?", o: ["İsim", "Fiil", "Sıfat", "Cümle"], d: 3, a: "İsim, fiil ve sıfat sözcük türleridir; cümle ise sözcüklerden oluşan bir yargı birimidir." },
  { id: "s021", k: "edb", sv: 1, s: "Yunus Emre hangi edebiyat geleneğinin temsilcisidir?", o: ["Divan edebiyatı", "Tekke (tasavvuf) edebiyatı", "Servetifünun edebiyatı", "Tanzimat edebiyatı"], d: 1, a: "Yunus Emre, sade Türkçesi ve tasavvufi şiirleriyle tekke edebiyatının öncü isimlerindendir." },
  { id: "s022", k: "edb", sv: 2, s: "“Mai ve Siyah” romanının yazarı kimdir?", o: ["Namık Kemal", "Halit Ziya Uşaklıgil", "Ahmet Mithat Efendi", "Recaizade Mahmut Ekrem"], d: 1, a: "Mai ve Siyah (1897), Servetifünun romancısı Halit Ziya Uşaklıgil'e aittir." },
  { id: "s023", k: "edb", sv: 2, s: "“Sınavdan sonra yüreğime su serpildi.” cümlesindeki “yüreğime su serpildi” sözü hangi anlamda kullanılmıştır?", o: ["Gerçek anlam", "Terim anlam", "Deyim anlamı", "Yansıma anlam"], d: 2, a: "“Yüreğine su serpilmek”, rahatlamak anlamında kalıplaşmış bir deyimdir." },
  { id: "s024", k: "edb", sv: 2, s: "“Safahat” adlı eseriyle tanınan şair kimdir?", o: ["Tevfik Fikret", "Mehmet Akif Ersoy", "Ziya Gökalp", "Yahya Kemal Beyatlı"], d: 1, a: "Safahat, Mehmet Akif Ersoy'un yedi kitaptan oluşan şiir külliyatıdır." },
  { id: "s025", k: "edb", sv: 3, s: "Garip akımının öncüsü olan şair üçlüsü hangisidir?", o: ["Orhan Veli – Oktay Rifat – Melih Cevdet", "Nazım Hikmet – Ahmet Haşim – Yahya Kemal", "Cahit Sıtkı – Ahmet Muhip – Ziya Osman", "Necip Fazıl – Sezai Karakoç – Cahit Zarifoğlu"], d: 0, a: "Garip akımı 1941'de Orhan Veli Kanık, Oktay Rifat ve Melih Cevdet Anday ile başlamıştır." },
  { id: "s026", k: "edb", sv: 3, s: "“Tutunamayanlar” romanının yazarı kimdir?", o: ["Orhan Pamuk", "Yusuf Atılgan", "Oğuz Atay", "Sait Faik Abasıyanık"], d: 2, a: "Tutunamayanlar (1971–72), Oğuz Atay'ın ilk romanıdır." },
  { id: "s027", k: "edb", sv: 3, s: "Dizelerin çift çift kafiyelendiği (aa, bb, cc…) nazım biçimi hangisidir?", o: ["Gazel", "Kaside", "Mesnevi", "Rubai"], d: 2, a: "Mesnevide her beyit kendi içinde kafiyelidir (aa, bb, cc…)." },
  // ---- Tarih
  { id: "s028", k: "tar", sv: 1, s: "İstanbul'u fetheden Osmanlı padişahı kimdir?", o: ["I. Murad", "II. Mehmed", "Yavuz Sultan Selim", "Kanuni Sultan Süleyman"], d: 1, a: "İstanbul, 1453'te II. Mehmed (Fatih Sultan Mehmed) tarafından fethedilmiştir." },
  { id: "s029", k: "tar", sv: 1, s: "Türkiye Cumhuriyeti hangi yıl ilan edilmiştir?", o: ["1920", "1923", "1924", "1938"], d: 1, a: "Cumhuriyet, 29 Ekim 1923'te ilan edilmiştir." },
  { id: "s030", k: "tar", sv: 1, s: "Türklerin Anadolu'ya yerleşmesinin kapısını açan savaş hangisidir?", o: ["Malazgirt Meydan Muharebesi", "Dandanakan Savaşı", "Miryokefalon Savaşı", "Kösedağ Savaşı"], d: 0, a: "1071'deki Malazgirt Zaferi ile Anadolu'nun kapıları Türklere açılmıştır." },
  { id: "s031", k: "tar", sv: 2, s: "Türkiye Büyük Millet Meclisi hangi yıl Ankara'da açılmıştır?", o: ["1919", "1920", "1921", "1922"], d: 1, a: "TBMM, 23 Nisan 1920'de Ankara'da açılmıştır." },
  { id: "s032", k: "tar", sv: 2, s: "Sakarya Meydan Muharebesi'nde Başkomutanlık görevini kim yürütmüştür?", o: ["İsmet Paşa", "Mustafa Kemal Paşa", "Fevzi Çakmak", "Kâzım Karabekir"], d: 1, a: "TBMM, 5 Ağustos 1921'de Başkomutanlık yetkisini Mustafa Kemal'e vermiş, o da orduyu Sakarya'da bizzat yönetmiştir." },
  { id: "s033", k: "tar", sv: 2, s: "Tanzimat Fermanı hangi yıl ilan edilmiştir?", o: ["1789", "1839", "1876", "1908"], d: 1, a: "Tanzimat Fermanı (Gülhane Hatt-ı Hümayunu) 1839'da ilan edilmiştir." },
  { id: "s034", k: "tar", sv: 3, s: "Barbaros Hayreddin Paşa komutasındaki Osmanlı donanmasının 1538'de Haçlı donanmasını yendiği savaş hangisidir?", o: ["Preveze", "İnebahtı", "Cerbe", "Çeşme"], d: 0, a: "Preveze Deniz Savaşı (1538) ile Osmanlı donanması Akdeniz'de üstünlük sağlamıştır." },
  { id: "s035", k: "tar", sv: 3, s: "Misak-ı Millî hangi mecliste kabul edilmiştir?", o: ["TBMM", "Osmanlı Meclis-i Mebusanı", "Sivas Kongresi", "Erzurum Kongresi"], d: 1, a: "Misak-ı Millî, 28 Ocak 1920'de İstanbul'daki Osmanlı Meclis-i Mebusanı'nda kabul edilmiştir." },
  { id: "s036", k: "tar", sv: 3, s: "Kanun-ı Esasi ile I. Meşrutiyet hangi yıl ilan edilmiştir?", o: ["1839", "1856", "1876", "1908"], d: 2, a: "Kanun-ı Esasi ve I. Meşrutiyet, Aralık 1876'da ilan edilmiştir." },
  // ---- Coğrafya
  { id: "s037", k: "cog", sv: 1, s: "Türkiye sınırları içinde kalan uzunluğu en fazla olan nehrimiz hangisidir?", o: ["Fırat", "Kızılırmak", "Sakarya", "Yeşilırmak"], d: 1, a: "Kızılırmak, tamamı Türkiye sınırları içinde akan en uzun nehirdir (yaklaşık 1355 km)." },
  { id: "s038", k: "cog", sv: 1, s: "Dünyanın en büyük okyanusu hangisidir?", o: ["Atlas Okyanusu", "Hint Okyanusu", "Pasifik (Büyük) Okyanusu", "Arktik Okyanusu"], d: 2, a: "Pasifik, yeryüzü alanının yaklaşık üçte birini kaplar." },
  { id: "s039", k: "cog", sv: 1, s: "Türkiye'nin en yüksek dağı hangisidir?", o: ["Erciyes", "Uludağ", "Ağrı Dağı", "Kaçkar Dağı"], d: 2, a: "Ağrı Dağı (5137 m) Türkiye'nin en yüksek zirvesidir." },
  { id: "s040", k: "cog", sv: 2, s: "Dünya'nın kendi ekseni etrafında dönmesinin sonucu hangisidir?", o: ["Mevsimlerin oluşması", "Gece ve gündüzün oluşması", "Yılın 365 gün sürmesi", "Güneş ışınlarının yıl boyu farklı açıyla gelmesi"], d: 1, a: "Dönme hareketi (yaklaşık 24 saat) gece–gündüzü oluşturur; mevsimler ise eksen eğikliği ve Güneş etrafında dolanma ile ilgilidir." },
  { id: "s041", k: "cog", sv: 2, s: "Akdeniz ikliminin görüldüğü yerlerde yazlar nasıl geçer?", o: ["Serin ve yağışlı", "Sıcak ve kurak", "Soğuk ve karlı", "Ilık ve her mevsim yağışlı"], d: 1, a: "Akdeniz ikliminde yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır." },
  { id: "s042", k: "cog", sv: 2, s: "Başlangıç meridyeni (0° boylamı) hangi şehrin yakınından geçer?", o: ["Paris", "Londra (Greenwich)", "Berlin", "Roma"], d: 1, a: "0° boylamı Londra'daki Greenwich'ten geçer; boylamlar buradan doğuya ve batıya sayılır." },
  { id: "s043", k: "cog", sv: 3, s: "Türkiye'nin en doğusu ile en batısı arasında yaklaşık kaç dakikalık yerel saat farkı vardır?", o: ["45", "60", "76", "90"], d: 2, a: "Boylam farkı yaklaşık 19°'dir; her derece 4 dakikaya karşılık geldiğinden fark yaklaşık 76 dakikadır." },
  { id: "s044", k: "cog", sv: 3, s: "Ölçeği 1/1.000.000 olan bir haritada 3 cm olarak ölçülen uzaklık gerçekte kaç km'dir?", o: ["3", "30", "300", "3000"], d: 1, a: "3 cm × 1.000.000 = 3.000.000 cm = 30 km." },
  { id: "s045", k: "cog", sv: 3, s: "21 Haziran'da Güneş ışınları öğle vakti hangi paralele dik gelir?", o: ["Ekvator", "Yengeç Dönencesi", "Oğlak Dönencesi", "Kuzey Kutup Dairesi"], d: 1, a: "21 Haziran'da ışınlar 23°27′ Kuzey enlemindeki Yengeç Dönencesi'ne dik düşer." },
  // ---- Fen Bilimleri
  { id: "s046", k: "fen", sv: 1, s: "Suyun kimyasal formülü hangisidir?", o: ["H₂O", "CO₂", "O₂", "NaCl"], d: 0, a: "Bir su molekülü iki hidrojen ve bir oksijen atomundan oluşur." },
  { id: "s047", k: "fen", sv: 1, s: "Hücrenin “enerji santrali” olarak bilinen organeli hangisidir?", o: ["Ribozom", "Çekirdek", "Golgi cisimciği", "Mitokondri"], d: 3, a: "Mitokondri, hücresel solunumla ATP (enerji) üretir." },
  { id: "s048", k: "fen", sv: 1, s: "Işığın boşluktaki hızı yaklaşık kaç km/s'dir?", o: ["3.000", "30.000", "300.000", "3.000.000"], d: 2, a: "Işık boşlukta saniyede yaklaşık 300.000 km yol alır." },
  { id: "s049", k: "fen", sv: 2, s: "Newton'ın ikinci yasasına göre net kuvvet nasıl hesaplanır?", o: ["F = m / a", "F = m · a", "F = a / m", "F = m + a"], d: 1, a: "Net kuvvet, kütle ile ivmenin çarpımına eşittir: F = m · a." },
  { id: "s050", k: "fen", sv: 2, s: "Bir elementin atom numarası neyi gösterir?", o: ["Nötron sayısını", "Çekirdekteki proton sayısını", "Elektron ile nötron toplamını", "Kütle numarasını"], d: 1, a: "Atom numarası çekirdekteki proton sayısıdır ve elementi tanımlar." },
  { id: "s051", k: "fen", sv: 2, s: "Fotosentez sırasında bitkiler hangi gazı alıp hangisini verir?", o: ["O₂ alır, CO₂ verir", "CO₂ alır, O₂ verir", "N₂ alır, O₂ verir", "H₂ alır, CO₂ verir"], d: 1, a: "Bitkiler ışık enerjisiyle CO₂ ve suyu kullanıp glikoz ile O₂ üretir." },
  { id: "s052", k: "fen", sv: 3, s: "Kütlesi 2 kg olan bir cisim 3 m/s hızla hareket ediyorsa kinetik enerjisi kaç joule'dür?", o: ["6", "9", "12", "18"], d: 1, a: "Ek = ½ · m · v² = ½ · 2 · 9 = 9 J." },
  { id: "s053", k: "fen", sv: 3, s: "pH değeri 3 olan çözeltide H⁺ derişimi, pH değeri 5 olan çözeltiye göre kaç kat fazladır?", o: ["2", "10", "100", "1000"], d: 2, a: "pH bir birim azalınca H⁺ derişimi 10 kat artar; 2 birim fark 100 kat eder." },
  { id: "s054", k: "fen", sv: 3, s: "Bir DNA molekülünde adenin oranı %30 ise guanin oranı yüzde kaçtır?", o: ["20", "30", "40", "70"], d: 0, a: "A = T = %30 olduğundan G + C = %40 olur; G = C = %20." }
];
