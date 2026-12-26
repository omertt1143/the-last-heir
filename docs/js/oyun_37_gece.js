/* YOLDA GECE VE GÜNDÜZ: yolculuğun her günü haritada sabah, akşam ve gece olarak geçer (gece takvimde ARA günde bir gelir; varış gününde olmaz).
   İlk gecede sorulur: ⛺ kamp kur (güvenli, can ve moral toplar) ya da 🚶 gece de yürü (her gece bir gün kazandırır, pusu tehlikesi).
   Bir kez sorulur, seçim sonraki yolculuklarda da geçerlidir (S.gece37); haritadaki ☀️/🌙 düğmesi değiştirir. Denizde gece olur ama kamp ve pusu olmaz.
   Durum S.aktif üstünde: gece ('kamp'|'yuru'), geceI (son işlenen gece), geceSor, uyku, pusu, kazanc, kampI.
   Karartma ve ışıkları oyun_29_harita çizer; ölçüyü window.__gece37() verir. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__gece37)return;
var AKSAM=.62,ARA=3,kis=function(v,a,b){return Math.max(a,Math.min(b,v));};
var yolda=function(){var a=S&&S.ekran==='oyun'&&S.aktif;return a&&a.tur==='yol'?a:null;};
var ogretici=function(){return !!(S.rp229z&&!S.rp229serbest);};
/* Yoldayken başka yere dokununca yeni yolculuk başlar; vakit sabaha dönmesin diye günün geçen kısmı (f0) ve gecenin hâli yeni yolculuğa geçer. */
var iz=null;
function devral(a){if(iz&&iz.a!==a&&a.f0==null){a.f0=0;var o=iz;
    if(!(a.p>0)&&o.p<.97&&o.gun===S.gun&&(S.donem||0)===o.d){a.f0=o.f;if(o.a.gece&&!a.gece)a.gece=o.a.gece;
      if(o.a.gvI===o.i){a.gvI=0;a.gv=o.a.gv;}if(o.a.geceI===o.i){a.geceI=0;a.uyku=o.a.uyku||0;a.pusu=o.a.pusu||0;if(o.a.kampI===o.i)a.kampI=0;}}}}
function an(a){devral(a);var f0=a.f0||0,t=kis(a.p||0,0,1)*a.gun+f0,i=Math.floor(t+1e-9),f=Math.max(0,t-i);
  iz={a:a,i:i,f:f,p:a.p||0,gun:S.gun,d:S.donem||0};return {i:i,f:f,son:i>=sonGun(a)};}
function sonGun(a){return Math.ceil(a.gun+(a.f0||0)-1e-9)-1;}
/* bu gün gece olacak mı: son geceden ARA gün geçtiyse. Gün başında bir kez belirlenir */
function geceVar(a,i){if(a.gvI!==i){a.gvI=i;if(S.geceSon37==null||S.geceSon37>S.gun)S.geceSon37=S.gun-1;a.gv=S.gun-S.geceSon37>=ARA?1:0;}return a.gv;}
window.__gece37=function(){var a=null;try{a=yolda();}catch(e){}if(!a)return {k:0,kamp:0};var z=an(a);if(z.son||!geceVar(a,z.i))return {k:0,kamp:0};
  if(a.uyku>0)return {k:1,kamp:1};if(a.kampI===z.i)return {k:0,kamp:0};
  return {k:z.f<.45?0:z.f<AKSAM?(z.f-.45)/(AKSAM-.45):z.f<.9?1:(1-z.f)/.1,kamp:0};};
function denizde37(a){try{if(a.deniz)return true;var P=yolXY(a);return !!denizde(P.x,P.y);}catch(e){return false;}}
/* pusu tehlikesi: iz sürme azaltır, yakındaki çete artırır */
function tehlike(a){if(window.__tr99&&window.__tr99.uye('f'))return 0;var iz=(S.beceri&&S.beceri.izsurme)||0,r=.30-.20*Math.min(1,iz/500);
  try{var P=yolXY(a);if((S.ceteler||[]).some(function(c){return !c.olu&&Math.hypot(c.x-P.x,c.y-P.y)<8;}))r+=.12;}catch(e){}return kis(r,.08,.45);}
