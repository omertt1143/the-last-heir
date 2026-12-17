/* ===== 165: MİZAÇ ve FLÖRT · her kişiye kendi mizacı, kendi sözleri, tanıdıkça açılan sırlar, karşılıklı mektuplaşma ===== */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const BUY=s=>s.charAt(0).toLocaleUpperCase('tr')+s.slice(1);

/* ---------- MİZAÇLAR ---------- */
const MZ={
 sicak:{ad:'Cana yakın',i:'🌞',tarif:'İçi dışı bir; seni yıllardır tanıyormuş gibi konuşur.',sev:['aile','saka'],sevmez:[],acil:0.9,mek:['gonul','saka'],mekS:['olcu'],
  hal:{merak:['Gel otur şöyle, anlat bakalım; bugün nerelerdeydin?','Yüzünden belli, bir şey olmuş. Anlatmadan kalkmak yok.'],neseli:['Seni görünce gülesim geliyor, neden acaba?','Bugün öyle keyifliyim ki, sen de bir şey anlat da beraber gülelim.'],hayal:['Bazen düşünüyorum: seninle bir yola çıksak nereye giderdik?','Anlat bana uzakları; ben buradan hiç çıkmadım.'],ciddi:['Bugün biraz dalgınım. Sen konuş, ben dinleyeyim.','Babam yine hesap kitap derdinde. Sen de mi öyle yorgunsun?'],kusku:['Dün gelmedin. Merak ettim, kızdım da biraz.','Seni başka bir kızla konuşurken gördüler diyorlar. Doğru mu?']},
  yakin:['Gel, sana bir tas çorba koydum; aç gezme öyle.','Kaftanının yakası yine yamuk; dur, düzelteyim.','Sen gidince ev sessizleşiyor sanki. Daha evlenmedik ama alıştım sana.','Yorulmuşsun. Başını şöyle koy, biraz dinlen.'],
  t:{iyi:['(Kahkahayı bastı) Ah sen yok musun sen!','(Elini tuttu) Bak, işte böyle konuşunca seni bırakasım gelmiyor.'],orta:['(Gülümsedi) Anlat, anlat; dinliyorum.','Hıı, sonra ne oldu?'],bos:['(Başını yana eğdi) Bugün biraz durgunsun galiba.','Peki, peki… başka bir şey anlat.'],kotu:['Hiç yakışmadı bu söz sana.','(Bozuldu ama belli etmemeye çalıştı.)']},
  hat:['Unutmamışsın! (Gözleri doldu) Kimse hatırlamaz bunları.','Sen beni gerçekten dinliyorsun, değil mi?'],
  selam:['Bir gülümsemeyle yanına geldi; sanki çoktandır bekliyormuş.','“Yabancısın galiba, gel otur,” der gibi baktı.'],
  es:{yuk:['Gel bakalım evin direği; bugün sana sevdiğin yemeği yaptım.','Sensiz sofra kurmuyorum artık, bilesin.','Akşam olunca kapıya bakıyorum; sen gelince ev ısınıyor.'],orta:['İşlerin nasıl gitti? Anlat, bütün gün merak ettim.','Bugün komşu geldi, seni sordu. Ben de “benim kocam yollarda” dedim, gururla.'],dus:['Biraz kırgınım ama sana kızgın kalamıyorum, biliyorsun.','Gel otur hele; konuşmadan küsmek yakışmaz bize.']},
  h:{ilk:['Selam olsun {ben}’e,','Merhaba {ben},'],yakin:['Canım {ben},','Sevgili {ben},'],ask:['Gözümün nuru {ben},','Canımın içi {ben},']},
  y:{hal:'Mektubun geldi, sevinçten mutfakta tencereyi taşırdım.',siir:'Yazdığın beyitleri yüksek sesle okudum, sonra utandım; neyse kimse duymadı.',hediye:'Armağanın geldi! Hemen taktım, aynanın karşısından ayrılamadım.',gonul:'Yazdıklarını okurken sesini duyar gibi oldum.',saka:'Mektubunda yine takılmışsın bana; güldüm ama intikamım acı olacak.',olcu:'Mektubun biraz soğuktu sanki. Yorgun musun, yoksa bana mı kırgınsın?',hatir:'Söylediğimi hatırlamışsın… bunu okuyunca ağladım biraz, kızma.'},
  oz:['Bugün çarşıda senin sevdiğin incirden aldım; sonra kime yedireceğim diye düşündüm.','Akşamları kapının önünde oturup yolu izliyorum; komşular dalga geçiyor artık.'],
  soru:['Sen en çok neyi özlüyorsun yollarda? Bana doğruyu yaz.','Orada yemekler nasıl? Karnın doyuyor mu bari?'],
  k:{ilk:['Kendine iyi bak.','Selametle.'],yakin:['Çabuk yaz, bekliyorum.','Allah’a emanet ol.'],ask:['Seni bekleyen,','Gözüm yolda.']},
  sitem:['Mektubuma cevap yok. Kızmıyorum… ama üzüldüm, bilesin.','Sana kırgın kalmayı beceremiyorum ama bu sefer biraz kırgınım.'],soguk:'Mektubunu aldım. Bugün içim sıkkın, uzun yazamayacağım.'},
 ketum:{ad:'Ketum',i:'🌙',tarif:'Kolay açılmaz; ama sabredene sırlarını tek tek verir.',sev:['ilim','hatir'],sevmez:['ovgu','saka'],acil:0.3,mek:['olcu','siir'],mekS:['saka'],
  hal:{merak:['…Nereden geldin?','Sen çok soru sormuyorsun. Bu iyi.'],neseli:['(Hafifçe gülümsedi, sonra hemen ciddileşti.)','Bugün… güzel bir gün.'],hayal:['Bazen pencereden dağlara bakarım. Ötesinde ne var, merak ederim.','Uzak yerler… Anlatırsan dinlerim.'],ciddi:['Konuşmak için konuşmayı sevmem.','Söyleyeceğin bir şey varsa söyle.'],kusku:['Neden benimle konuşuyorsun?','Seni tanımıyorum.']},
  yakin:['Sana bir şey söyleyeceğim ama kimseye anlatmayacaksın.','Seninle susmak bile rahat. Bunu kimseye söylememiştim.','Eskiden kimseye açılmazdım. Sana nasıl oldu bilmiyorum.'],
  t:{iyi:['(Uzun uzun baktı) …Doğru söylüyorsun.','(İlk kez gözlerini kaçırmadan güldü.)'],orta:['Hm.','(Başını hafifçe salladı.)'],bos:['(Sustu.)','…'],kotu:['(Yüzünü çevirdi.)','Bunu söylememeliydin.']},
  hat:['(Durdu) …Bunu hatırladın mı? Kimseye anlatmamıştım ki başka.','Demek dinliyormuşsun. (Sesi titredi.)'],
  selam:['Seni süzdü, tek kelime etmedi.','Göz göze geldiniz; hemen bakışını kaçırdı ama gitmedi de.'],
  es:{yuk:['(Sessizce yanına oturdu, elini avucuna bıraktı.) Konuşmasak da olur.','Bugün seni düşündüm. Sadece bunu söyleyecektim.','Sana bir sır daha vereyim mi? …Seni seviyorum. İşte.'],orta:['Hoş geldin.','Yorgunsun. Otur.'],dus:['(Uzaktan seni izliyor, bir şey demiyor.)','Bir şey sormayacak mısın?']},
  h:{ilk:['{ben},','Efendi {ben},'],yakin:['{ben},','Sevgili {ben},'],ask:['{ben}… benim {ben}’im,','Sevgili {ben},']},
  y:{hal:'Mektubunu aldım. Kısa yazacağım, kusura bakma; çok yazınca söz değerini yitirir.',siir:'Beyitlerini okudum. Bir tanesini ezberledim. Hangisi olduğunu söylemeyeceğim.',hediye:'Armağanın yerinde. Kimse sormadı, ben de söylemedim.',gonul:'Bu kadar açık yazman… beni korkuttu biraz. Ama kötü bir korku değil.',saka:'Şakanı anlamadım galiba. Ya da anlamak istemedim.',olcu:'Ölçülü yazman hoşuma gitti. Sözü tartan insana güvenirim.',hatir:'Söylediğimi unutmamışsın. Bunu yazmana gerek yoktu… ama iyi ki yazdın.'},
  oz:['Bu akşam yağmur yağdı. Seni düşündüm, o kadar.','Kimseye mektup yazmam. Sana yazıyorum. Bunu bil.'],
  soru:['Senin hiç kimseye anlatmadığın bir şey var mı?','Yalnız kaldığında ne düşünürsün?'],
  k:{ilk:['Hoşça kal.','—'],yakin:['Yine yaz.','Bekliyorum. Söylemiş olmayayım.'],ask:['Senin olan,','Sessizce bekleyen,']},
  sitem:['Bir aydır sessizsin. Ben de susmayı bilirim.','Yazmayacaksan bari söyle. Beklemek yoruyor.'],soguk:'Aldım. İyiyim.'},
 nazli:{ad:'Nazlı',i:'🌹',tarif:'Cilvelidir; seni biraz süründürmeden gönlünü vermez.',sev:['ovgu','hediye'],sevmez:['ilim'],acil:0.5,mek:['gonul','hediye'],mekS:['olcu'],
  hal:{merak:['Herkes bana bakıyor da sen neden bakmıyorsun bakalım?','Söyle bakalım, beni mi görmeye geldin yoksa tesadüf mü?'],neseli:['Bugün güzel miyim? Bak, yalan söyleme.','Gülme öyle; yoksa ben de gülerim, sonra herkes bize bakar.'],hayal:['Bir gün biri gelip beni buradan alıp götürse… Hayal işte.','Şam’ın ipeklerini, İstanbul’un gemilerini bana anlatır mısın?'],ciddi:['Bugün nazım yok, sadece sorayım: niyetin ne?','Herkes tatlı söz söyler. Sen farklı bir şey söyle.'],kusku:['Bu sözleri kaç kişiye söyledin bakalım?','Beni o kadar kolay mı sandın?']},
  yakin:['Bugün senin için süslendim; fark etmezsen küserim.','Biri bana çiçek getirmiş, istemedim. Senden gelse alırdım.','Bana bakmaktan sıkılmıyor musun? İyi, sıkılma.'],
  t:{iyi:['(Yanakları kızardı, yelpazesinin arkasına saklandı.) Yalancı!','(Güldü, saçının telini kulağının arkasına attı.) Devam et, hoşuma gidiyor.'],orta:['Fena değil. Ama daha iyisini bekliyorum.','Hıh… Bakalım.'],bos:['(Esnedi, sonra güldü.) Şaka şaka.','Sıkıldım ama.'],kotu:['Bana böyle mi konuşulur?','(Burnunu kaldırıp döndü.) Hiç beklemezdim.']},
  hat:['Aaa, hatırlamışsın! Demek beni düşünüyorsun gizli gizli.','Bunu unutsaydın bir daha konuşmazdım seninle. Neyse ki unutmadın.'],
  selam:['Seni gördü, görmezden geldi; ama üçüncü kez dönüp baktı.','Yelpazesini açıp kapadı; senin yaklaşmanı bekliyordu belli ki.'],
  es:{yuk:['Kocacığım, bugün bana hiç “güzelsin” demedin. Borcun birikti.','Bana bakışın hâlâ ilk günkü gibi mi? Bak bakayım gözüme.','Bütün gün seni bekledim; şimdi biraz da sen beni bekle, nazım var.'],orta:['Geldin mi? Hediyem nerede?','Bugün süslendim, fark eden yok bu evde.'],dus:['Bana küsmüş müydün, ben mi sana küstüm, unuttum. Neyse, gönlümü al.','Hıh. Hatırladın demek beni.']},
  h:{ilk:['{ben} Efendi,','Bana mektup yazan cesur {ben},'],yakin:['Yaramaz {ben},','Sevgili {ben},'],ask:['Benim {ben}’im,','Gönlümün sahibi {ben},']},
  y:{hal:'Mektubun geldi. Kısacık! Bana bu kadar mı söz düştü?',siir:'Şiirini okudum. Hmm… fena değil. Tamam, güzeldi. Çok güzeldi.',hediye:'Armağanın elime ulaştı; herkes kimden diye soruyor, söylemiyorum, çatlasınlar.',gonul:'Böyle yazarsan ben nasıl naz yaparım, söyler misin?',saka:'Takılmışsın bana, sanki ben sana takılmıyormuşum gibi.',olcu:'Bu ne soğuk mektup böyle? Kâtibine mi yazdırdın?',hatir:'Söylediğimi hatırlamışsın. Tamam, bu sefer affettim seni.'},
  oz:['Pazarda bir kumaş gördüm; sen olsan bana alırdın diye bakıp durdum.','Bugün kınamı yaktım; gören yok ki güzel mi diyecek.'],
  soru:['Orada benden güzel kızlar var mı? Doğru söyle.','Bana bir sonraki mektupta ne getireceksin?'],
  k:{ilk:['Belki cevap yazarım.','Selam olsun.'],yakin:['Bekletme beni, kızarım.','Çabuk yaz yoksa küserim.'],ask:['Nazlı yârin,','Seni bekleyen (ama belli etmeyen)']},
  sitem:['Bir aydır yok musun? Bana bu kadar nazı da ben yaparım, sen yapamazsın.','Sana küstüm. Ama mektup yazarsan barışırım. Belki.'],soguk:'Mektubunu aldım. Şimdi meşgulüm.'},
 sair:{ad:'Şair ruhlu',i:'📜',tarif:'Sözün güzeline vurgun; dünyayı beyitlerle görür.',sev:['ilim','cesaret'],sevmez:['saka'],acil:0.6,mek:['siir','gonul'],mekS:['saka'],
  hal:{merak:['Gözlerinde bir hikâye var. Anlatır mısın?','Her yolcu bir şiir taşır içinde; seninki ne?'],neseli:['Bugün bülbüller erken öttü; bir sevinç varmış demek.','Gülüşün bir mısra gibi; yarım kaldı, tamamla.'],hayal:['Bir gün denizi görsem, ona bir gazel yazacağım.','Ay ışığında yol yürümek nasıl bir şey?'],ciddi:['Fuzuli’yi okudun mu hiç? ‘Aşk derdiyle hoşem…’','Söz insanın aynasıdır. Seninki ne gösteriyor?'],kusku:['Güzel sözleri herkes ezberler. Seninkiler kendinin mi?','Şairler yalan söyler derler. Sen şair misin?']},
  yakin:['Dün gece senin için bir mısra yazdım; ikincisini sen yazacaksın.','Seni düşününce kelimeler kendiliğinden diziliyor.','Bir gün ikimizin hikâyesini yazarsam, sonu nasıl biter sence?'],
  t:{iyi:['(Gözleri parladı) İşte bu! Bunu bir yere yazmalıyım.','(Elini kalbine koydu.) Böyle konuşan az kaldı bu dünyada.'],orta:['Güzel… ama biraz daha derin olabilirdi.','(Düşüncelere daldı.)'],bos:['Hımm. Söz var, ruh yok.','(Pencereden dışarı baktı.)'],kotu:['Ne kaba bir söz… Kulaklarım incindi.','(Kaşlarını çattı.) Bu dile yakışmadı.']},
  hat:['Hatırlıyorsun… Bunu bir beyte koyacağım, bil.','Söz uçar derler; seninki uçmamış.'],
  selam:['Elindeki kitaptan başını kaldırdı; seni bir mısra gibi süzdü.','Duvar dibinde bir şeyler karalıyordu; seni görünce kâğıdı katladı.'],
  es:{yuk:['Sana yeni bir gazel yazdım; ama ancak gece okurum.','Bu evin her köşesinde bir şiir var artık; hepsi seninle ilgili.','Sen bana kafiye oldun; artık sensiz mısra tamamlanmıyor.'],orta:['Bugün bir dörtlük yazdım, dinler misin?','Yolların tozu kokuyor üstün; ama o da güzel.'],dus:['Son yazdığım şiirler hep hüzünlü. Nedenini sen bilirsin.','Sana yazdığım mektupları okumuyorsun galiba.']},
  h:{ilk:['Muhterem {ben},','Yolların yolcusu {ben},'],yakin:['Gönül dostum {ben},','Sevgili {ben},'],ask:['Ey gönlümün gazeli {ben},','Canımın mısraı {ben},']},
  y:{hal:'Mektubun geldi; kısa ama içinde bir sıcaklık var. Satır aralarını da okudum.',siir:'Beyitlerini okurken mum bitti, karanlıkta ezberden devam ettim.',hediye:'Armağanın güzel; ama bana en güzel hediye senin yazdığın bir satırdır.',gonul:'Kalbini kâğıda dökmüşsün. Mürekkep bile titremiş sanki.',saka:'Şakanı anladım… ama ben bu mektupta bir beyit arardım.',olcu:'Ölçülüsün; ama aşkın ölçüsü olur mu?',hatir:'Söylediğimi hatırlamışsın. Bunu bir gazelin son beytine koyacağım.'},
  oz:['Bu gece ay doluydu. “Bir yolcu var o ayın altında” diye yazdım.','Hasret bir kuyu gibiymiş; baktıkça derinleşiyor.'],
  soru:['Sana bir mısra yolluyorum: “Gözüm yolda, gönlüm sende…” İkincisini sen yaz.','En sevdiğin söz hangisi? Bana yaz, ben de ezberleyeyim.'],
  k:{ilk:['Hürmetle.','Selam ve dua ile.'],yakin:['Mısraını bekliyorum.','Kalemim seninle.'],ask:['Senin şairin,','Bir mısra gibi bekleyen,']},
  sitem:['Bir aydır bir satırın yok. Kalemin mi kırıldı, gönlün mü?','Şiirlerim cevapsız kaldı; şair cevapsız kalınca susar.'],soguk:'Mektubunu aldım. İlham perim bugün küs, kısa yazıyorum.'},
 hazir:{ad:'Hazırcevap',i:'😏',tarif:'Dili sivri, aklı keskin; seninle laf yarıştırmaya bayılır.',sev:['saka','cesaret'],sevmez:['ovgu'],acil:0.6,mek:['saka','gonul'],mekS:['olcu'],
  hal:{merak:['Yine mi sen? Bir gün de beni şaşırt bakalım.','Anlat bakalım, yine hangi kervanı soydun?'],neseli:['Bugün iddiaya girerim, beni güldüremezsin.','Yüzündeki o ifade… yine bir şey yumurtlayacaksın.'],hayal:['Çöllerde aslanla güreştim deme; inanmam.','Yolda başına gelenleri anlat; yalanını ben ayıklarım.'],ciddi:['Bugün şaka yok, gerçekten soruyorum: sen kimsin?','Laf ebeliği bir yere kadar; derdin ne?'],kusku:['Bu tatlı dil kime çalışıyor bakalım?','Her gelen “sen başkasın” der. Sen de mi?']},
  yakin:['Senden başka biriyle laf yarıştırınca tadı çıkmıyor, biliyor musun?','Bana bir şaka yap; gülmezsem seni affetmem.','Seninle evlenen kadın sıkılmaz; ama başı ağrır.'],
  t:{iyi:['(Kahkahayı bastı, sonra ağzını kapattı.) Kazandın, bu seferlik!','Ha! İşte bu. Lafı yapıştırdın.'],orta:['Eh, fena değil. Daha iyisini beklerdim.','Hıh, kurtardın.'],bos:['Bu muydu yani?','(Gözlerini devirdi.)'],kotu:['Ayıp ayıp. Daha iyisini bilirsin.','(Dudak büktü.) Bu laf sana yakışmadı.']},
  hat:['Bunu hatırlıyor musun? Vay, sen dinliyormuşsun meğer!','Aferin, ezberlemişsin. Sınavı geçtin.'],
  selam:['Kaşını kaldırıp seni baştan aşağı süzdü: “Buyur, ne lazım?”','Yanından geçerken bir laf attı; sen dönünce güldü.'],
  es:{yuk:['Hoş geldin efendi; yine bir şey kırdıysan şimdiden söyle.','Bütün gün aklıma güzel bir laf geldi, sana saklıyordum: …Seni seviyorum. Ha! Beklemiyordun.','Senin gibi bir adamla evlendim ya, kimse bana akıl öğretemez artık.'],orta:['Yolda ne gördün? Yalan katmadan anlat.','Seni bekleyeyim derken üç kişiyle kavga ettim, haberin olsun.'],dus:['Ooo, kimleri görüyorum! Yolunu mu şaşırdın?','Ben buradayım; ama sen nerdesin, bilen yok.']},
  h:{ilk:['Pek muhterem {ben},','Ey yolların kahramanı {ben},'],yakin:['Haylaz {ben},','Sevgili baş belam {ben},'],ask:['Canım {ben},','Biricik baş belam {ben},']},
  y:{hal:'Mektubun geldi. İki satır! Eliniz mi ağrıdı, efendim?',siir:'Şiir mi yazdın? Kimden aşırdın? Neyse, güzel olmuş, itiraf ediyorum.',hediye:'Armağanın geldi. Rüşvet mi bu? Kabul ediyorum.',gonul:'Bu kadar tatlı yazma; bir dahaki laf yarışında elim zayıf kalıyor.',saka:'Şakana bir saat güldüm; sonra intikam planı yaptım. Bekle beni.',olcu:'Mektup mu bu, kadı fermanı mı? Biraz gevşe, kimse ısırmaz.',hatir:'Söylediğimi hatırlamışsın! Sana bir puan veriyorum. Bir tane, şımarma.'},
  oz:['Burada laf atacak kimse kalmadı; dilim paslanıyor.','Hancıya bir şaka yaptım, anlamadı. Senin yokluğun işte böyle hissettiriyor.'],
  soru:['Orada beni kaç kere andın? Doğru say.','Bana yolda başına gelen en saçma şeyi anlat.'],
  k:{ilk:['Cevap yazarsan yazarsın.','Kalemin kırılmasın.'],yakin:['Gecikme, laf biriktiriyorum.','Cevap bekliyorum, şakasız.'],ask:['Seni (biraz) özleyen,','Laf yarışının galibi,']},
  sitem:['Bir aydır yoksun. Bu sefer şaka yapmayacağım; kırıldım.','Mektubuma cevap yazmamak da bir cevaptır, öyle mi? Peki.'],soguk:'Aldım. Bugün laf yarıştıracak hâlim yok.'},
 utangac:{ad:'Utangaç',i:'🌷',tarif:'Yüzüne söyleyemediğini mektupla yazar; sabırla açılır.',sev:['aile','hediye'],sevmez:['cesaret'],acil:0.4,mekAcil:0.8,mek:['gonul','siir'],mekS:['saka'],
  hal:{merak:['(Yere bakarak) Siz… uzaklardan mı geldiniz?','Ben… şey, sizi daha önce görmüştüm galiba.'],neseli:['(Gülüşünü eliyle sakladı.)','Bugün… güzel bir gün, değil mi?'],hayal:['Ben hiç buradan çıkmadım. Dışarısı nasıl?','Anlatır mısınız… ama yavaş anlatın.'],ciddi:['Ben çok konuşamam, kusura bakmayın.','Annem yabancılarla konuşmamamı söyler.'],kusku:['Neden benimle konuşuyorsunuz?','(Bir adım geri çekildi.)']},
  yakin:['Size bir şey söyleyecektim ama… unuttum. Yok, unutmadım, utandım.','Siz gelince ellerim titriyor, fark ettiniz mi?','Mektuplarınızı saklıyorum. Hepsini.'],
  t:{iyi:['(Yüzü kıpkırmızı oldu, ama gülümsüyordu.)','(Fısıltıyla) Çok güzel söylediniz.'],orta:['(Başını salladı, bir şey diyemedi.)','Hı hı…'],bos:['(Sessizce önüne baktı.)','(Bir şey demedi.)'],kotu:['(Gözleri doldu, başını çevirdi.)','Ben… gitsem iyi olacak.']},
  hat:['(Şaşırdı) Bunu… hatırladınız mı? (Sesi kısıldı.)','Kimse hatırlamazdı… teşekkür ederim.'],
  selam:['Seni görünce elindeki testiyi neredeyse düşürüyordu.','Başını önüne eğdi; ama yanından ayrılmadı.'],
  es:{yuk:['(Yanına sokuldu, bir şey demeden başını omzuna koydu.)','Hâlâ seni görünce yüzüm kızarıyor, gülme.','Sana söyleyemediklerimi yastığa söylüyorum geceleri.'],orta:['Hoş geldin… Su getireyim mi?','Bugün sana bir mendil işledim. (Utanarak uzattı.)'],dus:['(Uzaktan baktı, yaklaşamadı.)','Ben… seni çok bekledim.']},
  h:{ilk:['Muhterem {ben},','{ben} Efendi,'],yakin:['Sevgili {ben},','Aziz {ben},'],ask:['Canım {ben},','Sevgilim {ben},']},
  y:{hal:'Mektubunuz geldi. Elim titreyerek açtım. Yüzünüze söyleyemediğimi buraya yazıyorum: çok sevindim.',siir:'Şiirinizi okudum… sonra yastığımın altına koydum. Bunu yazdığıma inanamıyorum.',hediye:'Armağanınız geldi. Kimse görmesin diye sandığa sakladım; her gece bakıyorum.',gonul:'Bu kadar güzel yazmayın… Ben nasıl cevap vereceğim şimdi?',saka:'Şakanızı anladım ama yüzüm kızardı, yine de güldüm.',olcu:'Mektubunuz kısaydı. Bir şey mi yaptım acaba?',hatir:'Söylediğimi hatırlamışsınız… Bunu okuyunca bütün gün gülümsedim.'},
  oz:['Yüzünüze söyleyemem ama burada yazabilirim: sizi özlüyorum.','Bugün size bir mendil işledim. Ne zaman verebilirim bilmiyorum.'],
  soru:['Siz… beni hiç düşünüyor musunuz?','Bir gün döndüğünüzde beni tanır mısınız?'],
  k:{ilk:['Saygılarımla.','Hürmetle.'],yakin:['Cevabınızı bekliyorum… sabırla.','Size dua ediyorum.'],ask:['Sizin,','Utanarak ama içtenlikle,']},
  sitem:['Bir aydır mektup yok. Bir şey mi yaptım? Lütfen söyleyin.','Beklemekten korkmuyorum ama unutulmaktan korkuyorum.'],soguk:'Mektubunuzu aldım. Teşekkür ederim.'},
 magrur:{ad:'Mağrur',i:'👑',tarif:'Saygı ister; iltifata değil, işine ve sözüne bakar.',sev:['cesaret','ilim'],sevmez:['ovgu','saka'],acil:0.35,mek:['olcu','siir'],mekS:['saka','hediye'],
  hal:{merak:['Adını duydum. Söylendiği kadar var mısın?','Kimsin, ne iş yaparsın? Açık söyle.'],neseli:['Bugün hoş bir gün. Bozma.','(Hafifçe güldü.) Şaşırtıcısın.'],hayal:['Seferlerden, savaşlardan anlat. Masal değil, gerçeği.','Ben de erkek olsaydım, at sürer, kılıç kuşanırdım.'],ciddi:['Boş söze vaktim yok.','Babam beni sıradan birine vermez. Bilesin.'],kusku:['Bana yaklaşan herkes bir şey ister. Sen ne istiyorsun?','İltifat edersen konuşmayı bitiririm.']},
  yakin:['Sana karşı gururumu biraz bıraktım. Kimseye söyleme.','Seninle konuşurken kendimi bir kraliçe gibi değil, bir insan gibi hissediyorum.','Başkasına eğilmem; sana biraz eğiliyorum, fark ettin mi?'],
  t:{iyi:['(Başını hafifçe eğdi.) Saygıyı hak ettin.','(Gözlerinde bir parıltı.) Bunu beklemiyordum. Güzel.'],orta:['Kabul edilebilir.','(Bir kaşını kaldırdı.)'],bos:['Ve?','(Soğukça baktı.)'],kotu:['Benimle böyle konuşulmaz.','(Ayağa kalktı.) Haddini bil.']},
  hat:['(Şaşkınlığını gizleyemedi.) Bunu aklında tutmuşsun. Değer verdiğini gösterir.','Unutmamışsın. Bu bir saygıdır; kabul ediyorum.'],
  selam:['Seni baştan aşağı süzdü; selamını alıp almamak arasında kaldı.','Başını dik tutup yanından geçti; sonra durdu.'],
  es:{yuk:['Senin gibi bir eşim olduğu için gururluyum. Bunu bir kez söyleyeceğim.','Herkes bana boyun eğer; sen eğmezsin. Seni bu yüzden seviyorum.','Bugün senin adını andılar meclislerde. Başım dik yürüdüm.'],orta:['Hoş geldin. İşlerin yolunda mı?','Evin düzeni yerinde. Senin işlerin?'],dus:['Beni bu kadar beklettiğin için özür bekliyorum.','Eşinin değerini bilmeyen adama ben eş olmam.']},
  h:{ilk:['Muhterem {ben},','{ben} Bey,'],yakin:['Saygıdeğer {ben},','Değerli {ben},'],ask:['Sevgili {ben},','Gönlümün beyi {ben},']},
  y:{hal:'Mektubunu aldım. Kısa ve yerinde; böyle yazmanı beğendim.',siir:'Beyitlerin kendi kaleminden mi? Öyleyse takdir ediyorum.',hediye:'Armağanın geldi. Pahalı olması değil, düşünülmüş olması önemli.',gonul:'Bu kadar açık yazmak cesaret ister. Cesareti severim.',saka:'Şakacı bir mektup. Ben şakadan anlamam, bunu bilmen gerek.',olcu:'Ölçülü yazmışsın. Ağırbaşlılığı severim.',hatir:'Söylediğimi hatırlamışsın. Bu bana değer verdiğini gösterir.'},
  oz:['Seni düşündüğümü kimseye söylemedim. Sana söylüyorum.','Babam sorduğunda adını andım. Kızmadı.'],
  soru:['Gelecekte kendini nerede görüyorsun? Açık yaz.','Uğruna her şeyi göze alacağın bir şey var mı?'],
  k:{ilk:['Selam.','Hürmetle.'],yakin:['Cevabını beklerim.','Sözünün eri ol.'],ask:['Senin,','Gururla bekleyen,']},
  sitem:['Bir aydır cevap yok. Ben kimseyi iki kez beklemem.','Değer vermediğin belli oldu. Bunu unutmam.'],soguk:'Aldım. Şimdilik bu kadar.'},
 asi:{ad:'Asi ruhlu',i:'🐎',tarif:'Kafese sığmaz; macera ister, “evlilik” lafından kaçar.',sev:['cesaret','saka'],sevmez:['aile'],acil:0.7,mek:['saka','gonul'],mekS:['olcu'],
  hal:{merak:['Yolda neler gördün? Hepsini anlat, hiçbirini atlama!','Sen gerçekten haydutlarla dövüştün mü?'],neseli:['Bugün ata binip ovaya kaçtım; kimse yakalayamadı!','Hadi bir yarış yapalım, kim önce çeşmeye varacak?'],hayal:['Bir gün bir gemiye binip gideceğim; nereye olduğu önemli değil.','Dağların ardında ne var? Benim için öğren.'],ciddi:['Herkes bana “otur evinde” diyor. Sen de mi diyeceksin?','Kendi yolumu kendim seçerim.'],kusku:['Beni evcilleştirmeye mi geldin?','Söylesene, sen de mi babamın adamlarından birisin?']},
  yakin:['Bir gün beni de yanına alırsın, değil mi? Söz ver.','Seninle olunca kafes gibi gelmiyor bu şehir.','Ben kimseye bağlanmam derdim. Sana bak, ne hâle geldim.'],
  t:{iyi:['(Gözleri ışıl ışıl) Bir daha anlat, bir daha!','(Güldü, kolunu yumrukladı.) Sen tam benim gibisin!'],orta:['Hmm, eh işte.','(Ayağını sallayarak dinliyor.)'],bos:['Sıkıldım. Bir şey yapalım mı?','(Esnedi.)'],kotu:['Bana nasihat mi veriyorsun?','(Kalkıp gitmeye hazırlandı.) Bunu dinlemeyeceğim.']},
  hat:['Hatırladın! Sen başkasın, biliyordum.','Bunu kimse ciddiye almamıştı. Sen aldın.'],
  selam:['Yanından koşarak geçerken sana çarptı, özür dilemeden güldü.','Duvarın üstünde oturuyordu; seni görünce aşağı atladı.'],
  es:{yuk:['Hadi yarın beraber ava çıkalım; evde oturmak bana göre değil.','Seninle evlendim diye kanatlarımı kestiğimi sanma; sadece ikimiz uçuyoruz artık.','Bir dahaki yolculuğa beni de götür. Hayır demeyi deneme bile.'],orta:['Atımı nalbanda götürdüm, sen yokken. Kızmadın değil mi?','Yolda ne vardı, anlat!'],dus:['Beni burada bırakıp kendin gezmeye doyamıyorsun.','Bu ev bana dar geliyor, sen yokken daha da dar.']},
  h:{ilk:['Hey {ben},','Gezgin {ben},'],yakin:['Yol arkadaşım {ben},','Sevgili {ben},'],ask:['Benim deli {ben}’im,','Canım {ben},']},
  y:{hal:'Mektubun geldi! Atın terli hâlinden anladım, elçin uçarak gelmiş.',siir:'Şiir mi? Pek anlamam ama atın üstünde yüksek sesle okudum, rüzgâr bayıldı.',hediye:'Armağanın geldi. Güzel ama… bir dahaki sefere bana bir hançer yolla.',gonul:'Bu kadar duygusal yazma, sonra ben de yazarım, ikimiz de rezil oluruz.',saka:'Mektubunu okuyup öyle güldüm ki, atım ürktü!',olcu:'Bu ne resmî mektup? Sanki vergi tahsildarı yazmış.',hatir:'Söylediğimi hatırlamışsın! Sana bunun için bir at yarışı borçluyum.'},
  oz:['Bugün ata bindim, rüzgâr senin gibi kokuyordu; saçmaladım biliyorum.','Burada her şey aynı; sen olmayınca macera da yok.'],
  soru:['En tehlikeli anını anlat; süsleme ama!','Bir gün beni de götürür müsün yollara?'],
  k:{ilk:['Yolun açık olsun!','Selam!'],yakin:['Çabuk yaz, sabrım yok!','Kendini öldürtme, haber bekliyorum.'],ask:['Seni bekleyen deli kız,','Rüzgârla birlikte,']},
  sitem:['Bir aydır ses yok. Atımı alıp seni bulmaya gelmeyeyim sakın.','Unuttun mu beni? Ben unutulmayı sevmem.'],soguk:'Aldım. Şimdi ata biniyorum, sonra yazarım.'}
};
/* erkek muhataplar (kadın oyuncu için): erkek ağzından cilve ve sözler; ortak havuza eklenir */
const MZ_E={
 sicak:{yakin:['Gel, şu yorgun omuzlarını bana ver; biraz dinlen.','Sana sıcak bir çorba ısmarladım; aç gezme, kızarım.','Sen gelince bu şehir bile güzelleşiyor, biliyor musun?'],es:{yuk:['Hanımım geldi, ev şenlendi! Bugün sevdiğin tatlıyı ben aldım.','Sensiz sofraya oturmuyorum artık; bilesin.'],orta:['Bugün işler nasıldı? Anlat, bütün gün merak ettim.']},oz:['Akşamları kapının önünde oturup yolu gözlüyorum; komşular benimle dalga geçiyor.'],k:{ask:['Seni bekleyen,']},selam:['Seni görünce kalpağını çıkarıp gülümsedi; sanki çoktandır bekliyormuş.']},
 ketum:{yakin:['Kimseye söylemedim… ama seni düşünüyorum.','Ben pek konuşmam. Seninle konuşasım geliyor; garip.'],es:{yuk:['(Yanına oturdu, elini tuttu.) Sen buradasın ya; yeter.']},oz:['Bu akşam yağmur yağdı. Seni düşündüm, o kadar.'],selam:['Seni süzdü, başıyla hafifçe selam verdi; gitmedi de.']},
 nazli:{ad:'Çapkın',tarif:'Dilinin altında hep bir iltifat vardır; ama kolay bağlanmaz.',yakin:['Bugün senin için en güzel kaftanımı giydim; fark etmezsen küserim.','Bütün çarşı sana bakıyordu; ben de kıskandım tabii.','Bana bakmaktan sıkılmıyor musun? İyi, sıkılma.'],es:{yuk:['Hanımım, bugün bana hiç “aslanım” demedin. Borcun birikti.','Bana bakışın hâlâ ilk günkü gibi mi? Bak bakayım gözüme.'],orta:['Geldin mi? Bana ne getirdin bakalım?']},oz:['Pazarda bir ipek gördüm; sana ne yakışırdı diye bakıp durdum.'],k:{ask:['Seni bekleyen çapkın,'],yakin:['Bekletme beni, kızarım.']},selam:['Bıyığını burup sana göz kırptı.','Seni görmezden geldi; ama üçüncü kez dönüp baktı.']},
 sair:{yakin:['Dün gece senin için bir mısra yazdım; ikincisini sen yazacaksın.','Seni düşününce kelimeler kendiliğinden diziliyor.'],es:{yuk:['Sana yeni bir gazel yazdım hanımım; ama ancak gece okurum.']},selam:['Elindeki kitaptan başını kaldırdı; seni bir mısra gibi süzdü.']},
 hazir:{yakin:['Seninle laf yarıştırmayınca günüm geçmiyor, biliyor musun?','Seninle evlenen adam sıkılmaz; ama başı ağrır.'],es:{yuk:['Hoş geldin hanım; yine bir şey kırdıysam şimdiden affet.','Bütün gün aklıma güzel bir laf geldi, sana saklıyordum: …Seni seviyorum. Ha! Beklemiyordun.']},selam:['Kaşını kaldırıp seni süzdü: “Buyur hanım, ne lazım?”']},
 utangac:{yakin:['Siz gelince ellerim titriyor, fark ettiniz mi?','Size bir şey söyleyecektim ama… unuttum. Yok, unutmadım, utandım.'],es:{yuk:['(Yanına sokuldu, bir şey demeden elini tuttu.)','Hâlâ seni görünce yüzüm kızarıyor, gülme.']},oz:['Yüzünüze söyleyemem ama burada yazabilirim: sizi özlüyorum.'],selam:['Seni görünce elindeki testiyi neredeyse düşürüyordu.']},
 magrur:{yakin:['Kimseye eğilmem; sana eğiliyorum, fark ettin mi?','Sana karşı gururumu biraz bıraktım. Kimseye söyleme.'],es:{yuk:['Senin gibi bir eşim olduğu için gururluyum. Bunu bir kez söyleyeceğim.']},selam:['Seni baştan aşağı süzdü; selamını alıp almamak arasında kaldı.']},
 asi:{yakin:['Bir gün seni atımın terkisine alıp kaçıracağım; söz.','Seninle olunca bu şehir kafes gibi gelmiyor.'],es:{yuk:['Hadi yarın beraber ava çıkalım; evde oturmak sana da göre değil.','Bir dahaki yolculuğa seni de götüreceğim; hayır demeyi deneme bile.']},oz:['Bugün ata bindim; rüzgâr seni hatırlattı. Saçmaladım biliyorum.'],k:{ask:['Seni bekleyen deli yürek,']},selam:['Duvarın üstünde oturuyordu; seni görünce aşağı atladı.']}};
