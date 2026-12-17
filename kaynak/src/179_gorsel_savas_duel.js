/* ================= ADIM 179: BOYALI GÖRSELLER — düello rakibi pozları + savaş meydanı arazileri ve birlik blokları =================
   Düello: rakibin 7 duruşu (hazır, soldan, sağdan, tepeden, sol kapalı, sağ kapalı, dengesi bozuk) gerçek resim.
     Osmanlı/İran/Kırım diyarında Pehlivan, arka sokak ve çetede Kabadayı, Avrupa'da paralı asker.
     Çıplak yumruk dövüşü (sokak) eski çizimle kalır.
   Savaş: 4 arazinin boyalı manzarası; piyade/okçu/süvari blokları emirlere göre ilerler, çarpışır, ok yağdırır. */
(function(){
if(typeof window==='undefined'||window.__gs179)return;window.__gs179=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__gsTmp=fab(f);try{(0,eval)(ad+'=window.__gsTmp');}catch(e){}}
/* ---------- DÜELLO ---------- */
const POZ={sol:2,sag:3,ust:4,gsol:5,gsag:6,acik:7};
const DOGU=['osm','saf','kir','mem','arap','tatar'];
const HAV={osm:['pehlivan','yeniceri','pehlivan'],kir:['tatar','tatarok'],saf:['kizilbas','arap','bedevi'],mos:['moskof','tatar'],leh:['landsk','moskof','parali'],alm:['landsk','parali'],fra:['eskrim','parali'],ita:['eskrim','parali','korsan'],ven:['eskrim','korsan','parali'],arap:['arap','bedevi'],mem:['arap','bedevi']};
const CETE=['kabadayi','bicakci','dervis','yumruk2','korsan'];const HAYDUT=['dervis','bicakci','bedevi','kabadayi','tatar'];
function hs(x){let h=7;x=String(x||'');for(let i=0;i<x.length;i++)h=(Math.imul(h,31)+x.charCodeAt(i))>>>0;return h;}
function set(d){if(d.set179)return d.set179;const ad=String(d.ad||'').replace(/\s*\(\d+\/\d+\)$/,'');let L;
 if(d.tip==='sokak')L=['yumruk','yumruk2'];
 else if(['cetelider','cetekapi','arka'].includes(d.tip)||d.cete)L=CETE;
 else if(/haydut|eşkıya|reis|çete|yol kesen|Deli|Kara|Kanlı/i.test(ad)||d.tip==='ogrreis')L=HAYDUT;
 else if(/korsan|reis/i.test(ad))L=['korsan','bicakci'];
 else{let k=d.kul;try{if(!k&&S.sehir&&typeof SEHIR_KULTUR==='function')k=SEHIR_KULTUR(S.sehir);}catch(e){}L=HAV[k]||HAV.osm;}
 return d.set179=L[hs(ad)%L.length];}
bagla('rakipSVG',f=>function(d){const o=f.apply(this,arguments);try{if(!d)return o;
  const A=d.faz==='sonuc'?d.anim:null;let h=A?A.h:d.hamle;let n=POZ[h]||1;const st=set(d);
  const ok=(o.match(/<path class="dok"[^>]*\/>/g)||[]).join('');const H=HAMLE2[h]||{};
  const img=(k,cls)=>`<g class="dimg ${cls||''}"><svg x="0" y="-44" width="300" height="384" viewBox="${(k-1)*360} 0 360 470" preserveAspectRatio="xMidYMid meet"><image href="kart/duel/${st}.webp" width="2520" height="470"/></svg></g>`;
  const iz=(dd,cls)=>`<path d="${dd}" class="dslash ${cls||''}" pathLength="100"/>`;
  const ARC={sol:'M10 40 Q120 10 250 230',sag:'M290 40 Q180 10 50 230',ust:'M150 -40 Q185 110 150 300'};
  let fig='',fx='';
  if(!A){/* hazırlık: hazır duruştan saldırı duruşuna geçer (omuz, kol kalkar) */
   if(n!==1){fig=`<g class="dgov">${img(1,'dhaz')}${img(n,'dyuk'+(H.k==='sal'?' dsal':''))}</g>`;}else fig=`<g class="dgov">${img(1,'dnefes')}</g>`;}
  else{const vur=A.t==='vur'||A.vur>0,biz=A.c==='vsol'||A.c==='vsag';
   if(H.k==='sal'&&(A.t==='yedi'||A.t==='takas'||A.t==='blok')){/* rakip vurdu: öne atılır, kılıç izi */
    fig=`<g class="dgov dlunge">${img(POZ[h]||1)}</g>`;fx+=iz(ARC[h]||ARC.sol,A.t==='blok'?'kesik':'');
    if(A.t==='blok')fx+=`<g class="dclang" transform="translate(${h==='sol'?70:h==='sag'?230:150} ${h==='ust'?40:120})"><circle r="16" fill="#fff3c0"/>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M0 0 L${Math.round(Math.cos(j*0.785)*34)} ${Math.round(Math.sin(j*0.785)*34)}" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;}
   if(biz&&(vur||A.t==='blok')){/* senin vuruşun: iz rakibin üstünden geçer, sarsılır */
    const sol=A.c==='vsol';fig=`<g class="dgov ${vur?(sol?'drec-s':'drec-g'):'dsek'}">${img(vur?7:(POZ[h]||1))}</g>`;
    fx+=iz(sol?'M-10 70 Q140 120 300 250':'M310 70 Q160 120 0 250',vur?'biz':'biz kesik');
    if(vur)fx+=`<g class="dkan" transform="translate(150 130)">${[0,1,2,3,4,5].map(j=>`<circle r="3" fill="#a3140c" style="--dx:${Math.round(Math.cos(j*1.1+(sol?0:3))*46)}px;--dy:${Math.round(Math.sin(j*1.3)*30-10)}px"/>`).join('')}</g>`;}
   if(!fig)fig=`<g class="dgov">${img(n)}</g>`;}
  return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet" class="dsvg179"><ellipse cx="150" cy="331" rx="84" ry="11" fill="#000" opacity=".4"/>${fig}${fx}${ok}</svg>`;}catch(e){return o;}});
/* ---------- SAVAŞ MEYDANI ---------- */
const f2=n=>(+n).toFixed(1);
function blok(ad,x,y,w,cls,st,oran){const H={biz_piyade:335,biz_okcu:279,biz_suvari:232,dusman_piyade:322,dusman_suvari:199,dusman_okcu:307,biz_top:225,biz_piyade2:296,dusman_piyade2:258,dusman_suvari2:229,dusman_suvari3:257}[ad]||300;const sc=Math.max(0.72,Math.min(1,0.6+0.4*(oran==null?1:oran)));const ww=w*sc,hh=ww*H/420;
 return `<g class="${cls||''}" style="${st||''}"><ellipse cx="${f2(x+ww/2)}" cy="${f2(y+hh-3)}" rx="${f2(ww*0.46)}" ry="${f2(hh*0.12)}" fill="#000" opacity=".35"/><image href="kart/savas/${ad}.webp" x="${f2(x+(w-ww)/2)}" y="${f2(y+(w*H/420-hh))}" width="${f2(ww)}" height="${f2(hh)}" class="sbimg"/></g>`;}
bagla('savasAlaniSVG',f=>function(sv,ciplak){if(!ciplak)return f.apply(this,arguments);try{
 const A=sv.arazi||'ova',an=sv.anim||'';if(!sv.bg179){const kis=(typeof mevsim==='function'&&mevsim()==='kis');const V={ova:['ova','koy','nehir','bataklik'],tepe:['tepe','tepe','koy'],orman:['orman','nehir','bataklik'],gecit:['gecit','gecit']}[A]||['ova'];sv.bg179=(sv.kusatma||sv.kus)?(Math.random()<0.5?'kusatma':'kusatma2'):kis&&Math.random()<0.7?'kar':V[Math.floor(Math.random()*V.length)];const h=hs(sv.dusman.ad);sv.dv179={p:h%2?'dusman_piyade2':'dusman_piyade',s:['dusman_suvari','dusman_suvari2','dusman_suvari3'][h%3]};}const DV=sv.dv179||{p:'dusman_piyade',s:'dusman_suvari'};const yen=S.civ&&S.civ.k==='osm'&&Object.keys(S.ordu||{}).some(k=>/yeni|tufek|tüfek/.test(k));const top=Object.keys(S.ordu||{}).some(k=>/top/.test(k));const oran=orduOran();const kp=sv.komp||'karma';
 const dOran=Math.max(0,sv.dusman.sayi)/Math.max(1,sv.ilk||sv.dusman.sayi||1);const bOran=Math.min(1,(orduSay()||1)/Math.max(1,sv.biz||orduSay()||1));
 const pCls=an==='merkez'||an==='yedek'?'ilerle':'',sCls=an==='kanat'?'hucum':'';
 let g='';
 /* bizim ordu (solda, sağa bakar) */
 if(oran.okcu>0.02)g+=blok('biz_okcu',-4,8,94,'','',bOran);
 g+=blok(yen?'biz_piyade2':'biz_piyade',62,30,106,pCls+(an==='kalkan'?' sbtut':''),'',bOran);
 if(oran.suvari>0.02)g+=blok('biz_suvari',18,84,112,sCls,'',bOran);if(top)g+=blok('biz_top',-8,92,90,'','',1);
 if(an==='yedek')g+=`<g class="yedekgel">${blok('biz_piyade',-10,50,70,'','',1)}</g>`;
 if(an==='pusu')g+=`<g class="pusucik">${blok('biz_piyade',200,0,64,'','',1)}</g>`;
 let dh='';
 if(kp==='okcu'||kp==='karma')dh+=blok('dusman_okcu',232,6,92,'','',dOran);
 dh+=blok(DV.p,164,30,104,'','',dOran);
 if(kp==='suvari'||kp==='karma')dh+=blok(DV.s,196,92,112,'','',dOran);
 g+=`<g class="${an&&(sv.sonNiyet==='hucum'||sv.sonNiyet==='kanat')?'dsaldir':an==='merkez'?'karsila':''}${an&&sv.son&&sv.son.iyi?' sbvur':''}">${dh}</g>`;
 /* sancaklar */
 g+=`<g class="bayrak"><line x1="150" y1="14" x2="150" y2="40" stroke="#2a1a0a" stroke-width="1.2"/><path d="M150 14 h14 l-3.5 3.5 3.5 3.5 h-14z" fill="#b3261e"/></g><g class="bayrak"><line x1="170" y1="14" x2="170" y2="40" stroke="#2a1a0a" stroke-width="1.2"/><path d="M170 14 h-14 l3.5 3.5 -3.5 3.5 h14z" fill="#2a2a2a"/></g>`;
 /* oklar */
 if(an&&sv.sonNiyet==='ok'){for(let i=0;i<22;i++){const x0=258+(i%4)*6,y0=40+(i%6)*5,dx=-(150+((i*37)%50)),dy=((i*13)%40)-6;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(0.3+i*0.045).toFixed(2)}s" stroke="#2a0a06" stroke-width="1.3"/>`;}}
 if(an==='okcu'||an==='pusu'){for(let i=0;i<26;i++){const x0=40+(i%4)*6,y0=36+(i%6)*5,dx=150+((i*37)%50),dy=((i*13)%40)-4;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i*0.045).toFixed(2)}s" stroke="#1a0f08" stroke-width="1.3"/>`;}}
 if(an)g+=Array.from({length:6},(_,i)=>`<ellipse class="toz" cx="${150+i*9}" cy="${70+i*11}" rx="16" ry="7" fill="#d8c8a0" style="animation-delay:${(0.8+i*0.1).toFixed(2)}s"/>`).join('');
 if(an==='merkez'||an==='kanat'||an==='yedek'||an==='kalkan')g+=Array.from({length:10},(_,i)=>`<circle class="kv3" cx="${160+(i%3)*7}" cy="${50+i*7}" r="1.7" fill="#ffd27a" style="animation-delay:${(1+i*0.07).toFixed(2)}s"/>`).join('');
 return `<svg viewBox="0 0 320 150" class="savasalan sb179" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/arazi_${sv.bg179||'ova'}.jpg" x="0" y="-15" width="320" height="180" preserveAspectRatio="xMidYMid slice"/><rect width="320" height="150" fill="#1a0e04" opacity=".12"/>${g}<rect width="320" height="150" fill="url(#sb179v)"/><defs><radialGradient id="sb179v" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs></svg>`;
 }catch(e){if(window.console)console.error('gs179',e);return f.apply(this,arguments);}});
try{bagla('savasSonTamHTML',f=>function(){const h=f.apply(this,arguments);try{const r=S.savas&&S.savas.sonuc;return h.replace('class="duelfs svfs','class="duelfs svfs '+(r==='zafer'?'gs179z':'gs179y'));}catch(e){return h;}});}catch(e){}
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='gs179css';st.textContent=`

.gs179z::before,.gs179y::before{content:'';position:fixed;inset:0;background:url(kart/mekan/sonuc_zafer.jpg) center/cover;filter:brightness(.42);z-index:0}.gs179y::before{background-image:url(kart/mekan/sonuc_yenilgi.jpg);filter:brightness(.45)}.gs179z .dsonuc,.gs179y .dsonuc{position:relative;z-index:1}.gs179z .fsarka,.gs179y .fsarka{display:none}
.dimg{filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}g.dimg{transform-box:view-box!important;transform-origin:150px 340px!important}
.dsvg179 .dgov{transform-box:fill-box;transform-origin:50% 100%}
.dsvg179 .dnefes{transform-box:fill-box;transform-origin:50% 100%;animation:gsNef 2.2s ease-in-out infinite}
@keyframes gsNef{50%{transform:scaleY(1.012) translateY(-1px)}}
.dsvg179 .dhaz{animation:gsHaz .42s ease-in forwards}@keyframes gsHaz{to{opacity:0}}
.dsvg179 .dyuk{opacity:0;transform-box:fill-box;transform-origin:50% 100%;animation:gsYuk .42s ease-out forwards}
.dsvg179 .dyuk.dsal{animation:gsYuk .42s ease-out forwards,gsGer 1.4s .42s ease-in-out infinite}
@keyframes gsYuk{0%{opacity:0;transform:scale(.97) translateY(2px)}100%{opacity:1;transform:none}}
@keyframes gsGer{50%{transform:scale(1.025) translateY(-2px) rotate(.6deg)}}
.dsvg179 .dlunge{animation:gsLunge .42s cubic-bezier(.2,.9,.3,1)}
@keyframes gsLunge{0%{transform:none}30%{transform:translateY(14px) scale(1.2)}100%{transform:none}}
.dsvg179 .drec-s{animation:gsRecS .5s ease-out}.dsvg179 .drec-g{animation:gsRecG .5s ease-out}
@keyframes gsRecS{0%{filter:brightness(1.7) sepia(.6) hue-rotate(-25deg) saturate(2.5)}25%{transform:translateX(16px) rotate(5deg) scale(.94)}100%{transform:none}}
@keyframes gsRecG{0%{filter:brightness(1.7) sepia(.6) hue-rotate(-25deg) saturate(2.5)}25%{transform:translateX(-16px) rotate(-5deg) scale(.94)}100%{transform:none}}
.dsvg179 .dsek{animation:gsSek .3s ease-out}@keyframes gsSek{40%{transform:translateY(-3px) scale(1.02)}}
.dslash{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 6px #ffe7a0);animation:gsIz .45s ease-out forwards;opacity:.95}
.dslash.biz{stroke:#ffe0a0;stroke-width:7}
.dslash.kesik{animation:gsIzK .4s ease-out forwards}
@keyframes gsIz{0%{stroke-dashoffset:100;opacity:1}45%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0;stroke-width:2}}
@keyframes gsIzK{0%{stroke-dashoffset:100;opacity:1}50%{stroke-dashoffset:45;opacity:1}100%{stroke-dashoffset:45;opacity:0}}
.dclang{opacity:0;animation:gsClang .45s .15s ease-out forwards}@keyframes gsClang{0%{opacity:1;transform-box:fill-box}100%{opacity:0}}
.dkan circle{animation:gsKan .6s ease-out forwards}@keyframes gsKan{to{transform:translate(var(--dx),var(--dy));opacity:0}}
@keyframes gs179vur{0%{transform:translateY(0)}30%{transform:translateY(-6px) scale(1.03)}100%{transform:none}}
@keyframes gs179sars{0%{filter:brightness(2.2) sepia(1) hue-rotate(-30deg) saturate(4)}35%{transform:translateX(8px) rotate(2deg)}100%{transform:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}}
.sb179 .sbimg{filter:drop-shadow(0 2px 2px rgba(0,0,0,.7))}
.sb179 .sbtut{animation:gs179tut .9s ease-in-out}@keyframes gs179tut{30%{transform:translateX(-4px)}60%{transform:translateX(3px)}100%{transform:none}}
.sb179 .sbvur .sbimg{animation:gs179kir 1.6s ease-out}@keyframes gs179kir{40%{filter:brightness(1.8) sepia(.6) hue-rotate(-20deg)}100%{filter:drop-shadow(0 2px 2px rgba(0,0,0,.7))}}`;document.head.appendChild(st);}
})();
