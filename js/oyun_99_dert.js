/* DERTLER (Ömer, 29 Aralık): bir kadının rastgele haber yerine sırayla gelen kendi hikâyesi. Metinler oyun_99_soz_dert.js.
   · Kişi S.dt99[ad]={id, b:{bayraklar}, sus, bul}. Mektubun yolu, sıklığı, puanı oyun_54'ündür; burası yalnız sıradaki bölümü ve kâğıdı verir.
   · Oyuncu erkekken çalışır. Evlenince ya da başkasına varınca hikâye durur. Savaş ve kuşatma mektupları araya girebilir.
   · Üç dosya düzeni: uzun hikâyeler DERT_SOZ (soz_dert, soz_dert2) + DERT_YER + DERT_ZN; kısa hikâyeler DERT_KISA metnindedir (soz_dk1…), biçimi soz_dk1'in başındadır.
   · Aynı anda en çok IKI hikâye yürür: üçüncü kadınınki, sürenlerden biri bitince ya da 150 gün susunca başlar. O zamana kadar olağan mektup yazar.
   · Son mektubunun üstünden 50 gün geçmişse yeni bölümün başına bir kez hatırlatma (hat) girer.
   · Edirne: 6. mektupta söz verilirse "edsahit" (oyun_67 zinciri) Bursa hanında Seyit'i buldurur; 90 gün gidilmezse şahit gelmez. Zar yoktur. */
