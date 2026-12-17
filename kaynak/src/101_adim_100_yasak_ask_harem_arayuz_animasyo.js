/* ================= ADIM 100: YASAK AŞK · HAREM — arayüz, animasyonlu sahneler ================= */
(function(){
if(typeof window==='undefined'||!window.__as9||window.__as9.B)return;const X=window.__as9;X.B=1;
const {A9,hedefler,sev,lordAd,KRAL_UNVAN}=X;const ERK=()=>S.cins!=='kadin';
const f=n=>Math.round(n*10)/10;
/* ---------- sahneler ---------- */
const SIL=(x,y,s,col,kadin,cls)=>`<g transform="translate(${x} ${y}) scale(${s})"><g ${cls?`class="${cls}"`:''}>${kadin?`<path d="M-7 0 Q-6 -20 -3 -26 L3 -26 Q6 -20 7 0Z" fill="${col}"/><circle cx="0" cy="-30" r="4.6" fill="${col}"/><path d="M-5.5 -31 Q0 -40 5.5 -31 Q7 -24 5 -20 L-5 -20 Q-7 -24 -5.5 -31Z" fill="${col}"/>`:`<path d="M-7 0 Q-7 -18 -4 -25 L4 -25 Q7 -18 7 0Z" fill="${col}"/><circle cx="0" cy="-29.5" r="4.4" fill="${col}"/><ellipse cx="0" cy="-34" rx="5.4" ry="3.2" fill="${col}"/>`}</g></g>`;
const STARS=n=>Array.from({length:n},(_,i)=>`<circle class="as9tw" cx="${(i*67+13)%350+5}" cy="${(i*29+7)%90+4}" r="${i%5?.7:1.2}" fill="#fff" style="animation-delay:${(i%7)*.5}s"/>`).join('');
const HEART=(x,y,d,c)=>`<g transform="translate(${x} ${y})"><path class="as9ht" style="animation-delay:${d}s" d="M0 3 C-6 -3 -3 -8 0 -4 C3 -8 6 -3 0 3Z" fill="${c||'#ff6a8a'}"/></g>`;
const DEFS=`<defs><linearGradient id="as9sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1c"/><stop offset="1" stop-color="#2b2a55"/></linearGradient><linearGradient id="as9yz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a22"/><stop offset="1" stop-color="#0a1410"/></linearGradient><radialGradient id="as9gl"><stop offset="0" stop-color="#ffd890" stop-opacity=".95"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient><radialGradient id="as9ay"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient><linearGradient id="as9od" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1418"/><stop offset="1" stop-color="#14080a"/></linearGradient></defs>`;
const CYP=(x,s)=>`<path d="M${x} ${150} Q${x-9*s} ${100} ${x} ${40} Q${x+9*s} ${100} ${x} ${150}Z" fill="#0a1a12"/>`;
const SARAY=`<path d="M0 120 V100 H20 V86 Q30 70 40 86 V100 H70 V92 H80 V70 L84 60 L88 70 V92 H110 Q130 78 150 92 V100 H210 Q230 70 250 100 H290 V84 L294 70 L298 84 V100 H330 V92 H360 V120Z" fill="#0d1226" opacity=".95"/>`;
const SAH={
 gece:(mod)=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9sk)"/>${STARS(34)}<circle cx="290" cy="36" r="30" fill="url(#as9ay)" opacity=".5"/><circle cx="290" cy="36" r="13" fill="#f6efd2"/>${SARAY}
  ${CYP(34,1)}${CYP(326,1.1)}<rect y="128" width="360" height="52" fill="url(#as9yz)"/>
  <path d="M142 130 V92 Q180 58 218 92 V130Z" fill="#241608"/><ellipse class="as9fl" cx="180" cy="108" rx="34" ry="30" fill="url(#as9gl)"/><path d="M152 130 V96 Q180 70 208 96 V130Z" fill="#ffcf7a" opacity=".35"/>
  ${[150,166,194,210].map(x=>`<rect x="${x-2}" y="92" width="4" height="38" fill="#3a2510"/>`).join('')}
  <g class="as9ptw">${SIL(300,134,.55,'#07070e',false)}<ellipse cx="300" cy="118" rx="9" ry="9" fill="url(#as9gl)" class="as9fl"/><circle cx="300" cy="121" r="2" fill="#ffd890"/></g>
  ${SIL(196,134,1.15,'#05050c',true)}<g class="as9wk">${SIL(160,134,1.2,'#05050c',false)}</g>
  ${mod==='ask'?`${HEART(180,100,0,'#ff6a8a')}${HEART(188,104,1.1,'#ff9ab0')}${HEART(174,106,2.1,'#ff6a8a')}`:''}
  ${mod==='yakala'?`<rect class="as9al" width="360" height="180" fill="#ff1a2a"/>${[[20,0],[340,.4],[180,.8]].map(([x,d])=>`<g class="as9rn${x<100?'a':x>300?'b':'c'}">${SIL(x,150,1,'#05050c',false)}<g class="as9fl"><ellipse cx="${x}" cy="128" rx="11" ry="12" fill="url(#as9gl)"/><path d="M${x} 120 q-3 6 0 9 q3 -3 0 -9" fill="#ff8a1a"/></g></g>`).join('')}`:''}
 </svg>`,
 mektup:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/><ellipse class="as9fl" cx="250" cy="76" rx="70" ry="56" fill="url(#as9gl)" opacity=".55"/>
  <rect x="0" y="130" width="360" height="50" fill="#2a1608"/><rect x="0" y="128" width="360" height="4" fill="#4a2a10"/>
  <rect x="244" y="96" width="9" height="34" fill="#efe6d2"/><path class="as9fl" d="M248.5 78 q-5 9 0 17 q5 -8 0 -17Z" fill="#ffb02a"/><circle cx="248.5" cy="92" r="3" fill="#fff0a0" opacity=".8"/>
  <g class="as9sd"><rect x="120" y="104" width="74" height="40" rx="2" fill="#f2e8cc" stroke="#8a6a3a" stroke-width=".8"/><path d="M120 104 L157 128 L194 104" fill="none" stroke="#8a6a3a" stroke-width=".8"/><circle class="as9pl" cx="157" cy="127" r="7" fill="#b3261e"/><path d="M153 127 h8 M157 123 v8" stroke="#ffb0a0" stroke-width=".9"/></g>
  <g class="as9qk"><path d="M300 150 Q320 100 330 60" stroke="#e8e0c8" stroke-width="2.4" fill="none"/><path d="M330 60 q10 -4 8 12 q-6 -4 -8 -12Z" fill="#c8b890"/></g>${STARS(10)}</svg>`,
 harem:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/>
  <path d="M0 0 H70 Q60 80 30 180 H0Z" fill="#7a1a24"/><path d="M360 0 H290 Q300 80 330 180 H360Z" fill="#7a1a24"/><path d="M0 0 H360 V16 H0Z" fill="#c9a24a"/>
  <path d="M130 130 V50 Q180 12 230 50 V130Z" fill="#0c1230"/><circle cx="196" cy="50" r="12" fill="#f6efd2" opacity=".9"/>${[0,1,2,3,4,5].map(i=>`<path d="M${130+i*17} 130 V50" stroke="#c9a24a" stroke-width=".6" opacity=".6"/>`).join('')}
  <g class="as9sw" style="transform-origin:100px 16px"><path d="M100 16 V40" stroke="#c9a24a"/><path d="M92 42 q8 12 16 0Z" fill="#c9a24a"/><ellipse class="as9fl" cx="100" cy="52" rx="14" ry="12" fill="url(#as9gl)"/></g>
  <g class="as9sw" style="transform-origin:260px 16px;animation-delay:-1.4s"><path d="M260 16 V40" stroke="#c9a24a"/><path d="M252 42 q8 12 16 0Z" fill="#c9a24a"/><ellipse class="as9fl" cx="260" cy="52" rx="14" ry="12" fill="url(#as9gl)"/></g>
  <rect y="140" width="360" height="40" fill="#2a1010"/><path d="M0 140 Q180 128 360 140" stroke="#c9a24a" fill="none" stroke-width="1"/>
  ${SIL(110,150,1.5,'#12070a',true,'as9ln')}${SIL(150,150,1.4,'#12070a',true,'as9ln2')}
  <g><rect x="206" y="116" width="46" height="5" rx="2" fill="#4a2a10"/><rect x="226" y="121" width="4" height="30" fill="#4a2a10"/><path d="M214 116 q9 -16 22 0Z" fill="#c9a24a"/><circle class="as9dr" cx="225" cy="108" r="2" fill="#7aff6a"/></g>
  <path class="as9st" d="M222 108 q-6 -10 0 -18 q6 -8 0 -16" stroke="#cfe8d0" fill="none" stroke-width="1.2" opacity=".6"/><path class="as9st2" d="M229 108 q6 -10 0 -18 q-6 -8 0 -16" stroke="#cfe8d0" fill="none" stroke-width="1.2" opacity=".5"/>
  <g class="as9ey"><ellipse cx="320" cy="90" rx="9" ry="5" fill="#f2e8cc"/><circle cx="320" cy="90" r="3" fill="#3a0a0a"/></g></svg>`,
 casus:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9sk)"/>${STARS(20)}<circle cx="60" cy="34" r="12" fill="#f6efd2"/>
  <rect x="0" y="100" width="360" height="80" fill="#1a1620"/><rect x="40" y="44" width="110" height="94" fill="#2a2030"/><rect x="52" y="56" width="86" height="70" fill="#ffcf7a" opacity=".85"/>${[0,1,2].map(i=>`<path d="M${52+i*28.6} 56 V126" stroke="#3a2510" stroke-width="2"/>`).join('')}<path d="M52 91 H138" stroke="#3a2510" stroke-width="2"/>
  <ellipse class="as9fl" cx="95" cy="91" rx="60" ry="46" fill="url(#as9gl)" opacity=".5"/>
  <g class="as9sl">${SIL(95,138,1.5,'#06060a',false)}<circle cx="91" cy="104" r="1.4" fill="#ff3a3a"/><circle cx="99" cy="104" r="1.4" fill="#ff3a3a"/></g>
  <rect x="180" y="40" width="120" height="100" fill="#221a2a"/><rect x="196" y="54" width="34" height="46" fill="#0c0a14"/><rect x="246" y="54" width="34" height="46" fill="#0c0a14"/>
  <g class="as9sw" style="transform-origin:300px 112px"><path d="M300 112 q8 6 0 16 q-8 -10 0 -16Z" fill="#c9a24a"/><circle cx="300" cy="132" r="3" fill="#e8c25a"/></g>${SIL(330,150,1.1,'#06060a',false)}</svg>`,
 varis:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/>
  <path d="M130 180 L150 90 H210 L230 180Z" fill="#8a1a24"/><path d="M150 90 L210 90" stroke="#c9a24a" stroke-width="1.4"/>
  ${[40,100,260,320].map((x,i)=>`<rect x="${x-6}" y="30" width="12" height="110" fill="#2a2030"/><g class="as9fl" style="animation-delay:${i*.3}s"><ellipse cx="${x}" cy="40" rx="14" ry="16" fill="url(#as9gl)"/><path d="M${x} 30 q-3 7 0 11 q3 -4 0 -11" fill="#ff8a1a"/></g>`).join('')}
  <path d="M160 90 V50 Q180 30 200 50 V90Z" fill="#3a2a12" stroke="#c9a24a" stroke-width="1"/><rect x="158" y="84" width="44" height="8" fill="#5a3a18"/>${SIL(180,86,1.3,'#14080a',false)}
  <g class="as9pl"><path d="M170 52 l4 -8 l6 6 l6 -6 l4 8Z" fill="#e8c25a"/><ellipse cx="180" cy="50" rx="20" ry="14" fill="url(#as9ay)" opacity=".5"/></g>${STARS(8)}</svg>`,
 dogum:()=>`<svg viewBox="0 0 360 180" class="as9sv">${DEFS}<rect width="360" height="180" fill="url(#as9od)"/><path d="M240 30 H320 V110 H240Z" fill="#0c1230"/>${STARS(7).replace(/cy="(\d+)"/g,(m,a)=>'cy="'+(+a/1.2+36)+'"')}<circle cx="290" cy="62" r="10" fill="#f6efd2"/>
  <ellipse class="as9fl" cx="100" cy="90" rx="60" ry="50" fill="url(#as9gl)" opacity=".4"/>
  <rect y="140" width="360" height="40" fill="#2a1608"/><g class="as9rk" style="transform-origin:150px 140px"><path d="M110 120 Q150 150 190 120 L184 140 Q150 156 116 140Z" fill="#6a3a18"/><path d="M118 118 Q150 100 182 118" fill="#f2e8cc"/><circle cx="150" cy="116" r="7" fill="#ecc8a6"/></g>
  <rect x="60" y="96" width="8" height="44" fill="#efe6d2"/><path class="as9fl" d="M64 80 q-5 9 0 15 q5 -6 0 -15Z" fill="#ffb02a"/>${SIL(220,140,1.5,'#12070a',true)}</svg>`
};
/* ---------- parçalar ---------- */
const bar=(v,c,ad)=>`<div class="as9b"><span>${ad}</span><div><i style="width:${v}%;background:${c}"></i></div><b>${v}</b></div>`;
const ptip=()=>S.cins==='kadin'?'delikanli':'kiz';
const portr=(s,ruh)=>portre({tip:ptip(),kul:s.kul||'osm',seed:s.id+s.ad,ruh:ruh||'notr',konusuyor:false,uid:1});
const SAHNE=(k,m)=>`<div class="as9s">${(SAH[k]||SAH.gece)(m)}</div>`;
const btn=(txt,at,sub)=>`<button class="chip" data-a="as9" ${at}>${txt}${sub?`<small>${sub}</small>`:''}</button>`;
function hubHTML(){const A=A9();UI.as9=UI.as9||{};if(!['sv','gc','ent'].includes(UI.as9.tab))UI.as9.tab='sv';const tab=UI.as9.tab;
 const tabs=[['sv','💋 Sevgililer'],['gc','🌙 Gizli çocuk'],['ent','🕸 Entrika']];
 let ic='';
 if(tab==='sv'){const hl=hedefler(S.sehir);
  ic+=`<p class="note">${ERK()?'Lord ve hükümdar hanımlarına yaklaşmak':'Lord ve hükümdar eşlerine yaklaşmak'} tehlikeli: yakalanırsan o aile sana düşman olur, savaş bile çıkabilir. Ama gizli bir çocuk bir gün tahta çıkarsa...</p>`;
  ic+=hl.map(t=>{const s=A.sv[t.key];return `<button class="chip as9k" data-a="as9" data-k="sev" data-key="${t.key}"><b>${esc(s?s.ad:'Bir hanım')}</b><span class="as9kim">${esc(t.kim)}</span>${s&&s.tanis?`<small>gönül ${s.gonul} · risk ${s.risk}${s.hamile?' · 🤰 hamile':''}</small>`:'<small>henüz tanışmadın</small>'}</button>`;}).join('');
  const dig=Object.values(A.sv).filter(s=>s.c!==S.sehir&&s.tanis);if(dig.length)ic+=`<p class="note">Başka şehirlerde: ${dig.map(s=>`${esc(s.ad)} (${CITIES[s.c].ad}, gönül ${s.gonul})`).join(' · ')}</p>`;
  if(A.casusBit>S.gun)ic+=`<p class="note">🕵 Casusun ${A.casusBit-S.gun} gün daha görevde.</p>`;}
 else if(tab==='gc'){ic+=A.gc.length?A.gc.map(g=>{const y=Math.floor((S.gun-g.dogum)/365);const d={gizli:'🤫 gizli (lord kendi çocuğu sanıyor)',ortaya:'⚠ sır açıldı',atildi:'🩸 öldü',hak:'👑 hakkını aldın',destek:'🤝 destekçi tahtta'}[g.durum]||g.durum;
   return `<div class="as9k2">${X.cprHTML?X.cprHTML(g):''}<b>${g.cins==='k'?'👧':'👦'} ${esc(g.ad)}</b> · ${y} yaşında · ${CITIES[g.c].ad}${g.tur==='kral'?' (taht ailesi)':''}<small>${d} · anne: ${esc(g.anne)}</small></div>`;}).join('')+'<p class="note">Çocuk 10 yaşından sonra, lord ölürse tahta çıkabilir; o gün hak iddia edebilir, gizlice destekleyebilir ya da ortadan kaldırabilirsin.</p>':'<p class="note">Henüz gizli bir çocuğun yok. Sevgilinle gizli buluşmaların sonucunda bir çocuk doğabilir.</p>';}
 else if(tab==='hr'){const n=A.hr.length;
  ic+=`<p class="note">${n?`${n} eşin var · aylık harem gideri ${n*35} akçe. Kıskançlık yükselirse entrika çıkar.`:S.es?'Evlisin. Başka biriyle (nam Saygın, gönül 70) sohbet ederken “İkinci eş” seçeneği çıkar.':'Önce evlenmelisin; sonra yeni eşler alabilirsin.'}</p>`;
  ic+=A.hr.map(w=>`<div class="as9k2"><b>${esc(w.ad)}</b>${w.ana?' · ilk eş':''} · ${esc(w.kim)}${bar(w.gonul,'#e8a2b8','gönül')}${bar(w.kisk,'#c4402e','kıskançlık')}<div class="chips"><button class="chip" data-a="as9" data-k="hHediye" data-id="${w.id}">🎁 Hediye<small>100 akçe</small></button><button class="chip" data-a="as9" data-k="hVakit" data-id="${w.id}">🕯 Vakit geçir<small>bedava</small></button></div>${X.gorevHTML?X.gorevHTML(w):''}</div>`).join('');}
 else if(tab==='ai'){ic+=X.aileHTML?X.aileHTML():'';}
 else{ic+=bar(A.ent.ic,'#b8503a','saray içi gerilim')+bar(A.ent.dis,'#6a4aa8','dış tehdit');
  ic+=A.av?`<div class="as9k2" style="border-color:#c4402e"><b>⚔ ${esc(A.av.lord)} sana düşman</b><small>${A.av.kral?'Devlet savaşta. ':''}Pusu kurmalarını bekle.</small><button class="chip" data-a="as9" data-k="baris">🕊 Kan parası öde<small>${A.av.kral?3500:1500} akçe</small></button></div>`:'<p class="note">Şu an peşinde bir düşman yok.</p>';
  ic+=btn('🕵 Casus kirala','data-k="casus"','200 akçe · 60 gün: yakalanma ihtimali azalır');}
 return `<div class="win gizli159"><h3 class="sabit"><button class="geri" data-a="as9" data-k="kapat" aria-label="Geri">←</button>💋 Gizli İşler</h3>${SAHNE('gece','ask')}<div class="seg wrap">${tabs.map(([k,a])=>`<button class="${tab===k?'on':''}" data-a="as9" data-k="sek" data-v="${k}">${a}</button>`).join('')}</div><div class="tx">${ic}</div></div>`;}
function kisiHTML(){const A=A9(),s=A.sv[S.aw.key];if(!s)return hubHTML();const lord=lordAd(s);
 const ruh=s.gonul>=60?'mutlu':s.yakali?'kizgin':s.tanis?'notr':'utangac';
 const acilis=s.tanis?`${s.ad}, bahçenin gölgesinde bekliyor. ${s.gonul>=60?'Gözleri seni görünce parlıyor.':'Hâlâ temkinli bakıyor.'}`:`Divandaki hanımlar arasında ${esc(s.kim)} dikkatini çekiyor. Henüz tanışmadınız.`;
 let ops='';
 if(!s.tanis)ops=btn('🙏 Göz göze gel, selam ver',`data-k="eylem" data-e="tanis" data-key="${s.key}"`,s.tur==='kral'?'nam Saygın gerek':'ilk günden denenebilir');
 else ops=btn('💌 Gizli mektup',`data-k="eylem" data-e="mektup" data-key="${s.key}"`,'30 akçe · gönül + · risk +5')+btn('🎁 Gizli hediye',`data-k="eylem" data-e="hediye" data-key="${s.key}"`,'hediye eşyan ya da 150 akçe · gönül +12')+btn('🌙 Gece buluşması',`data-k="eylem" data-e="bulus" data-key="${s.key}"`,s.gonul<(s.tur==='lord'&&nam()<2?30:40)?('gönül '+(s.tur==='lord'&&nam()<2?30:40)+' gerek'):'yakalanma riski var · çocuk olabilir')+btn('✂ İlişkiyi bitir',`data-k="eylem" data-e="kes" data-key="${s.key}"`,'riski azaltır');
 return `<div class="win"><h3>💋 ${esc(s.ad)} · ${esc(s.kim)}</h3>${diyalogHTML(portr(s,ruh),s.ad,s.kim,acilis,'o')}<div class="tx"><p class="muted">${s.yas} yaşında${s.tanis?'':' · tanımıyorsun'}</p>${s.tanis?bar(s.gonul,'#e8a2b8','gönül')+bar(s.risk,'#c4402e','yakalanma riski'):''}${s.hamile?'<p class="note">🤰 Hamile olduğunu fısıldadı; sakın kimseye söyleme.</p>':''}</div><div class="chips">${ops}<button class="chip" data-a="as9" data-k="geri">← Geri</button></div></div>`;}
function yakalaHTML(){const A=A9(),s=A.sv[S.aw.key];if(!s)return '';const lord=lordAd(s),kral=s.tur==='kral';
 return `<div class="win as9red"><h3>🔥 Yakalandın!</h3>${SAHNE('gece','yakala')}<div class="tx"><p>Bahçe birden meşalelerle doldu. ${esc(lord)}’in muhafızları seni ve ${esc(s.ad)}’ı bastı! Bir şey yapman lazım:</p></div><div class="chips">${btn('⚔ Düello: kapıcıbaşına karşı çık',`data-k="yak" data-e="duello"`,'kazanırsan itibar, kaybedersen yara')+btn('🏃 Duvardan kaç',`data-k="yak" data-e="kac"`,'binicilik ve iz sürme')+btn('💰 Muhafızlara rüşvet ver',`data-k="yak" data-e="rusvet"`,`${kral?700:400} akçe · siyasetle artar`)+btn('🙏 Af dile',`data-k="yak" data-e="af"`,'ilişki 50 ya da nam Nam salmış')}</div></div>`;}
function olayHTML(){const aw=S.aw,D=X.OL[aw.k],c=X.olayCtx(aw);
 return `<div class="win"><h3>🕸 ${D.b}</h3>${SAHNE(D.s)}<div class="tx"><p>${esc(D.m(c))}</p></div><div class="chips">${D.o.map((o,i)=>btn(o.t,`data-k="olay" data-i="${i}"`,o.duel?'dövüş':`başarı şansı ≈%${Math.round(o.p(c)*100)}`)).join('')}</div></div>`;}
function varisHTML(){const A=A9(),g=A.gc.find(x=>x.id===S.aw.id);if(!g)return '';const kral=g.tur==='kral',lord=kral?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord;const y=Math.floor((S.gun-g.dogum)/365);
 return `<div class="win"><h3>👑 ${esc(g.ad)} tahtta!</h3>${SAHNE('varis')}<div class="tx"><p>${esc(lord)} öldü. Tahta, senin gizli ${g.cins==='k'?'kızın':'oğlun'} <b>${esc(g.ad)}</b> (${y} yaşında) çıkıyor; kimse babasının sen olduğunu bilmiyor. Ne yapacaksın?</p></div><div class="chips">${btn('👑 Hak iddia et',`data-k="varis" data-e="hak" data-id="${g.id}"`,'başarırsan şehir senin; başarısızlık düşmanlık getirir')+btn('🤝 Gizlice destekle',`data-k="varis" data-e="destek" data-id="${g.id}"`,'haftalık ihsan + dostluk')+btn('🩸 Ortadan kaldır',`data-k="varis" data-e="oldur" data-id="${g.id}"`,'çocuk ölür; asker morali düşer')+btn('🤐 Sus',`data-k="varis" data-e="sus" data-id="${g.id}"`,'90 gün sonra tekrar sorulur')}</div></div>`;}
function sonucHTML(){const aw=S.aw;const m=String(aw.m||'').split('\n').map(x=>`<p>${esc(x)}</p>`).join('');
 return `<div class="win">${SAHNE(aw.sahne||'gece',aw.sahne==='gece'&&aw.don==='kisi'?'ask':(aw.sahne==='yakala'?'yakala':'ask'))}<div class="tx">${m}</div><div class="chips"><button class="go" data-a="as9" data-k="devam">${esc(aw.ba||'Devam')}</button></div></div>`;}
function awHTML(){const aw=S.aw;if(!aw)return '';
 if(aw.tip==='gen')return X.genHTML();if(aw.tip==='hub')return hubHTML();if(aw.tip==='kisi')return kisiHTML();if(aw.tip==='yakala')return yakalaHTML();if(aw.tip==='olay')return olayHTML();if(aw.tip==='varis')return varisHTML();if(aw.tip==='sonuc')return sonucHTML();return '';}
/* ---------- kancalar ---------- */
const _ag=anaGorunum;anaGorunum=function(){if(S&&S.aw&&S.ekran==='oyun'){try{return awHTML();}catch(e){S.aw=null;}}return _ag.apply(this,arguments);};
const _sk=sakinMi;sakinMi=function(){return _sk.apply(this,arguments)&&!(S&&S.aw);};
const _cg=cocukGun;cocukGun=function(){try{X.gun();}catch(e){}return _cg.apply(this,arguments);};
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&!S.aw&&S.ask9&&S.ask9.bek&&S.ask9.bek.length&&sakinMi()){S.aw=S.ask9.bek.shift();}}catch(e){}try{X.pusu();}catch(e){}return _r.apply(this,arguments);};
/* şehir ekranında kapı döşemesi */
SEHIR_EK.push(c=>{const A=A9();return (A&&A.hr&&A.hr.length)?`<button class="tile" data-a="as9" data-k="ac" ${S.aktif?'disabled':''}><span class="ti">💋</span><b>Gizli işler</b><small>aşk, harem, entrika</small></button>`:'';});
/* harem: ikinci eş düğmesi */
const _so=sohbetHTML;sohbetHTML=function(){let h=_so.apply(this,arguments);try{const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);if(k&&S.es&&!k.evli&&k.tanis&&k.gonul>=70&&nam()>=2&&!sh.sonuc){const bd=Math.round((MEHIR[k.tur]||300)*1.6);h=h.replace(/<\/div><\/div>$/,`<button class="chip" data-a="as9" data-k="haremAl" data-id="${k.id}">🏰 İkinci eş olarak al (harem)<small>${bd} akçe · diğer eşlerin kıskançlığı artar</small></button></div></div>`);}}catch(e){}return h;};
/* tıklama */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="as9"]');if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();if(b.disabled)return;try{X.islem(b.dataset);}catch(e){console.error(e);}},true);
/* stil */
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`.as9s{border-radius:12px;overflow:hidden;margin:6px 0 8px;border:1px solid #6a4a2a;background:#000}.as9sv{display:block;width:100%;height:auto}
.as9b{display:flex;align-items:center;gap:6px;margin:4px 0;font-size:12px}.as9b span{width:92px;opacity:.85}.as9b div{flex:1;height:7px;border-radius:5px;background:#0006;overflow:hidden}.as9b i{display:block;height:100%;transition:width .4s}.as9b b{width:26px;text-align:right}
.as9k,.as9k2{display:block;width:100%;text-align:left;margin:6px 0;padding:10px;border:1px solid #6a4a2a;border-radius:10px;background:#00000030}.as9k small,.as9k2 small{display:block;opacity:.75;margin-top:2px}
.as9red{animation:as9bl 1.2s ease-in-out infinite}@keyframes as9bl{0%,100%{box-shadow:0 0 0 #0000}50%{box-shadow:0 0 22px #c4402e}}
.as9tw{animation:as9tw 3s ease-in-out infinite}@keyframes as9tw{0%,100%{opacity:.25}50%{opacity:1}}
.as9fl{animation:as9fl 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9fl{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
.as9wk{animation:as9wk 5s ease-out forwards}@keyframes as9wk{from{transform:translateX(-120px);opacity:0}15%{opacity:1}to{transform:translateX(0)}}
.as9ptw{animation:as9pt 9s ease-in-out infinite alternate}@keyframes as9pt{from{transform:translateX(0)}to{transform:translateX(-70px)}}
.as9ht{animation:as9ht 4s ease-out infinite;transform-box:fill-box;opacity:0}@keyframes as9ht{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-50px) scale(1.3)}}
.as9al{animation:as9al .7s ease-in-out infinite;opacity:0;mix-blend-mode:screen}@keyframes as9al{0%,100%{opacity:0}50%{opacity:.35}}
.as9rna{animation:as9ra 2.6s ease-out forwards}.as9rnb{animation:as9rb 2.6s ease-out forwards}.as9rnc{animation:as9rc 2.6s ease-out forwards}
@keyframes as9ra{from{transform:translateX(-30px)}to{transform:translateX(120px)}}@keyframes as9rb{from{transform:translateX(30px)}to{transform:translateX(-110px)}}@keyframes as9rc{from{transform:translateY(30px)}to{transform:translateY(-6px)}}
.as9sd{animation:as9sd 2.6s ease-out forwards}@keyframes as9sd{from{transform:translateX(-170px) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
.as9pl{animation:as9pl 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9pl{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}
.as9qk{animation:as9qk 2s ease-in-out infinite;transform-origin:300px 150px}@keyframes as9qk{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.as9sw{animation:as9sw 3.2s ease-in-out infinite}@keyframes as9sw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.as9ln{animation:as9ln 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}@keyframes as9ln{0%,100%{transform:rotate(0)}50%{transform:rotate(6deg)}}
.as9ln2{animation:as9ln2 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}@keyframes as9ln2{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.as9dr{animation:as9dr 2s ease-in infinite}@keyframes as9dr{0%{transform:translateY(0);opacity:1}100%{transform:translateY(12px);opacity:0}}
.as9st{animation:as9st 3s ease-in-out infinite}.as9st2{animation:as9st 3s ease-in-out infinite;animation-delay:-1.4s}@keyframes as9st{0%,100%{opacity:.2;transform:translateY(0)}50%{opacity:.7;transform:translateY(-5px)}}
.as9ey{animation:as9ey 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes as9ey{0%,45%,55%,100%{transform:scaleY(1)}50%{transform:scaleY(.1)}}
.as9sl{animation:as9sl 6s ease-in-out infinite alternate}@keyframes as9sl{from{transform:translateX(-10px)}to{transform:translateX(120px)}}
.as9rk{animation:as9rk 2.4s ease-in-out infinite}@keyframes as9rk{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}`;document.head.appendChild(st);}
X.SAH=SAH;X.awHTML=awHTML;
})();

/* 159x: Gizli işler ekranı düzeni */
try{const st=document.createElement('style');st.textContent='.gizli159 .as9s{max-height:120px;overflow:hidden;display:flex;align-items:center}.gizli159 .as9s svg{width:100%;height:auto}#app .gizli159 .seg.wrap,.gizli159 .seg.wrap{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:6px;width:100%}.gizli159 .seg.wrap button{margin:0!important;min-width:0;width:100%!important;max-width:none!important}.gizli159 .as9k{display:grid!important;grid-template-columns:44px 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;padding:8px 10px!important}.gizli159 .as9k::before{content:"🧕";grid-row:1/3;font-size:26px;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 40% 35%,#4a2a3a,#1e1018);border:1.5px solid #c9a24a}.gizli159 .as9k small,.gizli159 .as9k .as9kim{grid-column:2}.gizli159 .as9kim{font-size:12.5px;opacity:.85}.gizli159 .tx>p.note:first-child{font-size:12.5px;padding:7px 10px;border-radius:10px;background:rgba(120,30,50,.18);border:1px solid rgba(200,90,120,.3)}';document.head.appendChild(st);}catch(e){}
