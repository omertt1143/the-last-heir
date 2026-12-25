/* YOL ÜSTÜ YERLERİN SAHNESİ: kaçak sığınağı, harabe, oba, maden, çete, eşkıya ini, kervansaray, yoldaki olaylar ve kovalamaca.
   Yalnız görünüm: eski ekranın yazısını ve düğmelerini (bütün data-* nitelikleriyle) okuyup oyun_38'deki sahne düzenine dizer. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__ys39||!document.createElement('template').content)return;window.__ys39=1;
var kac=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var EM=/^\s*(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)\s*/u;
var kul=function(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
var kis=function(){try{return mevsim()==='kis';}catch(e){return false;}};
var ara=function(k){return 'kart/savas/arazi_'+k+'.jpg';};
/* f: [resim, soldan %, boy %, duruş 0-2 (cep) , yön] */
function kisi(f,i,n){var on=i===n-1,s='left:'+f[1]+'%;height:'+f[2]+'%;z-index:'+(on?4:2)+';animation-delay:'+(.08+i*.09).toFixed(2)+'s;--s:'+(f[4]||1);
  return f[0].indexOf('cep/')===0?'<span class="ys-k" style="'+s+';--p:'+((f[3]||0)*50)+'%;--u:url(kart/'+f[0]+'.webp)"></span>':'<img class="ys-k'+(f[0].indexOf('savas/')===0?' ord':'')+'" alt="" src="kart/'+f[0]+'.webp" style="'+s+'">';}
function sahne(o){return '<div class="hy-s ys'+(o.gece?' gece':'')+'" style="--f:url('+o.fon+')"><div class="hy-f"'+(o.yer?' style="background-position:50% '+o.yer+'%"':'')+'></div>'+(o.k||[]).map(function(f,i){return kisi(f,i,o.k.length);}).join('')+
  (o.soz?'<div class="hy-b">“'+kac(o.soz)+'”</div>':'')+(o.ad?'<div class="hy-ad"><b>'+kac(o.ad)+'</b>'+(o.alt?'<small>'+kac(o.alt)+'</small>':'')+'</div>':'')+'</div>';}
function cete(ad){var r='kabadayi';try{r=window.__dl30.kiyafet({ad:ad,tip:'reis'})||r;}catch(e){}return [['duel/bicakci_1',20,58],['duel/korsan_1',80,58,0,-1],['duel/'+r+'_1',50,86]];}
window.__ys39f={sahne:sahne,kul:kul,kac:kac};
/* iPhone'da 100vh görünen boydan büyüktür: resim uzayıp düğmeleri alt menünün altına itiyordu. Resim kalan yere göre kısalır, yetmezse düğmeler sıkışır. */
var olcu='';
function sigdir(){try{var w=document.querySelector('#app .win.hy38'),s=w&&w.querySelector('.hy-s');if(!s){olcu='';return;}
  var n=document.getElementById('nav'),nr=n&&n.offsetParent!==null||n&&getComputedStyle(n).display!=='none'?n.getBoundingClientRect():null,alt=nr&&nr.height?nr.top:innerHeight,key=innerHeight+'|'+Math.round(alt)+'|'+w.textContent.length;
  if(key===olcu&&s.style.height)return;olcu=key;w.classList.remove('sk39');s.style.height='';
  var tas=function(){return Math.ceil(w.getBoundingClientRect().bottom+(window.scrollY||0)+4-alt);},t=tas(),b=s.offsetHeight;
  if(t>0&&b-t<150){w.classList.add('sk39');t=tas();b=s.offsetHeight;}
  s.style.height=(t>0?Math.max(110,b-t):b)+'px';}catch(e){}}
try{var _rs=render;render=function(){var x=_rs.apply(this,arguments);sigdir();return x;};window.addEventListener('resize',sigdir);}catch(e){}
/* eski html → parçalar */
function coz(h){var t=document.createElement('template');t.innerHTML=h;var w=t.content.querySelector('.win');if(!w)return null;var B=[].slice.call(w.querySelectorAll('.chips button')),tx=w.querySelector('.tx p'),h3=w.querySelector('h3'),bil=w.querySelector('.in-bil');
  var son=[].slice.call(w.children).filter(function(e){return !e.matches('h3,.loc,.asahne,.sfscene,svg,.tx,.chips,.in-res,.in-bil,.in-not,.dlg,[class*="diy"],[class*="kon"]');}).map(function(e){return e.outerHTML;}).join('');
  var loc=w.querySelector('.loc,.in-res small');
  return {h3:h3?h3.innerHTML:'',tx:tx?tx.innerHTML:'',loc:loc?loc.textContent.trim():'',bil:bil?bil.outerHTML:'',son:son,B:B};}
function dugme(b,n,i){var sm=b.querySelector('small'),not=sm?sm.textContent.trim():'',y='';[].forEach.call(b.childNodes,function(c){if(c!==sm)y+=c.textContent;});y=y.trim();var m=y.match(EM),ik=m?m[1]:'▫';if(m)y=y.slice(m[0].length);
  var p=y.split(' · '),ad=p.shift(),ek=p.join(' · '),cik=b.classList.contains('exit'),at='';[].forEach.call(b.attributes,function(a){if(/^data-/.test(a.name))at+=' '+a.name+'="'+kac(a.value)+'"';});
  if(cik)return '<button class="cik"'+at+(b.disabled?' disabled':'')+'><i>'+ik+'</i><b>'+kac(ad)+'</b>'+(ek?'<small>'+kac(ek)+'</small>':'')+'</button>';
  return '<button'+at+(b.disabled?' disabled':'')+'><i>'+ik+'</i><b>'+kac(ad)+'</b>'+(ek?'<em>'+kac(ek)+'</em>':'')+(not?'<small>'+kac(not)+'</small>':'')+'</button>';}
function kur(P,o,baslik){var n=P.B.filter(function(b){return !b.classList.contains('exit');}).length;
  return '<div class="win hy38 ys39"><h3>'+(baslik||P.h3)+'</h3>'+sahne(o)+P.bil+(P.tx?'<p class="hy-o">'+P.tx+'</p>':'')+P.son+'<div class="hy-l kt'+Math.min(n,5)+'">'+P.B.map(dugme).join('')+'</div>'+(P.loc?'<span class="hy-y">'+(P.loc.indexOf('📍')<0?'📍 ':'')+kac(P.loc)+'</span>':'')+'</div>';}
/* ---- yerler ---- */
function yerSahne(Y,O){var bos=!!O.cevap||(S.yerGun&&S.yerGun[Y.id]!=null&&S.gun-S.yerGun[Y.id]<60),kr=kis();
  if(Y.tur==='kacak')return {fon:kr?ara('kar'):ara('orman'),ad:bos?'':'Kaçaklar',alt:O.n?O.n+' kişi, yorgun ve silahlı':'',k:bos?[]:[['cep/kocakari',18,56,1],['cep/koylu',82,58,1,-1],['cep/sarhos',34,64,0],['cep/hamal',57,82,0]]};
  if(Y.tur==='harabe')return {fon:'kart/arka/harabe.jpg',yer:30,k:[]};
  if(Y.tur==='maden')return {fon:ara('gecit'),ad:bos?'':'Ocak kâhyası',k:[['cep/hamal',20,60,1],['cep/hamal',80,60,2,-1]].concat(bos?[]:[['cep/bezirgan',50,82,2]])};
  if(Y.tur==='oba')return {fon:'kart/mekan/ordugah.jpg',ad:bos?'':'Oba beyi',k:[['cep/koylu',20,60,0],['cep/cingene',80,60,1,-1]].concat(bos?[]:[['cep/haci',50,82,2]])};
  if(Y.tur==='cete')return {fon:kr?ara('kar'):ara('tepe'),ad:bos?'':Y.ad.replace(/ çetesi$/,''),alt:/reis/i.test(Y.ad)?Y.sayi>30?'Kalabalık bir çete':'':'Çete reisi',k:bos?[]:cete(Y.ad.replace(/ çetesi$/,''))};
  return null;}
try{var _y=yerHTML;yerHTML=function(){var h=_y.apply(this,arguments);try{var O=S.yerOlay,Y=O&&YER[O.id];if(!Y||Y.tur==='koy')return h;var P=coz(h);if(!P||!P.B.length)return h;
  if(Y.tur==='kamp'){var bz=/class="win in195"/.test(h)&&P.bil,rs=/Reis: <b>([^<]*)/.exec(h),ad=rs?rs[1].replace(/&#39;/g,"'").replace(/&amp;/g,'&'):'';
    P.bil=P.bil.replace(/<span>👑[\s\S]*?<\/b><\/span>/,'');if(!P.tx)P.tx='Çeteler bu inden çıkıyor; durdukça şehrin güvenliği düşer.';
    return kur(P,{fon:kis()?ara('kar'):ara('orman'),ad:bz?ad:'',alt:'Eşkıya reisi',k:bz?cete(ad):[]},bz?'🏕 Eşkıya ini':'🏕 Boş in');}
  var o=yerSahne(Y,O);return o?kur(P,o):h;}catch(e){if(window.console)console.error('ys39',e);return h;}};}catch(e){}
try{var _m=molaHTML;molaHTML=function(){var h=_m.apply(this,arguments);try{var M=S.mola;if(!M)return h;var P=coz(h);if(!P||!P.B.length)return h;
  return kur(P,{fon:'kart/yer/han_'+kul(M.c)+'.jpg',k:[['cep/hamal',22,56,1],['cep/tuccar',76,64,1]]});}catch(e){return h;}};}catch(e){}
/* ---- yoldaki olaylar ---- */
var OL={kervan:{b:'🐪 Çamura saplanan kervan',ad:'Tüccar',alt:'Yolda kalmış',fon:'bataklik',k:[['cep/hamal',22,60,2],['cep/yabanci',80,60,0,-1],['cep/tuccar',50,82,0]]},
  yarali:{b:'🩹 Yaralı asker',ad:'Yaralı asker',alt:'Birliğinden ayrı düşmüş',fon:'ova',k:[['duel/yeniceri_7',50,84]]},
  koylu:{b:'🌾 Yol kenarında köylü',ad:'Köylü',alt:'Hasadını satıyor',fon:'',k:[['cep/hamal',76,60,1],['cep/koylu',46,82,0]]}};
try{var _e=encHTML;encHTML=function(){var h=_e.apply(this,arguments);try{var e=S.enc,o=e&&e.tip==='olay'&&OL[e.v];if(!o)return h;var P=coz(h);if(!P||!P.B.length)return h;
  var m=String(e.metin||''),q=/"([^"]+)"/.exec(m);P.tx=kac(m.replace(/\s*"[^"]*"\s*/g,' ').replace(/:\s*$/,'.').trim());P.son='';
  return kur(P,{fon:kis()?ara('kar'):o.fon?ara(o.fon):'kart/arka/koy.jpg',ad:o.ad,alt:o.alt,yer:o.fon||kis()?0:42,soz:q?q[1]:'',k:o.k},o.b);}catch(x){return h;}};}catch(e){}
