/* ================= ADIM 56: GİZLİ İŞLER BAŞTAN =================
   Eski altı iş (yankesicilik, barbut, ev soyma, kaçakçılık, sahte evrak, şantaj) menüden kalktı; yerine sekiz yeni iş geldi.
   Üç kademe: SOKAK (kese, yuzuk, konak) → ÇETE (kayik, ferman, baskin) → EFSANE (konvoy, saray).
   Her işin 5 zorluğu var; zorluk hem oyunu hem kazancı büyütür. Zar yok: sonucu oyuncunun eli ve karakterin becerisi belirler.
   Bu dosya çatı: menü, hazırlık, döngü, sonuç. Oyunlar: oyun_53 (sokak), oyun_54 (çete), oyun_55 (efsane).
   Bir oyun = OY[k] = {kur,adim,ciz,bas,surukle,birak,alt,dugme}; hepsi o (tur nesnesi) üstünde çalışır. */
(function(){
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__gz52)return;
/* işler sokak rütbesiyle, zorluklar kazandıkça açılır */
const OY={},cl=(v,a,b)=>v<a?a:v>b?b:v,R=()=>Math.random(),ar=(a,b)=>a+R()*(b-a),sec=a=>a[R()*a.length|0],TAU=Math.PI*2;
const fmt2=n=>Math.round(n).toLocaleString('tr-TR');
const bec=k=>{try{return S.beceri[k]||0;}catch(e){return 0;}};
const kul=()=>{try{return SEHIR_KULTUR(S.sehir);}catch(e){return 'osm';}};
const DOGU=()=>['osm','saf','kir'].includes(kul());
const rutbe=()=>{try{return window.__sr187.rutbe();}catch(e){return 0;}};
const yer=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;return y;};
const ST=()=>{const s=S.gz52=S.gz52||{};s.lv=s.lv||{};return s;};

/* ---- resim ve ses ---- */
const IM={};function I(y){if(!IM[y]){const i=IM[y]=new Image();i.src=y;}return IM[y];}
const hz=i=>i&&i.complete&&i.naturalWidth>0;
const SP=new Image();if(window.__tvIMG&&window.__tvIMG.b)SP.src=window.__tvIMG.b;
const sonS={};function ses(k,ara){const t=performance.now();if(t-(sonS[k]||0)<(ara||90))return;sonS[k]=t;try{const X=window.SFX;if(X&&X[k])X[k](1);}catch(e){}}
const titre=n=>{try{navigator.vibrate&&navigator.vibrate(n);}catch(e){}};

/* ---- çizim yardımcıları ---- */
function kapla(g,i,W,H,px,py){if(!hz(i))return;const s=Math.max(W/i.naturalWidth,H/i.naturalHeight),w=i.naturalWidth*s,h=i.naturalHeight*s;g.drawImage(i,(W-w)*(px==null?.5:px),(H-h)*(py==null?.5:py),w,h);}
function golge(g,x,y,rx,ry,a){g.fillStyle=`rgba(0,0,0,${a||.35})`;g.beginPath();g.ellipse(x,y,rx,ry||rx*.35,0,0,TAU);g.fill();}
/* hareketli asker: n sayfa, r satır (0 durur 1 yürür 2 vurur 3 düşer), k kare */
const N={bizp:0,bizo:1,bizs:2,mzr:4,okc:5,atl:6,hay:7,balta:8,pala:9,arb:10,fx:11};
function asker(g,n,r,k,x,y,b,ters,a){if(!hz(SP))return;if(a!=null)g.globalAlpha=a;const sx=n%4*512+(k&3)*128+1,sy=(n/4|0)*512+r*128+1;if(ters){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(SP,sx,sy,126,126,-b/2,y-b*.9,b,b);g.restore();}else g.drawImage(SP,sx,sy,126,126,x-b/2,y-b*.9,b,b);if(a!=null)g.globalAlpha=1;}
/* çarşı halkı: 1080×470, üç duruş */
function kisi(g,i,k,x,y,h,ters,egim){if(!hz(i))return;const w=h*360/470;g.save();g.translate(x,y);if(egim)g.rotate(egim);if(ters)g.scale(-1,1);g.drawImage(i,k*360,0,360,470,-w/2,-h*.98,w,h);g.restore();}
function simge(g,k,x,y,b){const i=I('kart/kusatma/simge.webp');if(hz(i))g.drawImage(i,k%4*100,(k/4|0)*100,100,100,x-b/2,y-b/2,b,b);}
function yaz(g,t,x,y,b,r,hiza,kalin){g.font=`${kalin===0?500:800} ${b}px Lora,Georgia,serif`;g.textAlign=hiza||'center';g.textBaseline='middle';g.lineWidth=b*.24;g.lineJoin='round';g.strokeStyle='rgba(12,7,3,.88)';g.strokeText(t,x,y);g.fillStyle=r||'#ffeec2';g.fillText(t,x,y);}
function yuv(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);}
function cubuk(g,x,y,w,h,v,renk){g.fillStyle='rgba(10,6,3,.8)';yuv(g,x-1.5,y-1.5,w+3,h+3,h/2+1);g.fill();if(v>0){g.fillStyle=renk;yuv(g,x,y,Math.max(h,w*cl(v,0,1)),h,h/2);g.fill();}}

