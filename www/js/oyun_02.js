/* =====================================================================
   CROWN OF ASH
   Kurallar: oyuncu kendisi çıkmadıkça yer değişmez; zar yok, sonuç beceriden;
   metinler gerçek durumdan üretilir; fiyatlar arz ve talepten doğar.
   Ölçü: G = vasıfsız işçinin günlük ücreti ≈ 4 akçe (1550'ler).
   ===================================================================== */
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>Math.round(n).toLocaleString('tr-TR');
/* Türkçe ek: ekle('Bursa','ye') → Bursa'ya, ekle('Halep','de') → Halep'te */
function ekle(w,k){const l=w.toLocaleLowerCase('tr');const sesli='aeıioöuü';let v='a';for(let i=l.length-1;i>=0;i--)if(sesli.includes(l[i])){v=l[i];break;}
 const kalin='aıou'.includes(v),son=l[l.length-1],sert='çfhkpsşt'.includes(son),bv=sesli.includes(son);const de=(sert?'t':'d')+(kalin?'a':'e');
 const d4={a:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v];const sw=w.trim().split(/\s+/),iy=bv&&sw.length>1&&(/^[a-zçğıöşü]/.test(sw[sw.length-1])||/^(Kalesi|Derbendi|Konağı)$/.test(sw[sw.length-1]));if(iy&&k!=='in'&&k!=='dasın'){const g={yi:'n'+d4,ye:'n'+(kalin?'a':'e'),de:'nd'+(kalin?'a':'e'),da:'nd'+(kalin?'a':'e'),den:'nd'+(kalin?'an':'en'),deki:'nd'+(kalin?'aki':'eki')}[k];if(g)return w+"'"+g;}
 const f={yi:(bv?'y':'')+d4,in:(bv?'n':'')+d4+'n',ye:(bv?'y':'')+(kalin?'a':'e'),de,da:de,den:de+'n',deki:de+'ki',dasın:de+(kalin?'sın':'sin')}[k];return w+"'"+f;}
const isaret=n=>(n>0?'+':n<0?'−':'')+fmt(Math.abs(n));

/* ================= VERİ ================= */
const SKILLS=[{k:'dovus',ad:'Dövüş'},{k:'binicilik',ad:'Binicilik'},{k:'ticaret',ad:'Ticaret'},{k:'zanaat',ad:'Zanaat'},{k:'bilgi',ad:'Bilgi'},{k:'hitabet',ad:'Hitabet'},{k:'izsurme',ad:'İz sürme'},{k:'siyaset',ad:'Siyaset'},{k:'taktik',ad:'Taktik'}];
const SKAD=k=>SKILLS.find(s=>s.k===k).ad;
const CIVS=[
{k:'osm',ad:'Osmanlı',bolge:'Anadolu ve Rumeli',han:'Kervansaray hanı',merkez:'Çarşı meydanı',d:'Sipahi düzeni, medrese ve yeni fethedilmiş topraklar.'},
{k:'saf',ad:'Safevi İran',bolge:'İran platosu',han:'Kervansaray hanı',merkez:'Ulu Çarşı',d:'Şii devlet, ipek yolu ve şah sarayı.'},
{k:'ven',ad:'Venedik Cumhuriyeti',bolge:'Adriyatik kıyısı',han:'Yabancı tüccar hanı',merkez:'Rialto Meydanı',d:'Deniz ticareti, loncalar ve uzak liman hatları.'},
{k:'alm',ad:'Alman İmparatorluğu',bolge:'Orta Avrupa',han:'Gasthof (han)',merkez:'Şehir meydanı',d:'Serbest imparatorluk kenti, demircilik ve yeni icatlar.'},
{k:'mos',ad:'Moskova Çarlığı',bolge:'Doğu Avrupa ovası',han:'Kervansaray hanı',merkez:'Kremlin çevresi',d:'Yükselen dük, uzun kışlar ve geniş ormanlar.'},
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
{yas:18,b:'On sekiz yaşındasın. Hayat artık senin.',s:[{m:'Bir lordun atlarına baktın.',e:{binicilik:12,taktik:6}},{m:'Bir kervana katılıp yola çıktın.',e:{ticaret:8,izsurme:6}},{m:'Köy meydanında konuşmacılık yaptın.',e:{hitabet:12,siyaset:6}},{m:'Bir sarayda elçi yardımcısı oldun.',e:{siyaset:12,bilgi:6}}]}
];
/* Dünya haritası (aynen korunuyor) */
const CITIES={
 istanbul:{ad:"İstanbul",lon:28.97,lat:41.01},edirne:{ad:"Edirne",lon:26.56,lat:41.68},selanik:{ad:"Selanik",lon:22.94,lat:40.64},
 belgrad:{ad:"Belgrad",lon:20.46,lat:44.79},bursa:{ad:"Bursa",lon:29.35,lat:39.55/* gerçeği 29.06/40.19: İstanbul'a yapışıyordu, Ömer ayırttı */},izmir:{ad:"İzmir",lon:27.14,lat:38.42},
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
/* 29 Aralık yeni ekonomi (Ömer: Bannerlord sırası, savaş en üstte): atölye ölçeği 5'ti */
const ATOLYE_BEDEL=16000, ATOLYE_GIRDI=15, ATOLYE_CIKTI=8, ATOLYE_UCRET=12, ATOLYE_OLCEK=2.5;
/* Bannerlord'da atölye sayısı klan seviyesi+1'dir; burada nam+1 (en çok 6) */
const atolyeSiniri=()=>Math.min(6,1+nam());
const GECIM=1;                 /* kişinin günlük yemek ve yatağı (akçe) */
/* 29 Aralık ikinci tur: bir çuval 20 adam-gündü; erzak ordunun ücretine yakın tutuyordu (Bannerlord'da ücretin onda biri kadar) */
const ASKER_PESIN=10, ASKER_GUNLUK=0.5, ADAM_GUN_CUVAL=60;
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
 ven:{acemi:'Popolano acemi',azap:'Schiavone piyadesi',okcu:'Arkebüzcü',akinci:'Stradiot',yeniceri:'Zırhlı fanti',kemankes:'Usta arkebüzcü',sipahi:'Ağır stradiot'},
 alm:{acemi:'Köylü acemi',azap:'Landsknecht mızrakçısı',okcu:'Arkebüzcü',akinci:'Hafif süvari',yeniceri:'Doppelsöldner',kemankes:'Usta arkebüzcü',sipahi:'Reiter süvarisi'},
 mos:{acemi:'Köylü acemi',azap:'Mızraklı piyade',okcu:'Okçu',akinci:'Hafif atlı',yeniceri:'Strelets tüfekçisi',kemankes:'Usta okçu',sipahi:'Boyar süvarisi'},
 kir:{acemi:'Genç Tatar',azap:'Tatar piyadesi',okcu:'Atlı okçu',akinci:'Nogay atlısı',yeniceri:'Kırım muhafızı',kemankes:'Usta atlı okçu',sipahi:'Mirza süvarisi'},
 ita:{acemi:'Contadino acemi',azap:'Pikeli fante',okcu:'Arkebüzcü',akinci:'Hafif cavalleggero',yeniceri:'Kondotiyer piyadesi',kemankes:'Usta arkebüzcü',sipahi:'Kondotiyer süvarisi'},
 fra:{acemi:'Köylü acemi',azap:'Gascon piyadesi',okcu:'Arkebüzcü',akinci:'Hafif süvari',yeniceri:'Eski bant gazisi',kemankes:'Usta arkebüzcü',sipahi:'Jandarm şövalyesi'},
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
const NAM=[{ad:'Adsız',i:0,cap:10},{ad:'Tanınan',i:60,cap:25},{ad:'Saygın',i:300,cap:50},{ad:'Nam salmış',i:900,cap:100},{ad:'Şanlı',i:2500,cap:200},{ad:'Efsane',i:7000,cap:500}];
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
 {k:'pazar',ad:'Pazar',i:'⚖',sahne:'pazar'},
 {k:'ticaret',ad:'Ticaret',i:'⚖',sahne:'pazar'},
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
 parali:{ad:'Paralı asker',nam:1,iliski:0,not:'Lordun sancağı altında ücretle savaşırsın. Günde 6 akçe + asker başına 0,8 akçe ödenir; lordla ilişkin ve namın yavaş yavaş artar; onun yol haydudu işlerinde ödül %50 fazla.'},
 timar:{ad:'Tımarlı sipahi (vasal)',nam:2,iliski:40,gelir:60,capEk:15,not:'Sadakat yemini edersin; lord sana bir köyün tımarını verir. Haftada 60 akçe gelir, ordu sınırı +15, lordun şehrinde asker %30 ucuz.'},
 zeamet:{ad:'Zeamet sahibi (vasal)',nam:3,iliski:60,gelir:200,capEk:40,not:'Tımarın büyür: haftada 200 akçe, ordu sınırı +40. Lord seni sefere çağırabilir (sonraki adım).'}
};

/* ================= DURUM ================= */
const KAYIT='tg_yeni_save', SURUM=2;
let S=null, TICK=null;
const UI={sekme:'harita',hiz:1,defterMal:'bugday',silOnay:false};
let CFG={fs:1,sk:0};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tg_yeni_cfg')||'{}'))}catch(e){}
function cfgKaydet(){try{localStorage.setItem('tg_yeni_cfg',JSON.stringify(CFG))}catch(e){}}
function fresh(){return{v:SURUM,itibarV:2,ekran:'kimlik',ad:'',cins:'erkek',civ:null,dogum:null,asama:0,
 beceri:Object.fromEntries(SKILLS.map(s=>[s.k,0])),mekan:'',para:340,itibar:0,gun:0,yil0:1550,
 sehir:'bursa',mod:'sehir',panel:null,hedef:null,aktif:null,enc:null,savas:null,esirSecim:null,
 pazar:{},sok:[],dedikodu:[],fiyatDefteri:{},sohbetGun:{},kabulGun:{},lordIliski:{},
 stok:{},maliyet:{},kiliclar:[],donanim:{bas:null,govde:null,kol:null,bacak:null,silah:null,kiyafet:'entari',kafa:null,alt:'salvar',ayak:'carik'},kiyafetler:['entari','salvar','carik'],canta:[],hediyeGun:{},isler:{},gorevler:[],hanciGun:{},hizmet:null,hizmetKesir:0,kabulIzin:{},kisiler:[],es:null,cocuklar:[],tarihDone:[],haberler:[],duello:null,kusatma:null,sohbet:null,atolyeler:[],raporlar:[],gunluk:[],
 asker:{sayi:0,moral:70},ordu:{},tecrube:{},havuz:{},ucretKesir:0,erzakKesir:0,acGun:0,yoldas:[],arenaLog:[],son:null}}
function yukle(){try{let r=null;try{r=localStorage.getItem(KAYIT);}catch(e){}if(!r&&typeof BULUT!=='undefined')r=BULUT.yedekJ||null;if(!r){try{r=localStorage.getItem(YEDEK);}catch(e){}}if(!r)return null;let k;try{k=JSON.parse(r);}catch(e){let y=null;try{y=localStorage.getItem(YEDEK);}catch(e2){}k=y?JSON.parse(y):null;}if(!(k&&k.v===SURUM&&k.ekran==='oyun'))return null;k.donanim=k.donanim||{bas:null,govde:null,silah:null};k.donanim.kol=k.donanim.kol||null;k.donanim.bacak=k.donanim.bacak||null;k.donanim.kiyafet=k.donanim.kiyafet||'entari';k.kiyafetler=k.kiyafetler||['entari'];k.canta=k.canta||[];k.hediyeGun=k.hediyeGun||{};k.isler=k.isler||{};k.gorevler=k.gorevler||[];k.hanciGun=k.hanciGun||{};k.kabulIzin=k.kabulIzin||{};if(!k.itibarV){const o=[0,16,31,46,61,81,100],y=[0,100,500,1500,4000,10000,12000];const v=k.itibar||0;let r=0;for(let i=0;i<6;i++)if(v>=o[i])r=y[i]+(Math.min(v,o[i+1])-o[i])/(o[i+1]-o[i])*(y[i+1]-y[i]);k.itibar=Math.round(r);k.itibarV=2;}if(!k.ordu){k.ordu=k.asker.sayi?{azap:k.asker.sayi}:{};}k.tecrube=k.tecrube||{};k.havuz=k.havuz||{};if(k.hizmet===undefined)k.hizmet=null;k.hizmetKesir=k.hizmetKesir||0;k.kiliclar=(k.kiliclar||[]).map(w=>typeof w==='number'?{t:'kilic',q:w}:w);if(typeof k.donanim.silah==='number')k.donanim.silah={t:'kilic',q:k.donanim.silah};for(const c in CITIES){if(!k.pazar[c]){k.pazar[c]={};for(const g in MALLAR)k.pazar[c][g]=Math.max(5,MALLAR[g].t*CITY_EK[c].b*25)*(uretimi(c,g)>0?1.5:0.5);}}for(const c in k.pazar)for(const g in MALLAR)if(k.pazar[c][g]==null)k.pazar[c][g]=Math.max(5,MALLAR[g].t*CITY_EK[c].b*25);return gocEt23(k)}catch(e){return null}}
/* yedek de silinir, yoksa yukle() silinen karakteri geri getirir; başka karakterin yedeğine dokunulmaz */
function sil(){try{const y=JSON.parse(localStorage.getItem(YEDEK)||'null'),k=S&&S.ad?S:JSON.parse(localStorage.getItem(KAYIT)||'null');if(!y||!k||(y.ad===k.ad&&y.dogum===k.dogum))localStorage.removeItem(YEDEK);}catch(e){}try{localStorage.removeItem(KAYIT)}catch(e){}}

/* ================= YARDIMCILAR ================= */
function tarih(){const y=S.yil0+Math.floor(S.gun/365);let m=null;try{m={ilkbahar:'İlkbahar',yaz:'Yaz',sonbahar:'Sonbahar',kis:'Kış'}[mevsim()];}catch(e){}return y+' '+(m||['İlkbahar','Yaz','Sonbahar','Kış'][Math.floor((S.gun%365)/91.25)%4]);}
/* Nam büyük bir ölçektir (Efsane = 10.000); kazanç namın yükseldikçe zorlaşır */
const namBolen=()=>1+0.3*nam();
function nam(){let t=0;NAM.forEach((x,i)=>{if(S.itibar>=x.i)t=i});return t;}
const iaseEk=()=>Math.floor(((S&&S.beceri&&S.beceri.iase)||0)/25)+((typeof window!=='undefined'&&window.__pkCap)?window.__pkCap():0);
const cap=()=>NAM[nam()].cap+(S.hizmet&&HIZMET[S.hizmet.tur].capEk||0)+iaseEk();
function beceriArt(k,n){S.beceri[k]=clamp(Math.round((S.beceri[k]||0)+n),0,1000);}
/* Yaptıkça gelişir: ilk puanlar hızlı, sonra yavaşlar */
function kazan(k,taban){const s=S.beceri[k]||0;const d=k==='dovus'?Math.max(0.2,1-s/750):Math.max(0.08,1-s/500);const n=Math.max(1,Math.round(taban*d));beceriArt(k,n);return n;}
function egitimFiyat(s){return Math.round(50*(1+s/500));}
function kapasite(){return 25+5*partiSayi()+Object.keys(MALLAR).reduce((a,g)=>a+(MALLAR[g].kap||0)*(S.stok[g]||0),0);}
function yukCarpani(){const y=yuk(),k=kapasite();return y<=k?1:Math.min(2,1+(y-k)/k);}
function zirh(){return ['bas','govde','kol','bacak'].reduce((a,sl)=>a+(S.donanim[sl]&&ZIRHLAR[S.donanim[sl]]?ZIRHLAR[S.donanim[sl]].z:0),0);}
function silahQ(){return silahGucu(S.donanim.silah);}
function kisiselGuc(){return Math.round((S.beceri.dovus+zirh()*4+silahQ())*(0.5+(S.can??100)/200));}
function yemekToplam(){return YEMEKLER.reduce((a,g)=>a+(S.stok[g]||0),0);}
function yemekCesit(){return YEMEKLER.filter(g=>(S.stok[g]||0)>0).length;}
/* sofra çeşidi → moral sınırı ve günlük artış; geniş hâli oyun_51_pazar.js'te */
function moralTavani(){const n=yemekCesit();return n>=3?85:n===2?75:70;}
function moralArtis(){return 1;}
function orduSay(){S.asker.sayi=Object.values(S.ordu).reduce((a,n)=>a+n,0);return S.asker.sayi;}
function askerEkle(t,n){S.ordu[t]=(S.ordu[t]||0)+n;orduSay();}
/* ordudaki vassal askerleri kayıptan kendi payını alır (S.sf143.kont[c].sag); memleketine sağ kalanlar döner */
function vasKayip(b,l){const k=S.sf143&&S.sf143.kont;if(!k||!(b>0)||!(l>0))return;for(const c in k)k[c].sag=(k[c].sag==null?k[c].n:k[c].sag)*Math.max(0,1-l/b);}
/* nakil: ölüm değil, garnizona ya da başkasına verilen asker */
function askerKayip(n,nakil){n=Math.min(n,orduSay());if(!nakil)vasKayip(S.asker.sayi,n);for(let i=0;i<n;i++){const top=S.asker.sayi;let r=Math.random()*top;for(const t in S.ordu){r-=S.ordu[t];if(r<0){S.ordu[t]--;if(!S.ordu[t])delete S.ordu[t];break;}}orduSay();}return n;}
function orduGucHam(){return Object.keys(S.ordu).reduce((a,t)=>a+S.ordu[t]*ASKERLER[t].guc,0);}
function orduUcret(){return Object.keys(S.ordu).reduce((a,t)=>a+S.ordu[t]*ASKERLER[t].ucret,0);}
/* ücret yazısı: akıncı maaş almaz, tımarlı toprağından geçinir (oyun_99_tarih.js) */
function ucretYaz(A){return A.ode==='ganimet'?'maaşsız, ganimetle':`günde ${A.ucret} akçe${A.ode==='toprak'?', tımarlıysa 0':''}`;}
function orduOran(){const o={piyade:0,okcu:0,suvari:0},n=orduSay()||1;for(const t in S.ordu)o[ASKERLER[t].sinif]+=S.ordu[t]/n;return o;}
function birimUcret(t){const vas=S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord===S.sehir;return Math.round(ASKERLER[t].pesin*(S.askerCarpan||1)*(1-(S.lordIliski[S.sehir]||0)/250)*(vas?0.7:1));}
function havuz(c){const H=S.havuz[c];if(!H||S.gun-H.gun>=7){const b=CITY_EK[c].b,il=Math.max(0,S.lordIliski[c]||0)/10;const kul=SEHIR_KULTUR(c);const n={};n[tk('acemi',kul)]=Math.round(b*6+il*1.5);if(RUMELI.includes(c)||kul==='kir')n[tk('akinci',kul)]=Math.round(b*2+il/3);n.sekban=2+Math.floor(Math.random()*4);S.havuz[c]={gun:S.gun,n};}return S.havuz[c].n;}
function topla(t,n){const c=S.sehir,H=havuz(c);n=Math.min(n,H[t]||0,cap()-orduSay());if(n<=0)return null;const u=birimUcret(t);n=Math.min(n,Math.floor(S.para/u));if(n<=0)return 'Paran yetmiyor.';
 S.para-=u*n;H[t]-=n;askerEkle(t,n);return t==='sekban'?`${n} sekban pazarlığı bitirip sancağına geçti (${u*n} akçe).`:`${CITIES[c].ad} köylerinden ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${u*n} akçe). Onları beslemeyi unutma.`;}
