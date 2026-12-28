/* ================= BECERİLER: 18 beceri, 6 özellik, odak puanı ve yetenek ağacı =================
   Ekran: Karakter → Beceriler (tam ekran, kaydırmasız; kendi gölge kökünde çizilir, oyunun CSS'i karışmaz).
   · Her 25 puan kendiliğinden güç verir (B[k].p). Her 100 puanda ağaçta iki daldan biri seçilir (B[k].y: "Ad:Etki|Ad:Etki").
     600–1000 aynı beş çiftin II. basamağıdır: iki kez seçilen yetenek iki kat sayılır; ikinci metin varsa II'nin etkisi odur.
   · Özellik ve odak becerinin sınırını ve gelişme hızını belirler. Sınırı geçen beceri dörtte bir hızla gelişir, puan silinmez.
   · Kayıt: S.bc54 = {oz,od,yt,...}. Eski seçimler (S.perk171) ilk basamağa taşınır.
   · Etkiler: __bcV(ad) = yetenek kaç kez alındı (0–2), __bcP(beceri) = 25'lik kademe sayısı, __bcM(ad) = çarpan. Yeni etki yazarken bunları kullan.
   · Ekranı kaplayan bildirim yoktur: Karakter sekmesinde ve Beceriler düğmesinde altın sayı çıkar. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__bc54||typeof SKILLS==='undefined'||typeof kazan!=='function')return;
const OZ={bilek:['Bilek',['dovus','okculuk','zanaat']],beden:['Sokak',['ticaret','gizlilik','korku']],yol:['Yol',['binicilik','izsurme','denizcilik']],
 zihin:['Zihin',['bilgi','muhendis','hekimlik']],dil:['Dil',['hitabet','cazibe','siyaset']],sancak:['Sancak',['taktik','liderlik','iase']]};
const B={
dovus:{ad:'Dövüş',n:'Düello ve arenayla gelişir',p:['Vuruş gücü',2,'%'],y:[
 'Ağır darbe:Düelloda rakibi yenmek için 1 vuruş daha az gerekir|Sağlam duruş:Düelloda aldığın hasar %12 azalır','Talim hocası:Piyade askerlerin %10 güçlenir|Çelik bilek:Düelloda rakibin vuracağı yön %15 daha sık görünür','Kanlı kılıç:Canı yarının altına inen rakip %20 daha çabuk düşer|İkinci nefes:Düelloda canın çok azalınca bir kez %20 dolar','Örnek savaşçı:Düello kazanınca ordunun morali 10 artar|Karşı hamle:Her 4 başarılı blokta rakip 1 vuruş yemiş sayılır:Her 2 başarılı blokta rakip 1 vuruş yemiş sayılır','Meydan aslanı:Arena ve turnuva ödülün %30 artar|Korkunç nam:Rakibin düelloya %10 az canla başlar']},
okculuk:{ad:'Okçuluk',n:'Okçularınla savaştıkça gelişir',p:['Okçu gücü',2,'%'],y:[
 'Keskin göz:Okçularının menzili %15 uzar|Hızlı el:Okçuların %15 daha sık atış yapar','Zırh delen:Okçuların düşmana %20 fazla hasar verir|Ok yağmuru:Ordundaki okçular %12 güçlenir','Dolu sadak:Okçuların savaşın ilk 20 saniyesinde iki kat hızlı atar:Okçuların savaşın ilk 40 saniyesinde iki kat hızlı atar|Atlı okçu:Süvarilerin düşman oklarından %15 az hasar alır','İlk ok:Savaş başındaki yaylım düşmanı %10 yaralar|Sur nişancısı:Kuşatma hücumlarında %15 az asker kaybedersin','Usta kemankeş:Okçuları terfi ettirmek %25 ucuza gelir|Ateşli ok:Kuşatmaya başlarken düşmanın morali 10 düşer']},
zanaat:{ad:'Zanaat',n:'Silah döverek gelişir',p:['Silah kalitesi',1,''],y:[
 'Usta eli:Dövdüğün silahların kalitesi 4 artar|Gündelikçi:Ustanın yanında çalışınca %25 fazla gündelik alırsın','Ordu demircisi:Askerlerin savaşta %8 az hasar alır|Hızlı çekiç:Silah dövmek %20 kısa sürer','Çelik sırrı:Çelikten dövdüğün silahın kalitesi 6 artar|Zırh ustası:Zırhları %15 ucuza alırsın','Damgalı kılıç:Dövdüğün silahlar %15 pahalıya satılır|Seri üretim:Tek seferde iki silah döversin:Tek seferde üç silah döversin','Efsane silah:Yılda bir kez en üst kalitede silah döversin:Yılda iki kez en üst kalitede silah döversin|Lonca reisi:Atölyelerin %15 fazla kazanır']},
binicilik:{ad:'Binicilik',n:'Yolculuk ve at yarışıyla gelişir',p:['Yol hızı',1,'%'],y:[
 'Uzun yol:Yolculukların %8 kısalır|Akıncı:Yol giderin %12 azalır','At canbazı:Seni kovalayandan kaçma şansın %20 artar|Seyis:Süvari terfisi %15 ucuza gelir','Hücum:Süvarilerin hücum darbesi %15 sert iner|Yağmacı:Kazandığın savaştan %15 fazla ganimet alırsın','Gece yolcusu:Geceleyin pusuya düşme ihtimalin %25 azalır|Yük atı:Taşıma sınırın 30 artar','Rüzgâr atı:Çeteler seni haritada %25 geç fark eder|Sipahi beyi:Ordundaki süvariler %10 güçlenir']},
korku:{ad:'Korku',n:'Gözdağı verdikçe ve düşman ezdikçe gelişir',p:['Düşman morali',-1,'%'],y:[
 'Karanlık ün:Korkun %20 yavaş söner|Sert bakış:Sokakta sataşan kabadayı kavgasız geri çekilir','Titreyen saflar:Savaşın başında düşmanın morali 10 düşük olur|Teslim bayrağı:15 kişiye kadar çeteler savaşmadan teslim olur:30 kişiye kadar çeteler savaşmadan teslim olur','Haraç yolu:Yendiğin her çete ayda 50 akçe haraç öder (en çok 10 çete)|Kara mektup:Tehdit mektubun lordla ilişkini 4 puan az düşürür:Tehdit mektubun lordla ilişkini hiç düşürmez','Ölüm fermanı:Sana suikast düzenlenme ihtimali %25 azalır|Kırık kapı:Kuşattığın şehrin morali her gün 3 düşer','Korkulu saygı:Korkun kalelerden asker almanı zorlaştırmaz:Kalelerden %15 fazla asker toplarsın|Adı yeter:Ayda bir kez yolunu kesen çete savaşmadan kaçar:Ayda iki kez yolunu kesen çete savaşmadan kaçar']},
gizlilik:{ad:'Gizlilik',n:'Arka sokak işleriyle gelişir',p:['Kese kapma kazancı',1,'%'],y:[
 'Yumuşak el:Kese kapmada %20 fazla akçe alırsın|Kılık değiştir:Şehirlerde aranman %15 yavaş artar','Kilit ustası:Konak ve saray soygunundan %20 fazla akçe çıkar|Hileli zar:Yüzük oyununda kazancın %25 artar','Kara borsa:Kara borsada %20 pahalıya satarsın|Rüşvetçi:Aranman her gün biraz daha çabuk söner','Sadık çete:İş ters gidince %30 az adam kaybedersin|Gece pususu:Gece pususunda karşına %10 az düşman çıkar','Yer altı beyi:Çetelerden topladığın haraç %20 artar|Hayalet:Yakalanınca ödediğin ceza %25 azalır']},
izsurme:{ad:'İz sürme',n:'Yol olayları ve pusuyla gelişir',p:['Pusuya düşme',-1,'%'],y:[
 'Yol bilir:Yolda başına olay gelme ihtimali %15 azalır|Pusucu:Çetelerle savaşta karşına %8 az düşman çıkar','Çete avcısı:Yendiğin çeteden %25 fazla akçe çıkar|Gizli patika:Pusudan kaçma şansın %20 artar','Define gözü:Harabelerde %25 fazla akçe bulursun|Kervan izi:Kervanların %25 az baskına uğrar','Ordu sayan:Düşman ordusundan kaçma şansın 15 puan artar|Erken uyarı:Gece baskınında %15 az asker kaybedersin','Kurt izi:10 kişiden küçük çeteler seni görünce kaçar:20 kişiden küçük çeteler seni görünce kaçar|Yol gösteren:Ordun yoldayken %10 az erzak yer']},
denizcilik:{ad:'Denizcilik',n:'Deniz yolculuğuyla gelişir',p:['Gemi hızı',1.5,'%'],y:[
 'Rüzgâr bilir:Deniz yolculuğun %10 kısalır|Liman dostu:Gemiye %15 az ücret ödersin','Korsan reisi:Yendiğin korsanların %15’i orduna katılır|Geniş ambar:Liman şehirlerinde taşıma sınırın 40 artar','Levent:Deniz savaşında ordun %15 güçlenir|Balıkçı:Denizdeyken ordun %20 az erzak yer','Korsan avcısı:Yendiğin korsandan %25 fazla ganimet alırsın|Kaçak yük:Ödediğin gümrük %20 azalır','Kaptanıderya:Denizde korsan baskınına uğrama ihtimalin %25 azalır|Uzak sular:Liman şehirlerinde %5 pahalıya satarsın']},
ticaret:{ad:'Ticaret',n:'Kârla mal sattıkça gelişir',p:['Satış kârı',1,'%'],y:[
 'Pazarlıkçı:Mal alırken ödediğinin %4’ü cebine döner|Çok satan:Mal satınca %4 fazla kazanırsın','Fiyat hafızası:Gezdiğin şehirlerin fiyatları hep güncel kalır:Bütün şehirlerin fiyatlarını bilirsin|Büyük heybe:Taşıma sınırın 25 artar','Kervan beyi:Kervanların %15 fazla kazanır|Doğru haber:Duyduğun ticaret söylentileri hep doğru çıkar:Söylenti satarak ayda 100 akçe kazanırsın','Tefeci:Verdiğin borçtan %15 fazla faiz alırsın|Toptancı:Toptan satış primin %25 artar','Loncalar dostu:Atölyeyi %20 ucuza açarsın|Altın el:Haftada bir satışından iki kat kâr edersin']},
bilgi:{ad:'Bilgi',n:'Kitap ve bilgin sohbetiyle gelişir',p:['Öğrenme hızı',1,'%'],y:[
 'Meraklı:Bütün becerilerin %6 hızlı gelişir|Bilge:Hitabet ve siyaset %15 hızlı gelişir','Hızlı okur:Kitapları %25 çabuk bitirirsin|Hoca:Yoldaşların %15 hızlı gelişir','Dil bilir:Yabancı lordlarla ilişkin %15 hızlı artar|Tarihçi:Harabe gezince bilgin 5 fazla artar','Kitap avcısı:Nadir kitapları %25 ucuza alırsın|Ders veren:Medresede ders verip her ay 100 akçe alırsın','Allame:Bütün becerilerinin sınırı 40 artar|Danışman:Krallığında ordu, tüccar ve ulema her hafta 1 memnun olur']},
muhendis:{ad:'Mühendis',n:'Kuşatma aleti kurdukça gelişir',p:['Sur hasarı',2,'%'],y:[
 'Mancınıkçı:Mancınık ve koçbaşı surlara %20 fazla hasar verir|Sabırlı kuşatma:Kuşattığın şehrin askeri her gün %3 azalır','Hızlı kurulum:Kuşatma aletlerin %20 çabuk kurulur|Tutumlu marangoz:Kuşatma aletlerine %20 az kereste gider','Lağımcı:Lağım patlayınca sura %20 fazla zarar verir|Sağlam sur:Kendi şehirlerinin surları %15 dayanıklı olur','Topçubaşı:Toplar surlara %20 fazla hasar verir|Köprücü:Kuşatmada %20 az asker kaybedersin','Şahi top:Kurduğun her top düşmanın moralini 10 düşürür|İmarcı:Şehirlerinde bina yapmak %20 ucuza gelir']},
hekimlik:{ad:'Hekimlik',n:'Yaralı sardıkça gelişir',p:['Kurtulan asker',1,'%'],y:[
 'Yara sarıcı:Her gün canın 3 dolar|Hekim çadırı:Düelloya %10 fazla canla başlarsın','Sahra hekimi:Savaşta ölen askerin %8 azalır|Şifalı ot:Ağır yarayı iyileştirme şansın 10 puan artar','Temiz ordugâh:Kuşatma kampında salgın %25 yavaş yayılır|Veba bilir:Veba şehirlerindeki askeri yarı yarıya az kırar:Veba şehirlerindeki askere dokunmaz','Hızlı iyileşme:Yaralı askerlerin %25 çabuk iyileşir|Şehir hekimi:Halka şifa dağıtırsın, halkın gönlü her ay 2 artar','Ölümden dönen:Ömründe bir kez ölümden kurtulursun:Ömründe iki kez ölümden kurtulursun|Uzun ömür:Yaşlılık seni 5 yıl geç yakalar']},
hitabet:{ad:'Hitabet',n:'Han sohbeti ve iknayla gelişir',p:['İkna şansı',1,'%'],y:[
 'Tatlı dil:Lordlarla ilişkin %15 fazla artar|Gönül çelen:Kadınların gönlü %15 fazla artar','Han dostu:Hancıyla günde bir kez daha konuşabilirsin:Hancıyla günde iki kez daha konuşabilirsin|Nutuk:Savaş öncesi konuşman ordunun moralini 10 artırır','Söz ustası:Lordlarla ilişkin %25 az düşer|Halk sesi:Halkın gönlünü %15 hızlı kazanırsın','Elçi:Krallarla ilişkin %25 fazla artar|Destan:Kazandığın her savaş halkın gönlünü 2 artırır','Bal damlayan:Ayda bir kez haydutla pazarlıkta öfkeyi sıfırlarsın:Ayda iki kez haydutla pazarlıkta öfkeyi sıfırlarsın|Meydan hatibi:Şehirlerinde huzur her hafta 1 artar']},
cazibe:{ad:'Cazibe',n:'Gönül kazandıkça gelişir',p:['Gönül kazancı',2,'%'],y:[
 'Bakış:Yeni tanıştığın kişinin gönlü 5 puan yüksek başlar|Şık giyim:Güzel giyinmek %20 fazla gönül kazandırır','İltifat:Gönül kaybın %25 azalır|Hediye bilir:Hediyelerin %20 fazla gönül kazandırır','Mutlu yuva:Evliyken ordunun morali her hafta 3 artar|Gizli mektup:Gizli ilişkide yakalanma ihtimalin %20 azalır','Hatırlı damat:Düğün masrafın %25 azalır|Sofra neşesi:Bulunduğun şehrin lorduyla ilişkin her hafta 1 artar','Şiir ustası:Şiirle gönül alma şansın 8 puan artar|Vefa:Evliyken bütün becerilerin %5 hızlı gelişir']},
siyaset:{ad:'Siyaset',n:'Lord huzurunda gelişir',p:['Vergi geliri',1.5,'%'],y:[
 'Vergi bilir:Topladığın iltizam vergisi %10 artar|Nüfuz:Kazandığın nam %8 artar','Divan adamı:Fermanların haftalık masrafı %15 azalır|Casus ağı:Şehirlerine saldıran ordular %10 küçük gelir','Arabulucu:Sana duyulan husumet %20 az artar|Adil el:Şehirlerinde halkın gönlü her ay 2 artar','Vasal toplayan:Kralları vasal yapmak 7 puan kolaylaşır|Demir yumruk:Korkun 40’ı geçince şehirlerinde huzur haftada 2 artar','Taht hakkı:Krallığının meşruiyeti 10 puan yüksek olur|Büyük ittifak:İttifak için gereken ilişki 10 puan düşer']},
taktik:{ad:'Taktik',n:'Savaş yönettikçe gelişir',p:['Ordu gücü',1,'%'],y:[
 'Pusu kurucu:Her savaşta karşına %6 az düşman çıkar|Komutan:Ordu sınırın %8 artar','Yüksek yer:Kendi şehrini savunurken ordun %12 güçlenir|Hilal:Süvarilerin düşman okçusuna %15 fazla hasar verir','Düzenli çekiliş:Savaştan çekilirken %25 az asker kaybedersin|Baskın:Savaşın ilk 20 saniyesinde ordun %15 sert vurur','Az çoğu yener:Askerin düşmandan azsa ordun %15 güçlenir|Avını kovala:Kazandığın savaşta %20 fazla esir alırsın','Kurt kapanı:Kurduğun tuzaklar düşmanı savaşa %8 yaralı sokar|Serdar:Bir krallıkla ittifakın varken ordun %10 güçlenir']},
liderlik:{ad:'Liderlik',n:'Savaş kazandıkça ve talimle gelişir',p:['Ordu sınırı',2,''],y:[
 'Baba komutan:Ordunun morali %20 yavaş düşer|Zafer coşkusu:Kazanılan her savaştan sonra dizilişteki askerlerin morali 10 artar','Talimci:Askerlerin %15 hızlı terfi eder|Sert disiplin:Ordudan kaçan asker %25 azalır','Seçkin birlik:En üst rütbedeki askerlerin %10 güçlenir|Kalabalık ordu:Ordu sınırın %8 artar','Sancak:Savaşta ordunun morali %25 az düşer|Yoldaşlık:Yanına bir yoldaş daha alabilirsin:Yanına iki yoldaş daha alabilirsin','Cihangir:Kazandığın savaştan %15 fazla nam alırsın|Can feda:Morali düşük askerler gece kaçmaz:Moral 40’ın altındayken ordun %15 güçlenir']},
iase:{ad:'İaşe',n:'Erzak aldıkça ve ordu besledikçe gelişir',p:['Ordu gideri',-1,'%'],y:[
 'Tutumlu:Günlük giderin %8 azalır|Levazımcı:Ordu sınırın 5 asker artar','Zengin sofra:Ordunun moral sınırı 5 artar|Kuru et:Erzağın %20 geç biter','Köy dostu:Erzağı %20 ucuza alırsın|Ağır yük:Taşıma sınırın 30 artar','Kış hazırlığı:Kışın ordunun gideri %15 azalır|Tımar beyi:Mülklerinden %12 fazla gelir alırsın','Bereket:Şehirlerinin refahı her hafta 1 artar|Dolu ambar:Kuşatılan şehrinin savunması %15 artar']}};
const IK={dovus:[5,17,40,21,19,31,39,17,13,20],okculuk:[16,41,17,41,16,18,41,8,13,11],zanaat:[25,13,17,7,25,17,5,25,5,36],binicilik:[18,13,18,27,42,13,34,32,18,42],korku:[34,21,20,6,13,26,38,9,15,39],gizlilik:[47,22,45,44,36,13,38,34,13,34],izsurme:[33,5,15,33,13,36,14,11,33,37],denizcilik:[23,27,24,32,23,46,13,46,23,24],ticaret:[27,13,26,32,36,28,13,27,25,13],bilgi:[26,28,7,22,28,26,26,13,26,29],muhendis:[0,7,7,25,10,8,1,4,1,3],hekimlik:[31,15,40,27,37,12,7,31,31,22],hitabet:[29,35,28,39,28,36,6,43,28,36],cazibe:[35,36,28,13,35,26,13,28,43,35],siyaset:[13,39,26,14,6,36,29,20,29,28],taktik:[33,37,39,30,6,11,5,38,30,40],liderlik:[22,39,40,21,19,37,39,28,29,40],iase:[13,37,32,7,36,32,15,29,36,32]};
const AD={};for(const k in B){B[k].y=B[k].y.map((s,t)=>{const[a,b]=s.split('|').map(x=>x.split(':'));AD[a[0]]=[k,t,'A'];AD[b[0]]=[k,t,'B'];return{A:a,B:b};});}
const HEP=Object.keys(B),ozOf={};for(const o in OZ)OZ[o][1].forEach(k=>ozOf[k]=o);
HEP.forEach(k=>{if(!SKILLS.some(s=>s.k===k))SKILLS.push({k,ad:B[k].ad});});

/* ================= KURALLAR ================= */
function st(){if(typeof S==='undefined'||!S)return null;let q=S.bc54;
 if(!q){q=S.bc54={oz:{},od:{},yt:{},f:{},t:{}};const E=S.perk171||{};for(const k in E)if(B[k]&&E[k]&&E[k].length&&(S.beceri[k]||0)>=100)q.yt[k]=[E[k][0]];}
 for(const o in OZ)if(q.oz[o]==null)q.oz[o]=2;if(!S.beceri)S.beceri={};HEP.forEach(k=>{if(!(S.beceri[k]>=0))S.beceri[k]=0;});return q;}
