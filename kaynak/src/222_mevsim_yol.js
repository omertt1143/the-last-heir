/* ================= ADIM 222: MEVSİMSEL LOJİSTİK VE COĞRAFYA =================
   · Kışın dağ geçitleri karla kapanabilir (Balkanlar, Alpler, Karpatlar, Toros, Doğu Anadolu, Zagros).
     Kapalı bir geçitten geçen yola çıkarken kart: ↪ Dolaş (yol çok uzar) · ⛰ Zorla geç (askerinin bir kısmını
     kara ve soğuğa verirsin; İaşe ve levazımcı yoldaş kaybı azaltır) · Vazgeç.
     Açık geçitler de kışın karlıdır: yol biraz uzar.
   · İlkbaharda nehirler taşabilir (Tuna, Dinyeper, İdil, Fırat-Dicle): o yoldan geçen sefer uzar.
   · Kışın deniz yolu fırtınalıdır, yazın çöl yolu (Suriye çölü, Sina) sıcaktır: ikisi de uzar.
   · Haritada ❄ kapalı geçit, 🌊 taşkın işaretleri; kapanma ve taşma haberleri bildirim akışına düşer.
   · Lord orduları da kışın kapalı geçitlerde yavaşlar. */
(function(){
if(typeof window==='undefined'||window.__cg222)return;window.__cg222=1;
const Z=[
 {id:'balkan',ad:'Balkan geçitleri',t:'dag',p:[[137,113,9],[120,107,6]]},
 {id:'alp',ad:'Alp geçitleri',t:'dag',p:[[75,88,10]]},
 {id:'karpat',ad:'Karpat geçitleri',t:'dag',p:[[118,78,9]]},
 {id:'toros',ad:'Gülek Boğazı (Toros)',t:'dag',p:[[195,147,8]]},
 {id:'kafkas',ad:'Doğu Anadolu dağları',t:'dag',p:[[247,134,11]]},
 {id:'zagros',ad:'Zagros geçitleri',t:'dag',p:[[262,158,8]]},
 {id:'tuna',ad:'Tuna',t:'nehir',p:[[95,83,6],[107,93,6],[125,104,6],[150,103,6]]},
 {id:'dinyeper',ad:'Dinyeper',t:'nehir',p:[[168,62,6],[176,80,6]]},
 {id:'idil',ad:'İdil',t:'nehir',p:[[275,55,6],[272,75,6]]},
 {id:'firat',ad:'Fırat ve Dicle',t:'nehir',p:[[228,150,8]]},
 {id:'suriye',ad:'Suriye çölü',t:'col',p:[[228,170,15]]},
 {id:'sina',ad:'Sina çölü',t:'col',p:[[185,180,7]]}];
const R=Math.random;
const mev=()=>{try{return mevsim();}catch(e){return 'yaz';}};
const G=()=>{const c=S.cog222=S.cog222||{};c.kapali=c.kapali||{};c.tasma=c.tasma||{};return c;};
function segD(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));}
function kesen(A,B){return Z.filter(z=>z.p.some(([x,y,r])=>segD(x,y,A.x,A.y,B.x,B.y)<=r));}
function durum(A,B,deniz,mod){const c=G(),m=mev(),L=kesen(A,B);let f=1;const not=[],kap=[];
 for(const z of L){
  if(z.t==='dag'){if((c.kapali[z.id]||0)>S.gun){kap.push(z);if(mod!=='zorla'){f*=1.7;not.push(`⛰ ${z.ad} karla kapalı · dolaşıyorsun`);}else not.push(`⛰ ${z.ad} kapalı · zorla geçiyorsun`);}
   else if(m==='kis'){f*=1.15;not.push(`❄ ${z.ad} karlı`);}}
  else if(z.t==='nehir'&&(c.tasma[z.id]||0)>S.gun){f*=1.5;not.push(`🌊 ${z.ad} taştı`);}
  else if(z.t==='col'&&m==='yaz'){f*=1.2;not.push(`☀ ${z.ad} kavuruyor`);}}
 if(deniz&&m==='kis'){f*=1.3;not.push('🌊 Kış denizi fırtınalı');}
 return {f:Math.min(f,3),not,kap};}
