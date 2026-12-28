/* SOYTARI ALPEREN (Ömer, 27 Aralık): window.__al99, durum S.al99 {gl: görülen sözler, son: son çıktığı gün, yen: son yenilgi günü}.
   · Yalnız oyuncunun KENDİ şehrinde çıkar (S.mulk + sahipOf 'oyuncu'), oraya girerken ya da oradan haritaya çıkarken. İlk şehrini alana kadar ve başkasının şehrinde hiç görünmez.
   · Olağan söz en sık 7 günde bir, önemli haber (komplo, yenilgi, taç, kuşatma, halkın öfkesi) en erken 2 gün sonra. Görülen söz bir daha çıkmaz; söz bitince Alperen susar. Zar yoktur: listedeki ilk uygun söz gelir.
   · Söylediği her şey gerçektir: hazine S.para, halk M.huzur, ağalar krl().fak.ord, sur mulkSavunma/mulkTehdit. Oyunda karşılığı olmayan söz ekleme.
   · Yeni söz: SOZ'a {id,yer:'gir'|'cik'|'her',on:önemli,sart(c),d:{bas:[ruh,söz,[[cevap,düğüm,etki?,not?]…]],düğüm:[ruh,söz]}}. Cevabı olmayan düğüm konuşmayı bitirir.
   Resim por/boy/x_alperen.webp (öteki figürlerle aynı yüz boyu); yüz ölçüsü buradadır, derinlik karesi aynı yerde duran 79_alvise_mocenigo'nunkidir. Sınama kaynak/test/alperen99.py */
