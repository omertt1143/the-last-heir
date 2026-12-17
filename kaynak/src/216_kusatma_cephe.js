/* ================= ADIM 216: KUŞATMA — KALE KARŞIMDA (cephe görünümü) =================
   Kale tam karşında, sen mancınığın arkasındasın. Kalenin kalıcı durumu K.c216:
     duvar[4] (sur bölümleri can), kapi (can), kule[2], okcu[10] (burçtaki okçular, yaşıyor mu).
   · Ana kuşatma ekranı da bu cepheyi çizer (hasarlar, gedikler, kırık kapı, yangın, okçular).
   · 🎯 Nişan al: parmağınla nişangâhı sürükle, AT. Burca isabet okçuları öldürür; kapıya isabet kapının canını düşürür,
     sıfırda kapı kırılır; sura isabet çatlatır, 💥 humbara gedik açar. Rüzgâr ve isabet sapması (mühendislik) var. Günde 3 atış.
   · Koçbaşı, mancınık, top gibi eski işler de cepheyi yıkar (K.sur düştükçe cephe hasar alır). */
(function(){
if(typeof window==='undefined'||window.__kc216)return;window.__kc216=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const muh=()=>{try{return muhEf();}catch(e){return 0;}};
const MOT=K=>{K.motor214=K.motor214||{};return K.motor214;};
/* ---------- durum ---------- */
let DX=[[72,112],[112,150],[210,248],[248,288]];/* sur bölümleri x aralığı (360 genişlik) */
let OKX=[80,94,108,122,136,224,238,252,266,280];
const GM0={YT:88,YB:176,kx:166,kw:28,ky:128,kTop:112,tow:[[22,72],[288,338]],resim:null};let GM=GM0;
/* gerçek kale resimleri (kart/kusatma/kaleler.webp) ve ölçüleri: x genişliğe, y yüksekliğe oran */
const ATLAS={"kale": {"osm": [0, 0, 900, 600], "osm2": [900, 0, 900, 600], "avr": [0, 600, 900, 600], "dog": [900, 600, 900, 600], "rus": [0, 1200, 900, 600], "ita": [900, 1200, 900, 600], "dag": [0, 1800, 900, 600]}, "parca": {"mancinik": [0, 0, 321, 420], "mancinik_ates": [323, 0, 420, 368], "koc": [0, 422, 420, 252], "top": [422, 422, 400, 197], "top_ates": [0, 676, 420, 209], "cadir": [422, 676, 260, 217], "cadir2": [684, 676, 300, 206], "okcu": [0, 895, 160, 160], "gedik": [162, 895, 300, 254], "kapi_kirik": [464, 895, 172, 240], "kule": [638, 895, 125, 260], "yeniceri": [765, 895, 132, 200]}};
const KAL={osm:{g:[.461,.539],gt:.56,b:.75,wt:.43,L:[.15,.35],R:[.645,.84]},osm2:{g:[.465,.533],gt:.58,b:.745,wt:.46,L:[.19,.35],R:[.647,.817]},avr:{g:[.465,.535],gt:.58,b:.73,wt:.45,L:[.18,.364],R:[.633,.837]},
 dog:{g:[.463,.535],gt:.57,b:.75,wt:.35,L:[.196,.393],R:[.605,.80]},rus:{g:[.463,.537],gt:.58,b:.79,wt:.47,L:[.196,.357],R:[.637,.837]},ita:{g:[.46,.535],gt:.53,b:.75,wt:.40,L:[.2,.369],R:[.629,.825]},dag:{g:[.46,.533],gt:.61,b:.79,wt:.45,L:[.16,.357],R:[.637,.837]}};
const ATLAS2={"mancinik_on": [0, 0, 207, 300], "mancinik_on_bos": [209, 0, 193, 300], "duvar_catlak": [404, 0, 260, 137], "duvar_gedik": [666, 0, 260, 143], "kule_hasar": [0, 302, 220, 145], "kapi_yikik": [222, 302, 240, 139], "def_okcu": [464, 302, 92, 110], "def_arbalet": [558, 302, 110, 110], "def_agir": [670, 302, 93, 110], "def_tas": [765, 302, 100, 110], "def_tufek": [867, 302, 98, 110], "koc_osm": [0, 449, 260, 161], "koc_avr": [262, 449, 260, 160], "koc_dog": [524, 449, 260, 158], "koc_agir": [0, 612, 260, 149], "merdiven": [262, 612, 46, 180]};
let KALE_IMG=null,PARCA_IMG=null;const PARCA={};
(function(){if(typeof Image==='undefined')return;const a=new Image();a.onload=()=>{KALE_IMG=a;};a.src='kart/kusatma/kaleler.webp';const b=new Image();b.onload=()=>{PARCA_IMG=b;try{for(const k in ATLAS.parca){const [x,y,w,h]=ATLAS.parca[k];const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,x,y,w,h,0,0,w,h);PARCA[k]=c;}}catch(e){}};b.src='kart/kusatma/parcalar.webp';const c2=new Image();c2.onload=()=>{try{for(const k in ATLAS2){const [x,y,w,h]=ATLAS2[k];const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(c2,x,y,w,h,0,0,w,h);PARCA[k]=c;}}catch(e){}};c2.src='kart/kusatma/parcalar2.webp';})();
function kulOf(K){try{return CITY_EK[K.sehir].kul;}catch(e){return 'osm';}}
function kocAd(){const K=typeof S!=='undefined'&&S&&S.kusatma;let kul='osm';try{kul=S.civ&&S.civ.k||kul;}catch(e){}const m={osm:'koc_osm',ven:'koc_avr',alm:'koc_avr',ita:'koc_avr',mos:'koc_agir',kir:'koc_dog',saf:'koc_dog'};return PARCA[m[kul]||'koc_osm']?m[kul]||'koc_osm':'koc';}
window.__kusParca=k=>{if(k==='koc')k=kocAd();return PARCA[k]||null;};
function kaleKey(K){let k='osm';try{const c=K.sehir,kul=CITY_EK[c].kul;let h=0;for(const ch of String(c))h=(h*31+ch.charCodeAt(0))%997;
 k=kul==='osm'?(h%2?'osm2':'osm'):kul==='ven'||kul==='ita'?'ita':kul==='mos'?'rus':kul==='kir'||kul==='saf'?'dog':'avr';if((kul==='alm'||kul==='ven'||kul==='osm')&&h%5===0)k='dag';}catch(e){}return k;}
function geoUygula(K){if(!KALE_IMG){GM=GM0;DX=[[72,112],[112,150],[210,248],[248,288]];OKX=[80,94,108,122,136,224,238,252,266,280];return;}
 const k=kaleKey(K),q=KAL[k],W=360,H=240,X=v=>v*W,Y=v=>v*H;const [la,lb]=q.L,[ra,rb]=q.R,lm=(la+lb)/2,rm=(ra+rb)/2;
 DX=[[X(la),X(lm)],[X(lm),X(lb)],[X(ra),X(rm)],[X(rm),X(rb)]];OKX=[0,1,2,3,4].map(i=>X(la+(lb-la)*(i+.5)/5)).concat([0,1,2,3,4].map(i=>X(ra+(rb-ra)*(i+.5)/5)));
 GM={YT:Y(q.wt),YB:Y(q.b),kx:X(q.g[0]),kw:X(q.g[1]-q.g[0]),ky:Y(q.gt)+X(q.g[1]-q.g[0])/2,kTop:Y(q.gt),tow:[[X(la)-40,X(la)],[X(rb),X(rb)+40]],resim:ATLAS.kale[k]};}
function C(K){if(!K.c216){const s=cl(K.sur,0,100);K.c216={duvar:[s,s,s,s],kapi:s,kule:[100,100],okcu:OKX.map(()=>true),sur0:s};}return K.c216;}
function hesapSur(c){return Math.round((c.duvar.reduce((a,b)=>a+b,0)/4)*.65+c.kapi*.35);}
/* dışarıdan K.sur düştüyse cepheye yay */
function esitle(K){const c=C(K);const h=hesapSur(c);if(K.sur<h-1){let fark=(h-K.sur);for(let n=0;n<40&&fark>0.5;n++){const i=rr(0,4);if(i===4){if(c.kapi>0){const d=Math.min(c.kapi,fark/.35*.4);c.kapi-=d;fark-=d*.35;}}else if(c.duvar[i]>0){const d=Math.min(c.duvar[i],fark/.65*4*.3);c.duvar[i]-=d;fark-=d*.65/4;}}}
 else if(K.sur>h+1){/* tamir: kale onarıldı */const k=(K.sur-h);c.duvar=c.duvar.map(v=>cl(v+k*.8,0,100));c.kapi=cl(c.kapi+k*.6,0,100);}
 K.sur=hesapSur(c);}
/* ---------- ÇİZİM ---------- */
const IMG={};function img(ad){if(IMG[ad]!==undefined)return IMG[ad];IMG[ad]=null;const i=new Image();i.onload=()=>{IMG[ad]=i;};i.onerror=()=>{IMG[ad]=false;};i.src='kart/kusatma/'+ad;return null;}
function renk(c){try{const k=sahipOf(c);return k==='oyuncu'?'#e8c25a':(KUL_RENK[k]||'#b33');}catch(e){return '#b33';}}
function tas(ctx,x,y,w,h,ton){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,ton?'#cbb894':'#c2ae8a');g.addColorStop(1,ton?'#8e7a58':'#86724f');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
 ctx.strokeStyle='rgba(70,55,35,.45)';ctx.lineWidth=.5;for(let yy=y+7;yy<y+h;yy+=7){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.stroke();const o=((yy/7)%2)*7;for(let xx=x+o;xx<x+w;xx+=14){ctx.beginPath();ctx.moveTo(xx,yy-7);ctx.lineTo(xx,yy);ctx.stroke();}}
 ctx.strokeStyle='#4a3a24';ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);}
