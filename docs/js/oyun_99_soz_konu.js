/* LORDLA KONUYU SEN AÇ: sözler (kuralı oyun_99_konu.js'te; Ömer, 31 Aralık).
   @ağız konu            ağız: sert, hesap, bilge, sen ya da R (hükümdarın ailesi, herkes için ortak) · konu: savas, vergi, komsu, aile, ben
   # ad | ilişki          bir kez çıkan sahne; o ilişkiye gelince açılır
   # ad | ?iz             yalnız o iz bırakılmışsa, en az 5 gün sonra çıkar
   # ad | =hâl            tükenmeyen kısa söz; hâl: harp, sulh, pahali, ucuz, dost, soguk, kalaba, tenha, hep
   Üçüncü alan evli: din adamına ve meclise söylenmez.
   > lordun sözü  (A ¦¦ B: aranız soğuksa A, ilişki 30 ve üstüyse B)
   - cevap | puan | karşılığı | iz=ad ya da is=mektup / is=haydut
   {k} komşu lord, {ks} şehri, {d} düşman devlet, {ben} oyuncu. Ek: {k:in} {k:ye} {k:yi} {k:den} {ks:de} …
   “lord”, dine ya da kültüre bağlı söz (kahve, kilise, paşa) kullanılmaz: aynı söz Moskova'da da Roma'da da söylenir. Gerçek kişiye olay, akraba, suç uydurulmaz. */
window.KONU_HAT={yalan:{
 sert:'Önce şunu söyleyeyim: geçen gelişinde bana yalan söyledin. Bir daha söylersen bu odada söylediğin son söz olur.',
 hesap:'Son anlattığını araştırttım. Tutmadı. O yanlışı senin hesabına yazdım, haberin olsun.',
 bilge:'Geçen sefer söylediğin doğru değildi. Neden söylediğini soracak değilim. Sen kendine sor.',
 sen:'Geçen gün bana ne güzel uydurmuştun! İnandım da. Bir hafta. Sonra soruşturdum, ayıp ettin.'}};
