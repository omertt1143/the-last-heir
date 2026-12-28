/* ===== ADIM 156: zorunlu harita, düello aldatmacası, bahis dengesi, devlet adı/sancak, devlet yıkımı ===== */
(function(){
const uiG=()=>(typeof UI!=='undefined'?UI:(window.UI=window.UI||{}));
/* zorluk ayarları (156) */
Object.assign(ZORLUK.kolay,{ds:0.9,dh:0.9,fk:0,bah:[1.5,1.8,2.2],kb:3,gel:1.1,hz0:50});
Object.assign(ZORLUK.normal,{ds:0.75,dh:1.1,fk:0.15,bah:[1.3,1.5,1.8],kb:2,gel:1,hz0:40});
Object.assign(ZORLUK.zor,{ds:0.66,dh:1.25,fk:0.25,bah:[1.2,1.35,1.6],kb:1.7,gel:0.85,hz0:32});
Object.assign(ZORLUK.efsane,{ds:0.58,dh:1.4,fk:0.35,bah:[1.15,1.25,1.45],kb:1.5,gel:0.7,hz0:25});
const _gl156=mulkGelir;mulkGelir=function(c){return Math.round(_gl156.apply(this,arguments)*(Z().gel||1));};
const _fz156=fethet;fethet=function(c){const r=_fz156.apply(this,arguments);try{const M=S.mulk&&S.mulk[c];if(M)M.huzur=Math.max(0,Math.min(100,M.huzur+((Z().hz0||40)-40)));}catch(e){}return r;};
const bahUyg=()=>{const b=Z().bah;if(b)for(let i=0;i<3;i++)BAHIS_ORAN[i]=b[i];};
/* ---- 1) harita zorunlu: harita kartı kapanınca dünya haritası kendiliğinden açılır ---- */
const _r156=render;render=function(){
 try{bahUyg();const Z=S&&S.zincir;
  if(S&&S.ekran==='oyun'&&!S.hikayeKart){
   if(Z&&Z.t&&Z.t.harita!=null&&!S.hrt156&&S.mod==='sehir'&&!S.aktif&&!S.duello){S.hrt156=1;S.mod='dunya';S.panel=null;S.son=null;try{kaydet();}catch(e){}try{toast('🗺 Yolculuk başlıyor: haritayı aç, bir şehir seç.');}catch(e){}}
   else if(S.kuyruk156&&S.kuyruk156.length&&!S.aktif&&!S.duello){S.hikayeKart=S.kuyruk156.shift();}}
 }catch(e){if(window.console)console.error('z156',e);}
 return _r156.apply(this,arguments);};
/* ---- 2) düello: aldatmaca + kısa süre ---- */
let FK156=null;const OGR=['ogretici','ogrreis'];
const _db156=duelloBaslat;duelloBaslat=function(o){const r=_db156.apply(this,arguments);
 try{const d=S.duello;if(d&&!OGR.includes(d.tip)&&!d.z156){d.z156=1;d.sure=Math.max(1.3,Math.round(d.sure*(Z().ds||0.75)*10)/10);if(typeof d.hasar==='number')d.hasar=Math.round(d.hasar*(Z().dh||1.1));duelloSaat();}}catch(e){}
 return r;};
const _dt156=duelloTur;duelloTur=function(){clearTimeout(FK156);const r=_dt156.apply(this,arguments);
 try{const d=S.duello;if(!d||d.bitti||d.faz!=='sec'||OGR.includes(d.tip))return r;d.fake156=0;
  const H=HAMLE2[d.hamle];if(!H||H.k!=='sal'||d.karsi)return r;
  const fk=Z().fk||0,p=Math.min(fk+0.2,fk+d.tur*0.012);
  if(fk>0&&Math.random()<p){const L=['sol','sag','ust'].filter(x=>x!==d.hamle),to=L[Math.floor(Math.random()*L.length)],t=d.tur;
   FK156=setTimeout(()=>{const x=S&&S.duello;if(!x||x.bitti||x.tur!==t||x.faz!=='sec')return;x.hamle=to;x.fake156=1;render();},Math.round(d.sure*1000*0.42));}}catch(e){}
 return r;};
/* ---- 3) bahis ---- */
/* (oranlar ana dosyada düşürüldü) */
/* ---- 4) devlet adı + sancak ---- */
const SR=['#b3261e','#1f5fa8','#2e7d32','#6a1b9a','#e0a800','#2b2b2b','#00838f','#e65100'],SA=['☾','★','🦅','🐺','⚔','🦁','🌹','🐉'];
const snc=()=>S.dvSancak||(S.dvSancak={r:0,a:0});
const sancakSVG=()=>{const s=snc();return `<svg viewBox="0 0 70 46" width="105" height="69" style="display:block;margin:4px auto"><rect x="2" y="2" width="66" height="42" rx="3" fill="${SR[s.r]}" stroke="#f2c75c" stroke-width="2"/><text x="35" y="32" text-anchor="middle" font-size="24" fill="#fff">${SA[s.a]}</text></svg>`;};
const temiz=t=>String(t||'').replace(/[<>&"]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='dvAd')uiG().dvAd=t.value;});
const mirasEtiket=()=>{const m=(S.devlet&&S.devlet.miras)||[];return m.length?`<p class="note">✦ ${m.map(k=>KUL_AD[k]).join(' ve ')} mirasçısı</p>`:'';};
const editor=()=>{const U=uiG(),kur=!S.devlet,val=U.dvAd!=null?U.dvAd:(S.devlet?S.devlet.ad:'');
 const oner=kur?`<div class="chips">${DEVLET_AD.slice(0,3).map((f,i)=>`<button class="chip" data-a="krl" data-t="n156" data-k="oner" data-i="${i}">💡 ${esc(f(S))}</button>`).join('')}</div>`:'';
 return `<div class="sec snc156"><h4>🏳 ${kur?'Devletini ilan et':'Devlet adı ve sancak'}</h4><div class="sn1">${sancakSVG()}<input type="text" id="dvAd" maxlength="24" placeholder="Devletin adı (örn. Karadeniz Hanlığı)" value="${esc(val)}" autocomplete="off"></div>${oner}<div class="chips sx">${SR.map((c,i)=>`<button class="chip ${snc().r===i?'on':''}" data-a="krl" data-t="n156" data-k="renk" data-i="${i}" style="min-width:34px"><span style="display:inline-block;width:16px;height:16px;border-radius:4px;background:${c}"></span></button>`).join('')}</div><div class="chips sx">${SA.map((c,i)=>`<button class="chip ${snc().a===i?'on':''}" data-a="krl" data-t="n156" data-k="amb" data-i="${i}" style="min-width:34px">${c}</button>`).join('')}</div><div class="chips"><button class="chip" data-a="krl" data-t="n156" data-k="${kur?'kur':'ad'}">${kur?'🏳 Bu adla devleti kur':'✔ Adı ve sancağı kaydet'}</button></div></div>`;};
const _dv156=devletHTML;devletHTML=function(){let h=_dv156.apply(this,arguments);
 try{if(!h)return h;const L=mulkler();
  if(!S.devlet&&L.length>=3){h=h.replace(/<div class="chips"><button class="chip" data-a="devletKur"[\s\S]*?<\/div>/,'')+editor();}
  else if(S.devlet){h+=mirasEtiket()+editor();}}catch(e){}
 return h;};
const _kt156=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='n156'){const k=b.dataset.k,i=+b.dataset.i,U=uiG();
  if(k==='renk')snc().r=i;else if(k==='amb')snc().a=i;
  else if(k==='oner'){U.dvAd=DEVLET_AD[i](S);}
  else if(k==='kur'||k==='ad'){const ad=temiz(U.dvAd!=null?U.dvAd:(S.devlet&&S.devlet.ad));
   if(ad.length<3){toast('Devlet adı en az 3 harf olmalı.');return true;}
   if(k==='kur'){if(S.devlet||mulkler().length<3)return true;S.devlet={ad,gun:S.gun};const m=`🏳 ${S.ad}, “${ad}” adıyla devletini ilan etti!`;akisEkle(m,'oyuncu');gunlukYaz(m);itibarEkle(Math.round(200/namBolen()));try{hikayeKontrol();}catch(e){}S.son={metin:m,chg:[]};}
   else if(S.devlet){S.devlet.ad=ad;S.son={metin:`🏳 Devletin adı “${ad}” olarak kaydedildi; sancak yenilendi.`,chg:[]};}
   U.dvAd=null;kaydet();}
  render();return true;}
 return _kt156.apply(this,arguments);};
/* ---- 5) devlet yıkımı: bir devletin bütün şehirleri senin olunca devlet biter ---- */
const YK=['osm','ven','alm','mos','kir','saf'];
function yik(k){S.yikik156=S.yikik156||{};if(S.yikik156[k]!=null)return;S.yikik156[k]=S.gun;
 const ad=KUL_AD[k],yag=k==='osm'?4000:2000;S.para+=yag;try{itibarEkle(k==='osm'?400:200);}catch(e){}
 try{const X=diplo(k);X.d='baris';X.dinlen=S.gun+36500;X.haraci=0;}catch(e){}
 S.devlet=S.devlet||null;
 const miras=k==='osm';
 if(miras&&!S.devlet)S.devlet={ad:'Osmanlı Devleti',gun:S.gun};
 if(S.devlet){S.devlet.miras=(S.devlet.miras||[]).concat([k]);}
 const m=`☪ ${ad} devleti yıkıldı! Son şehri de senin; artık ${ad} adında bir hükümdar kalmadı.`;try{akisEkle(m,'oyuncu');gunlukYaz(m);}catch(e){}
 const kart={baslik:`${miras?'☪':'🏴'} ${ad} devleti yıkıldı`,satir:[`Son ${ad} sancağı da indi. Divan dağıldı, defterler senin kâtiplerinin eline geçti.`,S.devlet?`Bu topraklar artık senin devletin: “${S.devlet.ad}”. ${ad} mirasçısı olarak anılacaksın.`:`Topraklar boşta; adını ve sancağını sen koy.`,`Hazineden ${yag} akçe ele geçirdin. Devletin adını ve sancağını Krallık › Özet bölümünden değiştirebilirsin.`],dugme:'Hükmet'};
 (S.kuyruk156=S.kuyruk156||[]).push(kart);}
function yikimKontrol(){S.yikik156=S.yikik156||{};YK.forEach(k=>{if(S.yikik156[k]!=null)return;const nk=Object.keys(CITIES).filter(c=>sahipOf(c)===k).length,aldi=Object.keys(S.mulk||{}).some(c=>S.mulk[c].eski===k);if(nk===0&&aldi)yik(k);});}
const _ft156=fethet;fethet=function(c){const r=_ft156.apply(this,arguments);try{yikimKontrol();}catch(e){if(window.console)console.error('yik156',e);}return r;};
if(document.head){const st=document.createElement('style');st.textContent='#app .win .snc156 .sn1{display:flex;align-items:center;gap:10px}#app .win .snc156 svg{flex:none;width:90px!important;height:59px!important;margin:2px auto!important}#app .win .snc156 input{width:100%;box-sizing:border-box;min-height:42px;margin:4px 0}#app .win .snc156 .chips.sx{display:grid!important;grid-template-columns:repeat(8,1fr)!important;gap:4px!important;margin:5px 0!important}#app .win .snc156 .chips.sx .chip{min-width:0!important;width:auto!important;min-height:40px!important;height:40px!important;padding:0!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;font-size:19px}#app .win .snc156 .chips.sx .chip.on{outline:2px solid #ffe08a}';document.head.appendChild(st);}
window.__z156={yikimKontrol,yik,sancakSVG,editor};
})();

/* ===== ADIM 156b: dünya motoru — sen hiçbir şey yapmasan da devletler yükselir, çöker, şehir el değiştirir ===== */
(function(){
const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];
const SUF={osm:'Bey',saf:'Han',kir:'Mirza',mos:'Knez',alm:'von ',fra:'de ',ven:'Contarini',leh:'Pan',ita:'di '};
const UNV={osm:'Sancakbeyi',saf:'Beylerbeyi',kir:'Bey',mos:'Voyvoda',leh:'Starosta',alm:'Hauptmann',fra:'Vali',ita:'Vali',ven:'Provveditore'};
const rn=Math.random;
const P=()=>{S.dn156=S.dn156||{};DK.forEach(k=>{if(!S.dn156[k])S.dn156[k]={m:(rn()-0.5)*0.6,era:'durgun',t:Math.round(365*(1+rn()*4)),tm:0};});return S.dn156;};
const sahipler=k=>Object.keys(CITIES).filter(c=>sahipOf(c)===k);
const guc=k=>{let g=0;sahipler(k).forEach(c=>{try{g+=CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){}});return g;};
const cg=c=>{try{return CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){return 40;}};
const dist=(a,b)=>Math.hypot(CITIES[a].x-CITIES[b].x,CITIES[a].y-CITIES[b].y);
const ERA_YAZI={yuk:{osm:'Osmanlı sarayında yeni bir enerji var; ordu ve hazine toparlanıyor.',ven:'Venedik tersaneleri gece gündüz çalışıyor; Signoria yeni bir seferin hazırlığında.',alm:'Alman prensleri bir araya geldi; imparatorluk ordusu güçleniyor.',mos:'Moskova’da bojarlar sustu, çar ordusunu büyütüyor.',kir:'Kırım hanı atlıları toplamaya başladı; akınlar sıklaşıyor.',saf:'Şah ordusunu yeniden düzenledi; Kızılbaş süvarileri sınıra çekiliyor.',ita:'İtalyan bankerleri ve paralı kondotiyerler yeni bir ittifak kurdu.',fra:'Fransız kralı soyluları toparladı; ordu İtalya ve Ren sınırına çekiliyor.',leh:'Lehistan’da Sejm kralın etrafında birleşti; kanatlı süvariler sınıra iniyor.'},
 cok:{osm:'Osmanlı’da taht kavgaları ve yeniçeri huzursuzluğu başladı; sınır beyleri kendi başına buyruk.',ven:'Venedik’te hazine boş, donanma çürüyor; konsey kavgalı.',alm:'Alman prenslikleri arasında din kavgaları; imparatorluk dağılıyor.',mos:'Moskova’da bojar isyanları; çarın otoritesi sarsıldı.',kir:'Kırım’da han sülalesi kavgada; mirzalar ayrı yürüyor.',saf:'Şah sarayında Kızılbaş boyları birbirine girdi; ülke zayıfladı.',ita:'İtalyan şehir devletleri birbirine düştü; paralı askerler maaş bekliyor.',fra:'Fransa’da din savaşları alevlendi; kral otoritesini yitiriyor.',leh:'Lehistan soyluları krala karşı birleşti; Sejm çalışamıyor.'}};
const SADI=k=>KUL_AD[k]||({ita:'İtalyan devletleri',fra:'Fransa',leh:'Lehistan'}[k])||k;
function yeniEra(k,Q,sayi){const o=sayi/Math.max(1,Object.keys(CITIES).length);
 // büyük devlet çöküşe, küçük devlet yükselişe daha yatkın
 const wy=0.25+(0.2-o)*0.8,wc=0.25+(o-0.15)*0.9;let x=rn()*(wy+wc+0.5);
 if(x<Math.max(0.05,wy)){Q.era='yuk';Q.tm=0.45+rn()*0.5;}else if(x<Math.max(0.05,wy)+Math.max(0.05,wc)){Q.era='cok';Q.tm=-(0.45+rn()*0.5);}else{Q.era='durgun';Q.tm=(rn()-0.5)*0.3;}
 Q.t=Math.round(365*(2+rn()*7));
 if(Q.era!=='durgun'&&sayi>0){try{akisEkle((Q.era==='yuk'?'📈 ':'📉 ')+ERA_YAZI[Q.era][k],'dunya');}catch(e){}}}
function aktar(A,B,c){S.sahip=S.sahip||{};S.sahip[c]=A;S.lordAd=S.lordAd||{};
 try{const suf=A==='alm'||A==='fra'||A==='ita'?SUF[A]+CITIES[c].ad:SUF[A]||'';S.lordAd[c]=(typeof erkekAd==='function'?erkekAd(A):'Ali')+' '+suf;S.unvanAd=S.unvanAd||{};S.unvanAd[c]=UNV[A]||'Vali';S.garAI=S.garAI||{};S.garAI[c]=-40;if(typeof lordUygula==='function')lordUygula();if(S.hizmet&&S.hizmet.lord===c){gunlukYaz('Hizmetindeki lordun şehri düştü; hizmetin sona erdi.');S.hizmet=null;}}catch(e){}
 try{if(S.mulk&&S.mulk[c])return;akisEkle(`⚔ ${SADI(A)}, ${ekle(CITIES[c].ad,'yi')} ${SADI(B)} elinden aldı!`,'savas');}catch(e){}
 S.dunyaLog156=(S.dunyaLog156||[]);S.dunyaLog156.unshift({gun:S.gun,c,A,B});S.dunyaLog156=S.dunyaLog156.slice(0,300);}
function saldiri(A,Pm){const SA=sahipler(A);if(!SA.length)return false;
 const adaylar=[];DK.forEach(B=>{if(B===A)return;const SB=sahipler(B);if(SB.length<3)return;
  SB.forEach(c=>{if(S.mulk&&S.mulk[c])return;let d=1e9;SA.forEach(a=>{d=Math.min(d,dist(a,c));});if(d<=45)adaylar.push({B,c,d,w:(1/(1+d/18))*(1+Math.min(1.5,((S.tf156&&S.tf156.kr[c])?S.tf156.kr[c].borc/(CITY_EK[c].b*4000):0)))*(1.3-0.5*Pm[B].m)*(typeof DUSMANLAR!=='undefined'&&DUSMANLAR.some(x=>(x[0]===A&&x[1]===B)||(x[0]===B&&x[1]===A))?2:1)*((S.sv193&&((S.sv193[A+'|'+B]||0)>(S.gun||0)||(S.sv193[B+'|'+A]||0)>(S.gun||0)))?3:1)*(CITY_EK[c].b>=3?(Pm[A].m>0.6?0.6:0.15):1)/Math.sqrt(CITY_EK[c].b)});});});
 if(!adaylar.length)return false;
 let t=adaylar.reduce((a,x)=>a+x.w,0)*rn(),h=adaylar[adaylar.length-1];for(const x of adaylar){t-=x.w;if(t<=0){h=x;break;}}
 const gA=guc(A)*(1+0.5*Pm[A].m),gB=guc(h.B)*(1+0.5*Pm[h.B].m)*0.55+cg(h.c);const r=gA/Math.max(20,gB);
 const p=(1/(1+Math.exp(-1.7*Math.log(r))))*Math.max(0.15,1.4-2.8*(SA.length/47));
 if(rn()<p){aktar(A,h.B,h.c);Pm[A].m=Math.min(1,Pm[A].m+0.12);Pm[h.B].m=Math.max(-1,Pm[h.B].m-0.15);
  if(Pm[A].m>0.75&&rn()<0.3)Pm[A].zincir=1;return true;}
 Pm[A].m=Math.max(-1,Pm[A].m-0.08);return false;}
function dunyaAy(){const Pm=P();const n=Object.keys(CITIES).length;
 DK.forEach(k=>{const Q=Pm[k],s=sahipler(k).length;Q.t-=30;if(s/47>0.3&&Q.era!=='cok'&&rn()<0.3){Q.era='cok';Q.tm=-(0.5+rn()*0.4);Q.t=Math.round(365*(2+rn()*4));try{akisEkle('📉 '+ERA_YAZI.cok[k],'dunya');}catch(e){}}else if(s/47<0.1&&Q.era!=='yuk'&&rn()<0.3){Q.era='yuk';Q.tm=0.5+rn()*0.4;Q.t=Math.round(365*(2+rn()*4));try{akisEkle('📈 '+ERA_YAZI.yuk[k],'dunya');}catch(e){}}if(Q.t<=0)yeniEra(k,Q,s);Q.m=Math.max(-1,Math.min(1,Q.m+(Q.tm-Q.m)*0.12+(rn()-0.5)*0.12));});
 const sira=DK.slice().sort(()=>rn()-0.5);const dz=(typeof Z==='function'&&Z().dusman)||1;
 sira.forEach(k=>{const Q=Pm[k];if(!sahipler(k).length)return;const pay=sahipler(k).length/47,p=((0.02+0.06*Math.max(0,Q.m))*Math.min(1.3,dz)+(Q.zincir?0.5:0))*Math.max(0.08,1.6-4.2*pay);Q.zincir=0;if(rn()<p)saldiri(k,Pm);});}
const _gi156=gunIsle;gunIsle=function(){const r=_gi156.apply(this,arguments);try{if(S&&S.gun%30===7){if(window.__th99&&window.__th99.acik())window.__th99.dunyaAy();else dunyaAy();}}catch(e){if(window.console)console.error('dunya156',e);}return r;};
/* yıkım: bir devletin elinde hiç şehir kalmayınca (oyuncu son şehri alınca) */
window.__dn156={dunyaAy,P,guc,sahipler,DK,aktar};
})();

/* ===== ADIM 156c: başlangıç dengesi — Osmanlı 20 şehirden 12'ye iner, komşular güçlenir ===== */
(function(){
const DEVIR={alm:['budin','belgrad'],saf:['bagdat','erzurum'],kir:['kefe','azak'],ven:['selanik']};
const SUF={saf:'Han',kir:'Mirza',alm:'von ',ven:'Contarini'};
function dengele(){if(!S||S.denge156)return;S.denge156=1;/* 1550 döneminde harita gerçek: devir yok (oyun_99_tarih.js) */if(window.__th99&&window.__th99.acik())return;S.sahip=S.sahip||{};S.lordAd=S.lordAd||{};
 Object.keys(DEVIR).forEach(k=>DEVIR[k].forEach(c=>{if(!CITIES[c]||CITY_EK[c].kul!=='osm')return;if(c===S.dogum||c===S.sehir)return;if(S.sahip[c]&&S.sahip[c]!=='osm')return;
  S.sahip[c]=k;try{S.lordAd[c]=erkekAd(k)+' '+(k==='alm'?SUF[k]+CITIES[c].ad:SUF[k]);}catch(e){}}));}
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.gun===0&&!S.denge156)dengele();}catch(e){if(window.console)console.error('denge156',e);}return _r.apply(this,arguments);};
window.__dg156={dengele,DEVIR};
})();

