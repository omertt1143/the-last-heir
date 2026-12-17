const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};
const timers=[];global.setTimeout=(f,ms)=>{timers.push({f,ms});return timers.length;};global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,CITIES,CITY_EK,fethet,devletHTML,duelloBaslat,duelloTur,duelloHTML,HAMLE2,mulkler,render,BAHIS_ORAN,KUL_AD,diplo,sahipOf}');
const G=__;let ok=0,bad=0;const T=(n,c)=>{if(c){ok++;}else{bad++;console.log('FAIL',n);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.para=50000;
// map forced
S.zincir=S.zincir||{adim:0,ac:{},t:{}};S.zincir.t.harita=1;S.mod='sehir';S.hikayeKart=null;S.aktif=null;S.duello=null;G.render();/* 197: zincir kalktı, otomatik harita kontrolü emekli */
// bahis
T('bahis oranları',JSON.stringify(G.BAHIS_ORAN)==='[1.3,1.5,1.8]');
// yıkım
global.window.console=console;const osm=Object.keys(G.CITY_EK).filter(c=>G.CITY_EK[c].kul==='osm');
S.mod='sehir';let n=0;osm.forEach(c=>{if(G.sahipOf(c)!=='oyuncu'){G.fethet(c);n++;}});
console.log('dbg',n,osm.length,osm.filter(c=>G.sahipOf(c)!=='oyuncu').join(),JSON.stringify(S.yikik156));T('osm yıkıldı bayrağı',S.yikik156&&S.yikik156.osm!=null);T('devlet devralındı',S.devlet&&S.devlet.ad==='Osmanlı Devleti'&&S.devlet.miras.includes('osm'));
T('yıkım kartı kuyrukta',S.kuyruk156&&S.kuyruk156.length===1&&/yıkıldı/.test(S.kuyruk156[0].baslik));
S.hikayeKart=null;S.mod='sehir';G.render();T('kart gösterildi',S.hikayeKart&&/yıkıldı/.test(S.hikayeKart.baslik));
// ad+sancak editörü
S.hikayeKart=null;S.sehir=osm[0];const h=G.devletHTML();T('editör var',/id="dvAd"/.test(h)&&/Osmanlı mirasçısı/.test(h));
G.UI.dvAd='Karadeniz Hanlığı';click({a:'krl',t:'n156',k:'renk',i:3});click({a:'krl',t:'n156',k:'amb',i:5});click({a:'krl',t:'n156',k:'ad'});
T('ad kaydedildi',S.devlet.ad==='Karadeniz Hanlığı');T('sancak kaydedildi',S.dvSancak.r===3&&S.dvSancak.a===5);
G.UI.dvAd='ab';click({a:'krl',t:'n156',k:'ad'});T('kısa ad reddi',S.devlet.ad==='Karadeniz Hanlığı');
// ven yıkımı ayrı
const ven=Object.keys(G.CITY_EK).filter(c=>G.CITY_EK[c].kul==='ven');ven.forEach(c=>G.fethet(c));T('venedik yıkıldı',S.yikik156.ven!=null&&S.devlet.miras.join()==='osm,ven');
// düello
S.mod='sehir';S.kuyruk156=[];S.hikayeKart=null;
G.duelloBaslat({tip:'arena',ad:'Rakip',hasar:10,sure:3.5});const d=S.duello;
T('süre kısaldı',d.sure<=2.6&&d.sure>=1.5);
let fk=0,N=300,gor=0;for(let i=0;i<N;i++){timers.length=0;d.faz='sec';d.karsi=false;G.duelloTur();const h0=d.hamle;const sal=G.HAMLE2[h0].k==='sal';if(!sal)continue;gor++;const t=timers.find(x=>x.ms<d.sure*1000&&x.ms>0&&Math.abs(x.ms-d.sure*1000*0.42)<2);if(t){fk++;t.f();T('fake yön değiştirdi',d.hamle!==h0&&G.HAMLE2[d.hamle].k==='sal');if(i<3||fk<2)T('ALDATTI yazısı',/ALDATTI/.test(G.duelloHTML()));}}
const oran=fk/gor;console.log('fake oranı',oran.toFixed(2),'saldırı turu',gor);T('fake oranı makul',oran>0.15&&oran<0.5);
// öğretici dokunulmaz
G.duelloBaslat({tip:'ogretici',ad:'Hoca',hasar:5,sure:9});T('öğretici süre 9',S.duello.sure===9);

for(const z of ['kolay','normal','zor','efsane']){S.zorluk=z;S.hikayeKart=null;S.mod='sehir';S.duello=null;G.render();
 G.duelloBaslat({tip:'arena',ad:'R',hasar:10,sure:3.5});const d2=S.duello;let f=0,g=0;for(let i=0;i<400;i++){timers.length=0;d2.faz='sec';d2.karsi=false;d2.tur=i%10;G.duelloTur();if(G.HAMLE2[d2.hamle].k!=='sal')continue;g++;if(timers.find(x=>Math.abs(x.ms-d2.sure*1000*0.42)<2))f++;}
 console.log(z,'süre',d2.sure,'hasar',d2.hasar,'fake',(f/g).toFixed(2),'bahis',JSON.stringify(G.BAHIS_ORAN));}
S.zorluk='kolay';G.duelloBaslat({tip:'arena',ad:'R',hasar:10,sure:3.5});T('kolayda fake yok',(()=>{let f=0;for(let i=0;i<200;i++){timers.length=0;S.duello.faz='sec';S.duello.karsi=false;G.duelloTur();if(timers.find(x=>Math.abs(x.ms-S.duello.sure*1000*0.42)<2))f++;}return f===0;})());
console.log('OK',ok,'BAD',bad);process.exit(bad?1:0);
