const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,adim,YER,KALE_TUR,kaleHavuz,koyHTML,koySec,cap,orduSay,nam,itibarEkle,gunIsle,SKILLS,sehirGarnizon,CITIES,koylerSVG}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});
const S=G.S;S.para=5000;S.itibar=3000;
const V=Object.values(G.YER).filter(y=>y.tur==='koy');ok(V.length>60,'kale sayısı '+V.length);
const kinds={};V.forEach(y=>kinds[y.kale]=(kinds[y.kale]||0)+1);console.log(kinds,V[0].ad,V[1].ad,V[2].ad);
ok(!V.some(y=>!y.kale),'hepsinin türü var');
const Y=V.find(y=>y.c==='bursa'&&y.kale==='konak');S.yerOlay={id:Y.id};S.aktif={tur:'yol',from:'bursa',to:'edirne',durdu:true};
const h=G.koyHTML();ok(h.includes('Atlı'),'konak ekranı');ok(h.includes('tp|'),'toplama düğmesi');
const H=G.kaleHavuz(Y);console.log('havuz',JSON.stringify(H.p));
const c0=G.orduSay();click({a:'yerSec',k:'tp|akinci_osm|3'});
const kk=Object.keys(H.p)[0];click({a:'yerSec',k:'tp|'+kk+'|5'});console.log('ordu',c0,'→',G.orduSay(),JSON.stringify(S.ordu));
ok(G.orduSay()>c0,'asker toplandı');
const g0=S.gun;click({a:'yerSec',k:'yardim'});ok(S.koyYardim[Y.id]===g0||S.koyYardim[Y.id]!=null,'görev');
// cap & iase
const cp=G.cap();S.beceri.iase=100;ok(G.cap()===cp+4,'iase cap +4');S.beceri.iase=0;
ok(G.SKILLS.some(s=>s.k==='iase'),'iase skill');
const n0=S.itibar;G.itibarEkle(100);console.log('nam +100 →',S.itibar-n0);ok(S.itibar-n0>=100,'nam kolay');
const n1=S.itibar;G.itibarEkle(-20);ok(S.itibar===n1,'nam düşmez');S.esirSecim={esir:3,kaynak:'x'};S.savas=null;const l0=S.lordIliski[S.sehir]||0;click({a:'esir',k:'idam'});ok(S.korku>=12,'idam korku '+S.korku);ok(S.itibar===n1,'idam nam etkilemez');
for(let i=0;i<8;i++)G.gunIsle();console.log('havuz 8 gün sonra',JSON.stringify(G.kaleHavuz(Y).p));
G.render();S.mod='dunya';G.render();ok(true,'render');
console.log('garnizon edirne',G.sehirGarnizon('edirne'),'istanbul',G.sehirGarnizon('istanbul'),'cap',G.cap());
console.log('TÜMÜ TAMAM');
