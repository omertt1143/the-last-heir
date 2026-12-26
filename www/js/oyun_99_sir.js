/* Gizli hikâyeler (window.__tr99, durum S.tr99; LISTE.md 6.2). Ömer'e ne olduğu ANLATILMAZ, yanıtlarda ve notlarda özetlenmez; yalnız çalışıp çalışmadığı söylenir.
   Motor oyun_67_zincir.js (ana:1, yan hikâye sırasını tutmaz). Başlatan tetik() her gün bakar; aynı anda bir tanesi, iki başlangıç arası en az ARA gün. Sınama: kaynak/test/sir99.py */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N||window.__tr99)return;
var ARA=55;
var D=function(){var d=S.tr99=S.tr99||{};d.u=d.u||{};return d;},uye=function(k){return !!(S&&S.tr99&&S.tr99.u&&S.tr99.u[k]);};
var kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},ad=function(c,x){return adSec(kul(c),x||'e');},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var iki=function(){var c=S.sehir,c2=N.komsu(c),c3=N.komsu(c2);if(c3===c)c3=c2;return {c:c,c2:c2,c3:c3,ch:c3};};
var mor=function(n){if(S.asker&&S.asker.sayi)S.asker.moral=Math.max(5,Math.min(100,(S.asker.moral||0)+n));};
var gir=function(k){return function(){D().u[k]=S.gun||1;};};

