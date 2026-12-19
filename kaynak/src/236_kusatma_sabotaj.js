/* ================= ADIM 236: KUŞATMA ÖNCESİ SABOTAJ, LAĞIM, KUYU ZEHİRLEME =================
   Kuşatma ekranının "Bekle" sekmesine üç yeni iş:
   · ⛏ Lağım kaz (2 gün): surların altına tünel. Mühendislik hızlandırır. %100 olunca barut patlar,
     surlar −%45. Riskler: tünel çökebilir (asker kaybı), savunan karşı lağım kazıp tüneli bozabilir.
   · 🔥 Sabotaj (1 gün, 3 günde bir): gece adam yollarsın. İz sürme ve sokak rütben şansı artırır.
     Tutarsa ya erzak deposu yanar (garnizon −%15, moral −15) ya da kapı zayıflar (surlar −20).
   · ☠ Kuyu zehirle (bir kez): garnizon −%40, moral −30 ama şehrin halkı da ölür: refah −40,
     korku +15, bütün lordlar −5. Kara bir leke olarak günlüğe yazılır. */
(function(){
if(typeof window==='undefined'||window.__ks236)return;window.__ks236=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const muh=()=>{try{return muhEf();}catch(e){return (S.beceri&&S.beceri.muhendis)||0;}};
window.__opEk214=function(L,K){try{const lg=Math.round(K.lagim236||0);const sb=K.sab236!=null&&S.gun-K.sab236<3;
 (L.bekle=L.bekle||[]).push(['lagim236','⛏ Lağım kaz',`2 gün · tünel %${lg} · müh. ${muh()}`],['sabotaj236','🔥 Gece sabotajı',sb?'adamların dinleniyor':'erzak deposu ya da kapı',sb],['zehir236','☠ Kuyuyu zehirle',K.zehir236?'yapıldı':'halk da ölür · korku +15 · lordlar −5',!!K.zehir236]);}catch(e){}return L;};
try{const _k=kusEylem;kusEylem=function(k){const K=S.kusatma;if(!K)return _k.apply(this,arguments);
 if(k==='lagim236'){kusGun(2);const art=Math.round(22+muh()/25+R()*8);K.lagim236=(K.lagim236||0)+art;let m=`İki gün toprak kazdın; tünel %${Math.min(100,Math.round(K.lagim236))}.`;
  if(R()<cl(.15-muh()/4000,.04,.15)){const n=Math.max(1,Math.round(orduSay()*.04));try{askerKayip(n);}catch(e){}K.lagim236=Math.max(0,K.lagim236-25);m=`Tünel çöktü! ${n} kazıcı toprağın altında kaldı.`;}
  else if(R()<.2){K.lagim236=Math.max(0,K.lagim236-30);m+=' Savunanlar karşı lağım kazdı; tünelin bir kısmını bozdular.';}
  if(K.lagim236>=100){K.lagim236=0;K.sur=Math.max(0,K.sur-45);K.moral=cl((K.moral||60)-12,5,100);try{kazan('muhendis',15);}catch(e){}m='💥 Barut fıçıları ateşlendi! Surun altı çöktü; koca bir gedik açıldı (surlar −%45).';}
  try{kazan('muhendis',4);}catch(e){}(K.kayit=K.kayit||[]).unshift(m);return m;}
 if(k==='sabotaj236'){if(K.sab236!=null&&S.gun-K.sab236<3)return null;K.sab236=S.gun;kusGun(1);let rt=0;try{rt=(S.sr187&&S.sr187.r)||0;}catch(e){}
  const p=cl(.35+((S.beceri.izsurme||0)/1500)+rt*.04,.2,.85);let m;
  if(R()<p){if(R()<.5){K.garnizon=Math.round((K.garnizon||0)*.85);K.moral=cl((K.moral||60)-15,5,100);m='🔥 Gece erzak deposu alev aldı! Kale aç kalacak (garnizon −%15, moral −15).';}
   else{K.sur=Math.max(0,K.sur-20);m='🔥 Adamların kapının menteşelerini söktü, kalası yaktı (surlar −20).';}try{kazan('izsurme',8);}catch(e){}}
  else{try{askerKayip(2);}catch(e){}K.moral=cl((K.moral||60)+5,5,100);m='Sabotajcıların yakalandı; burçlara asıldılar. Kale cesaret buldu.';}
  (K.kayit=K.kayit||[]).unshift(m);return m;}
 if(k==='zehir236'){if(K.zehir236)return null;K.zehir236=1;kusGun(1);K.garnizon=Math.round((K.garnizon||0)*.6);K.moral=cl((K.moral||60)-30,5,100);
  try{itibarEkle(-80);}catch(e){}S.korku=(S.korku||0)+15;try{Object.keys(S.lordIliski||{}).forEach(c=>S.lordIliski[c]=Math.max(-100,S.lordIliski[c]-5));}catch(e){}
  try{if(K.sehir&&window.__sh192)window.__sh192.etki(K.sehir,'refah',-40);}catch(e){}try{gunlukYaz(`☠ ${K.ad||'Kale'} kuyularını zehirledin. Bu, adınla birlikte anılacak.`);}catch(e){}
  try{akisEkle(`☠ ${(K.sehir&&CITIES[K.sehir])?CITIES[K.sehir].ad:'Bir kale'} kuşatmasında kuyular zehirlendi; halk kırılıyor.`,'oyuncu');}catch(e){}
  const m='☠ Gece kuyulara zehir döküldü. Sabah çan sesleri ve ağıtlar yükseldi: garnizon −%40, moral −30. Halk da öldü; adın lekelendi.';(K.kayit=K.kayit||[]).unshift(m);return m;}
 return _k.apply(this,arguments);};}catch(e){}
if(typeof document!=='undefined'&&document.body){const css=document.createElement('style');css.textContent='body.ks236cok #app .ks2sahne>svg,body.ks236cok #app .ks2sahne>canvas,body.ks236cok #app .ks2sahne>.kc2,body.ks236cok #app .ks2sahne>div:first-child{max-height:calc(100dvh - 600px)!important;min-height:120px}.ks2g.cok{grid-template-columns:repeat(3,1fr)!important;gap:5px!important}.ks2g.cok button{min-height:46px!important;padding:4px 6px!important}.ks2g.cok button b{font-size:12.5px!important}.ks2g.cok button small{font-size:10px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}';document.head.appendChild(css);
 const _r=render;render=function(){const x=_r.apply(this,arguments);try{let c=false;document.querySelectorAll('#app .ks2g').forEach(g=>{const k=g.children.length>5;g.classList.toggle('cok',k);if(k)c=true;});document.body.classList.toggle('ks236cok',c);}catch(e){}return x;};}
})();
