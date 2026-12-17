/* ================= ADIM 121: DÖNEM PAKETİ GERÇEK VERİYLE ÇALIŞIR (uygula) =================
 Motorlar şehir/mal/hikâye vb. verisini global "etkin dönem tamponlarından" okur.
 Paket kendi verisini taşır; DONEM.uygula(id) tamponları paketin verisiyle doldurur. */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.DONEM.uygula)return;
const D=window.DONEM;
const ICERIK=['CITIES','CITY_EK','KUL_AD','MALLAR','NAM','HIKAYE','RUYA','RUYALAR','KUL_MEKAN','MEKAN_OZEL','HAMLE2','DUEL_BTN','CIVS','CIV_EK','HOME_EK','TARIH','SAHSIYET','SAHISLAR','DUNYA_YAZI','ROADS','KOYLER','SEHIR_URETIM','RUMELI','SEHIR_GORUNUM','SEHIR_YERLESIM','HANLAR','ELIT','DENIZ_YOL','ZIRHLAR','ATOLYE_TUR','ASKERLER','ASKER_KUL','SILAHLAR','ADLAR','CETE','KITAPLAR','KITAP_ARM','AILE','KILIT','REHBER','KRL_ANIT','KRL_YAPI','KUL_ISIM','KUL_OZ','HAN_KULTUR','KIYAFET','KALE_TUR','EMIRLER','BINALAR','EMLAK_TUR','KRL_OLAY','NEHIRLER','DAGLAR','DUNYA_ADA','DUNYA_DENIZ','SIMGE','ASAMALAR','DEVLET_AD'];
const gl=n=>(0,eval)(n);
const klon=v=>{try{return structuredClone(v);}catch(e){return Array.isArray(v)?v.slice():Object.assign({},v);}};
D.icerikAdlari=ICERIK;
D.turet=[()=>{const O=gl('ORIJ_LORD'),E=gl('CITY_EK');Object.keys(O).forEach(k=>delete O[k]);Object.keys(E).forEach(c=>{O[c]={lord:E[c].lord,unvan:E[c].unvan};});}];
D.veriAl=function(){const o={};ICERIK.forEach(n=>{try{o[n]=klon(gl(n));}catch(e){}});return o;};
D.aktifId='d1550';
/* 1550 paketi: açılıştaki saf veriyi taşır */
D.al('d1550').veri=D.veriAl();
D.uygula=function(id){
 const p=D.al(id);if(!p||!p.veri||(p.meta&&p.meta.id!==id&&id))return false;
 ICERIK.forEach(n=>{
  if(!(n in p.veri))return;
  let t;try{t=gl(n);}catch(e){return;}
  const src=klon(p.veri[n]);
  if(Array.isArray(t)){t.length=0;src.forEach(x=>t.push(x));}
  else{Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,src);}
 });
 D.turet.forEach(fn=>{try{fn();}catch(e){if(window.console)console.error('turet',e);}});
 D.aktifId=id;try{if(typeof S==='object'&&S)S.donem=id;}catch(e){}
 try{if(window.Engine)window.Engine.emit('donem',{id});}catch(e){}
 return true;};
const _sec=D.sec;
D.sec=function(id){return D.uygula(id);};
/* paket kaydederken veri yoksa uyarı: yeni dönem kendi veri alanını getirmeli */
const _k=D.kaydet;
D.kaydet=function(p){const e=_k.apply(this,arguments);if(p&&!p.veri&&window.console)console.warn('Dönem paketinde "veri" yok:',p.meta&&p.meta.id,'(uygula için gerekli)');return e;};
/* kayıttaki dönem etkin dönemle farklıysa çizimden önce uygula */
try{const _r=render;render=function(){try{if(typeof S==='object'&&S&&S.donem&&S.donem!==D.aktifId)D.uygula(S.donem);}catch(e){}return _r.apply(this,arguments);};}catch(e){}
try{const _f=fresh;fresh=function(){const s=_f.apply(this,arguments);if(s&&!s.donem)s.donem=D.aktifId||'d1550';return s;};}catch(e){}
})();
