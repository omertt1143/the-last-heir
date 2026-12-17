const PROFIL=process.argv[2]||'tuccar',SEED=+(process.argv[3]||1),YIL=+(process.argv[4]||100);
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={F:{adim,gunIsle,nam,orduSay,yas,CITIES,ROADS,yolBilgi,gunSayisi,HAMLE2,duelloBitir,duelloTur,pazarKur,turnuvalar,turnuvaBurada,cap,KITAPLAR,sahafKitaplari,komsular,MALLAR,fiyat,KISILIK,KONU,evlilikTeklif,sohbetAc,tarih,render},get S(){return S},UI,render}');
const G=global.__,F=G.F;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};return null;}}});}
const log={savas:0,savasZ:0,duello:0,duelloZ:0,turn:0,kupa:0,kitap:0,okunan:0,huzur:0,huzurD:0,evlen:0,cocuk:0,olum:0,varis:0,tikanma:0,hata:0,yol:0,sat:0,dinlen:0,gezi:0,kampBaskin:0};const tikSebep={};const hatalar={};
const S=()=>G.S;
function unstick(){const s=S();let n=0,hareket=false;
 const T=(k)=>{tikSebep[k]=(tikSebep[k]||0)+1;hareket=true;};
 if(s.duello){T('duello');const d=s.duello;let k=0;while(s.duello&&!s.duello.bitti&&k++<400){const x=s.duello,H=F.HAMLE2[x.hamle];const dogru=Math.random()<0.7;const c=H.k==='sal'?(dogru?H.dogru:'vsol'):H.k==='kor'?(dogru?H.acik:'sol'):'vsol';click({a:'duello',k:c});const y=s.duello;if(!y.bitti){if(y.kalan<=0)F.duelloBitir(true);else if(y.can<=0)F.duelloBitir(false);else F.duelloTur();}}
  if(s.duello&&s.duello.bitti){log.duello++;if(s.duello.zafer)log.duelloZ++;click({a:'duelloKapat'});}return true;}
 if(s.savas){T('savas');let k=0;while(s.savas&&!s.savas.bitti&&k++<8){const o=['kalkan','okcu','kanat','merkez'];const dg={hucum:'kalkan',ok:'kanat',kanat:'merkez',siper:'okcu'}[s.savas.niyet];click({a:'emir2',k:Math.random()<0.7?dg:o[k%4]});if(S().duello){unstick();}}
  if(s.savas&&s.savas.bitti){log.savas++;if(s.savas.sonuc==='zafer')log.savasZ++;click({a:'savasKapat'});}else if(s.savas){s.savas=null;}return true;}
 if(s.esirSecim){T('esir');click({a:'esir',k:'serbest'});return true;}
 if(s.ikna){T('ikna');click({a:'iknaVazgec'});if(s.ikna){s.ikna=null;}return true;}
 if(s.enc){T('enc');click({a:'encSec',k:s.enc.tip==='haydut'?'ode':'gec'});if(s.enc)s.enc=null;return true;}
 if(s.mola){T('mola');let ok=false;try{const ks=Object.keys(s.mola.sec||s.mola.secenek||{});}catch(e){}click({a:'molaSec',k:'devam'});if(s.mola)s.mola=null;if(s.aktif)s.aktif.durdu=false;return true;}
 if(s.yerOlay){T('yerOlay');s.yerOlay=null;if(s.aktif){s.aktif.durdu=false;}return true;}
 if(s.olum){T('olum');log.olum++;const v=(s.cocuklar||[]);try{click({a:'varisSec',i:0});log.varis++;}catch(e){}if(s.olum){s.olum=null;}return true;}
 if(s.dugun){T('dugun');click({a:'dugunKapat'});return true;}
 if(s.ruya){T('ruya');click({a:'ruyaUyan'});if(s.ruya)s.ruya=null;return true;}
 if(s.hikayeKart){T('hikaye');click({a:'hikayeKapat'});return true;}
 if(s.kusatma){T('kusatma');s.kusatma=null;return true;}
 if(s.tanis){T('tanis');click({a:'tanisKapat'});return true;}
 if(s.sohbet){T('sohbet');click({a:'sohbetKapat'});return true;}
 if(s.hanciKonus){T('hanci');click({a:'hanciKapat'});return true;}
 if(s.yeniSilah){T('yeniSilah');click({a:'silahTamam'});return true;}
 if(s.huzur){T('huzur');s.huzur=null;return true;}
 if(s.parsomen){T('parsomen');s.parsomen=null;return true;}
 if(s.acilisK&&s.acilisK.length){T('acilis');click({a:'acilisTamam'});return true;}
 return false;}
