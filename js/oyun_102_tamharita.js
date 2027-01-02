/* ================= ADIM 102: TAM EKRAN HARİTA (window.__th102) =================
   Ömer, 2 Ocak 2027: "ekstra buton falan istemiyorum, haritada tam ekranı kaplasın". Yalnız görünüm.
   Haritada üst çubuk, alt menü, + − ☀ 🧭 düğmeleri ve görev rozeti gizlenir; solda küçük durum satırı, sağda tek ☰ kalır.
   ☰ (ya da durum satırı) hepsini geri getirir, haritaya dokununca yine gizlenirler: hiçbir kapı kaybolmaz. Yolda yalnız ⏸ ⏩ durur; ⛺ ve 🏳 duraklatınca çıkar.
   Öğreticide eski düzen kalır: parmak o düğmeleri gösterir. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__th102)return;
var acik=false,alt='calc(12px + env(safe-area-inset-bottom,0px))',ust='calc(8px + env(safe-area-inset-top,0px))';
var st=document.createElement('style');st.textContent=
'body.h3sade #topbar,body.h3sade #nav,body.h3sade .harhud,body.h3sade #gv79,body.h3sade .harpill,body.h3sade #hb212,body.h3sade .win.harwin::before,body.h3sade .win.harwin::after{display:none!important}'+
'#h3st,#h3mn{position:fixed;z-index:26;top:'+ust+';display:none;align-items:center;border:1px solid var(--k-alt,#b88a3a);background:rgba(20,14,9,.86);color:#f6ead0;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.45)}'+
'body.h3sade #h3st,body.h3sade #h3mn{display:flex}'+
'#h3st{left:10px;height:40px;gap:11px;padding:0 13px;border-radius:20px;font-size:15px;font-weight:700;white-space:nowrap;max-width:calc(100vw - 76px);overflow:hidden}#h3st span.az{color:#ff9a86}#h3st small{font-size:13px;font-weight:500;color:#cdb98f}'+
'#h3mn{right:10px;width:44px;height:44px;border-radius:50%;justify-content:center;font-size:20px;padding:0}#h3mn i{position:absolute;right:1px;top:1px;width:11px;height:11px;border-radius:50%;background:#d2402e;border:1.5px solid #1a120a}'+
'body.h3sade #sm36{padding-bottom:'+alt+'!important}body.h3sade #sd218h,body.h3sade #sd218k,body.h3sade #av97,body.h3sade #gc37,body.h3sade #dv67,body.h3sade .harsheet{bottom:'+alt+'!important}body.h3sade #np169k{padding-bottom:'+alt+'!important}body.h3sade #gc37p{bottom:'+alt+'!important}'+
'body.h3sade #sd218h:not(:has([data-sd="dur"].on)) button:not([data-sd="dur"]):not([data-sd="hiz"]){display:none!important}body.h3sade #tk238{top:calc(env(safe-area-inset-top,0px) + 58px)!important}';
document.head.appendChild(st);
function el(id,ad){var o=document.getElementById(id);if(!o){o=document.createElement('button');o.id=id;o.type='button';o.setAttribute('aria-label',ad);document.body.appendChild(o);o.addEventListener('click',function(e){e.stopPropagation();acik=true;uygula();});}return o;}
function sade(){return document.body.classList.contains('harTam')&&!acik&&!(S&&S.rp229z&&!S.rp229serbest);}
function uygula(){var h=document.body.classList.contains('harTam');if(!h)acik=false;var s=!!(h&&sade());if(document.body.classList.contains('h3sade')!==s)document.body.classList.toggle('h3sade',s);if(!s)return;
  var a=el('h3st','Durum, menüyü aç'),m=el('h3mn','Menü'),e=null,n=0,t='';try{e=erzakGun();}catch(x){}try{n=orduSay();}catch(x){}try{t=MEVSIM_AD[mevsim()];}catch(x){}
  var y='<span>💰 '+Math.floor(S.para||0).toLocaleString('tr-TR')+'</span><span>🛡 '+n+'</span>'+(n?'<span class="'+((e||0)<4?'az':'')+'">🍞 '+(e||0)+' gün</span>':'')+(t?'<small>'+t+'</small>':'');if(a.__h!==y){a.__h=y;a.innerHTML=y;}
  var r=document.querySelector('#gd213 b,#gd213 i,#gd213 span,#nav .rz,#nav .rozet'),z='☰'+(r&&/\d/.test(r.textContent)?'<i></i>':'');if(m.__h!==z){m.__h=z;m.innerHTML=z;}}
var _r=render;render=function(){var x=_r.apply(this,arguments);try{uygula();}catch(e){if(window.console)console.error('th102',e);}return x;};
setInterval(function(){try{if(typeof S!=='undefined'&&S&&S.ekran==='oyun')uygula();else if(document.body.classList.contains('h3sade'))document.body.classList.remove('h3sade');}catch(e){}},500);
/* menü açıkken haritaya dokunmak menüyü kapatır, yola çıkarmaz; harita sekmesine basmak da */
var yut=0;['pointerdown','pointerup','click'].forEach(function(ad){window.addEventListener(ad,function(e){if(!acik&&!yut)return;var t=e.target;if(!t||!t.closest)return;
  if(t.closest('#glm')){if(ad==='pointerdown'&&acik){acik=false;yut=1;uygula();}if(yut){e.stopPropagation();e.preventDefault();}if(ad==='click')yut=0;else if(ad==='pointerup')setTimeout(function(){yut=0;},60);return;}
  if(ad==='click'&&acik&&t.closest('#nav [data-v="harita"]')){acik=false;setTimeout(uygula,0);}},true);});
window.__th102={uygula:uygula,ac:function(v){acik=v!==false;uygula();},get acik(){return acik;}};
})();
