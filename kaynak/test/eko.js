const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,CITIES,MALLAR,alis1,satis1,fiyat,gunNokta,marjC,marj,kapasite,gunlukGider,yolBilgi,pazarGun,hedef,CITY_EK,SINIR_HARC,komsular,sahipOf}');
const G=global.__;
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;
const C=Object.keys(G.CITIES);const rows=[];
const bursa=S.sehir;
console.log('başlangıç',S.sehir,'para',S.para,'kapasite',G.kapasite(),'gider/gün',G.gunlukGider(),'marj',G.marj().toFixed(3),'marjC bursa',G.marjC(bursa).toFixed(3));
// komşu şehirler ve olası kar
function dene(from){const out=[];for(const to of C){if(to===from)continue;const d=G.yolBilgi(to).g;S.sehir=from;const yb=G.yolBilgi(to);if(yb.g>8||yb.g<1)continue;
 for(const g in G.MALLAR){if(G.MALLAR[g].ozel)continue;const a=G.alis1(from,g),sv=G.satis1(to,g);if(!a)continue;out.push({from,to,g,gun:yb.g,a,s:sv,oran:(sv-a)/a,harc:yb.sinir?G.SINIR_HARC:0,nav:yb.navlun});}}return out;}
let tum=[];for(const c of ['bursa','edirne','istanbul','selanik','konya']){tum=tum.concat(dene(c));}
const iyi=tum.filter(x=>x.oran>0);console.log('çift sayısı',tum.length,'karlı',iyi.length,'ort karlı oran',(iyi.reduce((a,x)=>a+x.oran,0)/iyi.length).toFixed(2),'medyan',tum.map(x=>x.oran).sort((a,b)=>a-b)[Math.floor(tum.length/2)].toFixed(2));
const top=tum.sort((a,b)=>b.oran-a.oran).slice(0,8);console.log(top.map(x=>`${x.from}→${x.to} ${x.g} ${x.a}→${x.s} (${(x.oran*100).toFixed(0)}%) ${x.gun}g harc${x.harc} nav${x.nav}`).join('\n'));
// tipik: 150 akçe ile en iyi tek sefer
S.sehir='bursa';let best=null;for(const x of tum){if(x.from!=='bursa')continue;const n=Math.min(Math.floor((150-10)/x.a),G.kapasite()-3);const kar=n*(x.s-x.a)-x.gun*G.gunlukGider()-x.harc-x.nav;if(!best||kar>best.kar)best={...x,n,kar};}
console.log('bursa 150 akçe ile en iyi sefer',JSON.stringify(best));
