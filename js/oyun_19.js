/* ================= ADIM 186: EV SOYMA + KAÇAKÇILIK =================
   Arka sokağın iki gece işi, yankesicilik gibi okuma üstüne:
   · Ev soyma: evi seç, kilidi aç (pimleri sesinden oku), odaları gez (uyuyanı dinle), şafaktan önce çık.
   · Kaçakçılık: bir yatakçının yükünü şehre sok. Yolu seç, her noktada muhafızın hâlini oku, doğru hamleyi yap. */
(function(){
if(typeof window==='undefined'||window.__sz186)return;window.__sz186=1;
let _x=0x3c9d21;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const gun=()=>S.gun||0;
const SR=()=>window.__sr187&&window.__sr187.rutbe?window.__sr187:null;
const SRP=n=>{try{SR()&&SR().puan(n);}catch(e){}};
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const bOf=()=>{try{return CITY_EK[S.sehir].b||1;}catch(e){return 1;}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
const bec=k=>(S.beceri&&S.beceri[k])||0;
const kz=(k,n)=>{try{kazan(k,n);}catch(e){}};
function enerjiAl(n){let e=100;try{e=enerji();}catch(x){}if(e<n)return false;try{S.enerji=Math.max(0,e-n);}catch(x){}return true;}

/* ================= EV SOYMA ================= */
(function(){if(typeof document==='undefined'||!document.head||!document.createElement)return;const st=document.createElement('style');st.textContent=`.lk-bar{position:relative;height:46px;margin:10px 4px 6px;border-radius:10px;background:linear-gradient(180deg,#1a140e,#2c2218);border:2px solid #6a4a22;box-shadow:inset 0 0 14px rgba(0,0,0,.8)}.lk-zon{position:absolute;top:6px;bottom:6px;border-radius:6px;background:rgba(111,209,138,.45);box-shadow:0 0 12px rgba(111,209,138,.6)}.lk-bar.dinle .lk-zon{background:rgba(111,209,138,.65)}.lk-im{position:absolute;top:-4px;bottom:-4px;width:6px;margin-left:-3px;border-radius:3px;background:linear-gradient(180deg,#fff2c4,#c9a227);box-shadow:0 0 8px #ffd98a}.lk-e{position:absolute;bottom:-17px;font-size:11px;opacity:.7}.lk-e.l{left:2px}.lk-e.r{right:2px}.lk-bas{font-size:17px!important;font-weight:800}`;document.head.appendChild(st);})();
const EVLER=[
 {k:'dul',img:'kart/cep/ev_dul.jpg',ad:'Dul hanımın evi',ik:'🏠',pim:2,oda:['mutfak','yatak'],kat:0.6,uyku:1,kopek:0,not:'Kilidi eski, ev sessiz.'},
 {k:'esnaf',img:'kart/cep/ev_bakirci.jpg',ad:'Bakırcının evi',ik:'🏘',pim:3,oda:['mutfak','dukkan','yatak'],kat:1,uyku:1,kopek:0,not:'Arka avluda dükkânı var.'},
 {k:'tuccar',img:'kart/cep/ev_tuccar.jpg',ad:'Tüccar konağı',ik:'🏛',pim:3,oda:['kiler','calisma','yatak','hazine'],kat:1.8,uyku:2,kopek:1,not:'Bahçede köpek, içeride hizmetkâr.'},
 {k:'kuyumcu',img:'kart/cep/ev_kuyumcu.jpg',ad:'Kuyumcu dükkânı',ik:'💍',pim:4,oda:['tezgah','kasa'],kat:2.2,uyku:0,kopek:0,not:'Kimse yatmaz ama kilit çetin.'},
 {k:'kadi',img:'kart/cep/ev_kadi.jpg',ad:'Kadının konağı',ik:'⚖',pim:4,oda:['calisma','yatak','hazine'],kat:2.6,uyku:2,kopek:1,not:'Yakalanırsan ceza ağır olur.'}];
const ODA={mutfak:{ad:'Mutfak',ik:'🍲',p:[8,25],r:0},kiler:{ad:'Kiler',ik:'🛢',p:[15,40],r:0},dukkan:{ad:'Dükkân tezgâhı',ik:'🪙',p:[30,70],r:1},
 calisma:{ad:'Çalışma odası',ik:'📜',p:[40,110],r:1},yatak:{ad:'Yatak odası',ik:'🛏',p:[50,140],r:2},hazine:{ad:'Sandık odası',ik:'🧰',p:[120,260],r:2},
 tezgah:{ad:'Tezgâh',ik:'💍',p:[60,150],r:0},kasa:{ad:'Demir kasa',ik:'🔐',p:[180,380],r:1}};
const DERIN=['sığ','orta','derin'];
function evYeni(){const r=SR()?SR().rutbe():4;const hs=EVLER.filter(e=>!SR()||r>=SR().EV_R[e.k]).slice().sort(()=>R()-0.5).slice(0,3);return {is:'ev',faz:'sec',hs};}
function evSec(E,i){const h=E.hs[i];E.h=h;E.faz='kilit';E.pimler=Array.from({length:h.pim},()=>Math.floor(R()*3));E.pi=0;E.elenen=[];E.maymun=3;E.gece=0;E.gurultu=Math.max(0,Math.round(((window.__sh192?window.__sh192.guv(S.sehir):55)-60)/2));E.not='Kapının önündesin. Maymuncuğu kilide soktun. İğne yeşil yerden geçerken bastır.';E.kaz=0;E.gez=[];E.kt0=performance.now()-R()*900;E.dinle=0;lkBasla();}
/* kilit oyunu: iğne gidip gelir; pimin derinliğindeki yeşil yerden geçerken bastır. Zanaat becerisi yeşil yeri genişletir. */
function lkHiz(E){return (0.5+E.h.pim*0.12)*(E.dinle?0.6:1);}
function lkZon(E){const d=E.pimler[E.pi];const hw=Math.min(.16,.06+bec('zanaat')/5000)+(E.dinle?.03:0);return {c:[.2,.5,.8][d],hw};}
function lkPoz(E,now){const t=(now-E.kt0)/1000*lkHiz(E);return Math.abs((t%2)-1);}
let lkTim=0;function lkBasla(){if(lkTim)return;lkTim=setInterval(()=>{const E=UI.sz186;if(!E||E.is!=='ev'||E.faz!=='kilit'){clearInterval(lkTim);lkTim=0;return;}const m=document.querySelector('#sz186 .lk-im');if(m)m.style.left=(lkPoz(E,performance.now())*100).toFixed(1)+'%';},30);}
function evKilit(E,k){const d=E.pimler[E.pi];
 if(k==='dinle'){if(E.dinle){E.not='Zaten kulağın kilitte; iğne yavaş, yeşil yer geniş.';return;}E.gece+=10;E.dinle=1;E.not=R()<0.55+bec('zanaat')/1500?`Kulağını kilide dayadın: bu pim ${DERIN[d]}. İğneyi yavaşlattın.`:'Kulağını kilide dayadın; iğne yavaşladı ama içeriden bir horultu geliyor.';evKontrol(E);return;}
 let x;if(k==='bas'){const p=lkPoz(E,performance.now()),Z=lkZon(E);x=p<Z.c-Z.hw?-1:p>Z.c+Z.hw?3:d;E.kt0=performance.now()-R()*900;}else x=+k;E.gece+=6;
 if(x===d){E.pi++;E.elenen=[];E.dinle=0;E.not=`Tık! ${E.pi}. pim yerine oturdu.`;kz('zanaat',3);if(E.pi>=E.pimler.length){E.faz='ic';E.not='Kilit döndü. Kapıyı yavaşça araladın, içerisi karanlık.';E.oda=E.h.oda.slice();evOdaIpucu(E);}evKontrol(E);return;}
 E.gurultu+=x>d?22:12;E.not=x>d?'Çok sert! Maymuncuk gıcırdadı.':'Boşta döndü; erken bastın.';
 if(x>d&&R()<0.3+E.h.pim*0.05-bec('zanaat')/3000){E.maymun--;E.not+=' Maymuncuğun kırıldı!';if(E.maymun<=0){E.faz='son';E.zafer=0;E.not='Son maymuncuğun da kırıldı. Elin boş, karanlıkta sıvıştın.';return;}}
 evKontrol(E);}
function evOdaIpucu(E){E.ip=E.oda.map(o=>{const O=ODA[o];const risk=0.04+O.r*0.13*E.h.uyku+E.gurultu/250;const uyan=R()<risk,yan=R()<Math.max(0.06,0.22-bec('izsurme')/2500),g=yan?!uyan:uyan;return {o,uyan,ip:g?sec(['Yatak gıcırdıyor, biri dönüyor.','Horultu kesildi.','Bir öksürük sesi.']):sec(['Düzenli horultu.','Derin bir sessizlik.','Sadece saatin tıkırtısı.'])};});}
function evKontrol(E){if(E.h.kopek&&E.gurultu>=40&&!E.kopekUyandi){E.kopekUyandi=1;E.not+=' Bahçede köpek havlamaya başladı!';E.gurultu+=15;}
 if(E.gurultu>=100){E.faz='kac';E.not='Ev halkı uyandı! Bir fener yandı, ayak sesleri geliyor.';E.kac={tur:0};evKacIpucu(E);}
 if(E.gece>=100&&E.faz!=='kac'&&E.faz!=='son'){E.faz='son';E.zafer=E.kaz>0?1:0;E.not=`Şafak sökmek üzere; işi bırakıp çıktın.${E.kaz?' Torbada: '+torbaUzun(E)+'.':''}`;evBitir(E);}}
const MAL={mutfak:[['gumus',.3,1]],kiler:[['sarap',.8,2]],dukkan:[['gumus',.6,1]],calisma:[['kitap',.4,1],['sahte',.3,1]],yatak:[['mucevher',.6,1],['kumas',.5,1]],hazine:[['gumus',.9,2],['kumas',.6,1],['mucevher',.4,1]],tezgah:[['mucevher',1,1]],kasa:[['mucevher',.3,1]]};
const AKCE={mutfak:[5,20],kiler:[0,10],dukkan:[15,40],calisma:[20,60],yatak:[10,40],hazine:[30,80],tezgah:[10,30],kasa:[150,350]};
const K85=()=>(window.__y85&&window.__y85.KACAK)||{};
function torba(E){const K=K85();const m=Object.keys(E.mal||{}).filter(g=>E.mal[g]>0).map(g=>(K[g]?K[g].ik:'📦')+'×'+E.mal[g]);return m.join(' ')+(E.akce?(m.length?' · ':'')+E.akce+' akçe':'');}
function torbaUzun(E){const K=K85();const m=Object.keys(E.mal||{}).filter(g=>E.mal[g]>0).map(g=>(K[g]?K[g].ik+' '+K[g].ad:g)+' ×'+E.mal[g]);return (m.length?m.join(', '):'')+(E.akce?(m.length?' ve ':'')+E.akce+' akçe':'');}
function evOda(E,i){const I=E.ip[i];if(!I)return;const O=ODA[I.o];E.gece+=14;
 if(I.uyan){E.gurultu+=60;E.not=`${O.ad}'na girdin ama biri uyandı!`;evKontrol(E);if(E.faz!=='kac'){E.faz='kac';E.not=`${O.ad}'nda biri doğruldu: "Kim var orada?"`;E.kac={tur:0};evKacIpucu(E);}return;}
 const A=AKCE[I.o]||[5,20],ak=Math.round((A[0]+R()*(A[1]-A[0]))*(I.o==='kasa'?E.h.kat:1)*(0.7+bOf()*0.3));E.akce=(E.akce||0)+ak;E.mal=E.mal||{};const al=[];
 (MAL[I.o]||[]).forEach(([g,sh,n])=>{if(R()<sh){const nn=n+(E.h.kat>1.5&&R()<0.5?1:0);E.mal[g]=(E.mal[g]||0)+nn;al.push(((K85()[g]||{}).ik||'📦')+' '+((K85()[g]||{}).ad||g)+' ×'+nn);}});
 const p=ak+al.length*60;E.kaz+=p;E.gurultu+=6;kz('izsurme',4);
 E.oda.splice(i,1);E.ip.splice(i,1);E.gez.push(O.ik);E.not=`${O.ik} ${O.ad}: ${al.length?al.join(', ')+(ak?', '+ak+' akçe':''):(ak?ak+' akçe':'boş çıktı')}.`;
 if(!E.oda.length){E.faz='son';E.zafer=1;E.not+=' Evde alınacak bir şey kalmadı; geldiğin gibi çıktın.';evBitir(E);return;}
 evOdaIpucu(E);evKontrol(E);}
function evCik(E){E.faz='son';E.zafer=E.kaz>0?1:0;E.not=E.kaz?`Sessizce çıktın. Torbada: ${torbaUzun(E)}.`:'Eli boş çıktın.';evBitir(E);}
function evBitir(E){if(E.bitti)return;E.bitti=1;if(E.zafer&&E.kaz){E.akce=Math.round((E.akce||0)*(window.__bcM?window.__bcM('ev'):1));S.para+=E.akce;try{const y=S.yeralti=S.yeralti||{};y.kacak=y.kacak||{};Object.keys(E.mal||{}).forEach(g=>{y.kacak[g]=(y.kacak[g]||0)+E.mal[g];});if(Object.keys(E.mal||{}).some(g=>E.mal[g]>0))E.not+=' Mallar deponda: 🧪 Atölyede işle, 🕶 Kara borsada sat.';}catch(e){}YR().saygi+=2;heat(4+Math.round(E.h.kat*2));kz('izsurme',6);}}
function evKacIpucu(E){/* saklan mı, pencere mi: ayak sesi yaklaşıyor mu uzaklaşıyor mu */E.kac.yak=R()<0.5;E.kac.ip=E.kac.yak?sec(['Ayak sesleri sana doğru geliyor.','Fener ışığı kapının altından büyüyor.']):sec(['Ayak sesleri öbür odaya gidiyor.','Biri "kedidir" diye söylendi, uzaklaşıyor.']);}
function evKac(E,k){const yak=E.kac.yak;
 if(k==='saklan'){if(!yak){E.kac.tur++;if(E.kac.tur>=2){E.faz='son';E.zafer=E.kaz>0?1:0;E.not=`Perdenin arkasında nefesini tuttun; ev yeniden uyudu. Usulca çıktın.${E.kaz?' Torbada: '+torbaUzun(E)+'.':''}`;evBitir(E);return;}E.not='Sesler uzaklaştı... ama biri hâlâ uyanık.';evKacIpucu(E);return;}
  return evYakala(E,'Saklandığın perdeyi açtılar!');}
 if(k==='pencere'){const ok=45+bec('izsurme')/20+(yak?15:-5);if(R()*100<ok){E.faz='son';E.zafer=E.kaz>0?1:0;S.can=Math.max(5,(S.can??100)-6);E.not=`Pencereden avluya atladın, dizini sıyırdın (can −6) ama kurtuldun.${E.kaz?' Torba sende: '+torbaUzun(E)+'.':''}`;evBitir(E);return;}
  return evYakala(E,'Pencereden atlarken kiremit kaydı, düştün.');}
 if(k==='dovus'){E.faz='dovus';return;}}
function evYakala(E,m){const c=Math.round(80*E.h.kat);E.kaz=0;E.mal={};E.akce=0;S.para=Math.max(0,S.para-c);S.can=Math.max(5,(S.can??100)-15);heat(14+Math.round(E.h.kat*4));E.faz='son';E.zafer=0;E.bitti=1;E.not=`${m} Subaşıya teslim edildin: ${c} akçe ceza, dayak (can −15), aranma arttı.`;}

/* ================= KAÇAKÇILIK ================= */
const YUK=[{k:'sarap',ad:'Yasak şarap fıçıları',ik:'🍷',u:1},{k:'tutun',ad:'Tütün denkleri',ik:'🍂',u:1.2},{k:'barut',ad:'Kaçak barut',ik:'💣',u:1.8},{k:'ipek',ad:'Gümrüksüz ipek',ik:'🧵',u:1.5},{k:'kitap',ad:'Yasak kitaplar',ik:'📕',u:1.3}];
const YOL=[{k:'ana',ad:'Ana kapı',ik:'🏰',n:3,not:'Kalabalık; çok muhafız ama kervanlar arasında kaybolursun.'},
 {k:'su',ad:'Su yolu',ik:'⛵',n:2,not:'Sandalla gece; az kontrol ama yakalanırsan kaçış yok.'},
 {k:'delik',ad:'Sur gediği',ik:'🧱',n:2,not:'Kimse bilmez; ama devriye denk gelirse kötü.'}];
const MUH={yorgun:{ad:'Yorgun nöbetçi',ip:['Esniyor, mızrağına dayanmış.','Gözleri kapanıyor.','Ateşin başında uyukluyor.'],dogru:'gizle'},
 rusvetci:{ad:'Rüşvetçi gümrükçü',ip:['Parmaklarını ovuşturup kesene bakıyor.','"Yük ağır görünüyor" diye sırıtıyor.','Yüzüğü parlıyor, cebi şişkin.'],dogru:'rusvet'},
 keskin:{ad:'Gözü keskin subaşı',ip:['Her sandığı tek tek açtırıyor.','Elinde liste, adları tek tek soruyor.','Kaşları çatık, kimseyi geçirmiyor.'],dogru:'bekle'},
 meraklı:{ad:'Geveze muhafız',ip:['Herkesle laflıyor, memleketini soruyor.','Önceki kervancıyla şakalaşıyor.','Bir türkü mırıldanıyor.'],dogru:'laf'}};
const MK=Object.keys(MUH);
function kacYeni(){const r=SR()?SR().rutbe():4;const y=sec(YUK.filter(x=>!SR()||r>=SR().YUK_R[x.k]));const ucret=Math.round((90+R()*80)*y.u*(0.7+bOf()*0.3));return {is:'kacak',faz:'sec',yuk:y,ucret};}
function kacYolSec(K,i){const Y=YOL[i];K.yol=Y;K.faz='nokta';K.ni=0;K.supe=Math.max(0,(Y.k==='ana'?0:10)+Math.round(((window.__sh192?window.__sh192.guv(S.sehir):55)-50)/4));K.noktalar=Array.from({length:Y.n},(_,j)=>({m:sec(MK)}));K.not=`${Y.ik} ${Y.ad}. Yük arabada, üstü saman.`;kacIpucuYap(K);}
function kacIpucuYap(K){const N=K.noktalar[K.ni];const m=MUH[N.m];const az=bec('izsurme')+bec('hitabet')<220;
 /* az tecrübede ipucu bazen yanıltır */
 const yan=az&&R()<0.25?sec(MK.filter(x=>x!==N.m)):N.m;N.ip=sec(MUH[yan].ip);N.gor=yan;N.poz=0;N.adGor=R()<0.5?MUH[N.m].ad:'Bir muhafız';}
function kacHamle(K,k){const N=K.noktalar[K.ni],m=MUH[N.m];
 if(k==='bekle'&&!N.bekledi){N.bekledi=1;K.supe+=8;const eski=N.m;N.m=sec(MK);kacIpucuYap(K);K.not=eski==='keskin'?'Sıranı savdın; nöbet değişti, yeni biri geldi.':'Bekledin; nöbet değişti. Kervancılar söylenmeye başladı.';return;}
 let ok;
 if(k==='rusvet'){const b=Math.round(K.ucret*0.25);if(S.para<b){K.not='Rüşvete yetecek akçen yok.';return;}S.para-=b;K.rusvet=(K.rusvet||0)+b;ok=N.m==='rusvetci'?92:N.m==='yorgun'?55:N.m==='meraklı'?45:12;if(N.m==='keskin'&&R()<0.6){K.supe+=40;}}
 else if(k==='gizle')ok=N.m==='yorgun'?90:N.m==='meraklı'?50:N.m==='rusvetci'?40:22;
 else if(k==='laf')ok=(N.m==='meraklı'?88:N.m==='yorgun'?60:N.m==='rusvetci'?38:18)+bec('hitabet')/40;
 else if(k==='bekle')ok=N.m==='keskin'?40:50;
 if(K.yol.k==='su')ok+=6;if(K.yol.k==='delik')ok+=4;
 ok-=K.supe/5;
 if(R()*100<ok){N.poz=2;K.gecen=N;K.ni++;K.supe=Math.max(0,K.supe-5);K.not={rusvet:'Kese el değiştirdi, muhafız başını çevirdi.',gizle:'Yükü samanın altına gömdün; şöyle bir bakıp geçirdi.',laf:'Laf lafı açtı; gülüşerek el salladı, geçtin.',bekle:'Sabrın işe yaradı, geçtin.'}[k];kz(k==='laf'?'hitabet':'izsurme',4);
  if(K.ni>=K.noktalar.length){K.faz='son';K.zafer=1;S.para+=K.ucret;try{const g={sarap:'sarap',barut:'barut',ipek:'kumas',kitap:'kitap'}[K.yuk.k];if(g){const y=S.yeralti;y.kacak=y.kacak||{};const n=1+(R()<0.5?1:0);y.kacak[g]=(y.kacak[g]||0)+n;K.pay=`${(K85()[g]||{}).ik||''} ${(K85()[g]||{}).ad||g} ×${n}`;}}catch(e){}YR().saygi+=2;heat(3);kz('ticaret',6);K.not=`${K.yuk.ik} Yük yatakçının mahzenine indi. Ücretin: +${K.ucret} akçe${K.rusvet?' (rüşvete '+K.rusvet+' gitti)':''}.${K.pay?' Yatakçı yükten pay ayırdı: '+K.pay+' (🧪 atölyede işlenir).':''}`;return;}
  kacIpucuYap(K);return;}
 N.poz=1;K.supe+=35;K.not=`${m.ad} şüphelendi: "Şu samanı bir kaldırın bakalım!"`;
 if(K.supe>=60){K.faz='yakalandi';K.not+=' Yük ortaya çıktı!';}}
function kacSon(K,k){if(k==='kac'){const ok=K.yol.k==='su'?15:40+bec('izsurme')/20;if(R()*100<ok){K.faz='son';K.zafer=0;heat(10);K.not='Arabayı bırakıp kalabalığa daldın. Yük gitti ama sen kurtuldun. Yatakçı bu işi unutmayacak.';return;}}
 const c=Math.round(K.ucret*0.8);S.para=Math.max(0,S.para-c);heat(18);S.can=Math.max(5,(S.can??100)-10);K.faz='son';K.zafer=0;K.not=`Yük el konuldu, sen zindana atıldın. Bir gece sonra ${c} akçe ceza ile salındın (can −10, aranma +18).`;}

/* ================= EKRANLAR ================= */
const bar=(ad,v,cls)=>`<div class="sy-supe ${cls||''}"><span>${ad}</span><i><b style="width:${Math.min(100,v||0)}%"></b></i></div>`;
function ekranEv(){const E=UI.sz186;const h=E.h;
 if(E.faz==='sec')return `<div class="sy-ust"><b>🔓 Ev soyma · ${esc2(shAd(S.sehir))}</b><button class="sy-x" data-sz="kapat">✕</button></div>
  <p class="sy-not2">Gece yarısı. Yatakçının verdiği üç adres:</p>
  <div class="sz-liste">${E.hs.map((x,i)=>`<button class="sz-ev${x.img?' resim':''}" data-sz="evsec" data-i="${i}" ${x.img?`style="background-image:linear-gradient(90deg,rgba(0,0,0,.85) 35%,rgba(0,0,0,.2)),url(${x.img})"`:''}><span class="sz-ik">${x.ik}</span><span><b>${x.ad}</b><small>Kilit ${'🔒'.repeat(x.pim-1)} · Ganimet ${'💰'.repeat(Math.min(3,Math.ceil(x.kat)))}${x.kopek?' · 🐕':''}${x.uyku?' · 😴'.repeat(x.uyku):''}</small><small class="y">${x.not}</small></span></button>`).join('')}</div>
  <p class="sy-not2 k">Kilitte iğne gidip gelir: yeşil yerden geçerken bastır. Erken ya da geç basmak ses yapar, maymuncuk kırılabilir. Odalara girmeden önce içeriyi dinle.</p>`;
 const ust=`<div class="sy-ust"><b>${h.ik} ${esc2(h.ad)}</b>${E.faz==='son'?'<span></span>':'<button class="sy-x" data-sz="evcik">🚪</button>'}</div>${bar('🌙 Gece',E.gece,'gece')}${bar('🔊 Ses',E.gurultu)}`;
 if(E.faz==='kilit')return `${ust}<div class="sz-kilit"><div class="sz-pimler">${E.pimler.map((_,i)=>`<i class="${i<E.pi?'on':i===E.pi?'su':''}"></i>`).join('')}</div><div class="sz-may">🗝 Maymuncuk ×${E.maymun}</div></div>
  ${(()=>{lkBasla();const Z=lkZon(E);return `<div class="lk-bar${E.dinle?' dinle':''}"><i class="lk-zon" style="left:${((Z.c-Z.hw)*100).toFixed(1)}%;width:${(Z.hw*200).toFixed(1)}%"></i><b class="lk-im" style="left:${(lkPoz(E,performance.now())*100).toFixed(1)}%"></b><span class="lk-e l">hafif</span><span class="lk-e r">derin</span></div>`;})()}
  <div class="sy-olay">${esc2(E.not)}</div>
  <div class="sy-btn2"><button class="lk-bas" data-sz="kilit" data-k="bas">🗝 Bastır</button><button data-sz="kilit" data-k="dinle" ${E.dinle?'disabled':''}>👂 Dinle<small>yavaşlat · gece +</small></button></div>
  <div class="sy-btn2"><button data-sz="evcik">↩ Vazgeç</button><span></span></div>`;
 if(E.faz==='ic')return `${ust}<div class="sz-oda">${E.gez.length?'Torbada: <b>'+torba(E)+'</b>':'Karanlık bir hol. Hangi odaya?'}</div>
  <div class="sy-olay">${esc2(E.not)}</div>
  <div class="sz-liste">${E.ip.map((I,i)=>{const O=ODA[I.o];return `<button class="sz-ev resim" data-sz="oda" data-i="${i}" style="background-image:linear-gradient(90deg,rgba(0,0,0,.88) 40%,rgba(0,0,0,.25)),url(kart/cep/oda_${{hazine:'sandik'}[I.o]||I.o}.jpg)"><span class="sz-ik">${O.ik}</span><span><b>${O.ad}</b><small>👂 ${esc2(I.ip)}</small></span></button>`;}).join('')}</div>
  <div class="sy-btn2"><button data-sz="evcik">🚪 Çık, yeter</button><span></span></div>`;
 if(E.faz==='kac')return `<div class="sy-ust kirmizi"><b>🚨 Ev uyandı!</b><span></span></div><div class="sy-olay k">${esc2(E.not)}</div>
  <div class="sy-ipucu">👂 ${esc2(E.kac.ip)}</div>
  <div class="sy-btn3"><button data-sz="evkac" data-k="saklan">🫥<b>Saklan</b><small>Sesler uzaklaşırsa</small></button><button data-sz="evkac" data-k="pencere">🪟<b>Pencere</b><small>Atla, kaç</small></button><button data-sz="evkac" data-k="dovus">🥊<b>Dövüş</b><small>Ev sahibine</small></button></div>`;
 return sonHTML(E,'ev');}
function ekranKacak(){const K=UI.sz186;
 if(K.faz==='sec')return `<div class="sy-ust"><b>📦 Kaçakçılık · ${esc2(shAd(S.sehir))}</b><button class="sy-x" data-sz="kapat">✕</button></div>
  <div class="sz-yuk"><span class="sz-ik">${K.yuk.ik}</span><span><b>${K.yuk.ad}</b><small>Yatakçı şehre sokmanı istiyor. Ücret: <b>${K.ucret} akçe</b></small></span></div>
  <p class="sy-not2">Hangi yoldan?</p><div class="sz-liste">${YOL.map((y,i)=>`<button class="sz-ev" data-sz="yol" data-i="${i}"><span class="sz-ik">${y.ik}</span><span><b>${y.ad}</b><small>${y.n} kontrol noktası</small><small class="y">${y.not}</small></span></button>`).join('')}</div>
  <p class="sy-not2 k">Her noktada muhafızı oku: yorgun olanın gözünden kaçır, rüşvetçiye kese uzat, gevezeyi laf ile oyala, keskin olanı sıra savarak atlat.</p>`;
 if(K.faz==='nokta'){const N=K.noktalar[K.ni];return `<div class="sy-ust"><b>${K.yol.ik} ${K.yol.ad}</b><span>${K.yuk.ik}</span></div>
  <div class="sz-yol">${K.noktalar.map((_,i)=>`<i class="${i<K.ni?'on':i===K.ni?'su':''}">${i<K.ni?'✓':i===K.ni?'🛡':'·'}</i>`).join('<b></b>')}<i class="hedef">🏚</i></div>
  ${bar('Şüphe',K.supe)}
  <div class="sz-muh"><div class="sz-muhik" style="background-image:url(kart/cep/${{yorgun:'muhafiz_yorgun',rusvetci:'muhafiz_rusvet',keskin:'muhafiz_keskin','meraklı':'muhafiz_geveze'}[N.gor||N.m]}.webp);background-position:${(N.poz||0)*50}% 100%"></div><div><b>${esc2(N.adGor)}</b><p>💭 ${esc2(N.ip)}</p></div></div>
  <div class="sy-olay">${esc2(K.not||'')}</div>
  <div class="sz-4"><button data-sz="kh" data-k="gizle">🙈<b>Gözden kaçır</b></button><button data-sz="kh" data-k="rusvet">🪙<b>Rüşvet</b><small>${Math.round(K.ucret*0.25)} akçe</small></button><button data-sz="kh" data-k="laf">💬<b>Laf at</b></button><button data-sz="kh" data-k="bekle" ${N.bekledi?'disabled':''}>⏳<b>Sıra sav</b><small>nöbet değişsin</small></button></div>`;}
 if(K.faz==='yakalandi')return `<div class="sy-ust kirmizi"><b>🚨 Yük ortaya çıktı!</b><span></span></div><div class="sy-olay k">${esc2(K.not)}</div>
  <div class="sy-btn2"><button data-sz="ks" data-k="kac">🏃 Arabayı bırak, kaç</button><button data-sz="ks" data-k="teslim">🙇 Teslim ol</button></div>`;
 return sonHTML(K,'kacak');}
function sonHTML(X,is){return `<div class="sy-ust"><b>${X.zafer?'✅ İş tamam':'⛓ Kötü bitti'}</b><span></span></div>
 <div class="sy-sonuc ${X.zafer?'iyi':'kotu'}"><div class="sy-buyukik">${X.zafer?(is==='ev'?'🧰':'📦'):'⛓'}</div><p>${esc2(X.not)}</p><small>Aranma ${Math.round(YR().heat)}/100 · Akçe ${fmt(S.para)}</small></div>
 <div class="sy-btn2"><button data-sz="${is}">${is==='ev'?'🔓 Başka ev':'📦 Başka yük'}</button><button data-sz="kapat">🚪 Arka sokağa dön</button></div>`;}
function ac(){let o=document.getElementById('sz186');if(!o){o=document.createElement('div');o.id='sz186';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sz186');if(!o)return;const X=UI.sz186;if(!X)return;if(X.faz==='son'&&X.zafer&&!X.pv){X.pv=1;SRP(X.is==='ev'?Math.round(8+X.h.kat*5):10);}let bg='';if(X.is==='ev'){if(X.faz==='kilit')bg='kart/cep/kilit.jpg';else if(X.faz==='kac')bg='kart/cep/ev_uyandi.jpg';else if(X.faz==='son'&&!X.zafer)bg='kart/mekan/yakala.jpg';}
 else{if(X.faz==='nokta')bg='kart/cep/yol_'+({ana:'ana',su:'su',delik:'gedik'}[X.yol.k])+'.jpg';else if(X.faz==='son'&&X.zafer)bg='kart/cep/yuk_teslim.jpg';else if(X.faz==='son'||X.faz==='yakalandi')bg='kart/mekan/yakala.jpg';}
 o.style.backgroundImage=bg?`url(${bg})`:'';o.className='szm-'+X.is+' f-'+X.faz+(X.yol&&X.yol.k==='su'?' su':'')+(X.faz==='yakalandi'?' zindan':'');o.innerHTML=`<div class="sy-ic">${X.is==='ev'?ekranEv():ekranKacak()}</div>`;}
function kapat(){UI.sz186=null;const o=document.getElementById('sz186');if(o)o.remove();try{render();}catch(e){}}
function dovusAc(ad,hasar,set){UI.sz186=null;const o=document.getElementById('sz186');if(o)o.remove();duelloBaslat({tip:'sokak',ad,hasar,sure:3,ek:0,odul:0,sg:1});const d=S.duello;if(d){d.ad=ad;d.cep185=1;d.set179=set;}heat(6);try{render();}catch(e){}}
window.__sz186={evYeni,evSec,evKilit,evOda,evCik,evKac,kacYeni,kacYolSec,kacHamle,kacSon,kapat};
function tikla(b){const a=b.dataset.sz,X=UI.sz186;
 if(a==='kapat')return kapat();
 if(a==='ev'||a==='kacak'){if(SR()&&!SR().izin(a))return;const en=a==='ev'?15:12;if(!enerjiAl(en)){toast('Çok yorgunsun; önce dinlen.');return;}UI.sz186=a==='ev'?evYeni():kacYeni();return ac();}
 if(!X)return;
 if(a==='evsec')evSec(X,+b.dataset.i);
 else if(a==='kilit')evKilit(X,b.dataset.k);
 else if(a==='oda')evOda(X,+b.dataset.i);
 else if(a==='evcik'){if(X.faz==='kilit'||X.faz==='sec'){X.faz='son';X.zafer=0;X.bitti=1;X.not='Vazgeçip karanlığa karıştın.';}else evCik(X);}
 else if(a==='evkac'){evKac(X,b.dataset.k);if(X.faz==='dovus')return dovusAc(X.h.k==='kuyumcu'?'Kuyumcunun bekçisi':'Ev sahibi',X.h.k==='kadi'?18:12,X.h.k==='tuccar'||X.h.k==='kadi'?'yumruk2':'yumruk');}
 else if(a==='yol')kacYolSec(X,+b.dataset.i);
 else if(a==='kh')kacHamle(X,b.dataset.k);
 else if(a==='ks')kacSon(X,b.dataset.k);
 ciz();}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sz]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sz186',e);}},true);

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sz186css';st.textContent=`
#sz186{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#0c0806 url(kart/mekan/gece.jpg) center/cover;color:#f3e6c6}#sz186.szm-ev.f-kilit{background-image:url(kart/mekan/casus.jpg)}
#sz186.szm-ev.f-ic,#sz186.szm-ev.f-kac{background-image:url(kart/sahne_oda.jpg)}#sz186.szm-kacak{background-image:url(kart/mekan/sehir_kapisi.jpg)}#sz186.szm-kacak.f-son{background-image:url(kart/mekan/han.jpg)}
#sz186.szm-kacak.su{background-image:url(kart/mekan/liman.jpg)}#sz186.zindan{background-image:url(kart/mekan/yakala.jpg)}#sz186::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,6,12,.6),rgba(8,6,12,.88) 45%,rgba(8,6,12,.96))}
#sz186.szm-ev::before{background:linear-gradient(180deg,rgba(6,8,20,.7),rgba(6,8,20,.9) 45%,rgba(6,6,12,.97))}
.sz-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.sz-ev{flex:1;max-height:120px;min-height:0;display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:12px;border:1.5px solid #c99a3c;background:rgba(0,0,0,.5);color:#f3e6c6;text-align:left}
.sz-ev span:last-child{display:flex;flex-direction:column;gap:2px}.sz-ev b{font-size:17px;color:#ffd98a}.sz-ev small{font-size:13px;opacity:.9}.sz-ev small.y{font-size:13px;opacity:.7;font-style:italic}
.sz-ev.resim{background-size:cover;background-position:center}.sz-ik{font-size:36px;flex:none;width:46px;text-align:center}
.sy-supe.gece b{background:linear-gradient(90deg,#3a4a8a,#e8c070)}
.sz-kilit{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.sz-pimler{display:flex;gap:14px}.sz-pimler i{width:22px;height:70px;border-radius:6px;border:2px solid #8a7a5a;background:rgba(0,0,0,.5);position:relative}
.sz-pimler i.on{background:#c99a3c;border-color:#ffd98a}.sz-pimler i.su{border-color:#ffd98a;animation:szTit .9s ease-in-out infinite}
@keyframes szTit{50%{transform:translateY(-4px)}}
.sz-may{font-size:15px;opacity:.85}
.sz-oda{font-size:15px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.45)}
.sz-yuk{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0b354;background:rgba(60,30,10,.7)}.sz-yuk span:last-child{display:flex;flex-direction:column}.sz-yuk b{font-size:17px}.sz-yuk small{font-size:13px}
.sz-yol{display:flex;align-items:center;justify-content:center;gap:4px;padding:8px 0}.sz-yol i{width:34px;height:34px;border-radius:50%;border:2px solid #8a7a5a;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;background:rgba(0,0,0,.5)}
.sz-yol i.on{background:#2f6b33;border-color:#6fbf73}.sz-yol i.su{border-color:#ffd98a;box-shadow:0 0 10px #ffd98a}.sz-yol b{width:22px;height:2px;background:#8a7a5a}
.sz-muh{flex:1;min-height:0;display:flex;align-items:center;gap:14px;padding:12px;border-radius:14px;background:rgba(0,0,0,.5);border:1.5px solid #c99a3c}
.sz-muhik{width:38%;max-width:170px;aspect-ratio:360/470;flex:none;background-size:300% 100%;background-repeat:no-repeat;filter:drop-shadow(0 4px 8px rgba(0,0,0,.7))}.sz-muh b{font-size:17px;color:#ffd98a}.sz-muh p{font-size:15px;font-style:italic;margin:6px 0 0;color:#ffe9b8}
.sz-4{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sz-4 button{min-height:62px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4;font-size:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.sz-4 b{font-size:15px}.sz-4 small{font-size:11px;opacity:.75}.sz-4 button:disabled,.sy-btn3 button:disabled{opacity:.35}
@media (max-height:700px){.sz-4 button{min-height:52px}.sz-pimler i{height:54px}}`;document.head.appendChild(st);}
})();
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sz186b';st.textContent='#sz186.szm-ev.f-kilit::before,#sz186.szm-kacak.f-nokta::before{background:linear-gradient(180deg,rgba(8,6,12,.35),rgba(8,6,12,.55) 50%,rgba(8,6,12,.92))}';document.head.appendChild(st);}

/* ================= ADIM 187: SOKAK RÜTBESİ + TAYFA =================
   Arka sokakta yaptığın her iş sokak puanı getirir; puan rütbeyi yükseltir, rütbe yeni işleri açar:
   Serseri → Yankesici → Kabadayı → Sokak Ağası → Sokakların Sultanı.
   Kabadayı olunca kendi tayfanı kurarsın: adam tutar, onları yankesiciliğe, ev soymaya, kaçakçılığa gönderirsin.
   Adamın becerisi, sadakati ve şehrin aranma durumu sonucu belirler; sadakatsiz adam ganimetle kaçabilir. */
(function(){
if(typeof window==='undefined'||window.__sr187)return;
let _x=0x71b3e9;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const kulOf=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const bOf=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__srTmp=fab(f);try{(0,eval)(ad+'=window.__srTmp');}catch(e){}}

const RT=[
 {ad:'Serseri',ik:'🧢',p:0,acar:'Yankesicilik, mahalle şampiyonu'},
 {ad:'Yankesici',ik:'👛',p:18,acar:'Ev soyma (küçük evler), kaçakçılık (şarap, tütün, kitap)'},
 {ad:'Kabadayı',ik:'🗡',p:130,acar:'Kendi tayfan (3 adam), tüccar konağı, kuyumcu, barut ve ipek'},
 {ad:'Sokak Ağası',ik:'🎩',p:320,acar:'Tayfa 6 adam, kadının konağı, haftalık haraç'},
 {ad:'Sokakların Sultanı',ik:'👑',p:650,acar:'Tayfa 10 adam; her şehirde adın korkuyla anılır'}];
const ST=()=>{const s=S.sr187=S.sr187||{};s.sp=s.sp||0;s.adam=s.adam||[];s.aday=s.aday||[];s.r=s.r||0;s.hafta=s.hafta||gun();return s;};
function rutbe(){const s=ST();let r=0;RT.forEach((t,i)=>{if(s.sp>=t.p)r=i;});
 const n=Object.keys(YR().lider).filter(c=>YR().lider[c]).length;if(n>=1)r=Math.max(r,2);if(n>=3)r=Math.max(r,3);
 if(r===4){try{const nl=S.nl185;const birinci=nl&&nl.L&&nl.L[0]==='BEN';if(!birinci&&n<4)r=3;}catch(e){r=3;}}
 return r;}
const kapasite=()=>[0,0,3,6,10][rutbe()];
function puan(n){const s=ST();const once=rutbe();s.sp+=Math.max(0,Math.round(n));const yeni=rutbe();
 if(yeni>once&&yeni>s.r){s.r=yeni;const T=RT[yeni];
  try{S.hikayeKart={baslik:T.ik+' '+T.ad,satir:[['','Sokak seni tanımaya başladı. Kapı aralarında adın fısıldanıyor.','Bıçak çekenler artık önce sana bakıyor.','Esnaf haraç kesesini kendi eliyle uzatıyor.','Yedi düvelin arka sokakları tek bir adı anıyor.'][yeni],'Açılanlar: '+T.acar+'.'],odul:'Yeni sokak rütben: '+T.ad,dugme:'Devam et'};}catch(e){}
  try{gunlukYaz('🎖 Sokak rütben yükseldi: '+T.ad);}catch(e){}}}
/* hangi iş hangi rütbede */
const EV_R={dul:1,esnaf:1,tuccar:2,kuyumcu:2,kadi:3};const YUK_R={sarap:1,tutun:1,kitap:1,barut:2,ipek:2};
function izin(a){const r=rutbe();if((a==='ev'||a==='kacak')&&r<1){try{toast('🔒 Önce Yankesici ol: pazarda birkaç kese kes, mahalle şampiyonunu yen.');}catch(e){}return false;}return true;}

/* ---------------- TAYFA ---------------- */
const AD={osm:['Hüsnü','Cafer','Veli','Rıza','Kâzım','Tahir','Recep','Nuri'],saf:['Bahram','Kâmran','Ferhad','Rüstem'],kir:['Kurtka','Aydar','Bulat','Temir'],mos:['Grişka','Stepan','Yegor','Fedka'],ven:['Nino','Bepi','Toni','Zuan'],ita:['Paolo','Rocco','Enzo','Gigi'],alm:['Klaus','Jörg','Hänsel','Utz'],fra:['Pierrot','Gilles','Rémy','Jacquot'],leh:['Janek','Bolek','Stach','Wojtek']};
const LAK=['Çolak','Sinsi','Kara','Tilki','Bıçkın','Kedi','Sessiz','Topal','Kırpık','Çakal','Gölge','Sırık'];
const ONEK={kir:'kir_',mos:'mos_',saf:'saf_',osm:''};
const POOL={el:{'':['yankesici','sarhos','koylu'],x:['yankesici','sarhos','koylu']},kilit:{'':['sahte_kuyumcu','liman_iscisi','gece_bekcisi'],x:['kuyumcu','ulak','kervan']},kol:{'':['kabadayi','pehlivan','yarali_asker'],x:['kabadayi','pehlivan','asker']}};
function porAdam(m){const on=ONEK[m.kul]===undefined?'bati_':ONEK[m.kul];const en=m.el>=m.kilit&&m.el>=m.kol?'el':m.kol>=m.kilit?'kol':'kilit';
 const L=POOL[en][on?'x':''];let h=0;for(const ch of String(m.id))h=(h*31+ch.charCodeAt(0))>>>0;return `por/rol_${on}${L[h%L.length]}.jpg`;}
function adayUret(c){const k=kulOf(c);const top=5+Math.floor(R()*3);const a=[1,1,1];for(let i=3;i<top;i++)a[Math.floor(R()*3)]++;const sk=a.map(x=>Math.min(5,x));
 return {id:'a'+Math.floor(R()*1e9),ad:sec(LAK)+' '+sec(AD[k]||AD.osm),kul:k,el:sk[0],kilit:sk[1],kol:sk[2],sad:50+Math.floor(R()*30),ucret:60+(sk[0]+sk[1]+sk[2])*22+Math.floor(R()*30),durum:'bos',g:0};}
function adaylar(){const s=ST();if(!s.aday.length||s.adayGun!==Math.floor(gun()/7)||s.adaySh!==S.sehir){s.aday=[adayUret(S.sehir),adayUret(S.sehir)];s.adayGun=Math.floor(gun()/7);s.adaySh=S.sehir;}return s.aday;}
const ISLER={cep:{ad:'Yankesicilik',ik:'👛',gun:1,sk:'el',p:[25,80],r:0},ev:{ad:'Ev soyma',ik:'🔓',gun:2,sk:'kilit',p:[70,220],r:1},kacak:{ad:'Kaçakçılık',ik:'📦',gun:3,sk:'kol',p:[110,280],r:1}};
function gonder(id,is){const s=ST(),m=s.adam.find(x=>x.id===id),I=ISLER[is];if(!m||m.durum!=='bos'||rutbe()<I.r)return;
 m.durum='is';m.is={t:is,bit:gun()+I.gun,sh:S.sehir};try{toast(`${I.ik} ${m.ad} ${ekTR(shAd(S.sehir),'de')} işe çıktı (${I.gun} gün).`);}catch(e){}}
function isSonuc(m){const s=ST(),I=ISLER[m.is.t],sh=m.is.sh,sk=m[I.sk];const y=YR();
 const p=Math.max(8,Math.min(92,30+sk*12+m.g*1.5-y.heat/3-(m.is.t==='ev'?5:0)));const r=R()*100;let msg;
 if(r<p){const brut=Math.round((I.p[0]+R()*(I.p[1]-I.p[0]))*(0.7+bOf(sh)*0.3)*(1+sk*0.08));
  if(m.sad<30&&R()<0.35){s.adam=s.adam.filter(x=>x!==m);msg=`🐍 ${m.ad} ${shAd(sh)}'daki ${I.ad.toLowerCase()} işinden ${brut} akçeyle döndü... sana değil. Ganimetle sırra kadem bastı.`;}
  else if(m.is.t==='ev'){const pay=Math.round(brut*0.3),net=Math.round((brut-pay)*0.35);S.para+=net;const g=sec(['gumus','gumus','mucevher','kumas']),n=1+(sk>=3?1:0);try{const y=YR();y.kacak=y.kacak||{};y.kacak[g]=(y.kacak[g]||0)+n;}catch(e){}const K=(window.__y85&&window.__y85.KACAK[g])||{ik:'📦',ad:g};m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;heat(2);puan(1);
   msg=`🔓 ${m.ad} ${ekTR(shAd(sh),'de')} bir ev soydu: ${K.ik} ${K.ad} ×${n} ve ${net} akçe getirdi (atölyede işle).`;m.durum='bos';m.is=null;}
  else{const pay=Math.round(brut*0.3),net=brut-pay;S.para+=net;m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;heat(2);puan(1);
   msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'den')} döndü: ${brut} akçe, payı ${pay}, sana ${net}.`;m.durum='bos';m.is=null;}}
 else if(r<p+(100-p)*0.55){m.durum='bos';m.is=null;m.sad=Math.max(0,m.sad-3);msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'de')} eli boş döndü; iş kokmuş, vazgeçmiş.`;}
 else{m.durum='zindan';m.zb=gun()+10;m.is=null;m.sad=Math.max(0,m.sad-8);heat(4);msg=`⛓ ${m.ad} ${ekTR(shAd(sh),'de')} yakalandı, zindanda. Kefaletini ödemezsen 10 gün yatacak.`;}
 try{S.raporlar.unshift({gun:gun(),m:msg});}catch(e){}try{gunlukYaz(msg);}catch(e){}try{toast(msg);}catch(e){}}
function gunSR(){const s=ST();
 s.adam.slice().forEach(m=>{if(m.durum==='is'&&m.is&&gun()>=m.is.bit)isSonuc(m);else if(m.durum==='zindan'&&gun()>=m.zb){m.durum='bos';m.sad=Math.max(0,m.sad-10);try{toast(`🔓 ${m.ad} zindandan çıktı; sana biraz küs.`);}catch(e){}}});
 if(gun()-s.hafta>=7){s.hafta=gun();const ucret=s.adam.length*15;if(ucret){if(S.para>=ucret){S.para-=ucret;}else s.adam.forEach(m=>m.sad=Math.max(0,m.sad-20));}
  s.adam.forEach(m=>{if(m.sad<10&&m.durum==='bos'){s.adam=s.adam.filter(x=>x!==m);try{toast(`🚶 ${m.ad} tayfadan ayrıldı.`);}catch(e){}}});
  if(rutbe()>=3){const h=Math.round(40+bOf(S.sehir)*30+s.adam.length*10);S.para+=h;try{toast(`🎩 Mahalle esnafından haftalık haraç: +${h} akçe.`);}catch(e){}heat(1);}}}

/* ---------------- EKRAN ---------------- */
const nokta=n=>'●'.repeat(n)+'<span class="sr-bos">'+'●'.repeat(5-n)+'</span>';
function ekran(){const s=ST(),r=rutbe(),T=RT[r],N=RT[r+1];const kap=kapasite();
 const pr=N?Math.round((s.sp-T.p)/(N.p-T.p)*100):100;
 let h=`<div class="sy-ust"><b>👥 Sokak yolun</b><button class="sy-x" data-sr="kapat">✕</button></div>
 <div class="sr-rutbe"><div class="sr-ik">${T.ik}</div><div class="sr-rb"><small>Sokak rütben</small><b>${T.ad}</b><span class="sy-nam"><i style="width:${Math.min(100,pr)}%"></i></span><small>${N?`${s.sp}/${N.p} puan · sıradaki: <b>${N.ad}</b>`:'En tepedesin.'}</small></div></div>
 <div class="sr-merdiven">${RT.map((t,i)=>`<i class="${i<=r?'on':''}${i===r?' su':''}" title="${t.ad}">${t.ik}</i>`).join('<b></b>')}</div>`;
 if(UI.sr187=='bul'){const A=adaylar();
  h+=`<p class="sy-not2">${esc2(shAd(S.sehir))} meyhanesinde iş arayan iki adam. Haftada 15 akçe pay alırlar, ganimetin %30'u onların.</p><div class="sr-liste">${A.map(a=>`<div class="sr-adam aday"><img src="${porAdam(a)}" alt=""><span><b>${esc2(a.ad)}</b><small>👛 ${nokta(a.el)}</small><small>🔓 ${nokta(a.kilit)}</small><small>💪 ${nokta(a.kol)}</small></span><button class="sr-al" data-sr="al" data-id="${a.id}" ${S.para>=a.ucret&&s.adam.length<kap?'':'disabled'}>Tut<small>${a.ucret} akçe</small></button></div>`).join('')}</div>
  <div class="sy-btn2"><button data-sr="geri">↩ Tayfaya dön</button><span></span></div>`;return h;}
 if(r<2){h+=`<div class="sr-kilitli"><p>🔒 Tayfa kurmak için <b>Kabadayı</b> olmalısın.</p><p class="k">Puan getirenler: kese kesmek (+5), ev soymak (+8 ile +20), yük geçirmek (+10), mahalle şampiyonu (+10), namlıları devirmek (+15 ve fazlası).</p>
  ${RT.map((t,i)=>`<div class="sr-sat${i<=r?' on':''}"><b>${t.ik} ${t.ad}</b><small>${t.p} puan · ${t.acar}</small></div>`).join('')}</div>`;return h;}
 h+=`<div class="sr-baslik"><span>Tayfan ${s.adam.length}/${kap}</span><button class="sr-bul" data-sr="bul" ${s.adam.length<kap?'':'disabled'}>➕ Adam bul</button></div><div class="sr-liste">`;
 if(!s.adam.length)h+=`<p class="sy-not2 k">Henüz adamın yok. Meyhanede iş arayanlara bak.</p>`;
 s.adam.forEach(m=>{const d=m.durum==='is'?`${ISLER[m.is.t].ik} ${ekTR(esc2(shAd(m.is.sh)),'de')} · ${Math.max(0,m.is.bit-gun())} gün`:m.durum==='zindan'?`⛓ zindanda · ${Math.max(0,m.zb-gun())} gün`:'boşta';
  const bt=m.durum==='bos'?Object.keys(ISLER).map(k=>`<button class="sr-gn" data-sr="gonder" data-id="${m.id}" data-is="${k}" ${rutbe()>=ISLER[k].r?'':'disabled'}>${ISLER[k].ik}</button>`).join(''):m.durum==='zindan'?`<button class="sr-gn k" data-sr="kefalet" data-id="${m.id}" ${S.para>=120?'':'disabled'}>💰120</button>`:'';
  h+=`<div class="sr-adam"><img src="${porAdam(m)}" alt=""><span><b>${esc2(m.ad)}</b><small>👛${m.el} 🔓${m.kilit} 💪${m.kol} · sadakat ${m.sad}${m.g?' · '+m.g+' iş':''}</small><small class="d">${d}</small></span><span class="sr-bt">${bt}</span></div>`;});
 h+=`</div><div class="sy-alt">${r>=3?'🎩 Haftalık haraç kesesi her yedinci gün gelir. ':''}Adam göndermek için 👛 🔓 📦 düğmesine bas; sonucu birkaç gün sonra haber olarak gelir.</div>`;return h;}
function ac(m){UI.sr187=m||'tayfa';let o=document.getElementById('sr187');if(!o){o=document.createElement('div');o.id='sr187';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sr187');if(o)o.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapat(){UI.sr187=null;const o=document.getElementById('sr187');if(o)o.remove();try{render();}catch(e){}}
function tikla(b){const a=b.dataset.sr,s=ST();
 if(a==='kapat')return kapat();if(a==='ac')return ac('tayfa');if(a==='bul')return ac('bul');if(a==='geri')return ac('tayfa');
 if(a==='al'){const i=s.aday.findIndex(x=>x.id===b.dataset.id),A=s.aday[i];if(!A||S.para<A.ucret||s.adam.length>=kapasite())return;S.para-=A.ucret;s.aday.splice(i,1);s.adam.push(A);try{toast(`🤝 ${A.ad} tayfana katıldı.`);}catch(e){}return ac('tayfa');}
 if(a==='gonder'){gonder(b.dataset.id,b.dataset.is);return ciz();}
 if(a==='kefalet'){const m=s.adam.find(x=>x.id===b.dataset.id);if(m&&S.para>=120){S.para-=120;m.durum='bos';m.sad=Math.min(100,m.sad+10);try{toast(`💰 ${m.ad} kefaletle çıktı; minnettar (+10 sadakat).`);}catch(e){}}return ciz();}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sr]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sr187',e);}},true);
window.__sr187={ST,rutbe,puan,izin,EV_R,YUK_R,gunSR,gonder,adaylar,RT,kapasite,ac,kapat};

bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.sr187)gunSR();}catch(e){}return r;});
/* arka sokak paneli: rütbe şeridi, kilitli kartlar, rütbe adı */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;try{const s=ST(),r=rutbe(),T=RT[r],N=RT[r+1];
 h=h.replace(/Rütben: <b>([^<]+)<\/b>/,(m,eski)=>`Rütben: <b>${T.ad}</b>${/Serseri|Sokak adamı/.test(eski)?'':' · '+eski}`);
 const ser=`<button class="sr-serit" data-sr="ac"><span class="sr-sik">${T.ik}</span><span class="sr-st"><b>${T.ad}</b><span class="sy-nam"><i style="width:${N?Math.min(100,Math.round((s.sp-T.p)/(N.p-T.p)*100)):100}%"></i></span></span><span class="sr-ty">👥 ${r>=2?'Tayfa '+s.adam.length:'Tayfa 🔒'}</span></button>`;
 h=h.replace('<div class="sy-bant">',ser+'<div class="sy-bant">');
 if(r<1){h=h.replace('<small>Gece, kilit ve sessizlik</small>','<small>🔒 Yankesici olunca</small>').replace('<small>Yükü şehre sok</small>','<small>🔒 Yankesici olunca</small>');}
 }catch(e){}return h;}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sr187css';st.textContent=`
#sr187{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 url(kart/mekan/meyhane2.jpg) center/cover;color:#f3e6c6}
#sr187::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.88) 40%,rgba(10,6,4,.96))}
.sr-serit{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0 0;padding:7px 12px;border-radius:12px;border:1.5px solid #e0b354;background:linear-gradient(90deg,rgba(90,60,14,.9),rgba(30,18,8,.95));color:#f6e7c4;text-align:left}
.sr-sik{font-size:28px}.sr-st{flex:1;display:flex;flex-direction:column;gap:3px}.sr-st b{font-size:15px}.sr-ty{font-size:13px;white-space:nowrap}
.sr-rutbe{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;border:1.5px solid #e0b354;background:radial-gradient(circle at 15% 50%,rgba(170,110,30,.4),rgba(20,10,5,.85))}
.sr-ik{font-size:50px}.sr-rb{flex:1;display:flex;flex-direction:column;gap:3px}.sr-rb b{font-size:22px;color:#ffe2a0}.sr-rb small{font-size:13px;opacity:.85}
.sr-merdiven{display:flex;align-items:center;justify-content:center;gap:3px}.sr-merdiven i{width:34px;height:34px;border-radius:50%;border:2px solid #6a5a3a;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;background:rgba(0,0,0,.5);filter:grayscale(1);opacity:.6}
.sr-merdiven i.on{filter:none;opacity:1;border-color:#c99a3c}.sr-merdiven i.su{box-shadow:0 0 12px #ffd98a;border-color:#ffd98a}.sr-merdiven b{width:18px;height:2px;background:#6a5a3a}
.sr-kilitli{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}.sr-kilitli p{margin:0;font-size:15px}.sr-kilitli p.k{font-size:13px;opacity:.85}
.sr-sat{padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.4);display:flex;flex-direction:column;opacity:.65}.sr-sat.on{opacity:1;border:1px solid #c99a3c}.sr-sat b{font-size:15px}.sr-sat small{font-size:11px;opacity:.85}
.sr-baslik{display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#ffd98a}
.sr-bul{border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:15px}.sr-bul:disabled{opacity:.4}
.sr-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
.sr-adam{display:flex;align-items:center;gap:10px;padding:5px 8px;border-radius:12px;background:rgba(0,0,0,.45);border:1px solid rgba(201,154,60,.5)}
.sr-adam img{width:46px;height:54px;object-fit:cover;border-radius:8px;flex:none}.sr-adam.aday img{width:70px;height:82px}
.sr-adam>span:nth-child(2){flex:1;display:flex;flex-direction:column;line-height:1.2;min-width:0}.sr-adam b{font-size:15px}.sr-adam small{font-size:11px;opacity:.9}.sr-adam small.d{color:#e9cf96}
.sr-adam.aday small{font-size:13px;letter-spacing:1px;color:#ffd98a}.sr-bos{opacity:.25}
.sr-bt{display:flex;gap:4px}.sr-gn{width:38px;height:38px;border-radius:9px;border:1.5px solid #c99a3c;background:#3a2214;font-size:17px;padding:0}.sr-gn:disabled{opacity:.3}.sr-gn.k{width:auto;padding:0 8px;font-size:13px;color:#fff}
.sr-al{display:flex;flex-direction:column;align-items:center;border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:15px}.sr-al small{font-size:11px;opacity:.85}.sr-al:disabled{opacity:.4}
@media (max-height:700px){.sr-ik{font-size:38px}.sr-adam img{width:38px;height:44px}}`;document.head.appendChild(st);}
window.__sr187.ok=1;window.__sr187x=1;
})();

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
 <p class="sy-not2 k">Rütben: <b>${RAD[r]}</b> · Aranma ${Math.round(YR().heat)}/100. Her iş sokak puanı getirir.${(()=>{const E=esyaG(),L=[];if(E.muhur)L.push('🔏 mühür ×'+E.muhur);if(E.mektup)L.push('✉ gizli mektup ×'+E.mektup);return L.length?' Elinde: '+L.join(', ')+'.':'';})()}</p>
 <div class="gi-izgara">${ISLER.map(I=>{const kilit=r<I.r;return `<button class="gi-kart${kilit?' kilit':''}" ${kilit?'data-gi="kilit" data-r="'+I.r+'"':I.btn} style="background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.85)),url(${I.img})"><span class="gi-ik">${kilit?'🔒':I.ik}</span><b>${I.ad}</b><small>${kilit?RAD[I.r]+' olunca':I.not}</small></button>`;}).join('')}</div>`;}

/* ================= 📜 SAHTE EVRAK ================= */
const OZ=[{k:'sekil',ad:'Mühür',v:['◯','◇','⬡']},{k:'simge',ad:'Simge',v:['☾','✦','⚜','♜']},{k:'kenar',ad:'Kenar',v:['düz','tırtıklı','çift halka']},{k:'murekkep',ad:'Mürekkep',v:['siyah','lacivert','kızıl']},{k:'imza',ad:'İmza',v:['tuğralı','kıvrık','düz']}];
const MRK={siyah:'#1a1410',lacivert:'#1d2f6b',kızıl:'#8a1f14'};
const EVRAK=[{ad:'Yol izni',p:[70,120]},{ad:'Gümrük tezkeresi',p:[110,180]},{ad:'Tapu senedi',p:[160,260]},{ad:'Kadı hücceti',p:[200,320]},{ad:'Ferman sureti',p:[300,480]}];
function esyaG(){const y=YR();y.esya=y.esya||{};return y.esya;}
function sahteYeni(){const r=rutbe();const E=sec(EVRAK.slice(0,2+r));const asil={};OZ.forEach(o=>asil[o.k]=sec(o.v));return {is:'sahte',faz:'bak',E,asil,sec:{},bakis:0,muhur:(esyaG().muhur||0)>0?1:0,ucret:Math.round((E.p[0]+R()*(E.p[1]-E.p[0]))*(0.7+bOf()*0.3))};}
function muhur(o,buyuk){const m=MRK[o.murekkep]||'#1a1410';const kn=o.kenar==='tırtıklı'?'gi-tirtik':o.kenar==='çift halka'?'gi-cift':'';
 return `<div class="gi-muhur ${kn}${buyuk?' b':''}" style="--m:${m}"><span class="gi-sek">${o.sekil||'?'}</span><span class="gi-sim">${o.simge||'?'}</span></div><div class="gi-imza" style="color:${m}">${o.imza==='tuğralı'?'﷽':o.imza==='kıvrık'?'∿ʃ∿':o.imza==='düz'?'—✍—':'…'}</div>`;}
/* süreli bakış: müşteri belgeyi kısa bir süre gösterir; bilgi becerisi süreyi uzatır */
function giSure(X,f){const T=f==='bak'?Math.min(9,4+bec('bilgi')/120):Math.min(3.5,1.6+bec('bilgi')/400);if(X.sf!==f+X.bakis){X.sf=f+X.bakis;X.tBit=performance.now()+T*1000;}
 const kalan=Math.max(0,(X.tBit-performance.now())/1000);if(!window.__giSt){window.__giSt=setInterval(()=>{const Y=UI.gi188;if(!Y||Y.is!=='sahte'||(Y.faz!=='bak'&&Y.faz!=='goz')){clearInterval(window.__giSt);window.__giSt=0;return;}if(performance.now()>=Y.tBit){Y.faz='yap';ciz();}},120);}
 return `<div class="gi-sure"><i style="animation-duration:${kalan.toFixed(2)}s"></i></div>`;}
function sahteHTML(X){
 if(X.faz==='bak')return `<div class="sy-ust"><b>📜 ${X.E.ad}</b><button class="sy-x" data-gi="kapat">✕</button></div>
  <p class="sy-not2">Müşteri asıl belgeyi yalnız birkaç saniye gösteriyor. İyi bak: mühür, simge, kenar, mürekkep, imza. Çubuk bitince belge cebine girer.</p>${X.muhur?'<p class="sy-not2 k">🔏 Çaldığın gerçek mühür elinde: bir bakış bedava, ücret +%15. İş bitince mühür gider.</p>':''}
  <div class="gi-belge">${muhur(X.asil,1)}<small>${X.E.ad} · asıl</small></div>${giSure(X,'bak')}
  <div class="sy-btn2"><button data-gi="sh" data-k="basla">✒ Kalemi al</button><span></span></div>`;
 if(X.faz==='yap'){const eksik=OZ.filter(o=>!X.sec[o.k]).length;
  return `<div class="sy-ust"><b>📜 Kopya · ${X.E.ad}</b><span class="gi-bakis">👁 ${2+(X.muhur||0)-X.bakis}</span></div>
  <div class="gi-belge kopya">${muhur(X.sec,1)}<small>senin kopyan</small></div>
  <div class="gi-secim">${OZ.map(o=>`<div class="gi-sat"><span>${o.ad}</span>${o.v.map(v=>`<button class="${X.sec[o.k]===v?'on':''}" data-gi="sh" data-k="sec" data-o="${o.k}" data-v="${v}">${o.k==='murekkep'?`<i class="gi-renk" style="background:${MRK[v]}"></i>`:''}${v}</button>`).join('')}</div>`).join('')}</div>
  <div class="sy-btn2"><button data-gi="sh" data-k="bak" ${X.bakis>=2+(X.muhur||0)?'disabled':''}>👁 Bir daha bak<small>${X.muhur&&X.bakis<1?'🔏 mühürle bedava':'ücret −10%'}</small></button><button data-gi="sh" data-k="teslim" ${eksik?'disabled':''}>🤝 Teslim et</button></div>`;}
 if(X.faz==='goz')return `<div class="sy-ust"><b>📜 Asıl belge</b><span></span></div><div class="gi-belge">${muhur(X.asil,1)}<small>bir an daha…</small></div>${giSure(X,'goz')}<div class="sy-btn2"><button data-gi="sh" data-k="geri">✒ Kopyaya dön</button><span></span></div>`;
 return sonHTML(X,'sahte');}
function sahteHamle(X,k,b){
 if(k==='basla'){X.faz='yap';return;}
 if(k==='sec'){X.sec[b.dataset.o]=b.dataset.v;return;}
 if(k==='bak'&&X.bakis<2+(X.muhur||0)){X.bakis++;X.faz='goz';return;}
 if(k==='geri'){X.faz='yap';return;}
 if(k==='teslim'){const dogru=OZ.filter(o=>X.sec[o.k]===X.asil[o.k]).length;let pay=Math.round(X.ucret*(dogru/5)*(1-Math.max(0,X.bakis-(X.muhur||0))*0.1)*(dogru===5?1.15:1));if(X.muhur){const E=esyaG();E.muhur=Math.max(0,(E.muhur||0)-1);pay=Math.round(pay*1.15);}
  X.dogru=dogru;X.faz='son';
  if(dogru>=4){S.para+=pay;X.zafer=1;heat(dogru===5?2:4);kz('bilgi',6);puan(dogru===5?10:6);X.not=`${dogru}/5 doğru. Müşteri belgeyi mumun ışığında çevirdi, memnun: +${pay} akçe.${dogru===5?' Kusursuz iş; adın kalpazanlar arasında anılacak.':''}`;}
  else if(dogru>=2){const y=Math.round(pay*0.5);S.para+=y;X.zafer=0;heat(8);X.not=`${dogru}/5 doğru. Müşteri kaşlarını çattı; yarı fiyat verdi (+${y}). Bu belge bir gün ele verebilir, aranma arttı.`;}
  else{X.zafer=0;heat(14);S.can=Math.max(5,(S.can??100)-8);X.not=`${dogru}/5 doğru. Müşteri belgeyi yüzüne fırlattı: "Bununla beni asarlar!" Para yok, bir tokat (can −8), aranma arttı.`;}}}

/* ================= 🎲 BARBUT (yeniden: canlı okuma, zarı avuçta değiştirme, hileyi yakalama) =================
   · Kumarbazın gözü canlı döner: 👁 seni izliyor → ↻ dönüyor → 🙈 dalgın. Dalgınken "Zarı değiştir"e basılı tut;
     çubuk dolana kadar bırakma. Tam o sırada gözü sana dönerse yakalanırsın. Değiştirdiğin zar sonraki atışta yüksek gelir.
   · Kumarbaz da hile yapabilir: atışından sonra ipucunu oku. "☝ Hile var!" dersen ve haklıysan bahsin iki katını alırsın;
     haksızsan masa sana döner (şüphe artar, bahsi kaybedersin).
   · El çabukluğu iz sürme becerinle büyür: basılı tutma süresi kısalır, ipuçları daha doğru okunur. */
const KUMAR=[{ad:'Tavlacı Rıza',ik:'🧔',hile:.18,hiz:1},{ad:'Kör Nuri',ik:'👴',hile:.08,hiz:.8},{ad:'Gemici Petro',ik:'🧑‍✈️',hile:.25,hiz:1.15},{ad:'Zarcı Haşmet',ik:'🎩',hile:.4,hiz:1.3}];
const BK={dikkat:['Gözünü ellerinden ayırmıyor.','"Yavaş at, göreyim" dedi.','Zarları avucunda tartıyor, seni süzüyor.'],donuyor:['Başını sana çeviriyor…','Kadehi bıraktı, masaya dönüyor…'],dalgin:['Kadehini doldurmaya döndü.','Arkadaki kızla şakalaşıyor.','Kazandığı paraları sayıyor, başı önde.','Kapıdan gelen biriyle selamlaşıyor.'],kuskulu:['"Bu gece şansın fazla yaver gidiyor" diye homurdandı.','Kaşları çatık, bir senin yüzüne bir zarlara bakıyor.']};
const HILE_IP={var:['Zarları avucunda fazla uzun tuttu.','Atmadan önce elini cebine götürdü.','Zarlar masada garip bir sesle durdu.','Aynı sayı üçüncü kez geldi.'],yok:['Zarları rahatça avucundan bıraktı.','Atarken gözü seninle buluştu.','Kolunu sıvayıp attı.','Zarlar masada uzun uzun yuvarlandı.']};
const PIP={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const zarHTML=(n,cls)=>`<i class="bz-zar ${cls||''}">${[1,2,3,4,5,6,7,8,9].map(i=>`<b class="${(PIP[n]||[]).indexOf(i)>=0?'p':''}"></b>`).join('')}</i>`;
const elHizi=()=>Math.max(260,820-bec('izsurme')*0.55);
function barbutYeni(){const K=sec(KUMAR);const X={is:'barbut',faz:'oyun',K,tur:0,kese:0,supe:0,hal:'dalgin',ip:sec(BK.dalgin),son:null,bahis:20+bOf()*10,kat:1,yuklu:0,tut:null,itiraz:0,ohile:0};X.halBit=performance.now()+1200;return X;}
function halSonraki(X,now){const K=X.K,s=X.supe/100;
 if(X.hal==='dalgin'){X.hal='donuyor';X.halBit=now+Math.max(280,520-K.hiz*120);}
 else if(X.hal==='donuyor'){X.hal=s>.45&&R()<.5?'kuskulu':'dikkat';X.halBit=now+(900+R()*900)*(1+s*.8);}
 else{X.hal='dalgin';X.halBit=now+(700+R()*1300)/K.hiz*(1-s*.4);}
 X.ip=sec(BK[X.hal]);}
function barbutCanli(){const X=UI.gi188;if(!X||X.is!=='barbut'||X.faz!=='oyun')return;const now=performance.now();if(now>=X.halBit)halSonraki(X,now);
 const o=document.getElementById('gi188');if(!o)return;const ik=o.querySelector('.bz-kik');if(ik){ik.className='bz-kik '+X.hal;}const hb=o.querySelector('.bz-hal');if(hb){hb.className='bz-hal '+X.hal;hb.textContent={dikkat:'👁 Seni izliyor',donuyor:'↻ Dönüyor…',dalgin:'🙈 Dalgın',kuskulu:'😠 Şüpheli'}[X.hal];}
 const ip=o.querySelector('.bz-ip');if(ip&&!X.itiraz)ip.textContent='💭 '+X.ip;
 if(X.tut){const p=Math.min(1,(now-X.tut.t0)/X.tut.T);const bar=o.querySelector('.bz-tut i');if(bar)bar.style.width=(p*100).toFixed(0)+'%';
  if(X.hal==='dikkat'||X.hal==='kuskulu'){if(!X.tut.gor){X.tut.gor=1;const yak=.55+X.supe/250-bec('izsurme')/4000;if(R()<yak){X.tut=null;X.faz='yakalandi';X.not=`${X.K.ad} elini yakaladı: avucunda ikinci bir zar! "Hileci!" Meyhane ayağa kalktı.`;heat(4);ciz();return;}X.supe=Math.min(100,X.supe+22);}}
  if(p>=1){X.tut=null;X.yuklu=1;X.supe=Math.min(100,X.supe+4);X.not='Zarlar avucunda yer değiştirdi. Sıradaki atış senin.';kz('izsurme',2);ciz();}}}
let bzTim=0;function bzBasla(){if(!bzTim)bzTim=setInterval(()=>{try{barbutCanli();}catch(e){}if(!UI.gi188||UI.gi188.is!=='barbut'){clearInterval(bzTim);bzTim=0;}},70);}
function barbutHamle(X,k){
 if(k==='bahis'){X.kat=X.kat===1?2:X.kat===2?4:1;X.not=`Bahsi ${Math.round(X.bahis*X.kat)} akçeye çektin.`;return;}
 if(k==='kalk'){X.faz='son';X.zafer=X.kese>0?1:0;X.not=X.kese>=0?`Masadan kalktın. Kâr: +${X.kese} akçe.`:`Masadan kalktın. Zarar: ${X.kese} akçe.`;if(X.kese>0){kz('hitabet',4);puan(4);}return;}
 const b=Math.round(X.bahis*(X.kat||1));
 if(k==='itiraz'){if(!X.itiraz)return;X.itiraz=0;
  if(X.ohile){S.para+=b*2;X.kese+=b*2;X.supe=Math.max(0,X.supe-15);X.not=`"Zarlarını göster!" Avucundan ikinci zar düştü. Masa senden yana: +${b*2} akçe.`;kz('izsurme',5);puan(3);}
  else{S.para-=b;X.kese-=b;X.supe=Math.min(100,X.supe+25);X.not=`Haksız çıktın. ${X.K.ad} küplere bindi; bahis senden gitti (−${b}).`;if(X.supe>=90){X.faz='yakalandi';X.not+=' Meyhane sana döndü!';return;}}
  X.ohile=0;return turSonu(X);}
 if(k!=='at'||X.tur>=7)return;if(S.para<b){X.not=`Bahis ${b} akçe, kesende o kadar yok.`;return;}
 if(X.itiraz){X.itiraz=0;}
 const at=()=>1+Math.floor(R()*6);const z1=[at(),at()],z2=[at(),at()];
 if(X.yuklu){z1[0]=Math.max(z1[0],4+Math.floor(R()*3));z1[1]=Math.max(z1[1],4+Math.floor(R()*3));X.yuklu=0;}
 X.ohile=R()<X.K.hile*(X.supe>40?1.4:1)?1:0;if(X.ohile){z2[0]=Math.max(z2[0],5);z2[1]=Math.max(z2[1],4);}
 const t1=z1[0]+z1[1],t2=z2[0]+z2[1];X.son={z1,z2,id:(X.son?X.son.id:0)+1};X.tur++;
 if(t1>t2){const bk=Math.round(b*(window.__bcM?window.__bcM('barbut'):1));S.para+=bk;X.kese+=bk;X.not=`${t1} – ${t2}. Kazandın: +${bk}.`;X.supe=Math.min(100,X.supe+3);}
 else if(t1<t2){S.para-=b;X.kese-=b;X.not=`${t1} – ${t2}. Kaybettin: −${b}.`;X.supe=Math.max(0,X.supe-6);}
 else X.not=`${t1} – ${t2}. Berabere, bahis yerinde.`;
 /* rakibin atışını oku: iz sürme yüksekse ipucu doğru */
 const dogru=R()<Math.min(.92,.62+bec('izsurme')/1500);const gercek=X.ohile?'var':'yok',gorunen=dogru?gercek:(gercek==='var'?'yok':'var');
 X.itiraz=1;X.hip=sec(HILE_IP[gorunen]);
 return turSonu(X,true);}
function turSonu(X,bekle){if(X.tur>=7&&!X.itiraz){X.faz='son';X.zafer=X.kese>0?1:0;X.not+=` ${X.K.ad} kalktı: "Yeter bu gecelik." Toplam: ${X.kese>=0?'+':''}${X.kese} akçe.`;if(X.kese>0){kz('hitabet',5);puan(5);}heat(1);}}
function barbutSon(X,k){if(k==='kac'){if(R()<0.45+bec('izsurme')/1500){X.faz='son';X.zafer=0;heat(5);X.not='Masayı devirip kapıdan fırladın; kazancın masada kaldı ama derin sağlam.';X.kese=Math.min(0,X.kese);return;}
  const c=Math.max(0,X.kese)+40;S.para=Math.max(0,S.para-c);S.can=Math.max(5,(S.can??100)-12);heat(6);X.faz='son';X.zafer=0;X.not=`Kapıda yakaladılar. Kazancın ve 40 akçe daha alındı, bir de dayak (can −12).`;return;}
 X.faz='dovus';}
function barbutHTML(X){
 if(X.faz==='oyun'){bzBasla();const s=X.son,yeni=s&&s.id!==X.goster;X.goster=s&&s.id;
  const zarlar=(a,kim)=>a?a.map((n,i)=>zarHTML(n,(yeni?'yuv ':'')+'d'+i)).join(''):zarHTML(6,'bos')+zarHTML(6,'bos');
  return `<div class="sy-ust"><b>🎲 Barbut · ${esc2(X.K.ad)}</b><span class="gi-bakis">${X.tur}/7</span></div>
  <div class="bz-masa"><div class="bz-kumar"><span class="bz-kik ${X.hal}">${X.K.ik}</span><span class="bz-hal ${X.hal}"></span><div class="bz-zarlar">${zarlar(s&&s.z2)}</div></div>
   <div class="bz-orta"><span class="bz-kese ${X.kese<0?'k':''}">${X.kese>=0?'+':''}${X.kese}</span><small>kese</small></div>
   <div class="bz-kumar"><span class="bz-kik ben">🫵</span><span class="bz-hal ben">${X.yuklu?'🎲 Yüklü zar avucunda':'Sen'}</span><div class="bz-zarlar">${zarlar(s&&s.z1)}</div></div></div>
  <div class="sy-supe"><span>Şüphe</span><i><b style="width:${X.supe}%"></b></i></div>
  <div class="sy-ipucu bz-ip">💭 ${esc2(X.itiraz?'Atışını oku: '+X.hip:X.ip)}</div>
  <div class="sy-olay"><button class="chip" data-gi="bb" data-k="bahis">🎯 Bahis ${Math.round(X.bahis*(X.kat||1))} ▾</button> ${esc2(X.not||'Gözü dalgınken zarı değiştir, sonra at. Onun atışını da oku.')}</div>
  <div class="bz-tut"><i></i></div>
  <div class="sy-btn3">${X.tur>=7?`<button data-gi="bb" data-k="kalk">🏁<b>Bitir</b><small>son el oynandı</small></button>`:`<button data-gi="bb" data-k="at">🎲<b>At</b><small>${X.yuklu?'yüklü zarla':'dürüst'}</small></button>`}<button class="bz-hold" data-bz="tut" ${X.yuklu?'disabled':''}>🤞<b>Zarı değiştir</b><small>basılı tut</small></button>${X.itiraz?`<button data-gi="bb" data-k="itiraz">☝<b>Hile var!</b><small>emin misin?</small></button>`:`<button data-gi="bb" data-k="kalk">🚪<b>Kalk</b><small>kârı al</small></button>`}</div>`;}
 if(X.faz==='yakalandi')return `<div class="sy-ust kirmizi"><b>🚨 Hileci!</b><span></span></div><div class="sy-olay k">${esc2(X.not)}</div>
  <div class="sy-btn2"><button data-gi="bs" data-k="kac">🏃 Kapıya koş</button><button data-gi="bs" data-k="dovus">🥊 Dövüş</button></div>`;
 return sonHTML(X,'barbut');}
/* basılı tutma */
function bzTut(ev,bas){const b=ev.target&&ev.target.closest&&ev.target.closest('[data-bz="tut"]');const X=UI.gi188;if(!X||X.is!=='barbut'||X.faz!=='oyun')return;
 if(bas){if(!b||b.disabled)return;ev.preventDefault();if(!X.tut)X.tut={t0:performance.now(),T:elHizi(),gor:0};return;}
 if(X.tut){const p=(performance.now()-X.tut.t0)/X.tut.T;X.tut=null;if(p<1){X.supe=Math.min(100,X.supe+3);X.not='Erken bıraktın; zarlar yerinde kaldı.';}const bar=document.querySelector('#gi188 .bz-tut i');if(bar)bar.style.width='0';ciz();}}
document.addEventListener('pointerdown',ev=>bzTut(ev,1),true);document.addEventListener('pointerup',ev=>bzTut(ev,0),true);document.addEventListener('pointercancel',ev=>bzTut(ev,0),true);
(function(){if(typeof document==='undefined'||!document.head||!document.createElement)return;const st=document.createElement('style');st.textContent=`
.bz-masa{flex:1;min-height:0;display:flex;align-items:center;justify-content:space-around;padding:10px;border-radius:14px;background:radial-gradient(circle,rgba(30,70,30,.85),rgba(10,25,10,.92));border:2px solid #6a4a22;box-shadow:inset 0 0 30px rgba(0,0,0,.6)}
.bz-kumar{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:38%}
.bz-kik{font-size:54px;transition:filter .2s,transform .2s;display:block}.bz-kik.dikkat{filter:drop-shadow(0 0 12px #e8b33c);transform:scale(1.06)}.bz-kik.kuskulu{filter:drop-shadow(0 0 14px #e0503c);transform:scale(1.1)}.bz-kik.donuyor{transform:rotate(-8deg)}.bz-kik.dalgin{transform:rotate(14deg) translateX(6px);filter:grayscale(.3)}
.bz-hal{font-size:12.5px;font-weight:700;padding:2px 10px;border-radius:12px;background:#2f6b33;color:#fff;min-height:18px}.bz-hal.dikkat{background:#8a6514}.bz-hal.kuskulu{background:#8a2414}.bz-hal.donuyor{background:#a8761a;animation:bzNab .3s infinite alternate}.bz-hal.ben{background:rgba(0,0,0,.45)}
@keyframes bzNab{to{opacity:.55}}
.bz-zarlar{display:flex;gap:8px;margin-top:4px}
.bz-zar{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);width:38px;height:38px;padding:4px;border-radius:8px;background:linear-gradient(145deg,#fffaf0,#d9cfb8);box-shadow:0 3px 0 #9a8f78,0 5px 8px rgba(0,0,0,.6)}
.bz-zar b{display:block;border-radius:50%;margin:1.5px}.bz-zar b.p{background:radial-gradient(circle at 35% 35%,#5a1a12,#1a0604)}.bz-zar.bos{opacity:.35}
.bz-zar.yuv{animation:bzYuv .75s cubic-bezier(.2,.8,.3,1)}.bz-zar.yuv.d1{animation-duration:.9s}
@keyframes bzYuv{0%{transform:translate(-60px,-40px) rotate(-540deg) scale(.6);opacity:.2}55%{transform:translate(6px,4px) rotate(30deg) scale(1.08);opacity:1}75%{transform:translate(-2px,0) rotate(-10deg)}100%{transform:none}}
.bz-orta{display:flex;flex-direction:column;align-items:center}.bz-kese{font-size:22px;font-weight:800;color:#ffd98a}.bz-kese.k{color:#ff8a70}.bz-orta small{font-size:11px;opacity:.75}
.bz-tut{height:6px;border-radius:4px;background:rgba(0,0,0,.45);overflow:hidden;margin:4px 0}.bz-tut i{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8b33c,#6fd18a)}
.bz-hold{touch-action:none;-webkit-user-select:none;user-select:none}
@media (max-height:700px){.bz-kik{font-size:42px}.bz-zar{width:32px;height:32px}}`;document.head.appendChild(st);})();

/* ================= 🕵 İZ SÜRME VE ŞANTAJ ================= */
const HEDEFS=[{ad:'Kadı efendi',sir:'gece yarısı rüşvet keseleri alıyor',p:[260,420]},{ad:'Zengin tüccar',sir:'kaçak mal sakladığı bir mahzeni var',p:[200,340]},{ad:'Subaşı',sir:'çetelerle ortak iş yapıyor',p:[220,380]},{ad:'Lordun kâhyası',sir:'hazineden para çalıyor',p:[300,520]}];
const DURAK=[{ad:'Çarşı',img:'kart/mekan/pazar2.jpg'},{ad:'Hamam',img:'kart/mekan/hamam.jpg'},{ad:'Meyhane',img:'kart/mekan/meyhane2.jpg'},{ad:'Cami avlusu',img:'kart/mekan/cami.jpg'},{ad:'Liman',img:'kart/mekan/liman.jpg'},{ad:'Arka sokak',img:'kart/mekan/casus.jpg'}];
const IT={rahat:['Acele ediyor, hiç arkasına bakmıyor.','Biriyle hararetle konuşuyor.','Bir dükkâna girdi, kapıyı kapattı.'],tetik:['Durdu; vitrin camından arkasını süzüyor.','Bir köşede ayakkabısını bağlar gibi yaptı.','Adımlarını yavaşlattı, kulak kabartıyor.']};
function santajYeni(){const H=sec(HEDEFS);const yol=DURAK.slice().sort(()=>R()-0.5).slice(0,6);const E=esyaG(),mk=(E.mektup||0)>0;if(mk)E.mektup--;return {is:'santaj',faz:'iz',H,yol,d:0,ipucu:mk?1:0,mektup:mk?1:0,supe:0,kilik:1,hal:'rahat',ip:sec(IT.rahat),not:mk?`✉ Çaldığın mektup ${H.ad} adına yazılmış; bir ipucu baştan elinde.`:''};}
function izHal(X){X.hal=R()<0.45+X.supe/200?'tetik':'rahat';X.ip=sec(IT[X.hal]);X.halBit=performance.now()+(X.hal==='rahat'?1300+R()*1500:900+R()*900);X.durT0=performance.now();}
/* canlı iz sürme: hedefin hâli kendi kendine değişir; dönmeden önce "duraksıyor" der. Her durakta az vaktin var. */
const IT_D=['Adımları ağırlaştı…','Bir an duraksadı…'];
function izCanli(){const X=UI.gi188;if(!X||X.is!=='santaj'||X.faz!=='iz')return;const now=performance.now();if(!X.halBit)izHal(X);
 if(now>=X.halBit){if(X.hal==='rahat'){X.hal='duraks';X.ip=sec(IT_D);X.halBit=now+420;}else if(X.hal==='duraks'){X.hal='tetik';X.ip=sec(IT.tetik);X.halBit=now+900+R()*900*(1+X.supe/120);}else{X.hal='rahat';X.ip=sec(IT.rahat);X.halBit=now+(1300+R()*1500)*(1-X.supe/250);}}
 const DT=7000;if(now-(X.durT0||now)>DT){X.d++;X.not='Oyalandın; hedef bir sonraki durağa geçti.';if(X.d>=X.yol.length){X.faz='son';X.zafer=0;X.not=`${X.H.ad} evine girdi, gün bitti. Elinde yeterli kanıt yok.`;}X.durT0=now;ciz();return;}
 const o=document.getElementById('gi188');if(!o)return;const hb=o.querySelector('.gi-hal');if(hb){hb.className='gi-hal '+(X.hal==='duraks'?'tetik dr':X.hal);hb.textContent=X.hal==='rahat'?'🚶 Rahat':X.hal==='duraks'?'⏸ Duraksıyor':'👀 Tetikte';}
 const ip=o.querySelector('.sy-ipucu');if(ip)ip.textContent='💭 '+X.ip;const db=o.querySelector('.gi-dzaman i');if(db)db.style.width=Math.max(0,100-(now-X.durT0)/DT*100).toFixed(0)+'%';}
let izTim=0;function izBasla(){if(!izTim)izTim=setInterval(()=>{try{izCanli();}catch(e){}if(!UI.gi188||UI.gi188.is!=='santaj'){clearInterval(izTim);izTim=0;}},90);}
function izHamle(X,k){
 if(k==='kilik'&&X.kilik){X.kilik=0;X.supe=Math.round(X.supe/2);X.not='Bir hamal yeleği giydin, sırtına çuval aldın. Seni tanımaz artık.';izHal(X);return;}
 if(k==='yakin'){if(X.hal==='duraks'){X.supe+=24;X.not='Tam duraksadığında yanındaydın; omzunun üstünden baktı ama seçemedi.';}else if(X.hal==='rahat'){X.ipucu++;X.supe+=6;X.not=`${X.yol[X.d].ad}: yakınından geçtin, bir şey duydun. İpucu ${X.ipucu}/3.`;kz('izsurme',3);}else{X.supe+=48;X.not='Tam döndüğü anda dibindeydin! Seni gördü, şüphelendi.';}}
 else if(k==='uzak'){X.supe=Math.max(0,X.supe-10);if(R()<0.25+bec('izsurme')/2000){X.ipucu++;X.not=`Uzaktan da olsa kiminle buluştuğunu gördün. İpucu ${X.ipucu}/3.`;}else X.not='Uzakta kaldın; bir şey göremedin ama o da seni görmedi.';}
 if(X.supe>=100){X.faz='son';X.zafer=0;heat(8);S.can=Math.max(5,(S.can??100)-6);X.not=`${X.H.ad} seni fark etti, adamlarına işaret verdi. Kalabalıkta sıyrıldın ama iş yandı (aranma arttı).`;return;}
 if(X.ipucu>=3){X.faz='sir';X.not=`Sırrı buldun: ${X.H.ad} ${X.H.sir}.`;return;}
 X.d++;if(X.d>=X.yol.length){X.faz='son';X.zafer=0;X.not=`${X.H.ad} evine girdi, gün bitti. Elinde yeterli kanıt yok.`;return;}
 izHal(X);}
function sirHamle(X,k){const P=Math.round((X.H.p[0]+R()*(X.H.p[1]-X.H.p[0]))*(0.7+bOf()*0.3));X.faz='son';X.zafer=1;
 if(k==='sat'){S.para+=Math.round(P*0.6);heat(2);puan(10);kz('izsurme',8);X.not=`Bilgiyi rakiplerine sattın: +${Math.round(P*0.6)} akçe. Temiz iş.`;}
 else{if(R()<(X.mektup?0.88:0.75)){S.para+=P;heat(6);puan(14);kz('hitabet',8);X.not=`Gece kapısına bir pusula bıraktın. Ertesi sabah kese geldi: +${P} akçe. ${X.H.ad} artık sana borçlu… ve senden nefret ediyor.`;}
  else{X.zafer=0;heat(16);S.can=Math.max(5,(S.can??100)-15);X.not=`${X.H.ad} pazarlığa gelmedi; adamlarını gönderdi. Sokakta pusuya düştün (can −15, aranma +16).`;}}}
function santajHTML(X){
 if(X.faz==='iz'){const D=X.yol[X.d];return `<div class="sy-ust"><b>🕵 ${esc2(X.H.ad)}</b><button class="sy-x" data-gi="kapat">↩</button></div>
  ${(izBasla(),'')}<div class="gi-durak" style="background-image:url(${(window.__krallik&&__krallik.yer||String)(D.img)})"><span class="gi-dad">📍 ${D.ad}</span><span class="gi-dzaman"><i></i></span><span class="gi-hal ${X.hal}">${X.hal==='rahat'?'🚶 Rahat':'👀 Tetikte'}</span>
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
 <div class="sy-sonuc ${X.zafer?'iyi':'kotu'}"><div class="sy-buyukik">${X.zafer?{sahte:'📜',barbut:'🎲',santaj:'✉'}[is]:'⛓'}</div><p>${esc2(X.not)}</p><small>Aranma ${Math.round(YR().heat)}/100 · Akçe ${fmt(S.para)}</small></div>
 <div class="sy-btn2"><button data-gi="${is}">↻ Bir daha</button><button data-gi="hub">🕶 Gizli işler</button></div>`;}
function ekran(){const X=UI.gi188;if(!X||X.is==='hub')return hubHTML();if(X.is==='sahte')return sahteHTML(X);if(X.is==='barbut')return barbutHTML(X);if(X.is==='santaj')return santajHTML(X);return hubHTML();}
function ac(X){UI.gi188=X||{is:'hub'};let o=document.getElementById('gi188');if(!o){o=document.createElement('div');o.id='gi188';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('gi188');if(!o)return;const X=UI.gi188||{is:'hub'};const bg={sahte:'kart/mekan/kutuphane.jpg',barbut:'kart/cep/barbut_masa.jpg',santaj:'kart/mekan/casus.jpg'}[X.is]||'kart/arka/sokak.jpg';
 o.style.backgroundImage=`url(${X.faz==='yakalandi'?'kart/mekan/yakala.jpg':(window.__krallik&&__krallik.dik||String)(bg)})`;o.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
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
.gi-kart b{font-size:17px;text-shadow:0 2px 4px #000}.gi-kart small{font-size:13px;opacity:.9;text-shadow:0 1px 3px #000}
.gi-ik{position:absolute;top:8px;left:10px;font-size:28px;filter:drop-shadow(0 2px 4px #000)}
.gi-kart.kilit{filter:grayscale(.85) brightness(.7)}
.gi-bakis{font-size:15px;color:#ffd98a}
.gi-belge{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px;border-radius:12px;background:linear-gradient(180deg,#efe2bf,#d9c592);color:#3a2a14;box-shadow:inset 0 0 30px rgba(120,80,30,.4),0 6px 18px rgba(0,0,0,.6)}
.gi-belge small{font-size:13px;opacity:.75}.gi-belge.kopya{padding:10px}
.gi-muhur{position:relative;width:96px;height:96px;border-radius:50%;border:3px solid var(--m);display:flex;align-items:center;justify-content:center;color:var(--m)}
.gi-muhur.b{width:110px;height:110px}.gi-muhur.gi-tirtik{border-style:dashed;border-width:4px}.gi-muhur.gi-cift{box-shadow:0 0 0 4px #e8d8ae,0 0 0 6px var(--m)}
.gi-sek{position:absolute;font-size:74px;opacity:.55;line-height:1}.gi-sim{position:relative;font-size:38px}
.gi-imza{font-size:22px;font-style:italic;letter-spacing:2px}
.gi-secim{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;justify-content:center}
.gi-sat{display:flex;align-items:center;gap:6px}.gi-sat span{width:74px;font-size:13px;color:#ffd98a}
.gi-sat button{flex:1;min-height:38px;border-radius:9px;border:1.5px solid #8a6a32;background:#2a1a0e;color:#f3e6c6;font-size:15px}.gi-sat button.on{background:#c99a3c;color:#2a1608;border-color:#ffd98a;font-weight:700}
.gi-renk{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;border:1.5px solid #f3e6c6;vertical-align:-1px}.sy-btn2 button small{display:block;font-size:11px;opacity:.75}
.gi-masa{flex:1;min-height:0;display:flex;align-items:center;justify-content:space-around;padding:14px;border-radius:14px;background:radial-gradient(circle,rgba(30,70,30,.85),rgba(10,25,10,.9));border:2px solid #6a4a22}
.gi-kumar{display:flex;flex-direction:column;align-items:center;gap:4px}.gi-kik{font-size:58px;transition:filter .3s}.gi-kik.dikkat{filter:drop-shadow(0 0 10px #e8b33c)}.gi-kik.kuskulu{filter:drop-shadow(0 0 12px #e0503c)}
.gi-kumar small{font-size:13px}.gi-zar{font-size:44px;letter-spacing:4px;color:#fff;text-shadow:0 2px 6px #000}.gi-zar.at{animation:giZar .5s ease-out}
@keyframes giZar{0%{transform:rotate(-30deg) scale(.5);opacity:0}70%{transform:rotate(10deg) scale(1.15)}100%{transform:none;opacity:1}}
.gi-vs{font-size:19px;color:#ffd98a;font-weight:700}
.gi-durak{position:relative;flex:1;min-height:180px;border-radius:14px;background-size:cover;background-position:center;border:1.5px solid #c99a3c;box-shadow:inset 0 -60px 50px rgba(0,0,0,.6)}
.gi-dad{position:absolute;left:10px;top:10px;padding:4px 12px;border-radius:16px;background:rgba(0,0,0,.65);font-size:15px}
.gi-hal{position:absolute;right:10px;top:10px;padding:4px 12px;border-radius:16px;font-weight:700;font-size:15px;background:#2f6b33}.gi-hal.tetik{background:#8a2414;animation:syBak 1s infinite}
.gi-yol{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:6px}.gi-yol i{width:14px;height:14px;border-radius:50%;border:2px solid #c99a3c;background:rgba(0,0,0,.6)}.gi-yol i.on{background:#c99a3c}.gi-yol i.su{background:#ffd98a;box-shadow:0 0 8px #ffd98a}
.gi-ipc{position:absolute;bottom:10px;right:12px;font-size:19px;letter-spacing:2px}
.gi-dzaman{position:absolute;left:8px;right:8px;top:2px;height:4px;border-radius:3px;background:rgba(0,0,0,.5);overflow:hidden}.gi-dzaman i{display:block;height:100%;width:100%;background:#e8b33c;transition:width .1s linear}.gi-hal.dr{background:#a8761a!important;animation:bzNab .25s infinite alternate}
.gi-sure{height:7px;border-radius:4px;background:rgba(0,0,0,.5);overflow:hidden;margin:6px 0}.gi-sure i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e0503c,#e8b33c);transform-origin:left;animation:giSure linear forwards}@keyframes giSure{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (max-height:700px){.gi-muhur.b{width:86px;height:86px}.gi-sek{font-size:58px}.gi-kik{font-size:46px}}`;document.head.appendChild(st);}
})();

/* ================= ADIM 190: KÜÇÜK DÜZELTMELER =================
   1) Aynı ekranda bir düğmeye basınca (pazarda ürün, miktar, kategori) kaydırma yukarı atmasın.
   2) Düello bitince tek sonuç: sonuç kartında "Tamam" düello ekranını da kapatır, aynı yazı bir de üstte bildirim olarak çıkmaz. */
(function(){
if(typeof window==='undefined'||window.__dz190)return;window.__dz190=1;
const anahtar=()=>{try{return [S.ekran,S.mod,S.panel,UI.sekme,!!S.duello,!!S.savas,!!S.sohbet,!!S.tanis,!!S.huzur,UI.sy185||'',UI.sz186||''].join('|');}catch(e){return '';}};
let sonAnahtar=null;const KAY=new Set();try{document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.nodeType===1)KAY.add(t);},true);}catch(e){}
try{const _r=render;render=function(){let kayit=null;const app=document.getElementById&&document.getElementById('app');
 try{if(app&&sonAnahtar===anahtar()){kayit=[];let el=null;KAY.forEach(e0=>{if(!e0.isConnected){KAY.delete(e0);return;}if(e0===app){kayit.push([-1,app.scrollTop,'#app']);return;}if(!app.contains(e0)||e0 instanceof SVGElement||e0.classList.contains('harkap')||!(e0.scrollTop>0))return;el=el||app.getElementsByTagName('*');kayit.push([Array.prototype.indexOf.call(el,e0),e0.scrollTop,e0.className]);});}}catch(e){kayit=null;}
 const r=_r.apply(this,arguments);
 try{const k=anahtar();if(kayit&&kayit.length&&k===sonAnahtar){const el=app.getElementsByTagName('*');kayit.forEach(([i,t,c])=>{if(i===-1){if(t>0)app.scrollTop=t;return;}let e=el[i];if(!e||e.className!==c){/* yapı biraz değiştiyse aynı sınıflı ilk kaydırılabilir öğe */e=Array.prototype.find.call(el,x=>!(x instanceof SVGElement)&&x.className===c&&x.scrollHeight>x.clientHeight+4);}if(e){e.scrollTop=t;KAY.add(e);}});}sonAnahtar=k;}catch(e){}
 return r;};}catch(e){}

/* 2) düello sonucu: tek ekran */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target;if(!b||b.id!=='s134b')return;
 setTimeout(()=>{try{const d=S.duello;if(d&&d.bitti&&typeof duelloKapat==='function'){const m=d.sonMetin;window.__sonSus=m;/* pencerede okundu: sonuç kartı ve bildirim yinelemesin */try{duelloKapat();}finally{window.__sonSus=null;}if(S.son&&S.son.metin===m)S.son=null;render();}}catch(e){}},30);},true);
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='dz190css';st.textContent=`.duelfs:not(.svfs) .dsonuc .as9s{display:none}body:has(#s134) #app .duelfs{visibility:hidden}`;document.head.appendChild(st);}
})();
/* 3) "Devam et" asla takılmasın: yükleme sırasında bir ekran hata verirse yarım kalan durumlar temizlenip tekrar denenir.
   Hiçbir durumda sessizce durmaz; açamazsa sebebini sayfanın içinde gösterir (alert iframe içinde çalışmaz). */
(function(){if(typeof document==='undefined'||!document.body||window.__dv190)return;window.__dv190=1;
 const kac=t=>String(t==null?'':t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const uyar=(bas,metin)=>{try{const e0=document.getElementById('uy190');if(e0)e0.remove();
  const d=document.createElement('div');d.id='uy190';
  d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:18px';
  d.innerHTML='<div style="max-width:330px;background:#141210;border:1px solid #5c4a22;border-radius:12px;padding:14px 16px;color:#ece6da;font:500 15px/1.5 Georgia,serif"><b style="color:#d4a84b;display:block;margin-bottom:6px">'+kac(bas)+'</b><div style="font-size:13px;word-break:break-word">'+kac(metin)+'</div><button id="uy190k" style="margin-top:12px;width:100%;background:transparent;border:1px solid #5c4a22;color:#d4a84b;border-radius:10px;padding:9px;font:inherit">Tamam</button></div>';
  document.body.appendChild(d);const kb=d.querySelector('#uy190k');if(kb)kb.onclick=()=>{try{d.remove();}catch(e){}};}catch(e){}};
 const SAHNE=['duello','savas','sohbet','tanis','huzur','hikayeKart','son','aktif','panel','kusatma','dal','konusma','olay161','enc','aw','sofra'];
 const temizle=o=>{SAHNE.forEach(x=>{try{delete o[x];}catch(e){}});
  try{Object.keys(o).forEach(x=>{const v=o[x];if(v&&typeof v==='object'&&!Array.isArray(v)&&(v.soz||v.anlat))delete o[x];});}catch(e){}return o;};
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="devam"]');if(!b)return;
  ev.preventDefault();ev.stopPropagation();
  let k=null,yh=null;try{k=yukle();}catch(e){yh=(e&&e.message)||String(e);}
  if(!k){
   /* kayıt duruyor ama yükleyici reddetti: yarım kalan sahneleri atıp bir daha dene */
   let ham=null,nd='';try{ham=localStorage.getItem(KAYIT);}catch(e){}if(!ham){try{ham=localStorage.getItem(YEDEK);if(ham)nd=' (yedekten)';}catch(e){}}
   let o=null,bz='';try{o=ham?JSON.parse(ham):null;}catch(e){bz=': '+((e&&e.message)||'');}
   if(o&&o.ad){const yedekHam=ham;try{o.ekran='oyun';temizle(o);localStorage.setItem(KAYIT,JSON.stringify(o));k=yukle();}catch(e){}
    if(!k){try{localStorage.setItem(KAYIT,yedekHam);}catch(e){}}}
   if(!k){let n='kayıt bulunamadı';
    if(ham&&!o)n='kayıt okunamadı'+bz;
    else if(o&&o.v!==SURUM)n='kayıt sürümü '+o.v+', oyun sürümü '+SURUM;
    else if(o&&!o.ad)n='kayıtta karakter yok (ekran: '+o.ekran+')';
    else if(o)n='kayıt açılmıyor (ekran: '+o.ekran+', '+o.gun+'. gün)';
    if(yh)n+=' · hata: '+yh;
    try{if(window.console)console.error('devam-tani',n,yh);}catch(e){}
    uyar('Devam edilemedi',n+nd+'. Kayıtlar ekranından eski bir kaydı açmayı deneyebilirsin.');return;}}
  const kur=()=>{S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();};
  try{try{SFX.can();}catch(e){}kur();}
  catch(e1){if(window.console)console.error('devam',e1);
   /* 1. kurtarma: yarım kalan sahneleri at */
   try{k=temizle(yukle()||{});k.ekran='oyun';kur();}
   catch(e2){if(window.console)console.error('devam2',e2);
    /* 2. kurtarma: sahneleri at, haritaya dön, paneli kapat */
    try{k=temizle(yukle()||{});k.ekran='oyun';k.mod='sehir';k.panel=null;k.yolcu=null;k.yol=null;UI.sekme='karakter';kur();}
    catch(e3){if(window.console)console.error('devam3',e3);
     uyar('Kayıt açılırken hata',((e3&&e3.message)||String(e3))+' · ilk hata: '+((e1&&e1.message)||String(e1)));return;}}}
  try{zamanla();}catch(e){}},true);})();
/* kullanıcı isteği: üstte çıkan kırmızı bildirim (toast) her yerden kaldırıldı; sonuçlar kartlarda */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='#toast{display:none!important}';document.head.appendChild(st);})();

/* ================= ADIM 191: ARKA SOKAK EĞİTİM KARTLARI =================
   Her yeni işin ekranı ilk açıldığında resimli, kısa bir "nasıl oynanır" kartı çıkar.
   Sonradan sağ alttaki ❔ ile yeniden açılır. */
(function(){
if(typeof window==='undefined'||window.__tk191)return;window.__tk191=1;
const K={
 /* ---- şehir yapıları ---- */
 pazar:{ad:'Pazar',ik:'⚖',img:'kart/mekan/pazar.jpg',m:[['🟢','<b>Ucuz</b> olanı al'],['🔴','<b>Pahalı</b> şehirde sat'],['🗡','Silah tezgâhı da burada']]},
 arena:{ad:'Arena',ik:'🏟',img:'kart/arka/arena.jpg',m:[['⚔','<b>Dövüş:</b> akçe ve nam'],['🪖','<b>Asker al:</b> ordun büyür'],['🏆','<b>Turnuva:</b> üç tur, büyük ödül']]},
 han:{ad:'Han',ik:'🏚',img:'kart/mekan/han.jpg',m:[['🛏','<b>Kal:</b> can ve enerji dolar'],['🗣','<b>Hancı:</b> haber ve iş'],['🧑‍🤝‍🧑','<b>Yoldaş</b> burada bulunur']]},
 tuccar:{ad:'Tüccar',ik:'🧳',img:'kart/mekan/pazar2.jpg',m:[['👘','<b>Terzi:</b> iyi giyin, saygı gör'],['🐪','<b>Kervan:</b> senin yerine ticaret'],['📚','<b>Sahaf:</b> kitap, kalıcı beceri']]},
 demirci:{ad:'Demirci',ik:'⚒',img:'kart/mekan/demirhane.jpg',m:[['🗡','<b>Silah</b> dövdür'],['🛡','<b>Zırh</b> al'],['🔨','Zanaatin artınca kalite artar']]},
 lord:{ad:'Lordun salonu',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🙇','<b>Huzur:</b> konuş, gönlünü kazan'],['🎁','<b>Hediye:</b> ilişki artar'],['📜','<b>Hizmet:</b> maaş, tımar, ordu']]},
 banka:{ad:'Sarraf',ik:'🏦',img:'kart/mekan/sarraf.jpg',m:[['💰','<b>Yatır:</b> faiz kazan'],['📝','<b>Borç al:</b> zamanında öde'],['⚠','Ödemeyene sarraf peşine düşer']]},
 mulk:{ad:'Mülk',ik:'🏡',img:'kart/mekan/hazine.jpg',m:[['🌾','<b>Çiftlik, maden, han</b> al'],['📈','Her hafta gelir'],['⏳','Kendini ~10 haftada öder']]},
 atolye0:{ad:'Atölye',ik:'🏗',img:'kart/mekan/atolye.jpg',m:[['🏗','<b>Kur</b>, kendi üretsin'],['💵','Her hafta satar'],['🌾','Hammadde yakınsa kâr artar']]},
 kervan:{ad:'Kervan',ik:'🐪',img:'kart/mekan/pazar2.jpg',m:[['🧑‍💼','<b>Kervanbaşı</b> tut'],['🛡','<b>Muhafız</b> koy, yağma azalır'],['💵','Kâr kendiliğinden gelir']]},
 sahaf:{ad:'Sahaf',ik:'📚',img:'kart/mekan/kutuphane.jpg',m:[['📖','<b>Kitap al</b>, oku'],['⭐','Beceri kalıcı artar'],['🔎','Kitap nadir; görünce al']]},
 mekan:{ad:'Mekân',ik:'🕌',img:'kart/mekan/hamam.jpg',m:[['♨','<b>Hamam:</b> can dolar'],['🙏','<b>İbadet:</b> ordu morali'],['🧑‍🤝‍🧑','Kişilerle tanış']]},
 harita:{ad:'Dünya haritası',ik:'🗺',img:'kart/mekan/ordugah.jpg',m:[['👆','<b>Şehre dokun</b>, yola çık'],['🍞','<b>Erzak</b> al, yolda tükenmesin'],['🏴','Haydutları kovala, yağmala']]},
 arka:{ad:'Arka sokaklar',ik:'🕶',img:'kart/arka/sokak.jpg',m:[['🥊','<b>Yasak dövüş:</b> saygı kazan'],['🕶','<b>Gizli işler:</b> kese, soygun, kaçak'],['🔥','Dikkat: <b>aranma</b> artar']]},
 /* ---- arka sokak işleri ---- */
 namli:{ad:'Sokağın Namlıları',ik:'🏆',img:'kart/cep/cukur.jpg',m:[['🥊','Önce <b>mahalle şampiyonunu</b> yen'],['📍','Aynı şehirde, <b>3 sıra üstüne</b> meydan oku'],['👑','Bir numara: <b>Demir Dalan</b>']]},
 cep:{ad:'Yankesicilik',ik:'👛',img:'kart/cep/el_kes.jpg',m:[['👀','<b>Dalgın</b> birini seç; ganimet kişiye göre'],['🚶','Yavaşça <b>yaklaş</b>'],['✂','Bakmadığı an <b>kes</b>']]},
 ev:{ad:'Ev soygunu',ik:'🏠',img:'kart/cep/kilit.jpg',m:[['🗝','İğne <b>yeşilden</b> geçerken bastır'],['🤫','Sessiz ol, <b>gürültü</b> uyandırır'],['🎒','Malı <b>atölyede</b> işle, kara borsada sat']]},
 kacak:{ad:'Kaçakçılık',ik:'📦',img:'kart/cep/yol_ana.jpg',m:[['🧍','<b>Muhafıza</b> bak'],['💰','Rüşvet ya da başka yol'],['🚚','Yükü <b>teslim et</b>']]},
 sahte:{ad:'Sahte evrak',ik:'📜',img:'kart/mekan/kutuphane.jpg',m:[['🔍','Asıl belgeye <b>bak</b>'],['✒','Aynısını <b>seç</b>'],['💰','İyi kopya iyi para']]},
 barbut:{ad:'Barbut',ik:'🎲',img:'kart/cep/barbut_masa.jpg',m:[['🙈','Kumarbaz <b>dalgınken</b> zarı değiştir: düğmeye basılı tut'],['👁','Gözü sana dönerse <b>bırak</b>, yoksa yakalanırsın'],['☝','Onun atışını oku; hile yaptıysa <b>Hile var!</b> de']]},
 santaj:{ad:'İz sürme · şantaj',ik:'🕵',img:'kart/mekan/casus.jpg',m:[['👣','Adamı <b>izle</b>'],['🧩','<b>3 ipucu</b> topla'],['💰','Sırrı <b>sat</b> ya da şantaj yap']]},
 tayfa:{ad:'Tayfa',ik:'👥',img:'kart/arka/sokak.jpg',m:[['🤝','<b>Adam</b> tut'],['🗺','<b>İşe</b> gönder'],['💵','Haftalık pay öde']]},
 hub:{ad:'Gizli işler',ik:'🕶',img:'kart/arka/sokak.jpg',m:[['🃏','Bir <b>iş</b> seç'],['⭐','Rütben arttıkça <b>yeni işler</b>'],['🔥','Her iş <b>aranma</b> getirir']]},
 atolye:{ad:'Atölye · kara borsa',ik:'⚒',img:'kart/mekan/atolye.jpg',m:[['🎒','Çalıntı mal <b>ham satılmaz</b>'],['⚒','Atölyede <b>işle</b>'],['🕶','<b>Kara borsada</b> sat']]},
 /* ---- devlet ve savaş ---- */
 divan:{ad:'Divan',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🗳','Lordlar <b>oy</b> verir'],['🎖','<b>Nüfuzla</b> ikna et'],['🏰','Tımar ve savaş burada karar']]},
 sefer:{ad:'Ortak sefer',ik:'🚩',img:'kart/mekan/ordugah.jpg',m:[['📜','Ulak gelir: <b>katıl</b>'],['🥁','Orduyla <b>yürü</b>'],['🏰','Hücumu sen aç, ganimet al']]},
 in:{ad:'Eşkıya ini',ik:'🏕',img:'kart/savas/arazi_orman.jpg',m:[['🌙','<b>Gece baskını:</b> nöbetçileri yen'],['👑','Sonda <b>reis</b> çıkar'],['💰','Yağma ve esirler senin']]},
 duello:{ad:'Rakibin duruşunu oku',ik:'⚔',ozel:1}};

function aktif(){try{
 const gor=el=>!!(el&&(el.offsetParent!==null||el.getClientRects().length));
 if(gor(document.querySelector('#nf193 .nf-liste')))return 'divan';
 if(gor(document.querySelector('#sf194')))return 'sefer';
 if(gor(document.querySelector('.in195 .in-bil')))return 'in';
 if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&document.querySelector('.duelfs'))return 'duello';
 if(UI.sz186&&UI.sz186.is)return UI.sz186.is;
 if(UI.gi188)return UI.gi188.is||'hub';
 if(UI.sy185)return UI.sy185==='namli'?'namli':'cep';
 if(UI.sr187)return 'tayfa';
 if(S.panel==='arka'&&(UI.arkaSek==='atolye'||UI.arkaSek==='kbors'))return 'atolye';
 if(S.ekran!=='oyun'||S.hikayeKart||S.sohbet||S.konusma||S.enc||S.yerOlay||S.savas||S.duello||S.kusatma)return null;
 if(S.mod==='dunya'&&!S.panel&&!(S.aktif&&!S.aktif.durdu))return 'harita';
 const p=S.panel||'';if(!p)return null;
 if(p==='tuccar'){const t=UI.tucSek;return (t==='kervan'||t==='sahaf')?t:'tuccar';}
 if(p.startsWith('m_'))return 'mekan';if(p==='atolye')return 'atolye0';
 return ({pazar:1,arena:1,han:1,demirci:1,lord:1,banka:1,mulk:1,arka:1,kervan:1})[p]?p:null;}catch(e){}return null;}
function durusHTML(){const st=(S.duello&&S.duello.set179)||'kabadayi';
 const P=[[2,'⟵ Soldan savuruyor','🛡 Sol blok'],[3,'Sağdan savuruyor ⟶','🛡 Sağ blok'],[4,'⬇ Tepeden indiriyor','⬇ Eğil'],[5,'Solunu kapattı','⚔ Sağ vuruş'],[6,'Sağını kapattı','⚔ Sol vuruş'],[7,'Dengesi bozuk','⚔ Hemen vur']];
 return `<div class="tk-kart dr195"><div class="tk-ic"><small>Nasıl oynanır · tur durdu</small><b>⚔ Rakibin duruşunu oku</b>
 <p class="dr-not">Rakip vurmadan önce kolunu ve kılıcını kaldırır. Duruşa bak, alttaki düğmeye bas.</p>
 <div class="dr-iz">${P.map(([k,a,b])=>`<div><i style="background-image:url(kart/duel/${st}.webp);background-position:${((k-1)/6*100).toFixed(3)}% 0"></i><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <p class="dr-not">Ok her zaman çıkmaz; dövüş becerin arttıkça daha sık görürsün. Sağ üstteki ❔ bu kartı yeniden açar.</p>
 <button class="tk-ok" data-tk="ok">Anladım, devam</button></div></div>`;}
function goster(k){const T=K[k];if(!T)return;let o=document.getElementById('tk191');if(!o){o=document.createElement('div');o.id='tk191';document.body.appendChild(o);}
 if(T.ozel){o.innerHTML=durusHTML();return;}
 o.innerHTML=`<div class="tk-kart"><div class="tk-res" style="background-image:url(${(window.__krallik&&__krallik.yer||String)(T.img)})"><span>${T.ik}</span></div><div class="tk-ic"><small>Nasıl oynanır</small><b>${T.ad}</b>
  ${T.m.map(([i,t])=>`<div class="tk-m"><i>${i}</i><span>${t}</span></div>`).join('')}<button class="tk-ok" data-tk="ok">Anladım</button></div></div>`;}
function kapat(){const o=document.getElementById('tk191');if(o)o.remove();try{if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&typeof duelloSaat==='function'){duelloSaat();render();}}catch(e){}}
let son=null;
function bak(){if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const k=aktif();
 let q=document.getElementById('tk191q');
 if(!k){if(q)q.remove();son=null;return;}
 if(!q){q=document.createElement('button');q.id='tk191q';q.dataset.tk='q';q.textContent='❔';document.body.appendChild(q);}
 q.dataset.k=k;
 if(k!==son){son=k;S.tanit=S.tanit||{};const a='x191_'+k;if(S.tanit[a]==null){S.tanit[a]=S.gun||0;if(!S.ogretici&&!document.getElementById('tk191')){try{goster(k);}catch(e){}}}}}
if(typeof document!=='undefined'&&document.body){setInterval(bak,350);
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-tk]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.dataset.tk==='ok')kapat();else if(b.dataset.tk==='q')goster(b.dataset.k);},true);}
window.__tk191={goster,K,aktif};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='tk191css';st.textContent=`
#tk191{position:fixed;inset:0;z-index:9800;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72);animation:tkAc .25s ease-out}
@keyframes tkAc{from{opacity:0}}
.tk-kart{width:100%;max-width:400px;max-height:94vh;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:2px solid #e0b354;background:#1c120a;color:#f3e6c6;box-shadow:0 10px 40px rgba(0,0,0,.8);animation:syPop .4s ease-out}
.tk-res{position:relative;height:150px;flex:none;background:center/cover}.tk-res::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,#1c120a)}
.tk-res span{position:absolute;left:14px;bottom:-4px;z-index:1;font-size:44px;filter:drop-shadow(0 3px 6px #000)}
.tk-ic{display:flex;flex-direction:column;gap:9px;padding:6px 16px 16px;overflow:auto}
.tk-ic>small{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.tk-ic>b{font-size:22px;color:#ffe2a0;margin-top:-6px}
.tk-m{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35}.tk-m i{font-style:normal;font-size:19px;width:26px;flex:none;text-align:center}.tk-m b{color:#ffd98a}
.tk-ok{margin-top:6px;min-height:50px;border-radius:12px;border:1.5px solid #ffd98a;background:linear-gradient(180deg,#c99a3c,#8a6420);color:#1c1008;font-size:17px;font-weight:700}
#tk191q{position:fixed;right:max(10px,calc(50% - 197px));top:auto;bottom:calc(74px + env(safe-area-inset-bottom));z-index:9650;width:34px;height:34px;padding:0;border-radius:50%;border:1.5px solid #c99a3c;background:rgba(20,12,6,.85);font-size:19px;box-shadow:0 3px 10px rgba(0,0,0,.6)}
/* 199: resim önde, kısa satırlar */
.tk-res{height:min(34vh,230px)!important}.tk-ic{gap:8px!important;padding:4px 14px 14px!important}
.tk-m{align-items:center!important;gap:12px!important;font-size:17px!important;line-height:1.25!important;background:rgba(255,255,255,.045);border:1px solid rgba(224,179,84,.25);border-radius:12px;padding:9px 12px}
.tk-m i{font-size:28px!important;width:34px!important}
@media (max-height:700px){.tk-res{height:120px!important}.tk-m{font-size:15px!important;padding:7px 10px}}`;document.head.appendChild(st);}
})();

/* düello sırasında eğitim kartı açıkken tur süresi işlemesin */
(function(){if(typeof window==='undefined'||typeof duelloCevap!=='function')return;const f=duelloCevap;
 window.__dc191=function(c){if(c==null&&typeof document!=='undefined'&&document.getElementById&&document.getElementById('tk191')&&S.duello&&!S.duello.bitti){try{S.duello.basla=Date.now();duelloSaat();}catch(e){}return;}return f.apply(this,arguments);};
 try{(0,eval)('duelloCevap=window.__dc191');}catch(e){}
 if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`.dr195 .tk-ic{max-height:92vh;overflow:hidden}.dr195 .dr-not{font-size:13px;margin:4px 0;opacity:.85;line-height:1.35}
.dr-iz{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.dr-iz>div{display:flex;flex-direction:column;align-items:center;text-align:center;background:rgba(0,0,0,.28);border-radius:9px;padding:4px 2px}
.dr-iz i{display:block;width:100%;aspect-ratio:360/470;max-height:17vh;background-size:700% 100%;background-repeat:no-repeat}
.dr-iz span{font-size:11px;line-height:1.2;color:#f1dfb4;margin-top:2px}.dr-iz b{font-size:13px;color:#ffd98a;margin-top:1px}`;document.head.appendChild(st);}})();

/* ================= ADIM 192: ŞEHRİN HALİ — refah · sadakat · güvenlik (Bannerlord gibi) =================
   💰 Refah: pazar ve atölye kârını, şehrin vergisini belirler. Kıtlık, yağma, kuşatma, el değiştirme düşürür.
   🤝 Sadakat: halkın efendisine bağlılığı. Düşükse garnizon zayıflar, isyan çıkar. Senin şehrinde "huzur" ile aynıdır.
   🛡 Güvenlik: muhafız ve devriye. Yüksekse arka sokak işleri zorlaşır; suç arttıkça düşer.
   Her şehirde bir şerit; dokununca açıklama ve (senin şehrinde) şenlik, devriye, çarşı yatırımı. */
(function(){
if(typeof window==='undefined'||window.__sh192)return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const bOf=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const benim=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const taban=c=>({refah:38+bOf(c)*12,sadakat:58,guvenlik:55+bOf(c)*5});
function D(){return S.sh192=S.sh192||{s:{},sahip:{},heat:0,son:{}};}
function H(c){const d=D();let h=d.s[c];if(!h){const t=taban(c),r=((c.charCodeAt(0)*7+c.length*13)%17)-8;h=d.s[c]={refah:cl(t.refah+r,10,95),sadakat:cl(t.sadakat-r/2,10,95),guvenlik:t.guvenlik};}
 if(benim(c))h.sadakat=S.mulk[c].huzur;return h;}
function etki(c,k,n){if(!c||!CITIES[c])return;const h=H(c);if(k==='sadakat'&&benim(c)){S.mulk[c].huzur=cl(S.mulk[c].huzur+n,0,100);h.sadakat=S.mulk[c].huzur;return;}h[k]=cl(Math.round(h[k]+n),0,100);}
const refahCarp=c=>0.7+H(c).refah/170;
const guv=c=>H(c).guvenlik;

/* ---- etkiler ---- */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__shTmp=fab(f);try{(0,eval)(ad+'=window.__shTmp');}catch(e){}}
bagla('mulkGelir',f=>function(c){return Math.round(f.apply(this,arguments)*refahCarp(c));});
bagla('sehirGarnizon',f=>function(c){const g=f.apply(this,arguments);try{if(!benim(c))return Math.round(g*(0.72+H(c).sadakat/180));}catch(e){}return g;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{etki(c,'refah',-15);etki(c,'guvenlik',-25);}catch(e){}return r;});
function haftalik(){const d=D();Object.keys(CITIES).forEach(c=>{const h=H(c),t=taban(c);
  h.refah=cl(h.refah+Math.sign(t.refah-h.refah)*Math.min(2,Math.abs(t.refah-h.refah)),0,100);
  if(!benim(c))h.sadakat=cl(h.sadakat+Math.sign(t.sadakat-h.sadakat)*Math.min(2,Math.abs(t.sadakat-h.sadakat)),0,100);
  h.guvenlik=cl(h.guvenlik+Math.sign(t.guvenlik-h.guvenlik)*Math.min(h.guvenlik<35?5:2,Math.abs(t.guvenlik-h.guvenlik)),0,100);
  /* sadakat refahı izler: yoksul şehir efendisine küser */
  if(h.refah<30&&!benim(c))h.sadakat=cl(h.sadakat-2,0,100);
  if(benim(c)&&h.refah<30)S.mulk[c].huzur=cl(S.mulk[c].huzur-1,0,100);
  /* isyan: yabancı şehirde sadakat dipteyse */
  if(!benim(c)&&h.sadakat<20&&Math.random()<0.15){h.sadakat=45;h.refah=cl(h.refah-10,0,100);h.guvenlik=cl(h.guvenlik-15,0,100);
   try{S.garAI=S.garAI||{};S.garAI[c]=Math.round((S.garAI[c]||0)-sehirGarnizon(c)*0.25);}catch(e){}
   try{akisEkle(`🔥 ${CITIES[c].ad} halkı ${ekTR(lordAd(c),'ye')} karşı ayaklandı! Garnizon kırıldı; şehir şimdi zayıf.`,'dunya');}catch(e){}}});}
function gunluk(){const d=D();
 /* el değişen şehirler */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(d.sahip[c]&&d.sahip[c]!==s){etki(c,'refah',-12);const h=H(c);if(!benim(c))h.sadakat=30;h.guvenlik=cl(h.guvenlik-20,0,100);}d.sahip[c]=s;});
 /* oyuncunun bulunduğu şehirde artan aranma = suç = güvenlik düşer */
 try{const y=(S.yeralti&&S.yeralti.heat)||0;if(y>d.heat&&S.sehir)etki(S.sehir,'guvenlik',-(y-d.heat)*0.6);d.heat=y;}catch(e){}
 /* kuşatma altındaki şehir */
 try{if(S.kusatma&&S.kusatma.sehir)etki(S.kusatma.sehir,'refah',-1);}catch(e){}
 if(S.gun%7===0)haftalik();}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
/* dünya haberlerinde kuşatma ve yağma geçen şehir etkilenir */
bagla('akisEkle',f=>function(m){try{if(typeof m==='string'&&/kuşat|yağma|yaktı|talan/i.test(m)){Object.keys(CITIES).forEach(c=>{if(m.indexOf(CITIES[c].ad)>=0)etki(c,'refah',/yağma|talan|yaktı/i.test(m)?-6:-3);});}}catch(e){}return f.apply(this,arguments);});

/* ---- şerit ve kart ---- */
const renk=v=>v>=65?'#7ccf8a':v>=35?'#e8c070':'#e8806a';
const kelime=(k,v)=>({refah:v>=65?'Zengin':v>=35?'Orta halli':'Yoksul',sadakat:v>=65?'Bağlı':v>=35?'Kararsız':'Huzursuz',guvenlik:v>=65?'Sıkı':v>=35?'Normal':'Kanunsuz'})[k];
function serit(c){const h=H(c);return `<button class="sh-serit" data-sh="ac">${[['refah','💰'],['sadakat','🤝'],['guvenlik','🛡']].map(([k,i])=>`<span><i>${i}</i><b style="color:${renk(h[k])}">${kelime(k,h[k])}</b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em></span>`).join('')}</button>`;}
const EYL={senlik:{ad:'Şenlik düzenle',ik:'🎉',k:'sadakat',n:10,ek:['refah',-2],f:b=>200*b,not:'Halka yemek, helva, cirit: gönüller kazanılır.'},
 devriye:{ad:'Devriye artır',ik:'🛡',k:'guvenlik',n:15,f:b=>150*b,not:'Gece bekçileri, mahalle subaşıları.'},
 yatirim:{ad:'Çarşıya yatırım',ik:'🏗',k:'refah',n:8,f:b=>400*b,not:'Bedesten onarımı, yeni dükkânlar, yol.'},
 sadaka:{ad:'Fakirlere sadaka',ik:'🤲',k:'refah',n:2,f:b=>50*b,not:'Aşevine bağış; halk ve bey seni anar.'}};
function kartHTML(c){const h=H(c),b=bOf(c),ben=benim(c),d=D();d.son[c]=d.son[c]||{};
 const sat=(k,i,ad,acik)=>`<div class="sh-sat"><i>${i}</i><div><b>${ad} <span style="color:${renk(h[k])}">${h[k]} · ${kelime(k,h[k])}</span></b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em><small>${acik}</small></div></div>`;
 const L=ben?['senlik','devriye','yatirim']:['sadaka'];
 return `<div class="sh-kart"><div class="sh-ust"><b>🏙 ${CITIES[c].ad} · şehrin hali</b><button class="sy-x" data-sh="kapat">✕</button></div>
 ${sat('refah','💰','Refah',`Pazar ve atölye kârı ${Math.round((refahCarp(c)-1)*100)>=0?'+':''}${Math.round((refahCarp(c)-1)*100)}%${ben?', vergi de buna bağlı':''}. Kıtlık, yağma ve kuşatma düşürür.`)}
 ${sat('sadakat','🤝',ben?'Sadakat (huzur)':'Sadakat',ben?'15\'in altına düşerse halk ayaklanır. Vergi, vali ve refah etkiler.':`Efendisine bağlılık. Düşükse garnizon zayıf (${Math.round((0.72+h.sadakat/180-1)*100)}%), 20'nin altında isyan çıkabilir.`)}
 ${sat('guvenlik','🛡','Güvenlik','Yüksekse muhafızlar sıkı, arka sokak işleri zor. Suç işledikçe düşer.')}
 <div class="sh-eyl">${L.map(k=>{const E=EYL[k],m=E.f(b),bekle=(d.son[c][k]||-99)+(k==='sadaka'?15:30)-(S.gun||0);return `<button data-sh="e" data-k="${k}" ${S.para>=m&&bekle<=0?'':'disabled'}><span>${E.ik}</span><b>${E.ad}</b><small>${bekle>0?bekle+' gün sonra':m+' akçe'}</small></button>`;}).join('')}</div>
 <p class="sh-not">${ben?'Bu şehir senin: yatırımların doğrudan geliri ve huzuru etkiler.':'Bu şehir senin değil; ama hali ticaretini ve arka sokak işlerini etkiler.'}</p></div>`;}
function ac(){let o=document.getElementById('sh192');if(!o){o=document.createElement('div');o.id='sh192';document.body.appendChild(o);}o.innerHTML=kartHTML(S.sehir);}
function kapat(){const o=document.getElementById('sh192');if(o)o.remove();try{render();}catch(e){}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sh]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sh,c=S.sehir;if(a==='ac')return ac();if(a==='kapat')return kapat();
 if(a==='e'){const E=EYL[b.dataset.k],m=E.f(bOf(c)),d=D();if(S.para<m)return;S.para-=m;etki(c,E.k,E.n);if(E.ek)etki(c,E.ek[0],E.ek[1]);d.son[c]=d.son[c]||{};d.son[c][b.dataset.k]=S.gun||0;
  if(b.dataset.k==='sadaka'){try{S.lordIliski[c]=cl((S.lordIliski[c]||0)+2,0,100);S.halkSev=cl((S.halkSev==null?50:S.halkSev)+2,0,100);}catch(e){}}
  try{toast(`${E.ik} ${E.ad}: ${CITIES[c].ad} ${E.k==='refah'?'refahı':E.k==='sadakat'?'sadakati':'güvenliği'} +${E.n}`);}catch(e){}ac();}},true);
bagla('render',f=>function(){const r=f.apply(this,arguments);try{const k=document.querySelector('#app .ks-kim');if(k&&S.sehir&&!k.parentNode.querySelector('.sh-serit')){const d=document.createElement('div');d.innerHTML=serit(S.sehir);k.parentNode.insertBefore(d.firstChild,k);}}catch(e){}return r;});
window.__sh192={H,etki,refahCarp,guv,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sh192css';st.textContent=`
.sh-serit{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin:6px 0 2px;padding:6px 8px;border-radius:10px;border:1px solid rgba(201,154,60,.5);background:rgba(0,0,0,.35);color:#f3e6c6}
.sh-serit span{display:flex;flex-direction:column;align-items:center;gap:2px}.sh-serit i{font-style:normal;font-size:13px}.sh-serit b{font-size:11px}
.sh-serit em,.sh-sat em{display:block;width:100%;height:4px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.sh-serit u,.sh-sat u{display:block;height:100%}
#sh192{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(0,0,0,.72)}
.sh-kart{width:100%;max-width:410px;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;border:2px solid #c99a3c;background:linear-gradient(180deg,#24170c,#140c06);color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7)}
.sh-ust{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#ffd98a}
.sh-sat{display:flex;gap:10px}.sh-sat>i{font-style:normal;font-size:22px}.sh-sat>div{flex:1;display:flex;flex-direction:column;gap:3px}.sh-sat b{font-size:15px}.sh-sat small{font-size:13px;opacity:.8}.sh-sat em{height:6px}
.sh-eyl{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px}
.sh-eyl button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4}.sh-eyl button:disabled{opacity:.4}
.sh-eyl span{font-size:22px}.sh-eyl b{font-size:13px}.sh-eyl small{font-size:11px;opacity:.8}
.sh-not{font-size:13px;opacity:.75;margin:0}`;document.head.appendChild(st);}
})();

/* ================= ADIM 193: NÜFUZ VE DİVAN OYLAMASI (Bannerlord'daki krallık kararları gibi) =================
   🎖 Nüfuz: zaferler, fetihler, turnuvalar ve hizmetle kazanılır; divanda oyları çevirmeye harcanır.
   Sancakbeyi/tımarlı isen devletin beyleri ~3 haftada bir divanda oylar: savaş, barış, yasa, yeni alınan şehrin tımarı.
   Kendi devletin varsa ordu ağaları, esnaf ve ulema oylar: savaş, barış, ferman.
   Her beyin huyu ve sana bakışı oyunu belirler; nüfuzunla kararsızı kazanır, karşıdakini ikna edersin. Kaybeden taraf sana küser. */
(function(){
if(typeof window==='undefined'||window.__nf193)return;window.__nf193=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rn=Math.random,sec=a=>a[Math.floor(rn()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const kAd=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const kisa=x=>String(x).split(' ').slice(-2).join(' ');
const HUKUMDARMI=c=>/Padişah|Sultan|Şah\b|Kral|Çar\b|Doj|İmparator|Kaiser|Roi|Re\b/i.test(lAd(c));
const lAd=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return c;}}};
function NF(){const n=S.nf193=S.nf193||{n:5,son:gun(),oy:null,ert:0,gec:[],timar:{},yeni:{},sahip:{}};return n;}
const nufuz=()=>{const n=NF();if(!isFinite(n.n))n.n=5;return Math.floor(n.n);};
function nEkle(x,neden){const n=NF();if(!isFinite(n.n))n.n=5;if(!isFinite(x))return;n.n=Math.max(0,n.n+x);if(x>=3&&neden)try{toast(`🎖 Nüfuz +${Math.round(x)} · ${neden}`);}catch(e){}}
function devlet(){try{if(S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord){const k=sahipOf(S.hizmet.lord);if(k&&k!=='oyuncu')return {tip:'vasal',k};}
 if(typeof mulkler==='function'&&mulkler().length)return {tip:'hukumdar',k:'oyuncu'};}catch(e){}return null;}
const huy=c=>{try{return window.__lh175.huylar(c);}catch(e){return [];}};
const HUY_AD={comert:'💰',onurlu:'⚖',hilekar:'🦊',gaddar:'🗡',merhamet:'🕊',sakaci:'😄',kibirli:'👑',dindar:'📿'};
const DUSM=k=>{try{return [...new Set(DUSMANLAR.filter(x=>x[0]===k||x[1]===k).map(x=>x[0]===k?x[1]:x[0]))].filter(x=>x!==k&&Object.keys(CITIES).some(c=>sahipOf(c)===x));}catch(e){return [];}};

/* ---- yasalar ---- */
const YASA={
 osur:{ad:'Ağır öşür',ik:'💰',not:'Hazine dolar; köylü ezilir.',etki:{refah:-6,sadakat:-4},huy:{gaddar:2,kibirli:1,hilekar:1,merhamet:-2,comert:-1}},
 bekci:{ad:'Yol ve çarşı bekçileri',ik:'🛡',not:'Suç azalır; masrafı esnafa kalır.',etki:{guvenlik:12,refah:-2},huy:{onurlu:2,gaddar:1,hilekar:-2}},
 ikram:{ad:'Bayram ikramı',ik:'🎉',not:'Halk sevinir; hazine sarsılır.',etki:{sadakat:8,refah:-3},huy:{comert:2,dindar:1,sakaci:1,kibirli:-1}},
 gumruk:{ad:'Gümrük indirimi',ik:'🐪',not:'Kervanlar çoğalır; beylerin geliri azalır.',etki:{refah:7,guvenlik:-3},huy:{comert:1,hilekar:1,sakaci:1,kibirli:-1,gaddar:-1}},
 medrese:{ad:'Medrese ve imaret vakfı',ik:'📿',not:'Halkın gönlü ve ulema memnun.',etki:{sadakat:6,refah:1},huy:{dindar:2,merhamet:1,onurlu:1,hilekar:-1}}};
const HUY_SAVAS={gaddar:2,kibirli:1.5,onurlu:0.5,hilekar:0.5,merhamet:-2,dindar:-0.5,comert:-0.5,sakaci:-0.5};

/* ---- önerge üret ---- */
function oneri(){const D=devlet();if(!D)return null;const n=NF();
 if(D.tip==='vasal'){const k=D.k,sh=Object.keys(CITIES).filter(c=>sahipOf(c)===k);
  const lordlar=sh.sort(()=>rn()-0.5).slice(0,7);if(lordlar.length<2)return null;
  const yeni=Object.keys(n.yeni).filter(c=>n.yeni[c]===k&&sahipOf(c)===k&&!n.timar[c]);
  const sv=Object.keys(S.sv193||{}).filter(x=>x.split('|')[0]===k&&S.sv193[x]>gun());
  const t=[];if(yeni.length)t.push('timar','timar');if(sv.length)t.push('baris');t.push('savas','yasa','yasa');
  const tip=sec(t);let o={tip,k,vasal:1,secmen:lordlar.filter(c=>c!==S.hizmet.lord).slice(0,6).concat([S.hizmet.lord]).filter((v,i,a)=>a.indexOf(v)===i)};
  if(tip==='savas'){const X=sec(DUSM(k));if(!X)return null;o.x=X;o.baslik=`${E(kAd(X),'ye')} savaş açılsın mı?`;o.not=`Sınırda ${kAd(X)} ile gerginlik var. Savaşı seven beyler ganimet görüyor, diğerleri kayıp.`;}
  else if(tip==='baris'){const p=sv[0].split('|')[1];o.x=p;o.baslik=`${kAd(p)} ile barış yapılsın mı?`;o.not='Sefer uzadı; asker yorgun, hazine boşalıyor.';}
  else if(tip==='yasa'){const y=sec(Object.keys(YASA));o.y=y;const Y=YASA[y];o.baslik=`${Y.ik} ${Y.ad} yasası çıksın mı?`;o.not=Y.not+' Etki: '+Object.keys(Y.etki).map(z=>({refah:'refah',sadakat:'sadakat',guvenlik:'güvenlik'}[z]+' '+(Y.etki[z]>0?'+':'')+Y.etki[z])).join(', ')+' (bütün şehirlerinde).';}
  else{const c=sec(yeni);o.c=c;const ad=o.secmen.filter(x=>x!==c&&x!==S.hizmet.lord&&!HUKUMDARMI(x)).slice(0,2);if(!ad.length)return null;o.aday=['BEN'].concat(ad);o.baslik=`${shAd(c)} kimin tımarı olsun?`;o.not=`${kAd(k)} ${E(shAd(c),'yi')} yeni aldı. Divan şehrin gelirini kime vereceğini oyluyor.`;}
  return o;}
 /* hükümdar: divanda üç zümre */
 const K=krl(),dus=Object.keys(S.diplo||{}).filter(x=>S.diplo[x].d==='savas');const t=['ferman','ferman'];if(dus.length)t.push('baris');const yak=(typeof krlKrallar==='function'?krlKrallar():[]).filter(x=>!(S.diplo&&S.diplo[x]&&(S.diplo[x].d==='savas'||S.diplo[x].vasal||S.diplo[x].ittifak)));if(yak.length)t.push('savas');
 const tip=sec(t);let o={tip,k:'oyuncu',hukum:1,secmen:['ord','tuc','ulm']};
 if(tip==='ferman'){const f=sec(Object.keys(KRL_FERMAN).filter(x=>!K.ferman[x]));if(!f)return null;o.f=f;const F=KRL_FERMAN[f];o.baslik=`${F.i} ${F.ad}${/fermanı$/.test(F.ad)?'':' fermanı'} çıksın mı?`;o.not=F.not;}
 else if(tip==='baris'){o.x=sec(dus);o.baslik=`${kAd(o.x)} ile barış yapılsın mı?`;o.not='Divan savaşın uzamasından rahatsız.';}
 else{o.x=sec(yak);o.baslik=`${E(kAd(o.x),'ye')} savaş açılsın mı?`;o.not='Ordu ağaları sınırda fırsat görüyor.';}
 return o;}
/* ---- eğilim: -2 (kesin hayır) … +2 (kesin evet) ---- */
function egilim(o,v){let s=0;
 if(o.hukum){const K=krl(),f=K.fak[v]||50,Z={ord:{savas:1.5,baris:-1},tuc:{savas:-1.5,baris:1.5},ulm:{savas:-0.5,baris:1}};
  if(o.tip==='ferman'){const F=KRL_FERMAN[o.f];s=(F.f[v]||0)*0.9;}else s=(Z[v][o.tip]||0);s+=(f-50)/40;return cl(s+(rn()-0.5)*0.6,-2,2);}
 const h=huy(v),il=(S.lordIliski&&S.lordIliski[v])||0;
 if(o.tip==='savas')h.forEach(x=>s+=HUY_SAVAS[x]||0);
 else if(o.tip==='baris')h.forEach(x=>s-=(HUY_SAVAS[x]||0));
 else if(o.tip==='yasa')h.forEach(x=>s+=YASA[o.y].huy[x]||0);
 return cl(s+(rn()-0.5)*0.8,-2,2);}
function tımarOy(o,v){if(o.aday.indexOf(v)>0)return v;const il=(S.lordIliski&&S.lordIliski[v])||0;const w=o.aday.map(a=>a==='BEN'?il/25+(rn()*1.2):1+rn()*1.4);return o.aday[w.indexOf(Math.max(...w))];}
function baslat(){const o=oneri();if(!o)return false;o.bas=gun();o.ikna={};o.oy=o.secmen.map(v=>({v,e:o.tip==='timar'?null:egilim(o,v),aday:o.tip==='timar'?tımarOy(o,v):null}));NF().oy=o;return true;}

/* ---- ikna ---- */
const bec=k=>(S.beceri&&S.beceri[k])||0;
function ikna(o,i,yon){const V=o.oy[i];if(!V||o.ikna[V.v])return;const n=NF();
 const zor=o.tip==='timar'?(V.aday==='BEN'?0:(o.aday.indexOf(V.v)>0?99:2)):(Math.sign(V.e)===yon?0:Math.abs(V.e)<0.6?1:2);
 if(zor===0||zor===99)return;const bedel=zor===1?10:25;if(n.n<bedel)return 'Nüfuzun yetmiyor.';n.n-=bedel;o.ikna[V.v]=1;
 const il=o.hukum?(krl().fak[V.v]-50):((S.lordIliski&&S.lordIliski[V.v])||0);const p=0.45+bec('hitabet')/2500+il/250-(zor===2?0.15:0);
 try{kazan('hitabet',4);}catch(e){}
 if(rn()<p){if(o.tip==='timar')V.aday='BEN';else V.e=yon*(0.8+rn()*0.6);V.ikn=1;return 'İkna oldu.';}
 V.red=1;return 'Dinledi ama fikrini değiştirmedi.';}
/* ---- sonuç ---- */
function kapat(o,secim){const n=NF();let ev=0,ha=0,sayac={};
 o.oy.forEach(V=>{if(o.tip==='timar')sayac[V.aday]=(sayac[V.aday]||0)+1;else if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});
 const benim=o.hukum?2:1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());let gecti,kazanan;
 if(o.tip==='timar'){sayac.BEN=(sayac.BEN||0)+benim;kazanan=Object.keys(sayac).sort((a,b)=>sayac[b]-sayac[a])[0];}
 else{if(secim==='evet')ev+=benim;else if(secim==='hayir')ha+=benim;gecti=ev>ha;}
 let m='';
 if(o.tip==='timar'){if(kazanan==='BEN'){n.timar[o.c]=gun();nEkle(5);m=`🏰 Divan ${E(shAd(o.c),'in')} tımarını sana verdi! Şehrin gelirinden haftalık pay alacaksın.`;try{itibarEkle(30);}catch(e){}}
  else{m=`${shAd(o.c)} tımarı ${E(lAd(kazanan),'ye')} verildi.`;n.timar[o.c]=-1;}
  o.oy.forEach(V=>{if(V.aday!=='BEN'&&kazanan==='BEN'){try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)-3,0,100);}catch(e){}}});}
 else{const ben=secim==='evet'?1:secim==='hayir'?-1:0;
  if(gecti)m=uygula(o);else m=`Divan reddetti: ${o.baslik.replace(/ mı\?$/,'').replace(/sın$/,'madı').replace(/sun$/,'madı')}.`;
  o.oy.forEach(V=>{if(!ben)return;const ayni=Math.sign(V.e)===ben;if(o.hukum){const K=krl();K.fak[V.v]=cl(K.fak[V.v]+(ayni?2:-4),0,100);}else try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)+(ayni?2:-3),0,100);}catch(e){}});
  if(ben&&(gecti?ben>0:ben<0))nEkle(3);}
 n.gec.unshift({g:gun(),b:o.baslik,s:o.tip==='timar'?(kazanan==='BEN'?'sen':lAd(kazanan)):(gecti?'kabul':'ret')});n.gec=n.gec.slice(0,6);
 n.oy=null;n.son=gun();try{akisEkle('🏛 '+m,'oyuncu');gunlukYaz('🏛 '+m);}catch(e){}return m;}
function uygula(o){const sh=window.__sh192;
 if(o.hukum){const D=diplo(o.x);
  if(o.tip==='savas'){D.d='savas';D.bas=gun();D.skor=0;D.il=Math.max(-100,D.il-30);return `Divan kabul etti: ${E(kAd(o.x),'ye')} savaş ilan edildi!`;}
  if(o.tip==='baris'){D.d='ateskes';D.ateskeBit=gun()+60;D.il=Math.min(100,D.il+15);return `Divan kabul etti: ${kAd(o.x)} ile ateşkes imzalandı.`;}
  krl().ferman[o.f]=true;return `Divan kabul etti: ${KRL_FERMAN[o.f].ad}${/fermanı$/.test(KRL_FERMAN[o.f].ad)?'':' fermanı'} yürürlükte.`;}
 if(o.tip==='savas'){S.sv193=S.sv193||{};S.sv193[o.k+'|'+o.x]=gun()+240;try{window.__dn156.P()[o.k].m=Math.min(1,window.__dn156.P()[o.k].m+0.1);}catch(e){}return `${kAd(o.k)} divanı ${E(kAd(o.x),'ye')} savaş ilan etti! Sınırlarda akınlar başlayacak.`;}
 if(o.tip==='baris'){S.sv193=S.sv193||{};delete S.sv193[o.k+'|'+o.x];return `${kAd(o.k)} ile ${kAd(o.x)} barış yaptı.`;}
 const Y=YASA[o.y];Object.keys(CITIES).filter(c=>sahipOf(c)===o.k).forEach(c=>Object.keys(Y.etki).forEach(z=>{try{sh&&sh.etki(c,z,Y.etki[z]);}catch(e){}}));
 return `${kAd(o.k)} divanı ${Y.ad} yasasını çıkardı.`;}

/* ---- günlük ---- */
function gunluk(){const n=NF(),D=devlet();
 /* kim neyi aldı */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(n.sahip[c]&&n.sahip[c]!==s&&s!=='oyuncu'){n.yeni[c]=s;delete n.timar[c];}n.sahip[c]=s;});
 if(D){n.n+=D.tip==='hukumdar'?0.6:0.4;}
 /* tımar geliri */
 if(gun()%7===0){let top=0;Object.keys(n.timar).forEach(c=>{if(n.timar[c]<0)return;if(!D||D.tip!=='vasal'||sahipOf(c)!==D.k){delete n.timar[c];return;}
   try{top+=Math.round(CITY_EK[c].b*120*(window.__sh192?window.__sh192.refahCarp(c):1));}catch(e){}});if(top){S.para+=top;try{S.raporlar.unshift({gun:gun(),m:`🏰 Tımar geliri: +${top} akçe (${Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', ')}).`});}catch(e){}}}
 if(n.oy&&gun()-n.oy.bas>10){kapat(n.oy,null);}
 if(!n.oy&&D&&gun()-n.son>=26+Math.floor(rn()*10))baslat();}
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__nfTmp=fab(f);try{(0,eval)(ad+'=window.__nfTmp');}catch(e){}}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{nEkle(25,'şehir fethi');}catch(e){}return r;});
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);try{if(z&&d&&(d.tip==='turnuva'||d.tip==='arena'))nEkle(d.tip==='turnuva'?2:1);}catch(e){}return r;});
bagla('render',f=>function(){try{const sv=S.savas;if(sv&&sv.sonuc==='zafer'&&!sv.nf193){sv.nf193=1;nEkle(Math.min(15,4+Math.round(((sv.ilk||(sv.dusman&&sv.dusman.sayi)||40))/40)),'savaş zaferi');}}catch(e){}return f.apply(this,arguments);});

/* ---- ekran ---- */
const lordIsim=(o,v)=>o.hukum?({ord:'⚔ Ordu ağaları',tuc:'⚖ Esnaf ve tüccar',ulm:'🕌 Ulema'}[v]):lAd(v);
function satir(o,V,i){const ad=lordIsim(o,V.v),alt=o.hukum?`gönül ${Math.round(krl().fak[V.v])}`:`${shAd(V.v)} · ${huy(V.v).map(x=>HUY_AD[x]||'').join('')} · ❤${(S.lordIliski&&S.lordIliski[V.v])||0}`;
 let rozet,ikn='';
 if(o.tip==='timar'){const a=V.aday;rozet=`<span class="nf-r ${a==='BEN'?'ev':'ha'}">${a==='BEN'?'Sana':esc2(kisa(lAd(a)))}</span>`;
  if(a!=='BEN'&&o.aday.indexOf(V.v)<0&&!o.ikna[V.v])ikn=`<button data-nf="ikna" data-i="${i}" data-y="1" ${nufuz()>=25?'':'disabled'}>🎖25</button>`;}
 else{const e=V.e;rozet=`<span class="nf-r ${e>0.15?'ev':e<-0.15?'ha':'ka'}">${e>0.15?(e>1.2?'Kesin evet':'Evet'):e<-0.15?(e<-1.2?'Kesin hayır':'Hayır'):'Kararsız'}</span>`;
  const y=o.yan||0;if(y&&!o.ikna[V.v]&&Math.sign(e)!==y){const b=Math.abs(e)<0.6?10:25;ikn=`<button data-nf="ikna" data-i="${i}" data-y="${y}" ${nufuz()>=b?'':'disabled'}>🎖${b}</button>`;}}
 if(V.ikn)ikn='<i class="nf-ok">✓ ikna</i>';else if(V.red)ikn='<i class="nf-no">✗</i>';
 const yuz=o.hukum?`<span class="nf-ik">${({ord:'⚔',tuc:'⚖',ulm:'🕌'})[V.v]}</span>`:`<span class="nf-yuz">${(()=>{try{return portre({tip:'lord',kul:sahipOf(V.v),seed:'lord'+V.v+lAd(V.v),ruh:'notr'});}catch(e){return '';}})()}</span>`;
 return `<div class="nf-sat">${yuz}<span class="nf-ad"><b>${esc2(ad)}</b><small>${alt}</small></span>${rozet}${ikn}</div>`;}
function ekran(){const n=NF(),o=n.oy;if(!o)return '';
 const say=()=>{let ev=0,ha=0;o.oy.forEach(V=>{if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});return [ev,ha];};
 let alt;
 if(o.tip==='timar'){const s={};o.oy.forEach(V=>s[V.aday]=(s[V.aday]||0)+1);s.BEN=(s.BEN||0)+1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());
  alt=`<div class="nf-say">${o.aday.map(a=>`<span>${a==='BEN'?'Sen':esc2(kisa(lAd(a)))}: <b>${s[a]||0}</b></span>`).join('')}</div>
  <p class="nf-ip">Kendine oy veriyorsun. Kararsız beyleri 🎖 nüfuzla kendi tarafına çekebilirsin.</p>
  <div class="sy-btn2"><button data-nf="sonuc" data-s="ben">🏛 Oylamayı kapat</button><button data-nf="sonra">⏳ Sonra</button></div>`;}
 else{const [ev,ha]=say();
  alt=`<div class="nf-say"><span>✅ Evet <b>${ev}</b></span><span>❌ Hayır <b>${ha}</b></span><span>🎖 Nüfuz <b>${nufuz()}</b></span></div>
  ${o.yan?`<p class="nf-ip">Sen <b>${o.yan>0?'EVET':'HAYIR'}</b> diyorsun${o.hukum?' (hükümdar oyu ×2)':''}. Karşı taraftakileri nüfuzla iknaya çalış, sonra oylamayı kapat.</p>
   <div class="sy-btn2"><button data-nf="sonuc" data-s="${o.yan>0?'evet':'hayir'}">🏛 Oylamayı kapat</button><button data-nf="yan" data-y="0">↩ Taraf değiştir</button></div>`
  :`<p class="nf-ip">Önce tarafını seç. Kazanan tarafta olursan nüfuz kazanırsın; karşı oy verdiğin beyler biraz küser.</p>
   <div class="sy-btn2"><button class="ev" data-nf="yan" data-y="1">✅ Evet de</button><button class="ha" data-nf="yan" data-y="-1">❌ Hayır de</button></div>`}
  <button class="nf-sonra" data-nf="sonra">⏳ Sonra karar ver (${Math.max(0,10-(gun()-o.bas))} gün)</button>`;}
 return `<div class="sy-ust"><b>🏛 ${o.hukum?'Divan-ı Hümayun':kAd(o.k)+' divanı'}</b><button class="sy-x" data-nf="sonra">✕</button></div>
 <div class="nf-bas"><b>${esc2(o.baslik)}</b><small>${esc2(o.not||'')}</small></div>
 <div class="nf-liste">${o.oy.map((V,i)=>satir(o,V,i)).join('')}</div>${alt}`;}
function ac(){let el=document.getElementById('nf193');if(!el){el=document.createElement('div');el.id='nf193';document.body.appendChild(el);}el.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapatEkran(){const el=document.getElementById('nf193');if(el)el.remove();try{render();}catch(e){}}
function sonucGoster(m){let el=document.getElementById('nf193');if(!el)return;el.innerHTML=`<div class="sy-ic"><div class="sy-ust"><b>🏛 Divanın kararı</b><span></span></div><div class="sy-sonuc iyi"><div class="sy-buyukik">🏛</div><p>${esc2(m)}</p><small>🎖 Nüfuz ${nufuz()}</small></div><div class="sy-btn2"><button data-nf="kapat">Tamam</button><span></span></div></div>`;}
/* divan çağrısı: sakin anda haber kartı */
let sonCagri=-1;
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const n=NF();if(!n.oy||n.oy.gordu||document.getElementById('nf193'))return;
 if(S.aktif||S.duello||S.savas||S.sohbet||S.hikayeKart||document.querySelector('#sy185,#sz186,#sr187,#gi188,#tk191,#sh192,#lh175ov'))return;
 if(sonCagri===gun())return;sonCagri=gun();
 let el=document.createElement('div');el.id='nf193';document.body.appendChild(el);
 el.innerHTML=`<div class="nf-cagri"><div class="nf-cres"></div><small>Ulak geldi</small><b>🏛 Divan toplanıyor</b><p>${esc2(n.oy.baslik)}</p><div class="sy-btn2"><button data-nf="ac">🏛 Divana git</button><button data-nf="sonra">⏳ Sonra</button></div></div>`;}catch(e){}},1200);
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-nf]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.nf,n=NF(),o=n.oy;
 if(a==='ac'||a==='gor'){if(o)o.gordu=1;return ac();}
 if(a==='sonra'){if(o)o.gordu=1;return kapatEkran();}
 if(a==='kapat')return kapatEkran();
 if(!o)return;
 if(a==='yan'){o.yan=+b.dataset.y;return ac();}
 if(a==='ikna'){const r=ikna(o,+b.dataset.i,+b.dataset.y);if(r)try{toast(r);}catch(e){}return ac();}
 if(a==='sonuc'){const m=kapat(o,b.dataset.s==='ben'?null:b.dataset.s);return sonucGoster(m);}},true);
/* Krallık ve hizmet ekranlarına nüfuz satırı + divan düğmesi */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='lord')return h;try{const D=devlet(),n=NF();if(!D)return h;
 const s=`<button class="nf-serit" data-nf="${n.oy?'gor':'kapat'}">🎖 Nüfuz <b>${nufuz()}</b>${n.oy?' · 🏛 Divanda oylama var':''}${Object.keys(n.timar).filter(c=>n.timar[c]>=0).length?' · 🏰 Tımar: '+Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', '):''}</button>`;
 const i=h.indexOf('<div class="tx">');return i>=0?h.slice(0,i)+s+h.slice(i):s+h;}catch(e){return h;}}});}catch(e){}
window.__nf193={NF,nufuz,nEkle,baslat,oneri,ikna,kapat,devlet,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='nf193css';st.textContent=`
#nf193{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:#120b07 url(kart/mekan/divan.jpg) center/cover;color:#f3e6c6}
#nf193::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.9) 35%,rgba(10,6,4,.96))}
.nf-cagri{position:relative;width:88%;max-width:380px;display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:16px;border:2px solid #e0b354;background:rgba(28,18,10,.95);text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.7);animation:syPop .4s ease-out}
.nf-cres{height:120px;margin:-16px -16px 4px;border-radius:14px 14px 0 0;background:url(kart/mekan/divan.jpg) center/cover}
.nf-cagri small{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.nf-cagri b{font-size:19px;color:#ffe2a0}.nf-cagri p{margin:0;font-size:15px}
.nf-bas{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0b354;background:rgba(80,40,14,.55)}.nf-bas b{font-size:17px;color:#ffe2a0}.nf-bas small{font-size:13px;opacity:.85}
.nf-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px;overflow:hidden}
.nf-sat{display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:10px;background:rgba(0,0,0,.42);min-height:44px}
.nf-yuz{width:36px;height:42px;flex:none;border-radius:7px;overflow:hidden}.nf-yuz svg{width:100%;height:100%}.nf-ik{width:36px;text-align:center;font-size:22px}
.nf-ad{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.2}.nf-ad b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nf-ad small{font-size:11px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nf-r{font-size:13px;font-weight:700;padding:3px 8px;border-radius:12px;white-space:nowrap}.nf-r.ev{background:#2f6b33}.nf-r.ha{background:#8a2414}.nf-r.ka{background:#6a5a2a}
.nf-sat button{border-radius:9px;border:1.5px solid #e0b354;background:#5a3a10;color:#fff;font-size:13px;padding:5px 8px}.nf-sat button:disabled{opacity:.35}
.nf-ok{font-style:normal;color:#7ccf8a;font-size:13px}.nf-no{font-style:normal;color:#e8806a}
.nf-say{display:flex;justify-content:space-around;font-size:15px;padding:6px;border-radius:10px;background:rgba(0,0,0,.45)}
.nf-ip{font-size:13px;margin:0;opacity:.85}
.sy-btn2 button.ev{border-color:#6fbf73}.sy-btn2 button.ha{border-color:#e0503c}
.nf-sonra{background:none;border:0;color:#c99a3c;font-size:13px;padding:4px}
.nf-serit{display:block;width:100%;margin:6px 0;padding:7px 10px;border-radius:10px;border:1.5px solid #e0b354;background:rgba(80,40,14,.6);color:#f6e7c4;font-size:13px;text-align:left}`;document.head.appendChild(st);}
})();

