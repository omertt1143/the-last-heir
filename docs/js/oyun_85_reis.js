/* ARKA SOKAK REİSİ (window.__rs85, durum S.rs85 {c şehir, g adamı olduğun gün, kay kayan adam 0–3, is {t,c2,ok}, sonis}).
   "Reisle konuş" artık tek düğmelik para işi değil, konuşmadır: adamı olursun, seni haritaya işe yollar, ünün onunkini geçtikçe adamları seyrek ve yavaş yavaş sana kayar.
   Kayan her adam meydan okurken kapıdan çekilir (oyun_18 zinciri __rs85.cekilen(c) kadar kısalır). Zar yoktur; adımların arasında en az 18 gün vardır, haberler oyun_67 kartıyla gelir.
   Sahneler oyun_67 zinciridir: 'reisk' (oyuncu açar, kendiliğinden tetiklenmez), 'reisis' (atölye baskını), 'reisad' (adamların kayması), 'ufreis' (sokak yolunun ufkundan gelen çağrı). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__rs85||!window.__zn67||!window.__uf84)return;
var N=window.__zn67,U=window.__uf84,DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var R=function(){return S.rs85=S.rs85||{};},YR=function(){var y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};y.cete=y.cete||{};return y;};
var cete=function(c){var y=YR();if(!y.cete[c]){var h=hsh('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+CITY_EK[c].b*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];};
/* listedeki adlar “Çete reisi Hasan” gibi olabilir: konuşmada “Hasan Reis” */
var adR=function(c){var a=String(cete(c).lider).replace(/^Çete reisi\s+/i,'');return a!==cete(c).lider?a+' Reis':a;};
var ilR=function(c,n){var C=cete(c);C.il=cl((C.il||0)+n,0,100);},benim=function(c){return !!YR().lider[c];},puan=function(n){try{window.__sr187.puan(n);}catch(e){}};
/* sokakta kimin adı daha çok geçiyor */
var unum=function(){return YR().saygi+((S.sr187&&S.sr187.sp)||0)/4;},onun=function(c){return 26+cete(c).n*1.6;};
var adami=function(c){var r=R();return !!(r.c&&r.c===(c||S.sehir)&&!benim(r.c));};
var isBitti=function(){var i=R().is;if(!i)return false;return i.t==='cete'?!(S.gorevler||[]).some(function(g){return g.uf==='reis';}):!!i.bit;};
var isOldu=function(){var i=R().is;return !!i&&(i.t==='cete'?U.oldu('reis'):!!i.ok);};
function isVer(v){var r=R(),t=r.sonis==='atolye'?'cete':'atolye',c2=v.c2n||U.karaKomsu(v.c);v.c2=c2;r.sonis=t;r.is={t:t,c2:c2,g:S.gun};U.odunc(v.c,10,null,'reis');
  if(t==='cete'){var B=U.D().bitti=U.D().bitti||{};B.reis=0;var g=U.gorevEkle({tur:'haydut',uf:'reis',veren:adR(v.c),sehir:v.c,yol:[v.c,c2],sayi:14,odul:0,itibar:12,sure:35,metin:cAd(v.c)+'–'+cAd(c2)+' yolunda reisin malına göz diken çeteyi dağıt.'});U.D().od.g=g.id;try{window.__dg172.ceteKur(g);}catch(e){}}
  else{delete N.D().reisis;var z=N.basla('reisis');z.v.c=v.c;z.v.c2=c2;z.v.reis=adR(v.c);z.v.lord=CITY_EK[c2].lord;}}
function isSon(v){var r=R(),ok=isOldu(),t=r.is.t;r.is=null;r.g2=S.gun;if(!ok){ilR(v.c,-6);v.pay=0;return;}
  var p=Math.round((t==='cete'?170:220)*(r.sog?.5:1)+CITY_EK[v.c].b*20);S.para+=p;v.pay=p;ilR(v.c,r.sog?3:10);YR().saygi+=6;puan(10);r.n=(r.n||0)+1;try{window.__hz99.isBitti(v.c);}catch(e){}}

