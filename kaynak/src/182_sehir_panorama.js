/* ===== ADIM 182: şehir panoraması resim (elde olan kültürler); etiketler aynı yerde ===== */
(function(){
if(typeof window==='undefined'||window.__sp182||typeof sehirSVG!=='function')return;window.__sp182=1;
const VAR={ven:1,fra:1,leh:1,ita:1,alm:1,mos:1,osm:1,kir:1,saf:1};
const _s=sehirSVG;
sehirSVG=function(c){const h=_s.apply(this,arguments);try{const k=SEHIR_KULTUR(c);if(!VAR[k])return h;
 const a=h.indexOf('<g transform="translate(180 107.5) scale(1.018)'),b=h.indexOf('<g class="bina etiket"');if(a<0||b<0)return h;
 const vk=typeof gunVakti==='function'?gunVakti():'';const gece=vk==='gece';
 const img=`<image href="kart/sehir/${k}.jpg" x="0" y="58" width="360" height="157" preserveAspectRatio="xMidYMid slice" class="sp182"/>${gece?'<rect y="58" width="360" height="157" fill="#0a0820" opacity=".35"/>':''}<rect y="150" width="360" height="65" fill="url(#sp182g)"/><defs><linearGradient id="sp182g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>`;
 return h.slice(0,a)+img+h.slice(b);}catch(e){return h;}};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='.sp182{animation:sp182 30s ease-in-out infinite alternate;transform-origin:50% 60%}@keyframes sp182{from{transform:scale(1)}to{transform:scale(1.04) translateX(-4px)}}';document.head.appendChild(st);}
})();
