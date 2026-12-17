const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};const ids={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:i=>ids[i]||null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.btoa=s=>Buffer.from(s,'binary').toString('base64');global.atob=s=>Buffer.from(s,'base64').toString('binary');
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},set S(v){S=v},UI,render,adim,gunIsle,YER,denizde,yolBilgi,askerEkle,orduSay,mulkler,dunyaGun,CITY_EK,CITIES,kayitKodu,kayitCoz,atolyeTahmin,ATOLYE_TUR,hikayeKontrol,sahipOf,yas}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;
// köyler karada
const deniz=Object.values(G.YER).filter(y=>G.denizde(y.x,y.y));ok(deniz.length===0,'denizde yer/köy yok ('+Object.keys(G.YER).length+' yer)');
// rehber
G.render();ok(app().includes('hedefserit'),'hedef şeridi');S.stok.bugday=5;S.sehir='bursa';S.mod='sehir';click({b:'pazar'});click({a:'sat',t:'bugday',n:1});G.render();ok(S.rehber.sat!=null,'rehber: sat tamam');
click({a:'sekme',v:'defter'});ok(app().includes('Rehber')&&app().includes('Ne nerede'),'defter rehberi');click({a:'sekme',v:'harita'});
// deniz yolu
S.sehir='izmir';S.mod='dunya';const yb=G.yolBilgi('kandiye');ok(yb.deniz&&yb.navlun>0,'izmir→kandiye gemi, navlun '+yb.navlun+', '+yb.g+' gün');const yb2=G.yolBilgi('konya');ok(!yb2.deniz,'izmir→konya kara');
S.para=3000;S.itibar=200;S.hedef='kandiye';G.render();ok(app().includes('⛵ gemiyle'),'gemi düğmesi');click({a:'yolaCik'});if(G.UI.erzakUyari)click({a:'yolaCikZorla'});ok(S.aktif&&S.aktif.deniz,'gemiyle yola çıkıldı');
for(let i=0;i<3000&&S.aktif;i++){G.adim();if(S.enc){click({a:'encSec',k:'ode'});}if(S.savas){S.savas=null;S.aktif.durdu=false;}}ok(S.sehir==='kandiye','kandiyeye varıldı');
// kayıt kodu
const kod=G.kayitKodu();ok(kod.startsWith('TG1:')&&G.kayitCoz(kod).sehir==='kandiye','kayıt kodu çöz');ok(store['tg_yeni_yedek'],'otomatik yedek');
// fetih
S.sehir='konya';S.mod='dunya';S.itibar=600;S.para=20000;G.askerEkle('yeniceri',300);G.askerEkle('sipahi',100);G.orduSay();S.asker.moral=90;S.stok.bugday=400;G.render();
ok(app().includes('Konya\'yı kuşat')||app().includes('kuşat'),'kuşat düğmesi');S.sahip={konya:'saf'};G.render();click({a:'sehirKusat'});ok(S.kusatma&&S.kusatma.sehir==='konya','şehir kuşatması '+S.kusatma.garnizon);
for(let i=0;i<6&&S.kusatma&&!S.kusatma.bitti;i++)click({a:'kus',k:'hucum'});ok(S.kusatma.zafer,'kuşatma kazanıldı');click({a:'kusKapat'});
ok(G.sahipOf('konya')==='oyuncu'&&G.mulkler().length===1,'konya fethedildi');ok(G.CITY_EK.konya.lord==='Ömer','lord artık oyuncu');
S.mod='sehir';S.panel=null;G.render();click({b:'lord'});ok(app().includes('Şehrin yönetimi'),'yönetim ekranı');click({a:'vergi',k:'yuksek'});ok(S.mulk.konya.vergi==='yuksek','vergi');click({a:'garnizon',n:10});
const p0=S.para;for(let i=0;i<14;i++)G.gunIsle();console.log('2 hafta şehir geliri raporu:',(S.raporlar.find(r=>r.m.includes('şehir geliri'))||{}).m,'huzur',S.mulk.konya?S.mulk.konya.huzur:'kaybedildi');
// hikaye: intikam bitmiş say
S.intikam.bitti=true;S.hikayeAcildi=false;G.render();ok(S.hikayeKart,'hikaye kartı açıldı');click({a:'hikayeKapat'});G.hikayeKontrol();ok(S.hikaye===1,'ilk hedef tamam (1 şehir)');click({a:'hikayeKapat'});
// devlet
S.sahip.ankara='oyuncu';S.mulk.ankara={garnizon:100,vergi:'orta',huzur:60,vali:null,eski:'osm'};S.sahip.bursa='oyuncu';S.mulk.bursa={garnizon:100,vergi:'orta',huzur:60,vali:null,eski:'osm'};
click({a:'sekme',v:'karakter'});ok(app().includes('devlet kur'),'devlet kur düğmesi');click({a:'devletKur',i:0});ok(S.devlet&&S.hikaye===2,'devlet: '+S.devlet.ad);click({a:'hikayeKapat'});click({a:'sekme',v:'harita'});
// AI fetih
let deg=0;const once=JSON.stringify(S.sahip);for(let i=0;i<2000;i++)G.dunyaGun();const deg2=Object.keys(G.CITIES).filter(c=>G.sahipOf(c)!==G.CITY_EK[c].kul&&G.sahipOf(c)!=='oyuncu');console.log('2000 günde AI el değiştiren:',deg2.map(c=>c+'→'+G.sahipOf(c)).join(', '));
// ölüm ve veraset
S.cocuklar=[{ad:'Selim',cins:'e',dogum:S.gun-20*365}];S.olum={yas:70,gun:S.gun};G.render();ok(app().includes('mirası devralsın'),'ölüm ekranı');click({a:'varisSec',i:0});ok(S.ad==='Selim'&&G.yas()===20&&!S.olum,'varis Selim, 20 yaş');ok(G.CITY_EK.konya.lord==='Selim'||!S.mulk.konya,'şehirler varise geçti');
// yoldaş
S.para=50000;S.yoldas=[{ad:'Kara Halil',uzm:'dovus',ucret:1}];for(let i=0;i<60;i++)G.gunIsle();ok((S.yoldas[0]||{}).lvl>=2,'yoldaş seviye '+(S.yoldas[0]||{}).lvl);
// ekonomi
const kot=[];for(const c in G.CITIES){const en=Math.max(...Object.keys(G.ATOLYE_TUR).map(t=>G.atolyeTahmin(c,t)));if(en<15)kot.push(c+':'+en);}console.log('karlı atölyesi zayıf şehirler:',kot.join(' '));
