/* ================= ADIM 181: BOYALI GÖRSELLER — mekânlar, dövüş arka planları, oyuncu figürü =================
   • Han, saray, pazar, demirci ve köy sahneleri artık resim (kodla çizilmiş sahnelerin yerine).
   • Düello arka planı: turnuva meydanı, kasaba arenası, arka sokak halkası, köy meydanı.
   • Oyuncu boydan figürü (karakter oluşturma + envanter): kültüre ve cinsiyete göre; gövdeye zırh giyince zırhlı hali.
     Yüz ayarları (ten, saç, göz, sakal...) "🔍 Yüz" görünümünde çizimli portrede kalır. */
(function(){
if(typeof window==='undefined'||window.__gm181)return;window.__gm181=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__gmTmp=fab(f);try{(0,eval)(ad+'=window.__gmTmp');}catch(e){}}
/* ---------- mekân sahneleri ---------- */
const MEKAN={yer_harabe:'kart/savas/arazi_kusatma2.jpg',yer_oba:'kart/savas/arazi_ova.jpg',yer_kacak:'kart/savas/arazi_orman.jpg',yer_cete:'kart/savas/arazi_tepe.jpg',divan:'kart/mekan/divan.jpg',pazar:'kart/mekan/pazar.jpg',meyhane:'kart/mekan/meyhane.jpg',demirhane:'kart/mekan/demirhane.jpg',koy:'kart/arka/koy.jpg',cadir:'kart/mekan/cadir.jpg',
 kapi:'kart/mekan/sehir_kapisi.jpg',ev:'kart/sahne_oda.jpg',harem:'kart/mekan/harem.jpg',mektup:'kart/sahne_kitaplik.jpg',varis:'kart/mekan/kutuphane.jpg',arena:'kart/arka/arena.jpg',arka:'kart/arka/sokak.jpg',savas:'kart/cephe/cp_arka_meydan.jpg',
 liman:'kart/mekan/liman.jpg',cami:'kart/mekan/cami.jpg',kilise:'kart/mekan/kilise.jpg',hamam:'kart/mekan/hamam.jpg',eglence:'kart/mekan/eglence.jpg',casus:'kart/mekan/casus.jpg',yakala:'kart/mekan/yakala.jpg',
 fal:'kart/mekan/fal.jpg',gece:'kart/mekan/gece.jpg',satranc:'kart/mekan/satranc.jpg',dogum:'kart/mekan/dogum.jpg',sarraf:'kart/mekan/sarraf.jpg',atolye:'kart/mekan/atolye.jpg',han:'kart/mekan/han.jpg',
 hekim:'kart/mekan/hekim.jpg',hazine:'kart/mekan/hazine.jpg',kutuphane:'kart/mekan/kutuphane.jpg',ordugah:'kart/mekan/ordugah.jpg',kale:'kart/mekan/kale_avlu.jpg'};
/* aynı mekânın şehirden şehre değişen resimleri */
const CESIT={demirhane:['kart/mekan/demirhane.jpg','kart/mekan/demirhane2.jpg','kart/mekan/demirhane3.jpg'],meyhane:['kart/mekan/meyhane.jpg','kart/mekan/meyhane2.jpg'],pazar:['kart/mekan/pazar.jpg','kart/mekan/pazar2.jpg']};
const DOGU=['osm','saf','kir'];
function sec181(k){let src=MEKAN[k];try{let h=0;for(const ch of String(S.sehir))h=(h*31+ch.charCodeAt(0))>>>0;const kul=typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(S.sehir):'osm';
 if(CESIT[k]){let L=CESIT[k];if(k==='pazar'&&DOGU.indexOf(kul)<0)L=[L[0]];src=L[h%L.length];}
 if(k==='cami'&&DOGU.indexOf(kul)<0)src=MEKAN.kilise;}catch(e){}return src;}
const POSY={divan:'50% 55%',pazar:'50% 55%',meyhane:'50% 60%',demirhane:'50% 45%',koy:'50% 30%'};
const ISIK={meyhane:'ates',demirhane:'ates',divan:'mum',pazar:'',koy:'',fal:'mum',satranc:'mum',hazine:'ates',yakala:'ates',dogum:'ates',eglence:'mum'};
/* binaların kendi sahneleri */
try{BINALAR.forEach(b=>{const m={banka:'sarraf',atolye:'atolye',mulk:'atolye',han:'han',evim:'ev'}[b.k];if(m)b.sahne=m;});}catch(e){}
window.MEKAN181=MEKAN;window.sec181=sec181;
bagla('scene',f=>function(k){let src=sec181(k);if(src)return `<div class="asahne s-${k} m181"><img src="${src}" alt="" class="m181img" style="object-position:${POSY[k]||'50% 50%'}">${ISIK[k]==='ates'?'<i class="m181ates"></i>':ISIK[k]==='mum'?'<i class="m181mum"></i>':''}<i class="m181toz"></i></div>`;return f.apply(this,arguments);});
/* ---------- dövüş arka planları ---------- */
function dbg(d){const t=d.tip;if(t==='turnuva')return ['kart/arka/turnuva.jpg',.82];if(t==='arena'){let b=2;try{b=CITY_EK[S.sehir].b;}catch(e){}return [b>=3?'kart/arka/arena_buyuk.jpg':'kart/arka/arena.jpg',.8];}
 if(t==='sokak'||t==='cetelider'||t==='cetekapi')return ['kart/arka/sokak.jpg',.85];if(t==='ogretici'||t==='ogrreis')return ['kart/arka/koy.jpg',.8];
 if(t==='saf')return null;return ['kart/arka/koy.jpg',.7];}
bagla('duelloHTML',f=>function(){let h=f.apply(this,arguments);try{const d=S.duello;if(!d||h.indexOf('sd180bg')>=0)return h;const B=dbg(d);if(!B)return h;
  h=h.replace(/<div class="duelfs([^"]*)">/,`<div class="duelfs$1 sd180d m181d"><div class="sd180bg m181bg" style="background-image:url(${B[0]});filter:brightness(${B[1]})"></div>`);}catch(e){}return h;});
/* ---------- oyuncu figürü ---------- */
const KUL=['osm','kir','saf','mos','leh','alm','fra','ita','ven'];
function zirhli(){try{const g=S.donanim&&S.donanim.govde;return !!(g&&ZIRHLAR[g]&&(ZIRHLAR[g].z||0)>=12);}catch(e){return false;}}
function figUrl(zr){const k=(S.civ&&KUL.includes(S.civ.k))?S.civ.k:'osm';const c=S.cins==='kadin'?'k':'e';return `kart/oyuncu/${c}${zr?'z':''}_${k}.webp`;}
window.oyuncuFigUrl181=figUrl;
/* oyuncu figürü: katmanlı (yüz+sakal+saç+başlık+kıyafet) resimler gelene kadar çizim kalır */
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='gm181css';st.textContent=`
.asahne.m181{position:relative;overflow:hidden;background:#1a0f08}
.asahne.m181 .m181img{display:block;width:100%;height:100%;min-height:132px;object-fit:cover;animation:m181kay 26s ease-in-out infinite alternate}
@keyframes m181kay{from{transform:scale(1.04) translateX(-1.2%)}to{transform:scale(1.09) translateX(1.2%)}}
.asahne.m181::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.05) 40%,rgba(20,10,4,.55) 100%)}
.m181ates{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 22% 55%,rgba(255,140,40,.28),transparent 45%);animation:m181fl 1.3s ease-in-out infinite alternate;mix-blend-mode:screen}
.m181mum{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 20%,rgba(255,200,110,.18),transparent 55%);animation:m181fl 2.2s ease-in-out infinite alternate;mix-blend-mode:screen}
@keyframes m181fl{from{opacity:.55}to{opacity:1}}
.m181toz{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(255,230,180,.5) 1px,transparent 1.5px);background-size:60px 60px;opacity:.25;animation:m181toz 18s linear infinite}
@keyframes m181toz{to{background-position:60px -120px}}
.m181d .sd180bg::after{background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(0,0,0,.6) 100%)}
.m181fig{display:block;height:100%;max-height:100%;width:auto;margin:0 auto;object-fit:contain;filter:drop-shadow(0 10px 14px rgba(0,0,0,.7))}
.mankenkutu:has(.m181manken) .benbas{display:none}.m181manken{display:block;height:clamp(240px,42vh,330px);width:auto;margin:0 auto;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(0,0,0,.6))}`;document.head.appendChild(st);}
})();
/* ADIM 188: kale içi — çizim avlu yerine resim; seçili bölüme göre (kışla, revir, burç, defter) */
(function(){if(typeof window==='undefined'||window.__kale188)return;window.__kale188=1;
 const R={kisla:'kart/mekan/kale_avlu.jpg',revir:'kart/mekan/hekim.jpg',burc:'kart/mekan/kale_avlu.jpg',hazine:'kart/mekan/hazine.jpg'};
 try{const _ag=anaGorunum;anaGorunum=function(){let h=_ag.apply(this,arguments);try{if(typeof h==='string'&&h.indexOf('data-t="kl141"')>=0){const i=h.indexOf('</h3>'),a=h.indexOf('<svg',i),b=h.indexOf('</svg>',a);
  if(i>=0&&a>=0&&b>a&&a-i<200){const p=(S.kale141&&S.kale141.p)||'kisla';h=h.slice(0,a)+`<div class="asahne m181 kale188"><img src="${R[p]||R.kisla}" alt="" class="m181img" style="object-position:50% ${p==='kisla'||p==='burc'?'45%':'50%'}"><i class="m181toz"></i></div>`+h.slice(b+6);}}}catch(e){}return h;};}catch(e){}
})();
/* ADIM 189: tam ekran arka planlar (sohbet, tanışma, olay) ve asker kartları resimli */
(function(){if(typeof window==='undefined'||window.__fs189)return;window.__fs189=1;
 function gfn2(ad){try{return (0,eval)(ad);}catch(e){return null;}}
 function bagla2(ad,fab){const f=gfn2(ad);if(typeof f!=='function')return;window.__fsTmp=fab(f);try{(0,eval)(ad+'=window.__fsTmp');}catch(e){}}
 try{window.MEKAN181.evcal='kart/mekan/kutuphane.jpg';}catch(e){}
 bagla2('fsArka',f=>function(k){try{const sk={savas:'savas',arena:'arena',koy:'koy',ikna:'koy',cadir:'cadir'}[k]||k;const src=window.sec181&&window.sec181(sk);
  if(src)return `<div class="fsarka fs-${k}" aria-hidden="true"><div class="fsres" style="position:absolute;inset:0;background:url('${src}') center/cover"></div><div class="fskarart"></div></div>`;}catch(e){}return f.apply(this,arguments);});
 /* olay sahneleri (gizli işler, cami/hamam etkinlikleri, savaş sonucu kartları) */
 try{const X=window.__as9;if(X&&X.SAH){const SA=X.SAH;const im=(src,pos)=>`<img class="as9img" src="${src}" alt="" style="object-position:${pos||'50% 50%'}">`;
  const M={gece:m=>m==='yakala'?'kart/mekan/yakala.jpg':'kart/mekan/gece.jpg',mektup:()=>'kart/sahne_kitaplik.jpg',harem:()=>'kart/mekan/harem.jpg',casus:()=>'kart/mekan/casus.jpg',varis:()=>'kart/mekan/divan.jpg',dogum:()=>'kart/mekan/dogum.jpg',
   hamam:()=>'kart/mekan/hamam.jpg',cami:k=>k?'kart/mekan/kilise.jpg':'kart/mekan/cami.jpg',kilise:()=>'kart/mekan/kilise.jpg',fal:()=>'kart/mekan/fal.jpg',satranc:()=>'kart/mekan/satranc.jpg',yenilgi:()=>'kart/mekan/sonuc_yenilgi.jpg',zafer:()=>'kart/mekan/sonuc_zafer.jpg',
   yakala:()=>'kart/mekan/yakala.jpg'};
  Object.keys(M).forEach(k=>{const eski=SA[k];SA[k]=function(m){try{return im(M[k](m));}catch(e){return eski?eski.apply(this,arguments):'';}};});}}catch(e){}
 const AF={acemi:'kart/cephe/cp_mizrak.webp',azap:'kart/cephe/cp_kalkan.webp',sekban:'kart/cephe/cp_c_tufekli.webp',yeniceri:'kart/cephe/cp_komutan.webp',okcu:'kart/savas/biz_okcu.webp',kemankes:'kart/savas/biz_okcu.webp',akinci:'kart/savas/biz_suvari.webp',sipahi:'kart/savas/biz_suvari.webp'};
 bagla2('askerKartSVG',f=>function(t){const src=AF[t];if(src)return `<div class="askersvg ak189" style="background-image:url(${src})"></div>`;return f.apply(this,arguments);});
 if(document.head){const st=document.createElement('style');st.id='fs189css';st.textContent='.as9img{width:100%;aspect-ratio:2/1;object-fit:cover;display:block}.ss176r .as9img{height:100%;aspect-ratio:auto}.ak189{background:center bottom/contain no-repeat;filter:drop-shadow(0 3px 5px rgba(0,0,0,.6));min-height:90px}';document.head.appendChild(st);}
})();