N.ekle('kenar',{ana:1,isim:'Kenardaki yazı',oran:0,bas:'not',sart:function(){return false;},kur:function(){var v=iki();v.yz='Yıldırım atlı geldi';v.sh=ad(v.c);v.ad=ad(v.c2,'k');v.h=ad(v.c3);return v;},
 ipucu:{usta:['{s2} pazara uğra','Tabelasında tek işaret olan arzuhalci.'],hattat:['{s3} pazara uğra','Hattat {h} geceleri de çalışıyor.'],iz:['Yola çık','Kaleminin izi uzun sürmez.'],uye:['{s2} pazara dön','{ad} iki tabure koymuş.']},
 d:{
 not:{yer:'pazar',davet:'Sahaf tezgâhın altından bir kitap çıkardı, sana doğru yarım açtı. Sayfanın kenarında senin adın yazıyor.',kim:'{sh}|Sahaf',tip:'tuccar',yas:61,a:{
  bas:['Kitabı gövdesiyle örttü. Kenarda küçücük bir yazı: senin adın ve dünün tarihi.','Bu kitap yüz yıllık. Kimse açmadı, ben de açmadım. Mürekkep ıslak. ... Ben bir şey sormuyorum, siz de bana sormamış olun.',[['Kitabı bana ver.','al'],['Kim yazmış olabilir?','kim'],['Bir şaka bu. İstemem.','git']]],
  kim:['Yazının altındaki işareti gösterdi: açılmış, kapanmamış bir ayraç.','Bu işareti ömrümde üç kere gördüm. Üçünde de kitabı alan bir daha gelmedi. Ya çok memnun kaldılar ya da ... ben hep memnun kaldılar diyorum.',[['Kitabı bana ver.','al'],['Bir şaka bu. İstemem.','git']]],
  al:['Kitabı beze sardı. Parasını almadı, elini bile sürmedi sana.','Son yaprakta bir şehir adı var: {a2}. Altında “acele etme” yazıyor. Ben olsam o iki kelimeden sonra koşardım.',0,{git:'usta',k:{bilgi:6}}],
  git:['Kitabı aldı, kendi arkasına koydu. O akşam dükkânın ışığı sabaha kadar yandı.','İyi. Ben de görmedim. Hiçbirimiz görmedik.',0,{git:'son'}]}},
 usta:{yer:'pazar',cx2:1,bek:4,oz:['Bir sahaf sana kenarında adın yazılı eski bir kitap vermişti. Son yaprağında bu şehrin adı vardı.','(Tabureyi ayağıyla sana doğru itti.) Acele etme demiştim. Bu kadar da etme demek istememiştim.'],davet:'Arzuhalcilerin arasında bir kadın, boş bir kâğıda bakıp gülümsüyor. Tabelasında yazı yok, yalnız açık bir ayraç.',kim:'{ad}|Arzuhalci',tip:'dul',yas:54,a:{
  bas:['Masada ikinci bir tabure vardı. Tozsuzdu.','Geç kaldın. Dün için yazmıştım seni. Şimdi silmem gerekecek, silmeyi hiç sevmem.',[['Adımı neden yazdın?','neden'],['Kimsiniz siz?','kim']]],
  neden:['Kalemini kuruladı, uzun uzun.','Senin için “şu kadar adam yendi” yazıyorlar. Ortaya, büyük harfle. Ben de kenara yazdım: “o gece uyumadı.” Yanlış mı yazmışım?',[['Doğru yazmışsın.','is'],['Bunu nereden biliyorsun?','kim']]],
  kim:['Etrafına bakmadı. Bakanlar dikkat çeker.','Adımız yok. Ad koyan, kâğıdın ortasına geçer. Padişah ne derse ortaya yazılır. Olanı biz kenara yazarız. Yüz elli yıldır, elimizin yettiği her kitaba.',[['Benden ne istiyorsun?','is'],['Bu iş adamı astırır.','korku']]],
  korku:['Omuz silkti. Bileğinde eski, ince bir ip izi vardı.','Bir kere astırdı. İp kısaydı. ... Oturacak mısın, gidecek misin? İkisini de yazarım.',[['Oturuyorum.','is'],['Gidiyorum.','karis']]],
  is:['Çekmeceden bir köy defteri çıkardı. Bir satırın altını tırnağıyla çizdi.','Şöyle yazıyor: “Yıldırım düştü, köy yandı.” O gece gökte bulut yoktu. {s3} bir hattat bu defteri yeniden yazıyor. Kenarda üç parmak boşluk bırakmış. Oraya bir cümle sığar.',[['Yazarım.','yaz'],['Ölen ölmüş. Karışmam.','karis']]],
  yaz:['Sana bir kalem verdi. Parmağın kadar, ucu kırık gibi duruyor, kırık değil.','Uzun yazma. Uzun yazan kendini anlatmaya başlar.',0,{git:'hattat',k:{hitabet:6}}],
  karis:['Kızmadı. Önündeki kâğıda küçücük bir şey yazdı, sana göstermedi.','Bu da bir cevap. Senin cevabın. Kenarda duracak.',0,{git:'son'}]}},
 hattat:{yer:'pazar',cx:1,bek:3,oz:['Arzuhalci {ad} sana küçük bir kalem vermişti. Bu şehirdeki hattatın defterinde bir cümlelik boşluk vardı: yanan köyün satırı.','(Kapıyı aralık tuttu.) Kalemi getirdin mi? Göster. Tamam. Gir.'],davet:'Hattatın kepengi inik, içeride mum yanıyor. Kapı kilitli değil.',kim:'{h}|Hattat',tip:'tuccar',yas:66,fon:'arka/s_yazma_tezgahi.jpg',a:{
  bas:['Defter açık. “Yıldırım düştü” satırının yanında bembeyaz bir yer.','Ben yazamam, elimi herkes tanır. On dokuz yıldır her nüshada o boşluğu bırakırım. Biri gelir diye. On dokuz yıl çok boşluk ediyor.',[['(“Yıldırım atlı geldi” yaz.)','atli'],['(Köyün adını yaz.)','isim'],['(“Kırk iki kişiydiler” yaz.)','sayi']]],
  atli:['Dört kelime bile değil. Hattat okudu, mumu başka yere çekti ki gölgesi düşmesin.','Atlı. ... On dokuz yıl düşündüm ne yazardım diye. Bunu bulamadım. Şimdi kızıyorum sana biraz.',0,{git:'iz',is:function(v){v.yz='Yıldırım atlı geldi';}}],
  isim:['Köyün adı defterin hiçbir yerinde geçmiyordu. Hattat sana fısıldadı, sen yazdın.','Kestane. Kestanelik. Kız kardeşim oraya gelin gitmişti. ... Mürekkep kurusun, kapatma hemen.',0,{git:'iz',is:function(v){v.yz='Adı Kestanelik’ti';}}],
  sayi:['Rakamı yazınca hattat parmaklarıyla saymaya başladı, sonra bıraktı.','Kırk üç. Birini ben çıkarmıştım listeden, dayanamayıp. Kırk üç yaz.',[['(Düzelt: kırk üç.)','uc']]],
  uc:['İkinin üstüne üçü yazdın. Düzeltme izi kaldı.','İzi kalsın. Yanlışını düzelten bir defter gördüm sonunda.',0,{git:'iz',is:function(v){v.yz='Kırk üç kişiydiler';}}]}},
 iz:{yer:'yol',bek:8,oz:['Yanan bir köyün satırının kenarına bir cümle yazmıştın: “{yz}.” Hattat {h} on dokuz yıldır o boşluğu bırakıyormuş.','(Atını yolun ortasında durdurdu.) Sen. Deftere yazan.'],davet:'Yolun ortasında tek bir atlı duruyor. Kılıcı kınında, elinde yırtılmış bir defter yaprağı.',kim:'Yaşlı bey|Defterin sahibi',tip:'lord',yas:63,a:{
  bas:['Yaprağı sana doğru tuttu. Senin yazın.','Oku: “{yz}.” Üç gündür bu satırla uyuyorum. Sen mi yazdın?',[['Ben yazdım.','ben'],['Hangi satır?','inkar'],['O gece orada mıydın?','orada']]],
  inkar:['Yüzüne baktı, yaprağı katladı, tekrar açtı.','Yalanı iyi bilirim. Kırk yıldır o defterde yaşıyorum. ... Söyle, bir şey yapmayacağım. Yapacak olsam yalnız gelmezdim.',[['Ben yazdım.','ben'],['O gece orada mıydın?','orada']]],
  ben:['Kılıcına değil, dizginine sarıldı.','Benim kâtibim yazdırdı o “yıldırım”ı. Ben imzaladım. On dokuz yaşındaydım, babamın ilk işiydi bana verdiği. Yaptım mı sorarsan, yaptım.',[['Bunu ortaya yazdır.','ortaya'],['(Kalemi ona uzat.)','kalem'],['Bununla yaşa.','yasa']]],
  orada:['Uzun sustu. Atı bile kımıldamadı.','Bana “git bak” dediler. Baktım. Gördüğümü söyleyince “görmedin” dediler. O günden beri iyi göremiyorum, hekimler sebep bulamıyor.',[['Bunu ortaya yazdır.','ortaya'],['(Kalemi ona uzat.)','kalem'],['Bununla yaşa.','yasa']]],
  ortaya:['Yaprağı göğsüne koydu.','Ortaya. Büyük harfle. ... Oğlum var, okumayı yeni söktü. İlk okuyacağı bu olacak demek. Peki.',0,{git:'uye',nam:10,is:function(v){v.bey=2;}}],
  kalem:['Kalemi aldı. Atının boynunda, titreyerek, kendi satırının altına bir satır daha yazdı.','Yazdım: “Ben de oradaydım.” Bu kadar. Başka söyleyecek şeyim yokmuş. Kırk yıl çok şey var sanmıştım.',0,{git:'uye',nam:6,is:function(v){v.bey=3;}}],
  yasa:['Başını salladı, buna alışık gibi.','Yaşarım. Onu biliyorum zaten. Yaşamak hiç zor olmadı, zor olan buydu.',0,{git:'uye',is:function(v){v.bey=1;}}]}},
 uye:{yer:'pazar',cx2:1,bek:6,oz:['Yanan köyün satırına “{yz}” diye yazmıştın. O köyü yaktıran bey seni yolda bulmuş, kılıcını çekmemişti.','(Tabure yine tozsuz.) Bu sefer günü gününe geldin. Seni öğreniyorum.'],davet:'Arzuhalci {ad} tabelasını indirmiş, siliyor. Yanında ikinci bir tabela var, boş.',kim:'{ad}|Arzuhalci',tip:'dul',yas:54,a:{
  bas:['Sana bir nüsha gösterdi. Yanan köyün satırı.','Bak şuna. {son}',[['Ne istiyorsun benden?','sor'],['Benim için de bir şey yaz.','yaz']]],
  yaz:['Güldü. İlk kez.','Yazdım bile, senin sayfan dolu. İyi şeyler de var, korkma. Az ama var.',[['Ne istiyorsun benden?','sor']]],
  sor:['Boş tabelayı önüne koydu. Bir ayraç çizilecek kadar yer.','Bu işareti taşıyan, girdiği her kitaplıkta kenarları okur. Kimin ne sakladığını bilirsin. Karşılığı da şu: bir gün senin yaptığını da biri yazar. Olduğu gibi. İstemezsen adını bütün kenarlardan sileriz, tertemiz olursun. Kimse seni iyi de kötü de anlatamaz.',[['(İşareti çiz.)','ciz'],['Adımı silin.','sil']]],
  ciz:['Çizdin. Eğri oldu. Düzeltmene izin vermedi.','Eğri kalsın, seninki belli olur. ... Artık bir kitabı açtığında önce kenarına bak. Biz oradayız.',0,{git:'son',nam:12,k:{bilgi:25,hitabet:15},is:gir('k')}],
  sil:['Islak bir bezle bir şeyi sildi, sana göstermeden.','Oldu. Hafifledin mi? Herkes ilk gün hafifler.',0,{git:'son',k:{gizlilik:30}}]}}
 }});
