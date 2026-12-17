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
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;S.para=2000;
click({a:'al',t:'ipek',n:10});console.log(S.stok.ipek,S.son&&S.son.metin,S.aktif);ok(S.stok.ipek===10&&S.alisYer.ipek.c==='bursa','ipek alındı');
S.sehir='istanbul';S.panel='pazar';render();ok(app().includes('Elindeki mallar burada satılırsa'),'özet kartı');ok(app().includes('Bursa'),'nereden aldığı yazıyor');
click({a:'sat',t:'ipek',n:10});console.log(S.son&&S.son.metin);ok(S.ticaret&&S.ticaret.kayit.length===1,'ticaret defterine yazıldı');
click({a:'sekme',v:'defter'});ok(app().includes('Ticaret defteri'),'defterde görünüyor');
