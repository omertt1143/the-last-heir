/* Denge botu: oyunu bir oyuncu tarzıyla uzun süre oynar. Para hilesi yok; 340 akçeyle başlar.
   Kararlar oyuncu gibidir: parası yetince en iyi gördüğü işe yatırır, düelloyu tepki süresiyle oynar,
   kur yapar, evlenir, ticarette fiyat bakar.
   Yolculuk kısaltması: şehirler arası gidişte oyun yürütülmez, yol günü kadar gün geçirilir (yol olayları atlanır).
   node bot.js <tarz> <tohum> [yıl=20]
   tarz: tuccar | savasci | emlakci | aile | sarraf | gundelik */
'use strict';
const {O,yeniOyun,modalKapat,SAY,defterKur,defterOzet}=require('./ortak.js');const {duelloOyna,duelloKapat}=require('./oyuncu.js');
const TARZ=process.argv[2]||'tuccar',TOH=+process.argv[3]||1,YIL=+process.argv[4]||20,EL=process.env.EL||'iyi';
const S=yeniOyun(TOH,{secim:TARZ==='savasci'?[0,1,0]:TARZ==='tuccar'?[2,0,1]:[2,2,3]});
if(process.env.SEHIRLOG){O.oy("globalThis.__sl=[];(function(){const _g=gunlukYaz;gunlukYaz=function(m){try{if(/şehr|kuşat|isyan|düştü|elinden|garnizon|teslim|geri al/i.test(String(m)))globalThis.__sl.push([S.gun,String(m).slice(0,160)]);}catch(e){}return _g.apply(this,arguments);};})()");}
const R=Math.random;const C=O.oy('CITIES');const t=d=>O.tikla(d);
const st={tarz:TARZ,toh:TOH,egri:[],duello:0,duelloKazan:0,ticaret:0,ticKar:0,evlilik:[],han:0,atolye:0,ciftlik:0,mevduat:0,calis:0,olum:0,ilk:{} };
const ilk=k=>{if(st.ilk[k]==null)st.ilk[k]=+(S.gun/372).toFixed(2);};
const nakit=()=>{let n=S.para;Object.values((S.banka&&S.banka.mev)||{}).forEach(h=>n+=(h&&+h.t)||0);return Math.round(n);};
const serv=()=>{try{return Math.round(O.oy('servet()'));}catch(e){return nakit();}};
function bina(b){S.panel=null;t({b});}
function isYuru(){let g=0;while(S.aktif&&!S.aktif.durdu&&g++<3000){try{const a=S.aktif;a.p=Math.max(a.p,Math.min(1,(a.gecen+1)/Math.max(1,a.gun))-0.1/(a.sure||1)+1e-9);O.oy('adim()');}catch(e){S.aktif=null;}}if(S.aktif&&S.aktif.durdu)S.aktif=null;modalKapat();}
function gun(n){defterKur();for(let i=0;i<n&&!S.olum;i++){try{O.oy('gunIsle()');}catch(e){}modalKapat();}}
function git(c,ucretli){if(!c||c===S.sehir)return;let g=4;try{g=O.oy(`yolBilgi('${c}')`).g||4;}catch(e){}S.sehir=c;S.mod='sehir';S.panel=null;gun(g);}
function yakin(n,f){const A=C[S.sehir];return Object.keys(C).filter(c=>c!==S.sehir&&(!f||f(c))).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y)).slice(0,n);}
/* --- işler --- */
function calis(){bina('atolye');t({a:'calis'});isYuru();st.calis++;if(!S.aktif&&S.panel)S.panel=null;}
function arena(){S.yaraliGun=S.yaraliGun||0;if(S.yaraliGun>S.gun){gun(1);return;}bina('arena');t({a:'arenaGit284',k:'dovus'});O.cizer();
 const L=O.dugmeler().filter(b=>b.d.a==='arenaGir'&&!b.dis);if(!L.length){gun(1);return;}const b=L[L.length-1];O.kuyrukTemizle();O.bas(b);
 if(S.duello){st.duello++;const r=duelloOyna(EL);if(r.zafer)st.duelloKazan++;duelloKapat();O.kuyrukTemizle();}gun(1);}
