/* ÂŞIK DİLİ, GÖRÜCÜ, KAÇIRMA, YAKALANAN MEKTUP (window.__ak99, durum S.ak99; metinler oyun_99_soz_ask.js; LISTE.md 2.2–2.5)
   Yeni pencere yoktur: sözler onun mektubunda (t.ol) ya da yüz yüze sohbetin başında ('ht|ak|…' bölümü) gelir, ekran oyun_54'ündür.
   · Dil: gönül 70 olunca mektup hitapla başlar (hit), sohbet "canım", "hayatım" diye açılır (ac).
   · Aile (S.ak99.a[key] = {g, sr: sıra, i: kaçıncı söz, bek: söylenecek söz, sor, is: 'iste'|'kac', bit, ys: yasak, dn}): görücü → yasak → "beni kaçır" (ikisinin sırası kişiye göre değişir).
     Cevaplar CV: ister, kaçırır, bekletir, vazgeçer. Süresi olan her söz Görevler'dedir. Son sözden sonra da bir şey yapılmazsa SON gün içinde başkasına verilir (k.baska).
   · Kaçırma: nöbetçilerden saklanma oyunu (kc_dev). Evlenirsiniz, şart aranmaz; ailesi düşman olur (k.kacti, lordsa ilişki −60), kardeşi (S.ak99.kar) uzun yolda haritada peşine düşer (oyun_97 S.avk97).
   · Mektup tehlikesi zar değildir: her mektup t.tk'yi artırır (TK), zamanla iner, 100'e varan mektup yakalanır. Mühürden önce tehlike yazar; güvenilir ulak azaltır. Siyasi mektuplarda aynısı S.ak99.sy'dir.
   Hepsi resit() ister. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ak99||!window.__fl54||!window.__ht78||!window.AK_SOZ||!window.__mf165)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var F=window.__fl54,H=window.__ht78,M5=window.__mf165,Z=window.AK_SOZ,ESIK=70,SON=30,SURE=40,GVN=30;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
var kac_=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var D=function(){var d=S.ak99=S.ak99||{ad:S.ad};if(d.ad==null)d.ad=S.ad;if(d.ad!==S.ad){/* mirasçı başladı: babasının gönül işleri ona geçmez */if(S.avk97&&S.avk97.kar)S.avk97=null;d=S.ak99={ad:S.ad};}d.a=d.a||{};d.gl=d.gl||{};return d;},KD=function(){return S.cins==='kadin';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}};
var bil=function(m){if(DOM&&window.__sy79)window.__sy79.bil(m);try{gunlukYaz(m.replace(/^\S+ /,''));}catch(e){}},cAd=function(c){return (CITIES[c]||{}).ad||'';};
var huy=function(w){var k=M5.mzKey(w.k);return Z[k]?k:'sicak';},gon=function(w,n){var o=w.k.gonul||0;w.k.gonul=cl(o+n,0,100);return w.k.gonul-o;};
var il=function(c,n){S.lordIliski=S.lordIliski||{};var o=S.lordIliski[c]||0;S.lordIliski[c]=cl(o+n,-100,100);return Math.round(S.lordIliski[c]-o);};
var A=function(w){return D().a[w.key]=D().a[w.key]||{g:S.gun};};
/* aile hikâyesi olabilecek kişi: bekâr, tanışılmış, saray hanımı ya da eş değil */
var uygun=function(w){return !!(w&&!w.sv&&!w.es&&w.k&&!w.k.evli&&!w.k.baska&&(typeof resit!=='function'||resit())&&(window.__a52?window.__a52.esler().length<window.__a52.EN_COK:!S.es));};
var gun0=function(){return !!(S.rp229z&&!S.rp229serbest);};
/* kişiye göre değişmeyen adlar: isteyen, kardeş, evin büyüğü */
function adi(w,ne){var kul=w.p.kul,L=(ADLAR.e[kul]||ADLAR.e.osm);if(ne==='talip'){L=(ADLAR[w.k.cins==='k'?'e':'k'][kul]||ADLAR[w.k.cins==='k'?'e':'k'].osm);}var i=hs(w.key)%L.length+(ne==='talip'?3:0),a=L[i%L.length];return a===S.ad?L[(i+1)%L.length]:a;}
var buyuk=function(w){return w.k.tur==='dul'?'ağabeyim':'babam';};
function yaz(x,w){return String(x).replace(/\{gor\}/g,w.k.cins==='k'?'Görücü geldi':'Bana birini bulmuşlar').replace(/\{buyuk\}/g,buyuk(w)).replace(/\{talip\}/g,adi(w,'talip')).replace(/\{ben\}/g,S.ad||'yolcu').replace(/(^|[.!?…] )([a-zçğıöşü])/g,function(m,a,b){return a+b.toLocaleUpperCase('tr');});}
var bir=function(L,ad){var d=D().gl,i=L.findIndex(function(x,j){return !d[ad+j];});if(i<0)return '';d[ad+i]=1;return L[i];};

