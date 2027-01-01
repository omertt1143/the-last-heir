/* DERİN RESİM (Ömer, 28 Aralık): window.__dr99.
   Ekran ve düğmeler yerinde kalır; yalnız üstteki resim (.hy-s.sl) büyür, derinleşir ve parmakla sağa sola kayar. EKRAN tablosundaki ekranlarda: lordun salonu, demirci, arena, han, ibadethane, sarraf, atölye, tüccar (liman resmi).
   • Resim tek parça bir tablodur (kart/tablo/salon_*.webp; şehrin kültürüne göre dokuz salon). Uzaktaki muhafız ve saraylılar kimsenin yüzü değildir: hükümdar yıla göre değişir, resim yanlış kalmasın diye taht boştur.
     Kesik figürleri salona oturtma denemesi "yapmacık, havada duruyor" diye bırakıldı; geri getirme.
   • Resimdeki iki işaret (NOK) ekrandaki düğmelere basar: taht Konuş'a, saraylılar Kişiler'e. Kural eklemez.
   • Resim kutusu tektir; render() ekranı yeniden kurunca yerine takılır (tak()). Ekrandan çıkınca 20 sn sonra ekran kartı boşaltılır.
   • WebGL2 yoksa ya da resim inmezse eski sahne kalır. Kendi şehrin (sarayın) eski sahnesinde.
   • Düğme düzeltmeleri de burada: üst simgeler 44 piksel, davet kartı (#dv67) düğmelerin değil resmin üstüne gelir, bu ekranların düğmeleri resimli kart.
   Çizen: oyun_99_oda_cizer.js. Sınama: kaynak/test/derin99.py. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||typeof render!=='function'||window.__dr99||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var I='!important;',st=document.createElement('style');st.textContent=
'html body .tbb button{min-width:44px'+I+'min-height:44px'+I+'font-size:19px'+I+'}'+
'.dr99{position:relative;overflow:hidden;background:#120b06;touch-action:pan-y;border-bottom:1px solid rgba(0,0,0,.5)}'+
'.dr99 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.dr99::after{content:"";position:absolute;inset:auto 0 0;height:74px;background:linear-gradient(transparent,rgba(10,6,3,.82));pointer-events:none}'+
'.dr99 .pr{position:absolute;inset:0;background:#120b06;transition:opacity .35s;pointer-events:none;z-index:2}.dr99 .pr{background-size:cover;background-position:center}.dr99 .pr::after{content:"";position:absolute;left:0;bottom:0;width:34%;height:3px;background:linear-gradient(90deg,transparent,#f0c65c,transparent);opacity:0;animation:drY 1.1s linear .5s infinite}@keyframes drY{from{opacity:1;transform:translateX(-100%)}to{opacity:1;transform:translateX(300%)}}.dr99.hz .pr::after{display:none}.dr99.hz .pr{opacity:0}'+
'.dr99 .dr-e{position:absolute;left:0;top:0;z-index:1;margin:0;box-sizing:border-box;min-width:72px'+I+'min-height:48px'+I+'padding:0;border:0'+I+'background:none'+I+'box-shadow:none'+I+'display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;color:#fff3d8;font:600 13.5px/1.15 inherit;font-family:inherit;text-shadow:0 1px 3px #000,0 0 8px #000;white-space:nowrap;will-change:transform;cursor:pointer}'+
'.dr99 .dr-e i{width:9px;height:9px;rotate:45deg;background:#cfd3da;border:1.5px solid #14100a;box-shadow:0 0 0 1px rgba(255,255,255,.35)}'+
'.dr99 .dr-e:focus-visible{outline:2px solid #f0c65c;outline-offset:2px}'+
/* lordun düğmeleri: Ticaret ekranındaki gibi resimli kart */
'html body #app .win.dr-w .dr-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))'+I+'gap:8px;margin:10px}'+
'html body #app .win.dr-w .dr-g button{position:relative;min-height:118px;padding:7px'+I+'display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:2px;text-align:left;overflow:hidden;background:linear-gradient(transparent 12%,rgba(14,9,5,.9) 78%),var(--kr) center/cover'+I+'color:#fff3d8'+I+'}'+
'html body #app .win.dr-w .dr-g button i{position:absolute;left:6px;top:6px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(20,13,7,.82);border:1px solid rgba(255,235,190,.4);font-size:16px'+I+'margin:0}'+
'html body #app .win.dr-w .dr-g button b{max-width:100%;overflow-wrap:anywhere;font-size:15px'+I+'line-height:1.1;text-shadow:0 1px 3px #000}html body #app .win.dr-w .dr-g button small{font-size:12.5px'+I+'line-height:1.2;opacity:1'+I+'color:#ecdcb8'+I+'text-shadow:0 1px 2px #000}';
st.textContent+='html body #app .win.dr-w .dr-g.dort{grid-template-columns:repeat(2,minmax(0,1fr))'+I+'}html body #app .win.dr-w .dr-g.dort button{min-height:78px'+I+'height:auto'+I+'padding:6px 8px 6px 46px'+I+'justify-content:center;background:linear-gradient(90deg,rgba(14,9,5,.9) 30%,rgba(14,9,5,.45)),var(--kr) center/cover'+I+'}html body #app .win.dr-w .dr-g.dort button i{left:8px;top:50%;translate:0 -50%}';
st.textContent+='.dr99 .dr-e span{background:rgba(20,13,7,.62);border-radius:9px;padding:1px 8px 2px;margin-bottom:3px}';
st.textContent+='html body #app .win.dr-w [data-a="dunyayaCik"]{min-height:50px'+I+'}.dr99.yok{height:0'+I+'min-height:0'+I+'border:0'+I+'overflow:hidden}html body #app .win.dr-w .chips.tilegrid{margin:4px 10px 8px'+I+'}'+
/* handaki sekiz düğme: üç sütun, alçak kart */
'html body #app .win.dr-w .dr-g.sik button{min-height:66px'+I+'height:auto'+I+'padding:6px 7px'+I+'gap:0}html body #app .win.dr-w .dr-g.sik button i{left:auto;right:5px;top:5px;width:24px;height:24px;font-size:13px'+I+'}html body #app .win.dr-w .dr-g.sik button b{font-size:14px'+I+'}html[data-krl=ita] body #app .win.dr-w .dr-g.sik button b{font-size:12px'+I+'}html body #app .win.dr-w .dr-g.sik button small{font-size:12px'+I+'line-height:1.1}';
document.head.append(st);
var E=function(t,c,y){var e=document.createElement(t);if(c)e.className=c;if(y!=null)e.textContent=y;return e;},kis=function(v,a,b){return Math.max(a,Math.min(b,v));};
var R=function(u){return new Promise(function(o,h){var i=new Image();i.onload=function(){o(i);};i.onerror=function(){h(new Error('inmedi: '+u));};i.src=u;});};
var dogu=function(c){var k='osm';try{k=SEHIR_KULTUR(c);}catch(e){}return /^(osm|saf|kir)$/.test(k);};
/* hangi salon: şehrin kültüründen */
var SALON={osm:'dogu',saf:'iran',kir:'kirim',mos:'rus',leh:'leh',fra:'fransa',ita:'floransa',ven:'venedik'},salonu=function(c){var k='osm';try{k=SEHIR_KULTUR(c);}catch(e){}return 'salon_'+(SALON[k]||'bati');};
/* ölçü birimi 1980x1114; ufuk ve orta: resmin kaçış noktası. isik: [x, y, yarıçap, güç]. NOK: [düğme, x, y] */
/* demirci ve arena: oyunun kendi şehir resimlerinden (kart/yer) büyütüldü, dokuz kültürün dokuzu da ayrı */
var DEM=function(x,y,z){return {W:1980,H:1114,ufuk:600,orta:990,yan:1,ana:x,cy:640,ilk:z?[x+500,x+60]:[x+160,1330],ates:[x,y,1],pencere:[0,0,0],ay:[0,0,0],isik:[[x,y,330,.4]],masa:[]};},ARE=function(x){return {W:1980,H:1114,ufuk:500,orta:990,yan:1,ana:990,cy:590,ilk:x==null?[1400,990]:[x>990?x-380:x+380,x],ates:[0,0,0],pencere:[0,0,0],ay:[0,0,0],isik:[],masa:[]};};
var DS='[data-a="demSek"][data-k="silah"]',DZ='[data-a="demSek"][data-k="zirh"]',DU='[data-us71="usta"]',AD='[data-k="dovus"]',AT='[data-k="turnuva"]',AA='[data-k="asker"]';
var HH=['[data-a="hanci"]'],HO=['[data-sy79="oda"]'],HK=['[data-alt="tanis"]'],ID=['[data-a="mekanSec"][data-k="dua"]','Dua et'],IS=['[data-a="mekanSec"][data-k="x_sadaka"]','Sadaka'],SY=['[data-m286="0"]'],SB=['[data-m286="1"]'],AC=['[data-a="calis"]','Çalış'],LK=['[data-a="tucSek"][data-k="kervan"]'],LH=['[data-a="tucSek"][data-k="haber"]','Haber'];
var KP=['[data-a="dunyayaCik"]','Yola çık'],ZC=['[data-a="mekanSec"][data-k="calis"]','Çalış'],ZG=['[data-a="mekanSec"][data-k="gosteri"]','Gösteri'],KM=['[data-a="mekanSec"][data-k="kimizask"]','Kımız ısmarla'];
var ODALAR={
 salon_bati:{W:1980,H:1114,ufuk:675,orta:850,yan:1,ana:1500,cy:640,ilk:[1300,900],ates:[1493,800,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1493,790,250,.42],[1701,610,110,.3],[1377,512,80,.3],[1620,483,90,.3],[973,696,90,.25]],masa:[]},
 salon_dogu:{W:1980,H:1114,ufuk:675,orta:790,yan:1,ana:1600,cy:640,ilk:[1350,860],ates:[1600,800,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1600,790,250,.42],[1398,665,90,.28],[1703,735,90,.28],[1420,470,110,.25]],masa:[]},
 salon_rus:{W:1980,H:1114,ufuk:648,orta:851,yan:1,ana:1550,cy:640,ilk:[1199,909],ates:[1634,774,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1634,774,250,.42],[1528,667,90,0.28],[1808,681,90,0.28],[1157,642,90,0.28]],masa:[]},
 salon_iran:{W:1980,H:1114,ufuk:638,orta:880,yan:1,ana:1550,cy:640,ilk:[1238,928],ates:[1735,735,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1735,735,250,.42],[1628,716,80,0.25]],masa:[]},
 salon_kirim:{W:1980,H:1114,ufuk:590,orta:1083,yan:1,ana:1550,cy:640,ilk:[1509,1238],ates:[1673,745,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1673,745,250,.42],[1773,700,90,0.28],[1553,629,70,0.2]],masa:[]},
 salon_fransa:{W:1980,H:1114,ufuk:677,orta:967,yan:1,ana:1550,cy:640,ilk:[1470,1083],ates:[1605,812,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1605,812,250,.42],[1719,677,90,0.28],[1439,661,90,0.28]],masa:[]},
 salon_floransa:{W:1980,H:1114,ufuk:648,orta:677,yan:1,ana:1550,cy:640,ilk:[1354,890],ates:[1692,754,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1692,754,250,.42],[1862,555,90,0.28],[1445,596,80,0.25],[1245,706,80,0.25]],masa:[]},
 salon_venedik:{W:1980,H:1114,ufuk:551,orta:899,yan:1,ana:1550,cy:640,ilk:[1431,1044],ates:[1499,648,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1499,648,250,.42],[1565,507,90,0.28],[1358,513,80,0.25],[1145,619,80,0.25]],masa:[]},
 salon_leh:{W:1980,H:1114,ufuk:648,orta:1073,yan:1,ana:1550,cy:640,ilk:[1509,1199],ates:[1760,793,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1760,793,250,.42],[1810,619,110,0.3],[1630,609,80,0.22],[1497,596,80,0.22]],masa:[]},
 demirci_alm:DEM(510,675),
 demirci_fra:DEM(525,675),
 demirci_ita:DEM(540,675),
 demirci_kir:DEM(570,660),
 demirci_leh:DEM(555,660),
 demirci_mos:DEM(570,675),
 demirci_osm:DEM(495,684),
 demirci_saf:DEM(450,684),
 demirci_ven:DEM(645,684),
 arena_alm:ARE(),
 arena_fra:ARE(),
 arena_ita:ARE(),
 arena_kir:ARE(),
 arena_leh:ARE(),
 arena_mos:ARE(),
 arena_osm:ARE(),
 arena_saf:ARE(),
 arena_ven:ARE(),
 han_alm:ARE(1275),
 han_fra:ARE(1215),
 han_ita:ARE(1269),
 han_kir:ARE(1230),
 han_leh:ARE(1215),
 han_mos:ARE(420),
 han_osm:ARE(1440),
 han_saf:ARE(1305),
 han_ven:ARE(840),
 ibadet_alm:ARE(1080),
 ibadet_fra:ARE(1035),
 ibadet_ita:ARE(1350),
 ibadet_kir:ARE(885),
 ibadet_leh:ARE(780),
 ibadet_mos:ARE(930),
 ibadet_osm:ARE(990),
 ibadet_saf:ARE(765),
 ibadet_ven:ARE(870),
 sarraf_alm:ARE(810),
 sarraf_fra:ARE(180),
 sarraf_ita:ARE(270),
 sarraf_kir:ARE(1410),
 sarraf_leh:ARE(270),
 sarraf_mos:ARE(765),
 sarraf_osm:ARE(1725),
 sarraf_saf:ARE(180),
 sarraf_ven:ARE(1770),
 atolye_alm:ARE(1440),
 atolye_fra:ARE(810),
 atolye_ita:ARE(540),
 atolye_kir:ARE(360),
 atolye_leh:ARE(1170),
 atolye_mos:ARE(570),
 atolye_osm:ARE(495),
 atolye_saf:ARE(930),
 atolye_ven:DEM(615,585,1),
 liman_alm:ARE(720),
 liman_fra:ARE(945),
 liman_ita:ARE(1290),
 liman_kir:ARE(1155),
 liman_leh:ARE(990),
 liman_mos:ARE(1185),
 liman_osm:ARE(1020),
 liman_saf:ARE(1065),
 liman_ven:ARE(1050),
 kapi_alm:ARE(900),
 kapi_fra:ARE(840),
 kapi_ita:ARE(750),
 kapi_kir:ARE(795),
 kapi_leh:ARE(540),
 kapi_mos:ARE(525),
 kapi_osm:ARE(960),
 kapi_saf:ARE(945),
 kapi_ven:ARE(774),
 zurhane:ARE(967),
 kimiz:ARE(1000)};
