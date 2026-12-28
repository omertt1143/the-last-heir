/* ŞEHİR ŞEHİR ARANMA (window.__ar99; durum S.yeralti.sehIsi {şehir: 0–100}; Ömer, 28 Aralık: "şehir değişince aranman bitse… uyuyup bekliyor")
   · S.yeralti.heat artık bir sayı değil kapıdır: okuyan da yazan da oyuncunun BULUNDUĞU şehrin aranmasına ulaşır. Eski kod değişmeden çalışır, kayıtta o anki değer yine yazılır.
   · Başka şehri ilgilendiren kod heat'e yazmaz: ekle(c,n), çetenin haftalık izi cete(c,n), okumak için oku(c).
   · Bulunduğun şehirde aranma eskisi gibi günde 0,8 düşer (oyun_08). Uzaktaki şehir günde 3 unutur; başında olduğun çetenin şehri unutmaz, orada yine 0,8'dir (adamların adını yaşatır).
   · Büyük işin (YAY) ünü aynı krallığın öteki şehirlerine yarı yarıya yayılır; sınırı geçen temizdir.
   · 40 ve 60'ı geçince bir kez "burada tanındın" denir ve en sakin yakın şehir söylenir (uyari). Zar yok. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ar99||typeof gunIsle!=='function')return;
var cl=function(v){return Math.max(0,Math.min(100,v));},R0=Math.round,UZAK=3,EV=.8,CETE=2,YAY={konvoy:.5,saray:.5};
/* kayıttan gelen düz sayıyı şehir defterine bağlar */
function bag(y,s){if(!y)return y;var d=Object.getOwnPropertyDescriptor(y,'heat');if(d&&d.get)return y;
 if(!y.sehIsi||typeof y.sehIsi!=='object'){y.sehIsi={};var h=+y.heat||0,c=(s||S).sehir;if(h>0&&c)y.sehIsi[c]=cl(h);}
 Object.defineProperty(y,'heat',{configurable:true,enumerable:true,get:function(){return (S&&y.sehIsi[S.sehir])||0;},set:function(v){if(S&&S.sehir)koy(y,S.sehir,v);}});return y;}
function koy(y,c,v){v=cl(+v||0);if(v>0)y.sehIsi[c]=v;else delete y.sehIsi[c];}
var Y=function(){return bag(S.yeralti=S.yeralti||{});};
var oku=function(c){return (S&&c&&Y().sehIsi[c])||0;};
function ekle(c,n){if(!S||!CITIES[c]||!n)return;var y=Y();koy(y,c,oku(c)+n);}
var enCok=function(L){return L.reduce(function(a,c){return Math.max(a,oku(c));},0);};
/* yolda ve haritada yürürken çıktığın şehir de geride kalmıştır */
var uzakta=function(){return !!(S.poz218||S.aktif&&S.aktif.tur==='yol');};
function unut(){var y=Y(),b=y.bilgi||{},sh=b.sahte?.8:0;Object.keys(y.sehIsi).forEach(function(c){var h=(y.lider||{})[c]?EV:UZAK+sh;
  if(c===S.sehir){if(!uzakta())return;h-=EV+sh;/* bu kadarını oyun_08 düştü */}if(h>0)koy(y,c,y.sehIsi[c]-h);});}
function yay(k,h){if(!YAY[k]||!(h>0))return '';var c=S.sehir,s=sahipOf(c),n=R0(h*YAY[k]),L=Object.keys(CITIES).filter(function(x){return x!==c&&CITY_EK[x]&&sahipOf(x)===s;});
 if(!L.length||!n)return '';L.forEach(function(x){ekle(x,n);});return 'Haber bütün krallığa yayıldı: öteki şehirlerinde de aranma +'+n+'.';}
/* en sakin yakın şehir: hem az aranılan hem kısa yol */
var on='',onV=null;
function sakin(){var y=Y(),k=S.sehir+'|'+S.gun+'|'+JSON.stringify(y.sehIsi);if(k===on)return onV;var e=null;
 Object.keys(CITIES).forEach(function(c){if(c===S.sehir||!CITY_EK[c]||oku(c)>=40)return;var g=99;try{g=yolBilgi(c).g;}catch(x){}var p=g+oku(c)*.3;if(!e||p<e.p)e={c:c,g:g,h:R0(oku(c)),p:p};});on=k;return onV=e;}
function sakinYaz(){var s=S.aktif?null:sakin();return s?'Sakin yer: '+CITIES[s.c].ad+' · aranma '+s.h+' · '+s.g+' gün':'';}
/* bir eşik ilk aşıldığında yazı döndürür; aranma eşiğin 15 altına inince yeniden söyler */
function uyari(){if(!S||!S.yeralti||!S.sehir||!CITIES[S.sehir])return '';var y=Y(),c=S.sehir,h=oku(c),u=y.uy99=y.uy99||{},e=u[c]||0;if(e&&h<e-15){e=h<25?0:40;if(e)u[c]=e;else delete u[c];}
 var n=h>=60?60:h>=40?40:0;if(n<=e)return '';u[c]=n;var s=sakin();
 return (n===60?CITIES[c].ad+' seni arıyor, hancı bile iş vermez.':CITIES[c].ad+' seni tanıdı, işler tehlikeli.')+(s?' Başka şehre geç: '+CITIES[s.c].ad+' sakin, '+s.g+' gün.':'');}
/* aranılan şehirler, çoktan aza */
var liste=function(){var o=Y().sehIsi;return Object.keys(o).filter(function(c){return CITIES[c]&&R0(o[c])>0;}).sort(function(a,b){return o[b]-o[a];}).map(function(c){return [c,R0(o[c])];});};

{var _g=gunIsle;gunIsle=function(){if(S)Y();var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')unut();}catch(e){if(window.console)console.error('ar99',e);}return r;};}
{var _y=yukle;yukle=function(){var s=_y.apply(this,arguments);try{if(s&&s.yeralti)bag(s.yeralti,s);}catch(e){}return s;};}
{var _r=render;render=function(){try{if(S&&S.ekran==='oyun'){Y();if(!S.savas&&!S.duello&&!S.aktif){var m=uyari();if(m&&window.__sy79&&__sy79.bil)__sy79.bil('🚨 '+m);}}}catch(e){if(window.console)console.error('ar99r',e);}return _r.apply(this,arguments);};}
{var _k=krlTik;krlTik=function(){if(S)Y();return _k.apply(this,arguments);};}
window.__ar99={oku:oku,ekle:ekle,cete:function(c,n){ekle(c,n*CETE);},enCok:enCok,yay:yay,sakin:sakin,sakinYaz:sakinYaz,uyari:uyari,liste:liste,bag:bag};
})();
