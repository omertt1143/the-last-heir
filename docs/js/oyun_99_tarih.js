/* GERÇEK TARİH AKIŞI (window.__th99, durum S.th99; kaynaklar CLAUDE.md'de)
   · Harita: 1550'de herkes gerçek yerinde. Şehirler yalnız tarihte el değiştirdiği gün el değiştirir (OLAY). Oyuncu şehri ya da saldıranın üssünü aldıysa olay olmaz: tarihi sen bozarsın.
     Bir devletten en az iki şehir koparırsan zayıflar; o gün onunla savaşta olan komşusu fırsat kollar (dunyaAy → firsat).
   · Diplomasi: IL savaş, barış, ateşkes ve ittifakları yılıyla tutar. DUSMANLAR ve DOSTLAR her gün buradan dolar; haberler, divanlar ve seferler onu okur.
   · Hükümdarlar: __t152.HUK burada 1550–1630 arasına tamamlanır. Boşlukta ölü kral geri gelmez, makam vekili görünür (VEKIL).
   · Ulufe: her ülkenin ödeme günü ayrı (GUN). Ücret her gün deftere yazılır, günü gelince toptan ödenir; gecikirse önce moral düşer, 10. günden sonra asker dağılır. Zar yok.
     Ganimetçi (akıncı, Tatar) maaş almaz: ganimetten pay alır, 60 gün savaşsız kalırsa dağılmaya başlar. Topraklı süvari (sipahi, pomeşçik, Kızılbaş) sahip olduğun şehir kadar tımar bulur; kalanı ulufelidir.
   Yalnız 1550 dönem paketinde çalışır. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__th99)return;
var KL=['osm','saf','ven','alm','mos','kir','ita','fra','leh'];
var acik=function(){try{return !window.DONEM||!DONEM.aktifId||DONEM.aktifId==='d1550';}catch(e){return true;}};
var D=function(){return S.th99=S.th99||{b:{},g:{},ge:{},ss:S.gun||0};};
var es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var yil=function(){return yilNow();},ek=function(a,b){try{return ekle(a,b);}catch(e){return a;}};
var hs=function(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
var mulk=function(c){return !!(S.mulk&&S.mulk[c]);};

/* ================= 1) DEVLETLER ARASI ================= */
/* [a, b, baş, son, tür, ad]   s: savaş, b: barış, a: ateşkes, i: ittifak, v: b, a'ya bağlı */
var IL=[
 ['osm','saf',1548.2,1555.41,'s','İran seferleri'],['osm','saf',1555.41,1578.3,'b','Amasya Antlaşması'],['osm','saf',1578.3,1590.22,'s','Kafkasya ve Tebriz savaşı'],['osm','saf',1590.22,1603.7,'b','İstanbul Antlaşması'],['osm','saf',1603.7,1612.9,'s','Tebriz ve Revan savaşı'],
 ['osm','alm',1547.46,1551.7,'a','Edirne Ateşkesi: yılda 30.000 duka haraç'],['osm','alm',1551.7,1562.45,'s','Erdel ve Macaristan savaşı'],['osm','alm',1562.45,1565.4,'a','Sekiz yıllık ahidname: yılda 30.000 duka'],['osm','alm',1565.4,1568.13,'s','Zigetvar savaşı'],['osm','alm',1568.13,1593.5,'a','Edirne Antlaşması: yılda 30.000 duka'],['osm','alm',1593.5,1606.86,'s','Uzun Savaş'],['osm','alm',1606.86,1663,'b','Zitvatorok Antlaşması'],
 ['osm','ven',1540.75,1570.4,'b','Ahidname: Kıbrıs için yılda 8.000 duka'],['osm','ven',1570.4,1573.18,'s','Kıbrıs savaşı'],['osm','ven',1573.18,1645,'b','Ahidname: Venedik 300.000 duka öder'],
 ['osm','fra',1536,1640,'i','Habsburg’a karşı ittifak'],['osm','kir',1475,1700,'v','Kırım Hanlığı padişaha bağlıdır'],['osm','leh',1533,1620,'b','Ömür boyu barış ahidnamesi'],
 ['osm','ita',1550.4,1581.1,'s','Akdeniz savaşı: İspanya ve Papalık donanması'],['osm','ita',1581.1,1610,'a','İspanya ile Akdeniz ateşkesi'],
 ['osm','mos',1569.4,1570.3,'s','Astrahan seferi'],
 ['mos','kir',1550,1594.4,'s','Bozkır akınları'],
 ['mos','leh',1537.1,1562.1,'a','Uzatılan ateşkes'],['mos','leh',1562.1,1570.45,'s','Livonya Savaşı'],['mos','leh',1570.45,1577.4,'a','Üç yıllık ateşkes, sonra uzatıldı'],['mos','leh',1577.4,1582.04,'s','Batory’nin Livonya seferleri'],['mos','leh',1582.04,1609.7,'a','Yam-Zapolski Ateşkesi'],['mos','leh',1609.7,1618.9,'s','Smolensk savaşı'],
 ['mos','alm',1558.05,1561.9,'s','Livonya Savaşı'],
 ['fra','alm',1544.7,1551.9,'b','Crépy Barışı'],['fra','alm',1551.9,1559.26,'s','Habsburg-Valois savaşı'],['fra','alm',1559.26,1635,'b','Cateau-Cambrésis Barışı'],
 ['fra','ita',1551.5,1559.26,'s','İtalya Savaşı'],['fra','ita',1559.26,1635,'b','Cateau-Cambrésis Barışı'],
 ['ven','ita',1571.4,1573.18,'i','Kutsal İttifak'],['alm','ita',1547,1618,'i','Habsburg hanedanı'],['alm','leh',1535,1587,'b','Hanedan evlilikleri'],['kir','leh',1550,1589,'a','Lehistan hana her yıl armağan yollar'],['mos','saf',1550,1610,'b','Hazar ticareti']];
function il(a,b,y){y=y||yil();for(var i=0;i<IL.length;i++){var r=IL[i];if((r[0]===a&&r[1]===b||r[0]===b&&r[1]===a)&&y>=r[2]&&y<r[3])return {t:r[4],b:r[2],ad:r[5],ust:r[0]};}return null;}
function cift(t){var y=yil();return IL.filter(function(r){return y>=r[2]&&y<r[3]&&t.indexOf(r[4])>=0;}).map(function(r){return [r[0],r[1]];});}
function tazele(){if(!acik()||!S)return;var s=cift('s'),d=cift('iv');if(typeof DUSMANLAR!=='undefined'&&s.length){DUSMANLAR.length=0;s.forEach(function(x){DUSMANLAR.push(x);});}
 if(typeof DOSTLAR!=='undefined'&&d.length){DOSTLAR.length=0;d.forEach(function(x){DOSTLAR.push(x);});}}
