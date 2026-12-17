/* ===== ADIM 157b: siyasi harita — her şehir bir parsel, parseller sahibinin renginde; sınırlar belirgin ===== */
let PARSEL157=null;
function parselGeo(){
 if(PARSEL157)return PARSEL157;
 const ks=Object.keys(CITIES),R=k=>22+CITY_EK[k].b*4,W=k=>CITY_EK[k].b*CITY_EK[k].b*14;
 const G={};
 ks.forEach(i=>{const ci=CITIES[i],r=R(i);let poly=[];for(let a=0;a<16;a++){const t=a/16*Math.PI*2;poly.push([[ci.x+Math.cos(t)*r,ci.y+Math.sin(t)*r],-1]);}
  ks.forEach(j=>{if(j===i)return;const cj=CITIES[j];if(Math.hypot(cj.x-ci.x,cj.y-ci.y)>r+R(j))return;
   const dx=cj.x-ci.x,dy=cj.y-ci.y,K=cj.x*cj.x+cj.y*cj.y-ci.x*ci.x-ci.y*ci.y+W(i)-W(j);
   const f=p=>K-2*(p[0]*dx+p[1]*dy);const out=[];
   for(let n=0;n<poly.length;n++){const [a,L]=poly[n],b=poly[(n+1)%poly.length][0],fa=f(a),fb=f(b),ain=fa>=0,bin=fb>=0;
    if(ain){out.push([a,L]);}
    if(ain!==bin){const t=fa/(fa-fb),X=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];out.push([X,ain?j:L]);}}
   poly=out;});
  G[i]=poly;});
 return PARSEL157=G;}
function parselKatman(seaPaths,adaPaths){
 const G=parselGeo(),f=n=>n.toFixed(1),rk=k=>k==='oyuncu'?'#f2c75c':(KUL_RENK[k]||'#ddd');
 let defs=`<defs><mask id="dz_kara" maskUnits="userSpaceOnUse" x="0" y="0" width="${HAR_W}" height="${HAR_H}"><rect width="${HAR_W}" height="${HAR_H}" fill="#fff"/>${seaPaths.map(d=>`<path d="${d}" fill="#000"/>`).join('')}${adaPaths.map(d=>`<path d="${d}" fill="#fff"/>`).join('')}</mask></defs>`;
 let fill='',ic='',sinir='',dis='';
 Object.keys(G).forEach(i=>{const P=G[i];if(P.length<3)return;const sh=sahipOf(i);
  const d='M'+P.map(([p])=>f(p[0])+' '+f(p[1])).join('L')+'Z';
  fill+=`<path d="${d}" fill="${rk(sh)}" fill-opacity=".34"/>`;
  P.forEach(([p,L],n)=>{const q=P[(n+1)%P.length][0],seg=`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`;
   if(L===-1){dis+=`<path d="${seg}" stroke="${rk(sh)}"/>`;return;}
   if(L<i)return;
   if(sahipOf(L)===sh)ic+=`<path d="${seg}"/>`;else sinir+=`<path d="${seg}"/>`;});});
 return defs+`<g mask="url(#dz_kara)">${fill}<g fill="none" stroke="#fff6dc" stroke-opacity=".38" stroke-width=".22" stroke-dasharray=".9 .7">${ic}</g><g fill="none" stroke-width=".5" stroke-opacity=".5" stroke-linecap="round">${dis}</g><g fill="none" stroke="#2a1608" stroke-opacity=".8" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round">${sinir}</g></g>`;}
