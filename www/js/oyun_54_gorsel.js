/* ================= AİLE VE KARAKTER KURMA EKRANLARININ RESİMLERİ =================
   Yalnız görünüm, kural içermez. Çizim bittikten sonra ekrana resim giydirir:
   · düğmelerin arkasına yerin resmi (kap),
   · üst bölümün arkasına sahne (zemin): yükseklik eklemez,
   · altta yer kaldıysa sahne bandı (bant): kalan boya göre, sığmıyorsa hiç konmaz. Tek ekran kuralı bozulmaz.
   Resimler oyunda zaten var olanlardır; mekânlar krallığa göre değişir (kart/yer/<mekân>_<krallık>.jpg). */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.querySelector||!document.createElement||window.__sim196||window.__g54||typeof render!=='function')return;window.__g54={res:function(k){return res(k);}};
var K9={osm:1,saf:1,ven:1,alm:1,mos:1,kir:1,ita:1,fra:1,leh:1},DOGU={osm:1,saf:1,kir:1};
function kr(){var k=null;try{k=S.ekran==='oyun'&&window.__krallik?window.__krallik.kod():S.civ&&S.civ.k;}catch(e){}return K9[k]?k:'osm';}
var yer=function(a){return 'kart/yer/'+a+'_'+kr()+'.jpg';};
var harem=function(){return DOGU[kr()]?'kart/mekan/harem.jpg':'kart/mekan/salon_bati.jpg';};
var dugun=function(){var k=kr();return k==='osm'||k==='kir'?'kart/sahne_dugun_osm.jpg':k==='saf'?'kart/sahne_dugun_dogu.jpg':'kart/sahne_dugun.jpg';};
var saray=function(){return DOGU[kr()]?'kart/mekan/divan.jpg':'kart/mekan/salon_bati.jpg';};
/* düğme anahtarı → resim */
var R={esg:function(){return yer('ev');},vakit:'kart/sahne_dugun_dogu.jpg',gece:'kart/mekan/gece.jpg',esh:function(){return yer('pazar');},ess:'kart/mekan/eglence.jpg',is:'kart/mekan/ordugah.jpg',eveyolla:function(){return yer('kapi');},
 cocuk:'kart/sahne_cocukluk_5.jpg',daire:harem,bilgi:'kart/sahne_kitaplik.jpg',
 orduya:'kart/mekan/ordugah.jpg',i_ticaret:function(){return yer('pazar');},i_dip:saray,i_casus:'kart/mekan/casus.jpg',i_ev:harem,
 lv:function(){return yer('hamam');},aga:saray,agaKov:function(){return yer('kapi');},senlik:'kart/mekan/eglence.jpg',
 e_dovus:function(){return yer('arena');},e_bilgi:'kart/mekan/kutuphane.jpg',e_ticaret:function(){return yer('pazar');},e_siyaset:saray,
 edu:'kart/sahne_kitaplik.jpg',veliaht:function(){return yer('saray');},cvakit:function(){return yer('ev');},gonder:'kart/sahne_cocukluk_14.jpg',ccagir:function(){return yer('ev');},
 g_lord:function(){return yer('saray');},g_tuccar:function(){return yer('pazar');},g_yeralti:function(){return yer('sokak');},
 yoldas:'kart/mekan/cadir.jpg',n_sancak:function(){return yer('kapi');},n_lord:function(){return yer('saray');},n_kervan:'kart/sahne_cocukluk_14.jpg',n_sinir:'kart/arka/gece_kale.jpg'};
function res(k){var r=R[k];return typeof r==='function'?r():r;}
function kap(b,u,yatay){if(!u||b.dataset.g54===u)return;b.dataset.g54=u;b.classList.add('g54k');if(yatay)b.classList.add('g54y');b.style.setProperty('--g54','url('+u+')');}
function anahtar(b){var d=b.dataset;
 if(d.a==='as9'&&d.k==='egit')return 'e_'+d.e;if(d.a==='cocukYoldas')return 'yoldas';
 if(d.t==='y85')return 'g_'+d.g;if(d.t==='edu'||d.t==='veliaht')return d.t;
 if(d.k==='isver')return 'i_'+d.n;if(d.k==='cgit')return d.n?R['n_'+d.n]?'n_'+d.n:/kerv|tic/.test(d.n)?'n_kervan':'n_sinir':'n_sancak';
 return d.k;}
