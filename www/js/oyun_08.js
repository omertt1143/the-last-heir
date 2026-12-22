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
.harhud button{background:rgba(14,10,6,.82);border:1px solid rgba(229,193,113,.55);color:#f3dfa6;border-radius:12px;min-width:38px;height:38px;padding:0 8px;font-size:17px;display:flex;align-items:center;justify-content:center;gap:5px;box-shadow:0 2px 8px rgba(0,0,0,.5)}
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

/* ================= ADIM 83: DONUP KALAN YER OLAYI DÜZELTMESİ ================= */
(function(){
if(window.__fx83)return;window.__fx83=1;
const _b=bitir;bitir=function(){if(S)S.yerOlay=null;return _b.apply(this,arguments);};
const _r=render;render=function(){if(S&&S.yerOlay&&!S.aktif)S.yerOlay=null;return _r.apply(this,arguments);};
})();

/* ================= ADIM 85: BANKA, ARKA SOKAKLAR, ÇETELER, TEFECİ, YERLİ EVLİLİKLER ================= */
(function(){
if(window.__a85)return;window.__a85=1;
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};y.kacak=y.kacak||{};y.cete=y.cete||{};y.lider=y.lider||{};y.sok=y.sok||0;y.kart=y.kart||0;y.atolye=y.atolye||{};y.urun=y.urun||{};y.kbs=y.kbs||{};return y;};
const BK=()=>{const b=S.banka=S.banka||{};b.mev=b.mev||{};b.bank=b.bank||{};b.top=b.top||0;return b;}; window.BK=BK;
const gun=()=>S.gun||0;
const bn=c=>CITY_EK[c].b;
/* ---------------- BANKA ---------------- */
/* 161: 100 yıllık simülasyonda mevduat bileşik faizle yüz milyonlara çıkıyordu; oran düşürüldü ve faiz bir tavana kadar işler */
const mevOran=c=>0.06+Math.min(0.04,(S.beceri.ticaret||0)/12000)+(BK().bank[c]?0.03:0);
const mevTavan=c=>40000*bn(c);
const bankaBedel=c=>3500*bn(c);
function bankaGun(){const B=BK();
 Object.keys(B.mev).forEach(c=>{const m=B.mev[c];if(!m||!(m.t>0)){delete B.mev[c];return;}
  if(sahipOf(c)!==m.sahip){const k=Math.round(m.t);delete B.mev[c];const t=`🏦 ${CITIES[c].ad} el değiştirdi; bankadaki ${fmt(k)} akçen yağmalandı!`;gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});toast(t);return;}
  if(gun()%7===0){const tv=mevTavan(c);const f=Math.round((Math.min(m.t,tv)*mevOran(c)+Math.max(0,m.t-tv)*0.01)/52);m.t+=f;m.faiz=(m.faiz||0)+f;}
  if(!B.bank[c]&&Math.random()<0.02/365*1){const k=Math.round(m.t*0.5);m.t-=k;const t=`🏦 ${CITIES[c].ad}'daki sarraf iflas etti; mevduatının yarısı (${fmt(k)} akçe) battı.`;gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});toast(t);}});
 Object.keys(B.bank).forEach(c=>{const k=B.bank[c];if(sahipOf(c)==='osm'&&false)return;
  if(k.sahip!==sahipOf(c)){delete B.bank[c];const t=`🏦 ${CITIES[c].ad} el değiştirdi; bankan elinden alındı.`;gunlukYaz(t);toast(t);return;}
  if(gun()%7!==0)return;
  const kar=Math.round(k.halk*0.0065*(1+(S.beceri.ticaret||0)/800));S.para+=kar;B.top+=kar;
  if(Math.random()<(k.muhafiz?0.008:0.02)){const z=Math.round(k.halk*0.2);k.halk-=z;S.para=Math.max(0,S.para-400*bn(c));const t=`🏦 ${CITIES[c].ad} bankana hücum! Halk paralarını çekti (halk mevduatı −${fmt(z)}), kasadan ${400*bn(c)} akçe gitti.`;gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});toast(t);}
  else{const tv=(k.h0||k.halk)*(2+(k.sv||0)*0.5);if(!k.h0)k.h0=k.halk;if(k.halk<tv)k.halk=Math.round(Math.min(tv,k.halk*1.003));}});}
function bankaHTML(){const c=S.sehir,B=BK(),m=B.mev[c],bank=B.bank[c],mes=!!S.aktif;
 let h=`<div class="tx"><p>Sarrafın sandıkları, mühürlü defterler ve kapıda iki muhafız. Burada akçeni emanete bırakır, vakti gelince faizi ile geri alırsın. <b>Ama dikkat:</b> şehir el değiştirirse ya da sarraf batarsa paran yanabilir.</p></div>`;
 h+=`<div class="sec"><h4>💰 Mevduat · ${CITIES[c].ad}</h4><p class="note">Yıllık faiz %${(mevOran(c)*100).toFixed(1)}${bank?' (kendi bankan: +%3)':''}, her hafta bakiyene işler; ${fmt(mevTavan(c))} akçeden fazlasına sarraf yalnız %1 verir. ${m?`Bakiyen: <b>${fmt(m.t)} akçe</b> (şimdiye dek faiz +${fmt(m.faiz||0)}).`:'Henüz bu şehirde hesabın yok.'}</p><div class="chips">${[500,2000,5000].map(n=>`<button class="chip" data-a="krl" data-t="y85" data-k="mevYatir" data-n="${n}" ${S.para>=n&&!mes?'':'disabled'}>📥 ${fmt(n)} akçe yatır</button>`).join('')}<button class="chip" data-a="krl" data-t="y85" data-k="mevYatirHepsi" ${S.para>=100&&!mes?'':'disabled'}>📥 Elindeki paranın yarısını yatır</button>${m?`<button class="chip" data-a="krl" data-t="y85" data-k="mevCek" ${mes?'disabled':''}>📤 Hepsini çek (${fmt(m.t)} akçe)</button>`:''}</div></div>`;
 const L=Object.keys(B.mev).filter(x=>x!==c&&B.mev[x].t>0);if(L.length)h+=`<p class="note">Başka şehirlerdeki hesapların: ${L.map(x=>`${CITIES[x].ad} ${fmt(B.mev[x].t)}`).join(' · ')}. Çekmek için o şehre gitmelisin.</p>`;
 const f=bankaBedel(c);
 if(bank)h+=`<div class="sec"><h4>🏦 Senin bankan</h4><p class="note">Halk mevduatı ${fmt(bank.halk)} akçe. Haftalık kâr ≈ ${fmt(bank.halk*0.0065*(1+(S.beceri.ticaret||0)/800))} akçe (şimdiye dek ${fmt(B.top)}). Hücum olursa halk paralarını çeker; muhafız tutarsan risk azalır.</p><div class="chips">${bank.muhafiz?'<span class="tag">🛡 Muhafızlı</span>':`<button class="chip" data-a="krl" data-t="y85" data-k="bankaMuh" ${S.para>=800*bn(c)&&!mes?'':'disabled'}>🛡 Muhafız tut · ${fmt(800*bn(c))} akçe<small>Hücum riski yarıdan aza iner.</small></button>`}<button class="chip" data-a="krl" data-t="y85" data-k="bankaBuyut" ${S.para>=Math.round(4000*bn(c)*Math.pow(1.4,bank.sv||0))&&(bank.sv||0)<10&&!mes?'':'disabled'}>➕ Şubeyi büyüt (sv ${bank.sv||0}/10) · ${fmt(Math.round(4000*bn(c)*Math.pow(1.4,bank.sv||0)))} akçe<small>Halk mevduatı +%25 (ilk değerin). Her seviye %40 pahalanır.</small></button></div></div>`;
 else h+=`<div class="sec"><h4>🏦 Banka aç</h4><p class="note">${nam()>=2?'':'Nam gerekir: '+NAM[2].ad+'. '}Bu şehirde kendi bankanı açarsan halk sana para yatırır; haftalık kâr elde edersin, kendi mevduatına da +%3 faiz verirsin. Şehir elinden giderse banka da gider.</p><button class="chip" data-a="krl" data-t="y85" data-k="bankaAc" ${S.para>=f&&nam()>=2&&!mes&&!['oyuncu'].includes(sahipOf(c)+'x')?'':'disabled'}>🏦 Banka aç · ${fmt(f)} akçe</button></div>`;
 return h;}
/* ---------------- ATÖLYE VE KARA BORSA ---------------- */
const RECETE={fisek:{ad:'Kaçak fişek',ik:'🎆',gir:{barut:2},para:30,gun:3,adet:3,b:75,bias:'barut'},raki:{ad:'Mühürsüz rakı',ik:'🥃',gir:{sarap:2},para:20,gun:2,adet:3,b:55,bias:'sarap'},surup:{ad:'Afyon şurubu',ik:'🧴',gir:{afyon:2,sarap:1},para:40,gun:4,adet:3,b:105,bias:'afyon'},risale:{ad:'Şifreli risale',ik:'📜',gir:{kitap:2,sahte:1},para:50,gun:5,adet:2,b:180,bias:'kitap'},sikke:{ad:'Sahte sikke kesesi',ik:'🪙',gir:{sahte:3,mucevher:1},para:80,gun:5,adet:2,b:280,bias:'sahte'},kulce:{ad:'Gümüş külçe',ik:'🧈',gir:{gumus:2},para:25,gun:2,adet:2,b:150,bias:'gumus'},taki:{ad:'Yeniden dövülmüş takı',ik:'💍',gir:{mucevher:2},para:60,gun:4,adet:2,b:260,bias:'mucevher'},kaftan:{ad:'Boyanmış ipek kaftan',ik:'👘',gir:{kumas:2},para:35,gun:3,adet:2,b:120,bias:'kumas'}};
const URUN_CAP=40;
const urunSay=()=>Object.values(YR().urun).reduce((a,b)=>a+(b||0),0);
const atBedel=c=>700*bn(c);
function kbfiyat(c,r){const y=YR(),R=RECETE[r],h=hsh(c+r+Math.floor(gun()/7))%100,k=SEHIR_KULTUR(c),bias=(KBIAS[k]&&KBIAS[k][R.bias])||1;const doy=Math.min(8,Math.floor(y.kbs[c+'|'+r]||0));return Math.max(10,Math.round(R.b*(0.75+h/200)*bias*(1-0.04*doy)));}
function atolyeHTML(){const c=S.sehir,y=YR(),mes=!!S.aktif,A=y.atolye[c];
 let h=`<div class="sec"><h4>🧪 Gizli atölye · ${CITIES[c].ad}</h4><p class="note">Kaçak mallar burada <b>işlenir</b>: barut fişeğe, şarap rakıya, sahte kalıp sahte sikkeye dönüşür. İşlenmiş ürün ham maldan daha çok eder ve <b>🕶 Kara borsa</b>da satılır. Ham maddeyi <b>📦 Kaçak mal</b> sekmesinden al ya da <b>🔓 ev soygunundan</b> getir: çalıntı gümüş külçeye, mücevher takıya, ipek kaftana döner.</p>`;
 if(!A){h+=`<p class="note">Bu şehirde atölyen yok. Bir mahzen kiralayıp tezgâh kurmak ${fmt(atBedel(c))} akçe, ${y.saygi>=10?'saygın yeterli.':'<b>saygı 10</b> gerekir.'}</p><div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="atKur" ${S.para>=atBedel(c)&&y.saygi>=10&&!mes?'':'disabled'}>🔨 Atölye kur · ${fmt(atBedel(c))} akçe<small>Mahzende tek seferde bir parti işlenir.</small></button></div></div>`;return h;}
 if(A.is){const R=RECETE[A.is.r],kal=Math.max(0,A.is.bit-gun()),top=A.is.top||R.gun,pc=Math.round(100*(top-kal)/top);h+=`<div class="uretim"><b>${R.ik} ${R.ad} işleniyor</b><div class="bar"><i style="width:${pc}%"></i></div><small>${kal?`${kal} gün kaldı`:'bugün hazır'} · ${A.is.adet} adet</small></div>`;}
 h+=`<p class="muted">Ürün deposu: ${urunSay()}/${URUN_CAP}</p>`;
 h+=Object.keys(RECETE).map(r=>{const R=RECETE[r],ok=Object.keys(R.gir).every(g=>(y.kacak[g]||0)>=R.gir[g]);const gir=Object.keys(R.gir).map(g=>`${R.gir[g]}× ${KACAK[g].ik} ${KACAK[g].ad}${(y.kacak[g]||0)>=R.gir[g]?'':' <span style="color:#d8483a">(yok)</span>'}`).join(' + ');
  return `<div class="kmal"><span class="kik">${R.ik}</span><span class="kad"><b>${R.ad}</b><small>${gir} + ${R.para} akçe</small></span><span class="kfi"><b>${R.adet}</b><small>adet · ${R.gun} gün</small></span><span class="kbt"><button class="chip" data-a="krl" data-t="y85" data-k="uret" data-g="${r}" ${ok&&S.para>=R.para&&!A.is&&urunSay()+R.adet<=URUN_CAP&&!mes?'':'disabled'}>⚙ İşle</button></span></div>`;}).join('');
 h+=`</div><div class="sec"><h4>🎁 Rüşvet</h4><p class="note">Ham kaçak malı subaşıya ve gümrük memuruna sunarsan aranman düşer (−8).</p><div class="chips">${Object.keys(KACAK).filter(g=>(y.kacak[g]||0)>0).map(g=>`<button class="chip" data-a="krl" data-t="y85" data-k="rusvet" data-g="${g}" ${mes?'disabled':''}>${KACAK[g].ik} ${KACAK[g].ad} ver<small>sende ${y.kacak[g]}</small></button>`).join('')||'<span class="muted">Elinde ham kaçak mal yok.</span>'}</div></div>`;
 return h;}
function kborsHTML(){const c=S.sehir,y=YR(),mes=!!S.aktif,ur=Object.keys(RECETE).filter(r=>(y.urun[r]||0)>0);
 let h=`<div class="sec"><h4>🕶 Kara borsa · ${CITIES[c].ad}</h4><p class="note">Atölyede işlediğin ürünler yalnız burada satılır; çalıntı mal ham hâliyle alınmaz. Aynı malı çok satarsan fiyat düşer, zamanla toparlanır; şehirden şehre fiyat değişir. Her satış aranmayı artırır, yakalanırsan mal gider.${y.lider[c]?' Burası senin çeten; muhbir sana dokunmaz.':''}</p><p class="muted">Depo: ${urunSay()}/${URUN_CAP}</p>`;
 if(!ur.length)h+=`<p class="note">Deponda ürün yok. <b>🧪 Atölye</b> bölümünde bir parti işle.</p>`;
 h+=ur.map(r=>{const R=RECETE[r],n=y.urun[r],f=kbfiyat(c,r);return `<div class="kmal"><span class="kik">${R.ik}</span><span class="kad"><b>${R.ad}</b><small>depoda ${n} adet</small></span><span class="kfi"><b>${f}</b><small>akçe/adet</small></span><span class="kbt"><button class="chip" data-a="krl" data-t="y85" data-k="kbSat" data-g="${r}" data-n="1" ${mes?'disabled':''}>1 sat</button><button class="chip" data-a="krl" data-t="y85" data-k="kbSat" data-g="${r}" data-n="h" ${mes?'disabled':''}>Hepsini sat</button></span></div>`;}).join('');
 h+=`</div>`;return h;}
