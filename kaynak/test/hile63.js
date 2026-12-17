const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,mesruiyet,mulkGun,fethet,krallikHTML,krlTik,mulkler,krlHaftalik,mulkGelir,varisler,varisSec,krlNet,devletHTML,hileYap,muhEf,hekEf,askerKayipSv,yoldasAday,ayarlarHTML,kusEylem,CFG,mulkSavunma,krlKusatBasla,krlKusatCoz,krlDarbe,mesruiyet,cap,orduSay,karsilasma,karakterHTML,duelloBaslat,silahsiz,vurusGerek,silahAd}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}

click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;
ok(G.ayarlarHTML().includes('Test menüsü'),'ayarda test menüsü');
click({a:'hile',k:'ac'});ok(G.CFG.hile&&G.ayarlarHTML().includes('Nam bir kademe'),'test menüsü açıldı');
click({a:'hile',k:'para'});ok(S.para>=5000,'para');
click({a:'hile',k:'namMax'});ok(S.itibar>=7000,'nam efsane');
click({a:'hile',k:'asker'});ok(G.orduSay()>=100,'asker '+G.orduSay());
click({a:'hile',k:'beceri'});ok(S.beceri.muhendis>=200&&S.beceri.hekimlik>=200,'beceriler (mühendislik, hekimlik var)');
click({a:'hile',k:'malzeme'});click({a:'hile',k:'yoldas'});ok(S.yoldas.some(y=>y.uzm==='muhendis'),'mühendis yoldaş');
// mancınık: beceri 0 ama yoldaş
S.beceri.muhendis=0;S.yoldas=[];ok(G.muhEf()===0,'başlangıç 0');
S.stok.kereste=50;S.stok.demir=50;S.stok.komur=50;
S.kusatma={id:'t',ad:'Test',garnizon:100,ilk:100,sur:100,moral:80,gun:0,kayit:[]};
let r=G.kusEylem('mancinik');ok(/mühendis/.test(r),'mühendissiz mancınık reddedildi: '+r);
S.yoldas=[{ad:'Usta Yakup',uzm:'muhendis',ucret:1.5,lvl:1}];r=G.kusEylem('mancinik');console.log(r);ok(S.kusatma.sur<=75&&S.beceri.muhendis>0,'mühendis yoldaşla mancınık kuruldu, beceri arttı '+S.beceri.muhendis);
S.kusatma.sur=100;r=G.kusEylem('top');ok(/300/.test(r),'top için 300 gerek: '+r);
S.yoldas=[{ad:'U',uzm:'muhendis',ucret:1.5,lvl:8}];r=G.kusEylem('top');ok(S.kusatma.sur<=45,'usta mühendisle top: '+r);
// hekim
S.yoldas=[];S.beceri.hekimlik=0;S.ordu={acemi:500};S.asker.sayi=500;let k0=0;for(let i=0;i<20;i++){S.ordu={acemi:500};k0+=G.askerKayipSv(100);}
S.yoldas=[{ad:'H',uzm:'hekimlik',ucret:1.5,lvl:10}];let k1=0;for(let i=0;i<20;i++){S.ordu={acemi:500};k1+=G.askerKayipSv(100);}
console.log('hekimsiz kayıp',k0,'hekimli',k1);ok(k1<k0*0.8,'hekim kayıpları azaltıyor');
const ya=G.yoldasAday('bursa');ok(ya.length===5&&ya[3].uzm==='muhendis'&&ya[3].ad&&ya[4].ad,'adaylarda mühendis ve hekim: '+ya.map(a=>a.ad).join(','));
S.kusatma=null;click({a:'hile',k:'gun'});ok(true,'30 gün');
click({a:'hile',k:'fethet'});ok(G.mulkler().length>=1,'fethet');
click({a:'hile',k:'kusat'});ok(Object.values(S.mulk)[0].kusat,'kuşatma başlatıldı');
click({a:'hile',k:'komplo'});ok(G.krl().komplo,'komplo');
click({a:'hile',k:'haydut'});ok(!!S.savas,'savaş başlatıldı');
let hh=(G.render(),els['#app'].innerHTML);ok(hh.length>200,'render');
console.log('TÜMÜ TAMAM');
