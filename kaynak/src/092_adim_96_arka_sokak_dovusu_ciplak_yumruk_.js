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