function tasimaAl(g,n){const p=S.para;t({a:'al',t:g,n:String(n)});return p-S.para;}
function tasimaSat(g,n){const p=S.para;t({a:'sat',t:g,n:String(n)});return S.para-p;}
/* 30 Aralık: satılan şehrin gümrüğü (oyun_23: barışta %5, savaşta %15, kendi ya da hizmet edilen devlette 0) hesaba katılır; katmayan bot zararına ticaret yapıp yıllarca takılıyordu */
const gumruk=c=>{try{return O.oy(`(function(){const k=sahipOf('${c}');if(k==='oyuncu')return 0;try{if(S.hizmet&&S.hizmet.lord&&sahipOf(S.hizmet.lord)===k)return 0;}catch(e){}try{const D=S.diplo&&S.diplo[k];if(D&&(D.vasal||D.ittifak))return 0;}catch(e){}try{if(diplo(k).d==='savas')return .15;}catch(e){}return .05;})()`);}catch(e){return .05;}};
function ticaret(){/* fiyatlara bakar: yakın 6 şehirden en kârlı malı seçer, alır, götürür, satar */
 const cs=yakin(6);let en=null;const kap=Math.max(1,O.oy('kapasite()')-Object.values(S.stok||{}).reduce((a,b)=>a+(+b||0),0));
 for(const g of Object.keys(O.oy('MALLAR'))){const M=O.oy('MALLAR')[g];if(M.ozel||M.kat==='hayvan')continue;let a;try{a=O.oy(`alis1(S.sehir,'${g}')`);}catch(e){continue;}if(!a||a<=0)continue;const n=Math.min(kap,Math.floor((S.para-60)/a));if(n<3)continue;
  for(const c of cs){let s=0,gn=4;try{s=O.oy(`satis1('${c}','${g}')`);gn=O.oy(`yolBilgi('${c}')`).g||4;}catch(e){continue;}const kar=(s*0.93*(1-gumruk(c))-a)*n-gn*O.oy('gunlukGider()');if(!en||kar>en.kar)en={g,c,n,kar,gn};}}
 if(!en||en.kar<=20){calis();return;}
 const p0=nakit();bina('pazar');tasimaAl(en.g,en.n);S.panel=null;git(en.c);bina('pazar');const n=S.stok[en.g]||0;if(n)tasimaSat(en.g,n);S.panel=null;st.ticaret++;st.ticKar+=nakit()-p0;}
function emlakAl(){/* bir şehirde yoksa han al; para yeterse başka şehre git, orada da al (oyunun han sınırı varsa gözetir) */
 const sinir=(()=>{try{return O.oy('typeof hanSiniri==="function"?hanSiniri():99');}catch(e){return 99;}})();if((S.emlak||[]).filter(e=>e.tur==='han').length>=sinir){const e=(S.emlak||[]).find(x=>x.lvl<3&&x.tur==='han');if(e&&S.para>=O.oy(`emlakYukselt(S.emlak.find(x=>x.id==='${e.id}'))`)+500){git(e.sehir);bina('mulk');t({a:'emYuk',id:e.id});S.panel=null;return true;}return false;}
 const f=c=>{try{return O.oy(`emlakBedel('han','${c}')`);}catch(e){return 9e9;}};const var_=c=>(S.emlak||[]).some(e=>e.sehir===c&&e.tur==='han');
 if(!var_(S.sehir)&&S.para>=f(S.sehir)+200){bina('mulk');t({a:'emAl',k:'han',u:''});S.panel=null;if(var_(S.sehir)){st.han++;ilk('han');}return true;}
 const c=yakin(30,x=>!var_(x)).find(x=>S.para>=f(x)+800);if(c){git(c);return emlakAl();}
 /* geliştirme */const e=(S.emlak||[]).find(x=>x.lvl<3&&x.tur==='han'&&x.sehir===S.sehir);if(e){const y=O.oy(`emlakYukselt(S.emlak.find(x=>x.id==='${e.id}'))`);if(S.para>=y+500){bina('mulk');t({a:'emYuk',id:e.id});S.panel=null;return true;}}
 return false;}
