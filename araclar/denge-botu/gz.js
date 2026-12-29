/* Gizli işler (oyun_56-59) için başsız oynatma çatısı: oyunun kendi kur/adim/bas/surukle/birak/dugme işlevleri, çizim yok.
   oyna(k,L,politika,{dt,sure}) → {zafer,para,taban,t,oran,m} */
'use strict';
const {O,yeniOyun}=require('./ortak.js');
function hazir(toh){const S=yeniOyun(toh||1);const GZ=O.oy('window.__gz52');if(!GZ)throw new Error('gz52 yok (BODY=1?)');return {S,GZ};}
function oyna(GZ,k,L,pol,o2={}){const i=GZ.IS.find(x=>x.k===k);const carp=[1,1.3,1.6,1.9,2.2][L-1];
 const o={k,L,kc:0,t:0,para:0,taban:Math.round(i.para*carp),pr:[],yz:[],tk:o2.tk||[],W:o2.W||400,H:o2.H||720,ust:1,bitti:0};const G=GZ.OY[k];G.kur(o);G.boyut&&G.boyut(o);
 const dt=o2.dt||1/30,sure=o2.sure||600;let st={};
 while(o.t<sure){if(!o.bitti){o.t+=dt;G.adim(o,dt);if(!o.bitti)pol(o,G,dt,st);}else{o.bitti-=dt;if(o.bitti<=0)break;}}
 const net=o.zafer&&o.para>0?Math.round(o.para):-(o.kayip!=null?o.kayip:Math.round(o.taban*.08));
 return {zafer:!!o.zafer,net,para:Math.round(o.para||0),taban:o.taban,t:+o.t.toFixed(1),oran:o.oran,m:(o.m||'').slice(0,90),zaman:o.t>=sure};}
module.exports={hazir,oyna};
