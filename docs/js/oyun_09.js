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
.giris.g2:not(.ic) .g2alt{color:#f0d890;font-size:13px;letter-spacing:.8px;text-shadow:0 2px 6px #000}.giris.g2:not(.ic) .g2yil{color:#e8d8b0;font-size:13px;text-shadow:0 2px 6px #000}
.giris.g2:not(.ic) .g2menu{position:relative;z-index:5;margin-top:272px;padding:0;align-items:center;gap:8px}
.giris.g2:not(.ic) .g2izgara{display:flex;flex-direction:column;gap:8px;width:100%;align-items:center}
.giris.g2:not(.ic) .g2btn{position:relative;width:78%;max-width:330px;height:46px;padding:0 24px;border:0;border-radius:0;background:linear-gradient(#e8c25a,#8a6420);clip-path:polygon(0 50%,15px 0,calc(100% - 15px) 0,100% 50%,calc(100% - 15px) 100%,15px 100%);display:flex;flex-direction:row;align-items:center;justify-content:center;gap:0;box-shadow:none;overflow:visible;filter:none;color:#f6e3b0}
.giris.g2:not(.ic) .g2btn::before{content:'';position:absolute;inset:2px;background:linear-gradient(#7a1f30,#4a1020 60%,#3a0c18);clip-path:polygon(0 50%,14px 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,14px 100%);z-index:0}
.giris.g2:not(.ic) .g2btn::after{content:'';position:absolute;inset:5px;border:1px solid rgba(232,194,90,.45);background:none;clip-path:polygon(0 50%,13px 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,13px 100%);z-index:1;animation:none;transform:none;opacity:1;width:auto;height:auto;top:5px;left:5px}
.giris.g2:not(.ic) .g2btn>*{position:relative;z-index:2}
.giris.g2:not(.ic) .g2ic{position:absolute;left:26px;width:auto;height:auto;flex:none;background:none;border:0;font-size:19px;color:#e8c25a;filter:drop-shadow(0 1px 2px #000)}
.giris.g2:not(.ic) .g2btn b,.giris.g2:not(.ic) .g2m b{font-family:Cinzel,'Palatino Linotype',Georgia,serif;font-size:19px;color:#f6e3b0;letter-spacing:.4px;text-shadow:0 2px 4px #000}
.giris.g2:not(.ic) .g2m{align-items:center;text-align:center}.giris.g2:not(.ic) .g2m small{font-size:11px;color:#d8b8b0;opacity:.9}
.giris.g2:not(.ic) .g2btn.yeni.bas{background:linear-gradient(#fff0b0,#c99a34);height:56px}.giris.g2:not(.ic) .g2btn.yeni.bas::before{background:linear-gradient(#a02a3e,#661528 60%,#4a0e1c)}
.giris.g2:not(.ic) .g2btn.yeni.bas .g2m b{color:#fff0b0;font-size:22px}.giris.g2:not(.ic) .g2btn.yeni.bas .g2ic{background:none;color:#fff0b0}
.giris.g2:not(.ic) .g2btn:active{filter:brightness(1.25)}
.giris.g2:not(.ic) .g2btn.devam{height:auto;min-height:78px;padding:10px 30px}.giris.g2:not(.ic) .g2btn.devam .g2m{line-height:1.2;gap:2px}.giris.g2:not(.ic) .g2btn.devam .g2m b{font-size:19px}.giris.g2:not(.ic) .g2btn.devam .g2m span,.giris.g2:not(.ic) .g2btn.devam .g2m small,.giris.g2:not(.ic) .g2btn.devam .g2m em{font-size:13px;line-height:1.2}.giris.g2:not(.ic) .g2btn.devam .g2por{display:none}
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
/* ================= ADIM 96: ARKA SOKAK DÖVÜŞÜ — çıplak yumruk, morluk, kan, ekran kızarması ================= */
(function(){
if(typeof window!=='undefined'&&window.__sk96)return;if(typeof window!=='undefined')window.__sk96=1;
const KEL=[[/Kılıcın/g,'Yumruğun'],[/kılıcın/g,'yumruğun'],[/Kılıç/g,'Yumruk'],[/kılıç/g,'yumruk'],[/kalkanla/g,'koluyla'],[/Kalkanla/g,'Koluyla'],[/Kalkanı/g,'Kolunu'],[/kalkanı/g,'kolunu'],[/kalkan/g,'kol'],[/Kalkan/g,'Kol']];
const fix=h=>KEL.reduce((a,[r,t])=>a.replace(r,t),h);
/* sokak dövüşünde silah/zırh cezası yok: iki yumruk, iki bandajlı el */
const _db=duelloBaslat;duelloBaslat=function(o){const r=_db.apply(this,arguments);try{const d=S.duello;if(d&&d.tip==='sokak'){const g=clamp(Math.round(10-S.beceri.dovus/150),5,10)+(o.ek||0)+1;d.kalan=d.gerek=g;d.silahsiz=false;d.zirhsiz=false;d.yumruk=true;}}catch(e){}return r;};
function yumrukSVG(d){
 const h=d.faz==='sonuc'&&d.anim?d.anim.h:d.hamle,r=tohum('rakip'+d.ad);
 const ten=['#e0b48c','#c99a72','#b07f58','#d8a983'][(r>>>0)%4],pant=['#3a3226','#2a2e3a','#4a2a22','#2e3a2a'][(r>>>3)%4],sac=['#1a1008','#2a1a10','#3a2a18','#0e0a08'][(r>>>5)%4];
 const hr=Math.max(0,Math.min(1,1-d.kalan/Math.max(1,d.gerek)));
 const el=(cx,cy)=>`<g><circle cx="${cx}" cy="${cy}" r="13" fill="#efe6d2" stroke="#b8a888" stroke-width="1.5"/><path d="M${cx-11} ${cy-4}H${cx+11}M${cx-12} ${cy+1}H${cx+12}M${cx-10} ${cy+6}H${cx+10}" stroke="#b8a888" stroke-width="1.3"/><path d="M${cx-9} ${cy-10}Q${cx} ${cy-14} ${cx+9} ${cy-10}" stroke="#c9b888" stroke-width="2" fill="none"/>${hr>.45?`<circle cx="${cx+3}" cy="${cy+2}" r="3.2" fill="#a01a14" opacity=".75"/>`:''}</g>`;
 const kol=(sx,sy,hx,hy)=>`<path d="M${sx} ${sy} Q${(sx+hx)/2+(hx<150?-10:10)} ${(sy+hy)/2} ${hx} ${hy}" stroke="${ten}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M${sx} ${sy} Q${(sx+hx)/2+(hx<150?-10:10)} ${(sy+hy)/2} ${hx} ${hy}" stroke="#000" stroke-opacity=".12" stroke-width="3" stroke-linecap="round" fill="none" transform="translate(5 3)"/>${el(hx,hy)}`;
 const _Q=(DONEM.al().dovus.poz.yumruk[h]||DONEM.al().dovus.poz.yumruk.acik)({kol});let kollar=_Q.kollar||'',bas=_Q.bas||0;
 const yara=(a,b)=>hr>a?`opacity="${Math.min(.85,(hr-a)/(b-a)*.85+.15)}"`:'opacity="0"';
 const yuz=`<g transform="translate(0 ${bas}) rotate(${h==='acik'?8:0} 150 100)"><circle cx="150" cy="100" r="30" fill="${ten}"/>
  <path d="M120 92Q122 64 150 62Q178 64 180 92Q168 78 150 78Q132 78 120 92Z" fill="${sac}"/>
  <path d="M128 92 L142 96 M172 92 L158 96" stroke="#1a1008" stroke-width="4" stroke-linecap="round"/>
  <circle cx="139" cy="101" r="3" fill="#1a1008"/><circle cx="161" cy="101" r="3" fill="#1a1008"/>
  <path d="M150 102Q146 112 150 114" stroke="#000" stroke-opacity=".3" stroke-width="2" fill="none"/>
  <path d="M134 116 Q150 110 166 116 Q160 132 150 134 Q140 132 134 116Z" fill="${sac}" opacity=".55"/>
  ${h==='acik'?'<ellipse cx="150" cy="124" rx="6" ry="4" fill="#4a0e0a"/>':'<path d="M142 124 Q150 127 158 124" stroke="#4a1a10" stroke-width="2.5" fill="none"/>'}
  <ellipse cx="163" cy="100" rx="11" ry="9" fill="#5a2a6a" ${yara(.2,.6)}/><ellipse cx="163" cy="101" rx="8" ry="6" fill="#2a1030" ${yara(.55,.9)}/>
  <ellipse cx="136" cy="112" rx="9" ry="7" fill="#3a3a7a" ${yara(.3,.8)}/><ellipse cx="158" cy="116" rx="6" ry="4" fill="#6a2a4a" ${yara(.15,.5)}/>
  <path d="M148 104 Q146 116 149 122" stroke="#b01810" stroke-width="3" fill="none" stroke-linecap="round" ${yara(.3,.45)}/>
  <path d="M153 124 Q156 134 154 142" stroke="#b01810" stroke-width="3" fill="none" stroke-linecap="round" ${yara(.5,.65)}/>
  <path d="M130 90 L142 88" stroke="#b01810" stroke-width="3" stroke-linecap="round" ${yara(.7,.85)}/><circle cx="133" cy="97" r="2.4" fill="#b01810" ${yara(.7,.85)}/>
  ${hr>.8?'<path d="M166 108 Q172 122 168 134" stroke="#b01810" stroke-width="3" fill="none" ${""}/>':''}</g>`;
 const ok=HAMLE2[h]&&HAMLE2[h].k==='sal'?(h==='sol'?`<path class="dok" d="M60 160 L10 160 M10 160 L30 142 M10 160 L30 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:h==='sag'?`<path class="dok" d="M240 160 L290 160 M290 160 L270 142 M290 160 L270 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:`<path class="dok" d="M150 -30 L150 10 M150 10 L132 -8 M150 10 L168 -8" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`):'';
 const gogus=`<path d="M112 134 Q150 122 188 134 L178 242 L122 242Z" fill="${ten}"/><path d="M150 138V232" stroke="#000" stroke-opacity=".18" stroke-width="2.4"/><path d="M122 160Q136 176 150 166Q164 176 178 160" stroke="#000" stroke-opacity=".2" stroke-width="2.4" fill="none"/><path d="M130 188H170M132 208H168" stroke="#000" stroke-opacity=".16" stroke-width="2.2"/>
  <path d="M128 150 Q150 158 172 150" stroke="#000" stroke-opacity=".1" stroke-width="6" fill="none"/>
  <ellipse cx="136" cy="168" rx="12" ry="8" fill="#5a2a6a" ${yara(.25,.7)}/><ellipse cx="170" cy="196" rx="11" ry="8" fill="#3a3a7a" ${yara(.4,.85)}/>
  <path d="M130 176 l10 4 M134 172 l9 6 M168 150 l-8 6" stroke="#a01a14" stroke-width="2.6" stroke-linecap="round" ${yara(.45,.6)}/><path d="M146 200 Q150 214 147 226" stroke="#b01810" stroke-width="3" fill="none" stroke-linecap="round" ${yara(.65,.8)}/>
  <rect x="122" y="224" width="56" height="12" rx="3" fill="#7a5a32"/><path d="M122 230H178" stroke="#4a3418" stroke-width="2"/>`;
 return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet"><ellipse cx="150" cy="330" rx="90" ry="12" fill="#000" opacity=".35"/>
 <path d="M126 236 L112 326 L134 326 L148 244 M174 236 L188 326 L166 326 L152 244" fill="${pant}" stroke="#1a1008" stroke-width="2"/><path d="M108 322 h30 v8 h-34Z M162 322 h30 l4 8 h-34Z" fill="${ten}"/><rect x="140" y="122" width="20" height="16" fill="${ten}"/>
 ${gogus}${kollar}${yuz}${ok}</svg>`;}
const _rs=rakipSVG;rakipSVG=function(d){try{if(d&&d.tip==='sokak')return yumrukSVG(d);}catch(e){if(window.console)console.error('sk96',e);}return _rs.apply(this,arguments);};

/* yeraltı dövüş çukuru: zıplayan seyirciler, meşaleler */
const RR=i=>{const x=Math.sin(i*91.3+17.7)*43758.5;return x-Math.floor(x);};
function seyirci(x,y,sc,i,kol){const bw=['#1a0c08','#22100a','#160a08','#2a140c'][i%4],cl=['#6a2a1a','#3a4a5a','#5a4a2a','#4a2a4a'][i%4],d=(RR(i)*0.6).toFixed(2),t=(0.45+RR(i+7)*0.35).toFixed(2);
 return `<g transform="translate(${x} ${y}) scale(${sc})"><g class="ck-z" style="animation-duration:${t}s;animation-delay:-${d}s"><path d="M-9 0Q-9-16 0-18Q9-16 9 0Z" fill="${bw}"/><circle cy="-24" r="6.4" fill="${bw}"/><path d="M-9 0Q-9-16 0-18Q9-16 9 0Z" fill="${cl}" opacity=".35"/><circle cx="-2" cy="-24" r="6" fill="#f0a060" opacity=".12"/>${kol?`<path d="M-8-12L-15-30M8-12L15-30" stroke="${bw}" stroke-width="3.4" stroke-linecap="round" class="ck-k"/><circle cx="-15" cy="-31" r="2.6" fill="${bw}"/><circle cx="15" cy="-31" r="2.6" fill="${bw}"/>`:`<path d="M-8-12L-12-2M8-12L12-2" stroke="${bw}" stroke-width="3.4" stroke-linecap="round"/>`}</g></g>`;}
function mesale(x,y,i){return `<g transform="translate(${x} ${y})"><circle r="60" fill="url(#ckg)" class="ck-f" style="animation-delay:-${i*.7}s"/><rect x="-3" y="0" width="6" height="40" fill="#3a2010"/><path d="M-9 0Q-12-18 0-34Q12-18 9 0Z" fill="#ff9a30" class="ck-f" style="animation-delay:-${i*.7}s;transform-box:fill-box;transform-origin:50% 100%"/><path d="M-4 0Q-5-10 0-20Q5-10 4 0Z" fill="#ffe08a"/></g>`;}
function cukurSVG(){let arka='',yan='';
 for(let i=0;i<26;i++){const x=10+i*14+RR(i+3)*6,y=250+(i%3)*14;arka+=seyirci(x,y,0.78,i,i%3!==0);}
 for(let i=0;i<9;i++){const x=20+i*40+RR(i+40)*12,y=330+(i%2)*10;arka+=seyirci(x,y,1.0,i+30,i%2===0);}
 [[22,560],[64,620],[18,700]].forEach(([x,y],i)=>yan+=seyirci(x,y,1.9,i+60,true));
 [[338,570],[300,640],[344,710]].forEach(([x,y],i)=>yan+=seyirci(x,y,1.9,i+70,true));
 let tas='';for(let r=0;r<9;r++)for(let c=0;c<7;c++){tas+=`<rect x="${c*56-(r%2?28:0)}" y="${r*34}" width="54" height="32" fill="#fff" opacity="${(.015+RR(r*7+c)*.03).toFixed(3)}"/>`;}
 return `<svg class="ck" viewBox="0 0 360 780" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ckb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060304"/><stop offset=".35" stop-color="#1c0c08"/><stop offset=".7" stop-color="#2e170c"/><stop offset="1" stop-color="#140a06"/></linearGradient><radialGradient id="ckg"><stop offset="0" stop-color="#ffb050" stop-opacity=".65"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient><radialGradient id="ckz" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7a5a36"/><stop offset="1" stop-color="#3a2410"/></radialGradient></defs>
 <rect width="360" height="780" fill="url(#ckb)"/>${tas}
 <path d="M0 230Q180 190 360 230V300H0Z" fill="#0a0504" opacity=".7"/>
 ${mesale(40,150,0)}${mesale(320,160,1)}${mesale(180,110,2)}
 ${arka}
 <ellipse cx="180" cy="590" rx="190" ry="170" fill="url(#ckz)" opacity=".9"/><ellipse cx="180" cy="590" rx="190" ry="170" fill="none" stroke="#2a180a" stroke-width="10"/><ellipse cx="180" cy="590" rx="178" ry="158" fill="none" stroke="#a07a40" stroke-width="2.4" stroke-dasharray="14 8" opacity=".7"/>
 <g fill="#5a0e0a" opacity=".5"><ellipse cx="120" cy="640" rx="22" ry="6"/><ellipse cx="240" cy="560" rx="16" ry="5"/><ellipse cx="200" cy="690" rx="26" ry="7"/></g>
 <rect y="740" width="360" height="40" fill="#0a0504" opacity=".7"/>${yan}
 <rect width="360" height="780" fill="url(#ckv)"/><defs><radialGradient id="ckv" cx=".5" cy=".55" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs></svg>`;}
const CUKUR_CSS=`.fs-cukur{position:absolute;inset:0;overflow:hidden;z-index:0}.fs-cukur .ck{position:absolute;inset:0;width:100%;height:100%}
.ck-z{animation:ckz .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes ckz{from{transform:translateY(0)}to{transform:translateY(-9px)}}
.ck-k{animation:ckk .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes ckk{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
.ck-f{animation:ckf 1.3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes ckf{0%{opacity:.7;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}100%{opacity:.82;transform:scale(.98)}}
.fs-cukur.ckh .ck-z{animation-duration:.28s!important}.fs-cukur.ckh .ck-z{filter:brightness(1.35)}
@media (prefers-reduced-motion:reduce){.ck-z,.ck-k,.ck-f{animation:none!important}}`;
if(typeof document!=='undefined'&&document.head&&document.createElement){const st2=document.createElement('style');st2.id='ck96css';st2.textContent=CUKUR_CSS;document.head.appendChild(st2);}
let _ck=null;
/* ekran kızarması: canın azaldıkça kenarlar kızarır, vurulunca flaş */
const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);try{const d=S.duello;if(!d)return h;
  if(d.yumruk||d.tip==='sokak')h=fix(h).replace('Saldırıyı doğru bloklarsan','Yumruğu doğru bloklarsan');
  if(d.tip==='sokak'||d.yumruk){const i0=h.indexOf('<div class="fsarka'),i1=h.indexOf('<div class="dust">');if(i0>=0&&i1>i0){_ck=_ck||cukurSVG();const hype=d.faz==='sonuc'&&d.anim&&(d.anim.vur||d.anim.yedi);h=h.slice(0,i0)+`<div class="fsarka fs-cukur${hype?' ckh':''}" aria-hidden="true">${_ck}</div>\n `+h.slice(i1);}}
  if(!d.bitti){const k=Math.max(0,Math.min(1,1-d.can/Math.max(1,d.canMax))),yedi=d.faz==='sonuc'&&d.anim&&d.anim.yedi?d.anim.id:'';
   h=h.replace('<div class="duelfs">',`<div class="duelfs"><div class="dkir ${k>.6?'kri':''} ${yedi?'dkf':''}" style="--k:${Math.pow(k,1.5).toFixed(2)}" data-k="${yedi}"></div>`);}}catch(e){if(window.console)console.error('sk96h',e);}return h;};
if(typeof document!=='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='sk96css';st.textContent=`.dkir{position:fixed!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;margin:0!important;pointer-events:none;z-index:30;box-shadow:inset 0 0 calc(var(--k)*220px) calc(var(--k)*70px) rgba(230,10,10,calc(var(--k)*1.1));background:radial-gradient(ellipse at center,rgba(160,0,0,0) 25%,rgba(200,10,10,calc(var(--k)*.8)) 100%)}
.dkir.kri{animation:dkp 1.1s ease-in-out infinite alternate}@keyframes dkp{from{opacity:.65}to{opacity:1}}
.dkir.dkf::after{content:'';position:absolute;inset:0;background:rgba(230,20,10,.38);opacity:0;animation:dkfl .55s ease-out}@keyframes dkfl{0%{opacity:1}100%{opacity:0}}`;document.head.appendChild(st);}
})();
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
/* ================= ADIM 95: GERÇEK SES DOSYALARI (müzik) — iPhone uyumlu ses kontrolü ================= */
(function(){
if(typeof window!=='undefined'&&window.__ses95)return;if(typeof window!=='undefined')window.__ses95=1;
const gercek=()=>{try{return typeof document!=='undefined'&&document.body&&typeof Audio!=='undefined'&&typeof navigator!=='undefined'&&!/Node\.js/.test(navigator.userAgent||'');}catch(e){return false;}};
/* ses haritası: anahtar -> dosya. Yeni dosya eklemek için buraya bir satır yazmak yeter. */
const DOSYA={menu:'ses/menu.mp3',savas:'ses/savas.mp3',sehir:'ses/sehir.mp3',yol:'ses/yol.mp3',
 savas2:'ses/savas2.mp3',yol2:'ses/yol2.mp3',sehir_bati:'ses/sehir_bati.mp3',sehir_dogu:'ses/sehir_dogu.mp3',han_bati:'ses/han_bati.mp3',dugun_bati:'ses/dugun_bati.mp3',dugun_dogu:'ses/dugun_dogu.mp3'};
/* tek seferlik sesler (döngüsüz): ezan müslüman şehirlere varışta, davul savaş/kuşatma başında */
const TEK={ezan:{url:'ses/ezan.mp3',k:'vAmb',v:.85,duk:.25},davul:{url:'ses/davul.mp3',k:'vSfx',v:.9,duk:.5}};let duk=1;
const A={};let acik=null,izin=false,CTX=null;
const ses=()=>!(typeof CFG!=='undefined'&&CFG&&CFG.ses===false);
/* iPhone'da audio.volume çalışmaz; kontrol WebAudio kazancıyla yapılır */
const vol=()=>{try{const v=window.sesVol?window.sesVol('vMuz'):1;return Math.max(0,Math.min(1,v));}catch(e){return 1;}};
const getV=a=>a._g?a._g.gain.value:a.volume;
const setV=(a,v)=>{v=Math.max(0,Math.min(1,v));if(a._g)a._g.gain.value=v;else a.volume=v;};
function ctx(){if(CTX)return CTX;try{const C=window.AudioContext||window.webkitAudioContext;if(C)CTX=new C();}catch(e){}return CTX;}
function baglan(a){if(a._g||a._bk)return;a._bk=1;try{const u=new URL(a.src,location.href);if(location.protocol==='file:'||u.origin!==location.origin)return;}catch(e){return;}const c=ctx();if(!c)return;try{if(c.state==='suspended')c.resume();const src=c.createMediaElementSource(a),g=c.createGain();g.gain.value=a._v||0;src.connect(g);g.connect(c.destination);a._g=g;a.volume=1;}catch(e){}}
function al(k){if(A[k])return A[k];try{const a=new Audio(DOSYA[k]);a.loop=true;a.preload='auto';a._v=0;a.volume=0;A[k]=a;return a;}catch(e){return null;}}
/* yumuşak geçiş: her parçanın bir "f" (0..1) seviyesi var; tek bir zamanlayıcı onu hedefe doğru süreyle kaydırır.
   Nihai ses = f × ana ses ayarı × döngü başı/sonu yumuşatması */
const GIR={savas:1.2,savas2:1.2,savas3:1.2,savas4:1.2,duello:.9},CIK={savas:1.0,savas2:1.0,savas3:1.0,savas4:1.0,duello:1.0},GIRV=2.8,CIKV=2.4,DONGU=3;
function tik(){try{const dt=.05;Object.keys(A).forEach(k=>{const a=A[k];if(a._f==null)a._f=0;const h=a._h||0;
  if(a._f<h){a._f=Math.min(h,a._f+dt/(GIR[k]||GIRV));}else if(a._f>h){a._f=Math.max(h,a._f-dt/(CIK[k]||CIKV));}
  let m=1;const d=a.duration;if(d&&isFinite(d)&&d>DONGU*3){const t=a.currentTime;m=Math.max(0,Math.min(1,t/DONGU,(d-t)/DONGU));m=.35+.65*m;}
  const e=a._f*a._f*(3-2*a._f);/* yumuşak eğri */
  setV(a,e*vol()*m*duk);
  if(a._h===0&&a._f===0&&!a.paused){try{a.pause();}catch(x){}}});}catch(x){}}
if(gercek())setInterval(tik,50);
function ac(k){const a=al(k);if(!a||!izin||!ses())return;
 Object.keys(A).forEach(x=>{if(x!==k)A[x]._h=0;});
 acik=k;baglan(a);try{if(CTX&&CTX.state==='suspended')CTX.resume();}catch(e){}
 a._h=1;if(a._f==null)a._f=0;
 if(a.paused){try{const p=a.play();if(p&&p.catch)p.catch(()=>{izin=false;});}catch(e){}}}
function kapa(k){const a=A[k];if(!a)return;a._h=0;if(acik===k)acik=null;}
function hepsiniKapa(){Object.keys(A).forEach(k=>{A[k]._h=0;});acik=null;}
function guncelle(){}

/* ---- hangi müzik? uygarlığa ve duruma göre ---- */
const ARAP=['halep','kahire','sam','kudus','bagdat'];
const kulOf=c=>{try{if(ARAP.indexOf(c)>=0)return 'arap';return typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(c):'osm';}catch(e){return 'osm';}};
const BATI=['ven','ita','fra','alm','leh'],DOGU=['saf','arap'],MUSL=['osm','arap','saf','kir'];
function muzSehir(){const kul=kulOf(S.sehir);
 if(BATI.indexOf(kul)>=0||kul==='mos')return (S.panel==='han')?'han_bati':(kul==='mos'?'sehir':'sehir_bati');
 if(DOGU.indexOf(kul)>=0)return 'sehir_dogu';return 'sehir';}
let yolSec=null,savSec=null,onceYol=false,onceSav=false;
function muzYol(){if(!onceYol||!yolSec){yolSec=(yolSec==='yol')?'yol2':'yol';}onceYol=true;return yolSec;}
function muzSavas(){if(S.kusatma){onceSav=true;return 'savas2';}if(!onceSav||!savSec){savSec=(savSec==='savas')?'savas2':'savas';}onceSav=true;return savSec;}
function muzDugun(){try{const D=S.dugun,k=D&&S.kisiler.find(x=>x.id===D.es);const kul=kulOf(k?k.sehir:S.sehir);return MUSL.indexOf(kul)>=0?'dugun_dogu':'dugun_bati';}catch(e){return 'dugun_bati';}}
/* ---- tek seferlik sesler ---- */
const TA={};let ezanSehir=null,sonSehir=null,sonEzan=-99,savBas=false;
function tekCal(ad){const t=TEK[ad];if(!t||!izin||!ses())return;try{let a=TA[ad];if(!a){a=new Audio(t.url);a.preload='auto';TA[ad]=a;}
 baglan(a);const v=Math.max(0,Math.min(1,(window.sesVol?window.sesVol(t.k):1)*t.v));setV(a,v);a._v=v;
 try{a.currentTime=0;}catch(e){}const p=a.play();if(p&&p.catch)p.catch(()=>{});
 duk=t.duk;clearTimeout(a._dt);const geri=()=>{duk=1;};a.onended=geri;a._dt=setTimeout(geri,((a.duration&&isFinite(a.duration))?a.duration:60)*1000+500);}catch(e){}}
function tekKontrol(savasta){try{
 if(savasta&&!savBas){savBas=true;tekCal('davul');}else if(!savasta)savBas=false;
 const c=S.sehir,yolda=!!(S.aktif||S.mod==='dunya');
 if(!yolda&&c&&c!==sonSehir){const ilk=sonSehir===null;sonSehir=c;
  if(!ilk&&MUSL.indexOf(kulOf(c))>=0&&(S.gun||0)-sonEzan>=3&&Math.random()<.5){sonEzan=S.gun||0;ezanSehir=c;setTimeout(()=>{if(S.sehir===c&&!S.aktif&&S.mod!=='dunya'&&!S.savas&&!S.kusatma)tekCal('ezan');},1800);}}
 const E=TA.ezan;if(E&&!E.paused&&(yolda||savasta||c!==ezanSehir||S.dugun)){try{E.pause();}catch(x){}clearTimeout(E._dt);duk=1;}
 }catch(e){}}
function tekDur(){Object.keys(TA).forEach(k=>{try{TA[k].pause();}catch(e){}});duk=1;}
function esitle(){if(!gercek())return;
 if(!ses()){hepsiniKapa();tekDur();return;}
 const menu=!(S&&S.ekran==='oyun'),savas=!!(S&&S.ekran==='oyun'&&((S.savas&&!S.savas.bitti&&!S.savas.sonuc)||(S.duello&&!S.duello.bitti)));
 const sin=!!document.getElementById('sinema'),oyun=!menu&&!sin&&!S.parsomen;
 let k=null;if(savas||(!menu&&S.kusatma))k=muzSavas();else if(menu)k='menu';else if(S.dugun)k=muzDugun();else if(oyun)k=(S.aktif||S.mod==='dunya')?muzYol():muzSehir();
 if(window.__muzSec){try{k=window.__muzSec(k,{menu:menu,savas:savas,oyun:oyun,sin:sin});}catch(e){}}
 if(k!=='yol'&&k!=='yol2')onceYol=false;if(k!=='savas'&&k!=='savas2')onceSav=false;
 if(!menu)tekKontrol(savas||!!S.kusatma);
 if(k){if(acik!==k||!A[k]||A[k].paused||A[k]._h!==1)ac(k);}else hepsiniKapa();}
['click','touchend','pointerup'].forEach(ev=>{if(typeof document!=='undefined'&&document.body)document.addEventListener(ev,()=>{izin=true;try{esitle();}catch(e){}},true);});
const _r=render;render=function(){const r=_r.apply(this,arguments);try{esitle();}catch(e){}return r;};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{try{if(document.hidden){Object.keys(A).forEach(k=>A[k].pause());tekDur();}else esitle();}catch(e){}});
/* mevcut ayar kodlarını bağla */
const _sg=window.sesGuncelle;window.sesGuncelle=function(){try{_sg&&_sg.apply(this,arguments);}catch(e){}try{esitle();guncelle();}catch(e){}};
/* açılışta hemen yükle ve (tarayıcı izin veriyorsa) hemen başlat */
if(gercek()){try{al('menu').load();['sehir','yol','savas'].forEach(k=>{setTimeout(()=>{try{al(k);}catch(e){}},2500);});setTimeout(()=>{izin=true;try{esitle();}catch(e){}},50);}catch(e){}}
window.__ses95={A,ac,kapa,esitle,guncelle,hepsiniKapa,DOSYA,TEK,tekCal,secim:()=>({acik,duk})};
})();
/* SADECE DOKUNMA SESLERİ: müzik, ortam, savaş/para/olay sesleri kapalı; gerçek ses dosyaları sonra eklenecek */
try{if(window.SFX){Object.keys(SFX).forEach(k=>{if(k!=='tik'&&k!=='tok'&&typeof SFX[k]==='function')SFX[k]=function(){};});['tik','tok'].forEach(k=>{const o=SFX[k];if(typeof o==='function')SFX[k]=function(){window.__tikCal=1;try{return o.apply(this,arguments);}finally{window.__tikCal=0;}};});}
window.muzikKur=function(){try{window.__ses95&&window.__ses95.esitle();}catch(e){}};window.muzikDur=function(){try{window.__ses95&&window.__ses95.hepsiniKapa();}catch(e){}};window.ambKur=function(){};window.ambSet=function(){};}catch(e){}

/* ================= ADIM 99: ŞEHİR MEYDANI — ışık, gölge, derinlik, sis ================= */
(function(){
if(typeof window!=='undefined'&&window.__sh99)return;if(typeof window!=='undefined')window.__sh99=1;
const _s=sehirSVG;
sehirSVG=function(c){
 let h=_s.apply(this,arguments);
 try{
  const vk=gunVakti(),gece=vk==='gece',aks=vk==='aksam',sx=aks?60:300,sy=aks?70:30;
  const sicak=gece?'#3a4a8a':aks?'#ff9a4a':'#ffe2a8';
  /* güneşin karşı yönüne düşen gölgeler: ışık sağ-üstten (akşam sol-üstten) */
  const d=aks?1:-1;
  const golge=[[14,30],[58,22],[100,26],[150,16],[205,22],[262,30],[318,26]].map(([x,w],i)=>`<path d="M${x} 146 L${x+w} 146 L${x+w+d*34} ${214} L${x+d*34} ${214}Z" fill="#1c0f06" opacity="${gece?.06:.1+((i%3)*.02)}"/>`).join('');
  const isik=gece?'':[0,1,2,3].map(i=>{const a=sx+(i-1.5)*34;return `<path class="shxi" style="animation-delay:${i*1.3}s" d="M${sx-4} ${sy} L${sx+4} ${sy} L${a+(aks?60:-60)+22} 214 L${a+(aks?60:-60)-22} 214Z" fill="url(#shxr)"/>`;}).join('');
  const toz=Array.from({length:16},(_,i)=>`<circle class="shxt" cx="${(i*47+13)%350}" cy="${130+(i*29)%80}" r="${i%4?.7:1.1}" fill="#fff3d0" style="animation-delay:${(i%8)*.9}s;animation-duration:${9+(i%5)*2}s"/>`).join('');
  const ov=`<g pointer-events="none" class="shx">
  <defs>
   <linearGradient id="shxr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sicak}" stop-opacity=".34"/><stop offset=".6" stop-color="${sicak}" stop-opacity=".08"/><stop offset="1" stop-color="${sicak}" stop-opacity="0"/></linearGradient>
   <linearGradient id="shxh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gece?'#4a5a9a':'#cfe0ee'}" stop-opacity="0"/><stop offset=".55" stop-color="${gece?'#4a5a9a':'#e6eef2'}" stop-opacity=".22"/><stop offset="1" stop-color="${gece?'#4a5a9a':'#e6eef2'}" stop-opacity="0"/></linearGradient>
   <linearGradient id="shxz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0c04" stop-opacity=".4"/></linearGradient>
   <linearGradient id="shxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sicak}" stop-opacity="${gece?.05:.2}"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1208" stop-opacity=".22"/></linearGradient>
  </defs>
  <rect y="86" width="360" height="62" fill="url(#shxh)"/>
  ${golge}
  <rect y="150" width="360" height="65" fill="url(#shxz)"/>
  ${isik}
  <rect width="360" height="215" fill="url(#shxg)" style="mix-blend-mode:soft-light"/>
  <rect width="360" height="215" fill="${gece?'#0c1030':aks?'#ff7a30':'#ffd890'}" opacity="${gece?.1:aks?.1:.07}" style="mix-blend-mode:overlay"/>
  ${toz}
 </g>`;
  const i=h.lastIndexOf('</svg>');
  if(i>0)h=h.slice(0,i)+ov+h.slice(i);
 }catch(e){}
 return h;};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`.shxi{animation:shxi 9s ease-in-out infinite;opacity:.55}@keyframes shxi{0%,100%{opacity:.3}50%{opacity:.8}}.shxt{animation:shxt 12s linear infinite;opacity:0}@keyframes shxt{0%{opacity:0;transform:translate(0,0)}15%{opacity:.8}85%{opacity:.6}100%{opacity:0;transform:translate(26px,-34px)}}`;document.head.appendChild(st);}
})();

/* ================= ADIM 99b: ŞEHİRLERE ÖZGÜ SİMGE YAPILAR — kit ================= */
(function(){
if(typeof window!=='undefined'&&window.__anit99)return;if(typeof window!=='undefined')window.__anit99={};
const f=n=>Math.round(n*10)/10;
const GD='<defs><linearGradient id="anH" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#14081c" stop-opacity=".36"/><stop offset=".42" stop-color="#14081c" stop-opacity=".02"/><stop offset=".78" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient></defs>';
const ST='stroke="#2a1d12" stroke-width=".4" stroke-opacity=".7"';
const R=(x,y,w,h,c,sh)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}" ${ST}/>`+(sh===0?'':`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#anH)"/>`);
const P=(d,c,sh)=>`<path d="${d}" fill="${c}" ${ST}/>`+(sh===0?'':`<path d="${d}" fill="url(#anH)"/>`);
const KB=(cx,by,r,c,ry)=>{ry=ry||r*.92;return P(`M${f(cx-r)} ${f(by)} A${f(r)} ${f(ry)} 0 0 1 ${f(cx+r)} ${f(by)}Z`,c);};
const ONION=(cx,by,r,h,c)=>P(`M${f(cx-r*.5)} ${f(by)} C${f(cx-r*1.6)} ${f(by-h*.3)} ${f(cx-r*.45)} ${f(by-h*.62)} ${f(cx)} ${f(by-h)} C${f(cx+r*.45)} ${f(by-h*.62)} ${f(cx+r*1.6)} ${f(by-h*.3)} ${f(cx+r*.5)} ${f(by)}Z`,c)+`<path d="M${f(cx)} ${f(by-h)} v-${f(r*.8)}" stroke="#e8c25a" stroke-width=".7"/><path d="M${f(cx-r*.28)} ${f(by-h-r*.45)} h${f(r*.56)}" stroke="#e8c25a" stroke-width=".6"/>`;
const SPIRE=(cx,by,w,h,c)=>P(`M${f(cx-w/2)} ${f(by)} L${f(cx)} ${f(by-h)} L${f(cx+w/2)} ${f(by)}Z`,c);
const WIN=(x,y,w,h,o,c)=>`<path d="M${f(x)} ${f(y+h)} V${f(y+w/2)} a${f(w/2)} ${f(w/2)} 0 0 1 ${f(w)} 0 V${f(y+h)}Z" fill="${o&&o.gece?'#ffcf6a':(c||'#2a2030')}" opacity=".88"/>`;
const SL=(x,y,w,h,o)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${o&&o.gece?'#ffcf6a':'#2a2030'}" opacity=".8"/>`;
const CREN=(x,y,w,c,n)=>{let s='';n=n||Math.max(2,Math.round(w/3));const cw=w/(n*2-1);for(let i=0;i<n;i++)s+=`<rect x="${f(x+i*cw*2)}" y="${f(y-2.2)}" width="${f(cw)}" height="2.4" fill="${c}" ${ST}/>`;return s;};
const FLAG=(x,y,c)=>`<path d="M${f(x)} ${f(y)} v-9" stroke="#3a2414" stroke-width=".6"/><path class="bayrak" d="M${f(x)} ${f(y-9)} l6 1.6 l-6 2Z" fill="${c||'#b3261e'}"/>`;
const HAC=(x,y,c)=>`<path d="M${f(x)} ${f(y)} v-3" stroke="#e8c25a" stroke-width=".5"/><circle cx="${f(x)}" cy="${f(y-3.6)}" r="1" fill="#e8c25a"/><circle cx="${f(x+.5)}" cy="${f(y-3.6)}" r=".8" fill="${c||'#7a8aa0'}"/>`;
/* minare */
const MN=(x,h,o,c,cap,w,ser)=>{c=c||'#efe8d8';cap=cap||'#7a8aa0';w=w||2.8;ser=ser==null?2:ser;let s=R(x-w/2,-h,w,h,c);
 for(let i=0;i<ser;i++){const y=-h*(.6+i*.2);s+=R(x-w*.95,y,w*1.9,1.3,'#d8cfb8')+`<rect x="${f(x-w*.95)}" y="${f(y+1.3)}" width="${f(w*1.9)}" height="1.4" fill="#000" opacity=".22"/>`;}
 s+=SPIRE(x,-h,w*1.25,w*3.8,cap)+`<circle cx="${f(x)}" cy="${f(-h-w*3.8-1.4)}" r=".8" fill="#e8c25a"/>`;return s;};
/* yarım-kubbeli klasik cami */
const CAMI=(o,p)=>{p=p||{};const r=p.r||14,c=p.c||'#7a8aa0',bh=r*.85,bw=r*1.7,body=p.body||'#e9dfc8';let s='';
 (p.mn||[[-r*2.1,r*4.4,2],[r*2.1,r*4.4,2]]).forEach(m=>s+=MN(m[0],m[1],o,p.mc,p.cap||c,m[3]||2.8*r/14,m[2]));
 s+=R(-bw,-bh,bw*2,bh,body)+KB(-r*1.15,-bh,r*.72,c)+KB(r*1.15,-bh,r*.72,c)+KB(-bw,-bh,r*.32,c)+KB(bw,-bh,r*.32,c);
 s+=R(-r*.95,-bh-r*.24,r*1.9,r*.24,body)+KB(0,-bh-r*.24,r*.98,c);
 for(let i=-3;i<=3;i++)s+=SL(i*r*.22-.6,-bh-r*.2,1.2,r*.16,o);
 const top=-bh-r*.24-r*.98*.92;s+=`<path d="M0 ${f(top)} v-${f(r*.5)}" stroke="#e8c25a" stroke-width=".7"/>${HAC(0,top-r*.5,c)}`;
 for(let i=0;i<7;i++){const x=-bw+r*.26+i*(bw*2-r*.52)/6;s+=WIN(x-r*.13,-bh*.72,r*.26,bh*.72,o);}
 return s;};
/* kale */
const KALE=(o,p)=>{p=p||{};const w=p.w||70,h=p.h||14,c=p.c||'#c8b898',n=p.n||4,roof=p.roof||'cone',rc=p.rc||'#a8502e',hill=p.hill||0;let s='';
 if(hill)s+=P(`M${f(-w*.8)} 0 Q${f(-w*.35)} ${f(-hill*.9)} ${f(-w*.1)} ${f(-hill)} L${f(w*.1)} ${f(-hill)} Q${f(w*.35)} ${f(-hill*.9)} ${f(w*.8)} 0Z`,p.hc||'#8a7a52',0);
 s+=`<g transform="translate(0 ${-hill})">`+R(-w/2,-h,w,h,c)+CREN(-w/2,-h,w,c);
 s+=`<path d="M-4 0 V-6 a4 4 0 0 1 8 0 V0Z" fill="#241810"/>`;
 for(let i=0;i<n;i++){const x=-w/2+i*w/(n-1),tw=7+(i%2)*2,th=h+7+((i*5)%3)*5;s+=R(x-tw/2,-th,tw,th,c)+SL(x-.6,-th*.7,1.2,3,o);
  if(roof==='cone')s+=SPIRE(x,-th,tw+2,tw*1.3,rc);else if(roof==='tent')s+=SPIRE(x,-th,tw+1.5,tw*2.1,rc);else s+=CREN(x-tw/2,-th,tw,c,2);}
 if(p.keep){const kw=p.keep[0],kh=p.keep[1];s+=R(-kw/2,-kh,kw,kh,p.kc||c)+(p.kr?SPIRE(0,-kh,kw+3,kw*1.1,p.kr):CREN(-kw/2,-kh,kw,p.kc||c,3));for(let j=0;j<3;j++)s+=SL(-kw/2+2+j*(kw-4)/2-.6,-kh*.7,1.2,3.4,o);s+=FLAG(0,-kh-(p.kr?kw*1.1:0));}
 if(p.dome)s+=ONION(p.dome[0],-h,p.dome[1],p.dome[2],p.dome[3]);
 return s+'</g>';};
/* ortodoks kilise */
const ORTH=(o,p)=>{p=p||{};const bw=p.w||34,bh=p.h||20,c=p.c||'#efe6d2';let s='';
 s+=R(-bw/2,-bh,bw,bh,c);for(let i=0;i<4;i++)s+=`<path d="M${f(-bw/2+i*bw/4)} ${-bh} q${f(bw/8)} -5 ${f(bw/4)} 0Z" fill="${p.zk||'#b05a3a'}" ${ST}/>`;
 for(let i=0;i<5;i++)s+=WIN(-bw/2+3+i*(bw-6)/4-1,-bh*.6,2,bh*.5,o);
 (p.d||[[0,7,15,'#d4a84b']]).forEach(([dx,r,h,col,dr])=>{const dh=dr==null?4:dr;s+=R(dx-r*.55,-bh-dh,r*1.1,dh,c)+ONION(dx,-bh-dh,r,h,col);});return s;};
/* gotik cephe */
const GOTIK=(o,p)=>{p=p||{};const c=p.c||'#cfc6b0',rf=p.rf||'#4a5a5a';let s='';
 const nh=p.nh||24,nw=p.nw||52;
 s+=R(-nw/2,-nh,nw,nh,c);s+=P(`M${f(-nw/2-1)} ${-nh} L0 ${f(-nh-nw*.2)} L${f(nw/2+1)} ${-nh}Z`,rf);
 if(p.fl)s+=SPIRE(p.fl[0],-nh-nw*.12,3.4,p.fl[1],rf);
 (p.tw||[[-16,13,52,'sp'],[16,13,52,'sp']]).forEach(([x,w,h,rk])=>{s+=R(x-w/2,-h,w,h,c);for(let j=0;j<3;j++)s+=`<path d="M${f(x-w/2+2.2+j*w/3.4)} ${f(-h*.45-j*0)} v-6 a1.3 1.3 0 0 1 2.6 0 v6Z" fill="#241810" opacity=".8"/>`;
  s+=`<rect x="${f(x-w/2)}" y="${f(-h*.62)}" width="${f(w)}" height="1.2" fill="#000" opacity=".2"/>`;
  if(rk==='sp')s+=SPIRE(x,-h,w+1,w*1.6,rf);else if(rk==='kb')s+=KB(x,-h,w*.5,'#5a8a6a');else if(rk==='flat')s+=CREN(x-w/2,-h,w,c,3);else if(rk==='kr')s+=P(`M${f(x-w/2)} ${-h} L${f(x-w*.3)} ${f(-h-6)} L${f(x)} ${f(-h-3)} L${f(x+w*.3)} ${f(-h-6)} L${f(x+w/2)} ${-h}Z`,rf);});
 if(p.rose!==0)s+=`<circle cx="0" cy="${f(-nh*.62)}" r="${f(nh*.22)}" fill="${o.gece?'#ffcf6a':'#3a4a7a'}" stroke="#e8c25a" stroke-width=".5"/><circle cx="0" cy="${f(-nh*.62)}" r="${f(nh*.1)}" fill="#e8c25a" opacity=".5"/>`;
 for(let i=-1;i<=1;i++)s+=`<path d="M${f(i*9-3)} 0 V-6 L${f(i*9)} -10 L${f(i*9+3)} -6 V0Z" fill="#2a1a10"/>`;
 return s;};
/* kule (kare/yuvarlak, çatı türleri) */
const KULE=(o,p)=>{p=p||{};const w=p.w||12,h=p.h||50,c=p.c||'#cfc6b0',rf=p.rf||'#4a5a5a';let s='';
 s+=R(-w/2,-h,w,h,c);if(p.band)for(let i=1;i<h/9;i++)s+=`<rect x="${f(-w/2)}" y="${f(-i*9)}" width="${w}" height=".6" fill="#000" opacity=".16"/>`;
 for(let i=0;i<(p.win||2);i++)s+=WIN(-1.1,-h*(.3+i*.25),2.2,4.4,o);
 if(p.clock)s+=`<circle cx="0" cy="${f(-h*.82)}" r="${f(w*.28)}" fill="#f0e8d0" stroke="#3a2a18" stroke-width=".5"/><path d="M0 ${f(-h*.82)} v-${f(w*.2)} M0 ${f(-h*.82)} l${f(w*.14)} 1" stroke="#222" stroke-width=".5"/>`;
 const rt=p.roof||'cone';
 if(rt==='cone')s+=SPIRE(0,-h,w+2,w*1.5,rf);else if(rt==='tent')s+=SPIRE(0,-h,w+2,w*2.6,rf);else if(rt==='dome')s+=KB(0,-h,w*.55,rf);else if(rt==='onion')s+=ONION(0,-h,w*.7,w*1.3,rf);else if(rt==='cren')s+=CREN(-w/2,-h,w,c,3)+R(-w*.28,-h-5,w*.56,5,c)+SPIRE(0,-h-5,w*.7,w*.8,rf);
 else if(rt==='step'){s+=R(-w*.38,-h-4,w*.76,4,c)+R(-w*.26,-h-8,w*.52,4,c)+SPIRE(0,-h-8,w*.6,w*1.2,rf);}
 return s;};
const GOVDE={R,P,KB,ONION,SPIRE,WIN,SL,CREN,FLAG,HAC,MN,CAMI,KALE,ORTH,GOTIK,KULE,GD,ST,f};
window.__anit99.K=GOVDE;
})();
/* ================= ADIM 99b: ŞEHİRLERE ÖZGÜ SİMGE YAPILAR — özel yapılar ve şehir tablosu ================= */
(function(){
if(typeof window==='undefined'||!window.__anit99||window.__anit99.B)return;window.__anit99.B=1;
const {R,P,KB,ONION,SPIRE,WIN,SL,CREN,FLAG,HAC,MN,CAMI,KALE,ORTH,GOTIK,KULE,GD,ST,f}=window.__anit99.K;
const Y=window.__anit99.Y={};
const T=(a,b,c)=>`${a}`; /* placeholder */
/* dağ / tepe arka planı */
const dg=(w,h,c,kar)=>o=>P(`M${-w} 0 L${f(-w*.45)} ${f(-h*.62)} L${f(-w*.2)} ${f(-h*.5)} L${f(w*.12)} ${-h} L${f(w*.42)} ${f(-h*.55)} L${f(w*.68)} ${f(-h*.7)} L${w} 0Z`,c)+(kar?`<path d="M${f(w*.12-w*.11)} ${f(-h*.78)} L${f(w*.12)} ${-h} L${f(w*.12+w*.12)} ${f(-h*.74)} L${f(w*.12+w*.05)} ${f(-h*.8)} L${f(w*.12)} ${f(-h*.72)} L${f(w*.12-w*.05)} ${f(-h*.82)}Z" fill="#f4f6fa" opacity=".92"/>`:'');
const tp=(w,h,c)=>o=>P(`M${-w} 0 Q${f(-w*.4)} ${f(-h*.95)} 0 ${-h} Q${f(w*.4)} ${f(-h*.95)} ${w} 0Z`,c);
const kl=p=>o=>KALE(o,p),cm=p=>o=>CAMI(o,p),ku=p=>o=>KULE(o,p),og=p=>o=>ORTH(o,p),go=p=>o=>GOTIK(o,p);
const S={};
S.galata=o=>{let s=R(-7.5,-40,15,40,'#d5c6a2');for(let i=1;i<6;i++)s+=`<rect x="-7.5" y="${-i*7}" width="15" height=".5" fill="#000" opacity=".14"/>`;
 s+=WIN(-1.2,-14,2.4,5,o)+WIN(-1.2,-27,2.4,5,o)+R(-10.6,-43.4,21.2,3.4,'#bda878');for(let i=0;i<8;i++)s+=`<rect x="${f(-10+i*2.8)}" y="-46.6" width=".8" height="3.2" fill="#8a7a58"/>`;
 s+=R(-8.6,-58,17.2,14.6,'#dccfae');for(let i=0;i<5;i++)s+=WIN(-7+i*3.1,-54,1.7,5.6,o);
 s+=R(-10.2,-60.2,20.4,2.4,'#bda878')+P('M-10.4 -60.2 Q-5 -72 0 -86 Q5 -72 10.4 -60.2Z','#6c7480')+R(-1.1,-90,2.2,5,'#d8cfb8')+`<circle cx="0" cy="-91" r="1" fill="#e8c25a"/>`;return s;};
S.ayasofya=o=>{let s=MN(-45,64,o,'#efe6d2','#7a8aa0',3.4,2)+MN(45,64,o,'#efe6d2','#7a8aa0',3.4,2)+MN(-35,50,o,'#efe6d2','#7a8aa0',3.2,2)+MN(35,50,o,'#efe6d2','#7a8aa0',3.2,2);
 s+=R(-24,-20,48,20,'#d6a080')+R(-31,-27,8,27,'#c68e70')+R(23,-27,8,27,'#c68e70')+KB(-22,-20,11,'#8c98a8',9)+KB(22,-20,11,'#8c98a8',9)+R(-16,-28,32,8,'#d6a080');
 for(let i=0;i<9;i++)s+=SL(-14+i*3.5,-26.6,1.2,4.4,o);
 s+=KB(0,-28,18,'#8c98a8',14);for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*5)} -28 Q${f(k*4.4)} -36 ${f(k*1.6)} -40.6" stroke="#000" opacity=".2" fill="none" stroke-width=".45"/>`;
 s+=`<path d="M0 -42 v-4" stroke="#e8c25a" stroke-width=".8"/>`+HAC(0,-46,'#8c98a8');for(let i=0;i<5;i++)s+=WIN(-17+i*7,-13,3.4,12,o);return s;};
S.suley=o=>CAMI(o,{r:13,c:'#7a8aa0',mn:[[-33,60,3],[33,60,2],[-25,46,2],[25,46,2]]});
S.sanmarco=o=>{let s=R(-34,-20,68,20,'#e6d8b8');[[-27,6.4],[-13.5,6.4],[0,9.4],[13.5,6.4],[27,6.4]].forEach(([x,r])=>{s+=R(x-r*.75,-20-r*.45,r*1.5,r*.45,'#e6d8b8')+ONION(x,-20-r*.45,r*.95,r*2,'#a9b6ae');});
 for(let i=0;i<5;i++){const x=-27+i*13.5;s+=WIN(x-3.2,-19.6,6.4,9,o,'#d4a84b')+WIN(x-2.8,-10,5.6,10,o);}
 s+=`<rect x="-34" y="-11" width="68" height="1.2" fill="#c8b890"/>`;return s;};
S.campanile=o=>{let s=R(-5.5,-64,11,64,'#b8512f');for(let i=1;i<9;i++)s+=`<rect x="-5.5" y="${-i*7}" width="11" height=".4" fill="#000" opacity=".16"/>`;
 s+=R(-6.8,-74,13.6,10,'#ecdfc0');for(let i=0;i<3;i++)s+=`<rect x="${f(-4.9+i*3.4)}" y="-72.4" width="2.4" height="7" fill="#2a1a10" opacity=".8"/>`;
 s+=R(-7.4,-75.6,14.8,1.8,'#d8c8a0')+P('M-6.6 -75.6 L0 -92 L6.6 -75.6Z','#3f8a6a')+`<circle cx="0" cy="-93" r="1.3" fill="#e8c25a"/>`;return s;};
S.ducale=o=>{let s=R(-31,-26,62,26,'#f0e4d0');for(let i=0;i<10;i++){const x=-30+i*6.1;s+=`<path d="M${f(x)} 0 V-8 L${f(x+2.5)} -11.4 L${f(x+5)} -8 V0Z" fill="#2a1a10" opacity=".78"/>`;}
 for(let i=0;i<9;i++){const x=-27+i*6.1;s+=`<path d="M${f(x)} -12 V-17 L${f(x+2.5)} -20 L${f(x+5)} -17 V-12Z" fill="#2a1a10" opacity=".7"/>`;}
 for(let i=0;i<13;i++)s+=`<path d="M${f(-30+i*4.6)} -23 l2.3 -2.3 l2.3 2.3 l-2.3 2.3Z" fill="#e0a890" opacity=".85"/>`;
 s+=CREN(-31,-26,62,'#f0e4d0',12);return s;};
S.kolezyum=o=>{const hA=x=>x<-14?14:x<-4?19:22;let s=P('M-42 0 V-14 L-28 -14 L-24 -19 L-8 -19 L-4 -22 L40 -22 V0Z','#d8c398');
 for(let t=0;t<3;t++)for(let i=0;i<12;i++){const x=-39+i*6.7,y=-(t+1)*6.8+.4;if(-y>hA(x)-1)continue;s+=`<path d="M${f(x)} ${f(y+5.6)} V${f(y+2.4)} a1.6 1.6 0 0 1 3.2 0 V${f(y+5.6)}Z" fill="#3a2a1c" opacity=".8"/>`;}
 for(let t=1;t<3;t++)s+=`<rect x="-42" y="${-t*6.8-.6}" width="${t===1?82:44}" height=".9" fill="#a8946a" opacity=".7"/>`;
 s+=`<path d="M-42 0 V-14 L-28 -14 L-24 -19 L-8 -19 L-4 -22 L40 -22 V0Z" fill="url(#anH)"/>`;return s;};
S.pantheon=o=>{let s=KB(0,-26,12,'#9aa6a8',9)+R(-12,-26,24,12,'#c8bfa8')+R(-17,-14,34,14,'#d8d0bc')+P('M-19 -14 L0 -24 L19 -14Z','#cfc6b0');for(let i=0;i<8;i++)s+=R(-15.5+i*4.4,-14,1.7,14,'#efe8d8',0);return s;};
S.angelo=o=>R(-18,-7,36,7,'#b8a888')+R(-13,-24,26,17,'#c4b494')+R(-8.5,-32,17,8,'#c4b494')+CREN(-8.5,-32,17,'#c4b494',4)+`<path d="M0 -32 v-6 M-3 -35 h6" stroke="#6a5a42" stroke-width=".8"/>`+WIN(-1,-17,2,6,o);
S.duomo=o=>{let s=R(-27,-20,54,20,'#efe6d6');for(let i=0;i<9;i++)s+=`<rect x="${f(-27+i*6)}" y="-20" width="1" height="20" fill="#e0b6a0" opacity=".7"/>`;
 s+=R(-13,-31,26,11,'#efe6d6')+KB(0,-31,14,'#c4603a',17);for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*3.9)} -31 Q${f(k*3.2)} -42 ${f(k*1)} -47.4" stroke="#efe6d6" fill="none" stroke-width=".8"/>`;
 s+=R(-2.6,-55,5.2,8,'#efe6d6')+SPIRE(0,-55,6,6,'#c4603a')+`<circle cx="0" cy="-62" r="1" fill="#e8c25a"/>`;for(let i=0;i<4;i++)s+=WIN(-19+i*10.6,-14,3,11,o);return s;};
S.giotto=o=>{let s=R(-5.5,-62,11,62,'#efe6d6');for(let i=0;i<8;i++)s+=`<rect x="-5.5" y="${-i*8-3}" width="11" height="1.8" fill="${i%2?'#c9d6c0':'#e8bfae'}" opacity=".6"/>`;
 for(let i=0;i<3;i++)s+=WIN(-1.6,-18-i*14,3.2,7,o);return s+R(-6.8,-65,13.6,3.4,'#c4603a');};
S.vecchio=o=>{let s=R(-17,-22,34,22,'#c8a46a')+R(-19,-26,38,4,'#c8a46a')+CREN(-19,-26,38,'#c8a46a',9)+R(-3.8,-62,7.6,36,'#c8a46a')+R(-6.6,-68,13.2,6,'#c8a46a')+CREN(-6.6,-68,13.2,'#c8a46a',4)+R(-3.2,-78,6.4,10,'#c8a46a')+SPIRE(0,-78,8,7,'#8a3a22');
 for(let i=0;i<5;i++)s+=WIN(-13+i*6.4,-17,3,9,o);return s;};
S.vesuv=o=>P('M-70 0 L-12 -40 L-6 -36 L0 -38 L6 -36 L12 -40 L70 0Z','#7a6a62')+`<g opacity=".7"><circle class="duman d1" cx="0" cy="-44" r="5" fill="#bdb4ae"/><circle class="duman d2" cx="3" cy="-50" r="6" fill="#cfc8c2"/></g>`;
S.piramit=o=>P('M-60 0 L-34 -36 L-8 0Z','#d2b678')+P('M-30 0 L0 -44 L30 0Z','#dcc084')+P('M12 0 L36 -30 L60 0Z','#d2b678');
S.sahra=o=>{let s=R(-48,-9,27,9,'#cfc7ae')+KB(-34,-9,8,'#8a9aa8',8)+R(-17,-13,34,13,'#2a6aa8');for(let i=0;i<8;i++)s+=WIN(-15.4+i*4,-11,2.5,10,o,'#e6e2cc');
 s+=R(-17,-14.8,34,2,'#e8c25a')+R(-9.5,-21,19,6.2,'#2a6aa8')+KB(0,-21,12.5,'#e8c25a',13.5)+`<path d="M0 -33.6 v-4" stroke="#e8c25a" stroke-width=".7"/>`+HAC(0,-37.6,'#e8c25a');
 s+=R(24,-50,5,50,'#d8c9a4')+R(22.6,-38,7.8,1.4,'#bba878')+SPIRE(26.5,-50,6.5,9,'#8a7a62');return s;};
S.iwan=o=>{let s=KB(40,-26,13,'#2fa8c8',17)+R(27,-26,26,26,'#e8d8b0')+R(27,-27,26,2,'#2f8ab0');for(let k=-3;k<=3;k++)s+=`<path d="M${f(40+k*3.6)} -26 Q${f(40+k*3)} -37 ${f(40+k*.9)} -42" stroke="#f4f0dc" fill="none" stroke-width=".55" opacity=".75"/>`;
 s+=R(-16,-46,32,46,'#dccaa0')+R(-16,-46,32,3,'#2fa0c0')+P('M-9 0 V-27 L0 -40 L9 -27 V0Z','#1f5f8a')+P('M-6 0 V-24 L0 -34 L6 -24 V0Z','#143e5a',0);
 for(let r=0;r<4;r++)for(let c=0;c<4;c++)s+=`<circle cx="${f(-4.2+c*2.8)}" cy="${f(-30+r*5.4)}" r=".55" fill="#e8c25a" opacity=".85"/>`;
 s+=MN(-16,70,o,'#e2d3ad','#2fa8c8',3.3,2)+MN(16,70,o,'#e2d3ad','#2fa8c8',3.3,2);return s;};
S.basil=o=>{let s=R(-25,-16,50,16,'#b83c2e')+R(-25,-17.4,50,1.6,'#efe6d2',0)+R(-5.6,-38,11.2,22,'#b83c2e')+P('M-7 -38 L0 -66 L7 -38Z','#c9482e')+`<path d="M0 -66 v-5 M-1.8 -69 h3.6" stroke="#e8c25a" stroke-width=".8"/>`;
 [[-20,5.2,12,'#2f8a5a'],[-12,5.6,15,'#d4a84b'],[12,5.6,15,'#2a5aa8'],[20,5.2,12,'#c4603a'],[-6.8,4.6,13,'#e8c25a'],[6.8,4.6,13,'#2f8a5a']].forEach(([x,r,h,c],i)=>{s+=R(x-r*.55,-16-(i%2?3:5),r*1.1,i%2?3:5,'#efe6d2')+ONION(x,-16-(i%2?3:5),r,h,c);for(let j=0;j<3;j++)s+=`<path d="M${f(x-r*.6+j*r*.5)} ${f(-16-(i%2?3:5)-h*.15)} l${f(r*.8)} ${f(-h*.28)}" stroke="#fff" stroke-width=".7" opacity=".55"/>`;});
 for(let i=0;i<6;i++)s+=WIN(-22+i*8,-12,2.6,9,o);return s;};
S.yurt=o=>R(-7,-6,14,6,'#e8dcc0')+P('M-8.4 -6 Q0 -17.4 8.4 -6Z','#f0e8d2')+`<path d="M-2 0 V-4 a2 2 0 0 1 4 0 V0Z" fill="#3a2414"/>`+`<path d="M0 -14 v-4" stroke="#6a4a2a" stroke-width=".6"/>`;
S.ark=o=>{let s=R(-22,-52,44,52,'#a8623e')+CREN(-22,-52,44,'#a8623e',8)+P('M-9 0 V-32 Q0 -50 9 -32 V0Z','#241810');for(let i=0;i<5;i++)s+=`<rect x="-22" y="${-i*10-4}" width="44" height=".5" fill="#000" opacity=".2"/>`;return s;};
S.talar=o=>{let s=R(-27,-26,54,26,'#e8d8b0')+R(-27,-26,54,3,'#2fa0c0')+R(-30,-32,60,6,'#7a5a3a');for(let i=0;i<6;i++)s+=R(-25+i*9.8,-26,1.8,26,'#8a4a2a')+WIN(-21+i*9.8,-14,4,12,o,'#3a2a22');s+=P('M-30 -32 L-24 -40 L24 -40 L30 -32Z','#6a4a2a');return s;};
S.stephan=o=>{let s=R(-36,-18,52,18,'#cfc6b0')+P('M-38 -18 L-32 -42 L18 -42 L16 -18Z','#b8683c');for(let i=0;i<9;i++)s+=`<path d="M${f(-33+i*5.2)} -42 l2.6 6 l2.6 -6" fill="${i%2?'#2f6a8a':'#e8c25a'}" opacity=".75"/><path d="M${f(-33+i*5.2)} -30 l2.6 6 l2.6 -6" fill="${i%2?'#e8c25a':'#2f6a8a'}" opacity=".7"/>`;
 s+=R(18,-62,13,62,'#cfc6b0');for(let j=0;j<4;j++)s+=WIN(21+((j%2)*5),-12-j*12,2.6,7,o);s+=R(17,-64,15,3,'#bba878')+P('M18 -64 Q22 -84 24.5 -104 Q27 -84 31 -64Z','#7a8a82')+R(-37,-34,10,16,'#cfc6b0')+KB(-32,-34,6,'#7a8a82');return s;};
S.zuraw=o=>{let s=R(-16,-26,32,26,'#a8452e')+P('M-6 0 V-14 a6 6 0 0 1 12 0 V0Z','#241810')+R(-14,-42,28,16,'#8a5a32')+P('M-16 -42 L0 -56 L16 -42Z','#5a3a22')+R(-22,-30,8,30,'#a8452e')+P('M-23 -30 L-18 -42 L-13 -30Z','#5a3a22')+R(14,-30,8,30,'#a8452e')+P('M13 -30 L18 -42 L23 -30Z','#5a3a22');
 s+=`<circle cx="0" cy="-34" r="6" fill="none" stroke="#3a2414" stroke-width="1"/><path d="M-6 -34 h12 M0 -40 v12" stroke="#3a2414" stroke-width=".8"/>`;return s;};
S.petri=o=>R(-14,-22,28,22,'#b8523a')+R(-14,-22,28,2,'#8a3a22',0)+R(-5.5,-44,11,22,'#b8523a')+P('M-7 -44 Q-3 -60 0 -90 Q3 -60 7 -44Z','#5a7a6a')+WIN(-1.2,-34,2.4,6,o)+`<circle cx="0" cy="-91" r="1" fill="#e8c25a"/>`;
S.soyembika=o=>{let s='';for(let i=0;i<5;i++){const w=14-i*2.4,y=-i*10;s+=R(-w/2,y-10,w,10,i%2?'#e8dcc0':'#efe6d2')+`<rect x="${f(-w/2)}" y="${f(y-6)}" width="${w}" height="1.2" fill="#b8523a" opacity=".6"/>`+WIN(-1,y-8.6,2,4,o);}
 s+=SPIRE(0,-50,6.6,14,'#2f8a6a')+`<circle cx="0" cy="-66" r="1" fill="#e8c25a"/>`+`<path d="M0 -64 v-3" stroke="#e8c25a"/>`;return s;};
S.sultanhasan=o=>{let s=R(-30,-36,44,36,'#cbb68c');for(let i=0;i<8;i++)s+=`<rect x="-30" y="${-i*4.6-2}" width="44" height="2" fill="#b0603e" opacity=".4"/>`;
 s+=P('M-14 0 V-22 Q-8 -32 -2 -22 V0Z','#2a1a10',0)+R(-30,-38,44,3,'#8a6a4a')+CREN(-30,-38,44,'#cbb68c',10);
 s+=`<g>${R(17,-30,7,30,'#d2bd92')}${R(15.5,-38,10,3,'#c0aa80')}${R(17.5,-52,6,14,'#d6c196')}${R(16,-56,9,2.6,'#c0aa80')}${R(18.2,-66,3.6,10,'#d8c39a')}${ONION(20,-66,2.4,6,'#c8b88a')}</g>`;return s;};
S.lanterna=o=>R(-12,-9,24,9,'#9a8a72')+R(-7,-40,14,31,'#d8d0bc')+R(-8.6,-42,17.2,3,'#bcb298')+R(-5,-54,10,12,'#d8d0bc')+R(-6.4,-56,12.8,2.6,'#bcb298')+`<rect x="-3" y="-62" width="6" height="6" fill="${o.gece?'#ffcf6a':'#e8c25a'}" opacity=".9"/>`+SPIRE(0,-62,8,6,'#5a5a62')+WIN(-1.1,-26,2.2,5,o);
S.sanlorenzo=o=>{let s=R(-25,-22,50,22,'#efe6d2');for(let i=0;i<9;i++)s+=`<rect x="-25" y="${-i*2.5-1.5}" width="50" height="1.2" fill="#2a2a30" opacity=".75"/>`;s+=R(-19,-34,10,12,'#efe6d2')+R(9,-34,10,12,'#efe6d2')+KB(0,-22,9,'#a8582e',10)+WIN(-3,-14,6,14,o)+SPIRE(-14,-34,11,9,'#7a5a42')+SPIRE(14,-34,11,9,'#7a5a42');return s;};
S.ulu=o=>{let s=MN(-39,44,o,'#e9dfc8','#7a8a7a',3,2)+MN(39,44,o,'#e9dfc8','#7a8a7a',3,2);for(let i=0;i<5;i++){const x=-27+i*13.5;s+=R(x-5,-18,10,4,'#d8c8a0')+KB(x,-18,5,'#7a8a7a');}
 s+=R(-35,-14,70,14,'#d8c8a0');for(let i=0;i<5;i++)s+=KB(-27+i*13.5,-14,6.6,'#6a7a6a');for(let i=0;i<9;i++)s+=WIN(-31+i*7.8,-10,3,10,o);return s;};
S.hansaray=o=>{let s=R(-42,-12,84,12,'#efe6d2')+P('M-46 -12 L-40 -22 L40 -22 L46 -12Z','#a8502e')+R(-30,-22,60,8,'#e8dcc0')+P('M-33 -22 L-28 -31 L28 -31 L33 -22Z','#a8502e');
 for(let i=0;i<9;i++)s+=WIN(-37+i*9,-9,3,8,o);for(let i=0;i<6;i++)s+=WIN(-24+i*9,-20,2.6,6,o);s+=MN(-52,44,o,'#efe6d2','#3a7aa8',3,1)+MN(52,44,o,'#efe6d2','#3a7aa8',3,1);return s;};
S.mevlana=o=>{let s=R(-26,-12,52,12,'#e0d4b4')+KB(-17,-12,5,'#2fa89a')+KB(17,-12,5,'#2fa89a')+R(-8,-24,16,12,'#d8c9a8');
 s+=P('M-8.2 -24 C-11 -30 -5 -38 -2.6 -44 C-1.5 -48 -.6 -52 0 -56 C.6 -52 1.5 -48 2.6 -44 C5 -38 11 -30 8.2 -24Z','#2fa89a');for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*2.2)} -24 L${f(k*.5)} -52" stroke="#1f7a70" stroke-width=".5" opacity=".6"/>`;
 s+=`<path d="M0 -56 v-5" stroke="#e8c25a" stroke-width=".7"/>`+HAC(0,-61,'#2fa89a')+MN(28,52,o,'#e0d4b4','#2fa89a',3,1);for(let i=0;i<5;i++)s+=WIN(-22+i*9,-9,3,8,o);return s;};
S.halep=o=>{let s=P('M-48 0 L-28 -34 L28 -34 L48 0Z','#c9b284')+R(-22,-54,44,20,'#d8c498')+CREN(-22,-54,44,'#d8c498',8)+R(-7,-64,14,10,'#d8c498')+CREN(-7,-64,14,'#d8c498',3)+P('M-6 -34 V-42 a6 6 0 0 1 12 0 V-34Z','#241810')+KB(14,-54,7,'#7a8a82')+R(10,-58,8,4,'#d8c498');
 s+=R(56,-56,8,56,'#d8c498')+R(54.6,-58,10.8,3,'#bfa878')+R(56.6,-66,6.8,8,'#d8c498')+SPIRE(60,-66,8,8,'#8a7a62');for(let i=0;i<4;i++)s+=WIN(-17+i*10,-48,3,9,o);return s;};
S.sam=o=>{let s=R(-36,-14,72,14,'#e0d2a8')+P('M-14 -14 V-24 L0 -30 L14 -24 V-14Z','#d6c89c')+R(-9,-26,18,12,'#d6c89c')+KB(0,-26,11,'#8a9a8a',13)+R(-4,-14,8,14,'#241810');for(let i=0;i<9;i++)s+=WIN(-33+i*7.6,-11,2.6,10,o);
 s+=R(-45,-46,7,46,'#e0d2a8')+CREN(-45,-46,7,'#e0d2a8',2)+SPIRE(-41.5,-46,8,8,'#8a9a8a')+R(38,-56,7,56,'#e0d2a8')+CREN(38,-56,7,'#e0d2a8',2)+SPIRE(41.5,-56,8,9,'#8a9a8a');return s;};
S.bagdat=o=>{let s=MN(-34,50,o,'#e8c25a','#e8c25a',3,2)+MN(34,50,o,'#e8c25a','#e8c25a',3,2)+R(-27,-14,54,14,'#2f78b8');for(let i=0;i<8;i++)s+=WIN(-24.4+i*6.5,-11,3.6,11,o,'#e6e2cc');
 s+=R(-27,-15.6,54,2,'#e8c25a')+KB(-11,-15.6,10,'#e8c25a',12)+KB(11,-15.6,10,'#e8c25a',12);s+=HAC(-11,-27.6,'#e8c25a')+HAC(11,-27.6,'#e8c25a');return s;};
S.cifteMinare=o=>{let s=R(-17,-32,34,32,'#c4aa80')+P('M-8 0 V-24 Q0 -42 8 -24 V0Z','#241810')+R(-17,-34,34,2.4,'#2a9aa8')+CREN(-17,-34,34,'#c4aa80',6);
 for(const x of [-13,13]){s+=R(x-2.6,-54,5.2,22,'#c4aa80')+R(x-2.7,-50,5.4,2,'#2a9aa8')+R(x-2.7,-44,5.4,2,'#2a9aa8')+SPIRE(x,-54,6.4,10,'#2a9aa8');}return s;};
S.trabAya=o=>{let s=R(-20,-18,40,18,'#c8a878')+R(-9,-28,18,10,'#c8a878')+SPIRE(0,-28,22,16,'#a8582e')+`<path d="M0 -44 v-4 M-1.6 -46 h3.2" stroke="#e8c25a" stroke-width=".7"/>`;for(let i=0;i<4;i++)s+=WIN(-14+i*8,-13,3,12,o);return s;};
S.amasyaKaya=o=>{let s=P('M-52 0 L-48 -66 L-14 -70 L40 -64 L56 0Z','#a89878');for(let i=0;i<4;i++)s+=`<rect x="${f(-36+i*18)}" y="${f(-50+(i%2)*8)}" width="9" height="12" fill="#2a1d12" opacity=".82"/><rect x="${f(-37+i*18)}" y="${f(-52+(i%2)*8)}" width="11" height="2" fill="#6a5a42" opacity=".8"/>`;
 return s+R(-12,-80,20,10,'#b8a888')+CREN(-12,-80,20,'#b8a888',4);};
S.palis=o=>{let s='';for(let i=0;i<14;i++)s+=P(`M${f(-28+i*4)} 0 V-16 L${f(-26+i*4)} -20 L${f(-24+i*4)} -16 V0Z`,'#8a6a42',0);return s;};
S.ahsap=o=>R(-22,-14,44,14,'#e8d8b0')+P('M-30 -14 L-14 -34 L14 -34 L30 -14Z','#b5502e')+[0,1,2,3,4].map(i=>R(-19+i*9,-14,1.6,14,'#8a4a2a')+WIN(-15+i*9,-10,3,8,o,'#3a2a22')).join('');
S.tepeKule=(w,h)=>o=>R(-w/2,-h,w,h,'#b8523a')+CREN(-w/2,-h,w,'#b8523a',3)+WIN(-1,-h*.6,2,5,o);
S.ratusz=o=>{let s=R(-25,-20,50,20,'#d8b090');for(let i=0;i<7;i++)s+=`<path d="M${f(-22+i*6.5)} 0 V-8 a2.6 2.6 0 0 1 5.2 0 V0Z" fill="#2a1a10" opacity=".7"/>`;for(let i=0;i<9;i++)s+=P(`M${f(-25+i*5.6)} -20 L${f(-22.2+i*5.6)} -25 L${f(-19.4+i*5.6)} -20Z`,'#e8c8a0',0);for(let i=0;i<5;i++)s+=WIN(-19+i*9,-16.6,2.6,5.4,o);return s;};
S.stol=o=>R(-30,-24,60,24,'#b8523a')+P('M-32 -24 L-26 -36 L26 -36 L32 -24Z','#4a5a5a')+[0,1,2,3,4,5,6].map(i=>WIN(-26+i*8.6,-17,3,10,o)).join('');
S.gediminas=o=>tp(50,38,'#6a8a52')(o)+R(-9,-60,18,22,'#b8523a')+CREN(-9,-60,18,'#b8523a',4)+WIN(-1,-52,2,6,o);
Y.S=S;Y.dg=dg;Y.tp=tp;Y.kl=kl;Y.cm=cm;Y.ku=ku;Y.og=og;Y.go=go;
})();
/* ================= ADIM 99b: şehir tablosu ================= */
(function(){
if(typeof window==='undefined'||!window.__anit99||!window.__anit99.Y||window.__anit99.C)return;window.__anit99.C=1;
const {R,P,KB,ONION,SPIRE,WIN,CREN,MN,GD}=window.__anit99.K;const {S,dg,tp,kl,cm,ku,og,go}=window.__anit99.Y;
const f=n=>Math.round(n*10)/10;
const mn=(h,c,cap,w)=>o=>MN(0,h,o,c||'#efe8d8',cap||'#7a8aa0',w||3,2);
const yurtlar=(...x)=>x.map(d=>[S.yurt,d,.9]);
const kz=(extra)=>Object.assign({n:4,roof:'cone'},extra);
const Tn={
 istanbul:[[S.suley,-108,.7],[S.ayasofya,-14,.92],[S.galata,86,.9]],
 edirne:[[cm({r:17,mn:[[-34,76,3],[34,76,3]]}),-6,.95],[cm({r:9,c:'#6a8a8a',mn:[[-18,42,3]]}),92,.85]],
 selanik:[[ku({w:26,h:22,c:'#b0583e',roof:'dome',rf:'#a07a5a'}),-86,1],[cm({r:10,c:'#6a8a7a',mn:[[-20,40,2]]}),-28,.9],[ku({w:20,h:42,c:'#efe8d8',roof:'cren',rf:'#c9bfa8',win:3}),48,1],[kl({w:44,h:12,c:'#d8cdb0',n:3,roof:'flat'}),98,.8]],
 belgrad:[[kl({w:82,h:16,c:'#b8a888',n:5,roof:'flat',hill:24,hc:'#7a8a52',keep:[14,44]}),-6,1],[ku({w:16,h:40,c:'#b8a888',roof:'cren'}),72,.9],[cm({r:9,mn:[[-18,38,2]]}),-92,.9]],
 bursa:[[dg(120,52,'#8f9fb8',1),-10,1],[S.ulu,-4,.95],[ku({w:12,h:16,c:'#2f9a8a',roof:'dome',rf:'#2f9a8a'}),-100,.95]],
 izmir:[[kl({w:70,h:14,c:'#b8a888',n:4,roof:'flat',hill:30,hc:'#8a8a5a'}),-30,1],[cm({r:11,c:'#6a8aa0',mn:[[-22,44,2]]}),62,.9]],
 ankara:[[kl({w:96,h:20,c:'#8f8068',n:6,roof:'flat',hill:34,hc:'#8a7a58',keep:[16,48]}),-4,.95],[cm({r:9,mn:[[-18,40,2]]}),-102,.85]],
 konya:[[S.mevlana,6,.98],[cm({r:12,c:'#5a8aa0',mn:[[-24,48,2]]}),-88,.85]],
 halep:[[S.halep,-12,.9]],
 budin:[[kl({w:62,h:14,c:'#cfc0a0',n:3,roof:'cone',rc:'#a8502e',hill:24,hc:'#7a8a52'}),-24,1],[ku({w:12,h:46,c:'#d8cba8',roof:'tent',rf:'#b8683c',win:3}),44,.9],[mn(50),92,.9]],
 venedik:[[S.sanmarco,-24,.95],[S.campanile,36,.88],[S.ducale,100,.88]],
 zara:[[ku({w:26,h:30,c:'#d5c6a2',roof:'dome',rf:'#a8582e'}),-50,1],[ku({w:12,h:56,c:'#d5c6a2',roof:'cone',rf:'#a8582e',win:3}),22,1],[kl({w:40,h:12,c:'#d8cdb0',n:2,roof:'flat'}),84,.8]],
 kandiye:[[kl({w:58,h:16,c:'#c9bc9a',n:4,roof:'flat'}),-44,1],[o=>R(-2,-48,4,48,'#d8d0bc')+P('M-4 -48 h8 l-1 -6 l-3 2 l-3 -2Z','#e8c25a'),50,1],[ku({w:16,h:28,c:'#e0d4b4',roof:'cone',rf:'#a8582e'}),92,.9]],
 viyana:[[S.stephan,-4,.85],[ku({w:14,h:34,c:'#d8cba8',roof:'dome',rf:'#5a8a6a'}),84,.9]],
 prag:[[kl({w:60,h:14,c:'#e8dcc0',n:3,roof:'cone',rc:'#a8502e',hill:18,hc:'#7a8a52'}),-92,.8],[go({nw:50,nh:30,tw:[[-15,12,58,'sp'],[15,12,58,'sp']],fl:[0,30]}),-14,.95],[ku({w:14,h:42,c:'#b8a88a',roof:'tent',rf:'#4a5a5a'}),70,.9]],
 nurnberg:[[kl({w:82,h:18,c:'#c0b090',n:4,roof:'cone',rc:'#b5502e',hill:30,hc:'#8a7a58',keep:[16,46],kr:'#b5502e'}),-14,1],[go({nw:34,nh:22,tw:[[-9,9,48,'sp'],[9,9,48,'sp']]}),94,.8]],
 moskova:[[ku({w:11,h:64,c:'#efe6d2',roof:'onion',rf:'#d4a84b'}),-88,.9],[S.basil,-6,1],[ku({w:13,h:46,c:'#a8452e',roof:'tent',rf:'#2f8a5a',clock:1,win:1}),74,.95]],
 novgorod:[[kl({w:56,h:14,c:'#a8452e',n:3,roof:'tent',rc:'#2f6a4a'}),-84,.9],[og({w:46,h:24,d:[[-14,6,12,'#9aa6b0'],[0,9,17,'#d4a84b'],[14,6,12,'#9aa6b0'],[-7,5,11,'#9aa6b0'],[7,5,11,'#9aa6b0']]}),0,1],[ku({w:10,h:42,c:'#efe6d2',roof:'onion',rf:'#2f6a5a'}),62,1]],
 smolensk:[[kl({w:96,h:16,c:'#b8523a',n:5,roof:'tent',rc:'#2f6a4a',hill:16,hc:'#6a8a4a'}),0,.95],[og({w:40,h:26,d:[[-10,6,12,'#2a5aa8'],[0,9,17,'#d4a84b'],[10,6,12,'#2a5aa8']]}),-4,1]],
 bahcesaray:[[dg(80,34,'#9a8a6a'),-10,1],[S.hansaray,0,.92]],
 orkapi:[[o=>P('M-52 0 L-46 -26 L46 -26 L52 0Z','#a89a72')+P('M-10 0 V-16 Q0 -30 10 -16 V0Z','#241810',0)+CREN(-46,-26,92,'#a89a72',14)+R(-52,-34,14,34,'#a89a72')+R(38,-34,14,34,'#a89a72')+CREN(-52,-34,14,'#a89a72',3)+CREN(38,-34,14,'#a89a72',3),0,1],...yurtlar(-92,92)],
 saraycik:[[ku({w:16,h:24,c:'#c8a878',roof:'dome',rf:'#2f8aa8'}),0,1],[mn(40,'#e0d4b4','#2f8aa8'),24,1],...yurtlar(-70,-48,52,78)],
 hacitarhan:[[kl({w:72,h:16,c:'#efe6d2',n:4,roof:'tent',rc:'#2f6a5a',keep:[12,38]}),-18,1],[cm({r:9,mn:[[-18,40,2]]}),80,.9],...yurtlar(-100)],
 tebriz:[[dg(120,48,'#9a8a7a',1),0,1],[S.ark,44,.95],[cm({r:12,c:'#1f9ab0',body:'#3a9ab8',mn:[[-22,52,2]]}),-52,.95]],
 kazvin:[[S.talar,-6,.95],[cm({r:10,c:'#2fa0c0',body:'#e8d8b0',mn:[[-18,48,2]]}),86,.9]],
 isfahan:[[dg(130,34,'#a8987a'),0,1],[S.iwan,-6,.95],[o=>R(-14,-16,28,16,'#e8d8b0')+KB(0,-16,12,'#e8d8a0',13)+`<path d="M-9 -22 q9 -6 18 0" stroke="#2f8ab0" fill="none" stroke-width="1"/>`,-84,.9]],
 erdebil:[[dg(100,46,'#8a9ab0',1),0,1],[o=>R(-24,-12,48,12,'#d8c8a0')+KB(0,-12,12,'#2f9ac8',13)+KB(-17,-12,5,'#2f9ac8')+KB(17,-12,5,'#2f9ac8')+R(-6,-18,12,6,'#2f9ac8'),0,1.15]],
 hemedan:[[dg(100,48,'#8a9ab0',1),0,1],[ku({w:30,h:30,c:'#b06a42',roof:'dome',rf:'#b06a42'}),-30,1],[mn(46,'#c8b890','#b06a42'),20,.9]],
 resht:[[tp(130,28,'#5a8a5a'),0,1],[S.ahsap,-30,1],[S.ahsap,52,.75]],
 kahire:[[S.piramit,-4,1.35],[S.sultanhasan,-24,.95],[cm({r:9,c:'#8a7a5a',mn:[[-18,44,2]]}),96,.85]],
 sam:[[S.sam,0,.9]],
 kudus:[[S.sahra,-4,1.05]],
 bagdat:[[S.bagdat,0,.98]],
 erzurum:[[dg(100,40,'#9aa6b8',1),0,1],[kl({w:70,h:14,c:'#8a7a68',n:4,roof:'flat',hill:26,hc:'#8a7a58'}),-70,.8],[S.cifteMinare,34,1]],
 trabzon:[[dg(120,44,'#7a9a7a'),0,1],[S.trabAya,-8,1.05],[ku({w:9,h:44,c:'#c8a878',roof:'cone',rf:'#a8582e'}),30,1],[kl({w:48,h:14,c:'#a89a78',n:3,roof:'flat'}),-80,.8]],
 sofya:[[dg(100,46,'#8a9ab0',1),0,1],[o=>R(-24,-16,48,16,'#b5522e')+R(-24,-9,48,1.6,'#efe6d2',0)+KB(0,-16,10,'#a8502e')+WIN(-8,-13,3,11,o)+WIN(5,-13,3,11,o),0,1.1],[ku({w:24,h:24,c:'#b5522e',roof:'dome',rf:'#8a6a52'}),-62,.9],[mn(38,'#efe8d8','#7a8aa0'),68,.9]],
 kefe:[[kl({w:92,h:18,c:'#bfb090',n:6,roof:'flat'}),0,.95],[ku({w:16,h:48,c:'#bfb090',roof:'cren'}),-56,.9],[cm({r:9,mn:[[-18,38,2]]}),84,.8]],
 amasya:[[S.amasyaKaya,6,.95],[cm({r:10,mn:[[-20,42,2]]}),-86,.9]],
 azak:[[kl({w:62,h:14,c:'#b8a888',n:4,roof:'flat',keep:[12,32]}),-10,1],[cm({r:8,mn:[[-16,34,2]]}),66,.9]],
 roma:[[S.kolezyum,-34,1.15],[S.pantheon,62,1],[S.angelo,112,.85]],
 floransa:[[S.duomo,-16,.9],[S.giotto,32,.9],[S.vecchio,98,.8]],
 napoli:[[S.vesuv,44,1.1],[kl({w:56,h:20,c:'#cbbd9a',n:4,roof:'flat'}),-34,1],[ku({w:14,h:30,c:'#e0d4b4',roof:'dome',rf:'#c4603a'}),32,1]],
 cenova:[[S.sanlorenzo,-26,.95],[S.lanterna,66,1],[kl({w:36,h:14,c:'#cfbf9a',n:2,roof:'flat'}),104,.7]],
 paris:[[go({nw:52,nh:30,tw:[[-17,13,52,'flat'],[17,13,52,'flat']],fl:[8,36],c:'#cdc4ae',rf:'#5a6a72'}),-4,1],[ku({w:10,h:32,c:'#d8cfb8',roof:'tent',rf:'#4a5a5a'}),-78,.9],[ku({w:14,h:36,c:'#c8bfa8',roof:'cone',rf:'#4a5a5a'}),78,.9]],
 lyon:[[tp(90,40,'#7a9a62'),-30,1],[ku({w:10,h:14,c:'#e8dcc0',roof:'cone',rf:'#a8502e'}),-30,.9],[go({nw:36,nh:22,tw:[[-12,10,42,'flat'],[12,10,42,'flat']]}),40,1]],
 marsilya:[[kl({w:46,h:18,c:'#cbbd9a',n:3,roof:'flat'}),-52,1],[go({nw:34,nh:22,tw:[[0,12,42,'cren']],rose:0}),12,.95],[kl({w:34,h:12,c:'#cbbd9a',n:3,roof:'cone',rc:'#a8502e'}),90,.8]],
 krakow:[[kl({w:64,h:16,c:'#e8d8b0',n:4,roof:'cone',rc:'#a8502e',hill:18,hc:'#7a8a52',dome:[18,6,13,'#d4a84b']}),-64,.95],[go({nw:40,nh:24,c:'#b8523a',tw:[[-12,12,64,'kr'],[12,12,52,'kb']],rose:0}),52,.95]],
 varsova:[[S.stol,0,1],[ku({w:10,h:38,c:'#b8523a',roof:'tent',rf:'#4a6a5a'}),-34,.95],[ku({w:12,h:48,c:'#b8523a',roof:'dome',rf:'#4a6a5a',clock:1}),30,.95],[go({nw:26,nh:20,tw:[[0,9,34,'sp']],rose:0}),92,.8]],
 lviv:[[ku({w:12,h:58,c:'#d8cba8',roof:'step',rf:'#4a5a5a',clock:1}),-8,1],[ku({w:10,h:46,c:'#e8dcc0',roof:'dome',rf:'#5a8a6a'}),50,1],[go({nw:34,nh:22,tw:[[0,10,40,'sp']],rose:0}),-76,.9]],
 wilno:[[S.gediminas,-70,.95],[go({nw:26,nh:32,c:'#b8523a',tw:[[-8,8,44,'sp'],[8,8,44,'sp']]}),10,1],[ku({w:12,h:38,c:'#efe6d2',roof:'cone',rf:'#4a5a5a'}),70,.9]],
 kiev:[[og({w:52,h:28,d:[[-20,5.6,12,'#2f8a5a'],[-10,5.6,12,'#2f8a5a'],[0,9,18,'#d4a84b'],[10,5.6,12,'#2f8a5a'],[20,5.6,12,'#2f8a5a']]}),-8,1],[ku({w:10,h:48,c:'#efe6d2',roof:'onion',rf:'#d4a84b'}),64,1],[tp(60,22,'#6a8a52'),-70,1]],
 minsk:[[og({w:22,h:16,c:'#a8805a',d:[[0,5,11,'#3a7a5a']]}),-8,1.1],[S.palis,46,1],[ku({w:10,h:34,c:'#8a6a42',roof:'tent',rf:'#6a4a2a'}),-52,1]],
 danzig:[[go({nw:60,nh:28,c:'#a8452e',tw:[[-20,14,52,'sp'],[20,14,52,'sp']],rose:0}),-6,.95],[S.zuraw,88,.85]],
 poznan:[[S.ratusz,-6,1],[ku({w:10,h:46,c:'#d8b090',roof:'step',rf:'#4a5a5a'}),-6,1],[go({nw:30,nh:24,tw:[[-8,8,40,'sp'],[8,8,40,'sp']],rose:0}),80,.8]],
 konigsberg:[[R2=>'',0,0],[o=>R(-30,-24,60,24,'#b8523a')+P('M-32 -24 L-26 -34 L26 -34 L32 -24Z','#6a3a2a')+R(22,-62,12,38,'#b8523a')+CREN(22,-62,12,'#b8523a',3)+R(24,-70,8,8,'#b8523a')+SPIRE(28,-70,10,10,'#4a6a5a')+WIN(-8,-16,3,9,o)+WIN(2,-16,3,9,o),-10,1],[go({nw:36,nh:22,c:'#a8452e',tw:[[0,12,34,'flat']],rose:0}),-80,.9]],
 riga:[[S.petri,-14,1],[o=>R(-14,-18,28,18,'#d8c098')+P('M-16 -18 L-10 -26 L-5 -26 L0 -34 L5 -26 L10 -26 L16 -18Z','#c8a878'),52,.9],[ku({w:16,h:30,c:'#b8523a',roof:'cone',rf:'#8a3a22'}),96,.8]],
 kazan:[[S.soyembika,-60,.95],[kl({w:76,h:16,c:'#efe6d2',n:4,roof:'tent',rc:'#2f6a5a',hill:14,hc:'#6a8a4a'}),10,.95],[mn(48,'#efe8d8','#2f8a6a',3.2),78,1]],
 nijni:[[kl({w:86,h:18,c:'#a8452e',n:6,roof:'tent',rc:'#4a5a5a',hill:22,hc:'#6a8a4a'}),-8,.95],[og({w:24,h:20,d:[[0,6,13,'#2a5aa8']]}),-10,.9]],
 yaroslavl:[[kl({w:70,h:12,c:'#efe6d2',n:3,roof:'tent',rc:'#2f6a4a'}),-10,.9],[og({w:44,h:22,d:[[-12,6,12,'#2a5aa8'],[0,8,16,'#2a5aa8'],[12,6,12,'#2a5aa8'],[-6,4.6,11,'#d4a84b'],[6,4.6,11,'#d4a84b']]}),-6,1.05]],
 ryazan:[[og({w:40,h:30,d:[[-10,6,12,'#d4a84b'],[0,9,17,'#d4a84b'],[10,6,12,'#d4a84b']]}),-12,1],[ku({w:10,h:52,c:'#efe6d2',roof:'onion',rf:'#2a5aa8'}),50,1],[kl({w:50,h:12,c:'#a8452e',n:3,roof:'tent',rc:'#2f6a4a'}),-88,.8]],
 vologda:[[og({w:46,h:32,d:[[-14,6,13,'#2a5aa8'],[-5,6,13,'#2a5aa8'],[5,6,13,'#2a5aa8'],[14,6,13,'#2a5aa8'],[0,9,18,'#d4a84b']]}),0,1.05],[kl({w:60,h:10,c:'#efe6d2',n:3,roof:'tent',rc:'#2f6a4a'}),-84,.8]],
 pskov:[[kl({w:82,h:16,c:'#efe6d2',n:5,roof:'tent',rc:'#2f6a4a',hill:16,hc:'#6a8a4a'}),0,.95],[og({w:30,h:30,d:[[0,9,16,'#2a5aa8']]}),-4,1.05]],
 lyonDummy:[]
};
delete Tn.lyonDummy;Tn.konigsberg=Tn.konigsberg.filter(x=>x[2]);
window.__anit99.T=Tn;
const _sc=simgeCiz;
simgeCiz=function(c,o){
 const L=Tn[c];if(!L)return _sc.apply(this,arguments);
 try{o=o||{};let s=GD+`<g transform="translate(180 118) scale(.85)">`;
  L.forEach(([fn,dx,sc])=>{dx=Math.abs(dx)>30?Math.sign(dx)*(30+(Math.abs(dx)-30)*.62):dx;s+=`<g transform="translate(${f(dx)} 0) scale(${sc})">${fn(o)}</g>`;});
  return s+'</g>';}catch(e){return _sc.apply(this,arguments);}};
})();

/* ================= ADIM 99c: EVLER — renk çeşitliliği, hacim, gölge, baca ================= */
(function(){
if(typeof window!=='undefined'&&window.__ev99)return;if(typeof window!=='undefined')window.__ev99=1;
const PAL={osm:['#efe6d2','#e8d4b0','#d9c3a0','#f0dcc0','#c9b08a','#e6d0b8','#f4ecd8'],saf:['#dcc49c','#d4b58a','#e0cba8','#c8a878'],kir:['#e8dcc0','#d8c8a0','#e0d0b0','#c8b48a'],
 ven:['#e8a878','#e8c090','#d89870','#f0d0a0','#c88a68','#e0b070'],ita:['#e8c48a','#e0a878','#f0d8a8','#d8b080','#eab890'],alm:['#efe3c4','#e8d8b0','#f0e8d0','#e0d0a8','#e8c8a8'],
 fra:['#e6dccb','#d8ccb0','#efe6d6','#ddd0b8'],leh:['#efe3c4','#e8c8a8','#d8c8a8','#e0b890','#e8d0a0'],mos:['#b88a5a','#a87a4a','#c8985a','#946a3e','#a8864e']};
const _e=evCiz;
evCiz=function(x,y,w,h,kul,o){
 const hs=(typeof hsh==='function')?hsh('ev'+Math.round(x)+'_'+Math.round(y)+kul):Math.round(x*7+y*13);
 const o2=Object.assign({},o||{});const pal=PAL[kul]||PAL.osm;if(!o2.renk)o2.renk=pal[hs%pal.length];
 let s=_e.call(this,x,y,w,h,kul,o2);
 try{
  const gece=o2.gece;
  /* hacim: soldan gölge, sağdan ışık */
  s+=`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${(+w).toFixed(1)}" height="${(+h).toFixed(1)}" fill="url(#anH)" opacity=".75" pointer-events="none"/>`;
  /* yere düşen gölge */
  s+=`<ellipse cx="${(x+w/2-3).toFixed(1)}" cy="${(y+h+.6).toFixed(1)}" rx="${(w*.62).toFixed(1)}" ry="1.7" fill="#1c0f06" opacity="${gece?.18:.26}" pointer-events="none"/>`;
  /* baca ve duman */
  if(w>20&&(hs>>>3)%3===0&&kul!=='saf'){const cx=x+w*(.18+((hs>>>5)%3)*.08),cy=y-h*(kul==='alm'||kul==='fra'?.55:.28);
   s+=`<rect x="${(cx-1.3).toFixed(1)}" y="${(cy-5).toFixed(1)}" width="2.6" height="5.4" fill="#8a6a52" stroke="#3a2a18" stroke-width=".3"/><rect x="${(cx-1.6).toFixed(1)}" y="${(cy-5.6).toFixed(1)}" width="3.2" height="1" fill="#6a4a38"/><circle class="duman d${1+(hs>>>7)%2}" cx="${cx.toFixed(1)}" cy="${(cy-7).toFixed(1)}" r="2" fill="#d8d8d8" opacity=".7"/>`;}
  /* saksı / çamaşır ipi */
  if(w>26&&(hs>>>9)%4===0)s+=`<path d="M${(x+3).toFixed(1)} ${(y+h*.5).toFixed(1)} Q${(x+w*.3).toFixed(1)} ${(y+h*.58).toFixed(1)} ${(x+w*.6).toFixed(1)} ${(y+h*.5).toFixed(1)}" stroke="#4a3a2a" stroke-width=".3" fill="none"/>${[.12,.28,.44].map((q,i)=>`<rect x="${(x+3+w*q).toFixed(1)}" y="${(y+h*.53).toFixed(1)}" width="2.2" height="3" fill="${['#b3261e','#efe6d2','#2a5aa8'][i]}"/>`).join('')}`;
 }catch(e){}
 return s;};
})();

/* ================= ADIM 100: YASAK AŞK · GİZLİ ÇOCUK · HAREM · ENTRİKA — mantık ================= */
(function(){
if(typeof window==='undefined'||window.__as9)return;window.__as9={};
const X=window.__as9;
const A9=()=>{S.ask9=S.ask9||{};const a=S.ask9;a.sv=a.sv||{};a.gc=a.gc||[];a.hr=a.hr||[];a.bek=a.bek||[];a.ent=a.ent||{ic:0,dis:0};a.destek=a.destek||{};a.av=a.av||null;a.casusBit=a.casusBit||0;a.pusuGun=a.pusuGun||0;a.olayGun=a.olayGun||0;return a;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ERK=()=>S.cins!=='kadin';/* oyuncu erkekse hedef hanım, kadınsa bey */
const hn=()=>ERK()?'k':'e';
const KRAL_BASKENT={istanbul:'osm',venedik:'ven',viyana:'alm',moskova:'mos',bahcesaray:'kir',kazvin:'saf'};
const KRAL_UNVAN={osm:'Padişah',ven:'Doge',alm:'Arşidük',mos:'Knez',kir:'Han',saf:'Şah',ita:'Dük',fra:'Kral',leh:'Kral'};window.__KRAL_UNVAN=KRAL_UNVAN;
function hedefler(c){const E=CITY_EK[c],h=[];
 h.push({key:'l:'+c,c,tur:'lord',kral:null,unvan:E.unvan+' '+E.lord,kim:`${ekle(E.lord,'in')} ${ERK()?'hanımı':'eşi'}`});
 const kk=KRAL_BASKENT[c];if(kk&&nam()>=2)h.push({key:'k:'+kk,c,tur:'kral',kral:kk,unvan:KRAL_UNVAN[kk],kim:`${KRAL_UNVAN[kk]}’ın ${ERK()?'haseki hanımı':'eşi'}`});
 return h;}
function sev(t){const A=A9();let s=A.sv[t.key];if(!s){const kul=SEHIR_KULTUR(t.c);s=A.sv[t.key]={key:t.key,id:'as'+(Object.keys(A.sv).length+1)+t.key.length,ad:adSec(kul,hn()),c:t.c,tur:t.tur,kral:t.kral,kim:t.kim,yas:19+Math.floor(Math.random()*12),kul,gonul:0,risk:0,tanis:false,son:-99,hamile:null,mek:0,buluste:0,yakali:false};}return s;}
const lordAd=s=>s.tur==='kral'?KRAL_UNVAN[s.kral]:CITY_EK[s.c].lord;
const durumOk=()=>!S.aktif&&!S.savas&&!S.duello&&!S.enc;
/* ---------- küçük etki uygulayıcı ---------- */
function ap(e,c){let m=[];const A=A9();
 if(e.para){S.para=Math.max(0,S.para+e.para);m.push(`💰 ${e.para>0?'+':''}${e.para}`);}
 if(e.it&&e.it>0){itibarEkle(e.it);m.push(`⭐ +${e.it}`);}
 if(e.ic){A.ent.ic=cl(A.ent.ic+e.ic,0,100);m.push(`🕸 iç gerilim ${e.ic>0?'+':''}${e.ic}`);}
 if(e.dis){A.ent.dis=cl(A.ent.dis+e.dis,0,100);m.push(`🕸 dış tehdit ${e.dis>0?'+':''}${e.dis}`);}
 if(e.can){S.can=cl((S.can??100)+e.can,5,100);m.push(`❤ can ${e.can>0?'+':''}${e.can}`);}
 if(e.risk&&c&&c.s){c.s.risk=cl(c.s.risk+e.risk,0,100);}
 ['a','b'].forEach(w=>{const d=e['k'+w];if(d&&c&&c[w]){c[w].kisk=cl(c[w].kisk+d,0,100);m.push(`💢 ${c[w].ad} kıskançlık ${d>0?'+':''}${d}`);}});
 if(e.kall){A.hr.forEach(w=>w.kisk=cl(w.kisk+e.kall,0,100));m.push(`💢 hanımlar ${e.kall>0?'+':''}${e.kall}`);}
 if(e.go){A.hr.forEach(w=>w.gonul=cl(w.gonul+e.go,0,100));}
 if(e.lord&&c&&c.c){S.lordIliski[c.c]=cl((S.lordIliski[c.c]||0)+e.lord,0,100);}
 if(e.bk){kazan(e.bk,6);}
 if(e.sk){kazan(e.sk[0],e.sk[1]);m.push(`📈 ${e.sk[0]} +${e.sk[1]}`);}
 if(e.mor){S.asker.moral=cl(S.asker.moral+e.mor,0,100);m.push(`🛡 moral ${e.mor>0?'+':''}${e.mor}`);}
 if(e.stok){S.stok[e.stok[0]]=(S.stok[e.stok[0]]||0)+e.stok[1];m.push(`📦 ${MALLAR[e.stok[0]].ad} +${e.stok[1]}`);}
 if(e.rall){Object.values(A.sv).forEach(s=>s.risk=cl(s.risk+e.rall,0,100));}
 if(e.av&&c&&c.s)X.dusman(c.s,e.av>1);
 return m;}
X.ap=ap;
/* ---------- düşmanlık ---------- */
X.dusman=function(s,sert){const A=A9();if(!A.av||sert)A.av={c:s.c,lord:lordAd(s),kral:s.kral||null,bas:S.gun,sert:!!sert};
 S.lordIliski[s.c]=0;s.yakali=true;
 if(s.kral){const D=diplo(s.kral);D.d='savas';D.bas=S.gun;D.skor=0;D.il=-100;D.ateskeBit=0;D.vasal=false;D.ittifak=false;}
 gunlukYaz(`💢 ${lordAd(s)} aşkını öğrendi; sana düşman oldu.`);};
X.barisKanParasi=function(){const A=A9();if(!A.av)return null;const bd=A.av.kral?3500:1500;if(S.para<bd)return `Kan parası için ${bd} akçe gerek.`;
 S.para-=bd;const k=A.av.kral;if(k){const D=diplo(k);D.d='ateskes';D.ateskeBit=S.gun+90;}A.av=null;itibarEkle(0);gunlukYaz('🕊 Kan parası ödendi; düşmanlık sona erdi.');return `🕊 ${bd} akçe kan parası ödedin. Düşman aile, intikamı bıraktı; yine de aranızda soğukluk var.`;};
/* ---------- eylemler ---------- */
X.islem=function(d){const A=A9();const k=d.k;
 if(k==='ac'){UI.as9={tab:UI.as9&&UI.as9.tab||'sv'};S.aw={tip:'hub'};kaydet();render();window.scrollTo(0,0);return;}
 if(k==='kapat'){S.aw=null;kaydet();render();window.scrollTo(0,0);return;}
 if(k==='sek'){UI.as9=UI.as9||{};UI.as9.tab=d.v;S.aw={tip:'hub'};render();return;}
 if(k==='devam'){const a0=S.aw;if(a0&&a0.don==='kisi'&&A.sv[a0.key])S.aw={tip:'kisi',key:a0.key};else if(a0&&a0.don==='hub'){UI.as9=UI.as9||{};if(a0.tab)UI.as9.tab=a0.tab;S.aw={tip:'hub'};}else{S.aw=null;const b=A.bek.shift();if(b)S.aw=b;}kaydet();render();window.scrollTo(0,0);return;}
 if(k==='baris'){const m=X.barisKanParasi();S.aw={tip:'sonuc',sahne:'mektup',m,ba:'Tamam'};kaydet();render();return;}
 if(k==='casus'){if(S.para<200){toast('200 akçe gerek');return;}S.para-=200;A.casusBit=S.gun+60;S.aw={tip:'sonuc',sahne:'casus',m:'🕵 Güvendiğin bir adamı saray hizmetkârlarının arasına soktun. 60 gün boyunca yakalanma ihtimalin azalır ve dışarıdan gelen tehditleri erken duyarsın.',ba:'Tamam'};kaydet();render();return;}
 if(k==='sev'){const t=hedefler(S.sehir).find(x=>x.key===d.key);if(!t)return;const s=sev(t);UI.as9=UI.as9||{};UI.as9.hedef=s.key;S.aw={tip:'kisi',key:s.key};kaydet();render();window.scrollTo(0,0);return;}
 if(k==='geri'){S.aw={tip:'hub'};render();return;}
 if(k==='gen'&&X.genSec)return X.genSec(+d.i);
 if(k==='egit'&&X.egit)return X.egit(d.ad,d.e);
 if(k==='gorev'&&X.gorev)return X.gorev(d.id,d.e);
 if(k==='eylem')return X.eylem(d.e,d.key);
 if(k==='yak')return X.yakalaSec(d.e);
 if(k==='olay')return X.olaySec(+d.i);
 if(k==='varis')return X.varisSec(d.e,d.id);
 if(k==='hHediye'||k==='hVakit'){const w=A.hr.find(x=>x.id===d.id);if(!w)return;
   if(k==='hHediye'){if(S.para<100){toast('100 akçe gerek');return;}S.para-=100;w.gonul=cl(w.gonul+10,0,100);w.kisk=cl(w.kisk-15,0,100);S.aw={tip:'sonuc',sahne:'harem',m:`🎁 ${w.ad} hediyeni kabul etti; kaşları gevşedi.`,ba:'Tamam',don:'hub'};}
   else{w.gonul=cl(w.gonul+6,0,100);w.kisk=cl(w.kisk-8,0,100);S.aw={tip:'sonuc',sahne:'harem',m:`🕯 ${w.ad} ile akşamı baş başa geçirdin. Kıskançlığı yatıştı.`,ba:'Tamam',don:'hub'};}
   kaydet();render();return;}
 if(k==='haremAl'){return X.haremAl(d.id);}
};
X.eylem=function(e,key){const A=A9();const s=A.sv[key];if(!s)return;const E=CITY_EK[s.c];
 if(S.sehir!==s.c||!durumOk()){toast('Bunun için o şehirde olmalısın');return;}
 let m='',sahne='mektup';const gz=(S.beceri.siyaset+S.beceri.izsurme)/3000;
 if(e==='tanis'){const need=s.tur==='kral'?2:1;if(nam()<need){toast(`Bu hanıma yaklaşmak için nam ${NAM[need].ad} olmalı`);return;}
   s.tanis=true;s.gonul+=6;s.risk+=2;sahne='gece';m=`Divanda ${s.ad} ile göz göze geldin. ${ERK()?'Peçesinin arkasından':'Bakışlarıyla'} sana bir an fazla baktı. ${s.kim} olduğunu biliyorsun; bu oyun tehlikeli.`;}
 else if(e==='mektup'){if(!s.tanis||S.para<30){toast('30 akçe gerek / önce tanışmalısın');return;}S.para-=30;const g=6+Math.round(S.beceri.hitabet/60)+Math.floor(Math.random()*6);s.gonul=cl(s.gonul+g,0,100);s.risk=cl(s.risk+5,0,100);s.mek++;
   m=`Güvendiğin bir cariye mektubunu ${s.ad}’a ulaştırdı. Cevabı mühürlü ve kokulu geldi. (gönül +${g})`;}
 else if(e==='hediye'){if(!s.tanis){toast('Önce tanışmalısın');return;}const l=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);
   if(l.length){S.stok[l[0]]--;m=`${MALLAR[l[0]].ad} hediyeni gizlice gönderdin; ${s.ad} onu saklıyor.`;}else{if(S.para<150){toast('Hediye ya da 150 akçe gerek');return;}S.para-=150;m=`150 akçelik bir hediyeyi aracı vasıtasıyla yolladın.`;}
   s.gonul=cl(s.gonul+12,0,100);s.risk=cl(s.risk+4,0,100);}
 else if(e==='bulus'){if(s.gonul<40){toast('Gönül 40 olmadan buluşamazsın');return;}if(s.son===S.gun){toast('Bu gece zaten buluştunuz; gün geçsin');return;}
   const casus=A.casusBit>S.gun;let p=.1+s.risk/220+(s.tur==='kral'?.08:0)-gz-(casus?.1:0);p=cl(p,.04,.75);
   if(Math.random()<p){S.aw={tip:'yakala',key:key};kaydet();render();window.scrollTo(0,0);return;}
   s.son=S.gun;s.buluste++;s.gonul=cl(s.gonul+8,0,100);s.risk=cl(s.risk+11,0,100);sahne='gece';
   const r=Math.random();m=`Gece yarısı bahçe kapısı aralandı; ${s.ad} ile kimse görmeden buluştunuz. `;
   if(!s.hamile&&s.buluste>=2&&r<.22){s.hamile={gun:S.gun};m+='Aylar sonra bir haber gelecek gibi...';}
   else if(r<.5){const ipucu=['Lordun sandık anahtarlarını nerede sakladığını fısıldadı.','Sarayda kendi ordusunun maaşını geciktirdiğini anlattı.','Bir sonraki sefer planını kulağına söyledi.'];m+=rnd(ipucu);kazan('siyaset',8);itibarEkle(4);}
   else m+='Sabaha karşı ayrıldınız; kalbin hızlı atıyor.';}
 else if(e==='kes'){s.gonul=0;s.risk=Math.max(0,s.risk-20);S.aw={tip:'sonuc',sahne:'mektup',m:`${s.ad} ile ilişkini bitirdin. Sırlar sende kaldı.`,ba:'Tamam',don:'hub'};kaydet();render();return;}
 S.aw={tip:'sonuc',sahne,m,ba:'Devam',don:'kisi',key};kaydet();render();window.scrollTo(0,0);};
/* ---------- yakalanma ---------- */
X.yakalaSec=function(e){const A=A9();const aw=S.aw;const s=A.sv[aw&&aw.key];if(!s)return;const E=CITY_EK[s.c],lord=lordAd(s),kral=s.tur==='kral';
 const bit=(m,ok,dus)=>{if(dus)X.dusman(s,dus>1);s.risk=cl(s.risk+(ok?10:25),0,100);S.aw={tip:'sonuc',sahne:ok?'gece':'yakala',m,ba:'Devam',don:'kisi',key:s.key};kaydet();render();window.scrollTo(0,0);};
 if(e==='duello'){S.aw=null;duelloBaslat({tip:'as9',ad:`${lord} kapıcıbaşısı`,hasar:14+(kral?8:0),sure:3,ek:kral?2:1,as9:{key:s.key,g:'yakala'}});kaydet();render();window.scrollTo(0,0);return;}
 if(e==='kac'){const p=cl(.32+(S.beceri.binicilik+S.beceri.izsurme)/500,.15,.8);if(Math.random()<p)bit(`Duvardan atladın, atının üstünde karanlığa karıştın. Muhafızlar seni göremedi ama kimin olduğunu tahmin ediyorlar.`,true,1);
   else{S.para=Math.max(0,S.para-300);bit(`Kaçarken yakalandın. Muhafızlar kemerini ve 300 akçeni aldı; ${lord} her şeyi öğrendi.`,false,kral?2:1);}return;}
 if(e==='rusvet'){const c=kral?700:400;if(S.para<c){toast(`${c} akçe gerek`);return;}S.para-=c;const p=cl(.5+S.beceri.siyaset/400,.3,.85);
   if(Math.random()<p)bit(`${c} akçe cebe girdi, muhafızların dili düğümlendi. Bu gece olmamış sayılacak.`,true,0);else bit(`Muhafız parayı aldı ama yine de seni ele verdi. ${lord} öfkeden deliye döndü.`,false,kral?2:1);return;}
 if(e==='af'){if((S.lordIliski[s.c]||0)<50&&nam()<3){toast('Af için ilişki 50 ya da nam Nam salmış olmalı');return;}const p=.4;
   if(Math.random()<p){S.lordIliski[s.c]=cl((S.lordIliski[s.c]||0)-40,0,100);bit(`${lord} seni dinledi. Çok sert sözler ettikten sonra "bir daha olmaz" diyerek bıraktı. Lordun gözünde küçük düştün.`,true,0);}
   else bit(`Af dilemen ${lord}’ı daha da öfkelendirdi: "Ayağıma gelip şimdi mi saygı?"`,false,1);return;}
};
/* düello bitiş kancası */
(function(){const _kapat=duelloKapat,_bitir=duelloBitir;
 duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='as9'){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=z?'Kapıcıbaşını yere serdin; yol açıldı.':'Kapıcıbaşı seni yenip kolundan tuttu.';d.chg=fark(p);return;}return _bitir.apply(this,arguments);};
 duelloKapat=function(){const d=S.duello;if(d&&d.tip==='as9'){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;X.duelloSon(d);return;}return _kapat.apply(this,arguments);};})();
X.duelloSon=function(d){const A=A9();const g=d.as9||{};const s=A.sv[g.key];
 if(g.g==='yakala'&&s){const kral=s.tur==='kral';
   if(d.zafer){itibarEkle(30);kazan('dovus',14);X.dusman(s,false);S.aw={tip:'sonuc',sahne:'yakala',m:`Kapıcıbaşını devirip karanlığa karıştın. ${lordAd(s)} yine de kimin yaptığını biliyor; düşmanlık başladı.`,ba:'Devam',don:'kisi',key:s.key};}
   else{S.para=Math.max(0,S.para-400);S.can=cl((S.can??100)-20,5,100);X.dusman(s,kral);S.aw={tip:'sonuc',sahne:'yakala',m:`Yenildin, 400 akçen alındı ve sokağa atıldın. ${lordAd(s)} seni artık canlı istemiyor.`,ba:'Devam',don:'kisi',key:s.key};}}
 else if(g.g==='pusu'){if(d.zafer){itibarEkle(25);S.aw={tip:'sonuc',sahne:'casus',m:'Kiralık katili devirdin. Üstünde lordun mührünü taşıyan bir kese vardı.',ba:'Tamam'};S.para+=150;}else{S.can=cl((S.can??100)-25,5,100);S.para=Math.max(0,S.para-250);S.aw={tip:'sonuc',sahne:'casus',m:'Katil seni yaralayıp keseni alarak kayboldu. Bir daha dikkatli ol.',ba:'Tamam'};}}
 else if(g.g==='suik'){if(d.zafer){itibarEkle(30);S.aw={tip:'sonuc',sahne:'casus',m:'Suikastçıyı yakaladın; kimin yolladığını itiraf ettirdin ve harem güvenliği arttı.',ba:'Tamam'};A.ent.dis=cl(A.ent.dis-20,0,100);}else{S.can=cl((S.can??100)-30,5,100);S.aw={tip:'sonuc',sahne:'casus',m:'Suikastçı seni hançerle yaraladı ve pencereden kaçtı.',ba:'Tamam'};A.ent.dis=cl(A.ent.dis+10,0,100);}}
 kaydet();render();window.scrollTo(0,0);};
/* ---------- harem ---------- */
X.haremAl=function(id){const A=A9();const k=S.kisiler.find(x=>x.id===id);if(!k||!S.es||k.evli||k.gonul<70||nam()<2){toast('Şart: evli, nam Saygın, gönül 70');return;}
 const bd=Math.round((MEHIR[k.tur]||300)*1.6);if(S.para<bd){toast(`${bd} akçe gerek`);return;}
 if(k.tur==='lord'&&(S.lordIliski[k.sehir]||0)<40){toast('Lordla ilişki 40 olmalı');return;}
 if(!A.hr.some(x=>x.id===S.es)){const e0=S.kisiler.find(x=>x.id===S.es);if(e0)A.hr.push({id:e0.id,ad:e0.ad,kim:e0.kim,sehir:e0.sehir,tur:e0.tur,gonul:70,kisk:10,bas:S.esGun||S.gun,cocuk:0,son:S.gun,ana:true,kul:e0.kul,cins:e0.cins});}
 S.para-=bd;k.evli=true;A.hr.push({id:k.id,ad:k.ad,kim:k.kim,sehir:k.sehir,tur:k.tur,gonul:60,kisk:25,bas:S.gun,cocuk:0,son:S.gun,kul:k.kul,cins:k.cins});
 A.hr.forEach(w=>{if(w.id!==k.id)w.kisk=cl(w.kisk+25,0,100);});
 if(k.tur==='lord'){S.lordIliski[k.sehir]=cl((S.lordIliski[k.sehir]||0)+25,0,100);itibarEkle(80);}
 gunlukYaz(`🏰 ${k.ad} ikinci eşin oldu (harem).`);S.sohbet=null;
 S.aw={tip:'sonuc',sahne:'harem',m:`💍 ${k.ad} ile evlendin; haremin büyüdü. ${A.hr.length>=2?'İlk eşin ve diğerleri bakışlarını kaçırmıyor. Entrika çıkacak gibi.':''}`,ba:'Harema bak',don:'hub',tab:'hr'};kaydet();render();window.scrollTo(0,0);};
X.haremGun=function(){const A=A9();if(!A.hr.length)return;
 if(S.gun%30===0){const n=A.hr.length,gid=n*35;if(S.para>=gid)S.para-=gid;else{A.hr.forEach(w=>w.kisk=cl(w.kisk+10,0,100));gunlukYaz('Harem harcamaları ödenemedi; hanımlar sızlanıyor.');}
  A.hr.forEach(w=>{w.kisk=cl(w.kisk+(n-1)*2-(w.gonul>70?3:0),0,100);w.gonul=cl(w.gonul-(w.kisk>70?3:0)+(w.kisk<30?1:0),0,100);
   if((S.gun-w.son)>=330&&S.evBirlik!=null&&S.gun-S.evBirlik<=30&&!(window.__ev159&&window.__ev159.odaDolu()>=window.__ev159.odaKap())&&Math.random()<.2&&w.cocuk<5){w.son=S.gun;w.cocuk++;const cins=Math.random()<.5?'k':'e';const ad=rnd((ADLAR[cins][w.kul||'osm']||ADLAR[cins].osm).filter(a=>!(S.cocuklar||[]).some(c=>c.ad===a))||['Yeni']);
    S.cocuklar=(S.cocuklar||[]).concat([{ad:ad||'Yeni',cins,dogum:S.gun,anne:w.ad}]);gunlukYaz(`${w.ad} bir ${cins==='k'?'kız':'oğul'} doğurdu: ${ad}.`);toast(`👶 ${w.ad} ${cins==='k'?'kız':'oğul'} doğurdu`);}});
  const ort=A.hr.reduce((a,w)=>a+w.kisk,0)/n;A.ent.ic=cl(Math.round(n>1?ort*.9+n*3:ort*.3),0,100);
  if(A.ent.ic>=85&&Math.random()<.5){A.ent.ic-=20;const w=rnd(A.hr);S.can=cl((S.can??100)-18,5,100);gunlukYaz(`${w.ad} kıskançlıktan sana zehirli şerbet uzattı.`);A.bek.push({tip:'sonuc',sahne:'harem',m:`💀 ${w.ad}, kıskançlıktan çıldırıp şerbetine zehir kattı! Zamanında fark ettin ama çok kötü oldun. Haremdeki gerginlik sınırı aştı. (can -18)`,ba:'Tamam'});}
  if(A.hr.length>=2&&S.gun>A.olayGun&&Math.random()<.55){A.olayGun=S.gun+18;X.olayUret(true);}
  else if(S.gun>A.olayGun&&Math.random()<.35&&(Object.values(A.sv).some(s=>s.gonul>=30)||A.hr.length)){A.olayGun=S.gun+18;X.olayUret(false);}}};
/* ---------- olaylar ---------- */
const OL={
 zehir:{s:'harem',ic:1,b:'Zehirli şerbet',m:c=>`${c.a.ad} ile ${c.b.ad} arasındaki kıskançlık kanlı bir noktaya geldi. Mutfaktan bir hizmetçi, ${c.b.ad} için hazırlanan şerbetin "acı badem" koktuğunu fısıldıyor.`,o:[
  {t:'🔍 Mutfağı denetle',p:c=>.45+S.beceri.bilgi/400,ok:{ic:-12,it:20,ka:12},ko:{can:-15,kb:20,ic:15},mo:'Hizmetçilerin sorgusunda şerbeti bir cariyenin hazırladığı ortaya çıktı.',mk:'Şerbeti kimin hazırladığı bulunamadı; zehir ayakları altında dökülmüştü.'},
  {t:'👸 Hizmetçiyi sorguya çek',p:c=>.6,ok:{ka:-15,ic:-8,it:10},ko:{kall:10,it:-20},mo:'Cariye itiraf etti: emri veren oydu. Cezası verildi.',mk:'Suçsuz bir hizmetçiyi cezalandırdın; hanımlar seni adaletsiz buldu.'},
  {t:'🤫 Örtbas et (150 akçe)',p:c=>1,ok:{para:-150,ic:10},ko:{},mo:'Olay kapatıldı ama ateş küllerin altında yanıyor.',mk:''}]},
 dedikodu:{s:'harem',ic:1,b:'Harem dedikodusu',m:c=>`${c.a.ad} bütün haremde ${c.b.ad} için "bir sevgilisi var" diye dedikodu yayıyor. ${c.b.ad} gözyaşları içinde sana geldi.`,o:[
  {t:'🔎 Gerçeği araştır',p:c=>.5+S.beceri.hitabet/500,ok:{ic:-10,kb:-10},ko:{kb:15,ic:8},mo:'Dedikodunun yalan olduğu ortaya çıktı; bütün harem utandı.',mk:'Araştırman dedikoduyu daha da büyüttü.'},
  {t:'😠 İkisini de azarla',p:c=>1,ok:{kall:5,ic:5,it:5},ko:{},mo:'İkisi de susup köşelerine çekildi.',mk:''},
  {t:'🎁 Hediyelerle gönlünü al (200 akçe)',p:c=>1,ok:{para:-200,ka:-20,kb:-20},ko:{},mo:'Hediyeler yumuşattı; gerginlik şimdilik bitti.',mk:''}]},
 veliaht:{s:'harem',ic:1,b:'Veliaht kavgası',m:c=>`${c.a.ad} ve ${c.b.ad}, çocuklarından hangisinin senin yanında oturacağı konusunda kavga ediyor. İkisi de "benim evladım ilk sırada" diyor.`,o:[
  {t:'⚖ Adil davran (siyaset)',p:c=>.4+S.beceri.siyaset/400,ok:{kall:-8,it:10,ic:-6},ko:{kall:10,ic:8},mo:'Kararın adil bulundu; ikisi de yatıştı.',mk:'Adaletin kimseyi memnun etmedi.'},
  {t:'🧒 Büyüğü yanına al',p:c=>1,ok:{ka:-15,kb:20,ic:6},ko:{},mo:'Büyük çocuğun annesi sevindi, diğeri kinle baktı.',mk:''},
  {t:'🚚 Çocukları taşraya gönder (300 akçe)',p:c=>1,ok:{para:-300,kall:-10,ic:-5},ko:{},mo:'Çocuklar konağa gönderildi; kavga için sebep kalmadı.',mk:''}]},
 casusH:{s:'casus',ic:0,b:'Hizmetçi casusu',m:c=>`Haremdeki bir cariyenin sır sattığını fark ettin. Mektupları ${c.s?lordAd(c.s):'bir lordun'} adamlarına gidiyor.`,o:[
  {t:'🕵 Yakala (iz sürme)',p:c=>.4+S.beceri.izsurme/400,ok:{dis:-15,it:15},ko:{dis:15},mo:'Cariyeyi suçüstü yakalayıp bilgi çıkardın.',mk:'Cariye kaçtı, sana ait bir mektubu da götürdü.'},
  {t:'💰 Rüşvetle sustur (250 akçe)',p:c=>.8,ok:{para:-250,dis:-8},ko:{para:-250,dis:10},mo:'Cariye parayı alıp sustu.',mk:'Parayı aldı ama yine konuştu.'},
  {t:'🎭 Yanlış bilgi besle (siyaset)',p:c=>.35+S.beceri.siyaset/350,ok:{dis:-20,it:25,bk:'siyaset'},ko:{dis:20,it:-10},mo:'Sahte sırlarla düşmanı yanılttın.',mk:'Düşman oyunu fark etti.'}]},
 santaj:{s:'casus',ic:0,b:'Şantaj mektubu',m:c=>`Bir tüccar, ${c.s.ad} ile mektuplaştığını bildiğini söylüyor; susmasını istiyorsan 400 akçe vermelisin, yoksa ${lordAd(c.s)}’a haber verecek.`,o:[
  {t:'💰 Öde (400 akçe)',p:c=>1,ok:{para:-400,dis:-5},ko:{},mo:'Tüccar parayı alıp kayboldu.',mk:''},
  {t:'🗡 Adamı sustur (dövüş)',p:c=>.4+S.beceri.dovus/400,ok:{it:10,dis:-10},ko:{can:-12,risk:25,dis:10},mo:'Tüccarı karanlık bir sokakta korkuttun; bir daha ağzını açmadı.',mk:'Tüccar kaçtı ve her şeyi yaydı.'},
  {t:'🤷 Aldırma',p:c=>.35,ok:{it:5},ko:{av:1},mo:'Tüccar blöf yapıyormuş; kimseye bir şey diyemedi.',mk:'Tüccar gerçekten konuştu; lord öğrendi.'}]},
 suik:{s:'casus',ic:0,b:'Gece suikastçısı',m:c=>`Cariye kılığında bir suikastçı odana girmeye çalışıyor; hançerinin parıltısını perdenin ardından fark ettin.`,o:[
  {t:'⚔ Yüzleş',p:c=>0,ok:{},ko:{},mo:'',mk:'',duel:'suik'},
  {t:'🛏 Odanı değiştir (bilgi)',p:c=>.5+S.beceri.bilgi/400,ok:{dis:-10,it:10},ko:{can:-20,dis:10},mo:'Odanı değiştirdin; suikastçı boş yatağa saldırdı ve yakalandı.',mk:'Kaçamadın; yara aldın.'},
  {t:'🛡 Muhafız artır (200 akçe)',p:c=>1,ok:{para:-200,dis:-15},ko:{},mo:'Yeni muhafızlar kapıları tuttu.',mk:''}]},
 siyasiNikah:{s:'harem',ic:1,b:'Siyasi nikâh önerisi',m:c=>`Rakip bir lordun elçisi, kızını eşin olarak önerdi. Kabul edersen ittifak sağlam olur ama haremde kıyamet kopar.`,o:[
  {t:'💍 Kabul et',p:c=>1,ok:{it:60,kall:25,ic:15,lord:15},ko:{},mo:'İttifak imzalandı; hanımların suratı asık.',mk:''},
  {t:'🙏 Nezaketle reddet',p:c=>1,ok:{lord:-5,kall:-5},ko:{},mo:'Elçi kırgın ayrıldı ama düşman olmadı.',mk:''}]}
};
X.olayUret=function(ic){const A=A9();const ks=Object.keys(OL).filter(k=>!!OL[k].ic===!!ic);
 const k=rnd(ks);const c={};
 if(ic){if(A.hr.length<2)return;const a=rnd(A.hr),b=rnd(A.hr.filter(x=>x!==a));c.a=a;c.b=b;}
 const svs=Object.values(A.sv).filter(s=>s.gonul>=30);if(svs.length)c.s=rnd(svs);
 if((k==='santaj')&&!c.s)return;
 A.bek.push({tip:'olay',k,ctx:{a:c.a&&c.a.id,b:c.b&&c.b.id,s:c.s&&c.s.key}});};
X.olayCtx=function(aw){const A=A9();return{a:A.hr.find(x=>x.id===aw.ctx.a),b:A.hr.find(x=>x.id===aw.ctx.b),s:A.sv[aw.ctx.s],c:aw.ctx.s&&A.sv[aw.ctx.s]?A.sv[aw.ctx.s].c:S.sehir};};
X.olaySec=function(i){const aw=S.aw;if(!aw||aw.tip!=='olay')return;const D=OL[aw.k],o=D.o[i];if(!o)return;const c=X.olayCtx(aw);
 const cost=o.ok&&o.ok.para<0?-o.ok.para:0;if(cost&&S.para<cost){toast(`${cost} akçe gerek`);return;}
 if(o.duel){S.aw=null;duelloBaslat({tip:'as9',ad:'Gölge suikastçı',hasar:18,sure:2.8,ek:2,as9:{g:o.duel}});kaydet();render();window.scrollTo(0,0);return;}
 const ok=Math.random()<o.p(c);const e=ok?o.ok:o.ko;const m=ap(e,c);const txt=ok?o.mo:o.mk;
 S.aw={tip:'sonuc',sahne:D.s,m:txt+(m.length?'\n'+m.join(' · '):''),ba:'Devam'};kaydet();render();window.scrollTo(0,0);};
X.OL=OL;
/* ---------- günlük ---------- */
X.gun=function(){const A=A9();
 if(S.gun%3===0)Object.values(A.sv).forEach(s=>{s.risk=Math.max(0,s.risk-1);});
 Object.values(A.sv).forEach(s=>{if(s.hamile&&S.gun-s.hamile.gun>=270){const cins=Math.random()<.5?'k':'e';const ad=adSec(s.kul||'osm',cins);const g={id:'gc'+S.gun+s.id,ad,cins,dogum:S.gun,anne:s.ad,c:s.c,kral:s.kral,tur:s.tur,durum:s.yakali?'ortaya':'gizli',son:S.gun};A.gc.push(g);s.hamile=null;
   A.bek.push({tip:'sonuc',sahne:'dogum',m:`👶 ${s.ad} gizlice bir ${cins==='k'?'kız':'oğul'} doğurdu: ${ad}. ${s.yakali?`${lordAd(s)} çocuğun kendi kanından olmadığını biliyor; kimse bir şey demiyor.`:`${lordAd(s)} çocuğu kendi evladı sanıyor. Sır yalnız sende ve annesinde.`}`,ba:'Tamam'});gunlukYaz(`👶 ${s.ad} senden olan bir çocuk doğurdu (gizli).`);}});
 if(A.av&&!A.av.kral&&S.gun-A.av.bas>150){A.av=null;gunlukYaz('Düşman lordun öfkesi zamanla yatıştı.');}
 if(A.av&&A.av.kral&&diplo(A.av.kral).d!=='savas'&&S.gun-A.av.bas>20)A.av=null;
 if(S.gun%30===0){A.gc.forEach(g=>{if(g.durum==='atildi'||g.durum==='hak')return;const yas=Math.floor((S.gun-g.dogum)/365);
   if(g.durum==='gizli'&&Math.random()<.012){g.durum='ortaya';X.dusman({c:g.c,kral:g.kral,tur:g.tur,key:'gc',yakali:true,ad:g.anne},false);A.bek.push({tip:'sonuc',sahne:'yakala',m:`🔥 Sır ortaya çıktı! ${g.tur==='kral'?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord}, ${g.ad} adlı çocuğun gözlerinin sana benzediğini fark etti. Düşmanlık başladı.`,ba:'Tamam'});}
   else if(yas>=10&&Math.random()<.05&&(g.bekle||0)<=S.gun){g.bekle=S.gun+999;A.bek.push({tip:'varis',id:g.id});}
   else if(yas>=10&&(g.bekle||0)>S.gun&&g.bekle<S.gun+999&&false){}});}
 if(S.gun%7===0)Object.keys(A.destek).forEach(c=>{if(A.destek[c]){S.para+=25;}});
 X.haremGun();};
/* ---------- veliaht kararı ---------- */
X.varisSec=function(e,id){const A=A9();const g=A.gc.find(x=>x.id===id);if(!g)return;const kral=g.tur==='kral',lord=kral?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord;
 if(e==='hak'){const ay=cl(Math.floor((S.gun-g.dogum)/365)/16,.4,1);let p=cl(.22+S.itibar/7000+(typeof orduSay==='function'?orduSay()/1500:0),.12,.8)*ay*(kral?.6:1)*(g.durum==='ortaya'?.8:1);
   if(Math.random()<p){g.durum='hak';const b=g.c;S.sahip=S.sahip||{};S.mulk=S.mulk||{};const eski=sahipOf(b);S.sahip[b]='oyuncu';S.mulk[b]={garnizon:30,vergi:'orta',huzur:50,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[b].lord};S.lordIliski[b]=100;try{lordUygula();}catch(x){}
     itibarEkle(kral?800:400);S.cocuklar=(S.cocuklar||[]).concat([{ad:g.ad,cins:g.cins,dogum:g.dogum,anne:g.anne}]);if(kral){const D=diplo(g.kral);D.akraba=true;D.il=60;S.para+=2000;}
     S.aw={tip:'sonuc',sahne:'varis',m:`👑 Hakkını ilan ettin! ${g.ad}’ın babası olduğunu herkese açıkladın. ${CITIES[b].ad} senin oldu ve çocuk sofranda oturuyor.`,ba:'Devam'};}
   else{A.av={c:g.c,lord:lord,kral:g.kral||null,bas:S.gun,sert:true};S.lordIliski[g.c]=0;g.bekle=S.gun+90;
     S.aw={tip:'sonuc',sahne:'yakala',m:`Hak iddian reddedildi. Divan, seni "gizlice yatak odasına sızan alçak" ilan etti. Lordun kapısı sana kapandı ve peşine adamlar düştü.`,ba:'Devam'};}}
 else if(e==='destek'){A.destek[g.c]=true;S.lordIliski[g.c]=100;S.para+=600;g.durum='destek';
   S.aw={tip:'sonuc',sahne:'varis',m:`🤝 Gizlice ${g.ad}’ı destekledin. Tahtta senin kanın oturuyor; sana düzenli ihsan ve dostluk gönderecek. (haftalık +25 akçe)`,ba:'Devam'};}
 else if(e==='oldur'){g.durum='atildi';S.asker.moral=cl(S.asker.moral-8,0,100);S.lordIliski[g.c]=cl((S.lordIliski[g.c]||0)+10,0,100);A.ent.ic=cl(A.ent.ic+10,0,100);
   S.aw={tip:'sonuc',sahne:'casus',m:`🩸 Kimse bilmeyecek: ${g.ad} bir "ateşli hastalıktan" öldü. Sır seninle toprağa gömüldü; ama vicdanın ağır. (asker morali -8)`,ba:'Devam'};}
 else{g.bekle=S.gun+90;S.aw={tip:'sonuc',sahne:'varis',m:`Sustun. ${g.ad} tahtta senin kim olduğunu bilmeden oturuyor.`,ba:'Devam'};}
 kaydet();render();window.scrollTo(0,0);};
/* ---------- pusu (idle) ---------- */
X.pusu=function(){const A=A9();if(!A.av||!sakinMi()||S.gun<A.pusuGun||S.ekran!=='oyun'||S.parsomen)return;
 A.pusuGun=S.gun+8+Math.floor(Math.random()*7);if(Math.random()<.4)return;
 const ad=A.av.lord+' adamları';toast('⚠ '+ad+' peşinde!');
 if(S.asker.sayi>=10)savasBaslat({ad,sayi:10+Math.floor(Math.random()*12)+(A.av.sert?10:0)});
 else duelloBaslat({tip:'as9',ad:`${A.av.lord}’in kiralık katili`,hasar:15,sure:3,ek:1,as9:{g:'pusu'}});};
window.__as9.A9=A9;window.__as9.hedefler=hedefler;window.__as9.sev=sev;window.__as9.lordAd=lordAd;window.__as9.KRAL_UNVAN=KRAL_UNVAN;
})();
/* ================= ADIM 100: YASAK AŞK · HAREM — arayüz, animasyonlu sahneler ================= */
(function(){
if(typeof window==='undefined'||!window.__as9||window.__as9.B)return;const X=window.__as9;X.B=1;
const {A9,hedefler,sev,lordAd,KRAL_UNVAN}=X;const ERK=()=>S.cins!=='kadin';
const f=n=>Math.round(n*10)/10;
/* ---------- sahneler ---------- */
const SIL=(x,y,s,col,kadin,cls)=>`<g transform="translate(${x} ${y}) scale(${s})"><g ${cls?`class="${cls}"`:''}>${kadin?`<path d="M-7 0 Q-6 -20 -3 -26 L3 -26 Q6 -20 7 0Z" fill="${col}"/><circle cx="0" cy="-30" r="4.6" fill="${col}"/><path d="M-5.5 -31 Q0 -40 5.5 -31 Q7 -24 5 -20 L-5 -20 Q-7 -24 -5.5 -31Z" fill="${col}"/>`:`<path d="M-7 0 Q-7 -18 -4 -25 L4 -25 Q7 -18 7 0Z" fill="${col}"/><circle cx="0" cy="-29.5" r="4.4" fill="${col}"/><ellipse cx="0" cy="-34" rx="5.4" ry="3.2" fill="${col}"/>`}</g></g>`;
const STARS=n=>Array.from({length:n},(_,i)=>`<circle class="as9tw" cx="${(i*67+13)%350+5}" cy="${(i*29+7)%90+4}" r="${i%5?.7:1.2}" fill="#fff" style="animation-delay:${(i%7)*.5}s"/>`).join('');
const HEART=(x,y,d,c)=>`<g transform="translate(${x} ${y})"><path class="as9ht" style="animation-delay:${d}s" d="M0 3 C-6 -3 -3 -8 0 -4 C3 -8 6 -3 0 3Z" fill="${c||'#ff6a8a'}"/></g>`;
const DEFS=`<defs><linearGradient id="as9sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1c"/><stop offset="1" stop-color="#2b2a55"/></linearGradient><linearGradient id="as9yz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a22"/><stop offset="1" stop-color="#0a1410"/></linearGradient><radialGradient id="as9gl"><stop offset="0" stop-color="#ffd890" stop-opacity=".95"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient><radialGradient id="as9ay"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient><linearGradient id="as9od" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1418"/><stop offset="1" stop-color="#14080a"/></linearGradient></defs>`;
const CYP=(x,s)=>`<path d="M${x} ${150} Q${x-9*s} ${100} ${x} ${40} Q${x+9*s} ${100} ${x} ${150}Z" fill="#0a1a12"/>`;
const SARAY=`<path d="M0 120 V100 H20 V86 Q30 70 40 86 V100 H70 V92 H80 V70 L84 60 L88 70 V92 H110 Q130 78 150 92 V100 H210 Q230 70 250 100 H290 V84 L294 70 L298 84 V100 H330 V92 H360 V120Z" fill="#0d1226" opacity=".95"/>`;
const SAH={
 gece:(mod)=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9sk)"/>${STARS(34)}<circle cx="290" cy="36" r="30" fill="url(#as9ay)" opacity=".5"/><circle cx="290" cy="36" r="13" fill="#f6efd2"/>${SARAY}
  ${CYP(34,1)}${CYP(326,1.1)}<rect y="128" width="360" height="52" fill="url(#as9yz)"/>
  <path d="M142 130 V92 Q180 58 218 92 V130Z" fill="#241608"/><ellipse class="as9fl" cx="180" cy="108" rx="34" ry="30" fill="url(#as9gl)"/><path d="M152 130 V96 Q180 70 208 96 V130Z" fill="#ffcf7a" opacity=".35"/>
  ${[150,166,194,210].map(x=>`<rect x="${x-2}" y="92" width="4" height="38" fill="#3a2510"/>`).join('')}
  <g class="as9ptw">${SIL(300,134,.55,'#07070e',false)}<ellipse cx="300" cy="118" rx="9" ry="9" fill="url(#as9gl)" class="as9fl"/><circle cx="300" cy="121" r="2" fill="#ffd890"/></g>
  ${SIL(196,134,1.15,'#05050c',true)}<g class="as9wk">${SIL(160,134,1.2,'#05050c',false)}</g>
  ${mod==='ask'?`${HEART(180,100,0,'#ff6a8a')}${HEART(188,104,1.1,'#ff9ab0')}${HEART(174,106,2.1,'#ff6a8a')}`:''}
  ${mod==='yakala'?`<rect class="as9al" width="360" height="180" fill="#ff1a2a"/>${[[20,0],[340,.4],[180,.8]].map(([x,d])=>`<g class="as9rn${x<100?'a':x>300?'b':'c'}">${SIL(x,150,1,'#05050c',false)}<g class="as9fl"><ellipse cx="${x}" cy="128" rx="11" ry="12" fill="url(#as9gl)"/><path d="M${x} 120 q-3 6 0 9 q3 -3 0 -9" fill="#ff8a1a"/></g></g>`).join('')}`:''}
 </svg>`,
 mektup:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/><ellipse class="as9fl" cx="250" cy="76" rx="70" ry="56" fill="url(#as9gl)" opacity=".55"/>
  <rect x="0" y="130" width="360" height="50" fill="#2a1608"/><rect x="0" y="128" width="360" height="4" fill="#4a2a10"/>
  <rect x="244" y="96" width="9" height="34" fill="#efe6d2"/><path class="as9fl" d="M248.5 78 q-5 9 0 17 q5 -8 0 -17Z" fill="#ffb02a"/><circle cx="248.5" cy="92" r="3" fill="#fff0a0" opacity=".8"/>
  <g class="as9sd"><rect x="120" y="104" width="74" height="40" rx="2" fill="#f2e8cc" stroke="#8a6a3a" stroke-width=".8"/><path d="M120 104 L157 128 L194 104" fill="none" stroke="#8a6a3a" stroke-width=".8"/><circle class="as9pl" cx="157" cy="127" r="7" fill="#b3261e"/><path d="M153 127 h8 M157 123 v8" stroke="#ffb0a0" stroke-width=".9"/></g>
  <g class="as9qk"><path d="M300 150 Q320 100 330 60" stroke="#e8e0c8" stroke-width="2.4" fill="none"/><path d="M330 60 q10 -4 8 12 q-6 -4 -8 -12Z" fill="#c8b890"/></g>${STARS(10)}</svg>`,
 harem:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/>
  <path d="M0 0 H70 Q60 80 30 180 H0Z" fill="#7a1a24"/><path d="M360 0 H290 Q300 80 330 180 H360Z" fill="#7a1a24"/><path d="M0 0 H360 V16 H0Z" fill="#c9a24a"/>
  <path d="M130 130 V50 Q180 12 230 50 V130Z" fill="#0c1230"/><circle cx="196" cy="50" r="12" fill="#f6efd2" opacity=".9"/>${[0,1,2,3,4,5].map(i=>`<path d="M${130+i*17} 130 V50" stroke="#c9a24a" stroke-width=".6" opacity=".6"/>`).join('')}
  <g class="as9sw" style="transform-origin:100px 16px"><path d="M100 16 V40" stroke="#c9a24a"/><path d="M92 42 q8 12 16 0Z" fill="#c9a24a"/><ellipse class="as9fl" cx="100" cy="52" rx="14" ry="12" fill="url(#as9gl)"/></g>
  <g class="as9sw" style="transform-origin:260px 16px;animation-delay:-1.4s"><path d="M260 16 V40" stroke="#c9a24a"/><path d="M252 42 q8 12 16 0Z" fill="#c9a24a"/><ellipse class="as9fl" cx="260" cy="52" rx="14" ry="12" fill="url(#as9gl)"/></g>
  <rect y="140" width="360" height="40" fill="#2a1010"/><path d="M0 140 Q180 128 360 140" stroke="#c9a24a" fill="none" stroke-width="1"/>
  ${SIL(110,150,1.5,'#12070a',true,'as9ln')}${SIL(150,150,1.4,'#12070a',true,'as9ln2')}
  <g><rect x="206" y="116" width="46" height="5" rx="2" fill="#4a2a10"/><rect x="226" y="121" width="4" height="30" fill="#4a2a10"/><path d="M214 116 q9 -16 22 0Z" fill="#c9a24a"/><circle class="as9dr" cx="225" cy="108" r="2" fill="#7aff6a"/></g>
  <path class="as9st" d="M222 108 q-6 -10 0 -18 q6 -8 0 -16" stroke="#cfe8d0" fill="none" stroke-width="1.2" opacity=".6"/><path class="as9st2" d="M229 108 q6 -10 0 -18 q-6 -8 0 -16" stroke="#cfe8d0" fill="none" stroke-width="1.2" opacity=".5"/>
  <g class="as9ey"><ellipse cx="320" cy="90" rx="9" ry="5" fill="#f2e8cc"/><circle cx="320" cy="90" r="3" fill="#3a0a0a"/></g></svg>`,
 casus:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9sk)"/>${STARS(20)}<circle cx="60" cy="34" r="12" fill="#f6efd2"/>
  <rect x="0" y="100" width="360" height="80" fill="#1a1620"/><rect x="40" y="44" width="110" height="94" fill="#2a2030"/><rect x="52" y="56" width="86" height="70" fill="#ffcf7a" opacity=".85"/>${[0,1,2].map(i=>`<path d="M${52+i*28.6} 56 V126" stroke="#3a2510" stroke-width="2"/>`).join('')}<path d="M52 91 H138" stroke="#3a2510" stroke-width="2"/>
  <ellipse class="as9fl" cx="95" cy="91" rx="60" ry="46" fill="url(#as9gl)" opacity=".5"/>
  <g class="as9sl">${SIL(95,138,1.5,'#06060a',false)}<circle cx="91" cy="104" r="1.4" fill="#ff3a3a"/><circle cx="99" cy="104" r="1.4" fill="#ff3a3a"/></g>
  <rect x="180" y="40" width="120" height="100" fill="#221a2a"/><rect x="196" y="54" width="34" height="46" fill="#0c0a14"/><rect x="246" y="54" width="34" height="46" fill="#0c0a14"/>
  <g class="as9sw" style="transform-origin:300px 112px"><path d="M300 112 q8 6 0 16 q-8 -10 0 -16Z" fill="#c9a24a"/><circle cx="300" cy="132" r="3" fill="#e8c25a"/></g>${SIL(330,150,1.1,'#06060a',false)}</svg>`,
 varis:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/>
  <path d="M130 180 L150 90 H210 L230 180Z" fill="#8a1a24"/><path d="M150 90 L210 90" stroke="#c9a24a" stroke-width="1.4"/>
  ${[40,100,260,320].map((x,i)=>`<rect x="${x-6}" y="30" width="12" height="110" fill="#2a2030"/><g class="as9fl" style="animation-delay:${i*.3}s"><ellipse cx="${x}" cy="40" rx="14" ry="16" fill="url(#as9gl)"/><path d="M${x} 30 q-3 7 0 11 q3 -4 0 -11" fill="#ff8a1a"/></g>`).join('')}
  <path d="M160 90 V50 Q180 30 200 50 V90Z" fill="#3a2a12" stroke="#c9a24a" stroke-width="1"/><rect x="158" y="84" width="44" height="8" fill="#5a3a18"/>${SIL(180,86,1.3,'#14080a',false)}
  <g class="as9pl"><path d="M170 52 l4 -8 l6 6 l6 -6 l4 8Z" fill="#e8c25a"/><ellipse cx="180" cy="50" rx="20" ry="14" fill="url(#as9ay)" opacity=".5"/></g>${STARS(8)}</svg>`,
 dogum:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/><path d="M240 30 H320 V110 H240Z" fill="#0c1230"/>${STARS(7).replace(/cy="(\d+)"/g,(m,a)=>'cy="'+(+a/1.2+36)+'"')}<circle cx="290" cy="62" r="10" fill="#f6efd2"/>
  <ellipse class="as9fl" cx="100" cy="90" rx="60" ry="50" fill="url(#as9gl)" opacity=".4"/>
  <rect y="140" width="360" height="40" fill="#2a1608"/><g class="as9rk" style="transform-origin:150px 140px"><path d="M110 120 Q150 150 190 120 L184 140 Q150 156 116 140Z" fill="#6a3a18"/><path d="M118 118 Q150 100 182 118" fill="#f2e8cc"/><circle cx="150" cy="116" r="7" fill="#ecc8a6"/></g>
  <rect x="60" y="96" width="8" height="44" fill="#efe6d2"/><path class="as9fl" d="M64 80 q-5 9 0 15 q5 -6 0 -15Z" fill="#ffb02a"/>${SIL(220,140,1.5,'#12070a',true)}</svg>`
};
/* ---------- parçalar ---------- */
const bar=(v,c,ad)=>`<div class="as9b"><span>${ad}</span><div><i style="width:${v}%;background:${c}"></i></div><b>${v}</b></div>`;
const ptip=()=>S.cins==='kadin'?'delikanli':'kiz';
const portr=(s,ruh)=>portre({tip:ptip(),kul:s.kul||'osm',seed:s.id+s.ad,ruh:ruh||'notr',konusuyor:false,uid:1});
const SAHNE=(k,m)=>`<div class="as9s">${(SAH[k]||SAH.gece)(m)}</div>`;
const btn=(txt,at,sub)=>`<button class="chip" data-a="as9" ${at}>${txt}${sub?`<small>${sub}</small>`:''}</button>`;
function hubHTML(){const A=A9();UI.as9=UI.as9||{};if(!['sv','gc','ent'].includes(UI.as9.tab))UI.as9.tab='sv';const tab=UI.as9.tab;
 const tabs=[['sv','💋 Sevgililer'],['gc','🌙 Gizli çocuk'],['ent','🕸 Entrika']];
 let ic='';
 if(tab==='sv'){const hl=hedefler(S.sehir);
  ic+=`<p class="note">${ERK()?'Lord ve hükümdar hanımlarına yaklaşmak':'Lord ve hükümdar eşlerine yaklaşmak'} tehlikeli: yakalanırsan o aile sana düşman olur, savaş bile çıkabilir. Ama gizli bir çocuk bir gün tahta çıkarsa...</p>`;
  ic+=hl.map(t=>{const s=A.sv[t.key];return `<button class="chip as9k" data-a="as9" data-k="sev" data-key="${t.key}"><b>${esc(s?s.ad:'Bir hanım')}</b><span class="as9kim">${esc(t.kim)}</span>${s&&s.tanis?`<small>gönül ${s.gonul} · risk ${s.risk}${s.hamile?' · 🤰 hamile':''}</small>`:'<small>henüz tanışmadın</small>'}</button>`;}).join('');
  const dig=Object.values(A.sv).filter(s=>s.c!==S.sehir&&s.tanis);if(dig.length)ic+=`<p class="note">Başka şehirlerde: ${dig.map(s=>`${esc(s.ad)} (${CITIES[s.c].ad}, gönül ${s.gonul})`).join(' · ')}</p>`;
  if(A.casusBit>S.gun)ic+=`<p class="note">🕵 Casusun ${A.casusBit-S.gun} gün daha görevde.</p>`;}
 else if(tab==='gc'){ic+=A.gc.length?A.gc.map(g=>{const y=Math.floor((S.gun-g.dogum)/365);const d={gizli:'🤫 gizli (lord kendi çocuğu sanıyor)',ortaya:'⚠ sır açıldı',atildi:'🩸 öldü',hak:'👑 hakkını aldın',destek:'🤝 destekçi tahtta'}[g.durum]||g.durum;
   return `<div class="as9k2">${X.cprHTML?X.cprHTML(g):''}<b>${g.cins==='k'?'👧':'👦'} ${esc(g.ad)}</b> · ${y} yaşında · ${CITIES[g.c].ad}${g.tur==='kral'?' (taht ailesi)':''}<small>${d} · anne: ${esc(g.anne)}</small></div>`;}).join('')+'<p class="note">Çocuk 10 yaşından sonra, lord ölürse tahta çıkabilir; o gün hak iddia edebilir, gizlice destekleyebilir ya da ortadan kaldırabilirsin.</p>':'<p class="note">Henüz gizli bir çocuğun yok. Sevgilinle gizli buluşmaların sonucunda bir çocuk doğabilir.</p>';}
 else if(tab==='hr'){const n=A.hr.length;
  ic+=`<p class="note">${n?`${n} eşin var · aylık harem gideri ${n*35} akçe. Kıskançlık yükselirse entrika çıkar.`:S.es?'Evlisin. Başka biriyle (nam Saygın, gönül 70) sohbet ederken “İkinci eş” seçeneği çıkar.':'Önce evlenmelisin; sonra yeni eşler alabilirsin.'}</p>`;
  ic+=A.hr.map(w=>`<div class="as9k2"><b>${esc(w.ad)}</b>${w.ana?' · ilk eş':''} · ${esc(w.kim)}${bar(w.gonul,'#e8a2b8','gönül')}${bar(w.kisk,'#c4402e','kıskançlık')}<div class="chips"><button class="chip" data-a="as9" data-k="hHediye" data-id="${w.id}">🎁 Hediye<small>100 akçe</small></button><button class="chip" data-a="as9" data-k="hVakit" data-id="${w.id}">🕯 Vakit geçir<small>bedava</small></button></div>${X.gorevHTML?X.gorevHTML(w):''}</div>`).join('');}
 else if(tab==='ai'){ic+=X.aileHTML?X.aileHTML():'';}
 else{ic+=bar(A.ent.ic,'#b8503a','saray içi gerilim')+bar(A.ent.dis,'#6a4aa8','dış tehdit');
  ic+=A.av?`<div class="as9k2" style="border-color:#c4402e"><b>⚔ ${esc(A.av.lord)} sana düşman</b><small>${A.av.kral?'Devlet savaşta. ':''}Pusu kurmalarını bekle.</small><button class="chip" data-a="as9" data-k="baris">🕊 Kan parası öde<small>${A.av.kral?3500:1500} akçe</small></button></div>`:'<p class="note">Şu an peşinde bir düşman yok.</p>';
  ic+=btn('🕵 Casus kirala','data-k="casus"','200 akçe · 60 gün: yakalanma ihtimali azalır');}
 return `<div class="win gizli159"><h3 class="sabit"><button class="geri" data-a="as9" data-k="kapat" aria-label="Geri">←</button>💋 Gizli İşler</h3>${SAHNE('gece','ask')}<div class="seg wrap">${tabs.map(([k,a])=>`<button class="${tab===k?'on':''}" data-a="as9" data-k="sek" data-v="${k}">${a}</button>`).join('')}</div><div class="tx">${ic}</div></div>`;}
function kisiHTML(){const A=A9(),s=A.sv[S.aw.key];if(!s)return hubHTML();const lord=lordAd(s);
 const ruh=s.gonul>=60?'mutlu':s.yakali?'kizgin':s.tanis?'notr':'utangac';
 const acilis=s.tanis?`${s.ad}, bahçenin gölgesinde bekliyor. ${s.gonul>=60?'Gözleri seni görünce parlıyor.':'Hâlâ temkinli bakıyor.'}`:`Divandaki hanımlar arasında ${esc(s.kim)} dikkatini çekiyor. Henüz tanışmadınız.`;
 let ops='';
 if(!s.tanis)ops=btn('🙏 Göz göze gel, selam ver',`data-k="eylem" data-e="tanis" data-key="${s.key}"`,s.tur==='kral'?'nam Saygın gerek':'ilk günden denenebilir');
 else ops=btn('💌 Gizli mektup',`data-k="eylem" data-e="mektup" data-key="${s.key}"`,'30 akçe · gönül + · risk +5')+btn('🎁 Gizli hediye',`data-k="eylem" data-e="hediye" data-key="${s.key}"`,'hediye eşyan ya da 150 akçe · gönül +12')+btn('🌙 Gece buluşması',`data-k="eylem" data-e="bulus" data-key="${s.key}"`,s.gonul<(s.tur==='lord'&&nam()<2?30:40)?('gönül '+(s.tur==='lord'&&nam()<2?30:40)+' gerek'):'yakalanma riski var · çocuk olabilir')+btn('✂ İlişkiyi bitir',`data-k="eylem" data-e="kes" data-key="${s.key}"`,'riski azaltır');
 return `<div class="win"><h3>💋 ${esc(s.ad)} · ${esc(s.kim)}</h3>${diyalogHTML(portr(s,ruh),s.ad,s.kim,acilis,'o')}<div class="tx"><p class="muted">${s.yas} yaşında${s.tanis?'':' · tanımıyorsun'}</p>${s.tanis?bar(s.gonul,'#e8a2b8','gönül')+bar(s.risk,'#c4402e','yakalanma riski'):''}${s.hamile?'<p class="note">🤰 Hamile olduğunu fısıldadı; sakın kimseye söyleme.</p>':''}</div><div class="chips">${ops}<button class="chip" data-a="as9" data-k="geri">← Geri</button></div></div>`;}
function yakalaHTML(){const A=A9(),s=A.sv[S.aw.key];if(!s)return '';const lord=lordAd(s),kral=s.tur==='kral';
 return `<div class="win as9red"><h3>🔥 Yakalandın!</h3>${SAHNE('gece','yakala')}<div class="tx"><p>Bahçe birden meşalelerle doldu. ${esc(lord)}’in muhafızları seni ve ${esc(s.ad)}’ı bastı! Bir şey yapman lazım:</p></div><div class="chips">${btn('⚔ Düello: kapıcıbaşına karşı çık',`data-k="yak" data-e="duello"`,'kazanırsan itibar, kaybedersen yara')+btn('🏃 Duvardan kaç',`data-k="yak" data-e="kac"`,'binicilik ve iz sürme')+btn('💰 Muhafızlara rüşvet ver',`data-k="yak" data-e="rusvet"`,`${kral?700:400} akçe · siyasetle artar`)+btn('🙏 Af dile',`data-k="yak" data-e="af"`,'ilişki 50 ya da nam Nam salmış')}</div></div>`;}
function olayHTML(){const aw=S.aw,D=X.OL[aw.k],c=X.olayCtx(aw);
 return `<div class="win"><h3>🕸 ${D.b}</h3>${SAHNE(D.s)}<div class="tx"><p>${esc(D.m(c))}</p></div><div class="chips">${D.o.map((o,i)=>btn(o.t,`data-k="olay" data-i="${i}"`,o.duel?'dövüş':`başarı şansı ≈%${Math.round(o.p(c)*100)}`)).join('')}</div></div>`;}
function varisHTML(){const A=A9(),g=A.gc.find(x=>x.id===S.aw.id);if(!g)return '';const kral=g.tur==='kral',lord=kral?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord;const y=Math.floor((S.gun-g.dogum)/365);
 return `<div class="win"><h3>👑 ${esc(g.ad)} tahtta!</h3>${SAHNE('varis')}<div class="tx"><p>${esc(lord)} öldü. Tahta, senin gizli ${g.cins==='k'?'kızın':'oğlun'} <b>${esc(g.ad)}</b> (${y} yaşında) çıkıyor; kimse babasının sen olduğunu bilmiyor. Ne yapacaksın?</p></div><div class="chips">${btn('👑 Hak iddia et',`data-k="varis" data-e="hak" data-id="${g.id}"`,'başarırsan şehir senin; başarısızlık düşmanlık getirir')+btn('🤝 Gizlice destekle',`data-k="varis" data-e="destek" data-id="${g.id}"`,'haftalık ihsan + dostluk')+btn('🩸 Ortadan kaldır',`data-k="varis" data-e="oldur" data-id="${g.id}"`,'çocuk ölür; asker morali düşer')+btn('🤐 Sus',`data-k="varis" data-e="sus" data-id="${g.id}"`,'90 gün sonra tekrar sorulur')}</div></div>`;}
function sonucHTML(){const aw=S.aw;const m=String(aw.m||'').split('\n').map(x=>`<p>${esc(x)}</p>`).join('');
 return `<div class="win">${SAHNE(aw.sahne||'gece',aw.sahne==='gece'&&aw.don==='kisi'?'ask':(aw.sahne==='yakala'?'yakala':'ask'))}<div class="tx">${m}</div><div class="chips"><button class="go" data-a="as9" data-k="devam">${esc(aw.ba||'Devam')}</button></div></div>`;}
function awHTML(){const aw=S.aw;if(!aw)return '';
 if(aw.tip==='gen')return X.genHTML();if(aw.tip==='hub')return hubHTML();if(aw.tip==='kisi')return kisiHTML();if(aw.tip==='yakala')return yakalaHTML();if(aw.tip==='olay')return olayHTML();if(aw.tip==='varis')return varisHTML();if(aw.tip==='sonuc')return sonucHTML();return '';}
/* ---------- kancalar ---------- */
const _ag=anaGorunum;anaGorunum=function(){if(S&&S.aw&&S.ekran==='oyun'){try{return awHTML();}catch(e){S.aw=null;}}return _ag.apply(this,arguments);};
const _sk=sakinMi;sakinMi=function(){return _sk.apply(this,arguments)&&!(S&&S.aw);};
const _cg=cocukGun;cocukGun=function(){try{X.gun();}catch(e){}return _cg.apply(this,arguments);};
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&!S.aw&&S.ask9&&S.ask9.bek&&S.ask9.bek.length&&sakinMi()){S.aw=S.ask9.bek.shift();}}catch(e){}try{X.pusu();}catch(e){}return _r.apply(this,arguments);};
/* şehir ekranında kapı döşemesi */
SEHIR_EK.push(c=>{const A=A9();return (A&&A.hr&&A.hr.length)?`<button class="tile" data-a="as9" data-k="ac" ${S.aktif?'disabled':''}><span class="ti">💋</span><b>Gizli işler</b><small>aşk, harem, entrika</small></button>`:'';});
/* harem: ikinci eş düğmesi */
const _so=sohbetHTML;sohbetHTML=function(){let h=_so.apply(this,arguments);try{const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);if(k&&S.es&&!k.evli&&k.tanis&&k.gonul>=70&&nam()>=2&&!sh.sonuc){const bd=Math.round((MEHIR[k.tur]||300)*1.6);h=h.replace(/<\/div><\/div>$/,`<button class="chip" data-a="as9" data-k="haremAl" data-id="${k.id}">🏰 İkinci eş olarak al (harem)<small>${bd} akçe · diğer eşlerin kıskançlığı artar</small></button></div></div>`);}}catch(e){}return h;};
/* tıklama */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="as9"]');if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();if(b.disabled)return;try{X.islem(b.dataset);}catch(e){console.error(e);}},true);
/* stil */
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`.as9s{border-radius:12px;overflow:hidden;margin:6px 0 8px;border:1px solid #6a4a2a;background:#000}.as9sv{display:block;width:100%;height:auto}
.as9b{display:flex;align-items:center;gap:6px;margin:4px 0;font-size:13px}.as9b span{width:92px;opacity:.85}.as9b div{flex:1;height:7px;border-radius:5px;background:#0006;overflow:hidden}.as9b i{display:block;height:100%;transition:width .4s}.as9b b{width:26px;text-align:right}
.as9k,.as9k2{display:block;width:100%;text-align:left;margin:6px 0;padding:10px;border:1px solid #6a4a2a;border-radius:10px;background:#00000030}.as9k small,.as9k2 small{display:block;opacity:.75;margin-top:2px}
.as9red{animation:as9bl 1.2s ease-in-out infinite}@keyframes as9bl{0%,100%{box-shadow:0 0 0 #0000}50%{box-shadow:0 0 22px #c4402e}}
.as9tw{animation:as9tw 3s ease-in-out infinite}@keyframes as9tw{0%,100%{opacity:.25}50%{opacity:1}}
.as9fl{animation:as9fl 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9fl{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
.as9wk{animation:as9wk 5s ease-out forwards}@keyframes as9wk{from{transform:translateX(-120px);opacity:0}15%{opacity:1}to{transform:translateX(0)}}
.as9ptw{animation:as9pt 9s ease-in-out infinite alternate}@keyframes as9pt{from{transform:translateX(0)}to{transform:translateX(-70px)}}
.as9ht{animation:as9ht 4s ease-out infinite;transform-box:fill-box;opacity:0}@keyframes as9ht{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-50px) scale(1.3)}}
.as9al{animation:as9al .7s ease-in-out infinite;opacity:0;mix-blend-mode:screen}@keyframes as9al{0%,100%{opacity:0}50%{opacity:.35}}
.as9rna{animation:as9ra 2.6s ease-out forwards}.as9rnb{animation:as9rb 2.6s ease-out forwards}.as9rnc{animation:as9rc 2.6s ease-out forwards}
@keyframes as9ra{from{transform:translateX(-30px)}to{transform:translateX(120px)}}@keyframes as9rb{from{transform:translateX(30px)}to{transform:translateX(-110px)}}@keyframes as9rc{from{transform:translateY(30px)}to{transform:translateY(-6px)}}
.as9sd{animation:as9sd 2.6s ease-out forwards}@keyframes as9sd{from{transform:translateX(-170px) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
.as9pl{animation:as9pl 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9pl{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}
.as9qk{animation:as9qk 2s ease-in-out infinite;transform-origin:300px 150px}@keyframes as9qk{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.as9sw{animation:as9sw 3.2s ease-in-out infinite}@keyframes as9sw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.as9ln{animation:as9ln 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}@keyframes as9ln{0%,100%{transform:rotate(0)}50%{transform:rotate(6deg)}}
.as9ln2{animation:as9ln2 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}@keyframes as9ln2{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.as9dr{animation:as9dr 2s ease-in infinite}@keyframes as9dr{0%{transform:translateY(0);opacity:1}100%{transform:translateY(12px);opacity:0}}
.as9st{animation:as9st 3s ease-in-out infinite}.as9st2{animation:as9st 3s ease-in-out infinite;animation-delay:-1.4s}@keyframes as9st{0%,100%{opacity:.2;transform:translateY(0)}50%{opacity:.7;transform:translateY(-5px)}}
.as9ey{animation:as9ey 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9ey{0%,45%,55%,100%{transform:scaleY(1)}50%{transform:scaleY(.1)}}
.as9sl{animation:as9sl 6s ease-in-out infinite alternate}@keyframes as9sl{from{transform:translateX(-10px)}to{transform:translateX(120px)}}
.as9rk{animation:as9rk 2.4s ease-in-out infinite}@keyframes as9rk{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}`;document.head.appendChild(st);}
X.SAH=SAH;X.awHTML=awHTML;
})();

/* 159x: Gizli işler ekranı düzeni */
try{const st=document.createElement('style');st.textContent='.gizli159 .as9s{max-height:120px;overflow:hidden;display:flex;align-items:center}.gizli159 .as9s svg{width:100%;height:auto}#app .gizli159 .seg.wrap,.gizli159 .seg.wrap{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:6px;width:100%}.gizli159 .seg.wrap button{margin:0!important;min-width:0;width:100%!important;max-width:none!important}.gizli159 .as9k{display:grid!important;grid-template-columns:44px 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;padding:8px 10px!important}.gizli159 .as9k::before{content:"🧕";grid-row:1/3;font-size:28px;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 40% 35%,#4a2a3a,#1e1018);border:1.5px solid #c9a24a}.gizli159 .as9k small,.gizli159 .as9k .as9kim{grid-column:2}.gizli159 .as9kim{font-size:13px;opacity:.85}.gizli159 .tx>p.note:first-child{font-size:13px;padding:7px 10px;border-radius:10px;background:rgba(120,30,50,.18);border:1px solid rgba(200,90,120,.3)}';document.head.appendChild(st);}catch(e){}