/* son cümle beyin seçimine göre */
{var E=N.ZN.kenar.d.uye.E,f=E.kur;E.kur=function(){var v=N.D().kenar.v;v.son=v.bey===2?'“Yıldırım düştü” satırı çizilmiş. Üstünde, ortada, beyin kendi eli: ne olduysa o.':v.bey===3?'Senin satırının altında bir satır daha var: “Ben de oradaydım.” Yüz elli yılda ilk kez biri kendi kenarına yazdı.':'Senin satırın duruyor. Bey yaprağı yırtmış, sonra geri yapıştırmış. Yapıştırdığı yer belli.';return f.apply(this,arguments);};}

N.ekle('fener',{ana:1,isim:'Üç gecedir gelen ışık',oran:0,bas:'isik',sart:function(){return false;},kur:function(){var v=iki();v.ad=ad(v.c,'k');v.h=ad(v.c2);return v;},
 ipucu:{ruzgar:['Yola çık','Kandili rüzgârdan sakla.'],teslim:['{s2} hana uğra','{h} aynı kandilden taşıyor.'],oda:['{s3} hana uğra','{h} sana bir oda gösterecek.']},
 d:{
 isik:{yer:'yol',davet:'Karanlıkta bir ışık sizinle aynı hızda yürüyor. Durunca duruyor. Üç gecedir.',kim:'{ad}|Kandil taşıyan kadın',tip:'dul',yas:71,fon:'arka/s_kamp_gece.jpg',a:{
  bas:['Yaşlı bir kadın, iki eliyle küçük bir kandil tutuyor. Avuçları yanıktan parlamış.','Üç gecedir peşinizdeyim, yetişemedim. Dizim bitti. Bağırmadım, nefesim aleve gider diye.',[['Otur, dinlen. Kandili de koy.','koy'],['Bu ışık neyin nesi?','ne'],['Git buradan nine.','git']]],
  koy:['Oturdu. Kandili yere koymadı, kucağında tuttu.','Koyamam. Annem de koymadı. Annemin annesi bir kere koymuş, kedi devirmiş, altı saat ağlamış.',[['Bu ışık neyin nesi?','ne']]],
  ne:['Alevin arkasından baktı sana. Yüzü bir görünüp bir kayboldu.','Bu ateş benden yaşlı. Üç yüz yıl önce yanan bir şehirden biri bir kandil yakmış, yola çıkmış. O gün bugün yürüyor. Nereye derseniz, sıradakine.',[['Kime götürüyordun?','kime'],['Bir ateş için mi bu kadar yol?','degmez']]],
  degmez:['Hiç alınmadı.','Ben de öyle dedim, on yedi yaşında, anneme. “Tut bakalım bir gece” dedi. Tuttum.',[['Kime götürüyordun?','kime']]],
  kime:['Kandili sana uzattı. Isısı elinden önce yüzüne geldi.','{s2} {h} bekler, handa. Üç şey var: rüzgâra sırtını dön, kimseye nereden geldiğini söyleme, sönerse ... sönerse söyle.',[['Götürürüm.','al'],['Bu benim yüküm değil.','git']]],
  al:['Verdi. Elleri bir süre boş boş durdu havada, kandil biçiminde.','Ne hafifmiş ellerim. ... Hadi, bakmayın bana, aleve bakın.',0,{git:'ruzgar',nam:3}],
  git:['Başını salladı, yola koyuldu. Işık uzun süre göründü, sonra tepenin ardında kaldı.','Zararı yok. Yürürüm.',0,{git:'son'}]}},
 ruzgar:{yer:'yol',bek:2,oz:['Yaşlı {ad} sana üç yüz yıldır sönmediğini söylediği bir kandil vermişti. {s2} {h} adında birine gidecek.','(Yanındaki asker kandile bakıyor.) Hâlâ yanıyor mu o?'],davet:'Ani bir rüzgâr çıktı. Kandilin alevi yan yattı, incecik kaldı.',kim:'Yanındaki asker|Nefesini tutuyor',tip:'delikanli',yas:20,fon:'arka/s_kopru_gece.jpg',a:{
  bas:['Bir nefeslik alev kaldı. Askerler durdu, kimse konuşmuyor.','(Karar vermek için bir nefeslik vaktin var.)',[['(Kaftanını çıkar, sar.)','kaftan'],['(Askerler halka olsun.)','halka',0,function(){return orduSay()>=5;}],['(İki avucunla ört.)','avuc']]],
  kaftan:['Kaftanı siper ettin, sırtını yağmura verdin. Sabaha kadar öyle durdun. Alev doğruldu.','(Üşüdün. Uzun zamandır bu kadar uzun bir gece geçirmemiştin.)',0,{git:'teslim',can:-12}],
  halka:['Askerler tek kelime etmeden etrafına dizildi, kalkanlar dışarı. İçeride rüzgâr kesildi.','(En genç asker) Beyim, bir şey soracağım. Neyi koruyoruz? ... Yok, söylemeyin. Böyle daha güzel.',0,{git:'teslim',is:function(){mor(10);}}],
  avuc:['Avuçların kapanınca alev havasız kaldı. Bir duman çizgisi, o kadar.','(Kandil söndü. Kampın ateşi on adım ötede yanıyor.)',[['(Kamp ateşinden yeniden yak.)','yak'],['(Sönük götür.)','sonuk']]],
  yak:['Fitil hemen aldı. Aynı renk, aynı boy. Bakan bir şey anlamaz.','(Sen biliyorsun.)',0,{git:'teslim',is:function(v){v.sn=1;}}],
  sonuk:['Kandili beze sardın. Yanarken hafifti.','(Şimdi ağır.)',0,{git:'teslim',is:function(v){v.sn=2;}}]}},
 teslim:{yer:'han',cx2:1,bek:1,oz:['Yaşlı {ad} sana hiç sönmemiş bir kandil emanet etmişti. Yolda sert bir rüzgâra yakalanmıştınız.','(Elleri kandil biçiminde duruyor.) Bekliyordum.'],davet:'Köşede bir adam önündeki boş kandilliğe bakıyor. Seni görünce ayağa kalktı.',kim:'{h}|Hanın gece bekçisi',tip:'tuccar',yas:49,a:{
  bas:['Kandile değil, gözlerine baktı.','{ad} nasıl? Dizleri? ... Peki. Tek bir soru sorarım, herkese sorarım. Yolda söndü mü?',[['Sönmedi.','temiz',0,function(v){return !v.sn;}],['Sönmedi.','yalan',0,function(v){return v.sn;}],['Söndü. Kamp ateşinden yaktım.','dogru',0,function(v){return v.sn===1;}],['Söndü. Yakmadım, sönük getirdim.','sonuk',0,function(v){return v.sn===2;}]]],
  temiz:['Kandilliğe koydu. İki elini de hemen çekmedi.','İnanıyorum. İnanmasam da yazardım. Üç yüz yılda kaç kere söndü bilir misin? Kırk bir. Söyleyenler yazıldı. Söylemeyenleri bilmiyoruz tabii.',[['Kırk bir mi? Hiç sönmemiş sanıyordum.','anla']]],
  yalan:['Başını salladı. Bir deftere tek bir çizgi çekti, kalemi bırakmadı.','Sönmedi. Güzel. ... Üç yüz yılda kırk bir kere söndü. Söyleyenler yazılı burada. Kırk ikincisi için kalemi biraz daha tutayım mı?',[['Tut. Söndü. Ben yaktım.','dogru'],['Tutma. Sönmedi.','inat']]],
  inat:['Kalemi bıraktı. Yavaşça, incitmeden.','Olur. Teşekkür ederim getirdiğin için.',0,{git:'son',nam:4}],
  dogru:['Deftere yazdı: kırk iki. Yanına senin adını.','Biz sönmeyen bir ateş taşımıyoruz. Biz söndüğünü söyleyebilenleri bulmaya çalışıyoruz. Üç yüz yılda kırk iki kişi. Fena değil.',[['Demek mesele ateş değilmiş.','anla']]],
  sonuk:['Kandili aldı, içine baktı, sonra güldü. Gözleri dolu.','Sönük getiren ilk sensin. İlk! Herkes yakıp getirdi. Sen bana karanlığı getirmişsin, olduğu gibi. Otur, otur, ateşi beraber yakacağız.',[['Demek mesele ateş değilmiş.','anla']]],
  anla:['Pencereden dışarı baktı. Uzakta, bir tepede, küçücük bir ışık yürüyordu.','Bir oda var, {s3}, hanın altında. Herkese göstermem. Yolun düşerse sor beni.',0,{git:'oda',nam:6}]}},
 oda:{yer:'han',cx:1,bek:8,oz:['Bekçi {h} sana kandilin sırrını söylemişti: ateş defalarca sönmüş, yalnız söyleyenler yazılmış. Burada bir oda olduğunu söylemişti.','(Merdivenin başında, elinde anahtar.) Başını eğ, tavan alçak.'],davet:'{h} sana göz kırptı, hanın altına inen bir kapıyı işaret etti.',kim:'{h}|Kandil bekçisi',tip:'tuccar',yas:49,fon:'arka/s_magara.jpg',a:{
  bas:['Aşağıda yüzlerce kandil yanıyor. Hiçbiri ötekinden büyük değil.','Biri sönünce yanındakinden yakarız. O yüzden kalabalığız. Tek bir kandil olsaydı ilk rüzgârda biterdi bu iş.',[['Hepsi o yanan şehirden mi?','sehir'],['Benim için de yer var mı?','yer']]],
  sehir:['Bir kandilin camını sildi.','Kimse hangi şehir olduğunu hatırlamıyor. Her taşıyan kendi şehrini söylüyor. {ad} “annemin köyüydü” der. Ben de bir yer söylerdim, sormadın iyi oldu.',[['Benim için de yer var mı?','yer']]],
  yer:['Rafta boş bir yer gösterdi. Tozu alınmış.','Bir kandil alırsın, kampında yakarsın. Gece onu gören bizden biriyse sana dokunmaz, başkasıysa bizden biri ona dokunur. Karşılığı: biri sana sönük bir kandille gelirse, yakarsın. Sormadan.',[['(Kandili al.)','al'],['Ben karanlıkta da yürürüm.','yok']]],
  al:['Yanındaki kandilden yaktı. İki alev bir an tek oldu, sonra ayrıldı. Hiçbiri küçülmedi.','Bak, eksilmedi. İşte bütün sırrımız bu. Kimseye söyleme, basit diye inanmazlar.',0,{git:'son',nam:12,is:gir('f')}],
  yok:['Boş yeri örtmedi.','Olur. Yer durur. Üç yüz yıldır bir tek o hiç sönmedi zaten, boş duran yerler.',0,{git:'son',nam:4,k:{izsurme:25}}]}}
 }});

