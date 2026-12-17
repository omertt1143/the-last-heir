const SEED=+process.argv[2]||1;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};console.error=()=>{};
eval(js+';global.__={get S(){return S},ATOLYE_TUR,gunIsle,render,nam,inz:window.__inz157,ana:()=>anaGorunum(),kar:()=>karakterHTML()}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'venedik'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;G.render();S.hikayeKart=null;S.parsomen=null;
S.itibar=+process.argv[3]||300;S.para=30000;
if(process.argv[4])S.sehir=process.argv[4];console.log('nam',G.nam(),'itibar',S.itibar);
click({a:'kervanKur'});click({a:'kervanKur'});console.log('kervan',(S.kervanlar||[]).length,'para',S.para);
const p0=S.para;let sefer=0;
for(let g=1;g<=365;g++){S.hikayeKart=null;S.parsomen=null;S.stok=S.stok||{};S.stok.bugday=3000;G.gunIsle();}
console.log('1 yıl sonra para',Math.round(S.para),'Δ',Math.round(S.para-p0),'seferler',(S.kervanlar||[]).map(k=>k.sefer+'/'+k.top).join(' '),'kv sayı',(S.kervanlar||[]).length);
// inziva ile
{const S2=G.S;S2.kervanlar=[];S2.para=30000;click({a:'kervanKur'});click({a:'kervanKur'});const q0=S2.para,g0=S2.gun;
click({a:'krl',t:'inz157',k:+process.argv[5]||365});let it=0;while(G.inz.TI&&it<100){S2.hikayeKart=null;S2.parsomen=null;G.inz.dongu();it++;}
console.log('INZIVA gün',S2.gun-g0,'Δpara',Math.round(S2.para-q0),(S2.son&&S2.son.metin||'').slice(0,160));}
{const h=G.ana();console.log('HTML',h.length,/İnziva sona erdi/.test(h),/undefined|NaN/.test(h));console.log(h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,900));
click({a:'krl',t:'inz157',k:'tamam'});console.log('kapandı',!G.S.inzRapor);}
{const S3=G.S;S3.inzRapor=null;S3.kervanlar=[];S3.para=40000;const cs=Object.keys(S3.pazar);S3.sehir=cs[0];click({a:'atolyeAc',t:Object.keys(G.ATOLYE_TUR)[0]});
console.log('atölye',S3.atolyeler.length,S3.atolyeler[0]&&S3.atolyeler[0].tur);
click({a:'krl',t:'inz157',k:365});let it=0;while(G.inz.TI&&it<100){S3.hikayeKart=null;S3.parsomen=null;G.inz.dongu();it++;}
const R=S3.inzRapor;console.log('ATÖLYE rapor',JSON.stringify(R.kalem),JSON.stringify(R.sat),'a',JSON.stringify(S3.atolyeler[0]));}
{const S4=G.S;S4.kervanlar=[];S4.para=30000;S4.atolyeler=[];click({a:'kervanKur'});click({a:'kervanKur'});click({a:'atolyeAc',t:Object.keys(G.ATOLYE_TUR)[0]});
for(let g=0;g<200;g++){S4.hikayeKart=null;S4.parsomen=null;S4.stok.bugday=3000;G.gunIsle();}
const h=G.kar();console.log('KARAKTER',h.length,/Gelir-gider/.test(h),/undefined|NaN/.test(h));console.log(h.slice(h.indexOf('Gelir-gider')-10).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,700));}
{const S5=G.S;S5.atolyeler=[{tur:Object.keys(G.ATOLYE_TUR)[0],sehir:Object.keys(S5.pazar)[0],top:1200,ciro:5000,girdi:3000,hafta:10}];const h=G.kar();console.log('ATROW',h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').match(/Atölye \/ dükkân.{0,260}/)[0]);}
