/* HATIRA: mektupların bir yere varması ve olayların gerçek süreye bağlanması (window.__yt78, window.__ht78; durum S.yt78, S.ht78, th[..].ht).
   1) Gerçek süre: rastgele olaylar oyun gününe değil oynanan dakikaya bakar. izin(dk): son olayın BİTİMİNDEN beri o kadar dakika geçti mi. Görev, intikam ve süren hikâye beklemez. Node testinde hep açıktır.
   2) Mektup olayları: 60 gönülden sonra kâğıtta iz/koku ve zarftan eşya; 10. mektupta "gel beni gör" (40 gün); başka kadına da yazıyorsan kıskançlık; ilişkiye ad koyma.
   3) Eşya (S.ht78.es): saklanır, yanına gidince sorulur, pazarda çalınabilir (hikâye 'mendil'), başkasına verilebilir. Metinler oyun_78_soz_hatira.js. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__yt78)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
/* ================= 1) GERÇEK SÜRE ================= */
var YT=function(){return S.yt78=S.yt78||{t:0,so:0,um:-9e9};};
var olayVar=function(){if(!S)return false;if(S.enc||S.dv67||S.olay161||S.konusma||S.kr226||S.kov218||S.savas||S.duello||S.mola||S.yerOlay||S.hikayeKart||S.esir207)return true;var F=window.__fl54,Q=window.__sf78;return !!(F&&F.acik&&F.acik()||Q&&Q.acik&&Q.acik()||window.__kd99&&window.__kd99.acik()||document.getElementById('lh175ov')||document.getElementById('vs227')||document.getElementById('sr210')||document.getElementById('vs98'));};
var son=0;
if(DOM)setInterval(function(){try{var n=Date.now(),d=Math.min(1000,n-(son||n));son=n;if(typeof S==='undefined'||!S||S.ekran!=='oyun'||document.hidden)return;var y=YT();y.t+=d;if(olayVar())y.so=y.t;if(S.enc&&S.enc.tip==='haydut'){if(!y.hk){y.hk=1;y.ys=2;}}else y.hk=0;}catch(e){}},400);
var izin=function(dk){if(!DOM||!S||window.__yt78.kapali)return true;/* kapali: yalnız sınamalar için */var y=YT();return y.t-y.so>=dk*6e4;};
/* yolda karşılaşma: zorunlu olan (görev, intikam, süren hikâye) beklemez; DK artık yalnız mola için değil, yol kontrolü aşağıda sefer başınadır */
var DK=15,dene=0;
function zorunlu(a){try{if(window.__uf84&&window.__uf84.yolda(a))return true;if(typeof intikamYolda==='function'&&intikamYolda())return true;if((S.gorevler||[]).some(function(g){return g.tur==='haydut'&&g.yol.includes(a.from)&&g.yol.includes(a.to);}))return true;}catch(e){}
  try{var N=window.__zn67;return !a.deniz&&izin(8)&&Object.keys(N.ZN).some(function(k){return N.uygun(k,true);});}catch(e){return false;}}
/* 29 Aralık denge (Ömer: yol hiç kesilmiyor): rastgele karşılaşma artık 15 gerçek dakikayı ve araya giren mektup, sohbet gibi her ekranı beklemiyor.
   Tarayıcıda da düğümdeki gibi her seferde bir kez bakılır; haydut çıktıktan sonraki iki sefer temizdir (YT().ys), yol peş peşe kesilmez. */
function yol(a){if(a.encBakildi||a.p<a.encAt)return false;a.encBakildi=true;if(!DOM)return true;if(zorunlu(a))return true;var y=YT();if((y.ys||0)>0){y.ys--;return false;}return true;}
/* yol üstü han: son olaydan az zaman geçtiyse ve erzak yetiyorsa durdurmaz */
function mola(a){if(!DOM||izin(8))return true;try{var e=erzakGun();return e!=null&&e<a.gun-a.gecen;}catch(x){return true;}}
window.__yt78={izin:izin,yol:yol,mola:mola,YT:YT,DK:DK,mektup:function(){if(!DOM)return true;var y=YT();return y.t-y.um>=DK*6e4&&(izin(4)||y.um<0);},geldi:function(){var y=YT();y.um=y.t;}};

