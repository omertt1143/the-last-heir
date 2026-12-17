const FILE=process.argv[2]||'tg.html',SEED=+process.argv[3]||1;
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync(FILE,'utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,CITIES,CITY_EK,gunIsle,panelIcerik,nam,duelloBaslat,isListesi,gorevKabul}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
function yeni(){click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});const S=G.S;S.hikayeKart=null;S.ogretici=null;S.para=9000;S.itibar=2600;S.mod='sehir';S.ekran='oyun';S.tanit=S.tanit||{};try{Object.keys(window.__p150.TANIT).forEach(k=>S.tanit[k]=1);}catch(e){}return S;}
const sim=n=>{const S=G.S;for(let i=0;i<n;i++){S.hikayeKart=null;S.kusatma=null;S.duello=null;S.savas=null;S.enc=null;S.aktif=null;S.can=100;S.enerji=100;S.stok=S.stok||{};S.stok.bugday=Math.max(S.stok.bugday||0,500);G.gunIsle();}};
const R={};const S=yeni();const c='bursa';S.sehir=c;
const Y=S.yeralti=S.yeralti||{};Y.heat=0;Y.saygi=50;Y.bilgi=Y.bilgi||{};Y.lider={};Y.cete={};
// --- 1) HAN
const isler=G.isListesi(c);R.isSayisi=isler.length;
let n0=S.gorevler.length;click({a:'krl',t:'i154',k:'al',n:isler[0]&&isler[0].id});R.han_normal_kabul=S.gorevler.length-n0;
S.gorevler=[];
G.duelloBaslat({tip:'cetekapi',ad:'Kapı bekçisi (1/5)',hasar:10,sure:3,ek:0,kapi:0,cete:c,an154:1});R.duello_basladi=!!S.duello;S.duello=null;
n0=S.gorevler.length;click({a:'krl',t:'i154',k:'al',n:isler[1].id});R.han_cete_savasi_sonrasi_kabul=S.gorevler.length-n0;
S.panel='han';let h=G.panelIcerik('han');R.han_banner_cete=/iş vermiyor|iş vermeyecek/.test(h);
S.gorevler=[];if(S.y155)S.y155.kilit={};Y.heat=70;
n0=S.gorevler.length;click({a:'krl',t:'i154',k:'al',n:isler[2].id});R.han_aranma70_kabul=S.gorevler.length-n0;
Y.heat=0;
// --- 2) LORD (3 şehirde lider)
['bursa','edirne','selanik'].forEach(x=>{Y.lider[x]=true;Y.cete[x]={n:20};});
S.lordIliski=S.lordIliski||{};S.lordIliski.bursa=20;S.lordIliski.edirne=20;
Y.heat=55;sim(56);R.lord_il_aranma55_8hafta=[S.lordIliski.bursa,S.lordIliski.edirne];
Y.heat=75;S.lordIliski.bursa=20;sim(28);R.lord_il_aranma75_4hafta=S.lordIliski.bursa;
Y.heat=10;S.lordIliski.bursa=20;Y.heat=10;let il0=S.lordIliski.bursa;for(let i=0;i<5;i++){Y.heat=10;sim(7);}R.lord_il_dusuk_aranma_5hafta=S.lordIliski.bursa-il0;
S.sehir='bursa';S.panel='lord';S.kabulIzin=S.kabulIzin||{};S.kabulIzin.bursa=S.gun;
h=G.panelIcerik('lord');R.lord_koruma_butonu=/Koruma parası|koruma parası/.test(h);
// --- 3) KADIN
Y.heat=10;sim(14);const ys=S.yasak152||{dost:{}};R.kadin_dost_baron_dusuk_aranma=Object.keys(ys.dost||{}).length;
Y.heat=85;sim(14);R.kadin_dost_yuksek_aranma=Object.keys((S.yasak152||{dost:{}}).dost||{}).length;
try{
// --- 4) ELÇİ
Y.heat=10;Y.saygi=140;const g0=S.gun;let elci=null;for(let i=0;i<80&&!elci;i++){sim(1);if(S.y155&&S.y155.bek)elci=S.gun-g0;}
R.elci_ilk_gun=elci;R.elci_kart=!!(S.hikayeKart&&/Elçi/.test(S.hikayeKart.baslik||''));
S.hikayeKart=null;S.sehir='bursa';S.panel='arka';
if(S.y155&&S.y155.bek){h=G.panelIcerik('arka');R.elci_panelde=/elçisi bekliyor/.test(h);const p0=S.para;click({a:'krl',t:'r155',k:'ittifak'});R.ittifak_para=S.para-p0;const du=S.y155.rak[Object.keys(S.y155.rak).find(k=>S.y155.rak[k].du==='dost')||'kor'].du;R.ittifak_durum=du;const q0=S.para;Y.heat=10;sim(14);R.ittifak_14gun_gelir=Math.round(S.para-q0);}
// cevapsız elçi
Y.heat=10;S.y155=S.y155||{};if(S.y155)S.y155.sonE=0;const kb=Object.keys(S.y155.rak).filter(k=>S.y155.rak[k].du==='yok');
let bek2=null;for(let i=0;i<120&&!bek2;i++){sim(1);if(S.y155.bek)bek2=S.y155.bek.r;}
if(bek2){sim(16);R.cevapsiz_sonuc=S.y155.rak[bek2].du;}
// baskın: güçlü çete mi zayıf çete mi
Object.values(S.y155.rak).forEach(r=>{});
const d1=Object.keys(S.y155.rak).find(k=>S.y155.rak[k].du==='dusman');
if(d1){['bursa','edirne','selanik'].forEach(x=>Y.cete[x]={n:40});let pr=0,ka=0;S.y155.rak[d1].du='dusman';const sy0=Y.saygi;const rp=()=>S.y155.stat.puskur,bs=()=>S.y155.stat.basildi;let a0=rp(),b0=bs();sim(95);R.baskin_guclu_cete_puskurtme=rp()-a0;R.baskin_guclu_cete_basilma=bs()-b0;
 ['bursa','edirne','selanik'].forEach(x=>Y.cete[x]={n:6});S.y155.rak[d1].du='dusman';const p1=S.para,c1=Y.cete.bursa.n+Y.cete.edirne.n+Y.cete.selanik.n;a0=rp();b0=bs();sim(95);R.baskin_zayif_cete_puskurtme=rp()-a0;R.baskin_zayif_cete_basilma=bs()-b0;}

}catch(e){R.bolum4='YOK (elçi/rakip sistemi bulunmuyor)';}
// render
try{G.render();R.render='ok';}catch(e){R.render='HATA '+e.message;}
console.log(JSON.stringify(R));