const terfiXP=u=>5*(ASKERLER[u].tier+1);
function terfiSayi(t,u){const A=ASKERLER[t];u=u||(A.ust||[])[0];const U=ASKERLER[u];if(!U||!(A.ust||[]).includes(u))return 0;let n=Math.min(S.ordu[t]||0,Math.floor((S.tecrube[t]||0)/terfiXP(u)),Math.floor(S.para/U.egitim));if(U.at)n=Math.min(n,S.stok.binek||0);return Math.max(0,n);}
function terfi(t,u){const A=ASKERLER[t];u=u||(A.ust||[])[0];const U=ASKERLER[u];const n=Math.min(5,terfiSayi(t,u));if(!n)return null;S.para-=n*U.egitim;S.tecrube[t]-=n*terfiXP(u);if(U.at)S.stok.binek-=n;S.ordu[t]-=n;if(!S.ordu[t])delete S.ordu[t];askerEkle(u,n);
 return `${n} ${A.ad.toLocaleLowerCase('tr')} eğitimden geçti ve ${U.ad.toLocaleLowerCase('tr')} oldu (${n*U.egitim} akçe${U.at?', '+n+' binek atı':''}).`;}
function partiSayi(){return S.asker.sayi+S.yoldas.length;}
function gunlukGider(){return GECIM+orduUcret()+S.yoldas.reduce((a,y)=>a+y.ucret,0);}
function erzakGun(){const p=partiSayi();if(!p)return null;return Math.floor(yemekToplam()*ADAM_GUN_CUVAL/p);}
function gunlukYaz(m){S.gunluk.unshift({gun:S.gun,m});S.gunluk=S.gunluk.slice(0,40);}
function snap(){return{para:S.para,itibar:S.itibar,nam:nam(),b:{...S.beceri},asker:S.asker.sayi}}
function fark(p){const o=[];const dp=Math.round(S.para-p.para);if(dp)o.push(['💰 '+isaret(dp)+' akçe',dp>0]);
 const di=S.itibar-p.itibar;if(di)o.push(['⭐ Nam '+isaret(di),di>0]);
 if(nam()!==p.nam)o.push(['⭐ '+NAM[nam()].ad,nam()>p.nam]);
 SKILLS.forEach(s=>{const d=S.beceri[s.k]-p.b[s.k];if(d)o.push(['⚔ '+s.ad+' '+isaret(d),d>0]);});
 const da=Math.round(S.asker.sayi-p.asker);if(da)o.push(['🛡 '+isaret(da)+' asker',da>0]);return o;}
function yap(fn){const p=snap();const m=fn();if(m!==undefined&&m!==null)S.son={metin:m,chg:fark(p)};kaydet();render();}
let toastT=null;
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,Math.min(6000,2000+String(m||'').length*30));}

/* ================= EKONOMİ ================= */
function hedef(c,g){return Math.max(5,MALLAR[g].t*CITY_EK[c].b*25);}
function sokBul(c,g){return S.sok.find(s=>s.c===c&&s.g===g);}
/* Fiyat = taban × (hedef stok / mevcut stok)^0.5, en çok 2 kat, en az yarısı */
function fiyat(c,g){const st=S.pazar[c][g],h=hedef(c,g);return MALLAR[g].b*Math.pow(clamp((h+2)/(st+2),0.25,4),0.5);}
function marj(){const es=S.es&&S.kisiler&&S.kisiler.find(x=>x.id===S.es);return clamp(0.07-S.beceri.ticaret/4000-nam()*0.004-(es&&es.tur==='tuccar'&&!es.kacti?0.015:0),0.015,0.07);}
const tTop=()=>1+((S&&S.beceri&&S.beceri.ticaret)||0)/1000;
const topSat=v=>Math.min(0.04,v/90000)*tTop(), topAl=v=>Math.min(0.02,v/150000)*tTop();
function silahDeger(w){return SILAHLAR[w.t].b*(Math.pow(w.q/40,1.8)*0.8+0.45);}
function silahFiyat(c,w){return Math.max(1,Math.floor(Math.sqrt(fiyat(c,'kilic')/90)*silahDeger(w)*(1-marj())));}
function bolluk(c,g){const q=S.pazar[c][g]/hedef(c,g);return q>=1.5?['Bol','bol']:q>=0.7?['','']:q>=0.3?['Az','']:['Kıt','kit'];}
/* 161: üretim ve hedef stok sabit tablolardan gelir; günlük hesapta önbellekten okunur */
const _UR={},_HD={};
function uretimi(c,g){const k=c+'|'+g+'|'+CITY_EK[c].b;const v=_UR[k];if(v!==undefined)return v;return _UR[k]=uretimi0(c,g);}
function uretimi0(c,g){let u=0;(KOYLER[c]||[]).forEach(([kg])=>{if(kg===g)u+=MALLAR[g].t*KOY_URETIM;});(SEHIR_URETIM[c]||[]).forEach(([sg,f])=>{if(sg===g)u+=MALLAR[g].t*f;});if(MALLAR[g].kat==='mamul'||g==='kumas')u+=MALLAR[g].t*CITY_EK[c].b*0.5;if(g==='kilic')u+=MALLAR[g].t*CITY_EK[c].b*0.4;return u;}
function pazarKur(){
 S.pazar={};for(const c in CITIES){S.pazar[c]={};for(const g in MALLAR){S.pazar[c][g]=hedef(c,g)*(uretimi(c,g)>0?1.5:0.5)*(0.85+Math.random()*0.3);}}
 for(let i=0;i<30;i++)pazarGun();
}
const _PT={};function pazTablo(c,GK){const b=CITY_EK[c].b,k=c+'|'+b+'|'+GK.length;let T=_PT[k];if(T)return T;T={t:[],u:[],h:[]};GK.forEach(g=>{T.t.push(MALLAR[g].t*b);T.u.push(uretimi(c,g));T.h.push(hedef(c,g));});return _PT[k]=T;}
function pazarGun(){
 /* 161: aynı hesap, önbellekli tablolarla (günlük işlemin en ağır kısmıydı) */
 const GK=Object.keys(MALLAR),sokM=S.sok.length?{}:null;if(sokM)S.sok.forEach(x=>{const k=x.c+'|'+x.g;if(!sokM[k])sokM[k]=x;});
 for(const c in CITIES){const P=S.pazar[c],T=pazTablo(c,GK);
  for(let i=0;i<GK.length;i++){const g=GK[i];const sk=sokM&&sokM[c+'|'+g];let tuk=T.t[i],ur=T.u[i];
   if(sk){if(sk.tip==='talep')tuk*=2.5;if(sk.tip==='kitlik')ur=0;if(sk.tip==='bolluk')ur*=2;}
   const v=P[g]+ur-tuk*(0.9+Math.random()*0.2),mx=T.h[i]*4;P[g]=v<0?0:v>mx?mx:v;if(v!==v)P[g]=NaN;}}
 /* Kervanlar: fazlası olan şehirden eksik olan şehre mal taşınır */
 const CK=Object.keys(CITIES),TT=CK.map(c=>pazTablo(c,GK)),PP=CK.map(c=>S.pazar[c]);const ec=[],ed=[];
 for(let i=0;i<GK.length;i++){const g=GK[i];let havuz=0,E=0,n=0;
  for(let j=0;j<CK.length;j++){const h=TT[j].h[i],P=PP[j],st=P[g];
   if(st>1.2*h){const x=(st-1.2*h)*0.12;P[g]-=x;havuz+=x;}
   else if(st<0.9*h){const d=0.9*h-st;ec[n]=j;ed[n]=d;n++;E+=d;}}
  if(E>0&&havuz>0)for(let q=0;q<n;q++){const d=ed[q];PP[ec[q]][g]+=Math.min(d,havuz*d/E);}}
 S.sok=S.sok.filter(s=>s.son>S.gun);
 if(S.sok.length<4&&Math.random()<0.07)sokYarat();
}
function sokYarat(){
 const r=Math.random();const sure=10+Math.floor(Math.random()*16);
 if(r<0.75){const c=rnd(Object.keys(KOYLER));const [g,koy]=rnd(KOYLER[c]);if(sokBul(c,g))return;
  const tip=r<0.5?'kitlik':'bolluk';
  const metin=tip==='kitlik'?`${koy} köyünü haydutlar yağmaladı; ${CITIES[c].ad} pazarına ${MALLAR[g].ad.toLocaleLowerCase('tr')} gelmiyor.`:`${koy} köyünde bereketli hasat; ${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLocaleLowerCase('tr')} bollaşıyor.`;
  S.sok.push({c,g,tip,son:S.gun+sure,bas:S.gun,metin});
  try{window.__sh192&&window.__sh192.etki(c,'refah',tip==='kitlik'?-4:2);}catch(e){}
 }else{const c=rnd(Object.keys(CITIES));const [g,neden]=rnd([['at','sefer hazırlığı'],['demir','sefer hazırlığı'],['kilic','sefer hazırlığı'],['bugday','ordu iaşesi'],['kumas','büyük bir düğün'],['sarap','bayram şenliği'],['kereste','tersane yapımı']]);if(sokBul(c,g))return;
  S.sok.push({c,g,tip:'talep',son:S.gun+sure,bas:S.gun,metin:`${ekle(CITIES[c].ad,'de')} ${neden}: ${MALLAR[g].ad.toLocaleLowerCase('tr')} aranıyor, fiyatı yükseliyor.`});}
 const s=S.sok[S.sok.length-1];if(s&&S.ekran==='oyun'&&s.c===S.sehir&&S.mod==='sehir')gunlukYaz('Çarşıda duyuldu: '+s.metin);
}
/* haritadayken parasızlık can ve asker götürür; şehirde ve öğretici sürerken götürmez */
function yoldaDarlik(){return S.mod==='dunya'&&!(S.rp229z&&!S.rp229serbest);}
/* Bir gün geçer: pazar, geçim, ordu ücreti ve erzak */
function gunIsle(){if(S)enerjiYenile(12);akisGun();kervanGun();mulkGun();dunyaGun();if(S.yasBaz&&!S.kardes)kardesAyir(0);yasGun();yoldasGun();emlakGun();iltizamGun();alacakGun();vakifGun();zaferKontrol();if((S.can??100)<100)S.can=Math.min(100,(S.can??100)+2);
 S.gun++;pazarGun();
 /* geçim */
 const esH=S.es&&(window.__a52&&window.__a52.hanEs()||S.kisiler.find(x=>x.id===S.es));const bedava=esH&&esH.tur==='han'&&esH.sehir===S.sehir&&S.mod==='sehir'&&!S.aktif;
 if(bedava){S.acGun=0;}else if(S.para>=GECIM){S.para-=GECIM;S.acGun=0;}else{S.para=0;S.acGun++;
  /* yolda beş parasız: ikinci günden sonra can düşer (20'nin altına inmez) */
  if(yoldaDarlik()&&S.acGun>=2&&(S.can??100)>20){S.can=Math.max(20,(S.can??100)-6);S.parasizGun=S.gun;}}
 /* ordu ve yoldaş ücreti (günlük) */
 const ucret=(window.__th99?window.__th99.gunUcret():orduUcret())+S.yoldas.reduce((a,y)=>a+y.ucret,0);
 S.ucretKesir+=ucret;const ode=Math.floor(S.ucretKesir);
 if(ode>0){if(S.para>=ode){S.para-=ode;S.ucretKesir-=ode;}
  else{S.ucretKesir=0;if(S.asker.sayi){S.asker.moral=clamp(S.asker.moral-6,0,100);gunlukYaz('Ücretler ödenemedi; askerler homurdanıyor.');
    if(yoldaDarlik()){const k=Math.max(1,Math.ceil(S.asker.sayi*0.04));askerKayip(k);S.parasizGun=S.gun;gunlukYaz(`💰 Ücretini alamayan ${k} asker yolda seni bıraktı.`);}}
   if(S.yoldas.length){const y=S.yoldas.pop();gunlukYaz(y.ad+' maaşını alamadığı için ayrıldı.');toast(y.ad+' ayrıldı: maaş ödenmedi');}}}
 /* erzak: 1 çuval buğday ADAM_GUN_CUVAL adam-gün */
 const p=partiSayi();
 if(p){S.erzakKesir+=p/ADAM_GUN_CUVAL;let ac=false;
  while(S.erzakKesir>=1){const g=YEMEKLER.filter(x=>(S.stok[x]||0)>0).sort((x,y)=>S.stok[y]-S.stok[x])[0];if(g){S.stok[g]--;S.erzakKesir--;}else{ac=true;S.erzakKesir=0;break;}}
  if(ac){if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral-5,0,100);aclikGun();}
  else if(S.asker.sayi){const tavan=moralTavani();if(S.asker.moral<tavan)S.asker.moral=Math.min(tavan,S.asker.moral+moralArtis());}
  if(S.asker.sayi&&S.asker.moral<25){const kac=Math.max(1,Math.ceil(S.asker.sayi*0.1*(1-Math.min(0.6,(S.korku||0)/150))*(window.__bcM?window.__bcM('kacak'):1)));askerKayip(kac);gunlukYaz(kac+' asker gece kaçtı (moral düşük); adın lekelendi.');toast(kac+' asker kaçtı');}}
 gorevSure();cocukGun();tarihGun();
 if(S.hizmet&&S.hizmet.tur==='parali'){S.hizmetKesir+=(typeof window!=='undefined'&&window.__er99?window.__er99.taban():6)+0.8*S.asker.sayi;const o=Math.floor(S.hizmetKesir);S.para+=o;S.hizmetKesir-=o;
  if((S.gun-S.hizmet.bas)%10===0){itibarEkle(5*(1));S.lordIliski[S.hizmet.lord]=clamp((S.lordIliski[S.hizmet.lord]||0)+1,-100,100);}}
 if(S.hizmet&&S.hizmet.tur!=='parali'&&(S.lordIliski[S.hizmet.lord]||0)<10){const l=CITY_EK[S.hizmet.lord];gunlukYaz(`${l.lord} sana güvenini yitirdi; tımarın geri alındı.`);toast('Tımarın elinden alındı');S.hizmet=null;}
 if(S.gun%7===0)haftalik();
}
function haftalik(){
 let top=0;const sat=[];
 S.atolyeler.forEach(a=>{const T=ATOLYE_TUR[a.tur];let alis=0,n=0;
  for(let i=0;i<ATOLYE_GIRDI;i++){if(S.pazar[a.sehir][T.g]<1)break;alis+=fiyat(a.sehir,T.g);S.pazar[a.sehir][T.g]-=1;n++;}
  const cik=Math.floor(n*ATOLYE_CIKTI/ATOLYE_GIRDI);let satis=0;
  for(let i=0;i<cik;i++){satis+=fiyat(a.sehir,T.c);S.pazar[a.sehir][T.c]+=1;}
  const sansA=ticSans()*((typeof window!=='undefined'&&window.__sh192)?window.__sh192.refahCarp(a.sehir):1),sv=(()=>{try{return typeof savasta==='function'&&savasta(sahipOf(a.sehir));}catch(e){return false;}})(),kar=sv?0:Math.round((window.__bcM?window.__bcM('atolye'):1)*(satis-alis-ATOLYE_UCRET)*ATOLYE_OLCEK*sansA/(1+0.08*Math.max(0,S.atolyeler.length-1)));/* 29 Aralık: Bannerlord'daki gibi savaştığın beyin şehrindeki atölye işlemez */a.son={alis:Math.round(alis*ATOLYE_OLCEK),satis:Math.round(satis*ATOLYE_OLCEK),kar,n,cik,gun:S.gun};top+=kar;a.top=(a.top||0)+kar;a.ciro=(a.ciro||0)+a.son.satis;a.girdi=(a.girdi||0)+a.son.alis;a.hafta=(a.hafta||0)+1;
  sat.push(`${T.ad} (${CITIES[a.sehir].ad}): ${sv?'savaş yüzünden kapalı':isaret(kar)}`);});
 if(S.hizmet&&HIZMET[S.hizmet.tur].gelir){const H=HIZMET[S.hizmet.tur];S.para+=H.gelir;S.raporlar.unshift({gun:S.gun,m:`${H.ad}: ${S.hizmet.koy} köyünden ${H.gelir} akçe tımar geliri.`});S.raporlar=S.raporlar.slice(0,12);if(S.gun%14===0)itibarEkle(5*(1));}
 if(S.atolyeler.length){S.para=Math.max(0,S.para+top);S.raporlar.unshift({gun:S.gun,m:'Haftalık atölye raporu: '+sat.join(' · ')});S.raporlar=S.raporlar.slice(0,12);toast('Atölyeler bu hafta: '+isaret(top)+' akçe');}
}
/* Dedikodu: doğruluğu ticaret becerisine bağlı */
function dedikoduUret(){
 const dogruOlas=(window.__bcV?window.__bcV('Doğru haber'):0)+0.45+S.beceri.ticaret/1000*0.5;const dogru=Math.random()<dogruOlas;let d;
 if(dogru){
  const sk=S.sok.filter(s=>s.c!==S.sehir);
  if(sk.length&&Math.random()<0.6){const s=rnd(sk);d={c:s.c,g:s.g,yon:s.tip==='bolluk'?-1:1,mesaj:s.metin};}
  else{let en=null;for(const c in CITIES){if(c===S.sehir)continue;for(const g in MALLAR){const r=fiyat(c,g)/MALLAR[g].b;const u=Math.abs(Math.log(r));if(!en||u>en.u)en={c,g,r,u};}}
   const yon=en.r>1?1:-1;d={c:en.c,g:en.g,yon,mesaj:`${ekle(CITIES[en.c].ad,'de')} ${MALLAR[en.g].ad.toLocaleLowerCase('tr')} ${yon>0?'çok pahalanmış':'çok ucuzlamış'}.`};}
 }else{const c=rnd(Object.keys(CITIES).filter(x=>x!==S.sehir)),g=rnd(Object.keys(MALLAR)),yon=Math.random()<.5?1:-1;
  d={c,g,yon,mesaj:yon>0?`${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLocaleLowerCase('tr')} kıtmış, fiyatı fırlamış.`:`${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLocaleLowerCase('tr')} bollaşmış, yok pahasına satılıyor.`};}
 Object.assign(d,{gun:S.gun,kaynak:S.sehir,durum:'?'});
 S.dedikodu.unshift(d);S.dedikodu=S.dedikodu.slice(0,14);return d.mesaj;
}
/* Pazarı görünce o şehirle ilgili dedikoduları sına ve fiyatları deftere yaz */
function pazarGor(c){
 S.fiyatDefteri[c]={gun:S.gun,f:Object.fromEntries(Object.keys(MALLAR).map(g=>[g,satis1(c,g)]))};
 S.dedikodu.forEach(d=>{if(d.c===c&&d.durum==='?'&&S.gun-d.gun<=30){const r=fiyat(c,d.g)/MALLAR[d.g].b;d.durum=(d.yon>0?r>1.12:r<0.88)?'doğru':'yalan';}});
}

