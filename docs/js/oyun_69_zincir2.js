/* UZUN HİKÂYELER 2 (düzen: oyun_67_zincir.js). Küçük oyunlu düğüm: etki.oyun:[oyun, kazanınca, kaybedince]. Cevabın 4. alanı şarttır; öteki hikâyelerin sonucuna bakan cevaplar böyle bağlanır. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N)return;
var D=N.D,dus=function(c){return adSec(SEHIR_KULTUR(c),'e');},lord=function(c,n){try{S.lordIliski[c]=Math.max(-100,Math.min(100,(S.lordIliski[c]||0)+n));}catch(e){}};
var AT=function(){return D().at&&D().at.v.adi&&!D().at.v.oldu;},HD=function(){var z=D().harita;return z&&(z.d==='son3'||z.d==='son')&&!z.v.kus&&z.v.r;},RD=function(){return D().rakip&&D().rakip.v.dost;};
/* ---- Kulağı kesik at ---- */
N.ekle('at',{oran:80,bas:'iz',sart:function(){return S.gun>=15;},kur:function(){return {c:S.sehir,sahip:dus(S.sehir)};},ipucu:{sahip:['{ev} pazarına uğra, at orada','Kulağı kesik atın sahibi varmış.']},
 d:{
 iz:{yer:'yol',davet:'Üç gündür aynı at sizi uzaktan izliyor. Eyeri yok, bir kulağı kesik.',kim:'Kulağı kesik at|Yolun kenarında',hay:'at',tip:'delikanli',a:{
  bas:['Durunca duruyor, yürüyünce yürüyor. Yaklaşınca başını çevirip başka bir yere bakıyormuş gibi yaptı.','(At burnundan soludu. Beklediği bir şey var, ama söylemeye niyeti yok.)',[['(Elinde ekmekle, bakmadan bekle.)','ekmek'],['(Üstüne atla.)','atla'],['(Kovala, gitsin.)','kov']]],
  ekmek:['Uzun süre geçti. Sonra avcunda ılık bir nefes duydun. Ekmeği aldı, parmağına dokunmadı.','(Geri çekilmedi. Demek ekmek için gelmemişti.)',0,{git:'sahip',is:function(v){v.guven=2;}}],
  atla:['','',0,{oyun:['r_at','tuttu','atti']}],
  tuttu:['At durdu, terli boynunu sana çevirdi, uzun uzun baktı.','(Sanki “Tamam, sen de inatçıymışsın” dedi.)',0,{git:'sahip',is:function(v){v.guven=1;}}],
  atti:['Yerden kalkınca at gitmemişti. Başında bekliyordu.','(Seni düşürdüğüne pişman gibiydi. Belki de gülüyordu, atlarda belli olmuyor.)',0,{git:'sahip',is:function(v){v.guven=1;}}],
  kov:['At gitti. Akşam arkana baktın, kimse yoktu. Yol biraz daha uzadı sanki.','(Uzakta bir kişneme.)',0,{git:'son'}]}},
 sahip:{yer:'pazar',c:1,bek:4,dogrudan:1,kim:'{sahip}|At cambazı',tip:'tuccar',yas:48,a:{
  bas:['Arkandaki atı görünce yolunu kesti. At kulağını yatırdı, tek kulağını.','O benim! Kaçtı benden, üç kere. Kulağını ben kestim, öğrensin diye. Seksen akçe ver ya da ipini ver.',[['Al seksen akçeni, bir daha yüzünü görmesin.','al','80'],['⚔ Kulağını kesen eli göster.','kavga'],['At karar versin. İkimiz de çağıralım.','cagir']]],
  al:['Adam parayı saydı. At onun yanından geçerken bir an durdu, ayağına bastı. Bilerek.','AY! Gördün mü? Gördün mü! Lanet hayvan!',0,{para:-80,git:'adi'}],
  kavga:['','',0,{kavga:{ad:'{sahip}',hasar:9,can:80,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Adam tozun içinden kalktı, atın yüzüne bakmadan gitti.','Al senin olsun! O at kimseyi sevmez, göreceksin!',0,{git:'adi'}],
  yenildin:['Adam ipi aldı, iki adım attı. İpin ucu boştu. At çoktan senin yanındaydı.','Bu nasıl... Düğümü ben attım! Tamam. Tamam! Uğursuz zaten!',0,{git:'adi'}],
  cagir:['Çarşı durdu, bekledi. Adam ıslık çaldı, bağırdı, kamçısını şaklattı. Sen yalnız elini uzattın.','(At yürüdü. Avcuna burnunu koydu. Çarşıdan bir “vay” yükseldi, cambaz şapkasını yere attı.)',0,{nam:8,git:'adi',is:function(v){v.guven=3;}}]}},
 adi:{yer:'yol',bek:2,davet:'Kulağı kesik at durdu, yürümüyor. Bir şey bekliyor senden.',kim:'Kulağı kesik at|Yanında',hay:'at',tip:'delikanli',a:{
  bas:['Yürümüyor. Adını koymadın daha, belki ondandır.','(Tek kulağını sana çevirdi.)',[['Rüzgâr.','r'],['Yoldaş.','y'],['İnat.','i']]],
  r:['Rüzgâr deyince koşmaya başladı, seni beklemeden.','(Üç yüz adım ötede durup geri baktı.)',0,{k:{binicilik:25},git:'gece',is:function(v){v.adi='Rüzgâr';}}],
  y:['Başını omzuna koydu. Ağırdı. Çekmedin.','(Uzun süre öyle durdunuz. Kervan sizi bekledi, kimse bir şey demedi.)',0,{k:{binicilik:25},git:'gece',is:function(v){v.adi='Yoldaş';}}],
  i:['İnat deyince ayağını yere vurdu, itiraz eder gibi. Sonra yürüdü. Senin gösterdiğin yöne değil.','(Haklı çıktı, öteki yol kapalıymış.)',0,{k:{binicilik:25},git:'gece',is:function(v){v.adi='İnat';}}]}},
 gece:{yer:'yol',bek:40,dogrudan:1,kim:'{adi}|Gecenin ortasında',hay:'at',tip:'haydut',a:{
  bas:['Uykunda biri kolunu çekiyor: {adi}, dişiyle. Çalıların arasında üç gölge, ellerinde bıçak. Seni uyandırmasa uyanmayacaktın.','(Gölgelerden biri fısıldadı: “Atı susturun önce!”)',[['⚔ {adi} için!','kavga'],['(Sırtına atla, karanlığa sür.)','kac']]],
  kavga:['','',0,{kavga:{ad:'Gece baskıncıları',hasar:11,can:105,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['Kaçarlarken {adi} birini üç adım kovaladı, sonra vazgeçti. Boynunda bir çizik vardı.','(Çiziği sararken kıpırdamadı. Senin elin titriyordu, onunki değil.)',0,{git:'veda'}],
  yenildin:['Yere düştüğünde {adi} üstünde durdu, dört ayağı dört yanında. Kimse yaklaşamadı.','(Sabah oldu. Hâlâ öyle duruyordu.)',0,{can:-15,git:'veda'}],
  kac:['','',0,{oyun:['r_at','kactin','dustun']}],
  kactin:['Yıldızların altında uçtunuz. Arkanızdaki sesler söndü.','(Durduğunuzda ikiniz de nefes nefeseydiniz. O daha çok istiyordu.)',0,{k:{binicilik:20},git:'veda'}],
  dustun:['Dala çarpıp düştün. {adi} geri döndü. Seni yakasından tuttu, sürükledi, ta dereye kadar.','(Kimse inanmayacak bu anlattığına. Yakanda diş izi var.)',0,{can:-8,git:'veda'}]}},
 veda:{yer:'yol',bek:1100,davet:'{adi} bugün yavaş yürüyor. Tepede durdu, uzağa bakıyor.',kim:'{adi}|Tepede',hay:'at',tip:'delikanli',a:{
  bas:['Yıllar geçmiş, burnu ağarmış. Tepeden bütün yol görünüyor: ilk karşılaştığınız yer de.','(Yere uzandı. Kalkmayacağını ikiniz de biliyorsunuz. Tek kulağı sende.)',[['(Yanına otur, sabaha kadar.)','otur'],['(İlk günkü gibi ekmek uzat.)','ekmek']]],
  otur:['Gece boyunca konuştun, geçtiğiniz yerleri anlattın. Bir yerde dinlemeyi bıraktı.','(Sabah, askerler tek tek gelip taş koydular. Kimse emretmemişti.)',0,{nam:5,git:'tay',is:function(v){v.oldu=1;}}],
  ekmek:['Ekmeği aldı. Parmağına dokundu bu sefer, ilk defa. Sonra gözlerini kapattı.','(Ekmeğin yarısı avcunda kaldı.)',0,{git:'tay',is:function(v){v.oldu=1;}}]}},
 tay:{yer:'pazar',bek:60,davet:'Bir köylü ipin ucunda bir tay getirmiş, seni soruyor. Tay bir kulağını hep yatık tutuyor.',kim:'Köylü|Ahırdan geliyor',tip:'tuccar',yas:52,a:{
  bas:['Tay seni görünce başını çevirdi, başka bir yere bakıyormuş gibi yaptı.','Bizim kısrak doğurdu bunu. Sizin kulağı kesik uğramıştı bir bahar. Satmaya gelmedim. Kimseyi yanaştırmıyor, belki sizi...',[['(Avcunu uzat, bakmadan bekle.)','bekle']]],
  bekle:['Uzun süre geçti. Sonra avcunda ılık bir nefes.','(Köylü şapkasını çıkardı. “Aynı” dedi. “Aynı.”)',0,{k:{binicilik:40},nam:5,git:'son'}]}}
 }});
/* ---- Rakip ---- */
N.ekle('rakip',{oran:80,bas:'bilek',sart:function(){return S.gun>=12;},kur:function(){return {c:S.sehir,ad:dus(S.sehir)};},ipucu:{dugun:['{ev} hanına uğra, {ad} evleniyor','Eski rakibin seni çağırdı.']},
 d:{
 bilek:{yer:'arena',davet:'Senin yaşlarında biri kalabalığın ortasında seni parmağıyla gösteriyor. Tanımıyorsun. O seni tanıyor gibi.',kim:'{ad}|Senin yaşlarında',tip:'delikanli',a:{
  bas:['Kollarını kavuşturdu. Aynı boydasınız, aynı yarayı aynı kaşınızda taşıyorsunuz.','{ben}! Her yerde senin adın. “{ben} şöyle yaptı, {ben} böyle yaptı.” Annem bile seni soruyor! Otur şuraya, bitsin bu iş.',[['▶ Bilek güreşi','oyna'],['Annene selam söyle.','selam']]],
  selam:['Kalabalık gülmekten kırıldı. O gülmedi. Sonra güldü, sonra kızdı güldüğüne.','Bunu... bunu ödeyeceksin. Çok iyi laftı ama ödeyeceksin.',0,{nam:3,git:'dedi',is:function(v){v.p=1;}}],
  oyna:['','',0,{oyun:['bilek','yendin','yenildin']}],
  yendin:['Masaya vuran bileğine baktı, sanki kendi bileği değilmiş gibi.','Bir daha! Hayır, bugün değil. Ama bir daha!',0,{nam:4,git:'dedi',is:function(v){v.p=1;}}],
  yenildin:['Ellerini havaya kaldırdı, sonra seni kaldırdı.','Kazandım! Anneme söyleyeceğim! ... Neden sevinemedim ben buna? Kötü oynadın, ondan.',0,{git:'dedi',is:function(v){v.p=0;}}]}},
 dedi:{yer:'han',bek:20,davet:'Bir masada senin adın geçiyor. {ad} ayakta, elini kolunu sallayarak bir savaş anlatıyor. Senin kaçtığın bir savaş.',kim:'{ad}|Masanın üstünde',tip:'delikanli',a:{
  bas:['Seni görünce lafı boğazında kaldı. Masadakiler bir ona, bir sana baktı.','...ve sonra {ben} arkasına bakmadan— Aa. Buradaymış. Devam edeyim mi?',[['Devam et. Ben de merak ettim, nereye kaçmışım?','devam'],['Doğru, kaçtım. Otuz adamım vardı, evlerine döndüler.','dogru'],['▶ Dışarı gel. Testi, ok, üç atış.','ok']]],
  devam:['Anlattı, anlattıkça sen ejderhadan kaçar oldun. Masadakiler gülmekten yere yattı, sonunda o da.','Tamam! Ejderhayı uydurdum! Gerisini de!',0,{nam:4,git:'yarali',is:function(v){v.p++;}}],
  dogru:['Masa sustu. Köşeden bir ihtiyar bardağını kaldırdı. Sonra bir başkası.','Ben bunu... gülünç anlatıyordum. Sen anlatınca gülünç olmadı. (Masadan indi.)',0,{nam:7,git:'yarali',is:function(v){v.p+=2;}}],
  ok:['','',0,{oyun:['r_ok','okw','okl']}],
  okw:['Testiler yerde, {ad} de yere oturdu.','Ok atmayı nereden öğrendin? Söyleme. Söylersen gidip ben de öğreneceğim, yine peşinde olacağım.',0,{k:{okculuk:12},git:'yarali',is:function(v){v.p++;}}],
  okl:['Bir testi bile kırılmadı. Onunki de. İkiniz de sallanan testilere baktınız.','İkimiz de rezaletmişiz. Kimseye söylemeyelim. Anlaştık mı?',0,{git:'yarali',is:function(v){v.p++;}}]}},
 yarali:{yer:'yol',bek:60,davet:'Yolun kenarında devrilmiş bir at, yanında biri oturuyor. Kaşındaki yarayı tanıdın: {ad}.',kim:'{ad}|Yaralı',tip:'delikanli',a:{
  bas:['Bacağına kemerini bağlamış, kan durmamış. Seni görünce gülmeye çalıştı.','Yok artık. Bütün yollar varken sen. Git. Gördüğünü kimseye söyleme. ... Gitme.',[['(Atından in, yarasını sar.)','sar'],['Annene ne diyeyim?','anne'],['(Atını sür, geç.)','gec']]],
  sar:['Sararken bağırmadı, küfretti, sonra özür diledi, sonra yine küfretti.','Haydutlar üç kişiydi. Ben ikisini... Tamam, biri kaçtı. Tamam, ikisi. Neden durdun ki? Ben dursam mıydım bilmiyorum.',[['Dururdun.','dur'],['Durmazdın. Artık durursun.','dur']]],
  anne:['Güldü, gülünce canı yandı.','“Seni sordu” de! Hayır! Bir şey deme! Sar şunu, ölürsem gerçekten seni soracak!',[['(Yarasını sar.)','sar']]],
  dur:['Onu atına bindirip en yakın köye götürdün. Yol boyunca hiç susmadı.','Borçluyum sana. Bunu söylemek kırık bacaktan beter.',0,{nam:5,git:'dugun',is:function(v){v.p+=2;v.dost=1;}}],
  gec:['Arkandan bağırmadı. Tepeyi aşarken dönüp baktın, hâlâ sana bakıyordu.','(Bir şey söylemedi. Duymadığını sandığın hiçbir şey, bu kadar ağır gelmemişti.)',0,{nam:-4,git:'hesap'}]}},
 dugun:{yer:'han',c:1,bek:90,davet:'{ad} iki koltuk değneğiyle dans ediyor. Kapıdan girdiğini görünce müziği durdurdu.',kim:'{ad}|Bugünün damadı',tip:'delikanli',a:{
  bas:['Han süslenmiş. Gelin seni görünce {ad} kulağına bir şey fısıldadı, gelin güldü.','Geldin! Herkes sussun! Bu adam yüzünden beş yıl uyumadım, sonra bu adam yüzünden yaşadım! Davulcu sarhoş, tokmak sende!',[['▶ Tokmağı al','oyna'],['Önce annen nerede?','anne']]],
  anne:['Köşede ufak tefek bir kadın ayağa kalktı, yüzünü iki eliyle tuttu.','(Annesi) Bu mu o? Zayıfmış. Otur, ye. Benimkini sen sağ getirdin, artık ikiniz de benimsiniz.',[['▶ Tokmağı al','oyna']]],
  oyna:['','',0,{oyun:['r_davul','dw','dl']}],
  dw:['Han sabaha kadar oynadı. {ad} değneklerini fırlattı, birini hâlâ bulamadılar.','Dinle. Bir gün başın sıkışırsa haber yolla. Yarışmak için değil. Yani, biraz yarışmak için.',0,{nam:10,git:'son'}],
  dl:['Ritim dağıldı, halay birbirine girdi, damat gelinin üstüne düştü. Kimse bundan mutlu bir düğün görmedi.','İşte! Bir şeyde benden kötüsün! Hayatımın en güzel günü! Evlendiğim için de!',0,{nam:7,git:'son'}]}},
 hesap:{yer:'yol',bek:150,dogrudan:1,kim:'{ad}|Topallayarak geliyor',tip:'haydut',a:{
  bas:['Yolu tek başına kesmiş. Bacağı eğri kaynamış. Kaşındaki yara seninkiyle hâlâ aynı.','Üç gün yattım orada. Bir çoban buldu. Üç gün düşündüm, “neden durmadı” diye. Buldum cevabını, ama senden duymak istiyorum.',[['Korktum. Kendimden çok senden.','kork'],['⚔ Çekil yolumdan.','kavga'],['Durmalıydım. Özrü yok.','ozur']]],
  kork:['Kılıcını indirdi, uzun süre konuşmadı.','Ben de senden korkuyordum. Yıllarca. Ne aptalmışız. ... Bacağım kötü ama hâlâ senden iyi bilek güreşirim.',0,{git:'son',is:function(v){v.dost=1;}}],
  ozur:['Başını salladı. Yanından geçerken omzuna dokundu, sertçe.','Yok, var. Bir daha birini görürsen dur. Özür bu.',0,{nam:3,git:'son'}],
  kavga:['','',0,{kavga:{ad:'{ad}',hasar:13,can:110,ek:2,w:'yendin',l:'yenildin'}}],
  yendin:['Yere düştü, kalkmadı. Kalkabilirdi.','Yine sen. Hep sen. Git hadi. Bu sefer git diyorum, gerçekten.',0,{nam:-3,git:'son'}],
  yenildin:['Kılıcı boğazındaydı. Elini uzattı, seni kaldırdı.','İşte böyle durulur. Gördün mü, zor değilmiş.',0,{git:'son',is:function(v){v.dost=1;}}]}}
 }});
/* ---- Mühürlü mektup ---- */
N.ekle('casus',{oran:75,bas:'mektup',sart:function(){return S.gun>=35;},kur:function(){var c2=N.komsu(S.sehir);return {c:S.sehir,ad:adSec(SEHIR_KULTUR(c2),'k'),c2:c2};},ipucu:{teslim:['{a2} pazarına git, mühürlü mektubu götür','Mavi kapıya bırakacaksın.'],ihbar:['{ev} hanına dön','Mektubu lordun muhafızına ver.'],donus:['{ev} hanına dön','Biri seni bekliyor.']},
 d:{
 mektup:{yer:'pazar',davet:'Peçeli bir kadın kumaşlara bakıyor gibi yapıyor. Aynı kumaşa dördüncü kez dokundu, gözü sende.',kim:'{ad}|Yabancı bir hanım',tip:'kiz',yas:27,a:{
  bas:['Yanından geçerken elbisenin kıvrımına bir şey bıraktı. Mühürlü bir mektup.','Bakmayın bana, kumaşa bakın. Bu mektup {y2} gidecek, mavi kapıya. İki yüz akçe, yarısı şimdi. Açmazsanız ikimiz de yaşarız.',[['Götürürüm.','al'],['İçinde ne var?','ne'],['Beni bu işe karıştırma.','red']]],
  ne:['Kumaşı kaldırdı, yüzünü gizledi. Eli titriyordu.','Bir şehrin uykusu var. Daha fazlasını bilirseniz siz de uyuyamazsınız.',[['Götürürüm.','al'],['O zaman lordun bilmesi gerek.','lord']]],
  red:['Mektubu geri aldı, kalabalığa karıştı. Kumaşta parmak izi kalmıştı.','Akıllısınız. Keşke ben de olabilseydim.',0,{git:'son'}],
  lord:['Lordun adamları geldiğinde kadın yoktu. Tezgâhta yalnız bir küpe duruyordu.','(Muhafız) Geç kaldık. Ama lordumuz bunu unutmaz.',0,{git:'donus',is:function(v){lord(v.c,8);v.ihbar=1;}}],
  al:['Yüz akçe avcuna kondu. Mühürde bir anahtar resmi var.','Yolda biri size gülümserse arkasına bakın.',0,{para:100,git:'yol'}]}},
 yol:{yer:'yol',bek:1,davet:'Ateşin başında yalnızsın. Mektup cebinde. Mührün kenarı biraz kalkmış.',kim:'Mühürlü mektup|Elinde',hay:'mektup',tip:'kiz',yas:27,yuru:'Mektubu ateşe yaklaştırıyorsun…',a:{
  bas:['Bir bıçak ucu yeter. Kimse anlamaz. Belki.','(Mühürdeki anahtar sana bakıyor.)',[['(Aç.)','ac'],['(Cebine geri koy.)','koy'],['(Ateşe at.)','yak']]],
  ac:['İçinde {ev} surlarının resmi vardı. Kuzey kapısının altında küçük bir çarpı: “Nöbet burada iki kişi, ikisi de uykucu.”','(Demek “bir şehrin uykusu” buydu.)',[['(Çarpıyı güney kapısına taşı, yeniden mühürle.)','degis'],['(Mühürle, olduğu gibi götür.)','bil'],['(Lorda götür.)','lorda']]],
  koy:['Uyuyamadın yine de. Bilmemek de uyutmuyormuş.','(Sabah mektup daha ağırdı.)',0,{git:'teslim'}],
  yak:['Kâğıt kıvrıldı. Mührün mumu en son eridi, anahtar bir an parladı.','(Birinin iki yüz akçesi, birinin şehri. Hangisi yandı, bilmiyorsun.)',0,{git:'donus',is:function(v){v.yak=1;}}],
  degis:['Elin titremedi. Mum soğuyunca kimse anlayamazdı.','(Güney kapısında kırk nöbetçi var. Hiçbiri uykucu değil.)',0,{git:'teslim',is:function(v){v.degis=1;}}],
  bil:['Mührü bastırdın. Artık sen de uyuyamayanlardansın.','(Kuzey kapısındaki iki nöbetçiyi tanıyor olabilirsin.)',0,{git:'teslim',is:function(v){v.bil=1;}}],
  lorda:['Mektubu katlayıp koynuna koydun.','({ev} uzak. Ama lordun bunu görmesi gerek.)',0,{git:'ihbar'}]}},
 ihbar:{yer:'han',c:1,davet:'Lordun muhafızı köşede tek başına oturuyor. Mektup hâlâ koynunda.',kim:'Lordun muhafızı|Köşe masada',tip:'haydut',yas:38,a:{
  bas:['Mektubu masaya bıraktın. Muhafız mühürdeki anahtarı görünce ayağa fırladı.','Bunu nereden buldun? Dur, söyleme. Bana değil, lorda söyleyeceksin.',[['(Peşinden git.)','lorda']]],
  lorda:['Lord mektubu iki kere okudu, sonra kuzey kapısına kendi yürüdü. O gece şehirde kırk meşale fazla yandı.','(Lord) Bunu açan elin sahibini unutmam. Kapıda uyuyan ikisini de.',0,{nam:8,git:'donus',is:function(v){lord(v.c,15);v.ihbar=1;}}]}},
 teslim:{yer:'pazar',cx2:1,bek:0,davet:'Sokağın sonunda mavi bir kapı var. Önünde gülümseyen bir adam duruyor. Arkasında iki kişi daha.',kim:'Gülümseyen adam|Mavi kapıda',tip:'haydut',a:{
  bas:['Elini uzattı. Gülümsemesi yüzünde asılı duruyor, duvardaki kılıç gibi.','Mektup? ... Mührü biraz sıcak. Yol sıcaktı herhâlde.',[['Yol sıcaktı.','sicak'],['Paramı ver, gideyim.','para'],['⚔ (Kılıcına davran.)','kavga']]],
  sicak:['Adam mührü kokladı. Uzun bir an. Sonra güldü, bu sefer gerçekten.','Yalanı güzel söylüyorsun. Al paranı. Seni bir daha görürsem ikimizden biri şaşırır.',0,{para:100,k:{hitabet:10},git:'baskin'}],
  para:['Kese havada uçtu, yakaladın.','İşte bunu severim. Soru sormayan adam uzun yaşar. Sıkıcı ama uzun.',0,{para:100,git:'baskin'}],
  kavga:['','',0,{kavga:{ad:'Mavi kapının adamları',hasar:12,can:115,ek:2,w:'yendin',l:'yenildin'}}],
  yendin:['Kapı kırıldı. İçeride duvar boyunca haritalar: yedi şehir, yedi çarpı.','(Haritaları topladın. Her birinin lordu bunun için uykusunu verirdi.)',0,{para:150,nam:10,git:'donus',is:function(v){lord(v.c,10);lord(v.c2,10);v.kahraman=1;}}],
  yenildin:['Seni sokağa attılar, mektubu aldılar. Gülümseyen hâlâ gülümsüyordu.','Bunu ona anlatırsın: Mavi kapı kapandı.',0,{para:-40,git:'baskin'}]}},
 baskin:{yer:'yol',bek:12,dogrudan:1,kim:'{ad}|Atı köpük içinde',tip:'kiz',yas:27,a:{
  bas:['{ad} atını yanına sürdü. Peçesi yok, kolunda kan var. Arkasında dört atlı.','Mektubu bilerek size verdim! Götürmeyeceğinizi, açacağınızı, birine söyleyeceğinizi sandım! Herkes merak eder! Siz niye... Neyse! Geliyorlar!',[['Açtım. Çarpının yerini değiştirdim.','degis',0,function(){return D().casus.v.degis;}],['⚔ Arkama geç.','kavga'],['{rakip} şu tepenin ardında. Kaçma, ona doğru sür!','rak',0,RD],['Kendi oyununu kendin bitir.','birak']]],
  degis:['Kadın atını durdurdu. Kan içinde, toz içinde gülmeye başladı.','Güney kapısı! Kırk nöbetçi! Demek üçü bunun için yakalandı! Siz... siz benden iyisiniz bu işte!',[['⚔ Önce şu dördünü halledelim.','kavga']]],
  kavga:['','',0,{kavga:{ad:'Dört atlı',hasar:12,can:120,ek:2,w:'yendin',l:'yenildin'}}],
  rak:['Tepenin ardında {rakip} kahvaltı ediyordu, yirmi adamıyla. Dört atlı tepeyi aşınca durdu, geldikleri gibi döndüler.','({rakip}) Bir sabah rahat bırakmadın beni! Bu hanım kim? Söyleme! Annem soracak zaten!',0,{nam:5,git:'donus',is:function(v){v.kurtar=1;}}],
  yendin:['Dört atlıdan üçü kaçtı. Dördüncüsü atını bırakıp koştu.','Adım gerçekten {ad}. İki yıldır kimseye gerçek adımı söylememiştim.',0,{nam:6,git:'donus',is:function(v){v.kurtar=1;}}],
  yenildin:['Seni bıraktılar, onu aldılar. Giderken sana baktı, dudağını oynattı: “Üzülme.”','(Yerde bir küpe buldun. Üstünde bir anahtar var.)',0,{git:'donus',is:function(v){v.alindi=1;}}],
  birak:['Atını mahmuzladı. Tozu uzun süre havada kaldı.','Haklısınız. Hep kendim bitirdim.',0,{nam:-3,git:'donus',is:function(v){v.alindi=1;}}]}},
 donus:{yer:'han',c:1,bek:70,davet:'Masana bir küpe bırakılmış. Üstünde küçük bir anahtar var. Merdivende bir etek hışırtısı.',kim:'{ad}|Peçesiz',tip:'kiz',yas:28,a:{
  bas:['Karşına oturdu. İlk defa gözünü kaçırmadan bakıyor.','İki efendim vardı, ikisine de yalan söylüyordum. Kardeşim o mavi kapının ardındaydı, onun için. Şimdi dışarıda. Bana ne yapacağınızı söyleyin.',[['Kardeşini al, git. Bu masada kimse oturmadı.','git'],['Bildiklerini lorda anlat, kendin.','lord'],['Benim için çalış. Yalan söylemeden.','calis']]],
  git:['Küpenin tekini masada bıraktı, ötekini taktı.','Bir gün bir şehirde biri size kumaş gösterirse, kırmızı olanı alın. O ben olacağım.',0,{para:120,git:'son'}],
  lord:['Lordun kapısında durdu, sana döndü, içeri tek başına girdi. Üç saat sonra çıktı. Yaşıyordu.','“Yedi kapıyı da göster” dedi. Bir oda verdiler, penceresi olan. İki yıldır penceresi olan odam yoktu.',0,{nam:8,git:'son',is:function(v){lord(v.c,15);}}],
  calis:['Elini uzattı, sıktın. Eli soğuktu, sıkışı sağlamdı.','İlk doğrum şu: Dün kesenizden on akçe aldım, buraya gelmek için. İşte. Say. ... Alıştırma yapıyorum.',0,{para:10,k:{siyaset:30},git:'son'}]}}
 }});
/* ---- Mektupları okuyamayan asker ---- */
N.ekle('nefer',{oran:80,bas:'ates',sart:function(){return S.gun>=20&&orduSay()>=5;},kur:function(){return {c:S.sehir,ad:dus(S.sehir),c2:N.komsu(S.sehir),anne:adSec(SEHIR_KULTUR(S.sehir),'k')};},ipucu:{anne:['{y2} git, {ad} adlı askerin annesini bul','Bohçadaki mektupları ona götüreceksin.']},
 d:{
 ates:{yer:'yol',bek:0,davet:'Mola yerinde bir nefer ateşe bir kâğıt tutuyor. Isıtıyor mu, okuyor mu, belli değil.',kim:'{ad}|Neferlerinden biri',tip:'delikanli',yuru:'Ateşin başına oturuyorsun…',a:{
  bas:['Seni görünce kâğıdı sakladı, sonra saklamanın ayıp olduğunu düşündü, çıkardı.','Annemden, komutanım. Köyün imamı ya da papazı kim varsa ona yazdırıyor. Altıncısı bu. Hepsini saklıyorum. Güzel yazıyor değil mi? ... Ben okuma bilmiyorum.',[['Ver, okuyayım.','oku'],['Neden kimseye okutmadın?','neden'],['Sen nerelisin?','nere']]],
  neden:['Ateşi bir çubukla karıştırdı.','Biri okuyunca bitecek. Okunmayınca hep yeni gelmiş gibi.',[['Birini okuyayım, beşi kalsın.','oku'],['O zaman bekleyelim.','bekle']]],
  nere:['Eliyle karanlığı gösterdi, tam bir yön.','{a2} yakınında bir köy. Adı yok, “yukarısı” deriz. Kiraz ağacı vardır, bir tek bizim kapıda. Siz nerelisiniz, komutanım?',[['Artık hatırlamadığım bir yerden.','bekle'],['Anlat, senin köyünü dinleyeyim.','oku']]],
  oku:['Okudun. Kiraz ağacı donmuş, ama ölmemiş. Kardeşi büyümüş. En altta: “Oku diye değil, yaz diye yolluyorum. Bir çizgi çek yeter.”','(Uzun süre sustu.) Bir çizgi. Bir çizgi çekmemişim altı mektuptur. Yarın bana “anne” yazmayı öğretir misiniz?',0,{git:'yazi',is:function(v){v.oku=1;}}],
  bekle:['Yan yana oturdunuz, ateş söndü, kimse kalkmadı.','Sağ olun, komutanım. Kimse yanıma böyle oturmamıştı. Yani sessiz.',0,{git:'yazi'}]}},
 yazi:{yer:'yol',bek:25,davet:'{ad} toprağa çubukla bir şey yazmış, üstüne basılmasın diye nöbet tutuyor.',kim:'{ad}|Elinde çubuk',tip:'delikanli',yuru:'Toprağa bakıyorsun…',a:{
  bas:['Toprakta eğri büğrü harfler: “ANE BEN İYİYM”. Yüzü çocuk gibi.','Kendim yazdım! Rüzgâr çıkmadan bakın! Yanlış var mı?',[['Hiç yanlış yok.','yok'],['İki harf eksik, ama annen anlar.','iki'],['Kâğıda geçirelim, yollayalım.','kagit']]],
  yok:['Göğsü kabardı. Bütün bölük sırayla gelip toprağa baktı.','Duydunuz mu! Hiç yanlış yok! Komutan dedi!',0,{git:'gecit',is:function(v){v.y=1;}}],
  iki:['Eksik harfleri kendi buldu, dilini ısıra ısıra ekledi.','Bir N. Bir İ. Anneme eksik yollamam. Tamam şimdi.',0,{git:'gecit',is:function(v){v.y=1;}}],
  kagit:['Mürekkep eline, yüzüne, ekmeğine bulaştı. Mektup yola çıktı. Ulak giderken arkasından yüz adım koştu.','Düşürme onu! Bak düşürme!',0,{para:-5,git:'gecit',is:function(v){v.y=2;}}]}},
 gecit:{yer:'yol',bek:45,dogrudan:1,kim:'{ad}|Geçidin ağzında',tip:'delikanli',a:{
  bas:['Dar geçitte taşlar yuvarlandı. Pusu. {ad} seni itti, önüne geçti. Arkanızda altmış ayak ses, önünüzde tek kişilik yol.','Komutanım! Burayı bir kişi tutar! Siz bölüğü çıkarın! Hızlı ben değilim, ama inatçıyım!',[['⚔ Birlikte tutacağız.','kavga'],['(Kolundan tut, sürükle.)','cek'],['Bu emirdir: Geri çekil!','emir']]],
  kavga:['','',0,{kavga:{ad:'Geçitteki pusucular',hasar:13,can:125,ek:2,w:'yendin',l:'yenildin'}}],
  yendin:['Geçit sustu. {ad} bir kayaya oturmuş, ellerine bakıyordu, ikisi de yerindeydi.','Yaşıyoruz. Komutanım, yaşıyoruz! Bunu yazacağım! Uzun yazacağım!',0,{nam:8,git:'kiraz'}],
  yenildin:['Gözünü açtığında bölük sağdı. {ad} geçidin ağzında oturuyordu, sırtı taşa dayalı, uyuyor gibi. Avcunda bir kâğıt: “ANNE, BEN İYİYİM”. Bu sefer hiç yanlış yoktu.','(Kimse konuşmadı. Bir nefer onun nöbetini tuttu o gece.)',0,{git:'anne',is:function(v){v.oldu=1;}}],
  cek:['Çektin. Direndi. Bir taş omzunu ezdi, onu değil seni ezecekti. Koştunuz.','Kolunuz! Benim yüzümden! Niye bıraktırmadınız beni! ... Sağ olun.',0,{can:-20,git:'kiraz'}],
  emir:['Bir an durdu. Hayatında ilk defa bir emre karşı geldi.','Bunu duyamıyorum komutanım, taş sesi çok! (Güldü.) Anneme yazın! (Sabah geçidi geri aldınız. O hâlâ oradaydı. Tek adım gerilememişti.)',0,{git:'anne',is:function(v){v.oldu=1;}}]}},
 anne:{yer:'pazar',cx2:1,bek:1,davet:'Pazarda bir kadın bir avuç kiraz satıyor. Gelen her askere bakıyor, sonra kirazlara.',kim:'{anne}|Kiraz satan kadın',tip:'dul',yas:58,a:{
  bas:['Elindeki bohçayı gördü. Altı mektup, bir kâğıt. Bir şey sormadı. Kirazları tartıya koydu, geri aldı, yine koydu.','Siz komutanısınız. Yazmıştı. “Yanıma sessiz oturuyor” demişti sizin için.',[['(Yanına otur, sessizce.)','otur'],['Yazmayı kendi öğrendi. Bakın.','goster'],['O altmış kişiyi evine yolladı.','altmis']]],
  otur:['Pazar toplanana kadar oturdunuz. Bir ara elini tuttu, bırakmadı.','Bir tek bizim kapıda vardır kiraz. Bundan sonra gelip geçerken yiyeceksiniz. O sizin ağacınız artık.',0,{nam:5,git:'yil'}],
  goster:['Kâğıdı eliyle okudu, harflerin üstünden geçerek.','A. N. N. E. ... Dört harf. Altı mektup bekledim, dört harf geldi. Yeter. Yeter bana bu.',0,{nam:5,git:'yil'}],
  altmis:['Başını kaldırdı.','Altmış anne. (Uzun sustu.) Onlar biliyor mu adını?',[['Bugünden sonra bilecekler.','bil']]],
  bil:['O hafta altmış nefer tek tek geldi. Her biri bir kiraz aldı, hiçbiri parasını almadı geri.','(Kadın hepsinin adını sordu. Hepsini ezberledi.)',0,{nam:12,git:'yil'}]}},
 kiraz:{yer:'yol',bek:60,davet:'{ad} bohçasını toplamış, yolun ayrıldığı yerde bekliyor.',kim:'{ad}|Yol ayrımında',tip:'delikanli',a:{
  bas:['Bir yol ordunun, bir yol “yukarısı”nın. İkisinin ortasında duruyor.','Annem yazmış, kiraz çiçek açmış. Kendim okudum, baştan sona. İki yerde takıldım. Komutanım... ne yapayım?',[['Eve git. Bu da emirdir, bunu duy.','git'],['Kal. Sana ihtiyacım var.','kal']]],
  git:['Selam verdi, sonra vazgeçti selamdan, sana sarıldı.','Bir gün geçerseniz, bir tek bizim kapıda vardır!',0,{nam:5,git:'yil',is:function(v){v.ev=1;}}],
  kal:['Yolun ayrımına bir taş koydu, geri dönünce bulsun diye.','Kalırım. Ama size okuma öğretmenliği yaparım artık, bölükte yedi kişi istiyor.',0,{k:{hitabet:10},git:'yil',is:function(v){v.ev=2;try{if(S.asker&&S.asker.moral!=null)S.asker.moral=Math.min(100,S.asker.moral+8);}catch(e){}}}]}},
 yil:{yer:'yol',bek:700,davet:'Yol tanıdık bir köyün altından geçiyor. Yukarıda, tek bir kapının önünde bembeyaz bir ağaç.',kim:'Küçük bir çocuk|Ağacın altında',tip:'delikanli',cocuk:'e',yuru:'Yokuşu çıkıyorsun…',a:{
  bas:['Ağacın altında bir çocuk toprağa çubukla harf çiziyor. Seni görünce ayağa kalktı.','Siz o musunuz? Sessiz oturan? Bize her akşam sizi anlatıyorlar! Ben de yazabiliyorum, bakın: K, İ, R, A, Z!',[['Hiç yanlış yok.','yok'],['Sana kim öğretti?','kim']]],
  yok:['Kapı açıldı. İçeriden kiraz kokusu, bir kadın sesi, bir tabak daha konduğunun sesi geldi.','Duydunuz mu! Hiç yanlış yok! Komutan dedi!',0,{can:15,nam:6,git:'son'}],
  kim:['Çocuk ağacın gövdesini gösterdi. Bıçakla kazınmış, eğri büğrü: “{ad}”.','O. Harfleri ağaçta duruyor. Üstünden geçiyoruz biz de, elimizle.',0,{can:15,nam:6,git:'son'}]}}
 }});
})();
