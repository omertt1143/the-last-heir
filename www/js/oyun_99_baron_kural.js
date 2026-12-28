/* BARONLUK KURALLARI (window.__bk99, durum S.bk99; Ömer, 28 Aralık: "önerdiklerini uygula"). Ekranı oyun_99_baron çizer.
   reis {şehir: tayfadan ayrılan adam + pay, zy son ziyaret, gn son gönül alma} · isl {şehir: {k,lv,kap}} · kol {baron: {şehir: adam}} · har [yoldaki gruplar]
   Zar yoktur: savunmanın gerçek sayısı şehirden ve aydan çıkar (g()), ekranda aralığı yazar. Hafta işi gün%7=2'dedir. */
(function(){
if(typeof window==='undefined'||window.__bk99||!window.__baron138||!window.__y155||!window.__sr187)return;
var B8=window.__baron138,Y5=window.__y155,SR=window.__sr187,R0=Math.round,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},fm=function(n){return fmt(R0(n));};
var Y=function(){var y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};y.cete=y.cete||{};return y;},D=function(){var d=S.bk99=S.bk99||{};d.reis=d.reis||{};d.isl=d.isl||{};d.kol=d.kol||{};d.har=d.har||[];return d;};
var benim=function(c){return sahipOf(c)==='oyuncu';},hep=function(){var y=Y();return Object.keys(y.lider).filter(function(c){return y.lider[c]&&CITIES[c];});},b=function(c){return (CITY_EK[c]||{}).b||1;},A=function(c){return CITIES[c].ad;};
var g=function(k,n){return (hsh('bk99'+k)>>>3)%n;},C=function(c){var y=Y();return y.cete[c]=y.cete[c]||{lider:kulIsim(c).h[g(c,kulIsim(c).h.length)],n:10,il:0,tefeci:g('t'+c,2)===0,son:-9};},isi=function(n){Y().heat=cl(Y().heat+n,0,100);};
function haber(m,onem){try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m:m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,90));}catch(e){}}
function kart(bas,satir,odul){if(!S.hikayeKart)S.hikayeKart={varis:'bilgi',baslik:bas,satir:satir,odul:odul,dugme:'Tamam'};}
/* ---------- unvan: çetenin başında olduğun bütün şehirler sayılır (kendi şehrin de) ---------- */
var sv=function(){var n=hep().length;return n>=7?3:n>=5?2:n>=3?1:0;},YUZ=[0,0,.15,.3],ISI=[0,0,2,5],kor=function(){return sv()>=2?250:500;},enSv=function(){return [1,2,3,3][sv()];};
/* büyük şehir (b≥3) içeriden ancak beş şehirde sözü geçene düşer */
var soz=function(){var o={};hep().forEach(function(c){o[c]=1;});mulkler().forEach(function(c){o[c]=1;});return Object.keys(o).length;},buyukOk=function(c){return b(c)<3||soz()>=5;};
/* ---------- sokak reisi ---------- */
var HUY={sadik:['Sadık','küsmesi yarı hızla olur'],ac:['Açgözlü','payına çok bakar'],kibir:['Kibirli','ayda bir uğramanı ister'],pek:['Gözü pek','baskında ve saldırıda +%10 güç']},HK=Object.keys(HUY),huy=function(m){return HK[g('h'+m.id,4)];};
var PAY=[['Az pay',.1,-4],['Adil pay',.2,0],['Bol pay',.3,4]],reis=function(c){return D().reis[c]||null;};
function ata(c,id){var s=SR.ST(),m=s.adam.filter(function(x){return x.id===id;})[0];if(!m||m.durum!=='bos'||!Y().lider[c]||reis(c))return null;s.adam=s.adam.filter(function(x){return x!==m;});D().reis[c]=Object.assign({},m,{pay:1,zy:S.gun,gn:-99,uy:0});return '👤 '+m.ad+' artık '+A(c)+' sokaklarının başında.';}
function geriAl(c){var m=reis(c),s=SR.ST();if(!m||s.adam.length>=SR.kapasite())return null;delete D().reis[c];['pay','zy','gn','uy'].forEach(function(k){delete m[k];});m.durum='bos';m.is=null;s.adam.push(m);return '👤 '+m.ad+' tayfana döndü.';}
function gonul(c){var m=reis(c);if(!m||S.para<200||S.gun-m.gn<10)return null;S.para-=200;m.gn=S.gun;m.sad=Math.min(100,m.sad+15);m.uy=0;return '🎁 '+m.ad+' armağanını aldı. Sadakat +15.';}
var kolG=function(c){var m=reis(c);return m?(1+.06*m.kol)*(huy(m)==='pek'?1.1:1):1;},savun=function(c){return R0(C(c).n*kolG(c)+(S.sehir===c&&!S.aktif?8:0));};
/* ---------- işletme ---------- */
var liman=function(c){try{return !!window.__dnz['var'](c);}catch(e){return false;}};
var ISL={kumar:{ad:'Kumarhane',ik:'🎲',f:1200,g:function(c){return 50+18*b(c);},isi:1.2,at:0,not:'zengin şehirde iyi kazandırır'},depo:{ad:'Kaçak deposu',ik:'📦',f:900,g:function(c){return (liman(c)?68:32)+8*b(c);},isi:.8,at:0,not:'limanda iyi kazandırır'},
 koruma:{ad:'Koruma düzeni',ik:'🛡',f:700,g:function(c){return R0(C(c).n*1.8);},isi:0,at:-1,not:'adamın çoksa iyi kazandırır'},tefe:{ad:'Tefeci dükkânı',ik:'💸',f:1500,g:function(c){return 72+11*b(c);},isi:.4,at:2,not:'her yerde kazandırır, halkı kızdırır'}},KAT=[0,1,1.6,2.3];