(function(){
'use strict';
var F=window.__fl54,S0=window.DERT_SOZ,N=window.__zn67;if(!F||!S0||window.__dt99)return;
var D=function(){return S.dt99=S.dt99||{};},BEK=90,IKI=2;
var YER={edirne:{c:'edirne',tur:'han',zn:'edsahit',son:function(b){return b.yol?'8b':'8a';}},nurnberg:{c:'nurnberg',tur:'han',zn:'nurtanik',son:function(b){return b.kac?'8b':'8a';}},
 istanbul:{c:'istanbul',tur:'lord',kim:'Hanedan kızı',ara:80/* son mektup, anlattığı günler geçince gelir */,zn:'istabip',son:function(b){return b.razi?'8b':'8a';}},
 halep:{c:'halep',tur:'dul',kim:'Kocası kayıp',bag:1/* hikâyesi bitmeden evlenemez */,ara:30,zn:'haldavud',son:function(b){return b.git?'8b':'8a';}}};
Object.assign(YER,window.DERT_YER||{});
/* kısa hikâyeler: metinden çözülür */
var KSR=function(x){var ch=x[0]==='?'||x[0]==='!'?x[0]:'',m=ch&&/^[?!](\w+) (.*)$/.exec(x);return m?{f:m[1],d:ch==='!',t:m[2]}:{t:x};};
String(window.DERT_KISA||'').split('\n').forEach(function(r){r=r.trim();if(!r||r.slice(0,2)==='//')return;var c=r[0],v=r.slice(1).trim(),K=KSR._k,B=KSR._b;
 if(c==='@'){var h=v.split('|').map(function(x){return x.trim();}),ad=h[0]+'_'+(h[1]==='lord'?'l':'s');if(S0[ad]||YER[ad]){if(window.console)console.error('dert iki kez',ad);}
  K=KSR._k=S0[ad]={kisa:1,b:[],yuz:{},hat:'',don:'',bekle:'Mektubun geldi.'};YER[ad]={c:h[0],tur:h[1],kim:h[2]||'',adlar:h[3]?h[3].split(','):null,kisa:1,tas:{},son:function(b){return b.b&&!b.a?'b':'a';}};K.y=YER[ad];KSR._b=null;}
 else if(!K)return;
 else if(c==='=')K.hat=v;
 else if(c==='#'){B=KSR._b={id:v,L:[],o:[]};B.m=(function(L){return function(b){return L.filter(function(x){return !x.f||!!b[x.f]!==x.d;}).map(function(x){return x.t;});};})(B.L);K.b.push(B);}
 else if(c==='>')B.L.push(KSR(v));
 else if(c==='-'){var o=v.split('|').map(function(x){return x.trim();});B.o.push([o[0],+o[1],o[2],o[3]==='x'?'x'+B.id:o[3]||undefined]);}
 else if(c==='!'){if(v.slice(0,3)==='don')K.don=v.slice(4);else K.yuz[v[0]]=v.slice(2);}
 else if(c==='~'){var t=v.split('|');K.y.tas[t[0].trim()]={c:t[1].trim(),kim:(t[2]||'').trim()};}
 else if(window.console)console.error('dert satırı',r);});
var uygunK=function(k,c){return k.sehir===c&&k.cins==='k'&&!k.evli&&!k.baska&&!/^(zn|k161_)/.test(k.id);};
/* hikâyenin sahibi: o şehirdeki hancının kızı; yoksa henüz tanışılmamış kız hancının kızı olur, o da yoksa yeni biri eklenir */
function kur(){if(!S||S.cins==='kadin'||!S.kisiler||!S.kisiler.length)return;Object.keys(YER).forEach(function(a){var y=YER[a],d=D()[a];if(d||!CITIES[y.c])return;
 var L=S.kisiler.filter(function(k){return uygunK(k,y.c)&&(k.tur==='lord')===(y.tur==='lord');}),k=L.find(function(k){return k.tur===y.tur&&!(y.bag&&k.tanis);}),kim=y.kim||(y.tur==='han'?'Hancı '+ekle(HANLAR[y.c][1],'in')+' kızı':'');
 if(k&&y.kim)k.kim=y.kim;/* gerçek hükümdarın kızı diye yazılmaz: hikâye uydurmadır */
 if(!k&&y.tur!=='lord'){k=L.find(function(k){return !k.tanis&&!k.konus&&!k.gonul;});if(k){k.tur=y.tur;k.yer=y.tur==='tuccar'?'tuccar':'han';if(y.adlar)k.ad=y.adlar[k.yas%y.adlar.length];k.kim=kim;if(y.tur==='dul')k.yas=Math.max(24,k.yas);else if(k.yas>25)k.yas=20+k.yas%5;}}
 if(!k&&y.tur!=='lord'&&window.kisiEkle){window.kisiEkle({cins:'k',tur:y.tur,sehir:y.c,kim:kim});k=S.kisiler[S.kisiler.length-1];if(!k||k.sehir!==y.c)return;k.tanis=false;if(y.tur==='tuccar')k.yer='tuccar';if(y.tur==='dul')k.yas=Math.max(24,k.yas);if(y.adlar)k.ad=y.adlar[k.yas%y.adlar.length];}
 if(k&&y.bag){k.kim=kim;k.yas=Math.max(25,k.yas);}
 if(k)D()[a]={id:k.id,b:{}};});}
function kimin(w){if(!w||w.sv||!S||S.cins==='kadin'||!S.dt99)return null;return Object.keys(S.dt99).find(function(a){return S0[a]&&S.dt99[a].id===w.k.id;})||null;}
var sid=function(a,i){return 'dert.'+a+'.'+i;},sah=function(a){return N&&N.D()[YER[a].zn];};
/* cevapların bayrakları yazışmanın kendi t.bay'ındadır; şahidin sonucu zincirden gelir */
function bay(a,w){var b=Object.assign({},F.T(w.key).bay),z=sah(a);if(b.bul)b.sr=z&&z.v.r||'';return b;}
var kotu=function(b){return Object.keys(b).reduce(function(n,x){return n+(/^x\d/.test(x)&&b[x]?x==='x4'?2:1:0);},b.sr==='korku'?1:0);};
/* 1–6 sırayla, 6'da söz verildiyse zincirin sonucu beklenir, sonra 7 ve sonlardan biri */
function siraA(a,b,g,yedi){
 if(YER[a].kisa){var n=S0[a].b.map(function(x){return x.id;}).filter(function(x){return /^\d/.test(x);}).find(function(x){return !g(x);});return n||(g('a')||g('b')||g('c')?null:kotu(b)>=2?'c':YER[a].son(b));}
 var L=['1','2',a==='edirne'?b.sok?'3a':'3b':'3','4','5','6'],i=L.find(function(x){return !g(x);});if(i)return i;
 if(!g('7')){if(b.bul&&!b.sr){var z=sah(a);if(!z)z=N.basla(YER[a].zn);if(S.gun-z.g<BEK)return 'bekle';z.d='son';z.v.r='gec';}return '7';}
 return g('8a')||g('8b')||g('8c')?null:kotu(b)>=3?'8c':YER[a].ara&&S.gun-yedi<YER[a].ara?'bekle':YER[a].son(b);}
/* şu an yürüyen öteki hikâyeler */
var suren=function(a){return Object.keys(S.dt99||{}).filter(function(x){if(x===a||!S0[x]||S.dt99[x].sus)return false;var w=F.kim('k:'+S.dt99[x].id);if(!w||w.es||w.k.baska)return false;var t=S.yz54&&S.yz54.th&&S.yz54.th[w.key];
 if(!t||!t.gor||!t.gor[sid(x,'1')]&&!S.yz54.kuy.some(function(q){return q.key===w.key&&/^dert\./.test(q.sid||'');}))return false;if((S0[x].kisa?['a','b','c']:['8a','8b','8c']).some(function(i){return t.gor[sid(x,i)];}))return false;
 var son=Math.max.apply(null,[0].concat((t.mkt||[]).map(function(m){return m.g||0;})));return S.gun-son<150;}).length;};
/* undefined: hikâyesi yok ya da bitti (olağan mektuplar) · null: bekliyor ya da küs · {id}: sıradaki bölüm */
function sira(w,durum){var a=kimin(w);if(!a)return undefined;var d=S.dt99[a];if(d.sus)return null;if(w.es||durum)return undefined;var t=F.T(w.key);if(!t.gor[sid(a,'1')]&&suren(a)>=IKI)return undefined;var i=siraA(a,bay(a,w),function(x){return !!t.gor[sid(a,x)];},t.gor[sid(a,'7')]||0);return i===null?undefined:i==='bekle'?null:F.coz().hepsi[sid(a,i)]||undefined;}
var surer=function(w){return sira(w)!==undefined;};
/* başlamış hikâye, gönül düşse de sonuna varır */
var devam=function(w){var a=kimin(w);return !!(a&&F.T(w.key).gor[sid(a,'1')]&&sira(w));};
/* kocası kayıp kadın: kâğıdı gelene, yani son mektuba kadar bağlıdır */
var bagli=function(w){var a=kimin(w);if(!a||!YER[a].bag)return false;var g=F.T(w.key).gor;return !['8a','8b','8c'].some(function(i){return g[sid(a,i)];});};
/* hikâye sürerken ailesi ona ayrıca görücü getirmez (oyun_99_ask) */
var icinde=function(w){var a=kimin(w);return !!(a&&F.T(w.key).gor[sid(a,'1')]&&surer(w));};
function ekleS(h){if(S&&S.cins==='kadin')return;Object.keys(S0).forEach(function(a){S0[a].b.forEach(function(x){h[sid(a,x.id)]={id:sid(a,x.id),g:'dert',dert:a,min:0,ad:x.id,et:['m'],n:[{h:[],o:x.o.map(function(o){return {t:o[0],p:o[1],k:o[2],b:o[3]||null};})}]};});});}
/* kâğıt: karşılık + bölüm + imza; rastgele haber ve kapanış girmez */
function kagit(w,q){var a=kimin(w);if(!a)return null;if(q.tepki&&!q.sid&&S0[a].kisa&&!S0[a].b.some(function(x){return F.T(w.key).gor[sid(a,x.id)];}))return null;var m=/^dert\.(\w+)\.(\w+)$/.exec(q.sid||'');if(!m&&(q.sid||q.gen||q.ak||!surer(w)))return null;
 var P=q.tepki?[q.tepki]:[];if(m&&/^[2-9]/.test(m[2])&&S0[a].hat&&!S.dt99[a].h){var L=F.T(w.key).mkt.filter(function(x){return !x.b;}),s0=L.length&&L[L.length-1];if(s0&&S.gun-s0.g>50){S.dt99[a].h=1;P.unshift(S0[a].hat);}}
 if(m)P=P.concat(S0[a].b.find(function(x){return x.id===m[2];}).m(bay(a,w),w,F.T(w.key)));if(!P.length)P=[S0[a].bekle];return {p:P,im:w.ad};}
/* mektup eline geçmeden: Bursa'ya taşınma, küsme */
function once(q){var m=/^dert\.(\w+)\.(8[abc]|[abc])$/.exec(q.sid||''),d=m&&S.dt99&&S.dt99[m[1]];if(!d)return;var tz=(YER[m[1]].tas||{})[m[2]];if(tz){var kt=S.kisiler.find(function(x){return x.id===d.id;});if(kt){if(CITIES[tz.c])kt.sehir=tz.c;if(tz.kim)kt.kim=tz.kim;}}
 if(m[2]==='c'){d.sus=1;return;}if(m[2]==='8a'||YER[m[1]].kisa||YER[m[1]].tas&&m[2]!=='8c')return;if(m[2]==='8c'){d.sus=1;if(m[1]==='istanbul'){var e=S.kisiler.find(function(x){return x.id===d.id;});if(e){e.baska=1;e.evli=true;}}/* paşayla evlendi */}else if(m[1]==='edirne'){var k=S.kisiler.find(function(x){return x.id===d.id;});if(k&&CITIES.bursa){k.sehir='bursa';k.kim='Edirneli hancının kızı';}}else if(m[1]==='halep'){var a=S.kisiler.find(function(x){return x.id===d.id;});if(a&&CITIES.ankara){a.sehir='ankara';a.kim='Antepli dokumacı';}}else if(m[1]==='istanbul'){var h=S.kisiler.find(function(x){return x.id===d.id;});if(h)h.kim='Dul sultan';}}
/* yüz yüze: o günkü hâline göre bir kez söylenen söz; küsse yanına gitmek barıştırır */
function yuz(w){var a=kimin(w);if(!a)return '';var d=S.dt99[a];if(d.sus){if(w.k.baska)return '';d.sus=0;return S0[a].don;}if(w.es)return '';var t=F.T(w.key),n=0;for(var i=1;i<=8;i++)if(['','a','b','c'].some(function(h){return t.gor[sid(a,i+h)];}))n=i;
 var L=S0[a].yuz,k=S0[a].kisa?n:n<2?0:n<4?2:n;if(!L[k]||n>6)return '';d.y=d.y||{};if(d.y[k])return '';d.y[k]=1;return L[k];}
if(N)N.ekle('edsahit',{ana:1,isim:'Ahırın şahidi',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'bursa'};},
 ipucu:{gel:['Bursa’da handa kervancı Seyit’i bul','Edirne’deki ahırda ne gördüğünü kadıya söylemeli.']},
 d:{gel:{yer:'han',c:1,davet:'Ahır kapısına yakın masada bir kervancı oturuyor. Hancı “Seyit” diye seslendi, adam başını kaldırmadı.',kim:'Seyit|Kervancı',tip:'tuccar',rol:'kervan_tuccari',yas:46,a:{
  bas:['Yanına oturdun. Edirne lafını duyunca ekmeği elinden bıraktı.','Ben bir şey görmedim. Rıdvan’ın amcası mütevelli. O adamlar isterse bir daha hiçbir handa atıma ot vermezler.',[['Bir şey görmediysen ahırın kapısını niye açtın?','soz'],['Yolunu, atının otunu ben öderim. (120 akçe)','para','120'],['Ya gelirsin ya da seni ben götürürüm.','korku'],['Seni zorlayamam.','yok']]],
  soz:['Uzun süre cevap vermedi. Masadaki ekmek kırıntılarını topladı.','Kapıyı açtım, “Atım huysuz” dedim. Başka bir şey diyemedim. Kız elinden kan aka aka yanımdan geçti. Benim de kızım var. Üç gecedir o cümleyi düşünüyorum, “Atım huysuz.”',[['Kadıya da bunu anlat. Eksiksiz, fazlasız.','gel']]],
  gel:['Külahını aldı, atına bakmaya kalktı.','Yarın çıkarım. Ot vermezlerse vermesinler, at da biraz zayıflar.',0,{git:'son',is:function(v){v.r='iyi';}}],
  para:['Parayı saydı, kuşağına soktu. Sonra bir daha saydı.','Gelirim. Gördüğümü söylerim. Ama kadı sorarsa parayı da söylerim, haberin olsun.',0,{para:-120,git:'son',is:function(v){v.r='para';}}],
  korku:['Etrafına baktı. Han birden sessizleşti, kimse sizden yana bakmıyordu.','Gelirim, gelirim. Rıdvan’dan kaçtım, sana tutuldum. Gelirim dedim ya.',0,{git:'son',is:function(v){v.r='korku';}}],
  yok:['Rahatladı, sonra rahatladığına utandı.','Kıza söyle... Yok, bir şey söyleme.',0,{git:'son',is:function(v){v.r='gec';}}]}}}});
