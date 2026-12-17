const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},E:CITY_EK,A:ASKERLER,mulkGelir,orduUcret,gunlukGider,mulkler}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;const B=Object.entries(G.E).map(([c,e])=>[c,e.b]).sort((a,b)=>b[1]-a[1]);
console.log('şehir sayısı',B.length,'b dağılımı:',B.map(x=>x[1]).join(','));
const bort=B.reduce((a,x)=>a+x[1],0)/B.length;
console.log('ucret: acemi',G.A.acemi.ucret,'azap',G.A.azap.ucret,'yeniceri',G.A.yeniceri.ucret,'sipahi',G.A.sipahi.ucret,'GECIM 1');
for(const k of [1,3,6,10,15]){
 S.mulk={};S.sahip=S.sahip||{};B.slice(0,k).forEach(([c])=>{S.sahip[c]='oyuncu';S.mulk[c]={vergi:'orta',huzur:70,garnizon:40,eski:'osm'};});
 let haf=0;Object.keys(S.mulk).forEach(c=>{haf+=G.mulkGelir(c)-Math.round(40*.7);});
 const gun=haf/7*.65;
 console.log(k+' şehir: net ≈ '+gun.toFixed(0)+' akçe/gün (×0.65 sonrası)');}
for(const n of [200,500,1000,2000]){S.ordu={acemi:n*.4,azap:n*.2,okcu:n*.2,yeniceri:n*.2};console.log(n+' asker ücreti ≈ '+Math.round(G.orduUcret())+'/gün');}
