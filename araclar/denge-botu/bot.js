/* Denge botu: oyunu bir oyuncu tarzıyla uzun süre oynar. Para hilesi yok; 340 akçeyle başlar.
   Kararlar oyuncu gibidir: parası yetince en iyi gördüğü işe yatırır, düelloyu tepki süresiyle oynar,
   kur yapar, evlenir, ticarette fiyat bakar.
   Yolculuk kısaltması: şehirler arası gidişte oyun yürütülmez, yol günü kadar gün geçirilir (yol olayları atlanır).
   node bot.js <tarz> <tohum> [yıl=20]
   tarz: tuccar | savasci | emlakci | aile | sarraf | gundelik */
'use strict';
const {O,yeniOyun,modalKapat,SAY}=require('./ortak.js');const {duelloOyna,duelloKapat}=require('./oyuncu.js');
const TARZ=process.argv[2]||'tuccar',TOH=+process.argv[3]||1,YIL=+process.argv[4]||20,EL=process.env.EL||'iyi';
const S=yeniOyun(TOH,{secim:TARZ==='savasci'?[0,1,0]:TARZ==='tuccar'?[2,0,1]:[2,2,3]});
const R=Math.random;const C=O.oy('CITIES');const t=d=>O.tikla(d);
const st={tarz:TARZ,toh:TOH,egri:[],duello:0,duelloKazan:0,ticaret:0,ticKar:0,evlilik:[],han:0,atolye:0,ciftlik:0,mevduat:0,calis:0,olum:0,ilk:{} };
const ilk=k=>{if(st.ilk[k]==null)st.ilk[k]=+(S.gun/372).toFixed(2);};
const nakit=()=>{let n=S.para;Object.values((S.banka&&S.banka.mev)||{}).forEach(h=>n+=(h&&+h.t)||0);return Math.round(n);};
const serv=()=>{try{return Math.round(O.oy('servet()'));}catch(e){return nakit();}};
function bina(b){S.panel=null;t({b});}
function isYuru(){let g=0;while(S.aktif&&!S.aktif.durdu&&g++<3000){try{const a=S.aktif;a.p=Math.max(a.p,Math.min(1,(a.gecen+1)/Math.max(1,a.gun))-0.1/(a.sure||1)+1e-9);O.oy('adim()');}catch(e){S.aktif=null;}}if(S.aktif&&S.aktif.durdu)S.aktif=null;modalKapat();}
function gun(n){for(let i=0;i<n&&!S.olum;i++){try{O.oy('gunIsle()');}catch(e){}modalKapat();}}
function git(c,ucretli){if(!c||c===S.sehir)return;let g=4;try{g=O.oy(`yolBilgi('${c}')`).g||4;}catch(e){}S.sehir=c;S.mod='sehir';S.panel=null;gun(g);}
function yakin(n,f){const A=C[S.sehir];return Object.keys(C).filter(c=>c!==S.sehir&&(!f||f(c))).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y)).slice(0,n);}
/* --- işler --- */
function calis(){bina('atolye');t({a:'calis'});isYuru();st.calis++;if(!S.aktif&&S.panel)S.panel=null;}
function arena(){S.yaraliGun=S.yaraliGun||0;if(S.yaraliGun>S.gun){gun(1);return;}bina('arena');t({a:'arenaGit284',k:'dovus'});O.cizer();
 const L=O.dugmeler().filter(b=>b.d.a==='arenaGir'&&!b.dis);if(!L.length){gun(1);return;}const b=L[L.length-1];O.kuyrukTemizle();O.bas(b);
 if(S.duello){st.duello++;const r=duelloOyna(EL);if(r.zafer)st.duelloKazan++;duelloKapat();O.kuyrukTemizle();}gun(1);}
function tasimaAl(g,n){const p=S.para;t({a:'al',t:g,n:String(n)});return p-S.para;}
function tasimaSat(g,n){const p=S.para;t({a:'sat',t:g,n:String(n)});return S.para-p;}
function ticaret(){/* fiyatlara bakar: yakın 6 şehirden en kârlı malı seçer, alır, götürür, satar */
 const cs=yakin(6);let en=null;const kap=Math.max(1,O.oy('kapasite()')-Object.values(S.stok||{}).reduce((a,b)=>a+(+b||0),0));
 for(const g of Object.keys(O.oy('MALLAR'))){const M=O.oy('MALLAR')[g];if(M.ozel||M.kat==='hayvan')continue;let a;try{a=O.oy(`alis1(S.sehir,'${g}')`);}catch(e){continue;}if(!a||a<=0)continue;const n=Math.min(kap,Math.floor((S.para-60)/a));if(n<3)continue;
  for(const c of cs){let s=0,gn=4;try{s=O.oy(`satis1('${c}','${g}')`);gn=O.oy(`yolBilgi('${c}')`).g||4;}catch(e){continue;}const kar=(s*0.9-a)*n-gn*O.oy('gunlukGider()');if(!en||kar>en.kar)en={g,c,n,kar,gn};}}
 if(!en||en.kar<=20){calis();return;}
 const p0=nakit();bina('pazar');tasimaAl(en.g,en.n);S.panel=null;git(en.c);bina('pazar');const n=S.stok[en.g]||0;if(n)tasimaSat(en.g,n);S.panel=null;st.ticaret++;st.ticKar+=nakit()-p0;}
