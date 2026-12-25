/* BAĞLI HİKÂYELER 5 (motor: oyun_67_zincir.js)
   Yoldaş sırlarından doğanlar (oyun_73 başlatır, kendiliğinden çıkmaz): tepe (kılıç erinin kardeşi), kuskanat (iz sürücünün ablası), kopru (ustanın kırk biri), salgin (hekimin köyü). Yoldaşın yüzü yl:1 ile gelir.
   Kendiliğinden çıkanlar: sahte (adını kullanan biri), mezar (üstünde adın yazan mezar taşı), sandik (açılmayan sandık). */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N||N.z74)return;N.z74=1;
var D=N.D,R=Math.random,kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},ad=function(c,x){return adSec(kul(c),x||'e');};
var son=function(a){var z=D()[a];return z&&z.d==='son'?z.v:null;};
var bag=function(v,n){try{var k=window.__yl73&&window.__yl73.kayit(v.yad);if(k){k.bag=Math.max(0,Math.min(100,k.bag+n));k.son=S.gun;}}catch(e){}};
var yok=function(){return false;};
var iki=function(){var c=S.sehir,c2=N.komsu(c),c3=N.komsu(c2);if(c3===c)c3=c2;return {c:c,c2:c2,c3:c3,ch:c3,yad:'Yoldaşın'};};

/* ---- Tepe: kılıç erinin kardeşi ---- */
N.ekle('tepe',{ana:1,oran:100,bas:'yamac',sart:yok,kur:function(){var v=iki();v.kar=ad();return v;},ipucu:{yamac:['Yola çık, o tepe yol üstünde','{yad} yirmi yıldır etrafından dolaşıyormuş.'],sofra:['Hana uğra','{yad} seni bir sofraya çağırdı.']},
 d:{
 yamac:{yer:'yol',bek:1,fon:'arka/harabe.jpg',davet:'{yad} atını durdurdu. Yolun üstünde bir tepe, tepede yıkık bir gözcü kulesi, kuleden duman çıkıyor.',yuru:'Taşlı yamaçtan yukarı çıkıyorsunuz…',kim:'{yad}|Yamacın dibinde',tip:'delikanli',yas:34,yl:1,a:{
  bas:['Atından indi. Elinde dolu bir su kırbası var; yolda üç kere doldurup boşalttı.','Dört yüz adım. O gün de dört yüz adımdı. Ben aşağı indim, o yukarıda kaldı. Şimdi sen yanımdasın, bacaklarım yine de aşağı gitmek istiyor.',[['(Kırbayı sen taşı, önden yürü.)','onden'],['Yalnız çıkman gerekmiyor mu?','yalniz']]],
  onden:['Yirmi adım sonra arkandan ayak sesi geldi. Yüzüncü adımda yanındaydı. Üç yüzde öne geçti.','(Nefes nefese) Kırbayı ver. Ben taşıyacağım. Ben getirecektim zaten.',[['(Ver.)','kapi']]],
  yalniz:['Tepeye baktı, sonra sana.','Yalnız indim o gün. Yalnızken hep aşağı iniyorum. Gel.',[['(Birlikte çıkın.)','kapi']]],
  kapi:['Kulenin kapısında tek kollu bir adam keçi sağıyor. Kaşında aynı çizgi. Başını kaldırdı, önce kırbayı gördü.','({kar}) ... Yirmi yıl. Kuyu o kadar uzak mıydı?',[['(Sus. Bu söz onların.)','sus']]],
  sus:['{yad} dizlerinin üstüne çöktü, kırbayı uzattı. Kardeşi tek eliyle aldı, içti, kalanını onun başından aşağı döktü.','({kar}) Ilık. (Uzun bir sessizlik.) Kalk. Keçi sağılacak, benim bir elim eksik. Senin iki tane var, ikisi de boş duruyor.',0,{nam:5,git:'sofra',is:function(v){bag(v,10);}}]}},
 sofra:{yer:'han',bek:12,davet:'{yad} bir masaya üç tabak koydurmuş. Yanında tek kollu bir adam ekmeği dişiyle tutup tek eliyle bölüyor.',kim:'{kar}|Kardeşi',tip:'delikanli',yas:31,a:{
  bas:['Hanın yarısı masayı dinliyor. {yad} bu sefer hiç konuşmuyor.','Komutan sensin. Anlattı bana. Üç yüz kişi hikâyesini her handa anlatmış, hep kendisi dövüşmüş gibi. Bilmiyordu ki ben de duydum onu, iki kere, köşede oturuyordum.',[['Neden ses etmedin?','neden'],['Gerçekten üç yüz müydüler?','kac']]],
  neden:['Omzunu silkti; boş kolu da silkti.','İyi anlatıyordu. Bir de, her seferinde sonunda sesi titriyordu. Titremeseydi kalkıp vururdum.',[['Gerçekten üç yüz müydüler?','kac']]],
  kac:['İki kardeş aynı anda birbirine baktı, aynı anda güldü.','On bir. On bir kişiydiler. Dokuzu da üşüyordu. ... Ama sen üç yüz de. Kolum on bir kişiye gitti dersem ayıp olur.',[['Üç yüzdü. Ben de gördüm.','uc'],['On bir yeter de artar.','on']]],
  uc:['Bütün han bardak kaldırdı. {yad} başını kardeşinin omzuna koydu.','({yad}) Üç yüz bir. Biri su getiriyordu.',0,{nam:8,git:'son',k:{dovus:30},is:function(v){bag(v,10);}}],
  on:['Sessizlik oldu, sonra köşeden bir ihtiyar “on bir” diye tekrarladı, saygıyla.','({yad}) On bir. İlk defa doğru söyledim. Hafifmiş, komutan. Elime bak.  (Eli titremiyordu.)',0,{nam:6,git:'son',k:{dovus:30},is:function(v){bag(v,14);}}]}}
 }});

