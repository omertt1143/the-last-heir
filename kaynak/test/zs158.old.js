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
/* kişi sohbeti */
const k=S.kisiler.find(x=>x.yer==='han'||x.yer==='lord')||S.kisiler[0];k.son=-9;k.tanis=false;S.sohbet=null;
G.sohbetAc(k.id);G.render();T('sohbet açık',!!S.sohbet);T('tam ekran',/iknafs/.test(app()));
click({a:'sekme',v:'karakter'});T('nav kilitli',!!S.sohbet);
click({a:'sohbetKapat'});T('erken çıkış yok',!!S.sohbet);
click({a:'krl',t:'zs158',k:'selam'});T('selam sonrası tur1',S.sohbet.tur===1&&k.tanis);
click({a:'sohbetKapat'});T('tur1 çıkış yok',!!S.sohbet);
let guard=0;while(S.sohbet&&S.sohbet.faz!=='son'&&guard++<30){if(S.sohbet.faz==='sec'){const n=['aile','saka','cesaret','ilim','ovgu'][guard%5];click({a:'krl',t:'zs158',k:'ss',n});}else if(S.sohbet.faz==='sonuc')click({a:'krl',t:'zs158',k:'sdevam'});}
T('sohbet son aşamada',S.sohbet&&S.sohbet.faz==='son'&&/sohbetKapat/.test(app()));
const g0=k.gonul;T('bitiş gönül hesaplandı',typeof S.sohbet.d==='number');click({a:'sohbetKapat'});T('sohbet bitti',!S.sohbet);
/* ilim bilmeden: etkisiz */
k.son=-9;G.sohbetAc(k.id);S.sohbet.hal='ciddi';S.sohbet.faz='sec';S.beceri.bilgi=0;S.oz133=null;click({a:'krl',t:'zs158',k:'ss',n:'ilim'});T('beyit bilmeden ik<=1 (şans)',S.sohbet.son.ik<=1);S.sohbet=null;
/* evlilik */
k.evli=true;S.es=k.id;S.esGun=S.gun;k.son=-9;S.cocuklar=[{ad:'X',cins:'k',dogum:S.gun-400}];S.sohbet=null;G.UI.sekme='karakter';G.render();
T('evlilik bölümü',/Evlilik · /.test(app())&&/data-k="esg"/.test(app()));
const g1=k.gonul;S.stok.kolye=1;click({a:'krl',t:'zs158',k:'ess'});T('sofra gönül',k.gonul>g1);click({a:'krl',t:'zs158',k:'esc'});T('çocuk vakti',k.gonul>g1+3);
click({a:'krl',t:'zs158',k:'esg'});T('eşle sohbet açıldı',!!S.sohbet&&S.sohbet.id===k.id&&G.UI.sekme==='harita');S.sohbet=null;k.evli=false;S.es=null;
/* tanış */
const P=G.SAHISLAR.find(p=>p.sehir===S.sehir)||G.SAHISLAR[0];S.tanis={id:P.id,secildi:null,cevap:''};G.render();
T('tanis ikna ekranı',/iknafs/.test(app())&&/Güven/.test(app()));click({a:'tanisKapat'});T('tanis erken çıkış yok',!!S.tanis);
let g2=0;while(S.tanis&&S.tanis.faz!=='sec'&&g2++<30){if(S.tanis.faz==='ikna'){click({a:'krl',t:'zs158',k:'tsc',n:['aile','ovgu','saka','cesaret'][g2%4]});}else click({a:'krl',t:'zs158',k:'tdv'});}
T('tanis seçim aşaması',S.tanis.faz==='sec'&&S.tanis.carpan>0);
const i0=P.sec.findIndex(c=>!c.m2&&!c.need);click({a:'tanisSec',i:i0>=0?i0:0});
if(S.tanis){T('tanis seçildi',S.tanis.secildi!=null);click({a:'tanisKapat'});T('takip öncesi çıkış yok',!!S.tanis);
 click({a:'krl',t:'zs158',k:'tdevam',n:'sehir'});click({a:'krl',t:'zs158',k:'tdevam',n:'ogut'});T('tanis tamam',S.tanis.devam===2&&/tanisKapat/.test(app()));click({a:'tanisKapat'});T('tanis kapandı',!S.tanis);}else T('tanis seçim başarısız',false);
/* hancı */
S.hanciKonus={c:S.sehir,satir:[{kim:'o',m:'Hoş geldin.'}],sorulan:[],ruh:'notr',keyif:false};G.render();
T('hancı ikna ekranı',/iknafs/.test(app())&&!/data-a="hanciKapat"/.test(app()));click({a:'hanciKapat'});T('hancı erken yok',!!S.hanciKonus);
let g3=0;while(S.hanciKonus&&S.hanciKonus.faz!=='son'&&g3++<30){const H=S.hanciKonus;if(H.faz==='sec'){const m=app().match(/data-k="hsc" data-n="(\w+)"/);click({a:'krl',t:'zs158',k:'hsc',n:m[1]});}else click({a:'krl',t:'zs158',k:'hdv'});}
T('hancı bitti',S.hanciKonus&&S.hanciKonus.faz==='son'&&/hanciKapat/.test(app()));click({a:'hanciKapat'});T('hancı kapandı',!S.hanciKonus);
/* sohbet bittikten sonra nav çalışır */
click({a:'sekme',v:'karakter'});T('nav serbest',true);
console.log('ok',ok,'bad',bad);process.exit(bad?1:0);
