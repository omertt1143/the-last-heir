/* ================= ADIM 152: TARİHÎ HÜKÜMDARLAR + KONUYA GÖRE TARİH ALINTILARI ================= */
(function(){
if(window.__t152)return;
const Y=()=>{try{return yilNow();}catch(e){return 1550;}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- 1) Şehrin gerçek hükümdarı (yıla göre değişir) ---------- */
/* b/s: tahtta olduğu yıl aralığı, nam: huzura çıkmak için gereken nam, mal: sevdiği armağanlar, bio: tanıtım, gundem: divanda konuşulanlar [y0,y1,metin] */
const SUL=(id,ad,unvan,b,s,nam,mal,bio,gundem,p)=>({id,ad,unvan,b,s,nam,mal,bio,gundem,p:p||{tip:'lord',seed:'huk-'+id}});
const HUK={
 istanbul:[
  SUL('kanuni','Kanuni Sultan Süleyman','Padişah-ı Âlem',1520,1566.7,3,['celik','ipek','kereste'],'Muhibbî mahlasıyla şiir yazan, kanunnameleriyle adaleti hatırlatan padişah; devleti üç kıtaya taşıdı.',[
   [1550,1557.8,'Sinan’ın yükselttiği Süleymaniye’nin kubbesi her ay biraz daha yükseliyor; padişah inşaatı sık sık sorduruyor.'],
   [1550,1553.7,'Divanda şehzade Mustafa’nın halk ve ordu arasındaki sevgisi fısıltıyla konuşuluyor.'],
   [1550,null,'Budin 1541’den beri sancak; Macar sınırı artık padişahın kalesi.'],
   [1550,null,'Preveze’den (1538) beri Akdeniz’de Osmanlı donanmasına karşı koyacak kimse çıkmadı.'],
   [1550,null,'Şeyhülislam Ebussuud Efendi’nin fetvalarıyla şeriat ile örfî kanun uzlaştırılıyor.'],
   [1553.8,null,'Şehzade Mustafa’nın Ereğli ordugâhındaki ölümü sarayda herkesin dilini bağladı.'],
   [1555.4,null,'Amasya Antlaşması İran ile savaşı bitirdi; doğu sınırı yıllarca sakin kalacak.'],
   [1559.7,null,'Şehzade Bayezid ile Selim’in taht kavgası ülkeyi tedirgin ediyor.']],{tip:'padisah',seed:'kanuni-suleyman'}),
  SUL('selim2','II. Selim','Padişah',1566.7,1574.95,3,['sarap','ipek','kumas'],'Sokollu’ya devlet işini bırakan, zevke düşkün padişah.',[
   [1566.7,null,'Sokollu Mehmed Paşa devleti fiilen yönetiyor; padişah av ve eğlenceyi seviyor.'],
   [1570,1571.8,'Kıbrıs seferi hazırlığı tersanede gece gündüz sürüyor.'],
   [1571.8,null,'İnebahtı’daki donanma kaybı büyük bir yara; Sokollu tersanede yeni kadırgalar için seferber oldu.']],{tip:'padisah',seed:'selim-ii'}),
  SUL('murad3','III. Murad','Padişah',1574.95,1595.0,3,['kumas','hali','saat'],'Saray hayatına ve kitaplara düşkün padişah; İran cephesi onu bekliyor.',[
   [1575,null,'Sarayda Harem’in nüfuzu artıyor; vezirler bunu fısıltıyla konuşuyor.'],
   [1577,null,'Takiyüddin’in rasathane çalışmaları padişahın ilgisini çekiyor.'],
   [1579.8,null,'Sokollu Mehmed Paşa’nın ölümüyle devletin dengeleri değişti.']],{tip:'padisah',seed:'murad-iii'})],
 amasya:[SUL('mustafa-s','Şehzade Mustafa','Amasya sancakbeyi',1541,1553.7,1,['at','kilic','sahtiyan'],'Askerin ve halkın sevdiği, babasının tahtına en güçlü aday görülen şehzade.',[
   [1550,null,'Amasya’da medreseler ve şairler şehzadenin himayesinde toplanıyor.'],
   [1550,null,'Yeniçeriler arasında şehzadenin adı saygıyla anılıyor; saray bunu kaygıyla izliyor.']],{tip:'lord',seed:'sehzade-mustafa',elb:'#1f5a3a',yas:38,kul:'osm'})],
 venedik:[
  SUL('dona','Francesco Donà','Venedik Dojesi',1545.9,1553.4,3,['cam','ipek','kumas'],'Altın Kitap’a kayıtlı asil bir aileden gelen, ömür boyu seçilen doge.',[
   [1550,null,'Senato Osmanlı ile barışın ticaret için şart olduğunu tekrar tekrar söylüyor.'],
   [1550,null,'Arsenal’de kadırga yapımı hiç durmuyor; doge tersaneyi sık sık ziyaret eder.']]),
  SUL('trevisan','Marcantonio Trevisan','Venedik Dojesi',1553.4,1554.4,3,['cam','ipek'],'Yaşlı yaşta seçilen ve yalnız bir yıl dojelik yapan doge.',[[1553.4,null,'Seçimden sonra Senato yeni dojenin yaşını konuşuyor; hizmet süresi kısa olacak gibi.']]),
  SUL('venier-f','Francesco Venier','Venedik Dojesi',1554.4,1556.5,3,['cam','sarap'],'Kısa süre dojelik yapan, donanma işlerine meraklı asilzade.',[[1554.4,null,'Venedik Kıbrıs ve Girit ticaretini korumak için Babıali ile ilişkileri sıcak tutuyor.']]),
  SUL('priuli-l','Lorenzo Priuli','Venedik Dojesi',1556.5,1559.6,3,['cam','kumas'],'Üç yıl dojelik yapan ihtiyatlı tüccar-asilzade.',[[1556.5,null,'Doge, İstanbul’daki bailo’dan gelen mektupları Senato’ya sık sık okutuyor.']]),
  SUL('priuli-g','Girolamo Priuli','Venedik Dojesi',1559.7,1567.85,3,['cam','ipek','mucevher'],'On yıla yakın dojelik yapan, ticareti her şeyin önüne koyan doge.',[
   [1559.7,null,'Senato Osmanlı’yla sürtüşmeden ticaret yapmayı tercih ediyor.'],
   [1565,null,'Malta’daki kuşatmanın haberi Venedik limanında kâh korku kâh merakla konuşuluyor.']]),
  SUL('loredan','Pietro Loredan','Venedik Dojesi',1567.85,1570.35,3,['cam','ipek'],'Kıbrıs gerginliği başlarken dojelik yapan, çok yaşlı doge.',[[1567.9,null,'Kıbrıs’ta Osmanlı hazırlığı hakkında Senato’ya haberler yağıyor.']]),
  SUL('mocenigo','Alvise Mocenigo','Venedik Dojesi',1570.4,1577.45,3,['cam','sarap','ipek'],'Kıbrıs’ın düşüşü ve İnebahtı’dan sonra Osmanlı ile barışı seçen doge.',[
   [1570.4,1571.8,'Kutsal İttifak donanması Mesina’da toplanıyor; Venedik büyük bir pay veriyor.'],
   [1571.8,null,'İnebahtı’dan sonra bile Senato barışı seçti; ticaret savaştan daha değerli.']])],
 roma:[
  SUL('julius3','Papa III. Julius','Papa',1550.1,1555.2,3,['sarap','kumas','saat'],'Villa Giulia’yı yaptıran, sanata ve sofraya düşkün papa.',[
   [1550,1552.5,'Trento Konsili yeniden toplandı; kardinaller bitmeyen tartışmalara girdi.'],
   [1550,null,'Michelangelo Aziz Petrus Bazilikası’nın mimarlığını sürdürüyor; papa onu rahatsız etmiyor.']]),
  SUL('marcellus2','Papa II. Marcellus','Papa',1555.2,1555.35,3,['sahtiyan'],'Papalığı yalnızca 22 gün süren papa.',[[1555.2,null,'Roma yeni papanın kısacık dönemini konuşuyor; seçim büyük umut vermişti.']]),
  SUL('paul4','Papa IV. Paulus','Papa',1555.35,1559.65,3,['kumas','sahtiyan'],'Sert mizaçlı, engizisyona güvenen papa.',[
   [1555.4,null,'Roma Yahudileri gettoya taşınıyor; şehirde huzursuzluk var.'],
   [1559,null,'Yasaklı kitaplar listesi Roma’da kitapçıları korkutuyor.']]),
  SUL('pius4','Papa IV. Pius','Papa',1559.95,1565.95,3,['sarap','cam'],'Trento Konsili’ni sonuçlandıran, uzlaşmacı papa.',[[1559.95,null,'Trento Konsili’ni bitirmek için kardinaller mektuplaşıyor.']]),
  SUL('pius5','Papa V. Pius','Papa',1566.05,1572.4,3,['sahtiyan','kumas'],'Kutsal İttifak’ı kuran, çileci papa.',[
   [1570,1571.8,'Papa Osmanlı’ya karşı Kutsal İttifak donanması için Venedik ve İspanya’yı bir araya getirmeye çalışıyor.'],
   [1571.8,null,'İnebahtı zaferinin duası Roma’da çanlarla kutlandı.']]),
  SUL('greg13','Papa XIII. Gregorius','Papa',1572.4,1585.3,3,['saat','kumas'],'Takvimi düzelten, Cizvitleri destekleyen papa.',[[1572.4,null,'Roma astronomları takvimdeki kaymayı düzeltmek için günleri hesaplıyor.']])],
 paris:[
  SUL('henri2','II. Henri','Fransa Kralı',1547.2,1559.55,3,['sarap','kumas','at'],'Osmanlı ile ittifaka sıcak bakan, turnuvaları seven Fransa kralı.',[
   [1550,null,'Fransa’nın ortak düşmanı Habsburglar; Babıali ile ittifak sarayda sık konuşuluyor.'],
   [1550,1559.5,'Kral turnuvaları ve avı seviyor; saray şatafatla dolu.'],
   [1559.1,1559.55,'Cateau-Cambrésis Antlaşması imzalandı; kralın düğün şenlikleri turnuvalarla taçlanıyor.']]),
  SUL('francois2','II. François','Fransa Kralı',1559.55,1560.9,3,['sarap'],'Çok genç yaşta tahta çıkan, Guise’lerin gölgesinde kalan kral.',[[1559.6,null,'Genç kralın adına Guise kardeşler devleti yönetiyor.']]),
  SUL('charles9','IX. Charles','Fransa Kralı',1560.9,1574.4,3,['sarap','kumas'],'Annesi Catherine’in gölgesinde tahtta oturan kral.',[
   [1562,null,'Fransa’da Katolik ve Hugenot savaşları şehirleri bölüyor.'],
   [1572.6,null,'Saint-Barthélemy’den sonra Paris’in havası gergin.']]),
  SUL('henri3','III. Henri','Fransa Kralı',1574.4,1589.6,3,['kumas','mucevher'],'Sanata, modaya ve entrikaya düşkün kral.',[[1574.4,null,'Katolik Birlik’in yükselişi sarayı tedirgin ediyor.']])],
 viyana:[
  SUL('ferdinand','I. Ferdinand','Habsburg Arşidükü, Roma Kralı',1521,1564.55,3,['sarap','kumas','saat'],'Charles V’in kardeşi; Macaristan sınırında Osmanlı ile ince hesaplı bir barışı sürdürüyor.',[
   [1550,1556.5,'Charles V’in sağlığı kötü; imparatorluğun yükü giderek Ferdinand’a kalıyor.'],
   [1550,null,'1547 Edirne Ateşkesi’yle Osmanlı’ya haraç ödüyor; sınırda kâh barış kâh akın.'],
   [1555.7,null,'Augsburg Barışı’yla Almanya’da din savaşı durdu; Ferdinand müzakereyi yürüttü.']]),
  SUL('max2','II. Maximilian','Kutsal Roma İmparatoru',1564.55,1576.8,3,['saat','kumas','sarap'],'Din konusunda hoşgörülü görünen, Osmanlı ile barışı sürdüren imparator.',[
   [1566,null,'Zigetvar’daki Osmanlı seferinin ardından Viyana sınır güvenliğini yeniden gözden geçiriyor.'],
   [1568.2,null,'Edirne Antlaşması Osmanlı ile sınırı sakinleştirdi; haraç ödenmeye devam ediyor.']]),
  SUL('rudolf2','II. Rudolf','Kutsal Roma İmparatoru',1576.8,1612,3,['saat','mucevher','cam'],'Bilime ve tuhaf koleksiyonlara düşkün imparator.',[[1576.8,null,'İmparator simya ve astronomi ile ilgilenen âlimleri sarayında topluyor.']])],
 prag:[SUL('ferdinand-t','Tirol Arşidükü II. Ferdinand','Bohemya valisi',1547,1567,2,['sarap','cam','saat'],'Kral Ferdinand’ın oğlu; sıradan bir kızla gizlice evlenmesiyle ünlü.',[
   [1550,null,'Hradçany’da yükselen Belvedere yaz köşkü Prag’ın en şık yapısı olacak.'],
   [1556,null,'Cizvitler Prag’a yerleşti; şehirde din tartışmaları alevlendi.'],
   [1557,null,'Arşidük’ün Philippine Welser ile gizli evliliği sarayda fısıltıyla konuşuluyor.']],{tip:'lord',seed:'huk-ferdinand-t',kul:'alm',yas:25})],
 moskova:[
  SUL('ivan4','IV. İvan','Çar',1547.1,1584.2,3,['kurk','sarap','saat'],'Moskova’nın ilk Çarı; Kazan ve Astrahan’ı alan, korkulan ve dindar hükümdar.',[
   [1550,1552.8,'Kazan seferi hazırlanıyor; Çar topçu ve mühendisleri toplamış.'],
   [1552.8,null,'Kazan alındı; Çar zafer şükrü için Kızıl Meydan’a bir katedral yaptırıyor.'],
   [1558,null,'Livonya Savaşı’yla Baltık kıyılarına uzanmak istiyor; boyarlar tedirgin.'],
   [1565,null,'Oprichnina ile boyarların toprakları ellerinden alınıyor; Moskova korkuyla susuyor.'],
   [1571.4,null,'Devlet Giray’ın baskınından sonra Moskova’nın çevresi harabe; Çar öfkeli.']],{tip:'padisah',seed:'ivan-grozny'}),
  SUL('feodor','I. Feodor','Çar',1584.2,1598,3,['kurk','bal'],'Dindar, zayıf mizaçlı Çar; devleti Boris Godunov yönetiyor.',[[1584.2,null,'Boris Godunov Çar adına devlet işlerini yürütüyor.']])],
 krakow:[
  SUL('sigismund2','II. Sigismund August','Polonya Kralı, Litvanya Büyük Dükü',1548.4,1572.55,3,['kurk','sarap','kumas'],'Wawel’e Flaman duvar halıları getirten, görkemi seven Jagiello kralı.',[
   [1550,null,'Wawel Sarayı’na Brüksel’den muhteşem duvar halıları geliyor; kral koleksiyonu için hiç tasarruf etmiyor.'],
   [1550,1551.4,'Kralın Radziwiłł ailesinden Barbara ile evliliği soylular arasında tartışma yarattı.'],
   [1569.5,null,'Lublin Birliği Polonya ve Litvanya’yı tek devlet yaptı.']]),
  SUL('batory','Stephan Báthory','Polonya Kralı',1576.0,1586.95,3,['at','sarap'],'Transilvanya’dan gelen, Moskova’ya karşı başarılı sefer yapan kral.',[
   [1576,null,'Gdansk’ın itaat etmemesi sorun yaratıyor; kral ordusunu hazırlıyor.'],
   [1581,null,'Moskova’ya karşı Pskov önünde kuşatma sürüyor.']])],
 bahcesaray:[
  SUL('sahib','I. Sahib Giray','Kırım Hanı',1532,1551.5,2,['at','kilic'],'Bahçesaray Han Sarayı’nı yaptıran, Moskova ile sürekli savaşan han.',[[1550,1551.5,'Han Moskova ve Kazan işlerinden bıktı; tahttan çekilme zamanı yaklaşıyor.']]),
  SUL('devlet','I. Devlet Giray','Kırım Hanı',1551.5,1577.5,2,['at','tuz','kilic'],'Moskova’ya akın eden, Osmanlı’ya bağlı ama cesur han.',[
   [1551.5,null,'Han Moskova’ya karşı akın hazırlıyor; atlılar toplanıyor.'],
   [1571.4,null,'Han Moskova’yı yaktı; ganimet ve esir Kefe’ye akıyor.']])],
 tebriz:[SUL('tahmasb-t','Şah I. Tahmasb','Safevi Şahı',1524,1555.0,3,['hali','ipek','kumas'],'Hümayun’a sığınma veren, kolay kolay savaşa girmeyen Safevi şahı.',[
   [1550,null,'Osmanlı’nın 1548-49 seferi Tebriz’i sarstı; Şah savaştan kaçınmayı seçti.'],
   [1550,null,'Şah içkiyi ve gösterişi yasakladığı için saray sade; bu işlerde tövbe etmiş.'],
   [1554,null,'Amasya’da barış görüşmeleri yapılıyor; sınır sakinleşiyor.']],{tip:'padisah',seed:'sah-tahmasp',kul:'saf'})],
 kazvin:[
  SUL('tahmasb-k','Şah I. Tahmasb','Safevi Şahı',1555.0,1576.4,3,['hali','ipek','mucevher'],'Başkenti Kazvin’e taşıyan Safevi şahı.',[
   [1555.1,null,'Başkent Kazvin’e taşındı; Tebriz Osmanlı sınırında kaldı.'],
   [1555.1,null,'Amasya Antlaşması’ndan sonra Osmanlı ile barış sürüyor.']],{tip:'padisah',seed:'sah-tahmasp',kul:'saf'}),
  SUL('ismail2','II. İsmail','Safevi Şahı',1576.4,1577.9,3,['hali','kilic'],'Yirmi yıl hapiste kalıp tahta çıkan kısa ömürlü şah.',[[1576.4,null,'Şah yeni sert yönetime başladı; sarayda kimse kendini güvende hissetmiyor.']]),
  SUL('hudabende','Muhammed Hüdabende','Safevi Şahı',1578.0,1587.7,3,['hali','ipek'],'Gözleri zayıf, yönetimi eşinin ve beylerin elinde şah.',[[1578,null,'Kızılbaş boyları şahı sürekli kendi lehlerine yönlendirmeye çalışıyor.']])],
 cenova:[SUL('doria','Andrea Doria','Amiral, Cenova’nın efendisi',1528,1560.9,2,['sarap','kumas','cam'],'Cenova’yı Fransa’dan koparıp Charles V’e bağlayan, yaşlı ama dinç amiral.',[
   [1550,null,'Doria Mehdiye’yi Turgut Reis’ten almak için donanma çıkardı; Akdeniz’in her köşesinde kadırgaları var.'],
   [1550,null,'Doria Fiesco komplosunu hâlâ unutmadı; evinin etrafında muhafızlar var.']],{tip:'lord',seed:'andrea-doria',elb:'#1f3a5a',yas:84,kul:'ita'})],
 floransa:[
  SUL('cosimo','I. Cosimo de’ Medici','Floransa Dükü',1537,1574.3,3,['sarap','kumas','mucevher'],'Floransa’yı sıkı bir dükalığa çeviren Medici.',[
   [1550,null,'Duka yeni Pitti Sarayı’nı ve bahçelerini büyütüyor.'],
   [1555,1557.2,'Siena’nın düşmesiyle Toskana toprakları genişliyor.'],
   [1560,null,'Uffizi Sarayı’nın inşasıyla Vasari Floransa’nın idari merkezini yeniden yapıyor.']]),
  SUL('francesco1','I. Francesco de’ Medici','Toskana Büyük Dükü',1574.3,1587.8,3,['kumas','cam'],'Simya ve cam sanatına meraklı büyük dük.',[[1574.3,null,'Büyük dük sarayda bir simya laboratuvarı kurdurdu.']])],
 napoli:[SUL('toledo','Don Pedro de Toledo','Napoli Kral Naibi',1532,1553.1,2,['sarap','kumas'],'Napoli’yi Toledo Caddesi’yle yeniden yapan sert naip.',[
   [1550,null,'1547’deki Engizisyon isyanından sonra naip şehirde sıkı yönetim kuruyor.'],
   [1550,null,'Toledo Caddesi şehrin yeni ana arteri; asilzadeler bu caddeye yerleşiyor.']],{tip:'lord',seed:'huk-toledo',kul:'ita',yas:70})]
};
const SEEDMAP={henri2:'henri-ii',ferdinand:'ferdinand-i',sigismund2:'zygmunt-august',devlet:'devlet-giray',cosimo:'cosimo-medici'};
Object.keys(HUK).forEach(c=>HUK[c].forEach(R=>{if(SEEDMAP[R.id])R.p=Object.assign({},R.p,{seed:SEEDMAP[R.id]});}));
const HC={};Object.keys(HUK).forEach(c=>HC[c]=1);
function rulerOf(c){const L=HUK[c];if(!L)return null;const y=Y();for(let i=0;i<L.length;i++)if(y>=L[i].b&&y<L[i].s)return L[i];return null;}
/* CITY_EK: lord ve unvan artık yıla göre gerçek hükümdarı döndürür */
Object.keys(HUK).forEach(c=>{const E=CITY_EK[c];if(!E)return;
 ['lord','unvan'].forEach(f=>{let base=E[f];Object.defineProperty(E,f,{get(){try{const R=rulerOf(c);if(R)return f==='lord'?R.ad:R.unvan;}catch(e){}return base;},set(v){base=v;},configurable:true,enumerable:true});});});
/* portre: şehir lordunun yüzü hükümdarın yüzü olur */
const _pt=portre;portre=function(o){try{if(o&&typeof o.seed==='string'&&/lord$/.test(o.seed)){const c=o.seed.slice(0,-4);const R=HC[c]&&rulerOf(c);if(R)o=Object.assign({},o,R.p);}}catch(e){}return _pt.call(this,o);};

/* ---------- huzur: hükümdarla etkileşim ---------- */
const HY=()=>{S.huk152=S.huk152||{son:{},gor:{},gdm:{}};return S.huk152;};
const sonKaldi=(R,k,bekle)=>{const g=HY().son[R.id+':'+k];return g==null?0:Math.max(0,bekle-(S.gun-g));};
function huzurHTML(c){const R=rulerOf(c);if(!R)return '';const H=HY(),nm=nam(),ok=nm>=R.nam,mesgul=!!S.aktif,il=(S.lordIliski||{})[c]||0;
 const yil=Math.floor(Y());
 let h=`<div class="sec"><h4>👑 ${esc(R.unvan)} ${esc(R.ad)}</h4></div><p class="note">${esc(R.bio)}${R.s<1590?` <span class="muted">(Tahtta: ${Math.floor(R.b)}–${Math.floor(R.s)})</span>`:''}</p>`;
 if(!ok){return h+`<p class="muted">Hükümdarın huzuruna çıkmak için ${NAM[R.nam].ad} nam gerekir.</p>`;}
 h+='<div class="chips">';
 const gb=sonKaldi(R,'gundem',3);
 h+=`<button class="chip" data-a="krl" data-t="h152" data-k="gundem" ${mesgul||gb?'disabled':''}>📜 Divandaki konuları dinle<small>${gb?gb+' gün sonra tekrar':'Güncel olaylar; bilgi + ilişki'}</small></button>`;
 const hb=sonKaldi(R,'hediye',7);
 R.mal.forEach(g=>{if(!MALLAR[g])return;const var_=(S.stok[g]||0)>=2;h+=`<button class="chip" data-a="krl" data-t="h152" data-k="hediye" data-n="${g}" ${mesgul||hb||!var_?'disabled':''}>🎁 ${esc(MALLAR[g].ad)} sun (2 ${MALLAR[g].br||'adet'})<small>${hb?hb+' gün sonra':var_?'Beğenilen armağan; ilişki + nam + ihsan':'Elinde 2 tane yok'}</small></button>`;});
 const fb=sonKaldi(R,'ferman',30);const fok=il>=30;
 h+=`<button class="chip" data-a="krl" data-t="h152" data-k="ferman" ${mesgul||fb||!fok?'disabled':''}>📜 İhsan ve himaye iste<small>${fb?fb+' gün sonra':fok?'Armağan akçe + nam':'Önce ilişkiyi 30’a çıkar (şu an '+il+')'}</small></button>`;
 return h+'</div>';}
const GEN_GUNDEM=['Divan her sabah toplanıyor; arzuhaller sırayla okunuyor.','Sarayın yazıcıları günün olaylarını deftere geçiriyor.','Tüccar ve elçilerin mektupları divanda tek tek okunuyor.'];
function huzurIslem(d){const c=S.sehir,R=rulerOf(c);if(!R||S.aktif)return;const H=HY(),k=d.k;const L=S.lordIliski=S.lordIliski||{};const p=snap();
 if(nam()<R.nam){toast('Huzur için nam yetmiyor.');return;}
 if(k==='gundem'){if(sonKaldi(R,'gundem',3))return;const y=Y();const gec=R.gundem.map((x,i)=>[x,i]).filter(([x])=>y>=x[0]&&(x[1]==null||y<=x[1]));
  const gor=H.gdm[R.id]=H.gdm[R.id]||[];let ad=gec.filter(([x,i])=>!gor.includes(i));if(!ad.length){H.gdm[R.id]=[];ad=gec;}
  const sec=ad.length?ad[Math.floor(Math.random()*ad.length)]:null;let m;if(sec){H.gdm[R.id].push(sec[1]);m=sec[0][2];}else m=GEN_GUNDEM[Math.floor(Math.random()*GEN_GUNDEM.length)];
  H.son[R.id+':gundem']=S.gun;L[c]=cl((L[c]||0)+3,0,100);kazan('bilgi',4);
  S.son={metin:`${R.ad} divanda şunu anlattı: ${m}`,chg:fark(p).concat([['🤝 İlişki +3',true]])};}
 else if(k==='hediye'){const g=d.n;if(!MALLAR[g]||(S.stok[g]||0)<2||sonKaldi(R,'hediye',7))return;S.stok[g]-=2;const ih=Math.round(MALLAR[g].b*2*3);S.para+=ih;
  L[c]=cl((L[c]||0)+10,0,100);itibarEkle(18+R.nam*4);H.son[R.id+':hediye']=S.gun;
  S.son={metin:`${R.ad} ${MALLAR[g].ad.toLocaleLowerCase('tr')} armağanını memnuniyetle kabul etti; karşılığında ${ih} akçelik bir ihsan verdirdi.`,chg:fark(p).concat([['🤝 İlişki +10',true]])};}
 else if(k==='ferman'){if(sonKaldi(R,'ferman',30)||(L[c]||0)<30)return;const ih=120*Math.max(1,R.nam);S.para+=ih;itibarEkle(30+R.nam*10);L[c]=cl((L[c]||0)+5,0,100);H.son[R.id+':ferman']=S.gun;
  S.son={metin:`${R.ad} seni himayesine aldığını duyurdu; ${ih} akçelik bir ihsan ve resmî bir yazı verdi. Adın artık saray çevrelerinde anılıyor.`,chg:fark(p).concat([['🤝 İlişki +5',true]])};gunlukYaz(`${R.ad} seni himayesine aldı (${CITIES[c].ad}).`);}
 kaydet();render();}
PANEL_EK.push({k:'lord',yer:'son',f:()=>{if(!rulerOf(S.sehir))return '';const sk=UI.sarSek||'huzur';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun);return (sk==='huzur'&&gir)?huzurHTML(S.sehir):'';}});
const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='h152'){huzurIslem(b.dataset);return true;}return _k.apply(this,arguments);};

