/* ===== HANCI: ikna tarzı ===== */
const HSOR={haber:['🧺','Çarşıdan haber'],lord:['🏛','Lordu sor'],dedikodu:['🗣','Başka şehirler'],intikam:['🗡','Akrepli adamlar'],is:['📜','İş var mı?'],hayat:['🏠','Hayat hikâyesi'],hikaye:['📖','Hikâye anlat'],ismarla:['🍵','Şerbet ısmarla']};
function hInit(H){if(H.tur!=null)return;H.tur=0;H.max=5;H.bik=0;H.g=0;H.baz=rnd(['merak','neseli','ciddi']);H.faz='sec';H.hal=H.baz;H.tur=1;H.yan=H.satir[H.satir.length-1].m;H.ist=null;}
function hAcik(H){return ['haber','lord','dedikodu',...(S.intikam&&!S.intikam.bitti?['intikam']:[]),'is','hayat','hikaye',...(H.keyif?[]:['ismarla'])].filter(k=>!H.sorulan.includes(k));}
function hSec(k){const H=S.hanciKonus;if(!H||H.faz!=='sec')return;
 if(k==='ismarla'){if(S.para<3)return;_hk(k);H.g++;H.bik=Math.max(0,H.bik-2);H.yan=H.satir[H.satir.length-1].m;H.son={k,kat:'iyi',not:'Hancı keyiflendi; sabrı yenilendi.'};H.faz='sonuc';return;}
 const zor={lord:0.1,intikam:0.2,hayat:0.12}[k]||0;const mood=H.hal==='ciddi'?-0.12:H.hal==='neseli'?0.1:0;
 const p=clamp(0.62+S.beceri.hitabet/500+(H.keyif?0.25:0)+H.g*0.04-H.bik*0.07+mood-zor,0.15,0.95);
 if(Math.random()<p){const n0=H.satir.length;(HE[k]?hanciKonu:_hk).call(null,k);H.g++;H.yan=H.satir[H.satir.length-1].m;H.son={k,kat:'iyi',not:''};}
 else{H.bik++;H.yan=rnd(['"Bilmem ki, başka zaman..." dedi hancı, bardağı silerken.','Hancı omuz silkti; gözleri başka yerdeydi.','"Yeni gelene o kadar laf edilmez." dedi, yüzünü çevirdi.']);H.son={k,kat:'kotu',not:'🎲 Hancı açılmadı; bir tur boşa gitti.'};}
 kazan('hitabet',1);H.faz='sonuc';}
function hDevam(){const H=S.hanciKonus;if(!H||H.faz!=='sonuc')return;if(H.bik>=5||H.tur>=H.max||!hAcik(H).length){H.faz='son';}else{H.tur++;H.faz='sec';H.son=null;H.hal=Math.random()<0.6?H.baz:rnd(['merak','neseli','ciddi']);}}
const _hH2=hanciKonusHTML;hanciKonusHTML=function(){const H=S.hanciKonus;if(!H)return _hH2.apply(this,arguments);hInit(H);
 const c=H.c,[hn,hc]=HANLAR[c];const por=portre({tip:'hanci',kul:SEHIR_KULTUR(c),seed:c+'hanci',ruh:H.faz==='son'?'mutlu':(H.son&&H.son.kat==='kotu'?'kizgin':H.keyif?'mutlu':'notr'),konusuyor:true,uid:H.satir.length});
 const bar=(v,m,cl)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${cl}"></i></span>`;
 if(H.faz==='son')return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason z"><div class="ikpor">${por}</div><h2>👋 Hancı ${esc(hc)}</h2><p>${H.bik>=5?'Hancının sabrı taştı; başka işine döndü.':'Hancı ile iyi bir sohbet ettiniz.'}</p><p class="koc">Öğrendiklerin gündelik kayıtlarında ve han panelinde duruyor.</p><button class="go" data-a="hanciKapat">👋 Hoşça kal de</button></div></div>`;
 const S2=H.son,M=HAL[H.hal],gor=S.beceri.hitabet>=60||H.sorulan.length>=2;const op=hAcik(H);
 return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">🍺 ${esc(hn)} · Hancı ${esc(hc)}</div><span class="iktur">Tur ${H.tur}/${H.max}</span></div>
 <div class="ikbar"><span>🤝 Güven</span>${bar(H.g,5,'linear-gradient(90deg,#3a9a4a,#8ee08a)')}<b>${H.g}</b></div>
 <div class="ikbar"><span>😒 Sabır</span>${bar(H.bik,5,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${H.bik}/5</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(H.satir.length>1&&S2.kat==='iyi'?H.satir[H.satir.length-2].m:HSOR[S2.k][1])}”</div>`:''}<div class="ikbalon o ${S2?S2.kat:''}">${H.yan}</div>${S2&&S2.not?`<p class="dnot">${esc(S2.not)}</p>`:''}
 <div class="ikhal">${gor?`${M.i} <b>${M.ad}</b> görünüyor`:'❔ Ne hissettiğini kestiremiyorsun <small>(hitabet 60 olunca görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="krl" data-t="zs158" data-k="hdv">▶ Devam</button>`:`<div class="ikbtn">${op.map(k=>`<button data-a="krl" data-t="zs158" data-k="hsc" data-n="${k}" ${k==='ismarla'&&S.para<3?'disabled':''}><b>${HSOR[k][0]}</b>${HSOR[k][1]}${k==='ismarla'?'<small>3 akçe · güven +1</small>':''}</button>`).join('')}</div>`}
 <p class="dnot">Hancıyı konuşturmak için doğru ruh hâlinde sor; şerbet ısmarlamak işleri kolaylaştırır. Sohbet bitmeden ayrılamazsın.</p></div>`;};
const _kt3=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'){const k=b.dataset.k;
 if(k==='tsc'&&S.tanis){tSec(b.dataset.n);kaydet();render();return true;}
 if(k==='tdv'&&S.tanis){tDevam();kaydet();render();return true;}
 if(k==='hsc'&&S.hanciKonus){hSec(b.dataset.n);kaydet();render();return true;}
 if(k==='hdv'&&S.hanciKonus){hDevam();kaydet();render();return true;}}
 return _kt3.apply(this,arguments);};
/* tanisSec: güven çarpanı */
const _ts=tanisSec;tanisSec=function(i){const T=S.tanis;if(T&&T.secildi==null&&T.carpan==null){T.bekle=i;tInit(T);return null;}if(!T||T.carpan==null||T.carpan>=1)return _ts.apply(this,arguments);const P=SAHISLAR.find(x=>x.id===T.id),C=P.sec[i];if(!C)return _ts.apply(this,arguments);const eo=C.e;
 if(eo){const e=Object.assign({},eo);if(e.para)e.para=Math.round(e.para*T.carpan);if(e.itibar)e.itibar=Math.max(1,Math.round(e.itibar*T.carpan));if(e.beceri){e.beceri=Object.assign({},e.beceri);Object.keys(e.beceri).forEach(x=>e.beceri[x]=Math.max(1,Math.round(e.beceri[x]*T.carpan)));}C.e=e;}
 try{return _ts.apply(this,arguments);}finally{C.e=eo;}};
})();