/* UFUK: öğretici bittikten sonra yol silinmez, tek satırlık bir hedef olarak sürer (window.__uf84, durum S.uf84 {k yol, i adım, b başlangıç, p0 öğretici başındaki kese, cat öğretici çatışması, od ödünç asker, ortak}).
   Görevler penceresinde en altta tek satırdır: rozette ve harita pusulasında sayılmaz, rehber parmağı ve ipucu getirmez (Ömer, 25 Aralık).
   Hedefin karşılığı akçe değildir, dünyadan biri gelir: adımın zn'si oyun_67 zinciridir (ana:1, yan hikâye sınırına girmez; araya girme süresini oyun_67 tutar).
   Yeni adım YOL[yol]'a eklenir: {m yazı, ok(b), st(b)->[şimdi, gereken], go: __yl199.git seçeneği, ip, zn}. Bütün yolların son adımı aynıdır: dünya hâkimiyeti.
   odunc(): lord kendi adamlarını verir; iş bitince ya da süresi dolunca sağ kalanlar döner, ücretleri lorddandır. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__uf84||!window.__zn67)return;
var N=window.__zn67,DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var D=function(){return S.uf84=S.uf84||{};},cl=function(v,a,b){return Math.max(a,Math.min(b,v));},bec=function(k){return Math.floor((S.beceri||{})[k]||0);},ek=function(a,b){return window.ekle(a,b);},cAd=function(c){return (CITIES[c]||{}).ad||'';};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},benim=function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}},sehirSay=function(){try{return mulkler().length;}catch(e){return 0;}};
var enLord=function(){var c0=null,e=0,L=S.lordIliski||{};Object.keys(L).forEach(function(c){if(CITIES[c]&&!benim(c)&&L[c]>e){e=L[c];c0=c;}});return [e,c0];};
var il=function(c,n){var L=S.lordIliski=S.lordIliski||{};L[c]=cl((L[c]||0)+n,-100,100);},bil=function(m){if(window.__sy79)window.__sy79.bil(m);};
var sokak=function(){return (S.sr187&&S.sr187.sp)||0;},reislik=function(){var y=S.yeralti&&S.yeralti.lider||{};return Object.keys(y).filter(function(c){return y[c];}).length;};
/* beceri hedefi oyuncunun bugünkü yerine göredir: her zaman bir tık ötede */
var hdf=function(n){return Math.max(20,Math.ceil((n+12)/10)*10);},DUNYA=22;
var sehirAl={m:'İlk şehrini al',ip:'Kuşatmayla, borçla ya da evlilikle',ok:function(){return sehirSay()>0;}},dunya={m:'Dünyaya hükmet',ip:'Bütün yollar buraya çıkar',ok:function(){return sehirSay()>=DUNYA;},st:function(){return [sehirSay(),DUNYA,'şehir'];}};
var bc=function(k,ad,o){return Object.assign({m:function(b){return ad+' becerini '+b[k]+' yap';},ok:function(b){return bec(k)>=b[k];},st:function(b){return [bec(k),b[k]];}},o);};
var iliski={m:'Bir lordla ilişkini 40 yap',ip:'Konuş, işini gör, armağan götür',ok:function(){return enLord()[0]>=40;},st:function(){return [Math.round(enLord()[0]),40];}},hizmet={m:'Bir lordun hizmetine gir',ip:'Lordun salonu › Konuş › Hizmetine gir',ok:function(){return !!S.hizmet||sehirSay()>0;}};
var YOL={
 kervan:[bc('ticaret','Ticaret',{ip:'Ucuz al, başka şehirde sat',zn:'ufortak',h:'Çarşıda adın geçmeye başladı.'}),
  {m:'İlk kervanını ya da atölyeni kur',ip:'Ticaret › Tüccar ya da Atölye',ok:function(){return (S.kervanlar||[]).length+(S.atolyeler||[]).length>0;},zn:'ufborc',h:'Paranın kokusu saraylara kadar gider.'},
  {m:'Bankanı aç, lordlara borç ver',ip:'Şehir › Banka › Tefecilik',ok:function(){var T=S.tf156;return !!(T&&(T.aktif||T.haczN));}},
  {m:'Borcunu ödeyemeyen bir şehri devral',ip:'Kılıçsız fetih: borç sınıra varınca haciz',ok:function(){return sehirSay()>0;}},dunya],
 kilic:[bc('dovus','Dövüş',{ip:'Arena, turnuva, yol',zn:'ufcagri',h:'Bir lordun kulağına gitti adın.'}),iliski,hizmet,sehirAl,dunya],
 saray:[Object.assign({},iliski,{zn:'ufsaray',h:'Sarayda sana güvenen biri var artık.'}),hizmet,sehirAl,dunya],
 sokak:[{m:function(b){return 'Sokak puanını '+b.sp+' yap';},ip:'Arka sokaklar › Gizli işler',ok:function(b){return sokak()>=b.sp;},st:function(b){return [sokak(),b.sp];},zn:'ufreis',h:'Reis seni sormuş.'},
  {m:'Bir şehrin sokaklarına reis ol',ip:'Arka sokaklar › Reis',ok:function(){return reislik()>=1;}},{m:'Üç şehrin sokaklarını al',ip:'Her şehrin reisi başka',ok:function(){return reislik()>=3;},st:function(){return [reislik(),3];}},sehirAl,dunya]};