var islF=function(k,lv){return R0(ISL[k].f*[1,1.3,1.9][lv]/50)*50;},islG=function(c,k,lv){return R0(ISL[k].g(c)*KAT[lv]);},isl=function(c){return D().isl[c]||null;};
function kur(c,k){var i=isl(c),lv=i?i.lv:0;if(!Y().lider[c]||(i&&i.k!==k)||lv>=enSv()||S.para<islF(k,lv)||!(S.sehir===c||reis(c)))return null;S.para-=islF(k,lv);if(i)i.lv++;else D().isl[c]={k:k,lv:1,kap:0};return ISL[k].ik+' '+A(c)+': '+(lv?'işletme büyüdü, seviye '+(lv+1)+'.':ISL[k].ad+' açıldı.');}
var devF=function(c){var i=isl(c),t=0;if(!i)return 0;for(var l=0;l<i.lv;l++)t+=islF(i.k,l);return R0(t*.4);};
function devret(c){var i=isl(c);if(!i)return null;var p=devF(c);S.para+=p;delete D().isl[c];return '🤝 '+A(c)+': '+'işletme devredildi. +'+fm(p)+' akçe.';}
/* ---------- haftalık para ---------- */
function taban(c){var K=C(c),say=hep().length,h=R0((window.__bcM?window.__bcM('harac'):1)*K.n*2.1*(K.tefeci?1.3:1)*(1+b(c)*.1)/(1+.04*Math.max(0,say-1))*(window.__hz99?window.__hz99.yari(c):1))-R0(5*b(c));return h+(benim(c)?R0(K.n*3):R0(K.n*B8.HAR[B8.har(c)].m));}
function ekG(c){var i=isl(c),m=reis(c),t=taban(c),is=i&&!(i.kap>S.gun)?islG(c,i.k,i.lv):0,br=t+is,un=R0(br*YUZ[sv()]),el=m?R0(br*.05*m.el):0,pay=m?R0(br*PAY[m.pay][1]):0;return {is:is,un:un,el:el,pay:pay,net:is+un+el-pay};}
var gelir=function(c){return taban(c)+ekG(c).net;};
function hafta(){var H=hep();if(!H.length)return;var top=0;H.forEach(function(c){var h=0,e=ekG(c),i=isl(c),m=reis(c);top+=e.net;if(i&&!(i.kap>S.gun)){h+=ISL[i.k].isi*i.lv;if(!benim(c)){var I=B8.is(c);I.ates=cl(I.ates+ISL[i.k].at,0,100);}}
  if(m){h-=m.kilit*.4;if(m.kol>=3)C(c).n=Math.min(50,C(c).n+1);sadakat(c,m);}window.__ar99.cete(c,h);window.__ar99.ekle(c,-ISI[sv()]);});
 if(top){S.para=Math.max(0,S.para+top);haber('🕳 Sokak kasası: işletmeler, unvan ve reis payları '+(top>0?'+':'−')+fm(Math.abs(top))+' akçe.');}}