/* ================= 1) DİL ================= */
/* yüz yüze ilk söz; eşe de söylenir */
function acilis(w){if(w.sv||(w.k.gonul||0)<ESIK)return '';var k=huy(w);return yaz(bir(Z[k].ac,'ac'+k),w);}
/* mektubun başına hitap: art arda aynısı gelmez */
function hitap(w,p){if(w.sv||(w.k.gonul||0)<ESIK||!p.length)return p;var t=F.T(w.key),L=Z[huy(w)].hit;t.hi=((t.hi==null?hs(w.key):t.hi)+1)%L.length;var h=yaz(L[t.hi],w),b=S.ad||'yolcu',x=String(p[0]);
  if(x.indexOf(b+',')===0)x=x.slice(b.length+1).trim();if(!x)return [h].concat(p.slice(1));return [h,x.charAt(0).toLocaleUpperCase('tr')+x.slice(1)].concat(p.slice(1));}

/* ================= 2) AİLE ================= */
var CV={iste:['Seni usulünce isteyeceğim.','Seni ailenden usulünce isteyeceğim. Kırk gün ver bana, kapınıza yüzüm ak geleceğim.',4],kac:['Seni kaçıracağım.','Hazır ol. Kırk gün dolmadan geleceğim, bir gece, sessizce. Kimseye söyleme.',5],
  bekle:['Biraz bekle beni.','Biraz bekle beni. Elim şimdi bağlı, gönlüm değil. Çok sürmeyecek.',-3],vaz:['Bu iş olmayacak.','Bunu yazmak zor. Bu iş olmayacak. Beni bekleme, kendine kıyma.',-25]};
CV.mey=['Talibin karşıma çıksın.','Talibine söyle, karşıma çıksın. Kılıcını da getirsin. Kim kime layıkmış, orada görülsün.',3];
var SIRA=['iste','kac','bekle','vaz'],SIRA5=['iste','mey','kac','bekle','vaz'];
function cevaplar(L){return L.map(function(k){return [CV[k][0],CV[k][1],CV[k][2],k];});}
H.CVP.ak=cevaplar(SIRA);H.CVP.akg=cevaplar(SIRA5);/* akg: görücü geldiyse talibe meydan da okunur */
/* cevabın işi; döner: oyuncuya kısa yazı */
function sec(w,k){var a=A(w),ad=w.ad;a.sor=0;a.bek=null;a.is=null;a.bit=null;a.g=S.gun;
  if(k==='iste'){a.is='iste';a.bit=S.gun+SURE;return 'Görevlerine yazıldı: '+SURE+' gün içinde '+E(ad,'yi')+' ailesinden iste.';}
  if(k==='kac'){a.is='kac';a.bit=S.gun+SURE;return 'Görevlerine yazıldı: '+SURE+' gün içinde '+cAd(w.c)+' şehrine git, onu kaçır.';}
  if(k==='mey'){a.is='mey';a.bit=S.gun+SURE;return 'Görevlerine yazıldı: '+SURE+' gün içinde '+cAd(w.c)+' şehrinde '+adi(w,'talip')+' ile dövüş.';}
  if(k==='bekle'){a.i=(a.i||0)+1;if(a.i>=a.sr.length){a.bit=S.gun+SON;a.is='son';return ad+' bekliyor, ama ailesi beklemez: '+SON+' gün içinde bir şey yapmalısın.';}return ad+' bekleyeceğini söyledi.';}
  a.dn=S.gun+200;a.i=null;a.sr=null;a.ys=0;a.tl=0;var t=F.T(w.key);if(t.ht)t.ht.bag=null;return 'Vazgeçtin.';}
{var _cv=H.cevapla;H.cevapla=function(w,i){var t=F.T(w.key),o=t.ol;if(!o||!/^akg?$/.test(o.t))return _cv.apply(this,arguments);var c=H.CVP[o.t][i];if(!c)return;t.htc=c[1];t.ol=null;var d=gon(w,c[2]),m=sec(w,c[3]);kaydet();return (d?'♥ '+(d>0?'+':'−')+Math.abs(d)+' · ':'')+m;};}
var soz=function(w){var a=A(w),x=a.bek;return x?yaz(Z[huy(w)][x],w):'';};
/* söylendi: cevap beklenir */
function soylendi(w){var a=A(w);if(a.bek==='yasak')a.ys=1;if(a.bek==='gorucu')a.tl=1;a.sor=1;a.sg=S.gun;}
{var _mk=H.mektup;H.mektup=function(w,q,M){if(w.sv||!w.k)return _mk.apply(this,arguments);var a=D().a[w.key],t=F.T(w.key);
  /* aile haberi, veda ve yakalanma mektubu kısadır: başka laf karışmaz */
  if(q.ak||q.yak){if(q.ak==='soz'&&a&&a.bek){t.ol={t:a.bek==='gorucu'&&!KD()?'akg':'ak'};soylendi(w);}M.p=q.ak==='son'?[(S.ad||'yolcu')+',',q.tepki]:hitap(w,[(S.ad||'yolcu')+',',q.tepki]);M.im=w.ad;return M;}
  M=_mk.apply(this,arguments);
  if(a&&a.bek&&!a.sor&&!t.ol&&(q.sid||q.gen)&&uygun(w)){M.p.splice(Math.max(1,M.p.length-1),0,soz(w));t.ol={t:a.bek==='gorucu'&&!KD()?'akg':'ak'};soylendi(w);}
  M.p=hitap(w,M.p);return M;};}