/* oyuncunun devletlerle ilk ilişkisi: doğduğu ülkenin o günkü hâli */
var BAS={s:-35,a:-10,b:5,i:35,v:40};
if(typeof diplo==='function'){var _d=diplo;diplo=function(k){var yeni=!(S.diplo&&S.diplo[k]),X=_d.apply(this,arguments);if(yeni&&X&&acik()){var h=S.civ&&S.civ.k,r=h&&h!==k?il(h,k):null;if(r)X.il=BAS[r.t]||0;}return X;};}
var AHY=function(n){return 400+n*60;},AHG=1825;
function ahitDugme(k,X,hz,n){var al=X.skor>=25,f=AHY(n);return '<button class="chip" data-a="krl" data-t="th99" data-k="ahit" data-c="'+k+'" '+(hz&&X.skor>=-60&&(al||S.para>=f)?'':'disabled')+'>📜 Beş yıllık ahidname<small>'+(al?'Onlar sana her yıl '+f+' akçe öder.':'Barış karşılığı sen her yıl '+f+' akçe ödersin. Ödemezsen barış bozulur.')+'</small></button>';}
function ticDugme(k,X){if(X.tic)return '<button class="chip" disabled>⚓ Ticaret ahidnamesi yürürlükte<small>Şehir gelirin +%3. Savaş çıkarsa düşer.</small></button>';return '<button class="chip" data-a="krl" data-t="th99" data-k="tic" data-c="'+k+'" '+(X.il>=20&&S.para>=300&&X.d!=='savas'?'':'disabled')+'>⚓ Ticaret ahidnamesi ver (300 akçe)<small>'+(X.il>=20?'Tüccarları limanlarına serbest girer: şehir gelirin +%3, ilişki +8.':'İlişki en az 20 olmalı.')+'</small></button>';}
if(typeof krlGelirCarp==='function'){var _g=krlGelirCarp;krlGelirCarp=function(){var n=0,Q=S.diplo||{};Object.keys(Q).forEach(function(k){if(Q[k].tic&&Q[k].d!=='savas')n++;});return _g.apply(this,arguments)+.03*n;};}
if(typeof krlTik==='function'){var _k=krlTik;krlTik=function(a,b){if(!(a==='krl'&&b&&b.dataset&&b.dataset.t==='th99'))return _k.apply(this,arguments);var q=b.dataset.k,c=b.dataset.c,m='';
  if(q==='ac'){ac('dev');return true;}var X=diplo(c),f=AHY(krlSehirSay(c));
  if(q==='ahit'&&X.d==='savas'&&S.gun-X.bas>=7&&X.skor>=-60){var al=X.skor>=25;if(!al&&S.para<f)return true;S.para+=al?f:-f;X.d='ateskes';X.ateskeBit=S.gun+AHG;X.ahit={f:al?f:-f,g:S.gun};X.il=Math.min(100,X.il+10);m='📜 '+KUL_AD[c]+' ile beş yıllık ahidname imzalandı.';}
  else if(q==='tic'&&!X.tic&&X.il>=20&&S.para>=300&&X.d!=='savas'){S.para-=300;X.tic=S.gun;X.il=Math.min(100,X.il+8);m='⚓ '+KUL_AD[c]+' tüccarlarına ticaret ahidnamesi verdin.';}
  if(m){krlHaber(m);kaydet();toast(m);render();}return true;};}
function ahitGun(){var Q=S.diplo||{};Object.keys(Q).forEach(function(k){var X=Q[k],A=X.ahit;if(X.d==='savas'){delete X.tic;delete X.ahit;return;}if(!A)return;if(X.d!=='ateskes'){delete X.ahit;return;}
  if(S.gun-A.g<365)return;A.g=S.gun;if(S.gun>=X.ateskeBit)return;if(A.f>0){S.para+=A.f;krlHaber('💰 '+KUL_AD[k]+' yıllık vergisini gönderdi: '+A.f+' akçe.');}
  else if(S.para>=-A.f){S.para+=A.f;krlHaber('💰 '+KUL_AD[k]+' ahidnamesi için yıllık '+(-A.f)+' akçe ödendi.');}
  else{X.d='savas';X.bas=S.gun;X.skor=0;X.il=Math.max(-100,X.il-20);delete X.ahit;krlHaber('⚔ Yıllık ödemeyi yapamadın; '+KUL_AD[k]+' ahidnameyi bozdu.');}});}

/* ================= 2) HARİTA ================= */
/* [yıl, şehir, kimden, kime, saldıranın üssü, yeni bey, unvanı, haber] */
/* yıl, haberin (TARIH) yılından büyük olmamalı: haber önce gelirse yalan söyler */
var OLAY=[
 [1552.78,'kazan','kir','mos','moskova','Aleksandr Gorbatıy','Voyvoda'],
 [1556.5,'hacitarhan','kir','mos','moskova','İvan Çeremisinov','Voyvoda'],
 [1581.04,'riga','alm','leh','wilno','Jerzy Radziwiłł','Livonya valisi'],
 [1585.6,'tebriz','saf','osm','erzurum','Cafer Paşa','Beylerbeyi'],
 [1603.8,'tebriz','osm','saf','kazvin','Zülfikar Han Karamanlu','Beylerbeyi']];
var EKH=[
 [1551.62,'Kazan’da çocuk han Ütemiş Giray ile annesi Süyümbike Moskova’ya götürüldü; tahta Çar’ın adamı Şah Ali oturdu.'],
 [1551.72,'Erdel yüzünden Edirne Ateşkesi bozuldu; Osmanlı ile Habsburg yeniden savaşta.'],
 [1552.56,'Kara Ahmed Paşa Temeşvar’ı aldı.'],
 [1558.06,'Moskova ordusu Livonya’ya girdi; Baltık’ta uzun bir savaş başladı.'],
 [1559.26,'Cateau-Cambrésis Barışı: Fransa ile Habsburg arasındaki İtalya savaşları bitti.'],
 [1561.91,'Vilnius Antlaşması: Livonya Tarikatı dağıldı; Riga serbest şehir oldu.'],
 [1562.2,'Fransa’da Katoliklerle Hugenotlar arasında din savaşı başladı.'],
 [1562.45,'Osmanlı ile Habsburg sekiz yıllık ahidname imzaladı.'],
 [1568.14,'Edirne Antlaşması: Osmanlı ile Habsburg barıştı; İmparator yılda 30.000 duka ödeyecek.'],
 [1573.19,'Venedik Kıbrıs’tan vazgeçti ve 300.000 duka ödeyerek Osmanlı ile barıştı.'],
 [1581.05,'Riga, Lehistan kralı Batory’ye bağlandı.'],
 [1582.05,'Yam-Zapolski Ateşkesi: Moskova Livonya’dan çekildi.'],
 [1595.06,'III. Murad öldü; III. Mehmed tahta çıktı.'],
 [1598.3,'Nantes Fermanı: Fransa’da din savaşları bitti.'],
 [1603.81,'Şah Abbas Tebriz’i geri aldı.'],
 [1606.87,'Zitvatorok Antlaşması: Osmanlı ile Habsburg arasındaki Uzun Savaş bitti.']];
var IDX0=0;
function haberKur(){if(TARIH.some(function(t){return t.m===EKH[0][1];}))return;IDX0=TARIH.length;EKH.forEach(function(h){TARIH.push({y:h[0],m:h[1]});});}
/* hangi haber hangi fethi anlatıyor: fetih olmadıysa haber de değişir */
var HAB=[[/^Moskova çarı IV\. İvan Kazan/,0],[/^IV\. İvan Astrahan/,1],[/^Riga, Lehistan/,2],[/^Osman Paşa Tebriz/,3],[/^Şah Abbas Tebriz’i geri/,4]];
function kuruldu(){if(!S||S.ekran!=='oyun'||!acik())return false;var d=D();if(d.kur)return true;d.kur=1;d.ol={};d.gec={};
 var eski=(S.gun||0)>0;d.eski=eski?1:0;
 if(eski){/* eski kayıt: geçmiş haberler bir anda yağmasın, geçmiş fetihler yapılmış sayılsın; harita olduğu gibi kalır */S.tarihDone=S.tarihDone||[];for(var i=IDX0;i<TARIH.length;i++)if(TARIH[i].y<yil()&&S.tarihDone.indexOf(i)<0)S.tarihDone.push(i);OLAY.forEach(function(o,i){if(o[0]<yil())d.ol[i]=1;});}
 else harita0();return true;}