/* ================= SAHNELER (eski oyundan) ================= */
function scene(k){
const L=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const G=(id,a)=>`<linearGradient id='${id}' x1='0' y1='0' x2='0' y2='1'>`+a.map((c,i)=>`<stop offset='${i/(a.length-1)}' stop-color='${c}'/>`).join('')+`</linearGradient>`;
const V=`<radialGradient id='vg'><stop offset='.4' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.6'/></radialGradient>`;
const SC={
divan:`<defs>${G('dw',['#2c2117','#18110c'])}<pattern id='dk' width='6' height='6' patternUnits='userSpaceOnUse'><path d='M0 0L6 6M6 0L0 6' stroke='#d4a84b' stroke-width='.9'/></pattern></defs><rect width='320' height='140' fill='url(#dw)'/>${L(3,i=>{const x=20+i*100;return `<path d='M${x} 106V52Q${x+40} 8 ${x+80} 52V106' fill='#231a12' stroke='#c9a24a' stroke-width='1.6'/><path d='M${x+8} 106V56Q${x+40} 20 ${x+72} 56V106' fill='none' stroke='#c9a24a' stroke-opacity='.35'/>`})}<path d='M146 58V40a14 14 0 0 1 28 0v18z' fill='#0e0a07'/><path d='M146 58V40a14 14 0 0 1 28 0v18z' fill='url(#dk)'/><circle cx='157.5' cy='48' r='.9' fill='#ffe7a8'/><circle cx='162.5' cy='48' r='.9' fill='#ffe7a8'/><path d='M52 80V66a8 8 0 0 1 16 0v14zM252 80V66a8 8 0 0 1 16 0v14z' fill='#ffdf9a' opacity='.8'/><path d='M160 0V18' stroke='#8a7a5a'/><ellipse cx='160' cy='22' rx='22' ry='4' fill='none' stroke='#c9a24a' stroke-width='1.5'/><g fill='#ffcf6b'>${L(6,i=>`<circle cx='${140+i*8}' cy='20' r='1.6'/>`)}</g><circle cx='160' cy='22' r='28' fill='#ffcf6b' opacity='.08'/>${L(8,i=>`<rect x='${8+i*40}' y='84' width='30' height='16' rx='4' fill='#9a2a30'/><path d='M${12+i*40} 92h22' stroke='#e8c25a' stroke-opacity='.6'/>`)}<rect y='98' width='320' height='3' fill='#c9a24a'/><rect y='101' width='320' height='13' fill='#7a1f24'/><rect y='114' width='320' height='26' fill='#3a1418'/><path d='M30 118H290L304 140H16z' fill='#6b1d24' stroke='#c9a24a' stroke-opacity='.6'/>`,
pazar:`<defs>${G('pzw',['#4a3424','#24180f'])}<radialGradient id='pzl'><stop offset='0' stop-color='#ffd07a' stop-opacity='.7'/><stop offset='1' stop-color='#ffd07a' stop-opacity='0'/></radialGradient><pattern id='pzc' width='8' height='8' patternUnits='userSpaceOnUse'><rect width='8' height='8' fill='#8c1f2e'/><path d='M4 0L8 4 4 8 0 4z' fill='#d9a441'/><circle cx='4' cy='4' r='1.2' fill='#1f3f6a'/></pattern></defs><rect width='320' height='140' fill='url(#pzw)'/><path d='M0 0L130 46V92L0 140z' fill='#5a412c'/><path d='M320 0L190 46V92L320 140z' fill='#52392a'/><path d='M0 0H320L190 46H130z' fill='#2e2016'/><path d='M0 140L130 92H190L320 140z' fill='#6b5640'/>${L(5,i=>{const t=.06+i*.2,yt=46*t,yb=140-48*t,xl=130*t,xr=320-130*t,ya=yt+(yb-yt)*.28;return `<path d='M${xl} ${yb}V${ya}Q160 ${yt-18*(1-t)} ${xr} ${ya}V${yb}' fill='none' stroke='${i%2?"#e8d6b0":"#a8452e"}' stroke-width='${(5-t*4).toFixed(1)}' opacity='.85'/>`})}<path d='M140 92V60a20 20 0 0 1 40 0v32z' fill='#ffe2a0'/><path d='M150 46L120 140H200L170 46z' fill='#fff2c8' opacity='.1'/>${L(3,i=>{const t=.1+i*.24,x=130*t,y=46*t+(140-94*t)*.42,h=(140-94*t)*.4,w=30*(1-t)+8;return `<rect x='${x+2}' y='${y}' width='${w}' height='${h}' fill='#1a110a'/><rect x='${x+3}' y='${y+h*.15}' width='${w*.3}' height='${h*.6}' fill='${["#b3261e","#2e6b8a","#d9a441"][i]}'/><rect x='${x+w*.4}' y='${y+h*.2}' width='${w*.25}' height='${h*.5}' fill='${["#2e7a4a","#c77d2a","#7a2e6a"][i]}'/><path d='M${x+w*.75} ${y+h*.1}v${h*.7}' stroke='#e8c25a' stroke-width='${(2-t*1.5).toFixed(1)}'/>`})}${L(3,i=>{const t=.1+i*.24,x=320-130*t,y=46*t+(140-94*t)*.42,h=(140-94*t)*.4,w=30*(1-t)+8;return `<rect x='${x-w-2}' y='${y}' width='${w}' height='${h}' fill='#1a110a'/><rect x='${x-w}' y='${y+h*.1}' width='${w*.85}' height='${h*.75}' fill='url(#pzc)' opacity='.9'/>`})}${L(3,i=>{const t=.18+i*.26,y=46*t+6,q=1.1-t*.8;return `<path d='M160 ${46*t-4}v${10*q}' stroke='#6a5a3a'/><path d='M${160-5*q} ${y+6*q}h${10*q}l${-2*q} ${8*q}h${-6*q}z' fill='#e8b04a'/><circle cx='160' cy='${y+10*q}' r='${18*q}' fill='url(#pzl)'/>`})}<g opacity='.9'><ellipse cx='40' cy='128' rx='22' ry='5' fill='#3a2a1a'/><path d='M22 128q0-16 18-16t18 16z' fill='#c9a24a'/><ellipse cx='286' cy='126' rx='18' ry='4' fill='#3a2a1a'/><path d='M272 126l4-14h20l4 14z' fill='#8a5a3a'/><path d='M276 112h20' stroke='#e8c25a' stroke-width='2'/></g>`,
meyhane:`<defs>${G('myw',['#4a3220','#2a1c12'])}<radialGradient id='myl'><stop offset='0' stop-color='#ffc46b' stop-opacity='.65'/><stop offset='1' stop-color='#ffc46b' stop-opacity='0'/></radialGradient></defs><rect width='320' height='140' fill='url(#myw)'/><g fill='#2a1a0e'><rect width='320' height='10'/>${L(4,i=>`<rect x='${i*96}' y='0' width='8' height='110'/>`)}</g>${L(3,i=>`<ellipse cx='${240+i*26}' cy='${94-(i%2)*30}' rx='12' ry='15' fill='#7a5230'/><path d='M${228+i*26} ${94-(i%2)*30}h24' stroke='#3a2a1a' stroke-width='2'/>`)}${L(3,i=>{const x=60+i*80;return `<path d='M${x} 10v12' stroke='#3a2a1a'/><path d='M${x-5} 22h10l-2 8h-6z' fill='#f2c14e'/><circle cx='${x}' cy='26' r='28' fill='url(#myl)'/>`})}<rect x='20' y='54' width='120' height='4' fill='#5a3a1e'/>${L(6,i=>`<rect x='${26+i*19}' y='44' width='8' height='10' fill='${["#7a2e3a","#3a6a4a","#c9a24a"][i%3]}'/>`)}<rect y='108' width='320' height='32' fill='#3a2616'/><path d='M60 112h110v6H60z' fill='#6b4a2a'/><path d='M70 118v22M160 118v22' stroke='#6b4a2a' stroke-width='4'/><path d='M84 106h10v6H84zM130 106h10v6h-10z' fill='#c9a24a'/>`,
demirhane:`<defs>${G('dmw',['#1e1814','#0e0b09'])}<radialGradient id='dmg'><stop offset='0' stop-color='#ff7a2a' stop-opacity='.9'/><stop offset='1' stop-color='#ff7a2a' stop-opacity='0'/></radialGradient></defs><rect width='320' height='140' fill='url(#dmw)'/><circle cx='90' cy='96' r='72' fill='url(#dmg)'/><path d='M50 112V64Q90 40 130 64V112z' fill='#3a2c22'/><path d='M66 112V84a24 16 0 0 1 48 0v28z' fill='#ff8a3a'/><path d='M74 112V92a16 10 0 0 1 32 0v20z' fill='#ffd27a'/><rect x='80' y='18' width='20' height='44' fill='#2a201a'/>${L(10,i=>`<circle cx='${140+(i*23)%70}' cy='${82-(i*17)%44}' r='1.2' fill='#ffcf6b'/>`)}<path d='M180 112v-10h-14v-8h48v8h-14v10z' fill='#4a4f56'/><path d='M166 94h-9l9-5z' fill='#4a4f56'/><rect x='186' y='88' width='16' height='3' fill='#ff9a4a'/><rect x='236' y='28' width='44' height='3' fill='#3a2c22'/><g stroke='#6a6f76' stroke-width='2'><path d='M242 31v36M258 31v30M274 31v40'/></g><path d='M238 67h8M254 61h8M270 71h8' stroke='#6a6f76' stroke-width='4'/><rect y='112' width='320' height='28' fill='#2a221c'/><ellipse cx='262' cy='120' rx='22' ry='5' fill='#1a3a4a'/><path d='M244 116h36' stroke='#3a2c22' stroke-width='3'/>`,
koy:`<defs>${G('kys',['#8fbbe0','#e9d8b0'])}</defs><rect width='320' height='140' fill='url(#kys)'/><circle cx='262' cy='30' r='12' fill='#fff6d0'/><path d='M0 84Q60 60 120 78T240 70T320 80V140H0z' fill='#7d9a5a'/><path d='M0 100Q80 88 160 98T320 94V140H0z' fill='#6a8a46'/>${L(4,i=>{const x=24+i*70,w=44;return `<rect x='${x}' y='76' width='${w}' height='26' fill='#c9b08a'/><path d='M${x-6} 78L${x+w/2} 56L${x+w+6} 78z' fill='#b8933a'/><rect x='${x+w/2-5}' y='88' width='10' height='14' fill='#5a3a1e'/><rect x='${x+5}' y='84' width='8' height='7' fill='#ffd27a'/>`})}<path d='M106 56q-6-10 2-18' stroke='#ddd' stroke-width='3' fill='none' opacity='.6'/><path d='M146 140L166 104H182L206 140z' fill='#b89a6a'/><g stroke='#6b4a2a' stroke-width='2'>${L(10,i=>`<path d='M${i*14} 124V114'/>`)}<path d='M0 117H140'/></g><path d='M290 106V72' stroke='#5a3a1e' stroke-width='5'/><circle cx='290' cy='64' r='16' fill='#4f7a3a'/><circle cx='304' cy='74' r='11' fill='#3f6a2e'/><ellipse cx='240' cy='114' rx='12' ry='5' fill='#7a7a7a'/><ellipse cx='240' cy='113' rx='8' ry='3' fill='#1a1a1a'/>`,
kapi:`<defs>${G('kps',['#9cc0e0','#f4e2b8'])}${G('kpw',['#b8a68a','#8a7a62'])}</defs><rect width='320' height='140' fill='url(#kps)'/><circle cx='270' cy='26' r='11' fill='#fff4cc'/><rect y='36' width='320' height='72' fill='url(#kpw)'/><g stroke='#7a6a52' stroke-width='.7'>${L(6,i=>`<path d='M0 ${44+i*11}H320'/>`)}</g>${L(6,i=>`<path d='M0 ${49+i*11}H320' stroke='#a8452e' stroke-width='1.6' opacity='.6'/>`)}${L(16,i=>`<rect x='${i*20}' y='30' width='12' height='8' fill='#a89878'/>`)}${L(2,i=>{const x=[46,232][i];return `<rect x='${x}' y='16' width='42' height='92' fill='#a8967a' stroke='#7a6a52'/>${L(4,j=>`<rect x='${x+j*11}' y='9' width='8' height='8' fill='#a8967a'/>`)}<rect x='${x+16}' y='40' width='8' height='14' rx='4' fill='#2a2016'/>`})}<path d='M128 108V64a32 32 0 0 1 64 0v44z' fill='#8a7a62' stroke='#6a5a44' stroke-width='3'/><path d='M136 108V68a24 24 0 0 1 48 0v40z' fill='#d9e6c8'/><path d='M136 96Q160 88 184 96V108H136z' fill='#9aa86a'/><path d='M160 108L150 92h20z' fill='#c9b08a'/><rect y='108' width='320' height='32' fill='#a89a72'/><path d='M136 108L112 140H208L184 108z' fill='#c9b08a'/>${L(14,i=>`<ellipse cx='${124+(i*29)%72}' cy='${116+(i*7)%22}' rx='5' ry='2' fill='#a8946a'/>`)}<path d='M20 118q8-6 16 0M290 124q6-5 12 0' stroke='#6a8a46' fill='none' stroke-width='2'/>`,
savas:`<defs>${G('wa',['#39485c','#c98a5c','#f0cf93'])}</defs><rect width='320' height='140' fill='url(#wa)'/><g fill='#2b3340' opacity='.6'><ellipse cx='70' cy='26' rx='62' ry='11'/><ellipse cx='225' cy='20' rx='72' ry='13'/></g><circle cx='205' cy='86' r='34' fill='#ffd08a' opacity='.28'/><circle cx='205' cy='86' r='14' fill='#ffe9b8'/><path d='M0 98L40 64 78 94 130 58 190 96 250 68 320 98V112H0z' fill='#5a5a68' opacity='.8'/><path d='M0 110Q80 94 160 106T320 102V140H0z' fill='#6f6a46'/><rect y='98' width='320' height='26' fill='#ecc98e' opacity='.22'/><path d='M24 122l16-24 16 24zM66 120l13-18 13 18zM236 120l16-24 16 24z' fill='#efe3c4'/><path d='M40 98l-3 7h6zM252 98l-3 7h6z' fill='#b3261e'/><g stroke='#1a130d' stroke-width='1.4'>${L(16,i=>`<line x1='${12+i*19}' y1='136' x2='${12+i*19+(i%3)*2}' y2='${84+(i*7)%12}'/>`)}</g><g fill='#17110d'>${L(16,i=>`<circle cx='${12+i*19}' cy='128' r='3'/><rect x='${9+i*19}' y='131' width='6' height='9'/>`)}</g><line x1='150' y1='126' x2='150' y2='62' stroke='#2a1b10' stroke-width='2'/><path d='M150 62h28l-7 9 7 9h-28z' fill='#b3261e'/><circle cx='160' cy='71' r='3' fill='#f5efe0'/>`,
liman:`<defs>${G('lms',['#7fa7d0','#f3d6a8'])}${G('lmw',['#3a6a8a','#1f3f5a'])}</defs><rect width='320' height='140' fill='url(#lms)'/><path d='M40 30q5-4 10 0q5-4 10 0M240 22q4-3 8 0q4-3 8 0' stroke='#3a3a4a' fill='none'/><path d='M0 74Q50 60 110 64T200 58T320 66V82H0z' fill='#8a8f7a'/>${L(14,i=>`<rect x='${110+i*13}' y='${56+(i*7)%10}' width='10' height='${12+(i*5)%8}' fill='${["#e6d4b0","#d9b48a","#c9a07a"][i%3]}'/><path d='M${109+i*13} ${56+(i*7)%10}l6-5 6 5z' fill='#a8452e'/>`)}<rect x='206' y='22' width='16' height='40' fill='#cfc4ae'/><path d='M203 22l11-16 11 16z' fill='#5a6a7a'/><rect y='78' width='320' height='62' fill='url(#lmw)'/>${L(12,i=>`<path d='M${(i*53)%320} ${86+(i*11)%40}h${14+(i%3)*6}' stroke='#cfe4f0' stroke-width='1' opacity='.5'/>`)}<path d='M40 96h70l-8 10H50z' fill='#5a3a1e'/><path d='M72 96V52' stroke='#3a2a1a' stroke-width='2.5'/><path d='M74 54q22 14 0 38z' fill='#efe6d0'/><path d='M180 104h44l-6 7h-32z' fill='#6b4a2a'/><rect y='118' width='320' height='22' fill='#6b4a2a'/>${L(11,i=>`<path d='M${i*32} 118v22' stroke='#4a321c' stroke-width='1.5'/>`)}<ellipse cx='280' cy='116' rx='12' ry='5' fill='#7a5a3a'/>`,
cadir:`<defs>${G('ca',['#7fa8d6','#f4b6a0','#fbe3b0'])}${G('cg',['#9aa95a','#5f7a3a'])}</defs><rect width='320' height='140' fill='url(#ca)'/><circle cx='90' cy='92' r='14' fill='#fff0c0'/><path d='M0 96L50 58 90 90 150 50 210 92 270 60 320 96V104H0z' fill='#9db0cc'/><path d='M50 58l-12 14 8-3 6 6 6-6 8 3zM150 50l-12 14 8-3 6 6 6-6 8 3z' fill='#fff' opacity='.85'/><path d='M0 104Q80 92 160 102T320 98V140H0z' fill='#8a9a52'/><rect y='112' width='320' height='28' fill='url(#cg)'/><path d='M96 124a64 46 0 0 1 128 0z' fill='#f2ead8'/><path d='M130 124a30 30 0 0 1 60 0z' fill='#8a3a22'/><path d='M96 124a64 46 0 0 1 128 0' fill='none' stroke='#bfae8c' stroke-width='2'/><path d='M104 108Q160 84 216 108' fill='none' stroke='#2a4a7a' stroke-width='2.5'/><path d='M160 78Q150 66 162 56T158 38' fill='none' stroke='#fff' stroke-opacity='.5' stroke-width='3'/><line x1='40' y1='124' x2='40' y2='70' stroke='#3a2a22' stroke-width='2'/><path d='M40 70h18l-5 6 5 6H40z' fill='#b3261e'/><g fill='#3a2a22'><ellipse cx='262' cy='116' rx='14' ry='6'/><path d='M272 112l8-10 3 3-6 10z'/></g><path d='M252 120v10M258 121v10M268 121v10M274 120v10' stroke='#3a2a22' stroke-width='2'/><path d='M200 40q4-5 8 0q4-5 8 0M230 52q3-4 6 0q3-4 6 0' fill='none' stroke='#3a3a4a'/>`,
cami:`<defs>${G('cmw',['#2a1f2c','#1a1218'])}<radialGradient id='cml'><stop offset='0' stop-color='#ffd88a' stop-opacity='.8'/><stop offset='1' stop-color='#ffd88a' stop-opacity='0'/></radialGradient><pattern id='cmc' width='14' height='10' patternUnits='userSpaceOnUse'><rect width='14' height='10' fill='#7a1f22'/><path d='M0 5 H14 M7 0 V10' stroke='#c9a24a' stroke-width='.6' opacity='.6'/><circle cx='7' cy='5' r='2' fill='none' stroke='#2f6a6a' stroke-width='.7'/></pattern></defs><rect width='320' height='140' fill='url(#cmw)'/>${L(5,i=>`<path d='M${10+i*64} 140 V64 Q${42+i*64} 20 ${74+i*64} 64 V140' fill='#3a2c32' stroke='#c9a24a' stroke-width='1.2' opacity='.9'/><path d='M${22+i*64} 64 Q${42+i*64} 34 ${62+i*64} 64' fill='none' stroke='#2f6a6a' stroke-width='3'/>`)}<path d='M136 140 V70 Q160 36 184 70 V140Z' fill='#1f5a5a' stroke='#e8c25a' stroke-width='2'/><path d='M146 140 V78 Q160 54 174 78 V140Z' fill='#163e40'/>${L(8,i=>`<path d='M${150+((i%4)-1.5)*6} ${84+Math.floor(i/4)*12} l3 -4 l3 4 l-3 4Z' fill='#e8c25a' opacity='.7'/>`)}<ellipse cx='160' cy='44' rx='70' ry='6' fill='none' stroke='#c9a24a' stroke-width='1.4'/>${L(14,i=>`<path d='M${92+i*10.5} ${44+Math.sin(i/13*Math.PI)*4} v6' stroke='#c9a24a' stroke-width='.6'/><circle cx='${92+i*10.5}' cy='${51+Math.sin(i/13*Math.PI)*4}' r='5' fill='url(#cml)'/><circle cx='${92+i*10.5}' cy='${51+Math.sin(i/13*Math.PI)*4}' r='1.6' fill='#ffe9a0'/>`)}<path d='M160 0 V38' stroke='#c9a24a' stroke-width='.8'/><rect y='118' width='320' height='22' fill='url(#cmc)'/>${L(9,i=>`<g fill='#14100e'><ellipse cx='${24+i*34}' cy='122' rx='8' ry='5'/><circle cx='${24+i*34}' cy='112' r='4.5'/><path d='M${19+i*34} 109 Q${24+i*34} 103 ${29+i*34} 109Z' fill='#efe6d2'/></g>`)}`,
kilise:`<defs>${G('klw',['#2a2430','#14121a'])}<radialGradient id='klm'><stop offset='0' stop-color='#ffcf7a' stop-opacity='.9'/><stop offset='1' stop-color='#ffcf7a' stop-opacity='0'/></radialGradient><linearGradient id='klg' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffe9b0' stop-opacity='.35'/><stop offset='1' stop-color='#ffe9b0' stop-opacity='0'/></linearGradient></defs><rect width='320' height='140' fill='url(#klw)'/>${L(6,i=>`<path d='M${i*56-6} 140 V58 L${i*56+22} 14 L${i*56+50} 58 V140' fill='none' stroke='#5a5060' stroke-width='5'/>`)}<circle cx='160' cy='40' r='26' fill='#1a1430' stroke='#c9a24a' stroke-width='2'/>${L(12,i=>{const a=i/12*6.283;return `<path d='M160 40 L${160+Math.cos(a)*24} ${40+Math.sin(a)*24} A24 24 0 0 1 ${160+Math.cos(a+0.52)*24} ${40+Math.sin(a+0.52)*24}Z' fill='${['#b3261e','#2a5aa8','#e8c25a','#2f7a4a'][i%4]}' opacity='.85' stroke='#1a1430' stroke-width='.8'/>`;})}<circle cx='160' cy='40' r='6' fill='#e8c25a'/><path d='M130 66 L190 66 L230 140 L90 140Z' fill='url(#klg)'/><rect x='144' y='80' width='32' height='22' fill='#4a2a1a' stroke='#c9a24a'/><path d='M160 70 v10 M155 74 h10' stroke='#e8c25a' stroke-width='2'/>${L(7,i=>`<rect x='${146+i*4.5}' y='74' width='1.6' height='6' fill='#efe6d2'/><circle cx='${146.8+i*4.5}' cy='72' r='3' fill='url(#klm)'/>`)}${L(4,i=>`<rect x='${10+i*80}' y='112' width='56' height='5' fill='#3a2414'/><rect x='${10+i*80}' y='117' width='4' height='23' fill='#3a2414'/><rect x='${62+i*80}' y='117' width='4' height='23' fill='#3a2414'/>`)}${L(8,i=>`<g fill='#100c0e'><circle cx='${20+i*38}' cy='104' r='4.5'/><path d='M${13+i*38} 120 Q${20+i*38} 106 ${27+i*38} 120Z'/></g>`)}`,
hamam:`<defs>${G('hmw',['#c9c2b4','#8a8478'])}<radialGradient id='hmi'><stop offset='0' stop-color='#fff8e0' stop-opacity='.95'/><stop offset='1' stop-color='#fff8e0' stop-opacity='0'/></radialGradient><radialGradient id='hmb'><stop offset='0' stop-color='#fff' stop-opacity='.45'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient></defs><rect width='320' height='140' fill='url(#hmw)'/><path d='M0 70 Q160 -50 320 70 V0 H0Z' fill='#a8a090'/><path d='M10 72 Q160 -36 310 72' fill='none' stroke='#7a7468' stroke-width='3'/>${L(15,i=>{const a=Math.PI*(0.12+i/14*0.76),x=160-Math.cos(a)*120,y=74-Math.sin(a)*70;return `<g><path d='M${x} ${y-3} l1.6 3 l3.2 .4 l-2.4 2.2 .6 3.2 -3-1.6 -3 1.6 .6-3.2 -2.4-2.2 3.2-.4Z' fill='#fff8d8'/><circle cx='${x}' cy='${y}' r='9' fill='url(#hmi)'/></g>`;})}<ellipse cx='160' cy='116' rx='96' ry='14' fill='#e8e2d4' stroke='#b8b0a0' stroke-width='2'/><path d='M64 116 V128 Q160 146 256 128 V116' fill='#d8d0c0'/>${L(8,i=>`<path d='M${88+i*20} 112 l4 -3 l4 3 l-4 3Z' fill='#9a8a6a' opacity='.6'/>`)}${L(3,i=>`<g><path d='M${18+i*120} 140 V96 Q${30+i*120} 86 ${42+i*120} 96 V140' fill='#b8b0a0'/><ellipse cx='${30+i*120}' cy='112' rx='10' ry='4' fill='#e8e2d4'/><path d='M${30+i*120} 100 v8' stroke='#6a8aa0' stroke-width='1.4'/></g>`)}${L(7,i=>`<ellipse cx='${30+i*45}' cy='${60+(i%3)*14}' rx='${30+(i%2)*14}' ry='9' fill='url(#hmb)'/>`)}<g fill='#5a4636'><ellipse cx='150' cy='106' rx='12' ry='5'/><circle cx='150' cy='96' r='5'/><ellipse cx='182' cy='106' rx='10' ry='5'/><circle cx='182' cy='97' r='4.5'/></g>`,
eglence:`<defs>${G('egw',['#3a1c18','#1c0e0c'])}<radialGradient id='egl'><stop offset='0' stop-color='#ffb85a' stop-opacity='.85'/><stop offset='1' stop-color='#ffb85a' stop-opacity='0'/></radialGradient><linearGradient id='egp' x1='0' x2='1'><stop offset='0' stop-color='#5a0e12'/><stop offset='.5' stop-color='#b3261e'/><stop offset='1' stop-color='#5a0e12'/></linearGradient></defs><rect width='320' height='140' fill='url(#egw)'/><rect x='70' y='30' width='180' height='62' fill='#2a1810'/><rect x='64' y='88' width='192' height='10' fill='#5a3a22'/>${L(2,i=>`<path d='M${64+i*192} 22 Q${64+(i?-30:30)+i*192} 60 ${64+(i?-24:24)+i*192} 96 L${64+i*192} 96Z' fill='url(#egp)'/>`)}<path d='M64 22 H256 V34 Q160 46 64 34Z' fill='url(#egp)'/>${L(9,i=>`<path d='M${76+i*21} 34 q10.5 8 21 0' stroke='#e8c25a' stroke-width='1' fill='none'/>`)}<g fill='#d8b888'><circle cx='130' cy='58' r='5'/><path d='M124 88 L126 64 L134 64 L136 88Z' fill='#c0392b'/><path d='M126 70 L114 60 M134 70 L144 62' stroke='#d8b888' stroke-width='2.6'/><circle cx='190' cy='60' r='5'/><path d='M184 88 L186 66 L194 66 L196 88Z' fill='#2a5aa8'/>${L(6,i=>`<path d='M${185+i*2} 66 l2 22' stroke='#e8c25a' stroke-width='.8'/>`)}<path d='M196 70 Q206 72 208 66' stroke='#d8b888' stroke-width='2.4' fill='none'/></g><path d='M118 50 l6 -6 l6 6 l-6 3Z' fill='#f2d27a'/>${L(4,i=>`<circle cx='${30+i*86}' cy='20' r='14' fill='url(#egl)'/><path d='M${30+i*86} 0 V14' stroke='#3a2414'/><rect x='${26+i*86}' y='14' width='8' height='10' rx='2' fill='#ffcf7a'/>`)}${L(13,i=>`<g fill='#0e0806'><circle cx='${12+i*25}' cy='${112+(i%2)*4}' r='6'/><path d='M${3+i*25} 140 Q${12+i*25} ${116+(i%2)*4} ${21+i*25} 140Z'/></g>`)}`,
};
return `<svg viewBox='0 0 320 140' preserveAspectRatio='xMidYMid slice'><defs>${V}${boyaDefs('sb',320,140)}</defs><g transform='translate(160 70) scale(1.025) translate(-160 -70)'><g filter='url(#sbb)'>${typeof SAHNE2!=='undefined'&&SAHNE2[k]?SAHNE2[k]():(SC[k]||SC.koy)}</g></g>${boyaUst('sb',320,140)}</svg>`;
}
function heroSvg(){
 const yildiz=Array.from({length:70},(_,i)=>`<circle cx='${(i*137.5)%400}' cy='${(i*53.3)%170}' r='${i%5?0.6:1.2}' fill='#fff' opacity='${(0.4+(i%7)/12).toFixed(2)}'/>`).join('');
 const pen=[[60,215],[74,222],[163,262],[185,270],[226,262],[246,275],[300,238],[318,250],[338,228],[356,244],[114,252],[132,258]].map(([x,y],i)=>`<rect class='lw' style='animation-delay:${(i*0.7)%4}s' x='${x}' y='${y}' width='3' height='4' fill='#ffcf6b'/>`).join('');
 return `<svg viewBox='0 0 400 320' preserveAspectRatio='xMidYMax meet' aria-hidden='true'><defs><radialGradient id='hm'><stop offset='0' stop-color='#fff4d0' stop-opacity='.45'/><stop offset='1' stop-color='#fff4d0' stop-opacity='0'/></radialGradient><linearGradient id='hz' x1='0' y1='0' x2='0' y2='1'><stop offset='.5' stop-color='#3a1f34' stop-opacity='0'/><stop offset='1' stop-color='#7a3a1e'/></linearGradient></defs><rect width='400' height='320' fill='url(#hz)'/>${yildiz}<circle cx='310' cy='70' r='46' fill='url(#hm)'/><circle cx='310' cy='70' r='17' fill='#f6efd2'/><circle cx='318' cy='64' r='15' fill='#1a1530'/><path d='M0 232Q70 200 140 218T280 210T400 222V320H0z' fill='#18132a'/><g fill='#0b0910'><rect x='38' y='190' width='16' height='50'/><rect x='54' y='205' width='34' height='35'/><rect x='88' y='182' width='16' height='58'/><path d='M96 182v-16' stroke='#0b0910' stroke-width='1.5'/><path d='M96 166h12l-3 3 3 3h-12z' fill='#7a1f1f'/></g><g fill='#0a0810'><rect x='150' y='238' width='110' height='82'/><path d='M168 240a37 37 0 0 1 74 0z'/><path d='M150 246a14 14 0 0 1 28 0zM232 246a14 14 0 0 1 28 0z'/><rect x='138' y='175' width='6' height='70'/><path d='M136 175l5-20 5 20z'/><rect x='266' y='180' width='6' height='65'/><path d='M264 180l5-20 5 20z'/></g><g fill='#0c0a12'><rect x='290' y='218' width='20' height='104'/><rect x='312' y='236' width='20' height='86'/><rect x='334' y='210' width='16' height='112'/><rect x='352' y='226' width='22' height='96'/><rect x='108' y='240' width='18' height='82'/><rect x='126' y='246' width='18' height='76'/></g>${pen}<rect y='300' width='400' height='20' fill='#070507'/></svg>`;
}