var NOK={salon_bati:[['[data-t="sl79"]',812,420],['[data-t="lord159"]',1275,602]],salon_dogu:[['[data-t="sl79"]',790,428],['[data-t="lord159"]',1812,578]],
 salon_rus:[['[data-t="sl79"]',861,456],['[data-t="lord159"]',1344,615]],
 salon_iran:[['[data-t="sl79"]',888,576],['[data-t="lord159"]',1447,590]],
 salon_kirim:[['[data-t="sl79"]',1207,418],['[data-t="lord159"]',1418,549]],
 salon_fransa:[['[data-t="sl79"]',971,445],['[data-t="lord159"]',1282,642]],
 salon_floransa:[['[data-t="sl79"]',704,456],['[data-t="lord159"]',1039,630]],
 salon_venedik:[['[data-t="sl79"]',899,329],['[data-t="lord159"]',1267,549]],
 salon_leh:[['[data-t="sl79"]',1066,306],['[data-t="lord159"]',1363,557]],
 demirci_alm:[[DS,1185,850],[DZ,1635,285],[DU,1230,285]],
 demirci_fra:[[DS,1185,850],[DZ,1620,390],[DU,1020,330]],
 demirci_ita:[[DS,1185,850],[DZ,1725,450],[DU,1200,330]],
 demirci_kir:[[DS,1185,850],[DZ,1710,285],[DU,1335,375]],
 demirci_leh:[[DS,1185,850],[DZ,1665,315],[DU,1230,360]],
 demirci_mos:[[DS,1185,850],[DZ,1755,375],[DU,1110,300]],
 demirci_osm:[[DS,1185,850],[DZ,1515,174],[DU,1430,500]],
 demirci_saf:[[DS,1185,850],[DZ,1590,315],[DU,855,495]],
 demirci_ven:[[DS,1185,850],[DU,1665,330]],
 arena_alm:[[AD,990,850],[AT,1360,500],[AA,620,500]],
 arena_fra:[[AD,990,870],[AT,1360,400],[AA,620,420]],
 arena_ita:[[AD,990,850],[AT,1360,400],[AA,620,420]],
 arena_kir:[[AD,990,830],[AT,1360,380],[AA,620,430]],
 arena_leh:[[AD,990,870],[AT,700,500],[AA,1360,500]],
 arena_mos:[[AD,990,870],[AT,620,400],[AA,1360,420]],
 arena_osm:[[AD,990,850],[AT,1360,480],[AA,620,520]],
 arena_saf:[[AD,990,850],[AT,620,460],[AA,1360,420]],
 arena_ven:[[AD,990,800],[AT,620,580],[AA,1250,450]],
 han_alm:[[HH[0],1275,780,HH[1]],[HO[0],1050,450,HO[1]],[HK[0],705,900,HK[1]]],
 han_fra:[[HH[0],1215,555,HH[1]],[HO[0],900,390,HO[1]],[HK[0],1680,990,HK[1]]],
 han_ita:[[HH[0],1269,795,HH[1]],[HO[0],840,405,HO[1]],[HK[0],1035,600,HK[1]]],
 han_kir:[[HH[0],1230,495,HH[1]],[HO[0],870,270,HO[1]],[HK[0],870,705,HK[1]]],
 han_leh:[[HH[0],1215,690,HH[1]],[HO[0],1665,345,HO[1]],[HK[0],810,540,HK[1]]],
 han_mos:[[HH[0],420,810,HH[1]],[HO[0],1140,300,HO[1]],[HK[0],870,555,HK[1]]],
 han_osm:[[HH[0],1440,540,HH[1]],[HO[0],930,225,HO[1]],[HK[0],900,855,HK[1]]],
 han_saf:[[HH[0],1305,600,HH[1]],[HO[0],810,330,HO[1]],[HK[0],930,810,HK[1]]],
 han_ven:[[HH[0],840,750,HH[1]],[HO[0],840,435,HO[1]],[HK[0],1410,735,HK[1]]],
 ibadet_alm:[[ID[0],1080,540,ID[1]],[IS[0],1320,975,IS[1]]],
 ibadet_fra:[[ID[0],1035,600,ID[1]],[IS[0],1500,990,IS[1]]],
 ibadet_ita:[[ID[0],1350,540,ID[1]],[IS[0],540,930,IS[1]]],
 ibadet_kir:[[ID[0],885,450,ID[1]],[IS[0],645,810,IS[1]]],
 ibadet_leh:[[ID[0],780,510,ID[1]],[IS[0],990,960,IS[1]]],
 ibadet_mos:[[ID[0],930,420,ID[1]],[IS[0],1170,990,IS[1]]],
 ibadet_osm:[[ID[0],990,450,ID[1]],[IS[0],900,930,IS[1]]],
 ibadet_saf:[[ID[0],765,600,ID[1]],[IS[0],750,975,IS[1]]],
 ibadet_ven:[[ID[0],870,540,ID[1]],[IS[0],1260,975,IS[1]]],
 sarraf_alm:[[SY[0],810,600,SY[1]],[SB[0],1176,525,SB[1]]],
 sarraf_fra:[[SY[0],180,795,SY[1]],[SB[0],630,540,SB[1]]],
 sarraf_ita:[[SY[0],270,750,SY[1]],[SB[0],1161,540,SB[1]]],
 sarraf_kir:[[SY[0],1410,675,SY[1]],[SB[0],1080,495,SB[1]]],
 sarraf_leh:[[SY[0],270,735,SY[1]],[SB[0],1215,510,SB[1]]],
 sarraf_mos:[[SY[0],765,660,SY[1]],[SB[0],1155,540,SB[1]]],
 sarraf_osm:[[SY[0],1725,855,SY[1]],[SB[0],915,600,SB[1]]],
 sarraf_saf:[[SY[0],180,810,SY[1]],[SB[0],705,600,SB[1]]],
 sarraf_ven:[[SY[0],1770,855,SY[1]],[SB[0],1080,510,SB[1]]],
 atolye_alm:[[AC[0],1440,825,AC[1]]],
 atolye_fra:[[AC[0],810,570,AC[1]]],
 atolye_ita:[[AC[0],540,765,AC[1]]],
 atolye_kir:[[AC[0],360,615,AC[1]]],
 atolye_leh:[[AC[0],1170,630,AC[1]]],
 atolye_mos:[[AC[0],570,870,AC[1]]],
 atolye_osm:[[AC[0],495,360,AC[1]]],
 atolye_saf:[[AC[0],930,480,AC[1]]],
 atolye_ven:[[AC[0],615,570,AC[1]]],
 liman_alm:[[LK[0],720,810,LK[1]],[LH[0],1680,450,LH[1]]],
 liman_fra:[[LK[0],945,600,LK[1]],[LH[0],1260,450,LH[1]]],
 liman_ita:[[LK[0],1290,780,LK[1]],[LH[0],1590,480,LH[1]]],
 liman_kir:[[LK[0],1155,750,LK[1]],[LH[0],1785,555,LH[1]]],
 liman_leh:[[LK[0],990,705,LK[1]],[LH[0],1500,570,LH[1]]],
 liman_mos:[[LK[0],1185,810,LK[1]],[LH[0],1440,450,LH[1]]],
 liman_osm:[[LK[0],1020,810,LK[1]],[LH[0],1590,540,LH[1]]],
 liman_saf:[[LK[0],1065,810,LK[1]],[LH[0],540,570,LH[1]]],
 liman_ven:[[LK[0],1050,750,LK[1]],[LH[0],285,600,LH[1]]],
 kapi_alm:[[KP[0],900,645,KP[1]]],
 kapi_fra:[[KP[0],840,705,KP[1]]],
 kapi_ita:[[KP[0],750,600,KP[1]]],
 kapi_kir:[[KP[0],795,450,KP[1]]],
 kapi_leh:[[KP[0],540,735,KP[1]]],
 kapi_mos:[[KP[0],525,900,KP[1]]],
 kapi_osm:[[KP[0],960,735,KP[1]]],
 kapi_saf:[[KP[0],945,600,KP[1]]],
 kapi_ven:[[KP[0],774,645,KP[1]]],
 zurhane:[[ZC[0],1045,760,ZC[1]],[ZG[0],449,510,ZG[1]]],
 kimiz:[[KM[0],1000,660,KM[1]]]};
