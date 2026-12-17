/* ===== Adım 22: dünya iki katına çıkıyor ===== */
Object.assign(KUL_RENK,{ita:'#f0904a',fra:'#6a8ae8',leh:'#e8608a'});
Object.assign(KUL_AD,{ita:'İtalya',fra:'Fransa',leh:'Lehistan'});
Object.assign(KUL_CARP,{ita:{okcu:1.08},fra:{suvari:1.15},leh:{suvari:1.18}});
Object.assign(CITY_EK,{
 kahire:{kul:'osm',b:3,lord:'Semiz Ali Paşa',unvan:'Mısır beylerbeyi',not:"Nil kıyısında koca şehir; 1517'den beri Osmanlı'nın. Baharat, şeker ve Hint malları buradan geçer."},
 sam:{kul:'osm',b:2,lord:'Derviş Paşa',unvan:'Beylerbeyi',not:'Hac yolunun başı; ünlü Şam çeliği ve ipekli kumaşlar.'},
 kudus:{kul:'osm',b:1,lord:'Mehmed Bey',unvan:'Sancakbeyi',not:"Kanuni'nin yeniden ördüğü surlar; üç dinin kutsal şehri, hacılarla dolu."},
 bagdat:{kul:'osm',b:2,lord:'Mehmed Paşa',unvan:'Beylerbeyi',not:"Dicle kıyısında eski hilafet şehri; 1534'te alındı. Fuzûlî'nin şehri."},
 erzurum:{kul:'osm',b:1,lord:'İskender Paşa',unvan:'Beylerbeyi',not:'Doğu sınırının kalesi; Safevi akınlarına karşı nöbet tutar.'},
 trabzon:{kul:'osm',b:1,lord:'Ayas Bey',unvan:'Sancakbeyi',not:"Karadeniz limanı; padişahın doğduğu şehir. Fındık, balık ve kereste."},
 sofya:{kul:'osm',b:2,lord:'Kara Mehmed Bey',unvan:'Kethüda',not:'Rumeli beylerbeyinin merkezi; Vitoşa eteğinde demir ve yün.'},
 kefe:{kul:'osm',b:2,lord:'Yahya Bey',unvan:'Sancakbeyi',not:'Karadeniz\'in en işlek limanı; kuzeyin kürkü ve buğdayı buradan İstanbul\'a gider.'},
 amasya:{kul:'osm',b:1,lord:'Lala Ahmed Bey',unvan:'Şehzade lalası',not:"Şehzadelerin sancağı; Yeşilırmak kıyısında kaya mezarları ve bağlar."},
 roma:{kul:'ita',b:3,lord:'Alessandro Farnese',unvan:'Kardinal',not:"Papalık şehri; Michelangelo'nun kubbesi yükseliyor, hacılar ve sanatçılar akın ediyor."},
 floransa:{kul:'ita',b:2,lord:'Bartolomeo Concini',unvan:'Dük sekreteri',not:"Medicilerin şehri; yünlü kumaş, bankacılar ve heykeltıraşlar."},
 napoli:{kul:'ita',b:3,lord:'Pedro de Toledo',unvan:'Kral naibi',not:"İspanya'nın elindeki kalabalık liman; zeytinyağı, şarap ve ipek."},
 cenova:{kul:'ita',b:2,lord:'Luca Spinola',unvan:'Doge',not:"Bankacılar ve gemiciler cumhuriyeti; Andrea Doria'nın donanması burada."},
 paris:{kul:'fra',b:3,lord:'François de Guise',unvan:'Dük',not:"Fransa kralının şehri; Sen kıyısında Louvre ve Notre-Dame. Osmanlı'nın müttefiki."},
 lyon:{kul:'fra',b:2,lord:'François de Tournon',unvan:'Kardinal',not:'İpek tezgâhları ve matbaalar şehri; İtalyan bankerlerin fuarları.'},
 marsilya:{kul:'fra',b:2,lord:'Claude de Tende',unvan:'Provence valisi',not:'Akdeniz limanı; Barbaros\'un donanması burada kışlamıştı.'},
 krakow:{kul:'leh',b:2,lord:'Jan Tarnowski',unvan:'Büyük hetman',not:'Wawel kalesi ve üniversite; Wieliczka tuzu ve bira.'},
 varsova:{kul:'leh',b:1,lord:'Mikołaj Radziwiłł',unvan:'Voyvoda',not:'Vistül kıyısında büyüyen Mazovya kenti; buğday ve kereste.'},
 lviv:{kul:'leh',b:1,lord:'Mikołaj Sieniawski',unvan:'Voyvoda',not:'Doğu ile batının çarşısı; Ermeni tüccarlar, kürk ve at.'}});
