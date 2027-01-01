/* ================= ADIM 151: TAM EKRAN HARİTA, AKICI YOLCULUK, PARMAKLA YAKINLAŞTIRMA ================= */
(function(){
if(typeof document==='undefined'||!document.head||window.__h151)return;
const st=document.createElement('style');
st.textContent=`
html.harTam,body.harTam{overflow:hidden!important;overscroll-behavior:none}
body.harTam #app>:not(#topbar):not(.win):not(#nav):not(.acilisov):not(#sure){display:none!important}
body.harTam #topbar{position:fixed!important;left:0;right:0;top:0;margin:0;z-index:25;background:linear-gradient(180deg,rgba(11,24,36,.92) 60%,rgba(11,24,36,0))!important;transition:opacity .15s}
body.harTam #app{padding:0!important;margin:0!important;max-width:none!important}
body.harTam .win.harwin{position:fixed;inset:0;margin:0;border:0;border-radius:0;z-index:5;background:#0b1824;overflow:visible}
body.harTam .harwin .harsar{position:absolute;inset:0}
body.harTam .harwin .harkap{position:absolute;inset:0;max-height:none;height:100%;display:flex;overflow:auto;background:#0b1824;overscroll-behavior:contain}
body.harTam .harwin .harkap svg{flex:none;margin:auto;transform-origin:0 0}
body.harTam .harhud{position:fixed;top:calc(env(safe-area-inset-top,0px) + 96px);right:8px;z-index:23}
body.harTam .harhud button{transition:opacity .15s}
body.harTam .harpill{position:fixed;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:23;transition:opacity .15s}
.harsheet{position:fixed;left:8px;right:8px;bottom:calc(66px + env(safe-area-inset-bottom,0px));z-index:22;background:var(--card);border:1px solid var(--line);border-radius:14px;max-height:50vh;overflow:auto;-webkit-overflow-scrolling:touch;box-shadow:0 -4px 18px rgba(0,0,0,.55);transition:transform .22s ease,opacity .15s;transform:translateY(calc(100% - 44px))}
body.harAcik .harsheet{transform:none}
.harhandle{position:sticky;top:0;z-index:2;background:var(--card);padding:8px 12px 6px;text-align:center;font-size:13px;color:var(--muted);min-height:30px}
.harhandle i{display:block;width:38px;height:4px;border-radius:3px;background:var(--line);margin:0 auto 5px}
body.harHareket #topbar,body.harHareket #nav,body.harHareket .harsheet,body.harHareket .harpill,body.harHareket .harhud button:not(#harFab){opacity:0!important;pointer-events:none!important}
.harhud #harFab{font-size:19px}
.harhud .harz{font-size:19px;font-weight:700}
`;
document.head.appendChild(st);
let ZMIN=1,ZMAX=9;function zmH(){try{ZMIN=Math.max(1,Math.round(innerHeight/(innerWidth*190/320)*100)/100+0.02);ZMAX=ZMIN*2.6;}catch(e){}return ZMIN;}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const vis=()=>!!document.querySelector('#app .harwin');
/* ---------- animasyonları durdur / sürdür ---------- */
function anim(dur){try{document.querySelectorAll('.harkap svg').forEach(s=>{try{dur?s.pauseAnimations():s.unpauseAnimations();}catch(e){}});}catch(e){}}
const gezi=()=>!!(S&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu);
let hTimer=null;
/* yeni WebGL haritada (#glm) kaydırma yoktur: çizim .harkap'ı yenileyince gelen 'scroll' olayı çubukları her dokunuşta 0,9 sn gizliyordu */
function hareket(){if(document.getElementById('glm'))return;const b=document.body;if(!b.classList.contains('harHareket')){b.classList.add('harHareket');anim(true);}
 clearTimeout(hTimer);hTimer=setTimeout(()=>{b.classList.remove('harHareket');if(!gezi())anim(false);},900);}
/* ---------- arayüz yapısı: harita + alttan kart ---------- */
const _d=dunyaHTML;
dunyaHTML=function(){try{const zm=zmH();if(!(UI.harZoom>=zm))UI.harZoom=zm;}catch(e){}let h=_d.apply(this,arguments);const iH=h.indexOf('<div class="harsar">');if(iH<0)return h;
 let cut=h.indexOf('<details class="lejant2">',iH);if(cut<0){const iZ=h.indexOf('</div><div class="seg harzoom">',iH);if(iZ<0)return h;cut=iZ+6;}
 const head=h.slice(0,iH),mapP=h.slice(iH,cut);let tail=h.slice(cut);const m=head.match(/<div class="loc">([\s\S]*?)<\/div>/);const loc=m?m[1]:'';
 const son=tail.lastIndexOf('</div>');if(son<0)return h;tail=tail.slice(0,son);
 const fab='<button id="harFab" data-a="harFab" title="Şehir ara">🔍</button>';
 const map2=mapP.replace('<div class="harhud">','<div class="harhud">'+fab);
 return `<div class="win harwin">${map2}<div class="harsheet" id="harSheet"><div class="harhandle" data-a="harSheet"><i></i>${loc}</div>${tail}</div></div>`;};
/* ---------- sınıf ve kart durumu ---------- */
function sheetAcik(){const a=S.aktif&&S.aktif.tur==='yol';const key=String(S.hedef||'')+'|'+String(S.hedefYer||'')+'|'+(a?1:0);
 if(UI._hk!==key){UI._hk=key;UI.harSheetMan=null;}
 if(UI.harSheetMan!=null)return UI.harSheetMan===1;if(a)return false;return !!(S.hedef||S.hedefYer||UI.erzakUyari);}
function uygula(){const var_=vis();const b=document.body,h=document.documentElement;h.classList.toggle('harTam',var_);b.classList.toggle('harTam',var_);
 if(!var_){b.classList.remove('harAcik','harHareket');return;}
 b.classList.toggle('harAcik',sheetAcik());if(gezi())anim(true);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{uygula();}catch(e){if(window.console)console.error('h151',e);}return r;};
/* ---------- tıklamalar ---------- */
function zoomA(z,fx,fy,mx,my){z=Math.round(cl(z,ZMIN,ZMAX)*100)/100;UI.harZoom=z;UI.harOto=false;render();
 try{const k=document.querySelector('.harkap'),sv=k&&k.querySelector('svg');if(!k||!sv)return;const r=sv.getBoundingClientRect();
  k.scrollLeft+=(r.left+fx*r.width)-mx;k.scrollTop+=(r.top+fy*r.height)-my;}catch(e){}}
window.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-a="harFab"],[data-a="harZ2"],[data-a="harSheet"]');if(!t||!vis())return;
 ev.stopImmediatePropagation();ev.preventDefault();const a=t.dataset.a;
 if(a==='harSheet'){UI.harSheetMan=sheetAcik()?0:1;document.body.classList.toggle('harAcik',sheetAcik());return;}
 if(a==='harFab'){UI.harSheetMan=1;document.body.classList.add('harAcik');setTimeout(()=>{const i=document.getElementById('harAra');if(i){try{i.scrollIntoView({block:'center'});}catch(e){}try{i.focus();}catch(e){}}},240);return;}
 if(a==='harZ2'){const k=document.querySelector('.harkap'),sv=k&&k.querySelector('svg');if(!k||!sv)return;const z=UI.harZoom||1,nz=cl(z*(+t.dataset.d>0?1.5:1/1.5),ZMIN,ZMAX);
  const kr=k.getBoundingClientRect(),r=sv.getBoundingClientRect(),mx=kr.left+kr.width/2,my=kr.top+kr.height/2;zoomA(nz,(mx-r.left)/r.width,(my-r.top)/r.height,mx,my);}},true);
/* ---------- kaydırma: yalnız arama düğmesi kalsın ---------- */
document.addEventListener('scroll',ev=>{const t=ev.target;if(!t||!t.classList||!t.classList.contains('harkap'))return;if(performance.now()-(window.__autoScroll||0)<160)return;hareket();},true);
const _kt=kameraTakip;kameraTakip=function(){window.__autoScroll=performance.now();return _kt.apply(this,arguments);};
/* ---------- iki parmakla yakınlaştırma: yalnız GPU dönüşümü, bırakınca bir kez çiz ---------- */
let PS=null;const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
const mid=e=>({x:(e.touches[0].clientX+e.touches[1].clientX)/2,y:(e.touches[0].clientY+e.touches[1].clientY)/2});
window.addEventListener('touchstart',e=>{try{if(e.touches.length!==2||document.getElementById('glm')||!vis()||(S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu))return;const k=e.target.closest&&e.target.closest('.harkap');if(!k)return;
 const sv=k.querySelector('svg');if(!sv)return;e.stopPropagation();const m=mid(e),r=sv.getBoundingClientRect();
 PS={k,sv,z0:UI.harZoom||1,d0:dist(e),m0:m,m:m,r0:r,ox:m.x-r.left,oy:m.y-r.top,s:1};sv.style.transformOrigin=PS.ox+'px '+PS.oy+'px';sv.style.willChange='transform';hareket();}catch(x){PS=null;}},{capture:true,passive:true});
window.addEventListener('touchmove',e=>{try{if(!PS)return;if(e.touches.length!==2)return;e.preventDefault();e.stopPropagation();
 const z=cl(PS.z0*dist(e)/PS.d0,ZMIN,ZMAX),s=z/PS.z0,m=mid(e);PS.s=s;PS.m=m;PS.sv.style.transform=`translate3d(${(m.x-PS.m0.x).toFixed(1)}px,${(m.y-PS.m0.y).toFixed(1)}px,0) scale(${s.toFixed(4)})`;hareket();}catch(x){}},{capture:true,passive:false});
function bitir(iptal){const p=PS;PS=null;if(!p)return;try{p.sv.style.transform='';p.sv.style.willChange='';p.sv.style.transformOrigin='';}catch(e){}
 if(iptal)return;const z=Math.round(cl(p.z0*p.s,ZMIN,ZMAX)*100)/100;if(Math.abs(z-p.z0)<0.02)return;
 zoomA(z,p.ox/p.r0.width,p.oy/p.r0.height,p.m.x,p.m.y);}
window.addEventListener('touchend',e=>{if(PS&&e.touches.length<2){e.stopPropagation();bitir(false);}},{capture:true,passive:true});
window.addEventListener('touchcancel',()=>{bitir(true);},{capture:true,passive:true});
/* ---------- akıcı yolculuk: işaret ve kamera her karede ---------- */
let T=null,D=null,raf=0,son=0;
function kare(t){raf=0;const a=S&&S.aktif;if(!a||a.tur!=='yol'||a.durdu||!T){D=null;return;}
 const m=document.getElementById('birlik');if(!m){D=null;return;}
 const dt=Math.min(100,t-(son||t));son=t;if(!D)D={x:T.x,y:T.y};const f=1-Math.exp(-dt/110);D.x+=(T.x-D.x)*f;D.y+=(T.y-D.y)*f;
 m.setAttribute('transform',`translate(${D.x.toFixed(2)} ${D.y.toFixed(2)})`);
 const g=document.getElementById('yolGecen');if(g){g.setAttribute('x2',D.x);g.setAttribute('y2',D.y);}const k2=document.getElementById('yolKalan');if(k2){k2.setAttribute('x1',D.x);k2.setAttribute('y1',D.y);}
 try{const k=document.querySelector('.harkap');if(k&&!PS&&!document.body.classList.contains('harHareket')&&(UI.harZoom||1)>1&&k.scrollWidth){
   window.__autoScroll=performance.now();const sv=k.querySelector('svg'),r=sv.getBoundingClientRect(),kr=k.getBoundingClientRect();
   const px=r.left+D.x/320*r.width,py=r.top+D.y/190*r.height,cx=kr.left+kr.width/2,cy=kr.top+kr.height/2;k.scrollLeft+=(px-cx)*0.18;k.scrollTop+=(py-cy)*0.18;}}catch(e){}
 raf=requestAnimationFrame(kare);}
birlikGuncelle=function(a){try{const P=yolXY(a);T={x:P.x,y:P.y};const m=document.getElementById('birlik');
  if(m&&a.deniz){m.setAttribute('class',denizde(P.x,P.y)?'gemide':'karada');}
  if(!raf){son=0;raf=requestAnimationFrame(kare);}}catch(e){}};
window.__h151={uygula,anim};
})();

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
function rulerOf(c){const L=HUK[c];if(!L)return null;const y=Y();for(let i=0;i<L.length;i++)if(y>=L[i].b&&y<L[i].s){/* şehir el değiştirdiyse eski hükümdar orada oturmaz */try{if(S&&S.sahip&&S.sahip[c]&&S.sahip[c]!==(L[i].k||CITY_EK[c].kul))return null;}catch(e){}return L[i];}return null;}
/* CITY_EK: lord ve unvan artık yıla göre gerçek hükümdarı döndürür */
const kurLord=()=>Object.keys(HUK).forEach(c=>{const E=CITY_EK[c];if(!E)return;
 ['lord','unvan'].forEach(f=>{const q=Object.getOwnPropertyDescriptor(E,f);if(q&&q.get)return;let base=E[f];Object.defineProperty(E,f,{get(){try{const R=rulerOf(c);if(R)return f==='lord'?R.ad:R.unvan;}catch(e){}return base;},set(v){base=v;},configurable:true,enumerable:true});});});
kurLord();try{window.DONEM.turet.push(kurLord);}catch(e){}/* dönem paketi CITY_EK'i baştan yazar */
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
  H.son[R.id+':gundem']=S.gun;L[c]=cl((L[c]||0)+3,-100,100);kazan('bilgi',4);
  S.son={metin:`${R.ad} divanda şunu anlattı: ${m}`,chg:fark(p).concat([['🤝 İlişki +3',true]])};}
 else if(k==='hediye'){const g=d.n;if(!MALLAR[g]||(S.stok[g]||0)<2||sonKaldi(R,'hediye',7))return;S.stok[g]-=2;const ih=Math.round(MALLAR[g].b*2*3);S.para+=ih;
  L[c]=cl((L[c]||0)+10,-100,100);itibarEkle(18+R.nam*4);H.son[R.id+':hediye']=S.gun;
  S.son={metin:`${R.ad} ${MALLAR[g].ad.toLocaleLowerCase('tr')} armağanını memnuniyetle kabul etti; karşılığında ${ih} akçelik bir ihsan verdirdi.`,chg:fark(p).concat([['🤝 İlişki +10',true]])};}
 else if(k==='ferman'){if(sonKaldi(R,'ferman',30)||(L[c]||0)<30)return;const ih=120*Math.max(1,R.nam);S.para+=ih;itibarEkle(30+R.nam*10);L[c]=cl((L[c]||0)+5,-100,100);H.son[R.id+':ferman']=S.gun;
  S.son={metin:`${R.ad} seni himayesine aldığını duyurdu; ${ih} akçelik bir ihsan ve resmî bir yazı verdi. Adın artık saray çevrelerinde anılıyor.`,chg:fark(p).concat([['🤝 İlişki +5',true]])};gunlukYaz(`${R.ad} seni himayesine aldı (${CITIES[c].ad}).`);}
 kaydet();render();}
PANEL_EK.push({k:'lord',yer:'son',f:()=>{if(!rulerOf(S.sehir))return '';const sk=UI.sarSek||'huzur';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun);return (sk==='huzur'&&gir)?huzurHTML(S.sehir):'';}});
const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='h152'){huzurIslem(b.dataset);return true;}return _k.apply(this,arguments);};

/* varış kartı: şehrin sahibi kim */
const _r=render;render=function(){try{varisKart();}catch(e){if(window.console)console.error('t152v',e);}return _r.apply(this,arguments);};
function varisKart(){if(S.ekran!=='oyun'||S.gun<1||S.hikayeKart||S.aktif||S.sohbet||S.tanis||S.panel)return;
 if(typeof sakinMi==='function'&&!sakinMi())return;
 try{const Z=S.zincir;if(Z&&window.__z149&&Z.adim<window.__z149.ZINCIR.length)return;}catch(e){}
 const c=S.sehir,R=rulerOf(c);if(!R||sahipOf(c)==='oyuncu')return;const H=HY();const kz=c+':'+R.id;if(H.gor[kz])return;H.gor[kz]=S.gun;
 const yil=Math.floor(Y());
 S.hikayeKart={tanit:1,ikon:'👑',baslik:`${CITIES[c].ad}: ${R.unvan} ${R.ad}`,maddeler:[esc(R.bio),`Lordun salonunda onunla konuşabilirsin. Namın “${NAM[R.nam].ad}” değilse kapıdaki kâtip sana bir iş verir, bitirince kapı açılır.`,'Sohbet, siyaset, hizmet ve himaye hepsi aynı konuşmanın içinde.'],dugme:'Anladım'};}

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
 try{if(sec!=='tanis'||!S.sohbet||!S.sohbet.sonuc||!k0)return r;const e=anekSec(k0,sec);if(!e)return r;
  const ek=' 📖 '+AC[Math.floor(Math.random()*AC.length)]+' '+e.t;S.sohbet.sonuc.m+=ek;if(S.son&&S.son.metin!=null)S.son.metin+=ek;}catch(x){if(window.console)console.error('t152s',x);}return r;};
/* yeni portreler (71-99) */
try{Object.assign(window.__IMG||{},{"huk-selim2": "71_ii_selim", "huk-murad3": "72_iii_murad", "huk-dona": "73_francesco_dona", "huk-trevisan": "74_marcantonio_trevisan", "huk-venier-f": "75_francesco_venier", "huk-priuli-l": "76_lorenzo_priuli", "huk-priuli-g": "77_girolamo_priuli", "huk-loredan": "78_pietro_loredan", "huk-mocenigo": "79_alvise_mocenigo", "huk-julius3": "80_papa_iii_julius", "huk-marcellus2": "81_papa_ii_marcellus", "huk-paul4": "82_papa_iv_paulus", "huk-pius4": "83_papa_iv_pius", "huk-pius5": "84_papa_v_pius", "huk-greg13": "85_papa_xiii_gregorius", "huk-francois2": "86_ii_francois", "huk-charles9": "87_ix_charles", "huk-henri3": "88_iii_henri", "huk-max2": "89_ii_maximilian", "huk-rudolf2": "90_ii_rudolf", "huk-ferdinand-t": "91_tirol_arsiduku_ii_ferdinand", "huk-feodor": "92_i_feodor", "huk-batory": "93_stephan_b_thory", "huk-sahib": "94_i_sahib_giray", "huk-ismail2": "95_ii_i_smail", "huk-hudabende": "96_muhammed_hudabende", "huk-francesco1": "97_i_francesco_de_medici", "huk-toledo": "98_don_pedro_de_toledo", "hurrem-sultan": "99_hurrem_sultan"});}catch(e){}
window.__t152={HUK,rulerOf,ANEK,SEHIRF,anekSec,huzurHTML,huzurIslem,varisKart};
})();