/* üst bölümün arkasındaki sahne: ilk öğeden son öğenin altına kadar */
function zemin(kutu,u,son){if(!son)return;var o=kutu.querySelector(':scope>.g54z');if(!o){o=document.createElement('div');o.className='g54z';kutu.insertBefore(o,kutu.firstChild);kutu.classList.add('g54kutu');}
 o.style.backgroundImage='url('+u+')';o.style.height=Math.max(60,son.offsetTop+son.offsetHeight+8)+'px';}
function bos(w){var n=document.getElementById('nav'),alt=n&&n.offsetHeight&&S.ekran==='oyun'?n.getBoundingClientRect().top:innerHeight;return Math.floor(alt-14-w.getBoundingClientRect().bottom);}
/* boş kalan yere sahne bandı */
function bant(w,once,u,ic,en,az){var y=Math.min(en||170,bos(w));if(y<(az||84))return null;var d=document.createElement('div');d.className='g54b';d.style.height=y+'px';d.style.backgroundImage='url('+u+')';d.innerHTML=ic||'';once.parentNode.insertBefore(d,once);return d;}
function yuzler(){try{return window.__a52.esler().slice(0,4).map(function(e){var k=e.k;return '<span class="g54p">'+portre({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu',uid:'g54'+k.id})+'</span>';}).join('');}catch(e){return '';}}

function aile(w){var a=w.querySelector('.a52'),s=UI.haremSek;if(!a||a.dataset.g54t)return;a.dataset.g54t=1;
 a.querySelectorAll('.a52b').forEach(function(b){kap(b,res(anahtar(b)),!!b.closest('.a52l'));});
 var d=a.querySelector(':scope>.a52d'),ilk=a.firstElementChild;
 if(s==='daire'){bant(w,a,harem(),yuzler(),210);return;}
 if(s==='bilgi'){bant(w,a,'kart/sahne_kitaplik.jpg','',150);return;}
 if(s==='gonder'){bant(w,a,'kart/sahne_cocukluk_14.jpg','',150);return;}
 if(s==='is'){return;}
 if(s==='yeni'||a.querySelector(':scope>.a52t')){bant(w,a,dugun(),'',180);return;}
 if(d&&ilk&&ilk.classList.contains('a52s'))zemin(a,yer('ev'),d);}

var SK={'Dövüş':'⚔','Binicilik':'🐎','Ticaret':'⚖','Zanaat':'⚒','Bilgi':'📚','Hitabet':'🗣','İz sürme':'🐾','Siyaset':'🏛','Taktik':'🚩','İaşe':'🍞','Mühendislik':'⚙','Hekimlik':'🌿'};
function kader(w){var L=[].slice.call(w.querySelectorAll('[data-a="koken"]'));if(!L.length)return;
 L.forEach(function(b){var k=b.dataset.k;kap(b,'kart/aile_'+k+'.jpg');});
 var g=L[0].parentNode;if(g.dataset.g54t)return;g.dataset.g54t=1;var sira=Math.ceil(L.length/2),h0=Math.max.apply(null,L.map(function(b){return b.offsetHeight;}));
 var ver=function(h){L.forEach(function(b){b.style.setProperty('box-sizing','border-box','important');b.style.setProperty('min-height',h+'px','important');b.style.setProperty('height',h+'px','important');});};
 /* boş yer varsa kutular büyür; taşarsa geri küçülür */
 var h=Math.min(h0+56,h0+Math.floor(Math.max(0,bos(w))/sira));for(var n=0;n<6;n++){ver(h);var t=bos(w);if(t>=0||h<=52)break;h=Math.max(52,h+Math.floor(t/sira));}}
function ozet(w){var tx=w.querySelector(':scope>.tx'),m=w.querySelector('.sk291');if(!tx)return;
 var kk=S.koken||'oksuz',D=['kart/aile_'+kk+'.jpg','kart/sahne_cocukluk_10.jpg',yer('arena')];
 if(m)[].forEach.call(m.querySelectorAll('[data-sk291]'),function(b){var i=+b.dataset.sk291;if(D[i])kap(b,D[i]);});
 w.querySelectorAll('.sk').forEach(function(s){var a=s.firstElementChild;if(!a||a.dataset.g54)return;a.dataset.g54=1;var i=SK[a.textContent.trim()];if(i)a.innerHTML='<i class="g54i">'+i+'</i>'+a.innerHTML;});
 if(w.querySelector('.g54b'))return;
 var p='';try{p='<span class="g54p b">'+oyuncuPortre('notr','g54o')+'</span>';}catch(e){}
 bant(w,tx,'kart/sehir/'+kr()+'.jpg',p,200);}
function cocukluk(w){var g=w.querySelector(':scope>.ukizg');if(!g||w.querySelector('.g54z'))return;var y=+((/(\d+) yaş/.exec(w.querySelector('h3').textContent)||[])[1]||5);
 g.classList.add('g54u');g.style.backgroundImage='linear-gradient(rgba(6,10,24,.12),rgba(6,10,24,.55)),url('+(y<9?'kart/sahne_cocukluk_5.jpg':y<13?'kart/sahne_cocukluk_10.jpg':'kart/sahne_cocukluk_14.jpg')+')';}
function giydir(){try{if(!S)return;var w=document.querySelector('#app .win');if(!w)return;
 if(S.ekran==='oyun'){if((UI.sekme||'')==='harem'&&w.classList.contains('a52w'))aile(w);return;}
 var h=(w.querySelector('h3')||{}).textContent||'';
 if(/Kaderini belirle/.test(h))kader(w);else if(/Hazır mısın/.test(h))ozet(w);else if(/Çocukluk ·/.test(h))cocukluk(w);
 }catch(e){if(window.console)console.error('g54',e);}}
var _r=render;render=function(){var x=_r.apply(this,arguments);giydir();return x;};
/* özetin bölümleri (oyun_20 sk291) render çağırmadan değişir */
document.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('[data-sk291]')&&S&&S.ekran!=='oyun')setTimeout(function(){var w=document.querySelector('#app .win'),b=w&&w.querySelector('.g54b');if(b)b.remove();giydir();},0);});
var st=document.createElement('style');st.id='g54css';st.textContent=[
'html body #app .win button.g54k.g54k.g54k{background-image:linear-gradient(180deg,rgba(6,9,20,.02) 0,rgba(6,9,20,.3) 45%,rgba(6,9,20,.84) 100%),var(--g54)!important;background-size:cover!important;background-position:center!important;color:#fbf1d6!important;text-shadow:0 1px 3px #000,0 0 6px rgba(0,0,0,.8)}',
'html body #app .win button.g54k.g54y.g54k{background-image:linear-gradient(90deg,rgba(6,9,20,.9) 0,rgba(6,9,20,.78) 48%,rgba(6,9,20,.12) 100%),var(--g54)!important}',
'html body #app .win button.g54k b,html body #app .win button.g54k i{color:#fff3d2!important}html body #app .win button.g54k em,html body #app .win button.g54k small{color:#efe3c4!important}',
'html body #app .win button.g54k:disabled{filter:grayscale(.75) brightness(.7);opacity:1!important}',
'html body #app .win button.chip.kd200.g54k{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:left}',
'html body #app .win button.chip.kd200.g54k em{color:#ffd978!important}',
'html body #app .win button.chip.kd200.g54k.on{border-color:#ffe08a!important;box-shadow:0 0 0 2px #ffe08a,0 0 16px rgba(255,214,110,.55)!important}',
'.g54kutu{position:relative;isolation:isolate}.g54z{position:absolute;z-index:-1;left:0;right:0;top:0;background-size:cover;background-position:center 40%;pointer-events:none}',
'.g54z::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,9,20,.25) 0,rgba(6,9,20,.62) 55%,var(--k-p1,#12284f) 100%)}',
'.g54kutu .a52d,.g54kutu .a52s b{text-shadow:0 1px 3px #000}.a52.g54kutu .a52s .a52y{opacity:.9;box-shadow:0 3px 10px rgba(0,0,0,.6)}.a52.g54kutu .a52s .on .a52y{opacity:1}',
'html body #app .win .g54b{position:relative;display:flex!important;align-items:flex-end;justify-content:center;gap:10px;background-size:cover;background-position:center;overflow:hidden;border-bottom:1px solid var(--k-m,#c9a24a)}',
'.g54b::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(6,9,20,.6));pointer-events:none}',
'.g54p{position:relative;z-index:1;display:block;height:76%;max-height:140px;aspect-ratio:6/7;margin-bottom:8px;border-radius:12px;overflow:hidden;border:2px solid var(--k-m,#c9a24a);box-shadow:0 4px 14px rgba(0,0,0,.7)}.g54p svg{display:block;width:100%;height:100%}',
'html body #app .win .ukizg.g54u{background-size:cover;background-position:center;padding:10px;border-radius:12px;justify-content:center}html body #app .win .ukizg.g54u .uk{background:rgba(8,14,32,.72)}',
'html body #app .win .sk291>.g54k:last-child:nth-child(odd){grid-column:1/-1}',
'.g54i{font-style:normal;display:inline-block;width:22px;margin-right:5px;text-align:center}html body #app .win .sk{grid-template-columns:118px 1fr 58px}html body #app .win .sk>b{white-space:nowrap}'
].join('\n');document.head.appendChild(st);
})();
