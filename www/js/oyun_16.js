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
const KRE=/evlenen kadın|bilmeyen adama|gibi bir adamla|kızı|kız,|kızlar|deli kız|kına|yelpaze|saçının|saçlarımı|erkek olsaydım|kocacığım|kocam|süslendim|Nazlı yârin|güzel miyim|Güzel miyim|mendil işle/;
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
 if(k.ogr162.length===BSIRA.length&&!k.tam162){k.tam162=1;k.gonul=cl((k.gonul||0)+8,0,100);try{toast(`💞 ${ekTR(k.ad,'yi')} artık gerçekten tanıyorsun (+8 gönül)`);}catch(e){}}return c;}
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
window.__mf165={MZ,BL,mz,mzKey,bilinen,ogret,mektupYaz,esLine,satir,kisaSoz,hatirlar,acSoz,hatSoz,senSoz,asama,sec1};
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent=`.ikbtn.b7 button:nth-child(6),.ikbtn.b7 button:nth-child(7){grid-column:span 3}.mz165{display:block;font-size:11px;opacity:.85;margin-top:2px}.mzbil{font-size:13px;line-height:1.35;color:#e8d8b8;background:rgba(0,0,0,.25);border-radius:8px;padding:6px 8px;margin:6px 0}.mzbil.k{font-size:11px;margin:2px 0 4px;padding:3px 6px}.yz165 .olsec{grid-template-columns:1fr 1fr!important}.yz165 .olsec .chip.exit{grid-column:span 2;min-height:38px!important}.yz165 .olsec .chip{min-height:52px!important;font-size:15px!important}.soz165{margin-top:6px!important;font-style:italic;color:#7a2e1c!important;font-weight:600}`;document.head.appendChild(st);}}catch(e){}
})();

/* ===== 166: AĞIZ ve ÜSLUP · her uygarlığın kendi kelimeleri, her kişinin kendi söz alışkanlığı (bütün konuşma balonlarına uygulanır) ===== */
(function(){
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const HARF='A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîûœæ';
const BUY=s=>s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s;
const ARAP=['halep','kahire','sam','kudus','bagdat'];
/* uygarlık ağızları: ünlem, hitap, sevgi sözü, yemin, veda, içki, mekân ve din kelimeleri */
const AG={
 osm:{ex:['Vallahi','Maşallah','Aman','Hay Allah','Eyvallah','Bre'],hE:null,hK:null},
 arap:{ex:['Vallahi','Yâ Rabbi','Yallah','Maşallah','Yâ Allah'],hE:'yâ sîdî',hK:'yâ sittî',can:'habibi',icki:{kahve:'Yemen kahvesi'},yer:{}},
 ven:{xn:1,ex:['Per Bacco','Santa Madonna','Corpo di Bacco','Ostrega'],hE:'messer',hK:'madonna',can:'cara mia',oath:'Per Dio',veda:'Addio',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'taverna',handa:'tavernada',hana:'tavernaya',handan:'tavernadan',hancı:'tavernacı',çarşı:'piazza',çarşıda:'piazzada',çarşıya:'piazzaya',çarşıdan:'piazzadan'}},
 ita:{xn:1,ex:['Madonna mia','Per Dio','Santo cielo','Diamine'],hE:'signore',hK:'signora',can:'cara mia',oath:'Per Dio',veda:'Addio',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'osteria',handa:'osteriada',hana:'osteriaya',handan:'osteriadan',hancı:'osteriacı',çarşı:'piazza',çarşıda:'piazzada',çarşıya:'piazzaya',çarşıdan:'piazzadan'}},
 alm:{xn:1,ex:['Ach','Mein Gott','Donnerwetter','Herrgott'],hE:'mein Herr',hK:'gnädige Frau',can:'Liebling',oath:'Bei Gott',veda:'Gott befohlen',icki:{şerbet:'bira',kahve:'bira'},yer:{han:'Gasthaus',handa:'Gasthaus’ta',hana:'Gasthaus’a',handan:'Gasthaus’tan',hancı:'Wirt'}},
 mos:{xn:1,ex:['Gospodi','Bojemoy','Ah, batyuşka','Nu'],hE:'batyuşka',hK:'matuşka',can:'golubuşka',oath:'Bogom klyanus',veda:'S Bogom',icki:{şerbet:'kvas',kahve:'sbiten'},yer:{han:'korçma',handa:'korçmada',hana:'korçmaya',handan:'korçmadan',hancı:'korçmacı',çarşı:'torg',çarşıda:'torgda',çarşıya:'torga',çarşıdan:'torgdan',hamam:'banya',hamamda:'banyada',hamama:'banyaya'}},
 kir:{ex:['Ay, Tengrim','Vallahi','Ay, yarabbim','Hay, kardaşım'],hE:'mırza',hK:'biyim',veda:'Sav bol',icki:{şerbet:'kımız',kahve:'kımız'},yer:{}},
 saf:{ex:['Ey vâh','Be-Hodâ','Yâ Ali','Âferin'],hE:'âğâ',hK:'hânım',can:'cânım',oath:'Be-Hodâ',veda:'Hodâ hâfız',icki:{kahve:'şerbet'},yer:{han:'kârvansaray',handa:'kârvansarayda',hana:'kârvansaraya',handan:'kârvansaraydan',çarşı:'bâzâr',çarşıda:'bâzârda',çarşıya:'bâzâra',çarşıdan:'bâzârdan'}},
 fra:{xn:1,ex:['Mon Dieu','Parbleu','Ma foi','Sacrebleu'],hE:'monsieur',hK:'madame',can:'mon cœur',oath:'Ma foi',veda:'Adieu',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'auberge',handa:'auberge’de',hana:'auberge’e',handan:'auberge’den',hancı:'aubergeci'}},
 leh:{xn:1,ex:['Jezus Maria','O Boże','Psiakrew','Ej, panie'],hE:'panie',hK:'pani',can:'kochanie',oath:'Na Boga',veda:'Z Bogiem',icki:{şerbet:'bal şarabı',kahve:'bal şarabı'},yer:{han:'karçma',handa:'karçmada',hana:'karçmaya',handan:'karçmadan',hancı:'karçmacı'}}
};
/* Hristiyan ağızlarda din kelimeleri */
const XN=[['Allah’a emanet ol','{veda}'],['Allah’a emanet','{veda}'],['Elhamdülillah','Tanrı’ya şükür'],['Bismillah','Tanrı’nın adıyla'],['İnşallah','Tanrı izin verirse'],['inşallah','Tanrı izin verirse'],['Maşallah','Tanrı korusun'],['maşallah','Tanrı korusun'],['Vallahi','{oath}'],['vallahi','{oath}'],['Allah’ın','Tanrı’nın'],['Allah’a','Tanrı’ya'],['Allah’tan','Tanrı’dan'],['Allah’ım','Tanrım'],['Allahım','Tanrım'],['Allah','Tanrı'],['camiye','kiliseye'],['camide','kilisede'],['camiden','kiliseden'],['camii','kilisesi'],['cami','kilise'],['imam','papaz'],['Hicaz’a gitmek','Kudüs’ü görmek']];
/* her kişinin kendi söz alışkanlığı */
const TIC=[{pre:'Bak! '},{suf:', değil mi?',nokta:1},{pre:'Hani derler ya… '},{suf:' Ne diyeyim…'},{pre:'Doğrusu şu: '},{suf:' Hah!'},{pre:'Şimdi şöyle: '},{suf:', derim ben.',nokta:1},{pre:'Hımm… '},{suf:' Ne dersin?'},{pre:'Dinle beni: '},{suf:' İşte öyle.'},{pre:'Ee… '},{suf:' Anladın sen onu.'},null,null];

