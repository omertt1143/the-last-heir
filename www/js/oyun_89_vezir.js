/* VEZİR (window.__vz89, durum S.vz89 {il:{şehir: yakınlık}, h:{şehir: son armağan günü}, ol:{c,g,son} vezirliğin, sorgu}).
   Her beyin yanında bir veziri vardır (küçük şehirde kethüda). Salon › Kişiler'deki kartından konuşulur: beyin derdini, hazineyi, kalenin hâlini anlatır, ne eksiğin olduğunu söyler.
   İyi vasal (tımar ya da zeamet, 150 gün hizmet, ilişki 65, siyaset 120) mührü alabilir: 'vezirlik' zinciri eski vezirle ne yapacağını oyuncuya bırakır. Vezirken divan defteri açılır: vergi, hazine, asker, komşuya mektup; 12 günde bir karar.
   Devletin başvezirliği (oyun_04 vezirOl, siyasi zafer) bankadaki düğmede de durur, buradan da seçilir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__vz89||!window.__zn67)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body,N=window.__zn67;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');},ek=function(a,b){return window.ekle(a,b);},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var D=function(){var d=S.vz89=S.vz89||{};d.il=d.il||{};d.h=d.h||{};return d;},ilL=function(c){return (S.lordIliski&&S.lordIliski[c])||0;},il=function(c,n){var L=S.lordIliski=S.lordIliski||{};L[c]=cl((L[c]||0)+n,-100,100);};
var benim=function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}},bil=function(m){gunlukYaz(m);if(window.__sy79&&!(DOM&&document.getElementById('vz89')))window.__sy79.bil(m);};
var UN={osm:'Vezir',saf:'Vekil',kir:'Kalgay',mos:'Boyar',ven:'Baş kâtip',ita:'Şansölye',alm:'Şansölye',fra:'Mühürdar',leh:'Kansler'},K=function(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
var unvan=function(c){return ((CITY_EK[c]||{}).b||1)>=2?UN[K(c)]||'Vezir':'Kethüda';};
var kisi=function(c){var L=(ADLAR.e[K(c)]||ADLAR.e.osm),h=hsh('vz89'+c),a=L[h%L.length];return {ad:K(c)==='osm'?a+(((CITY_EK[c]||{}).b||1)>=3?' Paşa':' Efendi'):a,un:unvan(c),p:{tip:'lord',kul:K(c),yas:54+h%9,seed:'vz89'+c}};};
var vezirMi=function(c){var o=D().ol;return !!(o&&(!c||o.c===c));};
/* mühür için eksikler */
function eksik(c){var h=S.hizmet,L=[];if(!h||h.lord!==c||h.tur==='parali')L.push('önce bu beyin tımarlı vasalı ol');else if(S.gun-(h.bas||S.gun)<150)L.push((150-(S.gun-h.bas))+' gün daha hizmet et');if(ilL(c)<65)L.push('beyle ilişkin 65 olsun, şimdi '+Math.round(ilL(c)));if(bec('siyaset')<120)L.push('siyasetin 120 olsun, şimdi '+bec('siyaset'));return L;}
/* ================= VEZİRLE KONUŞMA ================= */
var DERT={pahali:'çarşıda pahalılığa',yol:'yollardaki haydutlara',dunya:'dışarıdan gelen haberlere'};
N.ekle('vezir',{ana:1,isim:'Vezir',oran:0,bas:'gor',sart:function(){return false;},kur:function(){return {c:S.sehir};},
 d:{gor:{yer:'vz89',dogrudan:1,fon:'mekan/divan.jpg',kim:'{ad}|{un}',tip:'lord',yas:56,a:{
  bas:['{an}','{so}',[['Beyin keyfi nasıl bu günlerde?','keyif'],['Hazine ne durumda?','hazine'],['Kalenin hâli iyi mi?','kale'],['Bu salonda nasıl yükselinir?','yol',0,function(v){return !vezirMi(v.c);}],['Size küçük bir armağanım var. (120 akçe)','armagan','120',function(v){return S.gun-(D().h[v.c]||-99)>=10;}],['İzninizle.','git']]],
  keyif:['Kapıya baktı, kapalı olduğunu görünce omuzları indi.','{keyif}',[['Hazine ne durumda?','hazine'],['İzninizle.','git']]],
  hazine:['Önündeki defteri eliyle örttü, sonra güldü.','{hazine}',[['Kalenin hâli iyi mi?','kale'],['İzninizle.','git']]],
  kale:['Parmağıyla masanın kenarında bir sur çizdi.','{kale}',[['İzninizle.','git']]],
  yol:['Mührünü masanın üstünde çevirdi, durana kadar seyretti.','{yol}',0,{is:function(v){var c=v.c;if(!eksik(c).length&&!N.D().vezirlik){var z=N.basla('vezirlik');z.v=Object.assign(z.v,{c:c,ch:c,lord:CITY_EK[c].lord,vz:kisi(c).ad,vu:kisi(c).un,vk:kisi(c).un.toLocaleLowerCase('tr')});}}}],
  armagan:['Paketi açmadı, tarttı. Yüzü değişmedi, sesi değişti.','İnce düşünmüşsünüz. Bu salonda herkes beye getirir, yanındakini unutur. Ben unutmam.',0,{para:-120,k:{siyaset:4},is:function(v){D().h[v.c]=S.gun;D().il[v.c]=cl((D().il[v.c]||0)+15,0,100);il(v.c,1);}}],
  git:['Başını eğdi, çoktan önündeki kâğıda dönmüştü.','Kapıyı çekin, cereyan kâğıtları uçuruyor.',0]}}}
});
function konus(c){if(!DOM||!CITY_EK[c]||S.aktif)return;var d=D(),k=kisi(c),y=d.il[c]||0,z=N.basla('vezir'),v=z.v={c:c,ch:c,ad:k.ad,un:k.un},E=CITY_EK[c],e=eksik(c),A=window.__tf156,kr=0,g=0;
  v.an=vezirMi(c)?'Eski odandaki sandalyeye alışmış, seni görünce yine de ayağa kalktı.':y>=30?'Kalemini bıraktı. Başkası için bırakmaz.':'Yazmayı bitirdi, kumunu serpti, ancak ondan sonra başını kaldırdı.';v.so=y>=30?'Tam sizi düşünüyordum. Oturun, çay soğumadan.':'Beyle mi görüşeceksiniz, benimle mi? İkisi aynı kapı, ama ayrı konuşma.';
  var q=null;try{q=huzurSoru(c);}catch(x){}v.keyif=(ilL(c)>=40?'Sizden iyi bahsediyor. ':'Sizi henüz tartıyor. ')+(q&&DERT[q.tip]?E.lord+' bugünlerde '+DERT[q.tip]+' takılmış. Huzurda söz açılırsa oradan yürüyün.':E.lord+' bugünlerde kimseyi dinlemiyor, dinliyormuş gibi yapıyor.');
  try{if(A){var T=A.TF();kr=T.kr&&T.kr[c]?T.kr[c].borc:0;}}catch(x){}v.hazine=benim(c)?'Sizin hazineniz, benden iyi bilirsiniz.':kr?'Size '+fm(kr)+' akçe borcumuz var, her sabah ilk onu okuyorum. Öderiz. Bir gün.':E.b>=3?'Dolu görünür. Yarısı askerin, çeyreği duvarın, kalanı beyin atlarının.':'Kapıya sarraf gelse geri çevirmeyiz, öyle söyleyeyim. '+(y>=30?'Bankanız varsa beş yüz akçeyle başlayın, bey geri çevirmez.':'');
  try{g=mulkTehdit(c);}catch(x){}v.kale=y>=30?'Aramızda kalsın: '+(E.b>=3?'surlar kalın, asker çok':E.b===2?'surlar iyi, asker orta':'sur eski, asker az')+'. Şehri korumak isteyen '+fm(Math.round((g||200)/10)*10)+' kılıcı göze almalı. Neden sordunuz?':'Bunu her sorana söylesem kale kalmazdı. Önce sizi biraz tanıyayım.';
  v.yol=e.length?'Beyin gözüne girilir, ama basamak basamak. Sizin basamağınız şu: '+e.join('; ')+'. Sonra gelin, yeniden konuşalım.':'(Uzun sustu.) Artık bir basamağınız kaldı, onun üstünde de ben oturuyorum. ... Beyimiz sizi soruyor. Ben de sizi soruyorum. Bakalım hangimiz önce cevap alacak.';
  N.cagir(N.ZN.vezir.d.gor.E,false,{dogrudan:1});kaydet();render();}
{var E0=N.ZN.vezir.d.gor.E,k0=E0.kur;E0.kur=function(){var r=k0.apply(this,arguments),c=N.D().vezir.v.c;if(r&&r.p)Object.assign(r.p,kisi(c).p);return r;};}
/* ================= MÜHÜR ================= */
N.ekle('vezirlik',{ana:1,isim:'Mühür',oran:0,bas:'dosya',sart:function(){return false;},kur:function(){return {c:S.sehir};},
 ipucu:{dosya:['{ev} sarayına uğra','Sarayda seninle konuşmak isteyen bir kâtip var.'],muhur:['{ev} sarayına uğra','{lord} seni divana çağırıyor.']},
 d:{
 dosya:{yer:'lord',c:1,bek:6,davet:'Genç bir kâtip koridorda seni bekliyor. Kolunun altındaki defteri göğsüne bastırmış.',kim:'Kâtip Sami|{ev} divanı',tip:'tuccar',yas:24,a:{
  bas:['Sesini yutarak konuştu.','İki yıldır bu defteri ben yazıyorum. Ambara giren buğday bir, defterdeki başka. Farkı kim alıyor biliyorum. {vz} iyi adamdır, bana yazmayı o öğretti. Ama köylü bu kış arpa ekmeği yedi.',[['Defteri beye götürelim.','bey'],['Önce {vz} ile yüz yüze konuşayım.','yuz'],['Defteri yerine koy. Kimse görmesin.','ort']]],
  bey:['Kâtip defteri sana uzattı, elini geri çekerken titredi.','Benim adımı söylemeyin. ... Yok, söyleyin. Söylenmezse yalan sanırlar.',0,{git:'muhur',k:{siyaset:8},is:function(v){v.yol=1;}}],
  yuz:['{vz} seni dinledi, itiraz etmedi. Mührünü parmağından çıkarıp masaya bıraktı.','Kızımın çeyizi için başladı. Sonra bırakamadım. ... Beye siz söylemeyin, ben yaşlandım derim. Yerime de sizi söylerim. Bu da benim temiz sayfam olsun.',0,{git:'muhur',k:{hitabet:12},is:function(v){v.yol=2;D().il[v.c]=90;}}],
  ort:['Kâtip bir an inanmadı, sonra başını eğdi, defteri yerine koydu.','Peki efendim. (Giderken döndü.) Siz oturunca o koltuğa... ambarı bir kere kendiniz gezin. Bir kere.',0,{git:'muhur',is:function(v){v.yol=3;D().il[v.c]=100;S.halkSev=cl((S.halkSev==null?50:S.halkSev)-3,0,100);}}]}},
 muhur:{yer:'lord',c:1,bek:12,oz:['{ev} sarayında genç bir kâtip sana ambar defterini göstermişti. {vz} o günden beri az konuşuyordu.','Gel. Bugün kâtip yok, kalem yok. Yalnız sen ve ben.'],davet:'{lord} divanı boşalttı. Masanın üstünde tek bir şey duruyor: mühür.',kim:'{lord}|{ev} beyi',tip:'lord',yas:52,a:{
  bas:['{son}','Bu mührü taşıyan benim adıma konuşur. Yanlış konuşursa benim adıma asılır. Hâlâ istiyor musun?',[['İstiyorum, beyim.','al'],['Bu yük benim değil.','yok']]],
  al:['Mührü avucuna bıraktı, parmaklarını kendi eliyle kapattı.','Bundan sonra kapımı vurma. Yalnız bir şey: bana kötü haberi iyi haberden önce getir. Öncekinin tek kusuru buydu.',0,{git:'son',nam:25,is:function(v){D().ol={c:v.c,g:S.gun,son:-99};il(v.c,8);haberV('🏛 '+cAd(v.c)+' beyinin veziri sensin. Divan defteri salonda, Kişiler sayfasında.');try{akisEkle('🏛 '+S.ad+', '+cAd(v.c)+' beyinin veziri oldu.','oyuncu');}catch(e){}}}],
  yok:['Mührü geri çekti, kırılmadı, rahatladı sanki.','İstemeyen adam nadirdir. İstemediğin için sana daha çok güveneceğim, ne garip.',0,{git:'son',is:function(v){il(v.c,6);}}]}}}
});
{var E1=N.ZN.vezirlik.d.muhur.E,k1=E1.kur;E1.kur=function(){var v=N.D().vezirlik.v;v.son={1:'Eski vezirin sandalyesi boştu. Adı bir kere bile geçmedi.',2:'Pencereden {vz} göründü, bahçede gül buduyordu. Bey ona bakıp gülümsedi.',3:'“Yoruldum” deyip gitmiş eski veziri. Bey buna inanmış gibiydi.'}[v.yol||2].replace('{vz}',v.vz||'eski vezir');return k1.apply(this,arguments);};}
function haberV(m){gunlukYaz(m);if(window.__sy79)window.__sy79.bil(m);}
/* ================= DİVAN DEFTERİ ================= */
var ARA=12,kalan=function(){var o=D().ol;return o?Math.max(0,ARA-(S.gun-(o.son==null?-99:o.son))):0;},aylik=function(c){return 120+((CITY_EK[c]||{}).b||1)*90;};
var komsuB=function(c){return komsular(c).filter(function(k){return !benim(k)&&CITY_EK[k];}).sort(function(a,b){return ilL(a)-ilL(b);})[0];};
var IS={vergi:function(c){S.halkSev=cl((S.halkSev==null?50:S.halkSev)+5,0,100);il(c,-2);kazan('siyaset',8);return 'Bu ayın vergisini yarıya indirdin. Pazarda adını duaya kattılar, bey deftere iki kere baktı. Halkın gönlü +5, beyle ilişki −2.';},
 hazine:function(c){il(c,5);S.halkSev=cl((S.halkSev==null?50:S.halkSev)-4,0,100);var p=250+CITY_EK[c].b*60;S.para+=p;kazan('siyaset',6);return 'Ambar sayıldı, eksikler toplandı. Beyle ilişki +5, payına '+fm(p)+' akçe düştü. Halkın gönlü −4.';},
 asker:function(c){if(window.__uf84.D().od)return null;window.__uf84.odunc(c,30,null);kazan('taktik',4);return 'Beyin otuz adamı 45 gün senin sancağında. Aylıkları saraydan. Sağ dönerlerse bey unutmaz.';},
 mektup:function(c){var k=komsuB(c);if(!k)return null;il(k,8);kazan('siyaset',10);return cAd(k)+' beyine mühürlü bir mektup yazdın. Cevap kısa ama nazikti: ilişki +8.';}};