/* ================= ADIM 152b: SARAY HANIMLARI — GİZLİ İKNA (şans, beceri, kritik başarı) ================= */
(function(){
if(window.__y152)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const H=s=>{s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;};
const KUL=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const ROL={osm:['Haseki','Kadın efendi','İkbal','Gözde','Cariye'],saf:['Başhanım','Hanım','Gözde','Cariye','Nedime'],kir:['Baş hatun','Hatun','Hatun','Cariye','Cariye'],
 ven:['Doj’un eşi','Soylu hanım','Hanım','Nedime','Nedime'],alm:['Kontes','Soylu hanım','Hanım','Nedime','Nedime'],fra:['Kraliçe','Saray hanımı','Saray hanımı','Nedime','Nedime'],
 mos:['Çariçe','Boyar hanımı','Hanım','Nedime','Nedime'],leh:['Kraliçe','Saray hanımı','Hanım','Nedime','Nedime'],ita:['Düşes','Soylu hanım','Hanım','Nedime','Nedime']};
const cok=k=>k==='osm'||k==='saf'||k==='kir';
function sahibi(c){try{const E=CITY_EK[c];if(!E)return null;if(/Papa|Kardinal|Belediye reisi/.test(E.unvan||''))return null;return E.lord;}catch(e){return null;}}
/* Lordun hanımları: şehir + hükümdar (veya lord) adına göre sabit */
const ONB={};
const HUR={id:'hurrem',ad:'Hürrem Sultan',rol:'Haseki Sultan',sad:101,ozel:'hurrem'};
function esler(c){const L=esler0(c);try{if(c==='istanbul'&&L.length&&/Kanuni/.test(sahibi(c)||'')&&yilNow()<1558.3){const o=L.slice();o[0]=HUR;return o;}const a=ADLA&&ADLA(c);if(a&&L.length&&L[0].ad!==a){const o=L.slice();o[0]=Object.assign({},o[0],{ad:a});return o;}}catch(e){}return L;}let ADLA=null;
function esler0(c){const lord=sahibi(c);if(!lord)return [];const key=c+'|'+lord;if(ONB[key])return ONB[key];
 const kul=KUL(c),mix=ROL[kul]||ROL.ita,n=cok(kul)?3+H(key+'n')%3:2+H(key+'n')%2;const L=(ADLAR&&ADLAR.k&&(ADLAR.k[kul]||ADLAR.k.osm))||['Ayşe','Fatma','Zeynep','Hatice','Safiye'];const out=[];
 for(let i=0;i<n;i++){const ad=L[H(key+'a'+i)%L.length];const sad=i===0?80+H(key+'s0')%21:10+H(key+'s'+i)%81;out.push({id:key+'#'+i,i,ad,rol:mix[Math.min(i,mix.length-1)],sad});}
 // aynı isim tekrarlanmasın
 const g={};out.forEach((e,i)=>{if(g[e.ad]){e.ad=L[(H(key+'b'+i)+i+1)%L.length];}g[e.ad]=1;});
 return ONB[key]=out;}
const YS=()=>{S.yasak152=S.yasak152||{son:{},yasak:{},dost:{},deneme:0};return S.yasak152;};
const KISA={sir:{ad:'Şiir ve iltifat',i:'🌹',get mod(){return 8*(window.__bcV?window.__bcV('Şiir ustası'):0);},risk:0,krit:0,not:'Söz ustalığına dayanır.'},hediye:{ad:'Gizli armağan (hediye)',i:'🎁',mod:9,risk:2,krit:2,not:'Elinde bir hediye olmalı; harcanır.'},gece:{ad:'Gece buluşma ayarla',i:'🌙',mod:15,risk:12,krit:4,not:'Çok daha tehlikeli.'}};
const sirBonus=p=>{const x=(window.__eser133||[]).find(z=>z.id===p);if(!x)return -6;return (x.tur==='ask'?8:4)+(x.q||1)*3;};
function sansHesap(e,kt,p){if(e.ozel)return {bas:0,kri:0,fel:0};const hit=(S.beceri&&S.beceri.hitabet)||0,iz=(S.beceri&&S.beceri.izsurme)||0;const T=KISA[kt];const ys=YS();const dost=ys.dost[e.id]?1:0;
 const bec=Math.min(35,hit/6+iz/20);
 const baz=40-0.34*e.sad;
 const bas=cl(Math.round(baz+bec+T.mod+dost*12+(kt==='sir'?sirBonus(p):0)),3,88);
 const kri=cl(Math.round(1.5+hit/22-e.sad/30+T.krit+dost*4+(kt==='sir'&&p&&sirBonus(p)>0?3:0)),1,32);
 const fel=cl(Math.round((3+e.sad/9+T.risk-hit/70-dost*6)*(window.__bcM?window.__bcM('yasak'):1)),1,35);
 return {bas,kri:Math.min(kri,bas),fel};}
const baglilik=s=>s>100?'Sarayın kalbi · ulaşılmaz':s>=85?'Lorda çok sadık':s>=60?'Sadık':s>=35?'Mesafeli':'Küskün';
const hediyeVar=()=>Object.keys(MALLAR).some(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);
function kalan(e){const g=YS().son[e.id];return g==null?0:Math.max(0,3-(S.gun-g));}
/* saray hanımları: önce Saygın olmalı ve lordun güvenini (ilişki 40) kazanmalısın */
const hanimAcik=c=>nam()>=2&&((S.lordIliski||{})[c]||0)>=40;
function girisHTML(c){if(S.cins==='kadin'||!sahibi(c)||!hanimAcik(c))return '';const L=esler(c);if(!L.length)return '';const ys=YS();const kap=ys.yasak[c]&&ys.yasak[c]>S.gun;
 return `<div class="sec"><h4>🌙 Saray hanımları (gizli)</h4></div><p class="note">${ekTR(esc(sahibi(c)),'in')} sarayında ${L.length} hanım var. Her birinin lorda bağlılığı farklı; sadık olanı ikna etmek çok zor, küskün olanı daha kolay. Yakalanırsan bedeli ağırdır.</p><div class="chips"><button class="chip" data-a="krl" data-t="y152" data-k="ac" ${S.aktif||kap?'disabled':''}>🌙 Gizli görüşme ayarla<small>${kap?'Saraya girişin '+(ys.yasak[c]-S.gun)+' gün yasak':'Şans ve becerine bağlı; kritik başarı mümkün'}</small></button></div>`;}
function yasakHTML(){const U=UI.yasak,c=U.c,L=esler(c),ys=YS();const kul=KUL(c);if(U.i!=null&&!L[U.i]){U.i=null;U.sonuc=null;}/* 161: liste değiştiyse eski seçim boşa düşmesin */
 let h=`<div class="win"><h3>🌙 Saray hanımları · ${esc(CITIES[c].ad)}</h3><div class="tx"><p class="muted">${ekTR(esc(sahibi(c)),'in')} sarayında hanımlara gizlice yaklaşmak büyük risktir. Şansın; hitabetin ve izsürme becerinle artar, hanımın lorda bağlılığıyla azalır.</p></div>`;
 if(U.sonuc){const r=U.sonuc,e=L[U.i];h+=diyalogHTML(portre({tip:e.ozel?'dul':'kiz',kul,seed:e.ozel?'hurrem-sultan':e.id,ruh:r.t==='kritik'||r.t==='basari'?'mutlu':r.t==='fel'?'kizgin':'notr',konusuyor:true}),e.ad,e.rol,r.m,'o');
  h+=`${sonHTML?sonHTML():''}<div class="chips"><button class="chip" data-a="krl" data-t="y152" data-k="geri">↩ Hanımlara dön</button><button class="chip exit" data-a="krl" data-t="y152" data-k="kapat">🚪 Salona dön</button></div></div>`;return h;}
 if(U.i==null){h+='<div class="chips">'+L.map((e,i)=>{const kl=kalan(e);return `<button class="chip" data-a="krl" data-t="y152" data-k="sec" data-n="${i}" ${kl?'disabled':''}>${i===0?'👑':'🌙'} ${esc(e.ad)} · ${esc(e.rol)}<small>${baglilik(e.sad)}${ys.dost[e.id]?' · gizli dostun':''}${kl?' · '+kl+' gün sonra':''}</small></button>`;}).join('')+`<button class="chip exit" data-a="krl" data-t="y152" data-k="kapat">🚪 Vazgeç</button></div></div>`;return h;}
 const e=L[U.i];h+=diyalogHTML(portre({tip:e.ozel?'dul':'kiz',kul,seed:e.ozel?'hurrem-sultan':e.id,ruh:'notr'}),e.ad,e.rol,(e.ozel?'Haseki Sultan başını dik tutmuş, soğuk bir bakışla seni süzüyor. Ona yaklaşmak ne kadar akıllıca?':`${baglilik(e.sad)} biri gibi duruyor. Ona nasıl yaklaşacaksın?`),'o');
 const ESR=window.__eser133||[],bil=Object.keys(((S.oz133||{}).bil)||{}).filter(id=>ESR.some(x=>x.id===id));
 const dugme=(k,T,p,ad)=>{const s=sansHesap(e,k,p);return `<button class="chip" data-a="krl" data-t="y152" data-k="dene" data-n="${k}" data-p="${p||''}">${ad}<small>%${s.bas} başarı · %${s.kri} kritik · %${s.fel} yakalanma riski${T.not?' · '+T.not:''}</small></button>`;};
 h+='<div class="chips">';
 bil.forEach(id=>{const x=ESR.find(z=>z.id===id);h+=dugme('sir',{not:x.sair+(x.tur==='ask'?' · aşk şiiri, çok etkili':'')},id,'📜 '+esc(x.ad)+' oku');});
 h+=dugme('sir',{not:bil.length?'Şiirsiz iltifat daha zayıf.':'Şiir öğrenmedin (handaki ozanlardan öğren).'},'','🌹 İltifat et (şiirsiz)');
 if(hediyeVar())h+=dugme('hediye',KISA.hediye,'',KISA.hediye.i+' '+KISA.hediye.ad);
 h+=dugme('gece',KISA.gece,'',KISA.gece.i+' '+KISA.gece.ad);
 h+=`<button class="chip" data-a="krl" data-t="y152" data-k="geri">↩ Geri</button></div></div>`;
 return h;}
const HUR_SOZ=['Hürrem Sultan sözünü bitirmene izin vermedi. Soğuk bir bakışla seni süzdü: "Padişahımın sarayında böyle laflar edilmez. Çık dışarı." Muhafızlar kapıyı gösterdi.','Hürrem Sultan elini kaldırıp seni susturdu. "Ben Haseki Sultan\'ım. Padişahımın adını ağzına alırken bile dikkat et." Arkasını dönüp gitti.','Hürrem Sultan tek kelime etmeden nedimelerine işaret etti; seni sessizce kapıya kadar geçirdiler. Hiçbir söz, hiçbir armağan bu kapıyı açmaz.'];
function dene(kt,pid){const U=UI.yasak;if(!U||U.i==null)return;const c=U.c,L=esler(c),e=L[U.i];if(!e||!KISA[kt]||kalan(e))return;
 if(e.ozel==='hurrem'){const ys=YS(),p=snap();ys.son[e.id]=S.gun;kazan('hitabet',1);const m=HUR_SOZ[Math.floor(Math.random()*HUR_SOZ.length)];S.son={metin:m,chg:fark(p)};U.sonuc={t:'ret',m,roll:0};kaydet();render();return;}
 if(kt==='hediye'){const g=Object.keys(MALLAR).find(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);if(!g)return;S.stok[g]--;}
 const s=sansHesap(e,kt,pid),r=Math.floor(Math.random()*100),ys=YS(),p=snap();const lord=sahibi(c);const L2=S.lordIliski=S.lordIliski||{};let t,m;
 ys.son[e.id]=S.gun;ys.deneme++;kazan('hitabet',3);
 if(r<s.kri){t='kritik';const odul=150+e.sad*3;S.para+=odul;kazan('bilgi',8);ys.dost[e.id]=S.gun;
  m=`Kritik başarı! ${e.ad} bütün çekincelerini bıraktı; seni gizli bir dost olarak kabul etti. Kıymetli bir yüzük hediye etti (${odul} akçe değerinde) ve saraydaki sırları fısıldadı. Artık sana yardım edecek.`;}
 else if(r<s.bas){t='basari';const odul=50+e.sad;S.para+=odul;kazan('bilgi',3);
  m=`İkna ettin. ${e.ad} gizlice seni dinledi; vedalaşırken küçük bir armağan (${odul} akçe) bıraktı. Bu işin sonu iyi bitebilir; ama kimse bilmemeli.`;}
 else if(r>=100-s.fel){t='fel';const ceza=Math.min(S.para,100+e.sad*4),kayip=15+Math.round(e.sad/4);S.para-=ceza;L2[c]=cl((L2[c]||0)-kayip,-100,100);ys.yasak[c]=S.gun+30;
  m=`Yakalandın! ${e.ad} seni lorda ihbar etti; ${lord} öfkeyle seni saraydan kovdu. ${ceza} akçe ceza ödedin, lordla ilişkin −${kayip}, adın saray çevresinde lekelendi. Otuz gün saraya giremezsin.`;gunlukYaz(`${CITIES[c].ad} sarayında yakalandın; ceza ödedin.`);}
 else{t='ret';m=`${e.ad} nazikçe ama kesin biçimde reddetti. Bu sefer kimse bir şey öğrenmedi; ama tekrar denemek için birkaç gün beklemelisin.`;}
 const chg=fark(p);if(t==='fel'){}S.son={metin:m,chg};U.sonuc={t,m,roll:r};kaydet();render();}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(k==='lord'&&UI.yasak&&UI.yasak.c===S.sehir)return yasakHTML();}catch(e){if(window.console)console.error('y152',e);UI.yasak=null;}
 try{if(k==='lord'&&!UI.yasak){const sk=UI.sarSek||'huzur';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun);if(sk==='huzur'&&gir)h+=girisHTML(S.sehir);}}catch(e){if(window.console)console.error('y152g',e);}return h;}});
/* kendi penceresi: salonun içine ikinci pencere olarak girmez */
const _ph=panelHTML;panelHTML=function(){try{if(UI.yasak&&(S.panel!=='lord'||UI.yasak.c!==S.sehir))UI.yasak=null;if(UI.yasak)return yasakHTML();}catch(e){UI.yasak=null;}return _ph.apply(this,arguments);};
const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='y152'){const d=b.dataset;
  if(d.k==='ac'){if(!S.aktif&&sahibi(S.sehir))UI.yasak={c:S.sehir,i:null,sonuc:null};render();return true;}
  if(d.k==='sec'){if(UI.yasak){UI.yasak.i=+d.n;UI.yasak.sonuc=null;}render();return true;}
  if(d.k==='dene'){dene(d.n,d.p);return true;}
  if(d.k==='geri'){if(UI.yasak){UI.yasak.i=null;UI.yasak.sonuc=null;}render();return true;}
  if(d.k==='kapat'){UI.yasak=null;render();return true;}
  return true;}
 return _k.apply(this,arguments);};
window.__y152={adla:f=>{ADLA=f;},hanimAcik,esler,sansHesap,KISA,dene,yasakHTML};
})();

/* ================= ADIM 153: BLOK OKLARI BECERİYE BAĞLI (yeni başlayana nadiren, usta olunca sık) ================= */
(function(){
if(window.__ok153)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* Doğru tarafı gösteren ok/ipucu olasılığı: dövüş becerisi 0 → %10, 1000 → %90 */
function oran(){const b=(S.beceri&&S.beceri.dovus)||0;return cl(0.10+0.80*Math.min(1,b/1000)+.15*(window.__bcV?window.__bcV('Çelik bilek'):0),0.10,0.95);}
function ipucuVar(d){if(!d)return false;if(d.tip==='ogretici')return true;
 let s=0;const k='ok'+(d.ad||'')+'|'+(d.tur||0)+'|'+(d.hamle||'');for(let i=0;i<k.length;i++){s=(Math.imul(s,31)+k.charCodeAt(i))>>>0;}
 s=Math.imul(s^(s>>>15),2246822519)>>>0;s=(s^(s>>>13))>>>0;return (s%1000)/1000<oran();}
window.__ok153={oran,ipucuVar};
})();

