/* HABERLE GELEN OLAYLAR ve UZUN HİKÂYELER
   1) Davet: karşılaşma birden açılmaz; önce altta bir haber çıkar ("Handa sana bakan bir kadın var"), gidip gitmemek oyuncudadır. Gidince kısa bir yürüyüş sahnesi, sonra konuşma. Yanına kendi gelenler (GELEN) doğrudan açılır.
   Düğümde kos(v): o şart sağlanana kadar bekler · yl:1: yüz, yoldaşın yüzüdür (v.yad) · fon:'arka/harabe.jpg': sahne resmi.
   2) Zincir (ZN): günlere, şehirlere yayılan hikâyeler. S.zn67[ad] = {d: düğüm, g: gün, v: değişkenler}. Düğüm:
      {yer:'han'|'pazar'|'arena'|'yol', c: şehir işlevi, bek: en az gün, davet, dogrudan, kim, tip, yas, a:{bas:[anlatım, söz, [[cevap, anahtar, engel]…], etki]}}
      etki.git: sonraki düğüm ('son' biter) · etki.dama:[zorluk, kazanınca, kaybedince] · etki.kavga:{ad,hasar,can,w,l} · etki.is(v): özel iş.   Gönül işleri 18 yaşından önce açılmaz. */
(function(){
'use strict';
var O=typeof window!=='undefined'&&window.__ol161;if(!O||window.__zn67)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var kac=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});},R=Math.random,sec1=function(L){return L[Math.floor(R()*L.length)];};
var kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},sAd=function(c){return (CITIES[c]||{}).ad||'';},ek=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};

/* ================= 1) DAVET ================= */
var GELEN={yankesici:1,harac:1,hayran:1,dedikodu:1,sarhos:1,dervis:1,cocuk:1,kadin:1,arama:1};
var DV={bakan:'Köşedeki masada bir adam seni yan gözle süzüyor.',bilek:'Bir masada bilek güreşi var, kalabalık bağırıyor. Kazanan nefer seni gösteriyor.',nadir:'Pelerinli bir satıcı sana avcunu açıp kapatıyor; içinde bir şey parladı.',toy:'Bir delikanlı uzaktan hareketlerini taklit ediyor, elinde tahta bir kılıç.',ulak:'Yolun kenarında ölü bir at, yanında kımıldayan biri var.',kervan:'İleride çamura saplanmış bir araba, başında bağıran bir adam.'};
var YUR={lord:['kart/arka/avlu.jpg','Avluyu geçiyorsun…'],han:['kart/mekan/han.jpg','Masaların arasından geçiyorsun…'],pazar:['kart/mekan/pazar.jpg','Kalabalığı yarıp yaklaşıyorsun…'],arena:['kart/arka/arena.jpg','Kum ayağının altında gıcırdıyor…'],demirci:['kart/mekan/demirhane.jpg','Örsün sesine doğru yürüyorsun…'],arka:['kart/arka/sokak.jpg','Dar sokağa giriyorsun…'],yol:['kart/arka/orman.jpg','Atını o yana çeviriyorsun…'],kamp:['kart/mekan/cadir.jpg','Ateşin başına oturuyorsun…']};
var ilkCumle=function(s){s=String(s||'');var m=/^(.{18,150}?[.!?…])(\s|$)/.exec(s);return m?m[1]:s.slice(0,140);};
var bul=function(id,yol){return (yol?O.YOL:O.OLAY).find(function(e){return e.id===id;});};
var asilBas=O.olayBaslat,kart=null;
function yuru(yer,yazi,son){if(!DOM){son();return;}var y=YUR[yer]||YUR.han,d=document.createElement('div');d.id='yr67';d.innerHTML='<i style="background-image:url('+y[0]+')"></i><p>'+kac(yazi||y[1])+'</p>';document.body.appendChild(d);var b=0,f=function(){if(b)return;b=1;son();setTimeout(function(){d.classList.add('sn');setTimeout(function(){d.remove();},350);},60);};d.onclick=f;setTimeout(f,1500);}
/* olayı aç: davetli olan haber kartıyla bekler */
function cagir(E,yol,o){o=o||{};var id=E.id;if(!DOM||o.dogrudan||GELEN[id]){asilBas(E,yol);if(o.ek)Object.assign(S.olay161,o.ek);return true;}
  var k=E.kur();S.dv67={id:id,yol:yol?1:0,pn:S.panel||null,c:S.sehir,m:o.davet||!k.dv80&&DV[id]||ilkCumle(k.anlat),kim:k.kim&&k.ad?k.ad:k.ad,p:k.p,gun:S.gun};E._k=k;if(window.__rs65&&/^rs_/.test(id)&&S.rs65&&S.rs65.g)delete S.rs65.g[id.slice(3)];
  if(yol&&S.aktif){S.aktif.durdu=true;S.aktif.bekle218=true;}return false;}
function dvBitir(git){var d=S.dv67;S.dv67=null;if(kart){kart.remove();kart=null;}if(!d)return;if(!git)sonP=(S.panel||null)+'|'+S.sehir;var E=bul(d.id,d.yol),dev=function(){if(d.yol&&S.aktif){S.aktif.bekle218=false;S.aktif.durdu=false;try{zamanla();}catch(e){}}};
  if(!git||!E){var o=S.ol161=S.ol161||{son:{},gun:-99};o.gun=S.gun;if(/^rs_/.test(d.id)){S.rs65.er=S.rs65.er||{};S.rs65.er[d.id]=S.gun+40;}if(/^zn_/.test(d.id)){var z=S.zn67[E.zn];if(z)z.er=S.gun+3;}else o.son[d.id]=S.gun;dev();kaydet();render();return;}
  yuru(d.yol?'yol':(E.yurYer||S.panel||'han'),E.yuru,function(){if(d.yol&&S.aktif)S.aktif.bekle218=false;asilBas(E,!!d.yol);if(E._k){Object.assign(S.olay161,{ad:E._k.ad,kim:E._k.kim,p:E._k.p,v:E._k.v,anlat:E._k.anlat,soz:E._k.soz,sec:E._k.sec});E._k=null;}kaydet();render();});}