/* Kılıç yolunun merdiveni (Ömer, 28 Aralık): er › çavuş › sancaktar › paralı kaptan › tımar › zeamet, sonra şehir. Kayıttaki adım (u.i) kaymasın diye YOL'a eklenmez, satırın üstüne yazılır; asıl adımlar arkada ilerler. Er olmak istemeyen 10 askerle doğrudan kaptanlıktan başlar. */
function merdiven(u){var R=window.__er99,H=S.hizmet,il0=function(c){return Math.round((S.lordIliski||{})[c]||0);};if(!R||u.k!=='kilic'||sehirSay()>0)return null;
 var e=R.D(),T=HIZMET.timar,Z=HIZMET.zeamet;
 if(e){var r=R.rut(),n=r<2?2:4;if(r<4)return {m:'Orduda '+R.RB[n][0]+' ol',ip:'Savaş, nöbet ve kamp puan verir',st:function(){return [e.p,R.RB[n][1],'puan'];}};return {m:'Beyinden tımar iste',ip:'Nam: '+NAM[T.nam].ad+' · Lordun salonu › Konuş',st:function(){return [il0(e.c),T.iliski,'ilişki'];}};}
 if(!H){if(S.er99r==null&&orduSay()<10)return {m:'Bir beyin ordusuna er yazıl',ip:'Saray kapısındaki kâtip. İstemezsen 10 asker topla, kendi bayrağını aç'};return nam()>=HIZMET.parali.nam?{m:'Kılıcını bir beye kirala',ip:'Lordun salonu › Konuş › Hizmetine gir'}:null;}
 if(H.tur==='parali')return {m:'Beyinden tımar iste',ip:'Nam: '+NAM[T.nam].ad+' · Lordun salonu › Konuş',st:function(){return [il0(H.lord),T.iliski,'ilişki'];}};
 if(H.tur==='timar')return {m:'Tımarını zeamete çevir',ip:'Nam: '+NAM[Z.nam].ad+' · Lordun salonu › Konuş',st:function(){return [il0(H.lord),Z.iliski,'ilişki'];}};
 return null;}
var AD={kervan:['⚖','Ticaret'],kilic:['⚔','Kılıç'],saray:['🏛','Saray'],sokak:['🕯','Sokak']},SIRA=Object.keys(AD);
var baz=function(){return {ticaret:hdf(bec('ticaret')),dovus:hdf(bec('dovus')),sp:Math.max(18,Math.ceil((sokak()+10)/5)*5)};};
/* adıma girerken zaten tamam olanlar sessizce geçilir; kimse geriye dönük kapını çalmaz */
function yerlestir(u){u.b=baz();var L=YOL[u.k];while(u.i<L.length-1&&L[u.i].ok(u.b))u.i++;}
function sec(k,i){var u=D();u.k=YOL[k]?k:'kervan';u.i=i||0;yerlestir(u);}
function adim(){if(!S||S.ekran!=='oyun'||ogr())return null;var u=D();if(!u.k)sec(window.__yl199&&window.__yl199.yolSec?window.__yl199.yolSec():'kervan');return YOL[u.k][u.i];}
var yaz=function(A,b){return typeof A.m==='function'?A.m(b):A.m;};
function kontrol(){var A=adim();if(!A)return;var u=D(),L=YOL[u.k];if(u.k==='kilic'&&S.er99)return;/* orduda sefer sürerken yolun hikâyesi (ufcagri) başlamaz, ayrılınca gelir */if(!A.ok(u.b)||u.i>=L.length-1)return;
  gunlukYaz('🌅 '+yaz(A,u.b)+': oldu.');bil('🌅 '+yaz(A,u.b)+': oldu. '+(A.h||''));u.i++;yerlestir(u);if(A.zn&&N.ZN[A.zn]&&!N.D()[A.zn])try{N.basla(A.zn);}catch(e){if(window.console)console.error('uf84',e);}}