function koy(c,k,lord,unvan){S.sahip=S.sahip||{};S.lordAd=S.lordAd||{};S.unvanAd=S.unvanAd||{};S.sahip[c]=k;S.lordAd[c]=lord;S.unvanAd[c]=unvan;}
function harita0(){if(!CITIES.kazan)return;if(S.sehir!=='kazan'&&S.dogum!=='kazan'&&!mulk('kazan'))koy('kazan','kir','Kazan Beyleri','Hanlık meclisi');try{lordUygula();}catch(e){}}
function olaylar(){var d=D();OLAY.forEach(function(o,i){if(d.ol[i]||yil()<o[0])return;d.ol[i]=1;var c=o[1];if(!CITIES[c])return;var sa=sahipOf(c),us=sahipOf(o[4]);
  if(sa===o[3]){d.gec[i]=1;return;}if(sa!==o[2]||us!==o[3]){d.gec[i]=sa==='oyuncu'?'sen':'us';return;}
  d.gec[i]=1;window.__dn156.aktar(o[3],o[2],c);S.lordAd[c]=o[5];S.unvanAd[c]=o[6];(d.bey=d.bey||{})[c]=S.gun;lordUygula();});}
if(typeof tarihGun==='function'){var _t=tarihGun;tarihGun=function(){var geri=[];try{if(kuruldu()){var d=D(),y=yil();TARIH.forEach(function(t,i){if((S.tarihDone||[]).indexOf(i)>=0||y<t.y)return;HAB.forEach(function(h){if(!h[0].test(t.m))return;var o=OLAY[h[1]],c=o[1];olaylar();var g=d.gec[h[1]];if(g===1||(g==null&&sahipOf(c)===o[3]))return;
    geri.push([t,t.m,t.sok]);t.m=(g==='sen'||sahipOf(c)==='oyuncu'?KUL_AD[o[3]]+' ordusu '+ek(CITIES[c].ad,'ye')+' yürümeyi göze alamadı; şehirde senin sancağın var.':KUL_AD[o[3]]+' ordusu '+ek(CITIES[c].ad,'ye')+' yürüyemedi; tarih başka aktı.');t.sok=null;(d.mt=d.mt||{})[i]=t.m;});});}}catch(e){if(window.console)console.error('th99 haber',e);}
  try{return _t.apply(this,arguments);}finally{geri.forEach(function(g){g[0].m=g[1];g[0].sok=g[2];});}};}
/* yaşananlar sayfası da değişen haberi yazar */
if(typeof tarihHTML==='function'){var _th=tarihHTML;tarihHTML=function(){var g=[],m=S.th99&&S.th99.mt||{};Object.keys(m).forEach(function(i){if(TARIH[i]){g.push([TARIH[i],TARIH[i].m]);TARIH[i].m=m[i];}});try{return _th.apply(this,arguments);}finally{g.forEach(function(x){x[0].m=x[1];});}};}
/* dönemler: yükseliş ve çöküş de tarihten */
var DEV={osm:[[1550,1558.5,'yuk'],[1558.5,1561.8,'cok'],[1561.8,1579.8,'yuk'],[1595,1610,'cok']],saf:[[1576.4,1588,'cok'],[1588,1629,'yuk']],mos:[[1550,1565,'yuk'],[1570,1584,'cok'],[1598.1,1613,'cok']],fra:[[1562.2,1598.3,'cok'],[1598.3,1610,'yuk']],leh:[[1572.5,1576.3,'cok'],[1576.3,1586.9,'yuk']],kir:[[1584.4,1588.3,'cok'],[1569,1575,'yuk']],alm:[[1608,1630,'cok']],ven:[[1570.4,1571.8,'yuk']],ita:[[1571.4,1572.5,'yuk']]};
function dunyaAy(){var W=window.__dn156,P=W.P(),y=yil();KL.forEach(function(k){var e='durgun';(DEV[k]||[]).forEach(function(r){if(y>=r[0]&&y<r[1])e=r[2];});var Q=P[k];if(!Q)return;Q.era=e;Q.t=9999;Q.tm=e==='yuk'?.6:e==='cok'?-.6:0;Q.m=Math.max(-1,Math.min(1,(Q.m||0)+(Q.tm-(Q.m||0))*.12));});firsat(W);}
/* tarih bozulunca: oyuncunun zayıflattığı devlete, o gün onunla savaşta olan komşu saldırır. Yılda en çok bir şehir; en güçlü komşu, en yakın şehir. */
var uz=function(a,b){return Math.hypot(CITIES[a].x-CITIES[b].x,CITIES[a].y-CITIES[b].y);};
function firsat(W){var d=D();if(S.gun-(d.fs||-999)<365)return;var kop={};Object.keys(S.mulk||{}).forEach(function(c){var k=S.mulk[c].eski;if(k)kop[k]=(kop[k]||0)+1;});
 KL.some(function(B){if((kop[B]||0)<2)return false;var SB=W.sahipler(B);if(SB.length<2)return false;var en=null;
  KL.forEach(function(A){if(A===B)return;var r=il(A,B);if(!(r&&r.t==='s'||(S.sv193&&(S.sv193[A+'|'+B]>S.gun||S.sv193[B+'|'+A]>S.gun))))return;if(W.guc(A)<W.guc(B)*1.2)return;W.sahipler(A).forEach(function(a){SB.forEach(function(c){if(CITY_EK[c].b>=3)return;var u=uz(a,c);if(u<=30&&(!en||u<en.u))en={A:A,c:c,u:u};});});});
  if(!en)return false;d.fs=S.gun;W.aktar(en.A,B,en.c);return true;});}

