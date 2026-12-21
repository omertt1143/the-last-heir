/* ===== 171: ROL PORTRELERİ · bölgesel haydutlar, derviş/keşiş, ulak, sokak çocuğu, sarhoş, kabadayı… kendi yüzleriyle ===== */
(function(){
const ROL=['haydut_mos','haydut_bati','haydut_saf','haydut_kir','dervis_osm','kesis_bati','ulak','yankesici','sarhos','kabadayi','sahte_kuyumcu','koylu','yarali_asker','kervan_tuccari','dertli_kadin','pehlivan','orman_korucusu','gece_bekcisi','seyyah_alim','liman_iscisi','gezgin_ozan','demircilik_ustasi','koy_bilgesi','korsan_kaptani','bati_ulak','bati_yankesici','bati_sarhos','bati_kabadayi','bati_kuyumcu','bati_koylu','bati_asker','bati_kervan','bati_kadin','bati_pehlivan','mos_ulak','mos_sarhos','mos_koylu','mos_asker','mos_kervan','mos_kadin','mos_yankesici','mos_kabadayi','mos_kuyumcu','mos_pehlivan','saf_ulak','saf_koylu','saf_asker','saf_kervan','saf_kadin','saf_pehlivan','kir_ulak','kir_koylu','kir_asker','kir_kervan','kir_kadin','kir_pehlivan','saf_yankesici','saf_kabadayi','saf_kuyumcu','saf_sarhos','kir_yankesici','kir_kabadayi','kir_kuyumcu','kir_sarhos'];
const BOLGE_EK={ulak:'ulak',yankesici:'yankesici',sarhos:'sarhos',kabadayi:'kabadayi',sahte_kuyumcu:'kuyumcu',koylu:'koylu',yarali_asker:'asker',kervan_tuccari:'kervan',dertli_kadin:'kadin',pehlivan:'pehlivan'};
function bolgeVar(r,kul){const e=BOLGE_EK[r];if(!e)return r;const g=['ven','ita','alm','fra'].includes(kul)?'bati':['mos','leh'].includes(kul)?'mos':kul==='saf'?'saf':kul==='kir'?'kir':null;if(g&&ROL.includes(g+'_'+e))return g+'_'+e;return r;}
const XN=['ven','ita','alm','fra','leh','mos'];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
function resim(k,ruh,sd){const h=hs(sd||k),flip=!!((h>>>3)&1);let ek='';
 if(ruh==='kizgin')ek='<rect width="120" height="140" fill="#b01010" opacity=".16"/>';else if(ruh==='mutlu')ek='<rect width="120" height="140" fill="#ffd890" opacity=".1"/>';else if(ruh==='korkmus')ek='<rect width="120" height="140" fill="#2040a0" opacity=".1"/>';
 const im=`<image href="por/rol_${k}.jpg" x="0" y="0" width="120" height="140" preserveAspectRatio="xMidYMid slice"/>`;
 return `<svg viewBox="0 0 120 140" class="portre portreImg"><g class="nefes">${flip?`<g transform="translate(120 0) scale(-1 1)">${im}</g>`:im}</g>${ek}</svg>`;}
function bolgeKul(){try{const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;return SEHIR_KULTUR(c);}catch(e){return 'osm';}}
function haydutRol(kul){return ({mos:'haydut_mos',leh:'haydut_mos',ven:'haydut_bati',ita:'haydut_bati',alm:'haydut_bati',fra:'haydut_bati',saf:'haydut_saf',kir:'haydut_kir'})[kul]||null;}
/* genel konuşmacılar (konuşma kartı): mekâna ve ada göre rol */
function genelRol(o){const sd=String(o.seed||'');if(sd.indexOf('ks')!==0)return null;const ad=sd.slice(2).toLocaleLowerCase('tr');
 if(/ozan|âşık|aşık|şair/.test(ad))return 'gezgin_ozan';if(/bekçi|bekci|gece/.test(ad))return 'gece_bekcisi';if(/âlim|alim|hoca|sahaf|müderris|kâtip/.test(ad))return 'seyyah_alim';
 if(/korsan|reis/.test(ad))return 'korsan_kaptani';if(/hamal|gemici|kayıkçı|liman|balıkçı/.test(ad))return 'liman_iscisi';if(/avcı|korucu|oduncu/.test(ad))return 'orman_korucusu';
 if(/köylü|ihtiyar|bilge|yaşlı|muhtar/.test(ad))return 'koy_bilgesi';if(/demirci|usta/.test(ad))return 'demircilik_ustasi';if(/derviş|dervis/.test(ad))return XN.includes(o.kul)?'kesis_bati':'dervis_osm';
 const pn=S&&S.panel;if(pn==='demirci')return 'demircilik_ustasi';if(pn==='arka')return 'kabadayi';if(pn==='m_ibadet')return XN.includes(o.kul)?'kesis_bati':'dervis_osm';return null;}
const _p=portre;portre=function(o){o=o||{};try{
 if(o.rol&&ROL.includes(o.rol))return resim(bolgeVar(o.rol,o.kul||bolgeKul()),o.ruh,o.seed);
 if(o.tip==='haydut'){const r=haydutRol(o.kul||bolgeKul());if(r)return resim(r,o.ruh,o.seed);}
 if(o.tip==='delikanli'||o.tip==='haydut'){const r=genelRol(o);if(r)return resim(r,o.ruh,o.seed);}}catch(e){}
 return _p.apply(this,arguments);};
/* şehir ve yol olaylarında kimin yüzü */
const OLR={bakan:'liman_iscisi',bilek:'pehlivan',sarhos:'sarhos',dervis:'@dervis',yankesici:'yankesici',nadir:'sahte_kuyumcu',harac:'kabadayi',kadin:'dertli_kadin',ulak:'ulak',kervan:'kervan_tuccari'};
function olayRol(o){if(!o||!o.p||o.p.rol)return;let r=OLR[o.id];if(!r)return;if(o.id==='kadin'&&o.ad&&o.v&&o.v.ad&&o.ad!==o.v.ad)return;if(r==='@dervis'){r=XN.includes(SEHIR_KULTUR(S.sehir))?'kesis_bati':'dervis_osm';}o.p.rol=r;}
const KDEV={dervis:'Gezgin keşiş'};
const _r=render;render=function(){try{const o=S&&S.olay161;if(o){olayRol(o);if(o.id==='dervis'&&o.p&&o.p.rol==='kesis_bati'&&o.ad==='Gezgin derviş'){o.ad='Gezgin keşiş';o.anlat=String(o.anlat||'').replace(/derviş/g,'keşiş');}}
 const K=S&&S.konusma;if(K&&K.p&&!K.p.rol&&K.ad){if(K.ad==='Gezgin derviş')K.p.rol=XN.includes(SEHIR_KULTUR(S.sehir))?'kesis_bati':'dervis_osm';else if(K.ad==='Gezgin keşiş')K.p.rol='kesis_bati';else if(K.ad==='Yankesici')K.p.rol='yankesici';else if(K.ad==='Seyyar satıcı')K.p.rol='sahte_kuyumcu';else if(K.ad==='Yaralı ulak')K.p.rol='ulak';}}catch(e){}
 const sonuc=_r.apply(this,arguments);try{if(typeof document!=='undefined'&&document.querySelector){const sc=document.querySelector('#app .asahne.s-ev');if(sc)sc.classList.toggle('s-oda',S.panel==='evim'&&UI.evSek==='oda');const dg=document.querySelector('#app .win.dugun');if(dg&&S.dugun){const k=(S.kisiler||[]).find(x=>x.id===S.dugun.es);const ku=k?SEHIR_KULTUR(k.sehir):'';dg.classList.toggle('resimdugun',!!k);dg.classList.toggle('d-bati',XN.includes(ku));dg.classList.toggle('d-dogu',ku==='saf'||ku==='kir');}}}catch(e){}return sonuc;};
/* yol karşılaşması ekranına konuşanın yüzü */
const _e=encHTML;encHTML=function(){let h=_e.apply(this,arguments);try{const e=S.enc;if(!e)return h;const kul=bolgeKul();let p=null,ad='',kim='';
 if(e.tip==='haydut'){const deniz=S.aktif&&S.aktif.deniz;p=deniz?{rol:'korsan_kaptani'}:{tip:e.intikam?'reis':'haydut',kul};ad=e.ad||'Haydut';const tm=String(e.metin||'').match(/: ([^!"]+)!/);kim=(deniz?'Korsan':tm?tm[1]:'Yol kesen')+(e.sayi?` · ${e.sayi} adam`:'');}
 else if(e.v==='kervan'){p={rol:'kervan_tuccari'};ad='Tüccar';kim='Yolda kalmış';}else if(e.v==='yarali'){p={rol:'yarali_asker'};ad='Yaralı asker';kim='Birliğinden ayrı düşmüş';}else if(e.v==='koylu'){p={rol:'koylu'};ad='Köylü';kim='Yol kenarında';}
 if(!p)return h;const q=String(e.metin||'').match(/"([^"]+)"/);const soz=e.tip==='haydut'?(q?'“'+esc(q[1])+'”':'('+esc(e.metin)+')'):'('+esc(String(e.metin||'').replace(/\s*"[^"]*"\s*/g,' ').replace(/:\s*$/,'').trim())+')'+(q?' “'+esc(q[1])+'”':'');
 const por=portre(Object.assign({seed:'enc'+ad,kul,ruh:e.tip==='haydut'?'kizgin':'notr',konusuyor:true,uid:'enc'},p));
 h=h.replace('<div class="win"><h3>❖ Yolda bir olay</h3>','<div class="win enc171 encsoz"><h3>❖ Yolda bir olay</h3>').replace(/(<div class="loc">[\s\S]*?<\/div>)/,`$1${diyalogHTML(por,ad,kim,soz,'o')}`);}catch(err){}
 return h;};
window.__rol171={ROL,haydutRol,bolgeVar};
/* resimli sahneler: çocukluk, hikâye, düğün, oda */
const resimSahne=f=>`<div class="asahne resimli" style="background-image:url('kart/${f}.jpg')"></div>`;
function sahneIle(fn,harita){return function(){const sc=scene;scene=k=>harita[k]?resimSahne(harita[k]):sc(k);try{return fn.apply(this,arguments);}finally{scene=sc;}};}
if(typeof window.ekranCocuk==='function')window.ekranCocuk=sahneIle(window.ekranCocuk,{koy:'sahne_cocukluk_5',pazar:'sahne_cocukluk_10',kapi:'sahne_cocukluk_14'});
if(typeof window.ekranHikaye==='function'){const _h1=sahneIle(window.ekranHikaye,{kapi:'aile_oksuz'}),_h2=sahneIle(window.ekranHikaye,{kapi:'sahne_cocukluk_14'});window.ekranHikaye=function(){return (!S.koken||S.koken==='oksuz'?_h1:_h2).apply(this,arguments);};}

/* karakter yaratma: medeniyet ve aile kartları resimli */
if(typeof window.ekranMedeniyet==='function'){const _m=window.ekranMedeniyet;window.ekranMedeniyet=function(){let h=_m.apply(this,arguments);try{h=h.replace(/<button class="chip ?(on)?" data-a="civ" data-i="(\d+)"/g,(m,on,i)=>{const c=CIVS[+i];return c?`<button class="chip kartli${on?' on':''}" style="--kr:url('kart/med_${c.k}.jpg')" data-a="civ" data-i="${i}"`:m;});}catch(e){}return h;};}
if(typeof window.ekranKoken==='function'){const _k=window.ekranKoken;window.ekranKoken=function(){let h=_k.apply(this,arguments);try{h=h.replace(/<button class="chip ?(on)?" data-a="koken" data-k="([a-z]+)"/g,(m,on,k)=>`<button class="chip kartli aile${on?' on':''}" style="--kr:url('kart/aile_${k}.jpg')" data-a="koken" data-k="${k}"`);}catch(e){}return h;};}
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent='.enc171 .asahne{display:none}.enc171 .diyalog{margin:6px 8px}.enc171.encsoz .tx{display:none}.asahne.resimli{height:150px;background:center/cover no-repeat;border-radius:6px}.asahne.s-oda{background:url(kart/sahne_oda.jpg) center/cover}.asahne.s-oda>*{visibility:hidden}.resimdugun .dugunsahne{background:linear-gradient(rgba(10,6,2,.3),rgba(10,6,2,.5)),url(kart/sahne_dugun_osm.jpg) center/cover!important}.resimdugun.d-bati .dugunsahne{background:linear-gradient(rgba(10,6,2,.35),rgba(10,6,2,.55)),url(kart/sahne_dugun.jpg) center/cover!important}.resimdugun.d-dogu .dugunsahne{background:linear-gradient(rgba(10,6,2,.3),rgba(10,6,2,.5)),url(kart/sahne_dugun_dogu.jpg) center/cover!important}@media (max-height:760px){.enc171 .diyalog .dport{width:92px!important;flex:0 0 92px}}.chip.kartli{position:relative;min-height:104px;background:linear-gradient(90deg,rgba(14,9,4,.88) 0%,rgba(14,9,4,.55) 55%,rgba(14,9,4,.15) 100%),var(--kr) center/cover no-repeat!important;align-items:flex-start;justify-content:flex-end;text-align:left;text-shadow:0 1px 3px #000,0 0 8px #000;color:#fff3d6!important}.chip.kartli small{color:#f0e2c0!important;max-width:78%}.chip.kartli.aile{min-height:86px}.chip.kartli.on{outline:3px solid #ffd76a;outline-offset:1px}.chip.kartli[disabled]{filter:grayscale(.8) brightness(.6)}';document.head.appendChild(st);}}catch(e){}
})();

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
.kt-slogan{margin:4px 0 0;color:#e8cf95;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:15px;letter-spacing:.4px;text-shadow:0 1px 3px #000}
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
.giris.g2.kt .g2ic{position:absolute;left:26px;top:50%;transform:translateY(-50%);width:28px;height:28px;flex:none;background:none!important;border:0!important;font-size:19px;color:#f0cd6a}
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

/* ================= ADIM 166: SABİT EKRAN — sayfa hiç kaymaz, esnemez, yakınlaşmaz ================= */
(function(){
if(typeof window==='undefined'||window.__sb166||!document.head)return;window.__sb166=1;
/* yakınlaştırmayı kapat */
try{const m=document.querySelector('meta[name="viewport"]');if(m)m.setAttribute('content','width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');}catch(e){}
const CSS=`
html,body{height:100%;overflow:hidden!important;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{position:fixed;inset:0;width:100%;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text}
#app{position:fixed!important;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:none;-webkit-overflow-scrolling:touch;min-height:0!important;padding-bottom:calc(70px + env(safe-area-inset-bottom,0px))!important}
`;
const st=document.createElement('style');st.id='sb166';st.textContent=CSS;document.head.appendChild(st);
const app=()=>document.getElementById('app');
/* eski kod sayfayı başa sarmak için window.scrollTo kullanıyor: artık kayan şey #app */
const _st=window.scrollTo;window.scrollTo=function(x,y){try{const a=app();if(a){const yy=typeof x==='object'&&x?(x.top||0):(y||0);a.scrollTop=yy;}}catch(e){}try{return _st.apply(window,arguments);}catch(e){}};
/* gerçekten kayabilen bir alan yoksa parmak hareketi sayfayı oynatmasın */
const kayar=el=>{for(let e=el;e&&e!==document.body&&e.nodeType===1;e=e.parentElement){
  if(e.tagName==='INPUT'&&e.type==='range')return true;
  const c=getComputedStyle(e);
  if((c.overflowY==='auto'||c.overflowY==='scroll')&&e.scrollHeight>e.clientHeight+1)return true;
  if((c.overflowX==='auto'||c.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+1)return true;}
 return false;};
document.addEventListener('touchmove',ev=>{try{if(ev.touches&&ev.touches.length>1){ev.preventDefault();return;}if(!kayar(ev.target))ev.preventDefault();}catch(e){}},{passive:false});
/* iki parmakla yakınlaştırma (iOS) */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,ev=>{try{ev.preventDefault();}catch(e){}},{passive:false}));
/* her yeni ekranda başa dön */
if(typeof render==='function'){const _r=render;let son='';render=function(){const r=_r.apply(this,arguments);try{const k=(S&&S.ekran)+'|'+(S&&S.panel)+'|'+(S&&S.mod);if(k!==son){son=k;const a=app();if(a)a.scrollTop=0;}}catch(e){}return r;};}
})();

/* ================= ADIM 167: ŞEHİR EKRANI SADELEŞTİRME — "Burada kimler var" + 4 semt (Bannerlord usulü) =================
   Hiçbir sistem silinmez: eski bina düğmeleri DOM'da kalır, semte göre gösterilir/gizlenir; tıklamalar eski yoldan çalışır. */
(function(){
if(typeof window==='undefined'||window.__ss167||typeof render!=='function')return;window.__ss167=1;
const SEMT=[
 {k:'carsi',ad:'Çarşı',ik:'⚖',b:['pazar','tuccar','demirci','atolye','banka','sahaf','sarraf','kuyumcu','terzi','lonca']},
 {k:'han',ad:'Han ve sokaklar',ik:'🏚',b:['han','arka','m_hamam','hamam','meyhane','kiralik']},
 {k:'saray',ad:'Saray',ik:'🏛',b:['lord','saray','m_ibadet','divan','kadi','medrese','m_medrese']},
 {k:'dis',ad:'Dış mahalle',ik:'🏟',b:['arena','mulk','emlak','harita','dunyayaCik','kapi','liman','m_liman']}];
const semtOf=key=>{const s=SEMT.find(x=>x.b.includes(key));return s?s.k:(/^m_/.test(key)?'dis':'carsi');};
const CSS=`
.ks-kim{padding:8px 10px 2px}
.ks-kim>p{display:flex;justify-content:space-between;margin:0 0 5px;font-size:13px;color:#d9c08a;letter-spacing:.5px;font-family:'Cinzel',Georgia,serif}
.ks-kis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.ks-p{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:2px 0;color:#f3e6c6;font:inherit;min-width:0}
.ks-yuz{width:54px;height:54px;border-radius:50%;overflow:hidden;border:2px solid #c99a3c;box-shadow:0 2px 6px rgba(0,0,0,.6);background:#1a0f0a}
.ks-yuz svg,.ks-yuz img{width:100%;height:100%;object-fit:cover;display:block}
.ks-p b{font-size:11px;font-weight:600;line-height:1.15;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ks-p small{font-size:11px;color:#cdb68a;line-height:1.1;white-space:nowrap}
.ks-p.yeni .ks-yuz{border-color:#f0cd6a;box-shadow:0 0 0 2px rgba(240,205,106,.35),0 2px 6px rgba(0,0,0,.6)}
.ks-p.soluk{opacity:.55}
.ks-semt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px 10px 10px}
.win.ks-on>svg{height:clamp(120px,19vh,175px)!important;width:100%!important;display:block}
.win.ks-on details.sehirbilgi{display:none}
.win.ks-on.ks-bilgi details.sehirbilgi{display:block}
.ks-kim>p a{color:#e8c25a;text-decoration:none;font-family:inherit}
.ks-sb{display:flex;align-items:center;gap:9px;text-align:left;padding:10px 10px;border-radius:12px;border:1px solid #9a7432;background:linear-gradient(180deg,#3a2218,#1f120c);color:#f6e8c8;font:inherit;box-shadow:inset 0 1px 0 rgba(255,230,160,.15),0 3px 8px rgba(0,0,0,.45)}
.ks-sb i{font-style:normal;font-size:22px;width:34px;height:34px;flex:0 0 34px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#2a1a08;border:1px solid #d9a441}
.ks-sb b{display:block;font-size:15px;font-family:'Cinzel',Georgia,serif}
.ks-sb small{display:block;font-size:11px;color:#cdb68a;line-height:1.2}
.ks-geri{margin:8px 10px 0;background:rgba(0,0,0,.3);color:#f2dca4;border:1px solid rgba(217,164,65,.6);border-radius:18px;padding:5px 12px;font:inherit;font-size:13px}
.ks-baslik{margin:6px 12px 0;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:15px}
.win.ks-on .sehirtiles.ks-gizli{display:none!important}
.win.ks-on .sehirtiles button.ks-yok{display:none!important}
/* sahne artık sadece görüntü: yan yana binalarda yanlış yere dokunma olmasın */
.win.ks-on svg [data-b],.win.ks-on svg .bina{pointer-events:none!important}
/* büyük düğmeler ve simgeler */
.ks-sb{padding:8px 10px;min-height:56px}
.ks-sb i{font-size:28px;width:46px;height:46px;flex:0 0 46px}
.ks-sb b{font-size:15px}
.ks-yuz{width:56px;height:56px}
.ks-p b{font-size:13px}
.win.ks-on .sehirtiles{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;padding:10px!important}
.win.ks-on .sehirtiles .tile{display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px!important;text-align:left!important;min-height:66px!important;padding:10px!important;border-radius:12px!important;border:1px solid #9a7432!important;background:linear-gradient(180deg,#3a2218,#1f120c)!important;box-shadow:inset 0 1px 0 rgba(255,230,160,.15),0 3px 8px rgba(0,0,0,.45)!important;width:auto!important;height:auto!important}
.win.ks-on .sehirtiles .tile .ti{font-size:28px!important;width:46px!important;height:46px!important;flex:0 0 46px!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:50%!important;background:#2a1a08!important;border:1px solid #d9a441!important;margin:0!important}
.win.ks-on .sehirtiles .tile b{display:block;font-size:15px!important;color:#f6e8c8}
.win.ks-on .sehirtiles .tile small{display:block;font-size:11px!important;color:#cdb68a!important;line-height:1.2}
`;
if(document.head){const st=document.createElement('style');st.id='ss167';st.textContent=CSS;document.head.appendChild(st);}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const yuz=o=>{try{return portre(o);}catch(e){return '';}};
function kisiler(c,var_){const L=[];
 /* lord */
 if(var_.has('lord')){let R=null;try{R=window.__t152&&window.__t152.rulerOf(c);}catch(e){}if(!R){try{const E=CITY_EK[c]||{};if(E.lord)R={ad:E.lord};}catch(e){}}const il=(S.lordIliski&&S.lordIliski[c])||0;
  const hal=il>=40?'dost':il>=10?'ılımlı':il>=-10?'mesafeli':'soğuk';
  L.push({ad:R?R.ad.split(' ').slice(-2).join(' '):'Lord',hal,y:yuz({tip:'lord',kul:kul(c),seed:c+'lord',ruh:il>=30?'mutlu':'notr',uid:'ks1'}),at:'data-b="lord"'});}
 /* tanıştığın kişiler (en sevenden başla) */
 const T=(S.kisiler||[]).filter(k=>k.sehir===c&&k.tanis&&!k.olu&&!k.evli).sort((a,b)=>(b.gonul||0)-(a.gonul||0)).slice(0,2);
 T.forEach((k,i)=>{const g=k.gonul||0,bugun=k.son===S.gun;
  const hal=bugun?'bugün konuştunuz':g>=60?'seni seviyor':g>=30?'seni bekliyor':g>=10?'ilgili':'tanıdık';
  const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';
  L.push({ad:k.ad,hal,y:yuz({tip:ptip,yas:k.yas,kul:k.kul||kul(c),seed:k.id+k.ad,ruh:g>=30?'mutlu':'notr',uid:'ks'+(i+2)}),at:bugun?'data-ks="bugun"':`data-a="sohbetAc" data-id="${esc(k.id)}"`,cls:bugun?'soluk':(g>=30?'yeni':'')});});
 /* hancı */
 if(var_.has('han')&&L.length<4){let ad='Hancı';try{ad=(HANLAR[c]||[])[1]||ad;}catch(e){}
  let hal='hal hatır';try{const I=S.intikam;if(I&&I.asama===0&&!(I.sorulan||[]).includes(c))hal='dedikodu var';}catch(e){}
  L.push({ad,hal,y:yuz({tip:'hanci',kul:kul(c),seed:c+'hanci',ruh:'notr',uid:'ks5'}),at:'data-b="han"',cls:hal==='dedikodu var'?'yeni':''});}
 /* yoldan geçen biri: günde bir dedikodu */
 if(L.length<4){const bugun=S.sohbetGun&&S.sohbetGun[c]===S.gun;
  L.push({ad:'Bir yolcu',hal:bugun?'yoluna gitti':'kervandan',y:yuz({tip:'tuccar',kul:kul(c),seed:c+'yolcu'+(S.gun%7),ruh:'notr',uid:'ks6'}),at:bugun?'data-ks="bugun"':'data-ks="yolcu"',cls:bugun?'soluk':''});}
 return L;}
function duzenle(){
 try{if(!S||S.ekran!=='oyun'||S.mod!=='sehir'||S.panel||S.aktif||S.savas||S.dugun)return;}catch(e){return;}
 const app=document.getElementById('app');if(!app)return;
 const T=app.querySelector('.sehirtiles');if(!T)return;const win=T.closest('.win');if(!win||win.classList.contains('ks-on'))return;
 const c=S.sehir;if(UI.semtSehir!==c){UI.semt=null;UI.semtSehir=c;}
 const btn=[...T.querySelectorAll('button')];
 const key=b=>b.dataset.b||b.dataset.v||b.dataset.a||'';
 const var_=new Set(btn.map(b=>b.dataset.b).filter(Boolean));
 win.classList.add('ks-on');
 try{const sv=win.querySelector(':scope>svg');if(sv)sv.setAttribute('preserveAspectRatio','xMidYMid slice');}catch(e){}
 /* kişiler */
 const K=kisiler(c,var_);
 const kim=document.createElement('div');kim.className='ks-kim';
 kim.innerHTML=`<p><span>Burada kimler var</span><a href="#" data-ks="bilgi">ℹ ${esc((CITIES[c]||{}).ad||'')} hakkında</a></p><div class="ks-kis">${K.map(k=>`<button class="ks-p ${k.cls||''}" ${k.at}><span class="ks-yuz">${k.y}</span><b>${esc(k.ad)}</b><small>${esc(k.hal)}</small></button>`).join('')}</div>`;
 T.parentNode.insertBefore(kim,T);
 /* az bina varsa (oyunun başı) eski düzen kalır */
 if(btn.length<=4)return;
 const grup={};btn.forEach(b=>{const s=semtOf(key(b));(grup[s]=grup[s]||[]).push(b);});
 if(UI.semt&&grup[UI.semt]){const S0=SEMT.find(x=>x.k===UI.semt);
  btn.forEach(b=>{b.classList.toggle('ks-yok',semtOf(key(b))!==UI.semt);const bb=b.querySelector(':scope>b'),sm=b.querySelector(':scope>small');if(bb&&!b.querySelector('.ks-m')){const w=document.createElement('span');w.className='ks-m';w.style.cssText='display:flex;flex-direction:column;min-width:0';bb.before(w);w.appendChild(bb);if(sm)w.appendChild(sm);}});
  const ust=document.createElement('div');ust.innerHTML=`<button class="ks-geri" data-ks="geri">‹ Şehir</button><div class="ks-baslik">${S0.ik} ${S0.ad}</div>`;
  T.parentNode.insertBefore(ust,T);kim.remove();return;}
 const sg=document.createElement('div');sg.className='ks-semt';
 sg.innerHTML=SEMT.filter(s=>grup[s.k]).map(s=>{const ad=grup[s.k].map(b=>{const x=b.querySelector('b');return x?x.textContent.trim():'';}).filter(Boolean);
  return `<button class="ks-sb" data-ks="semt" data-k="${s.k}"><i>${s.ik}</i><span><b>${s.ad}</b><small>${esc(ad.slice(0,3).join(', ').toLocaleLowerCase('tr'))}${ad.length>3?'…':''}</small></span></button>`;}).join('');
 T.classList.add('ks-gizli');T.parentNode.insertBefore(sg,T);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{duzenle();}catch(e){if(window.console)console.error('ss167',e);}return r;};
if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ks]');if(!b)return;const t=b.dataset.ks;
 ev.stopImmediatePropagation();ev.preventDefault();
 if(t==='semt'){const k=b.dataset.k;const T=document.querySelector('.sehirtiles');const tek=T?[...T.querySelectorAll('button')].filter(x=>semtOf(x.dataset.b||x.dataset.v||x.dataset.a||'')===k):[];
  if(tek.length===1){tek[0].click();return;}UI.semt=k;render();try{window.scrollTo(0,0);}catch(e){}return;}
 if(t==='geri'){UI.semt=null;render();return;}
 if(t==='bilgi'){const w=b.closest('.win');if(w){w.classList.add('ks-bilgi');const d=w.querySelector('details.sehirbilgi');if(d){d.open=true;try{d.scrollIntoView({block:'nearest'});}catch(e){}}}return;}
 if(t==='yolcu'){try{S.sohbetGun=S.sohbetGun||{};S.sohbetGun[S.sehir]=S.gun;try{kazan('hitabet',4);}catch(e){}let d='';try{d=dedikoduUret();}catch(e){}d=String(d||'Yollar bu ara karışık.').replace(/[“”"]/g,'');S.son={metin:`Kervandan inen bir yolcu yanına oturdu: “${d}”`,chg:[]};kaydet();render();}catch(e){}return;}
 if(t==='bugun'){try{toast('Bugün zaten konuştunuz; yarın yine gel.');}catch(e){}return;}},true);
window.__ss167={SEMT,semtOf};
})();

/* ================= ADIM 168: BİNA EKRANLARI SADE — kısa yazı, katlanır bölümler, küçük sahne =================
   Bannerlord şehir menüsü mantığı: sahne + 2 satır tanıtım + başlıklı bölümler (biri açık, diğerleri kapalı). Sistem silinmez. */
(function(){
if(typeof window==='undefined'||window.__bs168||typeof render!=='function')return;window.__bs168=1;
const CSS=`
.win.bs-on .asahne{height:132px!important;min-height:0!important}
.bs-kis{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;position:relative;cursor:pointer}
.bs-kis::after{content:'devamı';position:absolute;right:0;bottom:0;padding-left:26px;font-size:13px;color:#e8c25a;background:linear-gradient(90deg,rgba(28,18,10,0),#21170e 40%)}
.bs-kis.acik{display:block;-webkit-line-clamp:unset}
.bs-kis.acik::after{content:none}
.win.bs-on>.sec.bs-kat>*:not(h4){display:none!important}
.win.bs-on>.sec>h4.bs-h{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;padding:9px 12px;border-radius:10px;background:linear-gradient(180deg,#3a2218,#22140c);border:1px solid #8a6a2c;color:#f3e2b8}
.win.bs-on>.sec>h4.bs-h::after{content:'▾';color:#e8c25a;font-size:13px;transition:transform .2s}
.win.bs-on>.sec.bs-kat>h4.bs-h::after{transform:rotate(-90deg)}
.win.bs-on>.sec:not(.bs-kat)>h4.bs-h{margin-bottom:8px;border-color:#c99a3c}
.win.bs-on>.sec.bs-kat{padding-top:3px;padding-bottom:3px}
#app .hedefserit{position:relative!important;z-index:35}
`;
if(document.head){const st=document.createElement('style');st.id='bs168';st.textContent=CSS;document.head.appendChild(st);}
const HARIC='.diyalog,.balon,.dbal,.sohbet,.konusma,.ikna,.bubble,button,label,.chip,.mlist,.hkart,.ozan,.siir,blockquote';
function duzenle(){
 try{if(!S||S.ekran!=='oyun'||S.mod!=='sehir'||!S.panel||S.panel==='pazar'||S.konusma||S.sohbet||S.huzur||S.aktif)return;}catch(e){return;}
 const w=document.querySelector('#app .win');if(!w||!w.classList||!w.querySelector||w.classList.contains('bs-on'))return;
 if(!w.querySelector('.asahne'))return; /* yalnız sahneli bina ekranları */
 w.classList.add('bs-on');
 /* uzun yazılar: 2 satır, dokununca açılır */
 w.querySelectorAll('p').forEach(p=>{if(p.closest(HARIC))return;const t=(p.textContent||'').trim();if(t.length>95&&!p.querySelector('button,input,select'))p.classList.add('bs-kis');});
 /* başlıklı bölümler katlanır: ekrana sığmıyorsa biri açık kalır */
 const sec=[...w.children].filter(e=>e.classList.contains('sec')&&e.firstElementChild&&e.firstElementChild.tagName==='H4');
 if(sec.length<2)return;
 const app=document.getElementById('app');const tasar=app&&app.scrollHeight>app.clientHeight+8;
 if(!tasar)return;
 UI.bsAcik=UI.bsAcik||{};const key=S.panel+'|'+(UI.arenaSek||UI.arkaSek||UI.tucSek||UI.hanSek||'');
 let acik=UI.bsAcik[key];if(acik==null||acik>=sec.length)acik=0;
 sec.forEach((s,i)=>{const h=s.firstElementChild;h.classList.add('bs-h');h.dataset.bs=String(i);if(i!==acik)s.classList.add('bs-kat');});
 UI.bsKey=key;}
function haritaHedef(){try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif)return;const app=document.getElementById('app');if(!app||app.querySelector('.hedefserit'))return;
 if(typeof hedefSeritHTML!=='function')return;const h=hedefSeritHTML();if(!h)return;const tb=app.querySelector('#topbar');if(!tb)return;tb.insertAdjacentHTML('beforeend',h.replace('class="hedefserit"','class="hedefserit bs-hh"'));}catch(e){}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{duzenle();haritaHedef();}catch(e){if(window.console)console.error('bs168',e);}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const h=t.closest('h4.bs-h');
 if(h){ev.stopImmediatePropagation();ev.preventDefault();const i=+h.dataset.bs;UI.bsAcik=UI.bsAcik||{};UI.bsAcik[UI.bsKey]=i;
  const w=h.closest('.win');[...w.children].filter(e=>e.classList.contains('sec')&&e.querySelector(':scope>h4.bs-h')).forEach(s=>{s.classList.toggle('bs-kat',s.querySelector(':scope>h4.bs-h')!==h);});
  try{h.scrollIntoView({block:'nearest'});}catch(e){}return;}
 const p=t.closest('p.bs-kis');if(p&&!t.closest('button,a,[data-a],[data-b]')){p.classList.toggle('acik');}},true);
})();