const de=k=>(S.beceri&&S.beceri[k])||0,esikSv=n=>60*(n-1)+4*(n-1)*(n-1);
const top=()=>HEP.reduce((a,k)=>a+Math.floor(de(k)),0);
function seviye(){const t=top();let n=1;while(t>=esikSv(n+1))n++;return n;}
const od=k=>st().od[k]||0,yt=k=>st().yt[k]||[];
const kac=(k,t,y)=>{const L=yt(k);return (L[t]===y?1:0)+(L[t+5]===y?1:0);};
const v=ad=>{try{const a=AD[ad];return a&&S&&S.bc54?kac(a[0],a[1],a[2]):0;}catch(e){return 0;}};
const pas=k=>{try{return S?Math.floor(de(k)/25):0;}catch(e){return 0;}};
const odKalan=()=>2+seviye()-Object.values(st().od).reduce((a,x)=>a+x,0),ozKalan=()=>1+Math.floor(seviye()/4)-Object.values(st().oz).reduce((a,x)=>a+x-2,0);
const sinir=k=>Math.min(1000,st().oz[ozOf[k]]*40+od(k)*120+40*v('Allame')),hiz=k=>1+(st().oz[ozOf[k]]-2)*.08+od(k)*.15;
const bekler=k=>Math.max(0,Math.min(10,Math.floor(de(k)/100))-yt(k).length),hepsi=()=>HEP.reduce((a,k)=>a+bekler(k),0);
const dolu=k=>de(k)>=sinir(k)&&de(k)<1000;
const bildirim=()=>{try{return st()?hepsi()+Math.max(0,odKalan())+Math.max(0,ozKalan()):0;}catch(e){return 0;}};

