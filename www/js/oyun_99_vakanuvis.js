/* VAKANÜVİS ÖMER EFENDİ (Ömer'in kendisi, 27 Aralık): window.__om99, durum S.om99
   {ad: kimin defteri, g0: defterin açıldığı gün, b:{z zafer, y yenilgi, c çekilme, f fetih, s kervan soygunu}, sv: son büyük savaş, gl: görülen sahne, son: son çıktığı gün, n: karşılaşma, T: oyuncunun tavrı, olu: kaç ölüm okundu, bek: okunacak ölüm}.
   · Ara sıra çıkar: iki karşılaşma arası en az ARA (30) gün, bir sahne bir hayatta bir kez. Han, çarşı, cenkten sonra haritada kamp ateşi, yolda. Alperen'le aynı gün çıkmaz. Zar yok: ilk uygun sahne.
   · İlk karakter ölünce (S.olum → miras) defteri kendisi okur; sonraki ölümlerde yalnız Vefat Kaydı kâğıdı gelir. Kayıt ölüm anında yazıldığı için (kayit()) miras geçince değişmez.
   · Defterdeki her satır gerçektir; oyunda tutulmayan şey yazılmaz. Defter bu parçadan önce başlamış oyunda geç açılmıştır, bunu söyler (gec).
   Resim por/boy/x_omer.webp; derinlik karesi aynı yerde duran 58_yaroslavl_tuccari'ninkidir. Sınama kaynak/test/vakanuvis99.py */
