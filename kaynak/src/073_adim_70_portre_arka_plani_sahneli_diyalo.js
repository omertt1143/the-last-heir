/* ===== Adım 70: PORTRE ARKA PLANI, SAHNELİ DİYALOG, SOHBET EKRANI ===== */
(function(){
 const E=x=>String(x==null?'':x);
 function arkaPlan(tip,kul,id,ruh){
  {const z=window.__ozArka&&window.__ozArka(id);if(z)return z;}
  const k=kul==='osm'||!kul;
  const isik=({mutlu:'#ffd98a',kizgin:'#c0301e',utangac:'#e89aa0',korkmus:'#6a8ab0'})[ruh]||null;
  let g='';
  if(tip==='padisah'){g=`<defs><linearGradient id="${id}Z1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a1a24"/><stop offset="1" stop-color="#2a080c"/></linearGradient></defs><rect width="120" height="140" fill="url(#${id}Z1)"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*16-4} 0Q${i*16+4} 70 ${i*16-4} 140" stroke="#d9a441" stroke-opacity=".22" stroke-width="1.2" fill="none"/>`).join('')}<path d="M10 140V50Q10 8 60 8T110 50V140" fill="#1a0a08" opacity=".55"/><path d="M10 140V50Q10 8 60 8T110 50V140" fill="none" stroke="#e8c25a" stroke-opacity=".6" stroke-width="1.4"/><path d="M60 14l3 6h-6z" fill="#f2c75c"/>`;}
  else if(tip==='lord'||tip==='beg'){g=`<rect width="120" height="140" fill="#1d1510"/><path d="M0 0H120V32Q60 44 0 32Z" fill="#3a2418"/>${[0,1,2,3,4].map(i=>`<rect x="${i*26-4}" y="30" width="18" height="110" fill="${i%2?'#2e3f5a':'#5a2a2a'}" opacity=".7"/><path d="M${i*26+5} 40v90" stroke="#d9a441" stroke-opacity=".4"/>`).join('')}<circle cx="22" cy="48" r="4" fill="#ffc46b" opacity=".8"/><circle cx="98" cy="48" r="4" fill="#ffc46b" opacity=".8"/><circle cx="22" cy="48" r="14" fill="#ffc46b" opacity=".12"/><circle cx="98" cy="48" r="14" fill="#ffc46b" opacity=".12"/>`;}
  else if(tip==='hanci'||tip==='tuccar'){g=`<rect width="120" height="140" fill="#2a1c12"/>${[30,62].map(y=>`<rect x="0" y="${y}" width="120" height="3" fill="#6a4a2a"/>`).join('')}${[8,26,44,76,94,108].map((x,i)=>`<path d="M${x} ${i%2?62:30}v-${10+i%3*3}h8v${10+i%3*3}z" fill="${['#8a3d22','#2f5f54','#b8862e','#5a2a7a','#7a4a2a','#2a4a6a'][i]}" opacity=".85"/>`).join('')}<circle cx="104" cy="14" r="22" fill="#ffc46b" opacity=".18"/><path d="M104 0v8" stroke="#6a5a3a"/><path d="M99 8h10l-2 9h-6z" fill="#e8b04a"/><rect y="104" width="120" height="36" fill="#3a2616"/>`;}
  else if(tip==='haydut'||tip==='reis'){g=`<defs><linearGradient id="${id}Z2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a3442"/><stop offset=".7" stop-color="#6a5a4a"/><stop offset="1" stop-color="#1a1410"/></linearGradient></defs><rect width="120" height="140" fill="url(#${id}Z2)"/><path d="M0 80Q20 66 40 78T80 72T120 80V140H0Z" fill="#1a1410" opacity=".8"/><path d="M0 30Q30 20 60 30T120 24" stroke="#8a9ab0" stroke-opacity=".25" stroke-width="6" fill="none"/>${tip==='reis'?`<path d="M96 0v70" stroke="#3a2a1a" stroke-width="2"/><path d="M96 6l20 16-20 14z" fill="#8a2a1e" opacity=".8"/>`:`<path d="M12 90l5-30 5 30z" fill="#1a1410"/><path d="M96 84l4-24 4 24z" fill="#1a1410"/><circle cx="18" cy="96" r="16" fill="#e8913a" opacity=".16"/>`}`;}
  else if(tip==='kiz'||tip==='dul'){g=`<defs><radialGradient id="${id}Z3" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#d8e2ff" stop-opacity=".45"/><stop offset="1" stop-color="#1a1530" stop-opacity="1"/></radialGradient></defs><rect width="120" height="140" fill="#1a1328"/><rect width="120" height="140" fill="url(#${id}Z3)"/><path d="M12 140V56Q12 14 60 14T108 56V140" fill="none" stroke="#e8c25a" stroke-opacity=".5" stroke-width="1.4"/>${[0,1,2,3,4,5].map(i=>`<path d="M${16+i*18} 20V140" stroke="#e8c25a" stroke-opacity=".16"/><path d="M12 ${30+i*20}H108" stroke="#e8c25a" stroke-opacity=".16"/>`).join('')}<mask id="${id}M"><rect width="120" height="140" fill="#fff"/><circle cx="96" cy="24" r="8" fill="#000"/></mask><circle cx="92" cy="26" r="9" fill="#fff6d8" opacity=".85" mask="url(#${id}M)"/>`;}
  else{g=`<rect width="120" height="140" fill="#241a12"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M0 ${i*22}H120" stroke="#000" stroke-opacity=".2"/>${[0,1,2,3].map(j=>`<path d="M${(i%2?15:0)+j*30} ${i*22}v22" stroke="#000" stroke-opacity=".18"/>`).join('')}`).join('')}<path d="M92 0v58l9-8 9 8V0z" fill="${k?'#8c1f2e':'#1f3f6a'}" opacity=".85"/><path d="M92 4h18" stroke="#e8c25a" stroke-opacity=".6"/><circle cx="20" cy="34" r="3.5" fill="#ffc46b"/><circle cx="20" cy="34" r="16" fill="#ffc46b" opacity=".13"/>`;}
  const ruhK=isik?`<rect width="120" height="140" fill="${isik}" opacity=".13"/>`:'';
  return g+ruhK;}
 const _p0=portre;
 portre=function(o){let h=_p0.apply(this,arguments);try{o=o||{};const m=h.match(/<rect width="120" height="140" fill="url\(#(\w+?)b\)"\/>/);if(!m)return h;const id=m[1];
  const bg=arkaPlan(o.tip,o.kul,id,o.ruh);
  const ust=`<rect x="0" y="0" width="120" height="140" fill="none" stroke="#e8c25a" stroke-opacity=".55" stroke-width="1.6"/><rect x="3" y="3" width="114" height="134" fill="none" stroke="#e8c25a" stroke-opacity=".22" stroke-width=".8"/>${[[3,3,1,1],[117,3,-1,1],[3,137,1,-1],[117,137,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y+9*b}V${y}H${x+9*a}" stroke="#f2c75c" stroke-opacity=".8" stroke-width="1.2" fill="none"/>`).join('')}`;
  h=h.replace(m[0],m[0]+bg);
  h=h.replace(/<\/svg>\s*$/,ust+'</svg>');}catch(e){}return h;};
 /* sahneli diyalog */
 diyalogHTML=function(p,ad,unvan,metin,kim){let n=0;const m=E(metin).replace(/(<[^>]*>)|([^<\s]+)/g,(a,t,w)=>t?t:`<span class="kw" style="--i:${Math.min(n++,48)}">${w}</span>`);
  return `<div class="diyalog dy2${kim==='sen'?' sen':''}"><div class="dport dp2"><div class="cerceve">${p}<i class="isik"></i></div><div class="levha"><b>${esc(ad)}</b><small>${esc(unvan)}</small></div></div><div class="balon bl2"><p>${m}</p></div></div>`;};
 /* sohbet ekranı: sahne şeridi + gönül ölçeri */
 const _sh=sohbetHTML;
 sohbetHTML=function(){let h=_sh.apply(this,arguments);try{const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);if(!k)return h;
  const sahne=k.yer==='lord'?'divan':k.yer==='han'?'meyhane':'liman';
  const yer=k.yer==='lord'?'Lordun salonu':k.yer==='han'?'Han':'Çarşı';
  const kalp=Math.round(Math.max(0,Math.min(100,k.gonul||0))/20);
  const kis=k.tanis&&KISILIK[k.kis]?`<span class="rozet">${KISILIK[k.kis].ad}</span>`:'';
  const serit=`<div class="sohsahne">${scene(sahne)}<div class="sohust"><span class="rozet">📍 ${esc(yer)}</span>${kis}${k.tanis?`<span class="rozet">${k.yas} yaşında</span>`:''}</div><div class="sohgonul" title="Gönül ${k.gonul||0}/100">${[0,1,2,3,4].map(i=>`<i class="${i<kalp?'dolu':''}">♥</i>`).join('')}<small>${k.tanis?(k.gonul||0)+'/100':'tanışmadınız'}</small></div></div>`;
  h=h.replace(/(<\/h3>)/,'$1'+serit);}catch(e){}return h;};
 const css={};css.textContent=`
.dy2{position:relative;padding:14px 12px 6px;gap:12px;align-items:flex-end}
.dy2.sen{flex-direction:row-reverse}
.dp2{flex:0 0 40%;max-width:178px}
.dp2 .cerceve{position:relative;border-radius:14px 14px 10px 10px;padding:3px;background:linear-gradient(160deg,#f2c75c,#8a6a1e 45%,#d9a441);box-shadow:0 6px 18px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.5)}
.dp2 .cerceve svg.portre{display:block;border:0!important;border-radius:11px 11px 8px 8px;box-shadow:inset 0 0 14px rgba(0,0,0,.6)}
.dp2 .isik{position:absolute;inset:3px;border-radius:11px;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,240,200,.16) 50%,transparent 60%);background-size:260% 100%;animation:parilti 6s ease-in-out infinite}
@keyframes parilti{0%,60%{background-position:130% 0}100%{background-position:-60% 0}}
.dp2 .levha{margin:-10px 6px 0;position:relative;padding:4px 6px 5px;border-radius:6px;background:linear-gradient(#7a1a24,#4a0e16);border:1px solid #d9a441;box-shadow:0 3px 8px rgba(0,0,0,.5);text-align:center}
.dp2 .levha b{display:block;font-family:'Cinzel','Palatino Linotype',Georgia,serif;font-size:13px;color:#f6e3b0;font-weight:600;line-height:1.2}
.dp2 .levha small{display:block;color:#d9c7a0;font-size:11px;line-height:1.2;margin-top:1px}
.bl2{background:linear-gradient(#f8efd8,#efe0bc)!important;border:1px solid #b88a3a;box-shadow:0 4px 14px rgba(0,0,0,.45),inset 0 0 0 3px rgba(255,255,255,.35)!important;margin-bottom:44px}
.bl2:before{border-right-color:#f3e6c8!important;left:-9px!important}
.dy2.sen .bl2:before{left:auto!important;right:-9px;border-right-color:transparent!important;border-left:8px solid #f3e6c8!important;border-right:0!important}
.bl2 p{animation:none!important;opacity:1!important;line-height:1.5}
.bl2 .kw{display:inline-block;opacity:0;animation:kel .32s ease both;animation-delay:calc(.15s + var(--i)*48ms)}
@keyframes kel{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.sohsahne{position:relative;height:104px;overflow:hidden;border-bottom:1px solid rgba(217,164,65,.5);-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
.sohsahne svg{width:100%;height:100%;object-fit:cover;filter:saturate(.9) brightness(.8)}
.sohsahne .asahne,.sohsahne>svg{position:absolute;inset:0;width:100%;height:100%}
.sohust{position:absolute;left:8px;top:8px;display:flex;gap:5px;flex-wrap:wrap;z-index:2}
.rozet{font-size:11.5px;background:rgba(20,12,6,.72);color:#f2dca4;border:1px solid rgba(217,164,65,.55);border-radius:20px;padding:2px 8px;backdrop-filter:blur(2px)}
.sohgonul{position:absolute;right:8px;bottom:18px;z-index:2;display:flex;align-items:center;gap:2px;background:rgba(20,12,6,.72);border:1px solid rgba(217,164,65,.55);border-radius:20px;padding:2px 8px}
.sohgonul i{font-style:normal;font-size:14px;color:#4a3a30}.sohgonul i.dolu{color:#e0485a;text-shadow:0 0 6px rgba(224,72,90,.7);animation:kalp 2.2s ease-in-out infinite}
.sohgonul small{margin-left:5px;color:#f2dca4;font-size:11px}
@keyframes kalp{50%{transform:scale(1.18)}}
.sohsahne+.diyalog{margin-top:-30px;position:relative;z-index:1}
`;try{const st=document.createElement('style');st.textContent=css.textContent;document.head.appendChild(st);}catch(e){}
})();

