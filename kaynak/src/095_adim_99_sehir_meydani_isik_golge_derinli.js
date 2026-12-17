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
