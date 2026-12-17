const SEED=+process.argv[2]||1,YIL=+process.argv[3]||100;
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console:{error(){}}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
const _ce=console.error;console.error=()=>{};
js=js.replace('function mulkKaybet(c,neden,s,t){','function mulkKaybet(c,neden,s,t){global.__kn=[neden,c,S.gun,(S.mulk[c]||{}).garnizon,Math.round((S.mulk[c]||{}).huzur||0),(S.mulk[c]||{}).tefeci?1:0];');eval(js+';global.__={get S(){return S},UI,render,CITIES,CITY_EK,gunIsle,fethet,mulkler,orduSay,varisler,varisSec,unvanOyuncu,servet,yas,sehirGarnizon,cap,nam,mulkTehdit,mulkSavunma,sahipOf,KUL_AD,ASKERLER,krallikHTML,devletHTML,panelIcerik}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};return null;}}});}
const births=['bursa','venedik','moskova','tebriz','paris','krakow'];
click({a:'yeni'});G.S.ad='Sim'+SEED;click({a:'civ',i:SEED%6});click({a:'dogum',k:births[SEED%6]});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;const STRAT=['fetih','tefeci','yeralti','karma','pasif'][SEED%5];
S.hikayeKart=null;S.ekran='oyun';S.mod='sehir';S.itibar=2500;S.para=STRAT==='pasif'?3000:30000;S.zorluk=['normal','zor','kolay','normal','efsane'][SEED%5];G.render();
const err={},R={olum:0,varis:0,nan:{},tutarsiz:[],undef:0,zaferler:{},tl:[],maxS:0,kayip:0,fethet:0,haciz:0,kredi:0,tahsil:0,sorun:[]};
const E=(k,e)=>{const m=k+': '+String(e&&e.message||e).slice(0,80);err[m]=(err[m]||0)+1;};
const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh','oyuncu'];
const cs=Object.keys(G.CITIES);const ord={2:0,1:1,3:2};const hedefler=cs.slice().sort((a,b)=>ord[G.CITY_EK[a].b]-ord[G.CITY_EK[b].b]);
const Y=()=>S.yeralti=S.yeralti||{};
if(STRAT==='yeralti'){const y=Y();y.heat=0;y.saygi=120;y.bilgi=Object.assign(y.bilgi||{},{cep:true,kilit:true});y.lider=y.lider||{};y.cete=y.cete||{};S.beceri.izsurme=150;S.beceri.hitabet=150;}
function tara(){(function w(o,p,d){if(d>3||!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='number'&&!isFinite(v)){R.nan[p+k]=(R.nan[p+k]||0)+1;}else if(typeof v==='object'&&v)w(v,p+k+'.',d+1);}})(S,'',0);}
function tutarlilik(){const say={};cs.forEach(c=>{const o=G.sahipOf(c);say[o]=(say[o]||0)+1;if(!DK.includes(o))R.tutarsiz.push('bilinmeyen sahip '+o+' '+c);});
 Object.keys(S.mulk||{}).forEach(c=>{if(G.sahipOf(c)!=='oyuncu')R.tutarsiz.push('mulk var sahip yok '+c);});
 cs.forEach(c=>{if(G.sahipOf(c)==='oyuncu'&&!(S.mulk&&S.mulk[c]))R.tutarsiz.push('sahip var mulk yok '+c);});
 if(S.para<0||!isFinite(S.para))R.tutarsiz.push('para '+S.para);
 const a=(S.akis||[]).map(x=>x.m).join('|');if(/undefined|NaN/.test(a))R.undef++;return say;}
function ekranlar(){const mod=S.mod,sek=G.UI.krlSek;try{[['sehir',null],['dunya',null]].forEach(([m])=>{S.mod=m;G.render();});}catch(e){E('render',e);}
 try{S.mod='sehir';['ozet','divan','dis','hanedan','guc'].forEach(k=>{G.UI.krlSek=k;G.krallikHTML();});}catch(e){E('krallik',e);}
 try{G.devletHTML();}catch(e){E('devlet',e);}
 try{['arka','han','saray','carsi'].forEach(k=>{try{G.panelIcerik(k);}catch(e){E('panel '+k,e);}});}catch(e){}
 S.mod=mod;G.UI.krlSek=sek;}