(function(){
'use strict';
if(typeof window==='undefined'||window.__om99)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var RESIM='x_omer',ES='58_yaroslavl_tuccari',ARA=30;
var VR=window.CANLI_PORTRE_VERI;if(VR&&VR[ES])VR[RESIM]=[586.8,777,.628,0,[403,39,408,509,514,-2,15,5,554,38,551,507,512.5,-.5,15,4.5],[445,478,375,470,512,474,585,468],[480,62,668.5,667,.3,612,815],[1552,40,1128,40,1128,2,0,0,1552,1552,0,0],0,VR[ES][9]];
var fm=function(n){return Math.round(n).toLocaleString('tr-TR');},cAd=function(c){return (CITIES[c]||{}).ad||'';};
/* yeni hayatta ya da miras geçince yeni defter açılır; okunmamış ölüm (bek) ve okunan sayı (olu) kalır */
var D=function(){var d=S.om99;if(!d||d.ad!==S.ad&&!S.olum)d=S.om99={ad:S.ad,g0:S.gun,olu:d?d.olu||0:0,bek:d?d.bek||null:null,b:{z:0,y:0,c:0,f:0,s:0},gl:{},son:S.gun-ARA+12,n:0,T:{m:0,s:0,i:0},sv:null};return d;};
var bas0=function(){return S.yasGun||0;},gec=function(){return D().g0-bas0()>20;};
var evli=function(){try{return S.es?window.__a52.esler().map(function(x){return x.k&&x.k.ad;}).filter(Boolean):[];}catch(e){return S.es?['eşi']:[];}};
var mulkS=function(){try{return mulkler();}catch(e){return [];}},nesil=function(){return S.nesil||1;},yasN=function(){return yas();},cocukS=function(){return (S.cocuklar||[]).length;};
/* ---- defterin satırları: ad anılmadan, geçmiş zaman ---- */
function satirlar(){var d=D(),b=d.b,L=[],m=mulkS(),e=evli(),c=S.cocuklar||[],t=b.z+b.y+b.c;
 if(t===1)L.push(b.z?'Bir cenk gördü, onu da kazandı.':b.y?'Bir cenk gördü, onu da kaybetti.':'Bir cenk gördü, ondan da çekildi.');else if(t)L.push(t+' cenk gördü: '+[b.z?b.z+' zafer':'',b.y?b.y+' yenilgi':'',b.c?b.c+' çekiliş':''].filter(Boolean).join(', ')+'.');else L.push('Defter açık olduğu sürece cenge girmedi.');
 if(m.length)L.push(m.length===1?'Bir şehri vardı: '+cAd(m[0])+'.':m.length+' şehre hükmetti. '+m.slice(0,2).map(cAd).join(' ve ')+(m.length>2?' onlardan ikisiydi.':'.'));else if(b.f)L.push(b.f+' şehir aldı, elinde tutamadı.');else L.push('Hiç şehri olmadı, bütün yollar onundu.');
 L.push(e.length?(e.length===1?e[0]+' ile evlendi':e.length+' kez nikâh kıydı')+(c.length?', '+c.length+' evladı oldu.':', evladı olmadı.'):c.length?c.length+' evladı oldu.':'Evlenmedi.');
 if(b.s)L.push(b.s+' kervan soydu. Bunu da yazdım.');
 L.push(S.para>=20000?'Hazinesinde '+fm(S.para)+' akçe vardı.':S.para<500?'Kesesinde '+fm(S.para)+' akçe vardı.':fm(S.para)+' akçe bıraktı.');return L;}
function kendi(d){var T=d.T;return !d.n?'Onunla hiç oturup konuşamadık.':T.s>=T.m&&T.s>=T.i?'Beni her gördüğünde yer açtı. Onu özleyeceğim.':T.m>=T.i?'Hep sordu. Cevapsız sorusu bende kaldı.':'Bana hep kafa tuttu. En çok onu yazmayı sevdim.';}
function kayit(y){var d=D();return {ad:S.ad,yas:y||yasN(),L:satirlar(),k:kendi(d),n:d.n,b:Object.assign({},d.b),es:evli().length,m:mulkS().length,g:gec(),ilk:!(d.olu||0)};}

/* ================= SAHNELER =================
   {id, yer:'han'|'pazar'|'kamp'|'yol', fon, sart(), d:{düğüm:[ruh, söz, cevaplar?, {an: anlatı mı, son: kaybolur mu, kg: kâğıt}]}}; cevap [metin, düğüm, tavır m|s|i] */
var A1={an:1},AS={an:1,son:1};
var SAH=[
{id:'tanis',yer:'han',sart:function(){return true;},d:{
 bas:[0,'Handa bir masada tek başına bir adam oturuyor. Önünde kalın bir defter var. Sen içeri girince kalemi durdu.',[['Masasına otur.','h2'],['Uzaktan izle.','h1']],A1],
 h1:['memnun','Oradan iyi görünmez. Gel, otur. Zaten oturacaksın, ben yazdım bile.',[['Masasına otur.','h2']]],
 h2:['sakin','Hoş geldin. Seni tanırım, sen beni tanımazsın. Bu defterde adın çok geçer.',[['Ne yazıyor orada?','a','m'],['Adımı nereden biliyorsun?','b','i'],['Selam olsun. Sen kimsin efendi?','c','s']]],
 a:['memnun','Dün ne yaptığın yazıyor. Yarını sen yaşayacaksın, ben yazacağım.',[['Bir daha görüşür müyüz?','z']]],
 b:['supheli','Adını herkes bilir. Ben, kimse yokken ne yaptığını da bilirim.',[['Bir daha görüşür müyüz?','z']]],
 c:['memnun','Ömer derler. Vakanüvisim, olanı biteni yazarım. Selam vereni de ayrıca yazarım.',[['Bir daha görüşür müyüz?','z']]],
 z:['sakin','Yolun uzunsa görüşürüz. Beni arama, ben seni bulurum. Mumum bitti.',[['Kalk ve arkandan bak.','son']]],
 son:[0,'Göz açıp kapayana kadar masa boşaldı. Hancıya sordun. “O masada kimse yoktu ki,” dedi.',0,AS]}},
{id:'cenk',yer:'kamp',fon:'arka/s_kamp_gece.jpg',sart:function(){var v=D().sv;return !!v&&S.gun-v.g<=4;},d:{
 bas:[0,'Cenkten sonraki gece. Herkes uyudu, ateşin başında o oturuyor. Nöbetçiler kimseyi görmemiş.',[['Nöbetçileri nasıl geçtin?','a','m'],['Hoş geldin, efendi.','b','s'],['Elim kılıcımda, konuş!','c','i']],A1],
 a:['memnun','Geçmedim. Bir satırda yoldaydım, bir satırda burada.',[['Bugünü yazdın mı?','y']]],
 b:['memnun','Hoş gördük. Bana yer açanın ateşi daha sıcak olur.',[['Bugünü yazdın mı?','y']]],
 c:['supheli','Çek istersen. Kalemi tutan eli kesersen, yarın sabahı kim yazacak?',[['Peki. Bugünü nasıl yazdın?','y']]],
 y:['sakin',function(){var v=D().sv,s=v.n&&v.m?'Onlar '+v.m+' kişiydi, siz '+v.n+'. ':'';return v.r==='z'?s+'Kazandın. Şarkısını başkaları söyleyecek, ben yalnız sayıları yazdım. Sayılar daha çok konuşuyor.':v.r==='c'?s+'Çekildin. Herkes “kaçtı” diyecek. Ben “sağ kaldı” yazdım. İkisi aynı şey değildir.':s+'Kaybettin. Yarın bahane arayacaklar. Ben bahane yazmam, yalnız ne olduğunu yazarım.';},[['O satırı sil!','sil','i'],['Doğru yazmışsın.','dog','s']]],
 sil:['kizgin','Bu defterden satır silinmez! Beğenmediysen git, altına daha iyisini yazdır.',[['Ateşe bir odun at.','son']]],
 dog:['memnun','Kendi satırına kızmayan az olur. Bunu da yazdım.',[['Ateşe bir odun at.','son']]],
 son:[0,'Başını kaldırdığında karşın boş. Kül üstünde parmakla yazılmış tek kelime var: “Devam.”',0,AS]}},
{id:'soygun',yer:'pazar',sart:function(){return D().b.s>0;},d:{
 bas:[0,'Çarşıda kâğıt seçen adamı tanıdın. O da başını kaldırmadan adını söyledi.',[['Yanına git.','a']],A1],
 a:['supheli','Kâğıdım bitti. Şu soyduğun kervanı yazıyordum. Sebebini yazacak yer hâlâ boş duruyor.',[['Mecburdum.','b','i'],['Pişmanım.','c','s'],['Sence neden yaptım?','d','m']]],
 b:['supheli','Bu sözü çok yazdım. Kervanın sahibi de evine “mecburdum” diye mektup yazdı, borcunu ödeyemeyince.',[['Dön ve git.','son']]],
 c:['uzgun','Pişmanlık satırı silmez, ama sonrakini değiştirir. Çok gördüm.',[['Dön ve git.','son']]],
 d:['sakin','Ben elini yazarım, yüreğini yazamam. O sayfayı bir tek sen okursun.',[['Dön ve git.','son']]],
 son:[0,'Kalabalık bir an aranıza girdi. Tezgâhtar elindeki boş kâğıda bakıyor: “Bunu size bıraktı.”',0,AS]}},
{id:'fetih',yer:'pazar',sart:function(){return mulkS().indexOf(S.sehir)>=0;},d:{
 bas:[0,'Kendi şehrinin çarşısındasın. Bir köşede oturmuş, gelen geçeni yazıyor. Kimse ona bakmıyor.',[['Neyi yazıyorsun?','a','m'],['Benim şehrimde ne işin var?','b','i']],A1],
 a:['sakin',function(){return cAd(S.sehir)+' senin oldu, onu bir satırda yazdım. Bu insanları yazmak ise günler sürdü. Demek ki şehir onlarmış.';},[['Onları da oku bana.','c','s'],['Benim satırım yeter.','d','i']]],
 b:['memnun','Senin şehrin, benim defterim. Sen surları tutarsın, ben ne olduğunu. İkimize de yer var.',[['Neyi yazıyorsun?','a','m']]],
 c:['memnun','Şu kadın sabahtan beri aynı kumaşa bakıyor. Alamıyor, bırakamıyor. Bu şehri anlamak istersen önce onu anla.',[['Kadına bak.','son']]],
 d:['supheli','Her fatih öyle der. Sonra bir gün adını ilk onlar unutur.',[['Dön ve git.','son']]],
 son:[0,'Bir an gözünü çevirdin. Köşe boş. Yerde bir kalem ucu var, hâlâ ıslak.',0,AS]}},
{id:'ev',yer:'yol',sart:function(){return true;},d:{
 bas:[0,'Yol kenarında bir kütüğün üstünde oturuyor. Atı yok, ayağında çamur da yok.',[['Atını durdur.','a']],A1],
 a:['sakin',function(){var e=evli(),c=cocukS();return e.length?e[0]+' şimdi ne yapıyor, biliyor musun?'+(c?' Evde '+c+' evlat senin yolunu sayıyor.':'')+' Ben biliyorum, ama bu defterde sana ait olmayan satırı okumam.':'Yolun uzun, farkında mısın? Soyunu yazacak çok yer var, yanına yazılacak bir ad yok.';},function(){return evli().length?[['Bu gece ona haber yollayacağım.','b','s'],['Evimi mi izliyorsun?','c','i']]:[['Vakti gelince yazılır.','b','s'],['Orası seni ilgilendirmez.','c','i']];}],
 b:['memnun','İşte buna yer ayırdım. Hadi, gün batmadan git.',[['Atını sür.','son']]],
 c:['memnun','Kız bana, kız. Öfkeni de yazarım. Hadi, gün batmadan git.',[['Atını sür.','son']]],
 son:[0,'Birkaç adım sonra dönüp baktın. Kütük duruyor, üstü yosunlu. Yıllardır kimse oturmamış gibi.',0,AS]}},
{id:'defter',yer:'han',sart:function(){return D().n>=3;},d:{
 bas:['memnun','Yine sen. Bu sefer kalemi ben bırakıyorum. Merak ediyorsun, belli. Şimdiye kadar yazdıklarımı görmek ister misin?',[['Göster.','kg','m'],['Hayır, sonunda okurum.','h','s']]],
 kg:[0,'Defteri sana çevirdi. Mürekkebi daha kurumamış.',[['Bunların hepsi ben miyim?','s']],{an:1,kg:1}],
 s:['sakin','Hepsi sensin. Beğenmediğin satır varsa daha vaktin var, altını yaz.',[['Defteri geri ver.','son']]],
 h:['memnun','Doğru cevap. Kendi defterini erken okuyan, ona göre yaşamaya başlar.',[['Masadan kalk.','son']]],
 son:[0,'Kapıda dönüp baktın. Masada bir mürekkep lekesi, yanında sönmüş bir mum var.',0,AS]}},
{id:'kim',yer:'han',sart:function(){return D().n>=5;},d:{
 bas:[0,'Yine bir han, yine tek mum. Bu sefer defter kapalı. Adam seni ayakta bekliyor.',[['Kimsin sen gerçekten?','a','m'],['Neden hep ben?','b','s'],['Bu defteri sana kim verdi?','c','i']],A1],
 a:['sakin','Sen bu yola çıkmadan önce ben bu yolu çizdim. Hanları kurdum, ateşleri yaktım, kapıları açık bıraktım.',[['Yani kaderimi sen mi yazdın?','d']]],
 b:['uzgun','Çünkü bu yollar senin için duruyor. Sen yürümezsen hanlar karanlık kalır.',[['Yani kaderimi sen mi yazdın?','d']]],
 c:['memnun','Kimse vermedi. Bir gece oturdum, boş bir sayfa açtım. İlk satıra senin gelişini yazdım.',[['Yani kaderimi sen mi yazdın?','d']]],
 d:['memnun','Hayır. Ben yolları yazdım. Hangisinden yürüyeceğini hep sen seçtin. Bazen beni bile şaşırttın.',[['Ölünce ne olacak?','e','m'],['Eline sağlık, efendi.','f','s']]],
 e:['sakin','O gün gelirsem, bu defteri açıp okumaya gelirim. Acelem yok. Sen de acele etme.',[['Mumu söndür.','son']]],
 f:['memnun','Bunu duymak için nice mum yaktım. Bir gün seni de ben okuyacağım. Acelem yok, sen de acele etme.',[['Mumu söndür.','son']]],
 son:[0,'Karanlıkta bir kapı gıcırdadı. Mumu yeniden yaktığında masada yalnız bir mürekkep lekesi vardı.',0,AS]}},
{id:'evlat',yer:'yol',sart:function(){return cocukS()>0&&D().n>=2;},d:{
 bas:['memnun',function(){var c=S.cocuklar[S.cocuklar.length-1];return 'Yeni bir sayfa açtım, başına '+c.ad+' yazdım. Altı boş. Sen babanın defterini hiç okumuş muydun?'.replace('babanın',S.cins==='kadin'?'ananın':'babanın');},[['Ona iyi şeyler yaz.','a','s'],['Kendi yazsın.','b','i'],['Benden ne kalacak ona?','c','m']]],
 a:['sakin','Ben iyi ya da kötü yazmam. O nasıl yaşarsa öyle yazarım. Ama ilk satırı senden öğrenir.',[['Atını sür.','son']]],
 b:['memnun','İşte bu söz ona kalır. Şehirden de, keseden de uzun yaşar.',[['Atını sür.','son']]],
 c:['supheli','Şehir kalır, el değiştirir. Para kalır, erir. Bir de bu defter kalır, onu ben beklerim.',[['Atını sür.','son']]],
 son:[0,'Rüzgâr tozu kaldırdı. Toz inince yolda yalnız senin izlerin vardı.',0,AS]}},
{id:'kirk',yer:'han',sart:function(){return yasN()>=40;},d:{
 bas:['sakin',function(){return yasN()+' yaşına geldin. Defterin yarısı doldu, kalemi değiştirdim. Yorgun musun?';},[['Yorgunum.','a','s'],['Daha yeni başladım.','b','i'],['Geri kalan yarıda ne var?','c','m']]],
 a:['uzgun','Otur o zaman. Yorgun olduğunu söyleyen az kişi yazdım. Çoğu ata binip gitti, sonra bir hendekte buldum.',[['Bir süre sessizce otur.','son']]],
 b:['memnun','Bu cümleyi yirmi yaşındayken de yazmıştım. Aynı el yazısıyla bıraktım.',[['Gül ve kalk.','son']]],
 c:['sakin','Boş. Sana hep böyle söyleyeceğim, çünkü hep doğru olacak.',[['Masadan kalk.','son']]],
 son:[0,'Mumu o söndürdü bu sefer. Dışarı çıktığında kar başlamış gibiydi, ama yer kuruydu.',0,AS]}}
];
/* ---- ölüm ---- */
var OLUM={id:'olum',fon:'arka/s_dikili_tas.jpg',d:{
 bas:[0,'Cenaze dağıldı. Herkes gitti, bir tek o kaldı. Kolunun altındaki kalın defteri açtı. Bu sefer yüksek sesle okuyacak.',[['Dinle.','a']],A1],
 a:['uzgun',function(v){return v.ad+', '+v.yas+' yaşında öldü. Son nefesinde kapıdaydım, içeri girmedim. Bana Ömer derler. Onu ben yazdım.';},[['Devam et, efendi.','b'],['Sen kimsin, onu nereden tanırsın?','a2']]],
 a2:['sakin',function(v){return v.n?'Onunla '+v.n+' kere oturduk. Sana hiç anlatmadı, değil mi? Anlatmazdı.':'Tanımam. Yalnız yazdım. O beni hiç görmedi, ben onu hiç kaçırmadım.';},[['Devam et, efendi.','b']]],
 b:['sakin',function(v){var b=v.b,t=b.z+b.y+b.c;return (v.g?'Bu defteri geç açtım, ilk yılları eksik. ':'')+(t?v.L[0].replace(/^./,function(x){return x.toLocaleUpperCase('tr');})+(b.y||b.c?' Yenilgisini saklamadım, o da saklamazdı.':' Hiç yenilmedi. Bunu yazarken elim titredi.'):'Cenk satırı boş. Herkes kılıçla anılmaz.');},[['Geride ne bıraktı?','c'],['Yanlış yazmışsın!','b2']]],
 b2:['kizgin','Ben gördüğümü yazarım! Onu sevdiğin için kızıyorsun. Kız, ama dinle.',[['Sus ve dinle.','c']]],
 c:['uzgun',function(v){return v.L[1]+' '+v.L[2];},[['Son satırda ne var?','d']]],
 d:['sakin',function(v){return 'Son satırı ben kendim için yazdım: “'+v.k+'”';},[['Defteri göster.','kg']]],
 kg:[0,'Defteri sana çevirdi. Mürekkebi daha kurumamış.',[['Defteri kapat.','e']],{an:1,kg:1}],
 e:['memnun',function(){return 'Sayfa bitti, defter bitmedi. Yeni sayfanın başına bir ad yazacağım: '+S.ad+'. Doğru mu yazdım?';},[['Evet, doğru yazdın.','son']]],
 son:[0,'Defteri koltuğunun altına aldı ve gitti. Bir gün yine bir handa karşına çıkacak.',0,AS]}};
var OLUM2={id:'olum2',fon:function(){return window.__fon68.resim({yer68:'evim'});},d:{bas:[0,'Cenazeden sonra kapının altından bir kâğıt uzatıldı. El yazısını tanıyorsun.',[['Kâğıdı katla, sakla.','son']],{an:1,kg:1,yok:1}],son:[0,'Dışarı baktın, kimse yok. Eşikte bir mürekkep lekesi kalmış.',0,AS]}};

/* ================= NE ZAMAN ================= */
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var mesgul=function(){return !S||S.ekran!=='oyun'||ogr()||['konusma','sohbet','duello','savas','hikayeKart','huzur','tanis','hanciKonus','dugun','ruya','parsomen','olay161','ogretici','olum','yerOlay','mola','enc','dv67','kusatma','aw','son','esirSecim','esir207'].some(function(k){return S[k];})||!!(window.__sb63&&window.__sb63.acik())||!!(window.__sl79&&window.__sl79.acik())||!!(window.__al99&&window.__al99.acik())||!!(window.__kd99&&window.__kd99.acik())||!!AC;};
function sec(yer){var d=D();if(S.gun-d.son<ARA||S.al99&&S.al99.son===S.gun||S.kd99&&S.kd99.son===S.gun)return null;if(!d.gl.tanis&&yer!=='han')return null;
 for(var i=0;i<SAH.length;i++){var z=SAH[i];if(z.yer!==yer||d.gl[z.id])continue;try{if(z.sart())return z;}catch(e){}}return null;}

/* ================= EKRAN ================= */
var AC=null,el=null,bic=0;
function bicim(){if(bic)return;var a=[].find.call(document.querySelectorAll('style'),function(x){return x.textContent.indexOf('#fl54[hidden]')>=0;});if(!a)return;bic=1;var st=document.createElement('style');st.textContent=a.textContent.replace(/#fl54/g,'#om99')+'#om99 footer .op,#om99 footer .go{min-height:48px;margin:0 0 8px}'+
 'html body #om99 .kg99{flex:0 1 auto;margin:auto auto 6px;width:min(330px,86%);box-sizing:border-box;padding:18px 20px 14px;color:#2c1a0c;background:radial-gradient(ellipse at 45% 35%,#f1dfb8,#dcc08a 75%,#b98f52);border-radius:3px;box-shadow:0 14px 34px #000c;transform:rotate(-1deg);position:relative;z-index:2;overflow:hidden}#om99 .kg99 b{display:block;text-align:center;font-size:20px;padding-bottom:6px;border-bottom:1px solid #8a5f2c;margin-bottom:8px}#om99 .kg99 p{margin:0 0 6px;font-size:15.5px;line-height:1.35;color:#2c1a0c;text-shadow:none}#om99 .kg99 p.k{font-style:italic;margin-top:10px}#om99 .kg99 i{display:block;text-align:right;font-size:15px;color:#7a1f16}';document.head.appendChild(st);}
function kapat(){AC=null;if(el){el.hidden=true;el.innerHTML='';}kaydet();render();}
function dugum(k){var n=AC.z.d[k],o=n[3]||{},s=typeof n[1]==='function'?n[1](AC.v):n[1],c=typeof n[2]==='function'?n[2](AC.v):n[2];AC.ruh=n[0]||'sakin';AC.o=o;if(o.an)AC.log=[];AC.log.push([o.an?2:0,s]);
 AC.op=c?c.map(function(x){return {t:x[0],f:function(){AC.log=AC.log.filter(function(q){return q[0]!==2;}).slice(-1);AC.log.push([1,x[0]]);if(x[2])D().T[x[2]]++;dugum(x[1]);}};}):[{t:AC.olum?'Yeni sayfaya başla':'Devam et',go:1,f:kapat}];}
function ac(z,v,olum){var d=D();if(!olum){d.gl[z.id]=1;d.son=S.gun;d.n++;}AC={z:z,v:v||null,olum:olum?1:0,log:[],op:[]};dugum('bas');ciz();return true;}
function kagit(v){v=v||kayit();var son=!!(AC&&AC.olum);return '<div class="kg99"><b>'+(son?'Vefat Kaydı':'Şimdiye kadar')+'</b><p>'+esc(v.ad)+', '+v.yas+' yaşında'+(son?' öldü.':'.')+'</p>'+v.L.map(function(x){x=son?x:x.replace('Hiç şehri olmadı, bütün yollar onundu.','Henüz şehri yok.').replace('Evlenmedi.','Henüz evlenmedi.').replace(', evladı olmadı.','.').replace('Bir şehri vardı','Bir şehri var').replace('Hazinesinde','Hazinesinde').replace(' vardı.',' var.').replace(' akçe bıraktı.',' akçesi var.').replace('onlardan ikisiydi','onlardan ikisi').replace('hükmetti','hükmediyor');return '<p>'+esc(x)+'</p>';}).join('')+(son?'<p class="k">'+esc(v.k)+'</p>':'')+'<i>Vakanüvis Ömer</i></div>';}
function ciz(){if(!AC||!el)return;bicim();var w=AC,o=w.o,f=typeof w.z.fon==='function'?w.z.fon():w.z.fon;el.hidden=false;
 el.innerHTML='<header><button data-f="kapat" class="ge" aria-label="Geri">‹</button><div><b>'+(o.yok||w.z===OLUM2||w.z.id==='tanis'?'Bir yabancı':'Vakanüvis Ömer Efendi')+'</b><small>'+(w.olum?'Cenazeden sonra':w.z.yer==='kamp'?'Gece, ateşin başında':w.z.yer==='yol'?'Yol kenarında':esc(cAd(S.sehir)))+'</small></div></header>'+window.__fon68.html(f?{fon:f}:w.z.yer==='yol'?{yol:1}:{})+
 (o.kg?kagit(w.v):'<div class="boy68">'+(o.son?''/* gitti: boş çerçeve çizilmez (.boy68:empty) */:'<img class="bdn99" alt="" decoding="sync" data-ruh="'+w.ruh+'" src="por/boy/'+RESIM+'.webp" onerror="this.remove()">')+'</div>')+
 '<main>'+w.log.slice(-3).map(function(x){return x[0]===2?'<p class="an">'+esc(x[1])+'</p>':'<div class="b '+(x[0]?'sen':'o')+'"><p>'+esc(x[1])+'</p></div>';}).join('')+'</main><footer>'+w.op.map(function(q,i){return '<button data-f="op" data-i="'+i+'" class="'+(q.go?'go':'op')+'">'+esc(q.t)+'</button>';}).join('')+'</footer>';}
if(DOM){el=document.createElement('div');el.id='om99';el.className='yy';el.hidden=true;document.body.appendChild(el);
 el.addEventListener('click',function(ev){ev.stopPropagation();var b=ev.target.closest('[data-f]');if(!AC||!b)return;if(b.dataset.f==='kapat')return kapat();var o=AC.op[+b.dataset.i];if(!o)return;o.f();if(AC)ciz();kaydet();},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&AC)kapat();});
 var on=null,ist=null,_r=render;render=function(){if(AC&&(!S||S.ekran!=='oyun')){AC=null;el.hidden=true;}
  try{/* ölüm: miras geçmeden önce defter kapanır */if(S&&S.ekran==='oyun'&&S.olum&&!(S.om99&&S.om99.bek&&S.om99.bek.g1===S.olum.gun)){var d0=D(),k=kayit(S.olum.yas);k.g1=S.olum.gun;d0.bek=k;}}catch(e){console.error('om99o',e);}
  var x=_r.apply(this,arguments);
  try{var y=S&&S.ekran==='oyun'?(S.mod==='dunya'?'dunya':S.panel||'sehir')+'|'+S.sehir:null,o=on;on=y;if(y&&o&&o!==y)ist=y;else if(ist!==y)ist=null;/* gelişte başka kart açıksa o kapanınca bakılır */
   if(y&&!mesgul()){var d=D();
    if(d.bek&&!S.olum){if(!S.aktif){if(d.bek.ad!==S.ad){var v=d.bek;d.bek=null;d.olu=(d.olu||0)+1;ac(v.ilk?OLUM:OLUM2,v,1);kaydet();}else d.bek=null;}}
    else if(!S.aktif&&(ist===y||d.sv&&S.gun-d.sv.g<=4&&S.mod==='dunya')){var yer=S.mod==='dunya'?(d.sv&&S.gun-d.sv.g<=4?'kamp':'yol'):S.panel==='han'?'han':S.panel==='pazar'?'pazar':null,z=yer&&(sec(yer)||yer==='kamp'&&ist===y&&sec('yol'));ist=null;if(z){ac(z);kaydet();}}}}catch(e){console.error('om99',e);}
  return x;};}
/* defterin sayaçları */
if(typeof savasBitir==='function'){var _s=savasBitir;savasBitir=function(s){var sv=S.savas,say=sv&&!sv.bitti&&!sv.ogr,n=sv&&Math.round(sv.biz||0),m=sv&&Math.round(sv.ilk||0),kv=sv&&sv.bl207,x=_s.apply(this,arguments);
 try{if(say){var d=D(),r=s==='zafer'?'z':s==='cekildi'?'c':'y';if(kv){if(r==='z')d.b.s++;}else if(m>=4||r!=='z'){d.b[r]++;if(m>=25||r!=='z')d.sv={g:S.gun,r:r,n:n,m:m};}}}catch(e){}return x;};}
if(typeof fethet==='function'){var _f=fethet;fethet=function(){var x=_f.apply(this,arguments);try{D().b.f++;}catch(e){}return x;};}
window.__om99={SAH:SAH,OLUM:OLUM,D:D,sec:sec,ac:ac,kayit:kayit,acik:function(){return !!AC;},kapat:kapat,get hal(){return AC;}};
})();
