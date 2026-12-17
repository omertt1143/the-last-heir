/* ================= ADIM 105: KÜLTÜRE ÖZGÜ SARAY BİNALARI ================= */
(function(){
if(typeof window==='undefined'||window.__saray105)return;window.__saray105=1;
const x=272,by=140;
window.__saray105=function(c,o){o=o||{};const k=SEHIR_KULTUR(c),g=!!o.gece,rk=sahipRenk(c);let s='';
 const WN=g?'#ffcf6a':'#241a14';
 const win=(wx,wy,w,h,col)=>`<path d="M${wx} ${wy+h} V${wy+w/2} a${w/2} ${w/2} 0 0 1 ${w} 0 V${wy+h}Z" fill="${col||WN}" stroke="#4a3a24" stroke-width=".35"/>`;
 const rwin=(wx,wy,w,h,col)=>`<rect x="${wx}" y="${wy}" width="${w}" height="${h}" fill="${col||WN}" stroke="#4a3a24" stroke-width=".35"/>`;
 const shade=(sx,sy,w,h,op)=>`<rect x="${sx}" y="${sy}" width="${w}" height="${h}" fill="#1a0a04" opacity="${op||.16}"/>`;
 const flag=(fx,fy,col)=>`<path d="M${fx} ${fy} v-12" stroke="#3a2414" stroke-width=".7"/><path class="bayrak" d="M${fx} ${fy-12} l9 2.6 l-9 2.8Z" fill="${col||rk}"/>`;
 const cres=(cx,cy)=>`<path d="M${cx} ${cy} v-5" stroke="#c9a24a" stroke-width=".6"/><path d="M${cx} ${cy-5} a2.2 2.2 0 1 0 1.6 3.6 a1.7 1.7 0 1 1 -1.6 -3.6Z" fill="#e8c25a"/>`;
 const gr=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const shadow=`<ellipse cx="${x+36}" cy="${by+.5}" rx="46" ry="3.2" fill="#000" opacity=".28"/>`;
 if(k==='osm'){
  s=`<defs>${gr('sy1','#f4ead2','#cbbc98')}${gr('sy2','#9aa8b8','#5a6878')}</defs>${shadow}
  <path d="M${x+8} ${by-34} a8 8 0 0 1 16 0Z" fill="url(#sy2)"/>${cres(x+16,by-42)}<path d="M${x+48} ${by-34} a8 8 0 0 1 16 0Z" fill="url(#sy2)"/>${cres(x+56,by-42)}
  <rect x="${x+60}" y="${by-62}" width="9" height="30" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+58.5} ${by-62} L${x+64.5} ${by-76} L${x+70.5} ${by-62}Z" fill="url(#sy2)"/>${cres(x+64.5,by-76)}${rwin(x+62.5,by-56,4,6)}
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/>${Array.from({length:12},(_,i)=>`<rect x="${x+i*6+1}" y="${by-33}" width="3.6" height="3" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".3"/>`).join('')}
  ${[x+4,x+11,x+53,x+60].map(wx=>win(wx,by-24,4.4,9)).join('')}
  <rect x="${x+16}" y="${by-52}" width="12" height="52" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+14.5} ${by-52} L${x+22} ${by-66} L${x+29.5} ${by-52}Z" fill="url(#sy2)"/>${cres(x+22,by-66)}
  <rect x="${x+44}" y="${by-52}" width="12" height="52" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+42.5} ${by-52} L${x+50} ${by-66} L${x+57.5} ${by-52}Z" fill="url(#sy2)"/>${cres(x+50,by-66)}
  <rect x="${x+28}" y="${by-38}" width="16" height="38" fill="#e4d6b8" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+30} ${by} V${by-14} Q${x+36} ${by-26} ${x+42} ${by-14} V${by}Z" fill="#1c1008" stroke="#e8c25a" stroke-width=".7"/><path d="M${x+28} ${by-38} H${x+44}" stroke="#c9a24a" stroke-width="1.4"/><rect x="${x+31}" y="${by-35}" width="10" height="4" fill="#2a3a5a" stroke="#c9a24a" stroke-width=".4"/>
  ${win(x+19.5,by-44,5,9)}${win(x+47.5,by-44,5,9)}${shade(x+60,by-30,12,30,.12)}${flag(x+36,by-38)}`;
 }else if(k==='saf'){
  s=`<defs>${gr('sy1','#eadcb8','#c4b08a')}${gr('sy3','#2aa0c0','#0e5a78')}</defs>${shadow}
  <path d="M${x+24} ${by-52} a12 12 0 0 1 24 0Z" fill="url(#sy3)" stroke="#e8c25a" stroke-width=".5"/><rect x="${x+34}" y="${by-66}" width="4" height="3" fill="#e8c25a"/>${cres(x+36,by-66)}
  <rect x="${x}" y="${by-24}" width="72" height="24" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/>${[6,16,26,46,56,64].map(d=>win(x+d,by-18,4.6,10)).join('')}
  <rect x="${x+8}" y="${by-52}" width="56" height="28" fill="#e8d8b0" stroke="#5a4a32" stroke-width=".4"/><rect x="${x+8}" y="${by-54}" width="56" height="3" fill="#5a3a1a"/><rect x="${x+6}" y="${by-56}" width="60" height="3" fill="#7a4a24"/>
  ${Array.from({length:8},(_,i)=>`<rect x="${x+10+i*7.1}" y="${by-50}" width="2" height="26" fill="#5a3a1a"/>`).join('')}
  <path d="M${x+32} ${by-24} V${by-38} Q${x+36} ${by-47} ${x+40} ${by-38} V${by-24}Z" fill="#1f6a8a" stroke="#e8c25a" stroke-width=".5"/>${Array.from({length:8},(_,i)=>`<path d="M${x+10+i*7.1} ${by-24} v-2" stroke="#2fa0c0" stroke-width=".4"/>`).join('')}
  <path d="M${x+8} ${by-28} H${x+64}" stroke="#2fa0c0" stroke-width="2.4"/><path d="M${x+8} ${by-30} H${x+64}" stroke="#e8c25a" stroke-width=".5"/>${flag(x+8,by-56)}${flag(x+64,by-56)}`;
 }else if(k==='kir'){
  s=`<defs>${gr('sy1','#f6f0e2','#d4c8aa')}${gr('sy4','#c0502a','#7a2a14')}</defs>${shadow}
  <rect x="${x+56}" y="${by-70}" width="5" height="70" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+55} ${by-70} L${x+58.5} ${by-82} L${x+62} ${by-70}Z" fill="#7a8aa0"/>${cres(x+58.5,by-82)}<rect x="${x+54.5}" y="${by-56}" width="8" height="2" fill="#c9a24a"/>
  <rect x="${x}" y="${by-26}" width="52" height="26" fill="url(#sy1)" stroke="#5a4a32" stroke-width=".5"/><path d="M${x-5} ${by-26} Q${x+26} ${by-46} ${x+57} ${by-26} Q${x+26} ${by-36} ${x-5} ${by-26}Z" fill="url(#sy4)" stroke="#4a1a0a" stroke-width=".4"/>
  <rect x="${x+54}" y="${by-18}" width="14" height="18" fill="#f0e6cc" stroke="#5a4a32" stroke-width=".5"/><path d="M${x+52} ${by-18} L${x+61} ${by-30} L${x+70} ${by-18}Z" fill="url(#sy4)" stroke="#4a1a0a" stroke-width=".4"/>
  ${[6,16,26,36].map(d=>rwin(x+d,by-20,5,9,WN)+`<rect x="${x+d-1.6}" y="${by-20}" width="1.6" height="9" fill="#2f6a4a"/><rect x="${x+d+5}" y="${by-20}" width="1.6" height="9" fill="#2f6a4a"/>`).join('')}
  <rect x="${x+2}" y="${by-8}" width="48" height="2.4" fill="#7a4a24"/>${Array.from({length:12},(_,i)=>`<rect x="${x+3+i*4}" y="${by-6}" width=".8" height="6" fill="#7a4a24"/>`).join('')}${flag(x+26,by-40)}`;
 }else if(k==='mos'){
  s=`<defs>${gr('sy1','#c0422e','#7a2012')}${gr('sy5','#2f8a5a','#14502c')}${gr('sy6','#f4d27a','#b8862a')}</defs>${shadow}
  <rect x="${x+6}" y="${by-44}" width="14" height="14" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+4} ${by-44} L${x+13} ${by-54} L${x+22} ${by-44}Z" fill="#f4eede" stroke="#5a4a32" stroke-width=".3"/><path d="M${x+7} ${by-54} Q${x+13} ${by-72} ${x+19} ${by-54}Z" fill="url(#sy6)"/><path d="M${x+13} ${by-70} v-6 M${x+11.4} ${by-73} h3.2" stroke="#e8c25a" stroke-width=".7"/>
  <rect x="${x+50}" y="${by-40}" width="12" height="12" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+48} ${by-40} L${x+56} ${by-48} L${x+64} ${by-40}Z" fill="#f4eede" stroke="#5a4a32" stroke-width=".3"/><path d="M${x+51} ${by-48} Q${x+56} ${by-62} ${x+61} ${by-48}Z" fill="url(#sy6)"/><path d="M${x+56} ${by-60} v-5 M${x+54.6} ${by-63} h2.8" stroke="#e8c25a" stroke-width=".7"/>
  <rect x="${x}" y="${by-22}" width="72" height="22" fill="url(#sy1)" stroke="#4a1208" stroke-width=".5"/>${Array.from({length:12},(_,i)=>`<path d="M${x+i*6} ${by-22} v-3 l1.2 -1.6 l1.8 1.6 l1.8 -1.6 l1.2 1.6 v3Z" fill="url(#sy1)" stroke="#4a1208" stroke-width=".3"/>`).join('')}${Array.from({length:6},(_,i)=>`<path d="M${x+2+i*12} ${by} v-9 M${x+8+i*12} ${by-22} v22" stroke="#4a1208" stroke-width=".3" opacity=".5"/>`).join('')}
  <rect x="${x+26}" y="${by-52}" width="20" height="52" fill="url(#sy1)" stroke="#4a1208" stroke-width=".5"/><rect x="${x+24}" y="${by-54}" width="24" height="3" fill="#f4eede"/><rect x="${x+29}" y="${by-66}" width="14" height="13" fill="url(#sy1)" stroke="#4a1208" stroke-width=".4"/><rect x="${x+27.5}" y="${by-68}" width="17" height="2.4" fill="#f4eede"/><path d="M${x+28} ${by-68} L${x+36} ${by-90} L${x+44} ${by-68}Z" fill="url(#sy5)" stroke="#0e3a1a" stroke-width=".4"/><path d="M${x+36} ${by-90} v-6" stroke="#e8c25a" stroke-width=".7"/><path d="M${x+36} ${by-97} l1.2 3.2 l3.2 .2 l-2.5 2 l.9 3.2 l-2.8 -1.8 l-2.8 1.8 l.9 -3.2 l-2.5 -2 l3.2 -.2Z" fill="#f2c75c"/>
  <circle cx="${x+36}" cy="${by-60}" r="4.2" fill="#f4eede" stroke="#5a4a32" stroke-width=".4"/><path d="M${x+36} ${by-63} v3 l2 1.2" stroke="#2a1a0a" stroke-width=".5" fill="none"/>${win(x+32.4,by-46,3.2,7,'#f4d27a')}${win(x+36.6,by-46,3.2,7,'#f4d27a')}<path d="M${x+32} ${by} V${by-12} Q${x+36} ${by-18} ${x+40} ${by-12} V${by}Z" fill="#1c1008" stroke="#f4eede" stroke-width=".7"/>${shade(x+60,by-22,12,22,.12)}`;
 }else if(k==='ven'){
  s=`<defs>${gr('sy1','#fbf2e6','#e4d4be')}</defs>${shadow}
  <rect x="${x}" y="${by-50}" width="72" height="26" fill="#f4e6d6" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:12},(_,i)=>Array.from({length:3},(_,j)=>`<path d="M${x+3+i*6} ${by-50+j*8.7+4.3} l3 -4.3 l3 4.3 l-3 4.3Z" fill="#e8a898" opacity=".9"/>`).join('')).join('')}
  <path d="M${x} ${by-50} H${x+72}" stroke="#fff" stroke-width="2.6"/>${Array.from({length:13},(_,i)=>`<path d="M${x+i*6} ${by-50} v-3 l1 -2.6 l1 2.6 v3Z" fill="#fff" stroke="#8a6a50" stroke-width=".25"/>`).join('')}
  <rect x="${x}" y="${by-26}" width="72" height="12" fill="url(#sy1)" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:12},(_,i)=>`<path d="M${x+i*6} ${by-14} V${by-20} Q${x+i*6+3} ${by-27} ${x+i*6+6} ${by-20} V${by-14}Z" fill="#c8b8a0" stroke="#8a6a50" stroke-width=".3"/><circle cx="${x+i*6+3}" cy="${by-23}" r="1.2" fill="none" stroke="#8a6a50" stroke-width=".3"/>`).join('')}
  <rect x="${x}" y="${by-14}" width="72" height="14" fill="url(#sy1)" stroke="#8a6a50" stroke-width=".4"/>${Array.from({length:10},(_,i)=>`<path d="M${x+i*7.2} ${by} V${by-7} Q${x+i*7.2+3.6} ${by-13} ${x+i*7.2+7.2} ${by-7} V${by}Z" fill="${g?'#6a4a30':'#9a8068'}" stroke="#8a6a50" stroke-width=".3"/>`).join('')}
  ${[x+14,x+36,x+58].map(wx=>win(wx-2,by-46,4,12,WN)).join('')}${win(x+34,by-45,4,10,'#f2c75c')}<path d="M${x+30} ${by-30} H${x+42}" stroke="#8a6a50" stroke-width=".8"/>
  <rect x="${x+12}" y="${by-66}" width="12" height="16" fill="#e8c8b0" stroke="#8a6a50" stroke-width=".3"/><path d="M${x+12} ${by-66} Q${x+18} ${by-80} ${x+24} ${by-66}Z" fill="#6a9a8a" stroke="#3a5a4a" stroke-width=".3"/>${flag(x+18,by-78)}`;
 }else if(k==='ita'){
  s=`<defs>${gr('sy1','#e2c08a','#b88e56')}${gr('sy7','#c8683a','#8a3a1c')}</defs>${shadow}
  <rect x="${x+26}" y="${by-66}" width="20" height="22" fill="url(#sy1)" stroke="#5a4028" stroke-width=".4"/>${[0,1,2].map(i=>`<path d="M${x+28+i*6} ${by-46} V${by-54} Q${x+30.5+i*6} ${by-60} ${x+33+i*6} ${by-54} V${by-46}Z" fill="#241a14" stroke="#5a4028" stroke-width=".3"/>`).join('')}<path d="M${x+24} ${by-66} H${x+48} L${x+44} ${by-72} H${x+28}Z" fill="url(#sy7)" stroke="#5a2a14" stroke-width=".4"/>${flag(x+36,by-72)}
  <rect x="${x}" y="${by-44}" width="72" height="44" fill="url(#sy1)" stroke="#5a4028" stroke-width=".5"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${x} ${by-14-i*0} " />`).join('')}${[-30,-14].map(yy=>`<path d="M${x} ${by+yy} H${x+72}" stroke="#8a6a3a" stroke-width=".4"/>`).join('')}
  <path d="M${x-2} ${by-44} H${x+74} V${by-48} H${x-2}Z" fill="url(#sy7)" stroke="#5a2a14" stroke-width=".4"/>${Array.from({length:9},(_,i)=>`<rect x="${x+i*8}" y="${by-44}" width="3" height="2" fill="#8a6a3a"/>`).join('')}
  ${[6,18,46,58].map(wx=>[ -38,-24].map(wy=>`<rect x="${x+wx}" y="${by+wy}" width="6" height="9" fill="${WN}" stroke="#5a4028" stroke-width=".4"/><path d="M${x+wx-1} ${by+wy} h8 l-4 -3Z" fill="#d8c090" stroke="#5a4028" stroke-width=".3"/>`).join('')).join('')}
  <path d="M${x+30} ${by} V${by-12} Q${x+36} ${by-20} ${x+42} ${by-12} V${by}Z" fill="#1c1008" stroke="#d8c090" stroke-width=".8"/><rect x="${x+29}" y="${by-26}" width="14" height="2" fill="#5a4028"/>${win(x+33,by-24,6,10,'#f2c75c')}
  <path d="M${x+4} ${by} v-8 M${x+68} ${by} v-8" stroke="#8a6a3a" stroke-width=".6"/>`;
 }else if(k==='alm'){
  s=`<defs>${gr('sy1','#b0a898','#7a7266')}${gr('sy8','#4a5a7a','#242e44')}</defs>${shadow}
  <rect x="${x+22}" y="${by-46}" width="28" height="46" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x+20} ${by-46} L${x+36} ${by-78} L${x+52} ${by-46}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/>${[0,1,2,3,4].map(i=>`<path d="M${x+22+i*0} ${by-46}" />`).join('')}<path d="M${x+28} ${by-58} h5 v4 h-5Z M${x+39} ${by-58} h5 v4 h-5Z" fill="${g?'#ffcf6a':'#241a14'}"/><path d="M${x+25} ${by-60} Q${x+36} ${by-66} ${x+47} ${by-60}" stroke="#161c2c" stroke-width=".4" fill="none" opacity=".5"/>${flag(x+36,by-78)}
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x-2} ${by-30} L${x+36} ${by-44} L${x+74} ${by-30}Z" fill="url(#sy8)" opacity=".0"/>
  <rect x="${x-6}" y="${by-52}" width="16" height="52" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x-8} ${by-52} L${x+2} ${by-76} L${x+12} ${by-52}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/><path d="M${x+2} ${by-76} v-6" stroke="#3a2414" stroke-width=".6"/>
  <rect x="${x+62}" y="${by-52}" width="16" height="52" fill="url(#sy1)" stroke="#3a3228" stroke-width=".5"/><path d="M${x+60} ${by-52} L${x+70} ${by-76} L${x+80} ${by-52}Z" fill="url(#sy8)" stroke="#161c2c" stroke-width=".5"/><path d="M${x+70} ${by-76} v-6" stroke="#3a2414" stroke-width=".6"/>
  ${[x-1,x+65].map(wx=>`<rect x="${wx+1}" y="${by-44}" width="4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/><rect x="${wx+1}" y="${by-26}" width="4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/>`).join('')}${[14,26,40,52].map(wx=>`<rect x="${x+wx}" y="${by-24}" width="4.4" height="8" fill="${WN}" stroke="#3a3228" stroke-width=".3"/>`).join('')}
  <path d="M${x+30} ${by} V${by-12} Q${x+36} ${by-20} ${x+42} ${by-12} V${by}Z" fill="#1c1008" stroke="#d8d0be" stroke-width=".8"/>${shade(x+62,by-52,16,52,.14)}`;
 }else if(k==='fra'){
  s=`<defs>${gr('sy1','#f4ecd8','#d0c4a4')}${gr('sy8','#4a6296','#26365a')}</defs>${shadow}
  <rect x="${x+24}" y="${by-46}" width="24" height="46" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".5"/><path d="M${x+21} ${by-46} L${x+36} ${by-76} L${x+51} ${by-46}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".5"/><path d="M${x+36} ${by-76} v-6 M${x+34} ${by-80} h4" stroke="#e8c25a" stroke-width=".8"/><path d="M${x+30} ${by-60} l3 -4 l3 4 M${x+36} ${by-60} l3 -4 l3 4" stroke="#e8c25a" stroke-width=".4" fill="none"/>
  <rect x="${x}" y="${by-30}" width="72" height="30" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".5"/><path d="M${x-3} ${by-30} L${x+8} ${by-46} H${x+64} L${x+75} ${by-30}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".4"/>
  ${[10,22,50,62].map(wx=>`<path d="M${wx+x-3} ${by-38} l3 -6 l3 6Z" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".3"/><rect x="${wx+x-2}" y="${by-38}" width="4" height="6" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}
  ${[0,1].map(i=>{const tx=i?x+64:x+8;return `<rect x="${tx-5}" y="${by-42}" width="10" height="42" fill="url(#sy1)" stroke="#6a5a42" stroke-width=".4"/><path d="M${tx-6.5} ${by-42} L${tx} ${by-62} L${tx+6.5} ${by-42}Z" fill="url(#sy8)" stroke="#161e36" stroke-width=".4"/><path d="M${tx} ${by-62} v-5" stroke="#e8c25a" stroke-width=".6"/>`;}).join('')}
  ${[x+3,x+14,x+53,x+60].map(wx=>`<rect x="${wx}" y="${by-24}" width="4" height="8" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}${[x+30,x+38].map(wx=>`<rect x="${wx}" y="${by-34}" width="4" height="10" fill="${WN}" stroke="#6a5a42" stroke-width=".3"/>`).join('')}
  <path d="M${x+31} ${by} V${by-10} Q${x+36} ${by-17} ${x+41} ${by-10} V${by}Z" fill="#1c1008" stroke="#c9a24a" stroke-width=".8"/><path d="M${x+14} ${by-52} v-8 M${x+58} ${by-52} v-8" stroke="#6a5a42" stroke-width="1.6"/>${flag(x+36,by-80,'#2a4a9a')}`;
 }else{/* leh */
  s=`<defs>${gr('sy1','#c0583a','#823420')}${gr('sy5','#3a9a7a','#1c5a46')}</defs>${shadow}
  <rect x="${x+50}" y="${by-60}" width="14" height="60" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".5"/>${Array.from({length:4},(_,i)=>`<rect x="${x+50+i*3.6}" y="${by-63}" width="2.4" height="3" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}<path d="M${x+52} ${by-63} L${x+57} ${by-82} L${x+62} ${by-63}Z" fill="url(#sy5)" stroke="#0e3a2a" stroke-width=".4"/><path d="M${x+57} ${by-82} v-5" stroke="#e8c25a" stroke-width=".7"/>${win(x+54,by-50,4,12)}${win(x+54,by-30,4,12)}
  <rect x="${x}" y="${by-34}" width="50" height="34" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".5"/>${[0,1,2,3,4,5].map(i=>`<path d="M${x+i*8} ${by-34} h8 v-${4+(i%2)*5} h-8Z" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".4"/>`).join('')}
  ${[0,1,2,3,4].map(i=>`<path d="M${x+3+i*9} ${by-2} V${by-14} Q${x+7.5+i*9} ${by-22} ${x+12+i*9} ${by-14} V${by-2}Z" fill="#f2e6cc" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}${[0,1,2,3,4].map(i=>`<rect x="${x+5+i*9}" y="${by-30}" width="5" height="9" fill="${WN}" stroke="#4a1a0e" stroke-width=".3"/>`).join('')}
  <rect x="${x+64}" y="${by-26}" width="10" height="26" fill="url(#sy1)" stroke="#4a1a0e" stroke-width=".4"/><path d="M${x+62} ${by-26} L${x+69} ${by-40} L${x+76} ${by-26}Z" fill="url(#sy5)" stroke="#0e3a2a" stroke-width=".4"/>${shade(x+64,by-26,10,26,.14)}${flag(x+25,by-38)}`;
 }
 return s;};
})();
