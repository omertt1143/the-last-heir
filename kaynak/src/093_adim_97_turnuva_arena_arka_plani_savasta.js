/* ================= ADIM 97: TURNUVA/ARENA ARKA PLANI, SAVAŞTA KIZARMA, PANELDE TEKRAR EDEN METİN ================= */
(function(){
if(typeof window!=='undefined'&&window.__gs97)return;if(typeof window!=='undefined')window.__gs97=1;
const RR=i=>{const x=Math.sin(i*57.3+9.1)*43758.5;return x-Math.floor(x);};
const RENK=['#c0392b','#2e6fa8','#d4a017','#3a8a4a','#8a3a8a','#e8e0d0','#d46a1a'];
function kisi(x,y,sc,i,kol){const c=RENK[i%RENK.length],tn=['#e0b48c','#c99a72','#b07f58','#d8a983'][(i*3)%4],d=(RR(i)*0.6).toFixed(2),t=(0.5+RR(i+5)*0.4).toFixed(2);
 return `<g transform="translate(${x} ${y}) scale(${sc})"><g class="ar-z" style="animation-duration:${t}s;animation-delay:-${d}s"><path d="M-9 0Q-9-15 0-17Q9-15 9 0Z" fill="${c}"/><circle cy="-23" r="6.2" fill="${tn}"/><path d="M-6.4-25Q0-33 6.4-25Q0-28-6.4-25Z" fill="#2a1a10" opacity=".85"/>${kol?`<path d="M-8-11L-15-29M8-11L15-29" stroke="${tn}" stroke-width="3.2" stroke-linecap="round" class="ar-k"/>`:''}</g></g>`;}
function bayrak(x,y,c,i){return `<g transform="translate(${x} ${y})"><rect x="-1.2" y="0" width="2.4" height="62" fill="#5a3a1a"/><path d="M1 2H34L28 12L34 22H1Z" fill="${c}" class="ar-b" style="animation-delay:-${i*.4}s;transform-box:fill-box;transform-origin:0 50%"/></g>`;}
function arenaSVG(){let tr='',on='';
 for(let r=0;r<4;r++){const y=210+r*34;tr+=`<path d="M0 ${y+16}H360V${y+34}H0Z" fill="#8a6a42" opacity=".95"/><path d="M0 ${y+16}H360" stroke="#5a4222" stroke-width="2"/>`;for(let i=0;i<24;i++){const x=8+i*15.2+(r%2?7:0)+RR(i+r*30)*3;tr+=kisi(x,y+14,0.62+r*0.07,i+r*11,(i+r)%3!==0);}}
 on=bayrak(30,120,RENK[0],0)+bayrak(110,100,RENK[1],1)+bayrak(250,100,RENK[2],2)+bayrak(330,120,RENK[3],3);
 return `<svg class="ar" viewBox="0 0 360 780" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="arS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a86c4"/><stop offset=".5" stop-color="#a8cce8"/><stop offset="1" stop-color="#f0d8a8"/></linearGradient><linearGradient id="arF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8935a"/><stop offset="1" stop-color="#6a4a24"/></linearGradient><radialGradient id="arV" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient></defs>
 <rect width="360" height="780" fill="url(#arS)"/><circle cx="300" cy="70" r="28" fill="#fff6d0" opacity=".9"/><g fill="#fff" opacity=".7"><ellipse cx="70" cy="70" rx="40" ry="10"/><ellipse cx="110" cy="62" rx="30" ry="9"/><ellipse cx="220" cy="100" rx="36" ry="9"/></g>
 <path d="M0 190Q180 160 360 190V250H0Z" fill="#6a4a2a"/>${on}${tr}
 <rect y="340" width="360" height="440" fill="url(#arF)"/><ellipse cx="180" cy="600" rx="200" ry="150" fill="#d0aa6c" opacity=".55"/><path d="M0 346H360" stroke="#3a2a14" stroke-width="5"/><path d="M0 350H360" stroke="#e8d8a8" stroke-width="2" stroke-dasharray="10 8" opacity=".6"/>
 <rect width="360" height="780" fill="url(#arV)"/></svg>`;}
const CSS=`.fs-arena2{position:absolute;inset:0;overflow:hidden;z-index:0}.fs-arena2 .ar{position:absolute;inset:0;width:100%;height:100%}
.ar-z{animation:arz .55s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes arz{from{transform:translateY(0)}to{transform:translateY(-6px)}}
.ar-k{animation:ark .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes ark{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.ar-b{animation:arb 1.4s ease-in-out infinite alternate}@keyframes arb{from{transform:skewY(-5deg)}to{transform:skewY(6deg)}}
.fs-arena2.ckh .ar-z{animation-duration:.26s!important}
.g-gizle .olay{display:none!important}
.duelfs .dmesaj,.duelfs .dad2,.duelfs .dust{text-shadow:0 2px 5px #000,0 0 12px #000}.duelfs .dmesaj{background:rgba(0,0,0,.35);border-radius:10px;padding:2px 10px;display:inline-block}
@media (prefers-reduced-motion:reduce){.ar-z,.ar-k,.ar-b{animation:none!important}}`;
if(typeof document!=='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='gs97css';st.textContent=CSS;document.head.appendChild(st);}
let _ar=null;
/* turnuva ve arena düellosu: gündüz stadyum, tezahürat yapan seyirciler */
const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);try{const d=S.duello;
  if(d&&!d.bitti&&(d.tip==='turnuva'||d.tip==='arena')){const i0=h.indexOf('<div class="fsarka'),i1=h.indexOf('<div class="dust">');if(i0>=0&&i1>i0){_ar=_ar||arenaSVG();const hype=d.faz==='sonuc'&&d.anim&&(d.anim.vur||d.anim.yedi);h=h.slice(0,i0)+`<div class="fsarka fs-arena2${hype?' ckh':''}" aria-hidden="true">${_ar}</div>\n `+h.slice(i1);}}}catch(e){if(window.console)console.error('gs97',e);}return h;};
/* ordu savaşı: asker kaybettikçe/moral düştükçe kenarlar kızarır */
const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);try{const sv=S.savas;if(sv&&!sv.bitti){const k=Math.max(0,Math.min(1,(60-S.asker.moral)/60)),yedi=sv.faz==='sonuc'&&sv.son&&sv.son.bk>0?sv.son.id:'';
  h=h.replace('<div class="duelfs svfs">',`<div class="duelfs svfs"><div class="dkir ${k>.6?'kri':''} ${yedi?'dkf':''}" style="--k:${Math.pow(k,1.3).toFixed(2)}" data-k="${yedi}"></div>`);}}catch(e){}return h;};
/* şehir panelinde her seferinde tekrarlanan giriş metnini gizle */
function esitle(){try{if(typeof document==='undefined'||!document.body||!S)return;const gen=!!(S.son&&/Para kazanmak için atölyede/.test(S.son.metin||''));document.body.classList.toggle('g-gizle',!!S.panel&&gen);}catch(e){}}
const _r=render;render=function(){const r=_r.apply(this,arguments);esitle();return r;};
})();