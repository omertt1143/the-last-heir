/* ================= ADIM 103: PORTRE GERÇEKÇİLİK GEÇİŞİ ================= */
(function(){
if(typeof window==='undefined'||window.__por103)return;window.__por103=1;
const _p=portre;
portre=function(o){o=o||{};try{if(o.yuzTip==null&&!o.yuzSabit){const q=tohum('y'+(o.seed||o.tip)+(o.kul||''));o=Object.assign({},o,{yuzTip:['dar','orta','genis','orta','dar'][q%5]});arguments[0]=o;}}catch(e){}let h=_p.apply(this,arguments);try{
 const m=h.match(/<clipPath id="(\w+?)c">/);if(!m||h.indexOf('</svg>')<0||h.indexOf('class="portre')<0)return h;const id=m[1]+'q';
 const kadin=o.tip==='kiz'||o.tip==='dul',EY=64+(kadin?1:0),MY=EY+20.5+(kadin?-.5:0);
 const face=m[1]+'c';const sd=(h.length*7)%97;
 const f=`<defs>
 <filter id="${id}N" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${sd}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}P" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="3" seed="${sd+3}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="${id}B" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation=".9"/></filter>
 <filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation=".35"/></filter>
 <filter id="${id}W" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>
 <radialGradient id="${id}K" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff0d8" stop-opacity=".34"/><stop offset=".5" stop-color="#ffe0b8" stop-opacity=".08"/><stop offset="1" stop-color="#2a0e04" stop-opacity=".22"/></radialGradient>
 <radialGradient id="${id}V" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030a" stop-opacity=".4"/></radialGradient>
 <linearGradient id="${id}R" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".0"/><stop offset=".82" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".28"/></linearGradient>
 <linearGradient id="${id}L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LIP[0]}"/><stop offset="1" stop-color="${LIP[1]}"/></linearGradient>
 </defs>`;
 const LIPS=[['#e0405e','#a02440'],['#d86a6a','#a04050'],['#b83a4a','#7a1c30'],['#d89080','#a86058'],['#c04a78','#862a58']];const LIP=LIPS[tohum('l'+(o.seed||o.tip))%5];
 let g='';
 /* ten dokusu ve ışık */
 g+=`<linearGradient id="${id}G" x1="0" y1="0" x2="0" y2="1"><stop offset="${((EY-13)/140).toFixed(3)}" stop-color="#000"/><stop offset="${((EY-3)/140).toFixed(3)}" stop-color="#fff"/></linearGradient><mask id="${id}A"><rect width="120" height="140" fill="url(#${id}G)"/></mask><g clip-path="url(#${face})"><g mask="url(#${id}A)"><rect width="120" height="140" filter="url(#${id}N)" opacity=".11" style="mix-blend-mode:soft-light"/><rect width="120" height="140" filter="url(#${id}P)" opacity=".08" style="mix-blend-mode:overlay"/><rect width="120" height="140" fill="url(#${id}K)" style="mix-blend-mode:soft-light"/>`;
 if(kadin){
  /* elmacık, burun, alın, çene ışığı ve kontur */
  g+=`<ellipse cx="45" cy="${EY+8}" rx="5.4" ry="2.6" fill="#fff" opacity=".13" filter="url(#${id}B)" transform="rotate(-18 45 ${EY+8})"/><ellipse cx="75" cy="${EY+8}" rx="5.4" ry="2.6" fill="#fff" opacity=".08" filter="url(#${id}B)" transform="rotate(18 75 ${EY+8})"/>
  <path d="M60.6 ${EY-1} Q61.2 ${EY+5} 60.6 ${EY+10}" stroke="#fff" stroke-width="1.4" fill="none" opacity=".2" filter="url(#${id}b)"/>
  <ellipse cx="59" cy="${EY-17}" rx="9" ry="3.6" fill="#fff" opacity=".12" filter="url(#${id}B)"/><ellipse cx="60" cy="${MY+9}" rx="4.4" ry="1.8" fill="#fff" opacity=".1" filter="url(#${id}B)"/>
  <ellipse cx="42.5" cy="${EY+16}" rx="3" ry="7" fill="#5a2a18" opacity=".14" filter="url(#${id}B)"/><ellipse cx="77.5" cy="${EY+16}" rx="3" ry="7" fill="#5a2a18" opacity=".2" filter="url(#${id}B)"/>
  <ellipse cx="50.3" cy="${EY+3.4}" rx="5" ry="1.2" fill="#6a3a30" opacity=".1" filter="url(#${id}B)"/><ellipse cx="69.7" cy="${EY+3.4}" rx="5" ry="1.2" fill="#6a3a30" opacity=".1" filter="url(#${id}B)"/>
  <ellipse cx="50.3" cy="${EY-3.6}" rx="5.8" ry="2.3" fill="#8a4a5a" opacity=".3" filter="url(#${id}B)"/><ellipse cx="69.7" cy="${EY-3.6}" rx="5.8" ry="2.3" fill="#8a4a5a" opacity=".3" filter="url(#${id}B)"/>
  <ellipse cx="47.5" cy="${EY-4.4}" rx="2.6" ry="1" fill="#e8c8a0" opacity=".22" filter="url(#${id}b)"/><ellipse cx="72.5" cy="${EY-4.4}" rx="2.6" ry="1" fill="#e8c8a0" opacity=".22" filter="url(#${id}b)"/>
  <ellipse cx="60" cy="${MY+.9}" rx="6" ry="2.1" fill="url(#${id}L)" opacity=".34" style="mix-blend-mode:multiply" filter="url(#${id}b)"/>`;
 }else{
  g+=`<ellipse cx="59" cy="${EY-17}" rx="9" ry="3.4" fill="#fff" opacity=".09" filter="url(#${id}B)"/><path d="M60.6 ${EY-1} Q61.2 ${EY+5} 60.6 ${EY+10}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".12" filter="url(#${id}b)"/>`;
 }
 g+='</g></g>';
 /* göz: ışık yansıması, kirpik, far (kadın) */
 [[50.3,-1],[69.7,1]].forEach(([x,d])=>{
  g+=`<circle cx="${x-1.5}" cy="${EY-1.1}" r=".95" fill="#fff" opacity=".92"/><circle cx="${x+1.6}" cy="${EY+.9}" r=".45" fill="#fff" opacity=".7"/>`;
  if(kadin){const ox=x+d*5.8;
   g+=`<path d="M${x-d*5.4} ${EY-.1} Q${x} ${EY-5.8} ${ox} ${EY-.6}" stroke="#140806" stroke-width=".95" fill="none" opacity=".72" stroke-linecap="round"/><path d="M${ox} ${EY-.6} q${d*2.4} -.2 ${d*3.4} -2.4" stroke="#140806" stroke-width=".65" fill="none" opacity=".8" stroke-linecap="round"/>`+
   [2,3,4].map(i=>{const t=i/4,lx=x+d*(-3.2+t*8.6),ly=EY-3.6-Math.sin(t*3.1)*1.6+(t>.7?1.4:0);return `<path d="M${lx} ${ly} l${d*(.3+t*.8)} ${-.8-t*.3}" stroke="#140806" stroke-width=".35" opacity=".55" stroke-linecap="round"/>`;}).join('');}
 });
 /* kişisel detaylar: ben, çil */
 const q2=tohum('d'+(o.seed||o.tip));
 if(q2%4===0)g+=`<circle cx="${q2%8===0?47:73}" cy="${MY-5}" r=".7" fill="#3a1a10" opacity=".75"/>`;
 if(q2%5===1)g+=[[-6,-3],[-3,-5],[3,-5],[6,-3],[-4.5,-1.2],[4.5,-1.2],[0,-4]].map(([dx,dy])=>`<circle cx="${60+dx*1.1}" cy="${EY+8+dy+3}" r=".55" fill="#a0603a" opacity=".5"/>`).join('');
 /* dudak parlaklığı (kadın) */
 if(kadin)g+=`<ellipse cx="58.4" cy="${MY+1.55}" rx="2.4" ry=".55" fill="#fff" opacity=".6" filter="url(#${id}b)"/><ellipse cx="63" cy="${MY+1.7}" rx="1.1" ry=".35" fill="#fff" opacity=".4" filter="url(#${id}b)"/><path d="M56.4 ${MY-1.4} Q58.4 ${MY-2.8} 60 ${MY-1.3} Q61.6 ${MY-2.8} 63.6 ${MY-1.4}" stroke="#fff" stroke-width=".35" fill="none" opacity=".3"/>`;
 /* saç parlaması */
 if(kadin&&o.tip!=='dul')g+=`<g filter="url(#${id}W)" opacity=".38"><path d="M38 52 Q33 78 37 108" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M82 54 Q87 78 83 108" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/></g>`;
 /* tüm kare: ışık kenarı, vinyet, tane */
 g+=`<rect width="120" height="140" fill="url(#${id}R)" style="mix-blend-mode:soft-light"/><rect width="120" height="140" fill="url(#${id}V)"/><rect width="120" height="140" filter="url(#${id}N)" opacity=".1" style="mix-blend-mode:overlay"/>`;
 const i=h.lastIndexOf('</svg>');h=h.slice(0,i)+f+`<g pointer-events="none">${g}</g>`+h.slice(i);
}catch(e){}return h;};
})();
