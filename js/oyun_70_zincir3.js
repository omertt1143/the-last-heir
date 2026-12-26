/* BİRBİRİNE BAĞLI HİKÂYELER 3 (motor: oyun_67_zincir.js; ikinci paket oyun_69_zincir2.js)
   Ömer, 24 Aralık: zincirler birbirine bağlansın, karakterler geçmiş seçimleri hatırlasın, güven artınca biri sır açsın ve o sır yeni hikâye başlatsın.
   Romantizm el tutma, kıskançlık, kaçamak buluşma ve öpücüğe kadar; daha ötesi yok. Gönül işleri 18 yaşından önce açılmaz, romantik karakterler yetişkindir.
   anasi  : hancının kızı hikâyesi evlilikle bitince açılır; çeyiz sandığındaki mektup (dama tahtası, bez parçası hatırlanır).
   yazma  : dul bir yazmacıyla gizli buluşmalar; evliysen eşin kıskanır.
   alacak : haritanın yarısı hikâyesinden sonra denizcinin alacaklısı gelir; altını alıp almadığın, kızla dost kalıp kalmadığın hatırlanır.
   reis   : bir şehirde çete reisi olduktan sonra komşu şehrin reisi sana kafa tutar; kazanırsan onun şehri de senin (Yeraltı Baronluğuna sayılır).
   Seçenekte 4. öğe işlevse seçenek yalnız o doğru dönünce görünür; etki.gitf sonraki düğümü seçer. */
(function(){
'use strict';
var Z=typeof window!=='undefined'&&window.__zn67;if(!Z||!Z.ekle||Z.z70)return;Z.z70=1;
var R=Math.random,D=Z.D,komsu=Z.komsu;
var kisi=function(v){return (S.kisiler||[]).find(function(k){return k.id===v.kid;});},gon=function(v,n){var k=kisi(v);if(k)k.gonul=Math.max(0,Math.min(100,(k.gonul||0)+n));};
var kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}};
var z=function(a){return D()[a];};
var bitti=function(a,n){var x=z(a);return !!x&&x.d==='son'&&S.gun-x.g>=(n||0);};
function tanit2(v,g,kim,cins,yas){if(kisi(v))return kisi(v);var k={id:'zn'+S.gun+'_'+Math.floor(R()*1e6),ad:v.ad,cins:cins,kul:kul(v.c),sehir:v.c,yer:'pazar',tur:'pazar',kim:kim,yas:yas,kis:(function(){var L=Object.keys(KISILIK);return L[Math.floor(R()*L.length)];})(),hediye:'kumas',gonul:g,tanis:true,son:-1,konus:1};S.kisiler=S.kisiler||[];S.kisiler.push(k);v.kid=k.id;return k;}
function kisiAd(id){var k=(S.kisiler||[]).find(function(x){return x.id===id;});return k&&k.ad;}
function esGon(n){var k=(S.kisiler||[]).find(function(x){return x.id===S.es;});if(k)k.gonul=Math.max(0,Math.min(100,(k.gonul||0)+n));}
function evlen(v,m){var k=kisi(v);if(!k||S.es)return;k.gonul=Math.max(80,k.gonul||0);k.evli=true;S.es=k.id;S.esGun=S.gun;try{gunlukYaz(k.ad+' ile evlendin.');}catch(e){}S.dugun={es:k.id,ipek:S.donanim&&S.donanim.kiyafet==='ipek',m:m};}
var lider=function(){var y=S.yeralti||{};return Object.keys(y.lider||{}).filter(function(c){return y.lider[c]&&CITIES[c];});};