/* ekranlar: resmin yeri, düğme ızgarası, ana sayfada olduğumuzu gösteren düğme, resim ve kart resimleri */
var kulu=function(){try{return SEHIR_KULTUR(S.sehir);}catch(e){return 'osm';}},EKRAN={
 lord:{ad:'Lordun salonu',s:'.hy-s.sl',g:'.m285g',d:'[data-t="sl79"]',o:function(){return salonu(S.sehir);},ol:function(){return !(UI.m285&&UI.m285.lord)&&!UI.lordSek&&sahipOf(S.sehir)!=='oyuncu';},
  k:function(b){var d=dogu(S.sehir);return b.dataset.t==='sl79'?(d?'mekan/divan':'arka/s_saray_bati'):b.dataset.t==='lord159'?'arka/s_elci_salonu':/Cami/.test(b.textContent)?'mekan/cami':'mekan/kilise';}},
 demirci:{ad:'Demirci',s:'.asahne.s-demirhane',g:'.m285g',d:DS,o:function(){return 'demirci_'+kulu();},k:function(b){return b.dataset.us71==='usta'?'mekan/demirhane2':b.dataset.us71==='tamir'?'mekan/demirhane3':b.dataset.k==='zirh'?'yer/demirci_'+kulu():'mekan/demirhane';}},
 arena:{ad:'Arena',s:'.asahne.s-arena',g:'.a284g',d:AT,o:function(){return 'arena_'+kulu();},k:function(b){return {turnuva:'arka/turnuva',asker:'mekan/ordugah',egitim:'mekan/kale_avlu',dovus:'arka/arena_buyuk'}[b.dataset.k]||'mekan/kale_avlu';}},
 han:{ad:'Han',s:'.asahne.s-han',g:'.m285g',d:HH[0],en:170,o:function(){return 'han_'+kulu();},k:function(b){var d=b.dataset;return d.iv?'mekan/divan':d.a==='hanci'?'mekan/meyhane':d.a==='dinlen'?'mekan/gece':d.sy79?'arka/ev_kucuk_'+(dogu(S.sehir)?'dogu':'bati'):d.cs91?'mekan/casus':d.hn86==='dama'?'mekan/satranc':d.hn86==='ozan'?'mekan/eglence':'mekan/meyhane2';}},
 m_ibadet:{ad:'İbadethane',s:':is(.asahne.s-cami,.asahne.s-kilise)',d:ID[0],en:170,o:function(){return 'ibadet_'+kulu();}},
 banka:{ad:'Sarraf',s:'.hy-s.sl',g:'.m285g',d:SY[0],en:170,o:function(){return 'sarraf_'+kulu();},k:function(b){return b.dataset.m286==='0'?'mekan/hazine':'arka/s_elci_salonu';}},
 atolye:{ad:'Atölye',s:'.asahne.s-atolye',d:AC[0],en:150,gizle:1,o:function(){return 'atolye_'+kulu();}},
 tuccar:{ad:'Tüccar',s:'.asahne.s-liman',g:'.m285g',d:LK[0],o:function(){return 'liman_'+kulu();},k:function(b){return {terzi:'mekan/pazar2',kervan:'arka/s_bozkir_yol',sahaf:'mekan/kutuphane',haber:'mekan/liman'}[b.dataset.k]||'mekan/liman';}},
 kapi:{ad:'Şehir kapısı',s:'.asahne.s-kapi',d:KP[0],en:170,o:function(){return 'kapi_'+kulu();}},
 m_zurhane:{ad:'Zurhane',s:'.asahne',d:ZC[0],en:150,gizle:1,o:function(){return 'zurhane';}},
 m_kimiz:{ad:'Kımız çadırı',s:'.asahne',d:KM[0],en:150,gizle:1,o:function(){return 'kimiz';}}},IZ='#app .win .m285g,#app .win .a284g,#app .win.dr-w .tilegrid,#app .win.dr-w [data-a="dunyayaCik"]',ek=null;
