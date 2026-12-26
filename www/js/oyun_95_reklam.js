/* İZLE-KAZAN REKLAMLARI (Ömer, 26 Aralık). Reklam yalnız oyuncu düğmeye basınca açılır, kendiliğinden çıkmaz.
   Şimdilik DENEME reklamı gösterir (ağ isteği yok). Gerçek reklam bağlanırken yalnız R.saglayici değişir:
   {hazir:()=>true/false, goster:(yazı,bitti)=>…}; bitti(true) = sonuna kadar izledi, bitti(false) = kapattı.
   Üç yer: yorgunluk kartı (+40 enerji), savaşta yaralanma (dört gün yatmaz), savaş sonucu (ganimet +%50 ya da kaybın %30'u döner).
   Nam, beceri ve hikâye sonucu reklamla verilmez. Bir savaşta tek ödül alınır.
   REKLAMSIZ SÜRÜM (Ömer, 26 Aralık): Ayarlar › Reklamsız sürüm. Alan kişi aynı ödülleri aynı sınırlarla, izlemeden alır; internet de gerekmez.
   Şimdilik DENEME mağazasıdır, para çekilmez. Gerçek mağaza bağlanırken yalnız R.satici değişir:
   {sahip:()=>true/false, fiyat:()=>yazı, al:bitti=>…, geriYukle:bitti=>…}; bitti(true/false/null) = sahip / bulunamadı / vazgeçti. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__rk95)return;
var ENERJI_ARTI=40,ENERJI_ARA=10*60000,GANIMET=.5,DONEN=.3,SURE=5;
var R=window.__rk95={sure:SURE};
var acikMi=false;
function ogr(){try{return !!(window.__ogr240&&window.__ogr240());}catch(e){return false;}}
function hazir(){try{return !!S&&S.ekran==='oyun'&&!ogr()&&!acikMi&&(R.satici.sahip()||R.saglayici.hazir());}catch(e){return false;}}
/* ---------- deneme reklamı ---------- */
R.saglayici={hazir:function(){return typeof document!=='undefined'&&!!document.body&&navigator.onLine!==false;},
 goster:function(odul,bitti){
  var o=document.createElement('div'),k=R.sure,z;o.id='rk95';
  o.innerHTML='<div class="u"><span class="s"></span><button type="button" data-rk95k aria-label="Kapat">Kapat</button></div><div class="o"><b>DENEME REKLAMI</b><p>Gerçek reklam burada oynayacak.</p></div><div class="a">Ödülün: '+odul+'</div>';
  document.body.appendChild(o);
  var s=o.querySelector('.s'),b=o.querySelector('button');
  function yaz(){s.textContent=k>0?k+' sn sonra ödülün hazır':'Ödülün hazır';if(k<=0){b.textContent='Ödülü al';b.classList.add('h');}}
  function son(){clearInterval(z);o.remove();bitti(k<=0);}
  yaz();z=setInterval(function(){if(document.hidden)return;k--;yaz();if(k<=0)clearInterval(z);},1000);
  b.addEventListener('click',function(e){e.stopPropagation();son();});
 }};
/* ---------- reklamsız sürüm ---------- */
/* deneme izi ayrı adda durur ve yalnız bu deneme satıcısı okur: gerçek mağaza bağlanınca kimsede bedava kalmaz */
var DA='tlh_rksiz_deneme';/* '1' açık, '0' alınmış ama kapalı (geri yüklemeyi denemek için) */
function dOku(){try{return localStorage.getItem(DA);}catch(e){return null;}}
function dYaz(v){try{localStorage.setItem(DA,v);return true;}catch(e){return false;}}
R.satici={deneme:true,sahip:function(){return dOku()==='1';},fiyat:function(){return '';},
 al:function(bitti){var o=document.createElement('div');o.id='rk95m';
  o.innerHTML='<div class="k"><b>DENEME MAĞAZASI</b><p>Burada App Store ya da Google Play ödeme penceresi açılacak. Şimdi para çekilmez.</p><button type="button" class="h" data-m="1">Onayla</button><button type="button" data-m="0" aria-label="Kapat">Vazgeç</button></div>';
  document.body.appendChild(o);o.addEventListener('click',function(e){var b=e.target.closest('[data-m]');e.stopPropagation();if(!b)return;o.remove();bitti(b.dataset.m==='1'?dYaz('1'):null);});},
 geriYukle:function(bitti){bitti(dOku()!=null&&dYaz('1'));},
 kapat:function(){dYaz('0');}};
