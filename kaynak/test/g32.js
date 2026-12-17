const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:true,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,dunyaHTML,CITIES}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=5000;console.log('şehir',Object.keys(G.CITIES).length);
S.mod='sehir';S.panel=null;click({b:'demirci'});ok(app().includes('Tek elli')&&app().includes('El baltası'),'demirci kategorileri');click({a:'silahKat',k:'cift'});ok(app().includes('Zweihänder'),'çift elli');click({a:'silahSec',k:'ikielli'});ok(app().includes('Döv'),'detay');click({a:'demSek',k:'zirh'});ok(app().includes('Zırhçı'),'zırhçı sekmesi');click({a:'panelKapat'});
const css=`<style>.lbl{fill:#f6ecd0;font-size:5.6px;font-family:Georgia,serif;paint-order:stroke;stroke:#2a1d0e;stroke-width:2px}.road{stroke:#e8d49a;stroke-width:1.1;stroke-dasharray:3 3;opacity:.8;fill:none}.road.deniz{stroke:#bfe0f0;opacity:.5}.here,.dest{fill:none;stroke:#f2c75c;stroke-width:2}.klbl{display:none}</style>`;
for(const [g,n] of [[290,'ocak'],[17,'nisan'],[108,'temmuz'],[200,'ekim']]){S.gun=g;S.mod='dunya';G.UI.harZoom=1;const h=G.dunyaHTML();const svg=h.match(/<svg viewBox="0 0 320 190"[^>]*>[\s\S]*?<\/svg><\/div>/)[0].replace('</div>','').replace(/<svg [^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="1600" height="950">'+css);fs.writeFileSync('gor/m_'+n+'.svg',svg);}
