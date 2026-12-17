const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
let seed=1;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
Math.random=rng;
const errs={};const note=(k,x)=>{if(!errs[k])errs[k]={n:0,x};errs[k].n++;};
const ce=console.error;console.error=(...a)=>note('console.error: '+String(a[0]).slice(0,120),a.join(' ').slice(0,300));
eval(js+';global.__={get S(){return S},UI,render,krl,diplo,hileYap,adim,gunIsle,fethet,mulkler,krlKrallar,orduSay,CFG,CITIES,snap,krlHaftalik,kaydet,mesruiyet}');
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
console.log(out.join('\n'));console.log('Hatalar:',Object.keys(errs).filter(k=>k!=='__cur'));
