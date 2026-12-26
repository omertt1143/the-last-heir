/* ÂŞIK DİLİ VE AİLE METİNLERİ (motor: oyun_99_ask.js; LISTE.md 2.2–2.5). Anahtarlar oyun_16'daki sekiz huydur.
   AK_SOZ[huy] = hit: mektup hitabı ({ben} oyuncunun adı) · ac: 70 gönülden sonra yüz yüze ilk söz, her biri bir kez ·
   gorucu / yasak / kac: aile hikâyesinin üç sözü. {gor}: "Görücü geldi" (kadın oyuncuda "Bana birini bulmuşlar"), {buyuk}: babam/ağabeyim, {talip}: isteyen kişi.
   Metinler iki cinse de uyar; romantiktir, cinsel içerik yoktur. */
window.AK_SOZ={
sicak:{hit:['Canım {ben},','Canımın içi,','İki gözüm {ben},'],
ac:['Canım, geldin! Dur, yüzüne bakayım. Zayıflamışsın yine.','Hayatım, kapıyı çalmana gerek yok artık. Adımını tanıyorum.','Canımın içi, tencereyi senin için kaynattım. Kimse gelmese dökecektim.','Gel hayatım, soğukta durma. Ellerin buz gibi, ver şunları bana.','Canım, bugün üç kere pencereye baktım. Dördüncüde geldin.'],
gorucu:'{gor}. Sofrayı ben kurdum. {talip} üç tabak yedi, üçünde de tabağa baktı, bir kere bana bakmadı. {buyuk} memnun. Ben değilim canım. Ben o sofrada seni aradım.',
yasak:'Canım, {buyuk} seninle görüşmemi istemiyor. “Yolcu dediğin yolda kalır, sen kapıda” dedi. Kapıya da kilit taktı. Ekmeği komşuya veriyorum, mektubu ekmeğin altında yolluyorum.',
kac:'Hayatım, artık bekleyemem. Beni buradan al. Bohçam hazır, içine iki kaşık koydum. Biri senin.'},
ketum:{hit:['Canım,','{ben}. Canım.','Hayatım,'],
ac:['Canım. (Başka bir şey demedi. Yetti.)','Geldin. İyi. Şimdi iyi.','Hayatım, otur. Konuşma. Biraz öyle dur.','Bugün adını iki kere söyledim. Biri şimdi. Canım.','Seni bekliyordum. Bunu ilk defa söylüyorum birine.'],
gorucu:'{gor}. Adı {talip}. Çok konuştu. {buyuk} başını salladı. Ben sallamadım. Sana yazıyorum.',
yasak:'{buyuk} “bir daha görüşmeyeceksin” dedi. Cevap vermedim. Evet sandı. Değildi, canım.',
kac:'Kaçalım. Düşündüm, uzun uzun. Tek kelime kaldı. Gel.'},
nazli:{hit:['Hayatım {ben},','Canım, bir tanem,','Benim {ben},'],
ac:['Hayatım! Beni kaç gün beklettin, parmakla sayayım mı?','Canım, bana bak. Şimdi bir daha bak. Tamam, affettim.','Bir tanem, bugün herkes bana baktı, ben kapıya baktım. Kıymetimi bil.','Hayatım, sen gelince ışık değişiyor. Bunu bir daha söylemem, duydun mu?','Canım, sana kızacaktım, provasını bile yaptım. Yüzünü görünce unuttum hepsini!'],
gorucu:'{gor}! Bana! Adı {talip}, burnu kendinden önce giriyor odaya. {buyuk} “düşünelim” dedi. Neyi düşünüyorsunuz? Hayatım, çabuk ol, ben düşünülmek istemiyorum!',
yasak:'Hayatım, {buyuk} seninle konuşmamı yasakladı. YASAKLADI! Bana! Üç gün yemek yemedim, dördüncü gün yedim, ama küs yedim. Bir şey yap.',
kac:'Beni kaçır! Bak yazdım işte. Sandıkların hepsini bırakıyorum, bir tek aynamı alıyorum, o da küçük. Hayatım, bu gece olsun, yarın çok geç!'},
sair:{hit:['Canımın yarısı,','Hayatım, uzun cümlem,','{ben}, canım,'],
ac:['Canım, sana bir şey okuyacaktım. Sen gelince kâğıda gerek kalmadı.','Hayatım, seni yazmaya kelime yetmiyor. Oturup bakmaya karar verdim.','Canımın yarısı, öteki yarısı bütün gün pencerede durdu.','Adın bugün dört mısraya girdi hayatım. Hiçbirine sığmadı.','Canım, sus biraz. Sesini değil, burada oluşunu dinliyorum.'],
gorucu:'Canım, {gor}. {talip} bir kese altın koydu masaya, {buyuk} keseye baktı, ben mürekkebe. Bir insanın kaç mısra ettiğini kimse sormadı.',
yasak:'{buyuk} kitaplarımın arasında mektuplarını buldu. Yakmadı, daha kötüsünü yaptı: okudu. Artık seninle görüşmem yasak, hayatım. Yasak kelimesi de kafiye tutmuyor.',
kac:'Hayatım, bu evde yazılacak son sayfa bitti. Beni al, kalan sayfaları yolda yazalım. Atının sesini tanırım, kapıda olurum.'},
hazir:{hit:['Canım, haylaz {ben},','Hayatım (evet, yazdım, gülme),','Canım,'],
ac:['Canım geldi! Yazın bir yere, “canım” dedim, bir daha zor derim.','Hayatım, sana iki kötü haberim var: özledim, bir de çok özledim.','Canım, bugün kimseye laf sokmadım. Hepsini sana sakladım, hazır mısın?','Hayatım, suratını özlemişim. Başka kimsenin suratı bu kadar işe yaramıyor.','Canım, gel otur. Bir şaka yapacaktım, seni görünce ciddileştim. Gördün mü yaptığını?'],
gorucu:'Canım, eğlenceli haber: {gor}. Adı {talip}. Bir saat atını anlattı, sonunda atla evlenir sandım. {buyuk} gülmüyor ama. İşin eğlencesi orada bitti.',
yasak:'{buyuk} seninle görüşmemi yasakladı. “Neden” dedim, “çünkü gülüyorsun” dedi. Hayatım, ilk defa gülmenin cezasını çekiyorum. Bir yolunu bul.',
kac:'Şimdi ciddiyim hayatım, bak nokta koyuyorum. Kaçalım. Şaka yok, kafiye yok, yalnız bir at lazım. İki at olursa daha iyi, ben tekme atarım.'},
utangac:{hit:['Canım… {ben},','Canım,','Hayatım (bunu yazarken kızardım),'],
ac:['Canım… Dedim işte. İçimden yüz kere demiştim.','Geldin mi? Ben… hayatım, ben seni bekliyordum.','Canım, elini tutabilir miyim? Sormadan tutacaktım, olmadı.','Bugün herkese “iyiyim” dedim. Sana doğrusunu söyleyeyim, seni özledim hayatım.','Canım, bak, yüzüne bakıyorum. Eskiden bakamazdım.'],
gorucu:'Canım, {gor}. {talip}. Ben içeri girmedim, kapının arkasında durdum. {buyuk} “olur” dedi galiba. Ben “olmaz” dedim ama kimse duymadı. Sen duy.',
yasak:'{buyuk} her şeyi öğrenmiş. Seninle görüşmem yasak artık. Bağırmadı bile, yalnız kapıyı gösterdi. Bu mektubu karanlıkta yazıyorum hayatım, satırlar eğriyse ondan.',
kac:'Bunu yazmak için üç gece bekledim. Beni buradan götürür müsün? Korkuyorum. Ama sensiz kalmaktan daha çok korkuyorum canım.'},
magrur:{hit:['Canım. Evet, okudun,','{ben}, hayatım,','Benim {ben},'],
ac:['Canım. (Etrafına baktı, kimse yoktu.) Olsaydı da söylerdim.','Bekletilmeyi sevmem hayatım. Seni beklemeyi öğrendim, bunu kendine sakla.','Canım, bugün üç kişi önümde eğildi. Hiçbirini görmedim, kapıya bakıyordum.','Hayatım, ayakta durma öyle. Yanım boş. O yer senin.','Canım, bana böyle bakma. Ya da bak. Karar veremedim, ilk defa.'],
gorucu:'{gor}. {talip}, üç köy, bir konak, sıfır söz. {buyuk} uygun buldu. Ben kimseye uygun değilim hayatım, sana bile zor oldum. Bir şey yapacaksan şimdi yap.',
yasak:'{buyuk} seninle görüşmemi yasakladı. Bana yasak koyan ilk kişi o, dinlediğim ilk yasak da bu olmayacak canım. Ama kapıda artık nöbetçi var.',
kac:'Bu kapıdan davulla zurnayla çıkmayacağım belli oldu. Öyleyse gece çıkarım, başım dik. Hayatım, beni almaya gel. Bir daha istemem.'},
asi:{hit:['Canım, deli {ben},','Hayatım be,','Bak {ben}, canım,'],
ac:['Canım! Bak, dedim. Duvar yıkılmadı, ben yıkılmadım. Bir daha: canım.','Hayatım, geç kaldın. Az daha ben gelip seni getirecektim.','Canım, damdan gördüm seni. İnerken dizimi yaraladım, senin suçun.','Hayatım, bana “dur” desene. Bir tek sen deyince duruyorum, sinir bozucu.','Canım, bugün iki kavga ettim. Birini senin adın geçti diye, birini de geçmedi diye.'],
gorucu:'{gor}! {talip} diye bir züppe. Çorbasına biber kattım, ağladı, “duygulandı” sandılar. {buyuk} söz verecek canım. Ben söz vermem, bıçak veririm. Çabuk gel!',
yasak:'{buyuk} beni odaya kilitledi, seninle görüşmeyeyim diye. Pencere var, o aklına gelmemiş. Hayatım, bu mektubu bacadan attım, tuttuysa ulak cesur çocuk.',
kac:'Yeter! İp hazır, at lazım. Beni kaçır, yoksa ben seni kaçırırım, daha gürültülü olur. Canım, bu iş bitecek!'}
};
/* istenen başkasına verildi: son mektup; [yumuşak huy, sert huy] */
window.AK_SON=['Bu son mektubum. Beni {talip} ile evlendirdiler. Kimseye kızma, bana da. Bekledim. Senden kalanı bir kutuya koydum, kutuyu da kimsenin bilmediği bir yere.','Artık başkasının evindeyim. {talip} iyi biri sayılır, sen değilsin yalnız. Kapı çalınca hâlâ ayağa kalkıyorum. Buna da bir gün son veririm. Yazma bana.'];
/* mektup yakalandı: onun ertesi mektubu */
window.AK_YAK=['Mektubun bana gelmeden {buyuk} okudu. Yüksek sesle, sofrada. Ben başımı eğmedim ama ekmeğe de uzanamadım. Biraz yazma, sonra başka bir ulakla yaz.','Ulağını köprüde çevirmişler. Mektubun şimdi {buyuk} önünde, mührü kırık. Her satırın hesabını benden sordular. Sana hesap sormuyorum, yalnız dikkat et.','Bu sefer yakalandık. {buyuk} mektubunu gösterdi, “bu ne” dedi. “Mektup” dedim. İyi bir gün değildi. Güvendiğin bir ulak bul.'];
/* yeni sahneler: gönül 70+ (y yüz yüze, m mektup); biçim oyun_55_soz1.js'in başındadır */
(function(){var F=window.FL_SOZ;if(!F)return;var ek=function(k,x){F[k]=(F[k]||'')+'\n'+x;};
ek('sicak',String.raw`
# ak1 | 70 | İki kaşık | y b
> Hayatım, sana bir şey göstereceğim. Şu iki kaşığa bak. Aynı ağaçtan çıktı ikisi.
- Biri benim mi? | 4 | Biri senin. Sapına bir çentik attım, karışmasın diye. Karışsa da olur gerçi.
- Çorba nerede? | 3 | Aç kalmış canım benim! Önce kaşığı beğen, sonra çorba.
- Kaşık kaşıktır. | -2 | Öyle mi? Ben üç gece uğraştım o kaşıkla. Neyse, sen bilmiyordun.
> Bazen düşünüyorum, yaşlanınca nasıl olurduk diye. Sen huysuz olurdun, ben sana yine çorba koyardım.
- Ben huysuz olmam. | 3 | Olursun canım, şimdiden belli. Ama güzel huysuzlardan.
- O günü görmek istiyorum. | 5 | (Sustu, gözleri doldu, kepçeyi eline aldı, bıraktı.) Ben de. Çok istiyorum hayatım.
- O kadar uzağı düşünmem. | -1 | Ben düşünürüm, sen gelirsin. Böyle bölüşelim.
> Şimdi elini ver. Hayır, kaşık için değil. Ver işte.
- (Elini uzat.) | 5 | (İki elinin arasına aldı.) Isındı bak. Demek ki üşüyordun da söylemiyordun.
- Bırakma ama. | 5 | Kim bırakıyor? Ocak sönse bırakmam.
- Biri görür. | 0 | Görsün. Görsünler de bitsin bu iş.

# akm | 70 | Boş sandalye | m b
> Canım, bu akşam masada yerin boştu, ben de o sandalyeye kimseyi oturtmadım. Yeğenim oturmak istedi, “dolu” dedim. Çocuk altına bile baktı. Senin yerin dolu, sen yokken de.
- O sandalyeye ben de alıştım. Geliyorum. | 5 | “Geliyorum” yazmışsın. Sandalyeyi sildim, minder koydum. Yeğenim hâlâ altına bakıyor.
- Yeğenine söyle, bir gün anlatırım ona. | 4 | Söyledim. “Ne zaman” dedi. Ben de aynısını soruyorum hayatım.
- Oturtsaydın çocuğu. | -2 | Oturttum sonra. Haklısın belki. İçim almadı ama.
`);
ek('ketum',String.raw`
# ak1 | 70 | İki bardak | y b
~ Masada iki bardak var. Birini sana doğru itti.
> Eskiden bir bardak çıkarırdım. Bunu fark ettin mi canım?
- Ettim. İlk geldiğim gün birdi. | 5 | Birdi. Saymışsın. (Bardağın kenarına dokundu.) Ben de saymıştım.
- Şimdi ettim. | 3 | Şimdi de olur.
- Susamışsındır. | -1 | Değildim. Neyse. İç.
> İnsanlar beni soğuk sanır. Sen ne sandın?
- Derin sandım. | 5 | (Uzun baktı.) Kimse öyle dememişti. Yaz bunu bir yere. Ben yazdım, içime.
- Soğuk sandım, yanıldım. | 4 | Yanılman iyi oldu. Çoğu yanılmadan gitti.
- Hâlâ emin değilim. | -2 | Olursun. Ya da olmazsın. Buradayım.
> Bir şey söyleyeceğim. Uzun değil. Seninle susmak, başkasıyla konuşmaktan kolay.
- (Sus, yanında otur.) | 5 | (Omzu omzuna değdi. Çekmedi.) İşte. Bu.
- Ben de seninle konuşmayı seviyorum. | 3 | Konuşuyorum bak hayatım. Dört cümle oldu. Beş.
- Bir gün çok konuşacaksın. | 2 | Sen varsan, belki.

# akm | 70 | Bir satır | m b
> Hayatım. Bu gece rüzgâr var. Kapı kendi kendine açıldı, kalktım baktım. Sen değildin. Kapıyı kapatmadım yine de. Bu kadar.
- Bir gün o kapıyı ben açacağım. | 5 | Biliyorum. Menteşesini yağladım.
- Kapat, üşürsün. | 3 | Kapattım. Sen söyledin diye.
- Rüzgârdır, takılma. | -2 | Takıldım. Olur.
`);
ek('nazli',String.raw`
# ak1 | 70 | Ayna | y b
> Hayatım, otur karşıma. Sana bir soru soracağım, doğru cevabı bir tane. Ben mi daha güzelim, ay mı?
- Ay seni kıskanıyor. | 4 | Doğru! Ay kıskansın, onun kimsesi yok. Benim var.
- Ay uzakta, sen buradasın. | 5 | (Bir şey diyecekti, demedi.) Bu… bu hazırladığım cevap değildi. Daha güzeldi.
- Ay. | -4 | Çık dışarı! Dur, çıkma. Cevabını değiştir, sonra kal.
> Bak canım, ben herkese naz yaparım, sana daha çok yaparım. Sebebini biliyor musun?
- Gitmeyeceğimi bildiğin için. | 5 | (Sesi inceldi.) Bilmiyorum aslında. Her seferinde bir daha bakmak için yapıyorum. Gitmiyorsun.
- Çünkü sana yakışıyor. | 4 | Yakışıyor tabii! Ama asıl sebep o değil. Bir gün söylerim.
- Beni yormak için. | -2 | Yoruluyorsan otur. Ben ayakta naz yaparım.
> Bugün bana ne getirdin? Hiçbir şey mi? İyi. Kendini getirmişsin, onu alıyorum, geri vermem.
- Geri isteyen yok. | 5 | Hah! Şahit olan var mı? Yok mu? Olsun, ben şahidim hayatım.
- Bir dahaki sefere ipek getiririm. | 3 | İpek de getir, kendini de. İkisi ayrı hesap.
- Ben mal mıyım? | 1 | En değerlisisin canım. Fiyat sorana “satılık değil” diyorum.

# akm | 70 | Kırk düğme | m b
> Canım, bugün kırk düğme diktim, kırkında da seni düşündüm. Kırk birinciyi elime batırdım. Senin yüzünden kanadım yani, bunun hesabını soracağım. Mektupta değil, yüzüne.
- Hesabı ödemeye geliyorum. | 5 | Geliyorsan parmağımı da sar. Kendim sarabilirdim, sarmadım, seni bekledim.
- Kırk düğmeyi bir bir öperim. | 4 | Düğmeyi değil şapşalım! Neyse, düğmeden başla.
- Dikkat etseydin. | -3 | Dikkat etseydin mi? Mektubun kenarını yaktım. Az yaktım. Okunuyor.
`);
ek('sair',String.raw`
# ak1 | 70 | Boş sayfa | y b
> Canım, defterimin son sayfasını boş bıraktım. Sence oraya ne yazmalıyım?
- Hiçbir şey. Boş kalsın, bitmesin. | 5 | (Defteri kapattı, göğsüne bastırdı.) İşte bu yüzden sen hayatım. Tam da bu yüzden.
- Adımı yaz. | 4 | Adın ilk sayfada zaten. Son sayfa ondan boş, sığmadın.
- Alışveriş listesi yaz. | -1 | Üç limon, bir ekmek, bir kırık kalp. Tamam, yazdım.
> Bir insanı sevince dünya küçülür derler. Bende büyüdü. Her yolun sonunda sen olabilirsin artık.
- Her yolun sonunda sana dönüyorum. | 5 | O zaman yolları affettim. Hepsini, tek tek.
- Haritaya bakmak lazım. | 2 | Baktım. Senin olduğun yerde küçük bir leke var, parmağımla sildim, gitmedi.
- Dünya aynı dünya. | -2 | Sen öyle san. Ben gördüm, değişti.
> Bana bir şey söyle. Süslü olmasın. Süsü ben yaparım.
- Seni seviyorum. | 6 | (Kalemi bıraktı.) Buna süs yapılmaz hayatım. Buna yalnız susulur.
- Buradayım. | 5 | Tek kelime. Bin mısradan ağır. Kal öyle.
- Acıktım. | 1 | (Kahkaha attı.) Samimi oldu bari. Gel, sofraya.

# akm | 70 | Mum | m b
> Hayatım, bir mum yaktım, sönene kadar sana yazacağım dedim. Mum bitti, söz bitmedi. Karanlıkta yazıyorum şimdi, harflerin birbirine değmesi ondan. Değsinler. Bizim yerimize.
- Harflerin değdiği yeri öptüm. | 5 | Öyle bir cümle yazmışsın ki kâğıdı katlayamadım. Açık duruyor masada, herkes okusun.
- Bir mum daha yak. Ben de yakıyorum. | 5 | Yaktım. Aynı anda iki mum, iki şehirde. Bunun adı ne bilmiyorum, ama uzaklık değil.
- Gözün bozulur. | -1 | Bozulsun. Seni görecek kadar kalsın yeter.
`);
ek('hazir',String.raw`
# ak1 | 70 | Yarışma | y b
> Hayatım, yarışma yapıyoruz. Kim daha çok özledi? Ben başlıyorum: bütün hafta kaşığı ters tuttum.
- Ben atımı sana benzettim. | 4 | Atını mı? (Güldü, sonra durdu.) Güzel at mı bari? Güzelse sayarım.
- Kimseyle gülmedim. | 5 | Hile bu! Komik değil, güzel. Güzel cevap yasaktı. Kazandın, al.
- Ben özlemedim. | -2 | Kulağın kızardı. Yalan söyleyince hep kızarıyor canım.
> Bak, ben her şeye şaka yaparım. Cenazeye, vergiye, kendime. Sana yapamadığım gün anladım.
- Neyi anladın? | 5 | Bunu soracağını biliyordum. Cevabı da hazırladım, şimdi unuttum. (Elini tuttu.) Bunu anladım.
- Bana da yap, alınmam. | 3 | Yapıyorum zaten canım. Ama arkasından bakınca içim sızlıyor. O yeni.
- Demek bir işe yaradım. | 3 | Bir mi? En az iki. İkincisi rafa uzanmak.
> Son soru. Ciddi. Yarın dünya bitse bugün ne yapardın?
- Buraya gelirdim. | 6 | (Bir süre şaka aradı, bulamadı.) Ben de seni çağırırdım. Bak, dünya bitmeden denk geldik hayatım.
- Borçlarımı ödemezdim. | 3 | İşte benim insanım! Ben de tabakları yıkamazdım.
- Uyurdum. | 0 | Horlarsan kıyameti kaçırırız. Yanında otururum, dürterim.

# akm | 70 | Dökülen mürekkep | m b
> Canım, bu üçüncü mektup. İlkini kedi yedi, ikincisini komik buldum yolladım sandım, cebimden çıktı. Üçüncüsünde yalnız şunu yazıyorum: kedi bile seni özledi. Ben kediden fazla.
- Kediye selam, sana iki selam. | 4 | Kedi selamını aldı, masadan bardağı itti. Ben almadım daha, elden alacağım.
- Ne kadar fazla? | 5 | Kedi günde bir kapıya bakıyor. Ben kapının önünde yaşıyorum hayatım. Hesap et.
- Kediyi beslemişsindir umarım. | -1 | Kediyi sordun, beni sormadın. Kedi kazandı. Tebrikler kediye.
`);
ek('utangac',String.raw`
# ak1 | 70 | Yüksek sesle canım | y b
> Bugün sana bir şey söyleyeceğim. Çalıştım. Aynaya karşı. (Derin bir nefes aldı.) Canım.
- Canım. | 6 | (İki eliyle yüzünü kapattı, parmaklarının arasından baktı.) Bir daha söyler misin?
- Aynada daha mı kolaydı? | 4 | Aynadaki gülmüyordu. Sen gülüyorsun. Seninki daha güzel.
- Efendim? | 0 | Duymadın mı? Bir daha söyleyemem ki… Söylerim. Canım.
> Eskiden biri bana bakınca başka yere bakardım. Şimdi sen bakmayınca bakıyorum. Tuhaf mı bu?
- Hiç değil. Bak. | 5 | (Baktı. Gözlerini kaçırmadı bu sefer.) On saydım. On, hayatım. Rekorum.
- Ben de sana gizlice bakıyorum. | 5 | Biliyorum… Hissediyorum. Kulağım yanıyor o zaman.
- Biraz tuhaf. | -3 | Öyle mi… Peki. (Yere baktı.) Yer de güzelmiş.
> Elini tutsam, terler benimki. Bunu bil de öyle tut.
- (Elini tut.) | 6 | Terlemedi. Ya da ikimiz de terledik. Olsun canım.
- Benimki de nasırlı. | 5 | Nasırlarını biliyorum. Üç tane var. Saydım, sen konuşurken.
- Sonra tutarız. | -2 | Olur. Sonra. (Elini kucağına aldı, kendi elini tuttu.)

# akm | 70 | Üç kelime | m b
> Hayatım, bu mektupta üç kelime var, gerisini ona cesaret toplamak için yazıyorum. Hava güzel. Kuzenim iyi. Ekmek taze. Bu kadar yeter mi? Yetmedi. Biraz daha: çiçek açtı. Tamam. Seni seviyorum. Mühürledim, geri alamam.
- Geri alma. Ben de seni seviyorum. | 6 | Bunu okuyunca oturdum. Ayaktaydım çünkü. Sonra yine okudum. Yine oturdum.
- Ekmek de sevindi mi? | 2 | Güldüm. Sonra utandım. Sonra yine güldüm. Üç kelimeyi okudun ama değil mi?
- Hava burada da güzel. | -3 | Havayı yazmışsın. Yalnız havayı. Anladım.
`);
ek('magrur',String.raw`
# ak1 | 70 | Eldivensiz | y b
~ Eldivenlerini çıkarıp masaya bıraktı. Bunu kimsenin yanında yapmaz.
> Hayatım, bana kimse “hayır” demez. Sen kaç kere dedin, saydım. Yedi.
- Sekizinciyi ister misin? | 4 | (Dudağının kenarı kıpırdadı.) Dene. Hoşuma gitmeye başladı, bu da canımı sıkıyor.
- Hepsinde haklıydım. | 3 | Beşinde haklıydın. İkisini bağışladım. Kimseyi bağışlamam ben.
- Özür dilerim. | 0 | Dileme. O yedi “hayır” yüzünden buradasın.
> İnsanlar adımı sever, soframı sever. Bir gün bunlar gitse, kim kalır diye düşündüm canım.
- Ben kalırım. | 6 | (Uzun sustu.) Bunu çok kişi söyledi. İlk defa inandım. Pişman etme.
- Adın da güzel ama sen daha güzelsin. | 4 | Saray lafı. Ama gözlerin saray gibi bakmıyor, onu kabul ediyorum.
- Kimse kalmaz, dünya böyle. | -3 | Dürüst. Ve yanlış. Yanlış olmasını istiyorum en azından.
> Şimdi bir şey yapacağım, bir daha anmayacaksın. (Başını omzuna koydu.)
- (Hiç kıpırdama.) | 6 | (Bir süre sonra, alçak sesle.) Buraya kadar çok yol geldim. Senin haberin yok.
- Kim bu, tanıyamadım. | 3 | Sus. Bozma. Bir dakika daha hayatım, sonra yine benim.
- Biri gelirse? | 1 | Gelsin. Kapıda beklesin. Bekletmeyi iyi bilirim.

# akm | 70 | Mühürsüz söz | m b
> Canım, bu mektubu kâtibe yazdırmadım, elim mürekkep oldu. İlk defa. Bir şeyi kendi elimle yapmanın nasıl olduğunu unutmuşum. Seni özlemek de öyleymiş, kimseye yaptıramıyorum.
- Mürekkepli elinden öperim. | 5 | Yıkamadım. Bir gün boyunca yıkamadım. Bunu kimseye söyleme.
- Ben de bunu kendim yazıyorum. | 4 | Belli. İmla yanlışların var. Düzeltmedim, olduğu gibi sakladım.
- Kâtip boş kalmasın. | -2 | Kâtibe izin verdim, sana vermiyorum. Bir daha yaz, düzgün yaz.
`);
ek('asi',String.raw`
# ak1 | 70 | Dam | y b
> Canım, gel dama çıkalım. Düşersen tutarım. Ben düşersem sen tutarsın. Düşmezsek de otururuz.
- Önce sen çık, arkandan bakayım. | 4 | (Güldü.) Bak bak, çok şey öğrenirsin. Hadi, üçüncü kiremit oynuyor.
- Düşsek de birlikte düşelim. | 5 | Dur… (Gerçekten durdu.) Böyle şeyler söyleme, ayağım kayıyor hayatım.
- Kapıdan girsek? | -2 | Kapı herkes için. Dam bizim. Neyse, sen kapıdan gir, ben yukarıdan bakarım.
> Buradan şehrin hepsi görünür. Hep gitmek isterdim. Şimdi bakıyorum, gidecek yer seninle güzel geliyor. Kızıyorum buna.
- Neden kızıyorsun? | 4 | Çünkü ben kimseye muhtaç değildim! Hâlâ değilim. Sadece… sen yoksan tadı yok. Oldu mu?
- Gidelim o zaman, beraber. | 6 | Ciddi misin? (Elini yakaladı, sıktı.) Ciddisin. Canım be.
- Sakinleşirsin. | -3 | Bana sakinleş diyenin sonunu biliyor musun? Damda kaldı.
> Şimdi sana bir şey diyeceğim, güldün mü iterim. Ben seni seviyorum be.
- Ben de seni seviyorum be. | 6 | (Bir an baktı, sonra kahkahası bütün mahalleye yayıldı.) Duydunuz mu! Duydunuz mu hepiniz!
- (Gülme. Sarıl.) | 6 | (Sıkı sarıldı, nefesi kesilecek kadar.) İtmeyeceğim. Bu sefer itmeyeceğim.
- (Gül.) | 1 | (İtti. Sonra kolundan tuttu, geri çekti.) İtersem tutarım da, demiştim.

# akm | 70 | Kapıya kazınan ad | m b
> Hayatım, bugün kapıya adını kazıdım. Bıçakla. Büyükler “kapı kaç para” dedi. “Ad kaç para” dedim ben de. Cevap veremediler. Yarısı silinirse gel, kalanını sen kazı.
- Yanına da seninkini kazıyacağım. | 5 | Yer bıraktım. Sağ tarafı. Bıçağını bile, kapı meşe.
- Kapının parasını ben öderim. | 3 | Ödeme! Borç kalsın. Borcu olan geri gelir.
- Kapıya yazık. | -3 | Yazık. Kapıya. (Bir satır karalanmış, altında yırtık var.) Peki.
`);
})();