/* ================= ADIM 169: YAŞAYAN HARİTA — gezen kervanlar, lord orduları, yolu kesen çeteler (Bannerlord usulü) =================
   Haritada görünen her şey gerçek: kervanlar ve ordular yollarda her gün ilerler; haritadaki bir çete yolunun üstündeyse seni durdurur,
   sen güçlüysen kaçar. Kervana ya da orduya dokununca bilgi kartı açılır; yakındaysan konuşabilirsin. */
(function(){
if(typeof window==='undefined'||window.__yh169||typeof dunyaHTML!=='function')return;window.__yh169=1;
const f2=n=>(+n).toFixed(2);
/* kendi zar akışı: oyunun rastgele sırasını bozmaz */
let _sd=1234567;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kom=c=>ROADS.filter(r=>r.includes(c)&&!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(r[0],r[1])))).map(r=>r[0]===c?r[1]:r[0]);
const sah=c=>{try{return sahipOf(c);}catch(e){return SEHIR_KULTUR(c);}};
const gun2=(a,b)=>{try{return Math.max(2,gunSayisi(a,b));}catch(e){return 4;}};
const YUK=['ipek','baharat','tuz','kumaş','şarap','kürk','demir','zeytinyağı','halı','buğday','kereste','bakır'];
const N=()=>{S.npc169=S.npc169||{kv:[],or:[],say:0,gor:{}};const D=S.npc169;D.kv=D.kv||[];D.or=D.or||[];D.gor=D.gor||{};return D;};
function yeniKv(){const L=Object.keys(CITIES).filter(c=>kom(c).length);for(let i=0;i<20;i++){const a=L[Math.floor(R()*L.length)],K=kom(a);if(!K.length)continue;const b=K[Math.floor(R()*K.length)];
  const D=N();return {id:'kv'+(++D.say),from:a,to:b,t:R()*0.8,gun:gun2(a,b),kul:sah(a),sayi:8+Math.floor(R()*20),yuk:YUK[Math.floor(R()*YUK.length)]};}return null;}
function yeniOrdu(k){const L=Object.keys(CITIES).filter(c=>sah(c)===k&&kom(c).length);if(!L.length)return null;const a=L[Math.floor(R()*L.length)],K=kom(a);const ic=K.filter(c=>sah(c)===k),b=(ic.length?ic:K)[Math.floor(R()*(ic.length?ic:K).length)];
 const D=N();let lord='';try{lord=(CITY_EK[a]||{}).lord||'';}catch(e){}const buyuk=['osm','mos','alm','saf','leh'].includes(k);
 return {id:'or'+(++D.say),from:a,to:b,t:R()*0.8,gun:gun2(a,b),kul:k,ev:a,lord,sayi:(buyuk?160:90)+Math.floor(R()*(buyuk?240:120))};}
function kur(){const D=N();if(D.kur)return;D.kur=1;for(let i=0;i<12;i++){const k=yeniKv();if(k)D.kv.push(k);}
 Object.keys(KUL_AD).forEach(k=>{const n=['osm','mos','alm','saf','leh'].includes(k)?2:1;for(let i=0;i<n;i++){const o=yeniOrdu(k);if(o)D.or.push(o);}});}
const xy=p=>{const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return {x:0,y:0};return {x:A.x+(B.x-A.x)*p.t,y:A.y+(B.y-A.y)*p.t};};
function ilerle(p,ordu){p.t+=1/p.gun;if(p.t<1)return;const a=p.to;let K=kom(a);if(ordu){const ic=K.filter(c=>sah(c)===p.kul);if(ic.length&&R()<0.8)K=ic;}
 K=K.filter(c=>c!==p.from).length?K.filter(c=>c!==p.from):K;const b=K[Math.floor(R()*K.length)]||p.from;p.from=a;p.to=b;p.t=0;p.gun=gun2(a,b);if(!ordu){p.kul=sah(a);p.yuk=YUK[Math.floor(R()*YUK.length)];}}