/* ================= 3) HÜKÜMDARLAR VE BEYLER ================= */
var H=function(id,ad,un,b,s,bio,gun,k,nam,mal){return {id:id,ad:ad,unvan:un,b:b,s:s,nam:nam==null?3:nam,mal:mal||['kumas','sarap'],bio:bio,gundem:[[b,null,gun]],p:{tip:'lord',seed:'huk-'+id},k:k};};
var YENI={
 istanbul:[H('mehmed3','III. Mehmed','Padişah',1595.06,1603.98,'Eğri seferinde ordunun başına geçen padişah.','Macaristan’daki uzun savaş hazineyi yoruyor; Anadolu’da Celâlîler ayakta.'),H('ahmed1','I. Ahmed','Padişah',1603.98,1617.9,'On üç yaşında tahta çıkan padişah.','At Meydanı’nın karşısına büyük bir cami yaptırmak istiyor.')],
 venedik:[H('venier-s','Sebastiano Venier','Venedik Dojesi',1577.45,1578.2,'İnebahtı’da donanmaya komuta etmiş yaşlı doge.','Sarayda çıkan yangının izleri onarılıyor.'),H('daponte','Nicolò da Ponte','Venedik Dojesi',1578.2,1585.6,'Seksenini aşmış, bilgili bir doge.','Senato, Onlar Meclisi’nin gücünü kısmayı tartışıyor.'),H('cicogna','Pasquale Cicogna','Venedik Dojesi',1585.6,1595.25,'Rialto’nun taş köprüsünü tamamlatan doge.','Rialto’ya taş bir köprü yapılıyor.'),H('grimani-m','Marino Grimani','Venedik Dojesi',1595.25,1605.98,'Taç giyme şenlikleri dillere düşen doge.','Papalık ile kilise malları yüzünden aramız gergin.'),H('dona-l','Leonardo Donà','Venedik Dojesi',1606.03,1612.55,'Papa’nın aforozuna boyun eğmeyen doge.','Papa şehri aforoz etti; Senato geri adım atmıyor.')],
 roma:[H('sixtus5','Papa V. Sixtus','Papa',1585.3,1590.65,'Roma’nın caddelerini açan, sert papa.','Dikilitaşlar meydanlara taşınıyor; kubbe bitmek üzere.'),H('greg14','Papa XIV. Gregorius','Papa',1590.93,1591.8,'Bir yıl bile tahtta kalamayan papa.','Fransa’daki savaş Roma’yı ikiye böldü.'),H('clemens8','Papa VIII. Clemens','Papa',1592.08,1605.17,'Fransa kralını bağışlayan papa.','Fransa kralı Katolik oldu; Roma onu bağışlamayı konuşuyor.'),H('paul5','Papa V. Paulus','Papa',1605.38,1621.1,'Aziz Petrus’un cephesini tamamlatan papa.','Venedik ile aramızda kilise davası var.')],
 paris:[H('henri4','IV. Henri','Fransa Kralı',1589.6,1610.36,'Tahtı için mezhep değiştiren, din savaşlarını bitiren kral.','Memleket savaştan yorgun; kral herkesi aynı sofraya çağırıyor.'),H('louis13','XIII. Louis','Fransa Kralı',1610.36,1643.3,'Çocuk yaşta tahta çıkan kral.','Annesi Marie de’ Medici onun adına hüküm sürüyor.')],
 viyana:[H('ernst','Arşidük Ernst','Avusturya valisi',1583.8,1593.9,'İmparator Prag’a taşınınca Viyana’yı yöneten arşidük.','İmparator sarayını Prag’a taşıdı; Viyana sınırı bekliyor.'),H('matthias','Arşidük Matthias','Avusturya valisi',1593.9,1612.45,'Osmanlı savaşını yöneten arşidük.','Osmanlı ile uzun savaş sürüyor; asker maaş bekliyor.'),H('matthias2','İmparator Matthias','Kutsal Roma İmparatoru',1612.45,1619.2,'Kardeşinin yerine geçen imparator.','İmparator sarayı yeniden Viyana’ya taşıdı.')],
 prag:[H('vilem','Vilém z Rožmberka','Baş burgrav',1570.1,1583.8,'Bohemya’nın en zengin soylusu.','Bohemya beyleri din özgürlüğü istiyor.','alm',2),H('rudolf2','II. Rudolf','Kutsal Roma İmparatoru',1583.8,1612.05,'Bilime ve tuhaf koleksiyonlara düşkün imparator.','İmparator sarayını Prag’a taşıdı; şehir âlim ve simyacı doldu.','alm',3,['saat','mucevher','cam'])],
 moskova:[H('boris','Boris Godunov','Çar',1598.15,1605.28,'Kayınbiraderinin yerine seçilen çar.','Üst üste kötü hasat var; ülke açlıktan korkuyor.',null,3,['kurk','bal']),H('suyski','IV. Vasili Şuyski','Çar',1606.4,1610.55,'Karışıklık yıllarının boyar çarı.','Kendini şehzade diye tanıtanlar orduyla geliyor.',null,3,['kurk','bal']),H('mihail','I. Mihail Romanov','Çar',1613.15,1645.5,'Karışıklığı bitirmek için seçilen genç çar.','Yıkılan şehirler yeniden kuruluyor.',null,3,['kurk','bal'])],
 krakow:[H('uchanski','Jakub Uchański','Başpiskopos, kral vekili',1572.55,1574.14,'Kral ölünce ülkeyi yöneten başpiskopos.','Soylular yeni kralı seçmek için toplanıyor.'),H('valois','Henryk Walezy','Polonya Kralı',1574.14,1574.46,'Fransa’dan gelen ve dört ay sonra kaçan kral.','Genç kral Lehçe bilmiyor; gözü Paris’te.'),H('uchanski2','Jakub Uchański','Başpiskopos, kral vekili',1574.46,1576.33,'Kral kaçınca ülkeyi yeniden yöneten başpiskopos.','Kral gece vakti Fransa’ya kaçtı; taht yine boş.'),H('karnkowski','Stanisław Karnkowski','Başpiskopos, kral vekili',1586.95,1587.99,'Batory’nin ölümünden sonra ülkeyi yöneten başpiskopos.','İki aday var; iki taraf da orduyla geliyor.'),H('zygmunt3','III. Sigismund Vasa','Polonya Kralı',1587.99,1632.3,'İsveç hanedanından seçilen kral.','Kral iki tacı birden istiyor: Lehistan ve İsveç.')],
 bahcesaray:[H('mehmed2g','II. Mehmed Giray','Kırım Hanı',1577.5,1584.4,'Osmanlı’nın Şirvan seferine giden han.','Padişah bizi İran seferine çağırıyor.',null,2,['at','kilic']),H('islam2','II. İslam Giray','Kırım Hanı',1584.4,1588.3,'Konya’da derviş hayatı yaşarken tahta çağrılan han.','Kardeşinin oğulları bozkırda asker topluyor.',null,2,['at','kilic']),H('gazi2','II. Gazi Giray','Kırım Hanı',1588.3,1607.9,'Bora lakaplı, şiir yazan ve savaşan han.','Han seferde bile şiir yazıyor; ordu Macaristan’a çağrıldı.',null,2,['at','kilic']),H('selamet','I. Selamet Giray','Kırım Hanı',1608.4,1610.4,'Yaşlı yaşta tahta çıkan han.','Moskova’daki karışıklık akıncıları heyecanlandırıyor.',null,2,['at','kilic'])],
 kazvin:[H('abbas','Şah I. Abbas','Safevi Şahı',1587.8,1598.2,'Genç yaşta tahta çıkan, orduyu yeniden kuran şah.','Şah kendi kullarından tüfekli yeni bir ordu kuruyor.','saf',3,['hali','ipek'])],
 isfahan:[H('abbas-i','Şah I. Abbas','Safevi Şahı',1598.2,1629.05,'Başkenti İsfahan’a taşıyan büyük şah.','Büyük bir meydan yapılıyor; dört yanına cami, saray ve çarşı.','saf',3,['hali','ipek'])],
 cenova:[H('doria-g','Giovanni Andrea Doria','Amiral, Cenova’nın efendisi',1560.9,1606.1,'Andrea Doria’nın yeğeni ve mirasçısı.','Kadırgalarımız İspanya kralına hizmet ediyor.',null,2)],
 floransa:[H('ferdinando','I. Ferdinando de’ Medici','Toskana Büyük Dükü',1587.8,1609.1,'Livorno limanını herkese açan büyük dük.','Livorno her milletten tüccara açıldı.'),H('cosimo2','II. Cosimo de’ Medici','Toskana Büyük Dükü',1609.1,1621.15,'Âlimleri koruyan genç büyük dük.','Galileo adında bir hoca gökyüzünü anlatıyor.')],
 napoli:[H('pacheco','Pedro Pacheco','Napoli Kral Naibi',1553.4,1555.9,'Kardinal ve kral naibi.','Naip Siena savaşına para ve asker yolluyor.',null,2),H('alba','Alba Dükü','Napoli Kral Naibi',1555.9,1558.4,'İspanya’nın en sert kumandanı.','Papa ile savaş var; ordu Roma kapılarına yürüdü.',null,2),H('alcala','Alcalá Dükü','Napoli Kral Naibi',1559.45,1571.25,'Yollar ve köprüler yaptıran naip.','Kıyılarda korsan kuleleri yapılıyor.',null,2),H('granvelle','Kardinal Granvelle','Napoli Kral Naibi',1571.3,1575.5,'Kutsal İttifak donanmasını donatan kardinal.','Limanda donanmanın erzağı yükleniyor.',null,2),H('mondejar','Mondéjar Markisi','Napoli Kral Naibi',1575.5,1579.8,'Sert ve sevilmeyen naip.','Şehir vergiden yakınıyor.',null,2),H('zuniga','Juan de Zúñiga','Napoli Kral Naibi',1579.8,1582.9,'Mondéjar’ın yerine gönderilen naip.','Yeni naip kızgın soyluları yatıştırmaya çalışıyor.',null,2),H('osuna','Osuna Dükü','Napoli Kral Naibi',1582.9,1586.85,'Kıtlık yıllarının naibi.','Ekmek pahalandı; halk öfkeli.',null,2),H('miranda','Miranda Kontu','Napoli Kral Naibi',1586.85,1595.85,'Eşkıya ile uğraşan naip.','Dağlarda Marco Sciarra’nın eşkıyası geziyor.',null,2),H('olivares','Olivares Kontu','Napoli Kral Naibi',1595.85,1599.5,'Hesabını bilen naip.','Limana yeni bir rıhtım düşünülüyor.',null,2)],
 amasya:[H('bayezid','Şehzade Bayezid','Amasya sancakbeyi',1558.8,1559.5,'Kardeşi Selim ile taht için çekişen şehzade.','Şehzade Kütahya’dan buraya yollandı; asker topluyor.','osm',1,['at','kilic'])],
 kazan:[H('suyumbike','Süyümbike Hatun','Han naibesi',1549.2,1551.62,'Küçük oğlu Ütemiş Giray adına Kazan’ı yöneten Nogay prensesi.','Moskova Zöye’ye bir kale kurdu; Kazan’ın yolları kesiliyor.','kir',2,['kurk','kumas']),H('sahali','Şah Ali','Kazan Hanı',1551.62,1552.2,'Moskova’nın Kazan tahtına oturttuğu han.','Halk hanı Çar’ın adamı sayıyor.','kir',2,['kurk','at']),H('yadigar','Yadigâr Muhammed','Kazan Hanı',1552.2,1552.78,'Kazan’ın son hanı.','Çar’ın ordusu surlara geliyor; kapılar kapandı.','kir',2,['kurk','at'])],
 hacitarhan:[H('yamgurci','Yamgurçi Han','Astrahan Hanı',1550,1554.5,'İdil ağzındaki hanlığın hanı.','Moskova ile Kırım arasında kaldık.','kir',2,['balik','at']),H('dervisali','Derviş Ali Han','Astrahan Hanı',1554.5,1556.5,'Moskova’nın yardımıyla tahta oturan, sonra Kırım’a dönen han.','Han gizlice Kırım’la yazışıyor.','kir',2,['balik','at'])],
 riga:[H('recke','Johann von der Recke','Livonya üstadı',1549.5,1551.4,'Livonya Tarikatı’nın üstadı.','Şehir Lutherci, tarikat Katolik; ikisi de aynı surun içinde.','alm',2),H('galen','Heinrich von Galen','Livonya üstadı',1551.4,1557.4,'Moskova ile ateşkesi uzatan üstat.','Moskova eski bir vergiyi istiyor; ödeyecek para yok.','alm',2),H('furstenberg','Wilhelm von Fürstenberg','Livonya üstadı',1557.4,1559.7,'Savaş başlarken tarikatın başındaki üstat.','Moskova ordusu sınırı geçti.','alm',2),H('kettler','Gotthard Kettler','Livonya üstadı',1559.7,1561.91,'Tarikatın son üstadı.','Tarikat tek başına ayakta duramıyor; Lehistan’la görüşülüyor.','alm',2)]};
