/* ================= ADIM 231: TAM EKRAN SAVAŞ ALANI =================
   Kullanıcı: "Ekranın tamamı görsel olsun; dokununca askerler görselin üstüne yerleşsin; normal savaş ekranı da öyle."
   · Konuşlandırma: savaş alanı resmi bütün ekranı kaplar; bölgeler resmin üstünde yarı saydam alanlardır.
     Bir birliği bölgeye koyunca o bölgede asker figürleri (piyade, okçu, süvari) belirir; keşfettiğin düşman
     birlikleri de karşıda figür olarak durur. Paneller resmin üstünde yarı saydam.
   · Savaş ekranı: aynı resim tam ekran arka plan; askerler ve vuruş animasyonları doğrudan resmin üstünde.
   · Kuşatma savaşları (surlara hücum, gece baskını) kendi kuşatma resmini tam ekran kullanır. */
(function(){
if(typeof window==='undefined'||window.__te231)return;window.__te231=1;
if(typeof document==='undefined'||!document.body)return;
const SP={piyade:['biz_piyade',335],okcu:['biz_okcu',279],suvari:['biz_suvari',232]};
const DS={'🛡':['dusman_piyade',322],'🐎':['dusman_suvari',199],'🏹':['dusman_okcu',307]};
function kusatmaMi(sv){return !!(sv.kusatma||sv.kus||/^kusatma/.test(sv.bg179||'')||sv.svn219||sv.ks227);}
function bgHTML(sv){if(kusatmaMi(sv)){const b=/kusatma2/.test(sv.bg179||'')?'arazi_kusatma2':'arazi_kusatma';return `<svg class="te231" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/${b}.jpg" width="640" height="400" preserveAspectRatio="xMidYMid slice"/></svg>`;}
 const F=window.__sa230f;if(!F)return '';const k=F.sec(sv);const cx=(k%4)*480,cy=Math.floor(k/4)*320;
 return `<svg class="te231" viewBox="${cx} ${cy} 480 320" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/alanlar.webp" width="1920" height="2560"/></svg>`;}
const NS='http://www.w3.org/2000/svg';
function img(svg,ad,h0,x,y,w){const hh=w*h0/420;const e=document.createElementNS(NS,'image');e.setAttribute('href',`kart/savas/${ad}.webp`);e.setAttribute('x',x);e.setAttribute('y',y-hh);e.setAttribute('width',w);e.setAttribute('height',hh);e.setAttribute('class','te2s');svg.appendChild(e);return e;}
function figurler(){const sv=S.savas;const svg=document.querySelector('#app svg.kn2s');if(!svg||svg.dataset.te===JSON.stringify(sv.diz217||{}))return;svg.dataset.te=JSON.stringify(sv.diz217||{});
 svg.querySelectorAll('.te2s').forEach(e=>e.remove());const D=sv.diz217||{};
 try{const W=svg.clientWidth,HH=svg.clientHeight;if(W&&HH&&!svg.dataset.ger){svg.dataset.ger=1;const Hv=Math.max(250,360*HH/W),k=Hv/250;svg.setAttribute('viewBox',`0 0 360 ${Hv.toFixed(1)}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  [...svg.children].forEach(el=>{const tg=el.tagName.toLowerCase();if(tg==='g'){const r=el.querySelector('rect');if(!r)return;const y=+r.getAttribute('y'),h=+r.getAttribute('height');const nh=el.classList.contains('kn2z')?h*Math.min(k,1.9):h*Math.min(k,1.3);r.setAttribute('height',nh.toFixed(1));
    el.querySelectorAll('text').forEach(t=>{const ty=+t.getAttribute('y');if(ty>y+h/2)t.setAttribute('y',(ty+(nh-h)/(el.classList.contains('kn2z')?1:2)).toFixed(1));});el.setAttribute('transform',`translate(0 ${(y*(k-1)).toFixed(1)})`);}
   else if(tg==='line'){['y1','y2'].forEach(a=>el.setAttribute(a,(+el.getAttribute(a)*k).toFixed(1)));}else if(tg==='text'){el.setAttribute('y',(+el.getAttribute('y')*k).toFixed(1));}});}}catch(e){}
 svg.querySelectorAll('g.kn2z').forEach(g=>{const z=g.dataset.kz,r=g.querySelector('rect');if(!r)return;const x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height');
  const L=Object.keys(SP).filter(u=>D[u]===z);const t=g.querySelectorAll('text');if(L.length&&t.length>1)t[t.length-1].style.display='none';
  L.forEach((u,i)=>{const ww=Math.min(w*.95/L.length,h*1.1);img(g,SP[u][0],SP[u][1],x+(w-ww*L.length)/2+i*ww,y+h-4,ww);});});
 /* düşman figürleri */
 [...svg.children].forEach(g=>{if(g.tagName!=='g'||g.classList.contains('kn2z'))return;const r=g.querySelector('rect'),t=g.querySelector('text');if(!r||!t)return;const em=t.textContent||'';if(/❔/.test(em))return;
  const L=[...em].filter(c=>DS[c]).slice(0,3);if(!L.length)return;const x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height');t.style.display='none';
  const ww=Math.min(w*1.1/L.length,h*1.6,48);L.forEach((c,i)=>img(g,DS[c][0],DS[c][1],x+(w-ww*L.length)/2+i*ww,y+h+2,ww));});}
const css=document.createElement('style');css.textContent=`
svg.te231{position:fixed!important;inset:0!important;left:0!important;top:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;margin:0!important;z-index:0!important;pointer-events:none;border:none!important}
.te231on{background:transparent!important}
.te231on::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,5,2,.55),rgba(8,5,2,.05) 30%,rgba(8,5,2,.05) 55%,rgba(8,5,2,.6))}
.te231on>*:not(svg.te231){position:relative;z-index:1}
.kn217.te231on .kn2u,.kn217.te231on .kn2n,.kn217.te231on .kn2i,.kn217.te231on .kn2e{background:rgba(14,9,4,.6)!important;backdrop-filter:blur(2px);border-radius:10px}
.kn217.te231on{display:flex!important;flex-direction:column!important;min-height:100dvh}.kn217.te231on svg.kn2s{flex:1 1 auto!important;height:auto!important;min-height:250px}
.kn217.te231on .kn2k{background:rgba(20,13,6,.72)!important}
.kn217.te231on svg.kn2s{background:transparent!important;border-color:rgba(232,194,90,.35)!important}
.kn217.te231on svg.kn2s g.kn2z rect{fill-opacity:.45}
.ss176.te231on .svsahne{border-color:transparent!important;background:transparent!important;box-shadow:none!important;outline:none!important}
.ss176.te231on .svsahne::before,.ss176.te231on .svsahne::after{display:none!important}
.ss176.te231on .sb179>svg:first-of-type{opacity:0!important}
.ss176.te231on .sb179>rect{opacity:0!important}.ss176.te231on .sb179>image:first-of-type{opacity:0!important}
.ss176.te231on [class*="ss176"]:not(.sb179):not(button){background-color:rgba(14,9,4,.55)}
image.te2s{filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const sv=S&&S.savas;
 const kok=sv&&!sv.bitti&&!S.duello&&(document.querySelector('#app .kn217')||document.querySelector('#app .ss176:not(.ss176son):not(.ss176r)'));
 document.querySelectorAll('#app .te231on').forEach(e=>{if(e!==kok)e.classList.remove('te231on');});
 if(kok){const h=bgHTML(sv);let b=kok.querySelector(':scope>svg.te231');if(h&&(!b||b.dataset.h!==h)){if(b)b.remove();kok.insertAdjacentHTML('afterbegin',h);b=kok.querySelector(':scope>svg.te231');if(b)b.dataset.h=h;}kok.classList.add('te231on');
  if(kok.classList.contains('kn217'))figurler();}
}catch(e){if(window.console)console.error('te231',e);}return x;};
})();
