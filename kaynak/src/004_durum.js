/* ================= DURUM ================= */
const KAYIT='tg_yeni_save', SURUM=2;
let S=null, TICK=null;
const UI={sekme:'harita',hiz:1,defterMal:'bugday',silOnay:false};
let CFG={fs:1,sk:0};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tg_yeni_cfg')||'{}'))}catch(e){}
function cfgKaydet(){try{localStorage.setItem('tg_yeni_cfg',JSON.stringify(CFG))}catch(e){}}
function fresh(){return{v:SURUM,itibarV:2,ekran:'kimlik',ad:'',cins:'erkek',civ:null,dogum:null,asama:0,
 beceri:Object.fromEntries(SKILLS.map(s=>[s.k,0])),mekan:'',para:340,itibar:0,gun:0,yil0:1550,
 sehir:'bursa',mod:'sehir',panel:null,hedef:null,aktif:null,enc:null,savas:null,esirSecim:null,
 pazar:{},sok:[],dedikodu:[],fiyatDefteri:{},sohbetGun:{},kabulGun:{},lordIliski:{},
 stok:{},maliyet:{},kiliclar:[],donanim:{bas:null,govde:null,kol:null,bacak:null,silah:null,kiyafet:'entari',kafa:null,alt:'salvar',ayak:'carik'},kiyafetler:['entari','salvar','carik'],canta:[],hediyeGun:{},isler:{},gorevler:[],hanciGun:{},hizmet:null,hizmetKesir:0,kabulIzin:{},kisiler:[],es:null,cocuklar:[],tarihDone:[],haberler:[],duello:null,kusatma:null,sohbet:null,atolyeler:[],raporlar:[],gunluk:[],
 asker:{sayi:0,moral:70},ordu:{},tecrube:{},havuz:{},ucretKesir:0,erzakKesir:0,acGun:0,yoldas:[],arenaLog:[],son:null}}
function yukle(){try{let r=null;try{r=localStorage.getItem(KAYIT);}catch(e){}if(!r&&typeof BULUT!=='undefined')r=BULUT.yedekJ||null;if(!r){try{r=localStorage.getItem(YEDEK);}catch(e){}}if(!r)return null;let k;try{k=JSON.parse(r);}catch(e){let y=null;try{y=localStorage.getItem(YEDEK);}catch(e2){}k=y?JSON.parse(y):null;}if(!(k&&k.v===SURUM&&k.ekran==='oyun'))return null;k.donanim=k.donanim||{bas:null,govde:null,silah:null};k.donanim.kol=k.donanim.kol||null;k.donanim.bacak=k.donanim.bacak||null;k.donanim.kiyafet=k.donanim.kiyafet||'entari';k.kiyafetler=k.kiyafetler||['entari'];k.canta=k.canta||[];k.hediyeGun=k.hediyeGun||{};k.isler=k.isler||{};k.gorevler=k.gorevler||[];k.hanciGun=k.hanciGun||{};k.kabulIzin=k.kabulIzin||{};if(!k.itibarV){const o=[0,16,31,46,61,81,100],y=[0,100,500,1500,4000,10000,12000];const v=k.itibar||0;let r=0;for(let i=0;i<6;i++)if(v>=o[i])r=y[i]+(Math.min(v,o[i+1])-o[i])/(o[i+1]-o[i])*(y[i+1]-y[i]);k.itibar=Math.round(r);k.itibarV=2;}if(!k.ordu){k.ordu=k.asker.sayi?{azap:k.asker.sayi}:{};}k.tecrube=k.tecrube||{};k.havuz=k.havuz||{};if(k.hizmet===undefined)k.hizmet=null;k.hizmetKesir=k.hizmetKesir||0;k.kiliclar=(k.kiliclar||[]).map(w=>typeof w==='number'?{t:'kilic',q:w}:w);if(typeof k.donanim.silah==='number')k.donanim.silah={t:'kilic',q:k.donanim.silah};for(const c in CITIES){if(!k.pazar[c]){k.pazar[c]={};for(const g in MALLAR)k.pazar[c][g]=Math.max(5,MALLAR[g].t*CITY_EK[c].b*25)*(uretimi(c,g)>0?1.5:0.5);}}for(const c in k.pazar)for(const g in MALLAR)if(k.pazar[c][g]==null)k.pazar[c][g]=Math.max(5,MALLAR[g].t*CITY_EK[c].b*25);return gocEt23(k)}catch(e){return null}}
function sil(){try{localStorage.removeItem(KAYIT)}catch(e){}}