/* Hükümdarlara özel selam (sel:[soğuk,sıcak]) ve konular (kon:[başlık, söz, gereken ilişki]) */
const HSOZ={
kanuni:{sel:["Dünyanın dört köşesinden arzuhal yağıyor. Söyle, seni neden dinleyeyim?","Gel, şair dostum. Divan yorar, senin sohbetin dinlendirir."],kon:[
["Muhibbî mahlasıyla yazdığım şiirler","Tahtta tek başına kalan adam, kalemle konuşur. Muhibbî adıyla yazdığım beyitleri kimse padişaha yazılmış sanmasın; içinde bir insanın yalnızlığı var.",0],
["Süleymaniye ve Sinan","Mimarbaşı Sinan’a dedim ki: dünyanın hiçbir hükümdarı Ayasofya’yı geçemedi. Taşın, kurşunun, hesabın hakkını ver. Kubbe yükselsin, İstanbul’un siluetine imzam olsun.",0],
["Kanun ve adalet","Bana Kanunî diyorlar. Çünkü bir köylünün hakkı, vezirin keyfinden önce gelir. Şeyhülislam Ebussuud’la fetvaları şeriata ve örfe uydurmak için yıllarca uğraştık.",20],
["Mohaç’tan Viyana önüne","Mohaç’ta Macar ordusu iki saatte dağıldı. Viyana önünden ise kış bastığı için döndük. Bir kaleyi almak kadar, ne zaman geri çekileceğini bilmek de seferdir.",40]]},
selim2:{sel:["Divan yoruyor… Çabuk söyle, ne istiyorsun?","Hoş geldin. Sofraya otur, sefer de bekler, sohbet de."],kon:[
["Sokollu Mehmed Paşa","Sokollu olmasa devlet bir hafta ayakta durmaz. Bana sorarsan ona ‘Baba’ diyorum; çünkü Kanunî’nin bıraktığı o büyük işi hâlâ o taşıyor.",0],
["Kıbrıs’ın fethi","Venedik’in elindeki Kıbrıs, Mısır’a giden hacı gemilerinin başına dert olmuştu. Lefkoşa ve Magosa düşünce adayı alıp Akdeniz’in ortasına Osmanlı bayrağını diktik.",0],
["İnebahtı’dan sonra donanma","İnebahtı’da yetmiş kadar gemimizi kaybettik, hepsi acı. Ama Kılıç Ali Paşa kışın sonunda yüzlerce yeni gemiyi sulara indirdi. Venedikliler anladı: bu devleti bir savaşla bitiremezsin.",20],
["Edirne’de kendi eserim","Selimiye’yi Sinan’a yaptırıyorum. Kubbesi Ayasofya’dan geniş olsun diye. Benim adım kılıçla değil, taşla da kalsın.",40]]},
murad3:{sel:["Saray sessizdir ama kulaklar açıktır. Konuş.","Kitaplarla dolu bir sarayda seni ağırlamak bir zevk."],kon:[
["Takıyüddin’in rasathanesi","İstanbul’da gökyüzünü ölçmek için rasathane kurdurdum. Takıyüddin Efendi’nin aletleri Avrupa’dakilerden aşağı değil. Yıldızlar bize de bakıyor.",0],
["Kraliçe Elizabeth’in mektupları","İngiltere Kraliçesi’yle yazışıyoruz. Onların kumaşına, kalayına ve kurşununa ihtiyacımız var. Karşılığında ticaret imtiyazı verdim; İspanya’ya karşı bir dostu elden bırakmam.",0],
["Safevi seferi ve Kafkasya","Doğuda uzun bir savaş açtık. Şirvan ve Tebriz alındı ama yollar zor, askerin maaşı geç. Bir ülkeyi fethetmek kolay, besleyip elde tutmak başka iştir.",20],
["Akçe ve maaş meselesi","Gümüş akıyor, akçe ayarı düşüyor. Yeniçeri eski maaşı ister; hazine yeni sikkeyle ödemeye çalışır. Ne yapsam başka bir yerden dert çıkıyor.",40]]},
"mustafa-s":{sel:["Amasya’da kapım açık, ama sorun ciddi olsun.","Seni görmek sevindirdi. Bu şehirde dost sayısı az."],kon:[
["Amasya’da şehzade olmak","Dedem Yavuz Trabzon’da, bu şehirde ise önceki şehzadeler yetişti. Amasya’da hem kılıç hem medrese öğretilir. Ben ikisinin de adamıyım.",0],
["Asker neden beni seviyor","Yeniçeriler beni babam gibi bir sultan olarak görüyor. Bu sevgi bana güç verir, ama İstanbul’da birilerinin uykusunu kaçırdığını da biliyorum.",0],
["Rüstem Paşa’nın gölgesi","Divanda birileri benim aleyhime konuşuyor. Rüstem Paşa ve Hürrem Sultan’ın oğulları için tahtı hazırladıkları söylentisi dolaşıyor. Ben sadece babama sadık kalmaya çalışıyorum.",20],
["Babamın çadırı","Seferde babamın karşısına tek başıma çıkmam söylendi. Güveniyorum ama içimde bir ağırlık var. Eğer bir gün beni çağırırlarsa gitmem gerekir; bu da evlatlığın bedeli.",40]]},
dona:{sel:["Serenissima’nın işi çoktur. Kısa tut.","Hoş geldin! Venedik dostlarını unutmaz."],kon:[
["Arsenal’in sırrı","Arsenal’de bir galeri günlerde monte edilir. İşçiler parçaları sırayla alıp birleştirir; seri üretimi biz icat ettik. Düşman bu hızı hayal bile edemez.",0],
["Onlar Konseyi","Bizde doj bile tek başına karar vermez. Onlar Konseyi gizlice dinler, yanlışı bulur. Bu sistem sayesinde Venedik bin yıldır tek bir diktatörle yüzleşmedi.",0],
["Osmanlı ile barış","Padişaha yıllık haraç ödüyoruz. Bazıları utanç diyor; ben ticarettir diyorum. Barış, Doğu pazarlarını açık tutar. Savaş ise sadece zararı büyütür.",20],
["Murano camı","Cam ustalarını adaya sürdük ki yangın çıkmasın ve sırlarını başka ülkeye götürmesinler. Ayna ve billur, Venedik’in sessiz altın madenidir.",40]]},
trevisan:{sel:["Yaşlıyım ve yorgunum. Ne istiyorsun?","Dualarımda seni de anarım, genç dostum."],kon:[
["Doj seçimi","Doj, otuz bir kişilik kura ve oylamayla seçilir. Küçük topları, çocuk bir elçi çeker. Bu karmaşık düzen, entrikaya fırsat bırakmaz.",0],
["Rialto Köprüsü ve çarşı","Rialto’da bütün dünyanın tüccarı buluşur. Bir sözleşme meydanda imzalanır, bin altın kapıdan çıkar. Venedik’te güven, kâğıttan daha değerlidir.",0],
["Lagünün tuzu","Lagünde tuz üretiriz, tuz bize hem para hem kuvvet verir. Su bizi korur ama bakımını yapmazsan lağım gibi dolar. Su ve çamurla uğraşmak da bir yönetim sanatıdır.",20],
["Yaşlı dojun öğüdü","Çok kısa sürecek bir hükümdarlık. Ama bir şey öğrendim: hükümdar olmak istemek kolay, hükümdar gibi ölmek zordur. Hazırlıklı ol.",40]]},
"venier-f":{sel:["Konuşabilirsin, ama dojun vakti sınırlıdır.","Seni görmek güzel. Kâtipler dosya getirdi ama sen ondan değerlisin."],kon:[
["Veba ve karantina","Biz, gemileri adalarda bekleterek veba karantinasını icat ettik. Lazaretto’da kırk gün! Bir gemi bile bu kuralı çiğnemez.",0],
["Baharat yolunun değişmesi","Portekizliler Ümit Burnu’ndan baharat getirince Venedik’in payı azaldı. Yine de Levant yolu hâlâ canlı; Halep’ten, İskenderiye’den mal geliyor.",0],
["Venedik’in donanması","Donanmamız hâlâ Akdeniz’in en terbiyelisi. Ama Osmanlı, bir ay içinde yüz gemi çıkarabilir. Bizim işimiz tek tek denk gelmek değil, kazanmayı bilmektir.",20],
["Tiziano’nın portresi","Tiziano’ya portremi yaptırmak istedim. Ressam bir kez bakıp ruhumu çözdü. Bazı insanlar kılıç yerine fırçayla fetheder.",40]]},
"priuli-l":{sel:["Bir tüccar gibi konuşurum: vaktim para.","Hoş geldin. Zengin bir dostun da, sadık bir dostun da değeri bilinir."],kon:[
["Priuli bankası","Bizim ailenin dedesi bankacılıkla başladı. Kredi, gemiyi yürütür; gemi de krediyi. Bu zinciri doğru kurmayan Venedik’te batar.",0],
["Venedik dukası","Venedik dukası Akdeniz’de en güvenilir altın para. Kenarındaki ayar ve ağırlık kralların bile paralarından üstündür. Bu güveni asla bozmayız.",0],
["Levant tüccarının defteri","Halep’te kumaş alırız, İskenderiye’de biber. Tüccar defterine her satırı yazar. Soyluluk bile hesap tutmayı bilmek demektir.",20],
["Doj olmanın yükü","Doj olunca ticaret yapmak yasak. Gelirim azaldı, görevim büyüdü. Ama yüzyıllık ailemin adı sandığa yazıldı.",40]]},
"priuli-g":{sel:["Kısa konuş, kâtipler bekliyor.","Seni ağırlamak bir şeref. Biraz şarap?"],kon:[
["Kıbrıs’ta Venedik","Kıbrıs, bizim şeker ve şarap adamız. Osmanlı’nın gözü orada. Surları güçlendirmek pahalı ama kaybetmek çok daha pahalı olur.",0],
["Venedik’te karnaval","Karnavalda maskeler zengini yoksuldan ayırmaz. Kimliğini saklayanlar birbiriyle selamlaşır. Şehrin kuralı bir günlüğüne gevşer, sonra yine sıkılaşır.",0],
["Palladio’nun yapıları","Palladio’nun yeni kiliseleri kanalların kıyısında beyaz yelken gibi yükseliyor. Güzellik, Venedik’in iktidar dilidir.",20],
["Vatikan ile ihtilaf","Papalık bizim Protestanlara kulak vermemizi hoş görmez. Ama kitap basımı bizim işimiz; matbaaları kapatsak ticaretimiz de ışığını kaybeder.",40]]},
loredan:{sel:["Dojun saati kısıtlıdır. Konuş.","Kapım sana açık. Bu çatışma günlerinde dost azdır."],kon:[
["Arsenal’deki patlama","Arsenal’de barut deposu patladı; şehrin yarısı sarsıldı. Sabotaj dediler, kaza dediler. Benim bildiğim tek şey: hazırlıksız olmamamız gerekiyor.",0],
["Kıbrıs’ta gerilim","Osmanlı elçisi Kıbrıs’ı istiyor. Bir yanda ticaret, bir yanda şeref. Savaşa girersek Papa ve İspanya’dan ittifak istemek zorunda kalacağız.",0],
["Ticaret gemilerinin sigortası","Rialto’da gemi sigortası yapılır. Rüzgâr, korsan, fırtına… Hepsinin bir fiyatı var. Risk ölçmeyi bilen şehir, kaybı da paylaşır.",20],
["Yaşlı bir dojun vasiyeti","Şehir bir kişiden büyüktür. Ben gidince yerime başkası gelir. Ama Venedik kanalları kalır. Onun için vicdanla karar vermek gerekir.",40]]},
mocenigo:{sel:["Çok yoğun bir dönemdeyiz. Ne istiyorsun?","Hoş geldin. Bu savaştan sonra dostluğun kıymetini anlıyorum."],kon:[
["İnebahtı zaferi","Kutsal İttifak donanması Osmanlı’yı İnebahtı’da yendi. Sebastiano Venier’in gemileri öndeydi. Ama bu zafer meyve vermedi; Kıbrıs yine bizde değil.",0],
["Kıbrıs’ı kaybetmek","Magosa’nın düşüşü ve Bragadin’in acı ölümü hâlâ içimi yakar. Sonunda Osmanlı ile barış imzalayıp tazminat ödedik; çünkü ticaret savaştan yeğdir.",0],
["Veba yılları","Şehrimiz veba ile sarsıldı; ölenler arasında Tiziano da vardı. Kilise Redentore adıyla Palladio’ya yaptırılıyor. Venedik acısını mimariyle yazar.",20],
["Fransız kralının ziyareti","Fransa’nın yeni kralı Henri, Polonya’dan dönerken Venedik’e uğradı. Ona karnaval, kanal alayları ve gösterişli bir şölen verdik. Hangi şehir bir kralı bu kadar etkiler?",40]]},
julius3:{sel:["Kutsal Babanın huzurunda ne dilersin?","Oğlum, sana kapı hep açık. Yanıma otur."],kon:[
["Trento Konsili’nin yeniden toplanması","Konsil’i yeniden topladım. Din adamlarının ahlakını düzeltmek, Protestanlarla konuşmak için şart. Ama Fransa ve imparator bile birbirine anlaşamıyor.",0],
["Villa Giulia","Roma dışında bahçeli bir köşk yaptırdım. Vignola ve Vasari çalışıyor. Papa da insandır, huzur ister.",0],
["Cizvitlerin onayı","Cizvit tarikatını resmen onayladım. İgnatius ve arkadaşları dünya çapında okullar kuracak. Kilisenin geleceği eğitimde.",20],
["Müzik ve Palestrina","Palestrina’yı sistine korosuna aldım. Kutsal müziğin sözü anlaşılsın, ruh dinlensin istiyorum. Kilise sesle de vaaz verir.",40]]},
marcellus2:{sel:["Sade bir papayım. Vaktim az, söyle.","Hoş geldin. Zamanın değerini bilen biri gibisin."],kon:[
["Sade tören","Tahta çıkarken büyük bir tören istemedim. Fakirlere verilecek yemekle yetinelim dedim. Tahtın ihtişamı ruhu doyurmaz.",0],
["Akraba kayırmaya karşı","Kardeşlerimi ve yeğenlerimi Roma’ya çağırmayacağım. Kilise makamları aile malı değildir. Bu karar bazılarını rahatsız eder ama doğru olan bu.",0],
["Palestrina’nın ayini","Kutsal Hafta’da müziğin sade ve anlaşılır olması gerektiğini söyledim. Palestrina bana bir ayin yazacak. Sesin ağırlığı, sözün önüne geçmemeli.",20],
["Kısa ömürlü bir görev","Yorgun düştüm; doktorlar dinlenmemi söylüyor. Ama Papalığın yükü başka. Tanrı ömür verirse reform işlerini yarım bırakmam.",40]]},
paul4:{sel:["Neden buradasın? Günahın var mı?","İçtenliğin hoşuma gitti. Ama dikkat et, Engizisyon her yerde."],kon:[
["Yasaklı Kitaplar Endeksi","Zararlı kitaplar listesini hazırlattım. Basımcılar ve kitapçılar bunu bilmeli. Fikir, ateşten daha çabuk yayılır; onu da kontrol etmek gerekir.",0],
["Roma’da gettonun kurulması","Yahudilerin ayrı bir mahallede yaşaması kararını verdim. Gece kapılar kapanacak, sarı şapka takılacak. Bu sert tedbir tarih önünde tartışılacak, biliyorum.",0],
["İspanya ile savaş","Alba Dükü ordusuyla üzerimize geliyor. Fransa’dan yardım isterim. Papa yalnızca dua etmez; gerekirse kılıcı da korur.",20],
["Carafa yeğenleri","Yeğenlerimi güvenip yüksek makamlara getirdim. Sonradan yolsuzluk iddiaları çıktı. Bir hata yaptığımı kabul ettim, onları sürgüne yolladım.",40]]},
pius4:{sel:["Trento’nun yorgunluğu üzerimde, ne diyeceksin?","Hoş geldin. Sohbetin ferahlatıyor."],kon:[
["Trento’nun kapanışı","Konsil’i bitirdik. Ayin, eğitim ve ahlak kuralları netleşti. Piskoposlar artık yerlerinde oturacak, vaazlar bilinçli olacak.",0],
["Borromeo yeğenim","Yeğenim Carlo Borromeo, çok disiplinli. Ona önemli görevler verdim; yoksulların dostu ve çalışkan. Ailemi kayırırken liyakate de bakıyorum.",0],
["Michelangelo ve Porta Pia","Michelangelo, yaşlı olsa da Porta Pia’yı tasarladı. Roma’ya yeni bir kapı açtık. Bir sanatçıyı kırmak, bir şehri yarım bırakmaktır.",20],
["Milano’dan Roma’ya","Milano’da doğdum, Medici adını taşırım ama Floransalı Medici’lerle akraba değilim. Bu yüzden soyadım beni sık sık karıştırır.",40]]},
pius5:{sel:["Oruç ve dua günlerindeyim. Ne istiyorsun?","Kardeşim, kalbin temiz görünüyor. Sana güveniyorum."],kon:[
["Kutsal İttifak","İspanya, Venedik ve Papalık birleşti. Haçlı ruhu yeniden canlandı. Amaç Akdeniz’i Osmanlı’dan kurtarmak; bunu din için yapıyoruz.",0],
["Kraliça Elizabeth’in aforozu","İngiltere Kraliçesi’ni aforoz ettim. Bu karar bazı hükümdarları ürküttü. Ama kutsal vazifede korku olmaz.",0],
["Roma Katekizmi ve Ayin","Katekizm yayımlandı, ayin metni tek biçime geldi. Kilise her yerde aynı şekilde dua etmeli. Düzen, inancı korur.",20],
["Papa olan keşiş","Papa olduktan sonra da keşiş kıyafetimi çıkarmadım. Sabahları yürürüm, yoksulları ziyaret ederim. Taht ihtişam için değil, hizmet için.",40]]},
greg13:{sel:["Bu saatte beni görmek istiyorsan önemli olmalı.","Seni görmek güzel. Roma’nın kapıları hep açık."],kon:[
["Takvim reformu","Eski Jülyen takvimi on gün geri kalmıştı. Yeni takvimde on gün atlayacağız. Matematikçiler Clavius ve Lilius sayesinde yıl artık güneşle uyumlu.",0],
["Collegio Romano","Cizvitlerin okuluna büyük destek verdim. Gençler Roma’da felsefe, matematik, astronomi okuyor. Kilisenin geleceği öğrenmeye bağlı.",0],
["Doğu’dan gelen elçiler","Japon prensleri uzun yolculukla Roma’ya geliyor. Avrupa ve Asya birbirini tanıyacak. Bu da misyonerliğin başarısı.",20],
["Rusya ve Polonya diplomasisi","Çar İvan ile Polonya arasında arabuluculuk yapmaya çalışıyorum. Antonio Possevino’yu gönderdim. Barış, dinden önce bir insanlık borcudur.",40]]},
henri2:{sel:["Kral meşgul. Kısa ve net konuş.","Seni görmek güzel. Diane da sana selam söyler."],kon:[
["Türkiye ile ittifak","Padişahla yaptığımız dostluk Habsburg’a karşı çok işe yarıyor. Barbaros ve Turgut Reis’in donanması Akdeniz’de bize yardım etti. Bazıları buna ayıp diyor, ben akıl diyorum.",0],
["Diane de Poitiers","Diane benim en yakın danışmanım. Sarayın tüm entrikalarını bilir. Kraliçe Catherine buna sinirli ama durum bu.",0],
["Calais’nin geri alınması","İngilizlerin 200 yıllık Calais kalesini aldık. Guise Dükü’nün başarısı kraliyetin onurunu yükseltti. Bu zaferin sevinci uzun sürdü.",20],
["Mızrak turnuvaları","Turnuvaları çok severim. Zırh, at, mızrak… Kral olarak kendimi gösteririm. Umarım bir gün bu zevk başıma dert açmaz.",40]]},
francois2:{sel:["Henüz gencim, danışmanlarım konuşur.","Seni sevdim. Bu sarayda dost bulmak zor."],kon:[
["Guise dayılarım","Kraliçe Mary’nin amcaları, Guise Dükü ve Kardinal Lorraine, devleti yönetiyor. Ben çok gencim, onlara güveniyorum. Ama bazıları bu durumdan nefret ediyor.",0],
["Mary Stuart ile evlilik","Mary Stuart bana çok yakın. İskoç Kraliçesi, Fransa Kraliçesi oldu. İngiltere tahtına da hak iddia edebiliriz.",0],
["Amboise suikast girişimi","Bir grup asil, beni Guise’lerden ‘kurtarmak’ için kaçırmaya kalktı. Amboise Kalesi’nde bastırıldı. Protestanlarla ilişkiler gerginleşti.",20],
["Sağlığım","Kulağım çok ağrıyor. Doktorlar bir şey yapamıyor. Ne olacak bilmiyorum.",40]]},
charles9:{sel:["Kral hem genç, hem yorgun. Söyle.","Hoş geldin! Birlikte ava çıkar mıyız?"],kon:[
["Annem Catherine","Annem Catherine de Medici, bir yandan hanedanı, bir yandan barışı korumaya çalışıyor. Ona çok şey borçluyum.",0],
["Poissy Kolokyumu","Katolikler ve Huguenotlar teolojik tartışma yaptı. Başarılı olmadı ama diyalog denendi. Barış için ilk adımdı.",0],
["Amiral Coligny","Coligny’yi babam gibi görüyorum. Akıllı ve dürüst. Ama sarayda onu sevmeyenler çok.",20],
["Avcılık kitabım","Ava çok düşkünüm. Hatta avcılık üzerine kitap yazdım. Doğa, bu saray hayatından çok daha dürüst.",40]]},
henri3:{sel:["Kral sizi kabul eder, ama fazla zaman yok.","Zarafetin hoşuma gitti. Biraz müzik dinler misin?"],kon:[
["Polonya’dan dönüş","Polonya tahtını bırakıp geceyle kaçtım, çünkü ağabeyim ölmüştü ve Fransa beni bekliyordu. Dönüş yolunda Venedik’e uğradım; şehir bana unutulmaz bir kabul verdi.",0],
["Saint-Esprit Tarikatı","Saint-Esprit Şövalyeleri tarikatını kurdum. Soyluları sadakatle bağlamak için. Gösterişli törenlerden pişman değilim.",0],
["Katolik Birlik","Guise Dükü’nün Katolik Birliği tahtıma meydan okuyor. Kral hem Huguenot’lara, hem aşırı Katoliklere karşı denge kurmaya çalışıyor. Bu zor bir dans.",20],
["Saray akademisi","Sarayda şairleri, filozofları ve müzisyenleri toplayıp Akademi kurdum. Fikirlerin tartışılması, kılıç kadar önemlidir.",40]]},
ferdinand:{sel:["Habsburg’un çok işi var. Ne söyleyeceksen söyle.","Seni görmek güzel. Taşra sohbeti dinlemek isterim."],kon:[
["Viyana Kuşatması","1529’da Osmanlı ordusu Viyana’yı kuşattı. Yağmur ve soğuk onları durdurdu. Sonra surlarımızı güçlendirdik; bir daha o gün gelmesin.",0],
["Macaristan davası","Zápolya ile Macar tahtı için çatıştık. Osmanlı onu destekledi. Sonunda krallığı bölüştük; bu iş hâlâ çözülmedi.",0],
["Busbecq’in elçiliği","Elçim Busbecq, Amasya’da padişahla görüştü. İstanbul’dan lale soğanları ve ilginç bitkiler getirdi. Düşmanın bahçesi bile ilgi çekici.",20],
["Augsburg Barışı","Almanya’da prenslerin dinini seçme hakkını tanıdık. Bu kolay olmadı. Ama savaş yerine uzlaşma gerekiyordu.",40]]},
max2:{sel:["İmparator meşgul ama dinler.","Hoş geldin! Hayvanat bahçemi görmek ister misin?"],kon:[
["Süleyman filim","Kardeşimin Lizbon’dan getirdiği fil Süleyman, Viyana’yı gezdi. Halk onu görmek için sokaklara döküldü. Hayvanlar bile siyaset yapar.",0],
["Din özgürlüğü","Bence vicdan bir şeydir, kılıç başka. Protestanlara göz yumuyorum. Ama Roma bunu pek sevmiyor.",0],
["Arcimboldo’nun portreleri","Sarayımda İtalyan ressam Arcimboldo meyve ve sebzelerle portre yapıyor. İnsan yüzlerini bahçeye çeviriyor. Çok yaratıcı!",20],
["Edirne Barışı","Padişah ile sekiz yıllık barış imzaladık. Her yıl 30.000 duka vergi göndereceğiz. Yüksek bedel ama savaştan iyi.",40]]},
rudolf2:{sel:["İmparator rahatsız edilmekten hoşlanmaz.","Gel, şu eserleri gör. Sen anlarsın."],kon:[
["Prag’a taşınma","Sarayı Prag’a taşıdım. Viyana’nın gürültüsünden sıkıldım. Burası sanatçıların, simyacıların şehri olacak.",0],
["Kunstkammer","Odamda nadir eşyalar, mekanik saatler, doğa harikaları toplanıyor. Yüzlerce tablo… Bu koleksiyon, bir hükümdarın kalbinin içidir.",0],
["John Dee ve simyagerler","İngiliz Dee ve Kelley bana altın yapmanın sırrını vaat etti. Belki çalışır, belki çalışmaz. Ama merak etmek bir hükümdar hakkıdır.",20],
["Rabbi Löw ve Golem","Prag’ın Yahudi bilgesi Rabbi Löw ile uzun konuştum. Ona Golem’i sordum. Efsane mi gerçek mi, bilmiyorum; ama sözleri ağırlıklıydı.",40]]},
"ferdinand-t":{sel:["Vali olarak çok işim var. Dinliyorum.","Seni görmek güzel. Şatoma bakmak ister misin?"],kon:[
["Philippine Welser","Augsburglu tüccar kızı Philippine ile gizlice evlendim. Babam bile ilk başta hoş karşılamadı. Aşk soy ağacına uymuyor ama kalbe uyuyor.",0],
["Ambras Şatosu","Ambras’ta zırh ve nadir eşya koleksiyonum var. Ünlü şövalyelerin silahlarını topladım. Bir gün müze olacak.",0],
["Yıldız Yazlık Köşkü","Prag’ta yıldız şeklinde bir köşk yaptırdım. İtalyan mimarlar çalıştı. Plan geometrik, mekân ise bir şiir.",20],
["Bohemya’nın soyluları","Boheme soyluları kraliyete kolay boyun eğmez. Onlarla sürekli müzakere gerek. Valilik çok sabır ister.",40]]},
ivan4:{sel:["Çar’ın huzuruna çıkmak cesaret ister. Konuş.","Sen sadıksın. Sofraya gel."],kon:[
["Kazan’ın fethi","1552’de Kazan Hanlığı’nı aldık. Kuşatma sırasında surların altında lağım patlattık. Bu zafer, Rusya’yı Volga’ya taşıdı.",0],
["Aziz Vasil Katedrali","Kazan zaferinin şerefine Kızıl Meydan’da renkli kubbeli bir katedral yaptırdım. Mimarlarına bir daha böyle yapı yapmasınlar diye… Bu bir efsane.",0],
["Opriçnina","Opriçnina ile devleti kendi kontrolüme aldım. Hainleri ayıkladım. Bu yol sert ve kanlı oldu; ama o zaman başka çarem görmüyordum.",20],
["İngiliz tüccarlar","İngiliz Moskova Şirketi’ne ticaret ayrıcalığı verdim. Kraliçe Elizabeth’e evlilik teklifi bile ettim. Kuzey deniz yolu bize yeni kapı açtı.",40]]},
feodor:{sel:["Çar Rahibi bile olabilirdim. Ne istiyorsun?","Hoş geldin. Çanları dinlemeye gel."],kon:[
["Boris Godunov","Devleti yönetmek için kayınbiraderim Boris’e güveniyorum. O akıllı ve çalışkan. Ben ibadet ve çan seslerini severim.",0],
["Moskova Patrikliği","Moskova artık kendi patriğine sahip. Doğu Ortodoksluğunun merkezi olduk. Bu, dua ve devletin birleşimi.",0],
["Çar Topu ve surlar","Moskova’nın surları genişliyor. Dev bir top döktürdük; adı Çar Topu. Düşmanı korkutmak için, atmak için değil.",20],
["Sibirya’daki ilerleyiş","Kazaklar Sibirya içinde ilerliyor. Yeni şehirler kuruluyor. Ben o toprakları belki hiç görmeyeceğim ama devlet büyüyor.",40]]},
sigismund2:{sel:["Kral meşgul ama dinler.","Seni görmek güzel. Wawel’in halılarını gör."],kon:[
["Barbara Radziwiłł","Barbara’yı çok sevdim, ama soyluluk onu kabul etmedi. Sonunda krallıkta kraliçe oldu, ama hastalık yüzünden erken öldü. Kalbimi ondan sonra kimse tutmadı.",0],
["Wawel halıları","Wawel Sarayı’nda Flaman halıları sergileniyor. Kutsal hikâyeleri işlediler. Bu halılar bir hazine.",0],
["Lublin Birliği","Polonya ve Litvanya tek devlet oldu. Meclis ortak kararlar alacak. Bu birlik, Doğu Avrupa’nın en geniş gücü.",20],
["Son Jagiellon","Varisim yok. Hanedan benimle bitecek. Bu yüzden krallar seçimle gelecek. Bu bir sorumluluk ve bir tehlike.",40]]},
batory:{sel:["Kral savaştan döndü, yorgun. Ne istiyorsun?","Sen iyi bir savaşçı gibisin. Otur."],kon:[
["Pskov kuşatması","Moskova’ya karşı Pskov’u kuşattık. Ordu soğukta direndi. Antlaşmada Livonya’yı aldık. Bu savaş bize çok şey öğretti.",0],
["Kanatlı Süvariler","Husar süvarileri kanatlarıyla meşhur. Bu atlıların hücumu düşmanı dağıtır. Polonya askeri kudretinin simgesi.",0],
["Vilnius Akademisi","Vilnius’ta yeni bir akademi kurdum. Cizvitlerle birlikte. Gençler Latince, hukuk, teoloji okuyacak.",20],
["Jan Zamoyski","Kançılaryam Zamoyski çok yetenekli. Hem asker, hem devlet adamı. Onun sayesinde krallık düzene girdi.",40]]},
sahib:{sel:["Han’ın huzuruna çıkmak cesaret ister.","Seni sevindiğimi göstermek isterim. Gel."],kon:[
["Kazan ve Kırım ilişkisi","Kazan’a kendi kardeşimi hükümdar yaptım. Rusya’ya karşı kuvvetli bir ittifak. Ama iş bazen karmaşıklaşıyor.",0],
["Hansaray Sarayı","Bahçesaray’da yeni bir saray yaptırıyorum. Çeşmeler, bahçeler. Kırım Han’ının ihtişamı böyle olmalı.",0],
["Osmanlı ile bağ","Osmanlı Padişahı bizim hamimiz. Ordu gönderir, biz seferlere katılırız. Karşılığında koruma buluruz.",20],
["Moskova baskını","Ordumuzla Moskova bölgesine akın ettik. Atlı okçular çok hızlı. Esir ve ganimet getiriyoruz.",40]]},
devlet:{sel:["Han’ın huzuruna çıkmak şeref ister.","Seni sevindiğimi göstermek isterim. Sofraya gel."],kon:[
["Moskova’nın yakılması","1571’de Moskova’yı bastık. Şehrin büyük kısmı yandı. Çar kaçtı. Bu büyük bir intikamdı.",0],
["Molodi savaşı","Ertesi yıl tekrar geldik ama bu sefer Molodi’de yenildik. Savaş, bir gün kazanılır, ertesi yıl kaybedilir.",0],
["Don-Volga kanalı","Osmanlı bir kanal açmayı denedi. Biz de seferde yardımcı olduk. Plan başarısız oldu ama niyet büyüktü.",20],
["Kırım atlıları","Kırım atları küçük ama dayanıklıdır. Atlı bir ordu bir gün içinde yüzlerce kilometre yol alır. Rusya bizi hep korkuyla andı.",40]]},
"tahmasb-t":{sel:["Şah’ın huzuruna çıkmak şeref ister.","Seni görmek güzel. Şiir dinler misin?"],kon:[
["Şahname’m","Şahname’nin en güzel nüshasını hazırlattım. Minyatürler harika. Sanatçılar tüm ömrünü buna adadı.",0],
["Hümayun’un sığınması","Babür Şahı Hümayun, düşmanından kaçıp bana sığındı. Ona yardım ettim ve topraklarını geri almasına destek verdim. Bu dostluk İran’a iyi geldi.",0],
["Ardabil Halısı","Atalarımızın türbesi için dev bir halı dokuttum. Binlerce düğüm, tek bir tasarım. İran halısı bir şaheserdir.",20],
["Osmanlı ile sürekli savaş","Doğu ve batıdan sıkıştım. Osmanlı ile savaşıp barıştık. Sonunda Amasya’da anlaşma yapacağız.",40]]},
"tahmasb-k":{sel:["Şah’ın huzuruna çıkmak şeref ister.","Seni görmek güzel. Bahçeyi gezelim."],kon:[
["Kazvin’e taşınma","Başkenti Tebriz’den Kazvin’e taşıdım. Osmanlı tehdidinden uzak olsun diye. Yeni saray, yeni bahçeler yapıyoruz.",0],
["Amasya Barışı","Osmanlı ile Amasya’da barış yaptık. Hac yolu açık, sınırlar belli. Savaş bitti, ticaret başlasın.",0],
["Şehzade Bayezid’in sığınması","Osmanlı şehzadesi Bayezid bana sığındı. Sonunda geri teslim ettik. Bu çok zor bir karardı.",20],
["Tövbe ve sade yaşam","Eskiden şarap içer, saz dinlerdim. Sonra tövbe ettim. Sarayda içki yasaklandı. Din ve devlet yan yana.",40]]},
ismail2:{sel:["Yirmi yıl hapiste kaldım. Sözlerini tart.","Bu özgürlüğü sana borçlu değilim ama güveniyorum."],kon:[
["Kahkaha Kalesi’nde hapis","Yirmi yıl Kahkaha Kalesi’nde kaldım. Babam beni korkuyordu. Dışarı çıkınca dünya değişmişti.",0],
["Kardeşlerimle hesaplaşma","Tahta çıkınca rakip kardeşlerimden kurtulmak zorunda kaldım. Bu sert bir tedbir. Kan bağı bile tahtı korumaz.",0],
["Sünni-Şii dengesi","Bazıları, Sünnilere yakın olduğumu söylüyor. Kızılbaş beyleri bu yüzden kızgın. Devlet dengesi kolay değil.",20],
["Afyon ve saray","Afyon beni sakinleştiriyor ama çok zayıf düşürüyor. Doktorlar uyarıyor. Belki uzun yaşayamayacağım.",40]]},
hudabende:{sel:["Gözlerim zayıf ama devlet işini görürüm.","Sesin tanıdık geldi. Otur, konuşalım."],kon:[
["Gözlerim","Küçüklüğümden beri gözlerim zayıf. Devleti yönetmek için başkalarının gözüne güveniyorum. Eşim Mahd-i Ulya çok yardımcı.",0],
["Osmanlı savaşı","Osmanlı ordusu yine geliyor. Tebriz ve Şirvan düştü. Taht için kavga eden Kızılbaş beyleri işi zorlaştırıyor.",0],
["Oğlum Abbas","Oğlum Abbas’ın akıllı ve cesur olduğunu söylüyorlar. Bir gün İran’ı toparlayacak. Ama onun zamanı henüz gelmedi.",20],
["Kızılbaş kabileleri","Kızılbaş beyleri, kabile çıkarlarına göre kavga ediyor. Devlet düzeni bozuluyor. Merkez gücünü artırmak için yeni asker düşünüyorum.",40]]},
doria:{sel:["Amiral meşgul. Kısa konuş.","Hoş geldin! Gemilerime bak, hepsi benim."],kon:[
["Preveza deniz savaşı","1538’de Preveza’da Barbaros’a karşı savaştık. Bir yanlış karar yüzünden zafer elden gitti. Deniz acımasızdır.",0],
["Cenova bankerleri","Cenovalı bankerler İspanya Krallığı’nı finanse ediyor. Gemi, altın, kâğıt… Biz parayı hareket ettiririz.",0],
["Fieschi komplosu","Fieschi ailesi bana ve yeğenim Giannettino’ya suikast planladı. Yeğenim öldü. Cenova’da güç, kanla korunur.",20],
["Turgut Reis","Turgut Reis’i bir kez yakaladım, sonra serbest bıraktılar. Deniz savaşında rakipler bile saygı duyar.",40]]},
cosimo:{sel:["Dük meşgul ama dinler.","Seni görmek güzel. Uffizi’yi gezelim."],kon:[
["Uffizi’nin planı","Vasari’ye devlet daireleri için yeni bir bina yaptırıyorum. Uffizi, yani ‘ofisler’. İleride sanat müzesi de olabilir.",0],
["Siena’nın fethi","Siena’yı kuşatıp aldık. Bu büyük bir zafer. Toskana artık tek bir devlet.",0],
["Santo Stefano Şövalyeleri","Türk korsanlara karşı Santo Stefano Tarikatı’nı kurdum. Deniz gücümüz de arttı. Akdeniz’de saygınlık kazandık.",20],
["Cellini’nin Perseus’u","Cellini’nin Perseus heykeli çok etkileyici. Medusa’nın kafasını tutuyor. Sanat, siyasetin silahıdır.",40]]},
francesco1:{sel:["Büyük Dük meşgul. Ne istiyorsun?","Seni görmek güzel. Laboratuvarıma gel."],kon:[
["Studiolo","Sarayımda küçük bir oda, Studiolo, var. İçinde nadir eşyalar, tablolar. Burada bilim ve sanat birleşiyor.",0],
["Medici porseleni","Çin porseleni gibi seramik yapmaya çalışıyoruz. Avrupa’da ilk denemelerden biri. Ustalar çok uğraşıyor.",0],
["Bianca Cappello","Bianca benim sevgilim, sonra eşim oldu. Saray bu durumdan hoşlanmadı. Aşk zor işlerden biri.",20],
["Pratolino bahçeleri","Pratolino’da su oyunları, mağaralar, heykeller yaptırdım. Mühendisler harika işler çıkardı. Bahçe bir tiyatro gibi.",40]]},
toledo:{sel:["Naib meşgul. Ne diyeceksen çabuk söyle.","Seni görmek güzel. Napoli’yi göstereyim."],kon:[
["Via Toledo","Napoli’nin ortasına geniş bir cadde açtım. Adı Toledo. Askerler, tüccarlar ve soylular burada yürüyor.",0],
["Engizisyon isyanı","İspanyol Engizisyonu’nu getirmek istedim ama halk ayaklandı. Napoli’de geri adım attık. Şehir inatçıdır.",0],
["Monte Nuovo","Pozzuoli’de yeni bir yanardağ doğdu. Yer sarsıldı, köyler yok oldu. Doğanın gücü karşısında hükümdar da çaresizdir.",20],
["Barbaros’un akınları","Osmanlı korsanları Napoli kıyılarına saldırıyor. Kaleleri güçlendirmeye çalışıyoruz. Deniz yolu hem fırsat hem tehlike.",40]]}
};
/* hükümdarlara özel selam + konu sohbetleri */
(function(){
const HY2=()=>{const H=S.huk152=S.huk152||{son:{},gor:{},gdm:{}};H.kon=H.kon||{};return H;};
const RR=()=>{try{return window.__t152.rulerOf(S.sehir);}catch(e){return null;}};
/* 1) lord ekranındaki selam cümlesi */
const _dh=diyalogHTML;
diyalogHTML=function(p,ad,unvan,metin,kim){
 try{if(S.panel==='lord'&&typeof metin==='string'){const R=window.__t152.rulerOf(S.sehir),D=R&&HSOZ[R.id];
  if(D){if(metin==='"Söyle bakalım, beni neden rahatsız ediyorsun?"')metin='"'+D.sel[0]+'"';else if(metin==='"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var."')metin='"'+D.sel[1]+'"';}}}catch(e){console.error('h154',e);}
 return _dh.call(this,p,ad,unvan,metin,kim);};
/* 2) huzur sekmesine konu butonları */
const _hh=window.__t152.huzurHTML;
function konuHTML(c){const R=window.__t152.rulerOf(c),D=R&&HSOZ[R.id];if(!D||nam()<R.nam)return '';
 const H=HY2(),g=H.kon[R.id]||[],il=(S.lordIliski||{})[c]||0,mesgul=!!S.aktif;
 let h='<div class="sec"><h4>🗣 Sohbet konuları</h4></div><div class="chips">';
 D.kon.forEach((t,i)=>{const kilit=il<t[2],bitti=g.includes(i);
  h+=`<button class="chip" data-a="krl" data-t="k154" data-k="konu" data-n="${i}" ${mesgul||kilit?'disabled':''}>${bitti?'💬':'🆕'} ${esc(t[0])}<small>${kilit?'İlişki '+t[2]+' gerekir (şu an '+il+')':bitti?'Tekrar dinle':'Yeni konu · bilgi +3 · ilişki +2'}</small></button>`;});
 return h+'</div>';}
const _pc2=panelIcerik;
PANEL_EK.push({k:'lord',yer:'son',f:()=>((UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu'&&(nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun)))?konuHTML(S.sehir):''});
/* 3) tıklama */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='k154'){const c=S.sehir,R=window.__t152.rulerOf(c),D=R&&HSOZ[R.id];if(!D||S.aktif)return true;
  const i=+d.n,t=D.kon[i];if(!t||nam()<R.nam)return true;const L=S.lordIliski=S.lordIliski||{};if((L[c]||0)<t[2]){toast('İlişkin yetmiyor.');return true;}
  const H=HY2(),g=H.kon[R.id]=H.kon[R.id]||[],p=snap();const yeni=!g.includes(i);let ch=[];
  if(yeni){g.push(i);L[c]=Math.min(100,(L[c]||0)+2);kazan('bilgi',3);ch=fark(p).concat([['🤝 İlişki +2',true]]);}
  S.son={metin:`${R.ad} «${t[0]}» konusunu açtı: “${t[1]}”`,chg:ch};kaydet();render();return true;}
 return _kt.apply(this,arguments);};
try{Object.assign(window.__IMG||{},{'selim-ii':'71_ii_selim','murad-iii':'72_iii_murad'});}catch(e){}
window.__h154={HSOZ};
})();

/* harita düzeni: kamp/harabe/maden/çeteler tüm dünyaya yayılır; her şehrin 3 kalesi düzgün halkada */
(function(){
const LAND=(x,y)=>{try{return !denizde(x,y);}catch(e){return true;}};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const CS=Object.keys(CITIES).map(k=>({k,x:CITIES[k].x,y:CITIES[k].y}));
const nearest=(x,y)=>CS.reduce((b,c)=>{const d=Math.hypot(c.x-x,c.y-y);return d<b[1]?[c.k,d]:b;},[null,1e9]);
let seed=hsh('harita154');const R=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
/* --- 1) köyler/kaleler: 3 tane, şehrin etrafında eşit aralıklı --- */
const KOY=[];
CS.forEach(C=>{const h=hsh('halka'+C.k),base=((h%360)/57.3);
 for(let i=0;i<3;i++){let best=null;
  for(let da=-0.6;da<=0.61;da+=0.2)for(const d of [5.6,6.8,8]){const a=base+i*2.094+da,x=C.x+Math.cos(a)*d,y=C.y+Math.sin(a)*d*0.85;
   if(x<5||x>315||y<22||y>186||!LAND(x,y))continue;
   let m=1e9;CS.forEach(o=>{if(o.k!==C.k)m=Math.min(m,Math.hypot(o.x-x,o.y-y));});KOY.forEach(o=>{m=Math.min(m,Math.hypot(o.x-x,o.y-y)*1.3);});
   const sk=Math.min(m,9)-Math.abs(da)*3-(d-5.6)*0.3;if(!best||sk>best.sk)best={x,y,sk};}
  if(!best){for(let a=0;a<6.28;a+=0.26)for(const d of [4.5,6,7.5,9.5,12]){const x=C.x+Math.cos(a)*d,y=C.y+Math.sin(a)*d*0.85;if(x<5||x>315||y<22||y>186||!LAND(x,y))continue;
   let m=1e9;CS.forEach(o=>{if(o.k!==C.k)m=Math.min(m,Math.hypot(o.x-x,o.y-y));});KOY.forEach(o=>{m=Math.min(m,Math.hypot(o.x-x,o.y-y)*1.3);});const sk=Math.min(m,9)-d*0.25-Math.abs(((a-(base+i*2.094)+9.42)%6.283)-3.14)*-0.4;if(!best||sk>best.sk)best={x,y,sk};}}
  if(!best){const a=base+i*2.094;best={x:clamp(C.x+Math.cos(a)*6,5,315),y:clamp(C.y+Math.sin(a)*5,22,186)};}
  KOY.push({k:C.k,i,x:best.x,y:best.y});}});
KOY.forEach(P=>{const Y=YER['k_'+P.k+'_'+P.i];if(Y){Y.x=+P.x.toFixed(2);Y.y=+P.y.toFixed(2);}});
/* --- 2) özel yerler (kamp, kaçaklar, harabe, oba, maden): şehirlerden uzakta, dünyaya yayılmış --- */
const OZEL=Object.values(YER).filter(Y=>Y.tur!=='koy'&&Y.tur!=='cete'&&!String(Y.id).startsWith('cete_'));
const SABIT=[...CS,...KOY];
const yerler=[];const SABIT_W=SABIT.map(o=>({x:o.x,y:o.y,w:(o.k&&o.i===undefined?1.0:1.4)}));
OZEL.forEach(Y=>{let best=null;
 for(let n=0;n<700;n++){const x=10+R()*300,y=24+R()*158;if(!LAND(x,y))continue;
  /* 161: hızlandırıldı — aynı sonuç; en iyiden kötüyse erken çık (açılışın %85'i buradaydı) */
  let m=1e9;const bm=best?best.m:-1;
  for(let q=0;q<SABIT_W.length;q++){const o=SABIT_W[q],dx=o.x-x,dy=o.y-y,d=Math.sqrt(dx*dx+dy*dy)*o.w;if(d<m){m=d;if(m<=bm)break;}}
  if(m>bm)for(let q=0;q<yerler.length;q++){const o=yerler[q],dx=o.x-x,dy=o.y-y,d=Math.sqrt(dx*dx+dy*dy)*0.8;if(d<m){m=d;if(m<=bm)break;}}
  if(!best||m>best.m)best={x,y,m};}
 if(best){Y.x=+best.x.toFixed(2);Y.y=+best.y.toFixed(2);yerler.push({x:Y.x,y:Y.y});
  const [c]=nearest(Y.x,Y.y);Y.c=c;const kul=SEHIR_KULTUR(c),h=hsh('yer'+Y.id);
  const HL=kulIsim(c).h,kyad=KOYLER[c][h%KOYLER[c].length][1];
  Y.ad=(Y.tur==='kamp'?ekle(HL[h%HL.length],'in')+' kampı':(YER_AD[Y.tur][kul]||YER_TUR_AD[Y.tur]))+' · '+kyad;
  Y.sayi=15+((h>>>15)%5)*8*CITY_EK[c].b;}});
/* --- 3) dolaşan çeteler de şehirlerden uzak doğsun --- */
function aktifler(){return Object.values(YER).filter(Y=>Y.tur!=='koy').map(Y=>({x:Y.x,y:Y.y}));}
ceteYeni=function(yakin,kucuk){const Ls=Object.keys(CITIES);let _AK=null,_KY=null;/* 161: listeler bir kez hesaplanır */
 for(let deneme=0;deneme<60;deneme++){let x,y;
  if(yakin&&CITIES[yakin]&&deneme<30){const A=CITIES[yakin],a=Math.random()*6.283,d=6.5+Math.random()*7;x=A.x+Math.cos(a)*d;y=A.y+Math.sin(a)*d*0.85;}
  else{x=10+Math.random()*300;y=24+Math.random()*158;}
  x=clamp(x,8,312);y=clamp(y,22,184);if(!LAND(x,y))continue;
  const [c,dc]=nearest(x,y);if(dc<6)continue;/* harita 7 kat büyük: eski 10,5 ekranın dışında kalıyordu */
  if(!_KY)_KY=Object.values(YER).filter(Y=>Y.tur==='koy');if(_KY.some(Y=>Math.hypot(Y.x-x,Y.y-y)<4))continue;
  if(!_AK)_AK=aktifler();if(_AK.some(o=>Math.hypot(o.x-x,o.y-y)<(yakin?3.5:8)))continue;
  const id='cete_'+(S.ceteSay=(S.ceteSay||0)+1);
  return {id,c,x:+x.toFixed(2),y:+y.toFixed(2),sayi:kucuk?5+Math.floor(Math.random()*6):ceteBoy(),ad:rnd(haydutAdlar()),dog:S.gun,omur:35+Math.floor(Math.random()*30)};}
 return null;};
/* çete etiketleri yalnız yakınlaşınca görünsün */
const _ys=yerlerSVG;yerlerSVG=function(lv){let h=_ys.apply(this,arguments);if(lv<3)h=h.replace(/<text[^>]*haylbl[^>]*>.*?<\/text>/g,'');return h;};
/* çeteler hareket ederken şehre yaklaşmasın */
const _cg=ceteGun;ceteGun=function(){const r=_cg.apply(this,arguments);try{(S.ceteler||[]).forEach(C=>{const [c,d]=nearest(C.x,C.y);if(d<5.5&&!(S.aktif&&S.aktif.yer===C.id)&&S.hedefYer!==C.id){const A=CITIES[c],a=Math.atan2(C.y-A.y,C.x-A.x),nx=clamp(A.x+Math.cos(a)*7,8,312),ny=clamp(A.y+Math.sin(a)*7,22,184);if(LAND(nx,ny)){C.x=+nx.toFixed(2);C.y=+ny.toFixed(2);}}});ceteSenkron();}catch(e){console.error('h154c',e);}return r;};
window.__h154m={KOY,yerler};
})();

/* han: işe tıklayınca önce bilgi kartı, sonra "İşi kabul et" */
(function(){
const bul=id=>{try{return isListesi(S.sehir).find(x=>x.id===id);}catch(e){return null;}};
function risk(g){const o=(typeof orduSay==='function')?orduSay():0;let kg=0;try{kg=kisiselGuc();}catch(e){}
 if(g.tur==='haydut'){const f=(o*1+kg/6)/Math.max(1,g.sayi);return f>=1.3?['Düşük','#5aa36a','Ordun çeteden güçlü görünüyor.']:f>=0.8?['Orta','#d6a23a','Denk bir çatışma; hazırlıklı git.']:['Yüksek','#c0392b','Çete senden kalabalık; asker ya da zırh olmadan zor.'];}
 if(g.tur==='kale'){const f=o/Math.max(1,kusSavunan(g.garnizon));return f>=1.3?['Orta','#d6a23a','Kuşatma için yeterli asker var.']:['Yüksek','#c0392b','Garnizon güçlü; kuşatma için daha çok asker gerekir.'];}
 if(g.tur==='mal')return ['Düşük','#5aa36a','Parayla halledilir; fiyat çok oynarsa kâr azalır.'];
 return ['Düşük','#5aa36a','Yol uzadıkça haydut ihtimali artar.'];}
function bilgi(g){let h='';const gs=g.tur==='mektup'?(()=>{try{return gunSayisi(g.sehir,g.hedef);}catch(e){return 0;}})():0;
 if(g.tur==='mal'){const var_=S.stok&&S.stok[g.g]||0;h=`<b>${g.n} ${MALLAR[g.g].br} ${MALLAR[g.g].ad.toLocaleLowerCase('tr')}</b> getireceksin. Bu şehirde bulunmuyor; başka bir pazardan alıp buraya taşı. Şu an sende <b>${var_}</b> var. Piyasa değeri ≈ ${Math.round(g.n*MALLAR[g.g].b)} akçe; ödül bunun üstünde.`;}
 else if(g.tur==='mektup'){h=`Mühürlü bir mektubu <b>${CITIES[g.hedef].ad}</b> şehrine götüreceksin. Yol yaklaşık <b>${gs} gün</b>. Mektup açılmaz; zamanında teslim edersen ödül ve nam alırsın.`;}
 else if(g.tur==='haydut'){h=`<b>${CITIES[g.yol[0]].ad}–${CITIES[g.yol[1]].ad}</b> yolundaki çete yolu kesiyor. Yaklaşık <b>${g.sayi}</b> adam var. Yolda karşına çıkacaklar; savaşmak ya da asker yollamak sana kalmış. Lordun hoşnutluğu artar.`;}
 else if(g.tur==='kale'){h=`<b>${g.kale}</b> vergi vermiyor. İçeride yaklaşık <b>${kusSavunan(g.garnizon)}</b> kişilik garnizon var. Şehir kapısından kuşatmaya çıkılır; kuşatma için asker şart.`;}
 else h=esc(g.metin||'');return h;}
function kart(g){const r=risk(g),bit=S.gun+g.sure,dolu=(S.gorevler||[]).length>=MAX_GOREV,mesgul=!!S.aktif;
 const tur={mal:'📦 Mal getirme',mektup:'✉ Mektup taşıma',haydut:'🗡 Çete dağıtma',kale:'🏰 Kale kuşatma'}[g.tur]||'📜 İş';
 return `<div class="tx i154k" style="border:1px solid #c9a24a;border-radius:10px;padding:10px;margin:8px 10px;background:rgba(40,28,14,.35)"><p><b>${tur}</b> · veren: ${esc(g.veren)}</p><p>${bilgi(g)}</p>
 <div class="detay"><div class="satir"><span>💰 Ödül</span><b>${g.odul} akçe</b></div><div class="satir"><span>⭐ Nam</span><b>+${g.itibar}</b></div><div class="satir"><span>⏳ Süre</span><b>${g.sure} gün (son gün ${bit})</b></div><div class="satir"><span>⚠ Tehlike</span><b style="color:${r[1]}">${r[0]}</b></div></div>
 <p class="note">${r[2]} Üstündeki iş: ${(S.gorevler||[]).length}/${MAX_GOREV}.</p>
 <div class="row2"><button class="go" data-a="krl" data-t="i154" data-k="al" data-n="${g.id}" ${dolu||mesgul?'disabled':''}>✅ İşi kabul et</button><button class="alt" style="margin-top:0" data-a="krl" data-t="i154" data-k="kapa">Vazgeç</button></div></div>`;}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='han'&&typeof h==='string'){
  h=h.replace(/data-a="gorevAl" data-id="([^"]+)"/g,(m,id)=>`data-a="krl" data-t="i154" data-k="ac" data-n="${id}"`);
  h=h.replace(/(<button class="chip" data-a="krl" data-t="i154" data-k="ac" data-n="([^"]+)")([^>]*>)/g,(m,a,id,rest)=>`${a}${rest}`);
  const sec=UI.isSec&&bul(UI.isSec);
  if(sec){const i=h.indexOf('📜 İş verenler');if(i>=0){const c0=h.indexOf('<div class="chips">',i);const c1=h.indexOf('</div>',c0);if(c0>=0&&c1>0)h=h.slice(0,c1+6)+kart(sec)+h.slice(c1+6);}}
  /* ipucu: ilan satırı sonuna tıkla-bilgi */
  h=h.replace('Hancı kimin iş verdiğini bilir.','Hancı kimin iş verdiğini bilir. Bir ilana dokun: ayrıntıyı gör, sonra kabul et.');
 }}catch(e){console.error('i154',e);}return h;}});
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='i154'){
  if(d.k==='ac'){UI.isSec=(UI.isSec===d.n?null:d.n);render();return true;}
  if(d.k==='kapa'){UI.isSec=null;render();return true;}
  if(d.k==='al'){const id=d.n;UI.isSec=null;yap(()=>gorevKabul(id));return true;}}
 return _kt.apply(this,arguments);};
