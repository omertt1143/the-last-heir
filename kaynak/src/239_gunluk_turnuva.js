/* ================= ADIM 239: DÖVÜŞÇÜ YOLU — 20 NAMLI DÖVÜŞÇÜ + GÜNLÜK TURNUVALAR =================
   Kullanıcı isteği (savaşçı yolu):
   · Dünyada 20 namlı dövüşçü var, her biri bir şehirde oturur. #20 yakındaki bir şehirde (ör. Bursa), #19 başka bir şehirde (ör. Halep)…
     Sırayla gidersin: yalnızca bir üstündekine meydan okuyabilirsin.
   · Meydan okumak için önce O ŞEHİRDE bir turnuva kazanman gerekir.
   · Günlük turnuvalar (her şehir, her tür günde 1 kez):
       Arena (yasal):  ⚔ Teke tek — 3 tur eleme.  🛡 Meydan kavgası — 5 kişi aynı anda; her an "öne dal" ya da "geride bekle".
       Arka sokak:     🎲 Sokak turnuvası — 3 tur ama her turda şans: sarhoş rakip, saklı bıçak, bahisçi hilesi, baskın…
   · Nam iki yerde aynı ve kazanmak zor. Aylık büyük arena turnuvası eskisi gibi sürer.
   · #1 olunca rastgele meydan okuyanlar çıkar; reddedersen birincilik gider.
   · İlk 12'deki namlılar temiz dövüşmeyebilir (saklı bıçak). */