/* ================= ETKİLER ================= */
const CARP={harac:()=>1+.2*v('Yer altı beyi'),kbors:()=>1+.2*v('Kara borsa'),kese:()=>1+.2*v('Yumuşak el'),kacak:()=>v('Can feda')?0:Math.max(0,1-.25*v('Sert disiplin')),atolye:()=>1+.15*v('Lonca reisi'),kervan:()=>1-.25*v('Kervan izi'),salgin:()=>1-.25*v('Temiz ordugâh'),
 suikast:()=>1-.25*v('Ölüm fermanı'),kiralik:()=>1-.3*v('Sadık çete'),ceza:()=>1-.25*v('Hayalet'),yasak:()=>1-.2*v('Gizli mektup'),cete:()=>1-.25*v('Rüzgâr atı'),barbut:()=>1+.25*v('Hileli zar'),
 ev:()=>1+.2*v('Kilit ustası'),gumruk:()=>1-.2*v('Kaçak yük'),gece:()=>1-.25*v('Gece yolcusu'),gecePusu:()=>1-.1*v('Gece pususu'),giysi:()=>1+.2*v('Şık giyim')};
window.__bcV=v;window.__bcP=pas;window.__bcT=(k,t,y)=>{try{return S&&S.bc54?kac(k,t,y):0;}catch(e){return 0;}};
window.__bcM=ad=>{try{return CARP[ad]?CARP[ad]():1;}catch(e){return 1;}};
const denizde=()=>!!(S.aktif&&S.aktif.deniz),ittifakVar=()=>Object.values(S.diplo||{}).some(X=>X&&(X.ittifak||X.vasal));
const sinif=r=>r==='p'?1+.1*v('Talim hocası'):r==='o'?(1+.02*pas('okculuk'))*(1+.12*v('Ok yağmuru')):1+.1*v('Sipahi beyi');
const SF={piyade:'p',okcu:'o',suvari:'s'};
function oranR(r){let a=0,b=0;const sk=1+.1*v('Seçkin birlik');for(const t in S.ordu){const A=ASKERLER[t];if(!A||(r&&SF[A.sinif]!==r))continue;const g=S.ordu[t]*A.guc;a+=g*sinif(SF[A.sinif])*(A.tier>=3?sk:1);b+=g;}return b?a/b:1;}
window.__bcSinif=r=>{try{return oranR(r)/oranR();}catch(e){return 1;}};
window.__bcSur=t=>(1+.02*pas('muhendis'))*(1+.2*v(t?'Topçubaşı':'Mancınıkçı'));
window.__bcSavas=()=>({men:1+.15*v('Keskin göz'),okh:1/(1+.15*v('Hızlı el')),dol:20*v('Dolu sadak'),zir:1+.2*v('Zırh delen'),dem:1-.08*v('Ordu demircisi'),atl:1-.15*v('Atlı okçu'),bas:1+.15*v('Baskın'),
 hil:1+.15*v('Hilal'),huc:1+.15*v('Hücum'),yar:Math.max(.6,1-.1*v('İlk ok')-.08*v('Kurt kapanı'))});
/* şehir savunması (oyun_50 → oyun_48): kal bütün askerin, p/o/s sınıfların çarpanı; ötekiler canlı savaştakiyle aynı. dus = düşmanın gücü (moral), az = gelen düşman sayısı */
window.__bcSavun=()=>{const sk=1+.05*v('Seçkin birlik');return Object.assign(window.__bcSavas(),{kal:(1+.01*pas('taktik'))*(1+.12*v('Yüksek yer'))*(ittifakVar()?1+.1*v('Serdar'):1)*(v('Can feda')>1&&S.asker.moral<40?1.15:1)*sk,p:sinif('p'),o:sinif('o'),s:sinif('s'),
 dus:Math.max(.7,1-(.65*pas('korku')+10*v('Titreyen saflar'))/165),az:1-.06*v('Pusu kurucu'),moral:10*v('Nutuk'),duvar:1+.15*v('Sağlam sur'),top:1+.2*v('Topçubaşı')});};
window.__bcSavunSon=z=>{try{if(!z)return;const m=v('Zafer coşkusu');if(m&&orduSay())S.asker.moral=Math.min(100,S.asker.moral+10*m);if(v('Cihangir'))itibarEkle(40*.15*v('Cihangir'));if(v('Destan')&&window.halkGonulEkle)window.halkGonulEkle(S.sehir,2*v('Destan'));kazan('liderlik',12);}catch(e){}};
const kayipM=window.__bcKayip=()=>{try{let m=(1-.01*pas('hekimlik'))*(1-.08*v('Sahra hekimi'));if(S.kusatma)m*=1-.2*v('Köprücü')-.15*v('Sur nişancısı');const sv=S.savas;if(sv&&sv.cek54)m*=1-.25*v('Düzenli çekiliş');if(sv&&sv.gece54)m*=1-.15*v('Erken uyarı');return Math.max(.25,m);}catch(e){return 1;}};

const al_=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=al_(ad);if(!f){if(window.console)console.warn('bc54: yok '+ad);return;}window.__bcTmp=fab(f);try{(0,eval)(ad+'=window.__bcTmp');}catch(e){if(window.console)console.warn('bc54: '+ad+' '+e.message);}}
const hata54=e=>{if(window.console)console.error('bc54',e);};
/* sonucu çarpan */
const carp=(ad,m,yuv)=>bagla(ad,f=>function(){const r=f.apply(this,arguments);try{if(typeof r==='number'&&isFinite(r)){const q=r*m.apply(null,arguments);return yuv===0?q:Math.round(q);}}catch(e){hata54(e);}return r;});
/* para değişimini büyüten ya da geri veren */
const para=(ad,m,yon)=>bagla(ad,f=>function(){const p=S.para;const r=f.apply(this,arguments);try{const d=S.para-p,o=m.apply(null,arguments);if(o&&d*yon>0)S.para+=Math.round(Math.abs(d)*o);}catch(e){hata54(e);}return r;});

/* gelişme: odak ve özellik hızlandırır, sınırdan sonra yavaşlar */
bagla('kazan',f=>function(k,t){try{const q=st();if(B[k]&&typeof t==='number'){t*=hiz(k)*(1+.01*pas('bilgi')+(S.es?.05*v('Vefa'):0));
 if(de(k)>=sinir(k)){q.f[k]=(q.f[k]||0)+.25;if(q.f[k]<1)return 0;q.f[k]-=1;}}else if(!B[k])return f.apply(this,arguments);}catch(e){hata54(e);}return f.call(this,k,t);});
