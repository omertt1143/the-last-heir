const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:true,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};const ids={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:i=>ids[i]||null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.btoa=s=>Buffer.from(s,'binary').toString('base64');global.atob=s=>Buffer.from(s,'base64').toString('binary');
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},set S(v){S=v},UI,CFG,render,gunIsle,CITIES,sehirSVG,servet,mulkler,emlakGun,EMLAK_TUR,mevsim,Z,savasBaslat}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
G.render();ok(app().includes('g2btn')&&app().includes('Yeni hayat'),'giriş ekranı');
click({a:'girisSek',k:'ayar'});ok(app().includes('temagrid')&&app().includes('Efsane'),'ayarlar sekmesi');click({a:'sk',i:3});ok(G.CFG.sk===3,'tema lale');click({a:'zorlukSet',k:'zor'});ok(G.CFG.zorluk==='zor','zorluk zor');
click({a:'girisSek',k:'nasil'});ok(app().includes('Yolun senin'),'nasıl oynanır');click({a:'girisSek',k:'ana'});
click({a:'yeni'});ok(G.S.zorluk==='zor','yeni oyun zorluğu');G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=60000;S.itibar=2000;
// bütün şehir görünümleri
let boz=[];for(const c in G.CITIES){const s=G.sehirSVG(c);if(/NaN|undefined/.test(s))boz.push(c);}ok(!boz.length,'44 şehir görünümü temiz '+boz.join(','));
S.sehir='istanbul';S.mod='sehir';S.panel=null;G.render();ok(app().includes('sehirsv')&&app().includes('ozetkart')&&app().includes('class="tiles"'),'şehir ekranı');
for(const sk of ['saray','mekan','mulk','carsi']){click({a:'sehirSek',k:sk});if(/NaN|undefined/.test(app()))throw 'bozuk '+sk;}ok(true,'sekmeler temiz');
click({a:'sehirSek',k:'mulk'});ok(app().includes('Çiftlik')&&app().includes('İskele'),'mülk listesi');
click({a:'emAl',k:'ciftlik',u:'bugday'});click({a:'emAl',k:'liman'});click({a:'emAl',k:'han'});ok(S.emlak.length===3,'3 mülk alındı');
const cf=S.emlak.find(e=>e.tur==='ciftlik');cf.kahya=true;
// bir yıl
const p0=S.para;for(let i=0;i<365;i++)G.gunIsle();console.log('1 yıl sonra: çiftlik ambarı',JSON.stringify(cf.depo),'liman top',S.emlak.find(e=>e.tur==='liman').top,'han top',S.emlak.find(e=>e.tur==='han').top);
ok(Object.values(cf.depo).some(n=>n>0),'hasat ambara girdi');S.mod='sehir';G.render();click({a:'sehirSek',k:'mulk'});click({a:'emSat',id:cf.id,g:cf.urun});ok(S.son&&S.son.metin.includes('satıldı'),'ambar satışı: '+S.son.metin);
click({a:'gemiAl'});ok(S.kervanlar.some(k=>k.gemi),'gemi alındı → '+S.kervanlar.find(k=>k.gemi).to);
click({a:'vakif',k:'cesme'});ok(S.vakif.istanbul.includes('cesme'),'çeşme');
// saray: borç, iltizam
S.lordIliski.edirne=40;S.sehir='edirne';G.render();click({a:'sehirSek',k:'saray'});ok(app().includes('borç ver')&&app().includes('iltizam'),'saray: borç ve iltizam');
click({a:'borcVer',n:1500});click({a:'iltizam'});ok(S.alacak.length===1&&S.iltizam.length===1,'borç ve iltizam alındı');const pb=S.para;for(let i=0;i<100;i++)G.gunIsle();console.log('100 gün sonra iltizam top',S.iltizam[0]&&S.iltizam[0].top,'alacak kalan',S.alacak.length,'rapor',S.raporlar.find(r=>r.m.includes('borcunu'))&&'ödendi');
// zafer yolları
click({a:'sekme',v:'defter'});ok(app().includes('Zafer yolları'),'defter zafer yolları');console.log('servet',G.servet());
S.para=200000;G.gunIsle();ok(S.zaferler&&S.zaferler.servet,'ekonomik zafer');ok(S.hikayeKart&&S.hikayeKart.baslik.includes('Ekonomik'),'zafer kartı');click({a:'hikayeKapat'});
// zorluk etkisi
G.savasBaslat({ad:'x',sayi:100});ok(S.savas.dusman.sayi===120,'zor: düşman ×1.2');S.savas=null;
// menü
click({a:'menu'});ok(el('#ovc').innerHTML.includes('Kayıt kodu'),'oyun içi menü');
// görseller
const sv=['istanbul','venedik','moskova','isfahan','paris','roma','viyana','bahcesaray'].map((c,i)=>G.sehirSVG(c).replace('<svg ',`<svg x="${(i%2)*370}" y="${Math.floor(i/2)*225}" width="360" height="215" `).replace(/id="(\w+)"/g,`id="$1${i}"`).replace(/url\(#(\w+)\)/g,`url(#$1${i})`)).join('');
fs.writeFileSync('gor/sv28.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="730" height="900"><style>.simgead{font-size:6px;font-family:Georgia,serif;fill:#2a1d0e;text-anchor:middle;font-style:italic}</style>${sv}</svg>`);
