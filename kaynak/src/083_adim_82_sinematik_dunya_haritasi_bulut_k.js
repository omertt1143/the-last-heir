/* ================= ADIM 82: SİNEMATİK DÜNYA HARİTASI (bulut, kartal, atmosfer, anıtlar, atlı) ================= */
(function(){
if(window.__sin)return;window.__sin=1;
const f=n=>(+n).toFixed(2);
const TON='#efe3c4',GOL='#a99468',KOY='#3a2c18';
/* ---------- çizim parçaları: taban y=0, yukarısı eksi ---------- */
const P={
 govde:(x,y,w,h,c)=>`<rect x="${f(x-w/2)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}" fill="${c||TON}" stroke="${KOY}" stroke-width=".13"/><rect x="${f(x)}" y="${f(y-h)}" width="${f(w/2)}" height="${f(h)}" fill="${GOL}" opacity=".4"/>`,
 kubbe:(x,y,r,c)=>`<path d="M${f(x-r)} ${f(y)}A${f(r)} ${f(r)} 0 0 1 ${f(x+r)} ${f(y)}Z" fill="${c}" stroke="${KOY}" stroke-width=".13"/><path d="M${f(x-r*.65)} ${f(y-r*.45)}A${f(r*.8)} ${f(r*.8)} 0 0 1 ${f(x-r*.15)} ${f(y-r*.9)}" fill="none" stroke="#fff" stroke-width=".2" opacity=".5" stroke-linecap="round"/><path d="M${f(x)} ${f(y-r)}v${f(-r*.32)}" stroke="#d8a838" stroke-width=".15"/><circle cx="${f(x)}" cy="${f(y-r*1.38)}" r=".2" fill="#e8c25a"/>`,
 minare:(x,y,h,c)=>`<rect x="${f(x-.3)}" y="${f(y-h)}" width=".6" height="${f(h)}" fill="${TON}" stroke="${KOY}" stroke-width=".09"/><rect x="${f(x)}" y="${f(y-h)}" width=".3" height="${f(h)}" fill="${GOL}" opacity=".45"/><rect x="${f(x-.55)}" y="${f(y-h*.74)}" width="1.1" height=".24" fill="#d8ccae" stroke="${KOY}" stroke-width=".07"/><path d="M${f(x-.42)} ${f(y-h)}L${f(x)} ${f(y-h-1.25)}L${f(x+.42)} ${f(y-h)}Z" fill="${c||'#7d8a94'}" stroke="${KOY}" stroke-width=".08"/>`,
 kule:(x,y,w,h,rc,rh)=>P.govde(x,y,w,h)+`<path d="M${f(x-w/2-.2)} ${f(y-h)}L${f(x)} ${f(y-h-(rh||w*1.1))}L${f(x+w/2+.2)} ${f(y-h)}Z" fill="${rc||'#b5543a'}" stroke="${KOY}" stroke-width=".11"/><path d="M${f(x)} ${f(y-h-(rh||w*1.1))}L${f(x+w/2+.2)} ${f(y-h)}L${f(x)} ${f(y-h)}Z" fill="#000" opacity=".16"/>`,
 yuvarlak:(x,y,r,h,rc)=>`<rect x="${f(x-r)}" y="${f(y-h)}" width="${f(r*2)}" height="${f(h)}" fill="${TON}" stroke="${KOY}" stroke-width=".12"/><rect x="${f(x)}" y="${f(y-h)}" width="${f(r)}" height="${f(h)}" fill="${GOL}" opacity=".4"/><path d="M${f(x-r-.15)} ${f(y-h)}L${f(x)} ${f(y-h-r*1.3)}L${f(x+r+.15)} ${f(y-h)}Z" fill="${rc||'#8a4a32'}" stroke="${KOY}" stroke-width=".1"/>`,
 sogan:(x,y,r,c)=>`<path d="M${f(x-r)} ${f(y)}Q${f(x-r*1.35)} ${f(y-r*1.2)} ${f(x)} ${f(y-r*2.5)}Q${f(x+r*1.35)} ${f(y-r*1.2)} ${f(x+r)} ${f(y)}Z" fill="${c}" stroke="${KOY}" stroke-width=".11"/><path d="M${f(x-r*.5)} ${f(y-r*.6)}Q${f(x-r*.7)} ${f(y-r*1.3)} ${f(x-r*.2)} ${f(y-r*1.9)}" fill="none" stroke="#fff" stroke-width=".16" opacity=".45"/><path d="M${f(x)} ${f(y-r*2.5)}v${f(-r*.7)}M${f(x-r*.25)} ${f(y-r*2.9)}h${f(r*.5)}" stroke="#e8c25a" stroke-width=".14"/>`,
 piramit:(x,y,w,h)=>`<path d="M${f(x-w/2)} ${f(y)}L${f(x)} ${f(y-h)}L${f(x+w/2)} ${f(y)}Z" fill="#e2c88a" stroke="${KOY}" stroke-width=".12"/><path d="M${f(x)} ${f(y-h)}L${f(x+w/2)} ${f(y)}L${f(x)} ${f(y)}Z" fill="#8a6a30" opacity=".5"/>`,
 sivri:(x,y,w,h,c)=>`<path d="M${f(x-w/2)} ${f(y)}L${f(x)} ${f(y-h)}L${f(x+w/2)} ${f(y)}Z" fill="${c||'#6a8a7a'}" stroke="${KOY}" stroke-width=".1"/><path d="M${f(x)} ${f(y-h)}L${f(x+w/2)} ${f(y)}L${f(x)} ${f(y)}Z" fill="#000" opacity=".17"/>`,
 sur:(x,y,w,h,c)=>P.govde(x,y,w,h,c||'#e4d6b4')+Array.from({length:Math.max(2,Math.round(w/1.1))},(_,i)=>`<rect x="${f(x-w/2+.15+i*(w/Math.max(2,Math.round(w/1.1))))}" y="${f(y-h-.3)}" width=".45" height=".3" fill="${c||'#e4d6b4'}" stroke="${KOY}" stroke-width=".06"/>`).join(''),
 ceph:(x,y,w,h)=>`<path d="M${f(x-w/2)} ${f(y)}V${f(y-h*.6)}A${f(w/2)} ${f(h*.5)} 0 0 1 ${f(x+w/2)} ${f(y-h*.6)}V${f(y)}Z" fill="#2a1c10" opacity=".75"/>`
};
const cami=(n,r,kc)=>{let s='',w=r*2.5;
 s+=P.govde(0,0,w,r*.9)+P.kubbe(-r*1.15,-r*.9,r*.55,kc)+P.kubbe(r*1.15,-r*.9,r*.55,kc)+P.govde(0,-r*.9,r*1.5,r*.5)+P.kubbe(0,-r*1.4,r*.85,kc);
 for(let i=0;i<n;i++){const sd=i%2?1:-1,row=Math.floor(i/2);s+=P.minare(sd*(w/2+.3+row*.95),0,r*(3.5-row*.55),kc);}
 return s;};
const sefKubbe=(r,c)=>P.govde(0,0,r*2.6,r*1.1,'#e8dcc0')+P.ceph(0,0,r*.8,r*1.0)+P.govde(0,-r*1.1,r*1.3,r*.6,c)+P.kubbe(0,-r*1.7,r*.95,c)+P.minare(-r*1.55,0,r*3.1,c)+P.minare(r*1.55,0,r*3.1,c);
const sogLn=(x,y,r)=>P.govde(x,y,r*2.3,r*1.1)+P.sogan(x,y-r*1.1,r*.8,'#d8a838');
const LM={
 istanbul:()=>cami(4,2.3,'#7d8a94'),
 edirne:()=>cami(4,1.9,'#7d8a94'),
 kahire:()=>P.piramit(-4.2,0,4.2,3.4)+P.piramit(-1.6,0,3.2,2.6)+`<g transform="translate(2.7 0)">${cami(1,1.2,'#7d8a94')}</g>`,
 kudus:()=>P.govde(0,0,4.2,1.2,'#e8dcc0')+P.govde(0,-1.2,2.4,.9,'#4a86b0')+P.kubbe(0,-2.1,1.5,'#d8a838')+P.minare(3,0,3.2),
 tebriz:()=>sefKubbe(1.45,'#2aa6b0'),kazvin:()=>sefKubbe(1.45,'#3a9ec0'),isfahan:()=>sefKubbe(1.9,'#2aa6b0'),
 venedik:()=>`<path d="M-5.5 .5q.9-.5 1.8 0t1.8 0t1.8 0t1.8 0t1.8 0t1.8 0" stroke="#cfe6ee" stroke-width=".22" fill="none" opacity=".7"/>`+P.govde(-3.4,0,1.2,5.6,'#c8734a')+P.sivri(-3.4,-5.6,1.5,1.8,'#4f8a6a')+`<circle cx="-3.4" cy="-7.6" r=".22" fill="#e8c25a"/>`+P.govde(.6,0,5.2,1.5)+P.kubbe(-.6,-1.5,.95,'#cfd8d8')+P.kubbe(.8,-1.5,.95,'#cfd8d8')+P.kubbe(2.2,-1.5,.8,'#cfd8d8'),
 viyana:()=>P.govde(.6,0,6.2,1.7)+P.sivri(.6,-1.7,6.4,1.6,'#c8a040')+P.govde(-2.1,0,1.5,4.2)+P.sivri(-2.1,-4.2,1.5,5.3,'#8a8f98')+P.govde(3,0,1.3,3)+P.sogan(3,-3,.75,'#4f7a6a'),
 prag:()=>P.sur(0,0,6.4,1.1)+P.govde(.2,-1.1,2.6,2.6)+P.sivri(.2,-3.7,2.6,1.6,'#4f7a6a')+P.sivri(-1.6,-1.1,.9,4.6,'#4f7a6a')+P.sivri(2,-1.1,.9,4.2,'#4f7a6a')+P.kule(-3,-1.1,1.1,1.8,'#4f7a6a',1.4),
 nurnberg:()=>P.sur(0,0,6,1)+P.kule(-2,-1,1.7,2.4,'#b5543a',2)+P.kule(1.9,-1,1.4,3.2,'#b5543a',1.8),
 paris:()=>P.govde(0,0,5.4,2.4)+P.govde(-1.9,-2.4,1.5,1.7)+P.govde(1.9,-2.4,1.5,1.7)+P.sivri(0,-2.4,1,3.8,'#59647a')+`<path d="M-1.9 -4.1h1.5M1.9 -4.1h1.5" stroke="${KOY}" stroke-width=".1"/>`,
 lyon:()=>P.govde(0,0,5,1.6)+P.kule(-1.6,-1.6,1.5,3,'#59647a',2)+P.kubbe(1.5,-1.6,1,'#59647a'),
 marsilya:()=>P.govde(0,0,4.6,1.5)+P.govde(1.2,-1.5,1.5,3)+P.sivri(1.2,-4.5,1.5,1.6,'#c8a040')+P.kubbe(-1.2,-1.5,.9,'#cfd8d8'),
 roma:()=>P.govde(0,0,6,1.1)+Array.from({length:6},(_,i)=>`<rect x="${f(-2.6+i)}" y="-1.1" width=".35" height="1.1" fill="#fff" opacity=".5"/>`).join('')+P.govde(0,-1.1,3,1.2)+P.kubbe(0,-2.3,2.4,'#9aa8b4'),
 floransa:()=>P.govde(.4,0,4.6,1.6)+P.govde(.4,-1.6,2.6,.9)+P.kubbe(.4,-2.5,1.9,'#c8562e')+`<path d="M.4 -2.5V-4.4M-.9 -2.5L-.3 -4M1.7 -2.5L1.1 -4" stroke="#fff" stroke-width=".13" opacity=".8"/>`+P.govde(-3,0,1.1,5.2,'#e8d8c0')+P.sivri(-3,-5.2,1.2,.9,'#c8562e'),
 napoli:()=>P.sur(0,0,6,1.1)+P.yuvarlak(-2.2,-1.1,1,1.8,'#8a6a50')+P.yuvarlak(2.2,-1.1,1,1.8,'#8a6a50')+P.yuvarlak(0,-1.1,.85,1.2,'#8a6a50'),
 cenova:()=>P.sur(2,0,3.6,1)+P.govde(-1.6,0,1.5,5.4,'#d8ccae')+P.govde(-1.6,-5.4,2.2,.6)+`<circle cx="-1.6" cy="-6.3" r=".5" fill="#ffb040" opacity=".85"/>`,
 kandiye:()=>P.sur(0,0,6,1.4)+P.yuvarlak(-2.4,-1.4,1.2,2,'#b5543a')+`<path d="M-2.4 -4.6V-6.2" stroke="${KOY}" stroke-width=".12"/><path d="M-2.4 -6.2l1.8.4l-1.8.5z" fill="#c0392b"/>`,
 zara:()=>P.sur(0,0,5,1.3)+P.kule(2,-1.3,1.3,2.2,'#b5543a',1.5)+P.kubbe(-1.4,-1.3,.9,'#cfd8d8'),
 krakow:()=>P.sur(0,0,6,1.2)+P.govde(-1.6,-1.2,2.4,2.4,'#e8d8b8')+P.sivri(-1.6,-3.6,2.4,1.5,'#6a8a74')+P.govde(2,-1.2,1.2,2.8)+P.sogan(2,-4,.8,'#d8a838'),
 varsova:()=>P.govde(0,0,5,1.8)+P.govde(-1.6,-1.8,1.3,1.9)+P.kubbe(-1.6,-3.7,.7,'#6a8a74')+P.govde(1.6,-1.8,1.3,1.9)+P.kubbe(1.6,-3.7,.7,'#6a8a74'),
 lviv:()=>P.govde(0,0,4.2,1.7)+P.govde(1.2,-1.7,1.4,3)+P.sogan(1.2,-4.7,.8,'#6a8a74')+P.kubbe(-1.2,-1.7,.9,'#6a8a74'),
 moskova:()=>P.sur(-.2,0,7.6,1.2,'#b5543a')+P.govde(2.9,-1.2,1.1,2.8,'#c8654a')+P.sivri(2.9,-4,1.5,2.1,'#2f8a5a')+`<path d="M2.9 -6.1v-.7" stroke="#d8483a" stroke-width=".18"/>`+P.govde(-1.5,-1.2,2.6,2.4,'#efdfc4')+P.sivri(-1.5,-3.6,1.6,2.4,'#2f8a5a')+P.sogan(-3.1,-1.2,.7,'#c0392b')+P.sogan(.1,-1.2,.7,'#2a5aa8')+P.sogan(-1.5,-3.6,.5,'#d8a838')+P.sogan(-1.5,-1.2,.65,'#e8a838'),
 novgorod:()=>P.sur(0,0,6,1.3,'#f2ede0')+P.govde(0,-1.3,3.4,2,'#f2ede0')+P.sogan(-1.1,-3.3,.7,'#3f7aa0')+P.sogan(1.1,-3.3,.7,'#3f7aa0')+P.sogan(0,-3.3,.85,'#d8a838'),
 smolensk:()=>P.sur(0,0,6.4,1.3,'#e8dcc0')+P.kule(-2.4,-1.3,1.3,2,'#6a4a32',1.4)+P.kule(2.4,-1.3,1.3,2,'#6a4a32',1.4)+P.sogan(0,-1.3,.8,'#3f7aa0'),
 bahcesaray:()=>P.govde(0,0,5.6,1.4,'#efe3c4')+P.govde(0,-1.4,5.9,.4,'#3b8a7a')+P.kubbe(0,-1.8,.9,'#3b8a7a')+P.minare(-3.1,0,3.6,'#3b8a7a')+P.minare(3.1,0,3.6,'#3b8a7a'),
 orkapi:()=>P.sur(0,0,6,1.2,'#e4d6b4')+P.kule(-2.2,-1.2,1.4,2,'#8a4a32',1.6)+P.kule(2.2,-1.2,1.4,2,'#8a4a32',1.6)+P.ceph(0,0,1.4,1.2),
 belgrad:()=>P.sur(0,0,6.2,1.3)+P.yuvarlak(-2.2,-1.3,1.2,2.2,'#8a6a50')+P.minare(2.2,-1.3,2.4),
 budin:()=>P.sur(0,0,5.6,1.3)+P.kule(-2,-1.3,1.3,2.4,'#7d8a94',1.6)+`<g transform="translate(1.9 0)">${cami(1,1.1,'#7d8a94')}</g>`,
 ankara:()=>P.sur(0,0,5.4,1.8,'#e0cfa4')+P.yuvarlak(-1.8,-1.8,1,1.4,'#7d6a50')+P.yuvarlak(1.8,-1.8,1,1.4,'#7d6a50')+P.minare(0,-1.8,2.4)
};
const GEN={
 osm:b=>cami(b>=2?2:1,.9+.3*b,'#7d8a94'),
 ven:b=>LM.venedik(),
 alm:b=>P.govde(0,0,4.4,1.6)+P.sivri(0,-1.6,4.6,1.4,'#4f7a6a')+P.govde(-1.2,0,1.3,3.4)+P.sivri(-1.2,-3.4,1.3,3.2,'#8a8f98'),
 fra:b=>LM.lyon(),ita:b=>LM.floransa(),leh:b=>LM.varsova(),mos:b=>LM.novgorod(),kir:b=>LM.bahcesaray(),saf:b=>sefKubbe(1.3,'#2aa6b0')
};
const anitCiz=k=>{const E=CITY_EK[k],b=E.b,g=(LM[k]||GEN[E.kul]||GEN.osm);let ic;try{ic=g(b);}catch(e){ic='';}
 const sc=.58+.13*b;return `<g class="anit" pointer-events="none" transform="translate(${f(CITIES[k].x)} ${f(CITIES[k].y+.9)}) scale(${f(sc)})"><ellipse cx=".5" cy=".25" rx="4.6" ry=".8" fill="#1a0e04" opacity=".3"/>${ic}</g>`;};
window.anitCiz=anitCiz;
/* şehir simgesine anıtı ekle (yalnız yakınlaşınca) */
const _kb=kusBakisi;
kusBakisi=function(k,lv){let s=_kb(k,lv);try{if(lv>=2&&CITY_EK[k])s=s.slice(0,s.lastIndexOf('</g>'))+anitCiz(k)+'</g>';}catch(e){}return s;};

/* ---------- atmosfer ---------- */
const ATMO=[{ad:'Gün Batımı',ik:'🌅',renk:'#d97706',op:.14,bulut:.34,gece:0},{ad:'Altın Gün',ik:'☀️',renk:'#fff4cf',op:.05,bulut:.4,gece:0},{ad:'Mehtap',ik:'🌙',renk:'#0a1a3a',op:.36,bulut:.2,gece:1}];
window.SIN_ATMO=ATMO;
const atmoNo=()=>{if(UI.atmo==null){let v=0;try{const t=localStorage.getItem('tgAtmo');if(t!=null)v=+t||0;}catch(e){}UI.atmo=(v%3+3)%3;}return UI.atmo;};
function atmoUygula(){const A=ATMO[atmoNo()],T=document.getElementById('sinTint');if(T){T.setAttribute('fill',A.renk);T.setAttribute('opacity',A.op);}
 const C=document.getElementById('sinCl');if(C)C.setAttribute('opacity',A.bulut);const N=document.getElementById('sinNight');if(N)N.setAttribute('display',A.gece?'inline':'none');
 const B=document.getElementById('atmoBtn');if(B){B.textContent=A.ik;const w=B.parentNode,o=w.querySelector('.atip');if(o)o.remove();const t=document.createElement('span');t.className='atip';t.textContent=A.ad;w.appendChild(t);setTimeout(()=>{try{t.remove();}catch(e){}},1600);}}

/* ---------- canlı katman: bulutlar, kartallar, altın tozu, liman dalgaları ---------- */
function sinKatman(){const A=ATMO[atmoNo()],az=(window.CFG&&CFG.fx==='d');let s='<defs><radialGradient id="sinBlt"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><g id="sinKat" pointer-events="none">';
 const nb=az?3:7;s+=`<g id="sinCl" opacity="${A.bulut}">`;
 for(let i=0;i<nb;i++){const y=22+((i*53)%140),rx=15+(i%4)*5,ry=4.6+(i%3)*1.6,d=110+i*17,bg=-((i*37)%d);
  s+=`<g><animateTransform attributeName="transform" type="translate" from="-45 0" to="375 0" dur="${d}s" begin="${bg}s" repeatCount="indefinite"/><g transform="translate(0 ${y})"><ellipse cx="5" cy="4" rx="${rx}" ry="${ry}" fill="#1a0e04" opacity=".16"/><ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#sinBlt)"/><ellipse cx="${f(rx*.45)}" cy="${f(-ry*.35)}" rx="${f(rx*.6)}" ry="${f(ry*.8)}" fill="url(#sinBlt)"/><ellipse cx="${f(-rx*.5)}" cy="${f(ry*.15)}" rx="${f(rx*.55)}" ry="${f(ry*.7)}" fill="url(#sinBlt)"/></g></g>`;}
 s+='</g>';
 if(!az){const ka=[['istanbul',15,8,41],['viyana',13,7,47],['halep',14,8,53]];
  ka.forEach(([k,rx,ry,d],i)=>{const C=CITIES[k];if(!C)return;
   s+=`<g opacity=".78"><animateMotion dur="${d}s" begin="-${i*13}s" repeatCount="indefinite" path="M${f(C.x-rx)} ${f(C.y-4)}a${rx} ${ry} 0 1 1 ${rx*2} 0a${rx} ${ry} 0 1 1 ${-rx*2} 0"/><g transform="scale(.9)"><path d="M-1.7 0Q-.9 -1 0 0Q.9 -1 1.7 0Q.9 -.35 0 .1Q-.9 -.35 -1.7 0Z" fill="#2a1c10"><animate attributeName="d" dur=".9s" repeatCount="indefinite" values="M-1.7 0Q-.9 -1 0 0Q.9 -1 1.7 0Q.9 -.35 0 .1Q-.9 -.35 -1.7 0Z;M-1.7 .6Q-.9 -.1 0 0Q.9 -.1 1.7 .6Q.9 .3 0 .1Q-.9 .3 -1.7 .6Z;M-1.7 0Q-.9 -1 0 0Q.9 -1 1.7 0Q.9 -.35 0 .1Q-.9 -.35 -1.7 0Z"/></path></g></g>`;});
  s+='<g fill="#ffe9a8">';for(let i=0;i<14;i++){const x=((i*97)%300)+8,y=((i*61)%160)+14,d=26+(i%5)*9;
   s+=`<circle r="${f(.22+(i%3)*.12)}" cx="${x}" cy="${y}"><animateTransform attributeName="transform" type="translate" values="0 0;${18+(i%4)*6} ${(i%2?-6:5)};0 0" dur="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".15;.8;.15" dur="${4+i%3}s" repeatCount="indefinite"/></circle>`;}s+='</g>';
  s+='<g fill="none" stroke="#e8f6fc" stroke-width=".22">';['istanbul','izmir','kefe','kahire','venedik','kandiye','napoli','trabzon'].forEach((k,i)=>{const C=CITIES[k];if(!C)return;
   s+=`<circle cx="${f(C.x)}" cy="${f(C.y)}" r="3"><animate attributeName="r" values="3;7.5" dur="${3.4+i%3}s" begin="-${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".4;0" dur="${3.4+i%3}s" begin="-${i}s" repeatCount="indefinite"/></circle>`;});s+='</g>';}
 /* gece: şehir ışıkları */
 s+=`<g id="sinNight" display="${A.gece?'inline':'none'}">`;
 Object.keys(CITIES).forEach((k,i)=>{const E=CITY_EK[k];if(!E||E.b<2)return;const C=CITIES[k];
  s+=`<circle cx="${f(C.x)}" cy="${f(C.y)}" r="${2.6+E.b}" fill="url(#dz_ates)" opacity=".5"><animate attributeName="opacity" values=".35;.65;.4;.6;.35" dur="${2.6+(i%4)*.5}s" repeatCount="indefinite"/></circle>`;});
 s+='</g>';
 s+=`<rect id="sinTint" width="${HAR_W}" height="${HAR_H}" fill="${A.renk}" opacity="${A.op}"/></g>`;
 return s;}

/* ---------- haritaya sarılan arayüz ---------- */
const _dh=dunyaHTML;
dunyaHTML=function(){let h=_dh.apply(this,arguments);if(h.indexOf('<!--S1-->')<0)return h;
 const a=S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu?S.aktif:null;const A=ATMO[atmoNo()];
 h=h.replace('<!--S1-->',()=>sinKatman()+'<!--S1-->');
 h=h.replace('<div class="harkap ',()=>'<div class="harsar"><div class="harkap ');
 let pill='';if(a){const hd=a.yer&&YER[a.yer]?YER[a.yer].ad:CITIES[a.to].ad;pill=`<div class="harpill"><span id="slab">🧭 ${hd} · <b>${a.gecen}/${a.gun} gün</b></span><button class="mini" data-a="hizlan">${UI.hiz>1?'⏵':'⏩'}</button></div>`;}
 const hud=`<div class="harhud"><button id="atmoBtn" data-a="atmoDon" title="Atmosfer ve ışık">${A.ik}</button><button data-a="harOrta" title="Atlıya odaklan">🧭</button></div>${pill}`;
 h=h.replace('</svg></div><div class="seg harzoom">',()=>'</svg></div>'+hud+'</div><div class="seg harzoom">');
 h=h.replace(/(<g id="birlik"[^>]*>)/,(m)=>m+'<circle class="bhale" r="3" fill="#f2c75c" opacity=".28"><animate attributeName="r" values="2.6;4.6;2.6" dur="1.7s" repeatCount="indefinite"/><animate attributeName="opacity" values=".35;.08;.35" dur="1.7s" repeatCount="indefinite"/></circle>');
 return h;};
/* yolculukta yürüme barı yok: ilerleme haritadaki hapta */
const _sh=sureHTML;
sureHTML=function(){const a=S&&S.aktif;if(a&&a.tur==='yol'&&S.mod==='dunya'&&UI.sekme==='harita')return '';return _sh.apply(this,arguments);};

/* ---------- stiller ---------- */
if(document.head){const st=document.createElement('style');st.textContent=`.harsar{position:relative}
.harhud{position:absolute;top:8px;right:8px;display:flex;flex-direction:column;gap:6px;z-index:5}
.harhud button{background:rgba(14,10,6,.82);border:1px solid rgba(229,193,113,.55);color:#f3dfa6;border-radius:12px;min-width:38px;height:38px;padding:0 8px;font-size:16px;display:flex;align-items:center;justify-content:center;gap:5px;box-shadow:0 2px 8px rgba(0,0,0,.5)}
.harhud{align-items:flex-end}.atip{background:rgba(14,10,6,.9);border:1px solid #e5c171;color:#fbe9b2;border-radius:8px;padding:2px 8px;font-size:11px;font-weight:700;animation:atipk 1.6s forwards}@keyframes atipk{0%,70%{opacity:1}100%{opacity:0}}
.harhud button:active{transform:scale(.94)}
.harpill{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:8px;background:rgba(14,10,6,.9);border:1px solid #e5c171;color:#fbe9b2;border-radius:999px;padding:5px 8px 5px 14px;font-size:13px;white-space:nowrap;box-shadow:0 3px 14px rgba(0,0,0,.6)}
.harpill .mini{border-radius:999px;padding:3px 10px}
.harpill b{color:#fff4c8}`;document.head.appendChild(st);}

/* ---------- tıklamalar ---------- */
if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="atmoDon"],[data-a="harOrta"]');if(!b)return;
 ev.stopImmediatePropagation();ev.preventDefault();
 if(b.dataset.a==='atmoDon'){UI.atmo=(atmoNo()+1)%3;try{localStorage.setItem('tgAtmo',UI.atmo);}catch(e){}atmoUygula();return;}
 if((UI.harZoom||1)<2){UI.harZoom=2;render();}harKaydir();},true);
})();
