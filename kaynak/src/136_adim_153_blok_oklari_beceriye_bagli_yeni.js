/* ================= ADIM 153: BLOK OKLARI BECERİYE BAĞLI (yeni başlayana nadiren, usta olunca sık) ================= */
(function(){
if(window.__ok153)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* Doğru tarafı gösteren ok/ipucu olasılığı: dövüş becerisi 0 → %10, 1000 → %90 */
function oran(){const b=(S.beceri&&S.beceri.dovus)||0;return cl(0.10+0.80*Math.min(1,b/1000),0.10,0.90);}
function ipucuVar(d){if(!d)return false;if(d.tip==='ogretici')return true;
 let s=0;const k='ok'+(d.ad||'')+'|'+(d.tur||0)+'|'+(d.hamle||'');for(let i=0;i<k.length;i++){s=(Math.imul(s,31)+k.charCodeAt(i))>>>0;}
 s=Math.imul(s^(s>>>15),2246822519)>>>0;s=(s^(s>>>13))>>>0;return (s%1000)/1000<oran();}
const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);
 try{const d=S.duello;if(!d||d.bitti||d.faz!=='sec')return h;const H=HAMLE2[d.hamle];if(!H||H.k!=='sal')return h;
  if(ipucuVar(d))return h;
  h=h.replace(/<path class="dok"[^>]*\/>/g,'');
  const m=H.m.replace(/[\s\S]*/,'⚔ Saldırıyor — duruşuna bak!');
  h=h.replace(H.m.replace(/&/g,'&amp;'),m);
  h=h.replace(/(<span class="dipucu">)[^<]*(<\/span>)/,'$1Kılıcın yönüne bak!$2');
 }catch(e){if(window.console)console.error('ok153',e);}return h;};
window.__ok153={oran,ipucuVar};
})();

