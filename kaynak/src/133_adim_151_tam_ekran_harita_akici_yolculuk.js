/* ================= ADIM 151: TAM EKRAN HARİTA, AKICI YOLCULUK, PARMAKLA YAKINLAŞTIRMA ================= */
(function(){
if(typeof document==='undefined'||!document.head||window.__h151)return;
const st=document.createElement('style');
st.textContent=`
html.harTam,body.harTam{overflow:hidden!important;overscroll-behavior:none}
body.harTam #app>:not(#topbar):not(.win):not(#nav):not(.acilisov):not(#sure){display:none!important}
body.harTam #topbar{position:fixed!important;left:0;right:0;top:0;margin:0;z-index:25;background:linear-gradient(180deg,rgba(11,24,36,.92) 60%,rgba(11,24,36,0))!important;transition:opacity .15s}
body.harTam #app{padding:0!important;margin:0!important;max-width:none!important}
body.harTam .win.harwin{position:fixed;inset:0;margin:0;border:0;border-radius:0;z-index:5;background:#0b1824;overflow:visible}
body.harTam .harwin .harsar{position:absolute;inset:0}
body.harTam .harwin .harkap{position:absolute;inset:0;max-height:none;height:100%;display:flex;overflow:auto;background:#0b1824;overscroll-behavior:contain}
body.harTam .harwin .harkap svg{flex:none;margin:auto;transform-origin:0 0}
body.harTam .harhud{position:fixed;top:calc(env(safe-area-inset-top,0px) + 96px);right:8px;z-index:23}
body.harTam .harhud button{transition:opacity .15s}
body.harTam .harpill{position:fixed;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:23;transition:opacity .15s}
.harsheet{position:fixed;left:8px;right:8px;bottom:calc(66px + env(safe-area-inset-bottom,0px));z-index:22;background:var(--card);border:1px solid var(--line);border-radius:14px;max-height:50vh;overflow:auto;-webkit-overflow-scrolling:touch;box-shadow:0 -4px 18px rgba(0,0,0,.55);transition:transform .22s ease,opacity .15s;transform:translateY(calc(100% - 44px))}
body.harAcik .harsheet{transform:none}
.harhandle{position:sticky;top:0;z-index:2;background:var(--card);padding:8px 12px 6px;text-align:center;font-size:12.5px;color:var(--muted);min-height:30px}
.harhandle i{display:block;width:38px;height:4px;border-radius:3px;background:var(--line);margin:0 auto 5px}
body.harHareket #topbar,body.harHareket #nav,body.harHareket .harsheet,body.harHareket .harpill,body.harHareket .harhud button:not(#harFab){opacity:0!important;pointer-events:none!important}
.harhud #harFab{font-size:18px}
.harhud .harz{font-size:20px;font-weight:700}
`;
document.head.appendChild(st);
let ZMIN=1,ZMAX=9;function zmH(){try{ZMIN=Math.max(1,Math.round(innerHeight/(innerWidth*190/320)*100)/100+0.02);ZMAX=ZMIN*2.6;}catch(e){}return ZMIN;}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const vis=()=>!!document.querySelector('#app .harwin');
/* ---------- animasyonları durdur / sürdür ---------- */
function anim(dur){try{document.querySelectorAll('.harkap svg').forEach(s=>{try{dur?s.pauseAnimations():s.unpauseAnimations();}catch(e){}});}catch(e){}}
const gezi=()=>!!(S&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu);
let hTimer=null;
function hareket(){const b=document.body;if(!b.classList.contains('harHareket')){b.classList.add('harHareket');anim(true);}
 clearTimeout(hTimer);hTimer=setTimeout(()=>{b.classList.remove('harHareket');if(!gezi())anim(false);},900);}
/* ---------- arayüz yapısı: harita + alttan kart ---------- */
const _d=dunyaHTML;
dunyaHTML=function(){try{const zm=zmH();if(!(UI.harZoom>=zm))UI.harZoom=zm;}catch(e){}let h=_d.apply(this,arguments);const iH=h.indexOf('<div class="harsar">');if(iH<0)return h;
 let cut=h.indexOf('<details class="lejant2">',iH);if(cut<0){const iZ=h.indexOf('</div><div class="seg harzoom">',iH);if(iZ<0)return h;cut=iZ+6;}
 const head=h.slice(0,iH),mapP=h.slice(iH,cut);let tail=h.slice(cut);const m=head.match(/<div class="loc">([\s\S]*?)<\/div>/);const loc=m?m[1]:'';
 const son=tail.lastIndexOf('</div>');if(son<0)return h;tail=tail.slice(0,son);
 const fab='<button id="harFab" data-a="harFab" title="Şehir ara">🔍</button>';
 const map2=mapP.replace('<div class="harhud">','<div class="harhud">'+fab);
 return `<div class="win harwin">${map2}<div class="harsheet" id="harSheet"><div class="harhandle" data-a="harSheet"><i></i>${loc}</div>${tail}</div></div>`;};
/* ---------- sınıf ve kart durumu ---------- */
function sheetAcik(){const a=S.aktif&&S.aktif.tur==='yol';const key=String(S.hedef||'')+'|'+String(S.hedefYer||'')+'|'+(a?1:0);
 if(UI._hk!==key){UI._hk=key;UI.harSheetMan=null;}
 if(UI.harSheetMan!=null)return UI.harSheetMan===1;if(a)return false;return !!(S.hedef||S.hedefYer||UI.erzakUyari);}
function uygula(){const var_=vis();const b=document.body,h=document.documentElement;h.classList.toggle('harTam',var_);b.classList.toggle('harTam',var_);
 if(!var_){b.classList.remove('harAcik','harHareket');return;}
 b.classList.toggle('harAcik',sheetAcik());if(gezi())anim(true);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{uygula();}catch(e){if(window.console)console.error('h151',e);}return r;};
/* ---------- tıklamalar ---------- */
function zoomA(z,fx,fy,mx,my){z=Math.round(cl(z,ZMIN,ZMAX)*100)/100;UI.harZoom=z;UI.harOto=false;render();
 try{const k=document.querySelector('.harkap'),sv=k&&k.querySelector('svg');if(!k||!sv)return;const r=sv.getBoundingClientRect();
  k.scrollLeft+=(r.left+fx*r.width)-mx;k.scrollTop+=(r.top+fy*r.height)-my;}catch(e){}}
window.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-a="harFab"],[data-a="harZ2"],[data-a="harSheet"]');if(!t||!vis())return;
 ev.stopImmediatePropagation();ev.preventDefault();const a=t.dataset.a;
 if(a==='harSheet'){UI.harSheetMan=sheetAcik()?0:1;document.body.classList.toggle('harAcik',sheetAcik());return;}
 if(a==='harFab'){UI.harSheetMan=1;document.body.classList.add('harAcik');setTimeout(()=>{const i=document.getElementById('harAra');if(i){try{i.scrollIntoView({block:'center'});}catch(e){}try{i.focus();}catch(e){}}},240);return;}
 if(a==='harZ2'){const k=document.querySelector('.harkap'),sv=k&&k.querySelector('svg');if(!k||!sv)return;const z=UI.harZoom||1,nz=cl(z*(+t.dataset.d>0?1.5:1/1.5),ZMIN,ZMAX);
  const kr=k.getBoundingClientRect(),r=sv.getBoundingClientRect(),mx=kr.left+kr.width/2,my=kr.top+kr.height/2;zoomA(nz,(mx-r.left)/r.width,(my-r.top)/r.height,mx,my);}},true);