function karar(k){var o=D().ol;if(!o||kalan()||S.aktif)return null;var m=IS[k](o.c);if(m){o.son=S.gun;gunlukYaz('🏛 '+m);}return m;}
function gun(){var o=S.vz89&&S.vz89.ol;if(!o)return;var h=S.hizmet;if(benim(o.c)){D().ol=null;return;}if(!h||h.lord!==o.c||ilL(o.c)<35){D().ol=null;haberV('🏛 '+cAd(o.c)+' mührü senden geri alındı'+(h&&h.lord===o.c?': bey artık sözüne güvenmiyor.':'.'));return;}if((S.gun-o.g)%30===0&&S.gun>o.g){var a=aylik(o.c);S.para+=a;S.raporlar.unshift({gun:S.gun,m:'🏛 Vezirlik aylığın geldi: '+fm(a)+' akçe.'});S.raporlar=S.raporlar.slice(0,14);kazan('siyaset',5);}}
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun')gun();}catch(e){if(window.console)console.error('vz89',e);}return r;};}
window.__vz89={D:D,kisi:kisi,eksik:eksik,konus:konus,karar:karar,kalan:kalan,gun:gun,vezirMi:vezirMi,aylik:aylik};
if(!DOM)return;
var msj='';
function ciz(){var o=document.getElementById('vz89'),d=D().ol;if(!o)return;if(!d){o.remove();return;}var c=d.c,q=kalan(),b=function(v,i,a,s,x){return '<button type="button" data-vz89="'+v+'"'+(x?' disabled':'')+'><i>'+i+'</i><span><b>'+a+'</b><small>'+s+'</small></span></button>';},nk=komsuB(c),od=!!window.__uf84.D().od,z='';
  try{if(vezirUygun(c)&&!(S.zaferler||{}).siyaset){var s=vezirSart(c),ok=Object.keys(s).every(function(k){return s[k];});z=b('bas','👑','Devletin başveziri ol',ok?'hükümdar mührü bekliyor':['siyaset 500','nam Şanlı','ilişki 80','3 vakıf'].filter(function(x,i){return !s[['siyaset','nam','iliski','vakif'][i]];}).join(', ')+' gerek',!ok);}}catch(e){}
  o.innerHTML='<div class="k"><header><b>🏛 '+es(cAd(c))+' divanı</b><button type="button" data-vz89="kapat" aria-label="Kapat">✕</button></header>'+(msj?'<p class="m">'+es(msj)+'</p>':'')+'<p>'+(q?'Son kararın sindiriliyor, '+q+' gün sonra yenisini alırsın.':'Bugün bir karar alabilirsin.')+' Aylığın '+fm(aylik(c))+' akçe.</p>'+
   b('vergi','🌾','Vergiyi hafiflet','halkın gönlü +5, bey −2',!!q)+b('hazine','🪙','Hazineyi topla','bey +5, sana pay, halk −4',!!q)+b('asker','⚔','Otuz asker iste',od?'emrinde ödünç asker var':'45 gün, aylıkları saraydan',!!q||od)+(nk?b('mektup','✉','Komşu beye mektup',es(cAd(nk))+' ile ilişki +8',!!q):'')+z+'</div>';}