function birles(a,b){if(Array.isArray(a)||Array.isArray(b))return (b||[]).concat(a||[]);if(a&&typeof a==='object'){const o=Object.assign({},a);Object.keys(b||{}).forEach(k=>{o[k]=birles(a[k],b[k]);});return o;}return b!=null?b:a;}
const MZE={};
const KIS2MZ={sakin:['sicak','utangac','sicak'],nese:['sicak','hazir','nazli','asi'],gurur:['magrur','nazli','asi'],bilge:['sair','ketum','magrur']};

/* ---------- ONU TANI: kişiye özel bilgiler ---------- */
const BL={
 cicek:{i:'🌸',v:['yasemin','karanfil','lale','sümbül','menekşe','nergis','hanımeli','şebboy','fulya','akasya'],ac:['Biliyor musun, en çok {x} severim. Kokusunu duyunca içim açılır.','Penceremde hep {x} olur; ben bakmazsam solar.'],kisa:'{x} sever',hat:'Yolda {x} gördüm, kokusunu çektim; aklıma sen geldin.'},
 hayal:{i:'✨',v:['denizi görmek','kendi bahçesini kurmak','Şam çarşılarını gezmek','ud çalmayı öğrenmek','bir kitap yazmak','ata binip dağları aşmak','Hicaz’a gitmek','kendi dükkânını açmak','kervanla bir yolculuğa çıkmak','yıldızları bir rasathaneden izlemek'],ac:['Kimseye söylemedim ama… en büyük hayalim {x}.','Gülme ama, bir gün {x} istiyorum.'],kisa:'hayali: {x}',hat:'Hani {x} istiyordun ya… Bir gün beraber yaparız belki.'},
 korku:{i:'🌑',v:['karanlık geceler','fırtınalı deniz','yalnız kalmak','unutulmak','yılanlar','yangın','sessiz evler','kimsesiz yaşlanmak','yüksek yerler','salgın hastalık'],ac:['Gülme ama beni en çok {x} korkutur.','Herkesin bir korkusu var; benimki {x}.'],kisa:'korkusu: {x}',hat:'Bana {x} korkusundan söz etmiştin; ben varken korkma.'},
 tat:{i:'🍯',v:['nar','lokum','ayva tatlısı','yağmur kokusu','eski türküler','kuş sesleri','masallar','gece yürüyüşleri','satranç','nakış işlemek','sıcak simit','kar yağışı'],ac:['{X} benim zaafımdır, bilesin.','Dünyada en çok neyi sevdiğimi sorsan: {x}.'],kisa:'{x} sever',hat:'Bak, ne zaman {x} görsem ya da duysam aklıma sen geliyorsun.'},
 ani:{i:'🧸',v:[['Çocukken bir kuzu büyütmüştüm, adını Pamuk koymuştum. Hâlâ özlerim.','Pamuk adında bir kuzu büyütmüş','Pamuk’u hâlâ düşünüyor musun? Kuzunu diyorum.'],['Küçükken dut ağacından düştüm; kolumda hâlâ izi var, bak.','dut ağacından düşmüş, izi kolunda','O dut ağacı izi… geçen gün bir dut ağacı gördüm, güldüm.'],['Dedem bana yıldızların adlarını öğretirdi; şimdi hep gökyüzüne bakarım.','dedesi yıldızların adlarını öğretmiş','Dün gece yıldızlara baktım; deden olsa hangisini gösterirdi sana?'],['Bir bayram sabahı kaybolmuştum; beni bir değirmenci bulmuştu.','bayramda kaybolmuş, değirmenci bulmuş','Değirmen gördüm yolda; seni bulan değirmenci geldi aklıma.'],['Kardeşimle derede balık tutardık; hiç tutamazdık ama gülerdik.','kardeşiyle derede balık tutarmış','Bir dere kenarında durdum; kardeşinle balık tutuşunuzu düşündüm.'],['Annemin ninnisini hâlâ ezbere bilirim; bazen kendime söylerim.','annesinin ninnisini ezbere bilir','O ninniyi bana da söyler misin bir gün?']],kisa:'{x}'},
 sir:{i:'🤫',v:[['Kimse bilmiyor ama… gizlice şiir yazıyorum.','gizlice şiir yazıyor','Şiirlerini bir gün bana da okur musun? Sırrın bende güvende.'],['Okumayı kendi kendime, gizlice öğrendim. Babam bilmiyor.','okumayı gizlice öğrenmiş','Sana bir kitap getirdim; kimse görmeden okursun.'],['Bir zamanlar evden kaçmayı düşünmüştüm. Sonra cesaret edemedim.','bir zamanlar kaçmayı düşünmüş','Kaçmak istersen bir gün, önce bana haber ver. Beraber kaçarız.'],['Bir kere ağabeyimin kılıcını alıp bahçede denedim. Çok ağırdı!','gizlice kılıç denemiş','Sana hafif bir kılıç bulayım mı? Gizlice öğretirim.'],['Bir falcıya gittim; bir yolcuyla karşılaşacağımı söyledi.','falcı ona bir yolcu demiş','Falcın haklı çıktı galiba, değil mi? Yolcu geldi.'],['Kendi paramı biriktiriyorum; kimse bilmiyor. Bir gün işime yarar.','gizlice para biriktiriyor','Kesen dolsun; biriktirdiğin paraya bir de benden ekleyeyim mi?']],kisa:'{x}'},
 aile:{i:'👪',v:[['Üç ağabeyim var; hepsi beni kollar, bazen bunaltır.','üç ağabeyi var','Ağabeylerin hâlâ seni kolluyor mu? Bana kızarlar mı?'],['Annemi küçükken kaybettim; beni ninem büyüttü.','onu ninesi büyütmüş','Ninen nasıl? Ona selamımı ilet.'],['Babam bütün gün dükkânda; benimle az konuşur.','babası onunla az konuşur','Baban seninle konuşmuyorsa ben konuşurum; bütün gün.'],['Bir ikiz kardeşim var; ama hiç benzemeyiz.','bir ikiz kardeşi var','İkizin nasıl? Hâlâ hiç benzemiyor musunuz?'],['Evin tek çocuğuyum; sessizliğe alıştım.','evin tek çocuğu','Artık sessizliğe alışmana gerek yok; ben varım.'],['Küçük kardeşlerime ben bakarım; annelik ediyorum onlara.','küçük kardeşlerine bakar','Kardeşlerin nasıl? Onlara da bir şeyler getirdim.']],kisa:'{x}'}};