/* ---- Ters kanat: iz sürücünün ablası ---- */
N.ekle('kuskanat',{ana:1,oran:100,bas:'tezgah',sart:yok,kur:function(){var v=iki();v.abla=ad(v.c2,'k');v.sat=ad();v.kiz=ad(v.c2,'k');return v;},ipucu:{tezgah:['Pazara uğra, kumaşçıyı bul','Ters kanatlı kuşu kim işledi?'],ev:['{s2} atölyeye uğra','İşlemeci kadın orada çalışıyormuş.'],donus:['Hana uğra','{yad} seninle konuşmak istiyor.']},
 d:{
 tezgah:{yer:'pazar',bek:0,davet:'{yad} bir kumaş tezgâhının on adım gerisinde durdu. Gözüyle satıcıyı gösterdi, kendisi yaklaşmadı.',kim:'{sat}|Kumaşçı',tip:'tuccar',yas:44,a:{
  bas:['Tezgâhta aynı kuştan üç tane daha var. Hepsinin kanadı ters.','Buyurun! Ha, onlar mı? Kusurlu mal, yarı fiyatına veririm. Kadına kaç kere söyledim “kanat öyle olmaz” diye. “Öyle olacak” diyor.',[['Kadın nerede oturuyor?','nere'],['Hepsini alıyorum. (40 akçe)','al','40']]],
  nere:['Satıcı gözlerini kaçırdı. Arkanda {yad} bir kere öksürdü.','Uzakta... bilmem ki. Çok uzakta.',[['(Öksürüğe bak.) Yalan söylüyorsun.','yalan'],['Kuşların hepsini alırsam hatırlar mısın? (40 akçe)','al','40']]],
  yalan:['Satıcı {yad} ile göz göze geldi, terledi.','O kim? Neden öyle bakıyor? Tamam, tamam! {s2}, dokuma atölyesi. İşi ucuza alıyordum, siz de alırsınız diye korktum. Hepsi bu!',0,{k:{hitabet:10},git:'ev'}],
  al:['Paraları saydı, bir kuş da üstüne koydu.','{s2}, dokuma atölyesi. Adı {abla}. Söyleyin, kanadı düz işlesin, iki katına satarız!',0,{para:-40,git:'ev'}]}},
 ev:{yer:'atolye',cx2:1,bek:1,davet:'Tezgâhların arasında bir kadın, iğnesini ışığa tutuyor. {yad} kapıda kaldı, bir adım atamıyor.',kim:'{abla}|İşlemeci',tip:'dul',yas:41,a:{
  bas:['Kadın başını kaldırmadan konuştu.','İş bırakacaksanız sepete. Kuş isterseniz kanadı ters olur, baştan söyleyeyim.',[['Kanadı neden ters?','neden'],['Kapıda biri var. Ona bakar mısınız?','kapi']]],
  neden:['İğne durdu.','Kardeşime bir kuş oymuştum, kötü oymuştum, kanadı ters olmuştu. O “böyle daha güzel uçar” dedi. Pazarda elini bıraktım, iki dakika. Döndüğümde kalabalık vardı. Beni bir arabaya bindirdiler... Belki görür diye. Kanadı gören tanır diye.',[['Gördü.','kapi']]],
  kapi:['{abla} kapıya baktı. {yad} gömleğinin içinden tahta kuşu çıkardı, avcunda tuttu. İkisi de kımıldamadı.','({yad}, ilk defa sesi kısık) İki dakika dedin.',[['(Dışarı çık, kapıyı ört.)','ort']]],
  ort:['Kapının önünde bir çocuk oturuyor, eteğinde boncuklar. Sana baktı, sonra yere. Topuğunun izini inceledi.','(Çocuk) Siz çok yol gelmişsiniz. Sol ayağınız yorgun. ... Annem ağlıyor mu, gülüyor mu? İkisi karışınca anlamıyorum.',0,{nam:6,git:'donus',is:function(v){bag(v,12);}}]}},
 donus:{yer:'han',bek:8,davet:'{yad} her zamanki köşesinde. Ama bu sefer sırtı duvarda değil.',kim:'{yad}|Yoldaşın',tip:'kiz',yas:29,yl:1,a:{
  bas:['Masada iki tahta kuş yan yana duruyor. Biri eski, biri yepyeni. İkisinin de kanadı ters.','Kalmamı istedi. Bir odası varmış, penceresi yola bakıyormuş. On dokuz yıl aradım, buldum, şimdi ne arayacağımı bilmiyorum.',[['Kal onunla. Hakkın bu.','kal'],['Yeğenin iz okuyor, gördün mü?','yegen'],['Yanımda yerin hep var.','yer']]],
  kal:['Uzun süre baktı. Yüzünde ne yazdığını saklamadı.','Bir hafta kalırım. Sonra dönerim. Dönerim derken bu sefer iki dakika demiyorum, dikkat et: dönerim diyorum.',0,{nam:4,git:'son',k:{izsurme:35},is:function(v){bag(v,12);}}],
  yegen:['Dudağının kenarı kalktı. Bu sefer kesinlikle gülmekti.','Gördüm. Sol ayağını bilmiş. Ona taşta da iz kaldığını göstereceğim. Yosun ezilir. On dokuz yıl önce bilmiyordum bunu.',0,{nam:5,git:'son',k:{izsurme:45},is:function(v){bag(v,12);}}],
  yer:['Yeni kuşu sana itti.','Bunu o oydu, senin için. Kanadı ters. “Güzel uçar” dedi. Tak bunu, kaybolursan bulurum.',0,{nam:4,git:'son',k:{izsurme:30},is:function(v){bag(v,18);}}]}}
 }});

