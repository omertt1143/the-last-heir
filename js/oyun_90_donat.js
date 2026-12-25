/* ATÖLYE ORDUYA ÇALIŞIR (window.__at90, durum S.at90 {don: donanmış asker}). Atölyenin sahibi seçer: pazara mı çalışsın, orduna mı (a.ordu=1).
   Dokuma ve tabakhane askeri giydirir: donanmış asker %15–30 daha güçlüdür (orduGucHam, canlı savaş da bunu okur). Şarap ve bira moral verir. Yağhane kuşatma aletinin malzemesini üçte bir azaltır.
   Orduya çalışan atölye para getirmez, haftada USTA akçe ustalık parası ister. Malzeme eskir, ölen askerle gider. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__at90)return;
var USTA=90,ZIRH={dokuma:'kaftan',tabakhane:'kalkan'},ICKI={sarap:1,bira:1};
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},D=function(){var d=S.at90=S.at90||{};d.don=d.don||0;return d;},cAd=function(c){return (CITIES[c]||{}).ad||'';};
var L=function(){return (S&&S.atolyeler||[]).filter(function(a){return a.ordu;});},turu=function(t){return L().filter(function(a){return a.tur===t;}).length;};
var artis=function(){return .15*(Math.min(1,turu('dokuma')||D().k)+Math.min(1,turu('tabakhane')||D().d))||.15;};
/* donanmış askerin payı kadar güç */
function carp(){var d=S&&S.at90;if(!d||!d.don)return 1;var n=Math.max(1,orduSay());return 1+artis()*Math.min(1,d.don/n);}
{var _g=orduGucHam;orduGucHam=function(){var g=_g.apply(this,arguments);try{return g*carp();}catch(e){return g;}};}
var alet=function(){return turu('yag')?.67:1;};
/* bu hafta kaç asker giyer */
var haftaDon=function(){return 14*(turu('dokuma')+turu('tabakhane'));};
{var _h=haftalik;haftalik=function(){var O=L();if(!O.length){var r0=_h.apply(this,arguments);eskit();return r0;}var hepsi=S.atolyeler,r;S.atolyeler=hepsi.filter(function(a){return !a.ordu;});try{r=_h.apply(this,arguments);}finally{var yeni=S.atolyeler;S.atolyeler=hepsi.filter(function(a){return a.ordu||yeni.indexOf(a)>=0;});}
  try{hafta(O);}catch(e){if(window.console)console.error('at90',e);}return r;};}
function eskit(){var d=S.at90;if(d&&d.don)d.don=Math.max(0,Math.min(orduSay(),Math.floor(d.don*.96)));}
function hafta(O){var d=D(),m=[],bed=0;eskit();O.forEach(function(a){if(S.para<USTA){a.ordu=0;m.push(cAd(a.sehir)+' atölyesi ustalara para kalmayınca pazara döndü');return;}S.para-=USTA;bed+=USTA;a.top=(a.top||0)-USTA;
    if(ZIRH[a.tur]){var y=Math.max(0,Math.min(14,orduSay()-d.don));d.don+=y;if(a.tur==='dokuma')d.k=1;else d.d=1;if(y)m.push(cAd(a.sehir)+' '+y+' asker giydirdi');}
    else if(ICKI[a.tur]){var t=moralTavani(),o=S.asker.moral;S.asker.moral=cl(o+7,0,Math.max(t,o));if(S.asker.moral>o)m.push(cAd(a.sehir)+' fıçı yolladı, moral +'+Math.round(S.asker.moral-o));}});
  if(m.length){S.raporlar.unshift({gun:S.gun,m:'🏗 Orduya çalışan atölyeler: '+m.join(' · ')+'. Ustalık parası '+bed+' akçe.'});S.raporlar=S.raporlar.slice(0,14);}}
var ne=function(t){return ZIRH[t]?'haftada 14 asker '+(t==='dokuma'?'zırhlı kaftan':'deri kalkan')+' giyer, giyen %15 güçlenir':ICKI[t]?'haftada moral +7':'koçbaşı, mancınık ve top malzemesi üçte bir az';};
window.__at90={D:D,carp:carp,alet:alet,artis:artis,ne:ne,haftaDon:haftaDon};
if(typeof document==='undefined'||!document.body||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
{var _pi=panelIcerik;panelIcerik=function(k){var h=_pi.apply(this,arguments);try{if(k==='atolye'&&typeof h==='string'){var a=(S.atolyeler||[]).filter(function(x){return x.sehir===S.sehir;})[0];if(a){var b='<button class="chip" data-at90="deg"'+(S.aktif?' disabled':'')+'>'+(a.ordu?'⚖ Pazara çalışsın':'⚔ Orduma çalışsın')+'<small>'+(a.ordu?'yeniden para kazandırır':ne(a.tur)+' · haftada '+USTA+' akçe')+'</small></button>',i=h.indexOf('<button class="chip" data-a="atolyeSat"');
  if(i>=0)h=h.slice(0,i)+b+h.slice(i);if(a.ordu)h=h.replace(/<div class="tx">[\s\S]*?<\/div>/,'<div class="tx"><p>'+ATOLYE_TUR[a.tur].ad+' senin ordun için çalışıyor: '+ne(a.tur)+'.</p>'+(ZIRH[a.tur]?'<p>Donanmış askerin <b>'+Math.min(D().don,orduSay())+' / '+orduSay()+'</b>. Ordunun gücü %'+Math.round((carp()-1)*100)+' arttı.</p>':'')+'</div>');}}}catch(e){if(window.console)console.error('at90',e);}return h;};}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-at90]');if(!b||!S||b.disabled)return;ev.preventDefault();ev.stopImmediatePropagation();var a=(S.atolyeler||[]).filter(function(x){return x.sehir===S.sehir;})[0];if(!a)return;yap(function(){a.ordu=a.ordu?0:1;return a.ordu?'⚔ Ustalara haber verdin: bundan sonra '+cAd(a.sehir)+' atölyesi ordun için çalışacak, '+ne(a.tur)+'.':'⚖ Atölye yeniden pazara çalışıyor.';});},true);
})();