/* ================= REİSLE KONUŞMA (oyuncu açar) ================= */
var F=function(v){return adami(v.c);},yasak=function(c){return window.__hz99?window.__hz99.yasak(c):0;};/* kovulan ya da ayrılan bir süre dönemez */
N.ekle('reisk',{ana:1,isim:'Reis',oran:0,bas:'gor',sart:function(){return false;},kur:function(){return {c:S.sehir,reis:adR(S.sehir)};},
 d:{gor:{fon:'arka/cete_ini.jpg',yer:'reis85',c:1,dogrudan:1,kim:'{reis}|{ev} sokaklarının reisi',tip:'haydut',yas:49,a:{
  bas:['{acan}','{acans}',[
   ['İş bitti, reis.','bitti',0,function(v){return F(v)&&isBitti()&&isOldu();}],
   ['Olmadı o iş.','olmadi',0,function(v){return F(v)&&isBitti()&&!isOldu();}],
   ['Bana bir iş ver.','is',0,function(v){return F(v)&&!R().is&&S.gun-(R().g2||-99)>=6;}],
   ['Senin adamın olmak istiyorum.','ol',0,function(v){return !R().c&&!yasak(v.c)&&!benim(v.c)&&cete(v.c).il>=20;}],
   ['Yanında yer var mı?','erken',0,function(v){return !R().c&&!benim(v.c)&&cete(v.c).il<20;}],
   ['Sofrana bir şey getirdim. (100 akçe)','sofra','100',function(v){return S.gun-(cete(v.c).son||-9)>=3;}],
   ['Sokakta ne konuşuluyor?','sokak'],
   ['Yollarımız burada ayrılsın.','ayril',0,function(v){return F(v)&&!R().is;}],
   ['Eyvallah.','git']]],
  erken:['Tesbihini bir tur çevirdi, sonra bir tur daha.','Yer var. Boş yer başka, adam yeri başka. Seni iki kere gördüm, üçüncüde ismini sorarım. Önce soframda bir kere otur.',[['Sofrana bir şey getirdim. (100 akçe)','sofra','100',function(v){return S.gun-(cete(v.c).son||-9)>=3;}],['Eyvallah.','git']]],
  sofra:['Keseyi açmadı, yanındakine uzattı. O da saymadan cebine koydu.','{sofra}',0,{para:-100,k:{hitabet:4},is:function(v){var C=cete(v.c);C.son=S.gun;ilR(v.c,10);v.sofra=C.il>=20?'Hah. Şimdi karnım tok, kulağım açık. Bir isteğin varsa böyle günde söylenir.':'Eli açık adamı severim. Eli açık ama ağzı kapalıysa daha çok severim.';}}],
  ol:['Ayağa kalktı. Odadakiler sustu, biri kapıyı kapattı.','Bak {ben}. Bu sokakta iki kural var. Bana yalan söylemezsin, bir de çocuğa el kaldırmazsın. Gerisi iştir, konuşulur. Hâlâ istiyor musun?',[['İstiyorum.','evet'],['Biraz düşüneyim.','git']]],
  evet:['Kuşağından bıçağını çıkardı, masaya sapı sana dönük bıraktı.','Al. Lordun mührü neyse sokakta bu odur. Bundan sonra kapıyı vurmadan girersin. İşin var mı diye sorma, ben çağırırım; ama aç kalırsan gel, iste.',0,{is:function(v){var r=R();r.c=v.c;r.g=S.gun;r.kay=0;r.sog=0;r.n=0;r.is=null;r.g2=-99;ilR(v.c,8);YR().saygi+=4;puan(6);delete N.D().reisad;var z=N.basla('reisad');z.v.c=v.c;z.v.reis=v.reis;gunlukYaz('🗡 '+cAd(v.c)+' sokaklarının reisi '+v.reis+' seni yanına aldı.');}}],
  is:['{isa}','{iss}',[['On adam yeter. Gidiyorum.','al'],['Bu iş bana göre değil.','isyok']]],
  isyok:['Omuz silkti ama gözünü senden çekmedi.','İş beğenmeyene ekmek de beğendirmezler. Neyse. Yarın sorarım başkasına.',0,{is:function(v){ilR(v.c,-3);R().g2=S.gun;}}],
  al:['Parmağını kaldırdı. Duvar dibindeki on adam birden doğruldu.','Onu da senin sayılır, dönene kadar. Yolda ekmekleri benden. Bir tanesini eksik getirirsen anasına sen söylersin.',0,{is:function(v){isVer(v);}}],
  bitti:['Haberi senden önce almıştı. Yine de sonuna kadar dinledi, başıyla her cümleyi onayladı.','{bits}',0,{k:{izsurme:6},is:function(v){isSon(v);v.bits=R().sog?'Güzel iş. (Keseyi uzattı, bu sefer kendi eliyle değil.) '+v.pay+' akçe. Herkes senden bahsediyor bu aralar. Farkındasındır.':'Sen anlatırken ben o sokakta yürüdüm sanki. Al payını, '+v.pay+' akçe. Bu akşam sofrada benim sağımda otur.';}}],
  olmadi:['Bir süre konuşmadı. Tesbih sesi de kesildi.','Olmaz mı, olur. Bana “olmadı” diyen adam, “oldu” diye yalan söyleyenden iyidir. Ama iki kere üst üste olmasın.',0,{is:function(v){isSon(v);}}],
  sokak:['Pencereden aşağı baktı. Bir çocuk kaldırımda taş sektiriyordu.','{soks}',[['Eyvallah.','git']]],
  ayril:['Bıçağa baktı, almadı.','Kapıdan çıkan çok oldu, dönen az. Bıçak sende kalsın. Bir gün lazım olursa, bana karşı lazım olmasın.',0,{is:function(v){S.rs85={};ilR(v.c,-20);delete N.D().reisad;}}],
  git:['Başıyla selam verdi, eliyle değil.','Eyvallah.',0]}}}
});
var ISY={atolye:['Masaya bir kumaş parçası attı. Kenarı düzgün, boyası parlaktı.','{a} beyinin atölyesinden çıkıyor bu. Bizim ustanın yarı fiyatına. Üç aile işsiz kaldı mahallede. Al yanına on adam, git {y}, o tezgâhları sustur. Adam öldürme, tezgâh öldür.'],
 cete:['Haritayı ters açmıştı, düzeltmeden parmağını koydu.','{a} yolunda bir çete var, malıma iki kere dokundular. Birincide sustum. Al yanına on adam, bul onları, dağıt. Kervancı da rahat eder, ama ona söyleme, bizden bilmesin.']};
