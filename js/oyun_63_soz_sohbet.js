/* LORD, HANCI VE TÜCCARLA UZUN SOHBET METİNLERİ (motor: oyun_63_sohbet.js)
   Lordun dört hâli vardır (sert, hesap, bilge, sen); hangisi olduğu şehrine göre değişmez biçimde seçilir.
   # kimlik | aşama (0 yeni tanıştınız · 1 tanışıyorsunuz · 2 eski dost) | başlık      > onun sözü   ~ anlatım   - senin sözün | puan | onun karşılığı
   Sözler her krallığa uysun: divan, meclis, din ve mezhep geçmez; lorda "efendim" denir. */
window.SB_SOZ={
sert:String.raw`
# s1 | 0 | Kılıcına bakar
~ Lord yüzüne değil, belindeki kılıca baktı.
> Kabzası aşınmış. Süs için taşımıyorsun demek. En son ne zaman çektin?
- Yolda, üç gün önce. Çekmeseydim burada olmazdım. | 3 | Kısa anlattın. Uzun anlatanların çoğu kılıcını çekmemiştir.
- Çekmemeye çalışırım efendim. | 2 | Bunu ya bir korkak söyler ya da bir usta. Hangisi olduğunu birazdan öğrenirim.
- Her gün çekerim, düşmanım çok. | -1 | Her gün çekilen kılıç körelir. Sahibi de.
> Bana gelen herkes cesaretinden söz eder. Sen korktuğun bir günü anlat.
- İlk çarpışmamda bacaklarım tutmadı. Yanımdaki beni itti, öyle yürüdüm. | 4 | (Bir süre sustu.) O itenlere kimse heykel dikmez. Adını biliyor musun?
- Adamlarımı kaybedeceğimi anladığım an. | 4 | Doğru korku. Kendi için korkan ölür, adamı için korkan komutan olur.
- Korktuğum olmadı. | -3 | O zaman ya çok gençsin ya da kötü bir yalancısın. İkisi de geçer, umarım.
> Sana bir mesele vereyim. Gece, dar geçit, iki yüz adamın var. Arkadan ses geliyor. Ne yaparsın?
- Ateşleri söndürtür, dinlerim. | 4 | Dinlersin. Çoğu hemen bağırır. Bağıran, sayısını da söylemiş olur.
- Arkaya en iyi adamlarımı yollarım. | 2 | Fena değil. Ama ya ses ön taraftan uzaklaştırmak içinse? Düşün bunu, yolda düşünürsün.
- Hücum ederim. | -1 | Neye? Sese mi? Ben bunu yapanların atlarını topladım bir kere, binicileri yoktu.
> Neden asker oldun peki? Süslü cevabı kapıdaki kâtibe ver, bana doğrusunu söyle.
- Başka bir şey bırakmadılar elimde. | 4 | Hm. Benim elimde de seçenek yoktu. İnsanlar bizi görünce seçtik sanıyor.
- Adım duyulsun istedim. | 2 | Dürüstsün. Adın duyulunca ne yapacaksın? Bunu düşünen azdır, o gün şaşırırlar.
- Para için. | 1 | Para için gelen, para bitince gider. Ama en azından ne zaman gideceğini bilirim.
> Yeter bu kadar. Bir daha gelirsen bana övgü getirme, haber getir.
- Haberin kötüsünü de getireyim mi? | 4 | Önce onu getir. İyi haberi herkes koşarak getiriyor zaten.
- Övecek bir şey bulursam söylerim. | 2 | (Dudağı kıpırdadı.) Bulursan ben de duymak isterim. Git şimdi.
- Emredersiniz. | 1 | Emretmedim. Aradaki farkı öğrenirsen anlaşırız.
# s2 | 1 | Yara sayımı
> Geldin mi? Otur. Bugün dizim ağrıyor, yağmur var demektir. Seninki nerende?
- Omzumda. Soğukta kolumu kaldıramam. | 3 | Yastık koy altına yatarken. Hekim söylemez bunu, asker söyler.
- Bedenimde değil efendim. | 4 | ... O ağrı yağmuru beklemez. Bilirim. Otur, otur.
- Yaram yok. | 0 | Şanslısın ya da hızlısın. İkisi de sonsuza kadar sürmez.
> Şu duvardaki kalkanı görüyor musun? Ortadan yarık. Neden astırdım sanıyorsun?
- Sizi kurtardığı için. | 3 | Beni değil. Arkamdakini kurtardı. Ben kaçmıştım yana. O gün bugündür ona bakarım.
- Yenildiğiniz günden kalma olabilir. | 4 | (Sana dikkatle baktı.) Bunu bilen üç kişi var. Dördüncüsü tahmin etti. Aferin.
- Heybetli duruyor. | -1 | Heybet mi? Yarık bir tahta bu. Heybeti sen gördün.
> Yendiğim savaşları anlatırlar, dinlerim, hiçbirini hatırlamam. Yenildiğimin her saatini bilirim. Sende de öyle mi?
- Öyle. Yüzleri bile duruyor. | 4 | Dursun. Onları unutan komutana adam vermem.
- Ben unutmaya çalışıyorum. | 2 | Çalışma. Gece gelirler o zaman, gündüz gelsinler, başa çıkması kolay.
- Henüz yenilmedim. | -1 | O zaman bu konuşmayı yarım bırakalım. Yenilince gel, tamamlarız.
> Askerin sana ne diyor, arkandan? Bilmiyorsan komutan değilsin, bilip de kızıyorsan hiç değilsin.
- “Uyumaz” diyorlar. Kızmıyorum. | 3 | Bana “Taş” derler. Aşçıbaşı buldu. Yirmi yıldır çorbamı o yapıyor, demek dargın değilim.
- Söyleyemem, ayıp bir şey. | 4 | (Kahkaha attı, dizini tuttu.) Söyleme! Ayıp lakap takılan komutanı severler. Kibarını takmışlarsa kork.
- Kimse bir şey diyemez. | -2 | Diyorlar. Sana söylemiyorlar. Tehlikeli olan bu.
> Bir gün barış olsa, gerçek bir barış, ne yaparsın? Ben düşündüm, bulamadım. Utandım biraz.
- Bir tarla alır, kötü eker, iyi uyurum. | 4 | Kötü ekmek... Güzel. Kimsenin ölmediği bir beceriksizlik. Yanına bir tarla da bana ayır.
- Bir ay sıkılır, kavga çıkarırım. | 3 | İşte benim korktuğum da bu. İkimizi ayrı şehirlere koysunlar.
- Barış olmaz efendim. | 1 | Olmaz. Ama soruyu sorduğum için teşekkür etmeliydin, kimse sormaz bize.
> Dizim sustu. Yağmur dinmiş olmalı. Ya da laf iyi geldi, hekime söyleme.
- Yine ağrırsa geleyim. | 4 | Ağrımadan gel. Ağrıyınca kötü ev sahibi olurum.
- Yağmur hâlâ yağıyor efendim. | 3 | Öyle mi? (Pencereye baktı.) Hm. Demek lafmış.
- İzninizle çekileyim. | 1 | Git. Omzunu sıcak tut, neren varsa.
# s3 | 2 | İki eski asker
~ Muhafızları dışarı yolladı. Kapı kapanınca omuzları biraz indi.
> Şimdi konuşabiliriz. Onların yanında dik durmak gerekiyor, sen beni yamuk da gördün.
- Ben de yanınızda dik durmuyorum zaten. | 4 | Fark ettim. İlk geldiğin gün mızrak yutmuş gibiydin.
- Dik hâlinizi de özlemişim. | 3 | Özleme, birazdan kapı açılır, yine gelir o.
- Rahat olun efendim. | 1 | Rahatım. Bu benim rahat hâlim. Fazlası yok, iki kaşım var, ikisi de çatık.
> Dün gece mektup yazacaktım, ölen bir çavuşun evine. On yedi yıl yanımdaydı. İki saat baktım kâğıda. Sen olsan ne yazardın?
- Nasıl öldüğünü değil, nasıl güldüğünü. | 4 | (Uzun sustu.) Kötü gülerdi. At gibi. Bunu yazacağım. Karısı bilir, ağlar, güler.
- Borcunuz varsa onu ödeyip kısa keserdim. | 2 | Para yolladım. Para geldi diye kapıyı açacak kadın, sonra anlayacak neden geldiğini.
- Onu kâtipler yazsın efendim. | -3 | On yedi yıl kâtibin yanında değildi. Benim yanımdaydı.
> Oğlum olsa sana verirdim, bir yıl yanında gezsin diye. Kılıcı burada da öğrenir. Başka şeyi öğrenemiyor burada.
- Neyi? | 4 | Kimsenin onun için kalkmadığı bir odaya girmeyi. Ben elli yaşında öğrendim, sayende diyelim.
- Bir yıl aç kalır, haberiniz olsun. | 3 | Kalsın! Ben açlığı kitaptan okuyan komutanlarla çok toplantı yaptım.
- Ben kimseye bakamam. | 0 | Bakma. Yanında yürüsün yeter. Zaten bakarak öğrenilir, bakılarak değil.
> Sana bir sır: savaştan önce hâlâ midem bulanıyor. Her seferinde. Elli kere, elli kere.
- Benim de elim terler. Eldiveni onun için takarım. | 4 | Soğuktan sanıyordum! Demek iki sahtekârız, ordular da arkamızda.
- O bulantı kesilirse korkun bence. | 4 | Hocam da bunu derdi. O öleli bunu ilk kez duyuyorum.
- Ben kimseye söylemem. | 2 | Bilirim. Söyleyecek adama söylemezdim.
> Bir gün karşı karşıya düşersek, sen orada, ben burada... Sancaklar emir dinler, bilirsin.
- O gün önce sizin yanınıza gelir, konuşurum. | 4 | Ben de çadırın önüne iki iskemle koydururum. Söz. Savaş bir saat bekler.
- Yavaş yürürüm. | 4 | (Güldü, sonra gülmedi.) Yavaş yürü. Ben de atımı kaybederim o sabah.
- Emir emirdir. | 0 | Emirdir. Bunu ben söyleyecektim, sen erken söyledin. Olsun.
> Hadi, kapıyı açtırıyorum. Kaşlarımı çatacağım, alınma.
- Ben de korkmuş gibi çıkarım. | 4 | Biraz fazla kork. Geçen sefer az korkmuştun, muhafızlar şüphelendi.
- Çatmasanız ne olur? | 3 | Bir gün deneriz. Bugün değil. Bugün vergi günü.
- Eyvallah. | 2 | Kendine dikkat et. Bunu da kapı açılmadan söyledim, duymadılar.
`,
hesap:String.raw`
# h1 | 0 | Terazi
~ Lord önündeki defterden başını kaldırmadan bir parmağıyla iskemleyi gösterdi.
> Otur. Bir insanın bana kaça mal olacağını ilk beş dakikada anlarım. Sen pahalı görünmüyorsun. Bu iyi mi, kötü mü?
- Ucuz alınan pahalıya gelir efendim. | 4 | (Başını kaldırdı.) Bunu tüccarlar söyler, askerler değil. Devam et.
- Ben satılık değilim. | 2 | Herkes bunu ilk dakikada söyler. İkinci dakikaya geçelim.
- Bir fiyat söyleyin, konuşalım. | 1 | Açık sözlü. Pazarlığa kötü başladın ama, ilk rakamı isteyen kaybeder.
> Kapıdan girerken pazardan geçtin. Ne gördün? Herkesin gördüğünü anlatma.
- Un satan adamın terazisi eğikti. Kimse bir şey demiyordu. | 4 | Hangi un satan? ... Adını söyleme, ben bulurum. Kimsenin bir şey dememesi teraziden kötü.
- Çocuklar meyve çalmıyordu. Korkuyorlar ya da toklar. | 4 | (Kalemini bıraktı.) Bunu bana üç müfettiş söyleyemedi. Tok olduklarını umuyorum. Bakacağım.
- Kalabalık, bereketli bir pazar. | -1 | Bunu kapıdaki tabela da söylüyor.
> Bana bir köprü teklif ettiler. Yarısı taş, ucuz; hepsi taş, iki katı. Hangisi?
- Hepsi taş. Yarım köprü iki kere yapılır. | 4 | Ben de bunu söyledim, hazine ağladı. Şimdi iki kişiyiz, hazine tek.
- Önce kimin geçeceğine bakarım. | 4 | İşte soru bu. Koyun geçecekse tahta yeter. Top geçecekse taş da yetmez.
- Ucuzunu yapın, kalanla başka iş görürsünüz. | 1 | Kâğıtta doğru. Selde yanlış. Kâğıt kuru yerde yazılıyor.
> Şunu merak ederim: akçen olmasa kaç dostun kalırdı? Say, acele etme.
- İki. Belki üç. | 4 | Çok iyi rakam. Ben bir buçuk buldum. Yarımın kim olduğunu düşünüyorum hâlâ.
- Denedim. Bir ara hiç yoktu akçem. Kalan kaldı. | 4 | Demek hesabın sağlaması yapılmış. Gıpta ettim.
- Hepsi kalırdı. | -2 | Hepsi. (Deftere bir şey yazdı, göstermedi.)
> Güzel. Vaktimin hesabını tutarım; seninle geçen kısım zarar yazılmadı.
- Kâr mı yazıldı? | 3 | Aceleci olma. “Alacak” sütununa yazdım, bakarız.
- Benim defterde de öyle. | 4 | Sen de mi defter tutuyorsun? Hm. Bir gün karşılaştıralım, eksik çıkan yemeği ısmarlar.
- Sağ olun. | 1 | Teşekkür masrafsızdır, çok kullan.
# h2 | 1 | Bir akçenin yolu
> Sen gelmeden önce bir akçeyi takip ettirdim. Bir ay boyunca. Nereye gitti sanırsın?
- Döndü dolaştı size geldi. | 4 | Tam olarak! On dört el değiştirmiş, vergi diye bana dönmüş. On dört kişiyi de doyurmuş gelene kadar.
- Birinin yastığının altına. | 3 | O ikinci akçeydi. Yastık altında öldü zavallı. Tek işe yaramadan.
- Meyhaneye. | 2 | Üç kere uğramış! Yalan yok, en neşeli durağı da orasıymış.
> Halk benim için cimri der. Duymuşsundur, kaçırma gözünü.
- Duydum. “Mum yerine ay ışığı kullanır” diyorlar. | 4 | (Güldü.) Bunu ben uydurdum! Cimri bilinen lorddan borç istemezler. Aramızda kalsın.
- Duydum ama ambarları da gördüm. Doluydu. | 4 | Kıtlık olursa o cimriliğe dua edecekler. Etmezlerse de doyacaklar.
- Hiç duymadım efendim. | -2 | Bu yalan sana kaça mal oldu? Bana güvenine mal oldu biraz.
> Gençken bir kere savurgandım. Bir gecede bir yıllık parayı harcadım. Pişman mıyım, bil.
- Değilsiniz. Gözünüz parladı. | 4 | Çalgıcılar, havai fişekler, nehirde kayıklar... Bir kere yaptım, bir daha gerek kalmadı. En kârlı gecemdir.
- Pişmansınız, yoksa bu kadar hesap tutmazdınız. | 3 | İyi mantık. Yanlış sonuç. Hesap tuttuğum için o geceyi kuruşuna kadar hatırlıyorum.
- Kiminle harcadınız? | 4 | ... İşte bunu soran olmadı şimdiye kadar. Onu deftere yazmamışım. İsim yok. Yeri boş.
> Bir mesele: iyi çalışan bir memurum hırsız çıktı. Küçük çalıyor, büyük kazandırıyor. Ne yaparsın?
- Kovarım. Küçüğü gören ötekiler büyüğünü çalar. | 3 | Rakamla değil, bulaşmayla düşündün. Doğru yol bu, pahalı da olsa.
- Yanıma çağırır, bildiğimi söylerim, bir şans veririm. | 4 | Yaptım bunu. Ağladı. On yıldır bir kuruş eksik çıkmadı. Korkudan mı, utançtan mı, hiç sormadım.
- Kazandırıyorsa göz yumarım. | -1 | Bir göz yumulur, sonra öteki. Sonra ikisi de kapalı bir lordun olur.
> Seninle konuşurken defteri kapatmışım. Fark ettin mi?
- Ettim. Başta kapatmazdınız. | 4 | Kapatmazdım. Bir kaçak var demek bende, senin tarafına doğru.
- Açık kalsaydı bana ne yazardınız? | 3 | “Geliri belirsiz, gideri yok, tutulsun.” Resmî dille sevgi budur.
- Açın isterseniz, ben beklerim. | 1 | Beklemenin de bir bedeli var. Bugün benden olsun.
# h3 | 2 | Gizli defter
~ Çekmecesinden küçük, eski bir defter çıkardı. Kilitliydi.
> Bunu kimseye göstermem. İçinde rakam yok. Tahmin et ne var.
- Borcunuz olan insanlar. Para değil. | 4 | (Defteri masaya bıraktı.) Yirmi yılda bunu ilk seferde bilen çıkmadı. Sen kaçıncı sayfadasın, onu da bil.
- Yaptığınız hatalar. | 4 | Onun için ayrı defter var, daha kalın. Ama yakın. Çok yakın.
- Sırlar. | 1 | Sırları yazan aptaldır. Aklımda tutarım, onlar çürümez.
> İlk sayfada bir değirmenci var. Çocukken beni sudan çıkarmış. Babam ona bir kese altın verdi. Almadı. Hâlâ rahatsızım.
- Neden almamış? | 4 | “Çocuk ucuz değil” demiş. O gün paranın almadığı bir şey olduğunu öğrendim. Çok kötü bir gündü, sayı saymayı yeni öğrenmiş bir çocuk için hele.
- Değirmenini bir gün ziyaret edin. | 4 | Gittim. Su değirmeni. Oturduk, su sesi dinledik. Bir iskemle kırıktı, yaptırdım. Fark etmiş mi bilmiyorum.
- Kaçırılmış bir kazanç. | -1 | Onun için mi, benim için mi? Düşün. Ben kırk yıl düşündüm.
> Sana yakıştırmadığım bir şey soracağım: hiç zengin olduğunu hissettin mi? Kasadan söz etmiyorum.
- Bir kere, ateş başında, herkes sağken. | 4 | Herkes sağken... Bu kalemi hiçbir maliyeci yazmaz. Yazmalı.
- Biri beni beklediğinde. | 4 | (Defteri açtı, bir satır yazdı, kapadı.) Çaldım bunu senden. Kaynağını belirttim.
- Hayır, hep eksik geldi. | 3 | Bana da. Eksiği sayınca tamamı görmüyor insan. İkimiz de meslek hastasıyız.
> Danışmanlarım senin için “ona fazla güveniyorsunuz” diyor. Rakam istediler. Ne diyeyim?
- “Şimdiye kadar zarar ettirmedi” deyin. | 4 | Dedim. Biri “daha ettirmedi” dedi. O adamı terfi ettirdim, ama seni de silmedim.
- Haklı olabilirler. Bana da öyle bakın. | 4 | Bunu bir dolandırıcı söylemez. Ya da çok iyisi söyler. Ben riske giriyorum, tarihe geçsin.
- Danışmanlarınızı değiştirin. | -2 | Şüphe eden danışman altın eder. Sana ters gelse de.
> Bir gün bu masada ben olmayacağım. Yerime gelene bu defteri verirler, açamaz, kırar. İçinde senin adını görecek.
- Ne yazıyor karşısında? | 4 | “Ödenmedi.” Sevinme, borçlu olan benim. Uzun geceler için.
- Kilidin yerini bana söyleyin, ben anlatırım ona. | 4 | Anahtar kırık iskemlenin altında. Değirmenci bilir. Şimdi sen de.
- Daha çok var o güne. | 2 | Rakamla kırk yıl. En iyi ihtimalle. Bak, güldüm.
> Şimdi git. Vakit doldu, hem de çoktan. Bugün saymadım.
- İlk defa mı? | 4 | İkinci. Birincisi nehirdeki geceydi.
- Ben saydım: bir akşam. | 3 | Yuvarlak rakam. Kabul.
- Faiziyle geri veririm. | 3 | Faizini şimdiden aldım. Hadi.
`,
bilge:String.raw`
# b1 | 0 | Sessiz karşılama
~ Lord pencerenin önünde bir saksıya su veriyordu. Bitirene kadar dönmedi.
> Bekledin. İyi. Bekleyemeyenle konuşmam, o zaten kendi cevabını getirmiştir. Sen soru mu getirdin, cevap mı?
- İkisi de yok, kulağımı getirdim. | 4 | Ender bir armağan. Herkes ağzını getiriyor, bir de kılıcını.
- Bir soru: neden bu saksıya kendiniz su veriyorsunuz? | 4 | Bütün gün emir veriyorum, kimin yaptığını görmüyorum. Bunu görüyorum. Bak, içti bile.
- Bir isteğim var. | 0 | İstek acele eder. Otursun biraz, biz konuşalım, belki vazgeçer.
> Çok yol gezmişsin. Sana yolda en doğru sözü kim söyledi? Bilginleri sorma, onları ben de okudum.
- Bir çoban. “Sürü önden değil, arkadan güdülür” dedi. | 4 | (Gülümsedi.) Kırk kitap yazılmış bunun üstüne, hepsi daha uzun, hiçbirinde koyun yok.
- Bir çocuk. “Neden hep gidiyorsun?” dedi. | 4 | Sen ne dedin? ... Demek hâlâ düşünüyorsun. İyi soru böyle olur, yolda yanında yürür.
- Hatırlamıyorum. | 1 | Hatırlamadığını söylemek de doğru bir söz sayılır.
> Şehrimde iki komşu bir ağacı paylaşamıyor. Gövde birinin bahçesinde, gölge ötekinin. Kime verirsin?
- Ağacı birine, gölgeyi ötekine bırakırım. Zaten öyle. | 4 | Zaten öyle! Üç duruşma sonunda ben de buraya vardım. Bazen adalet, kimseye bir şey yapmamaktır.
- Birlikte bir sıra yaptırırım gölgesine. | 4 | Bir sıra... Bunu düşünmemiştim. Marangozu çağırın. Hayır, dur, sen gidince çağırırım.
- Keserim, kavga biter. | -3 | Kavga biter. Gölge de biter. Sonra güneşten kavga ederler.
> Gençler bana gelip “dünyayı değiştireceğim” diyor. Ben de öyle derdim. Sen ne diyorsun?
- Geçtiğim yeri bozmasam yeter diyorum. | 4 | Zor işi seçmişsin. Değiştirmek kolay, herkes yapar. Bozmamak ustalık.
- Hâlâ değiştireceğimi söylüyorum. | 3 | Söyle. Ben sustuğum için pişmanım. Sen susana kadar biraz değişir belki.
- Dünya beni değiştirdi efendim. | 4 | (Başını eğdi.) Bunu bu yaşta söylemen beni üzdü. Doğruluğuna üzüldüm.
> İsteğin var mıydı, unuttuk. Bak, vazgeçti galiba.
- Vazgeçti efendim. Yerine başka bir şey aldım. | 4 | Ben de bir sıra aldım. Kârlı çıktık.
- Bir dahakine kalsın. | 3 | Kalsın. Bekleyen istek olgunlaşır, ya da çürür, ikisi de bilgi verir.
- Yok, yalnız dinlemek güzeldi. | 3 | Yine gel. Saksı da seni sevdi, yaprağını çevirmiş.
# b2 | 1 | Kaybolan kelime
> Bugün bir kelimeyi unuttum. Çok kullandığım bir kelime. Bütün sabah aradım. İnsan kendi evinde kaybolur gibi oluyor.
- Neye benziyordu? | 4 | İçinde bir kapı vardı... Aralık bir kapı. (Durdu.) “Misafir.” İşte! Sen girince geldi aklıma!
- Aramayı bırakın, kendi gelir. | 3 | Atımı da öyle bulmuştum bir kere. Kelimeler de otlamaya gidiyor demek.
- Yaşlılıktandır. | -2 | Olabilir. Ama bunu kapıdan girer girmez söylemek de gençliktendir.
> Yaşlandıkça ne kolaylaşıyor, ne zorlaşıyor, sana söyleyeyim mi? Sen önce tahmin et.
- Affetmek kolaylaşıyor, merdiven zorlaşıyor. | 4 | (Uzun güldü.) Tam tersi! Merdivene alıştım, affetmek hâlâ zor! Ama cevabın benimkinden güzel, onu kullanacağım.
- Kaybetmek kolaylaşıyordur. | 3 | Hayır evlat. O hiç kolaylaşmıyor. Yalnız insan bağırmamayı öğreniyor.
- Hepsi zordur herhalde. | 1 | Uyanmak kolay, mesela. Dörtte ayaktayım. Horoz bana bakıp ötüyor.
> Bir hükmümü geri aldım bu hafta. Yıllar önce verdiğim bir hüküm. Halk “lord yanılmış” diyor. Ne düşünürsün?
- Yanılmayan değil, dönen güven verir. | 4 | Bunu gece yatarken kendime söylüyordum, sesim inandırıcı gelmiyordu. Seninki geldi.
- O adama ne oldu? | 4 | ... Bunu soran ilk kişisin. Evine döndü. Köpeği tanımış. Ben o köpeği düşünüyorum günlerdir.
- Lord yanılmamalı, saygınlık gider. | -1 | Saygınlık gitti biraz, evet. Adam da eve gitti. Terazide hangisi ağır, sen tart.
> Kitaplarımdan birini versem hangisini alırdın? Kalını mı, incesi mi, yoksa şu yanığı mı?
- Yanık olanı. Biri kurtarmış onu. | 4 | Ben kurtardım. On yaşındaydım. Elimde izi var hâlâ. İçinde ne yazdığını çok sonra okudum, önemsiz bir şeymiş. Yine de.
- İncesini, bitiririm. | 3 | Dürüst okur! Kalınını alanların hiçbiri geri getirip “bitti” demedi.
- Kitap taşıyamam efendim, yol uzun. | 1 | O zaman bir cümle vereyim, ağırlık yapmaz: “Varınca otur.” Bu kadar.
> Bugün kelimemi buldun, hükmümü taşıdın. Ben sana ne vereyim?
- Bir dahaki sefere bir hikâye. | 4 | Bir tane var, sonu yok. Belki sen gelene kadar biter.
- Verdiniz zaten. | 3 | Ne verdim? ... Bak, unuttum. Sen hatırla ikimizin yerine.
- Bir kese akçe fena olmazdı. | 0 | (Güldü.) Akçe unutulmayan tek kelime. Bugünlük bende kalsın.
# b3 | 2 | Sonu olmayan hikâye
~ Pencerenin önünde artık iki iskemle duruyordu.
> Birini senin için koydurdum. Soranlara “saksı için” dedim. Gel, güneş birazdan şuraya gelecek.
- Saksı kıskanmasın. | 4 | Kıskandı, iki yaprak döktü. Olsun, o da insan sevmeyi öğrensin.
- Söz verdiğiniz bir hikâye vardı. | 3 | Var hâlâ. Ama önce güneş gelsin, gölgede anlatılmaz o.
- Zahmet etmişsiniz. | 1 | Zahmet değil. Bir iskemle beklerken de işe yarıyor, boş olduğunu hatırlatıyor.
> İki kardeş varmış. Biri gitmiş, öteki kalmış. Yıllarca ikisi de “asıl zor olanı ben yaptım” demiş. Sence hangisi?
- Kalan. Her gün gideni de taşımış. | 4 | (Ellerine baktı.) Ben kaldım. Kardeşim gitti. İlk defa biri bana bunu söyledi, hikâye sanarak.
- Giden. Dönecek yüzü kalmamış. | 4 | Hiç dönmedi. “Yüzüm yok” diye haber yollamış bir kere. Anlamadıydım. Şimdi anladım.
- İkisi de inatçıymış. | 3 | Aile hastalığı. Hikâyenin en doğru yeri bu belki de.
> Hikâyenin sonunu bilmiyorum, çünkü kapı hâlâ çalınmadı. Sen yoldasın. Bir gün ona benzer birini görürsen...
- Ne söyleyeyim? | 4 | “İskemle boş” de. Anlar. Anlamazsa o değildir, ona da selam söyle.
- Nasıl tanırım? | 4 | Yürürken sol elini cebinde tutar. Yağmurda şapkasını çıkarır. Annem ona çok kızardı.
- Çok zaman geçmiştir. | 0 | Geçti. Ama kapının bundan haberi yok, her sabah çalınacakmış gibi duruyor.
> Sana bir şey danışayım. Yerime kimin geçeceğini soruyorlar. En akıllısı mı, en merhametlisi mi?
- En çok dinleyeni. | 4 | Aralarında bir tane var. Kimse onun adını vermedi, “hiç konuşmuyor” dediler. Hah.
- Merhametlisi, aklı ödünç alır. | 4 | Aklı ödünç alır... Merhameti kimse vermez ödünç. Doğru. Yarın bunu söyleyeceğim, senin adını vermeden.
- Güçlüsü, yoksa ikisini de yerler. | 2 | Bunu hesaba katmalıyım. Hoşuma gitmeden katacağım.
> Güneş gitti. Bak, konuşurken hiç fark etmedik. Eskiden ben o çizgiyi takip ederdim, saat gibi.
- Yarın yine gelir. | 3 | Gelir. O sadıktır. Sen de fena değilsin.
- Karanlıkta da konuşulur. | 4 | Mum yaktırmayalım o zaman. Karanlıkta yaşım belli olmuyor, seninki de.
- Kalkayım artık. | 1 | Kalk. Yavaş kalk ama, iskemle alışsın.
> Giderken arkana bakma. Bakarsan ben de el sallarım, muhafızlar görür, dedikodu olur.
- (Kapıda dönüp baktın.) | 4 | (El salladı. Muhafızlar gördü.)
- Bakmam. Ama gelirim. | 4 | Ondan iyisi yok. İskemleyi kaldırtmıyorum.
- Baş üstüne. | 1 | Söz dinliyorsun bugün. Yorulmuşsun demek, yolda uyu biraz.
`,
sen:String.raw`
# n1 | 0 | Sofraya buyur
~ Lord ağzında bir üzümle seni karşıladı, eliyle “bekle” işareti yaptı, yuttu.
> Hah! Yeni bir yüz! Bana iki haftadır aynı on kişi bakıyor. Çabuk, komik bir şey söyle, yoksa seni de onlardan sayarım!
- Kapınızdaki nöbetçi uyuyordu, ben de selam verip geçtim. | 4 | Hangisi? Bıyıklı mı? O uyumuyor, öyle bakıyor! ... Dur, uyuyor muydu gerçekten? (Kahkaha attı.)
- Ben komik değilim, atım komiktir. | 3 | O zaman atı çağırın! Neden bana binicisini gönderiyorlar hep?
- Buraya şaka için gelmedim. | -1 | İşte on birinci! Aynı yüz! Neyse, üzüm al, tatlandırır.
> Sana bir soru: hayatında yediğin en kötü yemek? İyi yemekleri herkes anlatıyor, bıktım.
- Kuşatmada kemer haşladık. | 4 | Kemer mi! Tokası çıktı mı bari? ... Dur, gülüyorum ama gülmemem lazım. Gel, otur, şunu ye, ne olur ye.
- Kendi pişirdiğim ilk pilav. Tencereyle birlikte gömdük. | 4 | Cenaze töreni de yaptınız mı? Ben gelirdim! Çelenk yollardım!
- Sizin aşçının çorbasını daha tatmadım. | 3 | OH! Duydun mu Usta?! Bu misafir seni kapıdan vurdu! Yaşasın!
> Gel sana bir kumar öğreteyim. Parasız. Kaybeden, kazanana bir sırrını söyler. Tek mi çift mi?
- Tek. | 3 | Çift! Kaybettin! Hile yaptım ama kaybettin! Hadi, sırrını sonraya sakla, faizlensin.
- Çift. | 3 | Tuh! Çift! Peki, sır: yükseklikten korkarım. Balkonda hep iki adım geride dururum, halk “ne ağırbaşlı” diyor.
- Kumar oynamam. | 0 | Akıllısın. Sıkıcı ama akıllı. Ben ikisini yan yana hiç başaramadım.
> Bana niye geliyor insanlar biliyor musun? Güldürüyorum diye değil. Gülerken imza attırıyorlar. Ben de biliyorum, onlar bilmiyor bildiğimi.
- O zaman ben imzasız çıkayım bugün. | 4 | (Bir an sustu. Üzümü tabağa geri koydu.) Hoşuma gitti bu. Bak, gerçekten hoşuma gitti.
- Ne imzaladınız en son? | 3 | Bir heykel. Benim heykelim. At üstünde. Balkondan korkan adamın at üstünde heykeli!
- Benim de bir kâğıdım var aslında. | -1 | Tabii var! Hepinizin var! Ver, ver, gülerken okuyayım.
> Tamam, sevdim seni. Yarın yine gel. Ya da öbür gün. Ne zaman gelirsen kapıdaki uyuyordur.
- Uyandırmadan geçerim. | 4 | Geç! Terfi ettireceğim onu, bu kadar güzel misafir geçiriyor!
- Bir dahakine sır borcumla geleyim. | 4 | Unutmam! Borçları unuturum, sırları unutmam!
- Vaktim olursa. | 0 | Vakti olmayanın tadı da olmaz. Hadi, üzüm al yanına.
# n2 | 1 | Balkon meselesi
> Geldin! Kimseye söyleme, bir kaçış planım var: şu toplantıdan kurtulacağım. Sen “acil haber” getirdin. Getirdin, değil mi?
- Getirdim. Çok acil. İçeriğini yolda uydururum. | 4 | Yaşa! (Yüksek sesle) Çok acil bir haber! Beyler, devam edin, ben... çok acil!
- Ne kadar acil olsun? | 4 | Orta karar! Savaş deme, sevinirler, yarın sabaha kalırız!
- Toplantı önemli olabilir efendim. | -1 | Konu: hangi renk perde. Üç saattir! Kırmızı dedim, “hangi kırmızı” dediler!
> Oh. Hava. Şimdi bak, halk aşağıda. Bana el sallıyorlar. İki adım geride duruyorum, gördün mü?
- (Yanına geçip bir adım önde durdun.) Tutunun bana. | 4 | (Kolunu tuttu. Bir adım attı. Bir daha.) ... Aa. Çeşme oradaymış. On yıldır burada, çeşmeyi ilk kez görüyorum.
- Böyle de görünüyorsunuz. | 2 | Yarım görünüyorum! Halkın yarısı beni kafadan ibaret sanıyor!
- Düşen olmamış mı hiç? | -2 | NEDEN SORDUN BUNU! (Bir adım daha geri gitti.)
> Babam bu balkondan konuşma yapardı. Sesi meydanın öbür ucuna giderdi. Benimki ön sıraya bile zor gidiyor, ön sıra da gülüyor.
- Babanız konuştuğunda gülen var mıydı? | 4 | ... Hiç. (Uzun baktı aşağıya.) Hiç yoktu. Korkarlardı. Bunu hiç bu yandan düşünmemiştim.
- Gülen halk isyan etmez. | 3 | Bunu perde heyetine söyle! Hayır, söyleme, not alırlar!
- Daha yüksek konuşun. | 0 | Denedim. Güvercinler kalktı, halk alkışladı, güvercinler için.
> Bugün aşağıda bir kadın bana bağırdı: “Lordum, sokağımız çamur!” Herkes sustu. Ben de güldüm, alışkanlık. Sonra yüzünü gördüm.
- Gidelim, bakalım o sokağa. Şimdi. | 4 | Şimdi mi? Çizmem yok! ... Getirin çizmemi! Bak, ilk kez gerçekten acil bir şey oldu.
- Özür dilemek için geç değil. | 4 | Yarın yollatacaktım. Kendim gideceğim. Gülmeden. Zor olacak, bana dirsek at gülersem.
- Herkesi memnun edemezsiniz. | -1 | Bunu bana her gün söylüyorlar, imza atarken.
> Seninle gülünce imza atmadığımı fark ettim. Kaç oldu? Üç mü, dört mü gelişin? Bir şey istemedin.
- İstiyorum: o çeşmeye yakından bakalım. | 4 | (Kahkaha attı, sonra ciddileşti.) Olur. Yarın. Ben, sen, bir de çeşme. Muhafızlar uyusun.
- Sır borcum duruyor daha. | 4 | Duruyor! Söyle bakalım! ... (Kulağına eğildin. Gülmedi. Omzuna hafifçe vurdu.) Tamam. Bende bu.
- Sırası gelince isterim. | 2 | Hah, dürüst misafir! Sırası gelince söyle, ama gülerken söyleme.
# n3 | 2 | Güldürmediği gün
~ Sofra kuruluydu ama tabaklara dokunulmamıştı. Lord bir kadehi çevirip duruyordu.
> Bugün şaka yok. Söylemedi deme. Kapıdan geri dönebilirsin, kırılmam.
- (İskemleyi çekip oturdun.) | 4 | ... Sen de tuhafsın. Eğlence yokken gelen misafir görmemiştim, tarifesini bilmiyorum.
- Ne oldu? | 3 | Hiçbir şey. En kötüsü bu. Hiçbir şey olmadı ve ben sabah kalkamadım.
- Ben güldüreyim o zaman. | 1 | Gülme sırası sende değil. Bugün kimsede değil. Ama otur.
> İnsanlar beni neşeli sanıyor. Neşeli olmak bir iş, biliyor musun? Sabah kalkıyorum, giyiniyorum, neşemi takıyorum. Bugün bulamadım yerinde.
- Bırakın bulunmasın bir gün. Size bakmaya geldim, ona değil. | 4 | (Kadehi durdurdu.) Bunu bir yere yazmam gerek. Yazma. Aklımda kalır bu.
- Ben de öyle günlerde kılıcımı bilerim. İşe yaramaz ama ses çıkar. | 4 | Ses çıkar... Evet, sessizliği kötü bugünün. Şu çatalla tabağa vurayım, sen de vur.
- Herkesin kötü günü olur. | 0 | Olur. Herkesinki de bana anlatılıyor. Benimki kime anlatılacak?
> Soytarım öldü geçen yıl. Yaşlıydı. Ben çocukken beni güldürürdü, sonra yıllarca ben onu güldürmeye çalıştım. Bir kere güldü. Biliyor musun neye?
- Neye? | 4 | Düştüm. Merdivenden. Gerçekten düştüm! Yirmi yıl şaka yaptım, adam düştüğüme güldü! (Güldü. Gözünü sildi.)
- Son nefesinde mi? | 3 | Yok, bir salı günü. Kimsenin hatırlamayacağı bir salı. Ben hatırlıyorum.
- Başınız sağ olsun. | 2 | Sağ ol. Bunu yüz kişi söyledi, sen otururken söyledin. Aynı değil.
> O bana derdi ki: “Lordum, insan güldürdüğüne değil, yanında susabildiğine dosttur.” Ben de şaka sanıp gülmüştüm.
- (Sustunuz. Uzunca.) | 4 | ... Bak. Oldu. Şaka değilmiş.
- Akıllı adammış. | 3 | Bütün sarayın en akıllısıydı, çıngıraklı şapkayla geziyordu. Kimse fark etmedi. O etmişti fark etmediğimizi.
- O şapka duruyor mu? | 4 | Duruyor. Şurada. Yalnızken takıyorum bazen. Kimseye... tak hadi. Sana yakıştı. Çok kötü yakıştı!
> Biraz açıldım. Üzüm? Dokunmamışım bütün gün, bak, küsmüş.
- Yarı yarıya. | 4 | Yarı yarıya. İlk geldiğin gün de üzüm vermiştim, hatırlıyor musun? Komik bir şey istemiştim senden.
- Siz yiyin, aç kalmışsınız. | 3 | Bir lord aç kalmaz, unutur. İkisi farklı. Yiyorum, bakma öyle.
- Tokum. | 0 | O zaman ben iki kişilik yerim, bir seninle bir o ihtiyarla.
> Neşemi buldum galiba. Masanın altına düşmüş. Yarın takarım. Bugün böyle kalsın, olur mu?
- Olur. Böyle de iyi. | 4 | Böyle de iyi. (İlk defa seni kapıya kadar kendi geçirdi.)
- Yarın takmasanız da gelirim. | 4 | Bak bunu söyledin ya, yarın takmam mümkün değil artık, kendiliğinden gelir.
- Halk sizi neşeli ister ama. | -2 | İster. Yarın yine isteyecek. Bir gün de ben istemeyeyim dedim.
`,
genel:String.raw`
# g1 | 0 | Harita masası
~ Büyük bir haritanın üstüne eğilmişti. Bir köşesini kadehle, bir köşesini senin elinle tutturdu.
> Bas şuraya. Hah. Bu haritayı çizen adam buraya hiç gelmemiş. Dağı yanlış yerde. Sen gördün mü o dağı?
- Gördüm. İki günlük yol daha doğuda. | 4 | (Kalemi sana uzattı.) Çiz. Haritacı alınır, dağ sevinir.
- Gördüm ama sisliydi, yemin edemem. | 4 | “Yemin edemem.” Bu odada bu cümleyi kuran kaç kişi var, bilsen.
- Haritacı bilir efendim. | -1 | Haritacı para bilir. Dağa çıkan sensin.
> Harita bakınca her şey benim gibi duruyor. Pencereden bakınca hiçbir şey. Hangisine inanayım?
- Pencereye. | 3 | Pencereden bir avlu, iki tavuk görünüyor. Demek benim gerçek ülkem iki tavuk.
- İkisinin arasındaki yola. | 4 | O yolu ancak yürüyen bilir. Beni bir gün yürüt, tanınmadan. Ciddiyim.
- Haritaya, o imzalı. | 1 | İmzalı yalan. Çok gördüm, çoğunu ben imzaladım.
> Şu boş yer var ya, “bilinmiyor” yazıyor. Çocukken en çok orayı severdim. Senin sevdiğin yer neresi?
- Az önce kalktığım yer. Hep özlüyorum. | 4 | Tersine bir yolcu! Gidince özleyen değil, kalkınca özleyen. Ayağın ileri, başın geri.
- Ben de boş yerleri severim. | 3 | O zaman ikimiz bir gün oraya gider, “biliniyor” yazarız, sonra pişman oluruz.
- Sevdiğim yer yok. | 1 | Var da adını koymamışsın. Haritada da öyledir, adı olmayan yer yok sanılır.
> Elini çekebilirsin, harita kıvrılsın. Bugünlük dünya bu kadar.
- Dağı düzelttik hiç olmazsa. | 4 | Düzelttik. Yüz yıl sonra biri oraya bakıp yolunu bulacak, bizi bilmeyecek. Güzel iş.
- Yine lazım olursa el veririm. | 3 | El değil, göz ver. El çok burada.
- İzninizle. | 1 | Güle güle. Doğuya gidersen dağa selam söyle.
# g2 | 0 | Yemek denetçisi
> Dur, yeme! (Tabağına uzanan elini tuttu, sonra güldü.) Şaka ettim. Ama yüzün iyi bir cevap verdi. Zehirden mi korktun, ayıptan mı?
- Ayıptan. Zehir hızlı geçer. | 4 | (Güldü.) Ayıp torunlara kalır! Ye, ye, ikisinden de yok içinde.
- Zehirden. Bir kere başıma geldi. | 4 | Kimin sofrasında? ... Söyleme. Tabakları değişelim, içim rahat etsin.
- Hiç korkmadım. | -1 | Elin geri kaçtı ama. Dilin duymamış, elin söyledi.
> Her lokmamı önce bir çocuk tadıyor. On dört yaşında. Adını bugün öğrendim. İki yıldır benim için ölmeye hazır, ben adını bugün öğrendim.
- Neymiş adı? | 4 | Söyledim, utandı. “Söylemenize gerek yok” dedi. İşte orada lokma boğazımda kaldı.
- Onu başka işe verin. | 4 | Verdim, bu sabah. Bahçeye. Şimdi yemekleri kendim tadıyorum. Bir garip hissediyorum, uyanık.
- Kural böyledir efendim. | -2 | Kuralı ben koydum. Kuralın arkasına saklanınca kendi arkama saklanmış oluyorum.
> Sen yolda kime güvenip yiyorsun?
- Benimle aynı kaptan yiyene. | 4 | (Tabağını ortaya itti.) O zaman ortadan yiyelim. Teşrifat görmesin.
- Kendi pişirdiğime. | 2 | Yalnızlığın tarifi bu. Tuzu da eksiktir onun.
- Açsam sormam. | 3 | En doğru cevap. Sormak, tokların işiymiş demek.
> Bu balığın adını biliyor musun? Ben de bilmiyorum. Aşçı fark etmesin.
- Biz ona ad koyalım. | 4 | “Ortak kaptan” olsun adı. Yarın emir veririm, her hafta pişsin.
- Güzelmiş, adı olmasa da. | 3 | Birçok iyi şey öyle.
- Sazandır belki. | 2 | Sazan! Aşçıya “sazan güzeldi” derim, şaşkınlığını seyrederim.
# g3 | 0 | Uyku tutmayan
~ Vakit geçti. Lord seni gecelikle, elinde bir şamdanla karşıladı.
> Uyuyamadım. Senin şehirde olduğunu söylediler, “bir yolcu uyanıktır” dedim. Yanıldım mı?
- Uyanıktım. Yolcu ilk gece uyumaz. | 4 | Neden? ... Ha. Seslere alışana kadar. Ben otuz yıldır buradayım, alışamadım.
- Uyuyordum ama iyi ki uyandırdınız. | 2 | Yalan ama sıcak bir yalan. Otur, battaniye al.
- Sabah olsa daha iyiydi. | -2 | Sabah lord oluyorum. Gece bu hâlim var, onu göresin istedim.
> Yatınca bütün gün verdiğim kararlar tavana diziliyor. En sondaki hep en küçüğü oluyor. Bu gece: bir çocuğa kaş çattım. Nedenini hatırlamıyorum.
- O çocuk da uyanıktır belki. | 4 | (Şamdan titredi.) Bunu düşünmemiştim. Yarın ilk iş onu bulduracağım. Kaş çatmadan.
- Çocuklar unutur. | 1 | Ben unutmadım. Elli yıl önce bana çatılan bir kaşı hâlâ tarif edebilirim.
- Büyüklerini de mi dizersiniz? | 3 | Büyükler için kâtip var, danışman var, bahane var. Küçükler sahipsiz.
> Sen gece ne yaparsın, tavan sana ne diyor?
- Benim tavanım gökyüzü. Pek konuşmaz. | 4 | Kıskandım. Bu tavanda dedem bakıyor aşağıya, boyalı, ayıplıyor.
- Eski arkadaşları sayarım. | 4 | Sayı tutuyor mu? ... Tutmaz tabii. Benimki de tutmuyor.
- Düşünmem, uyurum. | 0 | Bir gün bana bunu öğretmeni emredeceğim. Emirle uyunuyorsa.
> Bak, esnedim. Gördün mü? Otuz danışman bunu yapamadı.
- Sıkıcı konuşuyorum demek. | 4 | (Gülerken bir daha esnedi.) En iyi uyku ilacı, güvendiğin birinin yanında sıkılmaktır.
- İyi uykular efendim. | 3 | Sana da. Sesini alçaltarak çık, dedem uyanmasın.
- Yarın yine esnetirim. | 3 | Söz mü? Şamdanı kapıya koydururum.
# g4 | 1 | Çizilmiş bir tablo
> Şu duvardaki yüz kim, tahmin et. Yapan usta “sizsiniz” dedi. Aynaya baktım, sonra ona baktım, akraba bile değiliz.
- Burnunuzu düzeltmiş. | 4 | (Kahkahayı bastı.) Düzeltmiş! Burnumu dedemden aldım, o adam geldi geri aldı!
- Gözleri sizin. | 4 | Gözler... Evet. Onu düzeltememiş demek. Ya da cesaret edememiş.
- Çok benziyor. | -2 | Bak bana. Bir daha bak. Bu kadar kibar olma, yaşlanırsın.
> Usta bana “torunlarınız sizi böyle hatırlasın” dedi. Torunlar beni hiç görmemiş olacak ama şu adamı tanıyacaklar. Tuhaf bir hırsızlık.
- Yanına bir satır yazdırın: “Burnu daha büyüktü.” | 4 | YAZDIRIYORUM! Kâtip! ... Bu ülkede yazılmış en doğru satır bu olacak.
- Seslerini bırakabilse insan. | 4 | Ses... Annemin sesi nasıldı, onu unutuyorum artık. Yüzünü duvarda görüyorum, konuşmuyor.
- Güzel hatırlansın, ne zararı var? | 1 | Zararı yok. Yalnız ben orada olmuyorum.
> Seni çizseler nasıl çizilsin isterdin?
- Arkamdan, giderken. | 4 | Çoğu insan seni zaten öyle tanıyor. Ben önden de gördüm, haberin olsun.
- Yanımda dostlarımla. | 4 | Kalabalık tablo, pahalı. Ama usta beğenir, burun çok.
- Zaferle, at üstünde. | 0 | Hepimiz at üstünde. Atlar bir gün şikâyet edecek.
> Kaldırtmayacağım tabloyu. Bakıp bakıp “demek sen olacaktım” diyorum. Eğlenceli.
- O size bakıp ne diyor acaba? | 4 | “Keşke o burun bende olsaydı.” Bence. Bugünden sonra öyle diyecek.
- Siz ondan iyisiniz. | 3 | Söyle bunu ona, kibirlendi son günlerde.
- Usta ödülünü aldı mı? | 2 | Aldı. Güzel yalan ucuz değil.
# g5 | 1 | İki aday
> Bir işim var, üç gündür karar veremiyorum. Kale kapısına iki aday: biri hiç hata yapmamış, öteki bir kere kapıyı açık unutmuş. Kimi alayım?
- Unutanı. Bir daha ömrü boyunca iki kere bakar. | 4 | Ben de içimden onu diyordum, dilim ötekini söylüyordu. Dilimi azarlayacağım.
- Hiç hata yapmayan sakladıysa? | 4 | (Kaşını kaldırdı.) Sordum. “Yapmadım” dedi, çok çabuk. Hm. Çok çabuk.
- Hatasızı, kapı şakaya gelmez. | 2 | Aklın yolu bu. Aklın yolundan yürüyen çok, kapılar yine de açık kalıyor.
> Senin en büyük hatan neydi? Merak ettiğimden değil. Tamam, ettiğimden.
- Birine geç inandım. | 4 | Geç inanmak... Bende tersi. Birine erken inandım. Ortalamamız doğru çıkıyor.
- Yanlış yoldan götürdüm adamlarımı. | 4 | Kaç kişi? ... Söyledin ya, kapı sende olsa açık kalmaz artık.
- Düşünmem lazım. | 0 | Düşün. Hazır cevabı olmayan hata, en taze olandır.
> Bana kimse hatasını söylemiyor. Hepsi “sayenizde iyiyiz” diyor. Dün bir çeşme çöktü, “sayenizde” dediler.
- Çeşme için size kızan olursa bana yollayın. | 3 | Kızan olsa öpeceğim. Çeşmeyi öğrenmem iki hafta sürdü, sırılsıklam bir köpekten anladım.
- Ben söyleyeyim: nöbetçileriniz geç değişiyor. | 4 | (Doğruldu.) Ne kadar geç? ... İşte bu. İşte bu ya! Üç yıldır biri bunu söylesin diye bekliyorum!
- İnsanlar korkar efendim. | 2 | Biliyorum. Ben de onların korktuğundan korkuyorum. Sarmaşık gibi.
> Unutanı alıyorum. Kapıya bir de çan astıracağım, senin fikrin say.
- Çanı açık unutursa? | 4 | (Bir an baktı, sonra masaya vurup güldü.) Git! Git, üç gün daha uyuyamayacağım!
- Hayırlısı olsun. | 2 | Hayırlısı kapalısı.
- Bir gün o kapıdan geçerim. | 3 | Geç. İki kere bakar sana, alınma.
# g6 | 2 | Bir akşamlık yer değiştirme
~ Lord ayağa kalktı, sana kendi koltuğunu gösterdi, kendisi senin iskemlene oturdu.
> Otur. Bir bardak suyun soğuması kadar. Söyle bakalım, oradan nasıl görünüyorum?
- Yorgun. | 4 | (Gülümsemesi yavaşça gitti.) Oradan görünüyor demek. Ben herkes yalnız koltuğu görür sanıyordum.
- Küçük. Bu koltuk herkesi küçültüyor. | 4 | Marangoz bilerek yapmış. Dedem emretmiş. Kaç insanın bana çocuk gibi baktığını şimdi anladım.
- (Oturmadın.) Yerim burası, iyiyim. | 2 | Reddeden ilk kişisin. Kabul edenler de zaten çok hızlı oturuyor.
> Şimdi ben senim. “Efendim, yoldan geldim, tozluyum, bir derdim yok ama yüzüm öyle duruyor.” Benziyor mu?
- Sesim o kadar kalın değil. | 4 | Kalın! Kapıdan önce sesin giriyor! Muhafızlar taklidini yapıyor, ben onlardan öğrendim.
- Bir derdim var aslında. | 4 | (Taklidi bıraktı.) Söyle. Ben senim zaten, kimse duymaz.
- Ben böyle mi görünüyorum? | 3 | Böyle. Ama iyi bir şey bu. Yüzünde yalan duracak yer yok.
> Sıra sende. Ben ol. Bana bir hüküm ver.
- “Bu akşam kimse çalışmasın, siz de dahil.” | 4 | (Ayağa kalkıp eğildi.) Emredersiniz efendim. Sonunda uygulanabilir bir hüküm.
- “Şu yolcuya bir at verin.” | 3 | HAH! Koltuk seni bozdu bile! Bir dakika sürmedi! Al, at senin olmayacak ama cesaretin olsun.
- “Kapıda bekleyenleri içeri alın.” | 4 | Dışarıda bekleyen mi var? Bu saatte? ... Bana söylememişler. Kalk, birlikte açalım.
> Su soğudu, koltuğumu ver. Bak, tuhaf şey, geri vermek istemeyen bakış yok sende.
- Sırtı sert, dayanılmıyor. | 4 | Kırk yıldır! Kimseye söyleyemedim! Kimseye “sırtım ağrıyor” diyemiyorsun bu koltukta!
- Yerinde güzel. | 3 | Sen de iskemlede. İskemle değil dostluk o, yanlış anlama.
- Alışılır buna. | 0 | Alışılır. Asıl korkulacak yanı da o ya.
`,
hanci:String.raw`
# c1 | 0 | Bardak silen adam
~ Hancı aynı bardağı üçüncü kez siliyordu. Yanına bir tabure çekti.
> Yüzün yorgun ama uykulu değil. Bu ikisini ayırt ederim, otuz yıllık mesleğim. Aklında biri mi var, bir borç mu?
- Biri var. | 3 | Tahmin ettiydim. Borçlu olan kapıya bakar, sevdalı olan bardağa.
- İkisi birden. | 4 | Eyvah! Birini unutmak için ötekini hatırlıyorsundur sen. Al, bu benden.
- İşin gereği herkese aynısını soruyorsun. | 2 | (Güldü.) Yakaladın! Ama on kişiden dokuzu “nereden bildin” der. Sen onuncusun.
> Bak şu köşedeki adama. On iki yıldır her akşam gelir, iki bardak koyar önüne, birini içer. Neden sormadım. Sen sorar mıydın?
- Sormazdım. İkinci bardağı kendim doldururdum. | 4 | Ben de öyle yapıyorum. Parasını almıyorum onun. İlk kez söylüyorum birine.
- Sorardım, belki soran bekliyordur. | 3 | Hm. On iki yıl... Ya soran bekliyorsa? Bütün gece bunu düşünürüm şimdi, sağ ol.
- Beni ilgilendirmez. | 0 | Doğru, seni ilgilendirmez. Beni de ilgilendirmez diye başlamıştım bu işe.
> Bu handa kimler yattı bilsen. Bir paşa horladı, bir hırsız dua etti, bir gelin pencereden kaçtı. Hangisini anlatayım?
- Gelini. | 4 | Çarşafları bağladı, indi. Yarı yolda çarşaf bitti. Aşağıda kim tuttu dersin? Damat! O da ön kapıdan kaçıyormuş! Şimdi iki çocukları var.
- Hırsızı. | 4 | Sabaha kadar dua etti, sonra kasamı açtı, içine para koydu. Üç yıl önce çalmış, ben fark etmemişim. Hâlâ sayıyorum o kasayı, bulamıyorum eksiği.
- Paşayı. | 3 | Öyle horladı ki at ahırdan çıktı. Ertesi gün “ne sessiz han” dedi, bahşiş verdi. Bütün han uykusuz, elini öptük.
> Sana bir akıl vereyim, parasız: yolda ne kaybedersen kaybet, dönüş yolunu birine anlatmış ol.
- Sana anlatsam olur mu? | 4 | Olur. (Tezgâhın altından bir çentik tahtası çıkardı, bir çizgi attı.) Gelmezsen merak ederim artık. Bu kadar.
- Dönecek yerim yok. | 4 | O zaman burası yazılsın. Yazılıyor ya kâğıda, kira almaz.
- Ben kaybolmam. | 0 | Öyle diyen dokuz kişinin heybesi üst katta duruyor.
> Hadi iç, soğudu. Yarın görürsem adını sorarım. Bugün sormadım, fark ettin mi?
- Ettim. İyi hancısın. | 4 | İyi hancı ad sormaz. Yatak gösterir.
- {ben}. Sormadan söyleyeyim. | 3 | {ben}. Hıh. Tahtaya yazdım bile. Çizginin yanına.
- Olur. | 1 | Olur dedi, kabul etti. Bitti, artık müşterimsin.
# c2 | 1 | Hanın yangını
> Gel, seni gördüm, tahtaya baktım, çizgin duruyordu. Sildim, geldin çünkü. Otur, bugün sıra bende, ben anlatacağım.
- Dinliyorum. | 3 | Dinliyorum diyen müşteri! Bu akşam içkiler bozuk, kalbim düzgün.
- Yine gelin mi kaçtı? | 4 | Yok, bu sefer kaçan olmadı. Keşke kaçsalardı.
- Kısa olsun. | -1 | Kısası şu: han yandı, yaptım. Uzununu hak edene saklarım.
> Bu han bir kere yandı. On sekiz yıl önce. Ben içeriden ne çıkardım dersin? Bir şey alacak vaktim vardı.
- Bir insan. | 4 | İnsanlar çıkmıştı zaten. Ama ilk aklına onun gelmesi... sana bir bardak daha.
- Kasayı. | 2 | Akıllı olan onu yapardı. Ben kapı tabelasını söktüm. Han yanıyor, ben tabela söküyorum, elimde çekiç!
- O köşedeki adamın bardağını. | 4 | (Bardağı elinden düşürecekti.) O daha gelmiyordu o zaman... ama sen beni öğrenmişsin.
> Tabelayı neden aldım, yıllarca anlayamadım. Sonra bir çocuk sordu, “tabela durunca han duruyor mu?” diye. Duruyor dedim.
- Sonra tabelayı bir direğe astın. | 4 | Astım! Boş arsaya! İlk gece üç yolcu geldi, tabelanın altına yattılar. Para da verdiler!
- Çocuklar tehlikelidir, doğruyu söylerler. | 3 | O çocuk şimdi aşçım. Hâlâ doğruyu söylüyor, çorbam konusunda bile.
- Bir tahta parçası işte. | -2 | Bir tahta parçası. Sancak da bir bez parçası, onu da sen taşıyorsun.
> Senin elinde ne kalırdı, her şey yansa? Dur, hemen söyleme. Çorba gelene kadar düşün.
- Bir mektup. | 4 | Yanan ilk şey odur ama. O yüzden insan ona koşar. Anladım ben seni, anladım.
- Hiçbir şey. Ellerim yeter. | 3 | Eller iyi cevap. Bu hanı eller yaptı. Tabela yalnız nereye yapacaklarını söyledi.
- Adım. | 4 | Tabela işte! Seninki de tabela! Biz aynı meslektenmişiz!
> Çorba geldi. Bak, içinde fazladan et var. Kimseye gösterme, isyan çıkar.
- Köşedeki adama da yolla. | 4 | Yolladım. Bugün bardağının birini bana uzattı. On iki yıl sonra. Ben de içtim. Sorma ne konuştuk.
- Yarın yine gelirim o zaman. | 3 | Etsiz çorbaya da gel, kıymetini oradan anlarım.
- Eline sağlık. | 2 | Aşçıya söyle, ona söylenince yüzü kızarıyor, seyretmesi güzel.
# c3 | 2 | Kapanıştan sonra
~ Son müşteri de çıktı. Hancı kapıyı sürgüledi, seni içeride bıraktı, yeni bir mum yaktı.
> Bu saatte kimseyi tutmam içeride. Sen artık müşteri sayılmıyorsun, haberin olsun, borcunu da sildim.
- O zaman masaları ben sileyim. | 4 | (Bezi attı sana.) Hah! Otuz yıldır bunu bekliyordum, biri teklif etsin de reddedeyim diye. Etmiyorum, sil.
- Borcumu silme, gelmeye sebebim olsun. | 4 | Sebep mi lazım? İyi, bir kuruş bırakıyorum. Ömür boyu ödeme.
- Hesap hesaptır. | 1 | Dost hesabı dosttur. Karıştırma, bak kapıyı açarım.
> Şimdi gürültü yokken duyuyor musun? Han konuşuyor. Tahtalar. Gün boyu üstünde yürüyenleri tekrar ediyor.
- Benim adımım hangisi? | 4 | Üçüncü tahta, solda. Bastığında iki kere gıcırdıyor. Onu onartmıyorum, sen gelince yukarıdan anlıyorum.
- (Sustun, dinledin.) | 4 | İşte. Şu ses. O gelinin sesi bu, pencereye koşarken. Hâlâ koşuyor.
- Çivi lazım bu tahtalara. | 2 | Çivi çakarsam susar. Ben neyle konuşurum o zaman?
> Yaşlandım. Merdiven uzadı. Bu hanı kime bıraksam diye düşünüyorum. Aşçıya mı, köşedekine mi, tabelaya mı?
- Aşçıya. Tabelayı da köşedeki adam taşısın. | 4 | (Uzun güldü, sonra sustu.) Olur bu. Gerçekten olur. Yıllardır düşündüm, sen iki yudumda yaptın.
- Daha erken. | 2 | Herkes “erken” der. Sonra bir sabah geç olur. Arası yok bunun.
- Bana bırak, batırırım, huzurla uyursun. | 4 | HAH! Senin elinde üç günde ahır olur burası! At başköşede, sen kapıda!
> Bana hiç sormadın, benim bekleyenim var mı diye. İnsan hancıya sormaz bunu.
- Var mı? | 4 | Vardı. Tabelayı o boyamıştı. Yangında neden onu aldım, anladın mı şimdi?
- Sormaya çekindim. | 4 | Biliyorum. Bardağa bakışından anladım. O yüzden anlatıyorum ya: tabelayı o boyamıştı.
- Bu saatte dertlenmeyelim. | -1 | Haklısın. Bu saat dert saati değil. Bu saat bezi suya batırma saati.
> Mum bitti. Yukarıda odan hazır, pencereli olan. Çarşafları kısa kestim, kaçma diye.
- Damat aşağıda bekler ama. | 4 | (Kapıya yaslanıp güldü.) Bekler! Her hanın bir damadı var! Hadi, yat, yat.
- İyi geceler, usta. | 3 | “Usta.” Hıh. İyi geceler evlat. Üçüncü tahtaya bas da duyayım çıktığını.
- Yola çıkacağım. | 1 | Gece vakti... Dur, ekmek sarayım. Çizgini de atıyorum tahtaya.
`,
tuccar:String.raw`
# t1 | 0 | Koku ticareti
~ Yaşlı bir tüccar küçük bir kutuyu burnuna tuttu, sonra sana uzattı.
> Kokla. Hiçbir şey söyleme, yalnız kokla. Şimdi söyle: nerelisin?
- Kokuyla mı bulacaksın? | 3 | Yüzünle. Bu tarçın. Güneyliler gülümser, kuzeyliler hapşırır. Sen ikisini de yaptın, karışık malsın.
- Yoldanım. | 4 | (Kutuyu kapadı.) Yoldan. Ben de. Altmış yıldır. Orada komşu sayılırız.
- Satın almayacağım. | 0 | Herkes öyle başlar. Ben de satmıyorum zaten, bu benim cep kutum.
> Benden yirmi yıl önce bir adam bunun bir çuvalını aldı, parasını ödemedi. Dün gördüm onu. Ne yaptım?
- Hesabı sordun. | 2 | Sordum. “Ne tarçını?” dedi. Unutmuş! Ben yirmi yıl taşıdım o çuvalı, o ilk hafta bırakmış.
- Selam verdin geçtin. | 4 | Nereden bildin? Selam verdim. Çuval sırtımdan düştü, sokağın ortasına. Kimse görmedi.
- Dövdürdün. | -2 | Ticarette dayak, faizi en yüksek borçtur. Yapmadım, yapma.
> Sana mesleğin tek sırrını vereyim. Bütün tüccarlar bilir, kimse söylemez. Mal satılmaz. Peki ne satılır?
- Güven. | 3 | Güven alınır, satılmaz. Yakınsın. Bir adım geri.
- Malın hikâyesi. | 4 | İşte bu! Aynı halı, “eski” dersen beş akçe, “bir gelin dokudu, damat dönmedi” dersen elli. Damat döndü oysa, şişmanladı.
- İhtiyaç. | 3 | İhtiyacı olan pazarlık etmez, ona satmak günah. Hevesi olana satılır.
> Ben en çok neyi kaybettim bu işte, bilir misin? Denizde bir gemi, çölde bir kervan, handa bir şapka. Hangisine yandım?
- Şapkaya. | 4 | Şapkaya! Kızım vermişti! Gemi gelir geçer, şapka bir tane! Sana bir şerbet, bir çörek, ne istersen!
- Kervana, insan vardı içinde. | 4 | Hepsi sağ döndü, sorma nasıl. Ama önce insanı sorman... tüccar olmazsın sen, iyi ki.
- Gemiye. | 1 | Defter de öyle diyor. Defterin şapkası yok.
> Giderken al şu tarçını. Para istemem. Hikâyesini anlat gittiğin yerde, o bana yeter.
- Ne anlatayım? | 4 | “Bir ihtiyar verdi, kendisi de yoldanmış” de. Gerisini uydur, fiyatı artsın.
- Karşılıksız almam. | 3 | O zaman karşılığı: şapka görürsen, kahverengi, yanında bir tüy. Yirmi yıl oldu ama yol uzun.
- Kaça satarım bunu? | 2 | (Güldü.) Çırağım ol! Hayır, olma. Ama sorun doğru soru.
# t2 | 1 | Yanlış terazi
> Sen! Tarçını ne yaptın? Doğru söyle, yüzünde satılmış mal bakışı var.
- Birine verdim. İhtiyacı vardı güzel bir kokuya. | 4 | Al işte, en kârlı satış bu! Defterde yeri yok, sayfanın dışında kalıyor.
- Hâlâ cebimde. | 3 | Cebinde ha! Üç ay sonra ceketin satılır o kokuyla. Yatırım derim ben buna.
- Kaybettim. | 2 | Şapkam gibi. Şimdi bir şeyimiz daha ortak.
> Bugün bir şey öğrendim, bu yaşta. Terazim bozukmuş. Yıllardır hep müşteriye fazla tartıyormuş.
- Düzeltecek misin? | 4 | İşte bütün gün bunu düşünüyorum. Yıllardır neden bu kadar sevildiğimi sanıyordum, güzel yüzüm yüzünden!
- Farkı isterler mi sence? | 3 | İade edecek olsalar pazarda sıra olurdu. Kimse gelmedi. Sesleri çıkmıyor, çok kibarlar.
- Kaç akçe zarar? | 1 | Hesapladım. Bir gemi. Demek denizde kaybetmedim gemiyi ben, tezgâhta kaybettim.
> Oğlum “düzelt baba” dedi. Kızım “bırak öyle kalsın” dedi. Sen üçüncüsün, eşitliği bozacaksın. Düşün.
- Bırak kalsın. Seni buraya o terazi getirdi. | 4 | Kızım gibi konuştun. Şapkayı veren kız. Tamam, kaldı. Ama bir daha biri fazla isterse “bozuk zaten” diyeceğim.
- Düzelt, sonra elinle fazlasını koy. | 4 | (Ağzı açık kaldı.) Elimle... O zaman bilerek vermiş olurum. Bunca yıl kazaen iyiymişim, şimdi kendim olacağım.
- Düzelt, ticaret bu. | 2 | Oğluma söylerim, seninle gurur duyacak. O da benim gibi olacak, şapkasız.
> Hazır düşünüyorken: sence iyi biri kazaen iyi olursa sayılır mı?
- Doyan sayar. | 4 | Doyan sayar! Bunu tabelaya yazdırırım! Yok, yazdırmam, terazi meselesi ortaya çıkar.
- Önemli olan öğrenince ne yaptığı. | 4 | O zaman bugün benim ilk günüm. Altmış küsur yaşında çırak oldum, bak hele.
- Sayılmaz. | 1 | Sertsin. Ama belki haklısın. Bugünden sonrasını sayarız.
> Bir elma al. Dur, tartma! Böyle al.
- (İki tane aldın.) | 4 | Hah! Terazimi tanımışsın! İkisi de senin!
- Tartalım, alışman lazım. | 4 | (Bir elma koydu, kefe kalktı. Bir tane daha koydu, eliyle.) Oldu. İlk doğru satışım.
- Sağ ol, tokum. | 0 | Tok insana mal satılmaz, dostluk satılır. O da sana bedava.
# t3 | 2 | Kahverengi şapka
~ Tezgâhın üstünde eski, kahverengi, tüyü kırık bir şapka duruyordu. Tüccar ona bakıyordu, konuşmuyordu.
> Geldi. Dün bir çocuk getirdi. “Dedemin” dedi, “seninmiş aslında, ölmeden söyledi.” Yirmi yıl takmış adam. Benim şapkamı.
- Kızmadın mı? | 4 | Kızacaktım. Sonra baktım, içini üç kere yamatmış. İyi bakmış ona. Ben olsam o kadar bakmazdım.
- Kızının verdiği şapka... | 4 | (Başını salladı.) Hatırlıyorsun. Kızım da unuttu, sen hatırlıyorsun..
- Yirmi yıllık kirası var. | 2 | (Zorla güldü.) Bak, bugün olmasa bunu ben söylerdim.
> Handa almış o gün. Karısı ölmüş o sabah, başı üşümüş. Çocuk anlattı. İnsan bazen hırsızı yanlış hayal ediyor.
- Nasıl hayal ediyordun? | 4 | Kalın kaşlı, gülen bir adam. Yirmi yıl o adama kızdım. Öyle biri hiç yokmuş. Yirmi yılım boşa sinirlenmiş.
- Artık şapkanın hikâyesi değişti. | 4 | Değişti. “Çalındı” derdim. Şimdi ne diyeceğim? “Ödünçteydi” desem? ... Ödünçteydi.
- Hırsız hırsızdır. | -2 | Ben de dün sabah öyle diyordum. Bir gün yetiyormuş demek.
> Takamıyorum. Başıma küçük geldi. Ya kafam büyümüş ya şapka alışmış ona. Ne yapayım bunu?
- Çocuğa geri ver. | 4 | (Şapkaya uzun baktı.) Dedesinin şapkası, değil mi? Benim değil artık. Bunu bana bir başkası söylemeliydi, ben söyleyemezdim.
- Tezgâha as, satılık değil yaz. | 4 | “Satılık değil.” Altmış yıldır hiçbir şeye yazmadım bunu! Elim titrer yazarken!
- Yenisini al kendine. | 1 | Alırım. Kızım alsın. Onu bahane edip çağırırım, uzakta şimdi.
> Sana bir şey söyleyeyim, kimseye söylemem: ben o şapkayı aramayı sevmişim. Bulunca bir boşluk oldu.
- Başka bir şey kaybet. | 4 | (Kahkaha attı, ilk defa bugün.) Dahi misin sen! Yarın hesap defterimi kaybedeceğim!
- Aramak seni yolda tuttu. | 4 | Tuttu ya. Yolda tuttu. Evdekiler ölümden ben yoldan korkarım, durursam diye. Bir şey bulurum yine aramaya.
- Geçer. | 1 | Geçer. Her şey geçer, gümrük hariç.
> Al, bu sefer tarçın yok. Boş kutu. İçine ne koyarsan kokusu o olur artık.
- Buraya geri getiririm, dolu. | 4 | Getir. O zaman ben de koklar, nereli olduğunu bilirim. İlk günkü gibi.
- Boş kutunun hikâyesi ne? | 4 | “Bir ihtiyar şapkasını buldu, kutusunu verdi.” Bunu elli akçeye satarsın. Satma.
- Sağ ol ihtiyar. | 3 | İhtiyar babandır! ... Güle güle git. Şapkan var mı? Üşütme.
`};
/* karşılama: aynı kişiye kaçıncı oturuşun olduğuna göre [yeni, tanıdık, eski] */
window.SB_AC={
lord:[['Seni ilk kez doğru dürüst dinleyeceğim. Kısa olsun diyecektim, bakalım.','Adını duydum. Yüzünü şimdi gördüm. Otur, ikisi uyuyor mu bakalım.'],['Yine sen. Kapıdakilere “alın” dedim, düşünmeden söyledim.','Geçen konuştuğumuzdan beri aklıma bir iki şey geldi.','Tanıdık bir yüz. Bugün bu bile iyi geldi.'],['Gel gel. Seni beklemiyordum demeyeyim, yalan olur.','Kapıda seni bekletmişler, azarlarım. Otur yerine.','Eski dost, kapıyı ört, rahat konuşalım.']],
hanci:[['Yabancısın. İyi, yabancılar daha iyi dinler.'],['Aynı tabure boş, sana ayırdım demem ama boş.','Geldin ha, iyi. Bugün konuşacak halim var.'],['Gel ortak. Tezgâhın bu yanına gel.','Sesini merdivenden tanıdım.']],
tuccar:[['Pazarlığa mı geldin, laflamaya mı? Laflama bedava.'],['Bak kim gelmiş. Tezgâhı çırak beklesin.','Senin yüzünü görünce kepengi indiresim geliyor, iyi anlamda.'],['Otur, otur. Bugün mal konuşmayacağız.','Dostum geldi, dükkân kapalı!']]};
window.SB_VEDA=[['Yolun açık olsun. Bir daha gelirsen devamı var.','Fena konuşmadın.'],['Bu sohbeti sevdim, yarım kalmış say.','Yine beklerim, sebep aramadan gel.'],['Git ama uzun kalma. Sensiz laf eksik kalıyor.','Kendine dikkat et, seni kaybetmek istemem.']];
