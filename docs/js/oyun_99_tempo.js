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

/* ---------- 5) erken ticaret (Ömer, 30 Aralık "hepsi"): küçük satıcı gümrüğü ve sınır harcı yumuşar ----------
   Satışın ilk 300 akçesi gümrüksüzdür (esnaf muafiyeti); büyük satışta oran eskisi gibi kalanın üstüne biner, geç oyun neredeyse değişmez.
   Yükü 300 akçeden az olan yolcu sınırda 20 yerine 5 akçe öder.
   Acemi tüccar: kesesi ve yükü birlikte 3.000 akçeyi bulmayan oyuncu gümrük ve sınır harcı ödemez (ilk saatlerde kâr yolda erimesin). */
T.MUAF=300;T.HARC_AZ=5;T.ACEMI=3000;
const acemi=()=>{try{return (S.para||0)+yukDeger()<T.ACEMI;}catch(e){return false;}};
const sat0=gfn('sat');
if(sat0){window.__tp99t=function(g,n){const p0=S.para||0,ac0=acemi();const G=S.gm234=S.gm234||{izin:{},top:0};const t0=G.top||0;const r=sat0.apply(this,arguments);
  try{const v=(G.top||0)-t0;if(v>0){const kaz=(S.para||0)-p0+v;const ac=ac0;const geri=ac?v:Math.min(v,Math.round(v*Math.min(1,T.MUAF/Math.max(1,kaz))));if(geri>0){S.para+=geri;G.top-=geri;const yeni=v-geri;
   if(S.son&&S.son.metin)S.son.metin=String(S.son.metin).replace(/ · 🛃 Gümrük −\d+ akçe \(%(\d+)\)/,(m,o)=>ac?' · 🛃 Gümrük yok: acemi tüccarsın':yeni>0?` · 🛃 Gümrük −${yeni} akçe (%${o}, ilk ${T.MUAF} akçe muaf)`:` · 🛃 Gümrük yok: ilk ${T.MUAF} akçe muaf`);}}}catch(e){}return r;};
 yaz('sat');}
const yukDeger=()=>{try{let t=0;for(const g in (S.stok||{})){const n=+S.stok[g]||0;if(n>0&&MALLAR[g]&&!MALLAR[g].ozel)t+=n*(MALLAR[g].b||0);}return t;}catch(e){return 999;}};
T.harcAz=()=>yukDeger()<T.MUAF;T.harc=()=>acemi()?0:T.harcAz()?T.HARC_AZ:SINIR_HARC;
const yB=gfn('yolBilgi');
if(yB){window.__tp99t=function(){const r=yB.apply(this,arguments);try{if(r&&r.sinir)r.gider=Math.max(0,r.gider-(SINIR_HARC-T.harc()));}catch(e){}return r;};yaz('yolBilgi');}
const yBas=gfn('yolaBasla');
if(yBas){window.__tp99t=function(){const h=T.harc(),ac=acemi();const L0=(S.gunluk||[])[0];const r=yBas.apply(this,arguments);
  try{const L=(S.gunluk||[])[0];if(h<SINIR_HARC&&L&&L!==L0&&/sınırını geçtin \(\d+ akçe gümrük\)/.test(L.m)){S.para+=SINIR_HARC-h;L.m=L.m.replace(/\(\d+ akçe gümrük\)/,ac?'(acemi tüccara harç yok)':`(${h} akçe; yükün az)`);}}catch(e){}return r;};yaz('yolaBasla');}

/* ---------- 6) ilk saatte gün: şehirde üç dövüş ya da ders bir gün eder ----------
   Eskiden gün yalnız yolda ve uykuda akıyordu; öğretici boyunca takvim 0. günde kalıyordu. Arena, sokak ve eğitimde enerji harcayan her iş günün üçte biridir,
   üçüncüsünde akşam olur (gunIsle: fiyat, mektup, geçim). Yolda, işte ya da bir sahne açıkken beklenir. */
const SAATLIK={duello:1,egitim:1,talim:1,turnuva:1};
const eH=gfn('enerjiHarca');
if(eH){window.__tp99t=function(k){const r=eH.apply(this,arguments);try{if(r&&SAATLIK[k]&&S&&S.ekran==='oyun'&&S.mod!=='dunya'&&!S.aktif){S.tp99s=(S.tp99s||0)+SAATLIK[k];}}catch(e){}return r;};yaz('enerjiHarca');}
const ACIK=()=>!!(S.duello||S.savas||S.enc||S.ikna||S.hikayeKart||S.konusma||S.sohbet||S.mola||S.yerOlay||S.dugun||S.tanis||S.ruya||S.olum||S.kusatma||S.esirSecim||S.turnuva&&!S.turnuva.bitti);
T.aksam=function(){try{if(!S||S.ekran!=='oyun'||(S.tp99s||0)<3||S.aktif||S.mod==='dunya'||ACIK())return false;S.tp99s-=3;gunIsle();try{toast('🌇 Akşam oldu: bir gün geçti.');}catch(e){}return true;}catch(e){return false;}};
document.addEventListener('click',()=>{try{if(T.aksam()){kaydet();render();}}catch(e){}},false);

