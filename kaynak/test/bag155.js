const FILE=process.argv[2]||'tg.html';let sd=7;const rs=()=>{sd=11;};Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync(FILE,'utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,CITIES,gunIsle,panelIcerik,fethet,mesruiyet,krallikHTML,mulkler}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.ogretici=null;S.para=30000;S.itibar=2600;S.mod='sehir';S.ekran='oyun';S.ordu=S.ordu||{};S.ordu.sekban=100;
const sim=n=>{for(let i=0;i<n;i++){S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=500;G.gunIsle();}};
const R={};const Y=S.yeralti=S.yeralti||{};Y.heat=0;Y.saygi=50;Y.bilgi=Y.bilgi||{};Y.lider={};Y.cete={};
// 1) fetih + çete
Y.cete.bursa={n:20};Y.lider.bursa=true;rs();G.fethet('bursa');const a=S.mulk.bursa;R.fetih_liderli_garnizon_huzur=[a.garnizon,a.huzur];
Y.cete.edirne={n:20};Y.lider.edirne=false;rs();G.fethet('edirne');const b=S.mulk.edirne;R.fetih_liderisiz_cete_garnizon_huzur=[b.garnizon,b.huzur];
Y.cete.selanik={n:5};rs();G.fethet('selanik');const c=S.mulk.selanik;R.fetih_cetesiz_garnizon_huzur=[c.garnizon,c.huzur];
// 2) gölge vergi + huzur
S.devlet={ad:'T'};
const hafta=(lider)=>{Y.lider.bursa=lider;S.mulk.bursa.huzur=50;S.mulk.bursa.vali=null;Y.heat=10;const p0=S.para;S.gun=Math.ceil(S.gun/7)*7+3;rs();S.hikayeKart=null;G.gunIsle();return Math.round(S.para-p0);};
const gl=hafta(true),gs=hafta(false);R.golge_vergi_fark=gl-gs;
// 3) meşruiyet
Y.lider.bursa=true;Y.heat=70;const m1=G.mesruiyet();Y.lider.bursa=false;const m2=G.mesruiyet();R.mesruiyet_kanunsuz_fark=m1-m2;
// 4) beyler
Y.lider={venedik:true,roma:true,viyana:true};Y.cete.venedik=Y.cete.roma=Y.cete.viyana={n:20};
const d=S.d155.bey;d.giovanni.il=10;d.sinan.il=30;d.giovanni.gunBas=S.gun;d.sinan.gunBas=S.gun;Y.heat=50;sim(28);R.bey_macerasi_giovanni_il=d.giovanni.il;R.bey_soylu_sinan_il=d.sinan.il;
// 5) görünürlük
Y.lider={bursa:true,venedik:true,roma:true};S.ekran='oyun';G.UI.krlSek='guc';let h=G.krallikHTML();R.guc_sekmesi_yeralti=/Yeraltı gücü/.test(h);R.guc_sekmesi_golge_notu=/gölge vergi/.test(h);
S.y155=S.y155||{};S.y155.rak=S.y155.rak||{};
S.sehir='venedik';S.panel='arka';h=G.panelIcerik('arka');R.arka_rakip_satiri=/Venedik|Capo Bernardo|anılıyor|baronu/.test(h);
try{G.render();R.render='ok';}catch(e){R.render='HATA '+e.message}
console.log(JSON.stringify(R));