function satir(){var A=adim();if(!A)return null;var u=D();if(A===dunya&&A.ok())return null;A=merdiven(u)||A;var s=A.st&&A.st(u.b);return {ik:'🌅',b:'Ufuk · '+AD[u.k][1],m:yaz(A,u.b),ip:(s?s[0]+' / '+s[1]+(s[2]?' '+s[2]:'')+' · ':'')+(A.ip||''),ufuk:1,k:999,btn:'<button class="chip" data-uf84="deg">Başka yol</button>'};}

/* ================= ÖDÜNÇ ASKER ================= */
function odunc(c,n,gid,kim){var u=D();if(u.od)iade();var t=tk('azap',SEHIR_KULTUR(c));u.od={c:c,n:n,t:t,kim:kim||'',k:(S.ordu||{})[t]||0,g:gid||null,bit:S.gun+45};askerEkle(t,n);return ASKERLER[t].ad;}
function iade(){var u=D(),o=u.od;if(!o)return null;u.od=null;var v=(S.ordu||{})[o.t]||0,sag=cl(v-o.k,0,o.n);if(sag>0){S.ordu[o.t]=v-sag;if(!S.ordu[o.t])delete S.ordu[o.t];orduSay();}
  var kay=o.n-sag,d=kay<=o.n*.25?3:kay>o.n*.6?-3:0;if(o.kim){d=0;}if(d)il(o.c,d);u.odSon={c:o.c,sag:sag,n:o.n,gun:S.gun};var m=sag===o.n?(o.kim?'Reisin':'Beyin')+' verdiği '+o.n+' adamın hepsi '+ek(cAd(o.c),'ye')+' sağ döndü.':(o.kim?'Reisin':'Beyin')+' verdiği '+o.n+' adamdan '+sag+' kişi '+ek(cAd(o.c),'ye')+' döndü.';gunlukYaz(m);bil('⚑ '+m+(d>0?' İlişki +3.':d<0?' Bey buna üzüldü: ilişki −3.':''));return u.odSon;}
var gorevVar=function(id){return (S.gorevler||[]).some(function(g){return g.id===id;});};
function gun(){var u=D(),o=u.od;if(!o)return;var A=ASKERLER[o.t];S.para+=Math.round(cl(((S.ordu||{})[o.t]||0)-o.k,0,o.n)*((A&&A.ucret)||0));if(!S.savas&&!S.aktif&&(o.g&&!gorevVar(o.g)||S.gun>=o.bit))iade();}
{var _gb=gorevBitir;gorevBitir=function(g){var r=_gb.apply(this,arguments);try{if(g){D().bitti=D().bitti||{};if(g.uf)D().bitti[g.uf]=1;}}catch(e){}return r;};}
var oldu=function(k){return !!((D().bitti||{})[k]);};

/* ================= ÖĞRETİCİ: yol tehlikesi ve geri dönen masraf ================= */
function yolda(a){var y=S.yol199;return !!(ogr()&&y&&y.k==='kervan'&&y.adim===2&&!D().cat&&a&&a.tur==='yol'&&!a.deniz&&orduSay()>0);}
{var _ks=karsilasma;karsilasma=function(){if(S&&S.aktif&&yolda(S.aktif)){D().cat=1;var ad=rnd(haydutAdlar());S.enc={tip:'haydut',ad:ad,sayi:2,metin:ad+' ve bir arkadaşı yükünün kokusunu almış. Askerlerini görünce ikisi de yutkundu ama yoldan çekilmediler.'};return true;}return _ks.apply(this,arguments);};}
/* öğreticide yenilgi keseyi boşaltmaz, esir de düşürmez */
{var _sb=savasBitir;savasBitir=function(s){var o=S&&ogr(),p=S&&S.para,r=_sb.apply(this,arguments);if(o&&s!=='zafer'){S.para=Math.max(S.para,p);S.esir207=null;}return r;};}
var ODE={kervan:'Yol tehlikeli diye bu mal burada az kalmıştı; alıcı askerinin parasını da fiyata kattı',kilic:'Arena ağası kalabalıktan toplanan parayı avucuna saydı, masrafın çıktı',sokak:'Çarşının eskileri “ilk iş masrafsız olur” deyip payını tamamladı',saray:'Kâtip yol harçlığını uzattı: “Beyimiz kapısına geleni eli boş göndermez.” Masrafın çıktı'};
function denkle(k){var u=D();if(u.p0==null||u.od1)return '';u.od1=1;var f=cl(u.p0-S.para,0,300);if(f<=0)return '';S.para+=f;return ODE[k]+' (+'+f+' akçe).';}
{var _st=sat;sat=function(){var r=_st.apply(this,arguments);try{var y=S.yol199;if(ogr()&&y&&y.k==='kervan'&&y.adim>=2&&typeof r==='string'){var m=denkle('kervan');if(m)r+=' '+m;}}catch(e){}return r;};}

