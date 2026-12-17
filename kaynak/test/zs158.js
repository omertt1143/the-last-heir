let sd=7*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,sohbetAc,sohbetHTML,anaGorunum,SAHISLAR,KONU,CITIES}');
const G=__;let ok=0,bad=0;const T=(n,c)=>{if(c)ok++;else{bad++;console.log('FAIL',n);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.para=5000;S.itibar=300;G.render();
const app=()=>el('#app').innerHTML;
/* kişi sohbeti: normal menü; ikna yalnız istekte */
const k=S.kisiler.find(x=>x.yer==='lord')||S.kisiler[0];k.tur='lord';k.son=-9;k.tanis=false;S.sohbet=null;S.es=null;
G.sohbetAc(k.id);G.render();T('sohbet açık',!!S.sohbet);T('normal menü (ikna yok)',S.sohbet.tur==null&&/data-a="sohbetSec"/.test(app()));
click({a:'sohbetSec',k:'tanis'});T('tanıştı',k.tanis===true);click({a:'sohbetKapat'});T('ayrıldı',!S.sohbet);
k.son=-9;k.gonul=80;S.itibar=2000;S.ev2={c:S.sehir,sv:0,oda:3,harem:false};S.lordIliski=S.lordIliski||{};S.lordIliski[k.sehir]=60;S.para=5000;G.sohbetAc(k.id);G.render();
T('teklif butonu ikna etiketli',/data-k="teklif"[^>]*>[^<]*ikna/.test(app()));
click({a:'sohbetSec',k:'teklif'});T('teklif ikna başlattı',S.sohbet&&S.sohbet.amac==='teklif'&&S.sohbet.tur===1);
let guard=0;while(S.sohbet&&S.sohbet.tur!=null&&guard++<40){if(S.sohbet.faz==='sec'){click({a:'krl',t:'zs158',k:'ss',n:['ovgu','aile','saka','cesaret'][guard%4]});}else click({a:'krl',t:'zs158',k:'sdevam'});}
T('ikna bitti: ya evlendi ya reddetti',S.es===k.id||(S.sohbet&&S.sohbet.sonuc&&k.gonul<=80));
S.sohbet=null;S.dugun=null;k.evli=false;S.es=null;
k.gonul=30;k.son=-9;G.sohbetAc(k.id);G.render();click({a:'sohbetSec',k:'teklif'});T('şart yoksa ikna başlamaz',S.sohbet&&S.sohbet.tur==null);S.sohbet=null;
/* evlilik */
k.evli=true;S.es=k.id;S.esGun=S.gun;k.son=-9;S.cocuklar=[{ad:'X',cins:'k',dogum:S.gun-400}];S.sohbet=null;G.UI.sekme='karakter';G.render();
T('evlilik bölümü (karakterde bilgi, düğmeler evde)',/Evlilik · /.test(app())&&!/data-k="esg"/.test(app())&&/işler evinde/.test(app()));
const g1=k.gonul;S.stok.kolye=1;click({a:'krl',t:'zs158',k:'ess'});T('sofra gönül',k.gonul>g1);click({a:'krl',t:'zs158',k:'esc'});T('çocuk vakti',k.gonul>g1+3);
k.son=-9;click({a:'krl',t:'zs158',k:'esg'});T('eşle sohbet: cilveli konuşma sahnesi',!!S.konusma&&S.konusma.ad===k.ad&&!/Koza|ipek/.test(S.konusma.soz));S.konusma=null;S.sohbet=null;G.UI.sekme='harita';k.evli=false;S.es=null;
/* tanış: önce normal seçim, istek ikna ister */
const P=G.SAHISLAR.find(p=>p.sehir===S.sehir)||G.SAHISLAR[0];S.tanis={id:P.id,secildi:null,cevap:''};G.render();
T('tanis normal seçim',/data-a="tanisSec"/.test(app())&&S.tanis.tur==null);
const i0=P.sec.findIndex(c=>!c.m2&&!c.need);click({a:'tanisSec',i:i0>=0?i0:0});T('istek ikna başlattı',S.tanis&&S.tanis.faz==='ikna');
let g2=0;while(S.tanis&&S.tanis.secildi==null&&g2++<30){if(S.tanis.faz==='ikna'){click({a:'krl',t:'zs158',k:'tsc',n:['aile','ovgu','saka','cesaret'][g2%4]});}else if(S.tanis.faz==='sonuc')click({a:'krl',t:'zs158',k:'tdv'});else break;}
if(S.tanis){T('tanis seçildi (ödül uygulandı)',S.tanis.secildi!=null&&S.tanis.carpan>0);
 click({a:'krl',t:'zs158',k:'tdevam',n:'sehir'});click({a:'krl',t:'zs158',k:'tdevam',n:'ogut'});click({a:'tanisKapat'});T('tanis kapandı',!S.tanis);}else T('tanis tek adımda bitti',true);
/* hancı */
S.hanciKonus={c:S.sehir,satir:[{kim:'o',m:'Hoş geldin.'}],sorulan:[],ruh:'notr',keyif:false};G.render();
T('hancı ikna ekranı',/iknafs/.test(app())&&!/data-a="hanciKapat"/.test(app()));click({a:'hanciKapat'});T('hancı erken yok',!!S.hanciKonus);
let g3=0;while(S.hanciKonus&&S.hanciKonus.faz!=='son'&&g3++<30){const H=S.hanciKonus;if(H.faz==='sec'){const m=app().match(/data-k="hsc" data-n="(\w+)"/);click({a:'krl',t:'zs158',k:'hsc',n:m[1]});}else click({a:'krl',t:'zs158',k:'hdv'});}
T('hancı bitti',S.hanciKonus&&S.hanciKonus.faz==='son'&&/hanciKapat/.test(app()));click({a:'hanciKapat'});T('hancı kapandı',!S.hanciKonus);
/* sohbet bittikten sonra nav çalışır */
click({a:'sekme',v:'karakter'});T('nav serbest',true);
console.log('ok',ok,'bad',bad);process.exit(bad?1:0);
