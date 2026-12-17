const HIT=+(process.env.HIT||20);
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={D:{turnuvalar,duelloBaslat,duelloTur,duelloBitir,HAMLE2,rakipSVG,rnd,snap,orduSay,IKNA_ETKI},get S(){return S},UI,render,mankenSVG,yoldasHTML,akisHTML,KIYAFET,ZIRHLAR,giysiIkon,zirhIkon,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__;const app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;const t=G.D.turnuvalar()[0];S.sehir=t.c;S.gun=t.bas+1;S.para=500;const i0=S.itibar;
click({b:'arena'});ok(app().includes('Turnuvaya yazıl'),'turnuva ekranı');click({a:'turnuvaGir'});ok(S.turnuva&&S.turnuva.tur===0,'yazıldı');
for(let r=0;r<3;r++){click({a:'turnuvaTur'});ok(S.duello&&S.duello.tip==='turnuva','tur '+(r+1)+' düellosu');let n=0;
 while(!S.duello.bitti&&n++<200){const d=S.duello,H=G.D.HAMLE2[d.hamle];const c=H.k==='sal'?H.dogru:H.k==='kor'?H.acik:'vsol';click({a:'duello',k:c});const x=S.duello;if(!x.bitti){if(x.kalan<=0)G.D.duelloBitir(true);else if(x.can<=0)G.D.duelloBitir(false);else G.D.duelloTur();}}
 const z=S.duello.zafer;click({a:'duelloKapat'});console.log('tur',r+1,z?'kazandı':'kaybetti',S.son.metin);if(!z)break;}
console.log('itibar',i0,'→',S.itibar,'kupa',(S.kupalar||[]).length);ok(S.panel==='arena','arenaya döndü');