/* yüz yüze */
{var _bb=H.basBolum;H.basBolum=function(w){var a=!w.sv&&D().a[w.key];if(a&&a.bek&&uygun(w)&&!((F.T(w.key).ht||{}).dv))return 'ht|ak|'+a.bek;return _bb.apply(this,arguments);};
 var KAR={iste:['(Yüzü aydınlandı.) Usulünce ha… {buyuk} şaşıracak canım. Ben şaşırmadım.','Usulünce. (Elini tuttu.) Kırk gün sayacağım, parmaklarımla değil, kapıya bakarak.'],kac:['(Etrafına baktı, sesini alçalttı.) Bu gece mi? Ya da söyle hangi gece, ben hazırım.','(Güldü, sonra ciddileşti.) Kapı gıcırdıyor, pencereden çıkarım. Yalnız gel.'],
  bekle:['Beklerim. Ama ben beklerim hayatım, onlar beklemez.','(Bir süre sustu.) Peki. Bekle dedin, bekliyorum. Uzatma.'],mey:['Karşına mı? (Bir an korktu, sonra omuzlarını dikleştirdi.) Yenilme. Yenilirsen seni ben de affetmem.','(Gözleri parladı.) {talip} kılıcını yalnız duvara asar. Dikkat et yine de canım.'],vaz:['(Elini çekti.) Anladım. Hiç değilse yüzüme söyledin.','Olmayacak. (Ayağa kalktı, tekrar oturdu.) Tamam. Bunu duymak için mi geldin bu kadar yol?']};
 var _bl=H.bolum;H.bolum=function(id,w){var p=String(id).split('|');if(p[1]!=='ak')return _bl.apply(this,arguments);var z=Z[huy(w)][p[2]];if(!z)return null;var i=/magrur|asi|nazli|hazir/.test(huy(w))?1:0;
  return {h:[[0,yaz(z,w)]],o:(p[2]==='gorucu'&&!KD()?SIRA5:SIRA).map(function(k){return {t:CV[k][0],p:CV[k][2],k:yaz(KAR[k][i],w),ht:'ak:'+k};})};};
 var _yp=H.yap;H.yap=function(o,w,id){if(!/^ak:/.test(String(o.ht)))return _yp.apply(this,arguments);var a=A(w);if(a.bek==='yasak')a.ys=1;if(a.bek==='gorucu')a.tl=1;var m=sec(w,o.ht.slice(3));if(DOM&&window.__sy79)window.__sy79.bil(m);var t=F.T(w.key);if(t.ol&&/^akg?$/.test(t.ol.t))t.ol=null;};}

/* gün: söz sırası gelir, süreler dolar */
function basla(w){var a=A(w),d=w.k.tur==='dul',c=hs(w.key+'sr')%2;a.sr=d?['gorucu','kac']:c?['gorucu','yasak','kac']:['yasak','gorucu','kac'];a.i=0;a.g=S.gun;a.bek=a.sr[0];a.sor=0;D().ak=w.key;}
function verildi(w){var k=w.k,a=A(w),t=F.T(w.key);k.baska=1;k.evli=true;a.is=null;a.bit=null;a.bek=null;a.ol=1;t.ol=null;t.mek=null;t.taslak=null;if(t.ht)t.ht.dv=null;
  F.Y().kuy=F.Y().kuy.filter(function(q){return q.key!==w.key;});F.Y().kuy.push({key:w.key,yz:S.gun,g:S.gun+6,tepki:yaz(window.AK_SON[/magrur|asi|ketum|hazir/.test(huy(w))?1:0],w),ak:'son'});bil('💔 '+E(w.ad,'yi')+' ailesi başkasına verdi.');}
