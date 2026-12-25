/* AZ SAYIDA İYİ YOLDAŞ (window.__yd72, durum S.yd72). Dört yoldaş; parayla tutulmaz, hikâyesiyle kazanılır. Hikâyeler oyun_67 zinciridir (N.ekle).
   y.ozel = zincir adı. Ücret istemez, kendi isteğiyle ayrılmaz, yoldaş sınırına sayılmaz ama ölebilir: ordu dağılırsa biri geride kalır (y_geride), dönmezsen ölür (y_yas).
   Aralıklı kamp geceleri yoldaş olduktan sonra da sürer; zincirin 'yol' düğümleridir. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67,H5=typeof window!=='undefined'&&window.__h53;if(!N||!H5||!H5.ekle||window.__yd72)return;
var D=N.D,kulu=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},ek=function(a,b){try{return window.ekTR(a,b);}catch(e){return a;}},cl=function(v,a,b){return Math.max(a,Math.min(b,v));};
var YD=function(){var y=S.yd72=S.yd72||{};y.olen=y.olen||[];return y;},dog=function(){return (CITIES[S.dogum]||{}).ad||'uzak bir şehir';};
var bul=function(z){return (S.yoldas||[]).concat(Object.values(S.mulk||{}).map(function(m){return m.vali;}).filter(Boolean)).find(function(y){return y.ozel===z;});};
var RES={hekim72:'M23',izci72:'M31',saatci:{d:'O11',b:'N31',m:'N31'}};
var var_=function(z){return !!bul(z);};
function kat(z,v,uzm,cins,tip,yas){if(var_(z))return;var y={ad:v.ad,uzm:uzm,ucret:0,cins:cins,ozel:z,lvl:5,xp:0,sad:90,p:{tip:tip,res:RES[z],yas:yas,kul:v.kul,seed:'zn'+z+(z==='izci72'?'kiz':v.ad)}};S.yoldas=S.yoldas||[];S.yoldas.push(y);gunlukYaz('🤝 '+v.ad+' artık yoldaşın. Parayla değil, gönlüyle geldi.');try{toast('🤝 '+v.ad+' yoldaşın oldu');window.__gd71.yaz('y:'+v.ad,'Seninle gelmeyi kendi seçti.',20);}catch(e){}}
var sad=function(z,n,m){var y=bul(z);if(y){y.sad=cl((y.sad==null?90:y.sad)+n,0,100);try{window.__gd71.yaz('y:'+y.ad,m,n);window.__gd71.G().sn['y:'+y.ad]=y.sad;}catch(e){}}};
var moral=function(n){if(S.asker)S.asker.moral=cl((S.asker.moral||0)+n,0,100);};
var K0=function(cins,ek2){return function(){var k=kulu();return Object.assign({ad:adSec(k,cins),kul:k,k:dog(),k2:adSec(k,'e'),k3:adSec(k,'e')},ek2?ek2(k):{});};};

/* ================= 1) ESKİ ASKER: geçitte kardeşini bırakan ================= */
N.ekle('davut',{bas:'ates',sart:function(){return S.gun>=12&&S.asker&&S.asker.sayi>=5;},kur:function(){var v=K0('e')();if(v.kul==='osm')v.ad='Davut';if(v.k2===v.ad||v.k2===v.k3)v.k2=v.kul==='osm'?'İsmail':v.k2;return v;},ipucu:{},
 d:{
 ates:{yer:'yol',davet:'Gece oldu, ateşi yaktınız. Karşısına eski bir asker çöktü, sormadan ellerini ısıtıyor.',kim:'{ad}|Eski asker',tip:'haydut',yas:47,yuru:'Ateşin başına oturuyorsun…',a:{
  bas:['Yüzünde eski bir kesik var, ateşe bakınca daha derin görünüyor.','{ad} derler bana. Sormadan oturdum, kusura bakma. Ateş kimseyi kovmuyor, ondan.',[['Ateş herkesin.','herkes'],['Aç mısın?','ac'],['Bir dahakine sor.','sor']]],
  herkes:['Omuzları indi.','Güzel laf. Bunu söyleyenin yanında uyunur. Sen nerelisin? Yüzünden çıkaramadım, dilinden de.',[['{k} çocuğuyum.','dogu'],['Artık hiçbir yerden.','yok']]],
  ac:['Ekmeği ikiye böldü, büyüğünü sana uzattı. Ekmek seninkiydi.','Artık değilim. Sen nerelisin? Yüzünden çıkaramadım, dilinden de.',[['{k} çocuğuyum.','dogu'],['Artık hiçbir yerden.','yok']]],
  sor:['Kalkar gibi yaptı, kalkmadı.','Haklısın. Sorsaydım “git” derdin ama. Nerelisin sen?',[['{k} çocuğuyum.','dogu'],['Sana ne?','yok']]],
  dogu:['Adını iki kere tekrarladı, tadına bakar gibi.','{k}. Bir kere geçmiştim, kışın. Bir kadın kapıyı açıp çorba verdi, adını sormadım. Belki tanırsın. Neyse, yarın gece ateşi ben yakarım.',0,{git:'ates2'}],
  yok:['Ateşe bir odun atacaktı, atmadı.','O zaman istediğin yerlisin. Bizim köy boş, seni yazarım. Yarın gece ateşi ben yakarım.',0,{git:'ates2',is:function(v){v.koy=1;}}]}},
 ates2:{yer:'yol',bek:5,davet:'{ad} ateşi senden önce yakmış. Yanına ikinci bir kütük koymuş.',kim:'{ad}|Eski asker',tip:'haydut',yas:47,yuru:'Ateşin başına oturuyorsun…',a:{
  bas:['Battaniyesini dizine çekti, yarısını sana itti.','Sözümü tuttum, bak. Bütün gün düşündüm seni. Çocukluğundan bir şey anlat. Büyük bir şey olmasın. Bir koku, bir ses.',[['Yağmurdan sonraki toprak kokusu.','toprak'],['Gece kapıya vuran bir ses.','kapi'],['Boş bir tencerenin sesi.','ten']]],
  toprak:['Burnunu çekti, sanki o koku buradaymış gibi.','Bende de o. Demek toprak her yerde aynı ağlıyor.',[['Sen anlat şimdi.','anlat']]],
  kapi:['Sustu. Sormadı.','Kimdi diye sormuyorum. Söylersen dinlerim. Bak, benim de bir kapım var.',[['Anlat.','anlat']]],
  ten:['Heybesinden bir parça peynir çıkarıp önüne koydu.','Aç büyümüşsün. O yüzden önce adamlarının tabağına bakıyorsun. Gördüm.',[['Sen anlat şimdi.','anlat']]],
  anlat:['Uzun uzun sakalını çekiştirdi.','Kardeşim vardı. {k2}. Bir geçitte geride kaldı. Ben önde koşuyordum, dönmedim. Yirmi yıldır dönüyorum.',[['Anlat, nasıl biriydi?','nasil'],['Dönseydin iki kişi kalırdınız orada.','iki'],['Olan olmuş.','olan']]],
  nasil:['Güldü. İlk kez.','Horlardı! Nasıl horlardı! Bunu yirmi yıldır kimse sormadı. Hep nasıl öldüğünü soruyorlar.',0,{git:'teklif',is:function(v){v.iyi=2;}}],
  iki:['Başını salladı.','Aklım öyle diyor. Aklım gece uyuyor, ben uyumuyorum.',0,{git:'teklif',is:function(v){v.iyi=1;}}],
  olan:['Ateşe baktı. O gece başka bir şey anlatmadı.','Olmuş.',0,{git:'teklif',is:function(v){v.iyi=0;}}]}},
 teklif:{yer:'yol',bek:12,davet:'{ad} bugün ateşten uzak oturuyor. Elinde mühürlü bir kâğıt var, okumuyor, çeviriyor.',kim:'{ad}|Eski asker',tip:'haydut',yas:47,yuru:'Yanına çöküyorsun…',a:{
  bas:['Kâğıdı sana uzattı, sonra geri çekti.','Bir bey iki katı aylık teklif etti bugün. Sıcak yatak, soğuk şarap.',[['Kal. Ateşi kim yakacak?','kal'],['Git o zaman, hakkındır.','git'],['Üç katını veririm.','uc']]],
  kal:['Yüzünü ateşe çevirdi.','Duman kaçtı gözüme. Kalıyorum. ... Bir şey isteyeceğim ama.',[['İste.','iste']]],
  git:['Kâğıdı ateşe attı.','Bir kere de “kal” desen ölür müsün? Gitmiyorum zaten. Bir şey isteyeceğim ama.',[['İste.','iste']]],
  uc:['Kaşları çatıldı.','Ben para konuşmaya gelmedim. Neyse. Kalıyorum, ama bunu unutmam. Bir şey isteyeceğim.',[['İste.','iste']]],
  iste:['Uzun süre konuşmadı, odunlar çatırdadı.','Bir gün ben geride kalırsam... dönme. Kardeşine dönmeyen adam bunu istemeye utanır ama, dönme.',[['Dönerim. Söz.','soz'],['Dönmem. İstediğin buysa.','don'],['Kalmazsın ki geride.','kalmaz']]],
  soz:['Bir şey diyecekti, yutkundu.','Aptal. (Uzun sustu.) {k} aptalı. Sağ ol.',0,{git:'baskin',is:function(v){v.soz=1;}}],
  don:['Seni süzdü, sonra omzuna vurdu.','Dürüstsün. Bunu senden duymak iyi geldi, garip.',0,{git:'baskin'}],
  kalmaz:['Gülümsedi, ama başka birine.','{k2} de öyle derdi.',0,{git:'baskin'}]}},
 baskin:{yer:'yol',bek:10,dogrudan:1,kim:'{k3}|Genç nefer',tip:'delikanli',yas:19,a:{
  bas:['Gece yarısı. Atın herkesten önce kişnedi. Kampın çevresi meşale dolu. Dere yatağından çekiliyorsunuz, sayım yapıldı: {ad} yok. Geçitte, tek başına, yolu tutuyor.','Komutanım! {ad} “gidin” dedi! Bağırdı! Gidiyor muyuz?',[['(Atı geri çevir.) Ben dönüyorum.','don'],['Yolunu seçti. Çekiliyoruz.','cek']]],
  don:['','',0,{kavga:{ad:'Geçitteki baskıncı',hasar:10,can:95,ek:1,w:'yendin',l:'dustun'}}],
  yendin:['{ad} dizinin üstündeydi, hâlâ geçidi tutuyordu. Kolundan çekip atına aldın. At ikinizi birden taşıdı.','({ad}) Dönme demiştim! ... Döndün. Kahrolası, döndün.',0,{nam:15,k:{dovus:10},git:'sag'}],
  dustun:['Düştün, ama düştüğün yer onun yanıydı. Sırt sırta verdiniz. Şafakta meşaleler kendiliğinden çekildi.','({ad}) Kötü dövüştün. Ama geldin. Kötü dövüşüp gelen, iyi dövüşüp gelmeyenden iyidir.',0,{can:-15,nam:8,git:'sag'}],
  cek:['Yürüdünüz. Arkadaki kılıç sesi uzun sürdü. Sonra sürmedi.','Komutanım... battaniyesi bende kalmış. Ne yapayım bunu?',0,{git:'battaniye',is:function(){moral(-12);YD().olen.push({g:S.gun,ad:D().davut.v.ad});}}]}},
 sag:{yer:'yol',bek:3,davet:'{ad} ateşin karşısında, kolu sarılı. Kütüğün yarısını sana ayırmış.',kim:'{ad}|Ateşin öbür yanı',tip:'haydut',yas:47,yuru:'Ateşin başına oturuyorsun…',a:{
  bas:['Sargısını dişiyle düzeltti.','Bu gece ateşi sen yaktın. Kötü yakmışsın. Yirmi yıl sonra ilk defa uyudum, biliyor musun? {k2} rüyama girdi. Horluyordu.',[['Hoş geldin, yoldaş.','hos'],['Kötü yakmadım o ateşi.','kotu']]],
  hos:['Elini uzattı, sağlam olanını.','Artık başka bey aramıyorum. Kılıcım senin, ayrıca battaniyem de.',0,{git:'gecit',is:function(v){kat('davut',v,'dovus','e','haydut',47);}}],
  kotu:['Odunları tek tek yeniden dizdi.','Kötü yaktın. Ben düzelttim. Hep de düzelteceğim, alış.',0,{git:'gecit',is:function(v){kat('davut',v,'dovus','e','haydut',47);}}]}},
 battaniye:{yer:'yol',bek:4,davet:'Ateş yandı. Karşı taraf boş. {k3} elinde katlanmış bir battaniyeyle bekliyor.',kim:'{k3}|Genç nefer',tip:'delikanli',yas:19,yuru:'Ateşin başına oturuyorsun…',a:{
  bas:['Battaniyenin içinden bir kâğıt çıkardı.','Çantasında bulduk. Okuması olan bir ben varım, ben okudum, affedin. “Bana bir şey olursa battaniyemi {k} yolundan gelen o inatçıya verin. Geceleri üşüyor, söylemiyor.”',[['(Battaniyeyi omzuna al.)','al'],['(Kâğıdı ateşe at.)','at']]],
  al:['Duman kokuyordu. O gece kimse ateşi söndürmedi.','(Uzun süre sonra) Komutanım, o geçitten yine geçecek miyiz?',0,{git:'ayni'}],
  at:['Yanmadan önce kâğıdın arkasını gördün. Senin adın değil, {k2} yazıyordu.','(Hiçbir şey demedi. Battaniyeyi kendi omzuna aldı.)',0,{git:'ayni'}]}},
 ayni:{yer:'yol',bek:25,davet:'Aynı geçit, aynı meşaleler. Bu kez arkanızda köylüler de var: çocuklar, arabalar.',kim:'{k3}|Genç nefer',tip:'delikanli',yas:19,yuru:'Geçidin ağzına çıkıyorsun…',a:{
  bas:['Rüzgâr aynı yönden esiyor. Taşlardan birinde hâlâ bir kılıç izi var.','Komutanım... {ad} olsaydı burada dururdu.',[['Ben duruyorum. Siz gidin.','dur'],['Yine çekiliyoruz.','cek']]],
  dur:['Geçidi sabaha kadar tuttun. Güneş doğunca meşaleler sönmüştü, sen ayaktaydın.','Döndük komutanım! On kişiyiz! Emir dinlemedik, affedin!',0,{nam:30,can:-15,git:'son',is:function(){moral(18);}}],
  cek:['Kimse bir şey demedi. Bir çocuk arabadan sana baktı, sonra annesinin eteğine saklandı.','(Miğferini çıkardı, geçide doğru başını eğdi.)',0,{nam:-10,git:'son',is:function(){moral(-10);}}]}},
 gecit:{yer:'yol',bek:70,davet:'{ad} haritayı ters tutuyor. “Şu geçit, iki gün yolun dışında. Bir uğrasak?”',kim:'{ad}|Yoldaşın',tip:'haydut',yas:48,yuru:'Yokuşu çıkıyorsunuz…',a:{
  bas:['Yolun kenarında, taşla çevrilmiş küçük bir yer. Kimse bakmamış, yine de ot bürümemiş.','Yirmi yıl yolumu buradan çevirdim. Sen o gece geri dönünce “demek dönülüyormuş” dedim. Tek başıma gelemezdim ama.',[['İkinizi yalnız bırakayım.','yalniz'],['Bana tanıt onu.','tanit']]],
  yalniz:['Bir saat sonra indi. Gözü kızarmış, yüzü gençleşmişti.','Horluyordu. Şaka. Anlattım seni ona. Bir şey dedi. Ne dedi, onu söylemem.',0,{git:'son',is:function(){sad('davut',10,'Kardeşinin mezarına birlikte gittiniz.');moral(6);}}],
  tanit:['Şapkasını çıkardı, öksürdü, düğüne gelmiş gibi durdu.','{k2}, bu {ben}. Ben kaçtım, bu döndü. Beğenirsin. {ben}, bu {k2}. Çok horlar, dikkat et.',0,{git:'son',nam:4,is:function(){sad('davut',12,'Onu kardeşiyle tanıştırdı.');moral(8);}}]}}
 }});

