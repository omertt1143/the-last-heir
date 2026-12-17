/* ================= VERİ ================= */
const SKILLS=[{k:'dovus',ad:'Dövüş'},{k:'binicilik',ad:'Binicilik'},{k:'ticaret',ad:'Ticaret'},{k:'zanaat',ad:'Zanaat'},{k:'bilgi',ad:'Bilgi'},{k:'hitabet',ad:'Hitabet'},{k:'izsurme',ad:'İz sürme'},{k:'siyaset',ad:'Siyaset'},{k:'taktik',ad:'Taktik'}];
const SKAD=k=>SKILLS.find(s=>s.k===k).ad;
const CIVS=[
{k:'osm',ad:'Osmanlı',bolge:'Anadolu ve Rumeli',han:'Kervansaray hanı',merkez:'Çarşı meydanı',d:'Sipahi düzeni, medrese ve yeni fethedilmiş topraklar.'},
{k:'saf',ad:'Safevi İran',bolge:'İran platosu',han:'Kervansaray hanı',merkez:'Ulu Çarşı',d:'Şii devlet, ipek yolu ve şah sarayı.'},
{k:'ven',ad:'Venedik Cumhuriyeti',bolge:'Adriyatik kıyısı',han:'Yabancı tüccar hanı',merkez:'Rialto Meydanı',d:'Deniz ticareti, loncalar ve uzak liman hatları.'},
{k:'alm',ad:'Alman İmparatorluğu',bolge:'Orta Avrupa',han:'Gasthof (han)',merkez:'Şehir meydanı',d:'Serbest imparatorluk kenti, demircilik ve yeni icatlar.'},
{k:'mos',ad:'Moskova Büyük Dükalığı',bolge:'Doğu Avrupa ovası',han:'Kervansaray hanı',merkez:'Kremlin çevresi',d:'Yükselen dük, uzun kışlar ve geniş ormanlar.'},
{k:'kir',ad:'Kırım Hanlığı',bolge:'Kırım yarımadası',han:'Kervansaray hanı',merkez:'Çarşı',d:'Göçebe süvari, Karadeniz ticareti ve sarayın gölgesi.'},
{k:'ita',ad:'İtalyan Devletleri',bolge:'İtalya yarımadası',han:'Osteria',merkez:'Piazza',d:'Rönesans şehirleri, bankerler, sanatçılar ve paralı kondotiyerler.'},
{k:'fra',ad:'Fransa Krallığı',bolge:'Batı Avrupa',han:'Auberge',merkez:'Pazar meydanı',d:'Kalabalık krallık, şövalye geleneği ve Lyon’un ipek atölyeleri.'},
{k:'leh',ad:'Lehistan Krallığı',bolge:'Vistül ovası',han:'Karçma',merkez:'Rynek (pazar meydanı)',d:'Soylular meclisi, kanatlı hüsarlar ve Baltık’a giden tahıl.'}
];
const CIV_EK={
 osm:{acik:true,sehirler:['bursa','edirne','selanik','belgrad'],beceri:{dovus:10,taktik:5},askerCarpan:0.9,ozet:'Yeniçeri ve sipahi düzeni: asker toplamak %10 ucuz; taktik ve dövüş bonusu.'},
 saf:{acik:true,sehirler:['tebriz','kazvin','isfahan'],beceri:{bilgi:10,ticaret:5},askerCarpan:1,ozet:'İpek yolu ticareti ve bilgi bonusu.'},
 ven:{acik:true,sehirler:['venedik','zara','kandiye'],beceri:{ticaret:15},askerCarpan:1.1,ozet:'Deniz ticareti; ticaret bonusu, ama asker pahalı.'},
 alm:{acik:true,sehirler:['viyana','prag','nurnberg'],beceri:{zanaat:15},askerCarpan:1,ozet:'Demircilik ve yeni icatlar; zanaat bonusu.'},
 mos:{acik:true,sehirler:['moskova','novgorod','smolensk'],beceri:{binicilik:10,dovus:5},askerCarpan:0.95,ozet:'Sert kışlar; binicilik ve dayanıklılık.'},
 kir:{acik:true,sehirler:['bahcesaray','orkapi'],beceri:{binicilik:15,izsurme:10},askerCarpan:0.9,ozet:'Göçebe süvari; binicilik ve iz sürme.'},
 ita:{acik:true,sehirler:['floransa','roma','napoli','cenova'],beceri:{ticaret:10,bilgi:5},askerCarpan:1.1,ozet:'Bankerler ve sanatçılar; ticaret ve bilgi bonusu, ama paralı asker pahalı.'},
 fra:{acik:true,sehirler:['paris','lyon','marsilya'],beceri:{binicilik:10,siyaset:5},askerCarpan:1,ozet:'Şövalye geleneği ve kalabalık saray; binicilik ve siyaset bonusu.'},
 leh:{acik:true,sehirler:['krakow','varsova','lviv'],beceri:{binicilik:10,hitabet:5},askerCarpan:0.95,ozet:'Soylu meclisi ve hüsarlar; binicilik ve hitabet bonusu.'}
};
const HOME_EK={floransa:{beceri:{bilgi:10},not:'Sanatçılar ve bankerler arasında büyüdün: bilgi +10.'},roma:{beceri:{hitabet:10},not:'Papalık sarayının gölgesinde: hitabet +10.'},napoli:{beceri:{dovus:10},not:'İspanyol garnizonunun şehri: dövüş +10.'},cenova:{beceri:{ticaret:10},not:'Bankacılar ve gemiciler: ticaret +10.'},paris:{beceri:{siyaset:10},not:'Krallık sarayının yanında: siyaset +10.'},lyon:{beceri:{ticaret:10},not:'İpek ve fuar şehri: ticaret +10.'},marsilya:{beceri:{ticaret:5,izsurme:5},not:'Liman şehri: ticaret ve iz sürme +5.'},krakow:{beceri:{bilgi:10},not:'Akademi şehri: bilgi +10.'},varsova:{beceri:{siyaset:10},not:'Soylular meclisinin şehri: siyaset +10.'},lviv:{beceri:{ticaret:10},not:'Doğu ticaretinin kapısı: ticaret +10.'},venedik:{beceri:{ticaret:10},not:'Lagünün tüccarları: ticaret +10.'},zara:{beceri:{dovus:10},not:'Sınır limanı: dövüş +10.'},kandiye:{beceri:{binicilik:5,ticaret:5},not:'Ada ticareti: ticaret ve binicilik +5.'},viyana:{beceri:{taktik:10},not:'Kuşatma görmüş surlar: taktik +10.'},prag:{beceri:{bilgi:10},not:'Üniversite şehri: bilgi +10.'},nurnberg:{beceri:{zanaat:15},not:'Ustalar şehri: zanaat +15.'},moskova:{beceri:{siyaset:10},not:'Boyarlar arasında büyüdün: siyaset +10.'},novgorod:{beceri:{ticaret:10},not:'Kürk tüccarları: ticaret +10.'},smolensk:{beceri:{dovus:10},not:'Sınır kalesi: dövüş +10.'},bahcesaray:{beceri:{hitabet:10},not:'Saray çevresi: hitabet +10.'},orkapi:{beceri:{binicilik:15},not:'Bozkır atlıları: binicilik +15.'},tebriz:{beceri:{ticaret:10},not:'Kervan kavşağı: ticaret +10.'},kazvin:{beceri:{siyaset:10},not:'Şah sarayına yakın: siyaset +10.'},isfahan:{beceri:{zanaat:10},not:'Dokumacılar şehri: zanaat +10.'},bursa:{beceri:{ticaret:10},not:'İpek ve kervan şehri: ticaret +10.'},edirne:{beceri:{binicilik:10},not:'Sınır ve at köyleri: binicilik +10.'},selanik:{beceri:{hitabet:5,bilgi:5},not:'Liman ve medrese: hitabet ve bilgi +5.'},belgrad:{beceri:{dovus:15},not:'Macar sınırı, sürekli savaş: dövüş +15.'}};
const ASAMALAR=[
{yas:5,b:'Beş yaşındasın.',s:[{m:'Sokakta koşturdun, güreştin.',e:{dovus:12,binicilik:6}},{m:'Ağaçlara tırmanıp atlara baktın.',e:{binicilik:12,izsurme:6}},{m:'Büyüklerin konuşmalarını dinledin.',e:{bilgi:8,hitabet:6}}]},
{yas:10,b:'On yaşındasın.',s:[{m:'Bakkalda çalıştın.',e:{ticaret:10}},{m:'Demircinin yanında yardım ettin.',e:{zanaat:10,dovus:4}},{m:'Mektepte okudun.',e:{bilgi:12}},{m:'Ormanda avlanıp iz sürdün.',e:{izsurme:10,dovus:4}}]},
{yas:15,b:'On beş yaşındasın. Hayat artık senin.',s:[{m:'Bir lordun atlarına baktın.',e:{binicilik:12,taktik:6}},{m:'Bir kervana katılıp yola çıktın.',e:{ticaret:8,izsurme:6}},{m:'Köy meydanında konuşmacılık yaptın.',e:{hitabet:12,siyaset:6}},{m:'Bir sarayda elçi yardımcısı oldun.',e:{siyaset:12,bilgi:6}}]}
];
/* Dünya haritası (aynen korunuyor) */
const CITIES={
 istanbul:{ad:"İstanbul",lon:28.97,lat:41.01},edirne:{ad:"Edirne",lon:26.56,lat:41.68},selanik:{ad:"Selanik",lon:22.94,lat:40.64},
 belgrad:{ad:"Belgrad",lon:20.46,lat:44.79},bursa:{ad:"Bursa",lon:29.06,lat:40.19},izmir:{ad:"İzmir",lon:27.14,lat:38.42},
 ankara:{ad:"Ankara",lon:32.85,lat:39.93},konya:{ad:"Konya",lon:32.49,lat:37.87},halep:{ad:"Halep",lon:37.16,lat:36.2}
};
Object.assign(CITIES,{
 budin:{ad:'Budin',lon:19.04,lat:47.5},venedik:{ad:'Venedik',lon:12.34,lat:45.44},zara:{ad:'Zara',lon:15.23,lat:44.12},kandiye:{ad:'Kandiye',lon:25.13,lat:35.34},
 viyana:{ad:'Viyana',lon:16.37,lat:48.21},prag:{ad:'Prag',lon:14.42,lat:50.09},nurnberg:{ad:'Nürnberg',lon:11.08,lat:49.45},
 moskova:{ad:'Moskova',lon:37.62,lat:55.75},novgorod:{ad:'Novgorod',lon:31.27,lat:58.52},smolensk:{ad:'Smolensk',lon:32.04,lat:54.78},
 bahcesaray:{ad:'Bahçesaray',lon:33.89,lat:44.75},orkapi:{ad:'Or Kapı',lon:33.7,lat:46.15},
 tebriz:{ad:'Tebriz',lon:46.3,lat:38.08},kazvin:{ad:'Kazvin',lon:50.0,lat:36.27},isfahan:{ad:'İsfahan',lon:51.67,lat:32.65}});