/* kendi mektup hikâyesi süren kadının ailesi araya girmez (oyun_99_dert) */
var dert=function(w){return !!(window.__dt99&&(window.__dt99.icinde(w)||window.__dt99.bagli(w)));};
function gun(){if(!S||S.ekran!=='oyun'||gun0()||typeof resit==='function'&&!resit())return;var d=D();
  Object.keys(d.a).forEach(function(key){var a=d.a[key],w=F.kim(key);if(!w){delete d.a[key];return;}if(w.k.baska||dert(w))return;if(!uygun(w)){if(w.es||w.k.evli){a.is=a.bek=a.bit=null;a.sr=null;a.sor=0;}return;}
    if(a.bit&&S.gun>a.bit){if(a.is==='son'){verildi(w);return;}var n=a.is;a.is=null;a.bit=null;gon(w,-8);bil('💔 '+w.ad+' seni bekledi, '+(n==='kac'?'onu almaya gelmedin':n==='mey'?'meydana çıkmadın':'ailesinin kapısını çalmadın')+'.');a.i=(a.i||0)+1;a.g=S.gun;if(a.i>=a.sr.length){a.is='son';a.bit=S.gun+SON;}return;}
    if(!a.sr||a.is)return;
    /* cevapsız kalan söz de bekletmek sayılır */
    if(a.bek&&a.sor&&S.gun-a.sg>=30){sec(w,'bekle');gon(w,-3);var t=F.T(key);if(t.ol&&/^akg?$/.test(t.ol.t))t.ol=null;return;}
    if(!a.bek&&S.gun-a.g>=20&&(w.k.gonul||0)>=55&&a.sr[a.i]){a.bek=a.sr[a.i];a.sor=0;a.g=S.gun;}
    /* on gün görüşülmediyse kendisi yazar */
    if(a.bek&&!a.sor&&S.gun-a.g>=10&&!a.yl){var T=F.T(key);if(!T.mek&&!T.yolda&&!(S.mod==='sehir'&&S.sehir===w.c)){a.yl=1;T.yolda=1;F.Y().kuy.push({key:key,yz:S.gun,g:S.gun+cl(Math.ceil(yolG(w.c)/2),1,10),gen:1,tepki:soz(w),ak:'soz'});}}
    if(!a.bek)a.yl=0;});
  /* yeni hikâye: aynı anda yalnız biri, en sık 45 günde bir */
  var s=d.ak&&d.a[d.ak];if(s&&s.sr&&!s.ol)return;if(d.sb!=null&&S.gun-d.sb<45)return;
  var L=F.tanidik().filter(function(w){return uygun(w)&&(w.k.gonul||0)>=ESIK&&!(D().a[w.key]&&(D().a[w.key].dn>S.gun||D().a[w.key].ol));});if(!L.length){d.ilk=null;return;}
  if(d.ilk==null)d.ilk=S.gun;if(S.gun-d.ilk<10)return;L=L.filter(function(w){return !dert(w)&&!(window.__at99&&window.__at99.once(w));});if(!L.length)return;L.sort(function(a,b){return b.k.gonul-a.k.gonul;});d.sb=S.gun;d.ilk=null;basla(L[0]);}
var yolG=function(c){try{return yolBilgi(c).g||4;}catch(e){return 4;}};
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();tkGun();karGun();}catch(e){if(window.console)console.error('ak99',e);}return r;};}

/* Görevler: süresi olan sözler */
{var _gr=H.gorevler;H.gorevler=function(){var L=_gr.apply(this,arguments);try{var d=D();Object.keys(d.a).forEach(function(k){var a=d.a[k],w=a.bit&&F.kim(k);if(!w||w.k.evli)return;var n=Math.max(0,a.bit-S.gun);
   L.push({ik:'💍',b:(a.is==='iste'?'İstemeye git':a.is==='kac'?'Kaçırma sözü':a.is==='mey'?'Meydan okudun':'Son günler')+' · '+n+' gün',m:a.is==='mey'?adi(w,'talip')+' ile dövüş ('+cAd(w.c)+')':a.is==='kac'?E(w.ad,'yi')+' kaçır ('+cAd(w.c)+')':a.is==='iste'?E(w.ad,'yi')+' ailesinden iste ('+cAd(w.c)+')':w.ad+' başkasına verilecek ('+cAd(w.c)+')',ip:a.is==='mey'?w.ad+' ile konuş, “Evlenme teklif et” sayfasından talibini çağır.':a.is==='kac'?'Yanına git, “Kaçır” de.':'Yanına git, “Evlenme teklif et” ya da kaçır.',c:w.c,k:n});});}catch(e){}return L;};}
