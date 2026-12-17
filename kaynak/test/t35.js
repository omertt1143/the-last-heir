const HIT=+(process.env.HIT||20);
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={D:{duelloBaslat,duelloTur,duelloBitir,HAMLE2,rakipSVG,rnd,snap,orduSay,IKNA_ETKI},get S(){return S},UI,render,mankenSVG,yoldasHTML,akisHTML,KIYAFET,ZIRHLAR,giysiIkon,zirhIkon,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__;const app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;ok(S.parsomen,'parşömen');click({a:'yemin'});
ok(S.ogretici&&app().includes('ogrfs')&&!app().includes('id="nav"'),'öğretici tam ekran');
click({a:'ogrIleri'});ok(S.ogretici.adim===1&&app().includes('gonullu'),'gönüllüler');
click({a:'ogrIleri'});ok(S.ogretici.adim===1,'3 seçmeden geçilmez');
[0,1,2,3].forEach(i=>click({a:'ogrGon',i}));click({a:'ogrIleri'});ok(S.ogretici.adim===2&&G.D.orduSay()===4,'4 asker alındı');
ok(app().includes('kademe')&&app().includes('Yeniçeri'),'kademe ağacı');
click({a:'ogrIleri'});ok(S.ogretici.adim===3&&app().includes('ogrminiler'),'dövüş dersi');
click({a:'ogrDuello'});ok(S.duello&&S.duello.tip==='ogretici'&&S.duello.gerek===4,'antrenman düellosu gerek '+S.duello.gerek);
ok(app().includes('ipucu'),'doğru düğme parlıyor');
let n=0;while(!S.duello.bitti&&n++<50){const d=S.duello,H=G.D.HAMLE2[d.hamle];const c=H.k==='sal'?H.dogru:H.k==='kor'?H.acik:'vsol';click({a:'duello',k:c});const x=S.duello;if(!x.bitti){if(x.kalan<=0)G.D.duelloBitir(true);else if(x.can<=0)G.D.duelloBitir(false);else G.D.duelloTur();}}
ok(S.duello.zafer,'antrenman kazanıldı');click({a:'duelloKapat'});ok(!S.duello&&S.ogretici.adim===4&&app().includes('ogrsec'),'haydut seçimi');
// savaş yolu
const yedek=JSON.stringify(S);
click({a:'ogrSec',k:'savas'});ok(S.savas&&S.savas.ogr&&app().includes('kocbar')&&!app().includes('id="nav"'),'öğretici savaşı, koç');
click({a:'kendin',v:0});click({a:'duzen',k:'hilal'});let t=0;while(!S.savas.bitti&&t++<5)click({a:'emir',i:2});
console.log('savaş sonucu',S.savas.sonuc,'ordu',G.D.orduSay(),S.savas.kayit.slice(-2).join(' | '));
click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'serbest'});
ok(S.ogretici&&S.ogretici.adim===5&&app().includes('Oyuna başla'),'son ekran');
click({a:'ogrBitir'});ok(!S.ogretici&&app().includes('id="nav"'),'oyun başladı');
ok(app().includes('⚔</b>Ordu'),'ordu sekmesi görünür');
console.log('acik',JSON.stringify(S.acik),S.para,S.gun,S.say);ok(!app().includes('class="chip" data-b="tuccar"'),'tüccar kilitli');click({b:'tuccar'});ok(S.panel!=='tuccar','kilitli binaya girilmez');if(S.acilisK.length){ok(app().includes('acilisov'),'öğreticide açılan kart sonra çıkar');click({a:'acilisTamam'});}
ok(app().includes('kilitli'),'kilit ipucu görünüyor');
// kilit açılışı
S.para=1000;render();ok(app().includes('acilisov'),'açılış kartı '+S.acilisK);S.acilisK.unshift('demirci');
while(S.acilisK.length&&S.acilisK[0]!=='demirci')click({a:'acilisTamam'});click({a:'acilisGit'});ok(S.panel==='demirci','göster → demirci paneli');
click({a:'panelKapat'});while(S.acilisK.length)click({a:'acilisTamam'});
click({a:'sekme',v:'defter'});ok(app().includes('Açılanlar'),'defterde açılanlar');click({a:'sekme',v:'harita'});
// ikna yolları: konuş
const S0=JSON.parse(yedek);for(const k in S0)S[k]=S0[k];render();
click({a:'ogrSec',k:'konus'});ok(S.ikna&&S.ikna.ogr&&app().includes('iknafs'),'öğretici ikna');
let q=0;while(S.ikna&&S.ikna.faz!=='son'&&q++<30){const I=S.ikna;const best=Object.keys(G.D.IKNA_ETKI[I.hal]).sort((a,b)=>G.D.IKNA_ETKI[I.hal][b][0]-G.D.IKNA_ETKI[I.hal][a][0])[0];click({a:'iknaSec',k:best});click({a:'iknaDevam'});}
ok(S.ikna.sonuc==='kazandi','ikna kazanıldı tur '+S.ikna.tur);click({a:'iknaSon',k:'git'});ok(!S.ikna&&S.ogretici.adim===5&&S.ogretici.sonuc,'ikna sonucu öğreticiye döndü');
// gerçek karşılaşmada ikna: istatistik
let kaz=0,kav=0,ucr=0,R=300;
for(let r=0;r<R;r++){S.ogretici=null;S.aktif={tur:'yol',from:'bursa',to:'edirne',gun:5,gecen:1,p:0.3,durdu:true,sure:5,prev:G.D.snap()};S.enc={tip:'haydut',ad:'Deli Bekir',sayi:20,metin:'x'};S.para=500;S.beceri.hitabet=HIT;
 click({a:'encSec',k:'konus'});if(!S.ikna)throw 'ikna başlamadı';
 let z=0;while(S.ikna.faz!=='son'&&z++<20){const I=S.ikna;let k;
  if(Math.random()<0.6){k=Object.keys(G.D.IKNA_ETKI[I.hal]).sort((a,b)=>G.D.IKNA_ETKI[I.hal][b][0]-G.D.IKNA_ETKI[I.hal][a][0])[0];}else k=G.D.rnd(['anlayis','ovgu','teklif','gozdagi','kurnaz']);
  click({a:'iknaSec',k});if(S.ikna.faz==='sec')click({a:'iknaSec',k:'anlayis'});click({a:'iknaDevam'});}
 const s=S.ikna.sonuc;s==='kazandi'?kaz++:s==='kavga'?kav++:ucr++;
 click({a:'iknaSon',k:s==='kazandi'?'al':s==='ucret'?'ode':'kavga'});
 if(s==='kavga'&&!(S.savas||S.duello))throw 'kavga başlamadı';S.savas=null;S.duello=null;S.esirSecim=null;}
console.log('%60 doğru oynayan, 20 haydut: ikna',kaz,'ücret',ucr,'kavga',kav);
// vazgeç enc'e döner
S.aktif={tur:'yol',from:'bursa',to:'edirne',gun:5,gecen:1,p:0.3,durdu:true,sure:5,prev:G.D.snap()};S.enc={tip:'haydut',ad:'Deli Bekir',sayi:10,metin:'x'};
click({a:'encSec',k:'konus'});click({a:'iknaVazgec'});ok(S.enc&&!S.ikna,'vazgeç seçeneklere döner');
// eski kayıt: hepsi açık
delete S.acik;S.gun=50;render();ok(Object.keys(S.acik).length===10&&!app().includes('acilisov'),'eski kayıt: hepsi açık, kart yok');
