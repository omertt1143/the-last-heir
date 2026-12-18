/* ================= ADIM 238: "TIKLIYORUM AMA OLMUYOR" DÜZELTMESİ =================
   Sorun: üst bildirim (toast) kullanıcı isteğiyle gizlendi. Bir düğme "olmaz" deyince (yorgunsun, paran yetmiyor, önce oda kirala…)
   oyuncu hiçbir şey görmüyordu; özellikle Gizli işler ekranında Yankesicilik yorgunken sessizce reddediliyordu.
   · Reddetme/uyarı cümleleri artık ekranın altında küçük, sakin bir balonda 2,5 sn görünür (kırmızı üst bildirim geri gelmez).
   · Gizli işler ekranında yorgunsan kartın üstüne "😮‍💨 Yorgunsun" yazar; dokununca "Hana git, dinlen" kartı açılır.
   · Handa odasız dinlen: tek gecelik oda (2 akçe) kendiliğinden tutulur, oyuncu takılmaz.
   · Rehber parmağı yorgunken yankesiciliğe değil, hana dinlenmeye götürür. */
(function(){
if(typeof window==='undefined'||window.__tk238)return;window.__tk238=1;
const RED=/yetm|yorgun|bitmiş|tükendi|önce |olmadan|olmalı|kalamaz|ayrılamaz|bitmeden|gerek|lazım|yasak|kapalı|alamazsın|giremezsin|yapamazsın|edemezsin|olmaz|yok[.;! ]|yok$|dinlen/i;
let son='',sonT=0;
function balon(m){if(typeof document==='undefined'||!document.body)return;const t=Date.now();if(m===son&&t-sonT<1500)return;son=m;sonT=t;let b=document.getElementById('tk238');if(!b){b=document.createElement('div');b.id='tk238';document.body.appendChild(b);}
 b.textContent=String(m).replace(/<[^>]+>/g,'');b.classList.remove('g');void b.offsetWidth;b.classList.add('g');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('g'),2600);}
try{const _t=toast;toast=function(m){const r=_t.apply(this,arguments);try{if(m&&RED.test(String(m)))balon(m);}catch(e){}return r;};}catch(e){}
/* handa odasız dinlen → tek gece oda */
try{const _k=krlTik;krlTik=function(a,b){try{if(a==='dinlen'&&S.panel==='han'&&!S.aktif&&!(S.kira&&S.kira.bit>S.gun&&S.kira.c===S.sehir)&&S.para>=2){S.para-=2;S.kira={c:S.sehir,bit:S.gun+1,uy:0};}}catch(e){}return _k.apply(this,arguments);};}catch(e){}
const yorgun=()=>{try{return enerji()<10;}catch(e){return false;}};
window.__tk238f={balon,yorgun};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#tk238{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);transform:translate(-50%,20px);z-index:99990;max-width:88%;background:rgba(20,13,8,.95);color:#f6e7c2;border:1px solid #c99a3c;border-radius:14px;padding:9px 14px;font-size:14px;line-height:1.35;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
#tk238.g{opacity:1;transform:translate(-50%,0)}
.tk238y{position:absolute;top:8px;right:8px;z-index:3;background:rgba(120,30,20,.9);color:#fff;border-radius:9px;padding:2px 7px;font-size:12px;font-weight:800}
#tk238k{position:fixed;inset:0;z-index:99980;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:16px}
#tk238k .k{max-width:400px;width:100%;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:16px;color:#f3e2b8;text-align:center}
#tk238k h3{margin:0 0 6px;font-size:19px}#tk238k p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#tk238k button{display:block;width:100%;min-height:46px;margin-top:7px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}
#tk238k button.a{background:linear-gradient(160deg,#7a5a1c,#3e2a0c)}`;document.head.appendChild(css);
/* gizli işler kartına yorgun rozeti */
function rozet(){const gi=document.getElementById('gi188');if(!gi)return;const c=gi.querySelector('[data-sy="cep"]');if(!c)return;const v=c.querySelector('.tk238y');if(yorgun()){if(!v){c.style.position=c.style.position||'relative';c.insertAdjacentHTML('beforeend','<span class="tk238y">😮‍💨 Yorgunsun</span>');}}else if(v)v.remove();}
try{new MutationObserver(()=>{try{rozet();}catch(e){}}).observe(document.body,{childList:true,subtree:true});}catch(e){}
function kart(){if(document.getElementById('tk238k'))return;let e=0;try{e=Math.round(enerji());}catch(x){}const d=document.createElement('div');d.id='tk238k';
 d.innerHTML=`<div class="k"><h3>😮‍💨 Çok yorgunsun</h3><p>Enerjin ${e}/100. Kese kesmek için en az 10 gerekir. Handa bir gece kal, sabah dinç uyanırsın.</p><button class="a" data-tk238="han">🛏 Hana git, dinlen</button><button data-tk238="x">Kapat</button></div>`;document.body.appendChild(d);}
/* window capture: 185'in document capture'ından önce çalışır */
window.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('#gi188 [data-sy="cep"],#app button[data-k="cep"][data-t="y85"]');if(!b||!S||!yorgun())return;ev.preventDefault();ev.stopPropagation();kart();}catch(e){}},true);
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-tk238]');if(!b)return;ev.preventDefault();ev.stopPropagation();const k=document.getElementById('tk238k');if(k)k.remove();
 if(b.dataset.tk238==='han'){try{if(window.__gi188)window.__gi188.kapat();}catch(e){}try{const o=document.getElementById('sy185');if(o){UI.sy185=null;o.remove();}}catch(e){}try{UI.hanSek=null;S.panel='han';S.mod='sehir';render();window.scrollTo(0,0);}catch(e){}}},true);
})();
