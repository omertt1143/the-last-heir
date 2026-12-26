/* İSYAN EDEN OĞUL (window.__is70, durum S.is70). Sahneler oyun_53'ün ev hikâyesi düzeniyle açılır (__h53.ekle).
   Akış: sancaktaki oğul soğur (i_soguk) → asker toplar (i_asker) → yanına gidilirse yüzleşme (i_yuz) → süre dolarsa isyan (i_isyan, şehir elden çıkar)
     → surların önü (i_kapi) ya da onun gelişi (i_yuru) → zafer (i_hukum: affet / sürgün / taht) ya da yenilgi (i_yenik) → aylar, yıllar sonra i_vefa, i_surgun, i_torun, i_baba.
   Hafıza: ev hikâyelerindeki cevaplar oğlun defterine yazılır: c.kn (kırgınlık, KIN) ve c.iy (güzel hatıra, IYI). Yüzleşmede gerçekten yaşananı söyler.
   Zar yok: sonuç bağlılık + konuşmada verilen cevaplardır (EŞİK). Oyuncu taşınmaz; şehrine kendi gider. {b} = baba/ana (oyuncunun cinsine göre), ek doğrudan gelir: {b}m, {b}sına. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__is70||!window.__h53||!window.__h53.ekle)return;
var H5=window.__h53,H=H5.H,EV=H5.ekle,et=H5.et;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},yil=function(d){return Math.floor((S.gun-d)/365);},bec=function(k){return (S.beceri&&S.beceri[k])||0;};
var ek=function(w,k){try{return window.ekTR(w,k);}catch(e){return w;}},sAd=function(c){return (CITIES[c]||{}).ad||'';};
var cocuk=function(ad){return (S.cocuklar||[]).find(function(c){return c.ad===ad;});},bag=H5.bag;
var bagla=function(c,n){c.bag=cl(bag(c)+n,0,100);};
var sancak=function(ad){return Object.keys(S.mulk||{}).find(function(c){var v=S.mulk[c].vali;return v&&v.cocuk&&v.ad===ad;});};
var yoldas=function(){return (S.yoldas||[]).find(function(y){return !y.cocuk&&!y.es;});};
var EV_ES=55,EV_ASI=65,HIT=80;/* EŞİK: isyandan önce / sonra */
function T(x,v){var b=S.cins==='kadin'?'ana':'baba',c=v.c||'',s=sAd(v.s),m={b:b,B:b==='ana'?'Ana':'Baba',c:c,cin:ek(c,'in'),cye:ek(c,'ye'),cyi:ek(c,'yi'),s:s,sde:ek(s,'de'),sye:ek(s,'ye'),sden:ek(s,'den'),syi:ek(s,'yi'),ben:S.ad,k:v.k||'Kardeşim',kye:ek(v.k||'Kardeşim','ye'),n:v.n,an:v.an||'Anan'};
  return String(x).replace(/\{(\w+)\}/g,function(a,k){return m[k]!=null?m[k]:a;});}
var cP=function(c,ruh){return {tip:'delikanli',yas:Math.max(16,yil(c.dogum)),kul:c.kul||(S.civ&&S.civ.k)||'osm',seed:'c'+c.ad+c.dogum,ruh:ruh||'notr',duz:1};};
var par=function(n){return S.para<n?n+' akçe gerek':'';};
var secT=function(L,v){return L.map(function(x){return [T(x[0],v),x[1],x[2]||''];});};
/* oğlunun ağzından sahne, devam ve sonuç */
var KU=function(v,kim,anlat,soz,sec,ruh){return {ad:v.c,kim:T(kim,v),p:cP(cocuk(v.c),ruh),anlat:T(anlat,v),soz:T(soz,v),sec:secT(sec,v)};};
var DV=function(v,anlat,soz,sec,ruh){return {devam:{ad:v.c,kim:'Oğlun',p:cP(cocuk(v.c),ruh),anlat:T(anlat,v),soz:T(soz,v),sec:secT(sec,v)}};};
var SN=function(v,anlat,soz,chg,ruh){var c=cocuk(v.c);return {ad:v.c,kim:'Oğlun',p:cP(c||{ad:v.c,dogum:S.gun-7000},ruh),ruh:ruh,anlat:T(anlat,v),soz:T(soz,v),chg:chg||[]};};
var B=function(v,n){return et({bag:n},{c:v.c});};

/* ================= HAFIZA ================= */
/* s: oğlun sözü · oz/roz: özür ve karşılığı · an/ran: açıklama ve karşılığı */
var KIN={
 erken:{s:'Yol kıyafetimi giymiş, karşına çıkmıştım. “Daha erken” dedin. Akşama kadar çıkarmadım üstümü. Belki fikrini değiştirirsin diye.',oz:'Görmüştüm. Söylemedim. Hata ettim.',roz:'Gördün demek. Ben de “{b}m fark etmedi” diye avunuyordum. Bu daha ağırmış. Ama söyledin, iyi oldu.',an:'Seni kaybetmekten korktum, yola değil.',ran:'Korktun. Sen. (Bir an gülecek gibi oldu.) Bunu o gün söyleseydin bir yıl daha beklerdim.'},
 daha:{s:'Yoldan döndüm, üstüm toz içindeydi. “Daha iyisini beklerdim” dedin. Bütün yol boyunca sana ne anlatacağımı çalışmıştım.',oz:'Anlat şimdi. Dinlemeye geldim.',roz:'Şimdi mi? Unuttum yarısını. Bir nehir vardı, onu anlatacaktım. Büyük bir şey değildi zaten.',an:'Benim {b}m da bana öyle derdi. Başka söz öğrenmemişim.',ran:'O zaman ben oğluma başka bir söz bulurum. Sen de bul. Vaktin var daha.'},
 kilic:{s:'Kılıcını {kye} verdin. Ben o kılıcın kınını yıllarca yağladım, sen “kim yağladı bunu” diye bir kere sormadın.',oz:'Sormalıydım. Şimdi soruyorum: sen miydin?',roz:'Bendim. (Sesi çatladı.) Her cuma. Bendim.',an:'Kılıcı ona verdim, çünkü sana bir şehir verecektim.',ran:'Bunu bana değil, duvara söylemişsin {b}. Ben duvardan duymadım.'},
 sert:{s:'Bana “erkek adam kıskanmaz” dedin. O günden beri ne hissetsem önce sana benziyor mu diye bakıyorum.',oz:'Yanlış söyledim. Kıskanmak ayıp değil.',roz:'Yıllarca ayıp sandım. Şimdi ne yapacağım ben o yılları?',an:'Güçlü olasın istedim.',ran:'Oldum. Bak, surun dibinde senin karşında duruyorum. Beğendin mi?'},
 emir:{s:'Sana mektup yazdım. “Ne yapayım” diye sordum. Altı satır yazmıştım, bir satır geldi. Emirdi. Selam bile yoktu.',oz:'Altı satırı da okudum. Cevabını hak etmiştin.',roz:'Okudun mu? Üçüncü satırda atımın öldüğünü yazmıştım. (Yüzüne baktı.) Okumuşsun. Anladım gözünden.',an:'Kâtip yazdı o satırı. Ben savaştaydım.',ran:'Kâtip. Ben o mektubu yastığımın altına koymuştum, senin elin diye.'},
 gizli:{s:'Arkamdan adam yolladın. Kapımda bir dilenci vardı, akçe verdim, üşümesin diye hırkamı verdim. Senin adamınmış.',oz:'Sana sormalıydım. Utandım sonradan.',roz:'Hırka onda kalsın. Ama bana bir daha gölge yollama, kendin gel.',an:'Senden değil, çevrendekilerden korktum.',ran:'Haklıydın bir bakıma. Çevremdekiler iyi adamlar değil. Ama onlar buradaydı {b}. Sen değildin.'},
 geri:{s:'Bir fısıltı duydun ve beni geri çağırdın. Üç gün at sürdüm. Yüzüme baktın, sormadın. Fısıltıya sordun, bana sormadın.',oz:'Önce sana sormalıydım.',roz:'Bir cümle. Bunu duymak için bir şehir mi ayaklandırmam gerekiyordu?',an:'Bir hükümdar fısıltıyı duymazdan gelemez.',ran:'Hükümdar gelemez. {B} gelir. Sen o gün hangisiydin, onu merak ettim hep.'},
 ates:{s:'Küçükken ateşler içinde yatmışım. Hekim çağırmamışsın. Dadım anlattı, bana değil, bir başkasına anlatırken duydum.',oz:'O geceyi ben de unutmadım. Yanlıştı.',roz:'Demek sen de unutmadın. Yalnız ben taşıyorum sanıyordum.',an:'Kocakarı da iyi bilirdi. Yaşadın, bak.',ran:'Yaşadım. Doğru. (Omzunu silkti.) Bundan sonrası da o hesap zaten.'},
 varis:{s:'{kyi} veliaht yapmışsın. Bana kimse haber vermedi. Pazarda, balıkçıdan duydum. Adam bana acıyarak baktı {b}. Balıkçı.',oz:'Benden duymalıydın. Bunun affı yok, ama özrü var.',roz:'Taht umurumda değil sandığın kadar. Balıkçının yüzü umurumda.',an:'Onu tahta, seni sahaya layık gördüm. İkisi de şeref.',ran:'Güzel laf. Balıkçıya da söyle, o da inansın.'},
 uzak:{s:'Yola bakan kuleye bir adam koydum. “{B}m gelirse boruyu çal” dedim. Adam boruyu bir kere çaldı, o da deneme içindi.',oz:'Geç kaldım. Ama bugün çalsın o boruyu.',roz:'(Kuleye baktı.) Yaşlandı o adam. Duysan... yine de güzel çalar.',an:'Bir ülke yönetiyorum, her yere yetişemiyorum.',ran:'Ben de bir şehir yönetiyorum. Sana her ay yazmaya yetiştim.'},
 dalkavuk:{s:'Buradakiler bana “sen ondan iyisin” diyor her gün. İnanmıyorum. Ama sen bir kere bile “iyisin” demedin, o yüzden dinliyorum onları.',oz:'İyisin. Bunu çok önce söylemeliydim.',roz:'(Uzun süre konuşmadı.) Bir daha söyleme şimdi. Adamlarım bakıyor.',an:'Söylemedim, çünkü şımarırsın sandım.',ran:'Şımarmadım, isyan ettim. Hangisi daha ucuzdu {b}?'}
};
var IYI={ates:['Ateşin vardı, üç gece başında durdum. Hatırlar mısın?','Hatırlıyorum. Alnımda soğuk bir bez vardı. Bezi değil, eli hatırlıyorum. (Yüzünü çevirdi.) Bunu niye şimdi söyledin?'],
 kilic:['Kılıcının kabzasına adını ben kazıttım.','Hâlâ belimde. (Kabzayı başparmağıyla yokladı.) Üç kere bileylettim, o harflere dokundurmadım.'],
 gun:['Bir gün baş başa dolaşmıştık. İlk kez gülmüştün.','O gün bir köpek peşimize takılmıştı. Sen ona benim adımı koymuştun. (Güldü, sonra güldüğüne kızdı.)'],
 sofra:['Yoldan döndüğün gece sofradan kimse kalkmamıştı.','Tuz bana kadar üç el değiştirdi o gece. Üçü de bizdendi. Böyle şeyler kalıyor insanda.'],
 arka:['İstediğin gün keseyi yolladım. Sormadan.','Yolladın. Garnizona “{b}m” diye anlattım bunu. Hepsine. Şimdi yüzlerine bakamıyorum.'],
 emanet:['Bu şehri sana ben emanet ettim. Kimseye vermemiştim.','O gün boyum uzamış gibi gelmişti. Kapıdan geçerken başımı eğmiştim, çarpmayayım diye.']};
