/* ================= ADIM 165: KRALİYET TEMASI — yeni taç logosu, giriş ekranı, kırmızı-altın süslü düğmeler ================= */
(function(){
if(typeof window==='undefined'||window.__kt165)return;window.__kt165=1;
const LOGO='kart/logo_tac.png',ARKA='kart/giris_arka.jpg';
const CSS=`
/* ---------- ortak süslü düğme: altın çerçeve + koyu kırmızı gövde + kesik uçlar ---------- */
.kt-sus,#sonkart .k button,button.go:not(.g2btn):not(.sade){position:relative;isolation:isolate;border:0!important;background:linear-gradient(180deg,#f3d48a,#b8862e 50%,#7a5418)!important;color:#f8e9c4!important;
 clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,14px 100%,0 50%);border-radius:0!important;box-shadow:none!important;text-shadow:0 1px 2px #000;font-family:'Cinzel','Palatino Linotype',Palatino,Georgia,serif;letter-spacing:.6px}
.kt-sus::before,#sonkart .k button::before,button.go:not(.g2btn):not(.sade)::before{content:'';position:absolute;inset:2px;z-index:-1;background:radial-gradient(ellipse at 50% 0%,#a82432,#6e121c 55%,#3e080e);
 clip-path:polygon(13px 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,13px 100%,0 50%)}
.kt-sus::after,#sonkart .k button::after,button.go:not(.g2btn):not(.sade)::after{content:'';position:absolute;inset:5px 18px;z-index:-1;border-top:1px solid rgba(243,212,138,.45);border-bottom:1px solid rgba(243,212,138,.25);pointer-events:none}
button.go:not(.g2btn):not(.sade):active{filter:brightness(1.15)}
button.go:disabled{filter:grayscale(.7) brightness(.7)}
/* pencere başlıkları: kırmızı şerit + altın çizgi süsü */
.win>h3{background:linear-gradient(180deg,#8e1e2c,#5a0f18)!important;border-bottom:2px solid #c99a3c!important;color:#f6dc9a!important;font-family:'Cinzel','Palatino Linotype',Palatino,Georgia,serif}
.win{border-color:#8a6a2c}
#toast{background:linear-gradient(180deg,#7a1622,#3e080e)!important;color:#f8e9c4!important;border:1px solid #c99a3c!important;box-shadow:0 4px 14px rgba(0,0,0,.6)!important;border-radius:14px!important}
/* ---------- giriş ekranı ---------- */
.giris.g2.kt{background:#0a0507!important;min-height:100vh}
.giris.g2.kt::before{content:'';position:fixed;inset:0;z-index:0;background:url(${ARKA}) center 40%/cover no-repeat;filter:blur(1.2px) brightness(.62) saturate(1.05);transform:scale(1.03)}
.giris.g2.kt::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,3,5,.92) 0%,rgba(8,3,5,.35) 30%,rgba(8,3,5,.25) 55%,rgba(8,3,5,.85) 100%),radial-gradient(ellipse at 50% 22%,rgba(255,190,110,.18),transparent 60%)}
.giris.g2.kt>*{position:relative;z-index:1}
.kt-hero{position:relative;text-align:center;padding:calc(14px + env(safe-area-inset-top)) 12px 2px}
.kt-hero .g2ust{position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top))}
.kt-logo{display:block;margin:6px auto 0;width:min(78vw,330px);height:auto;filter:drop-shadow(0 6px 14px rgba(0,0,0,.75));animation:ktl 6s ease-in-out infinite}
@keyframes ktl{50%{filter:drop-shadow(0 6px 18px rgba(255,180,90,.35)) drop-shadow(0 6px 14px rgba(0,0,0,.75))}}
.giris.g2.kt.ic .kt-logo{width:min(46vw,190px)}
.kt-slogan{margin:4px 0 0;color:#e8cf95;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:14.5px;letter-spacing:.4px;text-shadow:0 1px 3px #000}
.kt-slogan::after{content:'';display:block;width:120px;height:1px;margin:7px auto 0;background:linear-gradient(90deg,transparent,#c99a3c,transparent)}
.giris.g2.kt .g2menu{padding:8px 18px 6px;gap:8px;margin-top:10px!important}
.giris.g2.kt .g2izgara{grid-template-columns:1fr;gap:8px}
.giris.g2.kt .g2btn{justify-content:center;text-align:center;min-height:46px;padding:7px 30px;border:0!important;border-radius:0!important;box-shadow:none!important;background:linear-gradient(180deg,#f3d48a,#b8862e 50%,#7a5418)!important;
 clip-path:polygon(16px 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,16px 100%,0 50%);isolation:isolate}
.giris.g2.kt .g2btn::before{content:'';position:absolute;inset:2px;z-index:-1;background:radial-gradient(ellipse at 50% 0%,#a82432,#6e121c 55%,#3e080e);clip-path:polygon(15px 0,calc(100% - 15px) 0,100% 50%,calc(100% - 15px) 100%,15px 100%,0 50%)}
.giris.g2.kt .g2btn::after{content:'';position:absolute;inset:5px 20px;z-index:-1;border-top:1px solid rgba(243,212,138,.45);border-bottom:1px solid rgba(243,212,138,.22);pointer-events:none}
.giris.g2.kt .g2btn b{font-family:'Cinzel','Palatino Linotype',Palatino,Georgia,serif;font-size:17px;color:#f8e9c4;text-shadow:0 1px 2px #000;font-weight:600}
.giris.g2.kt .g2btn .g2m{align-items:center}
.giris.g2.kt .g2btn small,.giris.g2.kt .g2btn em{color:#e6cf9e!important}
.giris.g2.kt .g2ic{position:absolute;left:26px;top:50%;transform:translateY(-50%);width:28px;height:28px;flex:none;background:none!important;border:0!important;font-size:18px;color:#f0cd6a}
.giris.g2.kt .g2btn.devam{min-height:70px;padding-left:84px}
.giris.g2.kt .g2btn.devam .g2por{position:absolute;left:24px;top:50%;transform:translateY(-50%);width:44px;height:52px}
.giris.g2.kt .g2dip{position:relative;z-index:1}
.giris.g2.kt .g2panel{border-color:#c99a3c;background:linear-gradient(#26120f,#140a08)}
.giris.g2.kt .g2pb{background:linear-gradient(#8e1e2c,#5a0f18)}
@media (max-height:740px){.kt-logo{width:min(66vw,270px)}.giris.g2.kt .g2btn{min-height:42px}.giris.g2.kt .g2btn.devam{min-height:62px}.giris.g2.kt .g2menu{gap:7px}}
`;
if(document.head){const st=document.createElement('style');st.id='kt165';st.textContent=CSS;document.head.appendChild(st);}
/* giriş ekranı: eski çizim sahneyi ve amblemi kaldır, yerine taç logosu */
if(typeof ekranBaslangic==='function'){const _e=ekranBaslangic;
 ekranBaslangic=function(){let h=_e.apply(this,arguments);
  try{const i=h.indexOf('<div class="g2hero">'),j=h.indexOf('<div class="g2menu">');
   if(i>=0&&j>i){const eski=h.slice(i,j);const m=eski.match(/<div class="g2ust">[\s\S]*?<\/div>/);
    const hero=`<div class="kt-hero">${m?m[0]:''}<img class="kt-logo" src="${LOGO}" alt="The Last Heir"><div class="kt-slogan">Yetimden tahta. Hiçlikten hükümdarlığa.</div></div>`;
    h=h.slice(0,i)+hero+h.slice(j);}
   h=h.replace('<div class="giris g2 ','<div class="giris g2 kt ');}catch(e){}
  return h;};}
/* açılış videosunun sonundaki başlık da logo olsun */
window.__ktLogo=LOGO;
try{if(typeof render==='function'&&(typeof S==='undefined'||!S||S.ekran!=='oyun'))setTimeout(()=>{try{render();}catch(e){}},0);}catch(e){}
})();
