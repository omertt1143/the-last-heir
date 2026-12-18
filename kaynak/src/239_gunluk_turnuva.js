/* ================= ADIM 239: ŞEHİR TURNUVA MERDİVENİ (arka sokak + arena) =================
   Kullanıcı isteği:
   · Her şehrin arka sokağında ve arenasında 20 kişilik bir turnuva sıralaması var. Listeye 20.'den başlarsın,
     her gün 1 kez bir üstündekine meydan okursun; yenersen yerini alırsın, yenilirsen 1 sıra düşersin.
   · Sıra yükseldikçe rakip sertleşir. Nam iki yerde AYNI oranda, kazanmak zor.
   · 1. olunca o şehrin şampiyonusun: normal günlerde rastgele meydan okuyanlar çıkar (kabul et ya da sıran düşer).
   · Arka sokakta sıran yükseldikçe (ilk 12) güvenli olmayan dövüşler başlar: rakip bıçak saklayabilir;
     yenilirsen kalıcı yara alabilirsin, yenersen bıçağı alır, fazladan nam kazanırsın. */
(function(){
if(typeof window==='undefined'||window.__gt239)return;window.__gt239=1;
const R=Math.random,node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const AD={sokak:{ik:'🥊',ad:'Arka sokak turnuvası',yer:'arka sokak',gen:'arka sokaklarının',unv:'Sokağın Şampiyonu'},arena:{ik:'🏆',ad:'Arena turnuvası',yer:'arena',gen:'arenasının',unv:'Arenanın Şampiyonu'}};
const LAK=['Demir Yumruk','Kara Pehlivan','Kemik Kıran','Aslan','Tek Göz','Boğa','Çelik Bilek','Şimşek','Kurt','Deli','Yenilmez','Altın Kılıç','Kızıl','Topal','Sağır','Uzun','Kel','Bıçkın','Arslan Yürek','Gölge'];
const N=20;
const st=()=>{const x=S.gt239=S.gt239||{};x.c=x.c||{};return x;};
const B=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
function liste(c,t){const C=st().c[c]=st().c[c]||{};let Y=C[t];if(Y&&Y.L)return Y;let A=[];try{const K=kulIsim(c);A=[...new Set((t==='sokak'?(K.h||[]).concat(K.s||[]):(K.a||[]).concat(K.s||[],K.h||[])))];}catch(e){}if(!A.length)A=['Yiğit','Pehlivan','Hasan','Ali','Veli'];
 const L=[],G=new Set();for(let i=0,j=0;L.length<N&&j<400;j++){const h=hsh(c+t+'L'+j);const a=A[h%A.length],x=`${a} "${LAK[(h>>>6)%LAK.length]}"`;if(L.includes(x)||(G.has(a)&&j<120))continue;G.add(a);L.push(x);}
 Y=C[t]={L,p:N+1,gun:-1,dg:-1,zafer:0};return Y;}           /* p: oyuncunun sırası (21 = listede değil) */
const sira=(c,t)=>liste(c,t).p;
const nm=(Y,r)=>r<Y.p?Y.L[r-1]:Y.L[r-2];          /* L: yalnız rakipler; oyuncu Y.p sırasında araya girer */
function basaAl(Y,r){const x=Y.L.splice(r-2,1)[0];Y.L.unshift(x);Y.p=2;}
function zor(r,b){const k=(N+1-r);return {h:Math.round(11+k*0.95+b),e:Math.min(4,Math.floor(k/5)),s:+(3.7-k*0.07).toFixed(2)};}
const NAMR=r=>Math.round(2+(N+1-r)*0.5);           /* #20 için 2, #1 için 12 — iki turnuvada aynı */
const BIR_NAM=40;
function nam(n){try{ITIBAR_SERBEST=true;}catch(e){}try{itibarEkle(n);}finally{try{ITIBAR_SERBEST=false;}catch(e){}}}
const bicakli=(t,r)=>t==='sokak'&&r<=12&&R()<.22;
function basla(c,t,r,ek){const Y=liste(c,t),b=B(c),P=zor(r,b),ad=nm(Y,r);const kb=bicakli(t,Math.min(r,Y.p));
 duelloBaslat({tip:'trn239',ad,hasar:Math.round(P.h*(kb?1.15:1)),sure:P.s,ek:P.e+(kb?1:0),odul:0,sg:0,kul:SEHIR_KULTUR(c)});
 const d=S.duello;if(d){d.t239={c,t,r,kb,ek:ek||null,ad};if(kb)setTimeout(()=>{try{window.__tk238f&&window.__tk238f.balon(`🔪 ${ad} kemerinden bir bıçak çekti! Bu dövüş temiz değil.`);}catch(e){}},400);}}
function meydan(t){const c=S.sehir,Y=liste(c,t);if(Y.gun===S.gun)return 'Bugün turnuvada dövüştün; yarın yine gel.';if(Y.p===1)return 'Zaten birincisin; meydan okuyanları bekle.';
 const b=B(c),f=5*b;if(S.para<f)return `Giriş ${f} akçe; paran yetmiyor.`;S.para-=f;Y.gun=S.gun;basla(c,t,Y.p-1);return null;}
function sonuc(z,T){const Y=liste(T.c,T.t),b=B(T.c),ad=T.ad||nm(Y,T.r),A=AD[T.t];let m;
 if(T.ek==='savun'){ /* birinciliği savunma */
  if(z){const n=6;nam(n);const p=25*b;S.para+=p;kazan('dovus',14);m=`🛡 ${ad} toza düştü. ${A.unv} hâlâ sensin! Nam +${n}, ${p} akçe.`;}
  else{basaAl(Y,T.r);kazan('dovus',8);m=`${ad} seni yendi ve birinciliği aldı. Artık #2'sin.`;try{akisEkle(`${ad}, ${CITIES[T.c].ad} ${A.gen.replace('nın','nda').replace('sının','sında')} ${S.ad}'i yenip birinci oldu.`,'oyuncu');}catch(e){}}}
 else if(z){const n=NAMR(T.r);Y.p=T.r;Y.zafer++;
  const p=Math.round(3*b*(N+1-T.r)/2);nam(n);S.para+=p;kazan('dovus',10+Math.round((N+1-T.r)/2));
  m=`🥊 ${ad} yere serildi! Sıran: #${Y.p}. Nam +${n}, ${p} akçe.`;
  if(Y.p===1){nam(BIR_NAM);m+=` 👑 ${CITIES[T.c].ad} ${A.gen} BİRİNCİSİN! Nam +${BIR_NAM}. Artık meydan okuyanlar seni arayacak.`;try{akisEkle(`${S.ad}, ${CITIES[T.c].ad} ${A.yer} turnuvasında birinci oldu.`,'oyuncu');}catch(e){}try{gunlukYaz(`${CITIES[T.c].ad} ${A.unv} oldun.`);}catch(e){}}}
 else{kazan('dovus',6);if(Y.p<N)Y.p++;m=`${ad} seni yendi.${Y.p<=N?` Sıran #${Y.p}.`:''} Yarın yine dene.`;}
 if(T.kb){if(z){nam(3);m+=' 🔪 Bıçağını elinden alıp kalabalığa gösterdin (nam +3).';}
  else if(R()<.4){try{const f=window.__yr224f;if(f&&f.yaraAl){f.yaraAl('Arka sokakta saklı bıçak');m+=' 🔪 Bıçak izini taşıyacaksın.';}}catch(e){}}
  else{const k=Math.round(S.para*.08);S.para=Math.max(0,S.para-k);m+=` 🔪 Bıçak yarası; hekime ${k} akçe gitti.`;}}
 return m;}
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='trn239'&&d.t239){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=sonuc(z,d.t239);d.chg=fark(p);return;}return _db.apply(this,arguments);};}catch(e){}
/* ---- birinciye meydan okuyanlar ---- */
let MO=null;
function meydanOkuyan(){if(MO||S.savas||S.duello)return;const sh=[];for(const c in (st().c||{}))for(const t of ['sokak','arena']){const Y=st().c[c][t];if(Y&&Y.p===1)sh.push([c,t]);}if(!sh.length)return;
 const [c,t]=sh[Math.floor(R()*sh.length)];const Y=liste(c,t);if(Y.dg===S.gun)return;
 const burada=S.sehir===c;if(!(burada||(t==='sokak'&&R()<.3)))return;if(R()>.12)return;Y.dg=S.gun;const r=2+Math.floor(R()*3);
 if(node()){basla(c,t,r,'savun');if(S.duello){try{duelloBitir(R()<.5);duelloKapat();}catch(e){S.duello=null;}}return;}
 MO={c,t,r};}
