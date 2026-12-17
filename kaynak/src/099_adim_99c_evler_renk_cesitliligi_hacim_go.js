/* ================= ADIM 99c: EVLER — renk çeşitliliği, hacim, gölge, baca ================= */
(function(){
if(typeof window!=='undefined'&&window.__ev99)return;if(typeof window!=='undefined')window.__ev99=1;
const PAL={osm:['#efe6d2','#e8d4b0','#d9c3a0','#f0dcc0','#c9b08a','#e6d0b8','#f4ecd8'],saf:['#dcc49c','#d4b58a','#e0cba8','#c8a878'],kir:['#e8dcc0','#d8c8a0','#e0d0b0','#c8b48a'],
 ven:['#e8a878','#e8c090','#d89870','#f0d0a0','#c88a68','#e0b070'],ita:['#e8c48a','#e0a878','#f0d8a8','#d8b080','#eab890'],alm:['#efe3c4','#e8d8b0','#f0e8d0','#e0d0a8','#e8c8a8'],
 fra:['#e6dccb','#d8ccb0','#efe6d6','#ddd0b8'],leh:['#efe3c4','#e8c8a8','#d8c8a8','#e0b890','#e8d0a0'],mos:['#b88a5a','#a87a4a','#c8985a','#946a3e','#a8864e']};
const _e=evCiz;
evCiz=function(x,y,w,h,kul,o){
 const hs=(typeof hsh==='function')?hsh('ev'+Math.round(x)+'_'+Math.round(y)+kul):Math.round(x*7+y*13);
 const o2=Object.assign({},o||{});const pal=PAL[kul]||PAL.osm;if(!o2.renk)o2.renk=pal[hs%pal.length];
 let s=_e.call(this,x,y,w,h,kul,o2);
 try{
  const gece=o2.gece;
  /* hacim: soldan gölge, sağdan ışık */
  s+=`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${(+w).toFixed(1)}" height="${(+h).toFixed(1)}" fill="url(#anH)" opacity=".75" pointer-events="none"/>`;
  /* yere düşen gölge */
  s+=`<ellipse cx="${(x+w/2-3).toFixed(1)}" cy="${(y+h+.6).toFixed(1)}" rx="${(w*.62).toFixed(1)}" ry="1.7" fill="#1c0f06" opacity="${gece?.18:.26}" pointer-events="none"/>`;
  /* baca ve duman */
  if(w>20&&(hs>>>3)%3===0&&kul!=='saf'){const cx=x+w*(.18+((hs>>>5)%3)*.08),cy=y-h*(kul==='alm'||kul==='fra'?.55:.28);
   s+=`<rect x="${(cx-1.3).toFixed(1)}" y="${(cy-5).toFixed(1)}" width="2.6" height="5.4" fill="#8a6a52" stroke="#3a2a18" stroke-width=".3"/><rect x="${(cx-1.6).toFixed(1)}" y="${(cy-5.6).toFixed(1)}" width="3.2" height="1" fill="#6a4a38"/><circle class="duman d${1+(hs>>>7)%2}" cx="${cx.toFixed(1)}" cy="${(cy-7).toFixed(1)}" r="2" fill="#d8d8d8" opacity=".7"/>`;}
  /* saksı / çamaşır ipi */
  if(w>26&&(hs>>>9)%4===0)s+=`<path d="M${(x+3).toFixed(1)} ${(y+h*.5).toFixed(1)} Q${(x+w*.3).toFixed(1)} ${(y+h*.58).toFixed(1)} ${(x+w*.6).toFixed(1)} ${(y+h*.5).toFixed(1)}" stroke="#4a3a2a" stroke-width=".3" fill="none"/>${[.12,.28,.44].map((q,i)=>`<rect x="${(x+3+w*q).toFixed(1)}" y="${(y+h*.53).toFixed(1)}" width="2.2" height="3" fill="${['#b3261e','#efe6d2','#2a5aa8'][i]}"/>`).join('')}`;
 }catch(e){}
 return s;};
})();