var kurulu={},kut=null,tuv,O=null,ket,pr,bozuk=0,oda='',anahtar='',el=[],z0=.4,yuk={},son=0,T=0,hiz=0,hedef=null,tut=null,bekle=0,bosalt=0,az=false,ks=0,ksn=0,yv=0;
function uygun(){try{var e=EKRAN[S&&S.panel];return !bozuk&&!!e&&S.ekran==='oyun'&&S.mod==='sehir'&&UI.sekme==='harita'&&(!e.ol||e.ol())&&!!ODALAR[e.o()]&&!!document.querySelector('#app .win '+(e.g||'')+' '+e.d)&&!!document.querySelector('#app .win '+e.s+',#app .win .dr99');}catch(x){return false;}}
function kur(){if(O)return true;kut=E('div','dr99');tuv=E('canvas');tuv.setAttribute('role','img');O=window.ODA?window.ODA(tuv,{koptu:function(){yik();}}):null;if(!O){bozuk=1;kut=null;return false;}
ket=E('div');pr=E('div','pr');kut.append(tuv,ket,pr);
 /* kaydırma işaretin üstünden de başlar; parmak 7 pikselden az oynarsa dokunuştur */
 var oy=0;kut.addEventListener('pointerdown',function(e){oy=0;if(tut)return;hedef=null;tut={id:e.pointerId,x:e.clientX,b:e.clientX,s:performance.now(),v:0};hiz=0;});
 kut.addEventListener('pointermove',function(e){if(!tut||e.pointerId!==tut.id)return;if(!e.buttons){tut=null;return;}if(!oy){if(Math.abs(e.clientX-tut.b)<7)return;oy=1;tut.x=e.clientX;tut.s=performance.now();try{kut.setPointerCapture(e.pointerId);}catch(x){}return;}var n=performance.now(),dt=Math.max(4,n-tut.s)/1000,dx=e.clientX-tut.x;tut.v+=(-dx/O.cam.z/dt-tut.v)*.45;tut.x=e.clientX;tut.s=n;O.cam.x=sx(O.cam.x-dx/O.cam.z);});
 var bit=function(e){if(!tut||e.pointerId!==tut.id)return;var t=tut;tut=null;if(e.type!=='pointercancel'&&performance.now()-t.s<90)hiz=kis(t.v,-2200,2200);};
 kut.addEventListener('pointerup',bit);kut.addEventListener('pointercancel',bit);kut.addEventListener('click',function(e){if(oy){oy=0;e.stopPropagation();e.preventDefault();}},true);return true;}