function bakim(){ // garnizon + vali
 const need=c=>{const M=S.mulk[c];return Math.ceil((G.mulkTehdit(c)+160)/1.6/(1+M.huzur/250))+10;};
 let acik=0;Object.keys(S.mulk||{}).forEach(c=>{acik+=Math.max(0,need(c)-S.mulk[c].garnizon);});
 const bos=G.cap()-G.orduSay();const n=Math.min(bos,Math.max(0,acik-G.orduSay()),Math.floor(Math.max(0,S.para-800)/35));if(n>0){S.para-=n*35;S.ordu.sekban=(S.ordu.sekban||0)+n;G.orduSay();}
 Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c],hd=need(c);if(M.garnizon<hd&&G.orduSay()>0){const sv=S.sehir;S.sehir=c;click({a:'garnizon',n:Math.min(G.orduSay(),hd-M.garnizon)});S.sehir=sv;}
  if(!M.vali){if(M.aday155){click({a:'krl',t:'v155',k:'ata',c});}else if(!(M.ara155>S.gun)&&S.para>=300){click({a:'krl',t:'v155',k:'ara',c});}}});
 if(!S.devlet&&G.mulkler().length>=3){click({a:'devletKur',i:0});}
 if(S.devlet&&(STRAT==='karma'||STRAT==='fetih')){const D=S.d155&&S.d155.bey;if(D){const k=Object.keys(D).find(x=>D[x].du==='serbest');if(k&&S.para>4000){click({a:'krl',t:'b155',k:'hediye',n:k});}}}}
function fetihAdim(){{const bos=G.cap()-G.orduSay();const n=Math.min(bos,Math.floor(Math.max(0,S.para-2600)/35));if(n>0){S.para-=n*35;S.ordu.sekban=(S.ordu.sekban||0)+n;G.orduSay();}}const hedef=hedefler.find(c=>G.sahipOf(c)!=='oyuncu'&&c!==S.sehir&&['osm','ven','alm','mos','kir','saf','ita','fra','leh'].includes(G.sahipOf(c)));
 if(!hedef)return;const gar=G.sehirGarnizon(hedef),gerek=Math.min(G.cap(),Math.ceil(gar*0.9));
 const acik=Object.keys(S.mulk||{}).some(c=>S.mulk[c].garnizon<(Math.ceil((G.mulkTehdit(c)+160)/1.6/(1+S.mulk[c].huzur/250))+10)*0.8);
 if(!acik&&G.orduSay()>=gerek&&S.para>=2500){try{G.fethet(hedef);R.fethet++;S.sehir=hedef;}catch(e){E('fethet',e);}}}
function tefeciAdim(){const tf=window.__tf156;if(!tf)return;const t=tf.TF();
 const hedefAd=hedefler.filter(c=>G.sahipOf(c)!=='oyuncu'&&['osm','ven','alm','mos','kir','saf'].includes(G.sahipOf(c))&&G.CITY_EK[c].b<=2);
 const secili=Object.keys(t.kr);let c=secili[0];
 if(!c&&hedefAd.length){c=hedefAd[Math.floor(Math.random()*hedefAd.length)];S.lordIliski[c]=Math.max(S.lordIliski[c]||0,20);}
 if(!c)return;
 if(tf.bag(c)<1.05&&S.para>4500+(G.mulkler().length?2500:0)){if(tf.TF().serm<4000){S.banka=S.banka||{};S.banka.bank=S.banka.bank||{};if(!Object.keys(S.banka.bank).length)S.banka.bank[S.sehir]={sahip:G.sahipOf(S.sehir),halk:1500,bas:0,muhafiz:false};click({a:'krl',t:'t156',k:'serm',n:20000});}click({a:'krl',t:'t156',k:'kredi',c,n:4000});R.kredi++;}
 else if(tf.bag(c)>=1&&!tf.hacizHaz(c)){const e0=G.mulkler().length;click({a:'krl',t:'t156',k:'haciz',c});if(G.mulkler().length>e0){R.haciz++;S.sehir=c;}}
 else if(t.kr[c]&&tf.bag(c)<1&&S.para<4500){click({a:'krl',t:'t156',k:'tahsil',c});R.tahsil++;}}
