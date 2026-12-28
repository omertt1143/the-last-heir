/* HAYDUT REİSLERİ (window.__hb99, durum S.hb99; LISTE.md 9, Ömer, 28 Aralık: "1 le başla"). Bandit Militias modunun fikri, kuralı bizimdir.
   Durum: {n sayaç, son: son reisin çıktığı gün, r:[{id, c çete id, s şehir, ad, l lakap, g gün, t sonraki birleşme, k çağırdığı çete, kb son günü, a sonraki baskın, b katılan çete, kv kervan, ky köy, y yendin, z yendi, te en kalabalık hâli, du, don dönüş günü, kin}], sh:{r,n,o} yakalanan}.
   · 25. günden sonra dokunulmayan kalabalık bir çetenin başı reis olur (ARA günde bir, aynı anda en çok EN). Çevredeki çeteleri çağırır; onlar haritada yürüyüp katılır. Sınırı namınla büyür (TAVAN), yeni oyuncuyu ezmez.
   · 35 kişiyi geçince kervan vurur, 80'i geçince köy yakar (S.yg208: köy 30 gün üretmez). Köy oyuncunun şehrine bağlıysa huzur düşer.
   · du: gez | kacak (don günü döner) | esir (karar bekler) | olu | adam | borclu | dost.
   · Hafıza: meydanda ilk yenilen reis kaçar, DON gün sonra kin güdüp döner: ordunu yenecek gibiyse üstüne yürür, değilse uzak durur. İkinci yenilgide, kovalayıp yakaladığında ya da teke tek yendiğinde elinden kurtulamaz (kartında yazar).
   · Zar yok: sırayı gün, uzaklık ve kalabalık belirler. Çete kaydında C.rs = reisin id'si. Yenilgi tek kapıdan gelir: ceteSil sarması. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__hb99||!window.__zn67||!window.__sy79)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var EN=3,BAS=25,ARA=16,DON=25,KERVAN=35,KOY=80,OMUR=260,TAVAN=[28,40,65,110,180,260];
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},uz=function(a,b){return Math.hypot(a.x-b.x,a.y-b.y);},cAd=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},hs=function(s){return hsh('hb99'+s);},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);},su=function(x,y){try{return denizde(x,y);}catch(e){return false;}};
var bil=function(m){if(DOM)window.__sy79.bil(m);},haber=function(m,goster){try{gunlukYaz(m);}catch(e){}S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m:m});S.raporlar=S.raporlar.slice(0,14);if(goster)bil(m);};
var D=function(){var d=S.hb99=S.hb99||{};d.r=d.r||[];d.n=d.n||0;return d;};
var bul=function(id){return D().r.filter(function(r){return r.id===id;})[0]||null;},cete=function(r){return (S.ceteler||[]).filter(function(c){return c.id===r.c&&!c.olu;})[0]||null;};
var ceteR=function(id){var C=(S&&S.ceteler||[]).filter(function(c){return c.id===id;})[0];return C&&C.rs&&S.hb99?bul(C.rs):null;};
var tavan=function(){return TAVAN[cl(nam(),0,TAVAN.length-1)];},ben=function(){return S.poz218||CITIES[S.sehir];};
var gezen=function(){return D().r.filter(function(r){return r.du==='gez';});};
var hedefte=function(id){return S.aktif&&(S.aktif.yer===id||S.aktif.kv97&&S.aktif.kv97.id===id)||S.hedefYer===id||S.yerOlay&&S.yerOlay.id===id||S.av97&&S.av97.id===id||S.encCete===id;};
/* lakabı ilk büyük işinden gelir; o güne kadar genel bir lakap taşır */
var LK={bas:['Taşyürek','Yedi Canlı','Gece Beyi','Dağ Kurdu','Karabasan','Bıçkın','Uykusuz','Soğuk El'],kv:['Kervankıran','Yol Kesen','Deve Yutan'],ky:['Ocaksöndüren','Kül Bırakan','Köy Yakan']};
var lakap=function(r,t){var L=LK[t].filter(function(x){return !D().r.some(function(q){return q!==r&&q.l===x;});});if(!L.length)L=LK[t];r.l=L[hs(r.id+t)%L.length];r.lt=t;};
var tam=function(r){return r.l+' '+r.ad;};
/* başına konan ödül: kalabalığı ve yaptıkları kadar */
var odul=function(r,n){return Math.round((100+(n||r.te||0)*6+r.kv*30+r.ky*70)/10)*10;};

