/* ================= ADIM 120: MOTOR ÇEKİRDEĞİ (Engine) =================
 Olay yolu, sistem kaydı, standart eylem hattı, kayıt sürümü, içerik doğrulama, kendi kendine test.
 İçerik (şehir, hikâye, ses, portre) DONEM paketinden ve AudioManager'dan gelir; motor dönemi bilmez. */
(function(){
if(typeof window==='undefined'||window.Engine)return;
const dinle={},sistemler={},eylemler={};
const E={
 surum:1,
 on(ad,fn){(dinle[ad]=dinle[ad]||[]).push(fn);return E;},
 off(ad,fn){dinle[ad]=(dinle[ad]||[]).filter(f=>f!==fn);return E;},
 emit(ad,veri){(dinle[ad]||[]).slice().forEach(f=>{try{f(veri);}catch(e){if(window.console)console.error('Engine.on '+ad,e);}});(dinle['*']||[]).forEach(f=>{try{f(ad,veri);}catch(e){}});return E;},
 /* sistem: {ad, gun(), kaydet(), yukle(), test()} */
 sistem(ad,o){sistemler[ad]=Object.assign({ad},o||{});return E;},
 sistemler(){return Object.keys(sistemler);},
 /* eylem: ad, fn(veri) -> metin | undefined | null. Hat: kontrol → uygula → günlük → olay → kayıt → çizim */
 eylem(ad,fn,o){eylemler[ad]={fn,o:o||{}};return E;},
 yap(ad,veri){const A=eylemler[ad];if(!A)return false;
  if(A.o.kosul&&!A.o.kosul(veri)){E.emit('eylem.red',{ad,veri});return false;}
  yap(()=>{const m=A.fn(veri);if(typeof m==='string'&&A.o.gunluk!==false)try{gunlukYaz(m);}catch(e){}E.emit('eylem',{ad,veri,metin:m});return m;});return true;},
 eylemler(){return Object.keys(eylemler);},
 /* içerik */
 icerik(){return window.DONEM?window.DONEM.al():null;},
 ses(){return window.AudioManager||null;},
 /* kayıt şeması */
 sema(){return {surum:E.surum,alanlar:['v','ekran','para','gun','sehir','beceri','donem']};},
 /* kendi kendine test */
 test(){const s=[];const ok=(ad,d)=>s.push({ad,ok:!!d});
  try{ok('durum var',typeof S==='object'&&S);ok('para sayı ve ≥0',typeof S.para==='number'&&S.para>=0&&isFinite(S.para));
   ok('gün sayı',typeof S.gun==='number'&&isFinite(S.gun));
   ok('dönem paketi tam',window.DONEM&&window.DONEM.dogrula(window.DONEM.al()).length===0);
   ok('ses yöneticisi',!!window.AudioManager);
   ok('kayıt çevrimi',(()=>{try{const j=JSON.stringify(S);return JSON.parse(j).gun===S.gun;}catch(e){return false;}})());
   ok('sistemler yanıt veriyor',Object.keys(sistemler).every(k=>!sistemler[k].test||sistemler[k].test()!==false));
  }catch(e){s.push({ad:'çökme: '+e.message,ok:false});}
  return {tamam:s.every(x=>x.ok),sonuc:s};}
};
window.Engine=E;
/* mevcut oyuna bağlantılar: gün ve eylem olayları */
try{
 const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);E.emit('gun',{gun:S&&S.gun});return r;};
 const _y=yap;yap=function(fn){const g0=S&&S.gun,p0=S&&S.para;const r=_y.apply(this,arguments);E.emit('aksiyon',{gun:S&&S.gun,dgun:(S&&S.gun)-g0,dpara:(S&&S.para)-p0});return r;};
 const _k=kaydet;kaydet=function(){if(S&&!S.donem)S.donem='d1550';if(S&&S.motor!==E.surum)S.motor=E.surum;return _k.apply(this,arguments);};
}catch(e){}
/* çekirdek sistemlerin kaydı */
E.sistem('dovus',{test:()=>typeof duelloBaslat==='function'&&typeof duelloCevap==='function'})
 .sistem('savas',{test:()=>typeof savasBaslat==='function'})
 .sistem('kusatma',{test:()=>typeof kusatmaHTML==='function'})
 .sistem('sehir',{test:()=>typeof sehirHTML==='function'})
 .sistem('ekonomi',{test:()=>typeof iltizamAl==='function'})
 .sistem('diplomasi',{test:()=>typeof diplo==='function'})
 .sistem('hanedan',{test:()=>Array.isArray(S.cocuklar||[])});
})();