function atolyeAl(){if((S.atolyeler||[]).length>=3||S.para<16500)return false;bina('atolye');O.cizer();const L=O.dugmeler().filter(b=>b.d.a==='atolyeAc'&&!b.dis);const b=L.find(x=>!/yok/.test(x.txt))||L[0];if(!b)return false;const n=(S.atolyeler||[]).length;O.bas(b);S.panel=null;if((S.atolyeler||[]).length>n){st.atolye++;ilk('atolye');return true;}return false;}
function mevduat(){if(S.para<1200)return;bina('banka');const n=Math.floor((S.para-600)/500)*500;let k=n;for(const v of [5000,2000,500])while(k>=v){t({a:'krl',t:'y85',k:'mevYatir',n:String(v)});k-=v;}S.panel=null;st.mevduat=1;ilk('mevduat');}
function mevduat2(kalsin){if(S.para<kalsin+1000)return;bina('banka');let k=Math.floor((S.para-kalsin)/500)*500;for(const v of [5000,2000,500])while(k>=v){t({a:'krl',t:'y85',k:'mevYatir',n:String(v)});k-=v;}S.panel=null;st.mevduat=1;}
const F=()=>O.oy('window.__fl54'),NK=()=>O.oy('window.__nk98');let kur=null;
function evlen(){/* ev yoksa kirala; şehirdeki bekâr kadınla her gün bir sahne konuş; 70'te teklif */
 if((S.es&&!process.env.COK_ES))return false;if(!S.ev2&&!(S.kira&&S.kira.bit>S.gun)){bina('mulk');t({a:'krl',t:'ev159',k:S.para>4000?'al':'kira'});S.panel=null;}
 if(!kur||kur.evli||kur.sehir!==S.sehir){kur=S.kisiler.find(k=>k.cins==='k'&&!k.evli&&!k.olu&&k.sehir===S.sehir&&k.tur!=='lord');if(!kur)return false;try{O.oy(`sohbetAc('${kur.id}')`);O.oy(`sohbetSec('tanis')`);}catch(e){}S.sohbet=null;}
 const w=F().kim('k:'+kur.id);if(!w)return false;const T=F().T(w.key);if(T.kus!==S.gun&&(T.sahne||F().sahneAc(w))){let g=0;while(T.sahne&&g++<40){const L=F().secenek(w);if(!L.length){T.sahne=null;break;}const x=R()<0.8?L.slice().sort((a,b)=>b.o.p-a.o.p)[0]:L[Math.floor(R()*L.length)];if(F().sec(w,x.o)==='sur')F().bolumAc(w);else break;}}
 if(kur.gonul>=70&&!NK().eksik(w)){if(!NK().riza(w))NK().huzur(w,R()<0.7);if(NK().riza(w)){const m=NK().sor(w,0);if(m===''){st.evlilik.push({yil:+(S.gun/372).toFixed(2),tur:kur.tur});ilk('evlilik');S.dugun=null;}}}
 return true;}

/* --- yeni tarzlar (29 Aralık): savaş, yatırım, tefecilik --- */
const nm=()=>{try{return O.oy('nam()');}catch(e){return 0;}};
const sinirOku=(f,d)=>{try{return O.oy(`typeof ${f}==='function'?${f}():${d}`);}catch(e){return d;}};
st.bot={asker:0,esir:0,fetih:0,savas:0,zafer:0,yenilgi:0,kredi:0,haciz:0};
function askerAl(){const bos=Math.floor(O.oy('cap()')-O.oy('orduSay()'));if(bos<5)return;const tutar=Math.floor((S.para-400)/14);const n=Math.min(bos,tutar);if(n<5)return;
 const a=Math.round(n*0.6),o=Math.round(n*0.25),k=n-a-o,bed=a*10+o*12+k*30;if(S.para<bed+300)return;S.para-=bed;st.bot.asker+=bed;O.oy(`askerEkle('azap',${a})`);O.oy(`askerEkle('okcu',${o})`);if(k>0)O.oy(`askerEkle('akinci',${k})`);}
