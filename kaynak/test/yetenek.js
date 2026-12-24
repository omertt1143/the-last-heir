()=>{const bc=window.__bc54,out=[],R0=Math.random;
const sifir=()=>{for(const k in bc.B)S.beceri[k]=0;S.bc54.yt={};S.bc54.od={};S.bc54.t={};S.bc54.f={};};
const sec=(ad,n)=>{const [k,t,y]=bc.AD[ad];const L=[];for(let i=0;i<=t+(n>1?5:0);i++)L[i]=(i===t||i===t+5)?y:'-';S.bc54.yt[k]=L;};
const TEM=JSON.stringify(S);
const dene=(ad,f)=>{const r=[];for(const n of [0,1,2]){S=JSON.parse(TEM);S.tanit=new Proxy({},{get:()=>1,set:()=>true});sifir();let x;try{render();if(n)sec(ad,n);x=f();}catch(e){x='HATA '+e.message.slice(0,90);}Math.random=R0;r.push(typeof x==='number'?Math.round(x*100)/100:x);}out.push([r[0]===r[1]?'AYNI':r[1]===r[2]?'II=I':'ok',ad,...r]);};
const zar=(v,f)=>{Math.random=()=>v;try{return f();}finally{Math.random=R0;}};
const c='istanbul';
const para=(f)=>{const p=S.para;f();return S.para-p;};
/* düello */
const dl=(o,f)=>{S.duello=null;S.aktif=null;S.enerji=100;duelloBaslat(Object.assign({tip:'arena',ad:'Ali',hasar:20,ek:3},o));const x=f(S.duello);S.duello=null;return x;};
dene('Ağır darbe',()=>dl({},d=>d.kalan));dene('Meydan aslanı',()=>dl({tip:'arena',odul:200,i:0,ri:0},d=>para(()=>{d.kalan=0;duelloBitir(true);})));dene('Meydan aslanı',()=>zar(.5,()=>dl({tip:'turnuva'},()=>{try{S.trn=S.trn||{};}catch(e){}return para(()=>{try{trnOdulVer({c,buyuk:1,tur:'duello'},1);}catch(e){throw e;}});})));
/* terfi, ordu */
const ter=(t,u)=>()=>{S.para=90000;S.ordu={[t]:10};orduSay();S.tecrube={[t]:9e4};S.stok.binek=50;return para(()=>terfi(t,u));};
{const b=Object.keys(ASKERLER);const bul=s=>{for(const t of b)for(const u of ASKERLER[t].ust||[])if(ASKERLER[u].sinif===s)return[t,u];};dene('Usta kemankeş',ter(...bul('okcu')));dene('Seyis',ter(...bul('suvari')));
const ord=s=>b.find(t=>ASKERLER[t].sinif===s);dene('Ok yağmuru',()=>{S.ordu={[ord('okcu')]:50};orduSay();return orduGucHam();});dene('Sipahi beyi',()=>{S.ordu={[ord('suvari')]:50};orduSay();return orduGucHam();});}
dene('Serdar',()=>{const k=Object.keys(S.diplo||{})[0]||'ven';S.diplo=S.diplo||{};S.diplo[k]=Object.assign(S.diplo[k]||{},{ittifak:true});S.ordu={azap:50};orduSay();return orduGucHam();});
dene('Can feda',()=>{S.ordu={azap:100};orduSay();S.asker.moral=5;S.korku=0;zar(.9,()=>gunIsle());return orduSay();});dene('Sert disiplin',()=>{S.ordu={azap:100};orduSay();S.asker.moral=5;S.korku=0;zar(.9,()=>gunIsle());return orduSay();});
dene('Komutan',()=>cap());dene('Levazımcı',()=>cap());dene('Yüksek yer',()=>{S.ordu={azap:50};orduSay();savasBaslat({ad:'X',sayi:20});S.savas.sf='savun';const g=orduGucHam();S.savas=null;return g;});
dene('Pusu kurucu',()=>{savasBaslat({ad:'X',sayi:100});const n=S.savas.dusman.sayi;S.savas=null;return n;});dene('Pusucu',()=>{S.encCete='x';savasBaslat({ad:'X',sayi:100});const n=S.savas.dusman.sayi;S.savas=null;S.encCete=null;return n;});
dene('Sancak',()=>{S.ordu={azap:50};orduSay();S.asker.moral=80;savasBaslat({ad:'X',sayi:20});render();S.asker.moral=60;render();const m=S.asker.moral;S.savas=null;return m;});
dene('Talimci',()=>{S.tecrube={azap:100};render();S.tecrube.azap=200;render();return S.tecrube.azap;});
dene('Sahra hekimi',()=>__bcKayip());dene('Düzenli çekiliş',()=>{savasBaslat({ad:'X',sayi:20});S.savas.cek54=1;const x=__bcKayip();S.savas=null;return x;});dene('Erken uyarı',()=>{savasBaslat({ad:'X',sayi:20});S.savas.gece54=1;const x=__bcKayip();S.savas=null;return x;});
for(const [a,k] of [['Keskin göz','men'],['Hızlı el','okh'],['Dolu sadak','dol'],['Zırh delen','zir'],['Ordu demircisi','dem'],['Atlı okçu','atl'],['Baskın','bas'],['Hilal','hil'],['Hücum','huc'],['İlk ok','yar'],['Kurt kapanı','yar']])dene(a,()=>__bcSavas()[k]);
/* zanaat */
dene('Gündelikçi',()=>gundelik());dene('Hızlı çekiç',()=>{S.aktif=null;isBaslat({tur:'kilic',silah:'kilic',maden:'demir',gun:10,sure:20});const g=S.aktif.gun;S.aktif=null;return g;});dene('Hızlı okur',()=>{S.aktif=null;isBaslat({tur:'oku',gun:10,sure:20});const g=S.aktif.gun;S.aktif=null;return g;});
dene('Damgalı kılıç',()=>{S.kiliclar=[{t:'kilic',m:'demir',q:80,tip:'kilic'}];try{return para(()=>kilicSat(0));}catch(e){S.kiliclar=[Object.assign({},S.silah||{},{q:80})];return para(()=>kilicSat(0));}});
const dov=f=>()=>{S.aktif=null;S.kiliclar=[];S.stok.demir=99;S.stok.komur=99;S.gun=800;S.yeniSilah=null;S.aktif={tur:'kilic',silah:'kilic',maden:'demir',gun:1,p:1,gecen:1,prev:snap()};zar(.5,()=>bitir());return f();};
try{dene('Seri üretim',dov(()=>S.kiliclar.length));dene('Efsane silah',dov(()=>S.yeniSilah?S.yeniSilah.q:-1));}catch(e){out.push(['TEST',e.message]);}
dene('Lonca reisi',()=>__bcM('atolye'));
/* yol */
const uz='bursa';dene('Uzun yol',()=>yolBilgi('viyana').g);dene('Akıncı',()=>yolBilgi('viyana').gider);
for(const [a,k] of [['Gece yolcusu','gece'],['Rüzgâr atı','cete'],['Ölüm fermanı','suikast'],['Yumuşak el','kese'],['Kilit ustası','ev'],['Hileli zar','barbut'],['Kara borsa','kbors'],['Sadık çete','kiralik'],['Gece pususu','gecePusu'],['Yer altı beyi','harac'],['Hayalet','ceza'],['Kervan izi','kervan'],['Kaçak yük','gumruk'],['Temiz ordugâh','salgin'],['Gizli mektup','yasak'],['Şık giyim','giysi']])dene(a,()=>__bcM(k));
dene('Yol bilir',()=>{let n=0,s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};S.gorevler=[];S.husumet=0;S.aktif={tur:'yol',from:c,to:'edirne',deniz:false,p:.5};for(let i=0;i<3000;i++){S.enc=null;if(karsilasma()&&S.enc)n++;}S.enc=null;S.aktif=null;return n;});
dene('Rüşvetçi',()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=50;render();for(let i=0;i<5;i++)zar(.9,gunIsle);return S.yeralti.heat;});
dene('Haraç yolu',()=>{S.bc54.t.hc=5;S.gun=59;S.para=5000;return para(()=>zar(.9,gunIsle));});dene('Korkulu saygı',()=>{S.korku=60;return kaleMx({c:'edirne'},'azap',20,3);});
dene('Kırık kapı',()=>{S.kusatma={sehir:'edirne',moral:80,garnizon:100,sur:80,gun:1,kayit:[]};const k=S.kusatma;zar(.9,gunIsle);const m=k.moral;S.kusatma=null;return m;});dene('Sabırlı kuşatma',()=>{S.kusatma={sehir:'edirne',moral:80,garnizon:1000,sur:80,gun:1,kayit:[]};const k=S.kusatma;zar(.9,gunIsle);const m=k.garnizon;S.kusatma=null;return m;});
dene('Köprücü',()=>{S.kusatma={sehir:'edirne'};const x=__bcKayip();S.kusatma=null;return x;});dene('Sur nişancısı',()=>{S.kusatma={sehir:'edirne'};const x=__bcKayip();S.kusatma=null;return x;});
dene('Mancınıkçı',()=>__bcSur(0));dene('Topçubaşı',()=>__bcSur(1));
const kus=()=>{S.gorevler=S.gorevler||[];S.ordu={azap:300};orduSay();S.asker.moral=90;S.stok.kereste=200;S.stok.demir=200;S.stok.komur=200;S.stok.bugday=5000;S.beceri.muhendis=400;S.kusatma=null;S.savas=null;S.aktif=null;S.sehir='istanbul';S.mod='sehir';S.gorevler.push({id:'zz',tur:'kusatma',kale:'Deneme kalesi',garnizon:200,son:900,sehir:'istanbul',odul:1});kusatmaBas('zz');const K=S.kusatma;K.sehir='venedik';K.yemek=50;K.hast=0;K.yardimGun=900;K.yardimDurum='yok';K.yardimSayi=0;K.dalga=2;return K;};
dene('Ateşli ok',()=>{const K=kus();if(!K)return 'kuşatma yok';const m=K.moral;S.kusatma=null;return m;});
dene('Şahi top',()=>{const K=kus();const m=K.moral;zar(.9,()=>kusEylem('top'));const d=K.moral-m;S.kusatma=null;return d;});dene('Tutumlu marangoz',()=>{const K=kus();const w=S.stok.kereste;zar(.9,()=>kusEylem('mancinik'));const d=S.stok.kereste-w;S.kusatma=null;return d;});dene('Hızlı kurulum',()=>{const K=kus();const g=S.gun;zar(.9,()=>kusEylem('mancinik'));const d=S.gun-g;S.kusatma=null;return d;});
dene('Lağımcı',()=>{const K=kus();const C=window.__kc216f.C(K);C.duvar=[100,100,100,100];K.sur=100;const o=window.__gv42.ISLER.lagim236;const T=Object.assign(Object.create(o),{t:0,D:{bas:99}});zar(.5,()=>T.uygula(K,{ok:true,p:.6}));const s=C.duvar.reduce((a,b)=>a+b,0);S.kusatma=null;return s;});
/* mülk */
const mu=()=>{S.mulk={edirne:{garnizon:50,vergi:'orta',huzur:50}};S.sahip=S.sahip||{};S.sahip.edirne='oyuncu';};
dene('Meydan hatibi',()=>{mu();S.gun=69;zar(.9,gunIsle);return S.mulk.edirne.huzur;});dene('Demir yumruk',()=>{mu();S.korku=60;S.gun=69;zar(.9,gunIsle);return S.mulk.edirne.huzur;});
dene('Dolu ambar',()=>{mu();S.mulk.edirne.kusat={k:'ven',t:50,bit:S.gun+9};return mulkSavunma('edirne');});
dene('Bereket',()=>{mu();S.gun=69;const o=window.__sh192,g=()=>{const d=JSON.stringify(S.sh192||S.durum192||{});return d;};let t=0;const e=o.etki;o.etki=function(a,b,n){if(b==='refah'&&a==='edirne')t+=n;return e.apply(this,arguments);};zar(.9,gunIsle);o.etki=e;return t;});
dene('İmarcı',()=>{mu();S.para=90000;S.krl=S.krl||{};const k=Object.keys(KRL_YAPI)[0];return para(()=>krlTik('krl',{dataset:{t:'yapi',i:'edirne',k,c:'edirne'}}));});
dene('Danışman',()=>{mu();S.krl=S.krl||{};S.krl.fak={ordu:50,tuccar:50,ulema:50};S.gun=69;zar(.9,gunIsle);return S.krl.fak.ordu;});
dene('Divan adamı',()=>{mu();S.krl=S.krl||{};S.krl.fak=S.krl.fak||{ordu:50};const k=Object.keys(KRL_FERMAN).find(x=>KRL_FERMAN[x].mal);S.krl.ferman={[k]:1};S.gun=69;S.para=9000;return para(()=>zar(.9,gunIsle));});
dene('Tımar beyi',()=>{S.emlak=[{tur:'han',sehir:c,lvl:2,depo:{},top:0}];S.gun=70;return para(()=>emlakGun());});dene('Kervan beyi',()=>{S.kervanlar=[{id:1,ad:'Ali',from:c,to:'bursa',kalan:1,toplamGun:4,muh:5,kar:300,top:0,sefer:0,g:'bugday',yuk:1}];return zar(.9,()=>para(()=>kervanGun()));});
dene('Vergi bilir',()=>{S.gun=70;S.iltizam=[{sehir:c,bedel:5000,bas:S.gun,top:0,sahip:sahipOf(c)}];return zar(.9,()=>para(()=>iltizamGun()));});
dene('Tefeci',()=>{S.lordIliski[c]=60;S.alacak=[];borcVer(c,1000);return S.alacak[0].faiz;});
dene('Toptancı',()=>{const g=Object.keys(S.pazar[c]).find(x=>MALLAR[x]&&MALLAR[x].b>10);S.pazar[c][g]=20;S.stok[g]=60;S.maliyet[g]={a:60,t:60};S.alisYer={[g]:{c:'edirne',gun:0,f:1}};return para(()=>sat(g,50));});
dene('Pazarlıkçı',()=>{const g='bugday';S.pazar[c][g]=200;return para(()=>al(g,20));});dene('Köy dostu',()=>{S.ordu={azap:50};orduSay();for(const g of YEMEKLER){S.stok[g]=0;S.pazar[c][g]=300;}return para(()=>erzakAl(10));});
dene('Fiyat hafızası',()=>{S.fiyatDefteri={bursa:{gun:0,f:{}}};S.gun=62;zar(.9,gunIsle);return Object.keys(S.fiyatDefteri).filter(k=>S.fiyatDefteri[k].gun===63).length;});
dene('Doğru haber',()=>{S.gun=59;return para(()=>zar(.9,gunIsle));});
dene('Kitap avcısı',()=>para(()=>yap(()=>{S.para-=1000;(S.kitaplar=S.kitaplar||[]).push('x');return 'x';})));dene('Loncalar dostu',()=>para(()=>yap(()=>{S.para-=1000;S.atolyeler.push({tur:'demirci',sehir:'zz'});return 'x';})));
/* bilgi, kişiler */
dene('Meraklı',()=>{S.beceri.taktik=0;kazan('taktik',100);return S.beceri.taktik;});dene('Vefa',()=>{S.es='k0';S.beceri.taktik=0;kazan('taktik',100);return S.beceri.taktik;});dene('Allame',()=>bc.sinir('dovus'));
dene('Hoca',()=>{S.yoldas=[{ad:'a',uzm:'taktik',xp:0,lvl:1}];yoldasXP(20);return S.yoldas[0].xp;});
dene('Dil bilir',()=>{S.civ={k:'osm'};S.lordIliski.paris=20;render();S.lordIliski.paris=40;render();return S.lordIliski.paris;});dene('Tatlı dil',()=>{S.lordIliski.bursa=20;render();S.lordIliski.bursa=40;render();return S.lordIliski.bursa;});dene('Gönül çelen',()=>{S.kisiler[0].gonul=20;render();S.kisiler[0].gonul=40;render();return S.kisiler[0].gonul;});dene('İltifat',()=>{S.kisiler[0].gonul=60;render();S.kisiler[0].gonul=40;render();return S.kisiler[0].gonul;});
dene('Elçi',()=>{S.diplo=S.diplo||{};const k='ven';diplo(k);S.diplo[k].il=0;render();S.diplo[k].il=20;render();return S.diplo[k].il;});
const sh=(s,f)=>()=>{const k=S.kisiler[0];k.gonul=30;k.tanis=s==='hediye';S.stok[k.hediye]=1;S.sohbet={id:k.id,konular:[]};zar(.5,()=>sohbetSec(s));S.sohbet=null;return k.gonul;};dene('Bakış',sh('tanis'));dene('Hediye bilir',sh('hediye'));
dene('Hatırlı damat',()=>{const k=S.kisiler.find(k=>k.tur==='han');k.gonul=100;k.yas=22;S.ev2={c,sv:2,oda:3};S.es=null;S.para=90000;S.sohbet={id:k.id,konular:[]};const d=para(()=>evlilikTeklif(k));S.sohbet=null;return d;});
dene('Mutlu yuva',()=>{S.es='k0';S.ordu={azap:10};orduSay();S.asker.moral=40;S.gun=69;zar(.9,gunIsle);return S.asker.moral;});dene('Sofra neşesi',()=>{S.lordIliski[c]=40;S.sehir=c;S.gun=69;zar(.9,gunIsle);return S.lordIliski[c];});
dene('Arabulucu',()=>{S.husumet=0;render();S.husumet=20;render();return S.husumet;});dene('Nüfuz',()=>{S.itibar=0;itibarEkle(100);return S.itibar;});
dene('Han dostu',()=>{let n=0;S.sehir=c;for(let i=0;i<5;i++){if(S.hanciGun[c]===S.gun)break;hanciAc();S.hanciKonus=null;n++;}return n;});
dene('Bal damlayan',()=>{let o=0;for(let i=0;i<3;i++){S.ikna={ad:'x',sayi:10,faz:'sec',hal:Object.keys(IKNA_ETKI)[0],ofke:9,ikna:0,teklifN:0,tur:1,max:9,kayit:[],log:[]};try{zar(.5,()=>iknaSec('gozdagi'));}catch(e){}if(S.ikna&&S.ikna.ofke===0)o++;}S.ikna=null;return o;});
/* can, ömür, gemi */
dene('Yara sarıcı',()=>{S.can=50;zar(.9,gunIsle);return S.can;});dene('Hızlı iyileşme',()=>{S.yaraliGun=0;render();S.yaraliGun=S.gun+20;render();return S.yaraliGun-S.gun;});dene('Şehir hekimi',()=>{S.halkSev=40;S.gun=59;zar(.9,gunIsle);return S.halkSev;});
dene('Uzun ömür',()=>{S.yasBaz=60;S.olum=null;Math.random=()=>0;yasGun();const o=S.olum?1:0;S.olum=null;return o;});dene('Ölümden dönen',()=>{let n=0;S.yasBaz=80;for(let i=0;i<4;i++){S.olum=null;Math.random=()=>0;yasGun();if(!S.olum)n++;}S.olum=null;return n;});
dene('Balıkçı',()=>{S.ordu={azap:100};orduSay();S.stok.bugday=500;for(const g of YEMEKLER)if(g!=='bugday')S.stok[g]=0;S.erzakKesir=0;S.aktif={tur:'yol',deniz:true,from:c,to:'venedik',p:.3,gun:9};for(let i=0;i<6;i++){zar(.9,gunIsle);}S.aktif=null;return S.stok.bugday-S.erzakKesir;});dene('Yol gösteren',()=>{S.ordu={azap:100};orduSay();S.stok.bugday=500;for(const g of YEMEKLER)if(g!=='bugday')S.stok[g]=0;S.erzakKesir=0;S.aktif={tur:'yol',from:c,to:'viyana',p:.3,gun:9};for(let i=0;i<6;i++)zar(.9,gunIsle);S.aktif=null;return S.stok.bugday-S.erzakKesir;});
dene('Korsan avcısı',()=>{S.aktif={tur:'yol',deniz:true,from:c,to:'venedik',p:.5};S.ordu={azap:30};orduSay();savasBaslat({ad:'Kara Reis',sayi:40});const d=zar(.99,()=>para(()=>savasBitir('zafer')));S.savas=null;S.esirSecim=null;S.aktif=null;return d;});
dene('Kış hazırlığı',()=>{for(let g=0;g<365;g+=10){S.gun=g;if(mevsim()==='kis')break;}S.ordu={azap:80};orduSay();return gunlukGider();});
dene('Define gözü',()=>{const Y=Object.keys(YER).find(k=>YER[k].tur==='harabe');if(!Y)return 'harabe yok';S.yerOlay={id:Y};S.aktif={tur:'yol',from:c,to:'edirne',p:.5};const d=zar(.05,()=>para(()=>yerSec('ara')));S.aktif=null;S.yerOlay=null;return d;});dene('Tarihçi',()=>{const Y=Object.keys(YER).find(k=>YER[k].tur==='harabe');if(!Y)return 'harabe yok';S.beceri.bilgi=0;S.yerOlay={id:Y};S.aktif={tur:'yol',from:c,to:'edirne',p:.5};zar(.05,()=>yerSec('ara'));S.aktif=null;S.yerOlay=null;return S.beceri.bilgi;});

/* şehir savunması: aynı savaş, yetenekli ve yeteneksiz */
const sav=ek=>()=>{mu();S.mulk.edirne.garnizon=120;S.ordu={azap:40,okcu:40,akinci:20};orduSay();S.asker.moral=80;if(ek)ek();return __bcSavun();};
for(const [a,k] of [['Yüksek yer','kal'],['Talim hocası','p'],['Ok yağmuru','o'],['Sipahi beyi','s'],['Titreyen saflar','dus'],['Pusu kurucu','az'],['Nutuk','moral'],['Sağlam sur','duvar']])dene(a,()=>sav()()[k]);
S=JSON.parse(TEM);return out;}