/* ekran kartını bırak; dönünce yeniden kurulur */
function yik(){if(!O)return;var o=O;O=null;cancelAnimationFrame(bekle);bekle=0;if(kut)kut.remove();kut=null;el=[];yuk={};anahtar='';oda='';kurulu={};o.boz();}
/* kenardaki nokta en yakın (en hızlı kayan) derinlikte bile resmin dışına taşmaz */
function sx(x){var y=kut.clientWidth/2/O.cam.z;return kis(x,y/.97,O.W-y/.97);}
/* boş kalan yer resme verilir: düğmeler alttaki çubuğun hemen üstünde biter */
function olc(){var w=kut.parentNode;if(!w)return;var alt=innerHeight;[].forEach.call(document.querySelectorAll('#app [data-a="sekme"]'),function(b){var r=b.getBoundingClientRect();if(r.height&&r.top>innerHeight*.7)alt=Math.min(alt,r.top);});
 var u=kut.getBoundingClientRect(),ust=u.top+(document.scrollingElement?document.scrollingElement.scrollTop:0),ka=w.getBoundingClientRect().bottom-u.bottom,ham=alt-ust-ka-16,h=Math.round(kis(ham,ek.en||280,560));if(kut.style.height!==h+'px')kut.style.height=h+'px';var yk=!!ek.gizle&&ham<110,tx=yk&&w.querySelector('.tx');if(tx&&tx.offsetHeight&&ham+tx.offsetHeight>=110){tx.style.setProperty('display','none','important');kut.classList.remove('yok');return olc();}kut.classList.toggle('yok',yk);if(yk)return;
 z0=Math.max(h/930,kut.clientWidth/1500);O.cam.z=z0;O.boyut();davet();}
