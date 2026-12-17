/* ================= ADIM 116: EVLİ HANIMI İKNA ETMEK ZOR ================= */
(function(){
if(typeof window==='undefined'||window.__zor116)return;window.__zor116=1;
const X=window.__as9;if(!X||!X.eylem)return;
const _e=X.eylem;
const okd=()=>!S.aktif&&!S.savas&&!S.duello&&!S.enc;
X.eylem=function(e,key){
 const A=S.ask9||{},s=(A.sv||{})[key];
 if(!s||S.sehir!==s.c||!okd()||['tanis','mektup','hediye','bulus'].indexOf(e)<0)return _e.apply(this,arguments);
 if(s.sad==null)s.sad=(s.tur==='kral'?72:60)+Math.floor(Math.random()*26);
 if(e==='mektup'||e==='hediye'){
  if(s.tanis&&s.kd&&S.gun<s.kd){toast('Hanım cevap vermiyor; '+(s.kd-S.gun)+' gün bekle');return;}
  const g0=s.gonul,r0=s.risk;const r=_e.apply(this,arguments);
  if(s.gonul<=g0)return r;
  const d=s.gonul-g0;s.kd=S.gun+2;
  const p=clamp(.72-s.sad/230+((S.beceri.hitabet||0)+(S.beceri.siyaset||0))/4500+g0/400,.12,.6);
  let ek;
  if(Math.random()<p){const n=Math.max(1,Math.round(d*clamp(1.3-s.sad/70,.4,.7)));s.gonul=g0+n;ek=` Evli bir hanımı kolay ikna edemezsin: gönül yalnızca +${n}.`;}
  else{s.gonul=Math.max(0,g0-3);s.risk=clamp(r0+8,0,100);ek=' Hanım hediyeyi/mektubu iade etti ve “Ben evliyim” dedi. (gönül −3, risk +8)';
   if(Math.random()<.15){s.risk=clamp(s.risk+15,0,100);try{S.lordIliski[s.c]=Math.max(0,(S.lordIliski[s.c]||0)-8);}catch(_){}ek+=' Dedikodu salonda dolaştı; lordun güveni sarsıldı.';}}
  if(S.aw&&S.aw.m){S.aw.m+=ek;render();}
  return r;}
 if(e==='bulus'){
  if(s.gonul<60){toast('Evli hanım gönül 60 olmadan gizlice buluşmaz');return;}
  if(s.son!==S.gun&&Math.random()<.1+s.risk/450&&!(A.casusBit>S.gun)){S.aw={tip:'yakala',key:key};kaydet();render();window.scrollTo(0,0);return;}
  const r0=s.risk,r=_e.apply(this,arguments);if(s.risk>r0)s.risk=clamp(s.risk+5,0,100);return r;}
 return _e.apply(this,arguments);};
})();