/* ---- parçacık ve yazı ---- */
function patla(o,x,y,renk,n,h){for(let i=0;i<(n||12);i++){const a=R()*TAU,v=(h||130)*(.35+R()*.65);o.pr.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,o:.5+R()*.4,o0:.9,r:renk,b:2+R()*3});}}
function ucan(o,t,x,y,renk,b){o.yz.push({t,x,y,r:renk||'#ffe08a',b:b||20,o:1.1});}
function fxler(o,g,dt){g.save();o.pr=o.pr.filter(p=>{p.o-=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.o<=0)return false;g.globalAlpha=cl(p.o/p.o0,0,1);g.fillStyle=p.r;g.beginPath();g.arc(p.x,p.y,p.b,0,TAU);g.fill();return true;});
 o.yz=o.yz.filter(p=>{p.o-=dt;p.y-=46*dt;if(p.o<=0)return false;g.globalAlpha=cl(p.o*2,0,1);yaz(g,p.t,cl(p.x,50,o.W-50),p.y,p.b,p.r);return true;});g.restore();}
const sars=(o,n)=>{o.sars=Math.max(o.sars||0,n);};

/* sahte belgenin adı şehrin medeniyetine göre */
const FAD=()=>S.sehir==='roma'?['Sahte bulla','Papanın armasını kendin çiz']:({osm:['Sahte ferman','Tuğrayı kendi elinle çek'],saf:['Sahte ferman','Şahın mührünü kendin çiz'],kir:['Sahte yarlık','Tarak tamgayı kendin çiz'],mos:['Sahte gramota','Çift başlı kartalı çiz'],leh:['Sahte berat','Taçlı kartalı kendin çiz'],alm:['Sahte berat','İmparator kartalını çiz'],fra:['Sahte mektup','Kralın zambağını çiz'],ven:['Sahte ferman','Kanatlı aslanı kendin çiz'],ita:['Sahte berat','Şehrin armasını kendin çiz']})[kul()]||['Sahte ferman','Tuğrayı kendi elinle çek'];
/* ================= İŞLER ================= */
const IS=[
 {k:'kese',ad:'Kese kapma',kd:0,r:0,ik:'👛',img:'kart/cep/el_kes.jpg',alt:'Kalabalıkta el çabukluğu',para:20,sp:6,ht:5,bc:'gizlilik',
  nasil:[['👆','Birine <b>basılı tut</b>: elin keseye uzanır'],['🗡','Bıçak <b>altın bantta</b> iken bırak'],['🏮','<b>Bekçinin fenerinde</b> sakın kesme']]},
 {k:'yuzuk',ad:'Yüzük oyunu',kd:0,r:0,ik:'💍',img:'kart/arka/kumar_gece.jpg',alt:'Fincanı takip et, payını büyüt',para:0,sp:4,ht:2,bc:'hitabet',
  nasil:[['💍','Yüzüğün hangi <b>fincanda</b> olduğunu gör'],['👀','Fincanlar karışırken <b>gözünü ayırma</b>'],['💰','Bilince al çık ya da <b>devam et</b>']]},
 {k:'konak',ad:'Konak soygunu',kd:0,r:1,ik:'🏚',img:'kart/cep/ev_tuccar.jpg',alt:'Karanlıkta sessizce gez',para:40,sp:10,ht:9,bc:'gizlilik',
  nasil:[['🕹','Parmağını <b>sürükle</b>: az çek sessiz, çok çek koşar'],['🏮','<b>Fenere girme</b>, perdeye saklan, mumları söndür'],['😴','Ev sahibini <b>uyandırmadan</b> topla, kapıdan çık']]},
 {k:'kayik',ad:'Kaçak kayığı',kd:1,r:1,ik:'🛶',get img(){return 'kart/'+window.__fon68.ces('arka/kacak_iskele_gece.jpg');},alt:'Devriye ışıklarını atlat',para:65,sp:14,ht:9,bc:'denizcilik',
  nasil:[['👆','<b>Sürükle</b>: kürek çek. <b>Kaldır</b>: yavaşla'],['🔦','<b>Işıktan</b> kaç, <b>sazlığa</b> sokul, kimse görmez'],['🌅','<b>Gün ağarmadan</b> iskeleye var']]},
 {k:'ferman',get ad(){return FAD()[0];},kd:1,r:2,ik:'📜',img:'kart/arka/sahte_oda_gece.jpg',get alt(){return FAD()[1];},para:60,sp:14,ht:8,bc:'zanaat',
  nasil:[['✒','Parlayan <b>noktadan başla</b>, armayı çiz'],['〰','Çizgiyi parmağınla <b>taşmadan</b> izle'],['⏳','Mum sönmeden <b>bitir</b>, mührü bas']]},
 {k:'baskin',ad:'Çete baskını',kd:1,r:2,ik:'🗡',img:'kart/arka/gece_baskin.jpg',alt:'Rakip çetenin inini bas',para:160,sp:26,ht:14,bc:'taktik',
  nasil:[['🃏','Adam seç, <b>bir yola dokun</b>: oradan yürür'],['⚔','Kalkan <b>kurşunu keser</b>, bıçak <b>tüfekçiyi</b> biçer'],['💀','Sokağın <b>sonuna yürü</b>, reisi devir']]},
 {k:'konvoy',ad:'Hazine konvoyu',kisa:'Pusu',kd:2,r:3,ik:'🐎',img:'kart/savas/arazi_orman.jpg',alt:'Ormanda pusu kur',para:260,sp:34,ht:18,bc:'taktik',
  nasil:[['🌳','Çalılara dokun, <b>adamını gizle</b>'],['⬆','Vurdukça para gelir, <b>güçlendir</b>'],['💰','<b>Hazine arabaları</b> kaçmadan durdur']]},
 {k:'saray',ad:'Saray soygunu',kd:2,r:4,ik:'👑',img:'kart/mekan/hazine.jpg',alt:'Avlu, kasa, çatı: üç perde',para:700,sp:60,ht:30,bc:'gizlilik',
  nasil:[['🌙','<b>1.</b> Muhafızlara görünmeden hazineye var'],['🔐','<b>2.</b> Kasanın halkalarını tam yerinde durdur'],['🏃','<b>3.</b> Çatılardan <b>atlayarak</b> kaç']]}];