var yaz=function(ad,k){var c=cocuk(ad);if(c){c.kn=c.kn||[];if(c.kn.indexOf(k)<0)c.kn.push(k);}},yazI=function(ad,k){var c=cocuk(ad);if(c){c.iy=c.iy||[];if(c.iy.indexOf(k)<0)c.iy.push(k);}};
/* ev hikâyelerindeki cevapları deftere işle */
var DEF={h_istek:function(k,v){if(k==='bekle')yaz(v.c,'erken');else if(k==='sancak')yazI(v.c,'emanet');},h_donus:function(k,v){if(k==='sert')yaz(v.c,'daha');if(k==='sar')yazI(v.c,'sofra');},
 h_kardes:function(k,v){if(k==='buyuk'){yaz(v.d,'kilic');var d=cocuk(v.d);if(d)d.kk=v.c;}},h_kin:function(k,v){if(k==='sert')yaz(v.c,'sert');if(k==='kilic')yazI(v.c,'kilic');if(k==='sar')yazI(v.c,'gun');},
 h_sancak:function(k,v){if(k==='2')yaz(v.c,'emir');if(k==='1')yazI(v.c,'arka');},h_fisilti:function(k,v){if(k==='cagir')yaz(v.c,'geri');if(k==='ara'&&bec('izsurme')<100)yaz(v.c,'gizli');},
 h_hasta:function(k,v){if(k==='koca')yaz(v.c,'ates');if(k==='hek'||(k==='ben'&&bec('hekimlik')>=60))yazI(v.c,'ates');}};
Object.keys(DEF).forEach(function(id){var e=H5.BY[id];if(!e)return;var f=e.sec;e.sec=function(k,v){try{DEF[id](k,v);}catch(x){}return f.apply(this,arguments);};});
/* isyan sürerken aynı oğulla eski sancak mektupları gelmez */
['h_sancak','h_fisilti'].forEach(function(id){var e=H5.BY[id];if(!e)return;var f=e.sart;e.sart=function(v){return !(S.is70&&S.is70.c===v.c)&&(!f||f(v));};});
function baskaVaris(c){var v=null;try{v=krl().varis;}catch(e){}return v&&v!==c.ad&&cocuk(v)?v:null;}
function dertler(c,v){var L=(c.kn||[]).slice(),V=baskaVaris(c);if(V){L.unshift('varis');v.k=V;}else v.k=c.kk||((S.cocuklar||[]).find(function(x){return x!==c&&!x.torun;})||{}).ad;if(!v.k)L=L.filter(function(x){return x!=='kilic';});if(L.indexOf('uzak')<0)L.push('uzak');if(L.length<3)L.push('dalkavuk');return L.slice(0,3);}

/* ================= YÜZLEŞME (i_yuz, i_kapi, i_yuru ortak) ================= */
function sor(v,on){var c=cocuk(v.c),k=v.q[0],K=KIN[k],w=Object.assign({},v),iy=(c.iy||[]).filter(function(x){return IYI[x]&&(v.ki||[]).indexOf(x)<0;})[0];
  var kk=k==='kilic'&&c.kk?c.kk:v.k;w.k=kk;w.c=v.c;
  var s=T(K.s.replace('{kyi}',ek(kk||'Kardeşim','yi')),w);
  var L=[['💬 '+K.oz,'d_oz'],['💬 '+K.an+' (hitabet '+HIT+' ister)','d_an'],['🧊 Hesabı ben sorarım, sen değil.','d_se']];if(iy)L.splice(2,0,['🌙 '+IYI[iy][0],'d_iy_'+iy]);
  return {devam:{ad:v.c,kim:'Oğlun',p:cP(c,v.p<0?'kizgin':'notr'),anlat:T(on,w),soz:s,sec:secT(L,w)}};}
function basla(v,on){var c=cocuk(v.c);v.q=dertler(c,v);v.p=v.p||0;v.ki=[];return sor(v,on);}
var SERT=['Çenesi kilitlendi. Arkasındaki adamlardan biri elini kabzaya götürdü.','Başını yavaşça salladı, beklediği cevabı almış gibi.','Bir adım geri attı. O bir adım, bir günlük yol kadardı.'];
function cevap(k,v){var K=KIN[v.q[0]],m;
  if(k==='d_oz'){v.p+=9;m=T(K.roz,v);}
  else if(k==='d_an'){if(bec('hitabet')>=HIT){v.p+=12;m=T(K.ran,v);}else{v.p-=2;m='Cümlen ortasında dağıldı. Bahane gibi duyuldu, kendin de duydun.';}try{kazan('hitabet',3);}catch(e){}}
  else if(k==='d_se'){v.p-=12;m=SERT[(v.q.length+(v.p<0?1:0))%3];}
  else{var iy=k.slice(5);v.p+=14;v.ki.push(iy);m=T(IYI[iy][1],v);}
  v.q.shift();if(k!=='d_se'&&!/^Cümlen/.test(m))m='“'+m+'”';
  if(v.q.length)return sor(v,m);
  return {devam:{ad:v.c,kim:'Oğlun',p:cP(cocuk(v.c),v.p<0?'kizgin':'notr'),anlat:m,soz:T(v.p>=15?'Bunları bir mektuba yazmıştım. Yollamadım. Yüzüme söylemen gerekiyormuş. Peki şimdi ne istiyorsun benden, {b}?':v.p>=0?'Söyledim işte. İçimde duruyordu. Şimdi sen söyle, buraya ne istemeye geldin?':'Yıllardır bu konuşmayı kafamda yapıyordum. Kafamdaki sen daha iyiydin. Ne istiyorsun?',v),
    sec:secT([['🏰 Hiçbir şey. Sancağın senin. Seni görmeye geldim.','f_gor'],['🏠 Eve dön. Sofrada hâlâ senin tabağın duruyor.','f_ev'],['🗡 Kılıcını teslim et.','f_tes']],v)}};}