/* ================= DÜNYADAN GELENLER ================= */
var kul=function(c){try{return SEHIR_KULTUR(c||S.sehir);}catch(e){return 'osm';}},ad=function(c,x){return adSec(kul(c),x||'e');};
var karaKomsu=function(c){var L=komsular(c).filter(function(k){try{return CITIES[k]&&!DENIZ_YOL.includes(yolAnahtar(c,k))&&denizOran(CITIES[c],CITIES[k])<.25;}catch(e){return true;}});return L.length?L[Math.floor(Math.random()*L.length)]:N.komsu(c);};
var yabanci=function(c){if(!benim(c))return c;var L=Object.keys(CITIES).filter(function(x){return !benim(x);}).sort(function(a,b){return gunSayisi(c,a)-gunSayisi(c,b);});return L[0]||c;};
var gorevEkle=function(g){g.id='g'+S.gun+'_uf'+Math.floor(Math.random()*1e6);g.bas=S.gun;g.son=S.gun+g.sure;S.gorevler.push(g);gunlukYaz('Görev aldın: '+g.metin);return g;};
/* tüccarın ortaklığı: yarı mal senin, yolu askerin korur */
N.ekle('ufortak',{ana:1,isim:'Yarı yarıya',oran:100,bas:'teklif',sart:function(){return false;},kur:function(){var c=S.sehir;return {c:c,c2:karaKomsu(c),ad:ad(c)};},
 ipucu:{teklif:['{ev} pazarına uğra','Bir tüccar seni soruyormuş.'],varis:['{s2} pazara uğra','Ortağın hesabı orada görecek.']},
 d:{
 teklif:{yer:'pazar',c:1,davet:'Terazisini kaldırmış bir tüccar, kalabalığın içinde seni bekliyor.',kim:'{ad}|Kumaş tüccarı',tip:'tuccar',yas:47,a:{
  bas:['Elindeki defteri kapattı, kalemi sakalına sıkıştırdı.','Bir aydır bakıyorum sana. Pahalı alıp ucuz satan çok, tersini yapan az. {y2} giden bir yüküm var. Yarısı benim, yarısı senin olsun.',[['Yarım kaça gelir?','kac'],['Yolda başına bir şey gelirse?','yol'],['Ortaklık bana göre değil.','yok']]],
  yol:['Omuz silkti, ama gözü kapıdaydı.','Gelir. Geçen ay geldi. O yüzden sana soruyorum, bakkala değil. Kervanın yanında sen yürüyeceksin, askerinle. Asker yoksa ortak da yok.',[['Yarım kaça gelir?','kac'],['Olmaz.','yok']]],
  kac:['Parmaklarını açtı, birini geri kapattı.','İki yüz akçe koyarsın. {s2} mal satılınca kârı ortadan böleriz. Yolda kaybedersek ikimiz de kaybederiz. Böylesi daha iyi uyutur insanı.',[['Anlaştık (200 akçe).','al','200'],['Olmaz.','yok']]],
  al:['Elini tükürdü, uzattı. Eski usul.','Develer kapıda. {ev} şehrinden {y2} benimle birlikte çık. Oraya varınca pazarda bul beni.',0,{para:-200,git:'varis',is:function(v){var gs=gunSayisi(v.c,v.c2);gorevEkle({tur:'kervan',uf:'ufortak',veren:v.ad+' (ortağın)',sehir:v.c,hedef:v.c2,sayi:Math.max(6,Math.round(orduSay()*.5)),odul:20+gs*4,itibar:15,sure:gs*2+20,metin:'Ortak yükünüzü '+ek(cAd(v.c2),'ye')+' götür; kervanla birlikte yola çık.'});}}],
  yok:['Defterini yeniden açtı. Kırılmadı, not aldı.','Olur. Tek başına yürüyen de varır. Geç varır, o kadar.',0,{git:'son'}]}},
 varis:{yer:'pazar',cx2:1,bek:1,kos:function(){return !(S.gorevler||[]).some(function(g){return g.uf==='ufortak';});},oz:['{ev} pazarında {ad} adlı bir tüccarla yarı yarıya ortak olmuştun. Yük {y2} gelecekti.','Ortak! İki yüz akçeni unutmadın herhâlde.'],davet:'Ortağın {ad} bir çuvalın üstünde oturmuş, para sayıyor. Seni görünce saymayı baştan aldı.',kim:'{ad}|Ortağın',tip:'tuccar',yas:47,a:{
  bas:['Önündeki parayı iki kümeye ayırdı.','Hadi gel. Bu iş böyle biter, ayakta değil, oturarak.',[['Nasıl sattık?','iyi',0,function(){return oldu('ufortak');}],['Kervan yolda gitti.','kotu',0,function(){return !oldu('ufortak');}]]],
  iyi:['Büyük kümeyi sana itti. Sonra bir avuç da kendi kümesinden koydu.','Bu yolda kervanı sağ gelen üç kişi kaldık. Dinle: kendi kervanını kurarsan bana söyle. Develeri ben bulurum, iki bin akçen cebinde kalır. Ortak böyle günde belli olur.',0,{nam:6,k:{ticaret:12},git:'son',is:function(v){var n=320+Math.min(280,bec('ticaret')*2);S.para+=n;D().ortak=1;gunlukYaz('🤝 Ortak yükten payın: '+n+' akçe.');bil('🪙 Payın '+n+' akçe. Kervan kurarken ortağın develeri ucuza bulacak.');}}],
  kotu:['Tek kümeyi ortadan böldü. Az bir şeydi.','Öğrendim. Haydut da ortağımızmış meğer. Al, yüz akçe kurtarabildim. Bir dahakine daha çok askerle gel, ben yine buradayım.',0,{para:100,k:{ticaret:5},git:'son'}]}}
 }});
{var _kk=kervanKur;kervanKur=function(){var n=(S.kervanlar||[]).length,r=_kk.apply(this,arguments);if(r&&(S.kervanlar||[]).length>n&&D().ortak){D().ortak=0;S.para+=2000;r+=' Ortağın sözünü tuttu: develeri ucuza buldu, 2.000 akçen cebinde kaldı.';}return r;};}
/* darda kalan lord: tefecilik yolunun ilk taşı */
N.ekle('ufborc',{ana:1,isim:'Beyin borcu',oran:100,bas:'kapi',sart:function(){return false;},kur:function(){var c=yabanci(S.sehir);return {c:c,lord:CITY_EK[c].lord,ad:ad(c)};},
 ipucu:{kapi:['{ev} hanına uğra','Saraydan biri seni sormuş, adını vermemiş.'],vade:['{ev} hanına uğra','{lord} borcunu konuşmak istiyor.']},
 d:{
 kapi:{yer:'han',c:1,davet:'Pelerinini kapıda çıkarmayan bir adam en karanlık masaya oturmuş. Sana bir sandalye çekti.',kim:'{ad}|Sarayın kethüdası',tip:'tuccar',yas:52,a:{
  bas:['Çevreye baktı, sesini indirdi.','Ben burada değilim, siz beni görmediniz. {lord} beş yüz akçe arıyor. Bir aylığına. Sarraf duyarsa bütün şehir duyar, o yüzden size geldim.',[['Bir bey neden beş yüz akçe arar?','neden'],['Karşılığında ne var?','ne'],['Veremem.','yok']]],
  neden:['Bardağına baktı, içmedi.','Askerin aylığı. Bir ay gecikirse homurdanırlar, iki ay gecikirse kapıyı kapatırlar. İçeriden.',[['Karşılığında ne var?','ne'],['Al, götür (500 akçe).','ver','500'],['Veremem.','yok']]],
  ne:['İlk defa gülümsedi, yorgun bir gülümseme.','Faizi var. Bir de şu var: size borcu olan bir bey, kapısında sizi bekletmez.',[['Al, götür (500 akçe).','ver','500'],['Veremem.','yok']]],
  ver:['Keseyi tartmadı bile, koynuna koydu.','Adınızı yalnız ona söyleyeceğim. O da kimseye söylemez, inanın.',0,{para:-500,git:'vade',is:function(v){var T=window.__tf156.TF(),k=T.kr[v.c]=T.kr[v.c]||{borc:0,ilk:S.gun,son:S.gun};k.borc+=500;k.son=S.gun;il(v.c,6);v.verdi=1;}}],
  yok:['Başını salladı, kalktı, sandalyeyi yerine itti.','Anlıyorum. Bir kapı daha var çalacağım. Bu konuşma olmadı.',0,{git:'son'}]}},
 vade:{yer:'han',c:1,bek:30,oz:['{ev} hanında sarayın kethüdası senden gizlice beş yüz akçe almıştı. Bir aylığına.','Beni görmemiştiniz ya. Yine görmediniz.'],davet:'Kethüda aynı masada. Bu sefer pelerinini çıkarmış.',kim:'{ad}|Sarayın kethüdası',tip:'tuccar',yas:52,a:{
  bas:['Masaya bir kese koydu. Kese küçüktü.','Hepsi yok. Bey soruyor: şimdi üç yüz mü alırsınız, yoksa borç dursun mu? Durursa büyür. Bunu o da biliyor, siz de.',[['Dursun. Acelem yok.','dur'],['Üç yüzü alayım.','al']]],
  dur:['Keseyi geri çekti. Omuzlarından bir yük indi, başka bir yük bindi.','Size bir şey söyleyeyim, benden duymadınız. Borcu deftere yazan bir banka olsa, bu diyarda üç bey daha o kapıyı çalar. Sonra bir gün borç, sarayın kendisinden pahalı olur. Böyle şehir alanı gördüm ben. Bir damla kan dökmedi.',0,{k:{ticaret:12,siyaset:6},git:'son'}],
  al:['Saydın, üç yüz. Kethüda deftere bir çizgi çekti.','Kalanını da unutmaz bey. Unutursa ben hatırlatırım.',0,{para:300,git:'son',is:function(v){var k=window.__tf156.TF().kr[v.c];if(k)k.borc=Math.max(0,k.borc-300);}}]}}
 }});
