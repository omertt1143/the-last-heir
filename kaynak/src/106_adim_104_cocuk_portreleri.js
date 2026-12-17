/* ================= ADIM 104: ÇOCUK PORTRELERİ ================= */
(function(){
if(typeof window==='undefined'||window.__cocuk104)return;window.__cocuk104=1;
const mix=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);const m=(p,q)=>Math.round(p+(q-p)*t);return '#'+[16,8,0].map(s=>m((x>>s)&255,(y>>s)&255).toString(16).padStart(2,'0')).join('');};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function cocukPortre(o){o=o||{};if(typeof window!=='undefined'&&window.__cocukImg){const _i=window.__cocukImg(o);if(_i)return _i;}const sd=(o.seed||o.ad||'c')+'';const r=tohum(sd),pk=(a,k)=>a[(r>>>k)%a.length];
 const kiz=o.cins==='k',yas=cl(o.yas==null?8:o.yas,1,17),t=cl((yas-2)/14,0,1),kulA=o.kul||'osm';
 const KUZEY=['alm','mos','leh','fra'].includes(kulA),ISL=['osm','saf','kir'].includes(kulA);
 const TEN=KUZEY?['#f6dcc8','#f0d0b6','#e8c4a6']:['#f0cfae','#e6bd96','#d8a97f','#c8956c'];
 const SAC=KUZEY?['#c8a468','#a87a42','#7a4e26','#3e2614','#e0c488']:['#2a190d','#3e2614','#1a110a','#5a3a1e'];
 const GOZ=KUZEY?['#4a7aba','#5a8a5a','#7a6a4a','#3a5a7a']:['#3a2210','#4a2c18','#2f4a30','#5a4022'];
 const ten=pk(TEN,2),sac=pk(SAC,5),goz=pk(GOZ,9),tenK=mix(ten,'#5a2a18',.4),tenA=mix(ten,'#fff6ea',.4),sacK=mix(sac,'#000000',.4),sacA=mix(sac,'#ffffff',.22);
 const ELB=kiz?['#b0305a','#2f7a6a','#7a3a9a','#c0602a','#2a5a9a']:['#2a5a9a','#2f6a4a','#9a3a1e','#6a4a1a','#5a2a7a'];const elb=pk(ELB,13),elbK=mix(elb,'#000000',.45),elbA=mix(elb,'#ffffff',.25);
 const id='c'+(r%99991)+(o.uid||'');
 const hy=64+(1-t)*2,fr=24.5-3*t,fh=fr*(1.04+.04*t);/* yüz yarıçapı */
 const gy=hy+3.5*(1-t)+1,gr=4.9-1.5*t,gs=13.4+t*2;/* göz */
 const BG={osm:['#5a4a8a','#1a1430'],saf:['#2a6a8a','#0e2230'],kir:['#8a6a3a','#2a1a0a'],mos:['#4a6a4a','#102014'],ven:['#8a3a3a','#2a0c0c'],alm:['#6a5a4a','#1c1610'],fra:['#4a5a8a','#141a2a'],ita:['#9a6a3a','#2a1a0c'],leh:['#6a4a5a','#1c1018'],mos2:['#4a6a4a','#102014']}[kulA]||['#6a5a4a','#1c1610'];
 const defs=`<defs><radialGradient id="${id}b" cx=".42" cy=".3" r=".9"><stop offset="0" stop-color="${BG[0]}"/><stop offset="1" stop-color="${BG[1]}"/></radialGradient>
 <radialGradient id="${id}t" cx=".4" cy=".34" r=".78"><stop offset="0" stop-color="${tenA}"/><stop offset=".6" stop-color="${ten}"/><stop offset="1" stop-color="${tenK}"/></radialGradient>
 <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sacA}"/><stop offset="1" stop-color="${sacK}"/></linearGradient>
 <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${elbA}"/><stop offset="1" stop-color="${elbK}"/></linearGradient>
 <radialGradient id="${id}i" cx=".42" cy=".36" r=".62"><stop offset="0" stop-color="${mix(goz,'#ffffff',.3)}"/><stop offset=".7" stop-color="${goz}"/><stop offset="1" stop-color="${mix(goz,'#000000',.55)}"/></radialGradient>
 <radialGradient id="${id}V" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030a" stop-opacity=".4"/></radialGradient>
 <radialGradient id="${id}K" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff0d8" stop-opacity=".3"/><stop offset="1" stop-color="#2a0e04" stop-opacity=".18"/></radialGradient>
 <filter id="${id}N" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${r%50}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}B"><feGaussianBlur stdDeviation=".8"/></filter><filter id="${id}b"><feGaussianBlur stdDeviation=".3"/></filter>
 <clipPath id="${id}c"><ellipse cx="60" cy="${hy}" rx="${fr}" ry="${fh}"/></clipPath></defs>`;
 let s=`<rect width="120" height="140" fill="url(#${id}b)"/><circle cx="60" cy="58" r="52" fill="#ffd89a" opacity=".1"/>`;
 /* sahne süsü */
 s+=`<g opacity=".28" stroke="#e8c25a" fill="none"><path d="M10 140V60Q10 14 60 14T110 60V140" stroke-width="1.2"/></g>`;
 /* arka saç */
 let arka='',on='';
 const ucl=r%3;/* kız saç stili: 0 uzun, 1 örgü, 2 topuz */
 if(kiz){
  if(ucl===1)arka=`<path d="M${60-fr-3} ${hy} Q${60-fr-5} ${hy+30} ${60-fr+2} 132 L${60-fr+8} 132 Q${60-fr+5} ${hy+26} ${60-fr+4} ${hy+6}Z" fill="url(#${id}h)"/><path d="M${60+fr+3} ${hy} Q${60+fr+5} ${hy+30} ${60+fr-2} 132 L${60+fr-8} 132 Q${60+fr-5} ${hy+26} ${60+fr-4} ${hy+6}Z" fill="url(#${id}h)"/>`+[0,1,2,3,4,5].map(i=>`<ellipse cx="${60-fr-1+i*.4}" cy="${hy+16+i*6}" rx="3.4" ry="3.1" fill="url(#${id}h)" stroke="${sacK}" stroke-width=".4"/><ellipse cx="${60+fr+1-i*.4}" cy="${hy+16+i*6}" rx="3.4" ry="3.1" fill="url(#${id}h)" stroke="${sacK}" stroke-width=".4"/>`).join('')+`<circle cx="${60-fr+2}" cy="132" r="2.4" fill="${elb}"/><circle cx="${60+fr-2}" cy="132" r="2.4" fill="${elb}"/>`;
  else if(ucl===0)arka=`<path d="M${60-fr-4} ${hy-4} Q${60-fr-8} ${hy+36} ${60-fr+2} 136 H${60+fr-2} Q${60+fr+8} ${hy+36} ${60+fr+4} ${hy-4} Q60 ${hy-fh-8} ${60-fr-4} ${hy-4}Z" fill="url(#${id}h)"/>`;
  else arka=`<circle cx="60" cy="${hy-fh-3}" r="7.5" fill="url(#${id}h)"/><circle cx="60" cy="${hy-fh-3}" r="7.5" fill="none" stroke="${sacK}" stroke-width=".4"/>`;
 }
 /* gövde */
 const GOV=kiz?`<path d="M20 140 Q22 108 46 102 Q60 108 74 102 Q98 108 100 140Z" fill="url(#${id}e)"/><path d="M46 102 Q60 116 74 102" fill="none" stroke="${mix(elb,'#ffd890',.5)}" stroke-width="1.6"/>${[0,1,2,3,4].map(i=>`<circle cx="${48+i*6}" cy="${106+Math.sin(i*.8)*4}" r="1.1" fill="#f2c75c"/>`).join('')}`
  :`<path d="M18 140 Q22 106 46 102 Q60 110 74 102 Q98 106 102 140Z" fill="url(#${id}e)"/><path d="M46 102 L60 118 L74 102" fill="none" stroke="${mix(elb,'#ffd890',.55)}" stroke-width="1.6"/><path d="M60 118 V140" stroke="${mix(elb,'#ffd890',.55)}" stroke-width="1"/>${[0,1,2].map(i=>`<circle cx="60" cy="${123+i*6}" r="1.2" fill="#f2c75c"/>`).join('')}`;
 const boyun=`<path d="M52 ${hy+fh-5} L52 104 Q60 109 68 104 L68 ${hy+fh-5}Z" fill="${tenK}"/>`;
 const kulak=[[60-fr,-1],[60+fr,1]].map(([x,d])=>`<ellipse cx="${x+d*.6}" cy="${hy+3}" rx="3.4" ry="4.4" fill="${ten}" stroke="${tenK}" stroke-width=".5"/><ellipse cx="${x+d*.9}" cy="${hy+3.4}" rx="1.4" ry="2.2" fill="${tenK}" opacity=".5"/>`).join('');
 /* yüz */
 const blush=.34-.1*t;
 let yuz=`<ellipse cx="60" cy="${hy}" rx="${fr}" ry="${fh}" fill="url(#${id}t)"/><g clip-path="url(#${id}c)"><rect width="120" height="140" filter="url(#${id}N)" opacity=".1" style="mix-blend-mode:soft-light"/><rect width="120" height="140" fill="url(#${id}K)" style="mix-blend-mode:soft-light"/><ellipse cx="${60-fr*.6}" cy="${gy+7}" rx="${5.4-t}" ry="${3.6-.4*t}" fill="#e8665a" opacity="${blush}" filter="url(#${id}B)"/><ellipse cx="${60+fr*.6}" cy="${gy+7}" rx="${5.4-t}" ry="${3.6-.4*t}" fill="#e8665a" opacity="${blush}" filter="url(#${id}B)"/><ellipse cx="57" cy="${hy-fh*.62}" rx="10" ry="4" fill="#fff" opacity=".12" filter="url(#${id}B)"/><path d="M${60+fr-4} ${hy-6} Q${60+fr} ${hy+8} ${60+fr-5} ${hy+16}" stroke="#2a0c04" stroke-width="3" fill="none" opacity=".1"/></g>`;
 if(r%4===0&&yas>=4)yuz+=[[-5,5],[-2,6.5],[2,6.3],[5,5.2],[-3.2,3.5],[3.6,3.8]].map(([dx,dy])=>`<circle cx="${60+dx}" cy="${gy+dy}" r=".5" fill="#a0603a" opacity=".5"/>`).join('');
 /* gözler */
 const gozler=[[60-gs/2*1.0-.5,-1],[60+gs/2*1.0+.5,1]].map(([x,d])=>`<ellipse cx="${x}" cy="${gy}" rx="${gr*1.0}" ry="${gr*1.0}" fill="#f3ece0"/><circle cx="${x}" cy="${gy+.2}" r="${gr*.84}" fill="url(#${id}i)"/><circle cx="${x}" cy="${gy+.2}" r="${gr*.44}" fill="#0a0604"/><circle cx="${x-gr*.34}" cy="${gy-gr*.34}" r="${gr*.3}" fill="#fff"/><circle cx="${x+gr*.34}" cy="${gy+gr*.36}" r="${gr*.14}" fill="#fff" opacity=".8"/><path d="M${x-gr*1.08} ${gy-.2} Q${x} ${gy-gr*1.5} ${x+gr*1.08} ${gy-.2}" stroke="#1a0c08" stroke-width="${.55+(kiz?.25:0)}" fill="none" stroke-linecap="round" opacity=".85"/>${kiz?`<path d="M${x+d*gr*1.08} ${gy-.4} q${d*1.8} -.2 ${d*2.4} -1.8" stroke="#1a0c08" stroke-width=".5" fill="none" stroke-linecap="round"/>`:''}`).join('');
 const kasY=gy-gr*1.9;const kas=[[60-gs/2-.5,-1],[60+gs/2+.5,1]].map(([x,d])=>`<path d="M${x-d*gr*1.1} ${kasY+.4} Q${x} ${kasY-1.3} ${x+d*gr*1.1} ${kasY+.5}" stroke="${mix(sac,'#000',.2)}" stroke-width="${1.1}" fill="none" stroke-linecap="round" opacity=".85"/>`).join('');
 const nY=gy+gr+2.6;const burun=`<path d="M59 ${nY-3} Q58 ${nY+.6} 59.5 ${nY+1.4} Q60 ${nY+1.8} 60.6 ${nY+1.4}" stroke="${tenK}" stroke-width=".7" fill="none" opacity=".7" stroke-linecap="round"/><ellipse cx="60.2" cy="${nY-2.2}" rx=".9" ry="1.6" fill="#fff" opacity=".22" filter="url(#${id}b)"/>`;
 const mY=hy+fh*.58;const dis=yas>=5&&yas<=9&&r%3===0;
 const agiz=`<path d="M${60-3.6} ${mY-.2} Q60 ${mY+3.6} ${60+3.6} ${mY-.2} Q60 ${mY+1.2} ${60-3.6} ${mY-.2}Z" fill="#6a1c1c"/>${dis?`<rect x="59" y="${mY+.3}" width="2.4" height="1.2" fill="#f6f0e6"/>`:`<path d="M${60-2.8} ${mY+.2} Q60 ${mY+1.8} ${60+2.8} ${mY+.2}" stroke="#f6f0e6" stroke-width=".8" fill="none"/>`}<path d="M${60-3.7} ${mY-.2} Q60 ${mY+4.4} ${60+3.7} ${mY-.2}" stroke="${kiz?'#c8485e':'#a8504a'}" stroke-width=".9" fill="none" stroke-linecap="round"/><ellipse cx="59" cy="${mY+2.4}" rx="1.4" ry=".4" fill="#fff" opacity=".5" filter="url(#${id}b)"/><path d="M${60-4.8} ${mY-1} q.9 .2 1 1 M${60+4.8} ${mY-1} q-.9 .2 -1 1" stroke="${tenK}" stroke-width=".4" fill="none" opacity=".6"/>`;
 /* saç / başlık */
 let bas='';
 const saclik=`<path d="M${60-fr-1.5} ${hy-3} Q${60-fr-2} ${hy-fh-3} 60 ${hy-fh-4.5} Q${60+fr+2} ${hy-fh-3} ${60+fr+1.5} ${hy-3} Q${60+fr-4} ${hy-fh+6} ${60+fr*.2} ${hy-fh+3} Q${60-fr*.4} ${hy-fh+9} ${60-fr+4} ${hy-fh+9} Q${60-fr+1} ${hy-fh+5} ${60-fr-1.5} ${hy-3}Z" fill="url(#${id}h)"/><path d="M${60-fr+6} ${hy-fh-1} Q60 ${hy-fh-5} ${60+fr-8} ${hy-fh-1}" stroke="${sacA}" stroke-width="1.2" fill="none" opacity=".45"/>`;
 if(kiz){bas=saclik+(ucl===2?'':'')+`<path d="M${60-fr-1} ${hy-fh+4} Q60 ${hy-fh-10} ${60+fr+1} ${hy-fh+4}" stroke="${elb}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${60+fr-5}" cy="${hy-fh+1}" r="2.2" fill="#f2c75c"/><circle cx="${60+fr-5}" cy="${hy-fh+1}" r=".9" fill="${elb}"/>`;}
 else if(ISL&&yas>=3){bas=`<path d="M${60-fr+1} ${hy-fh+6} Q60 ${hy-fh-11} ${60+fr-1} ${hy-fh+6} Q60 ${hy-fh+2} ${60-fr+1} ${hy-fh+6}Z" fill="${mix('#ffffff',elb,.15)}" stroke="#d8cfb8" stroke-width=".5"/><path d="M${60-fr+4} ${hy-fh+1} H${60+fr-4}" stroke="#c9a24a" stroke-width=".9"/>`+[0,1,2,3,4].map(i=>`<path d="M${60-fr+5+i*(2*fr-10)/4} ${hy-fh+.5} v-5" stroke="#d8cfb8" stroke-width=".3"/>`).join('')+`<path d="M${60-fr-1.5} ${hy-3} Q${60-fr-1} ${hy-fh+4} ${60-fr+3} ${hy-fh+9} Q${60-fr+1} ${hy-5} ${60-fr-1.5} ${hy-3}Z" fill="url(#${id}h)"/><path d="M${60+fr+1.5} ${hy-3} Q${60+fr+1} ${hy-fh+4} ${60+fr-3} ${hy-fh+9} Q${60+fr-1} ${hy-5} ${60+fr+1.5} ${hy-3}Z" fill="url(#${id}h)"/>`;}
 else bas=saclik;
 const ek=`<rect width="120" height="140" fill="url(#${id}V)"/><rect width="120" height="140" filter="url(#${id}N)" opacity=".08" style="mix-blend-mode:overlay"/>`;
 return `<svg viewBox="0 0 120 140" class="portre cocukP">${defs}${s}${arka}<g class="nefes">${GOV}${boyun}${kulak}${yuz}${kas}${gozler}${burun}${agiz}${bas}</g>${ek}<rect width="120" height="140" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/></svg>`;}
