/* ===== Adım 78: SİNEMATİK CANLI GİRİŞ (canlı sahne, usturlap halesi, kademeli açılış) ===== */
(function(){
 try{const css=`
.g2cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.g2hero .g2cv~.g2isik{z-index:1}.g2hero>.g2baslik{z-index:3}.g2hero>.g2ust{z-index:4}
.g2hero::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:linear-gradient(180deg,rgba(8,6,10,.30) 0%,rgba(8,6,10,.08) 34%,rgba(9,7,11,.55) 70%,rgba(7,5,9,.9) 100%)}
.g2tw{position:relative;width:86px;height:86px;margin:0 auto 6px;display:flex;align-items:center;justify-content:center}
.g2tw .g2tug{margin:0;position:relative;z-index:2;width:62px;height:62px}
.g2ha{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.g2ha.d1{animation:g2spin 42s linear infinite;opacity:.65}.g2ha.d2{inset:8px;width:70px;height:70px;animation:g2spin 28s linear infinite reverse;opacity:.5}
.g2sok{position:absolute;inset:6px;border-radius:50%;border:2px solid rgba(243,215,130,.8);opacity:0;pointer-events:none}
@keyframes g2spin{to{transform:rotate(360deg)}}
@keyframes g2sokk{0%{opacity:.9;transform:scale(.65)}100%{opacity:0;transform:scale(2.4);border-width:.5px}}
@keyframes g2dus{0%{opacity:0;transform:scale(1.75) translateY(-28px);filter:brightness(2) blur(4px)}65%{opacity:1;transform:scale(.95) translateY(2px);filter:brightness(1.3)}100%{opacity:1;transform:none;filter:none}}
@keyframes g2kas{0%{opacity:0;transform:translateY(22px) scale(.97)}100%{opacity:1;transform:none}}
.g2.g2ilk .g2tw{animation:g2dus .95s cubic-bezier(.22,1,.36,1) both}
.g2.g2ilk .g2sok{animation:g2sokk 1.35s cubic-bezier(.16,1,.3,1) .25s both}
.g2.g2ilk .g2baslik h1,.g2.g2ilk .g2alt,.g2.g2ilk .g2yil{opacity:0;animation:g2kas .7s cubic-bezier(.22,1,.36,1) forwards}
.g2.g2ilk .g2baslik h1{animation-delay:.2s}.g2.g2ilk .g2alt{animation-delay:.38s}.g2.g2ilk .g2yil{animation-delay:.52s}
.g2.g2ilk .g2menu>*{opacity:0;animation:g2kas .7s cubic-bezier(.22,1,.36,1) forwards}
.g2.g2ilk .g2menu>*:nth-child(1){animation-delay:.55s}.g2.g2ilk .g2menu>*:nth-child(2){animation-delay:.7s}.g2.g2ilk .g2menu>*:nth-child(3){animation-delay:.85s}
.g2btn.devam{position:relative;overflow:hidden;animation:g2aur 4s ease-in-out infinite}
@keyframes g2aur{0%,100%{box-shadow:inset 0 1px 1px rgba(255,228,158,.25),0 8px 22px rgba(135,24,42,.45)}50%{box-shadow:inset 0 1px 2px rgba(255,236,180,.45),0 10px 30px rgba(185,34,58,.7)}}
.g2btn.devam::after{content:"";position:absolute;top:-50%;left:-75%;width:45%;height:200%;background:linear-gradient(to right,rgba(255,255,255,0),rgba(255,236,179,.15),rgba(255,255,255,0));transform:rotate(24deg);animation:g2par 6s ease-in-out infinite;pointer-events:none}
@keyframes g2par{0%,30%{left:-75%}75%,100%{left:145%}}
.g2btn.devam .g2por{position:relative;overflow:visible;box-shadow:0 0 14px 3px rgba(255,170,70,.35);animation:g2mes 2.4s ease-in-out infinite}
@keyframes g2mes{0%,100%{box-shadow:0 0 10px 2px rgba(255,170,70,.25)}50%{box-shadow:0 0 18px 5px rgba(255,190,90,.5)}}
.g2btn.devam .g2por svg{animation:g2nef 3.8s ease-in-out infinite;transform-origin:bottom center;border-radius:7px!important}
@keyframes g2nef{0%,100%{transform:scale(1)}50%{transform:scale(1.04) translateY(-1px)}}
html[data-fx="d"] .g2ha,html[data-fx="d"] .g2btn.devam,html[data-fx="d"] .g2btn.devam::after,html[data-fx="d"] .g2por,html[data-fx="d"] .g2por svg{animation:none!important}
@media (prefers-reduced-motion:reduce){.g2ha,.g2btn.devam,.g2btn.devam::after,.g2por,.g2por svg{animation:none!important}}`;
  const el=document.createElement('style');el.textContent=css;document.head.appendChild(el);}catch(e){}
 /* dönem tablosu: ileride yeni çağlar buraya eklenir */
 const DON={osm:{ust:[24,15,34],orta:[132,74,48],alt:[11,9,13],kor:'#ff9b54'}};
 const rs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);};const yildiz=Array.from({length:60},(_,i)=>({x:rs(i,1),y:rs(i,2)*.5,r:.35+rs(i,3)*1.1,f:.5+rs(i,4)*1.4,ph:rs(i,5)*6.28}));
 const bulut=Array.from({length:5},(_,i)=>({x:i*.25,y:.14+(i%3)*.06,w:.45+(i%2)*.2,v:.00012+(i%3)*.00005}));
 const par={x:0,y:0,tx:0,ty:0};let tm=0,run=false,son=0;
 const ilkGor=()=>{if(window.__g2ilkYapildi)return false;window.__g2ilkYapildi=true;return true;};
 function ciz(cv){const c=cv.getContext('2d'),r=cv.parentNode.getBoundingClientRect(),W=r.width,H=r.height;if(!W||!H)return;
  const dpr=Math.min(window.devicePixelRatio||1,2);if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  c.setTransform(dpr,0,0,dpr,0,0);par.x+=(par.tx-par.x)*.06;par.y+=(par.ty-par.y)*.06;const D=DON.osm,px=par.x*(W/430),hy=H*.66,sc=W/430;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${D.ust})`);g.addColorStop(.62,`rgb(${D.orta})`);g.addColorStop(1,`rgb(${D.alt})`);c.fillStyle=g;c.fillRect(0,0,W,H);
  yildiz.forEach(s=>{const tw=.35+.65*Math.abs(Math.sin(tm*s.f+s.ph));c.fillStyle=`rgba(255,244,214,${(tw*.85).toFixed(2)})`;c.beginPath();c.arc(s.x*W+px*.25,s.y*H,s.r,0,6.2832);c.fill();});
  /* dolunay halesi + hilal */
  const mx=W*.5+px*.35,my=hy-45*sc,hl=c.createRadialGradient(mx,my,10*sc,mx,my,135*sc);hl.addColorStop(0,'rgba(248,206,132,.55)');hl.addColorStop(.5,'rgba(168,86,48,.22)');hl.addColorStop(1,'rgba(168,86,48,0)');c.fillStyle=hl;c.beginPath();c.arc(mx,my,135*sc,0,6.2832);c.fill();
  c.fillStyle='rgba(255,240,195,.85)';c.beginPath();c.arc(W*.86+px*.3,H*.15,12*sc,0,6.2832);c.fill();c.fillStyle=`rgb(${D.ust})`;c.beginPath();c.arc(W*.86+px*.3+4.5*sc,H*.15-2.5*sc,10.5*sc,0,6.2832);c.fill();
  /* kubbe ve minareler */
  c.fillStyle='#120d14';const bx=W*.5+px*.75;c.beginPath();c.arc(bx,hy+4,44*sc,Math.PI,0);c.fill();c.beginPath();c.arc(bx+54*sc,hy+4,28*sc,Math.PI,0);c.fill();c.beginPath();c.arc(bx-62*sc,hy+4,22*sc,Math.PI,0);c.fill();
  [[-54,78],[48,72],[90,58],[-92,52]].forEach(([dx,h])=>{const x=bx+dx*sc,hh=h*sc;c.fillRect(x-2*sc,hy-hh,4*sc,hh+6);c.beginPath();c.moveTo(x-3.5*sc,hy-hh);c.lineTo(x,hy-hh-13*sc);c.lineTo(x+3.5*sc,hy-hh);c.fill();});
  /* sallanan kadırga + fener */
  const sx=W*.22+Math.sin(tm*.45)*14*sc+par.x*1.1*(W/430),sy=hy+1+Math.sin(tm*1.8)*1.8;c.save();c.translate(sx,sy);c.rotate(Math.sin(tm*1.5)*.04);c.scale(sc,sc);c.fillStyle='#0e0a10';
  c.beginPath();c.moveTo(-24,-3);c.quadraticCurveTo(0,5,26,-4);c.lineTo(20,4);c.lineTo(-18,4);c.closePath();c.fill();c.fillRect(-1,-28,2,26);c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(15,-16,0,-6);c.fill();
  c.fillStyle=`rgba(255,215,110,${(.55+.45*Math.sin(tm*7)).toFixed(2)})`;c.beginPath();c.arc(-21,-5,2.2,0,6.2832);c.fill();c.restore();
  /* deniz ve yansıma */
  c.fillStyle='#0b080d';c.fillRect(0,hy+3,W,H);const yg=c.createLinearGradient(0,hy+3,0,H);yg.addColorStop(0,'rgba(248,206,132,.18)');yg.addColorStop(1,'rgba(248,206,132,0)');c.fillStyle=yg;c.fillRect(W*.5-40*sc+px*.35,hy+3,80*sc,H-hy);
  /* süzülen bulutlar */
  bulut.forEach(b=>{b.x+=b.v;if(b.x>1.3)b.x=-.4;const cx=b.x*W+px*.6,cy=b.y*H,gr=c.createRadialGradient(cx,cy,5,cx,cy,W*b.w*.5);gr.addColorStop(0,'rgba(255,220,175,.08)');gr.addColorStop(1,'rgba(255,220,175,0)');c.fillStyle=gr;c.fillRect(cx-W*.3,cy-40,W*.6,80);});
 }
 function dongu(t){const cv=document.getElementById('canliSahne');if(!cv||document.hidden||!S||S.ekran!=='baslangic'){run=false;return;}
  const lim=(CFG&&CFG.fx==='d')?200:(CFG&&CFG.fx==='o')?33:0;if(!lim||t-son>=lim){son=t;tm+=lim?lim/1000:.016;try{ciz(cv);}catch(e){}}
  requestAnimationFrame(dongu);}
 function baslat(){if(run)return;if(!document.getElementById('canliSahne'))return;run=true;requestAnimationFrame(dongu);}
 const _g=ekranBaslangic;
 ekranBaslangic=function(){let h=_g.apply(this,arguments);try{const sv=girisSvg();
   if(h.indexOf(sv)>=0)h=h.replace(sv,'<canvas id="canliSahne" class="g2cv"></canvas>');
   h=h.replace(/<svg class="g2tug"/,`<div class="g2tw"><span class="g2sok"></span><svg class="g2ha d1" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="46" stroke="#d4af37" stroke-width=".7" stroke-dasharray="3 4"/><circle cx="50" cy="50" r="42" stroke="#f3d782" stroke-width=".4" opacity=".5"/><path d="M50 2V8M50 92V98M2 50H8M92 50H98M16 16L20 20M80 80L84 84M84 16L80 20M20 80L16 84" stroke="#f3d782" stroke-width="1"/></svg><svg class="g2ha d2" viewBox="0 0 80 80" fill="none"><polygon points="40,2 44,12 36,12" fill="#d4af37"/><polygon points="40,78 44,68 36,68" fill="#d4af37"/><polygon points="2,40 12,44 12,36" fill="#d4af37"/><polygon points="78,40 68,44 68,36" fill="#d4af37"/></svg><svg class="g2tug"`);
   h=h.replace(/(<svg class="g2tug"[\s\S]*?<\/svg>)/,'$1</div>');
   if(ilkGor())h=h.replace('class="giris g2 ','class="giris g2 g2ilk ');
  }catch(e){}
  setTimeout(baslat,30);return h;};
 if(document.body){const h=e=>{const t=e.touches&&e.touches[0]||e,cv=document.getElementById('canliSahne');if(!cv||!t)return;const r=cv.getBoundingClientRect();par.tx=((t.clientX-r.left)/r.width-.5)*28;par.ty=((t.clientY-r.top)/r.height-.5)*16;};
  document.addEventListener('touchmove',h,{passive:true});document.addEventListener('mousemove',h,{passive:true});}
 if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(baslat,50);});
})();
