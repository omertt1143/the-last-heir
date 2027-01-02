/* YOL KESEN HAYDUT EKRANI: sahne (yer, mevsim, gece), önde reis, arkasında çetesi, güç karşılaştırması ve büyük seçim düğmeleri.
   Yalnız görünüm: seçenekler eski encHTML'den okunur, düğmeler aynı encSec eylemlerini çalıştırır. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__hy38)return;window.__hy38=1;
var kac=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
function karma(s){var h=0;s=String(s);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
var KISA={savas:['⚔️','Savaş'],reis:['🗡️','Reisi düelloya çağır'],konus:['🗣️','Konuş'],ode:['💰','Harçlık ver'],at203kac:['🐎','Kaç'],kac:['🏃','Geri çekil']};
function alt(k,e,ad,not){var y=(ad+' '+not).replace(/<[^>]*>/g,'');
  if(k==='savas')return Math.floor(S.asker.sayi)+' askerinle meydan savaşı';
  if(k==='reis'&&window.__dn101&&!window.__dn101.kabul(e.sayi))return S.asker.sayi>0?'senden kalabalık, kabul etmez: savaş çıkar':e.sayi+' kişiye karşı teksin';if(k==='reis'){var d=/(\d+) darbe/.exec(y);return (d?d[1]+' darbede bitir':'teke tek')+', çete dağılsın';}
  if(k==='konus')return 'söz ustalığı · hitabet '+Math.round(S.beceri.hitabet||0);
  if(k==='ode'){var h=/([\d.]+) akçe/.exec(y);return (h?h[1]+' akçe, ':'')+'yol açılır';}
  if(k==='at203kac'){var p=/%(\d+)/.exec(y);return p?'kurtulma şansı %'+p[1]:'atına güven';}
  if(k==='kac')return 'hazır değilsen dön';
  return not;}
function yer(e){var kul='osm';try{kul=SEHIR_KULTUR(S.aktif.to);}catch(x){}var h=karma(e.ad+S.aktif.from+S.aktif.to),kis=false;try{kis=mevsim()==='kis';}catch(x){}
  var fon=S.aktif.deniz?'kart/savas/arazi_nehir.jpg':kis&&kul!=='saf'?'kart/arka/kar.jpg':kul==='saf'&&h%2?'kart/arka/col.jpg':['kart/arka/orman.jpg','kart/savas/arazi_orman.jpg','kart/arka/harabe.jpg','kart/arka/orman.jpg'][h%4];
  var reis=S.aktif.deniz?'korsan':({saf:'bedevi',kir:'bedevi',alm:'eskrim',fra:'eskrim',ita:'bicakci',ven:'bicakci'})[kul]||'kabadayi';
  try{reis=window.__dl30.kiyafet({ad:e.ad,tip:'reis'})||reis;}catch(x){}   /* düellodaki kılığıyla aynı */
  return {fon:fon,reis:reis,h:h};}
function sahne(e){var Y=yer(e),n=e.sayi<=8?3:e.sayi<=16?4:e.sayi<=30?5:6,T=['bicakci','kabadayi','korsan','bedevi'].filter(function(x){return x!==Y.reis;}),D=['_1','_5','_6','_1'],s='';
  for(var i=0;i<n;i++){var sol=i%2===0,sira=Math.floor(i/2),x=sol?22-sira*11:78+sira*11,b=[62,54,46][sira];
    s+='<img class="hy-a" alt="" src="kart/duel/'+T[(Y.h+i)%T.length]+D[(Y.h+i)%4]+'.webp" style="left:'+x+'%;height:'+b+'%;z-index:'+(3-sira)+';--s:'+(sol?1:-1)+';animation-delay:'+(.15+i*.09).toFixed(2)+'s">';}
  var q=/"([^"]+)"/.exec(String(e.metin||'')),oz=String(e.metin||'').replace(/\s*"[^"]*"\s*/g,' ').trim();
  return '<div class="hy-s'+(e.gece?' gece':'')+'" style="--f:url('+Y.fon+')"><div class="hy-f"></div>'+s+'<img class="hy-r" alt="" src="kart/duel/'+Y.reis+'_1.webp">'+(e.gece?'<i class="hy-m a"></i><i class="hy-m b"></i>':'')+
    (q?'<div class="hy-b">“'+kac(q[1])+'”</div>':'')+'<div class="hy-ad"><b>'+kac(e.ad||'Haydut')+'</b><small>'+(S.aktif.deniz?'Korsan reisi':e.intikam?'Çete reisi':'Haydut reisi')+'</small></div></div><p class="hy-o">'+kac(oz)+'</p>';}
