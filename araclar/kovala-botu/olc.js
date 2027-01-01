/* Kovalama ölçümü (31 Aralık, yalnız araç, oyuna girmez): haritada haydutların oyuncuyu kovalaması ve oyuncunun haydut kovalaması.
   node olc.js <tohum> [gün=240]   ·   KOK=/başka/klon ile başka dal ölçülür. Kovalamaca modülü (oyun_97) tarayıcıdaymış gibi yüklenir (ortam AV97).
   Tarayıcıdaki gerçek süre kapısı (izin: son olaydan 24 sn) ve yol kesenden sonraki iki temiz sefer (ys) burada taklit edilir. */
'use strict';
process.env.AV97='1';
const O=require('../deneyim-botu/ortam.js');
const TOH=+process.argv[2]||1,GUN=+process.argv[3]||240;
O.yukle(TOH);const oy=c=>O.oy(c),S=()=>oy('S'),bas=(d,t)=>O.tikla(d,t||'');
bas({a:'yeni'},'Yeni hayat');S().ad='Bot'+TOH;bas({a:'civ',i:String(TOH%6)});bas({a:'dogum',k:['bursa','venedik','moskova','tebriz','paris','krakow'][TOH%6]});bas({a:'kimlikIleri'});
for(let i=0;i<3;i++)bas({a:'secim',i:'0'});bas({a:'yer',y:'han'});bas({a:'basla'},'Başla');
if(!S()||S().ekran!=='oyun'){console.error('başlamadı');process.exit(1);}
const s0=S();s0.rp229serbest=1;s0.hikayeKart=null;s0.parsomen=false;s0.ruya=null;if(s0.zincir)s0.zincir.adim=99;s0.tanit=new Proxy({},{get:()=>1,set:()=>true});
/* gerçek süre taklidi: her adım 100 ms; olay ekranı varken "son olay" saati ilerler */
const Y={t:0,so:0,ys:0,hk:0};oy('window.__yt78').izin=dk=>Y.t-Y.so>=dk*6e4;oy('window.__yt78').YT=()=>Y;oy('window.__yt78').kapali=0;
const olayVar=()=>{const s=S();return !!(s.enc||s.dv67||s.olay161||s.konusma||s.kr226||s.kov218||s.savas||s.duello||s.mola||s.yerOlay||s.hikayeKart||s.esir207);};
const kapat=()=>{const s=S();['enc','dv67','olay161','konusma','kr226','savas','duello','mola','yerOlay','hikayeKart','esir207','esirSecim','son','ikna','sohbet','tanis','dugun','ruya','parsomen'].forEach(k=>s[k]=null);if(s.aktif&&s.aktif.durdu){s.aktif.durdu=false;}};
function ordu(n,bin){const s=S();s.ordu=n?{acemi:n}:{};s.asker.sayi=n;s.beceri.binicilik=bin||0;s.stok.bugday=900;s.para=Math.max(s.para,4000);s.can=100;s.enerji=100;s.gorevler=[];}
const C=()=>oy('CITIES'),uz=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function yakin(n){const s=S(),A=C()[s.sehir];return Object.keys(C()).filter(c=>c!==s.sehir).sort((p,q)=>uz(C()[p],A)-uz(C()[q],A)).slice(0,n);}
/* ---------- A) yolda kovalanma ---------- */
function yolculuk(N,R){const s=S();const KAPI={};let kov=null,bas0=0,yak=0,kurt=0,sefer=0,firsat=0,adimS=0,gun0=s.gun,yolGun=0;
 const kv=oy('window.__av97');
 let bos=0;while(s.gun-gun0<N&&bos<400){const hedef=yakin(6)[Math.floor(Math.random()*6)];s.hedef=hedef;s.mod='dunya';s.panel=null;oy('UI').erzakUyari=null;
  if(Y.ys>0)Y.ys--;/* yol kesenden sonraki iki temiz sefer (tarayıcıda yol() düşer) */
  try{oy('yolaBasla(true)');}catch(e){}if(!s.aktif){s.mod='sehir';bos++;if(bos%50===0){s.gun++;}continue;}bos=0;sefer++;const a=s.aktif;let n=0,bu=0;yolGun+=a.gun||0;
  while(s.aktif===a&&n++<6000){Y.t+=100;if(olayVar())Y.so=Y.t;
   if(s.enc&&s.enc.tip==='haydut'){if(!Y.hk){Y.hk=1;Y.ys=2;}}else Y.hk=0;
   if(s.kov218){if(s.kov218.av)yak++;kapat();s.kov218=null;if(s.aktif)s.aktif.durdu=false;continue;}
   if(olayVar()||s.aktif.durdu){kapat();continue;}
   /* fırsat: kovalama koşuluna uyan bir çete 3-8 uzakta mı (kapılar hariç) */
   if(process.env.KAPI&&!a.kv97&&a.p>.08&&a.p<.7){adimS++;try{const P=oy('yolXY(S.aktif)'),as=Math.floor(s.asker.sayi||0);if((s.ceteler||[]).some(c=>!c.olu&&!c.prl&&!c.od&&!c.gorev&&c.sayi>=Math.max(4,as*(kv.YOL_ESIK||.9))&&uz(c,P)>3&&uz(c,P)<8)){firsat++;
     const G=oy('window.__gr99'),kp=a.kv97n?'bu_yolda_kovalandi':a.gun<3?'kisa_yol':a.hk?'yakalandin_bu_yolda':(s.gun-(s.kvS97==null?-99:s.kvS97)<kv.ARA)?'ara_gun':Y.ys>0?'yol_kesenden_sonra':Y.t-Y.so<24000?'24_sn':(s.ceteler||[]).every(c=>!(c.sayi>=Math.max(4,as*(kv.YOL_ESIK||.9))&&uz(c,P)>3&&uz(c,P)<8)||(G&&G.korur(P.x,P.y,c.sayi))||a.yer===c.id||(a.cg&&a.cg[c.id]))?'devriye_ya_da_hedef':'gecti';KAPI[kp]=(KAPI[kp]||0)+1;}}catch(e){}}
   const k0=!!a.kv97;try{oy('adim()');}catch(e){break;}if(!k0&&a.kv97){bas0++;bu=1;}
  }
  if(bu&&!s.kov218)kurt++;
  if(s.mod==='dunya'&&!s.aktif){s.mod='sehir';}kapat();if(s.av97){oy('window.__av97').birak(1);}}
 return {sefer,yolGun,kovalamaBasladi:bas0,yakalandi:yak,kurtuldu:Math.max(0,bas0-yak),uygunCeteAdimPay:adimS?+(firsat/adimS*100).toFixed(1):undefined,kapi:process.env.KAPI?KAPI:undefined};}