/* şehir/panel değişince seçim sıfırlansın */
const _pk=typeof panelAc==='function'?panelAc:null;
window.__i154={kart};
})();

/* turnuva: enerji girişte bir kez; turlar arasında bitmez */
(function(){
ENERJI.turnuva=0;ENERJI.turnuvaGir=45;
const _tg=turnuvaGir;turnuvaGir=function(){
 if(enerji()<ENERJI.turnuvaGir)return `Enerjin bitmiş (${Math.round(enerji())}/${ENERJI.turnuvaGir}). Git, handa bir gece dinlen; turnuva günlerinde tekrar gel.`;
 const once=S.turnuva,r=_tg.apply(this,arguments);
 if(S.turnuva&&S.turnuva!==once&&!S.turnuva.bitti){S.enerji=Math.max(0,enerji()-ENERJI.turnuvaGir);S.yorgunEv={e:enerji()};}
 return r;};
})();

/* çete reisine meydan okumak: önce kapıdaki dört adamı sırayla yen (turnuva gibi), sonra reisle düello */
(function(){
const bn=c=>CITY_EK[c].b;
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const heatEkle=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
const cete=c=>{const y=YR();if(!y.cete[c]){const h=hsh('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+bn(c)*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];};
const meydanEksik=c=>{const y=YR();return (y.saygi||0)<40||(S.gun||0)<40||((S.beceri&&S.beceri.dovus)||0)<60||!!(window.__hz99&&!window.__hz99.meydanOk(c));};
const ROL=['Kapı bekçisi','Kolcu','Demirci kolu','Sağ kol'];
const KAPI=()=>{const y=YR();return y.kapi||null;};
function rakipAd(c,rd){const lider=cete(c).lider,L=kulIsim(c).h.filter(x=>x!==lider&&!/reis/i.test(x)),h=hsh('kapi'+c+rd);return ROL[rd]+' '+L[h%L.length];}
function baslat(c,rd){const C=cete(c),b=bn(c),y=YR(),k=y.kapi;
 if(rd<4){duelloBaslat({tip:'cetekapi',ad:rakipAd(c,rd)+` (${rd+1}/5)`,hasar:11+b*2+rd*3,sure:Math.max(2.2,3-rd*0.2),ek:2+rd+Math.floor(C.n/20),kapi:rd,cete:c});}
 else{duelloBaslat({tip:'cetelider',ad:C.lider,hasar:18+b*2+4,sure:2.2,ek:Math.max(0,4+Math.floor(C.n/12)-(y.bilgi.zehir?1:0)),cete:c,kapi:4});}
 /* önceki turdan kalan can: yarım iyileşme */
 try{const d=S.duello;if(d&&k&&k.hp!=null&&rd>0){d.can=Math.max(Math.round(d.canMax*0.3),Math.round(d.canMax*k.hp));}}catch(e){}}
function basla(c){const y=YR();y.kapi={c,rd:0,hp:1};heatEkle(6);S.son={metin:`${cete(c).lider} meydana çıkacağını duydu; kapıyı dört adamına bıraktı. Önce onları geçeceksin: bekçi, kolcu, demirci kolu, sağ kol. Her turda biraz nefes alırsın ama canın tam dolmaz.`,chg:[]};baslat(c,0);}
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='y85'&&d.k==='meydan'){const c=S.sehir,y=YR(),C=cete(c);
  if(y.lider[c]||(S.can??100)<=30||meydanEksik(c)||S.aktif||S.duello||(S.yaraliGun&&S.gun<S.yaraliGun))return true;
  yap(()=>{S.enerji=Math.max(0,enerji()-0);basla(c);return undefined;});return true;}
 return _kt.apply(this,arguments);};
/* bekçi turu bitişi */
const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;
 if(d&&d.tip==='cetekapi'){const p=snap();d.bitti=true;d.zafer=z;const y=YR();
  if(y.kapi)y.kapi.hp=Math.min(1,Math.max(0,d.can/Math.max(1,d.canMax))+0.15);
  if(z){kazan('dovus',10);heatEkle(3);d.sonMetin=`🥊 ${d.ad} yere serildi.`;}
  else{const C=cete(d.cete);C.il=Math.max(0,C.il-15);const alp=Math.max(0,Math.min(S.para,150));S.para-=alp;S.can=Math.max(5,(S.can??100)-20);kazan('dovus',5);y.kapi=null;d.sonMetin=`⚔ ${d.ad} seni ezdi. Adamlar seni kapıdan attı: ${alp?`−${alp} akçe, `:''}can −20, çete ilişkisi −15. Reise ulaşamadın.`;}
  d.chg=fark(p);return;}
 if(d&&d.tip==='cetelider'&&d.kapi!=null){const y=YR();y.kapi=null;}
 return _db.apply(this,arguments);};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;
 if(d&&d.tip==='cetekapi'&&d.bitti){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;const y=YR();
  if(d.zafer&&d.kapi<4&&y.kapi){y.kapi.rd=d.kapi+1;const sonra=d.kapi+1;
   S.son={metin:d.sonMetin+(sonra<4?` Sıradaki: ${ROL[sonra]}. Canın %${Math.round(y.kapi.hp*100)}.`:` Kapı açıldı! Şimdi reisin kendisi geliyor. Canın %${Math.round(y.kapi.hp*100)}.`),chg:d.chg||[]};
   kaydet();baslat(d.cete,sonra);render();window.scrollTo(0,0);return;}
  S.son={metin:d.sonMetin,chg:d.chg||[]};kaydet();render();window.scrollTo(0,0);return;}
 return _dk.apply(this,arguments);};
/* butonun yazısı */
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arka'&&typeof h==='string')h=h.replace('Yenersen çetenin yeni reisi sen olursun. Kolay değil; üç ağır tur.','Önce kapıdaki 4 adamı sırayla yenmen gerek, sonra reisle düello. Çok zor; canın turlar arasında tam dolmaz. Giriş enerjisi '+ENERJI.cete+'.');}catch(e){}return h;}});
window.__kapi154={baslat};
})();

