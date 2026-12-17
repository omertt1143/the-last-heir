/* ================= ADIM 204: RASTGELE HİKÂYELER + YAN GÖREVLER + EĞİLİM =================
   "Bir yere girdin, bir hikâyeye daldın": mekânlarda ve yolda kısa, seçimli hikâyeler.
   • Her hikâye: durum + 2-4 seçim + somut sonuç (akçe, nam, ilişki, aranma, yorgunluk, asker, bilgi)
   • Bazıları başka şehirde / yolda devam eden bir "kanca" bırakır → Görevler listesine düşer
   • Seçimler karakter eğilimini yazar: Hırs · Sertlik · Cömertlik · Kuşku; eğilimler sonraki hikâyelerde şansı değiştirir
   • Nam ve kıyafete göre insanlar sana farklı davranır
   • Hamam ve eğlence mekânları gizlendi (ana oynanışa katkısız) */
(function(){
if(typeof window==='undefined'||window.__hk204)return;window.__hk204=1;
const O=window.__ol161;if(!O||!O.OLAY)return;
const R=()=>Math.random(),pick=a=>a[Math.floor(R()*a.length)];
const kul=()=>{try{return SEHIR_KULTUR(S.sehir);}catch(e){return 'osm';}};
const P=(tip,seed,ruh)=>({tip,kul:kul(),seed:String(seed),ruh:ruh||'notr'});
const ADE={osm:['Hasan','Murad','Yakub','Rıdvan','Davud','Kasım'],ven:['Marco','Piero','Zorzi','Alvise'],saf:['Bahram','Farhad','Rüstem'],mos:['Ivan','Fyodor','Grigori'],kir:['Canbek','Temir','Aydar'],fra:['Jean','Pierre','Louis'],alm:['Hans','Konrad','Jakob'],leh:['Jan','Piotr','Marek']};
const ADK={osm:['Zeynep','Gülşah','Mihrimah'],ven:['Lucia','Bianca','Chiara'],saf:['Parisa','Şirin'],mos:['Anna','Marfa'],kir:['Aybike','Canike'],fra:['Marie','Isabeau'],alm:['Greta','Anna'],leh:['Zofia','Halina']};
const ad=(c)=>pick((c==='k'?ADK:ADE)[kul()]||(c==='k'?ADK:ADE).osm);
const sehirAd=c=>(CITIES[c]||{}).ad||c;
const ye=n=>{try{return window.ekle(n,'ye');}catch(e){return n+"'e";}};
/* ---- eğilim ---- */
const EG={hirs:['🪙','Hırs'],sert:['🗡','Sertlik'],comert:['🤲','Cömertlik'],kusku:['👁','Kuşku']};
function eg(){S.eg204=S.eg204||{hirs:0,sert:0,comert:0,kusku:0};return S.eg204;}
function egEkle(k,n){const e=eg();e[k]=Math.min(20,(e[k]||0)+(n||1));}
const egB=k=>Math.min(0.25,(eg()[k]||0)*0.02);/* eğilim başına en çok +%25 */
window.__eg204=eg;
/* ---- sosyal tepki: nam + kıyafet ---- */
function gorunus(){let n=0,z=0;try{n=nam();}catch(e){}try{z=zirh();}catch(e){}return n*2+Math.min(6,z/8);}
const tanindi=()=>gorunus()>=6;
/* ---- yardımcılar ---- */
const para=n=>{S.para=Math.max(0,(S.para||0)+n);};
const ara=n=>{S.yeralti=S.yeralti||{};S.yeralti.heat=Math.max(0,Math.min(100,(S.yeralti.heat||0)+n));};
const yor=n=>{try{S.enerji=Math.max(0,Math.min(100,enerji()-n));}catch(e){}};
const lordIl=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,Math.min(100,(S.lordIliski[c]||0)+n));};
const nm=n=>{try{if(n>0)itibarEkle(n);else S.itibar=Math.max(0,S.itibar+n);}catch(e){}};
const kz=(k,n)=>{try{kazan(k,n);}catch(e){}};
const sans=(p,bec,bol)=>R()<Math.min(0.92,p+((S.beceri&&S.beceri[bec])||0)/(bol||900));
const komsu=()=>{try{const L=komsular(S.sehir).filter(c=>CITIES[c]);if(L.length)return pick(L);}catch(e){}const cs=Object.keys(CITIES).filter(c=>c!==S.sehir);return pick(cs);};
/* ---- kancalar (devam eden yan görevler) ---- */
function K(){S.kanca204=S.kanca204||[];S.kanca204=S.kanca204.filter(k=>k.son>=S.gun);return S.kanca204;}
function kancaEkle(o){K().push(Object.assign({id:'k'+S.gun+'_'+Math.floor(R()*1e5),gun:S.gun},o));}
window.__kanca204=()=>K().map(k=>({ik:k.ik||'🪝',b:`Yan görev · ${k.son-S.gun} gün`,m:k.m,ip:k.ip||''}));
const ekle=o=>O.OLAY.push(o),yol=o=>O.YOL.push(o);
const R1=[['🚶 Uzak dur','uzak']];
const uzak=(t)=>({anlat:t||'Bulaşmamaya karar verdin; kalabalığın arasına karıştın.',soz:'(Kimse arkandan seslenmedi.)'});

/* ================= ŞEHİR HİKÂYELERİ ================= */
/* PAZAR · sahte ipek */
ekle({id:'h_sahte',yer:['pazar'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Kumaşçı',v:{a},p:P('tuccar','sh'+a,'mutlu'),
 anlat:`${a} adında bir kumaşçı tezgâhında "Bursa ipeği" diye bir top kumaşı yarı fiyatına satıyor. Elini sürünce anlıyorsun: boyanmış pamuk.`,
 soz:tanindi()?'Efendim, sizin gibi tanınmış birine özel fiyat! Kimseye söylemeyin…':'Kaçırma yiğidim, böylesi bir daha gelmez!',
 sec:[['📢 Halkın önünde ifşa et','ifsa'],['🤫 Sus payı iste','sus'],['💰 Ucuza kapat, başka şehirde sat','al',S.para<60?'60 akçe gerek':''],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='uzak')return uzak();
  if(k==='ifsa'){egEkle('sert');nm(3);kz('hitabet',3);try{halkGonulEkle&&halkGonulEkle(S.sehir,2);}catch(e){}return {anlat:`Bağırdın; kalabalık toplandı. Kumaşı yırtınca içinden pamuk çıktı. Muhtesip ${a}'ı alıp götürdü.`,soz:'Bunu ödeyeceksin! Bu çarşıda bir daha yüzünü görmeyeyim!',ruh:'kizgin',chg:[['👥 Halk sana güveniyor',true]]};}
  if(k==='sus'){egEkle('hirs');const m=Math.round((25+R()*30)*(1+egB('hirs')));para(m);ara(4);return {anlat:`${a} etrafına bakındı, keseni doldurdu.`,soz:'Al şunu, ağzını kapalı tut. Biz aynı yolun yolcusuyuz.',ruh:'korkmus'};}
  if(k==='al'){egEkle('hirs');para(-60);const c=komsu();kancaEkle({ik:'🧵',m:`Sahte kumaşı ${sehirAd(c)} pazarında sat`,ip:'Pazara girince alıcı çıkar.',c,pn:'pazar',ev:'h_sahte2',son:S.gun+60});
   return {anlat:'Topu 60 akçeye kaptın. Şimdi bunu bilmeyen birine satmak lazım.',soz:`Hayırlı olsun! ${sehirAd(c)}'de böyle mala bayılırlar.`,chg:[[`🪝 Yan görev: ${sehirAd(c)} pazarı`,true]]};}
 }});
ekle({id:'h_sahte2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Telaşlı alıcı',kim:'Pazarda',p:P('tuccar','al'+S.gun,'mutlu'),
 anlat:'Bir konağın kâhyası kumaşına gözünü dikti. Hanımının düğün sandığı için "Bursa ipeği" arıyormuş.',soz:'Bu gerçek Bursa ipeği mi? Ödeyeceğim paraya değsin!',
 sec:[['🤥 "Halis Bursa ipeği"','yalan'],['🙂 Doğrusunu söyle, ucuz ver','dogru']]}),
 sec:(k)=>{if(k==='yalan'){if(eg().kusku<3&&R()<0.3){ara(8);nm(-3);return {anlat:'Kâhya kumaşı ışığa tuttu, yüzü karardı. Bağırınca muhtesip geldi; malı ve itibarını kaybettin.',soz:'Dolandırıcı! Herkes duysun!',ruh:'kizgin'};}
  para(180);egEkle('hirs');return {anlat:'Kâhya 180 akçeyi saydı, topu koltuğuna alıp gitti.',soz:'Hanımım çok sevinecek!'};}
  para(70);egEkle('comert');nm(2);return {anlat:'Doğrusunu söyledin. Kâhya güldü, yine de 70 akçeye aldı.',soz:'Dürüst tüccar az bulunur. Konağa yolun düşerse kapımız açık.'};}});

