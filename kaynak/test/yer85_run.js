const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
let seed=1;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
Math.random=rng;
const errs={};const note=(k,x)=>{if(!errs[k])errs[k]={n:0,x};errs[k].n++;};
const ce=console.error;console.error=(...a)=>note('console.error: '+String(a[0]).slice(0,120),a.join(' ').slice(0,300));
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,hileYap,adim,gunIsle,fethet,mulkler,krlKrallar,orduSay,CFG,CITIES,snap,krlHaftalik,kaydet,mesruiyet,duelloBitir,duelloKapat,sehirHTML,panelIcerik,sahipOf,nam,bitir,cete:0}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{const m=sel.match(/^\[data-(\w+)\]$/);if(m&&d[m[1]]!==undefined)return{dataset:ds,classList:{contains:()=>false}};return null;}},preventDefault(){},stopPropagation(){}});}
const BL=/^(yeni|sifirla|kayit\w*|slot\w*|otoYukle|yedekYukle|girisKod|girisSek|anaMenu|menu|hile|testPara|kaydetBtn|ayarSek|hepsiAcik|fxSet|sesSet|sesDene|sesHizli|azSet|bulutSet|titSet|uyanSet|konSet|zorlukSet|dunyayaCik|geriHikaye|ogr\w*)$/;
function buttons(h){const out=[];const re=/<(button|div|span|g|text|article)\b([^>]*?data-(?:a|c|y|b)=[^>]*)>/g;let m;while((m=re.exec(h))){const t=m[2];if(/\sdisabled(\s|=|>|$)/.test(t+' '))continue;const d={};t.replace(/data-([\w-]+)="([^"]*)"/g,(_,k,v)=>{d[k]=v.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");});if(d.a&&BL.test(d.a))continue;out.push(d);}return out;}
const pick=a=>a[Math.floor(rng()*a.length)];
function scan(o,path,seen,depth){if(depth>6||o==null)return;if(typeof o==='number'){if(!isFinite(o))note('NaN/Inf '+path,path);return;}if(typeof o!=='object')return;if(seen.has(o))return;seen.add(o);for(const k in o){if(k==='prev'||k==='cfg')continue;scan(o[k],path+'.'+k.replace(/\d+/g,'#'),seen,depth+1);}}
const RES={};const MODE=process.env.MODE||'';let borcSay={ver:0,odendi:0,yarim:0};
const RS=new Set();
function oyna(sd,civ,koken,steps){seed=sd*7919;errs.__cur=sd;const S0={};
 click({a:'yeni'});G.S.ad='Bot'+sd;click({a:'civ',i:civ});click({a:'dogum',k:['bursa','istanbul','venedik','moskova','tebriz','paris'][sd%6]});click({a:'kimlikIleri'});
 for(let i=0;i<3;i++)click({a:'secim',i:1});
 try{click({a:'koken',k:koken});}catch(e){}
 click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
 const st={gun:0,savas:0,kral:0,evlen:0,sehir:0,eylem:{}};let last='';
 for(let i=0;i<steps;i++){const S=G.S;if(!S||S.ekran!=='oyun'){note('ekran '+(S&&S.ekran),'adim '+i+' son '+last);break;}
  try{
   /* zamanı ilerlet */
   if(S.aktif&&!S.aktif.durdu){for(let k=0;k<600&&G.S.aktif&&!G.S.aktif.durdu;k++)G.adim();}
   /* kritik ekranlar */
   G.render();const h=els['#app'].innerHTML;
   const hh=h.replace(/data:[a-z\/+;=0-9-]+base64,[A-Za-z0-9+\/=]+/g,'');const bad=hh.match(/undefined|NaN|\[object|Infinity/);if(bad)note('HTML '+bad[0]+' @'+(S.mod||'')+'/'+(S.panel||'')+'/'+(UI0()||''),hh.slice(Math.max(0,hh.search(/undefined|NaN|\[object|Infinity/)-80),hh.search(/undefined|NaN|\[object|Infinity/)+60).replace(/\s+/g,' '));
   if(S.yerOlay&&!S.aktif)note('yerOlay aktif yok','adim '+i);
   if(S.savas)st.savas++;
   /* hile ile ileri sistemleri aç */
   if(i===120||i===360||i===700){['para','nam','asker','beceri','malzeme','can'].forEach(k=>G.hileYap(k));}
   if(i===200&&MODE!=='bank'){G.hileYap('hepsi');G.hileYap('namMax');G.hileYap('para');G.hileYap('asker');}
   if(MODE!=='bank'&&i===260&&!S.aktif&&!S.savas){/* şehir fethet, krallık kur */
     for(const c of ['bursa','edirne','izmir','ankara','konya'].concat(Object.keys(G.CITIES))){if(G.mulkler().length>=3)break;S.sehir=c;try{const r=G.hileYap('fethet');}catch(e){note('fethet '+e.message,e.stack.split('\n')[1]);}}
     st.sehir=G.mulkler().length;S.mod='dunya';
     try{click({a:'devletKur',i:0});}catch(e){note('devletKur '+e.message,e.stack.split('\n')[1]);}
     st.kral=S.devlet?1:0;}
   if(i>=270&&i%40===0&&S.devlet&&!S.aktif&&!S.savas){/* krallık/diplomasi senaryosu */
     const tipler=['hediye','ittifak',...(process.env.NOFORCE?[]:['savas']),'bar1','bar2','bar3','bar4','evlen','veliaht','edu','tac','ittifakBoz','vasalBirak','talepOk','talepRed'];
     const krs=G.krlKrallar();S.sekme='krallik';
     for(let j=0;j<6;j++){const t=pick(tipler),k=pick(krs);const c=(S.cocuklar||[])[0];if(t==='evlen'||t==='veliaht'||t==='edu')st.evlen+=t==='evlen'?1:0;
       try{click({a:'krl',t,k,i:c?c.ad:''});}catch(e){note('krl '+t+' '+e.message,e.stack.split('\n')[1]);}}
     if(i%80===0&&!process.env.NOFORCE){try{G.hileYap('savasIlan');G.hileYap('kusat');}catch(e){note('kusat '+e.message,e.stack.split('\n')[1]);}}
   }
   if(MODE==='bank'&&i>=10&&i%12===0&&!S.aktif&&!S.savas&&!S.enc){const cs=Object.keys(G.CITIES).filter(c=>c!=='x');const c=pick(cs);S.sehir=c;S.mod='sehir';S.panel='lord';S.lordIliski=S.lordIliski||{};cs.forEach(x=>{S.lordIliski[x]=Math.max(S.lordIliski[x]||0,15);});S.para=Math.max(S.para,3000);const b0=(S.alacak||[]).length;try{click({a:'borcVer',n:[500,1500,4000][Math.floor(rng()*3)]});}catch(e){note('borcVer '+e.message,e.stack.split('\n')[1]);}if((S.alacak||[]).length>b0)borcSay.ver++;for(let k=0;k<30;k++){S.gun++;try{G.gunIsle();}catch(e){note('gunIsle '+e.message,e.stack.split('\n').slice(1,3).join('|'));}}}
   if(MODE==='bank')for(const r of (S.raporlar||[])){const key=r.gun+r.m;if(RS.has(key))continue;RS.add(key);if(/borcunu ödedi/.test(r.m))borcSay.odendi++;if(/mirasçılar/.test(r.m))borcSay.yarim++;}
   if(i>=40&&i%55===0&&!S.aktif&&!S.savas&&!S.enc){try{G.hileYap('haydut');}catch(e){note('haydut '+e.message,e.stack.split('\n')[1]);}}
   /* gün geçir */
   if(i%25===0&&!S.aktif&&!S.savas){for(let k=0;k<20;k++){S.gun++;try{G.gunIsle();}catch(e){note('gunIsle '+e.message,e.stack.split('\n').slice(1,3).join('|'));}}}
   {const n=G.mulkler().length;if(process.env.LOG&&S._n!==undefined&&n<S._n)console.log('KAYIP adım',i,'gün',S.gun,'şehir',S._n,'→',n,'| son:',last,'|',JSON.stringify((S.gunluk||[]).slice(0,3)).slice(0,400));S._n=n;}
   scan(S,'S',new Set(),0);
   const bt=buttons(h);if(!bt.length){note('düğme yok @'+S.mod+'/'+S.panel+'/'+(S.savas?'savas':'')+(S.enc?'enc':'')+(S.hikayeKart?'kart':''),'adim '+i);
     /* kurtar */ S.savas=null;S.enc=null;S.mola=null;S.yerOlay=null;S.hikayeKart=null;S.mod='sehir';S.panel=null;continue;}
   const eylem=bt.filter(x=>!/^(sekme|defterMal|envSlot|envSec|malSec|panelKapat|acilisTamam|acilisGit)$/.test(x.a||''));const d=(eylem.length&&rng()<.88)?pick(eylem):pick(bt);last=JSON.stringify(d).slice(0,120);st.eylem[d.a||'c/y']=(st.eylem[d.a||'c/y']||0)+1;
   click(d);
  }catch(e){note('ÇÖKME '+e.message,(e.stack||'').split('\n').slice(1,3).join('|')+' son:'+last);try{const S=G.S;S.savas=null;S.enc=null;S.mola=null;S.yerOlay=null;S.aktif=null;S.hikayeKart=null;}catch(_){}}
 }
 st.gun=G.S.gun;st.para=Math.round(G.S.para);st.krallik=!!G.S.devlet;st.sehir=G.mulkler().length;RES[sd]=st;}
function UI0(){return G.UI&&G.UI.sekme;}

(function(){const out=[];const T=(c,m)=>out.push((c?'TAMAM ':'SORUN ')+m);const temiz=h=>!/undefined|NaN|\[object/.test(h.replace(/data:[^"]+/g,''));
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
S.panel='arka';h=R();T(temiz(h)&&h.includes('Yasak dövüş'),'arka sokaklar açıldı');
for(const k of ['mal','bilgi','cete','dovus']){click({a:'krl',t:'y85',k:'sek',v:k});T(temiz(R()),'sekme '+k+' temiz');}
click({a:'krl',t:'y85',k:'sek',v:'bilgi'});['kilit','cep','sahte','zehir','kirli','barutk'].forEach(g=>click({a:'krl',t:'y85',k:'ders',g}));T(Object.keys(S.yeralti.bilgi).length===6,'6 yasak bilgi öğrenildi');
click({a:'krl',t:'y85',k:'sek',v:'mal'});S.para=20000;let alS=0;for(let i=0;i<8;i++){const b=S.yeralti.kacak.barut||0;click({a:'krl',t:'y85',k:'kal',g:'barut'});if((S.yeralti.kacak.barut||0)>b)alS++;}T(alS>=3,"kaçak mal alındı ("+alS+")");
S.sehir='venedik';let sat=0;const pb=S.para;for(let i=0;i<8;i++){const b=S.yeralti.kacak.barut||0;click({a:'krl',t:'y85',k:'ksat',g:'barut'});if((S.yeralti.kacak.barut||0)<b)sat++;}T(sat>=1&&S.yeralti.heat>0,'kaçak mal satıldı ('+sat+'), aranma '+Math.round(S.yeralti.heat));
click({a:'krl',t:'y85',k:'cep'});T(temiz(R()),'cep kesme sonrası ekran temiz');
/* yasak dövüş */
S.sehir='bursa';S.can=100;S.para=20000;S.yeralti.trnGun=-9;click({a:'trn113',n:0});if(S.hikayeKart&&S.hikayeKart.anl154)click({a:'krl',t:'a154',k:'go'});T(S.duello&&S.duello.tip==='sokak','yasak turnuva başladı');
let pd=S.para;G.duelloBitir(true);T(S.duello.sonMetin&&S.para===pd+28,'tur kazanıldı +28');S.duello=null;
S.yeralti.saygi=60;S.yeralti.trnGun=-9;click({a:'trn113',n:1});if(S.hikayeKart&&S.hikayeKart.anl154)click({a:'krl',t:'a154',k:'go'});G.duelloBitir(false);T(/seni yere serdi/.test(S.duello.sonMetin)&&S.can<100,'dövüş kaybedildi, can düştü');S.duello=null;S.can=100;
/* çete */
click({a:'krl',t:'y85',k:'sek',v:'cete'});T(temiz(R()),'çete sekmesi temiz');
click({a:'krl',t:'y85',k:'konus'});click({a:'krl',t:'y85',k:'konus'});T(S.yeralti.cete.bursa.il===10,'reisle konuşuldu (üç günde bir)');S.gun+=3;click({a:'krl',t:'y85',k:'konus'});T(S.yeralti.cete.bursa.il===20,'ilişki 20');
const ord0=G.S.asker?G.S.asker.sayi:0;click({a:'krl',t:'y85',k:'adamAl'});T((S.ordu.sekban||0)>=1,'çeteden adam kiralandı');
S.yeralti.saygi=Math.max(S.yeralti.saygi||0,50);S.beceri.dovus=Math.max(S.beceri.dovus||0,80);S.gun=Math.max(S.gun,50);click({a:'krl',t:'y85',k:'meydan'});T(S.hikayeKart&&S.hikayeKart.anl154,'anlatıcı kartı çıktı');click({a:'krl',t:'a154',k:'go'});for(let i=0;i<4;i++){T(S.duello&&S.duello.tip==='cetekapi','kapı adamı '+(i+1));G.duelloBitir(true);G.duelloKapat();}T(S.duello&&S.duello.tip==='cetelider','çete lideriyle dövüş başladı');G.duelloBitir(true);T(S.yeralti.lider.bursa,'çete lideri yenildi, çete senin');S.duello=null;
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
console.log(out.join('\n'));console.log('Hatalar:',Object.keys(errs).filter(k=>k!=='__cur'),errs);
})();
