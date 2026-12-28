/* NÖBET OLAYLARI (window.__nb99, durum S.er99.ng son olaylı nöbet, S.nb99 {kn görülenler, ily İlyas'ın borcu}; LISTE.md 8.8, 28 Aralık, Ömer: "Yaz")
   · Orduda nöbet yerine varınca "Nöbeti tut" iki gece geçirir, bir olay çıkar; cevaptan sonra kalan geceler geçer. Oyuncu şehirde kendi beklerse olay ikinci gün kendiliğinden gelir.
   · Sekiz olay (NO) sırayla gelir, hepsi görülünce baştan. Zar yok: sonucu seçim belirler, beceri isteyen seçenekte sınır yazar.
   · Geri dönenler oyun_67 zinciridir (ana:1, ipucu yok): nbkadin (pazar), nbtuccar (han), nbkardes (han). */
(function(){
'use strict';
var R=typeof window!=='undefined'&&window.__er99,O=typeof window!=='undefined'&&window.__ol161,N=typeof window!=='undefined'&&window.__zn67,P=typeof window!=='undefined'&&window.__pn99;if(!R||!O||!N||!P||window.__nb99)return;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},bec=function(k){return Math.floor((S.beceri||{})[k]||0);},D=function(){var d=S.nb99=S.nb99||{};d.kn=d.kn||{};return d;};
var isi=function(n){var y=S.yeralti=S.yeralti||{};y.heat=cl((y.heat||0)+n,0,100);},don=function(ad,v){var z=N.D()[ad];if(z&&z.d!=='son')return;N.basla(ad);Object.assign(N.D()[ad].v,v||{});};
/* sec: [cevap, [anlatım, söz, puan, {halk, para, can, isi, kz:{beceri}, don, ily, kim:'ad|sıfat|tip|yaş' (cevabı başkası verirse)}], [beceri, sınır, yetmezse sonuç]] · [beceri, sınır] sonuçsuzsa seçenek ancak o beceriyle açılır */
var NO=[
 {id:'kundak',fon:'arka/gece_kale.jpg',kim:'Genç anne|Kapının dışında',tip:'dul',yas:27,bas:['Gece yarısı kapıya vurdular. Dışarıda bir kadın vardı, kucağında kundak.','Oğlum yanıyor. Hekim içeride, ben dışarıdayım. Sabaha kadar bekle diyorsun, o beklemez.'],sec:[
  ['Kapıyı aç.',['Kapı gıcırdadı, bütün kale duydu. Kadın koşarak geçti. Çavuş indi, uzun uzun sustu, kapıyı kendi eliyle kapattı.','Ben bir şey görmedim. Sen de görmedin. Kapı görmüştür, o konuşamaz.',-2,{halk:6,kim:'Çavuş Kasım|Senin çavuşun|haydut|45',don:'nbkadin'}]],
  ['Hekimi kapıya çağır.',['Hekim takkesiyle indi, bir ayağında terlik yoktu. Çocuğu fenerin altında muayene etti.','Kural bozulmadı, çocuk iyi, ben de soğuk aldım. Üçte iki, fena gece değil.',8,{halk:3,kim:'Kale hekimi|Tek terlikli|tuccar|60',don:'nbkadin'}]],
  ['Çocuğa kendin bak.',['Islak bezi alnına, sirkeyi bileklerine koydun. Şafağa doğru çocuk ağladı, kadın da.','Ağlıyor! Duydun mu, ağlıyor! İki gündür sesi çıkmamıştı.',12,{halk:5,kz:{hekimlik:8},don:'nbkadin'}],['hekimlik',20]],
  ['Emir emirdir.',['Kadın bir süre daha durdu, sonra ayak sesleri uzaklaştı. Sabah kapının önünde kundağın bezi vardı. Çavuş bezi aldı, katladı, cebine koydu.','Rapora “sakin gece” yazdım. Doğru yazmış mıyım? ... Cevap verme.',10,{halk:-6,kim:'Çavuş Kasım|Senin çavuşun|haydut|45'}]]]},
 {id:'uyuyan',fon:'arka/s_gozcu_kulesi.jpg',kim:'Uzun İlyas|Koğuş arkadaşın',tip:'delikanli',yas:21,bas:['İlyas mızrağına yaslanmış, ayakta uyuyordu. Çavuşun feneri merdivende göründü.','(Uykusunda.) ... Anne, beş dakika daha. Kale kaçmıyor ya.'],sec:[
  ['Dürt, uyandır.',['İlyas gözünü açar açmaz selam verdi. Duvara.','Uyumuyordum. Gözlerimi dinlendiriyordum. ... Bunu unutmam. Unutursam bir daha dürt.',6,{ily:1}]],
  ['Çavuşa göster.',['İlyas yirmi sopa yedi, hiç ses çıkarmadı. O gece koğuşta yanındaki yatak boş kaldı.','Ben de seni gösterirdim belki. Bilmiyorum. Artık öğrenemeyiz.',12,{ily:-1}]],
  ['Çavuşu lafa tut. (hitabet 40)',['Çavuşa memleketini sordun. Çavuş yarım saat bağ budamayı anlattı, İlyas o sırada kendiliğinden uyandı.','Üzümden anlayan er görmemiştim. İlyas, sen de dik dur, adam olursun.',10,{ily:1,kim:'Çavuş Kasım|Senin çavuşun|haydut|45',kz:{hitabet:6}}],['hitabet',40,['Memleketini sordun. Çavuş “niye soruyorsun” dedi ve arkana baktı.','İki kişilik ceza bu. Biri uyuduğu için, biri beni aptal sandığı için.',-4,{ily:1,kim:'Çavuş Kasım|Senin çavuşun|haydut|45'}]]]]},
 {id:'fici',fon:'arka/gece_kale.jpg',kim:'Fıçılı tüccar|Yükünün listesi yok',tip:'tuccar',yas:51,bas:['Şişman bir adam arabasını kapının gölgesine çekti, elinde bir kese salladı.','Üç fıçı girecek. İçinde ne var diye sorma, ben de sormadım. Sormadığım için bana da iyi para verdiler.'],sec:[
  ['Keseyi al.',['Araba geçti. Üç gün sonra çarşıda kaçak barut yakalandı, kapıda kimin durduğunu sordular.','Kese yetmiş dedim, altmış çıktı değil mi? Yolda delinmiş. Benim suçum değil, kesenin.',0,{para:60,isi:12}]],
  ['Fıçıyı aç.',['İlk fıçıdan zeytin çıktı. Zeytinin altından barut.','Zeytin için de vergi verecektim, inan. ... Yüzünü unutmam asker. Güzel yüz, yazık.',14,{don:'nbtuccar'}]],
  ['Gündüz gel, kâtibe yazdır.',['Adam arabasını çevirdi. Tekerlek izleri öbür kapıya doğru gidiyordu.','Gündüz gelen mal pahalı oluyor. Neyse, öteki kapıda da bir asker vardır elbet.',8]]]},
 {id:'parola',fon:'arka/kale_duel.jpg',kim:'Beyin kardeşi|Ayakta zor duruyor',tip:'lord',yas:33,bas:['Kapıya ters binilmiş bir at geldi. Üstündeki adam ipek giymişti, yarısı şaraptı.','Aç. Ben kimim biliyor musun? ... Sahiden soruyorum, bu akşam bir ara unuttum.'],sec:[
  ['Parolayı söyleyin.',['Adam yedi kelime denedi, biri küfürdü. Sabaha kadar kapının önünde uyudu, at başında bekledi. Bey kardeşini görünce önce sana, sonra ata baktı.','İkiniz de görevinizi yapmışsınız. Ata arpa verin. Askere de bir şey verin, arpa olmasın.',12,{kim:'{bey}|Komutanın|lord|48'}]],
  ['Buyurun beyim.',['İçeri girdi, nöbet kulübesini konak sandı, çizmelerini sana uzattı.','Sen iyi adamsın. Adın ne? Söyleme, sabaha unuturum. Al şunu, ben de nerede kaldı diye aramayayım.',-3,{para:45}]],
  ['Arka kapıdan kimseye göstermeden al.',['Üstüne kendi pelerinini örttün, ahıra yatırdın. Sabah gelip pelerini geri verdi, katlanmıştı.','Ağabeyim duymamış. Ben de duymadım, zaten hatırlamıyorum. Ama pelerini kimin örttüğünü hatırlıyorum.',4,{bey:6}]]]},
 {id:'kardes',fon:'arka/gece_kale.jpg',kim:'Silahsız adam|Surun dibinde, karşı ordudan',tip:'delikanli',yas:29,bas:['Surun dibinde beyaz bir gömlek sallandı. Karşı ordudan bir adamdı, elleri boştu.','Vurma. Kardeşim şurada yatıyor, hendeğin kenarında. Üç gündür. Alıp gideceğim, anamız kapıda bekliyor.'],sec:[
  ['Al, git. Ben görmedim.',['Kardeşini sırtına aldı, iki kere düştü, üçüncüde bırakmadı. Sen o sırada başka yöne baktın, uzun uzun. Sabah hendekte bir eksik saydılar.','Kurt götürmüştür. Bu tarafta kurt yok, ama götürmüştür. Yazın öyle.',2,{kim:'Çavuş Kasım|Senin çavuşun|haydut|45',don:'nbkardes'}]],
  ['Önce ordunuz nerede, onu söyle.',['Adam uzun sustu, sonra tepeyi gösterdi. Kardeşini aldı, giderken arkasına bakmadı.','Tepenin arkasında. Sekiz yüz kişi. Söyledim, oldu mu? Bunu anama anlatmam.',14,{kz:{taktik:6}}]],
  ['Yayını ger, uzaklaştır.',['Ok ayağının dibine saplandı. Adam oku çıkardı, düzeltti, yere bıraktı ve gitti.','İyi atıştı! Yani, kaçırdın ama az farkla. ... Yoksa kaçırmak mı istedin?',8,{kim:'Kule nöbetçisi|Yandaki burçtan|delikanli|24'}]]]},
 {id:'kuyu',fon:'arka/s_kuyu.jpg',kim:'Sakine Nine|Suyu her sabah ilk çeken',tip:'dul',yas:71,seed:'nine9'/* taçsız, sade yüz */,bas:['Yaşlı bir kadın kovasını ayağının dibine boşalttı, eğilip kokladı.','Bu su dün böyle değildi. Kırk yıldır aynı kuyudan içerim, tadını kocamdan iyi bilirim. İçine bir şey düşmüş.'],sec:[
  ['Kuyuyu kapat, başına dur.',['Bütün şehir öbür kuyuya yürüdü, yürürken de sana söylendi. Öğlen kuyudan ölü bir koyun çıktı.','Bana inandın ya, ötekiler inanmasa da olur. Ama yine de sesli söyle: Sakine haklıydı.',10,{halk:-2}]],
  ['İpe asıl, kendin in.',['Kuyunun dibi buz gibiydi. Koyunu iple yukarı yolladın, seni çekmeyi az daha unutuyorlardı.','Önce koyunu çektiler! Gördüm! Evladım gel, üstünü değiştir, çorba var.',13,{can:-8,halk:5}]],
  ['Nine, sudur, su kokar.',['Öğleden sonra koğuşun yarısı ahırın arkasındaydı. Sen de sıradaydın.','Ben dün kaynattım da içtim. Söyledim, dinlemedin. Al, nane bu, iki yaprak.',-2,{can:-15}]]]},
 {id:'fener',fon:'arka/s_gozcu_kulesi.jpg',kim:'Değirmencinin oğlu|Elinde sıcak bir fener',tip:'delikanli',yas:22,bas:['Karşı tepede bir ışık yanıp söndü: üç uzun, bir kısa. Şehirden bir pencere aynısıyla cevap verdi.','(Yanına gidince fırladı.) Casus değilim! Üç uzun “seni özledim” demek, bir kısa “baban uyudu mu” demek. Yemin ederim!'],sec:[
  ['Boru çal, herkesi kaldır.',['İki yüz asker donla surlara çıktı. Karşı tepedeki kız bunu görünce feneri düşürdü, saman yandı. Komutan düşmanı sordu, sen oğlanı gösterdin.','Bu mu? ... Bir tane mi? ... Herkes yatağına. Sen hariç.',-3,{halk:-1,kim:'{bey}|Komutanın|lord|48'}]],
  ['Işığı söndür, bir daha yakma.',['Oğlan feneri üfledi. Karşı tepedeki ışık bir süre daha sordu, sonra o da sustu.','Şimdi uyudum sanacak. Ya da öldüm. Sabah koşar gelir, siz görürsünüz.',8]],
  ['Bari işareti değiştirin, bu bizim alarmımız.',['Oğlan defterine not aldı. Ertesi gece ışık iki kısa, bir uzun yandı.','Söyledim ona, “nöbetçi düzeltti” dedim. Selamı var. İki kısa sizsiniz artık.',6,{halk:3}]]]},
 {id:'eski',fon:'arka/kale_duel.jpg',kim:'Dede Bekir|Kırk yıl önce bu surda erdi',tip:'tuccar',yas:78,bas:['Yaşlı bir adam merdiveni üç kez dinlenerek çıktı, senin durduğun taşa baktı.','Orası benim yerim. Kırk yıl önce. Beş kişiydik, dördü buradan indi, iki ayaklarıyla değil. Bir saat dursam olur mu?'],sec:[
  ['Mızrağı eline ver.',['Mızrağı alınca sırtı düzeldi. Bir saat boyunca kıpırdamadı, sonunda dört isim saydı, usulca.','Al. Hâlâ ağırmış. Biz de ağır derdik, bizden öncekiler gülerdi.',4,{halk:4}]],
  ['Birlikte tutalım.',['Sabaha kadar yan yana durdunuz. Sana rüzgârdan atlı sesini nasıl ayıracağını gösterdi.','Rüzgâr aynı kalır, atlı yaklaşır. Bu kadar. Kırk yıl önce bunu bana öğreten bilmiyordu, o yüzden dördü gitti.',9,{kz:{izsurme:8}}]],
  ['Dede, burası yasak.',['Bir şey demedi. Merdiveni bu sefer dinlenmeden indi.','(Aşağıdan.) Doğru söyledin. Ben de olsam öyle derdim. Ben de kimseyi bırakmadım.',7]]]}];
function sira(){var d=D(),L=NO.filter(function(q){return !d.kn[q.id];});if(!L.length){d.kn={};L=NO;}return L[0];}
/* sonucu uygula */
function uygula(x){var e=x[3]||{},c=[],y=function(m,i){c.push([m,i]);};if(x[2]){R.puan(x[2]);y('🎖 Ordu puanı '+(x[2]>0?'+':'−')+Math.abs(x[2]),x[2]>0);}
 if(e.para){S.para+=e.para;y('💰 +'+e.para+' akçe',true);}if(e.can){S.can=cl((S.can==null?100:S.can)+e.can,8,100);y('❤ Can −'+(-e.can),false);}if(e.isi){isi(e.isi);y('🚨 Aranma +'+e.isi,false);}
 if(e.halk){try{halkGonulEkle(S.sehir,e.halk);}catch(z){}y('🏘 Halkın gönlü '+(e.halk>0?'+':'−')+Math.abs(e.halk),e.halk>0);}
 if(e.bey&&S.er99){var b=S.er99.c,L=S.lordIliski=S.lordIliski||{};L[b]=cl((L[b]||0)+e.bey,-100,100);y('🤝 '+CITY_EK[b].lord+' ile ilişki +'+e.bey,true);}
 if(e.kz)Object.keys(e.kz).forEach(function(k){try{kazan(k,e.kz[k]);}catch(z){}});if(e.ily)D().ily=e.ily;if(e.don)don(e.don,{sh:S.sehir});var r={anlat:x[0],soz:x[1],chg:c};if(e.kim){/* cevabı başkası verir */var k=e.kim.replace('{bey}',S.er99?CITY_EK[S.er99.c].lord:'Bey').split('|');r.ad=k[0];r.kim=k[1];r.p={tip:k[2],yas:+k[3],kul:SEHIR_KULTUR(S.er99?S.er99.c:S.sehir),seed:k[2]==='lord'&&S.er99?S.er99.c+'lord':k[0]==='Çavuş Kasım'?'er99nobet':'nb99'+k[0]};}return r;}
NO.forEach(function(q){q.E={id:'nb99_'+q.id,yer:[],w:0,sart:function(){return false;},kur:function(){var k=q.kim.split('|');return {ad:k[0],kim:k[1],fon:q.fon,v:{},p:{tip:q.tip,yas:q.yas,kul:SEHIR_KULTUR(S.sehir),seed:q.seed||(q.id==='uyuyan'?'er99mektup':'nb99'+q.id)},anlat:q.bas[0],soz:q.bas[1],sec:q.sec.map(function(s,i){var b=s[2],yok=b&&!b[2]&&bec(b[0])<b[1];return yok?null:['💬 '+s[0],'s'+i,''];}).filter(Boolean)};},
 sec:function(k){var s=q.sec[+k.slice(1)],b=s[2];return uygula(b&&b[2]&&bec(b[0])<b[1]?b[2]:s[1]);}};O.OLAY.push(q.E);});
var bos=function(){return !(S.olay161||S.konusma||S.dv67||S.savas||S.duello||S.dal||S.enc||S.aktif||S.esir207||S.olum||S.hikayeKart||S.kusatma);};
var bekler=function(){var e=S&&S.er99;return !!(e&&R.geldi()&&e.hd.t==='nobet'&&e.ng!==e.n);};
function ac(){if(!bekler()||!bos())return false;try{P.kapat();}catch(x){}var q=sira(),e=S.er99;D().kn[q.id]=1;e.ng=e.n;if(!e.hd.var)e.hd.var=S.gun;S.mod='sehir';O.olayBaslat(q.E,false);Object.assign(S.olay161,{sahne:'cadir',yerAd:'Nöbette',baslik:'Surda bir gece'});return true;}
/* n gece geçir; araya bir şey girerse durur */
function gece(n){for(var i=0;i<n&&S.er99&&bos();i++)gunIsle();}
function tut(){var e=S.er99;if(!e||!R.geldi()||e.hd.t!=='nobet'||!bos())return null;if(!e.hd.var)e.hd.var=S.gun;if(bekler()){gece(Math.max(0,2-(S.gun-e.hd.var)));if(bekler())ac();return 'olay';}
 var h=e.n;gece(Math.max(1,4-(S.gun-e.hd.var)));return S.er99&&S.er99.n!==h?'bitti':'';}
/* oyuncu şehirde kendi beklerse ikinci gün */
{var _g=gunIsle,ic=0;gunIsle=function(){var x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.er99&&!ic&&bekler()&&S.er99.hd.var&&S.gun-S.er99.hd.var>=2&&!S.panel){ic=1;ac();ic=0;}}catch(e){ic=0;if(window.console)console.error('nb99',e);}return x;};}