function gunluk(){if(!S||S.ekran!=='oyun')return;kur();const D=N();D.kv.forEach(p=>ilerle(p,false));D.or.forEach(p=>ilerle(p,true));kaydir();}
/* görünen simgeleri yerinde kaydır (yeniden çizmeden): yolculuk sırasında da hareket eder */
function kaydir(){try{if(!document.querySelector)return;const D=N();[...D.kv,...D.or].forEach(p=>{const e=document.getElementById('np_'+p.id);if(!e)return;const P=xy(p);e.setAttribute('transform',`translate(${f2(P.x)} ${f2(P.y)}) scale(${p.id.startsWith('or')?1.5:1.35})`);});}catch(e){}}
/* simgeler */
const kvSim=p=>{const r=KUL_RENK[p.kul]||'#c9a24a';return `<rect x="-2.1" y="-.9" width="3.2" height="1.6" rx=".5" fill="#6a4a26" stroke="#1a0e04" stroke-width=".18"/><circle cx="-1.4" cy=".9" r=".45" fill="#2a1a10"/><circle cx=".4" cy=".9" r=".45" fill="#2a1a10"/><path d="M1.2 .2 Q2 -.4 2.3 -1.1" stroke="#3a2a18" stroke-width=".35" fill="none"/><circle cx="2.4" cy="-1.3" r=".45" fill="#8a6a3a"/><path d="M-.5 -.9 V-2.9" stroke="#2a1a0e" stroke-width=".16"/><path d="M-.5 -2.9 h1.4 l-.4 .45 l.4 .45 h-1.4z" fill="${r}"/>`;};
const orSim=p=>{const r=KUL_RENK[p.kul]||'#c0281e';return `<ellipse cx="0" cy="1.3" rx="3" ry=".7" fill="#1a0e04" opacity=".35"/>${[-1.6,-.5,.6,1.7].map((dx,i)=>`<rect x="${dx-.35}" y="${-.2+(i%2)*.25}" width=".7" height="1.3" rx=".25" fill="#2a1a10"/><circle cx="${dx}" cy="${-.6+(i%2)*.25}" r=".33" fill="#c8a080"/>`).join('')}<path d="M-2.4 1 V-3.6" stroke="#2a1a0e" stroke-width=".2"/><path d="M-2.4 -3.6 h2.6 v1.7 h-2.6z" fill="${r}" stroke="#f2d48a" stroke-width=".14"/>`;};
function katman(lv){kur();const D=N();let s='<g class="np169">';
 D.kv.forEach(p=>{const P=xy(p);s+=`<g id="np_${p.id}" data-np="${p.id}" transform="translate(${f2(P.x)} ${f2(P.y)}) scale(1.35)" style="cursor:pointer">${kvSim(p)}<circle r="3.4" fill="transparent"/></g>`;});
 D.or.forEach(p=>{const P=xy(p);s+=`<g id="np_${p.id}" data-np="${p.id}" transform="translate(${f2(P.x)} ${f2(P.y)}) scale(1.5)" style="cursor:pointer">${orSim(p)}<circle r="3.6" fill="transparent"/></g>`;});
 if(lv<2&&typeof ceteSimge==='function')(S.ceteler||[]).filter(C=>!C.olu).forEach(C=>{s+=`<g data-y="${C.id}" style="cursor:pointer">${ceteSimge({x:C.x,y:C.y,sayi:C.sayi})}</g>`;});
 return s+'</g>';}
/* eski süs orduları (şehir çevresinde dönen) yerine gerçekten yürüyen ordular var */
if(typeof ordularSVG==='function'){ordularSVG=function(){return '';};}
const _dh=dunyaHTML;dunyaHTML=function(){let h=_dh.apply(this,arguments);try{const m=h.match(/harkap lv(\d)/);const lv=m?+m[1]:1;if(h.indexOf('<!--S1-->')>=0)h=h.replace('<!--S1-->',katman(lv)+'<!--S1-->');}catch(e){if(window.console)console.error('yh169',e);}return h;};
if(typeof gunIsle==='function'){const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();}catch(e){}return r;};}
/* yolculukta: haritadaki çete yolunun üstündeyse seni durdurur; sen çok güçlüysen kaçar */
let kacmaUyari=0;
if(typeof adim==='function'){const _a=adim;adim=function(){try{const a=S&&S.aktif;if(a&&a.tur==='yol'&&!a.durdu&&!a.deniz&&!S.enc&&typeof yolXY==='function'){const P=yolXY(a);a.cg=a.cg||{};
  const ord=(typeof orduSay==='function'?orduSay():0);
  const C=(S.ceteler||[]).find(C=>!C.olu&&!a.cg[C.id]&&a.yer!==C.id&&Math.hypot(C.x-P.x,C.y-P.y)<3.2);
  if(C){a.cg[C.id]=1;
   if(ord>=10&&C.sayi<ord*0.45){if(Date.now()-kacmaUyari>4000){kacmaUyari=Date.now();try{toast(`🏴 ${C.ad} çetesi ordunu görünce dağlara kaçtı.`);}catch(e){}}}
   else{S.enc={tip:'haydut',ad:C.ad,sayi:C.sayi,metin:`Haritada gördüğün ${C.ad} çetesi yolunu kesti; ${C.sayi} adam etrafını sardı. "Kesene bakalım yolcu!"`};S.encCete=C.id;try{izKazan();}catch(e){}
    a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();return;}}}}catch(e){}
 return _a.apply(this,arguments);};}
/* çete savaşı kazanılınca haritadan silinir */
const _r=render;render=function(){try{if(S&&S.encCete){if(S.savas&&S.savas.sonuc==='zafer'){if(typeof ceteSil==='function')ceteSil(S.encCete);S.encCete=null;}else if(!S.enc&&!S.savas&&!S.esirSecim&&!S.ikna)S.encCete=null;}}catch(e){}return _r.apply(this,arguments);};
/* bilgi kartı */
const CSS=`#np169k{position:fixed;inset:0;z-index:9500;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,4,2,.45);padding:0 10px calc(78px + env(safe-area-inset-bottom,0px))}
#np169k .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 -6px 22px rgba(0,0,0,.6)}
#np169k h4{margin:0 0 2px;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:17px}
#np169k .a{font-size:13px;color:#d8c49a;margin:0 0 8px;line-height:1.35}
#np169k .b{display:flex;flex-direction:column;gap:7px}
#np169k .b button{padding:10px;border-radius:10px;border:1px solid #9a7432;background:linear-gradient(180deg,#6e121c,#3e080e);color:#f8e9c4;font:inherit;font-size:15px}
#np169k .b button.k2{background:rgba(0,0,0,.3)}`;
if(document.head){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);}
const ben=()=>{const a=S.aktif;if(a&&a.tur==='yol'&&typeof yolXY==='function')return yolXY(a);return CITIES[S.sehir]||{x:0,y:0};};
const yakinSehirAd=P=>{let en=null,d=1e9;Object.keys(CITIES).forEach(c=>{const q=CITIES[c],e=Math.hypot(q.x-P.x,q.y-P.y);if(e<d){d=e;en=c;}});return en;};
function kartAc(id){const D=N();const p=D.kv.find(x=>x.id===id)||D.or.find(x=>x.id===id);if(!p)return;const ordu=id.startsWith('or');
 const P=xy(p),B=ben(),uz=Math.hypot(P.x-B.x,P.y-B.y),yakin=uz<=11&&!(S.aktif&&!S.aktif.durdu);
 const A=CITIES[p.from].ad,Bc=CITIES[p.to].ad,dev=KUL_AD[p.kul]||'';
 let bas,alt,btn='';
 if(ordu){bas=`⚔ ${p.lord?esc(p.lord)+' · ':''}${esc(dev)} ordusu`;alt=`Yaklaşık ${p.sayi} asker. ${esc(ekle(A,'den'))} ${esc(ekle(Bc,'ye'))} yürüyor.`;
  if(yakin){const son=D.gor[id];btn+=son!=null&&S.gun-son<10?`<button class="k2" data-np2="kapat">Bugünlerde zaten selamlaştınız</button>`:`<button data-np2="selam" data-id="${id}">🙇 Lorda selam ver, haber al</button>`;}
 }else{bas=`🐪 ${esc(dev)} kervanı`;alt=`${p.sayi} katır ve muhafız, yükü ${esc(p.yuk)}. ${esc(ekle(A,'den'))} ${esc(ekle(Bc,'ye'))} gidiyor.`;
  if(yakin){const son=D.gor[id];btn+=son!=null&&S.gun-son<7?`<button class="k2" data-np2="kapat">Kervancıyla bu hafta konuştun</button>`:`<button data-np2="kervan" data-id="${id}">🗣 Kervancıyla konuş, haber al</button>`;}}
 if(!yakin){const yc=yakinSehirAd(P);alt+=` Senden uzakta; en yakın şehir ${esc(CITIES[yc].ad)}.`;if(!S.aktif&&yc!==S.sehir)btn+=`<button data-np2="git" data-c="${yc}">🧭 ${esc(ekle(CITIES[yc].ad,'ye'))} doğru yol al</button>`;}
 btn+=`<button class="k2" data-np2="kapat">Kapat</button>`;
 kapat();const d=document.createElement('div');d.id='np169k';d.innerHTML=`<div class="k"><h4>${bas}</h4><p class="a">${alt}</p><div class="b">${btn}</div></div>`;document.body.appendChild(d);}
function kapat(){const e=document.getElementById('np169k');if(e)e.remove();}
function sonuc(m){S.son={metin:m,chg:[],_ks:true};kaydet();render();}
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const g=t.closest('[data-np]');if(g&&S&&S.mod==='dunya'){ev.stopImmediatePropagation();ev.preventDefault();kartAc(g.dataset.np);return;}
 const b=t.closest('[data-np2]');if(b){ev.stopImmediatePropagation();ev.preventDefault();const k=b.dataset.np2,D=N();
  if(k==='kapat'){kapat();if(t.id==='np169k')kapat();return;}
  if(k==='git'){kapat();S.hedef=b.dataset.c;S.hedefYer=null;kaydet();render();return;}
  if(k==='kervan'){const p=D.kv.find(x=>x.id===b.dataset.id);kapat();if(!p)return;D.gor[p.id]=S.gun;try{kazan('hitabet',3);}catch(e){}
   let hb='';try{hb=dedikoduUret();}catch(e){}sonuc(`Kervancı ${ekle(CITIES[p.to].ad,'ye')} ${p.yuk} götürdüklerini anlattı. ${hb?'Yolda duyduklarını da anlattı: '+hb:''}`);return;}
  if(k==='selam'){const p=D.or.find(x=>x.id===b.dataset.id);kapat();if(!p)return;D.gor[p.id]=S.gun;try{S.lordIliski=S.lordIliski||{};S.lordIliski[p.ev]=Math.min(100,(S.lordIliski[p.ev]||0)+2);kazan('hitabet',2);}catch(e){}
   let hb='';try{hb=dedikoduUret();}catch(e){}sonuc(`${p.lord||'Komutan'} atının üstünden başıyla selamını aldı; ilişkiniz biraz ısındı. Yanındaki sancaktar anlattı: ${hb||'yollar bu ara karışık.'}`);return;}}
 if(t.id==='np169k'){kapat();}},true);
window.__yh169={N,kur,gunluk,xy,kartAc};
})();