/* makam boşken ya da liste bitince görünen ad */
var VEKIL={istanbul:['Sadaret Kaymakamı','Taht vekili'],venedik:['Signoria','Doge seçiliyor'],roma:['Kardinaller Meclisi','Papa seçiliyor'],paris:['Kral Konseyi','Kral adına'],viyana:['Avusturya Beyleri','Arşidük adına'],prag:['Bohemya Beyleri','Kral adına'],moskova:['Boyar Duması','Çar adına'],krakow:['Lehistan Senatosu','Kral adına'],bahcesaray:['Kalgay Sultan','Han vekili'],cenova:['Cenova Senatosu','Cumhuriyet'],floransa:['Kırk Sekizler Senatosu','Dük adına'],napoli:['Napoli Danışma Meclisi','Naip bekleniyor']  ,riga:['Riga Şehir Meclisi','Serbest şehir']};
/* taşra merkezleri: hükümdar başka yerdeyken sıradan bey oturur, süresi işler */
var TASRA={amasya:['Ahmed Bey','Amasya sancakbeyi'],tebriz:['Hüseyin Han Ustaclu','Beylerbeyi'],kazvin:['Ali Han Şamlu','Han'],isfahan:['Mirza Kasım Rumlu','Han']};
(function(){var T=window.__t152;if(!T||!T.HUK)return;var U=T.HUK;
 var son=function(c,id,s){(U[c]||[]).forEach(function(r){if(r.id===id)r.s=s;});};
 son('istanbul','murad3',1595.06);son('viyana','rudolf2',1583.8);
 Object.keys(YENI).forEach(function(c){U[c]=(U[c]||[]).concat(YENI[c]).sort(function(a,b){return a.b-b.b;});});
 (U.tebriz||[]).forEach(function(r){r.k='saf';});
 })();
/* oyun_13 yalnız kendi şehirlerine canlı ad bağlar; Kazan, Riga gibi yenilere burada bağlanır */
function adKur(){var T=window.__t152;if(!T)return;Object.keys(YENI).forEach(function(c){var E=CITY_EK[c];if(!E)return;['lord','unvan'].forEach(function(f){var q=Object.getOwnPropertyDescriptor(E,f);if(q&&q.get)return;var base=E[f];Object.defineProperty(E,f,{get:function(){try{var R=T.rulerOf(c);if(R)return f==='lord'?R.ad:R.unvan;}catch(e){}return base;},set:function(v){base=v;},configurable:true,enumerable:true});});});}
function vekilKur(){Object.keys(VEKIL).concat(Object.keys(TASRA)).forEach(function(c){var v=VEKIL[c]||TASRA[c];if(!CITY_EK[c]||typeof ORIJ_LORD==='undefined')return;ORIJ_LORD[c]={lord:v[0],unvan:v[1]};CITY_EK[c].lord=v[0];CITY_EK[c].unvan=v[1];});}
/* dönem paketi şehirleri baştan yazınca (oyun_11) vekiller de yeniden konur */{var _lu=lordUygula;lordUygula=function(){try{if(acik()&&ORIJ_LORD.roma&&ORIJ_LORD.roma.lord!==VEKIL.roma[0])vekilKur();}catch(e){}return _lu.apply(this,arguments);};}
/* sıradan beyler: Osmanlı beyi üç dört yılda bir tayin olur, Venedik valisi iki yılda bir değişir, ötekiler ömür boyu oturur */
var SOY={ven:['Contarini','Morosini','Venier','Grimani','Barbaro','Bembo','Loredan','Gritti'],alm:['von Hardegg','von Salm','von Thurn','von Schwendi','Tucher','Imhoff'],fra:['de Tende','de Tavannes','de Montluc','de Brissac','de Cossé'],ita:['Spinola','Orsini','Colonna','Farnese','Strozzi'],leh:['Radziwiłł','Tarnowski','Tęczyński','Firlej','Zborowski','Chodkiewicz'],mos:['Şuyski','Vorotınski','Mstislavski','Şeremetev','Kurbski','Trubetskoy'],kir:['Mirza'],saf:['Han Ustaclu','Han Şamlu','Han Tekelü','Han Afşar','Han Türkmen'],osm:['Bey','Ağa','Paşa']};
var ILKAD={osm:['Mehmed','Ali','Hasan','Hüseyin','İskender','Ferhad','Behram','Hızır','Sinan','Mahmud','Davud','Ramazan'],mos:['İvan','Vasili','Pyotr','Mihail','Fyodor','Andrey','Dmitri'],saf:['Murad','Hüseyin','İbrahim','Veli','Şahkulu','Halil','Emir']};
function beyAdi(c,k,n){var A=ILKAD[k]||ADLAR.e[k]||ADLAR.e.osm,L=SOY[k]||[''],h=Math.imul(hs(c+'|'+n)^(n*40503),2654435761)>>>0,un=CITY_EK[c].unvan;var s=k==='osm'?(/eylerbeyi|vali/i.test(un)?'Paşa':/dizdar|ağa|kethüda/i.test(un)?'Ağa':'Bey'):L[(h>>>5)%L.length];return A[h%A.length]+' '+s;}
function beyAta(c){var d=D(),k=sahipOf(c);d.n=d.n||{};d.n[c]=(d.n[c]||0)+1;S.lordAd=S.lordAd||{};var o=CITY_EK[c].lord,a=beyAdi(c,k,d.n[c]);if(a===o){d.n[c]++;a=beyAdi(c,k,d.n[c]);}S.lordAd[c]=a;lordUygula();return a;}
var SURE={osm:1300,ven:730};
function beyGun(){var d=D();d.bey=d.bey||{};var say=0;Object.keys(CITIES).forEach(function(c){var k=sahipOf(c);if(k==='oyuncu'||say)return;var R=null;try{R=window.__t152.rulerOf(c);}catch(e){}if(R||VEKIL[c])return;
  var su=SURE[k]||5500;if(d.bey[c]==null){d.bey[c]=S.gun-hs(c)%Math.round(su*.8);return;}if(S.gun-d.bey[c]<su)return;if(S.hizmet&&S.hizmet.lord===c)return;/* hizmetindeki bey sen varken gitmez */
  say=1;d.bey[c]=S.gun;var o=CITY_EK[c].lord,un=CITY_EK[c].unvan,a=beyAta(c);S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.round((S.lordIliski[c]||0)*.7);
  akisEkle(SURE[k]?'📜 '+un+' '+o+' başka yere tayin edildi; '+ek(CITIES[c].ad,'ye')+' '+a+' geldi.':'✝ '+un+' '+o+' öldü; yerine '+a+' geçti.');});}