/* ================= 2) HEKİM KADIN: asker iyileştirmeyen ================= */
N.ekle('hekim72',{bas:'tas',sart:function(){return S.gun>=20;},kur:function(){var v=K0('k')();v.c=S.sehir;return v;},ipucu:{karar:['{ev} pazarına uğra, hekim kadın orada','{ad} cevabını düşünüyordu.']},
 d:{
 tas:{yer:'pazar',davet:'Çeşmenin başında kalabalık var. Ortada yalnız bir kadın, eteğinde kurutulmuş otlar, birinin elinde taş.',kim:'{ad}|Otacı',tip:'kiz',res:RES.hekim72,yas:31,a:{
  bas:['Taşı tutan adam bağırıyor: “Çocuk öldü! Bu dokundu, öldü!” Kadın kaçmıyor, otlarını topluyor.','Çocuk üç gün önce ölmüştü. Beni üç gün sonra çağırdılar. Ben ölüye bakmam, ama annesi “bak” dedi, baktım. Taşı at da bitsin, işim var.',[['(Önüne geç.) Taşı bana at.','ge'],['Kalabalığa konuş: “Üç gün sonra gelen nasıl öldürür?”','kon',0,function(){return ((S.beceri||{}).hitabet||0)>=50;}],['Taşı kaça satarsın? (20 akçe)','sat','20'],['(Yoluna devam et.)','git']]],
  ge:['Taş omzuna geldi. Kalabalık bir an nefes almadı. İkinci taşı kimse almadı eline.','Aptalsın. Omzunu ver, morarmadan bakayım. ... Aptalsın dedim, git demedim.',0,{can:-6,nam:6,git:'gece',is:function(v){v.iyi=2;}}],
  kon:['Yaşlı bir kadın “doğru söylüyor” dedi. Sonra bir başkası. Taş yere düştü.','Laf taştan iyi iş gördü. Az görürüm bunu. Bir borcum oldu, sevmem borcu.',0,{k:{hitabet:8},nam:6,git:'gece',is:function(v){v.iyi=2;}}],
  sat:['Adam şaşırdı, parayı aldı, elinde taşla kalakaldı. Birileri güldü, kalabalık gülünce dağılır.','Yirmi akçeye bir taş aldın. Ömrümde gördüğüm en saçma, en işe yarar alışveriş.',0,{para:-20,git:'gece',is:function(v){v.iyi=1;}}],
  git:['Arkandan bir taş sesi duydun. Sonra bir tane daha. Bağıran olmadı.','(Otları toplamaya devam etti.)',0,{git:'son'}]}},
 gece:{yer:'yol',bek:4,davet:'Yolun kenarında devrilmiş bir kervan, inleyenler var. Otacı kadın dizlerinin üstünde, kolları dirseğe kadar kan.',kim:'{ad}|Otacı',tip:'kiz',res:RES.hekim72,yas:31,yuru:'Koşuyorsun…',a:{
  bas:['Başını kaldırmadan konuştu.','Omzu taşlı, sen misin? Dur orada bakma, el lazım. Şu adamın bacağını tut. Bağıracak. Sen bağırma.',[['(Bacağı tut.)','tut'],['Ne yapacağımı söyle, tek tek.','soyle'],['Askerlerimi çağırayım.','asker']]],
  tut:['Adam bağırdı. Tuttun. Kemik yerine oturunca çıkan sesi ömrünce unutmayacaksın.','Titremiyorsun. Titreyen el gördüm, titremeyen gördüm, titreyip bırakmayanı az gördüm. Sıradaki.',[['(Sabaha kadar çalış.)','sabah']]],
  soyle:['Kısa kısa söyledi: su, bez, bas, bırakma. Sen de öyle yaptın.','Soran insanı severim. Sormadan bilen çok adam gömdüm. Sıradaki.',[['(Sabaha kadar çalış.)','sabah']]],
  asker:['İlk kez başını kaldırdı, yüzü değişmişti.','Asker mi? Sen asker misin? ... Ver şu bezi. Sonra konuşuruz onu.',[['(Bezi ver, sabaha kadar çalış.)','sabah']]],
  sabah:['On bir kişiydi, dokuzu yaşıyor. Güneş doğarken aynı kovada el yıkadınız, su pembeleşti.','Ben asker iyileştirmem. Ağabeyim askerdi. İyileştirdim, geri gitti. Yine iyileştirdim, yine gitti. Üçüncüsünde getiren olmadı.',[['Bana iyi bir hekim lazım. Ama anlıyorum.','anla'],['İyileştirmesen o da ölür, başkası da.','baska']]],
  anla:['Bir süre yüzüne baktı.','“Ama anlıyorum” dedin. Herkes “ama” deyip devam eder, sen orada durdun. {ev} pazarındayım. Düşüneceğim.',0,{k:{hekimlik:15},nam:8,git:'karar',is:function(v){v.iyi+=2;}}],
  baska:['Bezleri sıktı, gereğinden uzun.','Doğru. Doğru olduğunu ben de biliyorum. Bu yüzden kızıyorum. {ev} pazarındayım, gelirsen gelirsin.',0,{k:{hekimlik:15},nam:8,git:'karar',is:function(v){v.iyi+=1;}}]}},
 karar:{yer:'pazar',c:1,bek:4,davet:'{ad} tezgâhını topluyor. Bir sandık hazırlamış, kapağı açık, içine bir türlü son şeyi koyamıyor.',kim:'{ad}|Otacı',tip:'kiz',res:RES.hekim72,yas:31,a:{
  bas:['Sandığı ayağıyla sana itti.','Gelirim. Üç şartım var. Bir: çadırıma emir giremez. İki: düşmanı da sararım. Üç: biri “geri gönder, savaşsın” derse önce bana sorarsın.',[['Üçü de kabul.','kabul'],['Düşmanı da mı?','dus'],['Emir her yere girer.','emir']]],
  dus:['Gözünü kırpmadı.','Kan kırmızı. Karşı tarafınki de. Baktım, birkaç kere baktım, emin olmak için.',[['Kabul.','kabul'],['Askerlerim bunu anlamaz.','emir']]],
  emir:['Sandığın kapağını kapattı.','O zaman ben buradayım, sen orada. Yaralanırsan gel. Sana bakarım. Yalnız sana.',0,{git:'son',can:20}],
  kabul:['Sandığa son şeyi koydu: küçük, paslı bir asker tokası.','Ağabeyimin. Yük değil, terazi. Bir tarafa bunu koyuyorum, öteki tarafa sizi. Hadi, yolda kaç yaralı var?',0,{git:'cadir',is:function(v){kat('hekim72',v,'hekimlik','k','kiz',31);}}]}},
 cadir:{yer:'yol',bek:45,davet:'Hekim çadırının önünde askerler toplanmış, sesler yükseliyor. İçeride bir düşman yaralısı var.',kim:'{ad}|Hekimin',tip:'kiz',res:RES.hekim72,yas:31,yuru:'Çadırın önüne varıyorsun…',a:{
  bas:['{ad} girişte duruyor, elinde iğne iplik. Bir asker bağırıyor: “Kardeşimi bu vurdu!”','Şartı hatırlıyor musun? İki numara. Ben hatırlatmayayım, sen söyle onlara.',[['“Bu çadırda düşman yok. Yaralı var.”','soyle'],['(Askere dön.) Kardeşin nerede? Yanına götür beni.','kardes'],['Bu seferlik dışarı çıkarın.','cik']]],
  soyle:['Kimse alkışlamadı. Ama biri kılıcını kınına soktu, sonra ötekiler. Bağıran asker en son gitti.','İyi. Güzel söyledin. Şimdi çekil ışığımdan.',0,{nam:12,git:'toka',is:function(){sad('hekim72',10,'Çadırına verdiğin sözü herkesin önünde tuttun.');}}],
  kardes:['Kardeşi iki çadır ötedeydi, yaşıyordu. İki yaralı ertesi gün yan yana yattı. Üçüncü gün birbirlerine su uzattılar.','Bunu ben düşünmemiştim. (İğneye iplik geçirmeye çalıştı, geçiremedi.) Gözüm sulandı. Soğan. Soğan doğruyorlar bir yerde.',0,{nam:15,git:'toka',is:function(){sad('hekim72',14,'İki yaralıyı yan yana yatırdın.');moral(6);}}],
  cik:['Adamı çıkardılar. {ad} arkasından gitti, yağmurun altında, açıkta dikti yarasını.','(Dönünce) Bir söz kırıldı. Ben de diktim onu, ama izi kalır.',0,{git:'toka',is:function(){sad('hekim72',-25,'Düşman yaralısını dışarı attırdın.');}}]}},
 toka:{yer:'yol',bek:120,davet:'{ad} ateşin başında yalnız. Avcunda o paslı toka var, bu sefer bakmıyor, tartıyor.',kim:'{ad}|Hekimin',tip:'kiz',res:RES.hekim72,yas:32,yuru:'Yanına oturuyorsun…',a:{
  bas:['Defterini açtı, çizgiler var, yüzlerce.','Saydım. Seninle geldiğimden beri iki yüz on yedi kişi. Yüz doksan biri yürüdü. Ağabeyim bir kişiydi. Tuhaf, terazi hâlâ dengede değil.',[['Hiç olmayacak belki.','hic'],['Tokayı bana ver, bir gün de ben taşıyayım.','ver']]],
  hic:['Defteri kapattı.','Evet. Bunu yüksek sesle ilk sen söyledin. Yarın iki yüz on sekizinciye bakarım.',0,{k:{hekimlik:12},git:'son',is:function(){sad('hekim72',6,'Terazinin dengelenmeyeceğini birlikte kabul ettiniz.');}}],
  ver:['Tokayı avcuna bıraktı, parmaklarını kapattı.','Ağır değil mi? ... Bir gün. Yarın geri isterim. Yarın değil. Öbür gün.',0,{k:{hekimlik:12},can:10,git:'son',is:function(){sad('hekim72',12,'Ağabeyinin tokasını bir gün sen taşıdın.');}}]}}
 }});

