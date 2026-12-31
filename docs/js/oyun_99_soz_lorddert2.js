/* BEYLERİN VE KLAN SAHİPLERİNİN DERTLERİ, 2: elli iki kişi, on dört zincir (Ömer, 1 Ocak: “her beye yap”, “zincirleme olursa sevinirim”). Biçimi oyun_99_soz_lorddert.js’in, kuralı oyun_99_lorddert.js’in başında.
   Zincirler: Duman’ın yolu (edirne, belgrad, budin, selanik) · Dönen kese (ankara, konya, izmir, bursa) · Şişedeki mektup (trabzon, kefe ×2, azak ×2) · Dağdaki ses (amasya, ankara) · Kapısı kayıp anahtar (halep, şam, kudüs ×2, kahire)
   Yarım halı (erzurum, tebriz, erdebil, kazvin) · Bitmeyen masal (hemedan, bağdat, isfahan) · Çentikli değnek (bahçesaray, orkapı, hacıtarhan, saraycık, kazan) · Kabuktaki liste (moskova, novgorod, pskov, smolensk)
   Dört mühür (krakow, varşova, wilno, kiev) · Yüzsüz tablo (venedik, floransa, roma, napoli) · Mavi gelinlik (kandiye, cenova, marsilya) · Duran saat (prag, nürnberg, danzig) · Tek palto (paris, lyon)
   Zincirsiz de okunur: zincirle gelene ?gel, kendi gelene !gel satırı. Bilinen bir aileden adı olana (Bali Bey, Ali Bey, Hamza Bey, Zamoyski, Radziwill, Kurakin…) sır ya da suç yazılmaz. */
