/* DEMİRCİ USTASININ HİKÂYESİ (motor: oyun_67_zincir.js; ustalar ve tanışıklık: oyun_71_usta.js; küçük oyun: r_ors, oyun_64)
   Usta seni tanıyınca (oyun_71 "Tanıdık") bir gece körüğe çağırır, güvenince duvardaki yarım kılıcın sırrını açar. Sonu her oyunda başkadır (v.son):
   siparis: sana göre dövülmüş kılıç · iz: Kör Davud'un kılıcının izi · kuyu: kılıç kuyuya atılmış · hatira: usta oğlunu aramaya gider · hazine: kabzadan çıkan not.
   Bu telefonda daha önce görülen sonlar öne geçmez (localStorage tlh_usta_son); beşi de görülünce baştan başlar. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67,U=typeof window!=='undefined'&&window.__us71;if(!N||!U||N.z72)return;N.z72=1;
var D=N.D,R=Math.random,SON=['siparis','iz','kuyu','hatira','hazine'],AN='tlh_usta_son';
var kul=function(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
var gor=function(){try{var L=JSON.parse(localStorage.getItem(AN)||'[]');return Array.isArray(L)?L:[];}catch(e){return [];}};
function sonSec(){var g=gor(),L=SON.filter(function(x){return g.indexOf(x)<0;});if(!L.length)L=SON.filter(function(x){return x!==g[g.length-1];});return L[Math.floor(R()*L.length)];}
function gordu(v){try{var g=gor();if(g.length>=SON.length)g=[];if(g.indexOf(v.son)<0)g.push(v.son);localStorage.setItem(AN,JSON.stringify(g));}catch(e){}}
var tani=function(c,n){try{U.tani(c,n);}catch(e){}};
var ver=function(w){S.kiliclar=S.kiliclar||[];S.kiliclar.push(w);try{toast('⚔ '+w.ad+' çantanda');gunlukYaz(w.ad+' artık senin.');}catch(e){}};
var HD=function(){var z=D().harita;return z&&(z.d==='son3'||z.d==='son')&&!z.v.kus&&z.v.r;},REIS=function(){var z=D().reis;return z&&z.d==='son'&&z.v.aldi;};
var pb=[['Kılıcı bitirelim.','bitir'],['Belki bitmesi gerekmiyordur.','bitir']];

N.ekle('usta',{oran:100,bas:'ocak',sart:function(){return S.gun>=15&&U.sev(S.sehir)>=1;},
 kur:function(){var c=S.sehir,c2=N.komsu(c),c3=N.komsu(c2);if(c3===c)c3=c2;var t=U.isi(c)[0];if(/yay|arbalet/.test(t))t='kilic';var z=D().reis;
  return {c:c,c2:c2,c3:c3,ch:c3,ad:adSec(kul(c),'e'),ogul:adSec(kul(c),'e'),cirak:adSec(kul(c),'e'),t:t,son:sonSec(),nalbant:(z&&z.v.reis)||'nalbant'};},
 ipucu:{bez:['{ev} demircisine uğra','Usta sana bir şey gösterecek.'],siparis:['{ev} demircisine dön','On gün doldu.'],iz:['{ev} demircisine dön','On gün doldu.'],kuyu:['{ev} demircisine dön','On gün doldu.'],hatira:['{ev} demircisine dön','On gün doldu.'],hazine:['{ev} demircisine dön','On gün doldu.'],
  eskici:['{s2} pazarda eskiciyi ara','Damganın öteki yarısını o bilir.'],degirmen:['Değirmen yoluna çık','{s3} yakınında eski bir değirmen.'],haber:['{ev} hanına uğra','Ustadan haber gelmiş olabilir.'],kestane:['{a2} yoluna çık','Yıldırım yemiş bir kestane ağacı.'],donus:['{ev} demircisine dön','Usta bekliyor.']},
 d:{
 ocak:{yer:'demirci',c:1,davet:'Usta {ad} dükkânı kapatmış, ocağı yanık bırakmış. Seni görünce kalkmadı, eliyle körüğün yanını gösterdi.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Duvarda, eski bir bezin altında uzun bir şey asılı. Usta konuşurken oraya bakmamaya dikkat ediyor.','Silahını her getirişinde önce ağzına bakarım. Nereye vurduğunu görürüm, nerede durduğunu da. Bu gece bir demir döveceğim, körüğe biri lazım. Çırak olmaz. Durmayı bilen biri.',[['Körüğün başına geçerim.','koruk'],['Bezin altında ne var?','bezne'],['Ben demirden anlamam.','anlamam']]],
  bezne:['Usta kalkıp bezin ucunu düzeltti, sanki açılmış gibi.','Yarım bir iş. On bir yıldır yarım. Önce demir, sonra laf.',[['Peki. Körüğün başına geçerim.','koruk']]],
  anlamam:['Usta omzunu silkti, küreği eline aldı.','Ben de anlamazdım. Babam “anlamana gerek yok, terle” derdi. (Körüğün sapını sana doğru itti.)',[['(Sapı tut.)','koruk'],['Başka bir gece, usta.','gec']]],
  gec:['Kapıdan çıkarken arkandan tek bir çekiç sesi geldi. İkincisi gelmedi.','(Usta demiri suya bıraktı.)',0,{git:'son'}],
  koruk:['','',0,{oyun:['r_ors','iyi','kotu']}],
  iyi:['Son vuruşta demir çan gibi öttü. Usta başını yana eğip sesin bitmesini bekledi.','Duydun mu? Kötü demir böyle ötmez, öksürür. ... Renge baktın, bana bakmadın. Üç gün sonra gel. Sana bir şey göstereceğim.',0,{k:{zanaat:25},git:'bez',is:function(v){tani(v.c,3);}}],
  kotu:['Demir örste boydan boya çatladı. Usta kızmadı, iki parçayı yan yana koydu.','Soğukken vurdun. Ben de bir kere soğukken vurmuştum, demire değil. ... Üç gün sonra gel. Sana bir şey göstereceğim.',0,{k:{zanaat:12},git:'bez',is:function(v){tani(v.c,1);}}]}},
 bez:{yer:'demirci',c:1,bek:3,davet:'Usta {ad} duvardaki bezi indirmiş, dizlerinin üstüne sermiş. İçindekini eliyle örtüyor.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Bezin içinde kabzasız, ağzı açılmamış bir kılıç var. Üstünde tek bir pas lekesi yok; biri onu on bir yıl yağlamış.','Oğlum {ogul} için dövüyordum. Bitmeden sefere yazıldı. “Bitince alırım baba” dedi. Ben de güzel olsun diye oyalandım. Kapıdan elinde çarşı malı bir demirle çıktı. Bunu bir sen biliyorsun, bir de ocak.',[['Acele etseydin dönerdi sanıyorsun.','sanma'],['Nerede kaldı?','nerede'],['(Sus. Kılıcı eline al.)','elal'],['Bir nalbant tanıdım. Reis olmuş, örsünü bırakmamış.','nal',0,REIS]]],
  sanma:['Ocak çıtırdadı. Usta uzun süre cevap vermedi.','On bir yıldır bunu kendime bir tek ben söylüyordum. Başkasının ağzından daha hafifmiş.',pb],
  nerede:['Usta eliyle doğuyu gösterdi, sonra batıyı, sonra elini dizine indirdi.','Biri {s2} gördüm dedi, biri {s3} yolunda. Gidip sormadım. Sorarsam cevap verirler diye korktum.',pb],
  elal:['Kılıç hafif, ama ağırlığı yanlış yerde: bitmemiş. Ustanın eli havada kaldı, sonra indi.','Onu eline alan ilk sensin. Herkese “dokunma” derdim. Sana demeyi unuttum.',pb],
  nal:['Usta ilk defa güldü, sonra gülüşü yarıda kaldı.','{nalbant}, öyle mi? İki kış yanımda çıraklık etti o! Nalı iyi vururdu, lafı kötü. {ogul} ile aynı döşekte yattılar. Örsü duruyor demek. ... İyi. İçinde bir şey kalmış.',pb],
  bitir:['Kılıcı örsün üstüne, ikinizin tam arasına koydu.','Bilmiyorum. On bir yıldır bilmiyorum. Bana on gün ver. O gün ne yapmış olursam, doğrusu odur.',0,{k:{hitabet:8},gitf:function(v){return v.son;},is:function(v){tani(v.c,2);}}]}},

 /* --- son 1: sana göre dövülmüş kılıç --- */
 siparis:{yer:'demirci',c:1,bek:10,davet:'Örsün üstünde temiz bir bez, içinde uzun bir şey. Usta {ad} ellerini yıkıyor, ilk defa tırnaklarının içi temiz.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Bezi açtı. Kabzasına deri sarılmış; tuttun, avcunun ölçüsünde.','Onunkine dokunmadım. Yanına bir tane daha dövdüm, sana. Kılıç adamın yürüyüşüne göre dövülür. Sen sağa basıyorsun, ağırlığı sola koydum.',[['Borcum ne kadar?','borc'],['Oğlununki ne olacak?','oteki']]],
  borc:['Usta bezi katladı, cebine koydu.','Eskitirsen bana getir. Başkasına biletme. Borcun bu.',0,{nam:3,git:'son',is:function(v){gordu(v);ver({t:v.t,q:92,ad:'Usta '+v.ad+' işi',us:v.c});}}],
  oteki:['Usta duvarı gösterdi. Yarım kılıç asılı duruyor, üstünde bez yok.','Dursun orada. Soran olursa anlatacağım artık. Al seninkini, soğumasın.',0,{nam:3,git:'son',is:function(v){gordu(v);ver({t:v.t,q:92,ad:'Usta '+v.ad+' işi',us:v.c});}}]}},

 /* --- son 2: Kör Davud'un kılıcı --- */
 iz:{yer:'demirci',c:1,bek:10,davet:'Usta {ad} elinde büyüteçle yarım kılıcın dibine bakıyor. Seni kolundan çekip ışığa götürdü.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Kılıcın dibini parlatınca altından yarım bir damga çıkmış: kapalı bir göz.','Bu demiri bana {s2} bir eskici satmıştı, hurda diye. Hurda değilmiş. Kapalı göz, Kör Davud’un damgası. Oğluma çarşı malı demir verdim, duvarıma efsaneyi astım. Bilmeden.',[['Damganın öteki yarısı nerede?','oteki'],['Kör Davud kim?','kim']]],
  kim:['Usta sesini alçalttı, sanki ocak duyacak.','Görmezdi. Demiri dinleyerek döverdi. Son kılıcını hiçbir beye satmadı, “bunu görmeyen biri alsın” dedi. Kimse anlamadı.',[['Öteki yarısını bulurum.','oteki']]],
  oteki:['Usta bir kâğıdı kılıcın üstüne bastırdı, kömürle damgayı çıkardı, sana verdi.','{a2} pazarındaki eskici. Bunu göster. Ben gelmem, yolda ağlarım, sana yük olurum.',0,{git:'eskici'}]}},
 eskici:{yer:'pazar',cx2:1,bek:0,davet:'Kırık kilitler, tek kalmış üzengiler satan bir adam. Kömürlü kâğıdı görünce tezgâhın örtüsünü indirdi.',kim:'{cirak}|Eskici',tip:'tuccar',yas:55,a:{
  bas:['Kâğıdı aldı, ters çevirdi, düz çevirdi. Elleri terledi.','Bu damga benim elimden üç kere geçti, üçünü de hurda diye sattım. Üç gece uyumadım sonra. Ne istiyorsun?',[['Son kılıcının yerini.','yer'],['Üçünü kime sattın?','kime']]],
  kime:['Eskici parmaklarını saydı.','Biri senin ustaya. Biri bir çocuğa, oyuncak niyetine. Biri kuyumcuya, eritti adam. Üçü de bilmiyordu. Bilen bir tek değirmencidir.',[['Hangi değirmenci?','yer']]],
  yer:['Etrafına baktı, fısıldadı.','{s3} yakınında eski bir değirmen var. Kör Davud ölmeden önce orada kalmış. Taşın mili kılıçtan derler. Yalnız şimdi içinde un değil, eşkıya var.',0,{git:'degirmen'}]}},
 degirmen:{yer:'yol',bek:1,davet:'Kanatları kırık bir değirmen. Rüzgâr yok, ama içeride taş dönüyor.',yuru:'Kapıya sessizce yaklaşıyorsun…',kim:'Üç adam|Değirmende',tip:'haydut',yas:35,a:{
  bas:['Üç adam taşın başında çuval dolduruyor. Taşın mili ışıkta parladı: ince, eğri, tek parça.','Yolunu mu kaybettin? Kaybetmediysen birazdan kaybedersin.',[['⚔ Değirmeni bana bırakın.','kavga'],['Taşın milini alacağım, un sizin olsun.','pazar'],['{dostr} dışarıda bekliyor, kılıç ustası.','usta',0,HD]]],
  pazar:['Adamlar birbirine baktı. En kısa olanı güldü.','Mili alırsan taş durur. Taş durursa biz ne yapacağız, dua mı?',[['⚔ Dua edin o zaman.','kavga']]],
  usta:['{dostr} kapıda belirdi, mile baktı ve adamları unuttu.','({dostr}) Babam bunu anlatırdı. Uyduruyor derdim. ... Beyler, ben buna bakarken gürültü yapan olmasın. (Adamlar parmak uçlarında çıktı.)',[['(Mili taştan çek.)','cek']]],
  cek:['Kılıç taşın içinden ses çıkarmadan geldi. Yıllarca taş onu bilemiş; ağzı kıl gibi. Dibinde bütün bir damga var: kapalı bir göz.','(Taşın altına kazınmış:) “Gördüğünü sanan almasın.”',0,{nam:15,k:{zanaat:30},git:'son',is:function(v){gordu(v);tani(v.c,8);ver({t:'kilic',q:106,ad:'Kör Davud’un kılıcı'});}}],
  kavga:['','',0,{kavga:{ad:'Değirmendeki üç adam',hasar:14,can:130,ek:2,w:'cek',l:'yenildin'}}],
  yenildin:['Dövüşte taş yerinden oynadı, mil çat diye ikiye ayrıldı. Adamlar korkup kaçtı. Uzun parçayı aldın.','(Usta {ad} parçayı görünce günlerce uyumadı, kırık yerinden yeniden dövdü.) Efsane değil artık. Ama öksürmüyor.',0,{can:-10,k:{zanaat:15},git:'son',is:function(v){gordu(v);tani(v.c,5);ver({t:'kilic',q:90,ad:'Kör Davud’un kırık kılıcı'});}}]}},

 /* --- son 3: kuyu --- */
 kuyu:{yer:'demirci',c:1,bek:10,davet:'Ocak soğuk, duvar boş. Usta {ad} avludaki kuyunun taşına oturmuş, içine bakıyor.',kim:'{ad}|Kuyunun başında',tip:'tuccar',yas:63,a:{
  bas:['Yanına oturdun. Aşağıda bir parça gökyüzü var, kımıldamıyor.','Attım. Dün gece. Suya değdiğinde ses çıkarmadı. Sabaha kadar o sesi bekledim, belki geç gelir diye.',[['(İpe sarıl, kuyuya in.)','in'],['Bırak, orada kalsın.','kalsin']]],
  in:['Su göğsüne kadar, buz gibi. Kılıç çamura dik saplanmış. Çekerken eline başka bir şey değdi: avuç kadar bir örs, oyuncak.','(Usta oyuncağı görünce kılıcı elinden bıraktı.) Bunu ben yapmıştım ona! Altı yaşında kuyuya düşürdü, üç gün ağladı. “Yenisini yaparım” dedim. Onu da yapmadım.',[['Şimdi yap. İkisini de bitir.','saban'],['(Sırtına bir örtü ört, sus.)','saban']]],
  saban:['O gece ocak yandı. Usta kılıcı ateşe koydu, sabaha karşı örste bir saban demiri vardı; yanında da küçücük, yepyeni bir örs.','Kılıç bekler, saban beklemez. Bunu {ogul} yaşında bir oğlu olan komşuya vereceğim. Sen... silahın köreldi mi bana gel. Senden para almam. Yaşadığım kadar.',0,{can:-5,nam:6,k:{zanaat:40},git:'son',is:function(v){gordu(v);tani(v.c,20);var s=U.ST();(s.bd=s.bd||{})[v.c]=1;}}],
  kalsin:['Usta başını salladı. Kuyunun kapağını birlikte kapattınız; ağırdı, iki kişilikti.','On bir yıldır yalnız kapatmaya çalışıyordum bunu. ... Yarın ocağı yakarım. Körelen neyin varsa getir, senden para almam.',0,{nam:4,git:'son',is:function(v){gordu(v);tani(v.c,12);var s=U.ST();(s.bd=s.bd||{})[v.c]=1;}}]}},

 /* --- son 4: usta oğlunu aramaya gider --- */
 hatira:{yer:'demirci',c:1,bek:10,davet:'Dükkânda usta yok. Çırağı {cirak} kapının önünde, kucağında katlanmış bir önlükle seni bekliyor.',kim:'{cirak}|Çırak',tip:'delikanli',yas:14,cocuk:1,a:{
  bas:['Çırak önlüğü iki eliyle uzattı. Deri, yanık izleriyle dolu; cebinde bir çekiç.','Usta gitti! Kılıcı bitirdi, beline bağladı, dün sabah. “Sormadığım soruyu sormaya gidiyorum” dedi. Bunu size bıraktı. “O durmayı bilir, ben gitmeyi öğreneyim” dedi. Ne demek bu?',[['Oğlunu aramaya gitmiş.','ara'],['Dükkân ne olacak?','dukkan']]],
  ara:['Çırak bir süre yola baktı.','{ogul} abiyi mi? Bana hep “rüzgâr kapıyı çarptı” derdi, kapı kapalıyken. ... Haber gelirse hana bırakırlar. Bakar mısınız?',0,{k:{zanaat:45},git:'haber',is:function(v){tani(v.c,5);}}],
  dukkan:['Çırak omuzlarını dikleştirdi, sesi yine de çatladı.','Ben bakacağım! Yani... siz de bakarsanız. Nalı düzgün çakıyorum. Kılıçta biraz... öksürüyor. (Haber gelirse hana bırakırlarmış.)',0,{k:{zanaat:45},git:'haber',is:function(v){tani(v.c,7);}}]}},
 haber:{yer:'han',c:1,bek:45,davet:'Bir kervancı adını soruyor. Elinde isli parmak izleriyle dolu bir mektup var.',kim:'Kervancı|Mektup getirdi',tip:'tuccar',yas:46,a:{
  bas:['Mektubun yazısı kocaman, her harf ayrı ayrı dövülmüş gibi.','Bunu {hala} bir demirci verdi. Yaşlı, inatçı. “Okurken yanında dur, yüzünü bana anlat” dedi.',[['(Mektubu aç.)','ac']]],
  ac:['“Buldum. Bir tepede, taşı bile var. Köylüler dikmiş. Köprüyü tutmuş, köy kaçmış. Elindeki çarşı malı demirle. Sordum, kırılmamış. Kılıcı yanına koydum.”','“Burada demirci yokmuş. Kaldım. Dün bir kadın çocuğuna {ogul} diye seslendi, köyde üç tane {ogul} var. Yolun düşerse körelen neyin varsa getir. {ad}.”',[['(Mektubu katla, kervancıya yüzünü göster.)','bit']]],
  bit:['Kervancı bir süre baktı, başını salladı.','Tamam. Ne diyeceğimi biliyorum.',0,{nam:8,git:'son',is:function(v){gordu(v);tani(v.c3,16);var s=U.ST();(s.bd=s.bd||{})[v.c3]=1;}}]}},

 /* --- son 5: kabzadan çıkan not --- */
 hazine:{yer:'demirci',c:1,bek:10,davet:'Usta {ad} kabzanın tahtasını sökmüş. Elinde rulo olmuş bir kâğıt var, açmaya cesaret edememiş.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Kabza için ayırdığı ceviz parçası oyulmuş, içine kâğıt sıkıştırılmış. On bir yıl masanın gözünde durmuş.','Bu tahtayı {ogul} oymuştu. “Hazır, takarsın” dedi. Ben bir kere bile elime almadım. Sen oku. Benim gözüm tutmuyor. ... Tutuyor da, tutmuyor.',[['(Oku.)','oku']]],
  oku:['“Baba, nasıl olsa bitirmeyeceksin, biliyorum. Bitirirsen de kabzayı en son takarsın. O zaman oku. Kendi ocağım için para biriktirdim. {a2} yolunda, yıldırım yemiş kestanenin dibinde. Dönmezsem sen aç, tabelaya ikimizin adını yaz.”','(Usta gülüyor mu ağlıyor mu belli değil.) Bitirmeyeceğimi biliyormuş. Bak şu eşeğe. Bak şu benim oğluma.',[['Gidip getireyim.','git']]],
  git:['Usta küreğini verdi. Sapı onun avcuna göre aşınmış.','Ne kadar olduğu umurumda değil. Üç akçe de çıksa üçünü getir.',0,{git:'kestane'}]}},
 kestane:{yer:'yol',bek:2,davet:'Yolun üstünde ikiye yarılmış bir kestane ağacı. Yarısı kömür, yarısı çiçek açmış.',yuru:'Kestanenin dibine iniyorsun…',kim:'Kestanenin dibi|Yol kenarı',hay:'mektup',tip:'delikanli',yas:20,a:{
  bas:['Kürek üçüncü vuruşta bir küpe değdi. İçinde dört yüz akçe, bir de ağaçtan oyulmuş küçük bir tabela: iki ad, araları boş.','(Rüzgâr yok, ama çiçekler dökülüyor.)',[['(Hepsini ustaya götür.)','hepsi'],['(Yarısını kendine ayır, tabelayı al.)','yari']]],
  hepsi:['Küpü heybeye koydun. Tabelayı koynuna.','(Kestaneden bir çiçek omzuna düştü.)',0,{git:'donus',is:function(v){v.yari=0;}}],
  yari:['İki yüz akçe keseye girdi. Küp hafifledi, sen hafiflemedin.','(Tabeladaki iki ad sana bakıyor.)',0,{para:200,git:'donus',is:function(v){v.yari=1;}}]}},
 donus:{yer:'demirci',c:1,bek:0,davet:'Usta {ad} dükkânın kapısında, elinde çekiç ve iki çivi. Günlerdir orada duruyormuş.',kim:'{ad}|Demirci ustası',tip:'tuccar',yas:63,a:{
  bas:['Önce tabelayı aldı. Paraya bakmadı bile. Adların arasındaki boşluğa parmağını koydu.','Burayı boş bırakmış. “Ve” yazacakmış demek. Yazmayı sevmezdi.',[['Hepsi bu. Saymadım.','tam',0,function(v){return !v.yari;}],['Yarısını ben aldım. Yolu ben buldum.','dogru',0,function(v){return !!v.yari;}],['(Küpü ver, sus.)','sus',0,function(v){return !!v.yari;}]]],
  tam:['Usta küpü ortadan ikiye böldü, yarısını sana itti. Tabelayı kapıya çaktı, araya kömürle bir “ve” yazdı.','Yarısı yol parası. İtiraz edersen çekiçle konuşurum. ... Düz mü tabela? Hafif sağa mı kaçmış? Kalsın. O da sağa kaçardı.',0,{para:200,nam:8,k:{zanaat:25},git:'son',is:function(v){gordu(v);tani(v.c,14);}}],
  dogru:['Usta başını kaldırdı, uzun uzun baktı, sonra tabelayı kapıya çaktı.','Söyledin. Söylemeyeni çok gördüm. Yol parasıdır, helal olsun. (Çekici sana uzattı.) Öteki çiviyi sen çak.',0,{nam:3,git:'son',is:function(v){gordu(v);tani(v.c,8);}}],
  sus:['Usta küpü salladı, sesini dinledi. Kırk yıldır metal dinleyen adam.','Bu küp dolu gömülmüş. ... Neyse. Demir de böyledir, içinde boşluk varsa öter. (Tabelayı kendi çaktı.)',0,{git:'son',is:function(v){gordu(v);var s=U.ST();s.t[v.c]=Math.max(0,(s.t[v.c]||0)-6);}}]}}
 }});
})();
