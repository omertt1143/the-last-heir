/* DEDİKODU VE "BUGÜN OLANLARI ANLAT" (window.__dd99, durum S.dd99; LISTE.md 7 ve 3, 26 Aralık)
   · Olay (o): {id,t tür,c yer,g gün,v:{d düşman,n sen,m karşı,a ad,s şehir},s:{kişi:1 anlatanlar},k:1 küçük olay}. En çok COK olay birden akılda kalır, yenisi eskisini silmez; OMUR gün sonra unutulur.
   · Haber olduğu yerden yürür: varis(o, şehir) = yol günü × HIZ. Uzağa vardıkça sayılar büyür (sis()).
   · Kim söyler: lord (salonda "Konuş"un başında, karşılığı ilişkiyi değiştirir), hancı ve tüccar (söz arasında), mektuplaştığın kişi (yüz yüze ya da mektubunda). Yeni pencere açılmaz. Herkes bir olayı bir kez, bir konuşmada en çok bir olay söyler.
   · Mektupta anlat: gerçekten yaşananlardan seçilir; doğru, büyüterek ya da tersi yazılır. Doğru olmayan söz S.dd99.y'ye yazılır; haber ona varınca yüzüne vurur (yuzune()).
   Haber oraya mektuptan önce varacaksa yalan daha ilk cevapta anlaşılır; kâğıdın altında haberin kaç gün sonra varacağı yazar (haber()).
   Zar yok: sırayı gün, uzaklık ve kişi belirler. Yeni olay türü eklenince T, ANL'ye satırı yazılır; kaydetmek için __dd99.olay(tür, veri). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__dd99||!window.__gd71)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var COK=10,OMUR=120,HIZ=1.1;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0;};
var D=function(){var d=S.dd99=S.dd99||{};d.o=d.o||[];d.y=d.y||[];d.gl=d.gl||{};d.no=d.no||0;return d;};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},cAd=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},KD=function(){return S.cins==='kadin';};

/* ================= OLAYLAR ================= */
function nerde(){return S.sehir&&CITIES[S.sehir]?S.sehir:Object.keys(CITIES)[0];}
/* yolda olan olayın yeri: en yakın şehir */
function yakin(){var p=S.poz218;try{if(!p&&S.aktif&&typeof yolXY==='function')p=yolXY(S.aktif);}catch(e){}if(!p||S.mod==='sehir'&&!S.aktif)return nerde();return Object.keys(CITIES).sort(function(a,b){return Math.hypot(CITIES[a].x-p.x,CITIES[a].y-p.y)-Math.hypot(CITIES[b].x-p.x,CITIES[b].y-p.y);})[0];}
function olay(t,v,kucuk){if(!S||S.ekran!=='oyun'||ogr()||!T[t]&&!ANL[t])return null;var d=D(),c=v&&v.c||yakin();v=Object.assign({},v||{});delete v.c;
  var o={id:++d.no,t:t,c:c,g:S.gun,v:v,s:{}};if(kucuk)o.k=1;d.o.push(o);
  /* yer daralınca önce küçükler, sonra en eskiler düşer; hakkında yalan yazılan kalır */
  while(d.o.length>COK){var L=d.o.filter(function(x){return !d.y.some(function(y){return y.id===x.id;})&&x!==o;});if(!L.length)L=[d.o[0]];L.sort(function(a,b){return (b.k||0)-(a.k||0)||a.g-b.g;});d.o.splice(d.o.indexOf(L[0]),1);}return o;}
var yolG=function(a,b){if(a===b)return 0;try{return gunSayisi(a,b);}catch(e){return 8;}};
function varis(o,c){return o.g+Math.ceil(yolG(o.c,c)*HIZ*(o.k?2:1))+(o.c===c?0:1);}
var duydu=function(o,c){return S.gun>=varis(o,c);};
/* ağızdan ağıza büyüyen sayı */
function sis(o,n,c){n=+n||0;var k=1+Math.min(1.6,yolG(o.c,c)*.06),x=n*k;return x<20?Math.round(x):x<200?Math.round(x/10)*10:Math.round(x/50)*50;}
function yazi(x,o,c,ham){var v=o.v,m=ham?v.m:sis(o,v.m,c),g=S.gun-o.g;return String(x).replace(/\{yer2\}/g,E(cAd(o.c),'de')).replace(/\{yer\}/g,cAd(o.c)).replace(/\{s2\}/g,E(cAd(v.s||o.c),'yi')).replace(/\{s\}/g,cAd(v.s||o.c)).replace(/\{d\}/g,v.d||'düşman').replace(/\{a\}/g,v.a||'biri').replace(/\{n\}/g,v.n==null?'':v.n).replace(/\{m\}/g,m).replace(/\{ben\}/g,S.ad||'yolcu').replace(/\{ne\}/g,g<=2?'daha dün':g<=10?'geçen hafta':g<=40?'geçenlerde':'aylar önce').replace(/^([a-zçğıöşü])/,function(a){return a.toLocaleUpperCase('tr');});}

