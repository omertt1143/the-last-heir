/* BAĞLI HİKÂYELER 6 (motor: oyun_67_zincir.js). Oyuncunun yaptıklarından doğar: savaş kazanmak, kaybetmek, arena, ticaret, asker beslemek.
   Sayaçlar S.z81 {zf zafer, yn yenilgi, ar arena galibiyeti}. Düğümdeki oz:[anlatım, söz] araya zaman girince yapılan hatırlatmadır (oyun_82_ozet); her yeni düğümde yazılır. isim: görev listesindeki ad.
   Yeni hikâye buraya aynı biçimde eklenir. Sıklık oyun_67'dedir, hikâye çoğaltmak bölünmeyi artırmaz. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N||N.z81)return;N.z81=1;
var kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},ad=function(c,x){return adSec(kul(c),x||'e');};
var Z=function(){var z=S.z81=S.z81||{zf:0,yn:0,ar:0};return z;},bec=function(a){return (S.beceri||{})[a]||0;};
var iki=function(){var c=S.sehir,c2=N.komsu(c),c3=N.komsu(c2);if(c3===c)c3=c2;return {c:c,c2:c2,c3:c3,ch:c3};};
var mor=function(n){return function(){if(S.asker&&S.asker.sayi)S.asker.moral=Math.max(5,Math.min(100,(S.asker.moral||0)+n));};};
if(typeof savasBitir==='function'){var _sb=savasBitir;savasBitir=function(s){var sv=S&&S.savas,yeni=sv&&!sv.bitti,r=_sb.apply(this,arguments);try{if(yeni&&!sv.ogr){if(s==='zafer')Z().zf++;else if(s==='yenilgi')Z().yn++;}}catch(e){}return r;};}
if(typeof duelloBitir==='function'){var _db=duelloBitir;duelloBitir=function(z){var d=S&&S.duello,yeni=d&&!d.bitti,r=_db.apply(this,arguments);try{if(yeni&&z&&/^(arena|turnuva)$/.test(d.tip))Z().ar++;}catch(e){}return r;};}

/* 1) Sancak: kazandığın savaştan sonra */
N.ekle('sancak',{isim:'Yırtık sancak',oran:100,bas:'cocuk',sart:function(){return Z().zf>=1&&orduSay()>=5;},kur:function(){var v=iki();v.ad=ad(v.c2);v.ana=ad(v.c2,'k');return v;},
 ipucu:{ana:['{s2} pazarda {ana} adlı kadını bul','Sancaktar çocuğun annesi.'],donus:['Hana uğra','{ad} senden haber sormuş.']},
 d:{
 cocuk:{yer:'yol',davet:'Kazandığın savaşın yerinden geçiyorsunuz. Çalının içinde bir kumaş parçası kıpırdıyor.',kim:'{ad}|Karşı tarafın sancaktarı',tip:'delikanli',yas:16,a:{
  bas:['Çalının altından bir çocuk çıktı. Göğsüne sardığı bez, yendiğin ordunun sancağı.','Vermem! Üç gündür buradayım, vermedim! Beni öldürün, sonra alın!',[['Kaç yaşındasın sen?','yas'],['Sancak senin olsun. Ekmek ister misin?','ekmek'],['Sancağı ver, git.','al']]],
  yas:['Dudağı titredi, çenesini kaldırdı.','On altı. ... Sancağı tutan düştü. Yanında ben vardım. Biri tutmalıydı.',[['Sancak senin olsun. Eve git.','ekmek'],['Sancağı ver, git.','al']]],
  ekmek:['Ekmeği iki eliyle tuttu, ama önce sancağı katladı. Dikkatle, dörde.','{s2} evim. Annem {ana}, pazarda ip boyar. Yürüyebilirsem on günde varırım. ... Siz kazandınız. Niye almıyorsunuz?',0,{nam:6,git:'ana',is:function(v){v.iyi=1;mor(4)();}}],
  al:['Bezi çekip aldın. Direnmedi. Kollarını bir süre öyle, boş tuttu.','... Adım {ad}. {s2} evim. Annem sorarsa, üç gün tuttu deyin.',0,{git:'ana',is:function(v){v.iyi=0;}}]}},
 ana:{yer:'pazar',cx2:1,bek:6,oz:['Kazandığın savaşın yerinde {ad} adlı bir çocuk bulmuştun. Yenilen ordunun sancağını üç gün göğsünde saklamış.','(Oğlu sana annesinin adını söylemişti: {ana}, ip boyar.)'],davet:'Bir kadın kırmızı ipleri asıyor. Kapısının üstünde, tersine çevrilmiş bir çift çocuk ayakkabısı.',kim:'{ana}|İp boyacısı',tip:'dul',yas:41,a:{
  bas:['Kılığından tanıdı seni. Elindeki ip yere düştü, kırmızı bir iz bıraktı.','Siz o ordunun başısınız. ... Oğlum nerede?',[['Yaşıyor. Yolda, yürüyor.','yas',0,function(v){return v.iyi;}],['Yaşıyor. Sancağı bende.','ver',0,function(v){return !v.iyi;}]]],
  yas:['Ayakkabıları indirdi, düzeltti, kapının önüne koydu. Burunları içeri bakacak şekilde.','Üç gün sancak tutmuş... Evde bir testiyi iki dakika tutamazdı. Şu ipi alın. Kırmızının en iyisi. Kılıcınıza sararsınız, kanı göstermez.',0,{nam:8,git:'donus',k:{hitabet:10}}],
  ver:['Bezi önüne koydun. Kadın dokundu, sonra geri itti.','Bunu istemem. Bunu boyayan bendim, biliyor musunuz? Kırmızısı çabuk solar demiştim. ... Yaşıyor ya. Gerisi bez.',[['Sancağı ona verin. Hak etti.','verdi']]],
  verdi:['Katladı. Dörde, tıpkı oğlu gibi.','Söylerim ona. “Alan geri getirdi” derim. Buna inanmaz. Ben de inanmıyorum.',0,{nam:6,git:'donus',is:function(v){v.iyi=1;}}]}},
 donus:{yer:'han',bek:50,oz:['Savaş meydanında bulduğun sancaktar çocuk {ad} evine dönmüştü. Annesiyle {s2} tanışmıştın.','Beni tanıdınız mı? Çalının altındaki. Sancağı tutan.'],davet:'Hanın kapısında genç biri duruyor. Boyu uzamış, elinde kırmızı bir ip yumağı.',kim:'{ad}|Eski sancaktar',tip:'delikanli',yas:17,a:{
  bas:['Selam verecekti, hangi ordunun selamını vereceğini bilemedi.','Annem “git, yüzüne bak” dedi. Baktım. Şimdi ne yapacağımı söylemedi.',[['Bana bir sancaktar lazım.','gel'],['Annenin ipleri kurumaz, yardıma git.','git']]],
  gel:['Uzun süre konuşmadı. Sonra yumağı açtı, bir ucunu senin kılıcına bağladı.','Üç gün tuttum, tutmayı biliyorum. Ama bir şartım var: kaçarsak önce sancak kaçar. ... Şaka. Annem “şaka yap” dedi.',0,{nam:10,git:'son',is:mor(12)}],
  git:['Omuzları indi. Üzülmedi, dinlendi sanki.','Bunu biri söylesin istiyordum. Kendim söyleyince korkaklık oluyordu. ... İpiniz biterse uğrayın.',0,{nam:12,para:60,git:'son',k:{hitabet:20}}]}}
 }});

