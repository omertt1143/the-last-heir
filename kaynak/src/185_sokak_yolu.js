/* ================= ADIM 185: SOKAK YOLU — Namlılar listesi + Yankesicilik =================
   Arka sokaklar kendi başına bir yol: krallıkla uğraşmadan şehir şehir dövüşüp nam salarsın.
   · Namlılar: 20 kişilik sokak sıralaması. #1 Demir Dalan. Her şehrin mahalle şampiyonunu yenip listeye girersin,
     kendinden en çok 3 sıra yukarıdakine meydan okursun. İlk üçe çıkmak için sokak namı gerekir.
     Dövüşçüler şehir değiştirir, kendi aralarında dövüşür; 30 gün dövüşmezsen sıran düşer.
   · Yankesicilik: düello gibi okuma. Hedefin dikkatini oku, yaklaş, keseyi al; yakalanırsan kaç, yalan söyle ya da dövüş. */
(function(){
if(typeof window==='undefined'||window.__sy185)return;window.__sy185=1;
let _x=0x5a17c3;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const gun=()=>S.gun||0;
const SRP=n=>{try{window.__sr187&&window.__sr187.puan&&window.__sr187.puan(n);}catch(e){}};
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const kulOf=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__syTmp=fab(f);try{(0,eval)(ad+'=window.__syTmp');}catch(e){}}

/* ---------------- NAMLILAR ---------------- */
const STIL={gures:['Güreş','pehlivan'],bicak:['Bıçak','bicakci'],bicak2:['Bıçak','kabadayi'],yumruk:['Yumruk','yumruk'],yumruk2:['Yumruk','yumruk2']};
const F0=[
 ['dalan','Demir Dalan','gures','istanbul'],['yusuf','Kanlı Yusuf','bicak','halep'],['ivan','Ayı İvan','yumruk2','moskova'],
 ['marco','Marco il Toro','yumruk','venedik'],['murtaza','Kara Murtaza','bicak2','izmir'],['hans','Hans Demiryumruk','yumruk2','nurnberg'],
 ['tugay','Tuğay Bey','gures','bahcesaray'],['rustem','Rüstem-i Tebrizi','gures','tebriz'],['jean','Kasap Jean','bicak','marsilya'],
 ['zbig','Zbigniew Kurt','yumruk','krakow'],['selim','Topal Selim','bicak2','selanik'],['nikola','Nikola Taşkafa','yumruk2','belgrad'],
 ['hasan','Deli Hasan','yumruk','kahire'],['gaspar','Gaspar Ratto','bicak','napoli'],['omer','Çolak Ömer','gures','bursa'],
 ['fyodor','Fyodor Kemik','yumruk2','kazan'],['ali','Kıvırcık Ali','bicak2','edirne'],['piet','Çekiç Piet','yumruk','danzig'],
 ['mahmud','Kedi Mahmud','bicak','sam'],['bekir','Sırık Bekir','gures','konya']];
const FD={};F0.forEach(([id,ad,st,sh])=>FD[id]={id,ad,st,ev:sh});
const AD={osm:['Hüseyin','Veli','Rıza','Kerim','Davut'],saf:['Bahram','Kâmran','Ferhad'],kir:['Kurtka','Aydar','Bulat'],mos:['Grigori','Stepan','Yegor'],ven:['Nino','Bepi','Toni'],ita:['Paolo','Rocco','Enzo'],alm:['Klaus','Jörg','Matthis'],fra:['Pierre','Gilles','Rémy'],leh:['Janek','Bolek','Stach']};
const LAK=['Taş','Boğa','Kara','Yaralı','Çelik','Kırık Burun','Uzun','Sağır','Demir','Kör'];
function NL(){const n=S.nl185=S.nl185||{};
 if(!n.L){n.L=F0.map(f=>f[0]);n.F={};F0.forEach(([id,,,sh],i)=>n.F[id]={sh,g:Math.max(2,40-i*2+Math.floor(R()*5)),y:Math.floor(R()*6)+i%4});n.nam=0;n.haber=[];n.yerel={};n.son=gun();n.ay=gun();n.g=0;n.y=0;}
 return n;}
const sira=()=>{const i=NL().L.indexOf('BEN');return i<0||i>=20?0:i+1;};
const namGerek=r=>r<=1?80:r<=3?55:r<=6?30:0;
const rakipGuc=r=>21-r;   /* 1..20 */
function yerel(c){const n=NL();let l=n.yerel[c];if(!l||gun()-l.t>30&&l.yenik){const k=kulOf(c);l=n.yerel[c]={ad:sec(LAK)+' '+sec(AD[k]||AD.osm),st:sec(Object.keys(STIL)),t:gun(),yenik:0};}return l;}
function haber(m){const n=NL();n.haber.unshift({g:gun(),m});n.haber=n.haber.slice(0,6);}
function burada(){const n=NL(),c=S.sehir;return n.L.slice(0,20).map((id,i)=>({id,r:i+1})).filter(o=>o.id!=='BEN'&&n.F[o.id].sh===c);}
function meydanOK(r){const n=NL(),s=sira()||21;if(r>=s||r<s-3)return 'sira';if(n.nam<namGerek(r))return 'nam';return '';}
function enerjiOK(){let e=100;try{e=enerji();}catch(x){}return e>=15&&(S.can??100)>35;}
function dovusBaslat(o){/* o: {ad,st,r(0=yerel)} */
 const g=o.r?rakipGuc(o.r):2.5;
 duelloBaslat({tip:'sokak',ad:o.ad,hasar:Math.round(7+g*0.9),sure:Math.max(2.2,Math.round((3.4-g*0.055)*10)/10),ek:Math.floor(g/5),odul:o.r?60+g*30:50,sg:2+Math.floor(g/4)});
 const d=S.duello;if(!d)return;d.ad=o.ad;d.namli185=o.id||'yerel';d.r185=o.r||0;d.set179=STIL[o.st]?STIL[o.st][1]:'yumruk';d.arc=d.arc==null?0:d.arc;}
function sonuc185(z,d){const n=NL();n.son=gun();let m='';
 if(d.namli185==='yerel'){const l=yerel(S.sehir);
  if(z){l.yenik=1;n.nam+=5;SRP(10);n.g++;YR().saygi+=2;heat(3);try{kazan('dovus',12);}catch(e){}
   const once=sira();if(!once){n.L=n.L.filter(x=>x!=='BEN');n.L.splice(19,0,'BEN');haber(`${ekTR(shAd(S.sehir),'in')} mahalle şampiyonu ${l.ad} yere serildi. Yeni bir isim listeye girdi: #20 ${S.ad}.`);}
   m=`🥊 ${l.ad} yere serildi! Bahisçiler omzunda taşıdı: +${fmt(d.odul)} akçe, sokak namı +5.`+(once?'':`\n🏆 Artık Namlılar listesindesin: #20. Şimdi bir üsttekilere meydan okuyabilirsin.`);}
  else{n.y++;m=`🥊 ${l.ad} seni yere serdi. Can −15. Mahalle güldü; biraz toparlanıp yeniden dene.`;}
  return m;}
 const F=n.F[d.namli185],id=d.namli185,i=n.L.indexOf(id),ad=FD[id].ad;
 if(z){F.y++;n.g++;SRP(15+Math.round((21-(i+1))*1.5));const ns=3+Math.round((21-(i+1))/3);n.nam+=ns;YR().saygi+=3;heat(4);try{kazan('dovus',16);}catch(e){}
  n.L=n.L.filter(x=>x!=='BEN');n.L.splice(i,0,'BEN');const yeni=sira();
  haber(`${ekTR(shAd(S.sehir),'de')} ${S.ad}, ${ekTR(ad,'yi')} yere serdi. Artık #${yeni}.`);
  m=`🏆 ${ad} toza düştü! Bahisçiler çıldırdı: +${fmt(d.odul)} akçe, sokak namı +${ns}.\nArtık Namlılar listesinde #${yeni}'sın.`;
  if(yeni===1){n.unvan=1;m+=`\n👑 Sokakların Sultanı sensin. Her şehrin arka sokağında adın fısıltıyla anılıyor.`;try{S.hikayeKart={baslik:'Sokakların Sultanı',satir:['Demir yumruklar, kanlı bıçaklar, hepsi önünde eğildi.','Bundan sonra seni yenen, senin yerini alacak.'],odul:'Namlılar listesinin bir numarası sensin.',dugme:'Devam et'};}catch(e){}}}
 else{F.g++;n.y++;n.nam=Math.max(0,n.nam-2);
  const s=n.L.indexOf('BEN');if(s>=0&&s<n.L.length-1){n.L.splice(s,1);n.L.splice(s+1,0,'BEN');}
  m=`🥊 ${ad} seni yere serdi. Can −15, sokak namı −2.`+(sira()?` Bir sıra düştün: #${sira()}.`:'');}
 return m;}
/* günlük: NPC maçları, gezinme, unutulma */
function gunNL(){const n=NL();
 if(gun()%7===0){const i=1+Math.floor(R()*18),a=n.L[i],b=n.L[i+1];if(a&&b&&a!=='BEN'&&b!=='BEN'&&R()<0.4){n.L[i]=b;n.L[i+1]=a;n.F[b].g++;n.F[a].y++;haber(`${ekTR(shAd(n.F[a].sh),'de')} ${FD[b].ad}, ${ekTR(FD[a].ad,'yi')} devirdi; artık #${i+1}.`);}
  else if(a&&b&&a!=='BEN'&&b!=='BEN'){n.F[a].g++;n.F[b].y++;}}
 if(gun()%30===0){const ks=Object.keys(CITIES);n.L.slice(5,20).forEach(id=>{if(id!=='BEN'&&R()<0.3){const c=sec(ks);n.F[id].sh=c;haber(`${FD[id].ad} ${ekTR(shAd(c),'ye')} geçti.`);}});}
 const s=sira();if(s&&gun()-n.son>30&&s<20){n.L.splice(s-1,1);n.L.splice(s,0,'BEN');n.son=gun()-20;haber(`Sokak unutkandır: ${S.ad} uzun süredir dövüşmedi, #${s+1}'e düştü.`);}}

/* ---------------- YANKESİCİLİK ---------------- */
/* dikkat durumları ve sonraki duruma işaret eden ipuçları */
const DUR={dalgin:{ik:'🙈',ad:'Dalgın'},doner:{ik:'↻',ad:'Başını çeviriyor'},bakar:{ik:'👁',ad:'Etrafa bakıyor'}};
const IPUCU={dalgin:{dalgin:['Pazarlığa dalmış, sesi yükseliyor.','Esniyor, gözü tezgâhta.'],doner:['Pazarlık bitiyor, kesesine dokundu.','Omzunun üstünden bir ses duydu.']},
 doner:{bakar:['Kaşlarını çattı, kalabalığa dönüyor.'],dalgin:['Bir tanıdık görüp el sallıyor.']},
 bakar:{bakar:['Gözü hâlâ kalabalıkta, elini kemerine koydu.'],dalgin:['Bakışını tezgâhtaki kumaşa çevirdi.','Satıcı ona bir şey gösteriyor.']}};
const HEDEF=[
 {k:'tuccar',ad:'Şişman tüccar',kese:[60,140],dik:2,yakala:'Bağırır, muhafız çağırır.'},
 {k:'sarhos',ad:'Sarhoş asker',kese:[15,45],dik:1,yakala:'Kılıcına davranır.'},
 {k:'haci',ad:'Hacı amca',kese:[30,80],dik:1,yakala:'Söylenir, yalvarana acır.'},
 {k:'katip',ad:'Kadı kâtibi',kese:[40,90],dik:3,yakala:'Adını sorar, kadıya yazar.'},
 {k:'yabanci',ad:'Venedikli tüccar',kese:[80,180],dik:2,yakala:'Dilini bilmeden bağırır.',taki:.35},
 {k:'hanim',ad:'Feraceli hanım',kese:[50,120],dik:2,yakala:'Çığlık atar, herkes döner.',taki:.3},
 {k:'sarayli',ad:'Saraylı hanım',kese:[120,240],dik:3,yakala:'Hizmetkârları peşine düşer.',taki:.55},
 {k:'efendi',ad:'Divan efendisi',kese:[100,200],dik:3,yakala:'Kâğıtlarını düşürür, subaşıyı çağırır.'},
 {k:'ekmekci',ad:'Fırıncı kadın',kese:[15,40],dik:1,yakala:'Sepetiyle kafana vurur.'},
 {k:'kocakari',ad:'Yaşlı kadın',kese:[5,20],dik:1,yakala:'Ağlar; kalabalık sana döner.'},
 {k:'cingene',ad:'Çingene çalgıcı',kese:[20,60],dik:3,yakala:'Seni senden iyi tanır, güler geçer.'},
 {k:'koylu',ad:'Köylü kadın',kese:[15,45],dik:1,yakala:'Bağırır, kocası koşar gelir.'},
 {k:'hamal',ad:'Sarhoş hamal',kese:[10,35],dik:1,yakala:'Testiyi kafana indirir.'},
 {k:'bezirgan',ad:'Kürklü bezirgân',kese:[90,190],dik:2,yakala:'Uşaklarını çağırır.',taki:.3},
 {k:'dervis',ad:'Yaşlı derviş',kese:[10,40],dik:1,yakala:'Beddua eder, kalabalık utanır.'},
 {k:'floransali',ad:'Floransalı tüccar',kese:[90,200],dik:2,yakala:'Kılıcını çeker.',taki:.35},
 {k:'muderris',ad:'Medrese hocası',kese:[30,70],dik:2,yakala:'Seni tanır, mahalleye söyler.'},
 {k:'yasmakli',ad:'Yaşmaklı hanım',kese:[60,130],dik:2,yakala:'Çığlık atar, kardeşleri koşar.',taki:.3}];
function sonraki(dur,dik){/* dikkat seviyesine göre bir sonraki durum */const r=R();
 if(dur==='dalgin')return r<0.42+dik*0.1?'doner':'dalgin';
 if(dur==='doner')return r<0.72?'bakar':'dalgin';
 return r<0.25+dik*0.12?'bakar':'dalgin';}
function cepYeni(){const c=S.sehir,b=(CITY_EK[c]&&CITY_EK[c].b)||1,n=NL();n.cg=n.cg||{};const tt=n.cg[c]&&n.cg[c].g===gun()?n.cg[c].n:0;
 const BATI={yabanci:1,floransali:1,koylu:1,ekmekci:1,sarhos:1,hamal:1,cingene:1,kocakari:1};const dogu=['osm','saf','kir'].indexOf(kulOf(c))>=0;const hs=HEDEF.filter(h=>dogu||BATI[h.k]).sort(()=>R()-0.5).slice(0,5).map(h=>{const k=Object.assign({},h);k.para=Math.round((h.kese[0]+R()*(h.kese[1]-h.kese[0]))*(0.7+b*0.3));const gv=(window.__sh192?window.__sh192.guv(c):55);k.dik=Math.max(1,Math.min(3,h.dik+(tt>=3?1:0)+(gv>=75?1:0)-(gv<30?1:0)));k.seed='cep'+c+h.k+gun();return k;});
 return {faz:'sec',hs,tetik:tt};}
function cepDurumYeni(C){const h=C.h;C.dur=R()<0.5?'dalgin':'doner';C.nx=sonraki(C.dur,h.dik);C.ip=sec(IPUCU[C.dur][C.nx]||['…']);}
function cepIlerle(C){C.dur=C.nx;C.nx=sonraki(C.dur,C.h.dik);C.ip=sec(IPUCU[C.dur][C.nx]||['…']);}
const izB=()=>Math.min(25,(S.beceri.izsurme||0)/40);
function cepHamle(C,k){const h=C.h;
 if(C.faz==='yaklas'){
  if(k==='adim'){const art={dalgin:6,doner:28,bakar:50}[C.dur]-izB()/4;C.supe=Math.min(100,C.supe+Math.max(2,Math.round(art*(0.8+h.dik*0.15))));C.adim++;
   C.not=C.dur==='dalgin'?'Fark etmeden bir adım yaklaştın.':C.dur==='doner'?'Tam döndüğü anda kıpırdadın; bir şey sezdi.':'Gözünün önünde yürüdün! Seni süzüyor.';}
  else if(k==='karis'){C.supe=Math.max(0,C.supe-16);C.not='Bir sepetçinin arkasına geçip kalabalığa karıştın.';}
  if(C.supe>=100){C.faz='kac';C.not=`"Hırsız var!" ${h.ad} seni gördü. ${h.yakala}`;C.kac=kacYeni();return;}
  if(C.adim>=3){C.faz='cek';C.not='Dibindesin. Kese kemerinde sallanıyor.';}
  cepIlerle(C);return;}
 if(C.faz==='cek'){C.hamle=k;const ok={kes:{dalgin:90,doner:48,bakar:8},suz:{dalgin:74,doner:62,bakar:28},carp:{dalgin:58,doner:52,bakar:42}}[k][C.dur]+izB()-h.dik*4-C.supe/8;
  const pay=k==='suz'?0.6:1;
  if(R()*100<ok){const p=Math.round(h.para*pay);C.kaz=p;S.para+=p;SRP(k==='carp'?3:5);if(h.taki&&k!=='suz'&&R()<h.taki){try{const y=S.yeralti;y.kacak=y.kacak||{};y.kacak.mucevher=(y.kacak.mucevher||0)+1;C.taki=1;}catch(e){}}heat(k==='carp'?6:3);try{kazan('izsurme',k==='carp'?6:9);}catch(e){}YR().saygi+=1;
   if(k==='carp'&&R()<0.45){C.faz='kac';C.not=`Keseyi aldın (+${p} akçe) ama ${h.ad} çarpmayı fark etti! Peşinde.`;C.kac=kacYeni();return;}
   C.faz='son';C.zafer=1;C.not=(C.taki?'Kesenin içinde bir de yüzük var! 💎 Çalıntı mücevher deponda (atölyede işle). ':'')+(k==='kes'?`İpi tek hamlede kestin; kese avucunda. +${p} akçe.`:k==='suz'?`Parmakların cebin içinden geçti; birkaç sikke süzdün. +${p} akçe.`:`Omuz omuza çarptın, özür dileyip uzaklaştın. +${p} akçe.`);return;}
  C.faz='kac';C.not=`Elin keseye değdi ama ${h.ad} bileğini yakaladı! ${h.yakala}`;C.kac=kacYeni();return;}
 if(C.faz==='kac'){
  if(k==='yalan'){const ok=35+(S.beceri.hitabet||0)/25-h.dik*6+(h.k==='haci'?25:0);
   if(R()*100<ok){C.faz='son';C.zafer=C.kaz?1:0;C.not='"Yanlış adam efendim, ben de hırsızı kovalıyordum!" İnandı, kalabalık dağıldı.';try{kazan('hitabet',5);}catch(e){}return;}
   return yakalandi(C,'Yalanın tutmadı. Muhafızlar kollarına girdi.');}
  if(k==='dovus'){C.faz='dovus';return;}
  /* kaçış: üç sokaktan biri */
  const s=C.kac.s[+k];if(!s)return;
  if(s.t==='guvenli'){C.kac.tur++;if(C.kac.tur>=2){C.faz='son';C.zafer=C.kaz?1:0;C.not='Kedilerin kaçıştığı karanlık geçitten sıvıştın. Peşindekiler seni kaybetti.'+(C.kaz?` Kese sende: +${C.kaz}.`:'');try{kazan('izsurme',5);}catch(e){}heat(2);return;}
   C.not='Bir köşe daha döndün; ayak sesleri hâlâ arkanda.';C.kac.s=kacSokak();return;}
  if(s.t==='cikmaz')return yakalandi(C,'Çıkmaz sokak! Sandıklara takıldın, yakaladılar.');
  return yakalandi(C,'Düdük sesine doğru koştun; muhafızın kucağına düştün.');}}
function kacSokak(){const t=['guvenli','cikmaz','muhafiz'].sort(()=>R()-0.5);const az=(S.beceri.izsurme||0)<150;const gizle=az?Math.floor(R()*3):-1;
 const IP={guvenli:['🐈 kediler kaçışıyor, karanlık','🧺 çamaşırlar, kimse yok','🚪 açık bir kapı aralığı'],cikmaz:['📦 sandık yığını, duvar','🧱 dar ve dik','🪵 odun istifi'],muhafiz:['📯 düdük sesi','🔦 fener ışığı','🛡 demir sesi']};
 return t.map((x,i)=>({t:x,ip:i===gizle?'❔ göremiyorsun':sec(IP[x])}));}
function kacYeni(){return {tur:0,s:kacSokak()};}
function yakalandi(C,m){const c=Math.round(40+C.h.para*0.8);S.para=Math.max(0,S.para-c);if(C.kaz){C.kaz=0;}S.can=Math.max(5,(S.can??100)-12);heat(12);C.faz='son';C.zafer=0;C.not=`${m} Keseyi geri aldılar, ${c} akçe ceza, dayak (can −12), aranma +12.`;}

/* ---------------- EKRANLAR ---------------- */
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fig=(st,cls)=>`<div class="sy-fig ${cls||''}" style="background-image:url(kart/duel/${STIL[st]?STIL[st][1]:'yumruk'}.webp)"></div>`;
function ekranNamli(){const n=NL(),s=sira(),c=S.sehir;
 const top=FD[n.L[0]]||null;
 const sat=(id,r)=>{if(id==='BEN')return `<div class="sy-sat ben"><b>#${r}</b><span>⭐ ${esc2(S.ad)} <small>sen</small></span><i></i></div>`;
  const F=FD[id],f=n.F[id],ok=meydanOK(r),here=f.sh===c;
  let bt;if(here&&!ok)bt=`<button class="sy-mo" data-sy="meydan" data-id="${id}" ${enerjiOK()?'':'disabled'}>⚔</button>`;
  else bt=`<i class="sy-not">${ok==='nam'?'🔒 nam '+namGerek(r):here?'':'📍 '+esc2(shAd(f.sh))}</i>`;
  return `<div class="sy-sat${here?' here':''}"><b>#${r}</b><span>${esc2(F.ad)} <small>${STIL[F.st][0]} · ${f.g}G ${f.y}Y</small></span>${bt}</div>`;};
 const ss=s||21,ids=new Set([1,2,3]);for(let r=Math.max(4,ss-3);r<=Math.min(20,ss+1);r++)ids.add(r);burada().forEach(o=>ids.add(o.r));if(ids.size<8)for(let r=4;ids.size<8&&r<=20;r++)ids.add(r);
 const liste=[...ids].sort((a,b)=>a-b).map(r=>sat(n.L[r-1],r)).join('');
 const L=yerel(c),bh=burada();
 const yerelBt=s?'':`<button class="sy-yerel" data-sy="yerel" ${enerjiOK()&&!L.yenik?'':'disabled'}>${fig(L.st,'mini')}<span><b>🥊 ${esc2(L.ad)}</b><small>${L.yenik?'Bu ay yenildi':'Mahalle şampiyonu · yen, listeye #20 gir'}</small></span></button>`;
 const h=n.haber[0];
 return `<div class="sy-ust"><b>🏆 Sokağın Namlıları</b><button class="sy-x" data-sy="kapat">✕</button></div>
 <div class="sy-sampiyon">${n.L[0]==='BEN'?`<div class="sy-fig taç">👑</div>`:fig(FD[n.L[0]].st,'buyuk')}<div><small>#1 · Sokakların Sultanı</small><b>${n.L[0]==='BEN'?esc2(S.ad):esc2(FD[n.L[0]].ad)}</b><small>${n.L[0]==='BEN'?'sensin':'📍 '+esc2(shAd(n.F[n.L[0]].sh))+' · '+n.F[n.L[0]].g+' galibiyet'}</small></div></div>
 <div class="sy-ben"><span>Sen: <b>${s?'#'+s:'listede yoksun'}</b></span><span class="sy-nam"><i style="width:${Math.min(100,n.nam)}%"></i></span><span>nam <b>${n.nam}</b></span></div>
 ${yerelBt}<div class="sy-liste">${liste}</div>
 <div class="sy-alt">${bh.length?`📍 Burada: ${bh.map(o=>'#'+o.r+' '+esc2(FD[o.id].ad)).join(', ')}`:h?`📰 ${esc2(h.m)}`:'Kendinden en çok 3 sıra yukarıdakine meydan okuyabilirsin. Dövüşçüler şehir şehir dolaşır.'}</div>`;}
/* ---- çarşı sahnesi: kalabalıkta kişiler, seçilen kişiye adım adım yakınlaşma ---- */
const CG=window.__cepGorsel=window.__cepGorsel||{bg:1,fig:1,el:1,kacis:1};   /* yeni görseller gelince: {bg:1,fig:1,el:1,kacis:1} */
const POZ5=[[13,88,1],[32,73,.78],[51,93,1.12],[70,75,.8],[88,89,1.02]];
const ZOOM=[1,1.45,2.05,2.7,3.2];
function carsiBg(){const k=kulOf(S.sehir),dogu=['osm','saf','kir'].indexOf(k)>=0;if(CG.bg)return `kart/cep/carsi_${dogu?'dogu':'bati'}.jpg`;return dogu?'kart/mekan/pazar2.jpg':'kart/mekan/pazar.jpg';}
function figHTML(x,dur){if(CG.fig){const n={dalgin:0,doner:1,bakar:2}[dur||'dalgin'];return `<i class="cs-fig" style="background-image:url(kart/cep/${x.k}.webp);background-position:${n*50}% 0"></i>`;}
 return `<i class="cs-mad">${portreHTML(x)}</i><i class="cs-govde"></i>`;}
function carsi(C){const sel=C.faz==='sec'?C.sel:C.hs.indexOf(C.h);const z=C.faz==='sec'?1:C.faz==='cek'?ZOOM[4]:ZOOM[Math.min(3,1+(C.adim||0))];
 const P=sel>=0&&sel!=null?[POZ5[sel][0],POZ5[sel][1]-14*POZ5[sel][2]]:[50,55];
 return `<div class="cs-sahne f-${C.faz}"><div class="cs-ic" style="transform-origin:${P[0]}% ${P[1]}%;transform:scale(${z})"><img class="cs-bg" src="${carsiBg()}" alt="">
  ${C.hs.map((x,i)=>{const Q=POZ5[i];const on=i===sel;const dur=on&&C.faz!=='sec'?C.dur:'dalgin';
   return `<button class="cs-kisi${on?' sec':''}${C.faz!=='sec'&&!on?' sis':''} d-${dur}" data-sy="kisi" data-i="${i}" style="left:${Q[0]}%;top:${Q[1]}%;width:${(CG.fig?17:12)*Q[2]}%;z-index:${Math.round(Q[1])}" ${C.faz==='sec'?'':'disabled'}>${figHTML(x,dur)}</button>`;}).join('')}
  </div>${C.faz!=='sec'?`<div class="cs-dikkat d-${C.dur}">${(DUR[C.dur]||DUR.dalgin).ik} ${(DUR[C.dur]||DUR.dalgin).ad}</div><div class="cs-adim">${[0,1,2].map(i=>`<i class="${i<(C.adim||0)?'on':''}">👣</i>`).join('')}<i class="${C.faz==='cek'?'on':''}">👛</i></div>`:''}
  <div class="cs-supe"><b style="width:${C.supe||0}%"></b></div></div>`;}
function ekranCep(){const C=UI.cp185;const h=C.h;
 if(C.faz==='sec'){const x=C.sel!=null?C.hs[C.sel]:null;
  return `<div class="sy-ust"><b>👛 ${esc2(shAd(S.sehir))} çarşısı</b><button class="sy-x" data-sy="kapat">✕</button></div>${carsi(C)}
  ${x?`<div class="cs-kart"><span><b>${x.ad}</b><small>Kese ${'💰'.repeat(x.para>110?3:x.para>55?2:1)} · Dikkat ${'👁'.repeat(x.dik)}</small><small class="y">Yakalarsa: ${x.yakala}</small></span><button class="cs-bu" data-sy="hedef" data-i="${C.sel}">🎯 Bu kese</button></div>`
   :`<p class="sy-not2">Kalabalığa bak; kesesi şişkin birini seç.${C.tetik>=3?' <b>Bugün çarşı tetikte, herkes daha dikkatli.</b>':''}</p><p class="sy-not2 k">Yaklaşırken dikkatini oku: dalgınken adım at, bakarken kalabalığa karış. İpucu bir sonraki hâlini söyler.</p>`}`;}
 if(C.faz==='yaklas')return `<div class="sy-ust"><b>👛 ${esc2(h.ad)}</b><button class="sy-x" data-sy="vazgec">↩</button></div>${carsi(C)}
  <div class="sy-ipucu">💭 ${esc2(C.ip)}</div>${C.not?`<div class="sy-olay">${esc2(C.not)}</div>`:''}
  <div class="sy-btn2"><button data-sy="h" data-k="adim">👣 Yaklaş</button><button data-sy="h" data-k="karis">🧍 Kalabalığa karış</button></div>`;
 if(C.faz==='cek')return `<div class="sy-ust"><b>👛 ${esc2(h.ad)}</b><span></span></div>${carsi(C)}
  <div class="sy-ipucu">💭 ${esc2(C.ip)}</div><div class="sy-olay">${esc2(C.not||'')}</div>
  <div class="sy-btn3"><button data-sy="h" data-k="kes">✂<b>İpi kes</b><small>Dalgınken kesin</small></button><button data-sy="h" data-k="suz">🤏<b>Süzdür</b><small>Az ama güvenli</small></button><button data-sy="h" data-k="carp">💥<b>Çarp, al</b><small>Her an, ama sezer</small></button></div>`;
 if(C.faz==='kac')return `<div class="sy-ust kirmizi"><b>🚨 Yakalanmak üzeresin!</b><span></span></div>
  <div class="sy-olay k">${esc2(C.not||'')}</div><p class="sy-not2">${C.kac.tur?'Bir sokak daha:':'Üç sokak ağzı var. Kulak ver, göz at:'}</p>
  <div class="sy-sokaklar">${C.kac.s.map((s,i)=>`<button data-sy="h" data-k="${i}"><b>${['⬅ Sol','⬆ Düz','➡ Sağ'][i]}</b><small>${esc2(s.ip)}</small></button>`).join('')}</div>
  ${C.kac.tur?'':`<div class="sy-btn2"><button data-sy="h" data-k="yalan">💬 Yalan söyle</button><button data-sy="h" data-k="dovus">🥊 Dövüş</button></div>`}`;
 if(C.faz==='son')return `<div class="sy-ust"><b>${C.zafer?'👛 Temiz iş':'⛓ Kötü bitti'}</b><span></span></div>
  <div class="sy-sonuc ${C.zafer?'iyi':'kotu'}">${C.zafer&&CG.el&&C.hamle?`<img class="cs-el" src="kart/cep/el_${C.hamle}.jpg" alt="">`:`<div class="sy-buyukik">${C.zafer?'💰':'⛓'}</div>`}<p>${esc2(C.not)}</p><small>Aranma ${YR().heat}/100 · Akçe ${fmt(S.para)}</small></div>
  <div class="sy-btn2"><button data-sy="cepBas">👛 Başka kese</button><button data-sy="kapat">🚪 Arka sokağa dön</button></div>`;
 return '';}
const ROLP={tuccar:['kervan_tuccari','kervan'],sarhos:['sarhos','sarhos'],haci:['dervis_osm',null],katip:['seyyah_alim',null],yabanci:['sahte_kuyumcu','kuyumcu'],hanim:['dertli_kadin','kadin']};
function portreHTML(h){const k=kulOf(S.sehir),on={kir:'kir',mos:'mos',saf:'saf',osm:''}[k],p=on===undefined?'bati':on,r=ROLP[h.k]||ROLP.tuccar;
 let f=p&&r[1]?p+'_'+r[1]:r[0];if(h.k==='haci'&&p)f='koy_bilgesi';
 return `<img src="por/rol_${f}.jpg" alt="">`;}
function ac(mod){UI.sy185=mod;let o=document.getElementById('sy185');if(!o){o=document.createElement('div');o.id='sy185';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sy185');if(!o)return;const m=UI.sy185;if(m==='namli')o.style.backgroundImage=`url(kart/cep/${NL().L[0]==='BEN'?'namli_tac':'cukur'}.jpg)`;else o.style.backgroundImage='';if(m==='cep'&&UI.cp185&&UI.cp185.faz==='son'&&UI.cp185.zafer&&!UI.cp185.pv){UI.cp185.pv=1;SRP(5);}o.className='sy-'+m+(UI.cp185&&m==='cep'?' f-'+UI.cp185.faz+(UI.cp185.faz==='son'&&!UI.cp185.zafer?' kotu':''):'');o.innerHTML=`<div class="sy-ic">${m==='namli'?ekranNamli():ekranCep()}</div>`;}
function kapat(){UI.sy185=null;UI.cp185=null;const o=document.getElementById('sy185');if(o)o.remove();try{render();}catch(e){}}
window.__sy185={ac,NL,sira,yerel,gunNL,meydanOK,dovusBaslat,cepYeni,cepHamle,cepDurumYeni,FD,kapat};

function tikla(b){const a=b.dataset.sy;
 if(a==='kapat'||a==='vazgec')return kapat();
 if(a==='namli')return ac('namli');
 if(a==='cep'||a==='cepBas'){let e=100;try{e=enerji();}catch(x){}if(e<10&&a==='cep'){toast('Çok yorgunsun; önce dinlen.');return;}try{S.enerji=Math.max(0,e-10);}catch(x){}UI.cp185=cepYeni();const n=NL();n.cg=n.cg||{};const c=S.sehir;if(!n.cg[c]||n.cg[c].g!==gun())n.cg[c]={g:gun(),n:0};n.cg[c].n++;return ac('cep');}
 if(a==='kisi'){UI.cp185.sel=+b.dataset.i;return ciz();}
 if(a==='hedef'){const C=UI.cp185;C.h=C.hs[+b.dataset.i];C.faz='yaklas';C.adim=0;C.supe=0;C.not='';cepDurumYeni(C);return ciz();}
 if(a==='h'){const C=UI.cp185;cepHamle(C,b.dataset.k);
  if(C.faz==='dovus'){const h=C.h;UI.sy185=null;const o=document.getElementById('sy185');if(o)o.remove();
   duelloBaslat({tip:'sokak',ad:h.ad,hasar:h.k==='sarhos'?16:10,sure:3,ek:0,odul:0,sg:1});const d=S.duello;if(d){d.ad=h.ad;d.cep185=1;d.set179=h.k==='sarhos'?'yumruk2':'yumruk';}UI.cp185=null;heat(6);try{render();}catch(e){}return;}
  return ciz();}
 if(a==='meydan'){const id=b.dataset.id,r=NL().L.indexOf(id)+1;if(meydanOK(r)||!enerjiOK())return;kapat();dovusBaslat({id,ad:FD[id].ad,st:FD[id].st,r});try{render();}catch(e){}return;}
 if(a==='yerel'){const L=yerel(S.sehir);if(L.yenik||!enerjiOK())return;kapat();dovusBaslat({id:'yerel',ad:L.ad,st:L.st,r:0});try{render();}catch(e){}return;}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener){document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sy]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sy185',e);}},true);
/* eski "cep kes" düğmesi yeni mekaniğe açılsın */
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('button[data-k="cep"][data-t="y85"]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();tikla({dataset:{sy:'cep'}});},true);}

/* düello sonucu */
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);
 try{if(d&&d.namli185){d.sonMetin=sonuc185(z,d);}
  else if(d&&d.cep185){d.sonMetin=z?`🥊 ${d.ad} yere serildi. Yol açıldı, karanlığa sıvıştın. Aranma arttı.`:`⛓ ${d.ad} seni yere serdi; muhafızlar geldi. 60 akçe ceza, can −15.`;if(!z){S.para=Math.max(0,S.para-60);heat(8);}}}catch(e){if(window.console)console.error('sy185 son',e);}
 return r;});
/* para, saygı ve can, sokak dövüşünün kendi sonucunda (ADIM 85) işlenir; burada yalnız sıra ve nam */
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.nl185)gunNL();}catch(e){}return r;});

