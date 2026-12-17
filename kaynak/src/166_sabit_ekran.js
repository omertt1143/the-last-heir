/* ================= ADIM 166: SABİT EKRAN — sayfa hiç kaymaz, esnemez, yakınlaşmaz ================= */
(function(){
if(typeof window==='undefined'||window.__sb166||!document.head)return;window.__sb166=1;
/* yakınlaştırmayı kapat */
try{const m=document.querySelector('meta[name="viewport"]');if(m)m.setAttribute('content','width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');}catch(e){}
const CSS=`
html,body{height:100%;overflow:hidden!important;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{position:fixed;inset:0;width:100%;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text}
#app{position:fixed!important;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:none;-webkit-overflow-scrolling:touch;min-height:0!important;padding-bottom:calc(70px + env(safe-area-inset-bottom,0px))!important}
`;
const st=document.createElement('style');st.id='sb166';st.textContent=CSS;document.head.appendChild(st);
const app=()=>document.getElementById('app');
/* eski kod sayfayı başa sarmak için window.scrollTo kullanıyor: artık kayan şey #app */
const _st=window.scrollTo;window.scrollTo=function(x,y){try{const a=app();if(a){const yy=typeof x==='object'&&x?(x.top||0):(y||0);a.scrollTop=yy;}}catch(e){}try{return _st.apply(window,arguments);}catch(e){}};
/* gerçekten kayabilen bir alan yoksa parmak hareketi sayfayı oynatmasın */
const kayar=el=>{for(let e=el;e&&e!==document.body&&e.nodeType===1;e=e.parentElement){
  if(e.tagName==='INPUT'&&e.type==='range')return true;
  const c=getComputedStyle(e);
  if((c.overflowY==='auto'||c.overflowY==='scroll')&&e.scrollHeight>e.clientHeight+1)return true;
  if((c.overflowX==='auto'||c.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+1)return true;}
 return false;};
document.addEventListener('touchmove',ev=>{try{if(ev.touches&&ev.touches.length>1){ev.preventDefault();return;}if(!kayar(ev.target))ev.preventDefault();}catch(e){}},{passive:false});
/* iki parmakla yakınlaştırma (iOS) */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,ev=>{try{ev.preventDefault();}catch(e){}},{passive:false}));
/* her yeni ekranda başa dön */
if(typeof render==='function'){const _r=render;let son='';render=function(){const r=_r.apply(this,arguments);try{const k=(S&&S.ekran)+'|'+(S&&S.panel)+'|'+(S&&S.mod);if(k!==son){son=k;const a=app();if(a)a.scrollTop=0;}}catch(e){}return r;};}
})();
