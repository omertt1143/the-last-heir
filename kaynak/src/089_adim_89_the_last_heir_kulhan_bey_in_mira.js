/* ================= ADIM 89: THE LAST HEIR — Külhan Bey'in mirası (isteğe bağlı ana görev) ================= */
(function(){
if(window.__vr88)return;window.__vr88=1;
const SEAT0={osm:'istanbul',ven:'venedik',alm:'viyana',mos:'moskova',kir:'bahcesaray',saf:'tebriz',ita:'floransa',fra:'paris',leh:'krakow'};
const SITE0={
 bati:{c:'paris',ad:'Batı · Kılıcın ağzı',ik:'🗡',yer:'Paris’in altındaki sel basmış mahzen',muh:'Kül Nöbetçisi',hasar:14,sure:3.0,ek:1,
  metin:'Paris’in kıyısındaki eski bir kilisenin altında, su basmış bir mahzene indin. Karanlıkta kül rengi bir gölge kıpırdadı: Bey’in ağzı mühürlü nöbetçisi.',
  son:'Nöbetçi küle dönüp dağıldı. Suyun dibinde, paslanmamış tek parça parlıyordu: kılıcın ağzı.'},
 kuzey:{c:'novgorod',ad:'Kuzey · Kabza',ik:'🪓',yer:'Novgorod’un buz tutmuş çan kulesi',muh:'Buz Nöbetçisi',hasar:17,sure:2.8,ek:2,
  metin:'Novgorod’da çan kulesinin dibindeki buzu kırdın. Altında donmuş bir zırh ayağa kalktı: Bey’in kuzeydeki nöbetçisi.',
  son:'Nöbetçi buz kırıntılarına dönüştü. Donmuş toprağın altından, kurt başlı bir kabza çıktı.'},
 dogu:{c:'isfahan',ad:'Doğu · Alev mührü',ik:'🔥',yer:'İsfahan’ın ateşe tapanlardan kalma harabesi',muh:'Alev Nöbetçisi',hasar:20,sure:2.6,ek:3,
  metin:'İsfahan’da dört kapılı eski ateş mabedinin mahzenine girdin. Duvarlardan alevler çıktı; ortada kızıl gözlü bir zırh seni bekliyordu.',
  son:'Alevler söndü. Mahzenin ortasındaki sunakta, hâlâ ılık bir altın mühür duruyordu.'}};
const LORE0={
 osm:'Divan kâtiplerine eski defterleri açtırdı: “Külhan Bey’in adı hutbelerden silinmiş, ama bazı eski yeminlerde hâlâ onun sancağı anılır. Soyundan arayan çok oldu; kimse bulamadı.”',
 ven:'Arşivden mühürlü bir ahitname çıkarttı: “Kaan, yolları korumaya söz verdi ve hiçbir şehirden haraç almadı. Yalnız bir şart koydu: soyundan biri gelirse kapılar açılacak.”',
 alm:'Sesini alçaltıp konuştu: “Atalarım Bey’in sancağı önünde eğilmiş, bunu yüksek sesle söylemeyiz. Kanından birinin yaşadığını bilen bir rahip, yıllar önce yolda öldürüldü.”',
 mos:'Eski bir şarkıyı hatırladı: “Kuzeyde, Novgorod’da, çan kulesinin dibindeki buzun altında kurt başlı bir kabza uyur. Kaar kalkınca ışıldarmış.”',
 kir:'Bozkır şarkılarını anlattı: “Bey’in kılıcı kırıldı, parçaları dünyanın üç ucuna dağıldı. Biri doğuda, İsfahan’da, ateşe tapanların dört kapılı mahzeninde uyur.”',
 ita:'Medici kütüphanesinden eski bir harita getirtti: “Bir Doğulu bey bu yarımadadan geçmiş; yanında altın mühürlü bir kılıç taşıyormuş. Ardından gelen soyunu Floransa’nın bankerleri hâlâ defterlerinde arar.”',
 fra:'Kralın arşivcisi fısıldadı: “Haçlılar zamanında Doğu’dan getirilen kurt başlı bir kabza, Paris’in altındaki mahzenlerde saklıdır derler. Kaan’ın kanından olan gelirse kapılar açılırmış.”',
 leh:'Yaşlı bir soylu bıyığını burdu: “Dedem anlatırdı; bozkırdan gelen bir bey, Vistül kıyısında yemin etmiş: soyundan biri gelirse Leh kılıçları onun yanında olacakmış.”',
 saf:'Gözlerini kıstı: “Kılıcın en keskin parçası batıya, Frenklerin nehir şehrine, Paris’in altındaki bir mahzene saklandı. Üç parçayı birleştiren, Bey’in mirasında hak sahibi olur.”'};
const KAN='Külhan Bey';
const V=()=>S&&S.varis;
const seatOf=k=>{const l=Object.keys(CITIES);if(SEAT[k]&&CITIES[SEAT[k]]&&sahipOf(SEAT[k])===k)return SEAT[k];let b=null;l.forEach(c=>{if(sahipOf(c)===k&&(!b||(CITY_EK[c].b||1)>(CITY_EK[b].b||1)))b=c;});return b;};
const hukumdar=k=>{const c=seatOf(k);if(!c)return KUL_AD[k]+' hükümdarı';return `${KUL_AD[k]} · ${CITY_EK[c].unvan} ${CITY_EK[c].lord}`;};
const kuller=()=>Object.keys(KUL_AD).filter(k=>k!=='oyuncu'&&SEAT[k]!==undefined);
const ogrendi=k=>!!(V().bilgi&&V().bilgi[k]);
const kalanK=()=>kuller().filter(k=>!ogrendi(k)&&seatOf(k));
const parcaSay=()=>Object.keys(SITE).filter(x=>V().parca&&V().parca[x]).length;
const guc=()=>Math.round(orduSay()+mulkler().length*30+mulkler().reduce((a,c)=>a+(S.mulk[c]?S.mulk[c].garnizon:0),0)*0.5);
const gucK=k=>krlSehirSay(k)*45;
function ilerle(){const s=V();if(!s||!s.kabul||s.bitti)return;
 if(s.asama===1&&kalanK().length===0){s.asama=2;gunlukYaz('🗝 Altı hükümdarın anlattıkları birleşti: kılıcın üç parçası Paris, Novgorod ve İsfahan’da.');
  S.hikayeKart={varis:'bilgi',baslik:'Rüya · Üç parça',satir:['Külhan Bey bu kez bir harita üstünde duruyor; parmağı üç noktayı gösteriyor.','“Batıda Paris, kuzeyde Novgorod, doğuda İsfahan. Üç nöbetçi, üç parça.”','“Hepsini toplarsan kılıç yeniden bir olur. O gün haritada hakkını isteyebilirsin.”'],dugme:'Uyan'};}
 if(s.asama===2&&parcaSay()===3){s.asama=3;gunlukYaz('⚔ Kılıcın üç parçası toplandı. Büyük bir demirhanede birleştir.');
  S.hikayeKart={varis:'bilgi',baslik:'Rüya · Üç parça bir oldu',satir:['Kaan, kırık kılıcın başında duruyor; eli titriyor.','“Parçalar çağırıyor. Şimdi demirhaneye git, onları birleştir.”','“Kılıç bir kez bütün olunca, adım yeniden anılır.”'],dugme:'Uyan'};}}
/* -------- teklif -------- */
function teklif(){S.varis={asama:0,kabul:false,bilgi:{},parca:{},teklifGun:S.gun};
 const _T=(_G()&&_G().teklif)||TEKLIF0;
 S.hikayeKart={varis:'teklif',baslik:_T.baslik,satir:_T.satir,dugme:''};}
const TEKLIF0={baslik:'Rüya · Kanın sırrı',satir:['Yaşlı adam bu kez bir taht salonunda; omzunda kül rengi bir pelerin, başında paslı bir taç.','“Çocuk, intikam yalnız ilk kapıydı. Ben Külhan Bey’im; bir zamanlar bu haritanın yarısı adıma hutbe okurdu.”','“Oğlumun oğlusun. Soyumuzu silmeye çalıştılar ama sen hayattasın. Sen benim son varisimsin.”','“Kılıcım üçe bölünüp dünyanın üç ucuna saklandı. Birleştirirsen haritada hakkını isteyebilirsin. İstemezsen kendi yolunda yürü; seni zorlamam.”']};
function kabulEt(){const s=V();if(!s||s.kabul||s.bitti)return null;s.kabul=true;s.asama=1;s.kabulGun=S.gun;itibarEkle(20);
 gunlukYaz('🗝 Rüyadaki adamın Külhan Bey olduğunu, senin onun bilinmeyen torunu olduğunu öğrendin. Varisliğin peşine düşmeye karar verdin.');
 return '🗝 Varisliği kabul ettin. Altı hükümdarın divanında Külhan Bey’i sor; ipuçlarını birleştir.';}
/* -------- tile ve panel -------- */
function tileBilgi(){const s=V();if(!s||!s.kabul||s.bitti)return null;const c=S.sehir;
 if(s.asama===1){const k=kuller().find(x=>seatOf(x)===c&&!ogrendi(x));return k?{ad:'Külhan Bey’in izi',alt:hukumdar(k)+' ile konuş'}:null;}
 if(s.asama===2){const x=Object.keys(SITE).find(z=>SITE[z].c===c&&!s.parca[z]);return x?{ad:'Bey’in parçası',alt:SITE[x].yer}:null;}
 if(s.asama===3)return {ad:'Kılıcı demirle',alt:'üç parça bir oluyor'};
 if(s.asama===4)return {ad:'Hakkını ilan et',alt:'Külhan Bey’in mirası'};return null;}
function listeHTML(){const s=V();return `<div class="sec"><h4>🗝 Külhan Bey’in izi</h4>${kuller().map(k=>`<p class="${ogrendi(k)?'ok':''}">${ogrendi(k)?'✅':'⬜'} ${KUL_AD[k]} · <span class="note">${seatOf(k)?CITIES[seatOf(k)].ad:'hanedan yıkılmış'}</span></p>`).join('')}${Object.keys(SITE).map(x=>`<p class="${s.parca[x]?'ok':''}">${s.parca[x]?'✅':(s.asama>=2?'⬜':'🔒')} ${SITE[x].ad} · <span class="note">${s.asama>=2?CITIES[SITE[x].c].ad:'konumu henüz bilinmiyor'}</span></p>`).join('')}</div>`;}
function varisHTML(){const s=V(),c=S.sehir,mes=!!S.aktif;if(!s||!s.kabul)return '<div class="tx"><p>Burada sana söyleyecek kimse yok.</p></div>';
 let h='';
 if(s.asama===1){const k=kuller().find(x=>seatOf(x)===c&&!ogrendi(x));
  if(!k)h=`<div class="tx"><p>Bu şehirde konuşacak yeni bir hükümdar yok.</p></div>`;
  else{const X=diplo(k),savas=X.d==='savas',tanin=nam()>=1,hed=!tanin&&S.para>=150;
   h=`<div class="tx"><p><b>${hukumdar(k)}</b> divanda seni dinlemeye hazır. Ona rüyalarında gelen yaşlı hükümdarı, Külhan Bey’i soracaksın.</p>${savas?'<p class="note">Bu devletle savaştasın; hükümdar seni kabul etmez. Önce ateşkes iste.</p>':!tanin?'<p class="note">Kimsesiz birini divan kabul etmez. 150 akçelik bir armağan kapıyı açar.</p>':''}</div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="sor" data-g="${k}" ${!savas&&!mes&&(tanin||hed)?'':'disabled'}>🗣 Külhan Bey’i sor${tanin?'':'<small>150 akçe armağan</small>'}</button></div>`;}}
 else if(s.asama===2){const x=Object.keys(SITE).find(z=>SITE[z].c===c&&!s.parca[z]);
  if(!x)h='<div class="tx"><p>Buradaki parça zaten senin.</p></div>';
  else{const P=SITE[x];h=`<div class="tx"><p>${P.metin}</p><p class="note">${P.muh} seninle dövüşecek. Yenilirsen can kaybedersin; bir gün sonra yine deneyebilirsin. Canın ${Math.round(S.can??100)}.</p></div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="parca" data-g="${x}" ${!mes&&(S.can??100)>30?'':'disabled'}>⚔ ${P.muh} ile dövüş<small>${P.ik} ${P.ad}</small></button>${altBtn(x,mes)}</div>`;}}
 else if(s.asama===3){const ok=(CITY_EK[c].b||1)>=2;h=`<div class="tx"><p>Üç parça çantanda titriyor: ağız, kabza ve alev mührü. Kılıcı birleştirmek için büyük bir demirhane ve usta bir el gerek.</p>${ok?'':'<p class="note">Bu şehir küçük; büyük bir şehrin demirhanesine git.</p>'}</div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="demir" ${ok&&S.para>=400&&!mes?'':'disabled'}>🔨 Kılıcı demirle<small>400 akçe</small></button></div>`;}
 else if(s.asama===4){const O=S.hizmet&&S.hizmet.tur!=='parali'?sahipOf(S.hizmet.lord):null,own=!!S.devlet&&mulkler().length>=3,dip=kuller().filter(k=>krlSehirSay(k)>0&&diplo(k).ittifak).length>=2,ok=(own||dip||(O&&O!=='oyuncu'))&&!mes;
  h=`<div class="tx"><p>Külhan Bey’in kılıcı elinde. Haritada hakkını ilan etmeye hazırsın.</p><p class="note">${own?`Kendi devletin var (güç ${guc()}). Güçlü devletler sana boyun eğer, zayıf kalanlar savaş açar. Bu geri dönüşü olmayan bir adım.`:O&&O!=='oyuncu'?`${KUL_AD[O]} devletinin vasalısın. Mirasını onun adına ilan edersin; ${KUL_AD[O]} ordusu senin hakkın için savaşa çıkar.`:(dip?'🕊 İki devletle ittifakın var: savaşsız, elçilerle hakkını ilan edebilirsin. İttifaktakiler tanır, diğerleri tarafsız kalır.':'Savaşsız yol: en az iki devletle ittifak kur (Diplomasi › ittifak, ikram, borç). Ya da bir devletin vasalı ol, ya da üç şehirle kendi devletini kur.')}</p></div><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="hak" ${ok?'':'disabled'}>👑 Mirasını ilan et</button></div>`;}
 else h='<div class="tx"><p>Külhan Bey’in mirası artık yerini buldu.</p></div>';
 return h+listeHTML();}
/* -------- eylemler -------- */
const _G=()=>{try{return window.DONEM.al().gorev;}catch(e){return null;}};
const _P=(k,o0)=>{const o=()=>{const g=_G();return (g&&g[k])||o0;};return new Proxy({},{get:(t,p)=>o()[p],has:(t,p)=>p in o(),ownKeys:()=>Reflect.ownKeys(o()),getOwnPropertyDescriptor:(t,p)=>p in o()?{enumerable:true,configurable:true,value:o()[p]}:undefined});};
const SITE=_P('SITE',SITE0),LORE=_P('LORE',LORE0),SEAT=_P('SEAT',SEAT0);
const ALT0={
 bati:{ad:'🕵 Söylentiyi izle, nöbetçiyi atlat',kos:'İz sürme 60 · 300 akçe',ok:()=>(S.beceri.izsurme||0)>=60&&S.para>=300,bedel:()=>300,m:'Bir rahipten mahzenin gizli girişini öğrendin. Nöbetçi uyurken parçayı sessizce aldın.'},
 kuzey:{ad:'💰 Tüccar loncasından satın al',kos:'İltizam/borç ağın varsa 1800, yoksa 3500 akçe',ok:()=>S.para>=ag()?1800:3500,bedel:()=>ag()?1800:3500,m:'Lonca kabzayı tapu senediyle elden çıkardı. Ağın sayesinde fiyat düştü.'},
 dogu:{ad:'🤝 Elçi yolu: ittifak hediyesi',kos:'Bir devletle ittifak ya da vasallik · nam Tanınan',ok:()=>nam()>=1&&kuller().some(k=>{const X=diplo(k);return X.ittifak||X.vasal;}),bedel:()=>0,m:'Müttefikin elçisi, mührü senin adına İsfahan’dan getirttirdi. Savaşmadan parça elinde.'}};
const ALT=_P('ALT',ALT0);
window.__g1550={ad:'Külhan Bey’in mirası',kisi:'Külhan Bey',SITE:SITE0,LORE:LORE0,SEAT:SEAT0,ALT:ALT0,teklif:TEKLIF0};
function ag(){return (S.iltizam||[]).length>0||(S.alacak||[]).length>0;}
function altOk(x){const A=ALT[x];if(!A)return false;if(x==='kuzey')return S.para>=A.bedel();return A.ok();}
function altBtn(x,mes){const A=ALT[x];if(!A)return '';return `<button class="chip" data-a="krl" data-t="v88" data-k="parcaAlt" data-g="${x}" ${!mes&&altOk(x)?'':'disabled'}>${A.ad}<small>${A.kos}</small></button>`;}
function islem(d){const s=V();const k=d.k;
 if(k==='kabul')return kabulEt();
 if(k==='red'){if(!s)return null;s.red=S.gun;gunlukYaz('Rüyadaki adamın isteğini şimdilik geri çevirdin.');return 'Kendi yolundan yürümeye karar verdin. Rüyanın sırrı evindeki Defter’de seni bekler.';}
 if(!s||!s.kabul)return null;
 if(k==='sor'){const X=d.g,kk=kuller().includes(X)?X:null;if(!kk||s.asama!==1||ogrendi(kk)||seatOf(kk)!==S.sehir||diplo(kk).d==='savas')return null;
  if(nam()<1){if(S.para<150)return null;S.para-=150;}
  s.bilgi[kk]=S.gun;itibarEkle(10);kazan('siyaset',10);gunlukYaz(`🗝 ${hukumdar(kk)} Külhan Bey hakkında konuştu.`);const m=`${hukumdar(kk)}: ${LORE[kk]}`;ilerle();return m;}
 if(k==='parcaAlt'){const x=d.g,P=SITE[x],A=ALT[x];if(!P||!A||s.asama!==2||s.parca[x]||P.c!==S.sehir||S.aktif||!altOk(x))return null;S.para-=A.bedel();s.parca[x]=S.gun;itibarEkle(25);kazan('siyaset',15);gunlukYaz(`${P.ik} ${P.ad} bulundu (savaşsız).`);const m=`${P.ik} ${A.m}`;ilerle();return m;}
 if(k==='parca'){const x=d.g,P=SITE[x];if(!P||s.asama!==2||s.parca[x]||SITE[x].c!==S.sehir||(S.can??100)<=30)return null;
  duelloBaslat({tip:'varis',ad:P.muh,hasar:P.hasar,sure:P.sure,ek:P.ek,site:x});return undefined;}
 if(k==='demir'){if(s.asama!==3||S.para<400||(CITY_EK[S.sehir].b||1)<2)return null;S.para-=400;
  const w={t:'pala',q:100,ozel:'kulkaan'};if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;s.asama=4;s.kilic=S.gun;itibarEkle(60);kazan('dovus',30);
  gunlukYaz('⚔ Külhan Bey’in kılıcını demirledin.');return '🔨 Usta üç parçayı kızgın ateşte birleştirdi. Kılıç kendiliğinden ışıldadı. Külhan Bey’in Kılıcı şimdi elinde ve kuşanmış durumda.';}
 if(k==='hak')return hakIddia();
 return null;}
function hakIddia(){const s=V();if(s.asama!==4||S.aktif)return null;const O=S.hizmet&&S.hizmet.tur!=='parali'?sahipOf(S.hizmet.lord):null,own=!!S.devlet&&mulkler().length>=3,dipL=kuller().filter(k=>krlSehirSay(k)>0&&diplo(k).ittifak);
 if(!own&&!(O&&O!=='oyuncu')&&dipL.length<2)return null;
 if(!own&&!(O&&O!=='oyuncu')){const sat=[];dipL.forEach(k=>{const X=diplo(k);X.il=clamp(X.il+30,-100,100);sat.push('🤝 '+KUL_AD[k]+' müttefik olarak mirasını tanıdı.');});kuller().forEach(k=>{if(dipL.includes(k)||krlSehirSay(k)<=0)return;const X=diplo(k);X.il=clamp(X.il+8,-100,100);});itibarEkle(450);S.para+=800;sat.push('🕊 Savaşsız, yalnız elçi ve ittifakla hakkını kabul ettirdin.');s.asama=5;s.bitti=S.gun;s.sonuc=sat;sat.forEach(x=>{gunlukYaz(x);});S.hikayeKart={varis:'son',baslik:'The Last Heir · Barışçıl Varis',satir:['Rüya sessiz; Külhan Bey elini kılıca koymuş.','“Kılıçsız da hükmedilirmiş, evlat.”',...sat.slice(0,4)],odul:'Ödül: itibar +450, 800 akçe.',dugme:'Hükmet'};return 'Mirasını savaşsız, ittifaklarla ilan ettin.';}
 const sat=[];let ozet;
 if(own){const P=guc();let boyun=0,savas=0;
  kuller().forEach(k=>{if(krlSehirSay(k)<=0)return;const X=diplo(k),n=krlSehirSay(k);
   if(X.ittifak){X.il=clamp(X.il+25,-100,100);sat.push(`🤝 ${KUL_AD[k]} müttefik olarak mirasını tanıdı.`);return;}
   if(P>=gucK(k)){X.d='baris';X.vasal=true;X.haraci=60+n*12;X.haraciBit=S.gun+9999;X.il=clamp(X.il+20,-100,100);boyun++;sat.push(`🏳 ${KUL_AD[k]} hükümdarı elçi gönderdi, mirasını tanıdı ve vasalın oldu (haftada ${X.haraci} akçe haraç).`);const cb=sehirBirak(k);if(cb)sat.push(`🏰 ${KUL_AD[k]}, barış armağanı olarak ${CITIES[cb].ad} şehrini sana bıraktı.`);}
   else{X.d='savas';X.bas=S.gun;X.skor=0;X.il=clamp(X.il-30,-100,100);X.haraci=0;X.ateskeBit=0;savas++;sat.push(`⚔ ${KUL_AD[k]} iddiasını tanımadı ve sana savaş ilan etti.`);}});
  try{const K=krl();Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));}catch(e){}
  itibarEkle(500);ozet=`Külhan Bey’in kılıcını kaldırıp mirasını ilan ettin. ${boyun} devlet boyun eğdi, ${savas} devlet savaş açtı.`;}
 else{const R=kuller().filter(k=>k!==O&&krlSehirSay(k)>0).sort((a,b)=>krlSehirSay(b)-krlSehirSay(a))[0];
  s.sefer=R?{o:O,r:R,kalan:Math.min(3,Math.max(1,krlSehirSay(R)-1)),son:S.gun}:null;
  S.lordIliski[S.hizmet.lord]=100;itibarEkle(400);S.para+=1500;
  sat.push(`📣 ${KUL_AD[O]} hükümdarı, Külhan Bey’in varisi adına bayrak açtı.`);if(R)sat.push(`⚔ ${KUL_AD[O]} ordusu ${KUL_AD[R]} üzerine yürüyor; üç hafta içinde sınır şehirleri el değiştirecek.`);
  if(R&&orduSay()>=20){savasBaslat({ad:KUL_AD[R]+' öncü ordusu',sayi:Math.max(30,Math.round(orduSay()*0.9))});S.savas.varis=true;sat.push('🗡 Miras sancağı altında ordunu kendin sahaya sürdün; öncü orduyla karşılaşacaksın.');}
  ozet=`Külhan Bey’in mirasını ${KUL_AD[O]} adına ilan ettin. Hükümdar ordusunu senin hakkın için seferber etti.`;}
 s.asama=5;s.bitti=S.gun;s.sonuc=sat;sat.forEach(x=>{gunlukYaz(x);});
 S.hikayeKart={varis:'son',baslik:'The Last Heir · Son Varis',satir:['Rüya bu kez sessiz. Külhan Bey taht salonunda tek başına; elini kılıca koymuş.','“Gördüğüm şey bu. Bitti, evlat. Haritada adım yeniden anılıyor.”',...sat.slice(0,4)],odul:'Ödül: itibar +'+(own?500:400)+(own?'':', 1500 akçe')+'.',dugme:'Hükmetmeye devam et'};
 return ozet;}