N.ekle('kefe',{ana:1,isim:'Ak taş, kara taş',oran:0,bas:'tas',sart:function(){return false;},kur:function(){var v=iki();v.ad=ad(v.c);v.k=ad(v.c2);v.o=ad(v.c2,'k');return v;},
 ipucu:{kadi:['{s2} pazarda kadı {k} ile konuş','Cebinde iki taş var. Birini bırakacaksın.'],hesap:['Yola çık','Bıraktığın taşın haberi yolda gelir.'],kefe:['{s3} hana uğra','{ad} aynı masada bekliyor.']},
 d:{
 tas:{yer:'han',davet:'Masana oturmadan önce konmuş iki taş var. Biri ak, biri kara. Karşıda oturan adam sana değil, taşlara bakıyor.',kim:'{ad}|Karşı masadaki',tip:'tuccar',yas:57,a:{
  bas:['Taşlara dokunmadı. Yalnız gözüyle saydı.','Bir yıldır seni tartıyoruz. İyi yaptıkların bir kefede, ötekiler ötekinde. Bu gece tam eşit. Ömrümde üçüncü kez görüyorum bunu.',[['Beni tartmak kimin haddine?','had'],['Hangi yaptıklarım?','hangi'],['Tartınızı alın, gidin.','git']]],
  had:['Hoşuna gitti. Belli etmemeye çalıştı.','Kimsenin. O yüzden biz yapıyoruz. Haddi olanlar yapınca terazi hep onların tarafına yatıyor.',[['Ne istiyorsunuz?','is'],['Tartınızı alın, gidin.','git']]],
  hangi:['Eğildi, sesini alçalttı.','Aldıkların, verdiklerin. Söz verip tuttukların, tutmadıkların. Bir de kimse görmüyor sandığın bir gece var, onu ben koydum kefeye. Hangisine, söylemem.',[['Ne istiyorsunuz?','is'],['Tartınızı alın, gidin.','git']]],
  is:['İki taşı sana doğru itti. İkisi de avuç içi kadar, ılık.','{s2} bir kadı var, {k}. Hükmünü satıyor. Satan kadıyı devirmek bir gecelik iş bizim için. Ama kefesi karışık. Git, bak, birini kapısına bırak. Ak bırakırsan yerinde kalır, kara bırakırsan sabaha kadı değildir.',[['Neden ben?','neden'],['Tamam. Bakarım.','al'],['Adam yargılamam.','git']]],
  neden:['Kalkarken sandalyesini düzeltti.','Eşit olan iyi tartar. Ağır basan kendi tarafını tutar, farkında olmadan. Biz hepimiz ağır bastık artık.',[['Tamam. Bakarım.','al'],['Adam yargılamam.','git']]],
  al:['Taşları cebine koydun. Yürürken birbirine değip ses çıkarıyorlar.','Acele hüküm verme. Geç de verme. Kolay gelsin, hiç gelmez de.',0,{git:'kadi'}],
  git:['Taşları topladı. İkisini de aynı cebine koydu.','Bu da bir hüküm. Kefen oynadı şimdi, hangi yana söylemeyeyim.',0,{git:'son'}]}},
 kadi:{yer:'pazar',cx2:1,bek:2,oz:['Handa bir adam sana biri ak biri kara iki taş vermişti. Hükmünü satan kadı {k} için birini seçecektin.','(Kapıda durmuş, seni süzüyor.) Buyurun. Dava için mi geldiniz?'],davet:'Kadı {k} pazarda ekmek alıyor. Sekiz ekmek. Yalnız yaşadığını söylemişlerdi.',kim:'{k}|Kadı',tip:'tuccar',yas:60,a:{
  bas:['Ekmekleri kaftanının altına sokmaya çalıştı, sığmadı.','Dava için geldiyseniz mahkeme öğleden sonra. Başka bir şey içinse ... burada konuşulmaz.',[['Sekiz ekmek kime?','ekmek'],['Hükmünü sattığın söyleniyor.','satis']]],
  ekmek:['Yalan söyleyecekti. Vazgeçti, yorgundu.','Yedi çocuk. Astırdıklarımın çocukları. Astırdım, sonra kapıma geldiler, kapıyı kapatamadım. Devlet bana bir kişilik maaş veriyor.',[['Hükmünü sattığın söyleniyor.','satis']]],
  satis:['Ekmeğin birini düşürdü. Eğilmedi.','Sattım. Üç kere. İkisi toprak davasıydı, kimse ölmedi. Üçüncüsü ... üçüncüsünde bir adam boş yere iki yıl yattı. Çocuklar o kış et yedi.',[['(Taşları çıkar, ona göster.)','goster'],['(Bir şey söyleme, git, kapısına ak taş bırak.)','ak'],['(Bir şey söyleme, git, kapısına kara taş bırak.)','kara']]],
  goster:['İki taşı da tanıdı. Rengi attı, sonra garip bir şekilde rahatladı.','Demek geldiniz. On yıldır her sabah kapının önüne bakarım. ... Bana sorarsanız kara. Ama çocukları önce bir yere yerleştirin.',[['Ak bırakıyorum. O adamın iki yılını öde.','odet'],['Kara. Çocukları ben yerleştiririm.','ustlen',200],['Kendi taşını kendin seç.','kendi']]],
  ak:['Gece kapısına ak taşı bıraktın. İçeriden bir çocuk öksürüğü geldi, sonra bir masal sesi.','(Sabah kadı taşı buldu. Uzun süre elinde tuttu.)',0,{git:'hesap',is:function(v){v.t=1;}}],
  kara:['Gece kapısına kara taşı bıraktın. İçeriden bir masal sesi geliyordu, sen gidene kadar bitmedi.','(Sabah mahkemenin kapısı kapalıydı.)',0,{git:'hesap',is:function(v){v.t=2;}}],
  odet:['Ak taşı iki eliyle aldı.','İki yıl nasıl ödenir? ... Tamam. Kapısına gideceğim. Her sabah. Kovana kadar. Kovduktan sonra da.',0,{git:'hesap',nam:8,is:function(v){v.t=3;}}],
  ustlen:['Kara taşı aldı, cebine koydu, cebini düzeltti.','En küçüğü {o}. Karanlıktan korkar, söylemez, siz sorun. ... Teşekkür ederim. Bunu söyleyen ilk mahkûm benim herhalde.',0,{git:'hesap',para:-200,nam:8,is:function(v){v.t=4;}}],
  kendi:['İki taşa baktı, sonra ikisini de yere, ayağının dibine koydu.','Otuz yıl başkaları için seçtim. Kendim için ... ikisini de alabilir miyim? Biri bugün için, biri sonrası için.',0,{git:'hesap',is:function(v){v.t=5;}}]}},
 hesap:{yer:'yol',bek:9,oz:['Kadı {k} için bir taş seçmiştin. Kadı hükmünü satıyor, astırdığı adamların yedi çocuğuna o parayla bakıyordu.','(Yol kenarındaki kız sana doğru yürüdü.) Siz misiniz taşı getiren?'],davet:'Yol kenarında on yaşlarında bir kız oturuyor, elinde bir taş var. Bekliyor gibi.',kim:'{o}|Kadı {k} dedenin en küçüğü',tip:'kiz',yas:10,cocuk:'k',a:{
  bas:['Taşı avucunda açıp kapadı.','{hb}',[['Bana kızgın mısın?','kizgin'],['Doğru mu yaptım sence?','dogru']]],
  kizgin:['Düşündü. Sahiden düşündü.','Bilmiyorum. {k} dede “kızmak kolay, sonra ne yapacaksın” der. Sonra ne yapacağımı bulunca kızarım.',0,{git:'kefe'}],
  dogru:['Taşı sana geri uzattı.','Büyükler hep bunu soruyor. {k} dede de sordu. Ona da söyledim: taşı bırakıp gitmeyin, kapıyı çalın. Herkes kapıya bir şey bırakıp gidiyor.',0,{git:'kefe',nam:4}]}},
 kefe:{yer:'han',cx:1,bek:6,oz:['Ak ve kara taşın sahibi {ad} seni kadı {k} için bir hüküm vermeye yollamıştı. Yolda bir kız sana “kapıya bırakıp gitmeyin, kapıyı çalın” demişti.','(Aynı oturuş, başka bir masa.) Gel. Bu gece tartılan sen değilsin.'],davet:'{ad} bir masada tek başına. Önünde bir terazi var. Bir kefesi boş, ötekinde kendi yüzüğü duruyor.',kim:'{ad}|Taşların sahibi',tip:'tuccar',yas:57,a:{
  bas:['Yüzüğü parmağından yeni çıkarmış, izi duruyor.','Kırk yılda altmış üç kapıya taş bıraktık. Altmış dördüncüsü benim. Kızın dediğini duydum. Hiçbirinin kapısını çalmamıştık. Beni sen tart.',[['Neyin var kefede?','ne'],['(Kenara yazılmış bir şey okudum sana dair.)','kenar',0,function(){return uye('k');}],['(Ak taşı koy.)','ak'],['(Kara taşı koy.)','kara'],['(İki taşı da cebine geri koy, elini uzat.)','el']]],
  ne:['Teraziye bakmadı.','Altmış üç hükümden dokuzu yanlıştı. Hangileri biliyorum. Adlarını uykumda sayıyorum, sabaha hep sekiz çıkıyor. Birini unutuyorum her gece, başka birini.',[['(Ak taşı koy.)','ak'],['(Kara taşı koy.)','kara'],['(İki taşı da cebine geri koy, elini uzat.)','el']]],
  kenar:['Yüzü değişti. Terazinin zinciri titredi.','Yazdılar demek. ... “Dokuzuncunun adı.” Bana söyleyebilir misin? Kırk yıldır unuttuğum bir tek o.',[['(Adı söyle.)','adi']]],
  adi:['Adı duyunca gözlerini kapattı. Dudakları kıpırdadı, dokuza kadar saydı. Bu kez dokuz çıktı.','Tamam. Hepsi burada. Şimdi rahat rahat ağır basabilirim. Yüzüğü al. Tartmayı değil, saymayı öğret bundan sonra gelenlere.',0,{git:'son',nam:20,is:gir('t')}],
  ak:['Kefe eşitlendi. Uzun süre baktı, inanmadı, parmağıyla dokundu.','Ak. ... Bunu hak etmedim. Zaten ak taş hak edene verilmez, onu hiç anlatamadım bizimkilere. Yüzüğü al. Kapıları çal.',0,{git:'son',nam:14,is:gir('t')}],
  kara:['Kefe indi. Omuzları da. Ama soluğu düzeldi.','Teşekkür ederim. Kimse söylemiyordu. Yüzüğü al, ben bu akşam ilk kapıya gidiyorum. Çalacağım bu sefer.',0,{git:'son',nam:14,is:gir('t')}],
  el:['Eline baktı. Terazi arada boş kaldı.','Bunu tartamıyorum. Hangi kefeye konur? ... (Elini tuttu.) Yüzük sende kalsın. Teraziyi hancıya bırakalım, peynir tartsın.',0,{git:'son',nam:18,is:gir('t')}]}}
 }});