/* ---------------- ARKA SOKAKLAR ---------------- */
const KACAK={barut:{ad:'Kaçak barut',ik:'💣',b:60},mucevher:{ad:'Çalıntı mücevher',ik:'💎',b:150},afyon:{ad:'Afyon macunu',ik:'🟤',b:80},sarap:{ad:'Yasak şarap',ik:'🍷',b:50},kitap:{ad:'Yasak kitap',ik:'📕',b:70},sahte:{ad:'Kırpık akçe kalıbı',ik:'🪙',b:40},gumus:{ad:'Çalıntı gümüş takım',ik:'🥈',b:90,soygun:1},kumas:{ad:'Çalıntı ipek top',ik:'🧵',b:70,soygun:1}};
KACAK.mucevher.calinti=1;
const KBIAS={_:0,osm:{gumus:1.1,kumas:1.2,mucevher:1.1,sarap:1.5,kitap:1.4,barut:1.15,afyon:0.7},ven:{gumus:1.3,mucevher:1.3,kumas:0.8,barut:0.8,sarap:0.8,afyon:1.4,kitap:1.1},alm:{barut:0.85,afyon:1.5,sarap:0.7,kitap:1.3},mos:{sarap:0.8,barut:1.2,kitap:1.4},kir:{sarap:1.4,barut:1.3},saf:{sarap:1.6,kitap:1.2,barut:1.2},ita:{kitap:1.5,afyon:1.35,sarap:0.75},fra:{kitap:1.3,afyon:1.3,sarap:0.75},leh:{sarap:0.85,barut:1.25}};
function kfiyat(c,g){const h=hsh(c+g+Math.floor(gun()/14))%100,k=SEHIR_KULTUR(c),m=0.7+h/100*0.8,bias=(KBIAS[k]&&KBIAS[k][g])||1;let f=KACAK[g].b*m*bias;if(g==='barut'&&YR().bilgi.barutk)f*=0.9;return Math.max(10,Math.round(f));}
const kacakSay=()=>Object.values(YR().kacak).reduce((a,b)=>a+b,0);
const kacakCap=()=>12+(YR().bilgi.sahte?10:0)+(YR().bilgi.kilit?4:0);
const yakalanma=c=>{const y=YR();let p=0.06+y.heat/220-(y.bilgi.kilit?0.03:0)-(y.bilgi.sahte?0.03:0);if(y.lider[c])p=0.01;return clamp(p,0.01,0.6);};
const heatEkle=n=>{const y=YR();y.heat=clamp(y.heat+n,0,100);};
const BILGI={kilit:{ad:'Kilit açma ve izsürme',ik:'🗝',b:400,b2:'zanaat',not:'Kaçakçılıkta yakalanma şansın −%3; yük sınırı +4.'},cep:{ad:'Yankesicilik',ik:'👛',b:350,b2:'izsurme',not:'Yasak bilgi sekmesinde 👛 Yankesicilik işi açılır: pazar, tüccar, asker, soylu (riskli).'},sahte:{ad:'Sahte evrak ve mühür',ik:'📜',b:900,b2:'bilgi',not:'Aranma daha hızlı söner; yakalanma −%3; yük sınırı +10.'},zehir:{ad:'Zehir ve panzehir bilgisi',ik:'🧪',b:1100,b2:'bilgi',not:'Çete liderleriyle dövüşte bir vuruş az gerekir.'},kirli:{ad:'Kirli dövüş',ik:'🥊',b:700,b2:'dovus',not:'Yasak dövüşlerde bir vuruş az gerekir.'},barutk:{ad:'Barut karışımı',ik:'💥',b:1300,b2:'zanaat',not:'Kaçak barutu %10 ucuza alırsın; çete işlerinde güç +.'}};
const REIS={osm:'Külhanbeyi',ven:'Capo',alm:'Räuberhauptmann',mos:'Ataman',kir:'Reis',saf:'Lüti başı',ita:'Capo',fra:'Chef de bande',leh:'Herszt'};
function cete(c){const y=YR();if(!y.cete[c]){const h=hsh('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+bn(c)*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];}
const rutbe=()=>{const n=Object.keys(YR().lider).filter(c=>YR().lider[c]).length;return n>=7?'Yeraltı kralı':n>=4?'Yeraltı beyi':n>=2?'Çete reisi':n>=1?'Mahalle kolcusu':YR().saygi>=20?'Sokak adamı':'Serseri';};
const liderSay=()=>Object.keys(YR().lider).filter(c=>YR().lider[c]).length;
function arkaSekmeler(){const sk=UI.arkaSek||'dovus';return `<div class="seg wrap">${[['dovus','🥊 Yasak dövüş'],['mal','📦 Kaçak mal'],['bilgi','📜 Yasak bilgi'],['atolye','🧪 Atölye'],['kbors','🕶 Kara borsa'],['cete','🏴 Çete ve tefeci']].map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="krl" data-t="y85" data-k="sek" data-v="${k}">${a}</button>`).join('')}</div>`;}
function meydanEksik(c){const y=S.yeralti||{},e=[];if((y.saygi||0)<40)e.push('saygı 40 (şu an '+(y.saygi||0)+')');if((S.gun||0)<40)e.push('en az 40 gün geçmeli');if(((S.beceri&&S.beceri.dovus)||0)<60)e.push('dövüş becerisi 60 (şu an '+Math.round((S.beceri&&S.beceri.dovus)||0)+')');return e.join(', ');}
function arkaHTML(){const c=S.sehir,y=YR(),mes=!!S.aktif,sk=UI.arkaSek||'dovus';
 let h=`<div class="tx"><p>Çarşının arkasında loş bir sokak. Kapı aralarında fısıltılar, duvarda tebeşirle çizilmiş işaretler. Burada kanun yürümez; <b>itibarın</b> değil <b>saygın</b> ve <b>cebindekiler</b> konuşur.</p><p class="muted">Rütben: <b>${rutbe()}</b> · Saygı ${y.saygi} · Aranma <b style="color:${y.heat>=70?'#d8483a':y.heat>=40?'#e8a838':'#6fd18a'}">${Math.round(y.heat)}/100</b>${y.heat>=70?' — gözetleniyorsun, bir baskın yakın!':''}${kacakSay()?` · Kaçak yük ${kacakSay()}/${kacakCap()}`:''}${liderSay()?` · Hâkim olduğun çete: ${liderSay()}`:''}</p></div>${arkaSekmeler()}<div class="${UI.arkaAnim?'arkain':''}">`;UI.arkaAnim=0;
 if(sk==='dovus'){const L=kulIsim(c).h,T=[['Çırak dövüşü',50,150,10,0,0],['Usta dövüşü',200,620,14,1,15],['Kanlı çukur',800,3200,19,2,50]];
  h+=`<div class="sec"><h4>🥊 Yasak dövüşler</h4><p class="note">Kapalı bir ahırda, avuç dolusu bahisçinin önünde. Giriş ücretini yatırırsın; kazanırsan ödül senin, kaybedersen ücret gider. Aranma artar.${y.bilgi.kirli?' (Kirli dövüş bilgin var: bir vuruş az gerekir.)':''}</p><div class="chips">${T.map(([ad,f,o,hs,ek,sg],i)=>`<button class="chip" data-a="krl" data-t="y85" data-k="dovus" data-n="${i}" ${S.para>=f&&y.saygi>=sg&&!mes&&(S.can??100)>25?'':'disabled'}>${i===0?'🥉':i===1?'🥈':'🥇'} ${ad} · giriş ${f} akçe<small>Ödül ${fmt(o)} akçe${sg?` · saygı ${sg} gerekir`:''}${(S.can??100)<=25?' · canın çok düşük':''}</small></button>`).join('')}</div></div>`;}
 else if(sk==='mal'){const kar=y.lider[c];
  h+=`<div class="sec"><h4>📦 Kaçak mal pazarı</h4><p class="note">Yasak mallar burada alınır, başka bir şehirde daha pahalıya satılır. Her işlem aranmayı artırır ve yakalanırsan mal elden gider, para cezası kesilir. Yüklü yolculukta kapıda gümrük baskını da olabilir. ${kar?'Burası senin çeten; muhbir ve gümrük sana dokunmaz.':''}</p>${Object.keys(KACAK).filter(g=>!KACAK[g].soygun).map(g=>{const K=KACAK[g],f=kfiyat(c,g),var_=y.kacak[g]||0,ort=y.maliyet&&y.maliyet[g]?Math.round(y.maliyet[g]):0;
   return `<div class="kmal"><span class="kik">${K.ik}</span><span class="kad"><b>${K.ad}</b><small>${var_?`sende ${var_} adet${ort?` · ort. alış ${ort}`:''}`:'sende yok'}</small></span><span class="kfi"><b>${f}</b><small>akçe</small></span><span class="kbt"><button class="chip" data-a="krl" data-t="y85" data-k="kal" data-g="${g}" ${S.para>=f&&kacakSay()<kacakCap()&&!mes?'':'disabled'}>Al · ${f}</button><button class="chip" data-a="krl" data-t="y85" data-k="ksat" data-g="${g}" ${var_&&!mes&&!K.calinti?'':'disabled'}>${K.calinti?'Ham satılmaz':'Sat · '+Math.round(f*0.9*(y.lider[c]?1.1:1))}</button></span></div>`;}).join('')}${(()=>{const sg=Object.keys(KACAK).filter(g=>KACAK[g].soygun&&(y.kacak[g]||0)>0);return sg.length?`<p class="note">🧰 Soygun malın: ${sg.map(g=>KACAK[g].ik+' '+KACAK[g].ad+' ×'+y.kacak[g]).join(', ')}. Ham hâliyle kimse almaz; <b>🧪 Atölye</b>de işle.</p>`:'';})()}<p class="note">💡 Kaçak malların işi bitmedi: <b>🧪 Atölye</b> bölümünde işleyip ürüne çevir, ürünü <b>🕶 Kara borsa</b>da sat.</p></div>`;
  if(false)h+=`<div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="cep" ${mes?'disabled':''}>👛 Kalabalıkta cep kes<small>Başarı şansı beceriye bağlı; yakalanırsan dayak ve ceza.</small></button></div>`;}
 else if(sk==='atolye'){h+=atolyeHTML();}
 else if(sk==='kbors'){h+=kborsHTML();}
 else if(sk==='bilgi'){h+=`<div class="sec"><h4>📜 Yasak bilgi</h4><p class="note">Kanunun yasakladığı şeyleri sokaktaki ustalar öğretir. Her ders bir kez alınır; bilgin kalıcıdır ama bedeli ağırdır.</p>${Object.keys(BILGI).map(k=>{const B=BILGI[k],var_=y.bilgi[k];return `<button class="mal ${var_?'on':''}" data-a="krl" data-t="y85" data-k="ders" data-g="${k}" ${var_||S.para<B.b||mes?'disabled':''}><span class="mik">${B.ik}</span><span class="mad"><b>${B.ad}</b><small>${B.not}</small></span><span class="mfi">${var_?'<span class="tag" style="color:var(--green)">öğrendin</span>':`<b>${fmt(B.b)}</b> akçe`}</span></button>`;}).join('')}</div>`;}
 else{const C=cete(c),L=y.lider[c],tf=y.tefeci;
  h+=`<div class="sec"><h4>🏴 ${CITIES[c].ad} çetesi</h4><p class="note">${L?`Bu çetenin başındasın. ${C.n} adamın var, haftalık haraç ve tefeci geliri alırsın.`:`${REIS[SEHIR_KULTUR(c)]||'Reis'} <b>${esc(C.lider)}</b> · yaklaşık ${C.n} adam${C.tefeci?' · mahallenin tefecisi de bu çete':''}. İlişkin: ${C.il}/100.`}</p>`;
  if(L)h+=`<div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="ceteBuyut" ${S.para>=300&&!mes?'':'disabled'}>➕ Çeteyi büyüt · 300 akçe<small>+4 adam, haftalık haraç artar.</small></button><button class="chip" data-a="krl" data-t="y85" data-k="soygun" ${C.n>=8&&!mes&&gun()-(C.sg||-99)>=10&&gun()-(y.sgSon||-99)>=3?'':'disabled'}>🌙 Gece baskını<small>Çetenle zengin bir depoya dal. Getirisi yüksek, aranma +20. Şehirde on günde, genelde üç günde bir.</small></button><button class="chip" data-a="krl" data-t="y85" data-k="adamAl" ${C.n>=5&&cap()>orduSay()&&!mes?'':'disabled'}>⚔ 3 adamı ordana kat<small>Çeteden sekban olarak katılırlar.</small></button></div>`;
  else h+=`<div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="konus" ${S.para>=100&&gun()-C.son>=3&&!mes?'':'disabled'}>🗣 Reisle konuş · 100 akçe<small>İlişki +10. Üç günde bir.</small></button><button class="chip" data-a="krl" data-t="y85" data-k="adamAl" ${C.il>=20&&S.para>=120&&cap()>orduSay()&&!mes?'':'disabled'}>🧑‍🤝‍🧑 3 adam kirala · 120 akçe<small>${C.il>=20?'Çeteden sekban olarak ordana katılırlar.':'İlişki 20 gerekir.'}</small></button><button class="chip savasac" data-a="krl" data-t="y85" data-k="meydan" ${!mes&&(S.can??100)>30&&!meydanEksik(c)?'':'disabled'}>⚔ ${esc(ekle(C.lider,'ye'))} meydan oku<small>${meydanEksik(c)?'Henüz hazır değilsin: '+meydanEksik(c)+'.':'Yenersen çetenin yeni reisi sen olursun. Kolay değil; üç ağır tur.'}</small></button></div>`;
  h+=`</div><div class="sec"><h4>💸 Tefeci</h4>`;
  if(tf)h+=`<p class="note">Tefeciye borcun: <b>${fmt(tf.ana+tf.faiz)} akçe</b> (anapara ${fmt(tf.ana)}), vade ${Math.max(0,tf.vade-gun())} gün. Ödemezsen adamları kapına gelir.</p><div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="borcOde" ${S.para>=tf.ana+tf.faiz&&!mes?'':'disabled'}>💰 Borcu öde (${fmt(tf.ana+tf.faiz)})</button></div>`;
  else h+=`<p class="note">Bankanın vermediğini tefeci verir; ama faizi otuz günde %25'tir ve vadesi geldiğinde adamları kapını çalar.${C.tefeci||L?'':' Bu mahallede tefeci yok.'}</p><div class="chips">${[500,1500,4000].map(n=>`<button class="chip" data-a="krl" data-t="y85" data-k="borcAl" data-n="${n}" ${C.tefeci&&!L&&!mes?'':'disabled'}>💸 ${fmt(n)} akçe borç al</button>`).join('')}</div>`;
  h+=`</div>`;}
 return h+'</div>';}
/* ---------------- İŞLEMLER ---------------- */
function islem(d){const c=S.sehir,y=YR(),B=BK(),k=d.k;
 if(k==='sek'){UI.arkaSek=d.v;return null;}
 if(k==='mevYatir'||k==='mevYatirHepsi'){const n=k==='mevYatir'?+d.n:Math.floor(S.para/2/100)*100;if(!(n>0)||S.para<n)return null;S.para-=n;const m=B.mev[c]=B.mev[c]||{t:0,sahip:sahipOf(c),faiz:0};m.sahip=sahipOf(c);m.t+=n;return `🏦 ${fmt(n)} akçe ${CITIES[c].ad} sarrafının sandığına yattı. Defter mühürlendi.`;}
 if(k==='mevCek'){const m=B.mev[c];if(!m||!(m.t>0))return null;const t=Math.round(m.t);S.para+=t;delete B.mev[c];kazan('ticaret',4);return `📤 ${fmt(t)} akçeyi (faiz dahil) geri aldın.`;}
 if(k==='bankaAc'){const f=bankaBedel(c);if(B.bank[c]||S.para<f||nam()<2)return null;S.para-=f;B.bank[c]={sahip:sahipOf(c),halk:Math.round(1500*bn(c)),bas:gun(),muhafiz:false};itibarEkle(60);kazan('ticaret',20);return `🏦 ${ekTR(CITIES[c].ad,'de')} kendi bankanı açtın! Halk paralarını sana emanet etmeye başladı.`;}
 if(k==='bankaMuh'){const k2=B.bank[c];if(!k2||k2.muhafiz||S.para<800*bn(c))return null;S.para-=800*bn(c);k2.muhafiz=true;return '🛡 Bankanın kapısına muhafızlar dikildi.';}
 if(k==='bankaBuyut'){const k2=B.bank[c];const sv=k2?(k2.sv||0):0,mal=Math.round(4000*bn(c)*Math.pow(1.4,sv));if(!k2||sv>=10||S.para<mal)return null;if(!k2.h0)k2.h0=k2.halk;S.para-=mal;k2.sv=sv+1;k2.halk=Math.round(k2.halk+k2.h0*0.25);return '➕ Banka şubesi büyüdü (seviye '+k2.sv+'); halk mevduatı arttı.';}
 if(k==='dovus'){const T=[['Çırak',50,150,10,1,0],['Usta',200,620,14,2,30],['Kanlı çukur',800,3200,19,3,80]][+d.n];if(!T||S.para<T[1]||y.saygi<T[5]||(S.can??100)<=25)return null;S.para-=T[1];heatEkle(4);const L=kulIsim(c).h,ad=rnd(L)+' ('+T[0]+')';
  duelloBaslat({tip:'sokak',ad,hasar:T[3],sure:3.2-T[4]*0.2,ek:Math.max(0,T[4]-(y.bilgi.kirli?1:0)),odul:T[2],sg:T[5]?2+T[4]:2});return undefined;}
 if(k==='kal'){const g=d.g,K=KACAK[g],f=kfiyat(c,g);if(!K||S.para<f||kacakSay()>=kacakCap())return null;S.para-=f;y.kacak[g]=(y.kacak[g]||0)+1;y.maliyet=y.maliyet||{};const o=y.kacak[g]-1;y.maliyet[g]=((y.maliyet[g]||0)*o+f)/y.kacak[g];heatEkle(3);
  if(Math.random()<yakalanma(c)*0.6){const z=60+bn(c)*30;S.para=Math.max(0,S.para-z);y.kacak[g]--;heatEkle(12);return `🚨 Subaşının adamları alışverişi bastı! ${K.ad} elden gitti, ${z} akçe ceza kesildi.`;}
  return `${K.ik} ${K.ad} aldın (${f} akçe). Yükün: ${kacakSay()}/${kacakCap()}.`;}
 if(k==='ksat'){const g=d.g,K=KACAK[g];if(!K||!(y.kacak[g]>0))return null;const f=Math.round(kfiyat(c,g)*0.9*(y.lider[c]?1.1:1));
  if(Math.random()<yakalanma(c)){const z=80+bn(c)*40;y.kacak[g]--;S.para=Math.max(0,S.para-z);heatEkle(15);return `🚨 Alıcı muhbirmiş! ${K.ad} müsadere edildi, ${z} akçe ceza.`;}
  y.kacak[g]--;S.para+=f;heatEkle(3);y.saygi++;const ort=y.maliyet&&y.maliyet[g]?y.maliyet[g]:0;kazan('ticaret',3);return `${K.ik} ${K.ad} sattın: +${f} akçe${ort?` (kâr ${isaret(f-Math.round(ort))})`:''}.`;}
 if(k==='atKur'){if(y.atolye[c]||S.para<atBedel(c)||y.saygi<10)return null;S.para-=atBedel(c);y.atolye[c]={sahip:sahipOf(c),is:null};heatEkle(4);return `🔨 ${ekTR(CITIES[c].ad,'de')} gizli bir mahzene tezgâh kurdun. Artık ham kaçak malı işleyebilirsin.`;}
 if(k==='uret'){const A=y.atolye[c],R=RECETE[d.g];if(!A||A.is||!R||S.para<R.para||urunSay()+R.adet>URUN_CAP)return null;if(!Object.keys(R.gir).every(g=>(y.kacak[g]||0)>=R.gir[g]))return null;Object.keys(R.gir).forEach(g=>{y.kacak[g]-=R.gir[g];});S.para-=R.para;A.is={r:d.g,bit:gun()+R.gun,adet:R.adet,top:R.gun};heatEkle(2);kazan('ticaret',2);return `${R.ik} ${R.ad} partisi tezgâha sürüldü; ${R.gun} gün sonra ${R.adet} adet hazır.`;}
 if(k==='rusvet'){const g=d.g;if(!KACAK[g]||!(y.kacak[g]>0))return null;y.kacak[g]--;heatEkle(-8);return `🎁 ${KACAK[g].ad} subaşının kapısına bırakıldı; aranman düştü (${Math.round(y.heat)}/100).`;}
 if(k==='kbSat'){const r=d.g,R=RECETE[r];if(!R||!(y.urun[r]>0))return null;let n=d.n==='h'?y.urun[r]:1;n=Math.min(n,y.urun[r]);let top=0;for(let i=0;i<n;i++){top+=Math.round(kbfiyat(c,r)*(y.lider[c]?1.1:1));y.kbs[c+'|'+r]=(y.kbs[c+'|'+r]||0)+1;}
  if(!y.lider[c]&&Math.random()<yakalanma(c)*0.8){const z=70+bn(c)*30;y.urun[r]-=n;S.para=Math.max(0,S.para-z);heatEkle(16);return `🚨 Kara borsacı muhbir çıktı! ${n}× ${R.ad} müsadere edildi, ${z} akçe ceza kesildi.`;}
  y.urun[r]-=n;S.para+=top;heatEkle(2+n*0.5);y.saygi++;kazan('ticaret',3);return `${R.ik} ${n}× ${R.ad} kara borsada gitti: +${fmt(top)} akçe.`;}
 if(k==='ders'){const B2=BILGI[d.g];if(!B2||y.bilgi[d.g]||S.para<B2.b)return null;S.para-=B2.b;y.bilgi[d.g]=1;kazan(B2.b2,15);heatEkle(2);return `${B2.ik} ${B2.ad} öğrendin. Usta kapıyı kapatırken fısıldadı: "Bunu benden öğrenmedin, anladın mı? Biri sorarsa beni tanımıyorsun."`;}
 if(k==='cep'){if(!y.bilgi.cep)return null;const sh=0.35+(S.beceri.izsurme||0)/500+(S.beceri.ticaret||0)/2000;if(Math.random()<sh){const g=40+Math.floor(Math.random()*120)*bn(c);S.para+=g;heatEkle(6);y.saygi++;return `👛 Kalabalıkta bir kese tuttun: +${g} akçe.`;}
  const z=60;S.para=Math.max(0,S.para-z);S.can=Math.max(5,(S.can??100)-12);heatEkle(14);return `🚨 Elin yakalandı; dayak yedin (can −12) ve ${z} akçe ceza ödedin.`;}
 if(k==='konus'){const C=cete(c);if(S.para<100||gun()-C.son<3)return null;S.para-=100;C.son=gun();C.il=clamp(C.il+10,0,100);kazan('hitabet',4);return `🗣 ${C.lider} seni süzdü: "Sana bir yerden güvenebilirim belki." İlişki ${C.il}/100.`;}
 if(k==='adamAl'){const C=cete(c),L=y.lider[c];if(C.n<5||cap()<=orduSay())return null;if(!L){if(C.il<20||S.para<120)return null;S.para-=120;}const n=Math.min(3,cap()-orduSay());askerEkle('sekban',n);C.n-=n;return `🧑‍🤝‍🧑 ${n} çete adamı ordana katıldı (sekban).`;}
 if(k==='meydan'){const C=cete(c);if(y.lider[c]||(S.can??100)<=30||meydanEksik(c))return null;heatEkle(6);duelloBaslat({tip:'cetelider',ad:C.lider,hasar:18+bn(c)*2,sure:2.6,ek:Math.max(0,3+Math.floor(C.n/12)-(y.bilgi.zehir?1:0)),cete:c});return undefined;}
 if(k==='ceteBuyut'){const C=cete(c);if(!y.lider[c]||S.para<300)return null;S.para-=300;C.n+=4;return `➕ Çeteye dört yeni adam katıldı (${C.n}).`;}
 if(k==='soygun'){const C=cete(c);if(!y.lider[c]||C.n<8||gun()-(C.sg||-99)<10||gun()-(y.sgSon||-99)<3)return null;C.sg=gun();y.sgSon=gun();const sh=clamp(0.45+C.n/80+(y.bilgi.barutk?0.05:0)+(y.bilgi.kilit?0.05:0)-y.heat/300,0.2,0.9);heatEkle(20);
  if(Math.random()<sh){const g=Math.round((150+Math.random()*250)*bn(c)*(1+C.n/80));S.para+=g;y.saygi+=3;return `🌙 ${ekTR(CITIES[c].ad,'in')} zengin depolarından biri soyuldu: +${fmt(g)} akçe!`;}
  const z=Math.min(C.n-4,2+Math.floor(Math.random()*3));C.n=Math.max(5,C.n-z);return `🚨 Baskın ters gitti; nöbetçiler tuttu. ${z} adam yitirdin.`;}
 if(k==='borcAl'){const C=cete(c);if(y.tefeci||!C.tefeci||y.lider[c]||!(+d.n>0))return null;const n=+d.n;S.para+=n;y.tefeci={ana:n,faiz:Math.round(n*0.25),vade:gun()+30,sehir:c,gecik:0};return `💸 Tefeci ${n} akçeyi saydı: "Otuz gün sonra ${fmt(n+Math.round(n*0.25))}. Unutursan biz hatırlatırız."`;}
 if(k==='borcOde'){const t=y.tefeci;if(!t||S.para<t.ana+t.faiz)return null;S.para-=t.ana+t.faiz;y.tefeci=null;y.saygi+=2;return '💰 Tefecinin borcunu kapattın. Adamları geri çekildi.';}
 return null;}