/* ---------- 7) orta oyunda para: var olan vakıf eserleri görünür olsun ----------
   Vakıf eserleri (çeşmeden külliyeye, şehir başına 186 bin akçe) Mülk › Vakıf içinde gizli kalıyordu. Kesesi dolan oyuncuya şehir ekranında hatırlatılır. */
function vakifOneri(){try{if(S.para<10000||!window.VAKIF&&typeof VAKIF==='undefined')return null;const V=VAKIF,c=S.sehir,var_=(S.vakif&&S.vakif[c])||[];
  const L=Object.keys(V).filter(k=>!var_.includes(k)&&V[k].b<=S.para*0.5&&(!V[k].sart||var_.includes(V[k].sart))).sort((a,b)=>V[b].b-V[a].b);if(!L.length)return null;const k=L[0];
  return {m:`Kesende ${fmt(Math.floor(S.para))} akçe var: buraya ${V[k].ad.toLocaleLowerCase('tr')} yaptır`,ip:`${fmt(V[k].b)} akçe · Mülk › Vakıf`};}catch(e){return null;}}

/* ---------- 8) sıradaki hedef şehir ekranında tek satır ---------- */
T.hedef=function(){try{if(!S||ogr())return null;const v=vakifOneri();if(v)return Object.assign({ik:'🏛'},v);const s=window.__uf84&&window.__uf84.satir();if(!s||!s.m)return null;return {ik:'🌅',m:s.m,ip:s.ip||''};}catch(e){return null;}};
const sH2=gfn('sehirHTML');
if(sH2){window.__tp99t=function(){let h=sH2.apply(this,arguments);try{const x=T.hedef();if(x&&typeof h==='string'){const sat=`<div class="tp99h" style="margin:4px 10px 0;padding:5px 10px;border-radius:10px;background:rgba(20,12,4,.55);font-size:12.5px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.ik} <b>${esc(x.m)}</b>${x.ip?` <small style="opacity:.75">· ${esc(x.ip)}</small>`:''}</div>`;h=sat+h;}}catch(e){}return h;};yaz('sehirHTML');}

/* ---------- 9) Türkçe ondalık virgül (30 Aralık cila) ----------
   Ekranda "süre 3.2 sn", "güç 1.8", "günde 0.4 akçe", "Şöhretin 0.0/10" gibi noktalı ondalıklar çıkıyordu; binlik ayırıcı (2.000) dokunulmaz.
   Yalnız görünen yazı düğümleri değişir (öznitelik, stil, SVG koordinatı değişmez); İngilizcede nokta kalır. */
const ONDALIK=/(^|[^\d.,\w])(\d+)\.(\d{1,2})(?![\d.]|\w)/g;
T.virgul=t=>String(t).replace(ONDALIK,'$1$2,$3');
const ingilizce=()=>{try{return localStorage.getItem('tlh_dil')==='en';}catch(e){return false;}};
function virgulle(kok){try{if(!kok||!document.createTreeWalker||ingilizce())return;const w=document.createTreeWalker(kok,4,null);let n;const L=[];while((n=w.nextNode())){const p=n.parentNode&&n.parentNode.nodeName;if(p==='STYLE'||p==='SCRIPT'||p==='TEXTAREA')continue;if(/\d\.\d/.test(n.nodeValue))L.push(n);}
  L.forEach(n=>{const v=T.virgul(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});}catch(e){}}
const rn=gfn('render');
if(rn){window.__tp99t=function(){const r=rn.apply(this,arguments);try{virgulle(document.getElementById&&document.getElementById('app'));}catch(e){}return r;};yaz('render');}
const ts=gfn('toast');
if(ts){window.__tp99t=function(m){return ts.call(this,ingilizce()?m:T.virgul(m));};yaz('toast');}

/* ---------- 4) ordu ekranında gider kalem kalem ---------- */
const oH=gfn('orduHTML');
if(oH){window.__tp99t=function(){let h=oH.apply(this,arguments);try{if(typeof h!=='string')return h;const a=orduUcret(),y=(S.yoldas||[]).reduce((t,x)=>t+(+x.ucret||0),0),g=GECIM;
  const top=g+a+y;const k=`geçim ${fmt1(g)} + asker ${fmt1(a)}${y?' + yoldaş '+fmt1(y):''}`;
  h=h.replace(/<b>💰 −[^<]*<\/b><small>günlük<\/small>/,`<b>💰 −${fmt1(top)}</b><small>günlük · ${k}</small>`);}catch(e){}return h;};
 yaz('orduHTML');}
})();