/* ---------- reis çıkar ---------- */
function cikar(){var d=D(),P=ben(),G=gezen().map(cete).filter(Boolean);
  if(gezen().length+d.r.filter(function(r){return r.du==='kacak';}).length>=EN||d.son!=null&&S.gun-d.son<ARA)return null;
  var yakinda=G.some(function(c){return uz(c,P)<45;});
  var L=(S.ceteler||[]).filter(function(c){return !c.olu&&!c.rs&&!c.prl&&!c.gorev&&!c.kar&&!c.av&&!hedefte(c.id)&&c.sayi>=12&&S.gun-c.dog>=8&&c.sayi<=tavan()&&!G.some(function(g){return uz(g,c)<35;});});
  if(!yakinda){var Y=L.filter(function(c){return uz(c,P)<45;});if(Y.length)L=Y;}if(!L.length)return null;
  L.sort(function(a,b){return b.sayi-a.sayi||(a.id<b.id?-1:1);});var C=L[0],ad=isim(C.c),r={id:'r'+(++d.n),c:C.id,s:C.c,ad:ad,g:S.gun,t:S.gun+3,a:S.gun+12,b:0,kv:0,ky:0,y:0,z:0,te:C.sayi,du:'gez'};
  lakap(r,'bas');d.r.push(r);d.son=S.gun;C.rs=r.id;C.ad=ad;C.dog=S.gun;ceteSenkron();
  haber('👑 '+tam(r)+', '+cAd(C.c)+' yöresindeki çeteleri çağırıyor. Bırakırsan büyür.',uz(C,P)<45);return r;}
/* adı çetenin gezdiği diyardandır; oyunda dolaşan başka reisle karışmaz */
/* mesleği adının önünden düşer: "Eşkıya Yusuf" → "Taşyürek Yusuf" */
var MES=/^(Eşkıya|Haydut|Çete reisi|Yol kesen|Yağmacı|Dağlı|Bozkır haydudu|Bandito|Masnadiero|Brigante|Brigand|Routier|Coupe-jarret|Écorcheur|Raubritter|Wegelagerer|Landsknecht|Schnapphahn|Razboynik|Ataman|Brodyaga|Zbójnik|Hajduk|Rozbójnik|Opryszek) /;
function isim(c){var L=[];try{L=kulIsim(c).h.map(function(x){return x.replace(MES,'');});}catch(e){}var K=D().r.map(function(r){return r.ad;}),B=L.filter(function(x){return K.indexOf(x)<0;});if(!B.length)B=L.length?L:['Kara Yusuf'];return B[hs(c+S.gun)%B.length];}

