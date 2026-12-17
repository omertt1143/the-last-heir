/* ================= ADIM 131: HER SEÇİMİN SONUCU — halkın gönlü, korku, husumet, huzur ================= */
(function(){
if(typeof window==='undefined'||window.__sonuc131)return;window.__sonuc131=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const SV=()=>{if(S.halkSev==null)S.halkSev=50;return S.halkSev;};
const sev=n=>{S.halkSev=cl(SV()+n,0,100);return n;};
const hus=n=>{S.husumet=cl((S.husumet||0)+n,0,100);};
const own=()=>{try{return mulkler();}catch(e){return [];}};
const rap=m=>{try{gunlukYaz(m);}catch(e){}try{S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,70));}catch(e){}};
const kor=n=>{S.korku=cl((S.korku||0)+n,0,100);};
const huz=(c,n)=>{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=cl(S.mulk[c].huzur+n,0,100);};
/* esirler */
try{const _e=esirSec;esirSec=function(k){const r=_e.apply(this,arguments);let ek='';
 if(k==='fidye'){sev(-2);hus(3);ek=' Esirlerin ailesi seni satıcı olarak anıyor (halkın gönlü −2, husumet +3).';}
 else if(k==='isci'){sev(-4);hus(4);ek=' Zorla çalıştırılan esirlerin hikâyesi yayıldı (halkın gönlü −4, husumet +4).';}
 else if(k==='serbest'){sev(6);hus(-5);ek=' Merhametin dillerde (halkın gönlü +6, husumet −5).';}
 else{sev(-10);ek=' Halkın gönlü −10.';}
 return r+ek;};}catch(e){}
/* fetih */
try{const _f=fethet;fethet=function(c){const r=_f.apply(this,arguments);try{kor(10);hus(6);sev(-6);huz(c,-12);}catch(e){}
 return r+' Fetihin bedeli: korku +10, husumet +6, halkın gönlü −6; şehirde huzur düştü (−12).';};}catch(e){}
/* vergi seçimi: anında geri bildirim */
try{if(typeof document!=='undefined'&&typeof window.addEventListener==='function'&&typeof document.createElement==='function'){document.addEventListener('click',function(ev){const b=ev.target&&ev.target.closest?ev.target.closest('[data-a="vergi"]'):null;if(!b||!S.mulk)return;const M=S.mulk[S.sehir];if(!M)return;const o=M.vergi,y=b.dataset.k;
 setTimeout(function(){try{if(!y||y===o)return;const r={dusuk:0,orta:1,yuksek:2};const d=r[y]-r[o];if(d>0){sev(-3*d);toast('Vergi arttı: halkın gönlü −'+3*d);}else if(d<0){sev(3*-d);toast('Vergi indi: halkın gönlü +'+3*-d);}}catch(e){}},0);},true);}}catch(e){}
/* haftalık sonuçlar */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==0)return r;const L=own();if(!L.length)return r;
 const vg=L.reduce((a,c)=>a+({dusuk:-1,orta:0,yuksek:1}[(S.mulk[c]||{}).vergi]||0),0)/L.length;sev(-1.5*vg);
 const hz=L.reduce((a,c)=>a+S.mulk[c].huzur,0)/L.length;if(hz>=70)sev(0.5);if(hz<35)sev(-1);
 const v=SV();
 if(v<=25){L.forEach(c=>huz(c,-2));if(Math.random()<.3)rap('🗣 Halk seni lanetliyor; çarşıda hükümdarın adı küfürle anılıyor. Şehirlerinde huzur −2.');}
 else if(v>=75){L.forEach(c=>huz(c,1));if(Math.random()<.2)rap('🌹 Halk seni seviyor; mahallelerde adına dua ediliyor. Şehirlerinde huzur +1.');}
 if((S.korku||0)>=60&&v<=30&&Math.random()<.06&&!S.aktif&&!S.savas&&!S.duello){S.can=Math.max(5,(S.can??100)-20);kor(-15);rap('🗡 Korku ve nefret bir arada: saraya sızan biri sana suikast girişiminde bulundu! Can −20, korku −15.');}
 }catch(e){}return r;};}catch(e){}
/* karakter ekranı */
try{const _k=karakterHTML;karakterHTML=function(){const h=_k.apply(this,arguments);const v=Math.round(SV());const s=v>=75?'Halk seni seviyor.':v>=45?'Halk tarafsız.':v>=25?'Halk huzursuz.':'Halk sana düşman.';
 const row=`<div class="sk"><span>Halkın gönlü</span><span class="bar"><i style="width:${v}%;background:#6fd18a"></i></span><b>${v}</b></div><p class="note">${s} Vergi, esir kararları, fetih ve arka sokak suçları halkın gönlünü etkiler; düşükse şehirlerinde huzur ve gelir düşer, korkuyla birleşirse suikast riski doğar.</p>`;
 const i=h.indexOf('<div class="sk"><span>Husumet</span>');return i>=0?h.slice(0,i)+row+h.slice(i):h;};}catch(e){}
})();