function cephe(ctx,K,t,opt){opt=opt||{};geoUygula(K);const c=C(K),W=360,H=240,YT=GM.YT,YB=GM.YB,rk=renk(K.sehir);
 /* gök ve uzak tepeler */const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1a2e');g.addColorStop(.5,'#8a4a2a');g.addColorStop(.75,'#d88a3a');g.addColorStop(1,'#d88a3a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(246,210,138,.5)';ctx.beginPath();ctx.arc(300,40,14,0,7);ctx.fill();
 ctx.fillStyle='#4a3238';ctx.beginPath();ctx.moveTo(0,130);for(let x=0;x<=W;x+=20)ctx.lineTo(x,118+Math.sin(x*.05)*8+Math.cos(x*.13)*5);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 if(GM.resim){const [sx,sy,sw,sh]=GM.resim;ctx.drawImage(KALE_IMG,sx,sy,sw,sh,0,0,W,H);}
 else{/* şehir silueti arkada */ctx.fillStyle='#3a2a2a';for(let i=0;i<12;i++){const x=78+i*18,h=14+((i*37)%24);ctx.fillRect(x,YT-h-4,14,h+4);if(i%4===1){ctx.beginPath();ctx.arc(x+7,YT-h-4,9,Math.PI,0);ctx.fill();ctx.fillRect(x+13,YT-h-26,2.5,24);}}
  /* sur bölümleri */DX.forEach(([a,b],i)=>{tas(ctx,a,YT,b-a,YB-YT,i%2);});
  /* mazgallar */for(let x=72;x<288;x+=9){const sec=DX.findIndex(([a,b])=>x>=a&&x<b);const hp=sec<0?c.kapi:c.duvar[sec];if(hp>40||((x*7)%10)<hp/10){ctx.fillStyle='#c2ae8a';ctx.fillRect(x,YT-7,6,7);ctx.strokeStyle='#4a3a24';ctx.lineWidth=.6;ctx.strokeRect(x,YT-7,6,7);}}
  /* kuleler */[[22,72],[288,338]].forEach(([a,b],i)=>{const yk=YT-34+(c.kule[i]<30?16:0);tas(ctx,a,yk,b-a,YB-yk,1);for(let x=a;x<b;x+=10){ctx.fillStyle='#cbb894';ctx.fillRect(x+1,yk-8,7,8);}
   ctx.fillStyle='#1a1006';ctx.fillRect(a+20,yk+20,8,14);if(c.kule[i]>=30){ctx.strokeStyle='#2a1a0a';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(a+25,yk-8);ctx.lineTo(a+25,yk-30);ctx.stroke();
    const dal=Math.sin(t*3+i)*2;ctx.fillStyle=rk;ctx.beginPath();ctx.moveTo(a+25,yk-30);ctx.lineTo(a+42,yk-28+dal);ctx.lineTo(a+38,yk-24+dal*.6);ctx.lineTo(a+42,yk-20+dal);ctx.lineTo(a+25,yk-20);ctx.fill();}});
  /* kapı kulesi */tas(ctx,150,YT-22,60,YB-YT+22,0);for(let x=150;x<210;x+=10){ctx.fillStyle='#c2ae8a';ctx.fillRect(x+1,YT-30,7,8);}}
 /* kapı */const kx=GM.kx,kw=GM.kw,ky=GM.ky;if(GM.resim){kapiResim(ctx,c,kx,kw,GM.kTop,YB,t);}else{ctx.fillStyle='#120804';ctx.beginPath();ctx.moveTo(kx,YB);ctx.lineTo(kx,ky);ctx.arc(kx+kw/2,ky,kw/2,Math.PI,0);ctx.lineTo(kx+kw,YB);ctx.fill();
 if(c.kapi>0){ctx.save();ctx.beginPath();ctx.moveTo(kx+1,YB);ctx.lineTo(kx+1,ky);ctx.arc(kx+kw/2,ky,kw/2-1,Math.PI,0);ctx.lineTo(kx+kw-1,YB);ctx.clip();
  const kir=1-c.kapi/100;ctx.fillStyle='#5a3418';ctx.fillRect(kx,ky-kw/2,kw,YB-ky+kw/2);ctx.strokeStyle='#2a1808';ctx.lineWidth=1;for(let x=kx+4;x<kx+kw;x+=5){ctx.beginPath();ctx.moveTo(x,ky-kw/2);ctx.lineTo(x,YB);ctx.stroke();}
  ctx.fillStyle='#777';ctx.fillRect(kx,ky+6,kw,2.5);ctx.fillRect(kx,ky+28,kw,2.5);
  if(kir>.3){ctx.fillStyle='#120804';ctx.beginPath();ctx.moveTo(kx+8,ky+10);ctx.lineTo(kx+16,ky+22);ctx.lineTo(kx+10,ky+34);ctx.lineTo(kx+5,ky+20);ctx.fill();}
  if(kir>.65){ctx.beginPath();ctx.moveTo(kx+18,ky+30);ctx.lineTo(kx+26,ky+38);ctx.lineTo(kx+20,YB);ctx.lineTo(kx+14,YB-6);ctx.fill();}ctx.restore();}
 else{ctx.strokeStyle='#5a3418';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(kx+2,YB);ctx.lineTo(kx+10,YB-14);ctx.moveTo(kx+kw-2,YB);ctx.lineTo(kx+kw-12,YB-10);ctx.stroke();}}
 /* kapı can barı */if(opt.bar){const by=GM.resim?GM.kTop-9:ky-30;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(kx-6,by,kw+12,5);ctx.fillStyle=c.kapi>50?'#7ad48a':c.kapi>20?'#e8c25a':'#e0604a';ctx.fillRect(kx-6,by,(kw+12)*c.kapi/100,5);}
 /* sur hasarı: çatlak, gedik, enkaz */DX.forEach(([a,b],i)=>{const hp=c.duvar[i],m=(a+b)/2;
  if(hp<75){ctx.strokeStyle='#2a1a0a';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(m-6,YT+4);ctx.lineTo(m-2,YT+20);ctx.lineTo(m-8,YT+34);ctx.lineTo(m-3,YT+50);ctx.moveTo(m+8,YT+30);ctx.lineTo(m+3,YT+44);ctx.stroke();}
  if(hp<45&&hp>0&&GM.resim&&PARCA.duvar_catlak){const pc=PARCA.duvar_catlak;ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.95;ctx.drawImage(pc,pc.width*(i%2?.5:.15),0,pc.width*.35,pc.height,a,YT-6,b-a,YB-YT+8);ctx.restore();}
  else if(hp<45&&hp>0){ctx.fillStyle='#1a0e06';ctx.beginPath();ctx.moveTo(m-10,YT-7);ctx.lineTo(m-6,YT+24);ctx.lineTo(m+6,YT+30);ctx.lineTo(m+12,YT-7);ctx.fill();}
  if(hp<=0&&GM.resim&&PARCA.gedik){const gx=a+3,gw=b-a-6;const gr=ctx.createLinearGradient(0,YT-10,0,YB);gr.addColorStop(0,'rgba(40,28,18,.25)');gr.addColorStop(.25,'rgba(22,14,8,.95)');gr.addColorStop(1,'rgba(16,10,6,.98)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(gx,YT-8);ctx.lineTo(gx+gw*.2,YT+4);ctx.lineTo(gx+gw*.5,YT-2);ctx.lineTo(gx+gw*.8,YT+6);ctx.lineTo(gx+gw,YT-8);ctx.lineTo(gx+gw,YB);ctx.lineTo(gx,YB);ctx.fill();const gp=PARCA.duvar_gedik||PARCA.gedik;const w=b-a+16,h=(YB-YT)*1.05;if(PARCA.duvar_gedik)ctx.drawImage(gp,gp.width*.22,0,gp.width*.56,gp.height,a-8,YB-h+5,w,h);else ctx.drawImage(gp,a-8,YB-h+5,w,h);}
  else if(hp<=0){ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(a+2,YT-8);ctx.lineTo(a+5,YB-24);ctx.lineTo(m,YB-30);ctx.lineTo(b-5,YB-22);ctx.lineTo(b-2,YT-8);ctx.fill();
   ctx.fillStyle='#8e7a58';ctx.beginPath();ctx.moveTo(a-2,YB);ctx.quadraticCurveTo(m,YB-34,b+2,YB);ctx.fill();ctx.strokeStyle='#4a3a24';ctx.stroke();}
  if(hp<45){/* yangın */const fx=m+(i%2?6:-6),fy=YT+18;for(let k=0;k<3;k++){const p=((t*.6+k/3)%1);ctx.fillStyle=`rgba(90,80,72,${.5*(1-p)})`;ctx.beginPath();ctx.arc(fx+Math.sin(t+k)*3,fy-p*40,3+p*9,0,7);ctx.fill();}
   ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.arc(fx,fy,3+Math.sin(t*9)*1,0,7);ctx.fill();}});
 /* okçular */c.okcu.forEach((v,i)=>{if(!v)return;const x=OKX[i],sec=DX.findIndex(([a,b])=>x>=a&&x<b);if(sec>=0&&c.duvar[sec]<=0)return;const y=YT-10+Math.sin(t*2+i)*.6;
  if(GM.resim){const kl=kulOf(K),T=kl==='osm'?['def_okcu','def_tufek','def_agir']:kl==='kir'||kl==='saf'?['def_okcu','def_tas','def_agir']:['def_arbalet','def_tas','def_agir'];const pc=PARCA[T[i%T.length]]||PARCA.okcu;if(pc){const w=i%2?20:22,h=w*pc.height/pc.width;ctx.drawImage(pc,0,0,pc.width,pc.height*.62,x-w/2,YT-h*.62+2+Math.sin(t*2+i)*.5,w,h*.62);return;}}ctx.fillStyle='#1a1208';ctx.beginPath();ctx.arc(x,y-3,2.3,0,7);ctx.fill();ctx.fillRect(x-2,y-1,4,6);ctx.strokeStyle='#1a1208';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x+3,y,4,-1.2,1.2);ctx.stroke();});
 /* zemin önü */if(!GM.resim){const gz=ctx.createLinearGradient(0,YB,0,H);gz.addColorStop(0,'#5b5a3a');gz.addColorStop(1,'#24220f');ctx.fillStyle=gz;ctx.fillRect(0,YB,W,H-YB);
 ctx.strokeStyle='rgba(30,26,12,.5)';ctx.lineWidth=1;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(180+i*12,YB);ctx.lineTo(180+i*60,H);ctx.stroke();}}
 if(opt.kamp&&GM.resim&&PARCA.cadir){kampResim(ctx,K,W,H,t);}
 else if(opt.kamp){/* senin kampın: çadırlar ve aletler */[[30,0],[80,1],[290,0],[336,1]].forEach(([x,i])=>{ctx.fillStyle=i?'#c9b48a':'#e2d3ac';ctx.strokeStyle='#5a4628';ctx.beginPath();ctx.moveTo(x-18,H-6);ctx.lineTo(x,H-38);ctx.lineTo(x+18,H-6);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='#e8c25a';const d=Math.sin(t*3+x)*1.5;ctx.beginPath();ctx.moveTo(x,H-38);ctx.lineTo(x,H-50);ctx.lineTo(x+11,H-48+d);ctx.lineTo(x,H-44);ctx.fill();});
  const M=MOT(K);if(M.mancinik||M.top)mancinikCiz(ctx,180,H,.75,t,0);if(M.koc){ctx.fillStyle='#6a4a24';ctx.strokeStyle='#2a1808';ctx.beginPath();ctx.moveTo(118,H-4);ctx.lineTo(126,H-24);ctx.lineTo(150,H-24);ctx.lineTo(158,H-4);ctx.closePath();ctx.fill();ctx.stroke();}
  if(M.top){ctx.fillStyle='#333';ctx.save();ctx.translate(232,H-14);ctx.rotate(-.25);ctx.fillRect(-4,-5,30,9);ctx.restore();ctx.strokeStyle='#3a2410';ctx.lineWidth=2;ctx.beginPath();ctx.arc(232,H-8,6,0,7);ctx.stroke();}
  /* askerler */const n=cl(Math.round(orduSay()/30),3,16);ctx.fillStyle='#2a1406';for(let i=0;i<n;i++){const x=104+((i*41)%160),y=H-12-((i*7)%10);ctx.beginPath();ctx.arc(x,y-6,2.2,0,7);ctx.fill();ctx.fillRect(x-2,y-4,4,7);}}
 return c;}
