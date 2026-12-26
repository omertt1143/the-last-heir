/* OLAY PENCERELERİNİN RESMİ (Ömer, 26 Aralık: "Yoldaşın bir şey istiyor" gibi pencereler düz yazıydı).
   Yalnız görünüm, kural içermez. Pencereyi çizen modül kartına data-g94="iş:ayrıntı:kişi" yazar; burası üstüne sahneyi, yanına kişinin yüzünü koyar.
   Yeni pencere: kimliği ID'ye, sahnesi SH'ye eklenir. Sahne: [resim, dikeyde nereden kesileceği %]. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||window.__pn94)return;
var ID=['bl207','bl208','sr210','sy220','cg222','nr225','kr226','vs227','ki237','mo239','np169k'];
var kul=function(){try{return SEHIR_KULTUR(S.sehir);}catch(e){return 'osm';}},dogu=function(k){return /^(osm|saf|kir)$/.test(k||kul());};
var saray=function(k){return dogu(k)?['mekan/divan.jpg',45]:['mekan/salon_bati.jpg',45];},carsi=function(){return dogu()?['mekan/pazar2.jpg',60]:['arka/s_pazar_bati.jpg',42];};
var dugun=function(){var k=kul();return [k==='osm'?'sahne_dugun_osm.jpg':dogu(k)?'sahne_dugun_dogu.jpg':'sahne_dugun.jpg',60];};
var SH={
 yoldas:{ucret:['mekan/cadir.jpg',45],ayril:['arka/s_bozkir_yol.jpg',50],evlen:dugun,timar:['savas/arazi_koy.jpg',35]},
 baris:['arka/s_elci_salonu.jpg',38],ilan:['savas/arazi_kusatma2.jpg',40],fidye:['mekan/yakala.jpg',50],
 devriye:['arka/s_gozcu_kulesi.jpg',42],
 sir:{han:['mekan/han.jpg',50],demirci:['mekan/demirhane.jpg',50],arka:['mekan/casus.jpg',55],lord:saray,m_ibadet:function(){return dogu()?['mekan/cami.jpg',50]:['mekan/kilise.jpg',50];},kapi:['mekan/sehir_kapisi.jpg',50],banka:['mekan/sarraf.jpg',50],pazar:carsi,tuccar:carsi},
 sancak:function(a){return saray(a);},iltica:['mekan/kutuphane.jpg',60],gecit:['savas/arazi_kar.jpg',40],
 narh:carsi,isyan:['ikon/isyan.webp',55],stok:['cep/oda_kiler.jpg',50],
 emir:function(a){return saray(a);},kusatma:['savas/arazi_kusatma2.jpg',40],kavga:['arka/s_kamp_gece.jpg',62],meydan:['cep/cukur.jpg',50],
 cete:['savas/arazi_tepe.jpg',45],in:['arka/s_kamp_gece.jpg',62],kervan:['savas/arazi_ova.jpg',45],ordu:['mekan/ordugah.jpg',55]
};
function sahne(t,a){var x=SH[t];if(x&&!Array.isArray(x)&&typeof x==='object')x=x[a]||x[Object.keys(x)[0]];return typeof x==='function'?x(a):x;}
function yoldasYuz(ad){var y=(S.yoldas||[]).find(function(z){return z.ad===ad;}),K=(window.__yl73&&window.__yl73.KIM||{})[y&&y.uzm]||{};
 var kl='osm',kz=false;try{Object.keys(KUL_ISIM).forEach(function(k){var i=(KUL_ISIM[k].y||[]).indexOf(ad);if(i>=0){kl=k;kz=i===1;}});}catch(e){}
 return portre(Object.assign({tip:kz?'kiz':K.tip&&K.tip!=='kiz'?K.tip:'delikanli',kul:kl,yas:K.yas,seed:'yl'+ad,ruh:'notr'},y&&y.p||{}));}
function lordYuz(c){return portre({tip:'lord',kul:kulC(c),seed:c+'lord',ruh:'notr'});}
function kulC(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}}
/* krallığın başındaki kişi: hükümdarının oturduğu şehir, yoksa en büyük şehri */
function kral(k){var L=Object.keys(CITIES).filter(function(c){try{return sahipOf(c)===k;}catch(e){return false;}});if(!L.length)return '';
 L.sort(function(a,b){return ((CITY_EK[b]||{}).b||1)-((CITY_EK[a]||{}).b||1);});var h=L.find(function(c){try{return HUKUMDAR(c);}catch(e){return false;}});return lordYuz(h||L[0]);}
function yuzler(t,a,k){if(!k||typeof portre!=='function')return [];
 if(t==='yoldas'||t==='kavga')return k.split('|').map(yoldasYuz);
 if(t==='baris'||t==='ilan')return [kral(k)];
 if(t==='fidye')return [portre({tip:'lord',kul:a,seed:'fd'+k,ruh:'notr'})];
 if(CITIES[k])return [lordYuz(k)];return [];}