/* varış kartı: şehrin sahibi kim */
const _r=render;render=function(){try{varisKart();}catch(e){if(window.console)console.error('t152v',e);}return _r.apply(this,arguments);};
function varisKart(){if(S.ekran!=='oyun'||S.gun<1||S.hikayeKart||S.aktif||S.sohbet||S.tanis||S.panel)return;
 if(typeof sakinMi==='function'&&!sakinMi())return;
 try{const Z=S.zincir;if(Z&&window.__z149&&Z.adim<window.__z149.ZINCIR.length)return;}catch(e){}
 const c=S.sehir,R=rulerOf(c);if(!R)return;const H=HY();const kz=c+':'+R.id;if(H.gor[kz])return;H.gor[kz]=S.gun;
 const yil=Math.floor(Y());
 S.hikayeKart={tanit:1,ikon:'👑',baslik:`${CITIES[c].ad}: ${R.unvan} ${R.ad}`,maddeler:[esc(R.bio),`Lord salonundan huzura çıkabilirsin (gerekli nam: ${NAM[R.nam].ad}).`,'Hükümdara armağan sunmak, divanı dinlemek ve himaye istemek ilişkiyi ve namını yükseltir.'],dugme:'Anladım'};}

/* ---------- 2) Konuya göre tarih alıntıları ---------- */
/* [kültürler|null, y0, metin] */
const ANEK={
 aile:[
  [['osm'],1550,'Hürrem Sultan padişahla nikâhlanan ilk cariyeydi; Osmanlı tarihinde bu çok nadir görülen bir olaydı.'],
  [['osm'],1550,'Osmanlı şehzadeleri genç yaşta sancağa çıkıp lalalarıyla devlet işini öğrenir; sancak tahta giden ilk basamaktır.'],
  [['ven'],1550,'Venedik’te asil aileler Altın Kitap’a yazılır; evlilik ittifakı bir ailenin Senato’daki gücünü belirler.'],
  [['ita'],1550,'Cosimo de’ Medici’nin annesi Maria Salviati, Lorenzo il Magnifico’nun torunuydu; Medici’nin iki kolu böylece birleşti.'],
  [['alm'],1550,'Habsburglar için eski bir söz vardır: savaşı başkaları yapsın, sen talihli Avusturya, evlen.'],
  [['fra'],1550,'Catherine de’ Medici 1533’te Marsilya’da evlendi; düğüne papa bizzat geldi.'],
  [['mos'],1550,'Çar IV. İvan eşini boyar kızları arasından düzenlenen bir seçmeyle seçti; Anastasia Romanova seçilen oldu.'],
  [['leh'],1550,'Kral Sigismund August’un Barbara Radziwiłł ile gizli evliliği soyluları ayağa kaldırdı; Sejm karşı çıktı.'],
  [['saf'],1550,'Safevi şahları kendilerini Şeyh Safiyyüddin’in soyundan sayar; Kızılbaş boyları şaha mürşit gibi bağlıdır.'],
  [['kir'],1550,'Giray hanları Cengiz Han soyundandır; Kırım’da han ancak bu soydan seçilebilir.']],
 saka:[
  [['osm'],1550,'Nasreddin Hoca’ya sormuşlar: Ay mı daha yararlı, güneş mi? Hoca demiş: Ay, çünkü karanlıkta çıkıyor.'],
  [['osm'],1550,'Karagöz ve Hacivat gölge oyunu Bursa’da doğmuş derler; Hacivat’ın cilveli lafı bugün bile herkesi güldürür.'],
  [['ita','ven'],1550,'Boccaccio’nun Decameron’u veba günlerinde anlatılan yüz hikâyedir; Venedikliler ve Floransalılar bu hikâyeleri hâlâ sevmez mi?'],
  [['fra'],1550,'Rabelais’nin Pantagruel’i Fransa’yı güldürdü; Sorbonne’daki hocalar ise kitabı yasakladı.'],
  [['alm'],1550,'Eulenspiegel’in hikâyeleri Almanya’nın her yerinde okunur; yaramaz soytarı herkesi kandırır.'],
  [['mos'],1551,'Moskova’da soytarıların halkı güldürmesini kilise yasaklamak istedi ama halk onlardan vazgeçmedi.'],
  [['leh'],1550,'Krakov’da Mariacki Kulesi’nde her saat başı borazan çalar; rivayete göre Tatar okuyla kesilen bir borazancının anısına.'],
  [['saf'],1550,'Şiraz’ın şairi Hâfız’dan fal bakmak İran’da çok yaygındır; her fal bir beyit çıkarır.'],
  [['kir'],1550,'Kırım Tatarları çocuk daha yürümeden ata biner derler; atlarına verdikleri ad bile bir şiire benzer.'],
  [['ven'],1550,'Venedik Karnavalı’nda maske takmak yaygın; kurallar maske ve silah için ayrı ayrı çıkarıldı.']],
 cesaret:[
  [['osm'],1550,'Mohaç Meydan Muharebesi (1526) yaklaşık iki saat sürdü; Macar Kralı II. Lajos kaçarken dereye düşüp öldü.'],
  [['osm'],1550,'Rodos 1522’de altı aylık kuşatmadan sonra alındı; Şövalyeler sonra Malta’ya yerleştirildi.'],
  [['osm'],1550,'Preveze’de 1538’de Barbaros Hayreddin Paşa, Haçlı donanmasını yendi; Akdeniz uzun süre Osmanlı’nın oldu.'],
  [['osm'],1560.5,'Cerbe’de 1560’ta Piyale Paşa Haçlı donanmasını yendi; adada bir kule kemiklerden yapıldı diye anlatılır.'],
  [['osm'],1565.8,'Malta kuşatması 1565’te başarısız oldu; Turgut Reis bu kuşatmada hayatını kaybetti.'],
  [['osm'],1566.8,'Zigetvar’da Nikola Zrinski son sortisini yaptı; padişah Kanuni de kuşatma sırasında otağında vefat etti.'],
  [['osm'],1571.8,'İnebahtı’da 1571’de Osmanlı donanması Kutsal İttifak’a yenildi; ertesi yıl tersane yeni donanmayı kurdu.'],
  [['osm'],1550,'Yeniçeriler mehter eşliğinde yürür; mehterin sesi düşmanın yüreğine korku salar.'],
  [['ven'],1550,'Arsenal’de bir kadırga bir günde donatılabilir derler; Venedik donanmasının sırrı bu tersanedir.'],
  [['ven'],1571.8,'İnebahtı’da Venedik donanması Sebastiano Venier komutasında savaştı.'],
  [['alm'],1550,'Landsknecht paralı piyadeleri kalabalık mızrak kareleriyle Avrupa’da korku saldı.'],
  [['alm'],1550,'1529’da Viyana’yı yaşlı Niklas Graf Salm savundu; Osmanlı surları yıkamadan geri döndü.'],
  [['fra'],1550,'Pavia’da 1525’te Kral I. François Charles V’e esir düştü; Fransa bunun acısını hâlâ unutmadı.'],
  [['mos'],1552.8,'Kazan kuşatmasında Moskova’nın mühendisleri surların altına tünel kazıp barutla patlattı.'],
  [['leh'],1550,'Obertyn’de 1531’de Hetman Jan Tarnowski Boğdan ordusunu yendi; Polonya süvarisi o zaman ünlendi.'],
  [['saf'],1550,'Çaldıran’da 1514’te Osmanlı topları Kızılbaş süvarisini durdurdu; Safeviler topçuluğun önemini öğrendi.'],
  [['kir'],1550,'Kırım akıncıları Moskova ve Leh sınırında çapul yapar; esirler Kefe’ye götürülür.'],
  [['ita'],1550,'1527’de Charles V’in askerleri Roma’yı yağmaladı; papa Sant’Angelo Kalesi’ne sığındı.']],
 ilim:[
  [['osm'],1550,'Piri Reis’in dünya haritası ve Kitab-ı Bahriye, denizcilerin elinden düşmüyor.'],
  [['osm'],1550,'Fuzûlî’nin Leyla ile Mecnun’u Türkçenin en çok okunan aşk hikâyesi oldu.'],
  [['osm'],1550,'Ebussuud Efendi’nin fetvaları kanun ile şeriatı bir arada tutuyor; hukukta ondan büyük kimse yok.'],
  [['osm'],1577,'Takiyüddin’in İstanbul Rasathanesi göğü ölçmek için kuruldu; âlimler yeni cetveller bekliyor.'],
  [['ven'],1550,'Aldus’un Venedik matbaası Yunan klasiklerini küçük cep kitapları olarak bastı.'],
  [['ita'],1550,'Vesalius 1543’te insan bedenini kendi elleriyle açıp resmetti; tıp artık Galen’le yetinmiyor.'],
  [['leh'],1550,'Kopernik 1543’te Dünya’nın Güneş’in etrafında döndüğünü yazdı; Krakov üniversitesinde okumuştu.'],
  [['alm'],1550,'Nürnberg’de Peter Henlein’in cebe sığan saatleri zanaatın zirvesi sayılıyor.'],
  [['fra'],1550,'Kral I. François Paris’te Kraliyet Okutmanları’nı kurdu; Fransa bugün bilim ve edebiyatın merkezi.'],
  [['mos'],1564.5,'Moskova’da ilk basılı kitap 1564’te çıktı; İvan Fedorov Apostol’u bastı.'],
  [['saf'],1550,'Şiraz bahçelerinde Hâfız ve Sa’dî’nin şiirleri herkesin dilinde.'],
  [['kir'],1550,'Bahçesaray’ın medreseleri Kırım’ın âlimlerini yetiştirir; Zincirli Medrese çok ünlü.']],
 hediye:[
  [['osm'],1550,'Osmanlı sarayında elçiye kaftan giydirmek, bir hediyeyi karşılıksız bırakmamak töredir.'],
  [['ven'],1550,'Venedik elçileri Babıali’ye Murano camı ve kumaşlar götürmeyi âdet edindi.'],
  [['fra'],1550,'1536 itibarıyla Fransa ile Osmanlı arasındaki dostluk karşılıklı armağanlarla sürer.'],
  [['alm'],1550,'Nürnberg ustalarının saatleri saraylar arasında en makbul armağandır.'],
  [['mos'],1550,'Moskova Çarlığı’na gelen elçilere zengin samur kürkleri hediye edilir.'],
  [['saf'],1550,'Safevi şahına halı ve ipek armağan etmek, kapıları açmanın en eski yoludur.']],
 ticaret:[
  [null,1550,'Portekizliler 1498’den beri Ümit Burnu’nu dolaşıyor; Venedik’in baharat tekeli eskisi gibi değil.'],
  [null,1550,'Fugger ailesi Augsburg’dan imparatorlara kredi verir; Habsburgların kesesi onların elinde.'],
  [null,1550,'Amerika’dan gelen gümüş 1545’ten beri Avrupa fiyatlarını yükseltiyor; akçe ile ödemek artık eskisi kadar kolay değil.'],
  [null,1550,'Bursa’da Koza Han ipek tüccarlarının buluşma yeridir; İran ipeği oradan Avrupa’ya gider.'],
  [null,1494,'Moskova Çarı 1494’te Novgorod’daki Hansa kontoruna el koydu; Baltık ticareti yeniden şekilleniyor.'],
  [null,1550,'Antwerp’in borsası Avrupa’nın en önemli ticaret merkezi; mallar oradan her yere dağılıyor.'],
  [null,1554,'İstanbul’un ilk kahvehaneleri 1554’te açıldı; kahve fincanları artık sohbetlerin parçası.'],
  [null,1555,'Elçi Busbecq’in Osmanlı’dan Viyana’ya gönderdiği lale soğanları Avrupa’da modaya dönüştü.'],
  [null,1582,'Sibirya kürkleri Yermak’ın seferinden sonra Moskova’ya daha çok akıyor.']]};