if(typeof dunyaGun==='function'){var _dg=dunyaGun;dunyaGun=function(){if(!acik()||!S)return _dg.apply(this,arguments);/* rastgele bey ölümü yerine süreli görev */ceteGun();S.lordAd=S.lordAd||{};S.unvanAd=S.unvanAd||{};S.sahip=S.sahip||{};if(kuruldu())beyGun();};}
/* hükümdar değişince haber: TARIH'te zaten anlatılanlar tekrar edilmez */
function hukGun(){var d=D(),i={};d.hk=d.hk||{};Object.keys(window.__t152.HUK).forEach(function(c){var R=window.__t152.rulerOf(c),n=R?R.id:'-',o=d.hk[c];d.hk[c]=n;if(o==null||o===n||!R||o==='-'&&false)return;if(/^(selim2|murad3|mehmed3|feodor|batory|sahali|suyumbike|bayezid|abbas-i)$/.test(R.id))return;if(i[R.ad])return;i[R.ad]=1;akisEkle('👑 '+CITIES[c].ad+': '+R.unvan+' '+R.ad+' başa geçti.','tarih');});}

/* ================= 4) ASKER: ULUFE, TIMAR, GANİMET ================= */
var GUN={osm:90,fra:90,leh:90,saf:90,kir:90,alm:30,ven:45,ita:45,mos:180};
var AD={osm:'Ulufe',alm:'Sold',ven:'Paga',ita:'Paga',fra:'Solde',leh:'Żołd',mos:'Jalovanye',saf:'Mevacib',kir:'Ulufe'};
var KD=function(t){var A=ASKERLER[t],m=/_(ven|alm|mos|kir|ita|fra|leh|saf)$/.exec(t);return A&&A.kul||(m?m[1]:'osm');};
function birimKur(){var A=ASKERLER,q=function(t,o){if(A[t])Object.assign(A[t],o);};
 q('acemi',{ucret:.4,ust:['yeniceri','kemankes']});q('azap',{ust:['sekban']});q('sekban',{egitim:28});
 q('akinci',{ucret:0,ode:'ganimet'});q('sipahi',{ode:'toprak'});q('sipahi_mos',{ode:'toprak'});q('sipahi_saf',{ode:'toprak'});
 ['acemi','azap','okcu','akinci','kemankes','sipahi'].forEach(function(t){q(t+'_kir',{ucret:0,ode:'ganimet'});});
 /* 30 Aralık: Mirza süvarisi maaşsız olduğu hâlde sipahiden güçlüydü. Kırım'ın seçkinleri (Mirza, usta atlı okçu) yarım ulufe alır; ganimetçi değildir, savaşsızlıkta dağılmaz */
 q('sipahi_kir',{ucret:1.3,ode:undefined});q('kemankes_kir',{ucret:ASKERLER.kemankes?Math.round(ASKERLER.kemankes.ucret*50)/100:.8,ode:undefined});q('akinci_saf',{ucret:.8});
 q('azap_alm',{ucret:1,guc:1.25});q('yeniceri_alm',{ucret:2});/* Doppelsöldner: tam iki kat */
 q('e_via1',{ucret:1.7});q('e_via2',{ucret:3.4});q('yeniceri_mos',{ucret:1.2});q('e_mos1',{ucret:1.4});q('e_mos2',{ucret:2.4});
 q('yeniceri_fra',{ust:undefined});}