function karar(k,v){var c=cocuk(v.c),I=S.is70;v.p+=k==='f_gor'?10:k==='f_ev'?6:-8;return bag(c)+v.p>=(I&&I.a==='asi'?EV_ASI:EV_ES);}

/* ================= DURUM ================= */
function asiOl(I){var c=cocuk(I.c),M=S.mulk&&S.mulk[I.s];if(!c||!M)return false;
  I.a='asi';I.g=S.gun;I.eski=M.eski;I.sayi=Math.min(600,Math.max(60+Math.round((M.garnizon||0)*.8)+(c.puan||0)*20,Math.round(orduSay()*.5)));
  I.mulk=JSON.parse(JSON.stringify(Object.assign({},M,{vali:null,kusat:null})));c.lvl=M.vali&&M.vali.lvl||c.lvl||1;c.asi=1;
  S.sahip=S.sahip||{};S.sahip[I.s]=M.eski;delete S.mulk[I.s];S.lordAd=S.lordAd||{};S.lordAd[I.s]=c.ad;S.unvanAd=S.unvanAd||{};S.unvanAd[I.s]='Bey';lordUygula();
  var m='🔥 '+T('{c} sana başkaldırdı. {s} artık onun bayrağı altında; yanında '+I.sayi+' asker var.',{c:I.c,s:I.s});gunlukYaz(m);try{akisEkle(m,'oyuncu');}catch(e){}return true;}
/* şehir geri gelir; vali: oğul yine sancakta mı */
function geriAl(I,vali){var c=cocuk(I.c),M;S.mulk=S.mulk||{};
  if(S.mulk[I.s]&&sahipOf(I.s)==='oyuncu')M=S.mulk[I.s];else if(I.mulk){M=S.mulk[I.s]=I.mulk;M.garnizon=Math.max(20,Math.round((M.garnizon||30)*(I.kan?.5:.9)));M.huzur=cl((M.huzur||50)-(I.kan?15:5),20,100);S.sahip[I.s]='oyuncu';}
  if(S.lordAd)delete S.lordAd[I.s];if(S.unvanAd)delete S.unvanAd[I.s];
  if(c){delete c.asi;if(vali&&M&&!M.vali)M.vali={ad:c.ad,uzm:c.uzm||'siyaset',ucret:0,cocuk:true,cins:c.cins,dogum:c.dogum,lvl:c.lvl||1,xp:0};}lordUygula();}
function bitir(c,son){if(c){c.is=son;c.kn=[];}S.is70son=S.gun;S.is70=null;}
var sonra=function(id,g,v){H().kuy.push({id:id,gun:S.gun+g,v:v});};
function savas(v){var I=S.is70;I.bk=S.gun+3;I.kan=1;savasBaslat({ad:T('{cin} askerleri',v),sayi:I.sayi});if(S.savas)S.savas.is70=1;S.olay161=null;return {cik:true};}
function duello(v){var c=cocuk(v.c),I=S.is70;I.bk=S.gun+3;return {kavga:{ad:v.c,hasar:8+Math.min(4,c.puan||0),can:90+10*Math.min(4,c.puan||0),ek:1,sonra:'is70',v:{c:v.c,s:v.s}}};}
var CIK=function(v){var n=S.is70.sayi,a=orduSay();return [['⚔ Savaş (sende '+a+', onda '+n+')','savas',a<10?'en az 10 asker gerek':''],['🗡 “Askerleri karıştırma. Sen ve ben.”','duello'],[v.y?'🛡 Surun arkasında kal':'🐎 Bugün değil. Dön.','don']];};
var yuzMu=function(v){return !!(S.is70&&S.is70.c===v.c&&cocuk(v.c));};

/* ================= SAHNELER ================= */
var E0=function(o){o.essiz=1;o.zincir=1;o.baslik='Evladın';EV(o);};
/* 1) mektup soğur */
E0({id:'i_soguk',sahne:'divan',sart:yuzMu,
 kur:function(v){var c=cocuk(v.c);return KU(v,'{s} sancağında','{sden} aylık hesap geldi. Rakamlar tam, mühür yerinde. Eskiden kâğıdın kenarına bir at resmi çizerdi, bu sefer kenar boş.','Vergi toplandı. Nöbetler tutuluyor. Başka arz edecek bir şey yoktur.',[['✉ “At nerede?” diye yaz','at'],['🎁 Atıyla ilgili bir hediye yolla (120 akçe)','hed',par(120)],['📜 Hesabı dosyala','gec']]);},
 sec:function(k,v){var c=cocuk(v.c);S.is70.b1=k;
  if(k==='at'){sonra('i_at',9,{c:v.c,s:v.s});return SN(v,'Tek satır yazdın: “Kenarda at yok. At nerede?” Kâtip mührü basarken sana baktı, bir şey sormadı.','(Cevap yolda.)',B(v,8));}
  if(k==='hed')return SN(v,'Gümüş işlemeli bir dizgin yolladın. On gün sonra bir kâğıt geldi: hediye defterine kayıt edilmiş, sıra numarası yirmi iki.','Dizgin teslim alınmıştır. At geçen kış öldüğünden depoya kaldırılmıştır.',et({para:-120,bag:3},{c:v.c}));
  return SN(v,'Hesabı ötekilerin üstüne koydun. Kâtip kapıdan çıkarken durdu.','(Kâtip) Bir şey söyleyecektim beyim. Neyse. Kenarı boş diyecektim.',B(v,-6));}});
E0({id:'i_at',sahne:'divan',sart:yuzMu,
 kur:function(v){return KU(v,'{s} sancağında','Cevap üç gün erken geldi. Ulak “durmadan sür” diye tembih almış. Kâğıt bir kere buruşturulup düzeltilmiş.','At öldü {b}. Kışın. Sana yazmıştım, belki görmemişsindir. Kenara çizecek bir şey bulamadım o yüzden.',[['🐎 Kendi atının yavrusunu yolla','yavru'],['✉ “Üzüldüm. Anlat nasıl oldu.”','anlat'],['📜 “Yenisini alırsın” yaz','yeni']]);},
 sec:function(k,v){return k==='yavru'?SN(v,'Tayın boynuna bir kâğıt bağladın: “Bunun da adını sen koy.” İki hafta sonra gelen hesabın kenarında, acemi bir tay vardı.','(Tayın altında küçücük harflerle: “Adı Kenar.”)',B(v,16),'mutlu'):k==='anlat'?SN(v,'Dört sayfa geldi. Üçü attı, dördüncüsü attan başka her şeydi.','Kimse sormamıştı. Teşekkür ederim. Bunu yazarken gece olmuş.',B(v,12),'mutlu'):SN(v,'Bir sonraki hesapta kenarlar yine boştu. Bu sefer kâğıt da küçüktü.','Emredersiniz.',B(v,-10),'kizgin');}});