var degis=function(m,c){var h=huy(m),d=PAY[m.pay][2];if(h==='ac')d-=1;if(S.gun-m.zy<=7)d+=2;if(h==='kibir'&&S.gun-m.zy>30)d-=3;if(window.__ar99.oku(c)>=70)d-=2;if(d<0&&h==='sadik')d=-Math.ceil(-d/2);return d;};
function sadakat(c,m){m.sad=cl(m.sad+degis(m,c),0,100);if(m.sad<=10)return ihanet(c,m);if(m.sad<30&&!m.uy){m.uy=1;haber('👤 '+A(c)+' reisi sana küsüyor. Payını artır ya da gönlünü al, yoksa satar.');}if(m.sad>=40)m.uy=0;}
/* küsen reis: düşman baron varsa sokağı ona açar, yoksa subaşıya konuşur */
function ihanet(c,m){var z=Y5.Z(),r=Y5.RIV.filter(function(x){return z.rak[x.id].du==='dusman'&&ter(x.id).length;})[0];delete D().reis[c];
 if(r&&!benim(c)){D().kol[r.id][c]=C(c).n;kaybet(c);haber('🐍 '+m.ad+' seni sattı. '+A(c)+' sokakları düştü. Artık '+r.ad+' adına çalışıyor.');}else{C(c).n=Math.max(3,R0(C(c).n*.6));window.__ar99.ekle(c,15);haber('🐍 '+m.ad+' seni sattı. '+A(c)+' çetesinden adamlar yakalandı, aranma +15.');}
 kart('İhanet',[m.ad+' uzun süredir küskündü.',r&&!benim(c)?'Gece sokağın kapılarını '+r.ad+' adamlarına açtı.':'Bir gece subaşının kapısını çaldı ve bildiklerini anlattı.'],'Küsen reisin payını artır ya da gönlünü al.');}
function kaybet(c){Y().lider[c]=false;delete D().isl[c];delete D().reis[c];}
/* ---------- rakiplerin sokakları ---------- */
function ter(id){var d=D(),r=Y5.RIV.filter(function(x){return x.id===id;})[0],y=Y();if(!r)return [];
 if(!d.kol[id]){var K=d.kol[id]={},al={};Object.keys(d.kol).forEach(function(i){Object.keys(d.kol[i]).forEach(function(c){al[c]=1;});});Y5.RIV.forEach(function(x){if(x.id!==id)al[x.c]=1;});
  /* oyuncunun tuttuğu sokağa yerleşmez: her baron üç sokakla başlar */[r.c].concat(Object.keys(CITIES).filter(function(c){return c!==r.c&&!al[c];}).sort(function(p,q){return Math.hypot(CITIES[p].x-CITIES[r.c].x,CITIES[p].y-CITIES[r.c].y)-Math.hypot(CITIES[q].x-CITIES[r.c].x,CITIES[q].y-CITIES[r.c].y);})).filter(function(c){return !y.lider[c]&&!benim(c);}).slice(0,3).forEach(function(c){K[c]=12+b(c)*4+g('n'+c,6);});}
 Object.keys(d.kol[id]).forEach(function(c){if(y.lider[c]||!CITIES[c])delete d.kol[id][c];});return Object.keys(d.kol[id]);}