/* lordun çağrısı: al bu yirmi adamı */
N.ekle('ufcagri',{ana:1,isim:'Kapıdaki yirmi',oran:100,bas:'cavus',sart:function(){return false;},kur:function(){var c=yabanci(S.sehir);return {c:c,lord:CITY_EK[c].lord,ad:ad(c)};},
 ipucu:{cavus:['{ev} arenasına uğra','Sarayın çavuşu seni arıyor.'],bitti:['{ev} sarayına dön','{lord} sonucu senden duymak istiyor.']},
 d:{
 cavus:{yer:'arena',c:1,davet:'Kumun kenarında zırhlı bir çavuş duruyor. Dövüşlere değil, sana bakıyor.',kim:'{ad}|Sarayın çavuşu',tip:'delikanli',yas:36,a:{
  bas:['Selam verdi, kısa ve sert.','{lord} sizi iki kere izlemiş, kimseye söylememiş. Bana söyledi. Şehrin kapısında haydut var, yirmi kadar. Köylü odun kesmeye çıkamıyor. “O adam halleder” dedi.',[['Benim yirmi kişiye yetecek adamım yok.','adam'],['Kendi adamlarımla giderim.','kendi',0,function(){return orduSay()>=15;}],['Beyin askeri ne güne duruyor?','niye'],['Bu iş bana göre değil.','yok']]],
  niye:['Dudağının kenarı oynadı.','Bey askerini yollarsa haydut dağa çıkar, asker döner, haydut iner. Sizi tanımıyorlar. İşin güzelliği orada.',[['Benim yirmi kişiye yetecek adamım yok.','adam'],['Bu iş bana göre değil.','yok']]],
  adam:['Kapıya doğru ıslık çaldı. Avluda yirmi kalkan birden yere vurdu.','Bey bunu da söyledi. Alın bu yirmi adamı. Aylıkları bizden. Yirmisini de adıyla bilir, dönüşte tek tek sayar.',0,{git:'bitti',is:function(v){odunc(v.c,20,null);v.od=1;is20(v);}}],
  kendi:['Kaşlarını kaldırdı, askerlerini başıyla saydı.','İyi. Kendi adamıyla giden, ganimeti de kendi böler.',0,{git:'bitti',k:{taktik:6},is:function(v){is20(v);}}],
  yok:['Selamını geri almadı.','Söylerim. Bey bir daha sorar mı bilmem.',0,{git:'son'}]}},
 bitti:{yer:'lord',c:1,kos:function(){return !(S.gorevler||[]).some(function(g){return g.uf==='ufcagri';});},oz:['Sarayın çavuşu arenada seni bulmuş, {ev} kapısındaki haydutları dağıtmanı istemişti.','Bey bekliyor. Kapıda “arenadaki adam” dedim, hemen tanıdı.'],davet:'{lord} pencerenin önünde. Dışarıda köylüler odun taşıyor.',kim:'{lord}|{ev} beyi',tip:'lord',yas:50,a:{
  bas:['Dönmeden konuştu, gözü yoldaydı.','Üç aydır ilk defa araba geçiyor şu yoldan.',[['Haydut dağıldı, beyim.','iyi',0,function(){return oldu('ufcagri');}],['Olmadı. Ellerinden kaçtım.','kotu',0,function(){return !oldu('ufcagri');}]]],
  iyi:['Döndü. Bir süre yüzüne baktı, sonra yanındaki kâtibe başını salladı.','Kılıç tutan çok, geri dönen az, döndüğünü söylemeye gelen daha az. Kapım sana açık. Sancağımın altında yer istersen sor, cevabım hazır.',0,{nam:10,k:{taktik:8,siyaset:4},git:'son',is:function(v){il(v.c,8);try{var R=window.__t152.rulerOf(v.c);window.__sy79.D().iz[R?R.id:v.c]=1;}catch(e){}}}],
  kotu:['Uzun sustu. Odun arabası geçti, sesi kesildi.','Yalan söyleseydin anlardım. Söylemedin. Bir daha isterim senden, ama bu sefer bekletirim.',0,{k:{siyaset:4},git:'son',is:function(v){il(v.c,1);}}]}}
 }});
