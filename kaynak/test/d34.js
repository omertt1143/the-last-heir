const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={D:{duelloBaslat,duelloTur,duelloBitir,HAMLE2,rakipSVG,rnd,snap},get S(){return S},UI,render,mankenSVG,yoldasHTML,akisHTML,KIYAFET,ZIRHLAR,giysiIkon,zirhIkon,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
eval('0');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=500;S.itibar=0;
G.D.duelloBaslat({tip:'arena',ad:'Kasabalı pehlivan',hasar:12,sure:4,ek:0,odul:20,nm:10});render();
let h=el('#app').innerHTML;ok(h.includes('duelfs')&&!h.includes('id="nav"')&&!h.includes('Hızlandır'),'tam ekran, nav ve hızlandır yok');
ok(S.duello.sure>=2.4&&S.duello.sure<=4.5,'süre '+S.duello.sure);
const svgs={};
let tur=0,kaz=0,kay=0;
for(let oyun=0;oyun<300;oyun++){G.D.duelloBaslat({tip:'arena',ad:'Yiğit',hasar:24,sure:3.2,ek:2,odul:60,nm:30});let n=0;
 while(!S.duello.bitti&&n++<200){const d=S.duello,H=G.D.HAMLE2[d.hamle];svgs[d.hamle]=G.D.rakipSVG(d);
  // iyi oyuncu %80 doğru
  let c;if(Math.random()<0.8)c=H.k==='sal'?H.dogru:H.k==='kor'?H.acik:'vsol';else c=G.D.rnd(['bsol','bsag','egil','vsol','vsag']);
  click({a:'duello',k:c});var ok_=S.duello.faz==='sonuc'||S.duello.bitti;if(!ok_)throw 'faz';
  if(!S.duello.bitti){const x=S.duello;if(x.kalan<=0)G.D.duelloBitir(true);else if(x.can<=0)G.D.duelloBitir(false);else G.D.duelloTur();}}
 tur+=n;S.duello.zafer?kaz++:kay++;render();click({a:'duelloKapat'});}
console.log('iyi oyuncu yiğit: kazanma',kaz,'kayıp',kay,'ort tur',Math.round(tur/300));
G.D.duelloBaslat({tip:'arena',ad:'X',hasar:12,sure:4,ek:0});click({a:'duelloTeslim'});ok(S.duello.bitti&&!S.duello.zafer,'teslim');click({a:'duelloKapat'});ok(!S.duello,'kapandı');
// durdu kurtarma
S.aktif={tur:'yol',from:'bursa',to:'edirne',gun:5,gecen:1,p:0.2,durdu:true,sure:5,prev:G.D.snap()};render();ok(!S.aktif.durdu,'takılı yolculuk çözüldü');
require('fs').writeFileSync('/home/claude/gor/poz.json',JSON.stringify(svgs));