function kartCiz(){if(!DOM)return;var d=S&&S.ekran==='oyun'&&S.dv67;if(d&&!d.yol&&(S.panel!==d.pn||S.sehir!==d.c||S.mod!=='sehir')){S.dv67=null;d=null;}if(d&&d.yol&&!S.aktif){S.dv67=null;d=null;}
  var gz=d&&!S.olay161&&!S.konusma&&!S.duello&&!S.savas&&!S.enc&&!S.mola&&!S.yerOlay;if(!gz){if(kart){kart.remove();kart=null;}return;}if(kart&&kart._d===d.id)return;if(kart)kart.remove();
  kart=document.createElement('div');kart.id='dv67';kart._d=d.id;var yz='';try{yz=portre(Object.assign({},d.p,{uid:'dv'}));}catch(e){}
  kart.innerHTML='<span class="y">'+yz+'</span><p>'+kac(d.m)+'</p><div><button type="button" data-g="1">'+(d.yol?'Yaklaş':'Yanına git')+'</button><button type="button" data-g="0">'+(d.yol?'Yoluna devam et':'Şimdi değil')+'</button></div>';
  kart.onclick=function(e){e.stopPropagation();var b=e.target.closest('[data-g]');if(b)dvBitir(b.dataset.g==='1');};document.body.appendChild(kart);}
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{kartCiz();}catch(e){if(window.console)console.error('dv67',e);}return x;};}
if(DOM){setInterval(function(){try{if(typeof S!=='undefined'&&S&&(S.dv67||kart))kartCiz();}catch(e){}},500);
var st=document.createElement('style');st.textContent='#dv67{position:fixed;left:10px;right:10px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:140;max-width:460px;margin:0 auto;display:grid;grid-template-columns:64px 1fr;gap:4px 12px;align-items:center;padding:12px;border-radius:16px;background:var(--card,#12305f);border:2px solid var(--accent,#e6bd62);color:var(--fg,#f4efe2);box-shadow:0 10px 30px #000a;animation:dv67 .35s ease-out}#dv67 .y{width:64px;height:76px;border-radius:12px;overflow:hidden;border:1px solid var(--accent,#e6bd62)}#dv67 .y svg{width:100%;height:100%;display:block}#dv67 p{margin:0;font-size:16.5px;line-height:1.35}#dv67 div{grid-column:1/3;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}#dv67 button{min-height:48px;font:inherit;font-size:16px;border-radius:12px;border:1px solid var(--accent,#e6bd62);background:#0004;color:inherit;margin:0}#dv67 [data-g="1"]{background:linear-gradient(#f0cd7c,#c8973c);color:#2a1a05;font-weight:700}@keyframes dv67{from{opacity:0;transform:translateY(24px)}}'+
'#yr67{position:fixed;inset:0;z-index:99995;background:#0a0705;overflow:hidden;transition:opacity .35s}#yr67.sn{opacity:0}#yr67 i{position:absolute;inset:-4%;background:center/cover;animation:yr67 1.7s ease-in forwards}#yr67 p{position:absolute;left:0;right:0;bottom:16%;margin:0;text-align:center;font-size:20px;font-style:italic;color:#f4efe2;text-shadow:0 2px 10px #000,0 0 4px #000}@keyframes yr67{0%{transform:scale(1) translateY(0);filter:brightness(.55)}25%{transform:scale(1.13) translateY(7px)}50%{transform:scale(1.27) translateY(-3px)}75%{transform:scale(1.42) translateY(8px)}100%{transform:scale(1.6);filter:brightness(.8)}}@media(prefers-reduced-motion:reduce){#yr67 i,#dv67{animation:none}}';document.head.appendChild(st);}