/* ================= GERİ DÖNENLER ================= */
var sh=function(v){return (CITIES[v.sh]||{}).ad||'';};
var kur=function(){return {};};
N.ekle('nbkadin',{ana:1,isim:'Kundaktaki çocuk',oran:0,bas:'gel',sart:function(){return false;},kur:kur,d:{gel:{yer:'pazar',bek:60,davet:'Pazarda bir kadın durdu, sana baktı, kucağındaki çocuğu öbür koluna aldı.',kim:'Genç anne|Seni bir yerden tanıyor',tip:'dul',yas:27,a:{
 bas:['Yaklaştı. Çocuk senin düğmene uzandı, bırakmadı.','Siz o gecenin askerisiniz. Surdaki. Oğlum ateşler içindeydi, siz olmasanız sabahı görmezdi. Bakın, düğme koparıyor artık.',[['Adı ne?','ad'],['Görevimdi.','gorev']]],
 ad:['Kadın güldü, sonra gözünü kaçırdı.','Adını o geceye kadar koymamıştık. Korktuk. Şimdi Yaşar. Şunu alın, ekmek, bu sabahın. Almazsanız darılırım.',0,{nam:4,is:function(){S.stok=S.stok||{};S.stok.ekmek=(S.stok.ekmek||0)+3;},git:'son'}],
 gorev:['Başını salladı, inanmadı.','Görev kapıyı kapalı tutmaktı, onu ben de biliyorum. (Çocuğa döndü.) Bak oğlum, bu asker yalan da söyleyemiyor.',0,{nam:6,git:'son'}]}}}});
