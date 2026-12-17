/* ================= ADIM 217: BİRLİK KONUŞLANDIRMA + TAKTİK SAVAŞ KATMANI =================
   Savaş başlamadan önce tam ekran yerleştirme:
   · Sahnede bölgeler (sol kanat, ön merkez, sağ kanat, arka) + araziye özel bölge (⛰ tepe, 🌲 orman, 🏞 geçit ağzı, 🌾 açık kanat).
   · Alttaki panelde birlik kartları: 🛡 Piyade, 🏹 Okçu, 🐎 Süvari, ⚑ Sen (komutan), 🤝 Yoldaşlar. Kartı seç → bölgeye dokun,
     ya da kartı bölgeye sürükle. Boşta kalan birlikler yedektir.
   · Arazi kuralları: tepede okçu menzil +%30; ormanda süvari attan iner (göğüs göğüse +%15, kanat −%15);
     geçitte kalkan duvarı +%30; açık ovada kanattaki süvari +%35; piyade önde değilse okçular korumasız.
   · Düşman keşfi: düşman dizilişi (kalkan / süvari / okçu ağırlığı) ve niyeti; keşfin yoksa bir kısmı "?".
   · Savaş içinde: diziliş etkisi her emre işler; yorgunluk (her tur artar, aynı emri tekrar etmek daha çok yorar);
     komutan önde → moral +, kendin dövüşürsün; geride → düşman niyetini daha iyi okursun; yoldaş bulunduğu kanadı güçlendirir.
   Durum: S.savas.faz='konus' (yerleştirme sürerken), S.savas.diz217={birlik:bölge}, S.savas.yor217. */