/* ===== ADIM 156d: tefecilik (açık kredi → bağımlılık → haciz), savunmasız şehir çekimi, Nizam paneli ===== */
(function(){
const TF=()=>{S.tf156=S.tf156||{kr:{},soh:0,sonHacz:-999,haczN:0,kac:{},log:[]};S.tf156.serm=S.tf156.serm||0;S.tf156.mek=S.tf156.mek||[];return S.tf156;};
const CAPK={kolay:3000,normal:4000,zor:5500,efsane:7000},FAIZ={kolay:0.03,normal:0.025,zor:0.02,efsane:0.015};
const zk=()=>(S&&S.zorluk)||'normal';
const cap=c=>CITY_EK[c].b*(CAPK[zk()]||4000);
const bag=c=>{const k=TF().kr[c];return k?k.borc/cap(c):0;};
const fk=n=>(typeof fmt==='function'?fmt(n):String(n));
const rnd1=Math.random;
const komsuDevlet=c=>{let best=null,bd=1e9;['osm','ven','alm','mos','kir','saf'].forEach(k=>{if(k===sahipOf(c))return;Object.keys(CITIES).forEach(x=>{if(sahipOf(x)!==k||(S.mulk&&S.mulk[x]))return;const d=Math.hypot(CITIES[x].x-CITIES[c].x,CITIES[x].y-CITIES[c].y);if(d<bd){bd=d;best=k;}});});return bd<=45?best:null;};
const haber=m=>{try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);akisEkle(m,'oyuncu');}catch(e){}};
/* --- eylemler --- */
function kredi(c,n,mek){const T=TF(),il=S.lordIliski[c]||0;
 if(sahipOf(c)==='oyuncu')return 'Bu şehir zaten senin.';if(T.soh>=5)return 'Tefeci diye anılıyorsun; lordlar kapıyı kapadı. Şöhret düşene dek kredi verilmez.';
 if(il<10&&n>500&&!mek)return 'Lord seni tanımıyor: ilk kredi en çok 500 akçe olabilir.';if((T.serm||0)<n)return 'Bankadaki tefecilik sermayen yetmiyor (önce bankaya sermaye yatır).';{const kk=T.kr[c];if(kk&&S.gun-kk.son<10)return `Lord yeni kredi için ${10-(S.gun-kk.son)} gün beklemeli.`;}
 const k=T.kr[c]=T.kr[c]||{borc:0,ilk:S.gun,son:S.gun};if(k.borc+n>cap(c)*1.6)return 'Lord bu kadar borç taşıyamaz; bu şehrin sınırı '+fk(Math.round(cap(c)*1.6))+' akçe.';
 T.serm-=n;k.borc+=n;k.son=S.gun;S.lordIliski[c]=Math.min(100,il+(mek?6:4));try{kazan('ticaret',4);}catch(e){}
 return `${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${fk(n)} akçeyi aldı. Toplam borcu ${fk(k.borc)} (sınırı %${Math.round(bag(c)*100)} doldu). Faiz her ay işliyor.`;}
function tahsil(c){const T=TF(),k=T.kr[c];if(!k||k.borc<=0)return 'Alacak yok.';
 const oran=bag(c)>=1?0.15:0.35,al=k.borc<=300?k.borc:Math.round(k.borc*oran);T.serm=(T.serm||0)+al;k.borc-=al;k.son=S.gun;T.soh=Math.min(10,T.soh+0.5);S.lordIliski[c]=Math.max(-100,(S.lordIliski[c]||0)-8);if(k.borc<=0){delete T.kr[c];delete T.kac[c];return `${CITY_EK[c].lord} son ${fk(al)} akçeyi de ödedi; borç kapandı.`;}
 return `${CITY_EK[c].lord} zorla ${fk(al)} akçe ödedi. Kalan borç ${fk(k.borc)}; para bankadaki sermayene döndü. İlişki −8, tefeci şöhreti +0.5.`;}
function hacizHaz(c){if(sahipOf(c)==='oyuncu')return 'Bu şehir zaten senin.';const T=TF(),k=T.kr[c];if(!k)return 'Bu lorda borç vermedin.';if(k.borc<cap(c))return 'Haciz için borç şehrin sınırına (%100) ulaşmalı.';if(S.gun-k.ilk<60)return `Borç yeterince eskimedi: ${60-(S.gun-k.ilk)} gün daha bekle (lord henüz sana muhtaç değil).`;
 if(S.gun-T.sonHacz<90)return `Lordlar seni izliyor; son hacizden ${90-(S.gun-T.sonHacz)} gün geçmeli.`;if(typeof nam==='function'&&nam()<1)return 'Haciz için en az “Tanınan” nam gerek.';return null;}
function haciz(c){const e=hacizHaz(c);if(e)return e;const T=TF(),eski=sahipOf(c),k=T.kr[c];
 S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip[c]='oyuncu';S.mulk[c]={garnizon:40,vergi:'orta',huzur:40,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[c].lord,tefeci:1};S.lordIliski[c]=60;
 try{lordUygula();}catch(e){}delete T.kr[c];delete T.kac[c];T.sonHacz=S.gun;T.haczN++;T.soh=Math.min(10,T.soh+2);
 try{diplo(eski).skor=Math.max(-100,(diplo(eski).skor||0)-3);}catch(e){}
 try{itibarEkle(Math.round(60*CITY_EK[c].b/(typeof namBolen==='function'?namBolen():1))+20);}catch(e){}
 try{hikayeKontrol();}catch(e){}
 const m=`📜 ${CITIES[c].ad} borcunu ödeyemedi; kadı hükmü ile şehir sana devredildi. Savaş yok, düşman yok; ama garnizon yalnız 40 er, halk tefeciye kızgın. Komşular 120 gün çekimser kalır; sonra zayıf şehre göz dikerler: bu sürede garnizonu güçlendir.`;haber(m);
 return m;}
/* --- aylık işleyiş --- */
const bankVar=()=>Object.keys((S.banka&&S.banka.bank)||{}).length>0;
function mektup(){const T=TF();
 T.mek=T.mek.filter(m=>{if(S.gun<=m.bit&&sahipOf(m.c)!=='oyuncu')return true;S.lordIliski[m.c]=Math.max(-100,(S.lordIliski[m.c]||0)-1);return false;});
 if(!bankVar()||!T.aktif||T.serm<2000||T.mek.length>=4||T.soh>=5||rnd1()>0.9)return;
 const var_=Object.keys(CITIES).filter(c=>sahipOf(c)!=='oyuncu'&&!T.kac[c]&&!T.mek.some(m=>m.c===c)&&!(S.mulk&&S.mulk[c]));
 const w=var_.map(c=>{const b=bag(c);return T.kr[c]?(b<1?3:0.2):1;});let t=w.reduce((a,x)=>a+x,0)*rnd1(),c=var_[var_.length-1];for(let i=0;i<var_.length;i++){t-=w[i];if(t<=0){c=var_[i];break;}}
 if(!c)return;const mx=Math.max(0,Math.round(cap(c)*1.6-((T.kr[c]&&T.kr[c].borc)||0)));
 const op=[2000,5000,10000].filter(n=>n<=T.serm&&n<=mx&&n<=Math.max(2000,cap(c)*0.5));if(!op.length)return;const n=op[Math.floor(rnd1()*op.length)];
 T.mek.push({c,n,gun:S.gun,bit:S.gun+40});haber(`📨 ${CITY_EK[c].unvan} ${CITY_EK[c].lord} (${CITIES[c].ad}) bankana mektup yolladı: ${fk(n)} akçe borç istiyor. Bankanın Tefecilik bölümünde cevap ver.`);}
function ay(){const T=TF();const f=FAIZ[zk()]||0.025;try{mektup();}catch(e){}
 Object.keys(T.kr).forEach(c=>{const k=T.kr[c];if(sahipOf(c)==='oyuncu'){delete T.kr[c];return;}
  /* faiz borç sınırının iki katında durur: ödenmeyen borç yıllar içinde milyonlara çıkıp serveti şişiriyordu */const ust=cap(c)*2;if(k.borc<ust)k.borc=Math.min(ust,Math.round(k.borc*(1+f)));const b=bag(c);
  if(b>=0.5)S.lordIliski[c]=Math.min(80,(S.lordIliski[c]||0)+1);
  if(b>=1.3&&!T.kac[c]&&rnd1()<0.25){const kd=komsuDevlet(c);if(kd){T.kac[c]={bit:S.gun+20,k:kd};haber(`⚠ ${CITY_EK[c].lord} borç altında eziliyor; ${KUL_AD[kd]} himayesine sığınmayı düşünüyor. 20 gün içinde haczetmezsen ${CITIES[c].ad} onlara geçer, alacağın batar.`);}}});
 Object.keys(T.kac).forEach(c=>{const K=T.kac[c];if(S.gun<K.bit)return;delete T.kac[c];const k=T.kr[c];if(!k||sahipOf(c)==='oyuncu')return;
  const kd=K.k;S.sahip=S.sahip||{};S.sahip[c]=kd;delete T.kr[c];haber(`🏃 ${CITY_EK[c].lord}, ${ekTR(CITIES[c].ad,'yi')} ${ekTR(KUL_AD[kd],'ye')} bağladı; ${fk(k.borc)} akçelik alacağın battı.`);});
 if(T.soh>0)T.soh=Math.max(0,T.soh-0.6);
 if(T.soh>=5){Object.keys(CITIES).forEach(c=>{if(sahipOf(c)!=='oyuncu'){const x=S.lordIliski[c]||0;if(x>0)S.lordIliski[c]=Math.max(-100,x-1);}});}
 if(T.soh>=3){try{const K=krl();K.fak.ulm=Math.max(0,K.fak.ulm-1);}catch(e){}}
 /* savunmasız şehir komşuların iştahını kabartır */
 try{Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(!M||M.kusat)return;const sv=mulkSavunma(c),th=mulkTehdit(c),r=sv/Math.max(1,th);if(r>=0.8)return;
  const p=Math.min(0.45,0.12+(0.8-r)*0.5);if(rnd1()<p){const kd=komsuDevlet(c);const X=kd&&typeof diplo==='function'?diplo(kd):null;if(!X)return;if(X.d==='savas'){krlKusatBasla(kd,c);return;}
   /* barışta ordu kapıya dayanmaz: önce sınırda yığılır, ilişki bozulur */if(X.d==='baris'&&!X.vasal&&!X.ittifak&&!X.akraba){X.il=Math.max(-100,X.il-10);haber(`👁 ${CITIES[c].ad} zayıf görünüyor; ${KUL_AD[kd]} sınıra asker yığıyor. Garnizonu güçlendir ya da elçi gönder.`);}}});}catch(e){}}
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){if(S.gun%30===11)ay();else if(S.gun%7===3&&Math.random()<0.35)mektup();}}catch(e){if(window.console)console.error('tefeci156',e);}return r;};
/* --- arayüz: sarraf bölümü --- */
function tefHTML(c){if(sahipOf(c)==='oyuncu')return '';const T=TF(),k=T.kr[c],mes=!!S.aktif,il=S.lordIliski[c]||0;
 let h=`<div class="sec"><h4>🏦 Tefecilik · açık kredi</h4><p class="note">Lorda borç ver; faiz her ay işler (%${Math.round((FAIZ[zk()]||0.025)*1000)/10}). Borç şehrin sınırına varınca kadı hükmüyle şehri devralırsın: savaşsız, düşmansız. Ama şehir savunmasız gelir, lordlar “tefeci” der. Şöhretin: <b>${T.soh.toFixed(1)}/10</b>.</p>`;
 if(k){const b=bag(c),d=b<0.3?'rahat':b<0.7?'bağımlı':b<1?'sana muhtaç':'batık';
  h+=`<p class="note">${esc(CITY_EK[c].lord)}: borç <b>${fk(k.borc)}</b> / sınır ${fk(cap(c))} → <b>${d}</b> (%${Math.round(b*100)}).${T.kac[c]?` ⚠ Kaçıyor: ${T.kac[c].bit-S.gun} gün.`:''}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="tahsil" data-c="${c}" ${mes?'disabled':''}>💸 Borcu tahsil et<small>Borcun %${b>=1?15:35}'i nakit; ilişki −8, şöhret +0.5.</small></button><button class="chip" data-a="krl" data-t="t156" data-k="haciz" data-c="${c}" ${(mes||hacizHaz(c))?'disabled':''}>📜 Haciz: şehri devral<small>${hacizHaz(c)||'Borç sınıra ulaştı; savaşsız devralırsın (garnizon 25, huzur 35).'}</small></button></div>`;}
 h+=`<div class="chips">${[500,1500,4000].map(n=>`<button class="chip" data-a="krl" data-t="t156" data-k="kredi" data-c="${c}" data-n="${n}" ${(mes||S.para<n||(il<10&&n>500)||T.soh>=5)?'disabled':''}>🏦 ${n} akçe kredi<small>${(il<10&&n>500)?'Lord seni tanımıyor: önce 500’lük küçük kredi ver (ilişki 10 gerek).':T.soh>=5?'Şöhretin kötü; kapılar kapalı.':'Borç artar, bağımlılık büyür.'}</small></button>`).join('')}</div></div>`;return h;}
const _sc=sarrafChipHTML;sarrafChipHTML=function(c){let n='';return _sc.apply(this,arguments)+n;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='t156'){const d=b.dataset,c=d.c||S.sehir;let m=null;
  if(d.k==='kredi')m=kredi(c,+d.n);else if(d.k==='serm'){const T=TF();if(d.n==='cek'){const x=Math.floor(T.serm);S.para+=x;T.serm-=x;if(T.serm<2000)T.aktif=0;m=`📤 ${fk(x)} akçe sermayeden çekildi.`;}else{const x=+d.n;if(!bankVar())m='Önce kendi bankanı açmalısın.';else if(!T.aktif&&x<20000)m='Tefecilik işine en az 20.000 akçeyle başlanır.';else if(S.para<x)m='Yeterli akçen yok.';else{S.para-=x;T.serm+=x;if(T.serm>=20000)T.aktif=1;m=`🏦 ${fk(x)} akçe tefecilik sermayesine yattı. Lordlar borç için yazmaya başlayacak.`;}}}else if(d.k==='mekK'){const T=TF(),i=+d.i,M=T.mek[i];if(!M)m='Mektup geçersiz.';else{m=kredi(M.c,M.n,true);if(/aldı/.test(m))T.mek.splice(i,1);}}else if(d.k==='mekR'){const T=TF();T.mek.splice(+d.i,1);m='Mektubu cevapsız bıraktın.';}else if(d.k==='tahsil')m=tahsil(c);else if(d.k==='haciz')m=haciz(c);
  if(m){S.son={metin:m,chg:[]};kaydet();}render();return true;}
 return _kt.apply(this,arguments);};
/* --- Nizam paneli (Krallık › Güç altı) --- */
function nizamHTML(){const T=TF(),M=Object.keys(S.mulk||{}),y=S.yeralti||{},hz=T.sonHacz>-999?Math.max(0,90-(S.gun-T.sonHacz)):0;
 const al=Object.keys(T.kr).reduce((a,c)=>a+T.kr[c].borc,0),sav=M.filter(c=>{const r=mulkSavunma(c)/Math.max(1,mulkTehdit(c));return r<0.8;});
 const sat=(i,a,v,s)=>`<p class="note"><b>${i} ${a}:</b> ${v}<br><small>${s}</small></p>`;
 return `<div class="sec"><h4>⚖ Nizam · hangi yolun bedeli ne</h4>`
 +sat('⚔','Fetih',`${M.length} şehir elinde`,'Düşman kurar: koalisyon baskını, eski sahibin geri alma saldırısı, rüşvet ve garnizon masrafı. Karşılığı: hızlı toprak.')
 +sat('🏦','Tefecilik',`${Object.keys(T.kr).length} lord borçlu · alacak ${fk(al)} · şöhret ${T.soh.toFixed(1)}/10`,`Savaşsız şehir (haciz) ${hz?`· yeni haciz ${hz} gün sonra`:'· haciz hakkın hazır'}. Bedeli: şehir savunmasız gelir, ulema ve lordlar tefeciden hoşlanmaz, batık lord başka devlete kaçabilir.`)
 +sat('🕳','Yeraltı',`aranma ${Math.round(y.heat||0)}/100`,'Hızlı akçe ve çete gücü; aranma yükselince han, lordlar ve kadınlar yüz çevirir, rakip baronlar elçi yollar.')
 +sat('🏳','Devlet',S.devlet?esc(S.devlet.ad):'henüz kurulmadı','Meşruiyet, esnaf-ulema-ordu dengesi ve komşuların saygısı gerekir; kurmak sorumluluk getirir.')
 +sat('🛡','Savunmasız şehirler',sav.length?sav.map(c=>CITIES[c].ad).join(', '):'yok','Savunması tehdidin %80’inin altında kalan şehre komşu devletler kuşatma açar. Garnizon ve vali ile kapat.')
 +`</div>`;}
const _kh=krallikHTML;krallikHTML=function(){let h=_kh.apply(this,arguments);try{if((UI.krlSek||'ozet')==='guc'&&typeof h==='string'){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+nizamHTML()+h.slice(i);}}catch(e){}return h;};
function bankTefHTML(){const T=TF(),mes=!!S.aktif,al=Object.keys(T.kr);
 if(!bankVar())return `<div class="sec"><h4>🏦 Tefecilik</h4><p class="note">Tefecilik için önce <b>kendi bankanı</b> açmalısın (Nam: ${NAM[2].ad}). Banka açınca buraya en az 20.000 akçe sermaye yatırarak lordlara borç vermeye başlarsın.</p></div>`;
 let h=`<div class="sec"><h4>🏦 Tefecilik · bankanın kredi bölümü</h4><p class="note">Bankana <b>sermaye</b> yatır (başlamak için en az 20.000 akçe); lordlar mektup yollayıp borç ister. Kabul edersen borç verirsin, o lordla ilişkin düzelir (+6). Faiz her ay işler; borç şehrin sınırına varırsa kadı hükmüyle şehri devralırsın. Şöhretin: <b>${T.soh.toFixed(1)}/10</b>${T.soh>=5?' (kapılar kapalı)':''}.</p><p class="note">Sermayen: <b>${fk(Math.round(T.serm))} akçe</b></p><div class="chips">${[20000,50000,100000].map(n=>`<button class="chip" data-a="krl" data-t="t156" data-k="serm" data-n="${n}" ${S.para>=n&&!mes?'':'disabled'}>📥 ${fk(n)} yatır</button>`).join('')}${T.serm>0?`<button class="chip" data-a="krl" data-t="t156" data-k="serm" data-n="cek" ${mes?'disabled':''}>📤 Sermayeyi çek</button>`:''}</div></div>`;
 h+=`<div class="sec"><h4>📨 Gelen mektuplar</h4>${T.mek.length?T.mek.map((m,i)=>`<p class="note"><b>${esc(CITY_EK[m.c].unvan)} ${esc(CITY_EK[m.c].lord)}</b> (${CITIES[m.c].ad}): ${fk(m.n)} akçe borç istiyor · ${Math.max(0,m.bit-S.gun)} gün içinde cevap ver. İlişkin: ${S.lordIliski[m.c]||0}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="mekK" data-i="${i}" ${mes||T.serm<m.n?'disabled':''}>✅ Borç ver · ${fk(m.n)}${T.serm<m.n?'<small>Sermaye yetmiyor.</small>':''}</button><button class="chip" data-a="krl" data-t="t156" data-k="mekR" data-i="${i}" ${mes?'disabled':''}>✖ Reddet</button></div>`).join(''):`<p class="note">${!T.aktif?'Mektup gelmesi için en az 20.000 akçe sermaye yatır.':T.serm<2000?'Sermayen çok azaldı; mektup için daha fazla yatır.':'Şimdilik bekleyen mektup yok; lordlar aylık yazar.'}</p>`}</div>`;
 if(al.length)h+=`<div class="sec"><h4>📒 Borçlu lordlar</h4>${al.map(c=>{const k=T.kr[c],b=bag(c),d=b<0.3?'rahat':b<0.7?'bağımlı':b<1?'sana muhtaç':'batık',hz=hacizHaz(c);return `<p class="note"><b>${esc(CITY_EK[c].lord)}</b> (${CITIES[c].ad}): borç ${fk(k.borc)} / sınır ${fk(cap(c))} → <b>${d}</b> %${Math.round(b*100)}${T.kac[c]?` ⚠ kaçıyor: ${T.kac[c].bit-S.gun} gün`:''}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="tahsil" data-c="${c}" ${mes?'disabled':''}>💸 Tahsil<small>%${b>=1?15:35}, ilişki −8</small></button><button class="chip" data-a="krl" data-t="t156" data-k="haciz" data-c="${c}" ${mes||hz?'disabled':''}>📜 Haciz<small>${hz||'Şehri devral (garnizon 40).'}</small></button></div>`;}).join('')}</div>`;
 return h;}
PANEL_EK.push({k:'banka',yer:'son',f:()=>bankTefHTML()});
window.__tf156={bankTefHTML,mektup,TF,kredi,tahsil,haciz,hacizHaz,ay,cap,bag,nizamHTML,tefHTML};
})();

