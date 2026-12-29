/* Mektupla gönül ölçümü: oyuncu A şehrinde bir kadınla tanışıp bir kez konuşur, sonra B şehrindeki evine döner.
   Bundan sonra yalnız mektupla yazışır: gelen mektubu okuyup cevaplar (seçeneği oyuncu seçer), boşta kalınca kendisi yazar.
   node olc_mektup.js <strateji akilli|rastgele> <tohum> [gün=240] */
'use strict';
const {O,yeniOyun,modalKapat}=require('./ortak.js');
const STR=process.argv[2]||'akilli',TOH=+process.argv[3]||1,GUN=+process.argv[4]||240;
const S=yeniOyun(TOH);S.para=60000;S.itibar=Math.max(S.itibar,5000);
const F=O.oy('window.__fl54');const R=Math.random;const C=O.oy('CITIES');
const ev=S.sehir;
/* A: en yakın başka şehir */
const A0=C[ev];const A=Object.keys(C).filter(x=>x!==ev).sort((p,q)=>Math.hypot(C[p].x-A0.x,C[p].y-A0.y)-Math.hypot(C[q].x-A0.x,C[q].y-A0.y))[+(process.env.UZAK||0)];
S.panel=null;O.tikla({b:'mulk'});O.tikla({a:'krl',t:'ev159',k:'al'});S.panel=null;
S.sehir=A;S.mod='sehir';
const k=S.kisiler.find(x=>x.cins==='k'&&!x.evli&&x.sehir===A&&x.tur!=='lord')||S.kisiler.find(x=>x.cins==='k'&&x.sehir===A);
O.oy(`sohbetAc('${k.id}')`);O.oy(`sohbetSec('tanis')`);S.sohbet=null;
const w=F.kim('k:'+k.id);const t=F.T(w.key);
if(F.sahneAc(w)){let g=0;while(t.sahne&&g++<40){const L=F.secenek(w);if(!L.length){t.sahne=null;break;}const x=L.slice().sort((a,b)=>b.o.p-a.o.p)[0];if(F.sec(w,x.o)==='sur')F.bolumAc(w);else break;}}
const g0=k.gonul;const GD={};if(process.env.GDEF){let _g=k.gonul;Object.defineProperty(k,'gonul',{configurable:true,enumerable:true,get(){return _g;},set(v){const d=v-_g;if(d){const st=(new Error().stack||'').split('\n').slice(2,5).map(x=>(x.match(/(oyun_[\w]+\.js):(\d+)/)||[])[0]).filter(Boolean)[0]||'?';const e=GD[st]=GD[st]||[0,0,0];if(d>0)e[0]+=d;else e[1]+=d;e[2]++;}_g=v;}});}S.sehir=ev;S.mod='sehir';S.panel=null;
const ol={STR,TOH,ev,A,kis:k.kis,tur:k.tur,yol:F.sure(w),g0,gelen:0,cevap:0,yazdi:0,maliyet:0,egri:[],g70:null,sahneKalanY:null};
const sec=L=>STR==='rastgele'||R()<0.15?L[Math.floor(R()*L.length)]:L.slice().sort((a,b)=>(b.p||0)-(a.p||0))[0];
for(let d=0;d<GUN;d++){try{O.oy('gunIsle()');}catch(e){}modalKapat();
 const y=F.Y();for(const q of (y.kuy||[]).slice()){if(q.g!=null&&q.g<=S.gun&&q.key===w.key){const p0=S.para;F.teslim(q,'ev');ol.gelen++;
   if(t.mek){const L=F.mekSec(t.mek);if(L&&L.length){const o=sec(L);F.mekCevap(w,o);ol.cevap++;}else t.mek=null;}ol.maliyet+=p0-S.para;}}
 /* boşta: oyuncu kendisi yazar (en iyi tür) */
 if(!(y.kuy||[]).some(q=>q.key===w.key)&&!t.mek){const turler=Object.keys(O.oy('window.FL_BEN')).filter(x=>F.yazabilir(w,x));if(turler.length){const tt=STR==='rastgele'?turler[Math.floor(R()*turler.length)]:turler.map(x=>[x,(F.ton(w,x)||{}).p||0]).sort((a,b)=>b[1]-a[1])[0][0];const p0=S.para;if(F.yeniMektup(w,tt)){ol.yazdi++;ol.maliyet+=p0-S.para;}}}
 if(d%10===0)ol.egri.push(k.gonul);
 if(k.gonul>=70&&ol.g70==null)ol.g70=d;}
ol.son=k.gonul;ol.sahneKalanY=F.kalan(w).length;ol.hata=O.HATA;ol.gdef=GD;O.yaz(JSON.stringify(ol));