window.KONU_SOZ=`
@sert savas
# a | 0
> Savaş mı soruyorsun? Buraya gelen herkes haritaya bakar. Sen önce ayakkabılara bak. Yarısının tabanı yok.
- Kaç çift eksik? | 4 | Dört yüz. Bunu soran ilk kişisin. Ötekiler kaç topum olduğunu sordu.
- Cesur asker yalınayak da yürür. | -3 | Yürür. Üç gün. Dördüncü gün onu sırtında taşırsın.
- Ganimetten alırlar. | 1 | Ölünün ayakkabısı dar gelir. Denedim.
# b | 15
> Üç tepeye üç gözcü koydum. İkisi her gün “düşman yok” diye haber yolluyor. Üçüncüsü susuyor. Hangisine güvenirdin?
- Susana birini yollarım, hemen. | 4 | Yolladım. Uyuyormuş. Şimdi en iyi gözcüm o, çünkü bir daha uyuyamıyor.
- Her gün yazana. | 0 | Ben de öyle sandım. Meğer yedi günlük kâğıdı bir oturuşta yazmışlar.
- Hiçbirine. Kendim çıkarım. | 2 | Bir tepeye çıkarsın. Öteki ikisi? Komutanın iki gözü var, üç tepesi.
# c | 40
> Sana bir şey göstereceğim, dışarıda söyleme. Kuzey duvarında bir çatlak var. Taş ustası “kışı çıkarır” dedi. Sesi titredi derken.
- Gece kapatın, gündüz kimse görmesin. | 4 | Taş bu gece gelir. Sen de görmedin.
- Duvarın önüne asker dizin, kimse sormaz. | 3 | Hm. Çatlağı kalkanla kapatmak. Bir ay idare eder.
- Bunu bana söylememeliydiniz. | 1 | Belki. Duyulursa kimden çıktığını bileceğim, o da bir işe yarar.
# h1 | =harp
> {d} ile işimiz bitmedi. Biri bana “barış yakın” derse, atının hazır olup olmadığına bakıyorum.
- Benim atım hazır. | 1 | Gördüm. Eyer kayışını değiştir, incelmiş.
- Yollar ne durumda? | 1 | Gündüz bizim, gece kimin olduğu belli değil. Gündüz git.
# h2 | =sulh
> Bu ara sınır sessiz. Sessizliği sevmem. Kılıçları yağlatıyorum, elleri boş durmasın.
- Dinlensinler biraz. | 0 | Dinlenen asker kumar oynar, kumar oynayan kavga eder. Yağlasınlar.
- Sessizlik de iyidir. | 1 | Öyle derler. Bana bir de alışmayı öğretseler.
@sert vergi
# a | 0
> Vergi mi? Ne varmış vergide? ¦¦ Vergiden mi? Söyle, sen boşuna laf açmazsın.
- Köprüde iki kere aldılar. Biri köprüye, öteki neye? | 3 | İki kere mi? Bana bir kere yazılıyor. ... O memurun adını istiyorum. Sessizce. | iz=kopru
- Halk ağır diyor. | 1 | Halk yağmura da ağır der. Ama kaç kişi dedi, onu bilmek isterim.
- Az alıyorsunuz bence. | -2 | Seni köylülerin yanına yollayayım, bunu onlara söyle. Dönebilirsen konuşuruz.
# b | 15
> Geçen kış bir köy vergisini odunla ödedi. Yaş odun. Bütün salon duman oldu. Ne yaptım sence?
- Kabul ettiniz. | 4 | Ettim. Öksüre öksüre. Baharda kurusunu getirdiler, istemeden.
- Geri yolladınız. | 0 | Yolu bilen onu demez. O odunu sırtlarında getirmişlerdi.
- Köyü yaktınız mı? | -3 | Beni ne sanıyorsun? Yakılmış köy vergi vermez. Hem de yakılmış köydür.
# c | 40
> Bu yıl askerin parasına yüz elli kişilik açık var. Ya vergiyi artıracağım ya yüz elli adamı eve yollayacağım. Kimse bana ne yapmam gerektiğini söylemiyor, yüzüme bakıyorlar.
- Evi yakın olanları hasada yollayın, sonra geri alın. | 4 | Maaş yok, buğday var, adam elde. ... Bunu neden benim adamlarım söylemedi?
- Vergiyi artırın, bir yıllığına deyin. | -1 | Benden önceki de öyle demiş. O bir yıl yirmi altı yıldır sürüyor.
- Kendi sofranızdan kısın. | 3 | Zaten çorba içiyorum. (Durdu.) Atları kısarım. İki tanesi hiç binilmiyor.
# d | ?kopru
> Köprüdeki memur. Adını öğrenecektin.
- Öğrendim. Beş çocuğu var, size kendi gelsin. | 4 | Beş çocuk. ... Gelsin. Parayı geri versin, işi kalsın. Bu odadan çıkarsa ikinizi de tanımıyorum.
- Kimse konuşmadı. | 0 | Konuşmazlar. Yarın köprüden tüccar kılığında kendim geçerim.
- Yanılmışım, öyle biri yok. | -3 | Var. Dün buldum. Sana bunun için ne verdi? | iz=yalan
# h1 | =pahali
> Buğday pahalı. Bu yıl vergiyi buğdaydan değil, paradan isteyeceğim. Kâtip somurttu.
- Köylü rahatlar. | 1 | Rahatlasın. Aç köylü ekmez, ekmeyen köylüden vergi çıkmaz.
- Kâtip haklı olabilir. | 0 | Kâtip her zaman haklı. Bu yüzden onu asker yapmadım.
# h2 | =ucuz
> Ambar dolu, buğday ucuz. Fareler benden mutlu. Kedi aldırdım, o da vergi memuru gibi, yalnız kendi payına bakıyor.
- Fazlasını kışa saklayın. | 1 | Saklıyorum. Kapısında iki adam, bir kedi.
- Satın gitsin. | 0 | Ucuza satıp pahalıya alırım sonra. O tuzağa bir kere düştüm.
@sert komsu
# a | 0
> {k} mı? {ks} iyi şehirdir. Sahibi hakkında bir şey demedim, dikkat et.
- Dikkat ettim. | 3 | Güzel. Kulağın var. Dilin de öyleyse uzun yaşarsın.
- Aranızda bir şey mi var? | 1 | Bir dere var. Yazın kuruyor, kavga da o zaman çıkıyor.
- O da sizin için iyi şey söylemiyor. | -3 | Bunu bana taşıyan, benimkini de ona taşır. Kapı orada. | iz=yalan
# b | 15
> {ks} tarafına bir sınır taşı dikmiştik. Her bahar yirmi adım bana doğru yürüyor. Taş yürür mü?
- Siz de gece geri yürütün. | 3 | İki yıldır yürütüyorum. Taşın altı cilalandı.
- Yanına bir ağaç dikin. Ağaç yürümez. | 4 | (Uzun baktı.) Bir ceviz. Elli yıl da yaşar. Bahçıvanı çağırın!
- Yirmi adım için savaş çıkmaz. | 1 | Çıkmaz. Yirmi birinci adımda çıkar. O yüzden sayıyorum.
# c | 40
> {k:ye} bir mektup yazmam gerek. Ben yazınca emir gibi oluyor. Üç kere yazdım, üçünü de yırttım.
- Yalnız olanı yazın, isteğinizi değil. Ben götürürüm. | 4 | “Dere kurudu, iki taraf da susuz.” Bu kadar mı? ... Bu kadar. Al, mühürledim. | is=mektup
- Kâtibinize yazdırın. | 1 | Kâtip yazınca güzel oluyor. {k} benim yazmadığımı hemen anlar.
- Yazmayın, üstüne yürüyün. | -2 | Dere için mi? Suyu kanla doldurmaya değmez.
# h1 | =dost
> {k} seni iyi anıyormuş. Ona ne verdin bilmem, bana da vermeye kalkma. Verirsen alırım.
- Yalnız sözümü tuttum. | 1 | O pahalı bir armağan. Herkeste yok.
- Sizi de anarım orada. | 0 | Anma. Adım kendi gitsin oraya.
# h2 | =soguk
> {ks} yolunda adını iyi anmıyorlar. Ne yaptın da {k} surat asıyor?
- Aramız düzelir. | 0 | Düzelmezse de haber ver. O yolda sana adam veremem.
- Hak etmişimdir. | 1 | Bunu söyleyebiliyorsan yarısı düzelmiş demektir.
@sert aile
# a | 0
> Aile mi? Ben buraya askerlik konuşmaya otururum. ¦¦ Aile. ... Kapıyı kapat, öyle sor.
- Affedersiniz, haddimi aştım. | 2 | Aştın. Ama geri dönmesini biliyorsun.
- Her askerin bir evi vardır. | 4 | ... Var. Kapısının gıcırdadığını buradan bilirim.
- Yoksa kavgalı mısınız? | -2 | Sen benim kâtibim misin, ablam mısın? İkisi de böyle sorar.
# b | 15
> Babam bana hiç “aferin” demedi. Ölürken elimi tuttu, “kılıcı ters takmışsın” dedi. Son sözü bu.
- Doğru takılsın istemiş. Size bir şey olmasın diye. | 4 | ... Kırk yaşımı geçtim, bunu böyle düşünmedim. Dur. Bir dakika konuşma.
- Ters miydi gerçekten? | 3 | Tersti. (Güldü, sonra gülmedi.) Hâlâ takarken bakarım.
- Zor adammış. | 1 | Zordu. Bana da öyle diyorlar.
# c | 40
> Kardeşim on yıldır yazmıyor. Geçen ay bir paket yolladı. İçinden çocukken paylaştığımız tahta at çıktı. Mektup yok. Ne demek bu?
- Sıra sizde demek. | 4 | On yıl boyunca bunu mu bekledi? Ben de onu bekledim. İki inatçı eşek, bir at.
- Hasta olabilir, hemen gidin. | 3 | ... Atımı hazırlasınlar. Yok, sen kal. Yok, sen de git. Bugün konuşma bitti.
- Atı geri istemiyordur belki. | 1 | Belki. O atın kuyruğunu ben kırmıştım.
# h1 | =hep
> Evden haber geldi, herkes sağmış. İki satır. Askerin raporu gibi yazıyorlar, benden öğrendiler.
- Üçüncü satırı siz yazın. | 1 | Ne yazayım? ... “Ben de sağım.” Olur bu.
- Sağlık en iyisi. | 0 | En iyisi. Ama insan üçüncü satırı arıyor.
@sert ben
# a | 0
> Senin hakkında ne düşündüğümü mü soruyorsun? Çok erken. Atın düzgün bakılmış. Şimdilik bildiğim bu.
- Bu da bir şey. | 3 | Çok şey. Atına kötü bakan adamına da kötü bakar.
- Zamanla öğrenirsiniz. | 1 | Zaman sende var mı, onu da öğreniriz.
- Herkes iyi konuşuyor hakkımda. | -2 | Herkes kim? Bana üç isim ver. ... Ben de öyle düşünmüştüm.
# b | 15
> Muhafızlarım seninle iddiaya girmiş. “Bir daha gelmez” diyen iki kişi var. Her gelişinde bana para kazandırıyorsun.
- Payımı isterim. | 4 | (Bir akçe attı.) Al. Bunu hak ettin. Bir dahakine geç kal, oran yükselsin.
- Kim gelmez dedi? | 1 | Söylemem. Kapıdan çıkarken kim yere bakıyorsa odur.
- Beni kumara mı koydunuz? | -1 | Seni değil, sözünü. Sözün bugüne kadar kaybettirmedi.
# c | 40
> Bir gün düşman olursak ne olur, hiç düşündün mü? Ben düşünürüm. Dostlarım için daha çok düşünürüm.
- Kapıya gelir, önce size söylerim. | 4 | Ben de öyle yaparım. Anlaştık o zaman. Bu, dostluktan sağlam oldu.
- Öyle bir gün gelmez. | 1 | Gelmez diyenlerin taşlarını ben diktirdim. Yine de duymak iyi.
- Surlarınızı biliyorum artık. | 2 | (Durdu, sonra kahkaha attı.) Ben de senin nerede uyuduğunu! Ödeştik.
# h1 | =kalaba
> Yanında epey kılıç var. Kapıdan içeri hepsini sokma. Yarısı fazla, öteki yarısı aç görünüyor.
- Dışarıda beklerler. | 1 | Beklesinler. Aşçıya söyledim, kazanı büyüttü.
- Doyuramıyorum hepsini. | 1 | O zaman azalt. Aç yüz kişi, tok otuzdan zayıftır.
# h2 | =tenha
> Bu kadar az adamla mı geziyorsun? Ya çok cesursun ya da kimse seninle gelmiyor.
- İkisi de biraz doğru. | 1 | Dürüst. Birincisini azalt, ikincisi düzelir.
- Az olsun, iyi olsun. | 0 | İyi olan da uyur. O zaman kim nöbet tutuyor?
@hesap savas
# a | 0
> Savaş mı? Bir günü bana dokuz yüz akçe. Bir barış günü iki yüz. Aradaki farkı kim ödüyor, bil bakalım.
- Pazardaki kadın. | 4 | (Kalemi bıraktı.) Çoğu “düşman” der. Doğrusu bu. Ekmeğe bir akçe biner, o öder.
- Yenilen taraf. | 1 | Kâğıt üstünde. Yenilenin parası olsaydı yenilmezdi.
- Kahramanlık parayla ölçülmez. | -2 | Ölçülür. Kahraman yemeği iki kap, cenazesi yirmi akçe.
# b | 15
> Bana savaş satmaya gelen üç kişi oldu bu ay. Biri kılıç satıyor, biri at. Üçüncüsü hiçbir şey satmıyordu. En çok ondan korktum.
- Ne istediğini söylemeyenin fiyatı yüksektir. | 4 | Tam bunu yazdım, bak, kenara. Senin yazın daha düzgün cümle kuruyor.
- Belki dosttur. | 0 | Dost da bir şey ister, ama utanarak ister. Bu utanmadı.
- Atçıyla konuşurum ben. | 2 | Konuş. Üç dişi eksik bir kısrağı genç diye satıyor. Dişine bak.
# c | 40
> Sana iki rakam göstereyim. Bu, askerlerime söylediğim ambar. Bu da gerçeği. Arada kırk gün var. Başka kimse görmedi.
- Kırk günü bugünden kısarak kapatın, azar azar. | 4 | Ekmeği bir parmak küçültsem fark etmezler. ... Bir hafta fark etmezler. Sonra ben de küçüğünden yerim.
- Söyleyin onlara. | 1 | Aç olduğunu bilen asker, aç olandan önce kaçar. Hesapladım.
- Komşudan borç alın. | 3 | {k:den} mi? Faizi buğday değil, minnet olur. Yine de yedekte dursun.
# h1 | =harp
> {d} ile sürdükçe demir pahalı, tuz pahalı, adam ucuz. Bu üçünden sonuncusunu hiç sevmem.
- Tuz ne kadar oldu? | 1 | Sorma, sofrada saklıyorum artık. Misafire bir çimdik.
- Barış ne zaman kâr eder? | 1 | İki tarafın da kasası aynı gün boşalınca. Bizimki dayanıyor, maalesef.
# h2 | =sulh
> Barış iyi gidiyor. Kasa doluyor. Kasa dolunca da biri gelip savaş çıkarmak istiyor. Tanıdık bir döngü.
- Kasayı dolu göstermeyin. | 1 | Kapağını eskittirdim. Üstüne de borç defterini koydum.
- Askeri azaltın o zaman. | 0 | Her barışta azaltırım, her savaşta iki katına alırım. Bu yıl azaltmıyorum, deneme olarak.
@hesap vergi
# a | 0
> Sonunda sevdiğim bir konu. Kaç vergi sayabilirsin? Ben on dokuz tane biliyorum. ¦¦ Vergi! Otur, otur. Kimse benimle bunu konuşmuyor.
- Yirminci hangisi olurdu? | 4 | (Gözleri parladı.) Gürültü. Komşumun horozu için düşündüm. Ne yazık ki horozun parası yok.
- On dokuzu da halka yük. | 1 | On ikisi. Yedisini kimse toplamıyor, deftere bakınca güzel duruyor.
- Vergi sıkıcı iştir. | -2 | Köprü de sıkıcıdır, yıkılana kadar.
# b | 15
> Bir terzi geldi. “Vergimi iki yıl peşin vereyim, yarısını indir” dedi. Kabul ettim. Kim kazandı?
- Siz. Para bugün elinizde. | 2 | Ben de öyle düşündüm. Ertesi hafta dükkânı satıp gitti. İki yılı olan adam böyle yapar mı?
- Terzi. Bir şey biliyormuş. | 4 | Biliyormuş. Sokağına tabakhane açılacağını. Bana da söylemedi. Şimdi onu arıyorum, işe almak için.
- İkiniz de. | 1 | Öyle bir hesap yok. Olsa ben bulurdum.
# c | 40
> Defterimde bir hata var. Dört yıldır bir dul kadından fazla almışız. Yüz kırk akçe. Kadın hiç sesini çıkarmamış. Kâtip “kapatalım” diyor.
- Götürüp eline verin, faiziyle. | 4 | Yüz seksen iki eder. Hesapladım bile. ... Ben gideceğim, kâtip değil. Kapıyı nasıl çalmalı böyle bir durumda?
- Bundan sonra almayın, yeter. | 1 | Defter öyle kapanır. İçimdeki kapanmaz, denedim dün gece.
- Kapatın gitsin, kimse bilmiyor. | -3 | Sen biliyorsun. Ben biliyorum. İki kişi, kimse değildir demek?
# h1 | =pahali
> Buğday şu an pahalı. Alma. Satacaksan sat. Bunu sana bedava söyledim, alışma.
- Ne kadar sürer? | 1 | Yeni kervan gelene kadar. Kervancıya da sordum, “yoldayım” dedi. Yolda olduğunu ben de biliyorum.
- Teşekkür ederim. | 1 | Teşekkürü deftere yazamıyorum. Yine de sağ ol.
# h2 | =ucuz
> Buğday bugün normalinde. Böyle günlerde vergi konuşulur, çünkü kimsenin aklına kavga gelmez.
- O hâlde bir indirim? | 0 | Bak, aklına geldi işte.
- İyi gün seçmişsiniz. | 1 | Gün seçmek vergiden önce gelir. Yağmurlu günde hiç toplamam.
@hesap komsu
# a | 0
> {k}. {ks}. Yılda bana dört yüz akçelik iş getirir, üç yüz akçelik dert. Yüz akçe kârdayım, o yüzden dostuz.
- Derdi azaltırsak kâr artar. | 3 | İşte bu cümleyi divanda kursalar uyumam. Hangi dertten başlarsın?
- Dostluk böyle ölçülmez. | 0 | Nasıl ölçülür? Hayır, gerçekten soruyorum. Birimi nedir?
- Ben derdi büyütebilirim. | -2 | Neden bunu bana söylüyorsun? Şimdi seni de dert sütununa yazmam gerekiyor.
# b | 15
> {ks} pazarında bizim kumaşı “yabancı” diye iki kat fiyata satıyorlar. Bizim pazarda da onlarınkini. İkisi de aynı köyde dokunuyor.
- O köyden doğrudan alın. | 3 | Aldım. Kimse satın almadı. “Bu yerli” dediler. İnsanlar yolu satın alıyor.
- Kumaşı bir kere dolaştırıp geri getirin. | 4 | (Hiç gülmeden yazdı.) Yol masrafı üç, kâr dokuz. Seninle neden ortak değiliz?
- Halkı kandırmak bu. | 1 | Halk memnun, kumaş da iyi. Ama gece bunu ben de düşündüm, saklamam.
# c | 40
> {k:ye} bir teklif yollayacağım: gümrüğü ikimiz de yarıya indirelim. Önce o indirirse ben kazanırım, önce ben indirirsem o. Bu mektubu kim götürse?
- Ben. Aynı gün, aynı saat indirin. | 4 | Aynı saat. İki kâtip, iki mühür, tek gün. ... Yazdım. Götür bunu, yolda kimseye rakam söyleme. | is=mektup
- Önce o indirsin diye bekleyin. | 1 | Beş yıldır bekliyoruz. Onun da bir danışmanı var, senin gibi konuşuyor.
- İndirmeyin, daha çok kazanırsınız. | 0 | Bu yıl evet. Seneye kervan başka yoldan geçer. İki yılı birden saymak lazım.
# h1 | =dost
> {k} ile aran iyiymiş. Bunun bir değeri var. Satmanı değil, bozmamanı isterim.
- Bozmaya niyetim yok. | 1 | İyi. Bozulan ilişkinin tamiri üç katı tutuyor.
- Size de faydası olsun. | 1 | Olur. Kervanım {ks:de} iki saat az bekler belki.
# h2 | =soguk
> {k} senden hoşlanmıyormuş. Seninle konuşmak bana {ks:de} biraz pahalıya geliyor, bil diye söylüyorum.
- Fark ne kadarsa öderim. | 1 | Bu sefer benden olsun. Ama güzel cevaptı.
- O hâlde neden konuşuyorsunuz? | 0 | Çünkü seninki uzun vadeli. Umarım.
@hesap aile
# a | 0
> Aile sorusu. Masraf kaleminde değil, o yüzden kimse sormaz. ¦¦ Ailem mi? İyi ki sordun, bugün kimse sormadı.
- Özlüyor musunuz? | 4 | (Kalemi iki kere hokkaya batırdı, yazmadı.) Akşam altı ile yedi arası. Öteki saatlerde işim var.
- Masraflı mıdır? | 2 | Annem bana “sen bana dokuz koyuna mal oldun” derdi. Hâlâ öderim, içimden.
- Bir akrabam iş arıyor da. | -2 | Ha. Sorunun fiyatı buymuş. Hayır.
# b | 15
> Babam öldüğünde sandığından borç senetleri çıktı. Kimden biliyor musun? Kendinden. Kendine borç vermiş, geri ödemiş, faizini yazmış.
- Size hesabı böyle öğretmiş. | 3 | Öğretmiş. Son senet ödenmemiş, on iki akçe. Onu ben ödedim. Kime ödediğimi bilmiyorum.
- Ne için borç almış? | 4 | Kâğıtta yazıyordu. “Oğlana tahta kılıç.” ... O oğlan benim. Kılıcı hatırlıyorum.
- Tuhaf adammış. | 0 | Tuhaftı. Sen beni tuhaf bulmuyorsan bu iyi bir haber.
# c | 40
> Ablam bana her yıl aynı gün bir elma yollar. Bir tane. Yolu elmadan pahalı. Bunun hesabını yapamadım.
- Yapmayın o hesabı. | 4 | ... Evet. Defterimde boş bir satır var, onun için. İlk defa birine söylüyorum.
- Siz de ona bir tane yollayın. | 3 | Ne yollayayım? Bir tane ne yollanır? ... Kalem. O hep benim kalemlerimi çalardı.
- Elma çürümüyor mu? | 1 | Yarısı çürük gelir. Öteki yarısını yerim. Her yıl.
# h1 | =hep
> Evdekiler iyi. Üç mektup geldi, ikisinde para isteniyor. Üçüncüsünü sona sakladım.
- Üçüncüsünde ne var? | 1 | Açmadım. İyi haber açılınca harcanmış oluyor.
- Parayı yolladınız mı? | 0 | Yarısını. Öbür yarısını da yarın istemeden yollayacağım, şaşırsınlar.
@hesap ben
# a | 0
> Seni henüz bir sütuna yazamadım. Tüccar desen değil, asker desen o da tam değil. Boş sayfada adın duruyor.
- Boş kalsın, zamanla dolar. | 3 | Boş sayfa beni rahatsız eder. Ama merak da ettirir. Dolsun bakalım.
- Dost sütununa yazın. | 0 | Öyle bir sütunum yok. Açarsam ilk satır pahalıya patlar.
- Kâra yazın. | 2 | İddialı. Yıl sonunda bakar, gerekirse silerim.
# b | 15
> Dün senin için birine kefil oldum. Hayır, para değil, söz. Sözün defterde karşılığı yok, ondan uyuyamadım.
- Sizi mahcup etmem. | 2 | Bunu mahcup edenler de söyler. Ama sen göz teması kurdun, onlar yere bakar.
- Kime, ne dediniz? | 4 | “Geç kalırsa haber verir” dedim. Hepsi bu. En pahalı cümlem oldu.
- Keşke etmeseydiniz. | 1 | Ben de öyle dedim, sabaha karşı. Kahvaltıda geçti.
# c | 40
> Bana bir soru sor, cevabının ne kadar ettiğini düşünmeden cevaplayacağım. Bunu yılda bir kere yaparım.
- Hiç zararına yaptığınız bir iş oldu mu? | 4 | Bir at aldım, ihtiyar. Kasaba veriyorlardı. On bir yıldır yiyor, hiç binmedim. Adı Kâr.
- Bana güveniyor musunuz? | 3 | Evet. (Şaşırdı.) Evet. Bak, hesaplamadan çıktı.
- Kasada ne kadar var? | -1 | Ziyan ettin. Bir yıl beklersin artık.
# h1 | =kalaba
> Bu kadar adamı günde kaça besliyorsun? Söyleme, ben hesapladım, senin için üzüldüm.
- Kazandırıyorlar da. | 1 | Kazandırdıkları gün evet. Yağmurlu günleri de say.
- Siz olsanız ne yapardınız? | 1 | Üçte birini kervanlara korumaya verirdim. Hem yer hem kazanır.
# h2 | =tenha
> Yanında az adam var, masrafın düşük. Ama yolda bir çete çıkarsa hepsini bir günde ödersin.
- Birkaç kişi daha alacağım. | 1 | Ucuzunu alma. Ucuz asker iki kere ödenir.
- Hızlı gidiyorum, yeter. | 0 | Ok senden hızlı. Onu da hesaba kat.
@bilge savas
# a | 0
> Savaşı soranlar hep kimin kazanacağını sorar. Sen neyi soruyorsun?
- Ne zaman biteceğini. | 4 | Yorulunca. Haklı olan taraf değil, önce yorulan taraf bitirir. Bunu kitaplar yazmaz.
- Kimin haklı olduğunu. | 2 | İkisi de kendi mektubunda haklı. Ben iki mektubu da okudum, üzüldüm.
- Kimin kazanacağını. | 1 | (Gülümsedi.) En azından saklamadın. Mezarcılar. Her seferinde.
# b | 15
> Genç bir asker geldi bana. “Birini öldürdüm, adını bilmiyorum” dedi. Ne diyeceğimi bilemedim. Sen ne derdin?
- Yüzünü anlatmasını isterdim. | 4 | Ben de sustum, o kendi anlattı. Bir saat. Kalkarken “hafifledi” dedi, sonra “hafiflemesin” dedi.
- Savaşta olur, derdim. | 0 | Bunu ona herkes söylemiş. O yüzden bana gelmiş.
- Bir mum yakmasını söylerdim. | 3 | Yaktı. Adını bilmediği için iki tane yakmış, belki yanlış anlaşılır diye.
# c | 40
> Bu şehir düşerse ne kurtarılmalı? Bir liste yapıyorum, geceleri. Dün on ikinciyi sildim, yerine kuyuyu yazdım.
- Çocuklar kaçıncı sırada? | 4 | Birinci. Sonra onların okuma yazma öğretmeni. Öğretmen yaşlı, itiraz etti, sıra istemiyormuş.
- Defterler. Kimin neyi olduğu. | 3 | Yedinci. Doğru. Eve dönenin elinde bir kâğıt olmalı, yoksa ev ev değildir.
- Kendiniz? | 2 | Ben listede yokum. Listeyi yapan listeye girmez, ayıp olur.
# h1 | =harp
> {d} ile aramızdaki iş uzadıkça iki taraf birbirine benziyor. Geçen gün onların bir türküsünü bizimkiler söylüyordu.
- Türkü sınır tanımaz. | 1 | Tanımaz. Keşke elçi olarak onu yollasak.
- Askere yasaklayın. | -1 | Bir de türküyle mi savaşayım? O kadar gencim yok.
# h2 | =sulh
> Bugün kimse benden savaş için bir şey istemedi. Oturup bir ağaca baktım. Uzun zamandır bakmamıştım, budanması gerekiyormuş.
- Bugün bırakın öyle kalsın. | 1 | Öyle yapacağım. Budamak da bir çeşit emir.
- Barışın kıymetini bilmeli. | 0 | Bilinen şey değil, unutulan şey. Unutabiliyorsak iyi demektir.
@bilge vergi
# a | 0
> Vergi. Bir köylü bana “siz neden alıyorsunuz ki?” diye sordu geçen gün. Çocuk değildi, altmış yaşındaydı. Kimse anlatmamış.
- Ne anlattınız? | 4 | Köprüyü gösterdim. “Bunu altı köy yaptı” dedim. Gidip taşına dokundu. Hangisinin kendi parası olduğunu sordu.
- Cahil adammış. | -3 | Hayır. Cahil olan, altmış yıl ona bunu anlatmayan biziz.
- Güzel soru aslında. | 3 | En güzeli. Üç gündür cevabını kısaltmaya çalışıyorum.
# b | 15
> Ölen bir çiftçinin borcu oğluna kaldı. Oğlan dokuz yaşında. Yasa açık: borç mirasla geçer. Mühür benim elimde.
- Borcu, büyüyünce sorulacak diye yazın. | 4 | On sekizine kadar... Yasa bozulmuyor, çocuk da. O gün gelince belki yanlışlıkla mürekkep dökülür.
- Silin gitsin. | 2 | Silersem öteki dokuz yaşındakiler yarın kapıda olur. Belki de olmalılar. Zor.
- Yasa yasadır. | -2 | Öyle. Yasayı yazanın dokuz yaşında olduğunu hiç düşünmedin mi? Bir zamanlar o da öyleydi.
# c | 40
> İtiraf edeyim. Gençken bir köyün vergisini unuttum. Deftere yazmadım. Kimse fark etmedi. O köyde bir okul yapmışlar o parayla. Şimdi yazsam mı?
- Yazmayın. En iyi vergi o olmuş. | 4 | (Uzun güldü.) Bunu mezar taşıma yazarım: “Bir kere unuttu, iyi oldu.”
- Yazın, dürüstlük olsun. | 2 | Doğrusu bu. Doğrusunu her sabah biliyorum, her akşam kapatıyorum defteri.
- Okulu gidip gördünüz mü? | 4 | Gördüm. Bir çocuk bana harfleri öğretmeye kalktı. Sakalıma bakıp “geç kalmışsın” dedi.
# h1 | =pahali
> Ekmek pahalı. Pazarda insanlar birbirine daha az selam veriyor. Fiyatı ben oradan anlıyorum.
- Ambarı açacak mısınız? | 1 | Yarısını. Öteki yarısı kış için, kış pazarlık bilmez.
- Selamı siz verin. | 1 | Verdim. Bir kadın selamımı aldı, sonra “ekmek” dedi. Haklıydı.
# h2 | =ucuz
> Ambarlar yerinde, fiyatlar sakin. İyi günlerin tek kusuru, kimsenin onları deftere yazmaması. Ben yazıyorum.
- Ne yazdınız bugün? | 1 | “Ekmek ucuz, misafir geldi.” Misafir sensin.
- Kötü gün için dersi olur. | 0 | Olur. O gün açıp bakacağım, böyle de olabiliyormuş diye.
@bilge komsu
# a | 0
> {k:yi} mi soruyorsun? İnsan komşusunu anlatırken en çok kendini anlatır. O yüzden dikkatli konuşacağım.
- O zaman iyi yanını söyleyin. | 4 | {ks:de} misafir aç kalkmaz. Bunu herkes söyler, ben de söylerim. Kötü yanımı da sen buldun: önce onu düşündüm.
- Dikkat edin öyleyse. | 1 | Ediyorum. Bu yaşta insan en çok ağzından yaralanıyor.
- Demek kötü biri. | -2 | Ben öyle bir şey demedim. Bak, bir haber böyle doğar.
# b | 15
> {ks} ile aramızda bir köy var. Yarısı onlara vergi verir, yarısı bize. Düğün olunca iki tarafın memuru da davetli. En güzel sınır orası.
- Bozulmasın diye ne yapıyorsunuz? | 4 | Hiçbir şey. Bütün çabam bu. Bilsen ne kadar zor, hiçbir şey yapmamak.
- Kime ait olduğu belli olmalı. | 0 | Belli: köylülere. Bunu bir ben biliyorum, bir de {k}. Divanda söylemiyoruz.
- Bir düğününe gitmek isterim. | 3 | Git. İki kere oyna, iki tarafa da vergi vermiş sayılırsın.
# c | 40
> {k:den} uzun zamandır haber yok. Bir mektup yazdım. “Nasılsın” demek için elçi yollanmaz derler. Ben yollamak istiyorum.
- Ben götürürüm. Elçi değil, yolcu olarak. | 4 | Yolcu olarak. Güzel. O zaman bu da mektup değil, yolcunun cebindeki kâğıt. Al. | is=mektup
- Zayıflık sanmasın? | 1 | Sanabilir. Ben de ihtiyarım, bir iki yanlış anlaşılmaya hakkım var.
- Sessizse zayıftır. Fırsat olur. | -3 | Bu cümleyi benim duymadığımı farz edelim. Sen de söylememiş ol.
# h1 | =dost
> {k} seninle iyi anlaşıyormuş. İki kapıdan birden girebilen insan azdır. Biri seni ötekine taşıman için sıkıştırırsa bana gel.
- Kimsenin sözünü taşımam. | 1 | Taşımazsın, bilirim. Yine de sıkıştırırlar.
- Aranızı yapayım mı? | 1 | Aramız iyi. Yalnız ikimiz de önce ötekinin yazmasını bekliyoruz.
# h2 | =soguk
> {ks:de} adın geçince yüzler değişiyormuş. İstersen anlat, istemezsen bir yudum su iç, başka şey konuşalım.
- Suyu alayım. | 1 | (Kendi eliyle doldurdu.) Bir gün anlatırsın. Ya da anlatmazsın, su burada.
- Bir yanlışım oldu. | 1 | Yanlışı olan insanla konuşmak kolaydır. Kusursuzlarla ne konuşacağımı bilemiyorum.
@bilge aile
# a | 0
> Bana ailemi soran, sonra kendi ailesini anlatır. Önce sen anlat, sıra bana gelir. ¦¦ Sen sorunca kendimi değil, seni merak ettim. Seninkiler nasıl?
- Uzaktalar. Az konuşurum. | 3 | Az konuşulan şey en çok duran şeydir. Sorduğum için bağışla.
- Ben kendi yolumu seçtim. | 2 | Yol seçilir. Geride kalanın seçmediğini de unutma, arada bir haber yolla.
- Anlatacak bir şey yok. | 1 | Vardır. Bugün yoktur, o başka.
# b | 15
> Annem okuma bilmezdi. Kitaplarımı dizerken hep ters koyardı. Bir gün düzelttim. O günden sonra hiç dokunmadı. En çok bunu geri almak isterdim.
- Bir tanesini ters bırakın. | 4 | (Kalktı, raftan bir kitap çekti, ters çevirdi, oturdu.) ... Oldu. Evet. Oldu.
- Çocuktunuz. | 2 | On yedi yaşındaydım. Çocuk değildim, yalnız kendimi beğenmiştim.
- Okuma öğretseydiniz. | 1 | Teklif ettim. “Benim gözlerim seni görmeye yetiyor” dedi. Buna cevap yok.
# c | 40
> Gece kalkınca hâlâ ışığı elimle kapatırım, uyuyan uyanmasın diye. Odada kimse yok. Yıllardır yok.
- Kapatmaya devam edin. | 4 | Devam. Sen söyleyince ayıp olmaktan çıktı.
- Kim uyurdu orada? | 3 | Kardeşim. Karanlıktan değil, ışıktan uyanırdı. Tersine bir çocuktu, sonra tersine bir adam oldu. Özledim.
- Bir hekime görünün. | -1 | Hekim de aynısını yapıyormuş. Sordum.
# h1 | =hep
> Bugün eski bir mektup buldum, evden. Bir sürü öğüt. Hepsini yıllar önce atladım, hepsinin doğru olduğunu zor yoldan öğrendim.
- En iyisi hangisiydi? | 1 | “Ayağını sıcak tut.” Gülme. Dene.
- Cevap yazdınız mı? | 1 | Yazacak adres kalmadı. Yine de yazdım, çekmecede duruyor.
@bilge ben
# a | 0
> Senin hakkında ne düşündüğümü sorma. Ne düşünmemi istediğini söyle, oradan başlayalım.
- Sözünü tutan biri. | 3 | Güzel ve zor. O zaman bana küçük bir söz ver, küçüğünden başlayalım. Bir daha geleceğini söyle.
- Güçlü biri. | 1 | Güçlü isteyen, bir zaman güçsüz kalmıştır. Ne zaman olduğunu sormayacağım.
- Hiç düşünmediniz mi? | 2 | Düşündüm. Kapıdan girerken eşiğe basmadın. Birisi sana iyi terbiye vermiş.
# b | 15
> Son geldiğinde bir şey söyleyecektin, vazgeçtin. O günden beri ne olduğunu düşünüyorum. Yanlış mı gördüm?
- Doğru gördünüz. Korktum. | 4 | Benden mi? İyi. Benden korkulmaz, ama söylenecek şeyden korkulur. Sırası gelince söylersin.
- Yanlış görmüşsünüz. | 1 | Olabilir. Gözüm eskisi gibi değil. (Pek inanmış görünmedi.)
- Unuttum bile. | 0 | Unutulan şey söylenmek istenmemiştir. Kalsın.
# c | 40
> Bir gün bu sandalyede sen oturursun belki. Hayır, itiraz etme. Oturunca ilk ne yapardın?
- Kapıyı açık bırakırdım. | 4 | Cereyan yapar. (Gülümsedi.) Ama aç. Ben cesaret edemedim, hep cereyanı bahane ettim.
- Önce dinlerdim, bir ay. | 4 | Bir ay dayanabilirsen kitabını ben yazarım.
- Düşmanlarımı bulurdum. | 0 | Aramana gerek kalmaz. Oturunca onlar gelir, ellerinde armağanla.
# h1 | =kalaba
> Arkandaki kalabalığı pencereden saydım, sonra vazgeçtim, yüzlerine baktım. İçlerinde çok genç olanlar var.
- Onlara dikkat ediyorum. | 1 | Et. Öne koyma. Öne kendileri koşar zaten.
- Kendileri istedi. | 0 | O yaşta herkes ister. Bizim işimiz bazen istememek.
# h2 | =tenha
> Az kişiyle geziyorsun. Yolda konuşacak birini bulabiliyor musun, benim merak ettiğim o.
- Atla konuşuyorum. | 1 | İyi dinleyicidir. Benimki öldü, o zamandan beri kitaplara söylüyorum.
- Yalnızlık iyi geliyor. | 1 | Gelir. Bir yere kadar. Orayı geçince haber ver.
@sen savas
# a | 0
> Savaş mı? Aman! Ben bir kere savaşa gittim, atım benden önce döndü. Herkes onu alkışladı. ¦¦ Savaşı bırak, sana atımın kahramanlığını anlatayım. Beni orada bıraktı, dahi hayvan.
- Atı komutan yapsaydınız. | 4 | Teklif ettik! Arpayı az buldu, kabul etmedi. Şimdi ahırda, emekli, benden saygın.
- Siz nasıl döndünüz? | 3 | Yürüyerek. Üç gün. Üçüncü gün bir köylü bana acıdı, ekmek verdi. Hâlâ ona her yıl un yollarım.
- Savaşla şaka olmaz. | -1 | Olur. Olmazsa bir daha kimse eve dönmek istemez. Ama peki, ciddileştim. (Ciddileşemedi.)
# b | 15 | evli
> Topçubaşım yeni topa isim vermiş: “Kayınvalide”. Bir kere bağırınca bir hafta susmuyormuş. Benim kayınvalidem ziyarete geliyor. Ne yapayım?
- Topa hemen yeni ad bulun. | 3 | “Bülbül” dedik. Askerler gülmekten nişan alamıyor. Güvenlik meselesi oldu bu.
- Kayınvalideye gösterin, sevinir. | 4 | (Dehşetle baktı.) ... Sevinir! O kadın sevinir! “Benimki daha uzağa atar” der!
- Ziyareti iptal edin. | 0 | Topla gelir o zaman. Kendi topuyla.
# c | 40
> Sana ciddi bir şey diyeceğim, gülme. Asker yazarken hep gülümserim, korkmasınlar diye. Geçen gün biri “siz gülünce gideceğimizi anlıyorum” dedi.
- Artık gülmeyin öyleyse. | 1 | Denedim. Bu sefer büsbütün korktular. “Bey hasta” demişler.
- O zaman doğrusunu gülerek söyleyin. | 4 | Gülerek doğrusunu... “Zor olacak, ben de korkuyorum, çorba var.” Bu olur. Bu olur bak.
- Haklıymış. | 3 | Haklıydı. Döndü o çocuk. Kapıya aşçı yaptım, orada gülsün.
# h1 | =harp
> {d} ile hâlâ kapışıyoruz. Dün elçileri geldi, çok ciddiydi. Çorabının biri mavi, biri yeşildi. Gözümü alamadım, ne dediğini hiç bilmiyorum.
- Kâtibiniz yazmıştır. | 1 | O da çoraba bakıyormuş. Kâğıtta “mavi” yazıyor yalnız.
- Barış istemişse? | 1 | Eyvah. Bir elçi yolla da sorsun. Tek renk çorapla.
# h2 | =sulh
> Barış var, kimse bana bağırmıyor. O kadar sıkıldım ki muhafızlarla saklambaç oynadım. Biri hâlâ saklanıyor, iki gündür.
- Mutfağa baktınız mı? | 1 | Mutfak! Tabii! Bu adam neden böyle mutlu diye düşünüyordum.
- Bırakın, kazansın. | 1 | Kazandı bile. Maaşını kapının altından itiyoruz.
@sen vergi
# a | 0
> Vergi mi? Şşş. Hazinedarım bu kelimeyi duyunca pencereden giriyor. Alçak sesle söyle.
- (Fısılda) Biraz indirseniz? | 4 | (Fısıldayarak) Ben de istiyorum! Ama kasada benden başka fısıldayan yok. Yankı yapıyor.
- (Yüksek sesle) VERGİ! | 2 | (Pencere tıkırdadı.) Yaptın işte! Ben yokum, avdayım, de!
- Hazinedarı kovun. | -1 | Denedim. Tazminatını hesapladı. Kalması daha ucuz.
# b | 15
> Bir köy vergi yerine bana kaz yolladı. Kırk kaz. Kazlar evi ele geçirdi. Dün koltuğumda bir tanesi oturuyordu, kalkmadı.
- Ona da vergi yazın. | 4 | Yazdık! Kâtibi ısırdı. Şimdi o köyden vergi almıyorum, kazlar da gitmiyor. İki taraf da kazandı, ben hariç.
- Pişirin. | -1 | Kırkının da adı var. Aşçılar koydu. Pişirilmiş Ayaz’ı kim yiyebilir?
- Kapıya bekçi yapın. | 3 | (Durdu.) Kaz gece uyanık durur, bağırır, rüşvet almaz. ... Muhafız başını çağırın, işi tehlikede.
# c | 40
> Bak, gülerek söylüyorum ama gülünecek iş değil. İki yıldır bir köyün vergisini ben ödüyorum, cebimden. Hazinedar bilmiyor. Orada bir söz vermiştim, tutamadım.
- Ne sözüydü? | 4 | “Oğullarınızı geri getireceğim” demiştim. Yarısını getirdim. ... Yarısı. Neyse. Kazlar nasıl, gördün mü kazları?
- Sır bende kalır. | 3 | Kalır, biliyorum. Bu yüzden sana söyledim de kaza söylemedim.
- Hazinedar öğrenirse? | 1 | Öğrendi bence. Geçen ay o köyün satırına bir çiçek çizmiş. Hazinedar! Çiçek!
# h1 | =pahali
> Buğday pahalanmış. Aşçı bugün bana ekmeği gösterdi, sonra geri götürdü. “Yarın yarısını yersiniz” dedi. Benim aşçım!
- Aşçı haklı. | 1 | Haklı tabii. Halk ne yiyorsa onu veriyor. Zeytinimi geri versin ama.
- Bende biraz var. | 1 | Dur, kimse duymasın. Hayır, hayır, şaka. Kendin ye. Bir lokma?
# h2 | =ucuz
> Pazar iyi, ekmek ucuz, kimse kapımda bağırmıyor. Hazinedar bile ıslık çaldı. Islık çalınca korkuyorum, yeni bir vergi buluyor.
- Hangi türküydü? | 1 | Cenaze türküsü. Bak, ben de şimdi fark ettim.
- Keyfini sürün. | 1 | Sürüyorum! Bir ayağım sürüyor, öteki tetikte.
@sen komsu
# a | 0
> {k} mı? Severim. Uzaktan. {ks} ile aramızda tam doğru mesafe var: el sallıyorum, taş yetişmiyor.
- Taş atıyor mu? | 3 | Mektup atıyor. Daha kötü. Üç sayfa, hepsi hava durumu. Altında bir satır: “Köprüyü ne zaman yapıyorsun?”
- Köprüyü yapsanız? | 4 | Yaparsam ziyarete gelir. (Düşündü.) Gelir ve kavun getirir. Köprü yapılıyor!
- Arkanızdan gülüyor diyorlar. | -1 | Gülsün, ben yüzüne gülüyorum. Bunu sen mi uydurdun, sahiden mi diyorlar?
# b | 15
> {k:den} geçen yıl satranç takımı ödünç aldım. Bir atı kaybettim. Yerine turp koydum, boyadım. Şimdi geri istiyor.
- Turpla yollayın, fark etmez. | 2 | Turp filizlendi! At yeşil yapraklı! Bunu nasıl açıklarım?
- Doğrusunu söyleyin. | 3 | “Atını yedim” mi diyeyim? ... Aslında çok güzel bir ilk cümle bu.
- İki at yontturun, biri fazla olsun. | 4 | Faizli at! Hem özür hem armağan. Sen elçi misin nesin?
# c | 40
> {k:ye} özür mektubu yazdım. Bir şey yapmadım bu sefer. Ama yaparsam diye elinde dursun istedim. Götürür müsün?
- Götürürüm. Mührün üstüne “acil değil” yazın. | 4 | (Yazdı, kendi yazdığına güldü.) Al. Yolda açma, içinde bir resim de var, kötü çizdim. | is=mektup
- Ne yapmayı düşünüyorsunuz? | 2 | Henüz bilmiyorum! İşte bu yüzden önceden. Tedbirli adamım ben.
- Böyle mektup olmaz. | 0 | Olmaz da ne oluyor? “Sınırlarınıza saygımı arz” mı? Uyudum bile yazarken.
# h1 | =dost
> {k} senden bahsederken güldü, duydum. Kötü gülüş değil, iyi gülüş. Ondan bir fıkra koparabildin mi?
- Bir tane anlattı. | 1 | Uzun olanı mı? Sonunu unutan? Yirmi yıldır sonunu merak ediyorum!
- Ona da sizi anlattım. | 1 | Kazları anlattın mı? Anlatma! ... Anlat, anlat.
# h2 | =soguk
> {k} senin adını duyunca ekşi elma yemiş gibi oluyormuş. Ben de merak ettim, neyi beğenmiyor diye. Şimdilik bulamadım.
- Bulursanız söyleyin. | 1 | Söylerim. Belki saçındır. Saçın olabilir.
- Aramız düzelir. | 0 | Düzelir. Bir turp yolla. Ben denedim, işe yarıyor.
@sen aile
# a | 0
> Ailemi mi soruyorsun? Kalabalık! Sofrada sayarız, hep bir kişi fazla çıkar. Kim olduğunu bulamadık. ¦¦ Ailem! Geçen gün sofrada seni de saydılar. Fazla çıkan kişi sen olmuşsun, tebrik ederim.
- Belki aşçıdır. | 3 | Aşçı onu sayan! ... Kendini de saymıştır. Yirmi yıllık sır çözüldü, gel sarılayım.
- Fazla olan iyi, eksik olmasın. | 4 | (Gülüşü bir an durdu.) Doğru söyledin. Bir yıl eksik çıkmıştık. O yıldan beri fazlaya kimse karışmıyor.
- Ben kalabalık sevmem. | 0 | O zaman bizim eve bahçeden bak. Uzaktan çok güzel görünüyor.
# b | 15
> Dedem bir hazine gömdüm dedi, öldü. Bütün aile kırk yıldır bahçe kazıyor. Hazine çıkmadı ama bahçe... Görmen lazım, domatesler kafam kadar.
- Hazine domatesmiş. | 1 | Bunu her misafir söylüyor. Güzel söylüyorsun ama yirminci oldun.
- Hâlâ kazıyor musunuz? | 4 | Her bahar. Bütün aile bir arada. ... O ihtiyar tilki bunun için söyledi, değil mi? Bizi bir araya getirmek için.
- Haritası var mı? | 2 | Var! Bir ucu yanık. Yakan da kendisi. Bence gülerek yakmıştır.
# c | 40
> Bunu kimseye anlatmadım. Küçükken babam bağırınca fıkra anlatırdım, susardı. Hâlâ biri kaşını çatsa ağzımdan fıkra çıkıyor.
- Yanımda susabilirsiniz. | 4 | ... (Gerçekten sustu. Uzun sürdü.) Vay be. Tuhafmış. Bir daha yapalım bunu bir gün. | iz=sus
- Fıkralarınız iyi ama. | 2 | İyi, değil mi? Çok çalıştım üstünde. Kırk yıl.
- Babanız kötü biriymiş. | 0 | Hayır, yorgundu. Fıkralarıma gülerdi de. En iyi dinleyicimdi.
# d | ?sus
> Gel, otur. Bugün bir şey anlatmayacağım. Sen de anlatma. Şu mum bitene kadar.
- (Sus, mumu seyret.) | 4 | (Mum bitti.) ... Geçen seferkinden uzun sürdü. Kaşını da çatmadın. Sağ ol.
- Bir fıkra biliyorum. | 1 | (Kahkaha attı.) Yaktın beni! Tam alışıyordum. Anlat bari, iyi olsun.
- İşim var, başka zaman. | -2 | Olur. Olur tabii. Bak, sana bir fıkra anlatayım öyleyse, ayakta.
# h1 | =hep
> Evdekiler sağ, gürültülü ve benden para istiyor. Yani her şey yolunda.
- Selam söyleyin. | 1 | Söylerim. “Fazla olan” diye tanıyorlar artık seni.
- Kaç kişi oldunuz? | 1 | Bugün mü? Dur, akşam sayarız.
@sen ben
# a | 0
> Senin için ne mi düşünüyorum? Yüzün ciddi, çizmelerin çamurlu. Ya önemli birisin ya da bahçemden geçtin.
- Bahçenizden geçtim. | 4 | Biliyordum! Bahçıvan bir saattir ağlıyor. Seni sevdim, ama ona söyleme.
- Önemli biriyim. | 1 | Hepimiz öyleyiz, canım. Ayaklarını sil yine de.
- İkisi de. | 3 | En tehlikelisi! Otur, kalkma, kalkarsan halıya bakmak zorunda kalırım.
# b | 15
> Aşçım sana isim takmış. “Çorbayı bitiren.” Onun gözünde benden yukarıdasın, bilmem farkında mısın.
- Çorba güzeldi. | 3 | Değildi! İçinde kaşık kalmıştı! Ona iyi davrandığını anladım işte.
- Sizin adınız ne onda? | 4 | (Etrafına baktı.) “Tuzu soran.” Yirmi yılda bir kere sordum. Bir kere!
- Ben bitirmemiştim. | 0 | Eyvah. Sakın duymasın. Köpeğe mi verdin? Köpeğe takmış o adı demek.
# c | 40
> Sana bir şey sorayım, gülmeden. Ben ölünce hakkımda ne anlatırsın? Gerçekten. Kazları değil.
- Güldürürken kime baktığınızı. | 4 | Kime bakıyormuşum? ... Hiç gülmeyene. Bunu fark ettin demek. (Burnunu çekti.) Toz var burada.
- Kazları anlatırım, yine de. | 4 | (Kahkaha.) Anlat! Koltuğumda oturanı anlat! O kaz benden iyi yönetti, onu da ekle.
- Ölmeyin, uğraşmayalım. | 3 | Not aldım. Hazinedara sorayım, masrafı yoksa ölmem.
# h1 | =kalaba
> Bu kadar adamla gelince şehri aldın sandım, terliğimi arıyordum teslim olmaya. Haber ver bir dahakine!
- Terlikle mi teslim olacaktınız? | 1 | Çizmeyle olunmaz, gururum incinir.
- Yalnız ziyarete geldim. | 1 | İyi. Yine de terliği buldum, bir daha kaybetmem.
# h2 | =tenha
> Yanında pek kimse yok. Kaz vereyim mi? İki kaz. Yolda sana saldıran pişman olur.
- İki kaz az, üç olsun. | 1 | Pazarlıkçı! Üçüncüsü ısırıyor ama. Bizi de.
- Kendim idare ederim. | 0 | Kazlar da öyle demişti, bak koltukta oturuyorlar.
@R aile
# a | 0
> Ailem, bu salonda konuşulmayan tek konudur. Sorman cesaretten mi, acemilikten mi?
- Acemilikten. Bağışlayın. | 3 | Bağışladım. Acemilik geçer. Sorduğunu ben duydum, duvarlar duymadı.
- Meraktan. | 1 | Merak iyi bir attır, kötü bir binicidir. Dizginini tut.
- Halk konuşuyor da. | -3 | Halk konuşur. Sen halk olarak mı geldin buraya, misafir olarak mı?
# b | 15
> Yine o konu. Şunu söyleyeyim, gerisini sorma: bu tahtta oturanın sofrası uzun olur, yanındaki sandalye hep birinin gözündedir.
- O sandalyeye bakmıyorum. | 3 | Bakmadığını biliyorum. Bakanların gözü önce halıya gider.
- Yalnızlık gibi geliyor. | 4 | ... Böyle söyleyen olmadı. Kelimeyi geri alma. Ama tekrar da etme.
- Birini oturtun, rahatlayın. | -1 | Oturttuğum gün rahatlayan ben olmam. Bunu taht öğretir.
# c | 40
> Sana ailemi anlatmam. Ama sen anlat. Bana kimse evini anlatmıyor, rapor veriyorlar.
- Evimizde ekmeğin ucunu en küçük yerdi. | 4 | Ucunu mu? Neden ucunu? ... Çıtır diye. (Bunu ilk kez duymuş gibiydi.) Yarın denerim.
- Pek anım kalmadı. | 2 | Kalanı da anlatma o zaman, azalmasın.
- Rapor gibi mi anlatayım? | 3 | (Dudağının kenarı oynadı.) Hayır. İmzasız olsun.
# h1 | =hep
> Bu konuyu bugün açma. Yarın da açma. Öbür gün açarsan belki kızmam.
- Öbür gün gelirim. | 1 | Gelirsin, biliyorum. O gün de başka konu bulurum.
- Anladım efendim. | 1 | Anlayan azdır. Söz açılmışken: sen nasılsın?
`;
/* ÜSLUP (2. adım): konuyu hangi ağızla açtığın. s saygılı, i iğneli, d dürüst, k kurnaz.
   KONU_AC[konu][üslup]: oyuncunun sözü, sırayla değişir. KONU_TEPKI[ağız][üslup] = {i: hoşuna giderse, k: gitmezse}: lordun kısa tepkisi, asıl sözünün önüne gelir; her biri bir hayatta bir kez.
   KONU_KES: aranız eksiyken iğnelersen konuşmayı keser. KONU_ALISTI: hep aynı ağızla konuşana bir kez söylediği. */
