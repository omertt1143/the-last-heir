const SEED=7;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const N=+process.argv[2]||10;
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console:{error(){}}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};console.error=()=>{};
eval(js+';global.__={get S(){return S},CITIES,CITY_EK,gunIsle,servet,render,ATOLYE_TUR}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'venedik'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;G.render();S.hikayeKart=null;S.para=16000*N+5000;
const cs=Object.keys(G.CITIES).filter(c=>S.pazar&&S.pazar[c]);const tur=Object.keys(G.ATOLYE_TUR);
let a=0;if(process.argv[3]==='kervan'){S.itibar=100000;S.para=300000;for(let i=0;i<N;i++){S.sehir=cs[i%cs.length];click({a:'kervanKur'});}}else for(const c of cs){if(a>=N)break;S.sehir=c;click({a:'atolyeAc',t:tur[a%tur.length]});a++;}
console.log('kervan',(S.kervanlar||[]).length,'atölye',S.atolyeler.length,'para',S.para,'servet',G.servet());
let s0=G.servet();for(let g=1;g<=1095;g++){S.hikayeKart=null;S.duello=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=3000;G.gunIsle();if(g%365===0){console.log('yıl',g/365,'para',Math.round(S.para),'servet',G.servet(),'Δ',G.servet()-s0);s0=G.servet();}}