window.LDERT_SOZ+=`
@malkoc | Emekli at | kim=b:malkoc
# 1 | 0 |
~ Kapının önünde boz bir at duruyor. Yelesi seyrek, sırtı çökük. Kimse bağlamamış, o da gitmiyor.
> Duman o. On dokuz yıl sırtından inmedim. Emekliye ayırdım, çayıra saldım. Her sabah borazandan önce gelip sıraya giriyor.
- Kimin sırasına? | 3 | Benim atımın yerine. Yeni at da kenara çekiliyor. Terbiyeli çocuk.
- Belki hâlâ koşabilir. | 1 | Dizi dönüyor. Geçen gün talimde düştü, kalktı, yine sıraya girdi. Ben görmemiş gibi yaptım.
- At bu, alışır. | -2 | İki aydır ben alışamadım. O nasıl alışsın?
> Burada borazan var, o yüzden duruyor. Belgrad’da Ali Bey’in bir çayırı var, ırmak kenarı, ses yok. Benim elimden gitmez ama. Benim arkamdan gelir.
- Ben götürürüm. | 4 | Yuları gevşek tut. O seni götürür zaten. | iz=gotur
- Önce Ali Bey’e sorayım. | 3 | Sor. “Bali Bey yer istiyor” de. At için olduğunu en son söyle, güler. | iz=sor
# 2 | 0 | yer=b:mihal
~ Ali Bey atı görünce kalktı, selam verdi. Adama değil, ata.
> Bu hayvan beni bir kere hendekten çekti çıkardı. Bali’ye söylemedim. Çayır onun. Ama borazan yok burada, dayanır mı?
- Bir çocuk her sabah boru çalsın. | 4 | Boş çayırda, bir at için içtima. ... Çalsın. Yoklamayı da ben alırım. | iz=boru
- Dayanır, çayır güzel. | 1 | İlk gece durur. İkinci gece bilmem. | iz=cayir
# 3 | 0 | bek=6 ?boru sonra=mihal son odul=bag:15,nam:8
> Ali Bey yazmış: “Duman yoklamada tam, bugün de var.” Her gün aynı satırı yolluyor. Her gün aynı satırı okuyorum.
>?gec Ali’ye hiç varmamışsın, ben yolladım sonunda. Olsun.
- Özledin mi? | 4 | Yeni atım da özlemiş. Dün sabah sıranın yanında yer bırakmış.
- Rahata erdi. | 3 | Erdi. Ali’ye uğra bir ara, onun da başı dertte. Köprü yapıyormuş, akıncıyla. Düşün artık.
# 3b | 0 | bek=6 !boru sonra=mihal son odul=bag:10
> Duman çayırda üç gün kalmış. Dördüncü sabah iz var, at yok. Tuna’ya doğru gidiyormuş. Borazan arıyor o. Bulduğu ilk orduya katılır.
>?gec Senden ses çıkmayınca bir seyisle yolladım, ondan da kaçmış.
- Peşine düşerim. | 4 | Belgrad’dan başla, Ali Bey izini bilir. Bulursan getirme. Nerede sıraya girdiyse orada kalsın. | iz=z_duman
- Gelir belki. | 1 | Gelir. Kapıyı açık bırakıyorum geceleri. Ali Bey’e uğrarsan ırmağa bir baksın.
@mihal | Akıncıların köprüsü | kim=b:mihal
# 1 | 20 |
~ Irmağın kenarında yarım bir köprü var. Yarısı suda.
>?gel Bali’nin adamı! İyi ki geldin. At sağ olsun, benim derdim iki bacaklı.
> Yirmi yıl köprü yaktık. Şimdi bir tane yapalım dedim, köylü karşıya geçsin. İki kere yıkıldı. Adamlar çivi çakmayı bilmiyor, çivi sökmeyi biliyor.
- Yıkarken nereye vuruyordunuz? | 4 | Orta ayağın dibine. Hep oraya, tek... (Durdu.) Dur. Demek en sağlam olması gereken yer orası! | iz=ayak
- Bir usta bulun. | 2 | Ustalar geliyor, bizi görünce “biz geçerken uğramıştık” diyor. Bizi tanıyorlar.
- Köprü sizin işiniz değil. | -1 | Yakmak da başta değildi.
> Kereste bitti, demir de. Hazineden istesem “akıncıya köprü mü, içki mi” derler. Haksız da sayılmazlar.
- Altı yük kereste benden. | 4 | Altı! Çocuklar, bu sefer yakmıyoruz, üstüne basıyoruz! | mal=kereste:6 iz=ker
- Köylüyü de çağırın, birlikte yapın. | 4 | Köylü bizi görünce kapıyı kapatıyor. ... Kapıyı kapatana kapı değil köprü lazım. Çağıracağım. | iz=koylu
# 2 | 0 | bek=9 ?ker son sonra=kasim odul=bag:12,nam:10
> Durdu! Üstünden ilk ben geçtim, atsız. Ortasında durup zıpladım. Yetmiş kişi kıyıda “yapma bey” diye bağırdı.
>?ayak Orta ayağa kendi miğferlerimizi doldurduk taş yerine. Kimse yakamaz, içinde bizim kafa var.
- Köylü geçti mi? | 4 | Bir nine geçti, elinde tavukla. Öbür başta durdu, “bunu yakmayın” dedi. Söz verdik. Yazılı istedi, yazdık.
- Şimdi ne yapacaksın? | 3 | İkincisini. Bulaştı bize.
>?z_duman Duman’ı sorarsan izi Budin’e gidiyor. Kasım Voyvoda “kapımda bir at var, selam bekliyor” diye haber yolladı.
>!z_duman Budin yolu düşerse Kasım Voyvoda’ya uğra. Geceleri ırmağa şarkı söylüyormuş. Merak ettim.
- Uğrarım. | 3 | Köprüden geç! Uzak ama geç.
# 2b | 0 | bek=9 !ker son sonra=kasim odul=bag:12,bec:siyaset:20
> Köylü geldi. Yirmi yıl önce köprüsünü yaktığım adam ustabaşı oldu. Bütün gün bana bağırdı. Hayatımda bu kadar az itiraz etmedim.
- Sana ne dedi sonunda? | 3 | “Eğri çakıyorsun.” Dedi, elimi tuttu, doğrulttu. Eğri çakıyormuşum.
- Vazgeçme. | 3 | Geçmem. Bu ırmağa bir köprü borcum var. Doğrusu yedi, ama birinden başlıyorum.
>?z_duman Duman’ı da bulduk sayılır, Budin’de Kasım Voyvoda’nın kapısında sıraya girmiş.
>!z_duman Budin’de Kasım Voyvoda’ya selam götür. Bir derdi var, yazmıyor.
- Götürürüm. | 3 | Yavaş git, yol üstünde yanık köprü çoktur. Bizden.
@kasim | Karşı kıyının türküsü | kim=b:kasim
# 1 | 20 |
~ Burçta, ırmağa bakan mazgalda bir tabure var. Yanında ikinci bir tabure, boş.
>?z_duman Atı sorma, ahırda. Kendi geldi, kendi girdi, yulafı da kendi seçti.
> Karşı kıyıda bir nöbetçi vardı. Yedi yıl her gece o bir türkü söyledi, ben bir türkü. Dilini bilmem. Yüzünü görmedim. On iki gecedir ses yok.
- Ne söylerdi? | 3 | Hep aynı üç şarkı. Ben de ona hep aynı üçünü. Dördüncüyü denedim bir gece, “hayır” der gibi sustu.
- Düşmandı o. | -1 | Gündüz. Geceleri kimse kimseye bakmıyor.
> Ya öldü, ya yeri değişti. Sormam lazım, ama Kasım Voyvoda karşıya “nöbetçiniz nerede” diye yazarsa savaş çıkar.
- Mektubu ben götürürüm. Asker işi demem. | 4 | “Sesi kalın olan” yaz. Adını bilmiyorum. Yedi yıl, adını bilmiyorum. | is=mektup iz=mek
- Bu gece onun şarkısını sen söyle. | 4 | Onunkini mi? ... Sözlerini bilmem. Mırıldanırım. Kıyıda benden başka kim duyar? Duyan duyar. | iz=soyle
# 2 | 0 | is bek=7 ?mek son sonra=evren odul=bag:15
>?yapti Cevap geldi. Resmî, mühürlü, altında başka bir elle iki satır. Çevirttim: “Terfi ettim. Şimdi kapıdayım. Burada kimse türkü bilmiyor.”
>?olmadi Mektup kaybolmuş yolda. Ama dün karşıdan bir kayık geldi, içinde bir çizme dolusu ceviz, bir de çizilmiş ağız. Yaşıyor!
- Yaz ona. | 4 | Yazdım. “Ben de terfi istemedim” dedim. Bu yaşta terfiyi kim istemiş.
- Yerine gelen söylüyor mu? | 3 | Denedi bir gece. Kötü. Ama denedi. Öğretiyorum.
>?z_duman Ata gelince: burada topçu çok, ürküyor. Selanik’e, Hamza Bey’e yolla. Sipahi ama atı yok. Söylemez, sen de sorma.
>!z_duman Selanik’e uğrarsan Hamza Bey’e bak. Gururundan yemek yemediğini saklıyor.
- Uğrarım. | 3 | Yanına yiyecek al. “Bana fazla geldi” de.
# 2b | 0 | bek=7 !mek son sonra=evren odul=bag:15
> Üç gece mırıldandım. Üçüncüde karşıdan birkaç kişi başladı, sözlü. Nöbetçiler değil. Kadın sesi vardı, çocuk vardı. Köyden inmişler kıyıya.
- Şarkı onların şarkısıymış. | 4 | Onların. Demek benimkileri de yedi yıl bir köy dinlemiş. Bilseydim daha düzgün söylerdim.
- Nöbetçi ne olmuş? | 3 | İçlerinden biri elini boğazına götürdü. Kötü bir şey sandım. Meğer sesi kısılmış, ıhlamur içiyormuş.
>?z_duman At burada duramıyor, top sesi ürkütüyor. Selanik’te Hamza Bey’e götürseler. Atı yok onun, söylemez.
>!z_duman Yolun Selanik’e düşerse Hamza Bey’i yokla. Sipahi adam, zırhı var mı yok mu belli değil.
- Yoklarım. | 3 | İyi. Giderken ıslık çalma, burada herkes cevap verir.
@evren | Kiralık zırh | kim=b:evren
# 1 | 20 |
~ Üstünde güzel bir zırh var. Göğsünde kurumuş bir çiçek yaprağı yapışmış.
> Yaprağa mı baktın? Dün düğündeydim. Yani... zırh düğündeydi. Güveyler giyiyor, önde yürüyor, heybetli oluyor. Kirası on iki akçe.
- Zırhını mı kiralıyorsun? | 2 | Tımar yok, sefer yok. Dedemin zırhı benden çok çalışıyor.
- Güzel fikir. | 3 | Öyle mi dersin? Bir de tabut önünde istediler geçen hafta. Ona para almadım.
- Bir sipahiye yakışmaz. | -3 | Açlık da yakışmıyor. İkisini denedim, düğün daha neşeli.
> Haftaya sancak yoklaması var. Atımı sattım, bilen yok. Atsız sipahiyi defterden silerler. Zırh var, sipahi var, arası boş.
- ?z_duman Bir at var. Yaşlı ama sıraya girmeyi iyi bilir. | 4 | Bali Bey’in Duman’ı mı? O at beni defterden okur be! Getir. Yalnız ona “emekli” demeyin, duyuyor. | iz=at
- Sana bir at alayım. (200 akçe) | 3 | Borç. Yaz bir yere. Yazdın mı? Görmedim yazdığını. Yaz. | para=-200 iz=at
- Yoklamaya yaya çık. “Atım yok” de. | 4 | Herkesin önünde. ... Kaç kişi atını komşudan ödünç alıp geliyor, biliyor musun? Ben biliyorum. Ben de aldım geçen yıl. | iz=yaya
# 2 | 0 | bek=7 ?at son odul=bag:15,nam:12
>?z_duman Borazan çaldı, Duman boynunu dikti, yirmi genç atın önüne geçip durdu. Yoklama ağası ata selam verdi. Atlar arasında böyle şöhret görmedim.
>!z_duman Yoklama geçti! At senden iyi olmasın, huysuz çıktı. Ağanın kavuğunu yedi. Defterde duruyorum.
- Şimdi ne olacak? | 3 | Gösteri değil, talim öğreteceğim çocuklara. Haftada üç gün. Zırh düğüne gidebilir, ben ahırdayım.
- Geçimin düzeldi mi? | 4 | Çocukların babaları yulaf getiriyor. Ben atla paylaşıyorum. Atın payı büyük, itiraz da dinlemiyor.
>?z_duman Bali Bey’e yaz: “Duman yoklamada. Bugün de var.” O anlar.
>!z_duman Şimdi yeni ata bir ad lazım. Kavuk yiyen ata ne ad konur?
- ?z_duman Yazarım. | 4 | Her gün yaz ama. Bir gün yazmazsan atına atlar gelir, tanırım onu.
- !z_duman Kavuk. | 4 | Kavuk! (At başını kaldırdı.) Bak, tanıdı kendini.
# 2b | 0 | bek=7 ?yaya son odul=bag:15,bec:siyaset:20
> Yaya çıktım. “Atım yok” dedim. Bir sessizlik oldu. Sonra yanımdaki indi atından. “Benimki de değil” dedi. On bir kişi indi.
- Defterden sildiler mi? | 4 | On ikimizi birden silemediler. Yarısı boş defter yukarı gitmez. Üç ay mühlet, on ikimize ortak üç at verdiler.
- Cesur bir işti. | 3 | Yürümesi kısaydı. On iki adım. Daha önce saymıştım, evde.
@kasimzade | Sahte topal | kim=b:kasimzade
# 1 | 0 |
~ Etrafında on kadar genç asker var. Topallayarak bir hücumu anlatıyor. Kalkarken topal ayağı değişti.
> ... ve o mızrak şuradan girdi! (Gençler gidince sesini indirdi.) Gördün, değil mi? Ayağı karıştırdım.
- Sağdı, sol oldu. | 3 | Yaşlılık. Eskiden hiç karıştırmazdım. Mızrak yok. Duttan düştüm. Dut ağacından. Seferde bile değildim.
- Hangi savaştı bu? | 1 | Yaz başı. Dutlar olmuştu. Anlayana kadar söyleyeyim: dut savaşı.
> Yirmi yıldır anlatıyorum. Çocuklar “Kasımzade gibi dayan” diye birbirine bağırıyormuş talimde. Yarın sefere çıkıyorlar. Mızrağın nasıl acıttığını soracak biri olursa ne diyeceğim?
- Doğrusunu anlat onlara. | 4 | Dutu mu? ... Bir ağaçtan düşen adamı dinlemek için kim oturur? Neyse, bu akşam göreceğiz. | iz=dut
- Hikâye işe yarıyorsa kalsın. | 2 | Yarıyor. Yalnız yarayan şey benim değil. Emanet duruyor üstümde. | iz=kalsin
> Bir borcum daha var, o gerçek. Konya’da Pir Mehmed’e üç yüz akçe. Yirmi yıl oldu. Yüzüne bakamam, topal ayak falan... Şu keseyi ona götürür müsün?
- Götürürüm. | 4 | Düğümü çözme. O düğümü babam atardı. Sayılıdır. | iz=z_kese
- Yirmi yıl sonra mı? | 2 | Borç dut gibi değil, düşünce kalkmıyor. Götür. | iz=z_kese
# 2 | 0 | yer=b:pir
~ Pir Mehmed keseyi avucunda tarttı, düğüme baktı, hiç çözmedi.
> Kasımzade mi yolladı? Ben bunu unutmuştum. Yok, unutmadım, unutmuş gibi yapmayı öğrenmiştim. Ayağı nasıl, hâlâ topallıyor mu?
- Bazen sağ, bazen sol. | 4 | (Gözünden yaş gelene kadar güldü.) Dutun dibinde ben vardım! Yirmi yıldır kimseye demedim. Ona de ki, sırrı bende duruyor.
- İyiymiş. | 2 | İyidir o. Selamımı götür, dut mevsiminde gelirim.
# 3 | 0 | bek=5 ?dut son sonra=pir odul=bag:15,nam:8
> Anlattım. Ağaçtan düşüşümü. Gülecekler sandım. En küçükleri “korktun mu düşerken” dedi. “Korktum” dedim. Rahatladı çocuk, yarın korkacakmış o da.
>?gec Kese ne oldu, varmadı mı Pir Mehmed’e? Götür artık onu.
- İşte bu işlerine yarar. | 4 | Yirmi yıl mızrağı anlattım, bir tane soru sormadılar. Dutu anlattım, sabaha kadar oturduk.
- Pir Mehmed biliyormuş. | 4 | Biliyormuş! Dutu o silkeliyordu zaten. Bak, onun da bir borcu varmış, seni soruyor. Uğra ona.
# 3b | 0 | bek=5 !dut son sonra=pir odul=bag:10
> Gittiler. Biri dönüşte gelecekmiş, yarasını yarama göstermeye. Hangi ayak olduğunu yazdım bir kenara, şaşırmayayım.
>?gec Kese Konya’ya varmamış, ben utanırım yollamaya, sen git.
- O zaman söylersin. | 3 | O zaman söylerim. Gerçek yaranın yanında yalan durmaz, kendiliğinden düşer. Dut gibi.
- Yazman iyi olmuş. | 1 | Sol. Sol ayak. Pir Mehmed’e uğra, onun da sana bir işi varmış.
@pir | Avludaki çadır | kim=b:pir
# 1 | 20 |
~ Sarayın avlusuna bir çadır kurulmuş. Pir Mehmed onun önünde oturuyor, arkasında bomboş, taştan bir konak.
>?gel Kasımzade’nin elçisi! Otur. Çadıra otur, konakta oturulmaz.
> Obayı yerleştirdiler. Ev verdiler, taş, güzel. Ben tavanın altında uyuyamıyorum. Yıldız yok, bir tahta var, o da bana bakıyor. Çocuklar alıştı bile.
- Çadırda uyu, ne var? | 1 | Bey konağa girmezse oba da girmez. Kış geliyor. İki bebek var.
- Tavana bir delik açtır. | 4 | (Konağa baktı uzun uzun.) Bacadan başka. ... Usta “deli” diyecek. Usta bana zaten diyor. | iz=delik
- Alışırsın. | -1 | Alışmaktan korkuyorum. Alışan adam yaylanın yolunu unutur.
> Obanın yarısı bu bahar yine yola çıkmak istiyor, yarısı evde kalmak. İkisi de “bey ne derse” diyor. Beyin çadırda, ayağı eşikte.
- İsteyen gitsin, evler bekler. | 4 | Yazın yol, kışın dam. İki yarım obadan bir tam oba. ... Bunu dedem yapardı, biz ona “göç” derdik zaten. | iz=yari
- Hepsi kalsın, bölünmeyin. | 1 | Bölünmeyelim. Ama yolu isteyen de kapıya bakar bütün kış. | iz=kal
# 2 | 0 | bek=8 son sonra=yahya odul=bag:15,bec:siyaset:15
>?delik Tavanı açtırdım, üstüne cam koydular. İlk gece uyudum! İkinci gece kedi düştü camın üstüne, ikimiz de bağırdık.
>!delik Konakta yatıyorum artık. Yüzümü duvara dönüyorum. Duvar çadır bezine benziyor, gözünü kısarsan.
>?yari Yarısı çıktı yola. Giderken anahtarları kalanlara verdiler. Bir çadır halkının anahtarı oldu, inanır mısın?
>?kal Kimse gitmedi. Bir ihtiyar her sabah eşyasını denk edip akşam çözüyor. Karışmıyorum.
- Baban görse ne derdi? | 3 | “Dam aktı mı” derdi. Aktı. “İyi” derdi.
- İki bebek nasıl? | 4 | Üç oldular! Üçüncüsü damın altında doğdu. İlk o ağlamadı tavana.
> Şu keseyi al. Kasımzade’nin kesesi, düğümüne dokunmadım. İzmir’de Yahya Kethüda’ya üç yüz akçe borcum vardı, tam denk geldi. Ona götür.
- Aynı kese mi? | 4 | Aynı. Hiç açmadım. Borç borcu öder, bize düğüm kalır. | iz=z_kese
- Götürürüm. | 3 | Sağ ol. Yahya dilekçe yazarken rahatsız etme, ısırır.
@yahya | On ikinci dilekçe | kim=b:yahya
# 1 | 20 |
~ Masada on bir dilekçe müsveddesi üst üste. Yanında bir olta, iğnesi parlak.
>?gel Kese mi? Pir Mehmed’den mi? Koy oraya. Koy, ona sonra bakarız, bak ne oldu bana!
> On bir yıl tımar istedim. Her bahar bir dilekçe. On bir ret. Bu bahar cevap geldi: “Verildi.” Üç köy, bir değirmen. Üç gündür yemek yemiyorum.
- Sevinçten mi? | 3 | Ben de öyle sandım. İkinci gün anladım. Değirmen dağda. Deniz görmüyor.
- Hayırlı olsun! | 1 | Olsun. Herkes öyle diyor. Oltaya bakıp öyle diyorum ben de.
> On bir yıl beklerken balığa çıktım, vakit geçsin diye. Meğer yaşadığım oymuş. Tımar beklediğim şey, balık yaptığım şey. Şimdi gitmezsem adam yerine koymazlar.
- Gitme. Geri ver. | 4 | On bir dilekçeyle istediğimi bir dilekçeyle geri vermek. ... On ikinci dilekçe! Bunu yazmak kolay olacak. | iz=ver
- Git, değirmeni gör, sonra karar ver. | 3 | Görmeden ret olmaz. Doğru. Onlar bana on bir kere görmeden ret yazdı, ben öyle yapmayayım. | iz=git
- On bir yıl boşa mı gitsin? | -1 | Boşa gitmedi, kefaldi, levrekti.
# 2 | 0 | bek=8 ?ver son sonra=sinan odul=bag:15
> Yazdım: “Tımarı şu şartla iade ederim: benden sonra on bir yıldır bekleyen kim varsa ona.” Bir hafta sonra bir çavuş geldi, ağlıyor. On dört yıldır bekliyormuş.
- Değirmenin unu nasıl? | 4 | Her ay bir çuval yolluyor. Ben de ona tuzlu balık. Dağda deniz kokuyormuş değirmen, şikâyetçi.
- Pişman mısın? | 3 | Balık vurmayan günlerde. Yani salıları.
> Kese masada duruyor, açmadım. Bursa’da Sinan’a borcum vardı, tam üç yüz. Götürsene ona. Düğüme dokunma, güzel düğüm.
- Bu kese çok gezdi. | 4 | Gezsin. Oturduğu yerde borç büyür. | iz=z_kese
- Götürürüm. | 3 | Sinan’ın kapısında kuyruk vardır. Sen kuyruğa girme, yandan gir.
# 2b | 0 | bek=8 !ver son sonra=sinan odul=bag:12
>?git Gittim, gördüm. Değirmenin altında dere var. Oltayı attım, alabalık. Bir an her şey düzeldi sandım. Alabalık denizi bilmiyor ama. Ben biliyorum.
>!git Karar veremedim. Mühür çekmecede, olta kapının arkasında. Bakıyorum ikisine sırayla.
- İkisi arasında gidip gel. | 4 | Yazın deniz, kışın değirmen. Kâhya zaten bensiz daha iyi öğütüyormuş, yüzüme söyledi.
- Birini bırakacaksın. | 2 | Bırakacağım. Bu bahar değil. On ikinci bahar uğurlu olmaz.
> Şu kese Sinan’ın hakkı, Bursa’daki. Üç yüz borcum var, bu da üç yüz. Hiç açmadan denk düşen para gördün mü sen?
- Götürürüm. | 3 | Düğümüne bakma çok. İnsan çözmek istiyor. | iz=z_kese
@sinan | Olmayan devletin mührü | kim=b:sinan
# 1 | 20 |
~ Kapısında beş altı ihtiyar sıra bekliyor. Ellerinde kâğıt var. Sıra hiç gürültü çıkarmıyor.
> Şu mühür dedemin. Devleti gideli yetmiş yıl oldu, mühür kaldı. İhtiyarlar hâlâ geliyor: “Sinan Bey, tarlamı onayla.” Onay geçmez. Bilirler. Yine gelirler.
- Ne yapıyorsun? | 3 | Basıyorum. Şerbet içiriyorum, okuyorum, basıyorum. Kapıdan çıkarken doğruluyorlar.
- Suç bu. | 0 | Tarlaya mühür suç, ihtiyara şerbet değil. Aradaki yere basıyorum.
- Onlara gerçeği söyle. | 1 | Biliyorlar. En yaşlısı “geçmez, ama güzel çıkıyor” dedi.
> Geçen hafta genç biri geldi. Elinde tarla kâğıdı yoktu. “Mühür sende, bayrağı da aç” dedi. Gözleri parlıyordu. Uyuyamadım.
- Mührü ona hiç gösterme. | 3 | Gördü bile. Mumu ısıtırken ellerim titredi, onu da gördü. | iz=sakla
- Onu da sıraya oturt, ihtiyarları dinlesin. | 4 | Sıraya mı? ... Yetmiş yıl önce bayrak açılınca ne olmuş, dinlesin onlardan. Yarın erken çağıracağım. | iz=dinlet
- Aç bayrağı. | -3 | Bir ihtiyarın iki oğlu öyle gitti. Kapıda, üçüncü sıradaki. Ona sen söyle.
# 2 | 0 | bek=7 son odul=bag:15,bec:siyaset:20
>?dinlet Oğlan üç gün oturdu sırada. Üçüncü gün, iki oğlunu kaybeden ihtiyara su getirdi. Bir daha bayrak demedi. Şimdi kâğıtları o okuyor, gözü iyi.
>!dinlet Oğlan bir daha gelmedi. Kapıya bir bayrak bırakmış, katlı. İhtiyarlardan biri torununa kundak yaptı ondan. İçim rahatladı.
- Mühür ne olacak senden sonra? | 4 | Mumu ısıtmayı ona öğretiyorum. Yalnız mumu. Bakalım mührü kendi mi isteyecek.
- Güzel bir iş yapıyorsun. | 3 | Küçük bir iş. Ama küçük olduğunu bilerek yapıyorum, o kadar kolay değil.
>?z_kese Bir de şu kese. Üç yüz. Benim de Ankara’da Kasımzade’ye üç yüz akçe borcum var, dedemden kalma. Düğümünü tanıdım, onun babasının düğümü bu.
>!z_kese Ankara’da Kasımzade’ye uğrarsan de ki dedemden kalma üç yüz akçe borcumuz var, unutmadık.
- ?z_kese Kese dolaşıp ona dönüyor demek! | 4 | (Bir an baktı, sonra kahkahayı bastı.) Dört adam birbirimize borçlu değilmişiz, yalnız selam borçluymuşuz! Kese sende kalsın. Dört kişi veriyor, say. | para=200 iz=z_dondu
- ?z_kese Ona götüreyim mi? | 3 | Götürme, yine yollar o. Al, yolun parası olsun. Kasımzade’ye de “ödendi” de. | para=200 iz=z_dondu
- !z_kese Söylerim. | 3 | Söyle. Borcu söylemek ödemenin yarısıdır. Öteki yarısı üç yüz akçe.
@hizir | Suya küs reis | kim=b:hizir
# 1 | 0 |
~ İskelede duruyor. Denize bir adım var, o adımı atmıyor. Tayfa bunu konuşmamak için çok uğraşıyor.
> Otuz iki yıl reislik. Yüzme bilmem. Kimse sormadı, ben de söylemedim. Geçen fırtınada bir çocuk düştü. Atlamadım. Başkası atladı.
- Çocuk yaşıyor mu? | 3 | Yaşıyor. Bana teşekkür etti. “Gemiyi iyi tuttun reis” dedi. O gün bugündür gemiye binemiyorum.
- Denizci dediğin yüzer. | -2 | Denizci dediğin düşmez. Öyle derdim. Güzel laftı.
> Sabahları gizlice öğrenmeyi düşündüm. Şu koyda. Ama batan bir reis görürlerse bir daha kimse dümeni bana vermez.
- Kurtaran çocuk öğretsin sana. | 4 | Çocuk bana... On üç yaşında. Sabırsız. İyi yüzüyor ama kerata. Tamam. Ama şafaktan önce. | iz=cocuk
- Tayfaya söyle, hepsi öğrensin. | 4 | Hepsi mi? Kaçı biliyor ki? ... (Durdu.) Kaçı biliyor ki sahi? | iz=hepsi
- Boş ver, dümende kal. | 0 | Dümen de suda duruyor. ... O çocuğa soracağım, şafaktan önce. | iz=cocuk
# 2 | 0 | bek=8 son sonra=kefeli odul=bag:15,nam:8
>?hepsi Sordum. Kırk levent, yirmi dokuzu bilmiyor! Yirmi dokuz kişi otuz iki yıldır birbirinden saklıyormuş. Koyda bir sabah görsen, manda sürüsü.
>?cocuk Çocuk “kollarını çarpma reis, su sana küsmüş değil, sen ona” dedi. On üç yaşında. Dün iskeleden iskeleye yüzdüm. Kısa iskele.
- Artık binersin gemiye. | 4 | Bindim bile. İlk iş küpeşteden atladım, tayfa “reis düştü” diye bağırdı. Düşmedim. Atladım!
- Aferin. | 3 | Aferin alacak yaşı geçtim sanıyordum. Geçmemişim.
> Koyda dalarken bunu buldum. Şişe. İçinde bir mektup, çocuk yazısı, yarısı silik. “Kim bulursa” diye başlıyor. Kefe damgası var şişenin dibinde. Oranın beyi her şeyi deftere yazar, sorar mısın?
- Sorarım. | 4 | İçindeki kuma dokunma, o da mektuba dahil bence. | iz=z_sise
- Eski bir şey bu. | 2 | Eski. Ama “kim bulursa” demiş. Buldum. Bulunca iş bana düşer. | iz=z_sise
@kefeli | Aylık alan hayalet | kim=kefe | ses=hesap
# 1 | 15 |
~ Bey bir defterin üstüne eğilmiş, parmağı bir satırda duruyor.
>?gel Şişe mi? Ver bakayım. Kum üç kaşık, kâğıt bir yaprak. Yazacağım. Önce şu satıra bak.
> Burada bir nöbetçi var: “Buz bekçisi.” Kırk altı yıldır ayda on iki akçe alıyor. Deniz donunca düşman yürüyüp gelmesin diye. Kimse onu görmemiş. Aylığı düzenli çekiliyor.
- Deniz kaç kere dondu? | 3 | Kırk altı yılda iki. İkisinde de haber veren yok. Demek ya uyudu, ya yok.
- Maaşı kim alıyor? | 4 | Doğru soru. Yaşlı bir kadın, her ayın ilk günü, örtülü. Kâtip “buzdan geldim” dermiş, verirmiş.
- Kesin aylığı. | -1 | Keserim. Ama kırk altı yıllık bir yanlışın bir sahibi olur. Önce onu göreyim.
> Kadın kapıda. Bekçinin karısıymış. Adam ikinci yıl ölmüş. Kırk dört yıldır o alıyor. Hesapladım, altı bin üç yüz otuz altı akçe. İstesem mi?
- Bekçiliği o yapmış mı? | 4 | (Kadını içeri aldırdı, sordu, dinledi, kalemi bıraktı.) Yapmış. Her kış, her gece. Buza bakıyormuş. İki donmada da kâğıt yollamış, bizimkiler “kadın lafı” diye yırtmış. | iz=bekci
- İstemeyin, yaşlı kadın. | 2 | İstemem. Ama deftere ne yazacağım? Hayır dersem bir sütun lazım. | iz=hayir
- Kanun kanundur, isteyin. | -4 | İstedim. Boynundaki tek küpeyi çıkardı, koydu. Tek. Öteki nerede diye sormadım. Aldım mı? Almadım. Senden utandım. | iz=hayir
# 2 | 0 | bek=6 son sonra=murza odul=bag:12,bec:ticaret:20
>?bekci Satırı düzelttim: “Buz bekçisi: Nene Kerime, kırk dört yıl.” Yırtılan iki haberin de bedelini ekledim. Defter şimdi doğru. Defterin doğru olması ilk defa gözümü yaşarttı.
>!bekci Yeni bir sütun açtım: “Sorulmayanlar.” İlk satırı o kadın. Bir haftada dokuz satır oldu. Kimse bana bu kadar çok şey sormadığımı söylememişti.
- Bu kış deniz donar mı? | 4 | Kerime Nene “donmaz” diyor. Dizinden biliyormuş. Dizini de deftere yazdım, güvenilir.
- İyi hesap. | 3 | Hesap iyi değil, eksik. Ama eksiği nerede artık biliyorum.
>?z_sise Şişeye gelince: ağzındaki bağ bizim değil, bozkır düğümü. Yan konakta Nogay Murza oturur. O düğümü ancak o çözer.
>!z_sise Yan konaktaki Nogay Murza’ya da uğrayın. Şahiniyle küsmüş diyorlar, o hesaba aklım ermedi.
- Uğrarım. | 3 | Uğrayın. Saat ve gün yazmıyorum, bakın, geliştim.
@murza | Dönen şahin | kim=b:kefe
# 1 | 20 |
~ Kolunda deri bir kolluk var, üstünde kuş yok. Göğe bakıyor.
> Şahinimi saldım, git dedim, serbestsin. Akşam geldi, koluma kondu. Üç kere saldım, üç kere geldi. Kuş anlamıyor, ben anlatamıyorum.
- Seni seviyordur. | 1 | Belki. Belki de başka yer bilmiyor. İkisi uzaktan aynı görünür.
- Neden salıyorsun? | 3 | Kızım yüzünden. “Kuşu bağlayan adam bana gidebilirsin diyemez” dedi. Haklı mı değil mi, kuşla deniyorum.
> Kızım yirmi iki yaşında, kırık bağlar, atları iyi eder. Bahçesaray’da bir hekim kadın varmış, yanına gitmek istiyor. Ben “kapı açık” dedim. Gitmiyor. Yüzüme bakıyor yalnız.
- Kapı açık derken önünde duruyor musun? | 4 | (Ayaklarına baktı.) ... Hep. Kapının önünde oturuyorum. Güneş oraya vuruyor, ondan sanıyordum. | iz=cekil
- Yanına para ver, at ver, sen hazırla. | 4 | Ben hazırlarsam ben yollamış olurum. Güzel. “Git” demek başka, heybesini doldurmak başka. | iz=heybe
- Kızın yeri babasının yanı. | -3 | Kuşa da öyle demiştim. Kolum hâlâ çizik. (Yine de taburesini kapıdan biraz çekti.) | iz=cekil
# 2 | 0 | bek=7 son sonra=egri odul=bag:15,asker:akinci_kir:6
>?cekil Taburemi arka duvara aldım. Ertesi sabah atı yoktu. Mektup var, üç satır: “Güneş arka tarafta da varmış baba.”
>?heybe Heybesine kurut koydum, sargı koydum, kuşun bir tüyünü koydum. Sarıldı, gitti. Geri dönüp bir daha sarıldı. İkinciye hazırlıklı değildim.
- Şahin ne yaptı? | 4 | O gün gitti. Üç hafta oldu. Dün koluma kondu, ayağında bir ip vardı, kızımın düğümü. Haberci olmuş bizim kuş.
- Ev sessiz mi? | 3 | Sessiz. Kuş geldiğinde ikimiz konuşuyoruz. O az konuşuyor.
>?z_sise Şu düğümü göster. ... Bizim değil, bize benzetmişler. Azak ağzı bu. Oranın beyi eğri kulesinden bütün denizi görür, ona sor.
>!z_sise Azak’a gidersen beyin kulesine bak. Başını eğmeden bak yalnız, kızıyor.
- Giderim. | 3 | Yolda bir şahin görürsen selam verme, şımarıyor.
@egri | Eğri kule | kim=azak | ses=sen
# 1 | 15 |
~ Oda hafifçe yana yatık. Masadaki elma kendiliğinden yuvarlandı. Bey yakaladı, yerine koydu, hiç bozmadı.
> Kule eğri değil! Şehir eğri. Kule dümdüz, etrafı yatmış. Müfettiş geliyor yarın. Elçi değil, müfettiş! Cetveli var adamın!
- Ne kadar eğri? | 2 | Elma üçe kadar sayınca düşüyor. Geçen yıl beşti.
- Resimleri de eğri asın, düz görünür. | 4 | (Koşup bir resmi eğdi, geri çekildi, baktı.) Olmaz böyle şey. Düzeldi! Kâtip! Perdeleri de eğ! Sen de eğil! | iz=eg
- Doğrusunu söyleyin müfettişe. | 3 | “Kulem eğri” diyeyim. Yüksek sesle. İçim eğriliyor söylerken. | iz=soyle
> Asıl mesele şu, sakın gülme. Altında on dört aile oturuyor. Yıkılırsa... Yani yıkılmaz. Elma üçe kadar saydırıyor. Yıkılmaz.
- Aileleri bu gece taşıyın. | 4 | Bu gece. Müfettişten önce. (İlk defa gülmüyordu.) Benim katta yer var, eğri ama var. | iz=tasi
- Payanda vurun, altı yük kereste benden. | 4 | Altı yük! Kuleye koltuk değneği! Yaşlanıyoruz ikimiz de, ona da yakışır. | mal=kereste:6 iz=payanda
# 2 | 0 | bek=6 son sonra=gritsko odul=bag:14,nam:10
>?eg Müfettiş iki saat ölçtü. Her şey eğri olunca cetvelini düzeltti! “Aletim bozulmuş” diye özür diledi. Uyuyamadım. Sabah gidip doğrusunu söyledim. Yatağından kalktı, bana sarıldı, “deliriyorum sandım” dedi.
>!eg Müfettiş cetveli koydu, bana baktı, “eğri” dedi. “Biliyorum” dedim. İkimiz de rahatladık. Meğer altı kale gezmiş, hepsi “şehir eğri” demiş.
>?tasi Aileler bende. On dört aile, kırk çocuk. Elmayı yuvarlayıp yarışıyorlar. Kule bu kadar kullanılmamıştı.
>?payanda Payandalar duruyor. Üstüne “yaslanmayın, o da yaslanıyor” yazdırdım.
- Kuleyi ne yapacaksınız? | 4 | Üstten iki kat alıyoruz. Taşıyla on dört ev çıkıyor. Düz. Sıkıcı derecede düz!
- Cesaret etmişsiniz. | 3 | Ettim! Ama elma hâlâ masada, bak, beşe kadar sayıyor artık.
>?z_sise Şişe mi? “Kim bulursa bana gemi yollasın, ben ata...” Gerisi silik. Ata ne? Ataman! Bizim ataman Gritsko! Çocukken de böyle yazarmış, noktasız!
>!z_sise Gritsko Ataman’a uğra bir ara. Seçimi kaybetmeye çalışıyor zavallı, onu da beceremiyor.
- Hemen gidiyorum. | 3 | Merdivenden sağa yaslanarak in! Yani düz in! Yani sana göre sağa!
@gritsko | Kazanmak istemeyen ataman | kim=b:azak
# 1 | 20 |
~ Kapıda kızgın üç Kazak onu omuzlamaya çalışıyor. Zorla ayaklarını yere basıyor.
> Her bahar ataman seçeriz. Her bahar beni seçerler. Bu yıl istemiyorum! Kötü davranıyorum, borazanı ters çalıyorum. Dün çorbayı yere döktüm. “Bizden biri” diye alkışladılar.
- Neden istemiyorsun? | 3 | On bir yıldır herkesin derdi bende. Kendi derdim neydi, unuttum. Bir derdim vardı, eminim.
- İyi atamansın demek. | 1 | Kötü olmanın yolunu bulamadım, o başka.
> Yarın son gün. Bana kaybedecek bir yol göster. Kimsenin gönlü kırılmadan.
- Birini öv. O kadar öv ki onu seçsinler. | 4 | Birini övmek... Kısa Danilo! Kimse ona bakmaz, at ondan iyi anlar, adam ondan iyi anlar. On bir yıldır onu ben kullanıyorum zaten. | iz=ov
- “Yoruldum” de. | 4 | Yoruldum. Bu kadar mı? ... Bunu bir ataman hiç dememiş. Belki ondan on bir yıl sürüyor. | iz=yoruldum
- Kaç git gece. | -2 | Kaçan atamanı ömür boyu ataman yaparlar. Kural. “Yoruldum” desem bari. Evet, onu derim. | iz=yoruldum
# 2 | 0 | bek=5 son odul=bag:15,nam:12
>?ov Danilo’yu övdüm. İkinci cümlede herkes ona döndü. Kıpkırmızı oldu. Omuzladılar! Ayakları yere değmiyordu, kısa ya. Ben kenarda alkışladım, elim acıdı.
>?yoruldum “Yoruldum” dedim. Ses kesildi. Sonra arkadan biri “otur o zaman be adam” dedi. Biri tabure getirdi. On bir yıldır ilk tabure.
- Şimdi ne yapacaksın? | 3 | İlk sabah altıda kalktım, kimse kapıda yok. Geri yattım. Yatak çok geniş geldi.
>?z_sise (Şişeyi aldı, kumu avucuna döktü. Uzun süre konuşmadı.) Dokuz yaşındaydım. “Kim bulursa bana gemi yollasın, ben ataman değil denizci olacağım.” Dedim ya, bir derdim vardı.
>!z_sise Bir şey vardı istediğim, çocukken. Denizle ilgili. Şişe atmıştım suya. Buldular mı acaba?
- ?z_sise Trabzon’da bir reis buldu. Tayfası yüzmeyi yeni öğrendi. | 4 | Yüzmeyi yeni öğrenen tayfa! Tam bana göre. Ona yaz, gemi yolladı say. Kırk yıl geç kaldı, ben de kaldım. | iz=z_gemi
- Şimdi denizci ol. | 4 | Elli bir yaşında miço. (Güldü, sonra güldüğünü unuttu.) Kayık kaça bugünlerde?
@halil | Pazardaki son kelime | kim=b:halil
# 1 | 0 |
~ Atına alçak sesle bir şey söylüyor. Dil senin bildiğin hiçbir dil değil.
> At anlıyor, sen anlamadın. Olsun. Bu şehirde benim dilimi konuşan iki kişi var. Ben, bir de Kanbolat. Kanbolat bana küs. Yani dilim yarım kaldı.
- Neden küs? | 3 | “Kiraz” dediğim için. Biz köyde başka deriz, onlar başka. “Yanlış söylüyorsun” dedi. “Sen yanlışsın” dedim. Dört yıl oldu.
- Bir kelime yüzünden mi? | 1 | İki kişinin dilinde bir kelime çok yer tutuyor.
> Adam dağa çekildi, çobanlık ediyor. Bir akşam rüyamı anlatacak kimse bulamadım. Türkçe anlattım, rüya küçüldü.
- Dağa çık, onun gibi söyle kirazı. | 4 | Onun gibi. (Dudaklarını oynattı, sesini çıkarmadı.) Dört yıldır biliyorum nasıl denildiğini. Sesim çıkmıyor. | iz=onun
- Bir sepet kiraz götür, adını hiç söyleme. | 4 | Ad yok. Sepet var. (Uzun zaman sonra ilk defa güldü.) Kurnazlık bu. Bizde buna da bir kelime var, sonra söylerim. | iz=sepet
- Türkçe konuşun, bitsin. | -2 | Bitsin diye korkuyorum ya. Bir sepet kiraz alırım, giderim, susarım. | iz=sepet
> Yalnız nerede bilmiyorum. Ankara dağlarında, dağ büyük. Oranın beyi {@ankara} her sabah pencereden dağa bağırır, yankısıyla eğlenir. Bu ara yankı tuhaflaşmış, dediğini demiyormuş.
- Bey’e sorarım. | 4 | Sor. Ne duyduğunu aynen söylesin. | iz=sor
# 2 | 0 | yer=ankara
~ Bey pencerede, ellerini ağzına siper etmiş. Seni görünce utandı, dağı gösterdi.
> Dinle! “Günaydın” diyorum, dağ “günaydın” demiyor! Bir şey diyor, “hapşu” gibi! Üç haftadır dağım bana hapşırıyor!
- O dağ değil, Çerkes bir çoban. | 4 | Çoban mı? Ben üç haftadır bir adama “en yakışıklı bey kim” diye mi bağırıyorum? ... Ne cevap veriyordu? Yok, söyleme! | iz=coban
- Yeniden bağırın, bir dinleyeyim. | 3 | ~ Bağırdı. Dağdan kısa, neşeli bir söz geldi. Halil Bey’in atına söylediği kelimeydi bu. | iz=coban
# 3 | 0 | bek=5 son odul=bag:15,asker:akinci:7
>?gec Bey’e hiç sormamışsın. Ben kendim çıktım dağa, üç gün aradım, buldum.
>?onun Dağın yarısında bağırdım: “Kiraz!” Onun gibi. Yukarıdan ses geldi: “Kiraz!” Benim gibi söyledi. İkimiz de ötekini öğrenmişiz, dört yıl, ayrı ayrı.
>?sepet Sepeti gördü, bir tane yedi, bana baktı. “Buna ne diyorduk?” dedi. “Unuttum” dedim. “Ben de” dedi. İkimiz de yalancıyız.
- Rüyanı anlattın mı? | 4 | Anlattım. Kötü bir rüyaymış, Türkçesi daha güzelmiş. Olsun. Yedi atlımı sana veriyorum, kelime parası.
- Kurnazlığın kelimesi neydi? | 4 | (Söyledi. Tekrar etmeye çalıştın, atı kişnedi.) At güldü. Demek yakın söyledin. Yalnız Ankara’nın beyi yankısını kaybetti, Kanbolat ona her sabah bir “hapşu” borçlu şimdi.
@yanki | Hayır diyen yankı | kim=amasya | ses=sen
# 1 | 15 |
> Bak şimdi: “Hey!” diyorum, dağ da “hey” diyor. Kırk yıl bununla eğlendim. Artık eğlenmiyorum. Dağ hep bana katılıyor!
- Herkes size katılıyor mu? | 4 | Herkes! Dün “gök yeşil” dedim divanda. “Pek yeşil efendim” dediler. Biri not aldı!
- Yankı bu, ne bekliyordunuz? | 1 | Bir kerecik “hayır”! Uzaktan da olsa olur!
> Burada bana kimse karşı çıkmıyor. Şakama da gülüyorlar, şaka olmayana da. Geçen gün ayağım takıldı, alkışladılar!
- Bana bir şey söyleyin, karşı çıkayım. | 4 | En güzel bey benim. ... (Sustun.) Söylesene! ... Demek o kadar! Oh! Oh, içim açıldı! | iz=hayir
- Karşı çıkana ödül koyun. | 3 | Bir kese! “Bey’e hayır diyene.” Dur, ya para için derlerse? Olsun, ilk ay para için desinler. | iz=odul
- Siz haklısınız efendim. | -1 | Bir sen eksiktin! Tamam, bana hayır diyene ödül koyuyorum. Bir kese! | iz=odul
# 2 | 0 | bek=7 son odul=bag:14,bec:hitabet:20
>?hayir Dağdan bir çoban buldum, divana aldım, haftada bir iniyor. Ne desem kendi dilinde bir şey diyor. Kimse anlamıyor, herkes çok korkuyor. İlk defa vergiyi doğru hesapladılar!
>!hayir Ödülü aşçı aldı! “O yemeği siz istediniz, güzel değildi, hiç güzel olmadı” dedi. Altı yıldır yiyormuşum! Sarıldım adama.
- Divan ne hâlde? | 4 | Kavga ediyorlar! Benimle! Dün biri kapıyı çarptı! (Gözleri parlıyordu.) Kapıyı!
- Gök ne renk? | 4 | Mavi! Üç kişi birden “mavi” diye bağırdı. Dağdan da biri bağırdı. Ağladım biraz, yankılandı.
@halep | Küskünlerin arabulucusu | kim=b:halep
# 1 | 0 |
~ Kapıdan bir karı koca çıkıyor, el ele. İskender arkalarından gülümsedi, kapı kapanınca gülümseme kaldı, gözleri gitti.
> Bu yıl yüz on dört küs barıştırdım. Halep’te kavga edenin yolu bana çıkar. Şu duvarı görüyor musun? Arkasında kardeşim oturur. Dokuz yıldır konuşmadık.
- Ne oldu aranızda? | 3 | Babamın bir anahtarı vardı. Ne açtığını kimse bilmez. İkimiz de “bana bıraktı” dedik. Anahtar bende. Kardeş duvarın arkasında.
- Önce onu barıştırsaydın. | 1 | Bunu ilk söyleyen sen değilsin. İlk söyleyen duvardı.
> Arabulucuya kim arabuluculuk eder? Başkasına gidemem, bütün müşterilerim duyar.
- Ben ederim. Duvarın öbür tarafına geçerim. | 4 | Şimdi mi? Dur, ne diyeceksin? ... Yok, söyleme. Ben hiç sormam zaten başkalarına. Zor yermiş burası. | iz=gec
- Anahtarı ona ver. | 4 | (Boynundaki ipi çıkardı, avucunda tuttu.) Dokuz yıl taşıdım. Ne ağırmış, boynumdan anlamamışım. | iz=ver
- Duvarı yık. | 2 | Yıkarım. Usta tutarım. Usta kardeşim. | iz=yik
# 2 | 0 | bek=5 son sonra=sam odul=bag:15,bec:siyaset:20
>?gec Senden sonra öbür taraftan üç kere vuruldu. Ben de vurdum. Sonra bir ses: “Yemek yedin mi?” Dokuz yıl. Yemek yedin mi, dedi.
>?ver Anahtarı duvarın üstünden uzattım. Eli geldi, anahtarı itti, elimi tuttu. Uzun merdivende, iki koca adam, düşecektik.
>?yik Kardeşimi çağırdım, duvarı yıkacak usta diye. Geldi, çekici aldı, duvara baktı. “Bunu ben kötü örmüşüm zaten” dedi.
- Şimdi kaç oldu, yüz on beş mi? | 4 | Bunu saymadım. İlk defa bir barışı saymadım.
> Anahtar ortada kaldı, ikimiz de istemiyoruz artık. Babam askerken Şam’daymış. Yeniçeri ağası Murtaza eski kapıları bilir. Açtığı bir yer varsa bulsana. Biz merak ediyoruz, ikimiz.
- Bulurum. | 4 | İkimize birden yaz. Aynı kâğıda. | iz=z_anahtar
- Ya hiçbir yeri açmıyorsa? | 3 | O zaman yalnız bizi açmış olur. Yine götür. | iz=z_anahtar
@sam | Ağanın yünü | kim=b:sam
# 1 | 20 |
~ Sen girince eli yastığın altına gitti. Kılıç değil, iki şiş çıktı ucundan. Yumak yere yuvarlandı.
> Kapıyı kapat! ... Gördün. Kimseye söyleme. Üç yüz yeniçerinin ağası çorap örüyor dedirtmem.
- Güzel örmüşsün. | 3 | Topuğu iyi dönmüş, değil mi? Topuk zordur. (Hemen sustu, kaşlarını çattı.)
- Neden saklıyorsun? | 2 | Geçen kış dağda on iki ayak kestirdik. Dondular. Hazine “seneye” dedi. Ben de öğrendim. Üç yüz ayak... altı yüz ayak.
- (Gül.) | -3 | Gül. On iki ayak saydım ben. Sen kaç saydın?
> Doksan çift bitti. “Şehrin hayırsever hanımları yolladı” diyorum. Askerler hanımlara mektup yazmaya başladı! Cevap bekliyorlar. Kış geldi, yünüm bitti, bir de mektup yazıyorum geceleri.
- Sekiz yük yün benden. | 4 | (Yumağı göğsüne bastırdı.) Yumuşak bu. Bunun atkısı da olur. Olmaz mı? Olur. | mal=yun:8 iz=yun
- Askere öğret, hep birlikte örün. | 4 | Yeniçeri ocağında üç yüz çift şiş... Ses çok çıkar. ... Ama şişe de kılıç tutar gibi tutuluyor aslında. | iz=ogret
# 2 | 0 | bek=8 son sonra=fahri odul=bag:15,nam:10
>?yun Üç yüz çift tamam! Dağıttım. En iri olanı, kulağı kesik Yusuf, çorabı öptü, “hanımım” diye cebine koydu. Hanım benim. Yüzüne bakamıyorum.
>?ogret Söyledim, şişleri gösterdim. Ortalık buz kesti. Yusuf kalktı, koynundan yarım atkı çıkardı. “Topuğu dönemiyorum ağam” dedi. Meğer dokuz kişi gizli gizli örüyormuş.
- Kimse gülmedi mi? | 3 | Biri güldü. Ona fes ördürdüm. Üç kere söktürdüm.
- Bu kış ayak kesilmez. | 4 | Kesilmez. Kesilmesin. (Şişleri bu sefer saklamadı.)
>?z_anahtar Şu anahtar bizim ocağın işi, ama Kudüs dökümü. Orada mütesellim Fahri var, sokak sokak bilir. Şu atkıyı da ona götür. Kimden deme. Ya da de.
>!z_anahtar Kudüs’e uğrarsan Fahri’ye şu atkıyı ver. Adam sokak düzenleyeceğim diye üşütmüş.
- Götürürüm. | 3 | Düğümünü çekme, sökülür. Yani... Çek, çek, sağlam.
@fahri | Dar sokak | kim=b:kudus
# 1 | 20 |
~ Duvarda üç takvim yan yana asılı. Aralarına ipler gerilmiş, iplere küçük çanlar bağlanmış.
> Dokunma, çalar. Bu şehirde üç takvim yürür, hepsinin bayramı var, hepsinin alayı var. Sokak bir tane. Benim işim kimse kimseyle burun buruna gelmesin.
- Hiç geldiler mi? | 3 | On bir yılda gelmediler. Dün hesapladım: yarın üçü birden geliyor. Üçü birden! Sokak dört arşın.
- Zor iş. | 2 | İş kolay, sokak dar.
> Birine “sen bekle” desem öteki kazandı sanır. Üçüne de desem üçü de bana küser. Gerçi bir kere de bana küsseler, birbirlerine küsmezler.
- Üçüne de “öteki sizi bekliyor” de. | 3 | Yalan. Ama kibar yalan. Üçü de yol verirse kim yürüyecek? ... Bunu görmek isterim. | iz=kibar
- Sokağın yarısını sudan geçilmez yap, herkes dolansın. | 3 | Su dökeyim, taş kaldırayım. Tamirat! Kimse tamirata küsmez, herkes birlikte söylenir. | iz=su
- Sen ortada dur, sırayla geçir. | 4 | Ben mi, ortada? On bir yıldır pencereden bakıyorum. ... Yarın aşağıdayım. Murtaza’nın atkısı nerede? | iz=orta
# 2 | 0 | bek=4 son sonra=sahipsiz odul=bag:14,bec:siyaset:20
>?kibar Üçü birden durdu, “buyurun” dedi. “Yok siz buyurun.” Yarım saat! Sonunda çocuklar sıkıldı, üçününkiler birbirine karışıp koştu. Büyükler çocuk peşinden, geçtiler gittiler.
>?su Üç alay da çamurda kaldı. Bir ihtiyar düştü, öteki taraftan ikisi kaldırdı. Hepsi bana söylendi. Hep bir ağızdan. Ne güzel ses.
>?orta Elimi kaldırdım, birini durdurdum. “Kim oluyorsun” dedi. “Sokağım” dedim. Neden öyle dedim bilmiyorum. Güldü. Üçü de geçti.
- Seneye? | 3 | Seneye yine denk geliyor, iki gün arayla. İki gün! Bana denizdir o.
- Çanları artık çıkar. | 3 | Birini çıkardım. En küçüğünü. Gece onunla uyanıyordum.
>?z_anahtar Anahtara baktım. Bu, eski emanet odasının dolabına benziyor. Orası şehir beyinde, {@kudus}. Hesabına düşkündür, anahtarı ver, saymadan geri isteme.
>!z_anahtar Şehrin beyine de uğra, {@kudus}. Emanet odasında bir şeyi satamıyormuş, geceleri ışığı yanıyor.
- Uğrarım. | 3 | Dar sokaktan git. Bugün boş, tadını çıkar.
@sahipsiz | Emanet odası | kim=kudus | ses=hesap
# 1 | 15 |
~ Raflar dolu: denkler, sandıklar, bir baston, bir kuş kafesi. Her birinde bir tarih asılı.
> Yolcu gelir, eşyasını bırakır, dönüşte alır. Dönmeyenin eşyasını on yıl tutarım, sonra satarım. Kural benim değil, ama kalem benim. Bu ay yüz iki parça sattım, bir tanesini satamadım.
- Hangisi? | 2 | Şu. Bir çocuk ayakkabısı, teki. Yazan kâtip altına “yarın alacak” demiş. On yıl bir gün önce.
- Tek ayakkabı kimin işine yarar? | 1 | Hiç kimsenin. Değeri sıfır. Üç gündür sıfırı satmaya çalışıyorum.
> Kural “on yıl” diyor. Bugün on yıl bir gün. Kural bozarsam yarın her raf bana bakar.
- Bir gün daha. “Yarın alacak” yazıyor. | 4 | Yarın yazıyor, evet. Hangi yarın olduğu yazmıyor. Demek süre dolmamış. ... Bu hesap doğru. Bu çok güzel bir hesap. | iz=yarin
- Siz satın alın onu. | 4 | (Kesesini çıkardı, bir akçe saydı, deftere yazdı.) “Alıcı: ben.” Raf boşaldı. Masam doldu. | iz=aldi
- Atın gitsin. | -3 | Atmak defterde yok. Satmak var, vermek var. Atmayı kim yazdırmış bana? Kendim alırım, olsun. | iz=aldi
# 2 | 0 | bek=6 son sonra=aybak odul=bag:12,bec:ticaret:20
>?yarin Her akşam “yarın” yazıyorum altına. Bugün bir kadın geldi, yirmi yaşında var yok. “Çocukken burada ayakkabımı unutmuşum” dedi. Güldü. Ben gülemedim, burnumu sildim.
>?aldi Masamda duruyordu. Bir kadın girdi, dilekçe verecekti, ayakkabıya baktı, sustu. Çantasından tekini çıkardı. On yıldır taşıyormuş. Ben bir akçe zarar ettim, en iyi zararım.
- Ayakkabı artık olmuyordur ayağına. | 4 | Olmuyor. Kızına götürüyor. Kızı daha doğmamış. Raflara o gün bir daha baktım, hepsinin bir “yarın”ı var.
- Kuralı değiştirecek misiniz? | 3 | Değiştirdim. “On yıl ve bir gün.” O bir gün pahalı. Karşılığını bulurum.
>?z_anahtar Anahtarınız bizim dolabı açmadı. Ama üstündeki işaret Memlûk işi, at başı. Kahire’de Emir Aybak’a götürün. Atlardan başka bir şey konuşmaz zaten.
>!z_anahtar Kahire’ye giderseniz Emir Aybak’ı görün. Kırk hareketi bilen son adam. Kırk birinciyi arıyor.
- Götürürüm. | 3 | Bir şey yazmıyorum. Yarın yazarım.
@aybak | Kırk hareketin sonuncusu | kim=b:aybak
# 1 | 20 |
~ Boş bir meydanda, tek başına, mızrağı havada çeviriyor. Seyreden yalnız atı var.
> Otuz sekiz... otuz dokuz... kırk. Mızrağın kırk hareketi. Hocam bana öğretti, hocasına hocası. Benden sonra kimse yok. Barut çıktı, çocuklar tüfek istiyor.
- Göster bana. | 3 | Birincisi basit. (Mızrak dönünce hava yarıldı.) Basit dediğim, dört yıl.
- Tüfek daha kolay tabii. | 0 | Kolay. Kolay olan geçer. Zor olan da geçiyormuş meğer.
> Kitaba yazsam ölür, resme çizsem durur. Bir çocuk lazım, sabırlı. Bir de yer. Hocamın okulu vardı, kapısını kapattılar, anahtarı bir askerin cebinde kayboldu.
- ?z_anahtar Bu anahtar mı? | 4 | (Mızrağı elinden düştü. Atı geri çekildi.) ... At başı. Bu anahtar. Nereden... Sormuyorum. Sormuyorum, yürü! | iz=okul
- Meydanda öğret, okula ne gerek? | 3 | Meydanda. Gelen geçen görür. Görsün. Hocam “gizli” derdi. Hocam öldü, gizlisi de ölüyor. | iz=meydan
- Kız çocuk olur mu? | 4 | (Düşündü. Ciddi ciddi düşündü.) Mızrak sormaz. Ben de sormam. Mutfakta bir kız var, süpürgeyi yirmi ikinci hareketle çeviriyor. Görmüş beni, gizlice. | iz=kiz
# 2 | 0 | bek=9 ?okul son odul=bag:15,nam:20,para:150
> Kapı açıldı. Elli yıllık toz. Duvarda hocamın yazısı: “Son çıkan ışığı söndürsün.” Işık çoktan sönmüştü. Ben yaktım.
- Öğrenci var mı? | 4 | Dört. Biri mutfaktan, biri tüfekçinin oğlu. Birinci harekette düşürdüler, güldüler, yine aldılar. Hocam gülene kızardı. Ben kızmadım.
> Bu anahtar kimindi, öğrendim: Halep’ten bir nöbetçi. Kapıyı kilitlemek emredilmiş. Kilitlemiş, ama anahtarı teslim etmemiş, “bir gün açılır” demiş. Oğullarına söyle.
- İkisine birden yazacağım. | 4 | Aynı kâğıda yaz. Babaları iki kelimeyle bir okulu kurtarmış. | iz=z_acildi
# 2b | 0 | bek=9 !okul son odul=bag:15,bec:taktik:25
>?kiz Kız altıncı hareketi üç günde aldı. Ben altı ay uğraşmıştım. Kıskandım. Kırk yaşımdan beri ilk kıskanışım, çok iyi geldi.
>!kiz Meydanda üç çocuk durdu. Biri gitti, biri taş attı, biri “bir daha yap” dedi. Yalnız o son laf yeter bana.
- Kırka kadar varır mı? | 4 | Otuz birincide duracağım. Gerisini kendi bulsun. Hocam bana kırk birincisi var demişti, bulamadım. Belki o.
- Okulun kapısı da açılır bir gün. | 3 | Açılır. Anahtarı kaybetmek de bir çeşit saklamak.
@zeynel | İki kaftan | kim=b:zeynel
# 1 | 0 |
~ İki sandık açık duruyor. Birinde kırmızı bir kaftan var, birinde yeşil. Zeynel ikisinin ortasında, gömlekle.
> Kırmızıyı bir devlet yolladı, yeşili öteki. Elçisi gelince onunkini giyerim. Yirmi yıl idare ettim. Yarın ikisi birden geliyor. Aynı kapıdan!
- Kırmızının üstüne yeşili giy. | 3 | Denedim. Ayı gibi oldum, kapıdan geçemedim. | iz=ikisi
- Hiçbirini giyme. | 4 | Hiçbiri mi? Neyle çıkacağım? ... Babamın keçesi var, çoban işi, dizimde yama. (Uzun uzun güldü.) | iz=kece
- Birini seç artık. | 0 | Birini seçersem ötekinin topu vadide. Vadide benim koyunum, senin dediğinin değil.
> Bir de şu var. Halkım kaftana bakmıyor, bana bakıyor. “Bugün kimiz bey?” diye soruyorlar. Gülerek. Eskiden gülerek sorarlardı.
- “Dağlıyız” de. | 4 | Dağlıyız. Kısa. İki elçi de itiraz edemez, dağ ortada duruyor. | iz=kece
- Herkes kendi işine baksın. | 0 | Bakıyorlar. Bir gözleri kaftanda ama. İkisini de giyeceğim, ne olacaksa olsun. | iz=ikisi
# 2 | 0 | bek=4 ?kece son sonra=ustaclu odul=bag:15,bec:siyaset:20
> Keçeyle çıktım. İki elçi de önce bana baktı, sonra birbirine. Biri “kaftanımız?” dedi. “Sandıkta” dedim, “ikisi yan yana, kavga etmediler hiç.”
- Kızdılar mı? | 4 | Kızdılar. Sonra kar bastı, üç gün mahsur kaldılar. Üçüncü gün ikisi de keçe istedi benden. Kar siyaseti düzeltiyor.
- Güzel söz. | 3 | Sözü ninem söylerdi, gelinleri için.
> Sandığın dibinde yarım bir halı buldum. Yeşil kaftanı yollayanın eşyasıymış, kesilmiş, düzgünce, bıçakla. Tebriz’de Kulu Han’ın işareti var. Ona götürür müsün?
- Götürürüm. | 4 | Öteki yarısını sorma ona. Ben bir mektupta sordum, üç yıl yazmadı. | iz=z_hali
# 2b | 0 | bek=4 !kece son sonra=ustaclu odul=bag:10,bec:hitabet:15
> İkisini üst üste giydim. Yarım saat dayandım. Birini kabul ederken terledim, bayıldım. Ayılınca ikisi başımdaydı, biri yelpaze tutuyor, biri su.
- İşe yaramış yine. | 3 | Yaramış. “Bu adam ikimize de yaramaz” demişler, beraber gülmüşler. En iyi anlaşmam bu oldu, baygınken.
- Bir daha yapma. | 3 | Yapmam. Babamın keçesini buldum, onunla yatıyorum artık.
> Kaftanı katlarken sandıktan yarım bir halı çıktı. Bıçakla kesilmiş. Tebriz’de Kulu Han’ın işareti var üstünde. Götürsen?
- Götürürüm. | 4 | Yolda ıslatma. Yarım da olsa halı halıdır. | iz=z_hali
@ustaclu | Yirmi yıllık gol | kim=b:ustaclu
# 1 | 20 |
~ Duvarda bir çevgân sopası asılı, altında bir çizgi çekilmiş. Çizginin yanında küçük bir kireç lekesi var.
>?gel Yarım halı mı? Kim... Zeynel mi? O beni şimdi bununla güldürür. Getir. Hayır, serme! Serme.
> Leke topun değdiği yer. Yirmi yıl önce, Kazvin’de, son vuruş. Top kaleye girdi. Şamlu Mehdi “değmedi” dedi. Değdi! Ödül bir halıydı. Kestik ortadan.
- Yirmi yıldır küs müsünüz? | 3 | Aynı orduda, yan yana iki çadırda. Yemeği ayrı yeriz. Savaşta birbirimizin sırtını kollarız, ama konuşmayız.
- Belki gerçekten değmemiştir. | -1 | Lekeyi söküp buraya getirttim ben! Leke burada!
> O gün hakem yoktu. Bir tek Erdebil’den Hüseyin seyrediyordu. Gözünden kaçmaz. Sormadık, çünkü... ikimiz de sormadık.
- Neden sormadınız? | 4 | (Sopayı düzeltti, eğri değildi.) Ya haksızsam. Yirmi yılı ne yapacağım? | iz=kork
- Ben sorarım. | 4 | Sor. Yok, sorma. ... Sor. Ama önce bana söyle, Mehdi’ye değil. | iz=sor
# 2 | 0 | yer=b:erdebil
~ Hüseyin sorunu dinledi. Cevap vermedi. Yere küçük bir çizgi çizdi, sonra çizginin tam üstüne bir taş koydu.
> ...
- Çizginin üstünde miydi? | 4 | ~ Başını salladı. Sonra iki eliyle iki ayrı yönü gösterdi, omuz silkti. İkisi de doğru görmüş. | iz=ustunde
- Yani gol mü? | 2 | ~ Taşı eline aldı, bir öne koydu, bir arkaya. Sonra tam üstüne geri bıraktı. Gülümsüyordu. | iz=ustunde
# 3 | 0 | bek=4 son sonra=erdebil odul=bag:15,bec:taktik:15
>?ustunde Üstünde mi? Çizginin üstünde? Yani ben haklıyım. Yani o da haklı. (Oturdu.) Yirmi yıl biz bir taşın iki yanından bağırmışız.
>?gec Hüseyin’e gitmemişsin. İyi olmuş. Kendim sordum mektupla. Boş kâğıt yolladı, ortasında bir nokta. Anladım.
- Mehdi’ye söyle. | 4 | Ben mi gideceğim? İki çadır. On sekiz adım. ... Atla mı gitsem?
- Halıyı birleştirin. | 4 | Yarısı bende, yarısı onda. Benimkini Erdebil’e bırak, Hüseyin yollasın. Elden versem ağlarım, kızılbaş ağlamaz. | iz=z_hali
> Hüseyin’e uğramışken sor: neden hiç konuşmuyor? Eskiden sesi güzeldi.
- Sorarım. | 3 | Cevabını bekleme, bak. Yüzüyle konuşuyor o.
@erdebil | Sözünden korkan adam | kim=b:erdebil
# 1 | 20 |
~ Hüseyin sana yer gösterdi. Bir tabak hurma itti önüne. Konuşmadı.
- Neden konuşmuyorsun? | 3 | ~ Uzun süre düşündü. Kapıyı kapattı, kapının arkasında kimse var mı diye baktı.
- (Sen de sus, hurma ye.) | 4 | ~ Üç hurma yediniz. Dördüncüde o konuştu, kendi sesine şaşırarak.
> İki yüz adamım var. Ne desem yaparlar. Bir gün “bu işin üstüne gideceğiz” dedim. Bir taşa bakıyordum o sırada. İki yüz kişi o taşa tırmandı.
- (Gülmemeye çalış.) | 3 | Gül. Ben de gülmüştüm. Sonra bir kış “yanıyorum” dedim, ateşim vardı. Üç genç üstüme kovayla geldi, biri nehre girdi, su getirmeye. Buzdu. Parmağını kaybetti.
> O gün sustum. Söz ağzımdan çıkınca benim olmaktan çıkıyor. İki yıl oldu. Şimdi de susuşumu yorumluyorlar.
- Onlara soru sor. Emir değil. | 4 | Soru... “Sizce ne yapalım?” ... Ya “bilmiyoruz” derlerse? (İlk defa gözleri güldü.) Ya bir şey derlerse? | iz=soru
- Birine “hayır” demeyi öğret. | 4 | İki yüz evetin içine bir hayır. Parmağını kaybeden çocuk öğrenir. Bana kızgın zaten, iyi başlangıç. | iz=hayir
- Susmaya devam et. | -1 | ~ Başını salladı. Dışarıda iki yüz kişi aynı anda sustu. İkinizin de tüyleri ürperdi. | iz=hayir
# 2 | 0 | bek=7 son sonra=samlu odul=bag:15,bec:hitabet:20
>?soru “Yarın ne yapalım?” diye sordum. Bir saat ses yok. Sonra aşçı “fasulye” dedi. Hayatımda duyduğum en güzel söz. İki yüz kişi tartıştı, akşama kadar. Fasulye yedik.
>?hayir Çocuk karşıma geçti, dudağı titredi. “Hayır” dedi. Neye dediğini bilmiyordu. Ben de bilmiyordum. Sarıldım. Ertesi gün dört hayır daha geldi.
- Sesini duymak güzel. | 3 | Bana da. Biraz paslanmış. Emir vermeyince daha yumuşak çıkıyor.
>?z_hali Kulu’nun yarım halısı bende. Kazvin’e, Mehdi’ye sen götür. Ona “çizginin üstündeydi” de. O kadar. Gerisi iki inatçının işi.
>!z_hali Kazvin’de Mehdi Han var, Kulu’nun yirmi yıllık küsü. Yolun düşerse ona de ki: top çizginin üstündeydi.
- Söylerim. | 4 | Aynen söyle. Süsleme. Süs yüzünden bir parmak gitti.
@samlu | Komşu çadır | kim=b:samlu
# 1 | 20 |
~ Çadırın bir yanı açık. Oradan bakınca başka bir çadır görünüyor, on sekiz adım ötede.
>?z_hali O halı... Nereden aldın onu? Koy. Koy, benimkinin yanına koyma! Koy. Tamam, yanına koy.
> Kulu Han derler, benim komşum. Topu değdi sanır. Değmedi. Yirmi yıldır her akşam onun ocağının dumanına bakıyorum. Tütmezse uyuyamıyorum.
- Çizginin üstündeymiş. Hüseyin söyledi. | 4 | Üstünde. (Yavaşça oturdu.) Üstünde ne demek? Girdi mi, girmedi mi? ... İkisi de mi? Olur mu öyle şey? Oluyormuş demek.
- Neden bakıyorsun dumanına? | 4 | Bir gece tütmedi. Koştum. Ateşi varmış, sayıklıyordu. Sabaha kadar bezini değiştirdim. Ayılınca gittim. Ona söyleyen olmadı.
> Yarın gösteri var, şahın önünde. İkimiz de oynayacağız, karşı takımda. Yirmi yıl sonra ilk. Ne yapayım?
- Bu sefer çizgiyi ikiniz çekin. | 4 | Birlikte. O bir ucundan, ben bir ucundan. Eğri olur kesin. | iz=cizgi
- Topu ona bırak. | 1 | Bırakırsam anlar, bana bir yirmi yıl daha küser. Haklı da olur. Yok, sonuna kadar oynarım. | iz=oyna
- Kazan, bitsin. | 0 | Kazanınca bitmediğini gördük. ... Ama oynarım. Hem de iyi oynarım. | iz=oyna
# 2 | 0 | bek=5 son odul=bag:15,nam:15
>?cizgi Çizgiyi çektik. Yılan gibi oldu, bütün meydan güldü. Maç berabere bitti. Kimse kaç kaç olduğunu bilmiyor, saymayı unutmuşuz.
>?oyna Son vuruşu o yaptı. Top çizgiye geldi, durdu. Tam üstünde. İki bin kişi sustu. İkimiz attan indik, topa baktık, bakıştık... Gülmekten kalkamadık yerden.
- Yemeği yine ayrı mı yiyorsunuz? | 4 | Birlikte. O çok tuzlu yiyormuş. Yirmi yıl boyunca bunu bilmeden yaşamışım, iyi ki.
>?z_hali Halıyı diktirdim. Dikiş belli oluyor. Usta “gizleyeyim mi” dedi. “Yok” dedim, “orası yirmi yıl.”
>!z_hali Yarım bir halım vardı, öteki yarısını istedim. “Gel, sen getir” dedi. Şimdi iki yarımın üstünde oturuyoruz, ortası soğuk.
- Güzel olmuş. | 3 | Eskisinden küçük. Ama iki kişi sığıyor.
@timur | Babamın adamları | kim=b:hemedan
# 1 | 0 |
~ Yedi yaşlı danışman onun yerine cevap veriyor. Timur ağzını her açtığında biri “beyimiz şunu demek istiyor” diye başlıyor.
> (Onlar çıkınca) Yedisi de babamın. Ben “su” diyorum, “beyimiz sefer istiyor” oluyor. Bana bir şey sorsana. Ne olursa. Kimse sormuyor.
- Kahvaltıda ne yemek istersin? | 4 | ... Bilmiyorum. Bilmiyorum! Yirmi altı yaşındayım, bunu bilmiyorum. Babam yumurta severdi.
- Neden kovmuyorsun onları? | 1 | Bana yürümeyi ikisi öğretti. Biri atımı kurtlardan aldı. Kovulacak adamlar değiller, susmayacak adamlar.
> Yarın aşiretler arasında bir dava var. Yedisi yedi ayrı şey diyecek, altına benim adımı yazacaklar. Bir kere kendim demek istiyorum.
- Davayı ayakta dinle, onlara sandalye verme. | 1 | Kaba olur. Hem en genci altmış sekiz. Yok, onlar otursun. Önce ben konuşayım, yeter. | iz=ilk
- Yedisine de yedi ayrı şehirden haber getirt. | 4 | (Gözleri büyüdü.) Çok önemli haber. Aynı gün. Yedisi de çok gururlanır! ... Kötüyüm ben. İlk defa kötüyüm, çok güzel. | iz=yolla
- İlk sen konuş, kısa konuş. | 4 | İlk ben. Onlar cümleyi kurana kadar bitmiş olur. Kaç kelime? Beş mi? Beş kelime bulayım. | iz=ilk
# 2 | 0 | bek=5 son sonra=seyyid odul=bag:15,bec:siyaset:15
>?ilk “İkiniz de haklısınız, suyu bölün.” Beş kelime! Salon sustu. En yaşlı danışman saydı parmağıyla. Sonra “beyimiz şunu demek istiyor” diye başladı, durdu, “bunu demiş” dedi, oturdu.
>?yolla Yalnız kaldım salonda. Çok sessizdi. Davayı dinledim, karar verdim, yanıldım! Ertesi gün düzelttim. Yanlış benimdi, baştan sona. Yedisi dönünce sevinçle anlattım.
- Peki kahvaltı? | 4 | Yumurta sevmiyormuşum! Peynir, nar, bir de o küçük sıcak ekmekler. Yedi danışman seyretti. Biri ağladı galiba.
- Babana benziyorsun. | 1 | Benzemiyorum. Sevindiğim yer de orası.
> Senden bir ricam var. Babam bana bir masal anlatırdı, uyurken: kuyuya düşen ayı arayan bir adam. Sonunu hep yarına bırakırdı. Bağdat’ta Seyyid biliyormuş gerisini. Yalnız ortasını ama.
- Ay kuyuya mı düşmüş? | 4 | Düşmüş. Adam da ip bulmuş, ip kısa gelmiş. Burada uyurdum ben. Seyyid’e sor, ip ne olmuş? | iz=z_masal
- Sorarım. | 3 | Önce onun misafirine dikkat et. Üç yıldır gitmeyen bir misafiri varmış. | iz=z_masal
@seyyid | Üç yıllık misafir | kim=b:bagdat
# 1 | 20 |
~ Çadırda iki minder var. Birinde Seyyid oturuyor, ötekinde zayıf bir adam. İkisi de birbirine bakmıyor.
> Şu adama selam verme. Ver. ... Misafirim. Kardeşimi o öldürdü. Kan peşindeyken benim çadırıma girmiş, bilmeden. Ekmeğimi yedi. Üç gün dokunamam, töre bu.
- Üç gün ne zaman doluyor? | 4 | Üç yıl önce doldu. Her sabah “kal, bugün de misafirsin” diyorum. Her sabah yeniden üç gün. Neden dediğimi bilmiyorum.
- Töreyi boz. | -3 | Töre benim değil. Benden önce burada oturuyordu, benden sonra da oturacak.
> O da gitmiyor. Gitse ölür, biliyor. Ama iki yıldır kapı açık, gece nöbetçi yok. Yine gitmiyor. Ne istiyor benden?
- Ona sor. | 4 | Üç yıldır tuz istiyor, su istiyor. O soruyu sormadım. Cevabı ağır gelir diye. | iz=sor
- Belki affetmeni bekliyor. | 3 | Affetsem kardeşim ne der? Affetmesem... Her sabah kardeşimin yerine o minderde bu oturuyor. | iz=sor
- Kan bedelini ödesin, gitsin. | 3 | Yüz deve. Bir keçisi bile yok. ... Ama iş yapabilir. Yüz deve kadar iş. Kaç yıl eder o? | iz=bedel
# 2 | 0 | bek=7 son sonra=haydar odul=bag:15,asker:akinci_saf:7
>?sor Sordum. “Kardeşin son sözünü bana söyledi” dedi. “Üç yıldır söylemeye çalışıyorum, her sabah ‘kal’ diyorsun, gözüne bakınca yarına bırakıyorum.” Söyledi. Çocukken kavga ettiğimiz bir incir ağacı varmış, “sen haklıydın” demiş.
>?bedel “Yüz deve kadar çalış” dedim. Kardeşimin kuyusunu kazıyor. Kardeşim on yıl önce başlamıştı o kuyuya, bitirememişti. Dün su çıktı. İkimiz de kuyuya baktık, konuşmadık.
- Misafirin gitti mi? | 4 | Gitti. Sabah minder boştu, kapıda bir testi su vardı. Oğluma dedim ki: gelirse yer verin. Üç gün. Sonra bakarız.
- Kardeşin rahat etmiştir. | 2 | Bilmem. Ben etmedim daha. Ama artık sabahları iki kişilik hurma ayırmıyorum. Elim alışmış, yine ayırıyorum.
>?z_masal Masal mı? İp kısa gelmiş, evet. Adam ipi uzatmak için kemerini bağlamış, sonra sarığını, sonra adını. Benim bildiğim bu kadar. Adını neden bağlamış, onu İsfahan’da Haydar bilir belki. Uykusuz adamdır, çok masal dinler.
>!z_masal İsfahan’da Haydar Sultan’a uğra. Şahın muhafızı. Dokuz yıldır uyumamış diyorlar. Ona bizim kuyu masalını anlat, belki uyur.
- Uğrarım. | 3 | Üç gün kal orada. En az üç gün. Töre.
@haydar | Uyuyamayan muhafız | kim=b:isfahan
# 1 | 20 |
~ Gözlerinin altı mor. Ayakta duruyor, arkasında güzel bir yatak var, hiç bozulmamış.
> Gündüz şahın kapısındayım, uyunmaz. Gece yatağa giriyorum, kapıyı kim bekliyor diye düşünüyorum. At üstünde bazen dalıyorum. Atım da artık yavaş yürüyor, uyanmayayım diye.
- Kaç yıldır böyle? | 3 | Dokuz. Bir gece uyudum, kapıya biri gelmiş. Bir kedi. Kedi! O geceden beri.
- İlaç dene. | 0 | Afyon verdiler, istemedim. Haşhaşla uyuyan kapıyı da haşhaşla bekler.
> Şah “dinlen” diyor. Emir. Emre uyamadığım tek yer yatak.
- Bu gece senin kapını ben beklerim. | 4 | Benim kapımı? (Bir şey diyecekti, boğazında kaldı.) Dokuz yılda kimse... Kılıcın var mı? Dur, benimkini al. | iz=nobet
- ?z_masal Sana bir masal anlatayım. Ay kuyuya düşmüş... | 4 | Kuyuya mı? Otur. Yok, ben ayakta dinleyeyim. (Kemerini uzatmış, sarığını uzatmış derken yatağın kenarına oturdu.) | iz=masal
- Nöbeti adamlarına böl, güven onlara. | 2 | Güveniyorum. Uykum güvenmiyor. | iz=bol
# 2 | 0 | bek=4 son odul=bag:15,nam:15
>?nobet On dört saat uyumuşum! Uyandım, sen kapıdaydın. Kedi de yanında. O kediye dokuz yıldır kızgınım, kucağına almışsın.
>?masal Sonunu ben tamamladım, uyurken: adam adını ipe bağlayınca kuyudan biri onu adıyla çağırmış. Bakmış, ay kuyuda değilmiş, yukarıdaymış, kuyuda kendi yüzü varmış. On dört saat uyumuşum.
>?bol Kırk muhafızı kırk nöbete böldüm. Üçüncü gece birini yoklamaya gittim, uyuyordu. Kızacaktım. Yanına oturdum, ben de uyumuşum.
- Artık her gece uyursun. | 3 | Üç geceden biri. Dokuz yıldan sonra ziyafet.
- Kediyi ne yaptın? | 4 | Kadroya aldım. Adı Nöbetçi. Hiçbir işe yaramıyor, ama kapıda duruyor.
>?z_masal Bunu Hemedan’daki çocuğa yaz. Masalın sonunu bekliyordur, yirmi yıldır.
>!z_masal Dün gece rüya gördüm. Dokuz yıldır ilk. Bir kapı vardı, kimse beklemiyordu, açıktı.
- ?z_masal Üçünüz birlikte bitirdiniz. | 4 | Başını biri bilmiş, ortasını biri, sonunu uyuyan biri. İyi masalmış. Yaz ona. “Ay yukarıdaymış” de. | iz=z_bitti
- !z_masal Dinlenmene sevindim. | 3 | Ben de. Sabahın rengini unutmuşum. Uyanınca başka görünüyormuş.
@sirin | Dört kişilik tay | kim=b:sirin
# 1 | 0 |
~ Kapıda dört ayrı adam bekliyor. Dördünün de elinde boş bir yular var.
> Sus, alçak sesle. Bir tayım var, güzel, alnı akıtmalı. Dört kişiye söz verdim. Dördüne de! Biri isteyince “olmaz” diyemiyorum, ağzım “olur” diyor, kendi kendine.
- Dördünü birden içeri al. | 4 | Dördünü... bir odaya? Aynı anda? (Kapıya baktı, terledi.) Yapmam lazım, değil mi? Sen yanımda dur. | iz=topla
- Tayı sakla, “öldü” de. | -2 | Bir kere dedim. Üçü başsağlığına geldi, tay kişnedi.
- İlk kime söz verdin? | 2 | İlk... Dur. Kızıma. Hiç istemedi, ben verdim. Beşmiş. Beş kişi! | iz=kiz
> Bu “olur” yüzünden üç düğüne aynı gün gideceğim, iki sefere aynı gün katılacağım. Devlet Mirza diyorlar bana, oysa ben bir “olur” ağacıyım.
- Bir gün boyunca her şeye “yarın söylerim” de. | 4 | Yarın söylerim. “Olur” değil, “olmaz” değil. Ağzım buna alışır mı? Yarın söylerim. ... Oldu! | iz=yarin
- “Hayır” demeyi benimle dene. Atını isterim. | 4 | Ol... (Dudağını ısırdı.) ...maz. Olmaz! Dedim! Kızdın mı? Kızmadın! | iz=hayir
# 2 | 0 | bek=5 son sonra=mansur odul=bag:15,bec:siyaset:15
>?topla Dördüne de aynı anda söyledim: “Hepinize söz verdim, yalancıyım.” Bir sessizlik. Sonra biri “biz de dördümüz bir at alacaktık, para yetmiyordu” dedi. Ortak aldılar. Haftada iki gün boş kalıyor, tay dinleniyor.
>?kiz Kızıma sordum. “İstemem, ama onlara verme, kavga ederler” dedi. Tay ahırda. Dördü sırayla gelip seviyor. Kimsenin değil, herkes gülüyor.
>!topla (Bir an durdu, sayar gibi yaptı.) Dün dokuz kişi bir şey istedi. Üçüne olmaz dedim. Eve gelip kutladım.
- Hayır demek nasıl geliyor? | 4 | Önce mide ağrısı. Sonra hafiflik. Tavsiye ederim. Bir de: “hayır” dediğim adam “olur” dediğimden çok teşekkür etti.
> Şu değneği görüyor musun? Üstünde çentik var. Kazan’a yol alır bu. Kimden çıktı bilinmez. Eline alan bir çentik atar, bir sonraki beye yollar. Bana “götürür müsün” dediler, “olur” dedim, altı ay oldu.
- Bana “olur” deyip verebilirsin. | 4 | Olur! Bu sefer isteyerek. (Bıçağını çıkardı, bir çentik attı.) Or Kapı’da Mansur’a. | iz=z_degnek
- Ne anlama geliyor? | 3 | Bilen yok. Sona varınca belli olurmuş. Or Kapı’da Mansur’a götür. | iz=z_degnek
@mansur | Göremeyen okçu | kim=b:orkapi
# 1 | 20 |
~ Yayını gerdi, uzaktaki direğe attı. Vurdu. Sonra yanındaki çocuğa eğilip fısıldadı: “Vurdum mu?”
> Duydun. Duydun değil mi? Üç kışa kadar bir at boyu ilerisini görürdüm. Şimdi seni bir gölge olarak görüyorum. İri bir gölgesin, alınma.
- Nasıl vurdun direği? | 4 | Rüzgâr direkte ses çıkarır. Bir de torunum omzuma dokunur: sol, sağ, yukarı. Yirmi yılın eli gerisini bilir.
- Artık yayı bırak. | -1 | Bıraksam bu kapıda ne diye duracağım? Kapı da beni tanıyor, gözümle değil.
> Haftaya yeni okçuları ben seçeceğim. Hedefleri göremiyorum. Torun “dede söyle artık” diyor. Söylesem atlı arabaya bindirirler beni.
- Gözüne değil kulağına göre seç onları. | 4 | Kulağımla... İyi yay iyi ses çıkarır. Kötü bırakan parmak çat der, iyisi susar. Otuz genç, otuz ses. (Gülümsedi.) Bunu başka kimse yapamaz! | iz=kulak
- Söyle, torun haklı. | 4 | O hep haklı. Yedi yaşında. Söylerim, ama yayım elimdeyken söylerim. | iz=soyle
# 2 | 0 | bek=6 son sonra=sungur odul=bag:15,asker:okcu_kir:8
>?kulak Gözümü bağladım, “âdet böyle” dedim, kimse şüphelenmedi. Otuzunu dinledim, sekizini seçtim. Gözüyle seçen ustalar da aynı sekizi yazmış. Biri fazla yazmış: sesi iyi değildi onun.
>?soyle Söyledim. Bütün meydan sustu. Biri yavaşça “biz biliyorduk ağam” dedi. İki yıldır hedefi biraz yakına koyuyorlarmış. Kızayım mı ağlayayım mı bilemedim, direği vurdum.
- Torun ne diyor? | 4 | “Dede, gözünü bana ver, elini ben alayım” dedi. Anlaştık. O bakıyor, ben atıyorum. İkimiz bir okçu ederiz, iyisinden.
- Seninle gurur duyuyorlar. | 3 | Yakına koymuşlar hedefi. Yakına! ... Sekiz okçuyu al, iyi bırakıyor parmakları.
>?z_degnek Değneği ver, elimle okuyayım. Yirmi bir çentik. Hepsi başka bıçak. (Bir çentik attı, düzgün.) Hacıtarhan’da Ak Sungur’a götür. Ondan bir kelime ister, hazırlan.
>!z_degnek Hacıtarhan’da Ak Sungur’a uğrarsan yanında bir kelime götür. Yemek değil, para değil. Kelime ister adam.
- Uğrarım. | 3 | Sesin uzaklaşırken düzgün. İyi yürüyorsun, sol topuğun aşınmış.
@sungur | Kelime vergisi | kim=b:hacitarhan
# 1 | 20 |
~ Kapıda asker değil, bir çocuk duruyor, elinde bir çuval. Çuvalın içi küçük tahta parçalarıyla dolu, her birinde bir işaret.
> Bu kapıdan geçen bana bir kelime verir. Kendi dilinden, bizde olmayan bir şey. On altı yıldır topluyorum. Bin iki yüz kelime. Sende ne var?
- “Gurbet.” | 4 | Ne demek? ... Evden uzakta olmak mı? Hayır, evden uzakta olmanın tadı mı? Bizde ikisi ayrı kelime. Bunu ikiye böleyim mi, bölmeyeyim. Böyle güzel.
- “Nazar.” | 3 | Bakınca olan kötülük. İyi bakınca ne oluyor peki? Onun kelimesi yok mu sizde? Bak, eksik çıktı. Eksikleri de topluyorum.
- Kelimem yok, param var. | -1 | Para herkeste aynı. Üstünde başka yüz, altında aynı şey.
> Bir derdim var. Dün bir yolcu öldü handa. Dilini kimse bilmiyor. Üç gün aynı kelimeyi söyledi durdu. Bin iki yüz kelimemin içinde yok. Birine bir şey diyordu, biz bakıp durduk.
- Kelimeyi yaz, her gelene sor. | 4 | Kapıya mı asayım? Kapıya. Büyük. Geçen herkes okusun, biri durana kadar. | iz=kapi
- Ben mektupla komşu saraylara sorayım. | 4 | Mektubun ortasına tek kelime. Altına “bu ne demek?” Kâtipler deli sanacak. Sansınlar. | is=mektup iz=mektup
# 2 | 0 | is bek=8 son sonra=urus odul=bag:15,bec:hitabet:25
>?kapi Üç hafta asılı kaldı. Dün bir balıkçı kadın durdu, okudu, elini ağzına koydu. “Bizim köyün sözü” dedi. “Teşekkür ederim” demekmiş. Üç gün bize teşekkür etmiş.
>?yapti Cevap geldi, dördüncü saraydan: “Teşekkür ederim” demekmiş. Üç gün boyunca bize teşekkür etmiş, biz su mu istiyor diye testi taşımışız.
>?olmadi Mektup varmadı. Ama kervandan biri kapıda kelimeyi duydu, durdu. “Teşekkür” demekmiş. Üç gün bize teşekkür etmiş adam.
- Suyu getirdiniz, o da teşekkür etti. | 4 | Demek konuşmuşuz. Anlamadan konuşmuşuz. O kelimeyi çuvala koymadım, kapının üstüne çaktım.
- Mezarına da yaz. | 4 | Yazdım. Altına bizimkini de. İki teşekkür, yan yana. Hangisi hangisine, belli değil.
>?z_degnek Değnek mi? Yirmi iki çentik, yirmi iki el. Ben çentik değil, bir harf atıyorum. Saraycık’a, Urus Bey’e götür. Kışı zor geçiyor, laf açma, buğday aç.
>!z_degnek Saraycık’ta Urus Bey’in kışı zor. Uğrarsan “nasılsın” deme. “İyiyim” der. Yanında buğday olsun.
- Uğrarım. | 3 | Kelimeni unutma, geri de isteyebilirsin. Vergi değil, emanet.
@urus | Buzlu bozkır | kim=b:saraycik
# 1 | 20 |
~ Dışarıda binlerce koyun, burunları karda. Kar değil, altı buz. Hiçbiri otlanamıyor.
> İyiyiz. Otur. İyiyiz. (Bir koyun kapının önünde yavaşça yan yattı. İkiniz de gördünüz.) ... Her şey yolunda.
- Değil. Buz tutmuş. | 4 | Tutmuş. Dört gün. Hayvan kırıyor buzu, dudağı kanıyor. Dört gün daha sürerse bahara çobansız sopa kalır.
- Sevindim iyi olmanıza. | -1 | ... Ben de.
> Komşu obanın otlağı güneyde, orada buz yok. On yıl önce kötü kışta onlar benden istedi. Vermedim. “İyi geçin” dedim. Onlar da şimdi bana bakıyor.
- Git, kendin iste. | 4 | Şapkamı elime alıp. On yılı da elime alıp. ... Koyun gurur bilmiyor. Gidiyorum. | iz=iste
- On beş çuval arpa benden. Dört gün dayanırsınız. | 4 | On beş! (Çuvalı açtı, elini içine soktu, orada tuttu.) Sıcak bu. Arpa sıcak olur mu? Oluyormuş. | mal=arpa:15 iz=arpa
- Yarısını kes, yarısını kurtar. | 0 | Hesap doğru. Bıçağı tutan sen değilsin, ondan kolay. ... Yok. Kesmeden önce gidip isteyeceğim. | iz=iste
# 2 | 0 | bek=6 son sonra=yadigar odul=bag:15,nam:10
>?iste Çadırlarına girdim. “On yıl önce vermedim” dedim. Yaşlı kadın kalktı, bana ayran verdi. “Biz o kış yarısını kaybettik” dedi, “nasıl olduğunu biliyoruz. Getir hayvanlarını.” Keşke bağırsaydı.
>?arpa Dört gün dayandık. Beşincide güneş açtı. Artan üç çuvalı komşu obaya yolladım. On yıl önce bir şey istemişlerdi. Geç kaldı biraz.
- Bir dahaki kış? | 4 | Otlakları birleştirdik. Bizimki yazın, onlarınki kışın. Bunun için on yıl ve iki kötü kış gerekmiş.
- Artık “iyiyiz” deme. | 4 | Orta. Ortayız. (Düşündü.) Bugün iyiyiz ama. Bugün gerçekten.
>?z_degnek Değneğin yeri kaldı mı? Şuraya, ucuna. Bir kısa çentik, bu kış için. Son durak Kazan, Yadigâr Murza. Ne işe yaradığını o söyleyecek.
>!z_degnek Kazan’a gidersen Yadigâr’ın bahçesine bak. Buzda ağaç dikiyor. Ona güldüm geçen yıl. Bu yıl gülmem.
- Giderim. | 3 | Kapıdan çıkarken şu koyuna bak. Kalktı.
@yadigar | On yıl sonraki elma | kim=b:kazan
# 1 | 20 |
~ Surların dibinde bir bahçe. Yirmi kadar çelimsiz fidan. Yanında Yadigâr Murza, elinde kürek, dizleri çamur.
> Elma. On yılda meyve verir. Bu şehir on yılda üç kere kuşatıldı. Hesabı sen yap. Askerim “murza, taş dik” diyor. Taş dikmişler, taş duruyor, kimse gölgesinde oturmuyor.
- Neden elma? | 3 | Çekirdeğini annem saklarmış, mendilde. Ağacı görmemiş, tadını anlatırdı. Yalan mı doğru mu öğreneceğim.
- On yıl çok. | 1 | Dikmezsem de geçecek on yıl.
> Dün gece dördünü biri sökmüş, yakmış. Soğuktan. Kimin yaptığını biliyorum, yan sokakta bir dul, üç çocuk. Ne yapayım?
- Odun yolla ona. | 4 | Yolladım. Giderken bir şey diyecektim, çocuk “amca elma ne” dedi. Üç yaşında. Dedim ki, bekle. | iz=odun
- Dört fidanı onunla birlikte yeniden dik. | 4 | Onunla. Onun elinde kürek, benim elimde fidan. Diktiğini kimse yakmaz. ... Yarın soracağım. | iz=dik
- Bahçeye nöbetçi koy. | 1 | Koydum. Nöbetçi üşüdü, bir tane de o yaktı. Yok, odun yollayacağım herkese. | iz=odun
# 2 | 0 | bek=9 son odul=bag:15,nam:15
>?odun Bütün sokağa odun yolladım. Bir hafta sonra bahçede yirmi üç fidan vardı. Yirmiden fazla! Gece biri gelip üç tane dikmiş. Biri ters. Düzeltmedim, onu da görelim.
>?dik Dul geldi, çocuklarla. Her fidana bir ad koydular. Biri “Amca Bekle.” En çelimsizi o. En çok ona su veriyorlar.
- Annen haklı mıymış, göreceksin. | 4 | Ya da görmem. O çocuk görür. Bana anlatır, mendilde saklar gibi.
>?z_degnek Değnek sonunda geldi demek! Yirmi dört çentik. Kimse bilmiyor değil mi ne olduğunu? Dedem yollamıştı ilkini. Otuz yıl önce.
>!z_degnek Dedem otuz yıl önce bir değnek yollamış bozkıra, elden ele gezsin, bir gün dönsün diye. Dönmedi daha. Fidanlara bakarken onu düşünüyorum.
- ?z_degnek Neymiş? | 4 | Fidan sopası. (Yere sapladı, çelimsiz fidanı ona bağladı.) “Yalnız büyümesin, yirmi dört el tutsun” demiş dedem. Bak. Dik durdu. | iz=z_fidan
- Bir gün gelir. | 3 | Gelir. Bozkırda hiçbir şey kaybolmaz, yalnız yavaş gelir.
@ignat | Oturamayan boyar | kim=b:ignat
# 1 | 0 |
~ Uzun bir sofra. Herkes oturuyor, Ignat Zubov ayakta, elinde tabak.
> Oturmuyorum. Üç yıldır oturmuyorum. Benim yerim beşinci sandalye, dedem beşincide otururdu. Altıncıyı gösterdiler. Altıncı! Oturursam torunum da altıncı olur.
- Ayakta yemek zor değil mi? | 2 | Çorba zor. Gerisine alıştım. Dizlerim alışmadı.
- Sandalye sandalyedir. | -2 | Senin deden kaçıncıda otururdu? ... Bilmiyorsun. Mutlu adamsın.
> Beşincide Morozların ihtiyarı oturuyor. Kayıt istedi benden. Dedemin yeri Novgorod defterinde yazılı. Boyar oğlu Gleb’de olmalı, eski kâğıt toplar.
- Gider, sorarım. | 4 | Beşinci yazıyorsa getir. Altıncı yazıyorsa... onu da getir. Düz okuyacağım. | iz=gleb
- İhtiyarla aynı sandalyeye oturun, sırayla. | 3 | Sırayla... Bir gün o, bir gün ben? Boşta kalan ayakta mı? ... Aslında fena değil. Yine de kaydı isterim. | iz=sira
# 2 | 0 | yer=b:novgorod
~ Gleb kutuları karıştırdı, bir defter buldu, okudu, kahkahayı zor tuttu.
> Zubov, Zubov... Buldum. Ziyafet kaydı. “Zubov geldi, sandalye yetmedi, pencerede oturdu, en çok o güldü.” Numara yok. Pencere!
- Bunu aynen söylerim. | 4 | Söyle. Defteri de ver, kendi okusun. Pencerenin yanına gülen bir yüz çizmişler. | iz=pencere
- “Beşinci” diyelim, sevinsin. | -1 | Yapma. Üç yıl ayakta durmuş adama yalan sandalye verilmez, kırılır. Aynen söyle. | iz=pencere
# 3 | 0 | bek=4 son sonra=gleb odul=bag:15,bec:siyaset:15
>?pencere Pencere mi? Dedem pencerede mi oturmuş? En çok o mu gülmüş? (Tabağını koydu. Pencereye gitti. Oturdu.) ... Ah. Dizlerim.
>?gec Gleb’e gitmemişsin. Kendim yazdım. “Pencerede oturdu, en çok o güldü” diye cevap geldi. Dedem! (Pencereye baktı, sonra oturdu.)
- Nasıl orası? | 4 | Bütün sofrayı görüyor! Morozların ihtiyarının ensesini görüyor! Ne güzel yermiş, üç yıl önümde duruyormuş.
- Torunun nerede oturacak? | 4 | Nerede gülebiliyorsa orada. Yaz bunu deftere, Gleb yazsın, büyük yazsın.
> Gleb’e uğra yine, bir şey bulmuş bahçesinde. Bana yazdı, “ağaç kabuğu konuşuyor” diyor. Ya çok okudu ya çok içti.
- Uğrarım. | 3 | Pencereden sana el sallayacağım. Bak, bunu da yapabiliyorum artık.
@gleb | Konuşan kabuk | kim=b:novgorod
# 1 | 20 |
~ Masasında kararmış bir kayın kabuğu var. Üstünde kazınmış harfler. Gleb nefesini tutuyor, dağılmasın diye.
> Bahçeden çıktı, kuyunun yanından. İki yüz, belki üç yüz yıllık. Çocuk yazısı. Alfabe yazmış, yarısında sıkılmış, bir at çizmiş, altına “bu benim” yazmış. At mı, atlı mı, belli değil.
- Çocuk işte. | 2 | İki yüz yıl önce de sıkılıyorlarmış! Ben büyük şeyler arıyordum toprakta, kılıç, taç. Bunu buldum, üç gecedir uyumuyorum.
- Satsan para eder mi? | -2 | Eder belki. Sen çocukluğunu satar mısın? Bu benimki değil ama, bak, benim gibi sıkılmış.
> Altında ikinci bir kabuk vardı, başka el. Bir liste: “Tuz. Çizme. Balık. Bir de onu affet.” O kadar. Kime, kim için, yok. Bitmemiş bir liste. Aklımdan çıkmıyor.
- Tamamlayalım. Tuzu ben getireyim. | 4 | İki yüz yıl sonra alışverişe mi çıkıyoruz? ... (Yüzü çocuklaştı.) Çıkıyoruz! | mal=tuz:2 iz=tuz
- Listeyi biz bitiremeyiz ki. | 1 | Bitiremeyiz. Ama başlarız. Tuz bende var, bir avuç koyuyorum heybene. | iz=tuz
# 2 | 0 | bek=4 son sonra=foma odul=bag:15,bec:ticaret:15
> Tuzu sardım. Yanına kabuğun bir kopyasını koydum, aynı yanlışlarla. Sıra çizmede. Pskov’da Foma var, strelets başı. Asker ama asıl işi kunduracılık, kimseye söyletmez.
- Çizmeyi alırım. | 4 | Hangi ayak yazmıyor. Dert edersin diye söylüyorum. | iz=z_liste
- Sonra balık, sonra affetmek. | 4 | Affetmek Smolensk’te olur bence. Yuri Kurakin’in orada affedilecek biri vardır, sınır orası. Balığı da yolda tutarsın. | iz=z_liste
> At çizen çocuğun kabuğunu duvarıma astım. Altına ben de bir at çizdim. Benimki daha kötü.
- “Bu benim” yazdın mı? | 4 | (Kızardı.) Yazdım.
@foma | Yüz tane sol çizme | kim=b:pskov
# 1 | 20 |
~ Raflarda sıra sıra çizme. Bir gariplik var. Biraz bakınca anlıyorsun: hepsi sol.
> Güldürme beni. Bölüğe yüz çift lazımdı. Kalıbı bir kere kestim, elim alıştı, hızlandım, gece gündüz. Bitirdim, dizdim. Yüz tane sol! Yarın teftiş var!
- İki yüz ayağın yarısı mutlu olur. | 3 | Yarısı! Çavuş “herkes tek ayak zıplasın” dedi. Kovdum. Sonra düşündüm, geri çağırdım.
- Nasıl olur böyle şey? | 0 | Ben de onu soruyorum kendime. Askerliği dikkatli yaparım, çizmeyi sevdiğim için yaparım. Sevince bakmıyorum.
> Deri var, vakit yok. Bir gecede yüz sağ çizme, tek başıma olmaz. Kimseye söyleyemem, strelets başı kundura diker mi?
- Bölüğe söyle, birlikte dikin. | 4 | Hepsine mi? ... Kaçı iğne tutmayı bilir? Yarısı marangoz, yarısı fırıncı zaten, askerlik yetmiyor kimseye. Çavuş! Işık yakın! | iz=bolluk
- Altı yük sahtiyan benden, usta da tut. | 3 | Derisi iyi bunun. (Kokladı.) Usta tutarım, ama son dikişi ben atarım. | mal=sahtiyan:6 iz=usta
- Teftişe tek ayakla çıkın. | 3 | Çıkarız! Hepimiz sol ayak önde, sağ ayak arkada, gölgede! ... Olur mu? Olur. Denenmemiş şey. | iz=tek
# 2 | 0 | bek=4 son sonra=yuri odul=bag:15,nam:10
>?bolluk Şafakta bitti. Yüz çift, yüz ayrı dikiş. Birinin topuğu üç parmak yüksek. Müfettiş “bu bölük neden sallanıyor” dedi. “Sevinçten” dedim.
>?usta Yetişti. Usta giderken “sol ayakların hepsi sizin eliniz, değil mi” dedi. “Belli mi?” dedim. “Seven el belli” dedi. Müfettişe de aynısını söylemiş, dedikoducu.
>?tek Müfettiş yüz sol çizmeye baktı, sonra kendi ayağına baktı. Eğildi: “Bana da bir sağ dikersin sen.” Onun da kunduracısı benim gibiymiş. Bir hafta mühlet verdi.
- Artık saklamana gerek yok. | 4 | Kapıya astım bir çizme. Sol. Altına “Foma” yazdım. Sabah askerlik, akşam çizme. İkisinde de iyiyim, birinde mutluyum.
>?z_liste Kabuktaki çizme mi? Al. Hangi ayak yazmamış, ben iki sol veriyorum, bende çok. Smolensk’te Yuri Kurakin’e götür. Balığı da yoldan al, onun aşçısı pişirir.
>!z_liste Smolensk’te Yuri Kurakin’in bir aşçısı var, esir. Yemeği güzel diye geri vermiyorlar. Uğra, çorbasını iç, sonra bana hak ver.
- Uğrarım. | 3 | Çizmen açılmış senin. Dönüşte uğra, dikerim. Sağını da.
@yuri | Unutulan esir | kim=b:smolensk
# 1 | 20 |
~ Mutfaktan güzel bir koku geliyor. Aşçı içeri tabak getirdi. Ayağında eski bir zincir izi var, zincir yok.
> Tadına bak, sonra konuşuruz. ... Güzel, değil mi? Aşçı Piotr. Esir. Altı yıl önce karşı taraftan aldık. Dört kere takas yazdım. Dördünde de “öyle biri yok” dediler.
- Unutmuşlar mı? | 3 | Defterlerinde ölü görünüyor. Adam burada çorba yapıyor, orada mezarı var. Çiçek bile koyuyorlarmış.
- İyi ya, aşçı sende kaldı. | -2 | Ben de öyle dedim ilk yıl. Sonra onu bir gece avluda gördüm, batıya bakıyordu, elinde kepçeyle.
> Bıraksam kapıdan çıkar gider. Söylemedim ona açık olduğunu. Bölük çorbasına alıştı. Yalan. Ben alıştım. Ona ne diyeyim?
- Kapının açık olduğunu söyle. | 4 | Söylersem gider. ... Söylemezsem ben tutmuş olurum. Kapı değil. Ben. | iz=kapi
- Ona bir mektup yazdır, evine. | 4 | “Ölmedim” diye. Altı yıl geç bir mektup. Sınırı ben geçiririm. Wilno tarafından bir tanıdığım var. | iz=mektup
# 2 | 0 | bek=7 son odul=bag:15,bec:siyaset:20
>?kapi Söyledim. Kepçeyi bıraktı, önlüğünü katladı, gitti. Üç gün boyunca berbat yedik. Dördüncü gün döndü, yanında karısı, iki kızı. “Orada bizi ölü sayıyorlar, burada çorbayı seviyorlar” dedi.
>?mektup Cevap geldi. Karısından. Yazı yok, bir avuç tarhana gibi bir şey, otlu. Piotr kokladı, oturdu, ağladı. “Yolda” dedi. “Pişirip yola çıkmış.” Geliyor.
- Onu affettiler mi, ölmediği için? | 4 | Mezarına giden komşuları varmış, çok kızmış. “O kadar çiçek” demiş. Piotr güldü. Altı yıldır ilk.
- İyi ettin. | 3 | Geç ettim. Ama ettim.
>?z_liste Bu ne, tuz, iki sol çizme, balık? Kabuğu ver... “Bir de onu affet.” (Mutfağa baktı.) Ben de yazmışım meğer bu listeyi. Yahut Piotr. Yahut herkes.
>!z_liste Dün aşçıya “beni affet” dedim. Kelimeyi bulamadım önce, çorbayı övdüm. Anladı.
- ?z_liste Liste tamam oldu. | 4 | Tamam. Gleb’e yaz: tuz çorbada, balık çorbada, çizmeler Piotr’un ayağında, ikisi de sol, “tam oldu” diyor. Öteki de tamam. | iz=z_tamam
- Bazen çorba yeter. | 3 | Yeter. Bir tabak daha koydurayım mı?
@wolski | Sakatlar evi | kim=b:wolski
# 1 | 0 |
~ Duvarda tüylü bir kanat asılı, süvari kanadı. Yarısı kopmuş. Wolski altında oturmuş, isim yazıyor.
> Kanatlar hücumda ses çıkarır. Düşman atı ürker. Bizimkiler de o sesi duyunca korkmaz. Son hücumdan altmış üç kişi eksik döndü. Eksik dediysem, kolu, bacağı, gözü eksik.
- Şimdi neredeler? | 3 | Kilise kapısında. Kimi meyhanede, hikâye satıyor, bir hikâye bir kadeh. Hikâyeler bitiyor.
- Savaş bu. | -1 | Savaş biteli iki yıl oldu. Onlarınki bitmedi.
> Onlara bir ev yapmak istiyorum. Yatak, ocak, iş. Para var. Kanun var: dört bey mühür basacak. Biri ben. Üçü eksik: Varşova, Wilno, Kiev.
- Üçünü ben dolaşırım. | 4 | Kâğıt bu. Altında dört daire çizili, birini doldurdum. Üçü boş. (Kâğıdı verirken elini çekmedi bir an.) Islatma. | iz=yol
- Önce evi yap, mühür sonra gelir. | 4 | Mühürsüz ev... Yıkarlarsa? İçinde altmış üç kahraman varken kim yıkacak? ... Temeli yarın atıyorum. Sen yine de mühürleri topla. | iz=temel
# 2 | 0 | bek=3 son sonra=jan odul=bag:15,nam:8
>?temel Temeli attık. Taşı kendileri taşıyor. Tek kollu Bartek, çift kollulardan hızlı. “Dengesi kolay” diyor.
>?yol Yeri seçtim, ırmağın kenarı. Topal Marek adımladı, “kırk iki adım, topal adımı” dedi. Ölçüyü ona göre aldık. Kapılar geniş olacak.
- Ev kaç odalı olacak? | 3 | Altmış üç yatak, bir büyük masa. Bir de boş yatak. Hep bir boş yatak olsun, aklımda dursun.
> İlk durağın Varşova. Jan Zamoyski genç, okumuş, Latince selam verir. Alınma. Mührü kolay basar, lafı zor biter.
- Dinlerim. | 4 | Dinle. Sonunda haklı çıkıyor genelde. En kötü yanı o. | iz=z_muhur1
@jan | Kimsenin anlamadığı nutuk | kim=b:varsova
# 1 | 20 |
~ Atlılarının önünde konuşuyor. Güzel, uzun cümleler, yarısı Latince. Askerlerden biri ayakta uyuyor.
> Hoş geldin. Nasıldı? Dürüst ol. Üç gecedir yazıyorum. Cicero var içinde, bak, burada. Askerler alkışladı. Alkışladılar, değil mi?
- Biri uyuyordu. | 4 | (Kâğıda baktı.) Hangisi? Bıyıklı mı? O ön sırada... Demek en iyi yerinde uyudu.
- Çok güzeldi. | 0 | Sen de “güzeldi” dedin. Herkes güzel diyor. Kimse ne dediğimi söylemiyor.
> Padova’da okudum. Orada herkes anlardı. Burada anlatacak çok şeyim var, dilim iki kat büyük geliyor. Haftaya yine konuşacağım. Ne yapayım?
- Bana, yolda sorsam nasıl anlatırdın, öyle anlat. | 4 | Yolda sorsan... “Köprüyü tutalım, köy arkamızda” derdim. ... Bu kadar mıydı? Üç gece yazdım ben bunu! | iz=duz
- Önce onları dinle, onların sözüyle konuş. | 4 | Onların sözü. “Atın nalı düşerse yol uzar.” Bunu dün biri söyledi, not almıştım. Cicero’nun yanına. | iz=dinle
# 2 | 0 | bek=5 son sonra=radziwill odul=bag:15,bec:hitabet:25
>?duz Nutuk on iki kelimeydi. Bitince herkes bekledi, devamı var sandılar. Sonra anladılar, bağırdılar. Alkış değil, bağırdılar! Bıyıklı da uyanıktı!
>?dinle Onların sözleriyle konuştum. Arkada biri “bunu ben dedim” diye fısıldadı, gururla. Bir tek Latince kelime kaçırdım, onu da nal sandılar.
- Cicero ne derdi? | 4 | “Kısaltmışsın” derdi. Sonra çalardı.
- Seni artık anlıyorlar. | 3 | Ben de onları. Meğer Latince bir duvarmış, içinden bakmışım.
>?z_muhur1 Wolski’nin evi mi? (Kâğıdı bir kere okudu, mührü bastı.) Bu kâğıt da on iki kelime. İyi yazmış. Sırada Wilno, Radziwill. Bahçesindeki ayıya dikkat et, soyludur.
>!z_muhur1 Wilno’ya gidersen Radziwill’in bahçesine sakın tek girme. Ayı var. Ciddi söylüyorum, on iki kelimeden kısa: Ayı. Var.
- Giderim. | 4 | Vale! Yani... yolun açık olsun. | iz=z_muhur2
@radziwill | Büyüyen ayı | kim=b:wilno
# 1 | 20 |
~ Bahçede dev bir ayı oturuyor. Yanında küçük bir mavi top var. Radziwill balkondan ona bakıyor.
> Yavruydu geldiğinde, avucuma sığardı. Çocuklar topla oynardı onunla. Şimdi topu da, çocukları da kaldırıyor. Yavaşça. Yine de aşçı istifa etti.
- Zararı var mı? | 2 | Hayır. Geçen gün ağacın dalına oturdu. Dal yok artık. Ağaç da kararsız.
- Orman kenarda, bıraksan gider. | 3 | İki kere bıraktım. İki kere kapıyı çaldı. Kapıyı da yok etti çalarken.
> Avcılar “postunu” istiyor. Çocuklar “kalsın” diyor. Ayı topa bakıyor. Benden bir şey bekliyor, ne olduğunu bilmiyorum.
- Ormana sen de onunla git, bir hafta kal. | 4 | Ben, ayıyla, bir hafta. (Balkondan ayıya baktı. Ayı da ona.) Uşak! Kalın çorap! | iz=git
- Topu ormana götür, ona bırak. | 4 | Topu... Bütün mesele o mavi topsa? Kapıya değil, topa geliyorsa? Bunu nasıl düşünmedik, on dört danışmanım var. | iz=top
- Post güzel olur. | -4 | Şu kapı. Ayıyı ben de tutamam çok. | iz=post
# 2 | 0 | bek=8 son sonra=ostap odul=bag:15,nam:10
>?git Dört gün dayandım. Dördüncü sabah uyandım, ayı balık bırakmış yanıma, gitmiş. Beni besleyip gitti! Ben ona öğreteceğim sanıyordum.
>?top Topu ormana koyduk. Ayı onu aldı, bir ağacın dibine götürdü, üstüne oturdu. Kapıya bir daha gelmedi. Ama çocuklar bir sabah avluda bir balık buldu. Mavi topun yanında.
>?post Post diyen bir sen değildin. O gece kapıyı kendim açtım, ayı çıktı, topu da aldı. Avcılar geç kaldı. Memnunum.
- Özlüyor musun? | 4 | Bahçede konuşacak kimse yok artık. On dört danışman var, ama hiçbiri iyi dinlemiyor.
- Doğru olanı yaptın. | 3 | Yaptım. Bir ayı kadar emin değilim ama.
>?z_muhur2 Sakatlar evi. (Mührü bastı, altına bir not yazdı: “Ayı post olmadı, kürkünü ben vereyim, yirmi yorgan.”) Son mühür Kiev’de, Ostap’ta. Sessizdir. Kolay sanma.
>!z_muhur2 Kiev’de Ostap’a uğra. O nehri bilir. Kendi yarasını kimse bilmez, sorarsan şaka yapar.
- Uğrarım. | 4 | Ormandan geçersen selam söyle. Anlar o. | iz=z_muhur3
@ostap | Düşmanın dikişi | kim=b:kiev
# 1 | 20 |
~ Nehrin kenarında bir kayığı katranlıyor. Kolunu kaldırınca yanındaki iz göründü, uzun, düzgün dikilmiş bir yara.
> Yarama baktın. Timsah. (Nehre baktın, sana baktı.) Tamam, timsah yok burada. Kurt. Kurt da değil. Sana ne?
- Çok düzgün dikilmiş. | 4 | ... Evet. Çok düzgün. O yüzden anlatamıyorum işte. Bizim dikişimiz böyle olmaz, torba ağzı gibi olur.
- Peki, kurt olsun. | 3 | Sen iyi adamsın. Olsun kurt. Ama dişleri çok temizdi.
> Savaş meydanında, gece. Karşı tarafın hekimi buldu beni. Fenerini yere koydu, dikti. Yarısında kendi askerleri seslendi, o “kimse yok burada” dedi. Adamlarım bilse, “düşmana diktirdi” derler.
- Desinler. O hekim “kimse yok” demiş senin için. | 4 | Benim için. Kendi komutanına. ... Benden daha çok korkmuştur o gece. Ben baygındım, bana kolaydı. | iz=anlat
- Kendine sakla, borcunu başka yerde öde. | 3 | Başka yerde. Bir düşman yaralısı çıkarsa önüme. ... Çıktı aslında. Geçen ay. Ben de “kimse yok” dedim. | iz=sakla
# 2 | 0 | bek=6 son odul=bag:15,nam:15
>?anlat Anlattım. Kayıkçılar sustu. Sonra en kabadayımız gömleğini sıyırdı. Aynı dikiş! Aynı ip! O hekim o gece üçümüzü dikmiş. Hiçbirimiz söylememişiz.
>?sakla Kimseye demedim. Ama kayığın burnuna küçük bir fener astım. Soran olursa “sis için” diyorum. Sis olmayan gecelerde de yakıyorum.
- O hekim yaşıyor mu? | 3 | Bilmem. Yaşıyorsa iplikleri sağlam, onu söyleyeyim. Yağmurda bile sızlamıyor.
>?z_muhur3 Dördüncü mühür bende demek. Altmış üç yatak yazıyor. Bizim taraftan mı hepsi? ... Bir şartım var. Şuraya ekle: “Hangi taraftan olursa.”
>!z_muhur3 Krakow’da Wolski sakatlar için ev yapıyormuş. Söyle ona, kapısına “hangi taraftan olursa” yazsın. Mühür isterse vururum.
- ?z_muhur3 Yazdım. Bas. | 4 | (Bastı.) Dört daire dolu. Wolski’nin o bir boş yatağı vardı ya. Kime olduğunu biliyorum ben. Fenerli bir adama. | iz=z_ev
- Söylerim. | 3 | Söyle. Kurt dersin ama. Hikâyenin geri kalanı sende dursun.
@giovanni | Kıpırdamayan yüz | kim=b:giovanni
# 1 | 0 |
~ Odanın ortasında bir tuval var. Zırh çizilmiş, pelerin çizilmiş, yüzün yeri bomboş. Giovanni önünde bir oturuyor, bir kalkıyor.
> Ressam kaçtı! Dört kere oturdum. Durmuyormuşum! Burnumu çizerken başımı çeviriyormuşum, iki burun çıkmış. Mateo “siz duran adam değilsiniz” dedi. Hakaret mi bu?
- İltifat bence. | 3 | Öyle mi? İltifatı bilemedim, kovdum. O da kovulmaya sevindi, fırçaları bile almadı.
- Bir saat durulmaz mı? | 1 | Durulur. Ben durduğumda aklıma bir şey geliyor, kalkıyorum. Bak, yine kalktım.
> Bu resim adamlarım için. Kapıya asılsın istiyorlar, ben seferdeyken baksınlar. Yüzü boş resme mi baksınlar? Üç gün baktılar. Alıştılar da galiba.
- Yüzünü boş bırak, isteyen kendi görsün. | 4 | Boş. Herkes kendi komutanını görür. ... Bazısı burnumu küçük görür, iyi olur. | iz=bos
- Ressamı bulalım, seni at üstünde çizsin. | 4 | At üstünde! Kıpırdarken! Duran resim değil, koşan resim! Neredeymiş o ressam? | iz=at
# 2 | 0 | bek=4 son sonra=lorenzo odul=bag:15,bec:taktik:15
>?bos Resmi astık, yüzsüz. İlk gece biri altına kömürle bir gülüş çizmiş. İkinci gece biri bıyık. Şimdi her sabah başkasıyım. Bugün şaşıydım.
>?at Atı hazırladım, ressam yok. Beş gündür kendi kendime koşuyorum, belki uzaktan görür diye. At çok yoruldu, ben iyiyim.
- Adamların seviniyor mu? | 3 | Sıraya giriyorlar. Komutanla alay etmek için sıra! En sevdikleri görev bu oldu.
> Ressam Mateo Floransa’ya geçmiş, Lorenzo Bardi’ye. Ona de ki kızgın değilim. Biraz kızgınım. Fırçaları da al, kurumuş. Islattım, daha kötü oldu.
- Götürürüm. | 4 | Lorenzo’nun yanında şarkı söyleme sakın. Bir şarkıdan canı yanmış, sokakta duysa yolunu değiştirir. | iz=z_firca
@lorenzo | Kaçan Lorenzo türküsü | kim=b:floransa
# 1 | 20 |
~ Aşağıdan bir çocuk sesi geliyor, neşeli bir türkü. Lorenzo pencereyi kapattı. Sonra dalgınlıkla devamını mırıldandı.
> Duydun mu? “Kaçtı Lorenzo, kaçtı tavşan gibi.” Bütün Floransa söylüyor. Ben de söylüyorum! Çok iyi ezgisi var, ağzıma takılıyor. Atım bile o tempoda yürüyor.
- Kaçtın mı peki? | 3 | Geri çekildim! Dört yüz adam eve döndü o gün. Kalsaydım kırk dönerdi. Ama “geri çekildi” hiçbir şeyle uyak tutmuyor.
- Söyleyeni yakalat. | -2 | Dört yaşında çoğu. Biri benim yeğenim.
> Yazan kişi bir askermiş. O gün benimle dönenlerden. Onu bulursam ne yapayım?
- Sor: o gün eve kaç kişi döndü? | 4 | Dört yüz. O da biri. (Pencereyi yeniden açtı.) Belki ikinci bir dörtlük vardır, kimse söylemiyordur. | iz=dorluk
- Sen de bir tane yaz, daha iyisini. | 3 | Karşı türkü! “Döndü Lorenzo, döndü dört yüzle.” Fena değil! Fena değil, dört gece uyumam ben şimdi. | iz=yaz
# 2 | 0 | bek=6 son sonra=ruggero odul=bag:15,nam:12
>?dorluk Buldum adamı, fırıncı olmuş. İkinci dörtlük varmış! “Anam sordu, kim getirdi seni? Kaçan Lorenzo, kaçan Lorenzo.” Kimse söylemiyormuş, hüzünlü diye. Oturdum un çuvalına, kalkamadım.
>?yaz Türküm tutmadı. Uyağı iyiydi, ezgisi kötüydü. Ama analar kendi başına eskisine bir dörtlük eklemiş: “Oğlum evde, oğlum evde, kaçsın Lorenzo.” Çocuklar şimdi onu söylüyor.
- Artık pencereyi kapatmıyorsun. | 4 | Dün meydanda bir kadın elimi öptü. Tavşan taklidi yapan yeğenim kıskandı. Bilsen ne türkü o.
>?z_firca Mateo mu? Buradaydı. Beni de çizdi, yüzümün yerini boş bıraktı, “gülecek misin ağlayacak mısın, karar ver” dedi. Roma’ya gitti, Ruggero’ya. Orada boş yüz çok, dedi.
>!z_firca Roma’da Kapitan Ruggero var. O hiç adam kaybetmiyor, hiç de kazanmıyor. Bir sor bakalım nasıl.
- Sorarım. | 3 | Sokakta türküyü duyarsan sen de katıl. İkinci dörtlüğe ama.
@ruggero | Kimsenin ölmediği savaş | kim=b:ruggero
# 1 | 20 |
~ Masada bir savaş haritası var. Üstünde iki renk taş, ikisini de aynı kişi oynatıyor.
> Yaklaş, sır bu. Karşı tarafın kapitanı Bruno ile altı yıldır savaşıyoruz. Altı yılda ölü sıfır. Önceden konuşuruz: salı günü tepe sende, perşembe bende. Şehirler parayı öder, adamlar akşam evinde.
- Dolandırıcılık bu. | 0 | Öyle. İki şehir dolandırılıyor, altı yüz ana dolandırılmıyor.
- Çok güzel bir savaş bu. | 3 | Seyretsen seversin. Gürültüsü yerinde. Bağırmaya iki adam ayırdım, sesleri kuvvetli.
> Geçen hafta biri öldü. On sekiz yaşında, Pippo. Attan düştü. Kaçarken, yalancıktan kaçarken. Bruno ağladı, ben ağladım. İkimiz de anasına ne yazacağımızı bilmiyoruz.
- Gerçeği yaz. Kimse öldürmedi. | 4 | “Oğlunuz bir oyunda öldü.” ... Bu daha mı kötü, daha mı iyi? Bilmiyorum. Yazıyorum yine de. Bruno da imzalar. | iz=yaz
- İkiniz birlikte gidin yanına. | 4 | Düşman iki kapitan, bir kapıda. Görenler ne der? ... Görsünler. Altı yıl bunun için saklandık, bir gün için çıkalım. | iz=git
- Kahramanca öldü de. | -2 | Dilim ona da varır. Ama bütün oyunları oynadım, buna oyun katmak istemiyorum. Gerçeği yazacağım. | iz=yaz
# 2 | 0 | bek=7 son sonra=fabrizio odul=bag:15,bec:taktik:20
>?yaz Kadından cevap geldi: “Demek kimseye kızamayacağım. Ona zor. Ama kimse öldürmemiş, ona da şükür.” Altında küçük bir ricası var: ötekiler hep eve dönsün.
>?git Gittik, ikimiz. Kadın ikimize baktı, “siz savaşmıyor muydunuz” dedi. Bruno “beceremiyoruz” dedi. Kadın sofrayı kurdu. Pippo’nun tabağını da koydu. Yedik. Hepimiz.
- Sahte savaş sürecek mi? | 4 | Daha dikkatli. Atlara talim, eyere kuşak. Şehirler duyarsa kellemiz gider. Seninki de, duydun artık.
- Şehirlere söyleyin, barış yapsınlar. | 3 | Barış yaparlarsa bize ihtiyaç kalmaz. Bruno da aynısını dedi. Sonra ikimiz de güldük, sonra ikimiz de sustuk.
>?z_firca Ressam Mateo’yu mu arıyorsun? Pippo’yu çizdi. Kendi kendine, ezberden. Yüzünü de çizdi, ilk defa bir yüzü bitirdi. Anasına yolladım. Mateo Napoli’ye gitti, Don Fabrizio çağırmış.
>!z_firca Napoli’de Don Fabrizio var, kendi mezar taşını yazdırıyor. Ayda bir değiştiriyor. Uğra, eğlencelidir. Biraz da değildir.
- Uğrarım. | 3 | Haritadaki taşlara dokunma çıkarken. Perşembe orada olacağız.
@fabrizio | Durmadan yazılan mezar taşı | kim=b:napoli
# 1 | 20 |
~ Avluda dokuz mezar taşı duvara dayalı. Hepsinde aynı ad var, altındaki yazılar farklı. Taşçı onuncuya başlamış.
> “Burada Don Fabrizio yatar, cesurdu.” Çok kısa. “Cesurdu ve cömertti.” Cömert miyim? Taşçı güldü bunda. “Dağ patlarken bile kaçmadı.” Dağ patlamadı ki daha! Bekliyorum.
- Dokuz taşı birden mi dikeceksin? | 2 | Birini. En iyisini. Ötekileri merdiven yapacağım. Üstüme basarlar, alışkınım.
- Neden bu kadar acele? | 4 | (Sesi indi.) Hekim “kalbin koşuyor” dedi. “Nereye” dedim, söylemedi.
> Taşa ne yazacağımı bulsam rahat edeceğim. Söylesene, sen beni on dakikadır tanıyorsun. Ne yazarsın?
- “Dokuz kere vazgeçti, yazdırmaktan.” | 4 | (Kahkahası avluda yankılandı, elini kalbine koydu, yine güldü.) Bu! Yok, taşa yazılmaz bu. ... Neden yazılmasın? | iz=gul
- Bana sorma, seni sevenlere sor. | 4 | Kızım var. Bana yazdırırsa “sesi çok yüksekti” yazar. ... Ona soracağım. Taşçı, dur! Dur dedim! | iz=sor
- Hiçbir şey. Boş taş. | 3 | Boş. Gelen baksın, ne isterse düşünsün. Bir yerde duydum böyle bir şey, yüzsüz bir resim varmış. | iz=bos
# 2 | 0 | bek=7 son odul=bag:15,nam:15
>?gul Taş bitti: “Dokuz kere vazgeçti.” O kadar. Avluya diktim, yatmadan. Gelen gülüyor. Kendi mezarıma bakıp gülen insan görmek kalbime iyi geldi, hekim de söyledi.
>?sor Kızım bir saat düşündü. “Bizi hep güldürdü, gülerken kendi ağlardı” dedi. Taşa sığmaz. Dört taşa böldük. İşe yaradılar sonunda.
>?bos Boş taşı diktim. Çocuklar üstüne oyun çiziyor tebeşirle. Her akşam yağmur siliyor. Şimdiye kadar yazdığım en iyi şey.
- Kalbin nasıl? | 4 | Koşuyor. Ama artık benimle koşuyor, benden değil. Hekim bu söze bayıldı, taşa yazdıracakmış kendisininkine.
>?z_firca Fırçalar mı? Mateo! Gel! (İnce, boyalı bir adam kapıdan başını uzattı.) Dört kapitan, dört yarım yüz. Bir gün dördünüzü tek resme koyacakmış. Biri koşuyor, biri şarkı söylüyor, biri ağlıyor, biri ben.
>!z_firca Bir ressamım var, Mateo. Yüz çizemiyor. Dört kapitan çizmiş, dördü yarım. “Tam olan duruyor, duran da ölmüş oluyor” diyor. Onu da taşa yazdım.
- ?z_firca Dört yarım, bir tam eder mi? | 4 | (Mateo ilk defa konuştu.) “İki tam eder” dedi, “ötekini kime vereceğimi biliyorum.” Sana bakıyordu. Kıpırdama! Yok, kıpırda! | iz=z_resim
- Güzel söz. | 3 | Güzel. Kısa ama. İkinci taşı hazırlasın taşçı.
@mihali | Bir kese toprak | kim=b:kandiye
# 1 | 0 |
~ Boynunda küçük bir kese asılı. Avluda atını koşturuyor, on adımda duvar geliyor, dönüyor, yine on adım.
> Ada bu. Atlıyım ben, stradiot, ovalı adamım. At koşturuyorsun, deniz çıkıyor karşına. Her yönde deniz! Atım da ben de aynı yere bakıp duruyoruz.
- Kesede ne var? | 4 | Köyümün toprağı. Dokuz yıl önce giderken aldım. Gidince geri dökeceğim, “geldim” diyeceğim. Köyü yıkmışlar. Geçen ay öğrendim. Döksem nereye dökeyim?
- Denizi seversin zamanla. | 0 | On iki yıldır “zamanla” diyorlar. Ada da zamanla büyümüyor.
> Kese boynumda ağırlaştı. Avuç kadar toprak, üstünde köy yok. Bu toprak şimdi nerenin?
- Buraya dök, bir şey ek. | 4 | Buraya. Şu taşların arasına? ... Annem kekik ekerdi. Kekik her yerde tutar. Göçmen ot. | iz=ek
- Taşımaya devam et. Köyün sende. | 4 | Bende. Boynumda bir köy var, on iki hane, bir çeşme. ... Dik durayım o zaman, dökülmesin. | iz=tasi
# 2 | 0 | bek=8 son sonra=giacomo odul=bag:15,asker:akinci_ven:6
>?ek Kekik tuttu! Atım yedi yarısını. Dün bir kadın durdu, kokladı, bizim dilde “anam” dedi. O da oralıymış. Adada on dört kişiymişiz, birbirimizi bilmeden.
>?tasi Dün bir çocuk keseyi sordu. Anlattım: çeşme nerede, papaz nasıl topaldı, hangi ağaca çıkılmaz. Çocuk ezberledi. Şimdi köy iki kişide.
- Atın nasıl? | 4 | Kumsalı keşfettik. Sular çekilince dört yüz adım var. Dört yüz! İkimiz de deliye döndük. Suyun gelmesine yakın biraz tehlikeli, o da güzel.
> Kumsalda bir sandık bulduk, kıyıya vurmuş. İçinde bir gelinlik, mavi, tuzdan sertleşmiş. Üstünde Ceneviz ipi. Cenova’da Amiral Giacomo var, denizde kaybolan şeyleri o bilir. Çoğunu o kaybettirir zaten.
- Götürürüm. | 4 | Bir gelin bekliyordur bunu. Yahut beklemiyordur artık. İkisi de sorulur. | iz=z_gelin
@giacomo | Amiralin çalmadığı şey | kim=b:cenova
# 1 | 20 |
~ Amiral bir papağanla tartışıyor. Papağan kazanıyor.
> “Hırsız” diyor bana! Ben öğretmedim! Üç yıl önce bir gemiden aldım bunu, o günden beri aynı şey. Tayfa gülüyor. Eskiden ben de gülerdim.
- Haklı mı? | 3 | Papağan mı? ... Gemi benimdi sonunda. Yani, sonunda. Başında değildi.
- Sat gitsin. | 0 | Kime? Alan “bu neden böyle diyor” diye soruyor.
> O gemide bir gelin sandığı vardı. Fırtınada denize attık, ağırlık yapıyor diye. Kız güvertede hiç ağlamadı. Kuşa baktı, kuş bana “hırsız” dedi. Bırakıldıktan sonra Marsilya’ya gitmiş. Adı Lucie.
- ?z_gelin Bu gelinlik onun mu? | 4 | (Kumaşı eline alamadı.) Mavi. Evet. Tuz tutmuş. Deniz bile geri vermiş, ben veremedim. ... Sen götür. Yok, dur, bir şey ekleyeyim. | iz=mavi
- Ona bir şey yolla, bir kese, bir söz. | 4 | Kese kolay. Söz... “Sandığını ben attım.” Altına ne yazılır bunun? Hiçbir şey yazılmaz. | iz=soz
- Geçmiş gitmiş. | -2 | Kuşa anlat bunu. ... Yok, dur. Bir söz yollayacağım, kısa. | iz=soz
# 2 | 0 | bek=5 son sonra=raymond odul=bag:15,bec:ticaret:15
>?mavi Gelinliği yıkattım, üç kere, tatlı suyla. Yanına sandıktaki her şeyin bedelini koydum, iki katı. Papağan seyretti. “Hırsız” dedi. Sonra durdu, “hı” dedi. Yarım bıraktı.
>?soz Üç kelime yazdım: “Attım. Yanlıştı. Giacomo.” Yanına sandığın bedelini koydum, iki katı. Papağan okur gibi baktı kâğıda. Bugün hiç konuşmadı.
- Kuş susunca ne hissediyorsun? | 4 | Çok sessiz. Bağırsın istiyorum bir kere daha. Alışmışım haklı bir şeye.
> Marsilya’da kadırga kaptanı Raymond var. Lucie’nin babası onun küreğindeymiş. Kürek on dört. Bunu ben denizden değil, bir meyhaneden biliyorum. Emaneti ona götür, o bulur kızı.
- Götürürüm. | 4 | Benden olduğunu söyle. Söyleme. ... Söyle. Kuş bakıyor. | iz=z_lucie
@raymond | On dört numaralı kürek | kim=b:marsilya
# 1 | 20 |
~ Kadırganın güvertesinde duruyor. Aşağıdan davulla kürek sesi geliyor. Ayağı farkında olmadan davulla birlikte sallanıyor, eli de, sanki bir şey çeker gibi.
> Bakma elime. ... Kürek çeken el böyle durur, uyurken bile. Sen fark ettin, tayfa üç yıldır fark etmedi. Dokuz yıl aşağıdaydım. On dört numara. Şimdi yukarıdayım, davulu ben vurduruyorum.
- Nasıl çıktın yukarı? | 3 | Fırtınada kaptan düştü, dümeni ben tuttum. “Sen kimsin” dediler. “Kaptan” dedim. Kimse numaramı sormadı.
- Bunu bilen var mı? | 4 | Bir kişi. Yanımdaki oturan, Honoré. Hâlâ aşağıda, on dört numarada. Üç yıldır bir kere başını kaldırıp bana bakmadı. Bilerek.
> Onu çıkarsam “neden bu” derler. Çıkarmasam... Davul hızlanınca nefesini tanıyorum, bin nefes arasında.
- İn, yanına otur, bir vardiya kürek çek. | 4 | Kaptan aşağı inmez. (Eldivenlerini çıkardı. Avuçları nasırdı, eski.) Bu gece iniyorum. | iz=in
- Af kâğıdını yaz, sebebini yazma. | 4 | Sebep: boş. Mühür: ben. ... Honoré boş yerleri okumayı bilir. | iz=af
- Herkes yerinde kalsın. | -3 | Bunu bana dokuz yıl dediler. Söylerken hep yukarıdaydılar. ... Af kâğıdını ver bana, yazayım. | iz=af
# 2 | 0 | bek=6 son odul=bag:15,nam:20
>?in İndim, oturdum. Honoré bakmadı. “Geç kaldın” dedi yalnız. Sabaha kadar çektik. Şafakta bütün sıra biliyordu. Kimse durmadı, davul da durmadı, yalnız biraz yavaşladı. Sonra hepsini tek tek yazdım, ne için oradalar. Yarısı ekmek.
>?af Kâğıdı aldı, okudu, yukarı baktı. Üç yılda ilk. “Peki ya on beş numara?” dedi. On beşi de yazdım. Sonra on altı. Şimdi yarım kürekle gidiyoruz, yavaş. Kimsenin acelesi yok.
- Honoré nerede şimdi? | 3 | Dümende. Ben ona öğretiyorum, o bana “öyle değil” diyor.
>?z_lucie Bu mavi kumaş... Honoré’nin kızı mı? Lucie? (Kapıya koştu, bağırdı. Honoré geldi, kumaşı gördü, elini sürmedi.) “Annesinindi” dedi. O kadar.
>!z_lucie Honoré’nin bir kızı var burada, Lucie. Üç yıldır her pazar limana gelirmiş, kürekleri sayarmış. Ben de her pazar görürmüşüm, kim diye sormamışım.
- ?z_lucie Gemiden Giacomo yolladı. Yanlışmış, öyle yazdı. | 4 | Kız okudu notu. Kuş hâlâ hırsız diyor mu diye sordu. Düğün haftaya. Mavi giyecek, tuz lekesi kalmış eteğinde. “Kalsın” dedi, “deniz de geldi düğüne.” | iz=z_dugun
- Artık yanındadır. | 3 | Yanında. Pazar günü limanda üç kişiydiler. Üçüncüsü bendim, çağırdılar.
@kolovrat | Elle dönen saat | kim=b:prag
# 1 | 0 |
~ Kulenin içindesin. Dev çarklar kıpırdamıyor. Kolovrat iki eliyle bir kola asılmış, terliyor.
> Kapat kapıyı, tık sesi gitmesin! Saat durdu. On altı gün oldu. Şehirde derler ki bu saat durursa kötü yıl gelir. Ben de çeviriyorum. Elle. Her saat başı.
- Geceleri de mi? | 3 | Geceleri de. Dün gece uyuyakaldım, saat on ikiyi iki kere çaldı. Meydandakiler “uzun gece” demiş, sevinmiş.
- Boş inanç bu. | 0 | Bilirim. Ama ekmek kuyruğu uzadı mı insan boş inancı tıka basa doldurur.
> Bir dişli kırık. Yapan usta Matthias, Nürnberg’e gitmiş. Ben asker adamım, topu sökerim, saate dokununca bana bakıyor gibi.
- Halka söyle, birlikte çevirsinler. | 4 | Herkes mi? Her saat başı bir aile? ... Kötü yılı elleriyle geri iterler. Bunu severler. Bunu çok severler! | iz=halk
- Ben iki saat çevireyim, sen uyu. | 4 | Sen mi? (Kolu bıraktı, elleri açılmadı.) Yavaş çevir. Acele edersen şehir yaşlanıyor. | iz=uyku
# 2 | 0 | bek=5 son sonra=veit odul=bag:15,nam:10
>?halk Kuyruk var kulede! Fırıncı üçü çeviriyor, iki dul beşi. Bir çocuk öğleni istedi, boyu yetmedi, kuklaları o oynattı. Kimse kötü yıl demiyor. Kol ağrısından konuşamıyorlar.
>?uyku Dört saat uyumuşum, sen çevirmişsin! Saat yarım saat ileri. Şehir yarım saat önce işten çıktı. Kahraman oldun, söylemedim kim olduğunu.
- Yine de dişli lazım. | 4 | Lazım. Kırığı al, cebinde taşı, sivri yerine dikkat et. Nürnberg’de Veit Ritmeister’e sor, usta onun mahallesindeymiş.
> Veit iyi adamdır. Perşembe’yi sorma ona ama. Kötü bir konu perşembe.
- Sormam. | 3 | Soracaksın. Herkes soruyor. | iz=z_disli
@veit | Perşembe Kaptan | kim=b:nurnberg
# 1 | 20 |
~ Avludan askerler geçerken selam veriyor: “Günaydın Perşembe Kaptan!” Veit dişini sıkıyor.
> Beş aydır maaş gelmedi. Her hafta “perşembe gelir” dedim. Her perşembe “haftaya perşembe” dedim. Adım kaldı. Bir de türkü yaptılar, adı “Çarşamba’dan Sonra.”
- Neden gitmiyorlar? | 4 | Ben de sordum. Biri “merak ediyoruz perşembeyi” dedi. Şaka mı yaptı, bilmiyorum. İki yüz kişi, beş ay, meraktan.
- Parayı kim kesti? | 1 | Kesmediler. “Yolda” diyorlar. Beş aydır yolda. Yavaş yürüyen para.
> Para gerçekten yoldaymış. Dün haber geldi: ormanda bir çete, beş arabayı tutmuş, aylardır oturuyormuş üstünde. Ben bölükle gitsem “kaptan para için savaştırıyor” diyecekler.
- Ben giderim o çeteye. | 4 | Bugün günlerden ne? Çarşamba mı? ... Hiçbir şey demiyorum. Ağzımı açmıyorum. | is=cete iz=cete
- Bölüğe söyle: kendi paralarını almaya gidiyorlar. | 4 | Kendi paraları... (Pencereden bağırdı: “Çocuklar! Perşembe nerede, biliyorum!” Avluda iki yüz kişi ayağa kalktı.) | iz=boluk
# 2 | 0 | is bek=5 son sonra=hans odul=bag:15,para:150
>?yapti Arabalar geldi! Perşembe günü! Yemin ederim perşembe! Kimse inanmadı, takvim getirttiler. Sonra beni havuza attılar. Sevinçten. Suyu soğuktu, hiç kızmadım.
>?olmadi Çete parayla kaçmaya kalkmış, arabalar çamura batmış. Köylüler bize haber verdi. Perşembe günü. Hazine çamurlu geldi, tek tek yıkadık, iki yüz kişi, nehirde.
>?boluk Çete iki yüz öfkeli alacaklı görünce arabaları itti, kaçtı. Kimse ölmedi, biri bağırmaktan sesini kaybetti. Günlerden cumaydı. Cuma! Bana artık Cuma Kaptan diyorlar, bir gün geç kaldım diye.
- Adın değişti mi? | 4 | Kaldı. “Perşembe Kaptan” artık sözünü tutan demekmiş. Aynı ad. Başka ses.
>?z_disli Dişliyi göster. Matthias Usta’nın işi. Ustayı ararsan Danzig’e gitti, kuru bir gemiye. Hans Kaptan’ın yanına. “Orada kimsenin saate ihtiyacı yok, dinleneceğim” dedi.
>!z_disli Danzig’de Hans Kaptan var, gemisi karada. Çocukları bindirip denize açılıyormuş. Karada. Uğra, bir kere bin.
- Giderim. | 3 | Hangi gün yola çıkıyorsun? ... Söyleme, söyleme. İyi yolculuklar.
@hans | Karadaki gemi | kim=b:danzig
# 1 | 20 |
~ Rıhtımın arkasında, kumun üstünde yan yatmış eski bir gemi. Güvertesinde on çocuk var, Hans dümende: “Sancakta balina!”
> Eğil, bumba geliyor! ... Yok bumba. Sekiz yıldır karada bu. Omurgası çatlak. Benim de dizim. Çocuklar binsin dedim bir gün, bugün üçüncü okyanustayız.
- Korsan değil miydin sen? | 2 | Öyleydim. Çocuklar “kötü korsan mıydın” diye sordu. “Kötü korsandım” dedim. İşi beceremeyen anladılar, bozmadım.
- Balinayı gördüm! | 4 | (Durdu, sana uzun uzun baktı.) Tayfasın sen artık.
> Liman ağası odun yapacakmış gemiyi. Bir haftam var. Çocuklara söylemedim. Bugün haritaya yeni bir ada çizdiler, haftaya gideceğiz diye.
- Bir kere gerçekten yüzdür onu. | 4 | Çatlak omurgayla? Liman içinde, bir tur. Yirmi dakika. Sonra batar. ... Yirmi dakika! Zift, bez, dua. Usta! Matthias! Kalk! | iz=yuzdur
- Çocuklar gitsin ağaya, söylesinler. | 4 | On çocuk, ağanın kapısında, tahta kılıçla. (Gözünü sildi, balinaya bakar gibi yaptı.) Bayrağı da alsınlar. | iz=cocuk
- Olur böyle şeyler, gemi eskimiş. | -2 | Eskimiş. Ben de. İkimizi aynı gün mü yakacaklar? ... Bir çocuklara sorayım ben. | iz=cocuk
# 2 | 0 | bek=7 son odul=bag:15,nam:20
>?yuzdur Yirmi altı dakika! Limanın ortasına vardık, su dizimize geldi, on çocuk bağırarak şarkı söyledi. Kayıklar aldı bizi. Gemi yavaş yavaş oturdu. Direği dışarıda. Şimdi martılar bekliyor onu.
>?cocuk On çocuk gitti, kırk çocuk döndü. Ağa kapıyı açmış, en küçüğü “sen hangi gemidensin” demiş. Ağa bir şey diyememiş. Akşam geldi, tek başına, güverteye oturdu. “Balina var mı” dedi.
- Adayı buldunuz mu? | 4 | Bulduk. Haritada yeri var. Adını “Sekiz Yıl” koydular. Ben koymadım, çocuklar koydu. Nereden bildiler?
>?z_disli Dişli mi? Matthias Usta! (Boyalı elleriyle yaşlı bir adam geldi, kırık dişliye baktı.) “Durdu mu? Ben de onun için kaçmıştım” dedi, “ya bir gün durursa diye.”
>!z_disli Bizim tayfada bir saat ustası var, Matthias. Prag’dan kaçmış. “Ya saatim durursa” diye korkmuş, bir ömür. Burada saati soran yok.
- ?z_disli Şehir saati elle çeviriyor. Mutlular. | 4 | Usta güldü, oturdu, bir saatte yeni dişliyi yaptı. “Takın” dedi, “ama haftada bir gün çıkarın. Kendileri çevirsinler.” Al bunu. Tık, dinle. | iz=z_saat
- Yolun açık olsun Hans. | 3 | Pruva neta! Yok, dur, merdivenden in, yüksek orası.
@gaspard | Cenazedeki yabancı | kim=b:paris
# 1 | 0 |
~ Kolları kısa bir paltoyla oturuyor, dizinde bir ekmek kabuğu. Seni görünce kabuğu şapkasının altına sakladı.
> Ah! Bir cenazeden geliyorum. Tanımazdım. Karnım açtı, cenazede yemek var. “Yakını mısınız” dediler. “Eski dostuyum” dedim. Konuşma istediler. Kalktım, konuştum.
- Ne dedin? | 4 | “Sofrası açıktı” dedim. Açıktı, önümde duruyordu. Karısı ağladı. “Onu gerçekten tanıyormuşsunuz” dedi. Beşinci cenazem bu ay. Beşinde de öyle dediler.
- Ayıp değil mi? | 0 | Ayıp. Çorba da sıcaktı. İkisini aynı kaşıkla içtim.
> Yarın bir tane daha var. Bir ihtiyar, kimsesi yok. Yemek de yok. Gelen olmayacak. Gitmesem kimse bilmez. Gideyim mi?
- Git. Bu sefer aç git. | 4 | Aç karnına bir vefa. ... Gideceğim. Bakalım yemeksiz ne söyleyecek dilim. | iz=git
- Ben de gelirim. İki kişi olalım. | 4 | İki kişi! Kalabalık sayılır. Sen “eski dostu”sun, ben “daha eski dostu”. Kavga etmeyelim mezarda. | iz=iki
- Gitme, yorulma. | -1 | Kolay olan buydu. (Şapkasını düzeltti.) Kolay olanı beş kere yedim bu ay. Gideyim. | iz=git
# 2 | 0 | bek=4 son sonra=etienne odul=bag:15,nam:10
>?git Yalnız gittim. Karnım guruldadı, papaz öksürdü örtsün diye. “Sizi tanımıyorum” dedim, “ama buradayım.” O kadar. Dönerken peşime biri takıldı, mezarcı. “Ekmeğimi bölüşelim” dedi. İlk davetim, kendi adımla.
>?iki İyi ki geldin. Sen “iyi adamdı” deyince kuşlar bile sustu. Mezarcı bize ekmek böldü. Yalnız adamın cenazesinde üç kişi oldu, bir sofra oldu. Kimse bize “yakını mısınız” diye sormadı.
- Paltonun kolları kısa. | 4 | Benim değil. Yani yarısı benim. Étienne ile ortak bir paltomuz var. O Lyon’da. Kış altı ay, üçü onun üçü benim. Bu ay sıra ona geçti, ben daha yollamadım. Üşüyorum biraz.
> Sen Lyon’a gidiyorsan... Ona götür. Yok, durma, ben alışkınım. Cebinde bir kâğıt var, o okur. Sen okuma. Oku istersen, saklı değil: “Kolları hâlâ kısa.”
- Götürürüm. | 4 | (Paltoyu verdi, omuzları titredi, eğildi, selam verdi. Selamı bütündü.) | iz=z_palto
- Dur, sana da bir palto alayım. (80 akçe) | 4 | Bana mı? Bütün bir palto? ... (Cevap veremedi. Eldivenini çıkardı, sana uzattı, tekti.) Karşılığı bu. Teki Étienne’de. | para=-80 iz=z_palto
@etienne | Pazar günü selamı | kim=b:lyon
# 1 | 20 |
~ Pencereden sokağa bakıyor. İki yandan iki kalabalık geçiyor, biri bir duaya, biri öbürüne. Kimse kimseye bakmıyor.
>?z_palto Palto geldi! Bak hele, yaka yine yamalı. O yamıyor, ben söküyorum, o yine yamıyor. Sen kimsin? Otur, üşümüşsün onu taşımaktan.
> Şu karşıdan geçen adamı görüyor musun, kırmızı atkılı? Luc. Yirmi yıl aynı masada iskambil oynadık. Ben başka türlü dua etmeye başlayınca pazarları görmez oldu beni. Pazartesi bakkalda da görmüyor artık.
- Sen selam veriyor musun? | 4 | ... Eskiden verirdim. Üç kere cevap gelmedi. Dördüncüde ben de ayakkabıma baktım. O gün bu gündür kim kime küs, karıştı.
- Haklı olan kim? | 0 | İkimiz de sorsan “ben” deriz. Ondan sormuyorum. Kâğıt oynardık biz, dua değil.
> Bu pazar da geçecek. Dar sokak, iki kalabalık. Bir delikanlımız cebine taş koymuş, gördüm. Onlardan biri de koymuş, onu da gördüm.
- Kapının önüne masa koy, kâğıtları dağıt. | 4 | Sokağın ortasına? İki kişilik? Onunkini de dağıtayım, kapalı? ... Luc kâğıda dayanamaz. Kötü bir oyuncudur ama dayanamaz. | iz=masa
- Taşlı delikanlının yanına geç, koluna gir. | 4 | Kolunda ihtiyar varsa taş atılmaz. Biri de öbür tarafta aynısını yapsa... Luc yapar. Yapar mı? Yaparsa anlarım. | iz=kol
# 2 | 0 | bek=6 son odul=bag:15,bec:siyaset:25
>?masa Masayı kurdum. Onun yerine beş kâğıt, kapalı. İki kalabalık durdu. Luc baktı, yürüdü, döndü, baktı. Oturdu. “Sıra kimde?” dedi. Yirmi yıldır aynı soruyu sorar. Kalabalık seyretti, taşlar cepte kaldı.
>?kol Çocuğun koluna girdim. Karşıya baktım. Luc kırmızı atkısını düzeltti, öteki taşlı çocuğun koluna girdi. İkimiz karşılıklı geçtik. Hiç konuşmadık. Göz kırptı ama, sol gözüyle. Blöf yaparken öyle kırpar.
- Dua ayrı, kâğıt aynı. | 4 | Pazarları ayrı, çarşambaları birlikte. Yine kaybediyor. Dua ediyor mu kâğıt için, sormadım.
>?z_palto Paltoya gelince. Bu kış ikimize de bir şey düşündüm. Cebinde bir not var, Gaspard’a: “Kolları kısa değil, sen uzadın.” Sana da bir şey söyleyeyim, ama ona deme.
>!z_palto Paris’te bir dostum var, Gaspard. Tek paltomuz vardı iki kişiye. Bu kış o üşümesin diye ona bir şey yolladım. Sana söyleyeyim, ona deme.
- Nedir? | 4 | Benim on yıldır paltom var. Kalın, güzel. Dolapta. Söylersem benimkini yollamaz, kendi üşür. Ben de her kış “sıra bende” diyorum, üç ay sonra yamalatıp geri yolluyorum. Yaması benden. | iz=z_yama
`;
