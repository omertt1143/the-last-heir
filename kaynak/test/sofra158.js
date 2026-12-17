let sd=5*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,panelIcerik}');
const G=__;let ok=0,bad=0;const T=(n,c)=>{if(c)ok++;else{bad++;console.log('FAIL',n);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.itibar=800;S.para=5000;S.lordIliski[S.sehir]=40;S.panel='lord';G.UI.sekme='harita';S.hikayeKart=null;S.tanit=S.tanit||{};S.tanit.lord=S.gun;G.render();
const app=()=>el('#app').innerHTML;
T('takdim butonu',/data-k="takdim"/.test(app()));
click({a:'krl',t:'sir135',k:'takdim'});
T('kalk btn',/Sofradan kalk/.test(app()));T('sfscene',/sfscene/.test(app()));
click({a:'krl',t:'zs158',k:'kalk'});
T('kalkınca kapalı',!/sfscene/.test(app())&&/Sofraya otur/.test(app())&&!/Sofradan kalk/.test(app()));
G.render();T('render sonrası kapalı kalır',!/sfscene/.test(app()));
click({a:'krl',t:'zs158',k:'sofra'});T('tekrar otur',/Sofradan kalk/.test(app()));
S.panel=null;G.render();S.panel='lord';G.UI.sekme='harita';S.hikayeKart=null;S.tanit=S.tanit||{};S.tanit.lord=S.gun;G.render();T('panelden çıkınca kapanır',!/Sofradan kalk/.test(app())&&/Sofraya otur/.test(app()));
console.log('ok',ok,'bad',bad);process.exit(bad?1:0);
