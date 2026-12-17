const HIT=+(process.env.HIT||20);
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={D:{dunyaGun,CITIES,duelloBaslat,duelloTur,duelloBitir,HAMLE2,rakipSVG,rnd,snap,orduSay,IKNA_ETKI},get S(){return S},UI,render,mankenSVG,yoldasHTML,akisHTML,KIYAFET,ZIRHLAR,giysiIkon,zirhIkon,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__;const app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;S.ordu={acemi:10};
G.D.dunyaGun();ok(S.ceteler.length===18,'18 çete');const yakin=S.ceteler.filter(C=>C.sayi<=12&&Math.hypot(C.x-G.D.CITIES.bursa.x,C.y-G.D.CITIES.bursa.y)<16);ok(yakin.length>=2,'Bursa yakınında küçük çete '+yakin.map(c=>c.sayi));
click({a:'dunyayaCik'});G.UI.harZoom=2;G.render();ok(app().includes('haylbl'),'haritada çete etiketi');
const C=yakin[0];S.hedefYer=C.id;ok(S.hedefYer===C.id,'çete hedeflendi');
for(let i=0;i<60;i++)G.D.dunyaGun();ok(S.ceteler.some(x=>x.id===C.id),'hedefteki çete kaybolmuyor');
// varış simülasyonu
S.aktif={tur:'yol',from:'bursa',to:'bursa',yer:C.id,gun:2,gecen:2,p:1,durdu:true,sure:2,prev:G.D.snap()};S.yerOlay={id:C.id,cevap:null};G.render();ok(app().includes('Saldır'),'varış ekranı');
click({a:'yerSec',k:'saldir'});ok(S.enc&&S.enc.sayi===C.sayi,'saldırı karşılaşması');click({a:'encSec',k:'savas'});ok(S.savas,'savaş başladı');
let n=0;const K={hucum:'kalkan',ok:'kanat',kanat:'merkez',siper:'okcu'};while(!S.savas.bitti&&n++<10)click({a:'emir2',k:K[S.savas.gorunen]});console.log('sonuç',S.savas.sonuc);
click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'serbest'});
if(S.savas==null)console.log('çete dağıldı mı',!S.ceteler.some(x=>x.id===C.id&&!x.olu),S.son&&S.son.metin);