function erzak(){try{if(O.oy('partiSayi()')&&(O.oy('erzakGun()')||0)<8)O.oy('erzakAl(15)');}catch(e){}}
function haydutAvi(){const n=O.oy('orduSay()');if(n<12){gun(2);return;}erzak();gun(3);let cete=O.oy('ceteBoy()');if(cete>n*0.8)return;S.asker.moral=Math.max(S.asker.moral||0,55);
 O.oy(`savasBaslat({ad:'Haydutlar',sayi:${cete}})`);for(let k=0;k<80&&S.savas&&!S.savas.bitti;k++){O.cizer();const L=O.dugmeler().filter(b=>!b.dis&&/^(kendin|emir2)$/.test(b.d.a||''));const b=L.find(x=>x.d.k==='merkez')||L.find(x=>x.d.a==='kendin')||L.find(x=>x.d.k!=='cek');if(!b)break;O.bas(b);}
 if(S.savas&&S.savas.bitti){st.bot.savas++;if(S.savas.sonuc==='zafer')st.bot.zafer++;else st.bot.yenilgi++;const e=(S.esirSecim&&S.esirSecim.esir)||0;if(e){const fy=O.oy('typeof window.__es88==="object"?0:0')||0;const f1=O.oy("(function(){try{return 25+((CITY_EK[S.sehir]||{}).b||1)*5;}catch(e){return 0;}})()");const p=Math.round(e*f1*(+(process.env.ESIRK||1)));S.para+=p;st.bot.esir+=p;}}
 S.esirSecim=null;try{t({a:'savasKapat'});}catch(x){}S.savas=null;modalKapat();}
let sonFetih=-9999;
function fetih(){if(nm()<3||O.oy('orduSay()')<160||S.para<2000||S.gun-sonFetih<500)return false;const A=C[S.sehir];
 const L=Object.keys(C).filter(c=>{try{return O.oy(`sahipOf('${c}')`)!=='oyuncu';}catch(e){return false;}}).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y));const c=L[0];if(!c)return false;
 git(c);try{O.oy(`fethet('${c}')`);sonFetih=S.gun;st.bot.fetih++;const M=S.mulk&&S.mulk[c];if(M){M.vergi='orta';}}catch(e){O.HATA['fetih '+String(e.message).slice(0,60)]=1;}return true;}
function sehirSavun(){if(!process.env.SAVUN)return;const L=Object.keys(S.mulk||{});for(const c of L){const M=S.mulk[c];if(!M)continue;M.vergi=M.huzur<40?'dusuk':'orta';
  const need=O.oy(`(function(){try{const g=kusatGuc('${c}');return g?g.cok:0;}catch(e){return 0;}})()`);const k1=1.6*(1+M.huzur/250);const sv=M.garnizon*k1+(M.vali?40+(M.vali.lvl||1)*8:0);
  if(sv<need*1.05){let n=Math.ceil((need*1.05-sv)/k1);n=Math.min(n,O.oy('orduSay()')-40);if(n>=10){git(c);t({a:'garnizon',n:String(n)});S.panel=null;st.bot.garnizon=(st.bot.garnizon||0)+n;}}}}
