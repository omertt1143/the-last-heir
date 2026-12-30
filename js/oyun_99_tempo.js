/* ===== TEMPO (30 Aralık): deneyim botunun bulduğu yorucu yerler (araclar/deneyim-botu) =====
   Kural değişmez, yalnız basış ve bekleme azalır:
   1) Haydutla konuşma: her sözden sonra ayrı "▶ Devam" basışı yoktu gibi akar; tepki bir sonraki turun üstünde görünür (tur başına 2 basış → 1).
   2) Enerji bitince atölyede, arenada ve demircide yerinde "🛏 Dinlen" düğmesi çıkar: hana yürümeden bir gece kalınır (bir gecelik oda 2 akçe, oyun_23 ile aynı),
      uyanınca aynı yerdesin. Eskiden: boş basış + ← + Han + Dinlen + ← + bina + bölüm.
   3) Atölyede "Bir hafta çalış": 5 gün iş + 2 gece dinlenme tek basışta. Kazanç ve gider elle yapılanla aynıdır (5 gündelik, 2 gece odası, her günün geçimi).
   4) Ordu ekranında günlük gider kalem kalem: geçim + asker (+ yoldaş), küsurat yuvarlanmadan. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__tp99)return;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
const T=window.__tp99={};
const yaz=(n,v)=>{try{(0,eval)(n+'=window.__tp99t');}catch(e){}};
const fmt1=v=>{const r=Math.round(v*10)/10;return String(r).replace('.',',');};

/* ---------- 1) haydutla konuşma: sonuç ekranı ile sonraki tur tek ekranda ---------- */
const iS=gfn('iknaSec'),iD=gfn('iknaDevam'),iH=gfn('iknaHTML');
if(iS&&iD&&iH){
 window.__tp99t=function(k){const r=iS.apply(this,arguments);try{const I=S.ikna;if(I&&I.faz==='sonuc'&&I.son){const son=I.son;
   /* bitecekse eski akış: sonuç ekranı ve Devam (kazandın/kavga/ücret kararı orada okunur) */
   const biter=I.ikna>=I.hedef||I.ofke>=10||I.tur>=I.max;if(!biter){iD();if(S.ikna&&S.ikna.faz==='sec')S.ikna.onceki=son;}}}catch(e){}return r;};
 yaz('iknaSec');
 window.__tp99t=function(){const I=S&&S.ikna;let h=iH.apply(this,arguments);try{if(!I||I.faz!=='sec'||!I.onceki||typeof h!=='string')return h;const o=I.onceki;
   /* önceki sözün tepkisi ve kazanılan ikna/öfke, yeni turun sorusunun üstünde */
   const ek=`<div class="ikbalon o ${o.kat}" style="opacity:.85">“${esc(o.tepki)}”${o.ik?` <b style="color:#8ee08a">+${o.ik} ikna</b>`:''}${o.of>0?` <b style="color:#ff6a4a">+${o.of} öfke</b>`:''}</div>`;
   h=h.replace(/(<div class="ikbalon o">)/,ek+'$1');}catch(e){}return h;};
 yaz('iknaHTML');
 const iT=gfn('iknaTur');if(iT){window.__tp99t=function(){const I=S&&S.ikna;const o=I&&I.onceki;const r=iT.apply(this,arguments);try{if(I&&!o)I.onceki=null;}catch(e){}return r;};yaz('iknaTur');}
 const iB=gfn('iknaBaslat');if(iB){window.__tp99t=function(){const r=iB.apply(this,arguments);try{if(S.ikna)S.ikna.onceki=null;}catch(e){}return r;};yaz('iknaBaslat');}
}

/* ---------- 2) yorgunken yerinde dinlen ---------- */
const GER={atolye:'calis',arena:'duello',demirci:'kilic'};
const enr=()=>{try{return enerji();}catch(e){return 100;}};
const ogr=()=>{try{return !!(S.rp229z&&!S.rp229serbest);}catch(e){return false;}};
T.yorgun=k=>{try{const n=(ENERJI||{})[GER[k]]||0;return !!(S&&S.ekran==='oyun'&&S.panel===k&&!S.aktif&&!ogr()&&enr()<n);}catch(e){return false;}};
function dinlenDugme(k){const n=ENERJI[GER[k]],oda=!!(window.__hanOdaVar&&window.__hanOdaVar());
 return `<div class="chips tp99"><button class="chip" data-a="tpDinlen" ${!oda&&S.para<2?'disabled':''}>🛏 Yorgunsun: handa bir gece kal · 1 gün<small>Enerjin ${Math.round(enr())}, bu iş ${n} ister. ${oda?'Odan hazır':'Bir gecelik oda 2 akçe'}; uyanınca yine buradasın.</small></button></div>`;}
