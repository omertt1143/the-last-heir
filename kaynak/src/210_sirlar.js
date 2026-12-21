/* ================= ADIM 210: SIRLAR (uzun soluklu yan hikâyeler) =================
   Ana hedeften koparmadan, birkaç hafta süren ve şehirden şehre iz sürdüren üç sır:
   1) Kara Tur'un Palası: efsane bir akıncının mezarına gömülen palayı bul (oyunun en güçlü silahı).
   2) Hâkimin ölümü: yirmi yıl önceki bir ölümü araştır, ipuçlarını topla, katili kendin bul (her oyunda katil değişir).
   3) Batık kadırganın hazinesi: yarım bir harita, bir liman, rakip korsanlar, dalış.
   Her adım yakın bir şehirde, belli bir mekânda (han, demirci, arka sokak...) bekler; Görevler listesinde yazar.
   Durum: S.sr210 = { <id>: {a:adım, c:şehir, gun:açılış günü, v:{...}, bitti} } */
(function(){
if(typeof window==='undefined'||window.__sr210)return;window.__sr210=1;
const R=()=>Math.random(),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const beceri=k=>{try{return S.beceri[k]||0;}catch(e){return 0;}};
const sans=k=>.35+cl(beceri(k)/1000,0,1)*.5;
const asker=()=>{try{return Math.floor(S.asker.sayi||0);}catch(e){return 0;}};
const nam=n=>{try{itibarEkle(n);}catch(e){S.itibar=(S.itibar||0)+n;}};
const lordIl=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+n,-100,100);};
const yaz=m=>{try{gunlukYaz(m);}catch(e){}};
const MEK={han:'Han',demirci:'Demirci',arka:'Arka sokak',lord:'Lord',m_ibadet:'İbadethane',kapi:'şehre varınca',banka:'Sarraf',pazar:'Pazar',tuccar:'Tüccar'};
const LIMAN=['istanbul','selanik','izmir','venedik','zara','kandiye','kefe','trabzon','napoli','cenova','marsilya','danzig','riga','konigsberg','azak'];
function mesafe(a,b){try{const A=CITIES[a],B=CITIES[b];const dx=(A.lon-B.lon)*Math.cos((A.lat+B.lat)/2*Math.PI/180),dy=A.lat-B.lat;return Math.sqrt(dx*dx+dy*dy);}catch(e){return 99;}}
function sehirSec(bas,r0,r1,havuz,haric){const L=(havuz||Object.keys(CITIES)).filter(c=>CITIES[c]&&c!==bas&&!(haric||[]).includes(c)).sort((a,b)=>mesafe(bas,a)-mesafe(bas,b));
 if(!L.length)return bas;const i=Math.min(L.length-1,r0+Math.floor(R()*(r1-r0+1)));return L[i];}
const ST=()=>{S.sr210=S.sr210||{};return S.sr210;};

/* ---------- efsane silah: ad ve güç ---------- */
try{const _ad=silahAd;silahAd=function(w){return w&&w.ad?`${w.ad} (kalite ${w.q})`:_ad.apply(this,arguments);};}catch(e){}