function tak(){ek=EKRAN[S.panel];var s=document.querySelector('#app .win '+ek.s);if(!s||!kur())return;clearTimeout(bosalt);bosalt=0;var w=s.closest('.win');w.classList.add('dr-w');/* büyük resim inene kadar aynı yerin küçük resmi durur, uzarsa altında ince bir çizgi yürür */var es=s.querySelector('img.m181img'),eu=es&&es.getAttribute('src')||'';pr.style.backgroundImage=/kart\/yer\//.test(eu)?'url('+eu+')':'';s.replaceWith(kut);tuv.setAttribute('aria-label',ek.ad);
 var g=ek.g&&w.querySelector(ek.g),y=ek.o(),a=y+'|'+S.sehir;if(!kurulu[y]){O.kur(y,ODALAR[y]);kurulu[y]=1;}
 if(g){g.classList.add('dr-g');if(g.children.length===4||g.children.length===2)g.classList.add('dort');if(g.children.length>6)g.classList.add('sik');[].forEach.call(g.children,function(b){b.style.setProperty('--kr','url(kart/'+ek.k(b)+'.jpg)');});}
 az=!!(typeof CFG!=='undefined'&&CFG.az)||matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!yuk[y]){kut.classList.remove('hz');yuk[y]=R('kart/tablo/'+y+'.webp').then(function(r){if(!O)return;for(var q in ODALAR)if(q!==y&&O.hazir(q)){O.birak(q);delete yuk[q];}var m=document.createElement('canvas');m.width=m.height=1;m.getContext('2d');O.oda(y,r,m);});}
 /* yeri resim inmeden açılır, düğmeler sonradan zıplamaz */
 olc();var o=O;yuk[y].then(function(){if(!O||O!==o||!kut.isConnected)return;var q=ODALAR[y];oda=y;O.gec(y);olc();if(anahtar!==a){anahtar=a;O.cam.y=q.cy;O.cam.x=sx(q.ilk[0]);hedef={x:sx(q.ilk[1]),a:O.cam.x,t:0};if(az){O.cam.x=hedef.x;hedef=null;}}
  diz();O.durum.gun=0;O.durum.az=az?0:1;O.durum.kor=0;kut.classList.add('hz');if(!bekle){son=0;bekle=requestAnimationFrame(dongu);}}).catch(function(e){if(window.console)console.error('dr99',e);bozuk=1;yik();render();});}
