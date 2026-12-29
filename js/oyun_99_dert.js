/* DERTLER (Ömer, 29 Aralık): bir kadının rastgele haber yerine sırayla gelen kendi hikâyesi. Metinler oyun_99_soz_dert.js.
   · Kişi S.dt99[ad]={id, b:{bayraklar}, sus, bul}. Mektubun yolu, sıklığı, puanı oyun_54'ündür; burası yalnız sıradaki bölümü ve kâğıdı verir.
   · Oyuncu erkekken çalışır. Evlenince ya da başkasına varınca hikâye durur. Savaş ve kuşatma mektupları araya girebilir.
   · Edirne: 6. mektupta söz verilirse "edsahit" (oyun_67 zinciri) Bursa hanında Seyit'i buldurur; 90 gün gidilmezse şahit gelmez. Zar yoktur. */
(function(){
'use strict';
var F=window.__fl54,S0=window.DERT_SOZ,N=window.__zn67;if(!F||!S0||window.__dt99)return;
var D=function(){return S.dt99=S.dt99||{};},BEK=90;
var YER={edirne:{c:'edirne',tur:'han'}};
var uygunK=function(k,c){return k.sehir===c&&k.cins==='k'&&!k.evli&&!k.baska&&!/^(zn|k161_)/.test(k.id);};
/* hikâyenin sahibi: o şehirdeki hancının kızı; yoksa henüz tanışılmamış kız hancının kızı olur, o da yoksa yeni biri eklenir */
function kur(){if(!S||S.cins==='kadin'||!S.kisiler||!S.kisiler.length)return;Object.keys(YER).forEach(function(a){var y=YER[a],d=D()[a];if(d||!CITIES[y.c])return;
 var L=S.kisiler.filter(function(k){return uygunK(k,y.c)&&k.tur!=='lord';}),k=L.find(function(k){return k.tur===y.tur;}),kim='Hancı '+ekle(HANLAR[y.c][1],'in')+' kızı';
 if(!k){k=L.find(function(k){return !k.tanis&&!k.konus&&!k.gonul;});if(k){k.tur='han';k.yer='han';k.kim=kim;if(k.yas>25)k.yas=20+k.yas%5;}}
 if(!k&&window.kisiEkle){window.kisiEkle({cins:'k',tur:'han',sehir:y.c,kim:kim});k=S.kisiler[S.kisiler.length-1];if(!k||k.sehir!==y.c)return;k.tanis=false;}
 if(k)D()[a]={id:k.id,b:{}};});}
function kimin(w){if(!w||w.sv||!S||S.cins==='kadin'||!S.dt99)return null;return Object.keys(S.dt99).find(function(a){return S0[a]&&S.dt99[a].id===w.k.id;})||null;}
var sid=function(a,i){return 'dert.'+a+'.'+i;},sah=function(){return N&&N.D().edsahit;};
/* cevapların bayrakları yazışmanın kendi t.bay'ındadır; şahidin sonucu zincirden gelir */
function bay(a,w){var b=Object.assign({},F.T(w.key).bay),z=sah();if(a==='edirne'&&b.bul)b.sr=z&&z.v.r||'';return b;}
var kotu=function(b){return ['x1','x2','x3','x4','x5','x6'].reduce(function(n,x){return n+(b[x]?x==='x4'?2:1:0);},b.sr==='korku'?1:0);};
var SIRA={edirne:function(b,g){
 var L=['1','2',b.sok?'3a':'3b','4','5','6'],i=L.find(function(x){return !g(x);});if(i)return i;
 if(!g('7')){if(b.bul&&!b.sr){var z=sah();if(!z){z=N.basla('edsahit');}if(S.gun-z.g<BEK)return 'bekle';z.d='son';z.v.r='gec';}return '7';}
 return g('8a')||g('8b')||g('8c')?null:kotu(b)>=3?'8c':b.yol?'8b':'8a';}};
/* undefined: hikâyesi yok ya da bitti (olağan mektuplar) · null: bekliyor ya da küs · {id}: sıradaki bölüm */
function sira(w,durum){var a=kimin(w);if(!a)return undefined;var d=S.dt99[a];if(d.sus)return null;if(w.es||durum)return undefined;var t=F.T(w.key),i=SIRA[a](bay(a,w),function(x){return !!t.gor[sid(a,x)];});return i===null?undefined:i==='bekle'?null:F.coz().hepsi[sid(a,i)]||undefined;}
var surer=function(w){return sira(w)!==undefined;};
/* başlamış hikâye, gönül düşse de sonuna varır */
var devam=function(w){var a=kimin(w);return !!(a&&F.T(w.key).gor[sid(a,'1')]&&sira(w));};
function ekleS(h){if(S&&S.cins==='kadin')return;Object.keys(S0).forEach(function(a){S0[a].b.forEach(function(x){h[sid(a,x.id)]={id:sid(a,x.id),g:'dert',dert:a,min:0,ad:x.id,et:['m'],n:[{h:[],o:x.o.map(function(o){return {t:o[0],p:o[1],k:o[2],b:o[3]||null};})}]};});});}
/* kâğıt: karşılık + bölüm + imza; rastgele haber ve kapanış girmez */
function kagit(w,q){var a=kimin(w);if(!a)return null;var m=/^dert\.(\w+)\.(\w+)$/.exec(q.sid||'');if(!m&&(q.sid||q.gen||q.ak||!surer(w)))return null;
 var P=q.tepki?[q.tepki]:[];if(m)P=P.concat(S0[a].b.find(function(x){return x.id===m[2];}).m(bay(a,w),w,F.T(w.key)));if(!P.length)P=[S0[a].bekle];return {p:P,im:w.ad};}
/* mektup eline geçmeden: Bursa'ya taşınma, küsme */
function once(q){var m=/^dert\.edirne\.(8[bc])$/.exec(q.sid||''),d=S.dt99&&S.dt99.edirne;if(!m||!d)return;if(m[1]==='8c')d.sus=1;else{var k=S.kisiler.find(function(x){return x.id===d.id;});if(k&&CITIES.bursa){k.sehir='bursa';k.kim='Edirneli hancının kızı';}}}
/* yüz yüze: o günkü hâline göre bir kez söylenen söz; küsse yanına gitmek barıştırır */
function yuz(w){var a=kimin(w);if(!a)return '';var d=S.dt99[a];if(d.sus){d.sus=0;return S0[a].don;}if(w.es)return '';var t=F.T(w.key),n=0;for(var i=1;i<=8;i++)if(['','a','b','c'].some(function(h){return t.gor[sid(a,i+h)];}))n=i;
 var L=S0[a].yuz,k=n<2?0:n<4?2:n;if(!L[k]||n>6)return '';d.y=d.y||{};if(d.y[k])return '';d.y[k]=1;return L[k];}
if(N)N.ekle('edsahit',{ana:1,isim:'Ahırın şahidi',oran:0,bas:'gel',sart:function(){return false;},kur:function(){return {c:'bursa'};},
 ipucu:{gel:['Bursa’da handa kervancı Seyit’i bul','Edirne’deki ahırda ne gördüğünü kadıya söylemeli.']},
 d:{gel:{yer:'han',c:1,davet:'Ahır kapısına yakın masada bir kervancı oturuyor. Hancı “Seyit” diye seslendi, adam başını kaldırmadı.',kim:'Seyit|Kervancı',tip:'tuccar',yas:46,a:{
  bas:['Yanına oturdun. Edirne lafını duyunca ekmeği elinden bıraktı.','Ben bir şey görmedim. Rıdvan’ın amcası mütevelli. O adamlar isterse bir daha hiçbir handa atıma ot vermezler.',[['Bir şey görmediysen ahırın kapısını niye açtın?','soz'],['Yolunu, atının otunu ben öderim. (120 akçe)','para','120'],['Ya gelirsin ya da seni ben götürürüm.','korku'],['Seni zorlayamam.','yok']]],
  soz:['Uzun süre cevap vermedi. Masadaki ekmek kırıntılarını topladı.','Kapıyı açtım, “Atım huysuz” dedim. Başka bir şey diyemedim. Kız elinden kan aka aka yanımdan geçti. Benim de kızım var. Üç gecedir o cümleyi düşünüyorum, “Atım huysuz.”',[['Kadıya da bunu anlat. Eksiksiz, fazlasız.','gel']]],
  gel:['Külahını aldı, atına bakmaya kalktı.','Yarın çıkarım. Ot vermezlerse vermesinler, at da biraz zayıflar.',0,{git:'son',is:function(v){v.r='iyi';}}],
  para:['Parayı saydı, kuşağına soktu. Sonra bir daha saydı.','Gelirim. Gördüğümü söylerim. Ama kadı sorarsa parayı da söylerim, haberin olsun.',0,{para:-120,git:'son',is:function(v){v.r='para';}}],
  korku:['Etrafına baktı. Han birden sessizleşti, kimse sizden yana bakmıyordu.','Gelirim, gelirim. Rıdvan’dan kaçtım, sana tutuldum. Gelirim dedim ya.',0,{git:'son',is:function(v){v.r='korku';}}],
  yok:['Rahatladı, sonra rahatladığına utandı.','Kıza söyle... Yok, bir şey söyleme.',0,{git:'son',is:function(v){v.r='gec';}}]}}}});
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')kur();}catch(e){if(window.console)console.error('dt99',e);}return r;};}
{var _k=kisilerKur;kisilerKur=function(){var r=_k.apply(this,arguments);try{kur();}catch(e){}return r;};}
window.__dt99={kur:kur,kimin:kimin,sira:sira,surer:surer,devam:devam,ekle:ekleS,kagit:kagit,once:once,yuz:yuz,bay:bay,sus:function(w){var a=kimin(w);return !!(a&&S.dt99[a].sus);}};
})();
