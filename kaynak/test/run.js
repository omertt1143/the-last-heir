const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const js=html.split('<script>')[1].split('</script>')[0];
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},
 querySelector:s=>el(s),getElementById:id=>id==='ad'?null:null,
 addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};
const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},set S(v){S=v},UI,render,gunIsle,fiyat,MALLAR,CITIES,alis1,satis1,adim,hedef,KOYLER,atolyeTahmin,ATOLYE_TUR,dunyaHTML,anaGorunum}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__;
const app=()=>el('#app').innerHTML;
// karakter
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});
for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;console.log('ekran',S.ekran,'para',S.para,'beceri',JSON.stringify(S.beceri));
// her panel ve sekme çizilsin
for(const b of ['lord','tuccar','pazar','demirci','atolye','kapi']){click({b});if(!app().includes('win'))throw 'panel '+b;click({a:'panelKapat'});}
for(const t of ['karakter','ordu','defter','ansik','harita']){click({a:'sekme',v:t});if(app().length<200)throw 'sekme '+t;}
// fiyat dağılımı
function rapor(){const out={};for(const g in G.MALLAR){const r=Object.keys(G.CITIES).map(c=>Math.round(G.fiyat(c,g)));out[g]=Math.min(...r)+'-'+Math.max(...r)+' (b'+G.MALLAR[g].b+')';}return out;}
console.log('başlangıç fiyatları',rapor());
// 300 gün ekonomi
for(let i=0;i<300;i++)G.gunIsle();
console.log('300 gün sonra',rapor(),'şok',S.sok.length,'para',S.para);
// arbitraj testi: bursa'da 20 ipek al, istanbulda sat
S.para=5000;S.sehir='bursa';click({b:'pazar'});const p0=S.para;click({a:'al',t:'ipek',n:5});click({a:'al',t:'ipek',n:5});click({a:'al',t:'ipek',n:5});click({a:'al',t:'ipek',n:5});
console.log('ipek alındı',S.stok.ipek,'harcanan',p0-S.para,'son alış',G.alis1('bursa','ipek'));
S.sehir='istanbul';const p1=S.para;for(let i=0;i<4;i++)click({a:'sat',t:'ipek',n:5});console.log('İstanbulda satış',S.para-p1,'ticaret',S.beceri.ticaret,'son satış',G.satis1('istanbul','ipek'));
// atölye tahminleri
for(const c of Object.keys(G.CITIES)){console.log(c,Object.keys(G.ATOLYE_TUR).map(t=>t+':'+G.atolyeTahmin(c,t)).join(' '));}
// atölye aç ve 10 hafta
S.sehir='bursa';S.para=2000;click({b:'atolye'});click({a:'atolyeAc',t:'sarap'});const pa=S.para;for(let i=0;i<70;i++)G.gunIsle();console.log('şarap atölyesi 10 hafta net (geçim dahil -70):',S.para-pa,S.raporlar[0].m);
// kılıç
S.para=5000;click({b:'demirci'});
for(const t of ['kilic','balta','mizrak','gurz','pala','yay','yatagan','cifte']){click({a:'silahSec',k:t});S.stok.demir=9;S.stok.komur=9;S.stok.kereste=9;S.stok.celik=9;S.stok.boynuz=9;S.stok.deri=9;click({a:'silahYap'});for(let i=0;i<500&&S.aktif;i++)G.adim();if(!S.yeniSilah)throw 'silah yok '+t;G.anaGorunum();click({a:t==='yay'?'silahKusanYeni':'silahTamam'});}
console.log('silahlar',JSON.stringify(S.kiliclar),'kuşanılan',JSON.stringify(S.donanim.silah),'zanaat',S.beceri.zanaat);
click({a:'sekme',v:'karakter'});click({a:'incele',i:0});G.anaGorunum();click({a:'inceleKapat'});click({a:'sekme',v:'harita'});
// çalış
click({a:'panelKapat'});const pc=S.para;click({a:'calis'});for(let i=0;i<100&&S.aktif;i++)G.adim();console.log('çalış net',S.para-pc);
// yolculuk + karşılaşmalar
let enc=0;for(let r=0;r<30;r++){click({a:'dunyayaCik'});const hedefler=Object.keys(G.CITIES).filter(c=>c!==S.sehir);click({c:hedefler[r%hedefler.length]});S.para=Math.max(S.para,500);click({a:'yolaCik'});if(G.UI.erzakUyari)click({a:'yolaCikZorla'});
 for(let i=0;i<1500&&S.aktif;i++){G.adim();if(S.mola){molaSay=(typeof molaSay==='undefined'?0:molaSay)+1;G.anaGorunum();click({a:'molaSec',k:'konus'});click({a:'molaSec',k:'devam'});}if(S.enc){enc++;G.anaGorunum();click({a:'encSec',k:S.enc.tip==='haydut'?(S.asker.sayi?'savas':'ode'):'gec'});}
  if(S.savas){let k=0;while(S.savas&&!S.savas.bitti&&k++<5)click({a:'emir',i:2});G.anaGorunum();click({a:'savasKapat'});if(S.esirSecim){G.anaGorunum();click({a:'esir',k:'fidye'});}}}
 if(S.aktif)throw 'yol bitmedi';
 if(r===10){S.mod='sehir';click({b:'lord'});S.para=500;click({a:'asker'});click({a:'asker'});S.stok.bugday=20;click({a:'panelKapat'});}
}
console.log('30 yolculuk ok, karşılaşma',enc,'şehir',S.sehir,'gün',S.gun,'asker',S.asker.sayi,'moral',S.asker.moral,'itibar',S.itibar);
for(const t of ['karakter','ordu','defter','ansik','harita']){click({a:'sekme',v:t});}
console.log('akis',(G.S.akis||[]).length,(G.S.akis||[]).slice(0,3).map(x=>x.m).join(' | '));console.log('dedikodu',S.dedikodu.length,'gunluk',S.gunluk.length);
// kayıt yükleme
const k=JSON.parse(store['tg_yeni_save']);console.log('kayıt v',k.v,k.ekran);
console.log('TAMAM');
// yeni sistemler
S.sehir='istanbul';S.mod='sehir';S.aktif=null;S.enc=null;S.para=3000;
click({b:'pazar'});for(const k of ['yemek','ham','mamul','hediye']){click({a:'pazarKat',k});}
click({a:'al',t:'kolye',n:1});click({a:'al',t:'kumas',n:5});console.log('hediyelik',S.stok.kolye,S.stok.kumas);
for(const k of ['hayvan']){click({a:'pazarKat',k});}click({a:'al',t:'katir',n:1});click({a:'al',t:'binek',n:1});console.log('kapasite',S.stok.katir,S.stok.binek);
 click({a:'panelKapat'});click({b:'han'});click({a:'yoldasTut',i:0});console.log('yoldaş',S.yoldas.length);click({a:'panelKapat'});click({b:'lord'});const il0=S.lordIliski.istanbul||0;click({a:'hediye',g:'kolye'});click({a:'hediye',g:'kumas'});console.log('ilişki',il0,'->',S.lordIliski.istanbul,S.son.metin);