/* ================= ADIM 170: NAM MERDİVENİ — sıradaki basamağa ilerleme çubuğu, basamak atlayınca açılanlar kartı (Bannerlord klan basamakları gibi) ================= */
(function(){
if(typeof window==='undefined'||window.__nm170||typeof NAM==='undefined'||typeof render!=='function')return;window.__nm170=1;
/* her basamağın açtıkları — oyundaki gerçek şartlardan derlendi */
const ACAR=[
 ['En fazla 10 adamlık bir ordu','Handa iş, arena, arka sokak'],
 ['Lord huzuruna çıkabilirsin','Bir beye paralı asker olabilirsin','Kervan kurabilirsin (2 kervan)','Banka hesabı','Ordu sınırı 25'],
 ['Tımarlı sipahi olabilirsin (lordla ilişki 30)','Şehir kuşatabilirsin (en az 50 asker)','Kendi bankanı açabilirsin','25+ askerin varsa küçük çeteler sana yaklaşmaz','Lord kızlarıyla evlilik ve haremlik','Ordu sınırı 50 · 3 kervan'],
 ['Zeamet sahibi olabilirsin (lordla ilişki 60)','Yeniçeri ve seçkin asker alabilirsin','Ordu sınırı 100 · 4 kervan'],
 ['Sadrazamlık yolu açılır (siyaset 500, lordla ilişki 80, 3 vakıf)','Ordu sınırı 200 · 5 kervan'],
 ['Adın destan olur; ordu sınırı 500 · 6 kervan']];
const IK=['🕯','🗡','⚜','🛡','👑','🌟'];
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ilerleme(){const t=nam(),i=S.itibar||0;if(t>=NAM.length-1)return {t,yuzde:100,kalan:0,son:true};
 const a=NAM[t].i,b=NAM[t+1].i;return {t,yuzde:Math.max(0,Math.min(100,Math.round((i-a)/(b-a)*100))),kalan:Math.max(0,b-i),son:false};}
const CSS=`
.hud .hi.nm170{position:relative;padding-bottom:5px!important;cursor:pointer}
.hud .hi.nm170 .nmb{position:absolute;left:8px;right:8px;bottom:2px;height:3px;border-radius:2px;background:rgba(0,0,0,.45);overflow:hidden}
.hud .hi.nm170 .nmb i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#f6dc9a)}
#nm170{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.6);padding:14px}
#nm170 .k{width:100%;max-width:400px;max-height:86vh;overflow:auto;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7)}
#nm170 h4{margin:0 0 8px;text-align:center;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:17px;letter-spacing:1px}
#nm170 .bs{display:flex;gap:10px;align-items:flex-start;padding:8px 6px;border-top:1px solid rgba(201,154,60,.25)}
#nm170 .bs .ik{font-size:22px;width:34px;text-align:center;flex:none}
#nm170 .bs b{font-family:'Cinzel',Georgia,serif;font-size:15px;color:#f6dc9a}
#nm170 .bs small{display:block;font-size:11px;color:#cdb68a}
#nm170 .bs ul{margin:3px 0 0;padding-left:16px;font-size:13px;line-height:1.35}
#nm170 .bs.gecti{opacity:.55}
#nm170 .bs.simdi{background:rgba(201,154,60,.12);border-radius:10px;border:1px solid #c99a3c}
#nm170 .bs.kilit ul{color:#bfae8c}
#nm170 .cub{height:6px;border-radius:3px;background:rgba(0,0,0,.45);margin:5px 0 2px;overflow:hidden}
#nm170 .cub i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#f6dc9a)}
#nm170 .tm{margin-top:10px;width:100%;padding:11px;border:0;border-radius:10px;background:linear-gradient(180deg,#a82432,#5a0f18);color:#f8e9c4;font:inherit;font-size:15px;border:1px solid #c99a3c}
#nm170 .yeni{text-align:center;padding:4px 0 6px}
#nm170 .yeni .ik2{font-size:46px;line-height:1.1}
#nm170 .yeni b{display:block;font-family:'Cinzel',Georgia,serif;font-size:19px;color:#f6dc9a;margin-top:4px}
#nm170 .yeni p{margin:4px 0 0;font-size:13px;color:#d8c49a}
#nm170 .acilan{margin:8px 0 0;padding:0;list-style:none}
#nm170 .acilan li{padding:7px 10px;margin:5px 0;border-radius:9px;background:rgba(0,0,0,.28);border:1px solid rgba(201,154,60,.35);font-size:15px}
#nm170 .acilan li::before{content:'✦ ';color:#e8c25a}`;
if(document.head){const st=document.createElement('style');st.id='nm170css';st.textContent=CSS;document.head.appendChild(st);}
function kapat(){const e=document.getElementById('nm170');if(e)e.remove();}
function ac(ic){kapat();const d=document.createElement('div');d.id='nm170';d.innerHTML=`<div class="k">${ic}<button class="tm" data-nm="kapat">Tamam</button></div>`;document.body.appendChild(d);}
function merdiven(){const P=ilerleme();let h=`<h4>⭐ NAM MERDİVENİ</h4>`;
 NAM.forEach((N,i)=>{const cls=i<P.t?'gecti':i===P.t?'simdi':'kilit';
  const alt=i<P.t?'geçtin':i===P.t?(P.son?'en yüksek basamak':`sıradaki basamağa ${fm(P.kalan)} nam`):`${fm(N.i)} nam gerekir`;
  h+=`<div class="bs ${cls}"><span class="ik">${i<P.t?'✓':IK[i]}</span><div style="flex:1;min-width:0"><b>${esc(N.ad)}</b><small>${alt}</small>${i===P.t&&!P.son?`<div class="cub"><i style="width:${P.yuzde}%"></i></div>`:''}<ul>${(ACAR[i]||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`;});
 h+=`<p style="font-size:13px;color:#cdb68a;margin:8px 4px 0">Nam; savaş kazanmak, turnuva, görev, cömertlik ve büyük işlerle artar. Hiç azalmaz.</p>`;
 ac(h);}
function terfi(t){const N=NAM[t];ac(`<div class="yeni"><div class="ik2">${IK[t]}</div><b>Artık ${esc(N.ad)}${/[eiöü][^aeıioöuü]*$/i.test(N.ad)?'sin':'sın'}</b><p>Adın şehirlerde anılıyor. Bu basamakla açılanlar:</p></div><ul class="acilan">${(ACAR[t]||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);}
function hudSus(){try{const H=document.querySelector('#hud');if(!H)return;const ch=[...H.querySelectorAll('.hi')].find(e=>/⭐/.test(e.textContent));if(!ch||ch.classList.contains('nm170'))return;
  const P=ilerleme();ch.classList.add('nm170');ch.setAttribute('data-nm','ac');ch.insertAdjacentHTML('beforeend',`<span class="nmb"><i style="width:${P.son?100:P.yuzde}%"></i></span>`);}catch(e){}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&document.querySelector){
  const t=nam();if(S.namT170==null)S.namT170=t;
  else if(t>S.namT170&&!S.savas&&!S.duello&&!S.konusma&&!S.sohbet&&!S.enc&&!S.huzur&&!S.dugun&&!S.parsomen&&!document.getElementById('sinema')){S.namT170=t;try{kaydet();}catch(e){}setTimeout(()=>terfi(t),350);}
  hudSus();}}catch(e){}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;const b=t.closest('[data-nm]');
 if(b){ev.stopImmediatePropagation();ev.preventDefault();if(b.dataset.nm==='ac')merdiven();else kapat();return;}
 if(t.id==='nm170')kapat();},true);
window.__nm170={merdiven,terfi,ilerleme,ACAR};
})();

/* ================= ADIM 171: YETENEK SEÇİMLERİ — bir yetenek 100, 300 ve 600'e ulaşınca iki yoldan birini seçersin (Bannerlord perkleri gibi) =================
   Her yetenekte iki yol var (A/B). Her basamakta birini seçersin; aynı yolu tekrar seçmek etkisini katlar. Etkiler oyunun gerçek hesaplarına bağlıdır. */
(function(){
if(typeof window==='undefined'||window.__pk171||typeof render!=='function')return;window.__pk171=1;
const ESIK=[100,300,600];
const AD={dovus:'Dövüş',binicilik:'Binicilik',ticaret:'Ticaret',zanaat:'Zanaat',bilgi:'Bilgi',hitabet:'Hitabet',izsurme:'İz sürme',siyaset:'Siyaset',taktik:'Taktik',iase:'İaşe',muhendis:'Mühendislik',hekimlik:'Hekimlik'};
const IK={dovus:'⚔',binicilik:'🐎',ticaret:'⚖',zanaat:'⚒',bilgi:'📜',hitabet:'🗣',izsurme:'👣',siyaset:'🏛',taktik:'♟',iase:'🍞',muhendis:'🏗',hekimlik:'⚕'};
const P={
 dovus:{A:['Ağır darbe','Düelloda rakibi devirmek için 1 vuruş daha az gerekir.'],B:['Sağlam duruş','Düelloda aldığın hasar %12 azalır.']},
 binicilik:{A:['Uzun yol','Yolculuklar %8 daha kısa sürer.'],B:['Akıncı','Yol giderlerin %12 azalır.']},
 ticaret:{A:['Pazarlıkçı','Pazarda aldığın malın parasının %4\'ü cebine geri döner.'],B:['Çok satan','Pazarda sattığın mallardan %4 fazla kazanırsın.']},
 zanaat:{A:['Usta eli','Dövdüğün silahların kalitesi +4.'],B:['Gündelikçi','Ustanın yanında çalışınca %25 fazla gündelik alırsın.']},
 bilgi:{A:['Meraklı','Bütün yeteneklerin %6 daha hızlı gelişir.'],B:['Bilge','Hitabet ve siyaset %15 daha hızlı gelişir.']},
 hitabet:{A:['Tatlı dil','Lordlarla ilişkin artarken %15 fazla artar.'],B:['Gönül çelen','Kadınların gönlü artarken %15 fazla artar.']},
 izsurme:{A:['Yol bilir','Yolda rastgele olayla karşılaşma ihtimali %15 azalır.'],B:['Pusucu','Haritadaki çetelerle savaşta düşman %8 az olur.']},
 siyaset:{A:['Vergi bilir','İltizam (vergi) gelirin %10 artar.'],B:['Nüfuz','Kazandığın nam %8 artar.']},
 taktik:{A:['Pusu kurucu','Her savaşta düşman %6 az olur.'],B:['Komutan','Ordu sınırın %8 artar.']},
 iase:{A:['Tutumlu','Günlük giderin %8 azalır.'],B:['Levazımcı','Ordu sınırın 5 asker artar.']},
 muhendis:{A:['Mancınıkçı','Kuşatmada surlara verdiğin hasar %20 artar.'],B:['Sabırlı kuşatma','Kuşatmada düşman garnizonu her gün %3 erir.']},
 hekimlik:{A:['Yara sarıcı','Her gün canın 3 yenilenir.'],B:['Hekim çadırı','Düelloya %10 fazla canla başlarsın.']}};
const K=()=>{S.perk171=S.perk171||{};return S.perk171;};
const lv=(k,y)=>{try{return (K()[k]||[]).filter(x=>x===y).length;}catch(e){return 0;}};
window.__pkLv=lv;
/* ---- etkiler ---- */
const sar=(ad,yeni)=>{try{const f=(0,eval)(ad);if(typeof f!=='function')return;(0,eval)(ad+'=window.__pkTmp');}catch(e){}};
function bagla(ad,fab){try{const f=(0,eval)('typeof '+ad+'==="function"?'+ad+':null');if(!f)return;window.__pkTmp=fab(f);(0,eval)(ad+'=window.__pkTmp');}catch(e){}}
bagla('vurusGerek',f=>function(){const r=f.apply(this,arguments);return Math.max(3,r-lv('dovus','A'));});
bagla('duelloBaslat',f=>function(o){try{if(o&&o.hasar)o=Object.assign({},o,{hasar:Math.round(o.hasar*(1-0.12*lv('dovus','B')))});}catch(e){}const r=f.call(this,o);try{const n=lv('hekimlik','B');if(n&&S.duello){const e=Math.round(S.duello.canMax*0.1*n);S.duello.can+=e;S.duello.canMax+=e;}}catch(e){}return r;});
bagla('yolBilgi',f=>function(){const r=f.apply(this,arguments);try{if(r){const a=lv('binicilik','A'),b=lv('binicilik','B');if(a&&r.g)r.g=Math.max(1,Math.round(r.g*(1-0.08*a)));if(b&&r.gider)r.gider=Math.round(r.gider*(1-0.12*b));}}catch(e){}return r;});
const paraFark=(f,oran)=>function(){const p0=S.para;const r=f.apply(this,arguments);try{const o=oran();if(o){const d=S.para-p0;if(d!==0)S.para+=Math.round(Math.abs(d)*o);}}catch(e){}return r;};
bagla('al',f=>paraFark(f,()=>0.04*lv('ticaret','A')));
bagla('sat',f=>paraFark(f,()=>0.04*lv('ticaret','B')));
bagla('silahKalite',f=>function(){const r=f.apply(this,arguments);return Math.min(100,r+4*lv('zanaat','A'));});
bagla('gundelik',f=>function(){const r=f.apply(this,arguments);return Math.round(r*(1+0.25*lv('zanaat','B')));});
bagla('kazan',f=>function(k,t){let m=1+0.06*lv('bilgi','A');if(k==='hitabet'||k==='siyaset')m+=0.15*lv('bilgi','B');return f.call(this,k,typeof t==='number'?t*m:t);});
bagla('itibarEkle',f=>function(n){return f.call(this,n>0?n*(1+0.08*lv('siyaset','B')):n);});
bagla('iltizamGun',f=>paraFark(f,()=>0.10*lv('siyaset','A')));
bagla('gunlukGider',f=>function(){const r=f.apply(this,arguments);return Math.round(r*(1-0.08*lv('iase','A')));});
bagla('savasBaslat',f=>function(d){try{let m=1-0.06*lv('taktik','A');if(S.encCete)m*=1-0.08*lv('izsurme','B');if(d&&d.sayi&&m<1)d=Object.assign({},d,{sayi:Math.max(1,Math.round(d.sayi*m))});}catch(e){}return f.call(this,d);});
bagla('karsilasma',f=>function(){const r=f.apply(this,arguments);try{const n=lv('izsurme','A');if(r&&n&&S.enc&&!S.enc.intikam&&Math.random()<0.15*n){S.enc=null;S.misillemeSavas=false;return false;}}catch(e){}return r;});
bagla('kusHucum',f=>function(){const K2=S.kusatma,s0=K2?K2.sur:null;const r=f.apply(this,arguments);try{const n=lv('muhendis','A');if(n&&S.kusatma&&s0!=null&&S.kusatma.sur<s0)S.kusatma.sur=Math.max(0,Math.round(S.kusatma.sur-(s0-S.kusatma.sur)*0.2*n));}catch(e){}return r;});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{const a=lv('hekimlik','A');if(a&&S.can!=null&&S.can<100)S.can=Math.min(100,S.can+3*a);const b=lv('muhendis','B');if(b&&S.kusatma&&S.kusatma.garnizon>1)S.kusatma.garnizon=Math.max(1,Math.round(S.kusatma.garnizon*(1-0.03*b)));}catch(e){}return r;});
window.__pkCap=()=>{try{return Math.round(NAM[nam()].cap*0.08*lv('taktik','B'))+5*lv('iase','B');}catch(e){return 0;}};
/* ilişki ve gönül artışları: değişimi izleyip artışı büyüt */
let iz=null;
function iliskiIzle(){try{const a=lv('hitabet','A'),b=lv('hitabet','B');const L=S.lordIliski||{},G={};(S.kisiler||[]).forEach(k=>G[k.id]=k.gonul||0);
 if(iz&&(a||b)){if(a)Object.keys(L).forEach(c=>{const d=(L[c]||0)-(iz.L[c]||0);if(d>=2)L[c]=Math.min(100,L[c]+Math.max(1,Math.round(d*0.15*a)));});
  if(b)(S.kisiler||[]).forEach(k=>{const d=(k.gonul||0)-(iz.G[k.id]||0);if(d>=2){k.gonul=Math.min(100,k.gonul+Math.max(1,Math.round(d*0.15*b)));}});}
 const L2={};Object.keys(S.lordIliski||{}).forEach(c=>L2[c]=S.lordIliski[c]);const G2={};(S.kisiler||[]).forEach(k=>G2[k.id]=k.gonul||0);iz={L:L2,G:G2};}catch(e){}}
/* ---- seçim kartı ---- */
function bekleyen(){if(!S||!S.beceri)return null;for(const k of Object.keys(P)){const v=S.beceri[k]||0,ul=ESIK.filter(e=>v>=e).length,sec=(K()[k]||[]).length;if(sec<ul)return {k,esik:ESIK[sec]};}return null;}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CSS=`#pk171{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.66);padding:14px}
#pk171 .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:14px;color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7);text-align:center}
#pk171 .ik{font-size:42px;line-height:1.1}
#pk171 h4{margin:4px 0 2px;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:19px}
#pk171 p{margin:0 0 10px;font-size:13px;color:#d8c49a}
#pk171 button{display:block;width:100%;text-align:left;margin:8px 0 0;padding:12px;border-radius:12px;border:1px solid #c99a3c;background:linear-gradient(180deg,#6e121c,#3e080e);color:#f8e9c4;font:inherit}
#pk171 button b{display:block;font-family:'Cinzel',Georgia,serif;font-size:17px;color:#f6dc9a}
#pk171 button small{display:block;font-size:13px;line-height:1.35;margin-top:2px;color:#f3e6c6}
#pk171 button em{font-style:normal;font-size:11px;color:#e8c25a}
.pk-liste{margin:10px 4px 0;font-size:13px;color:#e6d4ae}
.pk-liste b{color:#f6dc9a}`;
if(document.head){const st=document.createElement('style');st.id='pk171css';st.textContent=CSS;document.head.appendChild(st);}
function kartGoster(){const B=bekleyen();if(!B||document.getElementById('pk171'))return;const k=B.k,T=P[k];
 const sec=y=>{const n=lv(k,y);return `<button data-pk="${y}" data-k="${k}"><b>${esc(T[y][0])}${n?` <em>(${n+1}. kez: etkisi katlanır)</em>`:''}</b><small>${esc(T[y][1])}</small></button>`;};
 const d=document.createElement('div');d.id='pk171';d.innerHTML=`<div class="k"><div class="ik">${IK[k]}</div><h4>${AD[k]} ${B.esik}'e ulaştı</h4><p>Ustalığın bir yol ayrımına geldi. Birini seç; bu seçim kalıcıdır.</p>${sec('A')}${sec('B')}</div>`;document.body.appendChild(d);}
const engel=()=>S.savas||S.duello||S.konusma||S.sohbet||S.enc||S.huzur||S.dugun||S.parsomen||S.ikna||S.tanis||S.hanciKonus||(S.aktif&&!S.aktif.durdu)||document.getElementById('sinema')||document.getElementById('nm170')||document.getElementById('sonkart');
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&document.body&&document.querySelector){iliskiIzle();if(!engel()&&bekleyen())setTimeout(()=>{try{if(!engel())kartGoster();}catch(e){}},500);}}catch(e){}return r;};
if(document.body)document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;const b=t.closest('[data-pk]');if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();
 const k=b.dataset.k,y=b.dataset.pk;K()[k]=K()[k]||[];const B=bekleyen();if(!B||B.k!==k)return;K()[k].push(y);const e=document.getElementById('pk171');if(e)e.remove();
 try{toast(`${IK[k]} ${P[k][y][0]} seçildi.`);}catch(x){}try{kaydet();}catch(x){}render();},true);
/* nam merdiveni ekranının altına seçimlerin listesi */
try{if(window.__nm170){const m0=window.__nm170.merdiven;window.__nm170.merdiven=function(){m0.apply(this,arguments);try{const k=document.querySelector('#nm170 .k');const L=Object.keys(K()).filter(x=>(K()[x]||[]).length);if(k&&L.length){const h=`<div class="pk-liste"><b>🎖 Yetenek seçimlerin:</b> ${L.map(x=>`${IK[x]} ${AD[x]}: ${['A','B'].filter(y=>lv(x,y)).map(y=>P[x][y][0]+(lv(x,y)>1?' ×'+lv(x,y):'')).join(', ')}`).join(' · ')}</div>`;k.querySelector('.tm').insertAdjacentHTML('beforebegin',h);}}catch(e){}};}}catch(e){}
window.__pk171={P,lv,bekleyen,kartGoster};
})();

/* ================= ADIM 172: DÜNYAYA BAĞLI GÖREVLER — görevin hedefi haritada gerçekten durur =================
   • Haydut görevi: kabul edince o yolda gerçek bir çete belirir (altın halkalı). Onu yenince görev biter.
   • Kervan koruma (yeni): bir tüccarın kervanını komşu şehre götürürsün; kervan haritada seninle yürür, yolda baskın gelir.
   • Haritada görev hedefleri altın ünlemle işaretli. */
(function(){
if(typeof window==='undefined'||window.__dg172||typeof isUret!=='function')return;window.__dg172=1;
const f2=n=>(+n).toFixed(2);
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__dgTmp=fab(f);try{(0,eval)(ad+'=window.__dgTmp');}catch(e){}}
let _sd=987654;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
/* ---- görev üretimi: kervan koruma eklenir ---- */
bagla('isUret',f=>function(c){const l=f.apply(this,arguments);try{const K=komsular(c).filter(k=>!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(c,k)))&&!(typeof denizOran==='function'&&denizOran(CITIES[c],CITIES[k])>=0.25));
 if(K.length){const k=K[Math.floor(R()*K.length)],gs=gunSayisi(c,k),veren=rnd(kulIsim(c).t),sayi=Math.max(10+Math.floor(R()*16),Math.round((typeof orduSay==='function'?orduSay():10)*0.6));
  l.push({id:'g'+S.gun+'_kv'+Math.floor(R()*1e6),tur:'kervan',veren:veren+' (tüccar)',sehir:c,hedef:k,sayi,odul:60+gs*12+Math.floor(R()*40),itibar:25,sure:gs*2+6,metin:`${ekle(CITIES[k].ad,'ye')} gidecek kervanımı koru; birlikte yola çıkalım. Yolda baskın olabilir.`});}}catch(e){}return l;});
/* ---- haydut görevi alınınca yolda gerçek çete ---- */
function ceteKur(g){try{const A=CITIES[g.yol[0]],B=CITIES[g.yol[1]];if(!A||!B)return;for(let i=0;i<6;i++){const t=0.35+R()*0.3,yan=(R()-0.5)*2.4,dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1;
  const x=A.x+dx*t-dy/L*yan,y=A.y+dy*t+dx/L*yan;if(typeof denizde==='function'&&denizde(x,y))continue;
  const id='cete_g'+(S.ceteSay=(S.ceteSay||0)+1);S.ceteler=S.ceteler||[];S.ceteler.push({id,c:g.yol[0],x:+x.toFixed(2),y:+y.toFixed(2),sayi:g.sayi,ad:rnd(haydutAdlar()),dog:S.gun,omur:(g.sure||25)+10,gorev:g.id});g.cete=id;if(typeof ceteSenkron==='function')ceteSenkron();return;}}catch(e){}}
bagla('gorevKabul',f=>function(id){const r=f.apply(this,arguments);try{const g=(S.gorevler||[]).find(x=>x.id===id);if(g&&g.tur==='haydut'&&!g.cete){ceteKur(g);g.metin=g.metin.replace('Yolda karşına çıkacaklar.','Çete haritada işaretli; yolda karşına çıkacaklar.');}}catch(e){}return r;});
/* görev bitince çetesi de dağılır; çete yenilince görev biter */
bagla('gorevBitir',f=>function(g){const r=f.apply(this,arguments);try{if(g&&g.cete&&typeof ceteSil==='function'){const C=(S.ceteler||[]).find(x=>x.id===g.cete);if(C&&!C.olu)ceteSil(g.cete);}}catch(e){}return r;});
bagla('ceteSil',f=>function(id){const C=(S.ceteler||[]).find(x=>x.id===id);const r=f.apply(this,arguments);try{if(C&&C.gorev){const g=(S.gorevler||[]).find(x=>x.id===C.gorev);if(g){const m=gorevBitir(g,`${g.veren} için ${C.ad} çetesini dağıttın.`);setTimeout(()=>{try{toast('📜 '+m.slice(0,120));}catch(e){}},600);}}}catch(e){}return r;});
/* ---- kervan koruma: yolculuk ---- */
const kvGorev=a=>a&&a.tur==='yol'&&(S.gorevler||[]).find(g=>g.tur==='kervan'&&g.sehir===a.from&&g.hedef===a.to&&!a.yer);
bagla('adim',f=>function(){try{const a=S&&S.aktif;if(a&&!a.durdu){const g=kvGorev(a);if(g&&!a.deniz){a.kvg=g.id;if(!a.kvBaskin&&a.p>=0.45){a.kvBaskin=1;const ad=rnd(haydutAdlar());
   S.enc={tip:'haydut',ad,sayi:g.sayi,metin:`Kervana baskın! ${ad} ve ${g.sayi} adamı arabaların önünü kesti. Tüccarlar sana bakıyor.`};S.kvSavas=g.id;
   a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();return;}}}}catch(e){}return f.apply(this,arguments);});
bagla('bitir',f=>function(){const a=S&&S.aktif;let g=null;try{g=kvGorev(a);}catch(e){}const r=f.apply(this,arguments);
 try{if(g&&(S.gorevler||[]).some(x=>x.id===g.id)){try{kazan('ticaret',8);kazan('taktik',4);}catch(e){}const m=gorevBitir(g,`Kervanı sağ salim ${ekle(CITIES[g.hedef].ad,'ye')} ulaştırdın; tüccarlar hakkını teslim etti.`);
  if(S.son&&S.son.metin)S.son.metin+=' '+m;else S.son={metin:m,chg:[]};render();}}catch(e){}return r;});
/* baskında yenilirsen kervan yağmalanır, görev düşer */
bagla('render',f=>function(){try{if(S&&S.kvSavas&&S.savas&&S.savas.sonuc){const id=S.kvSavas;S.kvSavas=null;if(['yenilgi','bozgun','kacis','cekilme'].includes(S.savas.sonuc)||S.savas.sonuc!=='zafer'){S.gorevler=(S.gorevler||[]).filter(x=>x.id!==id);try{itibarEkle(-5);gunlukYaz('Koruduğun kervan yağmalandı.');}catch(e){}setTimeout(()=>{try{toast('📜 Kervan yağmalandı; görev başarısız.');}catch(e){}},700);}}
 else if(S&&S.kvSavas&&!S.enc&&!S.savas&&!S.ikna&&!S.duello)S.kvSavas=null;}catch(e){}return f.apply(this,arguments);});
/* görev metni */
bagla('gorevMetni',f=>function(g){if(g&&g.tur==='kervan'){const kalan=g.son-S.gun;return `🐪 Kervanı ${ekle(CITIES[g.sehir].ad,'den')} ${ekle(CITIES[g.hedef].ad,'ye')} koru (${ekle(CITIES[g.sehir].ad,'den')} yola çık) · ödül ${g.odul} · <span style="color:${kalan<=3?'var(--red)':'var(--muted)'}">${kalan} gün kaldı</span>`;}
 let h=f.apply(this,arguments);try{if(g&&g.tur==='haydut'&&g.cete){const C=(S.ceteler||[]).find(x=>x.id===g.cete&&!x.olu);if(C)h=h.replace('yolundaki çeteyi dağıt',`yolundaki ${C.ad} çetesini dağıt (haritada ❗)`);}}catch(e){}return h;});
/* ---- haritada görev işaretleri ---- */
function isaretler(){let s='';const G=S.gorevler||[];const ip=(x,y)=>`<g transform="translate(${f2(x)} ${f2(y)})" pointer-events="none"><circle r="2.6" fill="#f2c75c" stroke="#3a2008" stroke-width=".35"/><text y="1.05" text-anchor="middle" font-size="3.1" font-weight="bold" fill="#3a2008" font-family="Georgia,serif">!</text></g>`;
 G.forEach(g=>{try{let x=null,y=null;
  if(g.tur==='haydut'&&g.cete){const C=(S.ceteler||[]).find(c=>c.id===g.cete&&!c.olu);if(C){s+=`<circle cx="${f2(C.x)}" cy="${f2(C.y)}" r="4.6" fill="none" stroke="#f2c75c" stroke-width=".55" stroke-dasharray="1.4 .8" class="hedefnabiz" pointer-events="none"/>`;x=C.x;y=C.y-5;}}
  else if(g.tur==='mektup'){const c=CITIES[g.hedef];x=c.x;y=c.y-6;}
  else if(g.tur==='mal'){const c=CITIES[g.sehir];x=c.x;y=c.y-6;}
  else if(g.tur==='kervan'){const c=CITIES[S.aktif&&S.aktif.kvg===g.id?g.hedef:g.sehir];x=c.x;y=c.y-6;}
  if(x!=null)s+=ip(x,y);}catch(e){}});
 /* korunan kervan senin yanında yürür */
 try{const a=S.aktif;if(a&&a.kvg&&typeof yolXY==='function'){const P=yolXY(a);s+=`<g transform="translate(${f2(P.x-3.2)} ${f2(P.y+2.2)}) scale(1.3)" pointer-events="none"><rect x="-2.1" y="-.9" width="3.2" height="1.6" rx=".5" fill="#6a4a26" stroke="#f2c75c" stroke-width=".2"/><circle cx="-1.4" cy=".9" r=".45" fill="#2a1a10"/><circle cx=".4" cy=".9" r=".45" fill="#2a1a10"/></g>`;}}catch(e){}
 return s;}
