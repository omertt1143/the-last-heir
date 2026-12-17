const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={D:{turnuvalar,duelloBitir,HAMLE2,savasBaslat,savasEmir2,okAt,KITAPLAR,sahafKitaplari,sahafHTML,huzurSoru,SAHISLAR,CITIES,ganimetUret,savasBitir,enerji,okHedefYeni,kendinSec,huzurHTML,harAraSonuc,gorHTML,oyuncuPortre,gunIsle,tanisSec,bitir,kitapBitir,meydanDuello,duelloBaslat,duelloTur,huzurAc,huzurCevap,turnuvaBurada,savasTamHTML,savasSonTamHTML,duelloBitir,sohbetSec,KONU},get S(){return S},UI,render,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__;const app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});ok(app().includes('Medeniyetini seç'),'medeniyet ayrı ekran');click({a:'civ',i:0});G.S.medOk=true;G.S.ekran='kimlik';G.render();ok(!app().includes('Hangi medeniyette'),'karakter ekranında medeniyet listesi yok');ok(app().includes('gorkutu'),'karakter ekranında görünüm seçimi');
G.S.ad='Ömer';click({a:'gorRast'});click({a:'gor',k:'sac',v:'#8a3a1e'});ok(G.S.gorunum.sac==='#8a3a1e','saç rengi seçildi');
click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;S.para=3000;
/* tarihî şahsiyet kapsamı */
const sc=new Set(G.D.SAHISLAR.map(p=>p.sehir));const eks=Object.keys(G.D.CITIES).filter(c=>!sc.has(c));console.log('şahsiyetsiz şehir:',eks.join(',')||'yok');ok(eks.length<=2,'her şehirde şahsiyet');
/* sahaf */
let n=0,bul=0;for(const c of Object.keys(G.D.CITIES)){S.sehir=c;for(let g=0;g<4;g++){S.gun=g*80;const L=G.D.sahafKitaplari(c);n++;bul+=L.length;}}console.log('ortalama sahaf kitabı',(bul/n).toFixed(2));ok(bul/n<1.7,'kitaplar nadir');
S.sehir='bursa';S.gun=10;S.kitaplar=['makyavel'];S.okunan=[];S.mod='sehir';
const t0=S.beceri.taktik;click({a:'kitapOku',k:'makyavel'});ok(S.aktif&&S.aktif.tur==='oku','kitap okumaya başlandı');
G.D.bitir();ok(G.S.beceri.taktik>t0+50&&G.S.okunan.includes('makyavel'),'kitap taktik verdi: '+t0+'→'+G.S.beceri.taktik);
/* taktik kilidi */
S.beceri.taktik=10;S.ordu={acemi:12};G.D.savasBaslat({ad:'Haydut',sayi:15});S.savas.ogr=false;
let h=G.D.savasTamHTML();ok(h.includes('Niyet okumak')||h.includes('kestiremiyorsun'),'taktiksiz niyet görünmüyor');ok(h.includes('taktik 30 gerek'),'okçu emri kilitli');
const dk=S.savas.dusman.sayi;click({a:'emir2',k:'kanat'});ok(S.savas.tur===0,'kilitli emir verilmedi');
click({a:'emir2',k:'kalkan'});ok(S.savas.tur===1,'açık emir verildi');
/* okçu */
S.beceri.taktik=200;S.donanim.silah={t:'yay',q:40};S.enerji=100;S.ordu={acemi:12};G.D.savasBaslat({ad:'Haydut',sayi:15});S.savas.ogr=false;
click({a:'kendin',v:2});ok(S.savas.okcuBen&&S.savas.okHak===3,'okçu modu');const sy0=S.savas.dusman.sayi;
const H=S.savas.okHedef;for(let i=0;i<3;i++){const hd=S.savas.okHedef;G.D.okAt(hd.x+hd.w/2);}ok(S.savas.dusman.sayi<sy0&&S.savas.okHak===0,'oklar düşman düşürdü '+sy0+'→'+S.savas.dusman.sayi);
click({a:'emir2',k:'kalkan'});ok(G.D.enerji()<=80+1,'okçu enerji harcadı '+G.D.enerji());
/* önde savaş */
S.donanim.silah={t:'kilic',q:50};S.enerji=100;S.can=100;S.ordu={acemi:12};G.D.savasBaslat({ad:'Haydut',sayi:40});S.savas.ogr=false;
click({a:'kendin',v:1});click({a:'meydan'});ok(S.duello&&S.duello.tip==='meydan','meydan düellosu');
let nn=0;while(!S.duello.bitti&&nn++<300){const d=S.duello,Hm=G.D.HAMLE2[d.hamle];const c=Hm.k==='sal'?Hm.dogru:Hm.k==='kor'?Hm.acik:'vsol';click({a:'duello',k:c});const x=S.duello;if(!x.bitti){if(x.kalan<=0)G.D.duelloBitir(true);else if(x.can<=0)G.D.duelloBitir(false);else G.D.duelloTur();}}
console.log('duel',JSON.stringify({b:S.duello.bitti,z:S.duello.zafer,k:S.duello.kalan,g:S.duello.gerek,c:S.duello.can,m:S.duello.sonMetin}));click({a:'duelloKapat'});console.log(!!S.duello,!!S.savas,S.savas&&S.savas.benOldurdum,S.savas&&S.savas.dusman.sayi);ok(!S.duello&&S.savas&&S.savas.benOldurdum>0,'meydandan döndü, düşman devirdi '+S.savas.benOldurdum);
/* ganimet */
const L=G.D.ganimetUret(30);console.log('ganimet:',L.join(' | '));ok(L.length>=2,'ganimet çeşitli');
/* turnuva */
const t=G.D.turnuvalar()[0];S.sehir=t.c;S.gun=t.bas+1;S.para=1000;S.mod='sehir';S.savas=null;S.kisiler=S.kisiler||[];S.esirSecim=null;
click({b:'arena'});console.log('dbg',S.panel,S.mod,!!S.aktif,!!S.savas,!!S.esirSecim,S.turnuva&&S.turnuva.c,t.c,S.sehir);G.S.hikayeKart=null;click({a:'turnuvaGir'});if(S.hikayeKart)click({a:'hikayeKapat'});ok(app().includes('Kendine 20 akçe yatır'),'bahis seçenekleri');const p0=S.para;click({a:'bahis',n:50});ok(S.para===p0-50&&S.turnuva.bahis===50,'bahis yatırıldı');
click({a:'turnuvaTur'});const m1=G.D.duelloBitir(true);const so=S.duello.sonMetin;ok(/Bahisçiden/.test(so),'bahis kazanıldı: '+so);
click({a:'duelloKapat'});S.turnuva=null;
S.sehir='bursa';S.mod='sehir';S.gun=200;S.panel='lord';S.itibar=300;S.fiyatDefteri={};S.kabulGun={};
click({a:'kabul'});console.log('hz',!!S.huzur,S.panel,S.mod,S.aktif&&S.aktif.tur,!!S.turnuva,app().slice(0,200));ok(S.huzur&&app().includes('Huzurda'),'huzur penceresi');const sy=S.beceri.siyaset;const li=S.lordIliski.bursa||0;
const dogru=S.huzur.sec.findIndex(x=>x.d);click({a:'huzurCevap',i:dogru});ok(S.beceri.siyaset>sy&&S.lordIliski.bursa>li,'doğru cevap: siyaset+ilişki');click({a:'huzurKapat'});ok(!S.huzur,'huzur kapandı');
S.kabulGun={};click({a:'kabul'});const yanlis=S.huzur.sec.findIndex(x=>!x.d);const li2=S.lordIliski.bursa;click({a:'huzurCevap',i:yanlis});ok(S.lordIliski.bursa<li2,'yanlış cevap: ilişki düştü');click({a:'huzurKapat'});
/* harita arama */
S.mod='dunya';S.sehir='bursa';S.tanit=S.tanit||{};S.tanit.harita=1;S.hikayeKart=null;render();ok(app().includes('harAra'),'arama kutusu');UI=G.UI;G.UI.harAra='edi';ok(G.D.harAraSonuc().includes('Edirne'),'arama sonucu Edirne');
click({c:'edirne'});ok(S.hedef==='edirne','arama sonucuyla hedef seçildi');
S.para=500;S.stok.bugday=300;click({a:'yolaCik'});ok(S.aktif&&S.aktif.to==='edirne','serbest yol');
/* sınırı geçmek serbest */
S.aktif=null;S.mod='dunya';S.sehir='bursa';S.hedef='kazvin';S.para=900;S.itibar=0;S.stok.bugday=300;click({a:'yolaCik'});ok(S.aktif&&S.aktif.to==='kazvin','yabancı şehre nam gerekmeden gidildi');
console.log('TÜMÜ TAMAM');