function ac(){msj='';var o=document.getElementById('vz89');if(!o){o=document.createElement('div');o.id='vz89';o.className='pn88';document.body.appendChild(o);}ciz();}
function kapa(){var o=document.getElementById('vz89');if(o)o.remove();}
/* Kişiler sayfasındaki kart */
{var _pi=panelIcerik;panelIcerik=function(k){var h=_pi.apply(this,arguments);try{if(k==='lord'&&UI.lordSek==='kisi'&&CITY_EK[S.sehir]&&!benim(S.sehir)&&typeof h==='string'){var c=S.sehir,p=kisi(c),t=document.createElement('template');t.innerHTML=h;
  var g=t.content.querySelector('.lordalt2'),m='<button class="chip" data-vz89="konus"'+(S.aktif?' disabled':'')+'>🖋 '+es(p.ad)+'<small>'+es(p.un)+' · konuş</small></button>'+(vezirMi(c)?'<button class="chip" data-vz89="ac">🏛 Divan defteri<small>vezir sensin</small></button>':'');if(g)g.insertAdjacentHTML('afterbegin',m);else{var x=document.createElement('div');x.className='chips lordalt2';x.innerHTML=m;t.content.append(x);}
  h=t.innerHTML;}}catch(e){if(window.console)console.error('vz89k',e);}return h;};}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-vz89]');if(!b){if(ev.target.id==='vz89'){ev.stopImmediatePropagation();kapa();}return;}ev.preventDefault();ev.stopImmediatePropagation();if(b.disabled||!S)return;var v=b.dataset.vz89;
  if(v==='konus')return konus(S.sehir);if(v==='ac')return ac();if(v==='kapat')return kapa();if(v==='bas'){var c=D().ol.c;kapa();yap(function(){return vezirOl(c);});return;}var r=karar(v);if(r)msj=r;kaydet();render();ciz();},true);
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(document.getElementById('vz89')&&(!S||S.ekran!=='oyun'||S.panel!=='lord'))kapa();}catch(e){}return x;};}
})();