/* ================= SÖZLER ================= */
/* T[tür] = l: lord sözleri · lc: lorda karşılıklar [söz, ilişki, lordun cevabı] · h: hancı · t: tüccar · k: mektuplaştığın kişi · kc: ona karşılıklar */
var T={
 zafer:{l:['{yer} yolundan gelen bir ulak anlattı: {d} dağılmış, meydanda bir sen kalmışsın.','{d} ile karşılaşmışsın diye duydum. {m} kişi diyorlar. Karşımda oturduğuna göre sonunu biliyorum.','Bu sabah iki kişi seni konuşuyordu, biri {m} dedi, öteki “daha çok” dedi. {d}, değil mi?'],
  lc:[['Askerim iyi dövüştü.',4,'Kendini değil askerini söyleyen beyin askeri çoğalır. Bunu gördüm, denedim.'],['Sayı o kadar değildi.',3,'Değil miydi? Düzelttiğin için sağ ol. Ötekiler büyütür, sen küçülttün.'],['Daha fazlaydılar bile.',-3,'Öyle mi? Ulağım orada ölüleri saymış. Bir dahakine önce ona sor.']],
  h:['{yer} tarafından gelen biri bütün akşam seni anlattı. {m} kişiyi önüne katmışsın. Çorbası soğudu, haberi olmadı.','Şu masadakiler {d} dağılınca olanları konuşuyordu. Sen girince sustular, bak hâlâ bakıyorlar.','Duydum duydum! {d} ha? Bu akşam bir tas fazladan koyuyorum, itiraz yok.'],
  t:['{d} dağılmış diyorlar, senin elinden. {yer} yolu açıldı, malım iki gün erken geldi. Bunu unutmam.','Kervancılar {yer} yolunu artık gündüz vakti geçiyormuş. Sebebini sordum, seni söylediler.'],
  k:['{yer} tarafından gelenler söyledi: {d} ile dövüşmüşsün, {m} kişi varmış. Ben o sayıyı duyunca oturdum. Kazandığını sonra söylediler.','Senin adını çarşıda duydum. {d} dağılmış. Herkes övdü, ben yalnız “yarası var mı” diye sordum.'],
  kc:[['Yaram yok, merak etme.',4,'İyi. Bunu ilk sen söyleseydin keşke, çarşı değil.'],['Korktum aslında.',5,'(Elini uzattı.) Bunu kimseye söylememişsindir. Bana söyledin.'],['Kolaydı.',-2,'Kolay mı? Ben burada iki gece uyumadım.']]},
 don:{l:['{n} kişiyle {m} kişinin karşısına çıkmışsın. Kâtibim rakamların yerini karıştırdı sandım.','{yer} çevresinde olanı üç ayrı kişiden dinledim. Üçü de aynı şeyi söyledi: azdınız, kaçmadınız.','Handa {m} kişi bin olmuş, biri “gökten taş yağdı” demiş. Düzelteyim mi, bırakayım mı?'],
  lc:[['Az olduğumuzu dövüş bitince fark ettik.',4,'(Güldü.) En iyi askerler saymayı bilmeyenlerdir. Bunu babam söylerdi.'],['Düşenlerin adını anlat, beni değil.',5,'Adları var mı sende? Yazdır. Salonda okutacağım.'],['Bin kişiydiler gerçekten.',-3,'Bin. (Pencereye baktı.) Yazık, doğrusu daha güzeldi.']],
  h:['Az adamla {m} kişiyi durdurmuşsun! Bizim ahır çocuğu askerin olmak istiyor, on yaşında. Bir şey de şuna.','Dün gece biri {yer} savaşını anlattı, ağladı da. Senin yanındaymış. Hesabını almadım.'],
  t:['Azdınız, onlar çoktu, yine de siz kazandınız. Ben böyle pazarlığı ömrümde bir kez yaptım, o da yağmur sayesinde.','{yer} savaşından sonra senin adınla mal sattım, “onun ordusuna verdiğim çuval bu” diye. Yalandı. Affet.'],
  k:['{n} kişiyle {m} kişinin karşısında durmuşsun. Herkes “ne cesaret” diyor. Ben “ne akılsızlık” dedim, sonra ağladım.','Az kalmışsın, kaçmamışsın. Bir gün benim için kaçar mısın? Bunu ciddi soruyorum.'],
  kc:[['Senin için kaçarım.',6,'(Uzun baktı.) İşte bunu duymak istiyordum. Kaç. Her seferinde bana kaç.'],['Başka yolum yoktu.',3,'Biliyorum. Bilmek yetmiyor yine de.'],['Kaçmak bana göre değil.',-2,'Peki. O zaman ben alışayım pencereye.']]},
 yenil:{l:['{d} karşısında dağılmışsınız. Meydan boş kalmış, bayrağı bir çoban bulmuş. Hayırdır, ne oldu?','{yer} tarafından kötü haber geldi. Adın geçiyordu. Ben önce senden duymak istedim.','{d} bu yıl iki kat vergi istiyormuş, “{ben} bile önümüzden kaçtı” diye. Doğru mu?'],
  lc:[['Doğru. Yenildim.',4,'Bunu söyleyebilen bir daha aynı yerden yenilmez. Otur, haritayı aç, göster bana.'],['Adamlarımın kalanını kurtardım.',2,'Kalanını. (Başını salladı.) Bunu kaybedenlerin annelerine de böyle söyle.'],['Öyle olmadı, yalan söylemişler.',-5,'Çoban bayrağı bana getirdi. Şu köşede duruyor. Dön, bak.']],
  h:['Otur, otur. {yer} tarafında olanı duydum. Bugün bir şey sorma, ye. Para da sonra.','Şu köşedeki, {d} için “{ben} dayanamadı” dedi. Kapıyı gösterdim ona. Çorbasını da döktüm, kazayla.'],
  t:['{yer} işi kötü bitmiş diyorlar. Olur. Ben üç kez battım, dördüncüde bu dükkânı aldım.','Alacaklıların seni sordu, yenilmişsin ya. “O öder” dedim. Öde de yalancı çıkmayayım.'],
  k:['Yenilmişsin. Bunu bana sen yazmadın, komşunun oğlu anlattı, gülerek. Bir tokat attım ona, elim hâlâ sızlıyor.','{d} seni dağıtmış diyorlar. Umurumda değil. Sağ mısın, onu söyle.'],
  kc:[['Sağım. Gerisi toparlanır.',5,'Toparlanır. Toparlanmasa da otururuz öyle, ikimiz.'],['Sana söylemeye utandım.',5,'Benden utanma. Dünyadan utan istersen, benden değil.'],['Abartmışlar.',-3,'Abartmışlar. (Kolundaki sargıya baktı.) Bu da mı abartı?']]},
 fetih:{l:['{s} artık senin sancağını çekiyormuş. Komşu oluyoruz galiba. Buna sevineyim mi, kapıyı mı kilitleyeyim?','{s2} almışsın. Dün eski beyinin mektubu geldi, kısaydı, mürekkebi dağılmıştı.'],
  lc:[['Dost kapısı kilitlenmez.',4,'Güzel söz. Anahtarı yine de yanımda tutarım, alınma.'],['Şehir zaten bana bakıyordu.',1,'Şehirler hep birine bakar. Dikkat et, yarın başka yere bakmasın.'],['Sıradakini düşünüyorum.',-5,'(Gülmedi.) Ben de sıradakinin kim olduğunu düşünüyorum.']],
  h:['{s} senin olmuş! Oranın hancısı dayımın oğludur, vergiyi az tut, bana sövüyor.','{s2} almışsın diyorlar. Demek artık çorbanı beyler gibi içeceksin. Kaşık aynı kaşık ama.'],
  t:['{s} pazarı senin eline geçmiş. Bir tezgâhlık yer versen, ben de sana doğru terazi versem?','{s} alınınca buğday bir günde yükseldi. Savaş uzakta olur, hesabı buraya gelir.'],
  k:['{s} senin olmuş. Bir şehir. Ben senin için bir türkü ezberliyordum, ne küçük kaldı.','Koca {s2} almışsın diyorlar. Ben de sana ezberlediğim türküyü söyleyecektim, sustum.'],
  kc:[['Türkü daha değerli.',6,'Yalancı. (Ama türküyü mırıldandı, sonuna kadar.) Al, şehrin yanında dursun.'],['Bir gün birlikte bakarız surlardan.',5,'Surdan bakmayı bilirim. Yanında biri varken nasıl olur, bilmem. Bakarız.'],['Daha çok şehir alacağım.',-2,'Al. Şehirlerin arasında bana da bir sokak bırak.']]},
 kacir:{l:['{a} ile gece vakti şehirden çıkmışsın. Benim de kapılarım var, nöbetçilerimi iki katına çıkardım. Alınma.','{yer} çalkalanıyor. {a} seninle kaçmış, ailesi kılıç biliyormuş. Sofrada herkes bir şey diyor, sen ne diyorsun?'],
  lc:[['Gönül işiydi. Bedelini öderim.',4,'Bedelini bilen adam yarı bağışlanmıştır. Öteki yarısı ailesinde.'],['Vermediler, aldım.',-3,'Böyle konuşana kapı açılır mı sanıyorsun? Şimdilik açtım. Şimdilik.'],['Siz olsanız ne yapardınız?',2,'(Bir süre sustu.) Bunu bana sorma. Ben yapmadım, kırk yıldır düşünüyorum.']],
  h:['{a} ile kaçmışsınız! Karım duyunca ağladı, sonra bana baktı, “sen beni istemeye geldin, sıkıcıydı” dedi.','Kaçanlara bizde oda hep vardır. Soran olursa kimseyi görmedim, zaten gözüm iyi değildir.'],
  t:['{a} işini duydum. Benim de kızım var, sana bugün şerbet yok, su var. Su da ılık.','Gece kaçan yükünü hafif tutar derler. Sen en ağırını almışsın, bütün bir aileyi peşine.'],
  k:['{a} ile kaçmışsın. Bunu bana kimse söylemek istemedi. Yüzlerinden okudum.','Demek {a}. Bana yazdığın mektupları okurken onun atı kapıda mıydı?'],
  kc:[['Sana söylemeliydim.',1,'Söylemeliydin. Bunu bari doğru söyledin.'],['Seni de üzmek istemedim.',-3,'Üzmedin. (Gülümsemedi.) Bitirdin.'],['Aramız değişmez.',-8,'Değişti bile.']]},
 dugun:{l:['{a} ile evlenmişsin. Davet beklemedim desem yalan olur. Neyse, hayırlı olsun.','Evlilik haberin buraya şekerden önce geldi. {a}, değil mi? Evli bey daha az ata biner, daha çok düşünür.'],
  lc:[['Kapım size her zaman açık.',4,'Gelirim. Karımı da getiririm, ikisi konuşur, biz susarız.'],['Kalabalık istemedik.',1,'Akıllılık. Benimkinde üç yüz kişi vardı, yarısını hâlâ tanımam.'],['Daha çok düşünmeye vaktim yok.',-1,'Bunu {a} da duysun, bakalım ne diyecek.']],
  h:['Evlenmişsin! {a}! Dur, dur, bunun için saklıyordum bu testiyi.','{a} ile dünyaevine girmişsin. İlk kavgada oda senin, ilk barışta ücretsiz.'],
  t:['Evlenmişsin, hayırlı olsun. Artık fiyat sorarken bir de “ona göstereyim” diyeceksin, bilirim o müşteriyi.','{a} ile evlendiğini duyunca bir top kumaş ayırdım. Hediye değil, ama ucuz.'],
  k:['{a} ile evlenmişsin. Bana yazmanı beklemedim. Bekledim aslında.','Düğünün olmuş. Burada kimse davul çalmadı ama ben duydum.'],
  kc:[['Bunu benden duymalıydın.',1,'Evet. Senden duysam da aynı olurdu, ama senden duyardım.'],['Yazmayı bırakmak istemiyorum.',-1,'Ben de bırakmak istemiyorum. İşte bu yüzden bırakmalıyız belki.'],['Ne fark eder?',-8,'(Kapıyı açtı, bekledi.)']]},
 duel:{l:['{a} ile meydana çıkmışsın, bir gönül meselesiymiş. Kazanmışsın. Gençken ben de çıkmıştım, dizim hâlâ yağmuru haber verir.','{yer2} bir düello olmuş, anlata anlata bitiremiyorlar. {a} kılıcını evde duvara asmış, bir daha indirmezmiş.'],
  lc:[['Sevdiğim için çıktım.',4,'En kötü sebep. En iyisi de o. Otur.'],['İyi dövüştü, hakkını yemeyeyim.',5,'Yenileni öven az bulunur. Bunu ona ulaştıracağım.'],['Bir çocuğu pataklamak gibiydi.',-4,'O çocuk yeğenimin arkadaşıydı. Laflarını tart.']],
  h:['{a} geçen gün buradaydı, kolu sargılı. “Haklıydı” dedi senin için, iki bardak içti, gitti.','Düelloyu kaçırdım, yanarım ona! Ahırdaki çocuk canlandırdı bana, sen süpürgeydin.'],
  t:['{a} kılıcını satmaya geldi. Almadım. “Sana lazım olur” dedim. “Olmaz” dedi.','Meydanda dövüşmüşsün. İnsanlar kavga izlerken kesesine bakmaz, iki müşterim soyuldu. Yine yap.'],
  k:['Benim için mi dövüştün, {a} için mi, kendin için mi? Üçüncü geceyi bunu düşünerek geçirdim.','Düello etmişsin. Biri “ne güzel” dedi. Ben “kan leke yapar” dedim.'],
  kc:[['Yalnız senin için.',5,'(Yanakları ısındı.) Bir daha yapma. Bir kere yetti. Ama… bir kere iyiydi.'],['Kendim için de biraz.',4,'Doğru söyledin. Bunu yalan söyleseydin daha çok kızardım.'],['Eğlenceliydi.',-4,'Eğlence. Ben burada adak adadım.']]},
 soygun:{l:['Bir kervan soyulmuş, {yer} yolunda. Anlatılan kişi sana çok benziyor. Atı bile.','Tüccarlar kapımda kuyruk oldu. Hepsi aynı adı söylüyor. Senin adını.'],
  lc:[['Bendim. Askerim açtı.',2,'Açlığı anlarım, yolumu kesmeni anlamam. Bir daha benim toprağımda olmasın.'],['Bana benzeyen çoktur.',-4,'Atına benzeyen de mi çoktur?'],['Zararlarını ödeyeceğim.',4,'Öde. Ödersen adını kapımdaki kuyruktan silerim.']],
  h:['Geçen gece bir kervancı kapıya senin resmini çizdi, kömürle. Sildim. Burnunu yanlış çizmişti zaten.','{yer} yolunda kervan soyulmuş. Soran olursa sen o gün burada çorba içiyordun. İki tas.'],
  t:['O kervanda benim de üç balyam vardı. Yüzüne bakıyorum, sen de bana bak. Üç balya.','{yer} yolunda soyulan kervanı duydum. Sana bugün satarım, ama veresiye yazmam.'],
  k:['Kervan soymuşsun. “O yapmaz” dedim. Sonra “yapmaz mı” diye düşündüm bütün gece.','Birinin malını almışsın, diyorlar. Bana yolladığın armağan da o kervandan mıydı?'],
  kc:[['Yaptım. Gurur duymuyorum.',3,'Duyma. Ama söylediğin iyi oldu.'],['Armağanın temizdi, yemin ederim.',2,'İnanmak istiyorum. İstiyorum işte.'],['Yol böyle, hayat böyle.',-5,'Senin hayatın öyle. Benimki değil.']]},
 yak:{l:['Bir mektubun köprüde açılmış. Mühür işe yaramıyor artık, sen de biliyorsundur.','Ulağını çevirmişler. İçinde ne yazdığını kimse söylemedi ama herkes biliyor.'],
  lc:[['Yazdığımın arkasındayım.',3,'O zaman bir dahakini elden ver. Arkasında durması kolay olur.'],['Kim açmışsa utansın.',1,'Açan utanmaz. Yazan yanar. Dünya böyle.'],['Ben yazmadım.',-4,'El yazını tanırım. Kuyruklu ye yaparsın.']],
  h:['Ulağının mektubunu almışlar, çocuk iki gün burada ağladı. Ona ekmek verdim, sana da öğüt: iyi ulak tut.','Mektubun elden ele dolaşmış. Ben okumadım. Okuyan okudu, bana anlattı, ben dinlemedim. Azıcık dinledim.'],
  t:['Ulağını soymuşlar, mektubunu almışlar, kesesine dokunmamışlar. En pahalı hırsızlık budur.','Mektup yakalatan tüccar batar. Sen tüccar değilsin, şanslısın.']}
};
/* okumadığı kitabı okudum demek (d kitap, a lord) ve oyuncunun kendi kitabı (d kitabın adı) */
T.yalan={l:['{a} sana bir kitap sormuş, sen de “okudum” demişsin. Bütün saraylar bunu konuşuyor. {d}, değil mi?','“{d}” okumuş gibi yapmışsın. Ben de yapmıştım bir kere, on yedi yaşındaydım.'],
 lc:[['Yaptım. Bir daha yapmam.',4,'Bunu söyleyen adama kitap da verilir, kılıç da.'],['O günden beri okuyorum.',3,'O zaman işe yaramış o utanç.'],['Yanlış hatırlamışım, o kadar.',-3,'Yine mi?']],
 h:['Yolcular gülüyor: okumadığın kitabı okudum demişsin beye. Ben okumam yazmam bilmem, onu da söylerim, ayıp değil.'],t:['“{d}” hakkında bey seni sıkıştırmış, terlemişsin. Bana sorsaydın, sahaf özetini iki akçeye anlatıyor.'],
 k:['Okumadığın kitabı okudum demişsin. Bana yazdığın alıntıların hepsini açıp yeniden baktım.'],kc:[['Sana yazdıklarımı okudum, yemin ederim.',3,'İnanıyorum. Çünkü yanlış yerde virgül koymuşsun, okuyan koyar onu.'],['Gözüne girmek istedim adamın.',3,'Benim gözüme girmek için bir şey uydurma, yeter.'],['Ne var bunda?',-4,'Bir şey yok. Hiçbir şey yok. Zaten sorun o.']]};
