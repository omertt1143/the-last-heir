/* Denge botu ortamı: oyunu Node'da tarayıcı yokken açar.
   sim196'nın sahte DOM'u temel alındı; fark: sanal saat. setTimeout kuyruğa girer, saat ilerletilince çalışır,
   Date.now ve performance.now sanal saati okur. Böylece düello gibi zamanlamalı ekranlar gerçekten oynanabilir.
   Yalnız araç; oyuna girmez (yayin.py bu klasörü kopyalamaz). */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');
const KOK=process.env.KOK||path.join(__dirname,'..','..');

/* ---- tohumlu rastgele (oyunun kendi Math.random'ı da buna bağlanır; aynı tohum aynı oyun) ---- */
function tohumla(n){let sd=(n+1)*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}

/* ---- sanal saat ---- */
let CLK=1_800_000_000_000;const Q=[];let QID=1;
const _DateNow=Date.now;Date.now=()=>CLK;
global.performance={now:()=>CLK-1_800_000_000_000};
global.setTimeout=(f,ms)=>{if(typeof f!=="function"||(+ms||0)>60000)return 0;if(Q.length>400)Q.splice(0,Q.length-400);const id=QID++;Q.push({id,t:CLK+Math.max(0,+ms||0),f});return id;};
global.clearTimeout=id=>{const i=Q.findIndex(x=>x.id===id);if(i>=0)Q.splice(i,1);};
global.setInterval=()=>0;global.clearInterval=()=>{};global.requestAnimationFrame=()=>0;global.cancelAnimationFrame=()=>{};
const HATA={};function hataYaz(k,e){const m=k+' → '+String(e&&e.message||e).slice(0,100);HATA[m]=(HATA[m]||0)+1;}
function ilerle(ms){const son=CLK+ms;let n=0;while(n++<5000){Q.sort((a,b)=>a.t-b.t||a.id-b.id);const x=Q[0];if(!x||x.t>son)break;Q.shift();CLK=Math.max(CLK,x.t);try{x.f();}catch(e){hataYaz('zamanlayıcı',e);}}CLK=son;}
/* uzun bekleyen döngüsel zamanlayıcıları at (müzik, ses, kayıt): düello dışında sanal saat ilerlemez */
function kuyrukTemizle(){Q.length=0;}

/* ---- sahte DOM (sim196'dan) ---- */
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},appendChild(x){return x},removeChild(x){return x},remove(){},parentNode:{removeChild(){},insertBefore(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},value:''});}
const DIN={};
function esles(d,sel){return sel.split(',').some(p=>{p=p.trim().replace(/^button(?=\[)/,'');if(!p||p.replace(/\[data-[a-z0-9]+(="[^"]*")?\]/g,''))return false;return [...p.matchAll(/\[data-([a-z0-9]+)(?:="([^"]*)")?\]/g)].every(m=>d[m[1]]!=null&&(m[2]==null||String(d[m[1]])===m[2]));});}
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),querySelectorAll:()=>[],getElementById:()=>null,addEventListener:(t,f,o)=>{const yk=o===true||!!(o&&o.capture);(DIN[t]=DIN[t]||[]).push({f,yk});}};
const yut=()=>{const h={style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},children:[],innerHTML:'',textContent:'',querySelectorAll:()=>[],querySelector:()=>null,closest:()=>null,getAttribute:()=>null,getBoundingClientRect:()=>({left:0,top:0,right:0,bottom:0,width:0,height:0}),getContext:()=>null};
 return new Proxy(function(){},{get:(t,k)=>k in h?h[k]:typeof k==='symbol'?undefined:()=>undefined,set:(t,k,v)=>{h[k]=v;return true;},has:()=>true});};
document.createElement=yut;document.documentElement.classList={add(){},remove(){},toggle(){},contains(){return false}};document.getElementsByClassName=document.getElementsByTagName=()=>[];document.createElementNS=yut;document.head=yut();document.removeEventListener=()=>{};
if(process.env.BODY){document.body=yut();
 /* köy dosyası için: ky_ ile başlayan öğeler ve tuval her çağrıya kendini döndüren boş bir nesnedir */
 const bos=()=>{const f=function(){return P;};const P=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?(()=>0):k==='length'?0:k==='then'?undefined:P,set:()=>true,apply:()=>P,has:()=>true});return P;};
 const _ce=document.createElement;document.createElement=t=>{const e=_ce?_ce.call(document,t):null;if(String(t).toLowerCase()==='canvas'){const P=bos();return P;}return e;};
 const KY={};const _gb=document.getElementById;document.getElementById=id=>/^ky_/.test(String(id))?(KY[id]=KY[id]||bos()):_gb(id);}