Object.assign(CITIES,{
 kahire:{ad:'Kahire',lon:31.24,lat:30.04},sam:{ad:'Şam',lon:36.29,lat:33.51},kudus:{ad:'Kudüs',lon:35.21,lat:31.77},bagdat:{ad:'Bağdat',lon:44.36,lat:33.31},
 erzurum:{ad:'Erzurum',lon:41.27,lat:39.9},trabzon:{ad:'Trabzon',lon:39.72,lat:41.0},sofya:{ad:'Sofya',lon:23.32,lat:42.7},kefe:{ad:'Kefe',lon:35.38,lat:45.03},amasya:{ad:'Amasya',lon:35.83,lat:40.65},
 roma:{ad:'Roma',lon:12.5,lat:41.9},floransa:{ad:'Floransa',lon:11.25,lat:43.77},napoli:{ad:'Napoli',lon:14.27,lat:40.85},cenova:{ad:'Cenova',lon:8.93,lat:44.41},
 paris:{ad:'Paris',lon:2.35,lat:48.86},lyon:{ad:'Lyon',lon:4.84,lat:45.76},marsilya:{ad:'Marsilya',lon:5.37,lat:43.3},
 krakow:{ad:'Krakov',lon:19.94,lat:50.06},varsova:{ad:'Varşova',lon:21.01,lat:52.23},lviv:{ad:'Lviv',lon:24.03,lat:49.84}});