/* ================= 2) MEKTUP OLAYLARI ================= */
var F=window.__fl54;if(!F||!window.HT_SOZ||!window.__mf165)return;
var M5=window.__mf165,cl=function(v,a,b){return Math.max(a,Math.min(b,v));},hs=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
var kac=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var bil=function(m){if(window.__sy79)window.__sy79.bil(m);};
var KD=function(){return S.cins==='kadin';},D=function(){var d=S.ht78=S.ht78||{};d.es=d.es||[];d.gl=d.gl||{};return d;};
var tH=function(w){var t=F.T(w.key);return t.ht=t.ht||{son:-9};},hk=function(w){return M5.mzKey(w.k);},SZ=function(w){return window.HT_SOZ[hk(w)]||window.HT_SOZ.sicak;};
var gon=function(w,n){var o=w.k.gonul||0;w.k.gonul=cl(o+n,0,100);return w.k.gonul-o;};
var bir=function(x){if(!x||D().gl[hs(x)])return '';D().gl[hs(x)]=1;return x;},ilki=function(L){for(var i=0;i<L.length;i++){var x=bir(L[i]);if(x)return x;}return '';};
var dol=function(x,w,o){o=o||{};return String(x).replace(/\{rakip\}/g,o.rakip||'').replace(/\{esyam\}/g,o.esyam||'').replace(/^([a-zçğıöşü])/,function(a){return a.toLocaleUpperCase('tr');});};
/* son 60 günde gerçekten yazışılan başka biri */
function rakip(w){var th=F.Y().th,en=null,m=0;Object.keys(th).forEach(function(k){if(k===w.key)return;var t=th[k],L=(t.mkt||[]).filter(function(x){return x.b&&S.gun-x.g<60;});if(L.length>=1&&t.ms>=3&&L.length>m){var r=F.kim(k);if(r&&!r.es){m=L.length;en=r;}}});return en;}
/* o mektupla ne geliyor: M = {p,im}; eklediklerimiz iz, hz (eşya), t.ol (cevap bekleyen söz) */
function mektup(w,q,M){if(w.sv||w.es||!w.k)return M;var t=F.T(w.key),h=tH(w),g=w.k.gonul||0,ms=t.ms+1,z=SZ(w),ara=ms-h.son,cevap=!!(q.sid||q.gen),durum=q.sid&&/\.m[kzy]$/.test(q.sid);
  var ek=function(x,o){if(x)M.p.splice(Math.max(1,M.p.length-1),0,dol(x,w,o));return !!x;};
  if(h.gelme){h.gelme=0;ek(bir(z.gelme));return M;}
  if(durum)return M;var r=rakip(w);
  /* yalan yakalandı */
  if(h.yalan&&r&&S.gun-h.yalan>=20){h.yalan=0;h.son=ms;if(ek(bir(z.yak),{rakip:r.ad})){M.d2=gon(w,h.bag?-16:-10);return M;}}
  if(cevap&&ara>=5){
    if(g>=60&&ms>=6&&!h.ad&&!h.adR){if(ek(bir(z.ad))){h.son=ms;h.adR=1;t.ol={t:'ad'};return M;}}
    if(ms>=9&&g>=40&&!h.dv&&(h.dvS==null||S.gun-h.dvS>=120)&&!F.yaninda(w)){var s=g>=70&&bir(z.kac)||bir(z.dav);if(ek(s)){h.son=ms;h.dvS=S.gun;t.ol={t:'dav',k:s===z.kac?1:0};return M;}}
    if(g>=50&&r&&(h.ks==null||S.gun-h.ks>=90)){if(ek(bir(z.kis),{rakip:r.ad})){h.son=ms;h.ks=S.gun;t.ol={t:'kis',r:r.key};return M;}}}
  if(g<60)return M;
  /* 60'tan sonra: huyu durur, dili yumuşar; kâğıdın da söyleyecekleri olur */
  if(ms%2)ek(ilki(z.olgun));var E=KD()?window.HT_ESYA_E:window.HT_ESYA[hk(w)],n=D().es.filter(function(x){return x.key===w.key;}).length;
  if(E&&E[n]&&g>=(n?78:62)&&(h.es==null||S.gun-h.es>=25)){var e=E[n],id='e'+S.gun+'_'+(hs(w.key)%9999);D().es.push({id:id,key:w.key,ad:w.ad,t:e[0],n:e[1],m:e[2],i:e[3],s:e[4],g:S.gun,d:'sende'});h.es=S.gun;M.hz=[e[4],e[5]];return M;}
  if(h.iz!==S.gun&&(h.izN=(h.izN||0)+1)%2){var z2=KD()?window.HT_IZ_E:window.HT_IZ[hk(w)];if(z2)M.iz=z2;}
  return M;}
/* oyuncunun cevabı: hem mektubuna yazılır hem işler */
var CVP={dav:[['Geleceğim, söz.','Söz veriyorum, kırk gün dolmadan kapındayım. Bunu mühürlüyorum ki geri alamayayım.',3,'soz'],['Gelemem, yollar bırakmıyor.','Gelemem. Bunu yazmak kolay olmadı, üç kere sildim. Yollar beni bırakmıyor, ama aklım yolda değil.',-3,'yok'],['Sen gel, burada kal.','Ben gelemiyorsam sen gel. Kapım da, soframın öteki ucu da boş. Yola çıkarsan seni karşılarım.',0,'sen']],
 kis:[['Yalnız sana yazıyorum.','Kime yazdığımı soruyorsun. Yalnız sana yazıyorum, ulağın çenesine bakma.',4,'yalan'],['Evet, ona da yazıyorum.','Saklamayacağım: ona da yazıyorum. Bunu benden duy istedim, başkasından değil.',0,'dogru'],['Kıskanmak sana yakışmış.','Kıskandın mı sen? Yakışmış. Bir daha kıskan, bir daha okuyayım.',0,'saka']],
 ad:[['Sözlüm ol.','Adını ben koyuyorum: sözlümsün. Soran olursa böyle söyle, ben de böyle söyleyeceğim.',8,'soz'],['Adı dursun, kendisi sürsün.','Ad koyunca kuş kaçar gibi geliyor bana. Adı dursun, kendisi sürsün. Ben buradayım.',0,'dur'],['Ben kimseye bağlanmam.','Dürüst olayım: ben kimseye bağlanmam. Yolum uzun, sözüm kısa.',-10,'yok']]};
