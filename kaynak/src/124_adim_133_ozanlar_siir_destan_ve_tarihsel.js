/* ================= ADIM 133: OZANLAR, ŞİİR, DESTAN ve TARİHSEL HABERLER ================= */
(function(){
if(typeof window==='undefined'||window.__ozan133)return;window.__ozan133=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const O=()=>{S.oz133=S.oz133||{bil:{},des:[],oku:{},din:{},hab:{}};const o=S.oz133;o.bil=o.bil||{};o.des=o.des||[];o.oku=o.oku||{};o.din=o.din||{};o.hab=o.hab||{};return o;};
const yil=()=>{try{return Math.floor(yilNow());}catch(e){return 1551;}};
const d1550=()=>!S.donem||S.donem==='d1550';
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* Gerçek eserler: sözleri koda gömülmez; ozet kendi cümlelerimizle. Sözleri eklemek için window.OZAN_METIN={id:'...'} */
const ESER=[
 {id:'leyla',ad:'Leyla vü Mecnun',sair:'Fuzûlî',yil:1535,cul:['osm','saf','kir'],tur:'ask',q:3,ozet:'Çölde Leyla’ya duyduğu aşkla aklını yitiren Mecnun’un hasreti; kavuşmayan âşıkların en ünlü hikâyesi.',not:'Fuzûlî Bağdat’ta yaşıyor; şiirleri Anadolu’dan İran’a dillerde.'},
 {id:'su',ad:'Su Kasidesi',sair:'Fuzûlî',yil:1540,cul:['osm','saf'],tur:'lord',q:3,ozet:'Suyun her hâlini bir yüce kişiye övgüye çeviren, ağır ve görkemli bir kaside.',not:'Kaside, bir devlet adamını övmek için yazılan törensel şiir türüdür.'},
 {id:'muhibbi',ad:'Muhibbî Gazelleri',sair:'Sultan Süleyman (Muhibbî)',yil:1520,cul:['osm','kir'],tur:'lord',q:3,ozet:'Padişahın “Muhibbî” mahlasıyla yazdığı gazeller; taht sahibinin gönül ve ayrılık duyguları.',not:'Kanuni, saray şairlerine bizzat kulak verir ve kendisi de divan sahibidir.'},
 {id:'mihri',ad:'Mihrî Hatun’un Gazelleri',sair:'Mihrî Hatun',yil:1500,cul:['osm','kir'],tur:'ask',q:2,ozet:'Amasyalı kadın şairin cesur, kendinden emin aşk gazelleri.',not:'Mihrî Hatun Amasyalıdır; dönemin en tanınmış kadın şairlerindendir.'},
 {id:'cem',ad:'Cem Sultan Divanı',sair:'Cem Sultan',yil:1495,cul:['osm','kir','saf'],tur:'ask',q:2,ozet:'Tahtı kardeşine kaptıran, sürgünde ölen şehzadenin gurbet ve gönül yangını.',not:'Cem Sultan II. Bayezid’in kardeşidir; yıllarca Avrupa’da rehin tutuldu.'},
 {id:'yunus',ad:'Yunus Emre İlahileri',sair:'Yunus Emre',yil:1320,cul:['osm','kir','saf'],tur:'halk',q:1,ozet:'Sevgi, hoşgörü ve gönül birliğini anlatan sade ve derin halk ilahileri.',not:'Yunus’un dizeleri tekkelerde ve köy odalarında yüz yıllardır okunur.'},
 {id:'pir',ad:'Pir Sultan Abdal Nefesleri',sair:'Pir Sultan Abdal',yil:1540,cul:['osm','saf','kir'],tur:'halk',q:2,isyan:1,ozet:'Zulme baş kaldıran, halkın yanında duran ateşli nefesler.',not:'Sivas yöresinde Pir Sultan, Kızılbaş inancının sevilen ozanıdır; devlet bu sesten rahatsızdır.'},
 {id:'dede',ad:'Dede Korkut Hikâyeleri',sair:'Dede Korkut (anonim)',yil:1400,cul:['osm','saf','kir'],tur:'yigit',q:2,ozet:'Oğuz beylerinin yiğitlik, kan davası ve ata sözleriyle örülü destan hikâyeleri.',not:'Dede Korkut anlatıları Oğuz boylarının hafızasıdır.'},
 {id:'battal',ad:'Battalnâme',sair:'Anonim',yil:1300,cul:['osm','kir'],tur:'yigit',q:1,ozet:'Seyyid Battal Gazi’nin Bizans sınırındaki kahramanlıkları.',not:'Gaziler ve akıncılar bu hikâyeyi çadır başlarında dinler.'},
 {id:'hafiz',ad:'Hâfız Divanı',sair:'Hâfız-ı Şîrâzî',yil:1390,cul:['saf','osm','kir'],tur:'ask',q:3,ozet:'Şiraz bahçelerinde şarap, güzel ve gönül üzerine ince gazeller.',not:'Hâfız’ın şiirleri İran’da fal gibi açılıp okunur.'},
 {id:'sehname',ad:'Şehnâme',sair:'Firdevsî',yil:1010,cul:['saf','osm'],tur:'yigit',q:3,ozet:'Rüstem’in ve eski İran şahlarının destansı tarihi.',not:'Firdevsî’nin Şehnâme’si Safevi ve Osmanlı sarayında okunur.'},
 {id:'hatayi',ad:'Hatâyî Şiirleri',sair:'Şah İsmail (Hatâyî)',yil:1510,cul:['saf'],tur:'halk',q:2,isyan:1,ozet:'Safevi kurucusunun Türkçe şiirleri; Kızılbaş gazilerin sesi.',not:'Şah İsmail 1524’te öldü; oğlu Şah Tahmasp tahtta.'},
 {id:'nevai',ad:'Hamse',sair:'Ali Şîr Nevâî',yil:1485,cul:['kir','osm','saf'],tur:'lord',q:2,ozet:'Çağatay Türkçesiyle yazılan beş mesnevi; Türk dilinin ağırlığını anlatır.',not:'Nevâî Herat’ta 1501’de öldü; Türkçeyi Farsça kadar ince olarak savundu.'},
 {id:'canzo',ad:'Canzoniere',sair:'Francesco Petrarca',yil:1374,cul:['ita','ven','fra','alm','leh'],tur:'ask',q:3,ozet:'Laura’ya duyulan karşılıksız aşkı işleyen soneler.',not:'Soneler İtalya’da tüm şairlerin örneğidir; matbaayla her yere yayılıyor.'},
 {id:'orlando',ad:'Çılgın Orlando',sair:'Ludovico Ariosto',yil:1516,cul:['ita','ven','fra','alm','leh'],tur:'yigit',q:3,ozet:'Şövalye Orlando’nun aşk yüzünden aklını yitirmesi ve Şarlman’ın savaşları.',not:'Ariosto 1533’te öldü; Orlando Furioso soylu salonlarında okunur.'},
 {id:'dante',ad:'İlahi Komedya',sair:'Dante Alighieri',yil:1320,cul:['ita','ven','fra','alm','leh'],tur:'halk',q:2,ozet:'Cehennem, Araf ve Cennet’te bir ruhun yolculuğu.',not:'Dante’nin eseri İtalyanca yazıldığı için halk da okur.'},
 {id:'bembo',ad:'Rime',sair:'Pietro Bembo',yil:1530,cul:['ita','ven'],tur:'lord',q:2,ozet:'Dilin inceliğini ve aşkın zarafetini öven soylu soneler.',not:'Bembo Venedik’in ünlü edibidir; kardinal oldu.'},
 {id:'roland',ad:'Roland Destanı',sair:'Anonim',yil:1100,cul:['fra'],tur:'yigit',q:2,ozet:'Roncevaux geçidinde Roland’ın ihanete uğrayıp ölümüne direnişi.',not:'Şövalyelik hikâyelerinin en eskisi sayılır.'},
 {id:'ronsard',ad:'Odalar',sair:'Pierre de Ronsard',yil:1550,cul:['fra'],tur:'lord',q:3,ozet:'Antik yöntemle yazılmış, soylulara ve aşka seslenen yeni Fransız ode’leri.',not:'Ronsard ve Pléiade 1549’dan beri Fransız şiirini yeniliyor.'},
 {id:'villon',ad:'Büyük Ahit',sair:'François Villon',yil:1461,cul:['fra'],tur:'ask',q:2,ozet:'Hırsız şairin ölüm, yoksulluk ve kaybedilmiş aşk üzerine alaylı vasiyeti.',not:'Villon sokak şairi ve haydut diye anılır.'},
 {id:'nibe',ad:'Nibelungenlied',sair:'Anonim',yil:1200,cul:['alm'],tur:'yigit',q:2,ozet:'Siegfried’in ölümü ve Kriemhild’in öç yemini.',not:'Alman soyluları bu destanı kış gecelerinde dinler.'},
 {id:'hans',ad:'Meisterlieder',sair:'Hans Sachs',yil:1520,cul:['alm'],tur:'halk',q:2,ozet:'Nürnberg esnafının gündelik hayatını ve aksak yönlerini anlatan şarkılar.',not:'Hans Sachs Nürnberg’de ayakkabıcı ve Meistersinger’dir.'},
 {id:'walther',ad:'Minnesang Şarkıları',sair:'Walther von der Vogelweide',yil:1200,cul:['alm'],tur:'ask',q:2,ozet:'Saray aşkının ve şövalyelerin incelikli şarkıları.',not:'Walther orta çağın en ünlü Alman ozanıdır.'},
 {id:'ilya',ad:'İlya Muromets Bilinası',sair:'Anonim (bilina)',yil:1200,cul:['mos'],tur:'yigit',q:2,ozet:'Otuz yıl yatalak kalan İlya’nın Kiev knezini kurtaran kahramanlığı.',not:'Bilinalar Rus köylerinde ve sarayda gezgin ozanlarca söylenir.'},
 {id:'dobrynya',ad:'Dobrinya Nikitiç Bilinası',sair:'Anonim (bilina)',yil:1200,cul:['mos'],tur:'yigit',q:2,ozet:'Yılan Gorınıç’ı yenen bogatırın hikâyesi.',not:'Moskova’da bilina söyleyenler halkın sevgilisidir.'},
 {id:'zadon',ad:'Zadonşçina',sair:'Anonim',yil:1390,cul:['mos'],tur:'lord',q:2,ozet:'1380 Kulikovo zaferini ve Dimitri Donskoy’u öven savaş şiiri.',not:'Moskova knezleri Tatar boyunduruğunu kıran zaferleri severek anar.'},
 {id:'bogu',ad:'Bogurodzica',sair:'Anonim',yil:1250,cul:['leh'],tur:'lord',q:2,ozet:'Meryem’e yakarış; Polonya şövalyelerinin savaştan önce söylediği ilahi.',not:'Bogurodzica Grunwald’da bile söylenmiş sayılır.'},
 {id:'rej',ad:'Mezmurlar Kitabı (Rej)',sair:'Mikołaj Rej',yil:1546,cul:['leh'],tur:'halk',q:1,ozet:'Mezmurları Lehçeye çeviren, halkın dilinde yazan ilk büyük şair.',not:'Rej Lehçe edebiyatın babası sayılır.'}
];
const BAKI={id:'baki',ad:'Baki’nin Gazelleri',sair:'Bâkî',yil:1555,cul:['osm'],tur:'ask',q:3,ozet:'Genç şairin ince, ahenkli, İstanbul zarafetli gazelleri.',not:'Bâkî 1526 doğumludur; sarayda adı yükseliyor.'};
ESER.push(BAKI);
const ADLAR={osm:['Kul Yadigâr','Dede Sefil','Âşık Derviş'],saf:['Âşık Gülbaz','Dede Hüsrev','Saz Kerem'],kir:['Dede Yadigâr','Tuğrul Âşık','Saz Nogay'],ita:['Maestro Lorenzo','Messer Tommaso','Cantore Piero'],ven:['Maestro Zuan','Messer Bortolo','Cantastorie Nane'],fra:['Jongleur Gautier','Ménestrel Aimery','Trouvère Colin'],alm:['Spielmann Konrad','Meister Jörg','Sänger Hans'],mos:['Skomorokh Danila','Gusliar Fyodor','Kalika Mitya'],leh:['Śpiewak Mikołaj','Lutnik Jan','Bard Stach']};
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const ozanSehirler=()=>Object.keys(CITIES).filter((c,i)=>i%5===1||i%5===3);
const ozVar=c=>ozanSehirler().indexOf(c);
function bards(c){const idx=ozVar(c);if(idx<0)return [];const k=kul(c),Y=yil(),pool=ESER.filter(e=>e.cul.indexOf(k)>=0&&(!d1550()||e.yil<=Y));
 const sira=['lord','ask','yigit'],kul3=[],nm=ADLAR[k]||ADLAR.osm;
 for(let i=0;i<3;i++){let p=pool.filter(e=>e.tur===sira[i]&&kul3.indexOf(e)<0);if(!p.length)p=pool.filter(e=>kul3.indexOf(e)<0);if(!p.length)break;const e=p[(idx+i)%p.length];kul3.push(e);}
 return kul3.map((e,i)=>({ad:nm[i%nm.length],e,fiyat:[0,140,220,320][e.q]||200}));}
const TURAD={lord:'saray övgüsü',ask:'aşk şiiri',yigit:'yiğitlik destanı',halk:'halk türküsü'};
const kisaMetin=e=>{const t=window.OZAN_METIN&&window.OZAN_METIN[e.id];return t?String(t):'';};
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
/* tarihsel haberler */
const TARIH=[
 [1552,1566,'Moskova Çarı IV. İvan, Kazan Hanlığı’nı aldı (1552); Volga artık Rus suyu.'],
 [1556,1566,'Astrahan Hanlığı da Rus eline geçti (1556); Hazar yolu Moskova’ya açıldı.'],
 [1547,1566,'Moskova Büyük Prensi İvan “Çar” unvanını aldı (1547).'],
 [1555,1566,'Augsburg Dini Barışı (1555): Alman prensleri kendi mezheplerini seçecek.'],
 [1545,1563,'Trento Konsili toplanıyor; Katolik kilisesi Luther’e cevabını arıyor.'],
 [1558,1566,'İngiltere’de I. Elizabeth tahta çıktı (1558).'],
 [1556,1566,'V. Karl tahttan çekildi (1556); imparatorluğu kardeşi Ferdinand ile oğlu Felipe arasında bölündü.'],
 [1543,1566,'Kopernik, Dünya’nın Güneş’in çevresinde döndüğünü yazan kitabını bastırdı (1543); çoğu kişi buna gülüyor.'],
 [1543,1566,'Vesalius, insan vücudunu kesip çizdiği kitabını yayımladı (1543); hekimler Galenos’u yeniden tartışıyor.'],
 [1541,1566,'Budin 1541’de Osmanlı’ya katıldı; Orta Macaristan artık Osmanlı eyaleti.'],
 [1552,1566,'Eğri Kalesi 1552’de Osmanlı kuşatmasına dayandı; Macar kaptan Dobó İstvan şehri kurtardı.'],
 [1560,1566,'Cerbe Deniz Savaşı (1560): Osmanlı donanması Haçlı donanmasını Tunus açıklarında bozdu.'],
 [1565,1566,'Malta kuşatması (1565) başarısız oldu; Turgut Reis orada şehit düştü.'],
 [1548,1566,'Kanuni 1548–49’da İran seferine çıktı; Tebriz ve Van alındı ama Şah Tahmasb kaçarak savaştan kaçındı.'],
 [1559,1566,'Konya Ovası’nda Şehzade Selim, kardeşi Bayezid’in ordusunu bozdu (1559); Bayezid İran’a sığındı.'],
 [1553,1566,'Piri Reis, Hürmüz’ü alamayınca 1553’te idam edildi; haritası ise Topkapı’da duruyor.'],
 [1565,1566,'Sokollu Mehmed Paşa 1565’te sadrazam oldu; devletin işleri onun elinde.'],
 [1556,1566,'Hint’te Ekber, Babür tahtına çocuk yaşta oturdu (1556); Delhi’de yeni bir devir açılıyor.'],
 [1556,1566,'Fuzulî 1556’da Kerbela’da öldü; “Leyla ile Mecnun”u hâlâ meclislerde okunur.'],
 [1557,1566,'Hayalî Bey’in ölümüyle (1557) divan şiirinin bir devri kapandı; Bâkî’nin adı yükseliyor.'],
 [1541,1564,'Michelangelo Sistina Şapeli’nde “Son Yargı”yı tamamladı (1541); Roma’da bunu konuşmayan yok.'],
 [1519,1566,'Magellan’ın filosundan sağ kalan tek gemi dünyayı dolaşıp döndü (1522).'],
 [1521,1566,'Cortés, Aztek başkenti Tenochtitlan’ı aldı (1521); Yeni Dünya’nın altını İspanya’ya akıyor.'],
 [1532,1566,'Pizarro, İnka hükümdarını esir etti (1532); Peru gümüşü Avrupa’ya akıyor.'],
 [1500,1700,'Fugger ailesi Augsburg’dan imparatorlara ve papalara borç verir; krallar onlara borçludur.'],
 [1500,1700,'Timar düzeninde sipahi, kendisine verilen köylerin gelirinden atını besler; sefer çağrısında cebelüsü ile gelir.'],
 [1500,1700,'Yeniçeriler padişahın kapıkulu piyadesidir; devşirme çocuklarından yetişirler.'],
 [1500,1700,'Muhtesip çarşıyı denetler; narh defterini aşan esnaf kırbaçlanır ya da dükkânı kapatılır.'],
 [1500,1700,'Osmanlı’da gayrimüslimler kendi cemaat kurallarına göre yaşar; ağır vergi cizyeyle ödenir.'],
 [1500,1700,'Ahilik geleneği: çırak, kalfa, usta basamaklarını geçmeden dükkân açılmaz.'],
 [1500,1700,'Venedik düka altını Akdeniz’de her pazarda geçer; Osmanlı’da ise sultani altınlar kesilir.'],
 [1500,1700,'Hanlar yol boyunca bir günlük yürüyüş mesafesine kurulur; vakıflar yolcuya yemek verir.'],
 [1500,1700,'Hicri takvim yılı daha kısadır; 1550 yılı Hicri 957 yılına denk gelir.'],
 [1500,1700,'İstanbul’da matbaa yoktur; kitaplar hattatların elinde, sahaflarda el yazması satılır.'],
 [1540,1566,'Şah Tahmasb İran’da hüküm sürüyor; Osmanlı’yla barış da savaş da onun elinde.'],
 [1541,1566,'Transilvanya, Osmanlı’ya haraç verip kendi prensiyle yönetiliyor.'],
 [1547,1566,'Lehistan’da II. Zigmunt August tahtta (1548’den beri); kral ile soylular sürekli çekişiyor.'],
 [1555,1566,'Nostradamus “Kehanetler”ini yayımladı (1555); Fransa’da herkes bilmece çözmeye çalışıyor.'],
 [1559,1566,'Cateau-Cambrésis Barışı (1559): Fransa ile İspanya yıllarca süren İtalya savaşını bitirdi.'],
 [1500,1700,'Cenovalı Andrea Doria, Akdeniz’de İspanya donanmasını yönetir; Barbaros’un en büyük rakibidir.'],
 [1520,1566,'Kanuni Sultan Süleyman tahtta; Avrupa’da ona “Muhteşem” derler, bizde “Kanuni”.'],
 [1550,1557,'Mimar Sinan, Süleymaniye’nin temelini attı; cami 1557’ye kadar yükselecek.'],
 [1548,1566,'Şehzade Camii bitti; Sinan’ın “çıraklık” eseri diyorlar.'],
 [1550,1558,'Hürrem Sultan sarayda sözü geçen biri; padişahın en yakınlarından.'],
 [1553,1566,'Şehzade Mustafa, babasının emriyle Ereğli’de boğduruldu; ordu ve halk yas tuttu.'],
 [1555,1566,'Amasya Antlaşması imzalandı: Osmanlı ile Safevi arasında barış.'],
 [1546,1566,'Barbaros Hayreddin Paşa 1546’da öldü; Preveze’nin kahramanı Akdeniz’in efsanesi.'],
 [1551,1566,'Turgut Reis, Trablusgarp’ı Malta Şövalyeleri’nden aldı (1551).'],
 [1552,1566,'Moskova, Kazan Hanlığı’nı aldı; Volga yolu artık IV. İvan’ın.'],
 [1556,1566,'Astrahan da Moskova’ya geçti; Hazar yolu kapandı.'],
 [1547,1566,'IV. İvan, 1547’de “Çar” unvanıyla taç giydi.'],
 [1555,1566,'Augsburg Barışı: Alman prensleri hangi mezhebi seçerse ülkesi onu izleyecek.'],
 [1556,1566,'İmparator V. Karl tahtı bıraktı; Habsburg miras ikiye bölündü.'],
 [1554,1566,'İstanbul’da ilk kahvehaneler açıldı; Tahtakale’de tüccarlar kahve içip sohbet ediyor.'],
 [1543,1566,'Kopernik’in “Dünya güneşin etrafında” kitabı yayımlandı; Vesalius insan anatomisini çizdi.'],
 [1541,1566,'Budin’de Osmanlı eyaleti kuruldu; Macaristan’ın ortası artık bizim.'],
 [1540,1566,'Cizvit tarikatı onaylandı; Roma, Reform’a karşı yeni bir ordu yetiştiriyor.'],
 [1547,1558,'İngiltere’de VIII. Henry öldü; küçük Edward kral oldu, sonra Mary, 1558’de Elizabeth.'],
 [1545,1563,'Trento Konsili toplanıyor; Katolik Kilise Luther’e cevap veriyor.'],
 [1551,1577,'Kırım’da Devlet Giray Han tahtta; Moskova’ya akınlar sürer.'],
 [1555,1566,'Hümayun, Delhi’yi yeniden aldı; Hindistan’da Babür hanedanı toparlanıyor.'],
 [1553,1566,'Piri Reis, Hint Okyanusu seferi sonrası idam edildi; dünya haritası hâlâ Topkapı’da.'],
 [1546,1566,'Martin Luther 1546’da öldü; Cenevre’de Calvin ayrı bir mezhep kuruyor.'],
 [1530,1566,'Malta Şövalyeleri Malta’yı Karl’dan aldı; Akdeniz’de Osmanlı’nın baş belası.'],
 [1556,1566,'Bağdat’tan haber: Fuzûlî veba yüzünden vefat etti.'],
 [1544,1566,'Rüstem Paşa sadrazamlık yapıyor; servetini herkes konuşur.'],
 [1493,1566,'Yahudi matbaacılar 1493’ten beri İstanbul’da basıyor; Müslüman matbaa yok.'],
 [1526,1566,'Mohaç 1526’da Macar kralı öldü; o günden beri Orta Avrupa bambaşka.'],
 [1538,1566,'Preveze 1538’de Haçlı donanması dağıldı; Akdeniz Osmanlı’nın gölü.']
];
const FR=['Hancı fısıldıyor: ','Bir derviş anlattı: ','Kervancılar konuşuyor: ','Yaşlı bir tüccar dedi ki: ','Meyhanede bir yeniçeri söylüyordu: '];
function tarihNot(kayit){if(!d1550())return null;const o=O(),Y=yil(),a=TARIH.map((t,i)=>[i,t]).filter(([i,t])=>t[0]<=Y&&Y<=t[1]);if(!a.length)return null;
 let n=a.filter(([i])=>!o.hab[i]);if(!n.length){o.hab={};n=a;}const [i,t]=rnd(n);if(kayit)o.hab[i]=1;return rnd(FR)+t[2];}
/* sohbetteki dedikoduya tarih serpiştir */
try{const _d=dedikoduUret;dedikoduUret=function(){if(d1550()&&Math.random()<.3){const t=tarihNot(true);if(t)return t;}return _d.apply(this,arguments);};}catch(e){}
/* destan */
function derle(tur){const y=S.yeralti||{},n={fetih:(typeof mulkler==='function'?mulkler().length:0),haydut:((S.say||{}).haydut||0),yol:((S.say||{}).yol||0),sokak:y.saygi||0};
 const ad=S.ad||'Yiğit';
 if(tur==='fetih'){const L=(typeof mulkler==='function'?mulkler():[]).slice(0,3).map(c=>CITIES[c].ad).join(', ');return {ad:'Fetih Destanı',n:n.fetih,metin:`${ad}, ${n.fetih} şehrin kapısını açtı;\n${L} divan durdu önünde.\nKılıç söyledi, kale sustu,\nadı hanlarda destan oldu.`};}
 if(tur==='haydut')return {ad:'Yol Bekçisi Destanı',n:n.haydut,metin:`${n.haydut} çete dağıldı ${ad}’ın gölgesinde;\nkervan sarraf gibi rahat geçti yoldan.\nEşkıya adını duyunca eğdi başını,\nyollar emin, hancılar dua eder.`};
 if(tur==='yol')return {ad:'Yollar Türküsü',n:n.yol,metin:`${ad} ${n.yol} yol yürüdü, toz yedi, taş aştı;\nkâh karda, kâh ovada konakladı.\nHer han bir hikâye, her kapı bir selam;\nyolcu dediler, ama yürek dediler adına.`};
 return {ad:'Gölge Sokaklar Fısıltısı',n:n.sokak,metin:`Çarşının arkasında ${ad}’ın adı alçak sesle anılır;\nkim bilir kaç kapı açtı, kaç kilidi çözdü.\nSubaşı görmez, ama herkes bilir:\ngece sokağın efendisi odur.`};}
function mevcutTurler(){const o=O(),r=[],y=S.yeralti||{},say=S.say||{};const ml=(typeof mulkler==='function'?mulkler().length:0);
 if(ml>0)r.push('fetih');if((say.haydut||0)>0)r.push('haydut');if((say.yol||0)>=3)r.push('yol');if((y.saygi||0)>=10)r.push('sokak');return r;}
const DES_NOT={fetih:'Lord +, korku +2, nam +4',haydut:'Halkın gönlü +2, lord +',yol:'Halkın gönlü +1',sokak:'Korku +4, halkın gönlü −1'};
/* arayüz */
function bolum(){const c=S.sehir,o=O(),B=bards(c);if(!B.length)return '';const dis=S.aktif?'disabled':'',bil=Object.keys(o.bil);
 let h=`<div class="sec"><h4>🎶 Ozanlar</h4><p class="note">Handa üç gezgin ozan saz çalıyor. Para karşılığı şiir öğretirler; öğrendiğini lorda, hanımlara ya da halka okuyabilirsin.${d1550()?'':''}</p><div class="chips">`;
 B.forEach((b,i)=>{const var_=!!o.bil[b.e.id];h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="ogren" data-id="${b.e.id}" ${var_||S.para<b.fiyat||dis?'disabled':''}>🪕 ${esc2(b.ad)}: ${esc2(b.e.ad)}<small>${esc2(b.e.sair)} · ${TURAD[b.e.tur]} · ${var_?'öğrendin':b.fiyat+' akçe'}</small></button>`;});
 h+='</div>';
 if(o.goster)h+=`<div class="tx"><p><b>${esc2(o.goster.baslik)}</b></p><p class="muted"><i>${esc2(o.goster.metin).replace(/\n/g,'<br>')}</i></p>${o.goster.not?`<p class="note">📖 ${esc2(o.goster.not)}</p>`:''}</div><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="kapat">✖ Kapat</button></div>`;
 if(bil.length){h+='<h5>🎤 Okuyacağın şiirler</h5>';bil.forEach(id=>{const e=ESER.find(x=>x.id===id);if(!e)return;h+=`<div class="chips"><div class="chip" style="cursor:default;opacity:.92">${esc2(e.ad)}<small>${esc2(e.sair)}</small></div><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="lord" ${dis}>👑 Lorda oku</button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="kiz" ${dis}>💞 Hanımlara oku</button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="halk" ${dis}>🍻 Handa oku</button></div>`;});}
 const T=mevcutTurler();
 h+='<h5>✍ Ozana destan yazdır</h5><p class="note">Yaptıklarını ozana anlat; 250 akçeye destan yazar. Başka şehirlerin ozanları da zamanla söylemeye başlar.</p><div class="chips">';
 const adlar={fetih:'🏰 Fetihlerim',haydut:'🗡 Yolları temizledim',yol:'🧭 Yolculuklarım',sokak:'🕳 Gölge sokaklar'};
 T.forEach(t=>{const d=derle(t),son=o.des.find(x=>x.tur===t);const yeni=!son||d.n>son.n;h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="yaz" data-tur="${t}" ${(!yeni||S.para<250||dis)?'disabled':''}>${adlar[t]}<small>${son&&!yeni?'Yeni bir şey yapmadın':'250 akçe · '+DES_NOT[t]}</small></button>`;});
 if(!T.length)h+='<p class="note">Henüz destanlık bir şey yapmadın.</p>';h+='</div>';
 if(o.des.length){h+='<h5>📜 Destanların</h5>';o.des.forEach(d=>{const yay=(d.sehirler||[]).length;h+=`<div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="d:${d.tur}" data-h="lord" ${dis}>👑 ${esc2(d.ad)}<small>${yay} şehirde söyleniyor · lorda oku</small></button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="d:${d.tur}" data-h="halk" ${dis}>🍻 Handa oku</button></div>`;});}
 const dinle=o.des.filter(d=>(d.sehirler||[]).indexOf(c)>=0&&d.yazan!==c);
 if(dinle.length){h+='<h5>🎵 Ozan senin destanını söylüyor</h5><div class="chips">';dinle.forEach(d=>{h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="dinle" data-tur="${d.tur}" ${S.para<25||dis?'disabled':''}>👂 ${esc2(d.ad)}<small>25 akçe · ozanın söylediğini dinle</small></button>`;});h+='</div>';}
 h+='<div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="haber" '+(S.para<10||dis?'disabled':'')+'>📰 Hancıdan haber al<small>10 akçe · dönemin gelişmeleri</small></button></div></div>';
 return h;}
window.__eser133=ESER;window.__oz133o=O;
function haberBolum(){return '';}
try{const _h=hanHTML;hanHTML=function(){let h=_h.apply(this,arguments);try{if(typeof S!=='undefined'&&S.ekran==='oyun'){let b=bolum();if(!ozVar(S.sehir)<0||true){if(b)h+=b;else h+=`<div class="sec"><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="haber" ${S.para<10||S.aktif?'disabled':''}>📰 Hancıdan haber al<small>10 akçe · dönemin gelişmeleri</small></button></div></div>`;}}}catch(e){if(window.console)console.error('oz133',e);}return h;};}catch(e){}
/* eylemler */
function etkiOku(e,h,c,id){const o=O();const t=e.tur;let lord=0,kiz=0,sv=0,ko=0;
 if(h==='lord'){lord=t==='lord'?10:t==='yigit'?6:t==='ask'?3:1;if(e.isyan)lord=-4;}
 else if(h==='kiz'){kiz=t==='ask'?9:t==='yigit'?4:3;}
 else{sv=t==='halk'?4:t==='yigit'?2:1;if(e.isyan)sv=5;}
 return {lord,kiz,sv};}
const L=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+n,0,100);};
const SV=n=>{S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n,0,100);};
function oku(id,h){const c=S.sehir,o=O();let e;
 if(id.indexOf('d:')===0){const d=o.des.find(x=>x.tur===id.slice(2));if(!d)return null;e={id:id,ad:d.ad,tur:'destan',metin:d.metin,des:d};}
 else{e=ESER.find(x=>x.id===id);if(!e||!o.bil[id])return null;}
 const key=id+'|'+h+'|'+c;if(o.oku[key]!=null&&S.gun-o.oku[key]<6)return '⏳ Bu şiiri burada az önce okudun; dinleyenler hâlâ onu konuşuyor. '+(6-(S.gun-o.oku[key]))+' gün bekle.';
 if(e.des){const d=e.des;let chg=[],m='';
  if(d.tur==='fetih'){if(h==='lord'){L(c,8);chg.push(['Lord +8',true]);}S.korku=cl((S.korku||0)+2,0,100);chg.push(['Korku +2',false]);if(!d['n'+c]){d['n'+c]=1;itibarEkle(4);chg.push(['Nam +4',true]);}}
  else if(d.tur==='haydut'){SV(2);chg.push(['Halkın gönlü +2',true]);if(h==='lord'){L(c,5);chg.push(['Lord +5',true]);}}
  else if(d.tur==='yol'){SV(1);chg.push(['Halkın gönlü +1',true]);}
  else{S.korku=cl((S.korku||0)+4,0,100);SV(-1);chg.push(['Korku +4',false]);chg.push(['Halkın gönlü −1',false]);}
  o.oku[key]=S.gun;o.goster={baslik:d.ad,metin:d.metin};S.son={metin:`🎤 ${d.ad} destanını ${h==='lord'?'lordun huzurunda':'handa'} okudun; salon sustu.`,chg};return undefined;}
 const ef=etkiOku(e,h,c,id);let chg=[],m='';
 if(h==='lord'){if(!(S.lordIliski&&c in S.lordIliski)&&!(CITY_EK[c]&&CITY_EK[c].lord))return null;L(c,ef.lord);chg.push(['Lord '+(ef.lord>=0?'+':'')+ef.lord,ef.lord>=0]);m=ef.lord<0?`${CITY_EK[c].lord} “isyan şiiri” diye kaşlarını çattı; dizelerden hoşlanmadı.`:`${CITY_EK[c].lord} ${e.ad} dizelerini sessizce dinledi ve başıyla onayladı.`;}
 else if(h==='kiz'){const r=window.__sir135&&window.__sir135.siir(c,ef.kiz);if(!r){return 'Burada seni tanıyan, şiirini dinleyecek bir hanım yok. Önce lordun sofrasında hanımefendiyle tanış.';}chg.push(['Gönül +'+r.n,true]);m=`${r.ad} ${e.ad} dizelerini dinlerken gözünü kaçırdı; yanakları kızardı.`;}
 else{SV(ef.sv);chg.push(['Halkın gönlü +'+ef.sv,true]);m=`Hanın herkesi ${e.ad} dizelerini dinledi; kimi gözünü sildi, kimi masaya vurdu.`;}
 try{kazan('hitabet',3);}catch(x){}o.oku[key]=S.gun;
 o.goster={baslik:e.ad+' — '+e.sair,metin:kisaMetin(e)||('Ozanın okuduğu eser: '+e.ozet),not:e.not};
 S.son={metin:'🎤 '+m,chg};return undefined;}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='oz133'))return _kt.apply(this,arguments);
 const o=O();let m=null;
 try{
  if(d.k==='kapat'){o.goster=null;render();return true;}
  if(d.k==='ogren'){const B=bards(S.sehir).find(x=>x.e.id===d.id);if(!B||o.bil[d.id]||S.para<B.fiyat)return true;S.para-=B.fiyat;o.bil[d.id]=1;try{kazan('hitabet',5);}catch(x){}
   o.goster={baslik:B.e.ad+' — '+B.e.sair,metin:kisaMetin(B.e)||('Ozan sazını akort etti ve anlattı: '+B.e.ozet),not:B.e.not};m=`🪕 ${B.ad} sana ${B.e.ad} eserinin ezgisini ve sözlerini öğretti (${B.fiyat} akçe).`;S.son={metin:m,chg:[['Şiir öğrendin',true]]};}
  else if(d.k==='oku'){const r=oku(d.id,d.h);if(typeof r==='string')m=r,S.son={metin:r,chg:[]};}
  else if(d.k==='yaz'){const T=mevcutTurler();if(T.indexOf(d.tur)<0||S.para<250)return true;const dd=derle(d.tur),son=o.des.find(x=>x.tur===d.tur);if(son&&dd.n<=son.n)return true;S.para-=250;
   const yeni={tur:d.tur,ad:dd.ad,n:dd.n,metin:dd.metin,gun:S.gun,yazan:S.sehir,sehirler:[S.sehir]};if(son)Object.assign(son,yeni);else o.des.push(yeni);
   o.goster={baslik:dd.ad,metin:dd.metin};S.son={metin:`✍ Ozan ${dd.ad} adlı destanı yazdı; ilk kez bu handa söylendi (250 akçe).`,chg:[['Destan yazıldı',true]]};}
  else if(d.k==='dinle'){const dd=o.des.find(x=>x.tur===d.tur);if(!dd||S.para<25)return true;S.para-=25;const key=d.tur+'|'+S.sehir;o.goster={baslik:dd.ad+' (ozanın söylediği)',metin:dd.metin};let chg=[];
   if(!o.din[key]){o.din[key]=1;itibarEkle(2);chg.push(['Nam +2',true]);}SV(1);chg.push(['Halkın gönlü +1',true]);S.son={metin:`👂 Bu hanın ozanı senin destanını söylüyor; adın buraya kadar ulaşmış.`,chg};}
  else if(d.k==='haber'){if(S.para<10)return true;const t=tarihNot(true);S.para-=10;S.son={metin:t||'Hancı omuz silkti: “Bu aralar önemli bir haber yok.”',chg:[]};}
 }catch(e){if(window.console)console.error('oz133',e);}
 kaydet();render();return true;};
/* haftalık yayılma */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==5)return r;const o=O(),oz=ozanSehirler();o.des.forEach(d=>{if((d.sehirler||[]).length>=oz.length)return;if(Math.random()<.3){const k=oz.filter(c=>(d.sehirler||[]).indexOf(c)<0);if(k.length){d.sehirler.push(rnd(k));const m=`🎶 ${d.ad} destanı yeni bir şehre ulaştı; ozanlar adını söylüyor.`;gunlukYaz(m);}}});}catch(e){}return r;};}catch(e){}
})();