const HARITA_Y=62;
/* Projeksiyon: boylam 2–56.5, enlem 29.4–62; 1 derece = 5.8 birim */
const HX=lo=>(lo-2)*5.8+4, HY=la=>(HARITA_Y-la)*5.8+1, HAR_W=320, HAR_H=190;
const LBLPOS={};
Object.values(CITIES).forEach(c=>{c.x=HX(c.lon);c.y=HY(c.lat);});
const ROADS=[["belgrad","budin"],["budin","viyana"],["viyana","prag"],["prag","nurnberg"],["nurnberg","venedik"],["venedik","viyana"],["venedik","zara"],["zara","belgrad"],["izmir","kandiye"],["kandiye","venedik"],["edirne","orkapi"],["orkapi","bahcesaray"],["orkapi","smolensk"],["smolensk","moskova"],["moskova","novgorod"],["novgorod","smolensk"],["halep","tebriz"],["tebriz","kazvin"],["kazvin","isfahan"],["istanbul","edirne"],["edirne","selanik"],["edirne","sofya"],["sofya","belgrad"],["sofya","selanik"],["istanbul","bursa"],["bursa","izmir"],["bursa","ankara"],["ankara","konya"],["konya","izmir"],["konya","halep"],["ankara","amasya"],["amasya","trabzon"],["amasya","erzurum"],["trabzon","erzurum"],["erzurum","tebriz"],["halep","sam"],["sam","kudus"],["kudus","kahire"],["kandiye","kahire"],["halep","bagdat"],["bagdat","tebriz"],["bagdat","isfahan"],["bahcesaray","kefe"],["kefe","trabzon"],["istanbul","kefe"],["venedik","floransa"],["floransa","roma"],["roma","napoli"],["floransa","cenova"],["cenova","marsilya"],["cenova","lyon"],["lyon","marsilya"],["lyon","paris"],["paris","nurnberg"],["krakow","prag"],["krakow","viyana"],["krakow","varsova"],["krakow","lviv"],["lviv","orkapi"],["lviv","budin"],["varsova","smolensk"],["napoli","kandiye"]];
/* Kıyılar: deniz çokgenleri (kenara taşan noktalar çerçevenin dışında kalır) */
const DUNYA_DENIZ=[
 {ad:'Akdeniz',pts:[[0,41.2],[2.2,41.4],[3.2,41.9],[3.25,42.35],[3.05,42.8],[3.1,43.1],[3.6,43.4],[4.2,43.45],[4.8,43.35],[5.4,43.25],[6.0,43.1],[6.7,43.2],[7.3,43.7],[8.0,43.9],[8.9,44.4],[9.8,44.05],[10.3,43.5],[10.5,42.95],[11.1,42.4],[11.8,42.1],[12.3,41.7],[13.0,41.25],[13.8,41.2],[14.3,40.8],[14.9,40.25],[15.6,40.05],[15.9,39.4],[16.1,38.7],[15.65,38.0],[16.0,37.95],[16.6,38.4],[17.15,38.95],[16.6,39.6],[17.2,40.45],[18.37,39.8],[18.5,40.15],[17.95,40.64],[16.87,41.13],[16.0,41.5],[16.2,41.9],[15.2,41.95],[14.2,42.47],[13.5,43.6],[12.57,44.06],[12.3,44.5],[12.34,45.35],[13.1,45.7],[13.77,45.65],[13.6,45.1],[13.9,44.8],[14.4,45.33],[14.9,45.0],[15.23,44.15],[15.9,43.7],[16.44,43.5],[17.4,43.05],[18.1,42.65],[18.7,42.4],[19.4,41.9],[19.45,41.3],[19.48,40.47],[20.0,39.7],[20.7,39.0],[21.1,38.3],[21.6,37.6],[21.7,36.8],[22.4,36.4],[23.2,36.45],[22.8,37.5],[23.2,37.9],[23.6,37.9],[24.0,37.65],[24.1,38.2],[23.1,38.9],[22.9,39.4],[22.6,40.1],[22.94,40.62],[23.4,40.1],[23.9,40.2],[23.8,40.6],[24.4,40.9],[25.5,40.85],[26.0,40.75],[26.2,40.45],[26.4,40.25],[26.3,40.0],[26.1,39.5],[26.9,39.5],[26.7,39.1],[26.8,38.6],[27.05,38.45],[26.6,38.4],[26.3,38.3],[26.8,38.1],[27.2,37.6],[27.3,37.0],[27.9,36.8],[28.2,36.7],[29.1,36.6],[30.4,36.2],[30.6,36.85],[31.5,36.6],[32.0,36.5],[32.8,36.05],[33.7,36.2],[34.6,36.8],[35.6,36.6],[36.17,36.6],[35.8,36.2],[35.78,35.52],[35.85,34.9],[35.5,33.9],[35.2,33.2],[35.0,32.8],[34.75,32.1],[34.5,31.5],[34.2,31.25],[33.0,31.1],[32.3,31.25],[31.8,31.5],[30.4,31.45],[29.9,31.2],[29.0,30.9],[25.2,31.6],[23.0,32.6],[21.0,32.8],[20.0,31.5],[19.5,30.4],[18.0,30.6],[16.5,31.2],[15.2,32.3],[13.2,32.9],[11.5,33.2],[10.5,33.8],[10.2,34.3],[11.0,35.2],[10.5,36.4],[11.0,37.1],[10.2,37.2],[9.8,37.3],[8.6,36.95],[7.3,37.1],[6.0,36.9],[5.0,36.7],[3.1,36.8],[0,36.4]]},
 {ad:'Karadeniz',pts:[[28.0,41.35],[29.0,41.2],[31.2,41.1],[33.0,41.95],[35.1,42.05],[36.3,41.35],[37.9,41.05],[39.72,40.98],[40.5,41.0],[41.6,41.5],[41.5,42.2],[40.0,43.4],[38.6,44.3],[37.5,44.7],[36.6,45.3],[35.4,45.0],[34.4,44.6],[33.5,44.45],[33.4,44.8],[33.6,45.1],[32.5,45.4],[33.7,45.9],[33.0,46.1],[31.8,46.5],[30.7,46.5],[29.6,45.4],[28.7,44.2],[28.6,43.4],[28.0,42.6]]},
 {ad:'Azak',pts:[[36.6,45.4],[35.3,45.35],[34.9,45.7],[35.5,46.4],[36.7,46.7],[38.0,47.0],[39.2,47.2],[38.3,46.4],[37.7,46.0],[37.3,45.5]]},
 {ad:'Marmara',pts:[[26.6,40.3],[27.0,40.1],[28.0,40.3],[29.2,40.6],[29.0,41.05],[27.8,40.95],[27.0,40.7],[26.4,40.45]]},
 {ad:'Hazar',pts:[[46.7,44.6],[47.6,45.6],[48.0,46.4],[49.2,46.6],[51.2,47.1],[53.0,46.9],[53.2,45.3],[51.3,44.6],[51.0,43.2],[52.7,42.0],[52.9,41.0],[53.9,40.6],[53.9,39.0],[53.9,37.3],[51.5,36.8],[50.3,37.2],[49.0,37.6],[48.9,38.4],[49.4,40.2],[50.3,40.4],[49.5,41.0],[48.6,41.8],[47.6,42.9],[47.5,43.6],[47.0,44.2]]},
 {ad:'Basra',pts:[[47.8,28],[48.0,30.0],[48.9,30.4],[50.1,30.2],[51.2,28]]},
 {ad:'Kuzey',pts:[[0,51.05],[2,51.05],[3.5,51.4],[4.1,52.0],[4.6,52.5],[4.75,52.95],[5.4,52.35],[5.9,52.5],[5.4,53.1],[6.0,53.45],[7.0,53.4],[8.0,53.55],[8.7,53.9],[8.6,55.4],[8.1,56.6],[8.6,57.1],[9.9,57.6],[10.6,57.75],[10.4,57.2],[10.2,56.5],[10.7,56.2],[9.8,55.7],[9.75,55.0],[10.0,54.5],[10.9,54.05],[12.1,54.2],[13.4,54.4],[14.2,53.9],[16.0,54.25],[17.5,54.75],[18.5,54.8],[18.65,54.4],[19.6,54.5],[20.0,54.95],[21.1,55.7],[21.0,56.5],[21.6,57.4],[22.6,57.75],[23.5,57.1],[24.1,57.05],[24.4,57.9],[23.7,58.4],[23.5,58.9],[23.4,59.3],[24.7,59.45],[26.0,59.6],[28.0,59.45],[29.5,59.9],[30.2,59.95],[29.0,60.2],[27.0,60.5],[25.6,60.3],[23.0,59.9],[22.0,60.3],[21.4,60.7],[21.3,61.5],[21.4,64],[17.4,64],[17.3,61.3],[17.2,60.7],[18.7,60.2],[18.3,59.3],[17.0,58.6],[16.6,57.8],[16.4,56.6],[15.6,56.2],[14.3,55.6],[13.2,55.35],[12.9,55.7],[12.6,56.0],[12.7,56.6],[11.9,57.7],[11.2,58.4],[11.1,59.1],[10.6,59.5],[10.0,59.0],[8.0,58.1],[6.6,58.1],[5.6,58.8],[5.2,59.5],[5.0,60.5],[4.9,61.5],[5.0,64],[0,64]]}
];
const DUNYA_ADA=[
 [[2.4,39.6],[3.0,39.95],[3.45,39.75],[3.2,39.35],[2.7,39.45]],[[3.8,40.0],[4.3,39.95],[4.2,39.82],[3.85,39.88]],
 [[9.4,43.0],[9.55,42.6],[9.4,41.4],[9.2,41.37],[8.8,41.6],[8.6,42.1],[8.6,42.6],[9.3,43.0]],
 [[9.2,41.25],[9.8,40.9],[9.7,40.0],[9.6,39.1],[9.0,39.0],[8.4,38.95],[8.4,39.8],[8.5,40.5],[8.2,40.9],[8.9,41.1]],
 [[12.4,38.1],[13.3,38.2],[14.5,38.05],[15.6,38.3],[15.1,37.3],[15.1,36.7],[14.5,36.75],[12.9,37.55],[12.45,37.8]],
 [[23.5,35.6],[24.2,35.55],[25.0,35.45],[26.3,35.3],[26.1,35.0],[24.7,34.95],[23.5,35.25]],
 [[32.3,35.1],[32.9,35.4],[33.9,35.35],[34.6,35.7],[34.0,35.05],[33.9,34.65],[33.0,34.6],[32.4,34.75]],
 [[27.7,36.2],[28.25,36.45],[28.1,35.9]],[[22.9,38.9],[23.6,38.7],[24.6,38.0],[24.3,38.1],[23.2,38.6]],
 [[11.0,55.3],[12.6,55.6],[12.4,56.1],[11.3,55.9]],[[9.9,55.3],[10.8,55.4],[10.6,55.0],[10.0,55.1]],
 [[18.2,57.0],[18.7,57.9],[19.0,57.8],[18.4,56.9]],[[21.8,58.4],[22.4,58.6],[23.3,58.5],[22.6,58.0],[21.9,58.0]],[[14.7,55.0],[15.15,55.2],[15.1,55.0]],
 [[26.0,39.4],[26.6,39.35],[26.4,39.0],[25.9,39.1]],[[25.9,38.6],[26.15,38.55],[26.0,38.2]]
];
const DUNYA_GOL=[[[42.3,38.9],[43.0,38.95],[43.6,38.6],[43.2,38.3],[42.5,38.5]],[[45.2,38.2],[45.9,38.0],[45.9,37.3],[45.4,37.4]],[[30.0,61.2],[31.6,61.5],[33.0,60.9],[32.2,60.3],[31.0,60.0],[30.4,60.4]],[[34.6,62.3],[36.0,61.9],[35.8,61.1],[35.0,61.0],[34.5,61.5]],[[27.4,59.0],[28.0,58.9],[27.7,58.0],[27.3,58.3]],[[31.0,58.35],[31.7,58.4],[31.8,58.15],[31.2,58.1]],[[17.3,46.85],[18.1,47.05],[18.0,46.9],[17.4,46.72]],[[35.45,31.75],[35.58,31.7],[35.45,31.1],[35.35,31.4]],[[6.2,46.4],[6.9,46.45],[6.8,46.3],[6.3,46.33]]];
const TUZ_GOLU=[[33.2,39.1],[33.6,38.95],[33.5,38.6],[33.2,38.7]];
const NEHIRLER=[
 [[8.5,48.0],[10.0,48.4],[11.4,48.8],[12.1,49.0],[13.4,48.6],[14.3,48.3],[16.37,48.21],[17.1,48.1],[18.0,47.8],[18.9,47.8],[19.04,47.5],[18.9,46.5],[18.8,45.9],[19.3,45.2],[20.46,44.79],[21.5,44.7],[22.5,44.3],[22.9,43.9],[24.0,43.7],[25.4,43.6],[26.5,44.0],[27.3,44.1],[28.0,44.6],[28.2,45.4],[28.7,45.2],[29.6,45.2]],
 [[9.6,47.6],[8.2,47.6],[7.6,47.6],[7.8,48.5],[8.4,49.2],[8.3,50.0],[7.6,50.3],[7.1,50.7],[6.9,51.3],[6.2,51.9],[5.0,51.9],[4.2,51.9]],
 [[6.6,46.4],[5.8,46.0],[4.84,45.76],[4.8,45.0],[4.8,44.1],[4.7,43.45]],[[4.84,45.76],[4.9,46.8],[5.9,47.8]],
 [[4.3,47.8],[4.0,48.3],[3.0,48.4],[2.35,48.86],[1.5,49.1]],[[3.0,47.2],[2.5,47.5],[1.5,47.6],[0.5,47.4]],
 [[15.5,50.5],[14.4,50.5],[13.9,51.0],[12.6,51.9],[11.6,52.2],[11.0,53.0],[9.9,53.5],[8.7,53.9]],[[14.4,49.0],[14.42,50.09],[14.4,50.35]],
 [[17.9,49.8],[17.0,51.1],[15.5,52.0],[14.6,52.6],[14.3,53.6]],
 [[19.0,49.7],[19.94,50.06],[21.6,50.7],[21.01,52.23],[19.4,52.6],[18.6,53.2],[18.9,54.3]],
 [[33.5,55.6],[32.04,54.78],[30.4,54.3],[30.3,53.0],[30.6,51.5],[30.5,50.45],[32.0,49.5],[34.0,48.7],[35.1,47.8],[34.3,47.4],[33.4,46.9],[32.4,46.6],[31.7,46.6]],
 [[23.5,49.5],[25.6,48.6],[28.0,48.0],[29.5,46.8],[30.2,46.3]],
 [[38.2,53.9],[39.2,52.0],[39.6,50.5],[40.8,49.6],[42.0,48.9],[43.3,48.0],[42.0,47.6],[40.5,47.3],[39.4,47.2]],
 [[33.0,57.2],[34.4,57.0],[36.0,56.8],[37.5,57.5],[39.9,57.6],[42.0,57.4],[44.0,56.3],[46.6,56.0],[48.9,55.8],[49.2,55.0],[48.4,53.5],[49.4,53.2],[46.0,51.5],[45.5,50.0],[44.5,48.7],[45.8,47.6],[47.0,47.0],[48.0,46.4]],
 [[37.62,55.75],[38.8,55.1],[39.6,54.6]],[[31.27,58.52],[31.6,59.2],[32.3,60.1]],
 [[41.3,39.95],[39.5,39.5],[38.5,38.9],[38.3,38.0],[38.0,37.0],[38.1,36.2],[39.0,35.95],[40.1,35.3],[41.0,34.5],[42.4,33.7],[43.8,32.5],[45.3,31.5],[46.5,31.0],[47.5,30.6],[48.0,30.0]],
 [[40.2,38.5],[40.2,37.9],[41.2,37.5],[42.2,37.3],[43.1,36.3],[43.4,35.4],[44.3,34.0],[44.36,33.31],[45.0,32.9],[46.0,32.0],[47.1,31.0],[47.5,30.6]],
 [[31.24,30.04],[31.2,28]],[[31.24,30.04],[30.9,30.6],[30.4,31.4]],[[31.24,30.04],[31.6,30.8],[31.8,31.5]],
 [[38.0,39.8],[36.5,39.4],[34.4,39.2],[33.6,40.0],[34.0,41.0],[35.0,41.6],[36.0,41.7]],
 [[7.6,45.0],[9.0,45.1],[10.8,45.0],[12.3,44.9]],[[11.8,43.8],[11.25,43.77],[10.3,43.7]],[[12.6,42.8],[12.5,41.9],[12.25,41.75]],
 [[43.5,41.6],[44.8,41.7],[46.4,41.0],[48.0,40.0],[49.2,39.3]],[[41.5,40.0],[43.6,40.1],[45.3,39.5],[46.6,39.0],[48.0,39.6]],
 [[50.5,32.7],[51.67,32.65],[52.6,32.5]],[[36.0,33.6],[35.6,32.8],[35.55,31.8]],[[25.6,42.7],[26.56,41.68],[26.3,40.9]],[[22.94,40.62],[21.8,41.5],[21.4,42.1]]
];
const DAGLAR=[
 {ad:'Alpler',pts:[[6.8,44.2],[7.0,45.5],[7.8,46.0],[9.0,46.5],[10.5,46.7],[12.0,47.0],[13.5,47.1],[15.0,47.3]],b:1.1},
 {pts:[[2.0,42.55],[3.1,42.45]],b:1.1},
 {ad:'Apeninler',pts:[[8.8,44.5],[10.5,44.2],[12.0,43.5],[13.4,42.4],[14.5,41.5],[15.6,40.5],[16.2,39.4]],b:.9},
 {ad:'Karpatlar',pts:[[17.5,48.6],[19.5,49.3],[22.0,49.0],[24.0,48.0],[25.3,47.5],[25.8,46.5],[25.7,45.6],[24.0,45.4],[22.6,45.2]],b:1},
 {pts:[[22.6,43.4],[24.0,42.8],[25.4,42.7],[27.0,42.8]],b:.9},
 {pts:[[15.0,45.3],[16.5,44.0],[18.0,43.2],[19.5,42.4],[20.5,41.5],[20.8,40.5],[21.5,39.2]],b:.9},
 {ad:'Toroslar',pts:[[29.5,37.0],[31.5,37.2],[33.0,37.2],[34.5,37.4],[36.0,37.8],[38.5,38.0],[40.5,38.3]],b:1},
 {pts:[[32.0,41.0],[34.5,41.15],[37.5,40.6],[40.0,40.5],[42.0,41.0]],b:.85},
 {ad:'Kafkaslar',pts:[[37.8,44.4],[40.0,43.5],[42.5,42.8],[44.5,42.6],[46.5,41.8],[48.5,41.0]],b:1.05},
 {ad:'Zagros',pts:[[45.0,36.5],[46.5,34.8],[48.0,33.3],[50.0,31.5],[51.5,30.0]],b:1},
 {ad:'Elburz',pts:[[47.5,37.0],[49.5,36.6],[51.5,36.0],[53.5,36.4],[55.5,37.0]],b:1.1},
 {pts:[[35.8,34.5],[36.3,33.5]],b:.8},{pts:[[12.5,50.4],[14.5,50.8],[16.5,50.4]],b:.7},{pts:[[33.5,44.55],[34.8,44.85]],b:.6},
 {pts:[[42.5,39.6],[44.3,39.7]],b:1.1},{pts:[[3.2,45.0],[2.9,45.8]],b:.7},{pts:[[6.0,46.4],[6.9,47.4]],b:.7},{pts:[[9.0,40.0],[9.3,40.6]],b:.6},{pts:[[8.9,41.9],[9.2,42.5]],b:.6}
];
const ORMANLAR=[[37,58.2,7,2.5,46],[30,56.3,3.5,1.6,16],[46,58.6,6,2.2,34],[51,56.6,4,2.6,20],[25.5,55.2,3,1.6,16],[22,53.6,2.6,1.3,12],[12,51.4,3,1.3,14],[8.2,48.3,.6,.9,5],[13.6,49.1,1.4,.7,8],[15.8,61,1.8,1,10],[25,61.2,2.6,.7,10],[38.5,40.85,2.6,.35,9],[5,49.6,1,.5,6],[28.5,52,4,1.2,20],[34,53.5,2.5,1.2,12],[10.5,50.3,1.5,.6,8],[20.5,49.7,1.6,.5,8],[44.5,42.0,1.5,.4,6],[52.5,36.6,2.2,.35,8]];
const COLLER=[[[2,34.6],[6,34.2],[10,33.6],[11,32.8],[15,31.3],[19.5,30.6],[22,31.9],[25,31.3],[29,30.7],[30.6,30.1],[30.9,28],[0,28],[0,34.6]],[[36.6,35.4],[39,35.6],[42,34.6],[44,33],[46.4,31.2],[47.8,29.6],[48,28],[34.5,28],[34.4,29.8],[35.6,31.2],[36.9,32.6],[37.4,34]],[[51.5,35.4],[54,35.8],[57,35],[57,31.5],[54,32.4],[52.6,33.6]]];
const BOZKIR=[[28,46.6],[30,47.6],[33,48.2],[36,48.8],[40,49.5],[44,50.2],[48,50.5],[52,50.5],[57,50.5],[57,44],[53,45.6],[48,46.8],[46,45.2],[43,45.6],[40,46.4],[38,46.8],[35,46.4],[33,46.3],[30.5,46.6]];
const DUNYA_YAZI=[
 ['AKDENİZ',18,34.1,'d',7],['KARADENİZ',34.4,43.3,'d',5.5],['HAZAR',50.9,42.4,'d',4.6],['BALTIK',16.2,55.4,'d',4.6],['KUZEY DENİZİ',5.4,56.0,'d',4.4],['Adriyatik',15.0,42.9,'dk',3.6,-38],['Ege',24.8,37.4,'dk',3.6],['Tiren Denizi',12.3,39.3,'dk',3.6],['İyon',18.6,37.6,'dk',3.6],
 ['OSMANLI',37.9,38.9,'k',6],['SAFEVİ',48.4,34.2,'k',6.2],['MISIR',27.6,30.2,'k',4.6],['ARABİSTAN ÇÖLÜ',40.5,30.3,'k',4],['IRAK',42.8,35.2,'k',4],['MOSKOVA KNEZLİĞİ',41.6,57.4,'k',5.4],['LEHİSTAN',25.2,53.5,'k',5.2],['LİTVANYA',27.6,55.6,'k',4.4],['KUTSAL ROMA İMP.',10.6,51.5,'k',5],['FRANSA',3.1,46.6,'k',4],['MACARİSTAN',19.6,46.15,'k',4],['KIRIM HANLIĞI',34.4,47.6,'k',4.2],['BOĞDAN',27.4,47.4,'k',3.8],['EFLAK',25.9,44.6,'k',3.6],['NOGAY BOZKIRI',47.5,48.8,'k',4.2],['GÜRCİSTAN',43.6,42.15,'k',3.6],['CEZAYİR-İ GARB',6.2,36.05,'k',3.6],['TUNUS',8.7,34.3,'k',3.6],['TRABLUSGARP',14.6,31.4,'k',3.8],['İSVEÇ',15.0,59.4,'k',4],['DANİMARKA',9.4,56.4,'k',3.2],['HORASAN',55,37.8,'k',3.6]
];