/* 2) asker topluyor: yoldaş haber verir */
E0({id:'i_asker',sahne:'divan',sart:yuzMu,
 kur:function(v){var y=yoldas(),k=kardes(v.c),g=Math.max(1,(S.is70.bit||S.gun)-S.gun);v.kr=k?k.ad:null;v.yo=y?y.ad:null;
  return {ad:y?y.ad:'Yaşlı kâtip',kim:y?'Yoldaşın':'Divandan',p:y?{tip:y.cins==='k'?'kiz':'delikanli',yas:34,kul:(S.civ&&S.civ.k)||'osm',seed:'y'+y.ad,ruh:'notr',duz:1}:{tip:'tuccar',yas:62,kul:SEHIR_KULTUR(S.sehir),seed:'yasli-katip',ruh:'notr',duz:1},
   anlat:T('Kapıyı kendi kapattı, sonra bir daha yokladı. Söyleyeceği şeyi yolda çok denemiş, belli.',v),soz:T('Bunu benden duymanı istemezdim. {sden} geçtim. {c} asker topluyor. Demirciler gece de çalışıyor. “Sınır için” diyorlar, ama sınır öbür tarafta.',v),
   sec:secT([['🐎 Yanına kendim gideceğim. ('+g+' gün var)','git'],k?['🧒 '+T('{kye}',{k:k.ad})+' söyle, araya girsin','kardes']:['✉ Kendi elinle uzun bir mektup yaz','yaz'],['✂ Akçesini ve erzakını kes','kes'],['🤷 Oğlum bana kılıç çekmez.','bos']],v)};},
 sec:function(k,v){var I=S.is70;I.haber=1;
  if(k==='git')return {anlat:T('Haritaya baktın. {s} hiç bu kadar uzak durmamıştı.',v),soz:T('Ordunu alma yanına. Ya da al. Bilemedim. Ama git. Bu iş mektupla olmaz.',v),chg:[['📍 '+sAd(v.s)+' seni bekliyor',true]]};
  if(k==='kardes'){var d=cocuk(v.kr);sonra('i_araci',8,{c:v.c,s:v.s,k:v.kr});return {ad:v.kr,kim:'Evladın',p:Object.assign(cP(d),{tip:d.cins==='k'?'kiz':'delikanli'}),anlat:T('Çağırdın. Lafı uzatmana gerek kalmadı, yarısını zaten biliyordu.',{c:v.c,s:v.s}),soz:T('Bana da yazmıştı. “Sen hiç merak etmiyor musun” diye. Neyi, demedi. Giderim. Ama senin adına konuşmam {b}, kendi adıma konuşurum.',v),chg:[]};}
  if(k==='yaz'){var iyi=bec('hitabet')>=HIT;try{kazan('hitabet',4);}catch(e){}return {anlat:iyi?'Üç kâğıt yırttın. Dördüncüsüne emir de öğüt de yazmadın, yalnız çocukken yaptığı bir yaramazlığı yazdın.':'Mektup sayfalar tuttu, ama söyleyeceğin şey hiçbirinde yoktu.',soz:iyi?'Bunu okuyunca bir gece daha düşünür. Bir gece çok şeydir.':'Güzel yazı. Yine de gitsen iyi olur.',chg:B(v,iyi?12:3)};}
  if(k==='kes'){var M=S.mulk[v.s];if(M)M.garnizon=Math.max(10,Math.round(M.garnizon*.7));I.bit-=10;return {anlat:T('Kervan yarı yoldan döndü. {sde} iki bölük dağıldı, kalanlar daha sıkı kenetlendi.',v),soz:'Azaldılar. Ama artık sınır için demiyorlar.',chg:B(v,-15).concat([['🛡 Garnizonu azaldı',true],['⏳ İsyan 10 gün yaklaştı',false]])};}
  return {anlat:'Kapıya kadar gitti, eli kolda kaldı.',soz:'Benim babam da ağabeyim için öyle demişti. Bir şey demiyorum.',chg:[]};}});
function kardes(ad){return (S.cocuklar||[]).filter(function(c){return c.ad!==ad&&!c.torun&&!c.asi&&!c.surg&&yil(c.dogum)>=16&&bag(c)>=50;})[0];}
E0({id:'i_araci',sahne:'divan',sart:function(v){return yuzMu(v)&&S.is70.a!=='asi'&&!!cocuk(v.k);},
 kur:function(v){var d=cocuk(v.k);return {ad:v.k,kim:'Evladın',p:Object.assign(cP(d),{tip:d.cins==='k'?'kiz':'delikanli'}),anlat:T('{k} {sden} döndü. Çizmeleri çamur, yanağında kuruyup kalmış bir şey var, silmemiş.',v),soz:T('Bir gece konuştuk. Yarısında bağırdı, yarısında çocukluğumuzu anlattı. Dalı kırdığımız dut ağacını hatırlıyor musun? O ben değildim, oydu. Yirmi yıldır saklamışım, bana kızdı bunun için.',v),
  sec:secT([['Beni soruyor mu?','sor'],['Askerleri dağıtacak mı?','ask']],v)};},
 sec:function(k,v){return {ad:v.k,anlat:k==='sor'?'Cevap vermeden önce pencereye baktı.':'Başını iki yana salladı.',soz:T(k==='sor'?'“{B}m iyi mi” demedi. “Dizi hâlâ ağrıyor mu” dedi. Bence bu daha iyi bir soru.':'Hemen değil. Etrafındakilerin yüzüne bakıyor konuşurken. Ama sen gidersen kapıyı kendi açar, bunu biliyorum.',v),chg:B(v,k==='sor'?14:10)};}});
/* 3) isyandan önce yüzleşme */
E0({id:'i_yuz',sahne:'divan',sart:function(v){return yuzMu(v)&&S.is70.a!=='asi'&&S.sehir===v.s;},
 kur:function(v){return KU(v,'Oğlun · {s}','Kapıda seni nöbetçi durdurdu, sonra yüzünü tanıdı ve kenara çekildi. Avluda tahta hedefler, yeni dövülmüş mızraklar var. {c} salonun ortasında ayakta bekliyordu, oturacak bir yer göstermedi.','Haber vermeden geldin. Haber verseydin hazırlanırdım. Neye hazırlanırdım, onu da bilmiyorum.',[['🪑 Otur. Sana kızmaya gelmedim.','otur'],['⚔ Avludaki mızraklar kimin için?','mizrak'],['🚪 Yalnız konuşalım. Adamların çıksın.','yalniz']]);},
 sec:function(k,v){var c=cocuk(v.c),I=S.is70;
  if(k==='otur'){v.p=4;return basla(v,'Oturmadı, ama sırtını duvara dayadı. Bu da bir şeydi.');}
  if(k==='mizrak'){v.p=-4;return basla(v,'“Bilmem. Belki sınır için, belki sofrada yer açılsın diye.” Güldü, ama gözleri gülmedi.');}
  if(k==='yalniz'){v.p=2;return basla(v,'Adamlar birbirine baktı. En yaşlısı “beyim” diye söze başladı, {c} elini kaldırdı. Çıktılar. Salon birden çok büyüdü.');}
  if(/^d_/.test(k))return cevap(k,v);
  if(karar(k,v)){var ev=k==='f_ev';bitir(c,'baris');if(ev&&S.mulk[v.s]){c.lvl=(S.mulk[v.s].vali||{}).lvl||c.lvl;S.mulk[v.s].vali=null;lordUygula();}c.bag=Math.max(75,bag(c));c.gz=S.gun;sonra('i_vefa',90,{c:v.c,s:v.s,ev:ev?1:0});gunlukYaz(T('{cin} toplamaya başladığı ordu dağıldı. Kimse kimseye kılıç çekmedi.',v));
   return SN(v,ev?'O gece demirciler sustu. Sabah iki at eyerlendi, aynı kapıdan yan yana çıktınız.':'O gece demirciler sustu. Kulede biri, yıllardır ilk kez, boruyu çaldı. Çok kötü çaldı.',ev?'Yolda konuşmasak olur mu? Yan yana gidelim, yeter.':'Duydun mu? Geldiğini haber veriyor. Geç kaldı biraz. İkiniz de geç kaldınız.',[['🕊 İsyan çıkmadan bitti',true],['🧒 '+v.c+' bağlılık '+c.bag,true],['⭐ Nam +20',true]].concat((itibarEkle(20),[])),'mutlu');}
  I.yz=1;I.bit=S.gun+8;return SN(v,'Kapıya kadar seninle yürüdü. Avludaki mızraklara bakmadın, o senin bakmadığına baktı.','Yolun açık olsun {b}. Bu gece seni tutmam. Bir dahaki gelişinde kapıyı kim açar, onu bilmiyorum.',B(v,v.p<0?-6:3).concat([['⏳ Oğlun kararını verdi',false]]),'kizgin');}});