function nokta(h){const yer=YER[h]&&!CITIES[h]?YER[h]:null;return yer||CITIES[h];}
function bas(){try{if(S.poz218)return S.poz218;return CITIES[S.sehir];}catch(e){return null;}}
/* ---------- yol süresi ---------- */
try{const _yb=yolBilgi;yolBilgi=function(hedef){const YB=_yb.apply(this,arguments);try{const A=bas(),B=nokta(hedef);if(!A||!B||!YB)return YB;
 const D=durum(A,B,YB.deniz,G().mod);YB.cog222=D;if(D.f>1.001){const g0=YB.g;YB.g=Math.max(1,Math.round(g0*D.f));YB.gider=Math.ceil((YB.gider||0)*YB.g/Math.max(1,g0));}}catch(e){}return YB;};}catch(e){}
/* ---------- yola çıkarken kapalı geçit kartı ---------- */
let BEKLE=null;
try{const _yo=yolaBasla;yolaBasla=function(zorla){let D=null;try{const yer=S.hedefYer&&YER[S.hedefYer]?YER[S.hedefYer]:null,to=yer?yer.id:S.hedef;const A=bas(),B=to&&nokta(to);if(A&&B)D=durum(A,B,false,'zorla');}catch(e){}
 const c=G();
 if(D&&D.kap.length&&!c.mod){if(typeof process!=='undefined'&&process.versions&&process.versions.node){c.mod='dolas';}
  else{BEKLE={zorla,ad:D.kap.map(z=>z.ad).join(', ')};kart();return;}}
 const mod=c.mod;const r=_yo.apply(this,arguments);c.mod=null;
 try{if(S.aktif&&S.aktif.tur==='yol'){if(mod)S.aktif.cog222=mod;const YB=yolBilgi(S.aktif.yer||S.aktif.to);if(YB&&YB.cog222&&YB.cog222.not.length){try{toast(YB.cog222.not.slice(0,2).join(' · '));}catch(e){}}}}catch(e){}
 return r;};}catch(e){}
try{const _b=bitir;bitir=function(){const a=S&&S.aktif;const r=_b.apply(this,arguments);try{if(a&&a.tur==='yol'&&a.cog222==='zorla'){const n=orduSay();if(n>0){
 const iase=((S.beceri&&S.beceri.iase)||0)/1000,lev=(S.yoldas||[]).some(y=>y.uzm==='iase'||y.rol173==='levazim')?0.4:0;
 const oran=Math.max(.02,(.05+R()*.1)*(1-iase*.6)*(1-lev));const k=askerKayip(Math.max(1,Math.round(n*oran)));
 try{gunlukYaz(`⛰ Karlı geçitte ${k} askerini soğuğa ve uçurumlara verdin.`);}catch(e){}try{toast(`⛰ Geçitte ${k} asker kaybettin`);}catch(e){}}}}catch(e){}return r;};}catch(e){}
