/* ===== EK 27: kaçışta süre baskısı, asker terfi düğmeleri büyük ===== */
(function(){try{if(typeof document==='undefined'||window.__ek27)return;window.__ek27=1;
const st=document.createElement('style');st.textContent='.kc-sure{margin:6px 0;height:9px;border-radius:5px;background:#2a1a0c;overflow:hidden}.kc-sure i{display:block;height:100%;background:#e0584a}.kc-yz{text-align:center;font-weight:800;color:#e8c25a;font-size:13px;margin-top:4px}.terfiler{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.terfiler .mini{min-height:54px;padding:8px 6px;font-size:15px;line-height:1.2;border-radius:12px;border:1.5px solid rgba(224,179,84,.7);background:linear-gradient(160deg,#3d2a12,#1f1409);color:#f3e2b8;font-weight:700;white-space:normal}.terfiler .mini:disabled{opacity:.45}';document.head.appendChild(st);
/* yankesici kaçışı: peşindekiler yaklaşırken sokak seçmek için kısa süre var */
let son=null,t0=0;
setInterval(()=>{try{const L=document.querySelector('.sy-sokaklar');if(!L){son=null;return;}
 if(L!==son){son=L;t0=performance.now();const h=document.createElement('div');h.innerHTML='<div class="kc-sure"><i style="width:100%"></i></div><div class="kc-yz">Peşindekiler yaklaşıyor, çabuk seç!</div>';L.parentNode.insertBefore(h,L);}
 const sure=Math.min(8000,4500+(((S.beceri&&S.beceri.izsurme)||0)*6));const g=performance.now()-t0;const bar=L.parentNode.querySelector('.kc-sure i');if(bar)bar.style.width=Math.max(0,100-g/sure*100)+'%';
 if(g>=sure){const B=[...L.querySelectorAll('[data-sy="h"]')].filter(b=>!b.disabled);if(B.length){const b=B[Math.floor(Math.random()*B.length)];son=null;b.click();}}}catch(e){}},200);

/* evden kaçış: ev halkı uyanınca karar vermek için kısa süre var */
let son2=null,u0=0;
setInterval(()=>{try{const b0=document.querySelector('[data-sz="evkac"]');if(!b0){son2=null;return;}const P=b0.parentNode;
 if(P!==son2){son2=P;u0=performance.now();const h=document.createElement('div');h.innerHTML='<div class="kc-sure"><i style="width:100%"></i></div><div class="kc-yz">Ayak sesleri yaklaşıyor, çabuk karar ver!</div>';P.parentNode.insertBefore(h,P);}
 const sure=Math.min(8000,5000+(((S.beceri&&S.beceri.izsurme)||0)*6));const g=performance.now()-u0;const bar=P.parentNode.querySelector('.kc-sure i');if(bar)bar.style.width=Math.max(0,100-g/sure*100)+'%';
 if(g>=sure){const B=[...P.querySelectorAll('[data-sz="evkac"]')].filter(b=>!b.disabled);if(B.length){son2=null;B[Math.floor(Math.random()*B.length)].click();}}}catch(e){}},200);
}catch(e){}})();