function cevapla(w,i){var t=F.T(w.key),o=t.ol,c=o&&CVP[o.t][i],h=tH(w),n,b='';if(!c)return;n=c[2];var k=hk(w);
  if(o.t==='dav'){if(c[3]==='soz')h.dv={g:S.gun,bit:S.gun+40,k:o.k};else if(c[3]==='sen'){if(!KD()&&(w.k.gonul||0)>=70&&/sicak|asi|hazir|sair/.test(k)){h.gy={g:S.gun+F.sure(w)+4,c:(S.ev2&&S.ev2.c)||S.sehir};n=5;b=w.ad+' bohçasını hazırlayacak.';}else{n=-2;b=w.ad+' tek başına yola çıkamaz.';}}}
  else if(o.t==='kis'){if(c[3]==='yalan')h.yalan=S.gun;else if(c[3]==='dogru')n=/magrur|nazli/.test(k)?-6:/ketum|sicak|hazir/.test(k)?2:-2;else n=/nazli|hazir|asi/.test(k)?4:/utangac|magrur/.test(k)?-3:1;if(h.bag&&c[3]==='dogru')n-=5;}
  else{h.ad=1;if(c[3]==='soz')h.bag=S.gun;}
  t.htc=c[1];t.ol=null;var d=gon(w,n);kaydet();return (d?'♥ '+(d>0?'+':'−')+Math.abs(d)+' · ':'')+(b||(o.t==='dav'&&c[3]==='soz'?'Görevlerine yazıldı: 40 gün içinde yanına git.':'Bu sözün mektubuna yazılacak.'));}
/* gün: söz tutulmadı, yola çıkan geldi, cevapsız mektup yavaş yavaş soğutur */
function gun(){if(!S||S.ekran!=='oyun'||!S.yz54)return;var th=F.Y().th;Object.keys(th).forEach(function(k){var t=th[k],h=t.ht;
  if(t.mek&&t.mek.yer==='ev'&&S.gun-t.mek.g>=12&&(S.gun-t.mek.g)%6===0&&S.gun-t.mek.g<=42){var w0=F.kim(k);if(w0)gon(w0,-1);}
  if(!h)return;
  if(h.dv&&S.gun>h.dv.bit){var w=F.kim(k);h.dv=null;h.gelme=1;if(w){gon(w,-8);if(DOM)bil('💔 '+w.ad+' seni bekledi, gitmedin.');gunlukYaz(w.ad+' seni kırk gün bekledi, gitmedin.');}}
  if(h.gy&&S.gun>=h.gy.g){var w2=F.kim(k);if(w2&&CITIES[h.gy.c]){w2.k.sehir=h.gy.c;var m=w2.ad+' yola çıkmış, '+window.ekle(CITIES[h.gy.c].ad,'ye')+' yerleşti. Seni bekliyor.';if(DOM)bil('💌 '+m);gunlukYaz(m);}h.gy=null;}});
  /* eşyanın pazarda çalınması: hikâye bir kez, eşya en az 5 gündür sendeyken */
  try{var N=window.__zn67,es=D().es.find(function(x){return x.d==='sende'&&S.gun-x.g>=5;});if(es&&!N.D().mendil&&N.ZN.mendil){var z=N.basla('mendil');Object.assign(z.v,{eid:es.id,esya:es.n,esyayi:es.i,kadin:es.ad});}}catch(e){}}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('ht78',e);}return r;};}

/* ================= 3) YÜZ YÜZE ================= */
/* sahnenin başına eklenen bölüm; kimlik 'ht|tür|…' kayıtta durur, metin buradan yeniden kurulur */
function basBolum(w){if(w.sv)return null;var h=tH(w),E=D().es;if(h.dv)return 'ht|gel';
  var e=E.find(function(x){return x.key===w.key&&!x.sor&&S.gun-x.g>=8;});if(e)return 'ht|esya|'+e.id;
  if((w.k.gonul||0)>=40&&!w.es&&(h.rk==null||S.gun-h.rk>=80)){var b=E.find(function(x){return x.key!==w.key&&x.d==='sende';});if(b)return 'ht|rak|'+b.id;}return null;}