function paraliGir(){if(S.hizmet||nm()<1||S.para<60)return;try{O.oy("hizmetAl('parali')");}catch(e){}}
function kervanAl(){const mx=sinirOku('kervanMax',0);if(nm()<1||(S.kervanlar||[]).length>=mx||S.para<10600)return false;const n=(S.kervanlar||[]).length;bina('tuccar');t({a:'tucSek',k:'kervan'});t({a:'kervanKur'});S.panel=null;return (S.kervanlar||[]).length>n;}
function atolyeAl2(){const mx=sinirOku('atolyeSiniri',3);if((S.atolyeler||[]).length>=mx||S.para<16600)return false;if((S.atolyeler||[]).some(a=>a.sehir===S.sehir)){const c=yakin(30,x=>!(S.atolyeler||[]).some(a=>a.sehir===x))[0];if(!c)return false;git(c);}return atolyeAl();}
function tefecilik(){const B=S.banka||{};if(!Object.keys(B.bank||{}).length){if(nm()>=2&&S.para>=30000){bina('banka');t({a:'krl',t:'y85',k:'bankaAc'});S.panel=null;}return;}
 const T=S.tf156||{};if(!T.aktif||(T.serm||0)<5000){if(S.para>=21000){bina('banka');t({a:'krl',t:'t156',k:'serm',n:String(Math.floor((S.para-1000)/1000)*1000)});S.panel=null;}return;}
 const kr=T.kr||{};for(const c of Object.keys(kr)){const r=O.oy(`(function(){try{return null;}catch(e){return null;}})()`);const p=S.para;S.panel=null;const sh=O.oy(`sahipOf('${c}')`);if(sh==='oyuncu')continue;const m0=Object.keys(S.mulk||{}).length;t({a:'krl',t:'t156',k:'haciz',c});if(Object.keys(S.mulk||{}).length>m0){st.bot.haciz++;}}
 const c=S.sehir;if(O.oy(`sahipOf('${c}')`)==='oyuncu'){git(yakin(1,x=>O.oy(`sahipOf('${x}')`)!=='oyuncu')[0]);return;}const il=(S.lordIliski||{})[c]||0;const n=il>=10?4000:500;const bg=O.oy(`window.__tf156.bag('${c}')`);if(bg>=1.2){t({a:'krl',t:'t156',k:'tahsil',c});}if(bg<0.45&&(T.serm||0)>=n){t({a:'krl',t:'t156',k:'kredi',c,n:String(n)});st.bot.kredi++;}
 if(R()<0.15){const d=yakin(5,x=>O.oy(`sahipOf('${x}')`)!=='oyuncu');git(d[Math.floor(R()*d.length)]);}}

function kacakSefer(){const Y8=O.oy('window.__y85');const y=S.yeralti||{};if((y.heat||0)>=55)return false;const KC=Y8.KACAK;const cs=yakin(6);let en=null;
 const cap=Y8.kacakCap()-((typeof Y8.kacakSay==='function')?Y8.kacakSay():0);if(cap<2)return false;
 for(const g in KC){if(KC[g].soygun||KC[g].calinti)continue;let a;try{a=Y8.kfiyat(S.sehir,g);}catch(e){continue;}if(!a)continue;const n=Math.min(cap,Math.floor((S.para-80)/a));if(n<2)continue;
  for(const c of cs){let s2=0,gn=4;try{s2=Math.round(Y8.kfiyat(c,g)*0.9);gn=O.oy(`yolBilgi('${c}')`).g||4;}catch(e){continue;}const kar=(s2-a)*n-gn*O.oy('gunlukGider()');if(!en||kar>en.kar)en={g,c,n,kar};}}
 if(!en||en.kar<40)return false;const p0=nakit();bina('arka');t({a:'krl',t:'y85',k:'kal',g:en.g,n:String(en.n)});S.panel=null;const var_=((S.yeralti||{}).kacak||{})[en.g]||0;if(!var_)return false;git(en.c);bina('arka');t({a:'krl',t:'y85',k:'ksat',g:en.g,n:String(var_)});S.panel=null;st.bot.kacak=(st.bot.kacak||0)+1;st.bot.kacakKar=(st.bot.kacakKar||0)+nakit()-p0;return true;}