/* ---------- günlük hayat ---------- */
var arada=function(a,b){for(var t=.1;t<1;t+=.1)if(su(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return true;return false;};
function yuru(c,H,d){var m=uz(c,H);if(m<.01)return;var a=Math.atan2(H.y-c.y,H.x-c.x);for(var i=0;i<7;i++){var q=a+(i%2?1:-1)*Math.ceil(i/2)*.4,x=c.x+Math.cos(q)*Math.min(d,m),y=c.y+Math.sin(q)*Math.min(d,m);if(x<8||x>312||y<22||y>184||su(x,y))continue;c.x=+x.toFixed(2);c.y=+y.toFixed(2);return;}}
function birles(r,C){var T=tavan();if(r.k){var g=(S.ceteler||[]).filter(function(c){return c.id===r.k&&!c.olu;})[0];
    if(!g||hedefte(g.id)||S.gun>r.kb){r.k=null;r.t=S.gun+5;return;}
    g.dog=S.gun;g.wx=C.x;g.wy=C.y;yuru(g,C,1.8);if(uz(g,C)>2.4)return;
    C.sayi=Math.min(T,C.sayi+g.sayi);r.b++;r.k=null;r.t=S.gun+7;r.te=Math.max(r.te,C.sayi);S.ceteler=S.ceteler.filter(function(c){return c!==g;});return;}
  if(S.gun<r.t||C.sayi>=T)return;
  var L=(S.ceteler||[]).filter(function(c){return !c.olu&&!c.rs&&!c.prl&&!c.gorev&&!c.kar&&!c.av&&!hedefte(c.id)&&!gezen().some(function(q){return q.k===c.id;})&&uz(c,C)<24&&!arada(c,C);}).sort(function(a,b){return uz(a,C)-uz(b,C);});
  if(L.length){r.k=L[0].id;r.kb=S.gun+16;}else r.t=S.gun+3;}
function kervanVur(r,C){var K=(S.npc169&&S.npc169.kv||[]).filter(function(p){var A=CITIES[p.from],B=CITIES[p.to];if(!A||!B||p.av||S.av97&&S.av97.id===p.id)return false;var q={x:A.x+(B.x-A.x)*p.t,y:A.y+(B.y-A.y)*p.t};return uz(q,C)<16&&!(window.__gr99&&window.__gr99.korur(q.x,q.y,C.sayi));})[0];if(!K)return false;
  /* kervan sayısı sabittir: vurulanın yerine karşı şehirden yenisi yola çıkar */var ys=[K.from,K.to,K.sayi,K.yuk];K.from=ys[1];K.to=ys[0];K.t=0;r.kv++;if(r.lt==='bas')lakap(r,'kv');if(uz(C,ben())<60)/* uzağın işi günlüğü doldurmaz */haber('🏴 '+tam(r)+' '+cAd(ys[0])+' – '+cAd(ys[1])+' kervanını vurdu: '+ys[2]+' yük '+ys[3]+'.');soylenti(r,C);return true;}
function koyYak(r,C){S.yg208=S.yg208||{};var Y=Object.keys(YER).map(function(i){return YER[i];}).filter(function(y){return y&&y.tur==='koy'&&uz(y,C)<16&&!(S.yg208[y.id]>S.gun)&&!(S.yerOlay&&S.yerOlay.id===y.id)&&!arada(y,C)&&!(window.__gr99&&window.__gr99.korur(y.x,y.y,C.sayi,2));/* yol devriyesi köyü korur */}).sort(function(a,b){return uz(a,C)-uz(b,C);})[0];if(!Y)return false;
  S.yg208[Y.id]=S.gun+30;r.yg=S.gun;r.ky++;if(r.lt!=='ky')lakap(r,'ky');var M=null;try{M=sahipOf(Y.c)==='oyuncu'&&S.mulk[Y.c];}catch(e){}if(M)M.huzur=cl((M.huzur||0)-4,0,100);
  if(M||uz(C,ben())<60)haber('🔥 '+tam(r)+' '+Y.ad+' çevresini ateşe verdi'+(M?'. Orası '+cAd(Y.c)+' şehrine bağlı, halk senden koruma bekliyor (huzur −4).':'.'),!!M);soylenti(r,C);return true;}
/* handa, pazarda, salonda konuşulur; reislerden en çok bir söz akılda durur, oyuncunun kendi işlerinin yerini almaz */
function soylenti(r,C){try{var X=window.__dd99;if(!X||r.sg!=null&&S.gun-r.sg<40)return;var d=X.D();if(d.o.length>=9)return;d.o=d.o.filter(function(o){return o.t!=='reis99'||d.y.some(function(y){return y.id===o.id;});});if(X.olay('reis99',{c:r.s,a:tam(r),m:C.sayi,rs:r.id}))r.sg=S.gun;}catch(e){}}
function soylentiSil(r){try{var d=S.dd99;if(d&&d.o)d.o=d.o.filter(function(o){return !(o.t==='reis99'&&o.v.rs===r.id);});}catch(e){}}
function don(r){var C=null;try{C=ceteYeni(S.sehir,false);}catch(e){}if(!C){r.don=S.gun+3;return;}
  C.sayi=cl(Math.round(r.te*.7),12,tavan());C.ad=r.ad;C.rs=r.id;C.dog=S.gun;S.ceteler.push(C);r.c=C.id;r.s=C.c;r.du='gez';r.kin=1;r.k=null;r.t=S.gun+4;r.a=S.gun+15;ceteSenkron();
  haber('👑 '+tam(r)+' döndü. '+C.sayi+' adam toplamış, '+cAd(C.c)+' yakınında seni soruyor.',true);}
function gun(){if(!S||S.ekran!=='oyun'||ogr()||!S.ceteler||S.gun<BAS&&!S.hb99)return;var d=D(),deg=0;
  d.r.forEach(function(r){
    if(r.du==='kacak'){if(S.gun>=r.don&&!S.savas&&!S.kusatma)don(r);return;}
    if(r.du==='borclu'){if(S.gun>=r.don)borc(r);return;}
    if(r.du!=='gez')return;var C=cete(r);
    if(!C){r.du='kacak';r.don=S.gun+DON;r.k=null;return;}/* inine girdi ya da başka yoldan silindi: sonra döner */
    C.dog=S.gun;r.s=C.c;r.te=Math.max(r.te,C.sayi);if(hedefte(C.id))return;
    /* uzakta unutulan reisi sonunda bir bey yakalar: yerine yenisi çıkar */
    if(S.gun-r.g>OMUR+hs(r.id)%120&&uz(C,ben())>20&&!r.kin){r.du='olu';S.ceteler=S.ceteler.filter(function(c){return c!==C;});deg=1;soylentiSil(r);haber('⚖ '+cAd(C.c)+' beyi '+E(tam(r),'yi')+' yakalayıp astı. Çetesi dağıldı.');return;}
    birles(r,C);deg=1;
    if(S.gun>=r.a){var ok=C.sayi>=KERVAN&&kervanVur(r,C)||C.sayi>=KOY&&S.gun-(r.yg==null?-99:r.yg)>=60&&koyYak(r,C);r.a=S.gun+(ok?14:5);if(ok&&r.kv+r.ky&&(r.kv+r.ky)%3===0)goc(C);}
    /* kinli reis: gücü yetiyorsa üstüne yürür */
    var n=orduSay(),P=ben();if(r.kin&&C.sayi>=n*.9&&n>0&&uz(C,P)<40){C.wx=P.x;C.wy=P.y;yuru(C,P,1.6);}});
  /* kapanan defterler şişmesin */
  if(d.r.length>12){var son=d.r.filter(function(r){return r.du==='gez'||r.du==='kacak'||r.du==='esir'||r.du==='borclu';});d.r=d.r.filter(function(r){return son.indexOf(r)<0;}).slice(-6).concat(son);}
  if(S.gun>=BAS&&cikar())deg=1;if(deg)ceteSenkron();}
/* üç baskında bir komşu şehrin yöresine geçer */
function goc(C){try{var L=komsular(C.c).filter(function(c){return !arada(CITIES[C.c],CITIES[c]);});if(!L.length)return;C.c=L[hs(C.id+S.gun)%L.length];C.wx=null;}catch(e){}}
{var _g=gunIsle;gunIsle=function(){var x=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('hb99',e);}return x;};}

/* ---------- yenilgi ---------- */
var tutulur=function(r){return r.y>=1;};
{var _cs=ceteSil;ceteSil=function(id){var C=(S.ceteler||[]).filter(function(c){return c.id===id&&!c.olu;})[0],r=C&&C.rs?bul(C.rs):null,sv=S.savas,x=_cs.apply(this,arguments);
  if(r&&r.du==='gez')try{var nasil=S.duello?'duello':sv&&!S.ikna?(sv.av97y?'av':'savas'):'soz';r.te=Math.max(r.te,C.sayi);r.k=null;soylentiSil(r);
    if(nasil==='soz'){r.du='dost';gunlukYaz('👑 '+tam(r)+' sözüne geldi, çetesini dağıttı.');}
    else{var tut=nasil!=='savas'||tutulur(r);r.y++;if(tut){r.du='esir';D().sh={r:r.id,n:C.sayi,o:odul(r,C.sayi)};gunlukYaz('👑 '+tam(r)+' elinde. Ne olacağına sen karar vereceksin.');}
      else{r.du='kacak';r.don=S.gun+DON;var m='👑 '+tam(r)+' atına atlayıp kaçtı: “'+KAC[hs(r.id)%KAC.length]+'”';gunlukYaz(m);if(sv&&sv.kayit)sv.kayit.push(m);D().hb=m;}}
  }catch(e){if(window.console)console.error('hb99 sil',e);}return x;};}
var KAC=['Yüzünü ezberledim. Sen de benimkini ezberle.','Bugün senin günün. Takvimde çok gün var.','Adamlarımı aldın. Atımı alamadın!','Bir daha gelirim. Bu sefer önce ben görürüm seni.'];
/* o seni yenerse kalabalıklaşır ve bunu anlatır */
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,b=sv&&sv.bitti,r=sv&&!b&&S.encCete?ceteR(S.encCete):null,x=_sb.apply(this,arguments);if(r&&r.du==='gez'&&(s==='yenilgi'||s==='bozgun'))try{var C=cete(r);r.z++;r.kin=0;if(C)C.sayi=Math.min(Math.max(C.sayi,tavan()),C.sayi+8);ceteSenkron();}catch(e){}return x;};}

