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
.o173s b{display:block;font-size:14px;color:#f3e6c6;white-space:nowrap}.o173s small{font-size:10.5px;color:#c9b48a}.o173s.kt{border-color:#c0392b;background:rgba(150,30,20,.3)}
.o173h{margin:4px 0 6px!important}
.o173r{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.o173t{display:grid;grid-template-columns:38px 1fr;grid-template-rows:auto auto auto;column-gap:6px;text-align:left;background:linear-gradient(180deg,#3a2418,#24160d);border:1.5px solid #c99a3c;border-radius:12px;padding:7px 8px;color:#f3e6c6;font-family:inherit;min-height:86px}
.o173t.bos{border-style:dashed;opacity:.85}
.o173t .ik{grid-row:1/4;font-size:28px;align-self:center;text-align:center}.o173t .ad{font-weight:bold;font-size:14px;color:#f2c75c}
.o173t .kim{font-size:13px}.o173t small{font-size:11px;color:#c9b48a;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.o173b{display:flex;gap:8px;align-items:flex-start;margin:8px 0;padding:8px 10px;background:rgba(242,199,92,.1);border-left:3px solid #f2c75c;border-radius:8px;font-size:13px;line-height:1.3}
.o173b .ik{font-size:20px}
.o173u{border-top:1px solid rgba(201,154,60,.35)}
.o173ur{display:grid;grid-template-columns:1fr auto 34px 34px;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid rgba(201,154,60,.2);font-size:14px}
.o173ur small{font-size:11px;color:#c9b48a;white-space:nowrap}.o173ur b{text-align:right}
.o173tf{width:32px;height:30px;border-radius:8px;border:1px solid rgba(201,154,60,.4);background:transparent;color:#8a7a5a;font-size:15px}.o173tf.on{background:#8b1d1d;color:#ffe9a8;border-color:#f2c75c}
.o173i{margin-top:8px;background:none;border:none;color:#c9b48a;font-size:13px;text-decoration:underline;font-family:inherit}
#o173ov{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;padding:10px}
#o173ov .k{width:100%;max-width:400px;max-height:82vh;overflow:auto;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px;color:#f3e6c6;box-shadow:0 -6px 22px rgba(0,0,0,.6)}
#o173ov h4{margin:0 0 4px;color:#f2c75c;font-size:17px}.o173n{font-size:13px;color:#d8c8a4;margin:4px 0 8px;line-height:1.35}
.o173p{display:grid;grid-template-columns:1fr auto;width:100%;text-align:left;background:rgba(0,0,0,.25);border:1px solid rgba(201,154,60,.45);border-radius:10px;padding:9px 10px;margin-bottom:6px;color:#f3e6c6;font-family:inherit;font-size:14px}
.o173p small{grid-column:1;font-size:11.5px;color:#c9b48a}.o173p b{grid-row:1/3;grid-column:2;align-self:center;color:#f2c75c}.o173p.on{border-color:#f2c75c;background:rgba(242,199,92,.15)}.o173p[disabled]{opacity:.5}
.o173x{width:100%;margin-top:4px;padding:10px;border-radius:10px;border:1px solid #c99a3c;background:#8b1d1d;color:#ffe9a8;font-family:inherit;font-size:15px}`;
 document.head.appendChild(st);}
window.__yr173={rolGuc,rolDuzen,ROL};
})();
