const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},DK:DOGRU_KARSI,orduSay,ASK:ASKERLER,savasBaslat,savasEmir2,orduGucHam,krlTik}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;console.log(Object.keys(G.ASK).join(','));const SNP=JSON.stringify(S);
for(const [ben,dus] of [[300,300],[300,500],[500,500],[500,800],[1000,1000],[1000,1500]]){
 const R={};for(let i=0;i<60;i++){Object.assign(S,JSON.parse(SNP));S.ordu={acemi:Math.round(ben*.5),azap:Math.round(ben*.2),okcu:Math.round(ben*.3)};try{G.__orduSay&&0}catch(e){};S.asker.moral=70;S.beceri.taktik=S.beceri.taktik||0;
  try{G.savasBaslat({ad:'T',sayi:dus});let g=0;const E=['kalkan','okcu','kanat','merkez'];while(S.savas&&!S.savas.bitti&&g++<12){G.savasEmir2(Math.random()<0.8?G.DK[S.savas.niyet]:E[Math.floor(Math.random()*4)]);}
  const r=(S.savas&&S.savas.sonuc)||(S.son&&S.son.metin)||'?';const k=S.savas&&S.savas.sonuc||'bitmedi';R[k]=(R[k]||0)+1;}catch(e){R.hata=(R.hata||0)+1;}}
 console.log(ben,'vs',dus,JSON.stringify(R));}