click({a:'panelKapat'});click({b:'demirci'});click({a:'zirhAl',k:'zincir'});click({a:'zirhAl',k:'migfer'});click({a:'zirhAl',k:'pullu'});console.log('donanım',JSON.stringify(S.donanim),'çanta',S.canta,'zırh',G.S&&S.donanim);
click({a:'zirhSat',i:0});S.kiliclar.push({t:'pala',q:55});click({a:'sekme',v:'karakter'});click({a:'kusan',i:0});console.log('silah',S.donanim.silah);
click({a:'cikar',s:'bas'});click({a:'giy',i:0});
S.ordu={azap:20,okcu:0};delete S.ordu.okcu;S.asker.sayi=20;click({a:'sekme',v:'harita'});click({b:'pazar'});click({a:'erzakAl'});console.log(S.son.metin);
for(const t of ['karakter','ordu','defter','ansik']){click({a:'sekme',v:t});}
S.stok.kereste=200;click({a:'sekme',v:'harita'});click({a:'panelKapat'});click({a:'dunyayaCik'});console.log('fazla yük gün',G.dunyaHTML().match(/Edirne · (\d+) gün/)[1]);
console.log('YENİ TAMAM');
// pazar arayüzü, demirci, han ve görevler
S.aktif=null;S.enc=null;S.savas=null;S.esirSecim=null;S.yeniSilah=null;S.incele=null;S.mod='sehir';S.sehir='bursa';S.para=4000;UI_=null;
click({a:'sekme',v:'harita'});click({b:'pazar'});click({a:'pazarKat',k:'ham'});click({a:'malSec',g:'demir'});click({a:'miktar',v:'5'});click({a:'miktar',v:'max'});G.anaGorunum();click({a:'miktar',v:'-5'});
const d0=S.stok.demir||0;click({a:'al',t:'demir',n:3});console.log('demir',d0,'->',S.stok.demir);
click({a:'panelKapat'});click({b:'demirci'});S.stok.celik=0;click({a:'silahSec',k:'pala'});G.anaGorunum();click({a:'eksikAl'});console.log('eksik alındı',S.son&&S.son.metin);click({a:'silahYap'});for(let i=0;i<500&&S.aktif;i++)G.adim();console.log('pala',JSON.stringify(S.yeniSilah));click({a:'silahTamam'});
click({a:'panelKapat'});click({b:'han'});click({a:'hanci'});click({a:'hanciKonu',k:'dedikodu'});console.log('HANCI:',S.hanciKonus.satir.slice(-1)[0].m);click({a:'hanciKapat'});
const isler=S.isler.bursa.liste;console.log('işler',isler.map(x=>x.tur+':'+x.metin));
for(const g of [...isler])click({a:'gorevAl',id:g.id});console.log('görevler',S.gorevler.length);
const mg=S.gorevler.find(g=>g.tur==='mal');S.stok[mg.g]=(S.stok[mg.g]||0)+mg.n;click({a:'panelKapat'});click({b:'han'});G.anaGorunum();click({a:'teslim',id:mg.id});console.log('mal teslim:',S.son.metin,'kalan',S.gorevler.length);
const hq=S.gorevler.find(g=>g.tur==='haydut');S.ordu={azap:40,okcu:0};delete S.ordu.okcu;S.asker.sayi=40;S.stok.bugday=50;S.asker.moral=80;click({a:'panelKapat'});click({a:'dunyayaCik'});click({c:hq.yol[1]});click({a:'yolaCik'});
for(let i=0;i<500&&S.aktif;i++){G.adim();if(S.enc){click({a:'encSec',k:'savas'});let k=0;while(S.savas&&!S.savas.bitti&&k++<5)click({a:'emir',i:1});console.log('savaş',S.savas.sonuc,S.savas.kayit.slice(-1)[0]);click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'serbest'});}}
console.log('haydut görevi kaldı mı',S.gorevler.some(g=>g.tur==='haydut'),'görevler',S.gorevler.map(g=>g.tur));
const mk=S.gorevler.find(g=>g.tur==='mektup');if(mk){S.sehir=mk.hedef;S.mod='sehir';click({b:'han'});click({a:'teslim',id:mk.id});console.log('mektup:',S.son.metin);}
click({a:'sekme',v:'defter'});
for(let i=0;i<40;i++)G.gunIsle();console.log('süre testi görevler',S.gorevler.length);
console.log('SON TAMAM');
S.hizmet={tur:'parali',lord:'bursa',bas:S.gun};S.para=100;S.ordu={azap:10,okcu:0};delete S.ordu.okcu;S.asker.sayi=10;S.stok.bugday=100;const pp=S.para;for(let i=0;i<10;i++)G.gunIsle();console.log('paralı 10 gün net',S.para-pp,'(ücret ~70, gider ~60)');
S.hizmet={tur:'timar',lord:'bursa',bas:S.gun,koy:'Gürsu'};S.lordIliski.bursa=40;const p2=S.para;for(let i=0;i<14;i++)G.gunIsle();console.log('tımar 14 gün net',S.para-p2,S.hizmet&&S.hizmet.tur);
// asker türleri
S.aktif=null;S.enc=null;S.savas=null;S.esirSecim=null;S.mod='sehir';S.sehir='edirne';S.para=3000;S.itibar=40;S.hizmet=null;S.ordu={};G.S.asker.sayi=0;
click({a:'sekme',v:'harita'});click({a:'panelKapat'});click({b:'arena'});click({a:'arenaSek',k:'asker'});console.log('havuz edirne',JSON.stringify(S.havuz.edirne.n));
click({a:'topla',k:'acemi',n:5});click({a:'topla',k:'acemi',n:5});click({a:'topla',k:'akinci',n:5});click({a:'panelKapat'});click({b:'han'});click({a:'topla',k:'sekban',n:5});
console.log('ordu',JSON.stringify(S.ordu),S.asker.sayi,'gider',Math.round(S.para));
S.stok.bugday=60;S.asker.moral=80;S.tecrube={acemi:200,akinci:60};S.stok.binek=2;click({a:'sekme',v:'ordu'});click({a:'terfi',k:'acemi',u:'okcu'});click({a:'terfi',k:'acemi',u:'akinci'});click({a:'terfi',k:'akinci',u:'sipahi'});console.log('terfi',JSON.stringify(S.ordu),S.son.metin);
click({a:'sekme',v:'harita'});click({a:'panelKapat'});S.panel=null;
for(const emir of [0,1,2]){S.savas=null;S.enc={tip:'haydut',ad:'Test',sayi:30,metin:''};S.aktif={tur:'yol',from:'edirne',to:'istanbul',gun:3,gecen:1,p:.5,sure:3,durdu:true,encBakildi:true,prev:{para:0,itibar:0,nam:0,b:S.beceri,asker:0}};click({a:'encSec',k:'savas'});let k=0;while(S.savas&&!S.savas.bitti&&k++<5)click({a:'emir',i:emir});console.log('emir',emir,S.savas.sonuc,S.savas.kayit.join(' / ').slice(0,160),'kalan',JSON.stringify(S.ordu));G.anaGorunum();click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'fidye'});S.aktif=null;}
click({a:'sekme',v:'ansik'});click({a:'sekme',v:'ordu'});console.log('ASKER TAMAM');
// düello, kuşatma, gönül, tarih
S.aktif=null;S.enc=null;S.savas=null;S.esirSecim=null;S.mod='sehir';S.sehir='bursa';S.para=5000;S.panel=null;
click({a:'sekme',v:'harita'});click({b:'lord'});click({a:'arenaGir',i:0});console.log('düello',S.duello&&S.duello.gerek,'darbe');
let tur=0;while(S.duello&&!S.duello.bitti&&tur++<40){const H={sol:'sol',sag:'sag',ust:'egil',acik:'saldir'}[S.duello.hamle];click({a:'duello',k:tur%5===0?'sol':H});G.anaGorunum();}
console.log('düello sonuç',S.duello.zafer,S.duello.sonMetin);click({a:'duelloKapat'});
// savaş arazi/düzen
S.ordu={azap:20,akinci:10};S.asker.sayi=30;S.stok.bugday=50;S.enc={tip:'haydut',ad:'X',sayi:30,metin:''};S.aktif={tur:'yol',from:'bursa',to:'istanbul',gun:3,gecen:1,p:.5,sure:3,durdu:true,encBakildi:true,prev:{para:0,itibar:0,nam:0,b:S.beceri,asker:0}};
G.anaGorunum();click({a:'encSec',k:'savas'});console.log('arazi',S.savas.arazi);G.anaGorunum();click({a:'duzen',k:'hilal'});G.anaGorunum();click({a:'emir',i:4});click({a:'emir',i:0});click({a:'emir',i:4});let kk=0;while(!S.savas.bitti&&kk++<5)click({a:'emir',i:0});console.log('savaş',S.savas.sonuc,S.savas.kayit.join(' | ').slice(0,200));click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'fidye'});
// reis düellosu
S.enc={tip:'haydut',ad:'Reis Test',sayi:20,metin:''};S.aktif.durdu=true;click({a:'encSec',k:'reis'});console.log('reis düello',!!S.duello);tur=0;while(S.duello&&!S.duello.bitti&&tur++<40){click({a:'duello',k:'yanlis'});}console.log('reis',S.duello.sonMetin);click({a:'duelloKapat'});S.aktif=null;
// kuşatma
S.itibar=600;S.isler={};S.mod='sehir';S.sehir='bursa';S.gorevler=[];click({a:'panelKapat'});click({b:'han'});const kq=S.isler.bursa.liste.find(x=>x.tur==='kale');console.log('kale görevi',kq&&kq.metin);click({a:'gorevAl',id:kq.id});
click({a:'panelKapat'});click({b:'kapi'});click({a:'kusatmaBas',id:kq.id});console.log('kuşatma',!!S.kusatma,S.kusatma&&S.kusatma.garnizon);
S.stok.kereste=30;S.stok.demir=20;S.stok.komur=10;S.beceri.zanaat=450;S.stok.bugday=200;S.ordu={azap:30,yeniceri:20,akinci:10};G.S.asker.sayi=60;
for(const k of ['koc','mancinik','top','abluka','siz','rusvet','teslim']){if(!S.kusatma||S.kusatma.bitti)break;click({a:'kus',k});G.anaGorunum();console.log(' ',k,'→',S.son.metin.slice(0,90),'| sur',S.kusatma.sur,'garn',S.kusatma.garnizon);}
let hk=0;while(S.kusatma&&!S.kusatma.bitti&&hk++<5){click({a:'kus',k:'hucum'});}
console.log('kuşatma sonuç',S.kusatma&&S.kusatma.sonMetin);G.anaGorunum();click({a:'kusKapat'});
// gönül
S.cins='erkek';click({a:'panelKapat'});click({b:'han'});const aday=S.kisiler.find(k=>k.sehir==='bursa'&&k.yer==='han')||S.kisiler.find(k=>k.sehir==='bursa');console.log('aday',aday.kim,aday.tur,aday.yer);
S.panel=aday.yer;S.stok.kolye=5;S.stok.kumas=5;S.stok.ipek=5;S.itibar=600;S.beceri.bilgi=50;S.lordIliski.bursa=50;
for(let d=0;d<15&&!aday.evli;d++){click({a:'sohbetAc',id:aday.id});G.anaGorunum();const sh=S.sohbet;if(!sh){G.gunIsle();continue;}
 let sec=!aday.tanis?'tanis':aday.gonul>=70?'teklif':(sh.konular.includes(({sakin:'aile',nese:'saka',gurur:'cesaret',bilge:'ilim'})[aday.kis])?({sakin:'aile',nese:'saka',gurur:'cesaret',bilge:'ilim'})[aday.kis]:'hediye');
 click({a:'sohbetSec',k:sec});G.anaGorunum();click({a:'sohbetKapat'});G.gunIsle();}