const KD=[['Sokak','küçük işler, hızlı para'],['Çete','adam ve cesaret ister'],['Efsane','adı dilden dile dolaşır']];
const TK={duman:['💨','Duman ×2','yakayı sıyır'],kilik:['🧥','Muhafız kılığı','geç fark ederler'],maymun:['🗝','Usta maymuncuk','kasa kolaylaşır'],ip:['🪢','İpli kanca','düşünce kurtarır']};
const isB=k=>IS.find(i=>i.k===k);
/* Ömer, 24 Aralık: gizli işler kazançlı ama savaş gelirinin altında kalsın, abartı yok; riskli olsun, aynı iş üst üste yapılınca kazanç düşsün */
const carp=L=>[1,1.3,1.6,1.9,2.2][L-1];
const taban=(k,L)=>Math.round(isB(k).para*carp(L));
/* HER ŞEHİRDE BAŞTAN (Ömer, 28 Aralık): yeni şehirde kimse seni tanımaz, önce küçük işler. sh[şehir] orada biten iş sayısı, TNR o iş için gereken.
   Sokak Ağası da baştan başlar ama yarısı yeter (Ömer, 29 Aralık); yalnız o şehirde çetesi olan muaftır. Rütbe, yıldız ve beceri hiç silinmez. */
const TNR={konak:2,kayik:2,ferman:4,baskin:4},TNA={konak:1,kayik:1,ferman:2,baskin:2,konvoy:2,saray:2};/* TNA: Sokak Ağası ve üstü */
const sehirIs=()=>{const s=ST();if(!s.sh){s.sh={};if(Object.keys(s.lv).length&&S.sehir)s.sh[S.sehir]=4;/* eski kayıt: bulunduğu şehir onu tanır */}return s.sh[S.sehir]||0;};
const lidB=()=>!!((S.yeralti||{}).lider||{})[S.sehir],tamT=()=>rutbe()>=3?2:4,tnr=()=>lidB()?tamT():Math.min(tamT(),sehirIs());/* şehrin tanınırlığı */
const tanin=k=>lidB()?0:Math.max(0,((rutbe()>=3?TNA:TNR)[k]||0)-sehirIs());
const acikMi=i=>rutbe()>=i.r&&!tanin(i.k),lvAcik=(k,L)=>L<=(ST().lv[k]||0)+1;
/* enerji: her iş yorar. Büyük işlerden sonra o iş soğuyana kadar beklenir (gün). Aynı iş bir günde ikiden çok yapılırsa çarşı uyanır, kazanç düşer. */
/* 30 Aralık (Ömer: "gizli işler gereksiz para kazandırıyor, günde 3.000 akçe geldi"): bot sekiz oyunu da oynadı; boş bir şehirde iyi bir gün 6 bine çıkıyordu.
   Kazançlar dörtte bire-beşte bire indi, ferman ve kayık da artık günde bir kez, büyük işlerin beklemesi uzadı. Hedef: usta bir gizli iş günü savaşın bir gününü geçmesin. */
const ENRJ={kese:10,yuzuk:10,konak:18,kayik:18,ferman:20,baskin:28,konvoy:35,saray:45},BEK={ferman:1,kayik:1,baskin:4,konvoy:10,saray:30};
const enj=()=>{try{return enerji();}catch(e){return 100;}},gun=()=>S.gun||0;
const bekle=k=>{const b=ST().bk&&ST().bk[k];return b?Math.max(0,b-gun()):0;};
const kacinci=k=>{const s=ST(),g=s.gs=s.gs&&s.gs.g===gun()?s.gs:{g:gun(),n:{}};return g.n[S.sehir+'|'+k]||0;};
/* son yedi günde aynı şehirde aynı iş: çarşı tanır, kazanç düşer. Başka şehirde baştan başlar; büyük işin beklemesi (BEK) ise her yerde ortaktır */
const hafta=k=>{const s=ST();s.hf=(s.hf||[]).filter(x=>gun()-x[0]<7);return s.hf.filter(x=>x[1]===k&&(x[2]||S.sehir)===S.sehir).length;};
const haftaCarp=k=>[1,1,.85,.7,.55,.45][Math.min(5,hafta(k))];
const pay=k=>k==='yuzuk'?1:[1,1,.7,.5,.35][Math.min(4,kacinci(k))]*haftaCarp(k);
/* aranma yüksekken iş bitse bile subaşına yakalanabilirsin: ganimet gider, ceza ödenir, bu şehirde birkaç gün iş yok */
const kovuk=()=>{const b=(ST().kov||{})[S.sehir];return b?Math.max(0,b-gun()):0;};
const RAD=['Serseri','Yankesici','Kabadayı','Sokak Ağası','Sultan'];