const SEHIRF={
 istanbul:[[1550,'Süleymaniye’nin temelleri 1550’de atıldı; Sinan her gün şantiyeyi dolaşıyor.'],[1557.8,'Süleymaniye açıldı; kubbesi Ayasofya ile yarışıyor.']],
 edirne:[[1550,'Edirne’nin Kırkpınar yağlı güreşleri 1346’dan beri sürüyor; ödülü gümüş kemerdir.'],[1568,'Selimiye’nin temeli atıldı; Sinan kubbeyi Ayasofya’dan da büyük yapmak istiyor.']],
 selanik:[[1550,'Selanik 1492’den sonra İspanya’dan gelen Sefarad Yahudileriyle doldu; dokuma ve matbaa işleri orada büyüyor.']],
 belgrad:[[1550,'Belgrad Kalesi 1521’de Kanuni tarafından alındı; Tuna ve Sava’nın kavşağında bir sınır kapısı.']],
 bursa:[[1550,'Bursa Ulu Camii yirmi kubbesiyle Yıldırım Bayezid’in yadigârı; şehrin ipek çarşısı çok ünlü.']],
 izmir:[[1550,'İzmir körfezi Ege’nin ihracat kapısıdır; üzüm ve incir buradan Avrupa’ya gider.']],
 ankara:[[1550,'Ankara tiftik keçisiyle ünlü; Angora yünü Avrupa’da çok aranır.']],
 konya:[[1550,'Konya’da Mevlânâ Dergâhı’nın yeşil kubbesi Anadolu’nun gönlüdür; Selçuklu başkenti yüzyıllarca burada kaldı.']],
 halep:[[1550,'Halep’in Hanlar Çarşısı kervan yollarının merkezidir; defne sabunu Avrupa’ya kadar gider.']],
 amasya:[[1550,'Amasya, Osmanlı şehzadelerinin sancak şehridir; Yalıboyu evleri Yeşilırmak’a bakar.']],
 budin:[[1550,'Budin 1541’de Osmanlı sancağı oldu; hamamları ve Gül Baba Türbesi Tuna’da Türk izi bıraktı.']],
 venedik:[[1550,'Venedik Arsenali’nde binlerce usta çalışır; Rialto Köprüsü’nde dünyanın ticaretini konuşurlar.']],
 zara:[[1550,'Zara Venedik’in Dalmaçya’daki kalesidir; surları denizden gelen her şeyi izler.']],
 kandiye:[[1550,'Kandiye’de Venedik surları Girit’i savunuyor; şarap ve zeytinyağı buradan Venedik’e gider.']],
 viyana:[[1550,'Viyana 1529 kuşatmasından sonra surlarını yeniden yaptı; Stephansdom çanları Osmanlı’yı hâlâ anımsatıyor.']],
 prag:[[1550,'Prag’ın taş köprüsü ve astronomik saati 1410’dan beri çalışıyor; şehir bira ve cam yapımıyla ünlü.']],
 nurnberg:[[1550,'Nürnberg’de Dürer’in evi hâlâ ziyaret ediliyor; şehrin saat ve zırh ustaları çok ünlü.']],
 moskova:[[1550,'Kremlin’in kırmızı tuğla surları İtalyan mimarlarca yapıldı; Moskova artık Üçüncü Roma’yı iddia ediyor.']],
 novgorod:[[1550,'Novgorod’un halk meclisi veçe bir zamanlar Çar’a bile direnirdi; şehir kürk ticaretinin merkezi.']],
 smolensk:[[1550,'Smolensk Dinyeper’in kıyısında; Litvanya ve Moskova arasında el değiştiren sınır kalesi.']],
 krakow:[[1550,'Krakov’da Wawel Sarayı ve Mariacki Kilisesi’nin iki kulesi şehre damgasını vurmuş; Jagiello Üniversitesi 1364’te kuruldu.']],
 varsova:[[1550,'Varşova Sejm toplantılarının yapıldığı şehir; Kral burada soyluların onayını alır.']],
 lviv:[[1550,'Lviv’de Ermeni, Yahudi ve Rus tüccarlar yan yana yaşar; Lehistan’la doğu arasında köprüdür.']],
 bahcesaray:[[1550,'Bahçesaray’daki Han Sarayı 1532’de Sahib Giray döneminde yapıldı; çeşmeleri ve bahçeleriyle ünlü.']],
 orkapi:[[1550,'Or Kalesi Kırım’ın kapısı; bozkırdan gelenler önce burada durur.']],
 tebriz:[[1550,'Tebriz’in Mavi Cami’si (1465) çinileriyle meşhur; çarşısı dünyanın en büyük kapalı çarşılarındandır.']],
 kazvin:[[1555,'Kazvin 1555’te Safevi başkenti oldu; şah buraya saray bahçeleri yaptırıyor.']],
 isfahan:[[1550,'İsfahan Zayende Rud kıyısında halı ve ipek dokumalarıyla ünlüdür; şehir büyük bir uyanış bekliyor.']],
 kahire:[[1550,'Kahire’nin El-Ezher’i bin yıllık bir ilim merkezi; Mısır 1517’den beri Osmanlı eyaleti.']],
 sam:[[1550,'Şam’daki Emevî Camii İslam dünyasının en eski ve görkemli camilerinden; Yavuz Sultan Selim 1517’de geldi.'],[1554.5,'Şam’da Sinan’ın Süleymaniye Külliyesi tamamlandı.']],
 kudus:[[1550,'Kudüs’ün surlarını 1537-41’de Kanuni yeniden yaptırdı; üç dinin kutsal şehri böylece korunuyor.']],
 bagdat:[[1550,'Bağdat 1534’te Kanuni tarafından alındı; Abdülkadir Geylânî’nin türbesi yeniden onarıldı.']],
 erzurum:[[1550,'Erzurum Osmanlı ile İran arasındaki kapı; kışı sert, kervanları çok.']],
 trabzon:[[1550,'Kanuni Sultan Süleyman Trabzon’da doğdu; Sümela Manastırı dağlarda hâlâ ayakta.']],
 sofya:[[1550,'Sofya Rumeli’nin ordu yolu üstündedir; kaplıcaları Roma’dan beri bilinir.']],
 kefe:[[1550,'Kefe Karadeniz’in en büyük esir ve buğday pazarı; Kırım akınlarının mallarını burada satarlar.']],
 roma:[[1550,'Roma’da Aziz Petrus’un kubbesini Michelangelo çiziyor; Sistina’nın tavanı hâlâ ziyaretçi çekiyor.']],
 floransa:[[1550,'Floransa’nın Duomo’su Brunelleschi’nin kubbesiyle ünlü; Medici’ler sanatçıları himaye ediyor.']],
 napoli:[[1550,'Napoli Kral Naibi’nin başkenti; Vezüv’ün gölgesinde genişleyen büyük bir liman.']],
 cenova:[[1550,'Cenova’nın San Giorgio Bankası devletin borcunu yönetir; şehir, bankacılığıyla Venedik’le yarışır.']],
 paris:[[1550,'Paris’te Louvre’u yeniden yapma işi 1546’da başladı; Notre-Dame çanları Sen kıyısında yankılanır.']],
 lyon:[[1550,'Lyon’da matbaalar ve ipek fuarları şehri Fransa’nın ikinci başkenti yaptı.']],
 marsilya:[[1550,'Marsilya Fransa’nın Akdeniz limanıdır; Osmanlı donanması 1543’te Toulon’da kışladı.']]};