/* 2) Boru: kaybettiğin savaştan sonra */
N.ekle('boru',{isim:'Susan boru',oran:100,bas:'kacak',sart:function(){return Z().yn>=1;},kur:function(){var v=iki();v.ad=ad();return v;},
 ipucu:{gece:['Yola çık, geceyi yolda geçir','Borazancı borusunu çalmıyor.'],cal:['Yola çık','{ad} sana bir şey duyurmak istiyor.']},
 d:{
 kacak:{yer:'han',davet:'Köşede bir adam, önünde ezik bir boru. Senin bozgununu anlatıyorlar, o her cümlede biraz daha küçülüyor.',kim:'{ad}|Eski borazancın',tip:'delikanli',yas:28,a:{
  bas:['Seni görünce kalkmaya çalıştı, tabureyi devirdi.','Ben... o gün çekil borusunu ben çaldım. Siz emretmeden. Herkes ona göre kaçtı. Bozgun benim yüzümden.',[['Neden çaldın?','neden'],['Çalmasan hepimiz ölürdük.','olur'],['Kaçağın yeri asker değil.','kov']]],
  neden:['Boruya baktı, ağzı ezilmişti.','Kardeşimin düştüğünü gördüm. Nefesim kendiliğinden çıktı. Çekil sesiydi. Ben üflemedim, o çıktı.',[['Çalmasan hepimiz ölürdük.','olur'],['Kaçağın yeri asker değil.','kov']]],
  olur:['Başını kaldırdı. Handakiler de sustu.','Bunu bana ilk söyleyen sizsiniz. Ama ben o sesi her gece duyuyorum. ... Yanınızda yürüyebilir miyim? Çalmam. Yalnız yürürüm.',[['Yürü.','gel']]],
  gel:['Boruyu bir beze sardı, heybesinin en dibine koydu.','Nerede dur derseniz orada dururum. Yalnız gece beni nöbete yazmayın, uyuyamıyorum zaten, ayıp olur ötekilere.',0,{nam:4,git:'gece'}],
  kov:['Boruyu masada bıraktı, kapıdan çıktı. Kapı yavaş kapandı.','(Hancı boruyu eline aldı.) Bunu alan yok ki. Ezik.',0,{git:'son'}]}},
 gece:{yer:'yol',bek:12,oz:['{ad}: kaybettiğin savaşta senden emir almadan çekil borusu çalan borazancı. Onu yanına almıştın.','Handa bana “yürü” demiştiniz. Yürüyorum hâlâ.'],davet:'Gece yarısı ince bir ses var. {ad} kampın dışında, boruyu ağzına götürüyor, indiriyor.',kim:'{ad}|Borazancın',tip:'delikanli',yas:28,a:{
  bas:['Boru ağzında, ama ses yok. Yalnız nefes.','Üfleyemiyorum. Dudağım çekil sesini biliyor yalnız, başka ses çıkmıyor.',[['Başka bir ses öğret ona. Kardeşin ne severdi?','kardes'],['Boruyu bana ver, ben üfleyeyim.','ben']]],
  kardes:['Düşündü. Yüzü ilk kez gevşedi.','Bir düğün havası vardı. Çok kötü söylerdi. ... (Üfledi. Yarım, çatlak, ama düğün havası.) Duydunuz mu? Çekil değildi!',0,{nam:4,git:'cal',is:mor(5)}],
  ben:['Üfledin. Yaşlı bir katır gibi bir ses çıktı. Kampın yarısı uyandı, yarısı güldü.','(Gülmekten iki büklüm) Bu... bu ne çekil, bu ne hücum! Bu inek! Verin şunu, verin, askerin moralini bozacaksınız!',0,{nam:4,git:'cal',is:mor(7)}]}},
 cal:{yer:'yol',bek:20,oz:['Borazancın {ad} bir gece borusundan ilk kez çekilden başka bir ses çıkarmıştı.','O geceden beri çalışıyorum, uzakta, kimse duymasın diye.'],davet:'Önünüzde dar bir vadi. {ad} atını yanına sürdü, borusu elinde, ezik yerini çekiçle düzeltmiş.',kim:'{ad}|Borazancın',tip:'delikanli',yas:28,a:{
  bas:['Yukarıda gölgeler var: birileri vadinin başını tutmuş.','İki yüz kişi gibi ses çıkarabilirim. Vadi büyütür. Ama bir kere yanlış üflersem yerimizi belli ederim. Siz deyin.',[['Üfle.','ufle'],['Sus, usulca geçelim.','sus']]],
  ufle:['Hücum sesi vadiye çarptı, döndü, çoğaldı. Yukarıdaki gölgeler birbirine baktı, sonra kaçtı.','(Boruyu indirdi, dudağı kanıyordu.) Çekil değildi. ... Kardeşim duymuştur. O kadar bağırdım.',0,{nam:14,git:'son',is:mor(12),k:{taktik:20}}],
  sus:['Atların ağzını tuttunuz. Bir saat sürdü. Kimse fark etmedi.','Susmayı da bilmek lazımmış. O gün bilseydim... Neyse. Bugün bildim.',0,{nam:8,git:'son',k:{taktik:15,izsurme:15}}]}}
 }});

