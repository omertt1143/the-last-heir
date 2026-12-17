const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},savasBaslat,savasTamHTML,krlTik,karakterHTML,mulkler,get K(){return KITAPLAR},get E(){return CITY_EK}}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;ok(G.K.anabasis&&G.K.retorik,'yeni kitaplar');
S.para=9000;S.asker={...S.asker};
G.savasBaslat({ad:'Test',sayi:400});
let h=G.savasTamHTML();ok(h.includes('Savaş düzenleri')&&h.includes('🔒'),'kilitli düzenler görünür');
S.okunan=['vegetius','makyavel'];h=G.savasTamHTML();ok(h.includes('data-k="f_testudo"')&&h.includes('data-k="f_kalkanOkcu"'),'açılan düzen');
const d0=S.savas.dusman.sayi,t0=S.savas.tur;
G.krlTik('krl',{dataset:{t:'kt145',k:'f_testudo'}});ok(S.savas.tur>t0||S.savas.bitti||S.hikayeKart||S.son,'düzen uygulandı '+(S.savas&&S.savas.dusman.sayi));
console.log(G.karakterHTML().includes('Bilgi ve savaş düzenleri')?'karakter OK':'karakter YOK');
/* oyalama */
S.savas=null;S.sf143=S.sf143||{vas:{}};S.sf143.vas={};
const ids=Object.keys(require('vm')?{}:{});
console.log('oyala butonu (vassalsız):',(G.savaşTest=0,(G.savasBaslat({ad:'B',sayi:400}),G.savasTamHTML().includes('Oyala'))));
console.log('TÜMÜ TAMAM');
{const cs=Object.keys(S.mulk||{});
const E=G.E;const c1=Object.keys(E)[0],c2=Object.keys(E)[1];
S.sf143.vas={[c1]:{gun:0,sad:70},[c2]:{gun:0,sad:70}};
S.mulk={[c1]:{},};S.sahip=S.sahip||{};S.sahip[c1]='oyuncu';
S.savas=null;G.savasBaslat({ad:'B',sayi:400});let h=G.savasTamHTML();
console.log('mulkler',G.mulkler().length,'oyala butonu:',h.includes('Oyala ve destek'));
if(h.includes('Oyala ve destek')){G.krlTik('krl',{dataset:{t:'kt145',k:'oyala'}});ok(S.savas.oy,'oyala başladı, kalan '+S.savas.oy.kalan);
const a0=S.asker.sayi,d0=S.savas.dusman.sayi;
while(S.savas.oy){G.krlTik('krl',{dataset:{t:'kt145',k:'baskin'}});}
ok(S.savas.destek144,'destek geldi; asker '+a0+'→'+S.asker.sayi+' düşman '+d0+'→'+S.savas.dusman.sayi);
ok(G.savasTamHTML().length>100,'html');}}