/* ================= 3) KAÇIRMA ================= */
var kacVar=function(w){if(!uygun(w)||window.__dt99&&window.__dt99.bagli(w)||(w.k.gonul||0)<60)return false;var a=D().a[w.key];return !!(a&&(a.is==='kac'||a.is==='son'||a.sr&&a.i>=1||a.ys));};
var karN=function(w){var n=Math.floor((S.asker&&S.asker.sayi)||0),o={lord:.9,tuccar:.7,han:.5,dul:.4}[w.k.tur]||.6;return cl(Math.round(n*o),{lord:20,tuccar:14}[w.k.tur]||8,150);};
/* fl54 içindeki sayfa */
function sayfa(w,dg,yan){var a=A(w),lord=w.k.tur==='lord',bk=Math.max(0,(a.kt||0)-S.gun);
  var L=[['ok','Evlenirsiniz','Ev, mehir, nam aranmaz'],['','Ailesi sana düşman olur',lord?CITY_EK[w.c].lord+' ile ilişkin 60 düşer':cAd(w.c)+' şehrinde adın kötü anılır'],['','Kardeşi '+adi(w,'kardes')+' peşine düşer','Uzun yola çıkınca haritada seni kovalar'],['','Nöbetçilere yakalanma','Yakalanırsan yara alırsın, 6 gün sonra yeniden denersin']];
  var g='<div class="nk98"><h2>🐎 '+kac_(E(w.ad,'yi'))+' kaçırmak</h2><ul>'+L.map(function(x){return '<li class="'+x[0]+'"><i>'+(x[0]?'✓':'!')+'</i><span>'+kac_(x[1])+'<small>'+kac_(x[2])+'</small></span></li>';}).join('')+'</ul></div>';
  var f=!yan?'<p class="nt">Bunun için '+kac_(cAd(w.c))+' şehrinde olmalısın.</p>'+(S.aktif?'':dg('git','Yanına yola çık','go')):bk?'<p class="nt">Kapıda nöbetçi var. '+bk+' gün sonra yeniden dene.</p>':dg('kacg','Bu gece kaçalım','go');
  return {g:g,f:f+dg('kack','‹ Geri','dz')};}
function evlen(w){var k=w.k,c=w.c,n=0;try{n=window.__a52.esler().length;}catch(e){}
  if(!S.es){k.evli=true;S.es=k.id;S.esGun=S.gun;S.dugun={es:k.id,ipek:false,m:'Davul çalmadı, kimse çağrılmadı. İki tanık, bir mum, bir evet. '+k.ad+' ile evlendin.'};}
  else{var X=window.__as9,s=[S.itibar,S.para],o=(S.lordIliski||{})[c]||0;S.itibar=Math.max(S.itibar,NAM[2].i);S.para=1e6;S.lordIliski[c]=100;var r0=render;render=function(){};try{X.haremAl(k.id);}finally{render=r0;S.itibar=s[0];S.para=s[1];S.lordIliski[c]=o;}if(window.__a52.esler().length<=n)return false;if(S.aw)S.aw.m='💍 Gece yarısı, iki tanıkla evlendiniz. '+k.ad+' artık eşin.';}
  k.kacti=S.gun;k.gonul=cl((k.gonul||0)+8,0,100);var a=A(w);a.is=a.bit=a.bek=null;a.sr=null;a.ys=0;
  if(k.tur==='lord')il(c,-60);else try{halkGonulEkle(c,-6);}catch(e){}
  D().kar={ad:adi(w,'kardes'),es:k.id,esAd:k.ad,c:c,tur:k.tur,kul:w.p.kul,g:S.gun+10,n:0,oran:{lord:.9,tuccar:.7,han:.5,dul:.4}[k.tur]||.6};
  try{gunlukYaz(k.ad+' ile kaçtın. '+(k.tur==='lord'?CITY_EK[c].lord+' bunu unutmayacak. ':'')+'Kardeşi '+D().kar.ad+' peşine düştü.');}catch(e){}return true;}