let el=null,O=null,ekran='',sec52=null,LV=1,tk=[],raf=0,sonT=0,cv=null,g=null,DPR=1;
function kutu(){if(!el){el=document.createElement('div');el.id='gz52';document.body.appendChild(el);el.addEventListener('click',tikla);}return el;}
function kapat(){dur();O=null;if(el)el.remove();el=null;ekran='';try{render();}catch(e){}}
function dur(){cancelAnimationFrame(raf);raf=0;}

/* ---- menü ---- */
const BAHIS_EN=L=>[10,30,60,120,200][L-1];
function hub(){try{if(!S||S.aktif||S.duello||S.savas)return;}catch(e){return;}dur();O=null;ekran='hub';const y=yer(),kart=i=>{const a=acikMi(i),l=ST().lv[i.k]||0;return `<button class="gz-k${a?'':' kilit'}${i.k==='saray'?' buyuk':''}" data-g="${a?'is':'kilit'}" data-k="${i.k}" style="background-image:linear-gradient(180deg,rgba(0,0,0,.06) 20%,rgba(8,4,2,.92)),url(${i.img})"><span class="gz-ik">${a?i.ik:'🔒'}</span>${l?`<span class="gz-yl">${'★'.repeat(l)}</span>`:''}<b>${i.ad}</b><small>${!a?(rutbe()<i.r?RAD[i.r]+' olunca':tanin(i.k)+' iş sonra'):bekle(i.k)?`⏳ ${bekle(i.k)} gün sonra`:i.alt}</small></button>`;};
 kutu().innerHTML=`<div class="gz-ic"><header><div><h2>🕶 Gizli işler</h2><p>${CITIES[S.sehir].ad} · ${RAD[rutbe()]} · 💰 ${fmt2(S.para)}</p></div><button class="gz-x" data-g="kapat" aria-label="Kapat">✕</button></header>
 <div class="gz-ar" title="Aranma"><div class="gz-dn gz-tn"><span>Tanınırlık</span><i><u style="width:${tnr()/tamT()*100}%"></u></i><b>${tnr()}/${tamT()}</b></div><span>${CITIES[S.sehir].ad} · aranma</span><i><u style="width:${cl(y.heat,0,100)}%"></u></i><b>${Math.round(y.heat)}</b>${y.heat>=25&&window.__ar99&&__ar99.sakinYaz()?`<div class="gz-sk">🌙 ${__ar99.sakinYaz()}</div>`:''}${window.__ar99&&__ar99.basladi()?`<div class="gz-dn"><span>Dünya</span><i><u style="width:${__ar99.dunya()}%"></u></i><b>${Math.round(__ar99.dunya())}</b></div>`:''}</div>
 ${KD.map((d,n)=>`<h3>${d[0]} <small>${d[1]}</small></h3><div class="gz-sr s${n}">${IS.filter(i=>i.kd===n).map(kart).join('')}</div>`).join('')}</div>`;}

/* ---- hazırlık ---- */
function hazirlik(k){dur();O=null;ekran='haz';sec52=k;const i=isB(k),b=ST().lv[k]||0;const kz=k==='yuzuk'?'Bahsin 5 katına kadar':`≈ ${fmt2(taban(k,LV)*pay(k))} akçe`,bk=bekle(k)||kovuk(),kv=kovuk(),yor=enj()<ENRJ[k];
 kutu().innerHTML=`<div class="gz-haz${/arka\//.test(i.img)?' dk':''}" style="background-image:linear-gradient(180deg,rgba(10,6,3,.05),rgba(10,6,3,.22) 34%,rgba(14,8,4,.97) 60%),url(${i.img})"><header><button class="gz-x" data-g="hub" aria-label="Geri">←</button></header>
 <div class="gz-al"><h2>${i.ik} ${i.ad}</h2><ul>${i.nasil.map(n=>`<li><span>${n[0]}</span><p>${window.__dil?window.__dil.cevir(n[1]):n[1]}</p></li>`).join('')}</ul>
 ${k==='saray'?`<div class="gz-et">Yanına iki şey al</div><div class="gz-tk">${Object.entries(TK).map(([t,a])=>`<button data-g="tk" data-k="${t}" class="${tk.includes(t)?'on':''}"><span>${a[0]}</span><b>${a[1]}</b><small>${a[2]}</small></button>`).join('')}</div>`:''}
 <div class="gz-et">Zorluk <em>${kz}</em></div><div class="gz-lv">${[1,2,3,4,5].map(L=>`<button data-g="lv" data-k="${L}" class="${L===LV?'on':''}" ${lvAcik(k,L)?'':'disabled'}>${L}<small>${L<=b?'★':['Çırak','Kalfa','Usta','Belalı','Efsane'][L-1]}</small></button>`).join('')}</div>
 ${kv?`<div class="gz-et">⛓ Subaşının adamları seni tanıyor: ${kv} gün bu şehirde iş yok</div>`:pay(k)<1&&!bk?`<div class="gz-et">🏮 ${kacinci(k)>=2?'Bugün':'Bu hafta'} bu işi çok yaptın, herkes tetikte: kazanç %${Math.round(pay(k)*100)}</div>`:''}${!kv&&yer().heat>=40&&k!=='yuzuk'?`<div class="gz-et">👁 Aranman yüksek: iş bitse de yakalanabilirsin (%${Math.round(yakala()*100)})</div>`:''}<button class="gz-bas" data-g="${yor?'yorgun':'basla'}" ${bk?'disabled':''}>${bk?`⏳ Ortalık yatışsın: ${bk} gün`:`İşe başla <small style="font-weight:500;font-size:14px;opacity:.85">⚡${ENRJ[k]}</small>`}</button></div></div>`;}