function dur(a){a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();}
function sor(a){a.geceSor=1;a.bekle218=true;dur(a);}
function geceBasla(a,i){a.geceI=i;a.pusu=0;S.geceSon37=S.gun;
  if(a.gece==='yuru'){a.pusu=Math.random()<tehlike(a)*(window.__bcM?window.__bcM('gece'):1)?1:0;a.kazanc=(a.kazanc||0)+1;return;}
  a.uyku=16;if(window.__kt99)window.__kt99.gece(a);S.can=Math.min(100,(S.can==null?100:S.can)+10);if(S.asker&&S.asker.sayi&&S.asker.moral<80)S.asker.moral=Math.min(80,S.asker.moral+5);}
function pusuKur(a){a.pusu=0;var ord=orduSay(),ad=rnd(haydutAdlar()),n=Math.max([4,6,8,10,12,14][nam()]+Math.floor(Math.random()*8),Math.round(ord*(.4+Math.random()*.4)));n=Math.max(3,Math.round(n*(window.__bcM?window.__bcM('gecePusu'):1)));
  if(S.asker&&S.asker.sayi)S.asker.moral=Math.max(5,S.asker.moral-8);
  S.enc={tip:'haydut',ad:ad,sayi:n,gece:1,metin:'🌙 Gece pususu! Karanlıkta oklar vızıldadı; '+ad+' ve '+n+' adamı yolun iki yanından çıktı.'+(ord?' Askerlerin hazırlıksız yakalandı (moral −8).':'')+' "Bu saatte yola çıkanın kesesi de canı da bizimdir!"'};dur(a);try{toast('🌙 Gece pususu!'+(ord?' Askerlerin hazırlıksız yakalandı: moral −8':''));}catch(e){}}
/* yolun ortasından yakındaki şehre dönünce 1 gün yazar ama yol kısacıktır: atlı şehrin üstünde saniyelerce beklemesin (Ömer, 26 Aralık) */
function kisalt(a){/* yalnız yol ortasından bir günlük dönüş; öteki yollarda gün hep 5 saniye */if(!a.fromXY||a.gun!==1)return;try{var A=a.fromXY||CITIES[a.from],B=hedefXY(a),o=Math.hypot(A.x-B.x,A.y-B.y)/(a.gun*4);if(o<1)a.sure=Math.max(1.2,a.sure*o);}catch(e){}}
var _a=adim;adim=function(){var a=null;try{a=yolda();
  if(a&&!a.durdu&&!S.enc&&!S.savas){
    if(!a.hiz37){a.hiz37=1;UI.hiz=1;a.sure=Math.max(a.sure,Math.min(150,a.gun*5));kisalt(a);}   /* gün ile gece görülebilsin. Harita hızı her yolda aynı: kısa sınır (45 sn) uzun yolda atı uçuruyordu; ⏩ yalnız basıldığı yolculukta geçerli (Ömer, 25 Aralık: "haritada çok hızlıyım") */
    if(a.uyku>0){a.uyku-=(UI.hiz||1);if(a.uyku<=0){a.uyku=0;a.kampI=a.geceI;ciz();}return;}
    var z=an(a);
    if(a.geceSor){sor(a);return;}
    if(!a.gece&&S.gece37&&!ogretici())a.gece=S.gece37;
    if(!z.son&&geceVar(a,z.i)&&z.f>=AKSAM&&(a.geceI==null||a.geceI<z.i)){
      if(denizde37(a)){a.geceI=z.i;S.geceSon37=S.gun;}
      else if(!a.gece&&!ogretici()){sor(a);return;}
      else{if(!a.gece)a.gece='kamp';geceBasla(a,z.i);ciz();if(a.uyku>0){if(!ogretici()&&window.__rs65&&(!window.__yt78||window.__yt78.izin(12))&&window.__rs65.kampSohbet(a)){clearInterval(TICK);kaydet();render();}return;}}}
    if(a.pusu&&z.f>=.76){if(window.__yt78&&!window.__yt78.izin(10))a.pusu=0;else{pusuKur(a);return;}}
    /* gece yürüyüşünün kazandırdığı gün: yol ilerler, takvim ilerlemez */
    if((a.kazanc||0)>=.99&&Math.floor(Math.min(1,a.p+.1/a.sure*(UI.hiz||1))*a.gun+1e-9)>a.gecen&&a.gecen<a.gun){a.gecen++;a.kazanc-=1;try{toast('🌙 Gece yürüyüşü sana bir gün kazandırdı');}catch(e){}}
  }}catch(e){if(window.console)console.error('gece37',e);}
  return _a.apply(this,arguments);};
