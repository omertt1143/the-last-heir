/* Oyunu tarayıcı olmadan, jsdom ve sanal saatle çalıştırır (jsdom depoda yok: ayrı klasöre kurulur, NODE_PATH ile verilir). require('./jsdom_oyun.js')(KÖK,tohum) → {run(kod),adv(ms),err}. Harita çizimi (WebGL) yoktur. */
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
module.exports=function(KOK,seed){
 let html=fs.readFileSync(KOK+'/index.html','utf8');
 const srcs=[...html.matchAll(/<script[^>]*src="(js\/[^"?]+)/g)].map(m=>m[1]);
 html=html.replace(/<script[\s\S]*?<\/script>/g,'');
 const err={};const vc=new VirtualConsole();['error','jsdomError'].forEach(k=>vc.on(k,(...a)=>{const s=String(a.map(x=>x&&x.message||x).join(' ')).slice(0,140);if(/Not implemented|Could not load/.test(s))return;err[s]=(err[s]||0)+1;}));
 const d=new JSDOM(html,{url:'http://localhost/index.html#hikaye',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});const w=d.window;
 let now=1.8e12,sid=1;const T=new Map();
 const add=(f,ms,iv)=>{const id=sid++;T.set(id,{f,t:now+Math.max(1,ms||0),iv:iv?Math.max(1,ms||0):0});return id;};
 w.__clk={setTimeout:(f,ms,...a)=>add(()=>f(...a),ms,0),setInterval:(f,ms,...a)=>add(()=>f(...a),ms,1),clear:id=>{T.delete(id);},now:()=>now};
 const adv=ms=>{const son=now+ms;for(;;){let en=null,ek=0;for(const [k,v] of T)if(v.t<=son&&(!en||v.t<en.t)){en=v;ek=k;}if(!en)break;now=en.t;if(en.iv)en.t=now+en.iv;else T.delete(ek);try{en.f();}catch(e){const s='T '+String(e&&e.message).slice(0,140);err[s]=(err[s]||0)+1;}}now=son;};
 let sd=seed*2654435761>>>0;w.__rnd=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
 const vmctx=d.getInternalVMContext(),vm=require('vm'),run=(c,f)=>vm.runInContext(c,vmctx,{filename:f||'x'});
 run(`window.setTimeout=__clk.setTimeout;window.setInterval=__clk.setInterval;window.clearTimeout=window.clearInterval=__clk.clear;Date.now=__clk.now;Math.random=__rnd;window.requestAnimationFrame=f=>setTimeout(()=>f(Date.now()),50);window.cancelAnimationFrame=clearTimeout;window.scrollTo=()=>{};window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});window.IntersectionObserver=window.ResizeObserver=function(){return {observe(){},disconnect(){},unobserve(){}}};HTMLCanvasElement.prototype.getContext=()=>null;HTMLMediaElement.prototype.play=()=>Promise.resolve();HTMLMediaElement.prototype.pause=()=>{};document.elementFromPoint=()=>null;window.fetch=()=>new Promise(()=>{});Element.prototype.scrollIntoView=()=>{};Element.prototype.animate=()=>({finished:Promise.resolve(),cancel(){}});`);
 for(const s of srcs)try{run(fs.readFileSync(KOK+'/'+s,'utf8'),s);}catch(e){err['YUKLE '+s+' '+e.message]=1;}
 try{w.document.dispatchEvent(new w.Event('DOMContentLoaded'));w.dispatchEvent(new w.Event('load'));}catch(e){}
 return {w,run,adv,err,get now(){return now;}};};