function bolum(id,w){var p=String(id).split('|'),z=SZ(w),k=hk(w),e=p[2]&&D().es.find(function(x){return x.id===p[2];});
  if(p[1]==='gel')return {h:[[0,z.gel]],o:[{t:'Söz vermiştim.',p:4,k:'Verdin. Tuttun da. Bu ikisi bende aynı rafta durmaz, ikincisi yukarıda durur.',ht:'gel'},{t:'Yolda her gün seni düşündüm.',p:4,k:'Her gün mü? (Gülümsemesini saklamadı.) Yolun uzun olması iyiymiş demek.',ht:'gel'},{t:'Bir gün daha dayanamazdım.',p:4,k:'Ben de. Bunu sen söyledin diye söylüyorum, yoksa söylemezdim.',ht:'gel'}]};
  if(p[1]==='esya'&&e){var o=[];if(e.d==='sende'){if(e.hik)o.push({t:'Çaldılar, peşinden koştum, geri aldım. Anlatayım mı?',p:6,k:'Bir '+(e.t==='mendil'?'mendil':e.n)+' için koca pazarı mı koştun? (Bir süre konuşmadı.) Bunu torunlara anlatırım ben. Yani… kimin torunuysa.',ht:'esya'});o.push({t:'(Koynundan çıkar, göster.)',p:5,k:'Orada mı taşıyorsun? Orada… (Elini uzattı, dokundu, geri vermedi hemen.) Al. Kalsın orada.',ht:'esya'},{t:'Kaybetmekten korktuğum tek şey o.',p:4,k:'Kaybetme o zaman. Beni de.',ht:'esya'},{t:'Bir yerlerdeydi, bakarım.',p:-3,k:'Bakarsın. (Yüzünü çevirdi.) Ben bir yerlerde değilim, buradayım.',ht:'esya'});}
    else if(e.d==='cocukta')o.push({t:'Bir çocuğa verdim. Ablasının çeyizine koyacaktı.',p:/sicak|utangac|sair|ketum/.test(k)?6:/magrur/.test(k)?-6:1,k:/magrur/.test(k)?'Benim verdiğimi bir başkasına verdin. Sebebi güzel. Yine de benimdi.':'Bir çocuğa mı? Çeyize mi? (Gözleri doldu, güldü.) Benden iyi yere gitmiş.',ht:'esya'},{t:'Yolda kaybettim.',p:-3,k:'Kaybettin. Bir şey daha söyleyecek gibi durdun ama, neyse.',ht:'yalan'});
    else if(e.d==='baskasinda')o.push({t:'Başkasına verdim. Doğrusu bu.',p:/magrur|nazli/.test(k)?-8:-5,k:/magrur/.test(k)?'(Ayağa kalktı.) Bunu affetmem. Bir gün affetsem bile unuttuğumu sanma.':'Başkasına. (Uzun sustu.) En azından yüzüme söyledin.',ht:'esya'},{t:'Çaldılar.',p:1,k:'Çaldılar mı? Hırsıza yazık, neyi aldığını bilmiyordur.',ht:'yalan'});
    else o.push({t:'Çaldılar. Yetişemedim.',p:/magrur|nazli/.test(k)?-3:1,k:/magrur|nazli/.test(k)?'Yetişemedin. Demek yeterince koşmadın.':'Canını yakmadılar ya? Eşya dediğin yine işlenir.',ht:'esya'},{t:'Evde, sandıkta duruyor.',p:3,k:'Sandıkta mı? İyi. Bir gün göstereceksin ama, bunu yazdım aklıma.',ht:'yalan'});
    return {h:[[0,dol(z.sor,w,{esyam:e.m})]],o:o};}
  if(p[1]==='rak'&&e)return {h:[[2,'Oturunca koynundan bir şeyin ucu göründü: '+e.n+'.'],[0,/magrur|nazli|asi/.test(k)?'O ne? Hayır, saklama, gördüm. Kimin o?':'Koynundaki… güzelmiş. Birinin mi?']],o:[{t:e.ad+' yolladı.',p:/magrur|nazli/.test(k)?-3:1,k:/magrur|nazli/.test(k)?'Adını da söylüyorsun, yüzüme karşı. Cesur adamsın. Ya da dalgın.':'Dürüstsün. Dürüstlük bazen soğuk oluyor, yine de iyi.',ht:'rak'},{t:'Aile yadigârı.',p:2,k:'Öyle mi? Allah rahmet eylesin sahibine. (Bir daha baktı ona.)',ht:'rak'},{t:'Beğendiysen sende kalsın.',p:5,k:'Bana mı? (Avucunun içine aldı, kapattı.) Kimden geldiğini sormayacağım. Artık benden.',ht:'ver'}]};
  return {h:[[2,'Bir süre oturdunuz.']],o:[{t:'Nasılsın?',p:1,k:'Sen gelince iyiyim.',ht:'rak'}]};}
function yap(o,w,id){var p=String(id).split('|'),h=tH(w),e=p[2]&&D().es.find(function(x){return x.id===p[2];});
  if(o.ht==='gel'){h.dv=null;gon(w,8);gunlukYaz('Sözünü tuttun, '+w.ad+' ile buluştun.');}else if(e&&p[1]==='esya'){e.sor=S.gun;if(o.ht==='yalan')e.yalan=1;if(e.d==='baskasinda')gon(w,/magrur|nazli/.test(hk(w))?-14:-5);else if(e.d==='sende'&&o.p>3)gon(w,4);}
  else if(p[1]==='rak'){h.rk=S.gun;if(o.ht==='ver'&&e){e.d='baskasinda';e.kime=w.ad;e.sor=0;gunlukYaz(e.ad+' yollamıştı: '+e.n+'. Şimdi '+w.ad+' taşıyor.');}}}