/* ---------------- ARKA SOKAK GİRİŞİ ---------------- */
function bant(){const n=NL(),s=sira(),bh=burada(),L=yerel(S.sehir);
 const alt=bh.length?`📍 Burada: #${bh[0].r} ${esc2(FD[bh[0].id].ad)}`:!s?`🥊 Mahalle şampiyonu: ${esc2(L.ad)}`:n.haber[0]?esc2(n.haber[0].m):'';
 return `<div class="sy-bant"><button class="sy-kart nm" data-sy="namli"><span class="sy-kik">🏆</span><b>Namlılar</b><small>${s?'Sıran #'+s:'Listede yoksun'} · nam ${n.nam}</small></button>
 <button class="sy-kart gi" data-gi="hub"><span class="sy-kik">🕶</span><b>Gizli işler</b><small>Kese, kilit, zar, sahte evrak…</small></button></div>${alt?`<div class="sy-bantalt">${alt}</div>`:''}`;}
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;if(UI.arkaSek&&UI.arkaSek!=='dovus')return h;try{let i=h.indexOf('<div class="tx">');if(i<0)i=h.indexOf('<div class="seg wrap">');if(i>=0)return h.slice(0,i)+bant()+h.slice(i);return h+bant();}catch(e){return h;}}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sy185css';st.textContent=`
.sy-bant{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 4px}
.sy-kart{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:10px 10px 9px 46px;border-radius:12px;border:1.5px solid #c99a3c;color:#f6e7c4;text-align:left;min-height:58px;background:linear-gradient(135deg,rgba(80,20,14,.92),rgba(30,14,8,.95));box-shadow:0 3px 10px rgba(0,0,0,.5)}
.sy-kart.cp{background:linear-gradient(135deg,rgba(28,46,38,.92),rgba(12,20,14,.95))}.sy-kart.gi{background:linear-gradient(135deg,rgba(30,34,70,.92),rgba(10,10,24,.95))}.sy-kart.ev{background:linear-gradient(135deg,rgba(30,34,70,.92),rgba(10,10,24,.95))}.sy-kart.kc{background:linear-gradient(135deg,rgba(80,58,18,.92),rgba(30,20,6,.95))}
.sy-kart b{font-size:15px}.sy-kart small{font-size:11.5px;opacity:.85}.sy-kik{position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:26px}
.sy-bantalt{font-size:12px;color:#e9cf96;margin:0 2px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sy185{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 url(kart/arka/sokak.jpg) center/cover;color:#f3e6c6}
#sy185.sy-cep{background-image:url(kart/cep/carsi_dogu.jpg)}#sy185.sy-cep.f-kac{background-image:url(kart/cep/kacis.jpg)}#sy185.sy-cep.kotu{background-image:url(kart/mekan/yakala.jpg)}
#sy185::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.55),rgba(10,6,4,.86) 45%,rgba(10,6,4,.95))}
.sy-ic{position:relative;width:100%;max-width:440px;height:100%;display:flex;flex-direction:column;gap:7px;padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;overflow:hidden}
.sy-ust{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#ffd98a;min-height:34px}.sy-ust.kirmizi{color:#ff8a70}
.sy-x{background:rgba(0,0,0,.4);border:1px solid #c99a3c;color:#f3e6c6;border-radius:50%;width:34px;height:34px;font-size:16px}
.sy-fig{width:72px;aspect-ratio:360/470;background-size:700% 100%;background-position:0 0;background-repeat:no-repeat;flex:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
.sy-fig.buyuk{width:96px}.sy-fig.mini{width:38px}.sy-fig.taç{display:flex;align-items:center;justify-content:center;font-size:54px;background:none}
.sy-sampiyon{display:flex;align-items:center;gap:12px;padding:6px 12px;border-radius:14px;border:1.5px solid #e0b354;background:radial-gradient(circle at 20% 50%,rgba(170,110,30,.35),rgba(20,10,5,.8))}
.sy-sampiyon div{display:flex;flex-direction:column}.sy-sampiyon b{font-size:21px;color:#ffe2a0}.sy-sampiyon small{font-size:12px;opacity:.85}
.sy-ben{display:flex;align-items:center;gap:8px;font-size:13px}.sy-nam{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden}.sy-nam i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#ffd98a)}
.sy-yerel{display:flex;align-items:center;gap:10px;padding:4px 10px;border-radius:12px;border:1.5px dashed #c99a3c;background:rgba(60,25,10,.7);color:#f3e6c6;text-align:left}
.sy-yerel span{display:flex;flex-direction:column}.sy-yerel small{font-size:11.5px;opacity:.85}
.sy-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:3px;overflow:hidden}
.sy-sat{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.38);font-size:14px;min-height:34px}
.sy-sat>b{width:30px;color:#e0b354}.sy-sat span{flex:1;display:flex;flex-direction:column;line-height:1.15}.sy-sat small{font-size:11px;opacity:.7}
.sy-sat.ben{background:rgba(201,154,60,.28);border:1px solid #e0b354}.sy-sat.here{border:1px solid #6fbf73}
.sy-mo{background:#7a1c12;border:1.5px solid #ff9b6b;color:#fff;border-radius:9px;padding:4px 12px;font-size:16px}.sy-mo:disabled{opacity:.4}
.sy-not{font-style:normal;font-size:11.5px;opacity:.75}
.sy-alt{font-size:12px;color:#e9cf96;min-height:30px}
.sy-not2{font-size:13.5px;margin:0}.sy-not2.k{font-size:12px;opacity:.8}
.sy-hedefler{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.sy-hedef{flex:1;min-height:0;display:flex;align-items:center;gap:12px;padding:6px 10px 6px 6px;text-align:left;border-radius:12px;border:1.5px solid #c99a3c;background:rgba(0,0,0,.45);color:#f3e6c6}
.sy-hedef .sy-por{width:auto;height:100%;max-height:150px;flex:none}.sy-hedef span{display:flex;flex-direction:column;gap:3px}.sy-hedef b{font-size:17px;color:#ffd98a}.sy-hedef small{font-size:13px;opacity:.9}.sy-hedef small.y{font-size:12px;opacity:.7;font-style:italic}
.sy-por{width:100%;aspect-ratio:120/140;border-radius:8px;overflow:hidden;background:#000}.sy-por img{width:100%;height:100%;object-fit:cover;display:block}
.sy-sahne{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px}
.sy-por.b{width:62%;max-width:250px;border:3px solid #6fbf73;transition:border-color .3s,filter .3s;box-shadow:0 6px 18px rgba(0,0,0,.6)}
.sy-por.b.doner{border-color:#e8b33c}.sy-por.b.bakar{border-color:#e0503c;animation:syBak 1.2s ease-in-out infinite}
@keyframes syBak{50%{transform:scale(1.03)}}
.sy-dikkat{font-size:17px;font-weight:700;padding:3px 14px;border-radius:20px;background:#2f6b33}.sy-dikkat.doner{background:#8a6514}.sy-dikkat.bakar{background:#8a2414}
.sy-mesafe{display:flex;gap:8px;align-items:center}.sy-mesafe i{width:22px;height:22px;border-radius:50%;border:2px solid #c99a3c;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px}.sy-mesafe i.on{background:#c99a3c}.sy-mesafe i.kese{border-style:dashed}
.sy-supe{display:flex;align-items:center;gap:8px;font-size:12.5px}.sy-supe i{flex:1;height:10px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden}.sy-supe b{display:block;height:100%;background:linear-gradient(90deg,#e8b33c,#e0503c);transition:width .35s}
.sy-ipucu{font-size:14.5px;font-style:italic;color:#ffe9b8;padding:7px 10px;border-radius:10px;background:rgba(0,0,0,.45);border-left:3px solid #c99a3c}
.sy-olay{font-size:13px;opacity:.9;min-height:18px}.sy-olay.k{color:#ffb39e;font-size:14.5px}
.sy-btn2,.sy-btn3,.sy-sokaklar{display:grid;gap:8px;margin-top:auto}.sy-btn2{grid-template-columns:1fr 1fr}.sy-btn3,.sy-sokaklar{grid-template-columns:repeat(3,1fr)}
.sy-sokaklar{margin-top:0}
.sy-btn2 button,.sy-btn3 button,.sy-sokaklar button{min-height:58px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px}
.sy-btn3 button{font-size:22px}.sy-btn3 b,.sy-sokaklar b{font-size:14px}.sy-btn3 small,.sy-sokaklar small{font-size:11px;opacity:.8;text-align:center}
.sy-sonuc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;padding:14px;border-radius:14px;background:rgba(0,0,0,.5);border:1.5px solid #c99a3c}
.sy-sonuc.kotu{border-color:#c0503c}.sy-buyukik{font-size:58px;animation:syPop .5s ease-out}.sy-sonuc p{font-size:15px;margin:0}.sy-sonuc small{opacity:.75}
@keyframes syPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:none;opacity:1}}
.cs-sahne{position:relative;flex:1;min-height:200px;max-height:52vh;border-radius:14px;overflow:hidden;border:1.5px solid #c99a3c;background:#000}
.cs-ic{position:absolute;inset:0;transition:transform .7s cubic-bezier(.3,.7,.3,1)}
.cs-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cs-kisi{position:absolute;transform:translate(-50%,-100%);background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;transition:opacity .5s,filter .5s;animation:csGez 3.2s ease-in-out infinite alternate}
.cs-kisi:nth-child(odd){animation-duration:4.1s;animation-delay:-1.3s}
@keyframes csGez{to{margin-left:10px}}
.cs-kisi.sis{opacity:.35;filter:blur(1px) grayscale(.6)}.cs-kisi:disabled{opacity:1}.cs-kisi.sis:disabled{opacity:.35}
.cs-mad{width:52px;max-width:100%;height:auto;aspect-ratio:1;border-radius:50%;overflow:hidden;border:2.5px solid #e0b354;box-shadow:0 3px 8px rgba(0,0,0,.7);display:block}
.cs-mad img{width:100%;height:100%;object-fit:cover;display:block}
.cs-govde{display:block;width:30px;height:30px;margin-top:-6px;border-radius:12px 12px 4px 4px;background:linear-gradient(180deg,#5a3a20,#2a1a0c);box-shadow:0 3px 6px rgba(0,0,0,.6)}
.cs-kisi.sec .cs-mad{border-color:#fff;box-shadow:0 0 0 3px #e0b354,0 0 18px #ffd98a}
.cs-kisi.d-doner .cs-mad{border-color:#e8b33c}.cs-kisi.d-bakar .cs-mad{border-color:#e0503c;animation:syBak 1s infinite}
.cs-fig{display:block;width:100%;aspect-ratio:360/470;background-size:300% 100%;background-repeat:no-repeat;filter:drop-shadow(0 4px 6px rgba(0,0,0,.7))}
.cs-kisi.sec .cs-fig{filter:drop-shadow(0 0 8px #ffd98a)}
.cs-dikkat{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:15px;font-weight:700;padding:4px 14px;border-radius:20px;background:#2f6b33;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.6)}
.cs-dikkat.d-doner{background:#8a6514}.cs-dikkat.d-bakar{background:#8a2414}
.cs-adim{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:6px}.cs-adim i{font-style:normal;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.6);border:1.5px solid #8a7a5a;display:flex;align-items:center;justify-content:center;font-size:14px;opacity:.5}.cs-adim i.on{opacity:1;border-color:#ffd98a;background:rgba(120,80,20,.8)}
.cs-supe{position:absolute;left:0;right:0;bottom:0;height:6px;background:rgba(0,0,0,.5)}.cs-supe b{display:block;height:100%;background:linear-gradient(90deg,#e8b33c,#e0503c);transition:width .35s}
.cs-kart{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1.5px solid #c99a3c;background:rgba(0,0,0,.55)}.cs-kart span{flex:1;display:flex;flex-direction:column;gap:2px}.cs-kart b{font-size:16px;color:#ffd98a}.cs-kart small{font-size:12.5px}.cs-kart small.y{opacity:.7;font-style:italic}
.cs-bu{border-radius:12px;border:1.5px solid #ff9b6b;background:#7a1c12;color:#fff;padding:10px 14px;font-size:15px;font-weight:700}
.cs-el{width:100%;max-height:40vh;object-fit:cover;border-radius:12px;animation:syPop .5s ease-out}
@media (max-height:700px){.sy-fig.buyuk{width:72px}.sy-sat{min-height:30px;padding:3px 8px;font-size:13px}.sy-por.b{width:38%}.sy-btn2 button,.sy-btn3 button,.sy-sokaklar button{min-height:50px}}`;document.head.appendChild(st);}
})();