/* 4) isyan */
E0({id:'i_isyan',sahne:'divan',sart:function(v){return yuzMu(v);},
 kur:function(v){v.n=S.is70.sayi;return {ad:'Nefes nefese ulak',kim:T('{sden} geliyor',v),p:{tip:'delikanli',yas:24,kul:SEHIR_KULTUR(v.s),seed:'isyan-ulak',ruh:'korkmus',duz:1},anlat:'Ulak atından inmedi, düştü. Elinde senin bayrağın var, katlanmış, özenle.',soz:T('Bunu yolladı. “Yere değdirme” dedi. {sde} artık kendi bayrağı var beyim. {n} asker yemin etti. Ben etmedim, beni o yüzden yolladı.',v),
  sec:secT([['🏳 Bayrağı al, sandığa koy.','sandik'],['🔥 Bayrağı yere at.','yere'],['Ne dedi giderken? Tam sözünü söyle.','soz']],v)};},
 sec:function(k,v){var an=anne(v.c);if(an)sonra('i_ana',2,{c:v.c,s:v.s,a:an.id,an:an.ad});
  if(k==='soz')return {anlat:'Ulak yutkundu, gözünü yere dikti.',soz:T('“Ona söyle, kapı kilitli değil” dedi. Sonra “söyleme” dedi. Sonra yine “söyle” dedi.',v),chg:[['📍 '+sAd(v.s)+' surlarında konuşabilirsin',true]]};
  if(k==='yere')return {anlat:'Kimse eğilip almadı. Akşama kadar orada durdu, sonra bir hizmetçi ağlayarak kaldırdı.',soz:'Bunu sorarsa... ona ne diyeyim beyim?',chg:B(v,-8)};
  return {anlat:'Sandığın kapağı kapanınca oda daha sessiz oldu. Üstünde onun çocukken kazıdığı bir çizgi var.',soz:'Değdirmedim beyim. Yere hiç değdirmedim.',chg:B(v,5)};}});
function anne(ad){var c=cocuk(ad),L=[];if(S.cins==='kadin')return null;try{L=window.__a52.esler().map(function(e){return e.k;});}catch(e){}return c&&c.anne?L.find(function(k){return k.ad===c.anne;}):null;}
E0({id:'i_ana',sahne:'ev',sart:function(v){return yuzMu(v)&&S.is70.a==='asi'&&!!(S.kisiler||[]).find(function(k){return k.id===v.a;});},
 kur:function(v){var k=S.kisiler.find(function(x){return x.id===v.a;});return {ad:k.ad,kim:T('Eşin · {cin} anası',v),p:{tip:'dul',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'korkmus',duz:1},anlat:'Gece yarısı uyanık buldun onu. Dizinde küçük bir gömlek, bir çocuğun gömleği. Dikilecek yeri yok, yine de dikiyor.',soz:'Bana hangisini seçtiğimi sorma. İkiniz de aynı inatsınız, ikinizi de ben doyurdum. Yalnız şunu söyle: oraya baba olarak mı gidiyorsun, ordu olarak mı?',
  sec:[['🕊 Kılıcımı surun dibinde bırakırım. Söz.','soz'],['⚔ Bir şehir kaybettim. Ordumla gideceğim.','ordu'],['Bilmiyorum.','bil']]};},
 sec:function(k,v){var K=S.kisiler.find(function(x){return x.id===v.a;}),g=function(n){K.gonul=cl(K.gonul+n,0,100);return [['💗 '+K.ad+' '+(n>0?'+':'−')+Math.abs(n),n>0]];};
  if(k==='soz'){S.is70.soz=1;return {ruh:'mutlu',anlat:'İğneyi kumaşa batırdı ve bıraktı. Gömleği katlayıp sana verdi.',soz:'Bunu da götür. Bir şey deme verirken. Tanır o.',chg:g(12).concat([['🧵 Küçük gömlek yanında',true]])};}
  if(k==='ordu')return {ruh:'kizgin',anlat:'Başını salladı, dikmeye devam etti. İplik bitmişti, fark etmedi.',soz:'O zaman ikinizi birden beklerim kapıda. Biriniz gelir belki.',chg:g(-12)};
  return {anlat:'Uzun zaman sonra ilk kez elini tuttu.',soz:'Bu, bütün gece duyduğum en doğru söz.',chg:g(5)};}});
/* 5) surların önü / üstüne yürüyüş */
var KAPI=function(id,on,soz,y){E0({id:id,sahne:y?'cadir':'divan',sart:function(v){return yuzMu(v)&&S.is70.a==='asi'&&(y||S.sehir===v.s);},
 kur:function(v){v.y=y;var L=[];if(!S.is70.knt)L.push(['💬 Atından in, konuş.','kon']);if(S.is70.soz&&!S.is70.gom)L.push(['🧵 (Küçük gömleği uzat.)','gom']);return KU(v,'Oğlun · '+(y?'Ordusunun önünde':'Surun üstünde'),on,soz,L.concat(CIK(v)),'kizgin');},
 sec:function(k,v){var I=S.is70,c=cocuk(v.c);
  if(k==='savas')return savas(v);if(k==='duello')return duello(v);
  if(k==='don'){if(y){I.yur=1;var M=S.sehir;try{halkGonulEkle(M,-6);}catch(e){}return SN(v,'Üç gün beklediler. Dördüncü sabah ateş yerleri soğuktu. Duvara bir ok saplanmıştı, ucunda bir kâğıt.','(Kâğıtta tek satır: “Kapıyı çaldım. Evde yoktun.”)',B(v,-8).concat([['👥 Halkın gönlü −6',false]]),'kizgin');}
   I.bk=S.gun+4;return SN(v,'Atını çevirdin. Surdan kimse bağırmadı, ok da atmadı.','(Arkandan, alçak sesle) Dizini üşütme.',[]);}
  if(k==='gom'){I.gom=1;I.knt=1;v.p=22;return basla(v,'Gömleği eline aldı. Kolunu ölçtü, bileğine bile gelmiyor. Uzun süre katlayamadı, elleri becermedi.');}
  if(k==='kon'){I.knt=1;v.p=0;return basla(v,y?'Atını senden on adım uzakta durdurdu. İki ordu nefesini tuttu.':'Kapının küçük kanadı açıldı. Yalnız çıktı, zırhının bir kayışı ters bağlanmış, telaştan.');}
  if(/^d_/.test(k))return cevap(k,v);
  if(karar(k,v)){I.kan=0;var ev=k==='f_ev';geriAl(I,!ev);bitir(c,'baris');c.bag=Math.max(70,bag(c));c.gz=S.gun;sonra('i_vefa',90,{c:v.c,s:v.s,ev:ev?1:0});itibarEkle(30);gunlukYaz(T('{c} bayrağını indirdi. {s} yeniden senin, bir damla kan dökülmedi.',v));
   return SN(v,'Kendi bayrağını kendi indirdi. Seninkini istedi. Sandıktan getirttin; katlandığı gibi duruyordu.',ev?'Eve mi gidiyoruz? Evdekilere ne diyeceğim ben şimdi?':'Yere değdirmedim, biliyorsun değil mi? Ulağa sıkı sıkı tembih ettim.',[['🏰 '+sAd(v.s)+' yeniden senin',true],['🧒 '+v.c+' bağlılık '+c.bag,true],['⭐ Nam +30',true]],'mutlu');}
  if(y)I.yur=1;return DV(v,'Sesi bir an yumuşadı. Sonra arkasındaki yüzlere baktı, bütün o yemin etmiş yüzlere.','Geç {b}. Biraz geç. Bunlar benim için evlerini bıraktı, onlara “vazgeçtim” diyemem.',CIK(v),'kizgin');}});};
