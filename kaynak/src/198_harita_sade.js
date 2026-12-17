/* ================= ADIM 198: SADE HARİTA =================
   Kullanıcı isteği: haritada bir şehre (ya da yere) dokunmadıkça hiçbir alt pencere yok; en üstte yalnız 🔍.
   · Şehir/yer seçilince alt kart açılır: yalnız yola çık, şehre gir, kuşat gibi işler. Renk açıklaması, uzun yazı,
     "yakındaki özel yerler" listesi ve arama kutusu karttan kalktı (yerler yakınlaşınca haritada zaten görünüyor).
   · Kartın sağ üstündeki ✕ seçimi kaldırır, kart kapanır.
   · 🔍: küçük arama penceresi; şehir seçince kart o şehir için açılır. */
(function(){
if(typeof document==='undefined'||!document.body||window.__hs198)return;window.__hs198=1;
const st=document.createElement('style');st.textContent=`
body.harTam:not(.harSec) .harsheet{display:none!important}
body.harTam.harSec .harsheet{transform:none!important}
body.harTam .harsheet .lejant2,body.harTam .harsheet>.tx,body.harTam .harsheet .hargrup,body.harTam .harsheet .harara{display:none!important}
body.harTam #harFab{display:none!important}
#hs198b{position:fixed;z-index:60;top:calc(var(--tbh,96px) + 10px);left:50%;transform:translateX(-50%);width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(232,194,90,.8);background:rgba(14,10,6,.82);color:#f3dfa6;font-size:21px;display:none;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.5)}
body.harTam:not(.harHareket) #hs198b{display:flex}
#hs198{position:fixed;inset:0;z-index:9500;background:rgba(8,5,3,.72);display:flex;flex-direction:column;align-items:stretch;padding:calc(var(--tbh,96px) + 8px) 12px 90px}
#hs198 .hs-k{background:linear-gradient(#2c1d10,#1a1109);border:1.5px solid #b88a3a;border-radius:14px;padding:10px;max-height:100%;display:flex;flex-direction:column;gap:8px;overflow:hidden}
#hs198 .hs-u{display:flex;align-items:center;gap:8px}#hs198 .hs-u b{flex:1;color:#f3dfa6;font-size:15px}
#hs198 .hs-x{width:34px;height:34px;border-radius:50%;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.3);color:#f3dfa6;font-size:15px}
#hs198 .harara{display:flex!important;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
#hs198 #hs198a{width:100%;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid #b88a3a;background:#120c07;color:#f6e8c8}
#hs198 #hs198s{overflow-y:auto;display:flex;flex-direction:column;gap:5px;max-height:55vh}
.hs198k{position:absolute;top:6px;right:8px;z-index:5;width:32px;height:32px;border-radius:50%;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.35);color:#f3dfa6;font-size:14px;line-height:1}
body.harTam.harSec .harsheet{position:fixed}
#hs198 #hs198s .chip{width:100%;text-align:left}`;document.head.appendChild(st);
const vis=()=>document.body.classList.contains('harTam');
function secili(){try{return !!(S&&(S.hedef||S.hedefYer));}catch(e){return false;}}
function uygula(){const b=document.body;b.classList.toggle('harSec',vis()&&secili());
 try{const sh=document.getElementById('harSheet');if(sh&&!sh.querySelector('.hs198k')){const x=document.createElement('button');x.className='hs198k';x.setAttribute('data-hs','kapat');x.setAttribute('aria-label','Kapat');x.textContent='✕';sh.insertBefore(x,sh.firstChild);}}catch(e){}
 let k=document.getElementById('hs198b');if(!k){k=document.createElement('button');k.id='hs198b';k.setAttribute('aria-label','Şehir ara');k.textContent='🔍';document.body.appendChild(k);}}
function araAc(){let o=document.getElementById('hs198');if(o)return;o=document.createElement('div');o.id='hs198';
 UI.harAra='';let ic='<div class="harara"><input type="search" id="hs198a" placeholder="Şehir adı… (örn. Bursa)" autocomplete="off" autocapitalize="off"><div id="hs198s"></div></div>';
 o.innerHTML=`<div class="hs-k"><div class="hs-u"><b>🔍 Şehir ara</b><button class="hs-x" data-hs="x">✕</button></div>${ic}</div>`;document.body.appendChild(o);
 setTimeout(()=>{const i=document.getElementById('hs198a');if(i)try{i.focus();}catch(e){}},60);sonuc();}
function sonuc(){const e=document.getElementById('hs198s');if(!e)return;let h='';try{h=harAraSonuc();}catch(x){}e.innerHTML=h;}
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='hs198a'){UI.harAra=t.value;sonuc();}});
function araKapat(){const o=document.getElementById('hs198');if(o)o.remove();}
try{const _r=render;render=function(){const r=_r.apply(this,arguments);try{uygula();if(!vis())araKapat();}catch(e){}return r;};}catch(e){}
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 if(t.closest('#hs198b')){ev.preventDefault();ev.stopImmediatePropagation();araAc();return;}
 if(t.closest('[data-hs="x"]')||(t.id==='hs198')){ev.preventDefault();ev.stopImmediatePropagation();araKapat();return;}
 if(t.closest('#hs198 [data-c]')){setTimeout(()=>{araKapat();try{render();}catch(e){}},30);return;}
 const h=t.closest('[data-hs="kapat"]');if(h&&vis()){ev.preventDefault();ev.stopImmediatePropagation();S.hedef=null;S.hedefYer=null;try{render();}catch(e){}}},true);
window.__hs198={uygula,araAc,araKapat};
})();
/* ---- harita hafifletme: uzakta köyler tek nokta, yakınlaşınca tam çizim (kasma azalır) ---- */
(function(){try{if(typeof koylerSVG!=='function')return;const _k=koylerSVG;
 koylerSVG=function(){try{const z=(typeof UI!=='undefined'&&UI.harZoom)||1;if(z<4.5){let s='';Object.values(YER).forEach(Y=>{if(Y.tur!=='koy')return;const sec=S.hedefYer===Y.id;
   s+=`<g class="koy" data-y="${Y.id}"><circle cx="${(+Y.x).toFixed(2)}" cy="${(+Y.y).toFixed(2)}" r="${sec?1.1:.75}" fill="#cbbb9a" stroke="#4a3a24" stroke-width=".18"/></g>`;});return s;}}catch(e){}return _k.apply(this,arguments);};}catch(e){}})();
