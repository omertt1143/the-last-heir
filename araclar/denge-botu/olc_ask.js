/* Gönül ve evlilik ölçümü: oyuncu bir şehirde ev tutar, oradaki kadınlarla tanışır, her gün yüz yüze konuşur
   (oyun_54'ün kendi sahneleri; seçenekleri oyuncu seçer), gönül 70 olunca oyun_98'in teklif yolunu dener.
   Sonra bir sonraki kadına geçer. Ölçülen: kaç günde 70, kaç sahne, söz bitiyor mu, evlilik kaça mal oldu.
   node olc_ask.js <strateji akilli|rastgele|armagan> <tohum> [gün=400] [şehirSayısı=4] */
'use strict';
const {O,yeniOyun,modalKapat}=require('./ortak.js');
const STR=process.argv[2]||'akilli',TOH=+process.argv[3]||1,GUN=+process.argv[4]||400,SEH=+process.argv[5]||4;
const S=yeniOyun(TOH);S.para=60000;S.itibar=Math.max(S.itibar,5000);/* nam: lord kızı şartı ölçümü bozmasın */
const F=O.oy('window.__fl54'),NK=O.oy('window.__nk98');const R=Math.random;
const cikti={STR,TOH,kadin:[],sahneYok:0,gun:0,hata:null};
/* ev: evlilik şartı ve mektup masası */
S.panel=null;O.tikla({b:'mulk'});O.tikla({a:'krl',t:'ev159',k:'al'});S.panel=null;
const sehirler=[S.sehir];
function hedefler(){return S.kisiler.filter(k=>k.cins==='k'&&!k.evli&&k.sehir===S.sehir&&!k.olu);}
function tanis(k){try{O.oy(`sohbetAc('${k.id}')`);O.oy(`sohbetSec('tanis')`);}catch(e){cikti.hata=String(e.message).slice(0,80);}S.sohbet=null;}
function konus(k){const w=F.kim('k:'+k.id);if(!w)return {yok:1};const t=F.T(w.key);let sahne=0,secim=0,g0=k.gonul;
 for(let s=0;s<(+process.env.SAHNE||3);s++){/* gerçek oyuncu "dahası" ile birkaç sahne açabilir; günlük gönül sınırı 16 */
  if(t.kus===S.gun)break;if(!t.sahne&&!F.sahneAc(w)){cikti.sahneYok++;break;}sahne++;let g=0;
  while(t.sahne&&g++<40){const L=F.secenek(w);if(!L.length){t.sahne=null;break;}
   let x;if(STR==='rastgele'||R()<0.2)x=L[Math.floor(R()*L.length)];else x=L.slice().sort((a,b)=>b.o.p-a.o.p)[0];
   const r=F.sec(w,x.o);secim++;if(r==='sur')F.bolumAc(w);else break;}}
 return {sahne,secim,d:k.gonul-g0};}
function armagan(k){/* eski ekrandaki armağan: kadının sevdiği hediye; pazardan alınmış say (para düşülür) */
 const g=k.hediye;try{const f=O.oy(`alis1(S.sehir,'${g}')`)||100;if(S.para<f)return 0;S.para-=f;S.stok[g]=(S.stok[g]||0)+1;}catch(e){S.stok[g]=(S.stok[g]||0)+1;}
 const g0=k.gonul;try{O.oy(`sohbetAc('${k.id}')`);O.oy(`sohbetSec('hediye')`);}catch(e){cikti.hata=String(e.message).slice(0,80);}S.sohbet=null;return k.gonul-g0;}
let aktif=null;const kayit={};
for(let gun=0;gun<GUN;gun++){
 if(!aktif){const L=hedefler().filter(k=>!kayit[k.id]);if(!L.length){/* bu şehirde kimse kalmadı: yakın şehre taşın (ev yine alınır) */
   if(sehirler.length>=SEH)break;const A=O.oy('CITIES')[S.sehir];const C=O.oy('CITIES');const c=Object.keys(C).filter(x=>!sehirler.includes(x)).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y))[0];
   S.sehir=c;sehirler.push(c);S.mod='sehir';S.ev2=null;S.panel=null;O.tikla({b:'mulk'});O.tikla({a:'krl',t:'ev159',k:'al'});S.panel=null;continue;}
  aktif=L[0];tanis(aktif);kayit[aktif.id]={ad:aktif.ad,tur:aktif.tur,kis:aktif.kis,bas:S.gun,gonul0:aktif.gonul,sahne:0,secim:0,gunluk:[],armagan:0};}
 const K=kayit[aktif.id];const r=konus(aktif);K.sahne+=r.sahne||0;K.secim+=r.secim||0;let a=0;if(STR==='armagan'||(STR==='akilli'&&(r.d||0)<8)){a=armagan(aktif);K.armagan+=a;}
 K.gunluk.push((r.d||0)+a);
 if(aktif.gonul>=70){const w=F.kim('k:'+aktif.id);K.g70=S.gun-K.bas;K.eksik=NK.sartlar(w).filter(x=>!x[0]).map(x=>x[1]);
  if(!NK.eksik(w)){if(!NK.riza(w)){NK.huzur(w,true);K.sinav=1;}const p0=S.para;const m=NK.sor(w,0);K.evlendi=m==='';K.bedel=p0-S.para;K.mesaj=m;}
  if(!K.evlendi)K.evlenmedi=1;modalKapat();S.dugun=null;aktif=null;}
 else if(S.gun-K.bas>120){K.vazgecti=1;aktif=null;}
 try{O.oy('gunIsle()');}catch(e){}modalKapat();
}
cikti.gun=S.gun;cikti.kadin=Object.values(kayit).map(K=>({ad:K.ad,tur:K.tur,kis:K.kis,g70:K.g70,sahne:K.sahne,secim:K.secim,armagan:K.armagan,evlendi:!!K.evlendi,bedel:K.bedel,vazgecti:!!K.vazgecti,eksik:K.eksik,mesaj:K.mesaj&&K.mesaj.slice(0,60),ilk10:K.gunluk.slice(0,10)}));
try{cikti.esSay=O.oy('window.__a52.esler().length');}catch(e){}cikti.hataO=O.HATA;
O.yaz(JSON.stringify(cikti));
