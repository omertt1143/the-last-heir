/* ================= DÖNEMİN İNSANLARI: TARİHÎ KARŞILAŞMALAR ================= */
/* sehir: bulunduğu şehir (yıla göre değişebilir), bas/son: yaşadığı ya da orada bulunduğu yıllar, nam: kabul için gereken nam derecesi */
const SAHISLAR=[
 {id:'mustafa',ad:'Şehzade Mustafa',unvan:'Amasya sancakbeyi, padişahın büyük oğlu',sehir:'amasya',son:1553.7,nam:1,p:{tip:'lord',kul:'osm',seed:'sehzade-mustafa',elb:'#1f5a3a',yas:38},
  giris:'"Sancağıma hoş geldin yiğit. Askerlerim adını duymuş. Söyle bakalım, bu topraklarda ne ararsın?"',
  sec:[{m:'Sana kılıcımı sunarım şehzadem.',o:'"Kılıcın kınında kalsın; vakti gelince çağırırım. Al şu keseyi, adamlarına dağıt. Unutma: bu ülkenin adaleti tek bir adamın keyfine bırakılmamalı."',e:{para:250,itibar:40,beceri:{dovus:10}}},
   {m:'Babanızla aranızdaki dedikodular doğru mu?',o:'Şehzade bir an sustu. "Saray dedikodu kuyusudur. Ben babamın kuluyum; ama kuyunun dibinde yılanlar var." Sesi yorgundu. Bu sözleri kimseye söylememeye yemin ettin.',e:{itibar:20,beceri:{siyaset:18}}},
   {m:'Muhlisî mahlasıyla şiir yazdığınızı duydum.',o:'Yüzü aydınlandı. "Demek şiirimi bilen var!" Bir beyit okudu, sonra kendi eliyle yazdığı bir varakla birlikte sana ipek bir kumaş hediye etti.',e:{itibar:30,beceri:{hitabet:15},stok:{kumas:2}}}]},
 {id:'sinan',ad:'Mimar Sinan',unvan:'Mimarbaşı',sehir:'istanbul',son:1588.3,nam:0,p:{tip:'tuccar',kul:'osm',seed:'mimar-sinan',yas:62},
  giris:'Tozlu bir kaftanla iskelenin dibinde, elinde bir pergel. "Yolunu kaybetmiş gibisin evlat. Burada taş konuşur, insan susar. Ne istersin?"',
  sec:[{m:'Kubbenin ayakta durmasının sırrı nedir?',o:'"Yük yalnız aşağı inmez, yana da kaçar. Onu yarım kubbelerle, payelerle, ağırlık kulelerle toplarsın. Gözün göremediği yüke saygı duymayan kubbe çöker." Avucuna bir kâğıt parçasına çizdiği bir kesit bıraktı.',e:{beceri:{bilgi:20,zanaat:10}}},
   {m:'Şantiyede bir hafta çalışmak isterim.',o:'Sinan seni taş ustalarının yanına verdi. Bir hafta boyunca kireç taşıdın, kalıp çaktın. Ellerin nasır tuttu, ama keseye de bir şeyler girdi.',e:{para:90,beceri:{zanaat:18,dovus:4},gun:7}},
   {m:'Sana kereste getirdim, ustam. (10 kereste)',need:{kereste:10},o:'"Tersane de istiyor, cami de. Allah razı olsun." Kâtibine seslendi; keresten piyasanın iki katına alındı ve adın inşaat defterine yazıldı.',e:{para:200,itibar:35}}]},
 {id:'ebussuud',ad:'Ebussuud Efendi',unvan:'Şeyhülislam',sehir:'istanbul',son:1574.6,nam:2,p:{tip:'tuccar',kul:'osm',seed:'ebussuud-efendi',yas:60},
  giris:'Kitaplarla dolu bir odada, gözlüğünü indirip seni süzdü. "Derdini kısa söyle evladım; kapıda bekleyen yüz fetva var."',
  sec:[{m:'Bir lordun haksız vergisine karşı ne yapmalı?',o:'"Kanun padişahındır, ama şeriat Allah\'ın. Haksızlığı kadıya götür; kadı dinlemezse divana. Kılıçla değil, kalemle." Sözleri sende derin iz bıraktı.',e:{beceri:{siyaset:20,hitabet:10}}},
   {m:'Ticarette kâr nereye kadar helal?',o:'"Malın gerçek değerini gizlersen haram, hünerinle kazanırsan helal. Para vakfı caizdir; parayı işletmek tembel bırakmaktan iyidir." Bu fetva tüccarlar arasında sana kapı açar.',e:{beceri:{ticaret:18},itibar:15}},
   {m:'Medreseye 100 akçe bağışlamak isterim.',m2:100,o:'"Hayrın kabul olsun." Adın vakıf defterine yazıldı; ulema arasında sözün artık dinleniyor.',e:{para:-100,itibar:60}}]},
 {id:'mihrimah',ad:'Mihrimah Sultan',unvan:'Padişahın kızı',sehir:'istanbul',son:1578.1,nam:3,p:{tip:'kiz',kul:'osm',seed:'mihrimah-sultan',elb:'#5a2a7a',ruh:'mutlu'},
  giris:'Bir kafesin ardından yumuşak ama buyurgan bir ses: "Babamın serhatlerinde adını duyduğum kişi sen misin? Anlat bakalım, dünya nasıl bir yer?"',
  sec:[{m:'Seferleri ve şehirleri anlattım.',o:'Uzun uzun dinledi, sorular sordu. "Benim gözüm burada, kulağım sende. Hazineden sana bir hilat çıkarılsın."',e:{itibar:50,beceri:{hitabet:15},para:150}},
   {m:'Vakfınız için Üsküdar\'daki camiye yardım edeyim. (300 akçe)',m2:300,o:'"Sinan ağa iyi iş çıkarıyor; senin gibi hayır sahipleri olunca daha da iyi." Sarayda adın artık iyi anılıyor.',e:{para:-300,itibar:110}}]},
 {id:'sokollu',ad:'Sokollu Mehmed Paşa',unvan:'Rumeli beylerbeyi, sonra vezir',sehir:()=>yilNow()<1555.5?'sofya':'istanbul',son:1579.8,nam:2,p:{tip:'lord',kul:'osm',seed:'sokollu-mehmed',elb:'#7a1f1f',yas:44},
  giris:'Uzun boylu, ağır başlı bir paşa. Önünde haritalar. "Gel bakalım. Sınırları bilen adam bana lazım. Ne gördün, ne duydun?"',
  sec:[{m:'Düşman sınırlarında gördüklerimi anlattım.',o:'Haritaya birkaç işaret koydu. "Gözün keskin. Sana bir ferman yazdırıyorum; Rumeli kalelerinde ekmeğin ve suyun hazır olsun."',e:{itibar:45,beceri:{taktik:15}}},
   {m:'Don ile İdil\'i bir kanalla birleştirmek mümkün mü?',o:'Gözleri parladı. "Sen de mi düşündün bunu? Bir gün o kanalı kazacağım; gemilerimiz Hazar\'a çıkacak." Seni hatırlayacak.',e:{itibar:30,beceri:{bilgi:15,siyaset:10}}}]},
 {id:'matrakci',ad:'Matrakçı Nasuh',unvan:'Nakkaş, matematikçi, silahşor',sehir:'istanbul',son:1564.1,nam:0,p:{tip:'tuccar',kul:'osm',seed:'matrakci-nasuh',yas:70},
  giris:'Yaşlı ama dimdik bir adam; bir elinde fırça, diğerinde matrak sopası. "Gel! Kılıç mı öğrenmek istersin, şehir resmi mi?"',
  sec:[{m:'Bana matrak oyununu öğret.',o:'Bir öğleden sonra boyunca sopalarla seni avluda koşturdu. "Gözün kılıçtan önce gitsin!" Akşam her yerin morarmıştı, ama hamlelerin hızlandı.',e:{beceri:{dovus:22,binicilik:5}}},
   {m:'Sefer menzillerini nasıl çiziyorsun?',o:'Beyân-ı Menâzil\'den sayfalar gösterdi: her konak, her köprü, her kale kuş bakışı. "Yolu bilen, yarı yolu yürümüştür." Yolculukların artık daha kısa sürecek.',e:{beceri:{izsurme:15,bilgi:10},ozel:'harita'}}]},
 {id:'piri',ad:'Pîrî Reis',unvan:'Kaptan ve haritacı',sehir:'kahire',son:1553.0,nam:1,p:{tip:'tuccar',kul:'osm',seed:'piri-reis',yas:80},
  giris:'Seksenini aşmış bir denizci, masasında eski bir harita. "Bu harita Kolomb\'un haritasından kopyalandı, bilir misin? Otur, yaşlı bir reisin hikâyesini dinle."',
  sec:[{m:'Kitab-ı Bahriye\'yi anlatır mısın?',o:'Saatlerce limanları, rüzgârları, sığlıkları anlattı. "Deniz affetmez, ama bilene yol gösterir." Defterine bir sürü not aldın.',e:{beceri:{bilgi:25,izsurme:10}}},
   {m:'Bir kopya harita satın alayım. (200 akçe)',m2:200,o:'Titreyen elleriyle bir deri parçasına Akdeniz ve Karadeniz kıyılarını çizdi. Bu harita yollarını kısaltacak.',e:{para:-200,ozel:'harita',itibar:10}}]},
 {id:'fuzuli',ad:'Fuzûlî',unvan:'Şair',sehir:'bagdat',son:1556.0,nam:0,p:{tip:'tuccar',kul:'osm',seed:'fuzuli-sair',yas:60},
  giris:'Kerbelâ yolunda yorgun bir şair. "Padişahın verdiği dokuz akçelik maaşı alamadım. Selam verdim, rüşvet değildir diye almadılar. Halimi kimse sormaz; sen mi soracaksın?"',
  sec:[{m:'Maaşını kendi kesemden vereyim. (50 akçe)',m2:50,o:'Gözleri doldu. "Bu dünyada vefa kalmış." Senin için bir gazel söyledi; Bağdat\'ın kahvehanelerinde adın onunla anılacak.',e:{para:-50,itibar:35,beceri:{hitabet:10}}},
   {m:'Leylâ ile Mecnûn\'dan bir şey oku.',o:'Okudu. Aşkın acısını ilk kez bu kadar yakından duydun. Söz ustalığın arttı.',e:{beceri:{hitabet:20}}}]},
 {id:'michelangelo',ad:'Michelangelo Buonarroti',unvan:'Heykeltıraş ve mimar',sehir:'roma',son:1564.1,nam:2,p:{tip:'tuccar',kul:'ita',seed:'michelangelo-b',yas:76},
  giris:'Toz içinde, kır sakallı, aksi bir ihtiyar. "Bir Türk mü? Sultan Bayezid bir zamanlar beni Haliç\'e köprü yapmaya çağırmıştı. Gitmedim. Belki de gitmeliydim. Ne istiyorsun?"',
  sec:[{m:'Aziz Petrus kubbesi nasıl gidiyor?',o:'"Papalar ölür, kubbe kalır. Ben ölmeden kasnağı bitireceğim." Çizimlerini gösterdi; taşın içindeki heykeli nasıl gördüğünü anlattı.',e:{beceri:{zanaat:15,bilgi:15}}},
   {m:'Bir eskiz satın alayım. (300 akçe)',m2:300,o:'Homurdanarak bir kâğıda bir el çizdi ve imzaladı. Bu kâğıt Avrupa saraylarında kapı açar.',e:{para:-300,itibar:90}}]},
 {id:'tiziano',ad:'Tiziano Vecellio',unvan:'Ressam',sehir:'venedik',son:1576.6,nam:1,p:{tip:'lord',kul:'ita',seed:'tiziano-v',elb:'#1a1a1a',yas:62},
  giris:'Atölyesi boya ve terebentin kokuyor. "Kanuni\'nin portresini benim atölyem yaptı, biliyor musun? Şimdi de imparatorlar sıra bekliyor. Sen ne istersin, yolcu?"',
  sec:[{m:'Portremi yap. (400 akçe)',m2:400,o:'Üç gün poz verdin. Tuvalde gördüğün adam senden daha cesur bakıyordu. Portren Venedik\'te konuşuluyor.',e:{para:-400,itibar:120,ozel:'portre',gun:3}},
   {m:'Renkleri nasıl bu kadar canlı yapıyorsun?',o:'"Kat kat. Sabırla. Bazen parmakla." Gülümsedi. Sabrın sanatını öğrendin.',e:{beceri:{zanaat:10,hitabet:5}}}]},
 {id:'cellini',ad:'Benvenuto Cellini',unvan:'Kuyumcu ve heykeltıraş',sehir:'floransa',son:1571.1,nam:1,p:{tip:'delikanli',kul:'ita',seed:'cellini-b',yas:52},
  giris:'Kibirli bir sırıtışla tezgâhından baktı. "Perseus\'u gördün mü? Dünyada eşi yok. Benim yaptığım bir yüzüğe ancak krallar layık. Paran var mı?"',
  sec:[{m:'Bir mücevherli yüzük al. (260 akçe)',m2:260,o:'"Bu fiyata kimseye vermem; ama yüzün hoşuma gitti." Avucuna altın ve yakuttan bir yüzük bıraktı.',e:{para:-260,stok:{mucevher:1}}},
   {m:'Perseus\'un dökümünü anlat.',o:'Fırının nasıl çöktüğünü, evdeki bütün kalay tabakları nasıl erittiğini anlattı. Yarısı yalan olsa da zanaatın hakkında çok şey öğrendin.',e:{beceri:{zanaat:20}}}]},
 {id:'cosimo',ad:'I. Cosimo de\' Medici',unvan:'Floransa dükü',sehir:'floransa',son:1574.3,nam:2,p:{tip:'lord',kul:'ita',seed:'cosimo-medici',elb:'#7a1f1f',yas:34},
  giris:'Soğuk bakışlı genç dük, defterlerini kapattı. "Floransa\'da her şey bir hesaptır. Sen hangi hanede durursun?"',
  sec:[{m:'Levant ticaretinde ortaklık öneririm.',o:'"Tüccarlarım Osmanlı limanlarına girmek istiyor. Sen kapı olursan ben de sana kapı olurum." Bankasından bir poliçe verdi.',e:{para:200,beceri:{ticaret:15},itibar:25}},
   {m:'Bankacılığın sırlarını sorarım.',o:'"Para hiç uyumaz; uyuyan para ölür." Çift kayıtlı defter tutmayı gösterdi.',e:{beceri:{ticaret:20,bilgi:5}}}]},
 {id:'doria',ad:'Andrea Doria',unvan:'Amiral, Cenova\'nın efendisi',sehir:'cenova',son:1560.9,nam:1,p:{tip:'lord',kul:'ita',seed:'andrea-doria',elb:'#1f3a5a',yas:84},
  giris:'Seksenini geçmiş, aksakallı bir amiral. "Barbaros\'la denizde yıllarca kovalaştık. Bir Türk\'ün buraya kadar gelmesi... cesaret mi, ahmaklık mı?"',
  sec:[{m:'Preveze\'yi kendi ağzından anlat.',o:'Gözleri sertleşti. "Rüzgâr onun yanındaydı. Bir daha olsa yine çekilirdim; gemi bir kere batar." Deniz savaşının mantığını öğrendin.',e:{beceri:{taktik:22}}},
   {m:'Kılıç kılıca bir ders isterim.',o:'Yaşına rağmen bileği demir gibiydi. Seni üç kez yere indirdi, sonra kahkahayla elini uzattı.',e:{beceri:{dovus:15},itibar:20}}]},
 {id:'nostradamus',ad:'Nostradamus',unvan:'Hekim ve kâhin',sehir:'marsilya',son:1566.5,nam:1,p:{tip:'tuccar',kul:'fra',seed:'nostra-damus',yas:48},
  giris:'Salon\'dan Marsilya\'ya gelmiş bir hekim; bir kâsede su, bir bakır üçayak. "Yıldızlar senden söz ediyor, yolcu. Bir sorun mu var, bir kaderin mi?"',
  sec:[{m:'Geleceği söyle. (50 akçe)',m2:50,o:'kehanet',e:{para:-50,ozel:'kehanet'}},
   {m:'Vebaya karşı ilacın ne?',o:'"Gül yaprağı, temiz su, kaynamış çarşaf, ölüleri yakmak." Sihir değil, temizlik. Hekimliğe dair çok şey öğrendin.',e:{beceri:{bilgi:18}}}]},
 {id:'henri',ad:'II. Henri',unvan:'Fransa kralı',sehir:'paris',son:1559.5,nam:3,p:{tip:'padisah',kul:'fra',seed:'henri-ii'},
  giris:'Louvre\'un salonunda, siyah beyaz giysili, uzun yüzlü bir kral. "Sultan Süleyman\'ın dostlarına Fransa\'nın kapısı açıktır. Ne getirdin bize?"',
  sec:[{m:'Padişahın serhatlerinden haber getirdim.',o:'Kral dikkatle dinledi. "Habsburglara karşı aynı gemideyiz." Sana bir altın zincir taktı.',e:{itibar:80,stok:{kolye:1}}},
   {m:'Majeste, mızrak turnuvalarından uzak durun.',o:'Kral güldü. "Bir kâhin de böyle demişti. Ama kral olan atından inmez." Yine de sözlerini unutmayacak.',e:{itibar:40,ozel:'uyari'}}]},
 {id:'catherine',ad:'Catherine de\' Medici',unvan:'Fransa kraliçesi',sehir:'paris',son:1589.0,nam:3,p:{tip:'kiz',kul:'ita',seed:'caterina-medici',elb:'#1a1a1a'},
  giris:'Siyah giysili, keskin zekâlı bir kraliçe. "Kocam turnuvalarla, ben de insanlarla oynarım. Sen hangi taşsın?"',
  sec:[{m:'Saray entrikalarında bana yol göster.',o:'"Kimseye bütün gerçeği söyleme; herkese biraz söyle." Siyaset üstüne öyle şeyler öğrendin ki ürperdin.',e:{beceri:{siyaset:25}}},
   {m:'Floransa\'dan haber getirdim.',o:'Memleketini anınca yüzü yumuşadı. Seni sarayın dostları arasına yazdırdı.',e:{itibar:50,beceri:{hitabet:8}}}]},
 {id:'ivan',ad:'IV. İvan',unvan:'Moskova çarı',sehir:'moskova',son:1584.2,nam:2,p:{tip:'padisah',kul:'mos',seed:'ivan-grozny'},
  giris:'Kremlin\'in loş salonunda delici gözlü genç bir çar. "Kazan\'ı aldım, sırada Astrahan var. Tatarların ve Türklerin dili bende. Sen kimin adamısın?"',
  sec:[{m:'Kimsenin. Ama size kürk ticareti öneririm.',o:'"Kürkün değerini bilen adam!" Hazinedarına işaret etti; elinde bir deste samur kürküyle çıktın.',e:{stok:{kurk:2},beceri:{ticaret:10},itibar:30}},
   {m:'Ordunuzun strelets tüfekçilerini görmek isterim.',o:'Çar seni talim meydanına götürdü. Tüfekçilerin dizi dizi ateşini izledin; ateşli silahların gücünü anladın.',e:{beceri:{taktik:20},itibar:20}}]},
 {id:'tahmasp',ad:'Şah Tahmasp',unvan:'Safevi şahı',sehir:()=>yilNow()<1555?'tebriz':'kazvin',son:1576.4,nam:2,p:{tip:'padisah',kul:'saf',seed:'sah-tahmasp'},
  giris:'İpek halılarla döşeli bir divanhanede, tacının kızıl külahı göğe uzanan şah. "Rum\'dan gelen bir yolcu. Söyle, Süleyman benim hakkımda ne diyor?"',
  sec:[{m:'Barıştan yanayım, Şahım.',o:'"Barış... Amasya\'da bir gün imzalanabilir." Sana Kâşan işi bir halı hediye etti.',e:{stok:{hali:1},itibar:40,beceri:{siyaset:10}}},
   {m:'Nakkaşhanenizi görmek isterim.',o:'Sultan Muhammed\'in, Ağa Mirek\'in minyatürlerini gördün. Şah, Şehnâme\'sinden sayfalar çevirdi. Gözün inceliğe alıştı.',e:{beceri:{zanaat:12,bilgi:12}}}]},
 {id:'ferdinand',ad:'I. Ferdinand',unvan:'Roma kralı, Habsburg arşidükü',sehir:'viyana',son:1564.5,nam:2,p:{tip:'padisah',kul:'alm',seed:'ferdinand-i'},
  giris:'Hofburg\'da sakallı, yorgun bir hükümdar. "Macaristan için Sultan\'a her yıl haraç ödüyorum. Bir Osmanlı tebaası burada ne arar?"',
  sec:[{m:'Barış elçilerinize yol göstermek isterim.',o:'"Busbecq zaten İstanbul\'da. Ama sınırdaki gözler hiçbir zaman fazla değildir." Bir mühürlü mektup ve kese verdi.',e:{para:180,itibar:30}},
   {m:'Viyana surlarını gezmek isterim.',o:'1529\'dan beri yenilenen tabyaları gezdin. Kuşatma bilgin arttı.',e:{beceri:{taktik:18}}}]},
 {id:'zygmunt',ad:'II. Zygmunt August',unvan:'Lehistan kralı',sehir:'krakow',son:1572.5,nam:2,p:{tip:'padisah',kul:'leh',seed:'zygmunt-august'},
  giris:'Wawel\'de matemli bir kral; karısı Barbara\'yı yeni kaybetmiş. "Sevdiğini kaybetmenin ne demek olduğunu bilir misin yabancı?"',
  sec:[{m:'Bilirim. Ben de ailemi kaybettim.',o:'Uzun bir sessizlik oldu. "Demek ikimiz de yas tutuyoruz." Sana kendi atlarından birini verdi.',e:{stok:{binek:1},itibar:40,beceri:{hitabet:8}}},
   {m:'Lehistan ile Osmanlı arasında ticaret önerim var.',o:'"Ermeni tüccarlarım zaten Lviv\'den İstanbul\'a gidiyor. Sen de katıl." Bir geçiş izni yazdırdı.',e:{beceri:{ticaret:15},itibar:25}}]},
 {id:'devlet',ad:'Devlet Giray',unvan:'Kırım hanı',sehir:'bahcesaray',bas:1551.3,son:1577.5,nam:1,p:{tip:'padisah',kul:'kir',seed:'devlet-giray'},
  giris:'Bahçesaray\'ın çeşmeli avlusunda bir han. "Bozkırda at, kılıç ve söz sayılır. Hangisi sende var?"',
  sec:[{m:'At.',o:'"Göster bakalım!" Seninle yarıştı, kaybettin; ama gülerek sana bozkırın en iyi atlarından birini hediye etti.',e:{stok:{binek:1},beceri:{binicilik:15}}},
   {m:'Kılıç.',o:'Muhafızlarından biriyle seni dövüştürdü. Yenilmedin. "Bu adamı unutmayın!" diye bağırdı.',e:{beceri:{dovus:15},itibar:35}}]},
 {id:'sachs',ad:'Hans Sachs',unvan:'Ayakkabıcı ve usta şarkıcı',sehir:'nurnberg',son:1576.0,nam:0,p:{tip:'tuccar',kul:'alm',seed:'hans-sachs',yas:56},
  giris:'Tezgâhında bir çizme, kulağının arkasında bir kalem. "Gel otur! Bir çizme diker, bir de şiir yazarım. Hangisini istersin?"',
  sec:[{m:'Bir şarkı söyle.',o:'Lonca ustalarının şarkı okulunun kurallarıyla, Türklerle savaş üstüne bir şarkı söyledi. Söz ve ölçü üstüne çok şey kaptın.',e:{beceri:{hitabet:15}}},
   {m:'Deri işçiliğini göster.',o:'Bir öğleden sonra deri kesip diktin. "Kötü değil," dedi, "ama şairliğe daha yatkınsın."',e:{beceri:{zanaat:12}}}]}
];
const SAHIS_NAM=['Kimsesiz','Tanınan','Saygın','Nam salmış'];
function sahisSehir(P){return typeof P.sehir==='function'?P.sehir():P.sehir;}
function sahisVar(P){const y=yilNow();return y<P.son&&y>=(P.bas||0);}
function buradakiSahislar(){S.tanisilan=S.tanisilan||{};return SAHISLAR.filter(P=>sahisVar(P)&&sahisSehir(P)===S.sehir&&!S.tanisilan[P.id]);}
function sahisChipHTML(){const mesgul=!!S.aktif;return buradakiSahislar().filter(P=>nam()>=P.nam).map(P=>{return `<button class="chip sahis" data-a="tanisAc" data-id="${P.id}" ${mesgul?'disabled':''}>🪑 Yanına otur: ${P.ad}<small>${P.unvan} · sohbet et, soru sor</small></button>`;}).join('');}
function sonrakiTarih(){S.tarihDone=S.tarihDone||[];let en=null;TARIH.forEach((t,j)=>{if(!S.tarihDone.includes(j)&&t.y>yilNow()&&(!en||t.y<en.y))en=t;});return en;}
function tanisSec(i){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id),C=P.sec[i];if(!C||T.secildi!=null)return null;
 if(C.m2&&S.para<C.m2)return null;if(C.need&&!Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g]))return null;
 const e=C.e||{};let o=C.o;
 if(C.need)Object.keys(C.need).forEach(g=>{S.stok[g]-=C.need[g];});
 if(e.para)S.para+=e.para;if(e.itibar)itibarEkle(e.itibar);
 if(e.beceri)Object.keys(e.beceri).forEach(k=>kazan(k,e.beceri[k]));
 if(e.stok)Object.keys(e.stok).forEach(g=>{S.stok[g]=(S.stok[g]||0)+e.stok[g];});
 if(e.gun)for(let d=0;d<e.gun;d++)gunIsle();
 S.ozel=S.ozel||{};
 if(e.ozel==='harita')S.ozel.harita=true;
 if(e.ozel==='portre')S.ozel.portre=true;
 if(e.ozel==='uyari')S.ozel.uyari=true;
 if(e.ozel==='kehanet'){const t=sonrakiTarih();o=t?`Nostradamus suya uzun uzun baktı, sonra kapalı dizelerle konuştu. Sözleri çözdüğünde şunu anladın: <b>${Math.floor(t.y)} yılında</b> ${t.m}`:'Nostradamus suya baktı, ama hiçbir şey görmedi. "Senin önünde tarih değil, yalnız sen varsın."';
  if(t){gunlukYaz('🔮 Kehanet: '+Math.floor(t.y)+' yılında '+t.m);if(t.sok)S.dedikodu=[{gun:S.gun,kaynak:S.sehir,mesaj:'Kehanet: '+t.m.split(';')[0],durum:'bekliyor'}].concat(S.dedikodu||[]).slice(0,12);}}
 T.secildi=i;T.cevap=o;S.tanisilan[P.id]={gun:S.gun,yil:Math.floor(yilNow()),sec:i};
 gunlukYaz(`⭐ ${P.ad} ile tanıştın.`);
 return `${P.ad} ile karşılaşman tarih defterine yazıldı.`;}