/* ---------- yakalanan reis: karar sahnesi ---------- */
var guv=function(r){return Math.round(bec('hitabet')*.5+nam()*10+r.y*8);},esik=function(r){return 40+Math.round(r.te/6);},halk=function(n){S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n,0,100);};
var lil=function(c,n){var L=S.lordIliski=S.lordIliski||{};L[c]=cl((L[c]||0)+n,-100,100);};
var SR=function(v){return bul(v.r)||{y:0,te:0,s:v.c,ad:v.ad,l:''};},alN=function(r){return Math.max(3,Math.min(Math.round(r.te*.25),Math.max(0,cap()-orduSay())));};
var sonuc=function(v,du){var r=bul(v.r);if(r)r.du=du;D().sh=null;return r||SR(v);};
var N=window.__zn67,SAHNE=function(yer){return {yer:yer,dogrudan:1,fon:'arka/s_kamp_gece.jpg',kim:'{ad}|{lk}, haydut reisi',tip:'haydut',yas:41,a:{
  bas:['{an}','{so}',[['Yol kesenin sonu iptir.','as'],['Beye teslim edin. Ödülü {od} akçe.','bey'],['Yanımda dövüş.','al',0,function(v){return guv(SR(v))>=esik(SR(v));}],['Yanımda dövüş.','olmaz',0,function(v){return guv(SR(v))<esik(SR(v));}],['Çözün ipini, gitsin.','birak']]],
  as:['İpi bir kere yokladı, sonra atkısını çıkarıp en genç askerine uzattı.','Al, bana lazım değil artık. Üşüme.',0,{git:'son',nam:12,is:function(v){var r=sonuc(v,'olu');korkuEkle(8);halk(3);haber('⚖ '+tam(r)+' asıldı. '+cAd(r.s)+' yolunda kervanlar artık gündüz vakti yürüyor.');}}],
  bey:['İki atlı onu aralarına aldı. Kese sayılırken dönüp baktı.','Demek {od} akçe ediyormuşum. Anam beş para etmezsin derdi, keşke görseydi.',0,{git:'son',nam:6,is:function(v){var r=sonuc(v,'olu');S.para+=v.odn;lil(r.s,8);haber('🪙 '+E(tam(r),'yi')+' teslim ettin: '+fm(v.odn)+' akçe. '+cAd(r.s)+' beyi ile ilişkin +8.');}}],
  al:['Uzun uzun yüzüne baktı. Sonra bileklerini uzattı, ipi sen kesesin diye.','{ys}',0,{git:'son',k:{hitabet:10},is:function(v){var r=sonuc(v,'adam'),n=alN(r),y=(S.yoldas||[]).length<3+(window.__bcV?window.__bcV('Yoldaşlık'):0);if(y)S.yoldas.push({ad:r.ad,uzm:'dovus',ucret:3,lvl:5,xp:0});if(orduSay()+n<=cap())askerEkle('acemi',n);else n=0;lil(r.s,-8);halk(-2);
     haber('🤝 '+tam(r)+' artık senin sancağında'+(y?', yoldaşların arasında':'')+(n?'; '+n+' adamı da geldi':'')+'. '+cAd(r.s)+' beyi buna kızdı (−8).');}}],
  olmaz:['Yere tükürdü, ama sana doğru değil.','{ne}',[['Yol kesenin sonu iptir.','as'],['Beye teslim edin. Ödülü {od} akçe.','bey'],['Çözün ipini, gitsin.','birak']]],
  birak:['İp yere düştü. Koşmadı, birkaç adım yürüdü, durdu.','Bunu neden yaptığını anlamadım. Anlayana kadar sana borçluyum. Ama adın zalime çıkarsa, borcu unuturum.',0,{git:'son',nam:8,is:function(v){var r=sonuc(v,'borclu');r.don=S.gun+60;halk(-1);haber('🕊 '+E(tam(r),'yi')+' serbest bıraktın. Bunu unutmayacak.');}}]}};};