bagla('dunyaHTML',f=>function(){let h=f.apply(this,arguments);try{if(h.indexOf('<!--S1-->')>=0)h=h.replace('<!--S1-->',isaretler()+'<!--S1-->');}catch(e){}return h;});
window.__dg172={ceteKur,isaretler};
})();

/* ================= ADIM 173: YOLDAŞ ROLLERİ — Ordugâh görevleri (Bannerlord'daki parti rolleri) =================
   Dört görev: 🧭 İzci · 🩺 Hekim · 🌾 Levazımcı · 🔧 Mühendis. Her görevi kendin ya da bir yoldaşın üstlenir.
   Görevin ustası (o işte uzman yoldaş) tam güç verir; başkası az verir; sen kendi becerinle yaparsın ve becerin gelişir.
   Ordu sekmesi tek ekrana sığacak şekilde yeniden düzenlendi; görevliler ordugâhta seninle konuşur. */
(function(){
if(typeof window==='undefined'||window.__yr173||typeof orduHTML!=='function')return;window.__yr173=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__yrTmp=fab(f);try{(0,eval)(ad+'=window.__yrTmp');}catch(e){}}
let _sd=424242;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const ROL={
 izci:{ik:'🧭',ad:'İzci',sk:'izsurme',ef:p=>p?`Pusuları %${Math.round(Math.min(45,p/1000*45+8))} ihtimalle sezer${p>=100?' · çeteleri tam sayar':''}`:'Pusuları kimse sezmez'},
 hekim:{ik:'🩺',ad:'Hekim',sk:'hekimlik',ef:p=>p?`Yaralılardan %${Math.round(Math.min(15,5+p/100))} fazlasını kurtarır · yaran çabuk kapanır`:'Yaralılar kendi hâline kalır'},
 levazim:{ik:'🌾',ad:'Levazımcı',sk:'iase',ef:p=>p?`Erzak %${Math.round(levOran(p)*100)} az gider · ordu sınırı +${Math.floor(p/60)}`:'Erzak savruk harcanır'},
 muhendis:{ik:'🔧',ad:'Mühendis',sk:'muhendis',ef:p=>p?`Kuşatmada mancınık ve top kurar (güç ${p})`:'Kuşatma aleti kurulamaz'}};
const RK=Object.keys(ROL);
const levOran=p=>Math.min(0.3,0.05+p/1000*0.3);
const bk=k=>(S&&S.beceri&&S.beceri[k])||0;
function yGuc(y,r){if(!y)return 0;return y.uzm===ROL[r].sk?150+ylvl(y)*20:30+ylvl(y)*10;}
function kisiGuc(kim,r){if(kim==='ben')return bk(ROL[r].sk);const y=(S.yoldas||[]).find(x=>x.ad===kim);return y?yGuc(y,r):0;}
/* boş ya da giden görevli → en uygun kişi kendiliğinden (oyuncu elle seçtiyse dokunma) */
function rolDuzen(){if(!S)return {};const T=S.rol173=S.rol173||{};const el=S.rol173el=S.rol173el||{};
 RK.forEach(r=>{if(T[r]&&T[r]!=='ben'&&!(S.yoldas||[]).some(y=>y.ad===T[r]))T[r]=null,el[r]=false;
  if(!T[r]&&!el[r]){const c=(S.yoldas||[]).filter(y=>y.uzm===ROL[r].sk&&!RK.some(q=>q!==r&&T[q]===y.ad));if(c.length)T[r]=c.sort((a,b)=>ylvl(b)-ylvl(a))[0].ad;else if(bk(ROL[r].sk)>=30)T[r]='ben';}});return T;}
function rolGuc(r){try{const T=rolDuzen();return T[r]?kisiGuc(T[r],r):0;}catch(e){return 0;}}
function rolKim(r){const T=rolDuzen();return T[r]==='ben'?'Sen':T[r]||null;}
/* ---- etkiler ---- */
/* izci: pusu sezme */
bagla('karsilasma',f=>function(){const r=f.apply(this,arguments);try{const e=S.enc;if(r&&e&&e.tip==='haydut'&&!e.intikam&&!S.misillemeSavas&&!(S.aktif&&S.aktif.deniz)&&!/Aradığın çete/.test(e.metin||'')){const p=rolGuc('izci');
  if(p&&R()<Math.min(0.45,p/1000*0.45+0.08)){const kim=rolKim('izci');S.enc=null;if(S.rol173.izci==='ben')kazan('izsurme',3);
   setTimeout(()=>{try{toast(`🧭 ${kim==='Sen'?'Yoldaki izleri sen fark ettin':kim+' pusuyu sezdi'}: ${e.ad} ve ${e.sayi} adamın etrafından dolaştınız.`);}catch(x){}},300);return false;}}}catch(x){}return r;});
bagla('ceteGoster',f=>function(C){try{if(rolGuc('izci')>=100)return String(C.sayi);}catch(e){}return f.apply(this,arguments);});
/* hekim: kayıp azaltma + yara */
bagla('askerKayipSv',f=>function(n){try{const p=rolGuc('hekim');if(p&&n>0){const ex=Math.min(0.15,0.05+p/10000*1),k=Math.round(n*(1-ex)),kurt=n-k;if(kurt>0){gunlukYaz(`🩺 ${rolKim('hekim')==='Sen'?'Sen':rolKim('hekim')} ${kurt} yaralıyı daha kurtardı.`);if(S.rol173.hekim==='ben')kazan('hekimlik',3);}return f.call(this,k);}}catch(e){}return f.apply(this,arguments);});
/* levazımcı: erzak + ordu sınırı ; hekim: yara iyileşmesi */
bagla('gunIsle',f=>function(){const k0=S?S.erzakKesir:0;const r=f.apply(this,arguments);try{const pl=rolGuc('levazim');if(pl&&S.erzakKesir>k0)S.erzakKesir=k0+(S.erzakKesir-k0)*(1-levOran(pl));
  const ph=rolGuc('hekim');if(ph&&(S.can??100)<100)S.can=Math.min(100,(S.can??100)+Math.round(1+ph/250));
  if(S.rol173&&S.aktif){RK.forEach(q=>{if(S.rol173[q]==='ben'&&R()<0.25)kazan(ROL[q].sk,1);});}}catch(e){}return r;});
bagla('erzakGun',f=>function(){const g=f.apply(this,arguments);try{const p=rolGuc('levazim');if(g!=null&&p)return Math.floor(g/(1-levOran(p)));}catch(e){}return g;});
{const o=window.__pkCap;window.__pkCap=()=>{let v=0;try{v=o?o():0;}catch(e){}try{v+=Math.floor(rolGuc('levazim')/60);}catch(e){}return v;};}
/* yeni aday: levazımcı */
bagla('yoldasAday',f=>function(c){const L=f.apply(this,arguments);try{if(!L.some(a=>a.uzm==='iase')){const ind=(S.emlak||[]).some(e=>e.sehir===c&&e.tur==='han')?0.7:1;L.push({ad:'Kâtip Rıza',uzm:'iase',ucret:1.5,bedel:Math.round(90*ind),not:'Erzağı idare eder, orduyu büyütür; iyi bir levazımcı olur.'});}}catch(e){}return L;});
/* ---- görevlilerin sözleri ---- */
function soz(){const T=rolDuzen();const L=[];const e=erzakGun();
 const ad=r=>T[r]==='ben'?null:T[r];
 if(ad('levazim')){if(e!=null&&e<3)L.push(['levazim',`Erzak ${e} güne yeter beyim. Pazara uğramazsak adamlar söylenmeye başlar.`]);else if(e!=null)L.push(['levazim',`Ambar yerinde: ${e} günlük erzak var. Hesabı ben tutuyorum, gönlün rahat olsun.`]);}
 if(ad('hekim')){if((S.can??100)<60)L.push(['hekim',`Yaraların daha kapanmadı. Birkaç gün dinlenmezsen ilk kılıç darbesinde açılır.`]);else L.push(['hekim',`Sargı bezleri kaynatıldı, merhemler hazır. Allah korusun ama yaralı gelirse bakarım.`]);}
 if(ad('izci')){try{const C=(S.ceteler||[]).filter(c=>!c.olu).map(c=>[c,Math.hypot(c.x-CITIES[S.sehir].x,c.y-CITIES[S.sehir].y)]).sort((a,b)=>a[1]-b[1])[0];
  if(C&&C[1]<14)L.push(['izci',`Şehrin dışında ${C[0].ad} çetesinin izlerini gördüm; ${C[0].sayi} kişi kadarlar.`]);else L.push(['izci',`Yollar şimdilik temiz. Atları sulayıp öncüye geçerim.`]);}catch(x){}}
 if(ad('muhendis'))L.push(['muhendis',`Bir sur önüne varırsak mancınığı üç günde kurarım; kereste bulalım yeter.`]);
 RK.forEach(r=>{if(!T[r]&&(S.asker.sayi||0)>=15&&L.length<2)L.push([r,null]);});
 return L;}
/* ---- yeni Ordu ekranı ---- */
function orduYeni(){const e=erzakGun(),T=rolDuzen(),gider=gunlukGider();
 const st=(ik,v,k,c)=>`<div class="o173s${c?' '+c:''}"><b>${ik} ${v}</b><small>${k}</small></div>`;
 let h=`<div class="win o173"><h3>❖ Ordu</h3>${(()=>{try{return scene('ordugah').replace('class="asahne','class="asahne o173sc');}catch(e){return '';}})()}<div class="sec">
 <div class="o173st">${st('🛡',`${Math.floor(S.asker.sayi)}/${cap()}`,'asker')}${st('⚔','≈'+Math.round(orduGucHam()),'güç')}${st('🙂',Math.round(S.asker.moral),'moral',S.asker.moral<35?'kt':'')}${st('🍞',e===null?'—':e+' gün','erzak',e!=null&&e<3?'kt':'')}${st('💰','−'+fmt(gider),'günlük')}</div>
 <h4 class="o173h">⛺ Ordugâh görevleri</h4><div class="o173r">`;
 RK.forEach(r=>{const R0=ROL[r],kim=T[r],p=kim?kisiGuc(kim,r):0,y=kim&&kim!=='ben'?(S.yoldas||[]).find(x=>x.ad===kim):null,usta=y&&y.uzm===R0.sk;
  h+=`<button class="o173t${kim?'':' bos'}" data-o173="sec" data-r="${r}"><span class="ik">${R0.ik}</span><span class="ad">${R0.ad}</span><span class="kim">${kim?(kim==='ben'?'👤 Sen':(usta?'⭐ ':'')+esc(kim)):'— boş —'}</span><small>${R0.ef(p)}</small></button>`;});
 h+=`</div>`;
 const L=soz();if(L.length){const [r,m]=L[Math.floor((S.gun+(UI.o173s||0))%L.length)];h+=`<div class="o173b" data-o173="soz">${m?`<span class="ik">${ROL[r].ik}</span><span><b>${esc(T[r])}</b> · <i>“${m}”</i></span>`:`<span class="ik">${ROL[r].ik}</span><span><b>${ROL[r].ad} yok.</b> <i>${ROL[r].ef(0)}. Handa yoldaş arayanlara bak ya da görevi kendin üstlen.</i></span>`}</div>`;}
 const tur=Object.keys(ASKERLER).filter(t=>S.ordu[t]);
 if(tur.length){h+=`<div class="o173u">${tur.map(t=>{const A=ASKERLER[t],ter=(A.ust||[]).some(u=>terfiSayi(t,u));return `<div class="o173ur"><span>${A.ik} ${A.ad}</span><small>${SINIFAD[A.sinif]} · tec. ${S.tecrube[t]||0}</small><b>${S.ordu[t]}</b>${(A.ust||[]).length?`<button class="o173tf${ter&&!S.aktif?' on':''}" data-o173="terfi" data-t="${t}">⬆</button>`:'<i></i>'}</div>`;}).join('')}</div>`;}
 else h+=`<p class="note">Ordun yok. Lordun salonunda köylerden asker, handa paralı sekban toplayabilirsin.</p>`;
 h+=`<button class="o173i" data-o173="bilgi">ℹ Ordu nasıl işler?</button></div></div>`;return h;}
orduHTML=function(){try{return orduYeni();}catch(e){return '<div class="win"><h3>❖ Ordu</h3><div class="sec"><p class="note">Ordu bilgisi açılamadı.</p></div></div>';}};
/* ---- açılır pencereler ---- */
function kapat(){const o=document.getElementById('o173ov');if(o)o.remove();}
function ac(ic){kapat();const o=document.createElement('div');o.id='o173ov';o.innerHTML=`<div class="k">${ic}<button class="o173x" data-o173="kapat">Kapat</button></div>`;document.body.appendChild(o);}
function secHTML(r){const R0=ROL[r],T=rolDuzen();const sat=(kim,ad,alt,p,on)=>`<button class="o173p${on?' on':''}" data-o173="ata" data-r="${r}" data-k="${esc(kim)}"><span>${ad}</span><small>${alt} · güç ${p}</small><b>${'★'.repeat(Math.max(0,Math.min(5,Math.round(p/120))))||'·'}</b></button>`;
 let h=`<h4>${R0.ik} ${R0.ad}</h4><p class="o173n">Görev ${SKAD(R0.sk)} işidir. Ustası tam güç verir.</p>`;
 h+=sat('ben','👤 Kendin',`${SKAD(R0.sk)} ${bk(R0.sk)} · yaptıkça gelişir`,bk(R0.sk),T[r]==='ben');
 (S.yoldas||[]).forEach(y=>{const p=yGuc(y,r),baska=RK.find(q=>q!==r&&T[q]===y.ad);h+=sat(y.ad,(y.uzm===R0.sk?'⭐ ':'')+esc(y.ad),`${SKAD(y.uzm)} · sv ${ylvl(y)}${baska?' · şu an '+ROL[baska].ad:''}`,p,T[r]===y.ad);});
 if(!(S.yoldas||[]).length)h+=`<p class="o173n">Yoldaşın yok. Hanlarda yoldaş arayanlar var.</p>`;
 h+=`<button class="o173p" data-o173="ata" data-r="${r}" data-k=""><span>— Boş bırak</span><small>${R0.ef(0)}</small><b></b></button>`;return h;}
function terfiHTML(t){const A=ASKERLER[t];return `<h4>${A.ik} ${A.ad} · ${S.ordu[t]} asker</h4><p class="o173n">Tecrübe ${S.tecrube[t]||0}. Terfi için tecrübe ve akçe gerekir.</p><div class="o173tl">${(A.ust||[]).map(u=>{const U=ASKERLER[u],tn=terfiSayi(t,u);return `<button class="o173p" data-a="terfi" data-k="${t}" data-u="${u}" ${tn&&!S.aktif?'':'disabled'}><span>→ ${U.ik} ${U.ad}</span><small>${U.egitim} akçe · ${terfiXP(u)} tecrübe${U.at?' · binek atı':''}${tn?' · '+tn+' asker hazır':''}</small><b></b></button>`;}).join('')}</div>`;}
function bilgiHTML(){return `<h4>ℹ Ordu</h4><p class="o173n">Oran: ${Object.entries(orduOran()).map(([k,v])=>SINIFAD[k]+' %'+Math.round(v*100)).join(' · ')}. Süvari kanattan saldırır, okçu ok yağdırır, piyade merkezi tutar.</p><p class="o173n">Asker ağacı: 🧑 acemi oğlan → 🛡 azap / 🏹 okçu / 🐎 akıncı → ⚔ yeniçeri / 🎯 kemankeş / 🏇 sipahi.</p><p class="o173n">Erzak: 1 yiyecek 20 adam-gün; ${yemekCesit()} çeşit yemek, moral tavanı ${yemekCesit()>=3?85:yemekCesit()===2?75:70}. Günlük gider ${fmt(gunlukGider())} akçe (geçim ${GECIM} + asker ${fmt(orduUcret())} + yoldaş ${fmt(S.yoldas.reduce((a,y)=>a+y.ucret,0))}).</p><p class="o173n">Ücret ödenmez ya da erzak biterse moral düşer; 25'in altında askerler kaçar. Nam ${NAM[2].ad} ve 25+ askerle küçük çeteler yaklaşmaz.</p>`;}
if(typeof document!=='undefined'&&document.body&&document.addEventListener){
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-o173]');if(!b)return;ev.stopPropagation();ev.preventDefault();const k=b.dataset.o173;
  try{if(k==='kapat')kapat();else if(k==='sec')ac(secHTML(b.dataset.r));else if(k==='terfi')ac(terfiHTML(b.dataset.t));else if(k==='bilgi')ac(bilgiHTML());
  else if(k==='soz'){UI.o173s=(UI.o173s||0)+1;render();}
  else if(k==='ata'){const r=b.dataset.r,kim=b.dataset.k||null;const T=rolDuzen();if(kim)RK.forEach(q=>{if(q!==r&&T[q]===kim)T[q]=null;});T[r]=kim;S.rol173el[r]=!kim;if(kim)S.rol173el[r]=true;kapat();kaydet();render();
   toast(kim?`${ROL[r].ik} ${kim==='ben'?'Görevi sen üstlendin':kim+' artık '+ROL[r].ad.toLowerCase()}.`:`${ROL[r].ik} ${ROL[r].ad} görevi boş.`);}}catch(e){}},true);
 /* terfi düğmesi açılırda; işlem bitince pencereyi kapat */
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#o173ov [data-a="terfi"]');if(b)setTimeout(kapat,30);},true);
 const st=document.createElement('style');st.id='o173css';st.textContent=`
.o173 h3{margin-bottom:6px}.o173 .sec{padding-top:8px}
.o173sc{height:78px!important;min-height:0!important}.o173sc img{height:100%}.o173st{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:8px}
.o173s{background:rgba(0,0,0,.25);border:1px solid rgba(201,154,60,.45);border-radius:10px;padding:6px 2px;text-align:center;line-height:1.15}
.o173s b{display:block;font-size:15px;color:#f3e6c6;white-space:nowrap}.o173s small{font-size:11px;color:#c9b48a}.o173s.kt{border-color:#c0392b;background:rgba(150,30,20,.3)}
.o173h{margin:4px 0 6px!important}
.o173r{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.o173t{display:grid;grid-template-columns:38px 1fr;grid-template-rows:auto auto auto;column-gap:6px;text-align:left;background:linear-gradient(180deg,#3a2418,#24160d);border:1.5px solid #c99a3c;border-radius:12px;padding:7px 8px;color:#f3e6c6;font-family:inherit;min-height:86px}
.o173t.bos{border-style:dashed;opacity:.85}
.o173t .ik{grid-row:1/4;font-size:28px;align-self:center;text-align:center}.o173t .ad{font-weight:bold;font-size:15px;color:#f2c75c}
.o173t .kim{font-size:13px}.o173t small{font-size:11px;color:#c9b48a;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.o173b{display:flex;gap:8px;align-items:flex-start;margin:8px 0;padding:8px 10px;background:rgba(242,199,92,.1);border-left:3px solid #f2c75c;border-radius:8px;font-size:13px;line-height:1.3}
.o173b .ik{font-size:19px}
.o173u{border-top:1px solid rgba(201,154,60,.35)}
.o173ur{display:grid;grid-template-columns:1fr auto 34px 34px;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid rgba(201,154,60,.2);font-size:15px}
.o173ur small{font-size:11px;color:#c9b48a;white-space:nowrap}.o173ur b{text-align:right}
.o173tf{width:32px;height:30px;border-radius:8px;border:1px solid rgba(201,154,60,.4);background:transparent;color:#8a7a5a;font-size:15px}.o173tf.on{background:#8b1d1d;color:#ffe9a8;border-color:#f2c75c}
.o173i{margin-top:8px;background:none;border:none;color:#c9b48a;font-size:13px;text-decoration:underline;font-family:inherit}
#o173ov{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;padding:10px}
#o173ov .k{width:100%;max-width:400px;max-height:82vh;overflow:auto;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 -6px 22px rgba(0,0,0,.6)}
#o173ov h4{margin:0 0 4px;color:#f2c75c;font-size:17px}.o173n{font-size:13px;color:#d8c8a4;margin:4px 0 8px;line-height:1.35}
.o173p{display:grid;grid-template-columns:1fr auto;width:100%;text-align:left;background:rgba(0,0,0,.25);border:1px solid rgba(201,154,60,.45);border-radius:10px;padding:9px 10px;margin-bottom:6px;color:#f3e6c6;font-family:inherit;font-size:15px}
.o173p small{grid-column:1;font-size:11px;color:#c9b48a}.o173p b{grid-row:1/3;grid-column:2;align-self:center;color:#f2c75c}.o173p.on{border-color:#f2c75c;background:rgba(242,199,92,.15)}.o173p[disabled]{opacity:.5}
.o173x{width:100%;margin-top:4px;padding:10px;border-radius:10px;border:1px solid #c99a3c;background:#8b1d1d;color:#ffe9a8;font-family:inherit;font-size:15px}`;
 document.head.appendChild(st);}