function kampResim(ctx,K,W,H,t){const M=MOT(K);const cz=(p,x,y,w)=>{const c=PARCA[p];if(!c)return;const h=w*c.height/c.width;ctx.drawImage(c,x-w/2,y-h,w,h);};
 cz('cadir2',34,H,58);cz('cadir',84,H+4,40);cz('cadir',318,H+4,40);cz('cadir2',340,H+2,46);
 if(M.mancinik)cz('mancinik',132,H+6,44);if(M.koc)cz(kocAd(),186,H+4,60);if(M.top)cz('top',248,H+2,50);
 const n=cl(Math.round(orduSay()/40),2,8);for(let i=0;i<n;i++)cz('yeniceri',112+((i*37)%170),H-2+((i*5)%6),12);}
function kapiResim(ctx,c,kx,kw,kt,YB,t){const kir=1-c.kapi/100;if(c.kapi<=0){ctx.fillStyle='rgba(10,5,2,.9)';ctx.fillRect(kx+1,kt+kw*.3,kw-2,YB-kt-kw*.3);if(PARCA.kapi_kirik)ctx.drawImage(PARCA.kapi_kirik,kx-2,kt-2,kw+4,YB-kt+4);return;}
 if(kir>.15){ctx.fillStyle=`rgba(20,10,4,${kir*.45})`;ctx.fillRect(kx+1,kt+kw*.35,kw-2,YB-kt-kw*.35);}
 ctx.strokeStyle='#120804';ctx.lineWidth=1.2;if(kir>.3){ctx.beginPath();ctx.moveTo(kx+kw*.3,kt+kw*.5);ctx.lineTo(kx+kw*.55,kt+kw*.9);ctx.lineTo(kx+kw*.35,kt+kw*1.4);ctx.stroke();}
 if(kir>.6){ctx.beginPath();ctx.moveTo(kx+kw*.7,kt+kw*1.1);ctx.lineTo(kx+kw*.5,kt+kw*1.6);ctx.lineTo(kx+kw*.75,YB-2);ctx.stroke();ctx.fillStyle='#120804';ctx.beginPath();ctx.arc(kx+kw*.5,kt+kw*1.2,kw*.12,0,7);ctx.fill();}}