/* ================= HARİTALAR ================= */
(function(){const kop={budin:'belgrad',venedik:'selanik',zara:'selanik',kandiye:'izmir',viyana:'edirne',prag:'belgrad',nurnberg:'konya',moskova:'ankara',novgorod:'edirne',smolensk:'bursa',bahcesaray:'bursa',orkapi:'konya',tebriz:'halep',kazvin:'konya',isfahan:'halep'};for(const c in kop)SEHIR_YERLESIM[c]=JSON.parse(JSON.stringify(SEHIR_YERLESIM[kop[c]]));})();
/* ===== Adım 22: dünya iki katına çıkıyor ===== */
Object.assign(KUL_RENK,{ita:'#f0904a',fra:'#6a8ae8',leh:'#e8608a'});
Object.assign(KUL_AD,{ita:'İtalya',fra:'Fransa',leh:'Lehistan'});
Object.assign(KUL_CARP,{ita:{okcu:1.08},fra:{suvari:1.15},leh:{suvari:1.18}});
Object.assign(CITY_EK,{
 kahire:{kul:'osm',b:3,lord:'Semiz Ali Paşa',unvan:'Mısır beylerbeyi',not:"Nil kıyısında koca şehir; 1517'den beri Osmanlı'nın. Baharat, şeker ve Hint malları buradan geçer."},
 sam:{kul:'osm',b:2,lord:'Derviş Paşa',unvan:'Beylerbeyi',not:'Hac yolunun başı; ünlü Şam çeliği ve ipekli kumaşlar.'},
 kudus:{kul:'osm',b:1,lord:'Mehmed Bey',unvan:'Sancakbeyi',not:"Kanuni'nin yeniden ördüğü surlar; üç dinin kutsal şehri, hacılarla dolu."},
 bagdat:{kul:'osm',b:2,lord:'Mehmed Paşa',unvan:'Beylerbeyi',not:"Dicle kıyısında eski hilafet şehri; 1534'te alındı. Fuzûlî'nin şehri."},
 erzurum:{kul:'osm',b:1,lord:'İskender Paşa',unvan:'Beylerbeyi',not:'Doğu sınırının kalesi; Safevi akınlarına karşı nöbet tutar.'},
 trabzon:{kul:'osm',b:1,lord:'Ayas Bey',unvan:'Sancakbeyi',not:"Karadeniz limanı; padişahın doğduğu şehir. Fındık, balık ve kereste."},
 sofya:{kul:'osm',b:2,lord:'Kara Mehmed Bey',unvan:'Kethüda',not:'Rumeli beylerbeyinin merkezi; Vitoşa eteğinde demir ve yün.'},
 kefe:{kul:'osm',b:2,lord:'Yahya Bey',unvan:'Sancakbeyi',not:'Karadeniz\'in en işlek limanı; kuzeyin kürkü ve buğdayı buradan İstanbul\'a gider.'},
 amasya:{kul:'osm',b:1,lord:'Lala Ahmed Bey',unvan:'Şehzade lalası',not:"Şehzadelerin sancağı; Yeşilırmak kıyısında kaya mezarları ve bağlar."},
 roma:{kul:'ita',b:3,lord:'Alessandro Farnese',unvan:'Kardinal',not:"Papalık şehri; Michelangelo'nun kubbesi yükseliyor, hacılar ve sanatçılar akın ediyor."},
 floransa:{kul:'ita',b:2,lord:'Bartolomeo Concini',unvan:'Dük sekreteri',not:"Medicilerin şehri; yünlü kumaş, bankacılar ve heykeltıraşlar."},
 napoli:{kul:'ita',b:3,lord:'Pedro de Toledo',unvan:'Kral naibi',not:"İspanya'nın elindeki kalabalık liman; zeytinyağı, şarap ve ipek."},
 cenova:{kul:'ita',b:2,lord:'Luca Spinola',unvan:'Doge',not:"Bankacılar ve gemiciler cumhuriyeti; Andrea Doria'nın donanması burada."},
 paris:{kul:'fra',b:3,lord:'François de Guise',unvan:'Dük',not:"Fransa kralının şehri; Sen kıyısında Louvre ve Notre-Dame. Osmanlı'nın müttefiki."},
 lyon:{kul:'fra',b:2,lord:'François de Tournon',unvan:'Kardinal',not:'İpek tezgâhları ve matbaalar şehri; İtalyan bankerlerin fuarları.'},
 marsilya:{kul:'fra',b:2,lord:'Claude de Tende',unvan:'Provence valisi',not:'Akdeniz limanı; Barbaros\'un donanması burada kışlamıştı.'},
 krakow:{kul:'leh',b:2,lord:'Jan Tarnowski',unvan:'Büyük hetman',not:'Wawel kalesi ve üniversite; Wieliczka tuzu ve bira.'},
 varsova:{kul:'leh',b:1,lord:'Mikołaj Radziwiłł',unvan:'Voyvoda',not:'Vistül kıyısında büyüyen Mazovya kenti; buğday ve kereste.'},
 lviv:{kul:'leh',b:1,lord:'Mikołaj Sieniawski',unvan:'Voyvoda',not:'Doğu ile batının çarşısı; Ermeni tüccarlar, kürk ve at.'}});
Object.assign(KOYLER,{
 kahire:[['bugday','Nil deltası'],['katir','Bulak'],['tuz','Natron vadisi']],sam:[['zeytin','Gûta'],['uzum','Zebedani'],['ipek','Lübnan dağları']],kudus:[['zeytin','Beytüllahim'],['bugday','Remle'],['uzum','Halil']],
 bagdat:[['bugday','Sevad'],['at','Arap aşiretleri'],['deri','Dicle kıyısı']],erzurum:[['at','Pasinler'],['demir','Kığı'],['yun','Tortum']],trabzon:[['balik','Sürmene'],['kereste','Maçka'],['uzum','Of']],
 sofya:[['demir','Samokov'],['yun','Vitoşa'],['arpa','Şehirköy']],kefe:[['balik','Azak kıyısı'],['tuz','Kefe tuzlası'],['bugday','Eski Kırım']],amasya:[['ipek','Merzifon'],['uzum','Yeşilırmak bağları'],['bugday','Suluova']],
 roma:[['bugday','Campagna'],['uzum','Frascati'],['zeytin','Tivoli']],floransa:[['yun','Mugello'],['uzum','Chianti'],['zeytin','Fiesole']],napoli:[['bugday','Puglia'],['zeytin','Calabria'],['balik','Sorrento']],cenova:[['balik','Liguria'],['zeytin','Riviera'],['kereste','Apeninler']],
 paris:[['bugday','Beauce'],['uzum','Champagne'],['kereste','Fontainebleau']],lyon:[['ipek','Ardèche'],['uzum','Beaujolais'],['arpa','Bresse']],marsilya:[['zeytin','Provence'],['tuz','Camargue'],['balik','Calanques']],
 krakow:[['tuz','Wieliczka'],['kereste','Tatra'],['bugday','Małopolska']],varsova:[['bugday','Mazovya'],['kereste','Kampinos'],['deri','Vistül kıyısı']],lviv:[['bugday','Podolya'],['at','Ukrayna bozkırı'],['kurk','Volhinya']]});
Object.assign(SEHIR_URETIM,{kahire:[['kumas',8],['mucevher',6],['sahtiyan',6]],sam:[['dimisk',6],['celik',6],['kumas',6]],bagdat:[['kumas',5],['hali',3]],kefe:[['kurk',3],['kumas',4]],sofya:[['kilic',5]],
 roma:[['mucevher',6],['sarap',6]],floransa:[['kumas',10],['kolye',6]],napoli:[['kumas',5],['sarap',6]],cenova:[['celik',4],['zeytinyagi',6]],
 paris:[['kumas',6],['mucevher',6],['sarap',6]],lyon:[['kumas',8]],marsilya:[['zeytinyagi',6],['sarap',5]],krakow:[['bira',6]],lviv:[['sahtiyan',5]]});
