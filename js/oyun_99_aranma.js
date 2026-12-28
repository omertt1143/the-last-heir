/* ŞEHİR ŞEHİR ARANMA (window.__ar99; durum S.yeralti.sehIsi {şehir: 0–100}; Ömer, 28 Aralık: "şehir değişince aranman bitse… uyuyup bekliyor")
   · S.yeralti.heat artık bir sayı değil kapıdır: okuyan da yazan da oyuncunun BULUNDUĞU şehrin aranmasına ulaşır. Eski kod değişmeden çalışır, kayıtta o anki değer yine yazılır.
   · Başka şehri ilgilendiren kod heat'e yazmaz: ekle(c,n), çetenin haftalık izi cete(c,n), okumak için oku(c).
   · Bulunduğun şehirde aranma eskisi gibi günde 0,8 düşer (oyun_08). Uzaktaki şehir günde 3 unutur; başında olduğun çetenin şehri unutmaz, orada yine 0,8'dir (adamların adını yaşatır).
   · Büyük işin (YAY) ünü aynı krallığın öteki şehirlerine yarı yarıya yayılır; sınırı geçen temizdir.
   · DÜNYA ARANMASI (Ömer, 28 Aralık; S.yeralti.dun99 {v 0–100, s iş yapılan şehirler, son, avG, sil, uy}): üç ayrı şehirde iş yapınca başlar, şehirdeki artışın beşte biri kadar dolar, 5 günde 1 söner.
     Hiçbir işi KAPATMAZ (oyuncu uyuyup beklemesin): 30'da gidilen şehirde aranma 15'ten, 90'da 30'dan başlar; 60'ta uzun yolda ödül avcısı çıkar (oyun_97 S.avk97 {od:1}, en sık 20 günde bir), 90'da gizli iş kazancı ×1,2 (kat).
     Düşürme: lordun defterinden sildirme (Salon › Bir ricam var), avcıyı yenme −10, lordun işini bitirme −4. Çetenin haftalık izi, yayılan haber ve varışta yazılan taban dünyayı beslemez (sessiz).
   · 40 ve 60'ı geçince bir kez "burada tanındın" denir ve en sakin yakın şehir söylenir (uyari). Zar yok. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ar99||typeof gunIsle!=='function')return;
var cl=function(v){return Math.max(0,Math.min(100,v));},R0=Math.round,UZAK=3,EV=.8,DN=.2,DUS=.2,AVARA=20,SILARA=30,CETE=2,YAY={konvoy:.5,saray:.5};
/* kayıttan gelen düz sayıyı şehir defterine bağlar */
function bag(y,s){if(!y)return y;var d=Object.getOwnPropertyDescriptor(y,'heat');if(d&&d.get)return y;
 if(!y.sehIsi||typeof y.sehIsi!=='object'){y.sehIsi={};var h=+y.heat||0,c=(s||S).sehir;if(h>0&&c)y.sehIsi[c]=cl(h);}
 Object.defineProperty(y,'heat',{configurable:true,enumerable:true,get:function(){return (S&&y.sehIsi[S.sehir])||0;},set:function(v){if(!S||!S.sehir)return;var o=y.sehIsi[S.sehir]||0;koy(y,S.sehir,v);dunArt(S.sehir,(y.sehIsi[S.sehir]||0)-o);}});return y;}
