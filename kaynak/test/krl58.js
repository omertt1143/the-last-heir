const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,mesruiyet,mulkGun,fethet,krallikHTML,krlTik,mulkler,krlHaftalik,mulkGelir,varisler,varisSec,krlNet,devletHTML,mulkSavunma,krlKusatBasla,krlKusatCoz,krlDarbe,mesruiyet,cap,orduSay,karsilasma,karakterHTML,duelloBaslat,silahsiz,vurusGerek,silahAd}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;ok(S.donanim.silah&&S.donanim.silah.t==='sopa','başta tahta kılıç: '+G.silahAd(S.donanim.silah));
// şehir ver
S.sahip=S.sahip||{};S.mulk=S.mulk||{};
['edirne','selanik','ankara'].forEach(c=>{S.sahip[c]='oyuncu';S.mulk[c]={garnizon:80,vergi:'orta',huzur:60,vali:null,alinan:S.gun,eski:'osm',eskiLord:'x'};});
S.sehir='edirne';S.orduHazir=1;
ok(G.mulkler().length===3,'3 şehir');

S.kisiler=S.kisiler||[];S.para=2000;S.ordu={acemi:80};S.asker.sayi=80;
click({a:'sekme',v:'krallik'});
let h=(G.render(),els['#app'].innerHTML);ok(h.includes('Krallığım')&&h.includes('Meşruiyet'),'sekme özet');
ok(/data-v="krallik"/.test(h),'nav butonu');
click({a:'devletKur',i:0});ok(!!S.devlet,'devlet kuruldu');
click({a:'krl',t:'tac'});ok(G.krl().tac,'taç');
['divan','dis','hanedan','ozet'].forEach(k=>{click({a:'krlSek',k});h=(G.render(),els['#app'].innerHTML);ok(h.length>500,'alt sekme '+k);});
click({a:'krlSek',k:'divan'});click({a:'krl',t:'ferman',k:'serbest'});click({a:'krl',t:'ferman',k:'vakif'});ok(G.krl().ferman.serbest&&G.krl().ferman.vakif,'ferman');
const g0=G.mulkGelir('edirne');
// haftalık
for(let i=0;i<60;i++){S.gun++;G.mulkGun();}
ok(G.krl().fak.tuc>50,'tüccar sadakati arttı '+G.krl().fak.tuc);
ok(!!G.krl().talep||G.krl().gunTalep>0,'talep döngüsü');
// savaş
click({a:'krlSek',k:'dis'});click({a:'krl',t:'kral',k:'osm'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Savaş ilan et'),'savaş butonu');
Object.values(S.mulk).forEach(M=>M.garnizon=260);const D=G.diplo('osm');click({a:'krl',t:'savas',k:'osm'});ok(D.d==='savas','savaş ilanı');
let kay=0;for(let i=0;i<400;i++){S.gun++;const n0=G.mulkler().length;G.mulkGun();if(G.mulkler().length<n0)kay++;}
console.log(S.gunluk.slice(0,8).map(x=>x.m).join('\n'));console.log('savaşta kaybedilen şehir',kay,'skor',D.skor,'kalan',G.mulkler().length);
S.sahip.edirne='oyuncu';S.mulk.edirne=S.mulk.edirne||{garnizon:80,vergi:'orta',huzur:60,vali:null,alinan:S.gun,eski:'osm',eskiLord:'x'};D.skor=70;D.bas=S.gun-20;D.d='savas';click({a:'krlSek',k:'dis'});click({a:'krl',t:'kral',k:'osm'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Vasal yap'),'vasal butonu');
click({a:'krl',t:'bar3',k:'osm'});ok(D.vasal&&D.haraci>0,'vasal oldu '+D.haraci);
const p0=S.para;S.gun+=7-(S.gun%7);G.mulkGun();console.log('haraç sonrası',S.para-p0);
// hanedan
S.cocuklar=[{ad:'Selim',cins:'e',dogum:S.gun-17*365},{ad:'Aylin',cins:'k',dogum:S.gun-18*365}];
click({a:'krlSek',k:'hanedan'});click({a:'krl',t:'veliaht',i:'Selim'});ok(G.krl().varis==='Selim','veliaht');click({a:'krl',t:'edu'});ok(G.krl().edu===1,'eğitim');
click({a:'krlSek',k:'dis'});h=(G.render(),els['#app'].innerHTML);
const kr=Object.keys(S.diplo).find(k=>S.diplo[k].d==='baris'&&!S.diplo[k].vasal)||'saf';
click({a:'krl',t:'evlen',k:kr,i:'Aylin'});ok(G.diplo(kr).akraba&&S.cocuklar.length===1,'evlilik ittifakı');
click({a:'krl',t:'hediye',k:kr});
// ölüm ve veraset
S.beceri.dovus=100;S.olum={yas:60,gun:S.gun};const m=G.varisSec(G.varisler().findIndex(c=>c.ad==='Selim'));console.log(m);ok(S.ad==='Selim'&&S.beceri.dovus>=75,'veliaht mirası beceri '+S.beceri.dovus);
// fetih sonrası savaş
S.sehir='bursa';

// --- kutucuk arayüz ve yapılar
Object.keys(S.diplo).forEach(k=>{S.diplo[k].d='baris';S.diplo[k].il=0;S.diplo[k].vasal=true;});
S.sahip.edirne='oyuncu';S.mulk.edirne=S.mulk.edirne||{garnizon:80,vergi:'orta',huzur:60,vali:null,alinan:S.gun,eski:'osm',eskiLord:'x'};
S.mulk.edirne.huzur=60;S.para=3000;S.devlet=S.devlet||{ad:'D'};
click({a:'krlSek',k:'ozet'});h=(G.render(),els['#app'].innerHTML);ok(/data-t="sehir"/.test(h)&&!/class="sk"/.test(h),'özet kutucuk');
click({a:'krl',t:'sehir',k:'edirne'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Yapılar')&&h.includes('Sur · 0/3'),'şehir yapıları');
const M=S.mulk.edirne;const pp=S.para;
click({a:'krl',t:'yapi',k:'sur',i:'edirne'});ok(M.insaat&&M.insaat.k==='sur'&&S.para===pp-600,'sur inşaatı başladı');
for(let i=0;i<12;i++){S.gun++;G.mulkGun();}
ok(M.yapi&&M.yapi.sur===1,'sur 1. seviye tamam');
const sv=M.garnizon;
click({a:'krl',t:'geri'});click({a:'krlSek',k:'dis'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('data-t="kral"')&&!h.includes('Elçi gönder'),'krallık kutucukları');
click({a:'krl',t:'kral',k:'osm'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Elçi gönder')&&h.includes('Krallıklara dön'),'krallık detay');
click({a:'krl',t:'geri'});
let ev=0;for(let i=0;i<700;i++){S.gun++;G.mulkGun();}console.log('olay günlüğü',S.gunluk.filter(x=>/yangın|bereketli|kervan|hastalık|burç/.test(x.m)).length);
S.sahip.edirne='oyuncu';S.mulk.edirne=M;M.olay={t:'sur',gun:S.gun};M.zayif=S.gun+30;click({a:'krlSek',k:'ozet'});click({a:'krl',t:'sehir',k:'edirne'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('çatlağı onar'),'sur onarım kutusu');
click({a:'krl',t:'onar',i:'edirne'});ok(!M.zayif,'onarıldı');

// --- kuşatma / vasal ordusu / darbe
Object.keys(S.diplo).forEach(k=>{S.diplo[k].d='baris';S.diplo[k].vasal=false;});
S.sahip.edirne='oyuncu';S.mulk.edirne=M;M.huzur=60;M.garnizon=200;S.para=3000;S.devlet=S.devlet||{ad:'D'};
const sd=G.diplo('saf');sd.d='savas';sd.bas=S.gun-10;sd.skor=0;
G.krlKusatBasla('saf','edirne');ok(M.kusat&&M.kusat.bit>S.gun,'kuşatma başladı');
click({a:'krlSek',k:'ozet'});click({a:'krl',t:'sehir',k:'edirne'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Kuşatma')&&h.includes('Rüşvet'),'kuşatma kutuları');
click({a:'krl',t:'dagit',i:'edirne'});ok(M.kusat.ek>=.1,'bahşiş');click({a:'krl',t:'sorti',i:'edirne'});ok(M.kusat.sorti,'sorti');
M.kusat.t=100;for(let i=0;i<6;i++){S.gun++;G.mulkGun();}ok(!M.kusat&&S.sahip.edirne==='oyuncu','savunma kazandı');
G.krlKusatBasla('saf','edirne');M.kusat.t=1000;const pr=S.para;click({a:'krl',t:'rusvet',i:'edirne'});ok(!M.kusat&&S.para<pr,'rüşvet');
G.krlKusatBasla('saf','edirne');M.kusat.t=99999;S.mulk.edirne.garnizon=20;for(let i=0;i<6;i++){S.gun++;G.mulkGun();}ok(S.sahip.edirne==='saf','kuşatma kaybedildi');
S.sahip.edirne='oyuncu';S.mulk.edirne=M;M.huzur=60;M.kusat=null;
// vasal ordusu
const vd=G.diplo('osm');vd.vasal=true;vd.d='baris';S.ordu={acemi:10};S.asker.sayi=10;S.aktif=null;
click({a:'krlSek',k:'dis'});click({a:'krl',t:'kral',k:'osm'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Ordusunu çağır'),'çağır kutusu');
const o0=G.orduSay();click({a:'krl',t:'cagir',k:'osm'});ok(G.orduSay()>o0,'vasal asker gönderdi '+(G.orduSay()-o0));
click({a:'krl',t:'cagir',k:'osm'});ok(G.orduSay()-o0<=G.cap(),'30 gün bekleme');
// darbe
const K=G.krl();K.tac=true;Object.keys(K.fak).forEach(x=>K.fak[x]=10);K.komplo={f:'ord',gun:S.gun,bit:S.gun+14};
click({a:'krlSek',k:'divan'});h=(G.render(),els['#app'].innerHTML);ok(h.includes('Komplo')&&h.includes('Bastır'),'komplo kutusu');
S.ordu={acemi:40};S.asker.sayi=40;S.para=1000;click({a:'krl',t:'bastir'});ok(!K.komplo&&K.fak.ord<=10,'bastırıldı');
K.komplo={f:'tuc',gun:S.gun,bit:S.gun};const n0=G.mulkler().length;G.mulkGun();ok(!K.tac&&G.mulkler().length<=n0,'darbe oldu, taç gitti');

S.sahip.edirne='oyuncu';S.mulk.edirne=M;G.UI.sekme='harita';S.mulk.edirne.kusat={k:'saf',t:500,bit:S.gun+3,ek:0};S.mod='sehir';S.panel=null;h=(G.render(),els['#app'].innerHTML);ok(h.includes('kuşatma altında'),'ana ekran uyarı şeridi');
click({a:'krlGit',k:'edirne'});ok(G.UI.sekme==='krallik'&&G.UI.krlSehir==='edirne','şeride dokununca şehir sayfası');
console.log('TÜMÜ TAMAM');