/* ---------- B) haydut kovalamak ---------- */
function av(R){const s=S(),K=oy('window.__av97');const sonuc={};let tahminHata=[];
 const L=(s.ceteler||[]).filter(c=>!c.olu&&!c.prl&&!c.od&&!c.rs&&uz(c,C()[s.sehir])<16).sort((a,b)=>uz(a,C()[s.sehir])-uz(b,C()[s.sehir])).slice(0,6);
 for(const c0 of L){const yedek=JSON.parse(JSON.stringify(s.ceteler));s.mod='dunya';s.panel=null;s.aktif=null;const A=C()[s.sehir];s.poz218={x:A.x,y:A.y};
  const c=s.ceteler.find(x=>x.id===c0.id);const t=K.tahmin('cete',c);const e=K.dugme('cete',c).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  K.basla('cete',c.id);let n=0;const g0=s.gun;while(s.av97&&n++<5000){K.adim();['kr226','son','dv67','konusma','olay161','mola','hikayeKart'].forEach(k=>s[k]=null);}
  const ne=s.savas?'yakaladin_savas':s.duello?'yakaladin_duello':s.kov218?'onlar_yakaladi':oy("String((document.getElementById('np169k')||{}).innerHTML||'')").includes('İnlerini')?'inine_kacti':'izini_kaybettirdi';
  const k=c.sayi+'kişi';(sonuc[ne]=sonuc[ne]||[]).push(k+' '+(s.gun-g0)+'g'+(t==null?' (tahmin: yetişilmez)':' (tahmin '+t.toFixed(1)+'g)'));
  kapat();s.kov218=null;s.encCete=null;s.av97=null;s.ceteler=yedek;oy('ceteSenkron()');s.mod='sehir';s.poz218=null;}
 return sonuc;}
/* ---------- C) haritada dururken (ordugâh) ---------- */
function ordugah(N){const s=S(),K=oy('window.__av97');let fark=0,yak=0,kurt=0,deneme=0;
 for(let i=0;i<N;i++){const cs=Object.keys(C()),A=C()[cs[Math.floor(Math.random()*cs.length)]];let P=null;for(let k=0;k<20&&!P;k++){const g=Math.random()*6.283,x=A.x+Math.cos(g)*8,y=A.y+Math.sin(g)*8;if(!oy(`denizde(${x},${y})`))P={x,y};}if(!P)continue;
  deneme++;s.aktif=null;s.av97=null;s.mod='dunya';s.panel=null;s.poz218=P;s.kvS97=null;Y.so=Y.t-60000;
  /* çevrede gerçek çete dağılımı: oyunun kendi çete üreticisiyle 6 çete (ceteYeni yakına doğurur) */
  const yedek=s.ceteler;s.ceteler=[];for(let k=0;k<6;k++){const c=oy('ceteYeni')(cs.find(c=>C()[c]===A),k%2===0);if(c)s.ceteler.push(c);}oy('ceteSenkron()');
  if(K.gozcu){K.gozcu();oy('globalThis')}/* aynı saniye kısıtı: sanal saat ilerlet */O.ilerle(1100);if(K.gozcu&&!s.av97)K.gozcu();
  if(s.av97){fark++;let n=0;while(s.av97&&n++<4000){K.adim();['kr226','son','dv67','konusma','olay161','mola','hikayeKart'].forEach(k=>s[k]=null);}if(s.kov218)yak++;else kurt++;}
  kapat();s.kov218=null;s.encCete=null;s.av97=null;s.ceteler=yedek;oy('ceteSenkron()');}
 s.mod='sehir';s.poz218=null;return {deneme,farkEtti:fark,yakaladi:yak,izKaybetti:kurt};}
const out={toh:TOH,gun:GUN};
const PR=process.env.PARCA||'oya';
if(PR.includes('o'))for(const [n,b] of [[0,0],[15,0],[40,0]]){ordu(n,b);out['ordugah_asker'+n]=ordugah(40);}
if(PR.includes('y'))for(const [n,b] of [[0,0],[15,0],[40,0],[40,300]]){ordu(n,b);out['yol_asker'+n+(b?'_bin'+b:'')]=yolculuk(GUN);}
if(PR.includes('a'))for(const [n,b] of [[0,0],[12,0],[35,0],[35,300],[120,0]]){ordu(n,b);out['av_asker'+n+(b?'_bin'+b:'')]=av();}
out.hata=O.HATA;out.cerr=O.CERR;O.yaz(JSON.stringify(out,null,1));