(function(){
if(typeof window==='undefined'||window.__kn217)return;window.__kn217=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- bölgeler ---------- */
function bolgeler(A){const Z={sol:{ad:'Sol kanat',ik:'⬅',x:16,y:150,w:100,h:46},on:{ad:'Ön merkez',ik:'⬆',x:130,y:138,w:100,h:46},sag:{ad:'Sağ kanat',ik:'➡',x:244,y:150,w:100,h:46},arka:{ad:'Arka',ik:'⬇',x:130,y:194,w:100,h:44}};
 if(A==='tepe'){Z.arka.ad='Tepe';Z.arka.ik='⛰';Z.arka.ozel='tepe';}
 if(A==='orman'){Z.sol.ad='Orman';Z.sol.ik='🌲';Z.sol.ozel='orman';}
 if(A==='gecit'){Z.on.ad='Geçit ağzı';Z.on.ik='🏞';Z.on.ozel='gecit';Z.sol.ad='Sol yamaç';Z.sag.ad='Sağ yamaç';}
 if(A==='ova'){Z.sag.ad='Açık kanat';Z.sag.ik='🌾';Z.sag.ozel='ova';Z.sol.ozel='ova';}
 return Z;}
function birlikler(){const o={piyade:0,okcu:0,suvari:0};try{for(const t in S.ordu){const s=ASKERLER[t]&&ASKERLER[t].sinif;if(s&&o[s]!=null)o[s]+=S.ordu[t];}}catch(e){}
 const L=[];if(o.piyade)L.push({k:'piyade',ad:'Piyade',ik:'🛡',n:o.piyade});if(o.okcu)L.push({k:'okcu',ad:'Okçu',ik:'🏹',n:o.okcu});if(o.suvari)L.push({k:'suvari',ad:'Süvari',ik:'🐎',n:o.suvari});
 L.push({k:'sen',ad:'Sen',ik:'⚑',n:1});if((S.yoldas||[]).length)L.push({k:'yoldas',ad:'Yoldaşlar',ik:'🤝',n:S.yoldas.length});return L;}
function otomatik(A){const D={piyade:'on',okcu:'arka',suvari:'sag',sen:'arka',yoldas:'sag'};
 if(A==='tepe'){D.okcu='arka';}if(A==='orman'){D.suvari='sol';D.okcu='sol';D.piyade='on';}if(A==='gecit'){D.piyade='on';D.suvari='arka';}if(A==='ova'){D.suvari='sag';}return D;}
/* ---------- etkiler ---------- */
function etki(sv){const A=sv.arazi||'ova',Z=bolgeler(A),D=sv.diz217||{},B=birlikler().map(b=>b.k);const g={kalkan:1,okcu:1,kanat:1,merkez:1,yedek:1,pusu:1},l={kalkan:1,okcu:1,kanat:1,merkez:1,yedek:1,pusu:1};const N=[];
 const z=k=>B.includes(k)?D[k]:null,oz=k=>{const b=z(k);return b&&Z[b]?Z[b].ozel||b:null;};
 const pz=z('piyade'),oy=z('okcu'),sy=z('suvari'),sz=z('sen'),yz=z('yoldas');
 if(B.includes('piyade')){if(pz==='on'){const ge=Z.on.ozel==='gecit';g.kalkan*=ge?1.3:1.15;g.merkez*=1.1;N.push(ge?'🛡 Piyade geçit ağzında: kalkan duvarı +%30':'🛡 Piyade önde: kalkan +%15, merkez +%10');}
  else if(!pz){N.push('🛡 Piyade yedekte: yedek kuvvet güçlenir');g.yedek*=1.15;}else{g.kalkan*=.9;N.push('🛡 Piyade önde değil: kalkan duvarı zayıf (−%10)');}}
 if(B.includes('okcu')){const ok=oz('okcu');
  if(ok==='tepe'){g.okcu*=1.3;l.okcu*=.85;N.push('🏹 Okçu tepede: menzil ve ok yağmuru +%30');}
  else if(oy==='arka'&&pz==='on'){g.okcu*=1.15;Object.keys(l).forEach(k=>l[k]*=.92);N.push('🏹 Okçu piyadenin arkasında: korunaklı, ok +%15');}
  else if(ok==='orman'){g.okcu*=1.1;g.pusu*=1.2;N.push('🏹 Okçu ormanda gizli: ok +%10, pusu +%20');}
  else if(oy==='on'){g.okcu*=.9;l.okcu*=1.2;l.kalkan*=1.1;N.push('🏹 Okçu en önde: korumasız, kayıplar artar');}
  else if(oy&&pz!=='on'){l.okcu*=1.15;N.push('🏹 Önlerinde piyade yok: okçular açıkta');}}
 if(B.includes('suvari')){const so=oz('suvari');
  if(so==='orman'){g.kanat*=.85;g.merkez*=1.15;g.pusu*=1.25;N.push('🐎 Ormanda süvari attan indi: göğüs göğüse +%15, kanat −%15');}
  else if(sy==='sol'||sy==='sag'){const ova=(Z[sy]&&Z[sy].ozel==='ova')||A==='ova';g.kanat*=ova?1.35:1.25;N.push(ova?'🐎 Süvari açık kanatta: kanat saldırısı +%35':'🐎 Süvari kanatta: kanat saldırısı +%25');}
  else if(sy==='on'){g.merkez*=1.1;g.kanat*=.9;l.kalkan*=1.1;N.push('🐎 Süvari önde: merkez +%10 ama oklara açık');}
  else if(sy==='arka'){g.yedek*=1.2;g.kanat*=.95;N.push('🐎 Süvari arkada yedekte: yedek kuvvet +%20');}
  else if(!sy){g.yedek*=1.1;}}
 if(sz==='on'||sz==='sol'||sz==='sag'){N.push('⚑ Sen önde: moral +8, kendin dövüşürsün');}else if(sz){N.push('⚑ Sen geride: düşmanın niyetini daha iyi okursun');}
 if(yz&&D.yoldas){const ayni=Object.keys(D).filter(k=>k!=='yoldas'&&D[k]===D.yoldas&&B.includes(k));if(ayni.length){ayni.forEach(k=>{if(k==='suvari')g.kanat*=1.1;if(k==='piyade'){g.kalkan*=1.08;g.merkez*=1.08;}if(k==='okcu')g.okcu*=1.1;});N.push('🤝 Yoldaşlar birliklerin yanında: o birlik +%10');}}
 return {g,l,N};}
/* ---------- düşman keşfi ---------- */
function kesifVar(){try{return (S.beceri.izsurme||0)>=100||(S.yoldas||[]).some(y=>y.uzm==='izsurme'||y.uzm==='taktik')||(S.beceri.taktik||0)>=150;}catch(e){return false;}}
function dusmanDizilis(sv){const k=sv.komp||'karma';const T={kalkanli:{on:'🛡🛡🛡',sol:'🛡',sag:'🛡',arka:'🏹'},suvari:{on:'🛡',sol:'🐎🐎',sag:'🐎🐎',arka:'🏹'},okcu:{on:'🛡',sol:'🐎',sag:'🏹',arka:'🏹🏹🏹'},karma:{on:'🛡🛡',sol:'🐎',sag:'🐎',arka:'🏹🏹'}}[k]||{on:'🛡',sol:'🐎',sag:'🐎',arka:'🏹'};
 const ks=kesifVar();const gizli=ks?[]:['sol','arka'];const o={};for(const b in T)o[b]=gizli.includes(b)?'❔':T[b];return o;}
/* ---------- konuşlandırma ekranı ---------- */
let SEC=null;
function ekran(){const sv=S.savas,A=sv.arazi||'ova',Z=bolgeler(A),D=sv.diz217||(sv.diz217=otomatik(A)),B=birlikler();
 let AR={};try{AR=ARAZI[A]||{};}catch(e){}const E=etki(sv),DD=dusmanDizilis(sv);let N=null;try{N=DNIYET[sv.gorunen||sv.niyet];}catch(e){}
 const ks=kesifVar();const ds=ks?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;
 /* sahne */
 const zemin={ova:'#7d8a4a',tepe:'#7a7448',orman:'#4f6a3a',gecit:'#6e6650'}[A]||'#7d8a4a';
 let s=`<rect width="360" height="250" fill="${zemin}"/>`;
 if(A==='orman')for(let i=0;i<26;i++){const x=6+((i*47)%110),y=132+((i*29)%110);s+=`<circle cx="${x}" cy="${y}" r="${7+(i%3)*2}" fill="#2f4a22" opacity=".9"/>`;}
 if(A==='tepe')s+=`<ellipse cx="180" cy="236" rx="120" ry="42" fill="#8f8656"/><ellipse cx="180" cy="240" rx="80" ry="26" fill="#a39a66"/>`;
 if(A==='gecit')s+=`<path d="M0 120 L120 130 L130 250 L0 250Z M360 120 L240 130 L230 250 L360 250Z" fill="#5a5240"/><path d="M0 120 L120 130 L130 250" stroke="#3a3428" stroke-width="2" fill="none"/><path d="M360 120 L240 130 L230 250" stroke="#3a3428" stroke-width="2" fill="none"/>`;
 s+=`<line x1="0" y1="118" x2="360" y2="118" stroke="rgba(255,240,200,.25)" stroke-dasharray="4 4"/>`;
 /* düşman */const DZ={sol:[30,30],on:[150,52],sag:[258,30],arka:[150,10]};
 s+=Object.keys(DZ).map(b=>`<g><rect x="${DZ[b][0]}" y="${DZ[b][1]}" width="${b==='on'||b==='arka'?60:72}" height="30" rx="6" fill="rgba(140,30,20,.55)" stroke="#e0604a" stroke-width="1"/><text x="${DZ[b][0]+(b==='on'||b==='arka'?30:36)}" y="${DZ[b][1]+20}" text-anchor="middle" font-size="13">${DD[b]}</text></g>`).join('');
 s+=`<text x="180" y="112" text-anchor="middle" font-size="10" fill="#ffd8c8" font-weight="700">${esc(sv.dusman.ad)} · ${ds}</text>`;
 /* bizim bölgeler */
 s+=Object.keys(Z).map(b=>{const z=Z[b];const iz=B.filter(u=>D[u.k]===b);const sec=SEC&&D[SEC]===b;return `<g class="kn2z" data-kz="${b}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8" fill="${SEC?'rgba(232,194,90,.22)':'rgba(20,40,70,.45)'}" stroke="${sec?'#ffe08a':'#9ac0ff'}" stroke-width="${SEC?1.6:1}" stroke-dasharray="${iz.length?'':'4 3'}"/>
  <text x="${z.x+6}" y="${z.y+12}" font-size="9.5" fill="#e8f0ff" font-weight="700">${z.ik} ${z.ad}</text><text x="${z.x+z.w/2}" y="${z.y+z.h-9}" text-anchor="middle" font-size="16">${iz.map(u=>u.k==='suvari'&&z.ozel==='orman'?'🛡':u.ik).join('')}</text></g>`;}).join('');
 const yd=B.filter(u=>!D[u.k]);
 const kart=B.map(u=>{const b=D[u.k];const yer=b&&Z[b]?Z[b].ad:'Yedek';const attan=u.k==='suvari'&&b&&Z[b]&&Z[b].ozel==='orman';return `<button class="kn2k${SEC===u.k?' on':''}" data-kk="${u.k}"><i>${u.ik}</i><b>${u.ad}</b><small>${u.k==='sen'||u.k==='yoldas'?'':Math.floor(u.n)+' · '}${attan?'attan indi · ':''}${yer}</small></button>`;}).join('');
 return `<div class="duelfs svfs kn217"><div class="kn2u"><b>⚔ Konuşlandır</b><span>${AR.ik||''} ${esc(AR.ad||A)}</span></div>
 <div class="kn2n">${N?`${N.i} Düşman <b>${esc(N.ad)}</b>${sv.kesin?'':' <em>(kesin değil)</em>'}`:''}${ks?'':' · 🔭 keşif yok: bazı birlikleri görünmüyor'}</div>
 <svg class="kn2s" viewBox="0 0 360 250">${s}</svg>
 <div class="kn2i">${SEC?`<b>${B.find(u=>u.k===SEC).ik} ${B.find(u=>u.k===SEC).ad}</b>: bir bölgeye dokun ya da yedeğe al`:'Kartı seç, sonra bölgeye dokun (ya da kartı bölgeye sürükle)'}</div>
 <div class="kn2g">${kart}</div>
 <div class="kn2e">${E.N.slice(0,4).map(x=>`<p>${esc(x)}</p>`).join('')||'<p>Birliklerini yerleştir.</p>'}</div>
 <div class="kn2b">${SEC?`<button class="ikinci" data-kn="yedek">↩ Yedeğe al</button>`:`<button class="ikinci" data-kn="oto">⚡ Önerilen diziliş</button>`}<button class="ana" data-kn="basla">⚔ Savaşa başla</button></div></div>`;}
/* ---------- savaş akışına bağlan ---------- */
const DOM=()=>typeof document!=='undefined'&&!!document.body&&!window.__sim196;
try{const _sb=savasBaslat;savasBaslat=function(){const r=_sb.apply(this,arguments);try{const sv=S.savas;if(sv&&!sv.ogr&&!sv.bitti&&DOM()&&orduSay()>=6){sv.faz='konus';sv.diz217=otomatik(sv.arazi||'ova');sv.yor217=0;SEC=null;}}catch(e){}return r;};}catch(e){}
try{const _sh=savasHTML;savasHTML=function(){const sv=S.savas;if(sv&&sv.faz==='konus'&&!sv.bitti){try{return ekran();}catch(e){if(window.console)console.error('kn217',e);sv.faz='sec';}}return _sh.apply(this,arguments);};}catch(e){}
function basla(){const sv=S.savas;if(!sv)return;sv.faz='sec';SEC=null;const D=sv.diz217||{};
 try{if(D.sen==='on'||D.sen==='sol'||D.sen==='sag'){kendinSec('1');S.asker.moral=cl(S.asker.moral+8,0,100);}else{kendinSec('0');}}catch(e){sv.kendin=(D.sen==='on');}
 try{if(D.sen&&D.sen!=='on'&&D.sen!=='sol'&&D.sen!=='sag'){sv.gorunen=sv.niyet;sv.kesin=true;}}catch(e){}
 const E=etki(sv);sv.kayit.push('Diziliş: '+(E.N[0]||'serbest')+'.');try{kaydet();}catch(e){}render();}
/* emirlere diziliş + yorgunluk */
let AKTIF=null;
try{const _g=orduGucHam;orduGucHam=function(){const v=_g.apply(this,arguments);return AKTIF?v*AKTIF.g:v;};}catch(e){}
try{const _k=askerKayipSv;askerKayipSv=function(n){if(AKTIF&&n>0)n=Math.max(0,Math.round(n*AKTIF.l));return _k.call(this,n);};}catch(e){}
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;if(!sv||sv.bitti||sv.faz==='konus')return sv&&sv.faz==='konus'?undefined:_e.apply(this,arguments);
 if(k==='cek'||!sv.diz217)return _e.apply(this,arguments);
 const E=etki(sv);const kk=k==='yedek'?'yedek':k==='pusu'?'pusu':k;const yor=cl(sv.yor217||0,0,90);
 const id0=sv.son?sv.son.id:0;AKTIF={g:(E.g[kk]||1)*(1-yor/300),l:(E.l[kk]||1)*(1+yor/400)};let r;try{r=_e.apply(this,arguments);}finally{AKTIF=null;}
 if(!sv.son||sv.son.id===id0)return r;sv.yor217=cl((sv.yor217||0)+9+(sv.sonEmir217===k?9:0),0,90);sv.sonEmir217=k;return r;};}catch(e){}