/* kızın getirdiği haber, bırakılan taşa göre */
{var E2=N.ZN.kefe.d.hesap.E,f2=E2.kur;E2.kur=function(){var v=N.D().kefe.v;v.hb={1:'Kapımıza ak taş koymuşsunuz. {k} dede o gün bütün parayı götürdü, iki yıl yatan adama verdi. Şimdi yine sekiz ekmek yok, ama kimse bizden kaçmıyor.',2:'Kapımıza kara taş koymuşsunuz. {k} dede artık kadı değil. Fırında çalışıyor. Ekmeği bedava getiriyor, un kokuyor. Geceleri uyuyor. Eskiden uyumazdı.',3:'{k} dede her sabah o adamın kapısına gidiyor. Adam on bir gün kovdu. On ikinci gün “odunu oraya koy” dedi. Dede ağlayarak geldi eve, gülerek yani.',4:'Bizi yerleştirdiğiniz ev sıcak. {k} dede haftada bir geliyor, kapıyı çalıyor. Ona “girsene” diyoruz, “önce sorun kim o diye” diyor. Karanlıktan korktuğumu nereden bildiniz?',5:'{k} dede iki taşı da pencereye koydu. Her akşam birini eline alıyor, hangisi olduğunu söylemiyor bize. Biz avucundan anlıyoruz.'}[v.t||1].replace('{k}',v.k);return f2.apply(this,arguments);};}