window.KONU_AC={
savas:{s:['İzin verirseniz savaşın gidişini sizden dinlemek isterim.','Bu işin ehli sizsiniz. Savaş nasıl gidiyor efendim?'],
 i:['Savaş nasıl gidiyor? Haritada güzel duruyor da.','Herkes kazandığımızı söylüyor. O zaman neden bitmiyor?'],
 d:['Savaştan korkuyorum. Siz ne görüyorsunuz?','Açık sorayım: savaşta durumumuz iyi mi, kötü mü?'],
 k:['Yolda savaş hakkında bir şeyler duydum. Siz söyleyin, sonra ben.','Biri savaş bu kış biter dedi. Doğru söylemiş mi acaba?']},
vergi:{s:['Sakıncası yoksa vergi düzenini sizden öğrenmek isterim.','Vergi işini iyi yürüttüğünüz söylenir. Nasıl yapıyorsunuz?'],
 i:['Kapınızdan girerken vergi istemediler. Bir yanlışlık olmasın?','Vergiler nereye gidiyor diye sorsam, yol masrafı alır mısınız?'],
 d:['Vergi ağır. Bunu yüzünüze söylemek istedim.','Vergiden anlamam. Bana olduğu gibi anlatır mısınız?'],
 k:['Bir tüccar verginizi komşularla kıyaslıyordu. İlginç sayılar söyledi.','Vergi artacak diyorlar. Ben inanmadım tabii.']},
komsu:{s:['Uygun görürseniz {k:yi} sizden dinlemek isterim.','{ks} yolum üstünde. {k:ye} nasıl davranmalıyım, öğüt verir misiniz?'],
 i:['{k} sizi övüyordu. Bir işi mi düştü dersiniz?','{k} ile dostsunuz diyorlar. Kim uyduruyor bunları?'],
 d:['{k:ye} güvenmeli miyim? Açık konuşun lütfen.','{k:yi} tanımıyorum. Yanılmak da istemiyorum.'],
 k:['{k} sizin için bir şey söyledi. Önce siz onun için söyleyin.','{ks:de} bir hazırlık var gibi. Bilmediğiniz bir şey değildir.']},
aile:{s:['Haddimi aşmıyorsam, aileniz nasıllar?','Evinizdekilerin iyi olduğunu umarım efendim.'],
 i:['Burada bu kadar oturduğunuza göre evde sizi özlemiyorlar galiba?','Evde de böyle emir verebiliyor musunuz?'],
 d:['Bugün evimi özledim. Siz de özler misiniz?','Hep iş konuşuyoruz. Aileniz var mı, onu bile bilmiyorum.'],
 k:['Bir yüz gördüm, size çok benziyordu. Akrabanız var mı buralarda?','İnsan kime benzediğini yaşlanınca anlarmış. Siz kime benziyorsunuz?']},
ben:{s:['Hakkımdaki kanaatinizi öğrenmek benim için şereftir.','Bir kusurum varsa sizden duymak isterim.'],
 i:['Beni hâlâ kapıdan çevirmediğinize göre beğendiniz sayılır mı?','Beni konuşurken görmüşler sizi. Umarım kötü konuşmuşsunuzdur, iyisine inanmam.'],
 d:['Benim için ne düşünüyorsunuz? Kötüyse de söyleyin.','Bana güveniyor musunuz? Bilmek istiyorum.'],
 k:['Birisi benim için size bir şey söylemiş olmalı. Ne dediler?','Yerimde başkası olsa ona ne derdiniz?']}};