function agizKod(kul){let k=kul||'osm';try{if(k==='osm'&&ARAP.includes(S.sehir))k='arap';}catch(e){}return AG[k]?k:'osm';}
function kelime(txt,from,to){if(!to)return txt;const re=new RegExp(`(^|[^${HARF}])(${from.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})(?=$|[^${HARF}’'])`,'g');return txt.replace(re,(m,a)=>a+to);}
/* bir isim unvanı mı (Ebussuud Efendi, Hürrem Hanım)? önceki kelime büyük harfle başlıyorsa dokunma */
function hitapDegis(txt,from,to){if(!to)return txt;const re=new RegExp(`(^|[^${HARF}])(${from})(?=$|[^${HARF}])`,'g');
 return txt.replace(re,(m,a,w,off,all)=>{const once=all.slice(Math.max(0,off-25),off+a.length).trim();const son=once.split(/\s+/).pop()||'';if(/^[A-ZÇĞİÖŞÜ][a-zçğıöşüâîû]+$/.test(son)&&!/[.!?…,:;“"]$/.test(son))return m;const t=/^[A-ZÇĞİÖŞÜ]/.test(w)?BUY(to):to;return a+t;});}
function kulturle(t,kod){const A=AG[kod];if(kod==='osm')return t;
 if(A.xn)XN.forEach(([f,r])=>{t=kelime(t,f,r.replace('{veda}',A.veda||'Tanrı seninle olsun').replace('{oath}',A.oath||'Tanrı şahidim'));});
 t=hitapDegis(t,'[Ee]fendim',A.hE);t=hitapDegis(t,'[Ee]fendi',A.hE);t=hitapDegis(t,'[Hh]anımefendi(?=[,!?.…]|$)',A.hK);t=hitapDegis(t,'[Hh]anım(?=[,!?.…]|$)',A.hK);
 if(A.can){t=kelime(t,'canım',A.can);t=kelime(t,'Canım',BUY(A.can));}
 if(A.veda){t=kelime(t,'Hoşça kal',A.veda);t=kelime(t,'Güle güle',A.veda);t=kelime(t,'Selametle',A.veda);}
 const M=Object.assign({},A.icki||{},A.yer||{});Object.keys(M).forEach(f=>{t=kelime(t,f,M[f]);t=kelime(t,BUY(f),BUY(M[f]));});
 return t;}
/* ana dönüştürücü: t düz metin (HTML kaçışlı olabilir), sp={kul,seed} */
function agiz(t,sp,o){if(!t||typeof t!=='string')return t;o=o||{};sp=sp||{};const kod=agizKod(sp.kul);const A=AG[kod];
 if(/^\s*\(/.test(t)&&/\)\s*$/.test(t))return t; /* yalnız hareket */
 const mektup=/—\s*[^—]{1,30}$/.test(t)&&t.length>30;
 if(!o.uslup){if(window.__uy167)t=window.__uy167.yerel(t,kod);
 t=kulturle(t,kod);}
 if(mektup||o.duz||sp.duz)return t;/* p.duz: elle yazılmış söz, süslenmez */
 const seed=String(sp.seed||sp.ad||'x');const h=hs(seed+'|'+t.slice(0,60));
 if(t.length<14)return t;
 const tic=TIC[hs(seed)%TIC.length];const tic2=TIC[hs(seed+'2')%TIC.length];
 const r=h%100;
 let ek=false;
 /* ünlem: ağza göre */
 if(r<22&&t.length>24&&!/^\(/.test(t)&&!/^.{0,22}!/.test(t)&&!/^(Addio|Gott|S Bogom|Z Bogiem|Adieu|Sav bol|Hodâ|Allah’a emanet)/.test(t)&&!/^[“"]?(Ah|Aman|Vallahi|Maşallah|Bre|Ach|Mon|Gospodi|Per|Santa|Ey|Yâ|Madonna|Jezus|O Boże|Ay,|Nu)/.test(t)){const ex=A.ex[(h>>>8)%A.ex.length];t=`${ex}! ${t}`;ek=true;}
 /* kişisel söz alışkanlığı */
 const T=(r>=22&&r<52)?tic:(r>=52&&r<62)?tic2:null;
 const unlemBas=/^.{0,22}!/.test(t);
 if(T&&!ek){if(T.pre&&!/^[(“]/.test(t)&&!unlemBas)t=T.pre+t;else if(T.suf){if(T.nokta){if(/\.$/.test(t))t=t.replace(/\.$/,T.suf);}else if(/[^.]\.$/.test(t))t=t+T.suf;}}
 return t;}
/* “…” içi, “Sen: … — onun sözü” ve anlatım ayırımı */
function balon(metin,sp){if(!metin||typeof metin!=='string')return metin;
 if(/^“\([^“”()]*\)”$/.test(metin))return metin.slice(1,-1);
 {const mm=metin.match(/^“(\([^()“”]*\))\s*([^()“”][\s\S]*)”$/);if(mm)metin=mm[1]+' “'+mm[2]+'”';}
 try{const kod=agizKod(sp&&sp.kul);if(window.__uy167){const y=window.__uy167.tam(metin,kod);if(y)return kulturle(y,kod);}}catch(e){}
 const m=metin.match(/^Sen: “([\s\S]*?)” — ([\s\S]*)$/);if(m)return `Sen: “${m[1]}” — ${agiz(m[2],sp)}`;
 if(/^“[\s\S]*”$/.test(metin))return '“'+agiz(metin.slice(1,-1),sp)+'”';
 if(sp&&sp.ad&&metin.indexOf(sp.ad+' ')===0)return metin.replace(/“([^”]+)”/g,(x,i)=>'“'+agiz(i,sp)+'”');
 if(/“[^”]+”/.test(metin)&&!/^“/.test(metin))return metin.replace(/“([^”]+)”/g,(x,i)=>'“'+agiz(i,sp)+'”');
 if(/^"[^"]*"$/.test(metin))return '"'+agiz(metin.slice(1,-1),sp)+'"';
 if(/"[^"]+"/.test(metin))return metin.replace(/"([^"]+)"/g,(x,i)=>'"'+agiz(i,sp,{duz:/[.!?…]$/.test(i)?0:1})+'"');
 return agiz(metin,sp);}

/* konuşanın kimliği: portre çağrısından yakala (diyalogHTML(portre(...),...) sırasıyla çağrılır) */
let SON=null;
const _p=portre;portre=function(o){try{SON=o?{kul:o.kul,seed:o.seed,tip:o.tip,duz:o.duz}:null;}catch(e){}return _p.apply(this,arguments);};
const _d=diyalogHTML;diyalogHTML=function(p,ad,unvan,metin,kim){try{if(typeof metin==='string'&&/^“\([^“”]*\)”$/.test(metin))metin=metin.slice(1,-1);if(typeof metin==='string'){const mm=metin.match(/^“(\([^()“”]*\))\s*([^()“”][\s\S]*)”$/);if(mm)metin=mm[1]+' “'+mm[2]+'”';}if(kim!=='sen'&&typeof metin==='string'){const sp=Object.assign({},SON||{},{ad});if(!sp.kul)sp.kul=SEHIR_KULTUR(S.sehir);if(!sp.seed)sp.seed=ad;metin=balon(metin,sp);}}catch(e){if(window.console)console.error('ag166',e);}SON=null;return _d.call(this,p,ad,unvan,metin,kim);};
/* ikna tarzı ekranlardaki karşı taraf balonları */
function ikbalon(h,sp){try{const kod=agizKod(sp&&sp.kul);h=h.replace(/(<div class="ikbalon sen">)([\s\S]*?)(<\/div>)/g,(m,a,i,b)=>a+kulturle(i,kod)+b);return h.replace(/(<div class="ikbalon o[^"]*">)([\s\S]*?)(<\/div>)/g,(m,a,i,b)=>a+balon(i,sp)+b);}catch(e){return h;}}
const kisi=id=>(S.kisiler||[]).find(x=>x.id===id);
const _sH=sohbetHTML;sohbetHTML=function(){let h=_sH.apply(this,arguments);try{const sh=S.sohbet;const k=sh&&kisi(sh.id);if(!k)return h;const kod=agizKod(k.kul||SEHIR_KULTUR(k.sehir));h=h.replace(/(<div class="iknason[^"]*">[\s\S]*?<h2>[\s\S]*?<\/h2><p>)([^<]*)(<\/p>)/,(m,x,i,y)=>x+balon(i,{kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ad:k.ad})+y);h=h.replace(/(<div class="balon bl2"><p>)([^<]*)(<\/p>)/,(m,a,i,b)=>a+kulturle(i,kod)+b);return ikbalon(h,{kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ad:k.ad});}catch(e){return h;}};
if(typeof tanisHTML==='function'){const _t=tanisHTML;tanisHTML=function(){const h=_t.apply(this,arguments);try{const T=S.tanis;if(!T)return h;return ikbalon(h,{kul:SEHIR_KULTUR(S.sehir),seed:'sah'+T.id});}catch(e){return h;}};}
if(typeof hanciKonusHTML==='function'){const _hk=hanciKonusHTML;hanciKonusHTML=function(){const h=_hk.apply(this,arguments);try{const H=S.hanciKonus;if(!H)return h;return ikbalon(h,{kul:SEHIR_KULTUR(H.c||S.sehir),seed:(H.c||S.sehir)+'hanci'});}catch(e){return h;}};}

if(typeof iknaHTML==='function'){const _ik=iknaHTML;iknaHTML=function(){const h=_ik.apply(this,arguments);try{const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;return ikbalon(h,{kul:SEHIR_KULTUR(c),seed:'ikna'+((S.ikna&&S.ikna.ad)||'')});}catch(e){return h;}};}
window.__ag166={AG,agiz,balon,kulturle,agizKod,TIC};
})();

/* ===== 167: UYGARLIK CÜMLELERİ · hancı, yol karşılaşmaları ve şehir olayları her uygarlıkta kendi sözleriyle ===== */
(function(){
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const BUY=s=>s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s;
/* Türkçe ek: bulunma (da/de/ta/te) ve yönelme (a/e/ya/ye) */
function sesli(w){const m=w.toLocaleLowerCase('tr').match(/[aıouâûeiöüîê](?=[^aıouâûeiöüîê]*$)/);return m?m[0]:'a';}
function kalin(w){return /[aıouâû]/.test(sesli(w));}
function ayr(w){return /^[A-ZÇĞİÖŞÜ]/.test(w)?'’':'';}
function bul(w){const son=w.slice(-1).toLocaleLowerCase('tr');const sert='çfhkpsşt'.includes(son);return w+ayr(w)+(sert?'t':'d')+(kalin(w)?'a':'e');}
function yon(w){const son=w.slice(-1).toLocaleLowerCase('tr');const unlu='aıouâûeiöüîê'.includes(son);return w+(ayr(w)||'')+(unlu?'y':'')+(kalin(w)?'a':'e');}

/* uygarlık sözlüğü */
const V={
 arap:{lordIyi:'Ehlen ve sehlen! Senin gibi yiğitlere kapımız hep açık.',lordKotu:'Söyle bakalım, neden geldin, yâ garîb?',tucAnlatan:'Şamlı bir baharatçı',Ex:['Yâ Rabbi','Vallahi','Yallah'],selam:'Ehlen ve sehlen',veda:'Fî emânillâh',evlat:'yâ veled',yigit:'yâ şeyh',hE:'yâ sîdî',yemek:'ful ve sıcak ekmek',icki:'kahve',sarhos:'Arak',han:'han',carsi:'sûk',Tanri:'Allah',asker:'Memlük süvarisi',haydut:'bedevi yağmacılar',kervan:'bir deve kervanı',tuccar:'Şamlı baharatçılar',koylu:'Bir fellah',bey:'şeyhim',gun:'Cuma',anlatan:'Bir deveci',tehdit:'Dur! Develeri ve keseyi bırakın, yoksa çölde kalırsınız!',soz:['Sabır kurtuluşun anahtarıdır, derler bizde.','Önce yol arkadaşını sor, sonra yolu.','Dil kılıçtan keskindir; sözünü tart.']},
 ven:{lordIyi:'Bondì! Signoria sadık adamları unutmaz; senin gibilere her zaman ihtiyacımız var.',lordKotu:'Kısa kes, messer; Konsey beni bekliyor.',tucAnlatan:'Bir Rialto sarrafı',Ex:['Ostrega','Per Bacco','Santa Madonna'],selam:'Bondì',veda:'Addio',evlat:'fio mio',yigit:'paron',hE:'messer',yemek:'polenta ve kızarmış sardalye',icki:'şarap',sarhos:'Şarap',han:'taverna',carsi:'Rialto',Tanri:'Tanrı',asker:'stradiot atlısı',haydut:'uskok korsanları',kervan:'bir yük arabası',tuccar:'Venedikli tüccarlar',koylu:'Bir contadino',bey:'Signoria’ya',gun:'Pazar',anlatan:'Limana yanaşan bir gemici',tehdit:'Fermi là! Altınlar bize, canlar size!',soz:['Yavaş giden sağlam gider, sağlam giden uzağa gider, derler bizde.','Deniz verir, deniz alır; tüccar susar.','Önce Venedikli, sonra Hristiyan, derler.']},
 ita:{lordIyi:'Benvenuto! Kılıcı keskin dostlara sofrada her zaman yer var.',lordKotu:'Söyle bakalım signore, beni neden rahatsız ediyorsun?',tucAnlatan:'Floransalı bir bankacı',Ex:['Madonna mia','Santo cielo','Per Dio'],selam:'Buongiorno',veda:'Addio',evlat:'ragazzo',yigit:'compare',hE:'signore',yemek:'makarna ve peynir',icki:'şarap',sarhos:'Şarap',han:'osteria',carsi:'piazza',Tanri:'Tanrı',asker:'condottiero askeri',haydut:'briganti',kervan:'bir katır kervanı',tuccar:'Floransalı yün tüccarları',koylu:'Bir contadino',bey:'kontuma',gun:'Pazar',anlatan:'Roma’dan dönen bir hacı',tehdit:'Alt! Para ya da can, signori!',soz:['Elma ağacının dibine düşer, derler bizde.','Ekmeği olmayana Tanrı diş verir.','Sabahın ağzı altın taşır.']},
 alm:{lordIyi:'Willkommen! İmparatorun hizmetinde senin gibi yiğitlere her zaman ihtiyaç var.',lordKotu:'Ne istiyorsun? Kontun vakti kıymetlidir.',tucAnlatan:'Bir Hansa tüccarı',Ex:['Donnerwetter','Herrgott','Ach'],selam:'Grüß Gott',veda:'Gott befohlen',evlat:'Junge',yigit:'Kamerad',hE:'mein Herr',yemek:'sucuk, lahana turşusu ve kara ekmek',icki:'bira',sarhos:'Bira',han:'Gasthaus',carsi:'Markt',Tanri:'Tanrı',asker:'Landsknecht',haydut:'Raubritter adamları',kervan:'Nürnberg tüccarlarının arabası',tuccar:'Fugger’in adamları',koylu:'Bir Bauer',bey:'Graf’ıma',gun:'Pazar',anlatan:'Bir posta atlısı',tehdit:'Halt! Yol vergisini ödeyin, yoksa kanınız toprağa akar!',soz:['Sabahın ağzında altın vardır, derler bizde.','Düzen hayatın yarısıdır.','Ne ekersen onu biçersin.']},
 mos:{lordIyi:'Zdravstvuy, molodets! Çarın düşmanı çok; senin gibi yiğitlere her zaman ihtiyacım var.',lordKotu:'Ne istiyorsun? Boyarın vakti gezginlere harcanmaz.',tucAnlatan:'Bir Novgorodlu kürkçü',Ex:['Gospodi','Bojemoy','Nu, batyuşka'],selam:'Zdravstvuy',veda:'S Bogom',evlat:'synok',yigit:'molodets',hE:'batyuşka',yemek:'şçi çorbası ve çavdar ekmeği',icki:'kvas',sarhos:'Votka',han:'korçma',carsi:'torg',Tanri:'Tanrı',asker:'strelets',haydut:'razboynikler',kervan:'bir kızak kervanı',tuccar:'Novgorodlu kürk tüccarları',koylu:'Bir mujik',bey:'boyarıma',gun:'Pazar',anlatan:'Novgorod’dan gelen bir arabacı',tehdit:'Stoy! Keseni bırak, yoksa ormanda kemiklerin kalır!',soz:['Yavaş gidersen uzağa varırsın, derler bizde.','Kurttan korkan ormana girmez.','Tanrı yüksekte, çar uzakta.']},
 kir:{lordIyi:'Hoş keldiñ, batır! Han’ın hizmetinde senin gibi yiğitlere hep yer var.',lordKotu:'Ne istiyorsun? Mırzanın vakti az.',tucAnlatan:'Kefeli bir at tüccarı',Ex:['Ay, Tengrim','Vallahi','Hay, kardaşım'],selam:'İsänmesez',veda:'Sav bol',evlat:'balam',yigit:'batır',hE:'mırza',yemek:'çebörek ve katık',icki:'kımız',sarhos:'Buza',han:'han',carsi:'pazar',Tanri:'Allah',asker:'Tatar atlısı',haydut:'Nogay çapulcuları',kervan:'bir kağnı kervanı',tuccar:'Kefeli tüccarlar',koylu:'Bir Tatar çobanı',bey:'mırzama',gun:'Cuma',anlatan:'Bir at tüccarı',tehdit:'Toktañ! Atlarınızı ve kesenizi bırakın!',soz:['At ölür meydan kalır, yiğit ölür şan kalır, derler bizde.','Bozkırda yol sorma, yıldıza bak.','Atını bağlamayan atsız kalır.']},
 saf:{lordIyi:'Hoş âmedî! Şahın hizmetinde senin gibi pehlevanlara her zaman ihtiyaç var.',lordKotu:'Söyle bakalım, neden huzurumu bozuyorsun?',tucAnlatan:'Ermeni bir ipek tüccarı',Ex:['Ey vâh','Be-Hodâ','Yâ Ali'],selam:'Hoş âmedî',veda:'Hodâ hâfız',evlat:'pesar',yigit:'pehlevan',hE:'âğâ',yemek:'pilav ve kebap',icki:'şerbet',sarhos:'Şarap',han:'kârvansaray',carsi:'bâzâr',Tanri:'Hodâ',asker:'kızılbaş süvarisi',haydut:'Lur yağmacıları',kervan:'bir katır kervanı',tuccar:'Ermeni ipek tüccarları',koylu:'Bir rençber',bey:'hanıma',gun:'Cuma',anlatan:'Bir çarvadar',tehdit:'Dur yolcu! Bâcını öde, yoksa kanın dökülür!',soz:['Sabır acıdır ama meyvesi tatlıdır, derler bizde.','Söz gümüşse sükût altındır.','Damla damla göl olur.']},
 fra:{lordIyi:'Soyez le bienvenu! Kralın hizmetinde cesur adamlara hep yer var.',lordKotu:'Ne istiyorsunuz, monsieur? Kısa kesin.',tucAnlatan:'Lyonlu bir ipekçi',Ex:['Parbleu','Ma foi','Mon Dieu'],selam:'Bonjour',veda:'Adieu',evlat:'mon garçon',yigit:'mon brave',hE:'monsieur',yemek:'güveç ve beyaz ekmek',icki:'şarap',sarhos:'Şarap',han:'auberge',carsi:'pazar',Tanri:'Tanrı',asker:'jandarm atlısı',haydut:'brigandlar',kervan:'bir yük arabası',tuccar:'Lyonlu ipekçiler',koylu:'Bir paysan',bey:'senyörüme',gun:'Pazar',anlatan:'Bir seyyar satıcı',tehdit:'Halte-là! Keseler yere, yoksa kılıçlar konuşur!',soz:['Azar azar kuş yuvasını yapar, derler bizde.','Sonunda gülen iyi güler.','Uyuyan doyar, derler; ama ben hiç doymadım.']},
 leh:{lordIyi:'Witaj, panie bracie! Cumhuriyetin senin gibi yiğitlere ihtiyacı var.',lordKotu:'Ne istiyorsun? Voyvoda boş laf sevmez.',tucAnlatan:'Krakowlu bir tuz tüccarı',Ex:['Jezus Maria','O Boże','Psiakrew'],selam:'Witaj',veda:'Z Bogiem',evlat:'chłopcze',yigit:'panie bracie',hE:'panie',yemek:'pancar çorbası ve pirog',icki:'bal şarabı',sarhos:'Gorzałka',han:'karçma',carsi:'Rynek',Tanri:'Tanrı',asker:'hussar',haydut:'zbójler',kervan:'bir kızak kervanı',tuccar:'Krakowlu tüccarlar',koylu:'Bir chłop',bey:'voyvodama',gun:'Pazar',anlatan:'Vistül’den gelen bir salcı',tehdit:'Stój! Kese bize, kelle sana kalsın!',soz:['Misafir eve gelince Tanrı da gelir, derler bizde.','Söz uçar, yazı kalır.','İki Leh’in olduğu yerde üç fikir vardır.']}
};
function tok(kod,t){const v=V[kod];const h=hs(t);return Object.assign({},v,{Ex:v.Ex[h%v.Ex.length],soz:v.soz[(h>>>5)%v.soz.length],handa:bul(v.han),hana:yon(v.han),carsida:bul(v.carsi),carsiya:yon(v.carsi),Yigit:BUY(v.yigit),Evlat:BUY(v.evlat),Carsida:BUY(bul(v.carsi)),Icki:BUY(v.icki)});}
function doldur(tpl,T,m){return tpl.replace(/\{(\w+)\}/g,(x,k)=>T[k]!=null?T[k]:x).replace(/\$(\d)/g,(x,i)=>m[+i]||'');}

/* tam cümle kalıpları (osmanlı dışı): [düzenli ifade, kalıp] */
const C=[
 /* hancı */
 [/^"Hoş geldin yolcu! Ocak sıcak, çorba hazır\. Ne istersin, ne sorarsın\?"$/,'"{selam}, yolcu! Ocak sıcak, {yemek} hazır, {icki} soğuk. Ne istersin, ne sorarsın?"'],
 [/^"Bu aralar (.+?) su gibi, ama (.+?) arasan bulamazsın\.([\s\S]*)"$/,'"{Carsida} $1 bol, {hE}; ama $2 arasan bulamazsın.$3"'],
 [/^"Senden iyi söz ettiğini duydum\. Kapısı sana açık\."$/,'"Senden iyi söz ettiğini duydum, {hE}. Kapısı sana açık; {Tanri} işini rast getirsin."'],
 [/^"Kimsesizlere kapı açmaz; ama güzel bir hediye, hele bir kolye, gönlünü yumuşatır\.([\s\S]*)"$/,'"Kapısında bekleyen çoktur, {evlat}. Ama güzel bir hediye, hele bir kolye, gönlünü yumuşatır.$1"'],
 [/^"Bir kervancı anlattı: ([\s\S]*?)"([\s\S]*)$/,'"{anlatan} anlattı, dün gece {handa}: $1"$2'],
 [/^"Ben bildiğimi anlattım evlat\. Başka şehirlerin hancılarına sor\."$/,'"Ben bildiğimi anlattım, {evlat}. Başka şehirlerin {han} sahiplerine sor."'],
 [/^"Var tabii! (\d+) kişi adam arıyor\. Aşağıda yazdım, bir bak\."$/,'"{Ex}, var tabii! $1 kişi adam arıyor. Kapının yanına yazdırdım, bir bak."'],
 [/^"Bu hafta kimse bir şey istemedi\. Haftaya gel\."$/,'"Bu hafta kimse iş sormadı, {evlat}. {gun} günü yine uğra, belki olur."'],
 [/^"Eksik olma yiğidim!" Gülümsedi, sesini alçalttı: "Sen iyi adamsın\. Ne sorarsan doğrusunu söylerim\."$/,'"Sağlığına, {yigit}!" {Icki} bardağını kaldırdı, sesini alçalttı: "Sen iyi adamsın. Ne sorarsan doğrusunu söylerim."'],
 [/^"Bilmem ki, başka zaman\.\.\." dedi hancı, bardağı silerken\.$/,'"Bilmem ki, {hE}, başka zaman..." dedi hancı, {icki} bardağını silerken.'],
 [/^"Yeni gelene o kadar laf edilmez\." dedi, yüzünü çevirdi\.$/,'"Yeni gelene o kadar laf edilmez, {evlat}." dedi, yüzünü çevirdi.'],
 [/^"Babamdan kaldı bu ocak\.([\s\S]*)" Gülümsedi\.$/,'"Babamdan kaldı bu {han}.$1" Gülümsedi: "{soz}"'],
 [/^("Bir gece bir yolcu geldi[\s\S]*")$/,'$1 Sonra ekledi: "{soz}"'],
 /* lord ve tüccar */
 [/^"Hoş geldin! Senin gibi yiğitlere her zaman ihtiyacım var\."$/,'"{lordIyi}"'],
 [/^"Söyle bakalım, beni neden rahatsız ediyorsun\?"$/,'"{lordKotu}"'],
 [/^Bir tüccar anlattı: ([\s\S]*)$/,'{tucAnlatan} anlattı: $1'],
 /* şehir ve yol olayları */
 [/^Al efendi, kesen\. Bu çarşıda hırsıza yer yok!$/,'Al {hE}, kesen. {Carsida} hırsıza yer yok!'],
 [/^Aman ağam, açım, kardeşlerim aç… Bir daha yapmam!$/,'{Ex}, {hE}! Açım, kardeşlerim aç… Bir daha yapmam!'],
 [/^Bu sokaktan geçen haracını öder\. Kesen dolu görünüyor, yiğidim\.$/,'Bu sokaktan geçen haracını öder, {yigit}. Kesen dolu görünüyor.'],
 [/^Bilemedik ağam, bilemedik… Buyur, yol senin\.$/,'Bilemedik {hE}, bilemedik… Buyur, yol senin.'],
 [/^Bu çarşıda böyle “yakut” her gün satılır, evlat\.$/,'{Carsida} böyle “yakut” her gün satılır, {evlat}.'],
 [/^Yiğidim, bir el atsan şu dingili kaldırsak… Karşılığını veririm!$/,'{Yigit}, bir el atsan şu dingili kaldırsak… Karşılığını veririm!'],
 [/^Sağ ol! Bir şehirde karşılaşırsak çarşıda sana iyi fiyat veririm\.$/,'Sağ ol! Bir gün {carsida} karşılaşırsak sana iyi fiyat veririm.'],
 [/^Adını söyle de efendime söyleyeyim; bu iyilik unutulmaz!$/,'Adını söyle de {bey} söyleyeyim; bu iyilik unutulmaz!'],
 [/^Affet beni evlat… Şarap dilimi bağladı\.$/,'Affet beni {evlat}… {sarhos} dilimi bağladı.'],
 [/^Ne olur dur! ([\s\S]*)$/,'{Ex}! Ne olur dur! $1'],
 [/^Senin yolun uzun evlat; ([\s\S]*)$/,'Senin yolun uzun, {evlat}; $1'],
 [/^Sen karışma efendi, bu benim işim!$/,'Sen karışma {hE}, bu benim işim!'],
 [/^Yanlışlık olmuş efendi, yanlışlık…$/,'Yanlışlık olmuş {hE}, yanlışlık…'],
 /* yol karşılaşmaları (anlatım) */
 [/^(.+) ve (\d+) adamı yolu kesmiş\. "Harçlık bırakın, yoksa kanınız dökülür!"$/,'$1 ve $2 adamı yolu kesmiş: {haydut}! "{tehdit}"'],
 [/^Yol üstünde bir kervanın arabası çamura saplanmış; tüccarlar yardım istiyor\.$/,'Yol üstünde {kervan} çamura saplanmış; {tuccar} yardım istiyor.'],
 [/^Yol kenarında yaralı bir sipahi oturuyor; ([\s\S]*)$/,'Yol kenarında yaralı bir {asker} oturuyor; $1'],
 [/^Bir köylü yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, pazara yetiştiremem\."$/,'{koylu} yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, {carsiya} yetiştiremem, {hE}."']
];
/* cümle içi kelimeler (her yerde) */
const K=[['yiğidim','yigit'],['Yiğidim','Yigit'],['evlat','evlat'],['Evlat','Evlat'],['ağam','hE']];
function kelime(t,f,to){const re=new RegExp(`(^|[^A-Za-zÇĞİÖŞÜçğıöşüâîû])(${f})(?=$|[^A-Za-zÇĞİÖŞÜçğıöşüâîû])`,'g');return t.replace(re,(m,a)=>a+to);}
function tam(t,kod){if(!V[kod])return null;let ic=t,on='',arka='';const q=t.match(/^(“)([\s\S]*)(”)$/);if(q){on=q[1];ic=q[2];arka=q[3];}
 for(const [re,tpl] of C){const m=ic.match(re);if(m)return on+doldur(tpl,tok(kod,ic),m)+arka;}return null;}
function yerel(t,kod){if(!V[kod]||typeof t!=='string')return t;const T=tok(kod,t);K.forEach(([f,k])=>{t=kelime(t,f,T[k]);});return t;}
window.__uy167={tam,yerel,V,C,bul,yon};
/* hikâye kartlarındaki baloncuklar: yalnız konuşanın üslubu (talimat kelimelerine dokunmadan) */
if(typeof hikayeKartHTML==='function'){const _hk=hikayeKartHTML;hikayeKartHTML=function(){const h=_hk.apply(this,arguments);try{const K=S.hikayeKart;if(!K||!window.__ag166)return h;const kul=K.zk?SEHIR_KULTUR(S.sehir):(S.civ?S.civ.k:'osm');const sd=(K.kisi&&K.kisi.ad)||'yasli-bilge';
 return h.replace(/(<div class="hksatir"[^>]*><p>)([\s\S]*?)(<\/p><\/div>)/g,(m,a,t,b)=>/<|🎯|🧭|›/.test(t)?m:a+window.__ag166.agiz(t,{kul,seed:sd},{uslup:1})+b);}catch(e){return h;}};}

/* tüccar sohbeti sonucu: anlatan kişi şehrin tüccarı */
const _rd=render;render=function(){try{const so=S&&S.son;if(so&&!so.v167&&typeof so.metin==='string'&&/^Bir tüccar anlattı: /.test(so.metin)){so.v167=1;let kod=SEHIR_KULTUR(S.sehir);if(kod==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(S.sehir))kod='arap';const y=tam(so.metin,kod);if(y)so.metin=y;}}catch(e){}return _rd.apply(this,arguments);};
/* yol karşılaşması metni: bölgenin uygarlığına göre */
const _ka=karsilasma;karsilasma=function(){const r=_ka.apply(this,arguments);try{if(r&&S.enc&&S.enc.metin&&!S.enc.v167){S.enc.v167=1;const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;let kod=SEHIR_KULTUR(c);if(kod==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))kod='arap';const y=tam(S.enc.metin,kod);if(y)S.enc.metin=y;}}catch(e){if(window.console)console.error('uy167',e);}return r;};
})();

/* 168: lord kapısındaki kâtip ve düğün: her uygarlıkta kendi töreniyle */
const KATIP={arap:['kâtib','kimsesizlerle görüşmez, yâ garîb.'],ven:['segretario','adı sanı olmayanla görüşmez, messer.'],ita:['segretario','tanınmayan yabancıları kabul etmez, signore.'],alm:['Schreiber','her yolcuyu huzura almaz, mein Herr.'],mos:['d’yak','her gezgini kabul etmez, batyuşka.'],kir:['bitikçi','tanımadığı yolcuyla görüşmez, mırza.'],saf:['münşî','nâmı olmayanı huzura kabul etmez, âğâ.'],fra:['secrétaire','her yabancıyı kabul etmez, monsieur.'],leh:['pisarz','tanımadığı kişilerle görüşmez, panie.']};
const DUGUN={arap:['Zılgıtlar yükseliyor, def ve ud çalıyor; {sehir} sokaklarında kuzular çevriliyor.','Zılgıtlar yükseldi, kadı nikâhınızı kıydı!'],
 ven:['Gondollar çiçeklerle süslendi, kilise çanları çalıyor; {sehir} kanallarında şarap fıçıları açılıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 ita:['Kilise çanları çalıyor, lavtaler susmuyor; {sehir} meydanında uzun masalar kuruldu.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 alm:['Kilise çanları çalıyor, kemanlar ve gaydalar inliyor; {sehir} meydanında bira fıçıları açılıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 mos:['Kilise çanları çalıyor; {sehir} sokaklarında zilli kızaklar dolaşıyor, sofralarda börek ve bal.','Papaz taçları başınıza koydu; kilise çanları çaldı!'],
 kir:['Davullar ve kurailar çalıyor; {sehir} ovasında at yarışları var, kazanlarda et kaynıyor.','Davullar çaldı, molla nikâhınızı kıydı!'],
 saf:['Nakkareler ve neyler çalıyor; {sehir} bahçelerinde çırağan, kazanlarda zafranlı pilav.','Nakkareler çaldı, molla nikâhınızı kıydı!'],
 fra:['Kilise çanları çalıyor, kemanlar dans ettiriyor; {sehir} meydanında şarap su gibi akıyor.','Kilise çanları çaldı, papaz nikâhınızı kıydı!'],
 leh:['Kilise çanları çalıyor, kemanlar susmuyor; {sehir} karçmalarında bal şarabı akıyor, halka dansı başladı.','Kilise çanları çaldı, papaz nikâhınızı kıydı!']};
const kodOf=c=>{let k=SEHIR_KULTUR(c);if(k==='osm'&&['halep','kahire','sam','kudus','bagdat'].includes(c))k='arap';return k;};
PANEL_EK.push({k:'lord',yer:'donustur',f:(k,h)=>{try{const kod=kodOf(S.sehir);const K=KATIP[kod];if(!K)return h;return h.replace(/Kapıdaki kâtip seni süzüyor: "([^"]*?) kimsesizlerle görüşmez\."/,(m,a)=>`Kapıdaki ${K[0]} seni süzüyor: "${a} ${K[1]}"`);}catch(e){return h;}}});
if(typeof dugunHTML==='function'){const _dg=dugunHTML;dugunHTML=function(){let h=_dg.apply(this,arguments);try{const D=S.dugun,k=D&&S.kisiler.find(x=>x.id===D.es);if(!k)return h;const kod=kodOf(k.sehir);if(['osm','arap','saf','kir'].includes(kod))h=h.replace('Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.','Herkes yeni çiftin mutluluğu için dua ediyor.');const T=DUGUN[kod];if(!T)return h;const ad=(CITIES[k.sehir]||{}).ad||'';
 if(['arap','saf','kir'].includes(kod))h=h.replace('Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.','Herkes yeni çiftin mutluluğu için dua ediyor.');h=h.replace(/Davullar, zurnalar çalıyor; [^;]*? meydanında kazanlar kaynıyor\./,T[0].replace('{sehir}',ad)).replace('Düğün davulları çaldı!',T[1]);}catch(e){}return h;};}
/* 167: kısa ekranlarda aile ekranı sığsın */
(function(){try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent='@media (max-height:760px){.win .asahne.s-ev{height:54px!important;overflow:hidden}.win .sec .cprow{display:none}}';document.head.appendChild(st);}}catch(e){}})();

/* ===== 170: KİTAPLIK · aldığın kitaplar evindeki odada; bölüm bölüm okunur, her bölümün dersi ve kazancı bir kartla gelir ===== */
(function(){
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const kitBg=()=>`<div class="fsarka" aria-hidden="true"><div class="fsres" style="position:absolute;inset:0;background:url('kart/sahne_kitaplik.jpg') center/cover"></div><div class="fskarart"></div></div>`;
/* kitap içerikleri: özet, bölümler [başlık, ders], akılda kalan söz, (varsa) öğretilen şiir */
const KO={
 vegetius:{oz:'Roma lejyonlarının nasıl seçildiğini, eğitildiğini ve savaştırıldığını anlatan eski bir askerlik kılavuzu. Asırlardır komutanların başucu kitabı.',
  bol:[['Asker seçmek','İyi asker köyden çıkar: sağlam, işe alışkın, yorgunluğa dayanıklı. Kalabalık değil, seçilmiş ordu kazanır.'],['Talim','Askere her gün yürüyüş, yüzme, kılıç ve kalkan talimi yaptırılır. Barışta ter döken savaşta kan dökmez.'],['Ordugâh','Her gece hendekli ve kazıklı bir ordugâh kurulur. Baskına uğrayan ordu, uyuyan ordudur.'],['Meydan savaşı','Savaşı ancak üstün olduğun yerde ve zamanda kabul et. Kanatlarını koru, yedekte asker tut.']],
  soz:'Barış isteyen, savaşa hazırlansın.'},
 makyavel:{oz:'Floransalı Machiavelli’nin, paralı askerlere değil yurttaş askere dayanan bir ordunun nasıl kurulacağını anlatan diyalog kitabı.',
  bol:[['Paralı askerin kusuru','Parayla gelen asker parayla gider. Sadık ordu, uğruna savaştığı yeri yurdu bilenlerden kurulur.'],['Piyadenin değeri','Süvari parlar ama savaşı disiplinli piyade kazanır. Mızrak ile kalkanı bir arada kullanmayı öğren.'],['Savaş düzeni','Ordu üç sıra hâlinde dizilir; ön sıra yorulunca arkadaki geçer. Tazelik zafer getirir.'],['Top ve tüfek','Yeni silahlar korkutucudur ama düzeni bozulmamış ordu top ateşinden sonra da ayakta kalır.'],['Komutanın işi','İyi komutan düşmanın aklını okur, kendi planını kimseye söylemez.']],
  soz:'Kimse planını düşmanına söylemez; dostuna bile son anda söyler.'},
 taktika:{oz:'Bizans imparatoru Bilge Leon’un ordusuna bıraktığı taktik kitabı. Süvari, piyade ve düşman kavimlerine göre savaş usulleri.',
  bol:[['Düşmanını tanı','Her kavim başka savaşır: atlı göçebe kaçar gibi yapıp döner, Frenk şövalyesi önüne bakmadan saldırır.'],['Süvari','Atlı okçu ile ağır süvari birlikte kullanılır; biri yıpratır, öbürü bitirir.'],['Kuşatma','Kaleyi açlık da alır, kılıç da. Suyu kesilen kale uzun dayanamaz.'],['Hilâl düzeni','Merkez geri çekilir, kanatlar ilerler; düşman ortaya dalınca kuşatılır.']],
  soz:'Savaşta kurnazlık, kılıçtan çok can kurtarır.'},
 iskender:{oz:'Ahmedî’nin Büyük İskender’in hayatını, seferlerini ve bilgeliğini manzum olarak anlattığı Türkçe mesnevi.',
  bol:[['Gençlik ve tahta çıkış','İskender, Aristo’dan ders alır; bilgiyle kılıcı birleştiren hükümdar olur.'],['Doğu seferi','Dara ile savaşır; yenilene merhamet eder, kalbini kazanır. Fetih yalnız toprakla bitmez.'],['Ölümsüzlük suyu','İskender âb-ı hayatı arar ama bulamaz; en büyük hükümdarın da ömrü biter. Kalıcı olan addır.']],
  soz:'Cihanı alsan da bir gün yine bir avuç toprak kalırsın.',siir:'nevai'},
 tevarih:{oz:'Âşıkpaşazâde’nin Osman Gazi’den başlayarak Osmanlı beylerinin ve sultanlarının hikâyelerini anlattığı tarih.',
  bol:[['Osman Gazi','Bir uç beyliği adalet ve yiğitlikle büyür; komşu Bizans tekfurları birer birer dost ya da tâbi olur.'],['Bursa ve Rumeli','Orhan Bursa’yı alır, Süleyman Paşa Rumeli’ye geçer. Göç eden halk toprağı tutar.'],['Fetret','Yıldırım’ın Timur’a yenilmesiyle kardeşler birbirine düşer. Devlet birlik olmayınca dağılır.'],['İstanbul','Fatih surları top ve gemi ile aşar; şehir devletin kalbi olur.']],
  soz:'Adalet mülkün temelidir.'},
 kabus:{oz:'Keykâvus’un oğluna yazdığı öğütler kitabı: konuşmadan ticarete, aşktan savaşa kadar hayatın her işinde nasıl davranılacağı.',
  bol:[['Söz ve sükût','Az konuş, yerinde konuş. Söz ağızdan çıkana kadar senin, çıktıktan sonra herkesindir.'],['Dost ve düşman','Dostunun dostu ol, düşmanının dostuna güvenme. Düşman küçük de olsa onu küçümseme.'],['Sofra ve misafir','Misafiri kapıda karşıla, gönlünü hoş tut. Cömertliğin seni düşmandan bile korur.']],
  soz:'Sözü bilen kişinin yüzünü ak eder.'},
 siyasetname:{oz:'Selçuklu veziri Nizâmülmülk’ün sultana devletin nasıl yönetileceğini anlattığı kitap.',
  bol:[['Hükümdarın adaleti','Hükümdar her hafta mezalim divanında halkın şikâyetini bizzat dinlemeli.'],['Haberciler','Ülkenin her köşesinde gizli haberciler olmalı; habersiz hükümdar kör gibidir.'],['Vezir ve memurlar','Bir işe ehil olmayan atanmaz; rüşvet devletin bağlarını çürütür.'],['Ordunun parası','Askerin ulufesi zamanında verilmezse kılıcı sahibine döner.']],
  soz:'Devlet küfürle durur, zulümle durmaz.'},
 kutadgu:{oz:'Yusuf Has Hâcib’in hükümdara “mutluluk veren bilgi”yi anlattığı Türkçe eser; dört kişinin konuşmasıyla adalet, devlet, akıl ve kanaat.',
  bol:[['Kün Togdı: adalet','Hükümdar güneş gibidir; ışığı herkese eşit düşmeli.'],['Ay Toldı: devlet','Talih ay gibidir; dolar ve azalır. Talihe değil akla güven.'],['Ögdülmiş: akıl','Akıl insanın süsüdür; bilgisiz kişi yolunu kaybeder.'],['Odgurmış: kanaat','Dünya malı geçicidir; gönlü zengin olan gerçekten zengindir.']],
  soz:'Bilgi ile insan büyür; bilgi ile dünya düzene girer.'},
 mukaddime:{oz:'İbn Haldun’un toplumların nasıl kurulup yıkıldığını, şehirlerin, ticaretin ve devletlerin yükselişini inceleyen büyük eseri.',
  bol:[['Coğrafya ve insan','İklim ve toprak insanların huyunu şekillendirir; çöl insanı sert, şehirli yumuşaktır.'],['Asabiyet','Devleti kuran güç, birbirine bağlı insanların dayanışmasıdır.'],['Devletin ömrü','Devlet de insan gibi doğar, büyür, yaşlanır; çoğu zaman üç-dört kuşak sürer.'],['Vergi ve bolluk','Vergi az olunca ticaret artar, hazine dolar; vergi ağırlaşınca halk üretmez, hazine boşalır.'],['Şehir ve zanaat','Zanaatler kalabalık şehirlerde gelişir; bolluk ince işleri doğurur.'],['Bilimler','Bilgi aktarılmazsa ölür; hocalar ve kitaplar bir milletin hazinesidir.']],
  soz:'Zulüm, umranın (bayındırlığın) yıkılışını haber verir.'},
 bahriye:{oz:'Pîrî Reis’in Akdeniz’in limanlarını, koylarını, akıntılarını ve tehlikelerini haritalarla anlattığı denizcilik kitabı.',
  bol:[['Pusula ve yıldızlar','Kuzeyi pusula gösterir; geceleyin yıldızlar yolu doğrular.'],['Ege adaları','Her adanın suyu, sığlığı ve korsan yatağı ayrıdır; kılavuzsuz girilmez.'],['Rüzgârlar','Poyraz, lodos, karayel… her rüzgârın mevsimi ve huyu bilinmeli.'],['Limanlar','İyi liman suyu, odunu ve rüzgâra karşı korunağı olandır.'],['Yeni Dünya','Okyanusun ötesinde yeni kıyılar bulunduğu haberi; dünya sanıldığından büyüktür.']],
  soz:'Denizi bilmeyen, karada da yolunu kaybeder.'},
 pacioli:{oz:'Luca Pacioli’nin aritmetik, oran ve çift kayıtlı muhasebeyi anlattığı, tüccarların el kitabı.',
  bol:[['Sayılar ve hesap','Çarpım, bölme ve oran bilmeyen tüccar her pazarlıkta kaybeder.'],['Çift kayıt','Her işlem iki yere yazılır: borç ve alacak. Defter tutmayan zararını göremez.'],['Kâr ve faiz','Ortaklıkta kâr, konan sermayeye göre bölüşülür.'],['Defter düzeni','Defter her gün kapatılır; düzenli tüccarın parası kaybolmaz.']],
  soz:'Düzenli defter, tüccarın ikinci kasasıdır.'},
 furusiyye:{oz:'Memlûk süvarilerinin at bakımı, binicilik, mızrak ve ok talimlerini anlatan risale.',
  bol:[['At seçmek','İyi atın göğsü geniş, bacağı kuru, gözü canlıdır. At da asker gibi seçilir.'],['Binicilik','Eyer üstünde denge bacaktan gelir; dizini at kazanır.'],['Mızrak oyunları','Mızrak tutuşu bileğe değil omuza dayanır; hedef göğüs değil, kalkanın kenarıdır.'],['Atlı okçuluk','Atın dört ayağı da yerden kalktığı an ok bırakılır; işte o an ok sapmaz.']],
  soz:'Atını tanıyan, savaşın yarısını kazanmıştır.'},
 prens:{oz:'Machiavelli’nin bir hükümdarın gücü nasıl kazanıp nasıl koruyacağını hiç süslemeden anlattığı kitap.',
  bol:[['Yeni ülkeler','Yeni alınan ülke ya yerinde oturularak ya da oraya yerleşen halkla tutulur.'],['Sevilmek mi korkulmak mı','İkisi bir arada olmazsa korkulmak daha güvenlidir; ama asla nefret edilmemelidir.'],['Tilki ve aslan','Hükümdar tuzakları görmek için tilki, kurtları korkutmak için aslan olmalı.'],['Talih','Talih bir nehir gibidir; set çekmeyeni sel götürür.']],
  soz:'İnsanlar ellerine değil gözlerine göre yargılar.'},
 anabasis:{oz:'Ksenofon’un, Pers ülkesinin ortasında kalan on bin Yunan askerinin denize kadar dönüş yürüyüşünü anlattığı hatırat.',
  bol:[['Komutansız ordu','Komutanları öldürülen ordu dağılmak üzereyken yeni önderler seçer; düzen yeniden kurulur.'],['Dağlarda yürüyüş','Yerli kavimler yolu keser; öncü ve artçı birlikler orduyu korur.'],['Kış ve açlık','Karda yürüyen ordu erzaksız kalır; yakacak ve yiyecek bulmak savaş kadar önemlidir.'],['Thalatta!','Askerler denizi görünce “Deniz! Deniz!” diye bağırır; sabır sonunda yurda ulaştırır.']],
  soz:'Düzenini koruyan ordu, düşman ülkesinde bile evindedir.'},
 stratagemata:{oz:'Romalı Frontinus’un ünlü komutanların savaşta kullandığı hileleri derlediği kitap.',
  bol:[['Planı gizlemek','Ordunun nereye gittiğini askerler bile bilmemeli.'],['Pusu','Düşmanı dar bir vadiye çek; sayı orada önemini yitirir.'],['Sahte kaçış','Geri çekilir gibi yap; peşine düşen düzenini kaybeder.'],['Moral','Askere korkusunu yendirmek, düşmanı yenmekten önce gelir.']],
  soz:'En iyi zafer, kılıç çekmeden kazanılandır.'},
 kanun:{oz:'İbn Sînâ’nın hastalıkları, ilaçları ve sağlığı korumayı anlatan, asırlardır okunan tıp kitabı.',
  bol:[['Dört hılt','Kan, balgam, sarı ve kara safra dengede olunca beden sağlıklıdır.'],['Nabız','Nabzın hızı ve gücü hastalığın türünü haber verir.'],['Yara bakımı','Yara temiz tutulur, şarap ya da kaynamış suyla yıkanır; kokuşan yara kesilmeden iyileşmez.'],['Ateş','Ateşli hastaya hafif yemek, bol su ve dinlenme verilir.'],['Bitkiler','Her bitkinin bir şifası vardır; dozu bilinmezse şifa zehir olur.'],['Sağlığı korumak','Ölçülü yemek, uyku ve hareket; en iyi ilaç hastalanmamaktır.']],
  soz:'Hekimlik, sağlığı korumak ve kaybolanı geri getirmek sanatıdır.'},
 retorik:{oz:'Aristoteles’in ikna sanatını üç dayanak üzerinden anlattığı eser: konuşanın kişiliği, dinleyenin duygusu, sözün mantığı.',
  bol:[['Ethos','Dinleyen önce konuşana güvenmeli; güvenilmeyen kişinin doğru sözü de dinlenmez.'],['Pathos','Kalbe dokunan söz akla dokunandan çabuk iz bırakır.'],['Logos','Örnek ve akıl yürütme birlikte kullanılır; tek kanıt az, çok kanıt yorucu.'],['Üslup','Açık ve yerinde söz güzeldir; süslü ama boş söz dinleyeni sıkar.']],
  soz:'Söz, dinleyenin kalbine göre söylenir.'},
 paralel:{oz:'Plutarkhos’un ünlü Yunan ve Roma büyüklerini ikişer ikişer karşılaştırarak anlattığı hayat hikâyeleri.',
  bol:[['İskender ve Sezar','İkisi de genç yaşta büyük işler yaptı; biri hırsla, öbürü hesapla yürüdü.'],['Perikles ve Fabius','Biri Atina’yı güzelleştirdi, öbürü sabırla Hannibal’i yıprattı; sabır da bir silahtır.'],['Demosthenes ve Cicero','Söz ustaları; sözleri onları yükseltti, düşmanları da sözleri yüzünden kazandılar.'],['Themistokles ve Camillus','Biri şehri denizden, öbürü karadan kurtardı; vatan bazen kendini sürgün edene borçlanır.'],['Ders','Büyük insanın değeri, savaş meydanından çok sofradaki davranışında görülür.']],
  soz:'Karakter, küçük işlerde görünür.'}
};
function ko(id){const K=KITAPLAR[id];if(KO[id])return KO[id];const n=Math.max(2,K&&K.gun||3);return {oz:`${K?K.yazar:''} tarafından yazılmış bir eser.`,bol:Array.from({length:n},(_,i)=>[`${i+1}. bölüm`,'Sayfaları sabırla çevirdin; yeni şeyler öğrendin.']),soz:''};}
const N=id=>ko(id).bol.length;
const IL=()=>{S.kitapIl=S.kitapIl||{};return S.kitapIl;};
const VER=()=>{S.kitapVer=S.kitapVer||{};return S.kitapVer;};
function okundu(id){return (S.okunan||[]).includes(id);}
function kac(id){return okundu(id)?N(id):(IL()[id]||0);}
function evde(){try{return !!(S.ev2&&S.ev2.c===S.sehir&&!S.ev2.tadilat);}catch(e){return false;}}
function payVer(id,son){const K=KITAPLAR[id];const v=VER()[id]=VER()[id]||{};const n=N(id),i=IL()[id]||0;const kaz=[];
 for(const b in K.b){const hedef=son?K.b[b]:Math.floor(K.b[b]*i/n);const ver=hedef-(v[b]||0);if(ver>0){beceriArt(b,ver);v[b]=(v[b]||0)+ver;kaz.push([`${SKAD(b)} +${ver}`,true]);}}return kaz;}
/* eski “tek seferde oku” da kısmi okumayı hesaba katsın (aynı beceri iki kez verilmesin) */
kitapBitir=function(k){const K=KITAPLAR[k];S.okunan=S.okunan||[];IL()[k]=N(k);payVer(k,true);if(!S.okunan.includes(k)){S.okunan.push(k);if(window.__kt99)window.__kt99.bitti(k);}enerjiYenile(30);return `${K.yazar}, ${K.ad} kitabını bitirdin: ${kitapNot(K)}.`;};
/* kapak */
function kapak(id,buyuk){const K=KITAPLAR[id];const h=hs(id);const R=['#7a1f1f','#1f4a7a','#2f5f2a','#6a3f1a','#4a2a6a','#1f5f5f','#7a5a1a'];const c=R[h%R.length];
 return `<div class="kpk ${buyuk?'b':''}" style="--kc:${c}"><span class="ki">${K.ik||'📕'}</span><b>${esc(K.ad)}</b><small>${esc(K.yazar)}</small></div>`;}
function ilerleme(id){const n=N(id),k=kac(id);return `<span class="kil"><i style="width:${k/n*100}%"></i></span><small>${okundu(id)?'✔ okundu':k?`${k}/${n} okundu`:'okunmadı'}</small>`;}
/* kitaplık ekranı */
function kitaplikHTML(){const L=(S.kitaplar||[]).concat((S.okunan||[]).filter(x=>!(S.kitaplar||[]).includes(x))).filter(x=>KITAPLAR[x]);
 const sira=L.slice().sort((a,b)=>(okundu(a)?1:0)-(okundu(b)?1:0));const n=L.filter(x=>!okundu(x)).length;
 return `<div class="duelfs iknafs sohbetfs ksfs olfs kt170">${kitBg()}<div class="dust"><div class="dad2">📚 Kitaplık</div><span class="iktur">${L.length} kitap · ${n} okunacak</span></div><div class="sfic">
 ${L.length?`<p class="sfinfo">Bir kitaba dokun: özeti ve bölümleri açılır. Her bölüm 1 gün sürer.</p><div class="kraf">${sira.map(id=>`<button class="kbtn ${okundu(id)?'bitti':''}" data-a="krl" data-t="kt170" data-k="ac" data-n="${id}">${kapak(id)}${ilerleme(id)}</button>`).join('')}</div>`:'<p class="sfinfo">📚 Rafların boş. Sahaftan kitap alınca buraya gelir; burada bölüm bölüm okursun.</p>'}
 <div class="chips olsec"><button class="chip exit" data-a="krl" data-t="kt170" data-k="rafkapat">← Odana dön</button></div></div></div>`;}
/* kitap kartı (tam ekran) */
function kitapHTML(){const id=UI.kitap170;const K=KITAPLAR[id];if(!K)return '';const O=ko(id),n=N(id),k=kac(id);const bit=okundu(id);const dis=S.aktif||!evde();
 const bol=O.bol.map(([t],i)=>i<k?`<li class="ok"><button data-a="krl" data-t="kt170" data-k="tekrar" data-n="${i}">✔ ${esc(t)} <small>tekrar oku</small></button></li>`:`<li class="${i===k&&!bit?'sira':''}">${i===k&&!bit?'▶':'·'} ${esc(t)}</li>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs olfs kt170">${kitBg()}<div class="dust"><div class="dad2">📖 ${esc(K.ad)}</div><span class="iktur">${bit?'✔ okundu':`${k}/${n}`}</span></div><div class="sfic">
 <div class="kust">${kapak(id,1)}<div><p class="koz">${esc(O.oz)}</p><p class="kkaz">Kazanç: ${esc(kitapNot(K))}${O.siir?' · 📜 bir şiir':''}</p></div></div>
 <div class="kilb">${ilerleme(id)}</div><ol class="kbol">${bol}</ol>${bit&&O.soz?`<p class="ksoz">💡 “${esc(O.soz)}”</p>`:''}
 <div class="chips olsec">${bit?'':`<button class="chip" data-a="krl" data-t="kt170" data-k="okuac" data-n="${id}" ${dis?'disabled':''}>📖 ${k?'Okumaya devam et':'Okumaya başla'}<small>${evde()?`${k+1}. bölüm · ${sayfalar(id,k).length} sayfa`:'yalnız evinde okunur'}</small></button>`}<button class="chip exit" data-a="krl" data-t="kt170" data-k="kapat">← Kitaplığa dön</button></div></div></div>`;}
/* okuyucu: sayfa sayfa */
function sayfalar(id,ch){const A=(window.__KSAY||{})[id];if(A&&A[ch])return A[ch];const b=ko(id).bol[ch];return b?[b[1]]:['…'];}
function topSayfa(id){let t=0;for(let i=0;i<N(id);i++)t+=sayfalar(id,i).length;return t;}
function okuyucuHTML(){const O=UI.oku170;const id=O&&O.id;const K=KITAPLAR[id];if(!K){UI.oku170=null;return '';}const n=N(id),ch=O.ch,P=sayfalar(id,ch),p=Math.min(O.p,P.length-1);
 let g=0;for(let i=0;i<ch;i++)g+=sayfalar(id,i).length;g+=p+1;const G=topSayfa(id);const okunmus=ch<kac(id);const son=p>=P.length-1;
 const ileri=son?(okunmus?`<button class="chip" data-a="krl" data-t="kt170" data-k="okukapat">← Kitaba dön</button>`:`<button class="chip kbit" data-a="krl" data-t="kt170" data-k="oku" data-n="${id}" ${S.aktif||!evde()?'disabled':''}>✔ Bölümü bitir<small>1 gün · kazançlar kart olarak gelir</small></button>`):`<button class="chip" data-a="krl" data-t="kt170" data-k="sayfa" data-n="1">Sonraki sayfa ▶</button>`;
 return `<div class="duelfs iknafs sohbetfs ksfs olfs kt170 kok">${kitBg()}<div class="dust"><div class="dad2">📖 ${esc(K.ad)}</div><span class="iktur">Sayfa ${g}/${G}</span></div><div class="sfic">
 <div class="ksayfa"><p class="kbb">${ch+1}. bölüm · ${esc(ko(id).bol[ch][0])}</p><p class="kmetin">${esc(P[p])}</p><p class="kno">— ${g} —</p></div>
 <div class="kilb"><span class="kil"><i style="width:${g/G*100}%"></i></span><small>Kitabın ${Math.round(g/G*100)}%’i · bu bölüm ${p+1}/${P.length}</small></div>
 <div class="chips olsec kgez">${p>0?`<button class="chip" data-a="krl" data-t="kt170" data-k="sayfa" data-n="-1">◀ Önceki</button>`:`<button class="chip" data-a="krl" data-t="kt170" data-k="okukapat">← Kitaba dön</button>`}${ileri}</div></div></div>`;}
/* bölüm sonucu kartı */
function sonucHTML(){const R=S.kitapSon170;if(!R)return '';const K=KITAPLAR[R.id];if(!K){S.kitapSon170=null;return '';}
 const chg=(R.kaz||[]).map(([t,i])=>`<span class="kschg iyi">${esc(t)}</span>`).join('');
 return `<div class="duelfs iknafs sohbetfs ksfs olfs kt170">${kitBg()}<div class="dust"><div class="dad2">${R.bitti?'🎓 Kitap bitti':'📖 Bölüm okundu'}</div><span class="iktur">${R.i}/${R.n}</span></div><div class="sfic">
 <div class="kust">${kapak(R.id,1)}<div><p class="kbas">${R.i}. bölüm · ${esc(R.baslik)}</p><p class="koz">${esc(R.ders)}</p></div></div>
 <div class="kilb">${ilerleme(R.id)}</div>${R.bitti?`<p class="kbas">🎓 ${esc(K.ad)} bitti!</p>`:`<p class="note" style="text-align:center">Kitabın ${R.i===R.n?'tamamı':kesir(R.i,R.n)} okundu.</p>`}
 ${R.soz?`<p class="ksoz">💡 Öğrendiğin söz: “${esc(R.soz)}”</p>`:''}${R.siir?`<p class="ksoz">📜 Şiir öğrendin: <b>${esc(R.siir)}</b> · sohbetlerde ve mektuplarda okuyabilirsin</p>`:''}
 ${chg?`<div class="kschgs">${chg}</div>`:''}<button class="go" data-a="krl" data-t="kt170" data-k="tamam">Devam</button></div></div>`;}
function kesir(i,n){const g=(a,b)=>b?g(b,a%b):a;const d=g(i,n);const a=i/d,b=n/d;const ad={2:'yarısı',3:'üçte',4:'dörtte',5:'beşte',6:'altıda'};if(b===2)return 'yarısı';return `${ad[b]||b+'’de'} ${a}’${a===1?'i':a===2?'si':a===3?'ü':a===4?'ü':'i'}`;}
function bolumOku(id){if(!KITAPLAR[id]||okundu(id)||S.aktif||!evde())return;isBaslat({tur:'okubol',gun:1,sure:1.3,kitap:id});}
/* bir bölümü işler, sonucu döndürür (kamp, kuşatma ve han da kullanır: oyun_99_kitap) */
function isle(id){const K=KITAPLAR[id];if(!K||okundu(id))return null;{const O=ko(id),n=N(id);IL()[id]=Math.min(n,(IL()[id]||0)+1);const i=IL()[id];const son=i>=n;
   let kaz=payVer(id,son);const R={id,i,n,baslik:O.bol[i-1][0],ders:O.bol[i-1][1],kaz,bitti:son};enerjiYenile(8);
   if(son){S.okunan=S.okunan||[];if(!S.okunan.includes(id))S.okunan.push(id);enerjiYenile(30);R.soz=O.soz;S.sozler=S.sozler||[];if(O.soz&&!S.sozler.includes(O.soz))S.sozler.push(O.soz);
    if(O.siir){try{S.oz133=S.oz133||{bil:{},des:[],oku:{},din:{},hab:{}};S.oz133.bil=S.oz133.bil||{};if(!S.oz133.bil[O.siir]){S.oz133.bil[O.siir]=1;const e=(window.__eser133||[]).find(x=>x.id===O.siir);R.siir=e?`${e.ad} (${e.sair})`:'yeni bir şiir';kaz.push(['📜 Şiir öğrenildi',true]);}}catch(e){}}
    kaz.push(['💡 Yeni bir söz öğrendin',true]);try{gunlukYaz(`${K.ad} kitabını bitirdin.`);}catch(e){}}
   kazan('bilgi',2);S.kitapSon170=R;if(son&&window.__kt99)window.__kt99.bitti(id);return R;}}
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='okubol'){S.aktif=null;isle(a.kitap);kaydet();render();return;}
 return _b.apply(this,arguments);};
/* ekrana bağla */
const _eo=ekranOyun;ekranOyun=function(){const h=_eo.apply(this,arguments);try{if(S.kitapSon170&&!S.konusma&&!S.aktif)return h+sonucHTML();if(UI.oku170&&!S.konusma&&!S.aktif)return h+okuyucuHTML();if(UI.kitap170&&!S.konusma&&!S.aktif)return h+kitapHTML();if(UI.raf170&&!S.konusma&&!S.aktif&&S.panel==='evim')return h+kitaplikHTML();}catch(e){if(window.console)console.error('kt170',e);}return h;};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='kt170'){
 if(d.k==='raf'){UI.raf170=true;UI.kitap170=null;}else if(d.k==='rafkapat'){UI.raf170=false;UI.kitap170=null;}else if(d.k==='ac')UI.kitap170=d.n;else if(d.k==='kapat')UI.kitap170=null;else if(d.k==='okuac'){const id=d.n;if(evde()&&!okundu(id))UI.oku170={id,ch:kac(id),p:0};}else if(d.k==='tekrar'){UI.oku170={id:UI.kitap170,ch:+d.n,p:0};}else if(d.k==='sayfa'){const O=UI.oku170;if(O){const P=sayfalar(O.id,O.ch);O.p=Math.max(0,Math.min(P.length-1,O.p+(+d.n)));}}else if(d.k==='okukapat'){UI.oku170=null;}else if(d.k==='oku'){UI.oku170=null;bolumOku(d.n);}else if(d.k==='tamam'){const R=S.kitapSon170;S.kitapSon170=null;if(R&&R.bitti)UI.kitap170=R.id;}
 kaydet();render();try{window.scrollTo(0,0);}catch(e){}return true;}
 return _kt.apply(this,arguments);};
/* evdeki odada: kitap düğmeleri yerine tek “Kitaplık” */
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{try{
 if(UI.evSek==='oda'){const L=(S.kitaplar||[]).filter(x=>!okundu(x));h=h.replace(/<button class="chip" data-a="kitapOku"[\s\S]*?<\/button>/g,'').replace(/<p class="note">📚 Okunacak kitabın yok; sahaftan alabilirsin\.<\/p>/,'');
  return h.replace(/(<div class="chips tilegrid">[\s\S]*?)(<\/div>)/,`$1<button class="chip" data-a="krl" data-t="kt170" data-k="raf">📚 Kitaplık<small>${L.length?L.length+' okunacak kitap':(S.okunan||[]).length?'okuduğun kitaplar':'raflar boş'}</small></button>$2`);}}catch(e){}return h;}});
PANEL_ON.push(k=>{if(k!=='evim'){UI.kitap170=null;UI.raf170=false;UI.oku170=null;}});
/* sahaf: evin varsa kitap eve gider, orada okunur */
const _sh=sahafHTML;sahafHTML=function(){let h;const sv=S.kitaplar;let fazla=0;try{if(Array.isArray(sv)){const L=sahafKitaplari(S.sehir);if(S.ev2)S.kitaplar=sv.filter(k=>L.includes(k));else{const B=sv.filter(k=>!L.includes(k)&&!(S.okunan||[]).includes(k));if(B.length>3){fazla=B.length-3;const tut=B.slice(0,3);S.kitaplar=sv.filter(k=>L.includes(k)||tut.includes(k));}}}h=_sh.apply(this,arguments);}finally{S.kitaplar=sv;}if(fazla)h=h.replace(/(<h4>📚 Okunmamış kitapların<\/h4>)/,`$1<p class="note">…ve ${fazla} kitap daha. Bir ev alırsan hepsi kitaplığında durur.</p>`);try{if(S.ev2){h=h.replace(/<button class="mini" data-a="kitapOku" data-k="([a-z0-9_]+)"[^>]*>📖 Oku<\/button>/g,(m,id)=>{const k=kac(id),n=N(id);return `<span class="tag">🏠 kitaplığında${k?` · ${k}/${n}`:''}</span>`;});
  h=h.replace('</p></div>',' Aldığın kitaplar evindeki kitaplığa gider; orada bölüm bölüm okursun.</p></div>');}}catch(e){}return h;};
window.__kt170={KO,kitaplikHTML,bolumOku,kac,N,isle};
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent=`
.kraf{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:4px 0;overflow-y:auto;max-height:calc(100vh - 230px);padding:2px}
.kbtn{background:none;border:0;padding:0;display:flex;flex-direction:column;gap:3px;align-items:stretch;color:inherit;font:inherit}
.kbtn small{font-size:11px;text-align:center;color:#e9dcc0}.kbtn.bitti .kpk{filter:saturate(.55) brightness(.85)}
.kpk{position:relative;aspect-ratio:3/4;border-radius:4px 8px 8px 4px;background:linear-gradient(90deg,rgba(0,0,0,.45) 0 7%,rgba(255,255,255,.08) 7% 9%,transparent 9%),linear-gradient(160deg,var(--kc),#140c06);border:1px solid #c9a24a;box-shadow:2px 3px 6px rgba(0,0,0,.5),inset 0 0 0 3px rgba(201,162,74,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 6px 6px 10px;text-align:center;color:#f5e6c0}
.kpk .ki{font-size:19px}.kpk b{font-size:11px;line-height:1.15;margin-top:3px;max-width:100%;overflow-wrap:anywhere;hyphens:auto}.kpk small{font-size:11px;opacity:.8;margin-top:2px}
.kpk.b{width:96px;flex:0 0 96px}.kpk.b .ki{font-size:28px}.kpk.b b{font-size:13px}
.kil{display:block;height:6px;border-radius:4px;background:rgba(255,255,255,.15);overflow:hidden}.kil i{display:block;height:100%;background:linear-gradient(90deg,#c9a24a,#ffe08a)}
.kt170 .kust{display:flex;gap:10px;align-items:flex-start;background:rgba(0,0,0,.45);border-radius:10px;padding:8px}
.kt170 .koz{margin:0;font-size:13px;line-height:1.4;color:#f2e6cc}.kt170 .kkaz{margin:6px 0 0;font-size:11px;color:#c8d8b8}.kt170 .kbas{margin:0 0 4px;font-weight:700;color:#ffe08a;font-size:13px}
.kt170 .kilb{background:rgba(0,0,0,.4);border-radius:8px;padding:6px 8px;display:flex;flex-direction:column;gap:3px;font-size:13px;color:#e9dcc0}
.kt170 .kbol{margin:0;padding:6px 10px 6px 12px;list-style:none;background:rgba(0,0,0,.4);border-radius:8px;font-size:13px;color:#cbbd9c;line-height:1.55}.kt170 .kbol li.ok{color:#9fe09a}.kt170 .kbol li.sira{color:#ffe08a;font-weight:700}
.kt170 .kbol button{background:none;border:0;color:#9fe09a;font:inherit;padding:0;text-align:left}.kt170 .kbol button small{color:#c8b88a;font-size:11px;margin-left:4px}
.kok .ksayfa{flex:0 1 auto;min-height:52vh;overflow-y:auto;background:linear-gradient(#f4e8cc,#e9d9b2);color:#3a2812;border-radius:6px;padding:14px 16px 10px;box-shadow:inset 0 0 30px rgba(120,80,30,.35),0 3px 10px rgba(0,0,0,.5);border:1px solid #b8955a}
.kok .kbb{margin:0 0 8px;font-weight:700;font-size:13px;color:#7a2e1c;text-align:center;letter-spacing:.3px}.kok .kmetin{margin:0;font-size:17px;line-height:1.72;text-align:justify;font-family:Georgia,'Times New Roman',serif}.kok .kno{margin:8px 0 0;text-align:center;font-size:11px;color:#8a6a3a}
.kok .kgez{grid-template-columns:1fr 1fr!important}.kok .kbit{border-color:#ffe08a!important}
.kt170 .ksoz{margin:0;background:rgba(60,40,10,.7);border:1px solid #c9a24a;border-radius:8px;padding:7px 9px;font-size:13px;color:#ffe9b0;text-align:center}
`;document.head.appendChild(st);}}catch(e){}
})();

/* ===== 170b: KİTAP SAYFALARI · her kitabın geniş özeti (bölüm bölüm, 6 sayfa civarı); okuyucuda sayfa sayfa okunur ===== */
window.__KSAY={
vegetius:[
 ['Vegetius bu kitabı Roma’nın en parlak günleri çoktan geride kalmışken yazdı. Ona göre Roma dünyayı kalabalık ordularla değil, iyi seçilmiş ve iyi eğitilmiş askerlerle almıştı. Bu yüzden ilk iş askerin kendisidir: şehrin tembel kalabalığı yerine tarlada çalışan, güneşe ve soğuğa alışkın köylü gençleri seçilmelidir.',
  'Asker adayına bakarken gözüne, boynuna, göğsüne ve bacaklarına bakılır; uzun boydan çok sağlam yapı aranır. Demirci, marangoz, avcı gibi ağır işe alışkın olanlar iyi asker olur. Seçilen genç hemen savaşa sürülmez; önce yeminle orduya bağlanır, adı deftere yazılır ve bir süre sınanır. Vegetius’a göre seçimi kötü yapılmış bir ordu, ne kadar iyi komuta edilirse edilsin sonunda dağılır.'],
 ['Talim her gün yapılır. Askerler tam teçhizatla saatte belirli bir mesafeyi yürümeyi, nehirleri yüzerek geçmeyi, hendek kazmayı öğrenir. Kazığa karşı kılıç talimi, gerçek kılıçtan iki kat ağır tahta kılıçla yapılır ki savaşta asıl silah hafif gelsin. Okçular ve sapancılar hedefe atış yapar; süvariler atlarına silahlı binip inmeyi tekrar eder. “Barışta ter döken savaşta kan dökmez” sözünün özü budur.'],
 ['Roma ordusu yürüdüğü her gece ordugâh kurar. Yer seçilirken su, odun ve otlak yakında olmalı; ordugâh bir tepeye yaslanmalı, sel basacak bir dereye kurulmamalıdır. Çevresine hendek kazılır, toprak içeri atılıp üstüne sivri kazıklar dikilir.',
  'Nöbetçiler gece dörde bölünmüş vardiyalarla bekler; parola her akşam değişir. Ordugâhın kapıları dört yöne açılır, sokakları düzgündür; her birlik yerini bilir. Böyle bir düzen hem baskını önler hem de ordunun moralini korur. Vegetius, düşmanların çoğunun Romalıları meydanda değil, ordugâhı terk edip dağınık hâlde yakaladıklarında yendiğini hatırlatır.'],
 ['Meydan savaşı son çaredir. İyi komutan önce düşmanını açlıkla, baskınla ve korkuyla yıpratır; savaşa ancak üstün olduğunda girer. Rüzgârı ve güneşi arkasına almalı, düşmanı yokuş yukarı savaşmaya zorlamalıdır. Ordunun en güçlü birlikleri kanatlara, en sağlam piyade merkeze yerleştirilir; yedekte her zaman taze bir birlik tutulur. Kitap ünlü sözüyle biter gibi akılda kalır: barış isteyen, savaşa hazırlansın.']],
makyavel:[
 ['Machiavelli bu kitabı bir Floransa bahçesinde geçen sohbet olarak yazdı. Konuşan, tecrübeli komutan Fabrizio Colonna’dır. İtalya şehirleri savaşlarını parayla tuttukları askerlere gördürüyordu ve bu askerler savaşmaktan çok savaşı uzatmaktan kazanç sağlıyordu. Colonna’ya göre paralı asker, parası bittiği gün ya kaçar ya da efendisine döner.',
  'Çözüm, yurttaşlardan kurulan bir ordudur: barışta kendi işinde çalışan, savaşta ülkesi için silaha sarılan adamlar. Böyle bir ordu ucuzdur, sadıktır ve yenildiğinde bile dağılmaz; çünkü korudukları kendi evleridir.'],
 ['Colonna’ya göre zamanının ordularının en büyük hatası süvariye fazla güvenmekti. Zırhlı şövalye heybetlidir ama dar arazide, bataklıkta ya da sık bir mızrak duvarının karşısında işe yaramaz. Savaşı kazanan, düzenini bozmayan piyadedir. İsviçrelilerin uzun mızraklarıyla Almanların kalkan-kılıç ustalığını birleştiren bir piyade, her süvariyi durdurabilir.'],
 ['Ordu üç sıra hâlinde dizilir. Önce hafif birlikler düşmanı oklar ve mızraklarla taciz eder; sonra asıl piyade çarpışır. Ön sıra yorulunca açılır, arkadaki taze sıra öne geçer. Roma lejyonlarından alınan bu usul, uzun bir günde savaşın sonunu belirler: kim daha taze kalırsa o kazanır.'],
 ['Kitap yazıldığında toplar ve tüfekler savaş alanını değiştirmeye başlamıştı. Colonna onlardan korkmaz: topun ilk ateşi korkutucudur ama ağırdır, yavaş doldurulur. Düzenini koruyan, topçuya hızla yaklaşan ya da araziden yararlanıp gizlenen bir ordu, ilk yaylım ateşinden sonra yine ayaktadır. Asıl tehlike, silahın kendisi değil, askerin paniğidir.'],
 ['Son bölüm komutana ayrılmıştır. İyi komutan planını kimseye söylemez; düşmanın aklını okur, onun alışkanlıklarını kullanır. Askerlerini tanır, onlarla aynı ekmeği yer; ödülü ve cezayı adaletle dağıtır. Colonna, İtalya’nın kurtuluşunun eski Romalıların erdemini yeniden öğrenmekte olduğunu söyleyerek sözünü bitirir.']],
taktika:[
 ['Bizans imparatoru Bilge Leon bu kitabı generallerine bir kılavuz olsun diye yazdı. İlk öğüdü şudur: düşmanını tanı. Her kavmin savaşı başkadır. Bozkırın atlı göçebeleri kaçar gibi yapıp aniden döner ve ok yağdırır; onlara karşı ordu dağılmamalı, peşlerine düşülmemelidir.',
  'Frenk şövalyeleri cesurdur ama sabırsızdır; ilk hücumları korkunçtur, uzun savaşta ise disiplinleri bozulur. Onlarla hemen çarpışmak yerine beklemek, erzaklarını tüketmek gerekir. Araplar ise baskın ve yağmayla gelir; geçitleri tutmak ve dönüş yollarında pusu kurmak onları durdurur.'],
 ['Bizans ordusunun gücü süvarisidir. Atlı okçular düşmanı uzaktan yıpratır, ağır zırhlı katafraktlar ise sarsılan saflara son darbeyi vurur. Bu iki birlik ayrı ayrı değil, birlikte kullanılmalıdır: biri düşmanın düzenini bozar, öbürü bozulan düzeni dağıtır. Süvari her zaman iki hat hâlinde dizilir; ikinci hat birinci geri çekilirse onu karşılar.'],
 ['Kale kuşatmasında acele zararlıdır. Önce kale çevrelenir, su yolları ve erzak kesilir. Duvarların zayıf yeri aranır; lağımcılar toprağın altından ilerler, mancınıklar surları döver. Kuşatılanlara teslim olurlarsa canlarının bağışlanacağı söylenir; umudu olan düşman daha kolay teslim olur.',
  'Kendi kalesini savunan komutan ise önceden erzak ve su depolar, kapıları güçlendirir ve halkı çalıştırır. Kuşatma sabır savaşıdır; çoğu zaman önce sabrı tükenen kaybeder.'],
 ['Kitabın en çok anılan düzenlerinden biri hilâldir. Ordunun merkezi geri çekilir, kanatları ise ileride kalır. Düşman merkezin zayıfladığını sanıp içeri dalınca iki kanat kapanır ve düşman kuşatılır. Bu oyun için disiplinli bir merkez gerekir; geri çekilme bir kaçışa dönerse tuzak kuran tuzağa düşer. Leon’a göre savaşta kurnazlık, kılıçtan çok can kurtarır.']],
iskender:[
 ['Ahmedî’nin İskendernâme’si bir tarih kitabı değil, manzum bir hikâyedir. İskender genç yaşta Makedonya tahtına çıkar. Hocası filozof Aristo’dur; ona yalnız savaşı değil, yıldızları, bitkileri, ahlakı ve adaleti de öğretir. Ahmedî’ye göre İskender’i büyük yapan şey, kılıcını bilgiyle birlikte taşımasıdır.',
  'Tahta çıkan İskender önce kendi ülkesinde düzeni kurar, isyancıları yatıştırır ve ordusunu toplar. Danışmanlarına kulak verir ama son kararı kendisi verir. Şair burada sık sık durup okuyucuya öğüt verir: hükümdar adil olmazsa ordusu ne kadar büyük olursa olsun ayakta kalamaz.'],
 ['İskender doğuya, büyük Pers hükümdarı Dara’nın üzerine yürür. İki ordu karşılaşır ve Dara yenilir. Ama hikâyenin en güzel yeri zaferden sonra gelir: Dara kendi adamlarının ihanetiyle yaralanır ve İskender onu ölüm döşeğinde bulur. Düşmanının başını dizine alır, son isteklerini dinler.',
  'İskender, Dara’nın ailesine ve halkına merhametle davranır. Böylece yalnız toprağı değil, gönülleri de fetheder. Şair, kılıçla alınan ülkenin ancak adaletle tutulabileceğini anlatır; zulümle tutulan memleket ilk fırsatta elden çıkar.'],
 ['Hikâyenin sonunda İskender dünyanın dört bir yanını dolaşmış, karanlıklar ülkesine kadar gitmiştir. Orada ölümsüzlük veren âb-ı hayatı, yani hayat suyunu arar. Yanındaki Hızır suyu bulur ve içer; İskender ise kaynağı kaçırır.',
  'Dünyanın en büyük hükümdarı da ölümlüdür. İskender ölürken tabutundan elinin dışarıda bırakılmasını ister; herkes görsün ki cihanı alan kişi de bu dünyadan eli boş gider. Ahmedî’nin son öğüdü budur: kalıcı olan mal ve mülk değil, iyi addır.']],
tevarih:[
 ['Âşıkpaşazâde, Osmanlı’nın ilk yüzyıllarını hem okuduklarından hem de ihtiyarlardan dinlediklerinden derledi. Hikâye Söğüt’te başlar. Osman Bey küçük bir uç beyidir; komşuları Bizans tekfurlarıdır. Rivayete göre Şeyh Edebali’nin evinde bir gece rüya görür: Şeyhin göğsünden çıkan bir ay onun göğsüne girer, belinden bir ağaç biter ve gölgesi dünyayı kaplar.',
  'Edebali rüyayı yorumlar: soyu büyük bir devlet kuracaktır. Osman Bey adaletiyle tanınır; pazara gelen gayrimüslimlere bile haksızlık yapılmasına izin vermez. Bu adalet, sınırdaki köylüleri ve yiğitleri onun yanına toplar.'],
 ['Orhan Bey uzun bir kuşatmadan sonra Bursa’yı alır ve onu başkent yapar. Orada ilk medreseler, imaretler ve hanlar kurulur. Kardeşi Alâeddin’in devlet işlerini düzenlediği anlatılır. Ardından Orhan’ın oğlu Süleyman Paşa, gece sallarla Çanakkale Boğazı’nı geçer ve Rumeli’de ilk kaleleri alır. Anadolu’dan gelen göçerler bu topraklara yerleşir ve Rumeli yurt olur.'],
 ['Yıldırım Bayezid hızlı seferleriyle devleti büyütür; ama 1402’de Ankara’da Timur’a yenilir ve esir düşer. Ardından gelen yıllar Fetret Devri’dir: Bayezid’in oğulları birbirleriyle taht kavgasına girer. Şehirler el değiştirir, beylikler yeniden bağımsızlığını ilan eder.',
  'Âşıkpaşazâde bu yılları acıyla anlatır. Sonunda Çelebi Mehmed kardeşlerini yenerek devleti yeniden birleştirir. Yazarın dersi açıktır: hanedan birlik olduğu sürece devlet büyür; kardeş kardeşe düştüğünde düşman kapıya dayanır.'],
 ['1453 baharında genç Sultan Mehmed İstanbul’u kuşatır. Dev toplar surları döver; donanma Haliç’e giremeyince gemiler karadan, yağlanmış kızaklar üzerinden Haliç’e indirilir. Elli üç günlük kuşatmanın sonunda şehir alınır. Fatih şehri yeniden imar eder, halkı geri çağırır, farklı dinlerden insanlara yer açar. Âşıkpaşazâde için bu, Osman’ın rüyasının gerçekleşmesidir.']],
kabus:[
 ['Kâbusnâme’yi İran’daki Ziyârî hükümdarı Keykâvus, yaşlılığında oğlu Gîlânşah’a öğüt olsun diye yazdı. Kitap otuzdan fazla bölümde hayatın her alanına dokunur. İlk öğütlerden biri söz üzerinedir: az konuş, yerinde konuş. Söz ağızdan çıkmadıkça senin esirindir; çıktıktan sonra sen onun esiri olursun.',
  'Bilmediğin şeyi bilir gibi konuşma; bildiğini de her yerde söyleme. Büyüklerin yanında dinlemeyi bil. Yalan söyleme, çünkü yalancının doğrusu da inanılmaz olur. Gerektiğinde susmak, akıllı adamın en sağlam kalesidir.'],
 ['Keykâvus dostluğa geniş yer ayırır. Dost seçerken acele etme; dostunun dostu ol ama düşmanının dostuna sırrını verme. Dostlarını ara sıra yokla, yoksa dostluk küser. Düşmanın ne kadar küçük görünürse görünsün onu küçümseme: küçük bir kıvılcım koca bir ormanı yakar.',
  'Hizmetkârına iyi davran; çünkü onun dili senin şerefini dışarıya taşır. Öfkeliyken karar verme, öfken geçince verdiğin karara pişman olabilirsin. Kavgaya girersen sonunu düşünerek gir; kazandığın kavga bile sana düşman bırakır.'],
 ['Misafir ağırlamak bir hükümdarın da sıradan bir adamın da yüzünü ak eder. Misafiri kapıda karşıla, en iyi yere oturt, ne yediğini gözetle ama bunu belli etme. Sofrada önce kendin yeme; konuğun doyduğunu görmeden kalkma.',
  'Kitabın son bölümleri ticaretten hekimliğe, ziraattan şairliğe kadar meslekleri anlatır ve her birinin inceliklerini öğretir. Keykâvus oğluna şöyle seslenir: hangi işi yaparsan yap, o işin en iyisi olmaya çalış; çünkü insanın değeri yaptığı işin değeridir.']],
siyasetname:[
 ['Nizâmülmülk, Selçuklu sultanı Melikşah’ın veziriydi. Sultan, devletin nasıl daha iyi yönetileceğini sorunca bu kitabı yazdı. İlk konu adalettir. Hükümdar haftada en az iki gün mezalim divanı kurmalı, halkın şikâyetlerini aracı olmadan kendisi dinlemelidir.',
  'Çünkü memurlar zulmettiğinde halk sesini sultana duyuramazsa, hükümdar her şeyin yolunda olduğunu sanır. Nizâmülmülk eski İran hükümdarlarından örnekler verir: biri sarayına bir zincir astırmış, haksızlığa uğrayan zinciri çekince hükümdar bizzat çıkıp dinlermiş.'],
 ['Hükümdarın gözü ve kulağı haber alma teşkilatıdır. Ülkenin her köşesinde tüccar, derviş, yolcu kılığında gizli haberciler bulunmalı; valilerin, kadıların ve komutanların ne yaptığı saraya ulaşmalıdır. Habersiz hükümdar, karanlıkta yürüyen bir adama benzer.'],
 ['İşler ehline verilmelidir. Bir kişiye birden fazla görev verilmez; çünkü iki işi bir arada yürüten, ikisini de yarım yapar. Kökü ve ahlakı bilinmeyen kişiler yüksek makamlara getirilmemelidir. Rüşvet devletin damarlarını çürütür; rüşvet alan bir kadı, adaleti satmış olur.',
  'Nizâmülmülk, sultanın çevresindeki dalkavuklara karşı da uyarır. Hükümdara hep hoş şeyler söyleyenler, onu felakete sürükler. Doğruyu söyleyen danışman, acı ilaç gibidir: tatsızdır ama iyileştirir.'],
 ['Ordu devletin kılıcıdır; ama kılıcın da bir bedeli vardır. Askerin ulufesi zamanında ve eksiksiz verilmelidir; maaşını alamayan asker halkı yağmalar ya da efendisine döner. Ordu tek bir kavimden kurulmamalı; farklı kavimlerden askerler birbirini dengeler. Kitap, devletin küfürle bile yaşayabileceğini ama zulümle yaşayamayacağını söyleyen sözüyle hatırlanır.']],
kutadgu:[
 ['Kutadgu Bilig, Yusuf Has Hâcib’in 1070 yılı civarında Karahanlı hükümdarına sunduğu uzun bir Türkçe manzumedir. Adı “mutluluk veren bilgi” demektir. Kitapta dört kişi konuşur ve her biri bir değeri temsil eder. Hükümdar Kün Togdı adaleti temsil eder: o, güneş gibi herkese eşit ışık vermelidir.',
  'Kün Togdı’nın sarayında bir terazi vardır; bu terazi zengine de yoksula da aynı ağırlıkla tartar. Hükümdarın kanunu, kendi akrabasına bile ayrıcalık tanımaz. Yusuf’a göre adaletin olmadığı yerde ne bereket kalır ne huzur.'],
 ['Ay Toldı, hükümdarın ilk veziridir ve talihi, devleti temsil eder. Talih ay gibidir: dolar, sonra azalır. Bugün yüksekte olan yarın düşebilir. Ay Toldı ölmeden önce oğluna, talihe güvenmemesini, akla ve çalışkanlığa dayanmasını öğütler.'],
 ['Ay Toldı’nın oğlu Ögdülmiş aklı temsil eder ve babasının yerine vezir olur. Akıllı insan sözünü ölçer, işini sonunu düşünerek yapar. Ögdülmiş hükümdara beylerin, askerlerin, kâtiplerin, tüccarların, çiftçilerin nasıl olması gerektiğini anlatır; her sınıfın kendi işinde dürüst olması devleti ayakta tutar.',
  'Bilgi insanın süsüdür; bilgisiz kişi gözü açık bir kör gibidir. Dil insanın hem dostu hem düşmanıdır: doğru kullanılırsa başı yüceltir, yanlış kullanılırsa başı keser.'],
 ['Dördüncü kişi Odgurmış’tır; dünyadan elini çekmiş bir dervişi, yani kanaati temsil eder. Hükümdar onu saraya çağırır ama Odgurmış dünya işlerine karışmak istemez. Ögdülmiş ile aralarındaki konuşmalar, dünya işi ile ahiret işi arasındaki dengeyi arar. Sonunda kitap, iyi bir hükümdarın hem dünyayı düzene sokması hem de gönlünü dünyaya kaptırmaması gerektiğini söyler.']],
mukaddime:[
 ['İbn Haldun, Kuzey Afrika’da yazdığı büyük tarihinin girişine bu bölümü koydu; ama giriş, asıl tarihten daha ünlü oldu. İlk konu coğrafyadır. Ona göre insanların huyu, yaşadıkları iklimden ve geçim yollarından etkilenir. Sıcak ve verimli ovalarda yaşayanlar rahata alışır; çölün sert şartlarında yaşayanlar ise dayanıklı, cesur ve birbirine bağlı olur.'],
 ['İbn Haldun’un en ünlü kavramı asabiyettir: bir grubun üyelerini birbirine bağlayan dayanışma ve aidiyet duygusu. Çöldeki kabileler akrabalık ve ortak tehlike yüzünden güçlü bir asabiyete sahiptir. Devletleri kuran da bu güçtür. Dağınık ve birbirine bağlı olmayan kalabalıklar, küçük ama birlik olmuş bir grubun karşısında dayanamaz.'],
 ['Devlet de insan gibidir: doğar, büyür, yaşlanır ve ölür. Kurucu kuşak sert ve birliktir. İkinci kuşak kurulan düzeni korur ama artık lükse alışmaya başlar. Üçüncü kuşak dayanışmayı unutur, saray hayatına gömülür. Dördüncü kuşakta devlet, dışarıdan gelen yeni ve birlik olmuş bir topluluğa yenik düşer. İbn Haldun, bir hanedanın ömrünün çoğu zaman yüz yirmi yılı geçmediğini söyler.'],
 ['Ekonomi üzerine söyledikleri şaşırtıcı derecede yenidir. Devletin başında vergiler azdır ve halk üretmeye isteklidir; ticaret artar, toplam vergi geliri de büyür. Devlet yaşlandıkça masrafları artar, vergileri ağırlaştırır. Ağır vergi altında halk üretmekten vazgeçer, tüccar kaçar; sonunda hazineye giren para azalır. Devletin kendisinin ticarete girmesi de piyasayı öldürür.'],
 ['Zanaatler ancak kalabalık ve bolluk içindeki şehirlerde gelişir. Basit ihtiyaçlar karşılandıktan sonra insanlar ince işlere, güzel binalara, süslü kumaşlara yönelir. Bu yüzden büyük şehirler, aynı zamanda sanatın ve zanaatin merkezidir. Şehir küçülüp fakirleştiğinde önce bu ince zanaatler kaybolur.'],
 ['Son bölümler bilimlere ayrılmıştır. İbn Haldun bilgiyi naklî (aktarılan) ve aklî (akılla bulunan) diye ikiye ayırır. Bilginin yaşaması için öğretilmesi gerekir; hocalar, kitaplar ve öğrenciler bir milletin asıl hazinesidir. Zulüm ve kargaşa geldiğinde ilk kaçan âlimlerdir; ve bir şehirden âlimler gidince orada bayındırlık da biter.']],
bahriye:[
 ['Pîrî Reis, amcası Kemal Reis’le yıllarca Akdeniz’de dolaştıktan sonra bu kitabı yazdı ve Kanuni’ye sundu. Önsözde denizciliğin temellerini anlatır. Pusulanın iğnesi kuzeyi gösterir; ama gemici yalnız ona güvenmez. Geceleri Kutup Yıldızı’na bakar, gündüz güneşin yüksekliğini ölçer.',
  'Rüzgârın yönü on altı ayrı adla bilinir. Denizci kıyının şeklini, dağların görünüşünü ve suyun rengini ezberler; çünkü sığlık yaklaşınca suyun rengi değişir. Pîrî Reis, kitabını gemicilerin yanlarında taşıyabileceği bir rehber olarak tasarlamıştır.'],
 ['Kitabın büyük kısmı kıyıları tek tek anlatır. Ege adalarının her biri için ayrı harita vardır: hangi koyda tatlı su bulunur, hangi burnun önünde kaya vardır, korsanlar nerede saklanır. Bazı adaların limanları kuzey rüzgârına kapalıdır, bazıları açık; kılavuzsuz giren gemi kayaya oturabilir.'],
 ['Akdeniz’in rüzgârları mevsimlere göre değişir. Poyraz kuzeydoğudan sert eser, lodos güneybatıdan dalga getirir, karayel kış fırtınalarının habercisidir. Yaz aylarında meltem düzenlidir ve uzun yolculuğa uygundur. Kışın açık denize çıkmak ölüme davetiyedir; tecrübeli reis, gemisini kasımdan önce limana çeker.'],
 ['İyi bir liman üç şey ister: rüzgâra karşı korunak, tatlı su ve odun. Pîrî Reis Venedik’in lagününü, Cenova’nın limanını, Mısır’ın İskenderiye’sini ve Kuzey Afrika kıyısındaki korsan limanlarını tarif eder. Her limanın girişindeki derinliği, demir atılacak yeri ve oradaki halkın denizcilere nasıl davrandığını yazar.'],
 ['Pîrî Reis, kitabında Portekizlilerin Hint Okyanusu’na açılmasından ve Kolomb’un batıda bulduğu yeni kıyılardan da söz eder. Kendi çizdiği ünlü dünya haritasında bu yeni topraklar görünür. Ona göre denizciliğin geleceği okyanustadır; dünya, Akdeniz’den bakınca sanıldığından çok daha büyüktür.']],
pacioli:[
 ['Luca Pacioli, Venedik’te 1494’te basılan bu büyük kitabı tüccarlar ve öğrenciler için yazdı. İlk bölümler aritmetiğe ayrılmıştır. Hint-Arap rakamlarıyla toplama, çıkarma, çarpma ve bölme yapılır; Roma rakamlarıyla bu işler çok zordur. Pacioli kesirleri, oranları ve “üçler kuralı”nı öğretir.',
  'Üçler kuralıyla tüccar, bir malın bir miktarının fiyatını bilince başka bir miktarın fiyatını hesaplar. Kumaşın arşını, şarabın fıçısı, baharatın okkası farklı şehirlerde farklıdır; ölçü çevirmeyi bilmeyen, pazarlıkta hep kaybeder.'],
 ['Kitabın en ünlü kısmı çift kayıtlı muhasebedir. Tüccar üç defter tutar: günlük not defteri, yevmiye ve büyük defter. Her işlem iki yere yazılır: bir hesabın borcuna, bir başka hesabın alacağına. Kasadan çıkan para kasanın alacağına, aldığı mal ise malın borcuna yazılır. Böylece iki taraf her zaman eşit olmalıdır.'],
 ['Pacioli ortaklıkları da anlatır. Kâr, ortakların koyduğu sermaye ve sürenin oranında bölüşülür. Faiz, kur farkı ve borç hesapları ayrıntılı örneklerle verilir. Kitapta oyunlar, bilmeceler ve hesap hileleri de vardır; Pacioli öğrencinin sıkılmadan öğrenmesini ister.'],
 ['Defter her gün düzenli tutulmalı, her yılın sonunda kapatılıp yeni yıla aktarılmalıdır. İki tarafın toplamı eşit değilse bir yerde hata vardır ve hata bulunmadan uyunmamalıdır. Pacioli’ye göre iyi bir tüccarın üç şeyi olmalıdır: yeterli sermaye, iyi bir hesap ustalığı ve düzenli bir defter. Düzenli defter, tüccarın ikinci kasasıdır.']],
furusiyye:[
 ['Furûsiyye, Memlûk süvarilerinin yetişme yoluydu: binicilik, at bakımı, mızrak, kılıç ve ok sanatı. Risale önce atı anlatır. İyi bir savaş atının göğsü geniş, bacakları kuru ve sağlam, toynakları sert, gözleri canlı olmalıdır. Arap atı hızlı ve dayanıklıdır; ağır zırhlı süvari için daha iri atlar seçilir.',
  'Atın bakımı süvarinin ilk görevidir. At sabah ve akşam sulanır, arpası ölçülü verilir, yorgunken soğuk su içirilmez. Toynakları her gün temizlenir. Hastalanan atın belirtileri ve tedavisi uzun uzun anlatılır; atını kaybeden süvari, savaşta kendini de kaybeder.'],
 ['Binicilikte denge bacaklardan gelir. Süvari dizleriyle atı yönetir, elleri silah için boş kalır. Talim, önce eyersiz binmeyle başlar. Ardından süvari tam koşudayken eğilip yerden bir nesne almayı, atın üzerinde dönüp arkaya bakmayı ve atı tek bir dokunuşla durdurmayı öğrenir.'],
 ['Mızrak, süvarinin en önemli silahıdır. Risale mızrağın onlarca tutuşunu ve hamlesini sayar. Hücumda mızrak koltuk altına sıkıştırılır ve gücü atın hızından alır. Hedef düşmanın göğsü değil, kalkanının kenarı ya da zırhının açık yeridir. Mızrak oyunları meydanda halka karşı gösteri olarak da yapılır.',
  'Kılıç, mızrak kırıldıktan sonra kullanılır. Atlı kılıç darbesi yukarıdan aşağıya iner; süvari yayaya karşı yüksekliğinden yararlanır.'],
 ['Atlı okçuluk furûsiyyenin en zor sanatıdır. Okçu dörtnala giderken ok atar; okun bırakılacağı an, atın dört ayağının da yerden kesildiği andır, çünkü o an at sarsılmaz. Usta okçu ileri, yana ve geri dönerek ok atabilir. Risale, atını tanıyan ve ona güvenen süvarinin savaşın yarısını kazanmış olduğunu söyler.']],
prens:[
 ['Machiavelli bu kısa kitabı Floransa’nın hükümdarı Lorenzo de’ Medici’ye sundu. İlk bölümler ülkelerin nasıl ele geçirildiğini anlatır: miras yoluyla, kılıçla, talihle ya da başkasının yardımıyla. Miras alınan ülkeyi korumak kolaydır. Yeni alınan bir ülke ise zordur; çünkü eski düzenden kazanç sağlayanlar düşman olur, yeni düzenden umanlar ise yarım yürekle destek verir.',
  'Yeni ülkeyi tutmanın en iyi yolu, hükümdarın oraya gidip yerleşmesi ya da oraya kendi halkından insanlar yerleştirmesidir. Uzaktan yönetilen ülke, ilk fırsatta başkaldırır.'],
 ['Kitabın en çok tartışılan sorusu şudur: hükümdar sevilmeli mi, korkulmalı mı? Machiavelli’ye göre ikisi bir arada olursa en iyisidir; ama biri seçilecekse korkulmak daha güvenlidir. Çünkü insanlar sevdikleri kişiyi çıkarları gerektirince kolayca bırakırlar; korktukları kişiye ise ceza korkusuyla bağlı kalırlar. Yine de hükümdar asla nefret edilmemelidir; nefret, en sadık adamı bile isyana iter.'],
 ['Hükümdar hem tilki hem aslan olmalıdır. Aslan tuzaklardan korunamaz, tilki kurtlardan. Tuzakları görmek için tilki, kurtları korkutmak için aslan gerekir. Machiavelli, hükümdarın sözünü tutmasının iyi olduğunu ama devletin çıkarı gerektirdiğinde bu sözün bozulabileceğini açıkça yazar; bu yüzden kitabı yüzyıllardır hem okunmuş hem lanetlenmiştir.',
  'Hükümdar dışarıdan merhametli, dürüst ve dindar görünmelidir. İnsanlar ellerine değil gözlerine göre yargılar; herkes senin göründüğünü görür, pek azı gerçekte ne olduğunu bilir.'],
 ['Son bölümlerde Machiavelli talihi bir nehre benzetir. Durgun zamanlarda set çeken, sel geldiğinde korunur; set çekmeyen, selin önünde sürüklenir. Talih insanın işlerinin yarısını belirler, öbür yarısı ise cesarete ve hazırlığa kalır. Kitap, İtalya’yı yabancıların elinden kurtaracak bir hükümdara yapılan bir çağrıyla biter.']],
anabasis:[
 ['Ksenofon bu kitapta kendi yaşadığı bir yürüyüşü anlatır. Pers prensi Kiros, kardeşi kral II. Artakserkses’in tahtına göz diker ve on bin Yunan paralı askeri tutar. Ordu Anadolu’nun içlerinden Mezopotamya’ya kadar yürür. Kunaksa’da yapılan savaşta Yunanlılar kendi kanatlarında kazanır, ama Kiros öldürülür.',
  'Bir anda on bin asker, düşman bir imparatorluğun ortasında yalnız kalır. Pers komutanı Tissafernes barış görüşmesi bahanesiyle Yunan komutanlarını çağırır ve hepsini öldürtür. Ordu başsız kalmıştır; askerler umutsuzluğa düşer.'],
 ['O gece genç Atinalı Ksenofon uyuyamaz ve askerleri toplar. Yeni komutanlar seçilir, düzen yeniden kurulur. Ordu kare biçiminde yürür: ortada yük ve yaralılar, dört yanda askerler. Öncü birlik yolu açar, artçı birlik takip eden düşmanı uzak tutar. Okçu ve sapancı eksikliği, ganimet atlarıyla küçük bir süvari birliği kurularak giderilir.'],
 ['Ordu kuzeye, Kürt dağlarından ve Ermeni yaylalarından geçer. Yerli kavimler geçitleri tutar, kayalar yuvarlar. Kış bastırınca askerler diz boyu karda yürür; bazıları soğuktan gözlerini ve parmaklarını kaybeder. Köylerde yeraltı evlerine sığınırlar, orada buğday, arpa ve bira bulurlar.',
  'Ksenofon her zorlukta askerlerle konuşur, onları cesaretlendirir, kendisi de yük taşır. Ona göre ordu, komutanın da kendileriyle aynı yükü taşıdığını gördüğünde dağılmaz.'],
 ['Aylar süren yürüyüşün sonunda öncüler bir dağın tepesinde bağırmaya başlar. Arkadakiler düşman sanıp koşar; sonra sesi duyarlar: “Thalatta! Thalatta!”, yani “Deniz! Deniz!” Karşılarında Karadeniz vardır. Askerler ağlayarak birbirine sarılır ve taşlardan bir höyük yaparlar. Ordu kıyı boyunca Trabzon’a iner; uzun yürüyüş, düzenini koruyan bir ordunun düşman ülkesinde bile yolunu bulabileceğini gösterir.']],
stratagemata:[
 ['Romalı Frontinus, devlette yüksek görevlerde bulunmuş bir askerdi. Bu kitapta Yunan ve Romalı komutanların savaşta kullandığı hileleri, konularına göre topladı. İlk bölüm planı gizlemeyi anlatır. Büyük komutanlar ordunun nereye gideceğini askerlere bile söylemez; çünkü bilen askerden düşmanın casusu da öğrenir.',
  'Bir komutan, ordusunun önüne sahte bir yol açtırır ve gece başka yoldan yürür. Bir başkası, kampında çok sayıda ateş yaktırarak ordusunu kalabalık gösterir; ya da tersine ateşleri azaltarak ordunun çekildiğini sandırır. Düşmanın bildiğini sandığı şey, onun en büyük zayıflığıdır.'],
 ['Pusu, kalabalık bir düşmanı yenmenin en eski yoludur. Hannibal, Trasimene Gölü kıyısında sisli bir sabah Roma ordusunu dar bir yolda yakalamıştı: bir yanda göl, bir yanda tepeler vardı ve Romalılar düzen kuramadan bozuldu. Frontinus’a göre dar vadide, ormanda ya da nehir geçidinde sayı üstünlüğü önemini yitirir.'],
 ['Sahte kaçış, iyi eğitilmiş bir orduyla yapılabilecek bir oyundur. Askerler bozulmuş gibi geri çekilir; düşman zafer sandığı şeyin peşine düşünce düzenini kaybeder. Tam o anda gizlenmiş birlikler saldırır ve kaçanlar geri döner. Bu hile için askerlerin geri çekilmenin bir oyun olduğunu bilmesi ve paniğe kapılmaması gerekir.'],
 ['Son bölüm moral üzerinedir. Komutanlar askerlerinin korkusunu yenmek için türlü yollar bulmuştur: kehanetleri lehlerine yorumlamak, düşman esirlerini zayıf göstermek, geri dönüş yolunu bilerek kapatmak. Frontinus’un örneklerinin ortak dersi şudur: en iyi zafer, kılıç çekmeden ya da en az kanla kazanılandır.']],
kanun:[
 ['İbn Sînâ, El-Kânûn fi’t-Tıb’ı tıbbın bütün bilgisini bir araya toplamak için yazdı; kitap Doğu’da da Batı’da da asırlarca okutuldu. İlk konu bedenin yapısıdır. Eski hekimlere göre bedende dört hılt vardır: kan, balgam, sarı safra ve kara safra. Bunlar dengedeyken insan sağlıklıdır; biri artar ya da azalırsa hastalık başlar.'],
 ['Hekim, hastayı önce nabzından tanır. İbn Sînâ nabzın hızını, gücünü, düzenini ve dolgunluğunu ayrı ayrı anlatır. Hızlı ve güçlü nabız ateşi, zayıf ve düzensiz nabız tehlikeyi haber verir. İdrarın rengi ve kokusu da bakılır. Hekim, hastanın uykusunu, iştahını ve ruh hâlini de sormalıdır; çünkü beden ve gönül birbirini etkiler.'],
 ['Savaşta en çok görülen dert yaradır. Yara önce temizlenir, içindeki yabancı cisim çıkarılır; şarap ya da kaynatılıp soğutulmuş su ile yıkanır. Kanayan damar bağlanır ya da dağlanır. Yaranın üstüne temiz bez sarılır ve her gün değiştirilir. Kokuşan, kararan yara bedenin geri kalanını öldürmeden önce kesilmelidir.'],
 ['Ateşli hastalıklarda hekim hastayı serin ve havadar bir odada tutar. Hafif yiyecekler, arpa suyu, sulandırılmış ekşi şerbetler verilir. Ağır yemekler ve et ateşi artırır. Hasta bol su içmeli, dinlenmelidir. İbn Sînâ salgın hastalıkların havadaki bozukluktan ve kalabalıktan yayıldığını, hastaların sağlamlardan ayrı tutulması gerektiğini yazar.'],
 ['Kitabın ikinci büyük kısmı ilaçlardır. Yüzlerce bitkinin, madenin ve hayvansal maddenin özellikleri sayılır: hangisi ısıtır, hangisi soğutur, hangisi kurutur. Afyon ağrıyı keser ama fazlası öldürür; ravent bağırsağı çalıştırır; gül yağı yarayı serinletir. İbn Sînâ’nın uyarısı açıktır: şifa ile zehir arasındaki fark çoğu zaman yalnızca dozdur.'],
 ['En iyi ilaç hastalanmamaktır. İbn Sînâ sağlığı korumak için altı şeyin ölçülü olmasını öğütler: hava, yiyecek ve içecek, uyku ve uyanıklık, hareket ve dinlenme, bedenden çıkanlar ve ruh hâli. Ölçülü yemek, düzenli yürüyüş, temiz su ve sakin bir gönül, çoğu hekimin ilaçlarından daha güçlüdür.']],
retorik:[
 ['Aristoteles retoriği, her konuda ikna etmenin yollarını bulma sanatı olarak tanımlar. Ona göre konuşmacının üç dayanağı vardır. İlki ethostur: konuşanın kişiliği ve güvenilirliği. Dinleyenler, iyi niyetli, bilgili ve dürüst gördükleri kişiye daha kolay inanır.',
  'Bu güven konuşmanın kendisi sırasında da kazanılır. Ölçülü konuşan, karşı tarafı küçümsemeyen, bilmediği yerde bilmediğini söyleyen kişi saygı uyandırır. Dürüst görünmeyen adamın doğru sözü bile şüpheyle dinlenir.'],
 ['İkinci dayanak pathostur: dinleyenin duyguları. Öfkeli bir insan ile sakin bir insan aynı konuda aynı kararı vermez. Aristoteles öfkeyi, korkuyu, acımayı, utancı ve kıskançlığı tek tek inceler: hangi durumlarda doğarlar, kime karşı duyulurlar. Usta konuşmacı dinleyicisinin kalbini tanır ve sözünü ona göre söyler.'],
 ['Üçüncü dayanak logostur: sözün mantığı. İkna için iki araç vardır: örnek ve kısaltılmış akıl yürütme. Örnek, geçmişte olmuş bir olayı göstererek “bu sefer de böyle olur” der. Akıl yürütme ise dinleyenin zaten kabul ettiği bir şeyden yola çıkarak sonuca varır.',
  'Aristoteles, her şeyi kanıtlamaya çalışmanın dinleyeni yoracağını söyler. Dinleyen zaten bildiği adımları duymak istemez; ona yalnızca eksik halkayı göstermek yeterlidir.'],
 ['Son kitap üslup ve düzen üzerinedir. Güzel söz açık olmalıdır; anlaşılmayan süs değersizdir. Benzetme sözü canlandırır ama abartılırsa gülünç olur. Bir konuşma giriş, anlatım, kanıt ve kapanıştan oluşur. Kapanışta dinleyene söylenenler kısaca hatırlatılır ve duygusu harekete geçirilir. Aristoteles’in özü şudur: söz, dinleyenin kalbine ve aklına göre söylenir.']],
paralel:[
 ['Plutarkhos, ünlü Yunanlılarla ünlü Romalıları ikişer ikişer karşılaştırarak yazdı. Amacı tarih anlatmak değil, karakteri göstermekti. En ünlü çiftlerden biri Büyük İskender ile Julius Sezar’dır. İkisi de genç yaşta olağanüstü işler başardı. İskender, babasının atlarından kimsenin binemediği Bukefalos’u, atın kendi gölgesinden korktuğunu fark ederek ehlileştirdi.',
  'Sezar ise gençken korsanlara esir düştüğünde fidyesinin az istendiğine kızmış, serbest kalınca dönüp korsanları yakalamıştı. Plutarkhos’a göre İskender tutkuyla, Sezar ise hesapla yürüdü; ikisinin de sonu, kendi büyüklüklerinin altında kaldı.'],
 ['Perikles Atina’yı en parlak çağına taşıdı; Akropolis’teki tapınakları onun zamanında yapıldı. Sakin, ölçülü konuşan bir önderdi. Romalı Fabius ise Hannibal İtalya’yı çiğnerken meydan savaşından kaçınıp onu yavaş yavaş yıpratan komutandı; halk ona “ağırdan alan” diye alay etti. Ama sabrı Roma’yı kurtardı. Plutarkhos, sabrın da bir silah olduğunu gösterir.'],
 ['Demosthenes ve Cicero, çağlarının en büyük hatipleriydi. Demosthenes kekemeydi; ağzına çakıl taşları koyup deniz kıyısında dalgalara karşı konuşarak sesini güçlendirdi. Cicero, Roma’ya karşı kurulan bir komployu sözleriyle açığa çıkardı. İkisi de sözleriyle yükseldi ve ikisi de sözleri yüzünden kazandıkları düşmanlar tarafından öldürüldü.'],
 ['Themistokles, Pers ordusu Atina’ya yaklaşırken halkı gemilere bindirip Salamis’te büyük bir deniz zaferi kazandı; ama sonra kendi şehri tarafından sürgüne gönderildi. Romalı Camillus da haksızlıkla sürgün edilmişti; Galyalılar Roma’yı yağmalayınca geri çağrıldı ve şehri kurtardı. Plutarkhos, vatanın bazen en çok kendini dışladığı insanlara borçlandığını anlatır.'],
 ['Plutarkhos’a göre insanın değeri en çok küçük şeylerde görünür: bir sözde, bir şakada, sofradaki bir davranışta. Büyük savaşlar çoğu zaman bir insanın gerçek karakterini gizler. Bu yüzden o, kahramanlarının zaferlerinden çok alışkanlıklarını, hatalarını ve son anlarını anlatır. Okuyucu bu hayatlara ayna gibi bakar ve kendi karakterini düzeltmeye çalışır.']]
};

