/* ŞEHRİN USTALARI, ESKİYEN EKİPMAN, TAMİR (window.__us71; durum S.us71)
   • Her şehrin üç kendine özgü işi vardır (IS tablosu): usta silahı, usta zırhı, usta malı. Pazarda ve demircide "Usta işi" düğmesi.
     Silah: S.kiliclar'daki sıradan silahtır, fazladan w.us (şehir) ve w.ad taşır. Düelloda bir vuruş az ister; yay ise savaşta %12 sert vurur.
     Zırh: ZIRHLAR['us_<şehir>'] (listelerde görünmesin diye sayılmaz/enumerable değil). Her parçası düelloda +4 can, %3 az hasar.
     Mal: haftada sınırlı satılır, uzak şehirde daha pahalıya gider; aynı şehre üst üste satınca fiyat düşer.
   • Eskime: w.a (silah) ve S.us71.z[anahtar] (zırh), 0 yeni … 100 körelmiş. Düello ve savaş sonunda işler. En kötü hâlde silah %35, zırh %40 zayıflar; hiçbir şey kırılıp yok olmaz.
   • Tamir: şehirde tam ve pahalı, köyde ucuz ama yarım. Tanışıklık (S.us71.t[şehir]) tamir, alışveriş ve dövmeyle artar: fiyat iner, dövme kalitesi yükselir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__us71||typeof SILAHLAR==='undefined'||typeof ZIRHLAR==='undefined')return;
var cl=function(x,a,b){return Math.max(a,Math.min(b,x));},R0=Math.round;
/* şehir: [silah türü, silah adı, zırh yuvası, zırh adı, mal, mal fiyatı] */
var IS={
istanbul:['kilic','Saraçhane kılıcı','govde','Cebehane pullu zırhı','Sedef kakma kutu',140],edirne:['yay','Edirne tirkeş yayı','sol','Edirne örme kalkanı','Edirne meyve sabunu',60],
selanik:['yatagan','Selanik yatağanı','govde','Selanik çuha astarlı zırhı','Selanik çuhası',90],belgrad:['pala','Belgrad sınır palası','bas','Belgrad sınır miğferi','Tuna havyarı',110],
bursa:['yatagan','Bursa yatağanı','govde','Bursa ipekli zırhı','Bursa kadifesi',140],izmir:['kilic','İzmir gemici kılıcı','bacak','İzmir deri dizliği','İzmir inciri',55],
ankara:['mizrak','Ankara cirit mızrağı','govde','Ankara tiftik astarlı zırhı','Ankara sofu',120],konya:['gurz','Konya şeşperi','kol','Konya dövme kolçağı','Konya halısı',150],
halep:['kilic','Halep kılıcı','sol','Halep tunç kalkanı','Halep sabunu',75],budin:['kargi','Budin serhat kargısı','bas','Budin zırhlı külahı','Tokay şarabı',100],
venedik:['arbalet','Venedik tersane yayı','govde','Venedik brigandini','Murano camı',160],zara:['kilic','Dalmaçya kılıcı','bas','Zara deniz miğferi','Zara vişne şurubu',65],
kandiye:['uzunyay','Girit yayı','bacak','Girit zırhlı çizmesi','Girit şarabı',90],viyana:['ikielli','Viyana muhafız kılıcı','govde','Viyana levha zırhı','Viyana gümüş kadehi',150],
prag:['arbalet','Prag çelik yayı','kol','Prag levha kolçağı','Bohemya kristali',155],nurnberg:['cifte','Nürnberg çift elli kılıcı','bas','Nürnberg çelik miğferi','Nürnberg cep saati',190],
moskova:['balta','Moskova nöbetçi baltası','govde','Moskova bekhteri','Samur yaka',180],novgorod:['kilic','Novgorod kılıcı','bas','Novgorod sivri miğferi','Novgorod balmumu',60],
smolensk:['mizrak','Smolensk ayı mızrağı','sol','Smolensk kale kalkanı','Smolensk keteni',65],bahcesaray:['yay','Kırım yayı','govde','Bahçesaray pullu zırhı','Bahçesaray sahtiyanı',85],
orkapi:['kargi','Or Kapı süvari kargısı','bas','Or Kapı kürklü miğferi','Kırım göl tuzu',45],tebriz:['kilic','Tebriz şimşiri','govde','Tebriz çahar âyinesi','Tebriz halısı',180],
kazvin:['pala','Kazvin saray palası','bas','Kazvin kulahhudu','Kazvin minyatürü',140],isfahan:['kilic','İsfahan şimşiri','sol','İsfahan çelik kalkanı','İsfahan sırmalı kumaşı',165],
kahire:['kilic','Memlük kılıcı','bas','Memlük miğferi','Mısır keteni',95],sam:['kilic','Şam kılıcı','kol','Şam kakma kolluğu','Şam kumaşı',150],
kudus:['gurz','Kudüs topuzu','sol','Kudüs zeytin ağacı kalkanı','Zeytin ağacı tespihi',70],bagdat:['pala','Bağdat palası','govde','Bağdat halka zırhı','Bağdat hurma pekmezi',60],
erzurum:['balta','Erzurum teberi','kol','Erzurum zincir kolluğu','Oltu taşı tespih',110],trabzon:['yatagan','Trabzon kaması','bacak','Trabzon zincir dizliği','Trabzon gümüş işi',130],
sofya:['balta','Sofya dağ baltası','govde','Sofya keçe zırhı','Sofya gül yağı',140],kefe:['yay','Kefe yayı','sol','Kefe deri kalkanı','Kefe tereyağı',50],
amasya:['kilic','Amasya şehzade kılıcı','bas','Amasya şehzade tolgası','Amasya ipeği',100],roma:['kilic','Roma muhafız kılıcı','govde','Roma levha göğüslüğü','Oyma mermer heykelcik',150],
floransa:['cifte','Floransa uzun kılıcı','sol','Floransa resimli kalkanı','Floransa yünlüsü',120],napoli:['kilic','Napoli kılıcı','bas','Napoli celatası','Napoli mercanı',130],
cenova:['arbalet','Cenova kundaklı yayı','sol','Cenova pavezi','Cenova kadifesi',145],paris:['kilic','Paris kılıcı','govde','Paris jandarm zırhı','Paris eldiveni',120],
lyon:['kargi','Lyon şövalye kargısı','kol','Lyon levha kolçağı','Lyon ipeklisi',155],marsilya:['elbalta','Marsilya gemici baltası','bacak','Marsilya deri dizliği','Marsilya sabunu',60],
krakow:['pala','Krakov palası','govde','Krakov karacenası','Krakov gümüş kemeri',140],varsova:['kilic','Varşova hüsar kılıcı','bas','Varşova hüsar şişağı','Varşova balı',50],
lviv:['kargi','Lviv hüsar kargısı','kol','Lviv işlemeli kolluğu','Lviv sırma işlemesi',110],kazan:['yay','Kazan yayı','bacak','Kazan sahtiyan dizliği','Kazan çizmesi',90],
nijni:['elbalta','Volga baltası','sol','Nijni ahşap kalkanı','Volga havyarı',115],yaroslavl:['mizrak','Yaroslavl mızrağı','govde','Yaroslavl halka zırhı','Yaroslavl çanı',80],
pskov:['gurz','Pskov dilimli gürzü','sol','Pskov damla kalkanı','Pskov tütsülü balığı',45],ryazan:['pala','Ryazan bozkır palası','bas','Ryazan sınır miğferi','Ryazan bal şerbeti',45],
vologda:['kisayay','Vologda kayın yayı','govde','Vologda kürklü zırhı','Vologda danteli',95],hacitarhan:['yay','Hacıtarhan bozkır yayı','bacak','Hacıtarhan süvari dizliği','Hazar havyarı',125],
saraycik:['kisayay','Saraycık göçebe yayı','govde','Nogay deri zırhı','Nogay keçesi',50],azak:['yatagan','Azak kıyı yatağanı','bas','Azak gemici miğferi','Azak kurutulmuş balığı',45],
wilno:['kilic','Vilnius kılıcı','govde','Litvanya pullu zırhı','Litvanya kürkü',120],kiev:['pala','Kiev Kazak palası','bas','Kiev Kazak miğferi','Kiev işlemeli gömleği',70],
minsk:['elbalta','Minsk orman baltası','sol','Minsk ıhlamur kalkanı','Minsk ıhlamur balı',50],danzig:['ikielli','Danzig iki elli kılıcı','govde','Danzig levha zırhı','Danzig kehribarı',160],
poznan:['mizrak','Poznan mızrağı','kol','Poznan çelik kolluğu','Poznan kalay tası',65],konigsberg:['cifte','Töton kılıcı','bas','Töton miğferi','Königsberg kehribar tespihi',130],
riga:['arbalet','Riga kundaklı yayı','bacak','Riga çelik dizliği','Riga halatı',50],erdebil:['kilic','Erdebil kılıcı','bas','Erdebil kızıl tepeli miğferi','Erdebil halısı',185],
hemedan:['gurz','Hemedan boğa başlı gürzü','kol','Hemedan bazubandı','Hemedan derisi',75],resht:['yay','Gilan yayı','bacak','Reşt örme dizliği','Reşt ipeği',120]};
/* koruma ve fiyat: yuva → şehrin büyüklüğüne göre üç basamak */
var ZT={govde:[[20,3400],[26,6400],[32,10500]],bas:[[13,1500],[16,2700],[19,3900]],kol:[[7,850],[8,1200],[10,2000]],bacak:[[6,800],[8,1400],[9,1900]],sol:[[20,1200],[26,2700],[31,5400]]};
var buy=function(c){return cl((CITY_EK[c]&&CITY_EK[c].b)||1,1,3);};
/* bilinmeyen (sonradan eklenen) şehirde de ekran boş kalmaz */
var isi=function(c){return IS[c]||(CITIES[c]?['kilic',CITIES[c].ad+' kılıcı','govde',CITIES[c].ad+' zırhı',CITIES[c].ad+' işi',80]:null);};
function zirhKur(){Object.keys(CITIES).forEach(function(c){var x=isi(c),t=ZT[x[2]][buy(c)-1],z=t[0];if(ZIRHLAR['us_'+c])return;
  Object.defineProperty(ZIRHLAR,'us_'+c,{configurable:true,writable:true,enumerable:false,value:{ad:x[3],slot:x[2],z:z,b:R0(t[1]/6),f:t[1],kes:z+1,del:z,ag:Math.max(1,R0(z/9)),us:c}});});}