/* ================= 4) SAYFALAR ================= */
var DUR={sende:'Koynunda taşıyorsun',cocukta:'Bir çocuğa verdin, ablasının çeyizinde',baskasinda:'Artık başkası taşıyor',calindi:'Çalındı',satildi:'Çalındı, izi başka şehirde'};
/* kısa hatırlatma: ona en son ne yazmıştın */
function sonSoz(w,once){var L=F.T(w.key).mkt,m=null;for(var i=(once==null?L.length:once)-1;i>=0;i--)if(L[i].b){m=L[i];break;}if(!m)return '';var x=m.sz||m.p[Math.min(m.p.length-1,2)]||'';var c=(String(x).match(/[^.!?…]+[.!?…]+/)||[x])[0].trim();if(c.length>96)c=c.slice(0,92).replace(/\s\S*$/,'')+'…';return 'Ona en son şunu yazmıştın ('+(S.gun-m.g<1?'bugün':(S.gun-m.g)+' gün önce')+'): “'+c+'”';}
var MUH=['#a3232b','#1f5f8c','#2f7a48','#7a3a94','#b0741d','#1f7f7c','#a83a6c','#5a4a3a'];
var renk=function(w){return MUH[hs(w.key+w.ad)%MUH.length];};
var IZR={dudak:'<svg class="iz dd" viewBox="0 0 80 46" aria-hidden="true"><g fill="#b3243f" opacity=".62"><path d="M4 21C14 13 24 3 32 4c4 0 6 4 8 4s4-4 8-4c8-1 18 9 28 17-10 0-18 1-36 1S14 21 4 21z"/><path d="M6 25c12 1 22 1 34 1s22 0 34-1C64 37 52 43 40 43S16 37 6 25z"/></g><g stroke="#f3e4c0" stroke-width="1" opacity=".55" fill="none"><path d="M20 12l2 8M28 7l1 13M52 7l-1 13M60 12l-2 8M24 28l3 9M34 28l1 13M46 28l-1 13M56 28l-3 9"/></g></svg>',
 parmak:'<svg class="iz pr" viewBox="0 0 44 56" aria-hidden="true"><g fill="none" stroke="#2c2440" stroke-width="2.1" opacity=".5"><ellipse cx="22" cy="28" rx="4" ry="6"/><ellipse cx="22" cy="28" rx="8.5" ry="12"/><ellipse cx="22" cy="28" rx="13" ry="18"/><ellipse cx="22" cy="28" rx="17.5" ry="24" stroke-dasharray="30 5"/></g></svg>',
 cicek:'<svg class="iz ck" viewBox="0 0 60 60" aria-hidden="true"><g opacity=".85"><path d="M30 32C32 42 30 50 24 58" stroke="#6f7a3c" stroke-width="2.4" fill="none"/>'+[0,45,90,135,180,225,270,315].map(function(a){return '<ellipse cx="30" cy="13" rx="4.6" ry="9.5" fill="#f4ecd2" stroke="#c7b483" transform="rotate('+a+' 30 24)"/>';}).join('')+'<circle cx="30" cy="24" r="6" fill="#d9a53a"/></g></svg>',koku:'<i class="iz kk"></i>'};
function kagitEk(m){return (m.iz?(IZR[m.iz[0]]||''):'')+(m.hz?'<span class="iz es">'+m.hz[0]+'</span>':'');}
function altNot(m){return (m.iz?'<p class="an">'+kac(m.iz[1])+'.</p>':'')+(m.hz?'<p class="an hz">'+m.hz[0]+' '+kac(m.hz[1])+'</p>':'')+(m.d2?'<p class="an">♥ −'+Math.abs(m.d2)+'</p>':'');}
/* kişinin sayfası: tanışıklık, sözler, eşyalar, eski mektuplar */
function sayfa(w){var t=F.T(w.key),h=t.ht||{},E=D().es.filter(function(x){return x.key===w.key;}),L=t.mkt||[],b=h.bag?'Sözlün':w.es?'Eşin':(w.k.gonul||0)>=60?'Adı konmamış bir şey':'Yazışıyorsunuz';
  var st=[];if(h.dv)st.push('🕯 Söz verdin: '+(h.dv.bit-S.gun)+' gün içinde yanına git');if(h.gy)st.push('🐎 Sana doğru yola çıktı');if(t.mek)st.push('✉ Mektubu cevap bekliyor');
  return '<div class="ht"><p class="hb"><b>'+b+'</b><small>'+(t.ilk!=null?'İlk mektup '+(S.gun-t.ilk<1?'bugün':(S.gun-t.ilk)+' gün önce')+' · '+t.ms+' mektup':'Henüz mektup yok')+'</small></p>'+st.map(function(x){return '<p class="hs">'+kac(x)+'</p>';}).join('')+
   '<h4>Hatıra kutusu</h4>'+(E.length?E.map(function(e){return '<p class="he"><i>'+e.s+'</i><span><b>'+kac(e.n)+'</b><small>'+(S.gun-e.g<1?'bugün geldi':(S.gun-e.g)+' gün önce geldi')+' · '+(e.d==='baskasinda'&&e.kime?kac(e.kime)+' taşıyor':DUR[e.d]||'')+'</small></span></p>';}).join(''):'<p class="hy">Kutu boş. Gönlü 60’ı geçince zarflardan bir şeyler çıkmaya başlar.</p>')+
   '<h4>Mektuplar</h4><div class="ar">'+(L.map(function(m,i){return '<button data-f="ac" data-i="'+i+'"><b>'+(m.b?'Senin mektubun':kac(w.ad)+' yazdı')+(m.iz?m.iz[0]==='dudak'?' 💋':m.iz[0]==='cicek'?' 🌼':' ✒️':'')+(m.hz?' '+m.hz[0]:'')+'</b><small>'+(S.gun<=m.g?'bugün':(S.gun-m.g)+' gün önce')+'</small><i>'+kac((m.sz||m.p[Math.min(1,m.p.length-1)]||'').slice(0,70))+'…</i></button>';}).reverse().join('')||'<p class="hy">Henüz yazışmadınız.</p>')+'</div></div>';}
