/* PANAYIR ve GEZGİN KUMPANYA (Ömer, 27 Aralık: "yılda 2 kere panayır olsun, orada oynasınlar, en az kuşatılmış şehirlerin biri seçilsin"): window.__pan99, durum S.pan99
   {kus:{şehir: kaç kez kuşatıldı}, kg:{şehir: son sayıldığı gün}, iz: görülen kuşatmalar, sah: sahipOf farkının izi, p:{c şehir, b başlangıç, s bitiş, m mevsim, h duyuru adımı, i izlendi mi}, sv: son büyük cenk, ev: son düğün günü, es: eş sayısı, gor: son izlenen oyunun günü}.
   · Yılda iki kez, bahar ve güz ortasında GUN (12) gün sürer. Yeri ONCE (30) gün önce seçilir ve duyurulur: en az kuşatılmış şehirler arasından, oyuncuya en yakın 12'sinden biri. O sırada kuşatma altındaki şehir seçilmez; başlarken kuşatılırsa panayır başka şehre kayar.
   · Kuşatma sayımı oyundaki dört kaynaktan: oyuncunun kuşatması (S.kusatma), senin şehrine gelen (S.mulk[c].kusat), devletlerin seferi (S.sf194), vassalken gelen (S.vs227.ks); ayrıca başka yolla el değiştiren şehir. Aynı şehir 10 günde bir kez sayılır.
   · Kumpanya oyuncunun son izlediğinden beri olan en yeni işini oynar: cenk, yenilgi, düğün; yoksa "Bey Çarşıda". Sahne ayrı sayfadır (tiyatro/index.html, kaynağı kaynak/tiyatro/, üretimi python3 kaynak/tiyatro/kur.py).
   · Panayır süresince o şehrin pazarı onda bir ucuzdur; günde bir testi atışı (r_ok) oynanır; haritada şehrin üstünde çadır simgesi durur (oyun_29 rozSenk).
   Sınama kaynak/test/panayir99.py */
