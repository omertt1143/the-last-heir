const SEED=+process.argv[2]||1,POL=process.argv[3]||'agr';
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},CITIES,CITY_EK,gunIsle,fethet,mulkler,orduSay,unvanOyuncu,servet,sehirGarnizon,birimUcret,cap,nam,varisler,varisSec,mulkSavunma,ASKERLER}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:SEED%6});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.para=7000;S.itibar=2500;S.gun=15*365;S.yasBaz=20;S.yasGun=S.gun;
const cs=Object.keys(G.CITIES).sort((a,b)=>G.CITY_EK[a].b-G.CITY_EK[b].b);
const tl=[],ev={fethet:0,kayip:0,rus:0};let ilk={};let maxS=0,kayipN=0;
const tipler=Object.keys(G.ASKERLER);
const G0=S.gun;for(let gun=0;gun<35*365;gun++){
 S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.mola=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=Math.max(S.stok.bugday||0,3000);
 if(S.olum){const V=G.varisler();if(V.length)G.varisSec(0);else{S.olum=null;S.yasBaz=20;S.yasGun=S.gun;}}
 const n0=G.mulkler().length;
 Object.values(S.mulk||{}).forEach(M=>{if(M.kusat&&!M.ok){const c=Math.round(M.kusat.t*0.6);if(S.para>=c*1.2){S.para-=c;M.kusat=null;ev.rus++;}else{M.kusat.ek=.6;M.ok=1;}}});
 G.gunIsle();S.gun++;
 if(G.mulkler().length<n0){kayipN+=n0-G.mulkler().length;}
 if(gun%30===0){
  const nC=G.mulkler().length;const izin=nC===0?Math.floor(S.para/40):Math.min(G.cap(),60*nC+30);
  const hedef=cs.find(c=>!(S.sahip&&S.sahip[c]==='oyuncu')&&c!==S.sehir);
  if(hedef){const gar=G.sehirGarnizon(hedef);
   const gerek=Math.min(G.cap(),Math.ceil(gar*(POL==='agr'?0.9:1.4)));
   // savaş öncesi ordu topla (para yettiği kadar), fetihten sonra maaşa göre erit
   let ord=G.orduSay();if(ord<gerek){const n=Math.min(gerek-ord,Math.floor(S.para*0.8/35));if(n>0){S.para-=n*35;S.ordu.sekban=(S.ordu.sekban||0)+n;}}
   if(G.orduSay()>=gerek){try{G.fethet(hedef);ev.fethet++;ilk[hedef]=gun;S.sehir=hedef;}catch(e){console.log('ERR',e.message)}}
   else ev.yetmedi=(ev.yetmedi||0)+1;}
  // maaş bütçesi: izin üstü askeri terhis et
  let fazla=0;if(0){let k=fazla;for(const t in S.ordu){const x=Math.min(S.ordu[t],k);S.ordu[t]-=x;k-=x;if(!S.ordu[t])delete S.ordu[t];if(k<=0)break;}G.orduSay();}
 }
 if(gun%365===364){const y=Math.round((gun+1)/365);maxS=Math.max(maxS,G.mulkler().length);tl.push(y+'y:'+G.mulkler().length+'şhr/'+Math.round(S.para/1000)+'k/ord'+G.orduSay()+'/nam'+G.nam()+'/'+G.unvanOyuncu());
  if(G.mulkler().length>=22)break;if(S.zaferler&&S.zaferler.servet&&0)break;}
}
console.log(JSON.stringify({yetmedi:ev.yetmedi,seed:SEED,POL,fethet:ev.fethet,kayip:kayipN,rus:ev.rus,maxS,zafer:S.zaferler,serv:Math.round(G.servet())}));console.log(tl.filter((x,i)=>i%3==2||i<3).join('  '));