/* görev listesine: verilen sözler */
function gorevler(){var L=[];try{var th=F.Y().th;Object.keys(th).forEach(function(k){var h=th[k].ht,w=h&&h.dv&&F.kim(k);if(w)L.push({ik:'💌',b:'Verdiğin söz · '+(h.dv.bit-S.gun)+' gün',m:w.ad+' ile buluş ('+CITIES[w.c].ad+')',ip:'Yanına gidip konuşman yeter.',c:w.c,k:h.dv.bit-S.gun});});}catch(e){}return L;}
window.__ht78={mektup:mektup,CVP:CVP,cevapla:cevapla,basBolum:basBolum,bolum:bolum,yap:yap,sonSoz:sonSoz,renk:renk,kagitEk:kagitEk,altNot:altNot,sayfa:sayfa,gorevler:gorevler,D:D,rakip:rakip,gun:gun};

/* ================= 5) ÇALINAN EŞYA HİKÂYESİ ================= */
var N=window.__zn67;if(!N)return;
var esy=function(v){return D().es.find(function(x){return x.id===v.eid;})||{};},ayar=function(d,hik){return function(v){var e=esy(v);e.d=d;if(hik)e.hik=1;};};
N.ekle('mendil',{ana:1,oran:0,bas:'cal',sart:function(){return false;},kur:function(){return {c:S.sehir,c2:N.komsu(S.sehir),ad:adSec(SEHIR_KULTUR(S.sehir),'e'),abla:adSec(SEHIR_KULTUR(S.sehir),'k'),esya:'mendil',esyayi:'mendili',kadin:''};},
 ipucu:{satis:['{s2} pazarda çalınan eşyayı ara','Çocuk onu oradaki bir bezzaza satmış.']},
 d:{
 cal:{yer:'pazar',bek:0,dogrudan:1,kos:function(v){return esy(v).d==='sende'&&(!window.__yt78||window.__yt78.izin(1));},kim:'{ad}|Eli hızlı bir çocuk',tip:'delikanli',cocuk:'e',yas:11,a:{
  bas:['Kalabalıkta biri sana çarptı. Bir an sonra göğsünün üstü hafifledi: {esya} yok. On adım ötede bir çocuk arkasına bakmadan yürüyor. Sonra bakıyor. Sonra koşuyor.','(Avucunda {kadin} imzalı {esya}, tezgâhların arasına daldı.)',[['▶ Peşine düş!','kos'],['Bırak gitsin.','birak']]],
  kos:['','',0,{oyun:['ht_kovala','tuttun','kacti']}],
  birak:['Çocuk köşeyi döndü. Kalabalık kapandı. Elin iki kere göğsüne gitti, ikisinde de boştu.','(Akşam {kadin} aklına geldi. Bunu ona nasıl anlatacaktın?)',0,{git:'son',is:ayar('calindi')}],
  tuttun:['Çıkmaz sokakta duvara yaslandı, nefes nefese. {esyayi} iki eliyle göğsüne bastırmış, buruşturmamaya çalışıyor.','Vurma! Vurma, veririm! ... Koşan zengin görmedim ben. Zenginler bağırır.',[['Neden bunu çaldın? Kesem yanındaydı.','neden'],['Ver şunu.','ver']]],
  ver:['Uzattı. Bırakmadan önce bir kere daha baktı işlemesine.','Çok güzelmiş. Birisi uğraşmış buna. Sen de uğraştın peşinden. Demek iyi biri.',0,{git:'son',is:ayar('sende',1)}],
  neden:['Yere baktı.','Ablam {abla} yarın gelin gidiyor. Sandığı boş. Boş sandıkla giden gelinin arkasından gülüyorlar. Para değil, güzel bir şey lazımdı. İçine koyacaktım, dolu görünsün diye.',[['Sende kalsın. Sandığa koy.','ver2'],['Bunu veremem. Al şu 30 akçeyi, güzel bir şey al.','para','30'],['Hırsızlığın güzeli olmaz. Ver.','ver']]],
  ver2:['Çocuk inanmadı, geri çekilip bekledi. Sonra koştu, bu sefer sevinçten. Köşede durup bağırdı.','Kim yolladı diyeyim? ... “Bir yolcu” derim! Ablama “bir yolcu ve sevdiği kadın” derim!',0,{nam:6,git:'son',is:ayar('cocukta')}],
  para:['Parayı saydı, {esyayi} iki eliyle geri verdi. Kırışığını da düzeltti.','Bakır bir ayna alırım ona. İçine bakınca dolu görünür sandık. ... Sen bunu bir daha dışarıda taşıma. Çalarlar.',0,{para:-30,nam:4,git:'son',is:ayar('sende',1)}],
  kacti:['Bir tavuk kümesinin üstünden atladı, sen atlayamadın. Ayağa kalktığında çocuk yoktu. Akşam bir hamal kulağına eğildi.','(Hamal) Şu ufaklığı mı arıyorsun? {ad}. Eline ne geçerse {s2} bir bezzaza satar. İşlemeli şeyleri sever o adam.',0,{git:'satis',is:ayar('satildi')}]}},
 satis:{yer:'pazar',cx2:1,bek:1,davet:'Bir bezzazın tezgâhında tanıdık bir şey duruyor: {esya}. Ortaya koymuş, fiyat yazmamış.',kim:'Bezzaz|Tezgâhının başında',tip:'tuccar',yas:57,a:{
  bas:['Adam baktığın yeri gördü, elini üstüne koydu.','Güzel, değil mi? El işi. Üstünde bir ad var, okuyamadım ama okuyan ağlar bence. Yüz akçe.',[['Al yüz akçe.','al','100'],['O ad bana yazıldı. Onu taşıyan bendim.','anlat'],['Vazgeçtim.','vaz']]],
  al:['Parayı saydı, sonra yüzüne baktı, yarısını geri itti.','Pazarlık etmedin. Pazarlık etmeyen adam malı değil, sahibini alıyor. Ellisi yeter.',0,{para:-50,git:'son',is:ayar('sende',1)}],
  anlat:['Adam {esyayi} çevirdi, adı buldu, sana baktı.','{kadin}. Bu mu? ... Karım bana bir kere mendil işlemişti, kaybettim, kırk yıl söyledi. Al götür. Kaybettiğini de söyleme, bak ben söyledim, kırk yıl.',0,{k:{hitabet:8},git:'son',is:ayar('sende',1)}],
  vaz:['Arkanı döndün. Adam omuz silkti, üstüne bir top kumaş koydu.','(Kumaşın altından bir köşesi görünüyordu. Bir daha bakmadın.)',0,{git:'son',is:ayar('calindi')}]}}
 }});

