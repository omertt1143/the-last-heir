/* SİS (window.__ss93, durum S.sis93): gidilmeyen yer haritada kapalıdır, yalnız şehirler görünür. Oyuncu gezdikçe açılır ve açık kalır.
   Açılmış yerdeki çete, kamp, kervan ve ordu görünür, kapalı yerdeki görünmez. Kural yok, yalnız görünüm; çizimi oyun_29_harita yapar.
   Izgara 160×95 hücredir (hücre 2 birim), S.sis93 içinde base64 bit dizisi olarak durur. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ss93||typeof CITIES==='undefined')return;
var GX=160,GY=95,N=GX*GY,A=null,yazi=null,sahip=null,surum=0;
function R(){var r=11;try{r+=Math.min(6,(S.beceri.izsurme||0)/100);if((S.yoldas||[]).some(function(y){return y.uzm==='izsurme';}))r+=3;}catch(e){}return r;}
function yaz(){var b='',i,j,v;for(i=0;i<N;i+=8){v=0;for(j=0;j<8;j++)if(A[i+j])v|=1<<j;b+=String.fromCharCode(v);}yazi=S.sis93=btoa(b);}
function boya(x,y,r){var d=0,x0=Math.max(0,Math.floor((x-r)/2)),x1=Math.min(GX-1,Math.floor((x+r)/2)),y0=Math.max(0,Math.floor((y-r)/2)),y1=Math.min(GY-1,Math.floor((y+r)/2));
  for(var j=y0;j<=y1;j++)for(var i=x0;i<=x1;i++){var k=j*GX+i;if(!A[k]&&Math.hypot(i*2+1-x,j*2+1-y)<=r){A[k]=1;d++;}}return d;}
/* sisten önceki kayıt: oyuncunun gittiği belli olan şehirlerin çevresi açık başlar */
function eskiden(){var L={},ek=function(o){if(o)Object.keys(o).forEach(function(c){if(CITIES[c])L[c]=1;});};
  ek(S.fiyatDefteri);ek(S.hanciGun);ek(S.kabulGun);ek(S.mulk);(S.atolyeler||[]).forEach(function(a){if(CITIES[a.sehir])L[a.sehir]=1;});[S.dogum,S.sehir].forEach(function(c){if(CITIES[c])L[c]=1;});
  Object.keys(L).forEach(function(c){boya(CITIES[c].x,CITIES[c].y,14);});}
function hazir(){if(!S)return false;if(A&&sahip===S&&yazi===S.sis93)return true;A=new Uint8Array(N);sahip=S;surum++;
  var ok=false;if(typeof S.sis93==='string'){try{var b=atob(S.sis93);if(b.length===N/8){for(var i=0;i<N;i++)A[i]=(b.charCodeAt(i>>3)>>(i&7))&1;ok=true;}}catch(e){}}
  if(ok)yazi=S.sis93;else{eskiden();yaz();}return true;}
function ac(x,y,r){if(!hazir())return 0;var d=boya(x,y,r||R());if(d){yaz();surum++;}return d;}
function acik(x,y){if(!hazir())return true;var i=Math.max(0,Math.min(GX-1,x>>1)),j=Math.max(0,Math.min(GY-1,y>>1));return !!A[j*GX+i];}
/* sis resminin alfa değerleri: kenarı yumuşasın diye bulanıklaştırılır */
function alfa(){hazir();var a=new Float32Array(N),b=new Float32Array(N),i,j,t,q,k,s,n;for(i=0;i<N;i++)a[i]=A[i]?0:1;
  for(t=0;t<2;t++){for(j=0;j<GY;j++)for(i=0;i<GX;i++){s=0;for(q=-1;q<=1;q++){k=Math.max(0,Math.min(GX-1,i+q));s+=a[j*GX+k];}b[j*GX+i]=s/3;}
    for(j=0;j<GY;j++)for(i=0;i<GX;i++){s=0;for(q=-1;q<=1;q++){k=Math.max(0,Math.min(GY-1,j+q));s+=b[k*GX+i];}a[j*GX+i]=s/3;}}
  return a;}
window.__ss93={R:R,ac:ac,acik:acik,alfa:alfa,GX:GX,GY:GY,get surum(){hazir();return surum;},oran:function(){hazir();var n=0;for(var i=0;i<N;i++)n+=A[i];return n/N;}};
})();
