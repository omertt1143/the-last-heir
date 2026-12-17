const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,karsilasma,karakterHTML,duelloBaslat,silahsiz,vurusGerek,silahAd}');
const G=global.__;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
click({a:'yeni'});G.S.ad='T';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});
const S=G.S;ok(S.donanim.silah&&S.donanim.silah.t==='sopa','başta tahta kılıç: '+G.silahAd(S.donanim.silah));
ok(G.karakterHTML().includes('Husumet'),'karakter korku/husumet');
G.duelloBaslat({tip:'reis',ad:'K',hasar:12,sure:3.5,ek:0,sayi:10});console.log('sopalı vuruş',S.duello.gerek);S.duello=null;
const w=S.donanim.silah;S.donanim.silah=null;G.duelloBaslat({tip:'reis',ad:'K',hasar:12,sure:3.5,ek:0,sayi:10});console.log('silahsız vuruş',S.duello.gerek);S.duello=null;S.donanim.silah=w;
S.husumet=60;S.aktif={tur:'yol',from:'bursa',to:'edirne'};let n=0;for(let i=0;i<50;i++){S.enc=null;G.karsilasma();if(S.misillemeSavas)n++;}ok(n>3,'intikam pusuları '+n+'/50');
console.log('TÜMÜ TAMAM');
