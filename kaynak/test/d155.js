let sd=5;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,CITIES,panelIcerik,gunIsle,mulkGun,krallikHTML,yonetimHTML,mulkler,fethet,mesruiyet,krl,orduSay}');
const G=__;let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;}else{bad++;console.log('✗',m);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'edirne'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S,D=window.__d155;T(!!D,'modül yüklü');T(D.BEY.length>=14,'bey sayısı '+D.BEY.length);
S.hikayeKart=null;S.para=20000;S.itibar=900;
// lord paneli beyleri gösteriyor mu
S.sehir='edirne';S.panel='lord';S.kabulIzin=S.kabulIzin||{};S.kabulIzin.edirne=S.gun;
let h=G.panelIcerik('lord');T(/Savaş beyleri/.test(h)&&/Malkoçoğlu/.test(h),'lord salonunda bey var');
T(/data-t="b155" data-k="hediye"/.test(h),'hediye butonu');
const b=S.d155.bey.malkoc;const il0=b.il;
click({a:'krl',t:'b155',k:'hediye',n:'malkoc'});T(S.d155.bey.malkoc.il===il0+8,'hediye +8 → '+S.d155.bey.malkoc.il);
click({a:'krl',t:'b155',k:'hediye',n:'malkoc'});T(S.d155.bey.malkoc.il===il0+8,'hediye bekleme');
click({a:'krl',t:'b155',k:'ziyafet',n:'malkoc'});T(S.d155.bey.malkoc.il===il0+23,'ziyafet +15');
click({a:'krl',t:'b155',k:'gorev',n:'malkoc'});T(!!S.d155.bey.malkoc.gor,'görev başladı');
const p0=S.para;for(let i=0;i<7;i++){S.hikayeKart=null;G.gunIsle();}
T(!S.d155.bey.malkoc.gor,'görev bitti');
// devlete kat: devlet yokken kat butonu yok
h=G.panelIcerik('lord');T(!/data-k="kat"/.test(h),'devlet yokken kat yok');
// 3 şehir ve devlet
S.sahip=S.sahip||{};['bursa','selanik','ankara'].forEach(c=>{G.fethet(c);});S.devlet={ad:'Test Devleti'};S.hikayeKart=null;
h=G.panelIcerik('lord');T(/data-k="kat"/.test(h),'devletle kat butonu');
const mes0=G.mesruiyet(),ord0=G.orduSay();
click({a:'krl',t:'b155',k:'kat',n:'malkoc'});T(S.d155.bey.malkoc.du==='bizde','katıldı');T(G.mesruiyet()>=mes0+1,'meşruiyet arttı '+mes0+'→'+G.mesruiyet());T(G.orduSay()>ord0,'ordu arttı');
// güç sekmesi
S.ekran='oyun';S.mod='sehir';S.sehir='bursa';G.UI.krlSek='guc';let g=G.krallikHTML();T(/Güç dengesi/.test(g)&&/Savaş beyleri/.test(g)&&/Test Devleti/.test(g),'güç sekmesi');
T(/data-k="guc"/.test((G.UI.krlSek='ozet',G.krallikHTML())),'sekme çubuğunda güç');
// vali
S.sehir='bursa';S.panel='saray';let y=G.yonetimHTML('bursa');T(/Vali ara/.test(y),'vali ara butonu');
const pa=S.para;click({a:'krl',t:'v155',k:'ara',c:'bursa'});T(S.para===pa-300&&S.mulk.bursa.ara155>S.gun,'vali arama başladı');
for(let i=0;i<8;i++){S.hikayeKart=null;for(const c in S.mulk)if(S.mulk[c])S.mulk[c].kusat=null;G.gunIsle();}
T(!!S.mulk.bursa.aday155,'aday geldi');
click({a:'krl',t:'v155',k:'ata',c:'bursa'});T(!!S.mulk.bursa.vali,'vali atandı');
S.mulk.bursa.huzur=20;S.mulk.bursa.garnizon=10;for(let i=0;i<70;i++){S.hikayeKart=null;S.kusatma=null;if(S.mulk.bursa)S.mulk.bursa.kusat=null;G.gunIsle();}
T(!S.mulk.bursa||S.mulk.bursa.huzur>=50,'özerk huzur toparladı '+(S.mulk.bursa&&S.mulk.bursa.huzur));T(!S.mulk.bursa||S.mulk.bursa.garnizon>=60,'garnizon toparlandı '+(S.mulk.bursa&&S.mulk.bursa.garnizon));
// serbest beylerin elçi uyarısı ve geçişi
console.error=(...a)=>console.log("CE",...a);if(S.mulk.bursa){S.mulk.bursa.garnizon=900;S.mulk.bursa.huzur=80;}const b2=S.d155.bey.mihal;{const g0=S.gun;G.gunIsle();console.log("delta",S.gun-g0);S.gun=g0;}b2.il=0;b2.du='serbest';b2.uyar=0;b2.gunBas=S.gun-100;let uyar=false,gecti=false;
for(let i=0;i<500;i++){S.hikayeKart=null;S.kusatma=null;if(S.mulk.bursa){S.mulk.bursa.kusat=null;S.mulk.bursa.garnizon=900;}G.gunIsle();if(b2.uyar)uyar=true;if(String(b2.du).startsWith('vasal:')){gecti=true;break;}}
T(uyar,'elçi uyarısı geldi');T(gecti,'ilişki düşükken bey başka devlete geçti');
// uyarı sonrası ilişki yükseltilirse kalır
const b3=S.d155.bey.kasim;Object.assign(b3,{il:0,du:'serbest',uyar:0});b3.gunBas=S.gun-100;let u3=false;
for(let i=0;i<500&&!u3;i++){S.hikayeKart=null;S.kusatma=null;G.gunIsle();if(b3.uyar)u3=true;}
if(u3){b3.il=40;for(let i=0;i<20;i++){S.hikayeKart=null;S.kusatma=null;G.gunIsle();}T(b3.du==='serbest'&&!b3.uyar,'ilişki yükselince bey kaldı');}else T(false,'kasım uyarı vermedi');
// geri çek
const b4=S.d155.bey.mihal;b4.il=30;S.para=9000;click({a:'krl',t:'b155',k:'cek',n:'mihal'});T(b4.du==='serbest','parayla geri çekildi');
// render hataları
try{G.render();T(true,'render');}catch(e){T(false,'render '+e.message);}
console.log('bey',D.BEY.length);console.log('TAMAM',ok,'HATA',bad);process.exit(bad?1:0);