/* --- tarzlar: her "tur" yaklaşık bir gün ya da bir iş --- */
const TUR={
 gundelik(){calis();},
 savasci(){if(R()<0.85)arena();else calis();if(S.para>3000)mevduat();},
 tuccar(){if(S.para<120){calis();return;}ticaret();if(S.para>40000&&R()<0.2)mevduat2(30000);},
 emlakci(){if(emlakAl())return;if(atolyeAl())return;if(S.para<120){calis();return;}ticaret();},
 sarraf(){if(S.para<120){calis();return;}ticaret();if(S.para>2500)mevduat();},
 /* 30 Aralık: sarrafın asıl yolu kendi bankası. Saygın olunca geçtiği şehirde banka açar, muhafız diker, büyütür */
 banker(){if(S.para<120){calis();return;}ticaret();if(nm()<2)return;const c=S.sehir,B=(S.banka||{}).bank||{},b=O.oy(`CITY_EK['${c}'].b`);
  if(!B[c]){if(S.para>=3500*b+1500){bina('banka');t({a:'krl',t:'y85',k:'bankaAc'});S.panel=null;}return;}
  if(!B[c].muhafiz&&S.para>=800*b+1500){bina('banka');t({a:'krl',t:'y85',k:'bankaMuh'});S.panel=null;return;}
  const mal=O.oy(`window.__bk85.buyut('${c}')`);if((B[c].sv||0)<10&&S.para>=mal+2000){bina('banka');t({a:'krl',t:'y85',k:'bankaBuyut'});S.panel=null;}},
 seferci(){if(nm()<1){if(R()<0.75)arena();else calis();return;}paraliGir();if(O.oy('orduSay()')<(+process.env.ORDU_UST||9999))askerAl();if(R()<0.2)sehirSavun();if(fetih())return;haydutAvi();if(S.para>25000&&!process.env.MEVSIZ)mevduat();},
 yatirimci(){if(S.para<120){calis();return;}if(kervanAl())return;if(atolyeAl2())return;if(emlakAl())return;ticaret();if(S.para>40000&&R()<0.2)mevduat();},
 tefeci(){if(S.para<120){calis();return;}const bankam=S.banka&&Object.keys(S.banka.bank||{}).length;if(bankam||(nm()>=2&&S.para>=32000)){tefecilik();if(!(S.tf156&&S.tf156.aktif)&&bankam&&S.para<21000)ticaret();else gun(1);return;}if(nm()<2&&R()<0.3){arena();return;}ticaret();},
 yeralti(){if(S.para<150){calis();return;}if(kacakSefer())return;ticaret();},
 aile(){if(!S.es){if(S.para<300){calis();return;}evlen();calis();return;}if(S.para<120)calis();else ticaret();}
};
const hedef=YIL*372;let tur=0;const T0=O.gercek();
while(S.gun<hedef&&tur++<200000&&O.gercek()-T0<(+process.env.SURE||900000)){
 if(S.olum){st.olum++;try{const V=O.oy('varisler()');if(V.length){O.oy('varisSec(0)');S.olum=null;}else break;}catch(e){break;}}
 const g0=S.gun;try{TUR[TARZ]();}catch(e){O.HATA['tur → '+String(e.message).slice(0,70)]=(O.HATA['tur → '+String(e.message).slice(0,70)]||0)+1;}
 if(S.aktif)isYuru();modalKapat();if(S.gun===g0)gun(1);
 const y=Math.floor(S.gun/372);if(st.egri.length<=y&&S.gun%372<40){st.egri.push([y,nakit(),serv(),S.itibar|0]);if(process.env.YILDEFTER){st.yd=st.yd||[];st.yd.push([y,O.oy('orduSay()'),Object.keys(S.mulk||{}).length,defterOzet(12)]);}}}
st.yil=+(S.gun/372).toFixed(1);st.nakit=nakit();st.servet=serv();st.emlak=(S.emlak||[]).map(e=>e.tur+e.lvl).join(',');st.atolyeSay=(S.atolyeler||[]).length;st.itibar=S.itibar|0;
try{st.nam=O.oy('nam()');}catch(e){}st.dovus=S.beceri.dovus;st.ticaretB=S.beceri.ticaret;st.es=(()=>{try{return O.oy('window.__a52.esler().length');}catch(e){return S.es?1:0;}})();st.cocuk=(S.cocuklar||[]).length;
if(process.env.SEHIRLOG){st.kayip=(S.dunyaLog156||[]).filter(e=>e.B==='oyuncu').map(e=>[e.gun,e.c,e.A]);st.gunluk=O.oy('globalThis.__sl').slice(0,200);}st.kervan=(S.kervanlar||[]).length;st.mulk=Object.keys(S.mulk||{}).length;st.hizmet=S.hizmet&&S.hizmet.tur;st.ordu=(()=>{try{return O.oy('orduSay()');}catch(e){return 0;}})();st.modal=SAY;if(process.env.DEFTER)st.defter=defterOzet(+process.env.DEFTER>1?+process.env.DEFTER:40);st.hata=O.HATA;st.sn=Math.round((O.gercek()-T0)/1000);O.yaz(JSON.stringify(st));