Object.assign(KOYLER,{
 kahire:[['bugday','Nil deltası'],['katir','Bulak'],['tuz','Natron vadisi']],sam:[['zeytin','Gûta'],['uzum','Zebedani'],['ipek','Lübnan dağları']],kudus:[['zeytin','Beytüllahim'],['bugday','Remle'],['uzum','Halil']],
 bagdat:[['bugday','Sevad'],['at','Arap aşiretleri'],['deri','Dicle kıyısı']],erzurum:[['at','Pasinler'],['demir','Kığı'],['yun','Tortum']],trabzon:[['balik','Sürmene'],['kereste','Maçka'],['uzum','Of']],
 sofya:[['demir','Samokov'],['yun','Vitoşa'],['arpa','Şehirköy']],kefe:[['balik','Azak kıyısı'],['tuz','Kefe tuzlası'],['bugday','Eski Kırım']],amasya:[['ipek','Merzifon'],['uzum','Yeşilırmak bağları'],['bugday','Suluova']],
 roma:[['bugday','Campagna'],['uzum','Frascati'],['zeytin','Tivoli']],floransa:[['yun','Mugello'],['uzum','Chianti'],['zeytin','Fiesole']],napoli:[['bugday','Puglia'],['zeytin','Calabria'],['balik','Sorrento']],cenova:[['balik','Liguria'],['zeytin','Riviera'],['kereste','Apeninler']],
 paris:[['bugday','Beauce'],['uzum','Champagne'],['kereste','Fontainebleau']],lyon:[['ipek','Ardèche'],['uzum','Beaujolais'],['arpa','Bresse']],marsilya:[['zeytin','Provence'],['tuz','Camargue'],['balik','Calanques']],
 krakow:[['tuz','Wieliczka'],['kereste','Tatra'],['bugday','Małopolska']],varsova:[['bugday','Mazovya'],['kereste','Kampinos'],['deri','Vistül kıyısı']],lviv:[['bugday','Podolya'],['at','Ukrayna bozkırı'],['kurk','Volhinya']]});
Object.assign(SEHIR_URETIM,{kahire:[['kumas',8],['mucevher',6],['sahtiyan',6]],sam:[['dimisk',6],['celik',6],['kumas',6]],bagdat:[['kumas',5],['hali',3]],kefe:[['kurk',3],['kumas',4]],sofya:[['kilic',5]],
 roma:[['mucevher',6],['sarap',6]],floransa:[['kumas',10],['kolye',6]],napoli:[['kumas',5],['sarap',6]],cenova:[['celik',4],['zeytinyagi',6]],
 paris:[['kumas',6],['mucevher',6],['sarap',6]],lyon:[['kumas',8]],marsilya:[['zeytinyagi',6],['sarap',5]],krakow:[['bira',6]],lviv:[['sahtiyan',5]]});
