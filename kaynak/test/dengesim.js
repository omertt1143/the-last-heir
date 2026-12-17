const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,mesruiyet,mulkGun,fethet,krallikHTML,krlTik,mulkler,krlHaftalik,mulkGelir,varisler,varisSec,krlNet,devletHTML,mulkSavunma,krlKusatBasla,krlKusatCoz,krlDarbe,mesruiyet,cap,orduSay,karsilasma,karakterHTML,duelloBaslat,silahsiz,vurusGerek,silahAd}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}

function yeni(){click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});}
let POL='rus';function sim(kral,garn,sur,gun){yeni();const S=G.S;S.sahip={};S.mulk={};['edirne','selanik','ankara'].forEach(c=>{S.sahip[c]='oyuncu';S.mulk[c]={garnizon:garn,vergi:'orta',huzur:60,vali:null,alinan:S.gun,eski:'osm',eskiLord:'x',yapi:{sur}};});S.devlet={ad:'D'};S.para=2000;S.ordu={acemi:60};S.asker.sayi=60;S.sehir='edirne';
 Object.keys(G.krl().fak).forEach(x=>G.krl().fak[x]=60);
 const D=G.diplo(kral);D.d='savas';D.bas=S.gun-9;let kay=0,ruh=0,sav=0,para0=S.para;
 for(let i=0;i<gun;i++){S.gun++;const n0=G.mulkler().length;
  Object.values(S.mulk).forEach(M=>{if(M.kusat&&!M.ok){const c=Math.round(M.kusat.t*0.6);if(POL==='rus'&&S.para>=c*1.2){S.para-=c;M.kusat=null;ruh++;}else{M.kusat.ek=.6;M.ok=1;sav++;}}});
  G.mulkGun();if(G.mulkler().length<n0){kay++;}}
 return {kral,garn,sur,gun,kayip:kay,rusvet:ruh,savunma:sav,kalan:G.mulkler().length,para:S.para-para0};}

for(const pol of ['rus','savun']){POL=pol;for(const k of ['kir','osm']){for(const g of [100,200]){for(const sur of [0,2]){let top={kay:0,r:0,s:0,p:0};const N=6;for(let q=0;q<N;q++){const r=sim(k,g,sur,365);top.kay+=r.kayip;top.r+=r.rusvet;top.s+=r.savunma;top.p+=r.para;}console.log(pol,k,'garn',g,'sur',sur,'→ kayıp',(top.kay/N).toFixed(1),'rüşvet',(top.r/N).toFixed(1),'savunma',(top.s/N).toFixed(1),'net para',Math.round(top.p/N));}}}}
