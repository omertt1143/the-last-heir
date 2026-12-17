const fs=require('fs');let src=fs.readFileSync('test/bot84.js','utf8').split("const N=+process.argv[2]")[0];
src+=`
function kur(sd){seed=sd;click({a:'yeni'});G.S.ad='V';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});const S=G.S;S.acilisK=[];S.ogretici=null;S.hikayeKart=null;S.mod='sehir';S.panel=null;S.para=20000;G.hileYap('hepsi');G.hileYap('namMax');S.para=20000;S.can=100;return S;}
(function(){const out=[];const T=(c,m)=>out.push((c?'TAMAM ':'SORUN ')+m);const temiz=h=>!/undefined|NaN|\\[object/.test(h.replace(/data:[^"]+/g,''));
const R=()=>{G.render();return els['#app'].innerHTML;};
function git(S,c){S.sehir=c;S.mod='sehir';S.panel=null;S.aktif=null;}
function tum(sd,mod){const S=kur(sd);
 /* teklif: intikam bitmiş ve rüya kartı gösterilmiş sayılsın */
 S.intikam=S.intikam||{};S.intikam.bitti=true;S.hikayeAcildi=true;S.hikaye=0;S.hikayeKart=null;
 for(let i=0;i<8;i++){G.gunIsle();if(S.hikayeKart&&S.hikayeKart.varis)break;S.hikayeKart=null;}
 T(S.hikayeKart&&S.hikayeKart.varis==='teklif','['+mod+'] teklif kartı çıktı');
 let h=R();T(temiz(h)&&h.includes('Varisliği kabul et')&&h.includes('Kendi yolumdan'),'['+mod+'] teklif iki düğmeli');
 /* önce reddet, defterden kabul et */
 click({a:'krl',t:'v88',k:'red'});T(!S.hikayeKart&&S.varis&&!S.varis.kabul,'['+mod+'] reddetmek oyunu kilitlemedi');
 G.UI.sekme='defter';h=R();T(temiz(h)&&h.includes('Rüyanın sırrı'),'['+mod+'] defterde teklif duruyor');
 click({a:'krl',t:'v88',k:'kabul'});T(S.varis.kabul&&S.varis.asama===1,'['+mod+'] defterden kabul edildi');
 G.UI.sekme='harita';
 /* hükümdarlar */
 const seats={osm:'istanbul',ven:'venedik',alm:'viyana',mos:'moskova',kir:'bahcesaray',saf:'tebriz'};
 let n=0;for(const k of Object.keys(seats)){const c=seats[k];git(S,c);if(S.sahip&&S.sahip[c]&&S.sahip[c]!==k)S.sahip[c]=k;S.panel='varis';h=R();
  if(k==='osm')T(temiz(h)&&h.includes('Kül Kaan’ı sor'),'['+mod+'] hükümdar paneli');
  S.para=20000;click({a:'krl',t:'v88',k:'sor',g:k});if(S.varis.bilgi[k])n++;S.hikayeKart=null;}
 T(n===6&&S.varis.asama===2,'['+mod+'] 6 hükümdar konuştu, aşama 2: '+n+'/'+S.varis.asama);
 /* parçalar */
 const sites={bati:'paris',kuzey:'novgorod',dogu:'isfahan'};let p=0;
 for(const x of Object.keys(sites)){git(S,sites[x]);S.panel='varis';h=R();if(x==='bati')T(temiz(h)&&h.includes('dövüş'),'['+mod+'] parça paneli');
  S.can=100;click({a:'krl',t:'v88',k:'parca',g:x});T(S.duello&&S.duello.tip==='varis','['+mod+'] düello '+x);G.duelloBitir(false);T(!S.varis.parca[x],'['+mod+'] yenilgide parça verilmedi');S.duello=null;
  S.can=100;click({a:'krl',t:'v88',k:'parca',g:x});G.duelloBitir(true);if(S.varis.parca[x])p++;S.duello=null;S.hikayeKart=null;}
 T(p===3&&S.varis.asama===3,'['+mod+'] 3 parça, aşama 3: '+p);
 /* demirle */
 git(S,'bursa');S.panel='varis';S.para=5000;click({a:'krl',t:'v88',k:'demir'});
 T(S.varis.asama===4&&S.donanim.silah&&S.donanim.silah.ozel==='kulkaan','['+mod+'] kılıç demirlendi ve kuşanıldı');
 T(G.silahAd(S.donanim.silah).includes('Kül Kaan'),'['+mod+'] kılıç adı');
 h=R();T(temiz(h),'['+mod+'] kılıç sonrası ekran temiz');
 return S;}
/* A: kendi devleti olan oyuncu */
{const S=tum(31,'devlet');
 for(const c of ['bursa','edirne','izmir','ankara','konya'].concat(Object.keys(G.CITIES))){if(G.mulkler().length>=4)break;S.sehir=c;try{G.hileYap('fethet');}catch(e){}}
 S.sehir=G.mulkler()[0]||'bursa';try{click({a:'devletKur',i:0});}catch(e){}S.mod='sehir';S.panel='varis';S.aktif=null;S.asker.sayi=Math.max(S.asker.sayi,300);
 const h=R();T(temiz(h),'[devlet] hak paneli temiz: devlet='+!!S.devlet+' şehir='+G.mulkler().length);
 click({a:'krl',t:'v88',k:'hak'});T(S.varis.bitti,'[devlet] hak iddia edildi');
 const D=S.diplo||{};const v=Object.keys(D).filter(k=>D[k].vasal).length,sv=Object.keys(D).filter(k=>D[k].d==='savas').length;T(v+sv>=1,'[devlet] tepkiler: vasal '+v+' savaş '+sv);
 T(S.hikayeKart&&S.hikayeKart.varis==='son','[devlet] final kartı');S.hikayeKart=null;const h2=R();T(temiz(h2),'[devlet] final sonrası ekran');for(let i=0;i<40;i++)G.gunIsle();T(true,'[devlet] 40 gün sorunsuz');}
/* B: vasal oyuncu */
{const S=tum(32,'vasal');S.hizmet={tur:'timar',lord:'istanbul',bas:S.gun};S.lordIliski=S.lordIliski||{};S.lordIliski.istanbul=50;S.devlet=null;
 const once=Object.keys(G.CITIES).filter(c=>G.sahipOf(c)==='osm').length;S.panel='varis';S.sehir='bursa';const h=R();T(temiz(h),'[vasal] panel temiz');
 click({a:'krl',t:'v88',k:'hak'});T(S.varis.bitti&&S.varis.sefer,'[vasal] hak iddia edildi, sefer başladı: '+JSON.stringify(S.varis.sefer));
 for(let i=0;i<40;i++)G.gunIsle();const sonra=Object.keys(G.CITIES).filter(c=>G.sahipOf(c)==='osm').length;T(sonra>once,'[vasal] hükümdar şehir aldı: '+once+' → '+sonra);T(!S.varis.sefer||S.varis.sefer.kalan<3,'[vasal] sefer ilerledi');}
/* C: ikisi de yok */
{const S=tum(33,'yalniz');S.hizmet=null;S.devlet=null;S.panel='varis';S.sehir='bursa';const h=R();click({a:'krl',t:'v88',k:'hak'});T(!S.varis.bitti&&temiz(h),'[yalnız] iddia reddedildi, oyun kilitlenmedi');}
/* kabul etmeden oynayan */
{const S=kur(34);S.intikam=S.intikam||{};S.intikam.bitti=true;S.hikayeAcildi=true;for(let i=0;i<10;i++){G.gunIsle();if(S.hikayeKart&&S.hikayeKart.varis)S.hikayeKart=null;}for(let i=0;i<30;i++)G.gunIsle();T(R()&&true,'[red] teklif görmezden gelinse de oyun akıyor');}
console.log(out.join('\\n'));console.log('Hatalar:',JSON.stringify(Object.keys(errs)));
})();`;
fs.writeFileSync('/tmp/v88.js',src);