try{const _g=gunIsle;gunIsle=function(){const x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')meydanOkuyan();}catch(e){}return x;};}catch(e){}
window.__gt239f={nm,liste,sira,meydan,sonuc,basla,zor,NAMR,meydanOkuyan,AD};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.gt239{margin:6px 0 8px;border:1px solid #c99a3c;border-radius:14px;padding:9px 10px;background:linear-gradient(160deg,rgba(60,38,14,.94),rgba(22,14,7,.96));color:#f3e2b8}
.gt239 h4{margin:0 0 4px;font-size:15.5px;display:flex;justify-content:space-between;gap:6px}.gt239 h4 em{font-style:normal;color:#ffd77a}
.gt239 .ls{display:flex;flex-direction:column;gap:2px;margin:4px 0 6px;font-size:12.5px}.gt239 .ls span{display:flex;justify-content:space-between;padding:3px 8px;border-radius:7px;background:rgba(255,255,255,.05)}.gt239 .ls span.ben{background:rgba(224,179,84,.28);font-weight:800}.gt239 .ls span.hd{background:rgba(160,40,30,.35)}
.gt239 p{margin:0 0 4px;font-size:12px;line-height:1.35;opacity:.85}
.gt239 button{display:block;width:100%;min-height:44px;margin-top:4px;border-radius:11px;border:1px solid rgba(224,179,84,.55);background:linear-gradient(160deg,#7a5a1c,#3e2a0c);color:#fff3d0;font:inherit;font-weight:800;font-size:14.5px}
html body #app .win .gt239 button small{display:block!important;font-weight:600;font-size:11px;opacity:.8}.gt239 button:disabled{opacity:.45}
#mo239{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:14px}
#mo239 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#mo239 h3{margin:0 0 6px;font-size:19px}#mo239 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#mo239 button{display:block;width:100%;min-height:46px;margin-top:7px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#mo239 button.a{background:linear-gradient(160deg,#8a1f1f,#3e0a0a)}#mo239 button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
function html(t){const c=S.sehir,Y=liste(c,t),A=AD[t],b=B(c),f=5*b,mes=!!S.aktif,p=Y.p,bugun=Y.gun===S.gun;
 const ben=p<=N?p:N+1;const bas=Math.max(1,Math.min(ben-2,N-3)),son=Math.min(N,bas+3);const satir=[];
 for(let r=bas;r<=son;r++){if(r===p)satir.push(`<span class="ben"><b>#${r} Sen</b><i>${r===1?'👑':''}</i></span>`);else satir.push(`<span class="${r===p-1||(p>N&&r===N)?'hd':''}"><b>#${r} ${nm(Y,r)}</b><i>${r===p-1||(p>N&&r===N)?'⚔ hedef':''}</i></span>`);}
 if(p>N)satir.push(`<span class="ben"><b>Sen · listede değilsin</b><i>#20'yi yen</i></span>`);
 const r=p>N?N:p-1;const hedef=p>1?nm(Y,r):null;
 return `<div class="gt239" data-gt239k="${t}"><h4><span>${A.ik} ${A.ad}</span><em>${p>N?'—':'#'+p}/20</em></h4><div class="ls">${satir.join('')}</div>
 ${p===1?`<p>👑 Birincisin. Meydan okuyanlar zaman zaman karşına çıkar; kaçarsan sıran düşer.</p>`:`<button data-gt239="mo" data-t="${t}" ${bugun||mes||S.para<f?'disabled':''}>${bugun?'Bugün dövüştün · yarın yine gel':`⚔ #${r} ${hedef} ile dövüş`}<small>${bugun?'günde 1 kez':`giriş ${f} akçe · kazanırsan nam +${NAMR(r)}${t==='sokak'&&r<=12?' · ⚠ temiz olmayabilir':''}`}</small></button>`}</div>`;}
function yerlestir(){try{if(!S||S.ekran!=='oyun'||!S.sehir)return;const w=document.querySelector('#app .win');if(!w)return;let t=null,ref=null;
 const aon=document.querySelector('#app .arenasek button.on');
 if(S.panel==='arka'&&UI.ak201==='dovus'){t='sokak';ref=w.querySelector('.seg.segtile');}
 else if(S.panel==='arena'&&aon&&aon.dataset.k==='turnuva'){t='arena';ref=w.querySelector('.arenasek');}
 const eski=w.querySelector('.gt239');if(!t){if(eski)eski.remove();return;}const yeni=html(t);if(eski&&eski.outerHTML===yeni)return;if(eski)eski.remove();if(ref)ref.insertAdjacentHTML('afterend',yeni);else w.insertAdjacentHTML('afterbegin',yeni);}catch(e){}}
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kr226||document.querySelector('#bl208,#sy220,#nr225,#vs227,#ki237,#tk238k'));
function moCiz(){let o=document.getElementById('mo239');if(!MO||mesgul()){if(o)o.remove();return;}const Y=liste(MO.c,MO.t),ad=nm(Y,MO.r),A=AD[MO.t];
 const h=`<div class="k"><h3>⚔ Meydan okuma!</h3><p><b>${ad}</b> (#${MO.r}) ${MO.t==='sokak'?'yolunu kesti':'arenada adını haykırdı'}: "${CITIES[MO.c].ad}${MO.t==='sokak'?' sokaklarının':' arenasının'} birincisi sen misin? Göster bakalım!"</p>
 <button class="a" data-mo239="evet">⚔ Kabul et<small>kazanırsan nam +6 · kaybedersen birincilik onun</small></button><button data-mo239="hayir">🏃 Reddet<small>korkak derler · sıran 1 düşer</small></button></div>`;
 if(!o){o=document.createElement('div');o.id='mo239';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{yerlestir();moCiz();}catch(e){}return x;};
try{new MutationObserver(()=>{const g=document.querySelector('#app .gt239');const want=S&&S.panel==='arka'?'sokak':'arena';if(!g||g.dataset.gt239k!==want)yerlestir();}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});}catch(e){}
function bildir(m){if(!m)return;try{if(window.__tk238f)window.__tk238f.balon(m);else toast(m);}catch(e){}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gt239],[data-mo239]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.gt239==='mo'){const m=meydan(b.dataset.t);if(m){bildir(m);return;}try{kaydet();}catch(e){}render();return;}
 const M=MO;MO=null;const o=document.getElementById('mo239');if(o)o.remove();if(!M)return;
 if(b.dataset.mo239==='evet'){basla(M.c,M.t,M.r,'savun');render();}
 else{const Y=liste(M.c,M.t);basaAl(Y,M.r);S.son={metin:`Meydan okumayı reddettin. ${Y.L[0]} birinciliği aldı; sen #${Y.p}sın.`,chg:[]};try{kaydet();}catch(e){}render();}},true);
})();