/* anlatıcı kartı: yasak turnuva ve çete kapısı dövüşünden önce; ek tanıtım kartları */
(function(){
const NARR={
 trn:{ad:'Yasak dövüş turnuvası',ik:'🥊',an:'Kapalı ahırın kapısı arkandan sürgülendi. Samanların üstüne fenerler asılmış, bahisçiler çember olmuş, kimse adını sormuyor. Burada kimin soylu, kimin kimsesiz olduğu önemli değil; yalnız ayakta kalan konuşur.',
  kural:['<b>Üç tur:</b> çeyrek final, yarı final, final. Her turda başka bir dövüşçü çıkar.','<b>Enerji</b> girişte bir kez gider; turlar arasında düşmez. Canın ise taşınır: her turdan sonra yalnız biraz nefes alırsın (+12).','Kazandıkça küçük bahis payı, finali alırsan büyük ödül senindir. Elenirsen giriş ücreti geri gelmez.']},
 kapi:{ad:'Reisin kapısı',ik:'🏴',an:'Avluda reisin adamları sıra olmuş: bekçi, kolcu, demirci kolu ve sağ kolu. Her biri bir öncekinden sert vurur. Hepsini geçersen reis kendi eliyle kapıyı açar; ama o noktaya gelince canın tam olmayacak.',
  kural:['<b>Beş dövüş:</b> dört kapı adamı, sonra reisin kendisi. Turnuva gibi sırayla, ara vermeden.','<b>Enerji</b> girişte bir kez gider (60). Canın turlar arasında yalnız %15 dolar; yenilirsen her şey biter: −150 akçe, can −20, çete ilişkisi −15.','Yenersen çetenin başına geçersin.']}};
/* 3 boyutlu düello (oyun_99_duello3b) açıkken */const ORTAK3=['<b>Sağ çubuk kılıcındır:</b> bir yana it, kılıcın gerilir; parmağını kaldırınca iner. Başka yana itersen aldatırsın.','<b>Sol çubuk bloktur:</b> darbe hangi yandan geliyorsa oraya it. Bloğa çarpan rakip o an açıktır, hemen vur.'];
const ORTAK=['<b>Rakibin hamlesini oku:</b> soldan savuruyorsa <b>Sol blok</b>, sağdan ise <b>Sağ blok</b>, tepeden ise <b>Eğil</b>.','Doğru karşılarsan dengesi bozulur; hemen ardından açık verir, o an <b>Sol / Sağ vuruş</b> ile ağır darbe indir.','Kalkanıyla bir yanını kapattıysa öbür yanına vur (solunu kapattıysa sağ vuruş).','Süre sınırlı: geç kalırsan darbe tam yerine iner. Becerin arttıkça saldırı yönünün ipucu daha sık görünür.'];
let anl=null;
function kartYap(k){const N=NARR[k];return {anl154:1,k,baslik:N.ik+' '+N.ad,an:N.an,kural:N.kural.concat(window.__d3b&&window.__d3b.var()?ORTAK3:ORTAK)};}
const _dbs=duelloBaslat;duelloBaslat=function(o){
 try{if(o&&!o.an154&&((o.tip==='sokak'&&o.trn===1&&(o.rd||0)===0)||(o.tip==='cetekapi'&&o.kapi===0))){
   S.beklet154={o:JSON.parse(JSON.stringify(o))};S.hikayeKart=kartYap(o.tip==='sokak'?'trn':'kapi');return;}}catch(e){console.error('a154',e);}
 return _dbs.apply(this,arguments);};
const _hk=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.anl154)return _hk.apply(this,arguments);
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="tx" style="padding:12px 14px"><p class="note" style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin:0 0 6px">🎙 Anlatıcı</p><p style="font-style:italic;line-height:1.55;margin:0 0 12px">${K.an}</p><p class="note" style="margin:0 0 4px"><b>Nasıl dövüşülür?</b></p><ul style="margin:0;padding-left:18px;line-height:1.5">${K.kural.map(m=>`<li style="margin:6px 0">${m}</li>`).join('')}</ul></div><div class="chips"><button class="go" data-a="krl" data-t="a154" data-k="go">⚔ Dövüşe başla</button></div></div>`;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='a154'){const B=S.beklet154;S.hikayeKart=null;S.beklet154=null;if(B&&B.o){duelloBaslat(Object.assign({},B.o,{an154:1}));}kaydet();render();window.scrollTo(0,0);return true;}
 return _kt.apply(this,arguments);};