N.ekle('nbtuccar',{ana:1,isim:'Zeytinin altı',oran:0,bas:'gel',sart:function(){return false;},kur:kur,d:{gel:{yer:'han',bek:45,davet:'Handa şişman bir adam sana bir tabak zeytin yolladı. Yanında iki kişi ayakta duruyor.',kim:'Fıçılı tüccar|Yüzünü unutmamış',tip:'tuccar',yas:51,a:{
 bas:['Zeytin tabağını sana doğru itti.','Surda fıçımı açan asker! Barutum gitti, ortağım gitti, bir tek zeytin kaldı. Ye. Zehirli değil, o kadar param kalmadı.',[['Zararının bir kısmını öderim. (80 akçe)','ode','80'],['Adamların otursun da konuşalım.','kavga'],['Barut içeri girse kaç kişi ölürdü?','sor']]],
 ode:['Paraları saydı, birini geri verdi.','Yetmiş dokuz yeter. Seninle ödeştik, zeytinler de senin. Kimse bana zarar ödememişti, ne yapılır bilmiyorum.',0,{para:-80,k:{ticaret:6},git:'son'}],
 kavga:['Adam omuz silkti, iki kişiden büyüğü öne çıktı.','Oturmayı sevmezler.',0,{kavga:{ad:'Tüccarın adamı',hasar:10,can:85,w:'yen',l:'yenil'}}],
 yen:['Adam yere oturdu, sonunda. Tüccar tabağı kendi önüne çekti.','İkinciyi hiç yormayalım. Ödeştik. Ben zaten zeytinciyim artık.',0,{nam:6,git:'son'}],
 yenil:['Yerden kalktığında tabak hâlâ masadaydı, tüccar gitmişti.','(Hancı.) Hesabı sana bıraktı. Zeytinin de.',0,{para:-30,git:'son'}],
 sor:['Tüccar uzun süre zeytin çekirdeğine baktı.','Sormadım demiştim ya. Hâlâ sormuyorum. ... On beş mi? Yirmi mi? Kalk git asker, iştahım kaçtı.',0,{k:{hitabet:8},git:'son'}]}}}});