const BSIRA=['cicek','tat','aile','hayal','ani','korku','sir'];

/* ---------- çekirdek ---------- */
function mzKey(k){if(!k)return 'sicak';if(!k.miz||!MZ[k.miz]){const L=KIS2MZ[k.kis]||Object.keys(MZ);k.miz=L[hs(k.id+'m')%L.length];}return k.miz;}
let CINS='k';
const KRE=/evlenen kadın|kızı|kız,|kızlar|deli kız|kına|yelpaze|saçının|saçlarımı|erkek olsaydım|kocacığım|kocam|süslendim|Nazlı yârin|güzel miyim|Güzel miyim|mendil işle/;
function mz(k){CINS=(k&&k.cins)||'k';const key=mzKey(k);if(CINS==='e'){if(!MZE[key])MZE[key]=birles(MZ[key],MZ_E[key]||{});return MZE[key];}return MZ[key];}
function bilKur(k){if(k.bil162)return k.bil162;const b={};const diger=(S.kisiler||[]).filter(x=>x!==k&&x.bil162);
 BSIRA.forEach((c,ci)=>{const V=BL[c].v;let i=hs(k.id+c)%V.length;for(let t=0;t<V.length;t++){const j=(i+t)%V.length;if(!diger.some(x=>x.bil162[c]===j)){i=j;break;}}b[c]=i;});
 k.bil162=b;const sira=BSIRA.slice(0,6).sort((a,c)=>hs(k.id+a)%97-hs(k.id+c)%97);sira.push('sir');k.sira162=sira;k.ogr162=k.ogr162||[];return b;}