/* ---- Kırk iki: ustanın köprüsü ---- */
N.ekle('kopru',{ana:1,oran:100,bas:'dere',sart:yok,kur:function(){var v=iki();v.muh=ad();v.nine=ad(null,'k');return v;},ipucu:{dere:['Yola çık, köy dere kenarında','Taşlar hazır, usta hazır değil.'],gece:['Köprüye dön, yola çık','Taş yüklü araba geçecek.'],gecis:['Köprünün açılışına git, yola çık','Kaç kişi geçecek?']},
 d:{
 dere:{yer:'yol',bek:1,fon:'arka/koy.jpg',davet:'Köprüsü olmayan bir dere, iki yakasında iki köy. Köylüler taşları dizmiş, {yad} geriye doğru sayıyor.',kim:'{muh}|Köyün muhtarı',tip:'tuccar',yas:60,a:{
  bas:['Muhtar ustayı baştan aşağı süzdü.','Bu mu usta? Elleri titriyor. Bize sağlam bir köprü lazım, titreyen usta değil.',[['Titreyen usta iki kere ölçer.','iki'],['({yad} kendi konuşsun.)','kendi']]],
  iki:['Muhtar düşündü, başını yavaşça salladı.','Geçen usta hiç titremiyordu. Köprüsü de üç gün durdu. Peki. Titresin.',0,{git:'gece',is:function(v){bag(v,6);}}],
  kendi:['{yad} gözlüğünü çıkardı, silmedi, taktı.','({yad}) Bir köprüm yıkıldı. Kırk bir kişi. Bunu benden duyun. İsterseniz giderim. İstemezseniz altmıştan fazlası binmeyecek, ben kapısında duracağım.',[['(Bekle.)','bekle']]],
  bekle:['Köylüler fısıldaştı. En arkadan bir nine öne çıktı, ustanın eline bir taş koydu.','(Nine) Bize hep “sağlam” dediler. Bir sen “kaç kişi” dedin. Şu taştan başla.',0,{nam:4,git:'gece',is:function(v){bag(v,12);v.dogru=1;}}]}},
 gece:{yer:'yol',bek:20,fon:'mekan/gece.jpg',davet:'Köprü bitmiş, ama kimse geçmemiş. Ortasında bir fener var, fenerin yanında {yad}.',kim:'{yad}|Köprünün ortasında',tip:'tuccar',yas:52,yl:1,a:{
  bas:['Kulağını taşa dayamış, gözleri kapalı.','Şşş. Dinliyorum. Üç gecedir ses yok. Ses olmaması iyi mi, kötü mü, bilmiyorum. Yarın yüklü araba geçecek. Ben üstünde duracağım. Yıkılırsa... yıkılırsa hesap kapanır.',[['Yıkılırsa kaçarsın. Söz ver.','soz'],['(Yanına uzan, sen de dinle.)','dinle'],['Köprü seni cezalandırmak için yapılmadı.','ceza']]],
  soz:['Gözünü açtı.','Kaçmak hesapta yoktu. (Bir kâğıt çıkardı, yazdı.) “Usta kaçar.” Tamam. Ekledim.',0,{git:'gecis',is:function(v){bag(v,8);}}],
  dinle:['İkiniz köprünün üstünde yan yana yattınız. Altınızdan su geçti, üstünüzden yıldızlar.','... Su gülüyor gibi. Duydun mu? Öteki köprüde su hep bir şey söylerdi, dinlemedim. Bu gülüyor.',0,{git:'gecis',is:function(v){bag(v,13);}}],
  ceza:['Uzun süre cevap vermedi. Fenerin yağı azaldı.','Köprü... insanlar karşıya geçsin diye. (Kendi kendine tekrarladı.) Karşıya geçsin diye. Bunu en son çıraklıkta düşünmüştüm.',0,{git:'gecis',k:{muhendis:15},is:function(v){bag(v,11);}}]}},
 gecis:{yer:'yol',bek:3,fon:'arka/koy.jpg',davet:'İki köy de köprünün başında. Araba geçti, köprü durdu. Şimdi herkes aynı anda geçmek istiyor.',kim:'{yad}|Köprünün başında',tip:'tuccar',yas:52,yl:1,a:{
  bas:['Kollarını açmış, kalabalığın önünde duruyor. Sesi ilk defa titremiyor.','ALTMIŞ! Altmış kişi, sonra durulacak! (Sayarak geçirdi.) ... elli sekiz, elli dokuz, altmış. Dur! (Arkadan bir çocuk koşarak geldi: “Durun, beni de!”)',[['({yad} karar versin.)','karar'],['Çocuğu ben tutarım.','tut']]],
  karar:['{yad} çocuğun önüne çömeldi. Yüzü bembeyazdı.','Adın ne? ... Yusuf mu? (Uzun bir an.) Yusuf. Sen altmış birincisin. Altmış birinci en önemli kişidir: ötekiler karşıya varınca, “tamam” diye o bağırır. Bekler misin benimle?',[['(İzle.)','bitis']]],
  tut:['Çocuk elini tuttu, sabırsızca zıplıyor. {yad} ona baktı, bakamadı, yine baktı.','({yad}) Kaç yaşındasın? ... On bir. (Boğazını temizledi.) Bekle. İki dakika bekle, dünyanın en uzun iki dakikası olsun. Sonra elini ben tutacağım.',[['(İzle.)','bitis']]],
  bitis:['Altmış kişi karşıya vardı. Usta çocuğun elini tuttu, ikisi bomboş köprüden yürüyerek geçti. Ortada durdu, bastı, bir daha bastı. Köprü ses çıkarmadı.','(Akşam çizimin köşesindeki sayıyı değiştirdi. Artık “41” değil, “41 + 1” yazıyor.)',0,{nam:12,git:'son',k:{muhendis:45},is:function(v){bag(v,14);}}]}}
 }});