var kimin=function(c){return Y5.RIV.filter(function(r){return ter(r.id).indexOf(c)>=0;})[0]||null;},gercek=function(n,c){return n*(.88+.24*g(c+'|'+Math.floor(S.gun/30),100)/99);},ara=function(n){return [Math.floor(n*.88),Math.ceil(n*1.12)];};
var sonu=function(P,n){var a=ara(n);return P>=a[1]?'y':P<a[0]?'k':'o';},grup=function(c){return Math.max(0,C(c).n-5);},vur=function(c,k){return R0(k*kolG(c));};
var yolda=function(c){return D().har.some(function(h){return h.f===c&&h.t==='git';});};
function saldir(f,c){var r=kimin(c),k=grup(f),z=Y5.Z();if(!r||!Y().lider[f]||k<5||yolda(f)||S.aktif)return null;var R=z.rak[r.id];if(R.du==='dost'||ter(r.id).length<2)return null;var eski=R.du;C(f).n-=k;D().har.push({t:'git',r:r.id,f:f,c:c,n:k,p:vur(f,k),bit:S.gun+gunSayisi(f,c)});
 if(eski!=='dusman'){R.du='dusman';R.il=-40;R.sal=0;R.pus=0;if(eski==='baris')Y().saygi=Math.max(0,Y().saygi-10);}if(z.bek&&z.bek.r===r.id)z.bek=null;return '⚔ '+k+' adam '+A(c)+' sokaklarına yürüdü. '+gunSayisi(f,c)+' günde varırlar.'+(eski==='baris'?' Barışı bozdun: saygı −10.':'');}
