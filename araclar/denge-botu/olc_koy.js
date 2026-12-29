/* Kendi köyün (oyun_99_koykur): köy kurulur, kâhya kendi büyütür; kasanın büyümesi ve basamaklar yıl yıl yazılır.
   BODY=1 gerekir (köy dosyası DOM ister). node olc_koy.js <tohum> [yıl=10] [şehir=bursa] */
'use strict';
const {O,yeniOyun,gunGec,modalKapat}=require('./ortak.js');
const TOH=+process.argv[2]||1,YIL=+process.argv[3]||10,SEH=process.argv[4]||'bursa';
const S=yeniOyun(TOH);S.itibar=+(process.env.ITIBAR||2600);S.para=20000;O.oy("askerEkle('azap',100)");S.stok.bugday=400;
const KY=O.oy('window.__ky99');const r={TOH,SEH,var:!!KY,yil:[]};
if(!KY){O.yaz(JSON.stringify(r));process.exit(0);}
const C=O.oy('CITIES')[SEH];let kur=false;
for(let i=0;i<40&&!kur;i++){const a=i*0.9,d=4+(i%5);const x=+(C.x+Math.cos(a)*d).toFixed(2),y=+(C.y+Math.sin(a)*d*0.85).toFixed(2);
 let e;try{e=KY.engelYer(x,y);}catch(x2){e='hata';}if(e)continue;const t=KY.tur(x,y);
 try{KY.kurK({x,y,c:SEH,kul:O.oy(`SEHIR_KULTUR('${SEH}')`),t},'Deneme');}catch(x3){r.kurHata=String(x3.message).slice(0,80);}
 kur=!!(S.ky99&&S.ky99.k);if(kur){r.tur=t;r.x=x;r.y=y;}}
r.kur=kur;if(!kur){r.hata=O.HATA;O.yaz(JSON.stringify(r));process.exit(0);}
const K=()=>S.ky99.k;let alinan=0;
for(let y=1;y<=YIL;y++){for(let g=0;g<372;g++){S.para=Math.max(S.para,5000);gunGec(1);modalKapat();
  if(S.ky99&&S.ky99.bsk&&!S.ky99.bsk.coz){/* baskın penceresi: kâhya dört gün sonra dövüşür */}
 }
 const k=K();r.yil.push({y,kad:k.kad,halk:Math.round(k.halk),akce:Math.round(k.akce),odun:Math.round(k.odun),tas:Math.round(k.tas),huzur:Math.round(k.huzur),def:k.def||0,hes:(()=>{try{return O.oy('(function(){return null})()');}catch(e){return null;}})()});
 if(process.env.CEK&&k.akce>500){alinan+=k.akce-500;k.akce=500;}}
const k=K();r.son={p:k.p.filter(Boolean).map(q=>q.t+q.l+(q.y?'y':'')),cit:k.cit,sur:k.sur,halk:Math.round(k.halk),emir:k.emir,yer:(KY.KADEME[k.kad].yer)};r.alinan=alinan;r.ayA=S.ky99.ayA||0;r.ayC=S.ky99.ayC||0;r.kademe=O.oy('window.__ky99.KADEME').map(x=>x.ad);r.hata=O.HATA;O.yaz(JSON.stringify(r));
