/* ZİNCİR: kalabalığın karşısına tek başına. Kaç kişilerse hepsi gelir, biri düşünce öbürü koşar; savaş kendiliğinden bitmez.
   Zar yoktur: sonucu oyuncunun becerisi ve eli belirler. Can ve nefes taşınır. Bu dosya yalnız sayıdır, çizim bilmez.
   tur: er | kalkan | usta | reis */
const ZTUR={er:{ad:'Haydut',b:[190,300],gerek:2,ek:0},kalkan:{ad:'Kalkanlı haydut',b:[240,360],gerek:3,ek:0},usta:{ad:'Eli ağır haydut',b:[340,480],gerek:3,ek:0},reis:{ad:'Haydut reisi',b:[560,620],gerek:6,ek:0}};
/* i. düşman (0'dan): sonuncusu reis; aralarda kalkanlı ve usta; sona doğru güçlenirler */
function zincirKisi(i,n,zor){const son=n>4&&i===n-1,k=son?'reis':i%6===5?'usta':i%3===2?'kalkan':'er',T=ZTUR[k],u0=n>1?i/(n-1):0,b=Math.round((T.b[0]+(T.b[1]-T.b[0])*u0)*(zor||1)),u=b/1000;
 return {tur:k,ad:T.ad,gerek:T.gerek,model:son?'bey':['hay','orm','dag'][k==='kalkan'?2:i%3===0?0:1],R:{ad:T.ad,beceri:b,ek:0,hasar:12,ara:Math.max(460,880-440*u)*(k==='kalkan'?1.2:1),ofke:140-85*u,bag:135-42*u,firsat:3700-2100*u,atak:k==='usta',karsi:k==='kalkan'||k==='reis',aldat:k==='reis'?1:0,kac:0}};}
/* dövüş kısa sürsün: bloğa çarpan darbe de dengesini bozar, ayak takımı yönünü geç okur */
function zincirAyar(d,K){d.S={...d.S,kir:K.tur==='reis'?30:K.tur==='kalkan'?26:36};d.RB.kaydir*=K.tur==='er'?1.3:K.tur==='reis'?1:1.12;d.sabir=350;}
/* oyuncunun beceriden gelen gücü: darbesi ağırlaşır, yediği hafifler */
const zincirGuc=b=>({carp:1+Math.min(1000,b)/1400,vurus:Math.round(13-Math.min(1000,b)*.006)});
if(typeof module!=='undefined')module.exports={zincirAyar,zincirKisi,zincirGuc,ZTUR};