/* ---------------- DÜELLO SONUÇLARI ---------------- */
function dSonuc(z,d){const y=YR();
 if(d.tip==='sokak'){if(z){S.para+=d.odul;y.saygi+=d.sg;heatEkle(5);kazan('dovus',14);return `🥊 ${d.ad} yere serildi! Bahisçiler seni omuzladı: +${fmt(d.odul)} akçe, saygı +${d.sg}.`;}S.can=Math.max(5,(S.can??100)-15);kazan('dovus',6);return `🥊 ${d.ad} seni yere serdi. Giriş ücreti gitti, can −15.`;}
 if(d.tip==='cetelider'){const C=cete(d.cete);if(z){y.lider[d.cete]=true;C.il=100;y.saygi+=25;heatEkle(15);itibarEkle(30);kazan('dovus',22);let ek='';if(liderSay()>=7&&!y.kart){y.kart=1;S.hikayeKart={baslik:'Yeraltı Kralı',satir:['Yedi şehrin arka sokaklarında adın fısıltıyla anılıyor.','Subaşılar sana değil, sen onlara selam bekletiyorsun.'],odul:'Haraç ve tefeci gelirin artık bir devlet hazinesi gibi.',dugme:'Devam et'};}
   return `🏴 ${d.ad} toza düştü. Adamları sana bağlılık yemini etti: artık ${ekTR(CITIES[d.cete].ad,'in')} yeraltı reisi sensin!${ek}`;}
  C.il=Math.max(0,C.il-20);S.para=Math.max(0,S.para-150);S.can=Math.max(5,(S.can??100)-20);return `⚔ ${d.ad} seni ezdi; cebin boşaltıldı (−150 akçe), can −20.`;}
 return null;}
const _db=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(d&&(d.tip==='sokak'||d.tip==='cetelider')){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=dSonuc(z,d);d.chg=fark(p);return;}return _db.apply(this,arguments);};
if(document.body&&document.head){const st=document.createElement('style');st.textContent='.kmal{display:grid;grid-template-columns:38px 1fr auto;gap:6px 10px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:10px;margin:8px 0;background:rgba(255,255,255,.025)}.kmal .kik{font-size:28px;text-align:center}.kmal .kad{min-width:0}.kmal .kad b{display:block;font-size:15px}.kmal .kad small{display:block;color:var(--muted);font-size:13px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.kmal .kfi{text-align:right;white-space:nowrap}.kmal .kfi b{display:block;font-size:17px;color:var(--accent)}.kmal .kfi small{display:block;color:var(--muted);font-size:11px}.kmal .kbt{grid-column:1/-1;display:flex;gap:8px}.kmal .kbt .chip{flex:1;min-height:40px}.uretim{border:1px solid var(--accent);border-radius:12px;padding:10px;margin:8px 0;background:rgba(212,168,75,.08)}.uretim .bar{height:8px;border-radius:6px;background:rgba(255,255,255,.1);margin:8px 0;overflow:hidden}.uretim .bar i{display:block;height:100%;background:linear-gradient(90deg,#b8863a,#e8c25a);animation:uretimPulse 1.6s ease-in-out infinite;transition:width .6s}@keyframes uretimPulse{50%{filter:brightness(1.35)}}.arkain{animation:arkaIn .28s ease-out}@keyframes arkaIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.arkain,.uretim .bar i{animation:none}}';document.head.appendChild(st);}
/* ---------------- GÜNLÜK ---------------- */
function yeraltiGun(){const y=YR();
 Object.keys(y.kbs).forEach(k=>{y.kbs[k]=Math.max(0,y.kbs[k]-0.3);if(y.kbs[k]<=0)delete y.kbs[k];});
 Object.keys(y.atolye).forEach(c=>{const A=y.atolye[c];if(!A)return;
  if(A.sahip!==sahipOf(c)){const u=A.is;delete y.atolye[c];const t=`🧪 ${CITIES[c].ad} el değiştirdi; gizli atölyen yağmalandı${u?', işlenen parti de gitti':''}.`;gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});toast(t);return;}
  if(A.is&&y.heat>=60&&Math.random()<0.01){const t=`🚨 Subaşı ${CITIES[c].ad}'daki atölyeni bastı! Tezgâhtaki parti müsadere edildi.`;A.is=null;heatEkle(-15);gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});toast(t);return;}
  if(A.is&&gun()>=A.is.bit){const R=RECETE[A.is.r];y.urun[A.is.r]=(y.urun[A.is.r]||0)+A.is.adet;const t=`${R.ik} ${CITIES[c].ad} atölyesinde ${A.is.adet} adet ${R.ad} hazır; kara borsada satabilirsin.`;A.is=null;gunlukYaz(t);S.raporlar.unshift({gun:gun(),m:t});S.raporlar=S.raporlar.slice(0,14);toast(t);}});
 y.heat=Math.max(0,y.heat-(0.8+(y.bilgi.sahte?0.8:0)));
 if(gun()%7===0){let g=0,ruset=0;const say=liderSay(),mult=1/(1+0.04*Math.max(0,say-1));Object.keys(y.lider).forEach(c=>{if(!y.lider[c])return;const C=cete(c);const h=Math.round(C.n*2.1*(C.tefeci?1.3:1)*(1+bn(c)*0.1)*mult);const r=Math.round(5*bn(c));S.para+=h-r;g+=h;ruset+=r;C.n=Math.min(50,C.n+(Math.random()<0.35?1:0));heatEkle(0.8+say*0.05);});
  if(g){S.raporlar.unshift({gun:gun(),m:`🏴 Çete haracı +${fmt(g)} akçe (subaşı ve muhbirlere rüşvet −${fmt(ruset)})`});S.raporlar=S.raporlar.slice(0,14);}}
 const t=y.tefeci;if(t&&gun()>=t.vade){t.gecik=(t.gecik||0)+1;const c=t.sehir;
  if(t.gecik===1){t.faiz=Math.round(t.faiz*1.8);t.vade=gun()+15;S.can=Math.max(5,(S.can??100)-25);const m=`💸 Tefecinin adamları kapını kırdı! Dayak yedin (can −25), borç ${fmt(t.ana+t.faiz)} akçeye çıktı; on beş gün daha var.`;gunlukYaz(m);S.raporlar.unshift({gun:gun(),m});toast(m);}
  else{const al=Math.min(S.para,Math.round((t.ana+t.faiz)*0.8));S.para-=al;y.tefeci=null;y.saygi=Math.max(0,y.saygi-5);S.can=Math.max(5,(S.can??100)-15);const m=`💸 Tefeci sabrını yitirdi; evini bastı ve ${fmt(al)} akçeni aldı, borç kapandı sayıldı. Can −15.`;gunlukYaz(m);S.raporlar.unshift({gun:gun(),m});toast(m);}}
 if(y.heat>=90&&Math.random()<0.05){const z=Math.min(S.para,Math.round(100+S.para*0.12));S.para-=z;Object.keys(y.kacak).forEach(g=>y.kacak[g]=0);y.heat=40;let ek='';const L=Object.keys(y.lider).filter(c=>y.lider[c]);if(L.length&&Math.random()<0.35){const c=rnd(L);y.lider[c]=false;ek=` ${CITIES[c].ad} çetesinin başı yakalandı; mahalle elinden gitti.`;}
  const m=`🚨 Subaşı büyük bir baskın düzenledi! Kaçak yükün müsadere, ${fmt(z)} akçe ceza.${ek}`;gunlukYaz(m);S.raporlar.unshift({gun:gun(),m});toast(m);}
 /* evlilik torunları */
 (S.evlilik85||[]).forEach(e=>{if((e.torun||0)<2&&gun()-e.gun>=420+(e.torun||0)*500&&Math.random()<0.02){e.torun=(e.torun||0)+1;const cins=Math.random()<0.5?'k':'e',havuz=(typeof ADLAR!=='undefined'&&ADLAR[cins]&&(ADLAR[cins].osm||ADLAR[cins][Object.keys(ADLAR[cins])[0]]))||['Yavuz','Aslı'];const ad=rnd(havuz.filter(a=>!(S.cocuklar||[]).some(c=>c.ad===a)))||rnd(havuz);S.cocuklar=S.cocuklar||[];if(!S.cocuklar.some(c=>c.ad===ad)){S.cocuklar.push({ad,cins,dogum:gun(),torun:true});const m=`👶 ${ekTR(e.ad,'in')} ${e.aile} ailesinden evliliği meyve verdi: torunun ${ad} doğdu.`;gunlukYaz(m);toast(m);}}});}
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){bankaGun();yeraltiGun();}}catch(e){if(window.console)console.error('a85',e);}return r;};
/* yüklü yolculuk: kapıda gümrük baskını */
const _bt=bitir;bitir=function(){const a=S.aktif,yol=a&&a.tur==='yol';const r=_bt.apply(this,arguments);try{if(yol&&S.sehir&&kacakSay()>0){const y=YR(),c=S.sehir;if(!y.lider[c]&&Math.random()<yakalanma(c)*1.6){const z=Math.round(kacakSay()*0.6);let k=z;Object.keys(y.kacak).forEach(g=>{const t=Math.min(y.kacak[g],k);y.kacak[g]-=t;k-=t;});heatEkle(12);const ceza=Math.min(S.para,100+bn(c)*40);S.para-=ceza;const m=`🚨 ${CITIES[c].ad} kapısında gümrükçüler yükünü yokladı: ${z} parça kaçak mal müsadere, ${ceza} akçe ceza.`;gunlukYaz(m);S.son={metin:m,chg:[]};toast(m);}}}catch(e){}return r;};
/* ---------------- YERLİ EVLİLİKLER ---------------- */
const AILE=[['lord','Lord ailesi',400,'ilişki +20, itibar +25'],['tuccar','Zengin tüccar ailesi',200,'çeyiz 700–1800 akçe'],['yeralti','Mahalle çetesi ailesi',150,'çete ilişkisi +35, saygı +6']];
function evlilikHTML(c){const C=(S.cocuklar||[]).filter(x=>Math.floor((S.gun-x.dogum)/365)>=14).slice(0,2);if(!C.length)return '';
 return C.map(x=>`<div class="hargrup"><h5>💍 ${esc(x.ad)} (${Math.floor((S.gun-x.dogum)/365)} yaş) için talip</h5><div class="chips">${AILE.map(([k,a,f,n])=>`<button class="chip" data-a="krl" data-t="y85" data-k="evlen" data-g="${k}" data-ad="${esc(x.ad)}" ${S.para>=f&&!S.aktif?'':'disabled'}>${a} · ${f} akçe<small>${n}. ${k==='yeralti'?'Aranma düşer.':''}</small></button>`).join('')}</div></div>`).join('');}
window.evlilikHTML=evlilikHTML; function evlen(d){const c=S.sehir,i=(S.cocuklar||[]).findIndex(x=>x.ad===d.ad);const A=AILE.find(a=>a[0]===d.g);if(i<0||!A||S.para<A[2]||Math.floor((S.gun-S.cocuklar[i].dogum)/365)<14)return null;
 const x=S.cocuklar[i];S.para-=A[2];S.cocuklar.splice(i,1);S.yoldas=S.yoldas.filter(y=>y.ad!==x.ad);const K=krl();if(K&&K.varis===x.ad){K.varis=null;K.edu=0;}
 let ek='';
 if(d.g==='lord'){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+20,0,100);itibarEkle(25);ek=`${CITY_EK[c].lord} ile akraba oldun (ilişki +20, itibar +25).`;}
 else if(d.g==='tuccar'){const k=700+Math.floor(Math.random()*1100);S.para+=k;kazan('ticaret',8);ek=`Gelin ailesi ${fmt(k)} akçe çeyiz gönderdi.`;}
 else{const C=cete(c);C.il=clamp(C.il+35,0,100);YR().saygi+=6;heatEkle(-12);ek='Mahalle çetesiyle kan bağı kuruldu; sokaklar sana daha güvenli.';}
 S.evlilik85=S.evlilik85||[];S.evlilik85.push({ad:x.ad,gun:gun(),aile:A[1].toLowerCase(),sehir:c,torun:0});
 return `💍 ${x.ad} ${ekTR(CITIES[c].ad,'de')} ${A[1].toLowerCase()}yle evlendi. ${ek} Torun müjdesi yıllar içinde gelebilir.`;}
/* ---------------- ARAYÜZE BAĞLA ---------------- */
BINALAR.push({k:'arka',ad:'Arka sokaklar',i:'🕳',sahne:'meyhane'},{k:'banka',ad:'Banka · Sarraf',i:'🏦',sahne:'divan'});
const _pi=panelIcerik;
PANEL_YAP.arka=()=>arkaHTML();PANEL_YAP.banka=()=>bankaHTML();
const _sh=sehirHTML;
SEHIR_EK.push(c=>{const dis=S.aktif?'disabled':'';const T=(k,i,ad,alt)=>`<button class="tile" data-b="${k}" ${dis}><span class="ti">${i}</span><b>${ad}</b><small>${alt}</small></button>`;
  let t=T('arka','🕳','Arka sokaklar','kaçak, dövüş, çete');if(acik('sarraf')||nam()>=1)t+=T('banka','🏦','Banka',((S.tf156&&S.tf156.mek&&S.tf156.mek.length)?'📨 '+S.tf156.mek.length+' mektup · ':'')+(BK().mev[S.sehir]?fmt(BK().mev[S.sehir].t)+' akçe':'mevduat'));return t;});
window.__y85={KACAK,RECETE,YR};
const _kt=krlTik;
krlTik=function(a,b){if(a==='krl'&&b.dataset&&b.dataset.t==='y85'){const d=b.dataset;let m;const p0=snap();if(d.k==='evlen')m=evlen(d);else m=islem(d);if(d.k==='sek'){UI.arkaAnim=1;render();return true;}
  if(m===undefined){kaydet();render();return true;}if(m!==null){S.son={metin:m,chg:fark(p0)};toast(m.slice(0,90));}kaydet();render();return true;}return _kt(a,b);};
})();

