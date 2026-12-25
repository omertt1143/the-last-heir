/* HATIRLATMA (Ömer, 25 Aralık: "B ile A'nın arası uzadıkça ufak bir özet geçsin… Kiev Hanı'nda bana kâğıt veren adam değil misin").
   Her hikâye bölümü son sahnenin yerini ve gününü tutar (z.on = {n düğüm, k cevap, c şehir, p yer, g gün}). ARA günden uzun boşluktan sonra bölüm önce "geçen sefer ne olmuştu" ile açılır:
   ne kadar önce, nerede, ne oldu + kişinin kendi hatırlatması; tek düğme asıl sahneye geçirir. Metin düğümün oz:[anlatım, söz] alanında ya da burada OZ'dadır; yeni hikâye düğümüne oz yazılır.
   Anlatım hangi cevapla gelinirse gelinsin doğru olmalıdır. {yr} = "Kiev hanında" / "yolda". Görev listesi adları: AD ya da Z.isim. Motor oyun_67'dedir, burası onun düğümlerini sarar. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N||N.z82)return;N.z82=1;
var ARA=10,D=N.D;
var AD={hanci:'Hancının evladı',harita:'Yarım harita',kefil:'Kefil',at:'Kulağı kesik at',rakip:'Rakip',casus:'Mühürlü mektup',nefer:'Okuma bilmeyen nefer',davut:'Eski asker',hekim72:'Otacı kadın',saatci:'Saatçi',izci72:'Ağaçtaki kız',anasi:'Anasının mektubu',yazma:'Yazmacı',alacak:'Denizcinin borcu',reis:'Komşu reis',usta:'Yarım kılıç',tepe:'Tepedeki kule',kuskanat:'Ters kanatlı kuş',kopru:'Yeni köprü',salgin:'İpin ardındaki köy',sahte:'Adını taşıyan adam',mezar:'Adının yazdığı taş',sandik:'Üç kilitli sandık',ninni:'Ninni',oteki:'Öteki varis',miras:'Miras',mendil:'Çalınan hatıra'};
var ON='On gün demiştim sana, o yarım kılıç için.',UST='Usta {ad} sana oğlu {ogul} için dövdüğü yarım kılıcı göstermiş, onunla ne yapacağına karar vermek için on gün istemişti.';
var OZ={
hanci:{
 iki:['Hancının {evlat} {ad} masana şerbet getirmiş, giderken adını fısıldamıştı.','Siz... şerbet getirdiğim yolcu. Unutmadınız değil mi? Adımı söylemiştim.'],
 baba:['Hancının {evlat} {ad} ile merdivenin altında gizlice konuşmuştun. Yukarıda bir tahta gıcırdamıştı: babası.','O gece merdivenin altındaki sendin. Unuttum sanma.'],
 kacis:['{ad} için babasıyla damaya oturmuş, yenilmiştin.','Babamla tahtanın başına oturduğunuz geceyi düşünüyorum hâlâ.'],
 rovans:['{ad} kaçmak yerine babasını yenmeni istemiş, sana sırrını vermişti: hep sağdan açar, solu unutur.','Seni bir kere yendim bu tahtada. Yine geldin.'],
 peste:['{ad} babasının hanından çıkmış, seninle yola düşmüştü.','Sen {ev} hanındaki yolcusun. İkinizin çıktığını gördük.'],
 yeniev:['{ad} ile {ev} hanından çıkmıştınız. Babasının adamları yolunuzu kesmiş, onları atlatmıştınız.','O yolu hatırlıyor musun? Babamın adamlarını... Hâlâ yan yanayız.'],
 uyan:['Hancının adamları seni yolda yere sermiş, {ad} adlı yolcunu geri götürmüştü.','(Gözünü zor açıyorsun.)'],
 ara:['Hancının adamları {ad} ile yolunuzu kesmiş, seni baygın bırakıp onu geri götürmüştü.','Sen... Yaşıyorsun demek.'],
 hala:['{ad} seninle kaçtığı için halasının evine gönderilmişti: {hala}.','(Karşı evin penceresinde bir perde kıpırdadı.)'],
 barisma:['{ad} babasının hanından senin için ayrılmıştı. Hancı {baba} ile o günden beri konuşmadınız.','Tanıdın mı beni? Şu tezgâhta dama oynamıştık.']},
harita:{
 kiz:['Hasta bir denizci sana yırtık bir haritanın yarısını vermişti. Öteki yarısı, on iki yıldır konuşmadığı kızı {r} adlı kılıç ustasında.','(Cebindeki yarım harita yeniden ağırlaştı.)'],
 magara:['Hasta denizcinin haritasının iki yarısını kızı {r} ile birleştirmiştiniz.','Unutma, bu babamın haritası. Yarısını sana vermişti, yarısı bendeydi.'],
 son3:['Denizcinin haritası sizi bir mağaraya götürmüştü. Sandığı {r} ile açmış, sonra ayrılmıştınız.','(Pakette denizci düğümü var. Bunu {r} bağlardı.)']},
kefil:{
 kapi:['{ad} adlı batık bir bezzaza, tanımadığın hâlde kefil olmuştun. Senden on gün istemişti.','{yr} “kefilim” diyen sendin. Defterimde yazıyor.'],
 bul:['Kefil olduğun bezzaz {ad} kaçmış, alacaklısı karşına dikilmişti.','Sen... {ev} pazarında bana “kefilim” diyen adamsın.'],
 yillar:['{ad} adlı batık bir bezzaza kefil olmuş, o kaçınca onu {s2} bir handa bulmuştun.','{s2}, o handa, karşıma oturan sizdiniz.']},
at:{
 sahip:['Kulağı kesik, sahipsiz bir at günlerce peşinden gelmiş, sonunda yanında kalmıştı.','Yanındaki at... Dur bakayım o ata!'],
 adi:['Kulağını kesen cambaz atı {ev} pazarında senden geri istemişti. At seninle kaldı.','(Tek kulağı sende. O günden beri yanından ayrılmadı.)'],
 gece:['{ev} pazarında cambazdan kurtardığın kulağı kesik ata bir ad koymuştun: {adi}.','(Karanlıkta o tanıdık soluk.)'],
 veda:['Kulağı kesik atın {adi}, bir gece eşkıya bastığında seni uyandırıp canını kurtarmıştı.','(Kaç yol geçtiniz birlikte, sayısını ikiniz de bilmiyorsunuz.)'],
 tay:['Kulağı kesik atın {adi} bir tepede, sen yanındayken ölmüştü.','Sizin şu kulağı kesik at... Duyduk. Başınız sağ olsun.']},
rakip:{
 dedi:['{ad} arenada seni parmağıyla göstermiş, kalabalığın ortasında meydan okumuştu. Annesi bile seni soruyormuş.','Beni unutmadın ya? {ev} arenasında seni parmağıyla gösteren.'],
 yarali:['{ad}: arenada sana meydan okuyan, sonra handa senin hiç kaçmadığın bir savaştan kaçışını anlatan adam.','Handa masanın üstündeydim, hatırlarsın. Şimdi hâlime bak.'],
 dugun:['Rakibin {ad} bir yolda bacağı kırık yatıyordu. Onu atına bindirip köye götürmüştün.','Hatırlıyorsun değil mi? O yolda herkes geçti, sen durdun.'],
 hesap:['Rakibin {ad} bir yolda yaralı yatıyordu. Durmamış, geçip gitmiştin.','Tanıdın. O yolda sana “gitme” diyen bendim.']},
casus:{
 yol:['{ev} pazarında peçeli bir kadın sana mühürlü bir mektup vermişti: {y2} gidecek, mavi kapıya. Açmayacaktın.','(Mektup hâlâ cebinde.)'],
 ihbar:['Peçeli kadının mühürlü mektubunu yolda açmıştın. Lordun görmesi gereken bir şey yazıyordu.','Koynunda bir şey saklıyorsun, yolcu. Kapıdan beri elin orada.'],
 teslim:['{ev} pazarında peçeli bir kadın sana mühürlü bir mektup vermişti: {a2}, mavi kapı.','Seni bekliyorduk. Peçeli hanım yolladı, değil mi?'],
 baskin:['Peçeli kadının mühürlü mektubunu mavi kapıya götürmüştün. Kapıdaki adam gülümsüyordu.','Beni tanıdınız mı? Peçem vardı, {ev} pazarında!'],
 donus:['{ev} pazarında peçeli bir kadın sana mühürlü bir mektup uzatmıştı. Adı {ad}.','O gün kumaşlara bakar gibi yapıyordum. Mektubu size uzatan bendim.']},
nefer:{
 yazi:['Neferlerinden {ad}, annesinden gelen altı mektubu saklıyordu. Hiçbirini okuyamamıştı, okuma bilmiyordu.','Komutanım, ateşin başındaki mektuplar vardı ya. İşte o benim.'],
 gecit:['{ad}: annesine mektup yazabilmek için senin yanında okuma yazma öğrenen neferin.','Komutanım, toprağa “anne” yazan benim! Unutmadınız ya!'],
 anne:['Okuma öğrenen neferin {ad} dar geçitte tek başına durmuş, bölüğü kurtarmıştı. Dönmedi.','(Bohçadaki mektupların hepsini bu kadın yazdırmıştı.)'],
 kiraz:['Okuma öğrenen neferin {ad} ile dar geçitteki pusudan sağ çıkmıştınız.','O geçitten sağ çıktık ya komutanım, ondan beri hep evi düşünüyorum.'],
 yil:['Bir zamanlar {ad} adlı bir neferin vardı. Okumayı yolda öğrenmişti. Annesinin kapısında bir kiraz ağacı olduğunu anlatırdı.','{ad} bizim evdendir. Komutanı sizmişsiniz.']},
davut:{
 ates2:['{ad} adlı eski bir asker, bir gece sormadan ateşinin başına oturmuştu. Yarın gece ateşi ben yakarım demişti.','Geçen sefer ateşini benimle bölüşmüştün.'],
 teklif:['Eski asker {ad} ile gece ateşinin başında oturmuştunuz. Yirmi yıl önce kaybettiği arkadaşını hâlâ düşünüyor.','Ateşin başında sana o arkadaşımı anlatmıştım.'],
 baskin:['Eski asker {ad}, başka bir beyin iki kat aylık teklif ettiğini sana söylemiş, yine de kampında kalmıştı.','Komutanım! Hani ateşi hep önce yakan {ad} var ya!'],
 sag:['Eski asker {ad} bir gece baskınında geçidi tek başına tutmuştu. Sen geri dönüp yanına gitmiştin.','Geçitten beri kolum ağrıyor. Ama buradayım, sayende.'],
 battaniye:['Eski asker {ad} bir gece baskınında geçidi tek başına tutmuş, siz çekilmiştiniz. O dönmedi.','Komutanım, o gece battaniyesi bende kalmıştı ya...'],
 ayni:['{ad} bu geçitte tek başına durmuş, sizi kurtarmıştı.','Komutanım, burası orası. {ad} burada kalmıştı.'],
 gecit:['{ad}: baskında geçidi tutan, senin de geri dönüp yanına gittiğin eski asker.','O gece döndün ya, ondan beri sana bir yer göstermek istiyorum.']},
hekim72:{
 gece:['{ev} pazarında kalabalık bir otacı kadını taşlamak üzereydi. Araya sen girmiştin.','Seni tanıdım. Çeşmenin başında araya giren sensin.'],
 karar:['Otacı {ad} ile yolda devrilmiş bir kervanın yaralılarını sarmıştınız. Ona orduna katılmasını söylemiştin, düşüneceğim demişti.','Kervanda bacağı tutan sensin. Düşündüm, dediğim gibi.'],
 cadir:['{ad} hekimin olurken üç şart koymuştu. İkincisi: düşman yaralısını da sarar.','{ev} pazarında üç şart saymıştım sana.'],
 toka:['Hekimin {ad}, ölen ağabeyinin paslı tokasını yanında taşıyor. Kurtardığı herkesi ona karşı tartıyor.','Sandığa en son koyduğum tokayı hatırlarsın.']},
saatci:{
 parca:['Saatçi {ad} handa sana uçacağını söylediği tahta bir kuş göstermişti. Bir yayla bir tel eksikti.','Siz şu saati söken ihtiyarla oturan yolcusunuz.'],
 bey:['Saatçi {ad} eskiden top dökermiş. Beyin adamları yeniden döksün diye onu {y2} götürmüştü.','İhtiyarı arayan sensin demek. Bir kuştan söz edip duruyor.'],
 ucus:['Saatçi {ad} adlı ustayı beyin elinden sen kurtarmıştın. Bir türlü uçuramadığı tahta bir kuşu var.','Handa sana “şu yayı tut, kedi yer” demiştim. Hatırladın mı?']},
izci72:{
 agac:['Gecelerdir heybenden ekmek eksiliyor, yerine tüyler ve taşlar bırakılıyordu. Bir de yol gösteren oklar.','(Yukarıda bir dal çıtırdadı.)'],
 uyari:['Geceleri heybenden ekmek alıp yerine taş bırakan kız. Onu bir ağacın tepesinde bulmuştun.','Benim! Ağaçtaki! Ekmeğine karşılık taş bırakan!'],
 isim:['Ağaçtaki kız seni bir pusudan korumuş, eskiden onu kullanan çeteye karşı yanında durmuştu.','O pusudan beri gitmedim, gördün mü?'],
 ondokuz:['{ad}: ağaçtan inip adını seninle seçen izcin. Eskiden bir çete onu yolcuları kandırmak için kullanırmış.','Sana anlatmıştım. Ben onların “gel buraya”sıydım.']},
anasi:{
 iz:['{ad} çeyiz sandığında, öldü bildiği anasının bir mektubunu bulmuştu. İzi {a2} pazarına çıkıyordu.','(Mektupta anlatılan narlı perdeyi arıyorsunuz.)'],
 ana:['{ad} ile, yıllardır öldü bildiği anasını arıyordunuz. Perdeci kadın {s3} hanının üst katını söylemişti.','({ad} elini tutuyor, bırakmıyor.)'],
 bulus:['{ad} yıllardır öldü bildiği anasını bulmuştu. Şimdi hep birlikte hancının karşısına çıkacaksınız.','Geleceğinizi haber aldım. Uyuyamadım.']},
yazma:{
 cesme:['{ev} pazarında yazmacı bir kadının yaş yazmasını yerden almış, elini boyamıştın. Akşam çeşmeye ineceğini söylemişti.','Elinizdeki boyadan tanıdım sizi.'],
 gece:['Yazmacı {ad} ile çeşme başında konuşmuştunuz. Perşembe akşamları ağabeyi kahvede olurmuş.','Çeşmedeki akşamdan beri sizi bekledim.'],
 abi:['Bir perşembe gecesi yazmacı {ad} ile tezgâhında gizlice buluşmuştun.','Perşembe gecesi o kepenkten çıkan sendin.'],
 nikah:['Yazmacı {ad} için ağabeyi yolunu kesmiş, kapıya gelmen için sana bir hafta vermişti.','Ağabeyimle pazarın ortasında konuştuğunuzu bütün şehir duydu.'],
 kiskan:['Yazmacı {ad} seninle evlenmek için şartını söylemiş, sen de evli olduğunu anlatmıştın.','Şu yazmacı kadın... {ad}, değil mi?']},
alacak:{kin:['Ölen denizcinin alacaklısı Kara {bor} seni sıkıştırmıştı. Borcun kalanı için denizcinin kızı {r} peşine düştü.','Babamın mağarasına birlikte girmiştik. Tanıdın beni.']},
reis:{
 pusu:['{a2} çetesinin reisi {reis} senin adamını dövdürmüş, sana nal işlemeli kanlı bir mendil yollamıştı.','Mendilimi aldın demek.'],
 ihanet:['{a2} reisi {reis} ile yolda el sıkışmış, kervanları bölüşmeye karar vermiştiniz.','Reis, benim! {reis} adamlarının dövdüğü çocuk!'],
 in:['{a2} reisi {reis}: adamını dövdüren, sana nal işlemeli mendil yollayan rakibin.','Yoldaki konuşmamız yarım kalmıştı.']},
usta:{
 bez:['Usta {ad} bir gece seni körüğün başına almış, birlikte demir dövmüştünüz. Duvarda, bezin altında bir şey asılıydı.','Körüğü çektiğin geceyi unutmadım.'],
 siparis:[UST,ON],iz:[UST,ON],kuyu:[UST,ON],hazine:[UST,ON],hatira:[UST,'Ustamla yarım kılıca bakan sizdiniz.'],
 eskici:['Usta {ad} yarım kılıcın dibinde efsane bir ustanın damgasını bulmuş, seni {a2} pazarındaki eskiciye yollamıştı.','(Cebinde kömürle çıkarılmış damga: kapalı bir göz.)'],
 degirmen:['Eskici, yarım kılıcın öteki yarısını söylemişti: {s3} yakınında eski bir değirmen, taşın mili kılıçtanmış.','(Çantanda kapalı göz damgasının kâğıdı.)'],
 haber:['Usta {ad} kılıcı bitirip oğlu {ogul} adlı askeri aramaya gitmişti. Önlüğünü sana bırakmıştı.','{ev} demircisinin dostu sizsiniz, değil mi?'],
 kestane:['Usta {ad}, oğlu {ogul} eliyle oyulmuş kabzanın içinde bir kâğıt bulmuştu. Kâğıt bu kestane ağacını gösteriyordu.','(Yarısı kömür, yarısı çiçek. Tarif edildiği gibi.)'],
 donus:['Kestanenin dibinde, usta {ad} için oğlunun sakladığı bir küple bir tabela bulmuştun.','Kestaneye gittin mi? Gözüm yolda kaldı.']},
tepe:{
 yamac:['{yad} sana yıllar önce kardeşini bir tepede bıraktığını anlatmıştı.','Sana anlattığım tepe... burası.'],
 sofra:['{yad} yirmi yıldır kaçtığı tepeye seninle çıkmış, kardeşini orada sağ bulmuştu.','Onu tepeye, bana getiren sendin.']},
kuskanat:{
 tezgah:['{yad} sana kayıp ablasını anlatmıştı. Elindeki tek iz, kanadı ters bir kuş.','(Tezgâhtaki kumaşlarda da kuşlar var.)'],
 ev:['{yad} yıllardır ablasını arıyordu. Kumaşçı, ters kanatlı kuşları işleyen kadının {s2} çalıştığını söylemişti.','({yad} iki adım arkanda, nefesini tutuyor.)'],
 donus:['{yad} on dokuz yıl aradığı ablasını {s2} bulmuştu.','Ablamı bulduğumuz gün yanımdaydın.']},
kopru:{
 dere:['{yad} sana yıkılan eski köprüsünü anlatmıştı. Yeniden bir köprü yapmaya karar vermişti.','(Ustan elindeki taşı bir türlü bırakmıyor.)'],
 gece:['{yad} iki köyün arasındaki dereye yeni bir köprü yapmaya başlamıştı. Elleri titriyordu.','O dere kenarında yanımda durmuştun.'],
 gecis:['{yad} köprüyü bitirmişti. İlk yüklü arabadan önceki gece üstünde oturup konuşmuştunuz.','O gece köprünün üstünde konuştuklarımız aklımda.']},
salgin:{
 ip:['{yad} sana kırk yıl önceki bir salgını anlatmıştı. Ustasını o köyde kaybetmiş.','Sana anlattığım köy bu.'],
 kuyu:['Hekimin {yad}, salgın yüzünden iple kapatılmış köye seninle girmişti.','İpi geçtiğimizden beri uyumadım.'],
 mezar:['Hekimin {yad} salgının aşağı mahallenin kuyusundan geldiğini bulmuş, kuyu kapatılmıştı.','Kuyu kapandı ya, köy nefes aldı.']},
sahte:{
 koy:['Bir tüccar, senin hiç almadığın malların parasını senden istemişti. Biri senin adınla geziyor.','(On iki battaniye, dört çuval un, bir çift çocuk ayakkabısı.)'],
 yuz:['Senin adınla veresiye mal alan adam, malları {a2} yakınındaki yoksul bir köye dağıtmıştı.','(Köşe masa, sırtı kapıya dönük. Köylü kadının dediği gibi.)'],
 dava:['{sahte}: senin adını kullanıp yoksullara mal dağıtan eski askerin. Onu bir handa bulmuştun.','Beni {sahte} yolladı. Onu tanırmışsınız.']},
mezar:{
 kim:['Bir taşçıda üstünde senin adın yazan bir mezar taşı görmüştün. Siyah örtülü bir kadın ısmarlamış.','(Taştaki gün hâlâ aklında.)'],
 gun:['{s2} iplik satan kadın, adı seninkiyle aynı olan asker oğlu için bir mezar taşı ısmarlamıştı.','Beni hatırladın. Taşı yaptıran kadın.']},
sandik:{
 demir:['Handa bir ihtiyar sana elli yıldır taşıdığı üç kilitli sandığı vermişti. Öteki anahtarlar iki eski arkadaşında.','(Sandığın içinde bir şey tıkırdadı.)'],
 torun:['Elli yıllık sandığın üç anahtarından ikisi sende. Sonuncusu, ölen arkadaşın torununda.','(Kucağında o üç kilitli sandık.)'],
 ac:['Elli yıllık sandığın üç anahtarı da tamamlanmıştı. Küs iki arkadaş bugün aynı yerde.','Sandığı kucağına ben vermiştim, hatırladın mı?']},
ninni:{
 tasci:['Yaşlı bir kadın sana evinizin ninnisini söylemiş, üstünde kurt damgası olan bir bakır tas vermişti.','(Tası çantandan çıkardın.)'],
 gece:['Bakırcı {bakir}, tasındaki kurt damgasının çok doğudaki yazılı taşlardan geldiğini söylemişti.','(Ninninin ezgisi yine dilinde.)']},
oteki:{
 rahip:['Bir divan kâtibi sana Tonyukuk’u soran başka bir kadını anlatmış, {a2} yolundaki yakılmış ibadethaneyi söylemişti.','(Rüzgârda hâlâ is kokusu var.)'],
 karsi:['Ölen rahibin çırağı sana Tonyukuk’un soyundan gelen iki adı göstermişti: biri senin, öteki {o}.','(Boynunda, kâtibin anlattığı yarım levha.)'],
 atolye:['{o}: senin gibi Tonyukuk’un soyundan gelen öteki varis. {s2}, arenada tanışmıştınız.','{s2}, kumun ortasında konuşmuştuk.'],
 kara:['Öteki varis {o} seni uyarmıştı: Kara Kâtip soyunuzdan gelenlerin adını defterine yazıp peşlerine düşüyor.','Sizi çoktandır bekliyordum.'],
 soz:['Öteki varis {o} ile Kara Kâtip’in defterini durdurmuştunuz. Geriye eski taşın yazısı kaldı.','Kâtibin masasından kurtulan sayfa bu, hatırladın mı?']},
miras:{
 mektup:['Öteki varis {o} doğuya, eski yazılı taşın olduğu bozkıra gitmişti.','(Zarfta kum var.)'],
 tas:['{o} bozkırdan yazmıştı: eski taşın yanına boş bir taş dikilmiş, ne yazılacağını sana soruyorlar.','Bozkıra gidecek taş için bekliyordum sizi.'],
 son2:['Taşçı, bozkıra gidecek taşa senin sözünü kazımıştı.','Handa masanın tozuna kurt çizen bendim.']},
mendil:{satis:['{ad} adlı bir çocuk pazarda sana {kadin} hatırası olan bir eşyayı çalıp kaçmıştı: {esya}.','(Tezgâhta gözün bir şeye takıldı.)']}
};
/* görev listesinde eksik kalan bölümler: [nereye, ne]. Sürprizi bozmaz */
var EK={hanci:{peste:['Yola çık, {ad} seninle','{ev} hanından uzaklaşın.'],yeniev:['Bir hana uğra','{ad} dinlenmek istiyor.'],uyan:['Hanın birinde uyanıyorsun','Hancının adamları {ad} ile yolunuzu kesmişti.'],barisma:['{ev} hanına uğra','Hancıyla hiç barışmadınız.']},
harita:{son3:['{ev} hanına uğra','{r} bir haber yollayacaktı.']},kefil:{kapi:['{ev} pazarına uğra','Kefil olduğun {ad} on gün istemişti.'],yillar:['{ad} adlı bezzazdan haber bekle','Onun için ödeşmiştin.']},
at:{adi:['Yola çık','Kulağı kesik ata bir ad gerek.'],gece:['Yola çık','{adi} yanında yürüyor.']},
rakip:{dedi:['Hanlara kulak ver','{ad} senin hakkında konuşuyormuş.'],yarali:['Yola çık','{ad} buralarda dolaşıyormuş.'],hesap:['Yola çık','{ad} adlı yaralıyı yolda bırakmıştın.']},
casus:{yol:['Yola çık, {y2} doğru','Mühürlü mektup cebinde.'],baskin:['Yola çık','Peçeli kadından ses yok.']},
nefer:{yazi:['Yola çık','{ad} okuma öğreniyor.'],gecit:['Yola çık','{ad} mektubunu kendi yazacak.'],kiraz:['Yola çık','{ad} evini özlüyor.']},
davut:{ates2:['Yola çık, gece ateşinde','Eski asker {ad} seni bekliyor.'],teklif:['Yola çık','{ad} bir şey düşünüyor.'],baskin:['Yola çık','{ad} kampta kaldı.'],sag:['Yola çık','{ad} yaralı.'],battaniye:['Yola çık','{ad} geçitte kaldı.'],ayni:['Yola çık','O geçit hâlâ aklında.'],gecit:['Yola çık','{ad} sana bir yer gösterecek.']},
hekim72:{gece:['Yola çık','Otacı kadın da yollarda.'],cadir:['Yola çık','{ad} artık hekimin.'],toka:['Yola çık','{ad} defter tutuyor.']},saatci:{ucus:['Yola çık','{ad} tahta kuşunu onarıyor.']},
izci72:{agac:['Yola çık','Heybenden ekmek alan kim?'],uyari:['Yola çık','Ağaçtaki kız peşinizde.'],isim:['Yola çık','Ağaçtaki kız kampın kenarında uyuyor.'],ondokuz:['Yola çık','{ad} tüy topluyor.']},
yazma:{abi:['{ev} pazarına uğra','{ad} ile konuştuğunu duyan olmuş.'],kiskan:['Hana dön','Eşin seni bekliyor.']},reis:{ihanet:['{ev} arka sokağına uğra','{reis} ile ortaklığınız sürüyor.']}};
Object.keys(EK).forEach(function(a){var I=N.IPU[a]=N.IPU[a]||{};Object.keys(EK[a]).forEach(function(d){if(!I[d])I[d]=EK[a][d];});});

