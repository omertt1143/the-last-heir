/* Kuşatma ölçümü: oyunun kuşatma kuralları (oyun_11 kusEylem; ekrandaki meydan da bu katsayılarla çalışır).
   Bir şehir kuşatılır, seçilen yolla (H: hep hücum, K: koçbaşı sonra hücum, A: abluka + koç + hücum) sonuna kadar oynanır.
   node olc_kusatma.js <şehir> <ordu> <yol H|K|A> [deneme=10] */
'use strict';
const {O,yeniOyun,modalKapat}=require('./ortak.js');
const C0=process.argv[2]||'konya',ORD=+process.argv[3]||200,YOL=process.argv[4]||'K',N=1,TOH=+process.argv[5]||1;
const r={sehir:C0,ORD,YOL,n:0,zafer:0,gun:0,kayip:0,para:0,yardim:0,savunan:0,b:0,son:[]};
for(let i=0;i<N;i++){const S=yeniOyun(TOH);S.para=60000;S.itibar=1200;S.stok.bugday=900;S.stok.kereste=200;S.stok.demir=120;S.stok.komur=60;
 S.ordu={};O.oy(`askerEkle('azap',${Math.round(ORD*.45)});askerEkle('okcu',${Math.round(ORD*.25)});askerEkle('akinci',${Math.round(ORD*.15)});askerEkle('yeniceri',${ORD-Math.round(ORD*.45)-Math.round(ORD*.25)-Math.round(ORD*.15)})`);O.oy('orduSay()');S.asker.moral=80;
 S.sehir=C0;S.mod='sehir';const sv0=O.oy(`kusSavunan(sehirGarnizon('${C0}'))`);r.savunan=sv0;r.b=O.oy(`CITY_EK['${C0}'].b`);
 let m;try{m=O.oy(`sehirKusatBas()`);}catch(e){r.son.push('hata '+String(e.message).slice(0,60));continue;}if(!S.kusatma){r.son.push('açılmadı: '+String(m).slice(0,60));continue;}
 const n0=O.oy('orduSay()'),p0=S.para,g0=S.gun;let adim=0,yard=0;
 while(S.kusatma&&!(S.kusatma.bitti)&&adim++<80&&S.gun-g0<120){const K=S.kusatma;let k='hucum';
  if(S.savas&&!S.savas.bitti){/* yardım ordusu ya da iç savaş: oyunun emirli savaşı */yard=1;for(let q=0;q<60&&S.savas&&!S.savas.bitti;q++){O.cizer();const L=O.dugmeler().filter(b=>!b.dis&&/^(kendin|emir2)$/.test(b.d.a||''));const b=L.find(x=>x.d.k==='merkez')||L.find(x=>x.d.a==='kendin')||L.find(x=>x.d.k!=='cek');if(!b)break;O.bas(b);}r.ysonuc=(r.ysonuc||'')+(S.savas&&S.savas.sonuc||'?')+' ';try{O.tikla({a:'savasKapat'});}catch(e){}S.savas=null;modalKapat();continue;}
  if(YOL==='K'&&K.sur>40&&(S.stok.kereste||0)>=20)k='koc';
  if(YOL==='A'){if(!K.abl2&&(K.ablukaN||0)<2){K.ablukaN=(K.ablukaN||0)+1;k='abluka';}else if(K.sur>40&&(S.stok.kereste||0)>=20)k='koc';}
  try{m=O.oy(`kusEylem('${k}')`);}catch(e){m='hata '+e.message;}if(!S.savas)modalKapat();/* yardım ordusunun savaşı açık kalsın: kapatmak savaşı bedavaya atlatıyordu */
  if(typeof m==='string'&&/gerek/.test(m)&&k!=='hucum'){try{m=O.oy(`kusEylem('hucum')`);}catch(e){}}}
 const K=S.kusatma;r.n++;const z=!!(K&&K.zafer)||O.oy(`sahipOf('${C0}')`)==='oyuncu';if(z)r.zafer++;r.gun+=S.gun-g0;r.kayip+=n0-O.oy('orduSay()');r.para+=S.para-p0;r.yardim+=yard;if(r.son.length<3)r.son.push(String((K&&K.sonMetin)||m||'').slice(0,90));}
const o=k=>Math.round(r[k]/Math.max(1,r.n));r.ort={gun:o('gun'),kayip:o('kayip'),para:o('para')};O.yaz(JSON.stringify(r));
