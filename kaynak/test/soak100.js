const SEED=+process.argv[2]||1,YIL=+process.argv[3]||100;
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},render,CITIES,gunIsle,fethet,mulkler,orduSay,varisler,varisSec,unvanOyuncu,servet,yas,krl,krlHaftalik}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const civs=[0,1,2,3,4,5],births=['bursa','venedik','moskova','tebriz','paris','krakow'];
click({a:'yeni'});G.S.ad='T'+SEED;click({a:'civ',i:SEED%6});click({a:'dogum',k:births[SEED%6]});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S0=G.S;const err={},rapor={olum:0,varis:0,sifir:0,unvanlar:new Set(),maxSehir:0,nan:{},render:0};
const cs=Object.keys(G.CITIES);const strat=SEED%5; // 0 fetih,1 zengin,2 evlat,3 pasif,4 karma
function tara(){const S=G.S;(function w(o,p,d){if(d>3||!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='number'&&!isFinite(v)){rapor.nan[p+k]=(rapor.nan[p+k]||0)+1;}else if(typeof v==='object')w(v,p+k+'.',d+1);}})(S,'',0);}
let gun=0;const hedefGun=YIL*365;let olumGun=[];
while(gun<hedefGun){const S=G.S;
 try{
  if(S.olum){rapor.olum++;const V=G.varisler();olumGun.push([Math.round(gun/365),S.olum.yas,V.length]);if(V.length){G.varisSec(0);rapor.varis++;}else{ rapor.bitis=Math.round(gun/365); break;}}
  // modalları kapat
  S.hikayeKart=null;S.duello=null;S.savas=null;S.enc=null;S.mola=null;S.yerOlay=null;S.kusatma=null;S.esirSecim=null;S.aktif=null;S.dugun=null;S.ruya=null;S.parsomen=null;S.yeniSilah=null;S.ogretici=null;
  S.can=100;S.enerji=100;
  G.gunIsle();S.gun++;gun++;
  if(strat!==3&&gun%1460===0&&G.yas()>=18&&G.yas()<=48){S.cocuklar=S.cocuklar||[];S.cocuklar.push({ad:'Evlat'+gun,cins:Math.random()<.5?'k':'e',dogum:S.gun});}
  if(gun%30===0){ // strateji
   if(strat===1||strat===4){S.para+=40+Math.random()*60;}
   if((strat===0||strat===4)&&gun%365===0&&S.para>0){const adaylar=cs.filter(c=>!(S.sahip&&S.sahip[c]==='oyuncu'));S.para+=3000;if(G.mulkler().length<28&&adaylar.length){S.ordu=S.ordu||{};try{G.fethet(adaylar[Math.floor(Math.random()*adaylar.length)]);}catch(e){err['fethet:'+e.message.slice(0,60)]=1;}}}
  }
  if(gun%365===0){try{G.render();rapor.render++;}catch(e){const k='render: '+String(e.message).slice(0,70);err[k]=(err[k]||0)+1;}}
  if(gun%1825===0){rapor.maxSehir=Math.max(rapor.maxSehir,G.mulkler().length);rapor.unvanlar.add(G.unvanOyuncu());tara();}
 }catch(e){const k=String(e.message).slice(0,90);err[k]=(err[k]||0)+1;if(err[k]>3){break;}gun++;G.S.gun++;}
}
const S=G.S;
console.log(JSON.stringify({seed:SEED,strat,yil:Math.round(gun/365),para:Math.round(S.para),sehir:G.mulkler().length,maxSehir:rapor.maxSehir,unvan:[...rapor.unvanlar],olum:rapor.olum,varis:rapor.varis,bitis:rapor.bitis||null,olumGun:olumGun.slice(0,4),serv:Math.round(G.servet()),zafer:Object.keys(S.zaferler||{}),nan:Object.keys(rapor.nan).slice(0,4),err}));