var kac=function(c,e){try{return window.ekle(CITIES[c].ad,e);}catch(x){return (CITIES[c]||{}).ad||'';}};
var YR={han:'hanında',pazar:'pazarında',arena:'arenasında',demirci:'demircisinde',atolye:'atölyesinde',arka:'arka sokaklarında'};
var SY=['','Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On','On bir'];
function zaman(g){if(g<30)return g+' gün önce';if(g<360){var a=Math.round(g/30);return a>=12?'Bir yıl önce':SY[a]+' ay önce';}var y=Math.floor(g/365)||1;return (SY[y]||y)+' yıl önce';}
var yer=function(o){return !o?'':o.p==='yol'?'yolda':o.c&&CITIES[o.c]?CITIES[o.c].ad+' '+(YR[o.p]||'şehrinde'):'';};
function ozet(a,nk){var z=D()[a],n=N.ZN[a]&&N.ZN[a].d[nk],q=n&&(n.oz||(OZ[a]||{})[nk]);if(!z||!q)return null;var on=z.on,g=S.gun-(on?on.g:z.g);if(g<ARA)return null;var y=yer(on),c=function(x){return N.V(String(x).replace(/\{yr\}/g,y||'O gün'),z.v);};
  return {a:zaman(g)+(y?', '+y:'')+'. '+c(q[0]),s:c(q[1])};}