var not='',mesgul=false;
R.sayfa=function(){var a=R.satici.sahip(),f=R.satici.fiyat(),n=not;not='';
 return '<p class="gy-not">'+(a?'Reklamsız sürüm açık. Ödülleri izlemeden alırsın.':'Reklam izlemeden aynı ödülleri al: enerji, tedavi, ganimet, asker. Bir kez alınır, bütün oyunlarında geçerli olur.')+'</p>'+
  (n?'<p class="gy-not rk95n" role="status">'+n+'</p>':'')+
  (a?'':'<button class="gy-bas" data-rk95a="al">Satın al'+(f?' · '+f:'')+'</button><button class="gy-iki" data-rk95a="geri">Satın alımı geri yükle</button>')+
  (R.satici.deneme?(a?'<button class="gy-iki" data-rk95a="kapat">Denemeyi kapat</button>':'')+'<p class="gy-not">Deneme sürümü: gerçek para çekilmez.</p>':'');};
function yenile(){var o=document.getElementById('ov');if(o&&!o.hidden&&typeof menuAc==='function'&&UI.gy==='rk')menuAc();
 try{if(S&&(S.ekran!=='oyun'||S.savas&&S.savas.bitti))render();}catch(e){}}
function satis(k){if(mesgul)return;if(k==='kapat'){R.satici.kapat();yenile();return;}
 mesgul=true;var tek=false,c=function(v){if(tek)return;tek=true;mesgul=false;
  not=v===null?'':v?(k==='al'?'Teşekkürler, satın alma tamam.':'Satın alman geri yüklendi.'):(k==='al'?'Satın alma tamamlanamadı.':'Bu hesapta satın alma bulunamadı.');yenile();};
 try{k==='al'?R.satici.al(c):R.satici.geriYukle(c);}catch(e){c(false);}}
function izle(odul,ver){if(!hazir())return;
 if(R.satici.sahip()){ver();try{kaydet();}catch(e){}render();return;}
 acikMi=true;var s=S,tek=false;
 R.saglayici.goster(odul,function(tamam){if(tek)return;tek=true;acikMi=false;if(!tamam||S!==s)return;ver();try{kaydet();}catch(e){}render();});}
/* ---------- enerji ---------- */
function enerjiVar(){if(!hazir())return false;var t=S.rk95&&S.rk95.e||0,g=Date.now()-t;return g<0||g>=ENERJI_ARA;}
function haber(m){try{window.__tk238f.balon(m);}catch(e){}}
R.enerji=function(){izle('+'+ENERJI_ARTI+' enerji',function(){enerjiYenile(ENERJI_ARTI);S.rk95=S.rk95||{};S.rk95.e=Date.now();haber('Dinlendin, enerjin '+Math.round(enerji())+'/100');});};
/* ---------- savaş sonucu ---------- */
/* savaş başındaki ordu sv.rk0'da durur; kayıp ondan okunur */
function kayip(sv){var L={},n=0;for(var t in sv.rk0||{}){var f=sv.rk0[t]-(S.ordu[t]||0);if(f>0){L[t]=f;n+=f;}}return {L:L,n:n};}
function donecek(sv){return Math.floor(kayip(sv).n*DONEN);}
function teklif(sv){var T=[];if(!sv||!sv.bitti||sv.rk95||sv.ogr||!hazir())return T;
 if(sv.yarali)T.push(['yara','Hemen iyileş','4 gün beklemeden']);
 if(sv.sonuc==='zafer'){var g=Math.round((sv.ganimet||0)*GANIMET);if(g>0)T.push(['ganimet','Ganimet +%50','+'+g+' akçe']);}
 else{var d=donecek(sv);if(d>0)T.push(['asker','Yaralıları kurtar','+'+d+' asker']);}
 return T;}
R.teklif=teklif;R.izle=izle;R.hazir=hazir;R.haber=haber;
R.savas=function(k){var sv=S.savas,t=teklif(sv).find(function(x){return x[0]===k;});if(!t)return;
 izle(k==='yara'?'yaran hemen iyileşir':t[2],function(){if(S.savas!==sv||sv.rk95)return;sv.rk95=k;
  if(k==='yara')sv.yarali=false;
  else if(k==='ganimet'){var g=Math.round(sv.ganimet*GANIMET);S.para+=g;sv.ganimet+=g;}
  else{var K=kayip(sv),h=Math.floor(K.n*DONEN);Object.keys(K.L).sort(function(a,b){return K.L[b]-K.L[a];}).forEach(function(b,i,A){
    var n=i===A.length-1?h:Math.min(h,Math.ceil(K.L[b]*DONEN));n=Math.min(n,K.L[b]);if(n>0){S.ordu[b]=(S.ordu[b]||0)+n;h-=n;}});orduSay();}
 });};
