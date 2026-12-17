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
function evSec(E,i){const h=E.hs[i];E.h=h;E.faz='kilit';E.pimler=Array.from({length:h.pim},()=>Math.floor(R()*3));E.pi=0;E.elenen=[];E.maymun=3;E.gece=0;E.gurultu=Math.max(0,Math.round(((window.__sh192?window.__sh192.guv(S.sehir):55)-60)/2));E.not='Kapının önündesin. Maymuncuğu kilide soktun.';E.kaz=0;E.gez=[];}
function evKilit(E,k){const d=E.pimler[E.pi];
 if(k==='dinle'){E.gece+=10;const ad=[0,1,2].filter(x=>x!==d&&E.elenen.indexOf(x)<0);if(ad.length&&R()<0.55+bec('zanaat')/1500){const x=sec(ad);E.elenen.push(x);E.not=`Kulağını kilide dayadın: bu pim ${DERIN[x]} değil.`;}else E.not='Bir şey duyamadın; içeriden bir horultu geliyor.';evKontrol(E);return;}
 const x=+k;E.gece+=6;
 if(x===d){E.pi++;E.elenen=[];E.not=`Tık! ${E.pi}. pim yerine oturdu.`;kz('zanaat',3);if(E.pi>=E.pimler.length){E.faz='ic';E.not='Kilit döndü. Kapıyı yavaşça araladın, içerisi karanlık.';E.oda=E.h.oda.slice();evOdaIpucu(E);}evKontrol(E);return;}
 E.elenen.push(x);E.gurultu+=x>d?22:12;E.not=x>d?'Çok sert! Maymuncuk gıcırdadı.':'Boşta döndü; pim daha derinde.';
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
function evBitir(E){if(E.bitti)return;E.bitti=1;if(E.zafer&&E.kaz){S.para+=E.akce||0;try{const y=S.yeralti=S.yeralti||{};y.kacak=y.kacak||{};Object.keys(E.mal||{}).forEach(g=>{y.kacak[g]=(y.kacak[g]||0)+E.mal[g];});if(Object.keys(E.mal||{}).some(g=>E.mal[g]>0))E.not+=' Mallar deponda: 🧪 Atölyede işle, 🕶 Kara borsada sat.';}catch(e){}YR().saygi+=2;heat(4+Math.round(E.h.kat*2));kz('izsurme',6);}}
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
  <p class="sy-not2 k">Kilitte her pimin derinliğini bul: yanlışı ses yapar. Odalara girmeden önce içeriyi dinle.</p>`;
 const ust=`<div class="sy-ust"><b>${h.ik} ${esc2(h.ad)}</b>${E.faz==='son'?'<span></span>':'<button class="sy-x" data-sz="evcik">🚪</button>'}</div>${bar('🌙 Gece',E.gece,'gece')}${bar('🔊 Ses',E.gurultu)}`;
 if(E.faz==='kilit')return `${ust}<div class="sz-kilit"><div class="sz-pimler">${E.pimler.map((_,i)=>`<i class="${i<E.pi?'on':i===E.pi?'su':''}"></i>`).join('')}</div><div class="sz-may">🗝 Maymuncuk ×${E.maymun}</div></div>
  <div class="sy-olay">${esc2(E.not)}</div>
  <div class="sy-btn3">${[0,1,2].map(x=>`<button data-sz="kilit" data-k="${x}" ${E.elenen.indexOf(x)>=0?'disabled':''}>${['🔹','🔷','🔵'][x]}<b>${DERIN[x][0].toUpperCase()+DERIN[x].slice(1)}</b><small>${['hafif bastır','yarı','sonuna kadar'][x]}</small></button>`).join('')}</div>
  <div class="sy-btn2"><button data-sz="kilit" data-k="dinle">👂 Dinle</button><button data-sz="evcik">↩ Vazgeç</button></div>`;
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
 <div class="sy-sonuc ${X.zafer?'iyi':'kotu'}"><div class="sy-buyukik">${X.zafer?(is==='ev'?'🧰':'📦'):'⛓'}</div><p>${esc2(X.not)}</p><small>Aranma ${YR().heat}/100 · Akçe ${fmt(S.para)}</small></div>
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
.sz-ev span:last-child{display:flex;flex-direction:column;gap:2px}.sz-ev b{font-size:16px;color:#ffd98a}.sz-ev small{font-size:12.5px;opacity:.9}.sz-ev small.y{font-size:12px;opacity:.7;font-style:italic}
.sz-ev.resim{background-size:cover;background-position:center}.sz-ik{font-size:36px;flex:none;width:46px;text-align:center}
.sy-supe.gece b{background:linear-gradient(90deg,#3a4a8a,#e8c070)}
.sz-kilit{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.sz-pimler{display:flex;gap:14px}.sz-pimler i{width:22px;height:70px;border-radius:6px;border:2px solid #8a7a5a;background:rgba(0,0,0,.5);position:relative}
.sz-pimler i.on{background:#c99a3c;border-color:#ffd98a}.sz-pimler i.su{border-color:#ffd98a;animation:szTit .9s ease-in-out infinite}
@keyframes szTit{50%{transform:translateY(-4px)}}
.sz-may{font-size:14px;opacity:.85}
.sz-oda{font-size:14px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.45)}
.sz-yuk{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0b354;background:rgba(60,30,10,.7)}.sz-yuk span:last-child{display:flex;flex-direction:column}.sz-yuk b{font-size:16px}.sz-yuk small{font-size:13px}
.sz-yol{display:flex;align-items:center;justify-content:center;gap:4px;padding:8px 0}.sz-yol i{width:34px;height:34px;border-radius:50%;border:2px solid #8a7a5a;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:16px;background:rgba(0,0,0,.5)}
.sz-yol i.on{background:#2f6b33;border-color:#6fbf73}.sz-yol i.su{border-color:#ffd98a;box-shadow:0 0 10px #ffd98a}.sz-yol b{width:22px;height:2px;background:#8a7a5a}
.sz-muh{flex:1;min-height:0;display:flex;align-items:center;gap:14px;padding:12px;border-radius:14px;background:rgba(0,0,0,.5);border:1.5px solid #c99a3c}
.sz-muhik{width:38%;max-width:170px;aspect-ratio:360/470;flex:none;background-size:300% 100%;background-repeat:no-repeat;filter:drop-shadow(0 4px 8px rgba(0,0,0,.7))}.sz-muh b{font-size:17px;color:#ffd98a}.sz-muh p{font-size:15px;font-style:italic;margin:6px 0 0;color:#ffe9b8}
.sz-4{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sz-4 button{min-height:62px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4;font-size:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.sz-4 b{font-size:14px}.sz-4 small{font-size:11px;opacity:.75}.sz-4 button:disabled,.sy-btn3 button:disabled{opacity:.35}
@media (max-height:700px){.sz-4 button{min-height:52px}.sz-pimler i{height:54px}}`;document.head.appendChild(st);}
})();
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sz186b';st.textContent='#sz186.szm-ev.f-kilit::before,#sz186.szm-kacak.f-nokta::before{background:linear-gradient(180deg,rgba(8,6,12,.35),rgba(8,6,12,.55) 50%,rgba(8,6,12,.92))}';document.head.appendChild(st);}
