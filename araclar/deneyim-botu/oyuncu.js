/* Oyuncu modeli: insan gibi tepki süresi ve ara sıra yanlış okuma.
   Düelloda ekrandaki hamleyi okur (S.duello.hamle = ekrandaki yazı), doğru karşılığı seçer,
   ama karşılığı tepki süresi kadar geç verir; ERR olasılıkla yanlış tarafa basar. */
'use strict';
const {O}=require('./ortak.js');
const R=()=>Math.random();
/* normal dağılım (Box-Muller); tohumlu Math.random ile tekrarlanabilir */
function normal(m,s){const u=1-R(),v=R();return m+s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
const DOGRU={sol:'bsol',sag:'bsag',ust:'egil',gsol:'vsag',gsag:'vsol',acik:'vsol'};
const YANLIS={bsol:'bsag',bsag:'bsol',egil:'bsol',vsag:'vsol',vsol:'vsag'};
/* tip: {rt: ortalama tepki sn, sd, err: yanlış okuma oranı} */
const TIPLER={usta:{rt:0.45,sd:0.12,err:0.03},iyi:{rt:0.7,sd:0.2,err:0.07},orta:{rt:1.0,sd:0.3,err:0.12},acemi:{rt:1.5,sd:0.45,err:0.2}};
function duelloOyna(tip){const S=O.oy('S');const P=typeof tip==='string'?TIPLER[tip]:tip;let g=0,tur=0;
 while(S.duello&&!S.duello.bitti&&g++<400){const d=S.duello;
  if(d.faz==='sec'){const t0=d.tur;const rt=Math.max(0.18,normal(P.rt,P.sd));O.ilerle(Math.round(rt*1000));
   if(!S.duello||S.duello.bitti||S.duello.faz!=='sec'||S.duello.tur!==t0)continue;/* süre doldu: oyun kendisi cevapladı */
   let k=DOGRU[S.duello.hamle]||'bsol';if(R()<P.err)k=YANLIS[k]||k;tur++;O.tikla({a:'duello',k});}
  else O.ilerle(300);}
 const d=S.duello;const r=d?{zafer:!!d.zafer,bitti:!!d.bitti,can:d.can,canMax:d.canMax,tur:d.tur,gerek:d.gerek,kalan:d.kalan,tip:d.tip,blokKir:d.blokKir||0,rBlok:d.rBlok||0}:{yok:1};
 return r;}
function duelloKapat(){const S=O.oy('S');if(S.duello){try{O.oy('duelloKapat()');}catch(e){S.duello=null;}}O.cizer();}
module.exports={duelloOyna,duelloKapat,TIPLER,normal,DOGRU};
