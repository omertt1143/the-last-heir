/* YAŞLI TÜCCARLARIN KENDİ HİKÂYELERİ: 62 şehir (Ömer, 1 Ocak: “Geç”). Biçim oyun_99_soz_lorddert.js’in başındadır, kim=t:<şehir>; kural oyun_99_lorddert.js ve oyun_99_esnaf.js.
   Tüccar ağırdır, az bağırır, her şeyi tartar; hancılara ve beylere yazılmış dertler burada tekrar edilmez. Tüccarın adı şehrinden gelir, metinde {@t:şehir} yazılır.
   Zincirler: İğneden deveye (istanbul, bursa, izmir, kandiye, kahire) · Delik para (venedik, floransa, lyon, paris) · Açılmayan denk (erzurum, tebriz, kazvin, reşt) · Kuzey postu (vologda, moskova, nijni, kazan, hacıtarhan) · Tuzdan heykel (krakov, varşova, danzig, riga) · Üç ortak (viyana, nürnberg, prag) */
window.LDERT_SOZ+=`
@t_istanbul | İğneden deveye | kim=t:istanbul
# 1 | 0 |
~ Tüccar avucunu açtı. İçinde tek bir iğne var.
> Torunum sordu: “Dede, ticaret nedir?” Bir saat anlattım, esnedi. Bahse girdik. Şu iğneyi elden ele değiş tokuş edeceğim, para yok, beşinci elde bir deve olacak. Torun gülüyor hâlâ.
- İğneyi kim ister? | 3 | İğneye bugün muhtaç olan. Değer malda değildir, muhtacın gözündedir. Bursa’da bir ipekçi var, düğmesi kopuk gezer, utanır.
- Torun haklı. | 1 | Haklı çıkarsa bir ay dükkânı o süpürmeyecek. Yani bahis büyük.
> Ben gidemem, dizim bırakmaz. İğneyi sen götür. Her elde ne verirlerse al, bir sonrakine taşı. Pazarlık etme. Yalnız “neye ihtiyacın var” diye sor.
- Götürürüm. | 4 | Batırma eline. Kanlı iğne yarı fiyatına gider. | iz=z_igne
# 2 | 0 | bek=2 son sonra=t_bursa odul=bec:ticaret:15
> Torun haritaya baktı, Bursa’yı buldu, parmağıyla gösterdi. Sormadan. Bir saatlik dersten iyiymiş bir iğne.
- Deve gelirse nerede duracak? | 4 | Dükkânın önünde. Torun şimdiden adını koydu: İğne.
- Ya gelmezse? | 3 | Gelmezse de bir şey gelir. Yola çıkan iğne eve iğne dönmez.
@t_bursa | Kopuk düğme | kim=t:bursa
# 1 | 0 |
~ Kaftanı en iyi ipekten, göğsünde bir düğme eksik. Elini hep orada tutuyor, kibarlıktan sanıyorsun.
> Otuz yıldır ipek satarım, kendi düğmemi dikemem. Çırağa söylesem gülerler. Karım diker idi. Üç yıldır dikmiyor. Yani... üç yıldır yok.
- ?z_igne Sana bir iğne getirdim. | 4 | (İğneyi aldı, uzun uzun ışığa tuttu.) Karımınki de böyle inceydi. İplik bende var, ipek. Gösterir misin nasıl düğüm atılıyor? | iz=dik
- Otur, ben dikeyim. | 4 | Olmaz, sen müşterisin. ... Peki. Ama öğret de. Bir daha koparsa seni mi arayacağım? | iz=dik
- Kaftanı değiştir. | 0 | Onun diktiği son kaftan bu. Öteki düğmeleri hâlâ onun eli. | iz=kal
# 2 | 0 | bek=3 son sonra=t_izmir odul=mal:ipek:1,bec:ticaret:10
>?dik Düğmeyi diktim. Eğri. Yanındaki dokuzu dümdüz, onun diktikleri. Aynaya baktım, kim kimin yanında duruyor belli oluyor. Artık elimi oradan çekiyorum.
>?kal Elimi yine orada tutuyorum. Dün bir müşteri de elini göğsüne koydu, selam sandı. Selamlaştık öyle. Kötü bir şey değilmiş.
>?z_igne İğnenin karşılığı şu makara: bükümlü ipek, kopmaz. İzmir’de bir sünger tüccarı var, dalgıçlarının ipi hep kopar. Ona götür.
>!z_igne Şu makarayı al. İzmir’deki sünger tüccarına uğrarsan ver, dalgıçlarının ipi kopuyormuş. Karşılığını sonra konuşuruz.
- Götürürüm. | 4 | Makaranın ucunu bağladım. Karım öyle yapardı.
@t_izmir | Kopmayan ip | kim=t:izmir
# 1 | 0 |
> Sünger satarım. Süngeri çocuklar çıkarır dipten, bellerinde ip. İp çekilince yukarı alırız. Geçen ay bir ip boş geldi. Çocuk yüzdü çıktı, güldü. Ben gülemedim. O günden beri ip alamıyorum, hepsini elimle çekip koparıyorum.
- ?z_igne Bunu da çek. Bursa ipeği. | 4 | (Bütün gücüyle asıldı. İp parmağını kesti, kendisi sağlam kaldı. Kanayan parmağına bakıp güldü.) Bu. Bu olur! | iz=ip
- Dalmayı bırakın. | 2 | Bıraksam çocuklar başka tüccara dalar, çürük iple. Ben hiç değilse koparıyorum çürüğünü. | iz=iki
- Her çocuğa iki ip bağla. | 4 | İki ip iki masraf. Bir çocuk bir çocuk. Hesap kolaymış, ben zor tarafından tutuyormuşum. | iz=iki
# 2 | 0 | bek=4 son sonra=t_kandiye odul=mal:incir:3,bec:ticaret:10
>?ip Dün yedi dalış, yedi baş. Hepsi çıktı. En küçüğü ipi öptü, sonra bana baktı, utandı. Ben de öpmüştüm zaten, ondan önce.
>?iki Çocuklar iki ipe “analı babalı” diyor. Dalmadan önce çekip bakıyorlar: “Anam sağlam, babam sağlam.” Sonra atlıyorlar.
>?z_igne Karşılığını vereyim: şu pusula. Batan bir gemiden çıkardı çocuk, ibresi hâlâ kuzeyi biliyor. Kandiye’de bir tüccar var, yolunu kaybetmiş. Denizde değil. Ona götür.
>!z_igne Kandiye’ye geçersen oradaki tüccara uğra. Gemileri varır, kendisi hiçbir yere varamaz. Anlarsın görünce.
- Götürürüm. | 3 | Sallama çok. Başı dönünce kuzeyi unutuyor.
@t_kandiye | Kuzeyi olmayan adam | kim=t:kandiye
# 1 | 0 |
> Her sabah iskeleye inerim, gidecek bir gemi seçerim, binmem. Otuz yıldır. Oğlum kuzeyde bir şehirde, mektubu geldi: “Baba gel.” Gemi var, para var. Hangi gün diye sorma, otuz yıllık cevabım var: yarın.
- ?z_igne Al, bu pusula sana. | 4 | (Açtı. İbre titredi, durdu. Parmağını ibrenin gösterdiği yere uzattı.) Oğlan o tarafta. Hep o tarafta duruyormuş. Ben sormuyormuşum. | iz=git
- Neden korkuyorsun? | 4 | Yüzünü tanımamaktan. Giderken on üç yaşındaydı. Kapıyı açan adama “oğlum evde mi” derim diye. | iz=yaz
- O gelsin. | 1 | O çağırdı, ben giderim. Sıra bende. Sıra otuz yıldır bende. Önce bir yazayım. | iz=yaz
# 2 | 0 | bek=6 son sonra=t_kahire odul=mal:zeytinyagi:3,bec:ticaret:10
>?git Yarın gidiyorum. Gülme, bu sefer eşya gemide! Kaptana söyledim, sabah binmezsem bağlasın beni. Oğluma tek satır yazdım: “Kapıyı sen aç, ben söylerim kim olduğumu.”
>?yaz Oğluma korkumu yazdım. Cevap geldi, içinde bir resim, kömürle: kendi yüzü. Altında “çalış bunu baba.” Her sabah çalışıyorum. Burnu benim. Gemi perşembe.
>?z_igne Pusulayı geri veremem, kusura bakma. Karşılığı şu: bir deve. Gülme. Kahire’de alacağım var, otuz yıllık, bir deve borcu. Senet bu. {@t:kahire} bilir.
>!z_igne Kahire’ye geçersen {@t:kahire} ile görüş. Otuz yıllık bir hesabımız vardı, benim adıma kapat. Ben artık geri dönüp sormam.
- Yolun açık olsun. | 4 | İlk defa bana söylüyorlar bunu. Hep ben söylerdim.
@t_kahire | Yaşlı deve | kim=t:kahire
# 1 | 0 |
~ Avluda yaşlı bir deve yatıyor, başı tüccarın dizinde. İkisi de gölgede, ikisi de kımıldamıyor.
>?z_igne Senet. Evet. Tanıdım. Bir deve borcum var, doğru. Bir tek bu kaldı. Otuz yıl önce alacaklı istemeye gelmeyince ben de bakmaya başladım, onun malı diye. Her gün yem verdim. Başkasının devesine.
>!z_igne Bu deve benim değil. Otuz yıl önce birine borçlandım, gelip almadı. Emanet diye baktım. Kırk mal alıp sattım, satamadığım tek şey o.
- Yaşlanmış. | 2 | O da bana bakınca aynı şeyi düşünüyordur. Dişi yok, yine de hurmayı ağzında çevirip bana geri verir, paylaşır.
- Artık senindir o. | 4 | Defter öyle demiyor. ... Ama defter hiç gece kalkıp üstünü örtmedi.
> Şimdi ne yapalım? Borç borçtur. Alıp götürsen yolu kaldırmaz. Kalırsa ben borçlu ölürüm.
- Deveyi bırak, senedi yırtalım. | 4 | (Senedi eline aldı, yırtamadı. Deveye uzattı. Deve yedi.) ... Gördün mü? Alacaklı tahsil etti. | iz=yedi
- Genç bir deve ver, bu kalsın. | 4 | Yavrusu var. İnatçı, güzel. Borcum onunla kapanır, bu da benimle ihtiyarlar. Otuz yıldır akıl edemediğim hesap. | iz=genc
# 2 | 0 | bek=5 son odul=para:120,bec:ticaret:20
>?yedi Senet gitti ama içim rahat etmedi, yavrusunu kervana kattım. Karşılık değil, hediye. Senetle yollamadım, adıyla yolladım.
>?genc Yavru deve kervana katıldı, baş eğmeden yürüyor. Anası arkasından bir kere baktı, sonra hurmasına döndü.
- ?z_igne İstanbul’da bir çocuk onu bekliyor. Adı İğne. | 4 | İğne mi? (Uzun uzun güldü, deve de kalktı, merak etti.) Bir iğneden, bir makaradan, bir pusuladan... Çocuğa yaz: ticaret budur. Kimse zarar etmemiş. | iz=z_deve
- Anası iyi bakılıyor. | 3 | Ben ona bakıyorum sanıyordum. Sabah o beni uyandırıyor.
@t_edirne | Yarım kumaş | kim=t:edirne
# 1 | 0 |
> Kırk yıldır bir top kumaşın yarısını saklarım. Öteki yarısını bir kıza sattım, gelinlikti. “Bir gün tekrar gelip aynısından isteyeceğim” dedi, “kızım için.” Hesapladım, kızı çoktan evlenmiştir. Kumaş duruyor.
- Başkasına sat. | 1 | Beş kere satıyordum. Beşinde de elim makasa gitmedi. Makas da ihtiyarladı, belki ondan.
- Belki torunu gelir. | 4 | Torunu... (Kumaşı raftan indirdi, tozunu aldı.) Ben hep kızına göre hesaplıyordum. Bir nesil daha süre var demek. | iz=torun
- Modası geçmiştir. | -1 | Geçti. İki kere geçti, iki kere geri geldi. Kumaşın acelesi yok. Ben de beklerim. | iz=torun
# 2 | 0 | bek=8 son odul=para:60,bec:ticaret:15
> Dün genç bir kız geldi, elinde küçücük bir parça kumaş: “Anneannemin sandığından çıktı, bunun eşi olur mu?” Topu açtım. Renk tuttu. Kırk yıl sonra, parmak kadar fark yok.
- Kaça verdin? | 4 | Kırk yıl önceki fiyata. Kız “yanlış söylediniz” dedi. “Hayır” dedim, “o gün pazarlık etmiştik.”
- Anneannesi yaşıyor mu? | 4 | Kapıda bekliyormuş. İçeri girmedi. Camdan elini kaldırdı. Ben de kaldırdım. Kırk yıllık alışveriş bu kadar sürdü.
@t_selanik | Gölgesini satan dükkân | kim=t:selanik
# 1 | 0 |
> Dükkânımın önünde bir çınar var. Yazın gölgesine herkes oturur, kimse bir şey almaz. Yeğenim “gölgeden para alalım” dedi. Hesap yaptım: haklı, gölge dükkândan değerli.
- Gölgenin parası mı olur? | 3 | Her şeyin olur. Hava hariç, onu da bir gün düşünürler. Ama ağacı babam dikmiş, gölgeyi o dikmemiş sanki. | iz=bedava
- Al, neden almayasın? | 1 | Bir gün denedim. Bir ihtiyar kalktı, güneşe oturdu, bana baktı. Parayı geri verdim. Güneş de onun değildi. | iz=bedava
# 2 | 0 | bek=5 son odul=mal:zeytin:3,bec:ticaret:15
> Çınarın altına bir kova su koydum, tas da. Bedava. Bir hafta sonra dükkân doldu. “Suyunu içtik” diyorlar, utanıp bir şey alıyorlar. Yeğenim “amca bu hangi ticaret” dedi.
- Ne dedin? | 4 | “Eskisi” dedim. Babamın zamanında da böyleymiş. Ağacı bunun için dikmiş, kimse bana söylememiş, çünkü kimse sormamış.
- Kurnazlık bu. | 3 | Kurnazlık olsaydı ilk gün yapardım. Ama kurnaz sansınlar, yeğenim hayran kaldı, bozmayayım.
@t_belgrad | İki ordunun terzisi | kim=t:belgrad
# 1 | 0 |
> Savaşta iki orduya da kumaş sattım. Birine kırmızı, birine mavi. İkisi de bilmez. Aynı top kumaştı, yarısını boyattım. Ovada karşılaştılar. Ben tepedeydim. Kumaşım kumaşıma saldırdı.
- Pişman mısın? | 3 | Kumaştan değil. Kumaş ısıtır. İsteselerdi ikisine de aynı rengi verirdim, belki tanırlardı birbirini.
- Ticaret bu. | 1 | Ticaret kısmı akşama kadardı. Gece oturup toplayınca başka bir şey çıktı.
> Boyanmamış bir top kaldı. Ne yapayım, hâlâ bilmiyorum. Kırmızıya elim gitmiyor, maviye de.
- Öyle sat. Beyaz. | 4 | Beyaz bayrak mı derler? ... Çarşaf derler, kundak derler. Ordular kundak almaz. İyi. | iz=beyaz
- Sargı bezi yap, iki tarafa yolla. | 4 | İki tarafa. Yine iki tarafa. (İlk defa güldü.) Ama bu sefer ikisi de bilsin. | iz=sargi
# 2 | 0 | bek=6 son odul=para:50,bec:ticaret:15
>?beyaz Kumaştan kırk kundak çıktı. Kırkıncısını bir asker aldı, karşı taraftan, burada evlenmiş. “Ne renk olacak çocuğun” diye şaka yaptım. “Beyaz kalsın” dedi.
>?sargi Sargıları yolladım, içine ad yazdım, bu sefer saklamadım. İki taraftan da birer satır geldi. Biri “sağ ol”, öteki “bir daha kırmızı yollama” demiş. Biliyormuş demek.
- Rahatladın mı? | 4 | Terazi tam ortada değil. Ama artık hangi kefeye bakacağımı biliyorum.
@t_ankara | Yüz düğümlük ip | kim=t:ankara
# 1 | 0 |
~ Duvarda düğüm düğüm bir ip asılı. Tüccar konuşurken parmağıyla düğümleri sayıyor.
> Okuma bilmeyen bir çobanla kırk yıl alışveriş ettim. Defterimiz bu ip. Her düğüm bir borç, çözülen ödenmiş. Çoban kışın öldü. Oğlu geldi, “babamın borcu var mı” dedi. Üç düğüm duruyor.
- Üç düğümü söyle, öder. | 2 | Öder. Ama düğümlerin hangisi onun borcu, hangisi benimki, onu yalnız ikimiz bilirdik. Şimdi yalnız ben. | iz=kim
- İpi oğluna ver. | 4 | Borcuyla mı? ... Çocuk düğümü çözmeyi babasından görmüştür. Nasıl çözdüğüne bakarım, anlarım. | iz=ver
# 2 | 0 | bek=5 son odul=mal:yun:3,bec:ticaret:15
>?kim Gece ipi elime aldım, parmaklarım hatırladı. Üçüncü düğüm ters atılmış: o benim düğümüm. Ben borçluymuşum! Oğlana iki düğüm sildim, bir koyun verdim. “Babam bunu anlatmamıştı” dedi. Anlatmaz, kibardı.
>?ver Çocuk ipi aldı, üçüncü düğüme gelince durdu: “Bu babamın düğümü değil, ters.” Benimmiş. Yedi yıldır bana bakıp susmuş adam. Koyunu ben verdim çocuğa.
- İp ne oldu? | 4 | İlk yeni düğümü çocukla birlikte attık. Okuma biliyor bu, defter de tutar. Yine de ip istedi.
@t_konya | Hiç sarılmayan kilim | kim=t:konya
# 1 | 0 |
> Bir kadın bana kilim bıraktı, satayım diye. Köşesinde bir motif var, hiçbir yerde görmedim: iki çizgi, arası açık. Alıcı soruyor “ne demek”, bilmiyorum deyince ucuz istiyor. Kadın dağ köyünden, ayda bir iner.
- Kadına sor. | 4 | Sordum sayılmaz. “Güzelmiş” dedim, “değil” dedi. Bir dahaki ay adam gibi sorarım. | iz=sor
- Bir anlam uydur. | 1 | Uydurdum bile, “bereket” dedim, fiyat iki katına çıktı. Gece uyuyamadım. Kadın duyarsa? Soracağım. | iz=sor
# 2 | 0 | bek=7 son odul=mal:hali:1,bec:ticaret:15
> Söyledi. Kapıymış. “Biri gitti, kapıyı açık dokudum” dedi. O kadar. Kilimi raftan indirdim, satılık değil dedim, kadına parasını ben verdim. Ertesi ay yeni bir kilim getirdi.
- Motif nasıldı? | 4 | Aynı iki çizgi. Yalnız bu sefer arasında küçücük bir nokta vardı. “Mektup geldi” dedi. Güldü. İlk defa dişlerini gördüm.
- Kilim nerede? | 3 | Kapının önünde. Kimse basmasın diye üstünden atlıyorum, bu yaşta.
@t_halep | Sabunun kokusu | kim=t:halep
# 1 | 0 |
> Sabun yaparım, defne ile. Kırk yıldır koku almıyorum. Bir kış hastalandım, gitti. Kimse bilmez. Ustam “bugün nasıl olmuş” der, burnuma tutarım, başımı sallarım. Yalan söyleyen bir burun.
- Ustana söyle. | 2 | Ustam benden yaşlı. Onun da gözü görmüyor, rengini bana sorar. Biz ikimiz bir sabun ediyoruz. | iz=usta
- Kokuyu sana biri anlatsın. | 4 | Koku anlatılır mı? ... Kokla bakayım. Söyle bana, neye benziyor. Ticaret diliyle değil. | iz=anlat
# 2 | 0 | bek=5 son odul=mal:sabun:3,bec:ticaret:15
>?anlat “Yağmurdan sonra taş avlu” demiştin. Günlerce onu düşündüm. Anamın avlusu öyleydi. Burnum almadı, ama sen söyleyince aldı gibi oldu. Yeni sabunun adı “Avlu.”
>?usta Ustama söyledim. “Biliyorum” dedi, “otuz yıldır kokuyu değil yüzümü kokluyorsun.” O da rengi sorarken biliyormuş. Boşuna baş sallamışız ikimiz de.
- Satılıyor mu? | 4 | Herkes başka bir şey kokluyor. Kimi fırın diyor, kimi ana kucağı. Aynı defne. Ben yalnız dinliyorum, en iyi kısmı bana kaldı.
@t_budin | Köprü parası | kim=t:budin
# 1 | 0 |
> Köprüden geçiş parasını toplama işi benim. Bir ihtiyar kadın her gün geçer, bir akçe verir, karşıda oturur, akşam döner, bir akçe daha. Karşıda ne var diye baktım: hiç. Bir bank. Bizim yakaya bakıyor.
- Parasını alma. | 2 | Almak istemedim, kızdı. “Ben köprüyü kiralıyorum” dedi, “sadaka istemiyorum.” | iz=al
- Yanına otur bir gün. | 4 | Yanına... Gişeyi kim bekleyecek? (Gişeye baktı, omuz silkti.) Bir gün bedava geçsinler. | iz=otur
# 2 | 0 | bek=5 son odul=para:60,bec:ticaret:10
>?otur Oturdum. Parmağıyla gösterdi: “Şu pencere evimiz. İçeriden bakınca yalnız duvar görünüyor. Buradan bakınca içinde o varmış gibi oluyor.” O gün kaç kişi geçti bilmiyorum. Kutuya yine para atmışlar, kimse söylemeden.
>?al Parasını almaya devam ettim. Bir kutuda biriktirdim. Kışın nehir donunca köprü kapandı. Kutuyla bir kayıkçı tuttum, yalnız onun için. “Borcunuz köprüyeydi” dedim, “köprü de size borçlu.”
- Hâlâ geçiyor mu? | 4 | Her gün. Bazen el sallıyor pencereye. Pencerenin perdesi kımıldıyor, rüzgârdan. Rüzgâr da işini biliyor.
@t_venedik | Delik para | kim=t:venedik
# 1 | 0 |
~ Masada ortası delik bir altın var. Delikten ışık geçiyor.
> Kasamdan çıktı. Ağırlığı eksik, yani para değil. Delik düzgün, yani kaza değil. Arkasına çok küçük bir harf kazınmış: L. Kırk yıl para saydım, ilk defa bir para bana bakıyor.
- Kolye yapılmış olabilir. | 4 | Boyna asılan para... Birinin uğuru demek. Uğuru kasaya düşen adam ne hâldedir? | iz=yol
- Erit, zararını çıkar. | 0 | Eritirsem altın kalır, L gider. L’nin kilosu kaça, bilmiyorum. Kalsın. | iz=yol
# 2 | 0 | bek=3 son sonra=t_floransa odul=bec:ticaret:15
> Deftere baktım. Bir Floransalıdan gelmiş, yün borcuna karşılık. {@t:floransa} bilir onu. Götürür müsün? Tartma, söylemeyeceğim kaç çeker. Parasını değil hikâyesini geri verelim.
- Götürürüm. | 4 | İpe as istersen. Delik onun için açılmış. | iz=z_delik
@t_floransa | Borçlunun uğuru | kim=t:floransa
# 1 | 0 |
>?z_delik Bu parayı ben verdim Venedikliye. Bana da bir dokumacı vermişti, ağlayarak. “Bununla ödersem uğurum gider” dedi. Ben de “borcun gider” dedim. İkimiz de haklıydık. O günden beri tezgâhı durmuş.
>!z_delik Bir dokumacıdan borcuna karşılık delik bir altın almıştım, uğuruymuş. Verdiği günden beri tezgâhı durdu. Param geri geldi, adam gelmedi.
- Haksızlık etmişsin. | 2 | Etmedim. Keşke etseydim, özür dilemek kolay olurdu. Haklıyken ne diler insan?
- Uğura inanır mısın? | 3 | İnanmam. Ama o inanıyordu, tezgâh da ona inanıyordu. Zincirin tek halkası bende.
> Dokumacı Lyon’a gitmiş, orada tezgâh çokmuş. Adı Lucio. L o.
- ?z_delik Parayı ona ulaştırırım. | 4 | Yün borcunu sildim, söyle. Faiz olarak da şunu de: “Haklıydım, üzgünüm.” İkisi aynı cümlede olurmuş, bugün öğrendim. | iz=sil
- Ona yaz, borcunu sil. | 4 | Yazayım. Haklıyken özür dilemenin mektubu nasıl başlar? ... “Haklıydım” diye başlamasın bari. | iz=sil
# 2 | 0 | bek=3 son sonra=t_lyon odul=mal:kumas:2,bec:ticaret:10
> Defterden Lucio’nun sayfasını çıkardım. Arkasına bir baktım, kendi el yazım: “İyi dokur, yavaş öder.” Kırk yıl sonra kim benim için ne yazacak acaba.
- “Geç özür diledi” yazarlar. | 4 | (Güldü.) Geç, ama diledi. Kabul. Lyon’da {@t:lyon} bulur onu, bütün tezgâhları tanır.
- İyi bir şey yazarlar. | 2 | Yazdıran ben olmam, içim rahat. Lyon’a uğra, {@t:lyon} yardım eder.
@t_lyon | Susan tezgâh | kim=t:lyon
# 1 | 0 |
> Bu sokakta elli tezgâh işler. Seslerinden bilirim kim yorgun, kim âşık. Kırk dokuzu konuşur, biri susar. Floransalı Lucio. Önünde oturuyor, ipliğe dokunmuyor. Kirası bende, istemeye utanıyorum.
- ?z_delik Bunu ona götürelim. Uğuru. | 4 | (Paraya baktı, kalkarken sandalyeyi devirdi.) Yürü. Bu saatte pencerede olur. | iz=para
- Yanındaki tezgâh ona ritim versin. | 4 | Yandaki çocuk yavaş dokursa, duyar... Müziğe davet gibi. Kimse bir şey söylemez. Denerim. | iz=ritim
# 2 | 0 | bek=4 son sonra=t_paris odul=mal:ipek:1,bec:ticaret:15
>?para Parayı avucuna koydum. Hiç konuşmadı. Cebinden bir ip çıkardı, paradan geçirdi, ama boynuna asmadı. Tezgâhın ağırlığına bağladı. Delik onun içinmiş, mekiğin dengesiymiş! Uğur değil, alet! Gece boyunca takırdadı.
>?ritim Yandaki çocuk üç gün yavaş dokudu. Dördüncü sabah Lucio “yanlış vuruyorsun” diye bağırdı, kalktı, göstermek için oturdu. Kalkmadı bir daha. Elli tezgâh.
- Kira ne oldu? | 4 | Kumaşla ödedi. Arkasına küçük bir harf dokumuş, benim adımın ilk harfi. Satılmaz o artık.
> Kumaşın bir parçasını Paris’teki {@t:paris} bekliyor. Bekliyor ama niye bekliyor, kendi de söylemiyor. Götürür müsün?
- Götürürüm. | 3 | Katlama, sar. Katlanan ipek küser.
@t_paris | Hiç giyilmeyen elbise | kim=t:paris
# 1 | 0 |
~ Dükkânın vitrininde bir elbise duruyor, mankenin üstünde. Sağ kolu eksik.
> Yirmi yıldır bitiremem. Kolu için kumaş bulamadım, derim. Yalan. Kumaş geldi, üç kere geldi. Bitince satmak lazım. Satınca o vitrinde kim duracak?
- Kim için dikildi? | 4 | Kızım için. On altısındayken başladım. Sonra evlendi, gitti, denize yakın. Mutlu. Kötü bir şey yok. Yalnız ben hâlâ on altı için dikiyorum.
- Kolsuz sat, moda olur. | 2 | (Güldü.) Paris’te olur sahiden. İki kişi sordu bile.
> Lyon’dan gelen bu ipek kola tam yeter. Ölçmeden gördüm. Kötü haber bu.
- Bitir, ona yolla. | 4 | Otuz altı yaşında kadına on altılık elbise. ... Torunum on beşinde. On beşinde! Nasıl unuttum ben onu saymayı? | iz=torun
- Bitirme. Dursun. | 3 | İzin mi veriyorsun? İhtiyara izin verince ağlar, dikkat et. Ama düşüneceğim bunu, belki biri giysin artık. | iz=dur
# 2 | 0 | bek=7 son odul=para:80,bec:ticaret:15
>?torun Kolu diktim, yolladım. Mektup geldi: torun giymiş, kızım kapıda görmüş, kendini görmüş sanmış, oturmuş yere. “Baba bu elbiseyi hatırlıyorum, ben büyüdüm diye kızmıştın” yazmış. Kızmamıştım. Kumaş yetmemişti.
>?dur Elbise duruyordu. Dün kapı açıldı, kızım! Habersiz. Vitrine baktı. “Hâlâ mı baba?” dedi. Kolunu kendi dikti, akşama kadar. Giymedi. Mankene sarıldı, sonra bana.
- Vitrin boş mu şimdi? | 4 | Yeni bir elbise başladım. Bu sefer kendime, bir ceket. Kolları da var, baştan söyleyeyim.
@t_zara | Rüzgârın alacaklısı | kim=t:zara
# 1 | 0 |
> Yelken satarım. Rüzgâr yırtar, ben satarım. Kırk yıllık ortağım rüzgâr. Bu yaz hiç esmedi. Gemi kalkmıyor, yelken yırtılmıyor, ben aç kaldım. Denize bakıp “es” demeye utanıyorum, balıkçıların çocukları var orada.
- Yelkeni gölgelik diye sat. | 4 | Gölgelik? (Dışarı baktı. Meydanda herkes güneşten duvara yapışmış.) ... Ortağımı değiştiriyorum. Güneş. | iz=golge
- Rüzgâr döner. | 2 | Döner. Döndüğü gün dua ettiğimden utanacağım. En iyisi bir daha hiç dua etmeyeceğim bir mal bulmak. Gölgelik belki. | iz=golge
# 2 | 0 | bek=5 son odul=para:60,bec:ticaret:15
> Bütün meydan benim yelkenlerin altında. Eski, yamalı olanları astım. Gemiciler geliyor, yamasından tanıyor kendi gemisini: “Bu fırtınada ben vardım!” Anlatıyorlar. Oturup dinliyor herkes.
- Rüzgâr esince ne olacak? | 4 | Dün esti! Bütün meydan kalkıp uçacak gibi oldu. Çocuklar bağırdı, “yola çıkıyoruz!” Yelkenler yırtılmadı, sağlammış. Bir an üzüldüm, alışkanlık.
@t_viyana | Üç ortaktan biri | kim=t:viyana
# 1 | 0 |
~ Kasanın üstünde üç kilit var. Yanındaki çivide tek bir anahtar asılı.
> Gençken üç ortaktık. Ben, Nürnberg’de {@t:nurnberg}, Prag’da {@t:prag}. Bu kasayı aldık, üç kilit taktık: kimse yalnız açamasın. Sonra kavga ettik. Yirmi altı yıl. İçinde ne var, unuttum.
- Çilingir çağır. | 1 | Çilingir üç kilidi açar, üç ortağı açamaz.
- Öteki iki anahtarı toplayayım. | 4 | Verirler mi? Kapıdan kovarlar seni. Kibar kovarlar, ikisi de iyi aileden. ... Benimkini al. Üçü bir arada gelsin. | iz=z_kilit
# 2 | 0 | bek=2 son sonra=t_nurnberg odul=bec:ticaret:15
> Kavgayı da unuttum sanıyordum. Dün gece aklıma geldi: nereye gidelim diye kavga ettik. Ben deniz dedim, biri dağ dedi, biri “burada kalalım” dedi. Hiçbirimiz bir yere gitmedi.
- Nürnberg’e ilk ben giderim. | 4 | Ona “hâlâ haksızsın” de. Gülerse barışmıştır. Gülmezse de haksız.
- Çocukça bir kavga. | 3 | Gençtik. Çocuk olsak yarına barışırdık.
@t_nurnberg | İkinci kilit | kim=t:nurnberg
# 1 | 0 |
>?z_kilit Viyana’daki ihtiyar mı yolladı? “Hâlâ haksızsın” mı dedi? (Gülmemek için bıyığını çekti.) O dağ demişti! Deniz diyen bendim! Yirmi altı yıldır yanlış kavgayı hatırlıyor.
>!z_kilit Viyana’da üç kilitli bir kasa durur, bir anahtarı bende. Ortaktık. Ben deniz dedim, biri dağ, biri “burası.” Dağıldık. Sen ikna edici birine benziyorsun, bari dinle.
- Denize gittin mi sonra? | 4 | Hayır. Dükkânda küçük gemiler yapıp satıyorum, saatli, yürüyor. Denizi görmeden yedi yüz gemi sattım.
- Anahtarı ver, kasa açılsın. | 3 | Açılınca ne olacak? İçindeki para üçe bölünür, biz bölünmüşüz zaten. ... Ama merak ediyorum, itiraf edeyim.
> Bir şartla veririm. Kasa üçümüz varken açılacak. Mektupla olmaz, vekille olmaz.
- Kabul. Prag’a da söylerim. | 4 | Prag’daki “burası” diyendi. Yerinden kaldıramazsın onu. Kaldırırsan anahtar senin olsun. | iz=sart
- Diziniz yola dayanır mı? | 3 | Diz dayanmaz, merak dayanır. Merak dizden gençtir, dizi taşır. Prag’dakine de sor bakalım. | iz=sart
# 2 | 0 | bek=3 son sonra=t_prag odul=mal:saat:1,bec:ticaret:10
> Eşyamı topladım. Bir küçük gemi de koydum heybeye. Çırak “nereye” dedi, “ortaklarıma” dedim. Yirmi altı yıldır çoğul kullanmamıştım o kelimeyi.
- Prag’dakini de alır gelirim. | 4 | “Burası” der sana. “Orası da burası” de. O böyle laflardan hoşlanır.
@t_prag | Üçüncü kilit | kim=t:prag
# 1 | 0 |
~ Tüccar pencerenin önündeki koltukta oturuyor. Koltuğun kolçakları elinin şeklini almış.
> Otuz yıldır bu koltuktayım. Dünya bana geliyor, ben gitmiyorum. Gençken üç ortaktık, ikisi gitmek istedi, ben “burası iyi” dedim. Sonra onlar da gitmedi, ama kızdılar. Kalmanın suçu hep bende kaldı.
- Viyana’da bir kasa bekliyor. Üçünüzü. | 3 | Kasayı ben seçmiştim. Üç kilit de benim fikrimdi. Ayrılınca biri açamasın diye değil. Açmak için buluşalım diye.
- Orası da burası. | 4 | (Başını kaldırdı, uzun uzun baktı.) Bunu sana Nürnberg’deki söylemiş olmalı. Hâlâ hatırlıyor nasıl konuştuğumu.
> Kalkarsam koltuk soğur. Bu yaşta soğuyan koltuğa bir daha oturulmaz.
- Koltuğu da götürelim. | 4 | (Ağzı açık kaldı. Sonra omuzları sarsıldı.) Arabaya! Koltukla birlikte! Ben yine oturmuş olurum! | iz=koltuk
- O zaman ayakta kalırsın, ne güzel. | 4 | Ayakta. ... Ver elini. Yavaş. (Koltuk gıcırdadı, arkasından bakar gibi.) | iz=kalk
# 2 | 0 | bek=6 son odul=para:150,bec:ticaret:20
>?koltuk Viyana’ya koltukla girdim, arabanın üstünde. Bütün sokak alkışladı. İki ihtiyar kapıda bekliyordu, gözlerinden yaş geliyordu, gülmekten diyorlar.
>?kalk Viyana’ya kadar yürüyüp bindim, binip yürüdüm. İki ihtiyar kapıda duruyordu. Üçümüz de birbirimizin yaşlılığına kızdık önce.
> Üç anahtar, üç kilit. Kasanın içinde bir kâğıt vardı, gençliğimizin yazısı: “Kavga edersek bunu okuyalım: kim haklıysa hesabı o öder.” Altında üç kişilik meyhane parası.
- Kim ödedi? | 4 | Üçümüz de “ben haksızdım” dedik! Hiçbirimiz ödemek istemedi! Kavga ettik. Yirmi altı yıl sonra, aynı masada. Ne güzeldi. Parayı sana veriyoruz, sen haklıymışsın.
@t_moskova | Beş kat kürk | kim=t:moskova
# 1 | 0 |
>?z_post Vologda’dan mı? Otur, soğuk getirmişsin içeri.
> Kürk satarım, en iyisini. Bir beyaz tilki vardı, kusursuz, kimseye satmadım. Müşteriler fiyatını sordukça artırdım, sonunda öyle pahalı oldu ki ben bile alamam. Dün gece düşündüm: ben onu saklıyor muyum, o beni mi?
- Giy onu. | 4 | Ben mi? Tüccar malını giymez, aşçı kendi yemeğini... (Kürkü omzuna aldı, aynaya baktı.) Çok sıcak bu. Kimse söylemedi bana. | iz=giy
- Üşüyen birine ver. | 4 | Kapıda bir kar kürüyen var, gömlekle. Ona bunu versem... şehirde bir kar kürüyen gezecek, beyaz tilkiyle! | iz=ver
# 2 | 0 | bek=5 son sonra=t_nijni odul=mal:kurk:1,bec:ticaret:15
>?giy Giyip çarşıya çıktım. Herkes selam verdi, bana değil, kürke. Eve geldim, astım. Ertesi gün eski hırkamla çıktım, üç kişi selam verdi. Üçünü de yazdım, onlar benim müşterim.
>?ver Kar kürüyen kürkü aldı, kokladı, geri verdi: “Bununla eğilemem.” Bana kendi yün atkısını önerdi, üşümüşüm diye! Atkıyı aldım. Kürkü sattım, ona kalın bir palto aldım. Eğilebiliyor.
>?z_post Postun yolu Nijni’den geçer. {@t:nijni} ile konuş. Panayırda kaybolan her şeyin defterini o tutar.
>!z_post Nijni’ye gidersen {@t:nijni} ile konuş. Panayırda kaybolan her şeyin defterini tutar, kendi kaybettiği hariç.
- Konuşurum. | 3 | Kapıyı çabuk kapat. Soğuk da bir müşteridir, davetsiz gelir, hiç almaz.
@t_novgorod | Yankı veren depo | kim=t:novgorod
# 1 | 0 |
> Eskiden yabancı tüccarlar burada otururdu, koca bir avlu dolusu. Gittiler, depoları boş kaldı, ben aldım. Boş depoya girip konuşuyorum bazen, ses dönüyor. Yalnız kalınca insan kendi yankısıyla pazarlık ediyor.
- Kim kazanıyor? | 4 | O. Son sözü hep o söylüyor.
- Depoyu doldur. | 1 | Neyle? Dolu depo konuşmaz. Ben ikisini de denedim.
> Geçen gün bir çocuk korosu geldi, “prova yapabilir miyiz” dediler, ses güzelmiş. Kirası ne olur, hesaplayamadım.
- Kira alma, kapıyı açık bırak. | 4 | Kapı açık olursa sokaktan duyulur. Sokak durur, dinler. Duran sokak bir şey alır... Yok, bırak. Hesap yapmayacağım bu sefer. | iz=acik
- Haftada bir akçe al. | 2 | Bir akçe. Ciddi olsun diye. Çocuk getirir, sayar, makbuz ister. Ben de veririm. | iz=akce
# 2 | 0 | bek=6 son odul=para:50,bec:ticaret:10
>?acik Kapı açık. Akşamları dışarıda yüz kişi duruyor, karda. Şapkalarını çıkarmışlar. Kimse bir şey almıyor. Hayatımın en kârsız ayı, ben her akşam oradayım.
>?akce Çocuk her hafta bir akçe getiriyor, iki eliyle. Dokuz akçe oldu. Dün koro bana bir şarkı söyledi, içinde adım geçiyor. Karşılığı neymiş diye sordum: “Dokuz akçe.”
- Yankı ne diyor? | 4 | Artık geç dönüyor. Meşgul. İçinde otuz çocuk var.
@t_smolensk | Saman altındaki mektuplar | kim=t:smolensk
# 1 | 0 |
> Sınırdan mal geçiririm, izinli, damgalı. Dün samanın altından bir deste mektup çıktı. Benim değil. Biri arabamı kullanmış. Casus mektubu mu, aşk mı, açmadan bilinmez. Açarsam suç, açmazsam suç.
- Arabacına sor. | 4 | Yirmi yıllık arabacım. Sorarsam ya yalan söyler ya doğru, ikisi de bir şeyi bozar. ... Soracağım ama. Gece, ahırda. | iz=sor
- Yak gitsin. | 0 | Yazan biri beklerken mi? Kâğıt yanar, bekleyen yanmaz, daha kötü olur. Önce kimin, onu sorayım. | iz=sor
# 2 | 0 | bek=4 son odul=para:70,bec:siyaset:15
> Arabacım ağladı. Mektupların hepsi onun. Kendi karısına! Savaşta sınır aradan geçmiş, köyü karşıda kalmış. Yirmi yıldır her seferde bir mektup saklıyor samana, karşıda bir değirmenci alıp veriyormuş. Bana söylemeye utanmış.
- Şimdi ne yapacaksın? | 4 | Mal listesine bir satır ekledim: “Bir deste mektup, değeri beyan edilmedi.” Gümrükçü baktı, damgaladı. Yüzüme bakmadı, sağ olsun.
- Karısını getir. | 4 | Bahara. Listeye “bir kadın, bir keçi, iki sandık” yazacağım. Gümrük ne alırsa veririm.
@t_bahcesaray | Ödünç söz | kim=t:bahcesaray
# 1 | 0 |
> Bizde senet azdır, söz çoktur. Dedem bir adama “ihtiyacın olursa gel” demiş. Elli yıl sonra torunu geldi kapıya: “Dedeniz söz vermiş.” Çok şey istiyor. Bir sürü. Yüz koyun.
- Senet yok, vermek zorunda değilsin. | 1 | Zorunda değilim. Zorunda olsam kolaydı, kızardım, verirdim.
- Dedenin sözü kaç koyun eder? | 4 | İşte bunu düşünüyorum üç gündür. Yüz desem sözüm ucuzlar, sıfır desem dedem. | iz=ver
# 2 | 0 | bek=6 son odul=mal:sahtiyan:2,bec:ticaret:15
> Verdim. Yüz koyun. Adam gitti, ben defteri kapattım, “dedem pahalıya patladı” dedim. Bahara kapıda yüz otuz koyun! “Dedeniz borç vermiş, biz kuzusunu getirdik” dedi. Otuzunu geri yollamaya kalktım, küstü.
- İyi alışveriş. | 3 | Alışveriş değil bu, başka bir şey. Elli yıl sonra senin torunun gelsin, aynı kapı.
- Sen de bir söz ver. | 4 | Verdim. Sana veriyorum. İhtiyacın olursa gel. Ne istediğini şimdiden düşünme, tadı kaçar.
@t_orkapi | Göl tuzunun rengi | kim=t:orkapi
# 1 | 0 |
~ Masada küçük kâseler var, hepsinde tuz: beyaz, gri, biri de soluk pembe.
> Gölden çıkar bu. Pembesi yalnız yazın, üç hafta. Alıcı pembeyi istemez, “bozuk” der. Ben yıllardır ayırırım, atmam. Kırk çuval pembe tuzum var. Kimseye anlatamıyorum güzelliğini.
- Bana anlat. | 3 | Güneş batarken göl de o renktir. Tuz akşamı almış içine. Bunu söyleyince alıcı bana “ucuz mu o zaman” diyor. | iz=anlat
- Saraylara yolla, nadir diye. | 4 | Nadir... Bozuk olan çok olunca ucuz, az olunca nadirmiş. (Kırk çuvala baktı.) Otuz dokuzunu saklayayım ben. | iz=nadir
# 2 | 0 | bek=6 son odul=mal:tuz:4,bec:ticaret:15
>?nadir Küçük keselere koydum, “akşam tuzu” dedim. Saray aşçısı üç kese aldı, sonra otuz. Şimdi beyazı “sıradan” diyorlar. Beyaza ayıp oldu biraz, ikisi de aynı göl.
>?anlat Anlattıklarımı bir ressam dinledi, pembeyi aldı, boyaya kattı. Geçen hafta bir resim yolladı: bizim göl, akşam. Dilini değdirsen tuzlu. Değdirdim.
- Gölü görmek isterim. | 4 | Yazın gel, üç hafta. Ayakkabını çıkar. Hiçbir şey satma, hiçbir şey alma. Ben de orada öyle dururum.
@t_erzurum | Açılmayan denk | kim=t:erzurum
# 1 | 0 |
~ Dükkânın köşesinde sıkı sıkı bağlanmış bir denk duruyor. Üstünde mum mühür, üstünde de ayak izleri: çocuklar basıp oynamış yıllarca.
> Babamdan kaldı. “Açma, sahibine ver” demiş, sahibini söylemeden gitmiş. Kırk yıldır duruyor. Mühürde bir nar var. Tebriz işi bu, orada {@t:tebriz} eski mühürleri bilir.
- Kırk yıl hiç merak etmedin mi? | 4 | İlk on yıl her gece. Sonra dengin üstünde yemek yer olduk, masa oldu, çocuklarım onun üstünde büyüdü. Artık içindekinden çok kendisi lazım bize.
- Götüreyim Tebriz’e. | 4 | Ağır. Katırla götür. Ayak izlerini silme, kızımınki var, şuradaki küçük. | iz=z_denk
# 2 | 0 | bek=2 son sonra=t_tebriz odul=bec:ticaret:15
> Dengin yeri boş kaldı. Kedi gelip aynı yere yatıyor, havaya yatmış gibi. Sahibi çıkarsa söyle, içinden ne çıkarsa çıksın, kırk yıl iyi bakıldı.
- Söylerim. | 4 | Bir de sor: geç mi kaldık? Babam adına soruyorum.
- Yerine bir masa al. | 3 | Aldım. Kimse oturmuyor.
@t_tebriz | Nar mührü | kim=t:tebriz
# 1 | 0 |
>?z_denk Nar. (Mührü parmağıyla okudu, gözünü yumdu.) Bunu kazıyan usta ağabeyimdi. Elli yıl önce. Üç kişiye mühür kazıdı, üçü de Kazvin’e gitti.
>!z_denk Ağabeyim mühür kazırdı. Nar severdi, nar kazırdı. Her mühürden iki baskı alır, birini bana verirdi. Elimde hepsi durur. Kendi durmaz.
- Ağabeyine ne oldu? | 3 | Gözü gitti. Mührü parmağıyla kazımaya devam etti, daha güzel oldu. Sonra parmağı da yoruldu.
- Baskılara bakalım, kimin mührü? | 4 | (Bir kutu açtı, yüzlerce küçük mum parçası.) Şu. Altında benim çocuk yazım: “Kazvinli gelin.” Gelinmiş demek. Tüccar değil.
> Gelinin adı yazmıyor. Ama ağabeyim nara bir tane eksik koymuş, bak, kabuğu çatlak. Bunu yalnız ayrılık için yapardı.
- Kazvin’de sorarım. | 4 | {@t:kazvin} düğünlere kumaş satardı, hatırlar. Yaşlıdır, yüksek sesle sor, narı da söyle. | iz=sor
# 2 | 0 | bek=3 son sonra=t_kazvin odul=mal:hali:1,bec:ticaret:10
> Gece kutudaki bütün mumları dizdim. Yüz on dört nar. Yalnız birinin kabuğu çatlak. Elli yıl bakmışım, görmemişim. Sen bir denk getirdin, ağabeyim bir kere daha konuştu.
- Kutuyu iyi sakla. | 3 | Saklamayacağım. Masaya diziyorum, torunlar narları sayıyor. Hep yüz on üç çıkarıyorlar.
@t_kazvin | Kaybolan çeyiz | kim=t:kazvin
# 1 | 0 |
> Düğün kumaşı satarım. Elli yıl önce bir gelin vardı, çeyizi Erzurum yolunda kayboldu. Düğün yine oldu, kimse çeyizi sormadı. Gelin sordu. Her yıl bir kere gelir, “denk geldi mi” der. Sonuncusunda artık soruyu gülerek sordu.
- ?z_denk Denk geldi. | 4 | (Elindeki makas masaya düştü.) ... Elli yıl “gelmedi” demeye alıştım. Ağzım öbürünü bilmiyor. Sen söyle ona. Yok, birlikte. | iz=geldi
- Bir gün “geldi” diyebilirsin. | 3 | Bir gün. Her yıl kapıdan girince yüzümü hazırlıyorum: üzgün ama umutlu. Çok zor bir yüz. | iz=bekle
# 2 | 0 | bek=4 son sonra=t_resht odul=mal:kumas:2,bec:ticaret:15
>?geldi Kadın yetmişinde. Dengin başına oturdu, bir saat açmadı. Sonra üstündeki çocuk ayak izlerini gördü. “Kim bastı bunlara” dedi. “Bekçileri” dedim. “İyi bakmışlar” dedi, açmadan elini koydu izlerin üstüne.
>?bekle Bu yıl da geldi. “Denk geldi mi” dedi. “Yolda” dedim, ilk defa. Yalan söyledim. Yüzü aydınlandı. Gelmezse ne yaparım bilmiyorum. Gelirse ne yapacağını o da bilmiyor.
- İçinde ne varmış? | 4 | Annesinin dokuduğu örtü, bir ayna, bir de kuru nar. Örtüyü Reşt’teki kızına yolluyor. “Ben elli yıl örtmeden yaşadım” dedi, “o örtsün.”
> Reşt’te {@t:resht} ipek böceği besler, kızı tanır. Uğrarsan elden ver şunu. Posta bir kere kaybetti bizi.
- Götürürüm. | 4 | Yağmura dikkat. Orada hep yağar.
@t_resht | Yağmurda kurutulan ipek | kim=t:resht
# 1 | 0 |
~ Tavandan yüzlerce ipek çilesi sarkıyor. Dışarıda yağmur. İçeride sekiz mangal yanıyor.
> İpek nemi sevmez, bu şehir kuruyu bilmez. Ömrüm mangalla geçti. Kömüre verdiğim parayla başka şehirde üç dükkân açardım. Oğlum “taşınalım” diyor, güneşli bir yere. Cevap veremiyorum.
- Burada ne var ki kalıyorsun? | 4 | Yağmur sesi. Güleceksin. Kuru şehirde bir gece kaldım, uyuyamadım. Sessizlikten kulağım ağrıdı.
- Oğlun haklı. | 2 | Haklı. Haklı oğul güzel şey, insan onunla kavga bile edemiyor.
> Bir karar vermem lazım, mevsim dönmeden.
- Oğlun gitsin dükkân açsın, sen ipeği yolla. | 4 | O kurutur, ben yetiştiririm. İki şehir, bir ipek. Mangalları da o satsın. | iz=iki
- Kal. Mangal da senin yağmurun gibi olmuş. | 3 | (Mangallardan birine bir kömür attı, çıtırtısını dinledi.) İkisi birden çalıyor bak. Biri dışarıda, biri içeride. Nasıl bırakayım. | iz=kal
# 2 | 0 | bek=6 son odul=mal:ipek:2,bec:ticaret:10
>?iki Oğlum kuru şehirden yazdı: “Baba, ilk gece uyuyamadım. Çatıya su döktürdüm.” Güldüm, sonra mektubu mangalın üstünde kuruttum. Benim sesimden ona da kalmış.
>?kal Oğluma “kal” dedim, kalmadı. Üç hafta sonra döndü. “Orada herkes erken uyanıyor, güneş vuruyor” dedi, alınmış gibi. Mangalın başına oturdu. Karışmadım.
- Kazvin’deki kadının kızını tanır mısın? | 4 | Komşumdur. Annesi elli yıldır bir şey bekler, derdi hep. Geçen gün omzunda eski bir örtü gördüm, kırmızı narlı. Sormadım. Yağmurda dikildi, ıslatmadan örttü çocuğunun başına.
- İpeğin güzel. | 3 | Yağmurdan öyle. Kimseye söyleme, mangal sanıyorlar.
@t_isfahan | Sahte mavi | kim=t:isfahan
# 1 | 0 |
> Çini boyası satarım. Gerçek mavi taştan çıkar, pahalıdır. Gençken bir camiye sahte mavi sattım, belli olmaz diye. Belli olmadı. Otuz yıldır önünden geçerim, yalnız ben görürüm. Her yağmurda biraz soluyor.
- Söyle, değiştirsinler. | 4 | Söylersem adım gider. Söylemezsem mavi gider. Mavi benden sonra da orada duracak, adım durmaz. | iz=soyle
- Kimse fark etmemiş. | 0 | Ben fark ettim. Otuz yıl bir kişi yeter insana. | iz=gizli
# 2 | 0 | bek=7 son odul=para:60,bec:ticaret:15
>?soyle Gittim, söyledim. Yaşlı çini ustası güldü: “Biliyordum. O gün param yetmiyordu, ben de sana sahte akçe vermiştim.” Otuz yıldır ikimiz de önünden geçip başımızı eğiyormuşuz. Birlikte çıktık iskeleye.
>?gizli Gece iskele kurdum, elimde gerçek mavi. Üç çiniyi değiştirdim. Dördüncüde bekçi yakaladı. “Hırsız mısın?” dedi. “Tersi” dedim. Anlatınca feneri tuttu sabaha kadar.
- Şimdi nasıl görünüyor? | 4 | Aynı. Kimse farkı bilmiyor. Ben artık önünden başım yukarıda geçiyorum, boynum tutuldu, alışık değil.
@t_sam | Kılıçtan makas | kim=t:sam
# 1 | 0 |
> Çelik satarım. Bizim çelik dalga dalga olur, sırrını bilen usta azaldı. Son usta bana bir kılıç getirdi, “son kılıcım, en iyisi” dedi. Üç bey istiyor. Üçü de birbirine karşı kullanacak.
- En çok verene sat. | 1 | En çok veren en çok kızgın olan. Kılıç öfkeye değil, ele verilir, usta öyle derdi. | iz=sakla
- Kılıcı başka şeye dövdür. | 4 | Ustanın son kılıcını mı? ... Usta dün karısına makas arıyordu. Karısı terzi, makası kırılmış. | iz=makas
- Sakla, kimseye verme. | 3 | Saklanan kılıç rafta büyür. Merak eder herkes. Ama olsun, rafta kan yok. | iz=sakla
# 2 | 0 | bek=6 son odul=mal:celik:2,bec:ticaret:15
>?makas Usta baktı kılıca, baktı karısına, güldü, ateşe koydu. Şam çeliğinden makas! Üç bey duyunca bağırdı, sonra karıları duydu. Şimdi yüz makas siparişi var. Kimse ustalığı öğrenmek istemiyordu, dört çırak geldi.
>?sakla Kılıcı rafa koydum. Usta her hafta gelip siliyor, “iyi ki satmadın” diyor. Yanına bir çırak getirdi, kılıca bakıp dalgaları sayıyor. Kılıç kesmeden öğretmeye başladı.
- Usta mutlu mu? | 4 | “Otuz yıl ayırdım insanları” dedi, “şimdi birleştiriyorum.” Şaşırdım, makas da keser. “Evet” dedi, “ama dikilecek şeyi.”
@t_kudus | Hatıra toprağı | kim=t:kudus
# 1 | 0 |
> Hacılara küçük keselerde toprak satarım. Nereden alıyorum sanıyorsun? Evimin arka bahçesinden. Kutsal şehrin toprağı, yalan değil. Ama bir kadın dün keseyi öptü, ağladı. Soğan ekerdim ben oraya.
- Toprak toprak. | 1 | Ben de öyle dedim kendime. Kadının yüzünü görmesem devam ederdim. Nereden olduğunu yazacağım üstüne. | iz=soyle
- Söyle, nereden olduğunu. | 4 | “Bahçemden” desem kim alır? ... Belki “bahçemden” demek en doğrusudur. Kutsal yerde bir bahçe. | iz=soyle
- Bahçeyi güzelleştir. | 4 | Yani yalan olmasın diye doğruyu mu büyüteyim? Ağaç dikeyim, su koyayım... Gelsinler, oturup kendileri alsınlar. | iz=bahce
# 2 | 0 | bek=7 son odul=para:50,bec:ticaret:15
>?soyle Keselerin üstüne yazdım: “Arka bahçemden, soğan ektiğim yerden.” Kimse vazgeçmedi! Biri “soğan nasıldı” diye sordu. Kadın mektup yazmış: toprağı saksıya dökmüş, içinden bir soğan çıkmış.
>?bahce Bahçeye üç ağaç, bir taş oturak koydum. Artık satmıyorum, gelen avuçluyor. Giderken bir şey bırakıyorlar: kendi memleketlerinin toprağını. Dün saydım, on dokuz şehir var bahçemde.
- Soğan ekiyor musun hâlâ? | 4 | Ekiyorum. Daha tatlı oluyor sanki. Karım “sen değiştin” diyor, soğan aynıymış.
@t_bagdat | Kitap satan adam | kim=t:bagdat
# 1 | 0 |
> Nehir bir zamanlar mürekkepten kararmış, kitapları attıkları gün. Dedemin dedesi kıyıdan ıslak bir yaprak çekmiş. Yarım sayfa. Bir yıldız tarifi. Dünyada eşi var mı bilmiyorum. Bir âlim servet teklif etti.
- Sat, o daha iyi bakar. | 2 | Bakar. Ama adını üstüne yazar. Yarım sayfanın adı yok, güzelliği orada. | iz=kopya
- Kopyasını ver, aslı kalsın. | 4 | Kopya... Yedi nesildir kimse kopyalamamış! “Kaybolur” diye saklamışız, saklanan da kaybolurmuş. Kalemim nerede? | iz=kopya
# 2 | 0 | bek=7 son odul=mal:kagit:2,bec:siyaset:15
> Kırk kopya yaptırdım, kırk şehre yolladım. Altına “öteki yarısı sizde mi?” yazdım. Dün bir mektup geldi, uzak bir yerden. İçinde yarım sayfa. Başka el, başka dil. Ama yıldız kaldığı yerden devam ediyor!
- Yıldız bulundu mu? | 4 | Gece çatıya çıktık, tarifi okuduk, parmağımla gösterdim. Oradaydı. Hep oradaymış. Nehir yıldızı ıslatamamış.
@t_trabzon | Fındık hesabı | kim=t:trabzon
# 1 | 0 |
> Bir müşterim var, fındığı tane tane sayar. Çuvalda bir tane eksik çıkarsa geri yollar. Geçen hafta bir tane fazla çıktı! Onu da geri yolladı, yayan, üç saatlik yoldan, tek fındık. Ben de ona geri yolladım. O yine yolladı.
- Fındığı ye, bitsin. | 1 | Yiyemem. Deftere kimin yazacağım? | iz=surer
- Mektup koy yanına. | 4 | Mektup mu? Yıllardır alışveriş ederiz, hiç yazmadık. Adını bile fiyat etiketinden bilirim. | iz=mektup
# 2 | 0 | bek=5 son odul=mal:nohut:2,bec:ticaret:15
>?mektup Mektuba “fındık sizin, yolu benim” yazdım. Cevap: “Fındık senin, selamı benim.” Altında üç satır daha vardı, oğlunu kaybetmiş, sayınca aklı duruyormuş. Tek tek. Ertesi çuvalı saymadım, “sen say” diye açık yolladım.
>?surer Fındık yedi kere gitti geldi. Sekizincide kendi geldi, avucunda fındık. “Bir bardak su ver” dedi, “yoruldum.” Otururken anlattı, oğlunu kaybetmiş, sayınca aklı duruyormuş. Fındığı ikiye böldük.
- Arkadaş olmuşsunuz. | 4 | Bilmem. Ayda bir geliyor, sayıyor, ben de sayıyorum. İkimiz farklı buluyoruz. Baştan başlıyoruz.
@t_sofya | Gül tarlasındaki arı | kim=t:sofya
# 1 | 0 |
> Gül yağı satarım. Bir damlası bir tarla eder. Bu yıl komşum kovan koydu, arılar güllere giriyor. Arısını mahkemeye verdim. Gülme. Kadı da gülmedi, “arıyı getirin” dedi.
- Arı olmazsa gül olmaz. | 4 | Komşum da onu dedi, ben bağırdım. Bağırınca haklı oluyorum sanıyorum. Kadıya gidip geri alayım mı davayı? | iz=geri
- Arılar yağı çalıyor mu? | 2 | Çalmıyor. Ölçtüm. Geçen yıldan çok çıktı hatta. Onu kadıya söylemedim. | iz=geri
# 2 | 0 | bek=5 son odul=mal:bal:3,bec:ticaret:10
> Davayı geri aldım. Komşuma gittim, kapıyı açtı, elinde bir kavanoz: “Gül balı. Yarısı senin, arı senin tarladan yedi.” Tattım. Otuz yıldır kokusunu satarım, tadını hiç bilmezmişim gülün.
- Ortak ol. | 4 | Olduk. Kavanozun üstüne iki isim yazdık, bir de arı çizdik. Arıya pay düşmüyor diye kadı takıldı, “bir dahaki dava o.”
@t_kefe | İmzasız alıcı | kim=t:kefe
# 1 | 0 |
> Limanda bir pazar var, insan pazarı. Ben oradan geçmem, kenarından dolanırım. Kırk yıldır dolanıyorum. Yol uzuyor, ayağım ağrıyor. Dün küçük bir kız bana baktı oradan. Dolanamadım.
- Ne yaptın? | 2 | Hiç. Durdum. Cebimde baharat parası vardı. Gemi bekliyordu, mal bekliyordu. Durdum, sonra yürüdüm. Döndüğümde hâlâ oradaydı.
- Parasını öde, özgür bırak. | 4 | Birini alsam öteki kalıyor. Kırk yıl bunu dedim kendime. Kız “öteki” değildi dün. Yüzü vardı. | iz=al
> Param bir kişiye yeter, belki ikiye. Pazar yarın da kurulacak.
- Yarın da gel. Ben de veririm. (100 akçe) | 4 | Yarın da. Ertesi gün de. Bitmez bu, biliyorsun. ... Bitmesin. Dolanmaktan iyi. | para=-100 iz=iki
- Bir kişi bir kişidir. | 4 | Öyle. Bütün ömrüm toplama yaptım, birin değerini unutmuşum. | iz=bir
# 2 | 0 | bek=6 son odul=bec:ticaret:20,nam:8
>?iki Üç kişi çıkardık. Kız, kardeşi, bir de ihtiyar bir adam, kimse istemiyordu onu. Adları kâğıda yazdım, yanına fiyat sütunu koymadım. Defterimde ilk defa bir sütun boş ve doğru.
>?bir Kızı çıkardım, köyünü bulduk, iki günlük yol. Giderken bana bir taş verdi, limandan. “Parası bu” dedi. Kasada duruyor, en üstte.
- Kenarından dolanmıyorsun artık. | 4 | Ortasından yürüyorum. Satıcılar yüzüme bakmıyor. Her ay, param neye yeterse. Ayağım yine ağrıyor, ama başka türlü.
@t_amasya | Kitap kokulu elma | kim=t:amasya
# 1 | 0 |
> Kışın elmaları eski kitapların arasında saklarım, sahaflıktan kalma alışkanlık. Elma çürümez, kitap kokar. Geçen kış bir öğrenci geldi, kitap soracak sandım, elma istedi. Elmayı yerken altındaki sayfayı okudu. Ertesi gün yine geldi.
- Elmayı her gün başka kitaba koy. | 4 | (Gözlüğünü çıkardı, silip taktı.) Bugün tarih, yarın şiir... Çocuk fark etmeden bitirir bütün rafı! | iz=gezdir
- Kitabı ona ver. | 3 | Versem götürür, okumaz, kutsallaşır. Elmanın altındaki kitap daha rahat okunuyor. Ama elma her gün aynı yerde, onu değiştireyim. | iz=gezdir
# 2 | 0 | bek=8 son odul=mal:kagit:1,bec:hitabet:15
> Elma bitti, kış bitmedi. Çocuk geldi, rafa baktı, elma yok. Oturdu, yine okudu. Akşama doğru başını kaldırdı: “Burası ne zamandır kütüphane?” Dedim, “sen gelince oldu.”
- Şimdi kaç kişi geliyor? | 4 | Yedi. Hepsi elmaya geldi, hepsi kitaba kaldı. Yazın ne yapacağım, elma yok. Kiraz kitabı boyar.
@t_roma | Burnu olmayan heykel | kim=t:roma
# 1 | 0 |
> Eski heykel satarım. Bir baş var elimde, burnu kırık. “Burun takarsan on katı eder” diyorlar. Usta hazır, mermer hazır. Her sabah o başa “günaydın” derim ben. Burun takınca başka birine günaydın demiş gibi olacağım.
- Takma. | 3 | Karnım da “tak” diyor. Karnımla yüzüm arasında kaldım, heykelinki gibi. | iz=takma
- Burnu ayrı sat. | 4 | (Bir kahkaha, sonra düşünceli.) “Baş, aslı gibi. Burun, isteyene.” İsteyen takar, isteyen cebine koyar! | iz=ayri
# 2 | 0 | bek=6 son odul=para:80,bec:ticaret:15
>?ayri Bir kadın aldı ikisini de. Burnu takmadı. Evde masanın üstünde duruyormuş, misafire sordukça anlatıyormuş. “Yüz başkası, burun fikir” demiş kocasına.
>?takma Bir kör adam geldi, başı elledi, burnun yerinde durdu. “Dedeme benziyor” dedi, “onunki de gitmişti, savaşta.” Hediye ettim. Karnım üç gün konuşmadı benimle.
- Artık kime günaydın diyorsun? | 4 | Boş kaideye. Cevap vermezdi zaten, pek fark yok.
@t_napoli | Ateşten çıkan şarap | kim=t:napoli
# 1 | 0 |
> Dağın eteğinde bağım var, toprağı külden. En iyi üzüm orada olur, en tehlikeli yerde. Her yıl “bu son” deyip daha yukarı dikiyorum. Oğlum bu yıl tepeye kadar çıktı, benden yukarı. Gece uyuyamıyorum.
- Ona “in” de. | 1 | Hangi yüzle? Ben babama “biraz daha yukarı” derdim. O da bana “in” derdi, inmezdim.
- Birlikte aşağıya bir bağ dikin. | 4 | Aşağının şarabı sıradan olur. ... Sıradan şarap, sıradan uyku. Yaşlanınca insan ikincisine para verir. | iz=asagi
> Dağ dumanını saklıyor bu ara. Saklayınca daha çok korkuyorum.
- Oğluna korktuğunu söyle. “İn” deme. | 4 | Korktuğumu mu? Hiç söylemedim. Bizde baba korkmaz, bağırır. ... Bağırmadan söyleyeceğim. | iz=soyle
- Bir çan as tepeye. | 3 | Çan, evet. O çalarsa ben duyarım, ben çalarsam o. Hiç değilse bir ipimiz olur. | iz=can
# 2 | 0 | bek=6 son odul=mal:sarap:3,bec:ticaret:10
>?soyle “Korkuyorum” dedim. Sustu. Ertesi sabah kürekle aşağı indi, hiç konuşmadan bir sıra üzüm dikti, evin yanına. “Bu da senin uykun” dedi.
>?can Çanı astık. İlk gece çaldı! Koştum, nefes nefese. Oğlan oturmuş, elinde iki bardak: “Merak ettim, kaç dakikada gelirsin.” Öldüreceğim sandım, sarıldım.
- Şarap nasıl bu yıl? | 4 | Yukarınınki ateş, aşağınınki ekmek. İkisini karıştırdım. Adını koyamadım, müşteri “baba oğul” diyor.
@t_cenova | Batık hisseler | kim=t:cenova
# 1 | 0 |
> On iki gemiye hisse aldım, on ikisi de battı. Herkes bana “kara ayak” der. Şimdi tüccarlar beni görünce gemisine hisse aldırmamak için bana para veriyor! Yılda iki yüz akçe, hiçbir şey almamak için!
- En kârlı ticaret bu! | 3 | Öyle. En ayıp ticaret de bu. Kapıdan girince çocuklar tahtaya vuruyor.
- On ikisinden kimler kurtuldu? | 4 | Hepsi. Biliyor musun, hepsi? On iki gemi battı, bir kişi ölmedi. Bunu kimse saymaz, ben gece sayarım. | iz=say
- Bir gemiye daha hisse al. | 2 | Kim satar? Bir deli kaptan var, yarın çıkıyor... Yanımda şu listeyi götürsem: batan on iki, ölen sıfır. | iz=say
# 2 | 0 | bek=7 son odul=para:100,bec:ticaret:10
> Deli bir kaptan “ver hisseyi” dedi, “batarsa da sen varsın diye sağ çıkarız.” Mürettebat benim için sıraya girdi! Gemi battı mı? Batmadı! Döndü! Kaptan kızdı biraz, hikâyesi bozuldu.
- Uğursuz değilmişsin. | 4 | On üçüncü gemi. On üç! Şimdi bana ne diyecekler, bilmiyorlar. Çocuk tahtaya vurdu yine, ama gülerek, kapı çalar gibi.
@t_marsilya | Adı çalınan sabun | kim=t:marsilya
# 1 | 0 |
> Sabunuma dükkânımın damgasını vururum. Karşı limanda biri aynı damgayı vuruyor, kötü sabuna. Müşteri bana kızıyor. Gittim adamı buldum. Küçük bir dükkân, üç çocuk, damga ters basılmış. Dava etsem kazanırım, kazanınca ne kazanırım?
- Ona sabun yapmayı öğret. | 4 | Rakip mi yetiştireyim? ... Zaten yetişmiş, kötü yetişmiş. İyi yetişsin bari, adım onun elinde. | iz=ogret
- Dava et. | 0 | Mahkeme “üç çocuk” diye bir madde bilmez. Ben gördüm ama. Gidip konuşacağım. | iz=ogret
# 2 | 0 | bek=8 son odul=mal:sabun:3,bec:ticaret:15
> Üç hafta öğrettim. Elleri hamurdan iyi anlıyor. Şimdi sabunu benimkinden az farkla... iyi. Evet. Benden iyi. Damgayı geri verdi, “artık kendi adımı basarım” dedi. Damgasını gördüm: ters. Benim eski damgam gibi, kendi adını da ters kazıtmış.
- Söyledin mi? | 4 | Söylemedim. “Ters damgalı” diye arıyorlar onu, meşhur oldu. Ben de hâlâ düzüm, kimse aramıyor.
@t_krakow | Tuzdan heykel | kim=t:krakow
# 1 | 0 |
~ Masada küçük, saydam bir heykel duruyor. Işığı içinden geçiriyor. Yaklaşınca anlıyorsun: tuz.
> Yerin altında madenciler var, boş vakitlerinde tuzdan heykel oyar, karanlıkta, kimse görmeden. Bunu bana bir ihtiyar madenci verdi. “Denizi hiç görmedim” dedi, “tuz oradan gelirmiş. Denize gitsin.” Parasını almadı.
- Denizde erir bu. | 4 | Biliyor. “Erisin” dedi. “Evine dönmüş olur.”
- Güzel bir iş, sat. | 1 | Satılmaz. Emanet. Kırk yıldır ayırırım ikisini, satılacak olan elimi ısıtır, bu soğuk duruyor.
> Denize Danzig’den çıkılır. Yol Varşova’dan geçer. Yağmurdan koru, nemden koru. Deniz hariç her sudan koru.
- Götürürüm. | 4 | Koynuna alma, terin eritir. Samanla sar. | iz=z_tuz
# 2 | 0 | bek=2 son sonra=t_varsova odul=mal:tuz:3,bec:ticaret:10
> Madenciye gittim, söyledim, “yola çıktı” dedim. Kazmayı bıraktı, yukarı baktı, tavandan başka bir şey yoktu. “Şimdi neresindedir?” dedi. Her gün soruyor artık.
- Varşova’da, de. | 4 | {@t:varsova} ile görüş orada. Nehrin yağmurundan korusun seni, iyi pelerin satar.
- İyi yapılmış bir heykel. | 2 | Yüzü karısınınmış. Ağırlığı da, diyor. Varşova’da {@t:varsova} sana kutu bulur.
@t_varsova | Yağmurun fiyatı | kim=t:varsova
# 1 | 0 |
> Pelerin satarım. Hava açıkken ucuz, yağınca pahalı. Herkes böyle yapar. Geçen hafta bir kadın sırılsıklam geldi, kucağında bebek. “Ne kadar?” dedi. Ağzımdan yağmur fiyatı çıktı. Alışkanlık. Baktı, çıktı, yağmura.
- Peşinden koşsaydın. | 4 | Koştum. Kapıya kadar. Dizim orada bitti. Hâlâ orada duruyorum sanki. | iz=tek
- Fiyat fiyattır. | 0 | Ben de kırk yıl öyle dedim. Kırk yılın cümlesi o kapıdan çıktı gitti. Bir daha iki fiyat yazmayacağım. | iz=tek
# 2 | 0 | bek=5 son sonra=t_danzig odul=para:50,bec:ticaret:15
> Tahtaya tek fiyat yazdım: “Yağmurda da bu.” Kadın dün geldi. Bebek kuruydu, birinin pelerini vardı üstünde. “Kimse almadı para” dedi, “sen de alma.” Almadım. Güneşli bir gündü, hiç kârım yoktu, çok iyi uyudum.
>?z_tuz Tuz heykel mi? Ver bakayım... Balmumlu bir kutu lazım buna. Al, benden. Danzig’de {@t:danzig} sana doğru kıyıyı gösterir. Yanlış kıyı da var, limanın suyu pis.
>!z_tuz Danzig’e gidersen {@t:danzig} ile konuş. Denizle küs bir adam. Deniz kenarında oturup küs olmak zor iştir.
- Sağ ol. | 3 | Yağmur yağarsa kutuyu değil kendini ıslat.
@t_danzig | Denize sırtını dönen adam | kim=t:danzig
# 1 | 0 |
~ Dükkânın en güzel penceresi denize bakıyor. Tüccar masasını ters koymuş, sırtı pencerede.
> Kardeşimin gemisi şu burunda battı. On dokuz yıl. Denizden para kazanırım, yüzüne bakmam. Müşteri “ne güzel manzara” der, “öyle mi” derim.
- ?z_tuz Şunu denize bırakmam lazım. Yanımda gelir misin? | 4 | (Kutuyu açtı, heykele baktı.) Tuz mu bu? Denizi hiç görmemiş biri denize bunu yolluyor, ben her gün sırtımı dönüyorum. ... Paltomu ver. | iz=tuz
- Masayı bir gün çevir. | 4 | Bir gün. (Masaya dokundu, itmedi.) On dokuz yıldır buna “bir gün” diyorum. Sen ucundan tutsan? | iz=cevir
# 2 | 0 | bek=3 son sonra=t_riga odul=mal:balik:3,bec:ticaret:10
>?tuz Heykeli birlikte bıraktık. Su önce köşelerini aldı, sonra yüzünü. Sonunda avucumda bir parmak kaldı, o da gitti. Kardeşime söylemediğim ne varsa o sırada söyledim. Tuzlu suya söylenince belli olmuyor.
>?cevir Masayı çevirdik. Gözüm yandı, parlıyor. Bir saat baktım. Kızgındım, sonra yoruldum, sonra bir yelken geçti, el sallayan biri vardı. Salladım. Kimdi bilmiyorum.
- Madenciye yazayım mı? | 4 | Ben yazdım. Bir şişe de deniz suyu yolladım. “Mavi değilmiş” diye şaşırır şimdi. Söyle ona, hangi havada baktığına bağlı.
> Riga’ya geçersen {@t:riga} ile konuş. O da bir şey saklıyor, ama o güldürür.
- Uğrarım. | 3 | Masayı çevirip git istersen. Yok, kalsın böyle.
@t_riga | Ağzı sıkı ortak | kim=t:riga
# 1 | 0 |
~ Tezgâhın arkasında bir karga duruyor. Tüccar alçak sesle konuşuyor, karganın duymaması için.
> Bu karga konuşur. Bir fiyat duydu mu tekrar eder. Dün rakibime “en son yüz yirmi” dedi! Yüz yirmi benim en son fiyatımdı! Uyurken sayıklamışım. Karga bütün ticaretimi biliyor.
- Yanlış fiyat öğret ona. | 4 | (Karga başını yana eğdi.) Duydu bunu. ... Gece, uykumda, iki yüz diyeceğim. Nasıl derim, uyuyorum. Uyuyormuş gibi yapacağım! | iz=yanlis
- Sat kargayı. | 1 | Kime? Alan bütün sırlarımı da alır. Yok, yanlış öğretmek daha ucuz. | iz=yanlis
# 2 | 0 | bek=5 son odul=para:90,bec:ticaret:15
> Üç gece uyuyor gibi yapıp “iki yüz” dedim. Dördüncü gün rakibim geldi, karga bağırdı: “Numara yapıyor! Numara yapıyor!” Karım uyanıkmış, kargaya o söylemiş. Rakip güldü, ben güldüm, yüz elliye anlaştık.
- Karga kârlı çıkmış. | 4 | Yüz yirmiden iyi! Karım da “payımı isterim” dedi. Karga da. Ona ceviz verdik, sustu. Ağzı sıkı ortak dediğin böyle olur, dolu ağızla.
@t_lviv | Üç dilde küfür | kim=t:lviv
# 1 | 0 |
> Dükkânımda dört dil konuşulur, dördünü de az bilirim. Dün bir tüccarla anlaştık, el sıkıştık. Ben “bal” sandım, o “balmumu” demiş. Yirmi fıçı balmumum var şimdi. Ekmeğe sürülmüyor, denedim.
- Mum yap. | 4 | Mum... (Alnına vurdu.) Dört mabet var bu sokakta, dördü de mum yakar! Yanlış anlaşmanın müşterisi hazırmış! | iz=mum
- Geri ver. | 1 | Ona da “bal” diye ne vermişim, biliyor musun? Ben de bilmiyorum. Cesaretim yok sormaya. Mum yapacağım. | iz=mum
# 2 | 0 | bek=6 son odul=mal:mum:4,bec:ticaret:15
> Dört mabede mum sattım, dördü de “bizim ışık daha parlak” diyor, aynı fıçıdan. Sonra o tüccar geri geldi, kucağında bir keçi. “Sen bana keçi dedin” dedi. Ben “peki” demiştim! Onun dilinde keçi demekmiş!
- Keçiyi ne yaptınız? | 4 | Aldım, parasını verdim. İkimiz de özür diledik, dört dilde. Hangisi özürdü emin değilim. El sıkıştık, bakalım bu sefer ne aldım.
@t_kazan | Geri gelen post | kim=t:kazan
# 1 | 0 |
>?z_post O post! Elden ele gelmiş demek. Bana da uğrayacakmış. Otur, şu işimi bitirip bakayım.
> Deri tabaklarım, çizme yaparım, işlemeli. Her çizmenin içine, tabanın altına bir dua sözü kazırım, giyen bilmez. Dün bir asker getirdi, taban aşınmış, yazı çıkmış. “Bu ne” dedi. “Sağ dön” yazıyordu.
- Ne dedi asker? | 4 | “Döndüm” dedi. O kadar. Yeni taban istedi, yazı görünecek yere konsun dedi.
- Neden söylemiyorsun yazdığını? | 3 | Dua söylenince fiyata girer. Söylenmeyince hediyedir.
> Şimdi bütün bölük istiyor. Yazıyı satmamı istiyorlar, tane tane. Yazı satılır mı?
- Çizmeyi sat, yazıyı ver. | 4 | Eskisi gibi yani. Tek fark, artık biliyorlar. Bilinince sıcak mı olur, soğuk mu? Göreceğiz. | iz=ver
- Herkes kendi yazsın. | 4 | Kendi eliyle mi? ... Kimi adını yazar, kimi anasının adını. Ben yalnız dikerim. Bu daha ağır bir çizme olur. | iz=kendi
# 2 | 0 | bek=6 son sonra=t_hacitarhan odul=mal:sahtiyan:2,bec:ticaret:10
>?ver Bölük yola çıktı, hepsi aynı ayakla başladı, sağla. Gidişlerini dinledim. Çamurda küçük küçük izler kaldı, aynı iki kelime. Bütün yol “sağ dön” yazılmış.
>?kendi Elli asker oturdu dükkâna, bız elde, terleyerek. Biri hiçbir şey yazmadı, bir çiçek çizdi. Çavuşları bağırıp duruyordu, sonra baktım o da yazıyor, eliyle kapatarak.
>?z_post Postun son durağı Hacıtarhan. Dikişini ben yeniledim. {@t:hacitarhan} tanır sahibini, aynı obadan.
>!z_post Hacıtarhan’a gidersen {@t:hacitarhan} ile konuş. Çizmesi bende, iki yıldır almaya gelmedi. Yürümüyormuş.
- Giderim. | 3 | Sen de gel bir gün, tabanına bakayım. Ne yazacağımı sormayacağım.
@t_nijni | Kayıplar defteri | kim=t:nijni
# 1 | 0 |
> Panayırda ne kaybolursa bana getirirler. Deftere yazarım, sahibi gelir alır. Kırk yılda altı bin eşya. Takma bacak, nikâh yüzüğü, bir keresinde bir damat. En son satırda bir şey var, ben yazmışım: “Gülme. Yeri bilinmiyor.”
- Senin gülmen mi? | 4 | Ne zaman yazdığımı hatırlamıyorum. Kalem benim, el benim. Demek bir gün fark etmişim, yazmışım, işe dönmüşüm.
- Komik bir satır. | 3 | Öyle mi? (Satıra baktı, ağzının bir kenarı oynadı, durdu.) Az kalsın.
> Sahibi çıkmayan eşyayı bir yıl sonra satarım. Bu satır kaç yıllık, tarih yok.
- Nerede kaybettiysen oraya git. | 4 | Panayırın çocuk oyunları tarafı olmalı. Karım orada simit satardı. Otuz yıldır o tarafa geçmedim, “işim yok” derim. | iz=git
- Kaybolan damadı anlat. | 4 | (Başladı, anlatırken sesi değişti.) ...sonra fıçıdan bir ses geldi, “evet” diyor! Kabul ediyor, fıçının içinden! (Birden sustu, elini ağzına götürdü.) Bu neydi? | iz=damat
# 2 | 0 | bek=5 son sonra=t_kazan odul=para:60,bec:hitabet:15
>?git Gittim. Simitçinin yerinde bir kız var, aynı tepsi, aynı bağırış. Bir simit aldım. Susamı burnuma kaçtı, hapşırdım, tepsi devrildi. Kız güldü. Sonra ben. Otuz yıl sonra, yerde simit toplarken.
>?damat Damadı o günden beri dokuz kişiye anlattım. Her seferinde fıçı biraz büyüyor. Karım da bayılırdı o hikâyeye. Satırı çizdim: “Bulundu. Fıçıda.”
>?z_post Post bu mu? Yirmi yıl önce bir satır yazmışım: “Dikişli ayı postu, çocuk kokuyor, sahibi Hazar tarafı.” Kazan’dan geçer onlar. {@t:kazan} dikişi tanır.
>!z_post Kazan’a gidersen {@t:kazan} ile konuş. Çizmelerinin tabanına bir şey yazıyormuş, sor bakalım ne.
- Sorarım. | 3 | Bir şey kaybedersen yaz bana. Bulamasam da yazılmış olur.
@t_yaroslavl | Yol üstü mezat | kim=t:yaroslavl
# 1 | 0 |
> Burada yolcular parasız kalınca eşyasını satar. Ucuza alırım, pahalıya satarım. Geçen ay bir kemancı kemanını sattı, ağlamadı, yalnız kutusunu istedi. Boş kutuyla gitti. Müşteri geliyor kemana, fiyatı artırıyorum, kimse alamasın diye.
- Sakla, döner. | 3 | Dönerse parası olmaz. Kutuyla döner. O zaman ne derim? “Kutun boş” mu? | iz=sakla
- Kemanı peşinden yolla. | 4 | Parasını almadan mı? ... Parasını alırım. Bir şarkı. Yolda nerede çalarsa bana haber gelsin, tamamdır. | iz=yolla
# 2 | 0 | bek=7 son odul=para:50,bec:hitabet:15
>?yolla Üç ulak üç ayrı handa duymuş: kemancı her akşam bir şarkıyı “Yaroslavl’daki ihtiyara” diye çalıyormuş. Ben hiç dinlemedim o şarkıyı. Ulaklar ıslıkla çalıyor bana, üçü üç türlü.
>?sakla Döndü. Kutusuyla. İçinde para vardı, her handan bir akçe, şarkı söyleyerek toplamış, kemansız. Kutuyu açtım, kemanı koydum. Parayı saydırmak istedi, “tamam” dedim. Saymadım, eksikti, belliydi.
- Bir gün buradan geçer yine. | 4 | Geçer. Yol burası. Bir iskemle koydum kapıya, kemancı boyunda.
@t_pskov | Ketenin ıslanması | kim=t:pskov
# 1 | 0 |
> Keten satarım. Sınırın iki yanına. Bir ambarım bu tarafta, biri o tarafta, arada kırk adım. Aynı keteni iki gümrükten geçiriyorum, kırk adımda ihtiyarlıyorum. Dün fırtına çıktı, rüzgâr yirmi top keteni kendi götürdü karşıya. Gümrüksüz.
- Rüzgâra teşekkür et. | 4 | Edeyim. Gümrükçü de baktı, “rüzgârın kâğıdı var mı” dedi. Ciddi mi, şaka mı, anlamadım. | iz=ruzgar
- Git, gümrüğünü öde. | 3 | Ödeyeceğim. Ama rüzgâr bir daha yaparsa o ödesin. | iz=ode
# 2 | 0 | bek=5 son odul=mal:kumas:2,bec:ticaret:15
>?ruzgar Gümrükçüyle oturduk, düşündük. Deftere yazdı: “Rüzgâr adlı tüccar, yirmi top keten, vergisi havadan.” Müfettiş okumuş, gülmüş, imzalamış. Şimdi rüzgârlı günlerde kapıyı açık bırakıyorlar.
>?ode Ödedim. Karşıdaki gümrükçü parayı saydı, yarısını geri verdi. “Yirmi top gelmiş” dedi, “ama onu bizim çocuklar kovaladı, topladı. Taşıma parası.” Rüzgâra da pay ayıracaktı, nasıl vereceğini bilemedi.
- Sınır böyle olsa. | 4 | Kırk adım. Ketenim kırk adımı uçarak geçti, ben otuz yıldır yürüyorum.
@t_ryazan | Gece dokunan harf | kim=t:ryazan
# 1 | 0 |
> Kumaş satarım. Dokumacı bir kadın var, yaptığı peşkirlerin kenarına hep aynı süsü işler. Dün bir papaz baktı, “bu süs değil, yazı” dedi. Kadın okuma bilmez. Anasından görmüş, anası anasından. Ne yazdığını sordum papaza, söylemedi.
- Kadına söyle, yazıymış. | 4 | Söylersem bir daha aynı işler mi? Bilmeden yaptığı şey çok güzeldi. | iz=soyle
- Papaza bir daha sor. | 3 | Kızarmıştı papaz. Ya ayıp bir şey, ya çok güzel bir şey. Papazda ikisi de aynı renge çıkar. | iz=soyle
# 2 | 0 | bek=6 son odul=mal:pamuk:2,bec:ticaret:15
> Papaz sonunda söyledi: “Beni unutma Marfa, suyun öte yanındayım.” Kaç yüz yıllık mektup bu, peşkirden peşkire. Kadına anlattım. Uzun sustu. “Marfa ninemin ninesiydi” dedi.
- Hâlâ işliyor mu? | 4 | İşliyor. Yalnız bir kelime ekledi sonuna, papazdan öğrenip: “Unutmadı.” Artık satmıyor, suya bırakıyor bir tanesini her yaz.
@t_vologda | Ayı postunun yolu | kim=t:vologda
# 1 | 0 |
~ Duvarda kocaman bir ayı postu asılı. Üstünde çok eski, çok ince bir dikiş var.
> Kırk yıl önce bir avcıdan aldım. Satmadım. Şu dikişe bak, ayı değil insan dikişi, içinden. Birisi bunu çocuk battaniyesi yapmış, küçük, sonra sökülmüş. Bir çocuğu sarmış bu post.
- Kokusu var mı? | 4 | Süt. Kırk yıl sonra, yağmurlu havada, süt. Karım da duyuyor, çocuğumuz olmadı bizim, yağmurlu günlerde buraya oturur.
- Avcıya sordun mu? | 3 | “Hazar’dan gelen bir kervan bıraktı” dedi. O kadar. O çocuk şimdi senin babandan yaşlıdır.
> Karım dün “sahibine gitsin” dedi. Ondan beklemezdim. Yolu uzun: Moskova, Nijni, Kazan, aşağıya.
- Götürürüm. | 4 | Karım katladı bile. Arasına lavanta koymuş, sonra çıkarmış. “Sütü bastırmasın” dedi. | iz=z_post
# 2 | 0 | bek=2 son sonra=t_moskova odul=mal:kurk:1,bec:ticaret:10
> Duvar boş. Karım iki gün oraya bakmadı. Üçüncü gün komşunun bebeğini getirdi, “biraz bakalım” dedi. Şimdi dükkânda bir beşik var, ödünç. Yağmur yağınca yine süt kokuyor.
- İlk durak Moskova. | 4 | {@t:moskova} bilir kürkü. Ama ona sattırma kendini, seni de kürkle karıştırır.
@t_hacitarhan | Yürümeyen kervancı | kim=t:hacitarhan
# 1 | 0 |
~ Tüccar minderde oturuyor, dizinde battaniye. Gözleri kapıda. Kapının önünde yola hazır bir deve var, yıllardır hazır.
> Kervancıyım ben. İki yıldır yürümüyorum. Bacağım sağlam, hekim baktı. Son yolculukta bir kum fırtınasında bir çocuk kaybettik, yedi gün aradık, bulduk, sağdı. Ama ben o yedi günden çıkamadım.
- Çocuk sağsa ne kaldı? | 3 | Çocuk büyüdü, unuttu. Yedi gün bende kaldı. ... Bugün ayağımı yere koydum bak. Yarın kapıya kadar. | iz=kapi
- ?z_post Bu postu tanır mısın? | 4 | (Dikişe parmağını koydu, eli titredi.) Anamın dikişi. İçten yapardı, batmasın diye. Ben... Ben de kaybolmuşum küçükken, anlatırlardı. Kervandan düşmüşüm. Bunun içinde bulmuşlar. | iz=bulundu
- Kapıya kadar yürüyelim. | 4 | Kapıya. Deve orada. (Battaniyeyi kaldırdı, ayağa kalkmadı, ama ayaklarını yere koydu.) Yarın. Yarın kapıya. | iz=kapi
# 2 | 0 | bek=5 son odul=para:80,bec:taktik:15
>?bulundu Postu sardım dizime, üç gece. Dördüncü sabah kalktım. Düşünmeden. Beni de biri yedi gün aramış demek, sonra yine yola çıkmış. Borcum varmış. Deve şaşırdı.
>?kapi Kapıya vardım. Ertesi gün deveye. Dokuz gün sürdü. O çocuk geldi, kocaman delikanlı, “dayı” dedi, “yedi gün bana kuş sesi yapıp bağırmışsın, onu hatırlıyorum bir tek.” Kuş sesini yaptım. Deve kalktı.
- Yol nereye? | 4 | Yakın bir yere. Su almaya. Ama kervanla gideceğiz, yedi kişi, hepsi bağıra bağıra. Kaybolan olmasın.
@t_saraycik | Atla ödenen alfabe | kim=t:saraycik
# 1 | 0 |
> Bozkırda at para yerine geçer. Ben at alır, kumaş veririm. Bu kış bir çocuk geldi, elinde tek bir at kılı örgüsü: “Bununla ne alırım?” “Hiç” dedim. “O zaman bana yazmayı öğret” dedi. Karşılığı bu mu yani?
- Öğret. Ne kaybedersin? | 4 | Vakit. Kışın çok var ondan. Bir harfe bir örgü. Otuz harf, otuz örgü... Yular çıkar. | iz=ogret
- Örgü iyi mi? | 4 | (Örgüyü çekti, kopmadı.) İyi. Çok iyi. Kim öğretmiş buna? “Kimse” dedi. Gördün mü, ben hiç dedim buna. | iz=ogret
# 2 | 0 | bek=8 son odul=mal:deri:3,bec:ticaret:10
> Otuz harfi öğrendi, otuz örgü bıraktı. Yular bitti, bozkırın en güzel yuları. Bir bey at verdi karşılığında. Atı çocuğa götürdüm. Üstüne bir şey yazmıştı, çamura, parmağıyla: kendi adı. Atın da adı.
- Ata ne ad koymuş? | 4 | “Otuz.” Çocuk ata binince adamlaştı, baktı bana. “Borcum bitti mi?” dedi. Dedim, “senin bitti.”
@t_azak | Balığın hakkı | kim=t:azak
# 1 | 0 |
> Havyar satarım. Her yıl daha az mersin balığı geliyor nehre. Dedem “balık konuşur” derdi, “az gelirse sus, dinle.” Ben bu yıl daha çok ağ attım. Ağ boş çıkınca daha da çok attım. Aptallık edince insan hızlanıyor.
- Bir yıl atma. | 4 | Bir yıl! Aç kalırım. ... Kaç yıl sonra hiç atamayacağım peki? Onu hesaplamaktan kaçıyorum. | iz=bekle
- Büyüklerini bırak. | 4 | En çok para edeni mi? Yumurtayı o taşıyor, evet. Sen balıkçı mısın? | iz=birak
- Başka nehre git. | 0 | Oradaki de aynı şeyi düşünüyor. Ağlarımız ortada karşılaşır. Büyükleri bırakmak daha akıllı. | iz=birak
# 2 | 0 | bek=9 son odul=mal:havyar:1,bec:ticaret:15
>?bekle Atmadım. Kuru ot sattım, utandım. Bahara nehir sabah karardı, bir ses geldi, şapır şapır. Dedemin dediği. Balık konuşuyordu. Ben sustum, bütün iskele sustu.
>?birak Büyükleri bıraktık. Biri kuyruğuyla yüzüme vurdu giderken. Komşu balıkçılar güldü. Bu bahar küçükler kaynıyor. Komşular gülmüyor, soruyor: “Hangilerini bırakıyordun?”
- Deden sevinirdi. | 4 | “Geç duydun” derdi. Ama balığı ikiye bölüp yarısını bana verirdi.
@t_wilno | Kehribarlı terazi | kim=t:wilno
# 1 | 0 |
> Terazimin dilinde bir kehribar boncuk vardı, düştü, kayboldu. Yeni ağırlık taktım, doğru tartıyor. Ama müşteri “eski terazin daha insaflıydı” diyor. Hesapladım: boncuk ağırlık yapıyormuş, yirmi yıldır herkese biraz fazla vermişim.
- Artık doğru tartıyorsun işte. | 2 | Doğru tartınca herkes küstü. Yirmi yıllık yanlışım iyiliğim olmuş, haberim yok. | iz=dusun
- Boncuğu bul, geri tak. | 4 | Bilerek mi fazla vereyim? ... Bilmeden cömerttim, bilerek cimri mi olacağım? Güzel tuzak. | iz=tak
# 2 | 0 | bek=5 son odul=para:50,bec:ticaret:15
>?tak Boncuğu döşemenin arasında buldum. Taktım. Şimdi biliyorum, her tartışta biraz gidiyor benden. Tuhaf, eskisinden çok hoşuma gidiyor. Karım “zarardasın” dedi, “evet” dedim.
>?dusun Boncuk bulunmadı. Ben de tarttıktan sonra elimle bir tutam koyuyorum üstüne. Müşteri görüyor. Terazi vermiyor artık, ben veriyorum. Yüzüme bakıp teşekkür ediyorlar, eskiden teraziye bakarlardı.
- Batarsın böyle. | 4 | Yirmi yılda batmamışım. Hesabı o da yapmış demek, bana söylememiş.
@t_kiev | Dokuz kapılı çarşı | kim=t:kiev
# 1 | 0 |
> Dükkânımın yeri kötüdür, çarşının en dibi. Yolunu kaybeden gelir bana. Kırk yıldır müşterimin hepsi kaybolmuş insanlar. “Çıkış nerede?” derler, gösteririm, bazısı utanıp bir düğme alır.
- Önde bir dükkân tut. | 2 | Teklif ettiler. Ön taraf kalabalık. Ama çıkışı kim gösterecek? | iz=kal
- Çıkış haritası sat. | 4 | (Güldü.) Kendi çarşımızın haritası! “Buradasın” diye bir nokta. Nokta benim. | iz=harita
# 2 | 0 | bek=6 son odul=para:60,bec:ticaret:15
>?harita Harita tuttu. Herkes haritayla dolaşıyor, kimse kaybolmuyor, dükkâna kimse gelmiyor! Bir hafta dayandım, haritada bir sokağı yanlış çizdim. Yine geliyorlar. “Haritada hata var” diyorlar. “Otur” diyorum, “konuşalım.”
>?kal Kaldım. Dün küçük bir oğlan geldi, annesini kaybetmiş. Yanıma oturttum, düğme saydık, üç yüze kadar. Annesi bulduğunda oğlan “bir daha kaybolabilir miyim” diye sordu.
- Kırk yılda kaç kişiye yol gösterdin? | 4 | Saymadım. Biri sonra evlendi, düğüne çağırdı. “Sen olmasan hâlâ çarşıdaydım” dedi. Öne yerimi ayırmış. İlk defa önde oturdum.
@t_minsk | Mantar haritası | kim=t:minsk
# 1 | 0 |
> Kuru mantar satarım. En iyi yerleri yalnız ben bilirim, kimseye söylemem. Anam ölürken bana söyledi, kulağıma. Ben de öleceğim bir gün. Çocuğum yok. Kulağına söyleyeceğim kimse yok. Mantar umursamaz, ben umursuyorum.
- Çırak al. | 3 | Çırak satar. Üç gün sonra orman pazar olur. Bir kişi bulmalı, ormanda yavaş yürüyen. | iz=cirak
- Bana söyle. | 4 | (Uzun baktı. Eğildi, kulağına üç kelime fısıldadı: bir ağaç, bir taş, bir yön.) Yalnız biri bu. Öteki altısını hak et. | iz=ben
# 2 | 0 | bek=7 son odul=mal:sogan:2,bec:ticaret:15
>?ben Gitmişsin oraya. Otların eğiminden anladım. Üçünü almış, ikisini bırakmışsın. Küçükleri. Kimse söylemedi sana bırak diye. ... Eğil bakayım. İkincisini söyleyeyim.
>?cirak Bir kız var, hancının kızı, kurbağa dinler. Ormanda öyle yavaş yürüyor ki kuş ürkmüyor. Ona birini söyledim. Ertesi gün bana bir mantar getirdi, benim bilmediğim bir yerden. Takas etti!
- Anan sevinirdi. | 4 | “Yağmurdan sonra git” derdi, başka laf bilmezdi. O yedi yer miras, bu laf da. Yağmurdan sonra git.
@t_poznan | Keçinin imzası | kim=t:poznan
# 1 | 0 |
> Büyük bir anlaşma yaptım, sözleşmeyi masaya koydum, keçi yedi. Hepsini değil. Altını yedi, imzaları! Karşı taraf uzakta. “İmza yok, anlaşma yok” derse bittim. Keçiye kızamıyorum, doymuş bakıyor.
- Keçiyi tanık götür. | 4 | Mahkemeye mi? “Karnında duruyor efendim.” ... Karşı taraf gülerse işimiz görülür. Gülmeyen adamla zaten ortak olunmaz. | iz=keci
- Doğruyu yaz ona. | 4 | “Sayın ortağım, keçim imzanızı yedi.” Kırk yıllık ticaret hayatımın en zor mektubu. | iz=yaz
# 2 | 0 | bek=6 son odul=para:80,bec:ticaret:10
>?keci Keçiyle gittim. Adam kapıyı açtı, keçiye baktı, bana baktı, cebinden kendi kopyasını çıkardı. Kenarı yenmiş. “Benimki de köpek” dedi. İkisini yan yana koyduk, bir bütün sözleşme etti.
>?yaz Cevap geldi: “Keçiniz iyi mi? Mürekkep zehirlidir.” Altında yeni imza. Zehirli değilmiş, ama sordu adam! Öteki maddelere bakmadım bile, böyle adamla her şey imzalanır.
- Keçi şimdi nerede? | 4 | Masanın başında. Yeni sözleşmeleri önce ona gösteriyorum. Yemezse kötü anlaşmadır, kokusundan anlıyor.
@t_konigsberg | Mürekkebi biten defter | kim=t:konigsberg
# 1 | 0 |
> Kırk yıllık defterimi kapatıyorum. Son sayfada bir satır boş kaldı. Oğlum “boş kalsın” diyor. Ben defterde boş satır bırakmadım hiç. Alacak yok, borç yok. Yazacak bir şey bulamıyorum, kapatamıyorum da.
- “Bitti” yaz. | 1 | Bitti mi? Yazınca biter. Yazmayınca da bitmiş duruyor. Gönlüm razı gelmedi. | iz=sor
- Kırk yılda en iyi alışverişin neydi? | 4 | Kâr olarak mı? ... Yok, kâr değil. Bir kış, bir çorba sattım bir çocuğa, bir düğmeye. Gülerek ödemişti. Deftere yazmamıştım, utanmıştım. | iz=dugme
# 2 | 0 | bek=4 son odul=para:60,bec:ticaret:20
>?dugme Yazdım: “Bir çorba, bir düğme. Ödendi.” Oğlum okudu, sordu, anlattım. Kalktı, kendi yeleğinin düğmesini gösterdi. Küçükken bana “bu uğurum” derdi. O çocukla arkadaş olmuşlar, düğmeyi geri almış, yirmi yıl söylememiş.
>?sor Oğlum kalemi aldı, yazdı: “Devredildi.” Altına kendi adını koydu. Ağzımı açtım, kapattım. Yeni bir defter almış bile. İlk satırına bana borç yazmış: “Bir öğle yemeği.”
- Emeklilik nasıl? | 4 | Her sabah dükkâna gidiyorum, müşteri gibi. Oğlum bana pahalıya satıyor. Gurur duyuyorum.
@t_erdebil | İki dirhem eksik | kim=t:erdebil
# 1 | 0 |
> Babam ölürken söyledi: “Gençken bir yolcuya iki dirhem eksik verdim, bul, öde.” Adı yok, yüzü yok, altmış yıl geçmiş. Nasıl bulayım? Kardeşlerim “boş ver” dedi. İki dirhem ağırmış meğer.
- Bir yolcuya ver. Herhangi birine. | 4 | Herhangi biri... Ya o yolcunun torunuysa? Ya değilse? İkisinde de bir yolcu iki dirhem almış olur. | iz=ver
- Her müşteriye iki dirhem fazla tart. | 4 | Hepsine mi? Altmış yıl boyunca mı? ... Bir gün ona denk gelir, ya da çocuğuna. Babam buna “faiz” derdi. | iz=fazla
# 2 | 0 | bek=6 son odul=mal:yun:2,bec:ticaret:15
>?ver Kapıdan geçen ilk yolcuya verdim, sebebini söyledim. Elini geri çekti: “Babam da bir ihtiyara iki dirhem borçluydu, bulamadı.” Parayı ben ona, o bana, orada kaldık. Sonunda ekmek aldık, bölüştük.
>?fazla Dün bir kadın fark etti: “Fazla tarttınız.” Anlattım. Kadın düşündü, “sizin babanız iki dirhem için bütün şehri doyurmuş” dedi. Kardeşlerim de başladı, üç dükkân olduk.
- Babanın içi rahattır. | 4 | Mezarına gittim, “ödedik” dedim. Dönüşte cebimde iki dirhem buldum. Benimdir herhalde. Kutuya attım, belli olmaz.
@t_hemedan | Küpün dibi | kim=t:hemedan
# 1 | 0 |
> Pekmez satarım, şu küpten. Babam “dibini görme” derdi. Sandım ki bereket içindir. Bugün küp çatladı, boşalttım. Dibinde bir yazı kazılı, tersten. Okumaya korkuyorum, kırk yıldır dibini görmedim.
- Ayna tut, oku. | 4 | Ayna. (Eli titredi, aynayı sana verdi.) Sen tut, ben okuyayım. Sen sesli okuma ama. | iz=oku
- Babanın sözünü tut, kapat. | 3 | Kapattım, üç gece uyuyamadım. Babam merakımı da bilirdi. Belki kızmaz. Yarın okuyacağım. | iz=oku
# 2 | 0 | bek=3 son odul=mal:bal:2,bec:ticaret:15
> “Küpün dibini gördüysen fakirsin, komşuya git, utanma” yazıyormuş. Altında da komşunun adı. Kırk yıl önceki komşu. Gittim, torunu açtı kapıyı. Onların küpünün dibinde de bizim adımız varmış!
- Ne konuştunuz? | 4 | İki boş küp, iki ihtiyar. Güldük. Sonra o pekmez koydu benimkine, ben onunkine. Aynı pekmez, yer değiştirdi. İkimiz de zengin çıktık eve.
`;