/* 3) Şampiyon: arenada kazandıkça */
N.ekle('sampiyon',{isim:'Yaşlı şampiyon',oran:100,bas:'rica',sart:function(){return Z().ar>=2;},kur:function(){var v=iki();v.ad=ad();v.torun=ad(null,'k');return v;},
 ipucu:{gun:['{ev} arenasına dön','{ad} ile dövüşeceksin.'],kemer:['{ev} hanına uğra','Yaşlı şampiyon seni soruyor.']},
 d:{
 rica:{yer:'arena',davet:'Tribünün altında yaşlı bir dövüşçü seni izliyor. Belinde yirmi yıllık bir şampiyon kemeri.',kim:'{ad}|Eski şampiyon',tip:'tuccar',yas:63,a:{
  bas:['Elini uzattı. Parmaklarının ikisi eğri kaynamış.','Dövüşünü seyrettim, iyisin. Benden istediğim şu: torunum gelecek hafta ilk kez arenaya geliyor. Dedesini hiç dövüşürken görmedi. Bana bir kere yenilir misin?',[['Yenilirim.','olur'],['Yenilmem. Ama seninle dövüşürüm.','durust'],['Seni ezerler dede, vazgeç.','vaz']]],
  olur:['Gözleri doldu, sinirlendi gözlerine.','İyi. Ama belli etme. Çocuklar yalandan anlar, büyüklerden iyi anlar.',0,{git:'gun',is:function(v){v.yen=1;}}],
  durust:['Uzun süre baktı, sonra güldü. Dişleri de eksikti.','İşte bunu duymak istedim galiba. Yirmi yıldır herkes bana yeniliyor zaten. Gel, dövüşelim. Sahiden.',0,{nam:4,git:'gun',is:function(v){v.yen=0;}}],
  vaz:['Kemerini düzeltti.','Haklısın. Haklı adamlarla konuşmak ne sıkıcı.',0,{git:'son'}]}},
 gun:{yer:'arena',c:1,bek:7,oz:['Eski şampiyon {ad}, torunu {torun} ilk kez arenaya geleceği gün seninle dövüşmek istemişti.','Geldin. Ben de gelmezsin sanıp rahatlamıştım.'],davet:'Bugün tribünün en önünde küçük bir kız oturuyor. {ad} kuma çıkmış, seni bekliyor.',kim:'{ad}|Kumun ortasında',tip:'tuccar',yas:63,a:{
  bas:['Kemeri parlatmış. Dizi titriyor, kılıcı titremiyor.','(Fısıldadı) {torun} şu öndeki. El sallama, utanır. ... Hazır mısın?',[['▶ Bütün gücünle dövüş','dov'],['(Bir açık ver, düş.)','dus']]],
  dov:['','',0,{kavga:{ad:'{ad}',hasar:8,can:85,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Dizinin üstüne çöktü. Tribün sustu. Küçük kız kuma atladı, koştu, dedesinin değil senin karşına dikildi.','({torun}) Dedem üç kere kalktı! Saydım! Sen kaç kere kalkabilirsin?',0,{nam:8,git:'kemer',k:{dovus:15},is:function(v){v.son='yendin';}}],
  yenildin:['Kumdaydın. Üstünde yaşlı bir yüz vardı, senden daha şaşkın.','(Fısıldadı) Sahiden mi? ... Sahiden! {torun}! Sahiden yendim!',0,{nam:6,git:'kemer',is:function(v){v.son='yenildin';}}],
  dus:['Düştün. Güzel düştün. Tribün ayağa kalktı. Yaşlı adam elini uzattı, seni kaldırırken kulağına eğildi.','Kötü oyuncusun. Ama {torun} bağırıyor bak. Sağ ol.',0,{nam:3,git:'kemer',is:function(v){v.son='dustun';}}]}},
 kemer:{yer:'han',c:1,bek:25,oz:['Yaşlı şampiyon {ad} ile {ev} arenasında, torununun önünde dövüşmüştün.','O gün kumda karşımda duran sendin. Dizim hâlâ hatırlıyor.'],davet:'{ad} hanın köşesinde, dizi sarılı. Kemer belinde değil, masanın üstünde.',kim:'{ad}|Eski şampiyon',tip:'tuccar',yas:63,a:{
  bas:['Kemeri sana doğru itti.','{torun} her gün anlatıyor. Her anlatışında ben biraz daha uzun boylu oluyorum. Bu artık bana büyük. Al.',[['Bu senin.','red'],['Alırım. Torunun büyüyünce ona veririm.','torun']]],
  red:['Düşündü, kemeri geri çekti, ama takmadı.','O zaman duvara asarım. Altına da senin adını yazarım. “Bununla dövüştü” diye. Kim kazandı yazmam.',0,{nam:12,git:'son',k:{dovus:20}}],
  torun:['Gözünü kaçırdı, dizini ovdu.','Vermene gerek kalmayacak, gelip alacak. Dün bana karşı kılıç çekti. Tahta. Dizime vurdu. Çok güzel vurdu.',0,{nam:10,git:'son',k:{dovus:30}}]}}
 }});

/* 4) Terazi: ticaret yaptıkça */
N.ekle('terazi',{isim:'Hileli terazi',oran:90,bas:'hile',sart:function(){return bec('ticaret')>=30&&S.gun>=15;},kur:function(){var v=iki();v.ad=ad();v.usta=ad(v.c2);return v;},
 ipucu:{usta:['{s2} demircide teraziciyi bul','Hileli ağırlıkları döken adam.'],gun:['{ev} pazarına dön','Terazi meydanda tartılacak.']},
 d:{
 hile:{yer:'pazar',davet:'Bir kadın aynı çuvalı üçüncü kez tarttırıyor. Her seferinde daha hafif çıkıyor.',kim:'{ad}|Zahireci',tip:'tuccar',yas:49,a:{
  bas:['Ağırlığı eline aldın. Ticaretten anlayan bir el bunu bilir: altı oyuk.','Terazim temizdir! Kadı mühürledi! Çuvalı delikmiş, dökülüyormuş, ben ne yapayım?',[['Ağırlığın altını göster.','goster'],['Kaça susarım, biliyor musun?','sus'],['Ağırlığı nereden aldın?','nere']]],
  goster:['Çevirdin. Kurşunla kapatılmış bir oyuk. Kalabalık bir adım yaklaştı.','(Ter içinde) Ben de böyle aldım! {s2} bir demirci döküyor, bütün çarşı ondan alır! Bütün çarşı!',0,{nam:6,git:'usta',k:{ticaret:15}}],
  nere:['Etrafına baktı, sesini kıstı.','{s2}. Bir demirci. Adı {usta}. Çarşının yarısı onun ağırlığını kullanır. Ben söylemedim.',0,{git:'usta',k:{hitabet:8}}],
  sus:['Avcuna otuz akçe koydu. Kadın bunu gördü. Hiçbir şey demedi, çuvalını alıp gitti.','Akıllı adamsın. Terazi herkese göre tartar.',0,{para:30,nam:-3,git:'son',is:function(){S.korku=(S.korku||0)+2;}}]}},
 usta:{yer:'demirci',cx2:1,bek:1,oz:['{ev} pazarında zahireci {ad} altı oyuk ağırlıkla mal tartıyordu. Ağırlıkları {s2} {usta} adlı bir demirci döküyormuş.','(Cebinde o oyuk ağırlık var. Avcun kadar, ama hafif.)'],davet:'Dükkânın rafında sıra sıra ağırlıklar. Hepsi aynı boy, birini kaldırdın: hafif.',kim:'{usta}|Dökümcü',tip:'tuccar',yas:57,a:{
  bas:['Elindeki ağırlığı görünce çekici bıraktı. Kaçmadı.','Kaç yıldır bekliyordum birini. Oyuğu biri fark etsin diye. On iki yıldır kimse etmedi. Ya da etti, sustu.',[['Neden yaptın?','neden'],['Doğrusunu döker misin?','dok']]],
  neden:['Bir kutu çıkardı, içinde tek bir ağırlık.','Bu doğrusu. İlk bunu döktüm. Kimse almadı. “Ağır” dediler. Oğlum hastaydı, bir oyuk açtım, hepsi satıldı o gün.',[['Doğrusunu döker misin? Ben alırım.','dok']]],
  dok:['Ocağı körükledi. Sabaha kadar döktünüz, sen de tuttun kalıbı.','Kırk tane. Götür, meydanda herkesin önünde tart. Beni de söyle. Adımı sakla dersem yine oyuk olur.',0,{git:'gun',k:{zanaat:20},nam:4}]}},
 gun:{yer:'pazar',c:1,bek:1,oz:['Demirci {usta} hileli ağırlıkların doğrusunu dökmüştü. {ev} pazarında herkesin önünde tartılacaktı.','Yine sen... O oyuk ağırlığı elimden alan.'],davet:'Meydana bir terazi kurdun. Zahireci {ad} tezgâhının arkasından bakıyor.',kim:'{ad}|Zahireci',tip:'tuccar',yas:49,a:{
  bas:['Doğru ağırlık bir kefede, oyuk olan ötekinde. Kefe gürültüyle indi. Bütün çarşı duydu.','Bitirdin beni. Hepimizi bitirdin.',[['Doğru ağırlığı ilk sen al. Bedava.','ver'],['Çaldıklarını geri ver.','geri']]],
  ver:['Aldı. Elinde tarttı, sanki ilk defa bir şeyin gerçek ağırlığını biliyordu.','... Ağırmış. (O kadının çuvalını kendi eliyle yeniden doldurdu.) Yarın öteki tezgâhlar da ister. Senin ağırlığın diye satarım, payın benden.',0,{para:140,nam:12,git:'son',k:{ticaret:35}}],
  geri:['Kuyruk akşama kadar sürdü. Kimi üç akçe aldı, kimi bir avuç arpa. Kimse fazlasını istemedi.','Sekiz yüz akçe verdim bugün. Tuhaf, eve daha hafif gidiyorum. Terazi işte.',0,{nam:18,git:'son',k:{ticaret:20,hitabet:15}}]}}
 }});

/* 5) Ölü ulak */
N.ekle('posta',{isim:'Ölü ulağın çantası',oran:90,bas:'canta',sart:function(){return S.gun>=20;},kur:function(){var v=iki();v.kiz=ad(v.c2,'k');v.asik=ad(v.c3);v.tuc=ad(v.c2);return v;},
 ipucu:{mek:['{s2} hana uğra, {kiz} adına mektup var','Dört yıl gecikmiş bir mektup.'],son2:['{s3} pazarda {asik} adlı adamı bul','Mektubu yazan.']},
 d:{
 canta:{yer:'yol',davet:'Yol kenarında çoktan ölmüş birinin çantası. Deri çatlamış, içi mektup dolu.',kim:'Ulak çantası|Çalıların dibinde',tip:'delikanli',hay:'mektup',a:{
  bas:['Mektupların çoğunu yağmur yemiş. Yalnız biri sağlam: mum mühürlü, üstünde “{kiz}, {a2}, han”.','(Tarih dört yıl öncesinin.)',[['Götüreyim.','al'],['(Aç, oku.)','oku'],['Dört yıl geçmiş, bırak.','birak']]],
  al:['Çantayı da aldın. Boş ama ağır.','(Ulak onu göğsünün altına almış, düşerken bile.)',0,{nam:3,git:'mek'}],
  oku:['Tek satır: “Baharda geleceğim, beni bekle. Gelmezsem bekleme. {asik}.”','(Mührü yeniden bastırdın. Tam oturmadı.)',0,{git:'mek',is:function(v){v.ok=1;}}],
  birak:['Çantayı kapattın. Rüzgâr kapağını yeniden açtı.','(İki adım gittin. Kapak bir daha çarptı.)',0,{git:'son'}]}},
 mek:{yer:'han',cx2:1,bek:1,oz:['Yolda ölmüş bir ulağın çantasını bulmuştun. İçinde {kiz} adına dört yıllık bir mektup vardı.','(Mektup hâlâ çantada. Üstündeki yazı biraz daha soluk.)'],davet:'Hanın mutfağından bir kadın çıktı. Hancı ona “{kiz}” diye seslendi.',kim:'{kiz}|Hanın aşçısı',tip:'dul',yas:27,a:{
  bas:['Zarfı tanıdı. Ellerini önlüğüne sildi, sildi, almaya cesaret edemedi.','Bu onun yazısı. Dört yıl önce... Ben “bir satır bile yazmadı” diye herkese... Siz bunu nerede buldunuz?',[['Ulak yolda ölmüş.','olmus'],['Mühür kırık. Ben açtım, affet.','affet',0,function(v){return v.ok;}]]],
  olmus:['Okudu. Tek satırmış. Üç kere okudu.','“Gelmezsem bekleme.” ... Beklemedim ki. Kızdım. İki yıl kızdım. Kızmak da beklemekmiş.',[['Onu bulayım mı?','bul'],['Şimdi biliyorsun. Yeter mi?','yeter']]],
  affet:['Sana baktı, kızmadı.','İyi ki açmışsınız. Biri okumuş en azından. (Okudu.) “Gelmezsem bekleme.” Ben kızdım ona. Dört yıl, sanki yazmamış gibi.',[['Onu bulayım mı?','bul'],['Şimdi biliyorsun. Yeter mi?','yeter']]],
  bul:['Önlüğünün bağını çözdü, yine bağladı.','{s3} derlerdi. Pazarda. Yaşıyorsa... yaşıyorsa ona deyin ki bir satır geldi. Gerisini demeyin.',0,{nam:4,git:'son2'}],
  yeter:['Mektubu ocağın üstündeki tuz kutusuna koydu.','Yeter. Her gün tuz alırken görürüm. Oturun, size çorba. Dört yıllık yoldan gelmişsiniz.',0,{nam:7,can:25,git:'son'}]}},
 son2:{yer:'pazar',cx:1,bek:0,oz:['{kiz} dört yıl geciken mektubu okumuştu. Yazanı, {asik} adlı adamı bulmanı istemişti.','(Ondan öğrendiğin söz: “bir satır geldi” de, gerisini deme.)'],davet:'Tek bacaklı bir adam tezgâhında tahta kaşık oyuyor. Kaşıkların sapında hep aynı harf.',kim:'{asik}|Kaşıkçı',tip:'delikanli',yas:31,a:{
  bas:['Kaşığın sapındaki harf, {kiz} adının ilk harfi.','Buyurun, ikisi üç akçe. Harfi sormayın, herkes sorar.',[['“Bir satır geldi” dedi.','de'],['Neden gitmedin?','neden']]],
  neden:['Olmayan bacağına baktı.','Baharda gidecektim. Kışın bu oldu. Yazdım, cevap gelmedi. “Bekleme” demiştim, sözümü dinlemiş dedim.',[['Mektup dün vardı. “Bir satır geldi” dedi.','de']]],
  de:['Bıçak elinde kaldı. Uzun süre ne oydu ne konuştu.','... Dün mü? Dün! (Kaşıkların hepsini bir çuvala doldurdu, çuvalı sırtladı, koltuk değneğini aradı, elindeydi.) Hangi yol? Hangi yol {a2} yolu?',[['(Onu arabana al.)','al'],['(Yolu göster.)','yol']]],
  al:['Bütün yol konuşmadı. Hanın kapısında inemedi. Kapı içeriden açıldı.','({kiz}) Geç kaldın. ({asik}) Yazdım ya. ({kiz}) Dün geldi. (İkisi de güldü, ikisi de ağladı. Çorba yandı.)',0,{nam:16,git:'son',is:mor(4)}],
  yol:['Tek bacağıyla senden hızlı yürüdü. Arkasından kaşıklar düştü, dönüp almadı.','(Yerden birini aldın. Sapındaki harf artık bir şey söylüyordu.)',0,{nam:12,git:'son'}]}}
 }});

/* 6) Tuz: namlı oyuncuya koruma işi */
N.ekle('tuz',{isim:'Tuz kervanı',oran:90,bas:'is',sart:function(){return nam()>=1&&orduSay()>=5;},kur:function(){var v=iki();v.ad=ad(null,'k');v.har=ad();return v;},
 ipucu:{yol:['Yola çık, tuz kervanı seninle','{ad} arabaları hazırladı.'],pay:['{s2} pazara uğra','{ad} tuzu orada satıyor.']},
 d:{
 is:{yer:'pazar',davet:'Bir kadın üç arabanın önünde durmuş, kimse yanına yanaşmıyor. Arabalarda tuz var.',kim:'{ad}|Tuz tüccarı',tip:'dul',yas:36,a:{
  bas:['Seni baştan aşağı ölçtü, sonra askerlerini.','Kocam bu yolda öldü. İki yıldır herkes “o yola çıkma” diyor. Tuz bekleyince taş oluyor. Benimle gelir misin?',[['Gelirim. Payım ne?','pay'],['Kocan nasıl öldü?','koca'],['O yola ben de çıkmam.','yok']]],
  koca:['Tuz çuvalına elini koydu.','{har} adında bir haraççı. “Tuz vergisi” istedi, kocam “tuzun vergisi olmaz” dedi. Haklıydı. Haklı öldü.',[['Gelirim. Payım ne?','pay'],['Gelirim. Pay istemem.','bed']]],
  pay:['Elini uzattı, avcu tuzdan çatlamış.','Üçte bir. Kocam dörtte bir derdi. Ama kocam öldü, ben pazarlığı uzatmam.',0,{git:'yol',is:function(v){v.p=1;}}],
  bed:['Güldü, inanmadı.','Pay istemeyen ya yalancıdır ya evliya. Yolda anlarız.',0,{nam:4,git:'yol',is:function(v){v.p=0;}}],
  yok:['Kamçısını eline aldı, arabaya kendi çıktı.','Öğrendik. Teşekkür ederim, çabuk söyledin.',0,{git:'son'}]}},
 yol:{yer:'yol',bek:1,oz:['Tuz tüccarı {ad}, kocasını öldüren haraççı {har} yüzünden kimsenin çıkmadığı yola seninle çıkmıştı.','Sözünü tuttun, geldin. Kervan arkanda.'],davet:'Yolun ortasında bir masa, üstünde terazi. Başında bir adam: {har}. Arkasında beş kişi.',kim:'{har}|Haraççı',tip:'haydut',yas:43,a:{
  bas:['{ad} arabadan indi. Adama değil, masaya baktı.','Tuz vergisi! Üç arabaya yüz akçe. Geçen seferki tüccar pahalı buldu. ... Hanımı mıydınız siz?',[['⚔ Verginiz bu.','kav'],['({ad} konuşsun.)','kon'],['Yüz akçeyi ver, geç.','ver','100']]],
  kav:['','',0,{kavga:{ad:'{har}',hasar:10,can:100,ek:2,w:'yendin',l:'yenildin'}}],
  kon:['{ad} bir avuç tuz aldı, teraziye koydu.','({ad}) Kocamın mezarına her hafta tuz götürdüm, ot bitmesin de yeri belli olsun diye. İki yıldır hesap tutuyorum. Yüz dört avuç. Borçlu sensin. (Beş adamdan ikisi yere baktı. Biri şapkasını çıkardı.)',[['⚔ Şimdi vergi bizde.','kav'],['Adamlarına: “Çekilin, o yalnız kalsın.”','yal']]],
  yal:['Üçü çekildi. Sonra ötekiler. {har} masanın başında tek kaldı, terazi hâlâ sallanıyordu.','... Yolu açın. Yolu... (Kimse kımıldamadı. Kendi açtı, masayı kendi taşıdı.)',0,{nam:14,git:'pay',k:{hitabet:25},is:function(v){v.kan=0;}}],
  ver:['Parayı saydı. {ad} arabaya döndü, sana bakmadı.','İşte böyle. Akıllı adam yaşar.',0,{para:-100,nam:-2,git:'pay',is:function(v){v.ver=1;}}],
  yendin:['Terazi devrildi. {har} tuzun içinde yatıyordu, yaralarına tuz girdi.','({ad}) Bağırmasın. Ağzına değil, yarasına değdi. Kocam bağırmadıydı.',0,{nam:12,git:'pay',k:{dovus:10}}],
  yenildin:['Yere düştün. Ama {ad} kamçıyı aldı, askerler de yürüdü. Beş kişi tuz çuvallarının altında kaldı.','({ad}, seni kaldırırken) Dayak yemesini biliyorsun. Kocam bilmezdi.',0,{nam:6,git:'pay'}]}},
 pay:{yer:'pazar',cx2:1,bek:0,oz:['{ad} ile tuz kervanını haraççı {har} adlı adamın yolundan geçirmiştiniz.','Yoldaki masayı düşünüp duruyorum. O terazi bende şimdi.'],davet:'{ad} tezgâhını kurmuş, önünde kuyruk var. İki yıldır bu şehre tuz gelmemiş.',kim:'{ad}|Tuz tüccarı',tip:'dul',yas:36,a:{
  bas:['Tartarken konuşuyor, elini hiç durdurmadan.','Payın çuvalın altında. Bir de soru: bu yolu her ay yapacağım. Yolun bir adı olsun istiyorum.',[['Kocanın adını koy.','koca'],['“Tuzun vergisi olmaz yolu.”','vergi']]],
  koca:['El ilk defa durdu. Kuyruktakiler bekledi.','... Koyarım. Uzun bir adı vardı, yolda kısalır. (Kesene bir çuval uzattı.) Al, tuz da al. Tuz veren unutulmaz.',0,{nam:10,git:'son',is:function(v){S.para+=v.ver?60:v.p===0?90:190;},k:{ticaret:15}}],
  vergi:['Kuyruk güldü. Biri tekrarladı, sonra biri daha.','Yarına kadar üç şehir duyar bunu. Kocam güldürmeyi severdi, bak, yine güldürdü. Payın burada.',0,{nam:14,git:'son',is:function(v){S.para+=v.ver?60:v.p===0?90:190;},k:{hitabet:15}}]}}
 }});

/* 7) Köpek */
N.ekle('kopek',{isim:'Mezar bekleyen köpek',oran:85,bas:'mezar',sart:function(){return S.gun>=15&&orduSay()>=5;},kur:function(){var v=iki();v.ad='Köpek';v.cob=ad();return v;},
 ipucu:{kamp:['Yola çık','Köpek hâlâ arkanızda mı?'],kar:['Yola çık','Köpek kampın nöbetçisi oldu.']},
 d:{
 mezar:{yer:'yol',davet:'Yol kenarında taze bir mezar. Üstünde kocaman bir köpek yatıyor, kaburgaları sayılıyor.',kim:'Büyük köpek|Mezarın üstünde',tip:'delikanli',hay:'kopek',a:{
  bas:['Yaklaşınca hırladı, ama kalkmadı. Kalkacak gücü yok.','(Mezar taşında yalnız bir çoban değneği çakılı.)',[['(Eti uzağa koy, bekleme.)','et'],['(Yanına otur.)','otur'],['(Geç git.)','git']]],
  et:['Uzaklaşırken dönüp baktın. Ete bakıyordu, sana bakıyordu, mezara bakıyordu.','(Gece biri kampın kenarında bir kemik kırdı.)',0,{git:'kamp',k:{izsurme:8}}],
  otur:['Bir saat oturdunuz. Sonra başını değneğe değil, senin çizmene koydu.','(Kuyruğu bir kere vurdu yere. Bir kere yeter.)',0,{nam:2,git:'kamp',k:{izsurme:8}}],
  git:['Arkandan havlamadı.','(Bir süre dinledin. Havlasa dönecektin.)',0,{git:'son'}]}},
 kamp:{yer:'yol',bek:14,oz:['Yol kenarında bir çobanın mezarını bekleyen aç, kocaman bir köpek görmüştün. Geçip gitmemiş, onunla ilgilenmiştin.','(Uzakta, tepede, tanıdık bir gölge.)'],davet:'Kampın çevresinde büyük bir gölge dolaşıyor. Nöbetçi ok koydu yayına, sana bakıyor.',kim:'Köpek|Işığın kenarında',tip:'delikanli',hay:'kopek',a:{
  bas:['O köpek. On dört gündür uzaktan geliyormuş. Ağzında çoban değneği.','(Değneği ayağının dibine bıraktı, iki adım geri çekildi, oturdu.)',[['(Değneği kampın ortasına çak.)','cak'],['(Değneği geri ver, başını okşa.)','ok']]],
  cak:['Çaktın. Köpek değneğin dibine yattı, derin bir nefes verdi. İlk kez uyudu.','(Askerler ona yer açtı. Aşçı “bir boğaz daha” dedi, iki kemik koydu.)',0,{nam:4,git:'kar',is:mor(5)}],
  ok:['Değneği aldı, ağzında tuttu, seninle yürüdü. Sen durunca durdu.','(Askerler sabah ona bir ad aradı. Hiçbirine bakmadı. “Nöbetçi” deyince kulağını kaldırdı.)',0,{nam:4,git:'kar',is:mor(5)}]}},
 kar:{yer:'yol',bek:35,oz:['Çobanın mezarından kalkıp peşine düşen köpek kampına yerleşmişti. Askerler ona Nöbetçi diyor.','(Kulakları dik. Bir şey duyuyor.)'],davet:'Köpek yolun ortasında durdu, ilerlemenize izin vermiyor. Hırlaması size değil, ilerideki sise.',kim:'Nöbetçi|Önünde duruyor',tip:'delikanli',hay:'kopek',a:{
  bas:['Sisin içinde bir şey var. Köpek dönüp sana baktı: sen bilirsin.','(Tüyleri diken diken.)',[['(Dur, dinle.)','dur'],['⚔ (Onunla birlikte ileri.)','kav']]],
  dur:['Sis kalktı. Yolun yarısı uçuruma inmiş, taze. İki araba daha gitseniz düşecektiniz.','(Köpek oturdu, sanki “dedim” dedi.)',0,{nam:6,git:'son',k:{izsurme:30},is:mor(10)}],
  kav:['','',0,{kavga:{ad:'Sisteki eşkıya',hasar:10,can:90,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Ötekiler köpeği görünce kaçtı: onu tanıyorlardı. Çobanı öldürenler bunlarmış.','(Köpek yerde bir heybe buldu, kokladı, getirdi. İçinde çobanın keçe külahı ve kırk akçe.)',0,{para:40,nam:10,git:'son',is:mor(12)}],
  yenildin:['Yere düştün, üstüne bir ağırlık çöktü: köpek. Kimse yanına yaklaşamadı.','(Yüzünü yaladı. Sisin içinden kaçan ayak sesleri geliyordu.)',0,{nam:6,git:'son',is:mor(8)}]}}
 }});

/* 8) Söz: serbest bırakılan düşman subayı */
N.ekle('soz81',{isim:'Dönmeye söz veren adam',oran:100,bas:'ist',sart:function(){return Z().zf>=2&&orduSay()>=8;},kur:function(){var v=iki();v.ad=ad(v.c2);v.kiz=ad(v.c2,'k');return v;},
 ipucu:{don:['Yola çık','{ad} dönmeye söz vermişti.'],dugun:['{s2} hana uğra','Orada bir düğün konuşuluyor.']},
 d:{
 ist:{yer:'yol',davet:'Askerlerin son savaştan kaçan bir subayı yakalamış. Kaçmıyormuş, sana gelmek istemiş.',kim:'{ad}|Düşman subayı',tip:'tuccar',yas:46,a:{
  bas:['Kılıcını kabzasından uzattı.','Teslim olmaya geldim. Ama bir gün geç teslim olayım. Yirmi gün sonra kızım evleniyor. Gideyim, döneyim, sonra ne yaparsanız yapın.',[['Neden inanayım?','neden'],['Git. Yirmi gün.','git'],['Fidyeni konuşalım.','fid']]],
  neden:['Omuzlarını kaldırdı.','İnanmayın. Ben de sizin yerinizde inanmam. Ama kılıcım bizde dededen gelir, onu burada bırakıyorum. Dedem çok kızar.',[['Git. Yirmi gün.','git'],['Fidyeni konuşalım.','fid']]],
  git:['Askerlerin birbirine baktı. Adam atını döndürdü, sonra durdu.','Kızımın adı {kiz}. Dönmezsem adını bilin diye söylüyorum. Dönmeyen babanın kızı olmasın.',0,{nam:6,git:'don',is:function(v){v.k=1;}}],
  fid:['Yüzüğünü çıkardı, kesesini boşalttı.','Hepsi bu. Çeyizdi. ... Çeyizsiz de evlenir insan.',0,{para:160,nam:-2,git:'son'}]}},
 don:{yer:'yol',bek:20,oz:['Düşman subayı {ad} kızının düğününe gitmek için senden yirmi gün istemişti. Dede yadigârı kılıcı hâlâ sende.','Yirmi gün demiştik. Bugün yirminci gün, saydım.'],davet:'Tepede tek bir atlı. Askerler bahse girmiş: “Gelmez” diyenler parayı ödüyor.',kim:'{ad}|Sözünde duran',tip:'tuccar',yas:46,a:{
  bas:['Üstü tozlu, yakasında kurumuş bir çiçek var. Geldi, attan indi, ellerini uzattı.','Bağlayın. Güzel düğündü. Hiç uyumadım, geç kalırım diye.',[['Kılıcını al, evine dön.','sal'],['Benimle kal. Sözünde duran adam arıyorum.','kal']]],
  sal:['Kılıca dokunmadı önce. Sonra iki eliyle aldı.','Yirmi gün boyunca karşınızda ne diyeceğimi düşündüm. Bunu hiç düşünmedim. ... Bir gün düşman ordusunda benim bölüğümü görürseniz, sol tarafımız size bakmıyor olacak.',0,{nam:16,git:'dugun',is:mor(6)}],
  kal:['Uzun süre ufka baktı.','Efendime ihanet etmem. Ama askerinize kılıç tutmayı öğretirim. On gün. Sonra giderim. Bu sefer ben gün veriyorum.',0,{nam:10,git:'dugun',k:{dovus:35,taktik:15}}]}},
 dugun:{yer:'han',cx2:1,bek:30,oz:['Sözünde durup yirminci gün geri dönen subay {ad}. Kızı {kiz} için ona izin vermiştin.','(Handa biri onun kızının adını söylüyor.)'],davet:'Genç bir kadın hanın kapısında askerlerine bakıyor, birini arıyor. Yakasında kuru bir çiçek.',kim:'{kiz}|Subayın kızı',tip:'dul',yas:22,a:{
  bas:['Seni sancağından tanıdı.','Babamı düğünüme yollayan sizsiniz. Bütün gece kapıya baktı, ben “neden” dedim. “Birine söz verdim” dedi. Ben de o birini görmek istedim.',[['Baban iyi adam.','iyi'],['Dönmeseydi ne yapardın?','don2']]],
  iyi:['Çiçeği çıkardı, sana verdi.','Biliyorum. Ama birinin ona inanması lazımdı. Bir düşmanın inanması daha iyi geldi, tuhaf. Bu düğünden kaldı. Bir de babam şunu yolladı, “borçtur” dedi.',0,{para:200,nam:10,git:'son'}],
  don2:['Hiç düşünmedi.','Ben getirirdim. Atı ben hazırladım sabaha karşı. “Hadi baba” dedim. ... Ağladığımı gördü ama. Şunu yolladı size, “borçtur” dedi.',0,{para:200,nam:12,git:'son',k:{hitabet:15}}]}}
 }});

/* 9) Haritacı */
N.ekle('haritaci',{isim:'Haritacının boşluğu',oran:85,bas:'bos',sart:function(){return S.gun>=25;},kur:function(){var v=iki();v.ad=ad();v.cocuk=ad(v.c2,'k');return v;},
 ipucu:{yer:['Yola çık, haritadaki boşluğu ara','{ad} orayı çizemiyor.'],bas81:['{ev} hanına dön','Haritacı boşluğu bekliyor.']},
 d:{
 bos:{yer:'han',davet:'Bir adam koca bir haritanın üstüne eğilmiş. Her yer dolu, ortada avuç içi kadar bir boşluk var.',kim:'{ad}|Haritacı',tip:'tuccar',yas:58,a:{
  bas:['Mürekkebi kurumuş kalemi boşluğun üstünde tutuyor.','Otuz yıldır çiziyorum. Buraya giden herkes başka bir şey anlatıyor. Biri göl dedi, biri köy, biri “hiçbir şey yok” dedi. Hiçbir şeyi nasıl çizerim?',[['Ben bakarım.','bak'],['Ejderha çiz.','ejder'],['Boş kalsın.','kalsin']]],
  bak:['Haritadan boşluğun olduğu yeri kesti, sana verdi. Haritada delik kaldı.','Al. Ne görürsen onu yaz. Süsleme. Otuz yıldır herkes süslüyor.',0,{git:'yer'}],
  ejder:['Güldü, sonra kaşlarını çattı.','Babam öyle yapardı! Bütün haritalarında ejderha vardı. Yirmi yıl o ejderhalardan korktum. Sen git bak, yoksa yine ejderha çizeceğim.',[['Peki, bakarım.','bak']]],
  kalsin:['Kalemi bıraktı.','Boş kalırsa insan orayı düşünür. Dolu olursa bakar geçer. ... Sen farkında olmadan bir şey dedin.',0,{nam:3,git:'son',k:{bilgi:10}}]}},
 yer:{yer:'yol',bek:4,oz:['Haritacı {ad} otuz yıldır dolduramadığı bir boşluk için seni yollamıştı. Göl diyen de var, köy diyen de.','(Cebinde haritadan kesilmiş boş bir parça.)'],davet:'Kâğıttaki boşluk burası olmalı. Sis var, su sesi var, bir de çocuk sesi.',kim:'{cocuk}|Suyun kenarında',tip:'kiz',cocuk:'k',yas:10,a:{
  bas:['Bir göl. Suyun altında damlar görünüyor: bir köy.','Kışın su çıkar, yazın iner. Yazın evimiz şurada, bakın, bacası olan. Kışın balıklar oturuyor.',[['Köyün adı ne?','ad'],['Haritaya çizilmek ister misiniz?','ciz']]],
  ad:['Kız düşündü, ilk defa soruluyordu.','“Bizim köy.” Başka köy görmedim ki ad lazım olsun.',[['Haritaya çizilmek ister misiniz?','ciz']]],
  ciz:['Kız kıyıdaki büyüklere koştu, geri geldi, nefes nefese.','Dedem dedi ki, haritaya girersek vergici gelir! Ama annem dedi ki, girmezsek hekim gelmez! Kavga ediyorlar. Siz karar verin dediler!',0,{nam:4,git:'bas81',k:{izsurme:20}}]}},
 bas81:{yer:'han',c:1,bek:1,oz:['Haritadaki boşlukta kışın su altında kalan bir köy bulmuştun. Köylüler çizilmek konusunda anlaşamamıştı.','Kestiğim parça sende! Haritamda bir aydır delik var!'],davet:'Haritacı masasında oturuyor. Haritanın ortasındaki delikten masanın tahtası görünüyor.',kim:'{ad}|Haritacı',tip:'tuccar',yas:58,a:{
  bas:['Kalemini hazırlamış, kapağı açık. Nefesini tutuyor.','Göl mü? Köy mü? Hiçbir şey mi?',[['Köy. Hekim gelsin.','koy'],['Göl. Rahat bıraksınlar.','gol'],['İkisi de. Üçü de haklıymış.','iki']]],
  koy:['Küçücük bir ev çizdi, bacalı.','(Aylar sonra duydun: köye önce hekim gitmiş, sonra vergici. Vergici yazın gitmiş, kışın geri dönememiş.)',0,{nam:10,para:60,git:'son',k:{bilgi:20}}],
  gol:['Mavi bir leke koydu. Sonra çok küçük, yalnız sizin göreceğiniz bir baca.','Göl. Kimse gölden vergi istemez. Bacayı ben biliyorum, bir de sen.',0,{nam:8,para:60,git:'son',k:{hitabet:15,bilgi:10}}],
  iki:['Uzun süre güldü, gözleri yaşardı.','Otuz yıldır hepsine yalancı dedim! Biri yazın gitmiş, biri kışın, biri siste! ... İki harita çizeceğim. Birinin üstüne “yaz” yazacağım. Mesleğim değişti bugün.',0,{nam:14,para:90,git:'son',k:{bilgi:35}}]}}
 }});

/* 10) Dilsiz çırak */
N.ekle('dilsiz',{isim:'Dilsiz çırak',oran:85,bas:'oyma',sart:function(){return S.gun>=18;},kur:function(){var v=iki(),n=0;v.ad=ad();do{v.usta=ad();}while(v.usta===v.ad&&n++<9);return v;},
 ipucu:{haber:['{ev} demircisine uğra','Dilsiz çırak sana bir şey oyuyormuş.'],yol:['Yola çık','Kılıcının kabzasındaki oymaya bak.']},
 d:{
 oyma:{yer:'demirci',davet:'Demircinin çırağı konuşmuyor. Bir tahta parçasına bir şey oymuş, sana uzatıyor.',kim:'{ad}|Dilsiz çırak',tip:'delikanli',yas:18,a:{
  bas:['Tahtada iki atlı var, biri ötekinin arkasında, elinde bıçak.','({usta}, demirci) Aldırma, konuşamaz, gördüğünü oyar. Dün gece ne gördüyse artık.',[['(Öndeki atlıya bak. O sen misin?)','ben'],['Güzel oyma. Kaça?','kac']]],
  ben:['Çırak başını salladı. Parmağıyla seni gösterdi, sonra kapıyı, sonra gözlerini kapattı.','({usta}) ... Dur. Dün gece dükkânın önünde biri senin adını soruyordu. Ben “tanımam” dedim. Bu çocuk pencereden bakıyormuş.',[['Teşekkür et ona. Adı ne?','ad']]],
  kac:['Çırak parayı almadı. Tahtayı eline bastırdı, öndeki atlıya vurdu parmağıyla. Sonra sana.','({usta}) Seni diyor galiba. ... Dün gece biri senin adını soruyordu sahi.',[['Teşekkür et ona. Adı ne?','ad']]],
  ad:['Çırak bir an düşündü, kömürle duvara yazdı: {ad}.','({usta}) Yazı biliyor muydun sen?! Üç yıldır! (Çırak omuz silkti: “Sormadın” der gibi.)',0,{nam:3,git:'yol',k:{izsurme:10}}]}},
 yol:{yer:'yol',bek:2,oz:['{ev} demircisinin dilsiz çırağı {ad} sana bir oyma vermişti: önde bir atlı, arkasında bıçaklı biri. Öndeki sensin.','(Oyma heybende. Arkandaki atlının şapkası sivri.)'],davet:'Arkanızdan gelen yolcu üç gündür mola yerlerinizi biliyor. Şapkası sivri. Tahtadaki gibi.',kim:'Sivri şapkalı|Yalnız yolcu',tip:'haydut',yas:35,a:{
  bas:['Atını yanına getirdi, gülümsedi. Bir eli hep arkasında.','Aynı yolun yolcusuyuz galiba. Yan yana gidelim mi?',[['(Oymayı ona göster.)','gos'],['⚔ Elini göster.','kav']]],
  gos:['Tahtaya baktı. Kendi şapkasını gördü, kendi bıçağını. Yüzü bembeyaz oldu.','Bu... bu ne zaman... Büyü bu! (Bıçağı düşürdü, atını döndürdü.) Parayı geri vereceğim ona! Kim verdi sormayın, geri vereceğim!',0,{nam:10,git:'haber',k:{hitabet:15}}],
  kav:['','',0,{kavga:{ad:'Sivri şapkalı',hasar:12,can:90,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Kesesinden senin adın yazılı bir kâğıt çıktı, yanında yetmiş akçe.','(Kâğıdın arkasında bir isim yoktu. Yalnız “sessizce” yazıyordu.)',0,{para:70,nam:8,git:'haber'}],
  yenildin:['Bıçak kaydı, omzunu çizdi. Askerler yetişti. Adam çalılara daldı.','(Tahtadaki bıçağın ucu tam omuz hizasındaymış.)',0,{can:-15,nam:3,git:'haber'}]}},
 haber:{yer:'demirci',c:1,bek:20,oz:['Dilsiz çırak {ad} seni bir oymayla uyarmış, arkandaki bıçaklı adamdan kurtarmıştı.','({usta}) Yine geldin! Seni oyduğundan beri başka şey oymuyor bu çocuk.'],davet:'Dükkânın bütün duvarı oyma dolmuş. Çırak seni görünce kocaman bir tahtanın örtüsünü kaldırdı.',kim:'{ad}|Dilsiz çırak',tip:'delikanli',yas:18,a:{
  bas:['Tahtada sen varsın, yaşlı, bir kapının önünde oturuyorsun. Etrafında çok insan var. Hiçbirinin elinde bıçak yok.','({usta}) Bunu görmedi, uydurdu dedim. Kızdı bana. Duvara yazdı: “Henüz görmedim.”',[['Bunu alabilir miyim?','al'],['Yaşlı hâlim çirkinmiş.','cir']]],
  al:['Başını iki yana salladı. Duvara kömürle yazdı.','(Yazı) Burada kalsın. Gelip bakarsın. Gelmek için yaşaman lazım.',0,{nam:10,git:'son',is:mor(5)}],
  cir:['Çırak ağzını açtı. Sesi çıkmadı, ama gülüyordu, bütün bedeniyle. Usta donup kaldı.','({usta}) ... Üç yıldır ilk defa. Ne dedin sen ona? Bir daha söyle!',0,{nam:12,git:'son',is:mor(5)}]}}
 }});
window.__z81={Z:Z};
})();