/* üçünden ikisini tanıyana */
N.ekle('masa',{ana:1,isim:'Üçüncü sandalye',oran:0,bas:'sandalye',sart:function(){return false;},kur:function(){var v=iki();v.ad=ad(v.c,'k');return v;},
 d:{sandalye:{yer:'han',davet:'Hanın en dip masasında üç sandalye var. İkisi dolu, oturanlar birbirine bakmıyor. Üçüncüsü senin tarafına çevrilmiş.',kim:'{ad}|Masadaki yaşlı kadın',tip:'dul',yas:80,a:{
  bas:['Masada bir kandil, bir terazi, bir de defter duruyor. Yaşlı kadın üçüne de dokunmuyor.','Bir zamanlar tek bir masaydık. Bir şehir yandı. Birimiz “yazalım” dedi, birimiz “tartalım kim yaptı”, birimiz hiçbir şey demedi, bir kandil yakıp gitti. Üç yüz yıldır küsüz. İkimizi tanıyan ilk sensin.',[['Üçünüz de haklısınız.','hakli'],['Yanan şehir hangisiydi?','sehir'],['(Sandalyeye otur.)','otur']]],
  hakli:['Güldü, dişleri yoktu.','Onu biz de biliyoruz evladım. Haklı olmak barıştırmıyor insanı. Haklılar en zor barışır.',[['(Sandalyeye otur.)','otur']]],
  sehir:['Üç eşyaya baktı, birer birer.','Defter bir ad yazıyor. Terazi başka bir şehir diyor. Kandil ... kandil söylemez. Belki üç ayrı şehirdi. Belki hepsi hâlâ yanıyordur.',[['(Sandalyeye otur.)','otur']]],
  otur:['Oturdun. Sandalye tam senin boyundaydı. Öteki ikisi ilk kez başını kaldırdı.','Şimdi bir şey yap. Ne olursa. Üç yüz yıldır bu masada kimse bir şey yapmadı.',[['(Kandili deftere yaklaştır ki okunsun.)','oku'],['(Teraziye kandili koy.)','tart'],['(Üç tas çorba iste.)','corba']]],
  oku:['Işık sayfaya düştü. Defterdeki yazının altında başka bir yazı daha varmış, yalnız o ışıkta görünen.','Burada “özür dileriz” yazıyor. Üç ayrı el. Üç yüz yıl önce yazmışlar. ... Demek küsmemişler. Biz yanlış okumuşuz karanlıkta.',0,{git:'son',nam:30,is:function(){D().u.k=D().u.k||S.gun;D().u.f=D().u.f||S.gun;D().u.t=D().u.t||S.gun;D().bar=1;}}],
  tart:['Kefe hiç oynamadı. Alevin ağırlığı yokmuş.','Bak sen. Üç yüz yıl taşıdık, ağırlığı yokmuş. Ağır olan bizmişiz.',0,{git:'son',nam:30,is:function(){D().u.k=D().u.k||S.gun;D().u.f=D().u.f||S.gun;D().u.t=D().u.t||S.gun;D().bar=1;}}],
  corba:['Hancı üç tas getirdi. Sonra saydı, bir tane daha getirdi. Kimse konuşmadı, herkes üfledi.','(Tasını ilk bitiren o oldu.) Tuzu az. ... Üç yüz yıldır ilk ortak fikrimiz bu. Tuzu az.',0,{git:'son',nam:30,is:function(){D().u.k=D().u.k||S.gun;D().u.f=D().u.f||S.gun;D().u.t=D().u.t||S.gun;D().bar=1;}}]}}}});