Object.assign(SEHIR_GORUNUM,{kahire:{tip:'nehir',kubbe:'#8a6a2a',yer:'Nil kıyısında, Mukattam tepesinin dibinde'},sam:{tip:'ova',kubbe:'#2f7a6a',yer:'Gûta bahçelerinin ortasında'},kudus:{tip:'tepe',kubbe:'#d4a84b',yer:'Taş surların içinde, tepeler üstünde'},
 bagdat:{tip:'nehir',kubbe:'#1f8ab0',yer:'Dicle kıyısında'},erzurum:{tip:'kale',kubbe:'#5a5a6a',yer:'Yüksek yaylada kale dibinde'},trabzon:{tip:'liman',kubbe:'#2f6a5a',yer:'Karadeniz kıyısında yamaçlarda'},sofya:{tip:'dag',kubbe:'#3f6a4a',yer:'Vitoşa dağının eteğinde'},
 kefe:{tip:'liman',kubbe:'#5a4a8a',yer:'Kırım\'ın doğu kıyısında'},amasya:{tip:'nehir',kubbe:'#2f7a4a',yer:'Yeşilırmak boğazında'},
 roma:{tip:'tepe',kubbe:'#8a6a4a',yer:'Yedi tepe ve Tiber kıyısı'},floransa:{tip:'nehir',kubbe:'#b5502e',yer:'Arno kıyısında'},napoli:{tip:'korfez',kubbe:'#c46a2e',yer:'Vezüv\'e bakan körfezde'},cenova:{tip:'liman',kubbe:'#8a3a22',yer:'Dağlarla deniz arasında'},
 paris:{tip:'nehir',kubbe:'#3a4a6a',yer:'Sen nehrinin adaları ve kıyıları'},lyon:{tip:'nehir',kubbe:'#5a4a6a',yer:'Ron ile Saône birleşiminde'},marsilya:{tip:'liman',kubbe:'#6a5a3a',yer:'Eski limanın çevresinde'},
 krakow:{tip:'kale',kubbe:'#2f6a4a',yer:'Wawel tepesinin dibinde'},varsova:{tip:'nehir',kubbe:'#6a2e3a',yer:'Vistül kıyısında'},lviv:{tip:'tepe',kubbe:'#3a6a5a',yer:'Kale tepesinin eteğinde'}});
(function(){const kop={kahire:'halep',sam:'halep',kudus:'belgrad',bagdat:'konya',erzurum:'ankara',trabzon:'izmir',sofya:'bursa',kefe:'selanik',amasya:'edirne',roma:'ankara',floransa:'edirne',napoli:'izmir',cenova:'selanik',paris:'konya',lyon:'edirne',marsilya:'selanik',krakow:'ankara',varsova:'konya',lviv:'belgrad'};for(const c in kop)SEHIR_YERLESIM[c]=JSON.parse(JSON.stringify(SEHIR_YERLESIM[kop[c]]));})();
Object.assign(HANLAR,{kahire:['Han el-Halili','Hacı Abdullah'],sam:['Esad Kervansarayı','Yusuf'],kudus:['Hacılar Hanı','Davud'],bagdat:['Mercan Hanı','Abbas'],erzurum:['Taşhan','Rüstem'],trabzon:['Liman Hanı','Laz Ömer'],sofya:['Vitoşa Hanı','Ahmed'],kefe:['Kefe Kervansarayı','Kaya'],amasya:['Taşhan','Ali Rıza'],

 roma:['Locanda dell\'Orso','Matteo'],floransa:['Locanda del Giglio','Lorenzo'],napoli:['Taverna del Cerriglio','Gennaro'],cenova:['Osteria del Porto','Battista'],paris:['Auberge de la Pomme de Pin','Jacques'],lyon:['Auberge du Lion','Étienne'],marsilya:['Auberge du Vieux-Port','Pierre'],krakow:['Karczma pod Baranami','Jan'],varsova:['Karczma Wiślana','Stanisław'],lviv:['Karczma Ruska','Bohdan']});
Object.assign(HAN_KULTUR,{
 ita:{tur:'Locanda',yemek:'makarna, peynir ve Chianti',sahne:'hue-rotate(15deg) saturate(1.15)',ortam:['Bir ressam çırağı duvara kömürle karalama yapıyor.','Hacılar Roma\'ya varmanın sevinciyle şarap ısmarlıyor.','İki banker kâğıt üstünde poliçe hesaplıyor.']},
 fra:{tur:'Auberge',yemek:'kara ekmek, peynir ve Bordeaux şarabı',sahne:'saturate(.9) hue-rotate(-8deg)',ortam:['Bir ozan lavtasıyla Ronsard\'ın dizelerini söylüyor.','Askerler İtalya seferinden kalma hikâyeler anlatıyor.','Ocakta koca bir kazan soğan çorbası kaynıyor.']},
 leh:{tur:'Karczma',yemek:'pancar çorbası, mantı ve bal şarabı',sahne:'saturate(.75) hue-rotate(-20deg)',ortam:['Kızıl kontuşlu bir soylu bıyığını burarak kılıcını övüyor.','Yahudi hancı defterine bir şey yazıyor, gülümseyerek başını sallıyor.','Kemancı bir mazurka çalıyor; masalar titriyor.']}});
/* ===== Adım 32: haritayı yüz ölçümüne göre dağıt — kuzeye ve doğuya yeni şehirler ===== */
(function(){const Y={
 kazan:['Kazan',49.12,55.79,'mos',2,'Aleksandr Gorbatıy','Voyvoda',"İdil kıyısında Tatar hanlığının eski başkenti; 1552'de Moskova aldı. Kürk, bal ve balık.",[['kurk','Kama ormanları'],['bugday','Arsk'],['balik','İdil kıyısı']],'nehir','#2f6a4a',['Tatar Kervansarayı','Rinat']],
 nijni:['Nijni Novgorod',44.0,56.33,'mos',1,'İvan Şeremetev','Voyvoda','Oka ile İdil\'in birleştiği yerde kale ve panayır şehri.',[['kereste','İdil ormanları'],['bugday','Gorodets'],['balik','Oka']],'nehir','#3f6a4a',['Panayır Hanı','Savva']],
 yaroslavl:['Yaroslavl',39.87,57.63,'mos',1,'Mihail Morozov','Knez','İdil kıyısında kiliseler ve deri işçileri şehri.',[['yun','Rostov'],['kereste','Kotorosl'],['deri','İdil boyu']],'nehir','#2f6a4a',['Yam Hanı','Fedot']],
 pskov:['Pskov',28.33,57.82,'mos',1,'Vasili Şuyski','Voyvoda','Livonya sınırında taş surlu kale şehri; keten ve balık.',[['arpa','Peipus kıyısı'],['balik','Peipus gölü'],['yun','İzborsk']],'kale','#3f5a4a',['Sınır Hanı','Kuzma']],
 ryazan:['Ryazan',39.74,54.63,'mos',1,'Pyotr Pronski','Voyvoda','Oka kıyısında, Tatar akınlarına karşı nöbet tutan şehir.',[['bugday','Oka ovası'],['deri','Pronsk'],['at','Bozkır sınırı']],'ova','#3f6a4a',['Oka Hanı','Gavrila']],
 vologda:['Vologda',39.89,59.22,'mos',1,'Afanasi Nagoy','Voyvoda','Kuzeyin kürk ve tuz yolu; Beyaz Deniz ticaretinin kapısı.',[['kurk','Kuzey ormanları'],['kereste','Sukhona'],['tuz','Totma tuzlası']],'nehir','#2f5a5a',['Kuzey Hanı','Yermolay']],
 hacitarhan:['Hacıtarhan',48.03,46.35,'kir',2,'Yamgurçi','Han','İdil deltasında Astrahan hanlığının başkenti; Hazar ticaretinin kapısı.',[['balik','İdil deltası'],['tuz','Baskunçak'],['at','Nogay obaları']],'nehir','#6a5a8a',['Hazar Kervansarayı','Bekbulat']],
 saraycik:['Saraycık',51.6,47.5,'kir',1,'İsmail Mirza','Nogay beyi','Yayık kıyısında Nogay Ordası\'nın merkezi; at ve yün.',[['at','Yayık bozkırı'],['yun','Emba'],['deri','Nogay obaları']],'ova','#6a5a8a',['Bozkır Hanı','Tokay']],
 azak:['Azak',39.42,47.1,'osm',1,'Mehmed Bey','Dizdar','Don ağzında Osmanlı kalesi; balık, tuz ve bozkır ticareti.',[['balik','Don ağzı'],['tuz','Azak tuzlası'],['bugday','Kuban']],'liman','#5a6a8a',['Don Hanı','Hüseyin']],
 wilno:['Vilnius',25.28,54.69,'leh',2,'Mikołaj Radziwiłł Czarny','Voyvoda','Litvanya Büyük Dükalığı\'nın başkenti; kereste, kürk ve bal.',[['kereste','Litvanya ormanları'],['bugday','Trakai'],['kurk','Białowieża']],'tepe','#3a6a5a',['Karczma Wileńska','Jonas']],
 kiev:['Kiev',30.52,50.45,'leh',1,'Fryderyk Prónski','Voyvoda','Dinyeper kıyısında eski Rus başkenti; Tatar akınlarıyla harap ama yeniden doğuyor.',[['bugday','Dinyeper kıyısı'],['arpa','Polesya'],['at','Kazak bozkırı']],'tepe','#d4a84b',['Podil Hanı','Taras']],
 minsk:['Minsk',27.56,53.9,'leh',1,'Jan Hlebowicz','Voyvoda','Litvanya\'nın doğu yolunda ticaret kasabası.',[['kereste','Pripyat ormanları'],['deri','Svislaç'],['bugday','Minsk ovası']],'ova','#3a6a5a',['Karczma Mińska','Ales']],
 danzig:['Danzig',18.65,54.35,'leh',2,'Jan Kostka','Kaştelan','Vistül ağzında Lehistan\'ın Baltık limanı; buğday buradan bütün Avrupa\'ya gider.',[['bugday','Vistül deltası'],['balik','Hel'],['kereste','Kaszuby']],'liman','#8a3a2a',['Artushof','Hans']],
 poznan:['Poznan',16.93,52.41,'leh',1,'Andrzej Górka','Starosta','Büyük Polonya\'nın panayır şehri; yün ve deri.',[['bugday','Wielkopolska'],['yun','Gniezno'],['deri','Warta']],'nehir','#6a3a3a',['Karczma Poznańska','Wojciech']],
 konigsberg:['Königsberg',20.5,54.71,'alm',1,'Albrecht','Prusya dükü','Prusya Dükalığı\'nın başkenti; Lehistan\'a bağlı Protestan şehir, kehribar kıyısı.',[['balik','Frisches Haff'],['bugday','Samland'],['kereste','Prusya ormanı']],'liman','#4a3a34',['Gasthof zum Bernstein','Kaspar']],
 riga:['Riga',24.1,56.95,'alm',1,'Wilhelm von Fürstenberg','Livonya üstadı','Daugava ağzında Hansa limanı; keten, kereste ve kürk.',[['kereste','Daugava ormanları'],['kurk','Livonya'],['balik','Riga körfezi']],'liman','#4a3a34',['Schwarzhäupterhaus','Dietrich']],
 erdebil:['Erdebil',48.3,38.25,'saf',1,'Şahkulu Halife','Türbedar','Safevi tarikatının ocağı; Şeyh Safi türbesi ve ipek.',[['ipek','Talış'],['bugday','Erdebil ovası'],['yun','Sebalan']],'dag','#2f8ab0',['Şeyh Safi Kervansarayı','Mürteza']],
 hemedan:['Hemedan',48.51,34.8,'saf',1,'Mehmed Han Türkmen','Beylerbeyi','Elvend dağının eteğinde eski Ekbatana; deri ve üzüm.',[['deri','Elvend'],['bugday','Hemedan ovası'],['uzum','Esedabad']],'dag','#2f8ab0',['Elvend Kervansarayı','Gulam']],
 resht:['Reşt',49.58,37.28,'saf',1,'Han Ahmed Gilani','Gilan hanı','Hazar kıyısında yağmurlu Gilan; ipekböceği diyarı.',[['ipek','Gilan'],['balik','Hazar kıyısı'],['zeytin','Rudbar']],'ova','#2f8ab0',['Gilan Kervansarayı','Kâzım']]};
 Object.keys(Y).forEach(k=>{const [ad,lon,lat,kul,b,lord,unvan,not,koy,tip,kubbe,han]=Y[k];CITIES[k]={ad,lon,lat,x:HX(lon),y:HY(lat)};/* 30 Aralık: tek cümlelik tanım hem yer hem not olunca şehir yazısında aynı cümle iki kez ve '..' çıkıyordu */const yer0=not.split(';')[0].replace(/\.\s*$/,''),not0=not.includes(';')?not.slice(not.indexOf(';')+1).trim():'';CITY_EK[k]={kul,b,lord,unvan,not:not0};KOYLER[k]=koy;SEHIR_GORUNUM[k]={tip,kubbe,yer:yer0};HANLAR[k]=han;SEHIR_YERLESIM[k]=JSON.parse(JSON.stringify(SEHIR_YERLESIM.konya));});
 Object.assign(SEHIR_URETIM,{kazan:[['kurk',3]],danzig:[['bira',5],['kumas',3]],riga:[['kurk',2]],hacitarhan:[['hali',1],['kumas',3]],erdebil:[['hali',2]],resht:[['kumas',5]]});
 ROADS.push(['moskova','yaroslavl'],['yaroslavl','vologda'],['moskova','nijni'],['nijni','kazan'],['kazan','saraycik'],['saraycik','hacitarhan'],['hacitarhan','azak'],['azak','kefe'],['azak','bahcesaray'],['moskova','ryazan'],['ryazan','azak'],['novgorod','pskov'],['pskov','riga'],['riga','wilno'],['wilno','konigsberg'],['konigsberg','danzig'],['danzig','varsova'],['danzig','poznan'],['poznan','varsova'],['poznan','krakow'],['wilno','minsk'],['minsk','smolensk'],['kiev','minsk'],['kiev','lviv'],['kiev','orkapi'],['wilno','varsova'],['erdebil','tebriz'],['erdebil','resht'],['resht','kazvin'],['hemedan','kazvin'],['hemedan','bagdat'],['hemedan','isfahan'],['vologda','novgorod']);})();
(function etiketYerlestir(){const fs=5.6,cw=fs*0.56,ks=Object.keys(CITIES).sort((a,b)=>CITY_EK[b].b-CITY_EK[a].b);
 const kutu=[];Object.keys(CITIES).forEach(k=>{const c=CITIES[k],r=2.4+CITY_EK[k].b*0.55+1;kutu.push([c.x-r,c.y-r,c.x+r,c.y+r]);});
 const ust=(A,B)=>Math.max(0,Math.min(A[2],B[2])-Math.max(A[0],B[0]))*Math.max(0,Math.min(A[3],B[3])-Math.max(A[1],B[1]));
 const ADAY=[[5,2,'start'],[-5,2,'end'],[0,-5,'middle'],[0,8.2,'middle'],[4,-3.5,'start'],[-4,-3.5,'end'],[4,7,'start'],[-4,7,'end']];
 ks.forEach(k=>{const c=CITIES[k],w=c.ad.length*cw+1;let en=null;
  ADAY.forEach(([dx,dy,an],i)=>{const x0=an==='start'?c.x+dx:an==='end'?c.x+dx-w:c.x+dx-w/2,B=[x0,c.y+dy-fs*0.8,x0+w,c.y+dy+fs*0.2];
   let sk=i*0.4;kutu.forEach(K=>sk+=ust(B,K)*3);if(B[0]<4||B[2]>316||B[1]<20&&B[0]<72||B[3]>186)sk+=200;
   if(!en||sk<en.sk)en={sk,dx,dy,an,B};});
  LBLPOS[k]=[en.dx,en.dy,en.an];kutu.push(en.B);});})();