/* ===== ADIM 157: İnziva — zamanı hızlı ilerlet (1 ay / 1 yıl / 5 yıl / 10 yıl), olayda dur, dünya raporu ver ===== */
(function(){
const SEC=[[30,'1 ay'],[365,'1 yıl'],[1825,'5 yıl'],[3650,'10 yıl']];
const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];
const AD={osm:'Osmanlı',ven:'Venedik',alm:'Alman',mos:'Moskova',kir:'Kırım',saf:'Safevi',ita:'İtalyan devletleri',fra:'Fransa',leh:'Lehistan',oyuncu:'Sen'};
const say=()=>{const o={};Object.keys(CITIES).forEach(c=>{const k=sahipOf(c);o[k]=(o[k]||0)+1;});return o;};
let TI=null,T0=null;
function engel(){
 if(!S||S.ekran!=='oyun')return 'ekran';
 if(S.olum)return 'Hayata gözlerini yumdun.';
 if(S.hikayeKart||S.ruya||S.dugun)return 'Bir rüya ya da önemli bir an seni çağırıyor.';
 if(S.enc||S.savas||S.esirSecim||S.duello||S.mola||S.yerOlay||S.kusatma||S.parsomen||S.aktif)return 'Bir olay seni inzivandan çıkardı.';
 const ks=Object.keys(S.mulk||{}).filter(c=>S.mulk[c]&&S.mulk[c].kusat);if(ks.length)return CITIES[ks[0]].ad+' kuşatıldı! İnzivayı bıraktın.';
 if((S.acGun||0)>0||S.para<10)return 'Akçen tükendi; inziva sona erdi.';
 return null;}
function baslat(n){
 if(!S||TI||S.aktif||S.olum||S.mod!=='sehir')return 'Şimdi inzivaya çekilemezsin.';
 T0={n,bas:S.gun,para:S.para,sayi:say(),yas:yas(),mulk:Object.keys(S.mulk||{}).length,log:(S.dunyaLog156||[]).length,sebep:null,itibar:S.itibar,gorev:(S.gorevler||[]).length,kv:(S.kervanlar||[]).map(k=>k.id),kt:(S.kervanlar||[]).reduce((a,k)=>a+(k.top||0),0),ev:[],kvNet:0,kvKayip:0,at:(S.atolyeler||[]).map(a=>[a.sehir,a.top||0]),nam:nam(),sav:Object.keys(S.mulk||{}).length};
 TI={n,kalan:n};return null;}
function ilerle(adet){ /* adet gün ilerlet; neden döner veya null */
 const _t=toast,_g=gunlukYaz;toast=function(){};
 gunlukYaz=function(m){try{if(T0&&T0.ev.length<400)T0.ev.push({gun:S.gun,m});}catch(e){}return _g.apply(this,arguments);};
 try{for(let i=0;i<adet&&TI.kalan>0;i++){const e0=engel();if(e0)return e0;
  const kb={};(S.kervanlar||[]).forEach(k=>{kb[k.id]=k.top||0;});
  gunIsle();TI.kalan--;
  const ids={};(S.kervanlar||[]).forEach(k=>{ids[k.id]=k;});
  Object.keys(kb).forEach(id=>{if(ids[id])T0.kvNet+=(ids[id].top||0)-kb[id];else T0.kvKayip++;});
  const e=engel();if(e)return e;}}
 finally{toast=_t;gunlukYaz=_g;}
 return null;}
function rapor(sebep){
 const n=S.gun-T0.bas,y=Math.floor(n/365),ay=Math.round((n-y*365)/30);
 const s1=say(),dp=Math.round(S.para-T0.para),kalem=[];
 const gec=-n*GECIM;kalem.push(['🍞 Geçim ('+n+' gün)',gec]);
 const kn=Math.round(T0.kvNet);if(T0.kv.length||kn||T0.kvKayip)kalem.push(['🐪 Kervan seferleri (net)',kn]);
 let atN=0;(S.atolyeler||[]).forEach(a=>{const e=T0.at.find(x=>x[0]===a.sehir);if(e)atN+=(a.top||0)-e[1];});atN=Math.round(atN);if(T0.at.length)kalem.push(['🏗 Atölye/dükkân (net)',atN]);
 const dig=dp-gec-kn-atN;kalem.push(['📦 Diğer (ordu ve yoldaş maaşı, mülk, tımar, faiz…)',dig]);
 const kl=S.kervanlar||[];
 const sat=[];
 if(T0.kv.length||kl.length)sat.push(`${kl.length} kervan çalışıyor${T0.kvKayip?`, ${T0.kvKayip} kervan yağmalandı ya da dağıldı (yenisini kurman gerekir)`:''}.`);
 (S.atolyeler||[]).forEach(a=>{if(a.hafta)sat.push(`${ATOLYE_TUR[a.tur].ad} (${CITIES[a.sehir].ad}): toplam net ${a.top>=0?'+':''}${a.top} akçe, ${a.hafta} hafta.`);});
 const dunya=DK.map(k=>[AD[k],(T0.sayi[k]||0),(s1[k]||0)]).filter(x=>x[1]!==x[2]);
 const log=(S.dunyaLog156||[]).filter(e=>e.gun>=T0.bas);
 const son=log.slice(0,6).map(e=>`${Math.floor(S.yil0+e.gun/365)}: ${CITIES[e.c].ad}, ${AD[e.B]||e.B} → ${AD[e.A]||e.A}`);
 const gor=T0.ev.filter(e=>!/^🧘/.test(e.m)).map(e=>e.m);const uniq=[];gor.forEach(m=>{if(!uniq.includes(m))uniq.push(m);});
 S.inzRapor={n,y,ay,sebep:sebep||null,yas0:T0.yas,yas1:yas(),para0:T0.para,para1:Math.round(S.para),dp,kalem,sat,dunya,el:log.length,son,olay:uniq.slice(0,8),itibar:S.itibar-T0.itibar,mulk0:T0.mulk,mulk1:Object.keys(S.mulk||{}).length,gun:S.gun};
 S.son=null;
 try{akisEkle(`🧘 ${S.ad} ${y?y+' yıl ':''}${ay?ay+' ay ':''}inzivadan döndü.`,'oyuncu');}catch(e){}
 try{kaydet();}catch(e){}}
function rapHTML(){const R=S.inzRapor,f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),renk=n=>n>=0?'#7ccf8a':'#e8806a';
 const sure=`${R.y?R.y+' yıl ':''}${R.ay?R.ay+' ay ':''}${R.n<30?R.n+' gün':''}`.trim();
 return `<div class="win"><h3>🧘 İnziva sona erdi</h3><div class="loc">${sure} · yaş ${R.yas0} → ${R.yas1}</div><div class="tx">${R.sebep?`<p><b>⚠ ${esc(R.sebep)}</b></p>`:'<p>İnzivanı tamamladın.</p>'}<p class="muted">Akçen ${R.para0.toLocaleString('tr-TR')} → <b>${R.para1.toLocaleString('tr-TR')}</b> (<span style="color:${renk(R.dp)}">${f(R.dp)}</span>)</p></div>
 <div class="sec"><h4>💰 Ne kazandın, ne gitti</h4>${R.kalem.map(([a,b])=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(a)}</span><b style="color:${renk(b)}">${f(b)}</b></p>`).join('')}${R.sat.map(m=>`<p class="note">${esc(m)}</p>`).join('')}${R.itibar?`<p class="note">İtibar ${R.itibar>0?'+':''}${R.itibar}</p>`:''}${R.mulk0!==R.mulk1?`<p class="note">Şehirlerin: ${R.mulk0} → ${R.mulk1}</p>`:''}</div>
 <div class="sec"><h4>🌍 Dünyada olanlar</h4><p class="note">${R.el} şehir el değiştirdi.</p>${R.dunya.length?`<div class="chg">${R.dunya.map(([a,x,z])=>`<span class="${z>=x?'up':'dn'}">${esc(a)} ${x}→${z}</span>`).join('')}</div>`:''}${R.son.map(m=>`<p class="note">${esc(m)}</p>`).join('')}</div>
 ${R.olay.length?`<div class="sec"><h4>📜 Defterine düşenler</h4>${R.olay.map(m=>`<p class="note">${esc(m)}</p>`).join('')}</div>`:''}
 <div class="chips"><button class="chip" data-a="krl" data-t="inz157" data-k="tamam">Tamam, devam et</button></div></div>`;}
const _ana=anaGorunum;anaGorunum=function(){try{if(S&&S.inzRapor)return rapHTML();}catch(e){}return _ana.apply(this,arguments);};
function bitir(sebep){clearInterval(window.__inzT);TI=null;try{rapor(sebep);}catch(e){if(window.console)console.error('inziva157',e);}T0=null;
 try{const o=document.getElementById&&document.getElementById('inz157');if(o&&o.remove)o.remove();}catch(e){}render();}
function ovHTML(){const f=T0.n-TI.kalan,p=Math.round(f/T0.n*100),yl=((f)/365).toFixed(1);
 return `<div class="card" style="max-width:340px;margin:30vh auto;padding:20px;text-align:center"><div style="font-size:42px">🧘</div><h3>İnziva</h3><p class="note">${yl} yıl geçti · yaş ${yas()} · akçe ${Math.round(S.para)}</p><div style="height:8px;background:#0006;border-radius:4px;overflow:hidden"><div id="inz157b" style="height:100%;width:${p}%;background:#c9a24a"></div></div><p class="note">Dünya sen yokken dönüyor…</p><button class="chip" data-a="krl" data-t="inz157" data-k="dur">Çık</button></div>`;}
function ekranaCiz(){try{let o=document.getElementById('inz157');if(!o&&document.body){o=document.createElement('div');o.id='inz157';o.style.cssText='position:fixed;inset:0;background:#000d;z-index:9999';document.body.appendChild(o);}
 if(o)o.innerHTML=ovHTML();}catch(e){}}
function dongu(){ if(!TI)return;const e=ilerle(18);if(e){bitir(e==='ekran'?null:e);return;}if(TI.kalan<=0){bitir(null);return;}
 try{const f=T0.n-TI.kalan,b=document.getElementById('inz157b');if(b)b.style.width=Math.round(f/T0.n*100)+'%';}catch(e){}}
function basla(n){const e=baslat(n);if(e){S.son={metin:e,chg:[]};render();return;}
 ekranaCiz();window.__inzT=setInterval(dongu,30);}
function inzHTML(){const y=yas(),c=GECIM;
 return `<div class="sec"><h4>🧘 İnziva · zamanı ilerlet</h4><p class="note">Kapanıp beklersin; gün geçtikçe dünya kendi yoluna gider (savaşlar, çöküşler, yükselişler), kervan ve atölyelerin çalışır. Geçimin günde ${c} akçe, ordu maaşları da işler. Kuşatma, ölüm, para bitmesi ya da hikâye anı seni inzivadan çıkarır. Görev süreleri dolar. Yaşın ${y}; 58'den sonra her yıl ölüm riski artar.</p><div class="chips">${SEC.map(([d,a])=>`<button class="chip" data-a="krl" data-t="inz157" data-k="${d}" ${S.aktif||S.olum||S.para<d*c?'disabled':''}>🧘 ${a}<small>≈ ${d*c} akçe geçim</small></button>`).join('')}</div></div>`;}
const _han=hanHTML;hanHTML=function(){let h=_han.apply(this,arguments);try{h+=inzHTML();}catch(e){}return h;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='inz157'){const k=b.dataset.k;if(k==='tamam'){S.inzRapor=null;try{kaydet();}catch(e){}render();return true;}if(k==='dur'){if(TI)bitir('Kendi isteğinle çıktın.');return true;}basla(+k);return true;}
 return _kt.apply(this,arguments);};
window.__inz157={baslat,ilerle,rapor,bitir:()=>{TI=null;},get TI(){return TI;},get T0(){return T0;},engel,inzHTML,basla,dongu,bitirGercek:bitir};
})();

/* ===== ADIM 157b: siyasi harita — her şehir bir parsel, parseller sahibinin renginde; sınırlar belirgin ===== */
let PARSEL157=null;
function parselGeo(){
 if(PARSEL157)return PARSEL157;
 const ks=Object.keys(CITIES),R=k=>22+CITY_EK[k].b*4,W=k=>CITY_EK[k].b*CITY_EK[k].b*14;
 const G={};
 ks.forEach(i=>{const ci=CITIES[i],r=R(i);let poly=[];for(let a=0;a<16;a++){const t=a/16*Math.PI*2;poly.push([[ci.x+Math.cos(t)*r,ci.y+Math.sin(t)*r],-1]);}
  ks.forEach(j=>{if(j===i)return;const cj=CITIES[j];if(Math.hypot(cj.x-ci.x,cj.y-ci.y)>r+R(j))return;
   const dx=cj.x-ci.x,dy=cj.y-ci.y,K=cj.x*cj.x+cj.y*cj.y-ci.x*ci.x-ci.y*ci.y+W(i)-W(j);
   const f=p=>K-2*(p[0]*dx+p[1]*dy);const out=[];
   for(let n=0;n<poly.length;n++){const [a,L]=poly[n],b=poly[(n+1)%poly.length][0],fa=f(a),fb=f(b),ain=fa>=0,bin=fb>=0;
    if(ain){out.push([a,L]);}
    if(ain!==bin){const t=fa/(fa-fb),X=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];out.push([X,ain?j:L]);}}
   poly=out;});
  G[i]=poly;});
 return PARSEL157=G;}
function parselKatman(seaPaths,adaPaths){
 const G=parselGeo(),f=n=>n.toFixed(1),rk=k=>k==='oyuncu'?'#f2c75c':(KUL_RENK[k]||'#ddd');
 let defs=`<defs><mask id="dz_kara" maskUnits="userSpaceOnUse" x="0" y="0" width="${HAR_W}" height="${HAR_H}"><rect width="${HAR_W}" height="${HAR_H}" fill="#fff"/>${seaPaths.map(d=>`<path d="${d}" fill="#000"/>`).join('')}${adaPaths.map(d=>`<path d="${d}" fill="#fff"/>`).join('')}</mask></defs>`;
 let fill='',ic='',sinir='',dis='';
 Object.keys(G).forEach(i=>{const P=G[i];if(P.length<3)return;const sh=sahipOf(i);
  const d='M'+P.map(([p])=>f(p[0])+' '+f(p[1])).join('L')+'Z';
  fill+=`<path d="${d}" fill="${rk(sh)}" fill-opacity=".34"/>`;
  P.forEach(([p,L],n)=>{const q=P[(n+1)%P.length][0],seg=`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`;
   if(L===-1){dis+=`<path d="${seg}" stroke="${rk(sh)}"/>`;return;}
   if(L<i)return;
   if(sahipOf(L)===sh)ic+=`<path d="${seg}"/>`;else sinir+=`<path d="${seg}"/>`;});});
 return defs+`<g mask="url(#dz_kara)">${fill}<g fill="none" stroke="#fff6dc" stroke-opacity=".38" stroke-width=".22" stroke-dasharray=".9 .7">${ic}</g><g fill="none" stroke-width=".5" stroke-opacity=".5" stroke-linecap="round">${dis}</g><g fill="none" stroke="#2a1608" stroke-opacity=".8" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round">${sinir}</g></g>`;}

/* ===== ADIM 157c: Gelir-gider defteri (karakter ekranı ve kervan paneli) ===== */
const _kg157=kervanGun;kervanGun=function(){const kb={};(S.kervanlar||[]).forEach(k=>{kb[k.id]=k.top||0;});const r=_kg157.apply(this,arguments);
 try{const ids={};(S.kervanlar||[]).forEach(k=>{ids[k.id]=1;});Object.keys(kb).forEach(id=>{if(!ids[id]){const D=S.def157=S.def157||{kk:0,kt:0};D.kk++;D.kt+=kb[id];}});}catch(e){}return r;};