N.ekle('reis99',{isim:'Yakalanan reis',oran:0,bas:'tut',sart:function(){return false;},kur:function(){return {c:S.sehir};},d:{tut:SAHNE('hb99'),yol:SAHNE('yol')}});
/* yüzü kendi diyarındandır ve değişmez */
['tut','yol'].forEach(function(k){var Q=N.ZN.reis99.d[k].E,f=Q.kur;Q.kur=function(){var x=f.apply(this,arguments),r=SR(N.D().reis99.v);if(x.p){try{x.p.kul=SEHIR_KULTUR(r.s);}catch(e){}x.p.seed='hb99'+r.ad;}return x;};});
function sahne(){var d=D(),x=d.sh,r=x&&bul(x.r);if(!r){d.sh=null;return false;}var z=N.basla('reis99'),yol=!!(S.aktif&&S.aktif.tur==='yol');z.d=yol?'yol':'tut';
  z.v={c:S.sehir,ch:S.sehir,r:r.id,ad:r.ad,lk:r.l,od:fm(x.o),odn:x.o};
  z.v.an=r.y>1?'Onu ikinci kez karşında görüyorsun. Bu sefer elleri bağlı.':'Askerlerin onu ateşin başına oturttu. Bileklerinde kendi eyerinin ipi var.';
  z.v.so=r.z?'Bir keresinde ben seni yenmiştim. O gün kovalamadım, bak ne oldu.':r.y>1?'Geçen sefer kaçtım, bu sefer atım kaçtı. Ne yapacaksan sabah olmadan yap.':r.ky?'Köyler için bir şey söylemeyeceğim. Söylesem de değişmez. Sen ne diyeceksin, onu merak ediyorum.':'İyi kovaladın. Benimkiler çoktan dağılmıştır, onları arama. Aradığın karşında.';
  z.v.ys=r.y>1?'İki kere yendin, bir kere öldürmedin. Hesabı böyle kapatalım. Kılıcım senin.':'Ömrümde bir kişinin peşinden gitmedim, hep benim peşimden geldiler. Bakalım nasıl bir şeymiş.';
  z.v.ne='Senin yanında ne kazanacağım? '+(bec('hitabet')<40?'Sözün kısa kalıyor, beni böyle söz tutmaz.':'Adın benimkinden küçük daha. Büyüyünce yine sor, sağ kalırsam.')+' (İkna gücün '+guv(r)+', gereken '+esik(r)+'.)';
  if(DOM){var bl=document.getElementById('bl79');if(bl)bl.remove();}
  N.cagir(N.ZN.reis99.d[z.d].E,yol,{dogrudan:1});if(yol)S.aktif.durdu=true;kaydet();render();return true;}