/* işaretler: yazısını ekrandaki düğmeden alır, dokununca o düğmeye basar */
var dizA='';
function diz(){var im=oda+'|'+NOK[oda].map(function(n){var g=document.querySelector('#app .win '+n[0]);return g?g.textContent:'';}).join('|');/* değişmeyen işaret silinip kurulmaz: tam o anda gelen dokunuş boşa gidiyordu */if(im===dizA&&el.length&&el[0].b.parentNode===ket)return;dizA=im;ket.textContent='';el=NOK[oda].map(function(n){var g=document.querySelector('#app .win '+n[0]);if(!g)return null;var ad=n[3]||(g.querySelector('b')||g).textContent.trim(),fy=g.querySelector('em.fy'),b=E('button','dr-e');if(fy)ad+=' · '+fy.textContent.trim();/* para ya da gün yiyen iş bedelini de yazar */b.type='button';b.append(E('span','',ad),E('i'));b.setAttribute('aria-label',ad);b.onclick=function(x){x.stopPropagation();var q=document.querySelector('#app .win '+n[0]);if(q)q.click();};ket.append(b);return {b:b,s:n[0],x:n[1],y:n[2],w:0};}).filter(Boolean);}
var atla=0,bk=0;
function dongu(ms){bekle=0;if(!O||!kut||!kut.isConnected||!oda)return;bekle=requestAnimationFrame(dongu);if(document.hidden)return;var g=son?(ms-son)/1000:.016,dt=Math.min(.05,g);son=ms;T+=dt;
 /* üstünde pencere varsa ya da ekran dışındaysa çizim yavaşlar */
 if((bk-=dt)<0){bk=.5;olc();/* sayfayı sığdıran kod yazıyı sonradan kısaltınca açılan yer de resme verilir */var r=kut.getBoundingClientRect(),t=document.elementFromPoint(innerWidth/2,kis(r.top+r.height*.4,1,innerHeight-1));atla=t&&!kut.contains(t)||r.bottom<0?1:0;}
 if(atla&&++atla%10)return;
 if(g<.5&&!atla){ks++;ksn+=g;if(ksn>=1){var fp=ks/ksn;ks=ksn=0;yv=T>5&&fp<42?yv+1:0;if(yv>=4){yv=-9;O.kis();}}}
 var c=O.cam;if(hedef){hedef.t+=dt/2.2;var q=Math.min(1,hedef.t),u=q*q*(3-2*q);c.x=hedef.a+(hedef.x-hedef.a)*u;if(q>=1)hedef=null;}else if(!tut&&hiz){c.x=sx(c.x+hiz*dt);hiz*=Math.exp(-dt*3.4);if(Math.abs(hiz)<4)hiz=0;}
 var W=kut.clientWidth;el.forEach(function(e){var p=O.ekran(e.x,e.y,O.derin(e.x,e.y+90)),v=p[0]>-24&&p[0]<W+24;e.b.style.visibility=v?'visible':'hidden';if(!v)return;if(!e.w)e.w=e.b.offsetWidth||60;e.b.style.transform='translate('+(kis(p[0],e.w/2+6,W-e.w/2-6)-e.w/2).toFixed(1)+'px,'+kis(p[1]-46,2,Math.max(2,kut.clientHeight-52)).toFixed(1)+'px)';});
 O.ciz(T,[]);}
