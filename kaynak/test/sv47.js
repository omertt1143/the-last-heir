let sd=7;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={savasBaslat,savasEmir2,EMIR_TAKTIK,get S(){return S},DOGRU_KARSI,askerEkle,okAt}');
const G=global.__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='A';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;
function dene(taktik,ordu,dus,mod,n=200){let z=0;for(let i=0;i<n;i++){S.ordu={acemi:ordu};S.asker.moral=70;S.beceri.taktik=taktik;S.enerji=100;S.can=100;S.kiliclar=[];G.savasBaslat({ad:'H',sayi:dus});const sv=S.savas;sv.ogr=false;
 let k=0;while(!sv.bitti&&k++<8){const cands=['kalkan','kalkan','merkez'].concat(taktik>=30?['okcu']:[]).concat(taktik>=80?['kanat']:[]);let e;if(mod==='bil'&&taktik>=40)e=G.DOGRU_KARSI[sv.niyet];else e=cands[Math.floor(Math.random()*cands.length)];if((G.EMIR_TAKTIK[e]||0)>taktik)e='kalkan';G.savasEmir2(e);}
 if(sv.sonuc==='zafer')z++;S.savas=null;}return Math.round(z/n*100);}
for(const [t,o,d] of [[5,10,12],[5,10,18],[5,10,25],[60,15,25],[120,20,35],[250,30,55]])console.log(`taktik ${t} ordu ${o} düşman ${d}: rastgele ${dene(t,o,d,'rast')}%  bilgili ${dene(t,o,d,'bil')}%`);