function deger(k,c){bilKur(k);const v=BL[c].v[k.bil162[c]];return v;}
function acSoz(k,c){const v=deger(k,c);if(Array.isArray(v))return v[0];return rnd(BL[c].ac).replace('{x}',v).replace('{X}',BUY(v));}
function kisaSoz(k,c){const v=deger(k,c);return BL[c].i+' '+(Array.isArray(v)?v[1]:BL[c].kisa.replace('{x}',v));}
function hatSoz(k,c){const v=deger(k,c);return Array.isArray(v)?v[2]:BL[c].hat.replace('{x}',v).replace('{X}',BUY(v));}
function bilinen(k){bilKur(k);return k.ogr162||[];}
function ogret(k){bilKur(k);const c=k.sira162.find(x=>!k.ogr162.includes(x));if(!c)return null;k.ogr162.push(c);
 if(k.ogr162.length===BSIRA.length&&!k.tam162){k.tam162=1;k.gonul=cl((k.gonul||0)+8,0,100);try{toast(`💞 ${k.ad}’i artık gerçekten tanıyorsun (+8 gönül)`);}catch(e){}}return c;}
function asama(k){const g=k.gonul||0;return g>=65?'ask':g>=30?'yakin':'ilk';}
/* aynı cümle kısa sürede iki kez (kimde olursa olsun) çıkmasın */
function U(){S.soz162=S.soz162||[];return S.soz162;}
function sec1(pool){if(!pool||!pool.length)return '';if(CINS==='e'){const f=pool.filter(x=>!KRE.test(x));if(f.length)pool=f;}const u=U();const tz=pool.filter(s=>!u.includes(hs(s)));const s=tz.length?rnd(tz):pool.slice().sort((a,b)=>u.indexOf(hs(a))-u.indexOf(hs(b)))[0];u.push(hs(s));if(u.length>260)u.splice(0,u.length-260);return s;}
const ben=()=>(S.ad||'yolcu');
const kisi=id=>(S.kisiler||[]).find(x=>x.id===id);