/* -------- günlük: vasal seferi -------- */
function seferAdim(f){const hedef=Object.keys(CITIES).filter(c=>sahipOf(c)===f.r);if(hedef.length<=1||f.kalan<=0)return false;
 const mer=seatOf(f.o)||Object.keys(CITIES).find(c=>sahipOf(c)===f.o);let b=hedef[0];if(mer)hedef.forEach(c=>{if(hamGun(c,mer)<hamGun(b,mer))b=c;});
 S.sahip=S.sahip||{};S.sahip[b]=f.o;f.kalan--;const m=`⚔ ${KUL_AD[f.o]} ordusu ${CITIES[b].ad} şehrini ${KUL_AD[f.r]}’dan aldı: Külhan Bey’in mirası uğruna.`;gunlukYaz(m);toast(m.slice(0,70));try{akisEkle(m,'dunya');}catch(e){}return true;}
function gunluk(){const s=V();if(!s||!s.sefer)return;const f=s.sefer;if(S.gun-f.son<6)return;f.son=S.gun;
 if(!seferAdim(f)||f.kalan<=0){gunlukYaz('🏁 Sefer tamamlandı; hükümdar sana tımar ve şeref sözü verdi.');s.sefer=null;}}
/* boyun eğen devlet sınır şehrini bırakır */
function sehirBirak(k){if(krlSehirSay(k)<3)return null;const mine=mulkler();if(!mine.length)return null;let b=null,bm=99;Object.keys(CITIES).forEach(c=>{if(sahipOf(c)!==k)return;const m=Math.min(...mine.map(x=>hamGun(c,x)));if(m<bm){bm=m;b=c;}});if(!b)return null;
 const eski=k;S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip[b]='oyuncu';S.mulk[b]={garnizon:30,vergi:'orta',huzur:50,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[b].lord};S.lordIliski[b]=100;try{lordUygula();}catch(e){}return b;}