/* dönem paketi (oyun_11 uygula) bütün tabloları açılış hâline döndürür: 1550 seçilince ayarlar yeniden konur */
function kurHepsi(){haberKur();adKur();vekilKur();birimKur();}
if(acik())kurHepsi();
if(window.DONEM&&DONEM.uygula){var _uy=DONEM.uygula;DONEM.uygula=function(id){var r=_uy.apply(this,arguments);if(r&&acik())try{kurHepsi();}catch(e){if(window.console)console.error('tarih kur',e);}return r;};}
/* tımar yeri: sahip olduğun şehrin büyüklüğünün dört katı kadar süvari toprağından geçinir */
function tımar(){var n=0;try{mulkler().forEach(function(c){n+=4*(CITY_EK[c].b||1);});}catch(e){}return n;}
function gruplar(){var o={},yer=tımar();Object.keys(S.ordu||{}).forEach(function(t){var A=ASKERLER[t],n=S.ordu[t];if(!A||!n)return;var k=KD(t),g=o[k]=o[k]||{n:0,u:0,t:0,y:0};if(A.ode==='ganimet'){g.y+=n;return;}if(A.ode==='toprak'){var f=Math.min(n,yer);yer-=f;g.t+=f;n-=f;}g.n+=n;g.u+=n*(A.ucret||0);});return o;}
if(typeof orduUcret==='function'){var _ou=orduUcret;orduUcret=function(){if(!acik())return _ou.apply(this,arguments);var g=gruplar();return Math.round(Object.keys(g).reduce(function(a,k){return a+g[k].u;},0)*10)/10;};}
var kalan=function(k){return Math.max(0,(GUN[k]||90)-(S.gun-(D().g[k]==null?S.gun:D().g[k])));};
/* gunIsle çağırır: bugünkü ücreti deftere yazar, günü geldiyse öder; kasadan ayrıca bir şey düşülmez */
function gunUcret(){if(!acik())return orduUcret();if(!kuruldu())return orduUcret();var d=D(),g=gruplar();
 Object.keys(g).forEach(function(k){if(!g[k].u)return;if(d.g[k]==null)d.g[k]=S.gun-1;d.b[k]=(d.b[k]||0)+g[k].u;});
 Object.keys(d.b).forEach(function(k){var b=Math.round(d.b[k]);if(d.b[k]<=0){delete d.b[k];delete d.g[k];return;}var bos=!g[k]||!g[k].u,kl=bos?0:kalan(k),ad=AD[k]||'Ulufe';
  if(kl>0){if(kl===20||kl===7)haber('💰 '+ad+' gününe '+kl+' gün var: şimdiden '+fmt(b)+' akçe birikti ('+KUL_AD[k]+' askerleri).');return;}
  if(S.para>=b){S.para-=b;delete d.b[k];d.g[k]=S.gun;d.ge[k]=0;if(!bos)S.asker.moral=Math.min(100,S.asker.moral+3);if(b>=5)haber('💰 '+ad+' dağıtıldı: '+fmt(b)+' akçe ('+KUL_AD[k]+' askerleri).');return;}
  /* kasada ne varsa verilir (300 akçe harçlık kalır); borcun beşte biri kalmışsa asker bekler */
  var ver=Math.floor(Math.max(0,S.para-300));if(ver>0){S.para-=ver;d.b[k]-=ver;b-=ver;if(ver>=50)haber('💰 '+ad+' eksik ödendi: '+fmt(ver)+' akçe verildi, '+fmt(b)+' akçe borç kaldı.');}
  if(!bos&&b<=g[k].u*(GUN[k]||90)*.2)return;
  var n=d.ge[k]=(d.ge[k]||0)+1;
  if(bos){if(n>=30){delete d.b[k];delete d.g[k];d.ge[k]=0;S.itibar=Math.max(0,(S.itibar||0)-20);haber('💰 Ölen askerlerinin hakkını ödeyemedin; adın lekelendi (nam −20).');}return;}
  S.asker.moral=Math.max(0,S.asker.moral-5);
  if(n===1)haber('💰 '+ad+' günü geldi ama kasada '+fmt(b)+' akçe yok. Askerler homurdanıyor.');
  if(n===5)haber(k==='osm'?'🍲 Yeniçeriler kazanı devirdi: ulufe isteriz!':'📢 '+KUL_AD[k]+' askerleri talimi bıraktı: paramızı isteriz!');
  if(n>=10){var top=0;Object.keys(S.ordu).forEach(function(t){if(KD(t)!==k||ASKERLER[t].ode==='ganimet')return;var x=Math.max(1,Math.ceil(S.ordu[t]*.05));top+=x;S.ordu[t]-=x;if(S.ordu[t]<=0)delete S.ordu[t];});orduSay();d.b[k]*=1-Math.min(1,top/g[k].n);/* giden, alacağını da bırakır */if(top&&n%5===0)haber('💰 Parasını alamayan askerler her gün dağılıyor; bugün '+top+' kişi gitti.');}});
 ganimetciGun();ahitGun();return 0;}
function haber(m){gunlukYaz(m);try{toast(m.slice(0,90));}catch(e){}}
var gani=function(){return Object.keys(S.ordu||{}).reduce(function(a,t){return a+(ASKERLER[t]&&ASKERLER[t].ode==='ganimet'?S.ordu[t]:0);},0);};
function ganimetciGun(){var d=D(),n=gani();if(!n){d.ss=S.gun;return;}var b=S.gun-(d.ss||S.gun);if(b===45)haber('🐎 Akıncıların sefer istiyor. On beş gün içinde savaş olmazsa dağılmaya başlarlar.');
 if(b<60||b%7)return;var top=0;Object.keys(S.ordu).forEach(function(t){if(!ASKERLER[t]||ASKERLER[t].ode!=='ganimet')return;var x=Math.max(1,Math.ceil(S.ordu[t]*.08));top+=x;S.ordu[t]-=x;if(S.ordu[t]<=0)delete S.ordu[t];});orduSay();haber('🐎 Ganimet bulamayan '+top+' atlı yurduna döndü.');}
if(typeof savasBitir==='function'){var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,once=sv&&sv.bitti,n=0,t=0;try{n=gani();t=orduSay();}catch(e){}var r=_sb.apply(this,arguments);try{if(sv&&!once&&acik()){D().ss=S.gun;if(s==='zafer'&&n&&t&&sv.ganimet>0){var p=Math.min(S.para,Math.round(sv.ganimet*.4*n/t));if(p>0){S.para-=p;sv.kayit.push('🐎 Ganimetçi atlılar paylarını aldı: '+p+' akçe.');}}}}catch(e){}return r;};}
/* talim: her ülkenin üstün olduğu sınıf fazla tecrübe alır */
var TAL={osm:['okcu','Ok ve tüfek talimi'],saf:['suvari','At üstünde ok talimi'],ven:['okcu','Atış talimi'],alm:['piyade','Mızrak karesi talimi'],mos:['okcu','Tüfek talimi'],kir:['suvari','Sürek avı'],ita:['piyade','Mızrak talimi'],fra:['suvari','Kargı talimi'],leh:['suvari','Kargı talimi']};
var evde=function(){var h={};Object.keys(S.ordu||{}).forEach(function(t){var k=KD(t);h[k]=(h[k]||0)+S.ordu[t];});return Object.keys(h).sort(function(a,b){return h[b]-h[a];})[0]||(S.civ&&S.civ.k)||'osm';};
function talim(t){var q=TAL[KD(t)];return acik()&&q&&ASKERLER[t].sinif===q[0]?2:0;}
function talimYaz(){var q=TAL[evde()];return acik()&&q?' ('+q[1].toLocaleLowerCase('tr')+': '+SINIFAD[q[0]].toLocaleLowerCase('tr')+' +6)':'';}

/* ================= 5) GÜNLÜK ================= */
/* oyuncunun açtığı yolla el değiştiren şehre düzgün adlı bir bey gelir */
if(window.__dn156){var _ak=window.__dn156.aktar;window.__dn156.aktar=function(A,B,c){var r=_ak.apply(this,arguments);try{if(acik())beyAta(c);}catch(e){}return r;};}
window.__th99={IL:IL,OLAY:OLAY,GUN:GUN,D:D,il:il,cift:cift,acik:acik,tazele:tazele,dunyaAy:dunyaAy,gunUcret:gunUcret,gruplar:gruplar,timar:tımar,talim:talim,talimYaz:talimYaz,ahitDugme:ahitDugme,ticDugme:ticDugme,harita0:harita0,kuruldu:kuruldu,kapi:function(){return '<div class="chips"><button class="chip" data-a="krl" data-t="th99" data-k="ac">🌍 Devletlerin hâli<small>Kim kiminle savaşta, kim kime söz verdi.</small></button></div>';},ac:function(x){ac(x);},kapat:function(){kapat();}};
{var _gi=gunIsle;gunIsle=function(){try{if(S&&S.ekran==='oyun'&&acik()&&kuruldu()){olaylar();tazele();}}catch(e){if(window.console)console.error('th99',e);}var r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&acik()&&S.th99)hukGun();}catch(e){if(window.console)console.error('th99b',e);}return r;};}
if(typeof render==='function'){var _r0=render;render=function(){try{if(S&&S.ekran==='oyun'&&acik()&&!(S.th99&&S.th99.kur))kuruldu();}catch(e){}return _r0.apply(this,arguments);};}