function tanisHTML(){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id);const por=o=>portre(Object.assign({uid:'ts'},P.p,o||{}));
 let h=`<div class="win"><h3>⭐ ${P.ad}</h3><div class="loc">📍 ${CITIES[S.sehir].ad} › ${P.unvan}</div><div class="tx">`;
 h+=diyalogHTML(por({konusuyor:T.secildi==null}),P.ad,P.unvan,P.giris,'o');
 if(T.secildi!=null){const C=P.sec[T.secildi];h+=diyalogHTML(oyuncuPortre(),S.ad,'Sen',C.m,'sen')+diyalogHTML(por({ruh:'mutlu',konusuyor:true}),P.ad,P.unvan,T.cevap,'o');}
 h+=`</div>${sonHTML()}<div class="chips">`;
 if(T.secildi==null)h+=P.sec.map((C,i)=>{const ok=(!C.m2||S.para>=C.m2)&&(!C.need||Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g]));return `<button class="chip" data-a="tanisSec" data-i="${i}" ${ok?'':'disabled'}>💬 ${C.m}${C.m2?`<small>${C.m2} akçe${ok?'':' · paran yetmiyor'}</small>`:''}${C.need&&!ok?'<small>Elinde yeterince yok</small>':''}</button>`;}).join('');
 h+=`<button class="chip exit" data-a="tanisKapat">🚪 ${T.secildi==null?'Saygıyla geri çekil':'Veda et'}</button></div></div>`;return h;}
function sahislarAnsikHTML(){S.tanisilan=S.tanisilan||{};const y=yilNow();
 return `<h4>⭐ Dönemin insanları (${Object.keys(S.tanisilan).length}/${SAHISLAR.length} tanıştın)</h4><p class="note">Şehirleri gezdikçe dönemin gerçek insanlarına rastlarsın. Her biriyle bir kez konuşabilirsin; kimi namını, kimi keseni ister.</p><div class="sahisliste">`+SAHISLAR.map(P=>{const t=S.tanisilan[P.id],ol=y>=P.son,once=y<(P.bas||0);
  const durum=t?`✅ ${t.yil} yılında tanıştın`:ol?'✝ Artık hayatta değil ya da şehirden ayrıldı':once?'⏳ Henüz sahnede değil':`📍 ${CITIES[sahisSehir(P)].ad} · nam ${NAM[P.nam].ad}`;
  return `<div class="sahiskart ${t?'tanis':''}${ol&&!t?' gecti':''}">${portre(Object.assign({uid:'an'},P.p))}<div><b>${P.ad}</b><small>${P.unvan}</small><span>${durum}</span></div></div>`;}).join('')+`</div>`;}
