const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},varisSec,E:CITY_EK,olumHTML}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
const cs=Object.keys(G.E);S.sf143={vas:{[cs[0]]:{gun:0,sad:50},[cs[1]]:{gun:0,sad:90}},z:0};
S.okunan=['vegetius','makyavel','taktika','iskender'];S.para=1000;
S.cocuklar=[{ad:'Ali',cins:'e',dogum:S.gun-18*365},{ad:'Ayse',cins:'k',dogum:S.gun-17*365}];S.olum={yas:60,gun:S.gun};
ok(G.olumHTML().includes('Ali'),'ölüm ekranı');
const r=G.varisSec(0);console.log(r);const S2=G.S;
console.log("nesil",S2.nesil,S.nesil,S2===S);ok(S2.nesil===2,'nesil 2');ok(S2.para<1000,'harç');ok(S2.okunan.length<4,"bilgi azaldı");ok(S2.hikayeKart&&S2.hikayeKart.baslik==='2. nesil','tören kartı');
console.log('vassal sadakatleri',JSON.stringify(Object.values(S2.sf143.vas).map(v=>v.sad)));
console.log('TÜMÜ TAMAM');
