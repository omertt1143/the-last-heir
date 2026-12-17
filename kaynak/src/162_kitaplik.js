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
kitapBitir=function(k){const K=KITAPLAR[k];S.okunan=S.okunan||[];IL()[k]=N(k);payVer(k,true);if(!S.okunan.includes(k))S.okunan.push(k);enerjiYenile(30);return `${K.yazar}, ${K.ad} kitabını bitirdin: ${kitapNot(K)}.`;};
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
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='okubol'){S.aktif=null;const id=a.kitap,K=KITAPLAR[id];if(K&&!okundu(id)){const O=ko(id),n=N(id);IL()[id]=Math.min(n,(IL()[id]||0)+1);const i=IL()[id];const son=i>=n;
   let kaz=payVer(id,son);const R={id,i,n,baslik:O.bol[i-1][0],ders:O.bol[i-1][1],kaz,bitti:son};enerjiYenile(8);
   if(son){S.okunan=S.okunan||[];if(!S.okunan.includes(id))S.okunan.push(id);enerjiYenile(30);R.soz=O.soz;S.sozler=S.sozler||[];if(O.soz&&!S.sozler.includes(O.soz))S.sozler.push(O.soz);
    if(O.siir){try{S.oz133=S.oz133||{bil:{},des:[],oku:{},din:{},hab:{}};S.oz133.bil=S.oz133.bil||{};if(!S.oz133.bil[O.siir]){S.oz133.bil[O.siir]=1;const e=(window.__eser133||[]).find(x=>x.id===O.siir);R.siir=e?`${e.ad} (${e.sair})`:'yeni bir şiir';kaz.push(['📜 Şiir öğrenildi',true]);}}catch(e){}}
    kaz.push(['💡 Yeni bir söz öğrendin',true]);try{gunlukYaz(`${K.ad} kitabını bitirdin.`);}catch(e){}}
   kazan('bilgi',2);S.kitapSon170=R;}
  kaydet();render();return;}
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
window.__kt170={KO,kitaplikHTML,bolumOku,kac,N};
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent=`
.kraf{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:4px 0;overflow-y:auto;max-height:calc(100vh - 230px);padding:2px}
.kbtn{background:none;border:0;padding:0;display:flex;flex-direction:column;gap:3px;align-items:stretch;color:inherit;font:inherit}
.kbtn small{font-size:10.5px;text-align:center;color:#e9dcc0}.kbtn.bitti .kpk{filter:saturate(.55) brightness(.85)}
.kpk{position:relative;aspect-ratio:3/4;border-radius:4px 8px 8px 4px;background:linear-gradient(90deg,rgba(0,0,0,.45) 0 7%,rgba(255,255,255,.08) 7% 9%,transparent 9%),linear-gradient(160deg,var(--kc),#140c06);border:1px solid #c9a24a;box-shadow:2px 3px 6px rgba(0,0,0,.5),inset 0 0 0 3px rgba(201,162,74,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 6px 6px 10px;text-align:center;color:#f5e6c0}
.kpk .ki{font-size:19px}.kpk b{font-size:10px;line-height:1.15;margin-top:3px}.kpk small{font-size:9px;opacity:.8;margin-top:2px}
.kpk.b{width:96px;flex:0 0 96px}.kpk.b .ki{font-size:28px}.kpk.b b{font-size:12px}
.kil{display:block;height:6px;border-radius:4px;background:rgba(255,255,255,.15);overflow:hidden}.kil i{display:block;height:100%;background:linear-gradient(90deg,#c9a24a,#ffe08a)}
.kt170 .kust{display:flex;gap:10px;align-items:flex-start;background:rgba(0,0,0,.45);border-radius:10px;padding:8px}
.kt170 .koz{margin:0;font-size:13px;line-height:1.4;color:#f2e6cc}.kt170 .kkaz{margin:6px 0 0;font-size:11.5px;color:#c8d8b8}.kt170 .kbas{margin:0 0 4px;font-weight:700;color:#ffe08a;font-size:13.5px}
.kt170 .kilb{background:rgba(0,0,0,.4);border-radius:8px;padding:6px 8px;display:flex;flex-direction:column;gap:3px;font-size:12px;color:#e9dcc0}
.kt170 .kbol{margin:0;padding:6px 10px 6px 12px;list-style:none;background:rgba(0,0,0,.4);border-radius:8px;font-size:12.5px;color:#cbbd9c;line-height:1.55}.kt170 .kbol li.ok{color:#9fe09a}.kt170 .kbol li.sira{color:#ffe08a;font-weight:700}
.kt170 .kbol button{background:none;border:0;color:#9fe09a;font:inherit;padding:0;text-align:left}.kt170 .kbol button small{color:#c8b88a;font-size:10.5px;margin-left:4px}
.kok .ksayfa{flex:0 1 auto;min-height:52vh;overflow-y:auto;background:linear-gradient(#f4e8cc,#e9d9b2);color:#3a2812;border-radius:6px;padding:14px 16px 10px;box-shadow:inset 0 0 30px rgba(120,80,30,.35),0 3px 10px rgba(0,0,0,.5);border:1px solid #b8955a}
.kok .kbb{margin:0 0 8px;font-weight:700;font-size:13px;color:#7a2e1c;text-align:center;letter-spacing:.3px}.kok .kmetin{margin:0;font-size:17px;line-height:1.72;text-align:justify;font-family:Georgia,'Times New Roman',serif}.kok .kno{margin:8px 0 0;text-align:center;font-size:11px;color:#8a6a3a}
.kok .kgez{grid-template-columns:1fr 1fr!important}.kok .kbit{border-color:#ffe08a!important}
.kt170 .ksoz{margin:0;background:rgba(60,40,10,.7);border:1px solid #c9a24a;border-radius:8px;padding:7px 9px;font-size:13px;color:#ffe9b0;text-align:center}
`;document.head.appendChild(st);}}catch(e){}
})();
