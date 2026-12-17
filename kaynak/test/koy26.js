const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,adim,YER,dunyaHTML,ASKERLER,terfi,orduSay}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=1500;S.itibar=120;S.sehir='istanbul';S.stok.bugday=40;
const git=id=>{click({a:'dunyayaCik'});click({y:id});click({a:'yolaCik'});if(G.UI.erzakUyari)click({a:'yolaCikZorla'});for(let i=0;i<2000&&S.aktif&&!S.yerOlay;i++){G.adim();if(S.enc)click({a:'encSec',k:'ode'});if(S.savas){S.savas=null;S.aktif.durdu=false;}}};
const don=()=>{click({a:'yerSec',k:'devam'});for(let i=0;i<500&&S.aktif;i++){G.adim();if(S.enc)click({a:'encSec',k:'ode'});}};
G.render();click({a:'dunyayaCik'});ok(app().includes('harAra'),'harita arama');
const V=Object.values(G.YER).filter(y=>y.tur==='koy'&&y.c==='istanbul');ok(V[0].elit==='istanbul','istanbul özel köyü '+V[0].ad);
git(V[0].id);ok(S.yerOlay,'köye varıldı');G.render();ok(app().includes('Seçkin ocak'),'ocak ekranı');
click({a:'yerSec',k:'tp|acemi|10'});click({a:'yerSec',k:'elit2'});ok(S.ordu.e_ist1===2,'2 kapıkulu adayı: '+S.son.metin.slice(0,50));const n1=G.orduSay();don();
git(V[1].id);click({a:'yerSec',k:'tp|okcu|99'});click({a:'yerSec',k:'tp|acemi|99'});don();console.log('iki köyden sonra ordu',G.orduSay(),'(ilk köyden',n1,') para',S.para);
ok(G.orduSay()>=15,'iki köy 15+ asker');
S.tecrube.e_ist1=100;S.para+=500;const r=G.terfi('e_ist1');ok(S.ordu.e_ist2>=1,'solak terfisi: '+r);
G.UI.harZoom=6;S.mod='dunya';G.render();ok(app().includes('lv4'),'4. kademe');
// görsel
S.aktif=null;const css=`<style>.lbl{fill:#f6ecd0;font-family:Georgia,serif;paint-order:stroke;stroke:#2a1d0e;stroke-width:.6px}.road{stroke:#e8d49a;stroke-width:.5;stroke-dasharray:2 2;opacity:.8;fill:none}.road.deniz{stroke:#bfe0f0}.here,.dest{fill:none;stroke:#f2c75c;stroke-width:.8}.klbl{font-size:1.05px;font-family:Georgia,serif;fill:#2a1d0e;text-anchor:middle;paint-order:stroke;stroke:#efe2b4;stroke-width:.28px}.ordulbl{fill:#5a1a14;font-weight:bold}.haylbl{fill:#8a1a14}.yerlbl{font-size:1.25px;fill:#3a0e0e;font-weight:bold}</style>`;
const h=G.dunyaHTML();const svg=h.match(/<svg viewBox="0 0 320 190"[^>]*>[\s\S]*?<\/svg><\/div>/)[0].replace('</div>','').replace(/<svg [^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="141 104 44 26" width="1100" height="650">`+css);fs.writeFileSync('gor/z4.svg',svg);