T.eser={l:['{d} benim rafımda. Üç gece mum yaktım, kâhyam mumun hesabını soruyor.','Kitap yazmışsın. {d}. Beyler ya savaşır ya yazar sanırdım.'],lc:[['Beğendiyseniz ne mutlu.',4,'Beğenmediğim yerlerini de işaretledim. Az değil, çok da değil.'],['Yolda yazdım, eğri büğrü.',4,'Eğri olması iyi. Düz kitaplar uyutuyor beni.'],['Daha iyisini kimse yazamaz.',-3,'Bir kişi yazar: gelecek yılki sen. Alçakgönüllü olursa.']],
 h:['{d} okuyan bir yolcu vardı, çorbası buz oldu. Sen mi yazdın onu? Çorbanın parasını senden mi alayım?'],t:['{d} sahafta üç günde gitti. Bir daha yazarsan önce bana söyle.'],
 k:['Kitabını buldum. {d}. Kapağını açmadan önce ellerimi yıkadım, gülme.','{d} okudum. İçinde beni aradım. Bir yerde buldum galiba, söyleme doğru mu.'],kc:[['Doğru yerde bulmuşsun.',6,'(Kitabı göğsüne bastırdı.) O sayfanın köşesini kıvırdım. Kitaplara kıyamam, ona kıydım.'],['Sonunu beğendin mi?',3,'Sonu acele olmuş. Senin de hep acelen var.'],['Seni yazsam kitap yetmezdi.',5,'Bu cümleyi de yazsaydın keşke.']]};