window.cocukPortre=cocukPortre;
const yasi=c=>Math.max(1,Math.floor((S.gun-c.dogum)/365));
const kisiP=(c,u)=>{const y=yasi(c),kul=c.kul||SEHIR_KULTUR(c.c||S.sehir||'istanbul');return y>=15?portre({tip:c.cins==='k'?'kiz':'delikanli',kul,seed:'c'+c.ad+c.dogum,yas:y,uid:u}):cocukPortre({ad:c.ad,cins:c.cins,yas:y,kul,seed:'c'+c.ad+c.dogum,uid:u});};
const kart=c=>`<div class="cprk"><div class="cprs">${kisiP(c,'k')}</div><b>${esc(c.ad)}</b><small>${yasi(c)} yaşında</small></div>`;
/* ana oyun aile sayfası */
const _ah=aileHTML;aileHTML=function(){let h=_ah.apply(this,arguments);try{const C=S.cocuklar||[];if(C.length)h+=`<div class="cprow">${C.map(kart).join('')}</div>`;}catch(e){}return h;};
/* gizli aile hub'ı: çocuk kartlarının başına portre */
if(window.__as9){const X=window.__as9;const _ai=X.aileHTML;if(_ai)X.aileHTML=function(){let h=_ai.apply(this,arguments);try{(S.cocuklar||[]).forEach(c=>{const esc2=esc(c.ad);h=h.replace(new RegExp('<b>(?:👧|👦) '+esc2.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'</b>'),`<span class="cprm">${kisiP(c,'m')}</span><b>${esc2}</b>`);});}catch(e){}return h;};
 X.cprHTML=function(g){try{return `<span class="cprm">${kisiP(g,'g')}</span>`;}catch(e){return '';}};}
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`.cprow{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.cprk{width:84px;text-align:center}.cprs{width:84px;height:98px;border-radius:10px;overflow:hidden;border:1px solid #c9a24a;box-shadow:0 2px 8px #0008}.cprs svg,.cprm svg{width:100%;height:100%;display:block}.cprk b{display:block;font-size:.8rem;margin-top:3px}.cprk small{display:block;opacity:.7;font-size:.68rem}.cprm{float:left;width:52px;height:61px;margin:0 10px 4px 0;border-radius:8px;overflow:hidden;border:1px solid #c9a24a}`;document.head.appendChild(st);}
})();
