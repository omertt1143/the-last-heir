const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,mesruiyet,mulkGun,fethet,krallikHTML,krlTik,mulkler,krlHaftalik,mulkGelir,varisler,varisSec,krlNet,devletHTML,hileYap,hikayeKartHTML,mulkSavunma,mulkGelir,krlKusatBasla,mesruiyet,krl,mulkGun,mulkler,muhEf,hekEf,askerKayipSv,yoldasAday,ayarlarHTML,kusEylem,CFG,mulkSavunma,krlKusatBasla,krlKusatCoz,krlDarbe,mesruiyet,cap,orduSay,karsilasma,karakterHTML,duelloBaslat,silahsiz,vurusGerek,silahAd}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}


click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart={baslik:'Ekonomik zafer · Dünyanın en zengini',satir:['a','b'],odul:'x',dugme:'Devam et',son:true};
const h=G.hikayeKartHTML();ok(h.includes('Hükümdarlığın özeti')&&h.includes('Yeni bir hayata başla')&&h.includes('data-a="hikayeKapat"'),'final özeti');
S.hikayeKart={baslik:'Rüya',satir:['a'],odul:'x',dugme:'Uyan'};ok(!G.hikayeKartHTML().includes('özeti'),'normal kartta özet yok');

S.hikayeKart=null;S.sahip={};S.mulk={};S.sahip.edirne='oyuncu';S.mulk.edirne={garnizon:100,vergi:'orta',huzur:60,vali:null,alinan:1,eski:'osm'};S.devlet={ad:'D'};S.para=20000;
const sv0=G.mulkSavunma('edirne'),gl0=G.mulkGelir('edirne'),ms0=G.mesruiyet();
click({a:'sekme',v:'krallik'});click({a:'krlSek',k:'ozet'});click({a:'krl',t:'sehir',k:'edirne'});let h2=(G.render(),els['#app'].innerHTML);ok(h2.includes('Büyük yapılar')&&h2.includes('Tersane'),'anıt kutuları');
click({a:'krl',t:'anit',k:'saray',i:'edirne'});ok(S.mulk.edirne.anInsaat&&S.para>=16000,'saray inşaatı');
for(let i=0;i<45;i++){S.gun++;G.mulkGun();}ok(S.mulk.edirne.anit&&S.mulk.edirne.anit.saray,'saray tamam');ok(G.mulkGelir('edirne')>gl0&&G.mesruiyet()>ms0,'gelir ve meşruiyet arttı');
click({a:'krl',t:'anit',k:'kale',i:'edirne'});for(let i=0;i<95;i++){S.gun++;G.mulkGun();}ok(G.mulkSavunma('edirne')>sv0*1.5,'büyük kale savunması '+sv0+'→'+G.mulkSavunma('edirne'));
console.log('TÜMÜ TAMAM');