/* ---- esir kararı: silahı düşmüş esirler, iki yanda muhafızların ---- */
try{var _es=esirHTML;esirHTML=function(){var h=_es.apply(this,arguments);try{var E=S.esirSecim;if(!E)return h;var P=coz(h);if(!P||!P.B.length)return h;
  var ad=String(E.kaynak||'Düşman'),ordu=/ordu|garnizon|surlar|öncü|kale/i.test(ad),r='kabadayi';var kd='';try{Object.keys(KUL_AD).forEach(function(q){if(ad.indexOf(KUL_AD[q])>=0)kd=q;});}catch(e){}try{r=window.__dl30.kiyafet({ad:ad,tip:ordu?'':'reis',kul:kd||undefined})||r;}catch(e){}
  if(/yumruk/.test(r))r='bicakci';var y=ordu?r:'bicakci',k=[['cep/muhafiz_keskin',9,74,0,-1],['cep/muhafiz_yorgun',92,76,0]];
  if(E.esir>=4)k.push(['duel/'+(ordu?r:'korsan')+'_7',72,58,0,-1]);if(E.esir>=2)k.push(['duel/'+y+'_7',30,60]);k.push(['duel/'+r+'_7',51,74]);
  P.tx=kac(ad)+' yenildi. '+E.esir+' kişi silahını bıraktı, kararını bekliyor.';P.son='';
  return kur(P,{fon:kis()?ara('kar'):'kart/mekan/sonuc_zafer.jpg',yer:90,ad:E.esir+' esir',alt:'Kaderleri senin elinde',k:k},'⛓ Esirler');}catch(x){return h;}};}catch(e){}