/* savaş ekranında diziliş ve yorgunluk şeridi */
try{const _st=savasTamHTML;savasTamHTML=function(){{const sv0=S.savas;if(sv0&&sv0.faz==='konus'&&!sv0.bitti){try{return ekran();}catch(e){sv0.faz='sec';}}}let h=_st.apply(this,arguments);try{const sv=S.savas;if(sv&&sv.diz217&&!sv.bitti){const B=birlikler(),Z=bolgeler(sv.arazi||'ova');
 const d=B.filter(u=>sv.diz217[u.k]).map(u=>`${u.ik}${Z[sv.diz217[u.k]]?Z[sv.diz217[u.k]].ik:''}`).join(' ');const y=Math.round(sv.yor217||0);
 const serit=`<div class="kn2st"><span>${d}</span><span>😓 Yorgunluk <i><u style="width:${y}%;background:${y>60?'#e0604a':y>30?'#e8c25a':'#7ad48a'}"></u></i></span></div>`;
 h=h.replace(/(<div class="svust">[\s\S]*?<\/div><\/div>)/,'$1'+serit);}}catch(e){}return h;};}catch(e){}
window.__kn217f={etki,bolgeler,birlikler,otomatik,dusmanDizilis};
if(!DOM())return;
/* ---------- dokunma / sürükleme ---------- */
function ata(b){const sv=S.savas;if(!sv||!SEC)return;sv.diz217=sv.diz217||{};if(b)sv.diz217[SEC]=b;else delete sv.diz217[SEC];SEC=null;render();}
document.addEventListener('click',ev=>{const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;const t=ev.target.closest&&ev.target.closest('[data-kk],[data-kz],[data-kn]');if(!t)return;ev.preventDefault();ev.stopPropagation();
 if(t.dataset.kk){SEC=SEC===t.dataset.kk?null:t.dataset.kk;render();return;}
 if(t.dataset.kz){if(SEC)return ata(t.dataset.kz);const B=birlikler().filter(u=>sv.diz217[u.k]===t.dataset.kz);if(B.length){SEC=B[0].k;render();}return;}
 const a=t.dataset.kn;if(a==='oto'){sv.diz217=otomatik(sv.arazi||'ova');render();}else if(a==='yedek')ata(null);else if(a==='basla')basla();},true);