function gelirGiderHTML(){
 const D=S.def157||{kk:0,kt:0},kl=S.kervanlar||[],at=S.atolyeler||[],f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),col=n=>n>=0?'#7ccf8a':'#e8806a';
 const ord=orduUcret(),yol=(S.yoldas||[]).reduce((a,y)=>a+y.ucret,0),kira=(S.ev2&&S.ev2.kira)?4:0,gun=GECIM+ord+yol+kira;
 const row=(a,b)=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${a}</span><b style="color:${col(b)}">${f(b)}</b></p>`;
 let h=`<div class="sec"><h4>📒 Gelir-gider defteri</h4><p class="note"><b>Sabit giderlerin (günlük):</b></p>${row('🍞 Geçim',-GECIM)}${ord?row('🛡 Ordu maaşı',-ord):''}${yol?row('🧑‍🤝‍🧑 Yoldaş maaşı',-yol):''}${kira?row('🔑 Ev kirası',-kira):''}${row('Toplam (günlük)',-gun)}<p class="note" style="text-align:right"><small>≈ yılda ${f(-gun*365)} akçe</small></p>`;
 if(kl.length||D.kk){const top=kl.reduce((a,k)=>a+(k.top||0),0)+D.kt,sf=kl.reduce((a,k)=>a+(k.sefer||0),0);
  h+=`<p class="note"><b>🐪 Kervanlar:</b> ${kl.length} çalışıyor${D.kk?`, ${D.kk} yağmalandı/dağıldı`:''} · ${sf} sefer</p>`+kl.map(k=>row(`${esc(k.ad)} (${k.sefer||0} sefer${k.sefer?`, sefer başı ${Math.round((k.top||0)/k.sefer)}`:''})`,k.top||0)).join('')+(D.kk?row('Yok olanların kârı',D.kt):'')+row('Kervan toplamı (net, kuruluş bedeli hariç)',top);}
 if(at.length){h+=`<p class="note"><b>🏗 Atölye / dükkân:</b></p>`+at.map(a=>{const T=ATOLYE_TUR[a.tur];
   return row(`${T.ad} (${CITIES[a.sehir].ad}) · ${a.hafta||0} hafta${a.hafta?` · satış ${a.ciro} · gider ${a.ciro-a.top} · haftalık ort. ${f(a.top/a.hafta)}`:' · ilk hafta bekleniyor'}`,a.top||0);}).join('')+row('Atölye toplamı (net, kuruluş bedeli hariç)',at.reduce((a,x)=>a+(x.top||0),0));}
 const tf=S.tf156&&S.tf156.kr?Object.keys(S.tf156.kr).reduce((a,c)=>a+S.tf156.kr[c].borc,0):0;
 if(tf)h+=`<p class="note"><b>🏦 Tefeci alacağı:</b> ${tf.toLocaleString('tr-TR')} akçe lordlarda alacak.</p>`;
 if(!kl.length&&!at.length&&!tf)h+='<p class="note">Henüz kervan, atölye ya da alacağın yok: gelirin yalnızca iş, savaş ve ticaretten gelir.</p>';
 return h+'</div>';}
// 160: gelir-gider artık yalnızca evde · const _kv157=kervanHTML;kervanHTML=function(){return _kv157.apply(this,arguments)+(()=>{try{return gelirGiderHTML();}catch(e){return '';}})();};
// 160: gelir-gider artık yalnızca evde · const _kr157=karakterHTML;karakterHTML=function(){let h=_kr157.apply(this,arguments);try{const i=h.lastIndexOf('</div></div>');if(i>0)h=h.slice(0,i)+gelirGiderHTML()+h.slice(i);}catch(e){}return h;};

/* ===== ADIM 158: ZORUNLU / SABİT SOHBET ===== */
(function(){
const ZS_IZIN={sohbetSec:1,sohbetKapat:1,tanisSec:1,tanisKapat:1,hanciKonu:1,hanciKapat:1,krl:1,zs158:1,iknaSec:1,iknaDevam:1,iknaSon:1,iknaVazgec:1};
window.__zs158={IZIN:ZS_IZIN};
function aktif(){try{return !!(S&&S.ekran==='oyun'&&(S.sohbet||S.tanis||S.hanciKonus));}catch(e){return false;}}
window.zorSohbet=aktif;
window.zsIzin=function(a,b){if(!aktif())return true;if(a==='krl'&&b&&b.dataset&&b.dataset.t!=='zs158'&&!(S.sohbet||S.tanis||S.hanciKonus))return true;return !!ZS_IZIN[a];};
/* sohbet çıkışı serbest mi? */
function sohbetBitti(){const s=S.sohbet;return !s||s.faz==='son'||!!s.sonuc||s.tur==null;}
/* tanışma sohbetinden her an çıkılır (Ömer, 25 Aralık); tanisBitti yalnız "tamamlandı" yazısı içindir */
function tanisBitti(){const T=S.tanis;if(!T)return true;if(T.secildi==null){const P=SAHISLAR.find(x=>x.id===T.id);return !P.sec.some(C=>(!C.m2||S.para>=C.m2)&&(!C.need||Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g])));}return (T.devam||0)>=(T.hedef||2);}
function hanciBitti(){return true;}
window.zsKapat=function(t){let ok=t==='sohbet'?sohbetBitti():t==='tanis'?true:hanciBitti();
 if(!ok){try{toast('💬 Sohbet bitmeden ayrılamazsın; biraz daha konuş.');}catch(e){}return false;}
  return true;};
/* ---- kişi sohbeti: ikna menüsü tarzı, tam ekran, hitabet+şans ---- */
const HAL={merak:{ad:'Meraklı',i:'👀',s:['Nereden geldin, ne işle uğraşıyorsun?','Yabancı yüzler ilgimi çeker.','Anlat bakalım, neler gördün?']},
 neseli:{ad:'Neşeli',i:'😄',s:['Bugün keyfim yerinde, bir şey söyle de güleyim!','Hava güzel, insanın içi açık.','Sıkıcı laflardan hoşlanmam ben.']},
 hayal:{ad:'Hayalperest',i:'✨',s:['Uzak diyarları hep merak ederim.','Keşke ben de yollara düşebilsem.','Hiç efsane bir şeye tanık oldun mu?']},
 ciddi:{ad:'Ciddi',i:'🧐',s:['Boş sözden hoşlanmam. Ne düşünüyorsun?','Bilgili insanlara saygım var.','Söylediklerini tartarım.']},
 kusku:{ad:'Kuşkulu',i:'🤨',s:['Sen kimsin, ne istiyorsun?','Güzel sözlere çabuk kanmam.','Gözlerini görmeden güvenmem.']}};
const FAV={aile:'merak',saka:'neseli',cesaret:'hayal',ilim:'ciddi'};
const ETKI={merak:{aile:[3,0],saka:[1,0],cesaret:[2,0],ilim:[1,1],ovgu:[1,1],hediye:[2,0]},neseli:{aile:[1,0],saka:[3,0],cesaret:[1,0],ilim:[0,1],ovgu:[2,0],hediye:[2,0]},
 hayal:{aile:[1,0],saka:[0,1],cesaret:[3,0],ilim:[2,0],ovgu:[1,0],hediye:[2,0]},ciddi:{aile:[2,0],saka:[0,2],cesaret:[1,1],ilim:[3,0],ovgu:[0,2],hediye:[1,0]},
 kusku:{aile:[2,0],saka:[0,1],cesaret:[0,2],ilim:[1,1],ovgu:[0,3],hediye:[1,1]}};
const YOL=[['aile','💬','Ailesini sor'],['saka','😄','Şaka yap'],['cesaret','⚔','Maceranı anlat'],['ilim','📜','Beyit oku'],['ovgu','🌹','İltifat et'],['hediye','🎁','Hediye ver']];
const SEN={aile:['Ailenizi, memleketinizi merak ettim; anlatır mısınız?','Köyünüzü, sofranızı özledim sanki; anlatsanıza.'],saka:['Dün handa öyle bir şey oldu ki...','Size bir fıkra anlatayım, gülmezseniz ben bilirim.'],
 cesaret:['Geçen sefer yolda haydutlarla karşılaştım...','Bir çölde üç gün susuz yürüdüm; hâlâ rüyama girer.'],ilim:['Bir beyit okuyayım: ...','Okuduğum bir şiir vardı, tam size göre.'],ovgu:['Gözlerinizdeki ışık bu şehrin güneşinden parlak.','Sizi görünce söz aklımdan uçtu.'],hediye:['Küçük bir armağanım var, kabul eder misiniz?','Sizin için getirdim.']};
function poemSay(){try{return Object.keys(((S.oz133||{}).bil)||{}).length;}catch(e){return 0;}}
function hediyeler(){return Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);}
function turAc(sh,k){const fav=FAV[KISILIK[k.kis].konu]||'merak';sh.hal=Math.random()<0.55?fav:rnd(Object.keys(HAL));sh.soz=rnd(HAL[sh.hal].s);sh.faz='sec';sh.son=null;sh.tur++;}
const _ac=sohbetAc;sohbetAc=function(id){const r=_ac.apply(this,arguments);const sh=S.sohbet;if(sh){sh.tur=null;sh.amac=null;}return r;};
window.__iknaBasla=function(amac){const sh=S.sohbet;if(!sh)return;const k=S.kisiler.find(x=>x.id===sh.id);if(!k)return;sh.amac=amac;sh.tur=0;sh.max=amac==='teklif'?5:4;sh.gk=0;sh.bik=0;sh.p=snap();sh.faz='sec';sh.sonuc=null;turAc(sh,k);};
function sec(n){const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);if(!sh||sh.faz!=='sec')return;
 let [ik,bk]=ETKI[sh.hal][n];let not='';
 if(n==='hediye'){const l=hediyeler();if(!l.length)return;const g=k.hediye,ver=l.includes(g)?g:l[0];S.stok[ver]--;if(ver===g){ik+=2;not=MALLAR[ver].ad+' tam sevdiği şeydi!';}else not=MALLAR[ver].ad+' için teşekkür etti.';}
 if(n==='ilim'){const pb=poemSay();if(pb>0){ik+=1;not='Öğrendiğin şiiri okudun.';}else if(S.beceri.bilgi>=25){ik=Math.max(0,ik-1);not='Bildiğin beyit az; kekeledin.';}else{ik=0;bk=1;not='Okuyacak beyit bilmiyorsun; sözün havada kaldı.';}}
 if(n==='cesaret'&&S.itibar<100){ik=0;bk=Math.max(bk,1);not='Anlatacak adın sanın yok; inandıramadın.';}
 const sans=Math.random();let sn='';if(sans<0.12){ik=Math.max(0,ik-1);bk++;sn='🎲 Şanssız an: tam sırasında biri girdi.';}else if(sans>0.88){ik++;sn='🎲 Şanslı an: ortam tam yerinde.';}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700+(window.__bcP?window.__bcP('hitabet')*.01:0)+kiyHit()/300);ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=3?'iyi':bk>=2?'kotu':ik>=1?'orta':'bos';
 sh.gk+=ik;sh.bik=clamp(sh.bik+bk-(kat==='iyi'?1:0),0,6);
 const tep={iyi:['(Gözleri parladı) Böyle konuşan birine az rastlanır.','(Güldü) Hoşuma gitti, devam et.'],orta:['Hımm, fena değil.','(Hafifçe gülümsedi.)'],bos:['(Omuz silkti.)','Peki...'],kotu:['(Yüzünü ekşitti) Bunu duymak istemezdim.','Böyle söz mü olur?']}[kat];
 sh.son={n,soz:rnd(SEN[n]),tepki:rnd(tep),ik,bk,kat,not:[not,sn].filter(Boolean).join(' ')};sh.faz='sonuc';kazan('hitabet',kat==='iyi'?3:1);}
function devam(){const sh=S.sohbet;if(!sh||sh.faz!=='sonuc')return;const k=S.kisiler.find(x=>x.id===sh.id);
 if(sh.bik>=6){sh.sebep='bik';bitir(sh,k);}else if(sh.tur>=sh.max){sh.sebep='tur';bitir(sh,k);}else turAc(sh,k);}
function bitir(sh,k){if(sh.amac){const am=sh.amac,esik=am==='teklif'?12:9;let d=sh.gk*2+Math.round(S.beceri.hitabet/100)+Math.round(kiyHit()/4);const ok=sh.sebep!=='bik'&&d>=esik;sh.tur=null;sh.amac=null;sh.faz=null;k.son=S.gun;k.konus++;
 if(ok){sh.iknaOk=am;const m=sohbetSec(am);sh.iknaOk=null;return m;}
 k.gonul=clamp(k.gonul-5,0,100);const ret={teklif:`${k.ad} teklifini nazikçe geri çevirdi: "Henüz hazır değilim... beni biraz daha tanımalısın."`,tavsiye:`${k.ad} başını iki yana salladı: "Babama böyle bir şey söyleyemem."`}[am]||`${k.ad} ikna olmadı.`;
 sh.sonuc={m:ret};S.son={metin:ret,chg:fark(sh.p).concat([[`💗 Gönül −5 (${k.gonul}/100)`,false]])};return;}
 let d=sh.gk*2;if(sh.sebep==='bik')d=Math.max(-6,d-8);d+=Math.round(S.beceri.hitabet/100);d+=Math.round(kiyHit()/4);
 k.gonul=clamp(k.gonul+d,0,100);k.son=S.gun;k.konus++;sh.d=d;sh.faz='son';
 const m=sh.sebep==='bik'?`${k.ad} sabrını yitirdi ve konuşmayı yarıda bıraktı.`:d>=18?`${k.ad} sohbetten çok memnun ayrıldı.`:d>=8?`${k.ad} gülümseyerek ayrıldı.`:d>0?`Sohbet nazikçe bitti.`:`${k.ad} pek ilgilenmedi.`;
 sh.sonM=m;S.son={metin:m,chg:fark(sh.p).concat([[`💗 Gönül ${isaret(d)} (${k.gonul}/100)`,d>0]])};}
const _sH=sohbetHTML;sohbetHTML=function(){const sh=S.sohbet;if(!sh||sh.tur==null)return _sH.apply(this,arguments);const k=S.kisiler.find(x=>x.id===sh.id);
 const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';const kul=k.kul||SEHIR_KULTUR(k.sehir);
 const ruh=sh.faz==='son'?(sh.d>=8?'mutlu':sh.d<0?'kizgin':'notr'):(sh.son?(sh.son.kat==='iyi'?'mutlu':sh.son.kat==='kotu'?'kizgin':'notr'):(k.tanis?'notr':'utangac'));
 const por=portre({tip:ptip,yas:k.yas,kul,seed:k.id+k.ad,ruh,konusuyor:true,uid:k.konus+'z'+sh.tur});const ad=k.tanis?esc(k.ad):'Bir yabancı';
 const bar=(v,m,c)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${c}"></i></span>`;
 if(sh.sonuc)return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason z"><div class="ikpor">${por}</div><h2>${ad}</h2><p>${esc(sh.sonuc.m)}</p><button class="go" data-a="sohbetKapat">Ayrıl</button></div></div>`;
 if(sh.faz==='son'){const tk=k.gonul>=70&&!S.es&&k.tanis;return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason ${sh.d>=0?'z':'y'}"><div class="ikpor">${por}</div><h2>${sh.d>=8?'💗 Güzel sohbet':sh.d>0?'🗣 Sohbet bitti':'🙁 Olmadı'}</h2><p>${esc(sh.sonM)}</p><p class="koc">💗 Gönül ${isaret(sh.d)} · şimdi ${k.gonul}/100</p>${tk?`<button class="go" data-a="sohbetSec" data-k="teklif">💍 ${S.cins==='kadin'?'Evlilik için aracı gönder':'Evlenme teklif et'}<small> · ${MEHIR[k.tur]} akçe</small></button>`:''}<button class="${tk?'chip':'go'}" data-a="sohbetKapat">🤝 Ayrıl</button></div></div>`;}
 if(sh.faz==='selam')return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">💬 ${ad}</div></div><div class="iksahne"><div class="ikpor">${por}</div><div class="ikbalon o">“${esc(k.yer==='lord'?'Bahçede bir yabancı...':k.yer==='han'?'Ocağın başında göz göze geldik.':'Dükkânda bir yabancı yüzü gördüm.')}”</div></div><button class="go ikdevam" data-a="krl" data-t="zs158" data-k="selam">🙏 Saygıyla selam ver, kendini tanıt</button><p class="dnot">Sohbet bitmeden ayrılamazsın. Konuşmayı iyi yürüt: karşındakinin ruh hâline uygun konuyu seç.</p></div>`;
 const S2=sh.son,H=HAL[sh.hal],gor=S.beceri.hitabet>=60||k.konus>=3;const hl=hediyeler();
 return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">💬 ${ad}</div><span class="iktur">Tur ${sh.tur}/${sh.max}</span></div>
 <div class="ikbar"><span>💗 Gönül</span>${bar(k.gonul+sh.gk*2,100,'linear-gradient(90deg,#c0508a,#ff8ab8)')}<b>${k.gonul}+${sh.gk*2}</b></div>
 <div class="ikbar"><span>😒 Sabır</span>${bar(sh.bik,6,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${sh.bik}/6</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}${S2&&S2.ik?`<b class="dsayi vur">+${S2.ik*2} gönül</b>`:''}${S2&&S2.bk>0?`<b class="dsayi yedi">+${S2.bk} bıkkınlık</b>`:''}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>${S2.not?`<p class="dnot">${esc(S2.not)}</p>`:''}`:`<div class="ikbalon o">“${esc(sh.soz)}”</div>`}
 <div class="ikhal">${gor?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne hissettiğini kestiremiyorsun <small>(hitabet 60 olunca ya da tanıdıkça görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="krl" data-t="zs158" data-k="sdevam">▶ Devam</button>`:`<div class="ikbtn">${YOL.map(([n,i,a])=>{const dis=n==='hediye'&&!hl.length;return `<button data-a="krl" data-t="zs158" data-k="ss" data-n="${n}" ${dis?'disabled':''}><b>${i}</b>${a}${n==='ilim'?`<small>${poemSay()?poemSay()+' şiir biliyorsun':'şiir öğren'}</small>`:n==='cesaret'?`<small>${S.itibar>=100?'itibarın yeter':'itibar 100'}</small>`:''}</button>`;}).join('')}</div>`}
 <p class="dnot">Sohbet bitmeden ayrılamazsın. Ruh hâline uygun konuyu seç; bilmediğin şeyle başarılı olamazsın, şans da işin içinde.</p></div>`;};
/* ---- tanış: takip soruları ---- */
const TD=[['Bu şehirde ne duydun, anlat bakalım.','sehir'],['Bana bir öğüt verir misin?','ogut'],['Sizi en çok ne düşündürüyor?','dusun']];
function tdCevap(P,k){const d={sehir:`"Çarşıda herkes kendi derdinde, evlat. Gözünü açık tut; en sessiz adam en çok bilendir."`,ogut:`"Sabırlı ol. Acele eden ayağını kaydırır; bekleyen yolunu bulur."`,dusun:`"Zamanın akışı... ${P.ad.split(' ')[0]} olarak çok şey gördüm, ama her sabah yine bir şey öğreniyorum."`};return d[k];}
const _tH=tanisHTML;tanisHTML=function(){const T=S.tanis;const tam=_tH.apply(this,arguments);if(!T||T.secildi==null)return tam;
 const bit=tanisBitti();const re=/<div class="chips">([\s\S]*)<\/div><\/div>$/;
 let ch;if(bit)ch='<button class="chip exit" data-a="tanisKapat">🚪 Veda et</button>';
 else{T.sor=T.sor||[];ch=TD.filter(x=>!T.sor.includes(x[1])).map(x=>`<button class="chip" data-a="krl" data-t="zs158" data-k="tdevam" data-n="${x[1]}">💬 ${x[0]}</button>`).join('')+'<button class="chip exit" data-a="tanisKapat">🚪 Veda et</button>';}
 const pr=`<p class="note" style="text-align:center">💬 Sohbet ${1+Math.min(T.devam||0,T.hedef||2)}/${1+(T.hedef||2)}${bit?' · tamamlandı':''}</p>`;
 let ek='';if(T.ek&&T.ek.length)ek=T.ek.map(x=>`<p class="note"><b>Sen:</b> ${x[0]}</p><p class="note"><b>${esc(SAHISLAR.find(y=>y.id===T.id).ad)}:</b> ${x[1]}</p>`).join('');
 return tam.replace(re,()=>ek+pr+'<div class="chips">'+ch+'</div></div>');};
/* ---- hancı: ek konular ve min tur ---- */
const HE={hayat:['Hancı, sen nasıl hancı oldun?','"Babamdan kaldı bu ocak. Gençken ben de yollara düşmek isterdim; ama yolcular geldi, yollar bana geldi." Gülümsedi.'],
 hikaye:['Bu handa duyduğun en tuhaf hikâye ne?','"Bir gece bir yolcu geldi, parası kadar korkusu vardı. Sabaha kadar kapıyı gözledi; kimse gelmedi. Ertesi gün erkenden çıktı gitti. Yolun sahipleri bazen yalnız korkunun kendisidir."']};
const _hk=hanciKonu;hanciKonu=function(k){if(HE[k]){const H=S.hanciKonus;if(H.sorulan.includes(k))return;H.sorulan.push(k);kazan('hitabet',3);H.ruh='mutlu';H.satir.push({kim:'sen',m:HE[k][0]},{kim:'o',m:HE[k][1]});return;}return _hk.apply(this,arguments);};
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'){const k=b.dataset.k;
 if(k==='selam'&&S.sohbet&&S.sohbet.faz==='selam'){const sh=S.sohbet,kk=S.kisiler.find(x=>x.id===sh.id);kk.tanis=true;sh.gk+=3;turAc(sh,kk);kaydet();render();return true;}
 if(k==='ss'&&S.sohbet){sec(b.dataset.n);kaydet();render();return true;}
 if(k==='sdevam'&&S.sohbet){devam();kaydet();render();return true;}
 if(k==='tdevam'&&S.tanis&&S.tanis.secildi!=null){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id),n=b.dataset.n;T.sor=T.sor||[];if(T.sor.includes(n))return true;T.sor.push(n);T.ek=T.ek||[];const q=TD.find(x=>x[1]===n)[0];T.ek.push([q,tdCevap(P,n)]);T.devam=(T.devam||0)+1;kazan('hitabet',3);}
 kaydet();render();return true;}
 return _kt.apply(this,arguments);};
/* görünüm: sohbet sırasında alt menü ve üst butonlar kapalı */
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(document.body&&document.body.classList)document.body.classList.toggle('zs',aktif());}catch(e){}return x;};
try{const st=document.createElement&&document.createElement('style');if(st&&document.head){st.textContent='body.zs #nav{display:none!important}body.zs #topbar .tbb{pointer-events:none;opacity:.35}body.zs .win{position:fixed;left:0;right:0;top:0;bottom:0;z-index:9000;margin:0;border:0;border-radius:0;overflow-y:auto;overflow-x:hidden;background:var(--bg,#14100c);padding:env(safe-area-inset-top) 0 calc(28px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}body.zs .win .tx{padding-left:14px;padding-right:14px}body.zs{overflow:hidden}';document.head.appendChild(st);}}catch(e){}

/* ===== TARİHİ KİŞİLER: ikna tarzı ön görüşme ===== */
const SEN2={aile:['Huzurunuzda bulunmak şeref, efendim.','Adınızı çok duydum; saygılarımı sunarım.'],saka:['Yolda duyduğum bir fıkra vardı...','Biraz neşe katmak istedim efendim.'],cesaret:['Yollarda nice tehlike atlattım efendim...','Korkmak bilmem; adımı sorun.'],ilim:['Okuduğum bir beyit aklıma geldi...','Bilgiye hürmetim büyüktür.'],ovgu:['Adınız şehirden şehre dolaşıyor.','Sizi görmek ömrüme değer.'],hediye:['Küçük bir armağanım var.','Kabul buyurursanız...']};
const YOL2=[['aile','🙇','Saygı göster'],['saka','😄','Şaka yap'],['cesaret','⚔','Cesaretini anlat'],['ilim','📜','Bilgini göster'],['ovgu','🌹','Öv'],['hediye','🎁','Armağan sun']];
function tInit(T){if(T.tur!=null)return;const P=SAHISLAR.find(x=>x.id===T.id);let h=0;for(const c of P.id)h=(h*31+c.charCodeAt(0))>>>0;T.baz=Object.keys(HAL)[h%5];T.tur=0;T.max=4;T.gk=0;T.bik=0;T.faz='ikna';tTur(T);}
function tTur(T){T.hal=Math.random()<0.6?T.baz:rnd(Object.keys(HAL));T.soz=rnd(HAL[T.hal].s);T.faz='ikna';T.son=null;T.tur++;}
function tSec(n){const T=S.tanis;if(!T||T.faz!=='ikna')return;let [ik,bk]=ETKI[T.hal][n];let not='';
 if(n==='hediye'){const l=hediyeler();if(!l.length)return;const ver=l[0];S.stok[ver]--;ik+=1;not=MALLAR[ver].ad+' armağan ettin.';}
 if(n==='ilim'){if(poemSay()>0){ik+=1;not='Öğrendiğin şiirle konuştun.';}else if(S.beceri.bilgi<25){ik=0;bk=1;not='Bilgin yetmedi; söz havada kaldı.';}}
 if(n==='cesaret'&&S.itibar<100){ik=0;bk=Math.max(bk,1);not='Adın sanın yok; inandıramadın.';}
 const sn=Math.random();let st='';if(sn<0.12){ik=Math.max(0,ik-1);bk++;st='🎲 Şanssız an: bir görevli lafı kesti.';}else if(sn>0.88){ik++;st='🎲 Şanslı an: tam yerinde bir söz oldu.';}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700+(window.__bcP?window.__bcP('hitabet')*.01:0));ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=3?'iyi':bk>=2?'kotu':ik>=1?'orta':'bos';T.gk+=ik;T.bik=clamp(T.bik+bk-(kat==='iyi'?1:0),0,6);
 const tep={iyi:['(Başını salladı) Seni dinlemeye değer.','(Gülümsedi) Akıllı bir yolcusun.'],orta:['Hımm.','(Dikkatle süzdü.)'],bos:['(Sessiz kaldı.)','Peki.'],kotu:['(Kaşlarını çattı) Bu yakışmadı.','Haddini aştın.']}[kat];
 T.son={soz:rnd(SEN2[n]),tepki:rnd(tep),ik,bk,kat,not:[not,st].filter(Boolean).join(' ')};T.faz='sonuc';kazan('hitabet',kat==='iyi'?3:1);}
function tDevam(){const T=S.tanis;if(!T||T.faz!=='sonuc')return;if(T.bik>=6||T.tur>=T.max){T.faz='sec';T.carpan=T.gk>=7?1:T.gk>=3?0.7:0.4;T.bikti=T.bik>=6;if(T.bekle!=null){const i=T.bekle;T.bekle=null;try{const m=tanisSec(i);if(m)S.son=Object.assign({metin:m},S.son&&S.son.chg?{chg:S.son.chg}:{});}catch(e){}}}else tTur(T);}
const _tH2=tanisHTML;tanisHTML=function(){const T=S.tanis;if(!T)return _tH2.apply(this,arguments);if(T.secildi==null&&T.tur!=null&&T.faz!=='sec')return tIknaHTML(T);
 let h=_tH2.apply(this,arguments);if(T.secildi==null&&T.carpan!=null){const m=T.carpan>=1?'🤝 Güvenini kazandın; ödül tam.':T.carpan>=0.7?'🙂 Fena izlenim bırakmadın; ödül %70.':'😐 Soğuk bir tanışma oldu; ödül %40.';h=h.replace('<div class="chips">',()=>`<p class="note" style="text-align:center">${m}</p><div class="chips">`);}return h;};
function tIknaHTML(T){const P=SAHISLAR.find(x=>x.id===T.id);const por=portre(Object.assign({uid:'ts'},P.p,{ruh:T.son?(T.son.kat==='iyi'?'mutlu':T.son.kat==='kotu'?'kizgin':'notr'):'notr',konusuyor:true}));
 const bar=(v,m,c)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${c}"></i></span>`;const S2=T.son,H=HAL[T.hal],gor=S.beceri.hitabet>=60;const hl=hediyeler();
 return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">⭐ ${esc(P.ad)}</div><span class="iktur">Tur ${T.tur}/${T.max}</span></div>
 <div class="ikbar"><span>🤝 Güven</span>${bar(T.gk,7,'linear-gradient(90deg,#3a9a4a,#8ee08a)')}<b>${T.gk}/7</b></div>
 <div class="ikbar"><span>😒 Sabır</span>${bar(T.bik,6,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${T.bik}/6</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>${S2.not?`<p class="dnot">${esc(S2.not)}</p>`:''}`:`<div class="ikbalon o">${tur1(T,P)}</div>`}
 <div class="ikhal">${gor?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne düşündüğünü kestiremiyorsun <small>(hitabet 60 olunca görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="krl" data-t="zs158" data-k="tdv">▶ Devam</button>`:`<div class="ikbtn">${YOL2.map(([n,i,a])=>`<button data-a="krl" data-t="zs158" data-k="tsc" data-n="${n}" ${n==='hediye'&&!hl.length?'disabled':''}><b>${i}</b>${a}</button>`).join('')}<button data-a="tanisKapat"><b>🚪</b>İzin iste, ayrıl</button></div>`}
 ${S2?'<button class="chip exit" data-a="tanisKapat">🚪 İzin iste, ayrıl</button>':''}<p class="dnot">Önce güvenini kazan: ödülün büyüklüğü bu görüşmeye bağlı. Ayrılırsan sonra kaldığın yerden sürer.</p></div>`;}
function tur1(T,P){return T.tur===1&&!T.son?P.giris:'“'+esc(T.soz)+'”';}
/* ===== HANCI: normal sohbet ekranı (tur, sabır, ruh hâli yok; sorulan cevaplanır, istenince çıkılır) ===== */
const HSOR={haber:'🧺 Çarşıdan haber sor',lord:'🏛 Lordu sor',dedikodu:'🗣 Başka şehirleri sor',intikam:'🗡 Kızıl akrepli adamları sor',is:'📜 İş var mı?',hayat:'🏠 Hayat hikâyesini sor',hikaye:'📖 Bir hikâye anlattır',ismarla:'🍵 Şerbet ısmarla'};
function hAcik(H){return Object.keys(HSOR).filter(k=>!H.sorulan.includes(k)&&(k!=='intikam'||(S.intikam&&!S.intikam.bitti))&&(k!=='ismarla'||!H.keyif));}
function hSec(k){const H=S.hanciKonus;if(!H||!hAcik(H).includes(k)||(k==='ismarla'&&S.para<3))return;hanciKonu(k);}
hanciKonusHTML=function(){const H=S.hanciKonus;if(!H)return '';const c=H.c,[hn,hc]=HANLAR[c],op=hAcik(H),n=H.satir.length,sen=n>1&&H.satir[n-2].kim==='sen'?H.satir[n-2].m:'';
 const por=portre({tip:'hanci',kul:SEHIR_KULTUR(c),seed:c+'hanci',ruh:H.ruh||'notr',konusuyor:true,uid:n});
 return `<div class="duelfs iknafs sohbetfs">${fsArka('meyhane')}<div class="dust"><div class="dad2">💬 ${esc(hc)}</div><span class="iktur">📍 Han</span></div><div class="sfic">${sen?`<p class="sfinfo"><b>Sen:</b> ${esc(sen)}</p>`:''}${diyalogHTML(por,hc,'Hancı · '+hn,H.satir[n-1].m,'o')}${op.length?`<div class="chips tilegrid">${op.map(k=>`<button class="chip" data-a="krl" data-t="zs158" data-k="hsc" data-n="${k}" ${k==='ismarla'&&S.para<3?'disabled':''}>${HSOR[k]}${k==='ismarla'?'<small>3 akçe · doğrusunu söyler</small>':''}</button>`).join('')}</div>`:''}<button class="go" data-a="hanciKapat">👋 Hoşça kal de</button></div></div>`;};
const _kt3=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'){const k=b.dataset.k;
 if(k==='tsc'&&S.tanis){tSec(b.dataset.n);kaydet();render();return true;}
 if(k==='tdv'&&S.tanis){tDevam();kaydet();render();return true;}
 if(k==='hsc'&&S.hanciKonus){hSec(b.dataset.n);kaydet();render();return true;}
 }
 return _kt3.apply(this,arguments);};
/* tanisSec: güven çarpanı */
const _ts=tanisSec;tanisSec=function(i){const T=S.tanis;if(T&&T.secildi==null&&T.carpan==null){T.bekle=i;tInit(T);return null;}if(!T||T.carpan==null||T.carpan>=1)return _ts.apply(this,arguments);const P=SAHISLAR.find(x=>x.id===T.id),C=P.sec[i];if(!C)return _ts.apply(this,arguments);const eo=C.e;
 if(eo){const e=Object.assign({},eo);if(e.para)e.para=Math.round(e.para*T.carpan);if(e.itibar)e.itibar=Math.max(1,Math.round(e.itibar*T.carpan));if(e.beceri){e.beceri=Object.assign({},e.beceri);Object.keys(e.beceri).forEach(x=>e.beceri[x]=Math.max(1,Math.round(e.beceri[x]*T.carpan)));}C.e=e;}
 try{return _ts.apply(this,arguments);}finally{C.e=eo;}};
})();
/* ===== ADIM 158b: SOFRA SÜREKLİ AÇIK KALMASIN ===== */
(function(){
function secSon(h,i){let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=i;while((m=re.exec(h))){if(m[0]==='</div>'){d--;if(d===0)return m.index+6;}else d++;}return -1;}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(typeof h!=='string')return h;
 try{if(k!=='lord'){UI.sofraAcik=null;return h;}
  if(UI.sofraAcik&&UI.sofraAcik!==S.sehir)UI.sofraAcik=null;
  const i=h.indexOf('<div class="sec"><h4>🍽 ');if(i<0)return h;
  const e=secSon(h,i);if(e<0)return h;const sec=h.slice(i,e);
  if(sec.indexOf('data-k="takdim"')>=0||sec.indexOf('Lord seni henüz yakın')>=0)return h; /* henüz oturulmadı: tek seferlik giriş */
  const sc=h.indexOf('<div class="sfscene">');const bas=(sc>=0&&sc<i)?sc:i;
  if(UI.sofraAcik===S.sehir){return h.slice(0,e)+'<div class="chips"><button class="chip exit" data-a="krl" data-t="zs158" data-k="kalk">🚪 Sofradan kalk</button></div>'+h.slice(e);}
  const bos=`<div class="sec"><h4>🍽 Lordun sofrası</h4><div class="chips"><button class="chip" data-a="krl" data-t="zs158" data-k="sofra" ${S.aktif||S.savas||S.duello||S.enc?'disabled':''}>🍽 Sofraya otur<small>Hanımefendiyle sohbet, armağan, şiir.</small></button></div></div>`;
  return h.slice(0,bas)+bos+h.slice(e);
 }catch(x){if(window.console)console.error('sf158',x);}return h;}});
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='zs158'){const k=b.dataset.k;
  if(k==='sofra'){UI.sofraAcik=S.sehir;render();return true;}
  if(k==='kalk'){UI.sofraAcik=null;render();return true;}}
 const r=_kt.apply(this,arguments);
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='sir135'&&b.dataset.k==='takdim'){UI.sofraAcik=S.sehir;try{render();}catch(e){}}
 return r;};
/* sekme/panel kapanınca sofradan kalkılır */
const _r=render;render=function(){try{if(S&&(S.panel!=='lord'||S.ekran!=='oyun'))UI.sofraAcik=null;}catch(e){}return _r.apply(this,arguments);};
})();

/* ===== ADIM 158c: EVLİLİK ETKİLEŞİMİ ===== */
(function(){
const CD={hed:3,sofra:7,cocuk:2};
const E=()=>S.evl=S.evl||{cd:{}};
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const bek=n=>Math.max(0,((E().cd[n]||-99)+CD[n])-S.gun);
function hed(){return Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);}
const _a=aileHTML;aileHTML=function(){let h=_a.apply(this,arguments);const k=es();if(!k)return h;
 const bos=S.aktif||S.savas||S.duello||S.enc;const hl=hed();const cocuk=(S.cocuklar||[]).length;
 const mut=k.gonul,durum=mut>=80?'🥰 Çok mutlu':mut>=60?'😊 Huzurlu':mut>=35?'😐 Soğuk':'💔 Küskün';
 h+=`<div class="sec"><h4>💍 Evlilik · ${esc(k.ad)}</h4><p class="note">Durum: <b>${durum}</b> · gönül ${mut}/100. İlgilenmezsen zamanla soğur; mutlu evlilik arada destek ve huzur getirir.</p><span class="bar"><i style="width:${mut}%;background:linear-gradient(90deg,#c0508a,#ff8ab8)"></i></span><div class="chips">`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="esg" ${bos||k.son===S.gun?'disabled':''}>💬 Eşinle sohbet et<small>${k.son===S.gun?'Bugün konuştunuz':'Cilveli bir sohbet; gönül artar'}</small></button>`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="esh" ${bos||!hl.length||bek('hed')?'disabled':''}>🎁 Armağan ver<small>${!hl.length?'Elinde hediye yok':bek('hed')?bek('hed')+' gün sonra':'Gönül +6'}</small></button>`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="ess" ${bos||S.para<50||bek('sofra')?'disabled':''}>🍽 Aile sofrası kur · 50 akçe<small>${bek('sofra')?bek('sofra')+' gün sonra':'Gönül +5, itibar küçük artar'}</small></button>`+
 (cocuk?`<button class="chip" data-a="krl" data-t="zs158" data-k="esc" ${bos||bek('cocuk')?'disabled':''}>👶 Çocuklarla vakit geçir<small>${bek('cocuk')?bek('cocuk')+' gün sonra':'Gönül +3'}</small></button>`:'')+`</div></div>`;
 return h;};
function sonuc(m,d,soz){const k=es(),p=snap();k.gonul=clamp(k.gonul+d,0,100);const chg=fark(p).concat([[`💗 Gönül ${isaret(d)} (${k.gonul}/100)`,d>0]]);
 if(soz){S.konusma={anlat:m,soz,chg,ad:k.ad,kim:'Eşin',p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu'}};S.son=null;}else S.son={metin:m,chg};}
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'&&/^es[ghsc]$/.test(b.dataset.k)){const k=es(),t=b.dataset.k;if(!k||S.aktif||S.savas||S.duello||S.enc)return true;
  if(t==='esg'){if(k.son===S.gun)return true;sohbetAc(k.id);UI.sekme='harita';S.panel=null;S.mod='sehir';}
  else if(t==='esh'){const l=hed();if(!l.length||bek('hed'))return true;const g=k.hediye,ver=l.includes(g)?g:l[0];S.stok[ver]--;E().cd.hed=S.gun;sonuc(`${k.ad}, ${MALLAR[ver].ad.toLocaleLowerCase('tr')} armağanını ${ver===g?'çok sevdi':'memnuniyetle aldı'}.`,ver===g?9:6,ver===g?rnd(['Bunu nereden bildin? Tam da istediğim şeydi!','Yine aklında tutmuşsun… Seni nasıl sevmeyeyim?']):rnd(['Ne güzel düşünmüşsün, eline sağlık.','Sağ ol. Senin gönderdiğin her şey bana kıymetli.']));}
  else if(t==='ess'){if(S.para<50||bek('sofra'))return true;S.para-=50;E().cd.sofra=S.gun;itibarEkle(Math.max(1,Math.round(8/namBolen())));sonuc(`Evde aile sofrası kurdunuz; mumlar yandı, yemekler sıcak geldi.`,5,rnd(['Böyle akşamlar olsun hep. Sofrada sen olunca ev başka türlü ısınıyor.','Bugün pazarda ne duydum biliyor musun? Dur, anlatayım… Ama önce şu pilavdan bir kaşık daha al.',...((S.cocuklar||[]).length?['Çocuklar bütün gün seni sordu. Yine yollara düşmeden biraz otur bizimle.']:['Bütün gün seni bekledim. Yine yollara düşmeden biraz otur benimle.']),'Sofranın bereketi dirlikten gelir derdi annem. Haklıymış.']));}
  else if(t==='esc'){if(bek('cocuk'))return true;E().cd.cocuk=S.gun;sonuc(`Çocuklarla avluda oynadın; ${k.ad} kapının eşiğinden sizi izledi.`,3,rnd(['Bak, sana nasıl benziyorlar. Küçüğü kılıç tutar gibi değnek sallıyor!','Seni görünce yüzleri nasıl aydınlanıyor, fark ettin mi?','Büyüyünce tıpkı sana benzeyeceklermiş. Ben de dua ediyorum.','Bunlar seni özlüyor. Daha sık eve uğra, olur mu?']));}
  kaydet();render();return true;}
 return _kt.apply(this,arguments);};
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{const k=es();if(k&&!S.olum){
  if(S.gun%15===0&&S.gun-(k.son||-99)>20&&k.gonul>20)k.gonul-=2;
  if(S.gun%30===5){if(k.gonul>=70&&S.gun-(k.son||-99)<=45){S.para+=80;toast(`💍 ${k.ad} işlerinde destek oldu: +80 akçe`);}else if(k.gonul<30)toast(`💔 ${k.ad} küskün; biraz ilgilen.`);}}}catch(e){}return r;};
})();