KAPI('i_kapi','{s} kapısı kapalı. Surun üstünde senin eski bayrak direğin, üstünde yabancı bir renk. {c} mazgalların arasından sana bakıyor, okçularına elini indirmelerini işaret etti.','O kapıdan çocukken senin omzunda girmiştim. Şimdi sen aşağıdasın. Tuhaf bir şey bu {b}. Hoşuma gider sanmıştım.',0);
KAPI('i_yuru','Sabah sisi kalkınca şehrin önünde bir ordu gördünüz. Düzgün dizilmişler, senin öğrettiğin gibi. En öndeki atlı miğferini çıkardı.','Kırk beş gün bekledim. “Gelir” dediler, “gelmez” dediler, ben ikisine de para yatırdım. Gelmedin. Ben geldim.',1);
/* 6) zafer: hüküm */
E0({id:'i_hukum',sahne:'cadir',sart:yuzMu,
 kur:function(v){var d=S.is70.sn==='dz';return KU(v,'Oğlun · Karşında diz çökmüş',d?'Kılıcı uzağa düştü. Elini uzatsa yetişirdi, uzatmadı. İki tarafın askerleri de tek ses çıkarmıyor.':'Toz inince onu buldular. Kaçabilirmiş, atı sağlammış. Kaçmamış, düşen adamlarının başında oturuyormuş. Önüne getirip bıraktılar.',d?'Sol ayağını hâlâ geride unutuyorsun {b}. Görmüştüm. Vuramadım. ... Hükmün ne?':'Bunların adlarını yazdır. Hepsinin. Benimkini en sona yazdır. Hükmün ne?',[['🤝 Kalk. Oğlumsun.','af'],['🌫 Git. Seni bir daha görmek istemiyorum.','sur'],['👑 Yoruldum. Taht senin olsun.','taht',yil(cocuk(v.c).dogum)<18?'18 yaşını beklemeli':'']]);},
 sec:function(k,v){var I=S.is70,c=cocuk(v.c);
  if(k==='af')return DV(v,'Askerlerinden bazıları başını çevirdi. Bazıları miğferini çıkardı. Kalkmadı, kalkmayı unutmuş gibi.','Böyle mi? Bu kadar mı? Ben buraya cevap hazırlamıştım, birine cevap, ama buna değil.',[['🏰 Şehrine dön. Bozduğunu sen düzelt.','af_s'],['🏠 Bir süre evde dur. Yanımda.','af_e']]);
  if(k==='af_s'||k==='af_e'){var ev=k==='af_e';geriAl(I,!ev);bitir(c,'af');c.bag=72;c.gz=S.gun;sonra('i_vefa',90,{c:v.c,s:v.s,ev:ev?1:0});itibarEkle(25);gunlukYaz(T('{cyi} affettin. {s} yeniden senin.',v));
   return SN(v,ev?'Akşam sofrada kimse konuşmadı. Sonra biri tuzu istedi, tuz elden ele geçti, sana kadar geldi.':'Yola çıkmadan düşenlerin listesini istedi. Her birinin evine kendisi gidecekmiş.',ev?'Yerim aynı yer. Kimse oturmamış. ... Tozunu almışlar bir de.':'Beni affettiğini onlara söylemeyeceğim. Onlar affederse söylerim.',[['🏰 '+sAd(v.s)+' yeniden senin',true],['🧒 '+v.c+' bağlılık 72',true],['⭐ Nam +25',true]],'mutlu');}
  if(k==='sur'){geriAl(I,false);bitir(c,'sur');c.bag=cl(bag(c)-15,5,40);c.surg=S.gun+400;try{if(krl().varis===c.ad){krl().varis=null;}}catch(e){}try{korkuEkle(6);}catch(e){}gunlukYaz(T('{cyi} sürgüne yolladın.',v));
   return SN(v,'Bir at, bir kırba su verdiler. Tepeye varınca durdu. Dönüp bakacak sandın, eyeri sıkıyormuş.','Kılıcımı bırakıyorum. Senin yaptırdığın değil zaten, onu çok önce sakladım. Yerini söylemem.',[['🏰 '+sAd(v.s)+' yeniden senin',true],['😨 Korku +6',false],['🌫 '+v.c+' sürgünde',false]],'kizgin');}
  if(k==='taht')return DV(v,'Önce kimse anlamadı. Mührünü parmağından çıkardın. Yıllardır çıkmamış, altında beyaz bir iz kalmış.','Dalga geçiyorsun. ... Geçmiyorsun. {B}, ben seninle dövüştüm. Az önce. Buna ödül verilmez.',[['👑 Ödül değil bu, yük. Al. (Oyuna '+v.c+' olarak devam edersin)','taht2'],['Dur. Önce kalk ayağa.','af']]);
  if(k==='taht2'){var eskiAd=S.ad,ey=yas(),ec=S.cins,ek0=(S.civ&&S.civ.k)||'osm';geriAl(I,false);bitir(c,'taht');try{krl().varis=c.ad;}catch(e){}var i=varisler().findIndex(function(x){return x.ad===c.ad;}),p=cP(c,'notr');
   varisSec(i);S.son=null;var t=/toprağa verildi/;S.gunluk=(S.gunluk||[]).filter(function(g){return !t.test(g.m);});S.akis=(S.akis||[]).filter(function(g){return !t.test(g.m);});
   var m='👑 '+eskiAd+' tahtı kendi eliyle oğluna bıraktı. Mühür artık senin parmağında, '+S.ad+'.';gunlukYaz(m);try{akisEkle(m,'oyuncu');}catch(e){}
   H().kuy.push({id:'i_baba',gun:S.gun+20,v:{ad:eskiAd,yas:ey,cn:ec,kul:ek0}});
   return {ad:eskiAd,kim:ec==='kadin'?'Anan':'Baban',p:{tip:ec==='kadin'?'dul':'lord',yas:ey,kul:ek0,seed:'eski'+eskiAd,duz:1},anlat:'Mühür parmağına bol geldi. Eski bey atının dizginini kendi tuttu, kimseye vermedi.',soz:'İçine biraz iplik sar, ben de öyle yapmıştım. Yarın sabah erken kalk. İlk gün herkes geç kalkar, herkes de bunu hatırlar.',chg:[['👑 Artık '+S.ad+' olarak oynuyorsun',true]]};}
  return SN(v,'','(Sustu.)');}});
/* 7) yenilgi */
E0({id:'i_yenik',sahne:'cadir',sart:yuzMu,
 kur:function(v){var d=S.is70.sn==='dy';return KU(v,'Oğlun · Başında duruyor',d?'Gökyüzünü gördün, sonra onun yüzünü. Kılıcının ucu boğazındaydı. Titriyordu, ucu da titriyordu.':'Ordun dağılmıştı. Gözünü bir çadırda açtın, üstüne bir pelerin örtülmüş. Dikişinden tanıdın, evden gitmiş bir pelerin.',d?'Kalk. Kalk {b}, böyle durma. Herkes bakıyor, kalk.':'Uyuma. Hekim “uyumasın” dedi. Kimse sana dokunmadı, ben dokundurtmadım. Askerlerini de saldım, evlerine gitsinler.',[['🏰 '+T('{s} senin. Kazandın.',v),'ver'],['🤕 İyi dövüştün.','iyi'],['🔥 Bir daha geleceğim.','gel']]);},
 sec:function(k,v){var I=S.is70,c=cocuk(v.c);
  if(k==='iyi')return DV(v,'Ağzını açtı, bir şey diyemedi. Miğferini iki kere yere düşürdü, ikisinde de kendi aldı.','Bunu... bunu sahada mı söylüyorsun bana? Yirmi yıl evde söylemedin de.',[['🏰 Şehir senin. Hak ettin.','ver'],['🏠 Eve dönelim. İkimiz de.','ev',bag(c)+20>=EV_ES?'':'daha çok kırgın']]);
  if(k==='ev'){I.kan=1;geriAl(I,true);bitir(c,'af');c.bag=75;c.gz=S.gun;sonra('i_vefa',90,{c:v.c,s:v.s,ev:0});gunlukYaz(T('{c} seni yendi, sonra bayrağını kendi indirdi.',v));return SN(v,'Atına binmene o yardım etti. Kazanan tarafın askerleri kaybedenlere su taşıyordu.','Kimseye “yendim” demem. Sen de “bıraktım” deme. “Döndük” deriz.',[['🏰 '+sAd(v.s)+' yeniden senin',true],['🧒 '+v.c+' bağlılık 75',true]],'mutlu');}
  if(k==='gel'){I.bk=S.gun+20;I.knt=0;I.sn=null;I.yur=1;return SN(v,'Güldü mü, ağladı mı, tozdan seçemedin. Seni atına kendi bindirdi.','Biliyorum. Ben de olsam gelirdim. Bana benziyorsun {b}.',B(v,4).concat([['📍 '+sAd(v.s)+' 20 gün sonra yine açık',true]]));}
  /* şehri bırak: ayrı bey olur */
  c.asi='bey';c.is='bey';c.kn=[];bagla(c,20);S.lordIliski[v.s]=Math.max(50,(S.lordIliski||{})[v.s]||0);S.is70son=S.gun;S.is70=null;sonra('i_torun',300,{c:v.c,s:v.s});gunlukYaz(T('{syi} {cye} bıraktın. Artık kendi bayrağının beyi.',v));
  return SN(v,'Kılıcını kınına soktu, bu sefer bir kerede. Yanındakiler bağırmaya başladı, elini kaldırıp susturdu.','Bağırmayın. ... Yılda bir gelirim {b}. Ya da sen gelirsin. Kapıda beklemezsin, söz.',[['🏰 '+sAd(v.s)+' artık onun',false],['🤝 İlişki 50',true],['🧒 '+v.c+' bağlılık +20',true]]);}});
