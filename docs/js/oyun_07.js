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
.rozet{font-size:11px;background:rgba(20,12,6,.72);color:#f2dca4;border:1px solid rgba(217,164,65,.55);border-radius:20px;padding:2px 8px;backdrop-filter:blur(2px)}
.sohgonul{position:absolute;right:8px;bottom:18px;z-index:2;display:flex;align-items:center;gap:2px;background:rgba(20,12,6,.72);border:1px solid rgba(217,164,65,.55);border-radius:20px;padding:2px 8px}
.sohgonul i{font-style:normal;font-size:15px;color:#4a3a30}.sohgonul i.dolu{color:#e0485a;text-shadow:0 0 6px rgba(224,72,90,.7);animation:kalp 2.2s ease-in-out infinite}
.sohgonul small{margin-left:5px;color:#f2dca4;font-size:11px}
@keyframes kalp{50%{transform:scale(1.18)}}
.sohsahne+.diyalog{margin-top:-30px;position:relative;z-index:1}
`;try{const st=document.createElement('style');st.textContent=css.textContent;document.head.appendChild(st);}catch(e){}
})();


/* ===== Adım 71: ÖZEL PORTRELER (tarihî şahsiyetler + komutanlar) ===== */
(function(){
 const OM='M4 140 Q6 112 32 104 Q45 99.5 49 99 L71 99 Q75 99.5 88 104 Q114 112 116 140Z';
 const AL='#e2bc5a',ALK='#8a6418';
 const sh=(c,t)=>{const a=parseInt(c.slice(1),16),f=t<0?0:255,p=Math.abs(t);return '#'+[16,8,0].map(s=>{const x=(a>>s)&255;return Math.round(x+(f-x)*p).toString(16).padStart(2,'0');}).join('');};
 const hair=(P,c,ek)=>`<path d="M${P.L-1} 58 Q${P.L-2} 31 60 28.5 Q${P.R+2} 31 ${P.R+1} 58 Q${P.R-1.5} 44 ${P.R-7} 40 Q66 37 60 38.5 Q51 37 ${P.L+6} 41 Q${P.L+1.5} 45 ${P.L-1} 58Z" fill="${c}"/><path d="M${P.L+5} 36 Q60 28 ${P.R-5} 36" stroke="${sh(c,.3)}" stroke-width=".7" fill="none" opacity=".5"/>${ek||''}`;
 const gov=(P,c1,c2,ek)=>`<defs><linearGradient id="${P.id}G" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><path d="${OM}" fill="url(#${P.id}G)"/><path d="M30 108 Q36 124 34 140 M90 108 Q84 124 86 140" stroke="#000" stroke-width="2.2" fill="none" opacity=".16"/><path d="M14 122 Q22 112 34 108" stroke="#fff" stroke-width="1.4" fill="none" opacity=".12"/>${ek||''}`;
 const gom=`<path d="M49 99 Q60 108 71 99 L70.5 99 Q60 103 49.5 99Z" fill="#f2ece0"/>`;
 const dugme=(x,y0,n,s,c)=>Array.from({length:n},(_,i)=>`<circle cx="${x}" cy="${y0+i*s}" r="1" fill="${c||AL}" stroke="${ALK}" stroke-width=".25"/>`).join('');
 const kurk=(c,k)=>`<path d="M32 104 Q26 122 30 140 H44 Q42 122 48.5 100Z M88 104 Q94 122 90 140 H76 Q78 122 71.5 100Z" fill="${c}"/>${Array.from({length:24},(_,i)=>{const s=i%2,y=104+((i*7)%34),x=s?(80+((i*13)%8)):(33+((i*11)%8));return `<path d="M${x} ${y} q${s?-.8:.8} 1.4 ${s?.4:-.4} 2.6" stroke="${k}" stroke-width=".55" fill="none" opacity=".7"/>`}).join('')}`;
 const mucev=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r+1}" fill="${AL}" stroke="${ALK}" stroke-width=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.3}" fill="#fff" opacity=".7"/>`;
 const zincir=(y,c)=>`<path d="M42 ${y-6} Q60 ${y+20} 78 ${y-6}" stroke="${c||AL}" stroke-width="1.6" fill="none"/><path d="M42 ${y-6} Q60 ${y+20} 78 ${y-6}" stroke="${ALK}" stroke-width=".6" fill="none" stroke-dasharray="1.4 1.1"/>`;
 const gorgun=(y)=>{let s='';for(let i=0;i<17;i++){const a=Math.PI*(.05+.9*i/16),x=60-Math.cos(a)*20,yy=y+Math.sin(a)*6.5;s+=`<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="3.1" fill="#f6f1e6" stroke="#b8ae9a" stroke-width=".35"/>`}return `<ellipse cx="60" cy="${y+1}" rx="20" ry="6" fill="#d8cfbc"/>${s}`;};
 const turban=(P,o)=>{const cy=o.cy||34,rx=o.rx||26,ry=o.ry||12,c=o.c||'#f4eee0',d=o.d||'#b8ae96';let s='';
  if(o.kav)s+=`<path d="M${60-rx*.55} ${cy} Q${60-rx*.62} ${cy-ry-(o.ust||8)} 60 ${cy-ry-(o.ust||8)-3} Q${60+rx*.62} ${cy-ry-(o.ust||8)} ${60+rx*.55} ${cy}Z" fill="${o.kav}"/>`;
  s+=`<ellipse cx="60" cy="${cy+3}" rx="${rx}" ry="${ry}" fill="#1a0804" opacity=".25"/><ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  const n=o.n||5;for(let i=0;i<n;i++){const yy=cy-ry*.72+i*ry*1.4/n,dx=rx*Math.sqrt(Math.max(.05,1-Math.pow((yy-cy)/ry,2)));s+=`<path d="M${(60-dx+1.5).toFixed(1)} ${(yy+(i%2?1:-1)).toFixed(1)} Q60 ${(yy+ry*.38).toFixed(1)} ${(60+dx-1.5).toFixed(1)} ${(yy-(i%2?1.5:-.5)).toFixed(1)}" stroke="${d}" stroke-width="${i%2?.9:.6}" fill="none" opacity=".8"/>`;}
  s+=`<ellipse cx="${60-rx*.35}" cy="${cy-ry*.38}" rx="${rx*.3}" ry="${ry*.18}" fill="#fff" opacity=".38"/>`;
  if(o.band)s+=`<path d="M${60-rx+2} ${cy+ry*.35} Q60 ${cy+ry*1.15} ${60+rx-2} ${cy+ry*.35}" stroke="${o.band}" stroke-width="2.2" fill="none"/>`;
  return s;};
 const sorguc=(x,y,h,r)=>`<path d="M${x} ${y} Q${x+h*.45} ${y-h*.5} ${x+h*.1} ${y-h}" stroke="#f6f2ea" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${x+.5} ${y-h*.2} Q${x+h*.4} ${y-h*.55} ${x+h*.14} ${y-h*.9}" stroke="#fff" stroke-width=".6" fill="none"/>${mucev(x,y+1,r||2.6,'#1f8a5a')}`;
 const toz=(y,c)=>`<path d="M${y} 0" />`;
 /* arka planlar */
 const bgR=(id,a,b,ek)=>`<defs><linearGradient id="${id}Q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="120" height="140" fill="url(#${id}Q)"/>${ek||''}`;
 const kemer=(c,w)=>`<path d="M8 140V52Q8 10 60 10T112 52V140" fill="#0a0604" opacity=".35"/><path d="M8 140V52Q8 10 60 10T112 52V140" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="${w||1.6}"/>`;
 const iznik=(id)=>`<g opacity=".55">${[0,1,2,3,4,5].map(i=>[0,1,2,3,4,5].map(j=>`<g transform="translate(${j*22+(i%2?11:0)-6} ${i*22-4})"><path d="M0 -8Q4 -4 8 0Q4 4 0 8Q-4 4 -8 0Q-4 -4 0 -8Z" fill="#1f5a8a"/><circle r="2.2" fill="#c8402e"/><circle r="1" fill="#f2e6c8"/></g>`).join('')).join('')}</g>`;
 const kubbe=(x,y,r,c)=>`<path d="M${x-r} ${y}Q${x-r} ${y-r*1.1} ${x} ${y-r*1.15}Q${x+r} ${y-r*1.1} ${x+r} ${y}Z" fill="${c}"/><path d="M${x} ${y-r*1.15}v-5" stroke="${c}" stroke-width="1"/><circle cx="${x}" cy="${y-r*1.15-6}" r="1.3" fill="${AL}"/>`;
 const deniz=(id)=>bgR(id,'#6a8aa8','#e8d2a8',`<path d="M0 84Q20 80 40 84T80 84T120 84V140H0Z" fill="#2a5a7a"/><path d="M0 96Q20 92 40 96T80 96T120 96V140H0Z" fill="#1f4a6a"/><path d="M0 110Q20 106 40 110T80 110T120 110V140H0Z" fill="#16384f" opacity=".9"/>`);
 const ARKA={
  osmSaray:(id)=>bgR(id,'#2a1a0e','#120a05',iznik(id)+kemer('#e8c25a',1.4)),
  sehzade:(id)=>bgR(id,'#1f3a2a','#0c1610',`<path d="M92 0v70l10-9 10 9V0z" fill="#2f7a4a" opacity=".85"/><path d="M92 5h20" stroke="${AL}" opacity=".7"/>${kubbe(26,84,18,'#3a8a6a')}<rect x="10" y="84" width="32" height="56" fill="#0c1610" opacity=".5"/>`),
  vezir:(id)=>bgR(id,'#3a1a1a','#150808',`${[0,1,2].map(i=>`<path d="M${6+i*8} 0V${50+i*6}" stroke="${AL}" stroke-opacity=".25"/>`).join('')}<rect x="8" y="64" width="34" height="30" rx="2" fill="#d8c8a0" opacity=".28" transform="rotate(-8 25 79)"/><path d="M14 76l10-6 8 6 8-8" stroke="#8a2a1e" stroke-width="1" fill="none" opacity=".7"/><circle cx="96" cy="30" r="5" fill="#e8c25a" opacity=".5"/>`+kemer('#d9a441')),
  kervan:(id)=>bgR(id,'#5a4a6a','#2a1c24',`<path d="M0 94Q30 70 60 90T120 80V140H0Z" fill="#1a1020" opacity=".8"/>${kubbe(100,92,14,'#6a5a7a')}<circle cx="26" cy="34" r="12" fill="#f2c75c" opacity=".35"/>`),
  mimar:(id)=>bgR(id,'#6a5a46','#2a2018',`${[0,1,2,3].map(i=>`<path d="M${88+i*0} ${130-i*30}h${28-i*6}" stroke="#d8c8a0" stroke-opacity=".3"/>`).join('')}<path d="M6 140V70Q6 46 24 46T42 70V140" fill="#d8c8a0" opacity=".16"/><path d="M92 10l12 22M92 10l-12 22M80 32h24" stroke="#c8b890" stroke-opacity=".5" fill="none"/>${kubbe(94,70,18,'#8a7a62')}`),
  kitap:(id)=>bgR(id,'#2a2018','#100a06',`${[0,1,2,3].map(i=>`<rect x="${8+i*7}" y="${30-i*2}" width="6" height="${40+i*2}" fill="${['#6a2a1e','#2a4a6a','#7a6a2a','#3a2a5a'][i]}" opacity=".85"/>`).join('')}${[0,1,2].map(i=>`<rect x="${88+i*8}" y="${20+i*3}" width="6" height="${44-i*3}" fill="${['#3a5a3a','#7a3a2a','#2a3a5a'][i]}" opacity=".85"/>`).join('')}<rect x="4" y="70" width="48" height="3" fill="#6a4a2a"/><rect x="82" y="70" width="34" height="3" fill="#6a4a2a"/><circle cx="60" cy="16" r="26" fill="#ffc46b" opacity=".12"/>`),
  kafes:(id)=>bgR(id,'#3a2a5a','#150e22',`<path d="M10 140V50Q10 8 60 8T110 50V140" fill="#1a1030" opacity=".55"/>${Array.from({length:7},(_,i)=>`<path d="M${14+i*15} 14V140" stroke="${AL}" stroke-opacity=".28"/><path d="M10 ${28+i*17}H110" stroke="${AL}" stroke-opacity=".28"/>`).join('')}<path d="M10 140V50Q10 8 60 8T110 50V140" fill="none" stroke="${AL}" stroke-opacity=".7" stroke-width="1.5"/><circle cx="96" cy="22" r="8" fill="#fff6d8" opacity=".85"/><circle cx="100" cy="20" r="7" fill="#2a1a40"/>`),
  harita:(id)=>bgR(id,'#c8b48a','#6a5230',`<g stroke="#8a2a1e" stroke-width=".7" fill="none" opacity=".7"><circle cx="24" cy="44" r="18"/><path d="M24 26V62M6 44H42M11 32L37 56M37 32L11 56"/></g><path d="M0 70Q30 60 60 72T120 66" stroke="#2a5a7a" stroke-width="2" fill="none" opacity=".6"/><path d="M90 30l20 6-10 14z" fill="#f4eee0" opacity=".6"/><path d="M100 36v50" stroke="#5a3a1a" stroke-width="1.4"/>`),
  nakkas:(id)=>bgR(id,'#5a2a2a','#1e0e0e',`<path d="M10 16L42 96" stroke="#d8b878" stroke-width="3.2"/><path d="M110 16L78 96" stroke="#d8b878" stroke-width="3.2"/><circle cx="10" cy="16" r="4" fill="#a8301e"/><circle cx="110" cy="16" r="4" fill="#a8301e"/>${iznik(id)}`),
  sair:(id)=>bgR(id,'#2a2a4a','#0c0c1c',`${Array.from({length:14},(_,i)=>`<circle cx="${(i*37)%116+2}" cy="${(i*23)%60+4}" r="${.5+(i%3)*.4}" fill="#fff6d8" opacity=".8"/>`).join('')}<path d="M10 140V60Q10 16 60 16T110 60V140" fill="none" stroke="${AL}" stroke-opacity=".5"/><rect x="88" y="84" width="24" height="18" rx="1.5" fill="#6a2a1e" transform="rotate(-6 100 93)"/><path d="M92 90h16M92 94h14" stroke="#d8c8a0" stroke-width=".7" transform="rotate(-6 100 93)"/>`),
  ronesans:(id)=>bgR(id,'#6a5a46','#1e160e',`<path d="M8 140V60Q8 20 60 18T112 60V140" fill="#0e0a06" opacity=".4"/><path d="M0 98Q30 86 60 94T120 88V140H0Z" fill="#3a5a3a" opacity=".5"/><path d="M96 16v34" stroke="#d8c8a0" stroke-opacity=".5"/><path d="M12 22h20v26H12z" fill="#d8c8a0" opacity=".2"/><path d="M14 46Q22 28 30 46" stroke="#d8c8a0" stroke-opacity=".5" fill="none"/>`),
  atolye:(id)=>bgR(id,'#4a3626','#1a1008',`${[0,1,2,3].map(i=>`<circle cx="${14+i*9}" cy="${30+(i%2)*10}" r="4" fill="${AL}" opacity=".7"/>`).join('')}<path d="M92 20l14 6-8 18z" fill="#c8c2b8" opacity=".6"/><circle cx="96" cy="86" r="22" fill="#ff9a3a" opacity=".2"/>`),
  kral:(id)=>bgR(id,'#1a2a5a','#080c22',`${[0,1,2,3,4].map(i=>[0,1,2].map(j=>`<g transform="translate(${i*28+(j%2?14:0)-8} ${j*30+10})" fill="${AL}" opacity=".55"><path d="M0 -8Q3 -3 0 2Q-3 -3 0 -8ZM-5 0Q0 -1 0 6Q-5 6 -5 0ZM5 0Q0 -1 0 6Q5 6 5 0Z"/></g>`).join('')).join('')}`),
  rus:(id)=>bgR(id,'#6a7a9a','#2a2030',`${[[22,70,12,'#c8402e'],[60,56,9,'#2f7a4a'],[100,74,13,'#e8b04a']].map(([x,y,r,c])=>`<path d="M${x-r*.6} ${y+30}V${y}Q${x-r} ${y-r*.8} ${x} ${y-r*1.8}Q${x+r} ${y-r*.8} ${x+r*.6} ${y}V${y+30}Z" fill="${c}"/><path d="M${x} ${y-r*1.8}v-5" stroke="${AL}"/><circle cx="${x}" cy="${y-r*1.8-6}" r="1.4" fill="${AL}"/>`).join('')}<path d="M0 98H120V140H0Z" fill="#e8eef2" opacity=".75"/>`),
  safevi:(id)=>bgR(id,'#143a4a','#0a1620',`<g opacity=".5">${[0,1,2,3,4,5].map(i=>[0,1,2,3,4].map(j=>`<g transform="translate(${j*26+(i%2?13:0)-6} ${i*24-2})"><path d="M0 -9L4 -3L10 0L4 3L0 9L-4 3L-10 0L-4 -3Z" fill="#2a8a9a"/><circle r="2" fill="#e8c25a"/></g>`).join('')).join('')}</g><path d="M10 140V50Q10 8 60 8T110 50V140" fill="none" stroke="${AL}" stroke-opacity=".6" stroke-width="1.4"/>`),
  habsburg:(id)=>bgR(id,'#3a3a3a','#101010',`<path d="M60 6l5 14 14-2-8 11 12 8-14 2 2 14-11-9-11 9 2-14-14-2 12-8-8-11 14 2z" fill="${AL}" opacity=".35"/><path d="M0 100H120V140H0Z" fill="#8a1e1e" opacity=".5"/>`),
  leh:(id)=>bgR(id,'#8a1e24','#3a080c',`<path d="M60 22c-8 0-10 6-10 10 0 5 4 7 4 11l-9 8 7 3-1 9 9-3 9 3-1-9 7-3-9-8c0-4 4-6 4-11 0-4-2-10-10-10z" fill="#f4eee0" opacity=".85"/><path d="M55 28h10" stroke="${AL}"/>`),
  bozkir:(id)=>bgR(id,'#9a8a6a','#4a3a24',`<path d="M0 88Q40 72 80 86T120 80V140H0Z" fill="#6a5a3a"/>${[[24,84],[96,88]].map(([x,y])=>`<path d="M${x-14} ${y}L${x} ${y-22}L${x+14} ${y}Z" fill="#e8dfc8"/><path d="M${x-14} ${y}H${x+14}" stroke="#8a2a1e" stroke-width="2"/><path d="M${x} ${y-22}v-6" stroke="#5a3a1a"/>`).join('')}`),
  atolyeAlm:(id)=>bgR(id,'#4a3a2a','#1a1208',`<rect x="0" y="50" width="120" height="3" fill="#6a4a2a"/>${[0,1,2].map(i=>`<path d="M${10+i*14} 50v-10q6-8 12 0v10z" fill="#5a3a22"/>`).join('')}<path d="M96 0v30" stroke="#6a5a3a"/><path d="M90 30h12l-2 8h-8z" fill="#e8b04a"/><circle cx="96" cy="34" r="18" fill="#ffc46b" opacity=".2"/>`)
 };
 /* başlıklar */
 const B={
  kanuni:P=>turban(P,{cy:33,rx:28,ry:13,c:'#f8f2e4',d:'#c8bea6',kav:'#b8281e',ust:15,n:6,band:AL})+`<path d="M44 40Q60 46 76 40" stroke="${AL}" stroke-width="1" fill="none" opacity=".8"/>`+sorguc(60,20,20,3),
  mustafa:P=>turban(P,{cy:34,rx:26,ry:12,c:'#2f8a5a',d:'#14502e',kav:'#c8301e',ust:10,n:5,band:AL})+sorguc(66,26,16,2.2),
  sokollu:P=>`<path d="M42 42Q40 12 48 6H72Q80 12 78 42Z" fill="#b8301e"/><path d="M42 42Q60 48 78 42L77 34Q60 40 43 34Z" fill="#f2ecd8"/><path d="M45 30Q60 36 75 30M46 24Q60 30 74 24" stroke="#c8bea6" stroke-width=".8" fill="none"/><path d="M48 8H72" stroke="${AL}" stroke-width="1.6"/>`+mucev(60,17,3,'#c8201e'),
  sinan:P=>turban(P,{cy:35,rx:24,ry:11,c:'#e8dcc0',d:'#a89870',n:5})+`<path d="M38 44Q60 52 82 44" stroke="#8a7a5a" stroke-width=".8" fill="none"/>`,
  ebussuud:P=>turban(P,{cy:33,rx:32,ry:15,c:'#f4eee0',d:'#b8ae96',kav:'#e8e0cc',ust:6,n:7})+`<path d="M30 46Q60 58 90 46" stroke="#b8ae96" stroke-width="1.4" fill="none"/>`,
  mihrimah:P=>`<path d="M${P.L-5} 70Q${P.L-7} 30 60 24Q${P.R+7} 30 ${P.R+5} 70Q${P.R+2} 46 60 40Q${P.L-2} 46 ${P.L-5} 70Z" fill="#2a1a2a"/><path d="M${P.L-6} 58Q${P.L-14} 90 ${P.L-4} 126L${P.L+2} 120Q${P.L-4} 90 ${P.L} 62Z M${P.R+6} 58Q${P.R+14} 90 ${P.R+4} 126L${P.R-2} 120Q${P.R+4} 90 ${P.R} 62Z" fill="#fff" opacity=".5"/><path d="M42 34Q60 18 78 34L74 40Q60 30 46 40Z" fill="#6a2a8a"/><path d="M42 34Q60 18 78 34" stroke="${AL}" stroke-width="1.6" fill="none"/>${[0,1,2,3,4].map(i=>`<circle cx="${46+i*7}" cy="${30-Math.sin(i/4*Math.PI)*5+4}" r="1.3" fill="#fbf6ea"/>`).join('')}${mucev(60,24,2.6,'#c8201e')}<path d="M60 20Q62 8 66 6Q64 14 62 20" fill="#f6f2ea" opacity=".85"/>`,
  matrakci:P=>`<path d="M40 44Q38 20 48 14H72Q82 20 80 44Z" fill="#c8301e"/><path d="M40 44Q60 52 80 44L79 36Q60 42 41 36Z" fill="#2f5aa0"/><path d="M42 40Q60 46 78 40" stroke="#f2e6c8" stroke-width="1.2" fill="none"/>${[0,1,2,3].map(i=>`<path d="M${50+i*7} 15V32" stroke="#a02010" stroke-width=".7"/>`).join('')}`,
  piri:P=>`<path d="M40 44Q38 20 48 14H72Q82 20 80 44Z" fill="#a8301e"/><path d="M39 44Q60 55 81 44L80 33Q60 41 40 33Z" fill="#f4eee0"/><path d="M41 40Q60 48 79 40M42 36Q60 44 78 36" stroke="#c8bea6" stroke-width=".8" fill="none"/>`,
  fuzuli:P=>`<path d="M42 42Q40 6 50 0H70Q80 6 78 42Z" fill="#6a5a46"/><path d="M42 42Q60 48 78 42" stroke="#3a2a1a" stroke-width="2.4" fill="none"/>${[0,1,2,3,4,5].map(i=>`<path d="M${46+i*5.6} 8V38" stroke="#4a3a28" stroke-width=".6" opacity=".6"/>`).join('')}`,
  michelangelo:P=>hair(P,'#2a1c14',`<path d="M${P.L-2} 54Q${P.L-6} 66 ${P.L-2} 70M${P.R+2} 54Q${P.R+6} 66 ${P.R+2} 70" stroke="#2a1c14" stroke-width="3" fill="none"/>`)+`<path d="M44 40Q50 34 56 38M64 36Q72 32 76 40" stroke="#1a100a" stroke-width="1.4" fill="none"/>`,
  tiziano:P=>`<path d="M${P.L-3} 44Q${P.L-4} 20 56 20Q${P.R+3} 20 ${P.R+2} 44Q60 36 ${P.L-3} 44Z" fill="#14100e"/><path d="M${P.L-3} 44Q60 52 ${P.R+2} 44" stroke="#2a2420" stroke-width="2" fill="none"/><ellipse cx="52" cy="26" rx="10" ry="3" fill="#fff" opacity=".1"/>`+`<path d="M${P.L-2} 52Q${P.L-3} 64 ${P.L} 70M${P.R+1} 52Q${P.R+2} 64 ${P.R} 70" stroke="#6a5a4a" stroke-width="3.4" fill="none"/>`,
  cellini:P=>hair(P,'#3a2418',`${[0,1,2,3,4,5].map(i=>`<circle cx="${P.L+3+i*(P.R-P.L-6)/5}" cy="${37+Math.abs(2.5-i)*1.6}" r="3.2" fill="#3a2418" stroke="#1e1208" stroke-width=".4"/>`).join('')}<circle cx="${P.L-1}" cy="52" r="3.4" fill="#3a2418"/><circle cx="${P.R+1}" cy="52" r="3.4" fill="#3a2418"/>`)+`<path d="M${P.L-3} 44Q58 28 ${P.R+3} 44Q70 36 62 34Q54 33 ${P.L-3} 44Z" fill="#8a1e24"/><path d="M${P.R-6} 36Q${P.R+8} 28 ${P.R+10} 40" stroke="#f4eee0" stroke-width="2" fill="none"/>`,
  nostradamus:P=>`<path d="M${P.L-8} 46Q60 54 ${P.R+8} 46Q60 40 ${P.L-8} 46Z" fill="#14100e"/><path d="M${P.L-1} 46Q${P.L-1} 22 60 20Q${P.R+1} 22 ${P.R+1} 46Q60 40 ${P.L-1} 46Z" fill="#1e1814"/><path d="M${P.L} 40Q60 46 ${P.R} 40" stroke="#6a5a4a" stroke-width="1.4" fill="none"/>`+`<path d="M${P.L-1} 48Q${P.L-3} 62 ${P.L+1} 70M${P.R+1} 48Q${P.R+3} 62 ${P.R-1} 70" stroke="#b8b0a2" stroke-width="3" fill="none"/>`,
  henri:P=>`<path d="M${P.L-5} 46Q${P.L-6} 24 58 22Q${P.R+6} 24 ${P.R+5} 46Q60 38 ${P.L-5} 46Z" fill="#0e0c0e"/><path d="M${P.L-6} 46Q60 55 ${P.R+6} 46" stroke="#2a2428" stroke-width="2.4" fill="none"/>${mucev(48,38,1.8,'#c8201e')}<path d="M52 26Q70 8 96 20Q82 14 72 26Q66 30 56 28Z" fill="#f6f2ea"/><path d="M60 24Q76 12 92 20" stroke="#c8c2b8" stroke-width=".6" fill="none"/>`,
  ivan:P=>`<path d="M${P.L-2} 46Q${P.L-3} 28 60 26Q${P.R+3} 28 ${P.R+2} 46Q60 38 ${P.L-2} 46Z" fill="${AL}"/><path d="M${P.L-3} 40Q60 52 ${P.R+3} 40V50Q60 62 ${P.L-3} 50Z" fill="#3a2a1e"/>${Array.from({length:20},(_,i)=>`<path d="M${P.L-2+i*((P.R-P.L+4)/19)} ${44+Math.sin(i/19*Math.PI)*6} q.4 -2 1.4 -3" stroke="#6a5444" stroke-width=".6" fill="none"/>`).join('')}<path d="M${P.L} 34Q60 22 ${P.R} 34" stroke="#8a6418" stroke-width=".8" fill="none"/>${[0,1,2].map(i=>mucev(44+i*16,33-Math.sin(i/2*Math.PI)*3,1.6,['#c8201e','#1f8a5a','#2a5aa8'][i])).join('')}<path d="M60 26V14M55 19H65" stroke="${AL}" stroke-width="2"/>`,
  tahmasp:P=>`<path d="M${P.L-3} 46Q${P.L-4} 26 60 24Q${P.R+4} 26 ${P.R+3} 46Q60 38 ${P.L-3} 46Z" fill="#f4eee0"/><path d="M${P.L-3} 46Q60 54 ${P.R+3} 46" stroke="#b8ae96" stroke-width="1.4" fill="none"/>${[0,1,2,3,4,5].map(i=>`<path d="M${P.L+2+i*6.2} 28Q${P.L+3+i*6.2} 38 ${P.L+1+i*6.4} 46" stroke="#c8bea6" stroke-width=".6" fill="none"/>`).join('')}<path d="M56 24L58 0H62L64 24Z" fill="#c8201e"/><path d="M58 0H62" stroke="${AL}" stroke-width="2"/><path d="M58 12H62M58 6H62" stroke="${ALK}" stroke-width=".7"/>`,
  ferdinand:P=>`<path d="M${P.L-3} 44Q${P.L-3} 22 60 22Q${P.R+3} 22 ${P.R+3} 44Q60 36 ${P.L-3} 44Z" fill="#14100e"/><path d="M${P.L-4} 44Q60 52 ${P.R+4} 44" stroke="#2a2428" stroke-width="2.2" fill="none"/><path d="M${P.L-2} 28Q${P.L-14} 20 ${P.L-10} 6Q${P.L-4} 14 ${P.L+8} 22Z" fill="#c8201e" opacity=".9"/><path d="M${P.L+8} 22Q${P.L-6} 14 ${P.L-8} 8" stroke="#8a1010" stroke-width=".6" fill="none"/>`+`<path d="M${P.L} 48Q${P.L-1} 58 ${P.L+1} 62M${P.R} 48Q${P.R+1} 58 ${P.R-1} 62" stroke="#7a5a38" stroke-width="2.6" fill="none"/>`,
  zygmunt:P=>`<path d="M${P.L-3} 46Q${P.L-3} 18 60 16Q${P.R+3} 18 ${P.R+3} 46Q60 38 ${P.L-3} 46Z" fill="#8a1e24"/><path d="M${P.L-5} 40Q60 54 ${P.R+5} 40V50Q60 64 ${P.L-5} 50Z" fill="#6a5a4a"/>${Array.from({length:20},(_,i)=>`<path d="M${P.L-4+i*((P.R-P.L+8)/19)} ${45+Math.sin(i/19*Math.PI)*6} q.4 -2 1.4 -3" stroke="#3a2e22" stroke-width=".6" fill="none"/>`).join('')}${mucev(60,32,2.6,'#c8201e')}<path d="M62 28Q74 4 88 2Q80 12 72 28Z" fill="#f6f2ea"/><path d="M64 26Q76 8 86 4" stroke="#c8c2b8" stroke-width=".6" fill="none"/>`,
  devlet:P=>`<path d="M${P.L-2} 46Q${P.L-3} 14 60 10Q${P.R+3} 14 ${P.R+2} 46Q60 40 ${P.L-2} 46Z" fill="#2a2018"/><path d="M${P.L-4} 36Q60 50 ${P.R+4} 36V50Q60 62 ${P.L-4} 50Z" fill="#4a3a2a"/>${Array.from({length:24},(_,i)=>`<path d="M${P.L-3+i*((P.R-P.L+6)/23)} ${42+Math.sin(i/23*Math.PI)*7} q.4 -2 1.5 -3" stroke="#7a6444" stroke-width=".7" fill="none"/>`).join('')}<path d="M60 10v-4" stroke="${AL}" stroke-width="2"/><path d="M52 24H68" stroke="${AL}" stroke-width="1.2"/>${mucev(60,22,2.2,'#c8201e')}`,
  sachs:P=>`<path d="M${P.L-6} 46Q${P.L-6} 28 60 28Q${P.R+6} 28 ${P.R+6} 46Q${P.R+8} 52 60 46Q${P.L-8} 52 ${P.L-6} 46Z" fill="#1c1814"/><path d="M${P.L-5} 46Q60 54 ${P.R+5} 46" stroke="#3a3430" stroke-width="2" fill="none"/>`+`<path d="M${P.L-1} 50Q${P.L-3} 62 ${P.L+1} 68M${P.R+1} 50Q${P.R+3} 62 ${P.R-1} 68" stroke="#a8a090" stroke-width="3" fill="none"/>`
 };
 B.doria=P=>`<path d="M${P.L-2} 46Q${P.L-3} 22 60 20Q${P.R+3} 22 ${P.R+2} 46Q60 38 ${P.L-2} 46Z" fill="#101018"/><path d="M${P.L-2} 46Q60 54 ${P.R+2} 46" stroke="#2a2a3a" stroke-width="1.6" fill="none"/><path d="M${P.L-1} 50Q${P.L-3} 64 ${P.L+1} 70M${P.R+1} 50Q${P.R+3} 64 ${P.R-1} 70" stroke="#d8d2c6" stroke-width="3" fill="none"/>`;
 /* gövdeler */
 const G={
  kanuni:P=>gov(P,'#a01c28','#3a0810',`${[[40,118],[80,118],[44,130],[76,130],[36,110],[84,110]].map(([x,y])=>`<g fill="${AL}" opacity=".7"><circle cx="${x-2}" cy="${y}" r="1.4"/><circle cx="${x+2}" cy="${y}" r="1.4"/><circle cx="${x}" cy="${y-2.4}" r="1.4"/></g>`).join('')}`)+kurk('#f4eee2','#cfc6b2')+gom+`<path d="M60 102V140" stroke="${AL}" stroke-width="2"/>`+dugme(60,108,5,6.5),
  mustafa:P=>gov(P,'#2f7a4a','#0e2a18')+kurk('#6a4628','#3e2614')+gom+`<path d="M60 102V140" stroke="${AL}" stroke-width="1.6"/>`+dugme(60,108,5,6.5),
  sokollu:P=>gov(P,'#7a1f1f','#2a0808',`<path d="M38 108Q60 132 82 108" stroke="${AL}" stroke-width="1.4" fill="none" stroke-dasharray="1.6 .9"/>`)+kurk('#d8d0c0','#a89e8a')+gom+dugme(60,110,4,6.5),
  sinan:P=>gov(P,'#5a4a3a','#241a12',`<path d="M30 114Q60 108 90 114" stroke="#8a7a5a" stroke-width=".8" fill="none"/>`)+`<path d="M47 99Q60 108 73 99L72 99Q60 104 48 99Z" fill="#e8dfcc"/><path d="M60 102V140" stroke="#2a1c12" stroke-width="1.2"/>`,
  ebussuud:P=>gov(P,'#2a2a3a','#0c0c14')+kurk('#9a8a6a','#5a4a2a')+gom,
  mihrimah:P=>gov(P,'#6a2a8a','#240c34',`<path d="M44 101Q60 118 76 101" stroke="${AL}" stroke-width="1.6" fill="none"/><path d="M46 105Q60 120 74 105" stroke="${AL}" stroke-width=".7" fill="none" stroke-dasharray="1.2 1.3"/>${Array.from({length:9},(_,i)=>{const a=i/8;return `<circle cx="${(47+a*26).toFixed(1)}" cy="${(104+Math.sin(a*Math.PI)*9).toFixed(1)}" r="1.5" fill="#fbf6ea" stroke="#b8ae9a" stroke-width=".25"/>`}).join('')}`)+`<path d="M46 99Q60 114 74 99L71 99Q60 108 49 99Z" fill="#f2e6c8"/>`,
  matrakci:P=>gov(P,'#2a5a3a','#0e2a18',`<path d="M60 100V140" stroke="#d8c8a0" stroke-width="1.2"/><path d="M26 112Q60 124 94 112" stroke="${AL}" stroke-width="1" fill="none"/>`)+gom,
  piri:P=>gov(P,'#1f3a5a','#0a1624',`<path d="M60 100V140" stroke="#d8c8a0" stroke-width="1.2"/><path d="M28 108L60 130L92 108" stroke="#8a2a1e" stroke-width="2.4" fill="none"/>`)+gom+dugme(60,112,4,6.5),
  fuzuli:P=>gov(P,'#6a5a46','#2a2018',`<path d="M40 104Q60 130 80 104" stroke="#2a2018" stroke-width="2" fill="none"/>${Array.from({length:7},(_,i)=>`<circle cx="${50+i*3.4}" cy="${118+Math.sin(i/6*Math.PI)*6}" r="1.2" fill="#3a2a1a"/>`).join('')}`)+gom,
  michelangelo:P=>gov(P,'#3a3a44','#14141a',`<path d="M60 99V140" stroke="#000" stroke-width=".8" opacity=".5"/>`)+`<path d="M44 99Q60 112 76 99L72 99Q60 106 48 99Z" fill="#e8dfcc"/><path d="M26 118Q60 112 94 118V140H26Z" fill="#c8bca0" opacity=".85"/><path d="M26 118Q60 112 94 118" stroke="#8a7a5a" stroke-width=".8" fill="none"/>`,
  tiziano:P=>gov(P,'#1a1a1e','#08080a',`<path d="M40 104Q60 136 80 104" stroke="#d8d0c0" stroke-width=".8" fill="none" opacity=".5"/>`)+kurk('#1a1618','#3a3438')+`<path d="M46 99Q60 108 74 99L72 99Q60 104 48 99Z" fill="#e8e2d4"/>`+`<path d="M52 100Q60 106 68 100" stroke="#fff" stroke-width=".6" fill="none"/>`,
  cellini:P=>gov(P,'#8a1e24','#340a0e',`<path d="M60 99V140" stroke="${AL}" stroke-width="1.4"/><path d="M34 112Q60 124 86 112" stroke="${AL}" stroke-width="1.2" fill="none"/>${Array.from({length:6},(_,i)=>`<path d="M${40+i*8} 114l4 6" stroke="#e8c25a" stroke-width=".7" opacity=".6"/>`).join('')}`)+gom+zincir(108,AL),
  doria:P=>gov(P,'#14141c','#06060a',`<path d="M60 99V140" stroke="#3a3a48" stroke-width="1"/>${[0,1,2,3,4].map(i=>`<circle cx="60" cy="${108+i*6.4}" r=".9" fill="${AL}"/>`).join('')}`)+`<path d="M47 99Q60 108 73 99L72 99Q60 104 48 99Z" fill="#e8e2d4"/>`+zincir(108,AL)+mucev(60,128,3,'#c8201e'),
  nostradamus:P=>gov(P,'#2a2030','#0c0810',`<path d="M60 99V140" stroke="#000" stroke-width=".8" opacity=".5"/>${[0,1,2].map(i=>`<circle cx="${46+i*14}" cy="124" r="1" fill="${AL}" opacity=".8"/>`).join('')}`)+kurk('#3a2a2a','#1a1010')+`<path d="M47 99Q60 108 73 99L72 99Q60 104 48 99Z" fill="#e8e2d4"/>`,
  henri:P=>gov(P,'#14141e','#06060a',`${Array.from({length:6},(_,i)=>`<path d="M${40+i*8} 112l3 8" stroke="${AL}" stroke-width=".6" opacity=".5"/>`).join('')}<path d="M60 99V140" stroke="${AL}" stroke-width="1.2"/>`)+gorgun(100)+zincir(104,AL)+`<path d="M60 124l3 3-3 3-3-3z" fill="${AL}"/><circle cx="60" cy="133" r="2.4" fill="#c8201e" stroke="${AL}" stroke-width=".6"/>`,
  ivan:P=>gov(P,'#c8a038','#5a3a10',`<path d="M60 99V140" stroke="#8a1e24" stroke-width="3"/>${[[34,114],[86,114],[40,130],[80,130]].map(([x,y])=>`<g fill="#8a1e24" opacity=".75"><circle cx="${x}" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="1.2" fill="${AL}"/></g>`).join('')}`)+`<path d="M46 99Q60 108 74 99L72 96Q60 104 48 96Z" fill="${AL}" stroke="${ALK}" stroke-width=".4"/>${[0,1,2,3,4].map(i=>`<circle cx="${50+i*5}" cy="97.6" r=".9" fill="#c8201e"/>`).join('')}`+kurk('#5a3a20','#2a180c'),
  tahmasp:P=>gov(P,'#2a8a9a','#0c2c36',`<path d="M60 99V140" stroke="${AL}" stroke-width="1.6"/>${[[36,116],[84,116],[44,130],[76,130]].map(([x,y])=>`<path d="M${x} ${y-4}Q${x+3} ${y} ${x} ${y+4}Q${x-3} ${y} ${x} ${y-4}Z" fill="${AL}" opacity=".7"/>`).join('')}`)+gom+kurk('#8a1e24','#4a0a10'),
  ferdinand:P=>gov(P,'#14141a','#060608',`${Array.from({length:8},(_,i)=>`<path d="M${38+i*6.5} 110l3 10" stroke="#3a3a48" stroke-width=".9"/>`).join('')}<path d="M60 99V140" stroke="${AL}" stroke-width=".8"/>`)+gorgun(100)+zincir(106,AL)+`<path d="M60 122l4 5-4 8-4-8z" fill="#e8a02a" stroke="${ALK}" stroke-width=".5"/><circle cx="60" cy="121" r="1.6" fill="#c8201e"/>`,
  zygmunt:P=>gov(P,'#8a1e24','#340a0e',`<path d="M30 108Q60 136 90 108" stroke="${AL}" stroke-width="2.4" fill="none" opacity=".7"/>${Array.from({length:5},(_,i)=>`<path d="M${36+i*12} 112l-1 28" stroke="${AL}" stroke-width=".8" opacity=".5"/>`).join('')}`)+kurk('#6a5a4a','#3a2e22')+`<path d="M47 99Q60 108 73 99L72 99Q60 104 48 99Z" fill="#f2ece0"/>`+mucev(60,118,2.6,'#1f5aa8'),
  devlet:P=>gov(P,'#1f4a6a','#0a1c2c',`<path d="M60 99V140" stroke="${AL}" stroke-width="1.6"/><path d="M26 112Q60 126 94 112" stroke="${AL}" stroke-width="1" fill="none"/>`)+kurk('#4a3a2a','#2a2018')+gom+dugme(60,110,4,7),
  sachs:P=>gov(P,'#4a5a3a','#1a2410',`<path d="M60 99V140" stroke="#000" stroke-width=".7" opacity=".5"/>`)+`<path d="M46 99Q60 108 74 99L72 99Q60 104 48 99Z" fill="#e8e2d4"/><path d="M34 118H86V140H34Z" fill="#6a4a2a"/><path d="M34 118H86" stroke="#3a2410" stroke-width="1"/><path d="M44 118V108M76 118V108" stroke="#6a4a2a" stroke-width="2.4"/>`
 };
 /* ön plandaki eşyalar (omuz hizası köşelerinde) */
 const ON={
  sinan:()=>`<g transform="translate(94 112)"><path d="M0 0L-8 24M0 0L8 24" stroke="#c8c2b8" stroke-width="2.2" stroke-linecap="round"/><circle cx="0" cy="0" r="2.4" fill="${AL}" stroke="${ALK}" stroke-width=".5"/><path d="M-8 24l-1 4M8 24l1 4" stroke="#6a6a72" stroke-width="1.2"/></g><path d="M6 134Q16 126 24 134L22 140H8Z" fill="#d8c8a0" opacity=".9"/>`,
  michelangelo:()=>`<g transform="translate(96 122) rotate(25)"><rect x="-1.4" y="-12" width="2.8" height="22" fill="#8a6a3a"/><rect x="-6" y="-16" width="12" height="7" rx="1" fill="#9a9aa2" stroke="#4a4a52" stroke-width=".5"/></g><g transform="translate(20 124) rotate(-15)"><rect x="-1.2" y="-14" width="2.4" height="26" fill="#a8a8b0"/><path d="M-1.2 -14L0 -20L1.2 -14Z" fill="#c8c8d0"/></g>`,
  tiziano:()=>`<g transform="translate(94 112) rotate(14)"><ellipse cx="0" cy="12" rx="12" ry="9" fill="#a87a42" stroke="#5a3a1a" stroke-width=".6"/><circle cx="-5" cy="9" r="2" fill="#c8201e"/><circle cx="1" cy="7" r="2" fill="#e8b02a"/><circle cx="6" cy="11" r="2" fill="#2a5aa8"/><circle cx="-1" cy="16" r="2" fill="#f4eee0"/></g><path d="M18 140L30 108" stroke="#5a3a1a" stroke-width="2"/><path d="M30 108L32 102" stroke="#c8201e" stroke-width="2.4" stroke-linecap="round"/>`,
  cellini:()=>`<g transform="translate(92 114)"><path d="M-8 10Q-8 0 0 0Q8 0 8 10Z" fill="${AL}" stroke="${ALK}" stroke-width=".6"/><rect x="-2" y="10" width="4" height="8" fill="${AL}"/><ellipse cx="0" cy="20" rx="9" ry="3" fill="${AL}" stroke="${ALK}" stroke-width=".6"/><circle cx="0" cy="4" r="2" fill="#c8201e"/></g>`,
  piri:()=>`<g transform="translate(90 112)"><rect x="0" y="0" width="22" height="9" rx="4" fill="#e8dcb8" stroke="#8a7a52" stroke-width=".6"/><path d="M4 2l4 5M10 2l3 5" stroke="#8a2a1e" stroke-width=".7"/></g><g transform="translate(18 124)"><circle r="9" fill="#e8c25a" stroke="${ALK}" stroke-width=".8"/><circle r="6.5" fill="#f4eee0"/><path d="M0 -6L2 0L0 6L-2 0Z" fill="#c8201e"/></g>`,
  fuzuli:()=>`<g transform="translate(92 114) rotate(-8)"><rect x="0" y="6" width="22" height="18" rx="1.5" fill="#6a2a1e" stroke="${AL}" stroke-width=".6"/><path d="M4 12h14M4 16h12" stroke="#d8c8a0" stroke-width=".8"/></g><path d="M16 140L26 112" stroke="#8a6a3a" stroke-width="1.6"/><path d="M26 112l1.4-4" stroke="#14100e" stroke-width="1.8"/>`,
  nostradamus:()=>`<g transform="translate(20 122)"><circle r="11" fill="none" stroke="${AL}" stroke-width="1.6"/><circle r="7" fill="none" stroke="${AL}" stroke-width=".8"/><path d="M-11 0H11M0 -11V11" stroke="${AL}" stroke-width=".7"/><circle r="1.6" fill="${AL}"/><path d="M0 -11l2-5" stroke="${AL}"/></g>`,
  ebussuud:()=>`<rect x="86" y="120" width="30" height="6" fill="#6a2a1e" stroke="${AL}" stroke-width=".5"/><rect x="88" y="113" width="28" height="7" fill="#2a4a6a" stroke="${AL}" stroke-width=".5"/><rect x="90" y="106" width="26" height="7" fill="#7a6a2a" stroke="${AL}" stroke-width=".5"/>`,
  matrakci:()=>`<path d="M16 140L38 104" stroke="#d8b878" stroke-width="3.4" stroke-linecap="round"/><path d="M104 140L82 104" stroke="#d8b878" stroke-width="3.4" stroke-linecap="round"/><path d="M16 140L38 104M104 140L82 104" stroke="#8a5a2a" stroke-width=".8" stroke-dasharray="3 3"/>`,
  sachs:()=>`<g transform="translate(94 118)"><path d="M0 6Q0 -4 8 -4L18 4Q18 12 8 12H0Z" fill="#8a5a2a" stroke="#3a2410" stroke-width=".6"/><path d="M2 12H16" stroke="#3a2410" stroke-width="2"/></g><path d="M20 140L26 116" stroke="#9a9aa2" stroke-width="1.6"/><path d="M26 116l.8-4" stroke="#6a4a2a" stroke-width="2.6"/>`,
  doria:()=>`<g transform="translate(96 108) rotate(20)"><rect x="-1.6" y="0" width="3.2" height="32" fill="#8a6a3a"/><rect x="-3" y="-3" width="6" height="5" fill="${AL}"/></g>`,
  tahmasp:()=>`<g transform="translate(94 114)"><path d="M0 22Q-2 8 4 0Q10 8 8 22Z" fill="#c8201e"/><path d="M4 0V-8" stroke="#2f7a4a" stroke-width="1.4"/><path d="M4 -8Q0 -14 4 -16Q8 -14 4 -8Z" fill="#e8a02a"/></g>`
 };
 const BG={kanuni:'osmSaray',mustafa:'sehzade',sinan:'mimar',ebussuud:'kitap',mihrimah:'kafes',sokollu:'vezir',matrakci:'nakkas',piri:'harita',fuzuli:'sair',michelangelo:'atolye',tiziano:'ronesans',cellini:'atolye',doria:'deniz',nostradamus:'sair',henri:'kral',ivan:'rus',tahmasp:'safevi',ferdinand:'habsburg',zygmunt:'leh',devlet:'bozkir',sachs:'atolyeAlm'};
 ARKA.deniz=deniz;
 const OZ={
  'kanuni-suleyman':{k:'kanuni',o:{tip:'padisah',kul:'osm',ten:'#e6c29a',sac:'#2a1c12',goz:'#4a2c18',yas:56,yuzTip:'dar',sakal:'sivri',elb:'#a01c28'}},
  'sehzade-mustafa':{k:'mustafa',o:{tip:'lord',kul:'osm',ten:'#e0b88e',sac:'#1a110a',goz:'#3a2412',yas:36,yuzTip:'orta',sakal:'ince'}},
  'mimar-sinan':{k:'sinan',o:{tip:'tuccar',kul:'osm',ten:'#dcb48a',sac:'#d8d2c6',goz:'#4a3018',yas:70,yuzTip:'orta',sakal:'tam'}},
  'ebussuud-efendi':{k:'ebussuud',o:{tip:'tuccar',kul:'osm',ten:'#e6c8a6',sac:'#d8d2c6',goz:'#3a2a18',yas:64,yuzTip:'genis',sakal:'uzun'}},
  'mihrimah-sultan':{k:'mihrimah',o:{tip:'kiz',kul:'osm',ten:'#f0d0b0',sac:'#1a110a',goz:'#3a2412',elb:'#6a2a8a',ruh:'mutlu'}},
  'sokollu-mehmed':{k:'sokollu',o:{tip:'lord',kul:'osm',ten:'#d8aa80',sac:'#1a110a',goz:'#3a2a1a',yas:46,yuzTip:'dar',sakal:'tam',elb:'#7a1f1f'}},
  'matrakci-nasuh':{k:'matrakci',o:{tip:'tuccar',kul:'osm',ten:'#d4a47c',sac:'#a8a094',goz:'#4a3018',yas:60,yuzTip:'orta',sakal:'biyik'}},
  'piri-reis':{k:'piri',o:{tip:'tuccar',kul:'osm',ten:'#c89a70',sac:'#d8d2c6',goz:'#2a4a6a',yas:80,yuzTip:'dar',sakal:'uzun'}},
  'fuzuli-sair':{k:'fuzuli',o:{tip:'tuccar',kul:'osm',ten:'#d8b088',sac:'#8a8478',goz:'#3a2412',yas:58,yuzTip:'dar',sakal:'kisa',ruh:'utangac'}},
  'michelangelo-b':{k:'michelangelo',o:{tip:'tuccar',kul:'ita',ten:'#ecc8a6',sac:'#2a1c14',goz:'#4a3a2a',yas:62,yuzTip:'genis',sakal:'sivri'}},
  'tiziano-v':{k:'tiziano',o:{tip:'lord',kul:'ita',ten:'#ecc8a6',sac:'#8a8478',goz:'#4a3018',yas:70,yuzTip:'orta',sakal:'tam'}},
  'cellini-b':{k:'cellini',o:{tip:'delikanli',kul:'ita',ten:'#e2b890',sac:'#3a2418',goz:'#3a2412',yas:44,yuzTip:'orta',sakal:'biyik',ruh:'mutlu'}},
  'andrea-doria':{k:'doria',o:{tip:'lord',kul:'ita',ten:'#e2b890',sac:'#d8d2c6',goz:'#3a5a7a',yas:84,yuzTip:'dar',sakal:'tam'}},
  'nostra-damus':{k:'nostradamus',o:{tip:'tuccar',kul:'fra',ten:'#f0d4b8',sac:'#8a8478',goz:'#4a3a2a',yas:52,yuzTip:'dar',sakal:'uzun'}},
  'henri-ii':{k:'henri',o:{tip:'padisah',kul:'fra',ten:'#f0d0b2',sac:'#2a1c14',goz:'#3a2a1a',yas:40,yuzTip:'orta',sakal:'sivri',elb:'#14141e'}},
  'ivan-grozny':{k:'ivan',o:{tip:'padisah',kul:'mos',ten:'#f0d4b8',sac:'#5a3a1c',goz:'#3a4a6a',yas:42,yuzTip:'dar',sakal:'uzun',elb:'#c8a038'}},
  'sah-tahmasp':{k:'tahmasp',o:{tip:'padisah',kul:'saf',ten:'#e0b890',sac:'#1a110a',goz:'#2a1c10',yas:44,yuzTip:'orta',sakal:'biyik',elb:'#2a8a9a'}},
  'ferdinand-i':{k:'ferdinand',o:{tip:'padisah',kul:'alm',ten:'#f2d6c0',sac:'#7a5a30',goz:'#5a7a4a',yas:50,yuzTip:'genis',sakal:'sivri',elb:'#14141a'}},
  'zygmunt-august':{k:'zygmunt',o:{tip:'padisah',kul:'leh',ten:'#f2d6c0',sac:'#5a3a1c',goz:'#4a6a9a',yas:38,yuzTip:'orta',sakal:'palabiyik',elb:'#8a1e24'}},
  'devlet-giray':{k:'devlet',o:{tip:'padisah',kul:'kir',ten:'#d4a47c',sac:'#1a110a',goz:'#2a1c10',yas:50,yuzTip:'genis',sakal:'palabiyik',elb:'#1f4a6a'}},
  'hans-sachs':{k:'sachs',o:{tip:'tuccar',kul:'alm',ten:'#ecc8a6',sac:'#a8a094',goz:'#4a6a9a',yas:60,yuzTip:'genis',sakal:'tam',ruh:'mutlu'}}
 };
 /* komutan / lord takımları: kültüre göre miğfer, kavuk, zırh */
 const celik=(P,y)=>`<path d="M26 108Q40 118 60 ${y} Q80 118 94 108L96 120Q78 130 60 ${y+8} Q42 130 24 120Z" fill="#9aa0aa" stroke="#4a4e58" stroke-width=".6"/><path d="M30 112Q60 126 90 112" stroke="#d8dce4" stroke-width=".7" fill="none" opacity=".7"/>${[0,1,2,3,4].map(i=>`<circle cx="${34+i*13}" cy="${114+Math.sin(i/4*Math.PI)*6}" r="1" fill="#d8dce4"/>`).join('')}`;
 const KOM={
  osm:{b:P=>turban(P,{cy:33,rx:25,ry:12,c:'#e8dcc0',d:'#a89870',kav:'#2a5a8a',ust:12,n:5})+sorguc(60,22,14,2.2),g:P=>gov(P,P.elb,'#14100e')+kurk('#6a4628','#3e2614')+gom+dugme(60,108,5,6.5)+`<path d="M26 118Q60 128 94 118" stroke="#9aa0aa" stroke-width="2" fill="none" opacity=".7"/>`},
  saf:{b:P=>`<path d="M${P.L-3} 46Q${P.L-4} 26 60 24Q${P.R+4} 26 ${P.R+3} 46Q60 38 ${P.L-3} 46Z" fill="#f4eee0"/><path d="M${P.L-3} 46Q60 54 ${P.R+3} 46" stroke="#b8ae96" stroke-width="1.4" fill="none"/><path d="M56 24L58 2H62L64 24Z" fill="#c8201e"/><path d="M58 2H62" stroke="${AL}" stroke-width="2"/>`,g:P=>gov(P,P.elb,'#0c1620')+gom+celik(P,124)},
  mos:{b:P=>`<path d="M${P.L-3} 46Q${P.L-3} 12 60 10Q${P.R+3} 12 ${P.R+3} 46Q60 40 ${P.L-3} 46Z" fill="#3a2a1e"/><path d="M${P.L-4} 40Q60 52 ${P.R+4} 40V50Q60 62 ${P.L-4} 50Z" fill="#5a4a3a"/>${Array.from({length:22},(_,i)=>`<path d="M${P.L-3+i*((P.R-P.L+6)/21)} ${42+Math.sin(i/21*Math.PI)*7} q.4 -2 1.4 -3" stroke="#8a7458" stroke-width=".6" fill="none"/>`).join('')}`,g:P=>gov(P,P.elb,'#1a0e0a')+kurk('#5a3a20','#2a180c')+gom},
  leh:{b:P=>`<path d="M${P.L-3} 46Q${P.L-3} 18 60 16Q${P.R+3} 18 ${P.R+3} 46Q60 38 ${P.L-3} 46Z" fill="${P.elb}"/><path d="M${P.L-5} 40Q60 54 ${P.R+5} 40V50Q60 64 ${P.L-5} 50Z" fill="#6a5a4a"/>${mucev(60,32,2.4,'#c8201e')}<path d="M62 28Q74 4 88 2Q80 12 72 28Z" fill="#f6f2ea"/>`,g:P=>gov(P,P.elb,'#14080a')+kurk('#6a5a4a','#3a2e22')+gom+dugme(60,110,4,7)},
  kir:{b:P=>`<path d="M${P.L-2} 46Q${P.L-3} 14 60 10Q${P.R+3} 14 ${P.R+2} 46Q60 40 ${P.L-2} 46Z" fill="#2a2018"/><path d="M${P.L-4} 36Q60 50 ${P.R+4} 36V50Q60 62 ${P.L-4} 50Z" fill="#4a3a2a"/>`,g:P=>gov(P,P.elb,'#0a1c2c')+kurk('#4a3a2a','#2a2018')+gom},
  eur:{b:P=>`<path d="M${P.L-4} 44Q${P.L-5} 22 60 20Q${P.R+5} 22 ${P.R+4} 44Q60 36 ${P.L-4} 44Z" fill="#1a1620"/><path d="M${P.L-5} 44Q60 53 ${P.R+5} 44" stroke="#3a3440" stroke-width="2" fill="none"/><path d="M${P.R-6} 28Q${P.R+16} 6 ${P.R+16} 30Q${P.R+8} 20 ${P.R-2} 32Z" fill="#e8e2d4"/>`,g:P=>gov(P,P.elb,'#08080e')+gorgun(100)+celik(P,124)}
 };
 const kulK=k=>({osm:'osm',kir:'kir',saf:'saf',mos:'mos',leh:'leh'})[k]||(['ita','ven','fra','alm'].includes(k)?'eur':'osm');
 const BGK={osm:'vezir',saf:'safevi',mos:'rus',leh:'leh',kir:'bozkir',eur:'ronesans'};
 let cur=null;
 const _bas=basCiz,_gov=govdeCiz;
 basCiz=function(P){if(cur&&cur.b)return cur.b(P);return _bas.apply(this,arguments);};
 govdeCiz=function(o,P){if(cur&&cur.g)return cur.g(Object.assign({},P,{elb:o.elb||P.elb}));return _gov.apply(this,arguments);};
 const _p1=portre;
 portre=function(o){o=o||{};let ent=null,key=o.seed;
  if(OZ[key]){const z=OZ[key];ent={b:B[z.k],g:G[z.k],on:ON[z.k],bg:ARKA[BG[z.k]],o:z.o};}
  else if(o.tip==='lord'&&/lord$/.test(String(o.seed||''))){const kk=kulK(o.kul),T=KOM[kk]||KOM.osm;ent={b:T.b,g:T.g,bg:ARKA[BGK[kk]],o:{}};}
  if(!ent)return _p1.apply(this,arguments);
  const oo=Object.assign({},o,ent.o,{seed:o.seed,uid:o.uid,ruh:o.ruh||ent.o.ruh,konusuyor:o.konusuyor,yas:ent.o.yas!=null?ent.o.yas:o.yas});
  cur=ent;let h;try{window.__ozBg=ent.bg;h=_p1.call(this,oo);}finally{cur=null;window.__ozBg=null;}
  if(ent.on)h=h.replace(/(<\/g>)(<rect width="120" height="140" fill="none" stroke="#000")/,'$1'+ent.on()+'$2');
  return h;};
 /* arka plan: portre sarmalayıcıdan önce çalışan arkaPlan çağrısını özel ile değiştir */
 window.__ozArka=function(id){return window.__ozBg?window.__ozBg(id):null;};
})();


/* ===== Adım 72: AÇILIŞ EKRANI, AYARLAR, KAYITLAR (otomatik + 5 yuva + bulut) ===== */
(function(){
 const E=x=>esc(x==null?'':String(x));
 const SLK='tg_slot_',SAY=5,ONCEKI='tg_onceki';
 const SL={uid:null,bulut:{},durum:'',sync:false};
 const sv=k=>{const c=CFG||{};const m=c.vMas!=null?c.vMas:1,x=c[k]!=null?c[k]:1;return m*x;};
 window.sesVol=sv;
 const para=n=>Math.round(n||0).toLocaleString('tr-TR');
 const zOnce=ms=>{if(!ms)return '';const d=Date.now()-ms;if(d<60e3)return 'az önce';if(d<3600e3)return Math.round(d/60e3)+' dk önce';if(d<86400e3)return Math.round(d/3600e3)+' sa önce';const t=new Date(ms);return t.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' '+t.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});};
 const yenile=()=>{try{if($('#ov')&&!$('#ov').hidden){if($('#ovt').textContent==='Kayıtlar')kayitMenuAc();else menuAc();}else render();}catch(e){}};
 const meta=s=>{let y='';try{y=Math.floor(s.yil0+s.gun/365);}catch(e){}return {ad:s.ad||'Adsız',gun:s.gun||0,yil:y,para:Math.round(s.para||0),itibar:Math.round(s.itibar||0),sehir:s.sehir||'',civ:s.civ?s.civ.k:'osm',cins:s.cins||'e',zorluk:s.zorluk||'normal',asker:(s.asker&&s.asker.sayi)||0,z:s._z||Date.now()};};
 const sehirAd=c=>{try{return CITIES[c]?CITIES[c].ad:'';}catch(e){return '';}};
 /* ---------- yuva depolama ---------- */
 const yuvaOku=i=>{try{const r=localStorage.getItem(SLK+i);return r?JSON.parse(r):null;}catch(e){return null;}};
 async function yuvaIcerik(rec){const j=rec.gz?await bulutAc(rec.gz):rec.ham;return JSON.parse(j);}
 function yuvaRef(i){return BULUT&&BULUT.db&&SL.uid?BULUT.db.doc('data/users/'+SL.uid+'/slot'+i):null;}
 async function yuvaYaz(i){if(!S||S.ekran!=='oyun')return false;S._z=Date.now();const j=JSON.stringify(S);const gz=await bulutSikistir(j);const rec={v:SURUM,z:S._z,m:meta(S)};if(gz)rec.gz=gz;else rec.ham=j;
  try{localStorage.setItem(SLK+i,JSON.stringify(rec));}catch(e){return false;}
  buluttaYaz(i,rec);return true;}
 async function buluttaYaz(i,rec){try{if(CFG.bulut===false)return;const r=yuvaRef(i);if(!r)return;if(!rec.gz&&(rec.ham||'').length>240000)return;await r.set(rec);SL.bulut[i]=rec.z;yenileKayit();}catch(e){SL.durum='hata';}}
 /* 162: yeni hayata başlarken eski oyun kaybolmasın: otomatik kaydı boş bir yuvaya (yoksa önceki oyuna) yedekle */
 window.__eskiYedekle=function(){try{const j=localStorage.getItem(KAYIT);if(!j)return null;const k=JSON.parse(j);if(!k||k.ekran!=='oyun'||!(k.gun>0))return null;
  for(let i=0;i<SAY;i++){const r=yuvaOku(i);if(r&&r.m&&k._z&&r.m.z===k._z)return {yuva:i+1,ad:k.ad,zaten:true};}
  for(let i=0;i<SAY;i++){if(!yuvaOku(i)){const rec={v:SURUM,z:k._z||Date.now(),m:meta(k),ham:j};localStorage.setItem(SLK+i,JSON.stringify(rec));try{buluttaYaz(i,rec);}catch(e){}return {yuva:i+1,ad:k.ad};}}
  localStorage.setItem(ONCEKI,j);return {yuva:0,ad:k.ad};}catch(e){return null;}};
 async function yuvaSil(i){try{localStorage.removeItem('tg_slot_'+i);}catch(e){}try{const r=yuvaRef(i);if(r)await r.delete();}catch(e){}delete SL.bulut[i];}
 async function yuvaAc(i){const rec=yuvaOku(i);if(!rec)return false;let k;try{k=await yuvaIcerik(rec);}catch(e){return false;}if(!k||k.ekran!=='oyun')return false;
  if(S&&S.ekran==='oyun'){try{localStorage.setItem(ONCEKI,JSON.stringify(S));}catch(e){}}
  return kayitYukleObj(k);}
 async function senkron(sessiz){if(SL.sync||!BULUT.hazir||!BULUT.db||CFG.bulut===false)return;SL.sync=true;
  try{if(!SL.uid){const us=await window.claude.use('user');SL.uid=await us.id();}
   for(let i=1;i<=SAY;i++){const r=yuvaRef(i);if(!r)continue;let c=null;try{const sn=await r.get();c=sn&&sn.exists?sn.data():null;}catch(e){continue;}
    const l=yuvaOku(i);
    if(c&&c.v===SURUM&&(!l||c.z>l.z)){try{localStorage.setItem(SLK+i,JSON.stringify(c));}catch(e){}SL.bulut[i]=c.z;}
    else if(l&&(!c||l.z>c.z)){try{await r.set(l);SL.bulut[i]=l.z;}catch(e){}}
    else if(c)SL.bulut[i]=c.z;}
   SL.durum='tamam';}catch(e){SL.durum='hata';}
  SL.sync=false;if(!sessiz)try{toast('☁ Kayıtlar eşitlendi');}catch(e){}yenileKayit();}
 function yenileKayit(){try{if(S&&S.ekran==='baslangic'&&UI.girisSek==='kayit')render();else if($('#ov')&&!$('#ov').hidden&&$('#ovt').textContent==='Kayıtlar')kayitMenuAc();}catch(e){}}
 let dene=0;const bekle=()=>{if(BULUT&&BULUT.hazir){senkron(true);return;}if(++dene<40)setTimeout(bekle,700);};setTimeout(bekle,1200);
 /* ---------- kayıt paneli ---------- */
 function kartHTML(o){/* o:{ad,m,tip:'oto'|'yuva',i,bulut,z,oyunda} */
  const m=o.m;
  const por=m?portre({tip:m.cins==='kadin'?'kiz':'delikanli',kul:m.civ||'osm',seed:'oyuncu-'+m.ad,fi:m.fi,uid:'k'+(o.i||'o')}):'<div class="kbos">＋</div>';
  const zr=m?{kolay:'Kolay',normal:'Normal',zor:'Zor'}[m.zorluk]||'':'';
  const bil=m?`<div class="kad">${E(m.ad)}<small>${E(zr)}</small></div><div class="kst">📍 ${E(sehirAd(m.sehir))} · ${m.gun}. gün${m.yil?' · '+m.yil:''}</div><div class="kst">🪙 ${para(m.para)} · ⭐ ${m.itibar}${m.asker?` · 🛡 ${m.asker}`:''}</div><div class="kz">${zOnce(m.z)}${o.bulut?' · <span class="kb">☁ bulutta</span>':(o.tip==='yuva'?' · <span class="kc">yalnız cihazda</span>':'')}</div>`:`<div class="kad">${o.tip==='oto'?'Henüz kayıt yok':'Boş yuva'}</div><div class="kst">${o.tip==='oto'?'Oyun başlayınca kendiliğinden kaydedilir.':'Oyundayken buraya kaydedebilirsin.'}</div>`;
  let ey='';
  if(o.tip==='oto'){ey=m?`<button class="kb2 ana" data-a="otoYukle">⏵ Yükle</button>`:'';}
  else{const onS=UI.slotOnay===o.i,onD=UI.slotSilOnay===o.i;
   if(o.oyunda)ey+=`<button class="kb2 ${onS?'uyari':'ana'}" data-a="slotKaydet" data-i="${o.i}">${onS?'Üzerine yaz?':'💾 Kaydet'}</button>`;
   if(m)ey+=`<button class="kb2 ${o.oyunda?'':'ana'}" data-a="slotYukle" data-i="${o.i}">⏵ Yükle</button><button class="kb2 kucuk" data-a="slotKod" data-i="${o.i}" title="Kod">📤</button><button class="kb2 kucuk ${onD?'uyari':''}" data-a="slotSil" data-i="${o.i}">${onD?'Sil?':'🗑'}</button>`;}
  return `<div class="kslot${m?'':' bos'}${o.tip==='oto'?' oto':''}"><div class="kpor">${por}</div><div class="kbilgi">${bil}</div><div class="keylem">${ey}</div></div>`;}
 function otoMeta(){try{const k=yukle();return k?meta(k):null;}catch(e){return null;}}
 window.kayitlarHTML=function(oyunda){const om=otoMeta(),y=yedekBilgi();
  let h=`<div class="kp"><div class="kbul"><span>${bulutDurumHTML()}</span><button class="kb2 kucuk" data-a="slotSenk">${SL.sync?'…':'↻ Eşitle'}</button></div>
  <h4>⟳ Otomatik kayıt</h4>${kartHTML({tip:'oto',m:om,bulut:BULUT.durum==='kayitli'||BULUT.sonZ>0,oyunda})}
  ${y&&om&&y.gun!==om.gun?`<button class="kb2 yedek" data-a="yedekYukle">♻ Otomatik yedeğe dön · ${y.gun}. gün (${E(y.ad||'')})</button>`:''}
  <h4>💾 Elle kayıtlar</h4>`;
  for(let i=1;i<=SAY;i++){const r=yuvaOku(i);h+=kartHTML({tip:'yuva',i,m:r?r.m:null,bulut:!!(r&&SL.bulut[i]&&SL.bulut[i]>=r.z),oyunda});}
  let onc=null;try{onc=localStorage.getItem(ONCEKI);}catch(e){}
  if(onc&&oyunda)h+=`<button class="kb2 yedek" data-a="slotGeri">↩ Son yüklemeden önceki oyuna dön</button>`;
  h+=`<h4>📦 Kod ile taşı</h4><div class="kkod"><button class="kb2" data-a="kayitDisa">📤 Mevcut oyunu kodla dışa aktar</button><button class="kb2" data-a="girisKod2">📥 Kod yükle</button></div>${UI.girisKod?`<textarea id="kayitGir" class="kodalan" placeholder="TG1:..."></textarea><button class="go" data-a="kayitIceYukle">Yükle</button>`:''}
  <p class="note">Otomatik kayıt oyun boyunca kendiliğinden güncellenir. Elle kayıtlar ayrı yuvalara yazılır; hepsi hesabına bağlı bulutta da saklanır, başka cihazdan devam edebilirsin.</p></div>`;
  return h;};
 window.kayitMenuAc=function(){const o=$('#ov');$('#ovt').textContent='Kayıtlar';$('#ovc').innerHTML=kayitlarHTML(!!(S&&S.ekran==='oyun'));o.hidden=false;};
 /* ---------- ayarlar ---------- */
 const kay=(k,ad,ik,ad2,v)=>{const x=Math.round((CFG[k]!=null?CFG[k]:1)*100);return `<div class="vrow"><label><span>${ik} ${ad}</span><b id="vl_${k}">${x}%</b></label><input type="range" min="0" max="100" step="5" value="${x}" data-v="${k}" style="--p:${x}%"></div>`;};
 const seg2=(a,v,secili,etk)=>`<div class="seg">${etk.map(([x,t])=>`<button class="${secili===x?'on':''}" data-a="${a}" data-v="${x}">${t}</button>`).join('')}</div>`;
 window.ayarlarHTML=function(oyunda){const sk=UI.ayarSek||'ses';
  const tab=`<div class="ayartab">${[['ses','🔊 Ses'],['gor','🖼 Görüntü'],['oyun','⚔ Oyun']].map(([k,t])=>`<button class="${sk===k?'on':''}" data-a="ayarSek" data-k="${k}">${t}</button>`).join('')}</div>`;
  let ic='';
  if(sk==='ses'){const ac=CFG.ses!==false;
   ic=`<div class="seg"><button class="${ac?'on':''}" data-a="sesSet" data-v="1">🔊 Ses açık</button><button class="${ac?'':'on'}" data-a="sesSet" data-v="0">🔇 Tamamen sessiz</button></div>
   <div class="vgrp ${ac?'':'sol'}">${kay('vMas','Genel ses','🎚')}${kay('vMuz','Müzik','🎼')}${kay('vSfx','Efektler','⚔')}${kay('vAmb','Ortam sesi','🏙')}</div>
      <label>Titreşim</label>${seg2('titSet','',CFG.tit===false?'0':'1',[['1','📳 Açık'],['0','Kapalı']])}
   <p class="note">Müzik menüde, şehirde, yolda ve savaşta çalar. “Müzik” ve “Genel ses” kaydırıcıları anında etki eder. Telefonun sessiz modu açıksa ses gelmeyebilir.</p>`;}
  else if(sk==='gor'){
   ic=`<label>Yazı boyutu</label><div class="seg">${['A−','A','A+','A++'].map((x,i)=>`<button class="${CFG.fs===i?'on':''}" data-a="fs" data-i="${i}">${x}</button>`).join('')}</div>
   <label>Tema</label><div class="temagrid">${TEMALAR.map(([k,ad,bg,ac],i)=>`<button class="tema ${CFG.sk===i?'on':''}" data-a="sk" data-i="${i}" style="background:${bg};color:${ac};border-color:${CFG.sk===i?ac:'transparent'}"><i style="background:${ac}"></i>${ad}</button>`).join('')}</div>
   <label>Efekt kalitesi</label>${seg2('fxSet','',CFG.fx||'y',[['y','✨ Yüksek'],['o','Dengeli'],['d','🔋 Düşük']])}
   <label>Harita çizimi</label>${seg2('hbSet','',(CFG.hb===true&&CFG.hbv===2)?'1':'0',[['1','⚡ Hızlı'],['0','Klasik']])}
   <label>Hareket</label><div class="seg"><button class="${CFG.az?'':'on'}" data-a="azSet" data-v="0">Animasyonlar açık</button><button class="${CFG.az?'on':''}" data-a="azSet" data-v="1">Azalt (pil dostu)</button></div>
   <label>Okunabilirlik</label>${seg2('konSet','',CFG.kon?'1':'0',[['0','Normal'],['1','◐ Yüksek kontrast']])}
   <label>Ekran</label>${seg2('uyanSet','',CFG.uyan?'1':'0',[['0','Kendiliğinden kapansın'],['1','☀ Açık kalsın']])}
   <p class="note">Telefon ısınıyorsa ya da pil çabuk bitiyorsa efekt kalitesini Düşük yap.</p>`;}
  else{
   ic=`<label>Zorluk${oyunda?' (bu oyun)':' (yeni oyunlar için)'}</label><div class="zorgrid">${Object.keys(ZORLUK).map(k=>{const on=oyunda?(S.zorluk||'normal')===k:(CFG.zorluk||'normal')===k;return `<button class="chip ${on?'on':''}" data-a="zorlukSet" data-k="${k}">${ZORLUK[k].i} ${ZORLUK[k].ad}<small>${ZORLUK[k].m}</small></button>`;}).join('')}</div>
   <label>Özellikler</label><div class="seg"><button class="${CFG.hepsiAcik?'':'on'}" data-a="hepsiAcik" data-v="0">Kademeli açılsın (önerilen)</button><button class="${CFG.hepsiAcik?'on':''}" data-a="hepsiAcik" data-v="1">Hepsi baştan açık</button></div>
   <label>Bulut yedeği</label>${seg2('bulutSet','',CFG.bulut===false?'0':'1',[['1','☁ Açık'],['0','Kapalı']])}<p class="note">${bulutDurumHTML()}</p>
   <label>Kayıtlar</label><button class="alt" data-a="${S&&S.ekran==='oyun'?'kayitAc':'girisSek'}" data-k="kayit">💾 Kayıtları aç</button>`;}
  return tab+`<div class="ayaric">${ic}</div>`;};
 /* ---------- görüntü ayarları ---------- */
 const _ay=ayarla;ayarla=function(){_ay.apply(this,arguments);try{const d=document.documentElement;if(CFG.fx&&CFG.fx!=='y')d.dataset.fx=CFG.fx;else delete d.dataset.fx;if(CFG.kon)d.dataset.kon='1';else delete d.dataset.kon;}catch(e){}};
 let wl=null;const uyan=async()=>{try{if(CFG.uyan&&navigator.wakeLock&&!document.hidden){wl=await navigator.wakeLock.request('screen');}else if(wl){wl.release();wl=null;}}catch(e){}};
 if(document.body)document.addEventListener('visibilitychange',()=>{if(!document.hidden)uyan();});
 /* ---------- açılış ekranı ---------- */
 const _eb=ekranBaslangic;
 const sabit=sk=>{UI.girisSek=sk;let h='';try{h=_eb();}catch(e){}return h;};
 function nasilIcerik(sk){const old=UI.girisSek;let h=sabit(sk);UI.girisSek=old;const m=h.match(/<div class="nasil">[\s\S]*?<\/div>/);return (m?m[0]:'').replace('oyun kendiliğinden kaydeder ve 10 günde bir yedek alır; ☰ menüsünden kodla başka cihaza taşırsın.','oyun kendiliğinden kaydeder ve bulutuna yedekler; ☰ › Kayıtlar’dan 5 elle yuva kullanabilirsin.').replace('Kayıtlar yalnız bu cihazın tarayıcısında durur; önemli ilerlemeyi kodla yedekle.','Kayıtların hesabına bağlı bulutta da yedeklenir; başka cihazdan devam edebilirsin.');}
 const tugra=`<svg class="g2tug" viewBox="0 0 90 90"><defs><radialGradient id="tgR" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#4a1a22"/><stop offset="1" stop-color="#14080a"/></radialGradient><linearGradient id="tgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#7a5414"/></linearGradient></defs>
  <circle cx="45" cy="45" r="42" fill="url(#tgR)" stroke="url(#tgG)" stroke-width="2.6"/><circle cx="45" cy="45" r="37" fill="none" stroke="#d9a441" stroke-opacity=".5" stroke-dasharray="1.6 2.4"/>
  ${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<circle cx="${(45+Math.cos(a)*39.5).toFixed(1)}" cy="${(45+Math.sin(a)*39.5).toFixed(1)}" r="1.1" fill="#f2c75c"/>`}).join('')}
  <path d="M60 24a18 18 0 1 0 0 34a14 14 0 1 1 0-34z" fill="url(#tgG)" opacity=".9"/>
  <path d="M30 70V44Q30 28 45 26Q60 28 60 44V70Z" fill="#0a0406" opacity=".9"/><path d="M33 44h24v6H33zM36 50v20M54 50v20" fill="url(#tgG)" stroke="#0a0406" stroke-width=".6"/><path d="M33 44Q45 38 57 44" stroke="url(#tgG)" stroke-width="2" fill="none"/><path d="M45 28l2.4 5h-4.8z" fill="url(#tgG)"/>
  <path d="M60 70L84 62L66 74Z" fill="#000" opacity=".4"/></svg>`;
 const kor=Array.from({length:18},(_,i)=>`<i style="left:${(i*53)%100}%;--d:${6+(i%6)*1.6}s;--w:${(i*17)%9-4}vw;animation-delay:${-(i%9)*1.3}s;--s:${.6+(i%4)*.35}"></i>`).join('');
 ekranBaslangic=function(){const sk=UI.girisSek||'ana',kayO=yukle();let ic='';
  const ust=`<div class="g2ust"><button class="g2ik" data-a="sesHizli" aria-label="Ses">${CFG.ses===false?'🔇':'🔊'}</button><button class="g2ik" data-a="girisSek" data-k="ayar" aria-label="Ayarlar">⚙</button></div>`;
  if(sk==='ana'){
   const m=kayO?meta(kayO):null;
   const dev=m?`<button class="g2btn devam" data-a="devam"><span class="g2por">${portre({tip:m.cins==='kadin'?'kiz':'delikanli',kul:m.civ||'osm',seed:'oyuncu-'+m.ad,fi:m.fi,uid:'gd'})}</span><span class="g2m"><b>⏵ Devam et</b><em>${E(m.ad)} · ${m.gun}. gün${m.yil?' · '+m.yil:''}</em><small>📍 ${E(sehirAd(m.sehir))} · 🪙 ${para(m.para)} · ⭐ ${m.itibar}</small></span></button>`:'';
   ic=`${dev}<button class="g2btn yeni ${m?'':'bas'}" data-a="yeni"><span class="g2ic">⚔</span><span class="g2m"><b>Yeni hayat</b><small>${ZORLUK[CFG.zorluk||'normal'].i} ${ZORLUK[CFG.zorluk||'normal'].ad} · yetimden tahta</small></span></button>
   <div class="g2izgara"><button class="g2btn kucuk" data-a="girisSek" data-k="kayit"><span class="g2ic">💾</span><b>Kayıtlar</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="ayar"><span class="g2ic">⚙</span><b>Ayarlar</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="nasil"><span class="g2ic">📖</span><b>Nasıl oynanır</b></button><button class="g2btn kucuk" data-a="girisSek" data-k="hakkinda"><span class="g2ic">✦</span><b>Hakkında</b></button></div>`;}
  else{
   const bas={kayit:'💾 Kayıtlar',ayar:'⚙ Ayarlar',nasil:'📖 Nasıl oynanır',hakkinda:'✦ Hakkında'}[sk]||'';
   const govde=sk==='kayit'?kayitlarHTML(false):sk==='ayar'?ayarlarHTML(false):nasilIcerik(sk);
   ic=`<div class="g2panel"><div class="g2pb"><button class="g2geri" data-a="girisSek" data-k="ana">‹ Ana menü</button><h3>${bas}</h3></div><div class="g2pi">${govde}</div></div>`;}
  return `<div class="giris g2 ${sk==='ana'?(kayO?'dv':''):'ic'}"><div class="g2hero">${girisSvg()}<div class="g2isik"></div><div class="g2kor">${kor}</div>${ust}
   <div class="g2baslik">${sk==='ana'?tugra:''}<h1>The Last Heir</h1><div class="g2alt">⚜ Yetimden hükümdara ⚜</div><div class="g2yil">Anno Domini MDL · H. 957</div></div></div>
   <div class="g2menu">${ic}</div><div class="g2dip">${bulutDurumHTML()}<span>v72</span></div></div>`;};
 /* ---------- olaylar (yakalama aşaması) ---------- */
 const sesHaz=()=>{try{window.sesGuncelle&&window.sesGuncelle();}catch(e){}};
 if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  const dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
  if(a==='ayarSek'){dur();UI.ayarSek=b.dataset.k;yenile();return;}
  if(a==='sesSet'){dur();CFG.ses=b.dataset.v==='1';cfgKaydet();if(!CFG.ses){try{window.muzikDur&&window.muzikDur();window.ambSet&&window.ambSet(null);}catch(e){}}else{try{window.muzikKur&&window.muzikKur();window.ambKur&&window.ambKur();}catch(e){}}yenile();return;}
  if(a==='sesHizli'){dur();CFG.ses=CFG.ses===false;cfgKaydet();if(CFG.ses===false){try{window.muzikDur&&window.muzikDur();}catch(e){}}else{try{window.muzikKur&&window.muzikKur();SFX.tik();}catch(e){}}yenile();return;}
  if(a==='sesDene'){dur();try{SFX[b.dataset.k]&&SFX[b.dataset.k]();}catch(e){}return;}
  if(a==='titSet'){dur();CFG.tit=b.dataset.v==='1';cfgKaydet();if(CFG.tit)titre(30);yenile();return;}
  if(a==='fxSet'){dur();CFG.fx=b.dataset.v;cfgKaydet();ayarla();yenile();return;}
  if(a==='hbSet'){dur();CFG.hb=b.dataset.v==='1';CFG.hbv=2;cfgKaydet();yenile();return;}
  if(a==='konSet'){dur();CFG.kon=b.dataset.v==='1';cfgKaydet();ayarla();yenile();return;}
  if(a==='uyanSet'){dur();CFG.uyan=b.dataset.v==='1';cfgKaydet();uyan();yenile();return;}
  if(a==='bulutSet'){dur();CFG.bulut=b.dataset.v==='1';cfgKaydet();if(CFG.bulut&&S&&S.ekran==='oyun')bulutYaz(true);if(CFG.bulut)senkron(true);yenile();return;}
  if(a==='kayitAc'){dur();kayitMenuAc();return;}
  if(a==='slotSenk'){dur();if(!BULUT.hazir){toast('Bulut bu görünümde kullanılamıyor');return;}senkron(false);yenile();return;}
  if(a==='otoYukle'){dur();if(S&&S.ekran==='oyun'){try{localStorage.setItem(ONCEKI,JSON.stringify(S));}catch(e){}}const k=yukle();if(k){const j=JSON.parse(JSON.stringify(k));if(S&&S.ekran==='oyun')kayitYukleObj(j);else{const d=document.querySelector('[data-a="devam"]');S=k;if(!S.intikam){intikamKur();S.parsomen=true;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';$('#ov').hidden=true;render();zamanla();}}return;}
  if(a==='slotKaydet'){dur();const i=+b.dataset.i,var_=yuvaOku(i);if(var_&&UI.slotOnay!==i){UI.slotOnay=i;yenile();setTimeout(()=>{if(UI.slotOnay===i){UI.slotOnay=null;yenile();}},3500);return;}UI.slotOnay=null;kaydet();yuvaYaz(i).then(ok=>{toast(ok?'💾 Yuva '+i+' kaydedildi':'Kaydedilemedi (depolama dolu olabilir)');try{SFX.coin();}catch(e){}yenile();});return;}
  if(a==='slotYukle'){dur();const i=+b.dataset.i;yuvaAc(i).then(ok=>{if(!ok)toast('Yuva okunamadı');});return;}
  if(a==='slotSil'){dur();const i=+b.dataset.i;if(UI.slotSilOnay!==i){UI.slotSilOnay=i;yenile();setTimeout(()=>{if(UI.slotSilOnay===i){UI.slotSilOnay=null;yenile();}},3500);return;}UI.slotSilOnay=null;yuvaSil(i).then(()=>{toast('Yuva silindi');yenile();});return;}
  if(a==='slotKod'){dur();const i=+b.dataset.i,r=yuvaOku(i);if(!r)return;yuvaIcerik(r).then(k=>{const kod='TG1:'+btoa(unescape(encodeURIComponent(JSON.stringify(k))));const h=`<label>Yuva ${i} kodu (${Math.round(kod.length/1024)} KB)</label><textarea id="kayitKod" readonly style="width:100%;height:160px;font-size:11px">${kod}</textarea><button class="go" data-a="kayitKopyala">📋 Kopyala</button><p class="note">Başka cihazda Kayıtlar › Kod yükle ile devam edersin.</p>`;if($('#ov')&&!$('#ov').hidden||S.ekran==='oyun'){$('#ovt').textContent='Kayıt kodu';$('#ovc').innerHTML=h;$('#ov').hidden=false;}else{$('#ovt').textContent='Kayıt kodu';$('#ovc').innerHTML=h;$('#ov').hidden=false;}});return;}
  if(a==='slotGeri'){dur();let r=null;try{r=JSON.parse(localStorage.getItem(ONCEKI));}catch(e){}if(r&&r.ekran==='oyun'){kayitYukleObj(r);try{localStorage.removeItem(ONCEKI);}catch(e){}}return;}
  if(a==='kayitDisa'&&!(S&&S.ekran==='oyun')){dur();let k=null;try{k=yukle();}catch(e){}if(!k){toast('Dışa aktarılacak kayıt yok');return;}const kod='TG1:'+btoa(unescape(encodeURIComponent(JSON.stringify(k))));$('#ovt').textContent='Kayıt kodu';$('#ovc').innerHTML=`<label>Kayıt kodun (${Math.round(kod.length/1024)} KB)</label><textarea id="kayitKod" readonly style="width:100%;height:160px;font-size:11px">${kod}</textarea><button class="go" data-a="kayitKopyala">📋 Kopyala</button><p class="note">Bu kodu not defterine ya da kendine mesaj olarak sakla. Başka cihazda Kayıtlar › Kod yükle ile devam edersin.</p>`;$('#ov').hidden=false;return;}
  if(a==='girisKod2'){dur();UI.girisKod=!UI.girisKod;yenile();return;}
 },true);
 if(document.body)document.addEventListener('input',ev=>{const t=ev.target;if(!t||!t.matches||!t.matches('input[data-v]'))return;const k=t.dataset.v,v=Math.max(0,Math.min(1,(+t.value)/100));CFG[k]=v;t.style.setProperty('--p',t.value+'%');const l=document.getElementById('vl_'+k);if(l)l.textContent=t.value+'%';sesHaz();clearTimeout(window.__vt);window.__vt=setTimeout(cfgKaydet,250);});
 if(document.body)document.addEventListener('change',ev=>{const t=ev.target;if(!t||!t.matches||!t.matches('input[data-v]'))return;cfgKaydet();sesHaz();try{const k=t.dataset.v;if(k==='vSfx'||k==='vMas')SFX.kilic&&SFX.tok();else if(k==='vAmb'||k==='vMuz')SFX.tik();}catch(e){}});
 /* oyun menüsüne Kayıtlar düğmesi */
 const _mn=menuAc;menuAc=function(){_mn.apply(this,arguments);try{const c=$('#ovc');if(c&&S&&S.ekran==='oyun'&&!c.querySelector('[data-a="kayitAc"][data-top]')){c.innerHTML=c.innerHTML.replace('<label>Oyun</label>','<label>Oyun</label><button class="go" data-top="1" data-a="kayitAc">💾 Kayıtlar · otomatik + 5 yuva</button>');}}catch(e){}};
 ayarla();setTimeout(uyan,500);
 /* CSS */
 const css=`
