/* ================= ADIM 47: denge, ipuçları, çeşitlilik, vuruş hissi ================= */
savasNiyetDogruluk=function(){return Math.min(0.85,0.5+S.beceri.taktik/1000*0.9+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.05:0)+(S.savas&&S.savas.ogr?1:0));};
/* kitap: kıtlık ama ipucu */
sahafKitaplari=function(c,gun){const kul=SEHIR_KULTUR(c),d=Math.floor((gun==null?S.gun:gun)/75);return Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].kul.includes(kul)&&hsh(c+k+d)%100<(KITAPLAR[k].f>=700?20:34)).slice(0,2);};
function kitapIpucu(){S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];let en=null;
 komsular(S.sehir).concat(Object.keys(CITIES).filter(c=>c!==S.sehir&&gunSayisi(S.sehir,c)<=8)).forEach(c=>{if(c===S.sehir)return;const L=sahafKitaplari(c).filter(k=>!S.kitaplar.includes(k)&&!S.okunan.includes(k));if(L.length){const g=gunSayisi(S.sehir,c);if(!en||g<en.g)en={c,k:L[0],g};}});
 return en?`<p class="note">🗣 Sahaf fısıldadı: ${ekle(CITIES[en.c].ad,'de')} bir tüccarın elinde <b>${KITAPLAR[en.k].ad}</b> varmış (${en.g} gün yol).</p>`:'';}
const _sahafHTML=sahafHTML;sahafHTML=function(){return _sahafHTML()+kitapIpucu();};
/* huzurda yeni soru tipleri */
const _huzurSoru=huzurSoru;
huzurSoru=function(c){const r=Math.random();
 if(r<0.25){const L=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='yemek'||MALLAR[g].kat==='ham'||MALLAR[g].kat==='mamul').map(g=>[g,fiyat(c,g)/MALLAR[g].b]).sort((a,b)=>a[1]-b[1]);
  const d=L[0][0],y=L.slice(-8).map(x=>x[0]).sort(()=>Math.random()-0.5).slice(0,2);
  return {c,tip:'pahali',soru:'"Tüccarlar çarşıdan mal taşıyor. Söyle, bugün hangi malı en ucuza bulursun?"',sec:[{m:`${MALLAR[d].ad} en ucuzu.`,d:true},...y.map(g=>({m:`${MALLAR[g].ad} en ucuzu.`,d:false}))].sort(()=>Math.random()-0.5)};}
 if(r<0.45&&(S.tarihDone||[]).length){const T=TARIH[S.tarihDone[S.tarihDone.length-1]];const yan=TARIH.filter(x=>x!==T).sort(()=>Math.random()-0.5).slice(0,2);const kes=t=>t.m.split(';')[0].slice(0,90);
  return {c,tip:'dunya',soru:'"Dünyada son günlerde büyük bir haber duydun mu?"',sec:[{m:kes(T),d:true},...yan.map(t=>({m:kes(t),d:false}))].sort(()=>Math.random()-0.5)};}
 return _huzurSoru(c);};