(function(){
'use strict';
if(typeof window==='undefined'||window.__al99)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var RESIM='x_alperen',ARA=7,ARA_ON=2;
var VR=window.CANLI_PORTRE_VERI;if(VR&&VR['79_alvise_mocenigo'])VR[RESIM]=[580.9,700.5,.613,0,[403,39,406,509,515.5,.5,15.5,4.5,551,37,551,508,515,1,15,5],[445,465,375,470,508,465,580,470],[478,62,654,657,-1,612,779],[1552,40,1128,40,1128,2,0,0,1552,1552,0,0],0,VR['79_alvise_mocenigo'][9]];
var D=function(){var d=S.al99=S.al99||{};d.gl=d.gl||{};if(d.son==null)d.son=-99;if(d.yen==null)d.yen=-99;return d;};
var benim=function(c){try{return !!(c&&S.mulk&&S.mulk[c]&&sahipOf(c)==='oyuncu');}catch(e){return false;}};
var M=function(c){return S.mulk[c];},cAd=function(c){return CITIES[c].ad;},K=function(){return S.krl||{fak:{ord:50}};},fm=function(n){return Math.round(n).toLocaleString('tr-TR');};
var dolu=function(){return S.para>=3000;},bos_=function(){return S.para<300;},mutlu=function(c){return M(c).huzur>=60;},kizgin=function(c){return M(c).huzur<40;},kusk=function(){return K().fak.ord<35;};
var ekmek=function(c){S.para-=60;M(c).huzur=Math.min(100,M(c).huzur+3);gunlukYaz('🍞 '+cAd(c)+' halkına ekmek dağıttın. Huzur +3.');};

/* ================= SÖZLER ================= */
var SOZ=[
/* önemli olanlar önce */
{id:'tanis',yer:'her',on:1,sart:function(){return true;},d:{
 bas:['memnun','Alperen derler, soytarıyım! {sehir} senin oldu, ben de şehirle beraber geldim. İkimizin de iadesi yok.',[['Hoş geldin, Alperen.','gul'],['Neden eğilmedin?','eg'],['Ne işe yararsın?','is']]],
 gul:['memnun','Bana hoş geldin dedi! Bu kapıda yıllardır duruyorum, ilk defa duydum. Artık sen girip çıktıkça laf atarım.'],
 eg:['supheli','Eğildim, efendim. Sen atın üstünde o kadar yukarıdaydın ki görmedin.'],
 is:['sakin','Ötekiler sana duymak istediğini söyler. Ben duyman gerekeni söylerim, çıngırak da acısını alır.']}},
{id:'komplo',yer:'her',on:1,tek:function(){return 'komplo'+K().komplo.gun;},sart:function(){return !!K().komplo;},d:{
 bas:['supheli','Gülme, bu şaka değil. Sarayda fısıltı var, ben girince susuyorlar. Tacına göz diktiler.',[['Kim onlar?','kim'],['Yine şaka mı bu?','saka']]],
 kim:['supheli',function(){return ({ord:'Ordu ağaları',tuc:'Tüccarlar',ulm:'Ulema'}[K().komplo.f]||'Yakınların')+' toplanıp duruyor. Divana gir, karar ver. '+Math.max(0,K().komplo.bit-S.gun)+' günün var.';}],
 saka:['uzgun','Keşke. Çıngırağımı sallamadığıma bak. Divana gir, efendim, vakit az.']}},
{id:'tac',yer:'gir',on:1,fon:'lord',sart:function(){return !!K().tac;},d:{
 bas:['memnun','Bak nereden nereye! Seni ilk gördüğümde bir şehrin vardı, şimdi başında taç var. Benim başımda hâlâ çıngırak.',[['Sen de benimle geldin.','ben'],['Artık bana kral de.','kral'],['Taç ağırmış.','agir']]],
 ben:['uzgun','Bunu ciddi ciddi söyledi. Bir dakika, efendim, gözüme çıngırak kaçtı.'],
 kral:['memnun','Derim. Ama yanlış yaptığında yine Alperen gibi söylerim. Pazarlık yok.'],
 agir:['sakin','Ağır tabii. Hafif olsa herkes takardı. Yorulunca ver, bir gece ben tutarım.']}},
{id:'yenilgi',yer:'gir',on:1,tek:function(){return 'yenilgi'+D().yen;},sart:function(){return S.gun-D().yen<=20&&D().yen>=0;},d:{
 bas:['uzgun','Bugün şakam yok. Haberi duyduk. Kapıda kimse sana bakamadı, ben bakayım dedim.',[['Yanımda yürü.','yur'],['Hepsi benim suçum.','suc'],['Beni yalnız bırak.','yal']]],
 yur:['uzgun','Yürürüm. Soytarının işi güldürmek derler. Asıl işi, efendisi susarken yanında susmaktır.'],
 suc:['sakin','Belki. Ama suçunu bilen bir kere düşer. Bilmeyen her cenkte düşer.'],
 yal:['sakin','Bırakırım. Kapının dışında otururum. Çıngırağı da çıkardım, ses etmez.']}},
{id:'kusatma',yer:'her',on:1,tek:function(c){return 'ks'+c+(M(c).kusat.bit||0);},sart:function(c){return !!M(c).kusat;},d:{
 bas:['supheli','Efendim, surun dibine misafir geldi. Davet etmemiştik. Çadır kurmuşlar, niyetleri uzun.',[['Halk nasıl?','halk'],['Korkuyor musun?','kork']]],
 halk:['sakin',function(c){return M(c).garnizon<60?'Surdaki askeri saydım: '+M(c).garnizon+'. Sonra yine saydım, belki artar diye. Artmadı.':'Surda '+M(c).garnizon+' asker var. Hepsi seni görünce sırtını düzeltti. Demek ki işe yarıyorsun.';}],
 kork:['memnun','Çok! Çıngırak kendi kendine çalıyor. Ama buradayım. Kaçsam sesimden bulurlar.']}},
{id:'ofke',yer:'gir',on:1,sart:function(c){return M(c).huzur<25;},d:{
 bas:['supheli','Omzunda lahana yaprağı var, efendim. Halk atmış. Neyse ki lahana pahalı, az attılar.',[['Ekmek dağıtılsın.','ekmek',ekmek,'60 akçe · huzur +3',60],['Neden kızgınlar?','ned'],['Atanı bulun!','bul']]],
 ekmek:['memnun','İşte bu! Yarın çiçek atmazlar belki, ama lahanayı çorbaya koyarlar.'],
 ned:['sakin','Vergi çok, ekmek az. İnsan tacı hatırlamaz, ekmeği hatırlar.'],
 bul:['supheli','Bulduk. Bütün mahalle. Zindan yetmez, yanına bir mahalle daha yapman lazım.']}},
/* girerken */
{id:'g_dolu',yer:'gir',sart:dolu,d:{
 bas:['memnun','Efendimiz döndü! Sen yokken hazineye göz kulak oldum. Bir göz, bir kulak eksik çıkarsa benimdir.',[['Hepsini sayacağım.','say'],['Sana bir kese verelim.','kese']]],
 say:['memnun',function(){return 'Ben saydım: '+fm(S.para)+' akçe. Sayarken iki kere uyudum, o yüzden bir kısmı rüya olabilir.';}],
 kese:['sakin','Verme, efendim. Zengin soytarıya kimse gülmez. Bir çorba yeter.']}},
{id:'g_bos',yer:'gir',sart:bos_,d:{
 bas:['supheli','Hoş geldin! Hazineye hemen bakma. Fare taşınmış, veda mektubu bırakmış.',[['Ne yazmış?','yaz'],['Hiç komik değil.','kom']]],
 yaz:['memnun','“Peynir bitti, ümit bitti, kiraya da zam geldi.” Okurken ağladım, efendim. Haklı fare.'],
 kom:['sakin','Değil zaten. Komik olmayanları gülerek söylüyorum ki sonuna kadar dinleyesin.']}},
{id:'g_mutlu',yer:'gir',sart:mutlu,d:{
 bas:['memnun','Dur, saçında çiçek var. Yolda halk atmış. Senden öncekine lahana atarlardı, sevin.',[['Bu çiçek senin olsun.','al'],['Neden seviyorlar?','ned']]],
 al:['memnun','Bana mı? Asamın kulağına takacağım. Bu gece sevinçten uyuyamaz artık.'],
 ned:['sakin',function(c){return cAd(c)+' geceleri kapısını kilitlemeden uyuyor. Kimse bunu destan yapmaz, ama herkes hatırlar.';}]}},
{id:'g_kizgin',yer:'gir',sart:kizgin,d:{
 bas:['supheli','Çarşıda senin taklidini yaptım, herkes güldü. En çok fırıncı güldü. Beni değil, seni düşün.',[['Ekmek dağıtılsın.','ekmek',ekmek,'60 akçe · huzur +3',60],['Haddini bil!','had'],['Nasıl yaptın taklidimi?','tak']]],
 ekmek:['memnun','Bu taklidi bozar işte! Yarın cömert hâlini çalışmam gerekecek.'],
 had:['sakin','Bildim, sustum. Ama ben susunca yalnız ben susarım, çarşı susmaz.'],
 tak:['memnun','Böyle: göğüs dışarıda, kaş yukarıda, kulak kapalı. Kaş kısmı çok beğenildi.']}},
{id:'g_kusk',yer:'gir',sart:kusk,d:{
 bas:['supheli','Ağaların seni çok özledi. Kapıda yan yana durup özlediler, elleri kılıçta.',[['Neye küsmüşler?','kus'],['Bana bir şey yapamazlar.','yap']]],
 kus:['sakin','Asker ganimet ister, itibar ister. Sen ikisini de uzaktan gösteriyorsun. Ağaların gönlünü al, efendim.'],
 yap:['uzgun','Bunu söyleyen kaç kişi tanıdım. Hepsine şaka yapardım, şimdi mezarlarına yapıyorum.']}},
{id:'g_sur',yer:'gir',sart:function(c){return !M(c).kusat&&mulkSavunma(c)<mulkTehdit(c);},d:{
 bas:['supheli','Surun üstünde yürüdüm. Bir taş oynadı, özür diledim. Çok nazik bir sur, herkese yol verir.',[['Ne kadar dayanır?','day'],['Sen surda ne arıyordun?','ne']]],
 day:['sakin',function(c){return 'Bu hâliyle gücü '+fm(mulkSavunma(c))+'. Göz dikenler '+fm(mulkTehdit(c))+' güçle gelir. Ben saymayı bilirim, efendim, sen de bil.';}],
 ne:['memnun','Manzara! Bir de düşman gelirse ilk ben göreyim, ilk ben kaçayım dedim.']}},
{id:'g_sur2',yer:'gir',sart:function(c){return !M(c).kusat&&mulkSavunma(c)>=mulkTehdit(c)*1.3;},d:{
 bas:['memnun','Surlarına kafa attım, denemek için. Sur kazandı. İçin rahat olsun.',[['Başın nasıl?','bas2'],['Bir daha yapma.','yap']]],
 bas2:['memnun','İçi boş olduğu için bir şey olmadı. Yankı yaptı yalnız, nöbetçiler çan sandı.'],
 yap:['memnun','Yapmam. Sıradaki deneme kapı. Kapı ahşap, daha yumuşak.']}},
{id:'g_at',yer:'gir',sart:function(){return true;},d:{
 bas:['memnun','At mı seni getirdi, sen mi atı? İkiniz de aynı yürüyorsunuz. Gir, çorba sıcak.',[['Çorbayı kim yaptı?','kim'],['Beraber içelim.','ber']]],
 kim:['memnun','Aşçı. Ben yalnız tadına baktım. Üç kere. Belki dört.'],
 ber:['memnun','Efendimiz soytarıyla çorba içiyor! Kâtipler bunu duyunca kaşıklarını yutacak.']}},
{id:'g_oyun',yer:'gir',fon:'lord',sart:function(c){return (dolu()||bos_())&&(mutlu(c)||kizgin(c));},kur:function(c){var y=S.gun%3,x=[['Hazinen dolu.','Hazinen boş.',dolu()],['Halkın senden memnun.','Halkın sana kızgın.',mutlu(c)],['Surların sağlam.','Surların zayıf.',mulkSavunma(c)>=mulkTehdit(c)]];return {y:y,L:x.map(function(q,i){var d=q[2]?0:1;return q[i===y?1-d:d];})};},d:{
 bas:['supheli',function(c,v){return 'Oyun var! Üç söz, biri yalan. Bir: '+v.L[0]+' İki: '+v.L[1]+' Üç: '+v.L[2]+' Yalan hangisi?';},[['Birinci söz yalan.',function(v){return v.y===0?'bil':'yan';}],['İkinci söz yalan.',function(v){return v.y===1?'bil':'yan';}],['Üçüncü söz yalan.',function(v){return v.y===2?'bil':'yan';}]]],
 bil:['memnun','Bildin! Demek kendi şehrini tanıyorsun. Bu oyunu kaç beyle oynadım, çoğu ikinci sözde uyudu.'],
 yan:['memnun',function(c,v){return 'Olmadı! Yalan olan şuydu: “'+v.L[v.y]+'” Kendi şehrinde yalanı bulamadın. Merak etme, yalnız ben biliyorum.';}]}},
/* çıkarken */
{id:'c_saka',yer:'cik',sart:function(){return true;},d:{
 bas:['memnun','Nereye? Yeni şakamı daha dinlemedin. Dönüşe kalırsa bayatlar.',[['Söyle, dinliyorum.','soy'],['Cenge gidiyorum.','cenk'],['İşine bak.','is']]],
 soy:['memnun','Bey atına sormuş: “Neden hızlı gidiyorsun?” At demiş ki: “Arkamda vergi memuru var sandım.”'],
 cenk:['uzgun','O zaman şakayı saklıyorum. Dinlemek için dönmen gerekecek. Anlaştık mı?'],
 is:['memnun','İşim sensin, efendim. Sen gidince ben işsizim.']}},
{id:'c_garn',yer:'cik',sart:function(c){return M(c).garnizon<60;},d:{
 bas:['supheli',function(c){return 'Giderken şehri kime bırakıyorsun? Kapıda '+M(c).garnizon+' asker var. Beni de sayarsan '+(M(c).garnizon+1)+', ama beni sayma.';},[['Asker bırakacağım.','bir'],['Yeter onlar.','yet']]],
 bir:['memnun','Bırak, efendim. Ben de onlara gece masalı anlatırım, uyumasınlar diye korkunçlarından.'],
 yet:['sakin','Yeter diyorsan yeter. Düşman da öyle umuyor zaten.']}},
{id:'c_tas',yer:'cik',sart:function(){return true;},d:{
 bas:['sakin','Al, yolluk hazırladım. Ekmek, peynir, bir de taş. Taş, dönünce bana atman için.',[['Neden taş?','ned'],['Taşı cebine koy.','koy']]],
 ned:['uzgun','Taşı atmak için dönmen lazım. Ben de böyle garantiye alıyorum.'],
 koy:['memnun','Aldı! Artık dönmek zorunda. Yolun açık olsun, efendim.']}},
{id:'c_sira',yer:'cik',sart:kizgin,d:{
 bas:['supheli','Arka kapıdan çıksan? Ön kapıda ekmek sırası var, seni sıraya girmiş sanırlar.',[['Sıraya ekmek dağıtılsın.','ekmek',ekmek,'60 akçe · huzur +3',60],['Arka kapıdan çık.','arka']]],
 ekmek:['memnun','İşte şimdi ön kapıdan çıkabilirsin. Hem de yavaş yavaş.'],
 arka:['supheli','Arka kapı küçük, efendim. Eğilmen gerekecek. Alışırsın.']}},
{id:'c_salla',yer:'cik',sart:mutlu,d:{
 bas:['memnun','Halk kapıda el sallıyor. Sen de salla, yoksa senin yerine ben sallarım. Benim elim daha komik.',[['El salla.','sal'],['Atını sür.','sur']]],
 sal:['memnun','Bak, şu çocuk sana değil atına sallıyor. Olsun, at da senin.'],
 sur:['sakin','Merak etme, ben salladım. İki elle.']}},
{id:'c_bos',yer:'cik',sart:bos_,d:{
 bas:['supheli','Yola mı? Hangi parayla? Heybene baktım, içinde bir delik var. Deliği de rehin bırakabiliriz.',[['Kazanıp döneceğim.','kaz'],['Sen de para kazan!','sen']]],
 kaz:['memnun','İnanıyorum. İnanmasam delik için pazarlığa başlamıştım.'],
 sen:['memnun','Kazanıyorum ya! Dün bir fıkraya iki yumurta verdiler. Biri çürüktü, onu fıkraya saymışlar.']}},
{id:'c_anahtar',yer:'cik',sart:function(){return true;},d:{
 bas:['supheli','Giderken anahtarı kime bırakıyorsun? Kâtipler çoktan elini açtı da.',[['Sana bırakıyorum.','sana'],['Kimseye.','kim']]],
 sana:['memnun','Bana mı? Olmaz! Çıngırağıma takarım, hazinenin yerini herkes duyar.'],
 kim:['sakin','En sağlamı bu. Kaybolursa kimi asacağını düşünmezsin.']}},
{id:'c_ozle',yer:'cik',sart:function(){return S.gun-(D().ilk||S.gun)>=60;},d:{
 bas:['sakin','Bir şey soracağım, şakasız. Bir gün dönmezsen ben kime laf atacağım?',[['Döneceğim.','don'],['Mirasçıma atarsın.','mir']]],
 don:['memnun','Yazdım bunu. İmza da isterim. Neyse, çıngırak bastım, geçerlidir.'],
 mir:['uzgun','Atarım. Ama önce ona seni anlatırım. Komik yerlerinden başlarım, sonra susarım.']}}
];
var kimlik=function(z,c){return z.tek?z.tek(c):z.id;};
/* bu girişte ya da çıkışta söyleyecek sözü var mı */
function sec(yer,c){if(!benim(c))return null;var d=D(),fark=S.gun-d.son;if(!d.gl.tanis)return SOZ[0];if(fark<ARA_ON)return null;
 for(var i=0;i<SOZ.length;i++){var z=SOZ[i];if(z.yer!=='her'&&z.yer!==yer||!z.on&&fark<ARA)continue;try{if(z.sart(c)&&!d.gl[kimlik(z,c)])return z;}catch(e){}}return null;}
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var mesgul=function(){return !S||S.ekran!=='oyun'||ogr()||S.aktif||['konusma','sohbet','duello','savas','hikayeKart','huzur','tanis','hanciKonus','dugun','ruya','parsomen','olay161','ogretici','olum','yerOlay','mola','enc','dv67','kusatma','aw','son','esirSecim'].some(function(k){return S[k];})||!!(window.__sb63&&window.__sb63.acik())||!!(window.__dz99&&window.__dz99.acik())||!!(window.__fl54&&window.__fl54.acik&&window.__fl54.acik())/* konuşma ya da mektup açıkken araya girmesin */||!!(window.__om99&&window.__om99.acik())||!!(window.__kd99&&window.__kd99.acik())||!!AC;};

/* ================= EKRAN ================= */
var AC=null,el=null,bic=0;
function bicim(){if(bic)return;var a=[].find.call(document.querySelectorAll('style'),function(x){return x.textContent.indexOf('#fl54[hidden]')>=0;});if(!a)return;bic=1;var st=document.createElement('style');st.textContent=a.textContent.replace(/#fl54/g,'#al99')+'#al99 footer .op,#al99 footer .go{min-height:48px;margin:0 0 8px}#al99 .op small{display:block;font-size:13px;opacity:.75;font-style:normal;line-height:1.25}#al99 .op:disabled{opacity:.5}';document.head.appendChild(st);}
function kapat(){AC=null;if(el){el.hidden=true;el.innerHTML='';}kaydet();render();}
function dugum(k){var n=AC.z.d[k],c=AC.c,s=typeof n[1]==='function'?n[1](c,AC.v):n[1];AC.ruh=n[0];AC.log.push([0,s.replace(/\{sehir\}/g,cAd(c))]);
 AC.op=n[2]?n[2].map(function(x){return {t:x[0],n:x[3]||'',d:x[4]&&S.para<x[4],f:function(){AC.log=AC.log.slice(-1);AC.log.push([1,x[0]]);if(x[2])x[2](c);dugum(typeof x[1]==='function'?x[1](AC.v):x[1]);}};}):[{t:AC.yer==='gir'?'Şehre gir':'Yola çık',go:1,f:kapat}];}
function ac(z,yer,c){var d=D();d.gl[kimlik(z,c)]=1;d.son=S.gun;if(d.ilk==null)d.ilk=S.gun;AC={z:z,yer:yer,c:c,v:z.kur?z.kur(c):null,log:[],op:[]};dugum('bas');ciz();return true;}
function ciz(){if(!AC||!el)return;bicim();var w=AC,osm=window.__fon68.resim({yer68:'kapi'})==='yer/kapi_osm.jpg',f=w.z.fon?{yer68:w.z.fon}:w.yer==='gir'?{yer68:'pazar'}:osm?{fon:'mekan/sehir_kapisi.jpg'}:{yer68:'kapi'};el.hidden=false;
 el.innerHTML='<header><button data-f="kapat" class="ge" aria-label="Geri">‹</button><div><b>Soytarı Alperen</b><small>'+(w.yer==='gir'?'Kapıda karşıladı':'Kapıda uğurluyor')+' · '+esc(cAd(w.c))+'</small></div></header>'+window.__fon68.html(f)+'<div class="boy68"><img class="bdn99" alt="" decoding="sync" data-ruh="'+w.ruh+'" src="por/boy/'+RESIM+'.webp" onerror="this.remove()"></div><main>'+w.log.slice(-3).map(function(x){return '<div class="b '+(x[0]?'sen':'o')+'"><p>'+esc(x[1])+'</p></div>';}).join('')+'</main><footer>'+w.op.map(function(o,i){return '<button data-f="op" data-i="'+i+'" class="'+(o.go?'go':'op')+'" '+(o.d?'disabled':'')+'>'+esc(o.t)+(o.n?'<small>'+esc(o.n)+'</small>':'')+'</button>';}).join('')+'</footer>';}
if(DOM){el=document.createElement('div');el.id='al99';el.className='yy';el.hidden=true;document.body.appendChild(el);
 el.addEventListener('click',function(ev){ev.stopPropagation();var b=ev.target.closest('[data-f]');if(!AC||!b||b.disabled)return;if(b.dataset.f==='kapat')return kapat();var o=AC.op[+b.dataset.i];if(!o||o.d)return;o.f();if(AC)ciz();kaydet();},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&AC)kapat();});
 /* giriş ve çıkış: ekran çizilirken önceki yerle karşılaştırılır; oyun ilk açılınca bir şey olmaz */
 var on=null,bek=null,_r=render;render=function(){if(AC&&(!S||S.ekran!=='oyun')){AC=null;el.hidden=true;}var x=_r.apply(this,arguments);
  try{var y=S&&S.ekran==='oyun'?{m:S.mod,c:S.sehir,a:S.ad}:null,o=on;on=y;if(y&&o&&o.a===y.a&&!AC){var yer=y.m==='sehir'&&(o.m!=='sehir'||o.c!==y.c)?'gir':y.m==='dunya'&&o.m==='sehir'&&o.c===y.c?'cik':null;if(yer)bek={yer:yer,c:y.c,m:y.m,g:S.gun};else if(bek&&(bek.c!==y.c||bek.m!==y.m||bek.g!==S.gun))bek=null;/* başka bir kart açıksa o kapanınca çıkar */if(bek&&!S.panel&&!mesgul()){var bk=bek,z=sec(bk.yer,y.c);bek=null;if(z){ac(z,bk.yer,y.c);kaydet();}}}else if(!y)bek=null;}catch(e){console.error('al99',e);}
  return x;};}
/* yenilgi, bir sonraki girişte söylenir */
if(typeof savasBitir==='function'){var _s=savasBitir;savasBitir=function(s){var x=_s.apply(this,arguments);try{if(s==='yenilgi'||s==='bozgun')D().yen=S.gun;}catch(e){}return x;};}
window.__al99={SOZ:SOZ,D:D,sec:sec,ac:ac,benim:benim,acik:function(){return !!AC;},kapat:kapat,get hal(){return AC;}};
})();