function hazirla(v){var c=v.c,C=cete(c),r=R(),f=adami(c),t=r.sonis==='atolye'?'cete':'atolye';v.reis=adR(c);v.c2n=v.c2n&&r.sorg===S.gun?v.c2n:U.karaKomsu(c);r.sorg=S.gun;var doldur=function(x){return x.replace('{a}',cAd(v.c2n)).replace('{y}',window.ekle(cAd(v.c2n),'ye'));};v.isa=ISY[t][0];v.iss=doldur(ISY[t][1]);
  var A=!f?(C.il>=20?['Kapıdaki adam seni tanıdı, kenara çekildi. {r} mangalın başındaydı.','Gel. Bugün üçüncü çayım, ikincisini içecek adam bulamadım.']:['Merdivenin başında iki adam önünü kesti. Arkadan bir ses “bırakın” dedi.','Beni soran sensin demek. Sor bakalım.']):
   r.sog?['{r} seni görünce konuşmayı kesti. Odadakilerden biri sana yer verdi, sonra reise bakıp geri oturdu.','Geldin. Bu aralar gelince oda kalabalıklaşıyor, fark ettin mi? Söyle.']:
   r.is&&!isBitti()?['{r} kapının açılmasına başını kaldırdı.','Adamlarım yolda bekliyor, sen burada. İş ayağa gelmez {ben}.']:
   ['{r} yanındaki minderi eliyle düzeltti.','Gir gir, kapı vurma demedim mi sana? Anlat.'];
  v.acan=A[0].replace('{r}',v.reis);v.acans=A[1].replace('{ben}',S.ad);
  var h=YR().heat;v.soks=h>=60?'Senin adın konuşuluyor. Ama kötü yerde: subaşının defterinde. Birkaç gün pazarda görünme.':f&&unum()>onun(c)?'(Bir an durdu.) Seni konuşuyorlar. Beni sormayı unutup seni soruyorlar. ... İyi. İyi tabii.':C.tefeci?'Borç konuşuluyor. Kış yakın, herkes tefeciye gidiyor. Vadesini unutma, unutanın kapısı çalınır.':'Ekmek konuşuluyor. Başka bir şey konuşulmaya başlarsa haberim olur, sana da söylerim.';}