function sehirZemin(k){
 const g=SEHIR_GORUNUM[k];
 const merl=y=>Array.from({length:15},(_,i)=>`<rect x='${12+i*20}' y='${y}' width='9' height='8' fill='#9a8a62' stroke='#4a3a22' stroke-width='.8'/>`).join('');
 const kule=[[12,12],[308,12],[12,158],[308,158]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='9' fill='url(#wg)' stroke='#4a3a22'/><path d='M${x-9} ${y} L${x} ${y-16} L${x+9} ${y} Z' fill='#7a2e2e' stroke='#3a1a1a' stroke-width='.8'/>`).join('');
 const agac=[[270,38],[168,142],[205,134],[96,62]].map(([x,y])=>`<ellipse cx='${x+3}' cy='${y+9}' rx='9' ry='3' fill='#000' opacity='.22'/><circle cx='${x}' cy='${y}' r='7' fill='#2f6a2a'/><circle cx='${x-2}' cy='${y-2}' r='3.5' fill='#6fae4f'/>`).join('');
 const dis=g.tip==='dag'?`<path d='M0 40 L60 4 L110 30 L170 -4 L240 28 L320 2 V0 H0Z' fill='#5f7d5a'/>`:'';
 const ic={
  'haliç':`<path d='M150 170 C150 140 170 120 168 90 C166 70 184 60 196 50 L206 52 C196 66 186 84 188 102 C190 128 176 146 180 170 Z' fill='#4a8fb8' stroke='#2b6a8f' stroke-width='1'/>`,
  nehir:`<path d='M14 72 C90 60 110 112 170 98 S260 70 306 90' fill='none' stroke='#4a8fb8' stroke-width='9' stroke-linecap='round'/><path d='M14 72 C90 60 110 112 170 98 S260 70 306 90' fill='none' stroke='#9ad0ef' stroke-width='2' opacity='.7'/>`,
  liman:`<path d='M14 112 Q60 104 92 126 T150 124 V156 H14 Z' fill='#4a8fb8'/><path d='M40 128 L54 128 L50 134 L42 134 Z' fill='#4a3a22'/><path d='M46 128 V116 L56 126 Z' fill='#f5efe2' stroke='#4a3a22' stroke-width='.6'/>`,
  tepe:`<ellipse cx='120' cy='18' rx='130' ry='14' fill='#9aa86a' opacity='.7'/><path d='M200 170 C190 140 240 124 306 128' fill='none' stroke='#4a8fb8' stroke-width='9'/>`,
  korfez:`<path d='M300 14 H250 C268 40 262 70 270 100 C276 128 258 146 262 170 H306 Z' fill='#4a8fb8'/>`,
  kale:`<ellipse cx='160' cy='40' rx='130' ry='34' fill='#b89c64' opacity='.55'/>`,
  ova:`<path d='M14 92 H306 M14 128 H306' stroke='#8fae5e' stroke-width='10' opacity='.45'/>`
 }[g.tip]||'';
 return `<defs><radialGradient id='pg' cx='50%' cy='40%' r='75%'><stop offset='0' stop-color='#f3e6c2'/><stop offset='1' stop-color='#c9a766'/></radialGradient><linearGradient id='wg' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#c4b28a'/><stop offset='1' stop-color='#7d6a48'/></linearGradient><pattern id='dots' width='6' height='6' patternUnits='userSpaceOnUse'><circle cx='3' cy='3' r='.7' fill='#8a6d3b' opacity='.35'/></pattern></defs><rect width='320' height='170' fill='url(#pg)'/><rect width='320' height='170' fill='url(#dots)'/>${dis}<rect x='12' y='14' width='296' height='142' fill='#d8c08f' stroke='#5a4422' stroke-width='1.5'/>${ic}<path d='M14 60 H306 M14 118 H306 M110 16 V156 M214 16 V156' stroke='#c9ad74' stroke-width='5' opacity='.55'/><rect x='12' y='14' width='296' height='8' fill='url(#wg)'/><rect x='12' y='150' width='296' height='8' fill='url(#wg)'/><rect x='12' y='14' width='8' height='144' fill='url(#wg)'/><rect x='300' y='14' width='8' height='144' fill='url(#wg)'/>${merl(6)}${merl(158)}${kule}${agac}`;
}
function binaSvg(k){
 const P=SEHIR_YERLESIM[k],kubbe=SEHIR_GORUNUM[k].kubbe,kul0=SEHIR_KULTUR(k),kul={ita:'ven',fra:'alm',leh:'alm'}[kul0]||kul0;const cati={osm:null,saf:null,kir:null,ven:'#b5502e',alm:'#4a3a34',mos:'#6a5a3a'}[kul];
 const F={han:['#e8d2a8','#7a4a2a'],lord:['#efe3c4',kubbe],tuccar:['#ead7b2','#8a3d22'],pazar:['#e6dccb','#2f5f54'],demirci:['#cfc9bd','#4a4a52'],atolye:['#ead7b2','#3f6a4a'],kapi:['#d9cfbd','#6a2e2e']};
 const AD={han:'Han',lord:'Lord',tuccar:'Tüccar',pazar:'Pazar',demirci:'Demirci',atolye:'Atölye',kapi:'Kapı'};
 return Object.keys(P).map(b=>{
  const [x,y,w,h]=P[b],[wall,roof]=F[b],cx=x+w/2;let ek='',cat='';
  if(b==='lord'&&kul==='ven'){cat=`<path d='M${x-2} ${y+14} H${x+w+2} V${y+8} H${x-2}Z' fill='#b5502e'/>${[0,1,2,3,4].map(i=>`<path d='M${x+6+i*(w-12)/4-3} ${y+h} V${y+22} a3 3 0 0 1 6 0 V${y+h}' fill='#1a1208'/>`).join('')}<rect x='${x+w+2}' y='${y-22}' width='9' height='${h+22}' fill='#d8b48a' stroke='#5a4422'/><path d='M${x+w+1} ${y-22} l5.5 -10 l5.5 10z' fill='#2f6a4a'/>`;}
  else if(b==='lord'&&kul==='alm'){cat=`<path d='M${x-4} ${y+14} L${cx} ${y-18} L${x+w+4} ${y+14} Z' fill='#4a3a34'/><rect x='${x-8}' y='${y-14}' width='10' height='${h+14}' fill='#c9bfa8' stroke='#5a4422'/><path d='M${x-10} ${y-14} l7 -14 l7 14z' fill='#4a3a34'/>${[0,1,2].map(i=>`<path d='M${x+8+i*24} ${y+14} V${y+h}' stroke='#5a3418' stroke-width='1.5'/>`).join('')}<path d='M${x} ${y+24} H${x+w}' stroke='#5a3418' stroke-width='1.5'/>`;}
  else if(b==='lord'&&kul==='mos'){cat=[0,1,2].map(i=>{const ox=x+w*(0.2+i*0.3),r=i===1?9:6;return `<rect x='${ox-r/2}' y='${y-4-r}' width='${r}' height='${r+16}' fill='#efe3c4'/><path d='M${ox-r} ${y-4-r} Q${ox-r} ${y-14-r*2} ${ox} ${y-20-r*2} Q${ox+r} ${y-14-r*2} ${ox+r} ${y-4-r} Z' fill='${i===1?'#d4a84b':kubbe}'/><path d='M${ox} ${y-20-r*2} v-5 M${ox-2} ${y-23-r*2} h4' stroke='#d4a84b'/>`;}).join('');}
  else if(b==='lord'&&kul==='saf'){cat=`<circle cx='${cx}' cy='${y+2}' r='${Math.round(w/4.5)}' fill='${kubbe}' stroke='#f2d27a' stroke-width='1.2'/>${[0,1,2,3,4,5].map(i=>`<path d='M${cx-w/4.5+i*w/13.5} ${y-4} q2 4 4 0' fill='none' stroke='#f2f0e0' stroke-width='.6'/>`).join('')}<path d='M${cx-9} ${y+h} V${y+18} Q${cx} ${y+4} ${cx+9} ${y+18} V${y+h}' fill='#1f6a8a' stroke='#f2d27a'/>`;}
  else if(b==='lord'){cat=`<circle cx='${cx}' cy='${y+2}' r='${Math.round(w/5)}' fill='${kubbe}' stroke='#f2c75c' stroke-width='1.5'/><rect x='${x-5}' y='${y-10}' width='5' height='${h+10}' fill='#e8dcc0' stroke='#6a5a3a' stroke-width='.6'/><rect x='${x+w}' y='${y-10}' width='5' height='${h+10}' fill='#e8dcc0' stroke='#6a5a3a' stroke-width='.6'/>`;}
  else cat=`<path d='M${x-4} ${y+14} L${cx} ${y-(kul==='alm'?8:kul==='mos'?4:0)} L${x+w+4} ${y+14} Z' fill='${cati||roof}' stroke='#2a1d0e' stroke-width='.8'/>${kul==='alm'?`<path d='M${x+w/3} ${y+14} V${y+h} M${x+2*w/3} ${y+14} V${y+h} M${x} ${y+22} H${x+w}' stroke='#5a3418' stroke-width='1.2'/>`:''}`;
  if(b==='tuccar')ek=[0,1,2,3,4,5,6].map(i=>`<rect x='${x+i*10.3}' y='${y+14}' width='5.5' height='7' fill='${i%2?'#f5efe2':'#b3261e'}'/>`).join('');
  if(b==='pazar')ek=`<path d='M${x+10} ${y+h} V${y+20} Q${x+22} ${y+8} ${x+34} ${y+20} V${y+h}' fill='#1a1208'/><path d='M${x+w-34} ${y+h} V${y+20} Q${x+w-22} ${y+8} ${x+w-10} ${y+20} V${y+h}' fill='#1a1208'/>`;
  if(b==='demirci')ek=`<rect x='${x+w-16}' y='${y-16}' width='7' height='22' fill='#3a3a3a'/><circle cx='${x+w-12}' cy='${y-20}' r='4' fill='#d0d0d0' opacity='.6'/><circle cx='${x+w-7}' cy='${y-30}' r='5' fill='#e4e4e4' opacity='.4'/>`;
  if(b==='atolye')ek=[0,1,2,3,4,5].map(i=>`<rect x='${x+i*12}' y='${y+14}' width='6' height='6' fill='${i%2?'#e8dcc0':'#3f6a4a'}'/>`).join('')+`<circle cx='${x+w-10}' cy='${y+h-6}' r='4' fill='#6a4a2a'/>`;
  if(b==='kapi'){cat=`<path d='M${x-3} ${y+8} L${cx} ${y-6} L${x+w+3} ${y+8} Z' fill='#6a2e2e'/>`;ek=`<path d='M${cx-9} ${y+h} V${y+14} Q${cx} ${y+4} ${cx+9} ${y+14} V${y+h}' fill='#2a1d0e'/>`;}
  const dor=b==='kapi'?'':`<rect x='${cx-5}' y='${y+h-12}' width='10' height='12' fill='#1a1208'/>`;
  const sahip=b==='atolye'&&S.atolyeler.some(a=>a.sehir===k)?`<circle cx='${x+w-4}' cy='${y+14}' r='4' fill='#f2c75c' stroke='#2a1d0e'/>`:'';
  return `<g class='bld' data-b='${b}'><ellipse cx='${cx}' cy='${y+h+2}' rx='${w/2+4}' ry='4' fill='#000' opacity='.25'/><rect x='${x}' y='${y+12}' width='${w}' height='${h-12}' fill='${wall}' stroke='#5a4422' stroke-width='1'/>${cat}${ek}${dor}${sahip}<text class='blbl' x='${cx}' y='${y+h+11}'>${AD[b]}</text></g>`;
 }).join('');
}
/* ================= GİRİŞ VE KARAKTER ================= */
function adimlar(n){return `<div class="steps">${[0,1,2,3,4].map(i=>`<span class="${i<=n?'on':''}"></span>`).join('')}</div>`;}
function bonusHarita(){const o={};if(!S.civ)return o;const e=CIV_EK[S.civ.k];Object.entries(e.beceri).forEach(([k,v])=>o[k]=(o[k]||0)+v);Object.entries((HOME_EK[S.dogum]||{beceri:{}}).beceri).forEach(([k,v])=>o[k]=(o[k]||0)+v);return o;}
function ekranKimlik(){
 const civ=CIVS.map((c,i)=>{const e=CIV_EK[c.k],sec=S.civ&&S.civ.k===c.k;
  return `<button class="chip ${sec?'on':''}" data-a="civ" data-i="${i}" ${e.acik?'':'disabled'}>${c.ad}${e.acik?'':' · bölgesi henüz açılmadı'}<small>${c.bolge} · ${c.d}</small></button>${sec?civDetay(c.k):''}`;}).join('');
 return `${adimlar(0)}<div class="win"><h3>❖ Sen kimsin?</h3><div class="sec">
 <label>Adın</label><input type="text" id="ad" maxlength="24" value="${esc(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
 <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div>
 ${gorHTML()}
 <h4>Hangi medeniyette doğdun? (1500'ler)</h4></div><div class="chips">${civ}</div>
 <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;}
function civDetay(k){const e=CIV_EK[k];const b=Object.entries(e.beceri).map(([s,v])=>SKAD(s)+' +'+v).join(', ');
 let h=`<div class="civd"><b>Bu seçimin etkisi:</b> ${e.ozet}<br><span class="muted">Başlangıç becerileri: ${b} · asker ücreti ×${e.askerCarpan}</span>`;
 if(e.sehirler.length)h+=`<div style="margin-top:8px"><b>Doğduğun şehir</b> (şehrin bonusu da eklenir):</div><div class="seg wrap">`+e.sehirler.map(s=>`<button class="${S.dogum===s?'on':''}" data-a="dogum" data-k="${s}">${CITIES[s].ad}</button>`).join('')+`</div><div class="muted">${HOME_EK[S.dogum]?CITIES[S.dogum].ad+': '+HOME_EK[S.dogum].not:''}</div><div class="muted">Askerlerin: ${Object.values(ASKER_KUL[k]||ASKER_KUL.osm).slice(1,4).join(', ')}…</div>`;
 return h+'</div>';}
function ekranCocuk(){const a=ASAMALAR[S.asama];
 return `${adimlar(2)}<div class="win"><h3>❖ Çocukluk · ${a.yas} yaşın</h3>${scene(a.yas===5?'koy':a.yas===10?'pazar':'kapi')}<div class="tx"><p>${a.b} Bu yaşta ne yaptın?</p></div>
 <div class="chips">${a.s.map((s,i)=>`<button class="chip" data-a="secim" data-i="${i}">${s.m}<small>${Object.entries(s.e).map(([k,v])=>SKAD(k)+' +'+v).join(' · ')}</small></button>`).join('')}</div></div>`;}
function ekranHikaye(){const c=S.civ,sh=CITIES[S.dogum].ad;
 return `${adimlar(3)}<div class="win"><h3>❖ Hikâyen</h3>${scene('kapi')}<div class="tx"><p>${esc(S.ad)}, ${ekle(sh,'da')} doğdun. Anne ve babanı haydutlar öldürdü. Tek çocuktun; evin de, gidecek yerin de yok. Cebinde biriktirdiğin 150 akçe var.</p><p class="muted">İlk adımını nerede atacaksın?</p></div>
 <div class="chips"><button class="chip" data-a="yer" data-y="han">🏚 ${c.han} · ${sh}<small>Ucuz, kalabalık; kervancılar ve tüccarlar burada konuşur.</small></button>
 <button class="chip" data-a="yer" data-y="merkez">🏛 ${c.merkez} · ${sh}<small>Şehrin kalbi; pazar ve lordun salonu birkaç adım ötede.</small></button></div></div>`;}
function ekranOzet(){const bon=bonusHarita();
 return `${adimlar(4)}<div class="win"><h3>❖ Hazır mısın?</h3><div class="tx"><p><b>${esc(S.ad)}</b> · ${S.cins==='erkek'?'Erkek':'Kadın'} · 18 yaşında · ${S.civ.ad}, ${CITIES[S.dogum].ad}</p>
 <p class="muted">Konum: ${esc(S.mekan)} · Para: 400 akçe · Nam: Adsız</p></div><div class="sec"><h4>Başlangıç becerileri</h4>
 ${SKILLS.map(s=>{const v=(S.beceri[s.k]||0)+(bon[s.k]||0);return `<div class="sk"><span>${s.ad}</span><span class="bar"><i style="width:${v/10}%"></i></span><b>${v}${bon[s.k]?' <span class="dot">+'+bon[s.k]+'</span>':''}</b></div>`}).join('')}
 <p class="note">Altın renkli sayı medeniyet ve doğduğun şehirden gelir. Beceriler 0-1000 arasıdır; yaptıkça gelişir, ilk puanlar hızlı gelir.</p>
 <button class="go" data-a="basla">Hayata başla</button><button class="link" data-a="geriHikaye">← Geri</button></div></div>`;}

/* ================= OYUN İSKELETİ ================= */
function ekranOyun(){
 const tam=S.duello?duelloHTML():S.ikna?iknaHTML():(S.savas&&!S.esirSecim)?(S.savas.bitti?savasSonTamHTML():savasTamHTML()):(S.ogretici&&!S.savas&&!S.esirSecim&&!S.parsomen)?ogreticiHTML():null;
 if(document.body&&document.body.classList)document.body.classList.toggle('kilit',!!tam);
 if(tam)return tam;
 const ust=`<div id="topbar"><div class="tb1"><span id="tbinfo">${esc(S.ad)} · ${yas()} yaş · ${tarih()} · ${S.gun}. gün</span><span class="tbb"><button data-a="sekme" data-v="karakter" aria-label="Karakter">👤</button><button data-a="menu" aria-label="Menü">☰</button></span></div><div class="hud" data-a="sekme" data-v="karakter" id="hud">${hudHTML()}</div></div>`;
 let govde;
 if(UI.sekme==='harita')govde=anaGorunum();
 else if(UI.sekme==='karakter')govde=karakterHTML();
 else if(UI.sekme==='ordu')govde=orduHTML();
 else if(UI.sekme==='envanter')govde=`<div class="win"><h3>❖ Envanter</h3><div class="sec">${envanterHTML()}</div></div>`;
 else if(UI.sekme==='defter')govde=defterHTML();
 else if(UI.sekme==='krallik'&&(mulkler().length||(window.__baron138&&window.__baron138.ok())||(window.__kale141&&window.__kale141.ok())||(window.__harem142&&window.__harem142.ok())))govde=krallikHTML();
 else govde=ansikHTML();
 const sek=[['harita','🗺','Harita'],['karakter','👤','Karakter'],['envanter','🎒','Envanter'],['ordu','⚔','Ordu'],['defter','📜','Defter']].filter(([k])=>k!=='ordu'||acik('ordu'));
 if(mulkler().length||(window.__baron138&&window.__baron138.ok())||(window.__kale141&&window.__kale141.ok())||(window.__harem142&&window.__harem142.ok()))sek.splice(sek.findIndex(x=>x[0]==='defter'),0,['krallik','👑','Krallık']);
 const nav=`<nav id="nav"><div class="in">${sek.map(([k,i,a])=>`<button class="${UI.sekme===k?'on':''}" data-a="sekme" data-v="${k}"><b>${i}</b>${a}</button>`).join('')}</div></nav>`;
 const kilitli=!!(S.savas&&!S.savas.bitti);
 return (kilitli?ust+anaGorunum():ust+akisSeritHTML()+(UI.sekme==='harita'?krlUyariHTML()+hedefSeritHTML():'')+govde+sureHTML()+nav)+acilisOverlay();
}
function hudHTML(){const e=erzakGun(),en=Math.round(enerji());
 let h=`<span class="hi ${S.para<10?'bad':''}">💰 ${fmt(S.para)}</span><span class="hi">⭐ ${NAM[nam()].ad}</span>`;
 if(S.asker.sayi||cap()>0)h+=`<span class="hi">🛡 ${Math.floor(S.asker.sayi)}/${cap()}</span>`;
 if((S.can??100)<100)h+=`<span class="hi ${S.can<30?'bad':''}">❤ ${Math.round(S.can)}</span>`;
 if(en<60)h+=`<span class="hi ${en<25?'bad':''}">⚡ ${en}</span>`;
 if(S.asker.sayi&&S.asker.moral<50)h+=`<span class="hi ${S.asker.moral<30?'bad':''}">⚑ ${Math.round(S.asker.moral)}</span>`;
 {const ym=yemekToplam();h+=`<span class="hi ${(e!==null&&e<=2)||(ym===0)?'bad':''}" title="Toplam yemek">🍞 ${ym}${e!==null?' · '+e+' gün':''}</span>`;}
 if(yuk()>kapasite())h+=`<span class="hi bad">🎒 ${Math.round(yuk())}/${Math.round(kapasite())}</span>`;
 return h;}
function sureHTML(){const a=S.aktif;if(!a||S.savas||S.enc||S.kusatma||S.mola||S.yerOlay||S.esirSecim||a.durdu)return '';
 const ad=a.tur==='yol'?`🧭 ${CITIES[a.from].ad} → ${a.yer&&YER[a.yer]?YER[a.yer].ad:CITIES[a.to].ad}`:{kilic:'⚒ '+(a.silah?SILAHLAR[a.silah].ad:'Silah')+' dövülüyor',calis:'🔨 Gündelik iş',dinlen:'🛏 Handa dinleniyorsun',evdinlen:'🏠 Evde vakit geçiriyorsun',esvakit:'🌹 Eşinle vakit geçiriyorsun',esgece:'🌙 Gece eşinlesin',naib:'👶 Naib senin adına yönetiyor',oku:'📖 Kitap okuyorsun'}[a.tur];
 return `<div id="sure"><div class="in"><div class="row"><span id="slab">${ad} · <b>${a.gecen}/${a.gun} gün</b>${a.durdu?' · durdu':''}</span><button class="mini" data-a="hizlan">${UI.hiz>1?'⏵ Normal':'⏩ Hızlandır'}</button></div><div class="bar"><i id="sbar" style="width:${Math.round(a.p*100)}%"></i></div></div></div>`;}
function sonHTML(){if(!S.son)return '';
 return `<div class="olay">${esc(S.son.metin)}</div>${S.son.chg&&S.son.chg.length?`<div class="chg">${S.son.chg.map(([t,u])=>`<span class="${u?'up':'dn'}">${esc(t)}</span>`).join('')}</div>`:''}`;}
function anaGorunum(){
 if(S.parsomen)return parsomenHTML();
 if(S.ruya)return S.ruya.tip?ruyaRastHTML():ruyaHTML();
 if(S.yeniSilah)return yeniSilahHTML();
 if(S.duello)return duelloHTML();
 if(S.huzur&&S.huzur.c===S.sehir)return huzurWin();
 if(S.kusatma)return kusatmaHTML();
 if(S.dugun)return dugunHTML();
 if(S.sohbet)return sohbetHTML();
 if(S.tanis)return tanisHTML();
 if(S.hanciKonus)return hanciKonusHTML();
 if(S.aktif&&S.aktif.tur==='kilic')return dovmeHTML();
 if(S.incele!=null&&S.kiliclar[S.incele])return incelemeHTML();
 if(S.savas&&!S.savas.bitti)return ogrKocSavas()+savasHTML();
 if(S.savas&&S.savas.bitti)return savasSonucHTML();
 if(S.esirSecim)return esirHTML();
 if(S.olum)return olumHTML();
 if(S.hikayeKart)return hikayeKartHTML();
 if(S.mola)return molaHTML();
 if(S.yerOlay)return yerHTML();
 if(S.enc)return encHTML();
 if(S.mod==='dunya')return dunyaHTML();
 if(S.panel)return panelHTML();
 return sehirHTML();
}

/* ================= ŞEHİR ================= */
function sehirMetni(){const c=S.sehir,E=CITY_EK[c];
 let ucuz=null,pah=null;for(const g in MALLAR){if(MALLAR[g].ozel)continue;const r=fiyat(c,g)/MALLAR[g].b;if(!ucuz||r<ucuz.r)ucuz={g,r};if(!pah||r>pah.r)pah={g,r};}
 const koy=KOYLER[c].map(([g,k])=>`${k} (${MALLAR[g].ad.toLocaleLowerCase('tr')})`).join(', ');
 const sk=S.sok.filter(s=>s.c===c).map(s=>s.metin);
 return `<p>${CITIES[c].ad}, ${SEHIR_GORUNUM[c].yer}. ${E.not} Şehrin efendisi ${E.unvan.toLocaleLowerCase('tr')} ${E.lord}.</p><p class="muted">Çevredeki köyler: ${koy}. Bugün çarşıda ${MALLAR[ucuz.g].ad.toLocaleLowerCase('tr')} ucuz, ${MALLAR[pah.g].ad.toLocaleLowerCase('tr')} pahalı.${sk.length?' '+sk.join(' '):''}</p>`;}
function panelHTML(){let b=BINALAR.find(x=>x.k===S.panel)||mekanBina(S.panel)||BINALAR[0];if(b.k==='lord'&&sahipOf(S.sehir)==='oyuncu')b=Object.assign({},b,{ad:'Sarayın'});const c=S.sehir;
 return `<div class="win"><h3 class="sabit"><button class="geri" data-a="panelKapat" aria-label="Geri">←</button>❖ ${b.ad} · ${CITIES[c].ad}</h3><div class="loc">📍 ${CITIES[c].ad} › ${b.ad}</div>${scene(b.k==='arena'&&window.arenaSahne181?window.arenaSahne181():b.sahne)}${sonHTML()}${panelIcerik(b.k)}<div class="chips"><button class="chip exit" data-a="panelKapat">🚪 ${b.k==='kapi'?'Şehre geri dön':'Dışarı çık · şehir meydanı'}</button></div></div>`;}
/* KAYIT DEFTERİ (mekân içerikleri):
   PANEL_YAP[k]=()=>html  → mekânın tüm içeriğini üretir
   PANEL_EK.push({k,yer:'son'|'bas',f:(k,h)=>html}) → içeriğin sonuna/başına bölüm ekler (sırayla) */
const PANEL_YAP={},PANEL_EK=[],PANEL_ON=[];
function panelIcerik(k){if(k!=='han'&&typeof UI!=='undefined'&&UI.hanSek)UI.hanSek=null;for(const f of PANEL_ON){try{f(k);}catch(e){}}let h=PANEL_YAP[k]?PANEL_YAP[k](k):panelIcerikTemel(k);if(typeof h!=='string')return h;
 for(const e of PANEL_EK){if(e.k!==k&&e.k!=='*')continue;try{const x=e.f(k,h);if(e.yer==='donustur'){if(typeof x==='string')h=x;else if(x!==undefined)return x;continue;}if(!x)continue;h=e.yer==='bas'?x+h:h+x;}catch(err){if(window.console)console.error('PANEL_EK '+k,err);}}return h;}
function panelIcerikTemel(k){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';if(k==='arena')return arenaPanelHTML();if(k&&k.startsWith('m_'))return mekanHTML(k.slice(2));if(k==='lord'&&sahipOf(c)==='oyuncu')return yonetimHTML(c);
 if(k==='lord'){const E=CITY_EK[c],t=nam();const bos=Math.max(0,cap()-S.asker.sayi);  const izin=S.kabulIzin[c]===S.gun,gir=t>=1||izin;const kabulOk=gir&&(S.kabulGun[c]==null||S.gun-S.kabulGun[c]>=7);
  return `${gir?diyalogHTML(portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:(S.lordIliski[c]||0)>=30?'mutlu':'notr'}),E.lord,E.unvan+', '+CITIES[c].ad,(S.lordIliski[c]||0)>=30?'"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var."':'"Söyle bakalım, beni neden rahatsız ediyorsun?"','o'):''}<div class="tx"><p>${!gir?`Kapıdaki kâtip seni süzüyor: "${E.unvan} ${E.lord} kimsesizlerle görüşmez." Namın ${NAM[1].i} olmadan huzura çıkamazsın; ama kâtibin avucuna birkaç akçe sıkıştırırsan bugünlük kapı aralanır.`:izin&&t<1?`Kâtip bahşişi cebine attı ve seni içeri aldı. ${E.unvan} ${E.lord} kimsesiz birine birkaç dakika ayırıyor. İlişkiniz ${S.lordIliski[c]||0}/100.`:`${E.unvan} ${E.lord} seni ${t>=3?'saygıyla':'kısa bir süreliğine'} kabul ediyor. Aranızdaki ilişki ${S.lordIliski[c]||0}/100.`}</p>
  <p class="muted">Namın: <b>${NAM[t].ad}</b> · ordu sınırın ${cap()} asker (şu an ${Math.floor(S.asker.sayi)}). Askerler türüne göre günlük ücret ve erzak ister.${(S.lordIliski[c]||0)>0?` Lordla ilişkin sayesinde asker %${Math.round((S.lordIliski[c]||0)/2.5)} ucuz.`:''}</p></div>
  ${(()=>{const sk=UI.sarSek||'huzur';const tab=`<div class="seg sarsek">${[['huzur','🤝 Huzur'],['asker','⚔ Asker ve hizmet'],['insan','👥 İnsanlar']].map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="sarSek" data-k="${k}">${a}</button>`).join('')}</div>`;
  if(sk==='asker')return tab+`<div class="chips">${acik('saray')?hizmetHTML(gir):''}<button class="chip" data-b="arena" ${dis}>🏟 Arena: asker al, turnuva, eğitim<small>Asker almak, turnuvalar ve ders.</small></button></div>`;
  if(sk==='insan')return tab+(kisilerHTML('lord')||'<p class="note">Burada konuşulacak kimse yok.</p>');
  return tab+`<div class="chips">${!gir?`<button class="chip" data-a="bahsis" ${S.para>=BAHSIS&&!mesgul?'':'disabled'}>🪙 Kâtibe bahşiş ver · ${BAHSIS} akçe<small>Bugünlük huzura çıkabilirsin.</small></button>`:''}
  <button class="chip" data-a="kabul" ${kabulOk&&!mesgul?'':'disabled'}>🤝 Huzura çık, siyaset konuş<small>${!gir?'Nam '+NAM[1].i+' ya da bahşiş gerekir.':kabulOk?'Halkın durumunu bilirsen ilişki ve siyaset artar; bilmezsen kaybedersin.':'Lord seni bu hafta zaten dinledi.'}</small></button>
  <button class="chip" data-a="hayir" ${(()=>{const n=nam(),f=400*(n+1)*(n+1);return S.para>=f&&!mesgul&&(!S.hayirGun||S.hayirGun[c]==null||S.gun-S.hayirGun[c]>=30)?'':'disabled';})()}>🕌 Hayır işi: aşevi, çeşme yaptır · ${400*(nam()+1)*(nam()+1)} akçe<small>Nam kazanmanın barışçıl yolu. Şehirde ayda bir.</small></button>
  ${hediyeHTML()}</div>`;})()}`;}
 if(k==='kapi')return `${S.gorevler.filter(g=>g.tur==='kale'&&g.sehir===c).map(g=>`<div class="chips"><button class="chip" data-a="kusatmaBas" data-id="${g.id}" ${dis}>🏰 Kuşatmaya çık: ${esc(g.kale)}<small>${kusSavunan(g.garnizon)} savunan · ödül ${g.odul} akçe · ordun ${orduSay()} kişi</small></button></div>`).join('')}<div class="tx"><p>Kapıda yolcular, kervanlar ve gümrük memurları. Yollarda haydutlar pusuda olabilir; uzun yolda her gün ${fmt(gunlukGider())} akçe gider ve ${partiSayi()?'erzak':'yiyecek'} gerekir.</p></div><div class="chips"><button class="chip" data-a="dunyayaCik" ${dis}>🧭 Dünya haritasına çık</button></div>`;
 if(k==='tuccar'){const bugun=S.sohbetGun[c]===S.gun;const sk=UI.tucSek||'terzi';if(sk==='terzi')return tuccarSekHTML()+terziHTML();if(sk==='sahaf')return tuccarSekHTML()+sahafHTML();
  if(sk==='kervan'&&acik('kervan'))return tuccarSekHTML()+kervanHTML();
  return `${tuccarSekHTML()}<div class="tx"><p>İskele ve kervan yazıhanesinde tüccarlar mal ve haber değiş tokuş ediyor. Selamlaşıp sohbet edersen başka şehirlerin haberleri sana da ulaşır; ama her söylenti doğru değildir. Ticaret becerin arttıkça kime güveneceğini daha iyi bilirsin.</p></div>
  <div class="chips"><button class="chip" data-a="sohbet" ${bugun||mesgul?'disabled':''}>🗣 Selamlaş, sohbet et<small>${bugun?'Bugün burada herkesle konuştun; yarın yine gel.':'Günde bir kez; dedikodu defterine yazılır.'}</small></button>
  <button class="chip" data-a="egitim" data-k="ticaret" data-n="5" ${dis}>📚 Yaşlı bir tüccardan ticaret dersi · 5 puan<small>${egitimUcret('ticaret',5)} akçe</small></button></div>
  <div class="sec"><h4>Son dedikodular</h4>${S.dedikodu.slice(0,4).map(d=>`<p class="note">${esc(d.mesaj)} <span class="tag">${d.durum==='?'?'doğrulanmadı':d.durum}</span></p>`).join('')||'<p class="note">Henüz kimse bir şey anlatmadı.</p>'}</div>${kisilerHTML('tuccar')}`;}
 if(k==='han')return hanHTML();
 if(k==='pazar')return pazarHTML();
 if(k==='demirci'){const sec=UI.silahSec;
  const md=UI.maden||'demir';const kart=Object.keys(SILAHLAR).filter(t=>t!=='sopa').map(t=>{const T=SILAHLAR[t],R=tarif(t,md),hazir=Object.keys(R).every(x=>(S.stok[x]||0)>=R[x]),q=silahKalite(t,md);
   return `<button class="kart ${t===sec?'on':''}" data-a="silahSec" data-k="${t}"><span class="kik">${silahSvg(t,q).replace("class='donen'","")}</span><b>${T.ad}</b><small>kalite ≈${q}${S.beceri.zanaat<T.zor?' · zanaat '+T.zor:''}</small><small style="color:${hazir?'var(--green)':'var(--muted)'}">${hazir?'✓ malzeme hazır':Object.keys(R).map(x=>ik(x)).join('')}</small><small>≈${silahFiyat(c,{t,q,m:md})} akçe</small></button>`;}).join('');
  let det='';
  if(sec){const T=SILAHLAR[sec],R=tarif(sec,md),q=silahKalite(sec,md),w={t:sec,q,m:md},st=silahStat(w);const mal=Math.round(Object.keys(R).reduce((a,x)=>a+R[x]*fiyat(c,x),0));const dur=Math.round((3+17*(1-S.beceri.zanaat/1000))*10)/10;
   const eksikU=eksikUcret(sec,md),yet=eksikU===0;
   det=`<div class="detay"><div class="mapt">${silahIkon(sec)} ${T.ad}</div>
   ${madenli(sec)?`<div class="seg">${Object.keys(MADEN).map(k2=>`<button class="${k2===md?'on':''}" data-a="madenSec" data-k="${k2}">${ik(k2)} ${MADEN[k2].ad}<br><small>+${MADEN[k2].bonus} kalite · en çok ${MADEN[k2].cap}</small></button>`).join('')}</div>`:'<p class="note">Yay maden istemez; kalitesi yalnız zanaata bağlı.</p>'}
   <table>${Object.keys(R).map(x=>{const v=S.stok[x]||0,n=R[x];return `<tr><td>${ik(x)} ${MALLAR[x].ad}</td><td class="r"><b style="color:${v>=n?'var(--green)':'var(--red)'}">${v}/${n}</b></td><td class="r note">${alis1(c,x)} akçe/birim</td></tr>`;}).join('')}</table>
   <p class="note">${T.gun} gün sürer · gereken zanaat ${T.zor}${S.beceri.zanaat<T.zor?' <b style="color:var(--red)">(seninki '+S.beceri.zanaat+')</b>':''} · beklenen kalite <b style="color:${statRenk(q)}">${q}</b> · malzeme ≈ ${mal} akçe · bu şehirde ≈ <b>${silahFiyat(c,w)}</b> akçe <b style="color:${silahFiyat(c,w)>mal?'var(--green)':'var(--red)'}">(${isaret(silahFiyat(c,w)-mal)})</b></p>
   ${STATAD.map((a,i)=>`<div class="st"><span>${a}</span><span class="bar"><i style="width:${st[i]}%;background:${statRenk(st[i])}"></i></span><b style="color:${statRenk(st[i])}">${st[i]}</b></div>`).join('')}
   <div class="row2">${yet?'':`<button class="alt" data-a="eksikAl" ${eksikU<0||S.para<eksikU||mesgul?'disabled':''}>🛒 Eksikleri pazardan al · ${eksikU<0?'pazarda yok':eksikU+' akçe'}</button>`}<button class="go" data-a="silahYap" ${yet&&!mesgul?'':'disabled'}>⚒ Döv · ${dur} sn</button></div></div>`;}
  return `<div class="tx"><p>Örsün başında usta seni süzüyor: "Malzemeni getir, ocağı kirala, silahını kendin döv." Neyin gerektiğini görmek için bir silaha dokun.</p></div>
  <div class="seg wrap tucsek"><button class="${(UI.demSek||'silah')==='silah'?'on':''}" data-a="demSek" data-k="silah">⚒ Silah dövme</button><button class="${UI.demSek==='zirh'?'on':''}" data-a="demSek" data-k="zirh">🛡 Zırhçı</button></div>${UI.demSek==='zirh'?zirhciHTML():`<div class="sec">${silahListeHTML(sec,md,det)}</div>`}
  <div class="chips"><button class="chip" data-a="egitim" data-k="zanaat" data-n="5" ${dis}>📚 Ustadan zanaat dersi · 5 puan<small>${egitimUcret('zanaat',5)} akçe</small></button></div>`;}
 if(k==='atolye'){const benim=S.atolyeler.find(a=>a.sehir===c);
  const is=`<button class="chip" data-a="calis" ${dis}>🔨 Bir atölyede gündelik çalış · 1 gün<small>${gundelik()} akçe kazanırsın (geçim düşünce ${gundelik()-GECIM}); zanaat biraz gelişir.</small></button>`;
  if(benim){const T=ATOLYE_TUR[benim.tur];const s=benim.son;
   return `<div class="tx"><p>${T.ad} senin. Büyük ölçekli çalışır: her hafta pazardan ${ATOLYE_GIRDI*ATOLYE_OLCEK} ${MALLAR[T.g].br} ${MALLAR[T.g].ad.toLocaleLowerCase('tr')} alır, ${ATOLYE_CIKTI*ATOLYE_OLCEK} ${MALLAR[T.c].br} ${MALLAR[T.c].ad.toLocaleLowerCase('tr')} yapıp satar; ustalara haftada ${ATOLYE_UCRET*ATOLYE_OLCEK} akçe öder.</p>
   <p class="muted">${s?`Geçen hafta: girdi ${s.alis} akçe, satış ${s.satis} akçe, kâr <b>${isaret(s.kar)}</b>.`:'İlk hafta henüz dolmadı.'} Şu anki fiyatlarla tahmini haftalık kâr: <b>${isaret(atolyeTahmin(c,benim.tur))}</b>.</p>${benim.hafta?`<p class="muted">Toplam ${benim.hafta} haftada: satış ${benim.ciro} akçe · gider ${benim.ciro-benim.top} akçe (hammadde ${benim.girdi}, ustalar ve genel gider ${benim.ciro-benim.top-benim.girdi}) · <b>net ${isaret(benim.top)} akçe</b>, haftalık ortalama ${isaret(Math.round(benim.top/benim.hafta))}.</p>`:''}</div>
   <div class="chips">${is}<button class="chip" data-a="atolyeSat" ${dis}>💰 Atölyeyi sat · ${ATOLYE_BEDEL/2} akçe</button></div>`;}
  if(!acik('atolye'))return `<div class="tx"><p>Ustaların yanında gündelik iş bulabilirsin: bir gün çalışır, akşam ücretini alırsın.</p><p class="muted">🔒 Kendi atölyeni kurmak ilerde açılacak.</p></div><div class="chips">${is}</div>`;
  const sec=Object.keys(ATOLYE_TUR).map(t=>{const T=ATOLYE_TUR[t];const koy=KOYLER[c].some(([g])=>g===T.g);const tah=atolyeTahmin(c,t);
   return `<button class="chip" data-a="atolyeAc" data-t="${t}" ${S.para>=ATOLYE_BEDEL&&S.atolyeler.length<atolyeSiniri()&&!mesgul?'':'disabled'}>${T.ad} · ${ATOLYE_BEDEL} akçe<small>${koy?'Çevrede '+MALLAR[T.g].ad.toLocaleLowerCase('tr')+' köyü var, girdi ucuz.':'Çevrede '+MALLAR[T.g].ad.toLocaleLowerCase('tr')+' köyü yok, girdi pahalı.'} Tahmini haftalık kâr: ${isaret(tah)} akçe.</small></button>`;}).join('');
  return `<div class="tx"><p>Kiralık dükkânlar ve iş arayan ustalar. Bir atölyenin kârı çevredeki köylere bağlıdır: hammaddesi yakında üretilen atölye kazanır, uzaktan gelen hammaddeyle çalışan zarar edebilir.</p><p class="muted">Bir şehirde bir atölye açabilirsin; namınla en çok ${atolyeSiniri()} atölye (şu an ${S.atolyeler.length}). Savaştığın beyin şehrindeki atölye o hafta işlemez. Kâr ya da zarar her hafta kasana işlenir.</p></div><div class="chips">${is}${sec}</div>`;}
 return '';
}
function hanHTML(){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';const K=HAN_KULTUR[SEHIR_KULTUR(c)],[hn,hc]=HANLAR[c];
 const ortam=K.ortam[(S.gun+Object.keys(CITIES).indexOf(c))%K.ortam.length];const konustu=S.hanciGun[c]===S.gun;
 const tes=teslimEdilebilir().map(g=>`<button class="chip" data-a="teslim" data-id="${g.id}" ${dis}>✅ Görevi teslim et<small>${gorevMetni(g)}</small></button>`).join('');
 const isler=isListesi(c).map(g=>`<button class="chip" data-a="gorevAl" data-id="${g.id}" ${S.gorevler.length<MAX_GOREV&&!mesgul?'':'disabled'}>📜 ${esc(g.veren)}<small>${g.metin} Ödül ${g.odul} akçe, nam +${g.itibar}, süre ${g.sure} gün.</small></button>`).join('');
 return `<div class="tx"><p><b>${hn}</b> · ${K.tur.toLocaleLowerCase('tr')}. Ocağın başında kervancılar, paralı askerler ve iş arayan yiğitler. Mutfaktan ${K.yemek} kokusu geliyor.</p><p class="muted"><i>${ortam}</i></p></div>
 <div class="chips">${tes}<button class="chip" data-a="hanci" ${konustu||mesgul?'disabled':''}>🗣 Hancı ${hc} ile sohbet et<small>${konustu?'Bugün hancıyla zaten konuştun.':'Şehrin pazarı, lordu ve başka şehirler hakkında ne duyduysa anlatır. Günde bir kez.'}</small></button>
 <button class="chip" data-a="dinlen" ${dis}>🛏 Bir gece kal, dinlen · 1 gün<small>Geçimin ${GECIM} akçe; askerlerin morali biraz yükselir, pazar fiyatları değişir.</small></button></div>
 <div class="sec"><h4>📜 İş verenler</h4><p class="note">Hancı kimin iş verdiğini bilir. En fazla ${MAX_GOREV} görev alabilirsin (şu an ${S.gorevler.length}). Yeni işler haftada bir gelir.</p></div><div class="chips">${isler||'<p class="note">Bu hafta başka iş yok.</p>'}</div>${kisilerHTML('han')}${toplaHTML(['sekban'],'⚔ Paralı askerler','Hanın arka odasında iş bekleyen sekbanlar. Pahalıdır ama eğitimli gelir; lord ilişkisi istemez.')}${yoldasHTML()}`;}