/* =================== 1) KARA TUR'UN PALASI =================== */
const PALA={id:'pala',ik:'🗡',ad:"Kara Tur'un Palası",
 basla:()=>S.gun>=12&&S.panel==='han',
 giris:{b:'🗡 Yaşlı akıncının hikâyesi',m:()=>`Ocak başında tek gözlü yaşlı bir akıncı oturuyor. Seni süzdükten sonra fısıldıyor: “Kara Tur Bey'i bilir misin? Hiç yenilmedi. Öldüğünde palasını da yanına gömdüler… Dımışk çeliği, kırk yıl körelmedi.” Koynundan mühürlü, yırtık bir mektup çıkarıyor. “Yarısı bende kaldı. Öbür yarısı nerede, bilmem.”`,
  s:[['📜 Mektubu al, izi sür','evet'],['🙄 Han masalı bunlar','hayir']]},
 adim:[
  {p:'demirci',yer:[1,4],bekle:3,ipucu:'Mühürdeki işareti tanıyacak bir demirci',
   b:'⚒ Mühürdeki işaret',m:()=>`Demirci mektubun mührüne uzun uzun bakıyor. “Bu çekiç işareti dedemin ustasına ait. Kara Tur Bey'in palasını o dövmüş. Kabzasını yapan usta da… bunu bilmek bedava değil, yiğidim.”`,
   s:()=>[[`💰 50 akçe ver`,'para',S.para<50],[`🗣 Dil dök (hitabet)`,'dil']],
   son:(k,v)=>{if(k==='para'){S.para-=50;return {m:'Demirci keseyi alıp yaklaşıyor: “Mektubun öbür yarısı bir yatakçının elinde. Arka sokaklarda bulursun onu.”',ileri:1};}
    if(R()<sans('hitabet')){try{kazan('hitabet',8);}catch(e){}return {m:'Lafı dedesinin ustalığına getiriyorsun; demirci gururlanıp anlatıyor: “Mektubun öbür yarısı bir yatakçının elinde. Arka sokaklarda bulursun onu.”',ileri:1};}
    S.para=Math.max(0,S.para-80);return {m:'Demirci güldü: “Lafla peynir gemisi yürümez.” 80 akçe saydın, sonunda anlattı: mektubun öbür yarısı bir yatakçının elinde, arka sokaklarda.',ileri:1};}},
  {p:'arka',yer:[3,8],bekle:4,ipucu:'Mektubun öbür yarısını tutan yatakçı',
   b:'🕶 Yatakçı',m:()=>`Loş bir köşede sıska bir adam, mektubun öbür yarısını parmaklarının arasında çeviriyor. “Kara Tur'un mezarını arayan çok oldu. Hiçbiri dönmedi.”`,
   s:()=>[[`💰 200 akçeye satın al`,'para',S.para<200],[`🤫 Fark ettirmeden araklat (iz sürme)`,'cal'],[`⚔ Adamlarınla sıkıştır (en az 10 asker)`,'ordu',asker()<10]],
   son:(k)=>{if(k==='para'){S.para-=200;return {m:'Mektup tamamlandı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    if(k==='ordu'){return {m:'Adamların kapıyı tutunca yatakçının dili çözüldü; mektubu masaya bıraktı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    if(R()<sans('izsurme')){try{kazan('izsurme',8);}catch(e){}return {m:'Bir kadeh dökülürken mektup çoktan senin koynundaydı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    S.can=Math.max(5,(S.can||50)-15);return {m:'Yakalandın! Yatakçının adamları seni sokağa attı (can −15). Bir dahaki gelişinde başka bir yol dene.',ileri:0};}},
  {p:'m_ibadet',yer:[1,5],bekle:3,ipucu:'Eski yazıyı okuyabilecek yaşlı imam',
   b:'🕌 Yaşlı imam',m:()=>`Ak sakallı imam mektubu gün ışığına tutuyor. “Bu eski bir yazı… Kara Tur Bey'in türbesi ${CA(ST().pala.v.son)} kapısının dışında, servilerin arasında. Ama dikkat et evlat, mezar soyguncuları da bu türbeyi arıyor.”`,
   pre:st=>{st.v.son=sehirSec(S.sehir,2,7);},
   s:()=>[[`🤲 Sadaka bırak (30 akçe, nam +)`,'sadaka',S.para<30],['🙏 Teşekkür et, yola çık','tamam']],
   son:(k)=>{if(k==='sadaka'){S.para-=30;nam(20);}return {m:`Türbe ${CA(ST().pala.v.son)} kapısının dışında. Gece gitmek en iyisi.`,ileri:1,hedef:ST().pala.v.son};}},
  {p:'kapi',sabit:1,bekle:2,ipucu:'Servilerin arasındaki türbe',
   b:'⚱ Kara Tur Bey türbesi',m:()=>`Gece. Servilerin arasındaki türbenin kapısı aralık… İçeride fener ışığı ve kürek sesleri var: mezar soyguncuları senden önce gelmiş! Üç kişiler; biri palanın kınını çoktan çıkarmış.`,
   s:()=>[['⚔ Üstlerine yürü (dövüş)','dovus'],[`🛡 Adamlarınla kuşat (en az 10 asker)`,'ordu',asker()<10],['🗣 “Bu türbe lanetli!” diye korkut (hitabet)','korkut']],
   son:(k)=>{let ok=false,m='';
    if(k==='ordu'){ok=true;m='Adamların türbeyi sarınca soyguncular kürekleri bırakıp karanlığa kaçtı.';}
    else if(k==='dovus'){ok=R()<sans('dovus')+.1;try{kazan('dovus',10);}catch(e){}m=ok?'Fenerin ışığında kılıçlar çaştı; üçü de toprağa serildi.':'';}
    else{ok=R()<sans('hitabet');m=ok?'Sesin türbenin kubbesinde yankılandı; soyguncular ne olduğunu anlamadan kaçtı.':'';}
    if(!ok){S.can=Math.max(5,(S.can||50)-20);return {m:'Soyguncular seni yaraladı ve kaçtılar, ama palayı bulamadılar; hâlâ içeride bir yerde (can −20). Yaraların iyileşince tekrar gel.',ileri:0};}
    const w={t:'pala',q:115,m:'dimisk',ad:"Kara Tur'un Palası"};S.kiliclar=S.kiliclar||[];S.kiliclar.push(w);nam(250);
    try{akisEkle(`${S.ad||'Bir yiğit'}, Kara Tur Bey'in kayıp palasını buldu.`);}catch(e){}
    return {m:`${m} Taş sandukanın altından kırk yıldır körelmeyen Dımışk çeliğini çıkarıyorsun: 🗡 Kara Tur'un Palası (kalite 115) artık senin. Çantana koydun; envanterden kuşanabilirsin. Nam +250.`,ileri:1};}}
 ]};

/* =================== 2) HÂKİMİN ÖLÜMÜ =================== */
const SUC={katip:'kâtip Yusuf',tuccar:'kayınbirader tüccar Hasan',seyis:'seyis Ali'};
const OLUM={id:'olum',ik:'🔎',ad:'Hâkimin ölümü',
 basla:()=>S.gun>=40&&S.panel==='han',
 kur:st=>{st.v.suc=['katip','tuccar','seyis'][Math.floor(R()*3)];st.v.ev=S.sehir;},
 giris:{b:'🔎 Siyahlar içinde bir kadın',m:()=>`Siyahlar giymiş bir kadın masana oturuyor. “Babam, bu şehrin eski hâkimiydi. Yirmi yıl önce attan düşüp öldü dediler. İnanmadım. Babam çocukluğundan beri at üstündeydi.” Gözleri dolu. “Sen yabancısın, kimseye borcun yok. Gerçeği bul… karşılığını veririm.”`,
  s:[['🔎 Araştırmayı üstlen','evet'],['😔 Geçmişi deşmek bana düşmez','hayir']]},
 adim:[
  {p:'lord',sabit:1,ev:1,bekle:2,ipucu:'Lordun divanındaki eski kayıtlar',
   b:'📜 Divan kayıtları',m:()=>`Divan kâtibi tozlu bir defteri açıyor. Ölüm kaydı kısa: “Atından düştü.” Ama bir alt satırda başka bir not var: atın ertesi sabah ahırda sapasağlam bulunduğu… ve seyis Ali'nin aynı hafta şehirden ayrıldığı.`,
   s:()=>[['📝 Not al','tamam']],
   pre:st=>{st.v.b=sehirSec(st.v.ev,1,4);},
   son:()=>({m:`Seyis Ali'nin izini sürmen gerek. Duyduğuna göre ${ekTR(CA(ST().olum.v.b),'de')} bir handa çalışıyor.`,ileri:1,hedef:ST().olum.v.b})},
  {p:'han',sabit:1,bekle:3,ipucu:'Eski seyis Ali',
   b:'🐎 Eski seyis',m:()=>{const v=ST().olum.v;return v.suc==='seyis'
    ?`Yaşlı seyis seni görünce yüzü kül gibi oluyor. “O gece Efendi'yi hiç görmedim!” diyor… ama az sonra atı kendi eliyle eyerlediğini anlatıyor. Söyledikleri birbirini tutmuyor. Sofrada kâtip Yusuf'la tüccar Hasan'ın olduğunu da ekliyor.`
    :`Yaşlı seyis içini çekiyor. “Efendi attan düşmedi. Akşam sofradan kalkınca fenalaştı, onu yatağına ben taşıdım. Sofrada kâtip Yusuf'la kayınbiraderi tüccar Hasan vardı. Sabah ‘atı sen ürküttün’ diye beni suçlayacaklardı… kaçtım.”`;},
   s:()=>[['📝 Not al','tamam'],['💰 Ağzı sıkı dursun diye 20 akçe ver','para',S.para<20]],
   pre:st=>{st.v.c3=sehirSec(st.v.ev,1,5,null,[st.v.b]);},
   son:k=>{if(k==='para')S.para-=20;return {m:`Para izi her şeyi söyler. ${CA(ST().olum.v.c3)} sarrafının eski defterlerine bakmalısın.`,ileri:1,hedef:ST().olum.v.c3};}},
  {p:'banka',sabit:1,bekle:3,ipucu:'Sarrafın eski defterleri',
   b:'💰 Sarrafın defterleri',m:()=>{const v=ST().olum.v;const T={
    tuccar:'Tüccar Hasan ölümden bir ay önce hâkime yüklü bir borç senedi imzalamış. Ölümden sonra o senet hiç tahsil edilmemiş; senet kayıp.',
    katip:'Kâtip Yusuf adına, ölümden üç gün sonra, kimden geldiği yazılmayan büyük bir para yatırılmış. Bir kâtibin yıllık maaşının on katı.',
    seyis:'Seyis Ali ölümden bir hafta sonra başka bir şehirde dört at satın almış. Bir seyisin böyle parası olmaz.'};
    return `Sarraf, akçe karşılığında eski defterleri açıyor. ${T[v.suc]} Ötekilerin hesaplarında olağan dışı bir şey yok.`;},
   s:()=>[[`💰 Defterler için 60 akçe öde`,'para',S.para<60],['🗣 Sarrafı ikna et (ticaret)','dil']],
   son:(k)=>{if(k==='para')S.para-=60;else if(R()>sans('ticaret')){S.para=Math.max(0,S.para-100);}else{try{kazan('ticaret',6);}catch(e){}}
    return {m:`Bir iz daha kaldı: hâkimi öldüren zehir. ${ekTR(CA(ST().olum.v.ev),'in')} arka sokaklarındaki yaşlı aktar o zehri kime sattığını hatırlayabilir.`,ileri:1,hedef:ST().olum.v.ev};}},
  {p:'arka',sabit:1,ev:1,bekle:2,ipucu:'Zehri satan yaşlı aktar',
   b:'🌿 Yaşlı aktar',m:()=>{const v=ST().olum.v;const T={
    katip:'parmakları mürekkep lekeliydi, kaftanının yeninde kalem yarığı vardı',
    tuccar:'sırtında ipek kaftan, parmaklarında yüzükler vardı; Halep sabunu kokuyordu',
    seyis:'üstü at kokuyordu, çizmeleri nal tozundan griydi'};
    return `Aktar kapıyı kapatıp sesini alçaltıyor. “Yirmi yıl oldu ama unutmadım. O zehri bir gece biri aldı. Yüzünü örtmüştü… ama ${T[v.suc]}.”`;},
   s:()=>[['📝 Not al','tamam']],
   son:()=>({m:`Artık her şey elinde. ${CA(ST().olum.v.ev)} lordunun huzuruna çık ve suçluyu söyle.`,ileri:1})},
  {p:'lord',sabit:1,ev:1,bekle:1,ipucu:'Lordun huzurunda suçluyu söyle',
   b:'⚖ Huzurda',m:()=>`Lordun huzurunda hâkimin kızı da var. Bütün gözler sende. Kayıtlar, seyisin anlattıkları, sarrafın defteri, aktarın sözleri… Hâkimi kim öldürdü?`,
   s:()=>[['✒ Kâtip Yusuf','katip'],['💍 Tüccar Hasan','tuccar'],['🐎 Seyis Ali','seyis']],
   son:(k)=>{const v=ST().olum.v,c=v.ev;
    if(k===v.suc){nam(300);lordIl(c,20);S.para+=500;try{akisEkle(`${ekTR(CA(c),'de')} yirmi yıllık bir cinayet çözüldü.`);}catch(e){}
     return {m:`${SUC[k]} önce inkâr etti, sonra dizlerinin üstüne çöktü. Yirmi yıllık sır çözüldü. Hâkimin kızı ağlayarak elini öptü ve babasının 500 akçelik kesesini sana verdi. ${CA(c)} lordu sana minnettar (ilişki +20, nam +300).`,ileri:1};}
    nam(-40);lordIl(c,-10);return {m:`${SUC[k]} suçsuzluğunu kanıtladı. Asıl suçlu ${SUC[v.suc]} idi; telaşından kendini ele verdi, ama hâkimin gözünde küçük düştün (lord ilişkisi −10). Hâkimin kızı yine de teşekkür etti: “En azından gerçeği öğrendim.”`,ileri:1};}}
 ]};

/* =================== 3) BATIK KADIRGANIN HAZİNESİ =================== */
const HAZ={id:'hazine',ik:'🗺',ad:'Batık kadırganın hazinesi',
 basla:()=>S.gun>=90&&S.panel==='pazar'&&LIMAN.includes(S.sehir),
 kur:st=>{st.v.c1=sehirSec(S.sehir,0,3,LIMAN);},
 giris:{b:'🗺 Sarhoş bir gemici',m:()=>`İskele tarafından gelen sarhoş bir gemici koluna yapışıyor. “Ağam… otuz yıl önce bir kadırga battı, ambarı altın doluydu! Harita bende.” Koynundan tuzlu suyla lekelenmiş, yarım bir harita çıkarıyor. “Yüz akçe ver, senin olsun.”`,
  s:()=>[[`💰 100 akçeye haritayı al`,'evet',S.para<100],['🍶 Sarhoş zırvası','hayir']],para:100},
 adim:[
  {p:'han',sabit:1,bekle:3,ipucu:'Kıyıyı tanıyacak yaşlı bir reis',
   pre:st=>{},
   b:'⚓ Yaşlı reis',m:()=>`Yaşlı bir reis haritayı görünce gözlerini kısıyor. “Bu kıyıyı bilirim. Burada battıysa yerini ancak ben bulurum. Hazinenin dörtte biri benim olursa, dalışta yanında olurum.”`,
   s:()=>[['🤝 Anlaş: dörtte bir onun','ortak'],['🙅 Hepsi benim','yalniz']],
   son:(k)=>{const st=ST().hazine;st.v.ortak=k==='ortak';st.v.c2=sehirSec(S.sehir,1,5,LIMAN,[st.v.c1]);
    return {m:`${k==='ortak'?'Reis elini sıkıyor. ':''}Bir söylenti var: aynı haritanın öbür yarısı ${CA(st.v.c2)} arka sokaklarında, bir korsanın elinde.`,ileri:1,hedef:st.v.c2};}},
  {p:'arka',sabit:1,bekle:3,ipucu:'Haritanın öbür yarısı: bir korsan',
   b:'🏴‍☠️ Korsan',m:()=>`Kulağı kesik bir korsan, haritanın öbür yarısını bıçağının ucunda tutuyor. “Sen de mi o kadırgayı arıyorsun? Ya parayı sayarsın, ya da bıçağımla tanışırsın.”`,
   s:()=>[[`💰 150 akçe öde`,'para',S.para<150],['⚔ Bıçağıyla tanış (dövüş)','dovus'],['🎲 Zarla oyna: kazanan alır','zar']],
   son:(k)=>{const st=ST().hazine;let ok=true,m='';
    if(k==='para'){S.para-=150;m='Korsan parayı dişleyip haritayı fırlattı.';}
    else if(k==='dovus'){ok=R()<sans('dovus')+.1;try{kazan('dovus',8);}catch(e){}m=ok?'Kısa bir boğuşma… korsan yerde, harita sende.':'';}
    else{ok=R()<.5;m=ok?'Zarlar altı-altı geldi! Korsan küfrederek haritayı bıraktı.':'';}
    if(!ok){S.can=Math.max(5,(S.can||50)-10);S.para=Math.max(0,S.para-50);return {m:'Kaybettin; korsan keseni de hafifletti (can −10, −50 akçe). Haritayı hâlâ elinde tutuyor; sonra tekrar dene.',ileri:0};}
    st.v.c3=sehirSec(S.sehir,0,3,null,[]);return {m:`${m} İki yarım birleşince kıyı belli oluyor. Dalış için sağlam halat ve demir çan gerek; ${CA(st.v.c3)} demircisi yapabilir.`,ileri:1,hedef:st.v.c3};}},
  {p:'demirci',sabit:1,bekle:2,ipucu:'Dalış çanı ve halat',
   b:'🔔 Dalış çanı',m:()=>`Demirci haritaya bakıp başını sallıyor. “Demir çan, kurşun ağırlık, kenevir halat… Üç günde çıkarırım. 200 akçe.”`,
   s:()=>[[`💰 200 akçe öde`,'para',S.para<200],['⚒ Kendin dök (zanaat)','zanaat']],
   son:(k)=>{const st=ST().hazine;if(k==='para')S.para-=200;else{if(R()<sans('zanaat')){try{kazan('zanaat',10);}catch(e){}}else{S.para=Math.max(0,S.para-120);}}
    st.v.c4=st.v.c1;return {m:`Çan hazır. Kadırga ${CA(st.v.c4)} açıklarında yatıyor; şehir kapısından kıyıya inmelisin.`,ileri:1,hedef:st.v.c4};}},
  {p:'kapi',sabit:1,bekle:3,ipucu:'Kıyıda dalış',
   b:'🌊 Dalış',m:()=>`Kayık sallanıyor. ${ST().hazine.v.ortak?'Yaşlı reis halatı tutuyor: “Batık tam altımızda.”':'Yalnızsın; dalga sert.'} Çan yavaş yavaş karanlığa iniyor…`,
   s:()=>[['🌊 Dal!','dal']],
   son:()=>{const st=ST().hazine;const ok=st.v.ortak||R()<.6;
    if(!ok){S.can=Math.max(5,(S.can||50)-10);return {m:'Kumun içinde sadece çürümüş kalaslar… Yanlış yere daldın (can −10). Birkaç gün sonra başka bir noktayı dene.',ileri:0};}
    const top=3000+Math.round(Math.min(4000,(S.itibar||0)*.2));const pay=st.v.ortak?Math.round(top*.75):top;S.para+=pay;nam(150);
    try{akisEkle(`${S.ad||'Bir maceracı'}, otuz yıllık batık kadırganın hazinesini çıkardı.`);}catch(e){}
    return {m:`Çan bir sandığa çarptı! Paslı kapak açılınca altın sikkeler ışıldıyor. ${st.v.ortak?`Reisin payını (${fk(top-pay)}) verdikten sonra `:''}${fk(pay)} akçe senin. Nam +150.`,ileri:1};}}
 ]};

const SIRLAR=[PALA,OLUM,HAZ];
const sirBul=id=>SIRLAR.find(x=>x.id===id);
function hedefKur(s,st){const A=s.adim[st.a];if(!A)return;if(A.pre)try{A.pre(st);}catch(e){}
 if(st.hedef){st.c=st.hedef;st.hedef=null;}else if(A.ev)st.c=st.v.ev;else if(!A.sabit||!st.c)st.c=sehirSec(st.c||S.sehir,A.yer?A.yer[0]:1,A.yer?A.yer[1]:4);
 st.gun=S.gun;st.bil=0;}
function aktif(){return SIRLAR.filter(s=>{const st=ST()[s.id];return st&&!st.bitti&&st.a>=0;});}

/* ---------- Görevler listesi ---------- */
window.__sir210=function(){const L=[];try{aktif().forEach(s=>{const st=ST()[s.id],A=s.adim[st.a];if(!A)return;const kal=Math.max(0,(A.bekle||0)-(S.gun-st.gun));
 L.push({ik:s.ik,b:`Sır · ${s.ad} · ${st.a+1}/${s.adim.length}`,m:`${CA(st.c)} · ${MEK[A.p]||A.p}`,ip:A.ipucu+(kal?` (${kal} gün sonra)`:'')});});}catch(e){}return L;};

/* ---------- tetik ---------- */
function bekleyen(){if(!S||S.ekran!=='oyun'||S.mod!=='sehir')return null;const PN=S.panel||((UI.sekme||'harita')==='harita'?'kapi':'');if(!PN)return null;
 for(const s of SIRLAR){const st=ST()[s.id];
  if(!st){if(!aktif().length&&S.gun-(S.sr210son||-99)>=20&&s.basla())return {s,giris:1};continue;}
  if(st.bitti||st.a<0){if(st.a<0&&S.gun-st.gun>=30&&!aktif().length&&s.basla())return {s,giris:1};continue;}
  const A=s.adim[st.a];if(A&&S.sehir===st.c&&PN===A.p&&S.gun-st.gun>=(A.bekle||0))return {s,A,st};}
 return null;}
function sec(s,giris,k){const st0=ST()[s.id];
 if(giris){if(k==='hayir'){ST()[s.id]={a:-1,gun:S.gun,v:{}};return 'İçinden “boş ver” diyorsun. Belki başka bir gün…';}
  if(s.giris.para){if(S.para<s.giris.para)return null;S.para-=s.giris.para;}
  const st={a:0,c:null,gun:S.gun,v:{}};ST()[s.id]=st;if(s.kur)s.kur(st);if(s.id==='hazine')st.hedef=st.v.c1;hedefKur(s,st);
  yaz(`${s.ik} Yeni bir sır: ${s.ad}`);return `${s.ik} Yeni bir sır: “${s.ad}”. İlk iz ${ekTR(CA(st.c),'de')}, ${(MEK[s.adim[0].p]||s.adim[0].p).toLowerCase()} tarafında. Görevler listende yazıyor; acele yok, yolun düştüğünde uğra.`;}
 const A=s.adim[st0.a];const r=A.son(k,st0.v)||{m:''};
 if(r.ileri){st0.a++;if(r.hedef)st0.hedef=r.hedef;if(st0.a>=s.adim.length){st0.bitti=1;S.sr210son=S.gun;yaz(`${s.ik} Sır çözüldü: ${s.ad}`);return r.m+`\n\n✅ “${s.ad}” tamamlandı.`;}hedefKur(s,st0);
  const B=s.adim[st0.a];return r.m+`\n\n➡ Sıradaki iz: ${CA(st0.c)} · ${MEK[B.p]||B.p}`;}
 st0.gun=S.gun;return r.m;}
window.__sir210f={SIRLAR,ST,bekleyen,sec,hedefKur,mesafe};

if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#sr210{position:fixed;inset:0;z-index:9735;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#sr210 .k{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8);box-shadow:0 0 0 3px rgba(201,162,39,.12)}
#sr210 small{display:block;text-align:center;opacity:.7;font-size:12px;letter-spacing:.06em}
#sr210 h3{margin:2px 0 6px;text-align:center;font-size:20px}#sr210 p{font-size:14.5px;line-height:1.5;margin:6px 0 12px;font-style:italic}
#sr210 .b{display:flex;flex-direction:column;gap:7px}#sr210 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px}
#sr210 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ov(h){let o=document.getElementById('sr210');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sr210';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
let SIMDI=null;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sr]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(!SIMDI)return;
 let m=null;try{m=sec(SIMDI.s,SIMDI.giris,b.dataset.sr);}catch(e){if(window.console)console.error('sr210',e);}if(m==null)return;
 SIMDI=null;ov(null);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.tanis||S.hanciKonus||S.dugun||document.getElementById('bl208'));
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 const B=S&&S.ekran==='oyun'&&!mesgul()?bekleyen():null;
 if(!B){SIMDI=null;ov(null);}
 else{SIMDI=B;const s=B.s;let b,m,ss;if(B.giris){b=s.giris.b;m=s.giris.m();ss=typeof s.giris.s==='function'?s.giris.s():s.giris.s;}else{b=B.A.b;m=B.A.m();ss=B.A.s();}
  ov(`<div class="k"><small>${s.ik} SIR · ${esc(s.ad.toLocaleUpperCase('tr'))}${B.giris?'':` · ${B.st.a+1}/${s.adim.length}`}</small><h3>${esc(b)}</h3><p>${esc(m)}</p><div class="b">${ss.map(([t,k,d])=>`<button data-sr="${k}" ${d?'disabled':''}>${esc(t)}</button>`).join('')}</div></div>`);}
 /* şehre varınca bir kez hatırlat */
 if(S&&S.ekran==='oyun'&&S.mod==='sehir'){aktif().forEach(s=>{const st=ST()[s.id],A=s.adim[st.a];if(A&&st.c===S.sehir&&!st.bil&&S.gun-st.gun>=(A.bekle||0)){st.bil=1;try{toast(`${s.ik} ${s.ad}: burada bir iz var · ${MEK[A.p]||A.p}`);}catch(e){}}});}
}catch(e){if(window.console)console.error('sr210 ui',e);}return x;};
})();
