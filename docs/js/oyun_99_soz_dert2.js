/* DERTLER, hikâyelerde söz verilen sahneler (oyun_67 zinciri). Hangi hikâyenin hangisini kullandığı soz_dk*.js'te @ satırındaki zn='dir. Seçenekler sahneden sahneye değişir: her yerde "yalvar, para ver, korkut, git" olmasın (Ömer, 29 Aralık). */
window.DERT_ZN={
haldavud:{ana:1,isim:'Konya’daki keçeci',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'konya'};},
 ipucu:{gel:['Konya’da handa keçeci Davud’u bul','Sağ ayağını sürüyor, konuşurken yere bakıyor.']},
 d:{gel:{yer:'han',c:1,davet:'Bir adam hana keçe getirdi. Sağ ayağını sürüyor. Küçük bir kız eteğini tutmuş, arkasından geliyor.',kim:'Davud|Keçeci',tip:'delikanli',rol:'koylu',yas:36,a:{
  bas:['Halep deyince keçeleri yere bıraktı. Kıza “Sen kapıda bekle” dedi, kız gitmedi.','Halil mi yolladı seni? ... Değil. O zaman o yolladı. İyi mi? Yok, söyleme.',[['Senin adına mektup gelmiş, mührünle. Sen mi yolladın?','dogru'],['Bu kız senin mi?','kiz'],['Kadıya gel, boşadığını söyle. 200 akçe veririm.','para','200']]],
  dogru:['Uzun süre yere baktı.','Ben mektup yollamadım. Kervanı soydular, sermaye gitti, utandım, dönemedim. Bir yıl dedim, iki oldu. Sonra burada bir ev... Kızı gördün. Beni ölmüş bilirse ona daha kolay olur sandım.',[['Olmamış. Kadıya gel, kendin söyle.','iyi']]],
  kiz:['Elini kızın başına koydu, kız elini itti.','Benim. Üç yaşında. Adını sorma, sorarsan söylerim, sonra ona söylersin.',[['Halep’teki karın dört yıldır seni bekliyor.','korku'],['Bir şey sormuyorum. Senin adına ona mektup yazmışlar.','dogru']]],
  iyi:['Üstündeki yün tozunu silkti, kalktı.','Bugün giderim kadıya. Söyle ona, mührü bilerek bırakmadım. Sandığın altında unutmuşum.',0,{git:'son',is:function(v){v.r='iyi';}}],
  para:['Paraya baktı, sonra kıza baktı. Parayı aldı.','Gidelim kadıya. Kızdan söz etme ona.',0,{para:-200,git:'son',is:function(v){v.r='para';}}],
  korku:['Kız “Hangi karın?” dedi. Davud kızı kucağına aldı, keçeleri toplamaya başladı, sonra topladıklarını da bıraktı.','Yarın gelirim. Yarın konuşuruz. Çocuğun yanında olmaz.',0,{git:'son',is:function(v){v.r='korku';}}]}}}},
mosfyodor:{ana:1,isim:'Yüzünü bilmediği nişanlı',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'novgorod'};},
 ipucu:{gel:['Novgorod’da handa Fyodor’la konuş','Nişanlısını görmedi, ona başka bir yüz anlatıldı.']},
 d:{gel:{yer:'han',c:1,davet:'İyi giyimli genç bir adam ahıra bakan pencerede oturuyor. Uşağı onun yerine konuşuyor, o yalnız başını sallıyor.',kim:'Fyodor|Boyar oğlu, nişanlı',tip:'delikanli',yas:23,a:{
  bas:['Uşağını eliyle dışarı yolladı. Ağzını açtı, kapattı, bir daha açtı.','K-kimsiniz?',[['Nişanlının yüzünü anlatmaya geldim. Sana gösterilen o değildi.','yuz'],['Nişanlın şarkı söylerken kaş kaldırırmış. Bunu söylediler mi?','huy'],['(Otur, bir şey isteme. O konuşsun.)','dinle']]],
  yuz:['Altı çukuru parmağıyla masaya saydı. Kulakları kızardı.','P-pencerede oturan k-kuzeniymiş yani. Annem de b-bana düğünde konuşma dedi. O da b-beni bilmiyor.',0,{git:'son',is:function(v){v.r='yuz';}}],
  huy:['Güldü. Gülerken kekelemedi.','Sağ kaşını mı, s-sol kaşını mı? ... Sormadınız mı? Ben s-sorardım.',0,{git:'son',is:function(v){v.r='huy';}}],
  dinle:['Uzun süre at pazarından söz etti, takıla takıla. Sen beklediğin için takıldığı yerlerde acele etmedi. Sonunda durdu.','Siz at için g-gelmediniz. ... Onun için geldiniz. Annem ona b-benim konuştuğumu söylemedi, değil mi?',[['Söylemedi. Ona da başka şeyler söylediler, sana da.','dinle2']]],
  dinle2:['Pencereden dışarı baktı, sonra kâğıt istedi.','O zaman b-ben yazayım. Annem değil, ben.',0,{git:'son',is:function(v){v.r='dinle';}}]}}}},
kazbaba:{ana:1,isim:'Yarım kalan kıssa',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'isfahan'};},
 ipucu:{gel:['İsfahan’da handa kıssacı Yâdigâr’ı bul','Kızının haberini bekliyor. Kıssasını bitirmesini bekle.']},
 d:{gel:{yer:'han',c:1,davet:'İhtiyar bir kıssacı ocağın başında anlatıyor. Hanın yarısı dinliyor, öteki yarısı dinlemiyormuş gibi yapıyor.',kim:'Yâdigâr|Kıssacı',tip:'tuccar',rol:'gezgin_ozan',yas:66,a:{
  bas:['Seni ayakta görünce bastonuyla boş bir minder gösterdi, anlatmaya devam etti.','...Padişahın kızı kuyuya indi. İpi tutan kimdi, biliyor musunuz? Bir diyeceğiniz var gibi, buyurun.',[['(Minderi çek, otur, dinle.)','bekle'],['Mahi’den haber getirdim.','erken']]],
  bekle:['Kız kuyudan çıktı, düğün oldu, herkes dağıldı. Yâdigâr bastonunu yere yatırdı, sana bakmadan sordu.','Bu bahar cevabı başka el yazmıştı. “Aldı, sevindi” diyordu. Mahi sevindi demez.',[['Geçen kış öldü. Ateşten.','soyle'],['(Bir şey diyemedin.)','sus']]],
  soyle:['Başını salladı, uzun uzun, bir şeyi sayar gibi.','Üşümüştür. Hep üşürdü. ... Şiirini okuyorlar mı? Okusunlar. Ama adını söylesinler.',0,{git:'son',is:function(v){v.r='soyle';}}],
  sus:['Yüzüne baktı. Sonra kendi minderini senin tarafına çekti.','Anladım, oğlum. Zorlama. ... O hanıma söyle, şiirleri okurken adını söylesin. Altı yaşında kıssamı düzeltirdi, bilir misin?',0,{git:'son',is:function(v){v.r='sus';}}],
  erken:['Han sustu. Yâdigâr ağzı açık kaldı, kıssa ortasında. Ocaktan bir odun düştü.','Kız kuyudaydı... Kız kuyuda kaldı. Kusura bakmayın ağalar. Yarın. ... Söyle oğlum, dışarıda söyle.',0,{git:'son',is:function(v){v.r='erken';}}]}}}}
};
