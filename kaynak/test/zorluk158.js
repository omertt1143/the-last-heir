const SEED=3;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+";global.__={get S(){return S},UI,render,alis1,satis1,MALLAR,CITIES,gunIsle,kervanKur,fiyat,itibarEkle}");
const G=__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
const R={};
for(const z of ['kolay','normal','zor','efsane']){
 click({a:'yeni'});const S=G.S;S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
 S.zorluk=z;S.hikayeKart=null;
 const cs=Object.keys(G.CITIES),gs=Object.keys(G.MALLAR);let spread=[],arb=[];
 for(const c of cs){S.sehir=c;for(const g of gs){try{const a=G.alis1(c,g),s=G.satis1(c,g);if(a>0)spread.push(s/a);}catch(e){}}}
 for(const g of gs){let best=0;for(const c1 of cs)for(const c2 of cs){if(c1===c2)continue;try{S.sehir=c1;const a=G.alis1(c1,g);S.sehir=c2;const s=G.satis1(c2,g);if(a>0)best=Math.max(best,s/a);}catch(e){}}arb.push(best);}
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const i0=S.itibar;S.itibar=0;try{G.itibarEkle(100);}catch(e){}const ig=S.itibar;
 /* kervan */
 S.sehir='bursa';S.acik=S.acik||{};S.acik.kervan=1;S.para=200000;S.hikayeKart=null;let kv=null;
 try{G.kervanKur&&G.kervanKur();}catch(e){}
 const p0=S.para,t0=(S.kervanlar||[]).reduce((a,k)=>a+k.top,0);
 for(let i=0;i<120;i++){try{G.gunIsle();}catch(e){}}
 const t1=(S.kervanlar||[]).reduce((a,k)=>a+k.top,0);
 R[z]={ayniSehirSpread:+avg(spread).toFixed(3),sehirlerArasiEnIyiKar:+avg(arb).toFixed(2),itibar100ver:ig,kervan120gunToplam:t1-t0,kervanSayi:(S.kervanlar||[]).length};
}
console.log(JSON.stringify(R,null,1));