T.eserk={l:['{d} geldi elime. Bir sayfa okudum, bir sayfa daha okudum, sonra pencereyi açtım.','Kitap yazmışsın, öyle mi? {d}. Cesaretine diyecek yok.'],lc:[['İlkti, daha iyisini yazacağım.',4,'Yaz. Önce biraz oku ama. Çok oku.'],['Kötü olduğunu biliyorum.',4,'Bilmen iyi. Bilmeyenler ikinci cildi yazıyor.'],['Anlamayan anlamaz.',-3,'Anlayan da anlamamış.']],
 h:['Geçen gün biri {d} okuyordu yüksek sesle. Güldüler. Ben gülmedim! Az güldüm.'],t:['{d} raftan inmedi hiç. Sahaf kapıyı tutsun diye altına koymuş, orada işe yarıyor.'],
 k:['Kitabını okudum. {d}. … Kapağı çok güzel.'],kc:[['Kötü, değil mi?',5,'Çok kötü. Ama senin sesin var içinde, o yüzden iki kere okudum.'],['Kapağı ben seçmedim.',3,'(Güldü.) O zaman güzel bir yeri kalmadı.'],['Sen anlamamışsın.',-5,'Belki. Senin yazdığını senden başka anlayan çıktı mı?']]};

/* mektupta anlatılabilenler: ad düğmede · d doğru · b [büyütülmüş, ortaya çıkınca] · y [yalan, ortaya çıkınca]. Bir söz aynı kişiye bir kez yazılır */
var ANL={
 zafer:{ad:'{d} ile savaşı kazandım',d:['{ne} {yer} yakınında {d} ile karşılaştık. {m} kişiydiler. Kazandık ama ses hâlâ kulağımda. Bunu yazarken biraz durdum.','{d} ile dövüştük, kazandık. Zafer dedikleri şey sabah oluyor, insan akşam ölenleri sayıyor. Sana sayıyı değil, sustuğumu yazıyorum.','{yer} tarafında {m} kişinin üstüne yürüdük. Atım benden cesurdu, bunu kimseye söyleme. Kazandık, sağım.'],
  b:[['{d} bin kişiyle geldi, ben en öndeydim. Üç kılıç kırdım, dördüncüyü düşmandan aldım. Toz inince ayakta bir ben vardım, bir de atım.','“Bin kişiydiler” yazmıştın. Oradan gelen biri saymış: {m}. Kırılan kılıç da yokmuş.'],['{d} beni görünce atından indi, kılıcını iki eliyle uzattı. “Senin gibisini görmedim” dedi. Ben de görmemiştim aslında.','“Kılıcını iki eliyle uzattı” yazmıştın. Kaçmış, atıyla birlikte. Uzatacak vakti olmamış.']],
  y:[['Bu günler çok sakin. Ne savaş var ne kavga. Bir derenin başında oturuyorum, balıklara ad veriyorum.','“Sakin” yazmıştın, balıkları anlatmıştın. O günlerde {d} ile savaştaymışsın. Beni korumak için miydi, oyalamak için mi?'],['Kılıcım duvarda asılı, örümcek ağ kurmuş. Onu rahatsız etmek istemiyorum.','“Kılıcım duvarda” yazmıştın. O örümcek {yer} savaşını da görmüştür o zaman.']]},
 don:{ad:'Az askerle {d} önünde durduk',d:['{n} kişiydik, karşımızda {m} kişi vardı. Kaçmayı düşündüm, sana yalan söylemeyeceğim. Kimse kaçmayınca ben de kalmışım.','{m} kişinin karşısında {n} kişi durduk. Dizim titriyordu, kalkanın arkasında kimse görmedi. Şimdi sen biliyorsun.'],
  b:[['Yirmi kişiyle iki bin kişiyi durdurduk. Güneş bizim için bir saat geç battı, askerler yemin ediyor.','“İki bin kişi” yazmıştın. {m} kişiymiş. Doğrusu yeterince korkunçtu, büyütmene gerek yoktu.'],['Yanımda kimse kalmamıştı, tek başıma {yer} geçidini akşama kadar tuttum. Akşam olunca onlar yoruldu.','“Tek başıma” yazmıştın. Yanında {n} kişi varmış. Onlar da duysa üzülürdü.']],
  y:[['Bu ay hiç dövüşmedik. Yağmur yağdı, zırhlar paslandı, biz de paslandık. Can sıkıntısından yazıyorum.','“Can sıkıntısı” yazmıştın. O gün {m} kişinin karşısındaymışsın. Bana neden söylemedin?']]},
 yenil:{ad:'{d} bizi yendi',d:['Yenildik. {d} bizi dağıttı. Bunu ilk sana yazıyorum, başkasına söylerken sesim titremesin diye.','{d} karşısında tutunamadık. Kaybettiğim adamların adını biliyorum. Bu gece hepsini bir bir söyledim.','Kaybettik. Herkes bir sebep arıyor, yağmur diyen var, yokuş diyen var. Sebep bendim, bunu sana yazabiliyorum.'],
  b:[['Kazandık sayılır. {d} bizden çok adam kaybetti, biz de yer değiştirdik. Buna kimse yenilgi diyemez.','“Kazandık sayılır” yazmıştın. Senin askerinden biri burada iyileşiyor. O saymadı.']],
  y:[['Müjde! {d} önümüzden kaçtı, tozunu bile göremedik. Sancak elimde, sana yazıyorum.','“Önümüzden kaçtılar” yazmıştın. Kaçan siz olmuşsunuz. Yenilmene kızmadım. Bana masal anlatmana kızdım.'],['Her şey yolunda. Asker tok, atlar semiz, düşman uzakta. Hiç bu kadar rahat uyumamıştım.','“Rahat uyudum” yazmıştın. {d} sizi dağıtmış o gün. Uyuyamadığını yazsan yanında olurdum.']]},
 haydut:{ad:'Yolumu haydutlar kesti',d:['{yer} yolunda haydutlar önümü kesti. {m} kişiydiler. Paramı isteseler verirdim, atımı istediler, vermedim. İyiyim.','Yolda önümüze {m} haydut çıktı, dağıttık. İçlerinden biri çocuk gibiydi, ona ekmek verip yolladım. Bunu kimseye söylemedim.','Bugün yolumuzu kestiler. Reisleri iki kelimede bir hapşırıyordu, tehdidini bitiremedi. Güldüm, sonra dövüştük.'],
  b:[['{yer} yolunda kırk haydut üstüme atladı, ben de tam yemek yiyordum. Kaşığı bırakmadan hallettim.','“Kırk haydut” yazmıştın. {m} kişiymişler. Kaşık da yokmuş.'],['Haydutlar adımı duyunca af diledi, ağladılar, bir kısmı tövbe edip fırıncı oldu.','“Tövbe edip fırıncı oldular” yazmıştın. Aynı adamlar geçen hafta halamın kervanını kesmiş.']],
  y:[['Yollar güvenli, kervanlar gülerek geçiyor. Bir haydut bile görmedim, neredeyse özledim.','“Haydut görmedim” yazmıştın. {yer} yolundan gelen biri senin dövüştüğünü anlattı. “İyi” dedi. İyi olduğunu ondan öğrendim.']]},
 sehir:{ad:'{s} şehrini gezdim',d:['{s} şehrindeydim. Pazarın ortasında durdum, “bunu o görse ne derdi” diye düşündüm. Cevabını kendim uydurdum, güldüm.','{s} sokaklarında yürüdüm. Bir satıcı bana iki kere aynı narı satmaya çalıştı. İkincisinde aldım, hak etmişti.','{s} kapısından akşam girdim. Kandiller yeni yanıyordu. Bir şehir en çok o saatte güzel oluyor, sonra insanlar konuşmaya başlıyor.'],
  b:[['{s} beni kapıda karşıladı. Davullar çaldı, çocuklar adımı bağırdı, bir teyze beni oğluna benzetip ağladı.','“{s} beni davulla karşıladı” yazmıştın. Halam o gün oradaymış. Yağmur yağıyormuş, kimse yokmuş.']],
  y:[['Haftalardır çadırdayım, şehir yüzü görmedim. Ekmeğim taş, yastığım eyer.','“Şehir yüzü görmedim” yazmıştın. Seni {s} pazarında görmüşler, elinde sıcak bir çörekle.']]},
 fetih:{ad:'{s} şehrini aldım',d:['{s} artık benim sancağımı taşıyor. Kapıdan girerken kimse alkışlamadı. Haklılar. Alkışı hak etmem gerek.','{s2} aldım. Surdan bakınca her ev küçücük görünüyor, aşağı inince hiçbiri küçük değil.'],b:[['{s} kapılarını kendi açtı. Anahtarı altın tepside getirdiler, halk günlerce şenlik yaptı.','“Kapıyı kendileri açtı” yazmıştın. Oradan kaçan bir aile bizim sokağa yerleşti. Başka anlatıyorlar.']],
  y:[['Kimsenin şehrinde gözüm yok. Küçük bir bahçem olsun yeter.','“Küçük bir bahçe yeter” yazmıştın. {s2} almışsın. Bahçe büyükmüş.']]},
 soygun:{ad:'Bir kervan soydum',d:['Kötü bir şey yaptım, saklamadan yazıyorum: bir kervan soydum. Askerim açtı. Bu bir sebep, özür değil.','{yer} yolunda bir kervanın malını aldım. Kervancının yüzü aklımdan çıkmıyor. Onu anlatacak başka kimsem yok.'],b:[['Zalim bir tüccarın kervanını durdurdum, malını yoksullara dağıttım. Köylüler adıma türkü yakmış.','“Yoksullara dağıttım” yazmıştın. O köyden biri burada. Türkü filan yokmuş.']],
  y:[['Bu ay kimsenin malına dokunmadım. Ne kılıç çektim ne kese aldım. Beni görsen tanımazsın.','“Kimsenin malına dokunmadım” yazmıştın. Soyulan tüccar kapımızın önünde ağladı.']]}
};

