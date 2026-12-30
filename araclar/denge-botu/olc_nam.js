/* 30 Aralık: nam erimesi, etki, kanunlar, ilişkiyle asker — duman testi ve küçük ölçüm */
'use strict';
const {O,yeniOyun,gunGec}=require('./ortak.js');
const S=yeniOyun(+process.argv[2]||1);const r={};
const N=O.oy('window.__nm30');r.yukli=!!N;
S.itibar=950;r.nam0=O.oy('nam()');gunGec(364);r.itibar1y=S.itibar;r.nam1y=O.oy('nam()');
S.itibar=2400;gunGec(140);r.itibar_2400_20h=S.itibar;
S.lordIliski=S.lordIliski||{};S.havuz={};S.lordIliski.bursa=0;r.h0=JSON.stringify(O.oy("havuz('bursa')"));
S.havuz={};S.lordIliski.bursa=90;r.h90=JSON.stringify(O.oy("havuz('bursa')"));r.ucretYen=O.oy("birimUcret('yeniceri')");r.ucretAzap=O.oy("birimUcret('azap')");
r.kh=/Nam kademeleri/.test(O.oy('karakterHTML()'));r.aa=/ilişkin/.test(O.oy('askerAlHTML()'));
/* şehir ver, etki ve kanun */
O.oy("S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip.bursa='oyuncu';S.mulk.bursa={garnizon:50,vergi:'orta',huzur:50,vali:null,alinan:S.gun,eski:'osm',eskiLord:'x'}");
const g0=O.oy("mulkGelir('bursa')");N.D().etki=100;O.tikla({a:'krl',t:'kn30',k:'avariz'});r.kn=Object.keys(N.D().kn);r.etkiSonra=N.D().etki;r.gelir=[g0,O.oy("mulkGelir('bursa')")];
r.krl=/Kanunlar ve etki/.test(O.oy('krallikHTML()'));O.tikla({a:'krl',t:'kn30',k:'avariz'});r.kaldir=Object.keys(N.D().kn).length;
gunGec(28);r.etki4h=N.D().etki;r.hata=O.HATA;process.stdout.write(JSON.stringify(r)+"\n");