/* Hükümdarlara özel selam (sel:[soğuk,sıcak]) ve konular (kon:[başlık, söz, gereken ilişki]) */
const HSOZ={
kanuni:{sel:["Dünyanın dört köşesinden arzuhal yağıyor. Söyle, seni neden dinleyeyim?","Gel, şair dostum. Divan yorar, senin sohbetin dinlendirir."],kon:[
["Muhibbî mahlasıyla yazdığım şiirler","Tahtta tek başına kalan adam, kalemle konuşur. Muhibbî adıyla yazdığım beyitleri kimse padişaha yazılmış sanmasın; içinde bir insanın yalnızlığı var.",0],
["Süleymaniye ve Sinan","Mimarbaşı Sinan’a dedim ki: dünyanın hiçbir hükümdarı Ayasofya’yı geçemedi. Taşın, kurşunun, hesabın hakkını ver. Kubbe yükselsin, İstanbul’un siluetine imzam olsun.",0],
["Kanun ve adalet","Bana Kanunî diyorlar. Çünkü bir köylünün hakkı, vezirin keyfinden önce gelir. Şeyhülislam Ebussuud’la fetvaları şeriata ve örfe uydurmak için yıllarca uğraştık.",20],
["Mohaç’tan Viyana önüne","Mohaç’ta Macar ordusu iki saatte dağıldı. Viyana önünden ise kış bastığı için döndük. Bir kaleyi almak kadar, ne zaman geri çekileceğini bilmek de seferdir.",40]]},
selim2:{sel:["Divan yoruyor… Çabuk söyle, ne istiyorsun?","Hoş geldin. Sofraya otur, sefer de bekler, sohbet de."],kon:[
["Sokollu Mehmed Paşa","Sokollu olmasa devlet bir hafta ayakta durmaz. Bana sorarsan ona ‘Baba’ diyorum; çünkü Kanunî’nin bıraktığı o büyük işi hâlâ o taşıyor.",0],
["Kıbrıs’ın fethi","Venedik’in elindeki Kıbrıs, Mısır’a giden hacı gemilerinin başına dert olmuştu. Lefkoşa ve Magosa düşünce adayı alıp Akdeniz’in ortasına Osmanlı bayrağını diktik.",0],
["İnebahtı’dan sonra donanma","İnebahtı’da yetmiş kadar gemimizi kaybettik, hepsi acı. Ama Kılıç Ali Paşa kışın sonunda yüzlerce yeni gemiyi sulara indirdi. Venedikliler anladı: bu devleti bir savaşla bitiremezsin.",20],
["Edirne’de kendi eserim","Selimiye’yi Sinan’a yaptırıyorum. Kubbesi Ayasofya’dan geniş olsun diye. Benim adım kılıçla değil, taşla da kalsın.",40]]},
murad3:{sel:["Saray sessizdir ama kulaklar açıktır. Konuş.","Kitaplarla dolu bir sarayda seni ağırlamak bir zevk."],kon:[
["Takıyüddin’in rasathanesi","İstanbul’da gökyüzünü ölçmek için rasathane kurdurdum. Takıyüddin Efendi’nin aletleri Avrupa’dakilerden aşağı değil. Yıldızlar bize de bakıyor.",0],
["Kraliçe Elizabeth’in mektupları","İngiltere Kraliçesi’yle yazışıyoruz. Onların kumaşına, kalayına ve kurşununa ihtiyacımız var. Karşılığında ticaret imtiyazı verdim; İspanya’ya karşı bir dostu elden bırakmam.",0],
["Safevi seferi ve Kafkasya","Doğuda uzun bir savaş açtık. Şirvan ve Tebriz alındı ama yollar zor, askerin maaşı geç. Bir ülkeyi fethetmek kolay, besleyip elde tutmak başka iştir.",20],
["Akçe ve maaş meselesi","Gümüş akıyor, akçe ayarı düşüyor. Yeniçeri eski maaşı ister; hazine yeni sikkeyle ödemeye çalışır. Ne yapsam başka bir yerden dert çıkıyor.",40]]},
"mustafa-s":{sel:["Amasya’da kapım açık, ama sorun ciddi olsun.","Seni görmek sevindirdi. Bu şehirde dost sayısı az."],kon:[
["Amasya’da şehzade olmak","Dedem Yavuz Trabzon’da, bu şehirde ise önceki şehzadeler yetişti. Amasya’da hem kılıç hem medrese öğretilir. Ben ikisinin de adamıyım.",0],
["Asker neden beni seviyor","Yeniçeriler beni babam gibi bir sultan olarak görüyor. Bu sevgi bana güç verir, ama İstanbul’da birilerinin uykusunu kaçırdığını da biliyorum.",0],
["Rüstem Paşa’nın gölgesi","Divanda birileri benim aleyhime konuşuyor. Rüstem Paşa ve Hürrem Sultan’ın oğulları için tahtı hazırladıkları söylentisi dolaşıyor. Ben sadece babama sadık kalmaya çalışıyorum.",20],
["Babamın çadırı","Seferde babamın karşısına tek başıma çıkmam söylendi. Güveniyorum ama içimde bir ağırlık var. Eğer bir gün beni çağırırlarsa gitmem gerekir; bu da evlatlığın bedeli.",40]]},
dona:{sel:["Serenissima’nın işi çoktur. Kısa tut.","Hoş geldin! Venedik dostlarını unutmaz."],kon:[
["Arsenal’in sırrı","Arsenal’de bir galeri günlerde monte edilir. İşçiler parçaları sırayla alıp birleştirir; seri üretimi biz icat ettik. Düşman bu hızı hayal bile edemez.",0],
["Onlar Konseyi","Bizde doj bile tek başına karar vermez. Onlar Konseyi gizlice dinler, yanlışı bulur. Bu sistem sayesinde Venedik bin yıldır tek bir diktatörle yüzleşmedi.",0],
["Osmanlı ile barış","Padişaha yıllık haraç ödüyoruz. Bazıları utanç diyor; ben ticarettir diyorum. Barış, Doğu pazarlarını açık tutar. Savaş ise sadece zararı büyütür.",20],
["Murano camı","Cam ustalarını adaya sürdük ki yangın çıkmasın ve sırlarını başka ülkeye götürmesinler. Ayna ve billur, Venedik’in sessiz altın madenidir.",40]]},
trevisan:{sel:["Yaşlıyım ve yorgunum. Ne istiyorsun?","Dualarımda seni de anarım, genç dostum."],kon:[
["Doj seçimi","Doj, otuz bir kişilik kura ve oylamayla seçilir. Küçük topları, çocuk bir elçi çeker. Bu karmaşık düzen, entrikaya fırsat bırakmaz.",0],
["Rialto Köprüsü ve çarşı","Rialto’da bütün dünyanın tüccarı buluşur. Bir sözleşme meydanda imzalanır, bin altın kapıdan çıkar. Venedik’te güven, kâğıttan daha değerlidir.",0],
["Lagünün tuzu","Lagünde tuz üretiriz, tuz bize hem para hem kuvvet verir. Su bizi korur ama bakımını yapmazsan lağım gibi dolar. Su ve çamurla uğraşmak da bir yönetim sanatıdır.",20],
["Yaşlı dojun öğüdü","Çok kısa sürecek bir hükümdarlık. Ama bir şey öğrendim: hükümdar olmak istemek kolay, hükümdar gibi ölmek zordur. Hazırlıklı ol.",40]]},
"venier-f":{sel:["Konuşabilirsin, ama dojun vakti sınırlıdır.","Seni görmek güzel. Kâtipler dosya getirdi ama sen ondan değerlisin."],kon:[
["Veba ve karantina","Biz, gemileri adalarda bekleterek veba karantinasını icat ettik. Lazaretto’da kırk gün! Bir gemi bile bu kuralı çiğnemez.",0],
["Baharat yolunun değişmesi","Portekizliler Ümit Burnu’ndan baharat getirince Venedik’in payı azaldı. Yine de Levant yolu hâlâ canlı; Halep’ten, İskenderiye’den mal geliyor.",0],
["Venedik’in donanması","Donanmamız hâlâ Akdeniz’in en terbiyelisi. Ama Osmanlı, bir ay içinde yüz gemi çıkarabilir. Bizim işimiz tek tek denk gelmek değil, kazanmayı bilmektir.",20],
["Tiziano’nın portresi","Tiziano’ya portremi yaptırmak istedim. Ressam bir kez bakıp ruhumu çözdü. Bazı insanlar kılıç yerine fırçayla fetheder.",40]]},
"priuli-l":{sel:["Bir tüccar gibi konuşurum: vaktim para.","Hoş geldin. Zengin bir dostun da, sadık bir dostun da değeri bilinir."],kon:[
["Priuli bankası","Bizim ailenin dedesi bankacılıkla başladı. Kredi, gemiyi yürütür; gemi de krediyi. Bu zinciri doğru kurmayan Venedik’te batar.",0],
["Venedik dukası","Venedik dukası Akdeniz’de en güvenilir altın para. Kenarındaki ayar ve ağırlık kralların bile paralarından üstündür. Bu güveni asla bozmayız.",0],
["Levant tüccarının defteri","Halep’te kumaş alırız, İskenderiye’de biber. Tüccar defterine her satırı yazar. Soyluluk bile hesap tutmayı bilmek demektir.",20],
["Doj olmanın yükü","Doj olunca ticaret yapmak yasak. Gelirim azaldı, görevim büyüdü. Ama yüzyıllık ailemin adı sandığa yazıldı.",40]]},
"priuli-g":{sel:["Kısa konuş, kâtipler bekliyor.","Seni ağırlamak bir şeref. Biraz şarap?"],kon:[
["Kıbrıs’ta Venedik","Kıbrıs, bizim şeker ve şarap adamız. Osmanlı’nın gözü orada. Surları güçlendirmek pahalı ama kaybetmek çok daha pahalı olur.",0],
["Venedik’te karnaval","Karnavalda maskeler zengini yoksuldan ayırmaz. Kimliğini saklayanlar birbiriyle selamlaşır. Şehrin kuralı bir günlüğüne gevşer, sonra yine sıkılaşır.",0],
["Palladio’nun yapıları","Palladio’nun yeni kiliseleri kanalların kıyısında beyaz yelken gibi yükseliyor. Güzellik, Venedik’in iktidar dilidir.",20],
["Vatikan ile ihtilaf","Papalık bizim Protestanlara kulak vermemizi hoş görmez. Ama kitap basımı bizim işimiz; matbaaları kapatsak ticaretimiz de ışığını kaybeder.",40]]},
loredan:{sel:["Dojun saati kısıtlıdır. Konuş.","Kapım sana açık. Bu çatışma günlerinde dost azdır."],kon:[
["Arsenal’deki patlama","Arsenal’de barut deposu patladı; şehrin yarısı sarsıldı. Sabotaj dediler, kaza dediler. Benim bildiğim tek şey: hazırlıksız olmamamız gerekiyor.",0],
["Kıbrıs’ta gerilim","Osmanlı elçisi Kıbrıs’ı istiyor. Bir yanda ticaret, bir yanda şeref. Savaşa girersek Papa ve İspanya’dan ittifak istemek zorunda kalacağız.",0],
["Ticaret gemilerinin sigortası","Rialto’da gemi sigortası yapılır. Rüzgâr, korsan, fırtına… Hepsinin bir fiyatı var. Risk ölçmeyi bilen şehir, kaybı da paylaşır.",20],
["Yaşlı bir dojun vasiyeti","Şehir bir kişiden büyüktür. Ben gidince yerime başkası gelir. Ama Venedik kanalları kalır. Onun için vicdanla karar vermek gerekir.",40]]},
mocenigo:{sel:["Çok yoğun bir dönemdeyiz. Ne istiyorsun?","Hoş geldin. Bu savaştan sonra dostluğun kıymetini anlıyorum."],kon:[
["İnebahtı zaferi","Kutsal İttifak donanması Osmanlı’yı İnebahtı’da yendi. Sebastiano Venier’in gemileri öndeydi. Ama bu zafer meyve vermedi; Kıbrıs yine bizde değil.",0],
["Kıbrıs’ı kaybetmek","Magosa’nın düşüşü ve Bragadin’in acı ölümü hâlâ içimi yakar. Sonunda Osmanlı ile barış imzalayıp tazminat ödedik; çünkü ticaret savaştan yeğdir.",0],
["Veba yılları","Şehrimiz veba ile sarsıldı; ölenler arasında Tiziano da vardı. Kilise Redentore adıyla Palladio’ya yaptırılıyor. Venedik acısını mimariyle yazar.",20],
["Fransız kralının ziyareti","Fransa’nın yeni kralı Henri, Polonya’dan dönerken Venedik’e uğradı. Ona karnaval, kanal alayları ve gösterişli bir şölen verdik. Hangi şehir bir kralı bu kadar etkiler?",40]]},
julius3:{sel:["Kutsal Babanın huzurunda ne dilersin?","Oğlum, sana kapı hep açık. Yanıma otur."],kon:[
["Trento Konsili’nin yeniden toplanması","Konsil’i yeniden topladım. Din adamlarının ahlakını düzeltmek, Protestanlarla konuşmak için şart. Ama Fransa ve imparator bile birbirine anlaşamıyor.",0],
["Villa Giulia","Roma dışında bahçeli bir köşk yaptırdım. Vignola ve Vasari çalışıyor. Papa da insandır, huzur ister.",0],
["Cizvitlerin onayı","Cizvit tarikatını resmen onayladım. İgnatius ve arkadaşları dünya çapında okullar kuracak. Kilisenin geleceği eğitimde.",20],
["Müzik ve Palestrina","Palestrina’yı sistine korosuna aldım. Kutsal müziğin sözü anlaşılsın, ruh dinlensin istiyorum. Kilise sesle de vaaz verir.",40]]},
marcellus2:{sel:["Sade bir papayım. Vaktim az, söyle.","Hoş geldin. Zamanın değerini bilen biri gibisin."],kon:[
["Sade tören","Tahta çıkarken büyük bir tören istemedim. Fakirlere verilecek yemekle yetinelim dedim. Tahtın ihtişamı ruhu doyurmaz.",0],
["Akraba kayırmaya karşı","Kardeşlerimi ve yeğenlerimi Roma’ya çağırmayacağım. Kilise makamları aile malı değildir. Bu karar bazılarını rahatsız eder ama doğru olan bu.",0],
["Palestrina’nın ayini","Kutsal Hafta’da müziğin sade ve anlaşılır olması gerektiğini söyledim. Palestrina bana bir ayin yazacak. Sesin ağırlığı, sözün önüne geçmemeli.",20],
["Kısa ömürlü bir görev","Yorgun düştüm; doktorlar dinlenmemi söylüyor. Ama Papalığın yükü başka. Tanrı ömür verirse reform işlerini yarım bırakmam.",40]]},
paul4:{sel:["Neden buradasın? Günahın var mı?","İçtenliğin hoşuma gitti. Ama dikkat et, Engizisyon her yerde."],kon:[
["Yasaklı Kitaplar Endeksi","Zararlı kitaplar listesini hazırlattım. Basımcılar ve kitapçılar bunu bilmeli. Fikir, ateşten daha çabuk yayılır; onu da kontrol etmek gerekir.",0],
["Roma’da gettonun kurulması","Yahudilerin ayrı bir mahallede yaşaması kararını verdim. Gece kapılar kapanacak, sarı şapka takılacak. Bu sert tedbir tarih önünde tartışılacak, biliyorum.",0],
["İspanya ile savaş","Alba Dükü ordusuyla üzerimize geliyor. Fransa’dan yardım isterim. Papa yalnızca dua etmez; gerekirse kılıcı da korur.",20],
["Carafa yeğenleri","Yeğenlerimi güvenip yüksek makamlara getirdim. Sonradan yolsuzluk iddiaları çıktı. Bir hata yaptığımı kabul ettim, onları sürgüne yolladım.",40]]},
pius4:{sel:["Trento’nun yorgunluğu üzerimde, ne diyeceksin?","Hoş geldin. Sohbetin ferahlatıyor."],kon:[
["Trento’nun kapanışı","Konsil’i bitirdik. Ayin, eğitim ve ahlak kuralları netleşti. Piskoposlar artık yerlerinde oturacak, vaazlar bilinçli olacak.",0],
["Borromeo yeğenim","Yeğenim Carlo Borromeo, çok disiplinli. Ona önemli görevler verdim; yoksulların dostu ve çalışkan. Ailemi kayırırken liyakate de bakıyorum.",0],
["Michelangelo ve Porta Pia","Michelangelo, yaşlı olsa da Porta Pia’yı tasarladı. Roma’ya yeni bir kapı açtık. Bir sanatçıyı kırmak, bir şehri yarım bırakmaktır.",20],
["Milano’dan Roma’ya","Milano’da doğdum, Medici adını taşırım ama Floransalı Medici’lerle akraba değilim. Bu yüzden soyadım beni sık sık karıştırır.",40]]},
pius5:{sel:["Oruç ve dua günlerindeyim. Ne istiyorsun?","Kardeşim, kalbin temiz görünüyor. Sana güveniyorum."],kon:[
["Kutsal İttifak","İspanya, Venedik ve Papalık birleşti. Haçlı ruhu yeniden canlandı. Amaç Akdeniz’i Osmanlı’dan kurtarmak; bunu din için yapıyoruz.",0],
["Kraliça Elizabeth’in aforozu","İngiltere Kraliçesi’ni aforoz ettim. Bu karar bazı hükümdarları ürküttü. Ama kutsal vazifede korku olmaz.",0],
["Roma Katekizmi ve Ayin","Katekizm yayımlandı, ayin metni tek biçime geldi. Kilise her yerde aynı şekilde dua etmeli. Düzen, inancı korur.",20],
["Papa olan keşiş","Papa olduktan sonra da keşiş kıyafetimi çıkarmadım. Sabahları yürürüm, yoksulları ziyaret ederim. Taht ihtişam için değil, hizmet için.",40]]},
greg13:{sel:["Bu saatte beni görmek istiyorsan önemli olmalı.","Seni görmek güzel. Roma’nın kapıları hep açık."],kon:[
["Takvim reformu","Eski Jülyen takvimi on gün geri kalmıştı. Yeni takvimde on gün atlayacağız. Matematikçiler Clavius ve Lilius sayesinde yıl artık güneşle uyumlu.",0],
["Collegio Romano","Cizvitlerin okuluna büyük destek verdim. Gençler Roma’da felsefe, matematik, astronomi okuyor. Kilisenin geleceği öğrenmeye bağlı.",0],
["Doğu’dan gelen elçiler","Japon prensleri uzun yolculukla Roma’ya geliyor. Avrupa ve Asya birbirini tanıyacak. Bu da misyonerliğin başarısı.",20],
["Rusya ve Polonya diplomasisi","Çar İvan ile Polonya arasında arabuluculuk yapmaya çalışıyorum. Antonio Possevino’yu gönderdim. Barış, dinden önce bir insanlık borcudur.",40]]},
henri2:{sel:["Kral meşgul. Kısa ve net konuş.","Seni görmek güzel. Diane da sana selam söyler."],kon:[
["Türkiye ile ittifak","Padişahla yaptığımız dostluk Habsburg’a karşı çok işe yarıyor. Barbaros ve Turgut Reis’in donanması Akdeniz’de bize yardım etti. Bazıları buna ayıp diyor, ben akıl diyorum.",0],
["Diane de Poitiers","Diane benim en yakın danışmanım. Sarayın tüm entrikalarını bilir. Kraliçe Catherine buna sinirli ama durum bu.",0],
["Calais’nin geri alınması","İngilizlerin 200 yıllık Calais kalesini aldık. Guise Dükü’nün başarısı kraliyetin onurunu yükseltti. Bu zaferin sevinci uzun sürdü.",20],
["Mızrak turnuvaları","Turnuvaları çok severim. Zırh, at, mızrak… Kral olarak kendimi gösteririm. Umarım bir gün bu zevk başıma dert açmaz.",40]]},
francois2:{sel:["Henüz gencim, danışmanlarım konuşur.","Seni sevdim. Bu sarayda dost bulmak zor."],kon:[
["Guise dayılarım","Kraliçe Mary’nin amcaları, Guise Dükü ve Kardinal Lorraine, devleti yönetiyor. Ben çok gencim, onlara güveniyorum. Ama bazıları bu durumdan nefret ediyor.",0],
["Mary Stuart ile evlilik","Mary Stuart bana çok yakın. İskoç Kraliçesi, Fransa Kraliçesi oldu. İngiltere tahtına da hak iddia edebiliriz.",0],
["Amboise suikast girişimi","Bir grup asil, beni Guise’lerden ‘kurtarmak’ için kaçırmaya kalktı. Amboise Kalesi’nde bastırıldı. Protestanlarla ilişkiler gerginleşti.",20],
["Sağlığım","Kulağım çok ağrıyor. Doktorlar bir şey yapamıyor. Ne olacak bilmiyorum.",40]]},
charles9:{sel:["Kral hem genç, hem yorgun. Söyle.","Hoş geldin! Birlikte ava çıkar mıyız?"],kon:[
["Annem Catherine","Annem Catherine de Medici, bir yandan hanedanı, bir yandan barışı korumaya çalışıyor. Ona çok şey borçluyum.",0],
["Poissy Kolokyumu","Katolikler ve Huguenotlar teolojik tartışma yaptı. Başarılı olmadı ama diyalog denendi. Barış için ilk adımdı.",0],
["Amiral Coligny","Coligny’yi babam gibi görüyorum. Akıllı ve dürüst. Ama sarayda onu sevmeyenler çok.",20],
["Avcılık kitabım","Ava çok düşkünüm. Hatta avcılık üzerine kitap yazdım. Doğa, bu saray hayatından çok daha dürüst.",40]]},
henri3:{sel:["Kral sizi kabul eder, ama fazla zaman yok.","Zarafetin hoşuma gitti. Biraz müzik dinler misin?"],kon:[
["Polonya’dan dönüş","Polonya tahtını bırakıp geceyle kaçtım, çünkü ağabeyim ölmüştü ve Fransa beni bekliyordu. Dönüş yolunda Venedik’e uğradım; şehir bana unutulmaz bir kabul verdi.",0],
["Saint-Esprit Tarikatı","Saint-Esprit Şövalyeleri tarikatını kurdum. Soyluları sadakatle bağlamak için. Gösterişli törenlerden pişman değilim.",0],
["Katolik Birlik","Guise Dükü’nün Katolik Birliği tahtıma meydan okuyor. Kral hem Huguenot’lara, hem aşırı Katoliklere karşı denge kurmaya çalışıyor. Bu zor bir dans.",20],
["Saray akademisi","Sarayda şairleri, filozofları ve müzisyenleri toplayıp Akademi kurdum. Fikirlerin tartışılması, kılıç kadar önemlidir.",40]]},
ferdinand:{sel:["Habsburg’un çok işi var. Ne söyleyeceksen söyle.","Seni görmek güzel. Taşra sohbeti dinlemek isterim."],kon:[
["Viyana Kuşatması","1529’da Osmanlı ordusu Viyana’yı kuşattı. Yağmur ve soğuk onları durdurdu. Sonra surlarımızı güçlendirdik; bir daha o gün gelmesin.",0],
["Macaristan davası","Zápolya ile Macar tahtı için çatıştık. Osmanlı onu destekledi. Sonunda krallığı bölüştük; bu iş hâlâ çözülmedi.",0],
["Busbecq’in elçiliği","Elçim Busbecq, Amasya’da padişahla görüştü. İstanbul’dan lale soğanları ve ilginç bitkiler getirdi. Düşmanın bahçesi bile ilgi çekici.",20],
["Augsburg Barışı","Almanya’da prenslerin dinini seçme hakkını tanıdık. Bu kolay olmadı. Ama savaş yerine uzlaşma gerekiyordu.",40]]},
max2:{sel:["İmparator meşgul ama dinler.","Hoş geldin! Hayvanat bahçemi görmek ister misin?"],kon:[
["Süleyman filim","Kardeşimin Lizbon’dan getirdiği fil Süleyman, Viyana’yı gezdi. Halk onu görmek için sokaklara döküldü. Hayvanlar bile siyaset yapar.",0],
["Din özgürlüğü","Bence vicdan bir şeydir, kılıç başka. Protestanlara göz yumuyorum. Ama Roma bunu pek sevmiyor.",0],
["Arcimboldo’nun portreleri","Sarayımda İtalyan ressam Arcimboldo meyve ve sebzelerle portre yapıyor. İnsan yüzlerini bahçeye çeviriyor. Çok yaratıcı!",20],
["Edirne Barışı","Padişah ile sekiz yıllık barış imzaladık. Her yıl 30.000 duka vergi göndereceğiz. Yüksek bedel ama savaştan iyi.",40]]},
rudolf2:{sel:["İmparator rahatsız edilmekten hoşlanmaz.","Gel, şu eserleri gör. Sen anlarsın."],kon:[
["Prag’a taşınma","Sarayı Prag’a taşıdım. Viyana’nın gürültüsünden sıkıldım. Burası sanatçıların, simyacıların şehri olacak.",0],
["Kunstkammer","Odamda nadir eşyalar, mekanik saatler, doğa harikaları toplanıyor. Yüzlerce tablo… Bu koleksiyon, bir hükümdarın kalbinin içidir.",0],
["John Dee ve simyagerler","İngiliz Dee ve Kelley bana altın yapmanın sırrını vaat etti. Belki çalışır, belki çalışmaz. Ama merak etmek bir hükümdar hakkıdır.",20],
["Rabbi Löw ve Golem","Prag’ın Yahudi bilgesi Rabbi Löw ile uzun konuştum. Ona Golem’i sordum. Efsane mi gerçek mi, bilmiyorum; ama sözleri ağırlıklıydı.",40]]},
"ferdinand-t":{sel:["Vali olarak çok işim var. Dinliyorum.","Seni görmek güzel. Şatoma bakmak ister misin?"],kon:[
["Philippine Welser","Augsburglu tüccar kızı Philippine ile gizlice evlendim. Babam bile ilk başta hoş karşılamadı. Aşk soy ağacına uymuyor ama kalbe uyuyor.",0],
["Ambras Şatosu","Ambras’ta zırh ve nadir eşya koleksiyonum var. Ünlü şövalyelerin silahlarını topladım. Bir gün müze olacak.",0],
["Yıldız Yazlık Köşkü","Prag’ta yıldız şeklinde bir köşk yaptırdım. İtalyan mimarlar çalıştı. Plan geometrik, mekân ise bir şiir.",20],
["Bohemya’nın soyluları","Boheme soyluları kraliyete kolay boyun eğmez. Onlarla sürekli müzakere gerek. Valilik çok sabır ister.",40]]},
ivan4:{sel:["Çar’ın huzuruna çıkmak cesaret ister. Konuş.","Sen sadıksın. Sofraya gel."],kon:[
["Kazan’ın fethi","1552’de Kazan Hanlığı’nı aldık. Kuşatma sırasında surların altında lağım patlattık. Bu zafer, Rusya’yı Volga’ya taşıdı.",0],
["Aziz Vasil Katedrali","Kazan zaferinin şerefine Kızıl Meydan’da renkli kubbeli bir katedral yaptırdım. Mimarlarına bir daha böyle yapı yapmasınlar diye… Bu bir efsane.",0],
["Opriçnina","Opriçnina ile devleti kendi kontrolüme aldım. Hainleri ayıkladım. Bu yol sert ve kanlı oldu; ama o zaman başka çarem görmüyordum.",20],
["İngiliz tüccarlar","İngiliz Moskova Şirketi’ne ticaret ayrıcalığı verdim. Kraliçe Elizabeth’e evlilik teklifi bile ettim. Kuzey deniz yolu bize yeni kapı açtı.",40]]},
feodor:{sel:["Çar Rahibi bile olabilirdim. Ne istiyorsun?","Hoş geldin. Çanları dinlemeye gel."],kon:[
["Boris Godunov","Devleti yönetmek için kayınbiraderim Boris’e güveniyorum. O akıllı ve çalışkan. Ben ibadet ve çan seslerini severim.",0],
["Moskova Patrikliği","Moskova artık kendi patriğine sahip. Doğu Ortodoksluğunun merkezi olduk. Bu, dua ve devletin birleşimi.",0],
["Çar Topu ve surlar","Moskova’nın surları genişliyor. Dev bir top döktürdük; adı Çar Topu. Düşmanı korkutmak için, atmak için değil.",20],
["Sibirya’daki ilerleyiş","Kazaklar Sibirya içinde ilerliyor. Yeni şehirler kuruluyor. Ben o toprakları belki hiç görmeyeceğim ama devlet büyüyor.",40]]},
sigismund2:{sel:["Kral meşgul ama dinler.","Seni görmek güzel. Wawel’in halılarını gör."],kon:[
["Barbara Radziwiłł","Barbara’yı çok sevdim, ama soyluluk onu kabul etmedi. Sonunda krallıkta kraliçe oldu, ama hastalık yüzünden erken öldü. Kalbimi ondan sonra kimse tutmadı.",0],
["Wawel halıları","Wawel Sarayı’nda Flaman halıları sergileniyor. Kutsal hikâyeleri işlediler. Bu halılar bir hazine.",0],
["Lublin Birliği","Polonya ve Litvanya tek devlet oldu. Meclis ortak kararlar alacak. Bu birlik, Doğu Avrupa’nın en geniş gücü.",20],
["Son Jagiellon","Varisim yok. Hanedan benimle bitecek. Bu yüzden krallar seçimle gelecek. Bu bir sorumluluk ve bir tehlike.",40]]},
batory:{sel:["Kral savaştan döndü, yorgun. Ne istiyorsun?","Sen iyi bir savaşçı gibisin. Otur."],kon:[
["Pskov kuşatması","Moskova’ya karşı Pskov’u kuşattık. Ordu soğukta direndi. Antlaşmada Livonya’yı aldık. Bu savaş bize çok şey öğretti.",0],
["Kanatlı Süvariler","Husar süvarileri kanatlarıyla meşhur. Bu atlıların hücumu düşmanı dağıtır. Polonya askeri kudretinin simgesi.",0],
["Vilnius Akademisi","Vilnius’ta yeni bir akademi kurdum. Cizvitlerle birlikte. Gençler Latince, hukuk, teoloji okuyacak.",20],
["Jan Zamoyski","Kançılaryam Zamoyski çok yetenekli. Hem asker, hem devlet adamı. Onun sayesinde krallık düzene girdi.",40]]},
sahib:{sel:["Han’ın huzuruna çıkmak cesaret ister.","Seni sevindiğimi göstermek isterim. Gel."],kon:[
["Kazan ve Kırım ilişkisi","Kazan’a kendi kardeşimi hükümdar yaptım. Rusya’ya karşı kuvvetli bir ittifak. Ama iş bazen karmaşıklaşıyor.",0],
["Hansaray Sarayı","Bahçesaray’da yeni bir saray yaptırıyorum. Çeşmeler, bahçeler. Kırım Han’ının ihtişamı böyle olmalı.",0],
["Osmanlı ile bağ","Osmanlı Padişahı bizim hamimiz. Ordu gönderir, biz seferlere katılırız. Karşılığında koruma buluruz.",20],
["Moskova baskını","Ordumuzla Moskova bölgesine akın ettik. Atlı okçular çok hızlı. Esir ve ganimet getiriyoruz.",40]]},
devlet:{sel:["Han’ın huzuruna çıkmak şeref ister.","Seni sevindiğimi göstermek isterim. Sofraya gel."],kon:[
["Moskova’nın yakılması","1571’de Moskova’yı bastık. Şehrin büyük kısmı yandı. Çar kaçtı. Bu büyük bir intikamdı.",0],
["Molodi savaşı","Ertesi yıl tekrar geldik ama bu sefer Molodi’de yenildik. Savaş, bir gün kazanılır, ertesi yıl kaybedilir.",0],
["Don-Volga kanalı","Osmanlı bir kanal açmayı denedi. Biz de seferde yardımcı olduk. Plan başarısız oldu ama niyet büyüktü.",20],
["Kırım atlıları","Kırım atları küçük ama dayanıklıdır. Atlı bir ordu bir gün içinde yüzlerce kilometre yol alır. Rusya bizi hep korkuyla andı.",40]]},
"tahmasb-t":{sel:["Şah’ın huzuruna çıkmak şeref ister.","Seni görmek güzel. Şiir dinler misin?"],kon:[
["Şahname’m","Şahname’nin en güzel nüshasını hazırlattım. Minyatürler harika. Sanatçılar tüm ömrünü buna adadı.",0],
["Hümayun’un sığınması","Babür Şahı Hümayun, düşmanından kaçıp bana sığındı. Ona yardım ettim ve topraklarını geri almasına destek verdim. Bu dostluk İran’a iyi geldi.",0],
["Ardabil Halısı","Atalarımızın türbesi için dev bir halı dokuttum. Binlerce düğüm, tek bir tasarım. İran halısı bir şaheserdir.",20],
["Osmanlı ile sürekli savaş","Doğu ve batıdan sıkıştım. Osmanlı ile savaşıp barıştık. Sonunda Amasya’da anlaşma yapacağız.",40]]},
"tahmasb-k":{sel:["Şah’ın huzuruna çıkmak şeref ister.","Seni görmek güzel. Bahçeyi gezelim."],kon:[
["Kazvin’e taşınma","Başkenti Tebriz’den Kazvin’e taşıdım. Osmanlı tehdidinden uzak olsun diye. Yeni saray, yeni bahçeler yapıyoruz.",0],
["Amasya Barışı","Osmanlı ile Amasya’da barış yaptık. Hac yolu açık, sınırlar belli. Savaş bitti, ticaret başlasın.",0],
["Şehzade Bayezid’in sığınması","Osmanlı şehzadesi Bayezid bana sığındı. Sonunda geri teslim ettik. Bu çok zor bir karardı.",20],
["Tövbe ve sade yaşam","Eskiden şarap içer, saz dinlerdim. Sonra tövbe ettim. Sarayda içki yasaklandı. Din ve devlet yan yana.",40]]},
ismail2:{sel:["Yirmi yıl hapiste kaldım. Sözlerini tart.","Bu özgürlüğü sana borçlu değilim ama güveniyorum."],kon:[
["Kahkaha Kalesi’nde hapis","Yirmi yıl Kahkaha Kalesi’nde kaldım. Babam beni korkuyordu. Dışarı çıkınca dünya değişmişti.",0],
["Kardeşlerimle hesaplaşma","Tahta çıkınca rakip kardeşlerimden kurtulmak zorunda kaldım. Bu sert bir tedbir. Kan bağı bile tahtı korumaz.",0],
["Sünni-Şii dengesi","Bazıları, Sünnilere yakın olduğumu söylüyor. Kızılbaş beyleri bu yüzden kızgın. Devlet dengesi kolay değil.",20],
["Afyon ve saray","Afyon beni sakinleştiriyor ama çok zayıf düşürüyor. Doktorlar uyarıyor. Belki uzun yaşayamayacağım.",40]]},
hudabende:{sel:["Gözlerim zayıf ama devlet işini görürüm.","Sesin tanıdık geldi. Otur, konuşalım."],kon:[
["Gözlerim","Küçüklüğümden beri gözlerim zayıf. Devleti yönetmek için başkalarının gözüne güveniyorum. Eşim Mahd-i Ulya çok yardımcı.",0],
["Osmanlı savaşı","Osmanlı ordusu yine geliyor. Tebriz ve Şirvan düştü. Taht için kavga eden Kızılbaş beyleri işi zorlaştırıyor.",0],
["Oğlum Abbas","Oğlum Abbas’ın akıllı ve cesur olduğunu söylüyorlar. Bir gün İran’ı toparlayacak. Ama onun zamanı henüz gelmedi.",20],
["Kızılbaş kabileleri","Kızılbaş beyleri, kabile çıkarlarına göre kavga ediyor. Devlet düzeni bozuluyor. Merkez gücünü artırmak için yeni asker düşünüyorum.",40]]},
doria:{sel:["Amiral meşgul. Kısa konuş.","Hoş geldin! Gemilerime bak, hepsi benim."],kon:[
["Preveza deniz savaşı","1538’de Preveza’da Barbaros’a karşı savaştık. Bir yanlış karar yüzünden zafer elden gitti. Deniz acımasızdır.",0],
["Cenova bankerleri","Cenovalı bankerler İspanya Krallığı’nı finanse ediyor. Gemi, altın, kâğıt… Biz parayı hareket ettiririz.",0],
["Fieschi komplosu","Fieschi ailesi bana ve yeğenim Giannettino’ya suikast planladı. Yeğenim öldü. Cenova’da güç, kanla korunur.",20],
["Turgut Reis","Turgut Reis’i bir kez yakaladım, sonra serbest bıraktılar. Deniz savaşında rakipler bile saygı duyar.",40]]},
cosimo:{sel:["Dük meşgul ama dinler.","Seni görmek güzel. Uffizi’yi gezelim."],kon:[
["Uffizi’nin planı","Vasari’ye devlet daireleri için yeni bir bina yaptırıyorum. Uffizi, yani ‘ofisler’. İleride sanat müzesi de olabilir.",0],
["Siena’nın fethi","Siena’yı kuşatıp aldık. Bu büyük bir zafer. Toskana artık tek bir devlet.",0],
["Santo Stefano Şövalyeleri","Türk korsanlara karşı Santo Stefano Tarikatı’nı kurdum. Deniz gücümüz de arttı. Akdeniz’de saygınlık kazandık.",20],
["Cellini’nin Perseus’u","Cellini’nin Perseus heykeli çok etkileyici. Medusa’nın kafasını tutuyor. Sanat, siyasetin silahıdır.",40]]},
francesco1:{sel:["Büyük Dük meşgul. Ne istiyorsun?","Seni görmek güzel. Laboratuvarıma gel."],kon:[
["Studiolo","Sarayımda küçük bir oda, Studiolo, var. İçinde nadir eşyalar, tablolar. Burada bilim ve sanat birleşiyor.",0],
["Medici porseleni","Çin porseleni gibi seramik yapmaya çalışıyoruz. Avrupa’da ilk denemelerden biri. Ustalar çok uğraşıyor.",0],
["Bianca Cappello","Bianca benim sevgilim, sonra eşim oldu. Saray bu durumdan hoşlanmadı. Aşk zor işlerden biri.",20],
["Pratolino bahçeleri","Pratolino’da su oyunları, mağaralar, heykeller yaptırdım. Mühendisler harika işler çıkardı. Bahçe bir tiyatro gibi.",40]]},
toledo:{sel:["Naib meşgul. Ne diyeceksen çabuk söyle.","Seni görmek güzel. Napoli’yi göstereyim."],kon:[
["Via Toledo","Napoli’nin ortasına geniş bir cadde açtım. Adı Toledo. Askerler, tüccarlar ve soylular burada yürüyor.",0],
["Engizisyon isyanı","İspanyol Engizisyonu’nu getirmek istedim ama halk ayaklandı. Napoli’de geri adım attık. Şehir inatçıdır.",0],
["Monte Nuovo","Pozzuoli’de yeni bir yanardağ doğdu. Yer sarsıldı, köyler yok oldu. Doğanın gücü karşısında hükümdar da çaresizdir.",20],
["Barbaros’un akınları","Osmanlı korsanları Napoli kıyılarına saldırıyor. Kaleleri güçlendirmeye çalışıyoruz. Deniz yolu hem fırsat hem tehlike.",40]]}
};
/* hükümdarlara özel selam + konu sohbetleri */
(function(){
const HY2=()=>{const H=S.huk152=S.huk152||{son:{},gor:{},gdm:{}};H.kon=H.kon||{};return H;};
const RR=()=>{try{return window.__t152.rulerOf(S.sehir);}catch(e){return null;}};
/* 1) lord ekranındaki selam cümlesi */
const _dh=diyalogHTML;
diyalogHTML=function(p,ad,unvan,metin,kim){
 try{if(S.panel==='lord'&&typeof metin==='string'){const R=window.__t152.rulerOf(S.sehir),D=R&&HSOZ[R.id];
  if(D){if(metin==='"Söyle bakalım, beni neden rahatsız ediyorsun?"')metin='"'+D.sel[0]+'"';else if(metin==='"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var."')metin='"'+D.sel[1]+'"';}}}catch(e){console.error('h154',e);}
 return _dh.call(this,p,ad,unvan,metin,kim);};
/* 2) huzur sekmesine konu butonları */
const _hh=window.__t152.huzurHTML;
function konuHTML(c){const R=window.__t152.rulerOf(c),D=R&&HSOZ[R.id];if(!D||nam()<R.nam)return '';
 const H=HY2(),g=H.kon[R.id]||[],il=(S.lordIliski||{})[c]||0,mesgul=!!S.aktif;
 let h='<div class="sec"><h4>🗣 Sohbet konuları</h4></div><div class="chips">';
 D.kon.forEach((t,i)=>{const kilit=il<t[2],bitti=g.includes(i);
  h+=`<button class="chip" data-a="krl" data-t="k154" data-k="konu" data-n="${i}" ${mesgul||kilit?'disabled':''}>${bitti?'💬':'🆕'} ${esc(t[0])}<small>${kilit?'İlişki '+t[2]+' gerekir (şu an '+il+')':bitti?'Tekrar dinle':'Yeni konu · bilgi +3 · ilişki +2'}</small></button>`;});
 return h+'</div>';}
const _pc2=panelIcerik;
PANEL_EK.push({k:'lord',yer:'son',f:()=>((UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu'&&(nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun)))?konuHTML(S.sehir):''});
/* 3) tıklama */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='k154'){const c=S.sehir,R=window.__t152.rulerOf(c),D=R&&HSOZ[R.id];if(!D||S.aktif)return true;
  const i=+d.n,t=D.kon[i];if(!t||nam()<R.nam)return true;const L=S.lordIliski=S.lordIliski||{};if((L[c]||0)<t[2]){toast('İlişkin yetmiyor.');return true;}
  const H=HY2(),g=H.kon[R.id]=H.kon[R.id]||[],p=snap();const yeni=!g.includes(i);let ch=[];
  if(yeni){g.push(i);L[c]=Math.min(100,(L[c]||0)+2);kazan('bilgi',3);ch=fark(p).concat([['🤝 İlişki +2',true]]);}
  S.son={metin:`${R.ad} «${t[0]}» konusunu açtı: “${t[1]}”`,chg:ch};kaydet();render();return true;}
 return _kt.apply(this,arguments);};
try{Object.assign(window.__IMG||{},{'selim-ii':'71_ii_selim','murad-iii':'72_iii_murad'});}catch(e){}
window.__h154={HSOZ};
})();

/* harita düzeni: kamp/harabe/maden/çeteler tüm dünyaya yayılır; her şehrin 3 kalesi düzgün halkada */
(function(){
const LAND=(x,y)=>{try{return !denizde(x,y);}catch(e){return true;}};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const CS=Object.keys(CITIES).map(k=>({k,x:CITIES[k].x,y:CITIES[k].y}));
const nearest=(x,y)=>CS.reduce((b,c)=>{const d=Math.hypot(c.x-x,c.y-y);return d<b[1]?[c.k,d]:b;},[null,1e9]);
let seed=hsh('harita154');const R=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
/* --- 1) köyler/kaleler: 3 tane, şehrin etrafında eşit aralıklı --- */
const KOY=[];
CS.forEach(C=>{const h=hsh('halka'+C.k),base=((h%360)/57.3);
 for(let i=0;i<3;i++){let best=null;
  for(let da=-0.6;da<=0.61;da+=0.2)for(const d of [5.6,6.8,8]){const a=base+i*2.094+da,x=C.x+Math.cos(a)*d,y=C.y+Math.sin(a)*d*0.85;
   if(x<5||x>315||y<22||y>186||!LAND(x,y))continue;
   let m=1e9;CS.forEach(o=>{if(o.k!==C.k)m=Math.min(m,Math.hypot(o.x-x,o.y-y));});KOY.forEach(o=>{m=Math.min(m,Math.hypot(o.x-x,o.y-y)*1.3);});
   const sk=Math.min(m,9)-Math.abs(da)*3-(d-5.6)*0.3;if(!best||sk>best.sk)best={x,y,sk};}
  if(!best){for(let a=0;a<6.28;a+=0.26)for(const d of [4.5,6,7.5,9.5,12]){const x=C.x+Math.cos(a)*d,y=C.y+Math.sin(a)*d*0.85;if(x<5||x>315||y<22||y>186||!LAND(x,y))continue;
   let m=1e9;CS.forEach(o=>{if(o.k!==C.k)m=Math.min(m,Math.hypot(o.x-x,o.y-y));});KOY.forEach(o=>{m=Math.min(m,Math.hypot(o.x-x,o.y-y)*1.3);});const sk=Math.min(m,9)-d*0.25-Math.abs(((a-(base+i*2.094)+9.42)%6.283)-3.14)*-0.4;if(!best||sk>best.sk)best={x,y,sk};}}
  if(!best){const a=base+i*2.094;best={x:clamp(C.x+Math.cos(a)*6,5,315),y:clamp(C.y+Math.sin(a)*5,22,186)};}
  KOY.push({k:C.k,i,x:best.x,y:best.y});}});
KOY.forEach(P=>{const Y=YER['k_'+P.k+'_'+P.i];if(Y){Y.x=+P.x.toFixed(2);Y.y=+P.y.toFixed(2);}});
/* --- 2) özel yerler (kamp, kaçaklar, harabe, oba, maden): şehirlerden uzakta, dünyaya yayılmış --- */
const OZEL=Object.values(YER).filter(Y=>Y.tur!=='koy'&&Y.tur!=='cete'&&!String(Y.id).startsWith('cete_'));
const SABIT=[...CS,...KOY];
const yerler=[];const SABIT_W=SABIT.map(o=>({x:o.x,y:o.y,w:(o.k&&o.i===undefined?1.0:1.4)}));
OZEL.forEach(Y=>{let best=null;
 for(let n=0;n<700;n++){const x=10+R()*300,y=24+R()*158;if(!LAND(x,y))continue;
  /* 161: hızlandırıldı — aynı sonuç; en iyiden kötüyse erken çık (açılışın %85'i buradaydı) */
  let m=1e9;const bm=best?best.m:-1;
  for(let q=0;q<SABIT_W.length;q++){const o=SABIT_W[q],dx=o.x-x,dy=o.y-y,d=Math.sqrt(dx*dx+dy*dy)*o.w;if(d<m){m=d;if(m<=bm)break;}}
  if(m>bm)for(let q=0;q<yerler.length;q++){const o=yerler[q],dx=o.x-x,dy=o.y-y,d=Math.sqrt(dx*dx+dy*dy)*0.8;if(d<m){m=d;if(m<=bm)break;}}
  if(!best||m>best.m)best={x,y,m};}
 if(best){Y.x=+best.x.toFixed(2);Y.y=+best.y.toFixed(2);yerler.push({x:Y.x,y:Y.y});
  const [c]=nearest(Y.x,Y.y);Y.c=c;const kul=SEHIR_KULTUR(c),h=hsh('yer'+Y.id);
  const HL=kulIsim(c).h,kyad=KOYLER[c][h%KOYLER[c].length][1];
  Y.ad=(Y.tur==='kamp'?ekle(HL[h%HL.length],'in')+' kampı':(YER_AD[Y.tur][kul]||YER_TUR_AD[Y.tur]))+' · '+kyad;
  Y.sayi=15+((h>>>15)%5)*8*CITY_EK[c].b;}});
/* --- 3) dolaşan çeteler de şehirlerden uzak doğsun --- */
function aktifler(){return Object.values(YER).filter(Y=>Y.tur!=='koy').map(Y=>({x:Y.x,y:Y.y}));}
ceteYeni=function(yakin,kucuk){const Ls=Object.keys(CITIES);let _AK=null,_KY=null;/* 161: listeler bir kez hesaplanır */
 for(let deneme=0;deneme<60;deneme++){let x,y;
  if(yakin&&CITIES[yakin]&&deneme<30){const A=CITIES[yakin],a=Math.random()*6.283,d=13+Math.random()*9;x=A.x+Math.cos(a)*d;y=A.y+Math.sin(a)*d*0.85;}
  else{x=10+Math.random()*300;y=24+Math.random()*158;}
  x=clamp(x,8,312);y=clamp(y,22,184);if(!LAND(x,y))continue;
  const [c,dc]=nearest(x,y);if(dc<10.5)continue;
  if(!_KY)_KY=Object.values(YER).filter(Y=>Y.tur==='koy');if(_KY.some(Y=>Math.hypot(Y.x-x,Y.y-y)<4))continue;
  if(!_AK)_AK=aktifler();if(_AK.some(o=>Math.hypot(o.x-x,o.y-y)<8))continue;
  const id='cete_'+(S.ceteSay=(S.ceteSay||0)+1);
  return {id,c,x:+x.toFixed(2),y:+y.toFixed(2),sayi:kucuk?5+Math.floor(Math.random()*6):ceteBoy(),ad:rnd(haydutAdlar()),dog:S.gun,omur:35+Math.floor(Math.random()*30)};}
 return null;};
/* çete etiketleri yalnız yakınlaşınca görünsün */
const _ys=yerlerSVG;yerlerSVG=function(lv){let h=_ys.apply(this,arguments);if(lv<3)h=h.replace(/<text[^>]*haylbl[^>]*>.*?<\/text>/g,'');return h;};
/* çeteler hareket ederken şehre yaklaşmasın */
const _cg=ceteGun;ceteGun=function(){const r=_cg.apply(this,arguments);try{(S.ceteler||[]).forEach(C=>{const [c,d]=nearest(C.x,C.y);if(d<9&&!(S.aktif&&S.aktif.yer===C.id)&&S.hedefYer!==C.id){const A=CITIES[c],a=Math.atan2(C.y-A.y,C.x-A.x),nx=clamp(A.x+Math.cos(a)*11,8,312),ny=clamp(A.y+Math.sin(a)*11,22,184);if(LAND(nx,ny)){C.x=+nx.toFixed(2);C.y=+ny.toFixed(2);}}});ceteSenkron();}catch(e){console.error('h154c',e);}return r;};
window.__h154m={KOY,yerler};
})();

/* han: işe tıklayınca önce bilgi kartı, sonra "İşi kabul et" */
(function(){
const bul=id=>{try{return isListesi(S.sehir).find(x=>x.id===id);}catch(e){return null;}};
function risk(g){const o=(typeof orduSay==='function')?orduSay():0;let kg=0;try{kg=kisiselGuc();}catch(e){}
 if(g.tur==='haydut'){const f=(o*1+kg/6)/Math.max(1,g.sayi);return f>=1.3?['Düşük','#5aa36a','Ordun çeteden güçlü görünüyor.']:f>=0.8?['Orta','#d6a23a','Denk bir çatışma; hazırlıklı git.']:['Yüksek','#c0392b','Çete senden kalabalık; asker ya da zırh olmadan zor.'];}
 if(g.tur==='kale'){const f=o/Math.max(1,g.garnizon);return f>=1.3?['Orta','#d6a23a','Kuşatma için yeterli asker var.']:['Yüksek','#c0392b','Garnizon güçlü; kuşatma için daha çok asker gerekir.'];}
 if(g.tur==='mal')return ['Düşük','#5aa36a','Parayla halledilir; fiyat çok oynarsa kâr azalır.'];
 return ['Düşük','#5aa36a','Yol uzadıkça haydut ihtimali artar.'];}
function bilgi(g){let h='';const gs=g.tur==='mektup'?(()=>{try{return gunSayisi(g.sehir,g.hedef);}catch(e){return 0;}})():0;
 if(g.tur==='mal'){const var_=S.stok&&S.stok[g.g]||0;h=`<b>${g.n} ${MALLAR[g.g].br} ${MALLAR[g.g].ad.toLowerCase()}</b> getireceksin. Bu şehirde bulunmuyor; başka bir pazardan alıp buraya taşı. Şu an sende <b>${var_}</b> var. Piyasa değeri ≈ ${Math.round(g.n*MALLAR[g.g].b)} akçe; ödül bunun üstünde.`;}
 else if(g.tur==='mektup'){h=`Mühürlü bir mektubu <b>${CITIES[g.hedef].ad}</b> şehrine götüreceksin. Yol yaklaşık <b>${gs} gün</b>. Mektup açılmaz; zamanında teslim edersen ödül ve itibar alırsın.`;}
 else if(g.tur==='haydut'){h=`<b>${CITIES[g.yol[0]].ad}–${CITIES[g.yol[1]].ad}</b> yolundaki çete yolu kesiyor. Yaklaşık <b>${g.sayi}</b> adam var. Yolda karşına çıkacaklar; savaşmak ya da asker yollamak sana kalmış. Lordun hoşnutluğu artar.`;}
 else if(g.tur==='kale'){h=`<b>${g.kale}</b> vergi vermiyor. İçeride yaklaşık <b>${g.garnizon}</b> kişilik garnizon var. Şehir kapısından kuşatmaya çıkılır; kuşatma için asker şart.`;}
 else h=esc(g.metin||'');return h;}
function kart(g){const r=risk(g),bit=S.gun+g.sure,dolu=(S.gorevler||[]).length>=MAX_GOREV,mesgul=!!S.aktif;
 const tur={mal:'📦 Mal getirme',mektup:'✉ Mektup taşıma',haydut:'🗡 Çete dağıtma',kale:'🏰 Kale kuşatma'}[g.tur]||'📜 İş';
 return `<div class="tx" style="border:1px solid #c9a24a;border-radius:10px;padding:10px;margin:8px 0;background:rgba(40,28,14,.35)"><p><b>${tur}</b> · veren: ${esc(g.veren)}</p><p>${bilgi(g)}</p>
 <div class="detay"><div class="satir"><span>💰 Ödül</span><b>${g.odul} akçe</b></div><div class="satir"><span>⭐ İtibar</span><b>+${g.itibar}</b></div><div class="satir"><span>⏳ Süre</span><b>${g.sure} gün (gün ${bit}’e kadar)</b></div><div class="satir"><span>⚠ Tehlike</span><b style="color:${r[1]}">${r[0]}</b></div></div>
 <p class="note">${r[2]} Aynı anda en çok ${MAX_GOREV} iş taşıyabilirsin (şu an ${(S.gorevler||[]).length}).</p>
 <div class="row2"><button class="go" data-a="krl" data-t="i154" data-k="al" data-n="${g.id}" ${dolu||mesgul?'disabled':''}>✅ İşi kabul et</button><button class="alt" style="margin-top:0" data-a="krl" data-t="i154" data-k="kapa">Vazgeç</button></div></div>`;}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='han'&&typeof h==='string'){
  h=h.replace(/data-a="gorevAl" data-id="([^"]+)"/g,(m,id)=>`data-a="krl" data-t="i154" data-k="ac" data-n="${id}"`);
  h=h.replace(/(<button class="chip" data-a="krl" data-t="i154" data-k="ac" data-n="([^"]+)")([^>]*>)/g,(m,a,id,rest)=>`${a}${rest}`);
  const sec=UI.isSec&&bul(UI.isSec);
  if(sec){const i=h.indexOf('📜 İş verenler');if(i>=0){const c0=h.indexOf('<div class="chips">',i);const c1=h.indexOf('</div>',c0);if(c0>=0&&c1>0)h=h.slice(0,c1+6)+kart(sec)+h.slice(c1+6);}}
  /* ipucu: ilan satırı sonuna tıkla-bilgi */
  h=h.replace('Hancı kimin iş verdiğini bilir.','Hancı kimin iş verdiğini bilir. Bir ilana dokun: ayrıntıyı gör, sonra kabul et.');
 }}catch(e){console.error('i154',e);}return h;}});
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='i154'){
  if(d.k==='ac'){UI.isSec=(UI.isSec===d.n?null:d.n);render();return true;}
  if(d.k==='kapa'){UI.isSec=null;render();return true;}
  if(d.k==='al'){const id=d.n;UI.isSec=null;yap(()=>gorevKabul(id));return true;}}
 return _kt.apply(this,arguments);};
