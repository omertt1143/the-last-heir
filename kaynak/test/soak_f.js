let sd=7;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},CITIES,gunIsle,fethet,mulkler,orduSay,unvanOyuncu,mulkKaybet}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.para=50000;
for(const [c,ord] of [['edirne',0],['edirne',150],['bursa',400],['ankara',400]]){
 S.sahip={};S.mulk={};S.ordu=S.ordu||{};
 try{G.fethet(c);}catch(e){console.log('ERR',e.message)}
 let t0=G.mulkler().length,kay=null,g=0;for(;g<1460;g++){S.hikayeKart=null;S.kusatma=null;G.gunIsle();S.gun++;if(!G.mulkler().length){kay=g;break;}}
 console.log(c,'ordu',G.orduSay(),'fetihte',t0,'→',kay==null?'4 yıl tuttu':kay+'. günde kayıp','unvan',G.unvanOyuncu());
}