/* serbest bırakılanın borcu: adın zalime çıkmadıysa öder, çıktıysa düşman döner */
function borc(r){if((S.korku||0)>=40){r.du='gez';don(r);return;}r.du='dost';var p=Math.round(odul(r)*1.2/10)*10;S.para+=p;haber('🕊 Sabah çadırının önünde bir kese buldun: '+fm(p)+' akçe. Üstünde tek satır: “Borcum bitti. '+r.ad+'.”',true);}

/* ---------- kartta, yolda ve haritada ---------- */
function yol(r){return r.y&&r.kin?'“Yine sen! Bu yolu özellikle seçtim, biliyor musun?”':r.z?'“Geçen sefer kesen hafifti. Bu sefer doldurmuşsundur.”':r.ky?'“Arkamdaki dumanı görüyor musun? O köy de ödemem demişti.”':'“Bu yöredeki bütün çeteler bana bağlı. Geçiş parası da öyle.”';}
window.__hb99={D:D,bul:bul,cete:cete,ceteR:ceteR,gun:gun,cikar:cikar,odul:odul,sahne:sahne,tam:tam,guv:guv,esik:esik,tavan:tavan,TAVAN:TAVAN,borc:borc,birles:birles,koyYak:koyYak,kervanVur:kervanVur,don:don,DON:DON,
  mi:function(id){return !!ceteR(id);},ad:function(id,a){var r=ceteR(id);return r&&r.du==='gez'?r.l+(a||' ')+r.ad:'';},
  /* oyun_17 yol kesmesi: reisin sözü seni tanıdığını gösterir */
  enc:function(e,C){var r=C&&C.rs&&bul(C.rs);if(!r||!e)return;e.hb99=r.id;e.metin=tam(r)+' ve '+C.sayi+' adamı yolun iki yanından çıktı. '+yol(r).replace(/[“”]/g,'"');},
  /* oyun_97 çete kartı */
  kart:function(id){var r=ceteR(id),C=r&&cete(r);if(!C)return '';var i=[];if(r.b)i.push(r.b+' çete ona katıldı');if(r.kv)i.push(r.kv+' kervan vurdu');if(r.ky)i.push(r.ky+' köy yaktı');
    return '<p class="hb99">'+(i.length?es(i.join(', '))+'. ':'')+(r.k?'Bir çete daha ona katılmaya geliyor. ':'')+(r.z?'Seni '+r.z+' kez yendi. ':'')+(r.kin?'Senden öç almak istiyor. ':'')+'Başına <b>'+fm(odul(r,C.sayi))+' akçe</b> ödül kondu.</p><p class="hb99 s">'+(tutulur(r)?'Bir kez elinden kaçtı. Bu sefer nasıl yenersen yen, yakalarsın.':'Meydanda yenersen ilk seferinde kaçar. Kovalayıp yakala ya da teke tek yen, elinden kurtulamaz.')+'</p>';}};