/* ================= 3) SAATÇİ: top döküp pişman olan ================= */
N.ekle('saatci',{bas:'saat',sart:function(){return S.gun>=30;},kur:function(){var v=K0('e')();v.c=S.sehir;v.c2=N.komsu(S.sehir);return v;},ipucu:{parca:['{ev} hanına uğra, saatçi parça bekliyor','Bir yay, bir de ince pirinç tel.'],bey:['{s2} hanında saatçiyi bul','Beyin adamları onu götürmüş.']},
 d:{
 saat:{yer:'han',davet:'Köşedeki ihtiyar hanın tek saatini sökmüş, parçalarını masaya dizmiş. Hancı başında bağırıyor.',kim:'{ad}|Saatçi',tip:'tuccar',res:RES.saatci,yas:63,a:{
  bas:['Hancı: “Çalışıyordu bu saat!” İhtiyar kulağını bir çarka dayamış, dinliyor.','Çalışıyordu, evet. Yanlış çalışıyordu. Yanlış çalışan saat duran saatten tehlikelidir, insan inanıyor. Şu yayı tutar mısın? Kaçarsa kedi yer.',[['(Yayı tut.)','tut'],['Hancı seni öldürecek.','old'],['Kaça onarırsın benimkini?','kac']]],
  tut:['Yay elinde kıvrıldı, canlı gibi. İhtiyar saati üç dakikada topladı. İlk kez doğru vurdu.','Bırakmadın. Sabırlı parmak. Ben sana bir şey göstereyim, kimseye göstermiyorum.',[['Göster.','kus']]],
  old:['Başını kaldırıp hancıya baktı, onu ilk kez görmüş gibi.','Öldürürse saat yarım kalır, akıllı adam yapmaz bunu. Sen akıllı mısın? Gel, bir şey göstereceğim.',[['Göster.','kus']]],
  kac:['Bileğine, sonra yüzüne baktı.','Senin saatin yok. Olmayan şeyi soran insan ya hırsızdır ya meraklı. Gel, merakına bir şey vereyim.',[['Göster.','kus']]],
  kus:['Heybesinden tahtadan bir kuş çıkardı. Kanadının içi yüzlerce ince çubuk. Kurdu, kuş kanadını bir kere açtı, durdu.','Uçmuyor. On dört yıldır uçmuyor. Bir yay, bir de pirinç tel lazım. Doksan akçe. Bende doksan akçe yok, sende on dört yıl yok. Takas?',[['Al, doksan akçe.','ver','90'],['Bulurum parçaları.','bul'],['Uçup ne yapacak?','ne']]],
  ne:['Kuşu göğsüne bastırdı.','Hiçbir şey. İşe yaramayacak. Hayatımda işe yarayan çok şey yaptım, onlardan kaçıyorum.',[['Al, doksan akçe.','ver','90'],['Bulurum parçaları.','bul']]],
  ver:['Parayı saymadı, hangi cebine koyacağını bilemedi.','Buradayım. Yani... burada olurum. Gel, uçarken gör.',0,{para:-90,git:'parca',is:function(v){v.iyi=2;}}],
  bul:['Bir kâğıda ince ince çizdi, ölçüleriyle.','Kimse “bulurum” demedi. “Neden” dediler. Buradayım.',0,{git:'parca',is:function(v){v.iyi=1;}}]}},
 parca:{yer:'han',c:1,bek:6,davet:'Saatçinin masası boş. Üstünde tahta kuş duruyor, kanadı kırılmış.',kim:'Hancı|Sesi titriyor',tip:'hanci',yas:55,a:{
  bas:['Hancı kuşu iki eliyle tutuyor, bağıran adam o değilmiş gibi.','Beyin adamları geldi, {y2} götürdüler. Meğer bu ihtiyar yirmi yıl top dökmüş. En büyüğünü. “Geri gel, bir tane daha dök” diyorlarmış. Kuşu atıyordular, ben kaptım.',[['Ver kuşu bana.','al'],['Top dökmeyi bilen adam mı?','top']]],
  top:['Hancı başını eğdi.','Ağlıyordu götürürken. “Ben onların sesini duyuyorum geceleri” diyordu. Saat sesi sanmıştım ben.',[['Ver kuşu bana.','al']]],
  al:['Kuş hafifti. Parmağın kanadına değince içinde bir şey tıkırdadı, hâlâ çalışıyor.','{s2}. Handa tutuyorlarmış, dökümhane hazırlanana kadar. Saatim doğru çalışıyor, söyle ona.',0,{git:'bey'}]}},
 bey:{yer:'han',cx2:1,bek:0,davet:'Handa iki silahlı adam bir kapıyı bekliyor. İçeriden tık, tık, tık diye bir ses geliyor.',kim:'Muhafız başı|Kapıda',tip:'haydut',yas:38,a:{
  bas:['Elini göğsüne koydu, seni durdurdu.','İhtiyar misafirimiz. Yemek yemiyor, uyumuyor, kaşıkla duvara vuruyor. Ne istiyorsun?',[['⚔ Onu almaya geldim.','kavga'],['Beyinize iki yüz akçe. O adamdan artık top çıkmaz, bakın eline. (200 akçe)','ode','200'],['Yemek yemiyor mu? Ben yediririm. Bir saat ver bana.','saat',0,function(){return ((S.beceri||{}).hitabet||0)>=70||((S.beceri||{}).zanaat||0)>=60;}]]],
  kavga:['','',0,{kavga:{ad:'Muhafız başı',hasar:12,can:110,ek:1,w:'girdin',l:'atildin'}}],
  atildin:['Kapı önüne attılar. Ama gürültüye saatçi pencereden inmiş. Dizleri titreyerek yanına çöktü.','Kaburga mı? Dur, dinleyeyim. (Kulağını dayadı.) İyi, düzgün vuruyor. Kalk, kalk, gidiyoruz!',[['Kuşun bende.','kus']],{can:-12}],
  girdin:['İçeride ihtiyar elinde kaşıkla kalakaldı.','Sen mi geldin? Yay için mi? Paranı harcadım, yani harcayamadım, aldılar.',[['Kuşun bende.','kus']],{nam:8}],
  ode:['Muhafız başı keseyi tarttı, sonra kapıyı aralık bıraktı.','“Pencereden kaçmış” derim. Bu yaşta. İnanırlar, çünkü utanırlar.',[['(İçeri gir.) Kuşun bende.','kus']],{para:-200}],
  saat:['Bir saat sonra ikiniz de kapıdan yürüyerek çıktınız. Muhafız, ona onardığın kilide bakıyordu. Açılmıyordu artık.','Hah! İçeriden kilitledim! On yıl açamazlar!',[['Kuşun bende.','kus']],{k:{zanaat:10}}],
  kus:['Kırık kanada baktı. Sonra senin ona nasıl sardığına: bir bez, iki düğüm.','Ben büyük topu döktüm. Ad koydular ona. İlk atışta bir mahalle gitti. Bir mahalle, sesten önce. O günden beri işe yaramayan şeyler yapıyorum. ... Sen ne yapıyorsun, duvar mı yıkıyorsun, insan mı?',[['Duvar. İçindekiler teslim olsun diye.','duvar'],['Bazen ikisini de. Yalan söylemem.','ikisi']]],
  duvar:['Uzun düşündü.','Boş duvar. Yalnız boş olanı. Önce haber veririz, sonra yıkarız. Buna aletim yeter. Gelirim, ama bir kural: ilk atış havaya.',0,{git:'ucus',is:function(v){kat('saatci',v,'muhendis','e','tuccar',63);}}],
  ikisi:['Gözlüğünü sildi, taktı, yine sildi.','Yalan söylesen gelmezdim. Yanında biri olsun, “şimdi değil” diyecek biri. Ben derim onu. İlk atış da hep havaya.',0,{git:'ucus',is:function(v){kat('saatci',v,'muhendis','e','tuccar',63);}}]}},
 ucus:{yer:'yol',bek:60,davet:'{ad} tepeye çıkmış, rüzgâra parmağını tutuyor. Elinde tahta kuş var, kanadı yeni.',kim:'{ad}|Ustan',tip:'tuccar',res:RES.saatci,yas:64,yuru:'Tepeye tırmanıyorsun…',a:{
  bas:['Askerlerin yarısı aşağıda toplanmış, bahse girmişler.','On beş yıl oldu. Uçmazsa ağlamam, haberin olsun. Uçarsa ağlarım. Sen kur, sen bırak. Benim elim top gördü.',[['(Kur ve bırak.)','bir'],['Birlikte tutalım.','iki']]],
  bir:['Kuş düştü. Bir nefes boyu düştü. Sonra rüzgârı buldu, kanadını iki kere vurdu ve tepenin üstünden geçti.','GİDİYOR! Nereye gidiyor? Bilmiyorum! Ben yaptım, bilmiyorum!',0,{nam:10,git:'son',is:function(){sad('saatci',12,'Kuşunu sen uçurdun.');moral(12);}}],
  iki:['Dört el bir kuşu tuttu. Bıraktığınızda kimin önce bıraktığını ikiniz de bilemediniz. Kuş biliyordu, gitti.','Bak, hiçbir işe yaramıyor! Şuna bak! Herkes yukarı bakıyor! Kimse kimseye bakmıyor!',0,{nam:10,git:'son',is:function(){sad('saatci',15,'Kuşu birlikte uçurdunuz.');moral(14);}}]}}
 }});