function ac(){var c=S.sehir;if(!DOM||!CITY_EK[c]||benim(c)||S.aktif)return false;var z=N.D().reisk;if(!z||z.v.c!==c)z=N.basla('reisk');z.d='gor';hazirla(z.v);N.cagir(N.ZN.reisk.d.gor.E,false,{dogrudan:1});kaydet();render();return true;}

/* 26 Aralık: bu konuşmanın adı önce 'reis' idi ve oyun_70'teki "Komşu reis" hikâyesini eziyordu; eski kayıttaki konuşma yeni adına taşınır */
{var _yk=yukle;yukle=function(){var s=_yk.apply(this,arguments);try{var d=s&&s.zn67,z=d&&d.reis;if(z&&z.d==='gor'){d.reisk=z;delete d.reis;if(s.olay161&&s.olay161.id==='zn_reis_gor')s.olay161.id='zn_reisk_gor';}}catch(e){if(window.console)console.error('rs85y',e);}return s;};}

/* ================= ATÖLYE BASKINI ================= */
var GIZ=function(){return bec('gizlilik')+bec('izsurme');};
N.ekle('reisis',{ana:1,isim:'Susan tezgâhlar',oran:0,bas:'yap',sart:function(){return false;},kur:function(){return {c:S.sehir,c2:S.sehir};},
 ipucu:{yap:['{s2} arka sokağa gir','Reisin on adamı seninle. {lord} beyin atölyesi orada.']},
 d:{yap:{yer:'arka',cx2:1,davet:'On adam duvar dibine çömeldi. Karşıda beyin atölyesi, tek pencerede kandil yanıyor.',kim:'Topal Nuri|Reisin adamı',tip:'delikanli',yz:'topalnuri',yas:41,a:{
  bas:['Parmağıyla pencereyi, kapıyı, sonra damı gösterdi.','Bir bekçi var, bir de usta. Usta uyumaz bu saatte. Sen söyle, biz yapalım.',[['Sessiz gireceğiz. Ayakkabıları çıkarın.','sessiz',0,function(){return GIZ()>=30;}],['Sessiz gireceğiz. Ayakkabıları çıkarın.','tikir',0,function(){return GIZ()<30;}],['Kapıdan gireceğiz. Bekçi benim.','kapi'],['Ustaya para verin, bu gece erken yatsın. (60 akçe)','usta','60'],['Dönüyoruz. Bu iş olmaz.','don']]],
  sessiz:['Bir saat sürdü. Hiçbir şey kırılmadı; yalnız her tezgâhın bir parçası eksik kaldı, o parçalar da dereye gitti.','(Fısıldadı.) Sabah basacaklar pedala, ses çıkmayacak. Reis bunu duyunca güler. Reisi gülerken gördün mü hiç?',0,{git:'son',k:{gizlilik:10,izsurme:6},is:function(v){son(v,1,-3,3);}}],
  tikir:['Birinin ayağı bir kovaya takıldı. Kandil söndü, sonra kapı açıldı.','Kim var orada!',[['(Bekçinin üstüne yürü.)','kapi'],['Kaçın!','don']]],
  kapi:['Kapıyı omuzladın. Bekçi sopasını kaldırdı, geri adım atmadı.','Beyin kapısıdır burası!',0,{kavga:{ad:'Gece bekçisi',hasar:11,can:95,ek:1,w:'kazan',l:'kayip'}}],
  kazan:['Bekçi yere oturdu, sopasını sana uzattı. İçeriden tahta kırılma sesleri geldi, uzun sürmedi.','Tamamdır. Yalnız ... yarın bütün şehir bunu konuşur. Senin adınla konuşur, reisin adıyla değil.',0,{git:'son',is:function(v){son(v,1,-8,12);YR().saygi+=4;}}],
  kayip:['Bekçi düdüğünü çaldı. Nuri seni kolundan çekti, arka duvardan atladınız.','Yaşıyorsun ya, gerisi boş. Reise ne diyeceğini yolda düşünürsün.',0,{git:'son',is:function(v){son(v,0,-4,8);}}],
  usta:['Usta parayı aldı, kandili kendi üfledi. Anahtarı da kapının üstünde bıraktı.','(Omuz silkti.) Kolay oldu. Böyle kolay işten türkü çıkmaz, ama ekmek çıkar.',0,{para:-60,git:'son',is:function(v){son(v,1,-2,2);}}],
  don:['Adamlar birbirine baktı, kimse bir şey demedi.','Peki. Sen söylersin reise.',0,{git:'son',is:function(v){son(v,0,0,0);}}]}}}
});
function son(v,ok,lord,isi){var i=R().is;if(i){i.bit=1;i.ok=ok;}U.il(v.c2,lord);YR().heat=cl(YR().heat+isi,0,100);if(ok)try{korkuEkle(1);}catch(e){}try{U.iade();}catch(e){}}