/* tanıtım kartları: arka sokak maddeleri güncellenir, çete sekmesi ve meydan turnuvası için yeni kartlar */
try{const T=window.__p150&&window.__p150.TANIT;if(T){
 T.arka.m=['<b>Yasak dövüşler:</b> saygı kazandırır, ama <b>aranma</b> (ısı) artar. Tek dövüş 30, turnuva 50 enerji alır; turnuvada enerji girişte bir kez gider.','<b>Aranma</b> her şehirde ayrıdır. Şehir ısınınca başka şehre geç, uzakta kaldıkça unutulursun.','<b>Dövüş turnuvası:</b> kapalı ahırda 3 tur. Dövüşten önce bir anlatıcı kuralları hatırlatır.','<b>Kaçak mal:</b> yasak mallar ucuz alınır, başka şehirde pahalı satılır. Yakalanırsan mal elden gider.','Saygın arttıkça yeni dövüşler ve çeteler açılır. Yorulmadan dövüş.'];
 T.arkaCete={ad:'Çete ve tefeci',i:'🏴',m:['Her şehrin bir çetesi ve reisi vardır. Reisle konuşup ilişki kurar, adam kiralayabilirsin.','<b>Reise meydan okumak:</b> önce kapıdaki 4 adamı sırayla yenmen, sonra reisle düello yapman gerekir. Çok zordur; canın turlar arasında tam dolmaz.','Gerekenler: saygı 40, dövüş becerisi 60, en az 40 gün ve adamlarının reise sadakati 50 altında. Sadakati “Reisin adamları”ndan düşürürsün. Giriş enerjisi 60, bir kez.','<b>Tefeci:</b> borç verir ama faizi ağırdır; vadesinde ödemezsen adamları gelir.']};
 T.arenaTrn={ad:'Meydan turnuvası',i:'🏆',m:['Takvimde bir turnuva varsa giriş ücretini ödeyip yazılırsın; üç tur düello yaparsın.','<b>Enerji</b> girişte bir kez (45) gider; turlar arasında düşmez. Enerjin yoksa içeri alınmazsın.','Her galibiyette nam ve şehir eşrafından hediye gelir; finali alırsan kupa senindir.']};
 const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.hikayeKart&&typeof sakinMi==='function'&&sakinMi()){let k=null;
   if(S.panel==='arka'&&UI.arkaSek==='cete')k='arkaCete';else if(S.panel==='arena'&&UI.arenaSek==='turnuva')k='arenaTrn';
   if(k&&(S.tanit||(S.tanit={}))[k]==null&&S.zincir&&S.tanit.arka!=null||k==='arenaTrn'&&S.tanit&&S.tanit[k]==null&&S.zincir&&S.tanit.arena!=null){S.tanit[k]=S.gun;const t=T[k];S.hikayeKart={zk:1,tanit:1,baslik:'Tanıtım · '+t.ad,ikon:t.i,maddeler:t.m,kisi:null,hedef:'',dugme:'Anladım'};}}}catch(e){console.error('a154t',e);}
  return _r.apply(this,arguments);};}}catch(e){console.error('a154i',e);}
})();

/* ADIM 155: özerk valiler · krallıkta güç dengesi · lord salonunda savaş beyleri */
(function(){
if(typeof window==='undefined'||window.__devlet155)return;window.__devlet155=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(Math.round(n));}};
/* ---------- veri ---------- */
const BEY=[
 ['malkoc','Malkoçoğlu Bali Bey','Akıncı beyi','edirne','osm',320,45],
 ['mihal','Mihaloğlu Ali Bey','Uç beyi','belgrad','osm',280,40],
 ['kasim','Kasım Voyvoda','Uç komutanı','budin','osm',240,35],
 ['evren','Evrenosoğlu Hamza Bey','Tımarsız sipahi','selanik','osm',200,30],
 ['sinan','Karamanoğlu Sinan','Beyzade','bursa','osm',180,30],
 ['pir','Ramazanoğlu Pir Mehmed','Türkmen beyi','konya','osm',220,35],
 ['zeynel','Hakkâri Mirzası Zeynel','Kürt mirzası','erzurum','saf',240,35],
 ['ustaclu','Ustaclu Kulu Han','Kızılbaş emiri','tebriz','saf',260,40],
 ['samlu','Şamlu Mehdi Han','Kızılbaş emiri','kazvin','saf',230,35],
 ['sirin','Şirin Devlet Mirza','Kırım mirzası','bahcesaray','kir',300,40],
 ['giovanni','Condottiere Giovanni dalle Bande','Kondotyer','venedik','ven',260,45],
 ['ruggero','Capitano Ruggero Valsecchi','Kondotyer','roma','ven',200,35],
 ['kaspar','Hauptmann Kaspar von Wernau','Landsknecht kaptanı','viyana','alm',270,40],
 ['ignat','Boyar Ignat Zubov','Savaş boyarı','moskova','mos',250,35],
 ['wolski','Hetman Stanislaw Wolski','Hetman','krakow','mos',240,35],
 ['aybak','Memlük Emiri Aybak','Memlük emiri','kahire','osm',200,30],
 ['yahya','Yahya Kethüda','Tımarsız sipahi','izmir','osm',170,28],
 ['durak','Durak Bey','Akıncı beyi','sofya','osm',230,35],
 ['hizir','Karadeniz Reisi Hızır','Levent reisi','trabzon','osm',190,32],
 ['halil','Çerkes Halil Bey','Atlı kethüdası','amasya','osm',210,30],
 ['kasimzade','Ankara Sipahisi Kasımzade','Eski sipahi','ankara','osm',160,26],
 ['halep','Halep Ayan Beyi İskender','Ayan','halep','osm',200,32],
 ['sam','Şam Yeniçerisi Murtaza','Yeniçeri ağası','sam','osm',220,34],
 ['kudus','Kudüs Mütesellimi Fahri','Mütesellim','kudus','osm',150,25],
 ['bagdat','Bağdat Aşiret Reisi Seyyid','Aşiret reisi','bagdat','saf',230,34],
 ['isfahan','Kurçi Başı Haydar Sultan','Kurçu beyi','isfahan','saf',260,38],
 ['erdebil','Erdebil Mürşidi Hüseyin','Mürid komutanı','erdebil','saf',200,30],
 ['hemedan','Hemedan Han Zade Timur','Han zadesi','hemedan','saf',210,32],
 ['kefe','Kefe Kaptanı Nogay Murza','Nogay murzası','kefe','kir',240,34],
 ['azak','Azak Kazak Ataman Gritsko','Kazak atamanı','azak','kir',220,32],
 ['hacitarhan','Hacıtarhan Mirzası Ak Sungur','Mirza','hacitarhan','kir',250,36],
 ['saraycik','Saraycık Nogay Beyi Urus','Nogay beyi','saraycik','kir',230,33],
 ['orkapi','Or Kapı Tatar Atlısı Mansur','Tatar atlısı','orkapi','kir',200,30],
 ['zara','Zara Uskok Reisi Marko','Uskok reisi','zara','ven',190,32],
 ['kandiye','Kandiye Stradiot Kaptanı Mihali','Stradiot kaptanı','kandiye','ven',180,30],
 ['floransa','Floransa Kondotyeri Lorenzo Bardi','Kondotyer','floransa','ven',210,36],
 ['napoli','Napoli Kapitanı Don Fabrizio','Kapitan','napoli','ven',220,34],
 ['cenova','Cenova Amirali Giacomo Pallavicini','Korsan amirali','cenova','ven',180,34],
 ['prag','Prag Bohem Hauptmannı Jan Kolovrat','Bohem kaptanı','prag','alm',230,36],
 ['nurnberg','Nürnberg Landsknecht Ritmeister Veit','Landsknecht','nurnberg','alm',200,34],
 ['paris','Paris Sefil Şövalyesi Gaspard de Vaux','Sefil şövalye','paris','alm',220,34],
 ['lyon','Lyon Hugenot Kaptanı Étienne','Hugenot kaptanı','lyon','alm',190,30],
 ['marsilya','Marsilya Galeri Kaptanı Raymond','Galeri kaptanı','marsilya','alm',170,30],
 ['novgorod','Novgorod Boyar Oğlu Gleb','Boyar oğlu','novgorod','mos',240,34],
 ['smolensk','Smolensk Voyvodası Yuri Kurakin','Voyvoda','smolensk','mos',250,36],
 ['kazan','Kazan Tatar Murzası Yadigâr','Tatar murzası','kazan','mos',230,34],
 ['pskov','Pskov Strelets Başı Foma','Strelets başı','pskov','mos',180,30],
 ['varsova','Varşova Szlachta Atlısı Jan Zamoyski','Szlachta','varsova','mos',230,34],
 ['lviv','Lviv Kazak Kaptanı Taras','Kazak kaptanı','lviv','mos',210,32],
 ['wilno','Wilno Litvan Boyarı Radziwill','Litvan boyarı','wilno','mos',240,36],
 ['kiev','Kiev Hetman Yardımcısı Ostap','Kazak ağası','kiev','mos',200,30],
 ['danzig','Danzig Korsan Kaptanı Hans','Korsan kaptanı','danzig','alm',190,32]
].filter(b=>typeof CITIES!=='undefined'&&CITIES[b[3]]).map(b=>({id:b[0],ad:b[1],tur:b[2],c:b[3],k:b[4],ask:b[5],gel:b[6]}));
const D=()=>{const d=S.d155=S.d155||{};d.bey=d.bey||{};BEY.forEach(b=>{d.bey[b.id]=d.bey[b.id]||{il:0,du:'serbest',son:-99,gor:null,uyar:0,hed:-99,gunBas:S.gun};});d.log=d.log||[];return d;};
const BY=id=>BEY.find(b=>b.id===id);
const KB=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
function haber(m){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});}catch(e){}try{akisEkle(m,'dunya');}catch(e){}try{toast(m.slice(0,70));}catch(e){}}
function sonKart(metin,chg){try{S.son={metin,chg:chg||[]};}catch(e){}}