/* davet kartı düğmeleri örtmesin: resmin üstüne, düğmelerin yukarısına */
function davet(){var k=document.getElementById('dv67'),g=document.querySelector(IZ);if(!k)return;if(!g){k.style.top=k.style.bottom='';return;}var r=g.getBoundingClientRect(),h=k.offsetHeight,u=r.top-h-8;if(u<50){k.style.top=k.style.bottom='';return;}k.style.bottom='auto';k.style.top=Math.round(u)+'px';}
var ro=typeof ResizeObserver==='function'?new ResizeObserver(davet):null,roK=null;
new MutationObserver(function(){var k=document.getElementById('dv67');if(k!==roK){if(ro){ro.disconnect();if(k)ro.observe(k);}roK=k;}davet();}).observe(document.body,{childList:true});addEventListener('scroll',davet,{passive:true});addEventListener('resize',function(){if(O&&kut&&kut.isConnected&&oda){olc();O.cam.x=sx(O.cam.x);}davet();});
/* ekranın boyu sonradan değişse de yeri doğru kalsın */
setInterval(function(){if(document.getElementById('dv67'))davet();},400);
var _r=render;render=function(){var r=_r.apply(this,arguments);try{/* zurhanede sarayın resmi çıkıyordu */if(S&&S.panel==='m_zurhane'){var zi=document.querySelector('#app .win .asahne img.m181img');if(zi)zi.src='kart/tablo/zurhane.webp';}if(uygun())tak();else if(O&&!bosalt)bosalt=setTimeout(function(){bosalt=0;if(O&&(!kut||!kut.isConnected))yik();},20000);davet();}catch(e){if(window.console)console.error('dr99',e);}return r;};
window.__dr99={salon:function(){return oda;},acik:function(){return !!(kut&&kut.isConnected&&oda);},O:function(){return O;},kut:function(){return kut;},isaret:function(){return el;},uygun:uygun,yik:yik};
})();