/* ---------- kaydırma: yalnız arama düğmesi kalsın ---------- */
document.addEventListener('scroll',ev=>{const t=ev.target;if(!t||!t.classList||!t.classList.contains('harkap'))return;if(performance.now()-(window.__autoScroll||0)<160)return;hareket();},true);
const _kt=kameraTakip;kameraTakip=function(){window.__autoScroll=performance.now();return _kt.apply(this,arguments);};
/* ---------- iki parmakla yakınlaştırma: yalnız GPU dönüşümü, bırakınca bir kez çiz ---------- */
let PS=null;const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
const mid=e=>({x:(e.touches[0].clientX+e.touches[1].clientX)/2,y:(e.touches[0].clientY+e.touches[1].clientY)/2});
window.addEventListener('touchstart',e=>{try{if(e.touches.length!==2||!vis()||(S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu))return;const k=e.target.closest&&e.target.closest('.harkap');if(!k)return;
 const sv=k.querySelector('svg');if(!sv)return;e.stopPropagation();const m=mid(e),r=sv.getBoundingClientRect();
 PS={k,sv,z0:UI.harZoom||1,d0:dist(e),m0:m,m:m,r0:r,ox:m.x-r.left,oy:m.y-r.top,s:1};sv.style.transformOrigin=PS.ox+'px '+PS.oy+'px';sv.style.willChange='transform';hareket();}catch(x){PS=null;}},{capture:true,passive:true});
