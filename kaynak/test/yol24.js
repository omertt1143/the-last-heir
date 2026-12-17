const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,adim,YER,dunyaHTML,erzakGun,askerEkle,orduSay}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=20000;S.itibar=600;S.sehir='istanbul';
console.log('yer sayısı',Object.keys(G.YER).length,Object.values(G.YER).reduce((a,y)=>(a[y.tur]=(a[y.tur]||0)+1,a),{}));
G.askerEkle('azap',40);G.orduSay();S.stok={};
click({a:'dunyayaCik'});click({c:'bagdat'});click({a:'yolaCik'});ok(G.UI.erzakUyari&&app().includes('Erzakın yetmiyor'),'erzak uyarısı');
click({a:'erzakYol'});ok(G.erzakGun()>=G.UI.erzakUyari?.g||G.erzakGun()>10,'erzak alındı '+G.erzakGun());
click({a:'yolaCik'});ok(S.aktif&&S.aktif.duraklar.length>=1,'uzun yolda konak '+S.aktif.gun+' gün, '+S.aktif.duraklar.length+' konak');
let mola=0;for(let i=0;i<3000&&S.aktif;i++){G.adim();if(S.enc){click({a:'encSec',k:'ode'});}if(S.savas){S.savas=null;S.aktif.durdu=false;}if(S.mola){mola++;G.render();ok(app().includes('Yola devam'),'kervansaray ekranı: '+S.mola.ad);click({a:'molaSec',k:'kal'});click({a:'molaSec',k:'devam'});}}
ok(mola>=1&&S.sehir==='bagdat','bağdata varıldı');
// açlık
S.stok={};const a0=S.asker.sayi;click({a:'dunyayaCik'});click({c:'halep'});click({a:'yolaCik'});click({a:'yolaCikZorla'});for(let i=0;i<3000&&S.aktif;i++){G.adim();if(S.enc)click({a:'encSec',k:'ode'});if(S.savas){S.savas=null;S.aktif.durdu=false;}if(S.mola)click({a:'molaSec',k:'devam'});}
ok(S.asker.sayi<a0&&S.can<100,'açlık: asker '+a0+'→'+S.asker.sayi+', can '+S.can);
// özel yer
const Y=Object.values(G.YER).find(y=>y.c==='halep')||Object.values(G.YER)[0];S.sehir=Y.c;S.mod='dunya';S.stok.bugday=50;G.render();
click({y:Y.id});ok(S.hedefYer===Y.id&&app().includes('yola çık'),'yer seçildi: '+Y.ad);click({a:'yolaCik'});if(G.UI.erzakUyari)click({a:'yolaCikZorla'});
for(let i=0;i<2000&&S.aktif&&!S.yerOlay;i++){G.adim();if(S.enc)click({a:'encSec',k:'ode'});if(S.savas){S.savas=null;S.aktif.durdu=false;}}
ok(S.yerOlay,'yere varıldı');G.render();ok(app().includes(Y.ad),'yer ekranı');
const k={kamp:'gozetle',kacak:'besle',harabe:'ara',oba:'misafir',maden:'calis'}[Y.tur];click({a:'yerSec',k});ok(S.yerOlay.cevap,'yer eylemi: '+S.yerOlay.cevap.slice(0,60));
click({a:'yerSec',k:'devam'});for(let i=0;i<500&&S.aktif;i++)G.adim();ok(!S.aktif&&S.sehir===Y.c,'şehre dönüldü');
// kamp saldırısı
const K=Object.values(G.YER).find(y=>y.tur==='kamp');S.sehir=K.c;S.mod='dunya';S.yerGun={};G.render();click({y:K.id});click({a:'yolaCik'});if(G.UI.erzakUyari)click({a:'yolaCikZorla'});
for(let i=0;i<2000&&S.aktif&&!S.yerOlay;i++){G.adim();if(S.enc)click({a:'encSec',k:'ode'});if(S.savas){S.savas=null;S.aktif.durdu=false;}}
const p0=S.para;S.beceri.dovus=900;click({a:'yerSec',k:'saldir'});ok(S.enc&&S.enc.kamp,'kamp baskını');click({a:'encSec',k:'tek'});ok(S.para>p0+50,'kamp ganimeti '+(S.para-p0)+' · '+(S.son&&S.son.metin.slice(-90)));
// harita görüntüleri
S.sehir='istanbul';S.mod='dunya';S.hedef=null;S.hedefYer=null;S.aktif={tur:'yol',from:'istanbul',to:'bagdat',gun:30,p:0.42,gecen:12,durdu:true,duraklar:[14/30,28/30],durakI:0,sure:30};
const css=`<style>.lbl{fill:#f6ecd0;font-family:Georgia,serif;paint-order:stroke;stroke:#2a1d0e;stroke-width:1.2px}.road{stroke:#e8d49a;stroke-width:.8;stroke-dasharray:3 3;opacity:.8;fill:none}.road.deniz{stroke:#bfe0f0;stroke-dasharray:1.5 2.5;opacity:.6}.here,.dest{fill:none;stroke:#f2c75c;stroke-width:1.5}.klbl{font-size:2.3px;font-family:Georgia,serif;fill:#2a1d0e;text-anchor:middle;paint-order:stroke;stroke:#efe2b4;stroke-width:.5px}.ordulbl{fill:#5a1a14;font-weight:bold}.haylbl{fill:#8a1a14}.yerlbl{font-size:2.5px;fill:#3a0e0e;font-weight:bold}</style>`;
[[2,'z2'],[3.4,'z3']].forEach(([z,n])=>{G.UI.harZoom=z;const h=G.dunyaHTML();const svg=h.match(/<svg viewBox="0 0 320 190"[^>]*>[\s\S]*?<\/svg><\/div>/)[0].replace('</div>','').replace(/<svg [^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n==='z2'?'150 90 110 66':'170 105 62 37'}" width="1100" height="660">`+css);fs.writeFileSync('gor/'+n+'.svg',svg);});