/* yol */
carp('gunNokta',()=>1/(1+.01*pas('binicilik')));/* at, yoldaş, harita, binek ve yetenek üst üste binince yol en çok %40 kısalır */bagla('gunNokta',f=>function(A,B){return Math.max(1,Math.round(Math.hypot(A.x-B.x,A.y-B.y)/5.8*.6),f.apply(this,arguments));});
bagla('yolBilgi',f=>function(){const r=f.apply(this,arguments);try{if(r&&r.deniz){const g=Math.max(1,Math.round(r.g*(1-.1*v('Rüzgâr bilir'))/(1+.015*pas('denizcilik')))),n=Math.round((r.navlun||0)*(1-.15*v('Liman dostu')));
 r.gider=Math.max(0,Math.round(r.gider-(r.g-g)*gunlukGider()-((r.navlun||0)-n)));r.g=g;r.navlun=n;}}catch(e){hata54(e);}return r;});
const limanli=c=>{try{return !!LIMANLI(c);}catch(e){return false;}};
bagla('kapasite',f=>function(){const r=f.apply(this,arguments);try{return r+30*v('Yük atı')+25*v('Büyük heybe')+30*v('Ağır yük')+(limanli(S.sehir)?40*v('Geniş ambar'):0);}catch(e){return r;}});
bagla('karsilasma',f=>function(){let r=f.apply(this,arguments);try{const e=S.enc,q=st();if(!r||!e||e.tip!=='haydut'||e.intikam||S.encCete||/Aradığın çete/.test(e.metin||''))return r;
 const git=(m)=>{S.enc=null;S.misillemeSavas=false;if(m){toast(m);gunlukYaz(m);}return false;},R=Math.random();
 if(denizde())return R<.25*v('Kaptanıderya')?git():r;
 if(R<.01*pas('izsurme'))return git();
 if(e.sayi<10*v('Kurt izi'))return git('🐺 '+e.ad+' seni görünce adamlarını toplayıp kaçtı.');
 if(e.sayi<=15*v('Teslim bayrağı')&&orduSay()>e.sayi){const p=e.sayi*3;S.para+=p;return git('🏳 '+e.ad+' ve '+e.sayi+' adamı silah bırakıp teslim oldu: +'+p+' akçe.');}
 const n=v('Adı yeter');if(n){const ay=Math.floor(S.gun/30);if(q.t.ay!==ay){q.t.ay=ay;q.t.kac=0;}if(q.t.kac<n){q.t.kac++;return git('😨 '+e.ad+' adını duyunca yolu açtı.');}}
}catch(e){hata54(e);}return r;});
/* ordu */
bagla('orduGucHam',f=>function(){let r=f.apply(this,arguments);try{r*=oranR()*(1+.01*pas('taktik'));if(ittifakVar())r*=1+.1*v('Serdar');if(v('Can feda')>1&&S.asker.moral<40)r*=1.15;const sv=S.savas;if(sv&&!sv.bitti&&sv.dusman){if(orduSay()<sv.dusman.sayi)r*=1+.15*v('Az çoğu yener');if(denizde())r*=1+.15*v('Levent');if(sv.sf==='savun'||sv.ks227)r*=1+.12*v('Yüksek yer');}}catch(e){}return r;});
bagla('askerKayipSv',f=>function(n){try{if(n>0)n=Math.max(0,Math.round(n*kayipM()));}catch(e){}return f.call(this,n);});
bagla('savasEmir2',f=>function(k){try{if(k==='cek'&&S.savas)S.savas.cek54=1;}catch(e){}return f.apply(this,arguments);});
{const o=window.__pkCap;window.__pkCap=()=>{let r=0;try{r=o?o():0;}catch(e){}try{r+=2*pas('liderlik')+Math.round(NAM[nam()].cap*.08*v('Kalabalık ordu'));}catch(e){}return r;};}
bagla('savasBaslat',f=>function(){const gc=S.enc&&S.enc.gece,r=f.apply(this,arguments);try{const sv=S.savas;if(sv&&!sv.bitti&&!sv.bc54){sv.bc54=1;if(gc)sv.gece54=1;
 const d=pas('korku')*.01,t=10*v('Titreyen saflar');if(d||t)sv.dmoral=Math.max(15,Math.round((sv.dmoral==null?65:sv.dmoral)*(1-d)-t));const n=v('Nutuk');if(n)S.asker.moral=Math.min(100,S.asker.moral+10*n);}}catch(e){hata54(e);}return r;});
bagla('savasBitir',f=>function(s){const sv=S.savas,once=sv&&sv.bitti,dz=denizde(),r=f.apply(this,arguments);try{if(sv&&!once&&s==='zafer'&&!sv.ogr){const ilk=sv.ilk||0,hy=/korsan|reis|çete|haydut|eşkıya/i.test((sv.dusman&&sv.dusman.ad)||'')||!!sv.cete233,q=st();
 let o=.15*v('Yağmacı');if(dz)o+=.25*v('Korsan avcısı');if(!dz&&!sv.kus&&!sv.ic41)o+=.25*v('Çete avcısı');const ek=Math.round((sv.ganimet||0)*o);if(ek){S.para+=ek;sv.ganimet+=ek;sv.kayit.push('Yeteneklerin ganimeti artırdı: +'+ek+' akçe.');}
 const m=v('Zafer coşkusu');if(m&&orduSay()){S.asker.moral=Math.min(100,S.asker.moral+10*m);sv.kayit.push('Zafer coşkusu: askerlerin morali +'+10*m+'.');}
 if(S.esirSecim&&v('Avını kovala'))S.esirSecim.esir=sv.esir=Math.round(S.esirSecim.esir*(1+.2*v('Avını kovala')));
 if(v('Cihangir')&&sv.itibar)itibarEkle(sv.itibar*.15*v('Cihangir'));
 if(v('Destan')&&window.halkGonulEkle)window.halkGonulEkle(S.sehir,2*v('Destan'));
 if(dz){const n=Math.min(Math.round(ilk*.15*v('Korsan reisi')),Math.max(0,cap()-orduSay()));if(n>0){askerEkle('azap',n);sv.kayit.push('🏴 '+n+' korsan senin sancağına geçti.');}kazan('denizcilik',10);}
 else if(hy&&!sv.kus)q.t.hc=Math.min(10,(q.t.hc||0)+1);
 kazan('liderlik',Math.min(20,6+Math.round(ilk/20)));}}catch(e){hata54(e);}return r;});
/* düello */
const OGR=d=>!d||/^ogr/.test(d.tip||'')||d.ogr;
bagla('duelloBaslat',f=>function(){const r=f.apply(this,arguments);try{const d=S.duello;if(d&&!OGR(d)&&d.kalan!=null&&!d.bc54){d.bc54=1;const m=(1-.1*v('Korkunç nam'))/(1+.02*pas('dovus')),n=v('Ağır darbe');if(m<1||n)d.kalan=d.gerek=Math.max(2,Math.round(d.kalan*Math.min(1,m))-n);}}catch(e){hata54(e);}return r;});
bagla('duelloTur',f=>function(){try{const d=S.duello;if(d&&!d.bitti&&!OGR(d)){const a=v('Kanlı kılıç'),b=v('İkinci nefes');
 if(a&&!d.kk54&&d.kalan>1&&d.kalan<=d.gerek/2){d.kk54=1;d.kalan=Math.max(1,d.kalan-Math.max(1,Math.round(d.kalan*.2*a)));}
 if(b&&!d.nf54&&d.can>0&&d.can<d.canMax*.3){d.nf54=1;d.can=Math.min(d.canMax,Math.round(d.can+d.canMax*.2*b));toast('İkinci nefes: canın toparlandı.');}}}catch(e){hata54(e);}return f.apply(this,arguments);});
bagla('duelloCevap',f=>function(c){let iyi=false,d;try{d=S.duello;const n=v('Karşı hamle');if(n&&d&&!d.bitti&&d.faz==='sec'&&!OGR(d)){const H=(0,eval)('HAMLE2')[d.hamle];if(H&&H.k==='sal'&&c===H.dogru){d.bl54=(d.bl54||0)+1;iyi=d.bl54%(4/n)===0;}}}catch(e){}
 if(iyi&&d.kalan>1)d.kalan--;return f.apply(this,arguments);});