/* ===== ADIM 158d: KAYDIRMASIZ SAYFALAMA (her şey ekrana sığar, menüler sayfa sayfa) ===== */
(function(){
if(typeof document==='undefined'||!document.body||!document.createElement)return;
const css=document.createElement('style');css.textContent='html body #app .harsheet .harust159.harust159{top:32px!important;margin-bottom:8px!important}.sec,.win>.tx,.win>.chips{content-visibility:visible!important}body.pgz #app .win{zoom:var(--pgz,1)!important}body.tekuzun #app [data-uzun]{display:none!important}.harsar text.klbl:not(.ordulbl){display:none!important}.harsheet{font-size:13px!important;transform:translateY(calc(100% - 96px))}.harsheet p,.harsheet .note{font-size:13px!important;margin:3px 0!important;line-height:1.35!important}.harsheet .chip{min-height:38px!important;padding:5px 8px!important;font-size:13px!important}.harsheet .chip small{display:none!important}.harsheet .chips.tilegrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:5px!important}.harsheet .chips.tilegrid .chip{min-width:0!important;margin:0!important;min-height:52px!important;font-size:11px!important}.harsheet .chips.tilegrid .chip .ti{width:26px!important;height:26px!important;font-size:15px!important}.harust159{display:flex!important;flex-direction:column;gap:5px;margin:0 0 6px!important;position:sticky;top:44px;z-index:3;background:var(--card);padding:4px 8px}.harust159 .chip{width:100%;justify-content:center;font-weight:700}.harsheet .detaybtn{display:none!important}body.teksahne.panelkomp #app .win .asahne,body.teksahne.panelkomp #app .win .sfscene{display:none!important}.dukslot{margin:4px 0!important}.dukslot button{padding:5px 2px!important;font-size:11px!important;min-height:32px!important}.mlist.tek3{grid-template-columns:repeat(3,1fr)!important}.mlist.tek3>.mal{padding:3px 5px!important}.mlist.tek3>.mal .mad b{font-size:11px!important}.mlist.tek3>.mal .mfi{font-size:11px!important;line-height:1.1}.mlist.tek3>h5{font-size:11px!important;margin:3px 0 0!important}body.tekuzun #app .sec:has(>.kmal){display:grid!important;grid-template-columns:1fr 1fr;gap:5px}body.tekuzun #app .sec:has(>.kmal)>:not(.kmal){grid-column:1/-1}body.tekuzun #app .kmal{padding:5px!important;margin:0!important;flex-wrap:wrap!important;gap:3px!important}body.tekuzun #app .kmal .kik{font-size:19px!important}body.tekuzun #app .kmal .kad small,body.tekuzun #app .kmal .kfi{display:none!important}body.tekuzun #app .kmal .kad b{font-size:11px!important}body.tekuzun #app .kmal .kbt{width:100%;display:flex;gap:3px}body.tekuzun #app .kmal .kbt .chip{flex:1;min-height:32px!important;padding:3px!important;font-size:11px!important;margin:0!important}.mlist.tek3>.mal .mik{display:none!important}.mlist.tek3>.mal{flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:4px 6px!important}.mlist.tek3>.mal .mfi{align-self:flex-end}.kompakt5{display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:3px!important}.kompakt5 .chip{min-width:0!important;min-height:38px!important;padding:3px 1px!important;font-size:11px!important;margin:0!important}.kompakt5 .chip .ti{width:20px!important;height:20px!important;font-size:13px!important}.kompakt5 .chip small{display:none!important}.tekgrid{display:grid!important;grid-template-columns:1fr 1fr;gap:4px}.tekgrid>h5,.tekgrid>.detay{grid-column:1/-1;margin:4px 0 0!important}.tekgrid>.mal{margin:0!important;padding:5px 6px!important;min-height:0!important;gap:4px!important;font-size:11px!important;align-items:center}.tekgrid>.mal .mik{font-size:17px!important;width:22px!important;min-width:22px!important}.tekgrid>.mal .mad small{display:none!important}.tekgrid>.mal .mfi small{display:none!important}.tekgrid>.mal .mad b{font-size:11px!important;line-height:1.15}.tekgrid>.mal .mfi{font-size:11px!important}body.ekkar #app .win .sk>.bar{flex:1 1 auto!important;min-width:40px!important;width:auto!important;margin:0 6px!important}body.ekkar #app .win .sk>b{min-width:22px;text-align:right}body.panelkomp #app .win .chips.tilegrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:5px!important;margin:5px 0!important}body.panelkomp #app .win .chips.tilegrid .chip{min-width:0!important;margin:0!important;min-height:64px!important;padding:6px 3px!important;font-size:11px!important;line-height:1.15!important}body.panelkomp #app .win .chips.tilegrid .chip .ti{width:32px!important;height:32px!important;font-size:17px!important;margin-bottom:3px!important}body.panelkomp #app .win .chips.tilegrid .chip small{font-size:11px!important}body.panelkomp #app .win .asahne{height:auto!important;max-height:clamp(110px,24vh,190px)}body.panelkomp #app .win .asahne>svg:first-child{position:static!important;transform:none!important;width:100%!important;height:auto!important;display:block}body.mulkp #app .win .chips{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:5px!important;margin:4px 0!important}body.mulkp #app .win .chips .chip{min-width:0!important;margin:0!important;font-size:11px!important;padding:6px 4px!important;min-height:50px!important;line-height:1.15!important}body.mulkp #app .win .chips .chip .ti{width:26px!important;height:26px!important;font-size:15px!important}body.hansek #app .win .asahne{max-height:80px!important;overflow:hidden}body.hansek #app .win .tilegrid .chip small,body.hansek #app .win .tilegrid .chip small[data-uzun]{display:-webkit-box!important;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;font-size:11px!important;line-height:1.2;opacity:.85}body.mulkp #app .win .asahne,body.mulkp #app .win>svg{max-height:110px!important;overflow:hidden}body.panelkomp #app .win .chips.tilegrid.k2{grid-template-columns:repeat(3,1fr)!important}body.lordp #app .win .sfscene,body.lordp #app .win .diyalog~.diyalog{display:none!important}body.lordp #app .win .asahne{max-height:120px!important;overflow:hidden}body.lordp #app .win .diyalog{zoom:.7}body.lordp #app .win>p.muted{padding:0 10px}.lordgrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:5px!important}.lordgrid .chip{min-width:0!important;margin:0!important;min-height:54px!important;padding:5px 3px!important;font-size:11px!important;line-height:1.15!important;flex-direction:column!important;justify-content:center!important;text-align:center!important}.lordgrid .chip .ti{width:26px!important;height:26px!important;font-size:15px!important}.lordgrid .chip small{display:none!important}.lordalt{display:flex;align-items:center;gap:8px;margin:6px 0 4px;padding:4px 6px;border-radius:12px;background:rgba(0,0,0,.25)}.lordalt .chip{flex:0 0 52px!important;width:52px!important;max-width:52px!important;padding:0!important;min-height:38px!important;min-width:44px!important;margin:0!important;justify-content:center;font-size:19px!important}.lordalt b{font-size:15px;color:#f3d27a}.lordalt small{margin-left:auto;font-size:11px;opacity:.75}body #app .win .chips.lordgrid.lordalt2.tilegrid,body #app .win .chips.lordgrid.lordalt2{grid-template-columns:repeat(2,1fr)!important}.lordalt2 .chip{min-height:84px!important;font-size:13px!important}.lordalt2 .chip small{display:block!important;font-size:11px!important;opacity:.8;margin-top:2px}.lordalt2 .chip .ti{width:34px!important;height:34px!important;font-size:19px!important}.lordkat .chip{min-height:72px!important;font-size:13px!important}.lordkat .chip small{display:block!important;font-size:11px!important;opacity:.8}.lordkat .chip .ti{width:32px!important;height:32px!important;font-size:19px!important}body.lordp #app .win h4{margin:4px 0 1px!important;font-size:11px!important}body.lordp #app .win>p.muted{font-size:11px!important;margin:2px 0!important}body.ekkar #app .win .sk{display:inline-flex!important;width:calc(50% - 6px)!important;margin:1px 3px!important;vertical-align:top;font-size:13px!important}body.oyunkomp #topbar{zoom:.84;padding-top:calc(3px + env(safe-area-inset-top,0px))!important;padding-bottom:0!important;margin-bottom:0!important}body.oyunkomp .hedefserit{padding:2px 8px!important;margin:2px 10px!important;font-size:11px!important;min-height:0!important}body.oyunkomp .hedefserit small{display:none!important}body.oyunkomp .hedefserit~.hedefserit,body.oyunkomp .kocbar~.hedefserit{display:none!important}body.oyunkomp .akis{padding:2px 8px!important;margin:2px 10px 0!important;font-size:11px!important}body.sehirkomp .akis,body.panelkomp .akis{display:none!important}body.oyunkomp #nav button{padding:2px 2px 1px!important;font-size:11px!important}body.oyunkomp #nav button b{width:28px!important;height:28px!important;font-size:15px!important;margin-bottom:0!important}#pgbar{display:none!important}body.sehirkomp .sehirtiles .tile{min-height:0!important;padding:4px 1px 3px!important;background:transparent!important;border:none!important;box-shadow:none!important}body.sehirkomp .sehirtiles .tile .ti{width:40px;height:40px;display:flex!important;align-items:center;justify-content:center;margin:0 auto 2px;border-radius:50%;border:1.5px solid var(--gold3,#b08a3e);background:radial-gradient(circle at 40% 35%,#4a3420,#1e140b);font-size:19px!important}body.sehirkomp .sehirtiles .tile b{font-size:11px!important}body.pgnote2 #app [data-uzun]{display:none!important}body.pgz #app .win .sk{padding:0!important;margin:1px 0!important;min-height:0!important;line-height:1.15!important}body.pgz #app .win h4{margin:3px 0 1px!important}body.pgnote2.panelkomp #app .win .diyalog,body.pgnote2.panelkomp #app .win .asahne,body.pgnote2.panelkomp #app .win .sfscene{display:none!important}body.panelkomp #app .win .mal{padding:4px 8px!important;min-height:38px!important;margin:3px 0!important;gap:6px!important;font-size:13px!important}body.panelkomp #app .win .mal .ti,body.panelkomp #app .win .mal>span:first-child{font-size:19px!important}body.panelkomp #app .win .segtile button,body.panelkomp #app .win .tucsek button{min-height:34px!important;padding:3px 4px!important;font-size:11px!important;flex-direction:row!important;gap:4px!important}body.panelkomp #app .win .segtile button .ti,body.panelkomp #app .win .tucsek button .ti{width:auto!important;height:auto!important;font-size:15px!important}body.pgnote #app .win .tavsiye{display:none!important}body.pgnote #app .win .kuloz{display:none!important}body.pgnote #app .win p.note,body.pgnote #app .win small,body.pgnote #app .win .muted{display:none!important}body.panelkomp #topbar{zoom:.86;padding-top:calc(3px + env(safe-area-inset-top,0px))!important;padding-bottom:0!important;margin-bottom:0!important}body.panelkomp .hedefserit{padding:3px 8px!important;margin:2px 10px!important;font-size:11px!important;min-height:0!important}body.panelkomp .hedefserit small{display:none!important}body.panelkomp .hedefserit~.hedefserit{display:none!important}body.panelkomp #nav button{padding:2px 2px 1px!important;font-size:11px!important}body.panelkomp #nav button b{width:28px!important;height:28px!important;font-size:15px!important;margin-bottom:0!important}body.panelkomp .win{padding-top:3px!important;padding-bottom:4px!important}body.panelkomp .win>h3.sabit{padding:3px 8px!important;min-height:0!important;margin:0!important;font-size:13px!important;line-height:1.2!important}body.panelkomp .geri{width:28px!important;height:28px!important;font-size:15px!important;min-height:0!important}body.panelkomp .win>.loc{display:none!important}body.panelkomp .asahne{height:96px!important}body.panelkomp .asahne>svg:first-child{position:absolute!important;left:0;top:50%;transform:translateY(-50%);width:100%;height:auto}#pgbar .pgt{display:none!important}.kktabs{flex-wrap:wrap!important;overflow-x:visible!important}body.panelkomp #pgbar{gap:2px;padding-top:3px;padding-bottom:3px}body.panelkomp #pgbar button{padding:5px 10px}#app button:not(.tile):not(.mal){min-height:34px}#app .detaybtn{min-height:36px!important}body.sehirkomp #topbar{zoom:.86;padding-top:calc(3px + env(safe-area-inset-top,0px))!important;padding-bottom:0!important;margin-bottom:0!important}body.sehirkomp .hedefserit{padding:3px 8px!important;margin:2px 10px!important;font-size:11px!important;min-height:0!important}body.sehirkomp .hedefserit small{display:none!important}body.sehirkomp #nav button{padding:2px 2px 1px!important;font-size:11px!important}body.sehirkomp #nav button b{width:28px!important;height:28px!important;font-size:15px!important;margin-bottom:0!important}body.sehirkomp #nav button.on b{transform:scale(1.08)!important}body.sehirkomp .win{padding-top:4px!important;padding-bottom:4px!important}body.sehirkomp .win>h3{padding:3px 0!important;margin:0 0 3px!important;font-size:15px!important;min-height:0!important;line-height:1.2!important}body.sehirkomp .win{position:relative;padding-left:0!important;padding-right:0!important}body.sehirkomp .win>h3{position:absolute!important;top:8px;left:50%;transform:translateX(-50%);z-index:3;margin:0!important;padding:2px 14px!important;width:auto!important;border-radius:8px;background:rgba(60,10,16,.82)!important;font-size:13px!important}body.sehirkomp .win>svg{width:100%;max-height:none;height:clamp(150px,calc(100vh - 520px),300px);border-radius:12px;display:block;margin:0 0 4px}body.sehirkomp .win>.chips>p.note,.win:has(.sehirtiles)>.chips>p.note{display:none!important}body.sehirkomp .sehirtiles{padding:0 8px;gap:6px!important}body.sehirkomp .sehirtiles .tile{min-height:50px!important;border-radius:14px!important;padding:3px 1px!important}body.sehirkomp .sehirtiles .tile .ti{font-size:19px!important}body.sehirkomp .sehirtiles .tile b{font-size:11px!important}body.sehirkomp .win>.chips,body.sehirkomp .win>.sehirbilgi,body.sehirkomp .win>.olay,body.sehirkomp .win>.chg{margin-left:8px!important;margin-right:8px!important}body.sehirkomp .win .chips.tilegrid .chip{min-width:0!important;overflow:hidden!important}body.sehirkomp .win .chips.tilegrid .chip *{white-space:normal!important;min-width:0}body.sehirkomp .win .tiles{margin:4px 0!important}body.sehirkomp .sehirtiles .tile{min-height:48px!important}body.sehirkomp .sehirtiles .tile .ti{font-size:19px!important}body.sehirkomp .win .chips.tilegrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important;margin:4px 0!important}body.sehirkomp .win .chips.tilegrid .chip{min-height:40px!important;padding:3px 5px!important;font-size:11px!important;line-height:1.15!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;text-align:left!important;gap:5px!important;border-radius:10px!important}body.sehirkomp .tilegrid .chip .ti{width:24px!important;height:24px!important;font-size:15px!important;flex:none!important;border-width:1px!important}body.sehirkomp .win .chips.tilegrid .chip small,body.sehirkomp .win .detaybtn,body.sehirkomp .win .sec>p.note{display:none!important}body.sehirkomp .win .sec{margin:4px 0!important;padding:0!important}body.sehirkomp .win .sec h4{margin:2px 0!important;font-size:13px!important}body.sehirkomp .win .sehirbilgi{margin:4px 0 0!important}body.sehirkomp .win .sehirbilgi summary{padding:6px 8px!important;font-size:13px!important}body.sehirkomp #pgbar .pgr{padding:0!important}body.pgsik #app .win p,body.pgsik #app .win .note,body.pgsik #app .win .sec{margin-top:2px!important;margin-bottom:2px!important}body.pgsik #app .win{padding-top:6px!important;padding-bottom:6px!important}body.pgsik #app .win h3,body.pgsik #app .win h4{margin:4px 0 3px!important}body.pgsik:not(.sehirkomp) #app .win{zoom:.92}body.pgsik:not(.sehirkomp) #app .win .envust{zoom:.88}body.pgsik #app .win .kutugrid{zoom:.92}body.pgsik #app .win .gap,body.pgsik #app .win br{display:none}#pgbar{position:fixed;left:0;right:0;z-index:35;display:flex;flex-direction:column;gap:5px;padding:5px 58px 5px 8px;background:var(--bg);border-top:1px solid var(--line);font-size:13px}#pgbar button{min-width:64px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--fg);font-size:15px;font-weight:700}#pgbar button[disabled]{opacity:.3}#pgbar .pgr{display:flex;justify-content:center;align-items:center;gap:8px}#pgbar .pgt{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}#pgbar .pgt button{min-width:0;padding:4px 8px;font-size:13px;border-radius:8px}#pgbar .pgt button.on{background:var(--accent);color:#1a1208}#pgbar .pgl{flex:1;text-align:center;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}#pgbar .pgd{color:var(--accent)}body.pgon{overflow:hidden;height:100dvh}';
(document.head||document.documentElement).appendChild(css);
function temizle(app){app.querySelectorAll('[data-pgh]').forEach(e=>{e.style.display=e.getAttribute('data-pgd')||'';e.removeAttribute('data-pgh');e.removeAttribute('data-pgd');});}
function gizle(son){const b=document.getElementById('pgbar');if(b)b.style.display='none';document.body.classList.toggle('pgon',!!son);}
function uygula(){try{
 const app=document.getElementById('app');if(!app||typeof S==='undefined'||!S){gizle();return;}
 if(S.ekran==='baslangic'){gizle(true);return;}
 temizle(app);
 document.body.classList.toggle('panelkomp',!!(S.ekran==='oyun'&&S.panel&&UI.sekme==='harita'&&!S.sohbet&&!S.tanis&&!S.hanciKonus&&!app.querySelector('.duelfs')));document.body.classList.toggle('sehirkomp',!!(S.ekran==='oyun'&&UI&&UI.sekme==='harita'&&S.mod==='sehir'&&!S.panel&&!S.sohbet&&!S.tanis&&!S.hanciKonus&&!app.querySelector('.duelfs')&&app.querySelector('.sehirtiles')));
 if(window.__pgOff){gizle(false);return;}
 if(app.querySelector('.duelfs')||(UI&&UI.sekme==='harita'&&S.mod==='dunya'&&!S.panel&&!S.sohbet&&!S.tanis&&!S.hanciKonus)){gizle(false);
  try{const sh=document.getElementById('harSheet'),nv=document.getElementById('nav');if(sh&&nv){sh.style.bottom=(nv.getBoundingClientRect().height+4)+'px';const hd=sh.querySelector('.harhandle');const bs=[...sh.querySelectorAll('[data-a="sehreDon"],[data-a="yolaCik"],[data-a="sehreGir"]')];if(hd&&bs.length){let w=sh.querySelector('.harust159');if(!w){w=document.createElement('div');w.className='chips harust159';hd.after(w);}let mv=false;bs.forEach(b=>{if(b.parentElement!==w){w.appendChild(b);mv=true;}});if(mv)sh.scrollTop=0;}}}catch(e){}
  return;}
 /*159e: sayfa menüsü yok; tek ekran: gereksiz yazıyı gizle, gerekirse az küçült, sığmazsa aşağı kayar*/
 {const B=document.body;['pgz','pgnote','pgnote2','pgsik','pgon','tekuzun','teksahne','ekkar','lordp','mulkp','hansek','dzkisa','dzdiyalog'].forEach(c=>B.classList.remove(c));B.style.removeProperty('--pgz');
  B.classList.toggle('oyunkomp',S.ekran==='oyun');gizle(false);B.classList.remove('pgon');
  {let ov=false;try{ov=!sakinMi()||!!(S.sohbet||S.tanis||S.hanciKonus||S.huzur||S.incele!=null||S.dugun||S.hikayeKart);}catch(e){}if(ov){['panelkomp','sehirkomp','lordp','mulkp','ekkar'].forEach(c=>B.classList.remove(c));return;}}
  if(S.panel==='pazar'||!S.ekran||S.ekran!=='oyun')return;
  {const h3=app.querySelector('.win h3');if(h3&&/Tanıtım/i.test(h3.textContent))return;}
  const mk=e=>e.setAttribute('data-uzun','1');
  app.querySelectorAll('.win p.note,.win p.muted,.win .tx p,.win .tx,.win .sec>p').forEach(e=>{const t=(e.textContent||'').trim();if(t.length>90&&!e.closest('.i154k')&&!e.querySelector('button,[data-a],[data-b],b.up,b.dn,.bar'))mk(e);});
  app.querySelectorAll('.win button small,.win .chip small').forEach(e=>{if((e.textContent||'').trim().length>28)mk(e);});
  app.querySelectorAll('.win .tavsiye,.win .kuloz,.win .detaybtn').forEach(mk);
  if(S.panel)app.querySelectorAll('.win [data-a="dunyayaCik"],.win>.loc').forEach(mk);
  app.querySelectorAll('.win tr').forEach(r=>{if(/—\s*$/.test((r.textContent||'').trim()))mk(r);});
  app.querySelectorAll('.win h3,.win h4,.win summary').forEach(h=>{if(/Bilgi ve savaş|Açılanlar|Fiyat defteri|Ne nerede|Rehber ·|Yeraltı durumu/i.test(h.textContent)||(S.panel&&!(S.panel==='evim'&&UI.evSek==='para')&&/Gelir-gider/i.test(h.textContent))&&!/^❖/.test(h.textContent.trim())){let e=h.tagName==='SUMMARY'?h.parentElement:h;while(e){mk(e);e=e.nextElementSibling;if(!e||/^(H3|H4|DETAILS)$/.test(e.tagName))break;}}});
  if(S.panel)app.querySelectorAll('.win .chip.exit').forEach(e=>mk(e.closest('.chips')&&e.closest('.chips').children.length===1?e.closest('.chips'):e));
  app.querySelectorAll('.win h4,.win h5').forEach(h=>{if(h.closest('[data-uzun]'))return;const bit=e=>!e||/^(H3|H4)$/.test(e.tagName)||(h.tagName==='H5'&&e.tagName==='H5');let e=h.nextElementSibling,n=0,triv=true;
   while(!bit(e)){if(!e.matches('[data-uzun]')){n++;const t=(e.textContent||'').trim();if(e.matches('button,table,.chips,.mlist')||e.querySelector('button,[data-a],[data-b],.bar,table,svg,input')||!/^(Yok\.?|.{0,70}(yok|değilsin|bulunmuyor|henüz)[^]{0,100})$/i.test(t))triv=false;}e=e.nextElementSibling;}
   const P=h.parentElement,dis=P&&P.classList.contains('sec')&&P.nextElementSibling&&!P.nextElementSibling.classList.contains('sec');
   if(n===0&&dis)return;if(n===0||triv){mk(h);e=h.nextElementSibling;while(!bit(e)){mk(e);e=e.nextElementSibling;}if(P&&P.classList.contains('sec')&&![...P.children].some(x=>!x.matches('[data-uzun]')))mk(P);}});
  app.querySelectorAll('.win .mlist').forEach(e=>{e.classList.add('tekgrid');e.classList.toggle('tek3',e.querySelectorAll(':scope>.mal').length>12);});
  {const ps=new Set();app.querySelectorAll('.win .mal').forEach(m=>{const p=m.parentElement;if(p&&!p.classList.contains('mlist')&&p.querySelectorAll(':scope>.mal').length>=4)ps.add(p);});ps.forEach(p=>p.classList.add('tekgrid'));}
  app.querySelectorAll('.win h4').forEach(h=>{if(/Sokak okulu/.test(h.textContent)){const c=h.parentElement.querySelector(':scope>.chips');if(c)c.classList.add('kompakt5');}});
  B.classList.toggle('ekkar',UI.sekme==='karakter'&&!S.panel);
  B.classList.toggle('lordp',S.panel==='lord'&&UI.sekme==='harita');
  B.classList.toggle('hansek',S.panel==='han'&&!!UI.hanSek&&UI.sekme==='harita');
  B.classList.toggle('mulkp',S.panel==='mulk'||UI.sekme==='harem');
  B.classList.add('tekuzun');
  const nav=document.getElementById('nav');const lim=()=>nav&&getComputedStyle(nav).display!=='none'?nav.getBoundingClientRect().top:innerHeight;
  const sig=()=>{const w=app.querySelector('.win');if(!w)return true;return w.getBoundingClientRect().bottom+window.scrollY<=lim()+2;};
  if(!sig()){B.classList.add('pgz');/*196: yazı her ekranda aynı boyda kalsın: en fazla bir kez %94 küçült; sığmazsa büyük sahne resmini gizle; yine sığmazsa küçültme yok, ekran biraz kayar*/for(const [z,sc,k,dy] of [[1,0,1,0],[.94,0,1,0],[.94,1,1,0],[.94,1,1,1]]){B.style.setProperty('--pgz',z);B.classList.toggle('teksahne',!!sc);B.classList.toggle('dzkisa',!!k);B.classList.toggle('dzdiyalog',!!dy);if(sig())break;}if(!sig()){B.style.setProperty('--pgz',1);B.classList.add('teksahne');B.classList.remove('pgz');}}
  return;}
}catch(e){if(window.console)console.error('pg158',e);}}
window.__pgUygula=uygula;
const _r=render;render=function(){const x=_r.apply(this,arguments);if(window.__hafif)return x;uygula();clearTimeout(uygula._t);uygula._t=setTimeout(uygula,60);return x;};
window.addEventListener('resize',()=>{uygula();});
document.addEventListener('toggle',function(){setTimeout(uygula,0);},true);
})();