/* -------- düello sonucu -------- */
function dSon(z,d){const s=V(),P=SITE[d.site];
 if(z){s.parca[d.site]=S.gun;itibarEkle(40);kazan('dovus',22);gunlukYaz(`${P.ik} ${P.ad} bulundu.`);const m=`${P.ik} ${P.muh} yere serildi. ${P.son}`;ilerle();return m;}
 S.can=Math.max(5,(S.can??100)-20);kazan('dovus',6);return `${P.muh} seni geri püskürttü; can −20. Hazır olduğunda yeniden dene.`;}
const _db=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='varis'){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=dSon(z,d);d.chg=fark(p);return;}return _db.apply(this,arguments);};
const _sb=savasBitir;savasBitir=function(z){const r=_sb.apply(this,arguments);try{const sv=S.savas,s=V();if(sv&&sv.varis&&s){const f=s.sefer;
  if(z==='zafer'){itibarEkle(300);S.para+=800;if(f&&f.kalan>0)seferAdim(f);sv.kayit.push('🏅 Miras sancağı altındaki zaferin hükümdarın seferini hızlandırdı: +300 itibar, +800 akçe; bir şehir daha düştü.');gunlukYaz('🏅 Miras savaşında öncü orduyu yendin.');}
  else if(f){f.kalan=Math.max(0,f.kalan-1);sv.kayit.push('Yenilgin hükümdarın seferini yavaşlattı.');}}}catch(e){if(window.console)console.error('v88 sb',e);}return r;};