/* ================= ADIM 87: ARKA SOKAKLAR İÇİN ÖZEL SAHNELER VE ANİMASYONLAR ================= */
(function(){
if(window.__a87)return;window.__a87=1;
const DEFS=`<defs><linearGradient id="ysb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1522"/><stop offset="1" stop-color="#0c0809"/></linearGradient>
<linearGradient id="ysw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2018"/><stop offset="1" stop-color="#150f0b"/></linearGradient>
<linearGradient id="ysg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c20"/><stop offset="1" stop-color="#17110c"/></linearGradient>
<radialGradient id="ysg"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>
<radialGradient id="ysr"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".8"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="yst"><stop offset="0" stop-color="#4fe0c0" stop-opacity=".75"/><stop offset="1" stop-color="#4fe0c0" stop-opacity="0"/></radialGradient>
<radialGradient id="ysp"><stop offset="0" stop-color="#b070ff" stop-opacity=".7"/><stop offset="1" stop-color="#b070ff" stop-opacity="0"/></radialGradient>
<radialGradient id="ysv"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>`;
const O=(c,x,y,r,cl,dl)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})" class="${cl||'ys-fl'}" style="animation-delay:${dl||0}s"/>`;
/* kukuletalı figür: x,y ayak noktası */
const F=(x,y,c,s,cl,dl)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><g class="${cl||'ys-bob'}" style="animation-delay:${dl||0}s"><ellipse cx="0" cy="1" rx="8" ry="2" fill="#000" opacity=".4"/><path d="M-8 0Q-9-15-3.5-23Q0-27 3.5-23Q9-15 8 0Z" fill="${c}"/><path d="M-4-22Q0-30 4-22Q0-17-4-22Z" fill="${c}" opacity=".7"/><ellipse cx="0" cy="-21" rx="3.4" ry="3.8" fill="#0b0706"/><circle cx="-1.4" cy="-21" r=".75" fill="#ffd27a" class="ys-blink" style="animation-delay:${dl||0}s"/><circle cx="1.4" cy="-21" r=".75" fill="#ffd27a" class="ys-blink" style="animation-delay:${dl||0}s"/></g></g>`;
const LANT=(x,y,g,col,dl,len)=>`<g transform="translate(${x} ${y})"><g class="ys-sw" style="animation-delay:${dl||0}s"><line x1="0" y1="${-(len||10)}" x2="0" y2="0" stroke="#5a4630" stroke-width=".8"/><rect x="-3" y="0" width="6" height="8" rx="1.5" fill="#241a10" stroke="#b08a3a" stroke-width=".7"/><rect x="-1.8" y="1.6" width="3.6" height="4.8" fill="${col||'#ffcf6a'}" class="ys-fl" style="animation-delay:${dl||0}s"/>${O(g||'ysg',0,4.5,16,'ys-fl',dl)}</g></g>`;
const BRICK=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c||'#241a14'}"/>`+Array.from({length:Math.floor(h/8)},(_,i)=>`<path d="M${x} ${y+i*8+8}H${x+w}" stroke="#0e0907" stroke-width=".6" opacity=".7"/>`).join('')+Array.from({length:Math.floor(h/8)*Math.floor(w/16)},(_,i)=>{const r=Math.floor(i/Math.floor(w/16)),cc=i%Math.floor(w/16);return `<path d="M${x+cc*16+(r%2?8:0)} ${y+r*8}v8" stroke="#0e0907" stroke-width=".5" opacity=".6"/>`;}).join('');
const COB=(y)=>`<rect y="${y}" width="320" height="${140-y}" fill="url(#ysg0)"/>`+Array.from({length:8},(_,i)=>`<path d="M${i*46-10} ${y+4+(i%3)*9}q18-4 36 0" stroke="#0c0806" stroke-width="1" fill="none" opacity=".7"/>`).join('');
const STAR=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*53+17)%320}" cy="${(i*29+6)%46}" r=".7" fill="#fff4d0" class="ys-tw" style="animation-delay:-${(i*.37)%3}s"/>`).join('');
const MOON=`<circle cx="270" cy="22" r="11" fill="#f0e6c8" opacity=".9"/><circle cx="266" cy="19" r="9" fill="#1b1522" opacity=".55"/>`;
const SAHNE={
dovus:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${Array.from({length:22},(_,i)=>`<path d="M${i*15} 0V104" stroke="#0d0907" stroke-width="1.2" opacity=".6"/>`).join('')}<path d="M0 22H320M0 24H320" stroke="#0a0705" stroke-width="3"/>
<path d="M0 104H320V140H0Z" fill="#1d150e"/>${Array.from({length:30},(_,i)=>`<path d="M${(i*29)%320} ${106+(i*7)%30}l4-2 3 1" stroke="#c9a24a" stroke-width=".8" opacity=".5"/>`).join('')}
${O('ysg',22,46,30)}${O('ysg',298,46,30,'ys-fl',.2)}<g class="ys-torch"><rect x="20" y="50" width="4" height="34" fill="#3a2614"/><path d="M22 36q-7 9-1 16q7-4 1-16z" fill="#ff9a2a" class="ys-flame"/><path d="M22 41q-3 6 0 9q4-3 0-9z" fill="#ffe08a" class="ys-flame" style="animation-delay:.15s"/></g><g><rect x="296" y="50" width="4" height="34" fill="#3a2614"/><path d="M298 36q-7 9-1 16q7-4 1-16z" fill="#ff9a2a" class="ys-flame" style="animation-delay:.2s"/><path d="M298 41q-3 6 0 9q4-3 0-9z" fill="#ffe08a" class="ys-flame" style="animation-delay:.3s"/></g>
${[44,70,96,224,250,276].map((x,i)=>F(x,88+(i%2)*4,['#5a2a2a','#2a3a5a','#4a3a1a'][i%3],.85,'ys-cheer',i*.23)).join('')}
<ellipse cx="160" cy="112" rx="98" ry="17" fill="#6a4c2a" stroke="#2a1b0d" stroke-width="2"/><ellipse cx="160" cy="112" rx="98" ry="17" fill="none" stroke="#b08a3a" stroke-width="1" stroke-dasharray="3 5" opacity=".6"/>
<g class="ys-lungeL"><ellipse cx="134" cy="121" rx="9" ry="2.2" fill="#000" opacity=".4"/><path d="M127 120V99q7-5 14 0V120z" fill="#2a4a8a"/><circle cx="134" cy="94" r="5" fill="#c99a6a"/><path d="M141 101l11-3" stroke="#c99a6a" stroke-width="3.5" stroke-linecap="round"/><circle cx="153" cy="98" r="3.2" fill="#c99a6a"/></g>
<g class="ys-lungeR"><ellipse cx="186" cy="121" rx="9" ry="2.2" fill="#000" opacity=".4"/><path d="M179 120V99q7-5 14 0V120z" fill="#8a2a2a"/><circle cx="186" cy="94" r="5" fill="#b8865a"/><path d="M179 101l-11-3" stroke="#b8865a" stroke-width="3.5" stroke-linecap="round"/><circle cx="167" cy="98" r="3.2" fill="#b8865a"/></g>
<g class="ys-hit" transform="translate(160 96)"><path d="M0-9L2-3 8-5 4 0 9 3 3 3 2 9 0 4-2 9-3 3-9 3-4 0-8-5-2-3z" fill="#ffe08a"/></g>
${[0,1,2].map(i=>`<circle cx="${150+i*10}" cy="86" r="2.2" fill="#e8c25a" stroke="#8a6a1a" stroke-width=".5" class="ys-coin" style="animation-delay:${i*.7}s"/>`).join('')}
<rect width="320" height="140" fill="url(#ysv)"/>`,
mal:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(14)}${MOON}${BRICK(0,30,100,74)}${BRICK(220,30,100,74)}${BRICK(100,50,120,54,'#1c1511')}
<path d="M138 104V70q22-26 44 0V104z" fill="#0a0605"/>${O('ysg',160,86,26,'ys-fl')}<path d="M146 104V76q14-16 28 0V104z" fill="#ffb24a" opacity=".3" class="ys-fl"/>
<rect x="14" y="44" width="16" height="20" fill="#0a0605"/><rect x="16" y="46" width="12" height="16" fill="#ffb24a" opacity=".55" class="ys-fl" style="animation-delay:.5s"/>
<rect x="276" y="40" width="18" height="22" fill="#0a0605"/><circle cx="282" cy="52" r="1.2" fill="#9cf06a" class="ys-blink" style="animation-delay:.4s"/><circle cx="288" cy="52" r="1.2" fill="#9cf06a" class="ys-blink" style="animation-delay:.4s"/>
${COB(104)}
<g><path d="M20 88h60l-6-14H26z" fill="#8c1f2e"/><path d="M32 74l-4 14M44 74l-2 14M56 74l0 14M68 74l2 14" stroke="#d9a441" stroke-width="1.4"/><rect x="22" y="94" width="56" height="12" fill="#3a2614"/><rect x="28" y="86" width="10" height="8" fill="#5a3c1c"/><rect x="42" y="88" width="12" height="6" fill="#6a4a24"/><circle cx="64" cy="91" r="4" fill="#7a5a2a"/></g>
<g><path d="M240 88h60l-6-14h-48z" fill="#1f3f6a"/><path d="M252 74l-4 14M264 74l-2 14M276 74l0 14M288 74l2 14" stroke="#d9a441" stroke-width="1.4"/><rect x="242" y="94" width="56" height="12" fill="#3a2614"/><path d="M250 94l5-8h8l5 8z" fill="#3b2a1a"/><rect x="274" y="86" width="10" height="8" fill="#5a3c1c"/></g>
${F(112,112,'#2a2438',1.15,'ys-bob',0)}${F(206,112,'#3a2a22',1.1,'ys-bob',.6)}<g class="ys-pass"><rect x="-3" y="-3" width="7" height="5" rx="1" fill="#c9a24a" stroke="#6a4a14" stroke-width=".6" transform="translate(130 96)"/></g>
${LANT(160,26,'ysg','#ffcf6a',0,14)}${LANT(112,30,'ysr','#ff5a3a',.7,12)}
<g class="ys-rat"><ellipse cx="0" cy="130" rx="6" ry="3" fill="#2a2420"/><circle cx="6" cy="128.5" r="2" fill="#2a2420"/><path d="M-6 130q-7 1-12-3" stroke="#2a2420" stroke-width="1" fill="none"/><circle cx="7" cy="128" r=".5" fill="#ff6a4a"/></g>
<rect width="320" height="140" fill="url(#ysv)"/>`,
bilgi:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${BRICK(0,0,320,104,'#1d1611')}<path d="M0 0Q160 60 320 0V-2H0z" fill="#0a0705"/>
<g>${[0,1,2].map(i=>`<rect x="14" y="${22+i*26}" width="78" height="4" fill="#3a2614"/>${Array.from({length:6},(_,j)=>`<rect x="${18+j*12}" y="${10+i*26+(j%2)*3}" width="8" height="${12-(j%2)*3}" rx="1" fill="${['#6a2a2a','#2a4a5a','#5a4a1a','#3a2a4a'][(i+j)%4]}"/>`).join('')}`).join('')}</g>
<g><rect x="232" y="30" width="76" height="4" fill="#3a2614"/>${[0,1,2,3,4].map(i=>`<rect x="${236+i*14}" y="20" width="10" height="10" rx="5" fill="#d8c8a0" stroke="#8a7440" stroke-width=".6"/>`).join('')}<rect x="232" y="64" width="76" height="4" fill="#3a2614"/><circle cx="250" cy="58" r="5" fill="#d8d0b8"/><circle cx="248" cy="57" r="1.2" fill="#0a0705"/><circle cx="252" cy="57" r="1.2" fill="#0a0705"/></g>
${COB(104)}<rect x="96" y="92" width="130" height="8" rx="2" fill="#4a3018"/><rect x="104" y="100" width="6" height="26" fill="#3a2410"/><rect x="212" y="100" width="6" height="26" fill="#3a2410"/>
${F(196,92,'#2a2438',1.45,'ys-nod',0)}${O('ysg',134,78,34,'ys-fl')}
<g><path d="M118 92l16-6 16 6v-3l-16-6-16 6z" fill="#e8dcc0"/><path d="M134 86v6" stroke="#8a7440" stroke-width=".7"/><path d="M134 86q8-3 16 3" fill="#f0e6c8" class="ys-page"/></g>
<rect x="110" y="76" width="4" height="16" fill="#e8dcc0"/><path d="M112 76q-4 -8 0-14q4 6 0 14z" fill="#ffb02a" class="ys-flame" style="animation-delay:.1s"/><path d="M112 74q-1.6-4 0-7q1.6 3 0 7z" fill="#fff2b0" class="ys-flame"/>
<path d="M112 60q-6-10 2-18q-6-8 0-16" stroke="#cfc6b8" stroke-width="1.2" fill="none" opacity=".4" class="ys-smoke"/>
${Array.from({length:12},(_,i)=>`<circle cx="${40+i*20}" cy="${50+(i*17)%44}" r=".9" fill="#ffe8a8" class="ys-dust" style="animation-delay:-${(i*.8)%7}s;animation-duration:${6+i%4}s"/>`).join('')}
<rect width="320" height="140" fill="url(#ysv)"/>`,
atolye:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${BRICK(0,0,320,104,'#1d1611')}
<path d="M18 104V54q36-30 72 0V104z" fill="#0a0605" stroke="#3a2c22" stroke-width="4"/>${O('ysr',54,84,46,'ys-fl')}<path d="M32 104V74q22-22 44 0V104z" fill="#ff7a2a" class="ys-fl"/><path d="M40 104V84q14-14 28 0V104z" fill="#ffd25a" class="ys-flame" style="animation-delay:.1s"/>
<rect x="46" y="0" width="16" height="30" fill="#17110d"/>${[0,1,2].map(i=>`<circle cx="54" cy="26" r="${5+i*2}" fill="#8a8078" opacity=".4" class="ys-smoke" style="animation-delay:${i*1.3}s"/>`).join('')}${[0,1,2,3,4].map(i=>`<circle cx="${40+i*8}" cy="92" r="1" fill="#ffd25a" class="ys-spark" style="animation-delay:${i*.45}s"/>`).join('')}
${COB(104)}
<rect x="104" y="64" width="96" height="4" fill="#3a2614"/><rect x="110" y="68" width="4" height="36" fill="#3a2614"/><rect x="190" y="68" width="4" height="36" fill="#3a2614"/>
${[0,1,2,3].map(i=>`<rect x="${108+i*22}" y="${50}" width="12" height="14" rx="3" fill="${['#4fe0c0','#ff7a4a','#b070ff','#e8c25a'][i]}" opacity=".7" class="ys-fl" style="animation-delay:${i*.3}s"/><rect x="${110+i*22}" y="46" width="8" height="5" fill="#3a2614"/>`).join('')}
<rect x="116" y="104" width="62" height="14" fill="#3a2614"/><path d="M124 104v-20h46v20" fill="#5a3c1c"/>
<circle cx="146" cy="84" r="11" fill="#2a6a5a" opacity=".85"/><circle cx="146" cy="84" r="11" fill="none" stroke="#c9e8e0" stroke-width="1"/><rect x="143" y="68" width="6" height="8" fill="#c9e8e0" opacity=".6"/><path d="M149 70q18-6 20 10" stroke="#c9e8e0" stroke-width="1.6" fill="none"/>${[0,1,2,3].map(i=>`<circle cx="${142+i*3}" cy="88" r="1.6" fill="#b8fff0" class="ys-bub" style="animation-delay:${i*.5}s"/>`).join('')}<circle cx="169" cy="86" r="1.5" fill="#4fe0c0" class="ys-drip"/>${O('yst',146,84,24,'ys-fl')}
<g><path d="M222 104q-4-24 22-24t22 24z" fill="#17110d" stroke="#3a2c22" stroke-width="2"/><ellipse cx="244" cy="80" rx="22" ry="5" fill="#6aa84a" class="ys-fl"/>${[0,1,2,3,4].map(i=>`<circle cx="${232+i*6}" cy="78" r="${1.4+(i%2)}" fill="#c8f08a" class="ys-bub" style="animation-delay:${i*.35}s"/>`).join('')}<g class="ys-stir"><path d="M244 80L262 44" stroke="#8a6a3a" stroke-width="2.4" stroke-linecap="round"/></g></g>
${F(282,112,'#3a2a22',1.4,'ys-bob',.3)}${O('ysg',160,16,26,'ys-fl',.4)}
<rect width="320" height="140" fill="url(#ysv)"/>`,
kbors:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(26)}${MOON}
${BRICK(0,36,60,68,'#1a1218')}${BRICK(260,40,60,64,'#1a1218')}
<path d="M64 64h60l-6-18H70z" fill="#3a1f5a"/><path d="M130 58h60l-6-18h-48z" fill="#1f4a4a"/><path d="M196 64h60l-6-18h-48z" fill="#5a1f2e"/>
${[70,136,202].map(x=>`<path d="M${x} 46v18M${x+12} 46v18M${x+24} 46v18M${x+36} 46v18" stroke="#d9a441" stroke-width="1" opacity=".5"/>`).join('')}
${COB(104)}
<rect x="66" y="92" width="54" height="10" fill="#2a1c28"/><rect x="132" y="86" width="54" height="10" fill="#1c2a2a"/><rect x="198" y="92" width="54" height="10" fill="#2a1c20"/>
<g><rect x="74" y="84" width="9" height="8" rx="2" fill="#6a4a2a"/><circle cx="96" cy="88" r="4" fill="#d8c8a0"/><path d="M104 92l5-9 5 9z" fill="#5a3c1c"/></g>
<g><rect x="140" y="78" width="8" height="8" rx="1" fill="#c9a24a"/><rect x="152" y="80" width="5" height="6" rx="2" fill="#4fe0c0" opacity=".8"/><circle cx="170" cy="82" r="4" fill="#8a2a2a"/></g>
<g><rect x="206" y="84" width="10" height="8" rx="2" fill="#6a4a2a"/><rect x="222" y="82" width="6" height="10" rx="1" fill="#e8dcc0"/><circle cx="240" cy="88" r="3.4" fill="#b070ff" opacity=".8"/></g>
${[0,1,2,3,4,5].map(i=>`<circle cx="${[78,96,146,160,212,238][i]}" cy="${[84,86,76,80,80,86][i]}" r="1.3" fill="#fff4b0" class="ys-tw" style="animation-delay:${i*.4}s"/>`).join('')}
${F(94,100,'#2a1f3a',1.15,'ys-bob',.2)}${F(160,94,'#1f3a3a',1.1,'ys-bob',.9)}${F(226,100,'#3a1f28',1.15,'ys-bob',.5)}
${LANT(70,10,'ysp','#b070ff',0,6)}${LANT(130,12,'yst','#4fe0c0',.8,8)}${LANT(194,10,'ysr','#ff5a3a',.4,6)}${LANT(256,12,'ysg','#ffcf6a',1.1,8)}
<g class="ys-walk">${F(0,122,'#150f1c',1.35,'ys-bob',.2)}</g>
<ellipse cx="80" cy="128" rx="90" ry="8" fill="#9a90b8" opacity=".14" class="ys-fog"/><ellipse cx="250" cy="122" rx="80" ry="7" fill="#9a90b8" opacity=".12" class="ys-fog" style="animation-delay:-5s"/>
<circle cx="14" cy="96" r="1.1" fill="#ff6a4a" class="ys-blink" style="animation-delay:.3s"/><circle cx="18" cy="96" r="1.1" fill="#ff6a4a" class="ys-blink" style="animation-delay:.3s"/>
<rect width="320" height="140" fill="url(#ysv)"/>`,
cete:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(18)}${MOON}${BRICK(0,40,70,64,'#1a1411')}${BRICK(250,34,70,70,'#1a1411')}
<rect x="278" y="6" width="3" height="40" fill="#3a2614"/><path d="M281 8q16-4 30 2t-4 10q-12 4-26 0z" fill="#0a0808" stroke="#8a2a2a" stroke-width="1" class="ys-wave"/><circle cx="296" cy="14" r="2.4" fill="#d8d0c0"/>
${COB(104)}
<rect x="236" y="96" width="28" height="22" fill="#4a3018"/><rect x="236" y="96" width="28" height="22" fill="none" stroke="#2a1b0d" stroke-width="1.4"/><path d="M236 104h28" stroke="#2a1b0d"/>
<rect x="20" y="92" width="24" height="26" rx="3" fill="#5a3c1c"/><path d="M20 100h24M20 110h24" stroke="#2a1b0d" stroke-width="1.4"/>
${O('ysr',140,96,50,'ys-fl')}<path d="M126 118l4-24h20l4 24z" fill="#2a2018" stroke="#5a4630" stroke-width="1.4"/><path d="M130 94q-9-14 3-26q4 10 8 4q6 8 2 18q8-6 4-16q10 8 2 20z" fill="#ff8a2a" class="ys-flame"/><path d="M136 94q-4-8 2-14q5 6 0 14z" fill="#ffe08a" class="ys-flame" style="animation-delay:.12s"/>${[0,1,2,3].map(i=>`<circle cx="${132+i*5}" cy="78" r="1" fill="#ffd25a" class="ys-spark" style="animation-delay:${i*.5}s"/>`).join('')}
${F(98,116,'#3a2a22',1.25,'ys-bob',.1)}${F(184,116,'#2a3a3a',1.25,'ys-bob',.7)}
<g><rect x="203" y="86" width="26" height="32" rx="3" fill="#6a4a24"/><path d="M203 96h26M203 108h26" stroke="#2a1b0d" stroke-width="1.4"/><g transform="translate(216 70)"><ellipse cx="0" cy="-2" rx="14" ry="3.6" fill="#17110d"/><path d="M-8-2q2-12 8-12t8 12z" fill="#17110d"/><path d="M-7 14q-2-14 7-17t7 17z" fill="#2a1f3a" transform="translate(0 2)"/><ellipse cx="0" cy="3" rx="3.2" ry="3.6" fill="#0b0706"/><circle cx="-1.3" cy="3" r=".7" fill="#ffd27a"/><circle cx="1.3" cy="3" r=".7" fill="#ffd27a"/></g></g>
<g class="ys-flip"><ellipse cx="216" cy="66" rx="3.4" ry="3.4" fill="#e8c25a" stroke="#8a6a1a" stroke-width=".6"/></g>
<path d="M232 108l22-4" stroke="#c9d0d8" stroke-width="1.6"/><path d="M248 104l8-1" stroke="#5a3c1c" stroke-width="2.4"/>
<path d="M140 52q-5-10 2-18q-5-8 1-16" stroke="#cfc6b8" stroke-width="1.4" fill="none" opacity=".35" class="ys-smoke"/>
${LANT(60,12,'ysg','#ffcf6a',.3,6)}
<rect width="320" height="140" fill="url(#ysv)"/>`
};
const CSS=`.ys-fl{animation:ysfl .9s ease-in-out infinite alternate}@keyframes ysfl{from{opacity:.65}to{opacity:1}}
.ys-flame{transform-box:fill-box;transform-origin:50% 100%;animation:ysfm .32s ease-in-out infinite alternate}@keyframes ysfm{from{transform:scale(.9,.86) skewX(-4deg)}to{transform:scale(1.08,1.16) skewX(4deg)}}
.ys-sw{transform-box:fill-box;transform-origin:50% 0;animation:yssw 3.2s ease-in-out infinite alternate}@keyframes yssw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.ys-bob{animation:ysbob 2.6s ease-in-out infinite}@keyframes ysbob{50%{transform:translateY(-1.4px)}}
.ys-cheer{animation:yscheer .7s ease-in-out infinite}@keyframes yscheer{50%{transform:translateY(-4px)}}
.ys-nod{animation:ysnod 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes ysnod{45%,55%{transform:rotate(-3deg)}}
.ys-blink{animation:ysbl 4.6s infinite}@keyframes ysbl{0%,92%,100%{opacity:1}95%{opacity:0}}
.ys-tw{animation:ystw 2.4s ease-in-out infinite}@keyframes ystw{0%,100%{opacity:.25}50%{opacity:1}}
.ys-lungeL{animation:yslL 1.9s ease-in-out infinite}@keyframes yslL{0%,60%,100%{transform:translateX(0)}30%{transform:translateX(18px)}45%{transform:translateX(-4px)}}
.ys-lungeR{animation:yslR 1.9s ease-in-out infinite;animation-delay:.95s}@keyframes yslR{0%,60%,100%{transform:translateX(0)}30%{transform:translateX(-18px)}45%{transform:translateX(4px)}}
.ys-hit{opacity:0;animation:yshit 1.9s infinite;transform-box:fill-box;transform-origin:center}@keyframes yshit{28%{opacity:0;transform:scale(.4)}32%{opacity:1;transform:scale(1.1)}42%,100%{opacity:0;transform:scale(1.3)}}
.ys-coin{animation:yscoin 2.4s ease-out infinite;transform-box:fill-box}@keyframes yscoin{0%{transform:translateY(8px);opacity:0}25%{opacity:1}60%{transform:translateY(-14px)}100%{transform:translateY(6px);opacity:0}}
.ys-pass{animation:yspass 3s ease-in-out infinite}@keyframes yspass{0%,15%{transform:translateX(0)}50%,70%{transform:translateX(62px)}100%{transform:translateX(0)}}
.ys-rat{animation:ysrat 11s linear infinite}@keyframes ysrat{from{transform:translateX(-30px)}to{transform:translateX(360px)}}
.ys-page{transform-box:fill-box;transform-origin:0 100%;animation:yspg 3.6s ease-in-out infinite}@keyframes yspg{50%{transform:skewY(-8deg) scaleY(.9)}}
.ys-smoke{animation:yssmk 4.2s ease-out infinite}@keyframes yssmk{0%{opacity:0;transform:translateY(6px)}30%{opacity:.5}100%{opacity:0;transform:translateY(-22px) scale(1.5)}}
.ys-dust{animation:ysdust 7s linear infinite}@keyframes ysdust{0%{opacity:0;transform:translateY(0)}20%{opacity:.8}100%{opacity:0;transform:translate(8px,-18px)}}
.ys-bub{animation:ysbub 1.8s ease-in infinite;transform-box:fill-box}@keyframes ysbub{0%{opacity:0;transform:translateY(6px)}30%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}
.ys-drip{animation:ysdrip 2.2s ease-in infinite;transform-box:fill-box}@keyframes ysdrip{0%{opacity:0;transform:translateY(-6px)}20%{opacity:1}100%{opacity:0;transform:translateY(22px)}}
.ys-stir{transform-box:view-box;transform-origin:244px 80px;animation:ysst 2.4s ease-in-out infinite alternate}@keyframes ysst{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.ys-spark{animation:ysspk 1.6s ease-out infinite;transform-box:fill-box}@keyframes ysspk{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(6px,-26px)}}
.ys-walk{animation:yswalk 15s linear infinite}@keyframes yswalk{from{transform:translateX(-40px)}to{transform:translateX(370px)}}
.ys-fog{animation:ysfog 14s ease-in-out infinite alternate}@keyframes ysfog{from{transform:translateX(-22px)}to{transform:translateX(34px)}}
.ys-wave{transform-box:fill-box;transform-origin:0 50%;animation:yswv 1.4s ease-in-out infinite alternate}@keyframes yswv{from{transform:skewY(-5deg) scaleX(.94)}to{transform:skewY(5deg) scaleX(1.04)}}
.ys-flip{transform-box:fill-box;transform-origin:center;animation:ysfp 1.6s ease-in-out infinite}@keyframes ysfp{0%,100%{transform:translateY(0) scaleX(1)}50%{transform:translateY(-16px) scaleX(.15)}}
@media (prefers-reduced-motion:reduce){.asahne.s-arka *{animation:none!important}}`;
if(document.body&&document.head){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);}
function arkaSahne(){const k=(typeof UI!=='undefined'&&UI.arkaSek)||'dovus',f=SAHNE[k]||SAHNE.mal;
 return `<div class="asahne s-arka"><svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Arka sokaklar">${DEFS}${f()}</svg></div>`;}