/* şehir/panel değişince seçim sıfırlansın */
const _pk=typeof panelAc==='function'?panelAc:null;
window.__i154={kart};
})();

/* turnuva: enerji girişte bir kez; turlar arasında bitmez */
(function(){
ENERJI.turnuva=0;ENERJI.turnuvaGir=45;
const _tg=turnuvaGir;turnuvaGir=function(){
 if(enerji()<ENERJI.turnuvaGir)return `Enerjin bitmiş (${Math.round(enerji())}/${ENERJI.turnuvaGir}). Git, handa bir gece dinlen; turnuva günlerinde tekrar gel.`;
 const once=S.turnuva,r=_tg.apply(this,arguments);
 if(S.turnuva&&S.turnuva!==once&&!S.turnuva.bitti){S.enerji=Math.max(0,enerji()-ENERJI.turnuvaGir);S.yorgunEv={e:enerji()};}
 return r;};
})();

/* çete reisine meydan okumak: önce kapıdaki dört adamı sırayla yen (turnuva gibi), sonra reisle düello */
(function(){
const bn=c=>CITY_EK[c].b;
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const heatEkle=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
const cete=c=>{const y=YR();if(!y.cete[c]){const h=hsh('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+bn(c)*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];};
const meydanEksik=c=>{const y=YR();return (y.saygi||0)<40||(S.gun||0)<40||((S.beceri&&S.beceri.dovus)||0)<60;};
const ROL=['Kapı bekçisi','Kolcu','Demirci kolu','Sağ kol'];
const KAPI=()=>{const y=YR();return y.kapi||null;};
function rakipAd(c,rd){const lider=cete(c).lider,L=kulIsim(c).h.filter(x=>x!==lider&&!/reis/i.test(x)),h=hsh('kapi'+c+rd);return ROL[rd]+' '+L[h%L.length];}
function baslat(c,rd){const C=cete(c),b=bn(c),y=YR(),k=y.kapi;
 if(rd<4){duelloBaslat({tip:'cetekapi',ad:rakipAd(c,rd)+` (${rd+1}/5)`,hasar:11+b*2+rd*3,sure:Math.max(2.2,3-rd*0.2),ek:2+rd+Math.floor(C.n/20),kapi:rd,cete:c});}
 else{duelloBaslat({tip:'cetelider',ad:C.lider,hasar:18+b*2+4,sure:2.2,ek:Math.max(0,4+Math.floor(C.n/12)-(y.bilgi.zehir?1:0)),cete:c,kapi:4});}
 /* önceki turdan kalan can: yarım iyileşme */
 try{const d=S.duello;if(d&&k&&k.hp!=null&&rd>0){d.can=Math.max(Math.round(d.canMax*0.3),Math.round(d.canMax*k.hp));}}catch(e){}}
function basla(c){const y=YR();y.kapi={c,rd:0,hp:1};heatEkle(6);S.son={metin:`${cete(c).lider} meydana çıkacağını duydu; kapıyı dört adamına bıraktı. Önce onları geçeceksin: bekçi, kolcu, demirci kolu, sağ kol. Her turda biraz nefes alırsın ama canın tam dolmaz.`,chg:[]};baslat(c,0);}
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='y85'&&d.k==='meydan'){const c=S.sehir,y=YR(),C=cete(c);
  if(y.lider[c]||(S.can??100)<=30||meydanEksik(c)||S.aktif||S.duello||(S.yaraliGun&&S.gun<S.yaraliGun))return true;
  yap(()=>{S.enerji=Math.max(0,enerji()-0);basla(c);return undefined;});return true;}
 return _kt.apply(this,arguments);};
/* bekçi turu bitişi */
const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;
 if(d&&d.tip==='cetekapi'){const p=snap();d.bitti=true;d.zafer=z;const y=YR();
  if(y.kapi)y.kapi.hp=Math.min(1,Math.max(0,d.can/Math.max(1,d.canMax))+0.15);
  if(z){kazan('dovus',10);heatEkle(3);d.sonMetin=`🥊 ${d.ad} yere serildi.`;}
  else{const C=cete(d.cete);C.il=Math.max(0,C.il-15);S.para=Math.max(0,S.para-150);S.can=Math.max(5,(S.can??100)-20);kazan('dovus',5);y.kapi=null;d.sonMetin=`⚔ ${d.ad} seni ezdi. Adamlar seni kapıdan attı: −150 akçe, can −20, çete ilişkisi −15. Reise ulaşamadın.`;}
  d.chg=fark(p);return;}
 if(d&&d.tip==='cetelider'&&d.kapi!=null){const y=YR();y.kapi=null;}
 return _db.apply(this,arguments);};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;
 if(d&&d.tip==='cetekapi'&&d.bitti){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;const y=YR();
  if(d.zafer&&d.kapi<4&&y.kapi){y.kapi.rd=d.kapi+1;const sonra=d.kapi+1;
   S.son={metin:d.sonMetin+(sonra<4?` Sıradaki: ${ROL[sonra]}. Canın %${Math.round(y.kapi.hp*100)}.`:` Kapı açıldı! Şimdi reisin kendisi geliyor. Canın %${Math.round(y.kapi.hp*100)}.`),chg:d.chg||[]};
   kaydet();baslat(d.cete,sonra);render();window.scrollTo(0,0);return;}
  S.son={metin:d.sonMetin,chg:d.chg||[]};kaydet();render();window.scrollTo(0,0);return;}
 return _dk.apply(this,arguments);};
/* butonun yazısı */
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arka'&&typeof h==='string')h=h.replace('Yenersen çetenin yeni reisi sen olursun. Kolay değil; üç ağır tur.','Önce kapıdaki 4 adamı sırayla yenmen gerek, sonra reisle düello. Çok zor; canın turlar arasında tam dolmaz. Giriş enerjisi '+ENERJI.cete+'.');}catch(e){}return h;}});
window.__kapi154={baslat};
})();

