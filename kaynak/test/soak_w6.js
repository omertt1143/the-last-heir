const SEED=+process.argv[2]||1,POL=process.argv[3]||'agr';
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
var gun_=0;js=js.replace("function mulkKaybet(c,neden,s,t){","function mulkKaybet(c,neden,s,t){global.__kn=[neden,s,t,(S.mulk[c]||{}).eski];console.log('MK',c,neden,'mes',mesruiyet(),'fak',JSON.stringify(krl().fak),'heat',S.yeralti&&S.yeralti.heat,'ferman',JSON.stringify(krl().ferman),'huzur',S.mulk[c].huzur,'gun',S.gun,(new Error().stack||'').split(String.fromCharCode(10)).slice(2,5).join(' <- '));");eval(js+';global.__={mulkTehdit,fethet,get S(){return S},CITIES,CITY_EK,gunIsle,fethet,mulkler,orduSay,unvanOyuncu,servet,sehirGarnizon,birimUcret,cap,nam,varisler,varisSec,mulkSavunma,ASKERLER}');
const CITY_EKb=c=>G.CITY_EK[c].b;const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:SEED%6});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.para=+process.argv[4]||40000;S.itibar=2500;S.gun=15*365;S.yasBaz=20;S.yasGun=S.gun;
const ord={2:0,1:1,3:2};const cs=Object.keys(G.CITIES).sort((a,b)=>ord[G.CITY_EK[a].b]-ord[G.CITY_EK[b].b]);
const tl=[],ev={fethet:0,kayip:0,rus:0};let ilk={};let maxS=0,kayipN=0;
const tipler=Object.keys(G.ASKERLER);
const G0=S.gun;for(let gun=0;gun<50*365;gun++){
 S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.mola=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=Math.max(S.stok.bugday||0,3000);
 if(S.olum){const V=G.varisler();if(V.length)G.varisSec(0);else{S.olum=null;S.yasBaz=20;S.yasGun=S.gun;}}
 const n0=G.mulkler().length;const pre={};Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];pre[c]={g:M.garnizon,h:Math.round(M.huzur),sv:Math.round(G.mulkSavunma(c)),k:M.kusat?M.kusat.t:0,para:Math.round(S.para)};});
 Object.values(S.mulk||{}).forEach(M=>{if(M.kusat&&!M.ok){const c=Math.round(M.kusat.t*0.6);if(S.para>=c*1.2){S.para-=c;M.kusat=null;ev.rus++;}else{M.kusat.ek=.6;M.ok=1;}}});
 G.gunIsle();if(S.mulk&&S.mulk.edirne&&gun>1140&&gun<1165)console.log('d',gun,'edirne h',S.mulk.edirne.huzur.toFixed(1),'g',S.mulk.edirne.garnizon,'vergi',S.mulk.edirne.vergi,'mes',typeof window.__d155!=='undefined'?'':'' );
 if(G.mulkler().length<n0){kayipN+=n0-G.mulkler().length;Object.keys(pre).filter(c=>!S.mulk[c]).forEach(c=>console.log('KAYIP gun',gun,c,'neden',JSON.stringify(global.__kn),JSON.stringify(pre[c]),'haber:',((S.krlHaber||S.haberler||(S.krl&&S.krl.haber)||[]).slice(-2)||[]).map(x=>typeof x==='string'?x:(x.m||x.metin||JSON.stringify(x))).join(' | ').slice(0,200)));}
 if(gun%30===0){
  const nC=G.mulkler().length;
  const need=c=>{const M=S.mulk[c];return Math.ceil((G.mulkTehdit(c)+160)/1.6/(1+M.huzur/250))+10;};
  // 1) ordu al: yedek 2500 akçe bırak
  {const bos=G.cap()-G.orduSay();const n=Math.min(bos,Math.floor(Math.max(0,S.para-2500)/35));if(n>0){S.para-=n*35;S.ordu.sekban=(S.ordu.sekban||0)+n;G.orduSay();}}
  // 2) garnizonları tamamla (önce eksik olanlar)
  let acik=0;Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c],hd=need(c);if(M.garnizon<hd){acik+=hd-M.garnizon;if(G.orduSay()>0){const sv=S.sehir;S.sehir=c;const k=Math.min(G.orduSay(),hd-M.garnizon);click({a:'garnizon',n:k});S.sehir=sv;}}});
  // vali
  Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(M.vali)return;if(M.aday155){click({a:'krl',t:'v155',k:'ata',c});ev.vali=(ev.vali||0)+1;}else if(!(M.ara155>S.gun)&&S.para>=300){click({a:'krl',t:'v155',k:'ara',c});}});
  if(!S.devlet&&nC>=3){click({a:'devletKur',i:0});}
  if(S.devlet){const D=S.d155&&S.d155.bey;if(D){const k=Object.keys(D).find(x=>D[x].du==='serbest');if(k){if(S.para>4000){click({a:'krl',t:'b155',k:'hediye',n:k});click({a:'krl',t:'b155',k:'ziyafet',n:k});}const bb=D[k];if(bb.il>=60){click({a:'krl',t:'b155',k:'kat',n:k});if(bb.du==='bizde')ev.bey=(ev.bey||0)+1;}}}}
  // 3) yeni fetih: mevcut şehirler güvende ve ordu yeter
  const hedef=cs.find(c=>!(S.sahip&&S.sahip[c]==='oyuncu')&&c!==S.sehir);
  if(hedef&&acik===0){const gar=G.sehirGarnizon(hedef),gerek=Math.min(G.cap(),Math.ceil(gar*0.9));
   if(G.orduSay()>=gerek&&S.para>=2000){try{G.fethet(hedef);ev.fethet++;ilk[hedef]=gun;S.sehir=hedef;}catch(e){console.log('ERR',e.message)}}else ev.yetmedi=(ev.yetmedi||0)+1;}
 }
 if(gun%365===364){S.hikayeKart=null;const y=Math.round((gun+1)/365);maxS=Math.max(maxS,G.mulkler().length);tl.push(y+'y:'+G.mulkler().length+'şhr/'+Math.round(S.para/1000)+'k/ord'+G.orduSay()+'/nam'+G.nam()+'/'+G.unvanOyuncu());
  if(G.mulkler().length>=22){console.log('22 ŞEHİR yıl',y);break;}if(S.zaferler&&S.zaferler.servet&&0)break;}
}
console.log(JSON.stringify({vali:ev.vali,bey:ev.bey,yetmedi:ev.yetmedi,seed:SEED,POL,fethet:ev.fethet,kayip:kayipN,rus:ev.rus,maxS,zafer:S.zaferler,serv:Math.round(G.servet())}));console.log(tl.filter((x,i)=>i%3==2||i<3).join('  '));