function koy(y,c,v){v=cl(+v||0);if(v>0)y.sehIsi[c]=v;else delete y.sehIsi[c];}
var Y=function(){return bag(S.yeralti=S.yeralti||{});};
var oku=function(c){return (S&&c&&Y().sehIsi[c])||0;};
function ekle(c,n,sessiz){if(!S||!CITIES[c]||!n)return;var y=Y(),o=oku(c);koy(y,c,o+n);if(!sessiz)dunArt(c,oku(c)-o);}
/* ---------- dünya aranması ---------- */
function W(){var y=Y(),d=y.dun99=y.dun99||{v:0,s:{}};d.s=d.s||{};d.v=+d.v||0;return d;}
var basladi=function(){return Object.keys(W().s).length>=3;},dunya=function(){return S&&S.yeralti&&basladi()?W().v:0;};
function dunArt(c,n){if(!(n>0))return;var d=W(),b=basladi();d.s[c]=1;if(b)d.v=cl(d.v+n*DN);}
function dunDus(n){var d=W(),o=d.v;d.v=cl(d.v-n);return R0(o)-R0(d.v);}
var dTaban=function(c){var v=dunya();return sahipOf(c)==='oyuncu'?0:v>=90?30:v>=30?15:0;},kat=function(){return dunya()>=90?1.2:1;};
/* bir şehre varınca adın senden önce gelmiştir */
function varis(){if(uzakta()||!CITIES[S.sehir])return;var d=W(),c=S.sehir;if(d.son===c)return;var ilk=d.son==null;d.son=c;if(ilk)return;var t=dTaban(c),h=oku(c);if(t>h)ekle(c,t-h,1);}
/* 60 ve üstünde ödül avcıları: bir sonraki uzun yolda çıkarlar */
function avci(){var d=W(),K=S.avk97;if(dunya()<60){if(K&&K.od)S.avk97=null;return;}if(!K&&S.gun>=(d.avG||0))S.avk97={od:1,ad:'Ödül avcıları',oran:dunya()>=90?1.3:.9,gun:S.gun};}
function avciCikti(){W().avG=S.gun+AVARA;}
var silB=function(){return R0(dunya()*50/100)*100;},silE=function(){var d=W(),k=(d.sil||-99)+SILARA-S.gun;return k>0?k+' gün sonra yine':S.para<silB()?silB()+' akçe gerek':'';};
function sil(){if(silE()||dunya()<15)return null;var b=silB();S.para-=b;W().sil=S.gun;return [dunDus(25),b];}
function dunUyari(){var d=W(),v=dunya(),e=d.uy||0,n=v>=90?90:v>=60?60:v>=30?30:basladi()?1:0;if(e>1&&v<e-15)e=d.uy=v>=60?60:v>=30?30:1;if(n<=e)return '';d.uy=n;
 return {1:'Üç şehirde iş yaptın, adın şehirden şehre geçiyor. Dünya aranması başladı.',30:'Adın dünyaya yayıldı. Gittiğin her şehir seni biraz tanıyacak.',60:'Başına ödül kondu. Uzun yolda ödül avcıları peşine düşecek.',90:'Dünyanın en çok aranan adamısın. Avcılar kalabalık gelir, ama gizli işler yüzde 20 fazla kazandırır.'}[n];}
var enCok=function(L){return L.reduce(function(a,c){return Math.max(a,oku(c));},0);};
/* yolda ve haritada yürürken çıktığın şehir de geride kalmıştır */
var uzakta=function(){return !!(S.poz218||S.aktif&&S.aktif.tur==='yol');};
function unut(){var y=Y(),b=y.bilgi||{},sh=b.sahte?.8:0;Object.keys(y.sehIsi).forEach(function(c){var h=(y.lider||{})[c]?EV:UZAK+sh;
  if(c===S.sehir){if(!uzakta())return;h-=EV+sh;/* bu kadarını oyun_08 düştü */}if(h>0)koy(y,c,y.sehIsi[c]-h);});}
function yay(k,h){if(!YAY[k]||!(h>0))return '';var c=S.sehir,s=sahipOf(c),n=R0(h*YAY[k]),L=Object.keys(CITIES).filter(function(x){return x!==c&&CITY_EK[x]&&sahipOf(x)===s;});
 if(!L.length||!n)return '';L.forEach(function(x){ekle(x,n,1);});return 'Haber bütün krallığa yayıldı: öteki şehirlerinde de aranma +'+n+'.';}
/* en sakin yakın şehir: hem az aranılan hem kısa yol */
var on='',onV=null;
function sakin(){var y=Y(),k=S.sehir+'|'+S.gun+'|'+JSON.stringify(y.sehIsi)+dTaban(S.sehir);if(k===on)return onV;var e=null;
 Object.keys(CITIES).forEach(function(c){if(c===S.sehir||!CITY_EK[c])return;var q=Math.max(oku(c),dTaban(c));if(q>=40)return;var g=99;try{g=yolBilgi(c).g;}catch(x){}var p=g+q*.3;if(!e||p<e.p)e={c:c,g:g,h:R0(q),p:p};});on=k;return onV=e;}
