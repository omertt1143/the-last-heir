/* ================= ADIM 119: EKONOMİ/DİPLOMASİ KRİZLERİ + SES YÖNETİCİSİ + DÖNEM ALANLARI ================= */
(function(){
if(typeof window==='undefined'||window.__genis119||typeof window.localStorage==='undefined')return;window.__genis119=1;
const log=(m,t)=>{try{gunlukYaz(m);S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);if(t!==false&&typeof toast==='function')toast(m.slice(0,80));}catch(e){}};
const rnd=Math.random;
/* ---- iltizam krizleri ---- */
const _ig=iltizamGun;
iltizamGun=function(){
 const L=S.iltizam||[];
 if(L.length&&!(S.gun%7)){
  L.forEach(I=>{
   if(I.kriz&&S.gun>=I.kriz.bit)I.kriz=null;
   if(!I.kriz&&rnd()<.1){
    const t=['kurak','isyan','tahsildar'][Math.floor(rnd()*3)];
    if(t==='tahsildar'){const z=Math.round(I.bedel*.12);S.para=Math.max(0,S.para-z);log(`🕳 ${CITIES[I.sehir].ad} iltizamında tahsildar parayı yedi: −${z} akçe.`);}
    else I.kriz={tur:t,bit:S.gun+14};
    if(t==='kurak')log(`🌵 ${CITIES[I.sehir].ad} çevresinde kuraklık: iki hafta vergi %45 düşük.`);
    if(t==='isyan')log(`🔥 ${CITIES[I.sehir].ad} halkı vergiye isyan etti: iki hafta vergi %45 düşük.`);}});
 }
 const p0=S.para;const r=_ig.apply(this,arguments);
 if(L.length&&!(S.gun%7)){const kayip=L.filter(I=>I.kriz).length;const g=S.para-p0;
  if(kayip&&g>0){const z=Math.round(g*.45*Math.min(1,kayip/Math.max(1,L.length)));S.para-=z;log(`📉 Kriz yüzünden bu hafta ${z} akçe tahsilat kaybı.`,false);}
  haftalikDip();}
 return r;};
/* ---- borç temerrüdü ---- */
const _ag=alacakGun;
alacakGun=function(){
 const L=S.alacak||[];
 L.forEach(A=>{if(S.gun>=A.vade&&!A.uzadi&&rnd()<.18){A.uzadi=1;A.vade=S.gun+21;
   try{S.lordIliski[A.sehir]=Math.max(0,(S.lordIliski[A.sehir]||0)-5);}catch(e){}
   log(`⏳ ${A.lord} borcu ödeyemedi, 21 gün süre istedi. Güvenin sarsıldı.`);}});
 return _ag.apply(this,arguments);};
/* ---- ittifak kırılması ve siyasi baskı ---- */
let sonHafta=-1;
function haftalikDip(){
 if(sonHafta===S.gun)return;sonHafta=S.gun;
 try{Object.keys(KUL_AD).forEach(k=>{const X=diplo(k);if(!X.ittifak)return;
  if(X.il<25&&rnd()<.35){X.ittifak=false;X.il=Math.max(-100,X.il-15);log(`💔 ${KUL_AD[k]} ittifakı bozdu: ilişkiler soğumuştu.`);}
  else if(rnd()<.05){X.il=Math.max(-100,X.il-10);log(`🗣 ${KUL_AD[k]} divanında seni ilgilendiren bir dedikodu dolaştı; ilişki −10.`);}
  else if(rnd()<.04&&S.para>=400){const z=200;S.para-=z;X.il=Math.min(100,X.il+8);log(`🎁 ${KUL_AD[k]} müttefik olarak armağan bekliyordu; ${z} akçe gönderdin, ilişki +8.`);}});}catch(e){}
}
/* ---- ses yöneticisi ---- */
const KEY='ta_ses';let st={sfx:1,muzik:.6,sessiz:false};try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const tanim={},cal={};let muz=null,muzAd=null;
const AM={
 slotlar:['baslik','han','harita','savas','kusatma','dugun','ruya','tik','para','zafer','yenilgi','kilic','kalkan','yumruk'],
 kaydet(ad,url,o){tanim[ad]=Object.assign({url,loop:false,tur:'sfx'},o||{});return AM;},
 kaydetToplu(m,o){Object.keys(m).forEach(k=>AM.kaydet(k,m[k],o));return AM;},
 cal(ad){const t=tanim[ad];if(!t||!t.url||st.sessiz)return null;try{const a=new Audio(t.url);a.volume=Math.min(1,(t.tur==='muzik'?st.muzik:st.sfx)*(t.vol==null?1:t.vol));a.play().catch(()=>{});return a;}catch(e){return null;}},
 muzik(ad){if(muzAd===ad)return;AM.durdur();const t=tanim[ad];if(!t||!t.url||st.sessiz)return;try{muz=new Audio(t.url);muz.loop=true;muz.volume=Math.min(1,st.muzik*(t.vol==null?1:t.vol));muz.play().catch(()=>{});muzAd=ad;}catch(e){}},
 durdur(){try{if(muz){muz.pause();muz=null;}}catch(e){}muzAd=null;},
 ayar(o){Object.assign(st,o||{});try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}if(muz)muz.volume=st.sessiz?0:st.muzik;return Object.assign({},st);},
 durum(){return {tanimli:Object.keys(tanim).filter(k=>tanim[k].url),bos:AM.slotlar.filter(k=>!tanim[k]||!tanim[k].url),ayar:Object.assign({},st)};}
};
AM.slotlar.forEach(k=>{tanim[k]={url:null,loop:false,tur:['baslik','han','harita','savas','kusatma','dugun','ruya'].includes(k)?'muzik':'sfx'};});
window.AudioManager=AM;
/* ---- dönem paketi: para, rütbe, başlangıç ---- */
try{const D=window.DONEM;if(D){['para','rutbeler','baslangic'].forEach(k=>{if(D.sozlesme.indexOf(k)<0)D.sozlesme.push(k);});
 const P=D.al('d1550');
 P.para={ad:'akçe',kisa:'ak',sembol:'💰'};
 Object.defineProperty(P,'rutbeler',{get(){try{return (0,eval)('NAM');}catch(e){return null;}},enumerable:true,configurable:true});
 P.baslangic={para:100,silah:'tahta kılıç',metin:()=>{try{return (0,eval)('RUYA');}catch(e){return null;}}};}}catch(e){}
})();