function takviye(f,c,k){if(!Y().lider[f]||!Y().lider[c]||f===c||C(f).n-k<3||S.aktif)return null;C(f).n-=k;D().har.push({t:'tak',f:f,c:c,n:k,bit:S.gun+gunSayisi(f,c)});return '👥 '+k+' adam '+A(c)+' yolunda; '+gunSayisi(f,c)+' günde varırlar.';}
function al(c,n){var y=Y(),K=C(c);y.lider[c]=true;K.n=cl(n,3,50);}
/* düşman baronun aylık baskını: en zayıf sokağa, altı gün önceden haber alınır (oyun_13 çağırır) */
var guc=function(r,R){return R0(Math.min(45,(16+(R.sal||0)*1.5)*(.7+.15*ter(r.id).length)));};
function baskin(r,R){if(R.du!=='dusman')return;if(!ter(r.id).length){R.du='baris';R.bitti=1;return;}var L=Y5.led().sort(function(p,q){return savun(p)-savun(q);});if(!L.length||D().har.some(function(h){return h.t==='gelen'&&h.r===r.id;}))return;var c=L[0];R.sal=(R.sal||0)+1;D().har.push({t:'gelen',r:r.id,c:c,n:guc(r,R),bit:S.gun+6});haber('🚨 '+r.ad+' adamlarını topladı. Baskın 6 gün sonra, hedef '+A(c)+'.');}
function var_(h){var z=Y5.Z(),r=Y5.RIV.filter(function(x){return x.id===h.r;})[0],R=r&&z.rak[r.id],y=Y();
 if(h.t==='tak'||h.t==='don'){var e=y.lider[h.c]?h.c:hep()[0];if(e)C(e).n=Math.min(50,C(e).n+h.n);if(h.t==='tak'&&e)haber('👥 '+h.n+' adam '+A(e)+' sokaklarına vardı.');return;}
 if(h.t==='gelen'){if(!y.lider[h.c]||R.du!=='dusman')return;var P=gercek(h.n,h.c),S0=savun(h.c),K=C(h.c);
  if(S0>=P){z.stat.puskur++;y.saygi+=5;R.pus=(R.pus||0)+1;K.n=Math.max(3,R0(K.n*(1-.2*P/S0)));try{SR.puan(8);}catch(e){}if(R.pus>=3){R.du='baris';R.sal=0;R.pus=0;haber('🛡 '+A(h.c)+' yine dayandı. '+r.ad+' barış istedi.');}else haber('🛡 '+A(h.c)+' baskını püskürttü. Saygı +5.');}
  else{z.stat.basildi++;var i=isl(h.c),ceza=Math.min(S.para,300);S.para-=ceza;window.__ar99.ekle(h.c,8);if(P>S0*1.5){D().kol[r.id][h.c]=R0(h.n*.8);kaybet(h.c);haber('💥 '+A(h.c)+' sokakları düştü. Artık '+r.ad+' adına çalışıyor.');kart('Bir sokak düştü',[r.ad+' kalabalık geldi, adamların tutamadı.',A(h.c)+' artık onun.'],'Geri almak için Yeraltı › Rakip baronlar');}
   else{K.n=Math.max(3,R0(K.n*.7));if(i){i.kap=S.gun+14;}haber('💥 '+A(h.c)+' sokakları basıldı. Adam kaybın var, −'+ceza+' akçe.'+(i?' İşletmen 14 gün kapalı.':''));}}return;}
 /* git: bizim saldırımız */
 var n=(D().kol[h.r]||{})[h.c];if(n==null||y.lider[h.c]||R.du!=='dusman'){D().har.push({t:'don',f:h.c,c:h.f,n:h.n,bit:S.gun+gunSayisi(h.c,h.f)});haber('👥 '+A(h.c)+' yolundaki adamların geri dönüyor.');return;}
 var Q=h.p+(S.sehir===h.c&&!S.aktif?8:0),G=gercek(n,h.c);
 if(Q>=G){var kal=Math.max(3,R0(h.n*(1-.45*G/Q)));delete D().kol[h.r][h.c];al(h.c,kal);y.saygi+=12;window.__ar99.ekle(h.c,6);try{SR.puan(15);itibarEkle(20);}catch(e){}haber('🏴 '+A(h.c)+' sokakları senin! '+(h.n-kal)+' adam kaybettin, saygı +12.');kart('Sokak el değiştirdi',[A(h.c)+' köşelerinde artık senin adamların duruyor.',ter(h.r).length===1?r.ad+' son sokağına çekildi. Oraya kendin git ve hesaplaş.':r.ad+' bunu unutmaz.'],kal+' adam '+A(h.c)+' sokaklarında kaldı');}
 else{var s=R0(h.n*.35);D().kol[h.r][h.c]=Math.max(6,R0(n*(1-.4*Q/G)));window.__ar99.ekle(h.c,6);if(s)D().har.push({t:'don',f:h.c,c:h.f,n:s,bit:S.gun+gunSayisi(h.c,h.f)});haber('💥 '+A(h.c)+' saldırısı kırıldı: '+(h.n-s)+' adam kaybettin.');}}
