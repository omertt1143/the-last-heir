/* ================= ADIM 95: GERÇEK SES DOSYALARI (müzik) — iPhone uyumlu ses kontrolü ================= */
(function(){
if(typeof window!=='undefined'&&window.__ses95)return;if(typeof window!=='undefined')window.__ses95=1;
const gercek=()=>{try{return typeof document!=='undefined'&&document.body&&typeof Audio!=='undefined'&&typeof navigator!=='undefined'&&!/Node\.js/.test(navigator.userAgent||'');}catch(e){return false;}};
/* ses haritası: anahtar -> dosya. Yeni dosya eklemek için buraya bir satır yazmak yeter. */
const DOSYA={menu:'ses/menu.mp3',savas:'ses/savas.mp3',sehir:'ses/sehir.mp3',yol:'ses/yol.mp3',
 savas2:'ses/savas2.mp3',yol2:'ses/yol2.mp3',sehir_bati:'ses/sehir_bati.mp3',sehir_dogu:'ses/sehir_dogu.mp3',han_bati:'ses/han_bati.mp3',dugun_bati:'ses/dugun_bati.mp3',dugun_dogu:'ses/dugun_dogu.mp3'};
/* tek seferlik sesler (döngüsüz): ezan müslüman şehirlere varışta, davul savaş/kuşatma başında */
const TEK={ezan:{url:'ses/ezan.mp3',k:'vAmb',v:.85,duk:.25},davul:{url:'ses/davul.mp3',k:'vSfx',v:.9,duk:.5}};let duk=1;
const A={};let acik=null,izin=false,CTX=null;
const ses=()=>!(typeof CFG!=='undefined'&&CFG&&CFG.ses===false);
/* iPhone'da audio.volume çalışmaz; kontrol WebAudio kazancıyla yapılır */
const vol=()=>{try{const v=window.sesVol?window.sesVol('vMuz'):1;return Math.max(0,Math.min(1,v));}catch(e){return 1;}};
const getV=a=>a._g?a._g.gain.value:a.volume;
const setV=(a,v)=>{v=Math.max(0,Math.min(1,v));if(a._g)a._g.gain.value=v;else a.volume=v;};
function ctx(){if(CTX)return CTX;try{const C=window.AudioContext||window.webkitAudioContext;if(C)CTX=new C();}catch(e){}return CTX;}
function baglan(a){if(a._g||a._bk)return;a._bk=1;try{const u=new URL(a.src,location.href);if(location.protocol==='file:'||u.origin!==location.origin)return;}catch(e){return;}const c=ctx();if(!c)return;try{if(c.state==='suspended')c.resume();const src=c.createMediaElementSource(a),g=c.createGain();g.gain.value=a._v||0;src.connect(g);g.connect(c.destination);a._g=g;a.volume=1;}catch(e){}}
function al(k){if(A[k])return A[k];try{const a=new Audio(DOSYA[k]);a.loop=true;a.preload='auto';a._v=0;a.volume=0;A[k]=a;return a;}catch(e){return null;}}
/* yumuşak geçiş: her parçanın bir "f" (0..1) seviyesi var; tek bir zamanlayıcı onu hedefe doğru süreyle kaydırır.
   Nihai ses = f × ana ses ayarı × döngü başı/sonu yumuşatması */
const GIR={savas:1.2,savas2:1.2},CIK={savas:1.0,savas2:1.0},GIRV=2.8,CIKV=2.4,DONGU=3;
function tik(){try{const dt=.05;Object.keys(A).forEach(k=>{const a=A[k];if(a._f==null)a._f=0;const h=a._h||0;
  if(a._f<h){a._f=Math.min(h,a._f+dt/(GIR[k]||GIRV));}else if(a._f>h){a._f=Math.max(h,a._f-dt/(CIK[k]||CIKV));}
  let m=1;const d=a.duration;if(d&&isFinite(d)&&d>DONGU*3){const t=a.currentTime;m=Math.max(0,Math.min(1,t/DONGU,(d-t)/DONGU));m=.35+.65*m;}
  const e=a._f*a._f*(3-2*a._f);/* yumuşak eğri */
  setV(a,e*vol()*m*duk);
  if(a._h===0&&a._f===0&&!a.paused){try{a.pause();}catch(x){}}});}catch(x){}}
if(gercek())setInterval(tik,50);
function ac(k){const a=al(k);if(!a||!izin||!ses())return;
 Object.keys(A).forEach(x=>{if(x!==k)A[x]._h=0;});
 acik=k;baglan(a);try{if(CTX&&CTX.state==='suspended')CTX.resume();}catch(e){}
 a._h=1;if(a._f==null)a._f=0;
 if(a.paused){try{const p=a.play();if(p&&p.catch)p.catch(()=>{izin=false;});}catch(e){}}}
function kapa(k){const a=A[k];if(!a)return;a._h=0;if(acik===k)acik=null;}
function hepsiniKapa(){Object.keys(A).forEach(k=>{A[k]._h=0;});acik=null;}
function guncelle(){}

/* ---- hangi müzik? uygarlığa ve duruma göre ---- */
const ARAP=['halep','kahire','sam','kudus','bagdat'];
const kulOf=c=>{try{if(ARAP.indexOf(c)>=0)return 'arap';return typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(c):'osm';}catch(e){return 'osm';}};
const BATI=['ven','ita','fra','alm','leh'],DOGU=['saf','arap'],MUSL=['osm','arap','saf','kir'];
function muzSehir(){const kul=kulOf(S.sehir);
 if(BATI.indexOf(kul)>=0||kul==='mos')return (S.panel==='han')?'han_bati':(kul==='mos'?'sehir':'sehir_bati');
 if(DOGU.indexOf(kul)>=0)return 'sehir_dogu';return 'sehir';}
let yolSec=null,savSec=null,onceYol=false,onceSav=false;
function muzYol(){if(!onceYol||!yolSec){yolSec=(yolSec==='yol')?'yol2':'yol';}onceYol=true;return yolSec;}
function muzSavas(){if(S.kusatma){onceSav=true;return 'savas2';}if(!onceSav||!savSec){savSec=(savSec==='savas')?'savas2':'savas';}onceSav=true;return savSec;}
function muzDugun(){try{const D=S.dugun,k=D&&S.kisiler.find(x=>x.id===D.es);const kul=kulOf(k?k.sehir:S.sehir);return MUSL.indexOf(kul)>=0?'dugun_dogu':'dugun_bati';}catch(e){return 'dugun_bati';}}
/* ---- tek seferlik sesler ---- */
const TA={};let ezanSehir=null,sonSehir=null,sonEzan=-99,savBas=false;
function tekCal(ad){const t=TEK[ad];if(!t||!izin||!ses())return;try{let a=TA[ad];if(!a){a=new Audio(t.url);a.preload='auto';TA[ad]=a;}
 baglan(a);const v=Math.max(0,Math.min(1,(window.sesVol?window.sesVol(t.k):1)*t.v));setV(a,v);a._v=v;
 try{a.currentTime=0;}catch(e){}const p=a.play();if(p&&p.catch)p.catch(()=>{});
 duk=t.duk;clearTimeout(a._dt);const geri=()=>{duk=1;};a.onended=geri;a._dt=setTimeout(geri,((a.duration&&isFinite(a.duration))?a.duration:60)*1000+500);}catch(e){}}
function tekKontrol(savasta){try{
 if(savasta&&!savBas){savBas=true;tekCal('davul');}else if(!savasta)savBas=false;
 const c=S.sehir,yolda=!!(S.aktif||S.mod==='dunya');
 if(!yolda&&c&&c!==sonSehir){const ilk=sonSehir===null;sonSehir=c;
  if(!ilk&&MUSL.indexOf(kulOf(c))>=0&&(S.gun||0)-sonEzan>=3&&Math.random()<.5){sonEzan=S.gun||0;ezanSehir=c;setTimeout(()=>{if(S.sehir===c&&!S.aktif&&S.mod!=='dunya'&&!S.savas&&!S.kusatma)tekCal('ezan');},1800);}}
 const E=TA.ezan;if(E&&!E.paused&&(yolda||savasta||c!==ezanSehir||S.dugun)){try{E.pause();}catch(x){}clearTimeout(E._dt);duk=1;}
 }catch(e){}}
function tekDur(){Object.keys(TA).forEach(k=>{try{TA[k].pause();}catch(e){}});duk=1;}
function esitle(){if(!gercek())return;
 if(!ses()){hepsiniKapa();tekDur();return;}
 const menu=!(S&&S.ekran==='oyun'),savas=!!(S&&S.ekran==='oyun'&&((S.savas&&!S.savas.bitti&&!S.savas.sonuc)||(S.duello&&!S.duello.bitti)));
 const sin=!!document.getElementById('sinema'),oyun=!menu&&!sin&&!S.parsomen;
 let k=null;if(savas||(!menu&&S.kusatma))k=muzSavas();else if(menu)k='menu';else if(S.dugun)k=muzDugun();else if(oyun)k=(S.aktif||S.mod==='dunya')?muzYol():muzSehir();
 if(k!=='yol'&&k!=='yol2')onceYol=false;if(k!=='savas'&&k!=='savas2')onceSav=false;
 if(!menu)tekKontrol(savas||!!S.kusatma);
 if(k){if(acik!==k||!A[k]||A[k].paused||A[k]._h!==1)ac(k);}else hepsiniKapa();}
['click','touchend','pointerup'].forEach(ev=>{if(typeof document!=='undefined'&&document.body)document.addEventListener(ev,()=>{izin=true;try{esitle();}catch(e){}},true);});
const _r=render;render=function(){const r=_r.apply(this,arguments);try{esitle();}catch(e){}return r;};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{try{if(document.hidden){Object.keys(A).forEach(k=>A[k].pause());tekDur();}else esitle();}catch(e){}});
/* mevcut ayar kodlarını bağla */
const _sg=window.sesGuncelle;window.sesGuncelle=function(){try{_sg&&_sg.apply(this,arguments);}catch(e){}try{esitle();guncelle();}catch(e){}};
/* açılışta hemen yükle ve (tarayıcı izin veriyorsa) hemen başlat */
if(gercek()){try{al('menu').load();['sehir','yol','savas'].forEach(k=>{setTimeout(()=>{try{al(k);}catch(e){}},2500);});setTimeout(()=>{izin=true;try{esitle();}catch(e){}},50);}catch(e){}}
window.__ses95={A,ac,kapa,esitle,guncelle,hepsiniKapa,DOSYA,TEK,tekCal,secim:()=>({acik,duk})};
})();
/* SADECE DOKUNMA SESLERİ: müzik, ortam, savaş/para/olay sesleri kapalı; gerçek ses dosyaları sonra eklenecek */
try{if(window.SFX){Object.keys(SFX).forEach(k=>{if(k!=='tik'&&k!=='tok'&&typeof SFX[k]==='function')SFX[k]=function(){};});['tik','tok'].forEach(k=>{const o=SFX[k];if(typeof o==='function')SFX[k]=function(){window.__tikCal=1;try{return o.apply(this,arguments);}finally{window.__tikCal=0;}};});}
window.muzikKur=function(){try{window.__ses95&&window.__ses95.esitle();}catch(e){}};window.muzikDur=function(){try{window.__ses95&&window.__ses95.hepsiniKapa();}catch(e){}};window.ambKur=function(){};window.ambSet=function(){};}catch(e){}