var st=document.createElement('style');
st.textContent='#gc37{position:fixed;left:8px;right:8px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:63;max-width:440px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-top:2px solid var(--accent);border-radius:14px;padding:10px;color:var(--fg);box-shadow:0 6px 18px rgba(0,0,0,.55)}'+
'#gc37 h4{margin:0 2px 2px;font-size:17px;color:var(--accent)}#gc37 p{margin:0 2px 8px;font-size:13px;color:var(--muted);line-height:1.35}#gc37 .l{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'#gc37 .l button{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:84px;justify-content:center;padding:8px 6px;background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:11px;color:var(--fg);font:inherit;line-height:1.25}'+
'#gc37 .l i{font-style:normal;font-size:24px}#gc37 .l b{font-size:15px}#gc37 .l small{font-size:12px;color:var(--muted)}'+
'#gc37p{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(82px + env(safe-area-inset-bottom,0px));z-index:59;background:var(--card);border:1px solid var(--accent);border-radius:999px;padding:7px 14px;color:var(--fg);font-size:14px;white-space:nowrap;pointer-events:none}'+
'body.gc37v #sd218h,body.gc37v #eg232d{display:none!important}';
document.head.appendChild(st);
function el(id,h){var o=document.getElementById(id);if(h==null){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id=id;document.body.appendChild(o);}if(o.__h!==h){o.__h=h;o.innerHTML=h;}}
var acikMi=function(a){return !!(a&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel&&!S.enc&&!S.savas&&!S.duello&&!S.kov218&&!S.yerOlay&&!S.mola&&!S.hikayeKart);};
function ciz(){try{var a=yolda(),g=acikMi(a),s=!!(g&&a.geceSor);document.body.classList.toggle('gc37v',s);
  var kalan=s?sonGun(a)-an(a).i:0;
  el('gc37',s?'<h4>🌙 Gece çöktü</h4><p>Seçimini hatırlarım, her yolculukta sormam. Haritadaki ☀️ 🌙 düğmesiyle değiştirirsin.</p><div class="l"><button data-gc37="kamp"><i>⛺</i><b>Kamp kur</b><small>Güvenli · can +10, moral +5</small></button><button data-gc37="yuru"><i>🚶</i><b>Gece de yürü</b><small>Pusu tehlikesi %'+Math.round(tehlike(a)*(window.__bcM?window.__bcM('gece'):1)*100)+(kalan>1?' · yol 1 gün kısalır':'')+'</small></button></div>':null);
  el('gc37p',g&&a.uyku>0?'⛺ Kamp kuruldu, sabah bekleniyor…':null);
  var b=document.getElementById('atmoBtn');if(b){var n=window.__gece37().k;var ik=n>.5?'🌙':n>0?'🌆':'☀️';if(b.textContent!==ik)b.textContent=ik;}
}catch(e){}}
var _r=render;render=function(){var r=_r.apply(this,arguments);ciz();return r;};
setInterval(function(){if(yolda()&&!S.aktif.durdu)ciz();},400);
document.addEventListener('click',function(ev){try{var t=ev.target;if(!t||!t.closest||!S||S.ekran!=='oyun')return;
  var b=t.closest('[data-gc37]'),a=yolda();
  if(b){ev.stopImmediatePropagation();ev.preventDefault();if(!a||!a.geceSor)return;a.gece=S.gece37=b.dataset.gc37;a.geceSor=0;a.bekle218=false;a.durdu=false;geceBasla(a,an(a).i);kaydet();render();zamanla();return;}
  if(t.closest('#atmoBtn')){ev.stopImmediatePropagation();ev.preventDefault();
    if(S.gece37&&!ogretici()){S.gece37=S.gece37==='kamp'?'yuru':'kamp';if(a)a.gece=S.gece37;kaydet();toast(S.gece37==='kamp'?'⛺ Geceleri kamp kuracaksın':'🚶 Geceleri de yürüyeceksin');return;}
    if(!a||!a.gece){toast(a?'🌙 İlk gecede kamp mı kuracağını, yürüyeceğini mi seçersin':'☀️ Yolculukta gece olur; kamp kurar ya da yürürsün');return;}
    a.gece=a.gece==='kamp'?'yuru':'kamp';kaydet();toast(a.gece==='kamp'?'⛺ Artık geceleri kamp kuracaksın':'🚶 Artık geceleri de yürüyeceksin');}
}catch(e){}},true);
})();
