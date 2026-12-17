const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},render,CITIES,panelIcerik,anaGorunum,yerlerSVG,gunIsle}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;const hat={},bad={};let n=0;
const cs=Object.keys(G.CITIES);
for(const yil of [1550,1560,1567,1575,1590,1596,1600,1613,1625,1650,1660]){
 S.gun=Math.round((yil-S.yil0)*365)+3;
 for(const c of cs){S.sehir=c;S.mod='sehir';S.acik=null;S.hikayeKart=null;
  for(const p of ['lord','han','pazar','saray']){S.panel=p;n++;
   try{const h=String(G.panelIcerik(p));if(/undefined|NaN|\[object|null</.test(h)){const k=yil+'|'+p+'|'+(h.match(/.{0,30}(undefined|NaN|\[object|null<).{0,20}/)||[''])[0];bad[k]=(bad[k]||0)+1;}}
   catch(e){const k=p+': '+String(e.message).slice(0,70);hat[k]=(hat[k]||0)+1;}}
 }
}
console.log('çağrı',n,'\nHATA',JSON.stringify(hat,null,1),'\nKÖTÜ METİN',Object.keys(bad).length,JSON.stringify(Object.entries(bad).slice(0,15),null,1));
// 1650'de lord ismi

const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,260);
for(const [yil,c] of [[1560,'istanbul'],[1600,'istanbul'],[1650,'istanbul'],[1650,'paris'],[1650,'moskova'],[1650,'bursa']]){S.gun=Math.round((yil-S.yil0)*365)+3;S.sehir=c;S.panel='lord';console.log(yil,c,'→',strip(G.panelIcerik('lord')));}
S.gun=Math.round((1650-S.yil0)*365)+3;S.sehir='istanbul';S.panel='lord';G.render();
console.log(Object.entries(els).map(([k,v])=>k+':'+String(v.innerHTML).length).join(' '));