/* ---- kovalamaca: üç sıra arasında kaç, çocuğa yetiş ---- */
if(!DOM||!window.__mk61)return;
window.__mk61.OYUN.ht_kovala={sec:'kos',ad:'Peşinden koş!',alt:'Kaçan: ',bec:'binicilik',sade:1,tus:0,arka:'kart/mekan/pazar.jpg',bitis:['Yakaladın!','Elinden kaçtı'],
 nasil:['Ekranın <b>soluna, ortasına ya da sağına dokun</b>, o yana geç','Tezgâhlara <b>çarpma</b>, her çarpışta geride kalırsın','<b>Çocuğa yetiş</b>'],
 kur:function(b){return {s:1,x:1,ar:.62,O:[],et:.9,t:0,sar:0,can:3,ck:1,cx:1,ce:1.2,hiz:.05+Math.min(.03,b/14000),son:null};},
 bas:function(o,x,y,W){o.s=x<W/3?0:x>W*2/3?2:1;},
 adim:function(o,dt){if(o.son!=null)return;o.t+=dt;o.x+=(o.s-o.x)*Math.min(1,dt*13);o.cx+=(o.ck-o.cx)*Math.min(1,dt*8);o.ce-=dt;if(o.ce<=0){o.ce=.8+Math.random()*.9;o.ck=Math.floor(Math.random()*3);}
  if(o.sar>0)o.sar-=dt;o.ar-=(o.sar>0?-.02:o.hiz)*dt;o.et-=dt;if(o.et<=0){o.et=Math.max(.52,.95-o.t*.018);var a=Math.floor(Math.random()*3),L=[a];if(Math.random()<.45)L.push((a+1+Math.floor(Math.random()*2))%3);L.forEach(function(s){o.O.push({s:s,z:1,i:Math.floor(Math.random()*5)});});}
  o.O.forEach(function(q){q.z-=dt*.78;if(!q.v&&q.z<.1&&q.z>-.02&&Math.abs(q.s-o.x)<.48){q.v=1;o.sar=.9;o.ar=Math.min(1,o.ar+.13);o.can--;window.__mk61.titre(70);window.__mk61.ses('vur');}});o.O=o.O.filter(function(q){return q.z>-.2;});
  if(o.ar<=.06)o.son=1;else if(o.can<=0||o.t>34)o.son=0;},
 yazi:function(o){return o.sar>0?['Çarptın!','#ff9172']:o.ar<.25?['Elini uzat!','#8fe39a']:['Can: '+'●'.repeat(Math.max(0,o.can))+'○'.repeat(3-Math.max(0,o.can)),'#f4efe2'];},
 ciz:function(g,o,W,H,t){var uf=H*.34,dip=H*.9,px=function(s,z){var k=1-Math.max(-.2,Math.min(1,z)),p=k*k;return {x:W/2+(s-1)*W*(.1+.24*p),y:uf+(dip-uf)*p,b:.22+.95*p};};
  var m=g.createLinearGradient(0,uf,0,H);m.addColorStop(0,'rgba(120,86,50,.0)');m.addColorStop(.25,'rgba(116,82,46,.75)');m.addColorStop(1,'#6b4825');g.fillStyle=m;g.beginPath();g.moveTo(W*.34,uf);g.lineTo(W*.66,uf);g.lineTo(W*1.12,H);g.lineTo(-W*.12,H);g.closePath();g.fill();
  g.strokeStyle='rgba(40,24,10,.35)';g.lineWidth=2;for(var i=0;i<9;i++){var z=((i/9-t*.42)%1+1)%1,a=px(-.3,z),b=px(2.3,z);g.globalAlpha=1-z;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}g.globalAlpha=1;
  g.textAlign='center';g.textBaseline='alphabetic';var EM=['🧺','🏺','🐐','🪑','🍉'],q0=function(e,x,y,b,sx){g.save();g.translate(x,y);g.scale(sx||1,1);g.font=Math.round(b)+'px serif';g.fillText(e,0,0);g.restore();},golge=function(x,y,b){g.fillStyle='rgba(20,10,4,.35)';g.beginPath();g.ellipse(x,y,b*.42,b*.12,0,0,7);g.fill();};
  var L=o.O.map(function(q){return [q.z,function(){var p=px(q.s,q.z),b=74*p.b;golge(p.x,p.y,b);g.globalAlpha=q.v?.35:1;q0(EM[q.i],p.x,p.y+b*.06,b);g.globalAlpha=1;}];});
  L.push([.12+o.ar*.72,function(){var p=px(o.cx,.12+o.ar*.72),b=104*p.b;golge(p.x,p.y,b);q0('🏃',p.x,p.y+Math.abs(Math.sin(t*13))*-7*p.b,b,1);q0('🧣',p.x+b*.3,p.y-b*.55,b*.4);}]);
  L.push([.06,function(){var p=px(o.x,.06),b=118*p.b;golge(p.x,p.y,b);g.globalAlpha=o.sar>0&&Math.sin(t*30)>0?.5:1;q0('🏃‍♂️',p.x,p.y+Math.abs(Math.sin(t*11))*-9,b,1);g.globalAlpha=1;}]);
  L.sort(function(a,b){return b[0]-a[0];}).forEach(function(x){x[1]();});
  var bw=Math.min(320,W-60),bx=(W-bw)/2,by=H*.955;g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(bx,by,bw,12,6);g.fill();g.fillStyle='#8fe39a';g.beginPath();g.roundRect(bx,by,Math.max(8,bw*(1-o.ar)),12,6);g.fill();}};