/* ===== ADIM 158h: gelir-gider defterine emlak, iltizam, mülk vergisi, vakıf ===== */
const _mg158=mulkGun;mulkGun=function(){const p0=S.para;const r=_mg158.apply(this,arguments);try{const d=S.para-p0;if(d!==0){const D=S.def158=S.def158||{mulk:0};D.mulk+=d;}}catch(e){}return r;};
const _gg158=gelirGiderHTML;gelirGiderHTML=function(){let h=_gg158.apply(this,arguments);
 try{const f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),col=n=>n>=0?'#7ccf8a':'#e8806a';
  const row=(a,b)=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${a}</span><b style="color:${col(b)}">${f(b)}</b></p>`;
  let ek='';const em=S.emlak||[],il=S.iltizam||[],D=S.def158||{mulk:0},ml=mulkler(),vk=Object.values(S.vakif||{}).reduce((a,l)=>a+l.length,0);
  if(em.length){ek+=`<p class="note"><b>🏠 Emlak:</b> ${em.length} mülk</p>`+em.map(e=>row(`${esc((EMLAK_TUR[e.tur]&&EMLAK_TUR[e.tur].ad)||e.tur)} (${esc(CITIES[e.sehir].ad)}) · seviye ${e.lvl||1}`,e.top||0)).join('')+row('Emlak toplamı (şimdiye dek)',em.reduce((a,e)=>a+(e.top||0),0));}
  if(il.length){ek+=`<p class="note"><b>📜 İltizam:</b></p>`+il.map(x=>row(`${esc(CITIES[x.sehir].ad)} · bedel ${x.bedel} · ${Math.max(0,364-(S.gun-x.bas))} gün kaldı`,(x.top||0)-x.bedel)).join('');}
  if(ml.length){ek+=`<p class="note"><b>🏰 Şehir vergileri:</b> ${ml.length} şehir (garnizon masrafı düşülmüş net)</p>`+row('Vergi geliri (net, şimdiye dek)',D.mulk||0);}
  if(vk)ek+=`<p class="note"><b>🕌 Vakıflar:</b> ${vk} hayır eseri · para getirmez; itibar, huzur ve lord ilişkisi verir.</p>`;
  if(ek){h=h.replace(/<p class="note">Henüz kervan, atölye ya da alacağın yok[^<]*<\/p>/,'');const i=h.lastIndexOf('</div>');h=h.slice(0,i)+ek+h.slice(i);}
 }catch(e){}return h;};

/* 159: şehir ekranındaki sohbet/borç/iltizam/vezir çipleri ilgili mekâna taşındı */
(function(){const _p=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(typeof h!=='string')return h;const w=x=>x?`<div class="chips">${x}</div>`:'';const c=S.sehir;
 if(k==='banka'&&acik('sarraf'))h+=w(sarrafChipHTML(c)+vezirChipHTML(c));
 else if(k==='lord'&&acik('saray')&&UI.sarSek==='insan')h+=w(sahisChipHTML());
 }catch(e){}return h;}});})();

/* 159: Han ekranı — üstte birkaç buton: Hancı, Dinlen, Kişiler (görev, tanışma, askerler, yoldaş), İnziva */
(function(){
const _hh=hanHTML;
hanHTML=function(){
 const full=_hh.apply(this,arguments);
 try{
  if(typeof document==='undefined'||!document.createElement)return full;
  const sek=UI.hanSek||null,d=document.createElement('div');d.innerHTML=full;
  const ch=[...d.children],tx=ch.find(e=>e.classList.contains('tx'));
  const ust=ch.find(e=>e.classList.contains('chips')&&e.querySelector('[data-a="hanci"],[data-a="dinlen"]'));
  const inz=ch.filter(e=>/^🧘/.test((e.textContent||'').trim()));
  const kis=ch.filter(e=>e!==tx&&e!==ust&&!inz.includes(e));
  const geri='<div class="chips"><button class="chip" data-a="krl" data-t="han159" data-k="geri">← Hana dön</button></div>';
  if(sek==='kisi')return geri+kis.map(e=>e.outerHTML).join('');
  if(sek==='inz')return geri+inz.map(e=>e.outerHTML).join('');
  const n=(S.gorevler||[]).length;
  return `<div class="chips hanhub">${ust?ust.innerHTML:''}<button class="chip" data-alt="tanis" data-a="krl" data-t="han159" data-k="kisi">👥 Kişiler<small>iş verenler, tanışanlar, askerler, yoldaşlar · görev ${n}</small></button><button class="chip" data-a="krl" data-t="han159" data-k="inz">🧘 İnziva<small>zamanı ilerlet</small></button></div>${tx?tx.outerHTML:''}`;
 }catch(e){return full;}
};

const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='han159'){const k=b.dataset.k;UI.hanSek=k==='geri'?null:k;if(k==='kisi'){UI.hanAlt=b.dataset.alt||(b.dataset.iv?'is':'tanis');UI.isSec=null;UI.pg203=null;}render();try{window.scrollTo(0,0);}catch(e){}return true;}
 return _kt.apply(this,arguments);};
try{const c=document.createElement('style');c.textContent='.hanhub{display:grid!important;grid-template-columns:1fr 1fr;gap:6px}.hanhub .chip{min-width:0}';document.head.appendChild(c);}catch(e){}
})();

/* 159h: Lord salonu — lord + birkaç kategori butonu; her kategori kendi küçük ızgarası */
(function(){const _pl=panelIcerik;
 /* sönük düğmelerin nedeni */
 function huzurNeden(){try{const L=[],c=S.sehir,n=nam(),R=window.__t152&&window.__t152.rulerOf(c),E=CITY_EK[c],g=window.__lordEngel&&window.__lordEngel('konus');
  if(S.aktif)L.push('Yoldayken huzura çıkılmaz.');else if(g)L.push(/gün/.test(g)?`${E.lord} seni bu hafta dinledi; ${g} yeniden konuşabilirsiniz.`:`${E.lord} seni henüz tanımıyor; önce nam kazan ya da kâtibe bahşiş ver.`);
  if(R&&n<R.nam)L.push(`Divan sohbeti ve himaye için namın <b>${NAM[R.nam].ad}</b> olmalı: itibar ${Math.floor(S.itibar||0)}/${NAM[R.nam].i}.`);
  const f=400*(n+1)*(n+1),h=S.hayirGun&&S.hayirGun[c];if(h!=null&&S.gun-h<30)L.push(`Hayır işi ${30-(S.gun-h)} gün sonra yine yapılır.`);else if(S.para<f)L.push(`Hayır işi için ${fmt(f)} akçe gerekir, sende ${fmt(Math.floor(S.para))} var.`);
  return L.map(x=>`<p class="note lordned">${x}</p>`).join('');}catch(e){return '';}}
 const KAT=[['huzur','🤝','Huzur'],['konu','💬','Sohbet'],['hediye','🎁','Hediye ve ferman'],['hizmet','⚔','Hizmet ve asker'],['kisi','👥','Kişiler']];
 const kat=b=>{const d=b.dataset,t=(b.textContent||'');
  if(d.t==='k154'||(d.t==='h152'&&d.k==='gundem'))return 'konu';
  if((d.t==='h152'&&(d.k==='hediye'||d.k==='ferman'))||/\bsun\b|hediye/i.test(t))return 'hediye';
  if(d.b==='arena'||/asker|sadakat|vasal|arena|sancağ|sefere|hizmet/i.test(t))return 'hizmet';
  if(d.a==='as9'||d.a==='sohbetAc')return 'kisi';
  if(d.a==='tanisAc'||d.t==='sir135'||/sofra|gizli|yanına otur|kızı|oğlu|eşi|hanım/i.test(t)||/^💬/.test(t.trim())&&!d.t)return 'kisi';
  return 'huzur';};
 panelIcerik=function(k){
 if(k!=='lord'){if(UI.lordSek)UI.lordSek=null;return _pl.apply(this,arguments);}
 if(typeof document==='undefined'||!document.createElement)return _pl.apply(this,arguments);
 const eski=UI.sarSek,parts=[];try{['huzur','asker','insan'].forEach(t=>{UI.sarSek=t;parts.push(_pl.apply(this,arguments));});}finally{UI.sarSek=eski;}
 if(typeof parts[0]!=='string'||!parts[0].includes('sarsek'))return parts[0];
 const seen=new Set(),G={};let dy='',mut='';
 parts.forEach(h=>{const d=document.createElement('div');d.innerHTML=h;
  if(!dy){const x=d.querySelector('.diyalog');if(x)dy=x.outerHTML;}
  if(!mut){const m=[...d.children].find(e=>e.matches('p.muted')&&(e.textContent||'').length<120);if(m)mut=m.outerHTML;}
  d.querySelectorAll('button[data-a],button[data-b]').forEach(b=>{if(b.closest('.sarsek,.diyalog')||b.classList.contains('exit')||b.classList.contains('detaybtn'))return;const key=(b.dataset.a||'')+'|'+(b.dataset.b||'')+'|'+(b.dataset.id||'')+'|'+(b.dataset.k||'')+'|'+(b.dataset.t||'')+'|'+(b.dataset.n||'')+'|'+(b.textContent||'').trim().slice(0,30);if(seen.has(key))return;seen.add(key);b.className='chip';const c=kat(b);(G[c]=G[c]||[]).push(b);});});
 const sek=UI.lordSek&&G[UI.lordSek]?UI.lordSek:null;
 if(sek){const K=KAT.find(x=>x[0]===sek);const SOZ={huzur:'Huzurumdasın. Söyle bakalım, ne arzun var?',konu:'Divanda bugün çok şey konuşuldu. Hangisini merak ediyorsun?',hediye:'Armağan gönülleri açar; ferman da sadık kullara verilir.',hizmet:'Sancağımın altında kılıç sallayacak yiğit ararım.',kisi:'Sarayımın insanlarıyla tanış; kimi dost olur, kimi daha fazlası.'};
  let dy2=dy;try{const t=document.createElement('div');t.innerHTML=dy;const bl=t.querySelector('.balon,.bl2,[class*="balon"]');if(bl){const p=bl.querySelector('p')||bl;p.textContent='"'+SOZ[sek]+'"';}dy2=t.innerHTML;}catch(e){}
  const n=G[sek].length,ac=G[sek].filter(b=>!b.disabled).length;
  return `${dy2}<div class="lordalt"><button class="chip" data-a="krl" data-t="lord159" data-k="">←</button><b>${K[1]} ${K[2]}</b><small>${ac}/${n} şu an yapılabilir</small></div><div class="chips lordgrid lordalt2">${G[sek].map(b=>b.outerHTML).join('')}</div>${sek==='huzur'?huzurNeden():''}`;}
 const kb=KAT.filter(x=>G[x[0]]&&G[x[0]].length).map(x=>{const ac=G[x[0]].filter(b=>!b.disabled).length;return `<button class="chip" data-a="krl" data-t="lord159" data-k="${x[0]}">${x[1]} ${x[2]}<small>${ac}/${G[x[0]].length} açık</small></button>`;}).join('');
 return dy+mut+`<div class="chips lordgrid lordkat">${kb}</div>`;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='lord159'){UI.lordSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _kt.apply(this,arguments);};})();

/* 159f: Zırhçı/Terzi — uzun liste yerine yuva butonları (Miğfer, Gövde...), tek grup görünür */
(function(){const _d=dukkanHTML;dukkanHTML=function(tur){const h=_d.apply(this,arguments);
 try{if(typeof document==='undefined'||!document.createElement)return h;const d=document.createElement('div');d.innerHTML=h;const L=d.querySelector('.mlist');if(!L)return h;
  const G=[];let cur=null;[...L.children].forEach(e=>{if(e.tagName==='H5'){cur={ad:e.textContent.trim(),el:[]};G.push(cur);}else if(cur)cur.el.push(e);});
  if(G.length<2)return h;UI.dukSlot=UI.dukSlot||{};let s=UI.dukSlot[tur];if(!(s>=0&&s<G.length))s=0;
  const sec=!UI.dukSec?-1:G.findIndex(g=>g.el.some(e=>e.matches&&e.matches('.mal.on')));if(sec>=0&&UI.dukSlotOto!==UI.dukSec){s=sec;UI.dukSlot[tur]=s;UI.dukSlotOto=UI.dukSec;}
  const seg=`<div class="seg segtile dukslot">${G.map((g,i)=>`<button class="${i===s?'on':''}" data-a="krl" data-t="duk159" data-k="${tur}:${i}">${g.ad}</button>`).join('')}</div>`;
  return seg+`<div class="mlist">${G[s].el.map(e=>e.outerHTML).join('')}</div>`;}catch(e){return h;}};
 const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='duk159'){UI.dukSlot=UI.dukSlot||{};const q=String(b.dataset.k).split(':');UI.dukSlot[q[0]]=+q[1]||0;UI.dukSec=null;render();return true;}return _kt.apply(this,arguments);};})();

/* 159g: Mülk ayrı ekran (panel) */
PANEL_YAP.mulk=()=>{const c=S.sehir;try{return `<div class="sec">${emlakSehirHTML(c)}${vakifHTML(c)}</div>`;}catch(e){return '<p class="note">Mülk bilgisi yok.</p>';}};

/* 159k: Harem sekmesi — evlendikten sonra alt menüde; aile işleri tek yerde */
(function(){
 const evli0=()=>{try{return !!(S.es||(window.__as9&&window.__as9.A9&&window.__as9.A9().hr.length));}catch(e){return !!S.es;}};
 const evli=()=>{try{return evli0()||!!S.ev2||!!(window.__mk159&&window.__mk159.kadinlar().length);}catch(e){return evli0();}};
 function haremEkran(){const sek=UI.haremSek||null,C=S.cocuklar||[];let hr=0;try{hr=window.__as9&&window.__as9.A9?window.__as9.A9().hr.length:0;}catch(e){}
  let h='<div class="win"><h3>❖ Harem</h3>'+(typeof scene==='function'?scene('eglence'):'');
  const geri=`<div class="lordalt"><button class="chip" data-a="krl" data-t="hrm159" data-k="">←</button><b>${{cocuk:'🎓 Çocuklar',daire:'🏰 Harem dairesi',mektup:'✉ Mektuplar',ev:'🏠 Evin'}[sek]||''}</b></div>`;
  if(sek==='mektup'){h+=geri+(window.__mk159?window.__mk159.mektupHTML():'');return h+'</div>';}
  if(sek==='ev'){const e=S.ev2,E=e&&window.__ev159?window.__ev159.EVS[e.sv]:null;h+=geri+(E?`<div class="sec evsec"><p class="note">🏠 <b>${E.ad}</b> · ${esc(CITIES[e.c].ad)} · ${e.oda} oda${e.harem?' · haremlik':''}<br>Çocuk odası: ${window.__ev159.odaDolu()}/${window.__ev159.odaKap()}</p></div>`:'<p class="note">🏠 Bir evin yok.</p>')+'<p class="note">Ev almak, oda eklemek, büyütmek ve haremlik kurmak için şehirde <b>🏡 Mülk</b> bölümüne git.</p>';return h+'</div>';}
  if(sek==='cocuk'){h+=geri;
   try{if(C.length&&window.__as9&&window.__as9.aileHTML)h+=`<div class="sec"><h4>🎓 Eğitim</h4>${window.__as9.aileHTML()}</div>`;}catch(e){}
   try{if(C.length)h+=krlHanedan();}catch(e){}
   try{const ev=evlilikHTML(S.sehir);if(ev)h+=`<div class="sec"><h4>💍 Evlilik çağındakiler</h4>${ev}</div>`;}catch(e){}
   try{const A=window.__as9&&window.__as9.A9&&window.__as9.A9();if(A&&A.gc&&A.gc.length)h+=`<div class="sec"><h4>🌙 Gizli çocukların</h4>${A.gc.map(g=>`<p class="note">${g.cins==='k'?'👧':'👦'} <b>${esc(g.ad)}</b> · ${Math.floor((S.gun-g.dogum)/365)} yaşında · ${esc((CITIES[g.c]||{}).ad||'')} · anne: ${esc(g.anne||'')}</p>`).join('')}</div>`;}catch(e){}
   return h+'</div>';}
  if(sek==='daire'){h+=geri;try{if(window.__hrBolum)h+=window.__hrBolum()||'';}catch(e){}return h+'</div>';}
  if(evli0()){try{h+=`<div class="sec">${aileHTML()}</div>`;}catch(e){}}else h+='<p class="note">💍 Bekârsın. Evlenmek için bir evin ve gönlü 70 olan biri gerekir.</p>';
  try{const A=window.__as9&&window.__as9.A9&&window.__as9.A9();if(A&&A.av)h+=`<p class="note" style="color:#f0a090">⚔ ${esc(A.av.lord)} sana düşman; pusuya dikkat et.</p>`;}catch(e){}
  const T=[];if(C.length)T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="cocuk">🎓 Çocuklar<small>eğitim, veliaht, evlilik · ${C.length} çocuk</small></button>`);
  if(hr)T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="daire">🏰 Harem dairesi<small>${hr} hanım</small></button>`);
  {const n=window.__mk159?window.__mk159.kadinlar().length:0,y=(S.mek159||[]).length;T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="mektup">✉ Mektuplar<small>${n} kişi${y?' · '+y+' yolda':''}</small></button>`);}
  {const e=S.ev2,E=e&&window.__ev159?window.__ev159.EVS[e.sv]:null;T.push(`<button class="chip" data-a="krl" data-t="hrm159" data-k="ev">🏠 Evin<small>${E?esc(CITIES[e.c].ad)+' · '+E.ad+' · '+e.oda+' oda':'evin yok'}</small></button>`);}
  h+=`<div class="chips tilegrid">${T.join('')}</div>`;
  if(S.es&&hr<2)h+='<p class="note">💍 İkinci eş için evinde haremlik (Taş konak + nam Saygın) ve gönlü 70 olan biri gerekir.</p>';
  return h+'</div>';}
 {const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='hrm159'){UI.haremSek=b.dataset.k||null;render();try{window.scrollTo(0,0);}catch(e){}return true;}return _k.apply(this,arguments);};}
 const _an=ansikHTML;ansikHTML=function(){if(UI.sekme==='harem'&&evli())return haremEkran();return _an.apply(this,arguments);};
 const _eo=ekranOyun;ekranOyun=function(){let h=_eo.apply(this,arguments);try{if(typeof h==='string'&&evli()&&h.indexOf('data-v="harem"')<0){const r=/<button class="(on)?" data-a="sekme" data-v="defter">/;const m=h.match(r);if(m){const b=`<button class="${UI.sekme==='harem'?'on':''}" data-a="sekme" data-v="harem"><b>💍</b>Harem</button>`;h=h.replace(r,b+m[0]);}}}catch(e){}return h;};
})();