function hanciSohbet(){const c=S.sehir,[,hc]=HANLAR[c],E=CITY_EK[c];S.hanciGun[c]=S.gun;kazan('hitabet',4);
 let ucuz=null,pah=null;for(const g in MALLAR){if(MALLAR[g].ozel)continue;const r=fiyat(c,g)/MALLAR[g].b;if(!ucuz||r<ucuz.r)ucuz={g,r};if(!pah||r>pah.r)pah={g,r};}
 const sk=S.sok.find(x=>x.c===c);const parca=[];
 parca.push(`"Bu aralar çarşıda ${MALLAR[ucuz.g].ad.toLocaleLowerCase('tr')} su gibi, ama ${MALLAR[pah.g].ad.toLocaleLowerCase('tr')} arasan bulamazsın."`);
 if(sk)parca.push(`"Duydun mu? ${sk.metin}"`);
 else parca.push(rnd([`"${E.unvan} ${E.lord} ${(S.lordIliski[c]||0)>=20?'senden iyi söz ediyor':'kimsesizlere kapı açmaz; ama güzel bir hediye gönlünü yumuşatır'}."`,`"Yollar ${S.gorevler.some(g=>g.tur==='haydut')?'tehlikeli; o çeteyi kimse dağıtamadı daha':'eskisi kadar güvenli değil, eşkıya çoğaldı'}."`]));
 parca.push(`"Bir de şunu anlattılar: ${dedikoduUret()}"`);
 const ipucu=intikamIpucu(c);const isS=isListesi(c).length;
 return `Hancı ${hc} tezgâhı silerken anlattı: ${parca.join(' ')}${ipucu} ${isS?`"İş arıyorsan ${isS} kişi adam arıyor, aşağıda yazdım."`:''}`;}