/* ---------- SOHBET (ikna tarzı) ---------- */
const SEN2={aile:['{sehir} nasıl yerdir? Senin gözünden anlatsana.','Seni kim büyüttü, kimden aldın bu bakışı?','Ailen seni çok kollar mı? Belli, değerlisin.','Bu şehirde seni en çok kim güldürür?'],saka:['Dün handa bir adam keçisini satmaya geldi, keçi adamı sattı.','Size bir fıkra anlatayım, gülmezseniz ben bilirim.','Hancı bana çorba diye bir şey verdi; içinde yolumu buldum.','Atım bile bu şehre gelince süslendi, neden acaba?'],cesaret:['Geçen sefer yolda haydutlarla karşılaştım…','Bir çölde üç gün susuz yürüdüm; hâlâ rüyama girer.','Bir fırtınada kervanı tek başıma ayakta tuttum.','Bir kere bir kurt sürüsüyle göz göze geldim.'],ilim:['Bir beyit okuyayım: “Gönül ne kahve ister ne kahvehane…”','Okuduğum bir şiir vardı, tam size göre.','Yıldızların adlarını bilir misiniz? Size birini göstereyim.','Bir kitapta okudum: söz gümüşse sükût altındır.'],ovgu:['Gözlerinizdeki ışık bu şehrin güneşinden parlak.','Sizi görünce söz aklımdan uçtu.','Bu şehre geldim, en güzel manzarası sizmişsiniz.','Sesinizi duyunca yorgunluğum geçti.'],hediye:['Küçük bir armağanım var, kabul eder misiniz?','Sizin için getirdim; yol boyu sakladım.']};
function senSoz(n,k){const p=SEN2[n];if(!p)return null;return sec1(p).replace('{sehir}',(CITIES[k.sehir]||{}).ad||'Memleketin');}
function satir(k,hal){const M=mz(k);const st=asama(k);const ac=mzKey(k)==='ketum'?bilinen(k).length>=3||st==='ask':st!=='ilk';
 if(ac&&Math.random()<(st==='ask'?0.45:0.25))return sec1(M.yakin);return sec1((M.hal[hal]||M.hal.merak));}
