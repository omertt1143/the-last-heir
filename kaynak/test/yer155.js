const SEED=+process.argv[2]||1;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,CITIES,CITY_EK,gunIsle,panelIcerik,nam,sahipOf}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;const hat={},st={heatMax:0,heat90:0,yak:0,para0:0,soy:0,cep:0,isyan:0,har:0,gun:0};
S.hikayeKart=null;S.para=5000;S.itibar=2600;S.beceri.izsurme=150;S.beceri.hitabet=150;S.mod='sehir';S.ekran='oyun';
const Y=S.yeralti=S.yeralti||{};Y.heat=0;Y.saygi=120;Y.bilgi=Object.assign(Y.bilgi||{},{cep:true,kilit:true});Y.lider=Y.lider||{};Y.cete=Y.cete||{};
const kentler=['bursa','edirne','selanik','ankara','konya','izmir'];
kentler.forEach(c=>{Y.lider[c]=true;Y.cete[c]={n:14+Math.floor(Math.random()*8)};});
const L=(m,e)=>{const k=m+': '+String(e.message||e).slice(0,70);hat[k]=(hat[k]||0)+1;};
for(let g=0;g<730;g++){
 S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.aktif=null;S.can=Math.max(S.can||100,80);S.enerji=100;
 const c=kentler[g%kentler.length];S.sehir=c;S.mod='sehir';
 try{
  const p0=S.para;
  if(g%2===0){click({a:'krl',t:'y85',k:'cep'});}
  if(g%10===0){click({a:'krl',t:'y85',k:'soygun'});st.soy++;}
  if(g%14===0){click({a:'krl',t:'y85',k:'rusvet',g:'ipek'});}
  if(g%7===1&&window.__baron138&&0){}
  if(g%30===5){click({a:'krl',t:'br138',k:'har',c,n:1});}
  if(g%60===20){click({a:'krl',t:'br138',k:'yeralti'});}
  G.gunIsle();
  const y=S.yeralti;st.heatMax=Math.max(st.heatMax,y.heat);if(y.heat>=90)st.heat90++;
 }catch(e){L('döngü',e);}
 if(g%182===181)try{G.render();}catch(e){L('render',e);}
}
const y=S.yeralti;
console.log(JSON.stringify({seed:SEED,heat:Math.round(y.heat),heatMax:Math.round(st.heatMax),gun90:st.heat90,saygi:y.saygi,para:Math.round(S.para),nam:G.nam(),lordIl:kentler.map(c=>(S.lordIliski||{})[c]||0),cete:kentler.map(c=>(y.cete[c]||{}).n),lider:kentler.map(c=>!!y.lider[c]),hat}));