function gundelik(){return 6+Math.min(5,Math.floor(S.beceri.zanaat/120));}
function eksikUcret(t,m){const c=S.sehir,G=tarif(t,m);let u=0;for(const x in G){const e=G[x]-(S.stok[x]||0);if(e<=0)continue;if(S.pazar[c][x]<e)return -1;let st=S.pazar[c][x];for(let i=0;i<e;i++){const h=hedef(c,x);u+=Math.max(1,Math.ceil(MALLAR[x].b*Math.pow(clamp((h+2)/(st+2),0.25,4),0.5)*(1+marj())));st--;}}return u;}
function eksikAl(t,m){const G=tarif(t,m);const al_=[];for(const x in G){const e=G[x]-(S.stok[x]||0);if(e>0){al(x,e);al_.push(e+' '+MALLAR[x].ad.toLocaleLowerCase('tr'));}}return al_.length?'Eksikleri aldın: '+al_.join(', ')+'.':null;}
function statRenk(v){return v>=70?'var(--green)':v>=40?'var(--bar)':'var(--red)';}
function silahIkon(t){return {kilic:'🗡',pala:'🗡',yatagan:'🗡',cifte:'⚔',balta:'🪓',gurz:'🔨',mizrak:'🔱',yay:'🏹',elbalta:'🪓',kargi:'🔱',ikielli:'⚔',arbalet:'🏹'}[t]||'⚔';}
function silahSvg(t,q){const bl=q>=70?'#e8eef4':q>=40?'#c7ccd2':'#9a9a96',kn='#5a3a1e',gd='#c9a24a';
 const P={
 kilic:`<path d='M47 8 L53 8 L53 66 L50 72 L47 66Z' fill='${bl}' stroke='#555' stroke-width='.8'/><path d='M50 10V64' stroke='#fff' stroke-width='.8' opacity='.6'/><rect x='38' y='66' width='24' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='70' width='5' height='16' fill='${kn}'/><circle cx='50' cy='89' r='3.5' fill='${gd}'/>`,
 pala:`<path d='M46 70 C44 50 46 28 58 8 C60 30 58 52 54 70Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='38' y='68' width='24' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='72' width='5' height='15' fill='${kn}'/><circle cx='50' cy='90' r='3.5' fill='${gd}'/>`,
 yatagan:`<path d='M47 70 C46 56 52 42 50 26 C49 18 44 12 46 6 C54 14 56 26 55 40 C54 52 52 62 53 70Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='44' y='70' width='12' height='3' fill='${gd}'/><path d='M47.5 73h5v13l3 4h-11l3-4z' fill='#e8dcc0'/>`,
 cifte:`<path d='M47.5 2 L52.5 2 L52.5 58 L50 63 L47.5 58Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='34' y='58' width='32' height='4' rx='2' fill='${gd}'/><rect x='47.5' y='62' width='5' height='30' fill='${kn}'/><circle cx='50' cy='95' r='3.5' fill='${gd}'/>`,
 balta:`<rect x='48' y='14' width='4' height='80' fill='${kn}'/><path d='M52 16 C66 14 74 22 72 36 C66 32 58 32 52 34Z' fill='${bl}' stroke='#555' stroke-width='.8'/><path d='M48 20 L40 24 L48 28Z' fill='${bl}'/>`,
 gurz:`<rect x='48' y='26' width='4' height='68' fill='${kn}'/><circle cx='50' cy='18' r='11' fill='${bl}' stroke='#555'/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d='M${50+9*Math.cos(a)} ${18+9*Math.sin(a)} L${50+16*Math.cos(a)} ${18+16*Math.sin(a)}' stroke='${bl}' stroke-width='3'/>`}).join('')}`,
 mizrak:`<rect x='48.5' y='22' width='3' height='76' fill='${kn}'/><path d='M50 2 C56 10 56 18 50 26 C44 18 44 10 50 2Z' fill='${bl}' stroke='#555' stroke-width='.8'/><rect x='46' y='26' width='8' height='3' fill='${gd}'/>`,
 yay:`<path d='M40 8 C52 14 56 30 50 50 C56 70 52 86 40 92 M40 8 C36 6 34 10 36 12 M40 92 C36 94 34 90 36 88' fill='none' stroke='${kn}' stroke-width='4' stroke-linecap='round'/><path d='M38 10 L38 90' stroke='#e8dcc0' stroke-width='1'/><rect x='48' y='46' width='5' height='8' fill='${gd}'/>`};
 P.elbalta=`<g transform='translate(15 20) scale(.7)'>${P.balta}</g>`;P.kargi=`${P.mizrak}<path d='M51 30 L67 34 L51 40Z' fill='#b3261e'/>`;P.ikielli=`<g transform='translate(50 50) scale(1.05 1.12) translate(-50 -52)'>${P.cifte}</g><rect x='47' y='60' width='6' height='6' fill='#8a6a3a'/>`;P.arbalet=`<rect x='47' y='20' width='6' height='72' rx='2' fill='${kn}'/><path d='M18 34 Q50 22 82 34' fill='none' stroke='${bl}' stroke-width='3.4'/><path d='M18 34 L50 50 L82 34' fill='none' stroke='#e8dcc0' stroke-width='.8'/><rect x='44' y='60' width='12' height='4' fill='${gd}'/>`;
 return `<svg viewBox='0 0 100 100' class='donen'>${P[t]||P.kilic}</svg>`;}
function incelemeHTML(){const w=S.kiliclar[S.incele];S.yeniSilah=w;const h=yeniSilahHTML().replace('Örsten çıktı','İnceleme').replace(/<div class="chips">[\s\S]*<\/div><\/div>$/,'<div class="chips"><button class="go" data-a="inceleKapat">Kapat</button></div></div>');S.yeniSilah=null;return h;}
function dovmeFaz(a){const md=a.maden?MADEN[a.maden].ad.toLocaleLowerCase('tr'):'malzemeyi';const g=a.gecen,n=a.gun;
 if(g===0)return `1. gün: körüğü basıyorsun; ${md} ocakta kor gibi kızarıyor.`;
 if(g<n-1)return `${g+1}. gün: çekiç örse iniyor, kıvılcımlar uçuşuyor; ağzı inceltip katlıyorsun.`;
 return `${n}. gün: su veriyorsun, tıslayan buhar yükseliyor; biley taşında ağzı açıp kabzayı takıyorsun.`;}
function yeniSilahHTML(){const w=S.yeniSilah,T=SILAHLAR[w.t],st=silahStat(w);
 return `<div class="win"><h3>❖ Örsten çıktı · ${T.ad}</h3><div class="ors"><div class="orsl"><div class="donsar">${silahSvg(w.t,w.q).replace("class='donen'",'')}</div><div class="kivilcim"></div></div><div class="orsr">
 <div class="mapt">${T.ad}</div><div class="kal" style="color:${statRenk(w.q)}">Kalite ${w.q}/100 · ${'★'.repeat(Math.max(1,Math.round(w.q/20)))}${'☆'.repeat(5-Math.max(1,Math.round(w.q/20)))}</div>
 ${STATAD.map((a,i)=>`<div class="st" style="animation-delay:${(1.2+i*0.2).toFixed(1)}s"><span>${a}</span><span class="bar"><i style="width:${st[i]}%;background:${statRenk(st[i])}"></i></span><b style="color:${statRenk(st[i])}">${st[i]}</b></div>`).join('')}
 <div class="note">Silah gücü ${silahGucu(w)} · bu şehirde ≈ ${silahFiyat(S.sehir,w)} akçe</div></div></div>
 <div class="chips"><button class="chip" data-a="silahKusanYeni">🗡 Hemen kuşan</button><button class="go" data-a="silahTamam">Çantaya koy</button></div></div>`;}
/* yarım yılın haftalık ortalaması: haftalik() ile aynı hesap, pazarın o malı ne kadar yerine koyabildiği de sayılır (pazarGun). Yalnız ilk haftaya bakmak
   ham maddesi yetmeyen atölyeyi kârlı gösteriyordu. İlk iki hafta (birikmiş stok) sayılmaz. Pazara dokunmaz. */
function atolyeTahmin(c,t){const T=ATOLYE_TUR[t],P=S.pazar[c],g0=P[T.g],c0=P[T.c],var_=S.atolyeler.some(a=>a.sehir===c),n0=S.atolyeler.length-(var_?1:0);let top=0,say=0;
 const akis=g=>{let hav=0,ek=0,dun=0;for(const x in CITIES){dun+=uretimi(x,g)-MALLAR[g].t*CITY_EK[x].b;const st=S.pazar[x][g],h=hedef(x,g);if(st>1.2*h)hav+=(st-1.2*h)*.12;else if(x!==c&&st<.9*h)ek+=.9*h-st;}
  const h=hedef(c,g),u=uretimi(c,g),k=MALLAR[g].t*CITY_EK[c].b;return ()=>{let v=Math.min(h*4,Math.max(0,P[g]+u-k));if(v>1.2*h)v-=(v-1.2*h)*.12;else if(v<.9*h){const d=.9*h-v;v+=Math.min(d,hav*d/(ek+d));}if(dun>0)ek=Math.max(0,ek-hav*(g==='demir'?.05:.1));/* dünyada mal yetiyorsa öteki şehirlerin açığı zamanla kapanır; demirin fazlası az, daha yavaş */P[g]=v;};};
 try{const ag=akis(T.g),ac=akis(T.c);for(let q=0;q<26;q++){for(let d=0;d<7;d++){ag();ac();}
  let al=0,sat=0,n=0;for(let i=0;i<ATOLYE_GIRDI;i++){if(P[T.g]<1)break;al+=fiyat(c,T.g);P[T.g]-=1;n++;}
  for(let i=0,k=Math.floor(n*ATOLYE_CIKTI/ATOLYE_GIRDI);i<k;i++){sat+=fiyat(c,T.c);P[T.c]+=1;}
  if(q>1){top+=sat-al-ATOLYE_UCRET;say++;}}}finally{P[T.g]=g0;P[T.c]=c0;}
 return Math.round((window.__bcM?window.__bcM('atolye'):1)*top/say*ATOLYE_OLCEK*((typeof window!=='undefined'&&window.__sh192)?window.__sh192.refahCarp(c):1)/(1+0.08*Math.max(0,n0)));}
/* düğmede yazan toplam, kesenden çıkan ya da kesene giren parayla aynıdır: al() ve sat() ile aynı fiyat, toptan payı, yetenek ve gümrük (28 Aralık) */
function topFiyat(c,g,n,yon){const P=S.pazar[c],st=P[g],Y=(y)=>typeof window!=='undefined'&&window.__bcT?window.__bcT('ticaret',0,y)||0:0;let p=S.para,t=0,k=0;
 try{for(;k<n;k++){if(yon>0){const f=alis1(c,g);if(P[g]<1||p<f)break;p-=f;t+=f;P[g]-=1;}else{t+=satis1(c,g);P[g]+=1;}}}finally{P[g]=st;}
 if(!k)return [0,0];
 if(yon>0){t-=Math.round(t*topAl(t));t-=Math.round(t*0.04*Y('A'));}
 else{t+=Math.round(t*topSat(t));t+=Math.round(t*0.04*Y('B'));const G=typeof window!=='undefined'&&window.__gm234f,o=G?G.oran(c)*(window.__bcM?window.__bcM('gumruk'):1):0;if(o>0)t-=Math.max(1,Math.round(t*o));const b=S.al55&&S.al55[g];if(b&&b.c===c&&S.gun-b.gun<5&&b.n>0){const m=Math.min(k,b.n),fz=Math.ceil(t/k*m-b.t/b.n*m*.98);if(fz>0)t-=fz;}}
 return [k,t];}
function enIyiSatis(g){let en=null;for(const c in S.fiyatDefteri){if(c===S.sehir)continue;const f=S.fiyatDefteri[c].f[g];if(f&&(!en||f>en.f))en={c,f,gun:S.gun-S.fiyatDefteri[c].gun};}return en;}
function pazarHTML(){const c=S.sehir,mesgul=!!S.aktif;pazarGor(c);const kat=UI.pazarKat||'yemek';const e=erzakGun();
 const satir=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===kat).map(g=>{const sa=S.stok[g]||0,a=alis1(c,g),s=satis1(c,g),[bt,bc]=bolluk(c,g),koy=KOYLER[c].some(([k])=>k===g),sec=UI.malSec===g;
  const r=fiyat(c,g)/MALLAR[g].b,ok=r<0.85?'▼':r>1.15?'▲':'';
  return `<button class="mal ${sec?'on':''}" data-a="malSec" data-g="${g}"><span class="mik">${ik(g)}</span><span class="mad"><b>${MALLAR[g].ad}</b><small>${koy?'<span class="tag">köy</span>':''}${bt?`<span class="tag ${bc}">${bt}</span>`:''}${sa?`<span class="tag" style="color:var(--fg)">sende ${sa}</span>`:''}${sa&&S.maliyet[g]&&S.maliyet[g].a>0?(()=>{const d=s-S.maliyet[g].t/S.maliyet[g].a;return `<span class="tag" style="color:${d>=0?'var(--green)':'var(--red)'}">tanesi ${isaret(Math.round(d))}</span>`;})():''}</small></span><span class="mfi"><span>Al <b>${a}</b></span><span>Sat <b>${s}</b></span><small style="color:${r<0.85?'var(--green)':r>1.15?'var(--red)':'var(--muted)'}">${ok} taban ${MALLAR[g].b}</small></span></button>${sec?malDetay(g):''}`;}).join('');
 const kl=S.kiliclar.length?`<div class="sec"><h4>⚔ Silahların</h4>${S.kiliclar.map((w,i)=>`<button class="mini" data-a="kilicSat" data-i="${i}" ${mesgul?'disabled':''}>${silahIkon(w.t)} ${silahAd(w)} → ${silahFiyat(c,w)} akçe</button>`).join(' ')}</div>`:'';
 return `${elimdekilerHTML(c)}<div class="tx"><p class="muted">💰 ${fmt(S.para)} akçe · 🍞 yemeğin ${yemekToplam()} çuval${e!==null?' ('+e+' gün)':''} · 🎒 yük ${Math.round(yuk())}/${Math.round(kapasite())}${yuk()>kapasite()?' · <span style="color:var(--red)">fazla yük, yolculuk uzar</span>':''} · al/sat farkı %${Math.round(marj()*100)}</p></div>
 ${partiSayi()?`<div class="chips"><button class="chip" data-a="erzakAl" ${mesgul?'disabled':''}>🍞 Kısayol: 10 günlük erzak al<small>Erzakın şu an ${e} gün. En ucuz yemekler alınır; 3 çeşit yemek morali yükseltir.</small></button></div>`:''}
 <div class="sec"><div class="seg wrap">${KATLAR.map(([k,a])=>`<button class="${k===kat?'on':''}" data-a="pazarKat" data-k="${k}">${a}</button>`).join('')}</div>
 <p class="note">Bir mala dokun: miktar seç, toplam fiyatı ve başka şehirde kaça satıldığını gör. ▼ ucuz, ▲ pahalı (taban fiyata göre).</p>
 ${kat==='hayvan'?'<p class="note">Yük beygiri 45, katır 30 yük taşır. Binek atı yolculuğu %15 kısaltır. Hayvanlar yemek yemez.</p>':''}${kat==='hediye'?'<p class="note">Hediyelik mallar lordlara verilir; ilişki, malın o şehirdeki değerine göre artar.</p>':''}
 <div class="mlist">${satir}</div></div>${kl}${pazarGiysiHTML()}`;}
function malDetay(g){const c=S.sehir,mesgul=!!S.aktif,n=UI.miktar||1,sa=S.stok[g]||0;
 const [ka,ta]=topFiyat(c,g,n,1),[ks,ts]=topFiyat(c,g,Math.min(n,sa),-1);const m=S.maliyet[g]&&S.maliyet[g].a>0?S.maliyet[g].t/S.maliyet[g].a:null;
 const en=enIyiSatis(g);const dd=S.dedikodu.find(d=>d.g===g&&d.durum!=='yalan'&&S.gun-d.gun<20);
 const kat=MALLAR[g].w?`her biri ${MALLAR[g].w} yük`:MALLAR[g].kap?`+${MALLAR[g].kap} taşıma kapasitesi`:'yük tutmaz';
 return `<div class="detay"><div class="satir"><span>Pazarda ≈ ${Math.floor(S.pazar[c][g])} ${MALLAR[g].br}</span><span>${kat}</span></div>
 ${sa?`<div class="satir"><span>Sende ${sa}</span><span>${m?'alış ort. '+Math.round(m)+' akçe':''}</span></div>`:''}
 <div class="satir"><span>${en?`En iyi bilinen satış: <b>${CITIES[en.c].ad} ${en.f}</b> <span class="note">(${en.gun?en.gun+' gün önce':'bugün'})</span>`:'Başka pazar fiyatı bilmiyorsun.'}</span></div>
 ${dd?`<div class="satir note">🗣 ${esc(dd.mesaj)}</div>`:''}
 <div class="adet"><button class="mini" data-a="miktar" data-v="-5">−5</button><button class="mini" data-a="miktar" data-v="-1">−1</button><b>${n}</b><button class="mini" data-a="miktar" data-v="1">+1</button><button class="mini" data-a="miktar" data-v="5">+5</button><button class="mini" data-a="miktar" data-v="max">En çok</button></div>
 <div class="row2"><button class="go" data-a="al" data-t="${g}" data-n="${n}" ${ka>0&&!mesgul?'':'disabled'}>Al ${ka} · ${ta} akçe</button><button class="alt" style="margin-top:0" data-a="sat" data-t="${g}" data-n="${n}" ${ks>0&&!mesgul?'':'disabled'}>Sat ${ks} · ${ts} akçe${m&&ks?` (${isaret(Math.round(ts-m*ks))})`:''}</button></div>
 <p class="note">Fiyat her birimde değişir: aldıkça pahalanır, sattıkça ucuzlar. Gösterilen toplam bunu hesaba katar.</p></div>`;}