const oyunTip=d=>d&&/^(arena|sokak|turnuva|antrenman)/.test(d.tip||'');
bagla('duelloBitir',f=>function(z){const d=S.duello,p=S.para,r=f.apply(this,arguments);try{if(z&&!OGR(d)){const e=S.para-p;if(e>0&&oyunTip(d))S.para+=Math.round(e*.3*v('Meydan aslanı'));const n=v('Örnek savaşçı');if(n&&orduSay())S.asker.moral=Math.min(100,S.asker.moral+10*n);}}catch(e){hata54(e);}return r;});
para('trnOdulVer',()=>.3*v('Meydan aslanı'),1);
/* para, mal, zanaat */
/* bu pazarda alınan mal, beş gün içinde aynı pazarda kârla satılamaz; topFiyat (oyun_02) aynı kuralı yazar (sonsuz akçe açığı); başka şehirden gelen mal etkilenmez */
bagla('al',f=>function(g,n){const p=S.para,a0=(S.stok&&S.stok[g])||0,r=f.apply(this,arguments);try{const k=((S.stok&&S.stok[g])||0)-a0,o=p-S.para;if(k>0){S.al55=S.al55||{};const b=S.al55[g],y=b&&b.c===S.sehir&&S.gun-b.gun<5?b:{c:S.sehir,gun:S.gun,n:0,t:0};y.n+=k;y.t+=o;S.al55[g]=y;}}catch(e){hata54(e);}return r;});
bagla('sat',f=>function(g,n){const p=S.para,a0=(S.stok&&S.stok[g])||0,r=f.apply(this,arguments);try{const b=S.al55&&S.al55[g],k=a0-((S.stok&&S.stok[g])||0);if(b&&k>0&&b.c===S.sehir&&S.gun-b.gun<5&&b.n>0){const m=Math.min(k,b.n),mal=b.t/b.n*m,fz=Math.ceil((S.para-p)/k*m-mal*.98);if(fz>0)S.para-=fz;b.t-=mal;b.n-=m;}}catch(e){hata54(e);}return r;});
bagla('sat',f=>function(g,n){const c=S.sehir,m=S.maliyet&&S.maliyet[g],ort=m&&m.a>0?m.t/m.a:null,a0=(S.stok&&S.stok[g])||0,p=S.para,ay=S.alisYer&&S.alisYer[g];const r=f.apply(this,arguments);
 try{const k=a0-((S.stok&&S.stok[g])||0),gel=S.para-p;if(k>0&&gel>0&&ort!=null&&!(ay&&ay.c===c)){/* aynı şehirde alıp satana ek kâr yok */const kar=gel-ort*k;let ek=0;if(kar>0){ek+=kar*.01*pas('ticaret');const q=st();if(v('Altın el')&&S.gun-(q.t.altin==null?-99:q.t.altin)>=7/v('Altın el')){q.t.altin=S.gun;ek+=Math.min(1500,kar);}}
  ek+=(S.toptanPrim||0)*.25*v('Toptancı');if(limanli(c))ek+=gel*.05*v('Uzak sular');ek=Math.round(ek);if(ek>0){S.para+=ek;return typeof r==='string'?r+' Ticaret yeteneklerin: +'+ek+' akçe.':r;}}}catch(e){hata54(e);}return r;});
para('kilicSat',()=>.15*v('Damgalı kılıç'),1);para('erzakAl',()=>.2*v('Köy dostu'),-1);para('kervanGun',()=>.15*v('Kervan beyi'),1);para('emlakGun',()=>.12*v('Tımar beyi'),1);para('iltizamGun',()=>.015*pas('siyaset'),1);
para('kampGanimet',()=>.25*v('Çete avcısı'),1);para('evlilikTeklif',()=>.25*v('Hatırlı damat'),-1);
bagla('terfi',f=>function(t,u){const p=S.para,r=f.apply(this,arguments);try{const U=ASKERLER[u||(ASKERLER[t].ust||[])[0]],d=p-S.para;if(d>0&&U)S.para+=Math.round(d*(U.sinif==='okcu'?.25*v('Usta kemankeş'):U.sinif==='suvari'?.15*v('Seyis'):0));}catch(e){}return r;});
bagla('borcVer',f=>function(){const n=(S.alacak||[]).length,r=f.apply(this,arguments);try{const L=S.alacak||[];if(L.length>n)L[L.length-1].faiz=Math.round(L[L.length-1].faiz*(1+.15*v('Tefeci')));}catch(e){}return r;});
carp('mulkGelir',()=>1+.015*pas('siyaset'));carp('zirhFiyat',()=>1-.15*v('Zırh ustası'));
carp('gunlukGider',()=>{let m=1-.01*pas('iase');try{if(mevsim()==='kis')m*=1-.15*v('Kış hazırlığı');}catch(e){}return m;});
bagla('moralTavani',f=>function(){return Math.min(100,f.apply(this,arguments)+5*v('Zengin sofra'));});
bagla('silahKalite',f=>function(t,m){const r=f.apply(this,arguments);return Math.min(100,r+pas('zanaat')+(m==='celik'?6*v('Çelik sırrı'):0));});
bagla('isBaslat',f=>function(o){try{const n=o&&(o.tur==='kilic'?.2*v('Hızlı çekiç'):o.tur==='oku'?.25*v('Hızlı okur'):0);if(n)o=Object.assign({},o,{gun:Math.max(1,Math.round(o.gun*(1-n))),sure:Math.max(2,o.sure*(1-n))});}catch(e){}return f.call(this,o);});
bagla('bitir',f=>function(){const a=S.aktif,r=f.apply(this,arguments);try{if(a&&a.tur==='kilic'&&S.yeniSilah){const q=st(),w=S.yeniSilah,n=v('Efsane silah');if(n&&S.gun-(q.t.efs==null?-999:q.t.efs)>=365/n){q.t.efs=S.gun;w.q=100;toast('Efsane silah: örsünden kusursuz bir silah çıktı.');}
  const s=v('Seri üretim');for(let i=0;i<s;i++)S.kiliclar.push(Object.assign({},w));if(s)toast('Seri üretim: '+s+' silah daha dövdün.');}
 if(a&&a.tur==='yol'&&a.deniz)kazan('denizcilik',6+Math.round(a.gun||1));}catch(e){hata54(e);}return r;});
bagla('yap',f=>function(){const p=S.para,k=(S.kitaplar||[]).length,a=(S.atolyeler||[]).length,r=f.apply(this,arguments);try{const d=p-S.para;if(d>0){if((S.kitaplar||[]).length>k)S.para+=Math.round(d*.25*v('Kitap avcısı'));else if((S.atolyeler||[]).length>a)S.para+=Math.round(d*.2*v('Loncalar dostu'));}}catch(e){}return r;});
bagla('krlTik',f=>function(a,b){const p=S.para,t=b&&b.dataset&&b.dataset.t,r=f.apply(this,arguments);try{const d=p-S.para;if(d>0&&t==='yapi')S.para+=Math.round(d*.2*v('İmarcı'));}catch(e){}return r;});
bagla('yoldasXP',f=>function(n){return f.call(this,n*(1+.15*v('Hoca')));});
bagla('yerSec',f=>function(k){const p=S.para,r=f.apply(this,arguments);try{if(k==='ara'&&S.para>p){S.para+=Math.round((S.para-p)*.25*v('Define gözü'));if(v('Tarihçi'))beceriArt('bilgi',5*v('Tarihçi'));}}catch(e){}return r;});
/* devlet, kale, kuşatma */
bagla('mesruiyet',f=>function(){const r=f.apply(this,arguments);return r?Math.min(100,r+10*v('Taht hakkı')):r;});
carp('mulkSavunma',c=>1+.15*v('Sağlam sur')+((S.mulk&&S.mulk[c]&&S.mulk[c].kusat)?.15*v('Dolu ambar'):0));carp('mulkTehdit',()=>1-.1*v('Casus ağı'));
bagla('kaleMx',f=>function(){const n=v('Korkulu saygı');if(!n)return f.apply(this,arguments);const k=S.korku;S.korku=0;try{const r=f.apply(this,arguments);return n>1?Math.round(r*1.15):r;}finally{S.korku=k;}});
bagla('kusatmaBas',f=>function(){const r=f.apply(this,arguments);try{kusBasi();}catch(e){}return r;});bagla('sehirKusatBas',f=>function(){const r=f.apply(this,arguments);try{kusBasi();}catch(e){}return r;});
function kusBasi(){const K=S.kusatma;if(K&&!K.bc54){K.bc54=1;if(typeof K.moral==='number')K.moral=Math.max(5,K.moral-10*v('Ateşli ok'));}}
bagla('kusGun',f=>function(n){try{const h=v('Hızlı kurulum');if(h&&n>=2)n=Math.max(1,Math.round(n*(1-.2*h)));}catch(e){}return f.call(this,n);});
bagla('kusEylem',f=>function(k){const w=(S.stok&&S.stok.kereste)||0,de0=(S.stok&&S.stok.demir)||0,r=f.apply(this,arguments);try{const d=w-((S.stok&&S.stok.kereste)||0);if(d>0)S.stok.kereste+=Math.round(d*.2*v('Tutumlu marangoz'));/* top keresteyle değil demirle dökülür */if(k==='top'&&S.kusatma&&((S.stok&&S.stok.demir)||0)<de0)S.kusatma.moral=Math.max(5,S.kusatma.moral-10*v('Şahi top'));}catch(e){}return r;});
/* Lağımcı oyun_46'da, kuşatma kulesinin keresteği oyun_45'te uygulanır */
/* insanlar */
bagla('sohbetSec',f=>function(s){const sh=S.sohbet,k=sh&&S.kisiler&&S.kisiler.find(x=>x.id===sh.id),t=k&&k.tanis,g=k&&k.gonul,r=f.apply(this,arguments);try{if(k){if(s==='tanis'&&!t&&k.tanis)k.gonul=Math.min(100,k.gonul+5*v('Bakış'));if(s==='hediye'&&k.gonul>g)k.gonul=Math.min(100,k.gonul+Math.round((k.gonul-g)*.2*v('Hediye bilir')));}}catch(e){}return r;});
bagla('hanciAc',f=>function(){const c=S.sehir,r=f.apply(this,arguments);try{const n=v('Han dostu');if(n){const q=st(),h=q.t.han||{};if(h.g!==S.gun||h.c!==c)q.t.han={g:S.gun,c,n:0};if(q.t.han.n<n){q.t.han.n++;delete S.hanciGun[c];}}}catch(e){}return r;});
bagla('iknaSec',f=>function(){const I=S.ikna,r=f.apply(this,arguments);try{const n=v('Bal damlayan'),q=st(),ay=Math.floor(S.gun/30);if(n&&I&&!I.ogr&&I.ofke>=6){if(q.t.bay!==ay){q.t.bay=ay;q.t.bal=0;}if(q.t.bal<n){q.t.bal++;I.ofke=0;toast('Bal damlayan: tatlı dilin öfkesini yatıştırdı.');}}}catch(e){}return r;});
bagla('yasGun',f=>function(){try{if(!S.olum&&yas()<58+5*v('Uzun ömür'))return;const o0=S.olum,r=f.apply(this,arguments),q=st();if(!o0&&S.olum&&(q.t.olum||0)<v('Ölümden dönen')){q.t.olum=(q.t.olum||0)+1;S.olum=null;S.can=60;toast('Ölümden döndün.');}return r;}catch(e){return f.apply(this,arguments);}});