zirhKur();try{window.DONEM.turet.push(zirhKur);}catch(e){}

/* ================= DURUM ================= */
var ST=function(){var s=S.us71=S.us71||{};s.z=s.z||{};s.t=s.t||{};s.m=s.m||{};s.st=s.st||{};s.al=s.al||{};return s;};
var SEV=[0,3,8,16,30],SAD=['Yabancı','Tanıdık','Müşteri','Dost','Aileden'];
var puan=function(c){return (S.us71&&S.us71.t&&S.us71.t[c])||0;},sev=function(c){var p=puan(c),n=0;SEV.forEach(function(x,i){if(p>=x)n=i;});return n;};
function tani(c,n){if(!CITIES[c])return;var s=ST(),e=sev(c);s.t[c]=(s.t[c]||0)+n;if(sev(c)>e)try{toast('⚒ '+CITIES[c].ad+' ustası artık seni tanıyor: '+SAD[sev(c)]);}catch(x){}}
var SL=['bas','govde','kol','bacak','sol'],sA=function(w){return cl((w&&w.a)||0,0,100);},zA=function(k){return cl((S&&S.us71&&S.us71.z&&S.us71.z[k])||0,0,100);};
/* silah ve zırh gücüne eskimeyi kat */
var _ss=silahStat;silahStat=function(w){var L=_ss.apply(this,arguments),a=sA(w);return a?L.map(function(v){return R0(v*(1-.35*a/100));}):L;};
var _sd=silahDeger;silahDeger=function(w){return _sd.apply(this,arguments)*(1-.5*sA(w)/100);};
zirh=function(){return R0(['bas','govde','kol','bacak'].reduce(function(t,s){var k=S.donanim[s],Z=k&&ZIRHLAR[k];return t+(Z?Z.z*(1-.4*zA(k)/100):0);},0));};
var _ka=kalkan;kalkan=function(){var Z=_ka.apply(this,arguments),a=Z&&zA(S.donanim.sol);return a?Object.assign({},Z,{z:R0(Z.z*(1-.4*a/100))}):Z;};
var _sk=silahKalite;silahKalite=function(){var q=_sk.apply(this,arguments);return S&&S.sehir&&S.us71?Math.min(100,q+2*sev(S.sehir)):q;};
/* yay: eskirse zayıf, usta işiyse sert */
if(window.__ok62){var _os=window.__ok62.savas,_ob=window.__ok62.bitti;
  window.__ok62.savas=function(){var o=_os.apply(this,arguments),w=o&&window.__ok62.elde();if(w)o.has=R0(o.has*(w.us?1.12:1)*(1-.3*sA(w)/100));return o;};
  window.__ok62.bitti=function(o){var n=o&&o.at||0,w=n&&window.__ok62.elde();if(w)asinS(w,Math.min(8,1+n/6));return _ob.apply(this,arguments);};}