/* anlatıcı kartı: yasak turnuva ve çete kapısı dövüşünden önce; ek tanıtım kartları */
(function(){
const NARR={
 trn:{ad:'Yasak dövüş turnuvası',ik:'🥊',an:'Kapalı ahırın kapısı arkandan sürgülendi. Samanların üstüne fenerler asılmış, bahisçiler çember olmuş, kimse adını sormuyor. Burada kimin soylu, kimin kimsesiz olduğu önemli değil; yalnız ayakta kalan konuşur.',
  kural:['<b>Üç tur:</b> çeyrek final, yarı final, final. Her turda başka bir dövüşçü çıkar.','<b>Enerji</b> girişte bir kez gider; turlar arasında düşmez. Canın ise taşınır: her turdan sonra yalnız biraz nefes alırsın (+12).','Kazandıkça küçük bahis payı, finali alırsan büyük ödül senindir. Elenirsen giriş ücreti geri gelmez.']},
 kapi:{ad:'Reisin kapısı',ik:'🏴',an:'Avluda reisin adamları sıra olmuş: bekçi, kolcu, demirci kolu ve sağ kolu. Her biri bir öncekinden sert vurur. Hepsini geçersen reis kendi eliyle kapıyı açar; ama o noktaya gelince canın tam olmayacak.',
  kural:['<b>Beş dövüş:</b> dört kapı adamı, sonra reisin kendisi. Turnuva gibi sırayla, ara vermeden.','<b>Enerji</b> girişte bir kez gider (60). Canın turlar arasında yalnız %15 dolar; yenilirsen her şey biter: −150 akçe, can −20, çete ilişkisi −15.','Yenersen çetenin başına geçersin.']}};
const ORTAK=['<b>Rakibin hamlesini oku:</b> soldan savuruyorsa <b>Sol blok</b>, sağdan ise <b>Sağ blok</b>, tepeden ise <b>Eğil</b>.','Doğru karşılarsan dengesi bozulur; hemen ardından açık verir, o an <b>Sol / Sağ vuruş</b> ile ağır darbe indir.','Kalkanıyla bir yanını kapattıysa öbür yanına vur (solunu kapattıysa sağ vuruş).','Süre sınırlı: geç kalırsan darbe tam yerine iner. Becerin arttıkça saldırı yönünün ipucu daha sık görünür.'];
let anl=null;
function kartYap(k){const N=NARR[k];return {anl154:1,k,baslik:N.ik+' '+N.ad,an:N.an,kural:N.kural.concat(ORTAK)};}
const _dbs=duelloBaslat;duelloBaslat=function(o){
 try{if(o&&!o.an154&&((o.tip==='sokak'&&o.trn===1&&(o.rd||0)===0)||(o.tip==='cetekapi'&&o.kapi===0))){
   S.beklet154={o:JSON.parse(JSON.stringify(o))};S.hikayeKart=kartYap(o.tip==='sokak'?'trn':'kapi');return;}}catch(e){console.error('a154',e);}
 return _dbs.apply(this,arguments);};
const _hk=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.anl154)return _hk.apply(this,arguments);
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="tx" style="padding:12px 14px"><p class="note" style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;margin:0 0 6px">🎙 Anlatıcı</p><p style="font-style:italic;line-height:1.55;margin:0 0 12px">${K.an}</p><p class="note" style="margin:0 0 4px"><b>Nasıl dövüşülür?</b></p><ul style="margin:0;padding-left:18px;line-height:1.5">${K.kural.map(m=>`<li style="margin:6px 0">${m}</li>`).join('')}</ul></div><div class="chips"><button class="go" data-a="krl" data-t="a154" data-k="go">⚔ Dövüşe başla</button></div></div>`;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='a154'){const B=S.beklet154;S.hikayeKart=null;S.beklet154=null;if(B&&B.o){duelloBaslat(Object.assign({},B.o,{an154:1}));}kaydet();render();window.scrollTo(0,0);return true;}
 return _kt.apply(this,arguments);};
