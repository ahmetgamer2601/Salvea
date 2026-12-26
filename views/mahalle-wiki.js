// Salvea Mahallesi oyun rehberi (wiki): uygulamada #/wiki sayfası, oyunda üstte açılan pencere.
// Bütün görseller oyunun kendisinden çekildi. Metinler sabittir ve yalnız textContent ile yazılır.
import { simgeE as simge0 } from "./mahalle-sanat.js?v=1";
import { camiDis } from "./mahalle-cami.js?v=3";
import { bayrakCiz } from "./mahalle-mars.js?v=1";
const simgeE = n => { if (n === "bayrak") { const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = 64; bayrakCiz(g, 9, 112, 900, 1, false); return c; } if (n !== "cami") return simge0(n); const c = document.createElement("canvas"), k = camiDis(false, false); c.width = c.height = 132; c.getContext("2d").drawImage(k, 22, 30, 132, 132, 0, 0, 132, 132); return c; };
export const html = `<div id="wk"></div>`;
export const max = "1080px";
const ESYA = ["olta", "balta", "capa", "sepet", "merdane", "degnek", "sazan", "alabalik", "odun", "kutuk", "domates", "havuc", "bugday", "elma", "armut", "uzum", "simit", "ekmek", "sut", "yun", "yumurta", "yayin", "altinbalik"];
// Blok türleri: ["p", yazı] ["r", görsel, açıklama] ["a", [adımlar]] ["t", [başlıklar], [satırlar]] ["b", ara başlık] ["i", ipucu] ["e", [[eşya, ad, değer]]] ["k", [[simge, ad, yazı]]] ["g", [[bölüm, ad]]]
const B = [
  { id: "basla", ad: "Başlarken", ik: "yuru", oz: "Yürü, konuş, düğmeleri tanı", ic: [
    ["r", "meydan", "Köy Meydanı. Oyuna yeni girince buralarda dolaşırsın."],
    ["p", "Salvea Mahallesi, okulundaki arkadaşlarınla aynı anda gezdiğin piksel bir köy. Meslek seçer, altın kazanır, ev alır ve birlikte oyun oynarsın."],
    ["b", "Nasıl yürürüm?"], ["a", ["Telefonda sol alttaki oklara basılı tut. Parmağını kaydırınca yön değişir.", "Bilgisayarda ok tuşlarını ya da W A S D tuşlarını kullan.", "Bir şeyin yanına gelince sağ alttaki mor düğme ne yapacağını yazar: Konuş, Oyna, Eşya sat gibi. Bilgisayarda E tuşu aynı işi yapar."]],
    ["b", "Üstteki düğmeler"], ["p", "Telefonda sol üstteki üç çizgiye basınca açılırlar. Sağ alttaki artı tuşu kartopu, binek ve mikrofonu açar."], ["k", [["defter", "Defter", "Günlük hediye, görevler, yarışlar, komşular"], ["tac", "Salvea Royal", "Yıldız topladıkça açılan ödüller"], ["zar", "Oyunlar", "Saklambaç, Vampir Köylü, okey, tavla, XOX"], ["harita", "M: Harita", "Bir yere dokun, yerdeki oklar seni götürsün"], ["sohbet", "Sohbet", "Mahalledeki herkesle yaz, komut kullan"]]],
    ["b", "İlk gün ne yapmalıyım?"], ["a", ["Defteri aç, günlük hediyeni al.", "Mesleğinin yerine git ve birkaç ürün topla.", "Ürünlerini meydandaki Alım Ofisi'ne sat.", "Oyunlar düğmesine bas, bir saklambaç oyna."]],
    ["i", "Karnın acıkınca kalplerin yanındaki butlar azalır. Çantandaki elma, simit gibi yiyecekleri yersen dolar."]] },
  { id: "meslek", ad: "Meslekler", ik: "is", oz: "Altı meslek ve nasıl yapılır", ic: [
    ["r", "gol", "Göl İskelesi: balıkçıların yeri."],
    ["p", "Altı meslek var. Her biri küçük bir beceri oyunudur ve kazandığın ürünleri satarsın."],
    ["t", ["Meslek", "Nerede", "Nasıl yapılır", "Kim alır"], [["Balıkçı", "Göl İskelesi, Güney Gölü çevresi", "Şamandıra batınca hemen bas, sonra art arda basıp balığı sar. Uyarı kırmızıyken basma.", "Balıkçı Nedim"], ["Oduncu", "Orman, Batı Ormanı", "Çizgi yeşil alandayken vur. Üç doğru vuruş ağacı devirir.", "Kampçı Deniz"], ["Çiftçi", "Sebze Bahçeleri, Çiftlik tarlası", "Çizgi yeşile girince hasat et. Üç bitki var.", "Pazarcı Hatice, Fırıncı Selim"], ["Manav", "Elma Bahçesi, Meydan", "Düşen meyveyi sepete yakala, çürüğe dokunma.", "Meyveci Rıza"], ["Fırıncı", "Taş Fırınlar, Fırın önü", "Müşteri ne istediyse tepside onu görünce bas.", "Fırıncı Selim"], ["Çoban", "Çiftlik ağılı, Doğu Otlağı", "Çobanın çaldığı ritmi aynen tekrarla.", "Çiftçi Mert"]]],
    ["i", "Altı meslek de aşağı yukarı aynı altını kazandırır. Hangisini seversen onu seç."], ["b", "Seviye atlamak"], ["r", "meslek", "Defterdeki Mesleğim sayfası her mesleğin seviyesini gösterir."],
    ["a", ["Çalıştıkça seviyen yükselir, en çok 10 olur.", "Her seviye ürünlerini yüzde 2 daha pahalı sattırır.", "3, 6 ve 9. seviyede yeni, daha değerli ürünler açılır.", "4. seviyede gümüş, 8. seviyede altın alet alırsın. Bunlar bazen fazladan ürün verir."]]] },
  { id: "para", ad: "Altın kazanmak", ik: "para2", oz: "Nerede satılır, ne kadar eder", ic: [
    ["r", "alim", "Alım Ofisi. Bütün ürünleri buraya satabilirsin."],
    ["a", ["Ürün topla. Hepsi çantana girer.", "Meydandaki Alım Ofisi'ne git ve Eşya sat'a bas. Ofis, pazarcılardan daha fazla öder.", "Ya da ürünü alan pazarcıyla konuş ve ona sat."]],
    ["b", "Ürünlerin değeri"], ["e", [["sazan", "Sazan", 19], ["alabalik", "Alabalık", 25], ["yayin", "Yayın Balığı", 48], ["altinbalik", "Altın Balık", 140], ["odun", "Odun", 8], ["kutuk", "Meşe Kütük", 13], ["domates", "Domates", 10], ["havuc", "Havuç", 10], ["bugday", "Buğday", 11], ["elma", "Elma", 10], ["armut", "Armut", 10], ["uzum", "Üzüm", 11], ["simit", "Simit", 9], ["ekmek", "Ekmek", 10], ["sut", "Süt", 15], ["yun", "Yün", 18], ["yumurta", "Yumurta", 13]]],
    ["i", "Bunlar temel değerler. Meslek seviyen ve tamamlanan mahalle yapıları fiyatı artırır."],
    ["b", "Başka nasıl altın kazanırım?"], ["k", [["hediye", "Günlük hediye", "Her gün gir: 40 altınla başlar, 7. gün 300 altın olur"], ["defter", "Günlük görevler", "Üç görev, hepsi bitince 100 altın daha"], ["kupa", "Oyunlar", "Saklambaç ya da Vampir Köylü kazanınca 120 altın"], ["hedef", "Yarışlar", "Birinci 150 altın alır"], ["ev", "Dükkân", "Kasada her gün altın birikir"]]]] },
  { id: "park", ad: "Oyun Parkı", ik: "sak", oz: "Saklambaç ve Vampir Köylü", ic: [
    ["r", "park", "Oyun Parkı, meydanın hemen sol altında. Yeşil çadır Saklambaç, kırmızı çadır Vampir Köylü."],
    ["b", "Oyuna nasıl girerim?"], ["a", ["Üstteki Oyunlar düğmesine bas. Parka yürümene gerek yok.", "Oyununu seç ve Hemen oyna'ya bas. Bekleyen komşu varsa yanına girersin.", "Kimse yoksa sen beklersin. Listeden arkadaşını çağır ya da Herkesi çağır'a bas.", "Yeterli kişi olunca ilk gelen Başlat'a basar."]],
    ["i", "Beklemek istemiyorsan Köylülerle oyna'ya bas. Oyun tek başına hemen başlar."],
    ["b", "Ödüller"], ["t", ["Ne yaptın", "Komşularla", "Köylülerle"], [["Kazandın", "120 altın", "30 altın"], ["Kaybettin", "40 altın", "Ödül yok"]]], ["p", "Günde 5 oyundan altın alırsın. Sonra keyfine oynayabilirsin. Her oyun Salvea Royal yıldızı da kazandırır."],
    ["g", [["saklambac", "Saklambaç nasıl oynanır"], ["vampir", "Vampir Köylü nasıl oynanır"]]]] },
  { id: "saklambac", ad: "Saklambaç", ik: "goz", oz: "2-8 kişi, ebe kurayla", ic: [
    ["r", "saklan", "Okların gösterdiği yerlere saklanabilirsin."],
    ["a", ["Ebe kurayla seçilir. Yüzler sırayla yanar, ışık ebede durur.", "Saklananların 25 saniyesi var. Okla gösterilen bir yere yaklaş ve Saklan'a bas.", "Ebe gözlerini açar ve 2 buçuk dakika boyunca saklanma yerlerine tek tek bakar.", "Bulunan kişi de aramaya katılır.", "Süre bittiğinde bulunmamış biri varsa saklananlar kazanır. Herkes bulunursa ebe kazanır."]],
    ["b", "Saklanınca ne yaparım?"], ["k", [["islik", "Islık", "Ebeyi şaşırt. Islığın geldiği bölgeyi duyar"], ["degis", "Değiş", "Oyun boyunca 2 kez başka yere geçebilirsin"], ["kos", "Koş", "Kısa süre hızlanırsın"]]],
    ["i", "İsimler ve unvanlar oyunda gözükmez. Yani kimse adından yerini anlayamaz."]] },
  { id: "vampir", ad: "Vampir Köylü", ik: "rol", oz: "4-8 kişi, roller gizli", ic: [
    ["r", "rol", "Oyun başında rolün gizlice sana gösterilir. Kimseye söyleme!"],
    ["t", ["Rol", "Ne yapar"], [["Köylü", "Gündüz konuşur, ipuçlarını birleştirir ve vampiri oylar."], ["Vampir", "Her gece birini ısırır. Gündüz köylü gibi davranır. 7 ve 8 kişilik oyunda iki vampir olur."], ["Doktor", "Her gece birini korur. Vampir onu seçtiyse kurtarır."], ["Gözcü", "Her gece birinin vampir olup olmadığını öğrenir."]]],
    ["b", "Bir tur nasıl geçer?"], ["r", "gece", "Gece: herkes gizlice seçimini yapar."],
    ["a", ["Gece olur. Rolüne göre birine dokunursun.", "Sabah olunca kimin ısırıldığı söylenir.", "Gündüz sohbette konuşursunuz. En çok 75 saniye sürer.", "Oylama yapılır. En çok oyu alan kamptan ayrılır ve rolü açıklanır."]],
    ["i", "Bütün vampirler giderse köy kazanır. Vampirler köylülerle aynı sayıya ulaşırsa vampirler kazanır."]] },
  { id: "kahve", ad: "Okey, tavla, XOX", ik: "zar", oz: "Kahvehane oyunları", ic: [
    ["r", "okey", "Okey masası. Taşlarını sürükleyerek dizebilirsin."],
    ["p", "Kahvehane meydanın kuzeyinde. Oyunlar düğmesinden ya da sohbete /okey yazarak da açılır."],
    ["b", "Okey"], ["a", ["Komşunla oynamak için bir masa aç ya da açık bir masaya otur.", "Tek başına oynamak için Kahvecilerle oyna'ya bas.", "Sıra sana gelince bir taş çek, sonra bir taş at. Üstte Sıra sende yazar.", "Bütün taşların seri ya da aynı sayıdan grup olunca Bitir'e bas."]],
    ["t", ["Kişi sayısı", "Kazanana"], [["2 kişi", "60 altın"], ["3 kişi", "90 altın"], ["4 kişi", "120 altın"]]], ["i", "Yedi çiftle ya da okey atarak bitirirsen ödül iki katına çıkar."],
    ["b", "Tavla ve XOX"], ["p", "Listeden komşunu seçip davet et ya da kahveciye karşı oyna. Kazanınca 20 altın alırsın, günde 3 kez."]] },
  { id: "ses", ad: "Sesli sohbet", ik: "sohbet", oz: "Yanındakilerle konuş", ic: [
    ["p", "Yetkili açtığında ekranda mikrofon düğmesi çıkar. Sesi açmak sana kalmış, istediğin an kapatabilirsin."],
    ["a", ["Mikrofon düğmesine dokun ve Sesi aç'a bas.", "Konuşmak için mikrofona dokun. Kırmızı yanarken yanındakiler seni duyar.", "Kapatmak için bir daha dokun. Bilgisayarda V tuşu da olur.", "3 dakika konuşmazsan mikrofonun kendiliğinden kapanır."]],
    ["b", "Beni kim duyar?"], ["t", ["Neredesin", "Kim duyar"], [["Sokakta", "Yanındakiler. Uzaklaştıkça ses kısılır."], ["Evde ya da dükkânda", "İçeridekiler"], ["Okey, tavla, XOX", "Masandakiler"], ["Arenada", "Birlikte savaştığın arkadaşın"], ["Camide", "Camide yanında duranlar"]]],
    ["p", "Saklambaç, Vampir Köylü ve deniz yolculuğunda ses kapalıdır."],
    ["b", "Biri rahatsız ederse"], ["a", ["Düğmenin yanındaki yazıya dokun ya da menüden Sesli sohbet'i aç.", "Sustur'a basarsan onu artık duymazsın.", "Şikâyet et'e basarsan yetkiliye haber gider."]],
    ["i", "Konuşmalar kaydedilmez. Adını, adresini ya da telefonunu sesli olarak da paylaşma."]] },
  { id: "hikaye", ad: "On İkinci Vuruş", ik: "saat", oz: "Mahallenin sırrını çöz", ic: [
    ["r", "hikaye", "Saat kulesi her gece bir vuruş eksik çalıyor."],
    ["p", "Postacı Kemal'in çantasında sana kırk yıllık bir mektup var. İzini sürdükçe köylüleri, macerayı, mesleğini ve oyun parkını birbirine bağlayan bir sır ortaya çıkar."],
    ["a", ["Hikâye 6 bölümdür. Bir bölümü bitirince sonraki ertesi gün açılır.", "Soldaki mor şeride dokun, oklar seni sıradaki kişiye götürür. Başında altın ünlem olan köylü seni bekliyor.", "Her bölüm altın ve bir yadigâr verir. Yadigârların etkisi kalıcıdır.", "Son bölümde kararı sen verirsin. İki farklı son var.", "1. bölümden sonra her gün bir köylüden ötekine mektup götürüp 75 altın kazanırsın. Her 7 mektupta 300 altın daha gelir."]], ["i", "Hikâyeyi bitirene 3000 altın, Zaman Bekçisi kostümü, Zamanın Kılıcı ve özel unvan verilir."],
    ["t", ["Bölüm", "Yadigâr", "Ne sağlar"], [["1", "Cep Saati", "Yüzde 5 daha hızlı yürürsün"], ["2", "Yıldızlı Ekmek", "Karnın daha yavaş acıkır"], ["3", "Kırk Yıllık Zarf", "Günlük hediyene 25 altın eklenir"], ["4", "Çınar Dalı", "Macerada canın 25 fazladır"], ["5", "Kar Feneri", "Nadir parça şansın yarı yarıya artar"], ["6", "Zaman Bekçisi", "Kostüm, kılıç ve unvan"]]],
    ["b", "Köylü dostlukları"], ["p", "12 köylünün her birinin üç anısı var. Hediye verdikçe kalbi dolar, her kalpte bir anısını anlatır."], ["a", ["Günde 3 farklı köylüye birer hediye verebilirsin.", "Balık, odun, ekmek gibi topladığın her ürün hediye olur. Kalp işaretli olan en sevdiğidir: 3 dostluk kazandırır, diğerleri 1.", "Kalpler 3, 9 ve 18 dostlukta dolar. Sırayla 100, 250 ve 500 altın gelir.", "Her can dostun günlük hediyene 15 altın ekler. On ikisi de can dostun olunca 2000 altın ve Gönül Dostu unvanı senin."]]] },
  { id: "royal", ad: "Salvea Royal", ik: "tac", oz: "Yıldız topla, ödül aç", ic: [
    ["r", "royal", "Ödüller sayfası. Altta 50 ödül sırayla dizilir."],
    ["p", "Tamamen ücretsizdir. Hiçbir ödül gerçek parayla satılmaz."],
    ["a", ["Oyunda bir şeyler yap ve yıldız kazan.", "Her 200 yıldız bir ödül açar.", "Ödülün üstüne dokun ve al. Kostüm ve kılıçları Dolabım sayfasından giyersin."]],
    ["b", "Yıldızı nereden kazanırım?"], ["r", "yildiz", "Yıldız kazan sayfası. Git düğmesi seni doğru yere götürür."],
    ["t", ["Ne yap", "Yıldız", "Günde en çok"], [["Günlük hediyeni al", "60", "1 kez"], ["Günlük görev bitir", "60", "3 kez"], ["Saklambaç ya da Vampir Köylü oyna", "30", "5 kez"], ["Bu oyunlarda kazan", "30 daha", "5 kez"], ["Yarışa katıl", "30", "3 kez"], ["Okey, tavla ya da XOX oyna", "25", "5 kez"]]],
    ["p", "Bir günde en çok 700 yıldız toplanır. Ay sonunda yıldızlar sıfırlanır ve yeni sezon başlar. Aldığın kostüm, kılıç ve izler hep sende kalır."],
    ["b", "Dolabım"], ["r", "dolap", "10 kostüm, 6 kılıç ve 4 adım izi var. Mahalledeki herkes üstünde görür."], ["b", "Kılıçların gücü"], ["p", "Arenada, adada, mağarada ve dev baskınında çalışır."], ["t", ["Kılıç", "Etkisi"], [["Ayaz Kılıcı", "Vurduğunu yavaşlatır"], ["Zümrüt Kılıç", "Canavardan yüzde 25 fazla altın"], ["Ay Işığı Katanası", "Kritik vuruş şansı iki kat"], ["Kızıl Alev", "Vurduğunu yakar"], ["Boşluk Kılıcı", "Vurdukça can çalar"], ["Salvea Royal Kılıcı", "Yüzde 12 fazla hasar"], ["Zamanın Kılıcı", "Bazen canavarı dondurur"]]]] },
  { id: "gorev", ad: "Görevler ve yarışlar", ik: "defter", oz: "Defterin ne işe yarar", ic: [
    ["r", "gorev", "Defterin ilk sayfası: günlük hediye ve üç görev."],
    ["a", ["Her gün girersen hediyen büyür. Bir gün atlarsan baştan başlar.", "Her gün üç yeni görev gelir. Bitirince ödülünü almayı unutma.", "Üç görevi de bitirirsen 100 altın daha alırsın.", "Yol göster düğmesi seni görevin yerine götürür."]],
    ["i", "Defterdeki görevler altın verir. Royal'deki yıldızlar ise ayrı bir ödül yoludur. Bir görevi bitirince ikisini birden kazanırsın."],
    ["b", "Yarışlar"], ["r", "yaris", "Her 10 dakikada bir yeni yarış açılır, 3 dakika sürer."],
    ["t", ["Yarış", "Ne yapılır"], [["Balık Yarışması", "60 saniyede en çok puanlık balığı tut."], ["Hazine Avı", "Köyde saklı 12 hediyeyi topla."], ["Buz Pisti Yarışı", "10 bayraktan sırayla en hızlı geç."]]], ["p", "Birinci 150, ikinci 90, üçüncü 60, katılan herkes 25 altın alır."],
    ["b", "Haftalık sıralama"], ["p", "Balık, kazanç ve yarış dallarında haftanın en iyileri yazılır. Her pazartesi ilk üçe 500, 300 ve 150 altın verilir."]] },
  { id: "ev", ad: "Ev ve dükkân", ik: "ev", oz: "Arsa al, döşe, dükkân aç", ic: [
    ["r", "arsa", "Arsalar Mahallesi. Tabelası olan boş arsalar satılıktır."],
    ["b", "Ev almak"], ["a", ["Arsalar Mahallesi'nde boş bir arsanın tabelasına git ve İncele'ye bas.", "Evinin görünüşünü seç. Ev 8.250 altından başlar.", "Kapıdan gir, Döşe'ye bas ve eşyalarını yerleştir.", "En çok üç ev arkadaşı alabilir, 100 altına parti verebilirsin."]],
    ["t", ["Bahçe süsü", "Fiyat"], [["Çiçek Bahçesi", "1.000"], ["Beyaz Çit", "2.000"], ["Işıklı Bahçe", "3.500"], ["Heykel", "6.000"], ["Çardak", "10.000"], ["Yüzme Havuzu", "15.000"]]],
    ["b", "Dükkân açmak"], ["p", "Esnaf Sokağı'nda ya da Üst Çarşı'da boş bir dükkân seç. Kasada her gün altın birikir ve 3 günde dolar, dolunca uğrayıp al."],
    ["t", ["Dükkân", "Fiyat", "Günlük kazanç"], [["Manav", "5.000", "500"], ["Fırın", "6.000", "600"], ["Çiçekçi", "7.000", "700"], ["Kitapçı", "8.000", "800"], ["Balıkçı", "9.000", "900"], ["Kahveci", "10.000", "1.000"], ["Terzi", "11.000", "1.100"], ["Oyuncakçı", "12.000", "1.250"], ["Pastane", "14.000", "1.450"], ["Evcil Dostlar", "16.000", "1.650"], ["Müzik Evi", "18.000", "1.900"], ["Kuyumcu", "25.000", "2.700"]]],
    ["i", "Çalışan alırsan kazancın artar: Çırak 800, Tezgâhtar 2.000, Usta 5.000 altın."]] },
  { id: "cami", ad: "Salvea Camii", ik: "cami", oz: "İçeri gir, abdest al, namaz kıl", ic: [
    ["r", "camiic2", "Mihrap, minber ve geniş halılar."], ["p", "Cami, köy meydanının kuzeyinde. Kapısına gelip Camiye gir'e bas."],
    ["b", "Namaz nasıl kılınır?"], ["a", ["Şadırvanda Abdest al'a bas. Avludaki de içerideki de olur.", "Halıda dur, Namaz kıl'a bas.", "Tek başına 2, 3 ya da 4 rekât kıl. Cemaatle kılmak istersen Saf tut'a bas, imamla birlikte başlarsın.", "Bitir'e basarsan ya da yürürsen namazı bırakırsın."]],
    ["r", "camidis2", "Caminin avlusu ve şadırvanı."], ["i", "Cemaatle namaz üç dakikada bir başlar. Bu oyun saatidir, gerçek namaz vakitlerini göstermez."], ["p", "İçeride hafif bir ney çalar, sesli sohbet açık kalır. Rahlelerin başına oturabilirsin."]] },
  { id: "hipodrom", ad: "Hipodrom", ik: "kupa", oz: "Atını sür, yarışı kazan", ic: [
    ["r", "hipodrom", "Kıvrımlı parkurda engelli koşu."], ["p", "Köydeki hipodrom kapısına gel, İçeri gir'e bas. Haritadan da gidebilirsin. At almana gerek yok, atı hipodrom verir."],
    ["b", "Nasıl yarışılır?"], ["a", ["Yarış Kaydı'nda koşunu seç.", "Yön tuşlarıyla atını sür, virajı içeriden dön.", "Dörtnal'a basılı tut, atın yorulmadan bırak.", "Engele yaklaşınca Zıpla'ya bas."]],
    ["t", ["Koşu", "Parkur"], [["Düz Koşu", "1 tur"], ["Engelli Koşu", "1 tur, 12 engel"], ["Uzun Koşu", "2 tur"]]],
    ["t", ["Sıra", "Ödül"], [["Birinci", "60 altın"], ["İkinci", "40 altın"], ["Üçüncü", "25 altın"]]], ["i", "Günde ilk 5 derecen altın kazandırır. Aynı koşuyu seçen arkadaşların seninle birlikte yarışır."]] },
  { id: "mars", ad: "İstiklal Marşı", ik: "bayrak", oz: "Okulun bayrak töreni", ic: [
    ["r", "mars", "Okulun önündeki bayrak töreni."], ["p", "Okulun önündeki bayrak direğine gel, Marşı oku'ya bas. Saygı duruşundan sonra marş başlar, bayrak göndere çekilir."],
    ["p", "Sözler ekranın üstünde yazar. Yakındaki herkes marşı aynı anda duyar ve sıraya girebilir."], ["i", "Bitir'e basarsan ya da yürürsen sıradan çıkarsın."]] },
  { id: "kiyafet", ad: "Özel kıyafetler", ik: "dolap", oz: "Açık artırmayla satılır", ic: [
    ["r", "kiyafet2", "Koleksiyondan birkaç kıyafet."], ["p", "24 özel kıyafet var. Yetkili birini satışa koyunca ekranda duyuru çıkar, Katıl'a basıp teklif verirsin."],
    ["a", ["Teklifini ver. Altının o an ayrılır.", "Biri seni geçerse altının hemen geri gelir.", "Süre dolduğunda öndeysen kıyafet üstüne giyilir."]], ["p", "Kıyafetlerin Salvea Royal'deki Dolabım'da durur, oradan giyip çıkarırsın."], ["i", "Yalnız oyun altınıyla alınır, gerçek para istenmez."]] },
  { id: "binek", ad: "Binekler ve hayvanlar", ik: "pati", oz: "Hızlı gez, dost edin", ic: [
    ["r", "ahir", "Binek Ahırı, Esnaf Sokağı'nın batısında."],
    ["t", ["Binek", "Fiyat", "Hız"], [["Bisiklet", "3.000", "Yüzde 35 hızlı"], ["Doru At", "12.000", "Yüzde 60 hızlı"], ["Geyikli Kızak", "25.000", "Yüzde 80 hızlı"], ["Kanatlı Aslan", "60.000", "2 kat hızlı"]]], ["p", "Aldığın bineğe sağdaki binek düğmesiyle biner, aynı düğmeyle inersin."],
    ["b", "Hayvan dostların"], ["r", "vadi", "Maden Vadisi. Hayvan barınağı burada; köyün batı çıkışından gidilir."],
    ["t", ["Dost", "Fiyat"], [["Minik Ördek", "800"], ["Pamuk Tavşan", "1.200"], ["Kaplumbağa", "1.500"], ["Dikenli Kirpi", "1.800"], ["Tekir Kedi", "2.000"], ["Sadık Köpek", "2.500"], ["Neşeli Sincap", "3.000"], ["Yünlü Kuzu", "3.500"], ["Kurnaz Tilki", "4.500"], ["Yaramaz Rakun", "5.500"], ["Atkılı Penguen", "6.000"], ["Tombul Arı", "7.000"], ["Renkli Papağan", "8.000"], ["Benekli Geyik", "9.000"], ["Yavru Panda", "12.000"], ["Kızıl Panda", "14.000"]]], ["p", "Pati Butiği'nde dostuna şapka, balon, taç ve daha fazlasını alabilirsin. Her gün bir aksesuar yarı fiyatına."], ["p", "Dostunu her gün besle, seviyesi yükselsin. Defterdeki Hayvanım sayfasından yarıştırabilirsin. Birinci olan 40 altın alır."],
    ["b", "Tekneler"], ["r", "tersane", "Tersane, limanın doğusunda."], ["t", ["Tekne", "Fiyat", "Ne işe yarar"], [["Sandal", "8.000", "Seferler bedava"], ["Yelkenli", "25.000", "Yüzde 50 daha hızlı"], ["Yat", "55.000", "2 kat hızlı"]]]] },
  { id: "macera", ad: "Macera ve canavarlar", ik: "canavar", oz: "Ormanlar, ada ve dev baskını", ic: [
    ["r", "arenadis", "Arena, Yeni Diyar'ın kuzeydoğusunda. Kılıcın varsa içeri girersin."], ["r", "arena", "Dört bölge var. Boss yendikçe yenisi açılır."],
    ["t", ["Bölge", "Boss", "Açılması için"], [["Gölge Orman", "Kök Dev", "Baştan açık"], ["Çürük Bataklık", "Bataklık Cadısı", "1 boss yen"], ["Unutulmuş Mezarlık", "Kemik Kral", "3 boss yen"], ["Kor Dağı", "Magma Golem", "5 boss yen"]]],
    ["b", "Güçlenmek"], ["t", ["Zırh", "Fiyat", "Hasarı azaltır"], [["Deri Zırh", "900", "Yüzde 15"], ["Demir Zırh", "3.500", "Yüzde 28"], ["Şövalye Zırhı", "9.000", "Yüzde 40"], ["Ejder Zırhı", "22.000", "Yüzde 52"], ["Yıldız Zırhı", "50.000", "Yüzde 62"]]], ["i", "Can İksiri 90 altın. Canın azalınca kendiliğinden içilir."],
    ["b", "Dev baskını"], ["p", "Ormana her üç saatte bir dev gelir ve en çok 6 dakika kalır. Kışın gelen Buz Devi'dir. Onu komşularınla birlikte yenersiniz. Zamanı defterdeki Mahalle sayfasında yazar."],
    ["b", "Issız Ada"], ["r", "liman", "Liman. Gemiye binince Issız Ada'ya gidersin."], ["p", "Adada canavarlar ve açabileceğin sandıklar var. Gitmeden önce zırh al, yanına yiyecek koy."]] },
  { id: "senlik", ad: "Lunapark ve şenlik", ik: "lunapark", oz: "Eğlence yerleri", ic: [
    ["r", "lunapark", "Lunapark, köyün doğusunda."],
    ["k", [["lunapark", "Lunapark", "Bir araca yaklaş, bilet al ve bin"], ["dans", "Şenlik sahnesi", "Dans pistine çık, komşularınla dans et"], ["kizak", "Noel Baba'nın kızağı", "Meydandan kalkar, köyü gezdirir"], ["dilek", "Dilek havuzu", "Altın at, dilek tut"], ["ciko", "Sıcak çikolata", "8 altın, karnını da biraz doyurur"], ["kartopu", "Kartopu", "Sağdaki düğmeyle komşularına at"]]],
    ["r", "senlik", "Şenlik Alanı: dans pisti ve buz pateni."]] },
  { id: "koleksiyon", ad: "Koleksiyon ve unvanlar", ik: "g1", oz: "Topla, unvan kazan", ic: [
    ["r", "kol", "Defterdeki Koleksiyon sayfası. Topladığın her şey buraya işlenir."],
    ["p", "Bir sayfayı tamamlayınca altın ve yeni bir unvan kazanırsın. Unvanın adının üstünde yazar."],
    ["b", "Müze parçaları"], ["r", "muze", "Koleksiyon Müzesi. 12 nadir parça parayla satılmaz, bulunur."],
    ["t", ["Nerede bulunur", "Parçalar"], [["Balık tutarken", "Ay Balığı, Gökkuşağı Alabalık, Buz Turnası, Altın Yılanbalığı"], ["Canavarlardan", "Dev Kıskaç, Kırık Azı Dişi, Ruh Maskesi, Tamu'nun Boynuzu, Zümrüt Göz"], ["Ada sandıklarından", "Korsan Sikkesi, Eski Pusula, Kayıp Taç"]]]] },
  { id: "komsu", ad: "Arkadaşlar ve takas", ik: "sohbet", oz: "Davet et, takas yap", ic: [
    ["r", "komsu", "Defterdeki Komşular sayfası. Çevrimiçi olan herkes burada."],
    ["k", [["zar", "Oyuna çağır", "Saklambaç ya da Vampir Köylü daveti gönder"], ["ev", "Evine çağır", "Komşun davetini görür ve evine gelir"], ["degis", "Takas", "İkiniz de onaylayınca eşyalar değişir"], ["pati", "Arkadaş ekle", "Kabul edince listenin başında durur"]]],
    ["p", "Bir komşunun yanına gidip Selam düğmesine basınca da aynı düğmeler çıkar."],
    ["b", "Mahalle hedefi"], ["r", "mahalle", "Ürün vererek ortak yapıları birlikte bitirirsiniz."], ["p", "Yapı bitince katkı veren herkes 100 ile 500 altın arası ödül alır. Biten her yapı ürünlerinizi kalıcı olarak yüzde 2 pahalı sattırır."]] },
  { id: "komut", ad: "Sohbet komutları", ik: "soru", oz: "/saklambaç yaz, hemen oyna", ic: [
    ["r", "sohbet", "Sohbette / tuşuna basınca komutlar çıkar."],
    ["p", "Komutları kimse görmez, yalnız senin ekranında çalışır. Küçük yazım hatalarını da anlar."],
    ["t", ["Komut", "Ne yapar"], [["/saklambaç", "Hemen saklambaç oyna"], ["/saklambaç Zeynep", "Zeynep'i saklambaca çağır"], ["/vampir", "Hemen Vampir Köylü oyna"], ["/okey", "Okey masalarını aç"], ["/tavla ve /xox", "Kahvehane oyunlarını aç"], ["/oyunlar", "Bütün oyunları göster"], ["/royal", "Salvea Royal ödüllerini aç"], ["/hikaye", "Hikâyeni ve günün mektubunu aç"], ["/görev", "Günlük görevlerini aç"], ["/yarış", "Yarışları göster"], ["/komşular", "Çevrimiçi komşularını göster"], ["/harita", "Haritayı aç"], ["/wiki", "Bu rehberi aç"], ["/yardım", "Bütün komutları listele"]]],
    ["i", "Birini etiketlemek için @ yazıp adını seç. Ona bildirim gider."]] },
  { id: "guvenlik", ad: "Güvenlik ve sık sorulanlar", ik: "kilit", oz: "Bir sorun mu var?", ic: [
    ["b", "Kendini koru"], ["a", ["Telefon numaranı, adresini ve şifreni kimseyle paylaşma.", "Takasta onaylamadan önce karşı tarafın verdiğine iyi bak.", "Rahatsız eden biri olursa öğretmenine ya da mahallenin rehberine söyle."]],
    ["b", "Yardım lazım"], ["p", "Sol üstteki II düğmesine bas ve Rehberden yardım iste'yi seç. Çevrimiçi rehber varsa yanına gelir."],
    ["b", "Ekranım takıldı"], ["p", "Uygulamayı tamamen kapatıp yeniden aç. Kaydın sunucuda durur, altının ve eşyaların kaybolmaz."],
    ["b", "Çevrimiçi oyun açılmıyor"], ["p", "İnternetini kontrol et ve biraz sonra dene. Bu sırada Köylülerle oyna'yı kullanabilirsin."],
    ["b", "Hediye kodum var"], ["p", "II düğmesine bas, Hediye kodu gir'i seç ve kodu yaz. Her kod bir kez kullanılır."]] }
];
const CSS = `#wk,.wk>div{width:100%}.wk{container-type:inline-size;font-family:Manrope,system-ui,sans-serif;color:var(--ink,#23302a);line-height:1.55;font-size:16px;text-align:left}.wk *{box-sizing:border-box}.wk canvas{image-rendering:pixelated}.wk h1,.wk h2{font-family:var(--serif,Georgia,serif);font-weight:500;color:var(--forest,#1d3a2f);margin:0;line-height:1.15;text-wrap:balance}.wk h1{font-size:2rem}.wk h2{font-size:1.4rem;margin-top:14px}.wk p{margin:0;max-width:68ch}
.wk button,.wk input{font:inherit;color:inherit}.wk button:focus-visible,.wk input:focus-visible{outline:3px solid #6c3df4;outline-offset:2px}
.wk-u{position:relative;border-radius:20px;overflow:hidden;color:#fff;background:#1d3a2f center 42%/cover;min-height:210px;display:flex;flex-direction:column;justify-content:flex-end;padding:20px 22px;gap:4px;margin-bottom:16px}.wk-u::before{content:"";position:absolute;inset:0;background:linear-gradient(#0f211a22,#0f211ae6)}.wk-u>*{position:relative}.wk-u h1{color:#fff}.wk-u p{color:#eef5ee}
.wk-a{width:100%;min-height:48px;padding:0 16px;border-radius:14px;border:1.5px solid #7d9b8466;background:var(--paper,#fffdf7);margin-bottom:16px}
.wk-k{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:12px}.wk-k button{display:flex;align-items:center;gap:12px;text-align:left;padding:13px 14px;border:1.5px solid #7d9b8459;border-radius:16px;background:var(--paper,#fffdf7);cursor:pointer;min-height:76px;transition:transform .2s,border-color .2s}.wk-k button:active{transform:scale(.98)}@media(hover:hover){.wk-k button:hover{border-color:#6c3df4;transform:translateY(-2px)}}.wk-k canvas{width:44px;height:44px;flex:none}.wk-k b{display:block;font-weight:800;color:var(--forest,#1d3a2f);line-height:1.25}.wk-k small{display:block;font-size:.86rem;opacity:.8;line-height:1.3}
.wk-b{display:flex;flex-direction:column;gap:14px}.wk-g{display:flex;align-items:center;gap:12px;margin-bottom:14px}.wk-g canvas{width:52px;height:52px;flex:none}.wk-g button{flex:none;min-width:48px;min-height:48px;border-radius:14px;border:1.5px solid #7d9b8466;background:var(--paper,#fffdf7);cursor:pointer;font-weight:800;padding:0 14px}
.wk figure{margin:0}.wk figure img{display:block;width:100%;height:auto;aspect-ratio:1080/564;border-radius:16px;border:1.5px solid #7d9b8459;background:#1d3a2f22}.wk figcaption{font-size:.88rem;opacity:.8;margin-top:6px}
.wk ol{margin:0;padding:0;list-style:none;counter-reset:a;display:flex;flex-direction:column;gap:9px;max-width:72ch}.wk li{counter-increment:a;position:relative;padding:4px 0 0 44px;min-height:32px}.wk li::before{content:counter(a);position:absolute;left:0;top:0;width:32px;height:32px;display:grid;place-items:center;border-radius:10px;background:#6c3df4;color:#fff;font-weight:800}
.wk-t{overflow-x:auto;border:1.5px solid #7d9b8459;border-radius:16px;background:var(--paper,#fffdf7)}.wk table{border-collapse:collapse;width:100%;font-size:.95rem}.wk th,.wk td{text-align:left;padding:10px 14px;vertical-align:top;line-height:1.4}.wk th{font-weight:800;color:var(--forest,#1d3a2f);border-bottom:2px solid #7d9b8459;white-space:nowrap}.wk tr+tr td{border-top:1px solid #7d9b8433}.wk td:first-child{font-weight:700}
.wk-i{background:#6c3df41c;border-radius:14px;padding:12px 16px;font-weight:600;max-width:72ch}.wk-i b{color:#6c3df4;margin-right:6px}
.wk-e{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.wk-e div{display:flex;align-items:center;gap:9px;padding:7px 10px;border:1.5px solid #7d9b8459;border-radius:12px;background:var(--paper,#fffdf7);font-size:.92rem;line-height:1.2}.wk-e i{width:42px;height:42px;flex:none;background:url(wiki/esya.webp);image-rendering:pixelated}.wk-e b{display:block}.wk-e span{color:var(--ink,#23302a);opacity:.8}
.wk-s{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:10px}.wk-s>div{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1.5px solid #7d9b8459;border-radius:14px;background:var(--paper,#fffdf7);line-height:1.3;font-size:.93rem}.wk-s canvas{width:40px;height:40px;flex:none}.wk-s b{display:block;font-weight:800}
.wk-d{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}.wk-d button{flex:1 1 200px;min-height:52px;border-radius:14px;border:1.5px solid #7d9b8466;background:var(--paper,#fffdf7);cursor:pointer;font-weight:800;padding:8px 14px}.wk-d .a{background:#6c3df4;color:#fff;border-color:#6c3df4}
.wk-o{position:absolute;inset:0;z-index:1012;background:var(--cream,#f4efe2);display:flex;flex-direction:column}.wk-o .wk-x{position:absolute;right:calc(10px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));z-index:3;width:46px;height:46px;border-radius:14px;border:0;background:#b3202f;color:#fff;font:800 22px system-ui;cursor:pointer}.wk-o .wk{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:14px calc(66px + env(safe-area-inset-right,0px)) 24px calc(16px + env(safe-area-inset-left,0px))}.wk-o .wk>div{max-width:980px;margin:0 auto}.don .wk-o .wk{touch-action:pan-x}.wk-o .wk-u{min-height:130px}
@container(max-width:520px){.wk h1{font-size:1.55rem}.wk-t.gn table,.wk-t.gn tbody,.wk-t.gn tr,.wk-t.gn td{display:block}.wk-t.gn thead{display:none}.wk-t.gn td{padding:3px 14px}.wk-t.gn tr{padding:9px 0}.wk-t.gn tr+tr{border-top:1px solid #7d9b8459}.wk-t.gn tr+tr td{border:0}.wk-t.gn td:first-child{font-size:1.05rem;font-weight:800}.wk-t.gn td:not(:first-child)::before{content:attr(data-b) ": ";font-weight:700;opacity:.75}}
@media(prefers-reduced-motion:reduce){.wk *{transition:none!important}}`;
const el = (t, c, y) => { const e = document.createElement(t); if (c) e.className = c; if (y != null) e.textContent = y; return e; }, dg = (y, f, c) => { const b = el("button", c, y); b.type = "button"; b.onclick = f; return b; };
const TR = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" }, sade = y => String(y).toLocaleLowerCase("tr").replace(/[çğıöşü]/g, h => TR[h]);
const blok = (q, git) => { const [t, a, b] = q;
  if (t === "p") return el("p", "", a); if (t === "b") return el("h2", "", a);
  if (t === "i") { const d = el("div", "wk-i"); d.append(el("b", "", "İpucu:"), a); return d; }
  if (t === "r") { const f = el("figure"), i = el("img"); i.loading = "lazy"; i.decoding = "async"; i.width = 1080; i.height = 564; i.alt = b; i.src = "wiki/" + a + ".webp"; f.append(i, el("figcaption", "", b)); return f; }
  if (t === "a") { const o = el("ol"); a.forEach(y => o.append(el("li", "", y))); return o; }
  if (t === "t") { const d = el("div", "wk-t" + (a.length > 2 ? " gn" : "")), m = el("table"), h = el("thead"), r = el("tr"), g = el("tbody"); a.forEach(y => { const c = el("th", "", y); c.scope = "col"; r.append(c); }); h.append(r); for (const s of b) { const z = el("tr"); s.forEach((y, i) => { const c = el("td", "", y); c.dataset.b = a[i]; z.append(c); }); g.append(z); } m.append(h, g); d.append(m); return d; }
  if (t === "e") { const d = el("div", "wk-e"); for (const [id, ad, f] of a) { const e = el("div"), i = el("i"), y = el("div"), n = ESYA.indexOf(id); y.style.cssText = "display:block;border:0;padding:0;background:none"; i.style.backgroundPosition = -(n % 16) * 42 + "px " + -(n / 16 | 0) * 42 + "px"; y.append(el("b", "", ad), el("span", "", f + " altın")); e.append(i, y); d.append(e); } return d; }
  if (t === "k") { const d = el("div", "wk-s"); for (const [s, ad, y] of a) { const e = el("div"), z = el("span"); z.append(el("b", "", ad), y); e.append(simgeE(s), z); d.append(e); } return d; }
  const d = el("div", "wk-d"); for (const [id, ad] of a) d.append(dg(ad, () => git(id), "a")); return d; };