/* ================= ESKİME ================= */
var uyar=function(ad,e,y){if(e<35&&y>=35)toast('⚒ '+ad+' eskiyor, bir demirciye uğra.');else if(e<70&&y>=70)toast('⚒ '+ad+' iyice yıprandı! Tamir ettir.');};
function asinS(w,n){if(!w||w.t==='sopa')return;var e=sA(w);w.a=R0(cl(e+n*(w.ozel?.5:1),0,100)*10)/10;uyar(w.ad||SILAHLAR[w.t].ad,e,w.a);}
function asinZ(n){var s=ST();SL.forEach(function(l){var k=S.donanim[l];if(!k||!ZIRHLAR[k])return;var e=zA(k);s.z[k]=R0(cl(e+n,0,100)*10)/10;uyar(ZIRHLAR[k].ad,e,s.z[k]);});}
{var _dk=duelloKapat;duelloKapat=function(){var d=S&&S.duello,r;try{if(d&&d.bitti&&!d.as71&&!/^(ogretici|ogrreis)$/.test(d.tip||'')&&!d.ogr){d.as71=1;var y=d.yumruk||d.silahsiz;if(!y)asinS(S.donanim.silah,2+Math.min(3,(d.gerek||0)/5));asinZ(d.zafer?1.5:3);}}catch(e){if(window.console)console.error('us71 duello',e);}r=_dk.apply(this,arguments);return r;};}
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,once=sv&&sv.bitti,r=_sb.apply(this,arguments);try{if(sv&&!once&&!sv.ogr&&s!=='cekildi'){var n=Math.min(5,((sv.ilk||(sv.dusman&&sv.dusman.sayi)||20))/80);asinS(S.donanim.silah,2+n);asinZ((s==='zafer'?2:4)+n);}}catch(e){if(window.console)console.error('us71 savas',e);}return r;};}
/* usta işinin düellodaki payı */
{var _db=duelloBaslat;duelloBaslat=function(){var r=_db.apply(this,arguments);try{var d=S.duello,w=S.donanim.silah;if(d&&!d.us71&&!/^(ogretici|ogrreis)$/.test(d.tip||'')){d.us71=1;
  if(!d.yumruk&&!d.silahsiz&&w&&w.us&&sA(w)<70&&d.gerek>4){d.kalan--;d.gerek--;}
  var n=SL.filter(function(l){var k=S.donanim[l];return k&&ZIRHLAR[k]&&ZIRHLAR[k].us&&zA(k)<70;}).length;if(n){d.can+=4*n;d.canMax+=4*n;d.hasar=Math.max(1,R0((d.hasar||10)*(1-.03*n)));}}}catch(e){if(window.console)console.error('us71 duello bas',e);}return r;};}