const _sc=scene;scene=function(k){if(k==='arka')return arkaSahne();return _sc.apply(this,arguments);};
BINALAR.forEach(b=>{if(b.k==='arka')b.sahne='arka';});
window.__arkaSahne=arkaSahne;
})();
/* ================= ADIM 88: yolsuz kalan olay ekranı çökmesi ================= */
(function(){
if(window.__fx88)return;window.__fx88=1;
const _r=render;render=function(){if(S&&S.enc&&!S.aktif)S.enc=null;return _r.apply(this,arguments);};
const _ik=iknaVazgec;iknaVazgec=function(){const r=_ik.apply(this,arguments);if(S&&S.enc&&!S.aktif)S.enc=null;return r;};
})();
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
.g2tw .g2tug{width:80px!important;height:80px!important}.g2alt{letter-spacing:1.6px!important;font-size:11px!important;white-space:nowrap}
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
/* ================= ADIM 89: THE LAST HEIR — Tonyukuk'un mirası (isteğe bağlı ana görev) ================= */
(function(){
if(window.__vr88)return;window.__vr88=1;
const SEAT0={osm:'istanbul',ven:'venedik',alm:'viyana',mos:'moskova',kir:'bahcesaray',saf:'tebriz',ita:'floransa',fra:'paris',leh:'krakow'};
const SITE0={
 bati:{c:'paris',ad:'Batı · Kılıcın ağzı',ik:'🗡',yer:'Paris’in altındaki sel basmış mahzen',muh:'Kül Nöbetçisi',hasar:14,sure:3.0,ek:1,
  metin:'Paris’in kıyısındaki eski bir kilisenin altında, su basmış bir mahzene indin. Karanlıkta kül rengi bir gölge kıpırdadı: Tonyukuk’un kılıcını bekleyen, ağzı mühürlü nöbetçi.',
  son:'Nöbetçi küle dönüp dağıldı. Suyun dibinde, paslanmamış tek parça parlıyordu: kılıcın ağzı.'},
 kuzey:{c:'novgorod',ad:'Kuzey · Kabza',ik:'🪓',yer:'Novgorod’un buz tutmuş çan kulesi',muh:'Buz Nöbetçisi',hasar:17,sure:2.8,ek:2,
  metin:'Novgorod’da çan kulesinin dibindeki buzu kırdın. Altında donmuş bir zırh ayağa kalktı: Tonyukuk’un kuzeydeki nöbetçisi.',
  son:'Nöbetçi buz kırıntılarına dönüştü. Donmuş toprağın altından, Göktürk sancaklarındaki gibi kurt başlı bir kabza çıktı.'},
 dogu:{c:'isfahan',ad:'Doğu · Alev mührü',ik:'🔥',yer:'İsfahan’ın ateşe tapanlardan kalma harabesi',muh:'Alev Nöbetçisi',hasar:20,sure:2.6,ek:3,
  metin:'İsfahan’da dört kapılı eski ateş mabedinin mahzenine girdin. Duvarlardan alevler çıktı; ortada kızıl gözlü bir zırh seni bekliyordu.',
  son:'Alevler söndü. Mahzenin ortasındaki sunakta, hâlâ ılık bir altın mühür duruyordu.'}};
const LORE0={
 osm:'Divan kâtiplerine eski defterleri açtırdı: “Tonyukuk bizim defterlerden çok eski. Sekiz yüz yıl önce Ötüken’de Göktürk kağanlarına vezirlik etmiş. Adı unutuldu, ama bazı eski yeminlerde hâlâ anılır. Soyundan arayan çok oldu; kimse bulamadı.”',
 ven:'Arşivden mühürlü bir ahitname çıkarttı: “Kendini Tonyukuk’un soyundan sayan bir Doğulu bey, atalarımızla yemin etmiş. Yolları koruyacak, hiçbir şehirden haraç almayacakmış. Yalnız bir şart koymuş: soyundan biri gelirse kapılar açılacak.”',
 alm:'Sesini alçaltıp konuştu: “Atalarım kurt başlı bir sancak önünde eğilmiş; bunu yüksek sesle söylemeyiz. Tonyukuk’un kanından birinin yaşadığını bilen bir rahip, yıllar önce yolda öldürüldü.”',
 mos:'Eski bir şarkıyı hatırladı: “Kuzeyde, Novgorod’da, çan kulesinin dibindeki buzun altında kurt başlı bir kabza uyur. Tonyukuk’un kanından biri dokununca ışıldarmış.”',
 kir:'Bozkır şarkılarını anlattı: “Göktürklerin sancağında altın bir kurt başı dururmuş. Bilge veziri Tonyukuk’un kılıcı kırıldı, parçaları dünyanın üç ucuna dağıldı. Biri doğuda, İsfahan’da, ateşe tapanların dört kapılı mahzeninde uyur.”',
 ita:'Medici kütüphanesinden eski bir harita getirtti: “Bir Doğulu bey bu yarımadadan geçmiş; yanında altın mühürlü bir kılıç taşır, kendini Tonyukuk’un soyundan sayarmış. Ardından gelen soyunu Floransa’nın bankerleri hâlâ defterlerinde arar.”',
 fra:'Kralın arşivcisi fısıldadı: “Haçlılar zamanında Doğu’dan getirilen bir kılıç ağzı, Paris’in altındaki mahzenlerde saklıdır derler. Tonyukuk’un kanından olan gelirse kapılar açılırmış.”',
 leh:'Yaşlı bir soylu bıyığını burdu: “Dedem anlatırdı; bozkırdan gelen bir bey, Vistül kıyısında yemin etmiş: Tonyukuk’un soyundan biri gelirse Leh kılıçları onun yanında olacakmış.”',
 saf:'Gözlerini kıstı: “Kılıcın en keskin parçası batıya, Frenklerin nehir şehrine, Paris’in altındaki bir mahzene saklandı. Üç parçayı birleştiren, Tonyukuk’un mirasında hak sahibi olur.”'};
const KAN='Bilge Tonyukuk';
const V=()=>S&&S.varis;
const seatOf=k=>{const l=Object.keys(CITIES);if(SEAT[k]&&CITIES[SEAT[k]]&&sahipOf(SEAT[k])===k)return SEAT[k];let b=null;l.forEach(c=>{if(sahipOf(c)===k&&(!b||(CITY_EK[c].b||1)>(CITY_EK[b].b||1)))b=c;});return b;};
const hukumdar=k=>{const c=seatOf(k);if(!c)return KUL_AD[k]+' hükümdarı';return `${KUL_AD[k]} · ${CITY_EK[c].unvan} ${CITY_EK[c].lord}`;};
const kuller=()=>Object.keys(KUL_AD).filter(k=>k!=='oyuncu'&&SEAT[k]!==undefined);
const ogrendi=k=>!!(V().bilgi&&V().bilgi[k]);
const kalanK=()=>kuller().filter(k=>!ogrendi(k)&&seatOf(k));
const parcaSay=()=>Object.keys(SITE).filter(x=>V().parca&&V().parca[x]).length;
const guc=()=>Math.round(orduSay()+mulkler().length*30+mulkler().reduce((a,c)=>a+(S.mulk[c]?S.mulk[c].garnizon:0),0)*0.5);
const gucK=k=>krlSehirSay(k)*45;
function ilerle(){const s=V();if(!s||!s.kabul||s.bitti)return;
 if(s.asama===1&&kalanK().length===0){s.asama=2;gunlukYaz('🗝 Hükümdarların anlattıkları birleşti: kılıcın üç parçası Paris, Novgorod ve İsfahan’da.');
  S.hikayeKart={varis:'bilgi',baslik:'Rüya · Üç parça',satir:['Tonyukuk bu kez bir harita üstünde duruyor; parmağı üç noktayı gösteriyor.','“Batıda Paris, kuzeyde Novgorod, doğuda İsfahan. Üç nöbetçi, üç parça.”','“Hepsini toplarsan kılıç yeniden bir olur. O gün haritada hakkını isteyebilirsin.”'],dugme:'Uyan'};}
 if(s.asama===2&&parcaSay()===3){s.asama=3;gunlukYaz('⚔ Kılıcın üç parçası toplandı. Büyük bir demirhanede birleştir.');
  S.hikayeKart={varis:'bilgi',baslik:'Rüya · Üç parça bir oldu',satir:['Tonyukuk, kırık kılıcın başında duruyor; eli titriyor.','“Taşıma şunu yazdırmıştım: İnce olanı delmek kolaydır; ince olan kalınlaşırsa delmek zordur. Üç parça bir olunca kolay kırılmaz.”','“Parçalar çağırıyor. Şimdi demirhaneye git, onları birleştir.”','“Kılıç bir kez bütün olunca, adım yeniden anılır.”'],dugme:'Uyan'};}}
/* -------- teklif -------- */
function teklif(){S.varis={asama:0,kabul:false,bilgi:{},parca:{},teklifGun:S.gun};
 const _T=(_G()&&_G().teklif)||TEKLIF0;
 S.hikayeKart={varis:'teklif',baslik:_T.baslik,satir:_T.satir,dugme:''};}
const TEKLIF0={baslik:'Rüya · Kanın sırrı',satir:['Yaşlı adam bu kez bozkırda, dikili bir taşın yanında duruyor. Taşın yüzü, senin okuyamadığın eski harflerle dolu.','“Çocuk, intikam yalnız ilk kapıydı. Ben Bilge Tonyukuk’um. Ötüken’de, Göktürk ilinde, İlteriş’ten Bilge Kağan’a dek kağanlara yol gösterdim.”','“Bu taşa ömrümü kendi sözlerimle yazdırdım; ama senin çağında o harfleri okuyan kalmadı. Aramızda sekiz yüz yıl var. Soyumuz dağıldı, adımız unutuldu; ama sen hayattasın. Sen benim son varisimsin.”','“Kılıcım üçe bölünüp dünyanın üç ucuna saklandı. Birleştirirsen haritada hakkını isteyebilirsin. İstemezsen kendi yolunda yürü; seni zorlamam.”']};
function kabulEt(){const s=V();if(!s||s.kabul||s.bitti)return null;s.kabul=true;s.asama=1;s.kabulGun=S.gun;itibarEkle(20);
 gunlukYaz('🗝 Rüyadaki adamın Göktürk veziri Bilge Tonyukuk olduğunu, senin onun bilinmeyen uzak torunu olduğunu öğrendin. Varisliğin peşine düşmeye karar verdin.');
 return `🗝 Varisliği kabul ettin. Ayaktaki ${kalanK().length} hükümdarın her birinin divanında Tonyukuk’u sor; ipuçlarını birleştir.`;}
/* -------- tile ve panel -------- */
function tileBilgi(){const s=V();if(!s||!s.kabul||s.bitti)return null;const c=S.sehir;
 if(s.asama===1){const k=kuller().find(x=>seatOf(x)===c&&!ogrendi(x));return k?{ad:'Tonyukuk’un izi',alt:hukumdar(k)+' ile konuş'}:null;}
 if(s.asama===2){const x=Object.keys(SITE).find(z=>SITE[z].c===c&&!s.parca[z]);return x?{ad:'Kılıcın parçası',alt:SITE[x].yer}:null;}
 if(s.asama===3)return {ad:'Kılıcı demirle',alt:'üç parça bir oluyor'};
 if(s.asama===4)return {ad:'Hakkını ilan et',alt:'Tonyukuk’un mirası'};return null;}
function listeHTML(){const s=V();return `<div class="sec"><h4>🗝 Tonyukuk’un izi</h4>${kuller().map(k=>`<p class="${ogrendi(k)?'ok':''}">${ogrendi(k)?'✅':'⬜'} ${KUL_AD[k]} · <span class="note">${seatOf(k)?CITIES[seatOf(k)].ad:'hanedan yıkılmış'}</span></p>`).join('')}${Object.keys(SITE).map(x=>`<p class="${s.parca[x]?'ok':''}">${s.parca[x]?'✅':(s.asama>=2?'⬜':'🔒')} ${SITE[x].ad} · <span class="note">${s.asama>=2?CITIES[SITE[x].c].ad:'konumu henüz bilinmiyor'}</span></p>`).join('')}</div>`;}
function varisHTML(){const s=V(),c=S.sehir,mes=!!S.aktif;if(!s||!s.kabul)return '<div class="tx"><p>Burada sana söyleyecek kimse yok.</p></div>';
 let h='';
 if(s.asama===1){const k=kuller().find(x=>seatOf(x)===c&&!ogrendi(x));
  if(!k)h=`<div class="tx"><p>Bu şehirde konuşacak yeni bir hükümdar yok.</p></div>`;
  else{const X=diplo(k),savas=X.d==='savas',tanin=nam()>=1,hed=!tanin&&S.para>=150;
   h=`<div class="tx"><p><b>${hukumdar(k)}</b> divanda seni dinlemeye hazır. Ona rüyalarında gelen yaşlı bilgeyi, Göktürk veziri Tonyukuk’u soracaksın.</p>${savas?'<p class="note">Bu devletle savaştasın; hükümdar seni kabul etmez. Önce ateşkes iste.</p>':!tanin?'<p class="note">Kimsesiz birini divan kabul etmez. 150 akçelik bir armağan kapıyı açar.</p>':''}</div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="sor" data-g="${k}" ${!savas&&!mes&&(tanin||hed)?'':'disabled'}>🗣 Tonyukuk’u sor${tanin?'':'<small>150 akçe armağan</small>'}</button></div>`;}}
 else if(s.asama===2){const x=Object.keys(SITE).find(z=>SITE[z].c===c&&!s.parca[z]);
  if(!x)h='<div class="tx"><p>Buradaki parça zaten senin.</p></div>';
  else{const P=SITE[x];h=`<div class="tx"><p>${P.metin}</p><p class="note">${P.muh} seninle dövüşecek. Yenilirsen can kaybedersin; bir gün sonra yine deneyebilirsin. Canın ${Math.round(S.can??100)}.</p></div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="parca" data-g="${x}" ${!mes&&(S.can??100)>30?'':'disabled'}>⚔ ${P.muh} ile dövüş<small>${P.ik} ${P.ad}</small></button>${altBtn(x,mes)}</div>`;}}
 else if(s.asama===3){const ok=(CITY_EK[c].b||1)>=2;h=`<div class="tx"><p>Üç parça çantanda titriyor: ağız, kabza ve alev mührü. Kılıcı birleştirmek için büyük bir demirhane ve usta bir el gerek.</p>${ok?'':'<p class="note">Bu şehir küçük; büyük bir şehrin demirhanesine git.</p>'}</div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="demir" ${ok&&S.para>=400&&!mes?'':'disabled'}>🔨 Kılıcı demirle<small>400 akçe</small></button></div>`;}
 else if(s.asama===4){const O=S.hizmet&&S.hizmet.tur!=='parali'?sahipOf(S.hizmet.lord):null,own=!!S.devlet&&mulkler().length>=3,dip=kuller().filter(k=>krlSehirSay(k)>0&&diplo(k).ittifak).length>=2,ok=(own||dip||(O&&O!=='oyuncu'))&&!mes;
  h=`<div class="tx"><p>Tonyukuk’un kılıcı elinde. Haritada hakkını ilan etmeye hazırsın.</p><p class="note">${own?`Kendi devletin var (güç ${guc()}). Güçlü devletler sana boyun eğer, zayıf kalanlar savaş açar. Bu geri dönüşü olmayan bir adım.`:O&&O!=='oyuncu'?`${KUL_AD[O]} devletinin vasalısın. Mirasını onun adına ilan edersin; ${KUL_AD[O]} ordusu senin hakkın için savaşa çıkar.`:(dip?'🕊 İki devletle ittifakın var: savaşsız, elçilerle hakkını ilan edebilirsin. İttifaktakiler tanır, diğerleri tarafsız kalır.':'Savaşsız yol: en az iki devletle ittifak kur (Diplomasi › ittifak, ikram, borç). Ya da bir devletin vasalı ol, ya da üç şehirle kendi devletini kur.')}</p></div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="hak" ${ok?'':'disabled'}>👑 Mirasını ilan et</button></div>`;}
 else h='<div class="tx"><p>Tonyukuk’un mirası artık yerini buldu.</p></div>';
 return h+listeHTML();}
/* -------- eylemler -------- */
const _G=()=>{try{return window.DONEM.al().gorev;}catch(e){return null;}};
const _P=(k,o0)=>{const o=()=>{const g=_G();return (g&&g[k])||o0;};return new Proxy({},{get:(t,p)=>o()[p],has:(t,p)=>p in o(),ownKeys:()=>Reflect.ownKeys(o()),getOwnPropertyDescriptor:(t,p)=>p in o()?{enumerable:true,configurable:true,value:o()[p]}:undefined});};
const SITE=_P('SITE',SITE0),LORE=_P('LORE',LORE0),SEAT=_P('SEAT',SEAT0);
const ALT0={
 bati:{ad:'🕵 Söylentiyi izle, nöbetçiyi atlat',kos:'İz sürme 60 · 300 akçe',ok:()=>(S.beceri.izsurme||0)>=60&&S.para>=300,bedel:()=>300,m:'Bir rahipten mahzenin gizli girişini öğrendin. Nöbetçi uyurken parçayı sessizce aldın.'},
 kuzey:{ad:'💰 Tüccar loncasından satın al',kos:'İltizam/borç ağın varsa 1800, yoksa 3500 akçe',ok:()=>S.para>=ag()?1800:3500,bedel:()=>ag()?1800:3500,m:'Lonca kabzayı tapu senediyle elden çıkardı. Ağın sayesinde fiyat düştü.'},
 dogu:{ad:'🤝 Elçi yolu: ittifak hediyesi',kos:'Bir devletle ittifak ya da vasallik · nam Tanınan',ok:()=>nam()>=1&&kuller().some(k=>{const X=diplo(k);return X.ittifak||X.vasal;}),bedel:()=>0,m:'Müttefikin elçisi, mührü senin adına İsfahan’dan getirttirdi. Savaşmadan parça elinde.'}};
const ALT=_P('ALT',ALT0);
window.__g1550={ad:'Tonyukuk’un mirası',kisi:'Tonyukuk',SITE:SITE0,LORE:LORE0,SEAT:SEAT0,ALT:ALT0,teklif:TEKLIF0};
function ag(){return (S.iltizam||[]).length>0||(S.alacak||[]).length>0;}
function altOk(x){const A=ALT[x];if(!A)return false;if(x==='kuzey')return S.para>=A.bedel();return A.ok();}
function altBtn(x,mes){const A=ALT[x];if(!A)return '';return `<button class="chip" data-a="krl" data-t="v88" data-k="parcaAlt" data-g="${x}" ${!mes&&altOk(x)?'':'disabled'}>${A.ad}<small>${A.kos}</small></button>`;}
function islem(d){const s=V();const k=d.k;
 if(k==='kabul')return kabulEt();
 if(k==='red'){if(!s)return null;s.red=S.gun;gunlukYaz('Rüyadaki adamın isteğini şimdilik geri çevirdin.');return 'Kendi yolundan yürümeye karar verdin. Rüyanın sırrı evindeki Defter’de seni bekler.';}
 if(!s||!s.kabul)return null;
 if(k==='sor'){const X=d.g,kk=kuller().includes(X)?X:null;if(!kk||s.asama!==1||ogrendi(kk)||seatOf(kk)!==S.sehir||diplo(kk).d==='savas')return null;
  if(nam()<1){if(S.para<150)return null;S.para-=150;}
  s.bilgi[kk]=S.gun;itibarEkle(10);kazan('siyaset',10);gunlukYaz(`🗝 ${hukumdar(kk)} Tonyukuk hakkında konuştu.`);const m=`${hukumdar(kk)}: ${LORE[kk]}`;ilerle();return m;}
 if(k==='parcaAlt'){const x=d.g,P=SITE[x],A=ALT[x];if(!P||!A||s.asama!==2||s.parca[x]||P.c!==S.sehir||S.aktif||!altOk(x))return null;S.para-=A.bedel();s.parca[x]=S.gun;itibarEkle(25);kazan('siyaset',15);gunlukYaz(`${P.ik} ${P.ad} bulundu (savaşsız).`);const m=`${P.ik} ${A.m}`;ilerle();return m;}
 if(k==='parca'){const x=d.g,P=SITE[x];if(!P||s.asama!==2||s.parca[x]||SITE[x].c!==S.sehir||(S.can??100)<=30)return null;
  duelloBaslat({tip:'varis',ad:P.muh,hasar:P.hasar,sure:P.sure,ek:P.ek,site:x});return undefined;}
 if(k==='demir'){if(s.asama!==3||S.para<400||(CITY_EK[S.sehir].b||1)<2)return null;S.para-=400;
  const w={t:'pala',q:100,ozel:'kulkaan'};if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;s.asama=4;s.kilic=S.gun;itibarEkle(60);kazan('dovus',30);
  gunlukYaz('⚔ Tonyukuk’un kılıcını demirledin.');return '🔨 Usta üç parçayı kızgın ateşte birleştirdi. Kılıç kendiliğinden ışıldadı. Tonyukuk’un Kılıcı şimdi elinde ve kuşanmış durumda.';}
 if(k==='hak')return hakIddia();
 return null;}
function hakIddia(){const s=V();if(s.asama!==4||S.aktif)return null;const O=S.hizmet&&S.hizmet.tur!=='parali'?sahipOf(S.hizmet.lord):null,own=!!S.devlet&&mulkler().length>=3,dipL=kuller().filter(k=>krlSehirSay(k)>0&&diplo(k).ittifak);
 if(!own&&!(O&&O!=='oyuncu')&&dipL.length<2)return null;
 if(!own&&!(O&&O!=='oyuncu')){const sat=[];dipL.forEach(k=>{const X=diplo(k);X.il=clamp(X.il+30,-100,100);sat.push('🤝 '+KUL_AD[k]+' müttefik olarak mirasını tanıdı.');});kuller().forEach(k=>{if(dipL.includes(k)||krlSehirSay(k)<=0)return;const X=diplo(k);X.il=clamp(X.il+8,-100,100);});itibarEkle(450);S.para+=800;sat.push('🕊 Savaşsız, yalnız elçi ve ittifakla hakkını kabul ettirdin.');s.asama=5;s.bitti=S.gun;s.sonuc=sat;sat.forEach(x=>{gunlukYaz(x);});S.hikayeKart={varis:'son',baslik:'The Last Heir · Barışçıl Varis',satir:['Rüya sessiz; Tonyukuk elini kılıca koymuş.','“Ben de nice savaşı akılla kazandım. Kılıçsız da hükmedilirmiş, evlat.”',...sat.slice(0,4)],odul:'Ödül: itibar +450, 800 akçe.',dugme:'Hükmet'};return 'Mirasını savaşsız, ittifaklarla ilan ettin.';}
 const sat=[];let ozet;
 if(own){const P=guc();let boyun=0,savas=0;
  kuller().forEach(k=>{if(krlSehirSay(k)<=0)return;const X=diplo(k),n=krlSehirSay(k);
   if(X.ittifak){X.il=clamp(X.il+25,-100,100);sat.push(`🤝 ${KUL_AD[k]} müttefik olarak mirasını tanıdı.`);return;}
   if(P>=gucK(k)){X.d='baris';X.vasal=true;X.haraci=60+n*12;X.haraciBit=S.gun+9999;X.il=clamp(X.il+20,-100,100);boyun++;sat.push(`🏳 ${KUL_AD[k]} hükümdarı elçi gönderdi, mirasını tanıdı ve vasalın oldu (haftada ${X.haraci} akçe haraç).`);const cb=sehirBirak(k);if(cb)sat.push(`🏰 ${KUL_AD[k]}, barış armağanı olarak ${CITIES[cb].ad} şehrini sana bıraktı.`);}
   else{X.d='savas';X.bas=S.gun;X.skor=0;X.il=clamp(X.il-30,-100,100);X.haraci=0;X.ateskeBit=0;savas++;sat.push(`⚔ ${KUL_AD[k]} iddiasını tanımadı ve sana savaş ilan etti.`);}});
  try{const K=krl();Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));}catch(e){}
  itibarEkle(500);ozet=`Tonyukuk’un kılıcını kaldırıp mirasını ilan ettin. ${boyun} devlet boyun eğdi, ${savas} devlet savaş açtı.`;}
 else{const R=kuller().filter(k=>k!==O&&krlSehirSay(k)>0).sort((a,b)=>krlSehirSay(b)-krlSehirSay(a))[0];
  s.sefer=R?{o:O,r:R,kalan:Math.min(3,Math.max(1,krlSehirSay(R)-1)),son:S.gun}:null;
  S.lordIliski[S.hizmet.lord]=100;itibarEkle(400);S.para+=1500;
  sat.push(`📣 ${KUL_AD[O]} hükümdarı, Tonyukuk’un varisi adına bayrak açtı.`);if(R)sat.push(`⚔ ${KUL_AD[O]} ordusu ${KUL_AD[R]} üzerine yürüyor; üç hafta içinde sınır şehirleri el değiştirecek.`);
  if(R&&orduSay()>=20){savasBaslat({ad:KUL_AD[R]+' öncü ordusu',sayi:Math.max(30,Math.round(orduSay()*0.9))});S.savas.varis=true;sat.push('🗡 Miras sancağı altında ordunu kendin sahaya sürdün; öncü orduyla karşılaşacaksın.');}
  ozet=`Tonyukuk’un mirasını ${KUL_AD[O]} adına ilan ettin. Hükümdar ordusunu senin hakkın için seferber etti.`;}
 s.asama=5;s.bitti=S.gun;s.sonuc=sat;sat.forEach(x=>{gunlukYaz(x);});
 S.hikayeKart={varis:'son',baslik:'The Last Heir · Son Varis',satir:['Rüya bu kez sessiz. Tonyukuk dikili taşının yanında tek başına; elini kılıca koymuş.','“Gördüğüm şey bu. Bitti, evlat. Taşa yazdırdığım ad, haritada yeniden anılıyor.”',...sat.slice(0,4)],odul:'Ödül: itibar +'+(own?500:400)+(own?'':', 1500 akçe')+'.',dugme:'Hükmetmeye devam et'};
 return ozet;}