/* ---- Salgın: hekimin köyü ---- */
N.ekle('salgin',{ana:1,oran:100,bas:'ip',sart:yok,kur:function(){var v=iki();v.kiz=ad(null,'k');v.usta=ad();return v;},ipucu:{ip:['Yola çık, köyün girişinde ip gerili','Hekim çakıllarını hazırladı.'],kuyu:['Köye dön, yola çık','Hastalık nereden geliyor?'],mezar:['Köye son kez uğra, yola çık','İp kalkmış diyorlar.']},
 d:{
 ip:{yer:'yol',bek:1,fon:'arka/koy.jpg',davet:'Yola bir ip gerilmiş, ipte bir bez sallanıyor. Köyden duman çıkmıyor.',kim:'{yad}|İpin önünde',tip:'tuccar',yas:58,yl:1,a:{
  bas:['İpin bir adım gerisinde duruyor. Çantası elinde, parmakları bembeyaz.','Kırk yıl önce de buradaydı ip. Ustam altından geçti, dönüp “sen kal” dedi. Ben kaldım. Akşam seslendi, “çantayı getir” diye. O zaman geçtim. Bu sefer kimse seslenmiyor.',[['Ben sesleniyorum. Hadi.','ses'],['Askerler dışarıda kalsın, ikimiz girelim.','iki']]],
  ses:['Bir nefes aldı, ipin altından geçti. İçeri girince omuzları doğruldu, sesi sertleşti.','İLK KURAL! Kimse bir şey içmeyecek! Kaynamamış suya bakan bile yanar! Kazan nerede? KAZAN!',0,{git:'kuyu',is:function(v){bag(v,8);}}],
  iki:['Sana baktı, bir şey diyecekti, demedi, çantadan sirkeli bir bez çıkarıp yüzüne bağladı.','Bunu ustam da bana bağlamıştı. Düğümü sıkı. Nefes alabiliyor musun? İyi. Alamıyorsan söyleme, ben anlarım.',0,{git:'kuyu',is:function(v){bag(v,11);v.girdi=1;}}]}},
 kuyu:{yer:'yol',bek:2,fon:'arka/koy.jpg',davet:'Köyde kazanlar kaynıyor. {yad} iki gündür uyumamış, kuyunun başında tek başına duruyor.',kim:'{yad}|Kuyunun başında',tip:'tuccar',yas:58,yl:1,a:{
  bas:['Gözleri çökmüş, ama parlıyor.','Buldum. Üst mahallede kimse hasta değil. Aşağı mahallede herkes hasta. İkisi ayrı kuyudan içiyor. Kırk yıl önce de böyleydi, ben fark etmiştim! Ustama söyledim, duymadı, ateşi vardı. Kimseye söyleyemedim, “sen çıraksın” dediler.',[['Kuyuyu kapatalım. Şimdi.','kapat'],['Köylü inanmaz. Kapağını kilitleriz.','kilit']]],
  kapat:['Muhtar önüne geçti: “Dedelerimiz bundan içti!” {yad} bir tas doldurdu, muhtara uzattı. Muhtar almadı.','İçmiyor musun? Ben de öyle düşünmüştüm. (Köylülere döndü.) Bu adam cevabını verdi. Taş getirin!',0,{nam:5,git:'mezar',k:{hekimlik:20},is:function(v){bag(v,10);}}],
  kilit:['Gece kapağı çaktınız, sabah kapakta bir kız oturuyordu, {kiz}, dokuz yaşında.','({kiz}) Kimse açmasın diye oturuyorum. Hekim amca “bu kuyu uyuyor, uyandırmayın” dedi. Uyuyan kuyu olur mu?',0,{nam:4,git:'mezar',k:{hekimlik:18},is:function(v){bag(v,10);}}]}},
 mezar:{yer:'yol',bek:14,fon:'arka/koy.jpg',davet:'İp kalkmış. Köyden duman çıkıyor, bu sefer ekmek kokulu. Mezarlıkta {yad} bir taşın önünde duruyor.',kim:'{yad}|Bir mezarın başında',tip:'tuccar',yas:58,yl:1,a:{
  bas:['Taşta, hekimin kırk yıldır kullandığı ad yazıyor.','Ustam. Adını burada bıraktılar, ben yanımda götürdüm. Köy soruyor, “senin adını da bir yere yazalım” diyorlar. Ne diyeyim? Hangi adı?',[['Kendi adını söyle.','kendi'],['Ustanın adı iki kere yazılsın.','usta']]],
  kendi:['Söyledi. Kırk yıl sonra ilk defa. Sesi yabancı birinin adını söyler gibiydi. {kiz} hemen kömürle duvara yazdı, yanlış yazdı.','(Yazıya baktı, düzeltmedi.) Böyle kalsın. Yeni bir ad gibi. ... Komutan, çantayı bir saniye tutar mısın? Mendil arayacağım. Hava kuru.',0,{nam:10,git:'son',k:{hekimlik:40},is:function(v){bag(v,16);}}],
  usta:['Çakıl taşlarından birini mezarın üstüne koydu.','Evet. O ilk seferi kurtaramadı, ikinciyi kurtardı. Ben yalnız çantayı taşıdım. (Durdu.) ... Ağırdı, usta. Söylediğin gibi.',0,{nam:9,git:'son',k:{hekimlik:40},is:function(v){bag(v,14);}}]}}
 }});