function guc(e){var b=Math.floor((S.asker&&S.asker.sayi)||0),d=e.sayi||1;if(!b)return '<div class="hy-g"><span>Yalnızsın</span><div class="hy-c"><i style="width:6%"></i></div><span>'+d+' haydut</span></div>';
  var o=b/(b+d);return '<div class="hy-g"><span>Ordun <b>'+b+'</b></span><div class="hy-c"><i style="width:'+Math.round(o*100)+'%"></i></div><span><b>'+d+'</b> haydut</span></div>';}
var _e=encHTML;encHTML=function(){var h=_e.apply(this,arguments);try{var e=S.enc;if(!e||e.tip!=='haydut'||!S.aktif)return h;
  var L=[],m,re=/<button class="chip" data-a="encSec" data-k="([^"]+)"([^>]*)>([\s\S]*?)<small>([\s\S]*?)<\/small>/g;while((m=re.exec(h)))L.push({k:m[1],x:m[2],ad:m[3],not:m[4]});if(!L.length)return h;
  var sira=['savas','reis','konus','ode','at203kac','kac'];L.sort(function(a,b){return sira.indexOf(a.k)-sira.indexOf(b.k);});
  var yol='';try{yol=CITIES[S.aktif.from].ad+' – '+(S.aktif.yer&&YER[S.aktif.yer]?YER[S.aktif.yer].ad:CITIES[S.aktif.to].ad)+' yolu';}catch(x){}
  return '<div class="win hy38"><h3>'+(e.gece?'🌙 Gece pususu':e.kamp?'🏕 Kamp önünde':'❖ Yolun kesildi')+'</h3>'+sahne(e)+guc(e)+'<div class="hy-l n'+L.length+'">'+L.map(function(b,i){var K=KISA[b.k]||['▫',b.ad];if(b.k==='reis'&&!(S.asker.sayi>0)&&window.__dn101&&!window.__dn101.kabul(e.sayi))K=['⚔️','Saflarına dal'];
    return '<button data-a="encSec" data-k="'+b.k+'"'+b.x+(i<2&&L.length===5?' class="ust"':'')+'><i>'+K[0]+'</i><b>'+K[1]+'</b><small>'+alt(b.k,e,b.ad,b.not)+'</small></button>';}).join('')+'</div><span class="hy-y">📍 '+kac(yol)+'</span></div>';
}catch(x){if(window.console)console.error('hy38',x);return h;}};
var st=document.createElement('style');
st.textContent='#app .win.hy38{padding-bottom:10px}.hy-s{position:relative;height:clamp(200px,calc(100vh - 480px),380px);overflow:hidden;background:#111;isolation:isolate}'+
'.hy-f{position:absolute;inset:-4%;background:var(--f) center 72%/cover;animation:hyf 14s ease-in-out infinite alternate}.hy-s::after{content:"";position:absolute;inset:0;z-index:5;background:linear-gradient(180deg,rgba(0,0,0,.28),transparent 32%,transparent 62%,rgba(0,0,0,.72));pointer-events:none}'+
'.hy-s.gece::before{content:"";position:absolute;inset:0;z-index:4;background:radial-gradient(circle at 50% 62%,rgba(255,150,50,.16),rgba(6,12,38,.62) 62%);pointer-events:none}'+
'.hy-s img{position:absolute;bottom:3%;width:auto;max-width:none;filter:drop-shadow(0 6px 6px rgba(0,0,0,.6))}'+
'.hy-a{transform:translateX(-50%) scaleX(var(--s));filter:brightness(.62) drop-shadow(0 4px 5px rgba(0,0,0,.6))!important;animation:hya .5s ease-out backwards}'+
'.hy-r{left:50%;height:88%;z-index:4;transform:translateX(-50%);animation:hyr .55s cubic-bezier(.2,.9,.3,1.15) backwards}.hy-s.gece .hy-r{z-index:5}'+
'.hy-m{position:absolute;bottom:34%;width:90px;height:90px;border-radius:50%;z-index:6;background:radial-gradient(circle,rgba(255,196,96,.85),rgba(255,120,30,.3) 40%,transparent 70%);animation:hym .9s ease-in-out infinite alternate;pointer-events:none}.hy-m.a{left:-4%}.hy-m.b{right:-4%;animation-delay:.4s}'+
'.hy-b{position:absolute;left:10px;right:10px;top:8px;z-index:7;margin:0 auto;width:fit-content;max-width:340px;background:#f4e9cf;color:#2a1a0c;border-radius:12px;padding:7px 12px;font-size:14px;line-height:1.3;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.45)}'+
'.hy-ad{position:absolute;left:0;right:0;bottom:6px;z-index:7;text-align:center;color:#fff;text-shadow:0 2px 5px #000}.hy-ad b{display:block;font-size:19px;line-height:1.15}.hy-ad small{font-size:12px;opacity:.9}'+
'.hy-o{margin:8px 12px 4px;font-size:13px;line-height:1.35;color:var(--muted);text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'.hy-g{display:flex;align-items:center;gap:8px;margin:4px 12px 8px;font-size:13px}.hy-g span{white-space:nowrap}.hy-g b{font-size:16px;color:var(--accent)}.hy-c{flex:1;height:9px;border-radius:9px;background:#a3271c;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}.hy-c i{display:block;height:100%;background:#3f9a56;border-right:2px solid #fff}'+
'.hy-l{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;padding:0 10px}.hy-l button{grid-column:span 2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0;min-height:80px;padding:7px 4px;border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.05);color:var(--fg);font:inherit;line-height:1.2;text-align:center}'+
'.hy-l button.ust,.hy-l.n4 button,.hy-l.n2 button{grid-column:span 3}.hy-l button.ust{border-color:var(--accent);background:rgba(255,255,255,.09)}.hy-l button:active{transform:scale(.97)}.hy-l button:disabled{opacity:.45}.hy-l i{font-style:normal;font-size:23px;line-height:1.15}.hy-l b{font-size:14px}.hy-l small{font-size:12px;color:var(--muted)}'+
'.hy-y{display:block;text-align:center;font-size:12px;color:var(--muted);margin-top:7px}'+
'@keyframes hyf{to{transform:scale(1.05)}}@keyframes hya{from{opacity:0;margin-bottom:-14px}}@keyframes hyr{from{opacity:0;transform:translateX(-50%) scale(.82)}}@keyframes hym{to{opacity:.7;transform:scale(1.12)}}'+
'body.lowfx .hy-s *{animation:none!important}@media (prefers-reduced-motion:reduce){.hy-s *{animation:none!important}}';
document.head.appendChild(st);
/* yol kesme ve savaş resimleri oyun açılınca sırayla indirilir; yoksa ilk karşılaşmada arka plan bir iki saniye karanlık kalıyordu */
try{var ONY=['kart/arka/orman.jpg','kart/savas/arazi_orman.jpg','kart/arka/harabe.jpg','kart/arka/kar.jpg','kart/arka/col.jpg','kart/duel/kabadayi_1.webp','kart/duel/bedevi_1.webp','kart/duel/eskrim_1.webp','kart/duel/bicakci_1.webp'].concat(['ova','orman','kopru','gecit','tepe','kar','col'].map(function(x){return 'kart/savas/hrt_'+x+'.webp';})),onT=0,onR=render;
render=function(){var r=onR.apply(this,arguments);if(!onT&&typeof Image!=='undefined'&&S&&S.ekran==='oyun'&&S.mod==='dunya'&&window.__glHarita){onT=1;setTimeout(function sira(){var u=ONY.shift();if(!u)return;var i=new Image();i.onload=i.onerror=function(){setTimeout(sira,60);};i.src=u;},2500);}return r;};}catch(e){}
})();
