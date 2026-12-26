/* GÜNÜN HEDİYESİ (Ömer, 26 Aralık; window.__hd96, durum S.hd96 {n alınan, g son gün, k kılıç alındı}).
   Gerçek günde bir kez, izle-kazan reklamıyla küçük bir akçe; onuncusunda Altın Varis Kılıcı. Reklamsız sürümde izlemeden alınır.
   Parayla güç satılmaz: akçe bir çetenin ganimeti kadardır, kılıç kalite 45'tir (demircide 60'a kadar dövülür), asıl farkı görünüşüdür (w.hd).
   Gün kaçıran sırasını kaybetmez. Kılıç bir hayatta bir kez verilir, sonraki turların onuncusu akçedir. Kendiliğinden pencere açılmaz: düğme şehir ekranındadır, hediye alınınca kalkar. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!window.__rk95||window.__hd96)return;
var R=window.__rk95,AKCE=[20,25,30,35,40,45,50,55,60],SON=120,AD='Altın Varis Kılıcı',KALITE=45,LS='tlh_hediye_gun';
var bugun=function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
var D=function(){var o=S.hd96=S.hd96||{n:0,g:'',k:0};return o;};
/* gün hem kayıtta hem telefonda durur: eski kaydı ya da yeni hayatı açınca aynı gün ikinci hediye çıkmaz */
function alindi(){var l='';try{l=localStorage.getItem(LS)||'';}catch(e){}var b=bugun();return l===b||(S.hd96&&S.hd96.g===b);}
function odul(i,k){return i<9?{a:AKCE[i]}:k?{a:SON}:{kilic:1};}
var var_=function(){return R.hazir()&&!alindi();};
function yazi(o){return o.kilic?AD:o.a+' akçe';}
function al(){if(!var_())return;var o=odul(D().n%10,D().k);
 R.izle(yazi(o),function(){if(alindi())return;var d=D();d.n++;d.g=bugun();try{localStorage.setItem(LS,d.g);}catch(e){}
  if(o.kilic){d.k=1;S.kiliclar=S.kiliclar||[];S.kiliclar.push({t:'kilic',q:KALITE,ad:AD,hd:'altin'});try{gunlukYaz('🎁 '+AD+' artık senin.');}catch(e){}}else S.para+=o.a;
  acik=o;ciz();});}
var acik=null;
function ciz(){var e=document.getElementById('hd96');if(!e){e=document.createElement('div');e.id='hd96';document.body.appendChild(e);}
 var d=D(),yeni=acik,bit=alindi(),n=d.n%10;if(bit&&d.g===bugun()&&n===0&&d.n)n=10;/* onuncu alındıysa bugün dolu görünür */
 var k10=d.k&&!(n===10&&yeni&&yeni.kilic)?1:0,o=odul(n%10,d.k),h='';
 for(var i=0;i<10;i++){var x=odul(i,k10),c=i<n?'al':i===n&&!bit?'sm':'';h+='<li class="'+c+(i===9?' son':'')+'"><small>'+(i+1)+'. gün</small>'+(x.kilic?'<i class="kl"></i>':'<b>'+x.a+'</b><em>akçe</em>')+(i<n?'<u>✔</u>':'')+'</li>';}
 var s=R.satici.sahip();
 e.innerHTML='<div class="k" role="dialog" aria-label="Günün hediyesi"><h3>🎁 Günün hediyesi</h3>'+
  (yeni&&yeni.kilic?'<i class="buyuk"></i><p><b>'+AD+'</b></p><p>Envanterinde. Gücü sıradan bir kılıç gibi, darbeleri düelloda altın iz bırakır.</p>':
   '<ol>'+h+'</ol><p>'+(yeni?yeni.a+' akçe kesene girdi. Yarın yenisi hazır.':bit?'Bugünkünü aldın. Yarın yenisi hazır.':'Her gün bir hediye. Gün kaçırırsan sıran bozulmaz.')+'</p>')+
  (bit?'':'<button type="button" class="a" data-hd96="al">'+(s?'🎁 ':'▶ İzle, ')+yazi(o)+' al</button>')+'<button type="button" data-hd96="x" aria-label="Kapat">Kapat</button></div>';}
function kapat(){acik=null;var e=document.getElementById('hd96');if(e)e.remove();render();}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-hd96]');if(!b)return;ev.preventDefault();ev.stopPropagation();var k=b.dataset.hd96;
 if(k==='ac'){acik=null;ciz();}else if(k==='al')al();else kapat();},true);
/* şehir ekranında "… hakkında" satırının boş duran solu */
function dugme(){var e=document.querySelector('#app .win a[data-ks="bilgi"]'),p=e&&e.parentNode;if(!p)return;var b=p.querySelector('.hd96b'),v=S.mod==='sehir'&&!S.panel&&var_();
 if(v&&!b)p.insertAdjacentHTML('afterbegin','<button type="button" class="hd96b" data-hd96="ac">🎁 Günün hediyesi</button>');else if(!v&&b)b.remove();}
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{dugme();}catch(e){if(window.console)console.error('hd96',e);}return x;};}
/* pazarda dokununca satılıyor: hediye kılıç yanlışlıkla gitmesin */
{var _ks=kilicSat;kilicSat=function(i){var w=S.kiliclar[i];if(w&&w.hd){R.haber('Hediye kılıcı satılmaz.');return null;}return _ks.apply(this,arguments);};}
var css=document.createElement('style');css.textContent=
'.hd96b{margin-right:auto;min-height:36px;padding:4px 12px;border-radius:18px;border:1.5px solid #e6bd62;background:linear-gradient(180deg,#7a5a1c,#3e2a0c);color:#fff3d0;font:inherit;font-size:14px;font-weight:700}p:has(>.hd96b)>span{display:none!important}'+
'#hd96{position:fixed;inset:0;z-index:99970;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:14px}'+
'#hd96 .k{width:100%;max-width:420px;background:#241a10;border:1.5px solid #c9a227;border-radius:14px;padding:16px 14px;color:#f3e2b8;text-align:center}#hd96 h3{margin:0 0 12px;font-size:20px}#hd96 p{margin:10px 0 0;font-size:15px;line-height:1.4}'+
'#hd96 ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}#hd96 li{position:relative;height:84px;border:1px solid rgba(201,162,39,.4);border-radius:10px;background:rgba(0,0,0,.28);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}'+
'#hd96 li small{font-size:13px;opacity:.85}#hd96 li b{font-size:20px;line-height:1.15}#hd96 li em{font-style:normal;font-size:13px}#hd96 li.al{opacity:.6}#hd96 li u{position:absolute;right:4px;bottom:2px;text-decoration:none;color:#9fe0ab;font-weight:800}#hd96 li.sm{border:2px solid #ffd76a;background:rgba(201,162,39,.24)}'+
'#hd96 .kl,#hd96 .buyuk{display:block;background:url(kart/usta/altin.webp) center/contain no-repeat;border-radius:8px}#hd96 .kl{width:52px;height:52px}#hd96 .buyuk{width:190px;height:190px;margin:0 auto;border-radius:14px;box-shadow:0 0 0 1.5px #e6bd62,0 0 34px rgba(255,196,40,.45)}'+
'#hd96 button{display:block;width:100%;min-height:48px;margin-top:10px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:16px}#hd96 button.a{background:#1f4a2b;border-color:#7ccf8a;color:#fff}'+
'i.u76.hd{background-size:contain!important;background-position:center!important}';
document.head.appendChild(css);
window.__hd96={D:D,odul:odul,alindi:alindi,LS:LS};
})();
