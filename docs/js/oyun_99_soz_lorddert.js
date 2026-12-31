/* BEYLERİN KENDİ DERTLERİ: sözler (kuralı oyun_99_lorddert.js'te; Ömer, 31 Aralık).
   @kısa ad | hikâyenin adı | kim=şehir ya da b:savaş beyi | ses=ağız | zn=sahne
   # ad | en az ilişki | bek=gün [?iz] [!iz] [zn] [son]     bölüm; şartı tutan ilk görülmemiş bölüm açılır. zn: sahne, is: verilen görev bitmeden açılmaz (sonucu yapti ya da olmadi izidir)
   > beyin sözü · ~ anlatım · >?iz ya da >!iz yalnız o iz varsa/yoksa · (karşılık ~ ile başlarsa söz değil anlatımdır) · - [?iz ya da !iz] cevap | puan | karşılığı | iz=ad  is=mektup|cete (gerçek görev)  mal=bugday:5  para=-120  dama=2 (izi dmy ya da dmk)
   Bir bölümde birden çok söz-cevap turu olabilir. Yalnız adı uydurma beylere bağlanır; burada geçen kişiler de uydurmadır. Önceki sahnelerdeki benzetmeler tekrar edilmez.
   Savaş beyi (oyun_13 BEY: şehri olmayan klan sahibi) oyuncuya da oyuncu ona da “sen” der. */