/* Şehirler: büyüklük (pazar talebi), lord, köyler, şehir zanaatı */
const CITY_EK={
 istanbul:{b:3,lord:'Ferhad Ağa',unvan:'Hassa ağası',not:'Payitaht. Her mal burada alıcı bulur.'},
 edirne:{b:2,lord:'Mahmud Bey',unvan:'Sancakbeyi',not:'Eski payitaht; at ve deri yolu.'},
 selanik:{b:2,lord:'Hüsrev Bey',unvan:'Sancakbeyi',not:'Liman şehri; zeytin, tuz ve yün.'},
 belgrad:{b:1,lord:'Kasım Bey',unvan:'Sancakbeyi',not:'Sınır kalesi; demir madenleri yakın.'},
 bursa:{b:2,lord:'Ahmed Bey',unvan:'Sancakbeyi',not:'İpek ve kervan şehri.'},
 izmir:{b:1,lord:'Sinan Bey',unvan:'Subaşı',not:'Körfez iskelesi; üzüm ve zeytin.'},
 ankara:{b:1,lord:'Davud Bey',unvan:'Sancakbeyi',not:'Yün ve tuz diyarı.'},
 konya:{b:1,lord:'İskender Bey',unvan:'Sancakbeyi',not:'Ova ambarı; buğday ve deri.'},
 halep:{b:2,lord:'Mustafa Paşa',unvan:'Beylerbeyi',not:'Doğu kervanlarının kapısı; ipek ve tuz.'}
};
/* Mallar: b = taban fiyat (akçe), t = büyüklük başına günlük tüketim */
/* Mallar: b = taban fiyat (akçe), t = büyüklük başına günlük tüketim, kat = envanter grubu, w = ağırlık (yük) */
const MALLAR={
 bugday:{ad:'Buğday',b:6,t:3,br:'çuval',kat:'yemek',w:1},
 balik:{ad:'Tuzlu balık',b:6,t:1.2,br:'sepet',kat:'yemek',w:1},
 zeytin:{ad:'Zeytin',b:7,t:1,br:'küfe',kat:'yemek',w:1},
 uzum:{ad:'Üzüm',b:5,t:1.2,br:'sepet',kat:'yemek',w:1},
 arpa:{ad:'Arpa',b:4,t:2,br:'çuval',kat:'ham',w:1},
 yun:{ad:'Yün',b:10,t:.8,br:'denk',kat:'ham',w:1},
 deri:{ad:'Deri',b:12,t:.7,br:'deste',kat:'ham',w:1},
 demir:{ad:'Demir',b:18,t:.5,br:'külçe',kat:'ham',w:1},
 komur:{ad:'Kömür',b:4,t:1,br:'çuval',kat:'ham',w:1},
 kereste:{ad:'Kereste',b:8,t:1,br:'yük',kat:'ham',w:2},
 tuz:{ad:'Tuz',b:5,t:.8,br:'çuval',kat:'ham',w:1},
 celik:{ad:'Çelik',b:45,t:.15,br:'külçe',kat:'ham',w:1},
 dimisk:{ad:'Dımışk çeliği',b:110,t:.05,br:'külçe',kat:'ham',w:1},
 boynuz:{ad:'Boynuz ve sinir',b:14,t:.2,br:'deste',kat:'ham',w:1},
 at:{ad:'Yük beygiri',b:160,t:.06,br:'baş',kat:'hayvan',w:0,kap:45},
 katir:{ad:'Katır',b:90,t:.06,br:'baş',kat:'hayvan',w:0,kap:30},
 binek:{ad:'Binek atı',b:260,t:.03,br:'baş',kat:'hayvan',w:0,kap:10},
 sarap:{ad:'Şarap',b:20,t:.4,br:'fıçı',kat:'mamul',w:1},
 bira:{ad:'Bira',b:16,t:.4,br:'fıçı',kat:'mamul',w:1},
 sahtiyan:{ad:'Sahtiyan',b:41,t:.25,br:'deste',kat:'mamul',w:1},
 zeytinyagi:{ad:'Zeytinyağı',b:26,t:.3,br:'küp',kat:'mamul',w:1},
 ipek:{ad:'Ham ipek',b:60,t:.25,br:'denk',kat:'hediye',w:1},
 kumas:{ad:'Kumaş',b:35,t:.25,br:'top',kat:'hediye',w:1},
 kolye:{ad:'Gümüş kolye',b:120,t:.05,br:'adet',kat:'hediye',w:0},
 mucevher:{ad:'Mücevherli yüzük',b:400,t:.02,br:'adet',kat:'hediye',w:0},
 cam:{ad:'Murano camı',b:90,t:.05,br:'takım',kat:'hediye',w:1},
 kurk:{ad:'Samur kürkü',b:150,t:.04,br:'deste',kat:'hediye',w:1},
 hali:{ad:'İran halısı',b:200,t:.03,br:'adet',kat:'hediye',w:2},
 saat:{ad:'Nürnberg saati',b:350,t:.015,br:'adet',kat:'hediye',w:0},
 kilic:{ad:'Silah',b:90,t:.1,br:'adet',ozel:1,w:0}
};
const IKON={bugday:'🌾',balik:'🐟',zeytin:'🫒',uzum:'🍇',arpa:'🌿',yun:'🧶',deri:'🐂',demir:'⛓',komur:'⚫',kereste:'🪵',tuz:'🧂',celik:'🔩',dimisk:'💎',boynuz:'🦴',at:'🐎',katir:'🫏',binek:'🏇',sarap:'🍷',bira:'🍺',sahtiyan:'👞',zeytinyagi:'🏺',ipek:'🧵',kumas:'🧣',kolye:'📿',mucevher:'💍',cam:'🍶',kurk:'🦊',hali:'🎨',saat:'⏱',kilic:'⚔'};
const ik=g=>IKON[g]||'📦';
const KATLAR=[['yemek','🍞 Yemek'],['ham','🪵 Ham madde'],['mamul','🏺 Mamul'],['hediye','🎁 Hediyelik'],['hayvan','🐎 Hayvan']];
const YEMEKLER=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='yemek');
/* Zırhlar: z = koruma, b = taban fiyat, buyuk = yalnız büyük şehirlerde */
const ZIRHLAR={
 deribas:{ad:'Deri başlık',slot:'bas',z:3,b:30},
 migfer:{ad:'Demir miğfer',slot:'bas',z:8,b:100},
 tolga:{ad:'Sipahi tolgası',slot:'bas',z:14,b:240,buyuk:1},
 kece:{ad:'Keçe zırh',slot:'govde',z:6,b:70},
 zincir:{ad:'Zincir zırh',slot:'govde',z:15,b:280},
 pullu:{ad:'Pullu zırh',slot:'govde',z:24,b:650,buyuk:1},
 cicak:{ad:'Çiçak miğferi',slot:'bas',z:18,b:420,buyuk:1},
 korazin:{ad:'Korazin (pul-zincir)',slot:'govde',z:20,b:460},
 krug:{ad:'Yaldızlı levha zırh',slot:'govde',z:30,b:1200,buyuk:1},
 derikol:{ad:'Deri kolçak',slot:'kol',z:2,b:25},
 demirkol:{ad:'Demir kolçak',slot:'kol',z:5,b:90},
 dizcek:{ad:'Demir dizçek',slot:'bacak',z:4,b:80}
};
const SLOTAD={bas:'Başlık',govde:'Gövde zırhı',kol:'Kolçak',bacak:'Dizçek',silah:'Silah',kiyafet:'Kıyafet'};
const KUL_RENK={osm:'#3fa34d',ven:'#e0604a',alm:'#e8d24a',mos:'#7ab4ec',kir:'#c88ae0',saf:'#4ad0b0'};
const KUL_AD={osm:'Osmanlı',ven:'Venedik',alm:'Alman',mos:'Moskova',kir:'Kırım',saf:'Safevi'};
Object.keys(CITY_EK).forEach(c=>CITY_EK[c].kul='osm');
Object.assign(CITY_EK,{
 budin:{kul:'osm',b:2,lord:'Kasım Paşa',unvan:'Beylerbeyi',not:"Tuna kıyısında; 1541'den beri Osmanlı elinde, Macar sınırının kalesi."},
 venedik:{kul:'ven',b:3,lord:'Marco Contarini',unvan:'Podestà',not:'Lagün üstünde tüccar cumhuriyetinin kalbi; Murano camı ve deniz ticareti.'},
 zara:{kul:'ven',b:1,lord:'Pietro Morosini',unvan:'Kont',not:'Dalmaçya kıyısında Venedik limanı ve kalesi.'},
 kandiye:{kul:'ven',b:1,lord:'Andrea Venier',unvan:'Kaptan',not:"Girit'te Venedik kalesi; şarap, zeytin ve deniz yolları."},
 viyana:{kul:'alm',b:3,lord:'Leopold von Hardegg',unvan:'Kont',not:'Habsburg kalesi; 1529 kuşatmasını atlatmış surlar.'},
 prag:{kul:'alm',b:2,lord:'Wenzel von Rosenberg',unvan:'Burgrave',not:'Vltava üstünde taş köprü; bira, cam ve gümüş.'},
 nurnberg:{kul:'alm',b:2,lord:'Hans Imhoff',unvan:'Belediye reisi',not:'Serbest imparatorluk kenti; zanaatkârlar, saatler ve zırh işi.'},
 moskova:{kul:'mos',b:3,lord:'Fyodor Belsky',unvan:'Boyar',not:'Kremlin surları ve soğan kubbeler; kürk, bal ve deri ticareti.'},
 novgorod:{kul:'mos',b:2,lord:'Ivan Shuisky',unvan:'Voyvoda',not:'Eski tüccar şehri; kuzey ormanlarının kürkü buradan geçer.'},
 smolensk:{kul:'mos',b:1,lord:'Pyotr Obolensky',unvan:'Voyvoda',not:'Dinyeper üstünde batıya bakan sınır kalesi.'},
 bahcesaray:{kul:'kir',b:2,lord:'Ahmed Şirin Mirza',unvan:'Bey',not:'Hanlığın sarayı ve bahçeleri; at, tuz ve yün.'},
 orkapi:{kul:'kir',b:1,lord:'Arslan Mansur Mirza',unvan:'Kale beyi',not:"Kırım'ın kapısı Or Kalesi; bozkırın ve atların diyarı."},
 tebriz:{kul:'saf',b:2,lord:'Hüseyin Han Ustaclu',unvan:'Beylerbeyi',not:'Kervan yollarının kavşağı; ipek, halı ve deri.'},
 kazvin:{kul:'saf',b:2,lord:'Ali Han Şamlu',unvan:'Han',not:'Şahın sarayına yakın, bağlarla çevrili şehir.'},
 isfahan:{kul:'saf',b:2,lord:'Mirza Kasım Rumlu',unvan:'Han',not:'Zayende Rud kıyısında; halı ve ipek dokumaları.'}});