window.__yr173={rolGuc,rolDuzen,ROL};
})();

/* ================= ADIM 174: CANLI EKONOMİ — haritada gördüğün şey fiyatı değiştirir =================
   • Haritadaki kervanlar gerçek mal taşır: bol olan şehirden alır, kıt olan şehre götürür. Varınca o mal ucuzlar.
   • Çete yakınından geçen kervan yağmalanabilir; mal gitmez, fiyat yükselir.
   • Ordular geçtiği şehrin ambarını boşaltır (buğday, et). Şehir el değiştirirse ambarlar boşalır, sınır şehirlerinde kılıç/at aranır.
   • Pazarda "Çarşı haberleri" şeridi: ne oldu, hangi mal ▲/▼. Fırsatı sen kollarsın. */
(function(){
if(typeof window==='undefined'||window.__ce174||typeof pazarGun!=='function')return;window.__ce174=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__ceTmp=fab(f);try{(0,eval)(ad+'=window.__ceTmp');}catch(e){}}
let _sd=7777;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const Q=()=>{S.ce174=S.ce174||{f:{},g:{},m:{},of:{},h:[],log:0};const D=S.ce174;D.h=D.h||[];return D;};
const malAd=g=>MALLAR[g].ad.toLowerCase();
const TASIN=()=>Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel);
function haber(c,g,yon,metin){const D=Q();if(D.h.some(x=>x.c===c&&x.g===g&&x.gun>=S.gun-2))return;D.h.unshift({gun:S.gun,c,g,yon,metin});D.h=D.h.slice(0,14);
 try{if(S.ekran==='oyun'&&S.sehir===c&&!S.aktif)gunlukYaz('Çarşıda duyuldu: '+metin);}catch(e){}}
/* kervan yük seçimi: çıkış şehrinde bol, varış şehrinde kıt olan mal */
function yukSec(p){const P=S.pazar[p.from],Pd=S.pazar[p.to];if(!P||!Pd)return;let en=null,es=-1e9;
 TASIN().forEach(g=>{const ho=hedef(p.from,g),hd=hedef(p.to,g),ro=P[g]/ho,rd=Pd[g]/hd;if(ro<1.05)return;const s=ro-rd+R()*0.25;if(s>es){es=s;en=g;}});
 const D=Q();if(!en){D.g[p.id]=null;D.m[p.id]=0;return;}
 const ho=hedef(p.from,en),m=Math.max(0,Math.min((P[en]-ho)*0.35,ho*0.35));P[en]-=m;D.g[p.id]=en;D.m[p.id]=m;p.yuk=malAd(en);}
function kervanlar(){const N=S.npc169;if(!N||!N.kv)return;const D=Q();
 N.kv.forEach(p=>{const eski=D.f[p.id];
  if(eski===undefined){D.f[p.id]=p.from;yukSec(p);return;}
  if(eski!==p.from){/* vardı: p.from yeni şehir */const g=D.g[p.id],m=D.m[p.id]||0,c=p.from;
   if(g&&m>0&&S.pazar[c]){const r0=fiyat(c,g);S.pazar[c][g]+=m;const r1=fiyat(c,g);if(r0-r1>=MALLAR[g].b*0.08)haber(c,g,-1,`${ekle(CITIES[c].ad,'ye')} ${malAd(g)} kervanı vardı; ${malAd(g)} ucuzladı.`);}
   D.f[p.id]=p.from;yukSec(p);return;}
  /* yolda: çete yakınsa yağma */
  const g=D.g[p.id];if(!g||!(D.m[p.id]>0)||!S.ceteler)return;const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)return;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;
  const C=S.ceteler.find(c=>!c.olu&&Math.hypot(c.x-x,c.y-y)<3.5&&c.sayi>p.sayi*0.8);
  if(C&&R()<0.35){D.m[p.id]=0;p.yuk='(yağmalandı) '+malAd(g);haber(p.to,g,1,`${C.ad} çetesi ${malAd(g)} kervanını yağmaladı; ${ekle(CITIES[p.to].ad,'ye')} ${malAd(g)} gitmiyor.`);}});}
/* ordular geçtiği yerin ambarını boşaltır */
function ordular(){const N=S.npc169;if(!N||!N.or)return;const D=Q();
 N.or.forEach(p=>{const eski=D.of[p.id];D.of[p.id]=p.from;if(eski===undefined||eski===p.from)return;const c=p.from,P=S.pazar[c];if(!P)return;
  ['bugday','et'].forEach(g=>{if(P[g]==null)return;const once=fiyat(c,g);P[g]=Math.max(0,P[g]-Math.min(P[g]*0.45,p.sayi*0.04));if(g==='bugday'&&fiyat(c,g)-once>=MALLAR[g].b*0.1){let kim='Bir ordu';try{kim=(KUL_AD[p.kul]||'Bir')+' ordusu';}catch(e){}haber(c,'bugday',1,`${kim} ${ekle(CITIES[c].ad,'den')} geçti, ambarları boşalttı; buğday pahalandı.`);}});});}
/* şehir el değiştirince: ambarlar boş, sınırda silah aranır */
function savaslar(){const L=S.dunyaLog156||[];const D=Q();if(!L.length)return;const mx=Math.max(...L.map(x=>x.gun));if(!D.logK){D.logK=1;D.log=mx;return;}const yeni=L.filter(x=>x.gun>(D.log||0));D.log=Math.max(D.log||0,mx);if(!yeni.length)return;
 yeni.slice(0,3).forEach(x=>{const c=x.c;if(!S.pazar[c])return;['bugday','et','zeytinyagi'].forEach(g=>{if(S.pazar[c][g]!=null)S.pazar[c][g]*=0.3;});
  if(!sokBul(c,'bugday'))S.sok.push({c,g:'bugday',tip:'kitlik',son:S.gun+14,bas:S.gun,metin:`${CITIES[c].ad} kuşatmadan yeni çıktı; ambarlar boş, buğday kıt.`});
  haber(c,'bugday',1,`${CITIES[c].ad} el değiştirdi; ambarlar boş, buğday çok pahalı.`);
  const kom=Object.keys(CITIES).filter(k=>k!==c&&Math.hypot(CITIES[k].x-CITIES[c].x,CITIES[k].y-CITIES[c].y)<22).slice(0,3);
  kom.forEach((k,i)=>{const g=['kilic','at','demir'][i%3];if(MALLAR[g]&&!sokBul(k,g)){S.sok.push({c:k,g,tip:'talep',son:S.gun+18,bas:S.gun,metin:`${CITIES[c].ad} düştü, sınır tetikte: ${ekle(CITIES[k].ad,'de')} ${malAd(g)} aranıyor.`});haber(k,g,1,`Sınırda savaş: ${ekle(CITIES[k].ad,'de')} ${malAd(g)} aranıyor, fiyatı yükseliyor.`);}});});}
/* eski şok olayları da haber şeridine düşsün */
function soklar(){const D=Q();(S.sok||[]).forEach(s=>{if(s.bas===S.gun)haber(s.c,s.g,s.tip==='bolluk'?-1:1,s.metin);});}
bagla('pazarGun',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.pazar){kervanlar();ordular();savaslar();soklar();}}catch(e){if(window.console)console.error('ce174',e);}return r;});
/* ---- pazarda çarşı haberleri ---- */
function seritHTML(){const D=Q(),c=S.sehir;const yakin=k=>k===c||(typeof komsular==='function'&&komsular(c).includes(k));
 const L=D.h.filter(x=>S.gun-x.gun<=12&&yakin(x.c)).slice(0,3);if(!L.length)return '';
 return `<div class="ce174"><b>📰 Çarşı haberleri</b>${L.map(x=>`<div class="ce174h"><span class="${x.yon>0?'up':'dn'}">${x.yon>0?'▲':'▼'} ${ik(x.g)}</span><span>${esc(x.metin)}${x.c!==c?` <small>(${CITIES[x.c].ad})</small>`:''}${S.gun-x.gun?` <small>${S.gun-x.gun} gün önce</small>`:''}</span></div>`).join('')}</div>`;}
bagla('pazarHTML',f=>function(){let h=f.apply(this,arguments);try{const s=seritHTML();if(s){const j=h.indexOf('Tüccar tavsiyesi');let i=j>=0?h.lastIndexOf('<div',j):-1;if(i<0)i=h.indexOf('<button class="mal');h=i>=0?h.slice(0,i)+s+h.slice(i):h;}}catch(e){}return h;});
/* şehre varınca o şehrin taze haberi kısa bildirim */
bagla('bitir',f=>function(){const r=f.apply(this,arguments);try{const D=Q(),x=D.h.find(x=>x.c===S.sehir&&S.gun-x.gun<=5);if(x&&!S.aktif)setTimeout(()=>{try{toast('📰 '+x.metin);}catch(e){}},1200);}catch(e){}return r;});
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='ce174css';st.textContent=`
.ce174{margin:6px 0 8px;padding:7px 9px;border-radius:10px;background:rgba(242,199,92,.09);border:1px solid rgba(201,154,60,.45);font-size:13px;line-height:1.3}
.ce174>b{display:block;color:#f2c75c;font-size:13px;margin-bottom:3px}
.ce174h{display:grid;grid-template-columns:44px 1fr;gap:4px;padding:2px 0}.ce174h small{color:#a8957a}
.ce174 .up{color:#e0614f;font-weight:bold}.ce174 .dn{color:#6fbf73;font-weight:bold}`;document.head.appendChild(st);}
window.__ce174={Q,kervanlar,ordular,savaslar,seritHTML};
})();

/* ================= ADIM 175: LORD İLİŞKİLERİ — lordlar hatırlar, huyları vardır, sana ulak yollar =================
   • Her lordun iki huyu var (Cömert, Onurlu, Hilekâr, Gaddar, Merhametli, Şakacı, Kibirli, Dindar). Huyu tepkisini ve sözünü değiştirir.
   • Lord, ilişkini değiştiren her şeyi hatırlar ("Hatırladıkları"); huzurda görünür.
   • Lordlar kendiliğinden ulak yollar: eşkıya temizliği, borç isteği, ziyafet daveti, ticaret izni, gözdağı.
     Kabul ya da ret: her seçimin sonucu var. Hiçbiri seni bir yere götürmez; gitmek senin elinde. */
(function(){
if(typeof window==='undefined'||window.__lh175||typeof gorevBitir!=='function')return;window.__lh175=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__lhTmp=fab(f);try{(0,eval)(ad+'=window.__lhTmp');}catch(e){}}
let _sd=31337;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const pick=a=>a[Math.floor(R()*a.length)];
const Q=()=>{S.lh175=S.lh175||{m:{},q:[],son:0,ls:{},borc:[],dvt:{},izin:{}};const D=S.lh175;['m','ls','dvt','izin'].forEach(k=>D[k]=D[k]||{});D.q=D.q||[];D.borc=D.borc||[];return D;};
const LI=()=>S.lordIliski=S.lordIliski||{};
const ilEkle=(c,n)=>{const L=LI();L[c]=clamp((L[c]||0)+n,-100,100);};
/* ---- huylar ---- */
const HUY={comert:{ad:'Cömert',ik:'💰'},onurlu:{ad:'Onurlu',ik:'⚖'},hilekar:{ad:'Hilekâr',ik:'🦊'},gaddar:{ad:'Gaddar',ik:'🗡'},merhamet:{ad:'Merhametli',ik:'🕊'},sakaci:{ad:'Şakacı',ik:'😄'},kibirli:{ad:'Kibirli',ik:'👑'},dindar:{ad:'Dindar',ik:'📿'}};
const ZIT={comert:'hilekar',hilekar:'onurlu',onurlu:'hilekar',gaddar:'merhamet',merhamet:'gaddar',sakaci:'kibirli',kibirli:'sakaci',dindar:''};
function hs(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function lad(c){try{const r=window.__t152&&window.__t152.rulerOf(c);if(r)return r.ad;}catch(e){}return (S.lordAd&&S.lordAd[c])||(CITY_EK[c]||{}).lord||'Bey';}
function lunvan(c){try{const r=window.__t152&&window.__t152.rulerOf(c);if(r)return r.unvan;}catch(e){}return (S.unvanAd&&S.unvanAd[c])||(CITY_EK[c]||{}).unvan||'Bey';}
function huylar(c){const K=Object.keys(HUY),h=hs(lad(c)+'|'+c),a=K[h%K.length];let b=K[(h>>>8)%K.length];if(b===a||ZIT[a]===b)b=K[(K.indexOf(a)+3)%K.length];if(ZIT[a]===b)b='dindar';return [a,b];}
const huyVar=(c,k)=>huylar(c).includes(k);
/* ---- hafıza ---- */
function hat(c,t,d){const D=Q();const L=D.m[c]=D.m[c]||[];L.unshift({g:S.gun,t,d:d||0});D.m[c]=L.slice(0,8);}
let sonTik={t:0,m:''};
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('button');if(!b||b.closest('#lh175ov'))return;let m=(b.childNodes[0]&&b.childNodes[0].textContent||b.textContent||'').trim();if(m.length>42)m=m.slice(0,40)+'…';if(m.length>2)sonTik={t:Date.now(),m};}catch(e){}},true);
function izle(){try{const D=Q(),L=LI();Object.keys(L).forEach(c=>{if(D.ls[c]===undefined){D.ls[c]=L[c]||0;return;}const o=D.ls[c]||0,n=L[c]||0,d=n-o;if(d&&Math.abs(d)>=2&&CITIES[c]){const ne=Date.now()-sonTik.t<4000&&sonTik.m?sonTik.m:(d>0?'Hakkında iyi şeyler duydu':'Hakkında kötü şeyler duydu');const son=(D.m[c]||[])[0];if(!(son&&son.g===S.gun&&son.oto&&son.t.indexOf(ne)===0))hat(c,`${ne} (${d>0?'+':''}${d})`,d),(D.m[c][0].oto=1);}D.ls[c]=n;});}catch(e){}}
/* gaddar idamı sever, merhametli nefret eder (esir idamı ilişkiyi −5 yapar; huya göre düzelt) */
/* ---- ulak teklifleri ---- */
const SOZ={
 sel:{comert:'Sofram da kesem de dostlarıma açıktır.',onurlu:'Sözünü tutan adamı unutmam.',hilekar:'Senin gibi becerikli birine her zaman işim düşer…',gaddar:'Bana iyi hizmet edenler kazanır; diğerlerini kargalar.',merhamet:'Halkımın derdi benim derdimdir.',sakaci:'Hâlâ kafan omuzlarında mı? Güzel, bir işim var!',kibirli:'Huzuruma yazılmana izin veriyorum.',dindar:'Allah’ın selamı üzerine olsun.'}};
const sel=c=>{const h=huylar(c)[0];return SOZ.sel[h]||'';};
function komsuKara(c){try{return komsular(c).filter(k=>!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(c,k))));}catch(e){return [];}}
function teklifUret(){const D=Q(),L=LI(),T=Object.keys(L).filter(c=>CITIES[c]&&(!S.mulk||!S.mulk[c])&&(typeof sahipOf!=='function'||sahipOf(c)!=='oyuncu')&&!(D.son175&&D.son175[c]>S.gun-30));
 if(!T.length)return null;const c=pick(T),il=L[c]||0,b=(CITY_EK[c]||{}).b||2;const H=huylar(c);const sec=[];
 const neg=(D.m[c]||[]).filter(x=>x.d<0).length;
 if(il<=3&&neg>=2)sec.push('tehdit');
 if(il>=5&&S.gorevler.length<MAX_GOREV&&komsuKara(c).length)sec.push('eskiya','eskiya');
 if(il>=10)sec.push('borc');
 if(il>=15)sec.push('ziyafet');
 if(il>=40&&!(D.izin[c]>S.gun))sec.push('izin');
 if(!sec.length)return null;const tur=pick(sec);
 const x={c,tur,ad:lad(c),unvan:lunvan(c),huy:H};
 if(tur==='eskiya'){const k=pick(komsuKara(c));x.k=k;x.sayi=Math.max(12,Math.round((typeof orduSay==='function'?orduSay():10)*(0.6+R()*0.5))+Math.round(b*3));x.odul=Math.round((120+b*60)*(huyVar(c,'comert')?1.4:1)/10)*10;
  x.metin=`${CITIES[k].ad} yolunda eşkıya peydahlandı; ${x.sayi} kişi kadarlarmış. Kervanlarım geçemiyor. O yolu temizlersen ${x.odul} akçe ve dostluğum senin.`;}
 if(tur==='borc'){x.amt=Math.round(Math.min(1500,250+b*150)/50)*50;x.geri=Math.round(x.amt*1.2);
  x.metin=`Hazinem bu ay sıkışık; askerin ulufesi gecikti. Bana ${fmt(x.amt)} akçe ödünç verirsen otuz gün sonra ${fmt(x.geri)} olarak geri öderim.${huyVar(c,'hilekar')?' Sözüm söz… elbette.':''}`;}
 if(tur==='ziyafet'){x.metin=`${CITIES[c].ad} sarayında ziyafet veriyorum. On iki gün içinde yolun düşerse soframa buyur; seni ileri gelenlerle tanıştırırım.`;}
 if(tur==='izin'){x.metin=`Bana çok iyilik ettin. ${CITIES[c].ad} çarşısında altmış gün boyunca senden bac alınmayacak; tüccarlarıma da söyledim.`;}
 if(tur==='tehdit'){x.metin=`Yaptıklarını duydum. ${CITIES[c].ad} topraklarında bir daha adını duymayayım. Ya gönlümü alırsın ya da yolların kapanır.`;}
 return x;}