/* gün: yavaş işleyen etkiler */
bagla('gunIsle',f=>function(){const k0=S.korku||0,p0=(()=>{try{return partiSayi();}catch(e){return 0;}})(),dz=denizde(),yolda=!!(S.aktif&&S.aktif.tur==='yol'),r=f.apply(this,arguments);try{const q=st();izle();
 if((S.korku||0)<k0&&k0-S.korku<=1){q.f.korku_=(q.f.korku_||0)+.2*v('Karanlık ün');if(q.f.korku_>=1){q.f.korku_-=1;S.korku=Math.min(100,S.korku+1);}}
 const ye=Math.min(.6,.2*v('Kuru et')+(dz?.2*v('Balıkçı'):0)+(yolda?.1*v('Yol gösteren'):0));if(ye&&p0)S.erzakKesir=(S.erzakKesir||0)-p0/20*ye;
 if(S.kusatma&&v('Kırık kapı')&&typeof S.kusatma.moral==='number')S.kusatma.moral=Math.max(5,S.kusatma.moral-3*v('Kırık kapı'));
 if(v('Rüşvetçi')&&S.yeralti&&S.yeralti.heat>0)S.yeralti.heat=Math.max(0,S.yeralti.heat-.3*v('Rüşvetçi'));
 if(S.gun%7===0){const M=S.mulk||{},hz=v('Meydan hatibi')+((S.korku||0)>=40?2*v('Demir yumruk'):0),be=v('Bereket');for(const c in M){if(hz)M[c].huzur=clamp(M[c].huzur+hz,0,100);if(be&&window.__sh192&&window.__sh192.etki)window.__sh192.etki(c,'refah',be);}
  if(S.krl&&S.krl.fak&&Object.keys(M).length){const d=v('Danışman');if(d)for(const x in S.krl.fak)S.krl.fak[x]=clamp(S.krl.fak[x]+d,0,100);const n=v('Divan adamı');if(n&&S.krl.ferman){let t=0;for(const x in S.krl.ferman)if(S.krl.ferman[x]&&KRL_FERMAN[x])t+=KRL_FERMAN[x].mal||0;S.para+=Math.round(t*.15*n);}}
  if(S.es&&v('Mutlu yuva')&&orduSay())S.asker.moral=Math.min(100,S.asker.moral+3*v('Mutlu yuva'));
  const sn=v('Sofra neşesi');if(sn&&!yolda&&S.sehir&&S.lordIliski&&S.lordIliski[S.sehir]>0)S.lordIliski[S.sehir]=Math.min(100,S.lordIliski[S.sehir]+sn);}
 if(S.gun%30===0){const h=50*v('Haraç yolu')*(q.t.hc||0);if(h){S.para+=h;gunlukYaz('🏴 Boyun eğdirdiğin çeteler '+h+' akçe haraç yolladı.');}
  const d=100*v('Ders veren')+(v('Doğru haber')>1?100:0);if(d){S.para+=d;gunlukYaz('📜 Bilgin ve haberlerin '+d+' akçe kazandırdı.');}const hg=2*(v('Adil el')+v('Şehir hekimi'));if(hg&&window.halkGonulEkle)window.halkGonulEkle(S.sehir,hg);}
 const fh=v('Fiyat hafızası');if(fh&&S.gun%3===0){S.fiyatDefteri=S.fiyatDefteri||{};(fh>1?Object.keys(CITIES):Object.keys(S.fiyatDefteri)).forEach(c=>{try{S.fiyatDefteri[c]={gun:S.gun,f:Object.fromEntries(Object.keys(MALLAR).map(g=>[g,satis1(c,g)]))};}catch(e){}});}
 izAl();}catch(e){hata54(e);}return r;});

/* değişimi izleyip büyüten ya da yumuşatan etkiler (ilişki, gönül, moral, aranma…) */
let W=null;const yr=()=>S.yeralti||{},kopya=o=>Object.assign({},o||{});
function izAl(){W={s:S,sehir:S.sehir,heat:yr().heat||0,halk:S.halkSev,lord:kopya(S.lordIliski),moral:S.asker?S.asker.moral:0,tec:kopya(S.tecrube),hus:S.husumet||0,ko:S.korku||0,yar:S.yaraliGun||0,tal:S.talimGun,g:{},d:{}};
 (S.kisiler||[]).forEach(k=>W.g[k.id]=k.gonul||0);for(const k in S.diplo||{})W.d[k]=S.diplo[k].il||0;}
function izle(){if(!W||W.s!==S){izAl();return;}const y=S.yeralti;
 if(y&&W.sehir===S.sehir){/* şehir değişince aranma da değişir, iş sayılmaz */const d=(y.heat||0)-W.heat;if(d>0){y.heat=Math.max(0,y.heat-d*.15*v('Kılık değiştir'));if(d>=1)kazan('gizlilik',Math.min(12,d*2));}}
 if(S.halkSev!=null&&W.halk!=null){const d=S.halkSev-W.halk;if(d>0)S.halkSev=Math.min(100,S.halkSev+d*.15*v('Halk sesi'));}
 const L=S.lordIliski||{},so=v('Söz ustası'),db=v('Dil bilir');if(so||db)for(const c in L){const d=L[c]-(W.lord[c]||0);if(d<=-2&&so)L[c]=Math.round(L[c]-d*.25*so);else if(d>=2&&db&&S.civ&&CITY_EK[c]&&CITY_EK[c].kul!==S.civ.k)L[c]=Math.min(100,L[c]+Math.max(1,Math.round(d*.15*db)));}
 if(S.asker&&orduSay()){const d=S.asker.moral-W.moral;if(d<0){const m=.2*v('Baba komutan')+(S.savas?.25*v('Sancak'):0);if(m)S.asker.moral=Math.min(100,Math.round(S.asker.moral-d*Math.min(.8,m)));}}
 const tl=v('Talimci');if(tl)for(const t in S.tecrube||{}){const d=S.tecrube[t]-(W.tec[t]||0);if(d>0)S.tecrube[t]+=Math.round(d*.15*tl);}
 {const d=(S.husumet||0)-W.hus;if(d>0&&v('Arabulucu'))S.husumet=Math.max(0,Math.round(S.husumet-d*.2*v('Arabulucu')));}
 {const d=(S.korku||0)-W.ko;if(d>=1)kazan('korku',Math.min(16,d*3));}
 {const d=(S.yaraliGun||0)-W.yar,h=v('Hızlı iyileşme');if(d>0&&h&&S.yaraliGun>S.gun)S.yaraliGun=S.gun+Math.max(1,Math.round((S.yaraliGun-S.gun)*(1-.25*h)));}
 if(S.talimGun!==W.tal&&S.talimGun===S.gun)kazan('liderlik',6);
 const cz=.02*pas('cazibe'),il=v('İltifat');(S.kisiler||[]).forEach(k=>{const g=W.g[k.id];if(g==null)return;const d=(k.gonul||0)-g;if(d>=1){if(cz)k.gonul=Math.min(100,k.gonul+Math.round(d*cz));kazan('cazibe',Math.min(12,Math.max(1,d*.6)));}else if(d<=-2&&il)k.gonul=Math.round(k.gonul-d*.25*il);});
 const el=v('Elçi');if(el)for(const k in S.diplo||{}){const d=(S.diplo[k].il||0)-(W.d[k]||0);if(d>=2)S.diplo[k].il=Math.min(100,S.diplo[k].il+Math.max(1,Math.round(d*.25*el)));}
 izAl();}