/* -------- bağlantılar -------- */
BINALAR.push({k:'varis',ad:'Külhan Bey’in izi',i:'🗝',sahne:'divan'});
PANEL_YAP.varis=()=>varisHTML();
SEHIR_EK.push(c=>{const t=tileBilgi();return t?`<button class="tile" data-b="varis" ${S.aktif?'disabled':''}><span class="ti">🗝</span><b>${t.ad}</b><small>${t.alt}</small></button>`:'';});
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset&&b.dataset.t==='v88'){const d=b.dataset;const p0=snap();let m;
  if(d.k==='kabul'||d.k==='red'){S.hikayeKart=null;m=islem(d);}else m=islem(d);
  if(m===undefined){kaydet();render();return true;}if(m!==null){S.son={metin:m,chg:fark(p0)};toast(String(m).slice(0,90));}kaydet();render();return true;}return _kt(a,b);};
const _hk=hikayeKartHTML;hikayeKartHTML=function(){let h=_hk.apply(this,arguments);const K=S.hikayeKart;if(K&&K.varis){h=h.replace('Yaşlı bilge<small>rüyalarda gelen</small>',KAN+'<small>eski hükümdar</small>');h=h.replace(/<p class="note">🎯 Yeni hedef:[\s\S]*?<\/p>/,'');
  if(K.varis==='teklif')h=h.replace(/<div class="chips">[\s\S]*?<\/div>/,`<div class="chips"><button class="go" data-a="krl" data-t="v88" data-k="kabul">⚔ Varisliği kabul et</button><button class="chip" data-a="krl" data-t="v88" data-k="red">Kendi yolumdan giderim<small>Sonra evindeki Defter’den fikrini değiştirebilirsin.</small></button></div>`);}return h;};
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){
  if(!S.varis&&S.hikayeAcildi&&S.intikam&&S.intikam.bitti){if(S.varisT==null)S.varisT=S.gun;if(S.gun-S.varisT>=4&&sakinMi())teklif();}
  gunluk();const s=V();if(s&&s.kabul&&!s.bitti)ilerle();}}catch(e){if(window.console)console.error('v88 gun',e);}return r;};