/* ================= AYLAR, YILLAR SONRA ================= */
E0({id:'i_vefa',sahne:'ev',sart:function(v){var c=cocuk(v.c);return !!c&&!c.asi&&!c.surg;},
 kur:function(v){return KU(v,'Oğlun',v.ev?'Gece ahırda ışık gördün. {c} genç bir seyise atın ayağını nasıl tutacağını gösteriyor. Seni fark etmedi.':'{c} habersiz geldi. Arkasında kırk atlı var, ama bu sefer kapıda dizilip senin emrini bekliyorlar.',v.ev?'(Seyise) Yok, yanlış değil. Az kaldı. Bak ben de ilkinde öyle tutmuştum. İyisin sen, devam et.':'O kış topladıklarımdan kalanlar. “Kime yemin ettik” diye sordular. “Aileye” dedim. Senin emrindeler.',v.ev?[['(Ses etmeden kapıyı kapat.)','sus'],['Bana da göster.','gos']]:[['Sen kumanda et onlara.','sen'],['Kabul. Sofraya gelin.','sof']]);},
 sec:function(k,v){if(!v.ev){var n=Math.min(40,Math.max(0,cap()-orduSay()));if(k==='sof'&&n)askerEkle('akinci',n);var M=S.mulk&&S.mulk[v.s];if((k==='sen'||!n)&&M)M.garnizon+=40;
   return SN(v,k==='sen'?'Kırk atlı aynı anda ona baktı. Bu sefer kimse kabzaya dokunmadı.':'Kırk kişiye tabak yetmedi. Kapakları ters çevirip tabak yaptılar.',k==='sen'?'Olur. Ama bir şey olursa boruyu çal. Bizim ihtiyarı da getirdim, sana öğretecek.':'Bizim kulede bir ihtiyar var, boruyu öğretmeye getirdim. Kulağını kapat.',B(v,10).concat([[k==='sof'&&n?'🐎 '+n+' akıncı ordunda':M?'🛡 '+sAd(v.s)+' garnizonu +40':'🐎 Kırk atlı oğlunun yanında kaldı',true]]),'mutlu');}
  return k==='sus'?SN(v,'Kapı gıcırdamadı. Avluda bir süre durdun. “İyisin sen” demişti, seyise. Bu kadar kolaymış demek.','(İçeriden) Kim var orada? ... Rüzgârmış.',B(v,6)):SN(v,'Atın ayağını sana uzattı. Yanlış tuttun, düzeltti, elini elinin üstüne koydu.','Az kaldı {b}. İyisin sen.',B(v,14),'mutlu');}});
E0({id:'i_surgun',sahne:'ev',sart:function(v){var c=cocuk(v.c);return !!(c&&c.surg);},
 kur:function(v){return KU(v,'Oğlun · Kapıda','Kapıyı çalan adamı nöbetçi dilenci sanmış. Sakalı uzamış, bir ayağını sürüyor. Koltuğunun altında beze sarılı uzun bir şey var.','İçeri girmem. Bunu getirdim yalnız. Sakladığım yerden aldım, paslanmamış. Çocukken verdiğin... Neyse. Bunu bırakıp gideceğim.',[['🤗 (Bir şey deme. Sarıl.)','sar'],['🚪 Girebilirsin. Konuşmayalım, ama gir.','gir'],['🧊 Bırak ve git.','git']]);},
 sec:function(k,v){var c=cocuk(v.c);delete c.surg;
  if(k==='git'){S.cocuklar=S.cocuklar.filter(function(x){return x!==c;});gunlukYaz(T('{c} geldi ve gitti. Bir daha haber alınmadı.',v));return {ad:v.c,kim:'Oğlun',p:cP(c),anlat:'Bezi eşiğe koydu. Yağmur başladı. Yolun dönemecinde bir an durdu, eyerini sıkmıyordu, atı yoktu.',soz:'(Başını salladı. Anladığını gösterir gibi.)',chg:[['🌫 '+v.c+' gitti',false]]};}
  c.is='dondu';c.gz=S.gun;c.bag=k==='sar'?78:58;gunlukYaz(T('{c} sürgünden döndü.',v));
  return k==='sar'?SN(v,'Önce kolları iki yanında kaldı. Sonra bez yere düştü, içindeki kılıç taşta çınladı, kimse eğilip almadı.','Islağım. Üstün kirlenecek {b}. Üstün...',[['🧒 '+v.c+' eve döndü, bağlılık 78',true]],'mutlu'):SN(v,'Ocağın en uzak köşesine oturdu. Gece yarısı bir tabak koydun önüne, sen de karşısına oturdun.','(Sabaha karşı) Tuz var mı?',[['🧒 '+v.c+' eve döndü, bağlılık 58',true]]);}});
E0({id:'i_torun',sahne:'divan',sart:function(v){var c=cocuk(v.c);return !!(c&&c.asi==='bey');},
 kur:function(v){var kz=S.cins==='kadin';return KU(v,'{s} beyi · Oğlun','{sden} mühürlü bir mektup geldi. Mühür onun, ama kâğıdın kenarında bir at resmi var. Yanında bir de tay.','Bir '+(kz?'kızım':'oğlum')+' oldu. Gözü sana benziyor diyorlar, ben inadı benziyor diyorum. Adını {ben} koydum. Kızma. Yer ayırdık, gelirsen.',[['🐎 Atımı hazırlayın.','git'],['🎁 Beşik yolla, içine de o eski bayrağı ser (150 akçe)','bes',par(150)],['📜 Mektubu katla.','kat']]);},
 sec:function(k,v){var c=cocuk(v.c),kz=S.cins==='kadin';
  if(k==='kat')return SN(v,'Katladın. Akşam açıp bir daha baktın. Tayın bacakları fazla uzundu, çocukken de öyle çizerdi.','(Mektubun altında küçücük bir satır: “Dizin nasıl?”)',[]);
  S.lordIliski[v.s]=cl(((S.lordIliski||{})[v.s]||0)+(k==='git'?35:25),-100,100);
  if(k==='git'&&!cocuk(S.ad))S.cocuklar.push({ad:S.ad,cins:kz?'k':'e',dogum:S.gun-120,torun:1,bag:70});
  return k==='git'?SN(v,'Kapıda beklemedin. Çocuk bir parmağını tuttu, bırakmadı, mührünün yerini. Boru bütün gün çaldı, hep aynı üç nota.','Tuttu mu? Ben de öyle tutarmışım. Anam söylerdi. Bak, bırakmıyor {b}. Bir yere gidemezsin artık.',B(v,25).concat([['👶 Torunun '+S.ad,true],['🤝 İlişki +35',true]]),'mutlu'):SN(v,'Beşik on günde vardı. Dönen ulak “bey beşiği kendi taşıdı” dedi, “üst kata kadar, kimseye vermedi.”','Bayrak altında uyuyor. Yere değmiyor, merak etme.',et({para:-150,bag:16},{c:v.c}).concat([['🤝 İlişki +25',true]]),'mutlu');}});
E0({id:'i_baba',sahne:'ev',sart:function(){return true;},
 kur:function(v){var an=v.cn==='kadin';return {ad:v.ad,kim:an?'Anan · Eski bey':'Baban · Eski bey',p:{tip:an?'dul':'lord',yas:v.yas,kul:v.kul,seed:'eski'+v.ad,duz:1},anlat:'Bahçede toprak eşelerken buldun onu. Kollarını sıvamış, bir fidanı üçüncü kez yanlış yere dikiyor.',soz:'Yirmi gün oldu, kimse bana bir şey sormadı. Önce kızdım. Dün baktım, öğlene kadar uyumuşum. Sen nasılsın? Uyuyor musun?',
  sec:[['Uyuyamıyorum.','uyku'],['Sana bir şey soracaktım.','sor'],['(Kürekle yardım et.)','kur']]};},
 sec:function(k,v){var m={uyku:['Fidanı bıraktı, elini omzuna koydu. Toprak izi kaldı orada.','Bir hile söyleyeyim. Gece aklına geleni yaz, “yarın” de, mumu üfle. Ben bunu on dokuz yılda buldum.'],sor:['Küreği yere sapladı, yüzü aydınlandı. Belli etmemeye çalıştı.','Sor! Yani... sor bakalım. Vaktim var mı bir düşüneyim. Var. Var, sor.'],kur:['İkiniz de fidan dikmeyi bilmiyordunuz. Akşama doğru biri geçti, uzun uzun baktı, bir şey demeden doğrusunu gösterip gitti.','Bu tutarsa dut olur. Dalını kırarsan bu sefer görürüm.']}[k];
  try{kazan(k==='sor'?'siyaset':k==='uyku'?'hekimlik':'zanaat',8);}catch(e){}S.can=cl((S.can==null?100:S.can)+10,5,100);return {ruh:'mutlu',anlat:m[0],soz:m[1],chg:[]};}});

