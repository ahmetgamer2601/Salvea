// Salvion hazır şablonları: özgün sorular. d = doğru şıkkın sırası (0-3), a = kısa açıklama, sabit = şık sırası karıştırılmaz (doğru/yanlış).
// Yeni soru eklerken kimliği (id) benzersiz tut; mevcut kimlikleri değiştirme.
const DY = ["Doğru", "Yanlış"];
export const SABLONLAR = {
  eglence: { ad: "Hafif Eğlence", sorular: [
    { id: "e01", s: "Hangi canlının üç kalbi vardır?", o: ["Ahtapot", "Fil", "Yunus", "Penguen"], d: 0, a: "Ahtapotun biri vücuda, ikisi solungaçlara kan pompalayan üç kalbi vardır." },
    { id: "e02", s: "Doğru saklanan bal, yıllarca bozulmadan kalabilir.", o: DY, d: 0, a: "Balın nemi az ve asitliği yüksektir; bakteriler orada çoğalamaz.", sabit: 1 },
    { id: "e03", s: "Domates botanik olarak hangi gruba girer?", o: ["Meyve", "Kök", "Yaprak", "Tohum"], d: 0, a: "Çiçeğin yumurtalığından oluştuğu için botanikte meyvedir." },
    { id: "e04", s: "Boyada geleneksel ana renklerden biri OLMAYAN hangisidir?", o: ["Kırmızı", "Sarı", "Mavi", "Yeşil"], d: 3, a: "Yeşil, sarı ile mavinin karışımından elde edilir." },
    { id: "e05", s: "Standart bir piyanoda kaç beyaz tuş vardır?", o: ["36", "44", "52", "64"], d: 2, a: "88 tuşun 52'si beyaz, 36'sı siyahtır." },
    { id: "e06", s: "Satrançta oyunun kaybedilmesine yol açan taş hangisidir?", o: ["Vezir", "Şah", "Kale", "At"], d: 1, a: "Şah mat edilirse oyun biter." },
    { id: "e07", s: "Bir futbol takımı sahaya kaç oyuncuyla çıkar?", o: ["9", "10", "11", "12"], d: 2, a: "Kaleci dahil 11 oyuncu." },
    { id: "e08", s: "Muz ağacı gerçekte bir ağaç değil, dev bir otsu bitkidir.", o: DY, d: 0, a: "Gövdesi odunlaşmayan, yaprak kınlarından oluşan sahte bir gövdedir.", sabit: 1 }
  ] },
  uzay: { ad: "Uzay", sorular: [
    { id: "u01", s: "Güneş Sistemi'nin en büyük gezegeni hangisidir?", o: ["Satürn", "Jüpiter", "Neptün", "Dünya"], d: 1, a: "Jüpiter diğer tüm gezegenlerin toplamından büyük kütleye sahiptir." },
    { id: "u02", s: "Dünya'ya en yakın yıldız hangisidir?", o: ["Güneş", "Sirius", "Kutup Yıldızı", "Vega"], d: 0, a: "Güneş de bir yıldızdır ve yaklaşık 150 milyon km uzaktadır." },
    { id: "u03", s: "“Kızıl Gezegen” adıyla bilinen gezegen hangisidir?", o: ["Venüs", "Merkür", "Mars", "Uranüs"], d: 2, a: "Yüzeyindeki demir oksit nedeniyle kırmızımsı görünür." },
    { id: "u04", s: "Halkalarıyla en çok tanınan gezegen hangisidir?", o: ["Mars", "Satürn", "Venüs", "Merkür"], d: 1, a: "Satürn'ün halkaları buz ve kaya parçalarından oluşur." },
    { id: "u05", s: "Ay kendi ışığını üretir.", o: DY, d: 1, a: "Ay, Güneş ışığını yansıttığı için parlar.", sabit: 1 },
    { id: "u06", s: "Dünya, Güneş çevresindeki bir turunu yaklaşık ne kadar sürede tamamlar?", o: ["1 gün", "1 ay", "1 yıl", "10 yıl"], d: 2, a: "Bir tur yaklaşık 365 gün sürer." },
    { id: "u07", s: "Ay'a ilk ayak basan insan kimdir?", o: ["Neil Armstrong", "Yuri Gagarin", "Alan Shepard", "Ay Yürüyüşü yoktur"], d: 0, a: "Neil Armstrong, 1969'da Apollo 11 görevinde Ay'a ilk adımı attı." },
    { id: "u08", s: "Güneş Sistemi'nin içinde bulunduğu gökada hangisidir?", o: ["Andromeda", "Samanyolu", "Üçgen Gökada", "Girdap"], d: 1, a: "Gökadamızın adı Samanyolu'dur." }
  ] },
  hayvan: { ad: "Hayvanlar", sorular: [
    { id: "h01", s: "En hızlı kara hayvanı hangisidir?", o: ["Aslan", "Çita", "At", "Tilki"], d: 1, a: "Çita kısa mesafede 100 km/s'in üzerine çıkabilir." },
    { id: "h02", s: "Yarasa bir memelidir.", o: DY, d: 0, a: "Yavrularını doğurur ve sütle besler.", sabit: 1 },
    { id: "h03", s: "Aşağıdakilerden hangisi sürüngen DEĞİLDİR?", o: ["Kertenkele", "Timsah", "Kurbağa", "Kaplumbağa"], d: 2, a: "Kurbağa amfibidir (iki yaşamlı)." },
    { id: "h04", s: "Bir örümceğin kaç bacağı vardır?", o: ["6", "8", "10", "12"], d: 1, a: "Örümcekler sekiz bacaklıdır; böceklerin ise altı bacağı vardır." },
    { id: "h05", s: "En uzun boylu kara hayvanı hangisidir?", o: ["Fil", "Deve", "Zürafa", "Gergedan"], d: 2, a: "Zürafalar 5 metreyi aşabilir." },
    { id: "h06", s: "Penguenler uçamayan kuşlardır.", o: DY, d: 0, a: "Kanatları yüzmeye uygun yüzgeç gibi evrimleşmiştir.", sabit: 1 },
    { id: "h07", s: "Yavrusunu karnındaki keseyle taşıyan hayvan hangisidir?", o: ["Ayı", "Geyik", "Kanguru", "Tilki"], d: 2, a: "Kanguru bir keseli memelidir." },
    { id: "h08", s: "Yunuslar balık değil, memelidir.", o: DY, d: 0, a: "Akciğerle nefes alır, yavrusunu sütle besler.", sabit: 1 }
  ] },
  ingilizce: { ad: "İngilizce", sorular: [
    { id: "i01", s: "“Apple” kelimesinin Türkçesi nedir?", o: ["Armut", "Elma", "Portakal", "Muz"], d: 1, a: "Apple = elma." },
    { id: "i02", s: "She ___ a student.", o: ["am", "is", "are", "be"], d: 1, a: "He / she / it ile “is” kullanılır." },
    { id: "i03", s: "“Thursday” hangi gündür?", o: ["Salı", "Çarşamba", "Perşembe", "Cuma"], d: 2, a: "Thursday = Perşembe." },
    { id: "i04", s: "“Big” kelimesinin zıt anlamlısı hangisidir?", o: ["Small", "Tall", "Fast", "Old"], d: 0, a: "Big (büyük) ↔ small (küçük)." },
    { id: "i05", s: "I ___ breakfast every morning.", o: ["eats", "eat", "eating", "ate"], d: 1, a: "I ile geniş zamanda fiilin yalın hâli kullanılır." },
    { id: "i06", s: "“Library” ne demektir?", o: ["Kitapçı", "Kütüphane", "Okul", "Müze"], d: 1, a: "Library = kütüphane." },
    { id: "i07", s: "“Seven” hangi sayıdır?", o: ["5", "6", "7", "8"], d: 2, a: "Seven = yedi." },
    { id: "i08", s: "“Good morning” günün hangi vaktinde söylenir?", o: ["Sabah", "Öğle", "Akşam", "Gece"], d: 0, a: "Good morning = günaydın." }
  ] },
  genel: { ad: "Genel Kültür", sorular: [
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
