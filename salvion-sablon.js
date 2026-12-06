// Salvion hazır şablonları: özgün sorular. d = doğru şıkkın sırası (0-3), a = kısa açıklama, sabit = şık sırası karıştırılmaz (doğru/yanlış).
// Yeni soru eklerken kimliği (id) benzersiz tut; mevcut kimlikleri değiştirme.
const DY = ["Doğru", "Yanlış"];
export const SABLONLAR = {
  eglence: { ad: "Hafif Eğlence", h: 40, ik: "eglence", ac: "Merak, bulmaca ve şaşırtıcı bilgiler", sorular: [
    { id: "e01", s: "Hangi canlının üç kalbi vardır?", o: ["Ahtapot", "Fil", "Yunus", "Penguen"], d: 0, a: "Ahtapotun biri vücuda, ikisi solungaçlara kan pompalayan üç kalbi vardır." },
    { id: "e02", s: "Doğru saklanan bal, yıllarca bozulmadan kalabilir.", o: DY, d: 0, a: "Balın nemi az ve asitliği yüksektir; bakteriler orada çoğalamaz.", sabit: 1 },
    { id: "e03", s: "Domates botanik olarak hangi gruba girer?", o: ["Meyve", "Kök", "Yaprak", "Tohum"], d: 0, a: "Çiçeğin yumurtalığından oluştuğu için botanikte meyvedir." },
    { id: "e04", s: "Boyada geleneksel ana renklerden biri OLMAYAN hangisidir?", o: ["Kırmızı", "Sarı", "Mavi", "Yeşil"], d: 3, a: "Yeşil, sarı ile mavinin karışımından elde edilir." },
    { id: "e05", s: "Standart bir piyanoda kaç beyaz tuş vardır?", o: ["36", "44", "52", "64"], d: 2, a: "88 tuşun 52'si beyaz, 36'sı siyahtır." },
    { id: "e06", s: "Satrançta oyunun kaybedilmesine yol açan taş hangisidir?", o: ["Vezir", "Şah", "Kale", "At"], d: 1, a: "Şah mat edilirse oyun biter." },
    { id: "e07", s: "Dünyada anadili olarak en çok konuşulan dil hangisidir?", o: ["İngilizce", "İspanyolca", "Mandarin Çincesi", "Hintçe"], d: 2, a: "Ana dili olarak en çok konuşulan dil Mandarin Çincesidir; İngilizce ise en yaygın ortak dildir." },
    { id: "e08", s: "Muz ağacı gerçekte bir ağaç değil, dev bir otsu bitkidir.", o: DY, d: 0, a: "Gövdesi odunlaşmayan, yaprak kınlarından oluşan sahte bir gövdedir.", sabit: 1 }
  ] },
  uzay: { ad: "Uzay", h: 265, ik: "uzay", ac: "Gezegenler, yıldızlar ve uzay yolculuğu", sorular: [
    { id: "u01", s: "Güneş Sistemi'nin en büyük gezegeni hangisidir?", o: ["Satürn", "Jüpiter", "Neptün", "Dünya"], d: 1, a: "Jüpiter diğer tüm gezegenlerin toplamından büyük kütleye sahiptir." },
    { id: "u02", s: "Güneş ışığı Dünya'ya yaklaşık ne kadar sürede ulaşır?", o: ["8 saniye", "8 dakika", "8 saat", "8 gün"], d: 1, a: "Yaklaşık 150 milyon km yol alan ışık, Dünya'ya ortalama 8 dakika 20 saniyede varır." },
    { id: "u03", s: "Mars'ın iki doğal uydusu hangileridir?", o: ["Titan ve Europa", "Phobos ve Deimos", "Io ve Kallisto", "Triton ve Charon"], d: 1, a: "Phobos ve Deimos, Mars'ın küçük ve düzensiz biçimli uydularıdır." },
    { id: "u04", s: "Halkalarıyla en çok tanınan gezegen hangisidir?", o: ["Mars", "Satürn", "Venüs", "Merkür"], d: 1, a: "Satürn'ün halkaları buz ve kaya parçalarından oluşur." },
    { id: "u05", s: "Ay kendi ışığını üretir.", o: DY, d: 1, a: "Ay, Güneş ışığını yansıttığı için parlar.", sabit: 1 },
    { id: "u06", s: "Dünya, Güneş çevresindeki bir turunu yaklaşık ne kadar sürede tamamlar?", o: ["1 gün", "1 ay", "1 yıl", "10 yıl"], d: 2, a: "Bir tur yaklaşık 365 gün sürer." },
    { id: "u07", s: "Ay'a ilk ayak basan insan kimdir?", o: ["Neil Armstrong", "Yuri Gagarin", "Alan Shepard", "Ay Yürüyüşü yoktur"], d: 0, a: "Neil Armstrong, 1969'da Apollo 11 görevinde Ay'a ilk adımı attı." },
    { id: "u08", s: "Güneş Sistemi'nin içinde bulunduğu gökada hangisidir?", o: ["Andromeda", "Samanyolu", "Üçgen Gökada", "Girdap"], d: 1, a: "Gökadamızın adı Samanyolu'dur." }
  ] },
  hayvan: { ad: "Hayvanlar", h: 28, ik: "hayvan", ac: "Doğa ve canlılar dünyası", sorular: [
    { id: "h01", s: "En hızlı kara hayvanı hangisidir?", o: ["Aslan", "Çita", "At", "Tilki"], d: 1, a: "Çita kısa mesafede 100 km/s'in üzerine çıkabilir." },
    { id: "h02", s: "Yarasa bir memelidir.", o: DY, d: 0, a: "Yavrularını doğurur ve sütle besler.", sabit: 1 },
    { id: "h03", s: "Aşağıdakilerden hangisi sürüngen DEĞİLDİR?", o: ["Kertenkele", "Timsah", "Kurbağa", "Kaplumbağa"], d: 2, a: "Kurbağa amfibidir (iki yaşamlı)." },
    { id: "h04", s: "Bir örümceğin kaç bacağı vardır?", o: ["6", "8", "10", "12"], d: 1, a: "Örümcekler sekiz bacaklıdır; böceklerin ise altı bacağı vardır." },
    { id: "h05", s: "Bir bal arısı kolonisinde yumurta bırakarak nesli sürdüren birey hangisidir?", o: ["İşçi arı", "Ana arı", "Bekçi arı", "Kış arısı"], d: 1, a: "Koloninin tek üretken dişisi ana arıdır; işçiler kısır dişilerdir." },
    { id: "h06", s: "Penguenler uçamayan kuşlardır.", o: DY, d: 0, a: "Kanatları yüzmeye uygun yüzgeç gibi evrimleşmiştir.", sabit: 1 },
    { id: "h07", s: "Yavrusunu karnındaki keseyle taşıyan hayvan hangisidir?", o: ["Ayı", "Geyik", "Kanguru", "Tilki"], d: 2, a: "Kanguru bir keseli memelidir." },
    { id: "h08", s: "Ahtapot omurgalı bir canlıdır.", o: DY, d: 1, a: "Ahtapot yumuşakçalar grubundadır, omurgası yoktur.", sabit: 1 }
  ] },
  ingilizce: { ad: "İngilizce", h: 210, ik: "ingilizce", ac: "Dilbilgisi, kelime ve deyimler (lise düzeyi)", sorular: [
    { id: "i01", s: "By the time we arrived, the film ___.", o: ["has already started", "had already started", "was already starting", "already starts"], d: 1, a: "Geçmişteki bir andan önce tamamlanan eylem için past perfect (had + V3) kullanılır." },
    { id: "i02", s: "If I ___ harder, I would have passed the exam.", o: ["studied", "had studied", "have studied", "would study"], d: 1, a: "Third conditional: if + past perfect, would have + V3." },
    { id: "i03", s: "Her argument was so ___ that nobody could refute it.", o: ["flimsy", "cogent", "ambiguous", "trivial"], d: 1, a: "Cogent: ikna edici, sağlam gerekçelere dayanan." },
    { id: "i04", s: "She suggested ___ to the museum on Sunday.", o: ["to go", "going", "go", "that to go"], d: 1, a: "Suggest + V-ing (ya da suggest that + özne + fiil)." },
    { id: "i05", s: "We had to ___ the meeting because of the storm.", o: ["call off", "call on", "call up", "call for"], d: 0, a: "Call off: iptal etmek." },
    { id: "i06", s: "“To be under the weather” ne anlama gelir?", o: ["Hafif rahatsız hissetmek", "Çok öfkeli olmak", "Aceleci olmak", "Çok zengin olmak"], d: 0, a: "Deyim: kendini pek iyi hissetmemek." },
    { id: "i07", s: "“Ubiquitous” sözcüğünün anlamı nedir?", o: ["Nadir bulunan", "Her yerde bulunan", "Tehlikeli", "Çok eski"], d: 1, a: "Ubiquitous: her yerde bulunan, yaygın." },
    { id: "i08", s: "Hardly had he sat down ___ the phone rang.", o: ["than", "when", "as", "while"], d: 1, a: "Hardly … when (ya da no sooner … than) kalıbı; olumsuz zarf başta olunca devrik cümle kurulur." },
    { id: "i09", s: "She ___ a great effort to finish the project on time.", o: ["did", "made", "took", "gave"], d: 1, a: "Doğru kalıp: make an effort." },
    { id: "i10", s: "Despite ___ tired, he kept working.", o: ["be", "being", "of being", "he was"], d: 1, a: "Despite + V-ing / isim. “Despite of” hatalıdır." },
    { id: "i11", s: "The report, ___ was published last week, caused a stir.", o: ["that", "which", "what", "who"], d: 1, a: "Virgüllü (non-defining) yan cümlede that kullanılmaz; which gerekir." },
    { id: "i12", s: "“Reluctant” sözcüğünün anlamı nedir?", o: ["İsteksiz, tereddütlü", "Hevesli", "Dikkatsiz", "Dürüst"], d: 0, a: "Reluctant: bir şeyi yapmak istemeyen, tereddüt eden." },
    { id: "i13", s: "I wish I ___ more time to prepare yesterday.", o: ["have", "had had", "would have", "has"], d: 1, a: "Geçmişteki pişmanlık için wish + past perfect (had + V3)." },
    { id: "i14", s: "“Mitigate” sözcüğüne en yakın anlam hangisidir?", o: ["Kötüleştirmek", "Hafifletmek", "Ertelemek", "Yansıtmak"], d: 1, a: "Mitigate: bir şeyin etkisini veya şiddetini azaltmak." }
  ] },
  sosyal: { ad: "Sosyal Bilimler", h: 335, ik: "sosyal", ac: "Sosyoloji, psikoloji, felsefe, tarih ve edebiyat", sorular: [
    { id: "so01", s: "“Sosyoloji” terimini ilk kez kullanan düşünür kimdir?", o: ["Émile Durkheim", "Auguste Comte", "Karl Marx", "Max Weber"], d: 1, a: "Comte, toplum bilimine 19. yüzyılda bu adı verdi." },
    { id: "so02", s: "İbn-i Haldun, toplumların yükseliş ve çöküşünü hangi eserinde işlemiştir?", o: ["Mukaddime", "Siyasetname", "Kutadgu Bilig", "Şifa"], d: 0, a: "Mukaddime, sosyolojinin ve tarih felsefesinin öncü eserlerinden sayılır." },
    { id: "so03", s: "Pavlov'un köpek deneyi hangi öğrenme türünü açıklar?", o: ["Edimsel koşullanma", "Klasik koşullanma", "Gözlemle öğrenme", "Kavrayarak öğrenme"], d: 1, a: "Zil sesi (nötr uyaran) yiyecekle eşleşince tek başına salya salgısı yarattı." },
    { id: "so04", s: "Maslow'un ihtiyaçlar hiyerarşisinde en temelde hangi ihtiyaç yer alır?", o: ["Güvenlik", "Sevgi ve ait olma", "Fizyolojik ihtiyaçlar", "Kendini gerçekleştirme"], d: 2, a: "Beslenme, uyku gibi fizyolojik ihtiyaçlar piramidin tabanındadır." },
    { id: "so05", s: "“Bilgi nedir, nasıl elde edilir?” sorusuyla ilgilenen felsefe dalı hangisidir?", o: ["Etik", "Epistemoloji", "Estetik", "Ontoloji"], d: 1, a: "Epistemoloji (bilgi felsefesi) bilginin kaynağını ve sınırlarını inceler." },
    { id: "so06", s: "Genel bir önermeden özel bir sonuca varan akıl yürütme türü hangisidir?", o: ["Tümevarım", "Tümdengelim", "Analoji", "Hipotez"], d: 1, a: "Tümdengelim (dedüksiyon): genelden özele." },
    { id: "so07", s: "Toplumsal olguların “şeyler gibi” incelenmesi gerektiğini savunan sosyolog kimdir?", o: ["Weber", "Marx", "Durkheim", "Comte"], d: 2, a: "Durkheim, toplumsal olguları nesnel biçimde ele alan yöntemin öncüsüdür." },
    { id: "so08", s: "“Düşünüyorum, öyleyse varım” sözü hangi filozofa aittir?", o: ["Descartes", "Kant", "Platon", "Nietzsche"], d: 0, a: "Descartes, kuşkucu yöntemle düşünmenin varlığın kanıtı olduğunu savundu." },
    { id: "so09", s: "“Şair Evlenmesi” adlı ilk Türk tiyatro eserinin yazarı kimdir?", o: ["Namık Kemal", "Şinasi", "Ziya Paşa", "Ahmet Mithat"], d: 1, a: "Şinasi, 1859'da yayımladığı bu eserle Türk tiyatrosunun ilk telif örneğini verdi." },
    { id: "so10", s: "Malazgirt Meydan Muharebesi hangi yıl yapılmıştır?", o: ["1048", "1071", "1176", "1243"], d: 1, a: "1071'de Alp Arslan komutasındaki Selçuklular Bizans'ı yendi." },
    { id: "so11", s: "Kişiliği id, ego ve süperego olarak yapılandıran psikolog kimdir?", o: ["Freud", "Skinner", "Piaget", "Rogers"], d: 0, a: "Freud'un psikanaliz kuramı kişiliği bu üç yapıyla açıklar." },
    { id: "so12", s: "Türkiye'nin yüzölçümü bakımından en büyük ili hangisidir?", o: ["Sivas", "Konya", "Erzurum", "Ankara"], d: 1, a: "Konya yaklaşık 40 bin km² ile en geniş ildir." }
  ] },
  genel: { ad: "Genel Kültür", h: 190, ik: "genel", ac: "Herkesin bilmesi gereken genel kültür", sorular: [
    { id: "g01", s: "Türkiye'nin en kalabalık şehri hangisidir?", o: ["Ankara", "İzmir", "İstanbul", "Bursa"], d: 2, a: "İstanbul, nüfus bakımından Türkiye'nin en büyük şehridir." },
    { id: "g02", s: "Dünyanın en büyük okyanusu hangisidir?", o: ["Atlas", "Hint", "Pasifik", "Arktik"], d: 2, a: "Pasifik (Büyük Okyanus) Dünya yüzeyinin yaklaşık üçte birini kaplar." },
    { id: "g03", s: "Mona Lisa tablosunu kim yapmıştır?", o: ["Michelangelo", "Leonardo da Vinci", "Rembrandt", "Picasso"], d: 1, a: "Mona Lisa, Leonardo da Vinci'nin eseridir." },
    { id: "g04", s: "Bir üçgenin iç açıları toplamı kaç derecedir?", o: ["90", "180", "270", "360"], d: 1, a: "Her üçgenin iç açıları toplamı 180°'dir." },
    { id: "g05", s: "Suyun kimyasal formülü nedir?", o: ["CO₂", "O₂", "H₂O", "NaCl"], d: 2, a: "İki hidrojen ve bir oksijen atomu." },
    { id: "g06", s: "Kanı vücuda pompalayan organ hangisidir?", o: ["Akciğer", "Böbrek", "Karaciğer", "Kalp"], d: 3, a: "Kalp kası, kanı damarlara pompalar." },
    { id: "g07", s: "Olimpiyat bayrağında kaç halka vardır?", o: ["4", "5", "6", "7"], d: 1, a: "Beş halka, beş kıtayı simgeler." },
    { id: "g08", s: "Mısır'dan geçen ünlü nehir hangisidir?", o: ["Nil", "Amazon", "Tuna", "Ganj"], d: 0, a: "Nil, Mısır'ın yaşam damarıdır." }
  ] }
};
