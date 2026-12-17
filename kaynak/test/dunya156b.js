const SEED=3+process.argv[2]||1;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},CITIES,CITY_EK,gunIsle,sahipOf,KUL_AD,varisler,varisSec,render}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:SEED%6});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
G.render();const S=G.S;const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];
const say=()=>DK.map(k=>Object.keys(G.CITIES).filter(c=>G.sahipOf(c)===k).length);
S.hikayeKart=null;S.ekran='oyun';try{click({a:'hikayeKapat'});}catch(e){}
const tl=[];tl.push('0:'+say().join('/'));let bad=0;
for(let g=0;g<3650;g++){S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=3000;S.para=Math.max(S.para,5000);if(S.olum){const V=G.varisler();if(V.length)G.varisSec(0);else{S.olum=null;S.yasBaz=20;S.yasGun=S.gun;}}
 G.gunIsle();if((g+1)%730===0)tl.push((g+1)/365+'y:'+say().join('/'));}
const log=S.dunyaLog156||[];const akis=(S.akis||[]).map(x=>x.m).join('|');
const und=/undefined|NaN/.test(akis);
console.log('seed',SEED,'osm/ven/alm/mos/kir/saf',tl.join('  '),'| el değiştirme (son40):',log.length,'| undefined:',und);