/* kararın resmi: sonuç penceresinin üstünde */
var KR={serbest:'af',idam:'oldur',fidye:'esir',yanina:'esir',isci:'esir',zindan:'esir'},karar=null;
document.addEventListener('click',function(ev){try{var b=ev.target.closest&&ev.target.closest('[data-a="esir"]');if(!b)return;karar=KR[b.dataset.k]||null;setTimeout(function(){kararResmi(0);},0);}catch(e){}},true);
function kararResmi(n){if(!karar)return;var o=document.querySelector('#sonkart .k')||document.querySelector('#app .ksfs .sfic');
  if(o){if(!o.querySelector('.ys-kr')){var i=document.createElement('img');i.className='ys-kr';i.alt='';i.src='kart/duel/karar_'+karar+'.jpg';o.insertBefore(i,o.firstChild);var q=o.querySelector('.ik');if(q)q.remove();}karar=null;return;}
  if(n<20)setTimeout(function(){kararResmi(n+1);},50);else karar=null;}
function resimEkle(){
  /* sen esir düşünce: bağlı eller */
  document.querySelectorAll('.es207').forEach(function(w){var t=w.querySelector('h3');if(!t||!/Esirsin/.test(t.textContent)||w.querySelector('.ys-kr'))return;var j=document.createElement('img');j.className='ys-kr';j.alt='';j.src='kart/duel/karar_esir.jpg';t.after(j);});}