window.addEventListener('touchmove',e=>{try{if(!PS)return;if(e.touches.length!==2)return;e.preventDefault();e.stopPropagation();
 const z=cl(PS.z0*dist(e)/PS.d0,ZMIN,ZMAX),s=z/PS.z0,m=mid(e);PS.s=s;PS.m=m;PS.sv.style.transform=`translate3d(${(m.x-PS.m0.x).toFixed(1)}px,${(m.y-PS.m0.y).toFixed(1)}px,0) scale(${s.toFixed(4)})`;hareket();}catch(x){}},{capture:true,passive:false});
function bitir(iptal){const p=PS;PS=null;if(!p)return;try{p.sv.style.transform='';p.sv.style.willChange='';p.sv.style.transformOrigin='';}catch(e){}
 if(iptal)return;const z=Math.round(cl(p.z0*p.s,ZMIN,ZMAX)*100)/100;if(Math.abs(z-p.z0)<0.02)return;
 zoomA(z,p.ox/p.r0.width,p.oy/p.r0.height,p.m.x,p.m.y);}
window.addEventListener('touchend',e=>{if(PS&&e.touches.length<2){e.stopPropagation();bitir(false);}},{capture:true,passive:true});
window.addEventListener('touchcancel',()=>{bitir(true);},{capture:true,passive:true});
/* ---------- akıcı yolculuk: işaret ve kamera her karede ---------- */
let T=null,D=null,raf=0,son=0;
function kare(t){raf=0;const a=S&&S.aktif;if(!a||a.tur!=='yol'||a.durdu||!T){D=null;return;}
 const m=document.getElementById('birlik');if(!m){D=null;return;}
 const dt=Math.min(100,t-(son||t));son=t;if(!D)D={x:T.x,y:T.y};const f=1-Math.exp(-dt/110);D.x+=(T.x-D.x)*f;D.y+=(T.y-D.y)*f;
 m.setAttribute('transform',`translate(${D.x.toFixed(2)} ${D.y.toFixed(2)})`);
 const g=document.getElementById('yolGecen');if(g){g.setAttribute('x2',D.x);g.setAttribute('y2',D.y);}const k2=document.getElementById('yolKalan');if(k2){k2.setAttribute('x1',D.x);k2.setAttribute('y1',D.y);}
 try{const k=document.querySelector('.harkap');if(k&&!PS&&!document.body.classList.contains('harHareket')&&(UI.harZoom||1)>1&&k.scrollWidth){
   window.__autoScroll=performance.now();const sv=k.querySelector('svg'),r=sv.getBoundingClientRect(),kr=k.getBoundingClientRect();
   const px=r.left+D.x/320*r.width,py=r.top+D.y/190*r.height,cx=kr.left+kr.width/2,cy=kr.top+kr.height/2;k.scrollLeft+=(px-cx)*0.18;k.scrollTop+=(py-cy)*0.18;}}catch(e){}
 raf=requestAnimationFrame(kare);}
birlikGuncelle=function(a){try{const P=yolXY(a);T={x:P.x,y:P.y};const m=document.getElementById('birlik');
  if(m&&a.deniz){m.setAttribute('class',denizde(P.x,P.y)?'gemide':'karada');}
  if(!raf){son=0;raf=requestAnimationFrame(kare);}}catch(e){}};
window.__h151={uygula,anim};
})();