const _sa=silahAd;silahAd=function(w){if(w&&w.ozel==='kulkaan')return '⚔ Külhan Bey’in Kılıcı (kalite 100)';return _sa.apply(this,arguments);};
const _ah=aktifHedef;aktifHedef=function(){const b=_ah.apply(this,arguments);const s=V();if(!s||!s.kabul||s.bitti)return b;if(b&&b.i==='🗡')return b;
  if(s.asama===1){const k=kalanK();return {i:'🗝',m:'Külhan Bey’in izi: '+k.length+' hükümdarla daha konuş',ip:'Hükümdarın şehrine git; şehirde “Külhan Bey’in izi” kutusuna dokun.'};}
  if(s.asama===2){const x=Object.keys(SITE).filter(z=>!s.parca[z]);return {i:'🗝',m:'Kılıç parçaları: '+x.map(z=>CITIES[SITE[z].c].ad).join(', '),ip:'Şehirde “Bey’in parçası” kutusuna dokun.'};}
  if(s.asama===3)return {i:'🔨',m:'Kılıcı büyük bir şehirde demirle',ip:'400 akçe.'};
  if(s.asama===4)return {i:'👑',m:'Mirasını ilan et',ip:'Vasalsan hükümdarın adına; devletin varsa kendi adına.'};return b;};
const _rh=rehberHTML;rehberHTML=function(){let h=_rh.apply(this,arguments);try{const s=V();
  if(s&&s.kabul){h+=`<h4>🗝 The Last Heir · Külhan Bey’in mirası</h4>`+(s.bitti?`<p class="note">Tamamlandı. ${(s.sonuc||[]).join(' ')}</p>`:'')+listeHTML();}
  else if(s&&!s.kabul)h+=`<h4>🗝 Rüyanın sırrı</h4><p class="note">Rüyandaki yaşlı adamın Külhan Bey adlı eski bir hükümdar olduğunu ve senin onun torunu olduğunu öğrenebilirsin. İsteğe bağlı bir görev; kabul etmeden de oynayabilirsin.</p><div class="chips"><button class="chip" data-a="krl" data-t="v88" data-k="kabul">⚔ Varisliği kabul et</button></div>`;}catch(e){}return h;};
window.__v88={teklif,islem,ilerle};
})();