.giris.g2{min-height:100vh;display:flex;flex-direction:column;background:linear-gradient(#120a10,#0a0608);position:relative}
.g2hero{position:relative;height:56vh;min-height:360px;overflow:hidden;border-bottom:1px solid rgba(217,164,65,.6)}
.giris.ic .g2hero{height:168px;min-height:168px}
.giris.dv .g2hero{height:40vh;min-height:300px}.giris.dv .g2tug{width:66px;height:66px}
.g2hero .girissvg{position:absolute;inset:0;width:100%;height:100%}
.g2hero::after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(10,6,8,.92));pointer-events:none}
.g2isik{position:absolute;left:50%;top:38%;width:280px;height:280px;margin:-140px;background:radial-gradient(circle,rgba(255,214,140,.35),transparent 65%);animation:g2n 6s ease-in-out infinite;pointer-events:none}
@keyframes g2n{50%{opacity:.55;transform:scale(1.08)}}
.g2kor{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.g2kor i{position:absolute;bottom:-10px;width:3px;height:3px;border-radius:50%;background:#ffc46b;box-shadow:0 0 6px 2px rgba(255,170,70,.7);opacity:0;transform:scale(var(--s));animation:g2k var(--d) linear infinite}
@keyframes g2k{0%{opacity:0;transform:translate(0,0) scale(var(--s))}10%{opacity:.9}100%{opacity:0;transform:translate(var(--w),-48vh) scale(var(--s))}}
.g2ust{position:absolute;right:10px;top:10px;display:flex;gap:8px;z-index:3}
.g2ik{width:40px;height:40px;border-radius:50%;border:1px solid rgba(217,164,65,.7);background:rgba(20,10,8,.65);color:#f2dca4;font-size:19px;backdrop-filter:blur(3px)}
.g2baslik{position:absolute;left:0;right:0;bottom:16px;text-align:center;z-index:2}
.giris.ic .g2baslik{bottom:10px}
.g2tug{width:86px;height:86px;display:block;margin:0 auto 6px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.7));animation:g2t 5s ease-in-out infinite}
@keyframes g2t{50%{transform:translateY(-3px)}}
.g2baslik h1{font-family:Cinzel,'Palatino Linotype',Georgia,serif;font-size:36px;letter-spacing:1.5px;margin:0;background:linear-gradient(100deg,#b8892a 0%,#fff0b0 38%,#d9a441 52%,#fff0b0 66%,#b8892a 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:g2s 5s linear infinite;filter:drop-shadow(0 3px 8px rgba(0,0,0,.9))}
.giris.ic .g2baslik h1{font-size:28px}
@keyframes g2s{to{background-position:-220% 0}}
.g2alt{color:#e8c25a;letter-spacing:3px;font-size:13px;margin-top:2px}.g2yil{color:#cdbb98;font-size:11px;letter-spacing:2px;opacity:.85;margin-top:2px}
.giris.ic .g2alt,.giris.ic .g2yil{display:none}
.g2menu{padding:14px 14px 8px;display:flex;flex-direction:column;gap:10px}
.g2btn{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid #b88a3a;background:linear-gradient(#3a2418,#1f130c);color:#f6e8c8;font:inherit;box-shadow:0 4px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,230,160,.18);position:relative;overflow:hidden;animation:g2i .5s ease both}
.g2btn::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,240,200,.14) 50%,transparent 60%);background-size:250% 100%;background-position:130% 0;animation:g2p 5s ease-in-out infinite}
@keyframes g2p{0%,55%{background-position:130% 0}100%{background-position:-60% 0}}
@keyframes g2i{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.g2menu>.g2btn:nth-child(2){animation-delay:.08s}.g2izgara{animation:g2i .5s ease both .16s}
.g2m{display:flex;flex-direction:column;gap:1px;min-width:0}.g2m b{font-family:Cinzel,Georgia,serif;font-size:17px;color:#f6e3b0;letter-spacing:.5px}.g2m em{font-style:normal;font-size:15px}.g2m small{opacity:.75;font-size:13px}
.g2ic{width:40px;height:40px;flex:0 0 40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;background:radial-gradient(#5a3a22,#25150c);border:1px solid #d9a441}
.g2btn.devam{background:linear-gradient(#6a2230,#34101a);border-color:#e8c25a;padding:10px 12px}
.g2por{width:56px;height:66px;flex:0 0 56px;border-radius:9px;overflow:hidden;border:2px solid #e8c25a;box-shadow:0 3px 8px rgba(0,0,0,.5)}.g2por svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}
.g2btn.yeni.bas,.g2btn.yeni{}
.g2btn.yeni.bas{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0}.g2btn.yeni.bas .g2m b{color:#2a1a08}.g2btn.yeni.bas .g2ic{background:#2a1a08;color:#f0cd6a}
.g2izgara{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g2btn.kucuk{flex-direction:column;align-items:center;text-align:center;gap:6px;padding:12px 6px}.g2btn.kucuk b{font-family:Cinzel,Georgia,serif;font-size:15px;color:#f2dca4}
.g2dip{margin-top:auto;padding:10px 14px 16px;display:flex;justify-content:space-between;color:#8a7a60;font-size:11px;gap:10px}
.g2panel{border:1px solid #b88a3a;border-radius:14px;background:linear-gradient(#26180f,#150d08);box-shadow:0 4px 16px rgba(0,0,0,.5);overflow:hidden}
.g2pb{display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(#7a1a24,#4a0e16);border-bottom:1px solid #d9a441}
.g2pb h3{margin:0;font-family:Cinzel,Georgia,serif;font-size:15px;color:#f6e3b0;letter-spacing:1px;font-weight:600;background:none;border:0;padding:0;box-shadow:none}.g2pb h3::before,.g2pb h3::after{display:none}
.g2geri{background:rgba(0,0,0,.35);color:#f2dca4;border:1px solid rgba(217,164,65,.6);border-radius:20px;padding:5px 12px;font:inherit;font-size:13px}
.g2pi{padding:12px}
.ayartab{display:flex;gap:6px;margin-bottom:12px}.ayartab button{flex:1;padding:9px 4px;border-radius:10px;border:1px solid rgba(217,164,65,.45);background:rgba(0,0,0,.25);color:#e8d8b8;font:inherit;font-size:15px}.ayartab button.on{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0;font-weight:600}
.vgrp{display:flex;flex-direction:column;gap:12px;margin:14px 0 8px;transition:opacity .2s}.vgrp.sol{opacity:.4;pointer-events:none}
.vrow label{display:flex;justify-content:space-between;margin:0 0 6px;font-size:15px}.vrow label b{color:#e8c25a;font-weight:600;font-variant-numeric:tabular-nums}
.vrow input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:30px;background:transparent;margin:0;touch-action:pan-y}
.vrow input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:6px;border:1px solid #6a4a1e;background:linear-gradient(90deg,#e2bc5a var(--p),#1a100a var(--p))}
.vrow input[type=range]::-moz-range-track{height:8px;border-radius:6px;border:1px solid #6a4a1e;background:linear-gradient(90deg,#e2bc5a var(--p),#1a100a var(--p))}
.vrow input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff0b0,#d9a441 60%,#7a5414);border:1px solid #3a2410;box-shadow:0 2px 6px rgba(0,0,0,.6)}
.vrow input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#d9a441;border:1px solid #3a2410}
.deneme{display:grid;grid-template-columns:1fr 1fr;gap:6px}.deneme .alt{margin:0!important}
.kp h4{margin:14px 0 8px;font-family:Cinzel,Georgia,serif;color:#e8c25a;font-size:15px;letter-spacing:.5px}
.kbul{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;color:#cdbb98}
.kslot{display:grid;grid-template-columns:62px 1fr;grid-template-areas:'p b' 'e e';gap:6px 10px;padding:10px;margin-bottom:8px;border-radius:12px;border:1px solid rgba(217,164,65,.55);background:linear-gradient(#32200f,#1c110a)}
.kslot.oto{border-color:#e8c25a;background:linear-gradient(#3a1a22,#1e0d12)}.kslot.bos{opacity:.8;border-style:dashed}
.kpor{grid-area:p;width:62px;height:72px;border-radius:9px;overflow:hidden;border:2px solid #d9a441;background:#120a06;display:flex;align-items:center;justify-content:center}.kpor svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}.kbos{font-size:28px;color:#6a4a1e}
.kbilgi{grid-area:b;min-width:0;font-size:13px;line-height:1.35}.kad{font-family:Cinzel,Georgia,serif;font-size:15px;color:#f6e3b0}.kad small{margin-left:6px;opacity:.7;font-family:inherit}
.kst{color:#e8dcc0}.kz{color:#a89878;font-size:13px}.kb{color:#7fd29a}.kc{color:#e8a86a}
.keylem{grid-area:e;display:flex;gap:6px;flex-wrap:wrap}
.kb2{padding:8px 12px;border-radius:10px;border:1px solid rgba(217,164,65,.55);background:rgba(0,0,0,.3);color:#f2dca4;font:inherit;font-size:13px;flex:1 1 auto}
.kb2.ana{background:linear-gradient(#f0cd6a,#c99a34);color:#2a1a08;border-color:#fff0b0;font-weight:600}.kb2.uyari{background:#8a1e24;border-color:#ff8a7a;color:#fff}.kb2.kucuk{flex:0 0 auto;padding:8px 11px}.kb2.yedek{width:100%;margin-bottom:6px}
.kkod{display:flex;gap:6px}.kkod .kb2{flex:1}
html[data-fx="d"] body::before{display:none}
html[data-fx="d"] *{box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;filter:none!important}
html[data-fx="d"] .g2kor,html[data-fx="d"] .g2isik{display:none}
html[data-fx="o"] .g2kor{display:none}
html[data-kon="1"]{--muted:#e8dcc0;--line:#c9a24a}html[data-kon="1"] body{font-weight:500}html[data-kon="1"] .note,html[data-kon="1"] small{opacity:1!important}
`;
 try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
})();


/* ===== Adım 73: DÜRÜST TEST DÜZELTMELERİ (ekonomi, yola çıkış parşömeni) ===== */
(function(){
 /* fiyat farkları: şehirler arası kâr bir yılda 50 kat yerine makul olsun */
 fiyat=function(c,g){const st=S.pazar[c][g],h=hedef(c,g);return MALLAR[g].b*Math.pow(clamp((h+2)/(st+2),0.5,2),0.3);};
 const E=x=>esc(x==null?'':String(x));
 const L={
  esnaf:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; sofrayı terazinin dürüst ağırlığıyla kurdular.`,`Hayatı onlardan öğrendim: bir söz, bir ölçü, bir el sıkışma. Ama küçük bir dükkân bir ömrü taşır, iki ömrü taşımaz.`,`On beş yaşıma bastım. Annem koynuma ${o.p} akçe sıkıştırdı; babam omzuma vurup “Yolun açık olsun” dedi.`,`Kapıda yemin ettim: Bu ailenin adını tezgâhtan büyük yerlere taşıyacağım.`,`Bu parşömeni, yolda yoruldukça okumak için yazdım.`],
  tuccar:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; evimizde hep uzak limanların ve kervan yollarının hesabı konuşuldu.`,`Defterlerin arasında büyüdüm; hangi malın nerede ucuz, nerede pahalı olduğunu uykumda sayardım. Şimdi bunu kendi ellerimle denemenin vakti.`,`On beş yaşıma bastım. Babam kesesinden ${o.p} akçe sayıp önüme koydu: “Bununla yürü, kazanırsan sofranı sen kurarsın.”`,`Kapıda yemin ettim: Bu ailenin adı bir gün her han ve her limanda anılacak.`,`Bu parşömeni, ilk hesabımın başına koymak için yazdım.`],
  asker:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; duvarda asılı eski bir kılıç, evimizin en eski misafiriydi.`,`Avluda talim seslerine uyandım, siper ve saf düzenini oyun diye öğrendim. Ama kılıcı ezbere sallamak bir şey, onu hak etmek başka.`,`On beş yaşıma bastım. Babam elime ${o.p} akçe ve kendi tahta kılıcını verdi: “Gerisini kendin kazan.”`,`Kapıda yemin ettim: Bu ailenin adını kılıcımla yücelteceğim; utandırmayacağım.`,`Bu parşömeni, her savaştan önce okumak için yazdım.`],
  koylu:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; toprağın, hasadın ve borcun bizim için ne demek olduğunu bilirdik.`,`Her bahar tohumla umut ektik, her güz hepsi vergiye ve borca gitti. Çok kardeşli bir evde sofra hiç yetmedi.`,`On beş yaşıma bastım. Anamın örtüsünün ucuna bağladığı ${o.p} akçeyle yola çıkıyorum; belki bir gün sofrayı doyururum.`,`Kapıda yemin ettim: Bu ailenin borcunu kapatacak, adını tarladan büyük yerlere taşıyacağım.`,`Bu parşömeni, geri dönüşte köyün meydanında okumak için yazdım.`],
  alim:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; evimiz mürekkep ve eski kâğıt kokardı.`,`Harfleri yürümeden önce tanıdım; ama kitaplar dünyayı anlatırken, dünyanın kendisini hiç görmedim.`,`On beş yaşıma bastım. Babam ciltli bir defterle birlikte ${o.p} akçe verdi: “Bildiğini gördüğünle sına.”`,`Kapıda yemin ettim: Bu ailenin ilmini yolların ve saraylarının içine taşıyacağım.`,`Bu parşömeni, defterimin ilk sayfasına yazdım.`],
  dusmus:(o)=>[`Ben ${o.ad}, ${o.sh} doğdum. Babam ${o.b} ${o.bm}, annem ${o.a} ${o.am}; soyumuz bir zamanlar adı anılan bir soydu, şimdi alacaklılar kapıyı çalıyor.`,`Eski görkemin yalnız izi kaldı: paslı bir mühür, solmuş bir hilat ve bitmeyen bir utanç. Ben bunu bitireceğim.`,`On beş yaşıma bastım. Evin geriye kalan son kesesinden ${o.p} akçe çıktı; annem gözyaşını gizleyip “Dönersen başın dik dön” dedi.`,`Kapıda yemin ettim: Bu ailenin kaybettiği adı geri alacağım.`,`Bu parşömeni, vazgeçmek istediğim günlerde okumak için yazdım.`]
 };
 const _ph=parsomenHTML;
 const aileMi=()=>!!(S.koken&&S.koken!=='oksuz'&&S.soy&&S.soy.uyeler&&S.soy.uyeler.length&&L[S.koken]);
 parsomenHTML=function(){if(!aileMi())return _ph.apply(this,arguments);
  const sh=ekle(CITIES[S.dogum||S.sehir].ad,'da'),U=S.soy.uyeler,b=U.find(x=>x.rol==='baba'),a=U.find(x=>x.rol==='anne');
  const satir=L[S.koken]({ad:E(S.ad),sh,b:E(b?b.ad:'babam'),a:E(a?a.ad:'annem'),bm:E(b?b.meslek:'çalışıyor'),am:E(a?a.meslek:'çalışıyor'),p:S.para||340}).map(t=>t.replace(/\s{2,}/g,' '));
  return `<div class="psar"><div class="parsomen"><div class="pbas">❖ Yola çıkış ❖</div>${satir.map((t,i)=>`<p style="animation-delay:${(0.9+i*1.3).toFixed(1)}s">${t}</p>`).join('')}<div class="muhur" style="animation-delay:${(0.9+satir.length*1.3).toFixed(1)}s">✦</div></div>
 <div class="pgorev" style="animation-delay:${(1.4+satir.length*1.3).toFixed(1)}s"><b>Ana görev: Ailenin adını yücelt</b><br>Pazarda ticaret yap, arenada kendini sına, bir lorda hizmet et ya da ordu kur; hangi yolu seçersen seç, adın duyulsun. Üstteki hedef şeridi ilk adımları gösterir; ev alınca evindeki Defter’de rehberin tamamı var.</div>
 <button class="go pgorev" style="animation-delay:${(1.6+satir.length*1.3).toFixed(1)}s" data-a="yemin">🧭 Yola çıkıyorum</button></div>`;};
 if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="yemin"]');if(!b||!S||!S.parsomen||!aileMi())return;ev.stopImmediatePropagation();ev.preventDefault();
  S.parsomen=false;if(S.gun===0&&!S.ogrGoruldu){S.ogrGoruldu=true;ogrBasla(false);}gunlukYaz('Yola çıktın: '+CITIES[S.dogum||S.sehir].ad+'. Ailenin adını yüceltmek için.');kaydet();render();window.scrollTo(0,0);},true);
})();


/* ===== Adım 74: son cilalar ===== */
(function(){
 try{const st={};st.t='.arenasek,.trnsat,.trnaktif,.log p,.chip small{min-width:0;overflow-wrap:anywhere}.arenasek{max-width:100%}.trnsat>span:nth-child(2){min-width:0}.defmal,[class*="defter"] .row,[class*="defter"] .mal{min-width:0;overflow-wrap:anywhere}@media(max-width:340px){.trnsat{flex-wrap:wrap}.chip{max-width:100%}}';
  const el=document.createElement('style');el.textContent=st.t;document.head.appendChild(el);}catch(e){}
 /* öğretici atlama bandı yalnız bir kez */
 if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="ogrAtla"]');if(!b||!S)return;
  if(S.ogrAtlaBandi){ev.stopImmediatePropagation();ev.preventDefault();if(S.ogretici&&!(S.duello||S.ikna||S.savas))S.ogretici=null;kaydet();render();return;}
  S.ogrAtlaBandi=true;},true);
})();

/* ===== Adım 75: BÖLGESEL MÜZİK MOTORU (giriş, harita, savaş, han) ===== */
(function(){
 const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
 const M={on:false,id:0,k:null,tm:null,nodes:[],mg:null,snd:null,NB:null,son:null};
 const vol=()=>Math.max(.0002,.5*(window.sesVol?window.sesVol('vMuz'):1));
 const kapali=()=>!!(typeof CFG!=='undefined'&&CFG&&(CFG.ses===false||CFG.amb===0));
 function nb(c){if(M.NB&&M.NB.sampleRate===c.sampleRate)return M.NB;const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return M.NB=b;}
 function ir(c){const n=Math.floor(c.sampleRate*2.2),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.4);}return b;}
 const eg=(g,t,pk,a,end)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,end);};
 /* temel sesler */
 function tn(c,t,f1,f2,dur,type,pk,att){const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);eg(g,t,pk,att||.004,t+dur);o.connect(g).connect(M.snd);o.start(t);o.stop(t+dur+.05);}
 function nz(c,t,dur,type,f,q,pk,att){const s=c.createBufferSource();s.buffer=nb(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;const g=c.createGain();eg(g,t,pk,att||.003,t+dur);s.connect(fl).connect(g).connect(M.snd);s.start(t,R(0,1.5),dur+.05);}
 function pl(c,t,f,v,o){o=o||{};const dur=o.dur||1.2;const parts=o.parts||[['sawtooth',1,1,0]];const lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(o.l0||4200,t);lp.frequency.exponentialRampToValueAtTime(Math.max(120,o.l1||800),t+dur);lp.Q.value=o.q||1.2;eg(g,t,v,o.att||.004,t+dur);parts.forEach(([ty,m,pg,dt])=>{const z=c.createOscillator(),zg=c.createGain();z.type=ty;z.frequency.value=f*m;z.detune.value=dt||0;zg.gain.value=pg;z.connect(zg).connect(lp);z.start(t);z.stop(t+dur+.05);});lp.connect(g).connect(M.snd);if(o.tick)nz(c,t,.02,'bandpass',o.tick,1,v*.4);}
 function sus(c,t,f,dur,o){try{return sus0(c,t,f,dur,o);}catch(e){}}
 function sus0(c,t,f,dur,o){o=o||{};const v=o.v||.08,att=o.att||.06,rel=o.rel||.25,parts=o.parts||[['sawtooth',1,1,0]];const g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lp||2400;lp.Q.value=o.q||1;const vb=c.createOscillator(),vg=c.createGain();vb.frequency.value=o.vib||5.2;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime((o.vd||.006)*f,t+Math.min(dur*.7,.5));vb.connect(vg);const end=t+dur+rel;
  parts.forEach(([ty,m,pg,dt])=>{const z=c.createOscillator(),zg=c.createGain();z.type=ty;z.frequency.value=f*m;z.detune.value=dt||0;zg.gain.value=pg;vg.connect(z.frequency);z.connect(zg).connect(lp);z.start(t);z.stop(end+.05);});vb.start(t);vb.stop(end+.05);
  if(o.bp){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=o.bp;b.Q.value=o.bq||1.6;const bg=c.createGain();bg.gain.value=o.bm||1.6;lp.connect(b).connect(bg).connect(g);}else lp.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+att);g.gain.setValueAtTime(Math.max(.0002,v),Math.max(t+att,t+dur));g.gain.exponentialRampToValueAtTime(.0001,end);g.connect(M.snd);
  if(o.br)nz(c,t,dur+rel,'bandpass',f*3,3,v*o.br,att);}
 /* çalgılar: (c,t,f,dur_s,v) */
 const I={
  kanun:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.5,l0:5800,l1:900,parts:[['sawtooth',1,1,-5],['sawtooth',1,.8,6],['triangle',2,.35,0]],tick:3000});},
  ud:(c,t,f,d,v)=>{pl(c,t,f,v*1.2,{dur:1.1,l0:1900,l1:340,parts:[['triangle',1,1,0],['sawtooth',1,.4,3],['sine',.5,.5,0]],tick:1400});},
  santur:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.3,l0:9000,l1:2400,att:.002,parts:[['sine',1,1,-4],['sine',1,.9,5],['sine',2.76,.28,0],['sine',4.2,.12,0]],tick:5000});},
  mand:(c,t,f,d,v)=>{const n=Math.max(2,Math.min(9,Math.round(d/.07)));for(let i=0;i<n;i++)pl(c,t+i*.07,f,v*(.8-i*.03),{dur:.28,l0:4800,l1:1100,parts:[['triangle',1,1,0],['sawtooth',2,.2,0]]});},
  bala:(c,t,f,d,v)=>{const n=Math.max(2,Math.min(11,Math.round(d/.06)));for(let i=0;i<n;i++)pl(c,t+i*.06,f,v*(.85-i*.025),{dur:.22,l0:5600,l1:1500,parts:[['sawtooth',1,.7,0],['triangle',2,.5,0]],tick:2600});},
  lute:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.3,l0:3400,l1:600,parts:[['triangle',1,1,0],['sawtooth',2,.18,0]],tick:2200});},
  harp:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.8,l0:3000,l1:500,att:.003,parts:[['sine',1,1,0],['sine',2,.3,0],['triangle',3,.12,0]]});},
  kopuz:(c,t,f,d,v)=>{pl(c,t,f,v*1.3,{dur:.9,l0:2600,l1:420,q:3,parts:[['sawtooth',1,1,0],['square',.5,.25,0]],tick:1100});},
  ney:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.5),{v,att:.18,rel:.5,lp:2300,vib:5,vd:.007,br:.5,parts:[['sine',1,1,0],['sine',2,.1,0],['triangle',3,.04,0]]}),
  flute:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.4),{v,att:.1,rel:.35,lp:3200,vib:5.4,vd:.005,br:.35,parts:[['sine',1,1,0],['triangle',2,.08,0]]}),
  fiddle:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.9,att:.07,rel:.18,lp:2800,vib:5.8,vd:.008,parts:[['sawtooth',1,1,-6],['sawtooth',1,.7,7]]}),
  zurna:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.22),{v:v*1.1,att:.03,rel:.1,lp:3600,q:2,bp:1250,bq:1.2,bm:2,vib:6,vd:.01,parts:[['sawtooth',1,1,-8],['sawtooth',1,1,9],['square',2,.15,0]]}),
  acc:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.8,att:.05,rel:.15,lp:2100,vib:4.5,vd:.003,parts:[['sawtooth',1,1,-9],['sawtooth',1,.9,10],['square',2,.5,0]]}),
  pad:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,1),{v:v*.6,att:.9,rel:1.2,lp:900,vib:.3,vd:.002,parts:[['sawtooth',1,1,-12],['sawtooth',1,1,12],['sawtooth',.5,.8,0]]}),
  boru:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.9,att:.04,rel:.18,lp:1500,q:2,vib:4.5,vd:.004,parts:[['sawtooth',1,1,0],['sawtooth',2,.3,5],['square',.5,.5,0]]})
 };
 /* vurmalılar */
 const D={
  K:(c,t,v)=>{tn(c,t,78,36,.7,'sine',v*1.1,.005);tn(c,t,52,28,.9,'sine',v*.7,.008);nz(c,t,.14,'lowpass',700,.8,v*.7);},
  D:(c,t,v)=>{tn(c,t,125,62,.28,'sine',v*.95);nz(c,t,.05,'bandpass',1500,1.4,v*.5);},
  T:(c,t,v)=>{tn(c,t,205,115,.1,'triangle',v*.6);nz(c,t,.045,'bandpass',2500,2,v*.55);},
  S:(c,t,v)=>{nz(c,t,.06,'highpass',6500,1,v*.35);},
  Z:(c,t,v)=>{nz(c,t,.55,'highpass',5200,.8,v*.5,.003);tn(c,t,2900,2850,.3,'sine',v*.06);},
  F:(c,t,v)=>{tn(c,t,170,95,.16,'sine',v*.8);nz(c,t,.05,'bandpass',1800,1.2,v*.4);nz(c,t+.02,.12,'highpass',6800,1,v*.25);},
  G:(c,t,v)=>{tn(c,t,150,85,.12,'sine',v*.7);nz(c,t,.04,'bandpass',2100,1.5,v*.4);}
 };
 /* ölçeklerde nota */
 const nt=(sc,ton,d)=>{const n=sc.length,o=Math.floor(d/n),i=((d%n)+n)%n;return ton*Math.pow(2,(sc[i]+12*o)/12);};
 /* ===== SAHNE TANIMLARI ===== */
 const HIC=[0,1,4,5,7,8,10],SAFS=[0,1,3,5,7,8,11],MAJ=[0,2,4,5,7,9,11],DOR=[0,2,3,5,7,9,10],HMN=[0,2,3,5,7,8,11],PEN=[0,3,5,7,10],PMJ=[0,2,4,7,9],MIX=[0,2,4,5,7,9,10],NMN=[0,2,3,5,7,8,10];
 /* cell: vuruş süreleri toplamı bar; perc: grid(vuruş) + desen */
 const SC={};
 SC.han={
  osm:[{sc:HIC,ton:146.83,bpm:[84,96],bar:4,cell:[.5,.5,.5,.5,1,1],lead:'kanun',alt:'ney',bass:'ud',perc:{g:.5,p:'D.T.D.TTD.T.D.T.',fn:'F'},v:.12,pd:1,dr:'ud'},
       {sc:HIC,ton:164.81,bpm:[100,112],bar:4,cell:[.25,.25,.5,.5,.5,.5,.5,.5,.5],lead:'kanun',alt:'ney',bass:'ud',perc:{g:.5,p:'D.TTD.T.',fn:'F'},v:.11,pd:1,dr:'ud'}],
  saf:[{sc:SAFS,ton:130.81,bpm:[80,92],bar:4,cell:[.5,.5,.5,.5,.5,.5,.5,.5],lead:'santur',alt:'ney',bass:'ud',perc:{g:.5,p:'D.TTD.T.',fn:'F'},v:.12,dr:'ud'},
       {sc:SAFS,ton:146.83,bpm:[68,78],bar:3,cell:[.5,.5,.5,.5,1],lead:'santur',alt:'ney',bass:'ud',perc:{g:.5,p:'D..T.T',fn:'F'},v:.11,dr:'ud'}],
  ven:[{sc:MAJ,ton:196,bpm:[104,116],bar:3,cell:[.5,.5,.5,.5,.5,.5],lead:'mand',alt:'flute',bass:'lute',perc:{g:.5,p:'D.TD.T',fn:'G'},v:.1,dr:'lute'},
       {sc:MIX,ton:174.61,bpm:[92,104],bar:4,cell:[1,.5,.5,1,1],lead:'mand',alt:'flute',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'lute'}],
  alm:[{sc:DOR,ton:146.83,bpm:[96,108],bar:3,cell:[1,.5,.5,1],lead:'fiddle',alt:'flute',bass:'lute',perc:{g:1,p:'D.T',fn:'G'},v:.1,dr:'fifth'},
       {sc:MAJ,ton:174.61,bpm:[88,100],bar:4,cell:[.5,.5,1,.5,.5,1],lead:'lute',alt:'fiddle',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'fifth'}],
  mos:[{sc:HMN,ton:146.83,bpm:[104,120],bar:4,cell:[.5,.5,.5,.5,.5,.5,.5,.5],lead:'bala',alt:'acc',bass:'lute',perc:{g:.5,p:'D.TTD.T.',fn:'G'},v:.1,dr:'fifth'},
       {sc:NMN,ton:130.81,bpm:[76,88],bar:4,cell:[1,1,.5,.5,1],lead:'bala',alt:'acc',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'fifth'}],
  kir:[{sc:PEN,ton:130.81,bpm:[92,104],bar:4,cell:[.5,.5,.5,.5,1,1],lead:'kopuz',alt:'flute',bass:null,perc:{g:.5,p:'D.DT.D.T',fn:'F'},v:.12,dr:'fifth'},
       {sc:PEN,ton:146.83,bpm:[110,122],bar:3,cell:[.5,.5,.5,.5,.5,.5],lead:'kopuz',alt:'ney',bass:null,perc:{g:.5,p:'D.TD.T',fn:'F'},v:.11,dr:'fifth'}]
 };
 SC.harita={
  osm:[{sc:DOR,ton:146.83,bpm:[60,70],bar:4,cell:[1,.5,.5,1,1],lead:'harp',alt:'ney',bass:'ud',perc:null,v:.14,dr:'pad',rest:.2}],
  saf:[{sc:NMN,ton:130.81,bpm:[58,68],bar:4,cell:[1,1,.5,.5,1],lead:'santur',alt:'ney',bass:null,perc:null,v:.14,dr:'pad',rest:.2}],
  ven:[{sc:PMJ,ton:196,bpm:[66,76],bar:4,cell:[.5,.5,1,.5,.5,1],lead:'harp',alt:'flute',bass:'lute',perc:null,v:.14,dr:'pad',rest:.15}],
  alm:[{sc:MAJ,ton:174.61,bpm:[64,74],bar:4,cell:[1,.5,.5,1,1],lead:'lute',alt:'flute',bass:'lute',perc:null,v:.14,dr:'pad',rest:.2}],
  mos:[{sc:DOR,ton:146.83,bpm:[60,70],bar:4,cell:[1,1,.5,.5,1],lead:'harp',alt:'acc',bass:null,perc:null,v:.14,dr:'pad',rest:.2}],
  kir:[{sc:PEN,ton:146.83,bpm:[58,68],bar:4,cell:[1,.5,.5,1,1],lead:'kopuz',alt:'flute',bass:null,perc:{g:2,p:'F.',fn:'F'},v:.14,dr:'pad',rest:.25}]
 };
 SC.savas=[
  {ad:'mehter',sc:HIC,ton:146.83,bpm:[100,110],bar:4,cell:[.5,.5,.5,.5,1,.5,.5],lead:'zurna',alt:'boru',bass:null,perc:{g:.5,p:'K.T.D.TTK.T.D.T.',fn:'D',kos:1,zil:1},v:.12,dr:'savas',step:[1,2,1,0,3],rest:.05},
  {ad:'kos',sc:HIC,ton:110,bpm:[74,84],bar:4,cell:[1.5,.5,1,1],lead:'zurna',alt:'boru',bass:null,perc:{g:1,p:'KDKD',fn:'D',kos:1,zil:1},v:.12,dr:'savas',step:[1,0,1,2],rest:.1},
  {ad:'hucum',sc:HIC,ton:164.81,bpm:[126,138],bar:3,cell:[.5,.25,.25,.5,.5,.5,.5],lead:'zurna',alt:'boru',bass:null,perc:{g:.5,p:'KTTDTT',fn:'D',zil:1},v:.12,dr:'savas',step:[1,1,2,0],rest:.03}
 ];
 SC.giris=[
  {sc:HIC,ton:146.83,bpm:[54,62],bar:4,cell:[2,1,1],lead:'ney',alt:'ney',arp:'kanun',bass:'ud',perc:{g:2,p:'K...',fn:'D',kos:1},v:.1,dr:'pad',rest:.1,giris:1},
  {sc:NMN,ton:130.81,bpm:[58,66],bar:4,cell:[1.5,.5,1,1],lead:'ney',alt:'flute',arp:'harp',bass:'ud',perc:{g:2,p:'K.T.',fn:'D',kos:1},v:.1,dr:'pad',rest:.1,giris:1}
 ];
 /* ===== sahne seçimi ===== */
 const KMAP={osm:'osm',saf:'saf',ven:'ven',ita:'ven',alm:'alm',fra:'alm',mos:'mos',leh:'mos',kir:'kir'};
 function kul(){try{const c=S&&S.sehir;return KMAP[SEHIR_KULTUR(c)]||'osm';}catch(e){return 'osm';}}
 function sahne(){try{
  if(!S||S.ekran!=='oyun')return 'giris';
  if(S.duello)return (S.duello.tip==='ogretici')?null:'savas';
  if(S.savas||S.kusatma)return 'savas';
  if(S.ikna)return null;
  if(S.mod==='dunya')return 'harita:'+kul();
  if(S.mod==='sehir'){const pn=S.panel;if(pn==='han'||pn==='pazar'||pn==='tuccar')return 'han:'+kul();if(!pn||pn==='lord'||pn==='cami'||pn==='atolye')return 'harita:'+kul();return null;}
  return null;}catch(e){return null;}}
 /* ===== çalma ===== */
 function bar(c,t,V,K,B,bi,son){
  const cell=V.cell;let tt=t;const n=V.sc.length;
  /* davul/def */
  if(V.perc){const pf=V.perc,g=pf.g*B;const pat=pf.p;for(let i=0;i<pat.length;i++){const ch=pat[i];if(ch==='.')continue;const x=t+i*g;if(x>=t+V.bar*B-.001)break;(D[ch]||D[pf.fn])(c,x,V.v*(ch==='K'?1.1:ch==='D'?.9:.7)*(pf.fn==='D'?1:.9));}
   if(pf.zil)for(let b=0;b<V.bar;b++)if((b%2)===1)D.S(c,t+(b+.5)*B,V.v*.5);
   if(pf.kos&&V.bar>=3){/* kös vuruşu */D.K(c,t,V.v*1.1);if(V.bar===4)D.K(c,t+2*B,V.v*.9);}
   if(V.dr==='savas'&&bi%4===3&&!son)D.Z(c,t+(V.bar-.5)*B,V.v*.9);}
  /* bas */
  if(V.bass&&I[V.bass]){const r=K.kok;I[V.bass](c,t,nt(V.sc,V.ton/2,r),B*2,V.v*1.1);if(V.bar>=4)I[V.bass](c,t+2*B,nt(V.sc,V.ton/2,r+(Math.random()<.5?4:0)),B*2,V.v*.9);}
  /* arpej (giriş) */
  if(V.arp){for(let i=0;i<V.bar*2;i++){const d=K.kok+[0,2,4,2,0,2,4,7][i%8];if(Math.random()<.85)I[V.arp](c,t+i*B*.5,nt(V.sc,V.ton,d),B*.5,V.v*.7);}}
  /* ana ezgi */
  cell.forEach((len,i)=>{const d=len*B,ilk=i===0,son_=i===cell.length-1;
   if(Math.random()<(V.rest||.1)&&!ilk&&!(son&&son_)){tt+=d;return;}
   const w=V.step||[1,1,-1,2,-2,0,1,-1,3];
   if(ilk&&Math.random()<.4)K.deg=K.kok+P([0,2,4,-3]);
   else if(son&&son_)K.deg=K.kok+P([0,0,4,-3]);
   else{const s=P(w);K.deg+=(Math.random()<.5?1:-1)*Math.abs(s);if(Math.random()<.08)K.deg+=P([3,-3,4]);}
   K.deg=Math.max(K.kok-4,Math.min(K.kok+8,K.deg));
   const f=nt(V.sc,V.ton,K.deg),uz=son&&son_?d*2.5:d;
   const L=(son&&son_&&V.alt)?V.alt:(V.giris?V.lead:(V.alt&&len>=1.5&&Math.random()<.4?V.alt:V.lead));
   if(I[L])I[L](c,tt,f,uz,V.v*(ilk?1.1:1));
   if(!V.giris&&Math.random()<.14&&len>=.5&&I[L]&&V.lead!=='ney')I[V.lead](c,tt-.06,nt(V.sc,V.ton,K.deg+1),.1,V.v*.5);
   tt+=d;});
  return t+V.bar*B;}
 function surucu(my,anahtar){
  const c=_AC;if(!c)return;const [tip,kl]=anahtar.split(':');let havuz=SC[tip];if(kl)havuz=havuz[kl]||havuz.osm;
  let V=P(havuz),varSay=0,K={deg:0,kok:0},B=60/R(V.bpm[0],V.bpm[1]),next=c.currentTime+.8,barSay=0,nobet=0;
  const surucuDrone=()=>{try{const f=V.ton;if(V.dr==='pad'){[1,1.5,.5].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter(),lf=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.value=f*m*(i===2?.5:1);o.detune.value=R(-8,8);lp.type='lowpass';lp.frequency.value=520;g.gain.value=.018*(i===2?1.4:1);lf.frequency.value=R(.05,.12);lg.gain.value=.008;lf.connect(lg).connect(g.gain);o.connect(lp).connect(g).connect(M.snd);o.start();lf.start();M.nodes.push(o,lf);});}
   else if(V.dr==='fifth'||V.dr==='savas'||V.dr==='ud'||V.dr==='lute'){const lst=V.dr==='savas'?[[f/2,.03],[f/2*1.5,.015],[f/4,.025]]:[[f/2,.022],[f/2*1.5,.012]];lst.forEach(([ff,vv])=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=ff;o.detune.value=R(-6,6);lp.type='lowpass';lp.frequency.value=V.dr==='savas'?420:300;g.gain.value=vv;o.connect(lp).connect(g).connect(M.snd);o.start();M.nodes.push(o);});}}catch(e){}};
  surucuDrone();
  const adim=()=>{if(!M.on||M.id!==my)return;while(next<c.currentTime+4){
    barSay++;const kapan=(barSay%4===0);
    if(barSay>1&&barSay%12===0){/* varyasyon değişir */const aday=havuz.filter(x=>x!==V);if(aday.length&&Math.random()<.8){V=P(aday);B=60/R(V.bpm[0],V.bpm[1]);K.kok=0;K.deg=0;M.nodes.forEach(n=>{try{if(n.stop)n.stop();n.disconnect();}catch(e){}});M.nodes=[];surucuDrone();}}
    if(barSay%4===1)K.kok=P([0,0,0,2,4,-3]);
    if(barSay%4===3&&tip!=='savas')next+=B*R(.5,1.5);
    next=bar(c,next,V,K,B,barSay-1,kapan);}};
  adim();M.tm=setInterval(adim,900);}
 function dur(hizli){try{if(!M.on&&!M.mg)return;const c=_AC,mg=M.mg,nodes=M.nodes;M.on=false;M.id++;clearInterval(M.tm);M.tm=null;M.k=null;if(c&&mg){try{mg.gain.cancelScheduledValues(c.currentTime);mg.gain.setTargetAtTime(.0001,c.currentTime,hizli?.15:.7);}catch(e){}setTimeout(()=>{nodes.forEach(n=>{try{if(n.stop)n.stop();}catch(e){}});try{mg.disconnect();}catch(e){}},hizli?900:3800);}M.nodes=[];M.mg=null;M.snd=null;}catch(e){}}
 function bas(anahtar){try{const c=_AC;if(!c||c.state!=='running')return;
  if(M.on)dur(true);
  const mg=c.createGain();mg.gain.setValueAtTime(.0001,c.currentTime);mg.gain.exponentialRampToValueAtTime(vol(),c.currentTime+(anahtar==='savas'?1.2:3.5));
  const cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;mg.connect(cp).connect(c.destination);
  const snd=c.createGain(),dry=c.createGain(),cv=c.createConvolver(),rg=c.createGain();dry.gain.value=.78;cv.buffer=ir(c);rg.gain.value=anahtar==='savas'?.35:.55;snd.connect(dry).connect(mg);snd.connect(cv);cv.connect(rg).connect(mg);
  M.mg=mg;M.snd=snd;M.nodes=[mg,snd,dry,cv,rg,cp];M.on=true;M.k=anahtar;const my=++M.id;surucu(my,anahtar);}catch(e){M.on=false;}}
 function kur(){try{
  if(kapali()||document.hidden){if(M.on)dur();return;}
  const a=sahne();
  if(!a){if(M.on)dur();return;}
  if(M.on&&M.k===a)return;
  if(!_AC||_AC.state!=='running')return;
  bas(a);}catch(e){}}
 window.musKur=kur;window.musAktif=()=>M.k;window.musDur=dur;
 /* eski menü müziği yerine */
 try{if(window.muzikDur)window.muzikDur();}catch(e){}
 const eskiDur=window.muzikDur;
 window.muzikKur=kur;window.muzikBas=kur;window.muzikDur=function(){try{dur();}catch(e){}};window.muzikCalisiyor=()=>M.on;
 const _sg=window.sesGuncelle;window.sesGuncelle=function(){try{_sg&&_sg.apply(this,arguments);if(M.mg&&M.on&&_AC)M.mg.gain.setTargetAtTime(vol(),_AC.currentTime,.05);}catch(e){}};
 /* ekran değişince, ses bağlamı hazır olunca */
 const _rm=render;render=function(){const r=_rm.apply(this,arguments);try{kur();}catch(e){}return r;};
 if(document.body){['click','touchend'].forEach(ev=>document.addEventListener(ev,()=>{try{if(kapali())return;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running'){const p=_AC.resume();if(p&&p.then)p.then(()=>setTimeout(kur,50));}setTimeout(kur,80);}catch(e){}},{passive:true,capture:true}));}
 if(document.addEventListener)document.addEventListener('visibilitychange',()=>{try{if(document.hidden)dur(true);else kur();}catch(e){}});
 /* handan çalgı döngüsünü kaldır: müzik motoru üstlenir */
})();

/* ===== Adım 76: TELEFON SES DÜZELTMELERİ (iPhone sessiz anahtarı, arka plan dönüşü) ===== */
(function(){
 /* 1 saniyelik sessiz WAV: iOS'ta Web Audio'yu "medya" kategorisine alır, sessiz anahtar açıkken de ses gelir */
 function sessizWav(){const n=8000,b=new Uint8Array(44+n*2),d=new DataView(b.buffer),w=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i);};w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,16000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);let bin='';for(let i=0;i<b.length;i++)bin+=String.fromCharCode(b[i]);return 'data:audio/wav;base64,'+btoa(bin);}
 let el=null,kilit=false;
 function ac(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';}catch(e){}
  if(kilit||!document.body)return;try{if(el){const p0=el.play();if(p0&&p0.then)p0.then(()=>{kilit=true;}).catch(()=>{});return;}el=document.createElement('audio');el.id='sessizTutucu';el.src=sessizWav();el.loop=true;el.setAttribute('playsinline','');el.setAttribute('x-webkit-airplay','deny');el.volume=.01;el.style.display='none';document.body.appendChild(el);const p=el.play();if(p&&p.then)p.then(()=>{kilit=true;}).catch(()=>{});else kilit=true;}catch(e){}}
 function devam(){try{if(typeof CFG!=='undefined'&&CFG&&CFG.ses===false)return;ac();if(_AC&&_AC.state!=='running'){const p=_AC.resume();if(p&&p.then)p.then(()=>setTimeout(()=>{try{window.musKur&&window.musKur();window.ambKur&&window.ambKur();}catch(e){}},60)).catch(()=>{});}else setTimeout(()=>{try{window.musKur&&window.musKur();}catch(e){}},60);}catch(e){}}
 if(document.body){['touchstart','touchend','click'].forEach(ev=>document.addEventListener(ev,()=>{if(!kilit||(_AC&&_AC.state!=='running'))devam();},{passive:true,capture:true}));}
 if(document.addEventListener){document.addEventListener('visibilitychange',()=>{if(!document.hidden){setTimeout(devam,120);try{if(el&&el.paused&&kilit)el.play().catch(()=>{});}catch(e){}}else{try{if(el)el.pause();}catch(e){}}});
  window.addEventListener&&window.addEventListener('pageshow',()=>setTimeout(devam,150));
  window.addEventListener&&window.addEventListener('focus',()=>setTimeout(devam,150));}
 /* iOS ses bağlamı 'interrupted' olursa (arama, kilit ekranı) geri gelince yeniden başlat */
 setInterval(()=>{try{if(document.hidden||!_AC)return;if(_AC.state==='interrupted'||_AC.state==='suspended'){devam();}}catch(e){}},2500);
})();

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

