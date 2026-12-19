/* ================= ADIM 188: GİZLİ İŞLER =================
   "Yasak bilgi" satın alma kalktı: bilgiler sokak rütbesiyle kendiliğinden gelir.
   Arka sokakta tek menü: 🕶 Gizli işler. Her işin kendi oyunu var:
   👛 Yankesicilik · 🔓 Ev soyma · 📦 Kaçakçılık (önceki adımlar) ·
   📜 Sahte evrak (mührü aklında tut, kopyala) · 🎲 Barbut (kumarbazı oku, hileli zarı doğru anda çıkar) ·
   🕵 İz sürme ve şantaj (hedefi takip et, sırrını bul, sat ya da şantaj yap). */
(function(){
if(typeof window==='undefined'||window.__gi188)return;window.__gi188=1;
let _x=0x2b7d53;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const bOf=()=>{try{return CITY_EK[S.sehir].b||1;}catch(e){return 1;}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
const bec=k=>(S.beceri&&S.beceri[k])||0;
const kz=(k,n)=>{try{kazan(k,n);}catch(e){}};
const SR=()=>window.__sr187||null;
const rutbe=()=>{try{return SR()?SR().rutbe():0;}catch(e){return 0;}};
const puan=n=>{try{SR()&&SR().puan(n);}catch(e){}};
function enerjiAl(n){let e=100;try{e=enerji();}catch(x){}if(e<n)return false;try{S.enerji=Math.max(0,e-n);}catch(x){}return true;}
const RAD=['Serseri','Yankesici','Kabadayı','Sokak Ağası','Sultan'];

/* ---- bilgiler rütbeyle gelir ---- */
function bilgiEsitle(){try{const y=YR(),r=rutbe();if(r>=1){y.bilgi.cep=1;y.bilgi.kilit=1;}if(r>=2){y.bilgi.kirli=1;y.bilgi.sahte=1;}if(r>=3){y.bilgi.zehir=1;y.bilgi.barutk=1;}
 const k=r>=4?5:r>=3?3:r;if((y.kad134||0)<k)y.kad134=k;}catch(e){}}

/* ---- iş kartları ---- */
const ISLER=[
 {k:'cep',ad:'Yankesicilik',ik:'👛',r:0,img:'kart/cep/el_kes.jpg',not:'Çarşıda kese kes',btn:'data-sy="cep"'},
 {k:'barbut',ad:'Barbut',ik:'🎲',r:0,img:'kart/cep/barbut_masa.jpg',not:'Kumarbazı oku, zarı değiştir',btn:'data-gi="barbut"'},
 {k:'ev',ad:'Ev soyma',ik:'🔓',r:1,img:'kart/cep/ev_kadi.jpg',not:'Gece, kilit ve sessizlik',btn:'data-sz="ev"'},
 {k:'kacak',ad:'Kaçakçılık',ik:'📦',r:1,img:'kart/cep/yol_su.jpg',not:'Yükü şehre sok',btn:'data-sz="kacak"'},
 {k:'sahte',ad:'Sahte evrak',ik:'📜',r:1,img:'kart/mekan/kutuphane.jpg',not:'Mührü aklında tut, kopyala',btn:'data-gi="sahte"'},
 {k:'santaj',ad:'İz sürme · şantaj',ik:'🕵',r:2,img:'kart/mekan/casus.jpg',not:'Hedefi izle, sırrını bul',btn:'data-gi="santaj"'}];
function hubHTML(){const r=rutbe();
 return `<div class="sy-ust"><b>🕶 Gizli işler · ${esc2(shAd(S.sehir))}</b><button class="sy-x" data-gi="kapat">✕</button></div>
 <p class="sy-not2 k">Rütben: <b>${RAD[r]}</b> · Aranma ${YR().heat}/100. Her iş sokak puanı getirir.</p>
 <div class="gi-izgara">${ISLER.map(I=>{const kilit=r<I.r;return `<button class="gi-kart${kilit?' kilit':''}" ${kilit?'data-gi="kilit" data-r="'+I.r+'"':I.btn} style="background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.85)),url(${I.img})"><span class="gi-ik">${kilit?'🔒':I.ik}</span><b>${I.ad}</b><small>${kilit?RAD[I.r]+' olunca':I.not}</small></button>`;}).join('')}</div>`;}

/* ================= 📜 SAHTE EVRAK ================= */
const OZ=[{k:'sekil',ad:'Mühür',v:['◯','◇','⬡']},{k:'simge',ad:'Simge',v:['☾','✦','⚜','♜']},{k:'kenar',ad:'Kenar',v:['düz','tırtıklı','çift halka']},{k:'murekkep',ad:'Mürekkep',v:['siyah','lacivert','kızıl']},{k:'imza',ad:'İmza',v:['tuğralı','kıvrık','düz']}];
const MRK={siyah:'#1a1410',lacivert:'#1d2f6b',kızıl:'#8a1f14'};
const EVRAK=[{ad:'Yol izni',p:[70,120]},{ad:'Gümrük tezkeresi',p:[110,180]},{ad:'Tapu senedi',p:[160,260]},{ad:'Kadı hücceti',p:[200,320]},{ad:'Ferman sureti',p:[300,480]}];
function sahteYeni(){const r=rutbe();const E=sec(EVRAK.slice(0,2+r));const asil={};OZ.forEach(o=>asil[o.k]=sec(o.v));return {is:'sahte',faz:'bak',E,asil,sec:{},bakis:0,ucret:Math.round((E.p[0]+R()*(E.p[1]-E.p[0]))*(0.7+bOf()*0.3))};}
function muhur(o,buyuk){const m=MRK[o.murekkep]||'#1a1410';const kn=o.kenar==='tırtıklı'?'gi-tirtik':o.kenar==='çift halka'?'gi-cift':'';
 return `<div class="gi-muhur ${kn}${buyuk?' b':''}" style="--m:${m}"><span class="gi-sek">${o.sekil||'?'}</span><span class="gi-sim">${o.simge||'?'}</span></div><div class="gi-imza" style="color:${m}">${o.imza==='tuğralı'?'﷽':o.imza==='kıvrık'?'∿ʃ∿':o.imza==='düz'?'—✍—':'…'}</div>`;}
function sahteHTML(X){
 if(X.faz==='bak')return `<div class="sy-ust"><b>📜 ${X.E.ad}</b><button class="sy-x" data-gi="kapat">✕</button></div>
  <p class="sy-not2">Müşteri asıl belgeyi bir an gösteriyor. İyi bak: mühür, simge, kenar, mürekkep, imza. Sonra belge cebine girecek.</p>
  <div class="gi-belge">${muhur(X.asil,1)}<small>${X.E.ad} · asıl</small></div>
  <div class="sy-btn2"><button data-gi="sh" data-k="basla">✒ Kalemi al</button><span></span></div>`;
 if(X.faz==='yap'){const eksik=OZ.filter(o=>!X.sec[o.k]).length;
  return `<div class="sy-ust"><b>📜 Kopya · ${X.E.ad}</b><span class="gi-bakis">👁 ${2-X.bakis}</span></div>
  <div class="gi-belge kopya">${muhur(X.sec,1)}<small>senin kopyan</small></div>
  <div class="gi-secim">${OZ.map(o=>`<div class="gi-sat"><span>${o.ad}</span>${o.v.map(v=>`<button class="${X.sec[o.k]===v?'on':''}" data-gi="sh" data-k="sec" data-o="${o.k}" data-v="${v}">${o.k==='murekkep'?`<i class="gi-renk" style="background:${MRK[v]}"></i>`:''}${v}</button>`).join('')}</div>`).join('')}</div>
  <div class="sy-btn2"><button data-gi="sh" data-k="bak" ${X.bakis>=2?'disabled':''}>👁 Bir daha bak<small>ücret −10%</small></button><button data-gi="sh" data-k="teslim" ${eksik?'disabled':''}>🤝 Teslim et</button></div>`;}
 if(X.faz==='goz')return `<div class="sy-ust"><b>📜 Asıl belge</b><span></span></div><div class="gi-belge">${muhur(X.asil,1)}<small>bir an daha…</small></div><div class="sy-btn2"><button data-gi="sh" data-k="geri">✒ Kopyaya dön</button><span></span></div>`;
 return sonHTML(X,'sahte');}
function sahteHamle(X,k,b){
 if(k==='basla'){X.faz='yap';return;}
 if(k==='sec'){X.sec[b.dataset.o]=b.dataset.v;return;}
 if(k==='bak'&&X.bakis<2){X.bakis++;X.faz='goz';return;}
 if(k==='geri'){X.faz='yap';return;}
 if(k==='teslim'){const dogru=OZ.filter(o=>X.sec[o.k]===X.asil[o.k]).length;const pay=Math.round(X.ucret*(dogru/5)*(1-X.bakis*0.1)*(dogru===5?1.15:1));
  X.dogru=dogru;X.faz='son';
  if(dogru>=4){S.para+=pay;X.zafer=1;heat(dogru===5?2:4);kz('bilgi',6);puan(dogru===5?10:6);X.not=`${dogru}/5 doğru. Müşteri belgeyi mumun ışığında çevirdi, memnun: +${pay} akçe.${dogru===5?' Kusursuz iş; adın kalpazanlar arasında anılacak.':''}`;}
  else if(dogru>=2){const y=Math.round(pay*0.5);S.para+=y;X.zafer=0;heat(8);X.not=`${dogru}/5 doğru. Müşteri kaşlarını çattı; yarı fiyat verdi (+${y}). Bu belge bir gün ele verebilir, aranma arttı.`;}
  else{X.zafer=0;heat(14);S.can=Math.max(5,(S.can??100)-8);X.not=`${dogru}/5 doğru. Müşteri belgeyi yüzüne fırlattı: "Bununla beni asarlar!" Para yok, bir tokat (can −8), aranma arttı.`;}}}

/* ================= 🎲 BARBUT ================= */
const KUMAR=[{ad:'Tavlacı Rıza',ik:'🧔'},{ad:'Kör Nuri',ik:'👴'},{ad:'Gemici Petro',ik:'🧑‍✈️'},{ad:'Zarcı Haşmet',ik:'🎩'}];
const BK={dikkat:['Gözünü zarlarından ayırmıyor.','Elini senin elinin üstüne koydu: "Yavaş at."','Zarları her seferinde avucunda tartıyor.'],dalgin:['Kadehini doldurmaya döndü.','Arkadaki kızla şakalaşıyor.','Kazandığı paraları sayıyor, başı önde.'],kuskulu:['"Bu gece şansın fazla yaver gidiyor" diye homurdandı.','Kaşları çatık, bir senin yüzüne bir zarlara bakıyor.']};
const ZAR=['⚀','⚁','⚂','⚃','⚄','⚅'];
function barbutYeni(){const K=sec(KUMAR);return {is:'barbut',faz:'oyun',K,tur:0,kese:0,supe:0,hal:'dalgin',ip:sec(BK.dalgin),son:null,bahis:20+bOf()*10,kat:1};}
function barbutHal(X){const r=R();X.hal=X.supe>=45&&r<0.6?'kuskulu':r<0.42?'dikkat':'dalgin';X.ip=sec(BK[X.hal]);}
function barbutHamle(X,k){
 if(k==='bahis'){X.kat=X.kat===1?2:X.kat===2?4:1;X.not=`Bahsi ${Math.round(X.bahis*X.kat)} akçeye çektin.`;return;}
 if(k==='kalk'){X.faz='son';X.zafer=X.kese>0?1:0;X.not=X.kese>=0?`Masadan kalktın. Kâr: ${X.kese>=0?'+':''}${X.kese} akçe.`:`Masadan kalktın. Zarar: ${X.kese} akçe.`;if(X.kese>0){kz('hitabet',4);puan(4);}return;}
 const b=Math.round(X.bahis*(X.kat||1));if(S.para<b){X.not=`Bahis ${b} akçe, kesende o kadar yok.`;return;}
 const hile=k==='hile';
 if(hile){const yak=X.hal==='dikkat'?0.55:X.hal==='kuskulu'?0.75:0.03;X.supe=Math.min(100,X.supe+(X.hal==='dalgin'?6:20));
  if(R()<yak-bec('izsurme')/3000){X.faz='yakalandi';X.not=`${X.K.ad} elini yakaladı: avucunda ikinci bir zar! "Hileci!" Meyhane ayağa kalktı.`;return;}}
 const z1=[1+Math.floor(R()*6),1+Math.floor(R()*6)];let z2=[1+Math.floor(R()*6),1+Math.floor(R()*6)];
 if(hile){z1[0]=Math.max(z1[0],5);z1[1]=Math.max(z1[1],4);}
 const t1=z1[0]+z1[1],t2=z2[0]+z2[1];X.son={z1,z2};X.tur++;
 if(t1>t2){S.para+=b;X.kese+=b;X.not=`${t1} – ${t2}. Kazandın: +${b}.`;X.supe=Math.min(100,X.supe+(hile?4:2));}
 else if(t1<t2){S.para-=b;X.kese-=b;X.not=`${t1} – ${t2}. Kaybettin: −${b}.`;X.supe=Math.max(0,X.supe-6);}
 else X.not=`${t1} – ${t2}. Berabere, bahis yerinde.`;
 if(X.tur>=7){X.faz='son';X.zafer=X.kese>0?1:0;X.not+=` ${X.K.ad} kalktı: "Yeter bu gecelik." Toplam: ${X.kese>=0?'+':''}${X.kese} akçe.`;if(X.kese>0){kz('hitabet',5);puan(5);}heat(1);return;}
 barbutHal(X);}
function barbutSon(X,k){if(k==='kac'){if(R()<0.45+bec('izsurme')/1500){X.faz='son';X.zafer=0;heat(5);X.not='Masayı devirip kapıdan fırladın; kazancın masada kaldı ama derin sağlam.';X.kese=Math.min(0,X.kese);return;}
  const c=Math.max(0,X.kese)+40;S.para=Math.max(0,S.para-c);S.can=Math.max(5,(S.can??100)-12);heat(6);X.faz='son';X.zafer=0;X.not=`Kapıda yakaladılar. Kazancın ve 40 akçe daha alındı, bir de dayak (can −12).`;return;}
 X.faz='dovus';}
function barbutHTML(X){const zar=a=>a?a.map(n=>ZAR[n-1]).join(''):'⚅⚅';
 if(X.faz==='oyun')return `<div class="sy-ust"><b>🎲 Barbut · ${esc2(X.K.ad)}</b><span class="gi-bakis">${X.tur}/7</span></div>
  <div class="gi-masa"><div class="gi-kumar"><span class="gi-kik ${X.hal}">${X.K.ik}</span><small>${esc2(X.K.ad)}</small><b class="gi-zar ${X.son?'at':''}">${zar(X.son&&X.son.z2)}</b></div>
   <div class="gi-vs">VS</div><div class="gi-kumar"><span class="gi-kik">🫵</span><small>Sen</small><b class="gi-zar ${X.son?'at':''}">${zar(X.son&&X.son.z1)}</b></div></div>
  <div class="sy-supe"><span>Şüphe</span><i><b style="width:${X.supe}%"></b></i></div>
  <div class="sy-ipucu">💭 ${esc2(X.ip)}</div>
  <div class="sy-olay"><button class="chip" data-gi="bb" data-k="bahis">🎯 Bahis ${Math.round(X.bahis*(X.kat||1))} akçe ▾</button> · Kese <b class="${X.kese<0?'k':''}">${X.kese>=0?'+':''}${X.kese}</b> · ${esc2(X.not||'Zarını at ya da dalgınken hile yap.')}</div>
  <div class="sy-btn3"><button data-gi="bb" data-k="durust">🎲<b>Dürüst at</b><small>yarı yarıya</small></button><button data-gi="bb" data-k="hile">🤞<b>Hileli zar</b><small>dalgınken</small></button><button data-gi="bb" data-k="kalk">🚪<b>Kalk</b><small>kârı al</small></button></div>`;
 if(X.faz==='yakalandi')return `<div class="sy-ust kirmizi"><b>🚨 Hileci!</b><span></span></div><div class="sy-olay k">${esc2(X.not)}</div>
  <div class="sy-btn2"><button data-gi="bs" data-k="kac">🏃 Kapıya koş</button><button data-gi="bs" data-k="dovus">🥊 Dövüş</button></div>`;
 return sonHTML(X,'barbut');}

/* ================= 🕵 İZ SÜRME VE ŞANTAJ ================= */
const HEDEFS=[{ad:'Kadı efendi',sir:'gece yarısı rüşvet keseleri alıyor',p:[260,420]},{ad:'Zengin tüccar',sir:'kaçak mal sakladığı bir mahzeni var',p:[200,340]},{ad:'Subaşı',sir:'çetelerle ortak iş yapıyor',p:[220,380]},{ad:'Lordun kâhyası',sir:'hazineden para çalıyor',p:[300,520]}];
const DURAK=[{ad:'Çarşı',img:'kart/mekan/pazar2.jpg'},{ad:'Hamam',img:'kart/mekan/hamam.jpg'},{ad:'Meyhane',img:'kart/mekan/meyhane2.jpg'},{ad:'Cami avlusu',img:'kart/mekan/cami.jpg'},{ad:'Liman',img:'kart/mekan/liman.jpg'},{ad:'Arka sokak',img:'kart/mekan/casus.jpg'}];
const IT={rahat:['Acele ediyor, hiç arkasına bakmıyor.','Biriyle hararetle konuşuyor.','Bir dükkâna girdi, kapıyı kapattı.'],tetik:['Durdu; vitrin camından arkasını süzüyor.','Bir köşede ayakkabısını bağlar gibi yaptı.','Adımlarını yavaşlattı, kulak kabartıyor.']};
function santajYeni(){const H=sec(HEDEFS);const yol=DURAK.slice().sort(()=>R()-0.5).slice(0,6);return {is:'santaj',faz:'iz',H,yol,d:0,ipucu:0,supe:0,kilik:1,hal:'rahat',ip:sec(IT.rahat),not:''};}
function izHal(X){X.hal=R()<0.45+X.supe/200?'tetik':'rahat';X.ip=sec(IT[X.hal]);}
function izHamle(X,k){
 if(k==='kilik'&&X.kilik){X.kilik=0;X.supe=Math.round(X.supe/2);X.not='Bir hamal yeleği giydin, sırtına çuval aldın. Seni tanımaz artık.';izHal(X);return;}
 if(k==='yakin'){if(X.hal==='rahat'){X.ipucu++;X.supe+=6;X.not=`${X.yol[X.d].ad}: yakınından geçtin, bir şey duydun. İpucu ${X.ipucu}/3.`;kz('izsurme',3);}else{X.supe+=48;X.not='Tam döndüğü anda dibindeydin! Seni gördü, şüphelendi.';}}
 else if(k==='uzak'){X.supe=Math.max(0,X.supe-10);if(R()<0.25+bec('izsurme')/2000){X.ipucu++;X.not=`Uzaktan da olsa kiminle buluştuğunu gördün. İpucu ${X.ipucu}/3.`;}else X.not='Uzakta kaldın; bir şey göremedin ama o da seni görmedi.';}
 if(X.supe>=100){X.faz='son';X.zafer=0;heat(8);S.can=Math.max(5,(S.can??100)-6);X.not=`${X.H.ad} seni fark etti, adamlarına işaret verdi. Kalabalıkta sıyrıldın ama iş yandı (aranma arttı).`;return;}
 if(X.ipucu>=3){X.faz='sir';X.not=`Sırrı buldun: ${X.H.ad} ${X.H.sir}.`;return;}
 X.d++;if(X.d>=X.yol.length){X.faz='son';X.zafer=0;X.not=`${X.H.ad} evine girdi, gün bitti. Elinde yeterli kanıt yok.`;return;}
 izHal(X);}
function sirHamle(X,k){const P=Math.round((X.H.p[0]+R()*(X.H.p[1]-X.H.p[0]))*(0.7+bOf()*0.3));X.faz='son';X.zafer=1;
 if(k==='sat'){S.para+=Math.round(P*0.6);heat(2);puan(10);kz('izsurme',8);X.not=`Bilgiyi rakiplerine sattın: +${Math.round(P*0.6)} akçe. Temiz iş.`;}
 else{if(R()<0.75){S.para+=P;heat(6);puan(14);kz('hitabet',8);X.not=`Gece kapısına bir pusula bıraktın. Ertesi sabah kese geldi: +${P} akçe. ${X.H.ad} artık sana borçlu… ve senden nefret ediyor.`;}
  else{X.zafer=0;heat(16);S.can=Math.max(5,(S.can??100)-15);X.not=`${X.H.ad} pazarlığa gelmedi; adamlarını gönderdi. Sokakta pusuya düştün (can −15, aranma +16).`;}}}
function santajHTML(X){
 if(X.faz==='iz'){const D=X.yol[X.d];return `<div class="sy-ust"><b>🕵 ${esc2(X.H.ad)}</b><button class="sy-x" data-gi="kapat">↩</button></div>
  <div class="gi-durak" style="background-image:url(${D.img})"><span class="gi-dad">📍 ${D.ad}</span><span class="gi-hal ${X.hal}">${X.hal==='rahat'?'🚶 Rahat':'👀 Tetikte'}</span>
   <div class="gi-yol">${X.yol.map((y,i)=>`<i class="${i<X.d?'on':i===X.d?'su':''}"></i>`).join('')}</div><div class="gi-ipc">${'🔎'.repeat(X.ipucu)}${'·'.repeat(3-X.ipucu)}</div></div>
  <div class="sy-supe"><span>Fark edilme</span><i><b style="width:${Math.min(100,X.supe)}%"></b></i></div>
  <div class="sy-ipucu">💭 ${esc2(X.ip)}</div><div class="sy-olay">${esc2(X.not||'Sırrını öğrenmek için yakınına girmelisin; ama tetikteyken değil.')}</div>
  <div class="sy-btn3"><button data-gi="iz" data-k="yakin">👂<b>Yakın takip</b><small>rahatken</small></button><button data-gi="iz" data-k="uzak">🔭<b>Uzaktan izle</b><small>güvenli, az bilgi</small></button><button data-gi="iz" data-k="kilik" ${X.kilik?'':'disabled'}>🧥<b>Kılık değiştir</b><small>bir kez</small></button></div>`;}
 if(X.faz==='sir')return `<div class="sy-ust"><b>🕵 Sır elinde</b><span></span></div><div class="gi-durak" style="background-image:url(kart/mekan/casus.jpg)"><span class="gi-dad">🔎🔎🔎</span></div>
  <div class="sy-olay k">${esc2(X.not)}</div>
  <div class="sy-btn2"><button data-gi="sir" data-k="sat">💰 Bilgiyi sat<small>güvenli, orta</small></button><button data-gi="sir" data-k="santaj">✉ Şantaj et<small>çok para, risk</small></button></div>`;
 return sonHTML(X,'santaj');}

/* ---- ortak ---- */
function sonHTML(X,is){return `<div class="sy-ust"><b>${X.zafer?'✅ İş tamam':'⛓ Kötü bitti'}</b><span></span></div>
 <div class="sy-sonuc ${X.zafer?'iyi':'kotu'}"><div class="sy-buyukik">${X.zafer?{sahte:'📜',barbut:'🎲',santaj:'✉'}[is]:'⛓'}</div><p>${esc2(X.not)}</p><small>Aranma ${YR().heat}/100 · Akçe ${fmt(S.para)}</small></div>
 <div class="sy-btn2"><button data-gi="${is}">↻ Bir daha</button><button data-gi="hub">🕶 Gizli işler</button></div>`;}
function ekran(){const X=UI.gi188;if(!X||X.is==='hub')return hubHTML();if(X.is==='sahte')return sahteHTML(X);if(X.is==='barbut')return barbutHTML(X);if(X.is==='santaj')return santajHTML(X);return hubHTML();}
function ac(X){UI.gi188=X||{is:'hub'};let o=document.getElementById('gi188');if(!o){o=document.createElement('div');o.id='gi188';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('gi188');if(!o)return;const X=UI.gi188||{is:'hub'};const bg={sahte:'kart/mekan/kutuphane.jpg',barbut:'kart/cep/barbut_masa.jpg',santaj:'kart/mekan/casus.jpg'}[X.is]||'kart/arka/sokak.jpg';
 o.style.backgroundImage=`url(${X.faz==='yakalandi'?'kart/mekan/yakala.jpg':bg})`;o.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapat(){UI.gi188=null;const o=document.getElementById('gi188');if(o)o.remove();try{render();}catch(e){}}
window.__gi188={ac,kapat,sahteYeni,sahteHamle,barbutYeni,barbutHamle,santajYeni,izHamle,sirHamle,OZ};
const EN={sahte:10,barbut:8,santaj:14};
function tikla(b){const a=b.dataset.gi,X=UI.gi188;
 if(a==='kapat')return kapat();
 if(a==='hub')return ac({is:'hub'});
 if(a==='kilit'){try{toast('🔒 Bu iş için rütben: '+RAD[+b.dataset.r]+'. Sokak puanı topla.');}catch(e){}return;}
 if(a==='sahte'||a==='barbut'||a==='santaj'){if(!enerjiAl(EN[a])){try{toast('Çok yorgunsun; önce dinlen.');}catch(e){}return;}return ac(a==='sahte'?sahteYeni():a==='barbut'?barbutYeni():santajYeni());}
 if(!X)return;
 if(a==='sh')sahteHamle(X,b.dataset.k,b);
 else if(a==='bb')barbutHamle(X,b.dataset.k);
 else if(a==='bs'){barbutSon(X,b.dataset.k);if(X.faz==='dovus'){UI.gi188=null;const o=document.getElementById('gi188');if(o)o.remove();duelloBaslat({tip:'sokak',ad:X.K.ad,hasar:12,sure:3,ek:0,odul:0,sg:1});const d=S.duello;if(d){d.ad=X.K.ad;d.cep185=1;d.set179='yumruk';}heat(6);try{render();}catch(e){}return;}}
 else if(a==='iz')izHamle(X,b.dataset.k);
 else if(a==='sir')sirHamle(X,b.dataset.k);
 ciz();}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-gi]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('gi188',e);}},true);
/* hub içinden 185/186 işleri açılınca menü kapansın */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#gi188 [data-sy],#gi188 [data-sz]');if(!b)return;setTimeout(()=>{const o=document.getElementById('gi188');if(o&&(document.getElementById('sy185')||document.getElementById('sz186'))){UI.gi188=null;o.remove();}},0);},true);

/* ---- arka sokak paneli: yasak bilgi sekmesi kalkar, bilgiler rütbeden gelir ---- */
try{bilgiEsitle();}catch(e){}
try{const _g=gfn('gunIsle');}catch(e){}
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
try{const f=gfn('gunIsle');if(typeof f==='function'){window.__giTmp=function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')bilgiEsitle();}catch(e){}return r;};(0,eval)('gunIsle=window.__giTmp');}}catch(e){}
try{const f=gfn('render');if(typeof f==='function'){window.__giTmp2=function(){try{if(UI&&UI.arkaSek==='bilgi')UI.arkaSek='dovus';}catch(e){}return f.apply(this,arguments);};(0,eval)('render=window.__giTmp2');}}catch(e){}
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;try{bilgiEsitle();if(UI.arkaSek==='bilgi')UI.arkaSek='dovus';
 h=h.replace(/<button class="[^"]*" data-a="krl" data-t="y85" data-k="sek" data-v="bilgi">[^<]*<\/button>/,'');}catch(e){}return h;}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='gi188css';st.textContent=`
#gi188{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 center/cover no-repeat;color:#f3e6c6}
#gi188::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.88) 40%,rgba(10,6,4,.96))}
.gi-izgara{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:8px}
.gi-kart{position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:10px;border-radius:14px;border:1.5px solid #c99a3c;background-size:cover;background-position:center;color:#fff;text-align:left;box-shadow:0 4px 12px rgba(0,0,0,.6);min-height:0}
.gi-kart b{font-size:16px;text-shadow:0 2px 4px #000}.gi-kart small{font-size:12px;opacity:.9;text-shadow:0 1px 3px #000}
.gi-ik{position:absolute;top:8px;left:10px;font-size:28px;filter:drop-shadow(0 2px 4px #000)}
.gi-kart.kilit{filter:grayscale(.85) brightness(.7)}
.gi-bakis{font-size:15px;color:#ffd98a}
.gi-belge{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px;border-radius:12px;background:linear-gradient(180deg,#efe2bf,#d9c592);color:#3a2a14;box-shadow:inset 0 0 30px rgba(120,80,30,.4),0 6px 18px rgba(0,0,0,.6)}
.gi-belge small{font-size:12px;opacity:.75}.gi-belge.kopya{padding:10px}
.gi-muhur{position:relative;width:96px;height:96px;border-radius:50%;border:3px solid var(--m);display:flex;align-items:center;justify-content:center;color:var(--m)}
.gi-muhur.b{width:110px;height:110px}.gi-muhur.gi-tirtik{border-style:dashed;border-width:4px}.gi-muhur.gi-cift{box-shadow:0 0 0 4px #e8d8ae,0 0 0 6px var(--m)}
.gi-sek{position:absolute;font-size:74px;opacity:.55;line-height:1}.gi-sim{position:relative;font-size:38px}
.gi-imza{font-size:24px;font-style:italic;letter-spacing:2px}
.gi-secim{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;justify-content:center}
.gi-sat{display:flex;align-items:center;gap:6px}.gi-sat span{width:74px;font-size:13px;color:#ffd98a}
.gi-sat button{flex:1;min-height:38px;border-radius:9px;border:1.5px solid #8a6a32;background:#2a1a0e;color:#f3e6c6;font-size:15px}.gi-sat button.on{background:#c99a3c;color:#2a1608;border-color:#ffd98a;font-weight:700}
.gi-renk{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;border:1.5px solid #f3e6c6;vertical-align:-1px}.sy-btn2 button small{display:block;font-size:11px;opacity:.75}
.gi-masa{flex:1;min-height:0;display:flex;align-items:center;justify-content:space-around;padding:14px;border-radius:14px;background:radial-gradient(circle,rgba(30,70,30,.85),rgba(10,25,10,.9));border:2px solid #6a4a22}
.gi-kumar{display:flex;flex-direction:column;align-items:center;gap:4px}.gi-kik{font-size:58px;transition:filter .3s}.gi-kik.dikkat{filter:drop-shadow(0 0 10px #e8b33c)}.gi-kik.kuskulu{filter:drop-shadow(0 0 12px #e0503c)}
.gi-kumar small{font-size:13px}.gi-zar{font-size:44px;letter-spacing:4px;color:#fff;text-shadow:0 2px 6px #000}.gi-zar.at{animation:giZar .5s ease-out}
@keyframes giZar{0%{transform:rotate(-30deg) scale(.5);opacity:0}70%{transform:rotate(10deg) scale(1.15)}100%{transform:none;opacity:1}}
.gi-vs{font-size:20px;color:#ffd98a;font-weight:700}
.gi-durak{position:relative;flex:1;min-height:180px;border-radius:14px;background-size:cover;background-position:center;border:1.5px solid #c99a3c;box-shadow:inset 0 -60px 50px rgba(0,0,0,.6)}
.gi-dad{position:absolute;left:10px;top:10px;padding:4px 12px;border-radius:16px;background:rgba(0,0,0,.65);font-size:14px}
.gi-hal{position:absolute;right:10px;top:10px;padding:4px 12px;border-radius:16px;font-weight:700;font-size:14px;background:#2f6b33}.gi-hal.tetik{background:#8a2414;animation:syBak 1s infinite}
.gi-yol{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:6px}.gi-yol i{width:14px;height:14px;border-radius:50%;border:2px solid #c99a3c;background:rgba(0,0,0,.6)}.gi-yol i.on{background:#c99a3c}.gi-yol i.su{background:#ffd98a;box-shadow:0 0 8px #ffd98a}
.gi-ipc{position:absolute;bottom:10px;right:12px;font-size:18px;letter-spacing:2px}
@media (max-height:700px){.gi-muhur.b{width:86px;height:86px}.gi-sek{font-size:58px}.gi-kik{font-size:46px}}`;document.head.appendChild(st);}
})();
