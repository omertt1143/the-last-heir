const SEED=3;let sd=SEED*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');let js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{if(t==='click')handlers[t]=f;}};
global.window={scrollTo(){},console};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+";global.__={get S(){return S},UI,render,gelirGiderHTML,mulkGun,mulkler,EMLAK_TUR,CITIES,gunIsle,zaferKontrol,karakterHTML}");
const G=__;let ok=0,bad=0;const T=(n,c)=>{if(c)ok++;else{bad++;console.log('FAIL',n);}};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:1});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;S.hikayeKart=null;S.parsomen=false;S.gun=40;
const tur=Object.keys(G.EMLAK_TUR)[0];S.emlak=[{id:'e1',tur,sehir:'bursa',lvl:2,top:777,depo:{}}];
S.iltizam=[{sehir:'bursa',bedel:3000,bas:S.gun-30,top:1200,sahip:'osm'}];
S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip.edirne='oyuncu';S.mulk.edirne={garnizon:60,vergi:'orta',huzur:60,vali:null,alinan:S.gun-100,eski:'osm',eskiLord:'x'};
S.vakif={bursa:['cesme']};
let h=G.gelirGiderHTML();console.log(h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,700));
T('emlak satırı',/Emlak/.test(h)&&/777/.test(h));T('iltizam satırı',/İltizam/.test(h)&&/-1[.\s]?800/.test(h));T('şehir vergileri',/Şehir vergileri/.test(h));T('vakıf',/Vakıflar/.test(h));
S.gun=7*10;for(let i=0;i<14;i++){S.gun=7*(10+i);try{G.mulkGun();}catch(e){}}h=G.gelirGiderHTML();T('vergi toplandı',!/Vergi geliri \(net, şimdiye dek\)\s*0\b/.test(h.replace(/<[^>]+>/g,' ')));
/* zafer kartı gün 0 çift tetik yok */
S.gun=0;S.zaferler={};S.para=9e8;S.hikayeKart=null;G.zaferKontrol();const k1=!!S.hikayeKart;S.hikayeKart=null;S.gun=1;G.zaferKontrol();T('zafer kartı tek sefer',k1&&!S.hikayeKart);
console.log('ok',ok,'bad',bad);process.exit(bad?1:0);