function guvenli(f,ad){try{return f();}catch(e){log.hata++;const k=ad+': '+(e&&e.message||e);hatalar[k]=(hatalar[k]||0)+1;}}
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const s0=S();s0.sehir='bursa';s0.mod='sehir';s0.para=Math.max(s0.para,200);
const gunHedef=YIL*365;const ozet=[];let sonYil=-1;let hamle=0;
function evlenmeDene(){const s=S();if(!s.kisiler||!s.kisiler.length)log.kisiYok=(log.kisiYok||0)+1;if(s.es||F.yas()<20||s.kisiler==null)return;const aday=s.kisiler.find(k=>k.sehir===s.sehir&&k.cins===(s.cins==='kadin'?'e':'k')&&k.tur!=='dul'&&k.tur!=='lord');if(!aday){log.adayYok=(log.adayYok||0)+1;return;}s.para+=3000;s.itibar=Math.max(s.itibar,200);aday.gonul=80;aday.tanis=true;aday.konus=3;S().lordIliski[s.sehir]=60;
 click({a:'sohbetAc',id:aday.id});if(!s.sohbet)log.sohbetAcilmadi=(log.sohbetAcilmadi||0)+1;if(s.sohbet){click({a:'sohbetSec',k:'teklif'});if(!s.dugun&&s.sohbet&&s.sohbet.sonuc){log.red=log.red||{};const m=s.sohbet.sonuc.m.slice(0,70);log.red[m]=(log.red[m]||0)+1;}if(s.dugun){log.evlen++;click({a:'dugunKapat'});}if(s.sohbet)click({a:'sohbetKapat'});}}
function pazarla(){const s=S();const c=s.sehir;const komsu=F.komsular(c);let en=null;
 // basit ticaret: komşulardaki fiyat defterine bak, ucuz al pahalı sat
 const mallar=Object.keys(F.MALLAR).filter(g=>F.MALLAR[g].kat!=='hayvan'&&F.MALLAR[g].kat!=='hediye'&&F.MALLAR[g].w>0);
 for(const g of mallar){const f0=F.fiyat(c,g);for(const k of komsu){const df=s.fiyatDefteri[k];const f1=df&&df.f&&df.f[g];if(f1&&f1>f0*1.35&&(!en||f1/f0>en.r))en={g,k,r:f1/f0,f0};}}
 const kar=(g)=>0;
 // sat: stoktaki her şeyi sat
 for(const g of Object.keys(s.stok)){if(s.stok[g]>0&&F.MALLAR[g]&&F.MALLAR[g].kat!=='hayvan'&&g!==en?.g){const n=s.stok[g];if(n>0){click({b:'pazar'});click({a:'sat',t:g,n});click({a:'panelKapat'});log.sat++;}}}
 if(en&&s.para>200){const n=Math.max(1,Math.min(40,Math.floor(s.para*0.5/en.f0)));click({b:'pazar'});click({a:'al',t:en.g,n});click({a:'panelKapat'});return en.k;}
 return null;}