global.Image=function(){return yut();};global.Audio=function(){return yut();};global.addEventListener=()=>{};global.MutationObserver=global.ResizeObserver=function(){return {observe(){},disconnect(){}};};
global.window=global;global.scrollTo=()=>{};global.matchMedia=()=>({matches:false,addEventListener(){}});
const DEPO={};global.localStorage={getItem:k=>k in DEPO?DEPO[k]:null,setItem(k,v){DEPO[k]=String(v);},removeItem(k){delete DEPO[k];}};
const CERR={};console.error=(...a)=>{const k=String(a.map(x=>x&&x.message?x.message:x).join(' ')).slice(0,110);if(/^gl29|rk147|^h151/.test(k))return;CERR[k]=(CERR[k]||0)+1;};
const _log=console.log;console.warn=()=>{};console.log=()=>{};
const yaz=(...a)=>process.stdout.write(a.join(' ')+'\n');

function yukle(tohum){
 tohumla(tohum);
 const js=[...fs.readFileSync(KOK+'/index.html','utf8').matchAll(/<script[^>]*src="(js\/[^"?]+)/g)].map(m=>[m[1],fs.readFileSync(KOK+'/'+m[1],'utf8')]);
 /* AV97=1: haritadaki kovalamaca (oyun_97) tarayıcıdaymış gibi yüklenir (process gizli, document.body var); 100 ms döngüsü çalışmaz, bot adımları elle sürer */
 const DB=process.env.AV97?Object.assign(Object.create(document),{body:yut(),elementFromPoint:()=>null}):null;
 js.forEach(([ad,k])=>{try{if(DB&&/oyun_97_av\.js$/.test(ad)){global.__DB97=DB;k='(function(process,document){'+k+'\n})(undefined,globalThis.__DB97);';}vm.runInThisContext(k,{filename:ad});}catch(e){hataYaz('yükle '+ad,e);}});
 kuyrukTemizle();
}
const oy=c=>vm.runInThisContext(c);  /* oyunun genel kapsamından değer oku/çağır */

/* ---- düğmeler: çizilen HTML'den data-* okunur, tıklama oyunun kendi dinleyicisinden geçer ---- */
function attrs(s){const o={};s.replace(/data-([a-z0-9]+)="([^"]*)"/g,(m,k,v)=>{o[k]=v.replace(/&quot;/g,'"').replace(/&amp;/g,'&');return m;});return o;}
function dugmeler(){const h=el('#app').innerHTML||'';const L=[];const re=/<(button|div|span|a|g|rect|circle|path|text|li|p|b)\b([^>]*\bdata-[abcy]="[^>]*)>([\s\S]{0,400}?)<\/\1>|<(button|div|g|rect|circle|path)\b([^>]*\bdata-[abcy]="[^>]*)\/?>/g;let m;
 while((m=re.exec(h))){const at=m[2]||m[5]||'';const d=attrs(at);if(!d.a&&!d.b&&!d.c&&!d.y)continue;const dis=/\sdisabled(\s|=|$|>)/.test(at+' ');const txt=(m[3]||'').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();L.push({d,dis,txt});}
 return L;}
function tikla(d,txt){const ds={};for(const k in d)ds[k]=String(d[k]);
 const node={dataset:ds,disabled:false,textContent:txt||'',classList:{contains:()=>false,add(){},remove(){}},getAttribute:x=>ds[x.replace('data-','')]||null,closest(){return null}};
 let dur=false;const e={target:{closest:sel=>esles(ds,sel)?node:null,dataset:ds,classList:node.classList,getAttribute:node.getAttribute,querySelector:()=>null},stopPropagation(){dur=true;},stopImmediatePropagation(){dur=true;},preventDefault(){}};
 try{const L=DIN.click||[];for(const yk of [true,false])for(const x of L){if(x.yk!==yk)continue;x.f(e);if(dur)return;}}catch(er){hataYaz('tıkla '+JSON.stringify(d).slice(0,60),er);}}
function cizer(){try{oy('render()');}catch(e){hataYaz('render',e);}}
function bas(b){tikla(b.d,b.txt);}

module.exports={gercek:()=>_DateNow.call(Date),yukle,oy,tikla,bas,dugmeler,cizer,ilerle,kuyrukTemizle,HATA,CERR,yaz,el,saat:()=>CLK,Q};