/* ================= KİM NE DUYDU ================= */
/* bu kişinin henüz söylemediği, ona ulaşmış en taze olay */
function siradaki(key,c){if(!S||ogr())return null;var d=D(),rol=key[0];if((d.sn=d.sn||{})[key]!=null&&S.gun-d.sn[key]<4)return null;var L=d.o.filter(function(o){if(o.k||!T[o.t]||!T[o.t][rol]||o.s[key]||S.gun-o.g>OMUR||!duydu(o,c))return false;
  /* düello sözü yalnız uğruna dövüşülenindir; öteki olaylarda kişi kendi olayını anlatmaz. Lord kendi savaşını, kendi evinin işini haber diye söylemez */
  if(rol==='k')return o.t==='duel'?o.v.key===key:o.v.key!==key;
  if(rol==='l'){var E0=CITY_EK[c]||{};if(o.v.tur==='lord'&&o.c===c||E0.lord&&String(o.v.d||'').indexOf(E0.lord)>=0)return false;}return true;});if(!L.length)return null;return L.sort(function(a,b){return b.g-a.g;})[0];}
function secim(L,o,key){var d=D(),B=L.map(function(x,i){return i;}).filter(function(i){return !d.gl[o.t+hs(L[i])%9999];});if(!B.length){if(key[0]==='k')return null;/* sevgilinin sözü tekrar edilmez */B=L.map(function(x,i){return i;});}var i=B[hs(key+o.id)%B.length];d.gl[o.t+hs(L[i])%9999]=1;return L[i];}
function isaret(o,key){o.s[key]=1;D().sn[key]=S.gun;}
/* rol: l lord · h hancı · t tüccar · k kişi. döner {m, c:[karşılıklar], o} */
function soyle(rol,key,c){var o=siradaki(key,c);if(!o)return null;var x=T[o.t],m=secim(x[rol],o,key);isaret(o,key);if(!m)return null;m=yazi(m,o,c);var K=x[rol==='l'?'lc':'kc'];return {o:o,m:m,c:rol==='l'||rol==='k'?K.map(function(y){return [yazi(y[0],o,c),y[1],yazi(y[2],o,c)];}):null};}