/* ===== Adım 79: MEDENİYET SEÇİMİ AYRI EKRAN ===== */
(function(){
 const E=x=>esc(x==null?'':String(x));
 /* adım çubuğu 6 nokta: medeniyet + eski 5 adım */
 adimlar=function(n){const k=S&&S.ekran==='medeniyet'?0:n+1;return `<div class="steps">${[0,1,2,3,4,5].map(i=>`<span class="${i<=k?'on':''}"></span>`).join('')}</div>`;};
 window.ekranMedeniyet=function(){
  const liste=CIVS.map((c,i)=>{const e=CIV_EK[c.k],sec=S.civ&&S.civ.k===c.k;
   return `<button class="chip ${sec?'on':''}" data-a="civ" data-i="${i}" ${e.acik?'':'disabled'}>${c.ad}${e.acik?'':' · bölgesi henüz açılmadı'}<small>${c.bolge} · ${c.d}</small></button>${sec?civDetay(c.k):''}`;}).join('');
  return `${adimlar(0)}<div class="win"><h3>❖ Medeniyetini seç</h3><div class="sec"><p class="note">Hangi topraklarda doğacağını seç. Medeniyet; başlangıç becerilerini, askerlerini, çevrendeki şehirleri ve ilk karşılaşacağın insanları belirler. Sonraki adımda adını ve görünüşünü seçeceksin.</p></div>
  <div class="chips">${liste}</div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="medIleri">Karakterini oluştur →</button><button class="mini" data-a="medGeri" style="margin-top:8px">‹ Ana menü</button></div></div>`;};
 /* karakter ekranı: yalnız ad, cinsiyet, görünüş */
 const _ek2=ekranKimlik;
 ekranKimlik=function(){const c=S.civ,sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'';
  return `${adimlar(0)}<div class="win"><h3>❖ Karakterini oluştur</h3><div class="sec">
  <div class="civd" style="margin:0 0 10px"><b>🏛 ${E(c?c.ad:'')}</b>${sh?' · '+E(sh):''}<br><span class="muted">${E(c?c.bolge:'')}</span> <button class="mini" data-a="medDegis" style="margin-left:6px">Değiştir</button></div>
  <label>Adın</label><input type="text" id="ad" maxlength="24" value="${E(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
  <button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button>
  <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div>
  ${gorHTML()}</div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;};
 /* yazılan ad hemen kaydedilsin (önceden İleri'ye basınca boş sayılabiliyordu) */
 if(document.body){document.addEventListener('input',ev=>{try{const t=ev.target;if(t&&t.id==='ad'&&S)S.ad=t.value.trim();}catch(e){}},true);document.addEventListener('click',ev=>{try{const ad=document.getElementById('ad');if(S&&ad&&ad.value.trim())S.ad=ad.value.trim();}catch(e){}},true);}
 /* yönlendirme: yeni hayat önce medeniyet ekranına gider */
 const _r=render;render=function(){try{if(S&&S.ekran==='kimlik'&&!S.medOk)S.ekran='medeniyet';}catch(e){}return _r.apply(this,arguments);};
 if(document.body)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b||!S)return;const a=b.dataset.a,dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
  if(a==='medIleri'){dur();if(!S.civ){const e=document.getElementById('hata');if(e)e.textContent='Bir medeniyet seç.';return;}if(!S.dogum||!CITIES[S.dogum])S.dogum=CIV_EK[S.civ.k].sehirler[0];S.medOk=true;S.ekran='kimlik';render();window.scrollTo(0,0);return;}
  if(a==='medGeri'){dur();if(window.DONEM&&!(window.DONEM.liste&&window.DONEM.liste().length===1)){S.donemOk=false;S.ekran='donem';render();window.scrollTo(0,0);return;}S.ekran='baslangic';UI.girisSek='ana';render();window.scrollTo(0,0);return;}
  if(a==='medDegis'){dur();const ad=document.getElementById('ad');if(ad)S.ad=ad.value;S.medOk=false;S.ekran='medeniyet';render();window.scrollTo(0,0);return;}
  if(a==='kimlikIleri'&&S.ekran==='medeniyet'){dur();if(!S.ad){hata('Önce bir ad yaz.');return;}if(!S.civ){hata('Bir medeniyet seç.');return;}S.medOk=true;S.ekran='koken';render();window.scrollTo(0,0);return;}
 }catch(e){}},true);
})();

/* ===== Adım 80: YENİ KARAKTER GÖRÜNÜMÜ EKRANI (boydan figür, 3D paralaks) ===== */
(function(){
const SKIN_TONES = [
      { id: 'fair', name: 'Açık Ten', hex: '#f0cbb0', dark: '#c99b7c' },
      { id: 'wheat', name: 'Buğday', hex: '#dfa87e', dark: '#b37a52' },
      { id: 'olive', name: 'Akdeniz / İran Esmeri', hex: '#c68b5e', dark: '#965f37' },
      { id: 'bronze', name: 'Bronz', hex: '#9e663e', dark: '#704222' },
      { id: 'dark', name: 'Koyu Esmer', hex: '#6e4226', dark: '#472814' }
    ];

    const HAIR_STYLES = [
      { id: 'short', label: 'Kısa Askeri (Osmanlı/Kırım)' },
      { id: 'renaissance_wavy', label: 'Omuzda Dalgalı (İtalya)' },
      { id: 'french_bob', label: 'Kıvrımlı Kesim (Fransa/Alman)' },
      { id: 'polish_czupryna', label: 'Leh Perçemi (Lehistan)' },
      { id: 'slav_thick', label: 'Gür Slav Kesimi (Moskova)' },
      { id: 'safavid_silk', label: 'Uzun İpek Perçem (Safevi)' }
    ];

    const HAIR_COLORS = [
      { id: 'black', name: 'Kuzgun Siyahı', hex: '#1a1514' },
      { id: 'darkbrown', name: 'Koyu Kestane', hex: '#3b2518' },
      { id: 'auburn', name: 'Kızıl / Bakır', hex: '#7c2d12' },
      { id: 'blonde', name: 'Kuzey Sarısı', hex: '#bfa054' },
      { id: 'gray', name: 'Kır / Ak', hex: '#9ca3af' }
    ];

    const HEADWEAR_STYLES = [
      { id: 'none', label: 'Açık Baş (Başlıksız)' },
      { id: 'kavuk', label: 'Osmanlı Kavuğu' },
      { id: 'safavid_taj', label: 'Safevi Kızılbaş Tacı' },
      { id: 'venetian_beret', label: 'Venedik / İtalyan Beresi' },
      { id: 'french_plume', label: 'Fransız Tüylü Şapkası' },
      { id: 'german_landsknecht', label: 'Alman Landsknecht Şapkası' },
      { id: 'polish_kolpak', label: 'Lehistan Sorguçlu Kalpak' },
      { id: 'muscovy_boyar', label: 'Moskova Boyar Kürk Şapkası' },
      { id: 'crimean_bork', label: 'Kırım Tatar Börkü' }
    ];

    const BROW_STYLES = [
      { id: 'eastern_arched', label: 'Kavisli Doğu (Osmanlı/Safevi)' },
      { id: 'fierce_thick', label: 'Çatık & Gür (Alman/Moskova)' },
      { id: 'renaissance_thin', label: 'İnce Rönesans (İtalya/Fransa)' },
      { id: 'steppe_sharp', label: 'Keskin Bozkır (Kırım)' },
      { id: 'warrior_straight', label: 'Kalın Düz (Lehistan)' }
    ];

    const EYE_SHAPES = [
      { id: 'almond', label: 'Badem' },
      { id: 'sharp', label: 'Keskin' },
      { id: 'wide', label: 'İri' },
      { id: 'steppe', label: 'Bozkır' }
    ];

    const EYE_COLORS = [
      { id: 'amber', name: 'Kehribar', hex: '#d97706' },
      { id: 'emerald', name: 'Zümrüt', hex: '#10b981' },
      { id: 'hazel', name: 'Ela', hex: '#84a948' },
      { id: 'brown', name: 'Koyu Kahve', hex: '#451a03' },
      { id: 'ice', name: 'Buz Mavisi', hex: '#38bdf8' }
    ];

    const NOSE_STYLES = [
      { id: 'arched', label: 'Kemerli / Doğu' },
      { id: 'straight', label: 'Düz / Roma' },
      { id: 'broad', label: 'Geniş / Bozkır' },
      { id: 'thin', label: 'İnce / Aristokrat' }
    ];

    const BEARD_STYLES = [
      { id: 'clean', label: 'Temiz Tıraş (Venedik/Fransa)' },
      { id: 'ottoman_pala', label: 'Osmanlı Pala Bıyık' },
      { id: 'safavid_mustache', label: 'Safevi İnce Kıvrık Bıyık' },
      { id: 'italian_goatee', label: 'İtalyan / Fransız Keçi Sakal' },
      { id: 'polish_sarmatian', label: 'Lehistan Uzun Sarmat Bıyık' },
      { id: 'german_forked', label: 'Alman Çatal Sakal & Bıyık' },
      { id: 'boyar_full', label: 'Moskova Boyar Uzun Sakalı' },
      { id: 'steppe_sparse', label: 'Kırım Tatar Seyrek Sakal' }
    ];

    const OUTFIT_STYLES = [
      { id: 'ottoman_kaftan', label: 'Osmanlı Sırmalı Kaftan' },
      { id: 'safavid_silk', label: 'Safevi İpek Kaftan' },
      { id: 'venetian_velvet', label: 'Venedik / İtalyan Kadife Cübbe' },
      { id: 'french_doublet', label: 'Fransız Saray Dubleti & Pelerin' },
      { id: 'german_doublet', label: 'Alman Landsknecht Zırhlı Dublet' },
      { id: 'polish_kontusz', label: 'Lehistan Kontusz Kaftanı' },
      { id: 'muscovy_shuba', label: 'Moskova Boyar Kürk Şuba' },
      { id: 'crimean_steppe', label: 'Kırım Tatar Deri Zırhı' }
    ];

    const OUTFIT_COLORS = [
      { id: 'crimson', name: 'Saray Kırmızısı', hex: '#7d1d29', trim: '#f3d782' },
      { id: 'emerald', name: 'Safevi / Zümrüt Yeşili', hex: '#165336', trim: '#e5be53' },
      { id: 'navy', name: 'Venedik / İmparatorluk Laciverti', hex: '#1b365d', trim: '#d4af37' },
      { id: 'purple', name: 'Boyar Erguvan Moru', hex: '#4a2559', trim: '#f3d782' },
      { id: 'earth', name: 'Bozkır Derisi / Toprak', hex: '#524135', trim: '#c2a887' }
    ];

    
function kkCiz(state){const LY={};
      const skinObj = SKIN_TONES.find(s => s.id === state.skin);
      const hairObj = HAIR_COLORS.find(h => h.id === state.hairColor);
      const eyeObj = EYE_COLORS.find(e => e.id === state.eyeColor);
      const outfitObj = OUTFIT_COLORS.find(o => o.id === state.outfitColor);

      const skin = skinObj.hex;
      const skinDark = skinObj.dark;
      const hair = hairObj.hex;
      const eyeHex = eyeObj.hex;
      const cloth = outfitObj.hex;
      const trim = outfitObj.trim;

      // --- KATMAN 1: ARKA PELERİN / CÜBBE KUYRUĞU ---
      let backCloakHtml = '';
      if (['ottoman_kaftan', 'safavid_silk', 'polish_kontusz', 'muscovy_shuba'].includes(state.outfit)) {
        backCloakHtml = `
          <path d="M74 175 L52 515 Q130 532 208 515 L186 175 Z" fill="#160c11" opacity="0.92"/>
          <path d="M78 175 L58 510 Q130 526 202 510 L182 175 Z" fill="${cloth}" opacity="0.45"/>
        `;
      } else if (['venetian_velvet', 'french_doublet'].includes(state.outfit)) {
        // Omuzdan sarkan asimetrik Rönesans / Fransız pelerini
        backCloakHtml = `
          <path d="M78 174 L46 455 Q110 475 176 445 L168 174 Z" fill="#130d18" opacity="0.94"/>
          <path d="M82 174 L52 448 Q110 468 170 440 L164 174 Z" fill="${cloth}" opacity="0.55"/>
        `;
      } else {
        backCloakHtml = `
          <path d="M78 178 L66 485 Q130 498 194 485 L182 178 Z" fill="#1e1316" opacity="0.82"/>
        `;
      }
      LY['back-cloak'] = backCloakHtml;

      // --- KATMAN 2: ARKA UZUN SAÇ ---
      let backHairHtml = '';
      if (state.hairStyle === 'renaissance_wavy' || state.hairStyle === 'safavid_silk') {
        backHairHtml = `
          <path d="M96 86 C85 112 83 148 92 174 C100 177 105 162 104 140 Z" fill="${hair}"/>
          <path d="M164 86 C175 112 177 148 168 174 C160 177 155 162 156 140 Z" fill="${hair}"/>
        `;
      } else if (state.hairStyle === 'french_bob' || state.hairStyle === 'slav_thick') {
        backHairHtml = `
          <path d="M94 84 C88 104 89 128 97 138 L104 125 Z" fill="${hair}"/>
          <path d="M166 84 C172 104 171 128 163 138 L156 125 Z" fill="${hair}"/>
        `;
      }
      LY['back-hair'] = backHairHtml;

      // --- KATMAN 3: BOYDAN GÖVDE, KOLLAR, PANTOLON/ŞALVAR, ÇİZMELER & KIYAFET ---
      const isWesternHose = ['venetian_velvet', 'french_doublet', 'german_doublet'].includes(state.outfit);
      let legsAndBoots = '';

      if (isWesternHose) {
        // Rönesans / Fransız / Alman Külot Pantolon (Trunkhose) & Uzun Çorap/Çizme
        legsAndBoots = `
          <!-- Kabarık Rönesans Külot Pantolon -->
          <path d="M88 335 Q80 385 95 405 L125 405 L130 375 L135 405 L165 405 Q180 385 172 335 Z" fill="${cloth}" stroke="#120c14" stroke-width="1.5"/>
          <path d="M102 342 L100 398 M114 342 L114 400 M146 342 L146 400 M158 342 L160 398" stroke="${trim}" stroke-width="2" opacity="0.75"/>
          <!-- Bacak Çorapları & Süvari Çizmeleri -->
          <path d="M96 402 L93 485 L121 485 L122 402 Z" fill="#231f29"/>
          <path d="M138 402 L139 485 L167 485 L164 402 Z" fill="#231f29"/>
          <path d="M91 480 L87 568 Q102 576 122 572 L121 480 Z" fill="#2b1b14" stroke="#120a07" stroke-width="1.5"/>
          <path d="M139 480 L138 572 Q158 576 173 568 L169 480 Z" fill="#2b1b14" stroke="#120a07" stroke-width="1.5"/>
        `;
      } else {
        // Doğu / Slav / Leh / Bozkır Şalvarı ve Çizmeleri
        const bootColor = state.outfit === 'polish_kontusz' ? '#8c2323' : (state.outfit === 'crimean_steppe' ? '#3d2a1d' : '#241712');
        legsAndBoots = `
          <path d="M94 345 L86 485 L122 485 L128 380 L132 380 L138 485 L174 485 L166 345 Z" fill="#1d1b24"/>
          <path d="M104 365 Q100 425 104 475 M156 365 Q160 425 156 475" stroke="rgba(255,255,255,0.08)" stroke-width="2" fill="none"/>
          <path d="M88 475 L84 568 Q98 576 121 572 L120 475 Z" fill="${bootColor}" stroke="#120b08" stroke-width="1.5"/>
          <path d="M140 475 L139 572 Q162 576 176 568 L172 475 Z" fill="${bootColor}" stroke="#120b08" stroke-width="1.5"/>
          <path d="M86 482 Q104 488 121 482 M139 482 Q156 488 174 482" stroke="${trim}" stroke-width="2" fill="none" opacity="0.75"/>
        `;
      }

      let torsoDesign = '';
      if (state.outfit === 'ottoman_kaftan') {
        torsoDesign = `
          <path d="M80 172 L52 302 L76 308 L96 208 Z" fill="${cloth}"/>
          <path d="M180 172 L208 302 L184 308 L164 208 Z" fill="${cloth}"/>
          <circle cx="63" cy="312" r="9" fill="${skin}"/>
          <circle cx="197" cy="312" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L196 472 L136 472 L136 320 L124 320 L124 472 L64 472 Z" fill="${cloth}"/>
          <path d="M124 170 L124 472 M136 170 L136 472" stroke="${trim}" stroke-width="2.5"/>
          <path d="M110 192 H150 M110 214 H150 M110 236 H150 M110 258 H150 M110 280 H150" stroke="${trim}" stroke-width="3" stroke-linecap="round"/>
          <path d="M84 308 Q130 320 176 308 L178 332 Q130 344 82 332 Z" fill="#d97706" stroke="${trim}" stroke-width="1.5"/>
        `;
      } else if (state.outfit === 'safavid_silk') {
        torsoDesign = `
          <path d="M80 172 L54 300 L76 306 L96 206 Z" fill="${cloth}"/>
          <path d="M180 172 L206 300 L184 306 L164 206 Z" fill="${cloth}"/>
          <circle cx="64" cy="310" r="9" fill="${skin}"/>
          <circle cx="196" cy="310" r="9" fill="${skin}"/>
          <!-- Çapraz Kapanan Safevi İpek Kaftanı -->
          <path d="M80 166 L180 166 L194 468 L66 468 Z" fill="${cloth}"/>
          <path d="M108 166 L146 310 L146 468" stroke="${trim}" stroke-width="3" fill="none"/>
          <!-- Altın İşlemeli Şal Kuşak & Hançer -->
          <path d="M83 298 Q130 312 177 298 L180 336 Q130 350 80 336 Z" fill="#f3d782" stroke="#92400e" stroke-width="1.5"/>
          <path d="M118 302 L144 344" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
        `;
      } else if (state.outfit === 'venetian_velvet') {
        torsoDesign = `
          <path d="M78 172 L52 300 L74 306 L95 206 Z" fill="${cloth}"/>
          <path d="M182 172 L208 300 L186 306 L165 206 Z" fill="${cloth}"/>
          <!-- Beyaz Dantel Manşetler -->
          <rect x="52" y="294" width="22" height="7" rx="2" fill="#f8fafc"/>
          <rect x="186" y="294" width="22" height="7" rx="2" fill="#f8fafc"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <!-- Venedik Doçe / Asilzade Kadife Cübbesi -->
          <path d="M78 166 L182 166 L192 435 L68 435 Z" fill="${cloth}"/>
          <!-- Ermin (Kakım Kürkü) Yaka Pelerini -->
          <path d="M82 166 L178 166 L186 218 Q130 232 74 218 Z" fill="#f4f1ea" stroke="${trim}" stroke-width="1.5"/>
          <circle cx="100" cy="192" r="2" fill="#1e1b18"/><circle cx="130" cy="198" r="2" fill="#1e1b18"/><circle cx="160" cy="192" r="2" fill="#1e1b18"/>
          <path d="M126 225 V435 M134 225 V435" stroke="${trim}" stroke-width="2.5"/>
        `;
      } else if (state.outfit === 'french_doublet') {
        torsoDesign = `
          <!-- Kabarık Omuzlu Fransız Dubleti -->
          <ellipse cx="82" cy="182" rx="16" ry="14" fill="${cloth}" stroke="${trim}" stroke-width="1.5"/>
          <ellipse cx="178" cy="182" rx="16" ry="14" fill="${cloth}" stroke="${trim}" stroke-width="1.5"/>
          <path d="M78 182 L54 298 L74 304 L95 208 Z" fill="${cloth}"/>
          <path d="M182 182 L206 298 L186 304 L165 208 Z" fill="${cloth}"/>
          <circle cx="64" cy="308" r="9" fill="${skin}"/>
          <circle cx="196" cy="308" r="9" fill="${skin}"/>
          <!-- V-Kesim Beli Dar Dublet & Beyaz Fırfır Yaka -->
          <path d="M82 168 L178 168 L172 345 L130 362 L88 345 Z" fill="${cloth}"/>
          <path d="M106 166 Q130 182 154 166" stroke="#f8fafc" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M130 176 V358" stroke="${trim}" stroke-width="2.5" stroke-dasharray="6 4"/>
          <path d="M88 334 L130 348 L172 334" stroke="${trim}" stroke-width="4" fill="none"/>
        `;
      } else if (state.outfit === 'german_doublet') {
        torsoDesign = `
          <!-- Alman Landsknecht Çizgili Kollar & Göğüs Zırhı -->
          <path d="M78 172 L52 298 L75 304 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L208 298 L185 304 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L176 348 L84 348 Z" fill="${cloth}"/>
          <!-- Çelik Göğüs Zırhı (Cuirass) -->
          <path d="M88 176 L172 176 L166 312 Q130 330 94 312 Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.8"/>
          <path d="M130 176 V322" stroke="#94a3b8" stroke-width="2.5"/>
          <path d="M98 205 L120 225 M162 205 L140 225" stroke="${trim}" stroke-width="2"/>
          <rect x="86" y="312" width="88" height="14" rx="2" fill="#291d16" stroke="${trim}" stroke-width="1.5"/>
        `;
      } else if (state.outfit === 'polish_kontusz') {
        torsoDesign = `
          <!-- Lehistan Kontusz Kaftanı & Pas Kontuszowy İpek Kuşağı -->
          <path d="M78 172 L52 300 L75 306 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L208 300 L185 306 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="310" r="9" fill="${skin}"/>
          <circle cx="197" cy="310" r="9" fill="${skin}"/>
          <path d="M78 166 L182 166 L196 465 L64 465 Z" fill="${cloth}"/>
          <!-- İç Zupan Yeleği -->
          <path d="M114 166 L146 166 L142 310 L118 310 Z" fill="#f3d782"/>
          <path d="M130 172 V305" stroke="#7c2d12" stroke-width="2" stroke-dasharray="4 4"/>
          <!-- Geniş Lehistan Altın Kuşağı (Pas Kontuszowy) -->
          <rect x="82" y="302" width="96" height="28" rx="3" fill="url(#goldTrimGrad)" stroke="#78350f" stroke-width="1.5"/>
          <path d="M156 330 L166 410 L152 406 Z" fill="url(#goldTrimGrad)"/>
        `;
      } else if (state.outfit === 'muscovy_shuba') {
        torsoDesign = `
          <!-- Moskova Boyar Kürk Yakalı Uzun Şuba -->
          <path d="M76 172 L48 302 L74 310 L96 205 Z" fill="${cloth}"/>
          <path d="M184 172 L212 302 L186 310 L164 205 Z" fill="${cloth}"/>
          <circle cx="60" cy="312" r="9" fill="${skin}"/>
          <circle cx="200" cy="312" r="9" fill="${skin}"/>
          <path d="M76 166 L184 166 L204 494 L56 494 Z" fill="${cloth}"/>
          <!-- Ağır Samur Kürk Yaka ve Ön Şerit -->
          <path d="M90 164 L116 164 L118 494 L94 494 Z" fill="#3b2314"/>
          <path d="M170 164 L144 164 L142 494 L166 494 Z" fill="#3b2314"/>
          <path d="M84 164 Q130 190 176 164 L182 194 Q130 220 78 194 Z" fill="#4a2c1a" stroke="${trim}" stroke-width="1.5"/>
          <path d="M118 230 H142 M118 260 H142 M118 290 H142" stroke="${trim}" stroke-width="3.5" stroke-linecap="round"/>
        `;
      } else {
        // Kırım Tatar Deri Zırhlı Bozkır Kaftanı
        torsoDesign = `
          <path d="M78 172 L54 298 L75 304 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L206 298 L185 304 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L190 425 L70 425 Z" fill="${cloth}" stroke="#291d16" stroke-width="1.5"/>
          <!-- Kürk Omuzluk & Deri Lamellar Plakalar -->
          <path d="M76 166 Q130 186 184 166 L188 188 Q130 206 72 188 Z" fill="#3d281c"/>
          <rect x="96" y="205" width="68" height="85" rx="6" fill="#3b2b20" stroke="${trim}" stroke-width="1.5"/>
          <path d="M96 226 H164 M96 248 H164 M96 270 H164" stroke="${trim}" stroke-width="1.5" opacity="0.7"/>
          <rect x="82" y="308" width="96" height="16" rx="2" fill="#241712" stroke="${trim}" stroke-width="1.8"/>
        `;
      }

      LY['torso-body'] = legsAndBoots + torsoDesign;

      // --- KATMAN 4: BOYUN & KAFA TABANI ---
      LY['head-base'] = `
        <path d="M115 138 L113 172 Q130 182 147 172 L145 138 Z" fill="${skin}"/>
        <path d="M115 138 L113 172 Q130 182 147 172 L145 138 Z" fill="rgba(0,0,0,0.18)"/>
        <path d="M98 92 C98 66 162 66 162 92 C162 124 152 146 130 150 C108 146 98 124 98 92 Z" fill="${skin}"/>
        <path d="M98 92 C98 66 162 66 162 92 C162 124 152 146 130 150 C108 146 98 124 98 92 Z" fill="url(#skinShadeGrad)"/>
        <path d="M104 114 Q112 124 118 128 M156 114 Q148 124 142 128" stroke="${skinDark}" stroke-width="1.2" opacity="0.45" fill="none"/>
      `;

      // --- KATMAN 5: KULAKLAR ---
      LY['ears'] = `
        <path d="M98 98 C91 96 90 114 98 117" fill="${skin}" stroke="${skinDark}" stroke-width="1.2"/>
        <path d="M162 98 C169 96 170 114 162 117" fill="${skin}" stroke="${skinDark}" stroke-width="1.2"/>
      `;

      // --- KATMAN 6: GÖZLER ---
      let eyePathL = '', eyePathR = '', irisR = 3.1;
      if (state.eyeShape === 'almond') {
        eyePathL = 'M108 102 Q115 97 122 102 Q115 106.5 108 102 Z';
        eyePathR = 'M138 102 Q145 97 152 102 Q145 106.5 138 102 Z';
      } else if (state.eyeShape === 'sharp') {
        eyePathL = 'M107 101 L115 98 L123 102.5 L115 105 Z';
        eyePathR = 'M153 101 L145 98 L137 102.5 L145 105 Z';
        irisR = 2.9;
      } else if (state.eyeShape === 'steppe') {
        eyePathL = 'M106 100.5 L115 99 L123 103 L115 104.2 Z';
        eyePathR = 'M154 100.5 L145 99 L137 103 L145 104.2 Z';
        irisR = 2.7;
      } else {
        eyePathL = 'M107 102 Q115 95.5 123 102 Q115 108 107 102 Z';
        eyePathR = 'M137 102 Q145 95.5 153 102 Q145 108 137 102 Z';
        irisR = 3.5;
      }

      LY['eyes'] = `
        <g class="eye-blink-group">
          <path d="${eyePathL}" fill="#f8fafc" stroke="#291d16" stroke-width="1.1"/>
          <path d="${eyePathR}" fill="#f8fafc" stroke="#291d16" stroke-width="1.1"/>
          <circle cx="115" cy="102" r="${irisR}" fill="${eyeHex}"/>
          <circle cx="145" cy="102" r="${irisR}" fill="${eyeHex}"/>
          <circle cx="115" cy="102" r="1.4" fill="#09070b"/>
          <circle cx="145" cy="102" r="1.4" fill="#09070b"/>
          <circle cx="114" cy="100.8" r="0.8" fill="#ffffff"/>
          <circle cx="144" cy="100.8" r="0.8" fill="#ffffff"/>
        </g>
      `;

      // --- KATMAN 7: KAŞLAR ---
      let browHtml = '';
      if (state.brow === 'eastern_arched') {
        browHtml = `
          <path d="M106 95 Q114 89 123 94.5" stroke="${hair}" stroke-width="2.9" stroke-linecap="round" fill="none"/>
          <path d="M137 94.5 Q146 89 154 95" stroke="${hair}" stroke-width="2.9" stroke-linecap="round" fill="none"/>
        `;
      } else if (state.brow === 'fierce_thick') {
        browHtml = `
          <path d="M104 91 L124 96.5" stroke="${hair}" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M156 91 L136 96.5" stroke="${hair}" stroke-width="4.2" stroke-linecap="round"/>
        `;
      } else if (state.brow === 'renaissance_thin') {
        browHtml = `
          <path d="M107 94 Q115 90 123 93.5" stroke="${hair}" stroke-width="1.9" stroke-linecap="round" fill="none"/>
          <path d="M137 93.5 Q145 90 153 94" stroke="${hair}" stroke-width="1.9" stroke-linecap="round" fill="none"/>
        `;
      } else if (state.brow === 'steppe_sharp') {
        browHtml = `
          <path d="M105 90 L118 94 L123 96" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M155 90 L142 94 L137 96" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        `;
      } else {
        browHtml = `
          <path d="M105 93.5 L124 94.5" stroke="${hair}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M136 94.5 L155 93.5" stroke="${hair}" stroke-width="3.8" stroke-linecap="round"/>
        `;
      }
      LY['eyebrows'] = browHtml;

      // --- KATMAN 8: 3D GÖLGELİ BURUN ---
      let noseHtml = '';
      if (state.nose === 'arched') {
        noseHtml = `
          <path d="M128 97 L125 116 L130 120 L135 116 L132 97 Z" fill="url(#nose3DGrad)"/>
          <path d="M128 97 Q124 108 125 117 Q130 121 135 117" stroke="${skinDark}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <path d="M127 104 Q129 109 128 115" stroke="rgba(255,255,255,0.35)" stroke-width="1.2" fill="none"/>
        `;
      } else if (state.nose === 'straight') {
        noseHtml = `
          <path d="M128 98 L127 117 L133 117 L132 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M127 117 Q130 119.5 133 117" stroke="${skinDark}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.nose === 'broad') {
        noseHtml = `
          <path d="M127 98 L123 117 L137 117 L133 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M123 116 Q130 121 137 116" stroke="${skinDark}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        `;
      } else {
        noseHtml = `
          <path d="M129 98 L128 117 L132 117 L131 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M128 117 Q130 119 132 117" stroke="${skinDark}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        `;
      }
      LY['nose'] = noseHtml;

      // --- KATMAN 9: DUDAKLAR, SAKAL & BIYIK (8 KÜLTÜREL STİL) ---
      let mouthHtml = `
        <path d="M122 130 Q130 128.5 138 130 Q130 133.5 122 130 Z" fill="${skinDark}" opacity="0.85"/>
      `;
      let beardHtml = '';
      if (state.beard === 'ottoman_pala') {
        beardHtml = `
          <path d="M111 128 Q122 121 130 125 Q138 121 149 128 Q142 135 130 127.5 Q118 135 111 128 Z" fill="${hair}"/>
        `;
      } else if (state.beard === 'safavid_mustache') {
        // İnce uçları yukarı kıvrık Safevi bıyığı
        beardHtml = `
          <path d="M112 124 Q118 128 130 124.5 Q142 128 148 124" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.beard === 'italian_goatee') {
        // İtalyan / Fransız Rönesans keçi sakalı & ince bıyık
        beardHtml = `
          <path d="M117 125 Q130 121.5 143 125" stroke="${hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M124 134 L130 151 L136 134 Z" fill="${hair}"/>
        `;
      } else if (state.beard === 'polish_sarmatian') {
        // Lehistan uzun sarkık Sarmat bıyığı
        beardHtml = `
          <path d="M112 142 C113 125 123 122 130 124 C137 122 147 125 148 142" stroke="${hair}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.beard === 'german_forked') {
        // Alman çatal sakal ve gür bıyık
        beardHtml = `
          <path d="M101 114 C101 140 112 158 124 164 L130 150 L136 164 C148 158 159 140 159 114 C152 124 144 127 130 127 C116 127 108 124 101 114 Z" fill="${hair}"/>
          <path d="M121 130 Q130 128 139 130" stroke="${skin}" stroke-width="2" fill="none"/>
        `;
      } else if (state.beard === 'boyar_full') {
        // Moskova Boyar göğse inen uzun gür sakal
        beardHtml = `
          <path d="M98 110 C96 148 108 184 130 190 C152 184 164 148 162 110 C154 123 145 126 130 126 C115 126 106 123 98 110 Z" fill="${hair}"/>
          <path d="M121 130 Q130 128 139 130" stroke="${skin}" stroke-width="2" fill="none"/>
        `;
      } else if (state.beard === 'steppe_sparse') {
        // Kırım Tatar seyrek bozkır bıyığı ve çene tutamı
        beardHtml = `
          <path d="M115 134 C118 124 124 123 130 124.5 C136 123 142 124 145 134" stroke="${hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M126 138 Q130 153 134 138 Z" fill="${hair}"/>
        `;
      }
      LY['facial-hair'] = mouthHtml + beardHtml;

      // --- KATMAN 10: ÖN SAÇ PERÇEMLERİ & 9 KÜLTÜREL BAŞLIK ---
      let frontHair = '';
      if (state.headwear === 'none') {
        if (state.hairStyle === 'short') {
          frontHair = `<path d="M97 92 C97 64 163 64 163 92 C156 78 144 76 130 78 C116 76 104 78 97 92 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'renaissance_wavy' || state.hairStyle === 'safavid_silk') {
          frontHair = `<path d="M96 95 C95 62 165 62 164 95 C158 80 144 77 130 81 C116 77 102 80 96 95 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'french_bob' || state.hairStyle === 'slav_thick') {
          frontHair = `<path d="M95 94 C94 60 166 60 165 94 C152 84 108 84 95 94 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'polish_czupryna') {
          // Lehistan Zaporojya / Çupryna: Yanlar kazınmış, tepede uzun perçem
          frontHair = `<path d="M120 68 C126 52 142 54 146 74 C140 82 132 88 128 96 C125 84 122 76 120 68 Z" fill="${hair}"/>`;
        }
      }

      let headwearHtml = '';
      if (state.headwear === 'kavuk') {
        // Osmanlı Kavuğu
        headwearHtml = `
          <path d="M90 86 C88 46 112 36 130 36 C148 36 172 46 170 86 C152 92 108 92 90 86 Z" fill="#f8f4ea" stroke="#d6cfc2" stroke-width="1"/>
          <path d="M92 74 Q130 86 168 74" stroke="url(#goldTrimGrad)" stroke-width="4.5" fill="none"/>
          <circle cx="130" cy="56" r="5" fill="#9e1b24" stroke="url(#goldTrimGrad)" stroke-width="1.5"/>
        `;
      } else if (state.headwear === 'safavid_taj') {
        // Safevi Kızılbaş Tacı (Tac-ı Haydari: Beyaz sarık üstünde 12 dilimli kızıl başlık ve kızıl mızrak ucu)
        headwearHtml = `
          <ellipse cx="130" cy="68" rx="39" ry="20" fill="#f8f4ea" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M95 62 L165 74 M95 74 L165 62" stroke="#d4af37" stroke-width="2.5"/>
          <path d="M116 54 L120 26 L140 26 L144 54 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1"/>
          <rect x="128" y="12" width="4" height="16" rx="1" fill="#dc2626"/>
        `;
      } else if (state.headwear === 'venetian_beret') {
        // Venedik / İtalyan Rönesans Kadife Beresi
        headwearHtml = `
          <path d="M88 76 C84 54 114 48 132 50 C152 52 176 58 172 78 C154 84 106 84 88 76 Z" fill="#7d1d29" stroke="url(#goldTrimGrad)" stroke-width="1.8"/>
          <circle cx="148" cy="66" r="4" fill="url(#goldTrimGrad)"/>
        `;
      } else if (state.headwear === 'french_plume') {
        // Fransız Tüylü Saray Şapkası
        headwearHtml = `
          <ellipse cx="128" cy="70" rx="44" ry="14" transform="rotate(-8 128 70)" fill="#1e1b2e" stroke="url(#goldTrimGrad)" stroke-width="1.8"/>
          <path d="M104 68 C106 48 148 46 152 66 Z" fill="#2e294e"/>
          <path d="M148 56 Q178 34 186 58 Q166 56 148 64 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        `;
      } else if (state.headwear === 'german_landsknecht') {
        // Alman Landsknecht Geniş Kenarlı & Çift Tüylü Şapkası
        headwearHtml = `
          <ellipse cx="130" cy="72" rx="52" ry="13" fill="#261d17" stroke="#d4af37" stroke-width="1.5"/>
          <path d="M102 70 C106 50 154 50 158 70 Z" fill="#1b365d"/>
          <path d="M98 60 Q72 34 86 24 Q98 42 106 62 Z" fill="#f8fafc"/>
          <path d="M162 60 Q188 34 174 24 Q162 42 154 62 Z" fill="#f59e0b"/>
        `;
      } else if (state.headwear === 'polish_kolpak') {
        // Lehistan Kürk Kenarlı, Sorguçlu Kalpak
        headwearHtml = `
          <path d="M98 74 L104 42 L156 42 L162 74 Z" fill="#8c1d28"/>
          <rect x="92" y="68" width="76" height="17" rx="6" fill="#3b2314" stroke="#24150c" stroke-width="1"/>
          <circle cx="130" cy="64" r="5" fill="url(#goldTrimGrad)"/>
          <path d="M130 60 Q138 26 148 22 Q134 38 130 60 Z" fill="#f8fafc"/>
        `;
      } else if (state.headwear === 'muscovy_boyar') {
        // Moskova Boyar Yüksek Silindirik Samur Kürk Şapka (Gorlatnaya)
        headwearHtml = `
          <path d="M96 80 L92 22 Q130 16 168 22 L164 80 Q130 86 96 80 Z" fill="#4a2c1a" stroke="#29170d" stroke-width="1.5"/>
          <path d="M108 22 Q130 28 152 22 L148 34 Q130 40 112 34 Z" fill="#7d1d29" stroke="url(#goldTrimGrad)" stroke-width="1.2"/>
        `;
      } else if (state.headwear === 'crimean_bork') {
        // Kırım Tatar Kürk Kenarlı Konik Bozkır Börkü
        headwearHtml = `
          <path d="M98 72 L130 32 L162 72 Z" fill="#524135" stroke="url(#goldTrimGrad)" stroke-width="1.5"/>
          <rect x="92" y="68" width="76" height="17" rx="7" fill="#291d16"/>
        `;
      }

      LY['front-headwear'] = frontHair + headwearHtml;
    return LY;}
 const E=x=>esc(x==null?'':String(x));
 const PRESET={
  osm:{skin:'wheat',hairStyle:'short',hairColor:'black',headwear:'kavuk',brow:'eastern_arched',eyeShape:'almond',eyeColor:'amber',nose:'arched',beard:'ottoman_pala',outfit:'ottoman_kaftan',outfitColor:'crimson'},
  saf:{skin:'olive',hairStyle:'safavid_silk',hairColor:'black',headwear:'safavid_taj',brow:'eastern_arched',eyeShape:'almond',eyeColor:'brown',nose:'arched',beard:'safavid_mustache',outfit:'safavid_silk',outfitColor:'emerald'},
  ven:{skin:'fair',hairStyle:'renaissance_wavy',hairColor:'darkbrown',headwear:'venetian_beret',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'hazel',nose:'straight',beard:'italian_goatee',outfit:'venetian_velvet',outfitColor:'crimson'},
  alm:{skin:'fair',hairStyle:'french_bob',hairColor:'blonde',headwear:'german_landsknecht',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'straight',beard:'german_forked',outfit:'german_doublet',outfitColor:'navy'},
  mos:{skin:'fair',hairStyle:'slav_thick',hairColor:'auburn',headwear:'muscovy_boyar',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'broad',beard:'boyar_full',outfit:'muscovy_shuba',outfitColor:'purple'},
  kir:{skin:'wheat',hairStyle:'short',hairColor:'black',headwear:'crimean_bork',brow:'steppe_sharp',eyeShape:'steppe',eyeColor:'brown',nose:'broad',beard:'steppe_sparse',outfit:'crimean_steppe',outfitColor:'earth'},
  ita:{skin:'olive',hairStyle:'renaissance_wavy',hairColor:'darkbrown',headwear:'venetian_beret',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'brown',nose:'straight',beard:'italian_goatee',outfit:'venetian_velvet',outfitColor:'emerald'},
  fra:{skin:'fair',hairStyle:'french_bob',hairColor:'darkbrown',headwear:'french_plume',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'hazel',nose:'straight',beard:'italian_goatee',outfit:'french_doublet',outfitColor:'navy'},
  leh:{skin:'fair',hairStyle:'polish_czupryna',hairColor:'auburn',headwear:'polish_kolpak',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'straight',beard:'polish_sarmatian',outfit:'polish_kontusz',outfitColor:'crimson'}};
 const TEN={fair:'#f2d6c0',wheat:'#e6c2a2',olive:'#d4a47c',bronze:'#b07c58',dark:'#8a5a3c'};
 const SAC={black:'#1a110a',darkbrown:'#3e2614',auburn:'#8a3a1e',blonde:'#c8a468',gray:'#9a948a'};
 const GOZ={amber:'#6a5030',emerald:'#3a5a30',hazel:'#6a5030',brown:'#4a2c18',ice:'#3a4a6a'};
 const SAKAL={clean:'temiz',ottoman_pala:'biyik',safavid_mustache:'biyik',italian_goatee:'kisa',polish_sarmatian:'biyik',german_forked:'tam',boyar_full:'tam',steppe_sparse:'ince'};
 /* seçimleri oyunun mevcut yüz motoruna aktar (oyun içi portreler bunu kullanır) */
 function esitle(){const k=S.kk;S.gorunum={ten:TEN[k.skin]||'#e6c2a2',sac:SAC[k.hairColor]||'#1a110a',goz:GOZ[k.eyeColor]||'#4a2c18',yuz:k.nose==='broad'?'genis':k.nose==='thin'?'dar':'orta',sakal:S.cins==='kadin'?'yok':(SAKAL[k.beard]||'temiz')};}
 function kkHazir(){const ck=S.civ?S.civ.k:'osm';if(!S.kk||S.kk.civK!==ck){S.kk=Object.assign({civK:ck,zoom:false},PRESET[ck]||PRESET.osm);if(S.cins==='kadin')S.kk.beard='clean';esitle();}
  if(S.cins==='kadin'&&S.kk.beard!=='clean'){S.kk.beard='clean';esitle();}return S.kk;}
 function kkSvg(k){if(window.KK181)try{return window.KK181.res(k);}catch(e){}const LY=kkCiz(k);const g=(id,d,h)=>`<g class="kkl" id="kk-${id}" data-depth="${d}">${h||''}</g>`;
  return `<svg viewBox="0 0 260 620" class="kkfig" aria-hidden="true"><defs>
   <linearGradient id="skinShadeGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#000" stop-opacity=".22"/><stop offset="30%" stop-color="#000" stop-opacity="0"/><stop offset="70%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".28"/></linearGradient>
   <linearGradient id="nose3DGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#fff" stop-opacity=".22"/><stop offset="50%" stop-color="#000" stop-opacity=".06"/><stop offset="100%" stop-color="#000" stop-opacity=".34"/></linearGradient>
   <linearGradient id="goldTrimGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff0bd"/><stop offset="50%" stop-color="#d4af37"/><stop offset="100%" stop-color="#7c5e18"/></linearGradient></defs>
   ${g('zemin',-4,'<ellipse cx="130" cy="576" rx="64" ry="13" fill="rgba(0,0,0,.72)"/>')}${g('arka',-9,LY['back-cloak'])}${g('sacarka',-6,LY['back-hair'])}${g('govde',2,LY['torso-body'])}${g('bas',5,LY['head-base'])}${g('kulak',3.5,LY['ears'])}${g('goz',7.5,LY['eyes'])}${g('kas',9,LY['eyebrows'])}${g('burun',11.5,LY['nose'])}${g('sakal',10,LY['facial-hair'])}${g('basl',13,LY['front-headwear'])}</svg>`;}
 const GRUP=[['skin','Ten','1. TEN RENGİ'],['hair','Saç & Başlık','2. SAÇ & BAŞLIK'],['brow','Kaş','3. KAŞ YAPISI'],['eye','Göz','4. GÖZ ŞEKLİ & RENGİ'],['nose','Burun','5. BURUN KEMERİ'],['beard','Sakal','6. SAKAL & BIYIK'],['outfit','Kıyafet','7. KIYAFET & ZIRH']];
 const chips=(key,arr,k,cls)=>arr.map(x=>`<button class="kkc ${k[key]===x.id?'on':''}" data-a="kkSet" data-k="${key}" data-v="${x.id}">${x.label}</button>`).join('');
 const dots=(key,arr,k)=>arr.map(x=>`<button class="kkd ${k[key]===x.id?'on':''}" data-a="kkSet" data-k="${key}" data-v="${x.id}" title="${x.name}" aria-label="${x.name}" style="background:${x.hex}"></button>`).join('');
 function kkKontrol(k,kadin){
  const baslik=(id,ad,ek)=>`<div class="kkh"><b>${ad}</b>${ek?`<span>${ek}</span>`:''}</div>`;
  const cn=SKIN_TONES.find(x=>x.id===k.skin);
  return `<div class="kkg" id="kkg-skin">${baslik('skin','1. TEN RENGİ',cn?cn.name:'')}<div class="kkdr">${dots('skin',SKIN_TONES,k)}</div></div>
  <div class="kkg" id="kkg-hair">${baslik('hair','2. SAÇ & BAŞLIK','')}<small>Saç kesimi</small><div class="kkgr">${chips('hairStyle',window.KK181?window.KK181.saclar(kadin):HAIR_STYLES,k)}</div><small>Saç & sakal rengi</small><div class="kkdr">${dots('hairColor',HAIR_COLORS,k)}</div><small>Başlık / serpuş / kalpak</small><div class="kkgr">${chips('headwear',HEADWEAR_STYLES,k)}</div></div>
  <div class="kkg" id="kkg-brow">${baslik('brow','3. KAŞ YAPISI','')}<div class="kkgr">${chips('brow',BROW_STYLES,k)}</div></div>
  <div class="kkg" id="kkg-eye">${baslik('eye','4. GÖZ ŞEKLİ & RENGİ','')}<div class="kkgr k3">${chips('eyeShape',EYE_SHAPES,k)}</div><small>İris rengi</small><div class="kkdr">${dots('eyeColor',EYE_COLORS,k)}</div></div>
  <div class="kkg" id="kkg-nose">${baslik('nose','5. BURUN KEMERİ','')}<div class="kkgr">${chips('nose',NOSE_STYLES,k)}</div></div>
  ${kadin?'':`<div class="kkg" id="kkg-beard">${baslik('beard','6. SAKAL & BIYIK','')}<div class="kkgr">${chips('beard',window.KK181?BEARD_STYLES.concat([{id:'short_full',label:'Kısa Dolgun Sakal'}]):BEARD_STYLES,k)}</div></div>`}
  <div class="kkg" id="kkg-outfit">${baslik('outfit','7. KIYAFET & ZIRH','')}<div class="kkgr">${chips('outfit',window.KK181?window.KK181.kiyafetler(kadin):OUTFIT_STYLES,k)}</div><small>Kumaş & kaftan rengi</small><div class="kkdr">${dots('outfitColor',OUTFIT_COLORS,k)}</div></div>`;}
 ekranKimlik=function(){const c=S.civ,sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'',k=kkHazir(),kadin=S.cins==='kadin';
  const tab=GRUP.filter(g=>!(kadin&&g[0]==='beard')).map(g=>`<button class="kkt" data-a="kkGit" data-k="${g[0]}">${g[1]}</button>`).join('');
  return `${adimlar(0)}<div class="win kkw"><h3>❖ Karakterini oluştur</h3>
  <div class="kkst" id="kkSahne"><div class="kkis"></div><div class="kkust"><button class="kkb" data-a="kkZoom">${k.zoom?'🧍 Boydan':'🔍 Yüz'}</button><button class="kkb" data-a="kkRast">🎲 Kültüre uygun</button></div>
   <div class="kkrig ${k.zoom?'zoom':''}"><div class="kkbr">${kkSvg(k)}</div></div><div class="kkkaide"></div>
   <div class="kkmini" title="Oyun içi yüzün">${oyuncuPortre('notr','gk')}</div><div class="kkipu">↔ Parmağınla kaydır</div></div>
  <div class="sec" data-gorkutu="1"><div class="civd" style="margin:0 0 10px"><b>🏛 ${E(c?c.ad:'')}</b>${sh?' · '+E(sh):''}<br><span class="muted">${E(c?c.bolge:'')}</span> <button class="mini" data-a="medDegis" style="margin-left:6px">Değiştir</button></div>
  <label>Adın</label><input type="text" id="ad" maxlength="24" value="${E(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
  <button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button>
  <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div></div>
  <div class="kktabs">${tab}</div><div class="sec kkpanel">${kkKontrol(k,kadin)}<p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak. Köşedeki küçük resim oyun içi yüzünü gösterir.</p></div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;};
 /* ---- stil ---- */
 try{const css=`.kkw{padding-bottom:12px}.kkst{position:sticky;top:0;z-index:30;height:304px;margin:0 -2px 10px;border-radius:14px;overflow:hidden;border:1px solid rgba(212,175,55,.4);background:radial-gradient(circle at 50% 24%,#3a2230 0%,#1a1018 55%,#0a070c 100%);box-shadow:0 8px 24px rgba(0,0,0,.6);touch-action:pan-y}
.kkis{position:absolute;left:50%;top:14%;width:200px;height:200px;margin-left:-100px;border-radius:50%;background:rgba(245,170,60,.22);filter:blur(30px);animation:kkt 2.8s ease-in-out infinite;pointer-events:none}
@keyframes kkt{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.1)}}
.kkust{position:absolute;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;z-index:5}
.kkb{background:rgba(10,6,12,.72);border:1px solid rgba(212,175,55,.5);color:#f3e2b0;border-radius:12px;padding:6px 10px;font-size:13px;font-weight:700}
.kkrig{position:absolute;inset:36px 0 16px;display:flex;align-items:center;justify-content:center;transition:transform .65s cubic-bezier(.22,1,.36,1);transform-origin:50% 19%}
.kkrig.zoom{transform:scale(2.55) translateY(7%)}
.kkbr{width:100%;height:100%;display:flex;align-items:center;justify-content:center;animation:kkn 4.2s ease-in-out infinite;transform-origin:center 80%}
@keyframes kkn{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.008)}}
.kkfig{height:244px!important;width:auto!important;max-width:none!important;overflow:visible;filter:drop-shadow(0 14px 18px rgba(0,0,0,.8))}
.kkl{will-change:transform}
.kkkaide{position:absolute;left:50%;bottom:4px;width:170px;height:24px;margin-left:-85px;border-radius:50%;border:1.5px solid #d4af37;background:#17121b;box-shadow:0 0 0 4px rgba(212,175,55,.12);z-index:0}
.kkmini{position:absolute;right:8px;bottom:8px;width:54px;height:64px;border-radius:9px;overflow:hidden;border:2px solid #e8c25a;box-shadow:0 3px 8px rgba(0,0,0,.6);z-index:5}
.kkmini svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}
.kkipu{position:absolute;left:8px;bottom:8px;font-size:11px;color:#e8d4a0;background:rgba(0,0,0,.55);border-radius:10px;padding:2px 8px;z-index:5;pointer-events:none}
.kktabs{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.kktabs::-webkit-scrollbar{display:none}
.kkt{flex:0 0 auto;border:1px solid rgba(212,175,55,.3);background:rgba(8,6,10,.6);color:#e6d9b8;border-radius:10px;padding:6px 11px;font-size:13px;font-weight:700;white-space:nowrap}
.kkg{background:linear-gradient(145deg,rgba(28,21,33,.85),rgba(14,11,18,.92));border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:10px;margin:0 0 10px;scroll-margin-top:320px}
.kkg small{display:block;color:#a99f88;font-size:11px;letter-spacing:.5px;text-transform:uppercase;margin:8px 0 5px}
.kkh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.kkh b{font-size:13px;color:#f0d98a;letter-spacing:.5px}.kkh span{font-size:11px;color:#a99f88}
.kkgr{display:grid;grid-template-columns:1fr 1fr;gap:6px}.kkgr.k3{grid-template-columns:1fr 1fr 1fr}
.kkc{background:rgba(8,6,10,.65);border:1px solid rgba(212,175,55,.2);color:#d6cfc2;border-radius:11px;padding:8px 6px;font-size:11px;line-height:1.25;text-align:center}
.kkc.on{background:linear-gradient(180deg,rgba(212,175,55,.3),rgba(124,94,24,.2));border-color:#f3d782;color:#fff3c4;font-weight:700;box-shadow:0 0 12px rgba(212,175,55,.22)}
.kkdr{display:flex;flex-wrap:wrap;gap:12px;padding:3px 2px}
.kkd{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.35);padding:0}
.kkd.on{transform:scale(1.18);box-shadow:0 0 0 2px #0d0a10,0 0 0 4px #f3d782}
@media (prefers-reduced-motion:reduce){.kkbr,.kkis{animation:none}}`;
  const el=document.createElement('style');el.textContent=css;document.head.appendChild(el);}catch(e){}
 /* ---- olaylar ---- */
 function yenile(){/* sayfayı yeniden çizmeden yalnız figür, panel ve küçük resmi güncelle: kaydırma yerinde kalır */
  try{const k=kkHazir(),kadin=S.cins==='kadin',br=document.querySelector('.kkbr'),pn=document.querySelector('.kkpanel'),mi=document.querySelector('.kkmini'),rig=document.querySelector('.kkrig'),zb=document.querySelector('[data-a="kkZoom"]');
   if(!br||!pn){const y=window.scrollY;render();window.scrollTo(0,y);return;}
   const y=window.scrollY,ph=pn.getBoundingClientRect().height;
   br.innerHTML=kkSvg(k);pn.innerHTML=kkKontrol(k,kadin)+'<p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak. Köşedeki küçük resim oyun içi yüzünü gösterir.</p>';
   if(mi)mi.innerHTML=oyuncuPortre('notr','gk');if(rig)rig.classList.toggle('zoom',!!k.zoom);if(zb)zb.textContent=k.zoom?'🧍 Boydan':'🔍 Yüz';
   if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y);}catch(e){const y=window.scrollY;render();window.scrollTo(0,y);}}
 if(document.body){document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b||!S||S.ekran!=='kimlik')return;const a=b.dataset.a,dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
   if(a==='kkSet'){dur();const k=kkHazir();k[b.dataset.k]=b.dataset.v;if(['brow','eyeShape','eyeColor','nose'].includes(b.dataset.k)&&!k.zoom)k.zoom=true;if(b.dataset.k==='outfit'&&k.zoom)k.zoom=false;esitle();const ad=document.getElementById('ad');if(ad&&ad.value.trim())S.ad=ad.value.trim();yenile();return;}
   if(a==='kkZoom'){dur();const k=kkHazir();k.zoom=!k.zoom;const r=document.querySelector('.kkrig');if(r)r.classList.toggle('zoom',k.zoom);b.textContent=k.zoom?'🧍 Boydan':'🔍 Yüz';return;}
   if(a==='kkRast'){dur();const k=kkHazir(),p=PRESET[S.civ?S.civ.k:'osm']||PRESET.osm,pk=arr=>arr[Math.floor(Math.random()*arr.length)].id;Object.assign(k,p);k.eyeColor=pk(EYE_COLORS);k.eyeShape=pk(EYE_SHAPES);k.nose=pk(NOSE_STYLES);k.outfitColor=pk(OUTFIT_COLORS);k.hairColor=pk(HAIR_COLORS);if(S.cins==='kadin')k.beard='clean';esitle();yenile();return;}
   if(a==='kkGit'){dur();const g=document.getElementById('kkg-'+b.dataset.k);if(g)g.scrollIntoView({behavior:'smooth',block:'start'});return;}
  }catch(e){}},true);
  /* paralaks: sahnede parmak/fare hareketi katmanları kaydırır */
  let tx=0,ty=0,cx=0,cy=0,run=false;
  const nokta=(x,y)=>{const s=document.getElementById('kkSahne');if(!s)return;const r=s.getBoundingClientRect();tx=Math.max(-1,Math.min(1,((x-r.left)/r.width)*2-1));ty=Math.max(-1,Math.min(1,((y-r.top)/r.height)*2-1));};
  document.addEventListener('mousemove',e=>nokta(e.clientX,e.clientY),{passive:true});
  document.addEventListener('touchmove',e=>{if(e.touches&&e.touches[0])nokta(e.touches[0].clientX,e.touches[0].clientY);},{passive:true});
  document.addEventListener('touchend',()=>{tx=0;ty=0;},{passive:true});
  function dongu(){const s=document.getElementById('kkSahne');if(!s||document.hidden||!S||S.ekran!=='kimlik'){run=false;return;}
   cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;const z=(S.kk&&S.kk.zoom)?.55:1;s.querySelectorAll('.kkl').forEach(l=>{const d=parseFloat(l.dataset.depth||'0');l.style.transform=`translate3d(${(cx*d*z).toFixed(2)}px,${(cy*d*.45*z).toFixed(2)}px,0)`;});requestAnimationFrame(dongu);}
  const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!run&&S&&S.ekran==='kimlik'&&document.getElementById('kkSahne')){run=true;requestAnimationFrame(dongu);}}catch(e){}return r;};}

})();