function mancinikCiz(ctx,x,H,s,t,atis){const M=S.kusatma?MOT(S.kusatma):{};let pk=atis>.3?(M.top?'top_ates':'mancinik_ates'):(M.top?'top':'mancinik');if(!M.top&&PARCA.mancinik_on)pk=atis>.3?'mancinik_on_bos':'mancinik_on';const im=PARCA[pk];if(im){const w=(pk.startsWith('top')?150:pk.startsWith('mancinik_on')?115:130)*s,h=w*im.height/im.width;ctx.drawImage(im,x-w/2,H-h,w,h);return;}
 ctx.save();ctx.translate(x,H);ctx.scale(s,s);ctx.strokeStyle='#3a2410';ctx.fillStyle='#5a3a1a';ctx.lineWidth=5;
 ctx.beginPath();ctx.moveTo(-50,-4);ctx.lineTo(50,-4);ctx.moveTo(-38,-4);ctx.lineTo(-10,-70);ctx.moveTo(38,-4);ctx.lineTo(10,-70);ctx.stroke();
 const a=-0.15-atis*1.9;ctx.save();ctx.translate(0,-66);ctx.rotate(a);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,22);ctx.lineTo(0,-70);ctx.stroke();ctx.fillStyle='#6a5a4a';ctx.beginPath();ctx.arc(0,-72,7,0,7);ctx.fill();ctx.restore();
 ctx.fillStyle='#4a3a2a';ctx.fillRect(-14,-40,28,18);ctx.restore();}