/* ---- kovalamaca: üstüne süren atlılar ---- */
function kov(){var o=document.getElementById('kv218'),K=S&&S.kov218;if(!o||!K||o.querySelector('.ys'))return;var h3=o.querySelector('h3');if(!h3)return;
  var a=0,i;for(i=0;i<K.ad.length;i++)a+=K.ad.charCodeAt(i);var b=Math.floor((S.asker&&S.asker.sayi)||0);
  h3.insertAdjacentHTML('afterend',sahne({fon:kis()?ara('kar'):ara(['ova','tepe','gecit'][a%3]),ad:K.ad,alt:K.sayi+' kişi · senin ordun '+b,k:[['savas/dusman_suvari'+['','2','3'][a%3],50,78]]}));o.classList.add('ys');}
var _r=render;render=function(){var r=_r.apply(this,arguments);try{kov();resimEkle();}catch(e){}return r;};
var st=document.createElement('style');
st.textContent='.hy38.sk39 .hy-o{margin-top:4px;margin-bottom:4px;line-height:1.3}.hy38.sk39 .hy-l{gap:5px}.hy38.sk39 .hy-l button{min-height:0;padding:5px 6px}.hy38.sk39 .hy-l i{font-size:18px}.hy38.sk39 .hy-l small{-webkit-line-clamp:2;line-height:1.2}.hy-s.ys{height:clamp(180px,calc(100vh - 500px),360px)}.hy-s .ys-k{position:absolute;bottom:3%;transform:translateX(-50%) scaleX(var(--s));max-width:none;animation:hya .5s ease-out backwards;filter:drop-shadow(0 6px 6px rgba(0,0,0,.55))}'+
'.hy-s span.ys-k{aspect-ratio:360/470;background:var(--u) var(--p) 100%/300% 100% no-repeat}.hy-s img.ys-k{width:auto}.hy-s img.ord{bottom:14%;height:auto!important;width:86%}'+
'.ys39 .hy-o{-webkit-line-clamp:4;font-size:14px;color:var(--fg)}.ys39 .in-bil{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;margin:8px 8px 0;font-size:14px}'+
'.ys39 .hy-l.kt1 button,.ys39 .hy-l .cik{grid-column:1/-1}.ys39 .hy-l.kt2 button:not(.cik),.ys39 .hy-l.kt4 button:not(.cik){grid-column:span 3}.ys39 .hy-l.kt5 button:nth-child(-n+2){grid-column:span 3}.ys-kr{display:block;width:100%;max-width:420px;margin:0 auto 10px;border-radius:12px;border:1px solid var(--accent);aspect-ratio:16/9;object-fit:cover}.ys39 .hy-l .cik{flex-direction:row;gap:8px;min-height:46px;border-style:dashed}.ys39 .hy-l .cik i{font-size:18px}'+
'.ys39 .hy-l em{font-style:normal;font-size:13px;color:var(--accent)}.ys39 .hy-l small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'+
'#kv218.ys .k{padding:0 0 14px;overflow:hidden;background:var(--card);border-color:var(--accent);color:var(--fg)}#kv218.ys h3{padding:12px 10px 8px;margin:0}#kv218.ys p{padding:0 14px;margin:10px 0}#kv218.ys .b{padding:0 12px}#kv218 .hy-s.ys{height:210px}';
document.head.appendChild(st);
})();
