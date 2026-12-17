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
.d177t{display:flex!important;flex-direction:column;align-items:center;justify-content:center;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#3a2a1a,#1e140c);color:#f3e6c6;font-family:inherit;font-size:14px;line-height:1.1;position:relative;padding:4px 2px}
.d177t b{display:block;font-size:22px}.d177t small{display:block;font-size:10px;color:#c9b48a;margin-top:2px}.d177t i{position:absolute;top:3px;right:6px;font-style:normal;font-size:12px;color:#f2c75c}
.d177t.agir{background:linear-gradient(180deg,#5a2a10,#2a1206);border-color:#f2a040;box-shadow:0 0 10px rgba(242,160,64,.4)}
.d177nb{margin-top:4px!important}.d177nb .bar i{transition:width .3s}
.d177n{margin-left:6px;border-radius:9px;border:1px solid rgba(201,154,60,.6);background:rgba(0,0,0,.35);color:#f3e6c6;font-family:inherit;font-size:12.5px;padding:4px 8px;white-space:nowrap}.d177n small{color:#8fd08f;margin-left:3px}
.d177not{font-size:12px!important;margin:4px 0 0!important}
.d177st{position:absolute;left:50%;top:2%;pointer-events:none;transform:translateX(-50%);z-index:3;background:rgba(242,199,92,.92);color:#3a2008;font-weight:bold;padding:6px 14px;border-radius:20px;font-size:16px;white-space:nowrap;animation:d177nabiz .5s ease-in-out infinite alternate;box-shadow:0 0 18px rgba(242,199,92,.8)}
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
@media (max-height:700px){.d177b button{min-height:50px!important}.d177t b{font-size:18px}}`;document.head.appendChild(st);}
window.__dt177={BEDEL,tip};
})();