var AL={yara:'Yaran sarıldı, yatmana gerek kalmadı.',ganimet:'Ganimetin arttı.',asker:'Hekimler yaralıların bir kısmını kurtardı.'};
try{var _s=savasSonTamHTML;savasSonTamHTML=function(){var h=_s.apply(this,arguments);try{var sv=S.savas,T=teklif(sv),e='';
  if(T.length)e='<div class="rk95s">'+T.map(function(t){return '<button type="button" data-rk95="'+t[0]+'"><i>'+(R.satici.sahip()?'🎁 Al':'▶ İzle')+'</i><b>'+t[1]+'</b><small>'+t[2]+'</small></button>';}).join('')+'</div>';
  else if(sv&&sv.rk95)e='<div class="rk95t">✔ '+AL[sv.rk95]+'</div>';
  if(e){var i=h.lastIndexOf('<button class="go" data-a="savasKapat"');if(i>0)h=h.slice(0,i)+e+h.slice(i);}
 }catch(x){if(window.console)console.error('rk95',x);}return h;};}catch(e){}
try{var _b=savasBaslat;savasBaslat=function(){var r=_b.apply(this,arguments);try{if(S.savas&&!S.savas.rk0)S.savas.rk0=Object.assign({},S.ordu);}catch(e){}return r;};}catch(e){}
if(typeof document==='undefined'||!document.body||!document.head)return;
/* enerji yetmeyince her yerde aynı yorgunluk kartı açılır (önce yalnız gizli işlerdeydi); reklam yoksa eski balon kalır */
try{var _t=toast;toast=function(m){var q=/^Enerjin bitmiş \(\d+\/(\d+)\)/.exec(String(m||''));
 if(q&&enerjiVar()&&!document.getElementById('tk238k')){try{window.__tk238f.kart('',+q[1]);return;}catch(e){}}return _t.apply(this,arguments);};}catch(e){}
new MutationObserver(function(M){M.forEach(function(m){m.addedNodes.forEach(function(d){if(d.id!=='tk238k')return;
 if(S.aktif||S.mod!=='sehir'){var h=d.querySelector('[data-tk238="han"]');if(h)h.remove();}/* yoldayken han yok */
 if(!enerjiVar())return;var x=d.querySelector('[data-tk238="x"]');if(!x)return;
 var b=document.createElement('button');b.type='button';b.dataset.rk95='enerji';b.textContent=R.satici.sahip()?'🎁 +'+ENERJI_ARTI+' enerji al':'▶ İzle, +'+ENERJI_ARTI+' enerji';x.parentNode.insertBefore(b,x);});});}).observe(document.body,{childList:true});
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rk95a]');if(!b)return;ev.preventDefault();ev.stopPropagation();satis(b.dataset.rk95a);},true);
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-rk95]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 var k=b.dataset.rk95;if(k==='enerji'){var o=document.getElementById('tk238k');if(o)o.remove();R.enerji();}else R.savas(k);},true);
var css=document.createElement('style');css.textContent=
'#rk95{position:fixed;inset:0;z-index:99999;background:#101418;color:#f2f2f2;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px calc(env(safe-area-inset-bottom,0px) + 18px);text-align:center;font-size:16px}'+
'#rk95 .u{display:flex;justify-content:space-between;align-items:center;gap:10px}#rk95 button{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid #8a949e;background:#262d34;color:#fff;font:inherit;font-weight:700}#rk95 button.h{background:#2f7d43;border-color:#7ccf8a}'+
'#rk95 .o{flex:1;margin:14px 0;border:2px dashed #55606b;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center}#rk95 .o b{font-size:24px}#rk95 .o p{margin:8px 0 0}#rk95 .a{font-weight:700}'+
'#rk95m{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.7);display:flex;align-items:flex-end;justify-content:center;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 14px)}#rk95m .k{width:100%;max-width:460px;background:#1b2127;color:#f2f2f2;border-radius:16px;padding:18px;text-align:center;font-size:16px}#rk95m b{font-size:19px}#rk95m p{margin:8px 0 14px;line-height:1.4}#rk95m button{display:block;width:100%;min-height:48px;margin-top:8px;border-radius:12px;border:1px solid #8a949e;background:#262d34;color:#fff;font:inherit;font-weight:700}#rk95m button.h{background:#2f7d43;border-color:#7ccf8a}.rk95n{font-weight:700}'+
/* menüye satır eklendi: kısa telefonda kaymasın diye satırlar alçalır, yazı aynı kalır */
'@media(max-height:730px){.gy-ic.ov:has(>[data-gy="rk"]){gap:6px!important}.gy-ic.ov>.gy-satir[data-gy],.gy-ic.ov>.gy-satir[data-a="kayitAc"]{min-height:0!important;padding-top:5px!important;padding-bottom:5px!important}}'+
'.rk95s{display:flex;gap:8px;margin:8px 0}.rk95s button{flex:1;min-width:0;min-height:58px;padding:6px 8px;border-radius:11px;border:1px solid #7ccf8a;background:#1f4a2b;color:#fff;font:inherit;line-height:1.25}.rk95s i{font-style:normal;font-size:13px;opacity:.9;margin-right:6px}.rk95s b{font-size:15px}.rk95s small{display:block;font-size:13px}'+
'.rk95t{margin:8px 0;font-size:15px;font-weight:700;color:#9fe0ab;text-align:center}';
document.head.appendChild(css);
})();