/* ---------- 1) özerk vali ---------- */
const VALI_UCRET=300,ARA_GUN=7;
function adayUret(c){const sm=(S.beceri&&S.beceri.siyaset)||0;const lvl=1+(sm>=150?1:0)+(Math.random()<.25?1:0);
 let ad;try{ad=erkekAd(S.civ&&S.civ.k?S.civ.k:'osm');}catch(e){ad='Ahmed';}
 return {ad:ad+' (kâtip)',uzm:'siyaset',ucret:0,lvl,xp:0,ozerk:true};}
function valiHTML(c){const M=S.mulk&&S.mulk[c];if(!M)return '';const mesgul=!!S.aktif;
 let h='<h5 class="tgrup">🏛 Özerk idare</h5>';
 if(M.vali){h+=`<p class="note"><b>${esc2(M.vali.ad)}</b> (seviye ${M.vali.lvl||1}) şehri kendi başına yönetiyor: huzuru 60 civarında tutar, garnizonu hazineden değil şehrin kendi gelirinden tamamlar, koalisyona karşı surları hazır tutar. Sen yokken de şehir ayakta kalır.</p>`;}
 else if(M.aday155){h+=`<p class="note">Aradığın vali geldi: <b>${esc2(M.aday155.ad)}</b>, seviye ${M.aday155.lvl}. Atarsan şehir kendini yönetmeye başlar.</p><div class="chips"><button class="chip" data-a="krl" data-t="v155" data-k="ata" data-c="${c}" ${mesgul?'disabled':''}>✅ ${esc2(M.aday155.ad)} valiliğe atansın<small>Şehir özerk olur: huzur, garnizon ve savunma kendiliğinden yürür.</small></button><button class="chip" data-a="krl" data-t="v155" data-k="red" data-c="${c}">↩ Başka vali ara<small>Bu adayı gönder.</small></button></div>`;}
 else if(M.ara155&&M.ara155>S.gun){h+=`<p class="note">🔎 Vali aranıyor; haberciler diyar diyar dolaşıyor. ${M.ara155-S.gun} gün sonra aday gelecek.</p>`;}
 else{h+=`<p class="note">Şehrin valisi yok; huzur ve garnizonu sen elle toparlamak zorundasın, koalisyon baskınında şehir yalnız kalır.</p><div class="chips"><button class="chip" data-a="krl" data-t="v155" data-k="ara" data-c="${c}" ${mesgul||S.para<VALI_UCRET?'disabled':''}>🔎 Vali ara (${VALI_UCRET} akçe)<small>${ARA_GUN} gün sürer. Gelen aday seviye 1–3; siyaset becerin yüksekse daha iyi biri çıkar.</small></button></div>`;}
 return h;}
const _yh=yonetimHTML;
yonetimHTML=function(c){let h=_yh.apply(this,arguments);
 try{if(typeof h==='string'&&S.mulk&&S.mulk[c])h+=`<div class="sec">${valiHTML(c)}</div>`;}catch(e){console.error('v155',e);}return h;};
const _pc=panelIcerik;
PANEL_EK.push({k:'lord',yer:'son',f:()=>((UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu')?beyHTML(S.sehir):''});
/* günlük döngü: vali özerkliği + beylerin tutumu */
const _mg=mulkGun;
mulkGun=function(){
 try{const hafta=S.gun%7===0;
  if(hafta)Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(!M||!M.vali)return;const lv=M.vali.lvl||1;
   if(M.huzur<60)M.huzur=cl(M.huzur+2+lv,0,100);else if(M.huzur>85)M.huzur=85;
   const hed=60+CITY_EK[c].b*45+lv*20;if(M.garnizon<hed)M.garnizon=Math.min(hed,M.garnizon+4+lv*3);
   if(M.vergi!=='orta'&&M.huzur<40)M.vergi='dusuk';
   try{S.para+=Math.round(mulkGelir(c)*0.06*lv);}catch(e){}});
  Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(M&&M.ara155&&!M.aday155&&S.gun>=M.ara155){M.aday155=adayUret(c);M.ara155=0;haber(`🔎 ${CITIES[c].ad} için aranan vali geldi: ${M.aday155.ad}. Saraydan atayabilirsin.`);}});
  gunBey();
 }catch(e){console.error('mg155',e);}
 return _mg.apply(this,arguments);};
const _mes=mesruiyet;
mesruiyet=function(){const r=_mes.apply(this,arguments);if(!r)return r;let ek=0;try{const d=D();ek=BEY.filter(b=>d.bey[b.id].du==='bizde').length*2;}catch(e){}return Math.min(100,r+ek);};

/* ---------- 2) savaş beyleri ---------- */
function gunBey(){const d=D();
 BEY.forEach(b=>{const s=d.bey[b.id];
  if(S.gun%25===0&&s.il>0&&s.du==='serbest')s.il=Math.max(0,s.il-1);
  if(s.gor&&S.gun>=s.gor.bit){/* zar yok: aranız bozulmadıysa ve hâlâ serbestse işi bitirir */const ok=s.il>=10&&s.du==='serbest';const g=s.gor;s.gor=null;
   if(ok){s.il=Math.min(100,s.il+10);S.para+=g.odul;try{itibarEkle(3);}catch(e){}haber(`📜 ${b.ad} verdiğin görevi tamamladı: ${g.ad}. +${g.odul} akçe, ilişki +10.`);}
   else{s.il=Math.max(0,s.il-3);haber(`📜 ${b.ad} işi yarıda bıraktı: ${g.ad}. Aranız bozulunca adamlarını geri çekti, ilişki −3.`);}}
  if(s.du==='bizde'&&S.gun%7===0&&Object.keys(S.mulk||{}).length){S.para+=b.gel;}
  if(s.du==='serbest'&&S.gun-s.gunBas>=60){
   if(s.uyar){ if(s.il>=25){s.uyar=0;haber(`🤝 ${b.ad} fikrini değiştirdi; elçini görünce seninle kalmaya karar verdi.`);}
    else if(S.gun>=s.uyar){const k=b.k;s.du='vasal:'+k;s.uyar=0;haber(`⚔ ${b.ad} (${b.tur}, ${b.ask} atlı) ${KB(k)} hizmetine girdi. Artık o devletin gücünü artırıyor; geri çekmek için para ve ilişki gerekir.`);}}
   else if(S.gun%30===0&&s.il<25&&Math.random()<.35){s.uyar=S.gun+15;haber(`🕊 Bir elçi haber getirdi: ${b.ad}, ${KB(b.k)} ile görüşüyor. 15 gün içinde ilişkini 25'in üstüne çıkarmazsan o tarafa geçecek.`);}}
 });}
function beyGuc(du){const d=D();return BEY.filter(b=>d.bey[b.id].du===du).reduce((a,b)=>a+b.ask,0);}
const SAY=()=>Object.keys(S.mulk||{}).length;
function beyHTML(c){const d=D(),L=BEY.filter(b=>b.c===c);if(!L.length)return '';const mesgul=!!S.aktif;
 let h='<div class="sec"><h4>⚔ Savaş beyleri</h4></div>';
 L.forEach(b=>{const s=d.bey[b.id];
  const durum=s.du==='bizde'?'🏳 Devletinde':s.du.startsWith('vasal:')?'⛓ '+KB(s.du.slice(6))+' hizmetinde':'🗡 Serbest';
  h+=`<div class="sec"><p class="note"><b>${esc2(b.ad)}</b> · ${esc2(b.tur)} · ${b.ask} atlı · ${durum}${s.uyar?' · ⚠ başka devlete geçmek üzere':''}</p>
  <div class="sk"><span>İlişki</span><span class="bar"><i style="width:${Math.max(0,s.il)}%;background:${s.il>=60?'#6fd18a':s.il>=25?'#d4a84b':'#b3261e'}"></i></span><b>${s.il}</b></div>`;
  if(s.du==='serbest'){
   const hz=S.gun-s.son>=10,gz=!s.gor;
   h+=`<div class="chips"><button class="chip" data-a="krl" data-t="b155" data-k="hediye" data-n="${b.id}" ${mesgul||S.para<150||!hz?'disabled':''}>🎁 Hediye (150 akçe)<small>İlişki +8. ${hz?'':'10 günde bir.'}</small></button>
   <button class="chip" data-a="krl" data-t="b155" data-k="ziyafet" data-n="${b.id}" ${mesgul||S.para<400||S.gun-s.hed<15?'disabled':''}>🍖 Ziyafet ver (400 akçe)<small>İlişki +15. 15 günde bir.</small></button>
   <button class="chip" data-a="krl" data-t="b155" data-k="gorev" data-n="${b.id}" ${mesgul||!gz||s.il<10?'disabled':''}>📜 ${s.gor?'Görevde: '+(s.gor.bit-S.gun)+' gün':'Görev ver'}<small>${s.il<10?'İlişki 10 olunca görev alır.':'5 gün sürer; ödül para ve ilişki +10.'}</small></button>
   ${S.devlet&&SAY()>=1?`<button class="chip" data-a="krl" data-t="b155" data-k="kat" data-n="${b.id}" ${mesgul||(s.il<60&&S.para<1500)?'disabled':''}>🏳 Devlete kat<small>${s.il>=60?'İlişkin yüksek; yemin eder. Ordun ve meşruiyetin artar.':'İlişki 60 altında: 1500 akçeye ikna olur.'}</small></button>`:'<p class="note">Kendi devletini kurunca onu hizmetine katabilirsin.</p>'}</div>`;}
  else if(s.du.startsWith('vasal:')){h+=`<div class="chips"><button class="chip" data-a="krl" data-t="b155" data-k="cek" data-n="${b.id}" ${mesgul||S.para<2500||s.il<20?'disabled':''}>💰 Parayla geri çek (2500 akçe)<small>${s.il<20?'İlişki en az 20 olmalı.':'Yeminini bozdurur, sana döner.'}</small></button></div>`;}
  h+='</div>';});
 return h;}
/* ---------- 3) güç dengesi sekmesi ---------- */
function gucK(k){let g=0;Object.keys(CITIES).forEach(c=>{if(sahipOf(c)===k){try{g+=CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){}}});g+=beyGuc('vasal:'+k)*0.35;return Math.round(g);}
function gucO(){let g=0;Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];g+=CITY_EK[c].b*30+(M.garnizon||0)*0.25;});g+=orduSay()*0.35;g+=beyGuc('bizde')*0.35;try{const y=S.yeralti||{};Object.keys(y.lider||{}).forEach(c=>{if(y.lider[c]&&y.cete&&y.cete[c])g+=y.cete[c].n*0.2;});}catch(e){}return Math.round(g);}
function gucHTML(){const L=[];Object.keys(KUL_AD).forEach(k=>{if(k==='oyuncu')return;L.push({ad:KB(k),k,g:gucK(k)});});
 const o={ad:S.devlet?S.devlet.ad:'Sen',k:'oyuncu',g:gucO()};L.push(o);L.sort((a,b)=>b.g-a.g);const mx=Math.max(1,...L.map(x=>x.g));const sira=L.findIndex(x=>x.k==='oyuncu')+1;
 const d=D(),bz=BEY.filter(b=>d.bey[b.id].du==='bizde'),se=BEY.filter(b=>d.bey[b.id].du==='serbest'),va=BEY.filter(b=>d.bey[b.id].du.startsWith('vasal:'));
 let h=`<div class="sec"><h4>⚖ Güç dengesi</h4>${L.map(x=>`<div class="sk"><span>${x.k==='oyuncu'?'👑 ':''}${esc2(x.ad)}</span><span class="bar"><i style="width:${Math.round(x.g/mx*100)}%;background:${x.k==='oyuncu'?'#d4a84b':(KUL_RENK[x.k]||'#888')}"></i></span><b>${x.g}</b></div>`).join('')}
 <p class="note">${sira===L.length?'En zayıf devlet sensin. Büyüklerin gözünde bir sınır beyi gibisin; lordları ve savaş beylerini yanına çek, şehirlerini valilere bırakıp ordunu büyüt.':sira<=2?'Dengeyi lehine çevirdin; rakipler artık seni hesaba katıyor.':`Güç sıran ${sira}/${L.length}. Güç şehirlerin değerinden, garnizonlardan, ordundan ve devletindeki beylerden oluşur.`}</p></div>
 <div class="sec"><h4>🗡 Savaş beyleri</h4><p class="note">Devletinde ${bz.length} bey (${bz.reduce((a,b)=>a+b.ask,0)} atlı) · serbest ${se.length} · başka devlette ${va.length}. Beyler kendi şehirlerinin lord salonunda bulunur; ilişkiyi hediye, ziyafet ve görevle yükselt.</p>
 ${bz.map(b=>`<p class="note">🏳 <b>${esc2(b.ad)}</b> · ${b.ask} atlı · haftada ${b.gel} akçe</p>`).join('')}
 ${va.map(b=>`<p class="note">⛓ ${esc2(b.ad)} → ${KB(d.bey[b.id].du.slice(6))}</p>`).join('')}</div>`;
 try{if(window.__y155)h+=window.__y155.gucYer();}catch(e){}
 return h;}
const _kh=krallikHTML;
krallikHTML=function(){const sek=UI.krlSek||'ozet';
 if(sek!=='guc'){let h=_kh.apply(this,arguments);if(typeof h==='string'&&h.indexOf('data-k="guc"')<0)h=h.replace(/<button class="(on|)" data-a="krlSek" data-k="hanedan">/,(m)=>'<button class="" data-a="krlSek" data-k="guc">⚖ Güç</button>'+m);return h;}
 const T=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['guc','⚖','Güç'],['hanedan','👪','Hanedan']];krl();
 return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${T.map(([k,i,a])=>`<button class="${sek===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${gucHTML()}</div>`;};
/* ---------- tıklama ---------- */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='v155'){if(S.aktif)return true;const c=d.c||S.sehir,M=S.mulk&&S.mulk[c];if(!M)return true;
  if(d.k==='ara'){if(S.para<VALI_UCRET||M.vali||M.ara155>S.gun)return true;S.para-=VALI_UCRET;M.ara155=S.gun+ARA_GUN;sonKart(`${CITIES[c].ad} için vali aranıyor. ${ARA_GUN} gün sonra aday gelecek.`,[['💰 −'+VALI_UCRET+' akçe',false]]);}
  else if(d.k==='ata'&&M.aday155&&!M.vali){M.vali=M.aday155;M.aday155=null;try{lordUygula();}catch(e){}sonKart(`${M.vali.ad} ${CITIES[c].ad} valisi oldu. Şehir artık kendini yönetiyor.`,[['🏛 Özerk idare başladı',true]]);}
  else if(d.k==='red'){M.aday155=null;M.ara155=0;sonKart('Aday gönderildi. İstersen yeni bir vali arat.',[]);}
  try{kaydet();}catch(e){}render();return true;}
 if(a==='krl'&&d&&d.t==='b155'){if(S.aktif)return true;const bb=BY(d.n);if(!bb)return true;const dd=D(),s=dd.bey[bb.id],p=snap();let m=null,ch=[];
  if(d.k==='hediye'&&S.para>=150&&S.gun-s.son>=10&&s.du==='serbest'){S.para-=150;s.il=Math.min(100,s.il+8);s.son=S.gun;m=`${bb.ad} hediyeni kabul etti; “Kılıcım sana yabancı değil.”`;ch=fark(p).concat([['🤝 İlişki +8',true]]);}
  else if(d.k==='ziyafet'&&S.para>=400&&S.gun-s.hed>=15&&s.du==='serbest'){S.para-=400;s.il=Math.min(100,s.il+15);s.hed=S.gun;m=`${bb.ad} sofranda uzun uzun savaş hikâyeleri anlattı. Adamları da seni anacak.`;ch=fark(p).concat([['🤝 İlişki +15',true]]);}
  else if(d.k==='gorev'&&!s.gor&&s.il>=10&&s.du==='serbest'){const G=[['Kervan yolunu temizlemek',120],['Haydut kampını dağıtmak',180],['Sınır karakolunu tutmak',240]];const g=G[Math.floor(S.gun/5)%G.length];s.gor={ad:g[0],odul:g[1],bit:S.gun+5};m=`${bb.ad} senin için yola çıktı: ${g[0]}. Beş gün sonra sonucu öğreneceksin.`;ch=[['📜 Görev başladı',true]];}
  else if(d.k==='kat'&&S.devlet&&SAY()>=1&&s.du==='serbest'&&(s.il>=60||S.para>=1500)){if(s.il<60)S.para-=1500;s.du='bizde';const n=Math.round(bb.ask*0.4);S.ordu=S.ordu||{};S.ordu.akinci=(S.ordu.akinci||0)+n;try{orduSay();}catch(e){}try{itibarEkle(30);}catch(e){}m=`${bb.ad} yemin etti ve devletine katıldı. ${n} akıncı ordunda; haftada ${bb.gel} akçe haraç getirecek.`;ch=fark(p).concat([['🏳 Devlete katıldı',true]]);haber(`🏳 ${bb.ad} devletine katıldı.`);}
  else if(d.k==='cek'&&String(s.du).startsWith('vasal:')&&S.para>=2500&&s.il>=20){S.para-=2500;s.du='serbest';s.il=Math.min(100,s.il+5);s.gunBas=S.gun;m=`${bb.ad} yeminini bozdu ve sana döndü.`;ch=fark(p);}
  if(m){sonKart(m,ch);try{kaydet();}catch(e){}render();}return true;}
 return _kt.apply(this,arguments);};
window.__d155={BEY,D,gunBey,gucK,gucO,valiHTML,beyHTML,gucHTML,adayUret};
})();




/* ADIM 155b: yer altı etkileşimleri — han, lord, kadınlar, rakip baronlar ve elçi */
(function(){
if(typeof window==='undefined'||window.__yer155)return;window.__yer155=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const RIV=[
 {id:'kor',ad:'Kör Hasan',c:'istanbul',ik:'🗡',tur:'Haliç limanının baronu'},
 {id:'capo',ad:'Capo Bernardo',c:'venedik',ik:'🎭',tur:'Venedik kanallarının baronu'},
 {id:'ilya',ad:'Beyaz Ilya',c:'moskova',ik:'🐺',tur:'Moskova pazarlarının baronu'},
 {id:'sahk',ad:'Şahkulu',c:'tebriz',ik:'🔥',tur:'Tebriz kervansaraylarının baronu'},
 {id:'nogay',ad:'Kuyruklu Nogay',c:'bahcesaray',ik:'🐎',tur:'bozkır kaçakçılarının başı'},
 {id:'hans',ad:'Kızıl Hans',c:'nurnberg',ik:'⚒',tur:'Nürnberg loncalarının gölge reisi'}
].filter(r=>typeof CITIES!=='undefined'&&CITIES[r.c]);
const Z=()=>{const z=S.y155=S.y155||{};z.stat=z.stat||{puskur:0,basildi:0,elci:0,cevapsiz:0};z.kilit=z.kilit||{};z.kor=z.kor||{};z.rak=z.rak||{};z.sonE=z.sonE||0;z.kd=z.kd||[];z.esik=z.esik||0;RIV.forEach(r=>{z.rak[r.id]=z.rak[r.id]||{du:'yok',il:0,sonSal:-99,sal:0};});return z;};
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const led=()=>Object.keys(Y().lider).filter(c=>Y().lider[c]&&CITIES[c]&&!own(c));
const korB=()=>window.__bk99?window.__bk99.kor():500;/* Büyük Baron yarısını öder */
const hepN=()=>Object.keys(Y().lider).filter(c=>Y().lider[c]&&CITIES[c]).length;/* unvanda kendi şehrindeki çete de sayılır */
const unvan=n=>n>=7?'Yeraltı Kralı':n>=5?'Büyük Baron':n>=3?'Yeraltı Baronu':n>=1?'Mahalle patronu':'';
function haber(m){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});}catch(e){}try{akisEkle(m,'dunya');}catch(e){}try{toast(m.slice(0,70));}catch(e){}}
function sonKart(metin,chg){try{S.son={metin,chg:chg||[]};}catch(e){}}