/* şahsiyetler: çeşitli diyalog, kurgusal olanlar işaretli */
(function(){const YEREL=['Gıyâseddin Ustası','Mirza Ipekçi','Hasan Reis','Kefeli Hacı Hüseyin','Bayram Han','İskender Paşa','Kazan Molla','Yaroslavl Tüccarı','Poznan Kuyumcusu','Danzig Patriği','Kudüs Kustosu','Smolensk Voyvodası','Perekop Kapıcıbaşısı','Ryazan Sınır Voyvodası','Azak Beyi','Zara Podestà\'sı','Mevlevî Postnişini','Erdebil Dergâh Şeyhi','Hacıtarhan Hanı','Smolensk Voyvodası'];
 const SOR={zanaat:['Bir işi ustalıkla bitirmenin sırrı nedir?','Çırağınız olabilir miyim, bir gün dirseğe kadar ter dökeyim.'],bilgi:['Okuduğunuz en tuhaf bilgi hangisiydi?','Bana bir şey öğretin, karşılığında ağırlığınca sadakat.'],siyaset:['Bu şehir nasıl ayakta duruyor, sizce?','Güçlülerle nasıl geçinirsiniz?'],hitabet:['Dinleyeni nasıl ikna edersiniz?','Bana bir söz öğretin ki sözüm geçsin.'],taktik:['Bir savaşı kazanmak mı zor, kaybetmemek mi?','Pusuyu nasıl fark edersiniz?'],ticaret:['Bu şehirde kâr nerede, zarar nerede?','Pazarın kuralını bir cümlede söyler misiniz?'],izsurme:['Bir izi nasıl okursunuz?','Bozkırda kaybolmamanın yolu nedir?'],binicilik:['Bir at nasıl dost olur?','Uzun yolda atınızı nasıl korursunuz?']};
 const CEV=['uzun uzun anlattı; bir iki cümlesi aklına kazındı.','önce susup düşündü, sonra bir anısını anlattı.','gülümsedi ve elini omzuna koydu: "Doğru soruyu sordun."','gözlerini kıstı: "Bunu ilk soran sensin."'];
 SAHISLAR.forEach(P=>{if(!/_sahis$/.test(P.id))return;const b=Object.keys(P.sec[0].e.beceri)[0],q=SOR[b]||SOR.bilgi;const h=hsh(P.id);
  if(YEREL.includes(P.ad)&&!/kurgusal/.test(P.unvan))P.unvan+=' (dönemin tipik bir figürü)';
  P.sec[0].m=q[h%2];P.sec[0].o=`${P.ad} ${CEV[h%4]} ${P.sec[0].o.split('. ').pop()}`;
  P.sec[1].m=`Yolculuktan bahsettim; ${q[(h+1)%2].toLocaleLowerCase('tr')}`;});
})();
/* tarihî şahısların kişiye özel sohbetleri (anlatıcı sesiyle, uydurma alıntı yok) */
(function(){const SON={zanaat:'Ustalık sırlarını öğrendin.',bilgi:'Bilgi dağarcığın genişledi.',siyaset:'Devlet işlerinin derinliğini kavradın.',hitabet:'Sözün gücünü yeniden keşfettin.',taktik:'Meydanı yeni bir gözle okudun.',ticaret:'Pazarın ince hesabını anladın.',izsurme:'Bozkırın ve yolun dilini öğrendin.',binicilik:'Atın ruhunu anladın.'};const OZEL={
 edirne:['Selimiye\'nin kubbesi nasıl ayakta duruyor?','Kubbenin sekiz büyük ayağa oturduğunu, yükün duvarlara değil ayaklara bindirildiğini anlattı. Ustası Sinan\'ın planını taş taş nasıl uyguladığını gösterirken gözleri parladı.'],
 selanik:['Selanik\'in cemaati nasıl bu kadar canlı?','Sürgünle gelen ailelerin dokuma atölyeleri, matbaalar ve ilim meclisleriyle şehri nasıl bir ticaret ve bilgi limanına çevirdiğini anlattı.'],
 belgrad:['Rumeli\'yi nasıl yönetirsiniz?','Yol, kale ve vergi işlerinin birbirine bağlı olduğunu anlattı: adaletle toplanan vergi orduyu doyurur, doyan ordu da sınırı korur.'],
 bursa:['Nefsimi nasıl terbiye ederim?','Sakin bir sesle gösterişin bir yük olduğunu, az ama sürekli çalışmanın kalbi yatıştırdığını anlattı. Sana bir kâse sıcak çorba ikram etti.'],
 izmir:['Akdeniz\'de usta kaptan olmanın sırrı nedir?','Rüzgârı, akıntıyı ve düşmanın rotasını okumayı anlattı; baskından önce limanları tek tek bilmenin gemiden daha değerli olduğunu söyledi.'],
 ankara:['Bu yaşta bu kadar bilgiyi nereden edindiniz?','Gençliğinde medrese medrese gezdiğini, bilginin hizmete dönüşmedikçe boş bir yük olduğunu anlattı.'],
 konya:['Sema neyi anlatır?','Bir elin göğe, öbürünün yere dönük olduğunu; alınanı paylaşmanın, dönerken merkezde sabit kalmanın örneğini anlattı.'],
 halep:['Halep\'in tarihini anlatır mısınız?','Şehrin Hitit\'ten Memlûk\'e uzanan katmanlarını, kalenin ve kapalı çarşının nasıl büyüdüğünü hanların hikâyesiyle anlattı.'],
 sam:['Gözlemevi ne işe yarar?','Yıldız cetvelleri, saat ve takvim hesabının yolculara ve ibadete nasıl hizmet ettiğini; mekanik saat tasarımlarını anlattı.'],
 kudus:['Hacıları nasıl ağırlıyorsunuz?','Konaklama, tercüman ve yol güvenliği işlerini; Osmanlı fermanlarının ziyaretçilere nasıl bir güvence sağladığını anlattı.'],
 erzurum:['Doğu sınırı nasıl savunulur?','Kalelere erzak, geçitlere gözcü yerleştirmeyi, kışın kar basan yolları hesaba katmanın savaştan önce gelen iş olduğunu anlattı.'],
 trabzon:['Karadeniz\'de ticaret nasıl yürür?','Kıyıdan kıyıya seyri, fırtına mevsimini ve Kefe-Trabzon hattında fındık, bal ve demir ticaretini anlattı.'],
 sofya:['Dervişlerin yolu nedir?','Halka hizmeti, sabrı ve tekke sofrasında herkesin payını anlattı; kapısının her yolcuya açık olduğunu söyledi.'],
 kefe:['Kefe pazarında en değerli mal nedir?','Buğday, tuz, balık ve kürkün kervan yollarının ucunda nasıl el değiştirdiğini, fiyatın limana gelen gemiye göre oynadığını anlattı.'],
 azak:['Bozkır akınlarından nasıl korunuyorsunuz?','Nehir kıyısında gözcü kuleleri, hızlı kayıklar ve sınır köylerinin dönüşümlü nöbetini anlattı.'],
 budin:['Budin sınırı nasıl işliyor?','Habsburg sınırındaki küçük çatışmaları, maaşı geciken garnizonların moralini ve Tuna kayıklarının ikmaldeki yerini anlattı.'],
 zara:['Venedik Dalmaçya\'yı nasıl elinde tutuyor?','Donanmayı, tuz ve kereste ticaretini, liman gümrüklerinin hazineye nasıl yük olmadan kazandırdığını anlattı.'],
 kandiye:['İkon yapmanın inceliği nedir?','Altın zemin üstüne sabırla katman katman boya sürmeyi; Bizans geleneğinin Venedik renkleriyle nasıl buluştuğunu anlattı.'],
 prag:['Servetinizi nasıl hayra çeviriyorsunuz?','Mahallede sokak döşetmeyi, hastane ve sinagog yaptırmayı, borç verirken adil davranmayı anlattı.'],
 novgorod:['Novgorod eskiden nasıl özgürdü?','Şehrin eski halk meclisini ve Hansa ile ticaretini, Moskova\'nın şehri nasıl dizginlediğini yüksek sesle değil içini çekerek anlattı.'],
 smolensk:['Litvanya sınırı nasıl?','Ahşap palisatları, kale burçlarını ve kış yollarında devriye düzenini anlattı.'],
 orkapi:['Kırım\'a giriş nasıl denetlenir?','Dar kara boğazını kapatan hendek ve surdan, tuz kervanlarının geçiş vergisinden söz etti.'],
 tebriz:['Safevî minyatürünün sırrı nedir?','İnce kıl fırçaları, altın yaldızı ve şiirle resmin birbirini tamamlamasını anlattı.'],
 kazvin:['Safevî devletini ayakta tutan nedir?','Kızılbaş boyları ile divan bürokrasisi arasındaki dengeyi ve Osmanlı\'yla yapılan barışın ülkeye nefes aldırdığını anlattı.'],
 isfahan:['Halı dokumanın inceliği nedir?','Düğüm sıklığını, ipek çözgüyü ve desenin kâğıttan tezgâha nasıl aktarıldığını anlattı.'],
 erdebil:['Ocağın gücü nereden gelir?','Müritlerin bağlılığından, dergâhın vakıf gelirinden ve yolcuya açık sofradan söz etti.'],
 hemedan:['Kızılbaş süvarisi neden güçlüdür?','Hızı, mızrağı ve boy bağlılığını anlattı; atını bir silah gibi değil akraba gibi bakmayı öğütledi.'],
 resht:['Gilan ipeği neden değerli?','Hazar kıyısının nemini, dut bahçelerini ve ipeğin Venedik\'e uzanan yolunu anlattı.'],
 napoli:['Tabiat sırları kitabınızda ne var?','Ayna ve mercek denemelerini, bitki ile hayvan gözlemlerini; merakın sınır tanımadığını anlattı.'],
 lyon:['Şiir yazarken ne hissedersiniz?','Sone biçimini, aşkı ve özgür düşünceyi; Lyon salonlarında okunan şiirlerin nasıl dolaştığını anlattı.'],
 varsova:['Lehçe şiir nasıl doğdu?','Latince yerine kendi dilinde yazmanın cesaretini, mersiyelerinde yası nasıl dile getirdiğini anlattı.'],
 lviv:['Matbaa nasıl çalışır?','Kurşun harf dökümünü, mürekkebi, sayfa dizmeyi ve ilk Slavca kitapların nasıl basıldığını anlattı.'],
 kazan:['Fetihten sonra Kazan nasıl?','Medresenin, Tatar âlimlerin ve Moskova\'nın değişen şehir düzeninin hikâyesini anlattı.'],
 nijni:['Tuz ticareti nasıl zenginleştirir?','Tuz kuyularını, Ural ötesine uzanan kürk yolunu ve nehir ulaşımının payını anlattı.'],
 yaroslavl:['Volga yolunda ne taşırsınız?','Kürk, bal, mum ve hububatı; nehir seferinin güvenlikle nasıl birbirine bağlı olduğunu anlattı.'],
 pskov:['Manastır hayatı nasıl?','Kayalara oyulmuş mağaraları, ağır surları ve ibadetle nöbetin iç içe geçişini anlattı.'],
 ryazan:['Akıncılara karşı ne yapıyorsunuz?','Gözcü hattını, kervan korumayı ve sınır köylerinin düzenini anlattı.'],
 vologda:['Moskova Şirketi neden Rusya yolunu açtı?','Beyaz Deniz limanını, kürk ve mum ticaretini, Hazar\'a yaptığı uzun yolculuğu anlattı.'],
 hacitarhan:['Astrahan\'ın önemi nedir?','Volga ağzındaki ticareti ve Hazar\'a açılan kapı olmanın getirdiği avantajı anlattı.'],
 saraycik:['Nogay atlıları nasıl savaşır?','Sürülerle birlikte konup göçmeyi, yay ve at üstünde hareketliliği anlattı.'],
 wilno:['Litvanya\'nın gücü nereden gelir?','Geniş toprakları, Wilno\'daki matbaayı ve Reform tartışmalarının meclislerde nasıl yankılandığını anlattı.'],
 kiev:['Ortodoks eğitimi nasıl sürüyor?','Ostrog akademisini ve Slavca kitap basımı için verdiği emeği anlattı.'],
 minsk:['Kitap yayıncılığı nasıl bir iş?','Reform fikirlerinin yerel dilde kitaplarla nasıl yayıldığını anlattı.'],
 danzig:['Hansa ticareti nasıl işler?','Buğday, kereste ve Baltık gemilerinin takvimini, lonca kurallarını anlattı.'],
 poznan:['Altın işçiliğinin sırrı nedir?','Tel çekmeyi, granülasyonu ve kilise eşyalarının nasıl yapıldığını anlattı.'],
 konigsberg:['Dükalığa geçiş nasıl oldu?','Düzenin Lutherci dükalığa dönüştüğünü, Polonya Kralı\'na bağlılık yeminini sakin bir sesle anlattı.'],
 riga:['Livonya\'nın sonu nasıl geldi?','Moskova baskısını, düzenin dağılışını ve Kurland dükalığına geçişi hüzünle anlattı.']};
 SAHISLAR.forEach(P=>{if(!/_sahis$/.test(P.id))return;const x=OZEL[P.id.replace('_sahis','')];if(!x)return;const b=Object.keys(P.sec[0].e.beceri)[0],son=SON[b]||SON.bilgi;P.sec[0].m=x[0];P.sec[0].o=`${x[1]} ${son}`;
  P.sec[1].m='Hatırını sormaya geldim; küçük bir hediye getirdim. (80 akçe)';});
})();
/* harita: telefonda okunur etiket */
/* vuruş hissi: titreşim ve ses */
let _AC=null;function ses(f,s,v){try{if(CFG&&CFG.ses===false)return;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();const o=_AC.createOscillator(),g=_AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,_AC.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*0.4),_AC.currentTime+s);g.gain.setValueAtTime(v||0.12,_AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,_AC.currentTime+s);o.connect(g).connect(_AC.destination);o.start();o.stop(_AC.currentTime+s);}catch(e){}}
function hapIos(n){try{if(!document.body)return;const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;left:-99px;top:-99px;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.body.appendChild(l);l.click();for(let k=1;k<n;k++)setTimeout(()=>{try{l.click();}catch(e){}},k*80);setTimeout(()=>{try{l.remove();}catch(e){}},n*80+200);}catch(e){}}
function titre(p){try{if(CFG&&CFG.tit===false)return;if(navigator.vibrate){navigator.vibrate(p);return;}hapIos(Array.isArray(p)?Math.ceil(p.length/2):1);}catch(e){}}
const _dc=duelloCevap;duelloCevap=function(c){const r=_dc(c);try{const d=S&&S.duello,a=d&&d.anim;if(a){if(a.t==='yedi'){titre([45,30,45]);ses(110,0.18,0.16);}else if(a.t==='vur'){titre(28);ses(260,0.1,0.12);}else if(a.t==='blok'){titre(15);ses(520,0.08,0.08);}else if(a.t==='takas'){titre([30,20,30]);ses(180,0.14,0.14);}}}catch(e){}return r;};
const _se2=savasEmir2;savasEmir2=function(k){const r=_se2(k);try{const o=S.savas&&S.savas.son;if(o){titre(o.kotu?[60,40,60]:o.iyi?[30,20,60]:30);ses(o.kotu?90:o.iyi?300:180,0.2,0.14);}}catch(e){}return r;};
const _oa=okAt;okAt=function(p){const o=S.savas&&S.savas.dusman.sayi;_oa(p);try{if(S.savas&&S.savas.dusman.sayi<o){titre(30);ses(420,0.08,0.1);}else ses(160,0.06,0.05);}catch(e){}};
