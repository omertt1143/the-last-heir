/* ================= ADIM 230: SAVAŞ ALANI GÖRSELLERİ (kullanıcının 20 kuş bakışı arazi resmi) =================
   kart/savas/alanlar.webp tek atlas (4×5, her kare 480×320):
    0 karlı geçit · 1 çöl · 2 kıyı · 3 kayalık tepe · 4 nehir geçidi · 5 bataklık · 6 karlı orman · 7 karlı ova
    8-10 geçit/boğaz · 11-13 orman kenarı · 14-16 tepe · 17-19 ekin tarlalı ova
   Seçim: arazi (ova/tepe/orman/geçit) + mevsim (kışın karlı) + yer (çöl şehirleri, liman kıyısı, nehir/bataklık).
   Hem konuşlandırma ekranında (zemin) hem savaş ekranında (arka plan) kullanılır. Kuşatma savaşları kendi görselinde kalır. */
(function(){
if(typeof window==='undefined'||window.__sa230)return;window.__sa230=1;
const W=480,H=320,AT='kart/savas/alanlar.webp';
const VAR={ova:[17,18,19],tepe:[3,14,15,16],orman:[11,12,13],gecit:[8,9,10]};
const KIS={ova:[7],tepe:[7],orman:[6],gecit:[0]};
function col(c){try{const C=CITIES[c];return C&&C.lat<34.2&&C.lon>29;}catch(e){return false;}}
function sec(sv){if(sv.al230!=null)return sv.al230;const A=sv.arazi||'ova',R=Math.random;let k;
 const kis=(()=>{try{return mevsim()==='kis';}catch(e){return false;}})();const yer=S.sehir;
 if(sv.bg179==='nehir')k=4;else if(sv.bg179==='bataklik')k=5;
 else if(kis&&!col(yer))k=KIS[A]?KIS[A][0]:7;
 else if(col(yer)&&(A==='ova'||A==='tepe'))k=1;
 else if(A==='ova'&&(()=>{try{return LIMANLI(yer);}catch(e){return false;}})()&&R()<.4)k=2;
 else{const L=VAR[A]||VAR.ova;k=L[Math.floor(R()*L.length)];}
 sv.al230=k;return k;}
function kesit(k,x,y,w,h,ek){const cx=(k%4)*W,cy=Math.floor(k/4)*H;return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${cx} ${cy} ${W} ${H}" preserveAspectRatio="xMidYMid slice"${ek||''}><image href="${AT}" width="${W*4}" height="${H*5}"/></svg>`;}
window.__sa230f={sec,kesit};
function isle(h){try{const sv=S&&S.savas;if(!sv||sv.kusatma||sv.kus||/^kusatma/.test(sv.bg179||'')||sv.svn219)return h;const k=sec(sv);
 /* savaş ekranı arka planı */
 h=h.replace(/<image href="kart\/savas\/arazi_[a-z0-9]+\.jpg" x="0" y="-15" width="320" height="180" preserveAspectRatio="xMidYMid slice"\/>/,kesit(k,0,-15,320,180));
 /* konuşlandırma zemini */
 if(h.indexOf('class="kn2s"')>=0){h=h.replace(/(<svg class="kn2s" viewBox="0 0 360 250">)<rect width="360" height="250" fill="[^"]*"\/>/,'$1'+kesit(k,0,0,360,250)+'<rect width="360" height="250" fill="rgba(10,6,2,.28)"/>');
  h=h.replace(/<circle cx="[\d.]+" cy="[\d.]+" r="[\d.]+" fill="#2f4a22" opacity="\.9"\/>/g,'').replace(/<ellipse cx="180" cy="23[60]" rx="\d+" ry="\d+" fill="#(8f8656|a39a66)"\/>/g,'').replace(/<path d="M0 120 L120 130 L130 250 L0 250Z M360 120 L240 130 L230 250 L360 250Z" fill="#5a5240"\/>/,'');}
 }catch(e){}return h;}
try{const _a=savasAlaniSVG;savasAlaniSVG=function(){return isle(_a.apply(this,arguments));};}catch(e){}
try{const _t=savasTamHTML;savasTamHTML=function(){return isle(_t.apply(this,arguments));};}catch(e){}
try{const _s=savasHTML;savasHTML=function(){return isle(_s.apply(this,arguments));};}catch(e){}
})();
