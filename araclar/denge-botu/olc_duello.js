/* Düello ölçümü: gerçek düello motoru, sanal saatle; oyuncu modelinin tepki süresine göre kazanma oranı.
   node olc_duello.js <rakip> <oyuncuTipi> <tohum> [n=20] [dovus=?]
   rakip: arena0|arena1|arena2|sokak|reis   oyuncuTipi: usta|iyi|orta|acemi  */
'use strict';
const {O,yeniOyun}=require('./ortak.js');const {duelloOyna,duelloKapat}=require('./oyuncu.js');
const RAK=process.argv[2]||'arena0',TIP=process.argv[3]||'orta',TOH=+process.argv[4]||1,N=+process.argv[5]||20,DV=process.argv[6];
const S=yeniOyun(TOH);S.para=100000;S.itibar=20000;if(DV!=null&&DV!=='-')S.beceri.dovus=+DV;
const GEAR=process.env.GEAR||'';/* 'zirh' → iyi zırh ve kılıç */
const sonuc=[];
const dv0=S.beceri.dovus,BC=[];for(let i=0;i<N;i++){S.yaraliGun=0;S.can=100;if(DV!=null&&DV!=="-")S.beceri.dovus=+DV;const b0=S.beceri.dovus;try{O.oy('S.enerji=100;if(S.en)S.en=100;');}catch(e){}
 if(RAK.startsWith('arena')){S.panel='arena';O.tikla({a:'arenaGir',i:RAK.slice(5)});}
 else if(RAK==='sokak'){O.oy(`duelloBaslat({tip:'sokak',ad:'Kabadayı',hasar:12,sure:3.2,ek:1})`);}
 else if(RAK==='reis'){O.oy(`duelloBaslat({tip:'reis',ad:'Haydut reisi',hasar:16,sure:3,ek:2})`);}
 if(!S.duello){sonuc.push({acilmadi:1,son:S.son&&S.son.metin&&S.son.metin.slice(0,80)});continue;}
 const d0={hasar:S.duello.hasar,sure:S.duello.sure,gerek:S.duello.gerek,canMax:S.duello.canMax};
 const r=duelloOyna(TIP);r.d0=d0;sonuc.push(r);duelloKapat();BC.push(S.beceri.dovus-b0);}
const ac=sonuc.filter(r=>!r.acilmadi&&r.bitti);
O.yaz(JSON.stringify({RAK,TIP,TOH,DV,dovus:S.beceri.dovus,n:ac.length,kazan:ac.filter(r=>r.zafer).length,ortCan:Math.round(ac.reduce((a,r)=>a+r.can/r.canMax,0)/Math.max(1,ac.length)*100),dovusArtis:+(BC.reduce((a,b)=>a+b,0)/Math.max(1,BC.length)).toFixed(1),ortTur:Math.round(ac.reduce((a,r)=>a+r.tur,0)/Math.max(1,ac.length)),d0:ac[0]&&ac[0].d0,acilmadi:sonuc.filter(r=>r.acilmadi).slice(0,2),hata:O.HATA}));
