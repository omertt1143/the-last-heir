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
/* YORGUNLUK (Ömer, 2 Ocak: "bütün haydutları kendim öldürebiliyorum, kimseye gerek kalmıyor"): her rakip dinlenmiş kola gelmez.
   Devrilen her adam kolu yorar; kaç kişiye dayandığını dövüş becerisi belirler (zincirTaze). Ötesinde nefes geç dolar, blok ağırlaşır, kılıç yavaşlar, yenen darbe büyür.
   Zar yoktur, sınır yazılı değildir: iyi oynayan biraz daha götürür. Ordun varken geri çekilmek dinlendirir (ekran.js zinDevam). */
const zincirTaze=b=>3+Math.min(1000,b)/62;
const zincirYor=(yor,b)=>Math.max(0,Math.min(1,(yor-zincirTaze(b))/5));
function zincirYorgun(d,yor,b){const u=d.yorgun=zincirYor(yor,b);if(!u)return 0;d.B.toplar*=1-.7*u;d.B.germe*=1+.5*u;d.B.savur*=1+.3*u;d.B.pencere*=1-.45*u;d.blokYuk*=1+2.2*u;d.o.vurus=Math.round(d.o.vurus*(1+.8*u));d.RB.savur*=1-.3*u;d.RB.kaydir*=1-.25*u;d.nefes=Math.min(d.nefes,100-45*u);return u;}
if(typeof module!=='undefined')module.exports={zincirAyar,zincirKisi,zincirGuc,zincirTaze,zincirYor,zincirYorgun,ZTUR};