function sakinYaz(){var s=S.aktif?null:sakin();return s?'Sakin yer: '+CITIES[s.c].ad+' · aranma '+s.h+' · '+s.g+' gün':'';}
/* bir eşik ilk aşıldığında yazı döndürür; aranma eşiğin 15 altına inince yeniden söyler */
function uyari(){return [sehUyari(),S&&S.yeralti?dunUyari():''].filter(Boolean).join(' ');}
function sehUyari(){if(!S||!S.yeralti||!S.sehir||!CITIES[S.sehir])return '';var y=Y(),c=S.sehir,h=oku(c),u=y.uy99=y.uy99||{},e=u[c]||0;if(e&&h<e-15){e=h<25?0:40;if(e)u[c]=e;else delete u[c];}
 var n=h>=60?60:h>=40?40:0;if(n<=e)return '';u[c]=n;var s=sakin();
 return (n===60?CITIES[c].ad+' seni arıyor, hancı bile iş vermez.':CITIES[c].ad+' seni tanıdı, işler tehlikeli.')+(s?' Başka şehre geç: '+CITIES[s.c].ad+' sakin, '+s.g+' gün.':'');}
/* aranılan şehirler, çoktan aza */
var liste=function(){var o=Y().sehIsi;return Object.keys(o).filter(function(c){return CITIES[c]&&R0(o[c])>0;}).sort(function(a,b){return o[b]-o[a];}).map(function(c){return [c,R0(o[c])];});};

{var _g=gunIsle;gunIsle=function(){if(S)Y();var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'){unut();dunDus(DUS);avci();varis();}}catch(e){if(window.console)console.error('ar99',e);}return r;};}
{var _y=yukle;yukle=function(){var s=_y.apply(this,arguments);try{if(s&&s.yeralti)bag(s.yeralti,s);}catch(e){}return s;};}
{var _r=render;render=function(){try{if(S&&S.ekran==='oyun'){Y();varis();if(!S.savas&&!S.duello&&!S.aktif){var m=uyari();if(m&&window.__sy79&&__sy79.bil)__sy79.bil('🚨 '+m);}}}catch(e){if(window.console)console.error('ar99r',e);}return _r.apply(this,arguments);};}
{var _k=krlTik;krlTik=function(){if(S)Y();return _k.apply(this,arguments);};}
/* avcıyı yenen ya da lordun işini bitiren temize çıkar */
{var _cs=ceteSil;ceteSil=function(id){var C=(S.ceteler||[]).find(function(c){return c.id===id&&c.od&&!c.olu;}),r=_cs.apply(this,arguments);if(C){var n=dunDus(10);if(n)haber('🏹 Ödül avcıları dağıldı, başına konan ödülü isteyen azaldı: dünya aranması −'+n+'.');}return r;};}
{var _gb=gorevBitir;gorevBitir=function(g){var r=_gb.apply(this,arguments);try{if(g&&gorevIl(g)>0&&dunya()>0){var n=dunDus(4);if(n)haber('📜 Lordun işini bitirdin, adın biraz temizlendi: dünya aranması −'+n+'.');}}catch(e){}return r;};}
function haber(m){try{gunlukYaz(m);}catch(e){}setTimeout(function(){try{__sy79.bil(m);}catch(e){}},900);}
window.__ar99={dunya:dunya,basladi:basladi,W:W,dunArt:dunArt,kat:kat,avciCikti:avciCikti,sil:sil,silB:silB,silE:silE,dTaban:dTaban,avci:avci,varis:varis,oku:oku,ekle:ekle,cete:function(c,n){ekle(c,n*CETE,1);},enCok:enCok,yay:yay,sakin:sakin,sakinYaz:sakinYaz,uyari:uyari,liste:liste,bag:bag};
})();
