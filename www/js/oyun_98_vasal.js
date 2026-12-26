/* VASALLIK DAVETİ (window.__vs98, durum S.vs98; LISTE.md 1, 26 Aralık)
   · Namın üçüncü basamağa ("Saygın") çıkınca küçük krallıklar (en çok KUCUK şehirli; Venedik gibi) ulak yollar: "Vassalımız olur musun?" Kabul, ret, düşüneyim.
     Kabulde ilişki 40 aranmaz, çünkü çağıran odur. Düşünene BEKLE gün verilir, davet Görevler'de durur. Reddedilen krallık DARGIN gün sormaz.
   · Büyük hükümdarlar çağırmaz: onlara salonda gidilir ve ilişki 40 gerekir (HIZMET.timar.iliski, oyun_02).
   · O ilişki armağan, sohbet ve hükümdarın verdiği işle artar: iş +2 ile +5 (gorevIl, oyun_03), yapılmazsa −3.
   Aynı anda tek davet; araya girme sınırı ortaktır (__yt78.izin). Zar yok: sırayı uzaklık belirler. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__vs98)return;
var KUCUK=4,ARA=25,BEKLE=20,DARGIN=150;
var kac=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var D=function(){var d=S.vs98=S.vs98||{};d.r=d.r||{};return d;},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},cl=function(v,a,b){return Math.max(a,Math.min(b,v));};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},il=function(c){return (S.lordIliski||{})[c]||0;},vasal=function(){return !!(S.hizmet&&S.hizmet.tur!=='parali');};
var sehirler=function(k){return Object.keys(CITIES).filter(function(c){return CITY_EK[c]&&sahipOf(c)===k;});};
/* krallığın başındaki kişi: tarihî hükümdar varsa o, yoksa en büyük şehrin beyi */
function bas(k){var L=sehirler(k),r=function(c){try{var R=window.__t152.rulerOf(c);return R?R.nam+1:0;}catch(e){return 0;}};return L.sort(function(a,b){return r(b)-r(a)||(CITY_EK[b].b||1)-(CITY_EK[a].b||1);})[0]||null;}
var uzak=function(c){try{return S.sehir===c?0:gunSayisi(S.sehir,c);}catch(e){return 30;}};
function kucukler(){var L=[];Object.keys(CITIES).forEach(function(c){var k=sahipOf(c);if(k&&k!=='oyuncu'&&L.indexOf(k)<0)L.push(k);});return L.filter(function(k){return sehirler(k).length<=KUCUK;});}
var uygun=function(){return !ogr()&&nam()>=2&&!vasal()&&!S.devlet;};
function aday(){if(!uygun())return null;var d=D(),L=kucukler().filter(function(k){var c=bas(k),X=(S.diplo||{})[k];return c&&il(c)>-10&&!(X&&X.d==='savas')&&!(d.r[k]>S.gun);});
  return L.sort(function(a,b){return uzak(bas(a))-uzak(bas(b));})[0]||null;}
function gun(){if(!S||S.ekran!=='oyun')return;if(nam()<2)return;var d=D(),v=d.dv;
  if(v){if(!uygun()||sahipOf(v.c)!==v.k||sehirler(v.k).length>KUCUK+3){d.dv=null;return;}
    if(v.son&&S.gun>v.son){d.dv=null;d.son=S.gun;d.r[v.k]=S.gun+90;gunlukYaz(E(CITY_EK[v.c].lord,'in')+' vasallık daveti cevapsız kaldı.');}return;}
  if(d.son==null)d.son=S.gun-ARA+3;/* namın yettiği günden üç gün sonra */if(S.gun-d.son<ARA)return;var k=aday();if(k)d.dv={k:k,c:bas(k),g:S.gun,m:(d.n=(d.n||0)+1)-1};}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('vs98',e);}return r;};}