/* ---- oyun ekranı ---- */
function yorgunMu(k){if(enj()>=ENRJ[k])return false;const f=window.__tk238f;try{if(f&&f.kart)f.kart(isB(k).ad,ENRJ[k]);else toast('Çok yorgunsun; önce dinlen.');}catch(e){}return true;}
function basla(k,L){dur();sec52=k;LV=L||LV;if(bekle(k)||kovuk()||!lvAcik(k,LV)||!acikMi(isB(k))||(k==='yuzuk'&&S.para<BAHIS_EN(LV)))return hazirlik(k);if(yorgunMu(k))return hazirlik(k);S.enerji=Math.max(0,enj()-ENRJ[k]);const kz=pay(k),n0=kacinci(k);ST().gs.n[S.sehir+'|'+k]=n0+1;(ST().hf=ST().hf||[]).push([gun(),k,S.sehir]);ekran='oyun';const i=isB(k);
 kutu().innerHTML=`<div class="gz-oy"><header><b class="gz-ad">${i.ik} ${i.kisa||i.ad}</b><span class="gz-pr"></span><button class="gz-x" data-g="cik" aria-label="Çık">✕</button></header><div class="gz-sh"><canvas></canvas></div><footer class="gz-ft"></footer></div>`;
 cv=el.querySelector('canvas');g=cv.getContext('2d');
 O={k,L:LV,kc:n0,t:0,para:0,taban:Math.round(taban(k,LV)*kz),pr:[],yz:[],tk:tk.slice(),W:0,H:0,ust:1+Math.min(.3,bec(i.bc)/1000*.3),bitti:0};
 const G=OY[k];altCiz();olc();G.kur(O);altCiz();olc();G.boyut&&G.boyut(O);
 const P=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*O.W/r.width,(e.clientY-r.top)*O.H/r.height];};
 cv.onpointerdown=e=>{e.preventDefault();if(!O||O.bitti)return;try{cv.setPointerCapture(e.pointerId);}catch(x){}O.pid=e.pointerId;const p=P(e);G.bas&&G.bas(O,p[0],p[1]);};
 cv.onpointermove=e=>{if(!O||O.bitti||e.pointerId!==O.pid)return;const p=P(e);G.surukle&&G.surukle(O,p[0],p[1]);};
 cv.onpointerup=cv.onpointercancel=e=>{if(!O||e.pointerId!==O.pid)return;O.pid=null;if(O.bitti)return;const p=P(e);G.birak&&G.birak(O,p[0],p[1]);};
 sonT=performance.now();raf=requestAnimationFrame(dongu);}
function olc(){const k=cv.parentElement,W=k.clientWidth,H=k.clientHeight;if(!W||!H)return;DPR=Math.min(2,window.devicePixelRatio||1);if(O.W===W&&O.H===H)return;O.W=W;O.H=H;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';}
function altCiz(){if(!el||!O)return;const f=el.querySelector('.gz-ft'),h=OY[O.k].alt?OY[O.k].alt(O):'';if(f&&f.__h!==h){f.innerHTML=h;f.__h=h;}}
function dongu(t){raf=0;if(!O||!el)return;const dt=Math.min(.045,(t-sonT)/1000);sonT=t;const G=OY[O.k];
 try{const w0=O.W,h0=O.H;olc();if((w0!==O.W||h0!==O.H)&&G.boyut)G.boyut(O);if(!O.bitti){O.t+=dt;G.adim(O,dt);}else{O.bitti-=dt;if(O.bitti<=0){sonuc();return;}}
 g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,O.W,O.H);if(O.sars>0){O.sars=Math.max(0,O.sars-dt*26);g.translate((R()-.5)*O.sars,(R()-.5)*O.sars);}
 G.ciz(O,g,dt);fxler(O,g,dt);
 if(O.kizar>0){O.kizar-=dt;g.fillStyle=`rgba(190,20,10,${cl(O.kizar,0,.4)})`;g.fillRect(-20,-20,O.W+40,O.H+40);}
 const pr=el.querySelector('.gz-pr'),m=G.ust?G.ust(O):'💰 '+fmt2(O.para);if(pr&&pr.__m!==m){pr.textContent=m;pr.__m=m;}altCiz();}catch(e){if(window.console)console.error('gz52 '+O.k,e);}
 if(O&&!raf)raf=requestAnimationFrame(dongu);}