/* ================= GÜN ================= */
function aday(){if(S.is70||S.gun-(S.is70son==null?-9999:S.is70son)<700)return null;return (S.cocuklar||[]).find(function(c){var s;if(c.cins==='k'||c.is||c.torun||c.asi||c.surg||yil(c.dogum)<18||!(s=sancak(c.ad))||S.gun-(c.sg||S.gun)<45)return false;return bag(c)-(c.kn||[]).length*4-(baskaVaris(c)?12:0)<=42;});}
function kur(c){var s=sancak(c.ad);if(!s)return null;return S.is70={c:c.ad,s:s,a:'soguk',g:S.gun};}
function gun(){if(S.rp229z&&!S.rp229serbest)return;var h=H(),I=S.is70;
  (S.cocuklar||[]).forEach(function(c){var s=sancak(c.ad);if(!s){if(!c.asi)c.sg=null;}else{if(c.sg==null)c.sg=c.gz=S.gun;
     if(S.sehir===s&&!S.aktif){if(S.gun-(c.gz||0)>25)bagla(c,5);c.gz=S.gun;}/* yanına gitmek bağlılığı artırır, aylarca gitmemek azaltır */
     else if(S.gun-c.gz>60&&(S.gun-c.gz)%20===0&&bag(c)>30)bagla(c,-2);}
   if(c.surg&&S.gun>=c.surg&&!h.kuy.some(function(q){return q.id==='i_surgun';})&&!(h.bek&&h.bek.id==='i_surgun'))h.kuy.push({id:'i_surgun',gun:S.gun,v:{c:c.ad}});});
  if(!I){if(S.gun%5===0&&!h.bek){var c=aday();if(c&&kur(c))h.bek={id:'i_soguk',v:{c:S.is70.c,s:S.is70.s}};}return;}
  var c2=cocuk(I.c),v={c:I.c,s:I.s};if(!c2){S.is70son=S.gun;S.is70=null;return;}
  if(I.a!=='asi'&&sancak(I.c)!==I.s){bagla(c2,-6);bitir(c2,'cagrildi');return;}
  if(I.a==='soguk'&&S.gun-I.g>=24&&!h.bek){if(bag(c2)-(c2.kn||[]).length*4>=EV_ES){bitir(c2,null);c2.is=null;return;}I.a='asker';I.g=S.gun;I.bit=S.gun+32;h.bek={id:'i_asker',v:v};return;}
  if(I.a==='asker'&&S.gun>=I.bit&&!h.bek){if(S.sehir===I.s&&!I.yz)return;if(asiOl(I)){h.bek={id:'i_isyan',v:v};toast(T('🔥 {c} başkaldırdı!',v));}return;}
  if(I.a==='asi'){I.sayi=Math.min(700,I.sayi+(S.gun%7===0?4:0));if(sahipOf(I.s)==='oyuncu'&&!I.sn){I.sn='z';I.kan=1;return;}if(!I.yur&&!h.bek&&S.gun-I.g>=45&&S.gun>=(I.bk||0)&&S.sehir!==I.s&&S.mod==='sehir'&&!S.aktif){h.bek={id:'i_yuru',v:v};}}}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')gun();}catch(e){if(window.console)console.error('is70',e);}return r;};}
/* şehrine varınca ve dövüş bitince sıradaki sahne */
function varis(){var I=S&&S.is70;if(!I||S.ekran!=='oyun'||S.savas||S.duello||S.olay161||S.konusma)return;var h=H(),v={c:I.c,s:I.s};
  if(I.sn){if(I.sn==='b'){I.sn=null;I.bk=S.gun+10;return;}S.son=null;var id=/z$/.test(I.sn)?'i_hukum':'i_yenik';if(!h.bek||h.bek.id!==id)h.bek={id:id,v:v};return;}
  if(S.mod!=='sehir'||S.aktif||S.sehir!==I.s)return;
  if(I.a==='asker'&&I.haber&&!I.yz&&(!h.bek||h.bek.id!=='i_yuz'))h.bek={id:'i_yuz',v:v};
  else if(I.a==='asi'&&S.gun>=(I.bk||0)&&(!h.bek||!/^i_(kapi|isyan)$/.test(h.bek.id))){if(S.panel==='lord')S.panel=null;h.bek={id:'i_kapi',v:v};}}
{var _r=render;render=function(){try{varis();}catch(e){}return _r.apply(this,arguments);};}
/* savaş: kendi oğlunun askeri esir satılmaz, seni zincire de vurmaz */
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,bz=sv&&sv.is70&&!sv.bitti&&S.is70,sah=bz&&!S.esir207;if(sah)S.esir207={gecici:1};var r;try{r=_sb.apply(this,arguments);}finally{if(sah&&S.esir207&&S.esir207.gecici)S.esir207=null;}
  if(bz){S.is70.sn=s==='zafer'?'z':s==='yenilgi'?'y':'b';if(S.esirSecim){S.esirSecim=null;sv.esir=0;}var c=S.is70.c;if(S.gunluk&&S.gunluk[0]&&/çetesini yendin|Haydut/.test(S.gunluk[0].m))S.gunluk[0].m=s==='zafer'?ek(c,'in')+' ordusunu yendin. Sevinen olmadı.':'Oğlun '+c+' seni meydanda yendi.';}return r;};}
{var _db=duelloBitir;duelloBitir=function(z){var d=S.duello,o=d&&d.sonra161==='is70',pr=S.para,r=_db.apply(this,arguments);if(o){S.para=pr;d.chg=[];d.sonMetin=z?ek(d.ad,'in')+' kılıcı düştü. Kimse alkışlamadı.':d.ad+' seni yere indirdi. Kılıcını kaldırdı ve orada durdu.';}return r;};}
{var _dk=duelloKapat;duelloKapat=function(){var d=S.duello,o=d&&d.sonra161==='is70',z=d&&d.zafer,r=_dk.apply(this,arguments);if(o&&S.is70){S.son=null;S.is70.sn=z?'dz':'dy';kaydet();render();}return r;};}
/* veraset: isyancı oğul mirası alırsa şehri kendiyle gelir; kardeşi alırsa şehir onda kalır */
{var _vs=varisSec;varisSec=function(i){var I=S.is70,c=null;try{c=varisler()[i];}catch(e){}if(c){var k=cocuk(c.ad);if(I&&I.a==='asi'&&I.c===c.ad)geriAl(I,false);if(k)delete k.surg;}
  var r=_vs.apply(this,arguments);if(r){var K=(S.cocuklar||[]).filter(function(x){return x.asi;});if(K.length){S.cocuklar=S.cocuklar.filter(function(x){return !x.asi;});K.forEach(function(x){gunlukYaz('Kardeşin '+x.ad+' cenazede en arkada durdu, tören bitmeden gitti. Kendi bayrağını indirmedi.');});}S.is70=null;S.is70son=S.gun;kardesAyir(1);}return r;};}
/* hedef şeridi */
{var _ah=aktifHedef;aktifHedef=function(){try{var I=S.is70,v=I&&{c:I.c,s:I.s};if(I&&I.a==='asker'&&I.haber&&!I.yz)return {i:'🔥',m:T('{sye} git, {c} ile yüz yüze konuş',v),ip:Math.max(0,I.bit-S.gun)+' gün sonra geç olabilir.'};if(I&&I.a==='asi')return {i:'🔥',m:T('{s} surlarına git',v),ip:T('{c} orada, '+I.sayi+' askerle.',v)};}catch(e){}return _ah.apply(this,arguments);};}
window.__is70={KIN:KIN,IYI:IYI,kur:kur,aday:aday,asiOl:asiOl,geriAl:geriAl,gun:gun,dertler:dertler,T:T};
})();