if(N)N.ekle('nurtanik',{ana:1,isim:'Dördüncü tabak',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'nurnberg'};},
 ipucu:{gel:['Nürnberg’de handa meclisin kâtibiyle konuş','O gece ne yediğin mektuplarda yazıyor.']},
 d:{gel:{yer:'han',c:1,davet:'Köşede yazı yazan adam başını kaldırdı, sana baktı, sonra önündeki defterde bir satır aradı.',kim:'Kâtip|Meclisin kâtibi',tip:'tuccar',yas:52,a:{
  bas:['Kâtip kaleminin ucunu sildi, karşısındaki sandalyeyi gösterdi.','Demek dördüncü tabak sizsiniz. Defterde adınız var ama sizi gören yok. O gece burada mıydınız?',[['Buradaydım.','burada'],['Değildim. Siz o kızın neden kaçtığını sorun.','dogru'],['Karıştırıyorsunuz, o adam ben değilim.','yok']]],
  burada:['Yazmadı. Gözünü yüzünden ayırmadı.','Güzel. Ne yediniz?',[['Mercimek çorbası. Bitiremedim.','iyi'],['Et yedim, güzeldi.','yanlis'],['Bir şey yemedim, yorgundum.','yanlis']]],
  iyi:['Kalemi hokkaya bıraktı. Yüzünde gülümsemeye benzer bir şey vardı.','Yarım kalmıştı, evet. O tabağı ben gördüm. İyi yolculuklar, efendim. Hancının kızına söyleyin, yazısı güzelmiş.',0,{git:'son',is:function(v){v.r='iyi';}}],
  yanlis:['Defteri yavaşça kapattı, koltuğunun altına aldı.','O tabakta mercimek vardı. Yarım kalmıştı. Yazık, kız iyi yazıyor.',0,{git:'son',is:function(v){v.r='yanlis';}}],
  dogru:['Arkadaki masada konuşma kesildi. Kâtip sesini alçalttı.','Volkmar’ın hırsız dediği kız mı? ... Ablam da hizmetçiydi. Bir gece o da eve tek ayakkabıyla geldi, kimse sormadı. Anlatın. Bu sefer yazıyorum.',0,{git:'son',is:function(v){v.r='dogru';}}],
  yok:['Omuz silkti, satırın yanına bir işaret koydu.','O zaman böyle bir adam hiç gelmemiş. Ben de öyle yazarım.',0,{git:'son',is:function(v){v.r='gec';}}]}}}});
