/* Yatırım getirisi ölçümü (A/B): aynı tohumla iki oyun; biri yatırım yapar, öteki yapmaz.
   İkisi de aynı parayla başlar ve aynı süre bekler. Fark = yatırımın getirisi.
   node olc_ekonomi.js <senaryo> <tohum> [gün=744]  → tek satır JSON */
'use strict';
const {O,yeniOyun,gunGec,SAY}=require('./ortak.js');
const SEN=process.argv[2]||'kontrol',TOH=+process.argv[3]||1,GUN=+process.argv[4]||744,PARA=+(process.env.PARA||40000);
const S=yeniOyun(TOH);S.para=PARA;if(process.env.ITIBAR)S.itibar=+process.env.ITIBAR;const t=d=>O.tikla(d);
const nakit=()=>{let n=S.para;Object.values((S.banka&&S.banka.mev)||{}).forEach(h=>n+=(h&&+h.t)||0);return Math.round(n);};
let bedel=0,not='';const p0=S.para;
function bina(b){S.panel=null;t({b});}
function emlakYonet(){/* gerçek oyuncu: boşsa ek, kâhya tut */(S.emlak||[]).forEach(e=>{bina('mulk');if(!e.kahya)t({a:'emKahya',id:e.id});if(e.tur==='ciftlik'&&!e.ekildi)t({a:'emEk',id:e.id});});S.panel=null;}
const KUR={
 kontrol(){},
 mevduat5k(){bina('banka');t({a:'krl',t:'y85',k:'mevYatir',n:'5000'});},
 mevduat20k(){bina('banka');for(let i=0;i<4;i++)t({a:'krl',t:'y85',k:'mevYatir',n:'5000'});},
 ev(){bina('mulk');t({a:'krl',t:'ev159',k:'al'});},
 ciftlik(){bina('mulk');t({a:'emAl',k:'ciftlik',u:'ipek'});emlakYonet();},
 ciftlikBos(){bina('mulk');t({a:'emAl',k:'ciftlik',u:'ipek'});},
 han(){bina('mulk');t({a:'emAl',k:'han',u:''});emlakYonet();},
 hanBos(){bina('mulk');t({a:'emAl',k:'han',u:''});},
 han3(){bina('mulk');t({a:'emAl',k:'han',u:''});const e=S.emlak[0];for(let i=0;i<2;i++){bina('mulk');t({a:'emYuk',id:e.id});}emlakYonet();},
 kervan(){bina('tuccar');t({a:'tucSek',k:'kervan'});t({a:'kervanKur'});not=(S.kervanlar||[]).length;},
 kervan3(){for(let i=0;i<3;i++){bina('tuccar');t({a:'tucSek',k:'kervan'});t({a:'kervanKur'});}not=(S.kervanlar||[]).length;},
 atolye(){bina('atolye');const L=(O.cizer(),O.dugmeler()).filter(b=>b.d.a==='atolyeAc'&&!b.dis);const iyi=L.find(b=>!/yok/.test(b.txt))||L[0];not=iyi&&iyi.d.t;if(iyi)O.bas(iyi);},
 atolyeKotu(){bina('atolye');const L=(O.cizer(),O.dugmeler()).filter(b=>b.d.a==='atolyeAc'&&!b.dis);const k=L.find(b=>/yok/.test(b.txt));not=k&&k.d.t;if(k)O.bas(k);},
};
if(!KUR[SEN]){O.yaz(JSON.stringify({hata:'senaryo yok',SEN}));process.exit(1);}
KUR[SEN]();bedel=p0-S.para;const nakit0=nakit();
const egri=[];for(let g=0;g<GUN;g+=31){gunGec(31);if(g%93===0&&SEN!=='kontrol'&&!/Bos/.test(SEN))emlakYonet();egri.push(nakit());}
O.yaz(JSON.stringify({SEN,TOH,GUN,bedel,not,nakit0,nakit:nakit(),servet:(()=>{try{return Math.round(O.oy('servet()'));}catch(e){return null;}})(),emlak:(S.emlak||[]).map(e=>[e.tur,e.lvl,e.top]),atolye:(S.atolyeler||[]).length,egri,olum:!!S.olum,say:SAY,hata:O.HATA}));