const metin = b => sade([b.ad, b.oz, JSON.stringify(b.ic.map(q => q.slice(1)))].join(" "));
const kur = (kok, o = {}) => { if (!document.getElementById("wk-css")) { const s = el("style"); s.id = "wk-css"; s.textContent = CSS; document.head.append(s); }
  const g = el("div"); kok.classList.add("wk"); kok.replaceChildren(g); const ust = () => { if (o.ic) kok.scrollTop = 0; else { let p = kok; while (p && p !== document.documentElement) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } scrollTo(0, 0); } };
  const ev = () => { g.replaceChildren(); const u = el("div", "wk-u"), a = el("input", "wk-a"), k = el("div", "wk-k"); u.style.backgroundImage = "url(wiki/kapak.webp)"; u.append(el("h1", "", "Mahalle Rehberi"), el("p", "", "Salvea Mahallesi'nde her şey nasıl çalışır? Bir konu seç.")); a.type = "search"; a.placeholder = "Ara: saklambaç, ev, balık…"; a.setAttribute("aria-label", "Rehberde ara"); a.onkeydown = e => e.stopPropagation(); a.onkeyup = e => e.stopPropagation();
    const ciz = () => { const y = sade(a.value.trim()), L = y ? B.filter(b => metin(b).includes(y)).sort((m, n) => sade(n.ad).includes(y) - sade(m.ad).includes(y)) : B; k.replaceChildren(...L.map(b => { const d = dg("", () => git(b.id)), z = el("span"); z.append(el("b", "", b.ad), el("small", "", b.oz)); d.append(simgeE(b.ik), z); return d; })); if (!L.length) k.append(el("p", "", "Bununla ilgili bir şey bulamadım. Daha kısa bir kelime dene.")); }; a.oninput = ciz; ciz(); g.append(u, a, k); };
  const git = id => { const i = B.findIndex(b => b.id === id); if (i < 0) { ev(); ust(); return; } const b = B[i], h = el("div", "wk-g"), s = el("div", "wk-b"), d = el("div", "wk-d"); h.append(dg("Konular", () => git("")), simgeE(b.ik), el("h1", "", b.ad)); for (const q of b.ic) s.append(blok(q, git)); if (B[i + 1]) d.append(dg("Sıradaki: " + B[i + 1].ad, () => git(B[i + 1].id), "a")); d.append(dg("Bütün konular", () => git(""))); g.replaceChildren(h, s, d); ust(); };
  git(o.bolum || ""); };
/** Oyunun içinde, üstte açılır. */
export const wikiAc = (kok, kapandi, bolum) => { const d = el("div", "wk-o"), g = el("div"), kapa = () => { d.remove(); removeEventListener("keydown", tus, true); kapandi && kapandi(); }, tus = e => { if (!d.isConnected) return removeEventListener("keydown", tus, true); if (e.key === "Escape") { e.stopPropagation(); kapa(); } }, x = dg("×", kapa, "wk-x"); x.setAttribute("aria-label", "Rehberi kapat"); d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Mahalle Rehberi"); d.append(g, x); kok.append(d); kur(g, { ic: 1, bolum }); addEventListener("keydown", tus, true); return { kapa }; };
export default function mount(ctx) { kur(ctx.root.querySelector("#wk"), { bolum: ctx.query && ctx.query.get("b") }); }