const AC=['Sohbet birden tarihe döndü:','Konuşurken aklına gelmiş gibi ekledi:','Sesini alçaltıp anlattı:','Uzaklara bakarak ekledi:','Bir an durup anlattı:'];
function anekSec(k,topic){
 const c=k.sehir||S.sehir,y=Y(),kul=(CITY_EK[c]&&CITY_EK[c].kul)||'osm';const ok=a=>y>=a[1]||false;
 let pool=[],tag='';const G=S.anekGor=S.anekGor||{};
 const R=rulerOf(c);
 if(topic==='tanis'){const f=(SEHIRF[c]||[]).filter(a=>y>=a[0]);if(f.length){const sec=f[Math.floor(Math.random()*f.length)];return {t:sec[1],id:'s:'+c+':'+sec[0]};}}
 if(k.tur==='lord'&&R&&Math.random()<0.4){const g=R.gundem.filter(x=>y>=x[0]&&(x[1]==null||y<=x[1]));if(g.length){const sec=g[Math.floor(Math.random()*g.length)];return {t:sec[2],id:'r:'+R.id+':'+sec[2].slice(0,12)};}}
 const key=ANEK[topic]?topic:'aile';
 pool=ANEK[key].filter(a=>(!a[0]||a[0].includes(kul))&&y>=a[1]);
 if((k.tur==='tuccar'||k.tur==='han')&&Math.random()<0.6)pool=ANEK.ticaret.filter(a=>y>=a[1]);
 if(!pool.length)pool=ANEK[key].filter(a=>y>=a[1]);
 if(!pool.length)return null;
 let ad=pool.filter(a=>!G[a[2].slice(0,16)]);if(!ad.length){pool.forEach(a=>delete G[a[2].slice(0,16)]);ad=pool;}
 const sec=ad[Math.floor(Math.random()*ad.length)];G[sec[2].slice(0,16)]=1;return {t:sec[2],id:'a'};}
