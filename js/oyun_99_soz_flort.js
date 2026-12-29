/* FLÖRT DÜZENİ METİNLERİ (motor: oyun_54_flort.js ton()). Oyuncunun kendi yazdığı mektuba kadının karşılığı; anahtarlar oyun_16'daki sekiz huy + saray (lordun hanımı).
   Düzen ve kaynakları: kaynak/flort_arastirma.md, 8. bölüm.
   erken: daha tanışırken gönül sözü · ayni: üst üste aynı cins mektup · kir: kırgınken özür yerine iltifat/şaka · israr: iki kere kırılmışken yine · al: kırgınken dürüst söz, hâl sorma ·
   dinle: önce dinledi, sonra gönül sözü yazdı · naz: sözü duyar, karşılığını şimdi vermez · gec: o karşılık, bir sonraki mektubunda · evli: lordun hanımına kur
   Her söz oyunda bir kez çıkar; bitince yalnız puan işler. İki cinse de uyar. */
window.FL_DUZEN={
sicak:{
erken:['Hop, dur bakalım! Daha adımı yeni öğrendin, sözün üç adım önden gidiyor. Otur, soluklan, arkadan gelsin.','Güzel yazmışsın ama tuzu erken atmışsın. Önce bir kaynayalım.','Buna gülümsedim, inanmadım. İnanmam için biraz daha yolunu gözlemem lazım.'],
ayni:['Yine aynı yemek! Güzeldi, yedik, eline sağlık. Yanına başka bir şey koy artık.','Bunu geçen de yazmıştın, kelimesini değiştirip. Beni gerçekten merak ediyorsan bir şey sor.'],
kir:['Güzel söz yazmışsın. Kırdığın yerin üstüne örtü sermişsin yani. Altı hâlâ kırık.','Güldürmeye çalışma şimdi. Önce ne olduğunu konuşalım.'],
israr:['Bir daha yazma böyle. Kızgın değilim, yoruldum. Kapıyı biraz kapatıyorum.','Hayır dedim, duymadın. Şimdi susuyorum, belki onu duyarsın.'],
al:['Sordun ya, yetti. Yarısı gitti kırgınlığın. Öteki yarısı da sofrada gider.','Hah, işte bu. Süslemeden, düz. Tamam, geç otur.'],
dinle:['Önce sordun, sonra bekledin, sonra bunu yazdın. Sırası buydu. Bu sefer inandım.','Anlattıklarımı unutmamışsın, sözünün arasında gördüm. Onun için yüzüm kızardı, iltifattan değil.'],
naz:['Okudum. Bir şey yazacaktım, ocak taştı.'],gec:['Geçen mektubundaki o söze cevap vermemiştim, ocak taştı demiştim. Taşmadı. Ne diyeceğimi bilemedim.']},
ketum:{
erken:['Erken.','Tanımadığın birine yazmışsın bunu. Belki sonra bana da yazarsın.','Okudum. Kenara koydum. Zamanı gelince bakarım.'],
ayni:['Aynısı. Geçen sefer duymuştum.','Söz çoğaldı, ağırlığı azaldı. Bir kere yeterdi.'],
kir:['Bu cevap değil. Ne olduğunu biliyorsun.','Kırılan yeri geçmişsin. Ben oradayım.'],
israr:['Yazma. Ben yazana kadar.','İki kere söyledim. Üçüncüsü sessizlik.'],
al:['Doğru söz. Kısa. Kabul.','Sordun. Anlatmam ama sorduğunu bildim. Geçti.'],
dinle:['Önce sustun. Sonra yazdın. İyi yapmışsın.','Kelimeler doğru yere düştü bu sefer.'],
naz:['Gördüm o satırı. Şimdilik bu kadar.','Cevabı var. Bugün değil.','Kâğıdı ikiye katladım. Bu bir şey demek, ne demek olduğunu yazmıyorum.'],
gec:['Geçen satırına cevap: ben de.','O kâğıdı ikiye katlamıştım. Hâlâ cebimde, kenarı yıprandı.','Bugün cevabı buldum. “Kal.” O kadar.']},
nazli:{
erken:['Aa, ne çabuk! Beni daha beğenmeye hakkın yok, önce bir hak kazan.','Bu sözü kaç kişiye yazdın sen? Sayısını yaz, sonra konuşalım.','Hoşuma gitmedi. Yani gitti ama gitmemiş say, daha yeni tanıştık.'],
ayni:['Yine mi iltifat? Beğenildiğimi biliyorum canım, yeni bir şey söyle.','Aynı elbiseyle iki kere gelinmez huzuruma. Sözün de öyle.'],
kir:['İltifat edince geçecek sandın değil mi? Geçmedi. Daha da belli oldu.','Güzel söz, yanlış gün. Önce gönlümü al.'],
israr:['Bu naz değil, bil. Naz yaparken gülerim ben, şimdi gülmüyorum.','Yeter. Beklet beni demedim, bırak beni dedim.'],
al:['Şimdi oldu! Biraz daha kızacaktım, yarıda kaldı, sen kazandın.','“Haksızdım” demek sana ne yakışıyor. Bir daha haksız ol, bir daha söyle. Olma ama.'],
dinle:['Önce dinledin, sonra beğendin. Ötekiler tersten yapıyor. Sana bir puan, kimseye söyleme.','Beni değil, anlattığımı övmüşsün. Bunu bilen azdır, şımardım.'],
naz:['O satırı okudum. Cevabını biliyorum, söylemiyorum. Merak et biraz.','Duymamış gibi yapıyorum. Duydum ama. Duymadım.','Cevap mı istiyorsun? Hiç acelen var mı senin? Bende yok.'],
gec:['Geçen mektupta seni merakta bıraktım. Uyuyabildin mi? Ben uyuyamadım. Al işte cevabın bu.','O duymamış gibi yaptığım söz var ya. Üç gündür aynaya onu söylüyorum, senin sesinle.','Tamam, beklettim yeter. Benim de aklımdaydın. Bir kere yazıyorum, iyi sakla.']},
sair:{
erken:['Sözün güzel, ama daha beni değil, kendi sesini seviyorsun içinde. Bekleyelim, sıra bana da gelir.','İlk kıta bu kadar yüksekten başlarsa sonu nereye çıkar? Biraz alçaktan al.','Kelimelerin beni tanımadan övmüş. Tanıyınca ne diyecekler, onu merak ettim.'],
ayni:['Aynı nakarat. Nakarat güzeldir, ama arada bir kıta ister.','Bu sözü eskittin, yazık. İyi sözdü.'],
kir:['Kırık bir şeyin üstüne şiir yazılmaz. Önce toplanır.','Güzel yazmışsın, sessizliği de duydum arasında. Asıl onu yaz.'],
israr:['Bazı mektuplar okunmadan katlanır. Bu öyle katlandı.','Sözün bittiği yer burasıydı. Sen devam ettin.'],
al:['Süssüz yazmışsın bu sefer. En güzel satırın buymuş, haberin yok.','Bir özür okudum, vezni yoktu, yerini buldu.'],
dinle:['Beni dinlemiş biri yazmış bunu. Kelimelerin içinde kendi sesimi buldum.','Önce sustun, sonra söyledin. Şiir de öyle yazılır.'],
naz:['Bu satırın cevabı bende yarım kaldı. Tamamlanınca yollarım.'],gec:['Yarım kalan cevabım vardı, bu sabah tamamlandı: ben de o satırın içinde oturuyorum.']},
hazir:{
erken:['Vay, giriş kapıdan değil bacadan! Bir “merhaba” desen de olurdu.','İltifatını aldım, tarttım, yarısı hava. Yine de paketi güzeldi.','Bu kadar hızlı gidersen beni geçersin, sonra geri dönüp ararsın.'],
ayni:['Bu şakayı biliyorum, sonunda sen yine aynı şeyi yazıyorsun.','Aynı oltaya iki kere gelen balığa acırım. Yem değiştir.'],
kir:['Lafı çevirmişsin. Lafı ben çeviririm, sen özür dile.','Komikti. Gülmedim. İkisi bir arada oluyormuş demek.'],
israr:['Bu sefer şaka yok, dikkat et: istemiyorum.','Cevap hazır olmaz bende sanma. Cevap: dur.'],
al:['Doğrudan söylemişsin, bana laf bırakmamışsın. Buna da kızmak isterdim, beceremedim.','“Ben ettim” diyen birine iğne batmıyor. Denedim.'],
dinle:['Önce dinlemiş, sonra lafı koymuş. Rakip güçlendi, eğleniyorum.','Bu iltifatı kopya çekmişsin, benim anlattıklarımdan. Tam not.'],
naz:['Cevabım vardı, cebimde kaldı. Zarfı da kapattım.'],gec:['Geçen sefer cebimde kalan cevap: evet, ben de. Söyleyince hiç komik olmadı, onun için bekletmiştim.']},
utangac:{
erken:['Şey… teşekkür ederim. Kâğıdı ters çevirdim, biraz öyle dursun.','Buna ne yazılır bilmiyorum. Havadan bahsetsem olur mu? Burada hava kapalı.','Bunu okuyunca odadan çıktım. Sonra geri geldim. Daha erken galiba. Yani benim için.'],
ayni:['Yine yazmışsınız… İnandım zaten. Yani bir daha yazmanıza gerek yoktu.','Aynı sözü iki kere duyunca acaba ezber mi diye düşündüm. Kusura bakmayın.'],
kir:['Güzel sözünüz için sağ olun. Ama geçen sefer üzülmüştüm, onu sormamışsınız.','Gülmeye çalıştım. Olmadı, içim hâlâ buruk.'],
israr:['Lütfen… Böyle yazınca mektubu açmaya korkuyorum.','Hayır demeyi beceremem ben. Bu, onun yerine geçsin.'],
al:['Sordunuz… Kimse sormaz sanmıştım. Şimdi iyiyim, gerçekten.','Özrünüzü okudum, ben de sizden özür diledim, neden bilmiyorum.'],
dinle:['Küçücük bir şey anlatmıştım, siz onu hatırlayıp yazmışsınız. Asıl ona sevindim.','Beni acele ettirmediniz. Onun için bu sözü üç kere okuyabildim.'],
naz:['O satırı gördüm. Görmemiş gibi yapıyorum, elim titremesin diye.','Bir cevap yazdım, yırttım. Sonra bunu yazdım: havalar iyi.','Size bir şey diyecektim. Diyemedim. Bir dahakine belki.'],
gec:['Geçen sefer yırttığım cevabı hatırladım. “Ben de” yazıyordu. O kadar.','Bir dahakine belki demiştim. İşte bir dahaki: ben de sizi düşünüyorum. Mektubu hemen kapatıyorum.','Havalar iyi demiştim ya. Hava kötüydü. Ben iyiydim, sizin yüzünüzden.']},
magrur:{
erken:['Beni tanımıyorsunuz. Tanımadığınız birini övmeniz bana değil, aceleniz hakkında bilgi verdi.','Bu cümleyi iade ediyorum. Hak edince tekrar yollarsınız.','Sözünüz yerinde, vakti değil. Önce iş görelim.'],
ayni:['Tekrar, ikna değildir.','Aynı sözü iki kere kullanan ordu, aynı kapıya iki kere yüklenir. Kapı yerinde.'],
kir:['İltifat özür yerine geçmez. İkisini karıştıranı ciddiye almam.','Ne yaptığınızı yazmamışsınız. Unuttunuz mu, saklıyor musunuz?'],
israr:['Bu yazışma burada durur. Devamına ben karar veririm.','Açık yazmıştım. Daha açık yazıyorum: hayır.'],
al:['Kusurunuzu adıyla yazmışsınız. Bunu yapan az kişi tanıdım. Kapandı.','Dürüst bir mektup. Yerine koyuyorum sizi.'],
dinle:['Söylediklerimi hatırlayıp öyle yazmışsınız. Bu bir iltifat değil, dikkat. Dikkati severim.','Ölçülüydü, yerindeydi. İtiraz edecek bir şey aradım, bulamadım.'],
naz:['O cümleyi okudum. Cevabını hak edip etmediğinizi düşünüyorum.','Not aldım. Karar için vakit isterim.','Bu satıra cevap vermiyorum. Vermediğimi bilmenizi istedim.'],
gec:['Vakit istemiştim. Karar verildi: o cümleniz kalsın. Bende.','Cevap vermediğim satır için: haklıydınız. Bunu yazmak bana pahalıya mal oldu, kıymetini bilin.','Hak ettiniz. Hangi cümleden söz ettiğimi biliyorsunuz.']},
asi:{
erken:['Yavaş! Beni daha görmeden eyer vuruyorsun. Kaçarım bak.','Bu laflar kafes gibi kokuyor. Önce bir yarışalım.','Hızlısın. Severim hızlıyı. Ama yanlış yöne koşuyorsun, ben buradayım.'],
ayni:['Aynı yoldan ikinci kere gidilmez, sıkılırım. Sap bir yere.','Bunu biliyorum, bunu da biliyorum. Bir şey yap, yazma.'],
kir:['Yaranın üstüne çiçek mi koydun? Çek şunu, yara hava alsın.','Laf kalabalığı. Kırdın mı, kırdın. Söyle, bitsin.'],
israr:['Bir adım daha atarsan atıma binerim. Şaka etmiyorum.','İpi çektin. Ben de kestim.'],
al:['Düz söyledin, dolanmadın. Tamam. Hadi, yürüyoruz yine.','Hatanı at gibi önüme getirdin, yularından tutmuş. Aldım.'],
dinle:['Önce sordun, durdun, dinledin. Üstüme gelmeyince ben geliyorum bak.','Beni anlamışsın, o yetti. Lafın da fena değildi.'],
naz:['Duydum. Cevap için peşimden gelmen lazım.'],gec:['Peşimden gel demiştim, geldin. Al cevabın: ben de sana doğru dönmüşüm, yolun yarısında fark ettim.']},
saray:{
evli:['Bu satırı mumla okudum, mumla da yaktım. Ben evli bir kadınım. Yazmamış olun.','Bu sözün yeri bu kapının dışıdır. Kapıda duran adamlar okuma da bilir.','Bana hatır sorabilirsiniz. Bundan fazlası ikimizin de başını yer.','Sözünüz güzeldi, tehlikesi daha güzel yazılmış. Cevabım sessizliktir.'],
erken:[],ayni:['Aynı mektup iki kere gelince kâhya bile fark eder. Dikkatli olun.','Bunu okumuştum. Tekrarı merak uyandırır, o da kötü bir şeydir burada.'],
kir:['Gönül almadan söz yazılmaz, hele bu eve.'],israr:['Ulak bir daha bu kapıya gelirse kocama ben söylerim. Anlaşıldı sanıyorum.','Sizi tanımıyorum. Bundan sonra böyle.'],
al:['Haddinizi bilmişsiniz. Bunu bilen azdır, unutmam.','Özrünüz temiz geldi. Kapıyı kapatmıyorum, aralık da bırakmıyorum. Olduğu gibi duruyor.'],
dinle:['Benim anlattığımı dinleyen bir siz varsınız bu ara. Bunu yazarken etrafıma baktım.'],naz:[],gec:[]}
};