function emlakAl(){/* bir şehirde yoksa han al; para yeterse başka şehre git, orada da al */
 const f=c=>{try{return O.oy(`emlakBedel('han','${c}')`);}catch(e){return 9e9;}};const var_=c=>(S.emlak||[]).some(e=>e.sehir===c&&e.tur==='han');
 if(!var_(S.sehir)&&S.para>=f(S.sehir)+200){bina('mulk');t({a:'emAl',k:'han',u:''});S.panel=null;if(var_(S.sehir)){st.han++;ilk('han');}return true;}
 const c=yakin(30,x=>!var_(x)).find(x=>S.para>=f(x)+800);if(c){git(c);return emlakAl();}
 /* geliştirme */const e=(S.emlak||[]).find(x=>x.lvl<3&&x.tur==='han'&&x.sehir===S.sehir);if(e){const y=O.oy(`emlakYukselt(S.emlak.find(x=>x.id==='${e.id}'))`);if(S.para>=y+500){bina('mulk');t({a:'emYuk',id:e.id});S.panel=null;return true;}}
 return false;}
function atolyeAl(){if((S.atolyeler||[]).length>=3||S.para<16500)return false;bina('atolye');O.cizer();const L=O.dugmeler().filter(b=>b.d.a==='atolyeAc'&&!b.dis);const b=L.find(x=>!/yok/.test(x.txt))||L[0];if(!b)return false;const n=(S.atolyeler||[]).length;O.bas(b);S.panel=null;if((S.atolyeler||[]).length>n){st.atolye++;ilk('atolye');return true;}return false;}
function mevduat(){if(S.para<1200)return;bina('banka');const n=Math.floor((S.para-600)/500)*500;let k=n;for(const v of [5000,2000,500])while(k>=v){t({a:'krl',t:'y85',k:'mevYatir',n:String(v)});k-=v;}S.panel=null;st.mevduat=1;ilk('mevduat');}
const F=()=>O.oy('window.__fl54'),NK=()=>O.oy('window.__nk98');let kur=null;
function evlen(){/* ev yoksa kirala; şehirdeki bekâr kadınla her gün bir sahne konuş; 70'te teklif */
 if((S.es&&!process.env.COK_ES))return false;if(!S.ev2&&!(S.kira&&S.kira.bit>S.gun)){bina('mulk');t({a:'krl',t:'ev159',k:S.para>4000?'al':'kira'});S.panel=null;}
 if(!kur||kur.evli||kur.sehir!==S.sehir){kur=S.kisiler.find(k=>k.cins==='k'&&!k.evli&&!k.olu&&k.sehir===S.sehir&&k.tur!=='lord');if(!kur)return false;try{O.oy(`sohbetAc('${kur.id}')`);O.oy(`sohbetSec('tanis')`);}catch(e){}S.sohbet=null;}
 const w=F().kim('k:'+kur.id);if(!w)return false;const T=F().T(w.key);if(T.kus!==S.gun&&(T.sahne||F().sahneAc(w))){let g=0;while(T.sahne&&g++<40){const L=F().secenek(w);if(!L.length){T.sahne=null;break;}const x=R()<0.8?L.slice().sort((a,b)=>b.o.p-a.o.p)[0]:L[Math.floor(R()*L.length)];if(F().sec(w,x.o)==='sur')F().bolumAc(w);else break;}}
 if(kur.gonul>=70&&!NK().eksik(w)){if(!NK().riza(w))NK().huzur(w,R()<0.7);if(NK().riza(w)){const m=NK().sor(w,0);if(m===''){st.evlilik.push({yil:+(S.gun/372).toFixed(2),tur:kur.tur});ilk('evlilik');S.dugun=null;}}}
 return true;}
/* --- tarzlar: her "tur" yaklaşık bir gün ya da bir iş --- */
const TUR={
 gundelik(){calis();},
 savasci(){if(R()<0.85)arena();else calis();if(S.para>3000)mevduat();},
 tuccar(){if(S.para<120){calis();return;}ticaret();if(S.para>9000&&R()<0.2)mevduat();},
 emlakci(){if(emlakAl())return;if(atolyeAl())return;if(S.para<120){calis();return;}ticaret();},
 sarraf(){if(S.para<120){calis();return;}ticaret();if(S.para>2500)mevduat();},
 aile(){if(!S.es){if(S.para<300){calis();return;}evlen();calis();return;}if(S.para<120)calis();else ticaret();}
};
const hedef=YIL*372;let tur=0;const T0=O.gercek();
while(S.gun<hedef&&tur++<200000&&O.gercek()-T0<(+process.env.SURE||900000)){
 if(S.olum){st.olum++;try{const V=O.oy('varisler()');if(V.length){O.oy('varisSec(0)');S.olum=null;}else break;}catch(e){break;}}
 const g0=S.gun;try{TUR[TARZ]();}catch(e){O.HATA['tur → '+String(e.message).slice(0,70)]=(O.HATA['tur → '+String(e.message).slice(0,70)]||0)+1;}
 if(S.aktif)isYuru();modalKapat();if(S.gun===g0)gun(1);
 const y=Math.floor(S.gun/372);if(st.egri.length<=y&&S.gun%372<40)st.egri.push([y,nakit(),serv()]);}
st.yil=+(S.gun/372).toFixed(1);st.nakit=nakit();st.servet=serv();st.emlak=(S.emlak||[]).map(e=>e.tur+e.lvl).join(',');st.atolyeSay=(S.atolyeler||[]).length;st.itibar=S.itibar|0;
try{st.nam=O.oy('nam()');}catch(e){}st.dovus=S.beceri.dovus;st.ticaretB=S.beceri.ticaret;st.es=(()=>{try{return O.oy('window.__a52.esler().length');}catch(e){return S.es?1:0;}})();st.cocuk=(S.cocuklar||[]).length;
st.modal=SAY;st.hata=O.HATA;st.sn=Math.round((O.gercek()-T0)/1000);O.yaz(JSON.stringify(st));