/* ================= ADAMLARIN KAYMASI ================= */
var hazirMi=function(kat){return function(v){return adami(v.c)&&S.sehir===v.c&&(R().n||0)>=1&&unum()>onun(v.c)*kat;};};
N.ekle('reisad',{ana:1,isim:'Reisin adamları',oran:0,bas:'bir',sart:function(){return false;},kur:function(){return {c:S.sehir,reis:adR(S.sehir),a1:adSec(SEHIR_KULTUR(S.sehir),'e'),a2x:adSec(SEHIR_KULTUR(S.sehir),'e')};},
 d:{
 bir:{yer:'arka',c:1,bek:20,kos:hazirMi(1),davet:'Reisin adamlarından biri duvarın dibinde sana yer açtı. Bir şey diyecek gibi.',kim:'{a1}|Reisin adamı',tip:'haydut',yas:33,a:{
  bas:['Yere baktı, ayağıyla bir taşı itti.','Dün sofrada seni anlattım. O işi. Çocuklar iki kere anlattırdı. ... Reis de dinledi. Bir kere.',[['Reis iyi adamdır.','iyi'],['Çocuklar ne dedi?','ne'],['Bunları bana anlatma.','sus']]],
  iyi:['Başını salladı, biraz hızlı.','İyidir. İyidir tabii. Eskiden daha çok inerdi aşağı, o kadar.',0,{git:'iki'}],
  ne:['Gülümsedi, dişinin biri eksikti.','“Bizi oraya bir de o götürse” dediler. Öyle, laf olsun diye. Sen duymadın.',0,{git:'iki',is:function(v){R().kay=1;v.kay=1;}}],
  sus:['Taşı bıraktı, kalktı.','Haklısın. Laf ağızdan çıkınca sokakta kalmaz.',0,{git:'iki',is:function(v){ilR(v.c,5);}}]}},
 iki:{yer:'arka',c:1,bek:18,kos:hazirMi(1.15),oz:['{ev} arka sokağında reisin adamlarından {a1}, seni sofrada anlattığını söylemişti.','Beni tanımazsın, {a1} yollamadı, kendim geldim.'],davet:'Reisin sofrasında gördüğün genç bir adam seni köşe başında bekliyor. Elinde iki ekmek var.',kim:'{a2x}|Reisin adamı',tip:'delikanli',yas:24,a:{
  bas:['Ekmeğin birini uzattı.','Kardeşim hastaydı. Reise söyledim, “geçer” dedi. Geçti de. Ama sen o gün kapının önünden geçerken nasıl diye sordun. Adını bile bilmiyordun. Hatırlamazsın.',[['Hatırlıyorum. Şimdi nasıl?','nasil'],['Reise kırılma. Yükü ağır.','yuk'],['Ne istiyorsun benden?','iste']]],
  nasil:['Ekmeği ikiye böldü, yarısını yedi, yarısı elinde kaldı.','İyi. Koşuyor. ... Biz birkaç kişiyiz. Bir gün bir şey olursa, hangi tarafa bakacağımızı biliyoruz. O kadar. Başka bir şey demedim.',0,{git:'soguk',is:function(v){R().kay=Math.min(3,(R().kay||0)+1);}}],
  iste:['Kızardı.','Hiç. Ekmek getirdim. ... Bir de şunu bil: seni sorarlarsa, bizim masada senin için kötü konuşan yok.',0,{git:'soguk',is:function(v){R().kay=Math.min(3,(R().kay||0)+1);}}],
  yuk:['Uzun uzun baktı sana.','Sen böyle konuştukça daha çok... Neyse. Söylemedim say.',0,{git:'soguk',is:function(v){ilR(v.c,4);}}]}},
 soguk:{yer:'arka',c:1,fon:'arka/cete_ini.jpg',bek:18,kos:hazirMi(1.15),oz:['{ev} sokaklarında reisin adamları bir süredir sana yakın duruyordu. {reis} bunu görmüyor sanmıştın.','Otur. Eskiden ben demeden otururdun.'],davet:'{reis} seni yalnız istiyor. Kapıda her zamanki adamlar yok.',kim:'{reis}|{ev} sokaklarının reisi',tip:'haydut',yas:49,a:{
  bas:['İki bardak vardı masada. Birini doldurdu, ötekini boş bıraktı.','Dün akşam saydım. Sofrada on dört kişi vardı, dokuzu sana bakıyordu. Ben de sana baktım. Hepimiz aynı yere bakınca insan üşüyor.',[['Ben senin adamınım, reis.','adam'],['Bakmalarını ben istemedim.','ben'],['Belki de bir sebebi vardır.','sebep']]],
  adam:['Boş bardağı da doldurdu. Uzun sürdü doldurması.','İnşallah. Ben de birinin adamıydım. Ona da böyle demiştim, aynı bu masada.',0,{git:'hazir',is:function(v){R().sog=1;ilR(v.c,-5);}}],
  ben:['Güldü, sesi çıkmadı.','İşte en kötüsü o ya. İstesen anlardım.',0,{git:'hazir',is:function(v){R().sog=1;ilR(v.c,-10);}}],
  sebep:['Bardağı masaya koydu. Yavaşça.','Vardır. Sebebi olan gelir, söyler. Kapı nerede biliyorsun, dördü de benim adamım kapıda duranların. ... Öyle biliyorum.',0,{git:'hazir',is:function(v){R().sog=1;ilR(v.c,-20);YR().saygi+=4;}}]}},
 hazir:{yer:'arka',c:1,bek:18,kos:hazirMi(1.3),oz:['{reis} sofrada dokuz kişinin sana baktığını saymıştı. O günden beri işler sana daha az veriliyor.','Bu sefer beraber geldik.'],davet:'{a1} ile {a2x} yan yana duruyor. Arkalarında üç kişi daha var, konuşmuyorlar.',kim:'{a1}|Reisin adamı',tip:'haydut',yas:33,a:{
  bas:['Bu sefer yere bakmadı.','Reisin kapısında sırayla dururuz, bilirsin. Hangi gece kimin durduğunu da biz yazarız. Sen bir gün o kapıya gelirsen... önünde kalabalık olmaz.',[['O gün geldiğinde yanımda olun.','evet'],['Ona dokunulmayacak. Söz verin.','soz'],['Ben o kapıya öyle gitmem.','hayir']]],
  evet:['Beşi birden başını eğdi. Selam değildi, sayım gibiydi.','Buradayız. Sen söyleyene kadar da reisin adamıyız. Böylesi daha doğru.',0,{git:'son',is:function(v){R().kay=3;R().hz=1;haber(v);}}],
  soz:['{a2x} ilk defa konuştu.','Söz. Yaşlandı o. Bir ev, bir mangal yeter ona. Bunu sen söyledin ya, şimdi iki kişi daha gelir arkandan.',0,{git:'son',k:{hitabet:10},is:function(v){R().kay=3;R().hz=1;YR().saygi+=6;haber(v);}}],
  hayir:['Uzun bir sessizlik oldu.','... Sen gelmezsen biz de gitmeyiz. Ama kapı aklında kalsın.',0,{git:'son',is:function(v){ilR(v.c,8);}}]}}
 }});
