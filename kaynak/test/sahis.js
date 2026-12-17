const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},SAHISLAR,tarihHTML,render}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.itibar=600;S.para=2000;
let n=0;
for(const P of G.SAHISLAR){S.itibar=[0,100,500,1500][P.nam];S.sehir=typeof P.sehir==='function'?P.sehir():P.sehir;S.gun=Math.max(0,Math.round(((P.bas||1550)-1550)*365)+2);S.panel=null;S.mod='sehir';render();
 if(!app().includes(`data-id="${P.id}"`)){console.log('YOK',P.id,S.sehir,S.gun);continue;}
 click({a:'tanisAc',id:P.id});if(!app().includes(P.ad.slice(0,6)))throw 'ekran '+P.id;
 const i=P.sec.findIndex(c=>c.e&&c.e.ozel==='kehanet');click({a:'tanisSec',i:i>=0?i:0});if(!S.tanisilan[P.id])throw 'secim '+P.id;
 if(P.id==='nostradamus')console.log('kehanet:',S.tanis.cevap.slice(0,140));
 click({a:'tanisKapat'});if(app().includes(`data-id="${P.id}"`))throw 'tekrar '+P.id;n++;}
render();click({a:'sekme',v:'ansik'});
console.log('tanışılan',n,'/',G.SAHISLAR.length,'para',S.para,'itibar',S.itibar,'ozel',JSON.stringify(S.ozel));
console.log(G.tarihHTML().includes('Dönemin insanları')?'ANSİK TAMAM':'ANSİK YOK');
// ölü şehzade görünmemeli
S.sehir='amasya';S.gun=1600;S.tanisilan={};render();console.log(app().includes('data-id="mustafa"')?'HATA mustafa 1554te':'mustafa 1554te yok TAMAM');