function sohbetIsle(){const sh=S.sohbet;if(!sh||sh.tur==null)return;const k=kisi(sh.id);if(!k)return;
 if(sh.faz==='sec'&&sh.v162!==sh.tur){sh.v162=sh.tur;sh.soz=satir(k,sh.hal);}
 if(sh.faz==='sonuc'&&sh.son&&!sh.son.v162){const S2=sh.son;S2.v162=1;const M=mz(k);let not=S2.not?[S2.not]:[];
  if(S2.n!=='hatir'){let mod=0;if(M.sev.includes(S2.n))mod=1;else if(M.sevmez.includes(S2.n))mod=-1;
   if(mod>0){S2.ik+=1;sh.gk+=1;not.push(`${M.i} ${M.ad} biri; bu hoşuna gitti.`);}
   if(mod<0){if(S2.ik>0){S2.ik-=1;sh.gk=Math.max(0,sh.gk-1);}S2.bk+=1;sh.bik=cl(sh.bik+1,0,6);not.push(`${M.i} ${M.ad} biri; bu ona göre değil.`);}
   S2.kat=S2.ik>=3?'iyi':S2.bk>=2?'kotu':S2.ik>=1?'orta':'bos';
   const s=senSoz(S2.n,k);if(s)S2.soz=s;}
  S2.tepki=sec1(M.t[S2.kat]||M.t.orta);
  const acil=M.acil*(mzKey(k)==='ketum'&&k.gonul>=50?2:1);
  if(!sh.r162&&(S2.kat==='iyi'||(S2.kat==='orta'&&Math.random()<0.35))&&Math.random()<acil){const c=ogret(k);if(c){sh.r162=c;S2.tepki+=' '+acSoz(k,c);not.push('🔍 Onu biraz daha tanıdın: '+kisaSoz(k,c));}}
  S2.not=not.join(' ');}}
function hatirlar(k){const L=bilinen(k);k.hat162=k.hat162||{};return L.filter(c=>!(k.hat162[c]>=0&&S.gun-k.hat162[c]<20));}
function hatirSec(){const sh=S.sohbet;if(!sh||sh.faz!=='sec'||sh.tur==null)return;const k=kisi(sh.id);if(!k)return;const L=hatirlar(k);if(!L.length)return;
 const c=rnd(L);k.hat162[c]=S.gun;const M=mz(k);let ik=3+(mzKey(k)==='ketum'?1:0)+(M.sev.includes('hatir')?1:0);
 sh.gk+=ik;sh.bik=cl(sh.bik-1,0,6);sh.son={n:'hatir',soz:hatSoz(k,c),tepki:sec1(M.hat),ik,bk:0,kat:'iyi',not:'💭 Onu gerçekten dinlediğini gösterdin.',v162:1};sh.faz='sonuc';try{kazan('hitabet',3);}catch(e){}}

/* sohbet ekranı: 7. düğme, mizaç rozeti, tanıma sayacı, ilk izlenim */
const _sH=sohbetHTML;sohbetHTML=function(){let h=_sH.apply(this,arguments);const sh=S.sohbet;if(!sh||sh.tur==null)return h;const k=kisi(sh.id);if(!k)return h;const M=mz(k);
 const gor=k.konus>=2||((S.beceri||{}).hitabet||0)>=60;const nb=bilinen(k).length;
 if(sh.faz==='selam'){if(!sh.ilk162)sh.ilk162=sec1(M.selam);h=h.replace(/<div class="ikbalon o">“[^”]*”<\/div>/,`<div class="ikbalon o">(${esc(sh.ilk162)})</div>`);return h;}
 if(sh.faz==='sec'&&!sh.son){const L=hatirlar(k);h=h.replace('<div class="ikbtn">',`<div class="ikbtn b7">`).replace(/(<div class="ikbtn b7">[\s\S]*?)(<\/div>)/,(m,a,b)=>a+`<button data-a="krl" data-t="mf165" data-k="hatir" ${L.length?'':'disabled'}><b>💭</b>Hatırla<small>${nb?L.length?nb+' şey biliyorsun':'yakında yine':'onu tanımalısın'}</small></button>`+b);}
 h=h.replace(/(<div class="ikhal">[\s\S]*?)(<\/div>)/,(m,a,b)=>a+`<span class="mz165">${gor?`${M.i} ${esc(M.ad)} · `:''}🔍 ${nb}/7</span>`+b);
 if(sh.faz==='son'){const l=bilinen(k).map(c=>kisaSoz(k,c));h=h.replace(/(<p class="koc">[^<]*<\/p>)/,`$1<p class="mzbil">${M.i} <b>${esc(M.ad)}</b>: ${esc(M.tarif)}${l.length?'<br>🔍 '+l.map(esc).join(' · '):'<br>🔍 Onu henüz tanımıyorsun; güzel sohbetlerde açılır.'}</p>`);}
 return h;};