var css=document.createElement('style');css.textContent=
'.g94{position:relative;height:var(--g94,158px);margin:-1px -1px 10px;border-radius:13px 13px 0 0;background-size:cover;background-repeat:no-repeat;border-bottom:1px solid rgba(201,162,39,.55)}'+
'.g94::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,3,0) 55%,rgba(10,6,3,.55))}'+
'.g94 .yz{position:absolute;z-index:1;bottom:-12px;left:50%;transform:translateX(-50%);display:flex;gap:14px}'+
'.g94 .yz>span{width:88px;height:103px;border-radius:10px;overflow:hidden;border:2px solid #c9a227;background:#1a110a;box-shadow:0 4px 14px rgba(0,0,0,.65)}.g94 .yz svg,.g94 .yz img,.g94 .yz canvas{display:block;width:100%!important;height:100%!important;margin:0!important;border:0!important;border-radius:0!important}'+
'.g94.yv{margin-bottom:20px}.g94 .kv{position:absolute;z-index:1;left:50%;bottom:4px;transform:translateX(-50%);width:150px;height:100px;background:url(kart/harita/kervan.webp) 0 100%/900% auto no-repeat}'+
ID.map(function(i){return '#'+i+' .r94';}).join(',')+'{padding-top:0!important;padding-left:0!important;padding-right:0!important;overflow:hidden}'+
'.r94>*:not(.g94){margin-left:14px!important;margin-right:14px!important}.r94>button{width:calc(100% - 28px)!important}'+
ID.map(function(i){return '#'+i+' .b button small,#'+i+'>.k>button small';}).join(',')+'{font-size:13px!important}';
css.textContent+='body.sm36v #tk238{bottom:calc(env(safe-area-inset-bottom,0px) + 218px)}#topbar #tbinfo{padding-left:6px;letter-spacing:.2px}';/* haber balonu şehir menüsünün düğmelerini örtmesin */
document.head.appendChild(css);
function giydir(o){var k=o.querySelector('[data-g94]');if(!k||k.querySelector('.g94')||typeof S==='undefined'||!S)return;
 try{var p=k.dataset.g94.split(':'),s=sahne(p[0],p[1]);if(!s)return;var y=[];try{y=yuzler(p[0],p[1],p.slice(2).join(':')).filter(Boolean);}catch(e){}
  var d=document.createElement('div');d.className='g94'+(y.length?' yv':'');d.style.background='url(kart/'+s[0]+') 50% '+s[1]+'%/cover no-repeat';
  d.innerHTML=y.length?'<div class="yz">'+y.map(function(h){return '<span>'+h+'</span>';}).join('')+'</div>':p[0]==='kervan'?'<i class="kv"></i>':'';
  k.classList.add('r94');k.insertBefore(d,k.firstChild);
  /* ekrana sığmıyorsa önce resim kısalır, yazı ve düğme değil */
  var tas=k.offsetHeight-(innerHeight-24),h=158-tas;if(tas>0){if(h<64){d.remove();k.classList.remove('r94');}else{d.style.setProperty('--g94',h+'px');if(h<116&&y.length)d.style.setProperty('--g94',Math.max(h,64)+'px');}}
 }catch(e){if(window.console)console.error('pn94',e);}}
var BK=new WeakSet();
function bak(){ID.forEach(function(i){var o=document.getElementById(i);if(!o)return;if(!BK.has(o)){BK.add(o);new MutationObserver(function(){giydir(o);}).observe(o,{childList:true});}giydir(o);});}
new MutationObserver(bak).observe(document.body,{childList:true});bak();
/* yer resmi (arena, han…) her çizimde yeniden kurulunca iPhone onu bir an boş gösteriyordu: arkada aynı boyda bir eşi durur, resim bellekten atılmaz */
var TUT=null,tutU='';
function tut(){var e=document.querySelector('#app .win .asahne img, #app .win .asahne'),u='',b;if(!e||S.mod!=='sehir'||!S.panel){if(TUT){TUT.remove();TUT=null;tutU='';}return;}
 if(e.tagName==='IMG')u=e.src;else{b=/url\(["']?([^"')]+)/.exec(e.getAttribute('style')||'');u=b?b[1]:'';}
 if(!u||u===tutU)return;tutU=u;b=e.getBoundingClientRect();if(TUT)TUT.remove();TUT=e.tagName==='IMG'?document.createElement('img'):document.createElement('div');
 TUT.setAttribute('aria-hidden','true');TUT.style.cssText='position:fixed;z-index:-1;pointer-events:none;left:0;top:'+Math.round(b.top)+'px;width:'+b.width+'px;height:'+b.height+'px;object-fit:cover;'+(e.tagName==='IMG'?'':'background:url('+u+') center/cover');if(e.tagName==='IMG')TUT.src=u;document.body.appendChild(TUT);}
if(typeof render==='function'){var _r=render;render=function(){var r=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun')tut();}catch(e){}return r;};}
window.__pn94={SH:SH,ID:ID,sahne:sahne};
})();