const KOYLER={
 istanbul:[['bugday','Çatalca'],['balik','Silivri'],['kereste','Şile']],
 edirne:[['arpa','Uzunköprü'],['at','Havsa'],['deri','Keşan']],
 selanik:[['zeytin','Kassandra'],['tuz','Vardar ağzı'],['yun','Langaza']],
 belgrad:[['demir','Rudnik'],['komur','Avala'],['arpa','Zemun']],
 bursa:[['ipek','Kestel'],['uzum','Gürsu'],['kereste','Keles']],
 izmir:[['uzum','Urla'],['zeytin','Karaburun'],['balik','Foça']],
 ankara:[['yun','Çubuk'],['tuz','Tuz gölü kıyısı'],['deri','Ayaş'],['boynuz','Haymana']],
 konya:[['bugday','Ereğli'],['deri','Çumra'],['arpa','Akşehir'],['katir','Karapınar']],
 halep:[['ipek','Antakya ovası'],['bugday','Bab'],['tuz','Cebbul']]
};
const KOY_URETIM=8;            /* bir köy, malın tüketim katsayısının 8 katı üretir */
Object.assign(KOYLER,{
 budin:[['bugday','Peşte ovası'],['at','Kecskemét'],['balik','Tuna kıyısı']],venedik:[['balik','Chioggia'],['tuz','Lagün tuzlası'],['kereste','Treviso']],
 zara:[['balik','Nin'],['zeytin','Pag'],['tuz','Pag tuzlası']],kandiye:[['zeytin','Resmo'],['uzum','Malevizi'],['balik','Hanya']],
 viyana:[['bugday','Marchfeld'],['uzum','Grinzing'],['demir','Steyr']],prag:[['arpa','Žatec'],['demir','Kladno'],['kereste','Šumava']],
 nurnberg:[['demir','Amberg'],['komur','Frankenwald'],['arpa','Franken']],moskova:[['bugday','Kolomna'],['kereste','Mozhaysk'],['deri','Dmitrov']],
 novgorod:[['kurk','Karelya'],['balik','İlmen gölü'],['kereste','Ladoga']],smolensk:[['bugday','Vyazma'],['deri','Dorogobuzh'],['yun','Roslavl']],
 bahcesaray:[['at','Karasu'],['tuz','Sivaş'],['yun','Kırım dağları']],orkapi:[['at','Nogay bozkırı'],['deri','Bozkır obaları'],['bugday','Kırım ovası']],
 tebriz:[['ipek','Gilan'],['yun','Ahar'],['deri','Merend']],kazvin:[['bugday','Kazvin ovası'],['uzum','Kazvin bağları'],['at','Elburz']],
 isfahan:[['ipek','Kaşan'],['bugday','Zayende ovası'],['yun','Bahtiyari']]});