function haber(v){window.__sy79&&window.__sy79.bil('🗡 '+cAd(v.c)+' reisinin kapısındaki adamların çoğu artık senden yana. Meydan okursan kenara çekilirler.');}

/* ================= SOKAK YOLUNUN ÇAĞRISI (oyun_84 ufuk) ================= */
N.ekle('ufreis',{ana:1,isim:'Reisin çağrısı',oran:0,bas:'cagri',sart:function(){return false;},kur:function(){var c=S.sehir;if(benim(c)){var L=Object.keys(CITIES).filter(function(x){return !benim(x);}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);});c=L[0]||c;}return {c:c,reis:adR(c)};},
 ipucu:{cagri:['{ev} arka sokağa uğra','{reis} seni sormuş.']},
 d:{cagri:{yer:'arka',c:1,fon:'arka/cete_ini.jpg',davet:'Sekiz yaşında bir çocuk kolunu çekti: “Reis seni istiyor. Hemen dedi, ama yavaş söyle dedi.”',kim:'{reis}|{ev} sokaklarının reisi',tip:'haydut',yas:49,a:{
  bas:['Seni baştan aşağı süzdü, en çok ellerine baktı.','Geçen hafta benim sokağımda iş tuttun. Sormadan. Kızacaktım, baktım temiz iş. Kızamadım. Ya bir daha yapma, ya da benimle yap.',[['Seninle yaparım.','ol',0,function(v){return !R().c;}],['Kendi başıma iyiyim.','yok']]],
  ol:['Tesbihi cebine koydu. Eli boş kalınca daha genç göründü.','Otur o zaman. Ayakta duranı misafir sayarım, oturanı adam.',0,{git:'son',is:function(v){ilR(v.c,20);var x=N.ZN.reisk.d.gor.a.evet[3];x.is(v);}}],
  yok:['Başını salladı, kırılmadı.','Olur. Tek kurt da kurttur. Kışın gel, o zaman konuşuruz.',0,{git:'son',is:function(v){ilR(v.c,8);}}]}}}
});

