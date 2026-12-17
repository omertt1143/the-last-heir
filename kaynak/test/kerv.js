const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},kervanKur,kervanGun,KB:KERVAN_BEDEL,mevsimGun:typeof pazarGun==="function"?pazarGun:null}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.para=20000;S.beceri.ticaret=S.beceri.ticaret||0;

let tot=0,lost=0,N=40;for(let r=0;r<N;r++){S.beceri.ticaret=100;S.kervanlar=[];S.para=20000;S.itibar=400;G.kervanKur();const p0=S.para;for(let g=1;g<=360;g++){G.kervanGun();if(!S.kervanlar.length){lost++;break;}}tot+=S.para-p0;}
console.log('ort',Math.round(tot/N),'= günde',(tot/N/360).toFixed(1),'; yağmalanan',lost+'/'+N);