/* ================= 4) AĞAÇTAKİ KIZ: adı olmayan izci ================= */
N.ekle('izci72',{bas:'ekmek',sart:function(){return S.gun>=18;},kur:function(){var v=K0('k')();v.a1='Yankı';v.a2='Kiraz';v.gercek=v.ad;v.ad='Ağaçtaki kız';return v;},ipucu:{},
 d:{
 ekmek:{yer:'yol',davet:'Üç gecedir heybenden ekmek eksiliyor. Yerine her sabah bir şey bırakılmış: tüy, düzgün bir taş, bir kuş yumurtası.',kim:'Karanlık|Kamp yeri',yz:'kiz',tip:'kiz',res:RES.izci72,yas:19,hay:'mektup',yuru:'Heybenin başına çöküyorsun…',a:{
  bas:['Bu sabahki bir dal parçası. Üstünde bıçakla çizilmiş üç çizgi, yanında bir ok işareti.','(Ok yolun sağını gösteriyor. Soldan gidecektiniz.)',[['Sağdan gidelim.','sag'],['Soldan. Hırsızın yoluna mı uyacağım?','sol'],['(Heybeye iki ekmek koy, birinin üstüne bal sür.)','bal']]],
  sag:['Akşama doğru sol yoldan gelen bir çoban köprünün çöktüğünü söyledi, iki araba dereye uçmuş.','(O gece heybeden ekmek alınmadı. Yanına bir tüy daha konmuştu.)',0,{git:'agac',is:function(v){v.iyi=2;}}],
  sol:['Köprü çökmüştü. Bir gün geri yürüdünüz, atlardan biri topalladı.','(Dönüşte aynı yerde bir ok daha vardı. Bu sefer çok büyük çizilmiş, sinirli sinirli.)',0,{git:'agac',is:function(v){v.iyi=0;}}],
  bal:['Sabah ballı ekmek yoktu. Balsız olan duruyordu, köşesinden ısırılmış, geri konmuş.','(Yanında bir ok: sağdan. Sağdan gittiniz. Sol yolda köprü çökmüş.)',0,{git:'agac',is:function(v){v.iyi=3;}}]}},
 agac:{yer:'yol',bek:4,davet:'Uyumadın bu gece. Heybeye doğru uzanan el bir çocuk eli değil, ama çok ince. Sonra ağaçta bir hışırtı.',kim:'Ağaçtaki kız|Yukarıda, dalda',yz:'kiz',tip:'kiz',res:RES.izci72,yas:19,yuru:'Ağacın altına yürüyorsun…',a:{
  bas:['Yapraklardan iki göz. Bir bacağı sallanıyor, kaçmaya hazır olan öteki.','Hırsızlık değil o. Değiş tokuş. Taş güzeldi. Yumurta daha güzeldi, sen kırdın onu.',[['Haklısın. Yumurta için özür dilerim.','ozur'],['Aşağı in, konuşalım.','in'],['Yolu neden gösterdin?','yol']]],
  ozur:['Bacak sallanmayı bıraktı.','... Kimse yumurtadan özür dilemez. Tuhafsın sen. Yolu da ondan gösterdim, atına kızmıyorsun.',[['Adın ne?','ad']]],
  in:['Bir dal yukarı çıktı.','İnince tutuyorlar. Yukarıdan konuşulur. Yukarıdan herkes küçük, kimse korkunç değil.',[['Adın ne?','ad'],['O zaman ben çıkayım.','cik']]],
  cik:['Üçüncü dalda ayağın kaydı, asılı kaldın. Yukarıdan bir kahkaha geldi, yıllardır kullanılmamış bir kahkaha.','Sağ ayak! Sağ! O sol! ... Dur, kımıldama. (Bir el bileğini yakaladı, sandığından güçlü.)',[['Adın ne?','ad']],{is:function(v){v.iyi+=2;}}],
  yol:['Omzunu silkti, yaprak döküldü.','Köprü ağlıyordu iki gündür. Ben duyarım. Siz duymuyorsunuz, konuşuyorsunuz çünkü.',[['Adın ne?','ad']]],
  ad:['Uzun bir sessizlik. Bir baykuş cevap verdi, o vermedi.','Bana “gel buraya” derlerdi. “Defol” derlerdi. İkisi de ad değil galiba. Adım yok. Lazım olmadı.',[['Bir gün lazım olursa birlikte bakarız.','bir'],['Sana bir ad vereyim.','ver']]],
  bir:['Dal bir an ağırlığından kurtuldu, geri yaylandı. Gitmişti. Yukarıdan sesi geldi.','Yarın soldan! Sağda arı var!',0,{git:'uyari',is:function(v){v.iyi+=1;}}],
  ver:['Kaşlarını çattı, burnunu kırıştırdı.','Köpeğe verilir gibi mi? Yok. Beklesin o. Yarın soldan git, sağda arı var!',0,{git:'uyari'}]}},
 uyari:{yer:'yol',bek:7,dogrudan:1,kim:'Ağaçtaki kız|Yolun ortasında',yz:'kiz',tip:'kiz',res:RES.izci72,yas:19,a:{
  bas:['İlk kez yerde, ayakta. Yolun tam ortasında, kollarını açmış. Sandığından küçük, dizleri titriyor.','Durun! İleride on iki kişi var, kayaların arkasında. Tanıyorum onları. Ben onların “gel buraya”sıydım. Ben bulurdum yolcuları, onlar... sonrasını yapardı.',[['Bunu bana niye söylüyorsun?','niye'],['Kaç yolcu buldun onlara?','kac'],['Arkama geç.','ark']]],
  niye:['Ayağıyla toprağa bir şey çizdi, sildi.','Balı seven biri kötü şey bulmak istemez artık. O kadar işte.',[['Arkama geç.','ark']]],
  kac:['Yüzü bembeyaz oldu, ama kaçmadı.','On dokuz. Sayıyorum her gece. Sen yirmi olacaktın. Yirmi olma diye yola çıktım.',[['Arkama geç.','ark']],{is:function(v){v.dogru=1;}}],
  ark:['Kayaların arkasından biri çıktı, elinde bir ip var, ucu ilmekli.','(Reis) Gel buraya! ... Kime diyorum? Bak yolcu, o bizim. Köpeğimizi ver, geç git.',[['⚔ Burada köpek görmüyorum.','kavga'],['Kendisi söylesin. Kiminsin sen?','kim'],['Al, senin olsun.','sat']]],
  kim:['Bir adım öne çıktı. Bir adım daha. Reisin elindeki ipe baktı.','KİMSENİN! ... Duydun mu? Söyledim! Bağırdım!',[['⚔ (Yanında dur.) Duydu.','kavga']],{is:function(v){v.iyi+=2;}}],
  sat:['Ses çıkarmadı. İpin yanına kendi yürüdü. Heybende bir tüy kalmıştı, rüzgâr onu da aldı.','(Reis güldü. Yol açıldı.)',0,{git:'son'}],
  kavga:['','',0,{kavga:{ad:'Çete reisi',hasar:11,can:100,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['Reis ipini bırakıp kaçtı. Kız ipi aldı, uzun uzun baktı, sonra bir ağaca bağladı, düğüm bile atmadan.','Kuşlar yuva yapar buna. ... Şimdi ne oluyor? Ben hiç “şimdi”ye kadar gelmemiştim.',0,{nam:12,git:'isim'}],
  yenildin:['Dizinin üstüne düştün. Reis ipi kaldırdı, o anda kafasına bir taş geldi, sonra bir tane daha. Hepsi tam isabet.','Yukarıdan herkes küçük! Dedim ben! (Ağaçtan indi, sana elini uzattı.) Kalk. Kalk, şimdi ne oluyor?',0,{can:-10,git:'isim'}]}},
 isim:{yer:'yol',bek:2,davet:'Kız üç gündür kampın dışında, tam ateşin ışığının bittiği yerde uyuyor. Bu gece bir adım içeride.',kim:'Ağaçtaki kız|Işığın kenarında',yz:'kiz',tip:'kiz',res:RES.izci72,yas:19,yuru:'Yanına bir battaniye götürüyorsun…',a:{
  bas:['Battaniyeye baktı, sana baktı, altına bir şey saklanmış mı diye kaldırıp baktı.','Aşçı “kızım” dedi bana. Ad mı o? Değilmiş, herkese diyormuş. Ben bir tane istiyorum. Birlikte bakarız demiştin. Ya da diyecektin.',[['Sesin ormandan geri dönüyor. {a1}.','a1'],['Balı sevdin, çiçeği de seversin. {a2}.','a2'],['Kendin seç. Bağır, hangisi güzel dönerse o.','bagir']]],
  a1:['Ağzında çevirdi. Ormana döndü, bağırdı. Orman geri verdi.','YANKI! ... Bak, orman da biliyor. Kaldım ben. Önden giderim, yolu dinlerim. Yirmi de olmaz artık.',0,{git:'ondokuz',is:function(v){v.ad=v.a1;kat('izci72',v,'izsurme','k','kiz',19);}}],
  a2:['Yüzü kızardı, battaniyeyi burnuna kadar çekti.','Kiraz. Kiraz. Yenen bir şey. ... Olur. Kimse kirazı dövmez. Kaldım ben. Önden giderim, yolu dinlerim.',0,{git:'ondokuz',is:function(v){v.ad=v.a2;kat('izci72',v,'izsurme','k','kiz',19);}}],
  bagir:['Kırk tane bağırdı. Kamp uyandı, kimse kızmadı, iki asker de öneri verdi. En sonunda fısıldadığını seçti.','{gercek}. Bu yavaş döndü. Diğerleri kaçıp gitti, bu geri geldi. Ben buyum. Önden giderim, yolu dinlerim.',0,{git:'ondokuz',is:function(v){v.ad=v.gercek;v.iyi+=2;kat('izci72',v,'izsurme','k','kiz',19);}}]}},
 ondokuz:{yer:'yol',bek:75,davet:'{ad} yolun kenarında durdu, ilerlemiyor. Önünde eski bir çukur var, içinde yapraklar.',kim:'{ad}|İzcin',yz:'kiz',tip:'kiz',res:RES.izci72,yas:20,yuru:'Yanına yürüyorsun…',a:{
  bas:['Cebinden on dokuz tüy çıkardı. Aylardır topluyormuş.','Burası yedincisi. Yaşlı bir adamdı, bana elma vermişti önce. Hepsinin yerini biliyorum. Hepsine bir tüy bırakmak istiyorum. Yolumuz uzar. Kızar mısın?',[['Hepsine gideriz.','git'],['Ben de bir tane bırakayım mı?','ben']]],
  git:['On iki gün sürdü. Askerler sormadı, ikinci günden sonra tüy bulanlar getirmeye başladı.','On dokuz. Saymam bitti. Bu gece uyursam uyandırma, olur mu?',0,{nam:8,git:'son',is:function(){sad('izci72',14,'On dokuz yolcunun hepsine birlikte gittiniz.');moral(6);}}],
  ben:['En sağlam tüyü seçip sana verdi.','Sen yirmiydin. Bunu sakla. Bırakma, sakla. Yaşayanınki o.',0,{nam:8,git:'son',is:function(){sad('izci72',16,'Yirminci tüy sende.');YD().tuy=1;moral(6);}}]}}
 }});

/* ================= GERİDE KALAN ve YAS ================= */
var ESY={davut:['Battaniyesi','Duman kokuyor hâlâ. Yanmamış bir odun sarılmış içine.'],hekim72:['Ağabeyinin tokası','Defterin son sayfasında bir çizgi daha var, bu sefer kendisi için çekmiş.'],saatci:['Küçük bir yay','Kurunca bir kere tık ediyor, sonra bekliyor.'],izci72:['Bir avuç tüy','Biri çok yeni. Üstünde senin atının kılı var.']};
var SES={davut:'“Dönmesin” dedi beylere. İki kere söyledi.',hekim72:'Onların yaralılarını sarıyormuş orada da.',saatci:'Zindanın kilidini söküp yeniden takmış, açık bırakmamış, ayıp olur diye.',izci72:'Kimseye adını söylememiş. “O bilir” demiş.'};
var kisiY=function(y,ruh){return {ad:y.ad,kim:'Yoldaşın',p:Object.assign({},y.p,{ruh:ruh||'notr',duz:1})};};
H5.ekle({id:'y_geride',essiz:1,zincir:1,sahne:'cadir',baslik:'Geride kalan',sart:function(){return !!YD().ger;},
 kur:function(){var y=YD().ger.y;return {ad:'Kaçıp gelen nefer',kim:'Omzu sarılı',p:{tip:'delikanli',yas:22,kul:kulu(),seed:'ger'+y.ad,ruh:'korkmus',duz:1},anlat:'Sayımı üç kere yaptınız. Üçünde de bir eksik çıktı.',soz:ek(y.ad,'yi')+' aldılar. Geri çekilirken arkayı o tuttu. Yaşıyor. '+SES[y.ozel],
  sec:[['🗡 Gece tek başıma girerim.','tek'],['💰 Fidyesi neyse yollayın (300 akçe)','fid',S.para<300?'300 akçe gerek':''],['⚔ Yirmi asker al, geri getir.','ask',orduSay()<25?'en az 25 asker gerek':''],['Yapacak bir şey yok.','bir']]};},
 sec:function(k,v){var q=YD().ger,y=q.y;
  if(k==='tek')return {kavga:{ad:'Zindan nöbetçisi',hasar:11,can:100,ek:1,sonra:'yd72',v:{}}};
  if(k==='bir')return kaybet(y,'(Nefer selam vermeyi unuttu, çıktı.)');
  if(k==='fid')S.para-=300;else{var n=20;Object.keys(S.ordu).sort().forEach(function(t){var a=Math.min(n,S.ordu[t]);S.ordu[t]-=a;n-=a;});orduSay();askerEkle(Object.keys(ASKERLER)[0],12);}
  return don(y,k==='fid'?'Kese gitti, üç gün sonra o geldi. Yürüyerek.':'Yirmi kişi gitti, on iki asker ve bir yoldaş döndü.');}});
function don(y,an){YD().ger=null;var zz=N.D()[y.ozel];if(zz)zz.er=0;y.sad=100;S.yoldas.push(y);try{window.__gd71.yaz('y:'+y.ad,'Geride kaldı, onu bırakmadın.',15);window.__gd71.G().sn['y:'+y.ad]=100;}catch(e){}moral(10);gunlukYaz('🤝 '+y.ad+' geri döndü.');
  var L={davut:'Dönme demiştim. ... Kaç kere diyeceğim ben bunu sana? Ateş nerede, ben yakayım.',hekim72:'Üç dikiş atacaktım daha, yarıda aldınız beni. Kim yaralı? Sen yaralısın. Otur.',saatci:'Oradaki saat dört dakika geri kalıyordu. Söyledim, dinlemediler. Kaybedecekler.',izci72:'(Bir ağacın tepesinden) Geleceğini duydum! İki gün önceden! Ayak sesinden!'};return Object.assign(kisiY(y,'mutlu'),{anlat:an,soz:L[y.ozel]||'Döndün.',chg:[['🤝 '+y.ad+' yanında',true],['🙂 Moral +10',true]]});}
function kaybet(y,soz){YD().ger=null;var zz=N.D()[y.ozel];if(zz)zz.d='son';/* ölenin hikâyesi biter */YD().olen.push({ad:y.ad,z:y.ozel,g:S.gun});moral(-15);gunlukYaz('🕯 '+y.ad+' geri dönmedi.');H5.H().kuy.push({id:'y_yas',gun:S.gun+6,v:{ad:y.ad,z:y.ozel,p:y.p}});return {anlat:'O gece kamp ateşi yakılmadı. Kimse emretmemişti.',soz:soz,chg:[['🕯 '+y.ad+' öldü',false],['🙂 Moral −15',false]]};}
H5.ekle({id:'y_yas',essiz:1,zincir:1,sahne:'cadir',baslik:'Yas',sart:function(v){return !!ESY[v.z];},
 kur:function(v){return {ad:v.ad,kim:'Artık yok',p:Object.assign({},v.p,{duz:1}),anlat:'Çantasını açan olmadı, senin açmanı beklediler. İçinden çıkan: '+ESY[v.z][0].toLocaleLowerCase('tr')+'. '+ESY[v.z][1],soz:'(Ses yok. Bir an var sandın.)',sec:[['(Yanına al.)','al'],['(Onunla göm.)','gom'],['(Askerlere onu anlat.)','anlat']]};},
 sec:function(k,v){var m={al:['Yük olmadı. Yürürken arada elin gidiyor, orada mı diye.','(Orada.)'],gom:['Taşı büyük değildi. Geçen her asker bir küçük taş daha koydu, ertesi gün büyümüştü.','(Rüzgâr. Yalnız rüzgâr.)'],anlat:['İlk gülünç bir şey anlattın. Sonra biri başka bir şey anlattı. Gece yarısına kadar güldünüz, sonra gülmediniz.','(Ateşin öbür yanı boştu. Kimse oraya oturmadı.)']}[k];if(k==='anlat')moral(12);else if(k==='al')YD().hat=(YD().hat||[]).concat(ESY[v.z][0]);else itibarEkle(6);return {ad:v.ad,kim:'Hatırası',p:Object.assign({},v.p,{duz:1}),anlat:m[0],soz:m[1],chg:k==='anlat'?[['🙂 Moral +12',true]]:[]};}});
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,on=sv&&!sv.bitti,r=_sb.apply(this,arguments);try{if(on&&s==='yenilgi'&&!sv.ogr&&!sv.is70&&!YD().ger&&S.gun-(YD().sonG||-999)>90){var L=(S.yoldas||[]).filter(function(y){return y.ozel;});if(L.length){var y=L[(S.gun+L.length)%L.length];S.yoldas=S.yoldas.filter(function(x){return x!==y;});YD().ger={y:y,g:S.gun};var zz=N.D()[y.ozel];if(zz&&zz.d!=='son')zz.er=S.gun+30;YD().sonG=S.gun;H5.H().kuy.push({id:'y_geride',gun:S.gun+1,v:{}});sv.kayit.push('⚠ '+y.ad+' geri çekilişte kayboldu.');}}}catch(e){if(window.console)console.error('yd72',e);}return r;};}
{var _dk=duelloKapat;duelloKapat=function(){var d=S.duello,o=d&&d.sonra161==='yd72',z=d&&d.zafer,r=_dk.apply(this,arguments);if(o&&YD().ger){S.son=null;var y=YD().ger.y,x=z?don(y,'Zindanın kapısından iki gölge çıktı, biri ötekine yaslanmıştı.'):null;if(!z){S.can=Math.max(10,(S.can||100)-15);x=don(y,'Nöbetçi seni yere serdi. Ama o gürültüde kapıyı içeriden biri açmıştı. Seni sırtlayan o oldu.');}S.konusma={anlat:x.anlat,soz:x.soz,chg:x.chg,ad:x.ad,kim:x.kim,p:x.p};kaydet();render();}return r;};}
{var _yp=yoldasPanelHTML;yoldasPanelHTML=function(){var h=_yp.apply(this,arguments);try{(S.yoldas||[]).forEach(function(y){if(y.ozel)h=h.replace('<span>'+esc(y.ad)+' · ','<span>⭐ '+esc(y.ad)+' · ');});}catch(e){}return h;};}
{var _vs=varisSec;varisSec=function(){var r=_vs.apply(this,arguments);if(r&&S.yd72)S.yd72.ger=null;return r;};}
window.__yd72={kat:kat,bul:bul,YD:YD,ZN:['davut','hekim72','saatci','izci72']};
})();