/* ---------- GÜNLÜK SOHBET (konu seçimli): mizaca göre açılış, tepki, sır, hatırla ---------- */
const KTEP={aile:1,saka:1,cesaret:1,ilim:1};
const HALK=['merak','neseli','hayal','ciddi','kusku'];
const _ssG=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet;const k=sh&&sh.tur==null&&kisi(sh.id);
 if(k&&sec==='hatir'){if(sh.sonuc||!k.tanis)return null;const L=hatirlar(k);if(!L.length)return null;const c=rnd(L);k.hat162=k.hat162||{};k.hat162[c]=S.gun;const M=mz(k);const p=snap();
  const d=8+(M.sev.includes('hatir')?3:0)+Math.round(((S.beceri||{}).hitabet||0)/100);k.gonul=cl(k.gonul+d,0,100);k.son=S.gun;k.konus++;try{kazan('hitabet',3);}catch(e){}
  const m=`Sen: “${hatSoz(k,c)}” — ${sec1(M.hat)}`;sh.sonuc={m,d,v165:1};S.son={metin:m,chg:fark(p).concat([[`💗 Gönül +${d} (${k.gonul}/100)`,true],['💭 Onu gerçekten dinlediğini gösterdin',true]])};return undefined;}
 const r=_ssG.apply(this,arguments);
 try{if(k&&KTEP[sec]&&S.sohbet===sh&&sh.sonuc&&!sh.sonuc.v165){sh.sonuc.v165=1;const M=mz(k);let d=sh.sonuc.d||0;const m0=String(sh.sonuc.m||'');const kI=m0.indexOf(' 📖 ');const kuyruk=kI>=0?m0.slice(kI):'';const sart=/inandırıcı gelmedi/.test(m0);
   let mod=sart?0:M.sev.includes(sec)?4:M.sevmez.includes(sec)?-3:0;if(mod){k.gonul=cl(k.gonul+mod,0,100);d+=mod;sh.sonuc.d=d;}
   let kuy2=kuyruk;if(kuy2&&!(['sair','magrur','ketum'].includes(mzKey(k))&&Math.random()<0.4)&&Math.random()<0.75)kuy2='';
   const kat=d>=10?'iyi':d>0?'orta':d<=-3?'kotu':'bos';let tep=sart?(kI>=0?m0.slice(0,kI):m0):sec1(M.t[kat]);const ek=[];
   if(!sart&&(kat==='iyi'||(kat==='orta'&&Math.random()<0.4))&&Math.random()<M.acil*(mzKey(k)==='ketum'&&k.gonul>=50?2:1)){const c=ogret(k);if(c){tep+=' '+acSoz(k,c);ek.push('🔍 Onu tanıdın: '+kisaSoz(k,c));}}
   if(mod)ek.unshift(`${M.i} ${M.ad} biri: ${mod>0?'tam ona göre bir konu':'bu konu ona göre değil'}`);
   sh.sonuc.m=sart?'('+(kI>=0?m0.slice(0,kI):m0).replace(/\.$/,'').replace(/ \(([^()]*)\)$/,'; $1')+'.)':`Sen: “${senSoz(sec,k)}” — ${tep}${kuy2}`;
   if(S.son&&S.son.chg){S.son.chg=S.son.chg.filter(x=>!/^💗 Gönül/.test(x[0]));S.son.chg.push([`💗 Gönül ${d>=0?'+':''}${d} (${k.gonul}/100)`,d>0]);ek.forEach(x=>S.son.chg.push([x,true]));S.son.metin=sh.sonuc.m;}}}catch(e){if(window.console)console.error('mf165g',e);}
 return r;};
const _sHG=sohbetHTML;sohbetHTML=function(){let h=_sHG.apply(this,arguments);const sh=S.sohbet;if(!sh||sh.tur!=null)return h;const k=kisi(sh.id);if(!k||!k.tanis)return h;
 try{const M=mz(k);const gor=k.konus>=2||((S.beceri||{}).hitabet||0)>=60;const nb=bilinen(k).length;
  if(!sh.sonuc){if(!sh.ac165||sh.acG165!==S.gun){sh.ac165=satir(k,rnd(HALK));sh.acG165=S.gun;}
   h=h.replace(/(<div class="balon bl2"><p>[^<]*<\/p>)/,`$1<p class="soz165">${(t=>/^\(/.test(t)?t:'“'+t+'”')(window.__ag166?window.__ag166.agiz(esc(sh.ac165),{kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad}):esc(sh.ac165))}</p>`);
   const L=hatirlar(k);h=h.replace(/(<div class="chips tilegrid">[\s\S]*?)(<\/div><\/div><\/div>\s*$)/,`$1<button class="chip" data-a="sohbetSec" data-k="hatir" ${L.length?'':'disabled'}>💭 Onu hatırla<small>${nb?(L.length?'bildiğin bir şeyi an · gönül ++':'yakında yine'):'önce onu tanımalısın'}</small></button>$2`);}
  h=h.replace(/<p class="sfinfo">[^<]*<\/p>/,()=>`<p class="sfinfo">${k.yas} yaşında · gönül ${k.gonul}/100 · ${gor?`${M.i} <b>${esc(M.ad)}</b> · en çok ${esc(KONU[KISILIK[k.kis].konu].m.toLocaleLowerCase('tr'))} hoşuna gider`:'kişiliğini henüz çözemedin'} · 🔍 ${nb}/7</p>`);}catch(e){}
 return h;};

/* ---------- EŞLE SOHBET: mizaca ve onu tanımana göre ---------- */
function esLine(k){const M=mz(k),s=k.gonul>=70?'yuk':k.gonul>=40?'orta':'dus';const L=bilinen(k);
 if(L.length&&Math.random()<0.3){const c=rnd(L);const v=deger(k,c);const x=Array.isArray(v)?null:v;
  const E={cicek:`Bahçeye {x} diktim; açınca ilk sen göreceksin.`,tat:`Bugün canım {x} çekti; sen olsan hemen bulurdun.`,hayal:`Hâlâ {x} istiyorum, biliyorsun. Beni götürecek misin bir gün?`,korku:`Dün gece {x} yine aklıma geldi; sen yanımdaydın, geçti.`};
  if(x&&E[c])return E[c].replace('{x}',x);if(Array.isArray(v))return v[0].replace(/^Kimse bilmiyor ama… /,'Hatırlıyor musun, sana anlatmıştım: ');}
 return sec1(M.es[s]);}
const ANL2={yuk:['{ad} yanına sokuldu; gözlerinde muzip bir parıltı vardı.','{ad} seni görünce elindeki işi bırakıp koştu.','{ad} omzuna yaslandı.','{ad} gülümseyerek karşına oturdu.'],orta:['{ad} işini bırakıp karşına oturdu.','{ad} seni görünce yüzü aydınlandı.','{ad} sana bir tas şerbet uzattı.'],dus:['{ad} kollarını kavuşturmuş, seni süzüyor.','{ad} biraz kırgın ama yine de yanına oturdu.']};

/* ---------- MEKTUPLAR: hitap + cevap + (sır) + (soru) + kapanış ---------- */
function mektupYaz(k,tur,stil,soguk){const M=mz(k),st=asama(k);const h=sec1(M.h[st]).replace(/\{ben\}/g,ben());let govde='';let soru=false,ac=null;
 if(soguk)govde=M.soguk;
 else if(tur==='sitem')govde=sec1(M.sitem);
 else if(tur==='ozlem'){govde=sec1(M.oz);const L=bilinen(k);if(L.length&&Math.random()<0.4){const c=rnd(L);const v=deger(k,c);if(!Array.isArray(v))govde+=' '+{cicek:`Bugün {x} açtı penceremde; sana bir tane kurutup koydum.`,tat:`Biri bana {x} getirdi, sen gelmiş gibi sevindim.`,hayal:`Hâlâ {x} hayal ediyorum; artık hayalimde sen de varsın.`,korku:`Dün gece {x} yine aklıma geldi; seni düşündüm, geçti.`}[c].replace('{x}',v);}}
 else govde=M.y[stil]||M.y.hal;
 if(!soguk&&tur!=='sitem'){const acil=(M.mekAcil||M.acil)*0.45;if(Math.random()<acil){const c=ogret(k);if(c){ac=c;govde+=' '+acSoz(k,c);}}
  if(st!=='ilk'&&Math.random()<0.45){govde+=' '+sec1(M.soru);soru=true;}}
 const kap=sec1(M.k[st]).replace(/,$/,'');return {metin:`${h} ${govde} ${kap} — ${k.ad}`,soru,ac};}
/* gelen mektupları yakala ve kişinin kendi kalemiyle yeniden yaz */
const _g=gunIsle;gunIsle=function(){const once=(S&&S.mek159||[]).slice();const no0=S&&S.gelenNo||0;const r=_g.apply(this,arguments);
 try{if(S&&S.ekran==='oyun'&&(S.gelen||[]).length){(S.gelen||[]).forEach(g=>{if(g.no<=no0||g.v165)return;if(g.tip==='sv'){g.v165=1;svMektup(g);return;}if(g.tip!=='k')return;const k=kisi(g.id);if(!k)return;g.v165=1;
   if(!['cevap','ozlem','sitem'].includes(g.tur))return;
   const m=once.find(x=>x.id===g.id&&x.tip==='k');const stil=(m&&m.s165)||{selam:'hal',siir:'siir',hediye:'hediye'}[m&&m.k]||'hal';
   const soguk=g.tur==='cevap'&&!g.d;let d=g.d;
   if(g.tur==='cevap'&&!soguk){const M=mz(k);d=M.mek.includes(stil)?7:M.mekS.includes(stil)?1:4;if(stil==='hatir')d=8;if(stil==='hediye')d+=3;g.d=d;}
   const y=mektupYaz(k,g.tur,stil,soguk);g.metin=y.metin;if(y.ac)g.ac165=y.ac;
   if(g.tur==='cevap'&&y.soru){g.cevapGerek=true;}
   if(g.p)g.p.ruh=g.tur==='sitem'||soguk?'kizgin':'mutlu';});}}catch(e){if(window.console)console.error('mf165',e);}
 return r;};

/* saray hanımları (gizli ilişkiler): kendi mizaçları, kendi kalemleri, gizlilik tonu */
const GIZ=['Bu mektubu okuyunca yak; kimse görmesin.','Elçine sıkı tembihle; kapıda başkası görmesin.','Kocam bu hafta evde; bir süre yazma.','Satırlarımı kimseye gösterme, yemin et.'];
function svMektup(g){try{const A=window.__as9&&window.__as9.A9&&window.__as9.A9();const s=A&&A.sv&&A.sv[g.id];if(!s)return;if(!['cevap','ozlem','sitem'].includes(g.tur))return;
 const m=s.m165=s.m165||{};const k={id:'sv'+g.id,ad:s.ad,cins:'k',kis:m.kis||(m.kis=['sakin','nese','gurur','bilge'][hs(g.id)%4]),gonul:s.gonul||0,sehir:s.c||g.c,miz:m.miz,bil162:m.bil162,sira162:m.sira162,ogr162:m.ogr162,tam162:m.tam162,konus:3};
 const soguk=g.tur==='cevap'&&!g.d;const y=mektupYaz(k,g.tur,'hal',soguk);
 Object.assign(m,{miz:k.miz,bil162:k.bil162,sira162:k.sira162,ogr162:k.ogr162,tam162:k.tam162});
 const p=y.metin.lastIndexOf(' — ');g.metin=(p>0?y.metin.slice(0,p)+' '+sec1(GIZ)+y.metin.slice(p):y.metin);}catch(e){if(window.console)console.error('sv165',e);}}
