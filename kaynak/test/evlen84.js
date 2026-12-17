const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8');
src=src.split("const N=+process.argv[2]")[0];
src+=`
const out=[];const T=(c,m)=>out.push((c?'TAMAM ':'SORUN ')+m);
seed=5;click({a:'yeni'});G.S.ad='Evlen';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;G.hileYap('hepsi');G.hileYap('namMax');G.hileYap('para');
for(const c of ['bursa','edirne','izmir']){S.sehir=c;G.hileYap('fethet');}click({a:'devletKur',i:0});
T(!!S.devlet,'devlet kuruldu');
S.cocuklar=S.cocuklar||[];S.yoldas=S.yoldas||[];
S.cocuklar.push({ad:'Ayşe',cins:'k',dogum:S.gun-365*17,beceri:{}},{ad:'Murat',cins:'e',dogum:S.gun-365*15});
S.para=5000;const kr=G.krlKrallar();const k=kr.find(x=>!G.diplo(x).vasal)||kr[0];const X=G.diplo(k);X.d='baris';X.il=0;
const p0=S.para;click({a:'krl',t:'evlen',k,i:'Ayşe'});
T(S.para===p0-600,'evlilik 600 akçe düştü');T(!S.cocuklar.some(c=>c.ad==='Ayşe'),'gelin haneden ayrıldı');T(X.ittifak&&X.akraba,'ittifak ve akrabalık kuruldu');T(X.il>=35,'ilişki +35 ('+X.il+')');
click({a:'krl',t:'savas',k});T(X.d!=='savas','müttefike savaş ilan edilemiyor ('+X.d+')');
click({a:'krl',t:'veliaht',i:'Murat'});T(G.krl().varis==='Murat','veliaht seçildi');
S.para=100;click({a:'krl',t:'evlen',k:kr[1],i:'Murat'});T(S.cocuklar.some(c=>c.ad==='Murat'),'para yetmeyince evlilik olmadı');
S.para=5000;click({a:'krl',t:'evlen',k:k,i:'Murat'});
T(G.krl().varis!=='Murat','veliaht evlenince varis durumu tutarlı: varis='+G.krl().varis);
/* ittifak bozma sonrası savaş */
click({a:'krl',t:'ittifakBoz',k});T(!X.ittifak,'ittifak bozuldu');
/* kendi evliliğin */
S.cocuklar.length=0;
const html2=(G.render(),els['#app'].innerHTML);T(!/undefined|NaN/.test(html2.replace(/data:[^"]+/g,'')),'krallık ekranı temiz');
G.UI.sekme='krallik';click({a:'krlSek',k:'hanedan'});const h2=(G.render(),els['#app'].innerHTML);T(!/undefined|NaN/.test(h2.replace(/data:[^"]+/g,'')),'hanedan ekranı temiz');T(/Veliaht:/.test(h2),'hanedan veliaht satırı');
console.log(out.join('\\n'));console.log('Hatalar:',Object.keys(errs).filter(k=>k!=='__cur'));
`;
fs.writeFileSync('test/evlen84_run.js',src);