/* ================= CEVAPLAR ================= */
function kabul(){var v=D().dv;if(!v||!uygun())return null;var c=v.c,s0=S.sehir,o=il(c);if(S.hizmet&&S.hizmet.lord!==c)hizmetBirak();
  S.lordIliski=S.lordIliski||{};S.lordIliski[c]=100;S.sehir=c;var m=null;try{m=hizmetAl('timar');}finally{S.sehir=s0;S.lordIliski[c]=cl(Math.max(o,20),-100,100);}
  if(!m||!S.hizmet||S.hizmet.lord!==c)return null;D().dv=null;D().son=S.gun;return c;}
function ret(){var v=D().dv;if(!v)return;S.lordIliski=S.lordIliski||{};S.lordIliski[v.c]=cl(il(v.c)-3,-100,100);D().r[v.k]=S.gun+DARGIN;D().dv=null;D().son=S.gun;}
function dusun(){var v=D().dv;if(!v)return;if(!v.son)v.son=S.gun+BEKLE;}

/* ================= MEKTUPLAR ================= */
var M={ven:['Biz küçük bir cumhuriyetiz, denizde büyük, karada dört kapı. Kapılardan birinde senin gibi biri dursun istiyoruz. Vassalımız olur musun?','Tüccarlarım her limanda senin adını duymuş. Bizde ad, mal kadar değerlidir. Sancağımızı al, köyünü biz verelim.','Düşmanımızın çok askeri var, bizim çok altınımız. Arada eksik olan tek şey sözüne güvenilir bir kılıç. O sen olur musun?'],
 ita:['Bizim şehirlerimiz az, düşmanlarımız çok, sofralarımız uzundur. Yanımızda yer aç desem, vassalımız olur musun?','Şairlerim seni anlatan bir şey yazmış. Sonunu boş bırakmışlar. Sonunu birlikte yazalım, sancağımın altına gel.','Komşularım beni küçük görüyor. Seni yanımda görünce bir daha düşünecekler. Bir köy, bir söz, bir kılıç. Olur mu?'],
 fra:['Beylerim kendi aralarında kavga ediyor, dışarıdan gelen bir göz bana daha doğru söyler. Vassalım olur musun?','Adın sarayıma senden önce geldi. Kapıyı açtık, içeri girdi, oturdu. Şimdi sahibini bekliyoruz.','Az toprağım var ama hepsini tanırım. Birini sana vermek istiyorum. Karşılığında çağırınca geleceksin, o kadar.'],
 '*':['Büyük devletlerin arasında kalmış küçük bir ülkeyiz. Bizi ayakta tutan taş değil, insandır. Vassalımız olur musun?','Ordumuz küçük, ama kaçan yoktur. Senin de kaçmadığını duyduk. Sancağımızın altında sana yer var.','Bizi haritada bulmak zordur. Seni bulmak kolay oldu, herkes adını biliyor. Gel, birlikte büyüyelim.']};
var metin=function(v){var L=M[v.k]||M['*'];return L[v.m%L.length];};
window.__vs98={D:D,gun:gun,aday:aday,bas:bas,kucukler:kucukler,kabul:kabul,ret:ret,dusun:dusun,metin:metin,M:M,KUCUK:KUCUK,acik:function(){return !!el;}};
var el=null,SON=null,GOS=null;
if(typeof process!=='undefined'&&process.versions&&process.versions.node||typeof document==='undefined'||!document.body||!window.__sf78)return;