/* -------- günlük: vasal seferi -------- */
function seferAdim(f){const hedef=Object.keys(CITIES).filter(c=>sahipOf(c)===f.r);if(hedef.length<=1||f.kalan<=0)return false;
 const mer=seatOf(f.o)||Object.keys(CITIES).find(c=>sahipOf(c)===f.o);let b=hedef[0];if(mer)hedef.forEach(c=>{if(hamGun(c,mer)<hamGun(b,mer))b=c;});
 S.sahip=S.sahip||{};S.sahip[b]=f.o;f.kalan--;const m=`⚔ ${KUL_AD[f.o]} ordusu ${CITIES[b].ad} şehrini ${KUL_AD[f.r]}’dan aldı: Tonyukuk’un mirası uğruna.`;gunlukYaz(m);toast(m.slice(0,70));try{akisEkle(m,'dunya');}catch(e){}return true;}
function gunluk(){const s=V();if(!s||!s.sefer)return;const f=s.sefer;if(S.gun-f.son<6)return;f.son=S.gun;
 if(!seferAdim(f)||f.kalan<=0){gunlukYaz('🏁 Sefer tamamlandı; hükümdar sana tımar ve şeref sözü verdi.');s.sefer=null;}}
/* boyun eğen devlet sınır şehrini bırakır */
function sehirBirak(k){if(krlSehirSay(k)<3)return null;const mine=mulkler();if(!mine.length)return null;let b=null,bm=99;Object.keys(CITIES).forEach(c=>{if(sahipOf(c)!==k)return;const m=Math.min(...mine.map(x=>hamGun(c,x)));if(m<bm){bm=m;b=c;}});if(!b)return null;
 const eski=k;S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip[b]='oyuncu';S.mulk[b]={garnizon:30,vergi:'orta',huzur:50,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[b].lord};S.lordIliski[b]=100;try{lordUygula();}catch(e){}return b;}
/* -------- düello sonucu -------- */
function dSon(z,d){const s=V(),P=SITE[d.site];
 if(z){s.parca[d.site]=S.gun;itibarEkle(40);kazan('dovus',22);gunlukYaz(`${P.ik} ${P.ad} bulundu.`);const m=`${P.ik} ${P.muh} yere serildi. ${P.son}`;ilerle();return m;}
 S.can=Math.max(5,(S.can??100)-20);kazan('dovus',6);return `${P.muh} seni geri püskürttü; can −20. Hazır olduğunda yeniden dene.`;}
const _db=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='varis'){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=dSon(z,d);d.chg=fark(p);return;}return _db.apply(this,arguments);};
const _sb=savasBitir;savasBitir=function(z){const r=_sb.apply(this,arguments);try{const sv=S.savas,s=V();if(sv&&sv.varis&&s){const f=s.sefer;
  if(z==='zafer'){itibarEkle(300);S.para+=800;if(f&&f.kalan>0)seferAdim(f);sv.kayit.push('🏅 Miras sancağı altındaki zaferin hükümdarın seferini hızlandırdı: +300 itibar, +800 akçe; bir şehir daha düştü.');gunlukYaz('🏅 Miras savaşında öncü orduyu yendin.');}
  else if(f){f.kalan=Math.max(0,f.kalan-1);sv.kayit.push('Yenilgin hükümdarın seferini yavaşlattı.');}}}catch(e){if(window.console)console.error('v88 sb',e);}return r;};
/* -------- bağlantılar -------- */
BINALAR.push({k:'varis',ad:'Tonyukuk’un izi',i:'🗝',sahne:'divan'});
PANEL_YAP.varis=()=>varisHTML();
SEHIR_EK.push(c=>{const t=tileBilgi();return t?`<button class="tile" data-b="varis" ${S.aktif?'disabled':''}><span class="ti">🗝</span><b>${t.ad}</b><small>${t.alt}</small></button>`:'';});
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset&&b.dataset.t==='v88'){const d=b.dataset;const p0=snap();let m;
  if(d.k==='kabul'||d.k==='red'){S.hikayeKart=null;m=islem(d);}else m=islem(d);
  if(m===undefined){kaydet();render();return true;}if(m!==null){S.son={metin:m,chg:fark(p0)};toast(String(m).slice(0,90));}kaydet();render();return true;}return _kt(a,b);};
const _hk=hikayeKartHTML;hikayeKartHTML=function(){let h=_hk.apply(this,arguments);const K=S.hikayeKart;if(K&&K.varis){h=h.replace('Yaşlı bilge<small>rüyalarda gelen</small>',KAN+'<small>Göktürk veziri</small>');h=h.replace(/<p class="note">🎯 Yeni hedef:[\s\S]*?<\/p>/,'');
  if(K.varis==='teklif')h=h.replace(/<div class="chips">[\s\S]*?<\/div>/,`<div class="chips"><button class="go" data-a="krl" data-t="v88" data-k="kabul">⚔ Varisliği kabul et</button><button class="chip" data-a="krl" data-t="v88" data-k="red">Kendi yolumdan giderim<small>Sonra evindeki Defter’den fikrini değiştirebilirsin.</small></button></div>`);}return h;};
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){
  if(!S.varis&&S.hikayeAcildi&&S.intikam&&S.intikam.bitti){if(S.varisT==null)S.varisT=S.gun;if(S.gun-S.varisT>=4&&sakinMi())teklif();}
  gunluk();const s=V();if(s&&s.kabul&&!s.bitti)ilerle();}}catch(e){if(window.console)console.error('v88 gun',e);}return r;};
const _sa=silahAd;silahAd=function(w){if(w&&w.ozel==='kulkaan')return '⚔ Tonyukuk’un Kılıcı (kalite 100)';return _sa.apply(this,arguments);};
const _ah=aktifHedef;aktifHedef=function(){const b=_ah.apply(this,arguments);const s=V();if(!s||!s.kabul||s.bitti)return b;if(b&&b.i==='🗡')return b;
  if(s.asama===1){const k=kalanK();return {i:'🗝',m:'Tonyukuk’un izi: '+k.length+' hükümdarla daha konuş',ip:'Hükümdarın şehrine git; şehirde “Tonyukuk’un izi” kutusuna dokun.'};}
  if(s.asama===2){const x=Object.keys(SITE).filter(z=>!s.parca[z]);return {i:'🗝',m:'Kılıç parçaları: '+x.map(z=>CITIES[SITE[z].c].ad).join(', '),ip:'Şehirde “Kılıcın parçası” kutusuna dokun.'};}
  if(s.asama===3)return {i:'🔨',m:'Kılıcı büyük bir şehirde demirle',ip:'400 akçe.'};
  if(s.asama===4)return {i:'👑',m:'Mirasını ilan et',ip:'Vasalsan hükümdarın adına; devletin varsa kendi adına.'};return b;};
const _rh=rehberHTML;rehberHTML=function(){let h=_rh.apply(this,arguments);try{const s=V();
  if(s&&s.kabul){h+=`<h4>🗝 The Last Heir · Tonyukuk’un mirası</h4>`+(s.bitti?`<p class="note">Tamamlandı. ${(s.sonuc||[]).join(' ')}</p>`:'')+listeHTML();}
  else if(s&&!s.kabul)h+=`<h4>🗝 Rüyanın sırrı</h4><p class="note">Rüyandaki yaşlı adamın Göktürk veziri Bilge Tonyukuk olduğunu ve senin onun uzak torunu olduğunu öğrenebilirsin. İsteğe bağlı bir görev; kabul etmeden de oynayabilirsin.</p><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="kabul">⚔ Varisliği kabul et</button></div>`;}catch(e){}return h;};