/* 159l: normal sohbet; ikna yalnızca gerçekten ikna gerektiren isteklerde */
(function(){const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet;const k=sh&&S.kisiler.find(x=>x.id===sh.id);
 const engel=sec==='teklif'&&k&&(S.es||!S.ev2||k.gonul<70||(k.tur==='lord'&&(nam()<2||(S.lordIliski[k.sehir]||0)<40))||(k.tur==='tuccar'&&nam()<1)||S.para<MEHIR[k.tur]);
 if(sh&&k&&!engel&&(sec==='teklif'||sec==='tavsiye')&&sh.iknaOk!==sec){if(sec==='tavsiye'&&(k.tavsiye||0)>S.gun)return null;window.__iknaBasla(sec);return null;}
 if(sec==='tavsiye'&&k){k.tavsiye=S.gun+90;const p=snap();let m;if(k.tur==='tuccar'){S.para+=200;m=`${k.ad} babasına senden söz etti; bir kervan işinden 200 akçe pay aldın.`;}else{itibarEkle(8);m=`${k.ad} babasının divanında senden övgüyle bahsetti. Namın arttı.`;}kazan('hitabet',4);S.son={metin:m,chg:fark(p)};sh.sonuc={m};return m;}
 return _ss.apply(this,arguments);};
 const _sh=sohbetHTML;sohbetHTML=function(){let h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null||sh.sonuc)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k||!k.tanis)return h;
  let ek='';if((k.tur==='lord'||k.tur==='tuccar')&&k.gonul>=45){const bek=(k.tavsiye||0)>S.gun;ek+=`<button class="chip" data-a="sohbetSec" data-k="tavsiye" ${bek?'disabled':''}>🗣 Babasına seni tavsiye etsin · 🎯 ikna<small>İKNA gerekir · ${bek?'yakında tekrar sorulabilir':k.tur==='tuccar'?'başarı: 200 akçe iş payı':'başarı: nam +8'} · başarısızlık: gönül −5</small></button>`;}
  if(ek){const i=h.lastIndexOf('</div></div>');if(i>0)h=h.slice(0,i)+ek+h.slice(i);}
  h=h.replace(/(data-k="teklif"[^>]*>)([^<]*)/,'$1$2 · 🎯 ikna');}catch(e){}return h;};
 const _sh2=sohbetHTML;sohbetHTML=function(){let h=_sh2.apply(this,arguments);try{const sh=S.sohbet;if(sh&&sh.amac&&sh.tur!=null){const t={teklif:'💍 Evlenme teklifi: önce onu ikna et',tavsiye:'🗣 Tavsiye isteği: onu ikna et'}[sh.amac];if(t)h=h.replace('<div class="dust">','<div class="ikamac" style="position:relative;z-index:3;text-align:center;font-weight:700;color:#f3d27a;padding:6px;background:rgba(0,0,0,.45)">'+t+'</div><div class="dust">');}}catch(e){}return h;};})();

/* 159m: normal sohbet ve tarihî kişi görüşmesi tam ekran; arka plan bulunulan yere göre */
(function(){
 const arkaSec=yer=>{try{if(S.savas||S.kusatma)return 'savas';if(S.mod==='dunya'||S.aktif)return 'cadir';
  const p=S.panel;const M={lord:'divan',han:'meyhane',arka:'meyhane',tuccar:'liman',pazar:'pazar',demirci:'demirhane',arena:'arena',kapi:'kapi',mulk:'koy',banka:'divan',atolye:'pazar'};
  if(p==='m_ibadet'){const kul=(typeof SEHIR_KULTUR==='function')?SEHIR_KULTUR(S.sehir):'';return /hris|katol|orto|lat|rum|ven/i.test(kul)?'kilise':'cami';}
  if(p&&M[p])return M[p];return {lord:'divan',han:'meyhane',tuccar:'liman',dul:'koy'}[yer]||'eglence';}catch(e){return 'meyhane';}};
 const YERAD={divan:'Saray divanı',meyhane:'Han',liman:'Liman',pazar:'Çarşı',demirhane:'Demirci',arena:'Arena',kapi:'Şehir kapısı',koy:'Köy',cami:'Cami avlusu',kilise:'Kilise avlusu',cadir:'Ordugâh çadırı',savas:'Savaş meydanı',eglence:'Şehir'};
 function fsYap(h,yer,ad,ek){if(typeof document==='undefined'||!document.createElement||typeof h!=='string'||h.indexOf('iknafs')>=0)return h;
  const d=document.createElement('div');d.innerHTML=h;const w=d.querySelector('.win')||d;
  const dy=w.querySelector('.diyalog');const info=[...w.querySelectorAll('p.muted,p.note')].filter(p=>!p.closest('.diyalog')).slice(0,2).map(p=>`<p class="sfinfo">${p.innerHTML}</p>`).join('');
  const bs=[...w.querySelectorAll('button')].filter(b=>!b.closest('.diyalog')&&!b.classList.contains('detaybtn'));
  const kap=bs.filter(b=>/sohbetKapat|tanisKapat/.test(b.dataset.a||'')||b.classList.contains('go'));const ops=bs.filter(b=>!kap.includes(b));
  ops.forEach(b=>{b.className='chip';});kap.forEach(b=>{b.className='go';});
  const a=arkaSec(yer);
  if(ek&&ek.indexOf('sfbar')>=0&&dy&&S.sohbet&&!S.sohbet.sonuc){const k=S.kisiler.find(x=>x.id===S.sohbet.id);const bl=dy.querySelector('.balon,.bl2,[class*="balon"]');const ad=k&&k.tanis?k.ad:'Genç '+(k&&k.cins==='k'?'bir hanım':'bir delikanlı');const O={divan:`${ad} divanın köşesinde, perdelerin yanında duruyor. Seni görünce merakla bakıyor.`,meyhane:`${ad} handa ocağın başında; göz göze geliyorsunuz.`,liman:`${ad} iskelede, gemilerin yükünü izliyor.`,pazar:`${ad} çarşının kalabalığında, bir tezgâhın önünde duruyor.`,cadir:`${ad} ordugâhta çadırın önünde, ateşin yanında oturuyor.`,savas:`${ad} savaşın gürültüsü arasında sana sesleniyor.`,cami:`${ad} avluda, şadırvanın yanında bekliyor.`,kilise:`${ad} avluda, çan kulesinin gölgesinde bekliyor.`,koy:`${ad} köy yolunda, çeşmenin başında duruyor.`,arena:`${ad} arenanın kenarında, dövüşleri izliyor.`};if(bl&&O[a]){const t=bl.querySelector('p')||bl;t.textContent=O[a];}}
  return `<div class="duelfs iknafs sohbetfs">${fsArka(a)}<div class="dust"><div class="dad2">💬 ${esc(ad||'')}</div><span class="iktur">📍 ${YERAD[a]||''}</span></div>${ek||''}<div class="sfic">${dy?dy.outerHTML:''}${info}${ops.length?`<div class="chips tilegrid">${ops.map(b=>b.outerHTML).join('')}</div>`:''}${kap.map(b=>b.outerHTML).join('')}</div></div>`;}
 const _sh=sohbetHTML;sohbetHTML=function(){const h=_sh.apply(this,arguments);try{const sh=S.sohbet;if(!sh||sh.tur!=null)return h;const k=S.kisiler.find(x=>x.id===sh.id);if(!k)return h;
  const bar=`<div class="sfbar">💗 Gönül <span class="bar"><i style="width:${k.gonul}%;background:#e88aa8"></i></span> <b>${k.gonul}</b></div>`;
  return fsYap(h,k.yer,k.tanis?k.ad:'Bir yabancı',bar);}catch(e){return h;}};
 const _tH=tanisHTML;tanisHTML=function(){const h=_tH.apply(this,arguments);try{const T=S.tanis;if(!T||(T.tur!=null&&T.faz!=='sec'&&T.secildi==null))return h;const P=SAHISLAR.find(x=>x.id===T.id);let g=h;if(T.secildi!=null){/* balonda karşılama değil son cevap, üstünde oyuncunun son sorusu durur */
   const d=document.createElement('div');d.innerHTML=h;const D=[...d.querySelectorAll('.diyalog')],E=T.ek&&T.ek.length?T.ek[T.ek.length-1]:null,son=D[D.length-1],w=d.querySelector('.win');
   if(D.length>1&&son&&w){D.slice(0,-1).forEach(x=>x.remove());if(E){const p=son.querySelector('.balon p');if(p)p.innerHTML=E[1];}
    const N=[...w.querySelectorAll('p.muted,p.note')].filter(p=>!p.closest('.diyalog'));const pr=N[N.length-1];N.slice(0,-1).forEach(p=>p.remove());
    if(pr)pr.insertAdjacentHTML('beforebegin',`<p class="note"><b>Sen:</b> ${E?E[0]:P.sec[T.secildi].m}</p>`);g=d.innerHTML;}}
  return fsYap(g,null,P?P.ad:'');}catch(e){return h;}};
 try{const st=document.createElement('style');st.textContent='.sohbetfs .sfic{position:relative;z-index:2;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:8px;padding:6px 2px 4px}.sohbetfs .sfic .diyalog{margin:0!important;background:none!important;border:0!important}.sohbetfs .sfinfo{margin:0;text-align:center;font-size:13px;color:#e9dcc0;background:rgba(0,0,0,.45);border-radius:10px;padding:5px 8px}.sohbetfs .sfbar{position:relative;z-index:2;display:flex;align-items:center;gap:8px;font-size:13px;padding:2px 6px}.sohbetfs .sfbar .bar{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden;display:block}.sohbetfs .sfbar .bar i{display:block;height:100%}.sohbetfs .chips.tilegrid{display:grid!important;grid-template-columns:1fr 1fr;gap:7px;margin:0!important}.sohbetfs .chips.tilegrid .chip{margin:0!important;min-width:0!important;min-height:64px;background:rgba(30,24,14,.82)!important;backdrop-filter:blur(2px)}.sohbetfs .go{margin:4px auto 0!important;display:block;width:80%}.sohbetfs .fskarart{background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.55))!important}';document.head.appendChild(st);}catch(e){}
})();