if(N)N.ekle('istabip',{ana:1,isim:'Paşanın hekimi',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'istanbul'};},
 ipucu:{gel:['İstanbul’da handa paşanın hekimini bul','Konağa neden gittiğini bir o biliyor.']},
 d:{gel:{yer:'han',c:1,davet:'Köşede tek başına içen yaşlı bir adam var. Yanında hekim çantası duruyor, ağzı bağlı.',kim:'Hekim|Behzad Paşa’nın hekimi',tip:'tuccar',yas:60,a:{
  bas:['Seni görünce çantasını ayağıyla masanın altına itti.','Paşa sağlam. Turp gibi. Soran herkese böyle söylüyorum, sana da söyledim, güle güle.',[['Nigâr Hatun’u kadıya çıkaracaklar.','nigar'],['Bildiğini söyle, 150 akçe senin.','para','150'],['Konuşmazsan her gece içtiğini paşa duyar.','korku'],['Rahatsız ettim, kusura bakma.','yok']]],
  nigar:['Bardağı ağzına götürdü, içmeden geri koydu.','O kadın bana yirmi yıl çorba yolladı. Paşa hasta. Ciğeri bitmiş. Baharı görür, güzü göremez. Söylersem ekmeğimden olurum. Söylemezsem de o kadın...',[['Doğrusunu yaz, altına adını koy.','iyi']]],
  iyi:['Çantasından kâğıt çıkardı. Eli titriyordu, yazısı titremedi.','Al. Yirmi yılın çorbası. Paşaya da ben söylerim, benden duysun.',0,{git:'son',is:function(v){v.r='iyi';}}],
  para:['Parayı saymadan cebine attı, sana doğru eğildi.','Hasta. Ciğeri. Güze çıkmaz. Bunu sana söyledim ama yazmam. Kâğıt isteyen başka hekim bulsun.',0,{para:-150,git:'son',is:function(v){v.r='para';}}],
  korku:['Ayağa kalktı, sandalyesi devrildi. Bütün han dönüp baktı.','Sağlam dedim ya! Sağlam! Duydunuz, hepiniz duydunuz!',0,{git:'son',is:function(v){v.r='korku';}}],
  yok:['Arkandan uzun süre baktı.','Sen de sormadın, ha. ... Peki.',0,{git:'son',is:function(v){v.r='gec';}}]}}}});