function yeraltiAdim(g){const y=Y();const L=G.mulkler().length?Object.keys(S.mulk):['bursa','edirne','selanik','ankara'];const c=L[g%L.length];if(STRAT==='yeralti'&&!y.lider[c]){y.lider[c]=true;y.cete[c]={n:14+Math.floor(Math.random()*8)};}
 const sv=S.sehir;S.sehir=c;S.mod='sehir';
 if(g%2===0)click({a:'krl',t:'y85',k:'cep'});if(g%10===0)click({a:'krl',t:'y85',k:'soygun'});if(g%30===5)click({a:'krl',t:'br138',k:'har',c,n:1});S.sehir=G.mulkler().length?sv:c;}
let gun=0,H=YIL*365,ev0=Date.now();const olumLog=[];let sonYil=0;
while(gun<H){
 try{
  if(S.olum){R.olum++;const V=G.varisler();olumLog.push(Math.round(gun/365)+'y:'+S.olum.yas);if(V.length){G.varisSec(0);R.varis++;}else{R.bitis=Math.round(gun/365);break;}}
  S.hikayeKart=null;S.duello=null;S.savas=null;S.enc=null;S.mola=null;S.yerOlay=null;S.kusatma=null;S.esirSecim=null;S.aktif=null;S.dugun=null;S.ruya=null;S.parsomen=null;S.yeniSilah=null;S.ogretici=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=Math.max(S.stok.bugday||0,2000);
  Object.values(S.mulk||{}).forEach(M=>{if(!M.kusat)M.ok=0;if(M.kusat&&!M.ok){const c=Math.round(M.kusat.t*0.6);if(S.para>=c*1.2){S.para-=c;M.kusat=null;R.rus=(R.rus||0)+1;}else{M.kusat.ek=.6;M.ok=1;}}});
  const n0=G.mulkler().length;
  G.gunIsle();gun++;
  if(G.mulkler().length<n0){R.kayip+=n0-G.mulkler().length;(R.kn=R.kn||[]).push(global.__kn?global.__kn.join('/'):'?');}
  if(STRAT!=='pasif'&&gun%1460===0&&G.yas()>=18&&G.yas()<=48){S.cocuklar=S.cocuklar||[];S.cocuklar.push({ad:'Evlat'+gun,cins:Math.random()<.5?'k':'e',dogum:S.gun});}
  if(STRAT==='tefeci'||STRAT==='karma'){if(gun%30===0)S.para+=STRAT==='tefeci'?250:120;}
  if(STRAT!=='pasif'&&gun%10===0&&G.mulkler().length)bakim();
  if(gun%30===0){if(STRAT==='fetih'||STRAT==='karma')fetihAdim();if(STRAT==='tefeci'||STRAT==='karma')tefeciAdim();}
  if((STRAT==='yeralti'||STRAT==='karma')&&gun%3===0)yeraltiAdim(gun);
  if(gun%365===0){const y=gun/365;ekranlar();tara();const say=tutarlilik();R.maxS=Math.max(R.maxS,G.mulkler().length);if(y%10===0||y===1||y===3||y===5)R.tl.push(y+'y:'+G.mulkler().length+'şhr/'+Math.round(S.para/1000)+'k/'+G.nam()+'/'+['osm','ven','alm','mos','kir','saf'].map(k=>say[k]||0).join('.'));
   Object.keys(S.zaferler||{}).forEach(k=>{if(!R.zaferler[k])R.zaferler[k]=Math.round(S.zaferler[k]/365*10)/10;});
   // hazine/ordu patlaması koruması (botun kendi sorunu): çok fazla para birikirse nakit sınırla
   }
 }catch(e){E('döngü',e);if(Object.values(err).some(x=>x>5))break;gun++;}
}
const say=tutarlilik();
if(process.env.LOGW)console.log('LOG',JSON.stringify(S.dunyaLog156));console.log(JSON.stringify({kn:(R.kn||[]).slice(0,12),seed:SEED,strat:STRAT,zorluk:S.zorluk,yil:Math.round(gun/365),sn:Math.round((Date.now()-ev0)/1000),para:Math.round(S.para),sehir:G.mulkler().length,maxS:R.maxS,kayip:R.kayip,rus:R.rus||0,fethet:R.fethet,kredi:R.kredi,tahsil:R.tahsil,haciz:R.haciz,olum:R.olum,varis:R.varis,bitis:R.bitis||null,olumLog:olumLog.slice(0,8),unvan:G.unvanOyuncu(),nam:G.nam(),zafer:R.zaferler,dunya:say,tl:R.tl,tutarsiz:[...new Set(R.tutarsiz)].slice(0,5),nan:Object.keys(R.nan).slice(0,5),undef:R.undef,err}));