let SURUK=null;
document.addEventListener('pointerdown',ev=>{const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;const k=ev.target.closest&&ev.target.closest('[data-kk]');if(!k)return;SURUK={k:k.dataset.kk,x:ev.clientX,y:ev.clientY,hay:null};},true);
document.addEventListener('pointermove',ev=>{if(!SURUK)return;if(!SURUK.hay&&Math.hypot(ev.clientX-SURUK.x,ev.clientY-SURUK.y)>12){const B=birlikler().find(u=>u.k===SURUK.k);SURUK.hay=document.createElement('div');SURUK.hay.id='kn2hay';SURUK.hay.textContent=B?B.ik:'?';document.body.appendChild(SURUK.hay);}
 if(SURUK.hay){SURUK.hay.style.left=ev.clientX+'px';SURUK.hay.style.top=ev.clientY+'px';ev.preventDefault();}},{passive:false});
document.addEventListener('pointerup',ev=>{if(!SURUK)return;const s=SURUK;SURUK=null;if(!s.hay)return;s.hay.remove();const el=document.elementFromPoint(ev.clientX,ev.clientY);const z=el&&el.closest&&el.closest('[data-kz]');
 if(z){SEC=s.k;ata(z.dataset.kz);}const yut=e=>{e.stopPropagation();e.preventDefault();document.removeEventListener('click',yut,true);};document.addEventListener('click',yut,true);setTimeout(()=>document.removeEventListener('click',yut,true),50);},true);
