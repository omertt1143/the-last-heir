/* ================= ADIM 88: CROWN OF ASH — yeni ad, logo ve açılış sahnesi ================= */
(function(){
if(window.__lg88)return;window.__lg88=1;
const f=n=>(+n).toFixed(1);
const tower=(x,w,h,roof,c)=>{const b=314,top=b-h;let s=`<rect x="${x}" y="${top}" width="${w}" height="${h+2}" fill="${c}"/>`;
 const n=Math.max(2,Math.floor(w/6));for(let i=0;i<n;i++)s+=`<rect x="${f(x+i*(w/n)+0.6)}" y="${top-3}" width="${f(w/n-1.4)}" height="4" fill="${c}"/>`;
 if(roof)s+=`<path d="M${x-2} ${top}L${f(x+w/2)} ${top-roof}L${x+w+2} ${top}Z" fill="${c}"/>`;
 s+=`<rect x="${f(x+w/2-1.2)}" y="${top+h*0.3}" width="2.4" height="5" rx="1.1" fill="#ffb24a" class="lg-win" style="animation-delay:${(x%7)*.4}s"/>`;return s;};
const tower2=(x,w,h,r,b,c)=>tower(x,w,h,r,c);const flag=(x,y,c)=>`<path d="M${x} ${y}V${y-22}" stroke="#0b0710" stroke-width="1.2"/><path d="M${x} ${y-22}q8-3 14 1t-1 7q-7 2-13-1z" fill="${c}" class="lg-flag"/>`;
const C='#0a0710';
const ASK=(x,y,s,c,d,tip)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><g class="lg-sway" style="animation-delay:${d}s"><path d="M-3.5 0L-3 -9 -1.5 -12h3L3 -9 3.5 0z" fill="${c}"/><circle cx="0" cy="-15" r="2.6" fill="${c}"/><path d="M-2.6 -16.4Q0 -20 2.6 -16.4z" fill="${c}"/>${tip==='m'?`<path d="M5 3L5 -26" stroke="${c}" stroke-width="1"/><path d="M5 -26l-1.6 5h3.2z" fill="${c}"/><circle cx="-4" cy="-6" r="3.4" fill="${c}"/>`:tip==='k'?`<path d="M5 -2L12 -17" stroke="${c}" stroke-width="1.3"/><circle cx="-4.4" cy="-6" r="3.2" fill="${c}"/>`:`<path d="M5 -8L9 -22" stroke="${c}" stroke-width="1.1"/>`}</g></g>`;
const ATLI=(x,y,s,c,d)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><g class="lg-charge" style="animation-delay:${d}s"><path d="M-12 0q-4-12 6-14q10-2 20 0q8 2 10 12l-3 1q-2-8-8-8H-4q-4 0-4 9z" fill="${c}"/><circle cx="14" cy="-18" r="4" fill="${c}"/><path d="M10 -14L16 -6M-8 0V9M-3 0V9M8 0V9M13 0V9" stroke="${c}" stroke-width="1.6"/><path d="M-2 -14q0-10 4-12l1 12z" fill="${c}"/><path d="M0 -24L22 -34" stroke="${c}" stroke-width="1"/></g></g>`;
const BAYRAK=(x,y,h,c,d)=>`<path d="M${x} ${y}V${y-h}" stroke="#0a0508" stroke-width="1.4"/><path d="M${x} ${y-h}q12-4 22 0t-2 12q-10 4-20-1z" fill="${c}" class="lg-flag" style="animation-delay:${d}s"/>`;
const OK=(x0,y0,x1,y1,d)=>{const mx=(x0+x1)/2,my=Math.min(y0,y1)-60;return `<g opacity=".85"><path d="M0 0l7 -1" stroke="#ffd9a0" stroke-width="1.2"/><animateMotion dur="2.6s" begin="${d}s" repeatCount="indefinite" path="M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}" rotate="auto"/></g>`;};
const HERO=`<svg class="g2cv lg-hero" viewBox="0 0 360 472" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="lgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07050c"/><stop offset=".3" stop-color="#1c0e1c"/><stop offset=".5" stop-color="#5a1e24"/><stop offset=".63" stop-color="#c4492a"/><stop offset=".69" stop-color="#f09040"/></linearGradient>
<radialGradient id="lgF" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf70" stop-opacity=".95"/><stop offset=".4" stop-color="#ff7a30" stop-opacity=".5"/><stop offset="1" stop-color="#ff4a20" stop-opacity="0"/></radialGradient>
<linearGradient id="lgGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a0c"/><stop offset=".45" stop-color="#0a0508"/><stop offset="1" stop-color="#050306"/></linearGradient></defs>
<rect width="360" height="472" fill="url(#lgS)"/>
${Array.from({length:40},(_,i)=>`<circle cx="${(i*83+11)%360}" cy="${(i*37+5)%150}" r="${i%7?0.5:1}" fill="#fff0d0" class="lg-tw" style="animation-delay:-${(i%9)*.45}s"/>`).join('')}
<g class="lg-smoke"><ellipse cx="60" cy="150" rx="110" ry="26" fill="#1a0c14" opacity=".75"/><ellipse cx="290" cy="130" rx="120" ry="30" fill="#14080e" opacity=".8"/><ellipse cx="180" cy="190" rx="150" ry="22" fill="#2a1018" opacity=".55"/></g>
<circle cx="300" cy="262" r="120" fill="url(#lgF)" class="lg-glow"/><circle cx="60" cy="270" r="80" fill="url(#lgF)" class="lg-glow" style="animation-delay:-2s"/>
<path d="M0 306V292l40-8 50 10 60-6 60 10 70-8 80 6V306z" fill="#2a1018" opacity=".9"/>
<g>${tower2(268,22,64,16,306,'#0a0508')}${tower2(296,34,92,26,306,'#0a0508')}${tower2(334,20,58,14,306,'#0a0508')}<rect x="262" y="290" width="94" height="18" fill="#0a0508"/></g>
${[0,1,2,3,4].map(i=>`<path d="M${300+i*8} ${240-i*4}q-6-18 2-30q-4-12 4-22" stroke="#ff7a30" stroke-width="3" fill="none" class="lg-flame" style="animation-delay:${i*.18}s;transform-origin:${300+i*8}px ${240-i*4}px" opacity=".85"/>`).join('')}
<path d="M310 200q-14-40 6-80t-4-90" stroke="#1a0c10" stroke-width="22" fill="none" opacity=".75" class="lg-col"/>
<path d="M0 306q90-8 180-2t180 0V472H0z" fill="url(#lgGr)"/>
${[22,34,46,60,76,92,106,122].map((x,i)=>ASK(x,304+(i%3)*5,.95+(i%3)*.08,'#0b0709',(i*.17).toFixed(2),['m','k','s'][i%3])).join('')}
${[238,252,268,284,300,316,334,350].map((x,i)=>ASK(x,304+(i%3)*5,.95+(i%3)*.08,'#0b0709',(i*.19).toFixed(2),['k','m','s'][i%3])).join('')}
${ATLI(130,308,.9,'#0b0709',0)}${ATLI(214,310,.9,'#0b0709',.4)}${ATLI(112,314,.8,'#0b0709',.7)}${ATLI(232,316,.8,'#0b0709',.2)}
${BAYRAK(46,300,56,'#1f3f7a',0)}${BAYRAK(100,300,48,'#2a4f8a',.3)}${BAYRAK(262,300,58,'#8a1f2e',.15)}${BAYRAK(318,300,50,'#a02a32',.45)}
<g class="lg-spark">${Array.from({length:10},(_,i)=>`<circle cx="${96+(i*14)%170}" cy="${296-(i*7)%26}" r="1.3" fill="#ffe08a" class="lg-sp" style="animation-delay:${(i*.17).toFixed(2)}s"/>`).join('')}</g>
${OK(40,290,230,300,0)}${OK(60,288,250,296,.9)}${OK(330,288,140,298,.4)}${OK(300,290,110,296,1.5)}${OK(320,286,80,294,2.0)}
<circle cx="172" cy="300" r="22" fill="url(#lgF)" class="lg-boom"/><circle cx="60" cy="296" r="14" fill="url(#lgF)" class="lg-boom" style="animation-delay:-1.1s"/>
<ellipse cx="180" cy="312" rx="150" ry="9" fill="#d89a7a" opacity=".1" class="lg-mist"/>
<path d="M0 360q70-8 140 0t140-4 80 2V472H0z" fill="#06040a" opacity=".9"/>
<path d="M14 380l60-14M300 372l50 18M200 392l40-6" stroke="#2a1a1c" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
${Array.from({length:30},(_,i)=>`<circle cx="${(i*47+13)%360}" cy="${320+(i*13)%140}" r="${.8+(i%3)*.5}" fill="${i%3?'#ff9a3a':'#ffe08a'}" class="lg-up" style="animation-delay:-${(i%10)*.9}s;animation-duration:${6+(i%5)*1.4}s"/>`).join('')}
</svg>`;

const EMB=`<svg class="g2tug" viewBox="0 0 90 90"><defs><radialGradient id="lgR" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#4a1a22"/><stop offset="1" stop-color="#100608"/></radialGradient><linearGradient id="lgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#7a5414"/></linearGradient></defs>
<circle cx="45" cy="45" r="42" fill="url(#lgR)" stroke="url(#lgG)" stroke-width="2.4"/><circle cx="45" cy="45" r="37" fill="none" stroke="#d9a441" stroke-width=".6" opacity=".6"/>
<path d="M50 74L86 66L66 80Z" fill="#000" opacity=".35"/>
<path d="M31 74V46Q31 33 45 31Q59 33 59 46V74Z" fill="#07040a" stroke="url(#lgG)" stroke-width="1.2"/><path d="M26 56h6v18h-6zM58 56h6v18h-6z" fill="#07040a" stroke="url(#lgG)" stroke-width="1"/><path d="M31 58h28v7H31z" fill="#1a0a10" stroke="url(#lgG)" stroke-width="1"/><path d="M37 38Q45 34 53 38" stroke="url(#lgG)" stroke-width="1" fill="none" opacity=".7"/><path d="M33 74v5M57 74v5" stroke="url(#lgG)" stroke-width="2"/>
<g class="lg-float"><path d="M32 26L34 14l6 7 5-10 5 10 6-7 2 12z" fill="url(#lgG)" stroke="#5a3a0a" stroke-width=".6" stroke-linejoin="round"/><rect x="32" y="26" width="26" height="4.2" rx="1.2" fill="url(#lgG)" stroke="#5a3a0a" stroke-width=".6"/><circle cx="45" cy="28.1" r="1.4" fill="#e04a4a"/><circle cx="38" cy="28.1" r="1" fill="#4fe0c0"/><circle cx="52" cy="28.1" r="1" fill="#4fe0c0"/></g>
${[0,1,2,3,4].map(i=>`<circle cx="${36+i*4.5}" cy="31" r=".9" fill="#c8b8a0" class="lg-ash" style="animation-delay:${i*.55}s"/>`).join('')}
${[0,1,2].map(i=>`<circle cx="${30+i*15}" cy="68" r=".9" fill="#ffb24a" class="lg-up2" style="animation-delay:${i*.8}s"/>`).join('')}</svg>`;
window.__lgEMB=EMB.replace('<svg class="g2tug"','<svg width="90" height="90" class="g2tug"');
const CSS=`.lg-sway{animation:lgsw 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes lgsw{from{transform:translateX(-1.6px) rotate(-2deg)}to{transform:translateX(1.6px) rotate(2deg)}}
.lg-charge{animation:lgch 1.1s ease-in-out infinite alternate}@keyframes lgch{from{transform:translate(-2px,0)}to{transform:translate(3px,-2px)}}
.lg-flame{animation:lgfm .5s ease-in-out infinite alternate}@keyframes lgfm{from{opacity:.5;transform:scaleY(.9)}to{opacity:1;transform:scaleY(1.12)}}
.lg-col{animation:lgcol 7s ease-in-out infinite alternate}@keyframes lgcol{from{transform:translateX(-6px)}to{transform:translateX(10px)}}
.lg-smoke{animation:lgsm 18s ease-in-out infinite alternate}@keyframes lgsm{from{transform:translateX(-20px)}to{transform:translateX(24px)}}
.lg-sp{animation:lgsp .9s ease-out infinite;transform-box:fill-box}@keyframes lgsp{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translate(0,-12px) scale(.2)}}
.lg-boom{animation:lgbm 2.2s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes lgbm{0%{opacity:0;transform:scale(.3)}8%{opacity:1;transform:scale(1.1)}40%,100%{opacity:0;transform:scale(1.6)}}
.lg-tw{animation:lgtw 3s ease-in-out infinite}@keyframes lgtw{0%,100%{opacity:.25}50%{opacity:1}}
.lg-win{animation:lgwin 2.6s ease-in-out infinite alternate}@keyframes lgwin{from{opacity:.4}to{opacity:1}}
.lg-glow{animation:lgglow 6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes lgglow{from{opacity:.75;transform:scale(.97)}to{opacity:1;transform:scale(1.04)}}
.lg-flag{transform-box:fill-box;transform-origin:0 50%;animation:lgfl 1.3s ease-in-out infinite alternate}@keyframes lgfl{from{transform:skewY(-6deg) scaleX(.92)}to{transform:skewY(6deg) scaleX(1.05)}}
.lg-mist{animation:lgmist 16s ease-in-out infinite alternate}@keyframes lgmist{from{transform:translateX(-26px)}to{transform:translateX(30px)}}
.lg-up{animation:lgup 9s linear infinite;transform-box:fill-box}@keyframes lgup{0%{opacity:0;transform:translate(0,0)}15%{opacity:.9}100%{opacity:0;transform:translate(14px,-120px)}}
.lg-up2{animation:lgup2 2.4s ease-out infinite;transform-box:fill-box}@keyframes lgup2{0%{opacity:0;transform:translateY(0)}25%{opacity:1}100%{opacity:0;transform:translateY(-22px)}}
.lg-float{animation:lgfloat 3.2s ease-in-out infinite}@keyframes lgfloat{50%{transform:translateY(-2px)}}
.lg-ash{animation:lgash 2.8s ease-in infinite;transform-box:fill-box}@keyframes lgash{0%{opacity:0;transform:translateY(0)}25%{opacity:.9}100%{opacity:0;transform:translate(3px,22px)}}
.g2tw .g2tug{width:80px!important;height:80px!important}.g2alt{letter-spacing:1.6px!important;font-size:11.5px!important;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.lg-hero *,.g2tug *{animation:none!important}}`;
if(document.body&&document.head){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);}
const _e=ekranBaslangic;
ekranBaslangic=function(){let h=_e.apply(this,arguments);
 try{h=h.replace('<canvas id="canliSahne" class="g2cv"></canvas>',HERO);
  const sv=girisSvg();if(h.indexOf(sv)>=0)h=h.replace(sv,HERO);
  h=h.replace(/<svg class="g2tug"[\s\S]*?<\/svg>/,EMB);
  h=h.replace(/Yetimden hükümdara/g,'Rise from nothing. Rule everything.').replace(/⚜ (Rise from nothing\. Rule everything\.) ⚜/,'$1');}catch(e){}
 return h;};
})();