/* ================= YALAN ================= */
/* haber ona vardı mı, yazdığıyla çelişiyor mu: döner söz ya da null; bir kez */
var SERT={magrur:14,nazli:12,asi:11,ketum:10,sair:9,utangac:8,hazir:8,sicak:7};
function yuzune(w){var d=D(),i=d.y.findIndex(function(y){if(y.key!==w.key||S.gun<(y.v||y.g))return false;var o=d.o.find(function(x){return x.id===y.id;});return o&&duydu(o,w.c);});if(i<0)return null;
  var y=d.y[i],o=d.o.find(function(x){return x.id===y.id;});d.y.splice(i,1);o.s[w.key]=1;return ceza(w,o,y);}
function ceza(w,o,y){if(y.h==='d'){w.k.gonul=cl((w.k.gonul||0)+3,0,100);return {iyi:1,d:3,m:DOG[(D().dg=(D().dg||0)+1)%DOG.length].replace('{yer}',cAd(o.c))};}
  var k='sicak';try{k=window.__mf165.mzKey(w.k);}catch(e){}var n=Math.round((SERT[k]||9)*(y.h==='b'?.6:1));w.k.gonul=cl((w.k.gonul||0)-n,0,100);try{window.__gd71.yaz(w.key,'Mektubunda yalan yazdığını öğrendi.',-n);}catch(e){}return {iyi:0,d:-n,m:yazi(ANL[o.t][y.h][y.i||0][1],o,w.c,1)};}
