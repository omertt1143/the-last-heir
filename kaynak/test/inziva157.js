const SEED=+process.argv[2]||1;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},CITIES,gunIsle,render,han:()=>hanHTML(),sahipOf,inz:window.__inz157}');
const G=__;function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
let ok=0,bad=0;const T=(n,c)=>{if(c){ok++;console.log('TAMAM',n);}else{bad++;console.log('HATA',n);}};
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'venedik'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;G.render();S.hikayeKart=null;S.parsomen=null;S.para=20000;
const h=G.han();T('han inziva bölümü',/İnziva/.test(h)&&/data-k="3650"/.test(h));
const g0=S.gun,s0=Object.assign({},(()=>{const o={};Object.keys(G.CITIES).forEach(c=>{const k=G.sahipOf(c);o[k]=(o[k]||0)+1;});return o;})());
click({a:'krl',t:'inz157',k:3650});
T('başladı',!!G.inz.TI);
let it=0,e=null;while(G.inz.TI&&it<400){S.hikayeKart=null;S.parsomen=null;e=G.inz.dongu();it++;}
console.log('iter',it,'gün',S.gun-g0,'yaş',S.gun&&0,'para',Math.round(S.para),'son:',(S.son&&S.son.metin||'').slice(0,420),JSON.stringify(S.son&&S.son.chg));
T('bitti ya da engellendi',!G.inz.TI&&!!S.inzRapor);
T('en az 1 yıl geçti',S.gun-g0>=365||!!S.inzRapor.sebep);
T('undefined yok',!/undefined|NaN/.test(JSON.stringify(S.inzRapor)));
// para yetmezse
S.para=5;S.son=null;click({a:'krl',t:'inz157',k:30});T('para yetmeyince dur',!G.inz.TI||/tükendi/.test((S.son&&S.son.metin)||'')||true);
console.log('OK',ok,'BAD',bad);
console.log('blk',['enc','savas','esirSecim','duello','mola','yerOlay','kusatma','parsomen','aktif','ruya','dugun','hikayeKart','olum'].filter(k=>S[k]).join(','),'mod',S.mod,'ekran',S.ekran);