/* ---------- CEVAP YAZMA EKRANI ---------- */
const STIL=[['gonul','💗','Gönlünü aç','içinden geldiği gibi'],['saka','😄','Takıl','şakayla, cilveyle'],['siir','📜','Şiirle yaz','bir beyit ekle'],['olcu','🤐','Ölçülü yaz','ağırbaşlı, kısa'],['hatir','💭','Onu hatırla','bildiğin bir şeyi an']];
function yazHTML(){const Y=S.yaz165;if(!Y)return '';const g=(S.gelen||[]).find(x=>x.no===Y.no);if(!g){S.yaz165=null;return '';}const k=kisi(g.id);if(!k){S.yaz165=null;return '';}const M=mz(k);
 const u=ucretMk(g.c);const siir=Object.keys(((S.oz133||{}).bil)||{}).length;const L=hatirlar(k);let por='';try{por=portre(Object.assign({},g.p||{tip:'kiz',seed:k.id+k.ad},{ruh:'notr',konusuyor:false,uid:'yz'}));}catch(e){}
 const kis=g.metin.length>170?g.metin.slice(0,165).replace(/\s\S*$/,'')+'…':g.metin;
 const sec=STIL.map(([s,i,a,t])=>{const dis=S.para<u||(s==='siir'&&!siir)||(s==='hatir'&&!L.length);const ne=s==='siir'&&!siir?'şiir bilmiyorsun':s==='hatir'&&!L.length?'onu yeterince tanımıyorsun':t;
  return `<button class="chip" data-a="krl" data-t="mf165" data-k="yaz" data-n="${s}" ${dis?'disabled':''}>${i} ${a}<small>${ne}</small></button>`;}).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs olfs yz165">${fsArka('ev')}<div class="dust"><div class="dad2">✍ Cevap yaz</div><span class="iktur">${u} akçe</span></div><div class="sfic">${diyalogHTML(por,k.ad,`${M.i} ${M.ad} · ❤ ${k.gonul}`,esc(kis),'o')}<p class="sfinfo">Nasıl yazacaksın? ${esc(M.ad)} birine göre yazmak gerek.</p><div class="chips olsec">${sec}<button class="chip exit" data-a="krl" data-t="mf165" data-k="vazgec">← Sonra yazarım</button></div></div></div>`;}
function ucretMk(c){let m=1;try{m=!c||c===S.sehir?1:Math.max(1,yolBilgi(c).g||3);}catch(e){m=4;}return 15+m*6;}
function mesafeMk(c){try{return !c||c===S.sehir?1:Math.max(1,yolBilgi(c).g||3);}catch(e){return 4;}}
function yazGonder(stil){const Y=S.yaz165;if(!Y)return;const g=(S.gelen||[]).find(x=>x.no===Y.no);const k=g&&kisi(g.id);if(!g||!k){S.yaz165=null;return;}const u=ucretMk(g.c);if(S.para<u)return;
 const M=mz(k);let d=M.mek.includes(stil)?5:M.mekS.includes(stil)?-2:2;if(stil==='hatir'){const L=hatirlar(k);if(!L.length)return;const c=rnd(L);k.hat162=k.hat162||{};k.hat162[c]=S.gun;d=6;}
 if(g.tur==='sitem')d+=4;S.para-=u;g.cevaplandi=true;k.gonul=cl((k.gonul||0)+d,0,100);S.yaz165=null;
 S.mek159=S.mek159||[];if(!S.mek159.some(m=>m.id===g.id))S.mek159.push({tip:'k',id:g.id,k:'selam',s165:stil,g:S.gun+mesafeMk(g.c)*2+1,c:g.c});
 const ad=STIL.find(x=>x[0]===stil);S.konusma={anlat:`✍ ${ad[1]} ${ad[2]} · mektubun ${k.ad} için yola çıktı`,soz:d>=5?`(${k.ad} böyle bir mektubu sever. Cevabı evine gelecek.)`:d<0?`(${M.ad} biri için yanlış bir üslup olabilir… Bakalım ne cevap yazacak.)`:`(Mektubun yolda. Cevabı evine gelecek.)`,chg:[[`💗 Gönül ${d>=0?'+':''}${d} (${k.gonul}/100)`,d>=0],[`💰 −${u} akçe`,false]],ad:k.ad,kim:`${M.i} ${M.ad}`,p:Object.assign({},g.p||{tip:'kiz',seed:k.id+k.ad},{ruh:d>=5?'mutlu':'notr'})};}
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.yaz165&&!S.konusma&&!S.duello&&!S.savas)return h+yazHTML();}catch(e){if(window.console)console.error('yz165',e);}return h;};

/* mektup kartlarında “onu tanı” satırı */
function tanSatir(k){const l=bilinen(k);const M=mz(k);return `<p class="mzbil k">${k.konus>=2||l.length?M.i+' '+esc(M.ad)+' · ':''}🔍 ${l.length?l.map(c=>esc(kisaSoz(k,c))).join(' · '):'onu henüz tanımıyorsun'}</p>`;}

/* tıklamalar */
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='mf165'){if(d.k==='hatir'){hatirSec();}else if(d.k==='yaz'){yazGonder(d.n);}else if(d.k==='vazgec'){S.yaz165=null;}kaydet();render();return true;}
 if(a==='krl'&&d&&d.t==='gl159'&&d.k==='cevap'){const g=(S.gelen||[]).find(x=>x.no===+d.n);if(g&&g.tip==='k'&&kisi(g.id)&&g.okundu&&g.cevapGerek&&!g.cevaplandi){S.yaz165={no:g.no};kaydet();render();return true;}}
 if(a==='krl'&&d&&d.t==='gl159'&&d.k==='oku'){const r=_kt.apply(this,arguments);try{const g=(S.gelen||[]).find(x=>x.no===+d.n);if(g&&g.ac165&&S.konusma&&!g.acG){g.acG=1;const k=kisi(g.id);if(k)S.konusma.chg=(S.konusma.chg||[]).concat([['🔍 Onu tanıdın: '+kisaSoz(k,g.ac165),true]]);}if(g&&g.cevapGerek&&!g.cevaplandi&&S.konusma)S.konusma.chg=(S.konusma.chg||[]).concat([['✍ Sana bir soru sordu; cevap bekliyor',true]]);if(g&&g.tip==='k'&&S.konusma){const k=kisi(g.id);if(k)S.konusma.kim=mz(k).i+' '+mz(k).ad;}}catch(e){}return r;}
 if(a==='krl'&&d&&d.t==='zs158'&&d.k==='esg'){const k=(S.es&&kisi(S.es))||null;if(k&&!S.aktif&&k.son!==S.gun){k.son=S.gun;const s=k.gonul>=70?'yuk':k.gonul>=40?'orta':'dus';try{kazan('hitabet',2);}catch(e){}const dg=s==='dus'?3:s==='orta'?4:5;const p0=k.gonul;k.gonul=cl(k.gonul+dg,0,100);
   let por={tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:s==='dus'?'notr':'mutlu'};
   S.konusma={anlat:sec1(ANL2[s]).replace('{ad}',k.ad),soz:esLine(k),chg:[[`💗 Gönül +${k.gonul-p0} (${k.gonul}/100)`,true]],ad:k.ad,kim:`${mz(k).i} ${mz(k).ad} · eşin`,p:por};
   kaydet();render();return true;}}
 const r=_kt.apply(this,arguments);
 if(a==='krl'&&d&&d.t==='zs158'||a==='sohbetAc'||a==='sohbetSec'){try{sohbetIsle();}catch(e){if(window.console)console.error('mf165s',e);} }
 return r;};
/* render öncesi de bir kez işle (sohbet ilk açılışı vb.) */
const _r=render;render=function(){try{sohbetIsle();}catch(e){}return _r.apply(this,arguments);};
/* mektup listesi kartları */
function tanEkle(h){try{return h.replace(/<div class="mkkart"><div class="mkbas"><b>([^<]*)<\/b><small>([^<]*)<\/small><\/div>(?!<p class="mzbil k">)/g,(m,b)=>{const ad=b.replace(/^(💍 |🌹 |💬 )/,'').trim();const k=(S.kisiler||[]).find(x=>x.tanis&&esc(x.ad)===ad);return k?m+tanSatir(k):m;});}catch(e){return h;}}
if(window.__mk159){const _m=window.__mk159.mektupHTML;window.__mk159.mektupHTML=function(){return tanEkle(_m.apply(this,arguments));};}
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>tanEkle(h)});
window.__mf165={MZ,BL,mz,mzKey,bilinen,ogret,mektupYaz,esLine,satir,kisaSoz,hatirlar};
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent=`.ikbtn.b7 button:nth-child(6),.ikbtn.b7 button:nth-child(7){grid-column:span 3}.mz165{display:block;font-size:11.5px;opacity:.85;margin-top:2px}.mzbil{font-size:12px;line-height:1.35;color:#e8d8b8;background:rgba(0,0,0,.25);border-radius:8px;padding:6px 8px;margin:6px 0}.mzbil.k{font-size:11px;margin:2px 0 4px;padding:3px 6px}.yz165 .olsec{grid-template-columns:1fr 1fr!important}.yz165 .olsec .chip.exit{grid-column:span 2;min-height:38px!important}.yz165 .olsec .chip{min-height:52px!important;font-size:14px!important}.soz165{margin-top:6px!important;font-style:italic;color:#7a2e1c!important;font-weight:600}`;document.head.appendChild(st);}}catch(e){}
})();