function gunluk(){const D=Q();if(!S||S.ekran!=='oyun')return;
 /* borç ödemeleri */
 D.borc=D.borc.filter(x=>{if(S.gun<x.vade)return true;if(x.kac){hat(x.c,`Borcunu ödemedi (${fmt(x.amt)} akçe)`,-1);try{toast(`🦊 ${lad(x.c)} borcunu ödemedi. "Hazine boş, sonra" diyor.`);gunlukYaz(`${lad(x.c)} ${fmt(x.amt)} akçelik borcunu ödemedi.`);}catch(e){}D.alacak=D.alacak||{};D.alacak[x.c]=(D.alacak[x.c]||0)+x.amt;}
  else{S.para+=x.geri;ilEkle(x.c,4);hat(x.c,`Borcunu faiziyle ödedi; sana güveni arttı (+4)`,4);try{toast(`💰 ${lad(x.c)} borcunu ödedi: +${fmt(x.geri)} akçe.`);}catch(e){}}return false;});
 Object.keys(D.dvt).forEach(c=>{if(D.dvt[c]<S.gun){delete D.dvt[c];if(!huyVar(c,'sakaci')){ilEkle(c,-3);hat(c,'Ziyafetine gelmedin (−3)',-3);}}});
 if(D.q.length||S.gun-(D.son||0)<9||R()>1/7)return;const x=teklifUret();if(!x)return;D.son=S.gun;D.son175=D.son175||{};D.son175[x.c]=S.gun;D.q.push(x);}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{gunluk();}catch(e){if(window.console)console.error('lh175',e);}return r;});
/* ---- kart ---- */
function bosMu(){return S&&S.ekran==='oyun'&&!S.aktif&&!S.savas&&!S.duello&&!S.enc&&!S.konusma&&!S.huzur&&!S.sohbet&&!S.tanis&&!S.dugun&&!S.ikna&&!S.son&&!S.hikayeKart&&!document.getElementById('o173ov')&&!document.getElementById('np169k');}
function por(c){try{if(typeof portre==='function')return portre({tip:'lord',kul:(typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(c):'osm'),seed:c+'lord',ruh:'notr'});}catch(e){}return '<div style="font-size:42px">👑</div>';}
function kartHTML(x){const H=x.huy.map(k=>`<span class="lhh">${HUY[k].ik} ${HUY[k].ad}</span>`).join('');let dg='';
 const btn=(k,t,s,dis)=>`<button class="lhb${k==='kabul'?' ana':''}" data-lh175="${k}" ${dis?'disabled':''}>${t}<small>${s}</small></button>`;
 if(x.tur==='eskiya')dg=btn('kabul','⚔ Kabul et',`Görev olur · çete haritada ❗`)+btn('ret','Reddet','ilişki −2');
 if(x.tur==='borc')dg=btn('kabul',`💰 ${fmt(x.amt)} akçe ver`,S.para<x.amt?'paran yetmez':`30 gün sonra ${fmt(x.geri)}`,S.para<x.amt)+btn('ret','Kibarca reddet','ilişki −4');
 if(x.tur==='ziyafet')dg=btn('kabul','🍷 Gelirim',`12 gün içinde ${CITIES[x.c].ad}`)+btn('ret','Mazeret bildir','ilişki −1');
 if(x.tur==='izin')dg=btn('kabul','🤝 Teşekkür et','çarşıda bac yok · 60 gün');
 if(x.tur==='tehdit')dg=btn('kabul','🙇 Gönlünü al',S.para<150?'paran yetmez':'150 akçe armağan · ilişki +6',S.para<150)+btn('ret','Umursama','korku +2 · ilişki −3');
 const m=(Q().m[x.c]||[]).slice(0,2);
 return `<div class="k"><div class="lhust">🕊 Ulak geldi</div><div class="lhbas"><div class="lhp">${por(x.c)}</div><div><b>${esc(x.ad)}</b><small>${esc(x.unvan)} · ${esc(CITIES[x.c].ad)} · 🤝 ${(LI()[x.c]||0)}</small><div>${H}</div></div></div>
 <p class="lhm">“${esc(sel(x.c))} ${esc(x.metin)}”</p>${m.length?`<p class="lhn">🧠 Hatırladıkları: ${m.map(z=>esc(z.t)).join(' · ')}</p>`:''}<div class="lhbt">${dg}</div></div>`;}
function goster(){if(document.getElementById('lh175ov'))return;const D=Q();if(!D.q.length||!bosMu())return;const x=D.q[0];const o=document.createElement('div');o.id='lh175ov';o.innerHTML=kartHTML(x);document.body.appendChild(o);}
function kapat(){const o=document.getElementById('lh175ov');if(o)o.remove();}
function sec(k){const D=Q(),x=D.q.shift();kapat();if(!x)return;const c=x.c,ad=x.ad;let m='',chg=[];
 const kib=huyVar(c,'kibirli')?1.5:1;
 if(x.tur==='eskiya'){if(k==='kabul'){const g={id:'g'+S.gun+'_lh'+Math.floor(R()*1e6),tur:'haydut',veren:ad,sehir:c,yol:[c,x.k],sayi:x.sayi,odul:x.odul,itibar:30,sure:30,son:S.gun+30,bas:S.gun,metin:`${ad} için ${CITIES[x.k].ad} yolundaki eşkıyayı temizle. Yolda karşına çıkacaklar.`,lh175:c};S.gorevler.push(g);try{window.__dg172&&window.__dg172.ceteKur(g);}catch(e){}hat(c,'Eşkıya işini üstlendi',0);m=`Ulağa mühürlü cevabını verdin. ${ad}: "Bekliyorum."`;chg=[['📜 Yeni görev: '+CITIES[x.k].ad+' yolu',true]];}
  else{const d=-Math.round(2*kib);ilEkle(c,d);hat(c,`Eşkıya işini reddetti (${d})`,d);m='Ulak cevabını alıp döndü.';chg=[[`🤝 ${ad} ${d}`,false]];}}
 if(x.tur==='borc'){if(k==='kabul'&&S.para>=x.amt){S.para-=x.amt;const kac=huyVar(c,'hilekar')&&R()<0.45;D.borc.push({c,amt:x.amt,geri:x.geri,vade:S.gun+30,kac});ilEkle(c,6);hat(c,`Darda kaldığında ${fmt(x.amt)} akçe ödünç verdin (+6)`,6);m=`Keseyi ulağa teslim ettin. ${ad} otuz gün sonra ödeyecek.`;chg=[[`💰 −${fmt(x.amt)} akçe`,false],[`🤝 ${ad} +6`,true]];}
  else{const d=-Math.round(4*kib);ilEkle(c,d);hat(c,`Borç istedi, vermedin (${d})`,d);m='Kesen kapalı kaldı.';chg=[[`🤝 ${ad} ${d}`,false]];}}
 if(x.tur==='ziyafet'){if(k==='kabul'){D.dvt[c]=S.gun+12;hat(c,'Ziyafet davetini kabul etti',0);if(S.sehir===c){setTimeout(()=>ziyafet(c),400);return;}m=`Davet mektubunu sakladın. ${CITIES[c].ad} yolun düşerse sofrada yerin hazır.`;chg=[['🍷 Davet: 12 gün',true]];}
  else{ilEkle(c,-1);hat(c,'Davetine mazeret bildirdi (−1)',-1);m='Mazeretini yazdın.';chg=[[`🤝 ${ad} −1`,false]];}}
 if(x.tur==='izin'){D.izin[c]=S.gun+60;ilEkle(c,2);hat(c,'Ticaret izni verdi',2);m=`${CITIES[c].ad} çarşısında 60 gün bac ödemeyeceksin.`;chg=[['⚖ Alım-satım farkı daha az',true]];}
 if(x.tur==='tehdit'){if(k==='kabul'&&S.para>=150){S.para-=150;ilEkle(c,6);hat(c,'Armağan yollayıp gönlünü aldı (+6)',6);m=`Armağanını yolladın. ${ad}: "Bu seferlik…"`;chg=[['💰 −150 akçe',false],[`🤝 ${ad} +6`,true]];}
  else{ilEkle(c,-3);try{korkuEkle(2);}catch(e){}hat(c,'Gözdağını umursamadı (−3)',-3);m='Ulağı eli boş gönderdin.';chg=[[`🤝 ${ad} −3`,false],['😨 Korku +2',true]];}}
 D.ls[c]=LI()[c]||0;S.son={metin:m,chg,_ks:true};try{kaydet();}catch(e){}render();}
function ziyafet(c){const D=Q();delete D.dvt[c];const ad=lad(c);const com=huyVar(c,'comert'),sak=huyVar(c,'sakaci');
 ilEkle(c,8);try{kazan('hitabet',4);}catch(e){}let chg=[[`🤝 ${ad} +8`,true],['🗣 Hitabet +4',true]];if(com){S.para+=150;chg.push(['💰 +150 akçe armağan',true]);}else{try{itibarEkle(10);}catch(e){}chg.push(['⭐ İtibar +10',true]);}
 hat(c,'Ziyafetine geldi, sofrasında oturdu (+8)',8);D.ls[c]=LI()[c]||0;
 S.son={metin:`${ad} seni sofranın başına oturttu. ${sak?'Gece boyu kahkahalar eksik olmadı; '+ad+' senin hikâyelerine katıla katıla güldü.':'Kuzu çevirme, pilav ve şerbet geldi; ileri gelenler seni merakla dinledi.'} ${com?'Kalkarken eline bir kese tutuşturdu.':'Adın sarayda konuşulur oldu.'}`,chg,_ks:true};try{kaydet();}catch(e){}render();}
/* ziyafet: davetli şehre varınca */
bagla('bitir',f=>function(){const r=f.apply(this,arguments);try{const D=Q();if(D.dvt[S.sehir]&&!S.aktif)setTimeout(()=>{try{if(D.dvt[S.sehir]&&!S.aktif&&!S.enc&&!S.savas)ziyafet(S.sehir);}catch(e){}},900);}catch(e){}return r;});
/* eşkıya görevi bitince ek dostluk */
bagla('gorevBitir',f=>function(g){const r=f.apply(this,arguments);try{if(g&&g.lh175){const c=g.lh175,n=huyVar(c,'onurlu')?12:8;ilEkle(c,n);hat(c,`Yolunu eşkıyadan temizledin (+${n+8})`,n+8);Q().ls[c]=LI()[c]||0;}}catch(e){}return r;});
/* ticaret izni: alım-satım farkı */
bagla('marj',f=>function(){const v=f.apply(this,arguments);try{const D=Q();if(D.izin[S.sehir]>S.gun)return Math.max(0.01,v-0.012);}catch(e){}return v;});
/* esir idamı: gaddar sever, merhametli kızar */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="esir"][data-k="idam"]');if(!b)return;const c=S.sehir;setTimeout(()=>{try{if(huyVar(c,'gaddar')){ilEkle(c,8);hat(c,'Esirleri idam ettirdi; bunu beğendi (+3)',3);}else if(huyVar(c,'merhamet')){ilEkle(c,-5);hat(c,'Esirleri idam ettirdi; affetmedi (−10)',-10);}Q().ls[c]=LI()[c]||0;}catch(e){}},50);}catch(e){}},true);
/* render: hafızayı izle, ulak kartını göster */
bagla('render',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'){izle();huzurYerles();setTimeout(goster,250);}}catch(e){}return r;});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-lh175]');if(!b)return;ev.stopPropagation();ev.preventDefault();if(b.disabled)return;try{sec(b.dataset.lh175);}catch(e){if(window.console)console.error(e);}},true);
/* ---- huzurda: huyları ve hatırladıkları ---- */
function huzurBlok(){const c=S.sehir;if(!CITIES[c])return '';const H=huylar(c),M=(Q().m[c]||[]).slice(0,3);const D=Q();
 const ek=[];if(D.izin[c]>S.gun)ek.push(`⚖ Ticaret izni: ${D.izin[c]-S.gun} gün`);if(D.dvt[c])ek.push('🍷 Ziyafet davetlisisin');const al=(D.alacak||{})[c];if(al)ek.push(`🦊 Sana ${fmt(al)} akçe borcu var`);const bk=D.borc.find(x=>x.c===c);if(bk)ek.push(`💰 Borcunu ${Math.max(0,bk.vade-S.gun)} gün sonra ödeyecek`);
 return `<div class="lhz"><div>${H.map(k=>`<span class="lhh">${HUY[k].ik} ${HUY[k].ad}</span>`).join('')}${ek.map(x=>`<span class="lhh e">${x}</span>`).join('')}</div>${M.length?`<p>🧠 ${M.map(z=>esc(z.t)).join(' · ')}</p>`:'<p>🧠 Seni henüz pek tanımıyor.</p>'}</div>`;}
function huzurYerles(){try{if(S.panel!=='lord'||(typeof sahipOf==='function'&&sahipOf(S.sehir)==='oyuncu'))return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.lhz'))return;const a=[...w.querySelectorAll('.lordalt')].find(e=>/Huzur/.test(e.textContent));if(!a)return;a.insertAdjacentHTML('afterend',huzurBlok());}catch(e){}}
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='lh175css';st.textContent=`
#lh175ov{position:fixed;inset:0;z-index:9550;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:14px}
#lh175ov .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px 14px;color:#f3e6c6;box-shadow:0 8px 30px rgba(0,0,0,.7)}
.lhust{text-align:center;color:#f2c75c;font-size:13px;letter-spacing:1px;margin-bottom:8px}
.lhbas{display:flex;gap:10px;align-items:center}.lhp{width:74px;height:74px;border-radius:50%;overflow:hidden;border:2px solid #c99a3c;flex:none;display:flex;align-items:center;justify-content:center;background:#2a1a10}.lhp svg,.lhp img{width:100%;height:100%}
.lhbas b{font-size:17px;color:#f2c75c;display:block}.lhbas small{font-size:13px;color:#c9b48a;display:block;margin-bottom:3px}
.lhh{display:inline-block;font-size:11px;padding:2px 7px;margin:2px 4px 0 0;border-radius:9px;border:1px solid rgba(201,154,60,.5);background:rgba(0,0,0,.25);color:#e8d6aa}.lhh.e{border-color:#6a8a5a}
.lhm{font-style:italic;font-size:15px;line-height:1.4;margin:10px 0 6px}.lhn{font-size:13px;color:#c9b48a;margin:0 0 8px}
.lhbt{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lhbt .lhb:only-child{grid-column:1/3}
.lhb{border-radius:11px;padding:9px 6px;border:1px solid rgba(201,154,60,.55);background:rgba(0,0,0,.3);color:#f3e6c6;font-family:inherit;font-size:15px;line-height:1.2}
.lhb small{display:block;font-size:11px;color:#c9b48a;margin-top:2px}.lhb.ana{background:linear-gradient(180deg,#a3242a,#6e1418);border-color:#f2c75c;color:#ffe9a8}.lhb[disabled]{opacity:.5}
.lhz{margin:6px 0;padding:7px 9px;border-radius:10px;background:rgba(0,0,0,.2);border:1px solid rgba(201,154,60,.35)}.lhz p{font-size:13px;color:#d8c8a4;margin:5px 0 0;line-height:1.3}`;document.head.appendChild(st);}
window.__lh175={Q,huylar,teklifUret,goster,sec,ziyafet,hat};
})();

/* ================= ADIM 176: SAVAŞ EKRANI SADE — Bannerlord gibi: az düğme, büyük meydan, tek ekran =================
   • Kilitli emirler düğme kalabalığı yapmaz: tek satırda "taktik yükseldikçe açılır" diye yazar.
   • Niyet kutusu tek satır. Dalga ilerleyişi noktalarla.
   • Emir verince meydan büyür, iki ordu çarpışır; kayıplar ve sonuç meydanın altında kocaman yazar.
   • Ekran hiçbir telefonda kaymaz. */