window.__v88={teklif,islem,ilerle};
})();
/* ================= ADIM 92: AÇILIŞ SİNEMATİĞİ (Türkçe altyazı) ================= */
(function(){
if(window.__sn90)return;window.__sn90=1;
const gercek=()=>{try{return typeof document!=='undefined'&&document.body&&document.createElement&&typeof navigator!=='undefined'&&!/Node\.js/.test(navigator.userAgent||'');}catch(e){return false;}};
const f=n=>(+n).toFixed(1);
const SKY=(id,a)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${a.map((c,i)=>`<stop offset="${f(i/(a.length-1))}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const STARS=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*79+13)%360}" cy="${(i*41+7)%300}" r="${i%8?0.6:1.3}" fill="#fff6dc" class="sn-tw" style="animation-delay:-${(i%9)*.4}s"/>`).join('');
const KULE=(x,w,h,r,b,c)=>`<rect x="${x}" y="${b-h}" width="${w}" height="${h}" fill="${c}"/>${Array.from({length:Math.max(2,Math.floor(w/6))},(_,i)=>`<rect x="${f(x+i*(w/Math.max(2,Math.floor(w/6)))+.6)}" y="${b-h-3}" width="${f(w/Math.max(2,Math.floor(w/6))-1.4)}" height="4" fill="${c}"/>`).join('')}${r?`<path d="M${x-2} ${b-h}L${f(x+w/2)} ${b-h-r}L${x+w+2} ${b-h}Z" fill="${c}"/>`:''}<rect x="${f(x+w/2-1.2)}" y="${b-h*0.7}" width="2.4" height="5" rx="1.1" fill="#ffb24a" class="sn-fl" style="animation-delay:${(x%7)*.3}s"/>`;
const CAM=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="sn-walk" style="animation-delay:${d}s"><path d="M0 0q-4-14 6-17q10-3 22 0q10 3 12 14l-3 2q-2-10-9-10H8q-4 0-4 11z" fill="#0b0608"/><ellipse cx="20" cy="-18" rx="14" ry="6.5" fill="#0b0608"/><circle cx="24" cy="-25" r="5" fill="#0b0608"/><path d="M36-18q8-10 14-12l2 3q-6 4-10 14z" fill="#0b0608"/><path d="M6-4V8M12-4V8M28-4V8M34-4V8" stroke="#0b0608" stroke-width="2.4"/><path d="M18-26q4-12 8-6l-2 8z" fill="#2a1a22"/></g></g>`;
const LAB=P=>{let o='';[['istanbul','İstanbul'],['venedik','Venedik'],['viyana','Viyana'],['moskova','Moskova'],['tebriz','Tebriz'],['kahire','Kahire'],['bahcesaray','Bahçesaray']].forEach(([c,a],i)=>{if(!CITIES[c])return;const p=P(c);o+=`<text x="${p[0]}" y="${+p[1]-10}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffe9b0" stroke="#000" stroke-width="3" paint-order="stroke" class="sn-baslik" style="animation-delay:${.6+i*.7}s;font-family:Georgia,serif">${a}</text>`;});return o;};
const SCx=()=>{try{const z=window.DONEM.al().sinema;if(z)return z;}catch(e){}return SC0;};
const oksuz8=()=>{try{const K=(window.KOKEN||[]).find(x=>x.k===S.koken);return !!(K&&K.oksuz);}catch(e){return false;}};
const SC0=[
/* 1 — savaş salonu */
{dur:7500,t:()=>'1550. Kanunî Sultan Süleyman’ın çağı. Üç kıtaya yayılan bir imparatorluk, dünyanın kaderini çiziyor.',
 svg:()=>{const h=window.__g9HERO?window.__g9HERO().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,''):'<rect width="360" height="640" fill="#0b1824"/>';return `<svg x="0" y="0" width="360" height="640" viewBox="0 0 360 780" preserveAspectRatio="xMidYMid slice">${h}</svg>`;}},
/* 2 — harita */
{dur:7500,t:()=>'Doğuda Safevîler, kuzeyde Moskova, batıda Habsburglar ve Venedik. Herkes aynı haritada, herkes bir adım önde.',
 svg:()=>{const ks=Object.keys(CITIES),lo=ks.map(c=>CITIES[c].lon),la=ks.map(c=>CITIES[c].lat),x0=Math.min(...lo),x1=Math.max(...lo),y0=Math.min(...la),y1=Math.max(...la);const P=c=>[f(24+(CITIES[c].lon-x0)/(x1-x0)*312),f(560-(CITIES[c].lat-y0)/(y1-y0)*400)];
  let yol='';try{(ROADS||[]).forEach((r,i)=>{if(!CITIES[r[0]]||!CITIES[r[1]])return;const a=P(r[0]),b=P(r[1]);yol+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#d9a441" stroke-width="1" stroke-dasharray="3 4" opacity=".55" class="sn-dash" style="animation-delay:-${(i%8)*.5}s"/>`;});}catch(e){}
  const nok=ks.map((c,i)=>{const p=P(c);return `<circle cx="${p[0]}" cy="${p[1]}" r="${i%5?2.2:3.4}" fill="#ffd27a" class="sn-pulse" style="animation-delay:-${(i%7)*.4}s"/><circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ffb24a" opacity=".12"/>`;}).join('')+LAB(P);
  return `<defs><radialGradient id="a2" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#3a2810"/><stop offset="1" stop-color="#0c0804"/></radialGradient></defs><rect width="360" height="640" fill="url(#a2)"/><g opacity=".55"><circle cx="180" cy="320" r="150" fill="none" stroke="#7a5414" stroke-width=".8"/><circle cx="180" cy="320" r="110" fill="none" stroke="#7a5414" stroke-width=".5" stroke-dasharray="2 5"/></g>${yol}${nok}<text x="180" y="610" text-anchor="middle" font-family="Cinzel,serif" font-size="30" fill="#d9a441" opacity=".85" letter-spacing="8">MDL</text>`;}},
/* 3 — liman */
{dur:6500,t:()=>'Akdeniz’de kadırgalar, Atlas’ta Portekiz ve İspanya gemileri. Ticaret yolları yeniden çiziliyor.',
 svg:()=>`<defs>${SKY('a3',['#2a1a3a','#8a3a4a','#e8784a','#ffc880'])}${SKY('a3w',['#e8784a','#3a1a2c','#0a0610'])}</defs><rect width="360" height="640" fill="url(#a3)"/><circle cx="250" cy="330" r="46" fill="#fff0b8" opacity=".95"/><circle cx="250" cy="330" r="110" fill="#ffd080" opacity=".18" class="sn-glow"/><path d="M0 400h360v240H0z" fill="url(#a3w)"/>${KULE(10,22,70,14,402,'#140a14')}${KULE(40,30,100,22,402,'#140a14')}${KULE(300,26,86,18,402,'#140a14')}<rect x="0" y="396" width="360" height="8" fill="#140a14"/>
 <g class="sn-bob"><path d="M70 450q60 16 130 0l-14 26q-52 10-102 0z" fill="#0c0608"/><path d="M135 450V352M110 450V380" stroke="#0c0608" stroke-width="2.4"/><path d="M135 376q42 30 6 80h-48q-20-40 14-80z" fill="#f0dcc0" opacity=".85"/><path d="M110 404q-26 22-8 52h28q6-30-20-52z" fill="#e8c8a0" opacity=".8"/></g>
 <g class="sn-bob" style="animation-delay:-1.4s"><path d="M220 540q44 12 100 0l-12 20q-40 8-78 0z" fill="#0c0608"/><path d="M270 540V470" stroke="#0c0608" stroke-width="2"/><path d="M270 474q30 18 4 56h-34q-14-30 18-56z" fill="#e0b890" opacity=".85"/></g>
 <g class="sn-wave"><path d="M-40 520q40-10 80 0t80 0t80 0t80 0t80 0t80 0V560H-40z" fill="#0c0610" opacity=".55"/></g><g class="sn-wave2"><path d="M-40 580q40-10 80 0t80 0t80 0t80 0t80 0t80 0V640H-40z" fill="#07040a" opacity=".8"/></g>
 ${[0,1,2].map(i=>`<path d="M${60+i*70} ${240+i*20}q6-8 12 0q6-8 12 0" stroke="#140a14" stroke-width="1.4" fill="none" class="sn-gull" style="animation-delay:-${i*1.6}s"/>`).join('')}`},
/* 4 — kervan */
{dur:6000,t:()=>'Ama bu büyük satranç tahtasında senin adın yok. '+(oksuz8()?'Sen kimsesiz bir çocuksun.':'Sen küçük bir evin çocuğusun.'),
 svg:()=>`<defs>${SKY('a4',['#1c1030','#6a2a4a','#d8683a','#ffb060'])}</defs><rect width="360" height="640" fill="url(#a4)"/>${STARS(24)}<circle cx="180" cy="400" r="64" fill="#ffe0a0" opacity=".9"/><circle cx="180" cy="400" r="150" fill="#ff9a50" opacity=".2" class="sn-glow"/><path d="M0 430q90-40 180-8t180-14V640H0z" fill="#3a1a28"/><path d="M0 470q110-34 220-4t140-8V640H0z" fill="#220f1a"/><path d="M0 520q130-30 260-4l100-6V640H0z" fill="#12080e"/>${CAM(30,452,1.2,0)}${CAM(130,460,1.25,.4)}${CAM(230,452,1.2,.8)}<g class="sn-dust">${Array.from({length:16},(_,i)=>`<circle cx="${(i*29)%360}" cy="${520+(i*7)%40}" r="${1+(i%3)}" fill="#c89a70" opacity=".25"/>`).join('')}</g>`},
/* 5 — yalnız figür */
{dur:6500,t:()=>`Adın tarihe yazılmadı. Henüz. Sen, ${S&&S.ad?S.ad:'yolcu'}, ${oksuz8()?'kimsesiz bir gölgesin':'kimsenin tanımadığı bir yolcusun'}.`,
 svg:()=>`<defs>${SKY('a5',['#04050c','#0e1030','#2a1838','#4a2030'])}</defs><rect width="360" height="640" fill="url(#a5)"/>${STARS(90)}<path d="M0 420q80-30 160-10t200-30V640H0z" fill="#0a0810"/><g opacity=".9">${[60,120,200,260,310].map((x,i)=>`<rect x="${x}" y="${392-(i%3)*6}" width="${20+(i%2)*8}" height="${22+(i%3)*5}" fill="#06040a"/><path d="M${x-2} ${392-(i%3)*6}L${x+12} ${376-(i%3)*6}L${x+24+(i%2)*8} ${392-(i%3)*6}Z" fill="#06040a"/><rect x="${x+6}" y="${402-(i%3)*6}" width="3" height="5" fill="#ff9a3a" class="sn-fl" style="animation-delay:${i*.3}s"/>`).join('')}</g><ellipse cx="190" cy="426" rx="90" ry="6" fill="#ff7a3a" opacity=".12" class="sn-glow"/><path d="M0 520q100-40 200-20t160-30V640H0z" fill="#050308"/>
 <g transform="translate(180 512) scale(1.3)"><g class="sn-cloak"><ellipse cx="0" cy="2" rx="22" ry="4" fill="#000" opacity=".5"/><path d="M-18 0Q-20-40-6-62Q0-72 6-62Q20-40 18 0Z" fill="#0b0810"/><path d="M-8-62Q0-80 8-62Q0-52-8-62Z" fill="#0b0810"/><path d="M14-40q26 10 40-4q-10 18-34 22z" fill="#0b0810" class="sn-flag"/></g></g>${Array.from({length:26},(_,i)=>`<circle cx="${(i*47+9)%360}" cy="${430+(i*19)%190}" r="${.8+(i%3)*.5}" fill="#ffb24a" class="sn-up" style="animation-delay:-${(i%10)*.8}s"/>`).join('')}`},
/* 6 — taht */
{dur:7000,t:()=>'Bu dünyada ya külden bir taç giyeceksin, ya da gölgede kalacaksın.',
 svg:()=>`<defs>${SKY('a6',['#0a0610','#1a0e1c','#2a1410'])}<linearGradient id="a6l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd88a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/></linearGradient><linearGradient id="a6g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#7a5414"/></linearGradient></defs><rect width="360" height="640" fill="url(#a6)"/>${[0,1,2].map(i=>`<path d="M${30+i*110} 520V220q0-70 50-70t50 70V520z" fill="#07040a" stroke="#2a1a22" stroke-width="3"/>`).join('')}<path d="M150 0L90 560H270L210 0z" fill="url(#a6l)" class="sn-glow"/><path d="M0 540h360V640H0z" fill="#07040a"/>
 <path d="M70 140q20 90-10 200M300 140q-20 90 10 200" stroke="#8a1f2e" stroke-width="18" fill="none" opacity=".8" class="sn-flag"/>
 <g transform="translate(180 520)"><path d="M-46 0V-120Q-46-170 0-176Q46-170 46-120V0z" fill="#0a0508" stroke="url(#a6g)" stroke-width="3"/><rect x="-62" y="-70" width="16" height="70" fill="#0a0508" stroke="url(#a6g)" stroke-width="2"/><rect x="46" y="-70" width="16" height="70" fill="#0a0508" stroke="url(#a6g)" stroke-width="2"/><rect x="-46" y="-56" width="92" height="22" fill="#1a0a10" stroke="url(#a6g)" stroke-width="2"/></g>
 <g class="sn-float" transform="translate(180 300)"><path d="M-34 24L-30-10 -14 6 0-22 14 6 30-10 34 24z" fill="url(#a6g)" stroke="#5a3a0a" stroke-width="1.4" stroke-linejoin="round"/><rect x="-34" y="24" width="68" height="10" rx="3" fill="url(#a6g)" stroke="#5a3a0a"/><circle cx="0" cy="29" r="3.4" fill="#e04a4a"/><circle cx="-16" cy="29" r="2.4" fill="#4fe0c0"/><circle cx="16" cy="29" r="2.4" fill="#4fe0c0"/></g>${Array.from({length:18},(_,i)=>`<circle cx="${160+(i*7)%50}" cy="${340+(i*9)%120}" r="${.8+(i%3)*.6}" fill="#c8b8a0" class="sn-ash" style="animation-delay:-${(i%9)*.45}s"/>`).join('')}`},
/* 7 — logo */
{dur:6500,t:()=>'The Last Heir. Hoş geldin.',son:true,
 svg:()=>`<rect width="360" height="640" fill="#050308"/>${Array.from({length:40},(_,i)=>`<circle cx="${(i*53+11)%360}" cy="${300+(i*19)%340}" r="${.8+(i%3)*.5}" fill="${i%3?'#ffb24a':'#ffe08a'}" class="sn-up" style="animation-delay:-${(i%10)*.8}s"/>`).join('')}<g transform="translate(117 220) scale(1.4)">${window.__lgEMB||''}</g><text x="180" y="400" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="34" fill="#f2d27a" letter-spacing="2" class="sn-baslik">The Last Heir</text><text x="180" y="438" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="11" fill="#e8c25a" letter-spacing="1" class="sn-baslik" style="animation-delay:.5s">Rise from nothing. Rule everything.</text>`}];
const CSS=`#sinema{position:fixed;inset:0;z-index:99999;background:#000;overflow:hidden;touch-action:manipulation;font-family:'Cormorant Garamond',Georgia,serif}
#sinema .snk{position:absolute;inset:-6%;opacity:0;transition:opacity 1.1s ease}#sinema .snk.on{opacity:1}#sinema .snk svg{width:100%;height:100%;display:block}
#sinema .snk.on svg{animation:snkb 9s ease-in-out forwards}@keyframes snkb{from{transform:scale(1) translate(0,0) rotate(0)}to{transform:scale(1.2) translate(-2.2%,-1.6%) rotate(.6deg)}}
#sinema .snk.z2.on svg{animation-name:snkb2}@keyframes snkb2{from{transform:scale(1.12) translate(1.5%,0)}to{transform:scale(1) translate(0,0)}}
#sinema .snvig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.75));pointer-events:none}
#sinema .snbar{position:absolute;left:0;right:0;height:11%;background:#000;z-index:3}#sinema .snbar.snu{top:0}#sinema .snbar.snd{bottom:0}
#sinema .snalt{position:absolute;left:5%;right:5%;bottom:14%;text-align:center;color:#f8ecd0;font-size:22px;line-height:1.35;text-shadow:0 2px 8px #000,0 0 18px #000;z-index:4;min-height:58px;opacity:0;transition:opacity .6s}#sinema .snalt.on{opacity:1}
#sinema .snatla{position:absolute;top:calc(11% + 8px);right:12px;z-index:5;background:rgba(10,6,4,.6);color:#e8c25a;border:1px solid rgba(217,164,65,.6);border-radius:18px;padding:7px 14px;font-size:15px}
#sinema .snses{position:absolute;top:calc(11% + 8px);left:12px;z-index:5;background:rgba(10,6,4,.6);color:#e8c25a;border:1px solid rgba(217,164,65,.6);border-radius:18px;padding:7px 12px;font-size:15px}
#sinema .snson{position:absolute;left:0;right:0;bottom:6%;text-align:center;z-index:5;opacity:0;transition:opacity .8s}#sinema .snson.on{opacity:1}
.sn-tw{animation:sntw 3s ease-in-out infinite}@keyframes sntw{0%,100%{opacity:.25}50%{opacity:1}}
.sn-fl{animation:snfl 1.2s ease-in-out infinite alternate}@keyframes snfl{from{opacity:.4}to{opacity:1}}
.sn-glow{animation:sngl 5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes sngl{from{opacity:.7;transform:scale(.96)}to{opacity:1;transform:scale(1.05)}}
.sn-mist{animation:snmist 14s ease-in-out infinite alternate}@keyframes snmist{from{transform:translateX(-26px)}to{transform:translateX(40px)}}
.sn-up{animation:snup 9s linear infinite;transform-box:fill-box}@keyframes snup{0%{opacity:0;transform:translate(0,0)}15%{opacity:.9}100%{opacity:0;transform:translate(14px,-140px)}}
.sn-dash{animation:sndash 4s linear infinite}@keyframes sndash{to{stroke-dashoffset:-28}}
.sn-pulse{animation:snpl 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes snpl{50%{transform:scale(1.6);opacity:.6}}
.sn-bob{animation:snbob 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes snbob{50%{transform:translateY(-5px) rotate(-1.2deg)}}
.sn-wave{animation:snwv 7s linear infinite}@keyframes snwv{to{transform:translateX(-80px)}}.sn-wave2{animation:snwv 5s linear infinite reverse}
.sn-gull{animation:sngull 9s linear infinite}@keyframes sngull{from{transform:translateX(-40px)}to{transform:translateX(420px)}}
.sn-walk{animation:snwk 1.1s ease-in-out infinite;transform-box:fill-box}@keyframes snwk{50%{transform:translateY(-2px)}}
.sn-dust{animation:sndu 4s ease-in-out infinite alternate}@keyframes sndu{to{transform:translateX(30px)}}
.sn-cloak{animation:sncl 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes sncl{to{transform:rotate(1.5deg)}}
.sn-flag{animation:snfg 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0 50%}@keyframes snfg{from{transform:skewY(-4deg)}to{transform:skewY(5deg)}}
.sn-float{animation:snfloat 3.2s ease-in-out infinite}@keyframes snfloat{50%{transform:translate(180px,296px)}}
.sn-ash{animation:snash 5s ease-in infinite;transform-box:fill-box}@keyframes snash{0%{opacity:0;transform:translateY(0)}25%{opacity:.9}100%{opacity:0;transform:translate(8px,120px)}}
.sngrain{position:absolute;inset:-10%;z-index:2;opacity:.16;pointer-events:none;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");animation:sngr .5s steps(5) infinite}@keyframes sngr{0%{transform:translate(0,0)}20%{transform:translate(-4%,3%)}40%{transform:translate(3%,-4%)}60%{transform:translate(-3%,-2%)}80%{transform:translate(4%,4%)}100%{transform:translate(0,0)}}
#sinema .snrays{position:absolute;inset:-30%;z-index:2;pointer-events:none;mix-blend-mode:screen;opacity:.5;background:repeating-conic-gradient(from 200deg at 78% -8%,rgba(255,226,160,.0) 0deg,rgba(255,226,160,.16) 3deg,rgba(255,226,160,0) 7deg);animation:snray 14s ease-in-out infinite alternate}@keyframes snray{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}
#sinema .snflash{position:absolute;inset:0;z-index:6;background:#fff4d8;opacity:0;pointer-events:none}#sinema.snslam .snflash{animation:snfl2 1.1s ease-out}@keyframes snfl2{0%{opacity:.95}100%{opacity:0}}
#sinema.snslam .snk{animation:snshake .5s linear 2}@keyframes snshake{0%,100%{transform:translate(0,0)}25%{transform:translate(-5px,3px)}50%{transform:translate(4px,-4px)}75%{transform:translate(-3px,-2px)}}
.sn-baslik{opacity:0;animation:snbs 2s ease forwards}@keyframes snbs{to{opacity:1}}`;
let run=false;

