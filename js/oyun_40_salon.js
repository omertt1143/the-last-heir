/* ŞEHİR İÇİ SAHNELER: lordun salonu ve huzuru, handaki iş verenler, sarraf. Yalnız görünüm.
   Portreli konuşma kutusu (.diyalog) odanın içindeki sahneye dönüşür; düğmeler ve nitelikleri değişmez. */
(function(){
'use strict';
var Y=typeof window!=='undefined'&&window.__ys39f;if(!Y||window.__sl40)return;window.__sl40=1;
var kac=Y.kac,BATI={ven:1,ita:1,alm:1,fra:1,leh:1,mos:1};
var sablon=function(h){var t=document.createElement('template');t.innerHTML=h;return t;};
var salon=function(k){return BATI[k]?'kart/mekan/salon_bati.jpg':'kart/mekan/divan.jpg';};
var muhafiz=function(k){return BATI[k]?[['duel/landsk_1',12,66],['duel/landsk_1',88,66,0,-1]]:[['cep/muhafiz_keskin',12,68,0,-1],['cep/muhafiz_yorgun',89,68,0]];};
/* portre: odanın ortasında çerçeve içinde */
function portreSahne(d,fon,k,yer){var p=d.querySelector('.dport'),b=d.querySelector('.balon'),a=d.querySelector('.levha,.dad'),cr;if(!p)return null;cr=p.querySelector('.cerceve');var ad='',alt='';
  if(a){var sm=a.querySelector('small');alt=sm?sm.textContent.trim():'';if(sm)sm.remove();ad=(a.textContent||'').trim();a.remove();}
  var soz=!!(b&&b.textContent.trim());var h=Y.sahne({fon:fon,k:soz?k.slice(1):k,yer:yer}),t=sablon(h),s=t.content.firstChild;s.classList.add('sl');if(soz)s.classList.add('soz');
  s.insertAdjacentHTML('beforeend','<div class="sl-p">'+(cr||p).innerHTML+'</div>'+(soz?'<div class="hy-b sl-b">'+b.innerHTML+'</div>':'')+(ad?'<div class="hy-ad"><b>'+kac(ad)+'</b>'+(alt?'<small>'+kac(alt)+'</small>':'')+'</div>':''));return s;}
function temizle(w){[].forEach.call(w.querySelectorAll('.asahne,.sahne'),function(e){e.remove();});}
function basa(w,s){var h=w.querySelector('h3');if(h)h.after(s);else w.prepend(s);}
/* ---- lordun salonu ---- */
function lord(h){var c=S.sehir,k=Y.kul(c),t=sablon(h),w=t.content.querySelector('.win');if(!w)return h;var d=w.querySelector('.diyalog'),hanim=!!UI.yasak,s=null;
  if(d)s=portreSahne(d,hanim&&!BATI[k]?'kart/mekan/harem.jpg':salon(k),hanim?[]:muhafiz(k),hanim?40:0);
  else if(w.querySelector('.m285g')){var E={};try{E=CITY_EK[c];}catch(e){}var o=document.createElement('div');o.innerHTML='<div class="dport">'+portre({tip:'lord',kul:k,seed:c+'lord',ruh:'notr'})+'<div class="dad">'+kac(E.lord||'')+'<small>'+kac(E.unvan||'')+'</small></div></div>';s=portreSahne(o,salon(k),muhafiz(k),0);}
  if(!s)return h;if(d)d.remove();temizle(w);w.classList.add('sl40');basa(w,s);return t.innerHTML;}
/* ---- handaki iş verenler ---- */
var TUR={mal:'📦 Mal getir',mektup:'✉️ Mektup götür',haydut:'🗡️ Çeteyi dağıt',kale:'🏰 Kaleyi al'};
function isYazi(g){var n=nere(g);return n?(TUR[g.tur]||'📜 İş')+' · '+n:'📜 '+String(g.metin||'İş').replace(/<[^>]*>/g,'');}
function yuz(g){var k=Y.kul(g.sehir||S.sehir),E={};try{E=CITY_EK[g.sehir||S.sehir];}catch(e){}
  return portre(E.lord&&String(g.veren).indexOf(E.lord)>=0?{tip:'lord',kul:k,seed:(g.sehir||S.sehir)+'lord',ruh:'notr'}:{tip:'tuccar',kul:k,seed:'is'+g.veren,ruh:'notr'});}
function nere(g){try{if(g.tur==='mal')return g.n+' '+MALLAR[g.g].br+' '+MALLAR[g.g].ad.toLocaleLowerCase('tr');if(g.tur==='mektup')return CITIES[g.hedef].ad;if(g.tur==='haydut')return CITIES[g.yol[0]].ad+' – '+CITIES[g.yol[1]].ad+' yolu';if(g.tur==='kale')return g.kale;}catch(e){}return '';}
function han(h){if(h.indexOf('data-t="i154"')<0)return h;var t=sablon(h),w=t.content.querySelector('.win');if(!w||!w.querySelector('.hanbas'))return h;var L=isListesi(S.sehir),k=Y.kul(S.sehir);
  var bl=w.querySelector('.hanbas'),B=[].slice.call(w.querySelectorAll('button.chip[data-t="i154"][data-k="ac"]')),kt=w.querySelector('.i154k');
  if(kt){var g=L.filter(function(x){return x.id===UI.isSec;})[0];if(g){kt.classList.add('iv-k');var p=kt.querySelector('p');if(p){p.innerHTML='<span class="iv-y">'+yuz(g)+'</span><span><b>'+kac(g.veren)+'</b><em>'+(TUR[g.tur]||'📜 İş')+'</em></span>';p.className='iv-b';}}}
  if(B.length){var kap=document.createElement('div');kap.className='iv-g';B.forEach(function(b){var g=L.filter(function(x){return x.id===b.dataset.n;})[0];if(!g)return;b.className='iv';
      b.innerHTML='<span class="iv-y">'+yuz(g)+'</span><span class="iv-t"><b>'+kac(g.veren)+'</b><small>'+kac(isYazi(g))+'</small><em>💰 '+g.odul+' akçe · ⏳ '+g.sure+' gün</em></span>';kap.appendChild(b);});
    bl.after(kap);[].forEach.call(w.querySelectorAll('.chips'),function(e){if(!e.children.length)e.remove();});}
  if(!kt){temizle(w);w.classList.add('sl40');basa(w,sablon(Y.sahne({fon:BATI[k]?'kart/mekan/meyhane.jpg':'kart/mekan/meyhane2.jpg',yer:40,k:[['cep/hamal',16,64,1],['cep/yabanci',84,66,0,-1],['cep/sarhos',34,62,1],['cep/tuccar',58,78,0]]})).content.firstChild);var q=w.querySelector('.hy-s');if(q)q.classList.add('sl','kisa');}
  return t.innerHTML;}
/* ---- sarraf ---- */
function banka(h){var k=Y.kul(S.sehir),t=sablon(h),w=t.content.querySelector('.win');if(!w)return h;temizle(w);w.classList.add('sl40');
  var yab=!!BATI[k],bn=S.banka&&S.banka[S.sehir];
  basa(w,sablon(Y.sahne({fon:'kart/yer/sarraf_'+k+'.jpg',yer:60,ad:'Sarraf',alt:'Akçen bende emanettir',k:muhafiz(k).concat([[yab?'cep/floransali':'cep/bezirgan',50,84,2]])})).content.firstChild);var q=w.querySelector('.hy-s');if(q)q.classList.add('sl','kisa');return t.innerHTML;}
try{var _p=panelHTML;panelHTML=function(){var h=_p.apply(this,arguments);try{if(typeof h!=='string')return h;
  if(S.panel==='lord')return sahipOf(S.sehir)==='oyuncu'&&!UI.yasak?h:lord(h);
  if(S.panel==='han')return han(h);if(S.panel==='banka')return banka(h);}catch(e){if(window.console)console.error('sl40',e);}return h;};}catch(e){}
try{var _h=huzurWin;huzurWin=function(){var h=_h.apply(this,arguments);try{return lord(h);}catch(e){return h;}};}catch(e){}
var st=document.createElement('style');
st.textContent='.hy-s.sl{height:clamp(200px,calc(100vh - 480px),330px)}.hy-s.sl.kisa{height:clamp(150px,calc(100vh - 540px),260px)}'+
'.sl-p{position:absolute;left:50%;bottom:46px;height:calc(100% - 56px);aspect-ratio:1/1.12;transform:translateX(-50%);z-index:4;border:2px solid var(--accent);border-radius:46% 46% 12px 12px;overflow:hidden;background:#1a120a;box-shadow:0 8px 22px rgba(0,0,0,.65);animation:hyr .5s ease-out backwards}'+
'html body #app .win .sl-p>*{position:static!important;display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;object-fit:cover!important}'+
'html body #app .win .sl-p img,html body #app .win .iv-y img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:50% 12%!important;display:block}'+
'.hy-s.soz .sl-p{left:27%}.hy-s.soz .hy-ad{right:46%}.hy-s.soz .ys-k{filter:brightness(.7)!important}.hy-s .hy-b.sl-b{max-height:none}.hy-s.soz .hy-b.sl-b{left:51%;right:8px;top:50%;transform:translateY(-54%);margin:0;width:auto;max-width:none;max-height:88%;text-align:left}.hy-s.soz .sl-b::before{content:"";position:absolute;left:-8px;top:50%;margin-top:-8px;border:8px solid transparent;border-left:0;border-right-color:#f4e9cf}'+
'.sl-b p{margin:0!important;font-size:14px!important;line-height:1.3!important;color:inherit!important}'+
'.win.sl40 .m285g{grid-template-columns:repeat(3,1fr);gap:8px;margin:10px}.win.sl40 .m285g button{padding:10px 4px}'+
'.win.tek1 .hy-s.sl{height:190px}.win.tek1 .hy-s.sl.kisa{height:140px}.win.teky .hy-s.sl.kisa,.win.tekk .hy-s.sl.kisa{display:none}.win.teky .hy-s.sl{height:170px}'+
'.win.sl40 .hanbas,.win .hanbas:has(+.iv-g){margin:6px 14px 2px!important}.iv-g{display:grid;gap:7px;margin:4px 10px 8px}.iv{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:7px 10px;border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.05);color:var(--fg);font:inherit}.iv:active{transform:scale(.98)}.iv:disabled{opacity:.5}'+
'.iv-y{flex:none;display:block;width:50px;height:56px;border-radius:9px;overflow:hidden;border:1px solid var(--accent);background:#1a120a}html body #app .win .iv-y>*{display:block!important;width:100%!important;height:100%!important;margin:0!important;border:0!important;border-radius:0!important}'+
'.iv-t{display:flex;flex-direction:column;gap:1px;min-width:0}.iv-t b{font-size:15px}.iv-t small{font-size:13px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.iv-t em{font-style:normal;font-size:13px;color:var(--accent)}'+
'.iv-b{display:flex;align-items:center;gap:10px}.iv-b b{display:block;font-size:17px}.iv-b em{font-style:normal;font-size:14px;color:var(--accent)}';
document.head.appendChild(st);
})();