/* ---------- dedikodu ---------- */
if(window.__dd99&&window.__dd99.T)window.__dd99.T.reis99={
  l:['{yer} yolunda {a} diye biri türemiş, {m} adamı varmış. Yakalayana ödül koydum. Kâtibim ödülü iki kere artırdı, kimse gelmedi.','{a} yüzünden üç kervan yolunu değiştirdi. Bu işin sonunda birimiz onu asacağız. Ben olmayı tercih etmem, belim ağrıyor.'],
  lc:[['Onu ben getiririm.',3,'Getir. Canlı getirirsen ödül aynı, ama ben daha çok sevinirim.'],['Büyümeden yakalamak gerekirdi.',1,'Bunu geçen ay biri söyleseydi keşke. Sen neredeydin?'],['Beni ilgilendirmez.',-2,'Yolunu kestiği gün ilgilendirir.']],
  h:['{a} adını duydun mu? {m} kişi olmuşlar. Geçen gece kapıyı iki kere yokladım, üçüncüsünde rüzgârmış.','{yer} yönünden gelen yolcu azaldı. {a} yolu tutmuş diyorlar. Çorbayı az pişirir oldum.'],
  t:['{a} yüzünden malım üç gündür yolda. {m} kişiymişler. Kovalayan biri olsa atının nalını ben öderim.','{yer} yolundan mal göndermiyorum artık. {a} benden önce sayıyor çuvalları.']};
if(!DOM)return;
/* yakalanan reis: savaş ve esir ekranları kapanınca */
var bos=function(){return S&&S.ekran==='oyun'&&!S.savas&&!S.duello&&!S.enc&&!S.esirSecim&&!S.son&&!S.konusma&&!S.olay161&&!S.dv67&&!S.kr226&&!S.hikayeKart&&!S.ikna&&!S.esir207&&!S.olum&&!S.kusatma&&!S.mola&&!S.yerOlay&&!S.sohbet&&!S.kov218&&!S.dugun&&!S.ruya&&!S.parsomen&&!S.is70sahne&&!document.querySelector('#np169k,#nr225,#mk61');};
setInterval(function(){try{var d=typeof S!=='undefined'&&S&&S.hb99;if(!d||!bos())return;if(d.hb){var m=d.hb;d.hb=null;bil(m);}if(d.sh)sahne();}catch(e){if(window.console)console.error('hb99 sahne',e);}},500);
var st=document.createElement('style');st.textContent='#np169k p.hb99{margin:0 0 8px;font-size:15px;line-height:1.4}#np169k p.hb99.s{font-size:13.5px;opacity:.88}body:has(.tam68) #sm36{display:none!important}';document.head.appendChild(st);
})();