/* tanıtım kartları: arka sokak maddeleri güncellenir, çete sekmesi ve meydan turnuvası için yeni kartlar */
try{const T=window.__p150&&window.__p150.TANIT;if(T){
 T.arka.m=['<b>Yasak dövüşler:</b> saygı kazandırır, ama <b>aranma</b> (ısı) artar. Tek dövüş 30, turnuva 50 enerji alır; turnuvada enerji girişte bir kez gider.','<b>Dövüş turnuvası:</b> kapalı ahırda 3 tur. Dövüşten önce bir anlatıcı kuralları hatırlatır.','<b>Kaçak mal:</b> yasak mallar ucuz alınır, başka şehirde pahalı satılır. Yakalanırsan mal elden gider.','Saygın arttıkça yeni dövüşler ve çeteler açılır. Yorulmadan dövüş.'];
 T.arkaCete={ad:'Çete ve tefeci',i:'🏴',m:['Her şehrin bir çetesi ve reisi vardır. Reisle konuşup ilişki kurar, adam kiralayabilirsin.','<b>Reise meydan okumak:</b> önce kapıdaki 4 adamı sırayla yenmen, sonra reisle düello yapman gerekir. Çok zordur; canın turlar arasında tam dolmaz.','Gerekenler: saygı 40, dövüş becerisi 60, en az 40 gün. Giriş enerjisi 60, bir kez.','<b>Tefeci:</b> borç verir ama faizi ağırdır; vadesinde ödemezsen adamları gelir.']};
 T.arenaTrn={ad:'Meydan turnuvası',i:'🏆',m:['Takvimde bir turnuva varsa giriş ücretini ödeyip yazılırsın; üç tur düello yaparsın.','<b>Enerji</b> girişte bir kez (45) gider; turlar arasında düşmez. Enerjin yoksa içeri alınmazsın.','Her galibiyette nam ve şehir eşrafından hediye gelir; finali alırsan kupa senindir.']};
 const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.hikayeKart&&typeof sakinMi==='function'&&sakinMi()){let k=null;
   if(S.panel==='arka'&&UI.arkaSek==='cete')k='arkaCete';else if(S.panel==='arena'&&UI.arenaSek==='turnuva')k='arenaTrn';
   if(k&&(S.tanit||(S.tanit={}))[k]==null&&S.zincir&&S.tanit.arka!=null||k==='arenaTrn'&&S.tanit&&S.tanit[k]==null&&S.zincir&&S.tanit.arena!=null){S.tanit[k]=S.gun;const t=T[k];S.hikayeKart={zk:1,tanit:1,baslik:'Tanıtım · '+t.ad,ikon:t.i,maddeler:t.m,kisi:null,hedef:'',dugme:'Anladım'};}}}catch(e){console.error('a154t',e);}
  return _r.apply(this,arguments);};}}catch(e){console.error('a154i',e);}
})();