window.KONU_TEPKI={
sert:{s:{k:['Kısalt. Süslü laf kapının dışında kalır.','Eğilme o kadar, belin tutulur.','Efendimi bir kere de, yeter.']},
 i:{i:['(Kaşı kalktı.) Dilin kılıcından keskinmiş.','Hah. Bunu askerim söylese koştururdum.','Bir gün o dil başını yer. Bugün değil.'],k:['O tonu dışarıda bırak.','Benimle şakalaşacak kadar tanışmıyoruz.','(Sustu, sen gözünü indirene kadar baktı.)']},
 d:{i:['Düz soru. Severim.','İşte böyle konuş.','Lafı dolandırmadın. İyi.']},
 k:{i:['Ağzımdan laf alıyorsun. Fark ettim, yine de hoşuma gitti.','Kurnazsın. Karşı tarafta olmadığına sevindim.'],k:['Oltanı topla. Ben balık değilim.','Ne biliyorsan söyle, bilmiyorsan sus.','Bu numarayı bana on kişi denedi, dokuzu işsiz.']}},
hesap:{s:{i:['Nezaket bedava, yine de kimse vermiyor. Sağ ol.','Saygıyı artı yazdım.','Güzel başladın. Karşılığını al.']},
 i:{i:['(Kalemin arkasıyla dudağını kaşıdı.) Güldüm say.','Bu laf iki akçe ederdi, veresiye yazdım.','İğnen ince. Kumaşa zarar vermiyor.'],k:['Şakanın masrafı bana kalıyor, farkında mısın?','Bunu eksiye yazıyorum.','Komik olması için önce hesabımızın kapanması lazım.']},
 d:{i:['Açık soru, kısa hesap. Vakit kazandık.','Dürüstlük ucuz görünür, pahalıdır. Kıymetini bilirim.','Peki, ben de yuvarlamadan söyleyeyim.']},
 k:{i:['Dur. Az kalsın söylüyordum. Çok iyiydi bu.','(Kalemi bıraktı.) Seni karşıma alıp pazarlık etmek istemem.'],k:['Açık arttırma mı bu? İlk teklifi sen ver.','Bu cümlenin altında ne var, gördüm. Kapatabilirsin.','Bende laf ağızdan değil, defterden çıkar.']}},
bilge:{s:{i:['Güzel sordun, güzel cevap vermeye çalışayım.','Bu incelik sana kimden kaldıysa ona selam.','Rahat ol. Ama teşekkür ederim.']},
 i:{i:['(Güldü.) Haklı bir iğneydi.','İğne batırınca uyanıyor insan. Dinle o hâlde.','Bunu gençken ben de sorardım, dayak yerdim.'],k:['İğnenin ucunu gördüm, ipliği yok. Ne dikeceksin onunla?','Seni kıran biri olmuş. Ben değilim.','Gülmek isterdim. Biraz daha tanışalım.']},
 d:{i:['Böyle sorunca saklanacak yer kalmıyor. İyi.','Cesaret bu. Kılıçtan zor olanı.','Açık kapıdan girdin. Buyur.']},
 k:{i:['Bana bir ip uzattın, ben de tuttum. Bile bile.','(Uzun uzun güldü.) Satranç oynar mısın?'],k:['Merak ettiğini söylesen yeterdi.','Yolu uzattın. Kısası da vardı.','O sorunun arkasında bir soru daha duruyor, ayakta kalmış.']}},
sen:{s:{k:['Efendim mi? Arkama baktım, kimse yok.','Bu kadar kibar konuşma, aşçıyı kovuyorum sanıyorlar.','Resmî konuşunca omzum tutuluyor, bırak.']},
 i:{i:['(Masaya vurdu.) Bunu ben söyleyecektim!','Kâtip! Bunu yaz! Benim lafım diye yaz!','Oo, iğne var, iplik de bende. Başlayalım.'],k:['Bugün güldürmedi. Ben bile gülmediysem düşün.','Şaka da kalp kırar, bak kırdı. Küçük bir çatlak.']},
 d:{i:['Pat diye sordun, sevdim.','Dur, şaka yok mu? Peki, ciddi yüzümü bulayım.','Doğru söze ne denir? Ben bir şey bulurum ama.']},
 k:{i:['Hop! Az kalsın düşüyordum o kuyuya. Bir daha yap!','Seni hazinedarın karşısına oturtmam lazım.'],k:['Ağzımı arıyorsun, içinde diş var, dikkat.','Çok kötü yalan söylüyorsun, bana da öğret.','Kurnazlık bu mu? Kaz bile anladı.']}}};
