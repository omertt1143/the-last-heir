/* BEYLERİN KENDİ DERTLERİ: sözler (kuralı oyun_99_lorddert.js'te; Ömer, 31 Aralık).
   @ağız | hikâyenin adı | zn=şehir dışı sahne
   # ad | en az ilişki | bek=gün [?iz] [!iz] [zn] [son]     bölüm; şartı tutan ilk görülmemiş bölüm açılır. zn: sahne bitmeden açılmaz
   > beyin sözü · ~ anlatım · >?iz ya da >!iz yalnız o iz varsa/yoksa · - [?iz ya da !iz] cevap | puan | karşılığı | iz=ad
   Bir bölümde birden çok söz-cevap turu olabilir. Yalnız adı uydurma beylere bağlanır; burada geçen kişiler de uydurmadır. Önceki sahnelerdeki benzetmeler tekrar edilmez. */
window.LDERT_SOZ=`
@sert | Duvardaki çiviler | zn=ldyunus
# 1 | 15 |
~ Kapının yanındaki duvarda sıra sıra çivi var. Hiçbirinde bir şey asılı değil.
> Gözün duvarda. Herkesinki takılır. Say bakalım kaç tane.
- On yedi. | 2 | Doğru. Çoğu “kalkan mı asacaksınız” diye sorar. Sen sormadın.
- Boş çivi neye yarar? | 1 | Bakmaya. ... Bakmaya yarar.
- Söktürün, duvar güzelleşir. | -3 | Elini sürersen o duvara, elini de asarım. Çık şimdi.
# 2 | 20 | bek=6
> Çivileri kimseye anlatmadım. Sana da anlatmayacaktım. Otur yine de.
- Anlatmak zorunda değilsiniz. | 3 | Zorunda olsam anlatmazdım zaten.
- Dinliyorum. | 2 | Kısa. Uzatırsam bitiremem.
> On yedi adamım vardı. Bir geçidi tutsunlar dedim. “Sabaha kadar dayanın, gelirim” dedim. Kar kapattı yolu. Üç gün sonra vardım.
- Dayanmışlar mı? | 3 | Kimse yoktu. Ne diri ne ölü. Kar vardı, düz. Üstünden biz geçtik.
- Kar sizin suçunuz değil. | 0 | Kar değil. Dinle, daha kötüsü var.
> Rapor istediler. “Kaçtılar” yazıp önüme koydular. Yerime göz koyan çoktu. Bastım mührü. On yedi eve o kâğıt gitti.
- Onları iki kere kaybetmişsiniz. | 4 | ... Bunu yirmi yıldır söyleyecek kelimeyi arıyordum. Çıkabilirsin.
- Başka çareniz yoktu belki. | -1 | Vardı. Mührü basmamak. Çok kolaydı, elim ağırdı.
- Kaçmış da olabilirler. | -4 | Tanısaydın bunu demezdin. Git.
# 3 | 25 | bek=8
~ Avluda yaşlı bir kadın var. Kolunda bez örtülü bir sepetle, taşın üstünde oturuyor.
> Her güz gelir. Sepette ekmek vardır. “Oğlumdan haber var mı” diye sorar. Ben de her güz yukarı çıkarım, o gidene kadar inmem.
- Bugün inin. Yalnız ekmeği alın. | 4 | (Kapıya kadar gitti, döndü, yine gitti. Dönünce elinde ekmek vardı.) Sıcakmış. Yirmi yıldır sıcak getiriyormuş. | iz=indi
- Ben ineyim, haber yok derim. | 1 | Dedin mi? ... O ne dedi? “Seneye sorarım” mı? Hep öyle der.
- Bir gün gelmez olur. | -1 | Biliyorum. Ona da çivi çakacak mıyım, onu düşünüyorum.
> Bir şey daha. Bir tüccar yemin ediyor: {yer} hanında topal bir adam varmış, adı Yunus. Benim on yedincimin adı da Yunus’tu.
- Gider, bakarım. | 3 | Sorma ona beni. Yalnız yaşıyor mu, onu öğren. | iz=yol
- Siz gitmelisiniz. | 2 | Ben gidersem kaçar. Kaçmış yazan adamdan kaçılır. Sen git. | iz=yol
# 4 | 0 | zn
>?getir Geldi. Kapıdan girdi, duvara baktı, saydı. Hiç konuşmadık. Sonra kendi çivisini söktü, cebine koydu.
>?haber “Öğlene kadar tuttuk” mu dedi? Ben sabah demiştim. ... Öğlene kadar.
>?bos Bulamadın demek. Ya da buldun, söylemiyorsun. Sormayacağım. İkisi de aynı ağırlıkta.
- !bos Size kızgın değildi. | 3 | Kızgın olsa kolaydı. Kızana karşılık verilir.
- Kâğıdı düzeltin artık. | 3 | Kâğıdı düzeltmek. Üç kelime, yirmi yıl.
- Unutun artık. | -3 | Unutmak için çivi çakılmaz.
# 5 | 0 | bek=10
> Eski raporu buldurdum. Şurada. Altında benim mührüm. Bunu düzeltirsem yalan yazdığımı herkes duyar. Söyle, ne yapayım?
- Avluda, herkesin önünde okuyun. | 4 | Askerin önünde. Yerime göz koyanların önünde. ... Peki. Yarın sabah. Gelme, yüzüme bakma o sırada. | iz=oku
- Evlere para yollayın, sebebini söylemeyin. | 1 | Para. Sessiz olur. Adamlar kaçak kalır, evleri tok. ... Belki bu kadarına gücüm yeter. | iz=para
- Yakın. Kimse bilmesin. | -4 | (Kâğıdı muma yaklaştırdı, tuttu, geri çekti, yine tuttu.) Bitti. Sen de gördün. Artık ikimiziz. | iz=yak
# 6 | 0 | bek=16 ?oku son
~ Duvar boş. Çivilerin yerinde on yedi küçük delik kalmış.
> Okudum. Sesim çatladı üçüncü isimde. Kadın avludaydı, ekmeği yere koydu, geldi, yüzüme bir tokat attı. Sonra sarıldı. İkisini de hak ettim.
- Çivileri siz mi söktünüz? | 3 | Evler söktü. Her evden biri geldi, kendininkini aldı. Birinin kapısında asılıymış şimdi, üstünde oğlunun külahı.
- Yerinizi kaybettiniz mi? | 2 | Kaybetmedim. Yukarıdan bir satır geldi: “Görüldü.” Yirmi yıl bunun için korkmuşum.
> Al bu adamları. On yedi kişi, kendileri istedi. Sabaha kadar tut dersen öğlene kadar tutarlar. Ama sen gel. Ne olursa olsun, gel.
- Gelirim. | 4 | Bunu ben de demiştim. Sen daha iyi söyledin.
- Onları geçitlere bırakmam. | 4 | Bırakma. Yetmedi, bana bir de söz ver: adlarını öğren. Bugün.
# 6b | 0 | bek=16 ?para son
> Keseler gitti. On altısı aldı. Biri geri yolladı. İçinden bir ekmek çıktı, sıcak. Not yoktu.
- O kadın mı? | 3 | O. Parayı değil, cevabı istiyormuş. Ben de anladım, geç. Çiviler duruyor, görüyorsun.
- Hâlâ düzeltebilirsiniz. | 3 | Belki seneye, güzde. Avluda oturunca. ... Beni zorlama. Ama bırakma da.
# 6c | 0 | bek=16 ?yak son
~ Çivilerde şimdi kalkanlar asılı. On yedi yeni kalkan, hepsi parlak.
> Güzel oldu, değil mi? Öyle demiştin. Bu güz kadın gelmedi. Kapıcı “öldü” dedi. Ben de “hayırlısı” dedim. Ağzımdan çıktı.
- (Sus.) | 1 | Sen de konuşmuyorsun artık. İyi. Alıştık demek.
- Yaktırmamalıydım. | 2 | Mührü ben bastım, ateşi ben tuttum. Suçumu alma elimden, başka bir şeyim kalmadı.
@hesap | Kırk çuval | zn=ldkatip
# 1 | 15 |
~ Masada küçük bir akçe yığını var. Onları sana doğru itti.
> Bir oyun oynayalım. Şunları say. Ben de saydım, bakalım aynı mı çıkacak.
- (Say.) Yüz kırk sekiz. | 2 | Yüz kırk... Evet. Evet, ben de öyle buldum. (Kâğıdındaki bir sayıyı eliyle örttü.)
- Siz kaç buldunuz? | 1 | Ben sordum önce. ... Yüz elliye yakın. Yakın, evet.
- Bir tanesi eksik gibi. | 1 | Eksik mi? Nerede? (Yığını iki kere daha saydı, iki ayrı sayı söyledi, güldü.) Şaka yaptım.
# 2 | 20 | bek=7
> Ambardan her ay kırk çuval kayboluyor. Kâğıtta var, ambarda yok. Dört aydır. Anahtar iki kişide: ben ve kâtibim.
- Yıllardır yanınızda olan kâtip mi? | 3 | Otuz dört yıldır. Ona saymayı ben öğrettim. Fasulyeyle. Şimdi fasulyeleri düşünüp duruyorum.
- Anahtarı değiştirin. | 1 | Değiştirdim. Yine kırk.
- Kovun, bitsin. | -2 | Kanıtsız kovulan adam kapıda durur, bakar. Daha pahalı.
> Geceleri çıkıyormuş. Hana gidiyormuş, elinde bir defterle. Benim defterim değil. Bir bak, ne yazıyor.
- Bakarım. Ama gizlice değil, sorarak. | 3 | Nasıl istersen. Hangisi ucuzsa demeyeceğim bu sefer. | iz=yol
- Peşine düşerim. | 1 | Ona bir şey yapma. Yalnız bak. ... Yalnız bak, olur mu? | iz=yol
# 3 | 0 | zn
> Ne gördün? Rakam verme bana. Düz cümle kur.
- Sizin yanlışlarınızı düzeltiyor. İki yıldır. | 4 | (Hiç kıpırdamadı.) Farkı da o kapatmış, cebinden. ... Demek kırk çuval hiç kaybolmamış. Kaybolan başka bir şeymiş. | iz=dogru
- Temiz çıktı. Bir yazım hatasıymış. | 1 | Bir yazım hatası. (Sana uzun uzun baktı.) Kötü tüccar olurdun. Yüzün makbuz gibi, her şey yazıyor. | iz=sakla
- Çuvalları o satıyor. | -5 | Öyle mi. ... Öyle demek. Kâtip! Hayır. Hayır, onu artık çağıramam. Yarın gitsin. | iz=suc
# 4 | 0 | bek=6 ?dogru
> Yedi kere sekiz. Sor bana.
- Yedi kere sekiz? | 2 | (Dudakları oynadı. Pencereye baktı. Uzun sürdü.) Bir şey diyeceğim, gülme: o sayı bir zamanlar bana kendiliğinden gelirdi, kedi gibi.
- Sormam. | 3 | Merhametin doğru yazılmış. Ama yekûn değişmiyor.
> Bu odada herkes benim aklımdan korkar. Aklım gidince geriye ne kalır, onu hesaplayamıyorum. Hiç denememiştim.
- Kimin aç kalacağını hâlâ biliyorsunuz. | 4 | Onu biliyorum. Onu fasulyesiz de biliyorum. ... Bunu bir kâğıda yaz. Unutursam gösterirsin.
- Kâtibiniz yanınıza otursun. | 4 | Yanıma. Aşağıya değil. O zaman herkes görür. Görsün. Yok, dur, bir gece düşüneyim. | iz=yan
- Kimseye belli etmeyin. | 0 | İki yıldır onu yapıyorum. En ağır iş oymuş.
# 4b | 0 | bek=6 ?sakla
> İkiniz de kötü yalan söylüyorsunuz. Kâtibe “ne yazıyorsun geceleri” dedim, “şiir” dedi. Defterin kenarında kırk iki eksi vardı.
- Bağışlayın. Üzülmeyin diye. | 3 | Üzüldüm. Sonra düşündüm: iki kişi bana yalan söylemek için ücret almamış. Bu ilk.
- Artık biliyorsunuz. | 3 | Biliyorum. Bugün biliyorum. Yarın unutursam yine söyle. Yorulma ama. | iz=yan
# 5 | 0 | bek=14 !suc son
~ Masanın yanına ikinci bir sandalye konmuş. Kâtip orada oturuyor, ayağa kalkacak oldu, bey koluna dokundu, oturttu.
> Yeni düzen: rakamı o söylüyor, kararı ben veriyorum. Dün buğdayı kıstı, ben açtırdım. O “zarar” dedi, ben “çocuklar” dedim. İkimiz de haklıydık.
>?yan Bunu sen dedin, hatırlıyorum. Şaşırdım hatırladığıma, deftere yazdırdım.
- Güzel bir ortaklık. | 3 | Kâr payı yok. Zarar payı da yok. İlk defa böyle bir şey imzaladım.
- Cebinden ödediğini geri verdiniz mi? | 4 | Vermedim! (Kâtibe döndü.) Vermedim mi? ... Verdim. İki kere vermişim. İkincisini geri getirmiş, enayi.
> Al bunu. Kalemim. Artık onda bir işim yok, yazım titriyor. Sen kullan. Bir de kese var, saymadım. Hayatımda ilk defa.
- Kalemi alırım, keseyi saymam. | 4 | Sayma. Ben de saymadım. Bakalım ne olacak, meraktan ölüyorum.
- Teşekkür ederim. | 3 | Kâtip, yaz: “Teşekkür etti.” Karşısına bir şey koyma. Öyle kalsın.
# 5b | 0 | bek=14 ?suc son
~ Oda soğuk. Masadaki kâğıtlar karışmış, bazıları iki kere yazılmış.
> Kâtip gideli ambar tutmuyor. Bu ay doksan. Yeni kâtip bana bakıyor, bir şey diyemiyor. Bana bir şey mi söylemek istiyorsun?
- Yanlışlar sizindi. O düzeltiyordu. | 2 | (Bir kâğıdı çevirdi, arkasındaki fasulye lekesine baktı.) ... Nereye gitti, biliyor musun? Ben biliyordum. Dün biliyordum.
- Hayır, bir şey yok. | -4 | Peki. Doksan. ... Ne diyordum? Kırk mıydı?
@bilge | On bir yıllık oyun | zn=ldkus
# 1 | 15 |
~ Pencerenin önünde bir satranç tahtası duruyor. Üstünde ince bir toz var, taşların yeri dışında.
> Dokunma! Affedersin, sesim yükseldi. On bir yıldır süren bir oyun bu. Ayda bir hamle, mektupla.
- Kiminle? | 3 | Bilmiyorum. Bir kere yanlış adrese mektup yazdım, cevap olarak bir hamle geldi. Altında imza yerine küçük bir kuş.
- Kim kazanıyor? | 1 | Bunu soran çok oldu. Kimse “neden” diye sormuyor, onu da ben kendime soruyorum.
- Ayda bir hamle mi? Ben sıkılırdım. | 0 | Ben de ilk yıl sıkıldım. Sonra beklemenin bir tadı olduğunu fark ettim.
# 2 | 20 | bek=8
> Eskiden beni günlerce uyutmazdı. Atını öyle bir yere koyardı ki tahtayı ters çevirip bakardım. İki yıldır kolay yeniyorum. Hiç hoşuma gitmiyor.
- Yaşlanmıştır. | 1 | Ben de yaşlandım, ama yanlışlarım aynı kaldı. Onunkiler yeni. Taze yanlışlar.
- Size acıyordur. | -1 | Acıyan böyle düzgün yanılmaz. Hem acınacak kadar kötü oynamıyorum, sorarım sana.
- Belki artık başka biri oynuyordur. | 4 | (Taşı elinde unuttu.) ... Bunu söyleyince içim neden üşüdü?
> Mektuplar {yer} hanından geliyor. Gidip bakmaya utanıyorum. İnsan on bir yıl sormayınca, on ikincide nasıl sorar?
- Ben sorarım. | 3 | Sor. Ama önce hamlemi ver. Fil, üç kare. Ayıp olmasın. | iz=yol
- Sormayın, oyun bozulur. | 2 | Belki. Yine de git. Bozulacaksa bir sebebi olsun. | iz=yol
# 3 | 0 | zn
> Kuşu gördün mü? ... Dur, hemen söyleme. Önce oturayım.
- Kuşu çizen iki yıl önce ölmüş. Şimdi kızı oynuyor. | 4 | Biliyorum. ... Kuşun kanadı iki yıldır soldan başlıyor. Solak biri, dedim kendime. Sonra sormaya korktum. | iz=soyle
- Selamı var. Biraz hastaymış. | 1 | (Gülümsedi, gözleri gülmedi.) İyi yürekli bir yalan. Kuşun kanadı iki yıldır soldan çiziliyor, evlat. Ben fil değilim ama unutmam. | iz=yalan
- Bunu kendisi yazacak size. | 4 | Kendisi. O hâlde ben bir şey bilmiyorum. Ne güzel, ne zor bir şey bilmemek. | iz=kendi
# 4 | 0 | bek=9
>?kendi Mektup geldi. Bu sefer hamle yok. “Babam öldü, ben oynadım, affedin” yazıyor. Altında kuş yok, adı var: Hacer.
>!kendi Bu ay hamle gelmedi. İlk defa. Tahtanın önünden geçerken ayaklarım yavaşlıyor.
> Şimdi sıra bende. Ne yazayım o kıza? Üç kâğıt ziyan ettim.
- Hamlenizi yazın, altına “sıra sende”. | 4 | (Kalemi eline aldı, iki kelime yazdı, kumladı.) On bir yılda yazdığım en kısa mektup. Titredi elim. | iz=surdur
- Babasının en güzel hamlesini anlatın. | 4 | Yedinci yıl, yağmurlu bir ay. Vezirini verdi bana. Ben sevindim, üç ay sonra anladım... Bunu ona anlatayım, evet. Bunu bilmek ister. | iz=anlat
- Oyunu bırakın, başsağlığı dileyin. | 0 | Doğrusu bu. Usulüne uygun. (Tahtaya baktı.) Usul bazen ne kadar sessiz. | iz=birak
# 5 | 0 | bek=20 ?surdur son
~ Tahtadaki toz silinmiş. Taşların yeri tamamen değişmiş.
> Yendi beni! İki yılda, kimse öğretmeden, babasının eski mektuplarından. Dün atını öyle bir yere koydu ki tahtayı ters çevirdim.
- Mutlusunuz. | 3 | Yenildim, elbette mutluyum! On bir yıldır bunu bekliyordum, iki yıldır da korkuyordum.
- Yeni oyun başlayacak mı? | 4 | Başladı. Bu sefer kuşu ben çizdim. Ördeğe benzedi.
> Sana bu taşı vereyim. Babasının verdiği vezir. Yani benim aldığım. Yani... Hak eden kaybeder bazen, onu hatırlatsın.
- Yanımda taşırım. | 4 | Cebinde taşı. Kötü bir karar vereceğin gün eline gelir, bilirsin.
- Bu onun olmalı. | 4 | (Durdu.) Evet. Tabii ki onun. Bak, beni yine yendiler bugün.
# 5b | 0 | bek=20 ?anlat son
> Kız cevap yazdı. Dört sayfa. Babasını kimse ona anlatmamış, herkes “iyi adamdı” deyip geçmiş. Vezirini neden verdiğini sormuş.
- Ne yazdınız? | 4 | “Çünkü bana güzel bir oyun borçluydu.” Yalan değil. Belki tamamı da değil. Şimdi ayda iki mektup geliyor, hamlesiz.
- Tahtayı kaldırdınız mı? | 3 | Hayır. Orada duruyor, son hâliyle. İki kişi bakınca oyun bitmiyormuş, onu öğrendim.
# 5c | 0 | bek=20 ?birak son
~ Tahta dolabın üstüne kaldırılmış. Pencerenin önü boş ve fazla aydınlık.
> Başsağlığını yolladım. “Teşekkür ederim” diye bir satır geldi. Altında kuş vardı, bitmemiş, yalnız kanadı.
- Bir hamle yollayın yine de. | 3 | (Dolaba baktı.) Merdiven getirsinler bana. ... Yok, sen boyun uzunsun, sen al.
- Zamanla geçer. | 0 | Geçer. En çok ona üzülüyorum ya.
@sen | Kapıdaki kâğıt | zn=ldcomlek
# 1 | 15 |
~ Elinde buruşuk bir kâğıt var. Seni görünce arkasına sakladı, sonra dayanamadı, çıkardı.
> Bunu gece şehir kapısına yapıştırmışlar! Benim için! Burnumun şehre benden önce girdiğini yazmışlar. Ölçtüm, doğru.
- Kim yazmış? | 1 | Kimse bilmiyor! Dördüncüsü bu. Muhafız başı köpürüyor. Ben de köpürüyorum. Bak, köpürdüm. (Köpürmemişti.)
- Fena yazmamış. | 3 | Değil mi! Üçüncüsü daha iyiydi. Yani... daha ayıptı. Çok ayıp. Ezberimde.
- Ağır bir suç bu. | -1 | Burnuma mı? Burnum şikâyetçi değil.
# 2 | 20 | bek=6
> Kapıyı kapat. Sana bir şey söyleyeceğim, sesini çıkarma. İlk dördünü ben yazdım.
- Kendinize mi?! | 3 | Şşş! Kendime! Ötekiler korkudan söylemiyor, bari doğru düzgün yazılsın dedim. Gece pazarda durup dinliyorum, nereye gülüyorlar diye.
- Anlamıştım. | 4 | Anladın mı? Nereden? Burundan mı? Burun fazlaydı, biliyordum, burun fazlaydı.
> Bu sabah beşincisi çıktı. (Kâğıdı uzattı, bu sefer gülmüyordu.) “Kazlarını saydın bey, oğullarımızı saymadın.” Bunu ben yazmadım.
- (Sus.) | 4 | Gülen olmamış. Herkes okuyup başka tarafa bakmış. Ben de baktım. Sıra bana gelince ben de baktım.
- Muhafız başı bulur onu. | -1 | Bulur. İşte ondan korkuyorum. O bulursa ip bulur yanında.
- Haklı mı? | 3 | Haklı. Haklı olduğu için komik değil. Ben haklı olan yeri hep atlıyorum, fark ettin mi?
> Muhafız başından önce bul şunu. Pazarda çömlek satan bir adam okurken elini yüzüne kapamış. Handa kalıyormuş. Ona bir şey olmasın.
- Bulurum. | 3 | Benden geldiğini söyleme. Yok, söyle. Yok... Sen bilirsin. | iz=yol
- Bulunca ne diyeyim? | 3 | Ne diyeceğimi bilsem kâğıda yazardım. Kapıya yapıştırırdım. | iz=yol
# 3 | 0 | zn
>?gelir Geldi! Karşıma oturdu, tek laf etmedi. Ben üç fıkra anlattım. Üçüncüde “bitti mi” dedi. Hayatımda kimse bana böyle güzel vurmadı.
>?yazar Kâğıt istemiş, öyle mi? Benden kâğıt istemiş! Üç top yolladım. Muhafız başına da “mürekkep dökülmesin” dedim, anlamadı.
>?gitti Gitti demek. İyi. Sağ olsun da uzak olsun. (Kâğıdı dörde katladı, göğsüne koydu.) Bunu kim cevaplayacak şimdi?
- İki oğlu varmış. Dönmemişler. | 4 | Adları? ... Dur, söyleme bana, ben kendim bakacağım. Bir liste vardı. O listeyi en alta koymuştum, bilerek.
- Size kırgın, düşman değil. | 3 | Aradaki farkı ben bilirim. Düşman güldürülür. Kırgın güldürülmez, denedim, evde de olmadı.
# 4 | 0 | bek=6
> Kapıya cevap yazacağım. Altıncı kâğıt. Üç gecedir uğraşıyorum, elim hep şakaya gidiyor. Ne yazsam?
- Dönmeyenlerin adlarını. Yalnız adları. | 4 | Yalnız ad. Altına hiçbir şey. ... Kırk üç tane. Bir kapı alır mı? Alır. Küçük yazarım. Yok, küçük yazmam. | iz=adlar
- Bir şey yazmayın. Boş kâğıt, yanına bir kalem asın. | 4 | (Ağzını açtı, kapadı.) Boş kâğıt. Ya hiç kimse yazmazsa? Ya herkes yazarsa? İkisi de korkunç! Asıyorum. | iz=bos
- Güzel bir şaka yazın, unutulsun. | -2 | Şaka. Evet. Onu biliyorum yapmayı. (Kalemi aldı, hemen yazdı, yüzü hiç oynamadı.) | iz=saka
# 5 | 0 | bek=14 ?adlar son
> Bütün gün kapının önünde durdular. Kimse yüksek sesle okumadı, parmakla okudular. Bir kadın bir harfi düzeltti. Yanlış yazmışım. Teşekkür ettim.
- Çömlekçi gördü mü? | 4 | Gördü. Altına küçük bir şey çizmiş. Kaz. (Güldü, sonra gözünü sildi, sonra yine güldü.) Beni affetmedi, ama kaz çizdi.
- Muhafız başı ne dedi? | 3 | Başlığını çıkarıp geçti. On yıldır başının kel olduğunu bilmiyordum. Meğer ondan sinirliymiş.
> Kâğıt orada kalacak. Yağmur yiyince yenisini yazacağım, kendi elimle. Sen de şunu al: ilk dördü. Kimseye okuma. Yani... burunluyu okuyabilirsin.
- Burunluyu her handa okurum. | 4 | Burnum senden önce varır, merak etme!
- Saklarım. | 3 | Sakla. Bir gün çok ciddi olursam karşıma geçip oku.
# 5b | 0 | bek=14 ?bos son
~ Masanın üstü kâğıt dolu. Kimi yarım satır, kimi iki yüzlü.
> Herkes yazmış! Biri kuyudan, biri kayınbiraderinden şikâyet etmiş. Biri yalnız “iyiyim” yazmış, altına “sormadınız ama” demiş. Üç gecedir okuyorum.
- Çömlekçi ne yazmış? | 4 | İki ad. Oğullarının. Üstüne de “şimdi say” yazmış. Saydım. İki. Sonra ötekilere geçtim, kırk üçe kadar.
- Hepsine cevap mı vereceksiniz? | 3 | Kuyuyu kazdırdım bile! Kayınbirader zor. Ona bir kaz yolladım.
> Kalem kapıda asılı duracak. Çalarlar dediler, üç kere çaldılar, dördüncüyü geri getirmişler. İçinde mürekkebiyle.
- Bu şehir size benziyor. | 4 | Eyvah. Burnu da mı?
- Güzel fikirdi. | 3 | Senin fikrindi! Ben altına kendi adımı yazdım ama, bey olmanın bir faydası olsun.
# 5c | 0 | bek=14 ?saka son
~ Pencereden kapı görünüyor. Kâğıt hâlâ orada, önünden geçen yok.
> Güldüler. İki kişi. Sonra kâğıda baktılar, sonra bana baktılar, ilk defa ben bir şakaya pişman oldum. Çömlekçi tezgâhını toplamış.
- Altına adları yazın, geç değil. | 3 | (Kalemi aldı, bıraktı, yine aldı.) Sen söyle, ben yazayım. Birinciyi biliyorum. Birinciyi hep biliyordum.
- Olur böyle şeyler. | -1 | Olur. (Güldü. Sesi vardı, yüzü yoktu.) Sana kazı anlatmış mıydım?
`;
/* şehir dışı (ya da handaki) sahneler; {ld} beyin adı, {yd} "Sofya'da" */
window.LDERT_ZN={
ldyunus:{isim:'On yedinci adam',uzak:1,ip:['{yd} hanında topal Yunus’u bul','{ld} yalnız yaşayıp yaşamadığını soruyor.'],
 d:{yer:'han',c:1,davet:'Ocağın yanında odun taşıyan bir adam var. Sol ayağını sürüyor. Hancı ona “Yunus” diye seslendi.',kim:'Yunus|Hanın oduncusu',tip:'tuccar',rol:'koylu',yas:47,a:{
  bas:['Beyin adını duyunca kucağındaki odunu yavaşça yere indirdi, tek tek.','Beni mi arıyor, ölümü mü? İkisi başka cevap ister.',[['Yaşayıp yaşamadığını soruyor. O kadar.','anlat'],['Seni kaçak yazmış. Pişman.','pisman'],['Yanlış kişi, kusura bakma.','yanlis']]],
  anlat:['Ayağına baktı.','Bize sabaha kadar dayanın dedi. Sabah oldu, gelmedi. “Kar vardır” dedik. Öğlene kadar tuttuk. Sonra tutacak kimse kalmadı, ben kaldım. Köylüler kızakla indirdi beni.',[['Bunu ona kendin söyle.','getir'],['Ona ne söylememi istersin?','haber']]],
  pisman:['Güldü, ağzının bir yanıyla.','Biliyorum kaçak yazdığını. Yedi yıl adımı söyleyemedim. ... Yine de “kar vardı” dedim herkese. Onun için de söyledim, kendim için de.',[['Gel, birlikte gidelim.','getir'],['Ona ne söylememi istersin?','haber']]],
  getir:['Odunları ocağın yanına dizdi, düzgün, sanki dönmeyecekmiş gibi.','Bir çivi çakmış mı benim için? Çakmıştır, o adam çakar. Ben gidip onu sökeyim. Yaşayan adamın duvarda işi ne?',0,{git:'son',is:function(v){v.r='getir';}}],
  haber:['Bir odun aldı, tarttı, ocağa attı.','Öğlene kadar tuttuklarını söyle. Sabah dediydi ya, öğlene kadar. Bunu bilsin. Gerisi bende kalsın.',0,{git:'son',is:function(v){v.r='haber';}}],
  yanlis:['Odunları yeniden kucağına aldı.','Yanlış kişi. Evet. (Üç adım gitti.) Kapıdan çıkarken ona de ki... Yok. Yanlış kişiyim ben.',0,{git:'son',is:function(v){v.r='bos';}}]}}},
ldkatip:{isim:'İkinci defter',ip:['{yd} handa kâtibi bul','Geceleri bir defterle oturuyor. {ld} ne yazdığını merak ediyor.'],
 d:{yer:'han',c:1,davet:'En dipteki masada beyin kâtibi oturuyor. Önünde iki defter, bir avuç kuru fasulye var.',kim:'Kâtip Salih|Beyin kâtibi',tip:'tuccar',yas:41,a:{
  bas:['Seni görünce defteri kapattı, sonra yorgun yorgun yine açtı.','O mu yolladı? ... Oturun. Zaten birine söylemem gerekiyordu, fasulyeler dinliyor ama cevap vermiyor.',[['Ne yazıyorsun?','yaz'],['Kırk çuval nerede?','cuval']]],
  yaz:['İki defteri yan yana koydu. Aynı sayfa, iki ayrı toplam.','Bu onun yazdığı. Bu doğrusu. İki yıldır sayılar ona oyun ediyor. Önce ayda bir, şimdi her sayfa. Gece düzeltip sabah yerine koyuyorum.',[['Farkı kim ödüyor?','fark'],['Neden ona söylemedin?','neden']]],
  cuval:['Acı acı güldü.','Hiç olmadılar ki. Beş yerine altı yazıyor, sonra altıncıyı ambarda arıyor. Ben de buğday alıp koyuyordum. Param kırk çuvalda bitti.',[['Neden ona söylemedin?','neden'],['Kendi cebinden mi?','fark']]],
  fark:['Omuz silkti. Ceketinin dirseği yamalıydı.','Evlenecektim. Gelecek yıl evlenirim. Kız da bunu üçüncü duyuşu.',[['Artık yalnız taşıma bunu.','son1']]],
  neden:['Bir fasulyeyi masanın üstünde yuvarladı.','Bana saymayı bunlarla öğretti. Yedi yaşındaydım, kimse adımı bilmiyordu, o “üç” dedi, ben “dört” dedim, güldü. Şimdi ona “dört değil, üç” nasıl derim?',[['Bunu ben söyleyebilirim.','son1'],['Belki o da biliyordur.','son1']]],
  son1:['İkinci defteri sana uzattı, son anda geri çekti.','Nasıl isterseniz öyle söyleyin. Yalnız bana kızmasın demeyin. Kızsın. Kızarken hiç yanlış yapmıyor.',0,{git:'son',is:function(v){v.r='kat';}}]}}},
ldkus:{isim:'Kuş imzası',uzak:1,ip:['{yd} hanında satranç mektuplarını kimin yolladığını bul','İmza yerine küçük bir kuş çiziyor.'],
 d:{yer:'han',c:1,davet:'Pencere kenarında genç bir kadın iplik sarıyor. Önündeki kâğıtta küçük bir kuş var, mürekkebi yaş.',kim:'Hacer|İplikçinin kızı',tip:'kiz',yas:24,a:{
  bas:['Kâğıdı eliyle örttü, mürekkep avucuna bulaştı.','Fil, üç kare mi? ... Demek sizsiniz. Yani o yolladı sizi. Kızgın mı?',[['Merak ediyor. On bir yıldır.','baba'],['Kuşu sen mi çiziyorsun?','kus']]],
  baba:['İpliği bileğine doladı, çözdü, yine doladı.','On bir yıl onunla babam oynadı. İki yıldır ben. Babam giderken “sıra bende” dedi, son sözü bu. Ben taşların nasıl yürüdüğünü bilmiyordum, eski mektuplardan çıkardım.',[['Neden yazmadın öldüğünü?','neden'],['İki yılda bunu tek başına mı öğrendin?','ogren']]],
  kus:['Avucundaki kuş izine baktı.','Babamınki daha güzeldi. Ben solağım, kanadı ters çıkıyor. Fark etmez sandım.',[['Baban nerede?','baba']]],
  neden:['Sesi alçaldı.','Yazarsam oyun biter. Babamdan bir tek o oyun kaldı. Ayda bir kere evde “sıra bizde” diyoruz annemle, sanki...',[['Sürdür. O da istiyor.','surdur'],['Ona sen yaz. Kendi adınla.','kendi'],['Ben söylerim, sen yorulma.','soyle']]],
  ogren:['İlk defa gülümsedi.','Yanlışlarımı görmüşsünüzdür. Geçen kış vezirimi kaptırdım, bir hafta yemek yemedim. Ama bir planım var, üç ay sonra anlayacak.',[['Sürdür. O da istiyor.','surdur'],['Ona sen yaz. Kendi adınla.','kendi']]],
  surdur:['Kâğıdı kuruladı, katladı, sana uzattı.','At, iki ileri bir yana. Bunu görünce tahtayı ters çevirir. Babam öyle derdi.',0,{git:'son',is:function(v){v.r='sur';}}],
  kendi:['Kuşun yanındaki boşluğa uzun uzun baktı.','Adımı yazınca kuşa gerek kalmaz. ... Yazarım. Bana birkaç gün verin, iyi bir cümle bulayım.',0,{git:'son',is:function(v){v.r='ken';}}],
  soyle:['Başını salladı, ipliğe döndü.','Olur. Siz söyleyin. Yalnız “kötü oynuyordu” demesin arkamdan.',0,{git:'son',is:function(v){v.r='soy';}}]}}},
ldcomlek:{isim:'Beşinci kâğıt',ip:['{yd} handa çömlekçiyi muhafız başından önce bul','Beşinci kâğıdı o yazmış olabilir.'],
 d:{yer:'han',c:1,davet:'Köşede bir adam kırık bir testiyi yapıştırıyor. Parmaklarında çamur var, birinde mürekkep.',kim:'Bekir|Çömlekçi',tip:'tuccar',rol:'koylu',yas:52,a:{
  bas:['Mürekkepli parmağını avucuna sakladı, sonra vazgeçti.','İpi getirdiniz mi, yoksa önce soru mu soracaksınız?',[['Bey yolladı. İp değil, merak yolladı.','bey'],['Muhafız başı seni arıyor, vaktin az.','kac'],['İlk dördünü de sen mi yazdın?','dort']]],
  dort:['Testiyi dizine koydu.','Yok. Onlara güldüm ben. Karım da güldü. İki yıldır ilk defa güldü. Sonra sustu, “oğlanlar da gülerdi” dedi. O gece yazdım beşinciyi.',[['Oğullarına ne oldu?','ogul']]],
  bey:['Kaşını kaldırdı.','Merak mı? Bizim bey merak etmez, güler. Kızmıyorum. Benim de bir testim vardı, içi boştu, en çok o ses çıkarırdı.',[['Oğullarına ne oldu?','ogul'],['Gel, bunu ona söyle.','gelir']]],
  ogul:['Çatlağa çamur sürdü, düzledi, bozdu, yine düzledi.','İkisi birden yazıldı. Bey yazarken gülümsemiş, küçüğü eve gelip taklidini yaptı, çok güldük. Dönen arkadaşları kazanı getirdi. Kazan bizimdi.',[['Gel, bunu ona söyle.','gelir'],['Yazmaya devam et. Kâğıdı ben bulurum.','yazar'],['Şehirden çık, seni bulmasınlar. (60 akçe ver)','gitti','60']]],
  kac:['Hiç acele etmedi.','Arasın. Ben kaçacak yaşta değilim, testi de kurumadı.',[['Şunu al, bir süre uzak dur. (60 akçe ver)','gitti','60'],['Oğulların için mi yazdın?','ogul']]],
  gelir:['Testiyi pencerenin önüne koydu, kurusun diye.','Gelirim. Ama gülmem, onu baştan söyleyin.',0,{git:'son',is:function(v){v.r='gelir';}}],
  yazar:['Parmağındaki mürekkebe baktı.','Kâğıt pahalı. Bir de iri kalem, gözüm seçmiyor. ... Bey verir mi dersiniz? Verirse yazarım. Ama hoşuna gideni değil.',0,{git:'son',is:function(v){v.r='yazar';}}],
  gitti:['Parayı saymadı, karısının mendiline sardı.','Kız kardeşim var köyde. Orada dururuz biraz. Kapıdaki kâğıt kalsın ama. O bir yere gitmesin.',0,{para:-60,git:'son',is:function(v){v.r='gitti';}}]}}}};
