/* SIRLAR VE HABER KARTLARI (window.__sr99, durum S.sr99 {L:[{c şehir, i çete adamı 0–3 ya da -1 lord, t tür, g gün}], son, kin:[{c,g}]}; LISTE.md 8.2, 28 Aralık)
   En sık ARA günde bir, handa biri bir sır fısıldar (oyun_67 haber kartı, hikâye 'sir99'). Duymazdan gelinir, akılda tutulur (hizipte sadakati −30: oyun_99_hizip, oyun_99_kral), şantaj yapılır ya da ifşa edilir.
   Akılda tutulan sır OMUR gün sonra eskir. Şantajın kini 30 gün sonra döner. Zar yok: kimin sırrı olduğu günden ve şehirden çıkar. */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67,P=window.__pn99,H=window.__hz99;if(!N||!P||!H||window.__sr99)return;
var ARA=14,OMUR=60,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},hs=function(s){return hsh('sr99'+s)>>>3;},A=function(c){return (CITIES[c]||{}).ad||'';};
var D=function(){var d=S.sr99=S.sr99||{};d.L=d.L||[];d.kin=d.kin||[];if(d.son==null)d.son=S.gun-4;return d;};
/* [ad, lord için anlatılan ×2, çete adamı için anlatılan] */
var T={
 rusvet:['rüşvet',['{k} her cuma aynı tüccardan bir sandık elma alıyor. Elma yemez o. Sandığı taşıyan çocuk anlattı, elmalar çok ağırmış.','Köprünün taşları iki kez parası ödenmiş, bir kez dizilmiş. Aradaki farkı {k} biliyor, bir de ben.'],'{k} topladığı haraçtan bir avuç ayırıp ocağın arkasına gömüyor. Toprağın rengi değişmiş, oradan gördüm.'],
 gonul:['yasak ilişki',['{k} gece yarısı rakip ailenin konağından çıktı. Pelerini tersti. İnsan pelerini aceleyle giyince ters giyer.','{k} her ayın ilk günü bir mendil yakıyor. Mendilde kendi evinin olmayan bir işleme var. Külü ben süpürüyorum.'],'{k} reisin yeğeniyle mektuplaşıyor. Mektupları ben taşıyorum, okuma bilmem sanıyorlar.'],
 ittifak:['gizli ittifak',['Komşu krallığın elçisi bu handa kaldı, defterine başka ad yazdı. Aynı gece {k} de buradaydı, hiç içmeden oturdu.','{k} mührünün bir eşini yaptırdı. Ustası dayım olur. İki mühür kime lazım olur?'],'{k} öteki mahallenin reisiyle iki kere yemek yedi. İkisinde de hesabı öteki ödedi.'],
 borc:['borç',['{k} konağını rehin vermiş. Kâğıdı tuttum, imza titrek. Hanımının haberi yok, atlarının da yok.','{k} kılıcını sarrafa bıraktı, yerine tahta kabzalı bir şey takıyor. Çekmesi gerekirse yandı.'],'{k} zarda üç ayın payını kaybetti. Reise “çaldılar” dedi. Çalan yok, atan var.'],
 korku:['savaştan kaçma',['Herkes {k} o gün yaralandı sanıyor. Ben sarmıştım yarasını. Yara yoktu, sargı vardı.','{k} anlattığı savaşta değildi. O gün benim ahırımda, samanın altındaydı. Sabaha kadar bir şey demedim.'],'{k} baskın gecesi kapıda değildi. Döndüğünde ayakkabısı kuruydu, oysa yağmur vardı.'],
 cocuk:['saklanan çocuk',['Değirmende büyüyen oğlan {k} ile aynı kulağa sahip. Değirmenciye her ay para geliyor, kimden geldiğini sormuyor.','{k} vasiyetine bir ad eklemiş. Kâtip o adı yazarken eli durmuş, sonra yazmış.'],'{k} başka şehirde bir kız çocuğuna para yolluyor. Reis bunu bilse ilk sorusu “neden sakladın” olur.']};