(function(){
if(typeof window==='undefined'||window.__gt239)return;window.__gt239=1;
const R=Math.random,node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const N=20,T_NAM=10;
const LAK=['Demir Yumruk','Kara Pehlivan','Kemik Kıran','Aslan','Tek Göz','Boğa','Çelik Bilek','Şimşek','Kurt','Deli','Yenilmez','Altın Kılıç','Kızıl','Topal','Sağır','Uzun','Kel','Bıçkın','Arslan Yürek','Gölge'];
const B=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const CAD=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
function adlar(c,t){let A=[];try{const K=kulIsim(c);A=t==='sokak'?(K.h||[]).concat(K.s||[]):(K.a||[]).concat(K.s||[]);}catch(e){}return A.length?A:['Yiğit','Pehlivan','Hasan','Ali'];}
function G(){const g=S.gt239=S.gt239||{};if(!Array.isArray(g.D)){const bas=S.sehir;let L=Object.keys(CITIES).filter(c=>B(c)>=2);
  const uz=c=>{if(c===bas)return 0;try{return yolBilgi(c).g||99;}catch(e){return 99;}};L.sort((a,b)=>uz(a)-uz(b)||(hsh(a)%7)-(hsh(b)%7));
  g.D=[];for(let i=0;i<N;i++){const c=L[i%L.length]||bas,h=hsh('nd'+c+i),A=adlar(c,'arena');g.D.push({c,ad:`${A[h%A.length]} "${LAK[(h>>>6)%LAK.length]}"`});}
  g.D.reverse();          /* D[0]=#1 (en uzak), D[19]=#20 (en yakın) */
  g.p=N+1;g.tk={};g.gun={};g.dg=-1;g.c=undefined;}
 g.tk=g.tk||{};g.gun=g.gun||{};return g;}
const nm=r=>{const g=G();return r<g.p?g.D[r-1]:g.D[r-2];};
const hedefR=()=>{const g=G();return g.p>N?N:g.p-1;};
const NAMR=r=>Math.round(3+(N+1-r)*0.6);
function nam(n){try{ITIBAR_SERBEST=true;}catch(e){}try{itibarEkle(n);}finally{try{ITIBAR_SERBEST=false;}catch(e){}}}
function duel(o){duelloBaslat(Object.assign({tip:'trn239',odul:0,sg:0},o));return S.duello;}
/* ---------- günlük turnuvalar ---------- */
const anah=(c,t)=>c+'_'+t;
function trnAc(t){const g=G(),c=S.sehir,k=anah(c,t);if(g.gun[k]===S.gun)return 'Bu turnuvaya bugün girdin; yarın yine gel.';if(S.gt239a&&!S.gt239a.bitti)return 'Önce süren turnuvanı bitir.';
 const f=6*B(c);if(S.para<f)return `Giriş ${f} akçe; paran yetmiyor.`;S.para-=f;g.gun[k]=S.gun;const A=adlar(c,t==='sokak'?'sokak':'arena');
 const rk=i=>A[(hsh(c+t+i+S.gun)>>>3)%A.length];
 S.gt239a=t==='mel'?{t,c,kalan:5,dal:0,bitti:false,son:''}:{t,c,tur:0,bitti:false,rakip:[rk(0),rk(1),rk(2)],sans:null};return null;}
const SANS=[['sarhos','🍶 Rakip sarhoş geldi; ayakta zor duruyor.'],['bicak','🔪 Rakip kemerinde bıçak saklıyor!'],['hile','🎲 Bahisçiler rakibe para bastı; hakem onu kolluyor.'],['baskin','🚨 Subaşı adamları baskın yaptı! Turnuva dağıldı.'],['temiz',''],['temiz','']];
function trnTur(){const A=S.gt239a;if(!A||A.bitti||A.t==='mel')return;const b=B(A.c);
 const P=[{h:13+b,e:1,s:3.3},{h:18+b,e:2,s:3.0},{h:24+b*2,e:3,s:2.7}][A.tur];let h=P.h,e=P.e,s=P.s;A.sans=null;
 if(A.t==='sokak'){const x=SANS[Math.floor(R()*SANS.length)];A.sans=x[0];
  if(x[0]==='baskin'){A.bitti=true;S.son={metin:x[1]+' Giriş paran gitti; yarın yine gel.',chg:[]};return;}
  if(x[0]==='sarhos'){h=Math.round(h*.7);s+=.5;}if(x[0]==='bicak'){h=Math.round(h*1.2);e++;}if(x[0]==='hile'){s=Math.max(1.6,s-.5);}
  if(x[1])setTimeout(()=>{try{window.__tk238f&&window.__tk238f.balon(x[1]);}catch(z){}},350);}
 const d=duel({ad:A.rakip[A.tur],hasar:h,sure:s,ek:e,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'trn'};}
function melHamle(k){const A=S.gt239a;if(!A||A.bitti||A.t!=='mel')return;const b=B(A.c);
 if(k==='dal'){A.dal++;const d=duel({ad:`Meydan kavgası · ${A.kalan} kişi ayakta`,hasar:12+b+A.kalan,sure:2.9,ek:1,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'mel'};return;}
 if(R()<.6){A.kalan--;A.son=`Geride bekledin; iki kişi birbirini yere serdi.`;if(A.kalan<=0)S.son={metin:melBitti(true),chg:[]};}
 else{A.son='Geride beklerken biri arkandan saldırdı!';const d=duel({ad:'Arkadan saldıran',hasar:16+b+A.kalan,sure:2.5,ek:2,kul:SEHIR_KULTUR(A.c)});if(d)d.t239={m:'mel'};}}
function trnKazan(c,t){const g=G();g.tk[c]=1;const n=T_NAM,p=20*B(c);nam(n);S.para+=p;kazan('dovus',16);let m=` Nam +${n}, ${p} akçe.`;
 const r=hedefR(),x=nm(r);if(x&&g.p>1)m+=x.c===c?` 🔥 Artık ${ekle(CAD(c),'in')} namlısı #${r} ${x.ad} meydan okumanı kabul ediyor!`:` Sıradaki namlı #${r} ${x.ad} — ${ekle(CAD(x.c),'de')}.`;
 try{gunlukYaz(`${CAD(c)} ${t==='sokak'?'sokak':'arena'} turnuvasını kazandın.`);}catch(e){}return m;}
function melBitti(z){const A=S.gt239a;A.bitti=true;if(z){let m='🛡 Meydanda ayakta kalan tek kişi sensin!'+trnKazan(A.c,'mel');if(A.dal>=3){nam(4);m+=' Hep öne daldın: kalabalık adını haykırıyor (nam +4).';}return m;}
 return 'Meydan kavgasında yere düştün. Yarın yine gel.';}
/* ---------- namlıya meydan okuma ---------- */
function namliOku(){const g=G(),r=hedefR(),x=nm(r);if(!x||g.p===1)return 'Zaten birincisin.';if(x.c!==S.sehir)return `${x.ad} ${ekle(CAD(x.c),'de')}.`;if(!g.tk[S.sehir])return 'Önce bu şehirde bir turnuva kazanmalısın.';
 if(g.ng===S.gun)return 'Bugün bir namlıyla dövüştün; yarın gel.';g.ng=S.gun;basla(r,null);return null;}
function basla(r,ek){const x=nm(r),b=B(x.c),k=N+1-r;const kb=ek!=='savun'&&r<=12&&R()<.2;
 const d=duel({ad:x.ad,hasar:Math.round((14+k*0.9+b)*(kb?1.15:1)),sure:+(3.4-k*0.055).toFixed(2),ek:Math.min(4,1+Math.floor(k/6))+(kb?1:0),kul:SEHIR_KULTUR(x.c)});
 if(d){d.t239={m:'namli',r,ek:ek||null,kb,ad:x.ad};if(kb)setTimeout(()=>{try{window.__tk238f&&window.__tk238f.balon(`🔪 ${x.ad} kemerinden bir bıçak çekti!`);}catch(e){}},400);}}
function basaAl(r){const g=G();const x=g.D.splice(r-2,1)[0];g.D.unshift(x);g.p=2;}
function namliSonuc(z,T){const g=G(),x=nm(T.r)||{ad:T.ad,c:S.sehir};let m;
 if(T.ek==='savun'){if(z){nam(6);const p=40*B(x.c);S.para+=p;kazan('dovus',14);m=`🛡 ${T.ad} toza düştü. Birinci hâlâ sensin! Nam +6, ${p} akçe.`;}
  else{basaAl(T.r);kazan('dovus',8);m=`${T.ad} seni yendi ve birinciliği aldı. Artık #2'sin.`;try{akisEkle(`${T.ad}, dünya birinciliğini ${S.ad} karşısında kazandı.`,'oyuncu');}catch(e){}}}
 else if(z){const n=NAMR(T.r);g.p=T.r;const p=Math.round(20+6*B(x.c)*(N+1-T.r));nam(n);S.para+=p;kazan('dovus',12+Math.round((N+1-T.r)/2));
  m=`🥊 ${T.ad} yere serildi! Dünya sıralamasında sıran #${g.p}. Nam +${n}, ${p} akçe.`;
  if(g.p===1){nam(40);m+=' 👑 DÜNYANIN EN NAMLI DÖVÜŞÇÜSÜ SENSİN! Nam +40. Artık meydan okuyanlar seni arayacak.';try{akisEkle(`${S.ad} dünya sıralamasında birinci oldu.`,'oyuncu');}catch(e){}}
  else{const y=nm(g.p-1);m+=` Sıradaki: #${g.p-1} ${y.ad} — ${CAD(y.c)}. Orada önce bir turnuva kazan.`;}
  try{gunlukYaz(`Namlı dövüşçü ${T.ad} yere serildi.`);}catch(e){}}
 else{kazan('dovus',6);m=`${T.ad} seni yere serdi. "Bir dahakine," dedi. Yarın tekrar meydan okuyabilirsin.`;}
 if(T.kb){if(z){nam(3);m+=' 🔪 Bıçağını elinden alıp kalabalığa gösterdin (nam +3).';}else if(R()<.4){try{window.__yr224f&&window.__yr224f.yaraAl('Saklı bıçak');m+=' 🔪 Bıçak izini taşıyacaksın.';}catch(e){}}}
 return m;}
/* ---------- düello sonucu ---------- */
function sonuc(z,d){const T=d.t239,A=S.gt239a;
 if(T.m==='namli')return namliSonuc(z,T);
 if(T.m==='mel'){if(!z)return melBitti(false);A.kalan--;kazan('dovus',6);if(A.kalan<=0)return melBitti(true);A.son='Bir rakibi yere serdin.';return `Bir rakibi yere serdin. Ayakta ${A.kalan} kişi kaldı. Öne mi dalacaksın, geride mi bekleyeceksin?`;}
 if(!z){A.bitti=true;let m=`${A.rakip[A.tur]} seni turnuvadan eledi. Yarın yine gel.`;if(A.sans==='bicak'&&R()<.35){try{window.__yr224f&&window.__yr224f.yaraAl('Sokak turnuvasında bıçak');m+=' 🔪 Bıçak izi kaldı.';}catch(e){}}kazan('dovus',6);return m;}
 if(A.tur<2){A.tur++;kazan('dovus',8);return `${A.rakip[A.tur-1]} yere serildi! Sıradaki: ${['','yarı final','final'][A.tur]}.`;}
 A.bitti=true;return `🏆 ${A.t==='sokak'?'Sokak':'Arena'} turnuvasını kazandın!`+trnKazan(A.c,A.t);}
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='trn239'&&d.t239){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=sonuc(z,d);d.chg=fark(p);return;}return _db.apply(this,arguments);};}catch(e){}
/* ---------- birinciye meydan okuyanlar ---------- */
let MO=null;
function meydanOkuyan(){if(window.__ogr240&&window.__ogr240())return;const g=G();if(g.p!==1||MO||S.savas||S.duello||g.dg===S.gun||R()>.08)return;g.dg=S.gun;const r=2+Math.floor(R()*3);
 if(node()){basla(r,'savun');if(S.duello){try{duelloBitir(R()<.5);duelloKapat();}catch(e){S.duello=null;}}return;}MO={r};}
try{const _g=gunIsle;gunIsle=function(){const x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.gt239)meydanOkuyan();}catch(e){}return x;};}catch(e){}
window.__gt239f={G,nm,hedefR,trnAc,trnTur,melHamle,namliOku,basla,sonuc,meydanOkuyan,NAMR,mo:()=>MO,moSet:v=>{MO=v;}};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.gt239{margin:6px 0 8px;border:1px solid #c99a3c;border-radius:14px;padding:9px 10px;background:linear-gradient(160deg,rgba(60,38,14,.94),rgba(22,14,7,.96));color:#f3e2b8}
.gt239 h4{margin:0 0 5px;font-size:15px;display:flex;justify-content:space-between;gap:6px}.gt239 h4 em{font-style:normal;color:#9fe39a;font-size:12.5px}
.gt239 .r2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.gt239 p{margin:4px 0;font-size:12.5px;line-height:1.35}
.gt239 .nd{margin-top:7px;padding:7px 9px;border-radius:10px;background:rgba(0,0,0,.28);font-size:12.5px;line-height:1.35}
html body #app .win .gt239 button{display:block;width:100%;min-height:44px;margin-top:4px;border-radius:11px;border:1px solid rgba(224,179,84,.55);background:linear-gradient(160deg,#7a5a1c,#3e2a0c);color:#fff3d0;font:inherit;font-weight:800;font-size:14px;line-height:1.2}
html body #app .win .gt239 button small{display:block!important;font-weight:600;font-size:11px;opacity:.8}html body #app .win .gt239 button:disabled{opacity:.45}html body #app .win .gt239 button.k{background:linear-gradient(160deg,#8a1f1f,#3e0a0a)}
#mo239{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:14px}
#mo239 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#mo239 h3{margin:0 0 6px;font-size:19px}#mo239 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#mo239 button{display:block;width:100%;min-height:46px;margin-top:7px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#mo239 button.a{background:linear-gradient(160deg,#8a1f1f,#3e0a0a)}#mo239 button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
function namliKutu(){const g=G(),c=S.sehir;if(g.p===1)return `<div class="nd">👑 Dünya sıralamasında birincisin. Meydan okuyanlar zaman zaman karşına çıkar.</div>`;
 const r=hedefR(),x=nm(r),ben=g.p>N?'listede değilsin':'#'+g.p;
 if(x.c!==c)return `<div class="nd">🌍 Dünya sıralaması: sen <b>${ben}</b>. Sıradaki <b>#${r} ${x.ad}</b> — ${ekle(CAD(x.c),'de')}.</div><button data-a="turnuvaHedef" data-c="${x.c}">📍 ${CAD(x.c)} haritada hedefle</button>`;
 const ok=g.tk[c],bugun=g.ng===S.gun;
 return `<div class="nd">🌍 Dünya sıralaması: sen <b>${ben}</b>. <b>#${r} ${x.ad}</b> burada!</div><button class="k" data-gt239="namli" ${!ok||bugun||S.aktif?'disabled':''}>🔥 Meydan oku: #${r} ${x.ad}<small>${!ok?'🔒 önce bu şehirde bir turnuva kazan':bugun?'bugün dövüştün · yarın':'kazanırsan nam +'+NAMR(r)+(r<=12?' · ⚠ temiz olmayabilir':'')}</small></button>`;}
function html(yer){const g=G(),c=S.sehir,A=S.gt239a,f=6*B(c),mes=!!S.aktif;
 let h=`<div class="gt239" data-gt239k="${yer}"><h4><span>${yer==='sokak'?'🎲 Sokak turnuvası':'🏆 Günlük turnuva'} · ${CAD(c)}</span><em>${g.tk[c]?'✅ kazandın':''}</em></h4>`;
 if(A&&!A.bitti&&A.c===c&&((yer==='sokak')===(A.t==='sokak'))){
  if(A.t==='mel')h+=`<p>${A.son||'Beş kişi meydana atıldı; toz duman.'} <b>Ayakta ${A.kalan} rakip.</b></p><div class="r2"><button class="k" data-gt239="dal" ${mes?'disabled':''}>⚔ Öne dal<small>bir rakiple kapış</small></button><button data-gt239="bekle" ${mes?'disabled':''}>🛡 Geride bekle<small>şans: birbirlerini yerler</small></button></div>`;
  else h+=`<p>Sıradaki rakibin: <b>${A.rakip[A.tur]}</b></p><button data-gt239="tur" ${mes?'disabled':''}>⚔ ${['Çeyrek final','Yarı final','Final'][A.tur]} dövüşüne çık<small>${A.t==='sokak'?'🎲 her tur şansa açık':'teke tek'}</small></button>`;}
 else if(yer==='sokak'){const bg=g.gun[anah(c,'sokak')]===S.gun;h+=`<button data-gt239="ac" data-t="sokak" ${bg||mes||S.para<f?'disabled':''}>🎲 Sokak turnuvasına yazıl<small>${bg?'bugün girdin · yarın':`${f} akçe · 3 tur · sarhoş rakip, saklı bıçak, baskın…`}</small></button>`;}
 else{const b1=g.gun[anah(c,'tek')]===S.gun,b2=g.gun[anah(c,'mel')]===S.gun;
  h+=`<div class="r2"><button data-gt239="ac" data-t="tek" ${b1||mes||S.para<f?'disabled':''}>⚔ Teke tek<small>${b1?'bugün girdin':`${f} akçe · 3 tur`}</small></button><button data-gt239="ac" data-t="mel" ${b2||mes||S.para<f?'disabled':''}>🛡 Meydan kavgası<small>${b2?'bugün girdin':`${f} akçe · 5 kişi`}</small></button></div>`;}
 return h+namliKutu()+'</div>';}
function yerlestir(){try{if(!S||S.ekran!=='oyun'||!S.sehir)return;const w=document.querySelector('#app .win');if(!w)return;let t=null,ref=null;const aon=document.querySelector('#app .arenasek button.on');
 if(S.panel==='arka'&&UI.ak201==='dovus'){t='sokak';ref=w.querySelector('.seg.segtile');}
 else if(S.panel==='arena'&&aon&&aon.dataset.k==='turnuva'){t='arena';ref=w.querySelector('.arenasek');}
 const eski=w.querySelector('.gt239');if(!t){if(eski)eski.remove();return;}const yeni=html(t);if(eski&&eski.outerHTML===yeni)return;if(eski)eski.remove();if(ref)ref.insertAdjacentHTML('afterend',yeni);else w.insertAdjacentHTML('afterbegin',yeni);}catch(e){}}
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kr226||document.querySelector('#bl208,#sy220,#nr225,#vs227,#ki237,#tk238k'));
function moCiz(){let o=document.getElementById('mo239');if(!MO||mesgul()){if(o)o.remove();return;}const x=nm(MO.r);
 const h=`<div class="k"><h3>⚔ Meydan okuma!</h3><p><b>${x.ad}</b> (#${MO.r}) karşına dikildi: "Dünyanın en namlı dövüşçüsü sen misin? Göster bakalım!"</p><button class="a" data-mo239="evet">⚔ Kabul et<small>kazanırsan nam +6 · kaybedersen birincilik onun</small></button><button data-mo239="hayir">🏃 Reddet<small>korkak derler · birincilik onun olur</small></button></div>`;
 if(!o){o=document.createElement('div');o.id='mo239';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{yerlestir();moCiz();}catch(e){}return x;};
try{new MutationObserver(()=>{if(!S||(S.panel!=='arka'&&S.panel!=='arena'))return;const g=document.querySelector('#app .gt239');const want=S.panel==='arka'?'sokak':'arena';if(!g||g.dataset.gt239k!==want)yerlestir();}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});}catch(e){}
function bildir(m){if(!m)return;try{if(window.__tk238f)window.__tk238f.balon(m);else toast(m);}catch(e){}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gt239],[data-mo239]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();const k=b.dataset.gt239;
 if(k==='ac'){const m=trnAc(b.dataset.t);if(m){bildir(m);return;}try{kaydet();}catch(e){}if(b.dataset.t!=='mel')trnTur();render();return;}
 if(k==='tur'){trnTur();render();return;}
 if(k==='dal'||k==='bekle'){melHamle(k);try{kaydet();}catch(e){}render();return;}
 if(k==='namli'){const m=namliOku();if(m){bildir(m);return;}render();return;}
 const M=MO;MO=null;const o=document.getElementById('mo239');if(o)o.remove();if(!M)return;
 if(b.dataset.mo239==='evet'){basla(M.r,'savun');render();}
 else{const x=nm(M.r);basaAl(M.r);S.son={metin:`Meydan okumayı reddettin. ${x.ad} birinciliği aldı; sen #2'sin.`,chg:[]};try{kaydet();}catch(e){}render();}},true);
})();