console.log('evli mi',aday.evli,'gönül',aday.gonul,S.son&&S.son.metin);
for(let i=0;i<800;i++)G.gunIsle();console.log('çocuklar',JSON.stringify(S.cocuklar),'tarih olayları',S.tarihDone.length);
click({a:'sekme',v:'karakter'});click({a:'sekme',v:'ansik'});console.log('BÜYÜK TAMAM');
console.log(S.kisiler.slice(0,8).map(k=>k.ad+' / '+k.kim+' / '+k.kis).join('\n'));
// hikâye
S.parsomen=true;click({a:'sekme',v:'harita'});console.log('parşömen',G.anaGorunum().includes('parsomen'));click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
S.intikam={asama:0,sorulan:[],yol:null,bitti:false};S.aktif=null;S.mod='sehir';
for(const c of ['bursa','istanbul','edirne']){S.sehir=c;S.hanciGun={};S.panel=null;click({b:'han'});click({a:'hanci'});click({a:'hanciKonu',k:'intikam'});console.log(' ',c,S.hanciKonus.satir.slice(-1)[0].m.slice(-120));click({a:'hanciKapat'});}
console.log('intikam',JSON.stringify(S.intikam));
const yol=S.intikam.yol;S.sehir=yol[0];S.mod='sehir';S.panel=null;S.ordu={yeniceri:40,sipahi:20};G.S.asker.sayi=60;S.stok.bugday=200;S.asker.moral=90;click({a:'dunyayaCik'});click({c:yol[1]});S.para=5000;click({a:'yolaCik'});
for(let i=0;i<500&&S.aktif;i++){G.adim();if(S.enc){console.log('karşılaşma',S.enc.intikam,S.enc.metin.slice(0,80));click({a:'encSec',k:'savas'});click({a:'duzen',k:'hilal'});let k=0;while(S.savas&&!S.savas.bitti&&k++<5)click({a:'emir',i:0});console.log(S.savas.kayit.slice(-2).join(' | '));click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'serbest'});}}
console.log('intikam sonra',S.intikam.asama,S.intikam.bitti);
// rüya
S.ruyaGoruldu=false;S.mod='sehir';S.panel=null;click({b:'han'});click({a:'dinlen'});for(let i=0;i<100&&S.aktif;i++)G.adim();console.log('rüya',!!S.ruya,G.anaGorunum().includes('ruyasvg'));click({a:'ruyaSor'});console.log(G.anaGorunum().includes('Ben senim'));click({a:'ruyaUyan'});console.log(S.son.metin.slice(0,60));click({a:'sekme',v:'defter'});console.log('HİKÂYE TAMAM');
// görsel ve konuşma
S.mod='sehir';S.sehir='konya';S.panel=null;S.aktif=null;S.hanciGun={};click({b:'han'});click({a:'hanci'});for(const k of ['ismarla','haber','lord','dedikodu','intikam','is'])click({a:'hanciKonu',k});console.log('hancı satır',S.hanciKonus.satir.length,G.anaGorunum().includes('portre'));click({a:'hanciKapat'});
S.panel=null;click({b:'lord'});console.log('lord portre',G.anaGorunum().includes('portre'));
S.ruyaGoruldu=true;S.ruya={tip:'kurt'};console.log('rüya',G.anaGorunum().includes('ruyasvg'));click({a:'ruyaRastUyan'});console.log(S.son.metin);
S.ordu={azap:20,okcu:10,akinci:10};G.S.asker.sayi=40;S.stok.bugday=99;S.savas=null;S.enc={tip:'haydut',ad:'Y',sayi:40,metin:''};S.aktif={tur:'yol',from:'konya',to:'ankara',gun:3,gecen:1,p:.5,sure:3,durdu:true,encBakildi:true,prev:{para:0,itibar:0,nam:0,b:S.beceri,asker:0}};click({a:'encSec',k:'savas'});click({a:'duzen',k:'yay'});click({a:'emir',i:1});const h=G.anaGorunum();console.log('ok yağmuru',(h.match(/class="ok"/g)||[]).length,'ok');click({a:'emir',i:0});console.log('hücum',G.anaGorunum().includes('hucum'));
click({a:'sekme',v:'ansik'});console.log('padişah',G.anaGorunum?1:0);console.log('GÖRSEL TAMAM');
// envanter, manken, kıyafet, düğün
S.aktif=null;S.mod='sehir';S.sehir='istanbul';S.panel=null;S.para=9000;S.sohbet=null;S.dugun=null;
click({a:'sekme',v:'envanter'});console.log('envanter sekmesi',G.anaGorunum?1:0);
click({a:'sekme',v:'harita'});click({b:'tuccar'});click({a:'kiyAl',k:'ipek'});click({a:'kiyAl',k:'samur'});console.log('kıyafetler',S.kiyafetler,S.donanim.kiyafet);
click({a:'panelKapat'});click({b:'demirci'});for(const z of ['cicak','krug','demirkol','dizcek'])click({a:'zirhAl',k:z});console.log('donanım',JSON.stringify(S.donanim));
click({a:'sekme',v:'karakter'});click({a:'sekme',v:'envanter'});click({a:'kiyGiy',k:'ipek'});
click({b:'lord'});click({a:'sekme',v:'harita'});console.log('harita düğmesi panel',S.panel);
const ad2=S.kisiler.find(k=>k.sehir==='istanbul'&&!k.evli);S.es=null;ad2.gonul=90;ad2.tanis=true;ad2.son=-1;S.itibar=900;S.lordIliski.istanbul=60;S.panel=ad2.yer;click({a:'sohbetAc',id:ad2.id});click({a:'sohbetSec',k:'teklif'});console.log('düğün',!!S.dugun,G.anaGorunum().includes('fener'));click({a:'dugunKapat'});console.log(S.son.metin);
click({a:'sekme',v:'ansik'});console.log('EKİPMAN TAMAM');