/* ================= TETİK ================= */
var TET={kenar:function(){return (S.okunan||[]).length>=6;},fener:function(){return (D().kamp||0)>=4;},kefe:function(){var z=S.z81||{};return (z.zf||0)>=6&&((S.korku||0)>=5||(z.yn||0)>=1||Object.keys((S.kt99||{}).mh||{}).length>0);},masa:function(){return ['k','f','t'].filter(uye).length>=2;}};
function tetik(){if(!S||S.ekran!=='oyun'||ogr()||S.gun<30||S.mod==='dunya'&&!CITIES[S.sehir])return null;var d=D(),Z=N.D(),L=Object.keys(TET);
  /* başlamış ama hiç açılmamış ilk sahne sırayı tutar; süren varsa yenisi gelmez */
  if(L.some(function(k){return Z[k]&&Z[k].d!=='son'&&S.gun-Z[k].g<160;}))return null;if(S.gun-(d.son==null?-99:d.son)<ARA)return null;
  var k=['masa','kenar','fener','kefe'].find(function(x){return !Z[x]&&TET[x]();});if(!k)return null;d.son=S.gun;N.basla(k);return k;}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{tetik();}catch(e){if(window.console)console.error('tr99',e);}return r;};}
/* kamp geceleri sayılır */
if(window.__kt99){var _gc=window.__kt99.gece;window.__kt99.gece=function(){try{D().kamp=(D().kamp||0)+1;}catch(e){}return _gc.apply(this,arguments);};}
{var _vs=varisSec;varisSec=function(){var r=_vs.apply(this,arguments);if(r&&S.tr99)S.tr99.son=S.gun;return r;};}
/* aranma, üçüncüyü tanıyana daha çabuk söner */
{var _g2=gunIsle;gunIsle=function(){var r=_g2.apply(this,arguments);try{if(uye('t')&&S.yeralti&&S.yeralti.heat>0)S.yeralti.heat=Math.max(0,S.yeralti.heat-1);}catch(e){}return r;};}
window.__tr99={D:D,uye:uye,tetik:tetik,TET:TET};
})();
