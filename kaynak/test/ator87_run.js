const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8').split("const N=+process.argv[2]")[0];
src+=`
(function(){const out=[];const T=(c,m)=>out.push((c?'TAMAM ':'SORUN ')+m);const temiz=h=>!/undefined|NaN|\\[object/.test(h.replace(/data:[^"]+/g,''));
seed=21;click({a:'yeni'});G.S.ad='Alt';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;G.hileYap('hepsi');G.hileYap('namMax');G.hileYap('para');G.hileYap('can');S.para=30000;S.mod='sehir';S.sehir='bursa';S.acilisK=[];S.ogretici=null;S.hikayeKart=null;
const R=()=>{G.render();return els['#app'].innerHTML;};
const Y=()=>S.yeralti;
S.yeralti={saygi:5,heat:0,bilgi:{},kacak:{barut:4,sarap:3,sahte:3,mucevher:1},cete:{},lider:{}};
S.panel='arka';G.UI.arkaSek='atolye';let h=R();
T(temiz(h)&&h.includes('Gizli atölye')&&h.includes('Atölye kur'),'atölye sekmesi, kurulum kartı');
click({a:'krl',t:'y85',k:'atKur'});T(!Y().atolye.bursa,'saygı 5: atölye kurulamadı');
Y().saygi=20;const p0=S.para;click({a:'krl',t:'y85',k:'atKur'});T(Y().atolye.bursa&&S.para<p0,'atölye kuruldu');
h=R();T(temiz(h)&&h.includes('Kaçak fişek')&&h.includes('Rüşvet'),'tarifler ve rüşvet görünüyor');
click({a:'krl',t:'y85',k:'uret',g:'fisek'});T(Y().atolye.bursa.is&&Y().kacak.barut===2,'fişek partisi başladı, 2 barut harcandı');
click({a:'krl',t:'y85',k:'uret',g:'raki'});T(Y().atolye.bursa.is.r==='fisek','parti sürerken ikincisi başlamadı');
h=R();T(h.includes('işleniyor'),'ilerleme çubuğu');
for(let i=0;i<4;i++){G.gunIsle();}
T((Y().urun.fisek||0)===3&&!Y().atolye.bursa.is,'3 gün sonra 3 fişek hazır: '+JSON.stringify(Y().urun));
G.UI.arkaSek='kbors';h=R();T(temiz(h)&&h.includes('Kara borsa')&&h.includes('Hepsini sat'),'kara borsa satırı');
const pr=S.para;Y().heat=0;let sold=0;
for(let i=0;i<30&&(Y().urun.fisek||0)>0;i++){const b=Y().urun.fisek;click({a:'krl',t:'y85',k:'kbSat',g:'fisek',n:1});if(S.para>pr)sold++;if(Y().urun.fisek===b)break;}
T(Y().urun.fisek===0||Y().urun.fisek===undefined||Y().urun.fisek===0,'ürünler satıldı/müsadere edildi, kalan: '+(Y().urun.fisek||0));
Y().urun.sikke=5;Y().kbs={};const f1=0;click({a:'krl',t:'y85',k:'kbSat',g:'sikke',n:'h'});T((Y().urun.sikke||0)===0,'hepsini sat çalıştı');
Y().urun.risale=2;S.para=1000;Y().lider.bursa=true;const pp=S.para;click({a:'krl',t:'y85',k:'kbSat',g:'risale',n:'h'});T(S.para>pp,'çete şehrinde satış garanti kâr: +'+(S.para-pp));
Y().lider.bursa=false;Y().heat=10;Y().kacak.afyon=1;click({a:'krl',t:'y85',k:'rusvet',g:'afyon'});T(Y().heat<10-7&&Y().kacak.afyon===0,'rüşvet aranmayı düşürdü');
/* fiyat tavanı/doygunluk */
Y().kbs={};const a=0;
/* şehir el değiştirirse atölye gider */
Y().atolye.bursa.is={r:'raki',bit:S.gun+9,adet:3,top:2};S.sahip=S.sahip||{};const eski=G.sahipOf('bursa');S.sahip.bursa=(eski==='ven'?'alm':'ven');G.gunIsle();T(!Y().atolye.bursa,'şehir el değiştirdi: atölye gitti');
/* kaydet/yükle */
S.panel='arka';G.UI.arkaSek='atolye';h=R();T(temiz(h)&&h.includes('Atölye kur'),'atölye gittikten sonra panel temiz');
G.UI.arkaSek='mal';h=R();T(temiz(h)&&h.includes('class="kmal"'),'kaçak mal satırları yeni düzende');
G.kaydet();
console.log(out.join('\\n'));console.log('Hatalar:',Object.keys(errs));
})();`;
fs.writeFileSync('/tmp/ator87.js',src);
