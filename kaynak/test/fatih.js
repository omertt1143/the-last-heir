const SEED=+(process.argv[2]||1),GUN=+(process.argv[3]||1500);
let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={F:{adim,gunIsle,nam,orduSay,cap,mulkler,CITIES,CITY_EK,komsular,sahipOf,sehirGarnizon,duelloBitir,duelloTur,HAMLE2,servet,kusEylem,havuz},get S(){return S},UI,render}');
const G=global.__,F=G.F,S0=()=>G.S;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const log={kusatma:0,fetih:0,hata:{},sorun:[]};function g(f,a){try{return f();}catch(e){log.hata[a+': '+(e.message||e)]=(log.hata[a+': '+(e.message||e)]||0)+1;}}
click({a:'yeni'});G.S.ad='Fatih';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
let S=S0();S.itibar=600;S.para=20000;S.beceri.taktik=250;S.mod='sehir';
function guc(){S.para=Math.max(S.para,8000);S.itibar=Math.max(S.itibar,+(process.env.NAMI||1600));for(let r=0;r<30&&F.orduSay()<Math.min(F.cap(),150);r++){const H=F.havuz(S.sehir);const t=Object.keys(H).filter(x=>H[x]>0)[0];if(!t)break;click({b:'arena'});click({a:'topla',k:t,n:5});click({a:'panelKapat'});}}
function topar(){for(let i=0;i<14&&F.orduSay()<Math.min(F.cap(),120);i++){guc();click({b:'han'});click({a:'dinlen'});bekle();}}
function bekle(){while(S.aktif&&!S.aktif.durdu){F.adim();}if(S.aktif&&S.aktif.durdu){S.enc=null;S.mola=null;S.yerOlay=null;S.aktif.durdu=false;}}
for(let tur=0;tur<60&&S.gun<GUN;tur++){
 g(()=>{if(S.duello){while(S.duello&&!S.duello.bitti){const d=S.duello,H=F.HAMLE2[d.hamle];click({a:'duello',k:H.k==='sal'?H.dogru:H.k==='kor'?H.acik:'vsol'});if(S.duello&&!S.duello.bitti){if(S.duello.kalan<=0)F.duelloBitir(true);else F.duelloTur();}}click({a:'duelloKapat'});}
  if(S.savas){let k=0;while(S.savas&&!S.savas.bitti&&k++<8)click({a:'emir2',k:'kalkan'});click({a:'savasKapat'});if(S.esirSecim)click({a:'esir',k:'fidye'});}
  if(S.hikayeKart)click({a:'hikayeKapat'});if(S.parsomen)S.parsomen=null;if(S.ruya)S.ruya=null;if(S.acilisK&&S.acilisK.length)S.acilisK=[];
  S.mod='sehir';topar();},'asker');
 g(()=>{// komşu şehre gidip kuşat
  const c=S.sehir;if(F.sahipOf(c)==='oyuncu'||F.sahipOf(c)===undefined){}
  click({a:'dunyayaCik'});const hed=F.komsular(c).filter(k=>F.sahipOf(k)!=='oyuncu')[0];if(!hed)return;click({c:hed});S.stok.bugday=500;click({a:'yolaCik'});if(!S.aktif)click({a:'yolaCikZorla'});bekle();
  if(S.savas){let k=0;while(S.savas&&!S.savas.bitti&&k++<8)click({a:'emir2',k:'kalkan'});click({a:'savasKapat'});}
  if(S.duello){click({a:'duelloKapat'});S.duello=null;}
  S.esirSecim=null;S.mod='sehir';
  if(S.sehir!==hed){log.sorun.push('varilamadı '+hed);return;}
  click({a:'sehirKusat'});if(!S.kusatma){log.sorun.push('kuşatma başlamadı '+hed+' nam '+F.nam()+' ordu '+F.orduSay());return;}
  log.kusatma++;let k=0;while(S.kusatma&&k++<40){const K=S.kusatma;if(K.garnizon<=0)break;if(k%3===1)click({a:'kus',k:'koc'});click({a:'kus',k:'hucum'});if(F.orduSay()<10)break;}
  if(S.kusatma){const K=S.kusatma;log.sorun.push(`kuşatma bitmedi ${hed} garnizon ${K.garnizon} ordu ${F.orduSay()}`);click({a:'kusKapat'});S.kusatma=null;}
  if(F.sahipOf(hed)==='oyuncu'){log.fetih++;}
 },'fetih');
 if(S.kusatma)S.kusatma=null;if(S.sehirFetih)click({a:'fetihKapat'});
 if(tur%10===9)console.log('tur',tur+1,'gün',S.gun,'şehir',F.mulkler().length,'ordu',F.orduSay(),'para',Math.round(S.para),'nam',F.nam());
}
console.log('KUŞATMA',log.kusatma,'FETİH',log.fetih,'mülk',F.mulkler().join(','),'devlet',S.devlet&&S.devlet.ad);console.log('sorunlar',JSON.stringify(log.sorun.slice(0,8)));console.log('hatalar',JSON.stringify(log.hata));