function is20(v){var K=karaKomsu(v.c),g=gorevEkle({tur:'haydut',uf:'ufcagri',veren:CITY_EK[v.c].unvan+' '+v.lord,sehir:v.c,yol:[v.c,K],sayi:20,odul:120,itibar:25,sure:35,metin:cAd(v.c)+' kapısındaki yirmi haydudu dağıt.'});var u=D();if(u.od&&v.od)u.od.g=g.id;try{window.__dg172.ceteKur(g);}catch(e){}bil('📋 Görevlerine yazıldı: '+g.metin);}
/* saraydan iş: söz götüren adam */
N.ekle('ufsaray',{ana:1,isim:'Söz götüren',oran:100,bas:'is',sart:function(){return false;},kur:function(){var c=enLord()[1]||yabanci(S.sehir),c2=N.komsu(c);if(benim(c2))c2=yabanci(c2);if(c2===c)c2=N.komsu(c2);return {c:c,c2:c2,lord:CITY_EK[c].lord,l2:CITY_EK[c2].lord};},
 ipucu:{is:['{ev} sarayına uğra','{lord} seninle yalnız konuşmak istiyor.'],oteki:['{s2} saraya git','{l2} ile konuş, sözü götür.'],donus:['{ev} sarayına dön','{lord} cevabı bekliyor.']},
 d:{
 is:{yer:'lord',c:1,davet:'{lord} salonu boşalttı. Bir sen kaldın, bir de mumlar.',kim:'{lord}|{ev} beyi',tip:'lord',yas:52,a:{
  bas:['Masadaki haritayı katladı, sonra katladığını açtı.','{l2} ile iki yıldır konuşmuyoruz. Bir köprü yüzünden. Yazsam okumaz, elçi yollasam kapıda bekletir. Sen kimsenin adamı değilsin, seni içeri alır.',[['Ne söyleyeyim ona?','ne'],['Köprüye ne oldu?','kopru'],['Bu işe girmem, beyim.','yok']]],
  kopru:['Güldü, kendine kızar gibi.','O yıktı dedi, ben yıktım dedim. Sel yıkmıştı. İkimiz de biliyoruz, ilk söyleyen kaybeder sanıyoruz.',[['Ne söyleyeyim ona?','ne'],['Bu işe girmem, beyim.','yok']]],
  ne:['Mumu söndürdü.','“Sel yıktı” de. Yalnız bunu. Ne cevap verirse onu getir, süsleme.',0,{git:'oteki',k:{siyaset:6}}],
  yok:['Başını salladı, haritayı kaldırdı.','Doğru. Kendi köprümü kendim yapayım.',0,{git:'son'}]}},
 oteki:{yer:'lord',cx2:1,bek:0,oz:['{lord} seni {l2} ile barıştırman için yollamıştı. Götüreceğin söz iki kelimeydi: “Sel yıktı.”','{ev} yönünden geldiğini biliyorum. Atının tozu oranın tozu.'],davet:'{l2} seni ayakta karşıladı. Kimin yolladığını biliyor, sormuyor.',kim:'{l2}|{a2} beyi',tip:'lord',yas:57,a:{
  bas:['Kollarını kavuşturdu.','Söyle bakalım. Ne istiyormuş?',[['“Sel yıktı” dedi. Bu kadar.','sel'],['Sizi özlediğini söyledi.','ozle'],['Köprüyü iki şehir birlikte yapsa?','birlik',0,function(){return bec('hitabet')>=25||bec('siyaset')>=25;}]]],
  sel:['Kolları çözüldü. Pencereye gitti, uzun kaldı.','... İki yıl. İki yıl bekledim bu iki kelimeyi. Söyle ona, taş benden. Usta ondan. Sel ikimizden.',0,{git:'donus',k:{hitabet:10},is:function(v){v.iyi=1;il(v.c2,8);}}],
  ozle:['Gözlerini kıstı.','O öyle konuşmaz. Bunu sen ekledin. ... Kötü bir yalan değil. Ama ben asıl sözü beklerdim. Köprü kalsın, selamı aldım.',0,{git:'donus',k:{hitabet:4},is:function(v){v.iyi=0;il(v.c2,2);}}],
  birlik:['Sana ilk defa dikkatle baktı.','Bunu o mu söyledi, sen mi? ... Sen. Olur. Taş benden, usta ondan. Seni de üstünden ilk geçen adam yaparız.',0,{git:'donus',k:{siyaset:12,hitabet:8},is:function(v){v.iyi=2;il(v.c2,12);}}]}},
 donus:{yer:'lord',c:1,bek:0,oz:['{lord} ile {l2} iki yıldır bir köprü yüzünden konuşmuyordu. Aralarında söz taşımıştın.','Yüzünden anlamaya çalışıyorum. Anlayamıyorum. Söyle.'],davet:'{lord} salonda dolaşıyor. Seni görünce durdu, oturmayı unuttu.',kim:'{lord}|{ev} beyi',tip:'lord',yas:52,a:{
  bas:['Bekliyordu, beklediğini saklamadı.','Kapıdan kovdu, değil mi?',[['Taş ondan, usta sizden.','iyi',0,function(v){return v.iyi;}],['Selamınızı aldı. Köprü kalsın dedi.','az',0,function(v){return !v.iyi;}]]],
  iyi:['Oturdu. Sonunda oturdu.','Sel ikimizden mi dedi? ... O dedi bunu. Bu evde söz taşıyacak adam arardım, buldum. Bundan sonra divanda bir kapı önünde değil, bir minder üstünde bekle.',0,{nam:12,para:150,k:{siyaset:14},git:'son',is:function(v){il(v.c,v.iyi===2?12:9);}}],
  az:['Başını eğdi, sonra kaldırdı.','Selam da bir taştır. Köprü taşla başlar. Yolunu boşa yürümedin.',0,{nam:4,para:80,k:{siyaset:6},git:'son',is:function(v){il(v.c,4);}}]}}
 }});

window.__uf84={D:D,adim:adim,merdiven:merdiven,satir:satir,sec:sec,kontrol:kontrol,odunc:odunc,iade:iade,yolda:yolda,denkle:denkle,karaKomsu:karaKomsu,yabanci:yabanci,gorevEkle:gorevEkle,oldu:oldu,il:il,enLord:enLord,YOL:YOL,AD:AD};
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){gun();kontrol();}}catch(e){if(window.console)console.error('uf84',e);}return r;};}
{var _r=render;render=function(){try{if(S&&S.ekran==='oyun'){var u=D();if(ogr()){if(u.p0==null)u.p0=S.para;}else if(!S.aktif&&!S.savas&&!S.duello)kontrol();}}catch(e){if(window.console)console.error('uf84',e);}return _r.apply(this,arguments);};}
if(!DOM)return;
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-uf84]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();var u=D(),i=SIRA.indexOf(u.k);sec(SIRA[(i+1)%SIRA.length]);kaydet();var p=b.closest('.gv203'),s=satir();if(p&&s){p.querySelector('small').textContent=s.b;p.querySelector('div>b').textContent=s.m;var e=p.querySelector('em');if(e)e.textContent=s.ip;}},true);
})();