(function(){
'use strict';
if(typeof window==='undefined'||window.__pan99||typeof CITIES==='undefined')return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var GUN=12,ONCE=30,YER=12,BAS=[105,288];/* mevsim() ile aynı takvim: (gün+75)%365 */
var cAd=function(c){return (CITIES[c]||{}).ad||'';},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var esN=function(){try{return S.es?window.__a52.esler().length||1:0;}catch(e){return S.es?1:0;}};
function sahipler(){var o={};Object.keys(CITIES).forEach(function(c){try{o[c]=sahipOf(c);}catch(e){}});return o;}
function D(){var d=S.pan99;if(!d)d=S.pan99={kus:{},kg:{},iz:{},sah:sahipler(),p:null,sv:null,ev:-1,es:esN(),gor:-1,ad:S.ad};if(d.ad!==S.ad){d.ad=S.ad;d.sv=null;d.ev=-1;d.es=esN();}return d;}
/* ---- kuşatma sayımı ---- */
function kusatmalar(){var L=[],K=S.kusatma,v=S.vs227&&S.vs227.ks;if(K&&K.sehir&&!K.bitti)L.push(K.sehir);Object.keys(S.mulk||{}).forEach(function(c){if(S.mulk[c]&&S.mulk[c].kusat)L.push(c);});if(v&&v.c)L.push(v.c);
 ((S.sf194||{}).L||[]).forEach(function(s){if(s.durum==='yuruyor'&&S.gun>=s.var-3)L.push(s.hedef);});return L;}
function say(c){var d=D();if(!CITIES[c]||S.gun-(d.kg[c]==null?-99:d.kg[c])<10)return;d.kus[c]=(d.kus[c]||0)+1;d.kg[c]=S.gun;}
function izle(){var d=D(),y={};kusatmalar().forEach(function(c){y[c]=1;if(!d.iz[c])say(c);});d.iz=y;
 var s=sahipler();Object.keys(s).forEach(function(c){if(d.sah[c]!==s[c]){if(d.sah[c]!==undefined&&!(S.gun-(d.kg[c]==null?-99:d.kg[c])<40))say(c);d.sah[c]=s[c];}});
 var n=esN();if(n>d.es)d.ev=S.gun;d.es=n;}
/* ---- yer ve zaman ---- */
function uzak(c){if(c===S.sehir)return 0;try{return yolBilgi(c).g;}catch(e){return 99;}}
function yerSec(yok){var d=D(),k={};kusatmalar().forEach(function(c){k[c]=1;});if(yok)k[yok]=1;var L=Object.keys(CITIES).filter(function(c){return !k[c];}),en=Math.min.apply(null,L.map(function(c){return d.kus[c]||0;}));
 L=L.filter(function(c){return (d.kus[c]||0)===en;}).map(function(c){return [uzak(c),c];}).sort(function(a,b){return a[0]-b[0]||(a[1]<b[1]?-1:1);}).slice(0,YER);return L[Math.floor(Math.random()*L.length)][1];}
function sonraki(){for(var g=S.gun;g<S.gun+400;g++){var i=BAS.indexOf((g+75)%365);if(i>=0)return {b:g,m:i?'güz':'bahar'};}}
function haber(m,k){try{krlHaber(m,'oyuncu');}catch(e){}if(k)try{toast(m);}catch(e){}}
function gun(){if(!S||S.ekran!=='oyun'||ogr())return;izle();var d=D(),p=d.p;if(p&&S.gun>=p.s)p=d.p=null;
 if(!p){var n=sonraki();if(n&&n.b-S.gun<=ONCE){var c=yerSec();p=d.p={c:c,b:n.b,s:n.b+GUN,m:n.m,h:0,i:0};}}
 if(!p)return;
 if(p.h===0){p.h=1;if(S.gun<p.b){var u=uzak(p.c);haber('🎪 '+(p.m==='güz'?'Güz':'Bahar')+' panayırı '+(p.b-S.gun)+' gün sonra '+cAd(p.c)+' şehrinde kurulacak. Gezgin Kumpanya oynayacak, mallar ucuzlayacak'+(u?' (buradan '+u+' gün).':'.'),1);}}
 if(p.h===1&&S.gun>=p.b){p.h=2;if(kusatmalar().indexOf(p.c)>=0){var e=p.c;p.c=yerSec(e);haber('🎪 '+cAd(e)+' kuşatma altında. Panayır '+cAd(p.c)+' şehrinde kuruldu, '+(p.s-S.gun)+' gün sürecek.',1);}else haber('🎪 Panayır '+cAd(p.c)+' şehrinde kuruldu, '+(p.s-S.gun)+' gün sürecek.',1);}}
function burada(){if(!S||!S.pan99||ogr())return null;var p=S.pan99.p;return p&&p.c===S.sehir&&S.gun>=p.b&&S.gun<p.s?p:null;}
/* ---- hangi oyun ---- */
function oyunSec(){var d=D(),a=d.sv&&d.sv.g>d.gor?d.sv:null,b=d.ev>d.gor&&d.ev>=0&&esN()?d.ev:-1;var v={k:S.cins==='kadin'?1:0,n:0,m:0,oyun:'genel'};
 if(a&&a.g>=b){v.oyun=a.r==='z'?'zafer':'yenilgi';v.n=a.n;v.m=a.m;}else if(b>=0)v.oyun='dugun';return v;}
function bitti(r){var p=burada()||D().p,d=D(),x=r.son==='dur'?-3:r.iyi?5:r.orta?2:0,h=r.son==='dur'?0:r.iyi?4:r.orta?2:1,L=[],i0=S.itibar||0,m=(S.mulk||{})[S.sehir];if(p)p.i=1;d.gor=S.gun;
 if(x>0)itibarEkle(x);else if(x<0)S.itibar=Math.max(0,i0+x);var f=Math.round((S.itibar||0)-i0);if(f)L.push('İtibar '+(f>0?'+':'−')+Math.abs(f));
 if(m&&typeof m.huzur==='number'&&h){var h0=m.huzur;m.huzur=Math.min(100,h0+h);if(m.huzur>h0)L.push(cAd(S.sehir)+' huzuru +'+Math.round(m.huzur-h0));}
 gunlukYaz('🎭 '+cAd(S.sehir)+' panayırında Gezgin Kumpanya seni oynadı.'+(r.laf?' Halkın dilinde kalan söz: “'+r.laf+'”':''));kaydet();return L.length?L.join(' · '):'Bu akşam kazanç yok, ama herkes yüzünü gördü.';}
/* ---- testi atışı: günde bir kez; ödül panayır başına ilk kazançta ---- */
var ODUL=100;
function yarisVar(){var p=burada();return !!(p&&p.y!==S.gun&&window.__mk61&&window.__mk61.OYUN.r_ok);}
function yaris(){if(!yarisVar()||window.__mk61.acik())return;var p=burada();p.y=S.gun;kaydet();window.__mk61.ac('r_ok',{ad:'panayır ağası'},yarisBitti);}
function yarisBitti(z){var p=S.pan99.p||{},m;try{kazan('okculuk',z?4:1);}catch(e){}if(!z)m='Testiler sağlam kaldı. Yarın bir daha dene.';else if(p.o)m='Yine kırdın! Ödülünü daha önce aldın, elin biraz daha alıştı.';else{p.o=1;S.para+=ODUL;itibarEkle(1);m='Testileri kırdın! '+ODUL+' akçe senin, adın panayırda dolaşıyor.';}kaydet();render();toast('🏹 '+m);}
/* ---- ekran ---- */
var KUTU=null,BEK=0;
function ayril(){clearTimeout(BEK);var k=KUTU;KUTU=null;api.sahne=null;if(k)k.remove();document.body.classList.remove('pan99v');if(S){try{kaydet();}catch(e){}render();}}
function ac(){if(KUTU||!burada()||burada().i)return;var v=oyunSec();v.bitti=bitti;v.ayril=ayril;v.cevir=window.__dil&&window.__dil.k==='en'?window.__dil.cevir:null;api.sahne=v;
 var o=document.createElement('div');o.id='pan99';o.innerHTML='<div class="b"><b>Kumpanya hazırlanıyor…</b><button type="button" hidden>Vazgeç</button></div>';var f=document.createElement('iframe');f.title='Gezgin Kumpanya';f.setAttribute('allow','autoplay');
 f.addEventListener('load',function(){try{if(!f.contentWindow.K_)throw 0;var r=f.contentDocument.documentElement.style;r.setProperty('--ust','0px');r.setProperty('--alt','0px');clearTimeout(BEK);var b=o.querySelector('.b');if(b)b.remove();}catch(e){}});
 f.src='tiyatro/index.html';o.insertBefore(f,o.firstChild);document.body.appendChild(o);document.body.classList.add('pan99v');KUTU=o;var b=o.querySelector('button');b.onclick=ayril;BEK=setTimeout(function(){b.hidden=false;},6000);}
if(DOM){var st=document.createElement('style');st.textContent='#pan99{position:fixed;inset:0;z-index:9000;background:#120a07;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}#pan99 iframe{position:absolute;left:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));border:0;display:block}#pan99 .b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#120a07;color:#f6e9d0;font-size:20px}#pan99 .b button{min-height:48px;padding:8px 26px;font:inherit;font-size:16px;color:#f6e9d0;background:#2a1710;border:1px solid #8b6434;border-radius:12px}body.pan99v #app,body.pan99v #nav,body.pan99v #sm36,body.pan99v #toast{visibility:hidden}'+
 '.pan99b{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin:0 0 7px;padding:7px 12px;border-radius:12px;border:1.5px solid #e0a457;background:linear-gradient(#8c1f1c,#5f1311);color:#fbeccb;font:inherit;text-align:left;line-height:1.2}.pan99b i{font-style:normal;font-size:24px}.pan99b b{display:block;font-size:15.5px}.pan99b small{font-size:13px;color:#f0d3a0}.pan99b:active{transform:scale(.98)}.pan99k{display:flex;gap:7px;margin:0 0 7px}.pan99k .pan99b{margin:0;flex:1 1 0;min-width:0;padding:7px 9px;gap:8px}.pan99u{flex:1;text-align:center;font-size:13.5px;color:#f0d3a0;padding:3px 0}body.sh200on #app .win .sh200 .pan99k{grid-column:1/-1!important;margin:0}';document.head.appendChild(st);
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.pan99b');if(!b)return;e.stopPropagation();e.preventDefault();if(b.classList.contains('pan99y'))yaris();else ac();},true);
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{var p=burada(),v=p&&!p.i,h='<button type="button" class="pan99b"><i>🎭</i><span><b>Gezgin Kumpanya</b><small>'+(p?p.s-S.gun:0)+' gün daha panayırda</small></span></button>';
  var t=p&&yarisVar(),H=p?'<div class="pan99k">'+(v?h:'')+(t?'<button type="button" class="pan99b pan99y"><i>🏹</i><span><b>Testi atışı</b><small>'+(p.o?'bugün bir kez, usta olmak için':'bugün bir kez, ödül '+ODUL+' akçe')+'</small></span></button>':'')+(v||t?'':'<small class="pan99u">🎪 Panayır: mallar onda bir ucuz, '+(p.s-S.gun)+' gün daha</small>')+'</div>':'';
  document.querySelectorAll('.pan99k').forEach(function(b){if(b.__h!==H)b.remove();});if(p){var a=document.querySelector('#sm36 .k .l'),g=document.querySelector('#app .sh200');[[a&&a.parentNode,a,'beforebegin'],[g,g,'afterbegin']].forEach(function(q){if(q[0]&&!q[0].querySelector('.pan99k')){q[1].insertAdjacentHTML(q[2],H);q[0].querySelector('.pan99k').__h=H;}});}}catch(e){console.error('pan99',e);}return x;};}
/* ---- bağlar ---- */
/* panayır pazarı: her mal onda bir ucuz (alış da satış da bu fiyattan) */
{var _fy=fiyat;fiyat=function(c,g){var v=_fy.apply(this,arguments);try{var p=S.pan99&&S.pan99.p;if(p&&p.c===c&&S.gun>=p.b&&S.gun<p.s&&!ogr())v*=.9;}catch(e){}return v;};}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('pan99g',e);}return r;};}
if(typeof savasBitir==='function'){var _s=savasBitir;savasBitir=function(s){var sv=S.savas,ok=sv&&!sv.bitti&&!sv.ogr&&!(sv.bl207&&s==='zafer'),n=sv&&Math.round(sv.biz||0),m=sv&&Math.round(sv.ilk||0),x=_s.apply(this,arguments);try{if(ok&&(m>=25||s!=='zafer'))D().sv={g:S.gun,r:s==='zafer'?'z':'y',n:n,m:m};}catch(e){}return x;};}
var api=window.__pan99={yarisVar:yarisVar,yaris:yaris,yarisBitti:yarisBitti,haritada:function(c){var p=S&&S.pan99&&S.pan99.p;return !!(p&&p.c===c&&S.gun<p.s&&!ogr());},D:D,gun:gun,izle:izle,yerSec:yerSec,burada:burada,oyunSec:oyunSec,kusatmalar:kusatmalar,ac:ac,ayril:ayril,bitti:bitti,sahne:null,acik:function(){return !!KUTU;},GUN:GUN,ONCE:ONCE};
})();