var TK=Object.keys(T);
var KIM=[['Topal Rıza','Hancının yamağı','delikanli',26,'Boş tabağı aldı, yerine elini koydu. Fısıldadı.'],['Sessiz İdris','Çamaşırcı','hanci',57,'Sepetini masana bıraktı, içinden bir şey arıyormuş gibi yaptı.'],['Tek Göz Musa','Eski muhafız','haydut',47,'Sırtını duvara verdi, kapıyı görecek yere oturdu.'],['Küçük Salih','Ulak','delikanli',19,'Nefes nefeseydi. Suyunu içti, bardağı ters kapattı.'],['Kör Dede','Köşe dilencisi','tuccar',70,'Avucundaki parayı saymadı, tarttı.'],['Kâtip Behzat','İşinden atılmış kâtip','tuccar',44,'Mürekkepli parmaklarını masanın altına sakladı.']];
var ad=function(c,i){return i<0?CITY_EK[c].lord:H.adi(c,i);},unv=function(c,i){return i<0?CITY_EK[c].unvan+' '+CITY_EK[c].lord:H.adi(c,i)+', reisin '+['kapı bekçisi','kolcusu','demirci kolu','sağ kolu'][i];};
/* sıradaki sır: çoğu bu şehirden, üçte biri komşudan; reisi başkasıysa her üçüncüsü çete adamıdır */
function sec(){var d=D(),n=d.n||0,c=S.sehir,i=-1,uy=function(x){/* tarihî hükümdarlar hakkında sır uydurulmaz */try{return CITY_EK[x]&&sahipOf(x)!=='oyuncu'&&!window.__t152.rulerOf(x);}catch(e){return true;}};if(n%3===1||n%3===0&&!uy(c)){var k=komsular(c).filter(uy).sort();if(k.length)c=k[hs(n+c)%k.length];}else if(n%3===2&&!(S.yeralti&&S.yeralti.lider&&S.yeralti.lider[c]))i=hs('i'+n+c)%4;
 if(i<0&&!uy(c))return null;var t=TK[(hs('t'+c+i)+n)%TK.length],m=KIM[(hs('k'+S.sehir)+n)%KIM.length],s=i<0?T[t][1][(n>>1)%2]:T[t][2];
 return {c:S.sehir,h:c,i:i,t:t,kim_:m[0],is_:m[1],tip:m[2],yas:m[3],el:m[4],k:i<0?ad(c,i):ad(c,i),un:unv(c,i),soz:s.replace('{k}',ad(c,i)),nere:c===S.sehir?'Burada':window.ekle(A(c),'de'),tur:T[t][0],pay:i<0?120+(CITY_EK[c].b||1)*110:90};}