/* ---------- ana kuşatma sahnesini cepheyle değiştir ---------- */
const AN={on:false};
try{const s0=window.__ks214f&&window.__ks214f.sahne;if(s0){window.__ks214f.sahne=function(K){return '<canvas class="kc216m" width="720" height="480"></canvas>';};}}catch(e){}
try{const _k=kusatmaHTML;kusatmaHTML=function(){const K=S.kusatma;if(K&&!K.bitti){try{esitle(K);}catch(e){}}let h=_k.apply(this,arguments);
 if(K&&K.bitti)h=h.replace(/(<h3>[\s\S]*?<\/h3>)[\s\S]*?(<div class="tx">)/,`$1<div class="kc2son" style="background-position:0 ${K.zafer?'0':'100%'}"></div>$2`);
 if(K&&!K.bitti)h=h.replace(/<svg class="ks214s"[\s\S]*?<\/svg>(?=\s*<div class="ks2st">)/,'<canvas class="kc216m" width="720" height="480"></canvas>');return h;};}catch(e){}
function anaDongu(){if(AN.on)return;AN.on=true;let son=0;const f=now=>{const cv=document.querySelector('canvas.kc216m');const K=S&&S.kusatma;if(!cv||!K||K.bitti){AN.on=false;return;}
  if(now-son>66){son=now;const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);try{cephe(ctx,K,now/1000,{kamp:1,bar:1});}catch(e){}}requestAnimationFrame(f);};requestAnimationFrame(f);}
