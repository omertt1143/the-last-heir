'use strict';
const {O}=require('./ortak.js');const {hazir,oyna}=require('./gz.js');const {GZ}=hazir(1);
const yer=(o,l)=>[o.W/2+(l-1)*o.W*.31,o.H-54];
const koy=(o,G,tip,l)=>{if(o.sc!==tip)G.dugme(o,tip);const B={bicak:2,kalkan:3,ok:3}[tip];if(o.en<B)return false;const p=yer(o,l);G.bas(o,p[0],p[1]);return true;};
const P={
 bos:()=>{},
 kalkanOrta:(o,G)=>{koy(o,G,'kalkan',1);},
 kalkanSira:(o,G,dt,s)=>{s.l=s.l||0;if(koy(o,G,'kalkan',s.l))s.l=(s.l+1)%3;},
 bicakSira:(o,G,dt,s)=>{s.l=s.l||0;if(koy(o,G,'bicak',s.l))s.l=(s.l+1)%3;},
 barutKalkan:(o,G)=>{if(o.guc>=100)G.dugme(o,'guc');koy(o,G,'kalkan',1);},
 karsi:(o,G,dt,s)=>{if(o.guc>=100)G.dugme(o,'guc');/* her yolda en öndeki düşmana karşı birim; boş yolda kalkan */
  const E=o.u.filter(u=>!u.d&&u.can>0);let en=null;for(const u of E)if(!en||u.y>en.y)en=u;if(!en){if(o.en>=9)koy(o,G,'kalkan',(s.l=((s.l||0)+1)%3));return;}
  const t=en.tip==='e3'?'bicak':en.tip==='e1'?'kalkan':en.tip==='reis'?'kalkan':'bicak';koy(o,G,t,en.tip==='reis'?1:en.l);}};
const r={};for(const L of [1,3,5])for(const p in P){const a=[];for(let i=0;i<12;i++)a.push(oyna(GZ,'baskin',L,P[p],{sure:400}));r[L+' '+p]={kaz:a.filter(x=>x.zafer).length+'/12',sure:Math.round(a.reduce((s,x)=>s+x.t,0)/12),para:Math.round(a.reduce((s,x)=>s+x.para,0)/12),zt:a.filter(x=>x.zaman).length};}
O.yaz(JSON.stringify(r,null,0).replace(/\},/g,'},\n'));