/* ---- Adını kullanan biri ---- */
N.ekle('sahte',{oran:80,bas:'borc',sart:function(){return S.gun>=30&&nam()>=1&&S.cins!=='kadin';},kur:function(){var v=iki();v.tuc=ad();v.sahte=ad(v.c2);v.ana=ad(v.c2,'k');return v;},ipucu:{koy:['Yola çık, {a2} yakınındaki köyü ara','Orada sana minnettarlar. Neden, bilmiyorsun.'],yuz:['{s2} hana uğra','{ben} orada bir masada oturuyormuş. Yani o.'],dava:['Hana uğra','{sahte} haber yollamış.']},
 d:{
 borc:{yer:'pazar',davet:'Bir tüccar seni görünce tezgâhını bırakıp koştu, elinde uzun bir liste var.',kim:'{tuc}|Alacaklı tüccar',tip:'tuccar',yas:50,a:{
  bas:['Listeyi burnuna dayadı.','{ben}! Nihayet! On iki battaniye, dört çuval un, bir de çocuk ayakkabısı! “Parasını sonra yollarım” dedin, yemin ettin, imza attın! (İmza seninkine hiç benzemiyor.)',[['Bu ben değilim.','degil'],['Çocuk ayakkabısı mı?','ayak'],['(Borcu öde. 60 akçe)','ode','60']]],
  degil:['Tüccar yüzüne dikkatle baktı, sonra bir adım geri çekildi.','... Kaşı daha kalındı. Boyu da kısaydı. Ama “ben {ben}” dedi! Herkes selam durdu! O kimdi o zaman?',[['Onu ben de merak ettim.','merak']]],
  ayak:['Tüccar da ilk defa düşündü.','Küçücük bir çift. “Kırmızı olsun” dedi. Adını kullanan bir dolandırıcı kırmızı çocuk ayakkabısını ne yapar?',[['Onu bulunca soracağım.','merak']]],
  ode:['Tüccar parayı aldı, listeyi sana verdi.','Sözünün eri derler, doğruymuş! Yalnız... geçen sefer daha kısaydınız sanki.',[['Nereye gittiğimi hatırlıyor musun?','merak']],{para:-60}],
  merak:['Tüccar yolu gösterdi.','{a2} tarafına. Arabasında battaniyeler, ıslık çalıyordu. Bir de “beni kimse görmedi” dedi, yüksek sesle, herkesin ortasında.',0,{git:'koy'}]}},
 koy:{yer:'yol',bek:1,fon:'arka/koy.jpg',davet:'Bir köyün girişinde çocuklar seni görünce “{ben} geldi!” diye bağırdı. Sonra yaklaşınca sustular.',kim:'{ana}|Köylü kadın',tip:'dul',yas:44,a:{
  bas:['Kadın kapının önünü süpürüyordu, süpürgeyi silah gibi tuttu.','Sen o değilsin. {ben} geçen ay buradaydı. Kışın ortasında battaniye getirdi, adımızı sordu, hepimizin. Şu kızın ayağına kırmızı ayakkabı giydirdi. Sen kimsin de onun adıyla geziyorsun?',[['{ben} benim.','benim'],['Onu arıyorum. Teşekkür için.','tesk']]],
  benim:['Çocuklar güldü. Kadın gülmedi.','Sen misin? O zaman söyle: kızımın adı ne? (Bilmiyorsun.) O biliyordu.',[['Haklısın. Kızının adı ne?','ad'],['Nerede bulurum onu?','nere']]],
  tesk:['Süpürgeyi indirdi.','İstemez o teşekkür. “Bir şey sorarlarsa {ben} yaptı deyin” dedi. Sonra güldü. Neye güldü, anlamadık.',[['Nerede bulurum onu?','nere']]],
  ad:['Kırmızı ayakkabılı kız annesinin arkasından çıktı.','(Kız) Benim adım Elif! O da unutmasın diye üç kere söyletti. Sen de üç kere söyle!',[['Elif. Elif. Elif.','nere']]],
  nere:['Kadın eliyle yolu gösterdi, bu sefer daha yumuşak.','{s2} handa kalır. Köşe masada, sırtı kapıya dönük. Aptal, sırtını dönüyor. Ona bir şey yaparsan bu köy seni bulur, adın ne olursa olsun.',0,{git:'yuz'}]}},
 yuz:{yer:'han',cx2:1,bek:0,davet:'Köşe masada biri oturuyor, sırtı kapıya dönük. Hancı ona “{ben}” diye sesleniyor.',kim:'“{ben}”|Adını taşıyan adam',tip:'delikanli',yas:27,a:{
  bas:['Karşısına oturdun. Seni tanıdı. Kaçmaya kalktı, vazgeçti, çorbasını sana itti.','... Sıcak. Buyur. (Yutkundu.) Adım {sahte}. Ben senin ordunda askerdim. Bozgunda düştüm, öldü yazmışsınız. Ölünce adım kalmadı, ben de... iyi bir ad lazımdı.',[['Neden benimki?','neden'],['Adımla borç yapmışsın.','borc'],['⚔ Adımı geri al.','kavga']]],
  neden:['Kaşığıyla oynadı.','“{sahte}” deyince kapıyı açmıyorlar. “{ben}” deyince açıyorlar. İçeri girince de... girince iyi biri olmak zorunda kalıyorum. Senin adın ağır. Taşırken düzgün yürüyorsun.',[['Adımı benden iyi taşımışsın.','iyi'],['Bu iş burada bitecek.','bitir']]],
  borc:['Kulakları kızardı, cebinden buruşuk bir liste çıkardı. Aynı liste; yanına ödeme günleri yazmış.','Ödeyecektim. Yarısını ödedim. Yemin ederim. Senin adına yemin etmiyorum, kendi adıma.',[['Neden benim adım?','neden'],['Listeyi ver, ben kapatırım. (60 akçe)','kapat','60']]],
  kavga:['','',0,{kavga:{ad:'“{ben}”',hasar:8,can:80,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Yere düştü. Hancı koştu, seni değil onu kaldırdı.','(Hancı) Utanmıyor musun! Bu adam {ben}! (Yerdeki güldü, kanlı ağzıyla.) Boş ver ağabey. Haklı.',[['... Kalk. Konuşalım.','iyi'],['Bir daha adımı duymayacağım.','bitir']]],
  yenildin:['Seni yere serdi, sonra telaşla kaldırdı, üstünü silkeledi.','Özür dilerim! Kılıç talimini senden öğrendim, sen öğrettin, sağdan girince hep açık veriyorsun!',[['Demek gerçekten askerimdin.','iyi']]],
  iyi:['Gözleri doldu, çorbaya baktı.','Köye ben söylemem. Sen söyle. “Yalancıymış” de. Ama ayakkabı kırmızı kalsın, Elif seviyor.',[['Söylemem. {ben} olarak iyilik yapmaya devam et.','devam'],['Kendi adınla yanıma dön.','don']]],
  kapat:['Listeyi aldın, parayı masaya koydun. Gözleri doldu, çorbaya baktı.','Köye ben söylemem. Sen söyle. “Yalancıymış” de. Ama ayakkabı kırmızı kalsın, Elif seviyor.',[['Söylemem. {ben} olarak iyilik yapmaya devam et.','devam'],['Kendi adınla yanıma dön.','don']],{para:-60}],
  devam:['Uzun süre anlamadı. Sonra anladı.','O zaman dikkatli olurum. İki {ben} varsa, ikisi de düzgün olmalı. Biri düşerse öteki de düşer.',0,{nam:12,git:'dava',is:function(v){v.iki=1;}}],
  don:['Ayağa kalktı, selam durdu. Han şaşkın baktı.','{sahte}! Sağ kol, üçüncü sıra! ... Üç aydır kimse bu adı bağırmamıştı. Kulağıma garip geldi. Güzel garip.',0,{nam:6,git:'dava',is:function(v){v.dondu=1;try{askerEkle(Object.keys(S.ordu||{})[0]||'azap',3);}catch(e){}}}],
  bitir:['Çorbasını bitirmeden kalktı.','Peki. (Kapıda durdu.) Köye battaniye lazım, kış uzun. Artık senin adınla götürecek kimse yok. Sen götürürsün belki.',0,{git:'son'}]}},
 dava:{yer:'han',bek:60,davet:'Bir ulak seni görünce şaşırdı: “{ben}? Ama... ben {ben} ile az önce konuştum.”',kim:'Ulak|Yorgun',tip:'delikanli',yas:22,a:{
  bas:['Elinde bir kese ve kırmızı bir çift ayakkabı var, bu sefer daha büyük.','“Elif’in ayağı büyümüş” dedi. “Bunu {ben}’e verin, sıra onda” dedi. Hangi {ben} olduğunu sordum, güldü. Bu kese de borcun son taksitiymiş.',[['(Ayakkabıyı al.) Sıra bende.','al'],['Nasıldı, iyi miydi?','iyi']]],
  al:['Köye vardığında kız ayakkabıya baktı, sonra sana, sonra yola.','(Elif) Siz iki kişisiniz! Biliyordum! Biri kısa, biri uzun! Kimseye söylemem.',0,{para:60,nam:10,git:'son'}],
  iyi:['Ulak düşündü.','Yorgundu. Ama biri “{ben}!” diye seslenince hemen doğruldu. Siz de az önce öyle yaptınız.',0,{para:60,nam:8,git:'son'}]}}
 }});

/* ---- Üstünde adın yazan mezar taşı ---- */
N.ekle('mezar',{oran:80,bas:'tas',sart:function(){return S.gun>=20&&S.cins!=='kadin';},kur:function(){var v=iki();v.usta=ad();v.ana=ad(v.c2,'k');v.gunu=S.gun+40;return v;},ipucu:{kim:['{s2} pazara uğra','Taşın parasını veren kadın orada.'],gun:['Yola çık, taştaki gün geldi','Bakalım kim ölecek.']},
 d:{
 tas:{yer:'pazar',davet:'Taşçının dükkânında yeni bitmiş bir mezar taşı duruyor. Üstünde senin adın yazıyor.',kim:'{usta}|Taşçı',tip:'tuccar',yas:57,a:{
  bas:['Adın, altında bir gün. Hesapladın: kırk gün sonrası.','Beğendin mi? Lale motifi benden. Parası ödendi, teslimi kırk gün sonra. ... Ne oldu, rengin attı? Tanıdığın mıydı?',[['Bu benim adım.','benim'],['Kim ısmarladı?','kim'],['Laleyi biraz eğri kesmişsin.','lale']]],
  benim:['Taşçı keskiyi yere bıraktı, taşa baktı, sana baktı, taşa baktı.','Aman... E, sağlıklı görünüyorsun. ... Peki tarihi değiştireyim mi? Bir şey diyemem, parası ödendi.',[['Kim ısmarladı?','kim']]],
  lale:['Taşçı eğilip baktı, doğruldu, sana saygıyla baktı.','Kendi mezar taşının lalesine laf eden ilk müşterimsin. Senden korkulur. Düzeltirim.',[['Kim ısmarladı?','kim']]],
  kim:['Defterini karıştırdı.','Bir kadın. Siyah örtülü. Adını bırakmadı, ama ağlamıyordu, ona şaştım. “O gün gelecek, taş hazır olsun” dedi. {a2} şivesiyle konuşuyordu, pazarında iplik satarmış.',0,{git:'kim',is:function(v){v.c0=S.sehir;}}]}},
 kim:{yer:'pazar',cx2:1,bek:0,davet:'İplik satan siyah örtülü bir kadın. Seni görünce elindeki makarayı düşürdü.',kim:'{ana}|İplikçi',tip:'dul',yas:55,a:{
  bas:['Makara yuvarlandı, ayağının dibinde durdu. Kadın almaya eğilmedi.','Yüzünü hiç görmemiştim. Mektubunda anlatmıştı, “komutanım iri yarı” diye. O kadar iri değilmişsin.',[['Mezar taşında neden benim adım var?','neden'],['Kim anlattı beni?','kim2']]],
  kim2:['Örtüsünü düzeltti.','Oğlum. Senin ordunda. Sana benzesin diye saçını senin gibi kesmiş, öyle yazmıştı.',[['Mezar taşında neden benim adım var?','neden']]],
  neden:['Kadın güldü, kısa ve kuru.','Senin adın mı? Oğlumun adı o. {ben}. Aynı ad. Ben ona senden yirmi yıl önce verdim. “Komutanımla adaşız ana” diye ne sevinmişti.',[['Oğlun yaşıyor mu?','yas'],['Neden kırk gün sonrası?','gun']]],
  yas:['İplikleri renklerine göre dizmeye başladı.','Bilmiyorum. Üç aydır mektup yok. Bizim orada bir yıl beklenir, sonra taş dikilir. Yıl kırk gün sonra doluyor.',[['Taşı diktirme. Onu bulacağım.','bul'],['Belki... taşın dikilmesi iyidir.','dik']]],
  gun:['Parmaklarıyla saydı.','Bir yıl beklenir. Sonra taş dikilir ki bekleyen uyuyabilsin. Kırk gün sonra ben de uyuyacağım, inşallah.',[['Taşı diktirme. Onu bulacağım.','bul'],['Uyumak hakkın, ana.','dik']]],
  bul:['İlk defa elini tuttu; parmakları iplik kesikleriyle dolu.','Herkes “başın sağ olsun” dedi. Bir sen “bulurum” dedin. Bulamazsan da gel söyle. Kırk gün. O gün yolda beklerim, taşçının yolunda.',0,{git:'gun',is:function(v){v.soz=1;}}],
  dik:['Başını salladı.','O gün yolda olurum, taşı almaya giderim. Sen de gel istersen. Adaşının yanında bir adaşı bulunsun.',0,{git:'gun'}]}},
 gun:{yer:'yol',bek:38,kos:function(v){return S.gun>=v.gunu;},fon:'arka/koy.jpg',davet:'Taştaki gün bugün. Yolun kenarında siyah örtülü kadın bir kütüğe oturmuş, yola bakıyor.',kim:'{ana}|Yol kenarında',tip:'dul',yas:55,a:{
  bas:['Yanında taşı taşıyan bir araba var. Taşın üstüne bir örtü serilmiş.','Geldin. Güzel gün. Ölmek için fazla güzel. ... Bir haber var mı?',[['Orduyu aradım, düşenlerin arasında yok.','yok',0,function(v){return v.soz;}],['Haber yok, ana. Yanındayım.','yan']]],
  yok:['Kadın örtünün ucunu sıktı.','Yok ne demek? Yaşıyor da olabilir mi demek, bulunamadı mı demek?',[['(Yolun ucunu göster.)','gelen']]],
  yan:['Yan yana oturdunuz. Taşçı arabadan inip şapkasını çıkardı. Kimse bir şey demedi.','(Kadın) Şu yolun ucunda bir toz var. Görüyor musun, gözüm iyi seçmiyor.',[['(Tozun olduğu yere bak.)','gelen']]],
  gelen:['Toz büyüdü. Topallayan biri, koltuğunda bir değnek. Saçı seninki gibi kesilmiş. Arabadaki taşı gördü, üstündeki adı okudu, durdu.','(Uzaktan) Ana? ... Bu komutanın taşı mı, benim mi? (Kadın koştu. Elli beş yaşında bir kadının öyle koştuğunu kimse görmemişti.)',[['(Taşçıya bak.)','tasci']]],
  tasci:['Taşçı burnunu çekti, taşa baktı, sana baktı.','Peki bunu ne yapacağız? Parası ödendi. Lalesi de düzeldi.',[['Ben alırım. Bir gün lazım olur.','al'],['Köprü taşı olsun, üstünden geçsinler.','kop'],['Tarihi boş bırak, kapıya koysunlar: “{ben} burada oturur.”','kapi']]],
  al:['Taş arabanda, üstü örtülü. Askerler sormadı. Sen de her gece bir kere baktın ona, sonra uyudun. İyi uyudun.','(Taşçı arkandan) Tarihi silerim! Bedava! Acelesi yok!',0,{nam:8,git:'son',k:{hitabet:12}}],
  kop:['Taşı köyün deresine koydular, yüzü aşağı. Bir sene sonra çocuklar “{ben} köprüsü” dediler, neden bilmeden.','(Adaşın) Üstümüzden geçiyorlar komutan. Fena değil. Altında yatmaktan iyidir.',0,{nam:10,git:'son'}],
  kapi:['Taşçı kahkahayı bastı, keskisini çıkardı, orada, yolun ortasında yazdı.','(Kadın, oğlunu bırakmadan) Yaz oraya: “Kapıyı çalın. Yaşıyor.”',0,{nam:12,git:'son'}]}}
 }});

/* ---- Açılmayan sandık ---- */
N.ekle('sandik',{oran:80,bas:'kap',sart:function(){return S.gun>=10;},kur:function(){var v=iki();v.ihti=ad();v.kiz=ad(v.c2,'k');v.genc=ad();return v;},ipucu:{demir:['Bir demirciye götür','Sandığın üç kilidi var.'],torun:['{s2} hana uğra','İkinci anahtar bir kadındaymış.'],ac:['Yola çık, sandıkla konuşmanın zamanı','Üç kilit, üç anahtar.']},
 d:{
 kap:{yer:'han',davet:'Bir ihtiyar, kucağında küçük bir sandıkla masaları dolaşıyor. Herkes başını çeviriyor. Senin önünde durdu.',kim:'{ihti}|Sandıklı ihtiyar',tip:'tuccar',yas:78,a:{
  bas:['Sandığı masaya koydu. Üç kilidi var. İçinden bir şey tıkırdadı.','Elli yıl taşıdım. Artık kolum tutmuyor. İçinde ne olduğunu bilmiyorum. Açmayacağıma söz verdim. Sen söz tutar mısın, yoksa meraklı mısın?',[['İkisi de.','iki'],['Kime söz verdin?','kime'],['Açmayacaksam niye alayım?','niye']]],
  iki:['İhtiyar dişsiz ağzıyla güldü.','Dürüst. Ben de öyleydim. İlk on yıl her gece salladım. Sonra alıştım. Sonra o beni salladı.',[['Kime söz verdin?','kime']]],
  kime:['Sandığı okşadı.','İki arkadaşım vardı. Üçümüz genç, üçümüz aptal. Bir şey koyduk içine, herkes gözünü kapattı, herkes bir şey koydu. Üç kilit, üç anahtar. “Üçümüz bir araya gelince açarız” dedik. Gelemedik.',[['Ötekiler nerede?','ote']]],
  niye:['Omzunu silkti.','Ben de sordum bunu kendime. Elli yıl. Cevabı sandığın içinde herhalde.',[['Kime söz verdin?','kime']]],
  ote:['Boynundan bir anahtar çıkardı, avcuna koydu.','Biri {s2} öldü, torunu varmış. Öteki benim yüzümden küstü, adını bile anmam. Demirciydi. Al. Üç kilit bir açılsın, ne çıkarsa senin. Ben göreyim yeter. Göremezsem de... salla bir kere, benim için.',0,{git:'demir'}]}},
 demir:{yer:'demirci',bek:1,davet:'Sandığı tezgâha koyunca demirhanenin en yaşlısı çekicini bıraktı. Elini önlüğüne silmeye başladı, bitiremedi.',kim:'Yaşlı demirci|Kilitleri tanıdı',tip:'tuccar',yas:79,a:{
  bas:['Parmağını orta kilidin üstünde gezdirdi.','Bunu ben dövdüm. On dokuz yaşındaydım. Nereden buldun? ... {ihti} öldü mü?',[['Yaşıyor. Seni sordu.','sor'],['Yaşıyor. Senin adını anmadı.','an']]],
  sor:['Yalan olduğunu anladı, yine de hoşuna gitti.','Sormaz o. Keçi gibidir. Ben de keçiyim. İki keçi bir köprüde, elli yıl. Köprünün adı neydi, biliyor musun? Bir kadın. Kadın üçüncümüzle evlendi, ikimiz birbirimize küstük. Ne aptallık.',[['Anahtarın hâlâ sende mi?','anah']]],
  an:['Kahkahayla güldü, sonra öksürdü.','Doğru söylüyorsun, sağ ol! Anmaz! Ben de anmıyorum. Her gün anmıyorum onu. Sabah kalkıyorum, ilk iş anmıyorum.',[['Anahtarın hâlâ sende mi?','anah']]],
  anah:['Ocağın üstünden isli bir anahtar indirdi. Elli yıldır aynı çividen.','Al. Ona de ki... Bir şey deme. Yalnız de ki kilidi iyi dövmüşüm, elli yıl dayanmış. Anlar.',0,{git:'torun'}]}},
 torun:{yer:'han',cx2:1,bek:0,davet:'Genç bir kadın hanın kapısında bir çocuğu kaşıkla kovalıyor. Boynunda bir anahtar var, oyuncak sanmış.',kim:'{kiz}|Üçüncünün torunu',tip:'kiz',yas:28,a:{
  bas:['Sandığı görünce kaşığı indirdi.','Dedem “bir gün biri gelir, elinde bir sandık olur” derdi. Bunuyor sanırdık. Ninem de gülerdi. Sonra ninem ölünce dedem bu anahtarı boynuna taktı, bir daha çıkarmadı.',[['Anahtarı ödünç alabilir miyim?','al'],['Sen de gel, birlikte açalım.','gel'],['Ninen kimi severdi?','nine']]],
  nine:['Kadın bir an şaşırdı, sonra düşündü.','Dedemi. Ama bayramlarda üç tabak fazla koyardı sofraya. İkisi boş kalırdı. “Alışkanlık” derdi.',[['Sen de gel, birlikte açalım.','gel'],['Anahtarı ödünç alabilir miyim?','al']]],
  al:['Anahtarı çıkardı, boynunda beyaz bir iz kaldı.','Al. Ne çıkarsa bana da yaz. Yoksa çocuklarım da sallar o sandığı, bilirim.',0,{git:'ac'}],
  gel:['Önlüğünü çıkardı, çocuğu kucağına aldı.','Yarım gün yol değil mi? Çocuk da görsün. Dedemden ona bir masal borcum var zaten.',0,{git:'ac',is:function(v){v.geldi=1;}}]}},
 ac:{yer:'yol',bek:2,fon:'arka/koy.jpg',davet:'Yol kenarında iki ihtiyar, aralarında on adım. İkisi de öteki yokmuş gibi yapıyor. Sandık tam ortada.',kim:'{ihti}|İki keçiden biri',tip:'tuccar',yas:78,a:{
  bas:['İki ihtiyar da aynı anda konuştu, aynı anda sustu.','... Sakalın ağarmış. (Yaşlı demirci) Seninki dökülmüş. (Uzun bir sessizlik.) Aç şunu evladım, ölmeden.',[['(Üç anahtarı çevir.)','cevir'],['Önce barışın.','baris']]],
  baris:['İkisi birden sana döndü, aynı kaşlar çatık.','Ne barışı? Biz hiç küsmedik! (Demirci) Elli yıldır konuşmuyoruz sadece! (İhtiyar) Gördün mü, ilk defa aynı fikirdeyiz!',[['(Üç anahtarı çevir.)','cevir']]],
  cevir:['Kapak gıcırdadı. İçinde üç şey var: bir düğme, bir mektup, bir de kırık bir çömlek parçası.','(İhtiyar düğmeyi aldı.) Bunu ben koydum. Onun gömleğinden düşmüştü. “Vereceğim” dedim, bahane olsun diye sakladım.',[['Mektup kimin?','mek']]],
  mek:['Demirci mektubu aldı, açmadı.','Bu benim. Ona yazmıştım. Vermedim, sandığa koydum. “Ne yazdığını biliyorum” derdi hep. Bilmiyordu. (Kâğıdı {ihti} adlı ihtiyara uzattı.) Ona değildi. Sanaydı. “Kadın için küsülmez” yazıyor.',[['Ya çömlek parçası?','com']]],
  com:['İkisi de bilmiyordu. Parçanın arkasında ince bir yazı vardı, bir kadının eliyle: “İkisi de küserse bu sandığı ben saklayacaktım, ama ikisi de vermedi. Barışınca sofraya gelin. Tabaklar hazır.”','(İhtiyar) Üç anahtar... Dört kişiymişiz. O da koymuş. (Demirci) Gözümüzü kapattık ya. ... Üç tabak demek. Hadi. Acıktım. Elli yıldır.',[['(Onlarla yürü.)','sof'],['(Sandığı kapat, kendin de bir şey koy.)','koy']]],
  sof:['O akşam sofrada dört tabak vardı, biri senindi. Kimse çok konuşmadı. Çömlek parçası masanın ortasında durdu.','(İhtiyar) Sen söz de tuttun, meraklı da çıktın. İkisi bir arada oluyormuş. Al şu keseyi, elli yıllık hamaliye.',0,{para:180,nam:8,git:'son'}],
  koy:['İhtiyarlar gözlerini kapattı, çocuk gibi. Bir şey koydun. Ne olduğunu kimse sormadı. Üç kilit yeniden kapandı.','(Demirci) Kime vereceğiz şimdi bunu? (İhtiyar) Söz tutan birine. (Demirci) Ve meraklı. ... Elli yıl sonra görüşürüz.',0,{nam:12,git:'son'}]}}
 }});
})();