var YENI={
/* ---- Anasının perdesi: hancının kızının sırrı ---- */
anasi:{oran:100,bas:'sir',sart:function(){var h=z('hanci');return bitti('hanci',20)&&h.v.kid&&S.es===h.v.kid;},
 kur:function(){var h=z('hanci').v,c2=komsu(h.c),c3=komsu(c2);if(c3===h.c)c3=c2;return {ad:h.ad,baba:h.baba,kid:h.kid,tip:h.tip,cins:h.cins,evladim:h.evladim,c:h.c,c2:c2,c3:c3,ch:c3,ana:adSec(kul(h.c),'k'),yasli:adSec(kul(c2),'k'),
   hatir:h.kacti?'Babamın adamları seni yolda yere serdiğinde ilk aklıma anam geldi. O da böyle mi kaçtı diye.':'Babam beni bir dama tahtasında verdi, anamı da öyle almış. Hiç düşünmemiştim: anam ne istedi?',
   bez:h.uy?'Yolda bayıldığında avcunda bir bez parçası vardı ya, işte o perdeden.':'Babamın hanındaki o narlı perde var ya, onun elinden çıkma.'};},
 d:{
 sir:{yer:'han',bek:0,tipv:1,kim:'{ad}|Eşin',davet:'{ad} hanın köşesinde seni bekliyor. Önünde babasının verdiği çeyiz sandığı, kapağı açık.',a:{
  bas:['Sandığın dibinde, çarşafların altında sararmış bir mektup var. Elleri titriyor.','Merdivenin altında bana “söz” demiştin, hatırlıyor musun? Şimdi ben bir söz vereyim: senden bir şey saklamayacağım. Anam ölmedi. Babam herkese öldü dedi. Bu mektup onun. On beş yıl önce yazılmış, hiç açılmamış.',[['Oku, ben yanındayım.','oku'],['Önce babana sormaz mısın?','baba'],['Bazı kapılar kapalı kalsın.','kapa']]],
  baba:['Mektubu göğsüne bastırdı.','Babama sorarsam yine susar. On beş yıl sustu. Bu sefer önce kendim okuyacağım. Sen de dinle.',[['Oku.','oku']]],
  kapa:['Mektubu sandığa geri koydu, kapağı kapattı. Kilidi takmadı.','Haklısın belki. Ama kilidi takmayacağım. Bir gün açarsam yanımda ol.',0,{git:'son',is:function(v){gon(v,-6);}}],
  oku:['Yüksek sesle okudu. Sesi bir yerde kırıldı, devam etti.','“{evladim}, beni affet. Bir dama oyunu için verildim, her akşam bir dama oyunu için kalmam istendi. Ben gittim. {s3} tarafında perde dokuyorum.” ... {hatir}',[['Gidip bulalım.','git'],['Sen ne istiyorsan o.','git']]],
  git:['Yüzünü sildi. Sandığı kapattı, kilidi bu sefer de takmadı.','Perde dokuyormuş. {bez} Mektupta bir de {a2} pazarından söz ediyor: perdelerini bir kadına bırakırmış. Oradan başlayalım.',0,{git:'iz',is:function(v){gon(v,14);}}]}},
 iz:{yer:'pazar',cx2:1,bek:2,kim:'{yasli}|Perdeci kadın',tip:'tuccar',yas:64,davet:'Bir tezgâhta bir perde asılı: üstünde kırmızı nar dalları, sağdaki dal ters dokunmuş.',a:{
  bas:['İhtiyar kadın perdeye uzandığını görünce elini tuttu.','O perde satılık değil. Onu dokuyan kadın her yıl bir tane yollar, ben asarım, kimseye satmam. Neden soruyorsunuz? (Gözü yanındakiyle senin aranda gidip geldi.)',[['Dokuyanın evladı bu.','soyle'],['Dokuyanı arıyoruz, borcumuz var.','yalan'],['(Perdeyi satın almak iste. 30 akçe)','al','30']]],
  soyle:['Kadın {ad} adlı yolcunun yüzüne uzun uzun baktı. Sonra tezgâhın altından bir yumak çıkardı.','Aynı kaş. Aynı inat. {ana} {s3} hanının üst katında oturur, bir tüccarla evli. Kocası geçmişini bilmez. Kapıyı o açarsa sakın “ana” demeyin.',0,{git:'ana'}],
  yalan:['Kadın gözlerini kıstı.','Borçlu arayan perdeye bakmaz, kapıya bakar. Yalancıya yol göstermem. (Yine de arkanızdan seslendi.) {s3}! Hanın üst katı! Ben söylemedim!',0,{git:'ana',is:function(v){gon(v,-3);}}],
  al:['Kadın parayı itti, perdeyi indirip katladı.','Satmam dedim. Ama bu yüzü gördükten sonra... Al, götür ona. {s3}, hanın üst katı. Kocası bilmez, dikkat edin.',0,{para:-30,git:'ana',is:function(v){v.perde=1;}}]}},
 ana:{yer:'han',cx:1,bek:2,kim:'{ana}|Perdeci kadın',tip:'kiz',yas:47,davet:'Hanın üst katından tezgâh sesi geliyor. Merdivenin başında bir kadın belirdi; yanındakini görünce elindeki mekik yere düştü.',a:{
  bas:['Kimse konuşmadı. Kadın mekiği almak için eğildi, kalkamadı.','... Perdenin narları hâlâ ters mi? Sağdaki dal. Babana hep söylerdim, hiç düzeltmedi. (Sesi titredi.) Büyümüşsün.',[['(Onları yalnız bırak.)','yalniz'],['Neden gittin? Bu soru onun hakkı.','neden']]],
  neden:['Kadın yere oturdu, mekiği kucağına aldı.','Her akşam tahtayı kurdu, her akşam yendi. Bir gün “bu tahtadan başka bir şey yok mu” dedim. Yoktu. Ben de kendi tahtamı kurdum: tezgâhı. Onu da götürmek istedim, kapıda yakaladı. Ya o, ya ben dedi. Bıraktım. Her yıl bir perde yolladım. Astı mı?',[['Astı. Hanın en görünen yerine.','asti'],['Bilmiyorum.','yalniz']]],
  asti:['Kadın yüzünü iki eliyle kapattı.','Asmış. On beş yıl. İnatçı ihtiyar. ... Sizi biraz yalnız bırakır mısın? Kızımla... evladımla.',[['(Aşağı in, bekle.)','yalniz']]],
  yalniz:['Aşağıda bir saat bekledin. Sonra {ad} yanına oturdu, başını omzuna koydu, uzun süre bir şey demedi.','Bana dama öğretmiş, üç yaşındayken. Babama yenilmem için değil, yenmeyi bileyim diye. ... Babama söyleyecek miyiz? Ben tek başıma söyleyemem.',[['Söyleriz. Birlikte.','evet'],['Bu sır sizin. Benden çıkmaz.','sakla']]],
  evet:['Elini sıktı, bırakmadı.','Birlikte. Anam da gelecek, dedi. Kocasına “eski bir borç” diyecekmiş. Borç sayılır mı bu? Sayılır.',0,{git:'bulus',is:function(v){gon(v,16);}}],
  sakla:['{ad} uzun süre pencereden dışarı baktı.','Peki. Anam bu perdeyi verdi, babama götürmemi istedi. Sağdaki dal yine ters. Belki bu sefer düzeltir, belki anlar.',0,{git:'son',nam:4,is:function(v){gon(v,10);}}]}},
 bulus:{yer:'han',c:1,bek:4,kim:'{baba}|Hancı',tip:'hanci',yas:62,davet:'Hancı {baba} tezgâhın arkasında. Hanın narlı perdesi yerinde değil; indirilmiş, katlanmış.',a:{
  bas:['Hancı seni görünce dama tahtasını çıkardı. Sonra arkandakileri gördü; tahta elinden kaydı, taşlar her yana saçıldı.','(Uzun bir sessizlik.) ... Sağdaki dal ters. On beş yıldır ters asıyorum, gelip düzeltsin diye.',[['(Sus. Bu an onların.)','sus'],['Bir oyun oynayın. Bu sefer kimse kimseyi kazanmasın.','oyun']]],
  sus:['Kadın perdeyi aldı, iğneyi çıkardı, dalı düzeltti. Hancı ona hiç dokunmadı, yalnız izledi. {ad} elini tuttu, bırakmadı.','(Hancı, kimseye bakmadan) Bu akşam han kapalı. Siz kalın. Sen de kal, damat. On beş yıldır bu sofraya bir kişi eksik oturuyoruz.',0,{git:'son',nam:8,is:function(v){gon(v,24);}}],
  oyun:['Taşları birlikte topladılar. Hancı tahtayı kurdu, karşısına kadın oturdu. Oyunun yarısında ikisi de oynamayı bıraktı, konuşmaya başladı. Gece yarısı {ad} yanına gelip parmak uçlarında yükseldi, yanağından öptü.','Babam ilk defa bir oyunu bitirmedi. ... Seni bu yüzden seviyorum galiba: sen hep oyunu durduruyorsun.',0,{git:'son',nam:8,is:function(v){gon(v,30);}}]}}
 }},
/* ---- Eğik serviler: dul yazmacı ---- */
yazma:{oran:100,bas:'ilk',sart:function(){return S.gun>=30&&resit()&&S.cins!=='kadin';},
 kur:function(){return {c:S.sehir,ad:adSec(kul(),'k'),abi:adSec(kul(),'e'),tip:'kiz',esAd:'Eşin'};},
 d:{
 ilk:{yer:'pazar',davet:'Bir yazma tezgâhında bir kadın kumaşı rüzgâra tutuyor. Rüzgâr yazmayı kaptı, ayağının dibine düşürdü.',kim:'{ad}|Yazmacı, dul',tip:'kiz',yas:27,a:{
  bas:['Yazmayı yerden aldın. Üstünde lale ve servi, boyası taze.','Dokunmayın, kurumadı! ... Geç kaldınız, eliniz boyandı. O renk iki gün çıkmaz; herkes benim tezgâhımda durduğunuzu bilecek.',[['Bilsinler.','bil'],['Bunu yıkamanın yolu var mı?','yika'],['(Yazmayı geri ver, git.)','git']]],
  bil:['Güldü, sonra etrafına baktı, gülüşünü sakladı.','Burada dul bir kadına “bilsinler” denmez efendi. Ağabeyim duyarsa... Akşam ezanından sonra pazarın dibindeki çeşmede boya yıkanır. Ben de oraya su almaya inerim. Tesadüf olur.',0,{git:'cesme',is:function(v){tanit2(v,24,'Yazmacı, dul','k',27);}}],
  yika:['Bir kese kül uzattı.','Kül ve sabır. İkisi de bende var, ikisi de satılık değil. Akşam çeşmede yıkayın. Ben de oraya su almaya inerim.',0,{git:'cesme',is:function(v){tanit2(v,18,'Yazmacı, dul','k',27);}}],
  git:['Arkandan hiçbir şey demedi. Ertesi gün parmaklarındaki boya hâlâ duruyordu.','(Tezgâhtan ses gelmedi.)',0,{git:'son'}]}},
 cesme:{yer:'pazar',c:1,bek:1,tipv:1,kim:'{ad}|Yazmacı',davet:'Akşam ezanından sonra pazarın dibindeki çeşmede bir testi doluyor. Başında o yazmacı kadın.',a:{
  bas:['Testisi çoktan doldu, taşıyor; kadın hâlâ kaldırmıyor.','Testim taşıyor, görüyor musunuz? Üç yıl önce kocam öldü. O günden beri kimse bana adımla seslenmedi, herkes “dul” diyor. Bir kere adımı söyler misiniz?',[['“{ad}.”','ad'],['Burada görülmesek iyi olur.','gizli']]],
  ad:['Bir an gözlerini kapattı.','Bir daha. ... Tamam, yeter, alışırım sonra. (Testiyi omzuna aldı, gitmedi.) Perşembe akşamları ağabeyim kahveye gider.',0,{git:'gece',is:function(v){gon(v,20);}}],
  gizli:['Başını salladı, ama yüzü düştü.','Siz de herkes gibisiniz demek: önce saklanmayı düşünüyorsunuz. Yine de... perşembe akşamları ağabeyim kahveye gider.',0,{git:'gece',is:function(v){gon(v,10);}}]}},
 gece:{yer:'pazar',c:1,bek:3,tipv:1,kim:'{ad}|Yazmacı',davet:'Perşembe akşamı. Yazma tezgâhının kepengi aralık, içeriden mum ışığı sızıyor.',a:{
  bas:['Kepenkten içeri süzüldün. Kurumaya asılmış yazmaların arasında duruyor, elinde bir mum.','Size bir yazma bastım. Desenini kimseye göstermedim: iki servi, birbirine eğik. Usul böyle değil, servi dimdik durur. Bunlar eğilmiş.',[['(Elini tut.)','el'],['(Yaklaş, öp.)','op'],['Bu ikimize de zarar verir.','zarar']]],
  el:['Elini çekmedi. Boya parmaklarınıza bulaştı, ikinizinkine birden.','Bakın, şimdi ikimiz de aynı renkteyiz. Kimse inkâr edemez artık.',0,{git:'abi',is:function(v){gon(v,22);}}],
  op:['Mum titredi. Öptün. Geri çekilmedi; sonra alnını göğsüne dayadı.','Üç yıldır ilk... (Dışarıda ayak sesleri.) Ağabeyim! Kahveden erken döndü! Arka kapıdan, çabuk!',0,{git:'abi',is:function(v){gon(v,28);v.op=1;}}],
  zarar:['Yazmayı katlayıp eline tutuşturdu.','Haklısınız. Bunu yine de götürün. Servilere bakınca... neyse. Gidin.',0,{git:'son',is:function(v){gon(v,-10);}}]}},
 abi:{yer:'pazar',c:1,bek:2,dogrudan:1,kim:'{abi}|Yazmacının ağabeyi',tip:'tuccar',yas:38,a:{
  bas:['Pazarın ortasında yolunu kesti. Elinde, senin parmaklarındaki boyanın aynısıyla bir yazma.','Bu kız kardeşimin deseni. Senin parmağında da aynı boya var. Şehir konuşuyor. Ya adını koyarsın, ya bu şehirden adını alıp gidersin.',[['Adını koyarım. Onu istiyorum.','iste'],['⚔ Kardeşine kimse karışamaz, sen de.','kavga'],['Haklısın. Bir daha görmeyeceğim.','birak']]],
  iste:['Adam seni tepeden tırnağa süzdü.','Sözün varsa kapıya gel. Kapı usuldür, kepenk değil. Bir hafta veriyorum.',0,{git:'nikah',is:function(v){v.evli0=!!S.es;var e=(S.kisiler||[]).find(function(x){return x.id===S.es;});v.esAd=e?e.ad:'Eşin';}}],
  kavga:['','',0,{kavga:{ad:'{abi}',hasar:11,can:95,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Adam yerden kalktı, tozunu silkeledi.','Yumruğun sağlam. Ama kardeşimin adı yumrukla temizlenmez. Bir hafta. Ya kapıya gelirsin, ya bu şehre gelmezsin.',0,{git:'nikah',is:function(v){v.evli0=!!S.es;var e=(S.kisiler||[]).find(function(x){return x.id===S.es;});v.esAd=e?e.ad:'Eşin';}}],
  yenildin:['Yerde yatarken yukarıda bir pencere açıldı: “Ağabey, yeter!”','(Adam elini uzatıp seni kaldırdı.) Dayak yedin, kaçmadın. Bu da bir şeydir. Bir hafta. Kapıya gel.',0,{git:'nikah',is:function(v){v.evli0=!!S.es;var e=(S.kisiler||[]).find(function(x){return x.id===S.es;});v.esAd=e?e.ad:'Eşin';}}],
  birak:['Adam başını salladı. Yukarıda bir pencere kapandı.','İyi. Akıllı adamsın. Kardeşim için yazık.',0,{git:'son',is:function(v){gon(v,-30);}}]}},
 nikah:{yer:'pazar',c:1,bek:4,tipv:1,kim:'{ad}|Yazmacı',davet:'Tezgâhın üstünde bir yazma duruyor: iki servi, eğik. Yanında bir pusula: “Gel.”',a:{
  bas:['Tezgâhın arkasında ağabeyiyle yan yana oturuyor. Sana ilk defa gündüz gözüyle bakıyor.','Ağabeyim usulünce gelinirse kapıyı açacağını söyledi. Benim de bir şartım var: saklanarak yaşamam. Yanında yürüyeceksem, gündüz yürürüm.',[['Gündüz yürürüz. Evlenelim.','evet',0,function(){return !S.es;}],['Önce eşimle konuşmam gerek.','es',0,function(v){if(S.es)v.esAd=(kisiAd(S.es)||'Eşin');return !!S.es;}],['Bu iş burada bitsin.','bitir']]],
  evet:['Ağabeyi ayağa kalktı, elini uzattı. Yazmacı ise eğik servili yazmayı omzuna örttü, pazarın ortasından seninle yürüdü.','Bakın, herkes bakıyor. Baksınlar. Adımı da söyleyin, yüksek sesle.',0,{git:'son',nam:6,is:function(v){gon(v,20);evlen(v,'Pazarın ortasında, gündüz gözüyle kıyıldı nikâh. '+(kisi(v)||{}).ad+' ile evlendin. Gelin eğik servili bir yazma örtündü.');}}],
  es:['Yüzü bir an karardı, sonra başını kaldırdı.','Biliyorum. Şehir küçük. Git konuş. Ben yazmamı bastım bir kere, silinmez. Ne derse desin, bana yüzüne bakarak gel.',0,{git:'kiskan'}],
  bitir:['Yazmayı katladı, tezgâhın altına koydu.','Peki. Eğik serviler yalnız benim olsun.',0,{git:'son',is:function(v){gon(v,-25);}}]}},
 kiskan:{yer:'han',bek:1,dogrudan:1,kim:'{esAd}|Eşin',tip:'kiz',yas:26,a:{
  bas:['Hana döndüğünde {esAd} odada seni bekliyordu. Yatağın üstüne bir yazma sermiş: iki servi, eğik.','Güzel desen. Servilerin eğildiğini kimse görmez sanmış. Ben gördüm. Bana bir şey söyleyecek misin, yoksa ben mi söyleyeyim?',[['Doğrusu şu: onu da istiyorum.','dogru'],['Bitti. Bir daha gitmeyeceğim.','bitti'],['Yanlış anladın.','yalan']]],
  dogru:['Uzun süre sustu. Sonra yazmayı katladı.','Yüzüme söyledin ya. Erkekler bunu ya hiç söylemez ya en son söyler. ... Kızgınım. Bir hafta konuşmam. Sonra o kadını getir, yüzünü göreyim. Bu evde kim kimin önüne geçer, onu ben bilirim.',0,{git:'son',is:function(v){esGon(-10);gon(v,10);var k=kisi(v);if(k)k.gonul=Math.max(k.gonul,70);}}],
  bitti:['Yazmayı ocağa attı. Alevler servileri sardı, ikisini birden.','Peki. Ama bir dahakine ben görmeden bitir. Görmek, bilmekten zor.',0,{git:'son',is:function(v){esGon(5);gon(v,-40);}}],
  yalan:['Yüzüne baktı, sonra parmaklarına. Boya hâlâ duruyordu.','Parmakların doğruyu söylüyor, sen söylemiyorsun. En çok bu acıttı.',0,{git:'son',is:function(v){esGon(-20);}}]}}
 }},
/* ---- Denizcinin alacaklısı: yarım haritanın bedeli ---- */
alacak:{oran:100,bas:'kapi',sart:function(){return bitti('harita',30);},
 kur:function(){var h=z('harita').v;return {c:S.sehir,r:h.r,kus:h.kus?1:0,dost:h.dost?1:0,bor:adSec(kul(),'e'),
   soz:h.kus?'Altını sen aldın, biliyorum. Payımı ver.':'Altını kıza bıraktığını duydum. Ya sen ödersin, ya kızı bulurum.'};},
 d:{
 kapi:{yer:'han',davet:'Hanın kapısında üç adam. Ortadaki bir defteri açıp kapatıyor, adını sorarak masaları dolaşıyor.',kim:'Kara {bor}|Alacaklı',tip:'haydut',yas:50,a:{
  bas:['Adam masana oturdu, defteri önüne açtı. Bir satırda o ihtiyar denizcinin adı var.','Denizci bana dört yüz akçe borçlu öldü. Mağaraya inen sensin. {soz}',[['Öderim (200 akçe). Kızı rahat bırak.','ode','200'],['⚔ Defterini burada kapatalım.','kavga'],['(Kapıya bak.)','dost',0,function(v){return v.dost;}],['Kızın yerini söylerim, beni rahat bırak.','ihanet',0,function(v){return !v.kus;}]]],
  ode:['Adam satırı çizdi, sonra çizdiği yere baktı.','Ölünün borcunu ödeyen az görülür. Peki. Bu defterde adın yok artık.',0,{para:-200,nam:5,git:'son'}],
  dost:['Kapı açıldı. {r} içeri girdi, kılıcını masaya sapladı; defterin tam ortasına.','Babamın borcu benimdir. Ödenecekse benden. Ama önce bu adamın kim olduğunu hatırla: babamın son sözünü bana o getirdi. Defterini kapat, Kara {bor}.',0,{git:'son',nam:8,is:function(v){v.kurtardi=1;}}],
  kavga:['','',0,{kavga:{ad:'Kara {bor} ve adamları',hasar:12,can:115,ek:2,w:'yendin',l:'yenildin'}}],
  yendin:['Defter çamura düştü. Kara {bor} onu almadan çıktı.','(Kapıdan) Bu defterde senin de adın var artık!',0,{git:'son',is:function(){try{korkuEkle(2);}catch(e){}}}],
  yenildin:['Keseni kendi elleriyle açtılar.','Dört yüz dedik, bulduğumuz kadarını aldık. Kalanını kızdan alırız.',0,{para:-200,git:'kin',is:function(v){v.yenik=1;}}],
  ihanet:['Adam bir şey yazdı, defteri kapattı.','Akıllı adamsın. Herkes böyle akıllı olsa işim kolay olurdu.',0,{git:'kin',is:function(v){v.ihanet=1;}}]}},
 kin:{yer:'arena',bek:20,kim:'{r}|Kılıç ustası',tip:'kiz',yas:33,davet:'Arenanın kumunda biri bekliyor. Kılıcı çekili, kolu sargılı.',a:{
  bas:['Sargının altında taze bir yara var.','Kara {bor} kapıma geldi. Babamın ölürken “acele etmeyen adam” dediği sendin. Bu sefer acele etmişsin.',[['⚔ Hakkını al.','kavga'],['Haklısın. Borcunu ben öderim (200 akçe).','ode','200']]],
  kavga:['','',0,{kavga:{ad:'{r}',hasar:13,can:100,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['Kılıcı kumun içine düştü. Almadı.','Yendin. Babam gibi: kazanır, kaybettiğini sonra anlar. Git.',0,{git:'son'}],
  yenildin:['Kılıcın ucu boğazında durdu, ilerlemedi.','Ben sen değilim. ... Bunu hatırla, her sabah.',0,{git:'son'}],
  ode:['Parayı aldı, saymadı.','Para yarayı kapatmaz. Ama Kara {bor} artık gelmez. Bir daha arenama girme.',0,{para:-200,git:'son'}]}}
 }},
/* ---- Komşu şehrin reisi: çete reisliğinden sonra ---- */
reis:{oran:100,bas:'haber',sart:function(){return lider().length>=1&&S.gun>=20;},
 kur:function(){var L=lider(),c=!L.length||L.indexOf(S.sehir)>=0?S.sehir:L[0],c2=komsu(c),y=S.yeralti||{};if(y.lider&&y.lider[c2]){var A=Object.keys(CITIES).filter(function(x){return !y.lider[x]&&x!==c;});if(A.length)c2=A[Math.floor(R()*A.length)];}return {c:c,c2:c2,reis:adSec(kul(c2),'e'),adam:adSec(kul(c),'e')};},
 d:{
 haber:{yer:'arka',c:1,davet:'Arka sokakta adamların bir köşede toplanmış. Biri yerde, yüzü kan içinde. Seni görünce susuyorlar.',kim:'{adam}|Çetenden biri',tip:'haydut',yas:24,a:{
  bas:['Yerdeki çocuk doğrulmaya çalıştı.','Reis... {a2} çetesinden geldiler. Haraç kesemizi aldılar, bana da bunu bıraktılar. (Kanlı bir mendil uzattı; köşesinde bir nal işlenmiş.) “Reisinize söyleyin, {reis} selam yolladı” dediler.',[['Kesemizi geri alacağız.','al'],['Önce kim olduğunu öğrenelim.','ogren'],['(Mendili cebine koy, sus.)','sus']]],
  al:['Adamların ayağa kalktı, bıçaklar kınından yarım çıktı.','Emret reis, bu gece gideriz! (En yaşlısı başını salladı.) Acele etme reis. {reis} kör değildir, yolda bekler.',0,{git:'pusu'}],
  ogren:['Yaşlı bir hırsız yanına sokuldu.','{reis}: {a2} arka sokaklarının reisi. Eskiden nalbanttı, nal fırlatır, kafa kırar. Üç şehrin hepsine göz dikmiş. Ya şimdi durdurursun, ya senin şehrin dördüncüsü olur.',[['Ona haber yollayalım: konuşalım.','elci'],['Yolunu keselim.','al']]],
  sus:['Mendili cebine koydun. Adamların birbirine baktı.','(Fısıltıyla) Reis korktu mu? ... Korkmadı. Bekliyor. Değil mi?',0,{git:'pusu',is:function(){try{var y=S.yeralti;y.saygi=Math.max(0,(y.saygi||0)-3);}catch(e){}}}],
  elci:['Bir çocuğu nal işlemeli mendille {a2} yoluna yolladın.','(Üç gün sonra çocuk döndü.) Reis {reis} “konuşacaksa yolda konuşsun” dedi. Bir de mendilin öbür köşesine bir bıçak saplamış.',0,{git:'pusu'}]}},
 pusu:{yer:'yol',bek:2,kim:'{reis}|{a2} reisi',tip:'haydut',yas:41,davet:'Yolun kıvrımında bir nal çakılı bir ağaç. Ağacın arkasından ıslık sesi.',a:{
  bas:['Ağacın arkasından iri yarı bir adam çıktı, elinde bir nal. Arkasında altı adam.','Demek {ev} reisi sensin. Kesen bende. İstersen yolda konuşalım dedim, işte yol. Konuş.',[['Kesemi ver, şehrine dön.','soz'],['Haraç yollarını bölüşelim.','ortak'],['⚔ Konuşmaya gelmedim.','kavga']]],
  soz:['Adam güldü, nalı havaya atıp tuttu.','Kesen mi? Al. (Keseyi attı, boştu.) İçindekini adamlarıma dağıttım. Onlar senin adamlarından daha iyi saklar.',[['⚔ O zaman ödeşelim.','kavga'],['Haraç yollarını bölüşelim.','ortak']]],
  ortak:['Adam nalı cebine koydu, ilk defa ciddi baktı.','Bölüşmek... Sen {ev}, ben {a2}. Aradaki yol ikimizin. Kervan basan senin adamın olursa yarısı benim, benim adamım olursa yarısı senin. El sıkış.',0,{git:'ihanet',is:function(v){v.ortak=1;}}],
  kavga:['','',0,{kavga:{ad:'{reis} ve adamları',hasar:13,can:125,ek:2,w:'yendin',l:'yenildin'}}],
  yendin:['Adamları dağıldı. {reis} yerden doğruldu, nalını aradı, bulamadı: sen ayağına basıyordun.','Tamam. Bu yol senin. Ama {a2} benim. Oraya gelirsen nal değil, kapı bulursun.',0,{git:'in',is:function(){try{var y=S.yeralti;y.saygi=(y.saygi||0)+8;}catch(e){}}}],
  yenildin:['Gözünü açtığında yolun kenarındaydın. Kesen boştu, mendil göğsüne iğnelenmişti.','(Mendilin üstüne kömürle yazılmış:) “Bir dahakine şehrine gelirim.”',0,{git:'in',is:function(v){v.yenik=1;}}]}},
 ihanet:{yer:'arka',c:1,bek:25,dogrudan:1,kim:'{adam}|Çetenden biri',tip:'haydut',yas:24,a:{
  bas:['O yüzü kan içindeki çocuk koşarak geldi, bu sefer yüzü sağlam, gözleri kocaman.','Reis! Ortağın {reis}, bizim kervanı bastı, payını vermedi; üstüne bizim iki adamı kendi çetesine almış. “Ortaklık bitti” diyor herkes.',[['Kendi adamlarımız döndü mü?','don'],['{a2} yoluna çıkıyoruz.','git']]],
  don:['Çocuk başını eğdi.','Biri döndü. Öteki dönmeyecekmiş. ... Reis, mendil hâlâ cebinde mi?',[['Cebimde. {a2} yoluna çıkıyoruz.','git']]],
  git:['Adamların sessizce silahlarını kuşandı.','(Yaşlı hırsız) {a2} arka sokaklarına gece girilir reis. Kapısının önünde nal çakılıdır, oradan bilirsin.',0,{git:'in'}]}},
 in:{yer:'arka',cx2:1,bek:3,kim:'{reis}|{a2} reisi',tip:'haydut',yas:41,davet:'Dar bir kapının eşiğine bir nal çakılmış. İçeriden çekiç sesi geliyor: biri gece yarısı nal dövüyor.',a:{
  bas:['Örsün başında {reis}. Seni görünce çekici bırakmadı.','Geldin demek. Herkes gelir, kimse çıkmaz derler buradan. ... Yalan, çıkan çok oldu, topallayarak.',[['⚔ Teke tek. Kazanan iki şehrin reisi.','kavga'],['Bu şehir sana kalsın; benimkine bir daha girme.','barıs'],['(Mendili örsün üstüne bırak.)','mendil']]],
  mendil:['{reis} kanlı mendile uzun uzun baktı. Köşesindeki nalı parmağıyla okşadı.','Bunu kızım işlemişti. Çocuğunu dövdürdüğüm adama bunu bıraktım, kızım duysa yüzüme bakmaz. ... Teke tek, ama silahsız. Kazanan iki şehrin reisi, kaybeden bu mendili saklar.',[['⚔ Kabul.','kavga']]],
  'barıs':['Adam çekici indirdi.','Akıllıca. Ama akıllı reisin adamları onu az sever. Haydi, sözümüz söz.',0,{git:'son',is:function(){try{var y=S.yeralti;y.saygi=Math.max(0,(y.saygi||0)-5);}catch(e){}}}],
  kavga:['','',0,{kavga:{ad:'{reis}',hasar:15,can:130,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['{reis} örsün dibine çöktü. Adamları birer birer bıçaklarını yere bıraktı.','Bu şehrin arka sokakları artık senin. Yalnız... şu örsü yerinden kaldırma. Kızım her sabah buraya bakar.',0,{git:'son',nam:10,is:function(v){try{var y=S.yeralti;y.lider=y.lider||{};y.lider[v.c2]=true;y.saygi=(y.saygi||0)+20;}catch(e){}v.aldi=1;}}],
  yenildin:['Örsün soğuk demiri yanağına değiyor. {reis} ayağını göğsünden çekti.','Git. Şehrine dön, adamlarına “{reis} merhamet etti” de. İnanmazlar, ama söyle.',0,{git:'son',is:function(v){try{var y=S.yeralti;y.saygi=Math.max(0,(y.saygi||0)-10);}catch(e){}}}]}}
 }}
};
var IP={
 anasi:{iz:['{a2} pazarında narlı perdeyi ara','Perdeci bir kadın, perdeleri satmıyor.'],ana:['{s3} hanının üst katına çık','Tezgâh sesi gelen oda.'],bulus:['{ev} hanına dönün','Hancıya söyleyecekleriniz var.']},
 yazma:{cesme:['Akşam pazarın çeşmesine in','Boyalı parmaklar yıkanacak.'],gece:['Perşembe akşamı yazma tezgâhı','Ağabeyi kahvede.'],nikah:['Yazmacının tezgâhına git','Ağabeyi bir hafta verdi.']},
 alacak:{kin:['Arenaya uğra','Biri seni bekliyor.']},
 reis:{pusu:['{a2} yoluna çık','Nal çakılı ağaç.'],in:['{a2} arka sokaklarına gir','Kapısında nal çakılı.']}
};
Object.keys(YENI).forEach(function(a){if(IP[a])YENI[a].ipucu=IP[a];Z.ekle(a,YENI[a]);});
})();
