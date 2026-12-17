const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8').split("const N=+process.argv[2]")[0];
src+=`
(function(){const out=[];const T=(c,m)=>out.push((c?'TAMAM ':'SORUN ')+m);const temiz=h=>!/undefined|NaN|\\[object/.test(h.replace(/data:[^"]+/g,''));
seed=11;click({a:'yeni'});G.S.ad='Alt';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;G.hileYap('hepsi');G.hileYap('namMax');G.hileYap('para');G.hileYap('can');S.para=20000;S.mod='sehir';S.sehir='bursa';S.acilisK=[];S.ogretici=null;S.hikayeKart=null;
const R=()=>{G.render();return els['#app'].innerHTML;};
let h=R();T(h.includes('data-b="arka"')&&h.includes('data-b="banka"'),'şehirde Arka sokaklar ve Banka karoları var');
/* banka */
S.panel='banka';h=R();T(temiz(h)&&h.includes('Mevduat'),'banka paneli açıldı');
click({a:'krl',t:'y85',k:'mevYatir',n:5000});T(S.banka.mev.bursa&&S.banka.mev.bursa.t===5000&&S.para<=15200,'5000 akçe yatırıldı');
S.gun=Math.floor(S.gun/7)*7;const t0=S.banka.mev.bursa.t;for(let i=0;i<14;i++){S.gun++;G.gunIsle();}T(S.banka.mev.bursa.t>t0,'faiz işledi '+t0+'→'+Math.round(S.banka.mev.bursa.t));
click({a:'krl',t:'y85',k:'mevCek'});T(!S.banka.mev.bursa&&S.para>20000-1,'çekildi, faizle: '+Math.round(S.para));
click({a:'krl',t:'y85',k:'mevYatir',n:2000});S.sahip=S.sahip||{};S.sahip.bursa='ven';S.gun++;G.gunIsle();T(!S.banka.mev.bursa,'şehir el değiştirince mevduat yok oldu');delete S.sahip.bursa;
click({a:'krl',t:'y85',k:'bankaAc'});T(!!S.banka.bank.bursa,'banka açıldı');const tp=S.banka.top;for(let i=0;i<8;i++)G.gunIsle();T(S.banka.top>tp,'banka haftalık kâr +'+(S.banka.top-tp));click({a:'krl',t:'y85',k:'bankaMuh'});T(S.banka.bank.bursa.muhafiz,'muhafız tutuldu');
T(temiz(R()),'banka ekranı temiz');
/* arka sokaklar */
S.panel='arka';h=R();T(temiz(h)&&h.includes('Yasak dövüşler'),'arka sokaklar açıldı');
for(const k of ['mal','bilgi','cete','dovus']){click({a:'krl',t:'y85',k:'sek',v:k});T(temiz(R()),'sekme '+k+' temiz');}
click({a:'krl',t:'y85',k:'sek',v:'bilgi'});['kilit','cep','sahte','zehir','kirli','barutk'].forEach(g=>click({a:'krl',t:'y85',k:'ders',g}));T(Object.keys(S.yeralti.bilgi).length===6,'6 yasak bilgi öğrenildi');
click({a:'krl',t:'y85',k:'sek',v:'mal'});S.para=20000;let alS=0;for(let i=0;i<8;i++){const b=S.yeralti.kacak.barut||0;click({a:'krl',t:'y85',k:'kal',g:'barut'});if((S.yeralti.kacak.barut||0)>b)alS++;}T(alS>=3,"kaçak mal alındı ("+alS+")");
S.sehir='venedik';let sat=0;const pb=S.para;for(let i=0;i<8;i++){const b=S.yeralti.kacak.barut||0;click({a:'krl',t:'y85',k:'ksat',g:'barut'});if((S.yeralti.kacak.barut||0)<b)sat++;}T(sat>=1&&S.yeralti.heat>0,'kaçak mal satıldı ('+sat+'), aranma '+Math.round(S.yeralti.heat));
click({a:'krl',t:'y85',k:'cep'});T(temiz(R()),'cep kesme sonrası ekran temiz');
/* yasak dövüş */
S.sehir='bursa';S.can=100;S.para=20000;click({a:'krl',t:'y85',k:'dovus',n:0});T(S.duello&&S.duello.tip==='sokak','yasak dövüş başladı');
let pd=S.para;G.duelloBitir(true);T(S.duello.sonMetin&&S.para===pd+150,'dövüş kazanıldı +150');S.duello=null;
S.yeralti.saygi=60;click({a:'krl',t:'y85',k:'dovus',n:1});G.duelloBitir(false);T(/seni yere serdi/.test(S.duello.sonMetin)&&S.can<100,'dövüş kaybedildi, can düştü');S.duello=null;S.can=100;
/* çete */
click({a:'krl',t:'y85',k:'sek',v:'cete'});T(temiz(R()),'çete sekmesi temiz');
click({a:'krl',t:'y85',k:'konus'});click({a:'krl',t:'y85',k:'konus'});T(S.yeralti.cete.bursa.il===10,'reisle konuşuldu (üç günde bir)');S.gun+=3;click({a:'krl',t:'y85',k:'konus'});T(S.yeralti.cete.bursa.il===20,'ilişki 20');
const ord0=G.S.asker?G.S.asker.sayi:0;click({a:'krl',t:'y85',k:'adamAl'});T((S.ordu.sekban||0)>=1,'çeteden adam kiralandı');
click({a:'krl',t:'y85',k:'meydan'});T(S.duello&&S.duello.tip==='cetelider','çete lideriyle dövüş başladı');G.duelloBitir(true);T(S.yeralti.lider.bursa,'çete lideri yenildi, çete senin');S.duello=null;
const p2=S.raporlar.length;for(let i=0;i<8;i++)G.gunIsle();T(S.raporlar.some(r=>/Çete haracı/.test(r.m)),'çete haracı raporlandı');
click({a:'krl',t:'y85',k:'soygun'});click({a:'krl',t:'y85',k:'ceteBuyut'});T(temiz(R()),'çete yönetimi ekranı temiz');
/* tefeci */
S.sehir='edirne';S.yeralti.cete.edirne=null;delete S.yeralti.cete.edirne;const C2=G.S.yeralti.cete;S.panel='arka';click({a:'krl',t:'y85',k:'sek',v:'cete'});R();
const Ce=(function(){return S.yeralti.cete.edirne;})();
S.yeralti.cete.edirne={lider:'X',n:10,il:0,tefeci:true,son:-9};S.para=1000;click({a:'krl',t:'y85',k:'borcAl',n:500});T(S.yeralti.tefeci&&S.para===1500,'tefeciden borç alındı');
S.gun=S.yeralti.tefeci.vade;S.can=100;G.gunIsle();T(S.can<100&&S.yeralti.tefeci&&S.yeralti.tefeci.gecik===1,'vade geçti: dayak ve ek faiz');S.gun=S.yeralti.tefeci.vade;G.gunIsle();T(!S.yeralti.tefeci,'ikinci gecikmede paraya el konuldu');
/* evlilik */
S.sehir='bursa';S.panel=null;S.cocuklar=[{ad:'Zeynep',cins:'k',dogum:S.gun-365*18},{ad:'Kaan',cins:'e',dogum:S.gun-365*16}];S.para=5000;h=R();T(h.includes('Çocukların evliliği'),'şehirde evlilik bölümü görünüyor');
click({a:'krl',t:'y85',k:'evlen',g:'tuccar',ad:'Zeynep'});T(!S.cocuklar.some(c=>c.ad==='Zeynep')&&S.evlilik85.length===1,'tüccar ailesiyle evlendi');
click({a:'krl',t:'y85',k:'evlen',g:'lord',ad:'Kaan'});T(S.lordIliski.bursa>=20,'lord ailesi: ilişki arttı');
let tor=0;for(let i=0;i<3000&&!tor;i++){S.gun+=7;try{G.gunIsle();}catch(e){}tor=(S.cocuklar||[]).filter(c=>c.torun).length;}T(tor>=1,'torun doğdu');
T(temiz(R()),'ana ekran temiz');
console.log(out.join('\\n'));console.log('Hatalar:',Object.keys(errs).filter(k=>k!=='__cur'),errs);
})();
`;
fs.writeFileSync('test/yer85_run.js',src);