function yakalandi(w){var a=A(w);a.kt=S.gun+6;if(a.bit)a.bit=Math.max(a.bit,S.gun+16);S.can=cl((S.can==null?100:S.can)-10,5,100);var n=w.k.tur==='lord'?il(w.c,-8):0;return 'Nöbetçiler seni bahçede gördü, duvardan zor atladın (can −10'+(n?', ilişki '+String(n).replace('-','−'):'')+'). 6 gün sonra yeniden dene.';}
function kacir(w){if(!kacVar(w)||!F.yaninda(w)||(A(w).kt||0)>S.gun||S.aktif)return false;var son=function(z){if(z){if(evlen(w)){if(DOM&&window.__sy79)window.__sy79.bil('🐎 Kimse uyanmadan şehrin kapısından geçtiniz.');}}else bil('🌙 '+yakalandi(w));kaydet();render();};
  var K=DOM&&window.__mk61;if(!K||!K.OYUN.kc_dev){son(1);return true;}if(K.acik())return false;K.OYUN.kc_dev.arka=(function(d,l){return l?'kart/arka/'+(d?'bahce_dogu_gece':'bahce_gece')+'.jpg':d?'kart/mekan/gece.jpg':'kart/arka/gece_kale.jpg';})(/^(osm|saf|kir|arap)$/.test(w.p.kul),w.k.tur==='lord');K.ac('kc_dev',{ad:w.k.tur==='lord'?'saray nöbetçisi':'gece bekçisi'},son);return true;}

/* talip: şehirde teke tek. Yenilirse çekilir, ailesi sana döner; yenersen sınav da aranmaz. Yenilirsen günler kısalır */
var talip=function(w){var a=D().a[w.key];return !!(a&&a.tl&&!KD()&&uygun(w));};
function dovus(w){if(!talip(w)||!F.yaninda(w)||S.aktif||S.duello)return false;var z={lord:[13,3],tuccar:[10,3.4],han:[9,3.6]}[w.k.tur]||[9,3.6];duelloBaslat({tip:'talip99',ad:adi(w,'talip'),hasar:z[0],sure:z[1],ek:w.k.tur==='lord'?1:0,ak99:w.key});kaydet();render();return true;}
function dovusSon(w,z){var a=A(w),t=adi(w,'talip');a.tl=0;if(z){a.is=a.bit=a.bek=null;a.sor=0;a.sr=null;a.ys=0;a.raz=1;a.dn=S.gun+120;gon(w,8);try{gunlukYaz(t+' ile '+w.ad+' için dövüştün, kazandın.');}catch(e){}return t+' kılıcını yerden aldı, sana değil kapıya baktı: “Ben onu istemiştim. Sen onun için dövüştün.” Gitti. Ailesi artık seni bekliyor. ♥ +8';}
  a.is='son';a.bit=S.gun+15;a.bek=null;a.sor=0;a.i=(a.sr||[]).length;gon(w,-4);return t+' elini uzatıp seni kaldırdı, bu yenilgiden ağır geldi. Ailesi sözü ona vermek üzere: 15 günün var.';}
if(typeof duelloBitir==='function'){var _dt=duelloBitir;duelloBitir=function(z){var d=S.duello;if(!d||d.tip!=='talip99')return _dt.apply(this,arguments);d.bitti=true;d.zafer=z;d.chg=[];var w=F.kim(d.ak99);d.sonMetin=w?dovusSon(w,z):'';try{kazan('dovus',z?12:5);}catch(e){}};}

/* kardeş: uzun yolda haritada peşine düşer (oyun_97 ara), üç kez dener; yenilince vazgeçer */
function karGun(){var k=D().kar;if(!k||k.d)return;var es=(S.kisiler||[]).find(function(x){return x.id===k.es;});if(!es||!S.es){k.d='bitti';if(S.avk97&&S.avk97.kar)S.avk97=null;return;}
  if(k.id){var p=(S.ceteler||[]).find(function(x){return x.id===k.id&&!x.olu;});if(!p){k.id=null;k.g=S.gun+25;if(k.n>=3){k.d='bitti';bil('🐎 '+k.ad+' aramaktan yoruldu, evine döndü.');return;}}else if(S.gun-k.sg>18){S.ceteler=S.ceteler.filter(function(x){return x!==p;});try{ceteSenkron();}catch(e){}}}
  if(!k.id&&!S.avk97&&S.gun>=k.g)S.avk97={kar:1,ad:k.ad,oran:k.oran,gun:S.gun};}