/* aynı kişiye düşman olan: ifşa edince aran düzelen */
function rakip(c){return Object.keys(CITIES).filter(function(x){return x!==c&&CITY_EK[x]&&sahipOf(x)===sahipOf(c)&&sahipOf(x)!=='oyuncu';}).sort(function(p,q){return gunSayisi(c,p)-gunSayisi(c,q)||(p<q?-1:1);})[0]||null;}
var il=function(c,n){var L=S.lordIliski=S.lordIliski||{};L[c]=cl((L[c]||0)+n,-100,100);},isi=function(n){var y=S.yeralti=S.yeralti||{};y.heat=cl((y.heat||0)+n,0,100);};
var sir=function(c,i){return D().L.filter(function(x){return x.c===c&&x.i===i&&S.gun-x.g<=OMUR;})[0]||null;};
function kullan(c,i){var x=sir(c,i);if(!x)return null;D().L.splice(D().L.indexOf(x),1);return T[x.t][0];}
function sakla(v){var d=D();if(!sir(v.h,v.i))d.L.push({c:v.h,i:v.i,t:v.t,g:S.gun});d.L=d.L.slice(-8);}
function santaj(v){S.para+=v.pay;window.__ar99.ekle(v.h,6);if(v.i<0){il(v.h,-15);D().kin.push({c:v.h,g:S.gun+30});}else{var h=H.yaz(v.h);h.a[v.i]=cl(h.a[v.i]-10,0,100);h.su=cl(h.su+8,0,100);h.nd[v.i]='sir';}try{kazan('hitabet',6);}catch(e){}}
function ifsa(v){if(v.i<0){il(v.h,-25);var r=rakip(v.h);v.rk=r;if(r)il(r,12);try{if(window.__kd99k)window.__kd99k.sars(v.h,-10);}catch(e){}}else{var h=H.yaz(v.h);h.y[v.i]=0;h.a=h.a.map(function(x,j){return j===v.i?x:cl(x-6,0,100);});h.nd[v.i]='sir';}try{itibarEkle(6);}catch(e){}}
N.ekle('sir99',{ana:1,isim:'Fısıltı',oran:0,bas:'duy',sart:function(){return false;},kur:function(){return sec()||{};},
 d:{duy:{yer:'han',c:1,davet:'{kim_} sana bakıp başını kapıya çevirdi, sonra geri oturdu. Söyleyecek bir şeyi var.',kim:'{kim_}|{is_}',tip:'tuccar',tipv:0,yas:44,a:{
  bas:['{el}','{nere} {un}. Dinleyin, bir kere söylerim. {soz}',[['Bunu aklımda tutacağım.','tut'],['Bu bilgi para eder. (Şantaj)','santaj'],['Herkes duysun. (İfşa)','ifsa'],['Beni ilgilendirmez.','gec']]],
  tut:['Yüzüne baktı, ne düşündüğünü anlamaya çalıştı. Anlayamadı.','İyi. Saklanan laf bıçak gibidir, çekmezsen de herkes orada olduğunu bilir. Çok bekletme ama, iki aya herkes duyar bunu.',0,{is:function(v){sakla(v);}}],
  santaj:['Üç gün sonra bir çocuk sana ağzı dikili bir kese getirdi. İçinde {pay} akçe vardı, bir de boş kâğıt.','Boş kâğıt “anlaştık” demektir. Ya da “adını biliyorum” demektir. İkisi aynı kâğıda yazılmaz.',0,{is:santaj}],
  ifsa:['Akşama kalmadan çeşmede, fırında, kapı önlerinde aynı laf dönüyordu.','Söyledim mi, söyledim. {k} bu sabah pencerelerini kapattırdı. Bir başkası da adını sordu, teşekkür edecekmiş.',0,{is:ifsa}],
  gec:['Omuz silkti, sandalyesini düzeltti.','Olur. Duymamış gibi yapmak da bir iştir, çoğu beceremez.',0]}}}});
{var E=N.ZN.sir99.d.duy.E,k0=E.kur,s0=E.sec;E.kur=function(){var r=k0.apply(this,arguments),v=N.D().sir99.v;if(r.p){r.p.tip=v.tip;r.p.yas=v.yas;r.p.seed='sr99'+v.kim_;}return r;};E.sec=function(k){var r=s0.apply(this,arguments),v=N.D().sir99&&N.D().sir99.v;if(r&&!r.devam&&v){D().son=S.gun;D().n=(D().n||0)+1;N.D().sir99.d='son';
  r.chg=k==='tut'?[['🤫 Sır aklında: '+v.k+' ('+v.tur+'), 60 gün',true]]:k==='santaj'?[['💰 +'+v.pay+' akçe',true],[v.i<0?'🤝 '+v.k+' ile ilişki −15':'👁 Reisin şüphesi +8',false],['🚨 Aranma +6',false]]:k==='ifsa'?[[v.i<0?'🤝 '+v.k+' ile ilişki −25':'👥 Reisin öteki adamları sarsıldı: sadakat −6',v.i>=0]].concat(v.rk?[['🤝 '+CITY_EK[v.rk].lord+' ile ilişki +12',true]]:[]):r.chg;}return r;};}
function gun(){var d=D(),z=N.D().sir99;d.L=d.L.filter(function(x){return S.gun-x.g<=OMUR&&CITY_EK[x.c];});
 d.kin=d.kin.filter(function(k){if(S.gun<k.g)return true;if(CITY_EK[k.c]&&sahipOf(k.c)!=='oyuncu'){il(k.c,-8);window.__ar99.ekle(k.c,8);P.haber('🚨 '+CITY_EK[k.c].lord+' şantajı unutmadı. Adamları seni soruyor: aranma +8, ilişki −8.');}return false;});
 if(z&&z.d!=='son'&&(S.gun-z.g>25||S.sehir!==z.v.c)){delete N.D().sir99;z=null;}
 if((!z||z.d==='son')&&S.gun>20&&S.gun-d.son>=ARA&&!S.aktif&&CITY_EK[S.sehir]){if(sec())N.basla('sir99');else{d.n=(d.n||0)+1;}}}
{var _g=gunIsle;gunIsle=function(){var x=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&!(S.rp229z&&!S.rp229serbest))gun();}catch(e){if(window.console)console.error('sr99',e);}return x;};}
window.__sr99={D:D,T:T,sir:sir,kullan:kullan,sakla:sakla,santaj:santaj,ifsa:ifsa,sec:sec,gun:gun,OMUR:OMUR};
})();