if(N)N.ekle('haldavud',{ana:1,isim:'Konya’daki keçeci',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'konya'};},
 ipucu:{gel:['Konya’da handa keçeci Davud’u bul','Sağ ayağını sürüyor, konuşurken yere bakıyor.']},
 d:{gel:{yer:'han',c:1,davet:'Bir adam hana keçe getirdi. Sağ ayağını sürüyor. Küçük bir kız eteğini tutmuş, arkasından geliyor.',kim:'Davud|Keçeci',tip:'delikanli',rol:'koylu',yas:36,a:{
  bas:['Halep deyince keçeleri yere bıraktı. Kıza “Sen kapıda bekle” dedi.','Halil mi yolladı seni? ... Değil. O zaman o yolladı. İyi mi? ... Yok, söyleme.',[['Senin adına mektup yazıp onu bağlı tutuyorlar.','dogru'],['Kadıya gel, boşadığını söyle, 200 akçe al.','para','200'],['Dört yıl beklettin. Kemiklerini kırarım.','korku'],['Yanlış adam, kusura bakma.','yok']]],
  dogru:['Uzun süre yere baktı.','Ben mektup yollamadım. Kervanı soydular, sermaye gitti, utandım, dönemedim. Bir yıl dedim, iki oldu. Sonra burada bir ev... Kızı gördün. Beni ölmüş bilirse ona daha kolay olur sandım.',[['Kolay olmamış. Kadıya gel, kendin söyle.','iyi']]],
  iyi:['Üstündeki yün tozunu silkti, kalktı.','Bugün giderim. Ona söyle, mührü bilerek bırakmadım. Sandığın altında unutmuşum. Bunu bilsin yeter.',0,{git:'son',is:function(v){v.r='iyi';}}],
  para:['Paraya baktı, sonra kapıda bekleyen kıza baktı. Parayı aldı.','Gidelim kadıya. Paradan ona söz etme.',0,{para:-200,git:'son',is:function(v){v.r='para';}}],
  korku:['Geri çekildi, keçelere takıldı. Kapıdaki kız ağlamaya başladı.','Tamam, tamam! Yarın giderim. Yarın. Bağırma, çocuk korkuyor.',0,{git:'son',is:function(v){v.r='korku';}}],
  yok:['Arkandan seslendi, sonra vazgeçti.','Yok bir şey. ... Yolun açık olsun.',0,{git:'son',is:function(v){v.r='gec';}}]}}}});
Object.keys(window.DERT_ZN||{}).forEach(function(z){if(N)N.ekle(z,window.DERT_ZN[z]);});
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')kur();}catch(e){if(window.console)console.error('dt99',e);}return r;};}
{var _k=kisilerKur;kisilerKur=function(){var r=_k.apply(this,arguments);try{kur();}catch(e){}return r;};}
window.__dt99={kur:kur,kimin:kimin,sira:sira,surer:surer,devam:devam,icinde:icinde,bagli:bagli,YER:YER,suren:suren,ekle:ekleS,kagit:kagit,once:once,yuz:yuz,bay:bay,sus:function(w){var a=kimin(w);return !!(a&&S.dt99[a].sus);}};
})();