/* ================= TAMİR ================= */
function parcalar(){var L=[],D=S.donanim||{};['silah','sirt'].forEach(function(l){var w=D[l];if(w&&typeof w==='object'&&SILAHLAR[w.t]&&w.t!=='sopa')L.push({l:l,ad:w.ad||(silahAd(w).replace(/ \(kalite.*$/,'')),a:sA(w),d:_sd(w)*.55,w:w});});
  SL.forEach(function(l){var k=D[l],Z=k&&ZIRHLAR[k];if(Z)L.push({l:l,ad:Z.ad,a:zA(k),d:(Z.f||Z.b*5||100)*.12,k:k});});return L;}
var bed=function(c){return !!(S.us71&&S.us71.bd&&S.us71.bd[c]);};
var ucret=function(p,c){return p.a<1||bed(c)?0:Math.max(4,R0((8+p.d)*p.a/100*(1-.06*sev(c))));};
var koyUcret=function(){var t=0;parcalar().forEach(function(p){if(p.a>30)t+=(8+p.d)*p.a/100*.3;});return t?Math.max(3,R0(t)):0;};
var yaz=function(p,a){if(p.w)p.w.a=a;else ST().z[p.k]=a;};
function tamir(l){var c=S.sehir,L=parcalar().filter(function(p){return p.a>=1&&(l==='hep'||p.l===l);}),f=L.reduce(function(t,p){return t+ucret(p,c);},0);if(!L.length||S.para<f||S.aktif)return false;S.para-=f;L.forEach(function(p){yaz(p,0);});tani(c,1);try{SFX.para&&SFX.para();}catch(e){}toast(L.length>1?'⚒ '+L.length+' parça yenilendi':'⚒ '+L[0].ad+' yenilendi');return true;}
function koyTamir(){var f=koyUcret();if(!f||S.para<f)return null;S.para-=f;parcalar().forEach(function(p){if(p.a>30)yaz(p,Math.max(30,R0(p.a/2)));});return 'Köy demircisi eğrileri düzeltti, ağızları biledi ('+f+' akçe). Yarım iş; tam tamir için şehre uğra.';}
{var _kh=koyHTML;koyHTML=function(){var h=_kh.apply(this,arguments);try{var f=koyUcret();if(!f)return h;var b='<button class="chip" data-a="yerSec" data-k="tamir71" '+(S.para>=f?'':'disabled')+'>🔧 Köy demircisi · '+f+' akçe<small>Ucuz ama yarım tamir.</small></button>';return h.replace(/<button class="chip exit"/,function(m){return b+m;});}catch(e){return h;}};}
{var _ks=koySec;koySec=function(k){return k==='tamir71'?koyTamir():_ks.apply(this,arguments);};}

/* ================= USTA İŞİ: AL, SAT ================= */
function ustaSilah(c){var x=isi(c);return {t:x[0],q:Math.min(98,62+8*buy(c)+3*sev(c)),ad:x[1],us:c};}
var silahF=function(c){return R0(_sd(ustaSilah(c))*5.5*(1-.03*sev(c))/10)*10;},zirhF=function(c){return R0(ZIRHLAR['us_'+c].f*(1-.03*sev(c))/10)*10;};
var uzak=function(a,b){var A=CITIES[a],B=CITIES[b];if(!A||!B||A.lat==null)return 8;var x=(A.lon-B.lon)*Math.cos((A.lat+B.lat)/2*Math.PI/180),y=A.lat-B.lat;return Math.sqrt(x*x+y*y);};
var HEYBE=24,hafta=function(){return Math.floor((S.gun||0)/7);},stok=function(c){var s=ST().al[c];return 4+2*buy(c)-(s&&s[0]===hafta()?s[1]:0);};
var malF=function(c){return R0(isi(c)[5]*(1-.02*sev(c)));},heybe=function(){var s=ST().m;return Object.keys(s).reduce(function(t,c){return t+(s[c]||0);},0);};
var doy=function(c){var s=ST().st[c];return s?Math.max(0,s[1]-(S.gun-s[0])/3):0;};
var satF=function(m,c){return R0(isi(m)[5]*(.82+Math.min(.55,uzak(m,c)/36))*Math.max(.45,1-.05*doy(c)));};
function al(ne){var c=S.sehir,f,s=ST();if(S.aktif)return;
  if(ne==='silah'){f=silahF(c);if(S.para<f)return;S.para-=f;S.kiliclar=S.kiliclar||[];var w=ustaSilah(c);silahYerles(w);toast('⚔ '+w.ad+' kuşandın');gunlukYaz(w.ad+' aldın ('+f+' akçe).');tani(c,2);}
  else if(ne==='zirh'){f=zirhF(c);if(S.para<f)return;S.para-=f;var k='us_'+c,Z=ZIRHLAR[k];S.canta=S.canta||[];if(S.donanim[Z.slot])S.canta.push(S.donanim[Z.slot]);S.donanim[Z.slot]=k;s.z[k]=0;toast('🛡 '+Z.ad+' üstünde');gunlukYaz(Z.ad+' aldın ('+f+' akçe).');tani(c,2);}
  else{f=malF(c);if(S.para<f||stok(c)<1||heybe()>=HEYBE)return;S.para-=f;s.m[c]=(s.m[c]||0)+1;s.al[c]=s.al[c]&&s.al[c][0]===hafta()?[hafta(),s.al[c][1]+1]:[hafta(),1];}
  try{SFX.para&&SFX.para();}catch(e){}}
function sat(m){var c=S.sehir,s=ST();if(S.aktif||!s.m[m]||m===c)return;var f=satF(m,c);s.m[m]--;if(!s.m[m])delete s.m[m];S.para+=f;s.st[c]=[S.gun,doy(c)+1];try{kazan('ticaret',2);SFX.para&&SFX.para();}catch(e){}}

/* ================= EKRAN ================= */
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var ust=function(){var c=S.sehir,n=sev(c);return '<button class="m285b" data-us71="">‹ '+(S.panel==='pazar'?'Pazar':'Demirci')+'</button><div class="ok6u">💰 <b>'+fmt(S.para)+'</b> · ⚒ Usta seni <b>'+SAD[n]+'</b> bilir'+(n<4?' <small>('+puan(c)+'/'+SEV[n+1]+')</small>':'')+'</div>';};
/* usta işinin resmi oyun_76'dan gelir; yoksa eski simge kalır */
var rs=function(n,c){try{return window.__rs76&&window.__rs76.esya(n,c);}catch(e){return '';}};
function satir(res,ad,not,dug,data,kap,alt){return '<div class="ok6k us7k"><div class="ok6r">'+res+'</div><div class="ok6b"><b>'+E(ad)+'</b><small>'+not+'</small></div><button '+data+' '+(kap?'disabled':'')+'>'+dug+(alt?'<small>'+alt+'</small>':'')+'</button></div>';}
function ustaHTML(){var c=S.sehir,x=isi(c),w=ustaSilah(c),Z=ZIRHLAR['us_'+c],mes=!!S.aktif,s=ST(),D=S.donanim||{},f1=silahF(c),f2=zirhF(c),f3=malF(c),st=stok(c),yay=typeof yayMi==='function'&&yayMi(w);
  var varS=[D.silah,D.sirt].concat(S.kiliclar||[]).some(function(q){return q&&q.us===c&&q.q>=w.q;}),varZ=D[Z.slot]==='us_'+c||(S.canta||[]).indexOf('us_'+c)>=0;
  var M=Object.keys(s.m).filter(function(m){return m!==c&&s.m[m]>0&&CITIES[m];}).sort(function(a,b){return satF(b,c)-satF(a,c);});
  return '<div class="pz51 ic ok62 us71">'+ust()+
   satir(rs('silah',c)||silahSvg(w.t,w.q),w.ad,'Kalite '+w.q+' · '+(yay?'savaşta oku %12 sert vurur':'düelloda bir vuruş az ister'),varS?'Sende':fmt(f1),'data-us71="silah"',varS||mes||S.para<f1,varS?'':'akçe')+
   satir(rs('zirh',c)||zirhIkon(Z),Z.ad,SLOTAD[Z.slot]+' · koruma '+Z.z+' · düelloda +4 can',varZ?'Sende':fmt(f2),'data-us71="zirh"',varZ||mes||S.para<f2,varZ?'':'akçe')+
   satir(rs('mal',c)||'<i class="us7i">🎁</i>',x[4],'Bu hafta '+Math.max(0,st)+' tane · sende '+(s.m[c]||0)+' · uzakta daha pahalı',fmt(f3),'data-us71="mal"',mes||S.para<f3||st<1||heybe()>=HEYBE,'akçe')+
   (M.length?'<h5 class="us7h">Heybendekiler ('+heybe()+'/'+HEYBE+')</h5>'+M.slice(0,3).map(function(m){var f=satF(m,c),k=f-isi(m)[5];return satir(rs('mal',m)||'<i class="us7i">📦</i>',isi(m)[4]+' ×'+s.m[m],E(CITIES[m].ad)+' işi · <span class="'+(k>=0?'y':'k')+'">'+(k>=0?'+':'−')+Math.abs(k)+'</span>','Sat '+fmt(f),'data-us71="sat" data-m="'+m+'"',mes,'');}).join('')+(M.length>3?'<p class="note">ve '+(M.length-3)+' çeşit daha</p>':''):'<p class="note">Bu üç iş yalnız '+E(CITIES[c].ad)+' ustalarından çıkar.</p>')+'</div>';}
function tamirHTML(){var c=S.sehir,L=parcalar(),mes=!!S.aktif,top=0,n=0;L.forEach(function(p){if(p.a>=1){n++;top+=ucret(p,c);}});var IK={silah:'⚔',sirt:'🏹',bas:'⛑',govde:'🛡',kol:'💪',bacak:'🦵',sol:'🛡'};
  return '<div class="pz51 ic ok62 us71">'+ust()+(L.length?L.map(function(p){var d=R0(100-p.a),f=ucret(p,c);return '<div class="ok6k us7t"><i class="us7i">'+IK[p.l]+'</i><div class="ok6b"><b>'+E(p.ad)+'</b><u class="us7b"><i style="width:'+d+'%;background:'+(d>65?'#7ccf7a':d>30?'#e6bd62':'#e0664f')+'"></i></u></div><button data-us71="tamir" data-m="'+p.l+'" '+(p.a<1||mes||S.para<f?'disabled':'')+'>'+(p.a<1?'Sağlam':f?fmt(f):'Tamir')+'</button></div>';}).join('')+
   (n>1?'<div class="ok6o us7a"><button data-us71="tamir" data-m="hep" '+(mes||S.para<top?'disabled':'')+'>Hepsini tamir et<small>'+(top?fmt(top)+' akçe':'ustadan')+'</small></button></div>':'')+'<p class="note">'+(bed(c)?'Bu usta senden para almaz.':'Dövüştükçe eskir. Köyde ucuz ama yarım, şehirde tam tamir edilir.')+'</p>':'<p class="note">Üzerinde tamir edilecek silah ya da zırh yok.</p>')+'</div>';}
window.__us71={IS:IS,isi:isi,sev:sev,tani:tani,SAD:SAD,ST:ST,asinS:asinS,asinZ:asinZ,sA:sA,zA:zA,parcalar:parcalar,tamir:tamir,koyTamir:koyTamir,koyUcret:koyUcret,ucret:ucret,ustaSilah:ustaSilah,silahF:silahF,zirhF:zirhF,malF:malF,satF:satF,al:al,sat:sat,stok:stok,yeni:function(k){if(S&&S.us71&&S.us71.z)delete S.us71.z[k];},html:{usta:ustaHTML,tamir:tamirHTML}};
/* envanterde durum satırı */
{var _ed=esyaDetay;esyaDetay=function(id){var h=_ed.apply(this,arguments);try{var a=null,s=id.slice(2),D=S.donanim;if(id==='s_silah'||id==='s_sirt')a=D[s]&&sA(D[s]);else if(id.slice(0,2)==='s_'&&D[s]&&ZIRHLAR[D[s]])a=zA(D[s]);else if(/^w\d/.test(id))a=sA(S.kiliclar[+id.slice(1)]);else if(/^z\d/.test(id))a=zA(S.canta[+id.slice(1)]);
  if(a==null||!h)return h;return h.replace('<div class="ebt">',statSatir('Sağlamlık',R0(100-a),100,a>65?'#e0664f':a>35?'#e6bd62':'#7ccf7a')+'<div class="ebt">');}catch(e){return h;}};}
if(typeof document==='undefined'||!document.body||!document.head)return;
var _pi=panelIcerik;panelIcerik=function(k){try{if(S&&(k==='demirci'||k==='pazar')&&(UI.us71==='usta'||k==='demirci'&&UI.us71==='tamir'))return UI.us71==='usta'?ustaHTML():tamirHTML();}catch(e){if(window.console)console.error('us71',e);}
  var h=_pi.apply(this,arguments);try{if(typeof h!=='string')return h;
   if(k==='demirci'&&h.indexOf('class="m285g"')>=0){var L=parcalar().filter(function(p){return p.a>=35;}).length;h=h.replace(/(<div class="m285g">[\s\S]*?)<\/div>/,function(m,a){return a+'<button data-us71="tamir"><i>🔧</i><b>Tamir</b><small>'+(L?L+' parça eskimiş':'bileme, onarma')+'</small></button><button data-us71="usta"><i>🌟</i><b>Usta işi</b><small>'+E(CITIES[S.sehir].ad)+' işi</small></button></div>';});}
   else if(k==='pazar')h=h.replace('<div class="p5a">','<div class="p5a"><button data-us71="usta">🌟<small>Usta işi</small></button>');}catch(e){}return h;};
var _r=render;render=function(){try{if(S){if(S.panel!=='demirci'&&S.panel!=='pazar')UI.us71=null;if(S.yeniSilah&&!S.yeniSilah.t71){S.yeniSilah.t71=1;tani(S.sehir,2);}}}catch(e){}return _r.apply(this,arguments);};
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-us71]');if(!b||b.disabled||!S||S.ekran!=='oyun')return;ev.preventDefault();ev.stopImmediatePropagation();var k=b.dataset.us71,m=b.dataset.m;
  if(k==='')UI.us71=null;else if(k==='usta')UI.us71='usta';else if(k==='tamir'&&!m)UI.us71='tamir';else if(k==='tamir')tamir(m);else if(k==='sat')sat(m);else al(k);
  try{kaydet();}catch(e){}render();},true);
var st=document.createElement('style');st.textContent='.us71 .us7i{font-style:normal;font-size:30px;line-height:1;text-align:center;display:block}.us71 .ok6r svg{max-width:44px;height:50px}.us71 .us7k .ok6r{display:flex;align-items:center;justify-content:center}.us71 .ok6u small{font-size:12px;color:var(--muted)}.us7h{margin:2px 0 -2px!important;font-size:14px;color:var(--accent);text-align:center}.us71 .us7t{grid-template-columns:34px 1fr 88px;padding:4px 8px}.us71 .us7t .us7i{font-size:22px}html body #app .us71 .us7t button{min-height:42px}.us7b{display:block;height:7px;border-radius:4px;background:rgba(0,0,0,.45);overflow:hidden;margin-top:5px;text-decoration:none}.us7b i{display:block;height:100%}.us71 .us7a{grid-template-columns:1fr}.us71 .y{color:#8fe08a}.us71 .k{color:#ffa08c}';document.head.appendChild(st);
})();