/* ============ 🎯 NİŞAN (cephe) ============ */
let G=null,raf=0;
function kapat(){cancelAnimationFrame(raf);G=null;const o=document.getElementById('kc216o');if(o)o.remove();}
function nisan(){const K=S.kusatma;if(!K)return;esitle(K);const M=MOT(K);
 G={K,mermi:'tas',hx:180,hy:150,ruz:(R()*2-1)*(9-cl(muh()/80,0,6)),atis:0,max:3,uc:null,parca:[],sonuc:[],olen:0,kapiD:0,surD:0,kol:0,bitti:false,humbara:!!M.top,yaz:''};
 const o=document.createElement('div');o.id='kc216o';document.body.appendChild(o);
 o.innerHTML=`<div class="k"><div class="ust"><b>🎯 ${M.top?'Balyemez & mancınık':'Mancınık'}</b><span>Rüzgâr ${G.ruz>0?'→':'←'} ${Math.abs(G.ruz).toFixed(0)} · Atış <b id="kc2a">0/3</b></span></div>
 <canvas id="kc2c" width="720" height="480"></canvas><div class="hedef" id="kc2h">Nişangâhı parmağınla sürükle</div>
 <div class="mer"><button data-kc="tas" class="on">🪨 Taş<small>okçu · kapı</small></button><button data-kc="humbara" ${G.humbara?'':'disabled'}>💥 Humbara<small>${G.humbara?'gedik açar':'top gerekir'}</small></button></div>
 <button class="ana" data-kc="at">🔥 AT!</button><button class="ince" data-kc="kapat">Bitir</button></div>`;
 const cv=document.getElementById('kc2c');const yer=ev=>{const r=cv.getBoundingClientRect(),p=ev.touches?ev.touches[0]:ev;G.hx=cl((p.clientX-r.left)/r.width*360,10,350);G.hy=cl((p.clientY-r.top)/r.height*240,40,190);hedefYaz();};
 let bas=false;cv.addEventListener('pointerdown',e=>{bas=true;yer(e);cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(bas)yer(e);});cv.addEventListener('pointerup',()=>{bas=false;});
 hedefYaz();const t0={t:performance.now()};const f=now=>{if(!G)return;const dt=Math.min(.05,(now-t0.t)/1000);t0.t=now;adim(dt,now/1000);ciz(now/1000);raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function bolge(x,y){const YT=GM.YT,YB=GM.YB,x0=DX[0][0],x1=DX[3][1];if(y<YT+2&&y>YT-22&&x>x0&&x<x1)return {tip:'burc',ad:'🏹 Burçlar · okçular'};if(x>=GM.kx-2&&x<=GM.kx+GM.kw+2&&y>=GM.kTop&&y<=YB)return {tip:'kapi',ad:'🚪 Kapı'};
 const i=DX.findIndex(([a,b])=>x>=a&&x<b);if(i>=0&&y>=YT&&y<=YB)return {tip:'duvar',i,ad:`🧱 Sur ${i+1}`};if((x>=GM.tow[0][0]&&x<GM.tow[0][1])||(x>=GM.tow[1][0]&&x<GM.tow[1][1]))if(y>YT-40&&y<YB)return {tip:'kule',i:x<180?0:1,ad:'🗼 Kule'};if(x>=DX[1][1]&&x<DX[2][0]&&y>YT-30&&y<YB)return {tip:'kapikule',ad:'🏰 Kapı kulesi'};return {tip:'bos',ad:'Boşluk'};}
function hedefYaz(){const e=document.getElementById('kc2h');if(e&&G)e.textContent=bolge(G.hx,G.hy).ad;}
function at(){if(!G||G.uc||G.atis>=G.max)return;const spr=cl(9-muh()/90,2.5,9);const tx=G.hx+G.ruz*1.6+(R()*2-1)*spr,ty=G.hy+(R()*2-1)*spr*.8;G.uc={t:0,tx,ty,tip:G.mermi};G.atis++;G.kol=1;
 const a=document.getElementById('kc2a');if(a)a.textContent=G.atis+'/'+G.max;try{SFX&&SFX.boru&&SFX.boru(.3);}catch(e){}}
function adim(dt){if(G.kol>0)G.kol=Math.max(0,G.kol-dt*1.8);const U=G.uc;if(U){U.t+=dt/1.15;if(U.t>=1){vur(U);G.uc=null;}}
 G.parca=G.parca.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;return p.t>0;});}