/* ADIM 155: özerk valiler · krallıkta güç dengesi · lord salonunda savaş beyleri */
(function(){
if(typeof window==='undefined'||window.__devlet155)return;window.__devlet155=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fm=n=>{try{return fmt(n);}catch(e){return String(Math.round(n));}};
/* ---------- veri ---------- */
const BEY=[
 ['malkoc','Malkoçoğlu Bali Bey','Akıncı beyi','edirne','osm',320,45],
 ['mihal','Mihaloğlu Ali Bey','Uç beyi','belgrad','osm',280,40],
 ['kasim','Kasım Voyvoda','Uç komutanı','budin','osm',240,35],
 ['evren','Evrenosoğlu Hamza Bey','Tımarsız sipahi','selanik','osm',200,30],
 ['sinan','Karamanoğlu Sinan','Beyzade','bursa','osm',180,30],
 ['pir','Ramazanoğlu Pir Mehmed','Türkmen beyi','konya','osm',220,35],
 ['zeynel','Hakkâri Mirzası Zeynel','Kürt mirzası','erzurum','saf',240,35],
 ['ustaclu','Ustaclu Kulu Han','Kızılbaş emiri','tebriz','saf',260,40],
 ['samlu','Şamlu Mehdi Han','Kızılbaş emiri','kazvin','saf',230,35],
 ['sirin','Şirin Devlet Mirza','Kırım mirzası','bahcesaray','kir',300,40],
 ['giovanni','Condottiere Giovanni dalle Bande','Kondotyer','venedik','ven',260,45],
 ['ruggero','Capitano Ruggero Valsecchi','Kondotyer','roma','ven',200,35],
 ['kaspar','Hauptmann Kaspar von Wernau','Landsknecht kaptanı','viyana','alm',270,40],
 ['ignat','Boyar Ignat Zubov','Savaş boyarı','moskova','mos',250,35],
 ['wolski','Hetman Stanislaw Wolski','Hetman','krakow','mos',240,35],
 ['aybak','Memlük Emiri Aybak','Memlük emiri','kahire','osm',200,30],
 ['yahya','Yahya Kethüda','Tımarsız sipahi','izmir','osm',170,28],
 ['durak','Durak Bey','Akıncı beyi','sofya','osm',230,35],
 ['hizir','Karadeniz Reisi Hızır','Levent reisi','trabzon','osm',190,32],
 ['halil','Çerkes Halil Bey','Atlı kethüdası','amasya','osm',210,30],
 ['kasimzade','Ankara Sipahisi Kasımzade','Eski sipahi','ankara','osm',160,26],
 ['halep','Halep Ayan Beyi İskender','Ayan','halep','osm',200,32],
 ['sam','Şam Yeniçerisi Murtaza','Yeniçeri ağası','sam','osm',220,34],
 ['kudus','Kudüs Mütesellimi Fahri','Mütesellim','kudus','osm',150,25],
 ['bagdat','Bağdat Aşiret Reisi Seyyid','Aşiret reisi','bagdat','saf',230,34],
 ['isfahan','Kurçi Başı Haydar Sultan','Kurçu beyi','isfahan','saf',260,38],
 ['erdebil','Erdebil Mürşidi Hüseyin','Mürid komutanı','erdebil','saf',200,30],
 ['hemedan','Hemedan Han Zade Timur','Han zadesi','hemedan','saf',210,32],
 ['kefe','Kefe Kaptanı Nogay Murza','Nogay murzası','kefe','kir',240,34],
 ['azak','Azak Kazak Ataman Gritsko','Kazak atamanı','azak','kir',220,32],
 ['hacitarhan','Hacıtarhan Mirzası Ak Sungur','Mirza','hacitarhan','kir',250,36],
 ['saraycik','Saraycık Nogay Beyi Urus','Nogay beyi','saraycik','kir',230,33],
 ['orkapi','Or Kapı Tatar Atlısı Mansur','Tatar atlısı','orkapi','kir',200,30],
 ['zara','Zara Uskok Reisi Marko','Uskok reisi','zara','ven',190,32],
 ['kandiye','Kandiye Stradiot Kaptanı Mihali','Stradiot kaptanı','kandiye','ven',180,30],
 ['floransa','Floransa Kondotyeri Lorenzo Bardi','Kondotyer','floransa','ven',210,36],
 ['napoli','Napoli Kapitanı Don Fabrizio','Kapitan','napoli','ven',220,34],
 ['cenova','Cenova Amirali Giacomo Pallavicini','Korsan amirali','cenova','ven',180,34],
 ['prag','Prag Bohem Hauptmannı Jan Kolovrat','Bohem kaptanı','prag','alm',230,36],
 ['nurnberg','Nürnberg Landsknecht Ritmeister Veit','Landsknecht','nurnberg','alm',200,34],
 ['paris','Paris Sefil Şövalyesi Gaspard de Vaux','Sefil şövalye','paris','alm',220,34],
 ['lyon','Lyon Hugenot Kaptanı Étienne','Hugenot kaptanı','lyon','alm',190,30],
 ['marsilya','Marsilya Galeri Kaptanı Raymond','Galeri kaptanı','marsilya','alm',170,30],
 ['novgorod','Novgorod Boyar Oğlu Gleb','Boyar oğlu','novgorod','mos',240,34],
 ['smolensk','Smolensk Voyvodası Yuri Kurakin','Voyvoda','smolensk','mos',250,36],
 ['kazan','Kazan Tatar Murzası Yadigâr','Tatar murzası','kazan','mos',230,34],
 ['pskov','Pskov Strelets Başı Foma','Strelets başı','pskov','mos',180,30],
 ['varsova','Varşova Szlachta Atlısı Jan Zamoyski','Szlachta','varsova','mos',230,34],
 ['lviv','Lviv Kazak Kaptanı Taras','Kazak kaptanı','lviv','mos',210,32],
 ['wilno','Wilno Litvan Boyarı Radziwill','Litvan boyarı','wilno','mos',240,36],
 ['kiev','Kiev Hetman Yardımcısı Ostap','Kazak ağası','kiev','mos',200,30],
 ['danzig','Danzig Korsan Kaptanı Hans','Korsan kaptanı','danzig','alm',190,32]
].filter(b=>typeof CITIES!=='undefined'&&CITIES[b[3]]).map(b=>({id:b[0],ad:b[1],tur:b[2],c:b[3],k:b[4],ask:b[5],gel:b[6]}));
const D=()=>{const d=S.d155=S.d155||{};d.bey=d.bey||{};BEY.forEach(b=>{d.bey[b.id]=d.bey[b.id]||{il:0,du:'serbest',son:-99,gor:null,uyar:0,hed:-99,gunBas:S.gun};});d.log=d.log||[];return d;};
const BY=id=>BEY.find(b=>b.id===id);
const KB=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
function haber(m){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});}catch(e){}try{akisEkle(m,'dunya');}catch(e){}try{toast(m.slice(0,70));}catch(e){}}
function sonKart(metin,chg){try{S.son={metin,chg:chg||[]};}catch(e){}}

/* ---------- 1) özerk vali ---------- */
const VALI_UCRET=300,ARA_GUN=7;
function adayUret(c){const sm=(S.beceri&&S.beceri.siyaset)||0;const lvl=1+(sm>=150?1:0)+(Math.random()<.25?1:0);
 let ad;try{ad=erkekAd(S.civ&&S.civ.k?S.civ.k:'osm');}catch(e){ad='Ahmed';}
 return {ad:ad+' (kâtip)',uzm:'siyaset',ucret:0,lvl,xp:0,ozerk:true};}
function valiHTML(c){const M=S.mulk&&S.mulk[c];if(!M)return '';const mesgul=!!S.aktif;
 let h='<h5 class="tgrup">🏛 Özerk idare</h5>';
 if(M.vali){h+=`<p class="note"><b>${esc2(M.vali.ad)}</b> (seviye ${M.vali.lvl||1}) şehri kendi başına yönetiyor: huzuru 60 civarında tutar, garnizonu hazineden değil şehrin kendi gelirinden tamamlar, koalisyona karşı surları hazır tutar. Sen yokken de şehir ayakta kalır.</p>`;}
 else if(M.aday155){h+=`<p class="note">Aradığın vali geldi: <b>${esc2(M.aday155.ad)}</b>, seviye ${M.aday155.lvl}. Atarsan şehir kendini yönetmeye başlar.</p><div class="chips"><button class="chip" data-a="krl" data-t="v155" data-k="ata" data-c="${c}" ${mesgul?'disabled':''}>✅ ${esc2(M.aday155.ad)} valiliğe atansın<small>Şehir özerk olur: huzur, garnizon ve savunma kendiliğinden yürür.</small></button><button class="chip" data-a="krl" data-t="v155" data-k="red" data-c="${c}">↩ Başka vali ara<small>Bu adayı gönder.</small></button></div>`;}
 else if(M.ara155&&M.ara155>S.gun){h+=`<p class="note">🔎 Vali aranıyor; haberciler diyar diyar dolaşıyor. ${M.ara155-S.gun} gün sonra aday gelecek.</p>`;}
 else{h+=`<p class="note">Şehrin valisi yok; huzur ve garnizonu sen elle toparlamak zorundasın, koalisyon baskınında şehir yalnız kalır.</p><div class="chips"><button class="chip" data-a="krl" data-t="v155" data-k="ara" data-c="${c}" ${mesgul||S.para<VALI_UCRET?'disabled':''}>🔎 Vali ara (${VALI_UCRET} akçe)<small>${ARA_GUN} gün sürer. Gelen aday seviye 1–3; siyaset becerin yüksekse daha iyi biri çıkar.</small></button></div>`;}
 return h;}
const _yh=yonetimHTML;
yonetimHTML=function(c){let h=_yh.apply(this,arguments);
 try{if(typeof h==='string'&&S.mulk&&S.mulk[c])h+=`<div class="sec">${valiHTML(c)}</div>`;}catch(e){console.error('v155',e);}return h;};
const _pc=panelIcerik;
PANEL_EK.push({k:'lord',yer:'son',f:()=>((UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu')?beyHTML(S.sehir):''});
/* günlük döngü: vali özerkliği + beylerin tutumu */
const _mg=mulkGun;
mulkGun=function(){
 try{const hafta=S.gun%7===0;
  if(hafta)Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(!M||!M.vali)return;const lv=M.vali.lvl||1;
   if(M.huzur<60)M.huzur=cl(M.huzur+2+lv,0,100);else if(M.huzur>85)M.huzur=85;
   const hed=60+CITY_EK[c].b*45+lv*20;if(M.garnizon<hed)M.garnizon=Math.min(hed,M.garnizon+4+lv*3);
   if(M.vergi!=='orta'&&M.huzur<40)M.vergi='az';
   try{S.para+=Math.round(mulkGelir(c)*0.06*lv);}catch(e){}});
  Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(M&&M.ara155&&!M.aday155&&S.gun>=M.ara155){M.aday155=adayUret(c);M.ara155=0;haber(`🔎 ${CITIES[c].ad} için aranan vali geldi: ${M.aday155.ad}. Saraydan atayabilirsin.`);}});
  gunBey();
 }catch(e){console.error('mg155',e);}
 return _mg.apply(this,arguments);};
const _mes=mesruiyet;
mesruiyet=function(){const r=_mes.apply(this,arguments);if(!r)return r;let ek=0;try{const d=D();ek=BEY.filter(b=>d.bey[b.id].du==='bizde').length*2;}catch(e){}return Math.min(100,r+ek);};

/* ---------- 2) savaş beyleri ---------- */
function gunBey(){const d=D();
 BEY.forEach(b=>{const s=d.bey[b.id];
  if(S.gun%25===0&&s.il>0&&s.du==='serbest')s.il=Math.max(0,s.il-1);
  if(s.gor&&S.gun>=s.gor.bit){const ok=Math.random()<.8;const g=s.gor;s.gor=null;
   if(ok){s.il=Math.min(100,s.il+10);S.para+=g.odul;try{itibarEkle(3);}catch(e){}haber(`📜 ${b.ad} verdiğin görevi tamamladı: ${g.ad}. +${g.odul} akçe, ilişki +10.`);}
   else{s.il=Math.max(0,s.il-3);haber(`📜 ${b.ad} görevde pusuya düştü: ${g.ad}. Eli boş döndü, ilişki −3.`);}}
  if(s.du==='bizde'&&S.gun%7===0&&Object.keys(S.mulk||{}).length){S.para+=b.gel;}
  if(s.du==='serbest'&&S.gun-s.gunBas>=60){
   if(s.uyar){ if(s.il>=25){s.uyar=0;haber(`🤝 ${b.ad} fikrini değiştirdi; elçini görünce seninle kalmaya karar verdi.`);}
    else if(S.gun>=s.uyar){const k=b.k;s.du='vasal:'+k;s.uyar=0;haber(`⚔ ${b.ad} (${b.tur}, ${b.ask} atlı) ${KB(k)} hizmetine girdi. Artık o devletin gücünü artırıyor; geri çekmek için para ve ilişki gerekir.`);}}
   else if(S.gun%30===0&&s.il<25&&Math.random()<.35){s.uyar=S.gun+15;haber(`🕊 Bir elçi haber getirdi: ${b.ad}, ${KB(b.k)} ile görüşüyor. 15 gün içinde ilişkini 25'in üstüne çıkarmazsan o tarafa geçecek.`);}}
 });}
function beyGuc(du){const d=D();return BEY.filter(b=>d.bey[b.id].du===du).reduce((a,b)=>a+b.ask,0);}
const SAY=()=>Object.keys(S.mulk||{}).length;
function beyHTML(c){const d=D(),L=BEY.filter(b=>b.c===c);if(!L.length)return '';const mesgul=!!S.aktif;
 let h='<div class="sec"><h4>⚔ Savaş beyleri</h4></div>';
 L.forEach(b=>{const s=d.bey[b.id];
  const durum=s.du==='bizde'?'🏳 Devletinde':s.du.startsWith('vasal:')?'⛓ '+KB(s.du.slice(6))+' hizmetinde':'🗡 Serbest';
  h+=`<div class="sec"><p class="note"><b>${esc2(b.ad)}</b> · ${esc2(b.tur)} · ${b.ask} atlı · ${durum}${s.uyar?' · ⚠ başka devlete geçmek üzere':''}</p>
  <div class="sk"><span>İlişki</span><span class="bar"><i style="width:${s.il}%;background:${s.il>=60?'#6fd18a':s.il>=25?'#d4a84b':'#b3261e'}"></i></span><b>${s.il}</b></div>`;
  if(s.du==='serbest'){
   const hz=S.gun-s.son>=10,gz=!s.gor;
   h+=`<div class="chips"><button class="chip" data-a="krl" data-t="b155" data-k="hediye" data-n="${b.id}" ${mesgul||S.para<150||!hz?'disabled':''}>🎁 Hediye (150 akçe)<small>İlişki +8. ${hz?'':'10 günde bir.'}</small></button>
   <button class="chip" data-a="krl" data-t="b155" data-k="ziyafet" data-n="${b.id}" ${mesgul||S.para<400||S.gun-s.hed<15?'disabled':''}>🍖 Ziyafet ver (400 akçe)<small>İlişki +15. 15 günde bir.</small></button>
   <button class="chip" data-a="krl" data-t="b155" data-k="gorev" data-n="${b.id}" ${mesgul||!gz||s.il<10?'disabled':''}>📜 ${s.gor?'Görevde: '+(s.gor.bit-S.gun)+' gün':'Görev iste'}<small>${s.il<10?'İlişki 10 olunca görev verir.':'5 gün sürer; ödül para ve ilişki +10.'}</small></button>
   ${S.devlet&&SAY()>=1?`<button class="chip" data-a="krl" data-t="b155" data-k="kat" data-n="${b.id}" ${mesgul||(s.il<60&&S.para<1500)?'disabled':''}>🏳 Devlete kat<small>${s.il>=60?'İlişkin yüksek; yemin eder. Ordun ve meşruiyetin artar.':'İlişki 60 altında: 1500 akçeye ikna olur.'}</small></button>`:'<p class="note">Kendi devletini kurunca onu hizmetine katabilirsin.</p>'}</div>`;}
  else if(s.du.startsWith('vasal:')){h+=`<div class="chips"><button class="chip" data-a="krl" data-t="b155" data-k="cek" data-n="${b.id}" ${mesgul||S.para<2500||s.il<20?'disabled':''}>💰 Parayla geri çek (2500 akçe)<small>${s.il<20?'İlişki en az 20 olmalı.':'Yeminini bozdurur, sana döner.'}</small></button></div>`;}
  h+='</div>';});
 return h;}