var DOG=['{yer} haberi buraya da geldi. Yazdığınla aynı, kelimesi kelimesine. Herkes başka anlatıyor, bir tek sen doğru yazmışsın.','Yazdığını başkasından da duydum. Aynısı. Sana inanmakta haklıymışım, bunu bilmek iyi geldi.','{yer} tarafından gelenler konuştu, ben dinledim. İçimden senin mektubunu okudum, hiç şaşmadı.'];
var YC=[['Haklısın. Yalan yazdım.',4,'(Bir süre sustu.) Bunu söylemen zor oldu, gördüm. Bir daha yazma. Kötü haber yaz, yalan yazma.'],['Seni üzmek istemedim.',1,'Üzülmeyi ben seçeyim bari. Onu da elimden alma.'],['Yanlış anlatmışlar.',-6,'Yanlış anlatmışlar. (Kapıya baktı.) İkinci yalan daha hızlı geldi.']];

/* ================= MEKTUPTA ANLAT ================= */
/* bu kişiye henüz anlatılmamış, son 45 günün olayları (en çok üç) */
var tA=function(w){var t=window.__fl54.T(w.key);t.anl=t.anl||{};t.ans=t.ans||{};return t;};
/* o kişiye yazılmamış ilk söz: sırası kişiye göre değişir */
function sirasi(w,o,h){var L=ANL[o.t][h],U=tA(w).ans[o.t+h]||[],n=L.length,b=hs(w.key+o.t+h);for(var j=0;j<n;j++){var i=(b+j)%n;if(U.indexOf(i)<0)return i;}return -1;}
function anlat(w){if(!w||ogr())return [];var t=tA(w);return D().o.filter(function(o){return ANL[o.t]&&!t.anl[o.id]&&S.gun-o.g<=45&&['d','b','y'].some(function(h){return sirasi(w,o,h)>=0;});}).sort(function(a,b){return (a.k||0)-(b.k||0)||b.g-a.g;}).slice(0,3);}
var bul=function(id){return D().o.find(function(x){return x.id===+id;});},ad=function(o,w){return yazi(ANL[o.t].ad,o,w.c,1);};
var HAL=[['d','Olduğu gibi yaz'],['b','Biraz büyüt'],['y','Aslını gizle']];
var halVar=function(w,id,h){var o=bul(id);return !!o&&sirasi(w,o,h)>=0;};
function metin(w,id,h){var o=bul(id),i=o&&ANL[o.t]?sirasi(w,o,h):-1;return i<0?'':yazi(h==='d'?ANL[o.t].d[i]:ANL[o.t][h][i][0],o,w.c,1);}
/* mühürden önce yazan satır: haber oraya ne zaman varır (vg mektubun yolu) */
function haber(w,id,vg){var o=bul(id),n=o?varis(o,w.c)-S.gun:0;return n<=vg?'Bu haber '+E(cAd(w.c),'ye')+' mektubundan önce varır.':'Bu haber '+E(cAd(w.c),'ye')+' '+n+' gün sonra kendiliğinden varır.';}
/* mektup yola çıktı. Haber ondan önce varacaksa yalan hemen anlaşılır; yoksa ilk tepki yazılana göredir, doğrusu sonra çıkar. Döner {k: tepki, p: puan} */
function yazildi(w,id,h,vg){var o=bul(id),t=tA(w),i=sirasi(w,o,h),y={key:w.key,id:o.id,h:h,i:i,g:S.gun,v:S.gun+vg};t.anl[o.id]=h;(t.ans[o.t+h]=t.ans[o.t+h]||[]).push(i);
  if(varis(o,w.c)<=y.v){o.s[w.key]=1;if(h==='d')return {k:tepki(w,'d'),p:PUAN(w,'d')};var g=w.k.gonul||0,z=ceza(w,o,y);w.k.gonul=g;/* kırgınlık cevabı gelince işler */return {k:z.m,p:z.d};}
  if(h==='d'&&o.k)return {k:tepki(w,'d'),p:PUAN(w,'d')};
  D().y.push(y);if(D().y.length>24)D().y.shift();return {k:tepki(w,h),p:PUAN(w,h)};}
/* süslü söz nazlının, şairin hoşuna gider; ketum doğruyu sever */
function PUAN(w,h){var k='';try{k=window.__mf165.mzKey(w.k);}catch(e){}return h==='d'?(/ketum|magrur|asi/.test(k)?6:4):h==='b'?(/nazli|sair|hazir/.test(k)?7:/ketum/.test(k)?2:5):4;}
var TEP={d:['Başından geçeni olduğu gibi yazmışsın. Okurken yanında yürümüş gibi oldum.','Bunu bana anlattığın için sağ ol. Kötüsünü de yaz, iyisini de.','Mektubunun o satırlarını iki kere okudum. Süslememişsin, belli.','Bunu başkasına da yazdın mı, bilmem. Bana yazman hoşuma gitti.'],
  b:['Anlattığına inanmak istiyorum. Komşulara da okudum, ağızları açık kaldı.','Sen ne yaşıyorsun öyle! Okurken ayağa kalkmışım.','Bunu bir ozan duysa bir hafta ekmek yer.','O satırları okurken nefesimi tutmuşum, mum söndü.'],y:['İçim rahatladı. Demek iyisin, demek her şey yolunda.','Böyle yazdığına sevindim. Merak ede ede tırnak kalmamıştı.','Güzel. Kötü haber beklerken iyi haber okumak ne tuhaf, ne iyi.']};
function tepki(w,h){var t=tA(w),k='_'+h,n=t.ans[k]||0,L=TEP[h];t.ans[k]=n+1;return n>=L.length?'':L[(hs(w.key)+n)%L.length];}