Object.assign(SEHIR_GORUNUM,{kahire:{tip:'nehir',kubbe:'#8a6a2a',yer:'Nil kıyısında, Mukattam tepesinin dibinde'},sam:{tip:'ova',kubbe:'#2f7a6a',yer:'Gûta bahçelerinin ortasında'},kudus:{tip:'tepe',kubbe:'#d4a84b',yer:'Taş surların içinde, tepeler üstünde'},
 bagdat:{tip:'nehir',kubbe:'#1f8ab0',yer:'Dicle kıyısında'},erzurum:{tip:'kale',kubbe:'#5a5a6a',yer:'Yüksek yaylada kale dibinde'},trabzon:{tip:'liman',kubbe:'#2f6a5a',yer:'Karadeniz kıyısında yamaçlarda'},sofya:{tip:'dag',kubbe:'#3f6a4a',yer:'Vitoşa dağının eteğinde'},
 kefe:{tip:'liman',kubbe:'#5a4a8a',yer:'Kırım\'ın doğu kıyısında'},amasya:{tip:'nehir',kubbe:'#2f7a4a',yer:'Yeşilırmak boğazında'},
 roma:{tip:'tepe',kubbe:'#8a6a4a',yer:'Yedi tepe ve Tiber kıyısı'},floransa:{tip:'nehir',kubbe:'#b5502e',yer:'Arno kıyısında'},napoli:{tip:'korfez',kubbe:'#c46a2e',yer:'Vezüv\'e bakan körfezde'},cenova:{tip:'liman',kubbe:'#8a3a22',yer:'Dağlarla deniz arasında'},
 paris:{tip:'nehir',kubbe:'#3a4a6a',yer:'Sen nehrinin adaları ve kıyıları'},lyon:{tip:'nehir',kubbe:'#5a4a6a',yer:'Ron ile Saône birleşiminde'},marsilya:{tip:'liman',kubbe:'#6a5a3a',yer:'Eski limanın çevresinde'},
 krakow:{tip:'kale',kubbe:'#2f6a4a',yer:'Wawel tepesinin dibinde'},varsova:{tip:'nehir',kubbe:'#6a2e3a',yer:'Vistül kıyısında'},lviv:{tip:'tepe',kubbe:'#3a6a5a',yer:'Kale tepesinin eteğinde'}});
(function(){const kop={kahire:'halep',sam:'halep',kudus:'belgrad',bagdat:'konya',erzurum:'ankara',trabzon:'izmir',sofya:'bursa',kefe:'selanik',amasya:'edirne',roma:'ankara',floransa:'edirne',napoli:'izmir',cenova:'selanik',paris:'konya',lyon:'edirne',marsilya:'selanik',krakow:'ankara',varsova:'konya',lviv:'belgrad'};for(const c in kop)SEHIR_YERLESIM[c]=JSON.parse(JSON.stringify(SEHIR_YERLESIM[kop[c]]));})();
Object.assign(HANLAR,{kahire:['Han el-Halili','Hacı Abdullah'],sam:['Esad Kervansarayı','Yusuf'],kudus:['Hacılar Hanı','Davud'],bagdat:['Mercan Hanı','Abbas'],erzurum:['Taşhan','Rüstem'],trabzon:['Liman Hanı','Laz Ömer'],sofya:['Vitoşa Hanı','Ahmed'],kefe:['Kefe Kervansarayı','Kaya'],amasya:['Taşhan','Ali Rıza'],

 roma:['Locanda dell\'Orso','Matteo'],floransa:['Locanda del Giglio','Lorenzo'],napoli:['Taverna del Cerriglio','Gennaro'],cenova:['Osteria del Porto','Battista'],paris:['Auberge de la Pomme de Pin','Jacques'],lyon:['Auberge du Lion','Étienne'],marsilya:['Auberge du Vieux-Port','Pierre'],krakow:['Karczma pod Baranami','Jan'],varsova:['Karczma Wiślana','Stanisław'],lviv:['Karczma Ruska','Bohdan']});
Object.assign(HAN_KULTUR,{
 ita:{tur:'Locanda',yemek:'makarna, peynir ve Chianti',sahne:'hue-rotate(15deg) saturate(1.15)',ortam:['Bir ressam çırağı duvara kömürle karalama yapıyor.','Hacılar Roma\'ya varmanın sevinciyle şarap ısmarlıyor.','İki banker kâğıt üstünde poliçe hesaplıyor.']},
 fra:{tur:'Auberge',yemek:'kara ekmek, peynir ve Bordeaux şarabı',sahne:'saturate(.9) hue-rotate(-8deg)',ortam:['Bir ozan lavtasıyla Ronsard\'ın dizelerini söylüyor.','Askerler İtalya seferinden kalma hikâyeler anlatıyor.','Ocakta koca bir kazan soğan çorbası kaynıyor.']},
 leh:{tur:'Karczma',yemek:'pancar çorbası, mantı ve bal şarabı',sahne:'saturate(.75) hue-rotate(-20deg)',ortam:['Kızıl kontuşlu bir soylu bıyığını burarak kılıcını övüyor.','Yahudi hancı defterine bir şey yazıyor, gülümseyerek başını sallıyor.','Kemancı bir mazurka çalıyor; masalar titriyor.']}});