/* ---------- 3) güç dengesi sekmesi ---------- */
function gucK(k){let g=0;Object.keys(CITIES).forEach(c=>{if(sahipOf(c)===k){try{g+=CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){}}});g+=beyGuc('vasal:'+k)*0.35;return Math.round(g);}
function gucO(){let g=0;Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];g+=CITY_EK[c].b*30+(M.garnizon||0)*0.25;});g+=orduSay()*0.35;g+=beyGuc('bizde')*0.35;try{const y=S.yeralti||{};Object.keys(y.lider||{}).forEach(c=>{if(y.lider[c]&&y.cete&&y.cete[c])g+=y.cete[c].n*0.2;});}catch(e){}return Math.round(g);}
function gucHTML(){const L=[];Object.keys(KUL_AD).forEach(k=>{if(k==='oyuncu')return;L.push({ad:KB(k),k,g:gucK(k)});});
 const o={ad:S.devlet?S.devlet.ad:'Sen',k:'oyuncu',g:gucO()};L.push(o);L.sort((a,b)=>b.g-a.g);const mx=Math.max(1,...L.map(x=>x.g));const sira=L.findIndex(x=>x.k==='oyuncu')+1;
 const d=D(),bz=BEY.filter(b=>d.bey[b.id].du==='bizde'),se=BEY.filter(b=>d.bey[b.id].du==='serbest'),va=BEY.filter(b=>d.bey[b.id].du.startsWith('vasal:'));
 let h=`<div class="sec"><h4>⚖ Güç dengesi</h4>${L.map(x=>`<div class="sk"><span>${x.k==='oyuncu'?'👑 ':''}${esc2(x.ad)}</span><span class="bar"><i style="width:${Math.round(x.g/mx*100)}%;background:${x.k==='oyuncu'?'#d4a84b':(KUL_RENK[x.k]||'#888')}"></i></span><b>${x.g}</b></div>`).join('')}
 <p class="note">${sira===L.length?'En zayıf devlet sensin. Büyüklerin gözünde bir sınır beyi gibisin; lordları ve savaş beylerini yanına çek, şehirlerini valilere bırakıp ordunu büyüt.':sira<=2?'Dengeyi lehine çevirdin; rakipler artık seni hesaba katıyor.':`Güç sıran ${sira}/${L.length}. Güç şehirlerin değerinden, garnizonlardan, ordundan ve devletindeki beylerden oluşur.`}</p></div>
 <div class="sec"><h4>🗡 Savaş beyleri</h4><p class="note">Devletinde ${bz.length} bey (${bz.reduce((a,b)=>a+b.ask,0)} atlı) · serbest ${se.length} · başka devlette ${va.length}. Beyler kendi şehirlerinin lord salonunda bulunur; ilişkiyi hediye, ziyafet ve görevle yükselt.</p>
 ${bz.map(b=>`<p class="note">🏳 <b>${esc2(b.ad)}</b> · ${b.ask} atlı · haftada ${b.gel} akçe</p>`).join('')}
 ${va.map(b=>`<p class="note">⛓ ${esc2(b.ad)} → ${KB(d.bey[b.id].du.slice(6))}</p>`).join('')}</div>`;
 try{if(window.__y155)h+=window.__y155.gucYer();}catch(e){}
 return h;}
const _kh=krallikHTML;
krallikHTML=function(){const sek=UI.krlSek||'ozet';
 if(sek!=='guc'){let h=_kh.apply(this,arguments);if(typeof h==='string'&&h.indexOf('data-k="guc"')<0)h=h.replace(/<button class="(on|)" data-a="krlSek" data-k="hanedan">/,(m)=>'<button class="" data-a="krlSek" data-k="guc">⚖ Güç</button>'+m);return h;}
 const T=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['guc','⚖','Güç'],['hanedan','👪','Hanedan']];krl();
 return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${T.map(([k,i,a])=>`<button class="${sek===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${gucHTML()}</div>`;};
/* ---------- tıklama ---------- */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='v155'){if(S.aktif)return true;const c=d.c||S.sehir,M=S.mulk&&S.mulk[c];if(!M)return true;
  if(d.k==='ara'){if(S.para<VALI_UCRET||M.vali||M.ara155>S.gun)return true;S.para-=VALI_UCRET;M.ara155=S.gun+ARA_GUN;sonKart(`${CITIES[c].ad} için vali aranıyor. ${ARA_GUN} gün sonra aday gelecek.`,[['💰 −'+VALI_UCRET+' akçe',false]]);}
  else if(d.k==='ata'&&M.aday155&&!M.vali){M.vali=M.aday155;M.aday155=null;try{lordUygula();}catch(e){}sonKart(`${M.vali.ad} ${CITIES[c].ad} valisi oldu. Şehir artık kendini yönetiyor.`,[['🏛 Özerk idare başladı',true]]);}
  else if(d.k==='red'){M.aday155=null;M.ara155=0;sonKart('Aday gönderildi. İstersen yeni bir vali arat.',[]);}
  try{kaydet();}catch(e){}render();return true;}
 if(a==='krl'&&d&&d.t==='b155'){if(S.aktif)return true;const bb=BY(d.n);if(!bb)return true;const dd=D(),s=dd.bey[bb.id],p=snap();let m=null,ch=[];
  if(d.k==='hediye'&&S.para>=150&&S.gun-s.son>=10&&s.du==='serbest'){S.para-=150;s.il=Math.min(100,s.il+8);s.son=S.gun;m=`${bb.ad} hediyeni kabul etti; “Kılıcım sana yabancı değil.”`;ch=fark(p).concat([['🤝 İlişki +8',true]]);}
  else if(d.k==='ziyafet'&&S.para>=400&&S.gun-s.hed>=15&&s.du==='serbest'){S.para-=400;s.il=Math.min(100,s.il+15);s.hed=S.gun;m=`${bb.ad} sofranda uzun uzun savaş hikâyeleri anlattı. Adamları da seni anacak.`;ch=fark(p).concat([['🤝 İlişki +15',true]]);}
  else if(d.k==='gorev'&&!s.gor&&s.il>=10&&s.du==='serbest'){const G=[['Kervan yolunu temizlemek',150],['Haydut kampını dağıtmak',220],['Sınır karakolunu tutmak',300]];const g=G[Math.floor(Math.random()*G.length)];s.gor={ad:g[0],odul:g[1],bit:S.gun+5};m=`${bb.ad} sana bir iş verdi: ${g[0]}. Beş gün sonra sonucu öğreneceksin.`;ch=[['📜 Görev başladı',true]];}
  else if(d.k==='kat'&&S.devlet&&SAY()>=1&&s.du==='serbest'&&(s.il>=60||S.para>=1500)){if(s.il<60)S.para-=1500;s.du='bizde';const n=Math.round(bb.ask*0.4);S.ordu=S.ordu||{};S.ordu.akinci=(S.ordu.akinci||0)+n;try{orduSay();}catch(e){}try{itibarEkle(30);}catch(e){}m=`${bb.ad} yemin etti ve devletine katıldı. ${n} akıncı ordunda; haftada ${bb.gel} akçe haraç getirecek.`;ch=fark(p).concat([['🏳 Devlete katıldı',true]]);haber(`🏳 ${bb.ad} devletine katıldı.`);}
  else if(d.k==='cek'&&String(s.du).startsWith('vasal:')&&S.para>=2500&&s.il>=20){S.para-=2500;s.du='serbest';s.il=Math.min(100,s.il+5);s.gunBas=S.gun;m=`${bb.ad} yeminini bozdu ve sana döndü.`;ch=fark(p);}
  if(m){sonKart(m,ch);try{kaydet();}catch(e){}render();}return true;}
 return _kt.apply(this,arguments);};
window.__d155={BEY,D,gunBey,gucK,gucO,valiHTML,beyHTML,gucHTML,adayUret};
})();




/* ADIM 155b: yer altı etkileşimleri — han, lord, kadınlar, rakip baronlar ve elçi */
(function(){
if(typeof window==='undefined'||window.__yer155)return;window.__yer155=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const RIV=[
 {id:'kor',ad:'Kör Hasan',c:'istanbul',ik:'🗡',tur:'Haliç limanının baronu'},
 {id:'capo',ad:'Capo Bernardo',c:'venedik',ik:'🎭',tur:'Venedik kanallarının baronu'},
 {id:'ilya',ad:'Beyaz Ilya',c:'moskova',ik:'🐺',tur:'Moskova pazarlarının baronu'},
 {id:'sahk',ad:'Şahkulu',c:'tebriz',ik:'🔥',tur:'Tebriz kervansaraylarının baronu'},
 {id:'nogay',ad:'Kuyruklu Nogay',c:'bahcesaray',ik:'🐎',tur:'bozkır kaçakçılarının başı'},
 {id:'hans',ad:'Kızıl Hans',c:'nurnberg',ik:'⚒',tur:'Nürnberg loncalarının gölge reisi'}
].filter(r=>typeof CITIES!=='undefined'&&CITIES[r.c]);
const Z=()=>{const z=S.y155=S.y155||{};z.stat=z.stat||{puskur:0,basildi:0,elci:0,cevapsiz:0};z.kilit=z.kilit||{};z.kor=z.kor||{};z.rak=z.rak||{};z.sonE=z.sonE||0;z.kd=z.kd||[];z.esik=z.esik||0;RIV.forEach(r=>{z.rak[r.id]=z.rak[r.id]||{du:'yok',il:0,sonSal:-99,sal:0};});return z;};
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const led=()=>Object.keys(Y().lider).filter(c=>Y().lider[c]&&CITIES[c]&&!own(c));
const unvan=n=>n>=7?'Yeraltı Kralı':n>=5?'Büyük Baron':n>=3?'Yeraltı Baronu':n>=1?'Mahalle patronu':'';
function haber(m){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});}catch(e){}try{akisEkle(m,'dunya');}catch(e){}try{toast(m.slice(0,70));}catch(e){}}
function sonKart(metin,chg){try{S.son={metin,chg:chg||[]};}catch(e){}}

/* ---------- 1) han: çete kanı ve aranma işleri kapatır ---------- */
function hanKapali(c){const z=Z(),y=Y();
 if((z.kilit[c]||0)>S.gun)return {ned:'kan',gun:z.kilit[c]-S.gun,m:`Hancı çete kanı yüzünden seni görmezden geliyor. ${z.kilit[c]-S.gun} gün iş vermeyecek.`};
 if(y.heat>=60)return {ned:'ara',gun:0,m:`Hancı gözünü senden ayırmıyor: aranman ${Math.round(y.heat)}. Aranma 60'ın altına inene kadar iş vermez.`};
 return null;}
const _gk=gorevKabul;
gorevKabul=function(id){try{const k=hanKapali(S.sehir);if(k){toast(k.m.slice(0,80));return null;}}catch(e){console.error('h155',e);}return _gk.apply(this,arguments);};
const _db=duelloBaslat;
duelloBaslat=function(o){const r=_db.apply(this,arguments);
 try{const t=S.duello&&S.duello.tip;if(t&&/^cete|^meydan/.test(t)&&!(S.duello.k155)){S.duello.k155=1;const z=Z(),c=S.sehir;const yeni=!((z.kilit[c]||0)>S.gun);z.kilit[c]=S.gun+20;if(yeni)toast('Çete kanı döküldü; hancı 20 gün iş vermeyecek.');}}catch(e){console.error('d155',e);}
 return r;};

/* ---------- 2) lordlar ---------- */
function lordTutum(c){const il=(S.lordIliski&&S.lordIliski[c])||0,z=Z(),y=Y();
 if((z.kor[c]||0)>S.gun)return ['Koruma altında','#6a8ad0','Subaşı gözünü yumuyor; sana dokunmuyor.'];
 if(y.heat>=70)return ['Düşman','#b3261e','Çetenin her yerde konuşuluyor; haftada ilişkin −3 düşer.'];
 if(y.heat>=40)return ['Gözlüyor','#d4a84b','Karanlık işlerin kulağına gidiyor; haftada ilişkin −1 düşer.'];
 return ['Hoşgörülü','#6fd18a',led().length>=3?'Mahallede düzeni sen sağlıyorsun; lord bunu işine geldiği için görmezden geliyor (haftada +1).':'Şimdilik sessizsin.'];}
function lordBlok(c){const L=led();if(!L.length||own(c))return '';const t=lordTutum(c),z=Z(),kor=(z.kor[c]||0)>S.gun,mes=!!S.aktif;
 return `<div class="sec"><h4>🕯 Yeraltı ve ${esc2(CITY_EK[c].lord)}</h4><p class="note">Lordun sana tutumu: <b style="color:${t[1]}">${t[0]}</b>. ${t[2]}</p>
 <div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="koruma" data-c="${c}" ${mes||kor||S.para<500?'disabled':''}>🤫 Subaşıya koruma parası (500 akçe)<small>${kor?(z.kor[c]-S.gun)+' gün koruma var.':'30 gün lord ve subaşı sana dokunmaz; aranma −8.'}</small></button></div></div>`;}