/* ---- görsellerden yapılmış açılış videosu (sinema/acilis.mp4); oynatılamazsa eski çizim sahnelere döner ---- */
const VYZ=[{"s": 0.4, "k": "alt", "t": "Her hikâye bir kıvılcımla başlar.", "e": 4.9, "d": 2.9}, {"s": 5.2, "k": "alt", "t": "Yüzyıllardır kâtipler kralların adını yazdı.\nFetihlerini, taçlarını, zaferlerini.", "e": 13.07, "d": 6.8}, {"s": 13.37, "k": "alt", "t": "Ama bazen kalemden tek bir damla düşer…\nve kimsenin beklemediği bir hikâye başlar.", "e": 21.4, "d": 6.9}, {"s": 21.7, "k": "ust", "t": "On altıncı yüzyıl.", "e": 25.4, "d": 1.4}, {"s": 25.7, "k": "alt", "t": "Dünya, kenarları yanmış bir parşömendi.\nHerkes onu yeniden çizmek istiyordu.", "e": 32.38, "d": 5.6}, {"s": 32.68, "k": "alt", "t": "Zambaklar, kanatlı aslan, hilal,\nçift başlı kartal, güneşli aslan…", "e": 39.42, "d": 5.6}, {"s": 39.72, "k": "alt", "t": "Hepsi aynı haritaya bakıyor,\nhepsi ondan biraz daha fazlasını istiyordu.", "e": 45.8, "d": 5.0}, {"s": 46.1, "k": "alt", "t": "Krallar sınırları çiziyor,\ntüccarlar yolları,\nkorsanlar denizleri paylaşıyordu.", "e": 52.79, "d": 5.6}, {"s": 53.09, "k": "alt", "t": "Bu büyük bir oyundu.\nTaşlar tahttı, hamleler savaştı.", "e": 58.73, "d": 4.5}, {"s": 59.03, "k": "alt", "t": "Oyunu oynayan eller,\ndüşen piyonların adını bile bilmezdi.", "e": 63.97, "d": 3.8}, {"s": 64.27, "k": "alt", "t": "Denizler bile paylaşılamıyordu.", "e": 69.67, "d": 2.6}, {"s": 69.97, "k": "alt", "t": "Bir top sesiyle bir sancak dalgalara gömülürdü…", "e": 74.55, "d": 3.5}, {"s": 74.85, "k": "alt", "t": "ve kimse batan gemideki\nkürekçiyi hatırlamazdı.", "e": 79.79, "d": 3.8}, {"s": 80.09, "k": "alt", "t": "Ama haritanın bir köşesinde,\nhiçbir kâtibin yazmaya değer bulmadığı\nküçük bir köy vardı.", "e": 88.09, "d": 6.5}, {"s": 88.39, "k": "alt", "t": "Bir ev. Bir ocak. Bir aile.", "e": 94.59, "d": 3.4}, {"s": 94.89, "k": "alt", "t": "Kralların gölgesinde,\nkimseye dokunmadan yaşayan.", "e": 99.86, "d": 3.9}, {"s": 100.16, "k": "alt", "t": "Ta ki o geceye kadar.", "e": 116.16, "d": 2.4}],VSURE=124.65,VKAYIT=18,VBAS=116.96,VSON="Bu… o köyden sağ çıkan son varisin hikâyesi.";
const KES=99.6;/* 99.8'de gece baskını sahnesi başlar */
const oksuzMu=()=>{try{const K=(window.KOKEN||[]).find(x=>x.k===S.koken);return !!(K&&K.oksuz);}catch(e){return false;}};
const IZ='ta_acilis';const izlendi=()=>{try{return localStorage.getItem(IZ)==='1';}catch(e){return false;}};const izle=()=>{try{localStorage.setItem(IZ,'1');}catch(e){}};
const VCSS=`#sinema.snvid{position:fixed;inset:0;left:0;top:0;right:0;bottom:0;max-width:none;margin:0;padding:0;transform:none;z-index:9999;background:#000;overflow:hidden}
#sinema.snvid video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
.vyz{position:absolute;left:6%;right:6%;text-align:center;z-index:4;opacity:0;transition:opacity .7s ease;pointer-events:none;white-space:pre-line;font-family:Georgia,'Times New Roman',serif}
.vyz.on{opacity:1}
.vyz.vk-alt{bottom:20%;color:#f6ead0;font-size:22px;line-height:1.4;text-shadow:0 2px 6px #000,0 0 16px #000;background:radial-gradient(ellipse at center,rgba(8,5,2,.55),rgba(8,5,2,0) 70%);padding:10px 4px}
.vyz.vk-ust{bottom:24%;color:#f3e2b8;font-size:34px;letter-spacing:1px;text-shadow:0 2px 10px #000}
.vyz.vk-ad{top:22%;color:#f6dc9a;font-size:32px;font-weight:bold;letter-spacing:2px;text-shadow:0 2px 0 #1a0f06,0 0 14px #000}
.vbas{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 1.4s ease;pointer-events:none;flex-direction:column;gap:10px}
.vbas.on{opacity:1}
.vbas b{font-family:Georgia,serif;color:#e8c25a;font-size:38px;letter-spacing:5px;text-shadow:0 0 22px rgba(217,164,65,.5)}
.vbas i{font-family:Georgia,serif;color:#cdb68a;font-size:15px;letter-spacing:2px;font-style:normal}
.voyna{position:absolute;inset:0;z-index:7;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55)}
#sinema.snvid .snatla,#sinema.snvid .snses{position:absolute;z-index:8;background:rgba(10,6,4,.6);color:#e8c25a;border:1px solid rgba(217,164,65,.6);border-radius:18px;padding:7px 14px;font-size:15px}
#sinema.snvid .snatla{right:12px;top:14px;font-size:17px;padding:9px 18px;background:rgba(10,6,4,.75);border-color:rgba(232,194,90,.9)}#sinema.snvid .snses{left:12px}
.voyna button{background:rgba(10,6,4,.8);color:#e8c25a;border:1px solid rgba(217,164,65,.7);border-radius:30px;padding:14px 26px;font-size:19px}`;
function videoBaslat(){
 const v0=document.createElement('video');if(!v0.canPlayType||!v0.canPlayType('video/mp4'))return false;
 run=true;const st=document.createElement('style');st.id='sinemaCss';st.textContent=VCSS;document.head.appendChild(st);
 const ov=document.createElement('div');ov.id='sinema';ov.className='snvid';
 ov.innerHTML=`<video id="snVid" playsinline webkit-playsinline preload="auto" src="sinema/acilis.mp4"></video>${VYZ.map((y,i)=>`<div class="vyz vk-${y.k}" id="vy${i}"></div>`).join('')}<div class="vbas" id="vBas"><img src="kart/logo_agac.png" alt="The Last Heir" style="width:52%;max-width:240px;filter:drop-shadow(0 0 24px rgba(255,180,90,.35))"></div><div class="voyna" id="vOyna"><button>▶ Başlat</button></div><button class="snatla" id="snAtla">Geç ⏭</button><button class="snses" id="snAnl" style="top:14px">🗣 Anlatıcı</button>`;
 document.body.appendChild(ov);
 const v=ov.querySelector('#snVid');let bitti=false,rf=0,son=false,yedek=false;
 /* anlatıcı: cihazın Türkçe sesi */
 const SS=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';let anl=!VKAYIT&&SS&&!(typeof CFG!=='undefined'&&CFG&&(CFG.ses===false||CFG.anlatici===false)),ses0=null,okunan={};
 const sesSec=()=>{if(ses0||!SS)return ses0;try{const L=(speechSynthesis.getVoices()||[]).filter(x=>/^tr/i.test(x.lang));const puan=x=>(/premium|enhanced|geli|neural|natural/i.test(x.name)?4:0)+(/yelda|google|microsoft/i.test(x.name)?2:0)+(x.localService?1:0);L.sort((a,b)=>puan(b)-puan(a));ses0=L[0]||null;}catch(e){}return ses0;};
 const oku=(m,bit)=>{if(!anl||!SS){if(bit)setTimeout(bit,2500);return;}try{const u=new SpeechSynthesisUtterance(m.replace(/\n/g,' '));u.lang='tr-TR';const x=sesSec();if(x)u.voice=x;u.rate=.86;u.pitch=.82;u.volume=1;
  u.onstart=()=>{try{v.volume=.45;}catch(e){}};u.onend=()=>{try{v.volume=1;}catch(e){}if(bit)bit();};u.onerror=()=>{try{v.volume=1;}catch(e){}if(bit)bit();};speechSynthesis.speak(u);}catch(e){if(bit)bit();}};
 try{if(SS){speechSynthesis.cancel();speechSynthesis.getVoices();const u0=new SpeechSynthesisUtterance(' ');u0.volume=0;speechSynthesis.speak(u0);}}catch(e){}
 VYZ.forEach((y,i)=>{ov.querySelector('#vy'+i).textContent=y.t;});
 const sonlandir=()=>{if(bitti)return;bitti=true;cancelAnimationFrame(rf);try{v.pause();}catch(e){}try{if(SS)speechSynthesis.cancel();}catch(e){}
  ov.style.transition='opacity .9s';ov.style.opacity='0';setTimeout(()=>{ov.remove();const s=document.getElementById('sinemaCss');if(s)s.remove();run=false;if(S){S.sinemaGoruldu=true;try{kaydet();}catch(e){}render();window.scrollTo(0,0);}},950);};
 const baslik=()=>{if(son||bitti)return;son=true;ov.querySelector('#vBas').classList.add('on');if(VKAYIT){setTimeout(sonlandir,(VSURE-VBAS+4)*1000);return;}try{window.__ses95&&window.__ses95.tekCal&&window.__ses95.tekCal('davul');}catch(e){}let k=false;const kap=()=>{if(k)return;k=true;setTimeout(sonlandir,1400);};setTimeout(()=>oku(VSON,kap),900);setTimeout(kap,9000);};
 const tik=()=>{if(bitti)return;const t=v.currentTime||0;VYZ.forEach((y,i)=>{const e=ov.querySelector('#vy'+i);const a=t>=y.s&&t<y.e;if(a!==e.classList.contains('on'))e.classList.toggle('on',a);if(a&&y.k!=='ad'&&!okunan[i]){okunan[i]=1;oku(y.t);}});
  if(!oksuzMu()&&t>=KES&&!son){/* ailesi yaşayan karaktere köy baskını (öksüz hikâyesi) gösterilmez: aile sahnesinde biter */
   son=true;try{v.pause();}catch(e){}try{if(SS)speechSynthesis.cancel();}catch(e){}VYZ.forEach((y,i)=>{const e=ov.querySelector('#vy'+i);if(e)e.classList.remove('on');});
   ov.querySelector('#vBas').classList.add('on');try{window.__ses95&&window.__ses95.tekCal&&window.__ses95.tekCal('davul');}catch(e){}setTimeout(sonlandir,4200);return;}
  if(t>=VBAS)baslik();rf=requestAnimationFrame(tik);};
 const geri=()=>{if(bitti||yedek)return;yedek=true;bitti=true;cancelAnimationFrame(rf);ov.remove();const s=document.getElementById('sinemaCss');if(s)s.remove();run=false;window.__snVidYok=1;window.__snTekrar=1;try{baslat();}catch(e){}};
 v.addEventListener('ended',()=>{baslik();setTimeout(sonlandir,1200);});v.addEventListener('error',geri);
 const oyna=()=>{try{v.muted=(typeof CFG!=='undefined'&&CFG&&CFG.ses===false);const p=v.play();if(p&&p.catch)p.catch(()=>{const b=ov.querySelector('#vOyna');b.style.display='flex';b.onclick=()=>{b.style.display='none';v.play().catch(()=>{v.muted=true;v.play().catch(geri);});};});}catch(e){geri();}};
 ov.querySelector('#snAtla').onclick=sonlandir;
 const ab=ov.querySelector('#snAnl');const abY=()=>{ab.textContent=anl?'🗣 Anlatıcı':'🔇 Anlatıcı';ab.style.opacity=anl?1:.6;};if(!SS||VKAYIT)ab.style.display='none';abY();ab.onclick=()=>{anl=!anl;try{if(typeof CFG!=='undefined'&&CFG){CFG.anlatici=anl;}}catch(e){}if(!anl){try{speechSynthesis.cancel();v.volume=1;}catch(e){}}abY();};
 oyna();rf=requestAnimationFrame(tik);
 setTimeout(()=>{if(!bitti&&v.readyState===0&&!v.error)ov.querySelector('#vOyna').style.display='flex';},6000);
 setTimeout(()=>{if(!bitti&&v.readyState<2&&(v.currentTime||0)<0.1)geri();},14000);
 return true;}
function baslat(){if(run||!gercek()||!S||S.ekran!=='oyun'||S.gun!==0||(S.sinemaGoruldu&&!window.__snTekrar)||(typeof CFG!=='undefined'&&CFG&&CFG.sinema===false))return;
 S.sinemaGoruldu=true;window.__snTekrar=0;window.__snZorla=0;izle();
 if(!window.__snVidYok&&videoBaslat())return;
 run=true;const st=document.createElement('style');st.id='sinemaCss';st.textContent=CSS;document.head.appendChild(st);
 const ov=document.createElement('div');ov.id='sinema';ov.innerHTML=`<div class="snk" id="sk0"></div><div class="snk" id="sk1"></div><div class="snrays"></div><div class="sngrain"></div><div class="snvig"></div><div class="snflash" id="snFl"></div><div class="snbar snu"></div><div class="snbar snd"></div><div class="snalt" id="snAlt"></div><button class="snatla" id="snAtla">Atla ⏭</button>`;
 document.body.appendChild(ov);
 let ses=true,i=-1,bitti=false,tm=null,ad=null;const tts=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
 try{const AC=null;if(AC){const c=new AC(),g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;g.gain.value=0;g.gain.linearRampToValueAtTime(.05,c.currentTime+3);lp.connect(g);g.connect(c.destination);[55,82.4,110.2].forEach((fr,k)=>{const o=c.createOscillator();o.type=k?'sine':'triangle';o.frequency.value=fr;o.connect(lp);o.start();});ad={c,g};}}catch(e){}
 const sonlandir=()=>{if(bitti)return;bitti=true;clearTimeout(tm);try{if(tts)speechSynthesis.cancel();}catch(e){}try{if(ad){ad.g.gain.linearRampToValueAtTime(0,ad.c.currentTime+.8);setTimeout(()=>{try{ad.c.close();}catch(e){}},1000);}}catch(e){}
  ov.style.transition='opacity .9s';ov.style.opacity='0';setTimeout(()=>{ov.remove();const s=document.getElementById('sinemaCss');if(s)s.remove();run=false;if(S){S.sinemaGoruldu=true;try{kaydet();}catch(e){}render();window.scrollTo(0,0);}},950);};
 const konus=m=>{return;try{if(!tts||!ses)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';const v=(speechSynthesis.getVoices()||[]).filter(x=>/^tr/i.test(x.lang));if(v.length)u.voice=v[0];u.rate=.88;u.pitch=.85;u.volume=1;speechSynthesis.speak(u);}catch(e){}};
 const davul=(g)=>{try{if(!ad||(typeof CFG!=='undefined'&&CFG&&CFG.ses===false))return;const c=ad.c,o=c.createOscillator(),e=c.createGain();o.type='sine';o.frequency.setValueAtTime(g?90:70,c.currentTime);o.frequency.exponentialRampToValueAtTime(28,c.currentTime+.55);e.gain.setValueAtTime(g?.9:.5,c.currentTime);e.gain.exponentialRampToValueAtTime(.001,c.currentTime+(g?1.6:.7));o.connect(e);e.connect(c.destination);o.start();o.stop(c.currentTime+1.7);}catch(e){}};
 const sahne=()=>{if(bitti)return;i++;if(i>=SCx().length){sonlandir();return;}const D=SCx()[i],k=document.getElementById('sk'+(i%2)),o=document.getElementById('sk'+((i+1)%2));
  k.innerHTML=`<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">${D.svg()}</svg>`;k.className='snk '+(i%2?'z2 ':'')+'on';if(o)o.className='snk';davul(!!D.son);if(D.son){ov.classList.add('snslam');}
  const a=document.getElementById('snAlt');a.classList.remove('on');setTimeout(()=>{if(bitti)return;a.textContent=D.t();a.classList.add('on');konus(D.t());},700);
  clearTimeout(tm);tm=setTimeout(sahne,D.dur+(D.son?2500:0));};
 document.getElementById('snAtla').onclick=sonlandir;
 try{if(tts&&speechSynthesis.getVoices)speechSynthesis.getVoices();}catch(e){}
 sahne();}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{baslat();}catch(e){if(window.console)console.error('sn90',e);run=false;}return r;};
window.__acilisIzle=function(){try{window.__snZorla=1;delete window.__snVidYok;S.sinemaGoruldu=false;render();}catch(e){}};
if(typeof parsomenHTML==='function'){const _ph=parsomenHTML;parsomenHTML=function(){const h=_ph.apply(this,arguments);if(!izlendi())return h;return h+'<div style="text-align:center;margin-top:8px"><button class="btn" style="background:rgba(10,6,4,.5);color:#e8c25a;border:1px solid rgba(217,164,65,.6);border-radius:16px;padding:6px 14px;font-size:13px" onclick="window.__acilisIzle()">🎬 Açılışı izle</button></div>';};}
window.__sn90={SC:SC0};
})();