/* ================= 2) ZİNCİRLER ================= */
var D=function(){return S.zn67=S.zn67||{};};
var komsu=function(c){try{var L=komsular(c).filter(function(x){return !DENIZ_YOL.includes(yolAnahtar(c,x));});return L.length?sec1(L):sec1(komsular(c));}catch(e){return Object.keys(CITIES).find(function(x){return x!==c;});}};
var kisi=function(v){return (S.kisiler||[]).find(function(k){return k.id===v.kid;});};
var gon=function(v,n){var k=kisi(v);if(k)k.gonul=Math.max(0,Math.min(100,(k.gonul||0)+n));};
function evlendir(v){var k=kisi(v);if(!k)return;k.gonul=Math.max(80,k.gonul||0);if(S.es){return;}k.evli=true;S.es=k.id;S.esGun=S.gun;try{gunlukYaz(k.ad+' ile evlendin.');}catch(e){}S.dugun={es:k.id,ipek:S.donanim&&S.donanim.kiyafet==='ipek',m:'Kimsenin inanmadığı düğün oldu. '+k.ad+' ile evlendin. '+(v.kacti?'Yolda, handa, kavgada kazandın onu.':'Bir dama tahtasının iki yanında başladı her şey.')};}
/* bayılıp en yakın şehrin hanında uyanma */
function bayil(v){var a=S.aktif,c=S.sehir;if(a&&a.tur==='yol')c=(a.p||0)>.5?a.to:a.from;S.aktif=null;S.sehir=CITIES[c]?c:S.sehir;S.mod='sehir';S.panel='han';UI.sekme='harita';UI.hanSek=null;S.can=25;S.para=Math.round(S.para*.85);v.uy=S.sehir;}
var EV=function(){return S.cins==='kadin'?{e:'oğlu',m:'oğlumu',i:'oğlan',cins:'e',tip:'delikanli',b:'Hancının oğlu',o:'oğlum'}:{e:'kızı',m:'kızımı',i:'kız',cins:'k',tip:'kiz',b:'Hancının kızı',o:'kızım'};};
var ZN={
/* ---- Hancının kızı ---- */
hanci:{oran:75,bas:'goz',sart:function(){return S.gun>=8&&!S.es&&resit();},kur:function(){var e=EV(),ad=adSec(kul(),e.cins),b='';try{b=HANLAR[S.sehir][1];}catch(x){}var v={c:S.sehir,ad:ad,baba:b||adSec(kul(),'e'),evlat:e.e,evladimi:e.m,evladim:e.o,kiz:e.i,tip:e.tip,cins:e.cins};return v;},
 d:{
 goz:{yer:'han',davet:'Tezgâhın arkasından biri sana bakıyor. Göz göze gelince tepsiyi yanlış masaya bıraktı: hancının {evlat}.',tipv:1,kim:'{ad}|Hancının {evlat}',a:{
  bas:['Tepsiyi alıp yanından geçerken bilerek yavaşladı.','Şu masaya şerbet götürecektim, size getirdim. Olan oldu. İçecek misiniz, geri mi alayım?',[['Yanlış masa en doğrusuymuş.','guzel'],['Bana mı bakıyordun?','baktin'],['Geri al.','geri']]],
  guzel:['Kulakları kızardı, ama gitmedi.','Laf hazır demek. Buradan geçenlerin hepsinin lafı hazır. Siz yarın da burada mısınız, yoksa lafınız kalıp siz mi gidiyorsunuz?',[['Yarın da buradayım.','kal'],['Yolcuyum. Ama dönerim.','don']]],
  baktin:['Tepsiyi göğsüne siper etti.','Ben kapıya bakıyordum! Siz kapının önündeydiniz! ... Üç gündür kapının önündesiniz.',[['Kapı güzelmiş demek.','kal'],['Adın ne?','don']]],
  kal:['Mutfaktan babasının sesi geldi. Gitmek zorunda kaldı, ama kapıda döndü.','Adım {ad}. Babama söylemeyin adımı bildiğinizi. Yani... biliyor tabii adımı.',0,{git:'iki',is:function(v){var k=tanit(v,28);}}],
  don:['Bir an düşündü, tepsiden bir ceviz alıp masana koydu.','{ad}. Bu ceviz sizde kalsın. Dönünce geri isterim, yerseniz borçlu kalırsınız.',0,{git:'iki',is:function(v){tanit(v,30);v.ceviz=1;}}],
  geri:['Şerbeti geri aldı. Bir yudum kendisi içti, sana bakarak.','Peki. Güzeldi, haberiniz olsun.',0,{git:'son'}]}},
 iki:{yer:'han',c:1,bek:3,davet:'{ad} merdivenin altında seni bekliyor. Eliyle “gel” dedi, sonra elini sakladı.',tipv:1,kim:'{ad}|Hancının {evlat}',a:{
  bas:['Merdivenin altı karanlık, un çuvalları var. Fısıldıyor.','Bütün gün yukarıda çarşaf katlıyorum, pencereden yolu görüyorum. Herkes gidiyor. Ben gidenlerin çarşafını katlıyorum. Siz nerelerden geçtiniz? Bir yer anlatın. Kısa olsun, babam sayıyor.',[['Karda gördüğüm bir köyü anlat.','koy'],['“Sen nereye gitmek isterdin?”','sen'],['“Yol sandığın gibi değil.”','yol']]],
  koy:['Gözlerini kapatıp dinledi. Bitince açmadı hemen.','Çatılardan duman çıkıyor muydu? ... Tamam. Bu gece onu düşünerek katlayacağım.',[['Bir gün birlikte görürüz.','soz'],['(Elini tut.)','el']]],
  sen:['Bunu ona kimse sormamıştı, belli. Uzun düşündü.','Denize. Ama kenarına değil, ortasına. Hiçbir kapının olmadığı bir yere.',[['Seni götürürüm.','soz'],['(Elini tut.)','el']]],
  yol:['Yüzüne dikkatle baktı.','Yalan söylemiyorsunuz. Gelenlerin hepsi güzel anlatıyor. Siz üşüdüğünüzü söylediniz. ... Ben üşürüm, olsun.',[['Bir gün birlikte görürüz.','soz'],['(Elini tut.)','el']]],
  soz:['Yukarıdan bir tahta gıcırdadı. Babası.','Söz demeyin. Söz deyince inanıyorum. Bir daha gelin, o zaman deyin.',0,{git:'baba',is:function(v){gon(v,22);}}],
  el:['Eli un içindeydi. Çekmedi. Yukarıda bir tahta gıcırdadı.','Şimdi sizin eliniz de un oldu. Babam görürse ikimizi de pişirir.',0,{git:'baba',is:function(v){gon(v,26);}}]}},
 baba:{yer:'han',c:1,bek:3,davet:'Hancı {baba} tezgâha bir dama tahtası koydu. Gözünü senden ayırmıyor.',kim:'{baba}|Hancı',tip:'hanci',yas:58,a:{
  bas:['Etraftaki masalar sessizleşti.','Otur. Un çuvalımda senin elinin izi var. Kırk yıllık hancıyım, izden anlarım. {evladimi} ne sanıyorsun sen?',[['Onu istiyorum. Usulünce.','iste'],['Sadece konuştuk.','kon'],['(Sus ve otur.)','iste']]],
  kon:['Hancı kaşını kaldırdı. Merdivende bir etek hışırtısı durdu.','Sadece konuştunuz. Şu merdivende duran bunu duydu, haberin olsun.',[['Yanlış söyledim. Onu istiyorum.','iste'],['(Kalk ve git.)','git']]],
  git:['Kapıdan çıkarken arkandan kimse bakmadı. Bakan vardı da, pencereden.','Hah. Bir çarşaf daha.',0,{git:'son',is:function(v){gon(v,-30);}}],
  iste:['Taşları tek tek dizdi. Elleri büyük, ama taşı incitmiyor.','Anasını ben bu tahtada aldım babasından. Usulümüz bu. Yenersen {evladim} senin, düğünü de benden. Yenilirsen bir daha merdivenin altına inmezsin.',[['▶ Damaya otur','oyna'],['Hazır değilim, başka gün.','sonra']]],
  sonra:['Hancı taşları toplamadı, üstüne bir bez örttü.','Tahta burada duruyor. Ama {kiz} her gün aynı yerde durmaz.',0,{git:'baba'}],
  oyna:['','',0,{dama:[2,'yendin','yenildin']}],
  yendin:['Son taşı aldığında han ayağa kalktı. Hancı tahtaya uzun uzun baktı, sonra kendi kuşağından bir anahtar çıkardı.','On yedi yıldır yenilmemiştim. Bu, çeyiz sandığının anahtarı. Ona iyi bak. ... Sandığa demiyorum.',0,{git:'son',is:function(v){gon(v,30);evlendir(v);}}],
  yenildin:['Hancı son taşını aldı, ama gülmedi. Merdivende biri koşarak yukarı çıktı.','İyi oynadın. Yetmedi. Söz sözdür, yolcu.',0,{git:'kacis',is:function(v){gon(v,8);}}]}},
 kacis:{yer:'han',c:1,bek:2,davet:'Atının eyerinde katlanmış bir çarşaf buldun. İçinden bir ceviz düştü. Arka kapı aralık.',tipv:1,kim:'{ad}|Arka kapıda',a:{
  bas:['{ad} arka kapıda, sırtında küçük bir bohça. Belli ki bütün gece uyumamış.','Bana sormadınız. İkiniz tahtanın başında beni oynadınız, ikiniz de sormadınız. Şimdi siz sorun.',[['Benimle kaçar mısın?','kac'],['Haklısın. Bir daha oynarım, bu sefer senin için.','tekrar'],['Babanın sözü sözdür. Kal.','kal']]],
  kac:['Cevap vermedi. Senden önce ata yürüdü. Atın yanında durup ilk kez güldü.','Bohçayı üç gün önce hazırladım. Sormayacaksınız diye korktum. Hadi, babam horozla kalkar!',0,{git:'peste',is:function(v){gon(v,20);v.kacti=1;}}],
  tekrar:['Bohçayı yere bıraktı, üstüne oturdu.','Damayı bana babam öğretti. Onu bir kere yendim, kimseye söylemedik. Hep sağdan açar, solu unutur. Bunu ben söylemedim.',0,{git:'rovans',is:function(v){gon(v,14);}}],
  kal:['Kapıyı yavaşça kapattı. Çarşafı geri almadı.','(Kapının arkasından) Ceviz sizde kalsın.',0,{git:'son',is:function(v){gon(v,-20);}}]}},
 rovans:{yer:'han',c:1,bek:2,davet:'Hancı {baba} dama tahtasının başında oturuyor. Karşısındaki iskemle boş.',kim:'{baba}|Hancı',tip:'hanci',yas:58,a:{
  bas:['Gözlerinin altı morarmış. O da uyumamış.','Üç gecedir yukarıda ağlayan yok. Susan var. Susanı bilirim, anası da böyle susardı. Otur. Bu son.',[['▶ Damaya otur','oyna'],['Oynamaya gelmedim. Onu dinledin mi hiç?','dinle']]],
  oyna:['','',0,{dama:[1,'yendin','yenildin']}],
  dinle:['Hancı cevap vermedi. Merdivene baktı, sonra yavaşça ayağa kalkıp yukarı çıktı. Uzun süre inmedi. İnince ikisi birlikteydi.','Kırk yıldır soruyorum “ne içersin” diye. Bir ona sormamışım. ... Al götür. Yok, götürme. Birlikte gidin, o biliyor nereye.',0,{git:'son',is:function(v){gon(v,30);evlendir(v);}}],
  yendin:['Hancı solu yine unuttu. Kaybedince gülmeye başladı, gözleri doldu.','Solu sana o söyledi. Bir o bilir çünkü. ... Demek seni seçmiş. Oyun bahaneydi zaten.',0,{git:'son',is:function(v){gon(v,30);evlendir(v);}}],
  yenildin:['Tahtayı kapattı. Merdivende bohçalı bir gölge vardı, bu sefer saklanmadı.','(Yukarıdan bir ses) Baba, ben gidiyorum. İster yensin, ister yenilsin. (Hancı hiçbir şey söylemedi. Kapıyı açık bıraktı.)',0,{git:'peste',is:function(v){gon(v,20);v.kacti=1;}}]}},
 peste:{yer:'yol',bek:1,dogrudan:1,kim:'Bıyıklı adam|Hancının adamı',tip:'haydut',a:{
  bas:['Akşama doğru atları sulamak için kamptan uzaklaştınız, {ad} ve sen. Çalılıktan dört adam çıktı. Tanıdık yüzler: hanın hamalları.','Yavaş ol yolcu. Babası “{evladimi} kaçırdı” diyor. Biz de “getiririz” dedik. Bizi yıkarsan yol senin, o da seninle. Yıkılırsan o bizimle.',[['⚔ Önüme geçin bakalım.','kavga'],['Kimse kimseyi kaçırmadı. Ona sorun.','sor'],['Arkanıza bakın. {dostr} orada, kılıç ustası. Bana borcu var.','usta',0,function(){var z=D().harita;return z&&(z.d==='son3'||z.d==='son')&&!z.v.kus;}],['Kaç akçeye döner gidersiniz?','para']]],
  usta:['{dostr} atından inmedi bile. Yalnız kılıcını kınından bir parmak çıkardı, geri itti. Adamlar o sesi tanıdı.','({dostr}) Dört kişi mi? Ders on akçe. Kırk eder. Yoksa eve mi? ... Eve. İyi. (Sana) Mağarada bana “yalnız gelmedin” yazmıştı babam. Sen de gelmedin.',0,{git:'yeniev',is:function(v){gon(v,15);}}],
  sor:['{ad} atından indi, adamların önüne yürüdü.','Beni kaçıran yok, Hasan Ağa. Ben kaçtım. Çocukken seni de ben kaçırmıştım, hatırla, babam sopayla kovalarken. (Adamlar birbirine baktı. En yaşlısı kılıcını indirdi, ama bıyıklı indirmedi.)',[['⚔ Yalnız sen misin? Gel.','kavga1']]],
  para:['Bıyıklı kese lafını duyunca durdu, ama {ad} de duymuştu.','Yüz akçe de, gözümüz kör olsun.',[['Ver (100 akçe)','ode','100'],['⚔ Param da yok, onu da vermem.','kavga']]],
  ode:['Adamlar gitti. {ad} uzun süre konuşmadı.','Yüz akçe. Babam bir atı da yüz akçeye almıştı. ... Şaka yapıyorum. Yarısı şaka.',0,{para:-100,git:'yeniev',is:function(v){gon(v,-12);}}],
  kavga:['','',0,{kavga:{ad:'Hancının adamları',hasar:12,can:120,ek:2,w:'yendin',l:'yenildin'}}],
  kavga1:['','',0,{kavga:{ad:'Bıyıklı adam',hasar:10,can:85,ek:0,w:'yendin',l:'yenildin'}}],
  yendin:['Adamlar topallaya topallaya gitti. Biri dönüp şapkasını çıkardı.','(Uzaktan) Helal olsun! Babasına “fırtına çıktı, bulamadık” deriz!',0,{git:'yeniev',is:function(v){gon(v,15);}}],
  yenildin:['Son gördüğün şey {ad} oldu: sana koşuyordu, biri kolundan tuttu. Sonra hiçbir şey.','(Bir hanın tavanı. Tanımadığın bir ses: “Yaşıyor bu. Su getirin.”)',0,{git:'uyan',is:bayil}]}},
 yeniev:{yer:'han',cd:1,bek:1,davet:'{ad} pencerenin önünde, dışarıdaki yabancı şehre bakıyor. Seni çağırdı.',tipv:1,kim:'{ad}|Yanında',a:{
  bas:['Handaki çarşafa dokundu, köşesini düzeltti, sonra kendine güldü.','Bak, ilk defa bir çarşafı ben katlamadım. Yarın sabah ben gidenlerden olacağım. Şimdi sıra sizde, merdivenin altında bir söz vardı, söylemenize izin vermemiştim.',[['Söz. Denizin ortasına kadar.','evet'],['Acele etmeyelim, birbirimizi tanıyalım.','bekle']]],
  evet:['Handakiler alkışladı, kimse sizi tanımıyordu. Hancı, bu şehrin hancısı, bir kazan pilav getirdi.','Tanık lazım. Kimsemiz yok burada. ... Şu köşedekiler olur mu? Siz! Tanığımız olun!',0,{git:'barisma',is:function(v){gon(v,20);evlendir(v);}}],
  bekle:['Başını salladı, kırılmadı, tersine rahatladı.','Olur. Ben bugün bir kapıdan çıktım zaten, bir günde iki kapı çok. Buralarda bir iş bulurum. Bana yazın.',0,{git:'son',is:function(v){gon(v,10);var k=kisi(v);if(k){k.sehir=S.sehir;k.kim='Seninle kaçan '+k.ad;}}}]}},
 uyan:{yer:'han',cd:1,bek:0,dogrudan:1,kim:'Han sahibi|Seni yolda bulmuşlar',tip:'hanci',yas:60,a:{
  bas:['Başın zonkluyor. Kesen hafiflemiş, kaburgaların sarılı.','Kervancılar getirdi seni. Bir şey sayıklıyordun, “{ad}” diye. Bir de avcunda bu vardı, açamadık. (Avcunda bir bez parçası: bohçanın ucu.)',[['Yanımdaki nerede? Gördünüz mü?','nerede'],['Kim yaptı biliyorum.','biliyorum']]],
  nerede:['Hancı başını salladı.','Dört adam geçmiş, ortalarında biri varmış, elleri bağlı değilmiş ama yüzü bağlıymış, öyle dediler. {ev} tarafına gitmişler. Önce iyileş.',0,{git:'ara'}],
  biliyorum:['Kalkmaya çalıştın. Duvar tuttu seni.','{ev} yolu uzun evlat, bu hâlle atına bile binemezsin. İki gün yat. Kaçan geri kaçar, bulunur.',0,{git:'ara'}]}},
 ara:{yer:'han',c:1,bek:1,davet:'Hancı {baba} seni görünce elindeki testiyi yere bıraktı.',kim:'{baba}|Hancı',tip:'hanci',yas:58,a:{
  bas:['Hanın yarısı ayağa kalktı. Hamallar kapının önünü kesti.','Hangi yüzle geldin? O burada değil. Boşuna yukarı bakma, pencere de boş.',[['Nereye gönderdin onu?','nere'],['Beni öldürmeye mi yolladın onları?','oldur'],['(Çarşıdaki bezzaza sor. Sana bir “on gün” borcu var.)','bezzaz',0,function(){var z=D().kefil;return z&&z.v.iyi>=2;}],['(Avcundaki bez parçasını tezgâha koy.)','bez']]],
  bezzaz:['Bezzaz seni görünce tezgâhın üstünden atladı.','On gün! Siz! Bir {kiz} mı? Dün halası için kumaş aldılar benden, beyaz, on iki arşın. Kim alır on iki arşın beyaz kumaşı, pencereden inmeyecekse? {hala}!',0,{git:'hala'}],
  nere:['Hancı cevap vermedi. Ama ahırın kapısında bir çocuk sana iki parmağını gösterdi, sonra güneye baktı.','Çık git hanımdan.',[['(Çocuğun yanına git. 5 akçe.)','cocuk','5'],['(Kapıda bekle, sabaha kadar.)','bekle']]],
  oldur:['Hancının yüzü değişti. Hamallara döndü, onlar yere baktı.','“Getirin” dedim ben. “Dokunun” demedim. ... Kaburgan mı? (Sesi alçaldı.) Yine de söylemem yerini.',[['(Ahırdaki çocuğun yanına git. 5 akçe.)','cocuk','5'],['(Kapıda bekle, sabaha kadar.)','bekle']]],
  bez:['Bezi tanıdı. Karısının eski perdesiydi o. Eline aldı, uzun süre bırakmadı.','Anası o perdenin arkasından bakardı bana. ... Halasında. {hala}. Ben söylemedim. Git, yağmurdan önce git.',0,{git:'hala',is:function(v){v.af=1;}}],
  cocuk:['Çocuk parayı saydı, birini geri verdi.','Dört yeter. {ad} abla bana hep börek verirdi. Halasına götürdüler, {hala}. “Ararsa söyle” dedi. Ararsan diye her gün kapıya baktım.',0,{para:-4,git:'hala'}],
  bekle:['Sabaha karşı kapı açıldı. Hancı elinde iki tasla çıktı, yanına oturdu. Kar başlamıştı ya da öyle geldi sana.','Ben de onun anası için dedesinin kapısında beklemiştim. Üç gece. Sen bir gecede üşüttün. ... {hala}. Halasında. Çorbanı iç, öyle git.',0,{git:'hala',is:function(v){v.af=1;}}]}},
 hala:{yer:'han',cx:1,bek:0,davet:'Han penceresinden karşı evi görüyorsun. İkinci kattan bir çarşaf sarkıyor, köşesi bağlı: bohça düğümü.',tipv:1,kim:'{ad}|Pencerede',a:{
  bas:['Çarşafın altında durdun. Pencere açıldı. {ad} seni gördü, bir şey demedi, yüzünü iki eliyle kapattı, sonra açtı.','Geç kaldınız! On bir çarşaf bağladım, on ikincisi yetmedi! Yaşıyorsunuz! Önce bunu söylemeliydim, yaşıyorsunuz!',[['Atla, tutarım.','atla'],['Kapıdan gireceğim. Bu sefer kapıdan.','kapi']]],
  atla:['Atladı. Tuttun. Kaburgan bir daha kırıldı, ikiniz de çamura oturdunuz, gülmekten kalkamadınız.','Tuttunuz! Çok kötü tuttunuz! Bir daha hiç bırakmayın!',0,{can:-5,git:'barisma',is:function(v){gon(v,30);evlendir(v);}}],
  kapi:['Kapıyı yaşlı halası açtı. Seni süzdü, sargını gördü, kenara çekildi.','Üç gündür yemek yemiyor bu {kiz}. Kapıdan gelen ilk adamsın. Ötekiler hep pencereye bakardı benim zamanımda. Gir.',0,{git:'barisma',is:function(v){gon(v,34);evlendir(v);v.af=1;}}]}},
 barisma:{yer:'han',c:1,bek:60,davet:'Hancı {baba} kapıda. Elinde bir çeyiz sandığının anahtarı var, vermeye geldi sanki, ama uzatamıyor.',kim:'{baba}|Kayınpederin',tip:'hanci',yas:60,a:{
  bas:['Saçı daha beyaz. Tahtayı tezgâhtan kaldırmış, ilk defa.','{ad} iyi mi? ... Yemek yiyor mu? Üşür o, belli etmez. Ben bir şey sormuyorum, laf olsun diye söylüyorum.',[['Gel, kendin sor.','gel'],['İyi. Seni soruyor.','iyi'],['Adamların kaburgamı kırdı.','kir']]],
  gel:['O hafta han ilk kez kapandı. Kapıda bir yazı: “{baba} evladını görmeye gitti.” Yazı yamuktu, acele yazılmıştı.','Ne götüreyim? Çorba götürülmez. ... Çorba götürürüm.',0,{nam:6,git:'son',is:function(v){gon(v,20);}}],
  iyi:['Hancı arkasını döndü, bardakları sildi. Hepsi temizdi.','Soruyor demek. Hah. Duman kaçtı gözüme. Şu ocağı yaptıramadım.',0,{git:'son',is:function(v){gon(v,12);}}],
  kir:['Başını eğdi. Kuşağından anahtarı çıkarıp tezgâha koydu.','Kırdı. Ben de altı aydır her gece o sesi duyuyorum, orada değildim ama duyuyorum. Bu sandığın anahtarı. Bir de tahta. Bir daha oynarız, bu sefer bir şeyine değil.',0,{para:120,git:'son',is:function(v){gon(v,10);}}]}}
 }},
/* ---- Haritanın yarısı ---- */
harita:{oran:70,bas:'denizci',sart:function(){return S.gun>=25;},kur:function(){var c2=komsu(S.sehir),c3=komsu(c2);if(c3===S.sehir)c3=c2;return {c:S.sehir,ad:adSec(kul(),'e'),r:adSec(kul(c2),'k'),c2:c2,c3:c3};},
 d:{
 denizci:{yer:'han',davet:'Üst kattan öksürük sesi geliyor. Çırak yanına gelip fısıldadı: “Hasta denizci sizi istiyor. Neden siz, bilmiyorum.”',kim:'{ad}|Hasta denizci',tip:'tuccar',yas:66,a:{
  bas:['Oda tuz ve ilaç kokuyor. İhtiyar denizci yastığının altından yırtık bir kâğıt çıkardı.','Merdiveni çıkarken her basamakta durdun. Acele etmeyen adam arıyordum. Bu bir haritanın yarısı. Öteki yarısı kızımda, konuşmuyoruz. On iki yıldır.',[['Neden konuşmuyorsunuz?','neden'],['Harita nereyi gösteriyor?','nere'],['Bunu bana neden veriyorsun?','ben']]],
  neden:['Denizci tavana baktı.','Ben gömüyü seçtim, o babasını istedi. İkimiz de bulamadık. {r}, adı. {s2}, arenada kılıç dersi verir. Ona “{ad} dönüş yolunu unuttu” de. Anlar.',[['Söylerim.','al']]],
  nere:['Denizci güldü, öksürdü, yine güldü.','Yarısı bende dedim ya! Denizin bittiği yeri gösteriyor, başladığı yer kızımda. {r}. {s2}, arenada.',[['Bulurum onu.','al']]],
  ben:['Elini kâğıdın üstünden çekmedi.','Çünkü önce haritaya değil, bana baktın. Ötekiler hep kâğıda bakıyor.',[['Kızına ne söyleyeyim?','neden']]],
  al:['Kâğıdı verdi. Parmakları bir an bırakmadı.','Bulursan bir şey isteme benden, ben çoktan gitmiş olurum. Ona ver payımı. Bir de... “kızım” de ona. Benim yerime bir kere.',0,{git:'kiz'}]}},
 kiz:{yer:'arena',cx2:1,bek:0,davet:'Arenanın ortasında bir kadın üç talebeyi birden yere serdi. Bileğinde bir denizci düğümü var.',kim:'{r}|Kılıç ustası',tip:'kiz',yas:33,a:{
  bas:['Tahta kılıcı sana attı, havada tuttun.','Ders on akçe, laf bedava, ikisini birden isteyen çok dayak yer. Ne istiyorsun?',[['“{ad} dönüş yolunu unuttu.”','soz'],['Haritanın öteki yarısını.','harita']]],
  soz:['Kılıç elinden kaydı. Talebeler sustu.','... Yaşıyor mu? (Cevabını yüzünden okudu.) On iki yıl bir özür bekledim. Bilmece yollamış. Tam o işte. Tam babam.',[['Bana “kızım” dememi söyledi. Onun yerine.','kizim'],['Birlikte gidelim, haritanın sonuna.','bir']]],
  harita:['Kılıcın ucu boğazına değdi.','Bir hazine avcısı daha. Al yarını, kendin çöz. Benim yarımı ancak beni yenersen görürsün.',[['⚔ Kabul.','kavga'],['Dur. Baban ölüyor. O yolladı beni.','soz']]],
  kavga:['','',0,{kavga:{ad:'{r}',hasar:12,can:100,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['Nefes nefese yere oturdu, gülüyordu.','Babam gibi dövüşüyorsun: inatçı ve kör. Al. Ama ben de geliyorum, tek başına yolu bulamazsın.',0,{git:'magara'}],
  yenildin:['Seni kaldırdı, tozunu silkeledi.','Kötüydün. Ama üç kere kalktın. Tamam. Birlikte gidiyoruz, haritayı ben tutarım.',0,{git:'magara'}],
  kizim:['Bir süre hiçbir şey demedi. Sonra talebelerine döndü, sesi çatladı.','Ders bitti bugün. (Sana) Kaç gün yol? Atım hazır. Hayır, hazır değil. Yarım saat ver bana.',0,{git:'magara',is:function(v){v.yumusak=1;}}],
  bir:['Kuşağından katlanmış bir kâğıt çıkardı, seninkinin yanına koydu. Yırtık yerleri birbirine değdi.','On iki yıldır taşıyorum bunu, bir kere bile açmadım. Bak şu işe. {s3} kıyısı.',0,{git:'magara'}]}},
 magara:{yer:'yol',bek:1,davet:'{r} atını durdurdu, haritayı göğe tuttu. “Burası. Şu kayanın gölgesi, tam burası.”',kim:'{r}|Yol arkadaşın',tip:'kiz',yas:33,yuru:'Kayaların arasından aşağı iniyorsunuz…',a:{
  bas:['Mağara dar, su dizine kadar. En dipte bir sandık, üstünde bir çocuk ayakkabısı duruyor.','Bu... benim ayakkabım. Kaybettim diye ağlamıştım. Buraya koymuş. Neden buraya koyar insan?',[['Sandığı aç.','ac'],['Önce ayakkabıyı al.','ayak']]],
  ac:['Sandıkta altın azdı, kâğıt çoktu: on iki yılın mektupları, hiçbiri yollanmamış. Hepsi “Sevgili {r}” diye başlıyor.','Aptal ihtiyar. Aptal, aptal... Bunları yollasaydı altına gerek kalmazdı.',[['Altını böl, mektuplar senin.','bol'],['Hepsi senin.','hepsi'],['Altını al, git.','al']]],
  ayak:['Ayakkabının içinde bir not vardı: “Buraya kadar geldiysen yalnız gelmedin. Yanındakine de teşekkür et.”','(Notu iki kere okudu, sana uzattı.) Seni görmüş gibi. Teşekkür ederim. İşte, ettim, baba.',[['Sandığı açalım.','ac']]],
  bol:['Altını avuçla böldünüz, saymadan.','Dört yüz akçe eder bu yarı. Babamın yanına gidiyorum. Yetişirsem ona bağıracağım. Yetişmezsem de bağıracağım.',0,{para:400,git:'son3'}],
  hepsi:['{r} başını iki yana salladı, sonra kabul etti. Kendi kılıcını çıkarıp sana uzattı.','O zaman bu senin. On iki yıldır bununla kendime kızıyordum. Artık lazım değil.',0,{nam:15,k:{dovus:20},git:'son3',is:function(v){v.dost=1;}}],
  al:['Altını aldın. {r} seni durdurmadı. Mektuplara sarılmıştı.','Al tabii. O da altını seçerdi.',0,{para:750,nam:-5,git:'son3',is:function(v){v.kus=1;}}]}},
 son3:{yer:'han',c:1,bek:120,davet:'Bir ulak küçük bir paket bıraktı. Üstünde denizci düğümü var.',dogrudan:0,kim:'{r}|Bir ulakla gelen paket',tip:'kiz',yas:33,a:{
  bas:['Pakette bir pusula ve kısa bir mektup var.','“Yetiştim. Dört gün bağırdım, beşinci gün oturduk. Yedinci gün gitti. Son sözü ‘acele etmeyen adam’ oldu. Sana bunu bırakmış.”',[['(Pusulayı cebine koy.)','al'],['(Cevap yaz.)','yaz']]],
  al:['Pusulanın iğnesi titredi, kuzeyi buldu. Arkasında ince bir yazı: “Dönüş yolu.”','(O günden sonra yolda kaybolduğunda eline alır oldun.)',0,{k:{izsurme:25},git:'son'}],
  yaz:['Kısa yazdın. Cevabı daha kısa geldi.','“Arenada bir yerin var. Ders on akçe, sana bedava. Kızım da olur belki bir gün, ona bu hikâyeyi sen anlatırsın.”',0,{k:{izsurme:15},nam:6,git:'son'}]}}
 }},
/* ---- Kefil ---- */
kefil:{oran:70,bas:'ist',sart:function(){return S.gun>=18&&S.para>=60;},kur:function(){return {c:S.sehir,ad:adSec(kul(),'e'),c2:komsu(S.sehir)};},
 d:{
 ist:{yer:'pazar',davet:'Terlemiş bir adam iki alacaklının arasında duruyor. Gözü kalabalıkta birini arıyor, sana takıldı.',kim:'{ad}|Batık bezzaz',tip:'tuccar',yas:38,a:{
  bas:['Adam alacaklıların elinden kurtulup yanına geldi, sesi titriyor.','Beni tanımıyorsun, biliyorum. On gün. Yalnız on gün lazım, gemim yolda. “Kefilim” de, bir kelime. Karım bu akşam eve gitmemi bekliyor.',[['“Kefilim.”','ol'],['Gemin gerçekten var mı?','gemi'],['Ben karışmam.','hayir']]],
  gemi:['Gözünü kaçırdı. Sonra geri getirdi.','... Yok. Ama bir amcam var {s2}, oraya varırsam öder. Doğrusu bu. Gemi deyince daha çok inanıyorlar.',[['Doğruyu söyledin. Kefilim.','ol'],['Ben karışmam.','hayir']]],
  hayir:['Alacaklılar adamı kolundan aldı. Giderken sana bağırmadı, onu bekliyordun.','Haklısın. Ben de olsam olmazdım.',0,{git:'son'}],
  ol:['Alacaklı adını bir deftere yazdı. Mürekkep kurumadan adam koşmaya başladı.','On gün! Söz! On gün! Adımı unutma: {ad}!',0,{git:'kapi',is:function(v){v.sz=1;}}]}},
 kapi:{yer:'pazar',c:1,bek:10,dogrudan:1,kim:'Alacaklı|Elinde defter',tip:'haydut',a:{
  bas:['Onuncu gün. Kimse gelmedi. Alacaklı geldi, yanında iki kişi.','Kefil sensin. Yüz elli akçe. O kaçtı, sen kaldın. Kalan öder.',[['Öde (150 akçe)','ode','150'],['Bana yedi gün ver, onu bulurum.','sure'],['⚔ Defterini yutarsın.','kavga']]],
  ode:['Adam adını defterden çizdi, sonra çizdiği yere baktı.','Otuz yıldır bu işi yaparım, tanımadığına ödeyen ikinci kişisin. Birincisi aptaldı. Sen değilsin sanki.',0,{para:-150,nam:8,git:'bul',is:function(v){v.odedi=1;}}],
  sure:['Alacaklı parmağıyla yedi gösterdi.','Yedi. {a2} tarafında görmüşler. Bulamazsan ikinizi birden yazarım deftere.',0,{git:'bul'}],
  kavga:['','',0,{kavga:{ad:'Alacaklının adamı',hasar:11,can:95,ek:1,w:'yendin',l:'yenildin'}}],
  yendin:['Defter çamura düştü. Alacaklı onu değil, seni kaldırdı gözüyle.','Tamam. Borç silindi. Ama çarşıda adın da silindi biraz, onu bil.',0,{nam:-4,git:'bul'}],
  yenildin:['Keseni kendi elleriyle açtılar.','Yüz elli dedik, yüz elli aldık. Hırsız değiliz.',0,{para:-150,git:'bul',is:function(v){v.odedi=1;}}]}},
 bul:{yer:'han',cx2:1,bek:0,davet:'Köşede sırtı dönük bir adam var. Sesini tanıdın: “On gün! Söz!” diyen ses.',kim:'{ad}|Kaçak',tip:'tuccar',yas:38,a:{
  bas:['Seni görünce kalkmadı. Kalkacak gücü yoktu.','Kaçmadım. Yani kaçtım, ama buraya. Amcam ölmüş. Üç ay önce. Kapıda öğrendim. Dönecek yüzüm yoktu, burada oturuyorum. Kaç gün oldu?',[['Kalk, eve gidiyorsun. Karın bekliyor.','ev'],['Yüz elli akçem gitti.','para',0,function(v){return v.odedi;}],['Burada ne iş yapabilirsin?','is']]],
  ev:['Adam yüzünü sildi, sandalyeye tutunup kalktı.','Ne diyeceğim ona? ... “Biri benim için ödedi” derim. İnanmaz. Ben de inanmıyorum.',0,{nam:8,git:'yillar',is:function(v){v.iyi=2;}}],
  para:['Yüzüğünü çıkarıp masaya koydu.','Bu var. Karımın. Başka hiçbir şeyim yok. Al.',[['Yüzüğü al.','yuzuk'],['Yüzüğü parmağına geri tak.','ev']]],
  yuzuk:['Kuyumcu yüzüğe doksan akçe verdi. Bir de içindeki yazıyı okudu: “Dön.”','(Adam masada kaldı.)',0,{para:90,nam:-3,git:'yillar',is:function(v){v.iyi=0;}}],
  is:['Adam ellerine baktı, ilk defa görüyormuş gibi.','Kumaştan anlarım. Yalandan da. ... Bir tezgâh olsa. Küçük. Kırk akçelik.',[['Al kırk akçe. Bu sefer kefil sensin.','tez','40'],['Kalk, eve git önce.','ev']]],
  tez:['Parayı alırken eli titremedi.','Bunu yazma deftere. Ben kendi defterime yazacağım. Tek satırlık bir defterim olacak.',0,{para:-40,nam:6,git:'yillar',is:function(v){v.iyi=3;}}]}},
 yillar:{yer:'pazar',bek:900,davet:'Çarşının en büyük kumaş dükkânının önünden geçiyorsun. Tabelada tek bir satır yazılı: “On gün.”',kim:'{ad}|Dükkân sahibi',tip:'tuccar',yas:43,a:{
  bas:['İçeride ipekler, çıraklar, terazi. Sakalı ağarmış bir adam seni görünce makası bıraktı.','Durun. Durun, kımıldamayın. ... Siz. On gün demiştim. Biraz geç kaldım.',[['Dükkân güzelmiş.','guzel'],['Karın nasıl?','kari']]],
  guzel:['Duvardan çerçeveli bir kâğıt indirdi: tek satır, senin adın.','Tek satırlık defterim. Bunu ödemeden ölmek istemedim. Faizini siz hesaplamayın, ben hesapladım.',0,{is:function(v){var n=v.iyi===3?900:v.iyi===2?600:150;S.para+=n;v.n=n;},nam:10,git:'son'}],
  kari:['Arkadan bir kadın çıktı, elinde iki bardakla. Parmağında o yüzük vardı, ya da benzeri.','“Biri ödedi” demişti bana. İnanmadım, on gün konuşmadım onunla. Demek sizmişsiniz. Oturun. Oturun, çocukları çağıracağım, gerçekten varmışsınız.',0,{is:function(v){S.para+=v.iyi>=2?500:120;},nam:12,git:'son'}]}}
 }}
};
function tanit(v,g){if(kisi(v))return;var k={id:'zn'+S.gun+'_'+Math.floor(R()*1e6),ad:v.ad,cins:v.cins,kul:kul(v.c),sehir:v.c,yer:'han',tur:'han',kim:'Hancının '+v.evlat,yas:20+Math.floor(R()*6),kis:sec1(Object.keys(KISILIK)),hediye:'kumas',gonul:g,tanis:true,son:-1,konus:1};S.kisiler.push(k);v.kid=k.id;return k;}
var V=function(x,v){var m={s2:v.c2&&ek(sAd(v.c2),'de'),a2:sAd(v.c2),y2:v.c2&&ek(sAd(v.c2),'ye'),s3:sAd(v.c3),ev:sAd(v.c),hala:v.ch&&ek(sAd(v.ch),'de'),ben:S.ad,dostr:((D().harita||{}).v||{}).r,rakip:((D().rakip||{}).v||{}).ad};return String(x||'').replace(/\{(\w+)\}/g,function(a,k){var y=m[k]||v[k];return y!=null?y:a;}).replace(/(^|[^.][.!?…] )([a-zçğıöşü])/g,function(a,b,c){return b+c.toLocaleUpperCase('tr');});};
function yeri(z,n){var v=z.v;return n.c?v.c:n.cx?v.ch:n.cx2?v.c2:null;}
function uygun(ad,yol){var Z=ZN[ad],z=D()[ad];if(!z){return false;}if(z.d==='son')return false;var n=Z.d[z.d];if(!n||n.kos&&!n.kos(z.v)||(n.yer==='yol')!==!!yol||S.gun-z.g<(n.bek||0)||(z.er||0)>S.gun)return false;if(yol)return true;var c=yeri(z,n);return S.panel===n.yer&&(!c||c===S.sehir);}
function basla(ad){var z=D()[ad]={d:ZN[ad].bas,g:S.gun,v:ZN[ad].kur()};if(z.v.c&&!z.v.ch)z.v.ch=komsu(z.v.c);return z;}
function etki(E,o,e){var z=D()[E.zn],v=z.v;if(!e)return null;if(e.para){S.para=Math.max(0,S.para+e.para);}if(e.nam)itibarEkle(e.nam);if(e.can)S.can=Math.min(100,Math.max(5,(S.can==null?100:S.can)+e.can));if(e.k)Object.keys(e.k).forEach(function(b){kazan(b,e.k[b]);});if(e.is)e.is(v);if(e.gitf)e.git=e.gitf(v);/* gitf: sonraki düğümü duruma göre seçer (oyun_70) */if(e.git){z.d=e.git;z.g=S.gun;z.er=0;}return null;}
function olayYap(ad,nk){var Z=ZN[ad],n=Z.d[nk],id='zn_'+ad+'_'+nk,yol=n.yer==='yol';
  var dug=function(L,v){return (L||[]).filter(function(s){return !s[3]||s[3](v);}).map(function(s){var p=+s[2]||0;return [(/^[▶⚔(]/.test(s[0])?'':'💬 ')+V(s[0],v),s[1],p&&S.para<p?'paran yok':''];});};
  var E={id:id,zn:ad,yer:[],w:0,yuru:n.yuru,sart:function(){return false;},kur:function(){var v=D()[ad].v,b=n.a.bas,q=V(n.kim,v).split('|'),k=n.tipv&&kisi(v);return {ad:q[0],kim:q[1]||'',fon:n.fon,v:{},p:k?{tip:v.tip,yas:k.yas,kul:k.kul,seed:k.id+k.ad,res:n.res}:n.yl?{tip:n.tip,kul:v.ykul||kul(),seed:'yl'+v.yad,yas:n.yas}:{tip:n.tipv?v.tip:n.tip,kul:kul(yol?null:S.sehir),seed:'zn'+ad+(n.yz?n.yz:n.tip==='hanci'&&v.baba&&n.c?v.c+'hanci':q[0]),yas:n.yas,cocuk:n.cocuk,hay:n.hay,res:n.res,rol:n.rol},anlat:V(b[0],v),soz:V(b[1],v),sec:dug(b[2],v)};},
   sec:function(k,o){var v=D()[ad].v,x=n.a[k],e=x&&x[3];if(!x)return {anlat:'',soz:'(Sustu.)'};
     if(e&&e.dama){var son=function(z){S.olay161=o;var r=E.sec(z?e.dama[1]:e.dama[2],o);r._chg=[];S.olay161=null;S.konusma={fon:o.fon,yol:o.yol,anlat:r.anlat,soz:r.soz,chg:[],ad:o.ad,kim:o.kim,p:Object.assign({},o.p,{ruh:z?'mutlu':'notr'})};kaydet();render();};
       if(!DOM||!window.__dama66){return E.sec(R()<.5?e.dama[1]:e.dama[2],o);}var yz='';try{yz=portre(Object.assign({},o.p,{uid:'dm'}));}catch(x2){}window.__dama66.ac({ad:o.ad,zor:e.dama[0],yuz:yz,bitti:son});return {devam:{anlat:o.anlat,soz:o.soz,sec:o.sec}};}
     if(e&&e.oyun){if(!DOM||!window.__mk61)return E.sec(R()<.5?e.oyun[1]:e.oyun[2],o);window.__mk61.ac(e.oyun[0],o,function(z){var r=E.sec(z?e.oyun[1]:e.oyun[2],o),yol=o.yol;if(r.devam){S.olay161=Object.assign(o,{anlat:r.devam.anlat,soz:r.devam.soz,sec:r.devam.sec});kaydet();render();return;}S.olay161=null;S.konusma={fon:o.fon,yol:o.yol,anlat:r.anlat,soz:r.soz,chg:[],ad:o.ad,kim:o.kim,p:o.p};if(yol&&S.aktif)S.aktif.durdu=true;kaydet();render();});return {devam:{anlat:o.anlat,soz:o.soz,sec:o.sec}};}
     if(e&&e.kavga){var K=e.kavga;return {kavga:{ad:V(K.ad,v),hasar:K.hasar,can:K.can,ek:K.ek,sonra:'zn67',v:{zn:ad,nk:nk,w:K.w,l:K.l,o:{fon:o.fon,yol:o.yol,ad:o.ad,kim:o.kim,p:o.p}}}};}
     etki(E,o,e);var r={anlat:V(x[0],v),soz:V(x[1],v)};if(x[2]&&x[2].length)return {devam:{anlat:r.anlat,soz:r.soz,sec:dug(x[2],v)}};return r;}};
  (yol?O.YOL:O.OLAY).push(E);n.E=E;n.id=id;}
var kurZ=function(a){Object.keys(ZN[a].d).forEach(function(k){olayYap(a,k);});};Object.keys(ZN).forEach(kurZ);
/* kavga bitince hikâye sürer */
{var _dk=duelloKapat;duelloKapat=function(){var d=S.duello,zn=d&&d.sonra161==='zn67'&&d.v161,z=d&&d.zafer,r;if(zn)d.yol161=false;r=_dk.apply(this,arguments);if(zn){try{S.son=null;var E=ZN[zn.zn].d[zn.nk].E,o=zn.o,yol=!!S.aktif,x=E.sec(z?zn.w:zn.l,o);/* sonuç yeni bir soru açıyorsa sahne sürer */if(x.devam){S.olay161=Object.assign({id:E.id,v:{}},o,{anlat:x.devam.anlat,soz:x.devam.soz,sec:x.devam.sec});if(yol&&S.aktif)S.aktif.durdu=true;kaydet();render();return r;}S.konusma={fon:o.fon,yol:o.yol,anlat:x.anlat,soz:x.soz,chg:[],ad:o.ad,kim:o.kim,p:o.p};if(yol&&S.aktif){S.aktif.durdu=false;try{zamanla();}catch(e){}}kaydet();render();}catch(e){if(window.console)console.error('zn67 kavga',e);}}return r;};}
/* tetik: şehirde mekâna girince, yolda karşılaşma anında. Süren hikâye rastgele olaydan önce gelir */
var bosMu=function(){return S&&S.ekran==='oyun'&&S.mod==='sehir'&&!ogr()&&!S.aktif&&!S.konusma&&!S.sohbet&&!S.duello&&!S.savas&&!S.hikayeKart&&!S.huzur&&!S.tanis&&!S.hanciKonus&&!S.dugun&&!S.ruya&&!S.parsomen&&!S.olay161&&!S.ogretici&&!S.olum&&!S.yerOlay&&!S.mola&&!S.enc&&!S.dv67&&!S.kusatma;};
var sonP=null;
/* süren yan hikâye: devamı uzak bir güne kalmışsa (25 günden çok) sırayı tutmaz, araya yenisi girebilir */
var surer=function(a){var z=D()[a];if(!z||ZN[a].ana||z.d==='son'||S.gun-z.g>=200)return false;var n=ZN[a].d[z.d];return !n||(n.bek||0)-(S.gun-z.g)<=25;};
function sehirTetik(){var pn=S.panel||null,an=pn+'|'+S.sehir;if(an===sonP)return false;if(!pn){sonP=an;return false;}if(!bosMu())return false;var L=Object.keys(ZN),bekler=false,IZ=function(dk){return !window.__yt78||window.__yt78.izin(dk);};
  for(var i=0;i<L.length;i++)if(uygun(L[i],false)){var n=ZN[L[i]].d[D()[L[i]].d];/* süren hikâye de nefes aldırır: belli bir şehre çağırdıysa 2, yoksa 8 dakika. Süre dolana kadar mekân yeniden yoklanır */if(!IZ(yeri(D()[L[i]],n)?2:8)){bekler=true;continue;}sonP=an;cagir(n.E,false,{dogrudan:n.dogrudan,davet:V(n.davet,D()[L[i]].v)});return true;}
  if(bekler)return false;sonP=an;
  /* yeni hikâye: aynı anda en çok bir yan hikâye sürer (ana hikâye ve yoldaş sırları, ana:1, sayılmaz) */
  var sur=L.filter(surer).length;if(sur>=1||!IZ(20)||S.gun-(D()._son||-99)<30||S.gun-((S.ol161||{}).gun||-99)<4||R()>.2)return false;
  var A=L.filter(function(a){var Z=ZN[a],b=Z.d[Z.bas];return !D()[a]&&b.yer===pn&&Z.sart();});if(!A.length)return false;var a=sec1(A);D()._son=S.gun;var z=basla(a),m=ZN[a].d[z.d];cagir(m.E,false,{davet:V(m.davet,z.v)});return true;}
{var _r2=render;render=function(){var x=_r2.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&!NODE&&sehirTetik()){kaydet();return _r2.apply(this,arguments);}}catch(e){if(window.console)console.error('zn67',e);}return x;};}
{var _ks=karsilasma;karsilasma=function(){try{if(!NODE&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.deniz&&!ogr()){var iz=!window.__yt78||window.__yt78.izin(8),a=iz&&Object.keys(ZN).find(function(k){return uygun(k,true);});
  if(!a&&iz&&!Object.keys(ZN).some(surer)&&S.gun-(D()._son||-99)>=30&&R()<.13){var Y=Object.keys(ZN).filter(function(k){var Z=ZN[k];return !D()[k]&&Z.d[Z.bas].yer==='yol'&&Z.sart();});if(Y.length){a=sec1(Y);D()._son=S.gun;basla(a);}}if(a){var z=D()[a],n=ZN[a].d[z.d];cagir(n.E,true,{dogrudan:n.dogrudan,davet:V(n.davet,z.v)});return true;}}}catch(e){if(window.console)console.error('zn67 yol',e);}return _ks.apply(this,arguments);};}
/* hedef şeridi: süren hikâyenin nerede beklediği */
var IPU={hanci:{iki:['{ev} hanına uğra','{ad} seni bekliyor olabilir.'],baba:['{ev} hanına uğra','Hancının gözü üstünde.'],kacis:['{ev} hanına uğra','Hikâye bitmedi.'],rovans:['{ev} hanında rövanş','Hancı hep sağdan açar, solu unutur.'],ara:['{ev} hanına dön, {ad} nerede?','Onu babası aldırdı.'],hala:['{hala} {ad} seni bekliyor','Halasının evi hanın karşısında.']},harita:{kiz:['{s2} arenada {r} adlı kılıç ustasını bul','Haritanın öteki yarısı onda.'],magara:['{r} ile yola çık','Haritanın sonu yolda.']},kefil:{bul:['{s2} handa {ad} adlı kaçağı ara','Kefil olmuştun.']}};
{var _ah=aktifHedef;aktifHedef=function(){try{var L=Object.keys(IPU);for(var i=0;i<L.length;i++){var z=D()[L[i]],p=z&&z.d!=='son'&&IPU[L[i]][z.d];if(p&&S.gun-z.g>=(ZN[L[i]].d[z.d].bek||0)&&!(ZN[L[i]].d[z.d].kos&&!ZN[L[i]].d[z.d].kos(z.v)))return {i:'📖',m:V(p[0],z.v),ip:V(p[1],z.v)};}}catch(e){}return _ah.apply(this,arguments);};}
window.__zn67={IPU:IPU,yeri:yeri,komsu:komsu,ekle:function(a,Z){ZN[a]=Z;if(Z.ipucu)IPU[a]=Z.ipucu;kurZ(a);},ZN:ZN,D:D,cagir:cagir,git:dvBitir,basla:basla,uygun:uygun,V:V};
O.cagir=cagir;
/* hikâye sürerken başkasıyla evlenince hancının çocuğuyla nikâh olmaz: hikâye söylenerek kapanır */
{var _gh=gunIsle;gunIsle=function(){var r=_gh.apply(this,arguments);try{var z=D().hanci;if(z&&z.d!=='son'&&S.es&&S.es!==z.v.kid){z.d='son';z.g=S.gun;gon(z.v,-20);gunlukYaz(z.v.ad+' evlendiğini duydu. Aranızdaki iş orada kapandı.');}}catch(e){}return r;};}
})();