function patla(x,y,c,n,h){for(let i=0;i<n;i++)G.parca.push({x,y,vx:(R()*2-1)*(h?120:70),vy:-R()*(h?150:100),t:.5+R()*.6,c,r:1+R()*(h?3.5:2.2)});}
function vur(U){const K=G.K,c=C(K),b=bolge(U.tx,U.ty),hum=U.tip==='humbara';let p=0,yz='';
 if(b.tip==='burc'){let k=0;c.okcu.forEach((v,i)=>{if(v&&Math.abs(OKX[i]-U.tx)<(hum?22:13)){c.okcu[i]=false;k++;}});if(k){p=k>1?2:1;const o=k*rr(8,15);G.olen+=o;yz=`🏹 ${k} okçu düştü!`;}else yz='Burçları sıyırdı.';const i=DX.findIndex(([a,bb])=>U.tx>=a&&U.tx<bb);if(i>=0){c.duvar[i]=Math.max(0,c.duvar[i]-(hum?8:3));}}
 else if(b.tip==='kapi'){const d=hum?24:rr(10,15);c.kapi=Math.max(0,c.kapi-d);G.kapiD+=d;p=2;yz=c.kapi<=0?'🚪 KAPI KIRILDI!':`🚪 Kapı −${d} (${Math.round(c.kapi)})`;}
 else if(b.tip==='duvar'){const d=hum?rr(26,34):rr(8,12);c.duvar[b.i]=Math.max(0,c.duvar[b.i]-d);G.surD+=d;p=hum?2:1;if(hum){[b.i-1,b.i+1].forEach(j=>{if(j>=0&&j<4)c.duvar[j]=Math.max(0,c.duvar[j]-8);});}yz=c.duvar[b.i]<=0?`💥 Sur ${b.i+1}'de GEDİK açıldı!`:`🧱 Sur ${b.i+1} −${d}`;}
 else if(b.tip==='kule'){c.kule[b.i]=Math.max(0,c.kule[b.i]-(hum?30:10));p=1;yz='🗼 Kule sarsıldı.';G.olen+=rr(2,6);}
 else if(b.tip==='kapikule'){p=1;G.olen+=rr(3,8);yz='🏰 Kapı kulesine isabet.';}
 else yz='Boşa düştü.';
 G.sonuc.push(p);G.yaz=yz;patla(U.tx,U.ty,hum?'#ff9a3a':'#c9b48a',hum?26:14,hum);if(p)patla(U.tx,U.ty,'#6a5a4a',8);try{SFX&&(p?SFX.davul&&SFX.davul(1):SFX.tok&&SFX.tok());}catch(e){}
 if(G.atis>=G.max)setTimeout(()=>{if(G&&!G.bitti)bitir();},1100);}