const pI=gfn('panelIcerik');
if(pI){window.__tp99t=function(k){let h=pI.apply(this,arguments);try{if(typeof h==='string'&&GER[k]&&T.yorgun(k))h=dinlenDugme(k)+h;}catch(e){}return h;};yaz('panelIcerik');}
function yerindeDinlen(){if(!S||S.aktif)return;const oda=!!(window.__hanOdaVar&&window.__hanOdaVar());
 if(!oda){if(S.para<2){toast('🗝 Bir gecelik oda için 2 akçe gerek.');return;}S.para-=2;S.kira={c:S.sehir,bit:S.gun+1,uy:0};}
 isBaslat({tur:'dinlen',gun:1,sure:1.2});}
T.dinlen=yerindeDinlen;

/* ---------- 3) bir hafta çalış ---------- */
const HAFTA={is:5,dinlen:2};
T.haftaUcret=()=>{try{return HAFTA.is*gundelik();}catch(e){return 30;}};
const ODA=()=>!!(window.__hanOdaVar&&window.__hanOdaVar());
function haftaDugme(){const dis=S.aktif||enr()<ENERJI.calis||(!ODA()&&S.para<HAFTA.dinlen*2);
 return `<button class="chip" data-a="tpHafta" ${dis?'disabled':''}>🔨 Bir hafta çalış · 7 gün<small>5 gün iş, 2 gece dinlenme. ${T.haftaUcret()} akçe${ODA()?'':', oda 4 akçe'}; her günün geçimi ayrıca.</small></button>`;}
if(pI){const p2=gfn('panelIcerik');window.__tp99t=function(k){let h=p2.apply(this,arguments);try{if(k==='atolye'&&typeof h==='string'&&!ogr())h=h.replace(/(<button[^>]*data-a="calis"[^>]*>[\s\S]*?<\/button>)/,'$1'+haftaDugme());}catch(e){}return h;};yaz('panelIcerik');}
function haftaBasla(){if(!S||S.aktif||enr()<ENERJI.calis)return;if(!ODA()){if(S.para<HAFTA.dinlen*2){toast('🗝 İki gecelik oda için 4 akçe gerek.');return;}}
 isBaslat({tur:'calis7',gun:HAFTA.is+HAFTA.dinlen,sure:7});}
const bit=gfn('bitir');
if(bit){window.__tp99t=function(){const a=S&&S.aktif;if(!a||a.tur!=='calis7')return bit.apply(this,arguments);
  S.aktif=null;let u=0;try{u=HAFTA.is*gundelik();}catch(e){u=30;}S.para+=u;if(!ODA())S.para=Math.max(0,S.para-HAFTA.dinlen*2);
  try{kazan('zanaat',5*HAFTA.is);}catch(e){}try{enerjiYenile(25);}catch(e){}try{S.can=Math.min(100,(S.can??100)+25);}catch(e){}
  try{if(S.asker&&S.asker.sayi)S.asker.moral=clamp(S.asker.moral+2,0,100);}catch(e){}
  try{S.say=S.say||{};S.say.calis=(S.say.calis||0)+HAFTA.is;}catch(e){}
  let m=`Bir hafta bir ustanın yanında çalıştın: beş gün tezgâh başı, iki gece dinlenme. ${u} akçe kazandın${ODA()?'':', 4 akçe oda verdin'}.`;try{gunlukYaz(m);}catch(e){}
  S.son={metin:m,chg:fark(a.prev)};kaydet();render();};
 yaz('bitir');}
/* iş çubuğunun adı */
{const sH=gfn('sureHTML');if(sH){window.__tp99t=function(){const a=S&&S.aktif;if(!a||a.tur!=='calis7')return sH.apply(this,arguments);a.tur='calis';let h='';try{h=sH.apply(this,arguments);}finally{a.tur='calis7';}return String(h).replace('🔨 Gündelik iş','🔨 Bir hafta çalışıyorsun');};yaz('sureHTML');}}

document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="tpDinlen"],[data-a="tpHafta"]');if(!b)return;e.stopPropagation();
 try{if(b.dataset.a==='tpDinlen')yerindeDinlen();else haftaBasla();}catch(er){if(window.console)console.error('tp99',er);}},true);

/* ---------- 4) ordu ekranında gider kalem kalem ---------- */
const oH=gfn('orduHTML');
if(oH){window.__tp99t=function(){let h=oH.apply(this,arguments);try{if(typeof h!=='string')return h;const a=orduUcret(),y=(S.yoldas||[]).reduce((t,x)=>t+(+x.ucret||0),0),g=GECIM;
  const top=g+a+y;const k=`geçim ${fmt1(g)} + asker ${fmt1(a)}${y?' + yoldaş '+fmt1(y):''}`;
  h=h.replace(/<b>💰 −[^<]*<\/b><small>günlük<\/small>/,`<b>💰 −${fmt1(top)}</b><small>günlük · ${k}</small>`);}catch(e){}return h;};
 yaz('orduHTML');}
})();