var st=document.createElement('style');st.textContent='#fl54 .kg{overflow:hidden}#fl54 .iz{position:absolute;pointer-events:none}#fl54 .dd{width:84px;left:14px;bottom:14px;transform:rotate(-17deg)}#fl54 .pr{width:44px;left:20px;bottom:12px;transform:rotate(12deg)}#fl54 .ck{width:66px;left:10px;bottom:8px;transform:rotate(-24deg)}#fl54 .kk{inset:0;background:radial-gradient(150px 110px at 22% 92%,#e07a944d,transparent),radial-gradient(120px 90px at 82% 30%,#e07a9433,transparent)}#fl54 .es{left:16px;bottom:10px;font-size:38px;transform:rotate(-9deg);filter:drop-shadow(0 3px 3px #0007)}'+
'#fl54 .an.hz{color:#ffe7b0;font-size:15.5px}#fl54 .ha{align-self:stretch;margin:0 0 2px!important;padding:8px 12px;border-left:3px solid var(--fr);background:#0c0f1680;border-radius:0 8px 8px 0;font-size:14px;color:#e6dcc8}'+
'#fl54 .ht{margin-top:0!important}#fl54 .ht h4{margin:16px 0 6px;font-size:16px;color:var(--fr);font-weight:600}#fl54 .hb b{display:block;font-size:22px}#fl54 .hb small,#fl54 .he small{display:block;font-size:13.5px;color:#cfc5b2}#fl54 .hs{margin-top:8px!important;padding:9px 12px;border-radius:10px;background:#0c0f1699;font-size:15px}#fl54 .he{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #ffffff1f}#fl54 .he i{font-style:normal;font-size:32px}#fl54 .he b{font-size:16.5px;font-weight:600}#fl54 .hy{font-size:14.5px;color:#cfc5b2;font-style:italic}'+
'#fl54 .cok{display:flex;flex-direction:column;gap:9px;width:100%}#fl54 .cok button{display:flex;align-items:center;gap:12px;text-align:left;padding:9px 11px}#fl54 .cok .fy{width:52px;height:60px;border-radius:12px;flex:none}#fl54 .cok b{display:block;font-size:17px}#fl54 .cok small{display:block;font-size:13.5px;line-height:1.35}';document.head.appendChild(st);
/* Karakter menüsünde Hatıralar */
{var _kh=karakterHTML;karakterHTML=function(){var h=_kh.apply(this,arguments);try{if(typeof h==='string'&&h.indexOf('data-kr289="yol"')>=0&&!(S.rp229z&&!S.rp229serbest))h=h.replace(/<button data-kr289="yol">[\s\S]*?<\/button>/,'<button data-a="krl" data-t="fl54"><i>💌</i><b>Mektup ve hatıralar</b></button>');}catch(e){}return h;};}
})();