/* ---------- haftalık: geçit kapanır, nehir taşar; lord orduları yavaşlar ---------- */
function hafta(){const c=G(),m=mev();
 for(const z of Z){
  if(z.t==='dag'&&m==='kis'&&(c.kapali[z.id]||0)<=S.gun&&R()<.4){c.kapali[z.id]=S.gun+14+Math.floor(R()*15);try{akisEkle(`🌨 ${z.ad} karla kapandı; kervanlar ve ordular dolaşmak zorunda.`,'dunya');}catch(e){}}
  if(z.t==='nehir'&&m==='ilkbahar'&&(c.tasma[z.id]||0)<=S.gun&&R()<.25){c.tasma[z.id]=S.gun+7+Math.floor(R()*8);try{akisEkle(`🌊 ${z.ad} taştı; köprüler su altında, yollar çamur.`,'dunya');}catch(e){}}}
 for(const k of Object.keys(c.kapali))if(c.kapali[k]<=S.gun)delete c.kapali[k];
 for(const k of Object.keys(c.tasma))if(c.tasma[k]<=S.gun)delete c.tasma[k];}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===5)hafta();
 const c=G();if(Object.keys(c.kapali).length&&S.npc169&&S.npc169.or){for(const o of S.npc169.or){const A=CITIES[o.from],B=CITIES[o.to];if(!A||!B||o.t==null)continue;
  if(kesen(A,B).some(z=>(c.kapali[z.id]||0)>S.gun)&&R()<.5)o.t=Math.max(0,o.t-0.5/Math.max(1,o.gun||5));}}}catch(e){}return r;};}catch(e){}
window.__cg222f={Z,kesen,durum,hafta};
/* ---------- haritada işaret (DOM; harita önbelleğinden bağımsız) ---------- */
function isaretSVG(){const c=G();let s='';for(const z of Z){const kp=(c.kapali[z.id]||0)>S.gun,ts=(c.tasma[z.id]||0)>S.gun;if(!kp&&!ts)continue;const [x,y]=z.p[0];
 s+=`<circle cx="${x}" cy="${y}" r="3.2" fill="${kp?'#e8f0ff':'#bfe0ff'}" stroke="${kp?'#5a7aa8':'#2a6ab0'}" stroke-width=".5" opacity=".92"/><text x="${x}" y="${y+1.25}" font-size="3.4" text-anchor="middle">${kp?'❄':'🌊'}</text>`;}return s;}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#cg222{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#cg222 .k{width:100%;max-width:420px;background:#1d2230;border:1px solid #9ab4d8;border-radius:14px;padding:14px;color:#e8eef8;text-align:center}#cg222 h3{margin:0 0 6px;font-size:19px}#cg222 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#cg222 .b{display:flex;flex-direction:column;gap:7px}#cg222 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(154,180,216,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#cg222 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const sv=document.querySelector('.harkap svg');if(sv&&S&&S.cog222){const h=isaretSVG();let g=sv.querySelector('g.cg222');if(!h){if(g)g.remove();}else{if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','cg222');g.setAttribute('pointer-events','none');}if(g.dataset.h!==h){g.innerHTML=h;g.dataset.h=h;}if(g.parentNode!==sv||sv.lastChild!==g)sv.appendChild(g);}}}catch(e){}return x;};
function kart(){let o=document.getElementById('cg222');if(!o){o=document.createElement('div');o.id='cg222';document.body.appendChild(o);}
 let gd='?',gz='?';try{const c=G();c.mod='dolas';const y1=yolBilgi(S.hedefYer||S.hedef);c.mod='zorla';const y2=yolBilgi(S.hedefYer||S.hedef);c.mod=null;gd=y1.g;gz=y2.g;}catch(e){G().mod=null;}
 o.innerHTML=`<div class="k"><h3>⛰ Geçit karla kapalı</h3><p>${BEKLE.ad} kar altında. Rehberler başını sallıyor: "Bu mevsimde oradan ordu geçmez, efendi."</p><div class="b">
 <button data-cg="dolas">↪ Dolaş<small>yol ${gd} gün · kayıp yok</small></button><button data-cg="zorla">⛰ Zorla geç<small>yol ${gz} gün · askerinin %5–15'i soğuğa gider (İaşe azaltır)</small></button><button data-cg="vaz">Vazgeç</button></div></div>`;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-cg]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const v=b.dataset.cg,o=document.getElementById('cg222');if(o)o.remove();const B=BEKLE;BEKLE=null;if(v==='vaz'||!B)return;G().mod=v;try{yolaBasla(B.zorla);}catch(e){G().mod=null;}},true);
})();