const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet,k0=sh&&S.kisiler.find(x=>x.id===sh.id);const r=_ss.apply(this,arguments);
 try{if(sec==='teklif'||!S.sohbet||!S.sohbet.sonuc||!k0)return r;const e=anekSec(k0,sec);if(!e)return r;
  const ek=' 📖 '+AC[Math.floor(Math.random()*AC.length)]+' '+e.t;S.sohbet.sonuc.m+=ek;if(S.son&&S.son.metin!=null)S.son.metin+=ek;}catch(x){if(window.console)console.error('t152s',x);}return r;};
/* yeni portreler (71-99) */
try{Object.assign(window.__IMG||{},{"huk-selim2": "71_ii_selim", "huk-murad3": "72_iii_murad", "huk-dona": "73_francesco_dona", "huk-trevisan": "74_marcantonio_trevisan", "huk-venier-f": "75_francesco_venier", "huk-priuli-l": "76_lorenzo_priuli", "huk-priuli-g": "77_girolamo_priuli", "huk-loredan": "78_pietro_loredan", "huk-mocenigo": "79_alvise_mocenigo", "huk-julius3": "80_papa_iii_julius", "huk-marcellus2": "81_papa_ii_marcellus", "huk-paul4": "82_papa_iv_paulus", "huk-pius4": "83_papa_iv_pius", "huk-pius5": "84_papa_v_pius", "huk-greg13": "85_papa_xiii_gregorius", "huk-francois2": "86_ii_francois", "huk-charles9": "87_ix_charles", "huk-henri3": "88_iii_henri", "huk-max2": "89_ii_maximilian", "huk-rudolf2": "90_ii_rudolf", "huk-ferdinand-t": "91_tirol_arsiduku_ii_ferdinand", "huk-feodor": "92_i_feodor", "huk-batory": "93_stephan_b_thory", "huk-sahib": "94_i_sahib_giray", "huk-ismail2": "95_ii_i_smail", "huk-hudabende": "96_muhammed_hudabende", "huk-francesco1": "97_i_francesco_de_medici", "huk-toledo": "98_don_pedro_de_toledo", "hurrem-sultan": "99_hurrem_sultan"});}catch(e){}
window.__t152={HUK,rulerOf,ANEK,SEHIRF,anekSec,huzurHTML,huzurIslem,varisKart};
})();
