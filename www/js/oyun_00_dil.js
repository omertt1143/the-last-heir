/* The Last Heir — dil katmanı (window.__dil). EN BAŞTA yüklenir.
   Kod ve kayıtlar hep Türkçedir; başka dil seçiliyse yazı ekrana basılırken çevrilir. Türkçede bu dosya hiçbir şeye dokunmaz.
   Sözlük js/dil_en.js: {"Türkçe":"English"}. Anahtarda # sayıdır, {} değişen addır, '~ ad ekidir (İstanbul'da → '~).
   Çevrilmiş düğümün aslı n.__o'da durur; textContent/innerText/innerHTML okuyan oyun kodu yine Türkçesini görür. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__dil)return;
let k='tr';try{k=localStorage.getItem('tlh_dil')==='en'?'en':'tr';}catch(e){}
const D=window.__dil={k,sec(v){try{localStorage.setItem('tlh_dil',v==='en'?'en':'tr');}catch(e){}location.reload();},cevir:s=>s,eksik:null};
if(k==='tr'||typeof document==='undefined'||typeof Node==='undefined')return;
document.documentElement.lang='en';
/* İngilizce unvanlar uzundur ("Murad the bridge keeper"): sahnedeki ad kesilmez, iki satıra iner */
{const st=document.createElement('style');st.textContent='html[lang=en] body .tam68 .dust .dad2{white-space:normal!important;overflow:visible;font-size:21px!important}';(document.head||document.documentElement).appendChild(st);}
let TAM=null,KUC,KAL,ING;const OB=new Map();
const kac=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function kur(){const S=window.__DIL_EN;if(!S)return false;TAM=new Map();KUC=new Map();KAL=[];ING=new Set();
 for(const a in S){if(/\{\*?\}|'~/.test(a)){const T=[];
   KAL.push([new RegExp('^'+a.split(/(\{\*?\}|'~|#)/).map(p=>{if(p==="'~")return "['’]\\p{L}+";if(p==='{}'||p==='{*}'||p==='#'){T.push(p);return p==='#'?'([\\d.,]*\\d)':p==='{}'?'([^·›]+?)':p==='{}'?'([^·›]+?)':'(.+?)';}return kac(p);}).join('')+'$','u'),S[a],a.length,T]);}
  else{TAM.set(a,S[a]);ING.add(S[a]);const l=a.toLocaleLowerCase('tr');if(!KUC.has(l))KUC.set(l,S[a]);}}
 KAL.sort((x,y)=>y[2]-x[2]);return true;}
const SAY=/\d+(?:[.,]\d+)*/g;
const say=x=>/^\d{1,3}(\.\d{3})+$/.test(x)?x.replace(/\./g,','):x.replace(/^(\d+),(\d+)$/,'$1.$2');
const buyuk=(o,s)=>{const c=o[0];return c&&c!==c.toLocaleLowerCase('tr')?s[0].toUpperCase()+s.slice(1):s;};
function bir(s){let v=TAM.get(s);if(v!==undefined)return v;if(ING.has(s))return s;
 const N=s.match(SAY);if(N){const a=s.replace(SAY,'#');v=TAM.get(a);if(v===undefined){v=KUC.get(a.toLocaleLowerCase('tr'));if(v!==undefined)v=buyuk(a,v);}if(v!==undefined){let i=0;return v.replace(/#/g,()=>say(N[i++]||''));}}
 v=KUC.get(s.toLocaleLowerCase('tr'));return v===undefined?undefined:buyuk(s,v);}
const OZEL=/^[^\p{L}]*(\p{Lu}[\p{L}.'’-]*\s?((von|van|de|di|della|al)\s)?){1,4}$/u;
/* {} içine giren: sözlükte varsa çevrilir, büyük harfle başlayan kısa ad olduğu gibi kalır, yoksa kalıp tutmaz */
const ad=x=>{const y=bul(x,3);if(y!==undefined)return y;const m=/^(.+?)['’]\p{Ll}+$/u.exec(x);if(m)return ad(m[1]);return OZEL.test(x)?x:undefined;};
const liste=x=>x.split(/(\s*[(),]\s*)/).map((p,i)=>{if(i%2||!p)return p;const y=bul(p,3);if(y!==undefined)return y;const w=p.split(' ');for(let i=w.length-1;i>0;i--){const z=bir(w.slice(0,i).join(' '));if(z!==undefined)return z+' '+w.slice(i).join(' ');}return p;}).join('');
const AYR=[/(\s+[·•|›]\s+)/,/((?<=[.!?…]["”’)]?)(?<!(?:^|[^\p{L}\d])(?:[IVX]+|\d+)\.)\s+)/u,/((?<=\d\.)\s+(?=[\p{Lu}“]))/u,/((?<=:)\s+)/,/(;\s+)/,/(\s+[—–→/]\s+|,\s+)/,/(\s*[()]\s*)/];
function bul(s,d){d=d||0;let v=bir(s);if(v!==undefined)return v;const nk=/^([\s\S]*[^.!?…:])([.!?…:]+)$/.exec(s);if(nk){v=bir(nk[1]);if(v!==undefined)return v+nk[2];}
 const m=/^((?:ℹ|[^\p{L}\d])*)(.*?)([^\p{L}\d]*)$/su.exec(s);if(m&&(m[1]||m[3])&&m[2]){
  for(const [a,b,c] of [['',m[1]+m[2],m[3]],[m[1],m[2]+m[3],''],...(m[3].length>1?[...m[3]].map((_,i)=>[m[1],m[2]+m[3].slice(0,-1-i),m[3].slice(m[3].length-1-i)]):[]),[m[1],m[2],m[3]]]){v=bir(b);if(v!==undefined)return a+v+c;}}
 if(m&&!m[2])return s;
 const g=m?m[2]:s;if(/^[\d.,]+$/.test(g))return s.replace(SAY,say);
 if(s.length<900){const B=[[s,'','']];if(m&&(m[1]||m[3])){B.push([g,m[1],m[3]]);for(let i=m[3].length-1;i>0;i--)B.push([m[2]+m[3].slice(0,i),m[1],m[3].slice(i)]);if(m[1])B.push([m[2]+m[3],m[1],'']);}if(nk)B.push([nk[1],'',nk[2]]);
 for(const [r,en,,T] of KAL)for(const [b,o,e] of B){const q=r.exec(b);if(!q)continue;
  const K={'{}':[],'{*}':[],'#':[]};let ok=true;T.forEach((t,i)=>{const x=q[i+1],y=t==='#'?say(x):t==='{*}'?liste(x):ad(x);if(y===undefined)ok=false;K[t].push(y);});if(!ok)continue;
  return o+en.replace(/\{(\d)\}/g,(_,i)=>K['{}'][i-1]||'').replace(/\{\*?\}|#/g,t=>K[t].length?K[t].shift():'')+e;}}
 if(d<4)for(const r of AYR){const P=s.split(r);if(P.length<2)continue;let tam=true,cv=0;const C=P.map((p,i)=>{if(i%2||!p)return p;const c=bul(p,d+1);if(c===undefined){if((r===AYR[0]||r===AYR[3]&&i)&&OZEL.test(p))return p;tam=false;}else cv=1;return c;});if(tam&&cv)return C.join('');}
 /* yan yana eklenmiş iki yazı (lordun tepkisi + sözü): cümle sınırından ikiye ayrılır, iki yarısı da sözlükteyse çevrilir */
 if(!d&&s.length<900){const r=/(?<=[.!?…]["”’)]{0,2})\s+/gu;let q,n=0;while((q=r.exec(s))&&n++<14){const a=bul(s.slice(0,q.index),4);if(a===undefined)continue;const b=bul(s.slice(q.index+q[0].length),4);if(b!==undefined)return a+' '+b;}}
 return undefined;}
let cevir=function(t){if(!t)return t;if(!/\p{L}/u.test(t))return /\d\.\d{3}(?!\d)/.test(t)?t.replace(SAY,say):t;let c=OB.get(t);if(c!==undefined)return c;if(!TAM&&!kur())return t;
 const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(t),i=m[2].replace(/\s+/g,' '),v=bul(i);
 if(v===undefined&&D.eksik)D.eksik.set(i,(D.eksik.get(i)||0)+1);
 c=v===undefined?t:m[1]+v+m[3];if(OB.size>6000)OB.clear();OB.set(t,c);if(c!==t&&!TAM.has(c.trim()))OB.set(c,c);return c;};
/* «she|he»: karşı cinsten kişi (oyuncu erkekse ilki, kadınsa ikincisi) */
const CI=/«([^|»]*)\|([^»]*)»/g,cins=v=>v.indexOf('«')<0?v:v.replace(CI,(_,a,b)=>{let k=false;try{k=S.cins==='kadin';}catch(e){}return k?b:a;});
/* "1 days" → "1 day"; tek başına yazan "%85" → "85%" */
const TEK=/(?<![\d.,/+-])1 (day|week|month|year|hour|night|ship|soldier|cart|gun|hit|galley|galiot|galleon|barge|point|level|child|wound|prisoner|defender|step|turn|arrow|convoy)(?:s)\b/g,tek=v=>v.indexOf('1 ')<0?v:v.replace(TEK,'1 $1');
const cevirHam=cevir;cevir=t=>typeof t==='string'&&/^Sen: /.test(t)?'You: '+cevir(t.slice(5)):typeof t==='string'&&/^\s*%\d+\s*$/.test(t)?t.replace(/%(\d+)/,'$1%'):tek(cins(cevirHam(t)));
D.cevir=t=>cevir(t);
const NV=Object.getOwnPropertyDescriptor(CharacterData.prototype,'data');
const GEC=/^(STYLE|SCRIPT|TEXTAREA|NOSCRIPT)$/i;
function dugum(n){const t=NV.get.call(n);if(n.__c===t)return;const p=n.parentNode;if(p&&GEC.test(p.nodeName))return;const c=cevir(t);if(c!==t){n.__o=t;n.__c=c;NV.set.call(n,c);}else if(n.__c!==undefined){n.__o=n.__c=undefined;}}
const NIT=['aria-label','title','placeholder'];
const nit=e=>{for(const a of NIT){const v=e.getAttribute(a);if(v){const c=cevir(v);if(c!==v)e.setAttribute(a,c);}}};
function gez(k){if(!k)return;if(k.nodeType===3)return dugum(k);if(GEC.test(k.nodeName))return;if(k.nodeType===1)nit(k);
 const w=document.createTreeWalker(k,5);let n;while(n=w.nextNode())n.nodeType===3?dugum(n):n.attributes.length&&nit(n);}
D.gez=gez;
/* okuyana Türkçesi verilir */
const cev=k=>{const L=[];if(k.nodeType===3){if(k.__c!==undefined&&NV.get.call(k)===k.__c)L.push(k);return L;}const w=document.createTreeWalker(k,4);let n;while(n=w.nextNode())if(n.__c!==undefined&&NV.get.call(n)===n.__c)L.push(n);return L;};
const asil=(k,al)=>{const L=cev(k);if(!L.length)return al();L.forEach(n=>NV.set.call(n,n.__o));try{return al();}finally{L.forEach(n=>NV.set.call(n,n.__c));}};
function sar(P,a){const d=Object.getOwnPropertyDescriptor(P,a);if(!d||!d.set)return;
 Object.defineProperty(P,a,{configurable:true,enumerable:d.enumerable,get(){return this.nodeType===9?d.get.call(this):asil(this,()=>d.get.call(this));},set(v){d.set.call(this,v);if(this.nodeType!==8)gez(this);}});}
sar(Node.prototype,'textContent');sar(HTMLElement.prototype,'innerText');sar(Element.prototype,'innerHTML');if(window.ShadowRoot)sar(ShadowRoot.prototype,'innerHTML');
const iah=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(y,h){iah.call(this,y,h);gez(/^(before|after)(begin|end)$/i.test(y)&&!/^(beforeend|afterbegin)$/i.test(y)?this.parentNode||this:this);};
/* tuval: harita adları, savaş yazıları */
[window.CanvasRenderingContext2D].forEach(C=>{if(!C)return;['fillText','strokeText','measureText'].forEach(a=>{const f=C.prototype[a];C.prototype[a]=function(t,...r){return f.call(this,typeof t==='string'?cevir(t):t,...r);};});});
new MutationObserver(M=>{for(const m of M){if(m.type==='characterData')dugum(m.target);else for(const n of m.addedNodes)gez(n);}}).observe(document.documentElement,{childList:true,characterData:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>gez(document.body));
})();