/* ================= EKRAN ================= */
var yuz=function(c,r){try{return portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:r||'notr',uid:'vs98'});}catch(e){return '';}};
var dg=function(k,t,a,c){return '<button data-vs98="'+k+'" class="'+(c||'')+'">'+t+(a?'<small>'+a+'</small>':'')+'</button>';};
var KAG=function(c,m,ek,alt,ruh){return '<div class="ic"><div class="kt"><div class="bs"><i>'+yuz(c,ruh)+'</i><div><b>'+kac(CITY_EK[c].lord)+'</b><small>'+kac(CITY_EK[c].unvan)+', '+kac(CITIES[c].ad)+'</small></div></div><p>'+m+'</p>'+ek+'</div><div class="dg">'+alt+'</div></div>';};
function ciz(){var v=D().dv,h='';GOS=v;if(SON)h=KAG(SON.c,kac(SON.m),'<small class="uy">'+kac(SON.a)+'</small>',dg('tamam','Tamam','','an'),SON.r);
  else if(v){var T=HIZMET.timar,H=S.hizmet,kln=v.son?Math.max(0,v.son-S.gun):0;h=KAG(v.c,kac(metin(v)),'<div class="bl"><span>Gelir<b>'+T.gelir+' akçe</b><em>her hafta</em></span><span>Toprak<b>Bir köy</b><em>tımarın olur</em></span><span>Ordu<b>+'+T.capEk+'</b><em>sınırın büyür</em></span></div><small class="uy">Karşılığında çağırınca savaşa gelirsin.'+(H&&H.lord!==v.c?' '+kac(E(CITY_EK[H.lord].lord,'in'))+' paralı askerliği biter.':'')+'</small>',dg('kabul','Vassalınız olurum','','an')+dg('dusun',v.son?'Biraz daha düşüneyim':'Düşüneyim',v.son?kln+' gün daha bekler':BEKLE+' gün bekler, Görevler’de durur')+dg('ret','Hayır, kendi yolumdayım','ilişki −3'));}
  else return kapat();if(!el){el=document.createElement('div');el.id='vs98';document.body.appendChild(el);}el.innerHTML=h;}
function kapat(){SON=null;if(el){el.remove();el=null;}}
function ac(){if(D().dv)ciz();}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-vs98]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();var k=b.dataset.vs98,v=D().dv;
  if(k==='ac'){var o=document.getElementById('sd203');if(o)o.remove();return ac();}
  if(k==='kabul'){var c=kabul();if(c){SON={c:c,m:'Sözünü aldım. '+S.hizmet.koy+' köyü artık senin. Seni ararsam bulurum, sen ararsan kapım açık.',a:'Tımarlı vasalsın · ilişki '+Math.round(il(c)),r:'mutlu'};kaydet();return ciz();}}
  else if(k==='dusun')dusun();else if(k==='ret'&&v){ret();SON={c:v.c,m:'Dürüst bir cevap. Kapıyı kapatmıyorum, yalnız aralık bırakıyorum.',a:'İlişki −3 · uzun süre yeniden sormaz',r:'notr'};kaydet();return ciz();}
  kapat();kaydet();render();},true);
/* Görevler: düşünülen davet */
{var _q=window.__vs227g;window.__vs227g=function(){var L=_q.apply(this,arguments);try{var v=D().dv;if(v&&v.son)L.push({ik:'📜',b:'Vasallık daveti · '+Math.max(0,v.son-S.gun)+' gün',m:CITY_EK[v.c].lord+' cevabını bekliyor: '+(KUL_AD[v.k]||''),ip:'Kabul edersen bir köyün ve haftalık gelirin olur.',btn:S.aktif?'':'<button class="chip" data-vs98="ac">Cevap ver</button>'});}catch(e){}return L;};}
{var _r=render;render=function(){var r=_r.apply(this,arguments);try{if(el&&(!S||S.ekran!=='oyun'||!SON&&((S.vs98||{}).dv!==GOS||S.av97||S.aktif||S.olay161||S.konusma||S.savas||S.duello)))kapat();/* başka kayıt açıldı ya da davet düştü */if(S&&S.ekran==='oyun'&&!el){var v=(S.vs98||{}).dv;if(v&&!v.son&&!window.__sf78.dolu()&&(!window.__yt78||window.__yt78.izin(8))){ciz();}}}catch(e){if(window.console)console.error('vs98r',e);}return r;};}
var st=document.createElement('style');st.textContent=[].map.call(document.querySelectorAll('style'),function(x){return x.textContent;}).filter(function(x){return x.indexOf('#sf78 .kt')>=0;}).join('').split('\n').filter(function(x){return x.indexOf('#sf78')>=0;}).join('\n').replace(/#sf78/g,'#vs98').replace(/\.hz78[^{},]*(?=[,{])/g,'.yok98').replace(/\.sf78s[^{},]*(?=[,{])/g,'.yok98')+'#vs98{--ar:url(kart/mekan/kutuphane.jpg)}#vs98 .bl{grid-template-columns:repeat(3,1fr)}';document.head.appendChild(st);
})();
