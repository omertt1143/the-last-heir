/* ================= ADIM 94: YENİ GİRİŞ EKRANI (savaş salonu + savaş masası) ================= */
(function(){
if(typeof window!=='undefined'&&window.__gr94)return;if(typeof window!=='undefined')window.__gr94=1;
const f=n=>(+n).toFixed(1);
const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
/* mum */
const MUM=(x,y,d,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><circle r="22" fill="url(#g9m)" class="g9fl" style="animation-delay:-${d}s"/><rect x="-1.6" y="0" width="3.2" height="12" rx="1" fill="#e8d8b0"/><path d="M0 -9Q-3.6 -2 0 1Q3.6 -2 0 -9Z" fill="#ffd27a" class="g9fl" style="animation-delay:-${d}s;transform-box:fill-box;transform-origin:50% 100%"/></g>`;
/* siluet (meclis) */
const KISI=(x,y,s,t)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#05090e"><ellipse cx="0" cy="-30" rx="7" ry="8.5"/><path d="M-16 0Q-16-20 -6-24H6Q16-20 16 0Z"/>${t?`<path d="M-9-34Q0-46 9-34Q0-30-9-34Z"/>`:''}</g>`;
/* gemi */
const GEMI=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="g9bob" style="animation-delay:-${d}s"><path d="M-9 0H9L6 4H-6Z" fill="#8a6420"/><path d="M0 0V-14" stroke="#c9a24a" stroke-width=".8"/><path d="M0-13Q7-8 5-2H0Z" fill="#e8d8b0"/><path d="M0-11Q-5-7 -4-2H0Z" fill="#d4c298"/></g></g>`;
/* asker grubu */
const ORDU=(x,y,n,s,renk)=>{let o='';for(let i=0;i<n;i++){const a=x+(i%6)*5*s+R(i+x)*2,b=y+Math.floor(i/6)*4.2*s;o+=`<g transform="translate(${f(a)} ${f(b)}) scale(${s*0.6})"><circle cy="-8" r="2.1" fill="${renk}"/><rect x="-2" y="-6" width="4" height="7" rx="1.2" fill="${renk}"/><path d="M3-10V2" stroke="#e8d8b0" stroke-width=".7"/></g>`;}return o;};
const HERO=()=>{
 let agac='';
 [[24,520],[50,540],[96,556]].forEach(()=>{});
 const soy=`<g opacity=".16" stroke="#9db4c8" stroke-width=".7" fill="none"><path d="M180 70V150M70 150H290M70 150V190M150 150V190M230 150V190M290 150V190M70 190V230M150 190V230M230 190V230M290 190V230"/>${[[60,190],[140,190],[220,190],[280,190],[60,230],[140,230],[220,230],[280,230],[170,50]].map(p=>`<rect x="${p[0]}" y="${p[1]-14}" width="20" height="16" rx="2" fill="#0b1622"/>`).join('')}</g>
 <g fill="#9db4c8" opacity=".14" font-family="Georgia,serif" font-style="italic"><text x="22" y="96" font-size="30">Family</text><text x="170" y="130" font-size="22">Family</text><text x="250" y="106" font-size="17">Princess</text><text x="30" y="300" font-size="13">Genealogia</text></g>`;
 const pencere=`<g transform="translate(262 330)"><path d="M0 120V30Q0-22 38-22Q76-22 76 30V120Z" fill="#0a131c" stroke="#2a3f52" stroke-width="2"/><path d="M6 118V32Q6-14 38-14Q70-14 70 32V118Z" fill="url(#g9w)" class="g9ay"/><path d="M38-14V118M6 50H70M6 84H70" stroke="#0a131c" stroke-width="2"/></g>`;
 const sutun=[18,340].map(x=>`<rect x="${x}" y="260" width="22" height="280" fill="#0c1823"/><rect x="${x-4}" y="250" width="30" height="12" fill="#13222f"/>`).join('');
 const meclis=KISI(36,500,1.5,1)+KISI(78,508,1.6,0)+KISI(120,500,1.4,1)+KISI(300,510,1.5,0);
 /* masa */
 const masa=`<path d="M-30 800L50 520H310L390 800Z" fill="url(#g9wd)"/><path d="M48 520H312L330 548H30Z" fill="#6a4a2a"/><path d="M30 548H330L384 770H-24Z" fill="url(#g9mp)"/><path d="M30 548H330L384 770H-24Z" fill="url(#g9tl)" opacity=".55"/>
  <g stroke="#2c4a5c" stroke-width="1" fill="none" opacity=".8"><path d="M50 600Q120 575 180 604T320 586"/><path d="M40 668Q130 636 200 672T350 650"/><path d="M26 730Q120 700 210 736T370 716"/><path d="M110 560Q130 620 96 700"/><path d="M250 560Q276 630 262 720"/><path d="M180 560Q196 640 170 740"/></g>
  ${ORDU(40,650,30,2.1,'#e0b84a')}${ORDU(236,676,30,2.2,'#c0382e')}${ORDU(136,612,18,1.7,'#8aa4c0')}${ORDU(64,722,18,1.8,'#e0b84a')}${ORDU(262,730,12,1.7,'#c0382e')}
  ${GEMI(310,620,2.4,0)}${GEMI(326,690,2.8,1.2)}${GEMI(30,610,2.4,2.1)}${GEMI(150,750,2.6,.7)}${GEMI(330,752,2.2,1.6)}
  <path d="M-24 770H384L398 800H-38Z" fill="#2a1a0e"/><path d="M-24 770H384" stroke="#c9a24a" stroke-width="2.4"/>`;
 return `<svg class="g2cv g9hero" viewBox="0 0 360 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 <linearGradient id="g9b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1824"/><stop offset=".45" stop-color="#0f2030"/><stop offset=".75" stop-color="#0a141d"/><stop offset="1" stop-color="#05090e"/></linearGradient>
 <radialGradient id="g9m"><stop offset="0" stop-color="#ffcf70" stop-opacity=".75"/><stop offset=".4" stop-color="#ff9a3a" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient>
 <linearGradient id="g9w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a8fa8"/><stop offset=".6" stop-color="#33566e"/><stop offset="1" stop-color="#16303f"/></linearGradient>
 <linearGradient id="g9wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3018"/><stop offset="1" stop-color="#1a0f08"/></linearGradient>
 <linearGradient id="g9mp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8a8e"/><stop offset=".35" stop-color="#3f5a64"/><stop offset="1" stop-color="#1b2e38"/></linearGradient>
 <radialGradient id="g9tl" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#ffd890" stop-opacity=".5"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
 </defs><rect width="360" height="780" fill="url(#g9b)"/>${soy}${sutun}${pencere}
 <ellipse cx="300" cy="420" rx="120" ry="160" fill="#8ab8d8" opacity=".05" class="g9ay"/>
 <rect y="260" width="360" height="300" fill="#0a1218" opacity=".28"/>${meclis}
 ${MUM(70,400,0,1.4)}${MUM(190,360,1.1,1)}${MUM(320,520,2.2,1.2)}${MUM(24,470,.6,1)}
 ${masa}${MUM(180,560,.4,1.5)}${MUM(96,540,1.6,1)}${MUM(264,548,2.4,1)}
 <rect width="360" height="780" fill="url(#g9v)"/><defs><radialGradient id="g9v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs></svg>`;};
if(typeof window!=='undefined')window.__g9HERO=HERO;
/* taçlı mühür */
const EMB=`<svg class="g2tug g9mb" viewBox="0 0 110 124"><defs><radialGradient id="g9t" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#2f9aa0"/><stop offset=".55" stop-color="#0f5a66"/><stop offset="1" stop-color="#07323c"/></radialGradient><linearGradient id="g9g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#d4a640"/><stop offset="1" stop-color="#7a5418"/></linearGradient><radialGradient id="g9r" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#d4382e"/><stop offset="1" stop-color="#6a1018"/></radialGradient></defs>
<path d="M30 34L26 8 40 20 55 2 70 20 84 8 80 34Z" fill="url(#g9g)" stroke="#5a3a0a" stroke-width="1.2" stroke-linejoin="round"/><path d="M32 30H78V38H32Z" fill="url(#g9r)" stroke="#5a3a0a" stroke-width="1"/><circle cx="55" cy="4" r="3" fill="#fff0b0"/><circle cx="26" cy="8" r="2.4" fill="#fff0b0"/><circle cx="84" cy="8" r="2.4" fill="#fff0b0"/>
<circle cx="55" cy="78" r="42" fill="url(#g9g)"/><circle cx="55" cy="78" r="37" fill="#1a1006"/><circle cx="55" cy="78" r="34" fill="url(#g9t)"/><circle cx="55" cy="78" r="34" fill="none" stroke="#fff0b0" stroke-width=".8" opacity=".6"/>
<g fill="none" stroke="url(#g9g)" stroke-width="2.6" stroke-linecap="round"><path d="M55 52V104"/><path d="M44 62Q55 54 66 62"/><path d="M40 78Q55 68 70 78"/><path d="M44 94Q55 102 66 94"/><path d="M36 66Q34 78 40 90M74 66Q76 78 70 90"/></g><circle cx="55" cy="52" r="3.4" fill="url(#g9g)"/>
<ellipse cx="42" cy="62" rx="12" ry="7" fill="#fff" opacity=".18" transform="rotate(-30 42 62)"/></svg>`;
const CSS=`:root{--bg:#08131d;--hdr:#6e1a2a;--teal:#2f9aa0}.g9hero{animation:g9kam 24s ease-in-out infinite alternate;transform-origin:50% 40%}@keyframes g9kam{from{transform:scale(1)}to{transform:scale(1.06) translateY(-6px)}}
.g9fl{animation:g9f 1.7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 90%}@keyframes g9f{0%{opacity:.7;transform:scale(.92) skewX(-3deg)}50%{opacity:1;transform:scale(1.06) skewX(2deg)}100%{opacity:.82;transform:scale(.97) skewX(-2deg)}}
.g9ay{animation:g9a 7s ease-in-out infinite alternate}@keyframes g9a{from{opacity:.75}to{opacity:1}}
.g9bob{animation:g9b 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes g9b{50%{transform:translateY(-1.6px) rotate(2deg)}}
.giris.g2:not(.ic){position:relative;min-height:100vh;min-height:100dvh;background:#05090e}
.giris.g2:not(.ic) .g2hero{position:absolute;inset:0;height:auto;min-height:0;border:0;overflow:hidden}
.giris.g2:not(.ic) .g2hero::after{background:linear-gradient(180deg,rgba(5,9,14,.15),rgba(5,9,14,0) 40%,rgba(5,9,14,.35))}
.giris.g2:not(.ic) .g2baslik{top:max(26px,env(safe-area-inset-top,0px) + 14px);bottom:auto}
.giris.g2:not(.ic) .g2tw{width:104px;height:118px;margin:0 auto 4px}
.giris.g2:not(.ic) .g2tw .g2tug{width:96px!important;height:108px!important;filter:drop-shadow(0 6px 14px rgba(0,0,0,.8)) drop-shadow(0 0 16px rgba(47,154,160,.35));animation:g9mb 5s ease-in-out infinite}
@keyframes g9mb{50%{transform:translateY(-3px);filter:drop-shadow(0 8px 16px rgba(0,0,0,.8)) drop-shadow(0 0 26px rgba(70,190,196,.6))}}
.giris.g2:not(.ic) .g2ha{display:none}
.giris.g2:not(.ic) .g2baslik h1{font-size:40px;letter-spacing:1px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.9))}
.giris.g2:not(.ic) .g2alt{color:#f0d890;font-size:13px;letter-spacing:.8px;text-shadow:0 2px 6px #000}.giris.g2:not(.ic) .g2yil{color:#e8d8b0;font-size:12.5px;text-shadow:0 2px 6px #000}
.giris.g2:not(.ic) .g2menu{position:relative;z-index:5;margin-top:272px;padding:0;align-items:center;gap:8px}
.giris.g2:not(.ic) .g2izgara{display:flex;flex-direction:column;gap:8px;width:100%;align-items:center}
.giris.g2:not(.ic) .g2btn{position:relative;width:78%;max-width:330px;height:46px;padding:0 24px;border:0;border-radius:0;background:linear-gradient(#e8c25a,#8a6420);clip-path:polygon(0 50%,15px 0,calc(100% - 15px) 0,100% 50%,calc(100% - 15px) 100%,15px 100%);display:flex;flex-direction:row;align-items:center;justify-content:center;gap:0;box-shadow:none;overflow:visible;filter:none;color:#f6e3b0}
.giris.g2:not(.ic) .g2btn::before{content:'';position:absolute;inset:2px;background:linear-gradient(#7a1f30,#4a1020 60%,#3a0c18);clip-path:polygon(0 50%,14px 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,14px 100%);z-index:0}
.giris.g2:not(.ic) .g2btn::after{content:'';position:absolute;inset:5px;border:1px solid rgba(232,194,90,.45);background:none;clip-path:polygon(0 50%,13px 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,13px 100%);z-index:1;animation:none;transform:none;opacity:1;width:auto;height:auto;top:5px;left:5px}
.giris.g2:not(.ic) .g2btn>*{position:relative;z-index:2}
.giris.g2:not(.ic) .g2ic{position:absolute;left:26px;width:auto;height:auto;flex:none;background:none;border:0;font-size:19px;color:#e8c25a;filter:drop-shadow(0 1px 2px #000)}
.giris.g2:not(.ic) .g2btn b,.giris.g2:not(.ic) .g2m b{font-family:Cinzel,'Palatino Linotype',Georgia,serif;font-size:18px;color:#f6e3b0;letter-spacing:.4px;text-shadow:0 2px 4px #000}
.giris.g2:not(.ic) .g2m{align-items:center;text-align:center}.giris.g2:not(.ic) .g2m small{font-size:11px;color:#d8b8b0;opacity:.9}
.giris.g2:not(.ic) .g2btn.yeni.bas{background:linear-gradient(#fff0b0,#c99a34);height:56px}.giris.g2:not(.ic) .g2btn.yeni.bas::before{background:linear-gradient(#a02a3e,#661528 60%,#4a0e1c)}
.giris.g2:not(.ic) .g2btn.yeni.bas .g2m b{color:#fff0b0;font-size:22px}.giris.g2:not(.ic) .g2btn.yeni.bas .g2ic{background:none;color:#fff0b0}
.giris.g2:not(.ic) .g2btn:active{filter:brightness(1.25)}
.giris.g2:not(.ic) .g2btn.devam{height:auto;min-height:78px;padding:10px 30px}.giris.g2:not(.ic) .g2btn.devam .g2m{line-height:1.2;gap:2px}.giris.g2:not(.ic) .g2btn.devam .g2m b{font-size:19px}.giris.g2:not(.ic) .g2btn.devam .g2m span,.giris.g2:not(.ic) .g2btn.devam .g2m small,.giris.g2:not(.ic) .g2btn.devam .g2m em{font-size:12px;line-height:1.2}.giris.g2:not(.ic) .g2btn.devam .g2por{display:none}
.giris.g2:not(.ic) .g2dip{margin-top:auto;position:relative;z-index:5;color:#a8b4bc;text-shadow:0 1px 3px #000}
.giris.g2:not(.ic) .g2ust{z-index:6}
html[data-fx="d"] .g9hero,html[data-fx="d"] .g9fl,html[data-fx="d"] .g9bob{animation:none!important}
@media (prefers-reduced-motion:reduce){.g9hero,.g9fl,.g9bob,.g9mb{animation:none!important}}`;
if(typeof document!=='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='g94css';st.textContent=CSS;document.head.appendChild(st);}
const _e=ekranBaslangic;
ekranBaslangic=function(){let h=_e.apply(this,arguments);
 try{h=h.replace(/<svg class="g2cv lg-hero"[\s\S]*?<\/svg>(?=<div class="g2isik">)/,HERO());
  h=h.replace(/<svg class="g2tug"[\s\S]*?<\/svg>/,EMB);}catch(e){}
 return h;};
})();