/* ================= 6) SAYFA ================= */
if(typeof document==='undefined'||!document.body||!document.head||!document.head.appendChild)return;
var ORDU={osm:'Yeniçeri ulufesini üç ayda bir alır. Akıncıya maaş yok, ganimetiyle geçinir. Sipahi tımarından yer.',saf:'Şahın korçuları hazineden, Kızılbaş süvarileri beylerinin toprağından geçinir.',ven:'Yılda sekiz ödeme yapılır, kırk beş günde bir.',alm:'Landsknecht ayda dört gulden alır, ön saftaki Doppelsöldner iki katını. İlk ay peşindir.',mos:'Strelets yılda dört ruble ve tahıl alır. Atlı soylu, çarın verdiği topraktan geçinir.',kir:'Tatar atlısı maaş almaz. Atını ve erzağını kendi getirir, payını ganimetten alır.',ita:'Paralı bölüğün başıyla sözleşme yapılır, bölük kırk beş günde bir para alır.',fra:'Jandarm bölükleri parasını üç ayda bir, yoklamada alır.',leh:'Yoldaş, yanında getirdiği at sayısına göre üç ayda bir para alır.'};
var IK={s:'⚔',b:'☮',a:'🕊',i:'🤝',v:'👑'},TR={s:'savaşta',b:'barış',a:'ateşkes',i:'müttefik',v:'bağlı'};
var el=null,sek='dev',kim=null;
function sec(k){var i=KL.indexOf(k),b=function(n,t,a){return '<button data-tr="k:'+KL[(i+n+9)%9]+'" aria-label="'+a+'">'+t+'</button>';};return '<div class="kl">'+b(-1,'‹','Önceki devlet')+'<b>'+KUL_AD[k]+'</b>'+b(1,'›','Sonraki devlet')+'</div>';}
function dev(){var k=kim||(S.civ&&S.civ.k)||'osm';return sec(k)+'<ul>'+KL.filter(function(x){return x!==k;}).map(function(x){var r=il(k,x);return {x:x,r:r,o:r?'siavb'.indexOf(r.t):9};}).sort(function(a,b){return a.o-b.o;}).filter(function(o){return o.r;}).map(function(o){return '<li class="t'+o.r.t+'"><b>'+IK[o.r.t]+' '+KUL_AD[o.x]+'</b><em>'+TR[o.r.t]+'</em><small>'+Math.floor(o.r.b)+' · '+es(o.r.ad)+'</small></li>';}).join('')+'</ul>';}
function ulu(){var g=gruplar(),d=D(),L=Object.keys(g),h='';
 if(!L.length)h='<p>Ordun yok. Asker alınca ödeme günleri burada görünür.</p>';
 else h='<ul>'+L.map(function(k){var q=g[k],b=Math.round(d.b[k]||0);return '<li><b>'+KUL_AD[k]+' askerleri</b><em>'+(q.u?(d.ge[k]?'gecikti':kalan(k)+' gün'):'maaşsız')+'</em><small>'+(q.u?AD[k]+': '+fmt(b)+' akçe birikti, gününde ≈'+fmt(Math.round(b+q.u*kalan(k)))+' akçe.':'')+(q.t?' Tımarlı: '+q.t+'.':'')+(q.y?' Ganimetçi: '+q.y+'.':'')+'</small></li>';}).join('')+'</ul>';
 var k=kim||evde();return h+'<p class="nt">Tımar yerin: '+tımar()+' süvari (şehir aldıkça artar). Ganimetçi atlı 60 gün savaşsız kalırsa dağılır.</p>'+sec(k)+'<p>'+ORDU[k]+'</p>';}
function yaz(){el.innerHTML='<section><header><button data-tr="kapat" aria-label="Geri">←</button><h3>'+(sek==='dev'?'Devletlerin hâli':'Askerin parası')+'<small>'+Math.floor(yil())+'</small></h3></header><nav><button data-tr="s:dev" class="'+(sek==='dev'?'on':'')+'">🌍 Devletler</button><button data-tr="s:ulu" class="'+(sek==='ulu'?'on':'')+'">💰 Askerin parası</button></nav><main>'+(sek==='dev'?dev():ulu())+'</main></section>';}
function ac(x){sek=x||'dev';kim=null;if(!el){el=document.createElement('div');el.id='th99';document.body.appendChild(el);el.addEventListener('click',function(ev){var b=ev.target.closest('[data-tr]');if(!b){if(ev.target===el)kapat();return;}var q=b.dataset.tr;if(q==='kapat')return kapat();if(q[0]==='s'){sek=q.slice(2);kim=null;}else kim=q.slice(2);yaz();});}
 var o=document.getElementById('o173ov');if(o)o.remove();el.hidden=false;yaz();}
function kapat(){if(el&&!el.hidden)el.hidden=true;}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-th99]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();ac(b.dataset.th99);},true);
window.addEventListener('keydown',function(ev){if(ev.key==='Escape')kapat();});
/* giriş kapıları: Ordu ekranı ve Dünya akışı */
if(typeof orduHTML==='function'){var _o=orduHTML;orduHTML=function(){var h=_o.apply(this,arguments);if(!acik()||typeof h!=='string')return h;var d=D(),L=Object.keys(d.b||{}),y='Askerin parası';if(L.length){var t=L.reduce(function(a,k){return a+d.b[k];},0),q=Math.min.apply(null,L.map(kalan));y='Askerin parası: '+fmt(Math.round(t))+' akçe birikti, '+(q?q+' gün kaldı':'günü geldi');}
  return h.replace('<button class="o173i" data-o173="bilgi">','<button class="o173i" data-th99="ulu">💰 '+y+'</button><button class="o173i" data-o173="bilgi">');};}
if(typeof akisHTML==='function'){var _a=akisHTML;akisHTML=function(){var h=_a.apply(this,arguments);return acik()&&typeof h==='string'?h.replace('</h4>','</h4><button class="mini" data-th99="dev">🌍 Devletlerin hâli</button>'):h;};}
var st=document.createElement('style');st.textContent='#th99{position:fixed;inset:0;z-index:9000;background:rgba(4,7,16,.82);display:flex;align-items:center;justify-content:center;padding:10px;color:var(--fg,#f2e6c8)}#th99[hidden]{display:none}#th99 section{width:100%;max-width:440px;max-height:100%;overflow:auto;background:#101a30;border:1px solid #b98a3a;border-radius:12px;padding:10px}#th99 header{display:flex;align-items:center;gap:8px}#th99 header button{min-width:44px;min-height:44px;font-size:20px;background:none;border:0;color:inherit}#th99 h3{margin:0;flex:1;font-size:18px;text-align:center;padding-right:44px}#th99 h3 small{display:block;font-size:13px;opacity:.75}#th99 nav{display:flex;gap:6px;margin:6px 0}#th99 nav button{flex:1;min-height:44px}#th99 button{border-radius:8px;border:1px solid #6d5528;background:#1a2745;color:inherit;font:inherit;font-size:14px}#th99 button.on{background:#b98a3a;color:#1a1204;font-weight:700}#th99 .kl{display:grid;grid-template-columns:52px 1fr 52px;align-items:center;gap:5px;margin:4px 0;text-align:center}#th99 .kl b{font-size:17px}#th99 .kl button{min-height:44px;font-size:22px}#th99 ul{list-style:none;margin:6px 0;padding:0}#th99 li{display:grid;grid-template-columns:1fr auto;gap:0 8px;padding:5px 8px;border-left:3px solid #6d5528;margin-bottom:4px;background:#16213c;border-radius:0 6px 6px 0}#th99 li.ts{border-color:#c8463a}#th99 li.ti,#th99 li.tv{border-color:#5fbf7a}#th99 li.ta{border-color:#d4a84b}#th99 li em{font-style:normal;font-size:13px;opacity:.85}#th99 li small{grid-column:1/3;font-size:13px;line-height:1.3;opacity:.9}#th99 p{margin:6px 2px;font-size:14px;line-height:1.35}#th99 .nt{font-size:13px;opacity:.85}@media (max-height:680px){#th99 li{padding:3px 8px;margin-bottom:3px}#th99 li small{line-height:1.2}#th99 section{padding:8px}}';document.head.appendChild(st);
})();