/* ---------- 3) günlük döngü ---------- */
const _mg=mulkGun;
mulkGun=function(){
 try{const z=Z(),y=Y(),L=led(),n=L.length;
  if(S.gun%7===3){
   // lordlar: aranma ve baronluğa göre ilişki
   L.forEach(c=>{if((z.kor[c]||0)>S.gun)return;const t=lordTutum(c)[0];const d=t==='Düşman'?-3:t==='Gözlüyor'?-1:(n>=3?1:0);if(d){S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+d,-100,100);}});
   // kadınlar: baronluk çekicidir, aranma korkutur
   const ok=n>=3&&y.heat<60;
   try{const ys=S.yasak152=S.yasak152||{son:{},yasak:{},dost:{},deneme:0};ys.dost=ys.dost||{};
    if(ok){L.forEach(c=>{const lord=(CITY_EK[c]||{}).lord;for(let i=0;i<6;i++){const id=c+'|'+lord+'#'+i;if(!ys.dost[id]){ys.dost[id]=1;z.kd.push(id);}}});}
    else if(z.kd.length){z.kd.forEach(id=>{delete ys.dost[id];});z.kd=[];}
   }catch(e){}
   // savaş beyleri: maceracılar baronu sever, soylular aranmadan hoşlanmaz
   try{const d=S.d155&&S.d155.bey;if(d&&window.__d155){window.__d155.BEY.forEach(b=>{const s=d[b.id];if(!s||s.du!=='serbest')return;const sev=/Kondotyer|Landsknecht|Korsan|Kazak|Akıncı|Uskok|Galeri|Levent|Sefil|Stradiot|Tatar|Nogay|Aşiret|Hugenot|Atlı|Mürid/.test(b.tur);
     let dl=0;if(sev&&(n>=3||(y.lider[b.c])))dl=1;else if(!sev&&y.heat>=40)dl=y.heat>=70?-2:-1;if(dl)s.il=cl(s.il+dl,0,100);});}}catch(e){}
   // fethedilmiş şehirlerde elde tutulan çeteler: gölge vergi ve kanunsuz hükümdar
   try{Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c],C=y.cete[c];if(!M||!y.lider[c]||!C)return;const g=Math.round(C.n*3);S.para+=g;if(y.heat>=80)M.huzur=cl(M.huzur-2,0,100);else if(M.huzur<70)M.huzur=cl(M.huzur+1,0,100);});}catch(e){}
   // rakip baronlarla ittifak payı
   RIV.forEach(r=>{const R=z.rak[r.id];if(R.du==='dost'&&y.heat<80){S.para+=50;}});
  }
  // koruma süresi dolunca temizle
  Object.keys(z.kor).forEach(c=>{if(z.kor[c]<=S.gun)delete z.kor[c];});
  // koruma altındaki şehirlerde aranma yavaşça düşer
  if(S.gun%5===0&&Object.keys(z.kor).length)y.heat=Math.max(0,y.heat-1);
  // elçi tetikleyici: namı yayılmış baron (en az 2 şehirde lider, saygı 100+)
  if(!z.bek&&n>=2&&y.saygi>=100){
   if(!z.esik)z.esik=S.gun+10+Math.floor(Math.random()*16);
   else if(S.gun>=z.esik&&S.gun>=z.sonE){const adaylar=RIV.filter(r=>z.rak[r.id].du==='yok');
    if(adaylar.length){const r=adaylar[Math.floor(Math.random()*adaylar.length)];z.stat.elci++;z.bek={r:r.id,gel:S.gun,bit:S.gun+15};z.sonE=S.gun+45;z.esik=0;
     haber(`📨 ${r.ad} (${r.tur}) bir elçi yolladı. Cevabı için 15 günün var; arka sokaklardan elçiyi dinle.`);
     try{S.hikayeKart={varis:'bilgi',baslik:'Elçi · '+r.ad,satir:[`Gece yarısı kapına kapalı bir fayton durdu. İçinden ${ekTR(r.ad,'in')} adamı indi.`,`“Adın ${CITY_EK[r.c]?CITIES[r.c].ad:r.c} sokaklarına kadar ulaştı. Efendim seninle konuşmak istiyor.”`,'Arka sokaklar panelinde elçinin teklifini göreceksin. Acele etme, ama çok da bekleme.'],dugme:'Elçiyi dinle'};}catch(e){}}}}
  // elçiye cevap verilmediyse
  if(z.bek&&S.gun>=z.bek.bit){const r=RIV.find(x=>x.id===z.bek.r),R=z.rak[z.bek.r];z.stat.cevapsiz++;R.du='dusman';R.il=-30;z.bek=null;haber(`📨 ${r.ad} elçisine cevap alamadı; bunu hakaret saydı. Artık seni düşman biliyor.`);}
  // düşman baronların baskınları
  if(S.gun%30===10)RIV.forEach(r=>{const R=z.rak[r.id];if(R.du==='dusman'&&L.length){const c=L[Math.floor(Math.random()*L.length)],C=y.cete[c]||{n:10};R.sal++;
    if(C.n>=18+R.sal*2){z.stat.puskur++;y.saygi+=5;R.il=Math.min(50,R.il+15);if(Math.random()<.4){R.du='baris';R.sal=0;haber(`🛡 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'de')} püskürtüldü; baron barış istedi.`);}else haber(`🛡 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'ye')} saldırdı; çeten püskürttü (saygı +5).`);}
    else{z.stat.basildi++;if(y.cete[c])y.cete[c].n=Math.max(3,Math.round(C.n*.75));const ceza=Math.min(S.para,300);S.para-=ceza;y.heat=cl(y.heat+8,0,100);haber(`💥 ${ekTR(r.ad,'in')} adamları ${ekTR(CITIES[c].ad,'de')} çeteni bastı: adamların azaldı, ${ceza} akçe gitti.`);}}});
 }catch(e){console.error('mg155y',e);}
 return _mg.apply(this,arguments);};

const _mes=mesruiyet;
mesruiyet=function(){const r=_mes.apply(this,arguments);if(!r)return r;let ek=0;try{const yy=Y();if(yy.heat>=60){const n=Object.keys(S.mulk||{}).filter(c=>yy.lider[c]).length;ek=-Math.min(10,n*2);}}catch(e){}return Math.max(0,r+ek);};
const _fe=fethet;
fethet=function(c){const r=_fe.apply(this,arguments);
 try{const y=Y(),M=S.mulk&&S.mulk[c],C=y.cete[c];if(M){
  if(y.lider[c]&&C){const k=Math.round(C.n*0.5);M.garnizon+=k;M.huzur=cl(M.huzur+10,0,100);haber(`🕯 ${ekTR(CITIES[c].ad,'in')} çetesi senin adamların; kapıları açtılar. Garnizon +${k}, huzur +10.`);}
  else if(C&&C.n>=12){M.huzur=cl(M.huzur-10,0,100);y.heat=cl(y.heat+5,0,100);haber(`🕯 ${ekTR(CITIES[c].ad,'in')} çeteleri yeni sahibe karşı: huzur −10, aranma +5. Çete liderini devirmeden şehir rahat etmez.`);}}}catch(e){console.error('f155',e);}
 return r;};
/* ---------- 4) arka sokak paneli: durum + elçi ---------- */
function durumHTML(){const z=Z(),y=Y(),L=led(),n=L.length,mes=!!S.aktif;
 let h='<div class="sec"><h4>🕯 Yeraltı durumu</h4>';
 h+=`<p class="note">${n?`<b>${unvan(n)}</b> · ${n} şehirde çete lideri`:'Henüz bir çetenin başında değilsin.'} · aranma ${Math.round(y.heat)} · saygı ${y.saygi}</p>`;
 const kad=n>=3&&y.heat<60;
 h+=`<p class="note">👩 Saray hanımlarının sana ilgisi: <b>${kad?'artıyor (baronluk onları etkiliyor)':n>=3?'korkuyorlar (aranman çok yüksek)':'yok (3 şehirde lider olunca başlar)'}</b>.</p>`;
 h+=`<p class="note">🏛 Han: <b>${hanKapali(S.sehir)?'iş vermiyor':'açık'}</b>.</p>`;
 {const rv=RIV.find(r=>r.c===S.sehir);if(rv){const R=z.rak[rv.id];h+=R.du==='yok'?`<p class="note">👁 ${rv.ik} Bu şehrin sokaklarında ${esc2(rv.tur)} diye biri anılıyor; henüz seninle tanışmadı.</p>`:`<p class="note">👁 ${rv.ik} ${esc2(rv.ad)} bu şehrin baronu (${{dost:'ortağın',dusman:'düşmanın',baris:'barışta'}[R.du]}).</p>`;}}
 if(z.bek){const r=RIV.find(x=>x.id===z.bek.r),k=z.bek.bit-S.gun;
  h+=`<p class="note">📨 <b>${r.ik} ${esc2(r.ad)}</b> elçisi bekliyor (${k} gün). “Efendim seninle ya ortak çalışmak ya da hesaplaşmak istiyor.”</p>
  <div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="ittifak" ${mes||S.para<600?'disabled':''}>🤝 Ortaklık öner (600 akçe)<small>Haftada +50 akçe pay; baskın yapmaz.</small></button>
  <button class="chip" data-a="krl" data-t="r155" data-k="haracver" ${mes||S.para<300?'disabled':''}>💰 Hatır parası (300 akçe)<small>Gerginlik düşer; ama dost olmaz, sonra yine gelebilir.</small></button>
  <button class="chip savasac" data-a="krl" data-t="r155" data-k="ret" ${mes?'disabled':''}>⚔ Reddet<small>Düşman olur; ayda bir adamlarını yollar. Çeten güçlüyse püskürtürsün.</small></button></div>`;}
 RIV.forEach(r=>{const R=z.rak[r.id];if(R.du==='yok')return;const d={dost:'🤝 ortak',dusman:'⚔ düşman',baris:'🕊 barış'}[R.du]||R.du;h+=`<p class="note">${r.ik} ${esc2(r.ad)} · ${d}</p>`;});
 return h+'</div>';}
const _pc=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(typeof h==='string'){
  if(k==='arka'){h+=durumHTML();}
  else if(k==='han'){const q=hanKapali(S.sehir);if(q){const mes=!!S.aktif;h=`<div class="sec"><h4>⛔ Hancı iş vermiyor</h4><p class="note">${q.m}</p>${q.ned==='kan'?`<div class="chips"><button class="chip" data-a="krl" data-t="r155" data-k="hanci" ${mes||S.para<400?'disabled':''}>🤫 Hancının ağzını kapat (400 akçe)<small>Hancı kanı unutur; işler yeniden açılır.</small></button></div>`:''}</div>`+h;}}
  else if(k==='lord'&&(UI.sarSek||'huzur')==='huzur'&&sahipOf(S.sehir)!=='oyuncu'){h+=lordBlok(S.sehir);}
 }}catch(e){console.error('p155',e);}
 return h;}});

/* ---------- 5) tıklama ---------- */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='r155'){if(S.aktif)return true;const z=Z(),y=Y(),p=snap();let m=null,ch=[];
  if(d.k==='koruma'){const c=d.c||S.sehir;if(S.para>=500&&!((z.kor[c]||0)>S.gun)){S.para-=500;z.kor[c]=S.gun+30;y.heat=Math.max(0,y.heat-8);m=`${CITY_EK[c].lord} adına subaşıya koruma parası gönderdin. 30 gün kimse sana dokunmayacak.`;ch=fark(p).concat([['🛡 Koruma 30 gün',true]]);}}
  else if(d.k==='hanci'){const c=S.sehir;if(S.para>=400&&(z.kilit[c]||0)>S.gun){S.para-=400;z.kilit[c]=0;m='Hancının eline birkaç akçe sıkıştırdın; kan lekesi unutuldu. İşler yeniden açıldı.';ch=fark(p);}}
  else if(z.bek&&['ittifak','haracver','ret'].indexOf(d.k)>=0){const r=RIV.find(x=>x.id===z.bek.r),R=z.rak[r.id];
   if(d.k==='ittifak'&&S.para>=600){S.para-=600;R.du='dost';R.il=40;m=`${r.ad} ile ortaklık kurdun; adamları sokaklarda sana yol veriyor. Haftada 50 akçe pay gelecek.`;ch=fark(p).concat([['🤝 Ortaklık',true]]);}
   else if(d.k==='haracver'&&S.para>=300){S.para-=300;R.du='baris';R.il=10;m=`${r.ad} hatır parasını kabul etti; şimdilik barış var.`;ch=fark(p);}
   else if(d.k==='ret'){R.du='dusman';R.il=-40;m=`${ekTR(r.ad,'in')} elçisi kapıdan çevrildi. Baron bunu unutmayacak; adamları ayda bir gelecek.`;ch=[['⚔ Düşman edindin',false]];}
   if(m)z.bek=null;}
  if(m){sonKart(m,ch);try{kaydet();}catch(e){}render();}return true;}
 return _kt.apply(this,arguments);};
function gucYer(){const z=Z(),y=Y(),L=Object.keys(y.lider).filter(c=>y.lider[c]);
 let h='<div class="sec"><h4>🕯 Yeraltı gücü</h4>';
 h+=`<p class="note">${L.length?`<b>${unvan(L.length)}</b> · ${L.length} şehirde çete lideri (${L.map(c=>CITIES[c].ad+(own(c)?' ★':'')).join(', ')}) · toplam ${L.reduce((a,c)=>a+((y.cete[c]||{}).n||0),0)} adam`:'Henüz çete liderliğin yok.'} · aranma ${Math.round(y.heat)}.</p>`;
 if(L.some(own))h+=`<p class="note">★ Fethettiğin şehirdeki çeteler haftalık gölge vergi (adam başı 3 akçe) getirir; aranma 60'ın üstündeyse meşruiyetin düşer, 80'in üstündeyse o şehirlerde huzur kaybolur.</p>`;
 const bil=RIV.filter(r=>z.rak[r.id].du!=='yok');
 h+=bil.length?bil.map(r=>{const R=z.rak[r.id];return `<p class="note">${r.ik} <b>${esc2(r.ad)}</b> · ${CITIES[r.c].ad} · ${esc2(r.tur)} · ${{dost:'🤝 ortak',dusman:'⚔ düşman',baris:'🕊 barış'}[R.du]}</p>`;}).join(''):'<p class="note">Namın yayıldıkça rakip baronlar sana elçi yollar; tanıştıkların burada görünür.</p>';
 return h+'</div>';}
window.__y155={RIV,Z,led,hanKapali,lordTutum,durumHTML,unvan,gucYer};
})();