/* ================= EKRAN ================= */
const CSS=`:host{--yer:#17100d;--tahta:#2a1b15;--koyu:#1e1310;--serit:#74381f;--altin:#e0ad4e;--yazi:#f4e6c6;--soluk:#c4ad86;--kir:#ff7a5c;--cizgi:#553624}
*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}
#oyun{background:var(--yer);color:var(--yazi);font:15px/1.35 Palatino,'Palatino Linotype','Book Antiqua',Georgia,serif;font-variant-numeric:lining-nums;touch-action:manipulation;user-select:none;-webkit-user-select:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
button:focus-visible{outline:2px solid #fff;outline-offset:1px}
#oyun{height:100%;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);max-width:520px;margin:0 auto;position:relative;overflow:hidden}
.ek{position:absolute;inset:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);display:none;flex-direction:column;background:var(--yer)}.ek.ac{display:flex}
.dgm{color:var(--yazi);min-height:44px;padding:4px 14px;border:1px solid var(--altin);border-radius:5px;background:linear-gradient(#8a2230,#54101b);font-weight:700}
.dgm:disabled{background:#2c211c;border-color:#4d3b2e;color:#9c8a6d;cursor:default}
.dgm.dn{background:linear-gradient(#4b3826,#2e2118)}
.geri{min-width:44px;height:44px;font-size:30px;line-height:1;color:var(--altin)}
.no{display:flex;gap:2px}.no i{width:7px;height:15px;border:1px solid #8c6a35;background:#120b08;border-radius:1px}.no i.d{background:linear-gradient(#ffd680,#b77b25);border-color:#f0c26a}
.roz{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:var(--altin);color:#2a1405;font-size:15px;font-weight:700;line-height:1}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
#tab header{display:grid;grid-template-columns:44px auto 1fr auto auto;align-items:center;column-gap:8px;padding:4px 12px 7px 4px;background:linear-gradient(#33342a,#242219);border-bottom:2px solid #0c0806}
#tab h1{margin:0;font-size:25px;line-height:1.1;text-shadow:0 2px 3px #000}
.pn{grid-row:1;display:flex;align-items:center;gap:5px;font-size:13px;line-height:1.05;color:var(--soluk)}#pO{grid-column:4}#pF{grid-column:5;margin-left:6px}
.pn b{font-size:25px;color:var(--yazi)}.pn.var b{color:var(--altin)}
.svy{grid-column:1/-1;display:flex;align-items:center;gap:9px;padding-left:8px;font-size:13px;color:var(--soluk)}
.svy i{flex:1;height:6px;background:#120c09;border-radius:3px;overflow:hidden}.svy u{display:block;height:100%;background:var(--altin);transition:width .4s}
#izgara{flex:1;display:grid;grid-template-rows:repeat(6,minmax(0,1fr));gap:7px;padding:8px}
.sira{display:grid;grid-template-columns:50px repeat(3,minmax(0,1fr));gap:5px}
.oz{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;border:1px solid var(--cizgi);border-radius:4px;background:linear-gradient(var(--koyu) 25%,#5a2f18);font-size:13px}
.oz b{font-size:26px;line-height:1}.oz.art{border-color:var(--altin)}.oz.art b{color:var(--altin)}
.be{position:relative;display:flex;flex-direction:column;background:var(--koyu);border:1px solid var(--cizgi);border-radius:4px;overflow:hidden;text-align:left}
.be em{font-style:normal;font-size:14px;line-height:1;padding:5px 6px;background:linear-gradient(90deg,#4a2717,var(--serit));white-space:nowrap}
.be>.ic{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 53px}
.be .rs{background:url(kart/beceri/kare.webp) 0 0/600% 300%}
.be .dg{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly}.be .dg b{font-size:20px;line-height:1}.be.dolu .dg b{color:var(--kir)}
.be .roz{position:absolute;left:3px;bottom:3px;box-shadow:0 1px 4px #000}.be.sec{border-color:var(--altin);box-shadow:0 0 0 1px var(--altin)}
.not{margin:0;padding:0 12px 9px;font-size:13px;color:var(--soluk);text-align:center}
@media(max-height:600px){.be em{padding:3px 5px}.not{padding-bottom:4px}#izgara{gap:4px;padding:5px 8px}.no i{height:11px}}
.kp{position:relative;background-image:linear-gradient(90deg,rgba(18,11,8,.88),rgba(18,11,8,.45)),url(kart/beceri/genis.webp);flex:none;display:flex;align-items:center;gap:4px;padding:8px 14px 8px 4px;background-size:auto,300% 600%}
.kp>*{position:relative}.kp h2{margin:0;flex:1;font-size:24px;line-height:1.05;text-shadow:0 2px 3px #000}.kp small{display:block;font-size:13px;font-weight:400;color:#ead8b2}
.kp strong{font-size:36px;line-height:1;text-shadow:0 2px 4px #000}.kp strong.k{color:var(--kir)}
.kp .ar{position:absolute;right:14px;top:0;color:#ffd680;font-weight:700;animation:uc .9s ease-out forwards}@keyframes uc{to{transform:translateY(-10px);opacity:0}}
.od{flex:none;display:flex;align-items:center;gap:12px;padding:6px 14px;background:var(--tahta);border-bottom:1px solid var(--cizgi);font-size:14px;color:var(--soluk);line-height:1.25}
.od div{flex:1}.od b{color:var(--yazi)}.od .no i{width:9px;height:22px}
#agac{flex:1;min-height:0;display:flex;flex-direction:column;padding:4px 0;background:radial-gradient(ellipse at 50% 100%,#3b2417,var(--yer) 72%)}
.kt{flex:1;min-height:0;position:relative;display:grid;grid-template-columns:minmax(0,1fr) 132px minmax(0,1fr)}
.kt svg{position:absolute;left:50%;margin-left:-66px;width:132px;height:100%;overflow:visible}
.kt path{fill:none;stroke:#5a3d29;stroke-width:3;vector-effect:non-scaling-stroke}.kt path.g{stroke:#8a5f36}.kt path.d{stroke:var(--altin);stroke-width:4}
.gv{position:absolute;left:50%;top:0;bottom:0;width:48px;margin-left:-24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding-bottom:1px}
.gv span{font-size:13px;line-height:17px;padding:0 5px;border-radius:3px;background:#1c120e;border:1px solid #5a3d29;color:var(--soluk)}.gv.d span{background:var(--altin);color:#2a1405;border-color:var(--altin);font-weight:700}
.gv i{width:9px;height:9px;transform:rotate(45deg) scale(.72);background:#1c120e;border:1px solid #7a5634}.gv i.d{background:#ffd680;border-color:#fff0c0}
.yt{position:absolute;top:0;bottom:0;width:calc(50% - 27px);display:flex;align-items:center;gap:7px;font-size:14px;line-height:1.1;color:var(--soluk)}
.yt.A{left:0;flex-direction:row-reverse;text-align:right}.yt.B{right:0;text-align:left}
.yt i,.pnl .bm{flex:none;height:min(42px,92%);aspect-ratio:1;border-radius:50%;border:2px solid #6a4a30;background:url(kart/beceri/simge.webp) 0 0/800% 600%}.yt i{filter:grayscale(.85) brightness(.5)}
.pnl .bm{height:54px;border-color:var(--altin)}
.yt.ac{color:var(--yazi)}.yt.ac i{filter:none;border-color:#e0455a;animation:nb 1.6s infinite}@keyframes nb{50%{box-shadow:0 0 0 5px rgba(224,69,90,.45)}}
.yt.al{color:#ffd680;font-weight:700}.yt.al i{filter:none;border:3px solid #ffd680;box-shadow:0 0 9px rgba(255,200,95,.55)}
.yt.gec{opacity:.5}.yt.se i{box-shadow:0 0 0 2px #fff}.yt.se span{text-decoration:underline;text-underline-offset:3px}
.pnl{flex:none;padding:9px 14px 12px;background:var(--tahta);border-top:2px solid var(--altin)}
.pnl .us{display:flex;align-items:center;gap:12px;min-height:58px}.pnl .us div{flex:1;line-height:1.25;color:#dccaa2}.pnl .us b{display:block;font-size:18px;color:var(--yazi)}
.pnl .dn{width:100%;margin-top:6px}
@media(max-height:660px){.kp{padding-block:3px}.od{padding-block:3px}.pnl{padding-block:4px 6px}.pnl .us{min-height:50px}.pnl .dn{margin-top:3px}.gv i{width:7px;height:7px}}
@media(max-height:600px){.gv i:nth-child(3){display:none}.yt{font-size:13px}}
#ozp{position:absolute;inset:0;background:rgba(8,5,3,.72);display:none;align-items:flex-end}#ozp.ac{display:flex}
#ozp>div{width:100%;padding:16px 16px 20px;background:var(--tahta);border-top:2px solid var(--altin)}
#ozp h2{margin:0;font-size:25px}#ozp p{margin:4px 0 12px;color:#dccaa2}#ozp .iki{display:grid;grid-template-columns:1fr 1.6fr;gap:8px}
#hab{position:absolute;left:12px;right:12px;bottom:10px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;min-height:46px;background:#f1dfb6;color:#2a1405;border-radius:5px;box-shadow:0 4px 14px #000;visibility:hidden}
#hab.ac{visibility:visible}#hab button{min-height:44px;font-weight:700;text-decoration:underline}`;
const mad=(k,t,y)=>{const i=IK[k][t%5*2+(y==='B'?1:0)];return `background-position:${i%8/7*100}% ${(i>>3)/5*100}%`;};
const NO=k=>HEP.indexOf(k)<0?0:['dovus','okculuk','zanaat','ticaret','gizlilik','korku','binicilik','izsurme','denizcilik','bilgi','muhendis','hekimlik','hitabet','cazibe','siyaset','taktik','liderlik','iase'].indexOf(k);
const kare=k=>`background-position:${NO(k)%6/5*100}% ${(NO(k)/6|0)/2*100}%`,genis=k=>`background-position:0 0,${NO(k)%3/2*100}% ${(NO(k)/3|0)/5*100}%`;
const nokta=k=>`<span class="no" aria-label="${od(k)} odak">${[0,1,2,3,4].map(i=>`<i class="${i<od(k)?'d':''}"></i>`).join('')}</span>`;
const guc=(k,n)=>{const[a,m,b]=B[k].p,x=String(Math.abs(Math.round(m*n*10)/10)).replace('.',',');return `${a} ${m<0?'−':'+'}${b}${x}`;};
let host=null,kok=null,ek='tab',ac=null,sec=null,ozs=null,eski=null,hz=0;const $=q=>kok.querySelector(q);
function kur(){host=document.createElement('div');host.id='bc54';host.style.cssText='position:fixed;inset:0;z-index:9300;display:none';kok=host.attachShadow({mode:'open'});
 kok.innerHTML=`<style>${CSS}</style><main id="oyun"><section id="tab" class="ek"></section><section id="ayr" class="ek"></section><div id="ozp" role="dialog" aria-label="Özellik"><div></div></div><div id="hab" role="status"><span></span><button data-al>Geri al</button></div></main>`;
 kok.addEventListener('click',tik);document.body.appendChild(host);}