const SEHIR_URETIM={edirne:[['binek',8]],selanik:[['katir',8],['sarap',7.5]],istanbul:[['binek',6],['dimisk',4],['celik',6],['kolye',8],['mucevher',10],['sarap',7.5],['bira',7.5],['sahtiyan',7.5],['zeytinyagi',7.5],['kilic',6]],ankara:[['bira',7.5]],bursa:[['at',8],['kumas',9]],halep:[['katir',8],['dimisk',8],['celik',10],['kolye',8],['mucevher',6],['kumas',9],['sahtiyan',7.5],['kilic',6]],konya:[['zeytinyagi',7.5]],belgrad:[['kilic',6]]};
Object.assign(SEHIR_URETIM,{izmir:(SEHIR_URETIM.izmir||[]).concat([['zeytinyagi',6]]),zara:[['zeytinyagi',6]],venedik:[['cam',8],['kumas',6]],nurnberg:[['saat',6],['kilic',6]],viyana:[['bira',7.5],['celik',4]],prag:[['bira',7.5],['cam',4]],budin:[['sarap',7.5]],moskova:[['kurk',4],['sahtiyan',6]],tebriz:[['hali',6],['kumas',6]],isfahan:[['hali',6],['dimisk',3]],kazvin:[['sahtiyan',6]],bahcesaray:[['kumas',4]],kandiye:[['sarap',6],['zeytinyagi',6]]});
const ATOLYE_TUR={
 sarap:{ad:'Şarap atölyesi',g:'uzum',c:'sarap'},
 bira:{ad:'Bira dükkânı',g:'arpa',c:'bira'},
 dokuma:{ad:'Dokuma tezgâhı',g:'yun',c:'kumas'},
 tabakhane:{ad:'Tabakhane',g:'deri',c:'sahtiyan'},
 yag:{ad:'Yağhane',g:'zeytin',c:'zeytinyagi'}
};
const ATOLYE_BEDEL=16000, ATOLYE_GIRDI=15, ATOLYE_CIKTI=8, ATOLYE_UCRET=12, ATOLYE_OLCEK=5;
const GECIM=1;                 /* kişinin günlük yemek ve yatağı (akçe) */
const ASKER_PESIN=10, ASKER_GUNLUK=0.5, ADAM_GUN_CUVAL=20;
/* Asker türleri (Osmanlı). guc = savaştaki kişi başı güç; ucret = günlük; ust = terfi edeceği tür */
const ASKERLER={
 acemi:{ad:'Acemi oğlan',ik:'🧑',sinif:'piyade',tier:0,guc:0.6,pesin:6,ucret:0.3,ust:['azap','okcu','akinci']},
 azap:{ad:'Kalkanlı azap',ik:'🛡',sinif:'piyade',tier:1,guc:1.0,pesin:10,ucret:0.5,egitim:8,ust:['yeniceri']},
 okcu:{ad:'Azap okçusu',ik:'🏹',sinif:'okcu',tier:1,guc:1.1,pesin:12,ucret:0.6,egitim:10,ust:['kemankes']},
 akinci:{ad:'Akıncı',ik:'🐎',sinif:'suvari',tier:2,guc:1.6,pesin:30,ucret:1,egitim:25,ust:['sipahi']},
 sekban:{ad:'Sekban (paralı piyade)',ik:'🗡',sinif:'piyade',tier:2,guc:1.8,pesin:35,ucret:1},
 yeniceri:{ad:'Yeniçeri',ik:'⚔',sinif:'piyade',tier:3,guc:2.6,ucret:2,egitim:40},
 kemankes:{ad:'Kemankeş',ik:'🎯',sinif:'okcu',tier:3,guc:2.4,ucret:1.8,egitim:35},
 sipahi:{ad:'Sipahi süvarisi',ik:'🏇',sinif:'suvari',tier:3,guc:3.0,ucret:2.5,egitim:60,at:true}
};
const SINIFAD={piyade:'Piyade',okcu:'Okçu',suvari:'Süvari'};
const ASKER_KUL={
 osm:{acemi:'Acemi oğlan',azap:'Kalkanlı azap',okcu:'Azap okçusu',akinci:'Akıncı',yeniceri:'Yeniçeri',kemankes:'Kemankeş',sipahi:'Sipahi süvarisi'},
 ven:{acemi:'Popolano acemi',azap:'Schiavone piyadesi',okcu:'Arbaletçi',akinci:'Stradiot',yeniceri:'Zırhlı fanti',kemankes:'Ceneviz arbaletçisi',sipahi:'Ağır stradiot'},
 alm:{acemi:'Köylü acemi',azap:'Landsknecht mızrakçısı',okcu:'Arkebüzcü',akinci:'Hafif süvari',yeniceri:'Doppelsöldner',kemankes:'Usta arkebüzcü',sipahi:'Reiter süvarisi'},
 mos:{acemi:'Köylü acemi',azap:'Mızraklı piyade',okcu:'Okçu',akinci:'Hafif atlı',yeniceri:'Strelets tüfekçisi',kemankes:'Usta okçu',sipahi:'Boyar süvarisi'},
 kir:{acemi:'Genç Tatar',azap:'Tatar piyadesi',okcu:'Atlı okçu',akinci:'Nogay atlısı',yeniceri:'Kırım muhafızı',kemankes:'Usta atlı okçu',sipahi:'Mirza süvarisi'},
 ita:{acemi:'Contadino acemi',azap:'Pikeli fante',okcu:'Arbaletçi',akinci:'Hafif cavalleggero',yeniceri:'Kondotiyer piyadesi',kemankes:'Usta arkebüzcü',sipahi:'Kondotiyer süvarisi'},
 fra:{acemi:'Köylü acemi',azap:'Gascon piyadesi',okcu:'Arbaletçi',akinci:'Hafif süvari',yeniceri:'İsviçreli paralı',kemankes:'Arkebüzcü',sipahi:'Jandarm şövalyesi'},
 leh:{acemi:'Köylü acemi',azap:'Hajduk piyadesi',okcu:'Kazak okçusu',akinci:'Kazak atlısı',yeniceri:'Piechota tüfekçisi',kemankes:'Usta kazak okçusu',sipahi:'Kanatlı hüsar'},
 saf:{acemi:'Köylü acemi',azap:'Safevi piyadesi',okcu:'Okçu',akinci:'Hafif atlı',yeniceri:'Tüfengçi',kemankes:'Kızılbaş okçusu',sipahi:'Kızılbaş süvarisi'}};