window.KONU_TEPKI.R={i:{k:['Bu salonda o sesle konuşan az oldu. Kapıcı hepsini hatırlar.','İğneyi tahta doğru tutma. Uzaktan mızrak gibi görünür.','Söz döner, sahibini bulur. Dikkat et.']},d:{k:['Açık sözün yeri var. Önce yerini öğren.','Doğruyu herkes söyler, vaktini bilen azdır.']},s:{i:['Usul bilen biriyle konuşmak dinlendiriyor.','Adabı unutmamışsın. Dinliyorum.','Kapıdan içeri böyle girilir.']}};
window.KONU_KES={sert:'Bitti. Kapı arkanda.',hesap:'Bugün sana ayırdığım vakit doldu. Eksiye doğru doldu.',bilge:'Aramızda bir kırık var, sen de üstüne basıyorsun. Başka gün gel.',sen:'Yok, bugün gülemiyorum sana. Tuhaf, değil mi? Git de ikimiz de şaşıralım.'};
window.KONU_ALISTI={
sert:{s:'Her gelişinde eğiliyorsun. Yüzünü görmek için ben mi eğileyim?',i:'Muhafızlar sen gelince kapıyı aralık bırakıyor, ne laf edeceksin diye.',d:'Sen bana hiç süslü bir şey söylemedin. Bunu yeni fark ettim. Böyle kal.',k:'Sen konuşurken ellerine bakıyorum artık. Ağzın başka şey söylüyor.'},
hesap:{s:'Saygını topladım, epey etti. Bir gün bozdurmak istersen gel.',i:'İğnelerin için ayrı sayfa açtım. En çok üçüncüye güldüm.',d:'Senin sözünü artık saymadan alıyorum. Başka kimseninkini almam.',k:'Seninle konuşunca akşam dönüp ne söyledim diye bakıyorum. Yorucu, ama öğretici.'},
bilge:{s:'Bana hep basamaktan sesleniyorsun. Bir gün yanıma otur.',i:'Senin iğnelerin olmasa bu salonda uyurum. Batırmaya devam et.',d:'Sen gelince kitap kapatıyorum. Dürüst insan kitaptan hızlı okunuyor.',k:'Sorularının hep iki dibi var. İkincisini bulunca seviniyorum, çocuk gibi.'},
sen:{s:'Beni ciddiye alan tek kişi sensin. Biraz korkutuyor.',i:'Seninle konuşmadan önce ayna karşısında çalışıyorum. Yine yeniliyorum.',d:'Sen gelince şakalarım bitiyor. Fena da olmuyor, kimseye söyleme.',k:'Senden bir şey saklamak için kendime de söylemiyorum artık.'}};