/* HAN · kayıp mektup */
ekle({id:'h_mektup',yer:['han'],w:3,kur:()=>{const c=komsu(),k=ad('k');return {ad:'Hancı',kim:'Tezgâhın ardında',v:{c,k},p:P('tuccar','hc'+S.sehir,'notr'),
 anlat:`Hancı sesini alçalttı: dün gece ölen bir yolcunun heybesinden mühürlü bir mektup çıkmış. Üstünde "${sehirAd(c)} hanındaki ${ye(k)}" yazıyor.`,
 soz:'Ölünün emaneti yerde kalmaz derler. Sen o yöne gidiyorsan…',
 sec:[['✉ Emaneti üstlen','al'],['🔍 Mührü kır, oku','oku'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const {c,k:kk}=o.v;
  if(k==='uzak')return uzak('Ölünün işine karışmadın.');
  if(k==='oku'){egEkle('kusku');kz('bilgi',4);const ip=pick(['bir tüccar kervanının hangi gün yola çıkacağı','bir beyin gizli borçları','bir cinayetin faili']);
   kancaEkle({ik:'✉',m:`Açılmış mektubu ${sehirAd(c)} hanındaki ${ye(kk)} götür`,ip:'Mühür kırık; ne diyeceğini düşün.',c,pn:'han',ev:'h_mektup2',v:{kk,kirik:1},son:S.gun+70});
   return {anlat:`Mumu ısıtıp mührü kaldırdın. Mektupta ${ip} yazıyor.`,soz:'(Hancı görmemiş gibi yaptı.)',chg:[[`🪝 Yan görev: ${sehirAd(c)}`,true]]};}
  egEkle('comert');kancaEkle({ik:'✉',m:`Mektubu ${sehirAd(c)} hanındaki ${ye(kk)} götür`,ip:'O şehrin hanına girince seni bulur.',c,pn:'han',ev:'h_mektup2',v:{kk},son:S.gun+70});
  return {anlat:'Mektubu koynuna koydun.',soz:'Allah razı olsun. Ölü de huzur bulsun.',chg:[[`🪝 Yan görev: ${sehirAd(c)}`,true]]};}});
ekle({id:'h_mektup2',yer:[],w:0,sart:()=>false,kur:()=>{const kk=(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.kk)||ad('k');const kr=!!(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.kirik);
 return {ad:kk,kim:'Handa bekleyen kadın',v:{kk,kr},p:P('kiz','mk'+kk,'korkmus'),anlat:`Siyah çarşaflı bir kadın yanına geldi. Adı ${kk}. Gözleri elindeki mektupta.`,
 soz:kr?'Mühür… kırık. Okudun mu yoksa?':'Onu bekliyordum… Ondan bir haber var mı?',
 sec:kr?[['🙏 Okudum, özür dilerim','itiraf'],['🤥 "Yolda öyle buldum"','yalan'],['🗝 Sırrı için para iste','santaj']]:[['✉ Mektubu ver, ölümünü söyle','ver']]};},
 sec:(k,o)=>{const kk=o.v.kk;
  if(k==='ver'||k==='itiraf'){nm(3);para(40);egEkle('comert');try{kisiEkle&&kisiEkle({ad:kk,cins:'k',tur:'dul',kim:'Emaneti getirdiğin kadın',gonul:45});}catch(e){}
   return {anlat:'Kadın mektubu bağrına bastı, sessizce ağladı. Sonra eline bir kese bıraktı.',soz:'Bu iyiliği unutmam. Bu şehirde bir dostun var artık.',ruh:'notr',chg:[[`💗 ${kk} seni unutmayacak`,true]]};}
  if(k==='yalan'){if(eg().kusku+((S.beceri.hitabet||0)/60)>4){para(25);return {anlat:'Kadın sana uzun uzun baktı, sonra mektubu aldı.',soz:'Öyle olsun. Yine de sağ ol.'};}nm(-2);return {anlat:'Kadın yalanı yüzünden okudu.',soz:'Bana yalan söyleme. Git buradan.',ruh:'kizgin'};}
  if(k==='santaj'){egEkle('hirs',2);egEkle('sert');para(Math.round(120*(1+egB('hirs'))));ara(10);nm(-4);return {anlat:'Kadının yüzü bembeyaz oldu. Bileziklerini çıkarıp avucuna koydu.',soz:'Al… al ve bir daha karşıma çıkma.',ruh:'korkmus'};}
 }});

/* ARKA SOKAK · kumar borcu */
ekle({id:'h_kumar',yer:['arka'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Borçlu genç',v:{a},p:P('delikanli','km'+a,'korkmus'),
 anlat:`Dar sokakta iki tefeci adamı ${a} adında bir genci duvara yapıştırmış. Zar borcu yüzünden parmaklarını kırmak üzereler.`,
 soz:'Yemin ederim yarın öderim! Biri yardım etsin!',
 sec:[['🤲 Borcunu öde (50 akçe)','ode',S.para<50?'paran yok':''],['🗡 Tefecinin adamlarını kov','kov'],['💼 Tefeciye "bende kalsın" de, borcu sen tahsil et','tahsil'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='uzak')return uzak('Başını çevirdin. Arkandan bir çığlık duydun.');
  if(k==='ode'){para(-50);egEkle('comert');nm(2);kancaEkle({ik:'🎲',m:`${a} sana bir iyilik borçlu`,ip:'Arka sokağa tekrar uğra.',c:S.sehir,pn:'arka',ev:'h_kumar2',v:{a},son:S.gun+90});
   return {anlat:'Keseyi tefecinin adamına attın. Adamlar homurdanıp çekildi.',soz:`Hayatımı kurtardın! ${a} borcunu unutmaz; bu sokaklarda gözün kulağın olurum.`,chg:[['🪝 Muhbir kazandın',true]]};}
  if(k==='kov'){egEkle('sert');if(sans(0.35+egB('sert'),'dovus',600)){kz('dovus',5);nm(2);ara(5);return {anlat:'Birinin bileğini büktün, öteki kaçtı.',soz:'Bunu tefeci duyacak! Sen kim olduğunu sanıyorsun?',ruh:'kizgin'};}
   return {kavga:{ad:'Tefecinin adamı',hasar:9,can:75,ek:0}};}
  if(k==='tahsil'){egEkle('hirs');egEkle('sert');const m=Math.round(35*(1+egB('hirs')));para(m);ara(6);return {anlat:'Tefeciyle anlaştın: gencin borcunu sen tahsil edeceksin, yarısı senin. Genç anasının bileziğini getirdi.',soz:'Alın… alın hepsini…',ruh:'korkmus'};}
 }});
ekle({id:'h_kumar2',yer:[],w:0,sart:()=>false,kur:()=>{const a=(S.kanca204Akt&&S.kanca204Akt.v&&S.kanca204Akt.v.a)||ad('e');return {ad:a,kim:'Eski borçlu',v:{a},p:P('delikanli','km'+a,'mutlu'),
 anlat:`${a} köşede seni bekliyordu; nefes nefese.`,soz:'Sana bir şey öğrendim: yarın gece gümrükçüler limandaki ambarı boş bırakacak. Girene ganimet…',
 sec:[['🌙 Ambara gir','gir'],['📜 Haberi lorda sat','lord'],['🙂 Teşekkür et, karışma','tes']]};},
 sec:(k)=>{if(k==='gir'){yor(25);if(sans(0.45,'izsurme',700)){const m=120+Math.round(R()*120);para(m);ara(12);egEkle('hirs');return {anlat:`Gece ambara süzüldün. ${m} akçelik mal sırtında, şafaktan önce dışarıdaydın.`,soz:'(Bekçinin horultusu hâlâ duyuluyordu.)'};}
   ara(25);para(-30);return {anlat:'Bekçi uyanıktı. Kaçarken keseni düşürdün; adın muhafızların dilinde.',soz:'Hırsız! Tutun şunu!',ruh:'kizgin'};}
  if(k==='lord'){lordIl(S.sehir,6);nm(3);para(40);return {anlat:'Haberi saraya götürdün. Kâtip notunu aldı, bir kese verdi.',soz:'Efendim bu sadakati unutmaz.'};}
  nm(1);return {anlat:'Haberi duymamış gibi yaptın.',soz:'Sen bilirsin. Ben borcumu ödedim.'};}});

/* LORD SALONU · entrika */
ekle({id:'h_entrika',yer:['lord'],w:3,kur:()=>{const a=ad('e');return {ad:'Kâtip '+a,kim:'Divan kâtibi',v:{a},p:P('tuccar','kt'+a,'korkmus'),
 anlat:'Divan kâtibi seni koridorda durdurdu. Elinde, lordun rakibi bir beyin düşmana yazdığı gizli bir mektubun suretini tutuyor.',
 soz:'Bunu kime götüreceğimi bilemedim… Sende güvenilir bir yüz var. Belki sen…',
 sec:[['🏛 Lorda götür','lord'],['💰 Rakip beye sat','sat'],['🔥 Yak, kimse bilmesin','yak'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const c=S.sehir;
  if(k==='uzak')return uzak('Kâtibin elini geri ittin. Saray işine karışan başından olur.');
  if(k==='lord'){lordIl(c,10);nm(4);egEkle('sert');try{if(S.nf193&&typeof S.nf193.puan==='number')S.nf193.puan+=3;}catch(e){}return {anlat:'Lord mektubu okudu, yüzü taş kesildi. Rakip bey o gece şehirden kaçtı.',soz:'Sadakatini gördüm. Bu sarayda adın anılacak.',chg:[['🤝 Lord seni yakın buldu',true]]};}
  if(k==='sat'){egEkle('hirs',2);const m=Math.round(200*(1+egB('hirs')));para(m);ara(8);kancaEkle({ik:'⚠',m:'Rakip bey seni susturmak isteyebilir',ip:'Handa dikkatli ol.',c,pn:'han',ev:'h_entrika2',son:S.gun+60});
   return {anlat:`Rakip bey ${m} akçe saydı. Gözlerinde minnet yoktu, hesap vardı.`,soz:'Bu konuşma hiç olmadı. Anladın mı?',ruh:'kizgin',chg:[['⚠ Tehlikeli bir sır biliyorsun',false]]};}
  if(k==='yak'){egEkle('kusku');kz('bilgi',3);return {anlat:'Mektubu mangalda yaktın. Kâtip rahatladı.',soz:'Akıllıca. Bazen bilmemek en büyük kalkandır.'};}
 }});
ekle({id:'h_entrika2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Kapüşonlu adam',kim:'Handa',p:P('haydut','ks'+S.gun,'kizgin'),
 anlat:'Hanın arka kapısında iki kapüşonlu yolunu kesti. Birinin elinde kama parlıyor.',soz:'Bey selam söyledi. Sırlar mezarda güvende durur.',
 sec:[['⚔ Kılıcını çek','kavga'],['💰 Para teklif et (100)','ode',S.para<100?'paran yok':''],['👁 Önceden sezdim: arka kapıdan kaç','kac',eg().kusku<3?'kuşku 3 gerek':'']]}),
 sec:(k)=>{if(k==='ode'){para(-100);return {anlat:'Keseyi aldılar, karanlığa karıştılar.',soz:'Bu seferlik.'};}
  if(k==='kac'){kz('izsurme',4);return {anlat:'Zaten tetikteydin; mutfaktan çıkıp ara sokaklarda kayboldun.',soz:'(Arkanda küfürler kaldı.)'};}
  return {kavga:{ad:'Kiralık katil',hasar:12,can:90,ek:1}};}});

/* MÜLK / ATÖLYE · işçiler */
ekle({id:'h_grev',yer:['atolye','mulk'],w:2,sart:()=>((S.atolyeler||[]).length+(S.emlak||[]).length)>0,kur:()=>({ad:'Kalfa '+ad('e'),kim:'İşçilerin sözcüsü',p:P('delikanli','gv'+S.gun,'kizgin'),
 anlat:'İşçiler tezgâhları bırakmış, kapının önünde toplanmışlar. Ekmek pahalanmış; yevmiyeler yetmiyormuş.',soz:'Ağam, ya yevmiye artar ya bu kazanlar kaynamaz!',
 sec:[['🤲 Yevmiyeyi artır (60 akçe)','zam',S.para<60?'paran yok':''],['🗣 Pazarlık et','pazar'],['🗡 "İşinize dönün!"','sert']]}),
 sec:(k)=>{if(k==='zam'){para(-60);egEkle('comert');nm(2);return {anlat:'Ellerini sıktın. İşçiler türkü söyleyerek tezgâhlara döndü.',soz:'Sağ ol ağam, bunu unutmayız!',ruh:'mutlu'};}
  if(k==='pazar'){if(sans(0.4,'hitabet',600)){para(-20);kz('hitabet',4);return {anlat:'Uzun bir pazarlıktan sonra yarısında anlaştınız.',soz:'Peki ağam, bu seferlik.'};}para(-50);return {anlat:'Pazarlık uzadı; iki gün iş durdu.',soz:'Sözün eridi ağam.',ruh:'kizgin'};}
  egEkle('sert',2);if(R()<0.5+egB('sert')){kz('taktik',3);return {anlat:'Sesini yükselttin; işçiler homurdanarak işe döndü.',soz:'(Kimse göz göze gelmiyor.)',ruh:'korkmus'};}
  para(-90);nm(-2);return {anlat:'İşçiler gece tezgâhlara zarar verdi.',soz:'(Sabah kırık tezgâhlar ve sessizlik.)',ruh:'kizgin'};}});

/* HAN · firari asker */
ekle({id:'h_firari',yer:['han'],w:2,kur:()=>{const a=ad('e');return {ad:a,kim:'Yaralı yeniçeri',v:{a},p:P('delikanli','fr'+a,'korkmus'),
 anlat:`Ahırda samanların arasında biri saklanıyor: ${a}, seferden kaçmış yaralı bir asker. Kapıda subaşının adamları dolaşıyor.`,soz:'Ne olur ele verme! Kardeşlerim gözümün önünde öldü, dönemedim…',
 sec:[['🤫 Sakla, yarasını sar','sakla'],['🛡 Yanına al (asker olur)','al'],['🏛 Subaşına teslim et','teslim']]};},
 sec:(k,o)=>{const a=o.v.a;
  if(k==='sakla'){egEkle('comert');ara(4);yor(10);return {anlat:'Gece boyunca yarasını sardın; şafakta kılık değiştirip şehirden çıktı.',soz:'Bir gün bu iyiliği öderim.'};}
  if(k==='al'){egEkle('comert');ara(6);try{if(S.asker.sayi<cap())askerEkle('acemi',1);}catch(e){}return {anlat:`${a} kılıcını sana uzattı. Artık senin sancağının altında.`,soz:'Canım senindir.',chg:[['🛡 Bir asker katıldı',true]]};}
  egEkle('sert');para(30);lordIl(S.sehir,3);nm(-1);return {anlat:'Subaşı adamı zincire vurdu, eline 30 akçe tutuşturdu.',soz:'Kanun kanundur.',ruh:'kizgin'};}});

/* PAZAR · falcı → yolda define kancası */
ekle({id:'h_falci',yer:['pazar','han'],w:2,kur:()=>({ad:'Çingene falcı',kim:'Köşede',p:P('kiz','fl'+S.gun,'mutlu'),
 anlat:'Rengârenk şallı yaşlı bir kadın avucunu yakaladı. Gözleri bir an buğulandı.',soz:'Yolunda yıkık bir yer görüyorum… taşın altında demir bir sandık. Gümüşünü ver, gerisini söyleyeyim.',
 sec:[['🪙 5 akçe ver, dinle','dinle',S.para<5?'paran yok':''],['😏 Güldür geç','gec'],['👁 Kandırıyorsun!','kusku']]}),
 sec:(k)=>{if(k==='dinle'){para(-5);kancaEkle({ik:'🗝',m:'Falcının sandığı: yolda yıkık bir han',ip:'Yolculukta karşına çıkabilir.',yol:1,ev:'h_define',son:S.gun+120});return {anlat:'Falcı kulağına bir yer tarif etti: iki yolun kesiştiği yıkık han.',soz:'Gümüş seni bulur, sen gümüşü değil.',chg:[['🪝 Yan görev: yolda',true]]};}
  if(k==='kusku'){egEkle('kusku');return {anlat:'Kadın dudak büktü.',soz:'Kuşkulu yüreğin seni hem korur hem yoksul bırakır.'};}
  return uzak('Güldün geçtin.');}});
yol({id:'h_define',w:40,sart:()=>K().some(k=>k.ev==='h_define'),kur:()=>({ad:'Yıkık han',kim:'Yol kavşağı',p:P('haydut','df'+S.gun,'notr'),
 anlat:'İki yolun kesiştiği yerde yıkık bir han… Falcının tarif ettiği yer bu! Bir duvar dibinde yerinden oynamış bir taş.',soz:'(Rüzgâr yıkık pencerelerden ıslık çalıyor.)',
 sec:[['⛏ Kaz (yorar)','kaz'],['👁 Önce etrafı kolla','kolla'],['🚶 Geç','gec']]}),
 sec:(k)=>{const kk=K().findIndex(x=>x.ev==='h_define');if(kk>=0)S.kanca204.splice(kk,1);
  if(k==='gec')return uzak('Atını sürdün; sandık yerinde kaldı.');
  if(k==='kolla'&&R()<0.6){kz('izsurme',4);return {kavga:{ad:'Define avcısı',hasar:8,can:70,ek:0}};}
  yor(20);const m=150+Math.round(R()*250);para(m);kz('bilgi',2);return {anlat:`Taşın altında paslı bir sandık: içinde ${m} akçelik eski sikke!`,soz:'(Falcı haklıymış.)',chg:[['🗝 Define bulundu',true]]};}});

/* ARKA SOKAK · kaçak tuz */
ekle({id:'h_kacak',yer:['arka'],w:2,kur:()=>({ad:'Kaçakçı '+ad('e'),kim:'Arka sokakta',p:P('haydut','kc'+S.gun,'notr'),
 anlat:'Bir kaçakçı, gümrüğe uğramamış tuz çuvallarını gizlice şehre sokmak için birini arıyor.',soz:tanindi()?'Senin gibi namlı biri yanımızda olursa nöbetçiler bakmaz bile.':'Gözün pekse kazancın büyük.',
 sec:[['🤝 Ortak ol','ortak'],['🏛 İhbar et','ihbar'],['🚶 Uzak dur','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak();
  if(k==='ortak'){egEkle('hirs');yor(15);const p=tanindi()?0.75:0.55;if(R()<p){const m=Math.round(90*(1+egB('hirs')));para(m);ara(10);return {anlat:`Gece kapıdan çuvalları geçirdiniz. Payın ${m} akçe.`,soz:'İşte böyle! Yine iş olursa ararım.'};}
   ara(22);para(-40);return {anlat:'Kapıda yakalandınız. Rüşvetle kurtuldun ama adın deftere geçti.',soz:'Kaç! Kaçın!',ruh:'korkmus'};}
  egEkle('sert');lordIl(S.sehir,5);nm(2);ara(-5);return {anlat:'Subaşına haber verdin. Kaçakçılar yakalandı.',soz:'(Arka sokaklarda adın artık "muhbir".)',chg:[['⚠ Arka sokak sana kin tutar',false]]};}});

/* HAN · yetim hırsız */
ekle({id:'h_yetim',yer:['han','pazar'],w:2,kur:()=>({ad:'Küçük hırsız',kim:'Yakaladığın çocuk',p:P('delikanli','yt'+S.gun,'korkmus'),
 anlat:'Kesene uzanan küçük bir eli bileğinden yakaladın. Sıska, yalınayak bir çocuk.',soz:'Bırak beni! Üç gündür bir lokma yemedim…',
 sec:[['🍞 Bir sofra ısmarla, bırak','sofra'],['🏛 Kadıya teslim et','kadi'],['🧰 Yanına çırak al','cirak']]}),
 sec:(k)=>{if(k==='sofra'){para(-5);egEkle('comert');kancaEkle({ik:'👦',m:'Yetim çocuk sana minnettar',ip:'Arka sokakta karşına çıkabilir.',c:S.sehir,pn:'arka',ev:'h_yetim2',son:S.gun+80});return {anlat:'Çocuk çorbayı bir solukta içti. Kapıdan çıkarken dönüp sana baktı.',soz:'Ben unutmam abi. Bu şehrin bütün damlarını bilirim.',ruh:'mutlu'};}
  if(k==='kadi'){egEkle('sert');nm(1);return {anlat:'Çocuğu kadının adamlarına teslim ettin.',soz:'(Çocuğun çığlığı uzun süre kulağında kaldı.)',ruh:'kizgin'};}
  egEkle('comert');kz('taktik',2);para(-10);return {anlat:'Çocuğu yanına aldın; seyisin yanında at tımar edecek.',soz:'Sana sadık kalacağım efendim!',ruh:'mutlu'};}});
ekle({id:'h_yetim2',yer:[],w:0,sart:()=>false,kur:()=>({ad:'Yetim çocuk',kim:'Damların üstünden',p:P('delikanli','yt2'+S.gun,'mutlu'),
 anlat:'Damdan bir çocuk atladı önüne. Seni tanıdı!',soz:'Abi! Bir şey duydum: tefecinin kasası bu gece açık kalacak. Bir de… şehre bir cellat geldi, birini arıyormuş.',
 sec:[['💰 Kasayı anlat','kasa'],['👁 Cellat kimi arıyor?','cellat']]}),
 sec:(k)=>{if(k==='kasa'){para(60);ara(8);return {anlat:'Çocuğun tarif ettiği pencereden girdin; kasa gerçekten açıktı.',soz:'Payımı unutma abi!'};}
  egEkle('kusku');ara(-10);kz('bilgi',3);return {anlat:'Cellat, şehirdeki eşkıya muhbirlerini arıyormuş. Bir süre arka sokaklardan uzak durdun.',soz:'Dikkat et abi.'};}});

/* LORD SALONU · saraylı meydan okuma */
ekle({id:'h_saray',yer:['lord'],w:2,sart:()=>(S.itibar||0)>=60,kur:()=>{const a=ad('e');return {ad:a+' Bey',kim:'Saraylı genç',v:{a},p:P('delikanli','sr'+a,'kizgin'),
 anlat:`Saraylı genç ${a} Bey herkesin önünde kıyafetini süzüp güldü.`,soz:gorunus()<4?'Bu dilenci kılıklı herif de mi lordun huzuruna çıkacak?':'Duydum ki kendini bir şey sanıyormuşsun. Göster bakalım!',
 sec:[['⚔ Meydan okumayı kabul et','kavga'],['😏 Sözle alt et','soz'],['🙏 Geri çekil','geri']]};},
 sec:(k,o)=>{if(k==='geri'){nm(-2);return {anlat:'Başını eğdin. Saraylılar kıs kıs güldü.',soz:'(Kahkahalar koridorda yankılandı.)'};}
  if(k==='soz'){if(sans(0.35,'hitabet',500)){nm(4);kz('hitabet',5);return {anlat:'Öyle bir cevap verdin ki salon kahkahaya boğuldu; bu sefer gülünen o oldu.',soz:'Sen… görürsün!',ruh:'kizgin'};}nm(-1);return {anlat:'Sözün havada kaldı.',soz:'Dili de kılıcı gibi kör.'};}
  egEkle('sert');return {kavga:{ad:o.v.a+' Bey',hasar:10,can:85,ek:0}};}});

/* ================= YOL HİKÂYELERİ ================= */
yol({id:'h_oba',w:2,kur:()=>({ad:'Obanın beyi',kim:'Yol kenarında',p:P('tuccar','ob'+S.gun,'mutlu'),
 anlat:'Yolun kenarında keçe çadırlar, at sürüleri. Obanın beyi elinde kımız tasıyla seni çağırıyor.',soz:'Misafir Tanrı misafiridir! İn atından, bir tas kımız iç.',
 sec:[['🏕 Konakla, dinlen','kal'],['🐎 At takası teklif et','at'],['🚶 Teşekkür et, geç','gec']]}),
 sec:(k)=>{if(k==='kal'){try{S.enerji=100;S.can=Math.min(100,(S.can||100)+15);}catch(e){}try{S.asker.moral=Math.min(100,S.asker.moral+5);}catch(e){}return {anlat:'Gece ateş başında destanlar dinledin; sabah dinç uyandın.',soz:'Yolun açık olsun!',chg:[['🏕 Dinlendin',true]]};}
  if(k==='at'){const A=window.__at203?window.__at203():{k:'yabu'};if(A.k==='yabu'&&S.para>=150){para(-150);S.at203='kir';kz('binicilik',4);return {anlat:'150 akçeye sağlam bir kır at aldın.',soz:'İyi bak ona; o da sana bakar.',chg:[['🐎 Kır at',true]]};}
   kz('binicilik',2);return {anlat:'Atlarını gezdirdi; senin hayvanına övgüler dizdi.',soz:'Böyle at ancak savaşta parlar!'};}
  return uzak('Selam verip geçtin.');}});
yol({id:'h_maden',w:2,kur:()=>({ad:'Kaçak madenci',kim:'Dağ yamacında',p:P('haydut','md'+S.gun,'korkmus'),
 anlat:'Bir dağ yamacında izinsiz gümüş damarı kazan bir avuç köylü. Seni görünce kazmalarına sarıldılar.',soz:'Bizi ele verme… Çocuklarımız aç.',
 sec:[['💰 Haraç al','harac'],['🤲 Görmezden gel, yolla','birak'],['⚔ Dağıt, damarı bey adına işaretle','sur']]}),
 sec:(k)=>{if(k==='harac'){egEkle('hirs');egEkle('sert');para(Math.round(50*(1+egB('hirs'))));ara(5);return {anlat:'Köylüler kesesini boşalttı.',soz:'(Gözlerinde nefret.)',ruh:'kizgin'};}
  if(k==='birak'){egEkle('comert');nm(1);return {anlat:'Başını salladın, yoluna devam ettin.',soz:'Allah razı olsun!',ruh:'mutlu'};}
  egEkle('sert');const c=S.aktif&&S.aktif.to;if(c)lordIl(c,6);nm(1);return {anlat:'Köylüler dağıldı; damarı bey adına işaretledin.',soz:'(Yamaçta yalnız kazmalar kaldı.)'};}});
yol({id:'h_esir',w:2,kur:()=>({ad:'Esir tüccarı',kim:'Kafile başında',p:P('tuccar','es'+S.gun,'notr'),
 anlat:'Zincire vurulmuş bir esir kafilesi; aralarında bir çocuk ağlıyor. Tüccar sırıtıyor.',soz:'Beğendiğin varsa ucuz veririm. Hepsi sağlam!',
 sec:[['🤲 Çocuğu satın al, özgür bırak (40)','al',S.para<40?'paran yok':''],['⚔ Kafileye saldır','kavga'],['🚶 Geç','gec']]}),
 sec:(k)=>{if(k==='al'){para(-40);egEkle('comert',2);nm(3);return {anlat:'Çocuğun zincirini kırdın, bir köye bıraktın.',soz:'(Çocuk elini öpüp koştu.)',chg:[['🤲 Bir hayat kurtardın',true]]};}
  if(k==='kavga'){egEkle('sert');return {kavga:{ad:'Esir tüccarının muhafızı',hasar:11,can:85,ek:1}};}
  return uzak('Başını çevirdin. Zincir sesleri arkanda kaldı.');}});
yol({id:'h_harabe',w:2,kur:()=>({ad:'Harabe',kim:'Eski bir kale',p:P('haydut','hr'+S.gun,'notr'),
 anlat:'Yolun kenarında eski bir kale harabesi. İçeride bir ateş ışığı titriyor.',soz:'(Duvarların ardından fısıltılar geliyor.)',
 sec:[['🔦 Gizlice yaklaş','yak'],['📣 Seslen','ses'],['🚶 Uzak dur','gec']]}),
 sec:(k)=>{if(k==='gec')return uzak('Uzaktan dolaştın.');
  if(k==='yak'){if(sans(0.4+egB('kusku'),'izsurme',600)){const m=60+Math.round(R()*80);para(m);kz('izsurme',4);return {anlat:`Eşkıyalar uyuyordu. Ganimet heybelerinden ${m} akçe aşırdın.`,soz:'(Hiçbiri uyanmadı.)'};}return {kavga:{ad:'Harabe eşkıyası',hasar:10,can:80,ek:0}};}
  if(tanindi()){nm(1);return {anlat:'Sesini duyanlar dışarı çıktı; namını duymuşlardı. Saygıyla yol verdiler.',soz:'Senin gibi birine bulaşmayız. Buyur, ateşimiz senin.'};}
  return {kavga:{ad:'Harabe eşkıyası',hasar:10,can:80,ek:0}};}});

/* ===== EK HİKÂYELER: kavga şahidi, hazine haritası, komik, acıklı ===== */
ekle({id:'h_kavga',yer:['pazar','han'],w:3,kur:()=>{const a=ad('e'),b=ad('e');return {ad:a,kim:'Kavga eden',v:{a,b},p:P('delikanli','kv'+a,'kizgin'),
 anlat:`${a} ile ${b} yumruk yumruğa birbirine girmiş. Etraf toplanmış ama kimse ayırmıyor.`,soz:`Bunu yanına bırakmam ${b}! Herkes duysun ne yaptığını!`,
 sec:[['🤚 Araya gir, ayır','ayir'],['❓ "Neden kavga ediyorsunuz?"','sor'],['🍿 Kenarda izle','izle']]};},
 sec:(k,o)=>{const {a,b}=o.v;
  if(k==='izle'){return {anlat:`${b} yere yıkıldı, ${a} küfrederek uzaklaştı. Kalabalık dağıldı; sebebini kimse söylemedi.`,soz:'(Yerde kırık bir tespih kaldı.)'};}
  if(k==='ayir'){if(R()<0.35){return {kavga:{ad:a,hasar:7,can:60,ek:0}};}kz('dovus',2);egEkle('sert');}
  kancaEkle({ik:'🔎',m:`${a} ile ${b} neden kavga etti? Arka sokakta sor`,ip:'Arka sokağa girince biri anlatır.',c:S.sehir,pn:'arka',ev:'h_kavga2',v:{a,b},son:S.gun+40});
  return {anlat:k==='sor'?'Sorunca ikisi de bir an durdu, sonra birbirini işaret etti. Gerçeği söyleyen yok.':'İkisini ayırdın. İkisi de birbirini suçladı, ikisi de bir şey saklıyor gibi.',soz:`Sor bakalım ona, ${b} ne halt etti!`,chg:[['🪝 Yan görev: kavganın sebebi',true]]};}});
ekle({id:'h_kavga2',yer:[],w:0,sart:()=>false,kur:()=>{const v=(S.kanca204Akt&&S.kanca204Akt.v)||{a:ad('e'),b:ad('e')};const neden=pick(['at','kiz','borc']);
 const T={at:`At meselesi: ${v.b} geçen ay ötekinin atını çalıp başka şehirde satmış. ${v.a} de bunu yeni öğrenmiş.`,kiz:`Gönül meselesi: ikisi de aynı kıza sevdalıymış. Kız ${v.b} ile nişanlanınca ${v.a} çıldırmış.`,borc:`Borç meselesi: ${v.a} yıllardır ötekine borçluymuş; ödemek yerine onu hırsızlıkla suçlamış.`};
 return {ad:'Kahveci',kim:'Arka sokakta',v:Object.assign({neden},v),p:P('tuccar','kh'+S.gun,'notr'),anlat:'Kahveci fincanı önüne koyup sesini alçalttı.',soz:T[neden],
 sec:[[`⚖ ${v.a} haklı`,'a'],[`⚖ ${v.b} haklı`,'b'],['🤝 İkisini barıştır','baris'],['🤐 Bu iş seni ilgilendirmez','gec']]};},
 sec:(k,o)=>{const v=o.v;const hakli=v.neden==='at'?'a':v.neden==='borc'?'b':null;
  if(k==='gec')return uzak('Kahveni içip kalktın.');
  if(k==='baris'){if(sans(0.35,'hitabet',600)){nm(3);kz('hitabet',4);egEkle('comert');return {anlat:'İkisini aynı sofraya oturttun. Sonunda kucaklaştılar.',soz:'Bu şehirde senin gibi biri lazımmış.',ruh:'mutlu'};}return {anlat:'Barış sofrası yine kavgayla bitti; tabaklar uçuştu.',soz:'(Kahveci başını iki yana salladı.)'};}
  if(hakli&&k===hakli){nm(3);para(40);egEkle('sert');return {anlat:'Hakkı yerine geldi; haklı olan sana minnetle bir kese verdi.',soz:'Adalet hâlâ varmış!',ruh:'mutlu'};}
  if(!hakli){nm(1);return {anlat:'Gönül işinde haklı aranmaz. Seçtiğin taraf sevindi, öteki sana düşman oldu.',soz:'(Arkandan bir küfür duydun.)'};}
  nm(-2);return {anlat:'Yanlış tarafı tuttun; çarşıda alay konusu oldun.',soz:'Haksızı savunan da haksızdır!',ruh:'kizgin'};}});
ekle({id:'h_harita',yer:['han'],w:3,kur:()=>{const gercek=R()<0.45;return {ad:'Tek gözlü yolcu',kim:'Hanın köşesinde',v:{gercek},p:P('haydut','hh'+S.gun,'notr'),
 anlat:'Tek gözlü bir yolcu masana yaklaştı, koynundan sararmış bir deri parçası çıkardı.',soz:'Barbaros\'un reislerinden kalma bir define haritası. Bana gerek yok, gözüm görmüyor… 80 akçe.',
 sec:[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🔎 Haritayı incele','incele'],['😂 Güldür geç','gec']]};},
 sec:(k,o)=>{const g=o.v.gercek;
  if(k==='gec')return uzak('Adam omuz silkip başka masaya geçti.');
  if(k==='incele'){egEkle('kusku');const bil=(eg().kusku>=3)||sans(0.25,'bilgi',500);if(bil)return {devam:{anlat:g?'Mürekkep eski, deri gerçekten eski. Yer adları doğru. Bu iş olabilir.':'Mürekkep taze; deriyi çay ile eskitmişler. Sahte!',soz:g?'Gördün mü? Halis!':'Ne bakıyorsun öyle?',sec:g?[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🚶 Yine de geç','gec']]:[['👊 "Sahtekâr!"','ifsa'],['🚶 Geç','gec']]}};
   return {devam:{anlat:'Haritaya baktın ama bir şey anlamadın; çizgiler, işaretler…',soz:'Vakit nakittir yiğidim.',sec:[['💰 80 akçeye al','al',S.para<80?'paran yok':''],['🚶 Geç','gec']]}};}
  if(k==='ifsa'){nm(2);para(10);return {anlat:'Bağırınca adam dolandırdığı başkalarının parasını masaya bırakıp kaçtı; 10 akçesi sende kaldı.',soz:'(Hancı kahkahayı bastı.)'};}
  para(-80);egEkle('hirs');kancaEkle({ik:'🗺',m:'Define haritasındaki yeri bul (yolda)',ip:'Yolculukta harita bir yeri gösterecek.',yol:1,ev:'h_harita2',v:{g},son:S.gun+150});
  return {anlat:'Deri parçasını koynuna koydun.',soz:'Bol şans. Bulursan beni de hatırla.',chg:[['🪝 Yan görev: define',true]]};}});
yol({id:'h_harita2',w:40,sart:()=>K().some(k=>k.ev==='h_harita2'),kur:()=>({ad:'Haritadaki yer',kim:'Yol kenarı',p:P('haydut','hy'+S.gun,'notr'),anlat:'Haritadaki üç kayalı tepe tam karşında! Çarpı işaretli yer burası olmalı.',soz:'(Kalbin hızlanıyor.)',
 sec:[['⛏ Kaz','kaz'],['🚶 Geç','gec']]}),
 sec:(k)=>{const i=K().findIndex(x=>x.ev==='h_harita2');const g=i>=0?S.kanca204[i].v.g:false;if(i>=0)S.kanca204.splice(i,1);
  if(k==='gec')return uzak('Haritayı katlayıp yoluna devam ettin.');yor(25);
  if(g){const m=250+Math.round(R()*350);para(m);nm(2);return {anlat:`Kazma demire çarptı! Paslı bir sandık: içinde ${m} akçelik Venedik dukası.`,soz:'(Tek gözlü yolcu doğru söylemiş!)',chg:[['🗺 Define bulundu',true]]};}
  return {anlat:'Saatlerce kazdın. Çukurun dibinden bir keçi kafatası ve "Enayi" yazan bir tahta çıktı.',soz:'(Uzaktan bir keçi meledi. Sanki gülüyordu.)'};}});
ekle({id:'h_keci',yer:['pazar'],w:2,kur:()=>({ad:'Sarıklı tüccar',kim:'Çok öfkeli',p:P('tuccar','kc'+S.gun,'kizgin'),
 anlat:'Bir keçi tüccarın sarığını kapıp yarısını yemiş. Tüccar keçiyi bırakıp sana dönüyor.',soz:'Bu keçi senin! Seni ona bakarken gördüm! Sarığımın parasını ödeyeceksin!',
 sec:[['🐐 "Ben keçiye sadece baktım!"','itiraz'],['💰 5 akçe ver, kurtul','ode',S.para<5?'paran yok':''],['🤝 Keçiyi 10 akçeye satın al','al',S.para<10?'paran yok':''],['🏃 Keçiyle birlikte kaç','kac']]}),
 sec:(k)=>{if(k==='itiraz'){if(sans(0.4,'hitabet',500)){kz('hitabet',3);return {anlat:'Uzun bir tartışmadan sonra kalabalık keçinin aslında tüccarın komşusuna ait olduğunu hatırladı.',soz:'…Komşu mu? O ZAMAN KOMŞU ÖDEYECEK!',ruh:'kizgin'};}para(-5);return {anlat:'Kimse sana inanmadı. Keçi bile.',soz:'Öde bakalım, keçi sahibi!'};}
  if(k==='ode'){para(-5);return {anlat:'5 akçeyi verdin. Keçi sarığın kalanını da yedi.',soz:'Bu da yetmez ama… neyse.'};}
  if(k==='al'){para(-10);egEkle('comert');return {anlat:'Keçiyi satın aldın. Tüccar şaşırdı, kalabalık alkışladı. Keçi seni sevmiş gibi.',soz:'Al ama sarık yediğini unutma, bu hayvan tehlikeli!',chg:[['🐐 Bir keçin oldu (kimse nedenini bilmiyor)',true]]};}
  nm(1);return {anlat:'Keçiyi kucaklayıp koştun. Pazarın yarısı arkanızdan gülerek koştu. Sonra keçi seni bırakıp geri döndü.',soz:'Hırsız! Keçi hırsızı! …Hayır dur, o benim keçim değildi zaten.'};}});
ekle({id:'h_sair',yer:['han'],w:2,kur:()=>({ad:'Gezgin şair',kim:'Kendinden çok emin',p:P('tuccar','sr'+S.gun,'mutlu'),
 anlat:'Bir şair masana çıktı, senin şerefine kaside okumaya başladı. Kafiyeler… pek tutmuyor.',soz:'"Ey yiğit, yüzün ay gibi parlar / Kılıcın da… şey… çok güzel kesrer!" Bir akçe olsun efendim?',
 sec:[['👏 Alkışla, 10 akçe ver','alkis',S.para<10?'paran yok':''],['🧐 Kafiyeyi düzelt','duzelt'],['🍷 Ona da bir kadeh ısmarla','ic',S.para<3?'paran yok':'']]}),
 sec:(k)=>{if(k==='alkis'){para(-10);nm(1);egEkle('comert');return {anlat:'Şair öyle sevindi ki kasideyi baştan bir daha okudu. Han ahalisi senden nefret etti.',soz:'Adınızı bütün şehirlere duyuracağım! Yanlış telaffuzla ama.'};}
  if(k==='duzelt'){kz('bilgi',3);return {anlat:'İki dizeyi düzelttin; şair donup kaldı, sonra seni kucakladı.',soz:'Üstadım! Bu kaside artık bizim! Telif yarı yarıya.'};}
  para(-3);return {anlat:'Bir kadeh sonra şair ağlamaya başladı: aslında kasap olmak istermiş.',soz:'Babam "şair ol" dedi… Ben et kesmek isterdim…',ruh:'notr'};}});
ekle({id:'h_ana',yer:['han','m_ibadet','pazar'],w:2,kur:()=>{const og=ad('e');return {ad:'Yaşlı kadın',kim:'Yol gözleyen ana',v:{og},p:P('kiz','an'+og,'korkmus'),
 anlat:`Kapıda yaşlı bir kadın her gelen askere ${og} adında bir delikanlıyı soruyor. Sen o adı tanıyorsun: Geçen seferde düşenlerin listesindeydi.`,soz:`Oğlum ${og}… Uzun boylu, kara kaşlı. Gördün mü onu? Bayrama gelecekti…`,
 sec:[['💔 Doğruyu söyle','dogru'],['🕯 "Görmedim, ama umut et"','umut'],['🤲 Kesesine para bırak, sessizce git','para',S.para<30?'30 akçe gerek':'']]};},
 sec:(k,o)=>{const og=o.v.og;
  if(k==='dogru'){nm(1);return {anlat:'Kadın bir süre hiçbir şey söylemedi. Sonra başörtüsünü düzeltti, elini öptü.',soz:`Allah razı olsun evladım. Bekletmedin beni. ${og}'um şehit… Mezarına bir dua okursun, olur mu?`,ruh:'notr'};}
  if(k==='umut'){egEkle('comert');return {anlat:'Kadının yüzü aydınlandı. Yürüyüp gittin; içinde bir taş kaldı.',soz:'Gelir değil mi? Gelir… Ben kapıda beklerim.',ruh:'mutlu'};}
  para(-30);egEkle('comert',2);nm(2);return {anlat:'Kesesine 30 akçe sıkıştırdın, kimse görmeden uzaklaştın.',soz:'(Arkandan bir dua duydun.)'};}});
yol({id:'h_davulcu',w:2,kur:()=>({ad:'Küçük davulcu',kim:'Yolda yaralı',p:P('delikanli','dv'+S.gun,'korkmus'),
 anlat:'Bir savaş yerinin kenarında, davulunu bırakmayan on iki yaşında bir çocuk. Bacağı yaralı; ordusu onu geride bırakmış.',soz:'Davulumu bırakırsam ağam kızar… Ama yürüyemiyorum…',
 sec:[['🩹 Yarasını sar, yanına al','al'],['🏘 En yakın köye götür','koy'],['🪙 Biraz ekmek, biraz para bırak','birak']]}),
 sec:(k)=>{if(k==='al'){egEkle('comert');nm(2);try{S.asker.moral=Math.min(100,S.asker.moral+6);}catch(e){}return {anlat:'Çocuğu atına aldın. Akşam ateş başında davulunu çaldı; askerlerin yüzü güldü.',soz:'Ben artık senin davulcunum ağam!',chg:[['⚑ Ordunun morali yükseldi',true]]};}
  if(k==='koy'){yor(15);nm(1);egEkle('comert');return {anlat:'Yolunu uzatıp çocuğu bir köye bıraktın. Yaşlı bir kadın onu bağrına bastı.',soz:'Davulumu sana bırakayım mı? …Yok, bende kalsın. Seni hatırlarım.'};}
  para(-5);return {anlat:'Eline ekmekle beş akçe bıraktın. Dönüp baktığında davulunu sarılmış, ağlıyordu.',soz:'(Yol boyunca o davulun sesini duyar gibi oldun.)'};}});

/* ===== EK 2: tüccar, demirci, banka, kapı, arena, lord ===== */
ekle({id:'h_kervan',yer:['tuccar'],w:3,kur:()=>{const a=ad('e');return {ad:a,kim:'Kervanbaşı',v:{a},p:P('tuccar','kv'+a,'mutlu'),
 anlat:`${a} adında bir kervanbaşı uzak bir pazara yük götürecek; ortak arıyor.`,soz:'Sermayenin yarısı benden, yarısı senden. Kâr ikiye bölünür. Ama yollar… yollar belli olmaz.',
 sec:[['💰 200 akçe yatır','yatir',S.para<200?'paran yok':''],['🗣 Daha büyük pay iste','pazar'],['🚶 Uzak dur','uzak']]};},
 sec:(k,o)=>{const a=o.v.a;if(k==='uzak')return uzak('Kervanbaşı omuz silkti.');
  if(k==='pazar'&&!sans(.35,'ticaret',600))return {anlat:'Pazarlık uzadı, adam kızdı.',soz:'Ben kervanımı başka ortakla da yürütürüm!',ruh:'kizgin'};
  para(-200);egEkle('hirs');const pay=k==='pazar'?.6:.5;kancaEkle({ik:'🐪',m:`${a}’ın kervanı dönünce payını al`,ip:'Bir ay sonra bu şehrin tüccarına uğra.',c:S.sehir,pn:'tuccar',ev:'h_kervan2',v:{a,pay},son:S.gun+120,erken:S.gun+30});
  return {anlat:'Senedi imzaladınız. Kervan şafakta yola çıktı.',soz:'Bir ay sonra gel. Allah yolumuzu açık etsin!',chg:[['🪝 Yan görev: kervanın dönüşü',true]]};}});
ekle({id:'h_kervan2',yer:[],w:0,sart:()=>false,kur:()=>{const v=(S.kanca204Akt&&S.kanca204Akt.v)||{a:ad('e'),pay:.5};return {ad:v.a,kim:'Kervanbaşı',v,p:P('tuccar','kv'+v.a,'notr'),
 anlat:`${v.a} tozlu elbiseleriyle karşında.`,soz:'Döndük… ama hepimiz değil.',sec:[['💰 Hesabı gör','hesap']]};},
 sec:(k,o)=>{const r=R();if(r<.2)return {anlat:'Kervan yolda soyulmuş; elinde kalan tek şey bir özür.',soz:'Haydutlar her şeyi aldı. Kusura bakma ortak.',ruh:'korkmus'};
  const m=Math.round((r<.6?320:520)*(o.v.pay/.5));para(m);kz('ticaret',5);return {anlat:`Mallar iyi fiyata gitmiş. Payın ${m} akçe.`,soz:'Yine ortak olalım mı? Gözün tuttu beni.',ruh:'mutlu'};}});
ekle({id:'h_gumruksuz',yer:['tuccar'],w:2,kur:()=>({ad:'Liman tüccarı',kim:'Gemiden inen',p:P('tuccar','gm'+S.gun,'notr'),
 anlat:'Bir gemiden inen tüccar fısıltıyla yaklaştı: gümrüğe uğramamış baharat, yarı fiyatına.',soz:'Kimse sormaz, kimse bilmez. İster misin?',
 sec:[['🌶 Al (120 akçe)','al',S.para<120?'paran yok':''],['🏛 Gümrüğe ihbar et','ihbar'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak();if(k==='ihbar'){egEkle('sert');nm(2);lordIl(S.sehir,4);ara(-4);return {anlat:'Gümrük emini malı mühürledi, sana da teşekkür etti.',soz:'Devlet malına göz diken kör olur!'};}
  para(-120);egEkle('hirs');try{S.stok.baharat=(S.stok.baharat||0)+6;}catch(e){}ara(6);return {anlat:'Baharat çuvallarını gece sandığına taşıdın.',soz:'Başka şehirde iki katına satarsın, emin ol.',chg:[['🌶 6 çuval baharat',true]]};}});
ekle({id:'h_kilic',yer:['demirci'],w:3,kur:()=>({ad:'Yaşlı usta',kim:'Demirhanenin dibinde',p:P('tuccar','dm'+S.gun,'notr'),
 anlat:'Usta tezgâhın altından kara kınlı eski bir kılıç çıkardı. Ağzı hâlâ jilet gibi.',soz:'Bunu bir akıncıdan aldım. Sahibi ölmeden bırakmadı onu… Derler ki lanetli.',
 sec:[['⚔ Al (250 akçe)','al',S.para<250?'paran yok':''],['👁 Lanet hikâyesini sor','sor'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Usta kılıcı yine kınına soktu.');if(k==='sor'){egEkle('kusku');kz('bilgi',3);return {devam:{anlat:'Usta anlattı: kılıcı taşıyan üç kişi de düelloda ölmüş. Ama üçü de yüz düello kazanmış.',soz:'Ne dersin? Şan mı, can mı?',sec:[['⚔ Al (250 akçe)','al',S.para<250?'paran yok':''],['🚶 Geç','uzak']]}};}
  para(-250);kz('dovus',12);try{S.beceri.dovus+=8;}catch(e){}nm(2);return {anlat:'Kılıcı beline taktın. Elinde tuhaf bir hafiflik var.',soz:'Dikkat et yiğidim. O kılıç acele sever.',chg:[['⚔ Dövüş +8',true]]};}});
ekle({id:'h_cirak',yer:['demirci'],w:2,kur:()=>({ad:'Çırak',kim:'Örsün yanında',p:P('delikanli','cr'+S.gun,'korkmus'),
 anlat:'Demirci, sıcak demiri düşüren çırağını kayışla dövüyor. Çocuğun eli yanmış.',soz:'Usta, bir daha olmayacak! Yemin ederim!',
 sec:[['✋ Araya gir','gir'],['🤲 Çırağı yanına al (30 akçe)','al',S.para<30?'paran yok':''],['🚶 Karışma','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Çocuğun iniltisi arkandan geldi.');if(k==='gir'){egEkle('sert');if(sans(.4,'hitabet',600)){nm(2);return {anlat:'Ustayı yatıştırdın. Kayış yere düştü.',soz:'Haklısın… Ben de böyle büyüdüm, o yüzden.'};}return {kavga:{ad:'Öfkeli demirci',hasar:10,can:85,ek:0}};}
  para(-30);egEkle('comert');kz('zanaat',6);return {anlat:'Çırağın borcunu ödeyip yanına aldın. Akşam sana demir dövmenin inceliklerini anlattı.',soz:'Ustamdan öğrendiğim her şey senin olsun!',chg:[['🔨 Zanaat bilgisi',true]]};}});
ekle({id:'h_dul',yer:['banka'],w:3,kur:()=>({ad:'Dul kadın',kim:'Sarrafın kapısında',p:P('kiz','dl'+S.gun,'korkmus'),
 anlat:'Siyahlar içinde bir kadın sarrafın önünde ağlıyor. Ölen kocasının borcu için evine el konacakmış.',soz:'Üç çocuğum var… Nereye gideriz?',
 sec:[['🤲 Borcu öde (150 akçe)','ode',S.para<150?'paran yok':''],['⚖ Sarrafla pazarlık et','pazar'],['💰 Senedi sen satın al','senet',S.para<80?'paran yok':'']]}),
 sec:(k)=>{if(k==='ode'){para(-150);egEkle('comert',2);nm(4);return {anlat:'Borcu kapattın. Kadın elini öpmek istedi, izin vermedin.',soz:'Çocuklarım her gece senin için dua edecek.',ruh:'mutlu'};}
  if(k==='pazar'){if(sans(.4,'hitabet',600)){para(-60);nm(2);return {anlat:'Sarraf borcun yarısını sildi; kalanını sen ödedin.',soz:'Sözün yeter, efendi. Bu seferlik.'};}return {anlat:'Sarraf yumuşamadı.',soz:'Duygularla hesap kapanmaz.'};}
  para(-80);egEkle('hirs');return {anlat:'Senedi ucuza aldın. Ev artık sana borçlu.',soz:'(Kadın ne olduğunu anlamadı bile.)',chg:[['📜 Bir borç senedi',true]]};}});
ekle({id:'h_senet',yer:['banka'],w:2,kur:()=>({ad:'Şık giyimli adam',kim:'Sarrafta',p:P('tuccar','sn'+S.gun,'mutlu'),
 anlat:'Şık giyimli bir adam elinde mühürlü bir senet; acelesi var, yarı fiyatına bozdurmak istiyor.',soz:'Venedikli bir bankerin senedi. 400 akçe eder; 200’e senin.',
 sec:[['💰 Al (200 akçe)','al',S.para<200?'paran yok':''],['🔎 Mühre dikkatle bak','bak'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak();if(k==='bak'){egEkle('kusku');if(eg().kusku>=2||sans(.3,'bilgi',500)){nm(2);ara(-3);return {anlat:'Mührün kenarı titrek; mum yeni dökülmüş. Sahte! Adam fark ettiği an kalabalığa karıştı.',soz:'(Sarraf sana minnetle baktı.)'};}return {anlat:'Mühür sana gerçek gibi geldi.',soz:'Gördün mü? Halis!'};}
  para(-200);if(R()<.5){para(400);return {anlat:'Senet gerçekmiş! Ertesi gün 400 akçeye bozdurdun.',soz:'İyi iş!'};}nm(-1);return {anlat:'Ertesi gün senedin sahte olduğu anlaşıldı. 200 akçe havaya uçtu.',soz:'(Adamı bir daha gören olmadı.)',ruh:'kizgin'};}});
ekle({id:'h_muhacir',yer:['kapi'],w:3,kur:()=>({ad:'Göçmen baba',kim:'Şehir kapısında',p:P('delikanli','mh'+S.gun,'korkmus'),
 anlat:'Kapıda yorgun bir aile: köyleri yanmış, şehre girmek istiyorlar. Muhafız geçiş ücreti istiyor.',soz:'Bir avuç akçemiz bile kalmadı… Çocuklar donacak.',
 sec:[['🤲 Geçiş ücretini öde (20)','ode',S.para<20?'paran yok':''],['🗣 Muhafızla konuş','konus'],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Aile kapının dışında kaldı.');if(k==='ode'){para(-20);egEkle('comert');nm(2);try{halkGonulEkle&&halkGonulEkle(S.sehir,2);}catch(e){}return {anlat:'Ücreti ödedin; aile şehre girdi.',soz:'Adını bilmiyorum ama yüzünü unutmayacağım.',ruh:'mutlu'};}
  if(tanindi()||sans(.35,'hitabet',600)){nm(1);return {anlat:'Muhafız seni tanıdı, aileyi ücretsiz içeri aldı.',soz:'Sizin hatırınıza, efendim.'};}return {anlat:'Muhafız kılıcına davrandı.',soz:'Kapı işine karışma, yabancı!',ruh:'kizgin'};}});
ekle({id:'h_kapihara',yer:['kapi'],w:2,kur:()=>({ad:'Kapı muhafızı',kim:'Nöbette',p:P('haydut','kh'+S.gun,'kizgin'),
 anlat:'Nöbetçi yolunu kesti; yükünü yokluyor.',soz:'Bu yükün kâğıdı eksik. Ya 30 akçe bırakırsın ya da her şey zapt olur.',
 sec:[['💰 30 akçe bırak','ode',S.para<30?'paran yok':''],['🗡 Tehdit et','tehdit'],['📜 Lorda şikâyet et','sikayet']]}),
 sec:(k)=>{if(k==='ode'){para(-30);return {anlat:'Akçeleri cebine attı, yolu açtı.',soz:'Hayırlı işler.'};}
  if(k==='tehdit'){egEkle('sert');if(sans(.35+egB('sert'),'dovus',700)||tanindi()){nm(1);return {anlat:'Gözlerinin içine baktın; adam geri çekildi.',soz:'Tamam, tamam… geç.',ruh:'korkmus'};}return {kavga:{ad:'Kapı muhafızı',hasar:9,can:75,ek:0}};}
  lordIl(S.sehir,3);nm(1);ara(2);return {anlat:'Lorda şikâyet ettin. Muhafız bir hafta zindana atıldı.',soz:'(Ama kapıdaki arkadaşları seni hiç sevmedi.)'};}});
ekle({id:'h_sike',yer:['arena'],w:2,sart:()=>(S.itibar||0)>=30,kur:()=>({ad:'Bahisçi',kim:'Tribün altında',p:P('tuccar','bh'+S.gun,'mutlu'),
 anlat:'Bahisçi seni arena tribününün altına çekti; yarınki dövüşte yere yatmanı istiyor.',soz:'300 akçe. Üçüncü turda düşersin, kimse anlamaz.',
 sec:[['💰 Kabul et','kabul'],['❌ Reddet','ret'],['🏛 Arena ağasına söyle','ihbar']]}),
 sec:(k)=>{if(k==='kabul'){para(300);egEkle('hirs',2);nm(-6);ara(5);return {anlat:'Ertesi gün üçüncü turda yere düştün. Tribünden yuhalar yükseldi.',soz:'Akıllı adamsın. Yine iş olursa bulurum seni.',ruh:'mutlu'};}
  if(k==='ihbar'){egEkle('sert');nm(4);kz('hitabet',3);return {anlat:'Arena ağası bahisçiyi kapı dışarı ettirdi.',soz:'Seni hatırlayacağım. Hem de nasıl…',ruh:'kizgin'};}
  nm(1);return {anlat:'Kibarca reddettin.',soz:'Pişman olacaksın.'};}});
ekle({id:'h_dilekce',yer:['lord'],w:2,kur:()=>({ad:'Köylü ihtiyar',kim:'Salonun kapısında',p:P('tuccar','dk'+S.gun,'korkmus'),
 anlat:'Yaşlı bir köylü buruşuk bir dilekçe uzatıyor: köyün vergisi ikiye katlanmış.',soz:'Beni içeri almıyorlar. Sen girersen… lorda bunu verir misin?',
 sec:[['📜 Dilekçeyi lorda ver','ver'],['💬 Köylüye para ver, gönder','para',S.para<20?'paran yok':''],['🚶 Geç','uzak']]}),
 sec:(k)=>{if(k==='uzak')return uzak('Köylü kapıda bekledi durdu.');if(k==='para'){para(-20);egEkle('comert');return {anlat:'Köylünün avucuna 20 akçe koydun.',soz:'Allah senden razı olsun… ama köy hâlâ aç.'};}
  egEkle('comert');if(R()<.5){lordIl(S.sehir,-3);nm(3);try{halkGonulEkle&&halkGonulEkle(S.sehir,3);}catch(e){}return {anlat:'Lord dilekçeyi okudu, kaşları çatıldı; ama vergiyi indirdi.',soz:'Bir dahakine halkın sözcüsü olmadan gel.',ruh:'kizgin'};}
  lordIl(S.sehir,4);nm(2);return {anlat:'Lord dilekçeyi okuyup güldü: kâtibin hatasıymış.',soz:'Halkı dinlemen iyi. Bunu unutmam.',ruh:'mutlu'};}});

/* ================= KANCA TETİKLEYİCİ ================= */
let son='';
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.olay161&&!S.konusma&&!S.sohbet&&!S.duello&&!S.savas&&!S.hikayeKart&&!S.olum&&!S.aktif){
 const pn=S.panel||'';const key=S.sehir+'|'+pn;if(key!==son){son=key;if(pn){const L=K();const i=L.findIndex(k=>!k.yol&&k.c===S.sehir&&k.pn===pn&&!(k.erken&&S.gun<k.erken));
  if(i>=0){const k=L[i];const E=O.OLAY.find(x=>x.id===k.ev);if(E){L.splice(i,1);S.kanca204Akt=k;try{O.olayBaslat(E,false);S.olay161.baslik='Yan görev';}catch(e){}}}}}}}catch(e){if(window.console)console.error('hk204',e);}
 return _r.apply(this,arguments);};

/* ===== YEREL DİL: hikâye metinleri şehrin kültürüne göre ===== */
const ISLAM=['osm','saf','kir'];
const IPEK={osm:'Bursa ipeği',saf:'Kâşân ipeği',kir:'Kefe ipeği',ven:'Floransa ipeği',ita:'Floransa ipeği',fra:'Lyon ipeği',alm:'Flaman kumaşı',mos:'Buhara ipeği',leh:'Danzig kumaşı'};
const BATI=[[/Kadıya/g,'Yargıca'],[/kadıya/g,'yargıca'],[/kadıyı/g,'yargıcı'],[/Kadı(?![A-Za-zçğıöşüÇĞİÖŞÜâîû])/g,'Yargıç'],[/kadı(?![A-Za-zçğıöşüÇĞİÖŞÜâîû])/g,'yargıç'],
 [/[Ss]ubaşı/g,m=>m[0]==='S'?'Muhafız başı':'muhafız başı'],[/muhtesibe/g,'çarşı kâhyasına'],[/muhtesibin/g,'çarşı kâhyasının'],[/[Mm]uhtesip/g,m=>m[0]==='M'?'Çarşı kâhyası':'çarşı kâhyası'],
 [/yeniçeri/g,'paralı asker'],[/Yeniçeri/g,'Paralı asker'],[/sipahi/g,'şövalye'],[/Sipahi/g,'Şövalye'],[/tımarını/g,'malikânesini'],[/tımar/g,'malikâne'],
 [/[Cc]ami/g,m=>m[0]==='C'?'Kilise':'kilise'],[/[Dd]erviş/g,m=>m[0]==='D'?'Keşiş':'keşiş'],[/imam/g,'papaz'],[/Allah Allah/g,'Tanrım'],[/Allah/g,'Tanrı'],[/şehit/g,'savaşta düştü'],
 [/Barbaros'un reislerinden kalma/g,'eski bir korsandan kalma'],[/mehter/g,'davullar'],[/akıncı/g,'süvari']];
function yerel(m){if(!m||typeof m!=='string')return m;let k='osm';try{k=SEHIR_KULTUR(S.sehir);}catch(e){}
 m=m.replace(/Bursa ipeği/g,IPEK[k]||'Bursa ipeği');if(ISLAM.includes(k))return m;BATI.forEach(([r,y])=>{m=m.replace(r,y);});return m;}
function yerellestir(o){if(!o||o._yr===S.sehir)return;['anlat','soz','kim','ad'].forEach(f=>{if(o[f])o[f]=yerel(o[f]);});if(o.sec)o.sec=o.sec.map(x=>[yerel(x[0])].concat(x.slice(1)));o._yr=S.sehir;}
window.__yerel204=yerel;
{const _ry=render;render=function(){try{if(S&&S.ekran==='oyun'){if(S.olay161){if(S.olay161._yr&&S.olay161._sv!==S.olay161.soz)S.olay161._yr=null;yerellestir(S.olay161);S.olay161._sv=S.olay161.soz;}if(S.konusma)yerellestir(S.konusma);}}catch(e){}return _ry.apply(this,arguments);};}

/* ================= GİZLENEN MEKÂNLAR ================= */
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
const mk=gfn('mekanlar');if(mk){window.__mkTmp=function(c){return mk.apply(this,arguments).filter(m=>m.tur!=='hamam'&&m.tur!=='eglence');};try{(0,eval)('mekanlar=window.__mkTmp');}catch(e){}}

/* ================= KARAKTERDE EĞİLİM ================= */
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.eg204{display:flex;gap:6px;margin:0 0 8px}.eg204 span{flex:1;text-align:center;background:rgba(255,255,255,.05);border-radius:9px;padding:5px 2px;font-size:12px}.eg204 b{display:block;font-size:16px}`;document.head.appendChild(css);
const _r2=render;render=function(){const x=_r2.apply(this,arguments);try{if(UI.sekme==='karakter'&&!S.panel){const app=document.getElementById('app');if(!app.querySelector('.eg204')){const e=eg();const d=document.createElement('div');d.className='eg204';
 d.innerHTML=Object.keys(EG).map(k=>`<span><b>${EG[k][0]} ${e[k]||0}</b>${EG[k][1]}</span>`).join('');const at=app.querySelector('.at203c');const h3=app.querySelector('.win h3');
 if(at&&at.parentNode)at.parentNode.insertBefore(d,at.nextSibling);else if(h3)h3.parentNode.insertBefore(d,h3.nextSibling);}}}catch(e){}return x;};
})();