window.LDERT_SOZ=`
@sert | Duvardaki çiviler | kim=konya | ses=sert | zn=ldyunus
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
@hesap | Kırk çuval | kim=selanik | ses=hesap | zn=ldkatip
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
@bilge | On bir yıllık oyun | kim=edirne | ses=bilge | zn=ldkus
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
@sen | Kapıdaki kâğıt | kim=belgrad | ses=sen | zn=ldcomlek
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
@trabzon | Kıl payı terazi | kim=trabzon | ses=hesap
# 1 | 15 |
~ Masada iki ağırlık duruyor. İkisi de birer okkalık, ikisi de aynı damgalı.
> Birini sağ eline al, birini sol eline. Hangisi ağır?
- Sağdaki. | 3 | Bir kıl payı. Yirmi iki yıldır bu şehir soldakiyle tartıyor. Soldaki benim damgam.
- Aynı bunlar. | 1 | Ben de yirmi iki yıl öyle dedim. Bir çocuk söyledi doğrusunu, şeker alırken.
> Kıl payı, günde dokuz yüz tartı, yirmi iki yıl. Hesabı yaptım. Bütün şehir bana iki gemi dolusu buğday kaptırmış, haberi yok.
- Haber verin. | 3 | Verirsem yarın kapıda olurlar. Vermezsem yarın da tartarlar. İkisi de yarın.
- Kimse fark etmemiş, bırakın. | -3 | Fark etmeyeni çalmak daha kolay, daha hafif değil.
# 2 | 15 | bek=5
> Bütün ağırlıkları yeniden döktüreceğim. Damga ustası dört demir istiyor. Hazineden alsam yazmam gerek, yazsam sebebini sorarlar.
- Demir benden. | 4 | (Demirleri tek tek saydı, bir daha saydı, utandı.) Alışkanlık. Karşılığını yazmıyorum. İlk defa bir şeyi yazmıyorum. | mal=demir:4 iz=demir
- Sebebini yazın, hazineden alın. | 3 | “Bey yanlış tartmış.” ... Yazdım. Elim o kadar da titremedi. | iz=yazdi
> Peki yenileri pazara nasıl koyayım? Gece sessizce mi, gündüz davulla mı?
- Gündüz. Eskisini de yanına koyun. | 4 | İkisini yan yana. Herkes eline alsın, tartsın. ... Cesur bir masraf. Tamam. | iz=acik
- Gece. Şehir uyanınca düzelmiş olsun. | 1 | Sessiz düzeltme. Kimseye zararı yok, yalnız bana bir uyku borcu yazar. | iz=gizli
# 3a | 0 | bek=8 ?acik
~ Pencerenin altından uğultu geliyor. Tüccarlar kepenk indirmiş.
> Halk değil, tüccarlar kızdı! Yirmi iki yıl benim yanlışımla kazanmışlar, şimdi kârları kıl payı eksildi. Dükkân açmıyorlar. Ne yapayım?
- Yirmi iki yılın hesabını onlara gösterin. | 4 | İki gemi buğday, altına da adları. ... Bu hesabı okuyunca kepenkleri kendileri kaldırır. | iz=hesap
- Bekleyin. Kapalı dükkân kazanmaz. | 3 | Üçüncü gün açarlar. Dördüncü gün hep açtılar bilirim. Ama üç gün kim ekmek satacak? Ben mi? ... Ben. | iz=bekle
- Eski ağırlığa dönün. | -4 | Olmaz. Elim artık farkı biliyor. Elime bunu unutturamam.
# 3b | 0 | bek=8 ?gizli
> Üç gün kimse anlamadı. Dördüncü gün bir kadın geldi, “bu hafta ekmek neden büyük” diye sordu. Ne diyeceğimi bilemedim.
- Doğrusunu söyleseydiniz. | 3 | Söyledim. Bir tek ona. Eve gitti, kocasına anlattı. Kocası tellal. | iz=duyuldu
- “Bereket” deseydiniz. | 0 | Dedim. “Yirmi iki yıldır neredeydi” dedi. Kadınlar hesap biliyor.
# 4 | 0 | bek=12 son
~ Pazarın ortasında eski ağırlık bir taşın üstüne çakılmış. Çocuklar üstüne basıp geçiyor.
>?acik Üstüne “Bu kadar” yazdırdım. Gelen soruyor, geçen anlatıyor. Artık benim yerime şehir hatırlıyor.
>?gizli Sonunda herkes duydu, ben de kaçmayı bıraktım. Üstüne “Geç oldu” yazdırdım. Kısa ve doğru.
- İki gemi buğdayı geri verecek misiniz? | 4 | Her yıl bir fırın bedava yakacak. Kırk yılda biter. Hesapladım, ben görmem. Olsun, defter görür.
- Size güvenen artmış mı? | 3 | Azaldı. Ama artık ne kadar güvendiklerini biliyorum. Önceden yalnız sanıyordum.
@sofya | İki mahallenin kuyusu | kim=sofya | ses=bilge
# 1 | 15 |
~ Salonda iki ihtiyar oturuyor. Aralarında bir sandalye boş, ikisi de o boş sandalyeye bakıyor.
> İyi ki geldin. Yukarı mahalle “kuyuyu dedemiz kazdı” diyor, aşağı mahalle “ipini dedemiz bağladı”. On yıldır aynı cümle. Sen olsan ne sorardın?
- Kuyuda su var mı? | 4 | (İki ihtiyar aynı anda sustu.) Bak bunu on yılda kimse sormadı. Biri de çıkıp “vardır herhalde” dedi.
- İlk kim gelmiş oraya? | 1 | Bunu sorarsan akşama kadar buradayız. Ben sordum, üç gün sürdü, mezar taşlarına kadar gittik.
- İkinci bir kuyu kazın. | 2 | Önerdim. İkisi de “biz onu istemeyiz” dedi. İlk defa bir konuda anlaştılar.
> Yukarıdakiler sabah gidiyor, aşağıdakiler akşam. Birbirini görmesinler diye. Geçen ay bir çocuk susuz kalmış, sırası değilmiş.
- Çocuğa sıra mı olur? | 4 | Olmaz. Bunu burada söyle, ihtiyarlar duysun. ... Duydular. Bak, ikisi de ayakkabısına bakıyor.
- Kural kuraldır. | -2 | Kural su içmez, çocuk içer.
# 2 | 15 | bek=4
> Bir kuyu ustası varmış, taşa kulağını dayar, suyu dinlermiş. Çağırmak istiyorum. Mektubu götürecek biri lazım.
- Ben götürürüm. | 3 | Götür. İçine “acele” yazmadım. Su işi aceleyi sevmez, ama sen acele et. | is=mektup iz=usta
- Adam yollayın, masrafı benden. (120 akçe) | 3 | İnce düşündün. İki mahalleden birer kişi yollayacağım, yolda konuşmak zorunda kalsınlar. | para=-120 iz=yolcu
# 3 | 0 | is bek=6
>?olmadi Mektup varmamış. Olsun, iki ihtiyar kendileri gitmiş ustayı bulmaya, birbirinden gizli. Hanın kapısında karşılaşmışlar.
> Usta indi, çıktı, güldü. “Su bol” dedi, “ama dibi taş dolu”. İki mahalle de geceleri ötekinin suyu bulansın diye taş atıyormuş. On yıldır.
- İkisi de mi? | 3 | İkisi de. Aynı kuyuya, aynı taşı. Usta “bir de çıkarsanız ev yapılır” dedi.
- Cezalandırın. | -1 | Neyle? On yıl bulanık su içmişler. Ceza önce gelmiş.
> Şimdi bunu ikisine de ben söyleyeceğim. Ayrı ayrı mı söylesem, birlikte mi?
- Birlikte, kuyunun başında. | 4 | Kuyunun başında. Taşlar da orada dursun. ... Belki söylememe gerek kalmaz. | iz=birlik
- Ayrı ayrı. Utanmasınlar. | 2 | Utanmasınlar, ama bilsinler. Uzun yol, yumuşak yol. | iz=ayri
# 4 | 0 | bek=10 ?birlik son
> Taşları görünce önce sustular. Sonra yukarı mahallenin ihtiyarı bir taş aldı, “bu benimki” dedi. Öteki “hayır, o benim” dedi. Kavga çıkacak sandım. Güldüler.
- Kuyu kimin oldu? | 4 | Taşlardan bir oturak yaptılar başına. Üstüne kimse ad yazmadı. Çocuklar “bizim” diyor, hangi mahalle olduklarını söylemeden.
- Başardınız. | 3 | Ben bir şey yapmadım. Bir soru vardı, onu da sen sordun.
# 4b | 0 | bek=10 ?ayri son
> İkisi de inkâr etti. Ertesi gece ikisi de gizlice gidip kendi taşını çıkarmış. Birbirini görmüşler, görmemiş gibi yapmışlar. Su iki gündür berrak.
- Barıştılar mı? | 3 | Hayır. Ama aşağı mahalle sabahları bir kova dolu bırakıyormuş, yukarıdakiler görsün diye değil, “unutmuş”.
- Yeter de artar. | 3 | Yeter. İnsan bazen barışmaz, yalnız taş atmayı bırakır.
@ankara | Davul savaşı | kim=ankara | ses=sen
# 1 | 15 |
> Davulumuzu çaldılar! Şehrin davulunu! Koca davul! Gece dört kişi gelmiş, kapıya da kâğıt bırakmış: “Çok gürültü ediyordunuz.”
- Kim yapmış? | 1 | Yan sancağın beyi. Çocukluk arkadaşım. Geçen yıl ben onun bayrağını çalmıştım, yastık yaptırdım. Rahat yastık.
- Savaş sebebi bu. | 3 | Değil mi? Ordu mu yürütsem! Yok, ordu davulsuz yürümüyor. Kurnaz herif.
> Karşılık vermem lazım. Şehrin onuru! Ne çalalım ondan?
- Kapısını. Bütün kapıyı. | 4 | (Gözleri büyüdü.) Kapıyı! Sabah kalkacak, şehir açık! Yok, dur, ayıp olur. Hem taşıması zor. Ama çok güzel fikirdi. | iz=kapi
- Hiçbir şey. Fatura yollayın. | 3 | Fatura! “Bir davul, kirası günlük iki akçe, sessizlik bizden.” Kâtip! Mürekkep! | iz=fatura
- Oturup konuşun. | 0 | Konuşmak mı? Otuz yıldır ilk defa bu kadar iyi anlaşıyoruz, bozma.
# 2 | 15 | bek=4
> Savaş ilanını yazdım. Resmî. Mühürlü. İçinde üç hakaret, bir tarif var. Köfte tarifi, o konuda ciddiyim. Kim götürür?
- Ben götürürüm. | 4 | Ciddi yüzle ver. Gülersen savaş düşer. | is=mektup iz=ilan
- Güvercinle yollayın. | 1 | Güvercin mi? O herif yer onu. Peki, bir atlı yollarım, güvenli olsun. | iz=ilan
# 3 | 0 | is bek=6
~ Bu sefer ayakta. Elinde açılmış bir mektup var.
> Cevap geldi. Gülmedim. Sen de gülme. “Kulaklarım gidiyor” yazmış. “Bir tek davulu duyuyorum artık. Geceleri yanına oturup vuruyorum.”
- (Sus.) | 4 | Bana söyleyememiş. Bana! Köfte tarifini söyler de bunu söyleyemez. Eşek.
- Demek o yüzden çalmış. | 3 | “Çok gürültü” yazmış bir de. Kâğıdı yeniden okudum, harfler titrek. İlk okuduğumda gülmüştüm.
> Ne yapayım? Davulu istesem alçaklık, istemesem “neden istemiyorsun” der, anlar bildiğimi.
- Gidin, birlikte çalın. | 4 | İki yaşlı bey, bir davul, gece yarısı. O şehrin halkı bize ne yapar? ... Gidiyorum. | iz=git
- Şakaya devam edin. Bir davul daha yollayın. | 4 | “Bu daha gürültülü, bunu da çalın bari.” Anlar. Anlar ama ağlamak zorunda kalmaz. Bu iyi. | iz=davul
- Hekim yollayın. | 1 | Hekimi kovar. Sonra bana kızar. Sonra davulu geri yollar, asıl kötüsü o.
# 4 | 0 | bek=10 ?git son
> Üç gece çaldım orada. Ellerim su topladı. Üçüncü gece elini davula koydu, “dur” dedi, “seni duydum, davulu değil”.
- İyi etmişsiniz. | 4 | Dönüşte bayrağını geri verdim. Yastık hâliyle. İçinde kuş tüyü var artık, dalgalanmıyor, uçuyor.
- Halk ne dedi? | 3 | İkinci gece bir çocuk kaşık getirdi, eşlik etti. Üçüncü gece kırk kaşık vardı.
# 4b | 0 | bek=10 ?davul son
> Teşekkür etmedi! Karşılığında bir horoz yollamış. Sağır horoz. Öğlen ötüyor. Kâğıtta “ödeştik” yazıyor.
- Anladı mı bildiğinizi? | 4 | Kâğıdın altında bir satır daha vardı, küçük: “İkisini birden vurunca seninkini seçiyorum.” Anladı.
- Horoz ne oldu? | 3 | Seviyorum onu. Ben de öğlen kalkıyorum zaten.
# 4c | 0 | bek=10 !git son
> Bir şey yapmadım. Davul orada kaldı. Bizim şehir sessiz, ben de geceleri dinliyorum, duyuluyor mu diye. Çok uzak. Duyulmuyor.
- Hâlâ gidebilirsiniz. | 4 | (Kapıya baktı, çizmelerine baktı.) Çizmelerim nerede? Neden hep sen gelince kalkıyorum ben bu sandalyeden?
- Yazın bari. | 2 | Yazarım. Büyük harflerle.
@izmir | Bir kişilik af | kim=izmir | ses=bilge
# 1 | 15 |
> Her bahar zindandan bir kişiyi bırakırım. Yalnız birini. Kâtip üç ad getirdi. Üç yıldır tek başıma seçiyorum, üç yıldır kötü uyuyorum.
- Neden yalnız bir kişi? | 3 | Benden önceki öyle yapmış. Neden diye sordum, “kapı ağır” demişler. Ağır olan kapı değilmiş.
- Kimler var? | 2 | Otur, anlatayım. Sen de kötü uyu biraz.
> Birincisi ekmek çalmış, dört kere. İkincisi bir adamı öldürmüş, on yıldır her sabah avluyu süpürüyor, kimse söylemeden. Üçüncüsü hiç konuşmuyor. Defterde suçu da yazmıyor.
- Ekmek çalanı bırakın. | 2 | En hafifi. Bakalım dışarısı ona ne kadar ağır gelecek. | iz=hirsiz
- Avluyu süpüreni. | 2 | On yıl. Öldürdüğü adamın bir kardeşi var, onu da düşüneceğim bu gece. | iz=supuren
- Suçu yazmayanı. | 2 | Defterin sustuğu yerde ben de susmuştum. Peki. O çıksın. | iz=susan
# 2a | 0 | bek=9 ?hirsiz
> Senin ekmekçi bir hafta dayandı. Kimse iş vermemiş, zindandan çıkmış diye. Şimdi bir çeteyle yol kesiyormuş. Kötü mü seçtik?
- Çeteyi dağıtır, onu geri getiririm. | 4 | Getir. Döverek değil. Ekmek ver önce, sonra sor. | is=cete iz=cete
- Ona iş verecek birini bulalım. | 4 | Bir fırıncı var, yaşlı, eli tutmuyor. “Çalarsa çalsın” dedi, “nasılsa bayatı bana kalıyor”. | iz=firin
- Demek ki hırsızmış. | -3 | Demek ki açmış. İkisi yazılırken benzer, okunurken değil. | iz=birak
# 2b | 0 | bek=9 ?supuren
> Ölenin kardeşi geldi. Bağırmadı. Avluya baktı, “temiz” dedi. Sonra “onu görmek istiyorum” dedi. Elini kuşağından çekmiyordu.
- Görüşsünler. Siz de yanlarında durun. | 4 | Yanlarında. Araya girmeden. En zor durulan yer orasıdır. | iz=gorus
- Göndermeyin, kan çıkar. | 1 | Çıkabilir. O zaman ikisi de ömrünce kapıya bakar. Ama bugün kimse ölmez. | iz=ayir
# 2c | 0 | bek=9 ?susan
> Suskun adam kapıdan çıkmıyor. Üç gündür eşikte oturuyor. Adını buldum sonunda: tanıkmış. Suçlu değil, tanık. On dört yıl önce “beklesin” demişler, unutmuşlar.
- On dört yıl mı? | 3 | On dört. Ben sekiz yıldır buradayım. Sekizi benim.
- Ona bir şey borçluyuz. | 4 | Borç küçük kalır yanında. Neyi geri verirsin, on dört baharı mı? Söyle, ne vereyim?
> Yanına oturdum bugün. Konuşmadık. Sence ne lazım ona?
- Neyi beklediğini sorun. | 4 | Beklediğini... Mahkemeyi bekliyor hâlâ. Tanıklığını söylemek için. ... O mahkemeyi kurarım ben. | iz=mahkeme
- Bir ev, bir maaş. | 1 | Verdim. Anahtarı aldı, eşiğe koydu, yanına oturdu. | iz=ev
# 3a | 0 | is bek=6 ?cete son
>?yapti Çete dağılmış, senin ekmekçi sepetle geldi. Çaldığı ekmeklerin parasını getirmiş, akçe akçe. Dördü eksikti. “Onları yedim” dedi.
>?olmadi Çete yerinde duruyor, ama ekmekçi kendi dönmüş, gece, tek başına. “Yol kesmeyi beceremedim” dedi. Mutfağa aldım.
- Şimdi nerede? | 3 | Mutfakta. Somunları sayıyor. Hep bir tane eksik çıkıyor, ben de sormuyorum.
- Seneye kimi bırakacaksınız? | 4 | Seneye önce iş bulacağım, sonra kapı açacağım. Üç yıldır ters sırayla yapmışım.
# 3b | 0 | bek=8 ?firin son
> Fırıncı öldü geçen hafta, uykusunda. Fırını ona bırakmış. Dört kere ekmek çalan adama bir fırın. Kapısına ne astı biliyor musun?
- Ne astı? | 4 | “Aç olan alsın, sonra konuşuruz.” Üç kişi almış, ikisi dönüp konuşmuş. İyi oran.
- Bayat ekmek mi? | 3 | (Güldü.) Bir tane. Çerçevelemiş.
# 3g | 0 | bek=8 ?birak son
> Ekmekçini yakalamışlar. Beşinci kere. Yine zindanda, yine aynı köşede. Beni görünce “alıştım” dedi. O kelimeyi sevmedim.
- Seneye onu yine seçin. | 4 | Yine onu. Ama bu sefer kapıyı açmadan önce bir fırın bulacağım. Sırası buymuş.
- Seneye başkasını seçin. | 0 | Başkası. Olur. Ama o ekmeğin parasını kim ödeyecek, onu da düşünelim bir ara.
# 3c | 0 | bek=8 ?gorus son
> Yarım saat konuşmadılar. Sonra kardeşi eğildi, süpürgeyi aldı, köşede kalan yaprakları süpürdü. Ötekine verdi. Çıktı gitti.
- Affetti mi? | 4 | Sormadım. Sen de sorma. O süpürge şimdi kapının arkasında, kimse kullanmıyor.
- Süpüren ne yaptı? | 3 | Dışarıda ev tuttu, avlulu. Neden avlulu, diye soran olmuş. “Alıştım” demiş.
# 3d | 0 | bek=8 ?ayir son
> Kardeşi her sabah kapıya geliyor. Öteki her sabah avluda. Aralarında bir duvar var, ikisi de öbür tarafı dinliyor. Ben de ikisini.
- Artık görüşsünler. | 4 | Yarın sabah kapıyı açık unutacağım. Yaşlıyım, unuturum.
- Böyle güvende. | 0 | Güvende. Bu kelimeyi söyleyince neden kapı sesi geliyor kulağıma?
# 3e | 0 | bek=8 ?mahkeme son
> Kurdum o mahkemeyi. Sanık çoktan ölmüş, kadı değişmiş. Yine de herkes ayağa kalktı. On dört yıl sonra ilk sözü neydi, bilir misin?
- Neydi? | 4 | “O yapmadı.” Bir ölüyü akladı. Oturdu, su istedi, bütün gün konuştu. Susturamadık.
- Adalet geç gelmiş. | 3 | Geç. Ama gelirken elinde bir sandalye getirdi, o adam sonunda oturdu.
# 3f | 0 | bek=8 ?ev son
> Evi duruyor, içinde kimse yok. O hâlâ eşikte. Akşamları muhafızlar ona çorba götürüyor. Biri “bizim emektar” dedi, içim burkuldu.
- Yanına oturup sorun, neyi bekliyor. | 4 | Sormaktan korktum. “Seni” der diye. ... Gidiyorum. Kâtip, bugün beni arayan olursa eşikteyim.
- Elinizden geleni yaptınız. | -1 | Elimden kolay geleni yaptım.
@durak | Barışta aç kalanlar | kim=b:durak
# 1 | 0 |
~ Atının terini kendi siliyor. Arkasındaki atların kaburgası sayılıyor.
> Savaşta “kahraman” derler, barışta “kaç kişi yiyor bunlar” derler. İki yüz otuz boğazım var. Barış on dört aydır sürüyor, yazdım.
- Barışı sevmiyor musun? | 1 | Severim. O beni sevmiyor.
- Atların zayıflamış. | 3 | Önce atlar yer, sonra biz. Zayıflayan atı gördüysen, bizi hiç görme.
> Şu tepenin ardında bir köy var, ambarı dolu. Adamlarım bana bakıyor. Bir işaretime bakar. Bana iyi bir sebep ver, durdurayım elimi.
- Yirmi çuval buğday. Al, köyü unut. | 4 | (Çuvallara baktı, sana baktı.) Ben sebep istedim, sen ekmek getirdin. Daha iyi. Ateşi yakın! | mal=bugday:20 iz=ekmek
- O köyden de asker çıktı senin yanına. | 4 | ... Çıktı. Sarı oğlan. Anası bana peynir vermişti. Eyer indirin. Bu gece de aç yatıyoruz. | iz=soz
- Al. Alan kazanır. | -2 | ~ Atına bindi, bir daha konuşmadı. Akşam tepenin ardından duman yükseldi. | iz=yagma
# 2 | 0 | bek=7
> Otuz adamım gitti gece. Bayrağı katlayıp kapıma bırakmışlar, düzgün. Yol kesiyorlar şimdi. Üstlerine ben gidemem, elim kalkmaz.
- Ben giderim. Olabildiğince canlı bırakırım. | 4 | Reislerinin sol dizi sakattır, oraya vurma. Düşman gibi söylemedim bunu, anla. | is=cete iz=cete
- Bayrağı onlara geri yolla. | 4 | Bayrağı mı? Katlı hâliyle mi? ... Yok. Açık. Direğiyle. Anlarlar. | iz=bayrak
- Bırak, gitsinler. | -1 | Kolay söyledin. Otuzunun da adını biliyorum.
# 3 | 0 | is bek=6 ?cete son
>?yapti Haberini aldım. Kalanlar döndü, dokuz kişi. Reisleri dönmedi. Dizine vurmamışsın, onu söylediler. Sağ ol, böyle bir şeye sağ ol denirse.
>?olmadi Bulamadın demek onları. Biri kendi geldi. “Yol bizi tanıyor, utandık” dedi. Sekiz kişi de arkasında, ağaçların orada duruyormuş.
- Ne yapacaksın onlarla? | 3 | Yemek verdim, bayrağı ters diktirdim. Bir ay öyle duracak. Bir aydan sonra kimse konuşmayacak.
- Kışı nasıl çıkaracaksın? | 4 | Kervan koruyacağız. Akıncıya kervan korutmak... Atım bile yüzüme baktı. Ama yiyoruz.
# 3b | 0 | bek=10 ?bayrak son
> Bayrak geldi. Direğinde bir ekmek asılı, yarısı yenmiş. Arkasından otuz adam geldi, yaya. Atlarını satmışlar, parasını da getirmişler.
- Affettin mi? | 4 | Yarım ekmeği böldüm, otuz bir parça. Sana da ayırdım bir tane, bak. Bayatladı, kusura bakma.
- Atsız akıncı mı olur? | 3 | Olurmuş. Bir ay yürüdük, bütün köyler ilk defa bizi yüzümüzden gördü.
# 3c | 0 | bek=10 !cete son
> Otuzundan haber yok. Kışın kurtlar mı buldu, başka bir bey mi, bilmiyorum. Bayrak hâlâ katlı, açmıyorum.
>?yagma O köyden de kimse geçmiyor artık yanımdan. Sarı oğlan da gitti.
- Aç bayrağı. Kalanlar görsün. | 3 | (Açtı. Bir köşesi yanıktı.) İki yüz kişi daha var altında. Haklısın. Onları da sayayım artık.
- Savaş çıkar yakında. | 1 | Çıkar. O zaman yine kahraman oluruz. Ne iş.
@kaspar | Viyana’nın en iyi fırıncısı | kim=b:kaspar
# 1 | 0 |
~ Zırhının üstüne un serpiyor. Çok ciddi.
> Gülme. Annem geliyor. On iki yıldır ona fırıncı olduğumu yazıyorum. “Ekmek nasıl” der, “iyi kabardı” derim. Geçen ay bir kaleyi aldık, “büyük sipariş” yazdım.
- Neden söylemedin? | 3 | Babam askerdi. Annem kapıya her vurana üç kere sorar kim o diye. Dördüncü kerede açar. Anla.
- Ellerinden anlar. | 2 | Yanık dedim. Fırın yanığı. Bu da fırın yanığı. Bu ok, ama ona da fırın yanığı.
> Köşedeki fırını bir günlüğüne kiraladım. Un yok, ben de ekmek yapmayı bilmiyorum. İki yüz yetmiş mızraklım var, biri bile hamur tutamıyor.
- Beş çuval buğday getirdim. Öğreniriz. | 4 | Öğreniriz! Çavuş! Mızrakları bırakın, kolları sıvayın! Hayır, yıkayın önce! Yıkayın! | mal=bugday:5 iz=un
- Ona doğrusunu söyle, ben yanında dururum. | 4 | Yanımda. Kapıda dur. Kaçarsam önümü kes. Ben hiç kaçmadım ama bugün kaçabilirim. | iz=dogru
- Hastayım de, görüşme. | -3 | O zaman çorba getirir. Kaleye kadar gelir o kadın. Tanımıyorsun. | iz=hasta
# 2 | 0 | bek=4 ?un
~ Fırının önünde ufak tefek, yaşlı bir kadın duruyor. Kaspar arkasında, önlüğü zırhının üstünden bağlı.
~ Kadın ekmeği ortadan kırdı, kokladı. “İçinde barut var” dedi.
> (Sana yalvarır gibi baktı.) Baharat o anne. Şehir baharatı. Söyle sen de, şehir baharatı.
- Şehir baharatı, efendim. | 1 | ~ Kadın sana baktı, uzun uzun. “Senin annen sana hiç sormaz mı?” dedi. Kaspar yere bakıyordu. | iz=yalan2
- Kaspar, söyle ona. | 4 | ~ Kadın ekmeğin öbür yarısını Kaspar’a uzattı. “On iki yıldır biliyorum” dedi, “fırıncı mektubu kan lekesiyle gelmez.” | iz=bildi
# 2b | 0 | bek=4 ?dogru
~ Ufak tefek, yaşlı bir kadın kapıda. Kaspar karşısında dimdik, sanki yoklamada.
> Anne, ben fırıncı değilim. Ben... Kaptanım. Landsknecht. İki yüz yetmiş kişi. (Nefesi bitti.)
- (Yanında dur.) | 4 | ~ Kadın elini uzattı, yakasını düzeltti. “Biliyorum” dedi. “Ekmek tarifini üç kere yanlış yazdın.” | iz=bildi
- Çok iyi bir kaptandır. | 3 | ~ “İyi olduğunu sormadım” dedi kadın. “Yemek yiyor mu, onu sordum.” Kaspar ağlıyor muydu, un muydu, belli değildi. | iz=bildi
# 3 | 0 | bek=6 ?bildi son
> Annem bir hafta kaldı. Bölüğe ekmek yapmayı öğretti. Hepsine. İki yüz yetmiş mızraklı sabahları hamur yoğuruyor şimdi, düşman duysa barış ister.
- Kapıyı üç kere mi soruyor hâlâ? | 4 | Hayır. Giderken “artık dördüncüsünü sormayacağım” dedi. “Gelen sensen gir, başkasıysa otursun, çorba var.”
- Ekmek nasıl? | 3 | İyi kabardı. (Durdu, sonra kahkaha attı.) Bu sefer sahiden iyi kabardı!
# 3b | 0 | bek=6 ?yalan2 son
> Gitti. İnandı. Arabaya binerken “ekmeğin güzeldi” dedi. Sonra cebime bir mendil koydu. İçinde sargı bezi vardı, bir yığın.
- İnanmamış. | 4 | (Mendili açtı, kapadı.) İnanmamış. On iki yıl inanmamış. ... Ona yazayım. Bu sefer un sürmeden.
- Güzel bir gün geçirdiniz. | 1 | Güzeldi. Ekmek de fena değildi. Barutu az koyarım bir dahakine.
# 3c | 0 | bek=6 ?hasta son
> Geldi. Çorbayla. Kaleye kadar. Kapıdaki nöbetçi “kaptan içeride” demiş. Çorbayı masaya koydu, “soğutma kaptan” dedi, oturdu, içişimi seyretti.
- Kızmadı mı? | 3 | Kızdı. Hasta değilmişim diye. Gerisini zaten biliyormuş, on iki yıldır.
- Çorba nasıldı? | 4 | (Miğferini ters çevirdi, içinde hâlâ biraz çorba vardı.) Bölüğe de yetti. Nasıl yetti, bilmiyorum. Hep yeter onunki.
@taras | Boş kın | kim=b:lviv | zn=ldkilic
# 1 | 0 |
~ Belinde işlemeli bir kın var. İçi boş. Elini üstünden çekmiyor.
> Baktın. Herkes bakıyor. Dedemin kılıcıydı. Damada kaybettim. Evet, damada. Kazak kılıcını damada kaybeder mi? Eder.
- Kime kaybettin? | 2 | {yer} tarafında bir saraca. Elleri yavaş, aklı değil.
- Dama mı bu kadar önemli? | 0 | Dama değil. Oturup kalkmamak önemli.
> Geri alacak birini arıyorum. Ama önce senin elini göreyim. Otur. Bir el.
- Kur tahtayı. | 2 | ~ Tahta kaldırıldı. Çevrenizde toplanan Kazaklar hâlâ fısıldaşıyor. | dama=2 iz=oynadi
- Dama bilmem. Ama giderim. | 1 | Bilmediğini söyleyen adam, bilenlerin yarısından iyidir. | iz=oynadi
>?dmy Yendin beni! Adamlar gülüyor, bak. Gülsünler. Demek senin elin ondan hızlı.
>?dmk Yendim! Yani o seni hiç zorlanmadan yener. Yine de git. Belki kılıcı görünce bir yol bulursun.
> Saraca de ki, Taras’tan geliyorsun. Sonra yüzüne bak. Ne derse bana aynen söyle, güzelleştirme.
- Aynen söylerim. | 3 | Aynen. | iz=yol
# 2 | 0 | zn
~ Taras ayağa kalktı, kapıyı omzuyla kapattı.
>?aldi (Kılıcı iki eliyle aldı, kına sokmadı, ışığa tuttu.) Söylemiş sana. Yüzünden belli. Damada kaybetmediğimi biliyorsun.
>?bilir Eli boş geldin. Ama yüzün dolu. Söylemiş sana demek. Söyleme demiştim o saraca.
- Bir esiri kurtarmak için rehin bırakmışsın. | 4 | Sus. Yavaş. Dışarıda adamlarım var. Kılıcını satan reisi affederler, merhamet eden reisten şüphelenirler.
- Neden dama dedin? | 3 | Damada kaybeden aptaldır. Aptala kimse “bana da yardım et” diye gelmez.
> Kurtardığım oğlan yeğenim değil, kardeşim değil. Tanımıyorum bile. Pazarda zincirliydi, bizim türküyü söylüyordu. Şimdi ne diyeyim adamlara?
- Doğrusunu. Bırak bilsinler. | 4 | Doğrusunu. ... Oğlan da aralarında, biliyor musun? Üç aydır. Atlara bakıyor. Hiçbiri sormadı nereden geldi diye. | iz=acik
- Bir şey deme. Dama iyi hikâye. | 3 | İyi hikâye. Ben de alıştım. Hatta gerçekten kötü oynuyorum artık, inandırıcı olsun diye. | iz=sakla
# 3 | 0 | bek=8 ?acik son
> Söyledim. Ateşin başında. Kimse konuşmadı. Sonra en yaşlısı kalktı, kendi hançerini önüme koydu. “Bir dahakine benimkini götür” dedi. Kırk hançer oldu önümde.
- Ne yaptın hançerleri? | 4 | Geri verdim, kimin kiminse. Biri fazla çıktı. Oğlanınmış. O da koymuş.
- Seni daha çok seviyorlar şimdi. | 2 | Seviyorlar. Berbat bir şey. Şimdi herkes derdini anlatıyor.
# 3b | 0 | bek=8 ?sakla son
> Dün bir adam geldi, “bana dama öğret” dedi. Oğlanın kardeşiymiş. Beni bulmak için dört şehir gezmiş, hanlarda “damada kaybeden Kazak” diye sormuş.
- Demek hikâye işe yaramış. | 4 | Yaramış. En kötü yalanım en iyi yol tabelası olmuş. İkisi şimdi yan yana uyuyor. Horluyorlar.
- Öğretecek misin? | 3 | Öğretiyorum. İkinci gün beni yendi. Bu sefer gerçekten yendi!
@marko | Adadaki ışık | kim=b:zara
# 1 | 0 |
~ Pencereden denize bakıyor. Uzakta, kayalık bir adada küçük bir ışık yanıyor.
> Görüyor musun ışığı? Gemici onu liman sanır. Döner, kayaya çarpar. Biz de iner, toplarız. Yüz yıldır böyle geçinir bizimkiler.
- Bu ışık öyle bir ışık mı? | 3 | ... Hayır. Bu doğru yerde duran. Bunu fark edecek kadar denizci misin, yoksa yalnız dikkatli mi?
- Alçaklık bu. | 1 | Öyle. Alçaklığı öğrenirken adına “geçim” diyorlar.
> Dokuz yıl önce fırtınalı bir gece ışığı ben tuttum. Bir gemi döndü. Sabah tahtaların arasında kardeşimin çizmesini buldum. Sürpriz yapacakmış, yazıyordu mektubunda.
- (Sus.) | 4 | İyi. Çoğu “bilemezdin” diyor. Biliyordum. Bir geminin içinde hep birinin kardeşi var.
- O gün bu gündür doğru ışığı yakıyorsun. | 4 | Her gece. Kürekle gidip gelirim. Adamlarım balığa çıktığımı sanıyor. Hiç balık getirmiyorum, sormuyorlar.
# 2 | 0 | bek=5
> Yağ bitti. Pazardan alsam “bu kadar yağı ne yapıyorsun” derler. Fırtına mevsimi geliyor. Üç fıçı yeter.
- Üç fıçı zeytinyağı, senin. | 4 | (Fıçıyı omuzladı.) Bu kış geçen her gemi sana borçlu. Hiçbiri bilmeyecek. Alış buna, güzel bir şey. | mal=zeytinyagi:3 iz=yag
- Balina yağı kokar, odun yak. | 1 | Odun bir saat yanar. Gece on iki saat. ... Olmazsa olur. On iki kere giderim. | iz=odun
- Kendini öldüreceksin orada. | 0 | O ihtimal var. Işık yanık kalsın da.
> Bir şey daha. Bir adamım peşime takılmış geçen gece. Döndüğümde kıyıda oturuyordu, bir şey demedi. Yarın ötekilere söyler.
- Sen ondan önce söyle. | 4 | Ben mi? “Yıllardır rızkınızı kayadan çeviriyorum” mu diyeyim? ... Derim. Önce bir şey içeyim. | iz=soyle
- Onu ışığa ortak et. | 4 | Ortak. Bir kürek ona, bir kürek bana. Yalan söylerken bir kişi daha olursa, o zaman sır olur. | iz=ortak
- Sustur onu. | -4 | Bir kişiyi kayaya ben verdim. İkincisi olmayacak. Çık.
# 3 | 0 | bek=9 ?soyle son
> Söyledim. İkisi bıçak çekti. Sonra kadınlardan biri kalktı, “benim oğlan dokuzunda denize çıktı” dedi, “bu yıl döndü, kayaya çarpmadan. Senin ışığınmış demek.”
- Bıçaklar ne oldu? | 4 | Kınına girdi. Biri özür diledi, öteki yağ getirdi. Şimdi sıra tutuyoruz. Perşembeler benim.
- Neyle geçineceksiniz? | 3 | Kılavuzluk. Gemileri kayadan biz geçiriyoruz, para alıyoruz. Yüz yıl aynı kayayı ezberlemişiz, işe yaradı.
# 3b | 0 | bek=9 ?ortak son
> İki kürek daha hızlıymış. Geçen fırtınada üç gemi geçti. Üçüncüsünün güvertesinde biri fener salladı bize. Teşekkür mü etti, sarhoş muydu, tartışıyoruz.
- Teşekkürdür. | 3 | Ben de öyle dedim. O “sarhoş” diyor. İkimiz de mutluyuz.
- Kardeşin görse ne derdi? | 4 | “Dokuz yıl geç kaldın” derdi. Sonra kürek isterdi. Üçüncü bir kürek aldım. Boş duruyor. Dursun.
# 3c | 0 | bek=9 !soyle son
> Söylemişler. Kayığımı delmişler gece. Yüzerek gittim. Işık yandı. Dönerken düşündüm, ışığa doğru yüzmek ne kolaymış.
- Sana yeni bir kayık lazım. | 4 | Biri bırakmış kıyıya. Eski, ama sağlam. Kim bıraktı, sormadım. İçinde iki kürek vardı.
- Artık bırak. | -2 | Sen bırak. Ben o ışığın altında uyuyorum artık.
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
  gitti:['Parayı saymadı, karısının mendiline sardı.','Kız kardeşim var köyde. Orada dururuz biraz. Kapıdaki kâğıt kalsın ama. O bir yere gitmesin.',0,{para:-60,git:'son',is:function(v){v.r='gitti';}}]}}},
ldkilic:{isim:'Rehindeki kılıç',uzak:1,ip:['{yd} hanında saracı bul','{ld} kılıcını ona damada kaybettiğini söylüyor.'],
 d:{yer:'han',c:1,davet:'Köşede yaşlı bir saraç eyer dikiyor. Arkasındaki çivide kınsız, işlemeli bir kılıç asılı.',kim:'Yakub|Saraç',tip:'tuccar',yas:61,a:{
  bas:['İğnesini derinin içinde bıraktı.','Taras mı? Damada mı kaybettim diyor hâlâ? (Güldü.) Ben dama bilmem, evlat. Tahtam bile yok.',[['O hâlde kılıç neden sende?','neden'],['Kaça verirsin?','kac']]],
  neden:['Kılıca baktı.','Pazarda zincirli bir oğlan vardı. Taras’ın parası yetmedi, belindekini çözüp önüme koydu. Oğlanı aldı gitti. “Kimseye söyleme, damada kaybettim de” dedi.',[['Kaça verirsin?','kac'],['Kalsın. Ona bunu bildiğimi söyleyeceğim.','bilir']]],
  kac:['Kılıcı çividen indirdi, tozunu koluyla sildi.','Verdiğim para yüz elli akçe. Üstüne bir şey istemem. Üç yıldır siliyorum, bana da yakışmadı.',[['Al. (150 akçe)','aldi','150'],['Yanımda o kadar yok.','bilir'],['O oğlan kim?','neden']]],
  aldi:['Kılıcı bir deriye sardı, düğüm atmadı.','Ona söyle, bir gün gerçekten dama öğrenirse gelsin. Tahtasını ben yaparım.',0,{para:-150,git:'son',is:function(v){v.r='aldi';}}],
  bilir:['İğnesini yeniden eline aldı.','Dursun o zaman. Kimseye satmam. Taras’a da söyle, paslanmıyor.',0,{git:'son',is:function(v){v.r='bilir';}}]}}}};