/* ---------- son hesaplaşma: baronun tek sokağı kaldıysa orada teke tek ---------- */
var sartH=function(id){var T=ter(id),c=T[0],can=S.can==null?100:S.can;return [[S.sehir===c&&!S.aktif,A(c)+' şehrinde ol',''],[can>50,'can 50 üstü',R0(can)],[Y().saygi>=60,'saygı 60',R0(Y().saygi)]];};
function hesap(id){var T=ter(id),r=Y5.RIV.filter(function(x){return x.id===id;})[0];if(T.length!==1||S.aktif||S.savas||S.duello||S.enc||Y5.Z().rak[id].du==='dost'||!sartH(id).every(function(x){return x[0];}))return false;duelloBaslat({tip:'baron99',ad:r.ad,hasar:18,sure:2.7,ek:2,c:T[0],r:id});kaydet();render();return true;}
var _db=duelloBitir;duelloBitir=function(z){var d=S.duello;if(!(d&&d.tip==='baron99'))return _db.apply(this,arguments);var p=snap(),y=Y(),r=Y5.RIV.filter(function(x){return x.id===d.r;})[0],R=Y5.Z().rak[d.r];d.bitti=true;d.zafer=z;
 if(z){var n=(D().kol[d.r]||{})[d.c]||10;D().kol[d.r]={};al(d.c,R0(n*.6));R.du='baris';R.bitti=1;R.sal=0;y.saygi+=40;S.para+=1500;itibarEkle(80);D().har=D().har.filter(function(h){return !(h.t==='gelen'&&h.r===d.r);});try{SR.puan(40);}catch(e){}d.sonMetin='🏴 '+r.ad+' yere serildi. Adamları bıçaklarını önüne bıraktı: '+A(d.c)+' sokakları senin, kasasından 1.500 akçe çıktı.';}
 else{S.can=Math.max(5,(S.can==null?100:S.can)-30);var a=Math.min(S.para,400);S.para-=a;y.saygi=Math.max(0,y.saygi-10);R.du='dusman';d.sonMetin='💥 '+r.ad+' seni yere serdi. Can −30, '+a+' akçe ve saygı −10.';}d.chg=fark(p);};
function baris(id){var R=Y5.Z().rak[id];if(R.du!=='dusman'||S.para<800)return null;S.para-=800;R.du='baris';R.sal=0;R.pus=0;R.il=0;D().har=D().har.filter(function(h){return !(h.t==='gelen'&&h.r===id);});return '🕊 Barış yapıldı. Yürüyen adamlar geri çağrıldı.';}
/* ---------- reisi olan şehre uzaktan emir ---------- */
function emir(c,k){var m=reis(c),I=B8.is(c);if(!m||S.aktif||S.sehir===c||!Y().lider[c])return null;
 if(k==='topla'){if(S.para<300||C(c).n>=50)return null;S.para-=300;C(c).n=Math.min(50,C(c).n+4);return '➕ '+A(c)+' reisi dört adam buldu.';}
 if(benim(c))return null;
 if(k==='ayak'){if(S.para<120||I.son===S.gun)return null;S.para-=120;I.son=S.gun;I.ates=cl(I.ates+8+m.el,0,100);window.__ar99.ekle(c,3);return '📣 '+A(c)+' reisi halkı kızdırıyor. Öfke +'+(8+m.el)+'.';}
 if(k==='silah'){if(S.para<250||I.hazir>=100)return null;S.para-=250;I.hazir=cl(I.hazir+15,0,100);window.__ar99.ekle(c,5);return '🗡 '+A(c)+' reisi çeteye silah dağıttı.';}return null;}
var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.yeralti){var d=D();Object.keys(d.reis).forEach(function(c){if(!Y().lider[c])delete d.reis[c];else if(S.sehir===c)d.reis[c].zy=S.gun;});Object.keys(d.isl).forEach(function(c){if(!Y().lider[c])delete d.isl[c];});
 var V=d.har.filter(function(h){return S.gun>=h.bit;});if(V.length){d.har=d.har.filter(function(h){return S.gun<h.bit;});V.forEach(var_);}if(S.gun%7===2)hafta();}}catch(e){if(window.console)console.error('bk99',e);}return r;};
window.__bk99={guc:guc,D:D,hep:hep,sv:sv,YUZ:YUZ,ISI:ISI,kor:kor,enSv:enSv,soz:soz,buyukOk:buyukOk,HUY:HUY,huy:huy,PAY:PAY,reis:reis,ata:ata,geriAl:geriAl,gonul:gonul,degis:degis,ISL:ISL,isl:isl,islF:islF,islG:islG,kur:kur,devret:devret,devF:devF,gelir:gelir,ekG:ekG,ter:ter,kimin:kimin,ara:ara,sonu:sonu,grup:grup,vur:vur,yolda:yolda,savun:savun,saldir:saldir,takviye:takviye,baskin:baskin,sartH:sartH,hesap:hesap,baris:baris,emir:emir,C:C};
})();