const css=document.createElement('style');css.textContent=`
.kn217{display:flex;flex-direction:column;gap:5px;padding:8px 10px 10px}
.kn2u{display:flex;justify-content:space-between;align-items:center;color:#f3e2b8}.kn2u b{font-size:18px}.kn2u span{font-size:13px;opacity:.85}
.kn2n{font-size:12.5px;color:#ffd8c8;background:rgba(140,30,20,.25);border-radius:8px;padding:4px 8px}.kn2n em{opacity:.7}
.kn2s{width:100%;aspect-ratio:360/250;border-radius:10px;border:1px solid rgba(224,179,84,.5);display:block;touch-action:none}
.kn2s [data-kz]{cursor:pointer}
.kn2i{font-size:12.5px;text-align:center;color:#ffe6a8;min-height:17px}
.kn2g{display:grid;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:5px}
.kn2k{min-height:54px;border-radius:10px;border:1px solid rgba(224,179,84,.45);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;padding:3px 2px;touch-action:none}
.kn2k i{display:block;font-style:normal;font-size:19px;line-height:1.1}.kn2k b{display:block;font-size:12px}.kn2k small{display:block;font-size:9.5px;opacity:.75;line-height:1.15}
.kn2k.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#ffe08a}
.kn2e{font-size:11.5px;line-height:1.3;background:rgba(255,255,255,.04);border-radius:8px;padding:4px 8px;min-height:40px}.kn2e p{margin:1px 0}
.kn2b{display:grid;grid-template-columns:1fr 1.4fr;gap:6px}.kn2b button{min-height:48px;border-radius:11px;font:inherit;font-weight:900;font-size:15px}
.kn2b .ikinci{border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8}.kn2b .ana{border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font-size:17px}
#kn2hay{position:fixed;z-index:9900;font-size:34px;pointer-events:none;transform:translate(-50%,-60%);filter:drop-shadow(0 3px 6px #000)}
.kn2st{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#f3e2b8;padding:2px 6px;margin:2px 0}
.kn2st i{display:inline-block;width:70px;height:5px;border-radius:3px;background:rgba(255,255,255,.15);vertical-align:middle;margin-left:4px}.kn2st u{display:block;height:100%;border-radius:3px;text-decoration:none}`;document.head.appendChild(css);
})();