N.ekle('nbkardes',{ana:1,isim:'Hendekteki kardeş',oran:0,bas:'gel',sart:function(){return false;},kur:kur,d:{gel:{yer:'han',bek:70,davet:'Hanın kapısında beyaz gömlekli bir adam duruyor. Bu sefer gömlek temiz.',kim:'Silahsız adam|Kardeşini hendekten alan',tip:'delikanli',yas:29,a:{
 bas:['Masana oturmadı, ayakta konuştu.','Beni vurmamıştınız. Kardeşimi eve götürdüm, anam yüzünü yıkadı. Sizin adınızı sordu, bilmiyordum. Üç handır soruyorum.',[['Adım bende kalsın.','kal'],['Otur, bir çorba iç.','otur']]],
 kal:['Başını eğdi, cebinden küçük bir taş çıkardı, masaya koydu.','O hendekten. Atacaktım, atamadım. Siz atın, belki size kolay gelir.',0,{nam:5,git:'son'}],
 otur:['Çorbayı içti, ikinciyi de içti. Konuşmaya sonra başladı.','Ordudan ayrıldım. Ama bizim tarafın hangi vadiden yürüdüğünü, atları nerede suladığını size söylerim. Savaş bitsin diye söylerim, kazanın diye değil.',0,{k:{taktik:16},nam:3,git:'son'}]}}}});

window.__nb99={bos:bos,NO:NO,D:D,sira:sira,ac:ac,tut:tut,bekler:bekler,uygula:uygula};
})();