/* ---------- 1) han: çete kanı ve aranma işleri kapatır ---------- */
function hanKapali(c){const z=Z(),y=Y();
 if((z.kilit[c]||0)>S.gun)return {ned:'kan',gun:z.kilit[c]-S.gun,m:`Hancı çete kanı yüzünden seni görmezden geliyor. ${z.kilit[c]-S.gun} gün iş vermeyecek.`};
 if(y.heat>=60)return {ned:'ara',gun:0,m:`Hancı gözünü senden ayırmıyor: aranman ${Math.round(y.heat)}. Başka şehre geç, burada aranma 60'ın altına inene kadar iş vermez.`};
 return null;}
const _gk=gorevKabul;
gorevKabul=function(id){try{const k=hanKapali(S.sehir);if(k){toast(k.m);return null;}}catch(e){console.error('h155',e);}return _gk.apply(this,arguments);};
const _db=duelloBaslat;
duelloBaslat=function(o){const r=_db.apply(this,arguments);
 try{const t=S.duello&&S.duello.tip;if(t&&/^cete|^meydan/.test(t)&&!(S.duello.k155)){S.duello.k155=1;const z=Z(),c=S.sehir;const yeni=!((z.kilit[c]||0)>S.gun);z.kilit[c]=S.gun+20;if(yeni)toast('Çete kanı döküldü; hancı 20 gün iş vermeyecek.');}}catch(e){console.error('d155',e);}
 return r;};

/* ---------- 2) lordlar ---------- */
function lordTutum(c){const il=(S.lordIliski&&S.lordIliski[c])||0,z=Z(),y=Y();
 if((z.kor[c]||0)>S.gun)return ['Koruma altında','#6a8ad0','Subaşı gözünü yumuyor; sana dokunmuyor.'];
 if(__ar99.oku(c)>=70)return ['Düşman','#b3261e','Çetenin her yerde konuşuluyor; haftada ilişkin −3 düşer.'];
 if(__ar99.oku(c)>=40)return ['Gözlüyor','#d4a84b','Karanlık işlerin kulağına gidiyor; haftada ilişkin −1 düşer.'];
 return ['Hoşgörülü','#6fd18a',led().length>=3?'Mahallede düzeni sen sağlıyorsun; lord bunu işine geldiği için görmezden geliyor (haftada +1).':'Şimdilik sessizsin.'];}
function lordBlok(c){const L=led();if(!L.length||own(c))return '';const t=lordTutum(c),z=Z(),kor=(z.kor[c]||0)>S.gun,mes=!!S.aktif;
 return `<div class="sec"><h4>🕯 Yeraltı ve ${esc2(CITY_EK[c].lord)}</h4><p class="note">Lordun sana tutumu: <b style="color:${t[1]}">${t[0]}</b>. ${t[2]}</p>
 <div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="koruma" data-c="${c}" ${mes||kor||S.para<korB()?'disabled':''}>🤫 Subaşıya koruma parası (${korB()} akçe)<small>${kor?(z.kor[c]-S.gun)+' gün koruma var.':'30 gün lord ve subaşı sana dokunmaz; aranma −8.'}</small></button></div></div>`;}

/* ---------- 3) günlük döngü ---------- */
const _mg=mulkGun;
mulkGun=function(){
 try{const z=Z(),y=Y(),L=led(),n=L.length;
  if(S.gun%7===3){
   // lordlar: aranma ve baronluğa göre ilişki
   L.forEach(c=>{if((z.kor[c]||0)>S.gun)return;const t=lordTutum(c)[0];const d=t==='Düşman'?-3:t==='Gözlüyor'?-1:(n>=3?1:0);if(d){S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+d,-100,100);}});
   // kadınlar: baronluk çekicidir, aranma korkutur
   const ok=n>=3&&__ar99.enCok(L)<60;
   try{const ys=S.yasak152=S.yasak152||{son:{},yasak:{},dost:{},deneme:0};ys.dost=ys.dost||{};
    if(ok){L.forEach(c=>{const lord=(CITY_EK[c]||{}).lord;for(let i=0;i<6;i++){const id=c+'|'+lord+'#'+i;if(!ys.dost[id]){ys.dost[id]=1;z.kd.push(id);}}});}
    else if(z.kd.length){z.kd.forEach(id=>{delete ys.dost[id];});z.kd=[];}
   }catch(e){}
   // savaş beyleri: maceracılar baronu sever, soylular aranmadan hoşlanmaz
   try{const d=S.d155&&S.d155.bey;if(d&&window.__d155){window.__d155.BEY.forEach(b=>{const s=d[b.id];if(!s||s.du!=='serbest')return;const sev=/Kondotyer|Landsknecht|Korsan|Kazak|Akıncı|Uskok|Galeri|Levent|Sefil|Stradiot|Tatar|Nogay|Aşiret|Hugenot|Atlı|Mürid/.test(b.tur);
     let dl=0;if(sev&&(n>=3||(y.lider[b.c])))dl=1;else if(!sev&&__ar99.oku(b.c)>=40)dl=__ar99.oku(b.c)>=70?-2:-1;if(dl)s.il=cl(s.il+dl,0,100);});}}catch(e){}
   // fethedilmiş şehirlerde elde tutulan çeteler: gölge vergi ve kanunsuz hükümdar
   try{Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c],C=y.cete[c];if(!M||!y.lider[c]||!C)return;const g=Math.round(C.n*3);S.para+=g;if(__ar99.oku(c)>=80)M.huzur=cl(M.huzur-2,0,100);else if(M.huzur<70)M.huzur=cl(M.huzur+1,0,100);});}catch(e){}
   // rakip baronlarla ittifak payı
   RIV.forEach(r=>{const R=z.rak[r.id];if(R.du==='dost'&&__ar99.enCok(L)<80){S.para+=50;}});
  }
  // koruma süresi dolunca temizle
  Object.keys(z.kor).forEach(c=>{if(z.kor[c]<=S.gun)delete z.kor[c];});
  // koruma altındaki şehirlerde aranma yavaşça düşer
  if(S.gun%5===0)Object.keys(z.kor).forEach(c=>__ar99.ekle(c,-1));
  // elçi tetikleyici: namı yayılmış baron (en az 2 şehirde lider, saygı 100+)
  if(!z.bek&&n>=2&&y.saygi>=100){
   if(!z.esik)z.esik=S.gun+10+Math.floor(Math.random()*16);
   else if(S.gun>=z.esik&&S.gun>=z.sonE){const adaylar=RIV.filter(r=>z.rak[r.id].du==='yok');
    if(adaylar.length){const r=adaylar[Math.floor(Math.random()*adaylar.length)];z.stat.elci++;z.bek={r:r.id,gel:S.gun,bit:S.gun+15};z.sonE=S.gun+45;z.esik=0;
     haber(`📨 ${r.ad} (${r.tur}) bir elçi yolladı. Cevabı için 15 günün var; arka sokaklardan elçiyi dinle.`);
     try{S.hikayeKart={varis:'bilgi',baslik:'Elçi · '+r.ad,satir:[`Gece yarısı kapına kapalı bir fayton durdu. İçinden ${ekTR(r.ad,'in')} adamı indi.`,`“Adın ${CITY_EK[r.c]?CITIES[r.c].ad:r.c} sokaklarına kadar ulaştı. Efendim seninle konuşmak istiyor.”`,'Arka sokaklar panelinde elçinin teklifini göreceksin. Acele etme, ama çok da bekleme.'],dugme:'Elçiyi dinle'};}catch(e){}}}}
  // elçiye cevap verilmediyse
  if(z.bek&&S.gun>=z.bek.bit){const r=RIV.find(x=>x.id===z.bek.r),R=z.rak[z.bek.r];z.stat.cevapsiz++;R.du='dusman';R.il=-30;z.bek=null;haber(`📨 ${r.ad} elçisine cevap alamadı; bunu hakaret saydı. Artık seni düşman biliyor.`);}
  // düşman baronların baskınları
  if(S.gun%30===10)RIV.forEach(r=>{const R=z.rak[r.id];if(window.__bk99){window.__bk99.baskin(r,R);return;}if(R.du==='dusman'&&L.length){const c=L[Math.floor(Math.random()*L.length)],C=y.cete[c]||{n:10};R.sal++;
    if(C.n>=18+R.sal*2){z.stat.puskur++;y.saygi+=5;R.il=Math.min(50,R.il+15);if(Math.random()<.4){R.du='baris';R.sal=0;haber(`🛡 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'de')} püskürtüldü; baron barış istedi.`);}else haber(`🛡 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'ye')} saldırdı; çeten püskürttü (saygı +5).`);}
    else{z.stat.basildi++;if(y.cete[c])y.cete[c].n=Math.max(3,Math.round(C.n*.75));const ceza=Math.min(S.para,300);S.para-=ceza;__ar99.ekle(c,8);haber(`💥 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'de')} çeteni bastı: adamların azaldı, ${ceza} akçe gitti.`);}}});
 }catch(e){console.error('mg155y',e);}
 return _mg.apply(this,arguments);};

const _mes=mesruiyet;
mesruiyet=function(){const r=_mes.apply(this,arguments);if(!r)return r;let ek=0;try{const yy=Y();{const n=Object.keys(S.mulk||{}).filter(c=>yy.lider[c]&&__ar99.oku(c)>=60).length;if(n)ek=-Math.min(10,n*2);}}catch(e){}return Math.max(0,r+ek);};
const _fe=fethet;
fethet=function(c){const r=_fe.apply(this,arguments);
 try{const y=Y(),M=S.mulk&&S.mulk[c],C=y.cete[c];if(M){
  if(y.lider[c]&&C){const k=Math.round(C.n*0.5);M.garnizon+=k;M.huzur=cl(M.huzur+10,0,100);haber(`🕯 ${ekTR(CITIES[c].ad,'in')} çetesi senin adamların; kapıları açtılar. Garnizon +${k}, huzur +10.`);}
  else if(C&&C.n>=12){M.huzur=cl(M.huzur-10,0,100);__ar99.ekle(c,5);haber(`🕯 ${ekTR(CITIES[c].ad,'in')} çeteleri yeni sahibe karşı: huzur −10, aranma +5. Çete liderini devirmeden şehir rahat etmez.`);}}}catch(e){console.error('f155',e);}
 return r;};
/* ---------- 4) arka sokak paneli: durum + elçi ---------- */
function durumHTML(){const z=Z(),y=Y(),L=led(),n=L.length,mes=!!S.aktif;
 let h='<div class="sec"><h4>🕯 Yeraltı durumu</h4>';
 h+=`<p class="note">${hepN()?`<b>${unvan(hepN())}</b> · ${hepN()} şehirde çete lideri`:'Henüz bir çetenin başında değilsin.'} · aranma ${Math.round(y.heat)} · saygı ${y.saygi}</p>`;
 const kad=n>=3&&__ar99.enCok(led())<60;
 h+=`<p class="note">👩 Saray hanımlarının sana ilgisi: <b>${kad?'artıyor (baronluk onları etkiliyor)':n>=3?'korkuyorlar (aranman çok yüksek)':'yok (3 şehirde lider olunca başlar)'}</b>.</p>`;
 h+=`<p class="note">🏛 Han: <b>${hanKapali(S.sehir)?'iş vermiyor':'açık'}</b>.</p>`;
 {const rv=RIV.find(r=>r.c===S.sehir);if(rv){const R=z.rak[rv.id];h+=R.du==='yok'?`<p class="note">👁 ${rv.ik} Bu şehrin sokaklarında ${esc2(rv.tur)} diye biri anılıyor; henüz seninle tanışmadı.</p>`:`<p class="note">👁 ${rv.ik} ${esc2(rv.ad)} bu şehrin baronu (${{dost:'ortağın',dusman:'düşmanın',baris:'barışta'}[R.du]}).</p>`;}}
 if(z.bek){const r=RIV.find(x=>x.id===z.bek.r),k=z.bek.bit-S.gun;
  h+=`<p class="note">📨 <b>${r.ik} ${esc2(r.ad)}</b> elçisi bekliyor (${k} gün). “Efendim seninle ya ortak çalışmak ya da hesaplaşmak istiyor.”</p>
  <div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="ittifak" ${mes||S.para<600?'disabled':''}>🤝 Ortaklık öner (600 akçe)<small>Haftada +50 akçe pay; baskın yapmaz.</small></button>
  <button class="chip" data-a="krl" data-t="r155" data-k="haracver" ${mes||S.para<300?'disabled':''}>💰 Hatır parası (300 akçe)<small>Gerginlik düşer; ama dost olmaz, sonra yine gelebilir.</small></button>
  <button class="chip savasac" data-a="krl" data-t="r155" data-k="ret" ${mes?'disabled':''}>⚔ Reddet<small>Düşman olur; ayda bir adamlarını yollar. Çeten güçlüyse püskürtürsün.</small></button></div>`;}
 RIV.forEach(r=>{const R=z.rak[r.id];if(R.du==='yok')return;const d={dost:'🤝 ortak',dusman:'⚔ düşman',baris:'🕊 barış'}[R.du]||R.du;h+=`<p class="note">${r.ik} ${esc2(r.ad)} · ${d}</p>`;});
 return h+'</div>';}
const _pc=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(typeof h==='string'){
  if(k==='arka'){h+=durumHTML();}
  else if(k==='han'){const q=hanKapali(S.sehir);if(q){const mes=!!S.aktif;h=`<div class="sec"><h4>⛔ Hancı iş vermiyor</h4><p class="note">${q.m}</p>${q.ned==='kan'?`<div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="hanci" ${mes||S.para<400?'disabled':''}>🤫 Hancının ağzını kapat (400 akçe)<small>Hancı kanı unutur; işler yeniden açılır.</small></button></div>`:''}</div>`+h;}}
  else if(k==='lord'&&(UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu'){h+=lordBlok(S.sehir);}
 }}catch(e){console.error('p155',e);}
 return h;}});

/* ---------- 5) tıklama ---------- */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='r155'){if(S.aktif)return true;const z=Z(),y=Y(),p=snap();let m=null,ch=[];
  if(d.k==='koruma'){const c=d.c||S.sehir;if(S.para>=korB()&&!((z.kor[c]||0)>S.gun)){S.para-=korB();z.kor[c]=S.gun+30;__ar99.ekle(c,-8);m=`${CITY_EK[c].lord} adına subaşıya koruma parası gönderdin. 30 gün kimse sana dokunmayacak.`;ch=fark(p).concat([['🛡 Koruma 30 gün',true]]);}}
  else if(d.k==='hanci'){const c=S.sehir;if(S.para>=400&&(z.kilit[c]||0)>S.gun){S.para-=400;z.kilit[c]=0;m='Hancının eline birkaç akçe sıkıştırdın; kan lekesi unutuldu. İşler yeniden açıldı.';ch=fark(p);}}
  else if(z.bek&&['ittifak','haracver','ret'].indexOf(d.k)>=0){const r=RIV.find(x=>x.id===z.bek.r),R=z.rak[r.id];
   if(d.k==='ittifak'&&S.para>=600){S.para-=600;R.du='dost';R.il=40;m=`${r.ad} ile ortaklık kurdun; adamları sokaklarda sana yol veriyor. Haftada 50 akçe pay gelecek.`;ch=fark(p).concat([['🤝 Ortaklık',true]]);}
   else if(d.k==='haracver'&&S.para>=300){S.para-=300;R.du='baris';R.il=10;m=`${r.ad} hatır parasını kabul etti; şimdilik barış var.`;ch=fark(p);}
   else if(d.k==='ret'){R.du='dusman';R.il=-40;m=`${ekTR(r.ad,'in')} elçisi kapıdan çevrildi. Baron bunu unutmayacak; adamları ayda bir gelecek.`;ch=[['⚔ Düşman edindin',false]];}
   if(m)z.bek=null;}
  if(m){sonKart(m,ch);try{kaydet();}catch(e){}render();}return true;}
 return _kt.apply(this,arguments);};
function gucYer(){const z=Z(),y=Y(),L=Object.keys(y.lider).filter(c=>y.lider[c]);
 let h='<div class="sec"><h4>🕯 Yeraltı gücü</h4>';
 h+=`<p class="note">${L.length?`<b>${unvan(L.length)}</b> · ${L.length} şehirde çete lideri (${L.map(c=>CITIES[c].ad+(own(c)?' ★':'')).join(', ')}) · toplam ${L.reduce((a,c)=>a+((y.cete[c]||{}).n||0),0)} adam`:'Henüz çete liderliğin yok.'} · aranma ${Math.round(y.heat)}.</p>`;
 if(L.some(own))h+=`<p class="note">★ Fethettiğin şehirdeki çeteler haftalık gölge vergi (adam başı 3 akçe) getirir; aranma 60'ın üstündeyse meşruiyetin düşer, 80'in üstündeyse o şehirlerde huzur kaybolur.</p>`;
 const bil=RIV.filter(r=>z.rak[r.id].du!=='yok');
 h+=bil.length?bil.map(r=>{const R=z.rak[r.id];return `<p class="note">${r.ik} <b>${esc2(r.ad)}</b> · ${CITIES[r.c].ad} · ${esc2(r.tur)} · ${{dost:'🤝 ortak',dusman:'⚔ düşman',baris:'🕊 barış'}[R.du]}</p>`;}).join(''):'<p class="note">Namın yayıldıkça rakip baronlar sana elçi yollar; tanıştıkların burada görünür.</p>';
 return h+'</div>';}
window.__y155={RIV,Z,led,hanKapali,lordTutum,durumHTML,unvan,gucYer};
})();

