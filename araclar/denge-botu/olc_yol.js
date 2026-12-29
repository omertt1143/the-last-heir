/* Yol olayları: oyuncu gerçek yolculuk yapar (harita › şehir › Yola çık, oyunun kendi adim döngüsü),
   her seferde neyle karşılaştığı sayılır. Node'da yol kontrolü sefer başına bir kez yapılır (oyun_78 yol(): DOM yokken);
   tarayıcıda ise rastgele olay ancak son olaydan 15 gerçek dakika sonra açılır. Bu betik sefer başına olasılığı ölçer.
   node olc_yol.js <tohum> [sefer=200] [nam=0] [asker=0] */
'use strict';
const {O,yeniOyun}=require('./ortak.js');
const TOH=+process.argv[2]||1,N=+process.argv[3]||200,NAM=+process.argv[4]||0,ASK=+process.argv[5]||0;
const S=yeniOyun(TOH);S.para=50000;S.itibar=[0,60,300,900,2500,7000][NAM]||0;
if(ASK){try{O.oy(`askerEkle('azap',${ASK})`);S.stok.bugday=(S.stok.bugday||0)+2000;}catch(e){}}
const C=O.oy('CITIES');const sonuc={TOH,N,NAM,ASK,sefer:0,gun:0,haydut:0,olay:0,mola:0,diger:{},takildi:0,haydutluYol:0,sayiOrt:0};
const yakin=()=>{const A=C[S.sehir];return Object.keys(C).filter(c=>c!==S.sehir).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y)).slice(0,6);};
for(let i=0;i<N;i++){S.panel=null;S.mod='sehir';O.tikla({a:'dunyayaCik'});const to=yakin()[Math.floor(Math.random()*6)];O.tikla({c:to});O.cizer();
 const b=O.dugmeler().find(x=>!x.dis&&x.d.a==='yolaCik');if(!b){sonuc.takildi++;S.mod='sehir';continue;}O.bas(b);
 if(!S.aktif||S.aktif.tur!=='yol'){sonuc.takildi++;continue;}const a=S.aktif;sonuc.sefer++;sonuc.gun+=a.gun;try{if(O.oy(`yolHaydutlu('${a.from}','${a.to}')`))sonuc.haydutluYol++;}catch(e){}
 let g=0;while(S.aktif&&g++<5000){if(S.aktif.durdu){if(S.enc){if(S.enc.tip==='haydut'){sonuc.haydut++;sonuc.sayiOrt+=S.enc.sayi||0;}else if(S.enc.tip==='olay')sonuc.olay++;else sonuc.diger[S.enc.tip]=(sonuc.diger[S.enc.tip]||0)+1;S.enc=null;}
   else if(S.mola){sonuc.mola++;S.mola=null;}else{const k=Object.keys(S).find(x=>S[x]&&typeof S[x]==='object'&&/^(yerOlay|hikayeKart|savas|duello|konusma|dv67|olay161)$/.test(x));sonuc.diger[k||'?']=(sonuc.diger[k||'?']||0)+1;if(k)S[k]=null;}
   S.aktif.durdu=false;}
  try{O.oy('adim()');}catch(e){S.aktif=null;}}
 ['yerOlay','hikayeKart','savas','duello','konusma'].forEach(k=>{if(S[k])S[k]=null;});}
sonuc.sayiOrt=sonuc.haydut?Math.round(sonuc.sayiOrt/sonuc.haydut):0;sonuc.haydutSefer=+(sonuc.haydut/Math.max(1,sonuc.sefer)).toFixed(3);sonuc.olaySefer=+((sonuc.haydut+sonuc.olay)/Math.max(1,sonuc.sefer)).toFixed(3);sonuc.gunSefer=+(sonuc.gun/Math.max(1,sonuc.sefer)).toFixed(1);
sonuc.hata=O.HATA;O.yaz(JSON.stringify(sonuc));