function karBasladi(id){var k=D().kar;if(!k)return;k.id=id;k.sg=S.gun;k.n++;}
function karYenildi(){var k=D().kar;if(!k||k.d)return;k.d='yenildi';k.id=null;if(k.tur==='lord')il(k.c,10);if(S.avk97&&S.avk97.kar)S.avk97=null;setTimeout(function(){bil('🏳 '+k.ad+' kılıcını indirdi: “'+k.esAd+' iyi mi?” İyi olduğunu duyunca atını çevirdi.');},DOM?900:0);}
var benimki=function(x){var k=D().kar;return !!(k&&!k.d&&k.id&&String(x||'').indexOf(k.ad+' ve adamları')>=0);};
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,b=sv&&!sv.bitti&&s==='zafer'&&sv.dusman&&benimki(sv.dusman.ad),r=_sb.apply(this,arguments);try{if(b)karYenildi();}catch(e){}return r;};}
if(typeof duelloBitir==='function'){var _db=duelloBitir;duelloBitir=function(){var d=S.duello,b=d&&benimki(JSON.stringify([d.ad,d.rakip&&d.rakip.ad,d.kim])),r=_db.apply(this,arguments);try{if(b&&d.zafer)karYenildi();}catch(e){}return r;};}

/* ================= 4) YAKALANAN MEKTUP ================= */
var TK={lord:15,sv:20,tuccar:9,han:7,dul:4},giz=function(){return Math.max(.5,1-((S.beceri&&S.beceri.gizlilik)||0)/400);};
function artis(w,gv){if(w.es||w.k.baska)return 0;var a=D().a[w.key],b=(TK[w.sv?'sv':w.k.tur]||8)*(a&&a.ys?2:1)+Math.min(8,yolG(w.c)*.5);return Math.max(1,Math.round(b*giz()*(gv?.35:1)));}
var tk=function(w){return Math.round(F.T(w.key).tk||0);};
function tkGun(){if(S.gun%4)return;var th=S.yz54&&S.yz54.th||{};Object.keys(th).forEach(function(k){if(th[k].tk>0)th[k].tk=Math.max(0,th[k].tk-1);});if(D().sy>0)D().sy=Math.max(0,D().sy-1);}
/* mühürden önce yazan satır */
var SEV=function(n){return n>=100?['yk','Bu mektup yakalanır: ailesi ulakları gözlüyor.']:n>=75?['yk','Tehlike yüksek: bir sonraki yakalanabilir.']:n>=40?['or','Ailesi kuşkulanmaya başladı.']:['','Yolu şimdilik güvenli.'];};
function tehlike(w,gv){if(w.es)return '';var n=tk(w)+artis(w,gv),s=SEV(n);if(w.sv)s=[s[0],s[1].replace('ailesi ulakları','lord ulakları').replace('Ailesi','Lord')];return '<p class="nt tk '+s[0]+'">'+s[1]+' <b>%'+Math.min(100,n)+'</b></p>';}
/* yola çıkan mektup (oyun_54 yolaVer) */
function yolda(w,q,gv){if(w.es)return;var t=F.T(w.key);t.tk=(t.tk||0)+artis(w,gv);if(t.tk<100)return;t.tk=35;q.yak=1;q.sid=null;q.gen=0;q.puan=null;var L=window.AK_YAK;D().yk=(D().yk||0)+1;
  q.tepki=yaz(L[(D().yk-1)%L.length],w);if(w.sv)q.tepki=q.tepki.replace(/babam|ağabeyim/g,'kocam');}
/* ulak vardığı gün aile öğrenir */
{var _g2=gunIsle;gunIsle=function(){var r=_g2.apply(this,arguments);try{(S.yz54&&S.yz54.kuy||[]).forEach(function(q){if(!q.yak||q.yd||S.gun<(q.v||q.g))return;q.yd=1;var w=F.kim(q.key);if(!w)return;var m='';gon(w,-4);
   if(w.sv||w.k.tur==='lord'){var n=il(w.c,w.sv?-20:-12);m=CITY_EK[w.c].lord+' ile ilişkin '+Math.abs(n)+' düştü.';if(w.sv)w.k.risk=cl((w.k.risk||0)+25,0,100);}else m='Ailesi sana kızgın.';
   if(!w.sv&&uygun(w)){var a=A(w);a.ys=1;}if(window.__dd99)window.__dd99.olay('yak',{c:w.c,key:w.key,tur:w.sv?'lord':w.k.tur});bil('📜 '+w.ad+' için yazdığın mektup yakalandı! '+m);});}catch(e){if(window.console)console.error('ak99y',e);}return r;};}