function ciz(t){const cv=document.getElementById('kc2c');if(!cv)return;const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);cephe(ctx,G.K,t,{bar:1});
 /* mermi: ekranın altından hedefe, küçülerek */const U=G.uc;if(U){const s=U.t,x=180+(U.tx-180)*s,y=250+(U.ty-250)*s-Math.sin(s*Math.PI)*120,r=(U.tip==='humbara'?9:8)*(1-s*.72);
  ctx.fillStyle=U.tip==='humbara'?'#222':'#6a5a4a';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(U.tip==='humbara'){ctx.fillStyle='#ffb04a';ctx.beginPath();ctx.arc(x+r*.6,y-r*.6,r*.35,0,7);ctx.fill();}}
 G.parca.forEach(p=>{ctx.globalAlpha=cl(p.t*1.5,0,1);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});ctx.globalAlpha=1;
 /* nişangâh (rüzgâr payı gösterilmez: sen hesaplayacaksın) */if(!U&&G.atis<G.max){ctx.strokeStyle='rgba(255,236,190,.95)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(G.hx,G.hy,9,0,7);ctx.moveTo(G.hx-15,G.hy);ctx.lineTo(G.hx-4,G.hy);ctx.moveTo(G.hx+4,G.hy);ctx.lineTo(G.hx+15,G.hy);ctx.moveTo(G.hx,G.hy-15);ctx.lineTo(G.hx,G.hy-4);ctx.moveTo(G.hx,G.hy+4);ctx.lineTo(G.hx,G.hy+15);ctx.stroke();}
 /* önde mancınık (arkadan) */mancinikCiz(ctx,180,246,.9,t,G.kol);
 if(G.yaz){ctx.font='bold 12px serif';ctx.textAlign='center';ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(90,6,180,18);ctx.fillStyle='#ffe6a8';ctx.fillText(G.yaz,180,19);ctx.textAlign='start';}
 ctx.font='bold 13px serif';G.sonuc.forEach((p,i)=>{ctx.fillStyle=p>=2?'#ffd24a':p?'#7ad48a':'#e0604a';ctx.fillText(p>=2?'★':p?'✓':'✗',12+i*16,234);});}
function bitir(){const g=G;if(!g)return;g.bitti=true;kapat();const K=g.K;if(!K||S.kusatma!==K)return;K.garnizon=Math.max(0,K.garnizon-g.olen);K.sur=hesapSur(C(K));K.atis214=K.gun;const is=g.sonuc.filter(x=>x).length;K.moral=cl(K.moral-is*3-(C(K).kapi<=0?10:0),5,100);
 try{kazan('muhendis',4+is*3);}catch(e){}const c=C(K);const ged=c.duvar.filter(v=>v<=0).length;
 const m=is?`${is}/${g.max} isabet.${g.olen?` ${g.olen} savunan (okçular) düştü.`:''}${g.kapiD?` Kapı ${c.kapi<=0?'KIRILDI':'%'+Math.round(c.kapi)+' sağlam'}.`:''}${g.surD?` Surlar sarsıldı${ged?`, ${ged} gedik açık`:''}.`:''}`:'Atışların hepsi boşa gitti; rüzgârı hesaba kat.';
 try{K.kayit.unshift('🎯 '+m);K.kayit=K.kayit.slice(0,8);}catch(e){}S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}
window.__nisan215=nisan;window.__kc216f={C,esitle,cephe,hesapSur};
/* hücum: gedik ya da kırık kapı varsa hücum çok daha kolay */
try{const _h=kusHucum;kusHucum=function(){const K=S.kusatma;let eski=null;try{const c=C(K);const ged=c.duvar.filter(v=>v<=0).length+(c.kapi<=0?1:0);if(ged){eski=K.sur;K.sur=Math.max(0,K.sur*Math.pow(.45,ged));}}catch(e){}const r=_h.apply(this,arguments);try{if(eski!=null&&S.kusatma===K&&!K.bitti)K.sur=eski;}catch(e){}return r;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-kc]');if(!b||!G)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.kc;
 if(a==='at')return at();if(a==='kapat'){if(G.atis>0)return bitir();return kapat();}if(a==='tas'||a==='humbara'){G.mermi=a;document.querySelectorAll('#kc216o .mer button').forEach(x=>x.classList.toggle('on',x.dataset.kc===a));}},true);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(document.querySelector('canvas.kc216m'))anaDongu();}catch(e){}return x;};
const css=document.createElement('style');css.textContent=`
canvas.kc216m{display:block;width:100%;aspect-ratio:3/2}.kc2son{width:100%;aspect-ratio:16/9;border-radius:12px;border:1px solid rgba(224,179,84,.5);background:url(kart/kusatma/sahneler.webp) no-repeat;background-size:100% 200%;margin:4px 0 8px}
#kc216o{position:fixed;inset:0;z-index:9810;background:rgba(6,4,2,.88);display:flex;align-items:center;justify-content:center;padding:8px}
#kc216o .k{width:100%;max-width:440px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:10px;color:#f3e2b8;text-align:center}
#kc216o .ust{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin:0 2px 6px}#kc216o .ust>b{font-size:16px}
#kc2c{width:100%;aspect-ratio:3/2;border-radius:10px;border:1px solid rgba(224,179,84,.45);display:block;touch-action:none}
#kc216o .hedef{font-size:14px;font-weight:800;margin:6px 0;color:#ffe6a8}
#kc216o .mer{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kc216o .mer button{min-height:46px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-weight:800;font-size:15px}
#kc216o .mer button small{display:block;font-size:10.5px;font-weight:600;opacity:.75}#kc216o .mer button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}#kc216o .mer button:disabled{opacity:.35}
#kc216o .ana{width:100%;min-height:58px;border-radius:13px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:22px;margin:8px 0 4px}
#kc216o .ana:active{transform:scale(.97)}#kc216o .ince{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:14px;padding:4px}`;document.head.appendChild(css);
})();