/* düğümleri sar: açılışta özet, geçişte iz */
function sar(a){var Z=N.ZN[a];Object.keys(Z.d).forEach(function(nk){var n=Z.d[nk],E=n.E;if(!E||E.oz82)return;E.oz82=1;var kur=E.kur,sec=E.sec,yol=n.yer==='yol';
  E.kur=function(){var k=kur.apply(this,arguments),o=null;try{o=ozet(a,nk);}catch(e){if(window.console)console.error('oz82',e);}if(o){k.oz82={anlat:k.anlat,soz:k.soz};k.anlat=o.a;k.soz=o.s;k.sec=[['Hatırlıyorum.','oz82']];}return k;};
  E.sec=function(k,o){if(k==='oz82'){var x=kur.call(E);return {devam:{anlat:x.anlat,soz:x.soz,sec:x.sec}};}
    var z=D()[a],d0=z&&z.d,g0=z&&z.g,r=sec.apply(this,arguments);z=D()[a];if(z&&(z.d!==d0||z.g!==g0||r&&!r.devam&&!r.kavga))z.on={n:nk,k:k,c:S.sehir,p:yol?'yol':n.yer,g:S.gun};return r;};});}
Object.keys(N.ZN).forEach(sar);
{var _ek=N.ekle;N.ekle=function(a){_ek.apply(this,arguments);sar(a);};}
window.__oz82={ozet:ozet,OZ:OZ,zaman:zaman,yer:yer,ARA:ARA,ad:function(a){return (N.ZN[a]&&N.ZN[a].isim)||AD[a]||'';}};
})();