/* ---- siyasi mektuplar (oyun_15 ulak) ---- */
var SY={hurmet:4,hediye:8,haber:24,hizmet:28,tehdit:20};
/* mektubu kim yakalar: hizmetindeysen kendi efendin (başkasına kılıç ya da haber teklif ediyorsan), yoksa alıcının düşmanı */
function gozcu(c,k){var kr=sahipOf(c),h=S.hizmet&&S.hizmet.lord,hk=h&&sahipOf(h);if(hk&&hk!==kr&&hk!=='oyuncu'&&/haber|hizmet/.test(k))return hk;try{return window.__vs227f.dusmanlar(kr).filter(function(x){return x!=='oyuncu'&&x!==hk;})[0]||null;}catch(e){return null;}}
function syArtis(c,k,gv){return Math.max(1,Math.round(((SY[k]||5)+Math.min(10,yolG(c)*.6))*giz()*(gv?.35:1)));}
function siyasi(q){var d=D(),x=gozcu(q.c,q.k);if(!x)return;var gv=UI.gv99&&S.para>=GVN;if(gv)S.para-=GVN;d.sy=(d.sy||0)+syArtis(q.c,q.k,gv);if(d.sy>=100){d.sy=35;q.yak=x;}}
function yakSiyasi(m){var x=m.yak,h=S.hizmet&&S.hizmet.lord,kr=KUL_AD[x]||'',s='';if(!x||x==='oyuncu')return;if(window.__dd99)window.__dd99.olay('yak',{});var ihanet=h&&sahipOf(h)===x;S.lordIliski=S.lordIliski||{};
  Object.keys(CITIES).forEach(function(c){if(sahipOf(c)===x)S.lordIliski[c]=cl((S.lordIliski[c]||0)-(c===h?25:8),-100,100);});var X=diplo(x);X.il=cl((X.il||0)-25,-100,100);
  if(!ihanet&&X.il<=-50&&X.d!=='savas'&&(S.devlet||mulkler().length)){X.d='savas';X.bas=S.gun;X.skor=0;X.ateskeBit=0;s=' '+kr+' sana savaş ilan etti!';}
  bil('📜 '+cAd(m.c)+' yolundaki mektubun '+(ihanet?'kendi efendinin':kr+' askerlerinin')+' eline geçti! '+(ihanet?CITY_EK[h].lord+' ile ilişkin 25 düştü.':kr+' ile aran bozuldu.')+s);}
function siyasiNot(c){var L=['haber','hizmet','tehdit'].map(function(k){return gozcu(c,k)?syArtis(c,k,UI.gv99):0;}),n=Math.round(D().sy||0)+Math.max.apply(null,L);if(!Math.max.apply(null,L))return '';var s=n>=100?'Yollar tutulmuş: haber, hizmet ya da gözdağı mektubu yakalanır.':n>=75?'Yollar gözleniyor, dikkat et.':n>=40?'Ulağını soranlar olmuş.':'Yollar şimdilik güvenli.';
  return '<p class="note">🔎 '+s+' Tehlike %'+Math.min(100,n)+'.</p><div class="chips"><button class="chip '+(UI.gv99?'on':'')+'" data-a="krl" data-t="ak99" data-k="gvn">'+(UI.gv99?'✓ ':'')+'Güvenilir ulak<small>+'+GVN+' akçe · yakalanma tehlikesi azalır</small></button></div>';}
{var _k=krlTik;krlTik=function(a,b){var d=b&&b.dataset;if(a==='krl'&&d&&d.t==='ak99'){if(d.k==='gvn')UI.gv99=UI.gv99?0:1;render();return true;}return _k.apply(this,arguments);};}

window.__ak99={talip:talip,dovus:dovus,dovusSon:dovusSon,D:D,A:A,acilis:acilis,hitap:hitap,soz:soz,sec:sec,basla:basla,gun:gun,uygun:uygun,verildi:verildi,kacVar:kacVar,sayfa:sayfa,kacir:kacir,evlen:evlen,yakalandi:yakalandi,karGun:karGun,karBasladi:karBasladi,karYenildi:karYenildi,adi:adi,artis:artis,tehlike:tehlike,yolda:yolda,GVN:GVN,siyasi:siyasi,yakSiyasi:yakSiyasi,siyasiNot:siyasiNot,gozcu:gozcu,yasak:function(w){var a=D().a[w.key];return !!(a&&a.ys&&uygun(w));},yasakKalk:function(w){A(w).ys=0;}};
if(DOM){var st=document.createElement('style');st.textContent='body:has(#fl54:not([hidden])) #bl79{bottom:auto;top:calc(96px + env(safe-area-inset-top,0px))}#fl54 .tk{padding:6px 10px;border-radius:9px;background:#ffffff10}#fl54 .tk.or{background:#7a5a1a66;color:#ffe2a3}#fl54 .tk.yk{background:#7a1f1f80;color:#ffd0c4}';document.head.appendChild(st);}
})();