const KUL_CARP={ven:{okcu:1.1},alm:{piyade:1.12},mos:{piyade:1.05},kir:{suvari:1.15,okcu:1.05},saf:{suvari:1.1}};
const tk=(t,kul)=>kul==='osm'?t:t+'_'+kul;
Object.keys(ASKER_KUL).forEach(kul=>{if(kul==='osm')return;['acemi','azap','okcu','akinci','yeniceri','kemankes','sipahi'].forEach(t=>{const A=ASKERLER[t];const m=(KUL_CARP[kul]||{})[A.sinif]||1;ASKERLER[tk(t,kul)]=Object.assign({},A,{ad:ASKER_KUL[kul][t],kul,guc:Math.round(A.guc*m*100)/100,ust:A.ust?A.ust.map(u=>tk(u,kul)):undefined});});});
const RUMELI=['edirne','belgrad','selanik'];
const TERFI_XP=10;
/* Silahlar: girdi = ham madde, zor = gereken zanaat, s = kalite 100'deki değerler (kesme, delme, ezme, hız, erişim) */
const SILAHLAR={
 kilic:{ad:'Kılıç',girdi:{maden:2,komur:1,kereste:1},zor:0,gun:3,b:110,s:[80,55,10,75,55]},
 balta:{ad:'Teber (balta)',girdi:{maden:2,kereste:2,komur:1},zor:0,gun:3,b:85,s:[85,15,50,50,50]},
 mizrak:{ad:'Mızrak',girdi:{maden:1,kereste:3,komur:1},zor:0,gun:2,b:70,s:[20,92,10,60,95]},
 gurz:{ad:'Gürz',girdi:{maden:3,komur:1,kereste:1},zor:40,gun:3,b:100,s:[5,5,95,55,45]},
 pala:{ad:'Pala',girdi:{maden:2,komur:1,kereste:1,deri:1},zor:80,gun:3,b:140,s:[92,35,15,70,55]},
 yay:{ad:'Türk yayı',girdi:{kereste:2,boynuz:2,deri:1},zor:150,gun:5,b:160,s:[0,85,0,65,100]},
 yatagan:{ad:'Yatağan',girdi:{maden:2,komur:1,kereste:1},zor:150,gun:3,b:180,s:[78,70,10,85,50]},
 cifte:{ad:'Çift elli kılıç',girdi:{maden:3,komur:2,kereste:1,deri:1},zor:220,gun:4,b:230,s:[95,60,25,45,80]}
};
/* Maden: kalite bonusu ve ulaşılabilecek en yüksek kalite */
const MADEN={demir:{ad:'Demir',on:'',bonus:0,cap:60},celik:{ad:'Çelik',on:'Çelik ',bonus:15,cap:80},dimisk:{ad:'Dımışk çeliği',on:'Dımışk ',bonus:30,cap:100}};
function tarif(t,m){const G=SILAHLAR[t].girdi,o={};for(const x in G){if(x==='maden')o[m||'demir']=(o[m||'demir']||0)+G[x];else o[x]=(o[x]||0)+G[x];}return o;}
const madenli=t=>'maden' in SILAHLAR[t].girdi;
const STATAD=['Kesme','Delme','Ezme','Hız','Erişim'];
function silahStat(w){const T=SILAHLAR[w.t];return T.s.map(v=>Math.round(v*(0.4+0.6*w.q/100)));}
function silahGucu(w){if(!w)return 0;const s=silahStat(w);return Math.round(Math.max(s[0],s[1],s[2])*0.7+s[3]*0.15+s[4]*0.15);}
function silahAd(w){const on=w.m&&MADEN[w.m]?MADEN[w.m].on:'';return on+(on?SILAHLAR[w.t].ad.toLocaleLowerCase('tr'):SILAHLAR[w.t].ad)+' (kalite '+w.q+')';}
/* Nam kademeleri (eski oyunun kuralı) */
const NAM=[{ad:'Kimsesiz',i:0,cap:10},{ad:'Tanınan',i:60,cap:25},{ad:'Saygın',i:300,cap:50},{ad:'Nam salmış',i:900,cap:100},{ad:'Şanlı',i:2500,cap:200},{ad:'Efsane',i:7000,cap:500}];
const EMIRLER=[
 {k:'kanat',ad:'Süvariyle kanattan vur',not:'Süvarin çoksa ve taktik 200+ ise çok güçlü; süvarin yoksa ters teper.',f:(t,o)=>o.suvari<0.15?0.75:0.9+o.suvari*(t>=200?1.1:0.6)},
 {k:'okcu',ad:'Okçuları öne sür',not:'Okçu oranın kadar güç katar.',f:(t,o)=>0.85+o.okcu*0.9},
 {k:'merkez',ad:'Piyadeyle merkezden ilerle',not:'Dengeli; piyaden çoksa biraz daha güçlü.',f:(t,o)=>0.9+o.piyade*0.35},
 {k:'cek',ad:'Geri çekil',not:'Ordunun %15\'i kaybolur, savaş biter.',f:null},
 {k:'yedek',ad:'Yedeği savaşa sür',not:'Bir kez kullanılır; bu turda güç +%35.',f:()=>1.35},
 {k:'pusu',ad:'Pusudan vur',not:'Yalnız ormanda ve ilk turda; güç +%60.',f:()=>1.6}
];
const HAYDUT_ADLAR=['Eşkıya Yusuf','Haydut Kara Mehmed','Çete reisi Hasan','Yol kesen Ali','Deli Bekir'];
const ARENA=[{ad:'Kasabalı pehlivan',itibar:0,guc:120,odul:20,nm:10},{ad:'Yiğit Ahmed',itibar:500,guc:280,odul:60,nm:30},{ad:'Şampiyon Kara Yusuf',itibar:4000,guc:520,odul:150,nm:80}];
const ADAY_YOLDAS=[{ad:'Kara Halil',uzm:'dovus',ucret:1,bedel:60,not:'Arenada ve savaşta güç katar.'},{ad:'Emine Hatun',uzm:'izsurme',ucret:1,bedel:60,not:'Yolda pusuyu önceden görür.'},{ad:'Mustafa Çavuş',uzm:'binicilik',ucret:1.5,bedel:90,not:'Yolculukları kısaltır.'}];
const BINALAR=[
 {k:'lord',ad:'Lordun salonu',i:'🏛',sahne:'divan'},
 {k:'han',ad:'Han',i:'🏚',sahne:'meyhane'},
 {k:'tuccar',ad:'Tüccar',i:'🧳',sahne:'liman'},
 {k:'pazar',ad:'Pazar (al/sat)',i:'⚖',sahne:'pazar'},
 {k:'demirci',ad:'Demirci',i:'⚒',sahne:'demirhane'},
 {k:'atolye',ad:'Atölye / dükkân',i:'🏗',sahne:'koy'},
 {k:'kapi',ad:'Şehir kapısı',i:'🚪',sahne:'kapi'},
 {k:'mulk',ad:'Mülkler',i:'🏡',sahne:'koy'}
];
const SEHIR_GORUNUM={
 istanbul:{tip:'haliç',kubbe:'#3f7fa8',yer:'Haliç kıyısı'},edirne:{tip:'nehir',kubbe:'#2f7a6a',yer:'Tunca ve Meriç kıyısı'},
 selanik:{tip:'liman',kubbe:'#7a5a20',yer:'Körfez limanı'},belgrad:{tip:'tepe',kubbe:'#3f6a7a',yer:'Tuna ve Sava birleşimi'},
 bursa:{tip:'dag',kubbe:'#2f7a4a',yer:'Uludağ eteklerinde'},izmir:{tip:'korfez',kubbe:'#2f6a8a',yer:'Körfez kıyısı'},
 ankara:{tip:'kale',kubbe:'#8a5a2a',yer:'Kale tepesi'},konya:{tip:'ova',kubbe:'#2f8f8a',yer:'Ova ortasında'},halep:{tip:'kale',kubbe:'#8a6a2a',yer:'Kale ve çarşılar'}
};
Object.assign(SEHIR_GORUNUM,{budin:{tip:'nehir',kubbe:'#3f7a6a',yer:'Tuna kıyısı'},venedik:{tip:'liman',kubbe:'#8a2a1e',yer:'Lagün ve kanallar'},zara:{tip:'liman',kubbe:'#8a3a22',yer:'Adriyatik kıyısı'},kandiye:{tip:'korfez',kubbe:'#8a3a22',yer:'Girit kıyısı'},
 viyana:{tip:'nehir',kubbe:'#3a3a3a',yer:'Tuna kıyısı'},prag:{tip:'nehir',kubbe:'#2a5a3a',yer:'Vltava kıyısı'},nurnberg:{tip:'kale',kubbe:'#5a2a1e',yer:'Kale tepesinin dibinde'},
 moskova:{tip:'nehir',kubbe:'#d4a84b',yer:'Moskova nehri kıyısı'},novgorod:{tip:'nehir',kubbe:'#2f7a4a',yer:'Volhov kıyısı'},smolensk:{tip:'tepe',kubbe:'#2f6aa8',yer:'Dinyeper tepeleri'},
 bahcesaray:{tip:'dag',kubbe:'#2f7a6a',yer:'Çürüksu vadisi'},orkapi:{tip:'ova',kubbe:'#6a4a8a',yer:'Kırım kıstağı'},
 tebriz:{tip:'dag',kubbe:'#1f9ab0',yer:'Sehend dağı eteği'},kazvin:{tip:'ova',kubbe:'#1f8ab8',yer:'Elburz eteği ovası'},isfahan:{tip:'nehir',kubbe:'#1fa0c0',yer:'Zayende Rud kıyısı'}});
