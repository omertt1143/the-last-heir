/* HANCILARIN KENDİ HİKÂYELERİ (kural oyun_99_lorddert.js ve oyun_99_esnaf.js; planın 4. adımı, Ömer, 1 Ocak: “Devam yapmaya”).
   Biçim oyun_99_soz_lorddert.js ile aynıdır; kim=h:<şehir> hancı, kim=t:<şehir> tüccar. Başlığın altındaki “= …” satırı hancının “Burası nasıl bir yer?” sorusuna verdiği cevaptır.
   İlişki yoktur, bölümler günle açılır. Hancının adı HANLAR’dadır, oyuncuya da oyuncu ona da “sen” der. Ödül küçüktür (para, mal, beceri). Hancının uzun sohbeti (oyun_63 c1–c3) ile aynı dert yazılmaz. */
window.LDERT_SOZ+=`
@h_istanbul | Yedi dilde hoş geldin | kim=h:istanbul
= Burada herkes bir yerden gelmiştir, herkes de İstanbulluyum der. Kediler hariç. Kediler sahiden İstanbullu.
# 1 | 0 |
~ Kapının üstünde yedi satır yazı var, yedi ayrı dil. Hancı en alttakine şüpheyle bakıyor.
> “Hoş geldiniz” yazıyor hepsinde. Yedincisini bir gemici yazdı, kendi dilinde. On yıldır o dilden kim gelse kapıda duruyor, kızarıyor, gülmekten içeri giremiyor.
- Ne yazıyor olabilir? | 3 | Sormaya utandım. Bir kadın bana baktı, sonra bana elma verdi. Acıdı yani. Neye acıdı?
- Sildir gitsin. | 1 | Ya güzel bir şeyse? On yıldır durmuş yazıyı silmeye elim gitmiyor.
- Bir sonraki gelene ben sorarım. | 4 | Sor! Yalnız önce otursun. Ayakta söylerlerse düşüyorlar. | iz=sor
# 2 | 0 | bek=6 son sonra=h_edirne odul=bec:hitabet:15,para:40
>?sor Sorduğun adam anlattı bana, sağ ol. “Hancının karısı çorbaya tuz atmıyor” yazıyormuş. On yıl! Karım haklı çıktı diye bir hafta güldü, atmıyormuş sahiden.
>!sor Öğrendim. “Hancının karısı çorbaya tuz atmıyor” yazıyormuş! Karım “iyi ki yazmış, on yıldır söylüyorum tuz al diye” dedi.
- Sildin mi? | 4 | Silmedim. Altına sekizinci satırı ekledim: “Artık atıyor.” Yedi dilde.
- Çorba nasıl oldu? | 3 | Daha iyi. Ama o dilden gelenler artık gülmüyor. Biraz eksik kaldı kapı.
> Bir de şu heybe var. Bir yolcu unutmuş, içinde yalnız bir çift çocuk çorabı. Edirne yolunu sormuştu. Mehmed Ağa’ya bırak, belki oradadır hâlâ.
- Bırakırım. | 4 | Kokla bak, lavanta. Seven biri katlamış onu. | iz=z_heybe
@h_edirne | Tek ayakkabı hırsızı | kim=h:edirne
= Eskiden padişah burada otururdu, şimdi gölgesi oturuyor. Ama ciğerimiz İstanbul’dan iyidir, bunu padişah da bilir.
# 1 | 0 |
~ Merdivenin dibinde on bir ayakkabı duruyor, hepsi tek.
> Her gece bir tek gidiyor! Çift olsa hırsız derim. Tek! Ya tek ayaklı bir hırsız var, ya da biri benimle eğleniyor. Müşteriler aksayarak çıkıyor kapıdan.
- Bu gece ben beklerim. | 4 | Bekle. Kendi ayakkabını koynuna al ama. Dün bekleyen adamınki de gitti. | iz=bekle
- Kapıya un serp. | 4 | Un... İz bırakır! (Sevinçle un çuvalına koştu, yarısını kendi üstüne döktü.) | iz=un
- Ayakkabıları içeri alsınlar. | 1 | O zaman koku içeri girer. İkisinin arasında bir hancılık yapıyoruz biz. | iz=un
# 2 | 0 | bek=3 son sonra=h_sofya odul=para:50,bec:hitabet:10
>?bekle Sabah uyuyordun, ayakkabın da yoktu. Ama öyle güzel uyuyordun ki tilki yanına kıvrılmış, seni ısıtıyordu. Tilki! On bir ayakkabı ahırın arkasında, içlerinde beş yavru.
>?un Unda küçücük ayak izleri vardı. Takip ettim: tilki! Ahırın arkasında on bir ayakkabı, içlerinde beş yavru, her biri bir ayakkabıda uyuyor.
- Ne yaptın? | 4 | Bir ayakkabı daha verdim. Altıncısı doğarsa diye. Müşterilere “tek ayakkabı günü” diyorum, ikinci bardak bedava.
- Kürkü para eder. | -3 | Sen de tek ayakkabıyla çık bakalım kapıdan.
>?z_heybe Heybenin sahibi mi? Dün buradaydı! Sofya’ya gitti, “heybemi unuttum, geri dönüyorum” diyordu ama yanlış yöne gitti. Koş, Ahmed’e sor.
>!z_heybe Sofya’ya gidersen Ahmed’e uğra. Bir müşterisi odadan hiç çıkmıyormuş, merak ettim.
- Uğrarım. | 3 | Ayaklarına dikkat et. İkisine de.
@h_sofya | Odadan çıkmayan adam | kim=h:sofya
= Dağ şehrin kapısında durur, içeri girmez. Kışın kapıyı açarsan o girer ama. Kar olarak.
# 1 | 0 |
> Yukarıda bir adam var, kırk gündür çıkmadı. Tepsiyi kapıya koyarım, boş alırım. Parayı eşikten iter. İçeriden bir ses geliyor: tık, tık, tık. Kalpazan mı, kaçak mı?
- Kapıyı çal, sor. | 3 | Çaldım. “Meşgulüm” dedi. Kibar kibar. Kaçak kibar olmaz, değil mi? | iz=cal
- Bırak, parasını ödüyor. | 3 | Ödüyor, evet. Ama kırk gündür merak ediyorum, onun kirasını kim ödeyecek? | iz=birak
- Muhafıza haber ver. | -1 | Haber verirsem doğruysa kötü, yanlışsa daha kötü. Biraz daha bekleyeyim. | iz=birak
# 2 | 0 | bek=5 son sonra=h_belgrad odul=para:40,bec:ticaret:10
~ Yemek odasının ortasında, masanın üstünde küçücük tahta bir şehir duruyor. Sofya bu. Evleri, çeşmesi, hatta hanın kendisi.
> Çıktı! Elinde bu! Memleketine dönüyormuş, “giderken yanıma alacak bir şey istedim” dedi. Bak, pencerede ben varım. Burnum bile doğru.
>?cal “Sen kapıyı çalınca seni de yaptım” dedi. Çalmasam pencere boş kalacakmış.
- Şehri alıp gitti mi? | 4 | Gidemedi. Kapıdan geçmedi, büyük olmuş! Kaldı burada. O da kaldı. Şimdi eksik sokakları yapıyor.
- Çok güzel. | 3 | Güzel. Karım toz alırken sokaklarda kayboluyor.
>?z_heybe Heybe mi? Heybesini arayan adam dün geçti, Belgrad’a. “Edirne’de bırakmışım” diyordu. Sen Edirne’den mi geliyorsun? Allah’ım. Mustafa’ya götür, belki durdurur onu.
>!z_heybe Belgrad’da Mustafa’ya selam söyle. Onun hanında iki düşman aynı odada kalırmış.
- Götürürüm. | 3 | Yolda biri “heybe” derse dur, oysa ikiniz de bitersiniz.
@h_belgrad | Ortadan çizilmiş oda | kim=h:belgrad
= İki nehir burada buluşur, iki ordu da. Nehirler daha terbiyelidir, birbirine karışır, geçer gider.
# 1 | 0 |
~ Hancı elinde tebeşirle bir odadan çıkıyor. Yerde, odanın tam ortasında bir çizgi var.
> Tek oda kaldı, iki müşteri. Biri bizden, biri karşı taraftan. İkisi de gazi, ikisi de yaşlı. “Onunla yatmam” dediler. Çizgi çektim. Şimdi çizgiden şikâyet ediyorlar!
- Çizgi eğri mi? | 4 | Eğri! Bizimki “yarım karış fazlası var onun” dedi. Öteki ölçtü, hak verdi! İlk anlaştıkları şey bu. | iz=egri
- Birini ahıra yolla. | 0 | Hangisini? Hangisini yollasam savaş çıkar. | iz=ahir
- Pencere kimin tarafında? | 4 | (Tebeşir elinden düştü.) Pencere... Tek pencere var. Bir de soba. Sobası olan üşümez, penceresi olan boğulmaz... Eyvah. | iz=egri
# 2 | 0 | bek=3 son odul=para:60,bec:siyaset:15
>?egri Gece bir gürültü, koştum. Sobayı ortaya çekmişler, pencereyi açmışlar, çizginin üstüne oturmuşlar. Birbirlerine yaralarını gösteriyorlar. “Bunu sen mi yaptın?” “Yok, benim nişanım daha iyiydi.”
>?ahir Hiçbirini yollayamadım. Gece ikisi birden horladı. Sabah biri ötekine “sen daha çok horluyorsun” dedi, güldüler. Kırk yıl sonra ilk lafları bu.
- Çizgiyi sildin mi? | 4 | Kendileri sildi. Ayaklarıyla. Seneye aynı odayı tuttular, aynı güne.
>?z_heybe Dur, o heybe mi? (Bağırdı.) İsmail! Heyben! (Merdivenden bir adam düşe kalka indi, çorapları aldı, yüzüne bastırdı.) Kızının çorabıymış. Büyümüş kız, evleniyor, “bunu getir baba” demiş.
>!z_heybe Yukarıda bir adam var, heybesini arıyor. İstanbul’dan beri geri dönüp duruyormuş. İnşallah bulur.
- İyi geceler Mustafa. | 3 | Sana da. Senin oda çizgisiz.
@h_selanik | Susan kanarya | kim=h:selanik
= Limanda beş dil konuşulur, altıncısı martıca. Kavgayı hep martılar kazanır.
# 1 | 0 |
> Kanaryam sustu. Altı yıl her sabah öttü, müşteriyi o uyandırırdı. Şimdi bakıyor bana, ben ona. Müşteriler öğlene kadar uyuyor, yarım gün daha ödüyorlar. Kazanıyorum ve çok mutsuzum.
- Ne zaman sustu? | 4 | Karşıdaki terzi taşınınca. Terzi her sabah ıslık çalardı... (Elini alnına vurdu.) Kuş bana ötmüyormuş ki! | iz=terzi
- Yeni bir kuş al. | -1 | Buna ne derim sonra? “Yerine arkadaş getirdim” mi? | iz=yeni
# 2 | 0 | bek=5 son odul=para:40,mal:bal:2
>?terzi Terziyi buldum, üç sokak öteye gitmiş. Kuşu götürdüm. İkisi birbirini görünce bir konser, bir konser! Bana kafes kaldı. Boş. Sabahları ben ıslık çalıyorum artık.
>?yeni Kuş yine susuyordu. Bir sabah sokaktan terzi geçti, ıslıkla. Kanarya bir patladı! Meğer altı yıldır terziye ötüyormuş. Kafesi terzinin penceresine astım.
- Müşteriler uyanıyor mu? | 4 | Uyanıyorlar, ama kızarak. Islığım kötüymüş. Biri kanaryayı geri almam için para topluyor.
- İyi etmişsin. | 3 | Pazarları ziyaretine gidiyorum. Bana da ötüyor biraz. Nezaketen.
@h_bursa | Yağmur yağdıran oda | kim=h:bursa
= Şeftali, ipek, bir de kaplıca suyu. Dağ da yeşildir. Yeşil olmayan tek şey benim yüzüm, uykusuzluktan.
# 1 | 0 |
> Üst katta bir oda var, müşteri sabah hep “bütün gece yağmur yağdı” der. Yağmaz. İki aydır bir damla düşmedi. Biri cin dedi, biri “çatı delik”. Ne çatı delik, ne cin var.
- Üstünde ne var odanın? | 4 | Karımın ipek böcekleri. Otuz bin tane, dut yaprağı yiyorlar... (Sustu, dinledi.) Otuz bin ağız. Yağmur bu! | iz=ipek
- O odaya kimseyi verme. | 0 | En iyi oda o. Hem yağmur sesi seven de çok. | iz=ver
# 2 | 0 | bek=6 son odul=para:60,mal:ipek:1
>?ipek Artık odaya “Yağmurlu Oda” diyorum, iki katı para istiyorum. Kurak yerden gelen kervancılar sıraya giriyor. Biri geçen gece ağladı, köyünü hatırlamış.
>?ver Bir çocuk çözdü. Kulağını tavana dayadı, “yiyorlar” dedi. İpek böcekleriymiş! Karım “kırk kere söyledim” diyor. Söylemiş olabilir, yağmur yağıyordu, duymamışım.
- Böcekler kozaya girince? | 4 | Yağmur kesiliyor. Müşteriye “açtı hava” diyoruz.
@h_izmir | Her gün aynı pazarlık | kim=h:izmir
= Rüzgâr öğleden sonra çıkar, akşama kadar işini görür, gider. Keşke benim çırak da öyle olsa.
# 1 | 0 |
~ Bir ihtiyar tezgâhta bir akçe için dakikalarca bağırdı, sonunda tam parayı verip çıktı.
> Gördün mü? On beş yıldır her gün! Bir bardak şerbet, bir akçe. O “yarım” der, ben “bir” derim. Bağırışırız, sonunda bir verir. Ne diye bağırıyoruz, bilmiyorum.
- Bir gün “yarım olur” de. | 3 | Yarım mı? ... Merak ettim. Yarın derim. | iz=yarim
- Onun günü bu. | 4 | Günü mü? ... Karısı öldüğünde de geldi o. O gün de bağırdı. Ben de bağırdım. İyi ki bağırmışım. | iz=gun
# 2 | 0 | bek=4 son odul=para:40,bec:ticaret:15
>?yarim “Yarım olsun” dedim. Bardağı bıraktı, yüzü düştü, “hasta mısın” dedi. Bütün gün gelip gidip alnıma baktı. Ertesi gün “iki!” dedim. Nasıl sevindi, nasıl bağırdı!
>?gun Dün gelmedi. Kapıyı kapattım, evine gittim, kapıda “bir akçe!” diye bağırdım. İçeriden ses geldi: “Yarım!” Ayağını burkmuş yalnız. Şerbeti götürdüm.
- Şimdi kaça anlaştınız? | 4 | Bire. Tabii ki bire. Ama dün yirmi dakika sürdü, rekor.
@h_ankara | Oda sekizdeki keçi | kim=h:ankara
= Keçimiz insandan meşhurdur. Tiftiği yumuşak, huyu sert. Halkı da öyledir.
# 1 | 0 |
> Sekiz numarada bir keçi kalıyor. Gülme. Sahibi bir gece kaldı, parasını verdi, gitti, keçiyi unuttu. Oda parası üç aylık peşin! Keçi çıkmıyor. Yatakta yatıyor.
- Parası ödenmişse müşteridir. | 4 | Ben de öyle dedim! Sabahları kapısını çalıyorum. İçeri buyur ediyor, yani bağırıyor. | iz=musteri
- Ahıra indir. | 0 | İndirdim. Merdiveni benden hızlı çıktı, kapıyı kapattı. İçeriden. | iz=ahir
# 2 | 0 | bek=7 son odul=mal:yun:3,para:30
> Sahibi döndü! “Keçimi unuttum” demedi. “Odamı niye keçiye verdiniz” dedi. Meğer keçi onun değilmiş! Pazardan kaçmış, açık pencereden girmiş. Üç aydır başkasının parasıyla kalıyor.
>?musteri Ben üç ay kapı çaldım, hayırlı sabahlar dedim keçiye.
- Keçi ne oldu? | 4 | Adamla anlaştılar. Aynı odada kalıyorlar. Tiftiğinin yarısı ona, yarısı bana. Keçi de kirasını ödeyen ilk hayvan oldu.
@h_konya | Çorbanın sırrı | kim=h:konya
= Ova dümdüzdür, misafiri üç gün önceden görürsün. Yine de çorbayı yetiştiremeyiz.
# 1 | 0 |
> Üç şehirden çorbamın sırrını sormaya geliyorlar. “Babamdan kaldı” diyorum, göz kırpıyorum. Sır yok! Su, mercimek, soğan. Yirmi yıldır göz kırpıyorum, gözüm seğiriyor artık.
- Söyle, rahatla. | 3 | “Sırrı yok” desem inanmazlar. Dedim bir kere! “Demek çok büyük sır” dediler. | iz=soyle
- O zaman gerçekten bir sır bul. | 4 | Sır... Çorbaya ne konur ki kimse bilmesin? (Tencereye uzun uzun baktı.) Bir gece düşüneceğim. | iz=bul
# 2 | 0 | bek=6 son odul=mal:sogan:4,bec:hitabet:15
>?soyle Sırrı buldular benim yerime! Bir aşçı üç gün oturdu izledi, “kepçeyi sağa değil sola çeviriyor” dedi. Solağım ben! Şimdi üç şehir sola çeviriyor.
>?bul Buldum. Çorbayı verirken adını soruyorum müşteriye. O kadar. Şimdi “dünkünden bile güzel” diyorlar. Aynı çorba!
- Gözün nasıl? | 4 | Seğirmiyor. Ama göz kırpmayınca çorba soğuk geliyormuş, biri şikâyet etti.
@h_halep | Islanan borç defteri | kim=h:halep
= Çarşının üstü kapalıdır, güneş girmez, laf girer. İpeği, sabunu, bir de dedikodusu ünlüdür.
# 1 | 0 |
~ Hancı bir ipe sayfa sayfa defter asmış, kurutuyor. Yazıların hepsi akmış.
> Çatı aktı, borç defteri gitti. Altmış kişinin borcu. Kim ne kadar, bilmiyorum. Bütün mahalle duydu. Kimse gelmiyor, utanıyorlar mı, seviniyorlar mı?
- Kapıya yaz: “Herkes kendi borcunu bilir.” | 4 | Altmış kişiye güvenmek... Babam mezarında döner. Dönsün, o da borçluydu. | iz=guven
- Aklında kalanı iste. | 1 | Aklımda üç kişi var, üçünü de sevmem. O yüzden aklımda. Adil olmaz bu. Kapıya yazacağım. | iz=guven
- Borçları sil. | 3 | Silinmiş zaten! Ama ben silersem başka, yağmur silerse başka. Sileceğim. | iz=sil
# 2 | 0 | bek=7 son odul=para:90,bec:ticaret:15
>?guven Geldiler. Tek tek. Topladım, defterdekinden fazla çıktı! Ya unuttuklarını da ödediler, ya biri çok utanmış. Bir de pusula var: “Bunu babam borçluydu.”
>?sil “Sildim” dedim, bütün mahalle sustu. Ertesi sabah kapıda bir sepet: ekmek, peynir, bir horoz. Horoz yaşıyor. Altmış sepetten sonra saymayı bıraktım.
- Yeni defter aldın mı? | 4 | Aldım. İlk sayfaya “yağmura teşekkür” yazdım. İkinci sayfaya senin çorbanı. Şaka! Yarısı şaka.
@h_budin | Duvardaki hayalet | kim=h:budin
= Tuna geniştir, iki yakası da küskün akrabadır. Köprüyü yazın kurarız, kışın buz kurar.
# 1 | 0 |
> Benden önceki hancının hayaleti var burada. Geceleri duvarda dolaşıyor, bir şey sürüklüyor. Karım ona yemek bırakıyor. Sabah tabak boş!
- Hayalet yemek yemez. | 3 | Ben de öyle dedim, karım “sen hiç aç kaldın mı ölüyken” dedi. Cevap veremedim. | iz=bak
- Duvarı aç, bakalım. | 4 | Ya kızarsa? ... Sen de yanımda dur. Kızarsa ikimize kızsın. | iz=bak
- Yemeğe devam edin. | 3 | Dün peynir istedi galiba. Tabağı itmiş. | iz=yemek
# 2 | 0 | bek=4 son odul=para:80
>?bak Duvarı açtık. Koca bir sıçan ailesi! Yuvaları da eski bir kese akçe. Önceki hancı duvara saklamış, sıçanlar üstünde büyümüş.
>?yemek Kızım tabağı ipe bağladı, ip duvarın içine gitti. Çektik: sıçan! Peşinden bir kese akçe geldi, yuva yapmış üstüne. Önceki hancının.
- Parayı ne yaptın? | 4 | Yarısı dul karısına gitti. Yarısının bir parçası sana, duvarı açtıran sensin. Sıçanlara peynir devam.
- Karın ne dedi? | 3 | “Demek beni duymuş, parayı yolladı” dedi. İnanıyor hâlâ. Ben de biraz.
@h_venedik | Su basan kat | kim=h:venedik
= Şehir yavaş yavaş batar, biz yavaş yavaş kira artırırız. Yarışı şimdilik biz kazanıyoruz.
# 1 | 0 |
~ Alt kattaki sandalyeler suyun içinde. Hancı ayağında uzun çizmeyle servis yapıyor.
> Ayda üç kere su basar. Müşteri çizmeyi görür, kaçar. Çeşme sokağındaki Paolo’nun hanı kuru. Onun şarabı sirke, ama ayağın ıslanmaz. Ne yapayım?
- Masaları suya göre yap, yüzsünler. | 4 | Yüzen masa! (Bir fıçının üstüne tahta koydu, suya itti. Masa yavaşça mutfağa gitti.) Bunu biraz çalışmam lazım. | iz=yuz
- Paolo’yla ortak ol. | 3 | Paolo’nun ayakları, benim şarabım... Yirmi yıldır konuşmuyoruz. Su mu barıştıracak bizi? | iz=ortak
# 2 | 0 | bek=6 son sonra=h_zara odul=para:70,bec:ticaret:10
>?yuz Yüzen masalar tuttu! Müşteri oturuyor, akıntı onu komşu masaya götürüyor, tanışıyorlar. İki nişan oldu şimdiden. Biri mutfak kapısına çarpıp.
>?ortak Paolo “şarabını getir” dedi. Ben fıçıyı suya bıraktım, kanaldan kendi gitti kapısına. O gün bugün kuru günde bende, ıslak günde onda oturuyorlar.
- Dükkânlarınız şenlenmiş. | 3 | Şehir batıyor, biz gülüyoruz. Venedikli dediğin budur.
> Zara’ya geçersen Nikola’ya uğra. Tezgâhının altında on dört yüzük varmış. Düğüncü değil, hancı.
- Uğrarım. | 3 | Çizmeyi geri ver çıkarken.
@h_zara | On dört yüzük | kim=h:zara
= Kayalık, rüzgâr, bir de kaptanlar. Kayalar yalan söylemez, ötekilerine güvenme.
# 1 | 0 |
~ Hancı küçük bir kutu açtı. İçinde on dört yüzük var, her birine bir ip bağlı, ipte bir ad.
> Denizci sefere çıkarken bırakır. “Dönünce isterim, dönmezsem ona ver” der. Kimi dönmez. Bu sonuncusu, altı yıllık. Kız hâlâ sormadı, ben de vermedim. Veremedim.
- Ver. Bilmek beklemekten iyidir. | 4 | Beklerken güzel bir yüzü var. Verince ne olur o yüze? ... Haklısın ama. Haklı olman hoşuma gitmedi. | iz=ver
- O sorana kadar bekle. | 3 | Belki o da benim söylememi bekliyordur. İki korkak, bir kutu. | iz=bekle
# 2 | 0 | bek=6 son odul=para:40,bec:hitabet:20
>?ver Verdim. Yüzüğe baktı, “biliyordum” dedi, “her ay gelip senin yüzüne bakıyordum, sen gözünü kaçırınca anlıyordum.” Altı yıl gözümü kaçırmışım.
>?bekle Dün kendi geldi. “Kutuyu aç” dedi. Açtım. Kendi yüzüğünü değil, bütün iplere baktı. “Hepsine sen söyle” dedi, “gözünü kaçırmadan.” Üçüne gittik birlikte.
- Şimdi kutu ne durumda? | 4 | On bir yüzük. Kız yardım ediyor, ipleri o yeniliyor. “Denizciler dönüyor bazen” dedi. Dün biri döndü.
@h_kandiye | Boşalmayan testi | kim=h:kandiye
= Ada halkı önce şüphelenir, sonra sofraya oturtur, sonra kaldıramazsın sofradan.
# 1 | 0 |
> Şu testi üç aydır boşalmıyor. Akşam boş bırakırım, sabah dolu, en iyisinden şarap. Mucize dediler, papaz geldi, tattı, yine geldi, yine tattı. Dört kere.
- Gece kim giriyor buraya? | 4 | Kapı kilitli. Anahtar bende, bir de... komşu Stelios’ta. Karısı hastayken vermiştim, bir şey lazım olursa diye. | iz=komsu
- Mucizeyse karıştırma. | 3 | Karıştırmıyorum, içiyorum. Ama mucizenin tadı Stelios’un bağına benziyor. | iz=ic
# 2 | 0 | bek=4 son odul=mal:sarap:2,bec:hitabet:10
>?komsu Gece saklandım. Stelios geldi, testiyi doldurdu, tezgâhı da sildi! “Karımın son kışında çorba taşımıştın, unuttun mu” dedi. Unutmuşum. Kırk gün taşımışım.
>?ic Bir sabah testinin yanında önlük unutmuş mucize. Stelios’un! Karısının hastalığında çorba taşımıştım, onun karşılığıymış. “Söylesen almazdın” dedi. Almazdım.
- Ne yaptın sonra? | 4 | Hiç. Ertesi gece kapısına bir tencere çorba bıraktım. Dün gece o testi, ben tencere. Karanlıkta çarpıştık.
- Papaza söyledin mi? | 4 | Söylemedim. O hâlâ her çarşamba mucizeyi denetlemeye geliyor.
@h_viyana | Duvardaki gülle | kim=h:viyana
= Şehrin surları kalın, kreması daha kalındır. Kuşatmayı bir kere gördük, faturasını hâlâ öderiz.
# 1 | 0 |
~ Duvara saplanmış taş bir gülle var. Üstüne bir bardak konmuş, etrafına çerçeve çizilmiş.
> Kuşatmadan kaldı. O gece babam burada oturuyordu. Gülle girdi, bardağı kırmadı, babamı da. “Atan ya çok kötü nişancıydı, ya çok iyi” derdi. Hangisi, merakla öldü.
- Atanı bulmak zor. | 2 | Topçular yaşlanmıştır. Ama gülünün üstünde bir işaret var, bak: küçük bir lale kazınmış.
- İstanbul’da sorabilirim. | 4 | Lale çizen bir topçu! Hüseyin’in hanına çok asker gelir. Sorar mısın? “Kızgın değiliz” de. Bardak sağlam. | iz=yol
# 2 | 0 | yer=h:istanbul
~ Hüseyin laleyi duyunca durdu. Köşede uyuklayan yaşlı bir adamı gösterdi.
> Deli Topçu Veli. Her güllesine lale kazırdı, “gittiği yere güzel gitsin” diye. Uyandırayım mı?
- Uyandır. Viyana’da bardağı kırmamış, söyle. | 4 | ~ İhtiyar dinledi, ağzı açık kaldı. “Pencerede ışık gördüm” dedi. “Çocuk var sandım. Namluyu bir parmak kaldırdım.” | iz=parmak
# 3 | 0 | bek=5 son odul=para:80,bec:taktik:10
>?parmak Bir parmak mı kaldırmış? (Duvara yaslandı.) O gece pencerede ben vardım. Dört yaşındaydım. Işığı ben tutuyordum.
>?gec Bulamadın demek. Olsun. Geçen ay bir tüccar anlattı, lale kazıyan bir topçu varmış, yaşlı. Işık görünce namluyu kaldırırmış.
- Bardak hâlâ sağlam. | 4 | Dolduruyorum. Birini ona yolla, gülleye benzemesin yalnız. (Çerçevenin altına yazdı: “Bir parmak.”)
@h_prag | Yedi numaranın ışığı | kim=h:prag
= Köprüde dilenci, kulede saat, bodrumda simyacı. Üçü de altın bekler.
# 1 | 0 |
> Yedi numarada bir simyacı kalıyor. Sekiz aydır kira yerine kurşun veriyor. “Yakında altın olacak” diyor. Bodrumda bir arşın kurşun var, yakında bekliyorum.
- Ya olursa? | 3 | O “ya olursa” yüzünden sekiz ay oldu zaten. Karım “ya olmazsa” diyor, onun sesi daha yüksek. | iz=bekle
- Kurşunu sat. | 4 | Sat... Kurşun kurşun olarak da satılır mı? (Bir an hiç düşünmediği belli oldu.) Çatıcılar! Çatıcılar alır! | iz=sat
# 2 | 0 | bek=6 son odul=para:90,bec:ticaret:15
>?sat Çatıcı bütün kurşunu aldı. Altından iyi para etti! Simyacıya “oldu” dedim, “kurşun altına döndü.” Adam ağladı. Sonra “tarifi neydi” diye sordu. “Çatıcı” dedim.
>?bekle Yağmurda çatım aktı, çatıcı kurşun istedi, pahalı. “Bodrumda var” dedim. Artanı da o aldı. Simyacı sekiz aylık kirasını bir öğlen ödedi, farkında bile değil.
- Simyacı ne yapıyor şimdi? | 4 | Çatıcıya çırak oldu. “Işığı oradan daha iyi görüyorum” diyor. İlk defa yıldızlara tavandan değil, çatıdan bakıyor.
@h_nurnberg | Kırık oyuncak hastanesi | kim=h:nurnberg
= Saat, pusula, oyuncak. Her şeyin içi görünür burada. İnsanların içi hariç, ona biraz zaman ver.
# 1 | 0 |
~ Tezgâhta içki değil, bacağı kopuk tahta bir at duruyor. Hancı ona sargı sarıyor.
> Bir çocuk bıraktı, “iyileşince alırım” dedi. Ben hancıyım! Ama çocuk ağlıyordu. Ertesi gün üç çocuk daha geldi. Bak, bekleme odası var. (Rafta sıra sıra kırık oyuncak.)
- Oyuncakçıya yolla. | 1 | Oyuncakçı “yenisini alın” diyor. Çocuk yenisini istemiyor, bunu istiyor. | iz=kendi
- Yatak sayısını artır. | 4 | (Ciddi ciddi rafa baktı.) Bir raf daha. Ağır yaralılar alta. Vaktin var mı, şu ayının kolunu tutsana. | iz=kendi
# 2 | 0 | bek=5 son odul=para:50,bec:hitabet:10
> Oyuncakçılar loncası şikâyet etti: “Hancı oyuncak tamir edemez.” Yargıcın önüne çıktım. Yargıç dinledi, koynundan kulağı kopuk bir tavşan çıkardı. “Vaktin olur mu” dedi.
- Davayı kazandın mı? | 4 | “Burası han değil, hastane” diye karar verdi. Lonca hastaneye karışamazmış. Şimdi iki oyuncakçı perşembeleri yardıma geliyor.
- Tahta at iyileşti mi? | 4 | Taburcu oldu. Biraz topallıyor. Çocuk “savaştan döndü” diyor, daha çok seviyor.
@h_moskova | İsimli kaşıklar | kim=h:moskova
= Kış altı ay, kalan altı ay kışa hazırlık. Ama içerisi sıcaktır, bak, buğudan duvar görünmez.
# 1 | 0 |
~ Duvarda yüzlerce tahta kaşık asılı, her birinin sapında bir ad.
> Her müşterinin kaşığı var. Gelince alır, gidince asar. Şu yüz kırk ikisi seferde. Kaşığı duran adam dönecek demektir. Dün biri sordu: “Kaç tanesi dönmedi?” Hiç saymamıştım.
- Say. Bilmek lazım. | 3 | Sayacağım. Ama bu gece değil. Bu gece kaşık yıkayacağım. | iz=say
- Dönmeyenin kaşığıyla başkası yemesin. | 4 | Yemesin. Doğru. Ama duvarda da kurumasın... Ayda bir gün, onların kaşığıyla çorba dağıtsak? Kapıda. Aç olana. | iz=dagit
# 2 | 0 | bek=7 son sonra=h_yaroslavl odul=para:50,bec:siyaset:10
>?say Otuz bir. Otuz bir kaşığı ayrı bir çiviye astım. Ertesi gün biri kapıdan girdi, duvara baktı, kendi kaşığını otuz birin arasında buldu. “Ben öldüm mü” dedi. Otuz.
>?dagit İlk çorbayı Ivan’ın kaşığıyla bir dilenci içti. Bitirince kaşığı sordu, anlattım. “Ona teşekkür ederim” dedi, kaşığı öptü, astı. Şimdi her ay bütün sokak geliyor.
- Güzel bir duvar bu. | 4 | Sana da bir tane oydum. {ben}. Dönersen çorba var, dönmezsen de var, onu söylüyorum yalnız.
> Yaroslavl’a giden bir kaşık var burada. Fedot’un. Yirmi yıldır asılı, “bir gün gelirim” demişti. Götürsene, belki unutmuştur.
- Götürürüm. | 4 | Çorbasız kaşık hafiftir. Düşürme. | iz=z_kasik
@h_yaroslavl | Hiç gitmeyen ulakçı | kim=h:yaroslavl
= Burası yolun ortasıdır. Herkes geçer. Durana “hasta mısın” diye sorarız.
# 1 | 0 |
>?z_kasik Kaşığım! Pyotr hâlâ saklıyor mu bunu? (Kaşığı aldı, cebine koydu, çıkardı, yine koydu.)
> Otuz yıldır ulaklara at değiştiririm. Hepsi bir yere gidiyor. Ben en uzak ahırın arkasına gittim. Moskova üç gün. “Yarın giderim” diyorum, yarın hep bir ulak geliyor.
- Bugün git. Ata ben bakarım. | 4 | Bugün mü? Sen mi? (Çizmelerine baktı, sonra yola.) Boz kısrak yulafı ıslak sever. Kapı gıcırdar, korkma. ... Gidiyorum. Gidiyor muyum? | iz=git
- Burada olman iyi, herkes sana güveniyor. | 3 | Güveniyorlar. Otuz yıl güvenilir olmak iyi. Bazen gece uyanıp “bir gün de güvenilmez olsam” diyorum. | iz=kal
# 2 | 0 | bek=8 son sonra=h_vologda odul=para:60
>?git Gittim! Moskova’yı gördüm. Büyük, gürültülü, çorbası güzel. İki gün durdum, sıkıldım, atları özledim. Ama şimdi ulaklara “orada şu sokağı biliyor musun” diyorum. Bilmiyorlar! Ben biliyorum!
>?kal Gitmedim. Ama bir ulak bana Moskova’dan bir avuç kar getirmiş, erimiş tabii. Su. İçtim. “Kar üç gün dayanmadı, sen otuz yıl dayandın” dedi. Güldük.
- Bir dahaki yolculuk nereye? | 4 | Vologda! Yermolay’a. O da bir ses arıyormuş, yazmış. Sen önden git, haber ver, ben belki gelirim. Gelirim.
@h_vologda | Kışın gelen ses | kim=h:vologda
= Kuzeyin kapısı burası. Ötesinde ağaç, ondan ötede ağaç, ondan ötede ne var bilen dönmedi.
# 1 | 0 |
> Dinle. Duydun mu? Kışın en soğuk gecesinde, bir “gonk” sesi. Kapıyı açarım, kimse yok. Dokuz kıştır. Köpek havlamıyor, karşılıyor, kuyruk sallıyor.
- Köpeğin peşinden git. | 4 | Köpek kapıda durup göle bakıyor. Göle hiç gitmedim gece. ... Fenerin var mı? | iz=gol
- Soğukta tahta ses çıkarır. | 1 | Tahta “çat” der. Bu “gonk.” Kırk yıllık hancıyım, tahtanın sesini bilirim. | iz=gol
# 2 | 0 | bek=5 son odul=mal:kurk:1,para:30
> Buzmuş. Göl donarken büyüyor, büyüdükçe çınlıyor, koca bir çan gibi. Ama bak: buzun kenarında bir kulübe vardı, içinde yaşlı bir balıkçı kadın. O da kapısını açmış, “kim o” diye bana bakıyordu. O da dokuz kıştır.
- Demek ikiniz de aynı sese çıkıyormuşsunuz. | 4 | Dokuz yıl, aynı gece, iki kapı. Köpek biliyormuş, beni oraya çağırıyormuş. Bu kış birlikte dinliyoruz. O balık getiriyor.
- Adı neymiş? | 4 | Matryona. Çorbamı tuzlu buldu. Haklı.
@h_novgorod | Buz satan hancı | kim=h:novgorod
= Eskiden kendi kendimizi yönetirdik, çanımız vardı. Çanı aldılar. Şimdi yalnız kulağımız çınlıyor.
# 1 | 0 |
> Bodrumda buz saklıyorum, yazın satarım. Dün müşterinin biri buzun içinde bir şey gördü. Eridikçe çıkıyor. Küçük, kırmızı. Yarına kadar belli olur. Herkes bahse girdi.
- Ben balık diyorum. | 3 | Kırmızı balık? Bizim nehirde? Yazıyorum: balık. Bire üç veriyorum. | iz=balik
- Bir mektup mührü. | 3 | Mühür! Güzel. Semyon da “kiraz” dedi. Semyon benim. | iz=muhur
# 2 | 0 | bek=2 son odul=para:60
> Çocuk eldiveniymiş! Kırmızı, örgü, küçücük. Kimse bilemedi. Kapıya astım. Bir kadın durdu, baktı, “bu benimdi” dedi. Kırk yaşında kadın! Nehirde kaybettiğinde altı yaşındaymış.
- Otuz dört yıl mı? | 4 | Buz unutmuyor demek. Eldiveni eline geçirmeye çalıştı, iki parmağı girdi. Güldü, bütün han güldü.
>?balik Bahsi kimse kazanmadı, ortaya kalan parayı bölüştürdüm, al payını.
>?muhur Bahis boşa çıktı, parayı bölüştürdük. Senin payın bu. Mühür güzel fikirdi ama.
- Buzda başka ne var? | 3 | Bakmıyorum artık. Bakarsam satamam, açamam, saklarım. Zaten saklıyorum.
@h_smolensk | İki kişilik kürk | kim=h:smolensk
= Sınır burası. Bir yıl onların, bir yıl bizim. Sobam hiç taraf değiştirmedi, onunla övünürüm.
# 1 | 0 |
> İki tüccar bir kürk aldı, ortak. Biri bu taraftan, biri öteki. Kış geldi, kürk bir tane. Üç gündür masada oturuyorlar, “sen giy” “yok sen giy.” Ben üşüdüm onları seyrederken.
- Ortadan kes. | -1 | Kürk ölür, ikisi de yarım üşür. Ama teklif edeceğim, yüzlerini görmek için. | iz=kes
- Sırayla, biri giysin öteki burada beklesin. | 4 | Bekleyen bende kalır, yer, içer... (Yüzü aydınlandı.) Çok adil bir fikir! Çok! | iz=sira
# 2 | 0 | bek=6 son odul=para:70,mal:peynir:2
>?kes “Keselim” deyince ikisi birden kürke sarıldı. O kadar sarıldılar ki ikisi de sığdı içine. Öyle gittiler. İki baş, dört ayak. Köpekler hâlâ havlıyor.
>?sira Bir hafta sürdü, güzel para kazandım. Sonra ikisi de gelmez oldu. Baktım, kapıda bir kürk asılı, not: “Hancı üşüyordu.” Yaa. Ben. Üç gün onlara bakarken.
- Kürk şimdi nerede? | 4 | Yolda biri üşürse alıyor, sonraki handa bırakıyor. Üç handır geziyor. Kaybolmadı daha.
@h_bahcesaray | Çeşmenin saydığı | kim=h:bahcesaray
= Hanın bahçesinde su hiç durmaz. Misafir de öyle. İkisi de ses çıkarır, birini daha çok severim.
# 1 | 0 |
> Avludaki çeşme damlar: tıp, tıp. Usta “tamir edeyim” dedi. Kör bir ihtiyar oturur orada, damlaları sayar. Dokuz yıldır. Dün sayı sordum: “Seksen üç milyon” dedi, durmadan. Tamir ettirsem ne olur ona?
- Sorsana, kaça kadar sayacakmış. | 4 | Sordum. “Bilmem, daha kimse durdurmadı” dedi. ... Beni mi bekliyor durdurayım diye? | iz=sor
- Tamir ettirme. | 4 | Ettirmem. Usta kızdı, “bozuk” dedi. “Sayılıyor” dedim. | iz=birak
# 2 | 0 | bek=6 son odul=para:40,bec:hitabet:15
>?sor “Yeter, yüz milyonda dur” dedim. Güldü. “İyi, bir sonu olsun” dedi. O gün bugündür daha yavaş sayıyor, bitmesin diye.
>?birak Çeşme bir gece kendi kendine sustu. İhtiyar uyandı, bütün avlu uyandı. Herkes bir kova alıp geldi, damlattı. Sabaha kadar, sırayla. Sayı hiç aksamadı.
- Kaça geldi? | 4 | Söylemiyor. “Senin ayak seslerin de içinde” dedi bana. Dokuz yıldır beni de sayıyormuş.
@h_orkapi | Rüzgâra asılan kapı | kim=h:orkapi
= Bir yanı deniz, bir yanı deniz, ortası rüzgâr. Şapkanı bağla. Bağladın mı? Yine de tut.
# 1 | 0 |
> Kapıyı her gece rüzgâr alıyor. Yedi kapı oldu. Sabah kalkıyorum, kapı yok. Bozkırda bir yerde yedi kapım var. Belki biri ev yapmıştır.
- Kapı takma, deri as. | 4 | Deri! Rüzgâr gelsin, geçsin. Kapıya kızıyormuş demek, bana değil. | iz=deri
- Kapıları bulalım. | 3 | Bozkıra çıkıp kapı aramak... “Ne arıyorsun?” “Kapı.” “Çal o zaman.” (Kendi şakasına uzun güldü.) | iz=ara
# 2 | 0 | bek=5 son odul=mal:deri:3,para:30
>?deri Deri tuttu! Rüzgâr girip çıkıyor, müşteri de. Yalnız biri fazla girdi: bir deve. Üç gün kaldı. Parasını sahibi verdi, memnun kalmış deve.
>?ara Buldum! Yarım gün ötede yedi kapı, yan yana dikilmiş, bir çoban ailesi. Yedi kapılı bir ev! Duvarı yok daha. “Rüzgâr yolladı, biz tamamlarız” dediler.
- Şimdi rahat uyuyorsun. | 3 | Uyuyorum. Rüzgâr da. Bazen kapıyı özler gibi iki kere vuruyor.
@h_tebriz | Şairlerin hesabı | kim=h:tebriz
= Bahçesi halı gibi, halısı bahçe gibi. Hangisine bastığına dikkat et, ikisi de pahalıdır.
# 1 | 0 |
> Şairler hesabı şiirle öder burada. Âdet kötü başladı, ben başlattım. Bir beyit bir kebap. Şimdi kırk şair her akşam geliyor. Kebap bitti, beyit çok. Beyit yenmiyor.
- Kötü şiire kebap yok, de. | 4 | Kim karar verecek? Ben mi? ... Aşçı! Aşçım hiç şiir sevmez. Onu güldüren ya da ağlatan yer! | iz=asci
- Şiirleri sat. | 4 | Kime? Âşıklara! Her gece kapıda üç genç dolaşıyor, dili tutulmuş! Bir beyit bir akçe... Rıza, sen dâhisin! Yani sen dâhisin. | iz=sat
# 2 | 0 | bek=6 son odul=para:80,bec:hitabet:15
>?asci İlk gece kırk şair okudu, aşçı soğan doğruyordu, ağladı. Hepsi yedi! Ertesi gün soğanı yasakladım. Bir kişi yiyebildi. O da şair değildi, annesini anlatmıştı.
>?sat Yirmi beyit sattım, dört nişan oldu. İkisi aynı beyitle! Kızlar kuzenmiş, karşılaştırmışlar. Şimdi her beytin altında sıra numarası var.
- Şairler memnun mu? | 4 | Şair memnun olmaz. Ama tokken daha güzel şikâyet ediyorlar.
@h_kazvin | Taht odası pazarlığı | kim=h:kazvin
= Şehir büyür, bahçeler küçülür. Üzümü tatlıdır, dili daha tatlı, ikisi de mayalanır.
# 1 | 0 |
> En büyük odama eskiden bir han yattı diye “taht odası” dedik. Şimdi iki tüccar onun için kavga ediyor, fiyat on katına çıktı. Aslında o han aşağıda yatmış, bu oda soğan ambarıydı.
- Söyle onlara. | 3 | Söylesem ikisi de gider. Söylemesem birinin rüyasına soğan girecek. | iz=soyle
- Kavga ettikleri şey oda değil. | 4 | Değil mi? ... Biri kazansın istiyorlar yalnız. Soğan ambarını da fark etmezler, birbirine bakıyorlar. | iz=izle
# 2 | 0 | bek=4 son odul=mal:sogan:3,para:80
>?soyle Söyledim. Bir sessizlik, sonra “soğan ambarını ben tutarım!” diye bağırdı biri. Öteki iki kat verdi! İnsan soğan için de kavga edermiş meğer.
>?izle Üç gün sonra ikisi de yoruldu, odayı kimse tutmadı. Oraya gece bekçisini yatırdım. “Taht odasında yatıyorum” diye herkese anlatıyor, işine daha sıkı sarıldı.
- Eski han bir şey dedi mi hiç? | 3 | Dedi. “Yastık sertti” dedi. O zamandan beri yastığı da teşhir ediyoruz.
@h_isfahan | Köprünün altındaki koro | kim=h:isfahan
= Köprünün altında konuş, öbür ayakta biri duyar. O yüzden burada sır tutulmaz, sır tutturulur.
# 1 | 0 |
> Her akşam köprünün altında şarkı söylerler. Dün gece ses azaldı. Bas sesli Kerim gelmiyor. Nerede diye soran yok, herkes başkası sorar sanıyor. Ben de dün öyle sandım.
- Bu akşam gidip soralım. | 4 | Evi arka sokakta. Bir tabak pilav alayım yanıma, soru pilavsız ağır oluyor. | iz=git
- Akşam altına geç, onun yerine söyle. | 3 | Ben mi? Sesim testi gibi. ... Duyarsa kızar, kızarsa gelir. Bu olabilir. | iz=soyle
# 2 | 0 | bek=4 son odul=para:40,bec:hitabet:20
>?git Kerim’in sesi kısılmış, tamamen. Utanmış. “Sesim yoksa ne işim var orada” demiş. Pilavı yedi, akşam geldi, sustu, elini duvara vurdu. Ritim! Koro hiç bu kadar düzgün söylemedi.
>?soyle Söyledim. İkinci dizede arka sokaktan bir pencere açıldı, biri terliğini attı. Kerim! Sesi yokmuş, terliği varmış. Geldi, ritim tutuyor şimdi.
- Köprünün altına ben de gelirim. | 4 | Gel. Sesin kötüyse sağ ayağın orada dur, orası affediyor.
@h_kahire | Kedilerin mahkemesi | kim=h:kahire
= Nil bir sever, bir taşar. Biz de öyleyiz. Pazarda sevdiğin adam akşam sana bağırır.
# 1 | 0 |
~ Hanın avlusunda yirmi kadar kedi yarım daire oturmuş. Ortada büyük, tek gözlü bir kedi var.
> Kadı deriz ona. Çarşıda kavga eden iki kişi gelir, davasını anlatır. Kadı kimin kucağına giderse o haklı. Bir haftadır kimseye gitmiyor. Yedi dava birikti!
- İkisi de haksızdır belki. | 4 | Yedi davanın yedisinde mi? (Düşündü.) Yedi davanın yedisini de biliyorum. Evet. Evet, olabilir. | iz=haksiz
- Kedi hastadır. | 3 | Hasta mı? Kadı! (Kucağına aldı, kedi kaçtı, sonra senin ayağına oturdu.) Bak, sana hüküm verdi. Ne davan var senin? | iz=hasta
# 2 | 0 | bek=5 son odul=mal:pamuk:2,para:50
>?haksiz Yedi davalıya “Kadı ikinizi de haksız buldu” dedim. Bir an baktılar birbirine, sonra ikisi birden bana kızdı! Beraber! Barışmış oldular. Yedisi de.
>?hasta Hasta değilmiş, doğurmuş! Kadı hanımmış! Dört yavru, dört kadı. Şimdi çarşıda itiraz hakkı var, bir yavruya soruyorsun.
- Adalet yerini bulmuş. | 4 | Yerini bulmadı, minderimi buldu. Üç gündür ayakta oturuyorum.
@h_sam | Yazılmayan misafir | kim=h:sam
= Dünyanın en eski şehri deriz. Başkaları da öyle der. Kavga etmeyiz, bekleriz, onlar yıkılır.
# 1 | 0 |
> Defterime her misafiri yazarım. Dün bir adam “beni yazma” dedi. Parasını verdi, kibar, sessiz. Yazmadım. Gece uyuyamadım. Yazılmayan adam kalmış mı oluyor bende?
- Sor, neden istemedi. | 4 | Sordum sabah. “Nereye gitsem yazıyorlar, bir gece hiçbir yerde olmak istedim” dedi. | iz=sor
- Boş bir satır bırak. | 4 | Boş satır. Dolu gibi ama. (Defteri açtı, bir satır atladı, üstüne kum serpti.) Oldu bu. Nefes alıyor sayfa. | iz=bos
# 2 | 0 | bek=6 son odul=para:50,bec:siyaset:10
>?sor Muhafızlar geldi, birini arıyorlarmış. Defteri verdim. “Yok” dediler, gittiler. Yalan söylemedim. Kim olduğunu ben de bilmiyorum. Kapıya bir teşekkür bırakmış: tek gül, yazısız.
>?bos Muhafızlar deftere baktı, boş satırı sordu. “Kalem kaymış” dedim. Bir tanesi satıra uzun uzun baktı, defteri kapattı. “Bizde de olur” dedi.
- Kötü biri olabilir. | 1 | Olabilir. İyi biri de olabilir. Bir gece borçluydum, verdim, bitti.
- Beni de yaz. | 4 | {ben}. Yazdım. Altındaki satırı da boş bıraktım, belki bir gün lazım olur.
@h_kudus | Aynı masadaki üç dua | kim=h:kudus
= Üç kere kutsal, dört kere kavgalı. Yemeğe oturunca hepsi aynı ekmeği böler, bunu gör, yeter.
# 1 | 0 |
> Dün akşam tek masa kaldı, üç hacı geldi, üçü ayrı yoldan. Yemekten önce üçü de dua etti, üç dilde, aynı anda. Bitirdiklerinde birbirlerine baktılar. Çorba soğudu, kimse kaşığı almıyor.
- Neden? | 3 | Kim önce başlasın diye. Kibarlıktan! Üçü de “buyur” diyor. Çorba buz. Dur, yine ısıtayım. | iz=isit
- Kaşığı sen al. | 4 | Ben mi? Hancı misafirin çorbasına... (Güldü.) Daldırdım kaşığı! Üçünün de tabağına! “Tuzu eksik” dedim! | iz=aldi
- Çorbayı yeniden ısıt. | 3 | Isıttım. İki kere. Üçüncüde aşçı “artık bu başka bir yemek” dedi. | iz=isit
# 2 | 0 | bek=5 son odul=para:50,bec:hitabet:15
>?aldi Üçü birden bana kaşık uzattı, “asıl sen buyur” diye. Dört kişi yedik. Şimdi her yıl aynı gün geliyorlar. “Tuzcu nerede” diye beni soruyorlar.
>?isit O soğuk çorbayı içtiler sonunda, aynı anda, sayarak: bir, iki, üç! Sofradan dost kalktılar. Yemeğin adı kaldı: Üç Kere Isınmış. Listede en pahalısı.
- Senin duan ne? | 4 | Benimki kısa: “Tencere yetsin.” Şimdiye kadar yetti.
@h_bagdat | Nehirden gelen masal | kim=h:bagdat
= Bir zamanlar dünyanın ortasıydı. Şimdi de ortası, ama dünya biraz kaymış.
# 1 | 0 |
> Nehrin öbür kıyısında bir masalcı var, her gece ses buraya gelir. Rüzgâr kesince cümle yarıda kalır. Dün gece “ve kız kapıyı açtı, karşısında...” dedi, rüzgâr döndü! Müşterilerim uyuyamıyor!
- Karşısında kim vardı sence? | 4 | Herkes başka şey diyor. Fırıncı “ejderha”, tüccar “borçlusu” diyor. Şimdi han ikiye bölündü! | iz=tahmin
- Kayıkla geçip sorayım. | 3 | Kendi kulağınla mı? Olmaz, bize de anlatacaksın! Kelimesi kelimesine! | iz=gec
# 2 | 0 | bek=3 son odul=para:40,bec:hitabet:20
>?tahmin Herkes kendi sonunu anlattı, sırayla. Sabah masalcı kayıkla geldi, “bu gece sizi dinledim” dedi, “rüzgâr ters esti. Borçlusu olsun, daha güzel.”
>?gec Geçtin, dinledin, geldin, anlattın: karşısında kendi annesi varmış, genç hâliyle. Fırıncı “ejderha daha iyiydi” dedi, ama gizlice gözünü sildi, gördüm.
- Masalcıyı hana al. | 4 | Teklif ettim. “Nehir olmasa kim merak eder” dedi. Haklı. Rüzgâra para vermeye başladım, yani pencereyi açık bırakıyorum.
@h_erzurum | Karda kalan kervan | kim=h:erzurum
= Sıcak bir şehirdir. Dışı değil, içi. Dışarısı seni öldürür, içerisi bırakmaz.
# 1 | 0 |
~ Hancı kapıda, elinde bir çan. Kar her şeyi örtmüş. Yarım dakikada bir çanı çalıyor.
> Geçitten bir kervan çıktı, dört gündür gelmedi. Kar göz açtırmıyor. Çanı duyarlarsa yönü bulurlar. İki gecedir çalıyorum, kolum tutmuyor.
- Ver, ben çalayım. | 4 | Al. Hızlı değil, yavaş. Hızlı çalarsan “yangın” derler, yavaş çalarsan “gel.” | iz=can
- Ateş yakalım tepeye. | 3 | Tipide ateş görünmez. Ama yakalım, donan ele görünür o. (Bir kucak odun aldı.) | iz=ates
# 2 | 0 | bek=2 son odul=para:70,mal:yun:2
>?can Şafakta geldiler! On bir deve, yedi adam. Önde küçük bir kız, “çana doğru yürü” diye diye getirmiş hepsini. Büyükler rüzgâr sanmış, kız “bu gel diyor” demiş.
>?ates Kervan ateşi görmemiş, ama duman kokusunu deve almış! Yular bırakmışlar, deve getirmiş. On bir deve, yedi adam, bir küçük kız. Hepsi sağ.
- Çanı bırak artık, uyu. | 4 | Uyudum. Rüyamda da çaldım. Kız bir çanak istedi, bir de çanı. İkisini de verdim. Yenisini alırım. Aldım.
- Her kış böyle mi? | 3 | Her kış. Bir kış ben o kervandaydım. O çanı o zaman başkası çaldı.
@h_trabzon | Yelken bezinden perde | kim=h:trabzon
= Yağmur yağar, durur, yağar. Arada bir şey unutmuş gibi bakar, yine yağar. Hamsi bunu sever, biz hamsiyi.
# 1 | 0 |
> Bir uşak geldi, on dört yaşında, “babam batmadı, gecikti” diyor. Dört yıldır. Her sabah iskelede. Dedim, uşağım, gel tezgâhta dur. Dedi, “ya gelir de beni bulamazsa?”
- Tezgâhı denize baksın diye çevir. | 4 | Tezgâhı mı? Koca tezgâh! ... Uşaklar! Tutun şu ucundan! | iz=cevir
- Babası gelmez, söyle ona. | -1 | Sen söyle. Ben söyleyemem. Bir şey daha var: batan geminin yelken bezini buldum, sandıkta duruyor. | iz=sakla
# 2 | 0 | bek=6 son odul=para:40,mal:balik:4
>?cevir Uşak artık içeride duruyor, denizi görüyor. Geçen gün müşteriye bardak verirken denize bakmayı unuttu. İlk defa. Fark etti, utandı. “Aferin” dedim, “sıra öteki martılarda.”
>?sakla Yelkeni gösterdim sonunda. Uzun baktı. “Perde yapalım” dedi. Yaptık. Rüzgâr esince şişiyor. “Bak, geldi” diyor, gülüyor. Ağlamıyor. Ben ağlıyorum arkada.
- Onu yanına al. | 4 | Aldım. Kapıya yazdık: “Laz Ömer ve Oğlu.” O yazdı. “Ve” harfi yamuk, düzelttirmem.
@h_kefe | Kaybolan müşteri sesi | kim=h:kefe
= Limanın bir ucu mal, bir ucu insan. Ben mal ucunda dururum, öteki uca bakınca uykum kaçar.
# 1 | 0 |
> On yıllık bir müşterim var, her bahar gelir, aynı masaya oturur, hep aynı şeyi anlatır: yılanla dövüşünü. Bu bahar geldi, oturdu, anlatmadı. Yılanı sordum. “Hangi yılan” dedi.
- Sen ona anlat. | 4 | Ben mi? On yıl dinledim, ezberimde. Yılan dört arşındı, sonra altı oldu, geçen yıl dokuz... Hangisini anlatayım? | iz=dokuz
- Belki uydurmuştu. | 1 | Uydurmuştu tabii! Kolunda diş izi yok, tavuk gagası var. Ama güzel uydurmuştu. Ben anlatacağım ona. | iz=dokuz
# 2 | 0 | bek=5 son odul=para:50,bec:hitabet:15
> Anlattım, dokuz arşınlıyla. Ağzı açık dinledi. “O adam ben miyim?” dedi. “Sensin” dedim. Dik oturdu. “On iki arşındı” dedi! On iki! Bütün masa alkışladı.
- Seneye yine unutursa? | 4 | Yine anlatırım. Bu sefer on beş arşından başlarım, pazarlık payı olsun.
- İyi arkadaşsın. | 3 | Arkadaş değilim, müşterisiyim. On yıldır ben onun müşterisiymişim meğer.
@h_amasya | Elma sırası | kim=h:amasya
= Nehir ortadan geçer, evler eğilip suya bakar. Elma kırmızı, halk beyefendi, rüzgâr dedikoducudur.
# 1 | 0 |
> Kapıya bir sepet elma koydum, “bir tane alın” yazdım. Her sabah sepet boş. Ama dün saydım: kırk elma koydum, sepette kırk bir çekirdek kabuğu vardı. Biri kendi elmasını getirip burada yemiş!
- Yalnız yemek istememiştir. | 4 | ... Demek öyle. Kapının önünde bir taş vardı, biri oturmuş. Ben de bir tabure koyayım oraya. | iz=tabure
- Kim o, yakala. | 0 | Yakalayıp ne diyeceğim? “Neden benim elmamı yemedin” mi? Yok. Yanına tabure koyacağım. | iz=tabure
# 2 | 0 | bek=5 son odul=mal:bal:2,para:30
> Tabureye bir ihtiyar oturuyor sabahları. Karşı yakadan geliyormuş, köprüyü geçip. “Evde elma var” dedi, “ama elma yiyen yok.” Şimdi dört tabure var. Sabahları elma dişleyen bir kalabalık, konuşmuyorlar bile.
- Sen de oturuyor musun? | 4 | Oturuyorum. Çorba yanıyor. Müşteri kızıyor. Sonra o da alıyor bir elma.
@h_roma | İki papalık yatak | kim=h:roma
= Her taşın altında bir taş daha var, onun altında bir imparator. Kuyu kazamazsın, imparator çıkar.
# 1 | 0 |
> Bodrumu genişletiyordum, kazma bir yere girdi: renkli küçük taşlar, yerde bir resim. Bir köpek! Altında yazı: “Köpekten sakın.” Bin yıllık! Haber verirsem hanı kapatırlar, vermezsem uyuyamam.
- Üstünü ört, sonra düşün. | 1 | Örttüm. Geceleri havlıyor sanki. Köpek örtülmekten hoşlanmıyor. | iz=ort
- Camla kapat, müşteri görsün. | 4 | “Köpekten sakın” yazan bir zemin, üstünde masalar... Müşteriler bayılır! Yetkili de müşteri olarak gelir, içer, unutur. | iz=goster
# 2 | 0 | bek=6 son sonra=h_floransa odul=para:80
>?goster Köpek ünlü oldu! Yetkili geldi, uzun uzun baktı. “Bunun üstünden yürünmez” dedi. Hanı kapatacak sandım. Ayakkabısını çıkardı, içeri yalınayak girdi. Şimdi herkes yalınayak. Ayaklar kokuyor, ama ne saygı!
>?ort Üçüncü gece dayanamadım, açtım. Yanında küçük bir ayak izi varmış, taşlar yaşken bir çocuk basmış. Bin yıldır orada. Kızım ayağını koydu, tam oturdu. Kapatamadım bir daha.
- Köpeğin adını ne koydun? | 4 | Cave. Yazıda öyle diyor, “Cave canem.” Kendini tanıtmış hayvan.
> Floransa’da Lorenzo’ya söyleme bunu, kıskanır. Yani söyle. Biraz büyüterek söyle.
- Kaç köpek diyeyim? | 4 | Üç! Ve bir fil!
@h_floransa | Bitmemiş duvar resmi | kim=h:floransa
= Her dükkânda bir ressam, her ressamda bir borç vardır. Duvarlarımız güzeldir, kasalarımız boş.
# 1 | 0 |
~ Duvarda büyük bir sofra resmi var. On iki kişi oturuyor, on ikincinin yüzü yalnız çizgi.
> Ressam borcuna karşılık yaptı, bütün müşterilerimi çizdi. On ikinci yere gelince parası çıktı, ödedi, gitti! Dürüst adam, Allah belasını versin. On yıldır herkes soruyor: o kim?
- Her gelene “sensin” de. | 4 | (Durdu, duvara baktı, sana baktı.) Otursana şuraya. Biraz sola. ... Sahiden sensin! | iz=sen
- Başka ressama bitirt. | 1 | Üç ressam geldi, üçü de “dokunulmaz buna” dedi. Çizgiye saygıları var, borca yok. Demek herkese “sensin” diyeceğim. | iz=sen
# 2 | 0 | bek=5 son sonra=h_cenova odul=para:70,bec:ticaret:10
> Müşteriler o boş yüzün altındaki sandalye için para veriyor! Dün bir kavga çıktı, “o benim” diye. İki kişi, ikisi de haklı. Bir yetim oğlan dedi ki: “Belki kimsesi olmayan içindir.” Kavga bitti.
>?gel Matteo mu yolladı seni? Üç köpek bir fil mi dedi? Bir köpektir o, küçük.
- O sandalyeyi oğlana ver. | 4 | Verdim. Hesap istemiyorum. Yarın “sensin” diyecek başka birine o kalkıp yer veriyor. Bak hele.
> Cenova’ya gidersen Battista’ya uğra. Müşterisiyle değil, martısıyla başı dertte.
- Uğrarım. | 3 | Şapkana sahip çık orada.
@h_napoli | Dağın uyku sesi | kim=h:napoli
= Üstümüzde bir dağ duman tüttürür, altımızda deniz kaynar. Biz de ortada yemek yaparız. Başka ne yapalım?
# 1 | 0 |
> Bardaklar titriyor, duydun mu? Dağ uykusunda konuşuyor. Yaşlı Carmela “bu hafta uyanır” diyor. Kırk yıldır her hafta. Bu sefer sesi alçaktı. Bu sefer inandım.
- Bir gece dışarıda yatın. | 4 | Bütün sokak mı? Tencerelerle? ... Bayram gibi olur. Uyanmazsa eğleniriz, uyanırsa zaten dışarıdayız! | iz=disari
- Kırk yıldır yanılmış. | 1 | Kırk yıl yanılan kadın bir kere haklı çıkarsa bir kere yeter. Dışarı çıkaracağım herkesi. | iz=disari
# 2 | 0 | bek=4 son odul=para:60,mal:sarap:1
> Bütün sokak meydanda yattı. Dağ uyanmadı. Ama benim tavan çöktü! Gece yarısı, tam yatakların üstüne! Çürükmüş! Carmela “dağ değil, tavan diyordum” dedi. Yalan, ama kimse itiraz etmedi.
- Hepiniz sağsınız. | 4 | Hepimiz! Carmela’ya bir sandalye yaptım, üstüne “Haklı” yazdım. Her hafta bir şey söylüyor yine. Her hafta çıkıyoruz dışarı. Güzel oluyor.
@h_cenova | Şapka çalan martı | kim=h:cenova
= Cenovalı parayı iki kere sayar, sonra sana saydırır. Alınma, seni sevdiğinden. Paranı da sever.
# 1 | 0 |
> Bir martı var, şapka çalıyor! On dokuz şapka! Müşteri terasa oturuyor, hop! Kimse gelmiyor artık. Gelen de şapkasını tutarak yiyor, tek elle, çorba dökülüyor.
- Kendi şapkanı ver ona, peşine düş. | 4 | En iyi şapkamı mı? (Bir an tereddüt etti, saydı, iç çekti.) Sermaye bu. Tamam. | iz=kos
- Teras için şapka kirala. | 4 | (Gözleri parladı.) “Martı şapkası, iki akçe, çalınırsa üç!” Sen Cenovalı mısın? | iz=kira
# 2 | 0 | bek=5 son sonra=h_marsilya odul=para:90,bec:ticaret:10
>?kira Kira tuttu! Müşteriler martı şapkasını çalsın diye geliyor! Bahse giriyorlar! Yuvası çan kulesindeymiş, on dokuz şapka, her birinde bir yumurta. Zangoç çanı üç haftadır yavaş çalıyormuş, uyanmasınlar diye.
>!kira Şapkamı aldı, çan kulesine kadar koştum. Orada on dokuz şapka, her birinde bir yumurta! Zangoç sus dedi bana. Üç haftadır çanı yavaş çalıyormuş, uyanmasınlar diye.
- Şapkaları geri aldın mı? | 4 | Yumurtalı şapkayı kim alır? Bekledik. Şimdi on dokuz yavru martı var, hepsi bizim şapkaların şeklinde büyüdü. Uçarken belli oluyor.
> Marsilya’da Pierre’e uğra. Hanında hiç kimse balık yemezmiş. Marsilya’da!
- Uğrarım. | 3 | Şapkanı bağla. Ailesi genişledi.
@h_marsilya | Balık yenmeyen liman | kim=h:marsilya
= Limanda her dilde küfür öğrenirsin, bir haftada. Teşekkürü öğrenmek biraz daha sürer.
# 1 | 0 |
> Benim handa balık yok. Limandayım, balık yok! Yirmi yıl önce babamla kavga ettim, “bu kokudan bıktım” dedim, yemin ettim. Babam balıkçıydı. Hâlâ balıkçı. Her sabah pencerenin önünden geçer, bakmaz.
- Bir sabah pencereyi aç. | 4 | Açıp ne diyeceğim? ... “Günaydın” mı? Yirmi yıl sonra günaydın mı? | iz=ac
- Yeminini boz, bir balık al ondan. | 4 | Müşteri gibi mi? “Şu levrek kaça?” ... O zaman bana bakmak zorunda. Parayı alırken bakar. | iz=al
# 2 | 0 | bek=4 son odul=mal:balik:4,bec:hitabet:15
>?ac Pencereyi açtım, “günaydın” dedim. Durdu. “Hava serin” dedi. Ertesi gün “biraz bulut var” dedi. Bir hafta hava konuştuk! Dün kapıdan girdi, elinde sepet: “Bunlar fazla geldi.”
>?al “Şu levrek kaça?” dedim. Yüzüme baktı, uzun uzun. “Sana satılık değil” dedi. İçim gitti. Sepeti kucağıma bıraktı, yürüdü: “Oğluma satılmaz.”
- Şimdi menüde balık var mı? | 4 | Yalnız balık var. Kokudan durulmuyor. Çok güzel kokuyor.
@h_paris | Çalınan son sayfa | kim=h:paris
= Çamur çoktur, fikir daha çok. İkisi de ayakkabıya yapışır.
# 1 | 0 |
> Bir öğrenci borcuna bir kitap bıraktı, macera kitabı. Herkes okuyor sırayla. Son sayfası yok! Biri yırtmış. On altı kişi kitabı bitirdi, on altısı da birbirinden şüpheleniyor. Hanım bile benden!
- Sen mi yırttın? | 3 | Ben okuma bilmem ki! Kimseye söylemedim. Sana söyledim şimdi. Allah kahretsin. | iz=okuma
- Herkes kendi son sayfasını yazsın. | 4 | Yazsın! Asarım duvara! Bilmeyen de... söylesin, biri yazsın. (Bir an gözünü kaçırdı.) Bilmeyen olursa yani. | iz=yazsin
# 2 | 0 | bek=6 son sonra=h_lyon odul=para:50,bec:hitabet:15
>?okuma Hanıma da söyledim sonunda. “Biliyordum” dedi, “on yıldır menüyü ters tutuyorsun.” Son sayfayı da o yırtmış! Bana okuyacakmış, ben “sonra” deyince saklamış. Dün gece okudu.
>?yazsin On altı son sayfa asıldı duvara. Hepsi güzel. Hanım on yedinciyi getirdi: aslını. O yırtmış! “Kocama ben okuyacaktım” dedi. Herkes sustu. Bana baktı, okudu. Yüksek sesle.
- Kahraman sonunda ne yapıyormuş? | 4 | Evine dönüyormuş! O kadar macera, evine! Hanım okurken elimi tutuyordu, daha iyi son olamazdı.
> Lyon’da adaşı çok bir hancı var, Étienne. O da bir şey bekliyor, kendi de bilmiyor ne.
- Uğrarım. | 3 | Kitapla gitme, orada herkes okuyor.
@h_lyon | Bekleyen valiz | kim=h:lyon
= İki nehir, bir köprü, bin dokuma tezgâhı. Geceleri takırtısız uyuyamayız, sessizlik misafiri korkutur.
# 1 | 0 |
~ Tezgâhın yanında eski bir sandık var. Üstünde “Étienne’e” yazıyor, toz içinde.
> Bana gelmiş, sekiz yıl önce. Bu şehirde kaç Étienne var biliyor musun? Yüz mü, iki yüz mü? “Belki benim değil” dedim, açmadım. Ya benimse? Ya değilse?
- Aç. Değilse kapatırsın. | 3 | Kapatılmaz ki açılan şey. Yine de elim gitti kilide, gördün mü? | iz=ac
- Bütün Étienne’leri çağır. | 4 | Hepsini mi? Bir akşam? İki yüz Étienne, bir sandık... (Güldü, durdu.) Çorba yetmez. Yetsin. | iz=cagir
# 2 | 0 | bek=6 son odul=para:60,mal:ipek:1
>?ac Açtım. Boş! Bir tek ayna. Altında not: “Beni unuttuysan şuna bak, kendini de unutmuşsundur.” Ağabeyimin yazısı. On beş yıldır yazmıyordum ona. Mektubu üç satır tuttu.
>?cagir Doksan üç Étienne geldi! Sandığı ortaya koyduk, hiçbirinin değilmiş. Açtık: bir ayna, altında ağabeyimin yazısı. Benimmiş. Doksan üç kişi birden “yaz ona” diye bağırdı.
- Cevap geldi mi? | 4 | Kendi geldi. “Aynaya baktın mı?” dedi. Baktım, ikimiz de yaşlanmışız. Aynı burun!
@h_krakow | Pencereye oturan kaz | kim=h:krakow
= Kulede her saat borazan çalar, yarım kalır. Neden yarım, sorma, üç gün anlatırlar. Yine yarım kalır.
# 1 | 0 |
> Kulede borazan yarıda kesilir ya, bizim küçük torun bunu dinleyince ağlıyor. “Neden bitirmiyor?” diyor. Eski bir hikâye, okla vurulan borazancı. Anlattım, daha çok ağladı.
- Sen bitir ona, evde. | 4 | Ben mi? Borazanım yok. Huni var. ... Kapıyı kapat, müşteri duymasın. | iz=huni
- Borazancıya çocuğu götür. | 4 | Üç yüz basamak! Dizim... Sen götürür müsün? Yok, ben götürürüm. Yavaş yavaş. | iz=kule
# 2 | 0 | bek=5 son sonra=h_lviv odul=para:50,bec:hitabet:15
>?huni Her saat, borazan kesilince ben huniyle bitiriyorum. Bütün sokak duyuyor! Biri şikâyet etti, on kişi teşekkür etti. Torun artık borazancıya değil bana gülüyor.
>?kule Çıktık, iki saatte. Borazancı torunu görünce borazanı ona verdi. “Kalanını sen çal” dedi. Bir “fööt” çıktı. Şehirde herkes yukarı baktı. Üç yüz yıldır ilk defa bitti o şarkı!
- Torun büyüyünce borazancı olur. | 4 | Olmaz, “hancı olacağım” diyor. “Orada huni var.”
> Lviv’de Bohdan’a selam söyle. Fırının içine kendi elini koymuş adam, ekmeği hiç yanmaz.
- Söylerim. | 3 | Üç yüz basamak selam olsun.
@h_varsova | Kayıkçının borcu | kim=h:varsova
= Vistül bugün burada, yarın biraz ötede. Şehri de öyle, her yıl biraz büyür, haritacılar bıktı.
# 1 | 0 |
> Bir kayıkçı var, Maciek. Yirmi yıl önce nehre düştüm, çıkardı. O günden beri bedava yer. Yirmi yıldır! Her gün! Üç porsiyon! Hesapladım, canım bir çiftlik etmiş.
- Hesabı ona göster. | 0 | Gösterdim. “Ucuzmuşsun” dedi, bir tabak daha istedi. | iz=hesap
- Bir gün sen onu kurtar, ödeşin. | 4 | Nehre mi atayım? ... (Uzun düşündü.) Atmam. Belki. | iz=kurtar
# 2 | 0 | bek=5 son odul=para:60,mal:peynir:2
>?hesap Dün hasta yatmış, gelmedi. Bütün gün kapıya baktım. Üç tabak koydum tezgâha, soğudu. Akşam aldım götürdüm. “Bugün kaça” dedi. “Bir çiftlik” dedim.
>?kurtar Dün Maciek’in kılçık kaçtı boğazına! Sırtına vurdum, çıktı! “Ödeştik!” diye bağırdım. Güldü, “kılçık senin balığındı” dedi. Yani yine borçluyum!
- Yirmi yıl daha yesin. | 4 | Yesin. Nehirde bir daha düşersem diye. Yaşlandım, kayıyor ayağım.
@h_lviv | Yanmayan ekmek | kim=h:lviv
= Dört mahalle, dört dil, dört çeşit turşu. Turşuda anlaşamayız, gerisini hallederiz.
# 1 | 0 |
> Fırıncı çırağım kör. Kimse bilmiyor. Ekmeği kokusundan anlıyor, elini sıcaklığa tutuyor, bir kere bile yakmadı. Dün gören bir müşteri “kör ekmek yapar mı” dedi, iade etti! Ekmeği!
- Ona görmeden iki ekmek tattır. | 4 | Gözünü bağlayıp! Kör gibi! Hangisi daha iyi, görmeden söylesin! Hah! Yarın sabah, herkesin önünde! | iz=tat
- O müşteriye bir daha satma. | 1 | Satmam. Ama ekmeği iade edilen çocuk iki gündür fırına küs. Asıl onu ne yapayım? ... Tattıracağım, gözü bağlı. | iz=tat
# 2 | 0 | bek=3 son odul=mal:bugday:4,bec:ticaret:15
> Gözünü bağladık. İki ekmek. “Bu!” dedi, bizimkini tuttu. Sonra sustu, bağı çözmedi hemen. “Karanlıkta ne çok koku varmış” dedi. Çırağın elini sıktı, yanlış ele uzandı, güldüler ikisi de.
- Çırak ne dedi? | 4 | “Senin ayakkabın ıslak” dedi. Kapıdan girerken anlamış. Şimdi müşteriler sıraya girip “bende ne kokusu var” diye soruyor. Doğruyu söylüyor. Bazıları bir daha gelmiyor.
@h_kazan | Üç nehir geçen kepçe | kim=h:kazan
= Volga geniş, sofra geniş. Kazan demek zaten tencere demek, bizde aç kalan yabancıdır.
# 1 | 0 |
> Adı Kazan olan şehirde hancıysan kazanın büyük olmalı. Dedemden bir kazan kaldı, yüz kişilik. Dibi delindi. Usta “erit” dedi. Dede o kazanla iki kıtlık geçirmiş, on bin kişi yemiş ondan.
- Deliği yamat. | 4 | Yama tutmaz dediler. Bir ihtiyar bakırcı varmış, elleri titriyormuş, yaptığı titremezmiş. Ona götüreyim. | iz=yama
- Eritip yüz küçük tencere yap. | 4 | Yüz eve birer tencere! Hepsinde dedemden bir parça... (Kazana baktı, vurdu, ses çıkardı.) Duydun mu, razı. | iz=erit
# 2 | 0 | bek=8 son odul=para:50,mal:bakir:2
>?yama Yamayı yaptı, para almadı. “O kazandan yedim ben, dört yaşımda” dedi. Yama güneş şeklinde. Kaynayınca parlıyor. Bütün kazan yaşlı, orası genç.
>?erit Yüz tencere dağıttım. Geçen cuma herkes kendi tenceresinde ne varsa getirdi, avluda döktük bir araya. Berbat bir çorba oldu, yüz çeşit. Bitti, dibine kadar.
- Deden sevinirdi. | 3 | “Tuzu az” derdi. Hep öyle derdi. Çok tuz koydum bu sefer, onun için.
@h_nijni | Panayır bitince | kim=h:nijni
= Yılda bir ay dünyanın en kalabalık yeri. On bir ay tavuklar yürür sokakta. Tavuklar panayırı beğenmez.
# 1 | 0 |
> Panayırda han dolar, taşar, merdivende yatarlar. Sonra bir sabah kalkarsın, kimse yok. Üç yüz boş yatak. O sabah kahvaltı hazırlıyorum her yıl, alışkanlıktan, üç yüz kişilik. Bir tek ben.
- O sabah şehri çağır. | 4 | Şehri mi? Panayırda onlar yer bulamaz, küserler bana. ... O sabah onların günü olsun! Tavuklar da gelsin! | iz=sehir
- Az hazırla. | 0 | Elim az bilmiyor. Bir ay üç yüz yumurta kırdın mı bir yumurta kıramıyorsun. | iz=az
# 2 | 0 | bek=7 son odul=para:70,bec:ticaret:10
>?sehir “Panayırdan Sonra Sabahı” dedik adına. İki yüz kişi geldi, kendi sandalyesiyle. Tüccarların unuttuğu şeyleri ortaya koydum, herkes bir şey aldı. Şehrin voyvodası bir takma diş aldı. Kendisininmiş.
>?az Bir yumurta kırdım sonunda. Bir kapı çaldı, komşu kadın: “Sesin gelmiyor, merak ettim.” Bir yumurta daha kırdım. Sonra kocası geldi. Öğlene kadar otuz yumurta kırmışım.
- Yalnız kalmamışsın. | 4 | Kalmadım. Gelecek yıl panayırı kısa kessinler, asıl eğlence sonra başlıyor.
@h_pskov | Sınır taşının altı | kim=h:pskov
= Surların dışı onların, içi bizim. Rüzgâr hangi taraftan eserse ona “misafir” deriz.
# 1 | 0 |
> Hanımın bahçesinde bir taş vardı, attım kenara, lahana ekecektim. Meğer sınır taşıymış! Dört gün boyunca sınır yokmuş. İki taraf da bilmiyor. Taşı nereden aldım, hatırlamıyorum tam!
- Göz kararı geri koy. | 3 | Koydum bile. Galiba biraz öteye. Memleketi büyüttüm sanırım. Bir lahana kadar. | iz=koy
- Karşı taraftaki komşuna sor. | 4 | Ona söylersem... Gece, çitten. “Taşı sen de mi oynattın?” derse? ... Derse ne güzel olur. | iz=sor
# 2 | 0 | bek=4 son odul=para:40,bec:siyaset:20
>?koy Ölçmeye geldiler. “Taş dört parmak kaymış” dedi memur. Karşı tarafın memuru da ölçtü: “Bizim deftere göre beş.” Bir saat tartıştılar. Sonunda ortasına oturup lahana turşusu yediler. Rapor: “Taş yerinde.”
>?sor Komşu güldü: “Ben onu her bahar iki karış oynatırım, patatesim güneş alsın diye.” Yirmi yıldır! Sınır demek bizim sebzelere göreymiş.
- Lahana nasıl oldu? | 4 | İki devletin toprağında büyüdü. Kocaman! Yarısını karşıya verdim, gümrüksüz.
@h_ryazan | Nehirdeki ışıklar | kim=h:ryazan
= Oka yavaş akar. Biz de öyle. Acele eden ya Moskovalıdır ya tavuktur.
# 1 | 0 |
> Bahar taşkınında nehir hanın eşiğine gelir. Geçen yıl akşam vakti suyun üstünde bir mum yüzüyordu, küçük bir tahtada. Ertesi gün iki. Bu bahar on bir. Yukarıdan biri yolluyor. Kime?
- Sen de bir tane yolla, yukarı. | 3 | Nehir yukarı akmaz ki. ... Bekle, atla götürürüm! Gece, kıyıdan, elimde mum! | iz=git
- Yanına oturup sayalım. | 4 | Otur. Biri söndü bak. Yok, yandı yine. İnatçı mum. | iz=say
# 2 | 0 | bek=5 son odul=para:40,bec:hitabet:15
> Yukarı köyde bir okuma öğreten bir kadın varmış. Her çocuk ilk harfini öğrenince bir mum yakıp suya bırakıyormuş. On bir çocuk. “Nehir nereye götürürse orası da öğrensin” diyormuş.
>?git Atla vardım, elimde mum, kadın “bizimki geri mi geldi” dedi.
>?say Birlikte saydığımız on bir mum on bir çocukmuş meğer.
- Senin de bir mumun olsun. | 4 | Elli iki yaşındayım. (Cebinden bir kâğıt çıkardı, üstünde titrek, kocaman bir harf vardı.) Bu perşembe yolluyorum. On ikinci.
@h_hacitarhan | Hazar’dan gelen fok | kim=h:hacitarhan
= Nehrin bittiği, denizin başladığı yer. İkisi de “ben bitirdim” der, biz arada havyar yeriz.
# 1 | 0 |
~ Avludaki yalağın içinde küçük bir fok yatıyor. Hancı ona balık atıyor, fok bir kısmını geri atıyor.
> Taşkınla geldi, kaldı. Bir ay oldu. Develer korkuyor, müşteri bayılıyor, balık parası beni batırıyor. Denize götürdüm, benden önce hana döndü!
- Müşteri balık alsın, o versin. | 4 | “Foka balık, bir akçe!” (Fok alkışladı. Sahiden alkışladı.) Gördün mü? Anlıyor bu! | iz=para
- Deniz kenarına han aç. | 3 | Ona mı han açayım? ... Yazın sıcak burası. İki masa, bir gölgelik... Karıma sen söyler misin? | iz=deniz
# 2 | 0 | bek=6 son odul=mal:havyar:1,para:50
>?para Fok benden çok kazandı bu ay! Sonra bir gece denizden bir ses geldi, başka bir fok. Bizimki kapıya baktı, bana baktı. Kapıyı ben açtım. Yalağı doldurmuyorum artık, ama kapıyı da kapatmıyorum.
>?deniz Kıyıya iki masa koydum. İlk gün fok geldi, yanında üç fok daha. Dördü masanın yanında oturdu. Müşteri masaya sığmadı, yere oturdu. Yazlık hanım oldu, sahibi onlar.
- Özlüyor musun? | 4 | Dün eşikte yarım bir balık vardı. Isırılmış. Bana bırakmış galiba. Yedim. Yani pişirip.
@h_saraycik | Çadırın yedinci direği | kim=h:saraycik
= Şehir dedikleri dört duvar, bozkır dedikleri dört yön. Ben dört yöne kapı açtım, hepsi soğuk alıyor.
# 1 | 0 |
> Hanımı çadır gibi yaptım, altı direk. Rüzgârda gıcırdıyor, müşteri “yıkılacak” diyor. Dedem yedi direkle kurardı. Yedincisini unuttum, neresi bilmiyorum. Bilen herkes öldü.
- Rüzgâr nereden vuruyorsa orası. | 4 | Rüzgâr dört yandan vurur bizde. (Durdu.) Ama gıcırdayan hep aynı yer... Dinle. Şurası! | iz=dinle
- Ortaya koy. | 3 | Ortada ocak var. Dedem “ortaya insan konur” derdi. Ne demek istediğini hiç anlamadım. | iz=orta
# 2 | 0 | bek=5 son odul=mal:yun:2,para:40
>?dinle Gıcırdayan yere direk koydum, bütün çadır sustu. Fazla sustu, müşteri uyuyamadı! Direği biraz gevşettim. Gıcırtı döndü, uyudular. Yedinci direk gevşek olacakmış.
>?orta Fırtınada bütün müşteriler ortada, ocağın başında toplandı, sırt sırta. Çadır kıpırdamadı! Yedinci direk buymuş: insanlar. Dedem beni ne güzel aptal yerine koymuş.
- Dedeni sevdim. | 4 | O da seni severdi. “İyi oturuyor” derdi. En büyük iltifatıydı.
@h_azak | Don’un getirdikleri | kim=h:azak
= Nehir çamur getirir, Kazak gürültü, tüccar yalan. Üçünü de süzer, akşam sofraya koyarız.
# 1 | 0 |
> İki müşterim var, biri Kazak, biri Tatar. Aynı günü tutarlar yılda bir, ayrı masalara otururlar, birbirine bir kadeh kaldırırlar, tek laf etmezler, giderler. Bugün Tatar geldi. Kazak gelmedi. Oturuyor hâlâ.
- Kadehi onun yerine sen kaldır. | 4 | Ben mi? Hakkım var mı? ... On yıldır doldurduğum kadeh. Kalkıyorum. | iz=kaldir
- Haber sor, nerede kalmış. | 3 | Kime? Adını bile bilmiyoruz! “Bıyığı sola yatık Kazak” diye sorulur mu? Sorulur. | iz=sor
# 2 | 0 | bek=4 son odul=para:50,bec:siyaset:15
>?kaldir Kadehi kaldırdım. Tatar bana baktı, ilk defa konuştu: “O gün o beni vurmadı, ben de onu. İkimiz de ıskaladık. Bilerek.” İki gün sonra Kazak geldi, atı topallamış. Tatar gitmemişti.
>?sor “Bıyığı sola yatık” demem yetti, balıkçı bildi! Atı topallamış, iki günlük yolda yürüyormuş. Tatar duyunca kalktı, atını aldı, karşılamaya gitti. Tek laf etmeden.
- Konuştular mı sonunda? | 4 | Aynı masaya oturdular. Konuşmadılar. Biri ekmeği uzattı, öteki tuzu. Bana kalırsa bağıra bağıra konuştular.
@h_wilno | Kapıdaki kurt | kim=h:wilno
= Orman şehre bakar, şehir ormana. Biri uyurken öteki yaklaşır. Şimdilik nöbet bizde.
# 1 | 0 |
> Kapıda her gece bir kurt oturuyor. Oturuyor! Isırmıyor, havlamıyor. Müşteri içeride kalıyor, sabaha kadar yiyip içiyor. İşlerim üç kat arttı. Avcı “vurayım” dedi. Bir gece düşüneyim dedim.
- Neden geliyor? | 4 | Bilmem ki. Mutfağın arkasında bir köpek vardı, ihtiyar, geçen ay öldü. Kör gibiydi, her gece dışarı çıkarırdım... | iz=kopek
- Vurdurma, iş güzel. | 3 | İş güzel. Kurt da güzel aslında. Kulağının biri kırık. | iz=is
# 2 | 0 | bek=5 son odul=mal:kurk:1,para:60
>?kopek Köpeğin çanağını koydum kapıya. Kurt kokladı, yemedi, yanına yattı. Köpeğin arkadaşıymış! Biz “dışarıda geziyor” sanıyorduk, onunla oturuyormuş geceleri.
>?is Bir gece çocuk çıktı kapıya, ben fark etmeden. Kurt çocuğun yakasını tuttu, eşiğe geri çekti. Sonra yine oturdu. Ölen köpeğim de öyle yapardı. Ondan öğrenmiş.
- Ona bir ad koy. | 4 | “Misafir” dedik. Hesabı yok. Gelmediği gece müşteriler soruyor, “Misafir hasta mı?”
@h_kiev | Yukarıdan inen çan | kim=h:kiev
= Tepeler, kubbeler, aşağıda nehir. Yukarıda dua ederler, aşağıda biz günah hazırlarız. Denge.
# 1 | 0 |
> Mahzende bir çan buldum, kocaman, kırık. Bir istiladan saklamışlar, gömmüşler. Rahipler “getirin” diyor, kapıdan sığmıyor! İndirenler nasıl indirmiş? Bir kat merdiven, bir çan, akıl almıyor.
- Belki han çanın üstüne yapıldı. | 4 | (Tavana baktı, zemine baktı.) Demek ben hancı değilim, çan kapağıyım. Üç yüz yıldır! | iz=ustune
- Orada çalsın. | 4 | Mahzende mi? Yerin altından? ... Vur bakalım bir kere. (Bütün bardaklar şarkı söyledi.) | iz=cal
# 2 | 0 | bek=6 son odul=para:50,mal:bakir:2
>?ustune Rahip geldi, dinledi, “o zaman çan senin” dedi, “biz de geliriz.” Her pazar bir rahip benim mahzende dua ediyor. Çıkarken bir kadeh alıyor. Denge.
>?cal Her akşam bir kere vuruyoruz. Ses yerden geliyor, ayaktan giriyor insana. Yukarıdaki kiliseler duyup cevap veriyor. Kırık çan, ama en önce o başlıyor.
- Çanın üstünde yazı var mı? | 4 | Var. “Beni bulan yalnız değildir.” Aşçı “fareler var” dedi, haklı, ama ben başka anladım.
@h_minsk | Ormanı dinleyen kız | kim=h:minsk
= Bataklık, orman, bataklık, biz, orman. Yolu bulan misafire çorba bedava. Bulamayana da çıkıp veririz.
# 1 | 0 |
> Yolcular bataklıkta kaybolur, kızım bulur. On iki yaşında. Kapıda durur, dinler, “şurada biri var” der, gider getirir. Herkes “cadı” demeye başladı. Bana gülerek söylüyorlar, ama gülerek.
- Nasıl yapıyor? | 4 | Sormadım hiç. (Kızı çağırdı.) “Kurbağalar susuyor baba” dedi, “biri geçince susuyorlar.” Bu kadarmış! | iz=kurbaga
- O “cadı” diyenleri kim getirdi bataklıktan? | 4 | (Yavaşça gülümsedi.) Üçünü o getirdi. Üçünü de. Yarın bunu yüksek sesle söyleyeyim, çorba dağıtırken. | iz=soyle
# 2 | 0 | bek=5 son odul=para:50,bec:taktik:10
>?kurbaga Köyün bütün çocuklarına kurbağa dinlemeyi öğretti. Şimdi on iki cadı var! Geçen hafta bir kervanı on iki yandan buldular. Kervancı “ordu sandım” dedi.
>?soyle Söyledim. Biri kaşığını bıraktı, kalktı, kızımın önünde şapkasını çıkardı. “Cadı değilsin” dedi, “kulağın iyi, benim aklım kısa.” Ötekiler de çıkardı şapkasını. Üşüdüler.
- Kızın ne dedi? | 4 | “Şşş” dedi. “Kurbağalar sustu.” Yine biri geliyordu. Sendin.
@h_danzig | Kehribarın içindeki | kim=h:danzig
= Buğday gelir, para gider, kehribar kalır. Üçünü de tartarız. Rüzgârı tartamadık, beleş.
# 1 | 0 |
~ Hancı mum ışığında bir kehribar tutuyor. İçinde küçücük bir arı var, kanatları açık.
> Bir balıkçı borcuna verdi. Bak içine. Uçarken yakalanmış. Bir tüccar yüz akçe verdi, vermedim. Karım “ne yapacaksın arıyı” diyor. Haklı. Ama bir şeye bakıyor bu. Neye baktığını merak ediyorum.
- Çiçeğe bakıyordur. | 4 | O çiçek de bir kehribarda olabilir mi? Aynı ağacın altında? (Mumu yaklaştırdı.) Balıkçıya soracağım, nereden çıkardı. | iz=cicek
- Sat, yüz akçe büyük para. | 1 | Büyük. Ama satınca kimse bakmaz, kutuya koyar. Önce balıkçıya sorayım, eşi var mı bunun. | iz=cicek
# 2 | 0 | bek=7 son sonra=h_konigsberg odul=para:60
> Aynı kıyıdan üç kehribar çıktı bu ay. Birinde yaprak, birinde su damlası. Üçüncüsünde küçük, beyaz bir çiçek! Yan yana koydum pencereye. Karım bakmaya geldi, bir saat kaldı. “Satma” dedi.
- Arı çiçeğe varmış sonunda. | 4 | Bir parmak kaldı aralarında. O bir parmağı ben kapatmadım. Kendileri biliyor.
> Königsberg’de Kaspar var, kehribarı en iyi o tanır. Ona sor, bir arı ne kadar bekleyebilir?
- Sorarım. | 4 | Uzun sürerse bana söyleme. | iz=z_ari
@h_poznan | Aynı gün doğan ikizler | kim=h:poznan
= Saat kulesinde iki keçi tokuşur öğleyin. Biz de öyleyiz: tokuşuruz, sonra birlikte yemeğe ineriz.
# 1 | 0 |
> Bu şehirde iki hancı var, ikizim ve ben. Karşı karşıya. O bana “taklitçi” der, ben ona. Aynı tabela, aynı çorba, aynı surat! Müşteri hangimize girdiğini bilmiyor. Ben de bazen şaşırıyorum!
- Yerinizi bir gün değiştirin. | 4 | O benim hana, ben onun... Kimse anlamaz! Karısı anlar mı? Anlamazsa ayıp. Deneyelim! | iz=degis
- Birleştirin iki hanı. | 3 | Sokak ortada, araba geçiyor. Köprü mü kuracağız? ... Köprü! Pencereden pencereye! | iz=kopru
# 2 | 0 | bek=4 son odul=para:70,bec:ticaret:10
>?degis Bir gün değiştik. Onun hanı daha sıcak, yastığı daha yumuşak. O da “senin çorban daha iyi” dedi. Meğer yirmi yıldır birbirimizi kıskanıyormuşuz, ikimiz de haklıymışız!
>?kopru Pencereden pencereye tahta uzattık. İlk gün kedi geçti, ikinci gün çorba, üçüncü gün o. “Bu ne çirkin oda” dedi. Kendi odasının aynısı! Güldük, tahta sallandı.
- Şimdi kim taklitçi? | 4 | İkimiz de anamıza benziyoruz. O yaşıyor, iki handa da yiyor. “İkisi de tuzsuz” diyor.
@h_konigsberg | Kumsaldaki satıcı kız | kim=h:konigsberg
= Kehribar bizde kumda yatar. Eğilirsen alırsın, alırsan asarlar. Kıyı dukanındır. O yüzden belimiz düzdür.
# 1 | 0 |
>?z_ari Arı ne kadar mı bekler? Hans böyle şeyler sorar. “Bakan olduğu sürece” de ona. Otur, bana da bir akıl lazım.
> Kumsaldan kehribar toplamak yasak, dukanın. Bir yetim kız geldi, avucunda bir tane: “Yerde buldum, sahibi ağlıyordur” dedi. Geri vermek istiyor! Muhafıza götürsem hırsız derler. Alsam ben hırsız olurum.
- Kızla birlikte muhafıza git. | 4 | Yanında ben olursam... Bir hancının sözü ne kadar eder? Öğreneceğiz. Palto alayım. | iz=muhafiz
- Denize geri atın. | 3 | Denizin malıydı. Kız sevinir belki. Ya da sorar: “Deniz de mi ağlıyor?” | iz=deniz
# 2 | 0 | bek=5 son odul=para:60,bec:siyaset:15
>?muhafiz Muhafız kehribara baktı, kıza baktı, defteri açtı. “Bulan: Anna. Geri veren: Anna.” Otuz yılda ilk geri verenmiş! Dukaya yazmış. Bir kese geldi: “Anna’ya, dürüstlük için.” Kız keseyi de geri vermek istedi.
>?deniz Denize attık. Ertesi sabah kıyıda aynısı. Kız “geri verdi” dedi. Üç kere attık, üç kere geldi! Muhafız bizi izliyormuş. “Dükanın değilmiş demek” dedi, “deniz karar vermiş.”
- Kız nerede şimdi? | 4 | Mutfakta. Unutulan eşyaları sahiplerine geri götürüyor. Hanımda hiçbir şey kaybolmuyor artık, bir eldivenim vardı kaybolsun istediğim, o bile geldi.
@h_riga | Süslenen ağaç | kim=h:riga
= Lonca, liman, kule. Her şeyin kuralı var. Eğlencenin de var, üç sayfa.
# 1 | 0 |
> Kışın bekâr tüccarlar meydana bir çam diker, süsler, sonra yakarlar. Âdet. Bu yıl bir çocuk ağaca sarıldı, “yakmayın, ona ad koydum” dedi. Adı Otto. Loncanın kuralında Otto diye bir madde yok!
- Yakmayın, dikin. | 4 | Kesilmiş ağaç dikilir mi? Dibinde kök yok. Ama durduğu kadar dursun, değil mi? Lonca toplansın. | iz=dursun
- Küçük bir dal verin çocuğa. | 3 | Otto’nun bir kolu. Kabul eder mi? Ederse ben ekerim onu saksıya. | iz=dal
# 2 | 0 | bek=6 son odul=para:50,mal:mum:3
>?dursun Lonca dört saat tartıştı. Karar: “Otto yanmaz, mumlar yanar.” Dallarına mum taktık! Bütün meydan ışıl ışıl. Yaşlı bir tüccar ağladı, sonra kurala ekledi: madde yetmiş iki, Otto.
>?dal Dalı saksıya diktik, tutmaz dediler. Tuttu! Bir parmak büyüdü. Çocuk her gün gelip “Otto nasıl” diyor. Ben de “iyi, seni sordu” diyorum. Bir hancı ağaçla konuşur mu? Konuşuyormuş.
- Seneye ne olacak? | 4 | Seneye çocuk “bir kardeşi olsun” diyor. Lonca şimdiden toplandı.
@h_erdebil | Basamağın üstündeki hırka | kim=h:erdebil
= Ziyaretçi gelir, sessiz gelir, sessiz gider. Kapı gıcırdarsa ayıp olur, her hafta yağlarım.
# 1 | 0 |
> Eşikte bir hırka bulduk, yamalı, temiz. Kimin sordum, “bırak dursun, üşüyen giysin” dediler. Üç kıştır duruyor. Her sabah yeri biraz değişmiş oluyor. Giyen var. Kim, bilmiyorum. Bakmıyorum da.
- İyi ki bakmıyorsun. | 4 | Bakarsam utanır, bir daha giymez. Hancılığın yarısı görmek, yarısı görmemek.
- Bir hırka daha koy. | 4 | İkincisi... Bir kişi olduğunu nereden biliyorum ki? (Kendi hırkasını çıkardı, yanına bıraktı.) Üşüdüm hemen. Demek işe yarıyormuş. | iz=iki
# 2 | 0 | bek=6 son odul=mal:yun:2,para:30
>?iki Sabah iki hırka da yoktu. Kızdım mı, sevindim mi bilemedim. Öğlen iki de ekmek vardı eşikte, sıcak. İki kişilermiş. Ertesi gün üç hırka geldi, komşulardan. Eşikte dükkân gibi.
>!iki Bu sabah hırkanın cebinde bir şey vardı: iğne, iplik. Yamanın biri sökülmüştü, dikmiş, iğneyi bize bırakmış. “Başkasında da sökülür” diye. Öyle anladım.
- Güzel bir eşik bu. | 4 | Kapı benim, eşik onların. Yağlamayı bıraktım, gıcırdasın biraz. Geldiklerini bileyim.
@h_hemedan | Uyuyan tercüman | kim=h:hemedan
= Dağın gölgesi öğleye kadar bizde kalır. Uyumak isteyene en iyi şehir, uyanmak isteyene en kötüsü.
# 1 | 0 |
> Tercümanım uyurken bütün dilleri konuşuyor, uyanınca ikisini! Dün gece Hintçe bir dua okudu, bir tüccar ağladı: “Annemin duası bu.” Sabah sordum, “ben Hintçe bilmem” dedi!
- Çocukken duymuştur. | 4 | Annesi kervan aşçısıymış! Her dilden ninni duymuş demek beşikte. (Uyuyan adama baktı.) Kendi bilmiyor bunu. | iz=ninni
- Gece müşterisi al ona. | 3 | “Tercüman uyurken gelin!” ... Uyanırsa ne olur? Kızar mı? Hangi dilde? | iz=gece
# 2 | 0 | bek=5 son odul=para:60,bec:hitabet:15
>?ninni Söyledim ona. Bir şey demedi. O gece uyumadan önce gözünü yumdu, bir ninni mırıldandı, bilmediği dilde. Uyanıkken! “Annem kapıda sandım” dedi. Şimdi dört dil biliyor, ikisi yalnız ninni.
>?gece Üç gece müşteriler yatağının başında bekledi. Dördüncü gece uyandı, kalabalığı gördü, bağırdı. Beş dilde! Hepsi alkışladı. Annesi kervan aşçısıymış, hepsini beşikte duymuş.
- Annesi yaşıyor mu? | 4 | Yok. Ama adamın içinde bir kervan geçiyor her gece. Yavaş, çıngıraklı.
@h_resht | Yağmurda yanan ocak | kim=h:resht
= Pirinç, ipek, yağmur. Güneş çıkarsa çocukları içeri alırız, tanımıyorlar, korkuyorlar.
# 1 | 0 |
> Kırk gündür yağıyor. Odun ıslak, ocak tütüyor, müşteri öksürüyor. Bir tek kuru odunum var: anamın beşiği. Asılı duruyor yukarıda, otuz yıldır. Aşçı baktı ona, sonra bana baktı. Bir şey demedi.
- Beşiği yakma. Kuru odun getireyim. | 4 | Nereden? Kırk gündür yağıyor! ... Üç yük kereste mi? Sen yağmur mu gördün hiç? Allah razı olsun! | mal=kereste:3 iz=odun
- Beşik otuz yıldır boş. | 1 | Boş. ... Boş mu? Yukarı baktığımda hiç boş görmedim. Yok, yakamam. Tütsün ocak. | iz=tut
- Müşteriler sırt sırta otursun. | 4 | Ocaksız mı ısınacağız? Kırk kişi, dar yer... Pirinç çorbası da var. Olur bu! | iz=tut
# 2 | 0 | bek=5 son odul=mal:pirinc:4,para:30
>?odun Ocak bir yandı! Kırk kişi bağırdı. O gece bir kadın doğurdu burada, yolcuydu. Bebeği nereye koyacağız derken hepimiz yukarı baktık. Beşiği indirdim. Tam zamanında yakmamışım.
>?tut Sıkışık oturduk, şarkı söyledik. Gece bir yolcu kadın doğurdu, burada, tam ortada, en sıcak yerde! Bebek için hepimiz yukarı baktık. Beşiği indirdim. Otuz yıl sonra ilk defa sallandı.
- Adını ne koydular? | 4 | Baran. Yağmur demek. Doğduğu an yağmur durdu, inanır mısın? Beş dakika. Sonra yine başladı.
`;
/* “Sen nasılsın?”: her biri oyunda bir kez duyulur. söz ¦ cevap > karşılık ¦ cevap > karşılık */
window.ESNAF_NASIL={
h:`Ayaklarım şişti, kulağım doldu, kasam aynı. Yani iyiyim. ¦ Otur biraz. > Oturursam kalkamam. Sen benim yerime otur, ben de dinlenmiş sayılırım. ¦ Kulağına ne doldu? > Üç yalan, bir doğru. Doğruyu en son söylediler, kimse inanmadı.
Dün gece bir müşteri rüyasında bana bağırdı. Sabah özür diledi. Ne yaptığımı sormaya korktum. ¦ Ne yapmışsındır? > Çorbasını soğuk vermişimdir. En kötü rüya odur. ¦ Rüya bu, geçer. > Geçti. Ama o günden beri çorbayı iki kere ısıtıyorum.
Yeni bir süpürge aldım. Bu yaşta insanı ne sevindiriyor, gör. ¦ Hayırlı olsun. > Sağ ol. İlk tebrik senden. Karım “öteki daha iyiydi” dedi. ¦ Göster bakayım. > (Gururla uzattı.) Dokunma çok. Yeni.
Bugün kimse kavga etmedi. Tedirginim. ¦ Ben çıkarayım istersen. > (Güldü.) Bir bardak at yere, içim rahatlasın. Yok, atma, pahalı. ¦ Güzel değil mi? > Güzel. Fırtınadan önce de güzel olur.
Bir müşteri “burası evim gibi” dedi. Sonra bulaşığı bırakıp gitti. Haklıymış. ¦ Ben yıkarım. > Sen mi? Hah! Eline yakışmaz. Yakışır mı? Al bakalım. ¦ Karısı da söyleniyordur. > Evi gibiyse karısı da benim.
Dişim ağrıyor. Berber çekeyim dedi, atı nallayan berber. Bekliyorum, geçer. ¦ Karanfil koy. > Koydum. Şimdi ağzım bayram gibi kokuyor, dişim cenaze. ¦ Çektir, kurtul. > Kırk yıllık arkadaşım o diş. Kavga ediyoruz ama ayrılmayız.
Kasayı saydım, bir akçe fazla çıktı. Bütün gece düşündüm, kimin hakkı bu. ¦ Senindir. > Benimse neden huzursuzum? Kapının önüne koyacağım, düşüren alsın. ¦ İkinci kez saysana. > Saydım. İki akçe fazla çıktı. Artık saymıyorum.
Sen gelmeden önce tam seni düşünüyordum. Yani, birini. Sana benziyordu. ¦ Kimdi? > Bilmiyorum. İyi biriydi. Bahşiş bırakmıştı. ¦ Ben olabilirim. > Olabilirsin. Bahşişten anlarız.
Yaşlandıkça müşterinin yüzünü değil, ne içtiğini hatırlıyorum. ¦ Ben ne içiyorum? > Sen içerken kapıya bakıyorsun. Bardağını hiç görmedim. ¦ Yüzler değişiyor zaten. > Değişiyor. İçki değişmiyor. Bir de dert.
Bugün üç kişi aynı fıkrayı anlattı. Üçüne de güldüm. Yanaklarım ağrıyor. ¦ Dördüncüsünü ben anlatayım. > Yapma! ... Tamam, anlat. Ama keçili olan değilse. ¦ Üçüncüde nasıl güldün? > Meslek. Fırıncı hamura bakar, ben fıkraya.
Karım “bir gün kapatalım, gezelim” dedi. “Nereye?” dedim. “Bir hana” dedi. ¦ Gidin. > Giderim, tezgâhın arkasına geçerim, kovarlar bizi. ¦ Hanı ben beklerim. > Üç günde ahır olur burası. Ama teklif güzel, yazdım aklıma.
Yağmur yağınca müşteri çok, laf az. Güneşte tersi. Bugün ikisi de az. ¦ Ben ikisini de getirdim. > Getirdin. Otur, ikisinden de koyayım sana. ¦ Yarın düzelir. > Yarın hep düzelir. Yarının işi o.`,
t:`Yetmiş yıldır tartarım. Altın, bakır, buğday. Bir tek dizim tartısız ağrıyor. ¦ Bir eczacı bul. > Buldum. Bana üç merhem sattı, ben ona iki kumaş. Dizim aynı, kumaş gitti. ¦ Otur, dinlen. > Oturan tüccar müşteri değil, eşyadır. Biri gelir fiyatımı sorar.
Sabah bir müşteri fiyatı sordu, pazarlık etmedi, ödedi, gitti. Bütün gün içim burkuldu. ¦ Kâr etmişsin. > Kâr ettim, ama kimse bana “insafsız” demedi. Eksik kaldı gün. ¦ Acelesi varmış. > Belki. Ya da ucuz verdim. O ihtimal uyutmaz beni.
Gözüm uzağı görmüyor artık. Yakını da görmek istemiyorum, defter orada. ¦ Ben okuyayım. > Oku. Yok, dur, üçüncü satırı okuma. Dördüncüyü de. Kapat sen onu. ¦ Uzakta ne vardı? > Gençken gemiler. Şimdi yalnız sesleri. Yetiyor.
Rakibim kepenk kapattı dün. Kırk yıllık. Sevineceğim sanıyordum. ¦ Ziyaretine git. > Gittim. “Fiyatların yüksek” dedi. Rahatladım, iyiymiş. ¦ Müşterisi sana kalır. > Kaldı. Hepsi ondan söz ediyor.
Bir çuval aldım, içinden bir çocuk oyuncağı çıktı. Sahibi iki ay ötede bir şehirde ağlıyor şimdi. ¦ Geri yolla. > Yolladım. Kervancı “buna taşıma almam” dedi. Tüccarlar arasında kalsın bu, adımız çıkar. ¦ Sakla, belki sorar. > Raftadır. Fiyatını soran oldu, “satılık değil” dedim. Kırk yılda ikinci kez.
Dün rüyamda bütün malı kaybettim. Uyandım, sevindim, saydım, eksik çıktı. ¦ Ne eksikti? > Bir makara ip. Rüyada onunla bağlıyordum gemiyi. ¦ Rüya ucuza gelmiş. > (Güldü.) Bunu deftere yazayım: “Rüya, bir makara.”
Yeğenim ticareti öğrensin dedim. İlk gün “bunu bedava versek ne olur” diye sordu. Hâlâ düşünüyorum. ¦ Ne dedin? > “Batarız” dedim. “Kaç günde?” dedi. Hesapladım, sandığımdan uzun sürüyor. ¦ Kov onu. > Kovmam. Belki o soruyu ben altmış yıl önce sormalıydım.
Bugün üç şey sattım, birini geri aldım. Kadın ağlıyordu, nişan bohçasıymış. ¦ İyi etmişsin. > Zarar ettim. İyi zarar. Defterde bir yer açmak lazım bunun için. ¦ Ticaret bu değil. > Değil. Akşam oldu, dükkân kapalıydı, sayılmaz.
Gençken yolun sonunu merak ederdim. Şimdi yolun başındaki o çeşmeyi. ¦ Suyu nasıldı? > Soğuktu. Acelem vardı, bir yudum aldım. Altmış yıldır ikinci yudumu düşünüyorum. ¦ Git, iç. > Üç yüz konak. Sen geçersen bir yudum da benim için iç.
Bir ipek geldi, elim değince konuşamadım. Fiyatını da söyleyemedim. Müşteri bekledi, gitti. ¦ Sakla kendine. > Neyime? Mezarda tartı yok. Ama bir hafta duracak, bakacağım. ¦ Kaça satacaksın? > Soran bir daha sormasın diye çok pahalı.
Elli yıl önce bir adama kötü mal sattım. Dün geldi, “hâlâ duruyor” dedi, teşekkür etti. ¦ Kötü değilmiş. > Kötüydü! Ya o çok iyi bakmış, ya ben o gün yalandan da kötüymüşüm. ¦ Söyledin mi? > Söyledim. “Biliyordum” dedi, “ucuza almıştım.”
Terazinin bir kefesine kuş kondu bugün. Bekledim. Müşteri de bekledi. ¦ Kaç para etti? > Uçunca terazi sallandı, sonra tam ortada durdu. İlk defa. ¦ Güzelmiş. > Güzeldi. Müşteri de almadan gitti, o da güzeldi.`};
