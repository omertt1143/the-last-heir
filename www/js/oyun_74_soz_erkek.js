/* KADIN OYUNCUNUN SOHBETLERİ: erkek adaylara özel sahneler (FL_SOZ_E) ve ortak metinlerin erkek ağzına uydurulması (FL_ERK). Motor oyun_54_flort.js.
   Ortak metinlerden kadına özgü kelime geçenler (sert) kadın oyuncuya hiç gösterilmez; kalanlarda yalnız cev'deki sözler değişir. Biçim oyun_55_soz1.js'in başındadır. */
window.FL_ERK={
sert:/elbise|talip|kadın olduğumu|saçlarım|saçımın|küpe(?!l)|saçını (ör|top)|yelpaze|etek|eteğ|başörtü|örtümü|duvağ|duvak|peçe|hanım|kadınsı|kadınlar|çeyiz|kına(?!m|d|r)|kocam(?!an)|kocan|“kız|kızım|kız başına|genç kız|kızın teki|erkek|efendi|adamı sever|yolların adamı|yol adam|adamsın|adamım|adam böyle|koca adam|sakalı[mn]|bıyığı[mn]|kılıçlı bebek|yiği[td]|gerdan|bilezik|allık|sürme|dantel|kafes|kızı(nı|nın|mız)?(?![a-zçğıöşü])|kızlar|bey[iı]m|bey |kadını[nm]|hatun|gelinli|(bir|taze|yeni) gelin(?![a-zçğıöşü])|(^|[^a-zçğıöşü])(dul|oya)([^a-zçğıöşü]|$)|emir yazmaya alışmış bir el/i,
cev:[['“Bu kız niye şarkı','“Bu adam niye şarkı'],['“Bu kız güzel olmasa','“Bu çocuk güzel olmasa'],['bir kız bulur','biri bulur'],['Yüz yıl sonraki kız ikimize','Yüz yıl sonra okuyan ikimize'],['“Bir kız mı yazmış','“Bir adam mı yazmış'],['en güzel kadını kim','en yakışıklı adamı kim'],['yine o kadın ol','yine o adam ol'],['Yelpazesi durdu','Tespihi durdu'],['(Yelpazeyi indirdi.)','(Elindeki tespihi bıraktı.)'],['Yelpazeyi yavaşça indirdi','Tespihi yavaşça bıraktı'],['Yelpazeyi kapattı. Çok yavaş.','Tespihi bıraktı. Çok yavaş.'],['Yelpazesini açtı','Tespihini çıkardı'],['Yelpaze yüzüne kalktı, kulakları','Elini yüzüne kapattı, kulakları'],['Yelpazem nerede, sıcak bastı','Su nerede, sıcak bastı'],['Yelpaze de yok mu','Tespih de yok mu'],['Eteğinin','Kaftanının'],['Eteğini','Kaftanını'],['eteğini','kaftanını'],['eteğine','kaftanına'],['Eteğimi','Kaftanımı'],['eteğimi','kaftanımı'],['etekliğine','kaftanına'],['adamı severim','insanı severim'],['Koca kılıçlı bebek','Koca kılıçlı bir bebek'],['Erkeklerin “bir şey','Savaşçıların “bir şey'],['beyefendi','sultanım'],['gürültülü adamım','gürültülü biriyim'],['altısı da küpe dedi. Küpe takmadım','altısı da yüzük dedi. Yüzük takmadım'],['tek erkek sensin','tek kişi sensin'],['ne inatçı adamsın','ne inatçısın'],['ilk adamsın','ilk kişisin'],['Kaç adam böyle dedi','Kaç kişi öyle dedi'],['Bunu kadınlar yapsın','Bunu başkası yapsın'],['Kadınlar her şeyi yapıyor','Başkaları her şeyi yapıyor'],['Hanım hanımcık olsanız','Uslu uslu otursanız'],['Şiir yazan kadının','Şiir yazan adamın'],['Kadınlar da mı oynuyor','Siz de mi oynuyorsunuz'],['Çeyizliğimdi','Bayramlıktı'],['Düz bir elbise, açık saç','Düz bir gömlek, açık baş'],['İşte benim adamım','İşte benim insanım'],['Şu bilezik Venedik','Şu yüzük Venedik'],['sabah saçım toplu olmuyor','sabah saçım taranmış olmuyor'],['Saçımda ne var','Saçımda bir şey mi var'],['erkek gibi sıktı','sıkı sıkı sıktı'],['kızı ağlattım','birini ağlattım'],['benim merak ettiğim adamın eli değil','benim merak ettiğim el değil'],['bir adamın gidecek yeri','bir insanın gidecek yeri'],['iyi adamsa düşün','iyi biriyse düşün'],['Şiir yazan kadına','Şiir yazan adama'],['seven adam çok olur','seven çok olur'],['Tam şairlere göre bir adam','Tam şairlere göre biri'],['cevap yetiştiren ilk adam','cevap yetiştiren ilk kişi'],['Adam benimle oynamıyor','Benimle oynamıyor'],['Heykel gibi oturuyor adam','Heykel gibi oturuyor'],['Uğraşmadığım adamın','Uğraşmadığım insanın'],['BEN BU ADAMI SEVİYORUM','BEN BU KADINI SEVİYORUM'],['dayanan adam aynı adam','dayanan insan aynı insan'],['teklif eden tek adam','teklif eden tek kişi'],['Tarçına bulanmış bir kız','Tarçına bulanmış bir deli'],['Bunu yazan adam için','Bunu yazan insan için'],['bir kadının sana gülümsediğini','bir adamın sana gülümsediğini'],['Hangi kadın','Hangi adam'],['O kadın bir daha','O adam bir daha'],['Bir kadına bundan güzel','İnsana bundan güzel'],['Bir kadın görüyorum. Çok güzel.','Bir adam görüyorum. Çok yakışıklı.'],['Burada bir adam var. Geç kalmış','Burada biri var. Geç kalmış'],['SENİNLE EVLENEN KADIN','SENİNLE EVLENEN ADAM'],['gezeceğim diyen kız','gezeceğim diyen adam'],['gelen adamlardan biri','gelenlerden biri'],['bir adam kaldı. Adamları herkes yazar','bir insan kaldı. İnsanları herkes yazar'],['Bu adam susmayı biliyor','Bu kadın susmayı biliyor'],['Bu adam sınavda','Bu kadın sınavda'],['O kız kapıya','O çocuk kapıya'],['Komşu kadınlar','Komşular']]};
window.FL_SOZ_E={
sicak:String.raw`
# firin | 0 | Sıcak ekmek | y
~ Kollarını dirseğe kadar sıvamış, un burnuna bulaşmış. Seni görünce ellerini arkasına sakladı.
> Dur, girme, her yer un! Yani gir. Girersen un olursun, haberin olsun.
- Un lekesi kılıç lekesinden iyidir. | 4 | (Durdu, zırhına baktı, sonra yüzüne.) Bunu söylerken güldün ya... Tamam, otur. Un benden.
- Burnunda da var. | 3 | Nerede? (Sildi, daha kötü oldu.) Gülme! Gül, gül. Ekmek gülen birinin yanında daha iyi kabarır.
- Kapıda beklerim. | 0 | Kapıda beklenmez, kapıda üşünür. Peki, ekmeği oraya getiririm.
> Ustam “ekmeği yumrukla” derdi. Ben hiç yumruklayamadım. Şöyle bastırıyorum, uyandırır gibi. Komşu dükkân alay ediyor.
- Alay edenlerin ekmeği nasıl? | 4 | Taş! (Fısıldadı.) Söyleme sakın. Kedileri bile yemiyor.
- Güçlü el yavaş da olabilir. Ben de kılıcı öyle tutarım. | 4 | Sahi mi? Göster. (Avcunu açtı, senin elini bekledi, sonra ne yaptığını fark etti.) Yani... hamurda göster.
- Yumruk daha çabuk olurdu. | -1 | Çabuk olur, evet. Çabuk olan şeyler çabuk da bayatlıyor.
> Al, ilk dilim. Kabuğu benim, içi senin. Yok, tersi. Hangisini seversin, onu bile bilmiyorum daha.
- Kabuğunu. | 3 | Ben de! Kavga edeceğiz demek! (Çok sevindi.) Böl ortadan, ikimize de köşe düşsün.
- İçini. Kabuk sana kalsın. | 4 | Hah, anlaştık bile. Yıllardır yarım ekmek yiyorum ben, öteki yarısını kime vereceğimi bilemeden.
- Karnım tok. | -2 | Tok gelinmez buraya. Neyse, sararım, yolda acıkırsın. Yolda herkes acıkır.
`,
ketum:String.raw`
# tahta | 0 | Yontulan kuş | y
~ Kapının önünde oturmuş, bıçakla bir tahta yontuyor. Gölgen üstüne düşünce kaldırmadı başını, yana kaydı.
> Yer var.
- (Otur, sus.) | 4 | (Uzun bir süre sonra) ... İlk soru sormayan sensin. Genelde “ne yapıyorsun” diyorlar.
- Ne yapıyorsun? | 2 | Kuş. Henüz değil. Olacak.
- Bir “hoş geldin” yok mu? | -1 | Yer var dedim. O oydu.
> Kanat zor. Bıçak kayarsa uçamaz.
- Tahta zaten uçamaz. | 0 | Doğru. (İki kere yonttu.) Yine de kayarsa uçamaz.
- Senin elin kaymaz. | 3 | (Bıçak bir an durdu.) Üç kere kaydı bugün. Senden önce. Seninle kaymadı.
- Kaysa ne olur? | 3 | Balık olur o zaman. İki tane balığım var. Kimseye göstermedim.
> Askerlerin var. Çok ses. Sen hiç sessiz kalıyor musun?
- Burada kalıyorum şu an. | 4 | Evet. (Kuşu çevirdi, sana uzattı, bitmemişti.) Bitince alırsın. Gelirsen bitiririm. | ^kus74
- Gece, herkes uyuyunca. | 4 | Ben de. ... Demek aynı saatte uyanığız. Bilmek iyi.
- Sessizlikten hoşlanmam. | -1 | Hm. Bugün iyi idare ettin.
`,
nazli:String.raw`
# yaka | 0 | Eğri duran yaka | y
~ Aynanın karşısında yakasını düzeltiyor. Seni aynadan gördü, dönmedi, bir daha düzeltti.
> Geldiğini duymamış gibi yapıyorum. Nasıl gidiyor? İnandırıcı mı?
- Çok. Tekrar gireyim, bir daha yap. | 4 | (Döndü, gülmemek için dudağını ısırdı.) Yapma, ikincisinde gülerim, bütün emek boşa gider.
- Yakan eğri. | 3 | İMKÂNSIZ. (Aynaya koştu.) ... Eğri değilmiş! Beni koşturdun! Kimse beni koşturmaz!
- Vaktim az. | -2 | Vaktin azsa ben de az yakışıklı olayım. Oldu mu? Olmadı, elimde değil.
> Bak, sana dürüst olacağım, bu nadirdir: herkes önce kaftanıma bakıyor. Sen ilk neye baktın?
- Ellerine. Aynada titriyorlardı. | 4 | (Ellerini kaftanına sakladı.) Bunu görmemen gerekiyordu. Kimse görmedi yıllardır. ... Yarın yine gelir misin?
- Kaftanına tabii, o ne renk öyle. | 3 | Şafak mavisi! Boyacı üç kere yaptı, ikisini geri yolladım! Nihayet anlayan biri!
- Çizmendeki çamura. | 2 | (Çığlığa yakın bir ses çıkardı.) Nerede? ... Tamam. Bunu mezara götüreceksin. İkimiz de.
> Kalkarken “çok kalmadın” diyeceğim, bil. Alışkanlık. Aslında çok kaldın ve ben hiç bakmadım saate.
- O zaman ben de “acelem var” diyeyim, denk olsun. | 4 | (Alkışladı, sonra alkışladığına şaştı.) İşte! Naz dilini konuşan biri! Nerelerdeydin!
- Neden öyle diyorsun? | 3 | Çünkü “gitme” demek çok çirkin duruyor yüzümde. Denedim. Aynada.
- Çocuk musun sen? | -3 | Bazen. Bazen o daha eğlenceli çünkü. Güle güle.
`,
sair:String.raw`
# kopru | 0 | Köprüde bir kelime | y
~ Köprünün ortasında durmuş, elindeki kâğıdı suya atıp atmamayı düşünüyor.
> Sizce bir şiir kötüyse suyun ne günahı var?
- Ver, ben okuyayım, su karar vermesin. | 4 | (Kâğıdı uzattı, bırakmadı, sonra bıraktı.) Üçüncü satır yalan. Onu atlayın.
- At gitsin, yenisini yazarsın. | 2 | Yenisini her zaman yazarım. Mesele eskisine veda etmek. Bir dakika müsaade.
- Vaktin çokmuş. | -2 | Çok. Satsam alan yok. Siz de az bir vakitle dolaşıyorsunuz, belli.
> Sizi anlatıyorlar handa. Kılıç, at, toz. Kimse sesinizden söz etmemişti. Ayıp etmişler.
- Nasılmış sesim? | 4 | Kapısı aralık bir oda gibi. İçeride ışık var, ama kimseye “gel” denmemiş.
- Güzel laf. Kaç kişiye söyledin? | 3 | Dokuz. (Hiç utanmadı.) Hepsi başkaydı. Bu ilk kez oluyor, onuncuya başka bir şey bulmam gerekecek, bulmak istemiyorum.
- Handakiler doğru anlatıyor. | 1 | O zaman yarısını anlatıyorlar. Doğrunun yarısı da yalan kadar yalnızdır.
> Bir kelime arıyorum. Güçlü olup da yorulmuş olmanın adı. Var mı sizde?
- Var. Ama söylersem doğru olur. | 4 | (Kâğıdı katlayıp cebine koydu.) Söylemeyin. Üçüncü satırı buldum. Teşekkür ederim, ağırlığınız kadar.
- “Akşam.” | 4 | Akşam... Evet. Bu kadar kısaymış demek. Ben onu yıllardır uzun kelimelerde arıyordum.
- Yorulmam ben. | 0 | (Gülümsedi.) İşte aradığım kelime o cümlenin altında duruyor.
`,
hazir:String.raw`
# mahkeme | 0 | Sahte mahkeme | y
~ Bir fıçının üstüne çıkmış, elinde kepçe. Etrafında çocuklar, önünde suçlu bir keçi var.
> Sanık keçi! Kaftanımın kolunu yedin mi, yemedin mi? ... Tanık geldi! Duyduk duymadık demeyin, ordulu bir tanık!
- Yedi. Gözümle gördüm. | 3 | Yalancı tanık! Yeni geldin sen! Bravo, seni kâtip yapıyorum, bu mahkemede yalan söyleyen lazım.
- Keçi masum, kaftan suçlu. Çok lezzetli görünüyordu. | 4 | (Fıçıdan düşüyordu gülmekten.) İTİRAZ KABUL! Kaftan tutuklansın! Keçi serbest! Sen de serbestsin ama gitme!
- Çocukları oyalama. | -2 | Oyalıyorum tabii! Babaları savaşta bunların. Kepçeyi sen mi tutmak istersin?
> Seni tanıyorum galiba. Sen şu bütün lordların korktuğu kadınsın. Bir şey soracağım: hiç gıdıklanıyor musun?
- Kimseye söylemedim bunu. | 4 | GIDIKLANIYOR! Merak etme, devlet sırrı. Yalnız ben, sen, keçi ve on bir çocuk.
- Denemeye kalkma. | 3 | Denemem! Yaşamayı seviyorum! ... Dirseğinden mi, boynundan mı? Tamam, tamam, sustum!
- Hayır. | 0 | Bu “hayır”ı düşünerek söyledin. Bir buçuk nefes sürdü. Not aldım.
> Ciddi bir şey söyleyeceğim, bir kere, çabuk dinle: buraya gülmeye geldin galiba. Uzun zamandır da gelmiyormuşsun, yüzün paslanmış biraz.
- Yağla o zaman. | 4 | Hah! Emriniz olur! Her gün bir şaka, aç karnına! Kepçe şahidim!
- Belli oluyor mu? | 4 | Bana belli oluyor. Ben de fıçıya boşuna çıkmıyorum. (Göz kırptı, ama yarısında durdu.) Yine gel.
- Yüzüm yerinde. | -1 | Yerinde, yerinde! Biraz geride duruyor yalnız, öne çağıralım diyorum.
`,
utangac:String.raw`
# merdiven | 0 | Düşen kitaplar | y
~ Merdivenden kucağında bir yığın kitapla iniyordu. Seni görünce kitapların hepsi merdivene döküldü.
> Ben... pardon. Kitaplar... Siz... Kitaplar selam verdi. Yani düştü.
- Aleykümselam kitaplar. | 4 | (Kulaklarına kadar kızardı, sonra küçücük güldü.) Şu... şu mavi olan en terbiyelisi.
- (Eğil, birlikte topla.) | 4 | Gerek yok, siz... o eller kılıç tutuyor. Yani... tutsun. Yani kitap da tutsun. Teşekkür ederim.
- Dikkat etsene. | -3 | Haklısınız. Özür dilerim. (Yarısını bırakıp gitti, sonra yarısı için geri döndü.)
> Sizi pencereden görmüştüm bir kere. Atla geçerken. O gün “bir şey söyleyeceğim” demiştim. Bugün oldu, kitap düşürdüm.
- Söyle, dinliyorum. Merdiven kaçmıyor. | 4 | ... “İyi yolculuklar” diyecektim. O kadar. Geç kaldı ama. İyi... geri dönüşler.
- Ne söyleyecektin? | 3 | Ezberlemiştim. Üç cümleydi. İkincisi güzeldi. Şu an hiçbiri yok.
- Beni gözetledin mi? | -1 | Hayır! Yani evet. Pencere orada, siz geçtiniz! Pencereyi taşıyamadım!
> Bu kitabı alır mısınız? Haritalar var içinde. Kenarlarına not düştüm. Okumayın onları. Yani... okuyun, ama söylemeyin.
- Okur, kenarına cevap yazarım. | 4 | (Kitabı iki eliyle uzattı, gözü yerde, ağzının kenarı yukarıda.) O zaman... geri getirmeniz gerekir. | ^harita74
- Söylemem. Söz. | 3 | Teşekkür ederim. On dördüncü sayfayı hızlı geçin.
- Haritam var. | -2 | Tabii. Sizin haritanız daha... doğrudur. (Kitabı yığının en altına koydu.)
`,
magrur:String.raw`
# talim | 0 | Talim meydanı | y
~ Elinde tahta kılıç, üç kişiyi birden yere sermiş. Seni görünce kılıcı sana attı.
> Hakkında söylenenlerin yarısı doğruysa bunu tutarsın. Öteki yarısı doğruysa beni de devirirsin.
- (Havada tut.) Hangi yarısından başlayalım? | 4 | (Kaşı kalktı.) Tuttun. Kimse tutmamıştı, hepsinin parmağı morardı. Başlayalım, dinlenmişsindir umarım.
- (Yere düşsün.) Oyuncak değil o. | 3 | ... Doğru. (Eğilip kendisi aldı, sana sapından uzattı.) Yeniden deneyeyim: buyurun.
- Seni devirmekle vakit kaybetmem. | 1 | Vakit kaybı mı? (Güldü, ilk defa.) Bu meydanda bana bunu söyleyen olmadı. Tekrar et, hoşuma gitti.
> Üç hamle. Ben kazanırsam bana adımla sesleneceksin. Sen kazanırsan ben sana.
- (Kazan.) | 4 | (Sırtüstü, göğe bakarak) {ben}. ... Kolay söyleniyormuş. Bir daha gel, bir daha düşeyim.
- (Bilerek yenil.) | -2 | Bıraktın. Gördüm. Bana bir daha acıma. Yenilmek ayıp değil, bu ayıp.
- Berabere bitirelim, ikimiz de söyleyelim. | 4 | Barış teklifi. (Kılıcını indirdi.) Benim dilimde bunun adı yok. Kabul ediyorum, adını sen koy.
> Herkes bana kılıç getiriyor, armağan diye. Sen hiçbir şey getirmedin. Bunu sevdim. Bir şey soracağım: korktuğun oluyor mu?
- Her seferinde. | 4 | (Uzun baktı.) Ben de. Bunu yüksek sesle ilk kez söylüyorum. Meydan boş diye.
- Sana mı söyleyeceğim? | 2 | Hah. Söyleme. Ama bana söylenebilirdi, onu bil.
- Hayır. | -1 | O hâlde ya yalan söylüyorsun ya hiç sevdiğin bir şey olmamış. İkisi de yazık.
`,
asi:String.raw`
# dam | 0 | Damdan gelen ses | y
~ Yukarıdan bir kiremit düştü, ardından bir ses: “Pardon!” Damın kenarında bacaklarını sallıyor.
> Bekçiler gitti mi? Hayır, bir şey çalmadım. Yani çaldım ama geri koydum. Hatta yerini düzelttim, daha güzel oldu.
- Sağdaki sokakta bir tane var hâlâ. | 4 | (Hemen yattı, sonra başını uzattı.) Beni ele vermedin. Sen kimsin? Yukarı gel, oradan boynum ağrıyor.
- Ne çalıp geri koydun? | 3 | Beyin mührünü! Bir mektup mühürledim, komşunun borcu silindi. Adalet dediğin üç dakika sürüyor, bak.
- İn aşağı. | -2 | “İn aşağı.” Babam gibi konuştun. Onun gibi de yalnız kalırsın o zaman.
> Senin gibi biri nasıl oluyor da kapıdan giriyor her yere? Ordun var, damdan insen alkışlarlar.
- Bir gün denerim. | 4 | Bir gün mü? Merdiven şurada. “Bir gün” diyenlerin hepsi kapıdan giriyor.
- Kapıdan girince korkuyorlar, damdan girince gülerler. | 3 | Gülsünler! Ben iki yıldır güldürüyorum, daha hiçbiri savaş çıkarmadı.
- Düşersin sen bir gün. | 0 | Düştüm! İki kere! Bir kere de sevdim, o daha yüksekti.
> Bak, güneş şuradan batıyor. Aşağıdan göremezsin, minare kapatıyor. Bunu kimseye göstermedim. Sen zaten geldin, göstermiş oldum.
- (Yanına çık, otur.) | 4 | (Yer açtı, kiremidi eliyle sildi.) Bekçi gelirse sen lordsun, ben de... senin damındaki adamım. Uyar mı? | ^dam74
- Güzelmiş. | 2 | “Güzelmiş.” Koca gün batıyor, bir kelime. Neyse, gözün iki tane söyledi.
- İşlerim var. | -2 | Güneşin de var. O yine de burada oyalanıyor her akşam.
`};