const SEHIR_YERLESIM={
 istanbul:{han:[28,24,64,22],lord:[118,30,96,40],tuccar:[30,58,70,34],pazar:[118,90,90,34],demirci:[222,60,70,34],atolye:[28,108,76,30],kapi:[226,112,62,30]},
 edirne:{han:[28,26,64,22],lord:[112,36,92,40],tuccar:[24,70,74,32],pazar:[118,96,92,32],demirci:[222,70,72,32],atolye:[34,116,70,28],kapi:[236,122,56,28]},
 selanik:{han:[28,24,64,22],lord:[110,28,100,40],tuccar:[28,60,72,34],pazar:[114,88,94,34],demirci:[226,64,66,34],atolye:[30,108,74,30],kapi:[228,112,60,30]},
 belgrad:{han:[28,26,64,22],lord:[120,40,88,40],tuccar:[30,66,76,34],pazar:[120,100,90,32],demirci:[226,58,66,34],atolye:[30,118,76,28],kapi:[236,118,56,28]},
 bursa:{han:[28,26,64,22],lord:[116,36,92,40],tuccar:[30,70,74,34],pazar:[118,98,88,32],demirci:[222,72,70,34],atolye:[30,116,74,28],kapi:[228,124,60,28]},
 izmir:{han:[28,24,64,22],lord:[118,34,92,40],tuccar:[30,62,76,34],pazar:[120,92,90,34],demirci:[224,62,68,34],atolye:[30,112,76,30],kapi:[230,116,60,28]},
 ankara:{han:[28,30,64,24],lord:[104,30,112,44],tuccar:[24,84,70,32],pazar:[112,100,96,30],demirci:[226,84,68,32],atolye:[30,124,70,26],kapi:[230,126,58,26]},
 konya:{han:[30,28,64,24],lord:[120,44,88,40],tuccar:[34,74,72,32],pazar:[122,102,86,30],demirci:[226,78,64,32],atolye:[34,122,72,26],kapi:[236,124,56,26]},
 halep:{han:[28,24,64,22],lord:[112,26,104,42],tuccar:[28,64,72,34],pazar:[118,96,92,34],demirci:[228,66,64,34],atolye:[28,112,76,30],kapi:[234,116,56,28]}
};

/* Han ortamı medeniyete göre değişir (bölgeler açıldıkça kullanılır) */
const HAN_KULTUR={
 osm:{tur:'Kervansaray',yemek:'mercimek çorbası ve pilav',sahne:'',ortam:['Bir köşede bir âşık sazını akort ediyor; birkaç kervancı türküye eşlik ediyor.','Avluda develer çöktü; kervancılar yük denklerini istifliyor.','İki yeniçeri ocak başında tavla oynuyor, pullar tahtada takırdıyor.','Bir derviş sessizce tespih çekiyor; yanında bir kâse ayran.','Yorgun bir ulak atını ahıra çekiyor, tozlu yolun haberini anlatıyor.','Mangalda kahve değil, ıhlamur kaynıyor; yolcular battaniyelere sarınmış.']},
 saf:{tur:'Karvansara',yemek:'abgüşt ve demli çay',sahne:'hue-rotate(-15deg)',ortam:['Bir şair Hafız\'tan beyitler okuyor.','İpek denkleri tavana kadar istiflenmiş.']},
 ven:{tur:'Osteria',yemek:'polenta ve kırmızı şarap',sahne:'hue-rotate(20deg) saturate(1.2)',ortam:['Gondolcular masada zar atıyor.','Rialto\'dan gelen tüccarlar Levant fiyatlarını tartışıyor.']},
 alm:{tur:'Gasthof',yemek:'kara ekmek, sucuk ve bira',sahne:'saturate(.8) brightness(.9)',ortam:['Lonca ustaları uzun masada bira testilerini tokuşturuyor.','Bir paralı asker Landsknecht şarkısı söylüyor.']},
 mos:{tur:'Kabak',yemek:'lahana çorbası ve kvas',sahne:'saturate(.6) hue-rotate(-30deg)',ortam:['Soba gürül gürül yanıyor; dışarıda kar.','Sakallı arabacılar semaver başında.']},
 kir:{tur:'Han',yemek:'kımız ve haşlanmış et',sahne:'sepia(.3)',ortam:['Atlılar keçelerin üstünde bağdaş kurmuş.','Bir ozan kopuz çalıyor.']}
};
const HANLAR={istanbul:['Kervancılar Hanı','Hüseyin'],edirne:['Tunca Kervansarayı','Mehmed Ağa'],selanik:['İskele Hanı','Yorgo'],belgrad:['Sınır Hanı','Mustafa'],bursa:['Koza Han','İbrahim'],izmir:['Körfez Hanı','Ali'],ankara:['Tiftik Hanı','Osman'],konya:['Ova Kervansarayı','Bekir'],halep:['İpek Kervansarayı','Selim']};
Object.assign(HANLAR,{budin:['Tuna Kervansarayı','Kemal'],venedik:['Osteria del Leone','Giacomo'],zara:['Osteria della Riva','Nikola'],kandiye:['Taverna di Candia','Manolis'],viyana:['Gasthof zum Hirschen','Hans'],prag:['Hostinec U Zlatého','Jakub'],nurnberg:['Gasthof zur Sonne','Konrad'],moskova:['Kabak Kremlevski','Pyotr'],novgorod:['Kabak Volhov','Semyon'],smolensk:['Kabak Dnepr','Grigori'],bahcesaray:['Han-Saray Kervanı','Temir'],orkapi:['Bozkır Hanı','Bahadır'],tebriz:['Karvansara-yı Şah','Rıza'],kazvin:['Kazvin Karvansarası','Bahram'],isfahan:['Zayende Karvansarası','Hasan']});
const SEHIR_KULTUR=k=>(CITY_EK[k]&&CITY_EK[k].kul)||'osm';
const VEREN_TUCCAR=['Hacı Ömer','Bezzaz Davud','Tüccar Rıdvan','Kervanbaşı Yakub','Attar Salih','Kuyumcu İshak'];
const MAX_GOREV=3, SINIR_HARC=20;
/* Lord hizmeti dereceleri */
const BAHSIS=15, PARALI_HARC=30;
const HIZMET={
 parali:{ad:'Paralı asker',nam:1,iliski:0,not:'Lordun sancağı altında ücretle savaşırsın. Günde 6 akçe + asker başına 0,8 akçe ödenir; lordla ilişkin ve itibarın yavaş yavaş artar; onun yol haydudu işlerinde ödül %50 fazla.'},
 timar:{ad:'Tımarlı sipahi (vasal)',nam:2,iliski:30,gelir:60,capEk:15,not:'Sadakat yemini edersin; lord sana bir köyün tımarını verir. Haftada 60 akçe gelir, ordu sınırı +15, lordun şehrinde asker %30 ucuz.'},
 zeamet:{ad:'Zeamet sahibi (vasal)',nam:3,iliski:60,gelir:200,capEk:40,not:'Tımarın büyür: haftada 200 akçe, ordu sınırı +40. Lord seni sefere çağırabilir (sonraki adım).'}
};