let guard=0;
while(S().gun<gunHedef&&guard++<400000){const s=S();
 const yilNo=Math.floor(s.gun/365);if(yilNo!==sonYil&&yilNo%10===0){sonYil=yilNo;console.log(`yıl ${yilNo} (yaş ${F.yas()}): para ${Math.round(s.para)} nam ${F.nam()} itibar ${Math.round(s.itibar)} ordu ${F.orduSay()} ${s.es?'evli':'bekar'} çocuk ${(s.cocuklar||[]).length} kitap ${(s.okunan||[]).length} enerji ${Math.round(s.enerji)} savaş ${log.savas}/${log.savasZ} düello ${log.duello}/${log.duelloZ} turnuva ${log.turn} kupa ${(s.kupalar||[]).length}`);}
 if(unstick()){hamle++;if(hamle>200000)break;continue;}
 if(s.aktif){let k=0;while(s.aktif&&!s.aktif.durdu&&k++<5000)guvenli(()=>F.adim(),'adim');if(s.aktif&&s.aktif.durdu&&!unstick()){log.tikanma++;s.aktif.durdu=false;}if(k>=5000){log.tikanma++;s.aktif=null;}continue;}
 guvenli(()=>{
  if(s.mod==='dunya'&&!s.hedef){click({a:'sehreDon'});}
  const bina=S();
  // şehirde yapılacaklar
  if(s.mod==='sehir'||!s.mod){
   log.c61=(log.c61||0)+1;if(F.yas()>=20)log.c61y=(log.c61y||0)+1;
   if(F.yas()>=20&&!s.es&&(s.cocuklar||[]).length<2&&Math.random()<0.2)evlenmeDene();
   if(s.enerji<35||s.can<50){click({b:'han'});click({a:'dinlen'});log.dinlen++;if(!s.aktif){}}
  }
 },'sehir');
 if(S().aktif)continue;
 guvenli(()=>{const s=S();
  if(s.mod==='sehir'||!s.mod){
   if(PROFIL==='savasci'){const t=F.turnuvaBurada(s.sehir);if(t&&!(s.turnuvaKatil||{})[s.sehir+'_'+t.d]&&s.para>100){click({b:'arena'});click({a:'turnuvaGir'});for(let r=0;r<3&&s.turnuva&&!s.turnuva.bitti;r++){if(s.enerji<20)break;click({a:'turnuvaTur'});unstick();}log.turn++;if((s.kupalar||[]).length>log.kupa)log.kupa=s.kupalar.length;click({a:'panelKapat'});}
     if(F.orduSay()<6&&s.para>300){click({b:'arena'});click({a:'arenaSek',k:'asker'});click({a:'topla',k:'acemi',n:5});click({a:'panelKapat'});}
    }
   // kitap: sahaf ve okuma
   if(s.para>600&&Math.random()<0.15){click({b:'tuccar'});click({a:'tucSek',k:'sahaf'});const L=F.sahafKitaplari(s.sehir);for(const k of L){if(!(s.kitaplar||[]).includes(k)&&!(s.okunan||[]).includes(k)&&s.para>=F.KITAPLAR[k].f+200){click({a:'kitapAl',k});log.kitap++;}}click({a:'panelKapat'});}
   if((s.kitaplar||[]).some(k=>!(s.okunan||[]).includes(k))&&s.enerji>20){const k=s.kitaplar.find(k=>!(s.okunan||[]).includes(k));click({a:'kitapOku',k});if(s.aktif){log.okunan++;return;}}
   // huzur
   if(s.itibar>=40&&Math.random()<0.25&&(s.kabulGun[s.sehir]==null||s.gun-s.kabulGun[s.sehir]>=7)){click({b:'lord'});click({a:'kabul'});if(s.huzur){log.huzur++;const i=s.huzur.sec.findIndex(x=>x.d);click({a:'huzurCevap',i:Math.random()<0.6?i:(i+1)%s.huzur.sec.length});if(s.huzur&&s.huzur.cevap&&s.huzur.cevap.d)log.huzurD++;click({a:'huzurKapat'});}click({a:'panelKapat'});}
   if(s.para>1500&&Math.random()<0.3){click({b:'lord'});click({a:'hayir'});click({a:'panelKapat'});}
   const hedef=pazarla();
   // gezi
   const komsu=F.komsular(s.sehir);const h=hedef||komsu[Math.floor(Math.random()*komsu.length)];
   click({b:'pazar'});click({a:'panelKapat'});click({a:'dunyayaCik'});click({c:h});s.stok.bugday=Math.max(s.stok.bugday||0,30);s.para=Math.max(s.para,30);
   click({a:'yolaCik'});if(!s.aktif){click({a:'yolaCikZorla'});}if(s.aktif)log.yol++;else{log.tikanma++;s.mod='sehir';}
  } else {click({a:'sehreDon'});}
 },'tur');
}
console.log(`PROFİL ${PROFIL} tohum ${SEED}: oyun günü ${S().gun} (${(S().gun/365).toFixed(1)} yıl), yaş ${F.yas()}`);
console.log(JSON.stringify(log));console.log('tıkanma nedenleri',JSON.stringify(tikSebep));console.log('hatalar',JSON.stringify(hatalar));
console.log('son: para',Math.round(S().para),'nam',F.nam(),'çocuk',(S().cocuklar||[]).map(c=>c.ad).join(','),'es',S().es&&S().es.ad);
console.log('dbg yas',F.yas(),'mod',S().mod,'kisiler',(S().kisiler||[]).length,'es',!!S().es,'evlen',log.evlen,JSON.stringify((S().kisiler||[]).slice(0,3).map(k=>[k.sehir,k.cins,k.tur])));