function acEkran(){if(!st())return;if(!host)kur();ek='tab';ac=sec=ozs=null;host.style.display='block';ciz();}
function kapaEkran(){if(!host||host.style.display==='none')return;host.style.display='none';try{kaydet();}catch(e){}render();}
function ciz(){const n=seviye(),a=esikSv(n),b=esikSv(n+1),o=ozKalan(),f=odKalan();for(const i of['tab','ayr'])$('#'+i).classList.toggle('ac',i===ek);
 if(ek==='tab')$('#tab').innerHTML=`<header><button class="geri" data-geri aria-label="Geri">‹</button><h1>Beceriler</h1><div class="pn ${o>0?'var':''}" id="pO"><b>${o}</b><span>özellik<br>puanı</span></div><div class="pn ${f>0?'var':''}" id="pF"><b>${f}</b><span>odak<br>puanı</span></div><div class="svy"><span>Seviye ${n}</span><i><u style="width:${(top()-a)/(b-a)*100}%"></u></i><span>${b-top()} puan sonra yeni seviye</span></div></header>
 <div id="izgara">${Object.keys(OZ).map(z=>`<div class="sira"><button class="oz ${o>0&&st().oz[z]<10?'art':''}" data-oz="${z}">${OZ[z][0]}<b>${st().oz[z]}</b></button>${OZ[z][1].map(k=>`<button class="be ${dolu(k)?'dolu':''} ${bekler(k)?'sec':''}" data-be="${k}"><em>${B[k].ad}</em><span class="ic"><span class="rs" style="${kare(k)}"></span><span class="dg"><b>${Math.floor(de(k))}</b>${nokta(k)}</span></span>${bekler(k)?`<span class="roz" aria-label="${bekler(k)} seçim">${bekler(k)}</span>`:''}</button>`).join('')}</div>`).join('')}</div><p class="not">Altın rozet: yetenek seçimi. Kırmızı sayı: sınıra dayandı.</p>`;
 else agac();}
function agac(){const k=ac,X=B[k],d0=de(k),n=yt(k).length,d=dolu(k),f=odKalan();let r='';
 for(let t=9;t>=0;t--){const c=yt(k)[t],e=(t+1)*100,h=d0>=e&&n===t,p=X.y[t%5],dal=(y,x1,x2)=>`<path class="${c===y?'d':h?'g':''}" d="M50 104C${x1} 98 ${x2} 88 ${x2} 58"/>`;
  r+=`<div class="kt"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="${d0>=e?'d':''}" d="M50 0V104"/>${dal('A',30,13.6)}${dal('B',70,86.4)}</svg><button class="gv ${d0>=e?'d':''}" data-gv aria-label="${e}"><span>${e}</span>${[75,50,25].map(q=>`<i class="${d0>=e-100+q?'d':''}"></i>`).join('')}</button>${['A','B'].map(y=>`<button class="yt ${y} ${c===y?'al':c?'gec':h?'ac':''} ${sec&&sec.t===t&&sec.y===y?'se':''}" data-t="${t}" data-y="${y}"><i style="${mad(k,t,y)}"></i><span>${p[y][0]}${t>4?' II':''}</span></button>`).join('')}</div>`;}
 let us;if(sec){const p=X.y[sec.t%5][sec.y],e=(sec.t+1)*100,c=yt(k)[sec.t],iki=sec.t>4;
  us=`<span class="bm" style="${mad(k,sec.t,sec.y)}"></span><div><b>${p[0]}${iki?' II':''}</b>${iki&&yt(k)[sec.t-5]===sec.y?p[2]||p[1]+'. İkinci seçişin, etkisi iki kat olur':p[1]}</div>${c===sec.y?'<span>Seçildi</span>':c?'<span>Öteki yolu seçtin</span>':n===sec.t&&d0>=e?'<button class="dgm" data-sec>Bunu seç</button>':`<span>${e===1000?'1000’de':e+'’de'} açılır</span>`}`;}
 else us=`<div><b>${guc(k,pas(k))}</b>Her 25 puanda ${guc(k,1).replace(X.p[0]+' ','')} kendiliğinden gelir. ${bekler(k)?'Parlayan daldan birini seç.':'100’de bir iki daldan birini seçersin.'}</div>`;
 $('#ayr').innerHTML=`<div class="kp" style="${genis(k)}"><button class="geri" data-geri aria-label="Geri">‹</button><h2>${X.ad}<small>${X.n}</small></h2><strong class="${d?'k':''}">${Math.floor(d0)}</strong></div><div class="od"><div>Sınır <b>${sinir(k)}</b><br>${d?'Sınırda, çok yavaş gelişir':`Gelişme hızı <b>%${Math.round(hiz(k)*100)}</b>`}</div>${nokta(k)}<button class="dgm" data-od ${f>0&&od(k)<5?'':'disabled'}>${od(k)>=5?'Odak dolu':f>0?'Odak ver':'Odak yok'}</button></div><div id="agac">${r}</div><div class="pnl"><div class="us">${us}</div></div>`;}
function haber(m,g){eski=g;$('#hab span').textContent=m;$('#hab').classList.add('ac');clearTimeout(hz);hz=setTimeout(kapaH,3500);}
function kapaH(){if(kok)$('#hab').classList.remove('ac');}
function ozAc(z){const p=ozKalan(),x=st().oz[z],ad=OZ[z][1].map(k=>B[k].ad);$('#ozp>div').innerHTML=`<h2>${OZ[z][0]} ${x}</h2><p>${ad[0]}, ${ad[1]} ve ${ad[2]} buna bağlı. Her puan üçünün de sınırını 40, hızını %8 artırır.</p><div class="iki"><button class="dgm dn" data-kapat>Kapat</button><button class="dgm" data-ozart="${z}" ${p>0&&x<10?'':'disabled'}>${x>=10?'En üstte':p>0?`${OZ[z][0]} ${x+1} yap`:'Özellik puanın yok'}</button></div>`;$('#ozp').classList.add('ac');}
function geri(){if($('#ozp').classList.contains('ac'))return $('#ozp').classList.remove('ac');kapaH();if(ek==='ayr'){sec=null;ek='tab';ciz();}else kapaEkran();}
const kop=()=>JSON.stringify(S.bc54),sakla=()=>{try{kaydet();}catch(e){}};
function tik(ev){const b=ev.target.closest&&ev.target.closest('button');if(ev.target.id==='ozp'||(b&&'kapat' in b.dataset))return $('#ozp').classList.remove('ac');if(!b||b.disabled)return;const D=b.dataset,q=st();
 if('geri' in D)geri();
 else if(D.be){kapaH();ac=D.be;sec=null;ek='ayr';ciz();}
 else if(D.oz)ozAc(D.oz);
 else if(D.ozart){const g=kop();if(ozKalan()<=0||q.oz[D.ozart]>=10)return;q.oz[D.ozart]++;$('#ozp').classList.remove('ac');ciz();haber(OZ[D.ozart][0]+' '+q.oz[D.ozart]+' oldu',g);sakla();}
 else if('od' in D){const g=kop();if(odKalan()<=0||od(ac)>=5)return;q.od[ac]=od(ac)+1;ciz();haber(B[ac].ad+' sınırı '+sinir(ac)+' oldu',g);sakla();}
 else if('gv' in D){sec=null;ciz();}
 else if(D.t){kapaH();sec={t:+D.t,y:D.y};ciz();}
 else if('sec' in D&&sec){const g=kop(),p=B[ac].y[sec.t%5][sec.y][0];if(yt(ac).length!==sec.t||de(ac)<(sec.t+1)*100)return;q.yt[ac]=[...yt(ac),sec.y];sec=null;ciz();haber(p+' seçildi',g);sakla();}
 else if('al' in D&&eski){S.bc54=JSON.parse(eski);eski=null;kapaH();ciz();sakla();}}

/* ---- oyuna bağlantı: düğme, rozet, küçük bildirim ---- */
let son=null;
function bildir(){if(!son||son.s!==S){son={s:S,n:{}};HEP.forEach(k=>son.n[k]=Math.floor(de(k)/100));return;}
 for(const k of HEP){const n=Math.floor(de(k)/100);if(n>son.n[k]&&bekler(k))toast(`${B[k].ad} ${n*100} oldu. Karakter → Beceriler'de yeni yetenek seçimi var.`);son.n[k]=n;}}
function rozet(e){const n=bildirim();let r=e.querySelector('.bc54r');if(!n){if(r)r.remove();return;}if(!r){r=document.createElement('i');r.className='bc54r';e.appendChild(r);}if(r.textContent!==String(n))r.textContent=n;}
if(typeof document!=='undefined'&&document.head&&document.createElement){const s=document.createElement('style');s.textContent='[data-bc54],#nav button[data-v="karakter"]{position:relative}#nav button .bc54r,.m289g button .bc54r{position:absolute!important;top:3px;right:6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#e0ad4e;color:#2a1405;font:700 12px/18px Georgia,serif!important;text-align:center;font-style:normal!important}#nav button .bc54r{right:calc(50% - 26px);top:0}';document.head.appendChild(s);}
function bagliyor(){if(typeof document==='undefined'||!document.querySelector)return;const nb=document.querySelector('#nav button[data-v="karakter"]');if(nb&&nb.querySelector)rozet(nb);
 if(UI.sekme==='karakter'&&document.querySelectorAll)document.querySelectorAll('.m289g button').forEach(b=>{const t=b.querySelector('b');if(b.dataset.bc54||(t&&t.textContent.trim()==='Beceriler')){b.removeAttribute('data-kr289');b.dataset.bc54='ac';rozet(b);}});}
bagla('render',f=>function(){const r=f.apply(this,arguments);try{if(typeof S!=='undefined'&&S&&S.ekran==='oyun'&&S.beceri){st();izle();bildir();bagliyor();}else if(host&&host.style.display!=='none')host.style.display='none';}catch(e){hata54(e);}return r;});
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-bc54]');if(b){ev.stopPropagation();ev.preventDefault();acEkran();}},true);
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&host&&host.style.display!=='none')geri();});}
window.__bc54={B,OZ,AD,v,pas,st,sinir,hiz,bekler,odKalan,ozKalan,seviye,ac:acEkran,kapa:kapaEkran,kok:()=>kok};
})();