/* ---- bitiş ---- */
function kazandi(o,m,oran){if(o.bitti)return;o.zafer=1;o.m=m;o.oran=oran==null?1:oran;o.bitti=.9;ses('coin');}
function kaybetti(o,m){if(o.bitti)return;o.zafer=0;o.m=m;o.bitti=1.1;o.kizar=.5;sars(o,14);ses('hasar');titre(120);}
const bm=a=>{try{return window.__bcM?window.__bcM(a):1;}catch(e){return 1;}},yet=k=>(k!=='yuzuk'&&window.__ar99?window.__ar99.kat():1)*yetK(k),yetK=k=>k==='kese'?bm('kese')*(1+(window.__bcP?window.__bcP('gizlilik')*.01:0)):k==='konak'||k==='saray'?bm('ev'):k==='yuzuk'?bm('barbut'):1;
const yakala=()=>{const h=yer().heat;return h<40?0:cl((h-30)/140,0,.5);};
function sonuc(){const o=O,i=isB(o.k),y=yer(),yk=o.zafer&&o.para>0&&o.k!=='yuzuk'&&R()<yakala();if(yk){o.zafer=0;o.yk=1;o.kayip=Math.min(S.para,Math.round(o.taban*.15*bm('ceza')));(ST().kov=ST().kov||{})[S.sehir]=gun()+4;try{const L=S.lordIliski||(S.lordIliski={});L[S.sehir]=cl((L[S.sehir]||0)-5,-100,100);}catch(e){}o.m='İşi bitirdin ama köşede subaşının adamları bekliyordu. Ganimet elinden alındı, ceza kesildi; birkaç gün bu şehirde kimse seninle iş yapmaz.';}dur();ekran='son';const c=[],q=o.L,bos=o.zafer&&!(o.para>0);/* eli boş dönen ne kazanır ne yakalanır */let p=0,sp=0,h=0;
 if(bos)o.oran=0;else if(o.zafer){const kp=IS.filter(x=>rutbe()>=x.r&&tanin(x.k)),n0=sehirIs();ST().sh[S.sehir]=n0+1;const yn=kp.filter(x=>!tanin(x.k));if(yn.length)o.m+=` ${CITIES[S.sehir].ad} sokakları seni tanıdı. Yeni iş var: ${yn.map(x=>x.ad).join(', ')}.`;if(BEK[o.k])(ST().bk=ST().bk||{})[o.k]=gun()+BEK[o.k];p=Math.round(o.para*yet(o.k));sp=Math.round(i.sp*(1+(q-1)*.35)*cl(o.oran,.4,1.3));h=i.ht;S.para+=p;ST().lv[o.k]=Math.max(ST().lv[o.k]||0,o.oran>=.6?q:0);y.saygi+=Math.max(1,Math.round(sp/6));try{kazan(i.bc,4+q*2);}catch(e){}try{window.__sr187.puan(sp);}catch(e){}ses(q>=4||i.kd===2?'zafer':'coin',0);}
 else{h=Math.round(i.ht*1.6);const cz=o.kayip!=null?o.kayip:Math.min(S.para,Math.round(o.taban*.08*bm('ceza')));p=-Math.min(S.para,cz);S.para+=p;ses('yenilgi',0);}
 y.heat=cl(y.heat+h,0,100);if(window.__ar99&&h){const yy=[__ar99.yay(o.k,h),__ar99.uyari()].filter(Boolean).join(' ');if(yy)o.m+=' '+yy;}if(o.zafer&&!bos&&(o.k==='baskin'||o.k==='konvoy'))S.korku=cl((S.korku||0)+4+q,0,100);
 c.push([p>=0?'iyi':'kotu',(p>=0?'+':'−')+fmt2(Math.abs(p)),'akçe']);if(sp)c.push(['iyi','+'+sp,'sokak puanı']);if(h)c.push(['kotu','+'+h,'aranma']);
 if(o.zafer&&(o.k==='baskin'||o.k==='konvoy'))c.push(['iyi','+'+(4+q),'korku']);
 if(o.zafer&&!bos&&o.k==='konak'&&window.__kt99){const g=window.__kt99.soygun(q);if(g){c.push(['iyi',g[0],q===4?'kaçak mal':'mühürlü']);o.m+=' '+g[1];}}
 const yl=bos?0:o.zafer?(o.oran>=1?3:o.oran>=.75?2:1):0;
 kutu().innerHTML=`<div class="gz-haz son${bos&&/arka\//.test(i.img)?' dk':''}" style="background-image:linear-gradient(180deg,rgba(10,6,3,.1),rgba(10,6,3,.45) 36%,rgba(14,8,4,.97) 60%),url(${bos?i.img:o.zafer?(i.kd===2?'kart/mekan/hazine.jpg':'kart/cep/yuk_teslim.jpg'):'kart/mekan/yakala.jpg'})"><div class="gz-al">
 <div class="gz-3y">${[1,2,3].map(n=>`<span class="${n<=yl?'on':''}">★</span>`).join('')}</div><h2>${bos?'Elin boş kaldı':o.zafer?'İş tamam':'Yakayı ele verdin'}</h2><p class="gz-m">${o.m}</p>
 <div class="gz-c">${c.map(a=>`<div class="${a[0]}"><b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div>
 ${bekle(o.k)?`<button class="gz-bas" data-g="kapat">Arka sokağa dön</button>`:o.zafer&&!bos&&q<5&&lvAcik(o.k,q+1)?`<button class="gz-bas" data-g="ileri">Daha zoru: ${q+1}. seviye</button>`:`<button class="gz-bas" data-g="tekrar">↻ Bir daha</button>`}
 <div class="gz-iki">${bekle(o.k)?'<button data-g="haz">📖 İşe bak</button>':'<button data-g="kapat">🚪 Çık</button>'}<button data-g="hub">🕶 İşler</button></div></div></div>`;O=null;try{kaydet();}catch(e){}}

function tikla(e){const b=e.target.closest('[data-g]');if(!b||b.disabled)return;const a=b.dataset.g,k=b.dataset.k;e.stopPropagation();
 if(a==='kapat')kapat();else if(a==='hub')hub();else if(a==='is'){LV=Math.min(5,(ST().lv[k]||0)+1);hazirlik(k);}
 else if(a==='kilit'){try{toast(tanin(k)&&rutbe()>=isB(k).r?`🔒 ${CITIES[S.sehir].ad} seni daha tanımıyor. Önce ${tanin(k)} iş daha bitir.`:'🔒 Bu iş için rütben yetmiyor. Sokak puanı topla.');}catch(x){}}
 else if(a==='lv'){LV=+k;hazirlik(sec52);}else if(a==='tk'){if(tk.includes(k))tk=tk.filter(x=>x!==k);else{tk.push(k);if(tk.length>2)tk.shift();}hazirlik(sec52);}
 else if(a==='yorgun')yorgunMu(sec52);else if(a==='basla')basla(sec52,LV);else if(a==='tekrar')basla(sec52,LV);else if(a==='ileri')basla(sec52,Math.min(5,LV+1));else if(a==='haz')hazirlik(sec52);
 else if(a==='cik'){if(O&&OY[O.k].cik&&OY[O.k].cik(O))return;hazirlik(sec52);}
 else if(a==='o'&&O&&!O.bitti){OY[O.k].dugme(O,k);altCiz();}}
/* eski menüye giden her düğme buraya gelir */
window.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-gi="hub"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();hub();},true);

const st=document.createElement('style');st.textContent=`
#gz52{position:fixed;inset:0;z-index:9600;background:#120b06;color:#f6e7c4;font-family:Lora,Georgia,serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden}
#gz52 *{box-sizing:border-box}
#gz52 h2,#gz52 h3,#gz52 p,#gz52 ul{margin:0;padding:0;list-style:none}
html body #gz52 button{font-family:inherit;color:#fbeecb;border-radius:12px;border:1.5px solid rgba(224,179,84,.7);background:#2b1a0d;box-shadow:none;margin:0;min-height:0;min-width:0;text-shadow:none;cursor:pointer;touch-action:manipulation;animation:none}
html body #gz52 button:active{transform:scale(.97)}html body #gz52 button:disabled{opacity:.4}
html body #gz52 .gz-x{flex:none;width:44px;height:44px;border-radius:50%;padding:0;font-size:18px;background:rgba(18,11,6,.85)}
#gz52 .gz-ic{height:100%;max-width:560px;margin:auto;padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));display:grid;grid-template-rows:auto auto auto 1fr auto 1fr auto 1.15fr;gap:7px;background:linear-gradient(#120b06e0,#120b06f2),url(kart/arka/sokak.jpg) center/cover}
#gz52 .gz-ic header{display:flex;justify-content:space-between;align-items:center;gap:10px}
#gz52 h2{font-size:24px;line-height:1.1;color:#ffd987}#gz52 .gz-ic header p{font-size:14px;opacity:.85;margin-top:3px}
#gz52 .gz-dn{width:100%;display:flex;align-items:center;gap:9px;margin-top:-4px;color:#d9c7a0}#gz52 .gz-ar .gz-dn i{height:4px}#gz52 .gz-ar .gz-dn u{background:linear-gradient(90deg,#8a5bc0,#d1331c)}#gz52 .gz-ar .gz-tn{margin:0 0 -4px}#gz52 .gz-ar .gz-tn u{background:linear-gradient(90deg,#4f8f5f,#8fd49a)}#gz52 .gz-sk{width:100%;font-size:13px;color:#d9c7a0;margin-top:-5px}#gz52 .gz-ar{display:flex;flex-wrap:wrap;align-items:center;gap:9px;font-size:13px}#gz52 .gz-ar i{flex:1;height:7px;border-radius:9px;background:#0008;overflow:hidden}#gz52 .gz-ar u{display:block;height:100%;background:linear-gradient(90deg,#e0a63a,#d1331c)}
#gz52 h3{font-size:17px;color:#ffd987;line-height:1.2}#gz52 h3 small{font-size:13px;font-weight:400;color:#d9c7a0;margin-left:5px}
#gz52 .gz-sr{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr));min-height:0}#gz52 .gz-sr.s2{grid-template-columns:1fr 1.45fr}
html body #gz52 .gz-k{position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:left;padding:8px 9px 9px;background-size:cover;background-position:center;overflow:hidden;gap:2px}
#gz52 .gz-k b{font-size:15px;line-height:1.12;color:#fff1cc}#gz52 .gz-k small{font-size:12px;line-height:1.2;color:#e6d6b0}#gz52 .gz-k.buyuk b{font-size:20px}#gz52 .gz-k.buyuk{border-color:#ffd66b!important;box-shadow:0 0 18px rgba(255,200,80,.35)!important}
#gz52 .gz-k.kilit{filter:grayscale(.8) brightness(.7)}#gz52 .gz-ik{position:absolute;top:6px;left:8px;font-size:24px;filter:drop-shadow(0 2px 3px #000)}#gz52 .gz-yl{position:absolute;top:8px;right:7px;font-size:11px;color:#ffd24a;text-shadow:0 1px 2px #000}
#gz52 .gz-haz{height:100%;display:flex;flex-direction:column;justify-content:space-between;background-size:auto 62%,auto 62%;background-position:top center;background-repeat:no-repeat;background-color:#0e0804}
#gz52 .gz-haz{background-size:100% 100%,auto 62%}#gz52 .gz-haz.dk{background-size:100% 100%,cover}#gz52 .gz-haz.son{justify-content:flex-end}
#gz52 .gz-haz header{padding:calc(10px + env(safe-area-inset-top,0px)) 12px}
#gz52 .gz-al{width:100%;max-width:520px;margin:0 auto;padding:0 16px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:11px}
#gz52 .gz-al h2{font-size:30px;text-shadow:0 2px 8px #000}
#gz52 .gz-al li{display:grid;grid-template-columns:38px 1fr;align-items:center;font-size:16px;line-height:1.3;padding:3px 0}#gz52 .gz-al li span{font-size:22px}#gz52 .gz-al li b{color:#ffd987}
#gz52 .gz-et{font-size:15px;color:#e6d6b0;display:flex;justify-content:space-between}#gz52 .gz-et em{font-style:normal;font-weight:700;color:#ffd987}
#gz52 .gz-lv{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}html body #gz52 .gz-lv button{height:54px;font-size:19px;font-weight:800;padding:2px;line-height:1.1}#gz52 .gz-lv small{display:block;font-size:11px;font-weight:500}
html body #gz52 button.on{background:#87301f;border-color:#ffd66b}
#gz52 .gz-tk{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}html body #gz52 .gz-tk button{padding:7px 3px;line-height:1.15}#gz52 .gz-tk span{font-size:22px;display:block}#gz52 .gz-tk b{font-size:12px;display:block}#gz52 .gz-tk small{font-size:11px;opacity:.8}
html body #gz52 .gz-bas{height:56px;font-size:20px;font-weight:800;background:linear-gradient(#a83a22,#74210f);border:2px solid #ffd66b;color:#fff5da}
#gz52 .gz-iki{display:grid;grid-template-columns:1fr 1fr;gap:9px}html body #gz52 .gz-iki button{height:48px;font-size:16px;font-weight:700}
#gz52 .gz-m{font-size:16px;line-height:1.4;color:#f1e2bd}#gz52 .gz-3y{font-size:44px;line-height:1;letter-spacing:4px;color:#4a3a22}#gz52 .gz-3y .on{color:#ffcf40;text-shadow:0 0 16px #ffae0088}
#gz52 .gz-c{display:flex;gap:8px}#gz52 .gz-c div{flex:1;background:#0007;border-radius:12px;padding:9px 6px;text-align:center}#gz52 .gz-c b{display:block;font-size:20px}#gz52 .gz-c small{font-size:12px;opacity:.85}#gz52 .gz-c .iyi b{color:#9be08a}#gz52 .gz-c .kotu b{color:#ff9d84}
#gz52 .gz-oy{height:100%;display:flex;flex-direction:column}#gz52 .gz-oy header{flex:none;display:flex;align-items:center;gap:10px;padding:calc(6px + env(safe-area-inset-top,0px)) 10px 6px 14px;background:#1a0f07;border-bottom:1.5px solid #8a6424}
#gz52 .gz-ad{font-size:17px;color:#ffd987;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gz52 .gz-pr{letter-spacing:0;word-spacing:0;font-size:16px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
#gz52 .gz-sh{flex:1;min-height:0;position:relative;overflow:hidden}#gz52 canvas{position:absolute;inset:0;touch-action:none;display:block}
#gz52 .gz-ft{flex:none;background:#1a0f07}#gz52 .gz-ft:empty{display:none}
#gz52 .gz-ft .r{display:flex;gap:8px;padding:9px 10px calc(10px + env(safe-area-inset-bottom,0px));max-width:560px;margin:auto}
html body #gz52 .gz-ft button{flex:1;min-height:58px;padding:5px 4px;font-size:14px;font-weight:700;line-height:1.2}#gz52 .gz-ft button span{display:block;font-size:21px;line-height:1.15}#gz52 .gz-ft button small{display:block;font-size:12px;font-weight:500;opacity:.9}
#gz52 .gz-kr i{display:block;height:50px;margin:-1px 0 3px;border-radius:8px;background:url(kart/cep/gd_kart.jpg) 0 0/400% auto;border:1px solid #0008}#gz52 .gz-kr i.f{background-position:100% 60%;position:relative;overflow:hidden}#gz52 .gz-kr i.f::after{content:'';position:absolute;inset:0 0 var(--d) 0;background:#0a040299}html body #gz52 .gz-kr button:disabled{opacity:.85}#gz52 .gz-kr .r,#gz52 .gz-kr button{padding:4px}#gz52 .gz-ft p{align-self:center;flex:2;font-size:15px;line-height:1.3}
@media(max-height:700px){#gz52 .gz-al{gap:7px}#gz52 .gz-al h2{font-size:25px}#gz52 .gz-al li{font-size:15px;padding:0}#gz52 h3 small{display:none}}`;document.head.appendChild(st);

window.__gz52={C:{ENRJ,BEK},dur,OY,IS,hub,kapat,hazirlik,basla,kazandi,kaybetti,ses,titre,o:()=>O,ekran:()=>ekran,
 Y:{cl,R,ar,sec,TAU,fmt2,bec,kul,DOGU,I,hz,SP,N,kapla,golge,asker,kisi,simge,yaz,yuv,cubuk,patla,ucan,sars,ses,titre,kazandi,kaybetti,carp}};
})();