/* reis üç zincirde de aynı yüzdür */
[['reisk','gor'],['reisad','soguk'],['ufreis','cagri']].forEach(function(x){var E=N.ZN[x[0]].d[x[1]].E,k=E.kur;E.kur=function(){var r=k.apply(this,arguments);if(r&&r.p)r.p.seed='rs85'+N.D()[x[0]].v.c;return r;};});

/* ================= BAĞLANTILAR ================= */
/* meydan okurken kapıdan çekilenler (oyun_18 zinciri okur) */
function cekilen(c){var r=R();return r.c===c?cl(r.kay||0,0,3):0;}
{var _kt=krlTik;krlTik=function(a,b){var d=b&&b.dataset;if(a==='krl'&&d&&d.t==='y85'&&d.k==='konus'&&DOM){if(!mesgulMu())ac();return true;}return _kt.apply(this,arguments);};}
/* arka sokağın ilk ekranındaki kapı (oyun_20 uygula) */
function kapi(){try{var c=S.sehir;if(!CITY_EK[c]||benim(c)||S.rp229z&&!S.rp229serbest)return '';var C=cete(c),r=R(),e=function(x){return String(x).replace(/[&<>"]/g,'');};return '<button class="ak201b" data-rs85="ac" '+(S.aktif?'disabled':'')+' style="background-image:linear-gradient(90deg,rgba(10,6,3,.92) 35%,rgba(10,6,3,.3)),url(kart/'+window.__fon68.ces('arka/cete_ini.jpg')+');background-position:50% 58%"><i>🗡</i><span><b>'+e(adR(c))+'</b><small>'+(adami(c)?(isBitti()?'işi anlat, payını al':r.is?'verdiği iş sürüyor':'adamısın · iş iste'):r.c?'başka reisin adamısın':'konuş, adamı ol')+'</small></span><em>›</em></button>';}catch(e){return '';}}
if(DOM)document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rs85="ac"]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();if(!mesgulMu())ac();},true);
function mesgulMu(){return !!(S.aktif||S.savas||S.duello||S.olay161||S.konusma);}
/* reis olunca eski bağ biter, kapıdakiler adamın olur */
{var _gi=gunIsle;gunIsle=function(){var x=_gi.apply(this,arguments);try{var r=S&&S.rs85;if(r&&r.c&&benim(r.c)){var k=r.kay||0,c=r.c;if(k){cete(c).n+=k*2;gunlukYaz('👥 '+cAd(c)+' sokaklarında sana güvenen adamlar yanlarında '+k*2+' kişi daha getirdi.');}delete N.D().reisad;S.rs85={};}}catch(e){if(window.console)console.error('rs85',e);}return x;};}
window.__rs85={kapi:kapi,R:R,ac:ac,cekilen:cekilen,adami:adami,unum:unum,onun:onun,cete:cete,isBitti:isBitti,isOldu:isOldu,hazirla:hazirla};
})();
