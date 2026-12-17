/* ================= ADIM 123: DÖNEM GÖRÜNÜMÜ (para birimi, takvim, başlangıç yılı) ================= */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.__donem123||typeof document.createTreeWalker!=='function')return;window.__donem123=1;
const D=window.DONEM;
D.al('d1550').meta.takvim='Anno Domini MDL \u00b7 H. 957';
D.al('d1550').meta.altyazi='Yetimden h\u00fck\u00fcmdara';
const ayar=()=>{try{const p=D.al();return {para:(p.para&&p.para.ad)||'ak\u00e7e',takvim:p.meta.takvim,alt:p.meta.altyazi};}catch(e){return {para:'ak\u00e7e'};}};
function boya(kok,a){
 const tw=document.createTreeWalker(kok,NodeFilter.SHOW_TEXT);const l=[];let n;while((n=tw.nextNode()))l.push(n);
 l.forEach(t=>{let v=t.nodeValue;if(!v)return;let w=v;
  if(a.para!=='ak\u00e7e')w=w.replace(/ak\u00e7e/g,a.para).replace(/Ak\u00e7e/g,a.para.charAt(0).toUpperCase()+a.para.slice(1));
  if(a.takvim)w=w.replace('Anno Domini MDL \u00b7 H. 957',a.takvim);
  if(a.alt)w=w.replace('Yetimden h\u00fck\u00fcmdara',a.alt);
  if(w!==v)t.nodeValue=w;});}
D.boya=function(){const a=ayar();if(a.para==='ak\u00e7e'&&(!a.takvim||a.takvim.indexOf('MDL')>=0)&&(!a.alt||a.alt==='Yetimden h\u00fck\u00fcmdara'))return;const k=document.getElementById('app');if(k)boya(k,a);document.querySelectorAll('.toast,#toast').forEach(e=>boya(e,a));};
const _r=render;render=function(){const r=_r.apply(this,arguments);try{D.boya();}catch(e){}return r;};
try{const _t=toast;toast=function(m){const r=_t.apply(this,arguments);try{setTimeout(D.boya,0);}catch(e){}return r;};}catch(e){}
/* başlangıç yılı pakettendir */
try{const _f=fresh;fresh=function(){const s=_f.apply(this,arguments);try{const y=D.al().meta.yil;if(typeof y==='number')s.yil0=y;}catch(e){}return s;};}catch(e){}
})();
