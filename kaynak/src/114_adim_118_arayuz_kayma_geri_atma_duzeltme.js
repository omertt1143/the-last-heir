/* ================= ADIM 118: ARAYÜZ KAYMA / GERİ ATMA DÜZELTMESİ ================= */
(function(){
if(typeof window==='undefined'||window.__ui118||typeof document.createElement!=='function'||typeof window.scrollTo!=='function')return;window.__ui118=1;
const st=document.createElement('style');
st.textContent='html{overflow-y:scroll;scrollbar-gutter:stable;overflow-anchor:none}body{overflow-anchor:none}button,.tile,.chip,[data-a]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}.chip{min-height:46px}.tile{min-height:78px}#app{min-height:100vh}';
document.head.appendChild(st);
const sig=()=>{try{return [S.ekran,S.mod,S.panel,S.sehir,S.aw&&S.aw.tip,!!S.duello,!!S.savas,!!S.kusatma,!!S.enc,!!S.hikayeKart,!!S.mola,!!S.dugun,!!S.ruya,!!S.parsomen,!!S.olum,!!S.esirSecim,!!S.yerOlay].join('|');}catch(e){return '';}};
let last='';
const SEL='.win,.tx,.duelfs,.liste,.sec,.panel';
const _r=render;
render=function(){
 const _ap=document.getElementById('app');const y=window.scrollY||document.documentElement.scrollTop||(_ap&&_ap.scrollTop)||0,s=sig(),same=s===last;/* 190: #app kendi kaydığında onun konumu da korunur */
 const inner=[...document.querySelectorAll(SEL)].map(e=>e.scrollTop);
 const h=document.getElementById('app');if(same&&h&&y)h.style.minHeight=h.offsetHeight+'px';
 const r=_r.apply(this,arguments);
 last=s;
 if(same&&(y||inner.some(v=>v))){
  window.scrollTo(0,y);
  [...document.querySelectorAll(SEL)].forEach((e,i)=>{if(inner[i])e.scrollTop=inner[i];});
  requestAnimationFrame(()=>{window.scrollTo(0,y);const a=document.getElementById('app');if(a)a.style.minHeight='';});
 }
 return r;};
})();