(function(){
if(typeof window==='undefined'||window.__ss176||typeof savasTamHTML!=='function')return;window.__ss176=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__ssTmp=fab(f);try{(0,eval)(ad+'=window.__ssTmp');}catch(e){}}
function sadele(h){const sv=S.savas;if(!sv||sv.bitti)return h;
 /* 1) kilitli emirleri topla, düğmeleri kaldır */
 const kil=[];
 h=h.replace(/<button class="[^"]*kilitli[^"]*" data-a="emir2" data-k="([a-z]+)"[^>]*>[\s\S]*?<\/button>/g,(m,k)=>{const ad=(m.match(/<\/b>([^<]+)<small>/)||[])[1]||k;kil.push([ad.trim(),(typeof EMIR_TAKTIK!=='undefined'&&EMIR_TAKTIK[k])||0]);return '';});
 h=h.replace(/<button class="chip" data-a="emir2" data-k="(yedek|pusu)" disabled(?:="")?>([\s\S]*?)<small>🔒 taktik (\d+)<\/small><\/button>/g,(m,k,ad,t)=>{kil.push([ad.replace(/^[^\wÇĞİÖŞÜçğıöşü]+/,'').trim(),+t]);return '';});
 if(kil.length&&!sv.ogr){kil.sort((a,b)=>a[1]-b[1]);const tk=(S.beceri&&S.beceri.taktik)||0;
  const sat=`<div class="ss176k">🔒 Taktik yükseldikçe açılır: ${kil.map(([a,t])=>`${a} <b>${t}</b>`).join(' · ')} <span>(şimdi ${tk})</span></div>`;
  h=h.replace('<div class="svek">',sat+'<div class="svek">');}
 /* 2) niyet kutusu tek satır */
 h=h.replace(/<div class="svniyet kor"><span class="svni">❓<\/span><span>Düşmanın ne yapacağını kestiremiyorsun\.<em>Niyet okumak için taktik (\d+) gerek \(şimdi (\d+)\)\.[^<]*<\/em><\/span><\/div>/,(m,a,b)=>`<div class="svniyet kor ss176n"><span class="svni">❓</span><span>Düşmanın niyetini okuyamıyorsun <em>(taktik ${a} gerek)</em></span></div>`);
 /* 3) dalga noktaları */
 h=h.replace(/tur (\d+)\/(\d+)<\/span>/,(m,a,b)=>{a=+a;b=+b;let d='';for(let i=1;i<=b;i++)d+=`<i class="${i<a?'g':i===a?'s':''}"></i>`;return `dalga <span class="ss176d">${d}</span></span>`;});
 /* 4) sonuç anında kayıp özeti */
 const bek=!!(sv.rapor&&!sv.raporAcik&&sv.son);const son=sv.faz==='sonuc'||bek?sv.son:null;
 if(bek){const S2=sv.son;h=h.replace(/<div class="svniyet[^"]*">[\s\S]*?<\/div>/,`<div class="dmesaj ${S2.iyi?'vur':S2.kotu?'yedi':'bos'}">${esc(S2.metin)}</div>`);}
 if(son&&son.dk!=null){const oz=`<div class="ss176o"><span class="b">🛡 Biz <b>−${son.bk||0}</b></span><span class="d">⚔ ${esc(sv.dusman.ad)} <b>−${son.dk||0}</b></span></div>`;h=h.replace('<div class="svalt">',oz+'<div class="svalt">');}
 h=h.replace('class="duelfs svfs"',`class="duelfs svfs ss176${son?' ss176son':''}"`);
 return h;}
bagla('savasTamHTML',f=>function(){const h=f.apply(this,arguments);try{return sadele(h);}catch(e){if(window.console)console.error('ss176',e);return h;}});
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='ss176css';st.textContent=`
.ss176{overflow:hidden!important}
.ss176 .svust{margin-bottom:4px}
.ss176 .svniyet{padding:6px 10px!important;min-height:0!important;margin:4px 0!important;font-size:13px!important}
.ss176 .svniyet .svni{font-size:19px!important}.ss176 .svniyet em{font-size:13px}
.ss176 .svsahne{margin:4px 0!important}
.ss176 .svsahne{height:clamp(150px,25vh,200px)!important;min-height:0!important;overflow:hidden}.ss176 .svsahne svg{height:100%!important;width:100%}
.ss176.ss176son .dmesaj{font-size:17px!important;padding:8px 10px!important}
.ss176 .svkendin{margin:6px 0 4px!important}.ss176 .svkendin button{padding:6px 4px!important;min-height:0!important;font-size:15px!important}
.ss176 .svbtn{display:grid!important;grid-template-columns:1fr 1fr!important;gap:7px!important;margin-top:6px}
.ss176 .svbtn button{min-height:56px!important;padding:5px 6px!important}
.ss176 .svbtn button b{font-size:19px!important}
.ss176 .svek{display:flex!important;gap:6px;margin-top:6px}.ss176 .svek .chip{flex:1;padding:7px 6px!important;min-height:0!important}
.ss176k{font-size:13px;color:#c9b48a;margin:6px 2px 0;line-height:1.35}.ss176k b{color:#f2c75c}.ss176k span{color:#8a7a5a}
.ss176d{display:inline-flex;gap:4px;vertical-align:middle;margin-left:4px}.ss176d i{width:9px;height:9px;border-radius:50%;border:1px solid #c99a3c;display:inline-block}.ss176d i.g{background:#8a6a2a}.ss176d i.s{background:#f2c75c;box-shadow:0 0 6px #f2c75c}
.ss176 .srov{position:absolute!important;left:8px;right:8px;bottom:8px;max-height:72vh;overflow-y:auto;z-index:6;margin:0!important}
.ss176 .srov p{font-size:13px;margin:4px 0}
.ss176 .srdinle{display:block!important}.ss176 .srdinle .go{width:100%;margin-top:6px}
.ss176r .dsonuc>.svsahne{display:none!important}
.ss176r .dsonuc h2{margin:4px 0 2px!important}.ss176r .dalt{margin:2px 0 6px!important}
.ss176r .as9s,.ss176r .as9s svg{max-height:clamp(90px,17vh,140px)!important;height:clamp(90px,17vh,140px)!important}.ss176r .as9s svg{width:100%}
.ss176r .ganimet{margin:6px 0!important;padding:6px 8px!important}.ss176r .ganimet h4{margin:0 0 4px!important;font-size:15px}
.ss176r .srozet{margin:6px 0!important;padding:6px 8px!important}.ss176r .srozet h4{margin:0 0 4px!important;font-size:15px}
.ss176r .srtab{display:grid!important;grid-template-columns:auto auto auto auto!important;gap:2px 8px!important;font-size:13px}
.ss176r .sryor{font-size:13px!important;margin:4px 0 0!important}
.ss176r .log{max-height:none!important;margin:4px 0!important}.ss176r .log p{font-size:13px!important;margin:1px 0!important}.ss176r .log p:nth-child(n+3){display:none}
.ss176r .go{margin-top:6px!important}
@media (max-height:700px){.ss176 .svsahne{height:clamp(105px,17vh,125px)!important}.ss176 .svbtn{gap:5px!important}.ss176 .svbtn button{min-height:40px!important;padding:4px!important}.ss176 .svbtn button small{display:none!important}.ss176 .svbtn button b{font-size:17px!important}.ss176 .srserit,.ss176 .svniyet>span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ss176 .srserit{padding:4px 8px!important;font-size:13px!important}.ss176 .svniyet{padding:4px 8px!important}.ss176 .svniyet em{display:none}.ss176 .svek .chip{padding:4px!important;font-size:13px!important}.ss176 .svek .chip small{font-size:11px!important}.ss176 .svkendin button small{display:none}.ss176 .svust small{font-size:11px}
.ss176r .as9s,.ss176r .as9s svg{height:80px!important;max-height:80px!important}.ss176r .sryor{display:none}.ss176r .srozet h4{display:none}.ss176r .srslogan{font-size:13px!important}.ss176r .log p:nth-child(n+2){display:none}.ss176r .dsonuc h2{font-size:28px!important}}
.ss176o{display:flex;justify-content:space-between;gap:8px;margin:6px 0 4px;font-size:15px}
.ss176o span{flex:1;text-align:center;padding:7px 6px;border-radius:10px;background:rgba(0,0,0,.35);border:1px solid rgba(201,154,60,.4)}
.ss176o .b b{color:#e0614f}.ss176o .d b{color:#6fbf73}`;document.head.appendChild(st);}
bagla('savasSonTamHTML',f=>function(){const h=f.apply(this,arguments);try{return h.replace('class="duelfs svfs"','class="duelfs svfs ss176r"').replace(/(<div class="as9s[^"]*"[^>]*>\s*<svg)/,'$1 preserveAspectRatio="xMidYMid slice"');}catch(e){return h;}});
window.__ss176={sadele};
})();

/* ================= ADIM 177: DÜELLO — TAKTİK VE TEPKİ =================
   OKU: rakip saldırıdan önce duruşuyla (omuz, kol, kılıç) yönü belli eder; ara sıra son anda değiştirir (🎭 aldatma).
   SAVUN: Sol blok · Eğil · Sağ blok. Doğru savunma → rakip 💫 DENGESİ BOZUK. Yanlış savunma → hasar alırsın.
   VUR: iki vuruş şekli var (ortadaki düğmeyle seçilir):
     ⚡ Hızlı vuruş — az nefes (8). Seri yapılırsa kombo: üçüncü ardışık isabet +1 darbe. Saldıran rakibin araya girmeye uygun.
     🔨 Ağır vuruş — çok nefes (22). İki kat darbe; kalkanla kapattığı taraftan bile gardını kırar ve dengesini bozar.
       Ama yavaştır: rakip saldırırken ağır vurursan önce o vurur.
   💫 Dengesi bozukken ilk vuruş savunmasını deler: Hızlı 2, Ağır 3 darbe.
   NEFES: her hamle nefes yer, her tur biraz toplanır. Nefes biterse bitkinsin: vuruş zayıf, blok titrek, ağır vuruş yok.
     😮‍💨 Nefeslen: bir adım geri çekilip +40 nefes. Rakip o an saldırıyorsa darbenin bir kısmı sıyırır. */
(function(){
if(typeof window==='undefined'||window.__dt177||typeof duelloCevap!=='function')return;window.__dt177=1;
const OGR=['ogretici','ogrreis'];
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__dtTmp=fab(f);try{(0,eval)(ad+'=window.__dtTmp');}catch(e){}}
let _sd=5151;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const BEDEL={hafif:10,agir:28,blok:6,egil:8};
const aktif=d=>d&&!d.bitti&&!OGR.includes(d.tip);
const nMax=()=>100+Math.round(Math.min(60,((S.beceri&&S.beceri.dovus)||0)/12));
function hazir(d){if(d.nefes==null){d.nefes=nMax();d.nefesMax=nMax();d.kombo=0;}}
const tip=()=>(UI.dv177==='agir'?'agir':'hafif');
bagla('duelloBaslat',f=>function(){const r=f.apply(this,arguments);try{const d=S.duello;if(aktif(d)){hazir(d);d.nefes=d.nefesMax;}}catch(e){}return r;});
/* ---- hamle sonucu ---- */
bagla('duelloCevap',f=>function(c){const d=S.duello;if(!aktif(d)||d.faz!=='sec')return f.apply(this,arguments);hazir(d);
 const H=HAMLE2[d.hamle]||HAMLE2.sol,karsi=!!d.karsi,vurus=c==='vsol'||c==='vsag',nef=c==='nefes';
 const bitkin=d.nefes<=0;let t=vurus?tip():null;if(t==='agir'&&(bitkin||d.nefes<BEDEL.agir))t='hafif';
 const can0=d.can,kal0=d.kalan;
 const r=f.call(this,nef?'nefes':c);
 try{const A=d.anim;if(!A||A.id!==d.tur)return r;
  let yedi=can0-d.can,vur=kal0-d.kalan,m=A.m,an=A.t,etk='';
  /* nefes bedeli */
  if(vurus)d.nefes-=BEDEL[t];else if(c==='bsol'||c==='bsag')d.nefes-=BEDEL.blok;else if(c==='egil')d.nefes-=BEDEL.egil;
  if(nef){d.nefes+=40;d.kombo=0;
   if(H.k==='sal'){yedi=Math.round(yedi*0.6);m='😮‍💨 Geri çekilip nefeslendin ama kılıç sıyırdı.';an='yedi';}
   else if(yedi>0){m='😮‍💨 Nefeslenirken ani bir hamleyle seni yakaladı!';}
   else{m='😮‍💨 Bir adım geri çekildin, derin bir nefes aldın.';an='bos';}
   etk='nefes';}
  else if(vurus){
   if(H.k==='acik'){
    if(vur>0){vur=karsi?(t==='agir'?3:2):(t==='agir'?2:1);
     if(t==='hafif'){d.kombo=(d.kombo||0)+1;if(d.kombo>=3){vur+=1;d.kombo=0;m='⚡ KOMBO! Üst üste üçüncü vuruş; ';}else m='';}else{d.kombo=0;m='';}
     m+=karsi?(t==='agir'?'🔨 Dengesi bozukken ağır darbe! Savunmasını delip geçti.':'⚡ Dengesi bozukken hızlı vurdun! Savunmasını deldin.'):(t==='agir'?'🔨 Ağır darbe açığına indi!':'⚡ Hızlı bir vuruşla açığı yokladın.');etk='isabet';}
    else if(an==='blok'){if(t==='agir'){vur=1;m='🔨 Ağır darbe kalkanını itti; sarsıldı!';etk='isabet';an='vur';}else{d.kombo=0;etk='blok';}}
   }else if(H.k==='kor'){
    if(vur>0){vur=t==='agir'?2:1;if(t==='hafif'){d.kombo=(d.kombo||0)+1;if(d.kombo>=3){vur+=1;d.kombo=0;m='⚡ KOMBO! Açık tarafından seri vuruşlar!';}else m='⚡ Açık tarafına hızlı vurdun!';}else{d.kombo=0;m='🔨 Açık tarafına ağır darbe!';}etk='isabet';}
    else if(t==='agir'){yedi=0;vur=1;d.sonraki='acik';d.kombo=0;m='🔨 Ağır darbe gardını kırdı! Dengesi bozuldu.';an='vur';etk='kir';}
    else{d.kombo=0;etk='blok';}
   }else{/* rakip saldırırken vurmak */
    d.kombo=0;
    if(t==='agir'&&vur>0){vur=0;m='🔨 Ağır kılıcını kaldırırken onunki önce indi.';an='yedi';}
    else if(t==='hafif'&&vur===0&&R()<0.22){vur=1;m='⚡ Hızlı bir vuruşla araya girdin; ikiniz de yara aldınız.';an='takas';}
    etk=an==='takas'?'isabet':'yedi';}
  }else if(H.k==='sal'&&c===H.dogru&&yedi===0){/* doğru savunma → her zaman denge bozulur */
   d.sonraki='acik';m=m.replace(' Ama hemen toparlandı!','');m+=' 💫';etk='denge';d.nefes+=4;}
  else if(yedi>0)etk='yedi';
  if(bitkin&&!nef){if(vur>0){vur=Math.max(0,vur-1);m='😵 Bitkinsin, kolların ağır: '+(vur?'darbe zayıf düştü.':'darbe hiçbir şey yapmadı.');}
   if((c==='bsol'||c==='bsag'||c==='egil')&&yedi===0&&H.k==='sal'&&c===H.dogru){yedi=Math.round((d.hasar||10)*0.3);m='😵 Bloğu tuttun ama kolların titriyor; darbe biraz geçti.';}}
  d.nefes=Math.max(0,Math.min(d.nefesMax,d.nefes+(nef||vurus?0:4)));
  d.can=Math.max(0,can0-yedi);d.kalan=Math.max(0,kal0-vur);
  A.m=m;A.t=an;A.yedi=yedi;A.vur=vur;A.etk=etk;A.vt=t;
  d.kayit[0]=m+(yedi?` (−${yedi} can)`:'')+(vur?` (${vur} darbe)`:'');
  render();
 }catch(e){if(window.console)console.error('dt177',e);}
 return r;});
/* ---- ekran ---- */
function btnAl(h,k){const m=h.match(new RegExp(`<button[^>]*data-k="${k}"[^>]*>[\\s\\S]*?<\\/button>`));return m?m[0]:'';}
bagla('duelloHTML',f=>function(){let h=f.apply(this,arguments);try{const d=S.duello;if(!aktif(d))return h;hazir(d);
 const A=d.faz==='sonuc'?d.anim:null,H=HAMLE2[d.hamle]||{},t=tip(),bitkin=d.nefes<=0,np=Math.round(d.nefes/d.nefesMax*100);
 const dis=A?'disabled':'';
 const tg=`<button class="d177t ${t}" data-dt177="tip" ${dis}><b>${t==='agir'?'🔨':'⚡'}</b>${t==='agir'?'Ağır':'Hızlı'}<small>${t==='agir'?'−28 nefes · 2× hasar':'−10 nefes · kombo'}</small><i>⇄</i></button>`;
 const nf=`<button class="d177n" data-a="duello" data-k="nefes" ${dis}>😮‍💨 Nefeslen<small>+40</small></button>`;
 const dbt=`<div class="dbtn d177b">${btnAl(h,'bsol')}${btnAl(h,'egil')}${btnAl(h,'bsag')}${btnAl(h,'vsol')}${tg}${btnAl(h,'vsag')}</div>`;
 h=h.replace(/<div class="dbtn">[\s\S]*?<\/div>/,dbt);
 const nb=`<div class="dcan d177nb"><span>💨</span><span class="bar"><i style="width:${np}%;background:${bitkin?'#b3261e':np<35?'#d9a03a':'#5aa0d8'}"></i></span><b>${Math.round(d.nefes)}</b>${nf}</div>`;
 h=h.replace(/(<div class="dcan">[\s\S]*?<\/div>)/,'$1'+nb);
 h=h.replace(/<p class="dnot">Sol\/sağ:[\s\S]*?<\/p>/,`<p class="dnot d177not">${bitkin?'😵 <b>Bitkinsin!</b> Ağır vuruş yok, darbelerin zayıf. Nefeslen.':'Duruşunu oku → doğru savun → 💫 dengesi bozulunca vur. ⚡ seri, 🔨 gard kırar.'}${d.kombo?` · ⚡ kombo ${d.kombo}/3`:''}</p>`);
 if(!A&&d.karsi&&d.hamle==='acik')h=h.replace(/(<div class="dsahne[^"]*"[^>]*>)/,'$1<span class="d177st">💫 DENGESİ BOZUK — VUR!</span>');
 if(A&&A.etk){const L={isabet:['💥 İSABET','i'],denge:['💫 DENGESİ BOZULDU','d'],kir:['🔨 GARD KIRILDI','d'],blok:['🛡 BLOKLANDI','b'],yedi:['🩸 YEDİN','y'],nefes:['😮‍💨 NEFES','n']}[A.etk];
  if(L)h=h.replace(/(<div class="dsahne[^"]*"[^>]*>)/,`$1<span class="d177p ${L[1]}" data-k="${A.id}">${L[0]}</span>`);
  h=h.replace('<div class="duelfs">',`<div class="duelfs d177s-${A.etk}">`);}
 }catch(e){if(window.console)console.error('dt177 html',e);}return h;});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-dt177]');if(!b)return;ev.stopPropagation();ev.preventDefault();if(b.disabled)return;
 UI.dv177=tip()==='agir'?'hafif':'agir';const d=S.duello;if(d&&d.nefes<BEDEL.agir&&UI.dv177==='agir'){UI.dv177='hafif';try{toast('😮‍💨 Ağır vuruş için nefesin yetmiyor.');}catch(e){}}
 try{const tg=document.querySelector('.d177t');if(tg&&tg.parentNode){render();}}catch(e){}},true);
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='dt177css';st.textContent=`
.d177b{display:grid!important;grid-template-columns:1fr 1fr 1fr!important;gap:7px!important}
.d177b>button,.d177b>button.vur{grid-column:auto!important;min-height:58px}
.d177t{display:flex!important;flex-direction:column;align-items:center;justify-content:center;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#3a2a1a,#1e140c);color:#f3e6c6;font-family:inherit;font-size:15px;line-height:1.1;position:relative;padding:4px 2px}
.d177t b{display:block;font-size:22px}.d177t small{display:block;font-size:11px;color:#c9b48a;margin-top:2px}.d177t i{position:absolute;top:3px;right:6px;font-style:normal;font-size:13px;color:#f2c75c}
.d177t.agir{background:linear-gradient(180deg,#5a2a10,#2a1206);border-color:#f2a040;box-shadow:0 0 10px rgba(242,160,64,.4)}
.d177nb{margin-top:4px!important}.d177nb .bar i{transition:width .3s}
.d177n{margin-left:6px;border-radius:9px;border:1px solid rgba(201,154,60,.6);background:rgba(0,0,0,.35);color:#f3e6c6;font-family:inherit;font-size:13px;padding:4px 8px;white-space:nowrap}.d177n small{color:#8fd08f;margin-left:3px}
.d177not{font-size:13px!important;margin:4px 0 0!important}
.d177st{position:absolute;left:50%;top:2%;pointer-events:none;transform:translateX(-50%);z-index:3;background:rgba(242,199,92,.92);color:#3a2008;font-weight:bold;padding:6px 14px;border-radius:20px;font-size:17px;white-space:nowrap;animation:d177nabiz .5s ease-in-out infinite alternate;box-shadow:0 0 18px rgba(242,199,92,.8)}
@keyframes d177nabiz{from{transform:translateX(-50%) scale(1)}to{transform:translateX(-50%) scale(1.08)}}
.d177p{position:absolute;left:50%;top:7%;z-index:4;transform:translate(-50%,-50%);font-size:22px;font-weight:bold;white-space:nowrap;text-shadow:0 2px 6px #000,0 0 14px #000;animation:d177pop .55s ease-out both,d177sil .4s 1s ease-in forwards;pointer-events:none}@keyframes d177sil{to{opacity:0;visibility:hidden}}
.d177p.i{color:#ffe07a}.d177p.d{color:#f2c75c}.d177p.b{color:#b8d0e8}.d177p.y{color:#ff6a5a}.d177p.n{color:#9fe09f}
@keyframes d177pop{0%{transform:translate(-50%,-50%) scale(.4);opacity:0}40%{transform:translate(-50%,-50%) scale(1.25);opacity:1}100%{transform:translate(-50%,-60%) scale(1);opacity:1}}
.duelfs.d177s-yedi{animation:d177sars .35s linear}.duelfs.d177s-isabet,.duelfs.d177s-kir{animation:d177sars2 .25s linear}.duelfs.d177s-denge,.duelfs.d177s-blok{animation:d177sars3 .2s linear}
.duelfs.d177s-yedi::after{content:'';position:fixed;inset:0;background:rgba(200,20,10,.28);pointer-events:none;animation:d177flas .4s ease-out forwards;z-index:9}
@keyframes d177flas{from{opacity:1}to{opacity:0}}
@keyframes d177sars{0%,100%{transform:translate(0,0)}20%{transform:translate(-9px,4px)}40%{transform:translate(8px,-5px)}60%{transform:translate(-6px,3px)}80%{transform:translate(4px,-2px)}}
@keyframes d177sars2{0%,100%{transform:translate(0,0)}33%{transform:translate(5px,-3px)}66%{transform:translate(-4px,2px)}}
@keyframes d177sars3{0%,100%{transform:translate(0,0)}50%{transform:translate(0,3px)}}
@media (max-height:700px){.d177b button{min-height:50px!important}.d177t b{font-size:19px}}`;document.head.appendChild(st);}
window.__dt177={BEDEL,tip};
})();