ayarla();S=fresh();S.ekran='baslangic';render();
/* ================= ADIM 159q: BÜYÜK SAVAŞ — danışman (yoldaş) istihbaratı, düşman düzeni, haberci raporu, uzun savaş ================= */
(function(){
const KOMP={kalkanli:{ad:'kalkanlı piyade ağırlıklı',i:'🛡',t:'Süvari gönderirsek kalkanlara çarpıp kırılır. Ok yağdırmak lazım; merkezden yüklenmek de pahalıya patlar.'},
 suvari:{ad:'süvari ağırlıklı',i:'🐎',t:'Kalkanlı piyadeyle duvar örersek atlılar dağılır. Süvariyle süvariye girmek pahalıya patlar, okçular da atlıya yetişemez.'},
 okcu:{ad:'okçu ağırlıklı',i:'🏹',t:'Okçular yakın dövüşte zayıftır. Süvariyle kanattan ezelim; kalkan da oklara karşı işe yarar.'},
 karma:{ad:'karma, dengeli',i:'⚔',t:'Dengeli bir ordu; bir zaafı yok. Niyetlerine göre doğru karşılığı vermek gerek.'}};
const CM={kalkanli:{okcu:1.35,kanat:0.7,kalkan:1,merkez:0.85},suvari:{kalkan:1.35,kanat:0.85,okcu:0.85,merkez:0.95},okcu:{kanat:1.35,kalkan:1.15,merkez:1.1,okcu:0.9},karma:{}};
const EAD={kalkan:'Kalkan duvarı',okcu:'Ok yağmuru',kanat:'Süvari kanadı',merkez:'Merkez hücumu',yedek:'Yedek kuvvet',pusu:'Pusu'};
const sabit=x=>Math.round(x);
function danismanSec(){const L=S.yoldas||[];if(!L.length)return null;const o={taktik:5,izsurme:4,binicilik:3,dovus:2};const y=L.slice().sort((a,b)=>(o[b.uzm]||1)-(o[a.uzm]||1))[0];return {ad:y.ad,uzm:y.uzm,kesif:y.uzm==='izsurme'||y.uzm==='taktik'};}
function kompSec(ad){const r=Math.random();if(/süvari|atlı|kazak|tatar|sipahi|akıncı/i.test(ad||''))return r<0.7?'suvari':'karma';if(/okçu|ok/i.test(ad||''))return 'okcu';return r<0.3?'kalkanli':r<0.55?'suvari':r<0.75?'okcu':'karma';}
window.__sr159={KOMP,CM};
/* başlangıç: süre, düzen, danışman */
const _sb=savasBaslat;savasBaslat=function(d){const r=_sb.apply(this,arguments);try{const sv=S.savas;if(sv&&!sv.ogr&&!sv.sr){sv.sr=1;const top=(sv.biz||0)+(sv.ilk||0);sv.max=clamp(5+Math.floor(top/90),5,12);sv.f=Math.round(5/sv.max*100)/100;sv.komp=kompSec(sv.dusman&&sv.dusman.ad);sv.danisman=danismanSec();sv.rapor={giris:true};}}catch(e){if(window.console)console.error('sr159 baslat',e);}return r;};
/* emir sonrası: düzen etkisi + haberci raporu */
const _se=savasEmir2;savasEmir2=function(k){const sv=S.savas;if(!sv||sv.bitti||sv.ogr||!sv.sr||k==='cek')return _se.apply(this,arguments);
 const d0=sv.dusman.sayi,b0=S.asker.sayi,id0=sv.son?sv.son.id:0,m0=Math.round(S.asker.moral),dm0=Math.round(sv.dmoral);
 const r=_se.apply(this,arguments);
 try{if(!sv.son||sv.son.id===id0)return r;const kk=sv.son.k;let cm=(CM[sv.komp]||{})[kk]||1;let ekD=0,ekB=0;
  if(!sv.bitti&&cm!==1){const dk=sv.son.dk||0;ekD=sabit(dk*(cm-1));if(ekD>0)ekD=Math.min(ekD,sv.dusman.sayi);sv.dusman.sayi=Math.max(0,sv.dusman.sayi-ekD);if(cm<1&&S.asker.sayi>0){ekB=askerKayipSv(Math.min(S.asker.sayi,sabit((sv.son.bk||0)*(1-cm)+2)));}}
  const dk=Math.max(0,(sv.son.dk||0)+ekD),bk=Math.max(0,b0-S.asker.sayi);sv.son.dk=dk;sv.son.bk=bk;const dalga=sv.dusman.sayi>d0-dk?sv.dusman.sayi-(d0-dk):0;
  const carp=Math.max(dk+bk,sabit(Math.min(d0,dk*2.5+bk*1.5+5)));
  {const I=sv.ist=sv.ist||{d:0,b:0,iyi:0,kotu:0,en:null};I.d+=dk;I.b+=bk;if(sv.son.iyi)I.iyi++;if(sv.son.kotu)I.kotu++;if(!I.en||dk>I.en.dk)I.en={ad:EAD[kk]||kk,dk,tur:sv.tur};}
  sv.rapor={k:kk,dk,bk,carp,cm,dalga,mor:Math.round(S.asker.moral)-m0,dmor:Math.round(sv.dmoral)-dm0,tur:sv.tur};
  if(!sv.bitti){if(sv.dusman.sayi<=0)savasBitir('zafer');else if(S.asker.sayi<=0)savasBitir('yenilgi');}
 }catch(e){if(window.console)console.error('sr159 emir',e);}return r;};
/* öndeyken meydan düellosundan sonra rapor */
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello,sv=S.savas;const md=d&&d.tip==='meydan'&&sv&&sv.sr;const m=md?d.sonMetin:null;const r=_dk.apply(this,arguments);if(md&&S.savas&&!S.savas.bitti)S.savas.rapor={duel:true,metin:m||''};return r;};
/* ekran */
function konusan(sv){const D=sv.danisman;return D?{ad:D.ad,kim:'Yoldaşın · '+(typeof SKAD==='function'?SKAD(D.uzm):D.uzm),seed:D.ad}:{ad:'Bir sipahi',kim:'Haberci',seed:'haberci'+sv.tur};}
function raporMetni(sv){const R=sv.rapor,K=KOMP[sv.komp]||KOMP.karma,D=sv.danisman,s=[];
 if(R.giris&&sv.nutuk){s.push(sv.nutuk);s.push(`Moral <b>+${sv.nutukM}</b>. Saflar yerini aldı, davullar bekliyor.`);return s;}
 if(R.giris){if(D){s.push(`Komutanım, keşif kolu döndü. Karşıdaki ordu <b>${K.i} ${K.ad}</b>${D.kesif?`, sayıları tam <b>${sv.dusman.sayi}</b>`:''}.`);s.push(K.t);}
  else{s.push('Komutanım, yanımızda keşfe gidecek bir yoldaş yok. Karşı ordunun düzenini bilmiyoruz.');s.push('Bütün ordu senin sırtında. Gözünü düşmanın niyetinden ayırma.');}
  s.push(`Bu uzun bir savaş olacak: en fazla <b>${sv.max}</b> dalga.`);return s;}
 if(R.duel){s.push(R.metin?R.metin:'Saflardan döndün.');s.push(`Düşmanda <b>${sv.dusman.sayi}</b> kişi kaldı, bizde <b>${Math.floor(S.asker.sayi)}</b>.`);return s;}
 const ad=EAD[R.k]||'Emrin';
 const ac={kalkan:`${ad}na yaklaşık <b>${R.carp}</b> düşman çarptı.`,okcu:`${ad} yaklaşık <b>${R.carp}</b> düşmanın üstüne indi.`,kanat:`Süvarimiz yaklaşık <b>${R.carp}</b> kişilik bir kola daldı.`,merkez:`Merkezde yaklaşık <b>${R.carp}</b> düşmanla göğüs göğüse girdik.`}[R.k]||`${ad} yaklaşık <b>${R.carp}</b> düşmanı karşıladı.`;
 s.push(ac);s.push(`Onların zayiatı <b style="color:#7ccf8a">${R.dk}</b>, bizim zayiatımız <b style="color:#e07a6a">${R.bk}</b>.`);
 {const iyi=R.cm>=1.2||(sv.son&&sv.son.iyi),kotu=R.bk>R.dk*1.5;const L=iyi?['Askerler "Allah Allah!" nidalarıyla ileri atıldı!','Mehter coştu, davullar gümbür gümbür!','Sancağımız önde dalgalanıyor; saflar demir gibi.','Bir sipahi düşman sancağını yere indirdi, naralar göğe yükseliyor!']:kotu?['Yaralılar çadıra taşınıyor; cerrahlar yetişemiyor.','Bir bölük dağılmak üzereydi, çavuşlar güçlükle topladı.','Toz dumandan kimin kime vurduğu belli değil.','Atların kişnemesi, yaralıların iniltisine karışıyor.']:['Kılıç şakırtısı ovayı dolduruyor.','Okçular yeni sadak istiyor.','Toz bulutu güneşi kapattı.','İki saf da kenetlenmiş, kimse geri adım atmıyor.'];if(Math.random()<0.7)s.push('<i>'+L[Math.floor(Math.random()*L.length)]+'</i>');}
 if(R.dalga>0)s.push(`📯 Dikkat! Düşmanın ikinci dalgası geldi: <b>+${R.dalga}</b> asker.`);
 if(R.mor<=-6)s.push('Adamlarımızın morali sarsıldı; saflarda homurtu var.');else if(R.mor>=5)s.push('Adamlar coştu, naralar atıyorlar!');
 if(R.dmor<=-12)s.push('Düşman saflarında panik başladı, bazıları geri kaçıyor.');
 if(D){if(R.cm>=1.3)s.push(`${D.ad}: "${K.i} Düzenlerine tam karşılık verdik, böyle devam!"`);else if(R.cm<=0.75)s.push(`${D.ad}: "Bu emir onların düzenine ters düştü. ${K.t}"`);
  const N=DNIYET[sv.gorunen||sv.niyet];if(N&&!sv.bitti)s.push(`${D.ad}: "Şimdi ${N.ad} gibi görünüyorlar."`);}
 else if(!sv.bitti)s.push('Emirlerini bekliyoruz, komutanım.');
 if(sv.bitti)s.push('Savaş sona erdi.');return s;}
function raporKart(sv){const k=konusan(sv);let por='';try{por=portre({tip:'delikanli',seed:k.seed,kul:'osm',ruh:sv.rapor&&sv.rapor.bk>sv.rapor.dk?'kizgin':'notr',uid:'sr'+sv.tur});}catch(e){}
 return `<div class="srkart"><div class="srbas"><div class="srpor">${por}</div><div><b>${esc(k.ad)}</b><small>${esc(k.kim)}</small></div></div><div class="srmetin">${raporMetni(sv).map(x=>`<p>${x}</p>`).join('')}</div>${sv.rapor.giris&&!sv.nutuk?`<p class="srsor">📣 Savaştan önce askerlerine seslen:</p><div class="srnutuk">${[['din','☪','Din ve şeref','Allah için, sancak için!'],['ganimet','💰','Ganimet','Zafer bizim, ganimet sizin!'],['aile','🏠','Yurt ve aile','Arkamızda analarımız var!']].map(([k,i,a,x])=>`<button class="chip" data-a="krl" data-t="sr159" data-k="nutuk" data-n="${k}"><b>${i} ${a}</b><small>${x}</small></button>`).join('')}</div>`:''}${!sv.rapor.giris&&!sv.nara&&S.asker.moral<45&&!sv.bitti?`<button class="chip srnara" data-a="krl" data-t="sr159" data-k="nara">📣 Saflara at sür, nara at!<small>bir kez · moral +</small></button>`:''}<button class="go" data-a="krl" data-t="sr159" data-k="tamam">${sv.rapor.giris?(sv.nutuk?'⚔ Saldırı!':'⚔ Konuşmadan başlat'):'⚔ Emir ver'}</button></div>`;}
const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);try{const sv=S.savas;if(!sv||!sv.sr||sv.ogr||typeof document==='undefined'||!document.createElement)return h;
 const K=KOMP[sv.komp]||KOMP.karma,D=sv.danisman;
 const ser=`<div class="srserit">${D?`🧭 ${esc(D.ad)}: düşman ${K.i} <b>${K.ad}</b>`:'🧭 Danışman yok · düşmanın düzeni bilinmiyor'} · dalga ${Math.min(sv.tur+1,sv.max)}/${sv.max}</div>`;
 const dv=document.createElement('div');dv.innerHTML=h;const fs=dv.querySelector('.svfs');if(!fs)return h;
 const ust=fs.querySelector('.svust');if(ust)ust.insertAdjacentHTML('afterend',ser);
 if(sv.rapor&&!sv.bitti){fs.querySelectorAll('.svbtn,.svek,.svkendin').forEach(e=>e.remove());
  if(sv.raporAcik||sv.rapor.giris||sv.rapor.duel)fs.insertAdjacentHTML('beforeend',`<div class="srov">${raporKart(sv)}</div>`);
  else if(sv.faz!=='sonuc')fs.insertAdjacentHTML('beforeend',`<div class="svbtn srdinle"><button class="go" data-a="krl" data-t="sr159" data-k="dinle">📯 Haberci geliyor · dinle</button></div>`);}
 return dv.innerHTML;}catch(e){if(window.console)console.error('sr159 ekran',e);return h;}};
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='sr159'){const sv=S.savas;if(!sv)return true;const k=b.dataset.k;
  if(k==='dinle'){sv.raporAcik=true;}
  else if(k==='nutuk'&&!sv.nutuk){const n=b.dataset.n,h=(S.beceri.hitabet||0);const m=Math.round(clamp(5+h/40+Math.random()*6+(n==='ganimet'&&S.para<500?3:0)+(n==='din'&&S.itibar>=300?3:0),4,18));S.asker.moral=clamp(S.asker.moral+m,0,100);sv.nutukM=m;kazan('hitabet',3);
   const T={din:['Sancağı kaldırdın: "Bu topraklar şehitlerin kanıyla yoğruldu! Allah bizimle!"','Askerler hep bir ağızdan "Allah Allah!" diye haykırdı; yer gök inledi.'],ganimet:['Atının üstünde dolandın: "Şu karşıdakilerin sandıkları altın dolu! Zafer bizim, ganimet sizin!"','Saflardan kahkahalar ve naralar yükseldi; gözler parladı.'],aile:['Kılıcını göğe kaldırdın: "Arkamızda analarımız, çocuklarımız var! Bir adım geri yok!"','Yaşlı bir nefer gözyaşını sildi; saflar sessizce kenetlendi.']}[n]||['Askerlerine seslendin.',''];sv.nutuk=T[0]+' '+T[1];}
  else if(k==='nara'&&!sv.nara){sv.nara=true;const m=Math.round(6+(S.beceri.hitabet||0)/60+Math.random()*4);S.asker.moral=clamp(S.asker.moral+m,0,100);sv.kayit.push(`Saflara at sürüp nara attın: moral +${m}.`);toast('📣 "Durun! Geri yok! Benimle!" · moral +'+m);}
  else if(k==='tamam'){const duelSonra=!sv.rapor||sv.rapor.giris||sv.rapor.duel?false:true;sv.rapor=null;sv.raporAcik=false;sv.faz='sec';
   if(duelSonra&&sv.kendin&&!sv.yarali&&!sv.bitti&&sv.tur>0&&sv.tur%3===1&&typeof meydanDuello==='function'){try{meydanDuello();}catch(e){}}}
  kaydet();render();return true;}return _kt.apply(this,arguments);};
const _sson=savasSonTamHTML;savasSonTamHTML=function(){let h=_sson.apply(this,arguments);try{const sv=S.savas;if(!sv||!sv.sr)return h;const I=sv.ist||{d:0,b:0,iyi:0,kotu:0,en:null},D=sv.danisman;
 const z=sv.sonuc==='zafer',bz=sv.sonuc==='bozgun'||sv.sonuc==='yenilgi';
 const alt=z?(sv.ic41?['Kale içi temizlendi! Sancağın burçlara çekiliyor.']:['Düşman bozguna uğradı! Sancağın tepede dalgalanıyor.','Ova senindir! Düşman atlarını bırakıp kaçtı.','Mehter zafer marşını çalıyor; askerler seni omuzlarına aldı.','Destanlara yazılacak bir gün! Adın dilden dile dolaşacak.'])[sv.ic41?0:sv.tur%4]:bz?(['Saflar dağıldı... Yaralıları toplayıp çekilmek zorundasın.','Bu gün düşmanın oldu. Ama savaş daha bitmedi.','Toz dumanın içinden kalanları topladın; acı bir yenilgi.'])[sv.tur%3]:'Akıllıca bir geri çekilme, ordunu yarın için korudu.';
 const yor=D?(z?`${D.ad}: "Komutanım, böylesini görmedim! ${I.iyi>=3?'Her hamlen yerindeydi.':'Zor oldu ama kazandık.'}"`:`${D.ad}: "Bir dahaki sefere ${({kalkanli:'ok yağmuruna güvenelim, süvariyi kalkanlara sürmeyelim',suvari:'kalkan duvarını erken örelim',okcu:'süvariyle kanattan saralım',karma:'niyetlerini daha dikkatli okuyalım'})[sv.komp]||'daha dikkatli olalım'}."`):'';
 const oz=`<div class="srozet"><h4>📜 Savaş raporu</h4><div class="srtab"><span>Dalga</span><b>${sv.tur}/${sv.max}</b><span>Düşman kaybı</span><b style="color:#7ccf8a">${I.d}</b><span>Bizim kayıp</span><b style="color:#e07a6a">${I.b}</b><span>Yerinde hamle</span><b>${I.iyi}</b><span>Ters düşen</span><b>${I.kotu}</b>${sv.benOldurdum?`<span>Kendi elinle</span><b>${sv.benOldurdum}</b>`:''}${I.en?`<span>En parlak an</span><b>${esc(I.en.ad)} (${I.en.tur}. dalga, −${I.en.dk})</b>`:''}</div>${yor?`<p class="sryor">${esc(yor)}</p>`:''}</div>`;
 h=h.replace(/<p class="dalt">/,`<p class="srslogan">${alt}</p><p class="dalt">`);h=h.replace('<div class="log">',oz+'<div class="log">');
 if(z)h=h.replace('<div class="dsonuc z">','<div class="dsonuc z srzafer">');}catch(e){if(window.console)console.error('sr159 son',e);}return h;};
try{const st=document.createElement('style');st.textContent='.srserit{position:relative;z-index:3;margin:4px 0;padding:5px 9px;border-radius:10px;background:rgba(20,14,8,.78);border:1px solid rgba(201,162,74,.45);font-size:13px;color:#f0e2bf}.srov{position:absolute;inset:0;z-index:95;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:10px 10px calc(10px + env(safe-area-inset-bottom,0px))}.srkart{max-height:calc(100% - 20px);overflow-y:auto;-webkit-overflow-scrolling:touch}.srkart{width:100%;max-width:420px;background:linear-gradient(180deg,#2c2114,#17110a);border:1.5px solid #c9a24a;border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.6);color:#f2e6cc}.srbas{display:flex;gap:10px;align-items:center;margin-bottom:6px}.srpor{width:74px;height:90px;flex:none;border-radius:10px;overflow:hidden;border:1px solid #c9a24a}.srpor svg{width:100%;height:100%}.srbas b{display:block;font-size:15px;color:#f3d27a}.srbas small{font-size:11px;opacity:.8}.srmetin p{margin:6px 0;font-size:15px;line-height:1.4}.srkart .go{width:100%;margin-top:8px;position:sticky;bottom:0;box-shadow:0 -8px 14px #17110a}.srdinle{display:block!important}.srsor{margin:8px 0 4px;font-weight:700;color:#f3d27a;font-size:13px}.srnutuk{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.srnutuk .chip{margin:0!important;min-width:0!important;flex-direction:column;text-align:center;padding:7px 4px!important;font-size:13px}.srnutuk .chip small{display:block!important;font-size:11px;opacity:.8}.srnara{width:100%;margin:6px 0 0!important;justify-content:center}.srmetin i{color:#e9cf96}.srslogan{font-size:15px;font-weight:700;color:#f3d27a;margin:2px 0 6px;text-shadow:0 2px 8px #000}.srozet{background:rgba(0,0,0,.4);border:1px solid rgba(201,162,74,.5);border-radius:12px;padding:8px 10px;margin:8px 0;text-align:left}.srozet h4{margin:0 0 6px;color:#f3d27a}.srtab{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;font-size:13px}.srtab b{text-align:right}.sryor{margin:7px 0 0;font-style:italic;font-size:13px;color:#e9dcc0}.srzafer h2{animation:srpar 1.2s ease-out both;font-size:40px!important;letter-spacing:3px;text-shadow:0 0 18px #f3c74a,0 3px 0 #6a4a10}@keyframes srpar{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25);opacity:1}100%{transform:scale(1)}}.srdinle .go{width:100%;font-size:17px;padding:14px}';document.head.appendChild(st);}catch(e){}
})();