/* ================= GÜN VE OLAY KAYDI ================= */
function gun(){if(!S||S.ekran!=='oyun'||ogr())return;var d=D();d.o=d.o.filter(function(o){return S.gun-o.g<=OMUR;});d.y=d.y.filter(function(y){return d.o.some(function(o){return o.id===y.id;});});
  /* gezilen şehir: küçük olay */
  if(S.mod==='sehir'&&!S.aktif&&S.sehir&&d.sc!==S.sehir){var ilk=d.sc==null;d.sc=S.sehir;if(!ilk&&!d.o.some(function(o){return o.t==='sehir'&&o.v.s===S.sehir;})){d.o=d.o.filter(function(o){return o.t!=='sehir'||d.y.some(function(y){return y.id===o.id;})||S.gun-o.g<30;});olay('sehir',{c:S.sehir,s:S.sehir},1);}}}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('dd99',e);}return r;};}
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,on=sv&&!sv.bitti&&!sv.ogr&&!sv.is70,n=sv&&Math.round(sv.biz||0),m=sv&&Math.round(sv.ilk||0),a=sv&&sv.dusman&&sv.dusman.ad,kv=sv&&sv.bl207,r=_sb.apply(this,arguments);
  try{if(on&&(m>=4||kv)){var v={d:String(a||'düşman').replace(/\s*\(.*\)$/,''),n:n,m:m};if(kv){if(s==='zafer')olay('soygun',v);}else if(m<25&&s==='zafer')olay('haydut',v,1);else if(m>=25||s!=='zafer')olay(s!=='zafer'?'yenil':m>=n*1.4&&n?'don':'zafer',v);}}catch(e){}return r;};}
{var _f=fethet;fethet=function(c){var r=_f.apply(this,arguments);try{olay('fetih',{c:c,s:c});}catch(e){}return r;};}
/* evlilik: düğün ya da kaçırma. Yeni eş bir kez yazılır */
function esIzle(){if(!S||S.ekran!=='oyun')return;var d=D(),L=[];try{L=window.__a52.esler();}catch(e){}if(!d.es){d.es={};L.forEach(function(x){d.es[x.k.id]=1;});return;}L.forEach(function(x){if(d.es[x.k.id])return;d.es[x.k.id]=1;olay(x.k.kacti?'kacir':'dugun',{c:x.k.kacti?x.k.sehir||S.sehir:S.sehir||x.k.sehir,a:x.k.ad,key:'k:'+x.k.id,tur:x.k.tur});});}
{var _r=render;render=function(){try{esIzle();}catch(e){}return _r.apply(this,arguments);};}
/* sevdiği uğruna kazanılan düello */
if(typeof duelloBitir==='function'){var _db=duelloBitir;duelloBitir=function(z){var d=S.duello,b=d&&d.tip==='talip99'&&!d.bitti,r=_db.apply(this,arguments);try{if(b&&z)olay('duel',{c:S.sehir,a:d.ad,key:d.ak99});}catch(e){}return r;};}
{var _vs=varisSec;varisSec=function(){var r=_vs.apply(this,arguments);if(r)S.dd99=null;return r;};}

window.__dd99={D:D,olay:olay,varis:varis,duydu:duydu,sis:sis,soyle:soyle,siradaki:siradaki,yuzune:yuzune,YC:YC,anlat:anlat,ad:ad,HAL:HAL,metin:metin,yazildi:yazildi,halVar:halVar,haber:haber,bul:bul,tepki:tepki,gun:gun,T:T,ANL:ANL,yazi:yazi};

/* ================= HANCI, TÜCCAR: söz arasında ================= */
if(typeof hanciAc==='function'){var _ha=hanciAc;hanciAc=function(){var r=_ha.apply(this,arguments);try{var x=S.hanciKonus&&soyle('h','h:'+S.sehir,S.sehir);if(x)S.hanciKonus.satir.push({kim:'o',m:'"'+x.m+'"'});}catch(e){}return r;};}
/* çarşıda laf açan tüccar: kendi haberi bitince seninkini söyler */
if(typeof dedikoduUret==='function'){var _du=dedikoduUret;dedikoduUret=function(){var m=_du.apply(this,arguments);try{if(S.panel==='tuccar'&&!ogr()){var x=soyle('t','t:'+S.sehir,S.sehir);if(x)return m+' “'+x.m+'”';}}catch(e){}return m;};}

/* ================= MEKTUPLAŞTIĞIN KİŞİ ================= */
var F=window.__fl54,H=window.__ht78;if(!F||!H)return;
var bil=function(m){if(DOM&&window.__sy79)window.__sy79.bil(m);},YZ=function(){var d=D();return d.yz=d.yz||{};},yakinMi=function(w){return !w.sv&&!w.es&&(w.k.gonul||0)>=40;};
{var _bb=H.basBolum;H.basBolum=function(w){var r=_bb.apply(this,arguments);if(r)return r;var y=yuzune(w);if(y){YZ()[w.key]={m:y.m,iyi:y.iyi};bil(y.iyi?'♥ '+w.ad+' mektubundaki sözün doğru çıktığını duymuş (gönül +'+y.d+').':'💔 '+w.ad+' mektubundaki yalanı öğrenmiş (gönül −'+Math.abs(y.d)+').');return 'ht|yln';}
  if(!yakinMi(w))return null;var x=soyle('k',w.key,w.c);if(x){YZ()[w.key]={m:x.m,c:x.c};return 'ht|ddk';}return null;};
 var IC=[['Sana hep doğrusunu yazarım.',3,'Yaz. Kötü olsa da yaz.'],['Sen de bana doğrusunu yaz.',2,'Yazıyorum zaten. Beğenmediğini de okuyorsun.'],['Herkes ne anlatıyor?',1,'Seni üç boy büyütmüşler. Ben asıl boyunu biliyorum.']];
 var _bl=H.bolum;H.bolum=function(id,w){var q=YZ()[w.key];if(!/^ht\|(yln|ddk)$/.test(id)||!q)return _bl.apply(this,arguments);var C=id==='ht|ddk'?q.c:q.iyi?IC:YC;
   return {h:[[0,q.m]],o:C.map(function(x){return {t:x[0],p:x[1],k:x[2],ht:'dd'};})};};
 var _yp=H.yap;H.yap=function(o,w,id){if(o.ht==='dd'){delete YZ()[w.key];return;}return _yp.apply(this,arguments);};
 /* mektubunda: önce yalan, yoksa duyduğu */
 var _mk=H.mektup;H.mektup=function(w,q,M){M=_mk.apply(this,arguments);try{if(w.k&&!q.ak&&!q.yak){var y=yuzune(w),x=!y&&yakinMi(w)&&soyle('k',w.key,w.c),m=y?y.m:x?x.m:'';if(m)M.p.splice(Math.max(1,M.p.length-1),0,m);if(y&&!y.iyi)M.d2=(M.d2||0)+y.d;}}catch(e){if(window.console)console.error('dd99m',e);}return M;};}
})();
