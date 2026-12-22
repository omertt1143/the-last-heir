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
/* g kapı, gt kapı tepesi, b sur dibi, wt mazgal dibi, mt mazgal tepesi, L/R sur parçaları, kt sol kapı kulesinin tepesi, kb kapı üstü mazgalı */
const KAL={"osm":{"g":[0.4558,0.5442],"gt":0.5497,"b":0.7589,"wt":0.4962,"mt":0.4688,"L":[0.1514,0.3253],"R":[0.6752,0.8495],"kt":[0.3763,0.3151],"kb":0.4643},"avr":{"g":[0.4541,0.5459],"gt":0.6314,"b":0.8131,"wt":0.544,"mt":0.5217,"L":[0.1352,0.3401],"R":[0.6603,0.8656],"kt":[0.3861,0.2806],"kb":0.5319},"dag":{"g":[0.4605,0.54],"gt":0.6811,"b":0.8176,"wt":0.6231,"mt":0.6027,"L":[0.1403,0.3584],"R":[0.6424,0.8622],"kt":[0.3984,0.4605],"kb":0.6148},"ita":{"g":[0.4549,0.5451],"gt":0.5644,"b":0.7443,"wt":0.4764,"mt":0.4515,"L":[0.1607,0.3346],"R":[0.6658,0.841],"kt":[0.3784,0.3316],"kb":0.4732},"rus":{"g":[0.4562,0.5442],"gt":0.6237,"b":0.7698,"wt":0.5332,"mt":0.5242,"L":[0.1582,0.352],"R":[0.6488,0.841],"kt":[0.3933,0.352],"kb":0.4923},"dog":{"g":[0.4579,0.5421],"gt":0.5376,"b":0.743,"wt":0.4911,"mt":0.4688,"L":[0.1624,0.3257],"R":[0.6747,0.8389],"kt":[0.369,0.3208],"kb":0.4222},"lib":{"g":[0.4549,0.5463],"gt":0.5548,"b":0.7398,"wt":0.5089,"mt":0.4879,"L":[0.1471,0.3478],"R":[0.6526,0.8516],"kt":[0.3848,0.3795],"kb":0.4885}};
const ATLAS2={"mancinik_on": [0, 0, 207, 300], "mancinik_on_bos": [209, 0, 193, 300], "duvar_catlak": [404, 0, 260, 137], "duvar_gedik": [666, 0, 260, 143], "kule_hasar": [0, 302, 220, 145], "kapi_yikik": [222, 302, 240, 139], "def_okcu": [464, 302, 92, 110], "def_arbalet": [558, 302, 110, 110], "def_agir": [670, 302, 93, 110], "def_tas": [765, 302, 100, 110], "def_tufek": [867, 302, 98, 110], "koc_osm": [0, 449, 260, 161], "koc_avr": [262, 449, 260, 160], "koc_dog": [524, 449, 260, 158], "koc_agir": [0, 612, 260, 149], "merdiven": [262, 612, 46, 180]};
/* her kalenin resmi ayrı dosya, yalnız kuşatılan yüklenir */const KI={};function kaleImg(k){if(!KI[k]){KI[k]=new Image();KI[k].src='kart/kusatma/kale_'+k+'.webp';}return KI[k].complete&&KI[k].naturalWidth?KI[k]:null;}
let PARCA_IMG=null;const PARCA={};
(function(){if(typeof Image==='undefined')return;const b=new Image();b.onload=()=>{PARCA_IMG=b;try{for(const k in ATLAS.parca){const [x,y,w,h]=ATLAS.parca[k];const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,x,y,w,h,0,0,w,h);PARCA[k]=c;}}catch(e){}};b.src='kart/kusatma/parcalar.webp';const c2=new Image();c2.onload=()=>{try{for(const k in ATLAS2){const [x,y,w,h]=ATLAS2[k];const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(c2,x,y,w,h,0,0,w,h);PARCA[k]=c;}}catch(e){}};c2.src='kart/kusatma/parcalar2.webp';})();
function kulOf(K){try{return CITY_EK[K.sehir].kul;}catch(e){return 'osm';}}
function kocAd(){const K=typeof S!=='undefined'&&S&&S.kusatma;let kul='osm';try{kul=S.civ&&S.civ.k||kul;}catch(e){}const m={osm:'koc_osm',ven:'koc_avr',alm:'koc_avr',ita:'koc_avr',mos:'koc_agir',kir:'koc_dog',saf:'koc_dog'};return PARCA[m[kul]||'koc_osm']?m[kul]||'koc_osm':'koc';}
window.__kusParca=k=>{if(k==='koc')k=kocAd();return PARCA[k]||null;};
function kaleKey(K){let k='osm';try{const c=K.sehir,kul=CITY_EK[c].kul;let h=0;for(const ch of String(c))h=(h*31+ch.charCodeAt(0))%997;
 k=kul==='osm'?'osm':kul==='ven'||kul==='ita'?'ita':kul==='mos'?'rus':kul==='kir'||kul==='saf'?'dog':'avr';if(['belgrad','erzurum','lyon','cenova','salzburg','innsbruck'].includes(c))k='dag';if(['kahire','sam','kudus','bagdat'].includes(c))k='lib';}catch(e){}return k;}
function geoUygula(K){if(!kaleImg(kaleKey(K))){GM=GM0;DX=[[72,112],[112,150],[210,248],[248,288]];OKX=[80,94,108,122,136,224,238,252,266,280];return;}
 const k=kaleKey(K),q=KAL[k],W=360,H=240,X=v=>v*W,Y=v=>v*H;const [la,lb]=q.L,[ra,rb]=q.R,lm=(la+lb)/2,rm=(ra+rb)/2;
 DX=[[X(la),X(lm)],[X(lm),X(lb)],[X(ra),X(rm)],[X(rm),X(rb)]];OKX=[0,1,2,3,4].map(i=>X(la+(lb-la)*(i+.5)/5)).concat([0,1,2,3,4].map(i=>X(ra+(rb-ra)*(i+.5)/5)));
 GM={YT:Y(q.wt),YB:Y(q.b),kx:X(q.g[0]),kw:X(q.g[1]-q.g[0]),ky:Y(q.gt)+X(q.g[1]-q.g[0])/2,kTop:Y(q.gt),tow:[[X(la)-40,X(la)],[X(rb),X(rb)+40]],resim:kaleImg(k),MT:Y(q.mt),kt:[X(q.kt[0]),Y(q.kt[1])],KB:Y(q.kb)};}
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
 if(GM.resim){ctx.drawImage(GM.resim,0,0,W,H);if(opt.hasarsiz)return c;/* hasarı oyun_41 ayrı katman olarak çizer */}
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
  if(hp<45&&!opt.atessiz){/* yangın */const fx=m+(i%2?6:-6),fy=YT+18;for(let k=0;k<3;k++){const p=((t*.6+k/3)%1);ctx.fillStyle=`rgba(90,80,72,${.5*(1-p)})`;ctx.beginPath();ctx.arc(fx+Math.sin(t+k)*3,fy-p*40,3+p*9,0,7);ctx.fill();}
   ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.arc(fx,fy,3+Math.sin(t*9)*1,0,7);ctx.fill();}});
 /* okçular */c.okcu.forEach((v,i)=>{if(!v||opt.okcusuz)return;const x=OKX[i],sec=DX.findIndex(([a,b])=>x>=a&&x<b);if(sec>=0&&c.duvar[sec]<=0)return;const y=YT-10+Math.sin(t*2+i)*.6;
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
 if(K&&K.bitti)h=h.replace(/(<h3>[\s\S]*?<\/h3>)[\s\S]*?(<div class="tx">)/,`$1<div class="kc2son${K.zafer?'':' y'}"></div>$2`);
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
window.__nisan215=nisan;window.__kc216f={C,esitle,cephe,hesapSur,geo:K=>{geoUygula(K);return {GM,DX,OKX,ad:kaleKey(K)};},parca:PARCA,kocAd};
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
#kc216o .ust{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin:0 2px 6px}#kc216o .ust>b{font-size:17px}
#kc2c{width:100%;aspect-ratio:3/2;border-radius:10px;border:1px solid rgba(224,179,84,.45);display:block;touch-action:none}
#kc216o .hedef{font-size:15px;font-weight:800;margin:6px 0;color:#ffe6a8}
#kc216o .mer{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kc216o .mer button{min-height:46px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-weight:800;font-size:15px}
#kc216o .mer button small{display:block;font-size:11px;font-weight:600;opacity:.75}#kc216o .mer button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}#kc216o .mer button:disabled{opacity:.35}
#kc216o .ana{width:100%;min-height:58px;border-radius:13px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:22px;margin:8px 0 4px}
#kc216o .ana:active{transform:scale(.97)}#kc216o .ince{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:15px;padding:4px}`;document.head.appendChild(css);
})();

/* ================= ADIM 217: BİRLİK KONUŞLANDIRMA + TAKTİK SAVAŞ KATMANI =================
   Savaş başlamadan önce tam ekran yerleştirme:
   · Sahnede bölgeler (sol kanat, ön merkez, sağ kanat, arka) + araziye özel bölge (⛰ tepe, 🌲 orman, 🏞 geçit ağzı, 🌾 açık kanat).
   · Alttaki panelde birlik kartları: 🛡 Piyade, 🏹 Okçu, 🐎 Süvari, ⚑ Sen (komutan), 🤝 Yoldaşlar. Kartı seç → bölgeye dokun,
     ya da kartı bölgeye sürükle. Boşta kalan birlikler yedektir.
   · Arazi kuralları: tepede okçu menzil +%30; ormanda süvari attan iner (göğüs göğüse +%15, kanat −%15);
     geçitte kalkan duvarı +%30; açık ovada kanattaki süvari +%35; piyade önde değilse okçular korumasız.
   · Düşman keşfi: düşman dizilişi (kalkan / süvari / okçu ağırlığı) ve niyeti; keşfin yoksa bir kısmı "?".
   · Savaş içinde: diziliş etkisi her emre işler; yorgunluk (her tur artar, aynı emri tekrar etmek daha çok yorar);
     komutan önde → moral +, kendin dövüşürsün; geride → düşman niyetini daha iyi okursun; yoldaş bulunduğu kanadı güçlendirir.
   Durum: S.savas.faz='konus' (yerleştirme sürerken), S.savas.diz217={birlik:bölge}, S.savas.yor217. */
(function(){
if(typeof window==='undefined'||window.__kn217)return;window.__kn217=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- bölgeler ---------- */
function bolgeler(A){const Z={sol:{ad:'Sol kanat',ik:'⬅',x:16,y:150,w:100,h:46},on:{ad:'Ön merkez',ik:'⬆',x:130,y:138,w:100,h:46},sag:{ad:'Sağ kanat',ik:'➡',x:244,y:150,w:100,h:46},arka:{ad:'Arka',ik:'⬇',x:130,y:194,w:100,h:44}};
 if(A==='tepe'){Z.arka.ad='Tepe';Z.arka.ik='⛰';Z.arka.ozel='tepe';}
 if(A==='orman'){Z.sol.ad='Orman';Z.sol.ik='🌲';Z.sol.ozel='orman';}
 if(A==='gecit'){Z.on.ad='Geçit ağzı';Z.on.ik='🏞';Z.on.ozel='gecit';Z.sol.ad='Sol yamaç';Z.sag.ad='Sağ yamaç';}
 if(A==='ova'){Z.sag.ad='Açık kanat';Z.sag.ik='🌾';Z.sag.ozel='ova';Z.sol.ozel='ova';}
 return Z;}
function birlikler(){const o={piyade:0,okcu:0,suvari:0};try{for(const t in S.ordu){const s=ASKERLER[t]&&ASKERLER[t].sinif;if(s&&o[s]!=null)o[s]+=S.ordu[t];}}catch(e){}
 const L=[];if(o.piyade)L.push({k:'piyade',ad:'Piyade',ik:'🛡',n:o.piyade});if(o.okcu)L.push({k:'okcu',ad:'Okçu',ik:'🏹',n:o.okcu});if(o.suvari)L.push({k:'suvari',ad:'Süvari',ik:'🐎',n:o.suvari});
 L.push({k:'sen',ad:'Sen',ik:'⚑',n:1});if((S.yoldas||[]).length)L.push({k:'yoldas',ad:'Yoldaşlar',ik:'🤝',n:S.yoldas.length});return L;}
function otomatik(A){const D={piyade:'on',okcu:'arka',suvari:'sag',sen:'arka',yoldas:'sag'};
 if(A==='tepe'){D.okcu='arka';}if(A==='orman'){D.suvari='sol';D.okcu='sol';D.piyade='on';}if(A==='gecit'){D.piyade='on';D.suvari='arka';}if(A==='ova'){D.suvari='sag';}return D;}
/* ---------- etkiler ---------- */
function etki(sv){const A=sv.arazi||'ova',Z=bolgeler(A),D=sv.diz217||{},B=birlikler().map(b=>b.k);const g={kalkan:1,okcu:1,kanat:1,merkez:1,yedek:1,pusu:1},l={kalkan:1,okcu:1,kanat:1,merkez:1,yedek:1,pusu:1};const N=[];
 const z=k=>B.includes(k)?D[k]:null,oz=k=>{const b=z(k);return b&&Z[b]?Z[b].ozel||b:null;};
 const pz=z('piyade'),oy=z('okcu'),sy=z('suvari'),sz=z('sen'),yz=z('yoldas');
 if(B.includes('piyade')){if(pz==='on'){const ge=Z.on.ozel==='gecit';g.kalkan*=ge?1.3:1.15;g.merkez*=1.1;N.push(ge?'🛡 Piyade geçit ağzında: kalkan duvarı +%30':'🛡 Piyade önde: kalkan +%15, merkez +%10');}
  else if(!pz){N.push('🛡 Piyade yedekte: yedek kuvvet güçlenir');g.yedek*=1.15;}else{g.kalkan*=.9;N.push('🛡 Piyade önde değil: kalkan duvarı zayıf (−%10)');}}
 if(B.includes('okcu')){const ok=oz('okcu');
  if(ok==='tepe'){g.okcu*=1.3;l.okcu*=.85;N.push('🏹 Okçu tepede: menzil ve ok yağmuru +%30');}
  else if(oy==='arka'&&pz==='on'){g.okcu*=1.15;Object.keys(l).forEach(k=>l[k]*=.92);N.push('🏹 Okçu piyadenin arkasında: korunaklı, ok +%15');}
  else if(ok==='orman'){g.okcu*=1.1;g.pusu*=1.2;N.push('🏹 Okçu ormanda gizli: ok +%10, pusu +%20');}
  else if(oy==='on'){g.okcu*=.9;l.okcu*=1.2;l.kalkan*=1.1;N.push('🏹 Okçu en önde: korumasız, kayıplar artar');}
  else if(oy&&pz!=='on'){l.okcu*=1.15;N.push('🏹 Önlerinde piyade yok: okçular açıkta');}}
 if(B.includes('suvari')){const so=oz('suvari');
  if(so==='orman'){g.kanat*=.85;g.merkez*=1.15;g.pusu*=1.25;N.push('🐎 Ormanda süvari attan indi: göğüs göğüse +%15, kanat −%15');}
  else if(sy==='sol'||sy==='sag'){const ova=(Z[sy]&&Z[sy].ozel==='ova')||A==='ova';g.kanat*=ova?1.35:1.25;N.push(ova?'🐎 Süvari açık kanatta: kanat saldırısı +%35':'🐎 Süvari kanatta: kanat saldırısı +%25');}
  else if(sy==='on'){g.merkez*=1.1;g.kanat*=.9;l.kalkan*=1.1;N.push('🐎 Süvari önde: merkez +%10 ama oklara açık');}
  else if(sy==='arka'){g.yedek*=1.2;g.kanat*=.95;N.push('🐎 Süvari arkada yedekte: yedek kuvvet +%20');}
  else if(!sy){g.yedek*=1.1;}}
 if(sz==='on'||sz==='sol'||sz==='sag'){N.push('⚑ Sen önde: moral +8, kendin dövüşürsün');}else if(sz){N.push('⚑ Sen geride: düşmanın niyetini daha iyi okursun');}
 if(yz&&D.yoldas){const ayni=Object.keys(D).filter(k=>k!=='yoldas'&&D[k]===D.yoldas&&B.includes(k));if(ayni.length){ayni.forEach(k=>{if(k==='suvari')g.kanat*=1.1;if(k==='piyade'){g.kalkan*=1.08;g.merkez*=1.08;}if(k==='okcu')g.okcu*=1.1;});N.push('🤝 Yoldaşlar birliklerin yanında: o birlik +%10');}}
 return {g,l,N};}
/* ---------- düşman keşfi ---------- */
function kesifVar(){try{return (S.beceri.izsurme||0)>=100||(S.yoldas||[]).some(y=>y.uzm==='izsurme'||y.uzm==='taktik')||(S.beceri.taktik||0)>=150;}catch(e){return false;}}
function dusmanDizilis(sv){const k=sv.komp||'karma';const T={kalkanli:{on:'🛡🛡🛡',sol:'🛡',sag:'🛡',arka:'🏹'},suvari:{on:'🛡',sol:'🐎🐎',sag:'🐎🐎',arka:'🏹'},okcu:{on:'🛡',sol:'🐎',sag:'🏹',arka:'🏹🏹🏹'},karma:{on:'🛡🛡',sol:'🐎',sag:'🐎',arka:'🏹🏹'}}[k]||{on:'🛡',sol:'🐎',sag:'🐎',arka:'🏹'};
 const ks=kesifVar();const gizli=ks?[]:['sol','arka'];const o={};for(const b in T)o[b]=gizli.includes(b)?'❔':T[b];return o;}
/* ---------- konuşlandırma ekranı ---------- */
let SEC=null;
function ekran(){const sv=S.savas,A=sv.arazi||'ova',Z=bolgeler(A),D=sv.diz217||(sv.diz217=otomatik(A)),B=birlikler();
 let AR={};try{AR=ARAZI[A]||{};}catch(e){}const E=etki(sv),DD=dusmanDizilis(sv);let N=null;try{N=DNIYET[sv.gorunen||sv.niyet];}catch(e){}
 const ks=kesifVar();const ds=ks?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;
 /* sahne */
 const zemin={ova:'#7d8a4a',tepe:'#7a7448',orman:'#4f6a3a',gecit:'#6e6650'}[A]||'#7d8a4a';
 let s=`<rect width="360" height="250" fill="${zemin}"/>`;
 if(A==='orman')for(let i=0;i<26;i++){const x=6+((i*47)%110),y=132+((i*29)%110);s+=`<circle cx="${x}" cy="${y}" r="${7+(i%3)*2}" fill="#2f4a22" opacity=".9"/>`;}
 if(A==='tepe')s+=`<ellipse cx="180" cy="236" rx="120" ry="42" fill="#8f8656"/><ellipse cx="180" cy="240" rx="80" ry="26" fill="#a39a66"/>`;
 if(A==='gecit')s+=`<path d="M0 120 L120 130 L130 250 L0 250Z M360 120 L240 130 L230 250 L360 250Z" fill="#5a5240"/><path d="M0 120 L120 130 L130 250" stroke="#3a3428" stroke-width="2" fill="none"/><path d="M360 120 L240 130 L230 250" stroke="#3a3428" stroke-width="2" fill="none"/>`;
 s+=`<line x1="0" y1="118" x2="360" y2="118" stroke="rgba(255,240,200,.25)" stroke-dasharray="4 4"/>`;
 /* düşman */const DZ={sol:[30,30],on:[150,52],sag:[258,30],arka:[150,10]};
 s+=Object.keys(DZ).map(b=>`<g><rect x="${DZ[b][0]}" y="${DZ[b][1]}" width="${b==='on'||b==='arka'?60:72}" height="30" rx="6" fill="rgba(140,30,20,.55)" stroke="#e0604a" stroke-width="1"/><text x="${DZ[b][0]+(b==='on'||b==='arka'?30:36)}" y="${DZ[b][1]+20}" text-anchor="middle" font-size="13">${DD[b]}</text></g>`).join('');
 s+=`<text x="180" y="112" text-anchor="middle" font-size="10" fill="#ffd8c8" font-weight="700">${esc(sv.dusman.ad)} · ${ds}</text>`;
 /* bizim bölgeler */
 s+=Object.keys(Z).map(b=>{const z=Z[b];const iz=B.filter(u=>D[u.k]===b);const sec=SEC&&D[SEC]===b;return `<g class="kn2z" data-kz="${b}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8" fill="${SEC?'rgba(232,194,90,.22)':'rgba(20,40,70,.45)'}" stroke="${sec?'#ffe08a':'#9ac0ff'}" stroke-width="${SEC?1.6:1}" stroke-dasharray="${iz.length?'':'4 3'}"/>
  <text x="${z.x+6}" y="${z.y+12}" font-size="9.5" fill="#e8f0ff" font-weight="700">${z.ik} ${z.ad}</text><text x="${z.x+z.w/2}" y="${z.y+z.h-9}" text-anchor="middle" font-size="16">${iz.map(u=>u.k==='suvari'&&z.ozel==='orman'?'🛡':u.ik).join('')}</text></g>`;}).join('');
 const yd=B.filter(u=>!D[u.k]);
 const kart=B.map(u=>{const b=D[u.k];const yer=b&&Z[b]?Z[b].ad:'Yedek';const attan=u.k==='suvari'&&b&&Z[b]&&Z[b].ozel==='orman';return `<button class="kn2k${SEC===u.k?' on':''}" data-kk="${u.k}"><i>${u.ik}</i><b>${u.ad}</b><small>${u.k==='sen'||u.k==='yoldas'?'':Math.floor(u.n)+' · '}${attan?'attan indi · ':''}${yer}</small></button>`;}).join('');
 return `<div class="duelfs svfs kn217"><div class="kn2u"><b>⚔ Konuşlandır</b><span>${AR.ik||''} ${esc(AR.ad||A)}</span></div>
 <div class="kn2n">${N?`${N.i} Düşman <b>${esc(N.ad)}</b>${sv.kesin?'':' <em>(kesin değil)</em>'}`:''}${ks?'':' · 🔭 keşif yok: bazı birlikleri görünmüyor'}</div>
 <svg class="kn2s" viewBox="0 0 360 250">${s}</svg>
 <div class="kn2i">${SEC?`<b>${B.find(u=>u.k===SEC).ik} ${B.find(u=>u.k===SEC).ad}</b>: bir bölgeye dokun ya da yedeğe al`:'Kartı seç, sonra bölgeye dokun (ya da kartı bölgeye sürükle)'}</div>
 <div class="kn2g">${kart}</div>
 <div class="kn2e">${E.N.slice(0,4).map(x=>`<p>${esc(x)}</p>`).join('')||'<p>Birliklerini yerleştir.</p>'}</div>
 <div class="kn2b">${SEC?`<button class="ikinci" data-kn="yedek">↩ Yedeğe al</button>`:`<button class="ikinci" data-kn="oto">⚡ Önerilen diziliş</button>`}<button class="ana" data-kn="basla">⚔ Savaşa başla</button></div></div>`;}
/* ---------- savaş akışına bağlan ---------- */
const DOM=()=>typeof document!=='undefined'&&!!document.body&&!window.__sim196;
try{const _sb=savasBaslat;savasBaslat=function(){const r=_sb.apply(this,arguments);try{const sv=S.savas;if(sv&&!sv.ogr&&!sv.bitti&&DOM()&&orduSay()>=6){sv.faz='konus';sv.diz217=otomatik(sv.arazi||'ova');sv.yor217=0;SEC=null;}}catch(e){}return r;};}catch(e){}
try{const _sh=savasHTML;savasHTML=function(){const sv=S.savas;if(sv&&sv.faz==='konus'&&!sv.bitti){try{return ekran();}catch(e){if(window.console)console.error('kn217',e);sv.faz='sec';}}return _sh.apply(this,arguments);};}catch(e){}
function basla(){const sv=S.savas;if(!sv)return;sv.faz='sec';SEC=null;const D=sv.diz217||{};
 try{if(D.sen==='on'||D.sen==='sol'||D.sen==='sag'){kendinSec('1');S.asker.moral=cl(S.asker.moral+8,0,100);}else{kendinSec('0');}}catch(e){sv.kendin=(D.sen==='on');}
 try{if(D.sen&&D.sen!=='on'&&D.sen!=='sol'&&D.sen!=='sag'){sv.gorunen=sv.niyet;sv.kesin=true;}}catch(e){}
 const E=etki(sv);sv.kayit.push('Diziliş: '+(E.N[0]||'serbest')+'.');try{kaydet();}catch(e){}render();}
/* emirlere diziliş + yorgunluk */
let AKTIF=null;
try{const _g=orduGucHam;orduGucHam=function(){const v=_g.apply(this,arguments);return AKTIF?v*AKTIF.g:v;};}catch(e){}
try{const _k=askerKayipSv;askerKayipSv=function(n){if(AKTIF&&n>0)n=Math.max(0,Math.round(n*AKTIF.l));return _k.call(this,n);};}catch(e){}
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;if(!sv||sv.bitti||sv.faz==='konus')return sv&&sv.faz==='konus'?undefined:_e.apply(this,arguments);
 if(k==='cek'||!sv.diz217)return _e.apply(this,arguments);
 const E=etki(sv);const kk=k==='yedek'?'yedek':k==='pusu'?'pusu':k;const yor=cl(sv.yor217||0,0,90);
 const id0=sv.son?sv.son.id:0;AKTIF={g:(E.g[kk]||1)*(1-yor/300),l:(E.l[kk]||1)*(1+yor/400)};let r;try{r=_e.apply(this,arguments);}finally{AKTIF=null;}
 if(!sv.son||sv.son.id===id0)return r;sv.yor217=cl((sv.yor217||0)+9+(sv.sonEmir217===k?9:0),0,90);sv.sonEmir217=k;return r;};}catch(e){}
/* savaş ekranında diziliş ve yorgunluk şeridi */
try{const _st=savasTamHTML;savasTamHTML=function(){{const sv0=S.savas;if(sv0&&sv0.faz==='konus'&&!sv0.bitti){try{return ekran();}catch(e){sv0.faz='sec';}}}let h=_st.apply(this,arguments);try{const sv=S.savas;if(sv&&sv.diz217&&!sv.bitti){const B=birlikler(),Z=bolgeler(sv.arazi||'ova');
 const d=B.filter(u=>sv.diz217[u.k]).map(u=>`${u.ik}${Z[sv.diz217[u.k]]?Z[sv.diz217[u.k]].ik:''}`).join(' ');const y=Math.round(sv.yor217||0);
 const serit=`<div class="kn2st"><span>${d}</span><span>😓 Yorgunluk <i><u style="width:${y}%;background:${y>60?'#e0604a':y>30?'#e8c25a':'#7ad48a'}"></u></i></span></div>`;
 h=h.replace(/(<div class="svust">[\s\S]*?<\/div><\/div>)/,'$1'+serit);}}catch(e){}return h;};}catch(e){}
window.__kn217f={etki,bolgeler,birlikler,otomatik,dusmanDizilis};
if(!DOM())return;
/* ---------- dokunma / sürükleme ---------- */
function ata(b){const sv=S.savas;if(!sv||!SEC)return;sv.diz217=sv.diz217||{};if(b)sv.diz217[SEC]=b;else delete sv.diz217[SEC];SEC=null;render();}
document.addEventListener('click',ev=>{const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;const t=ev.target.closest&&ev.target.closest('[data-kk],[data-kz],[data-kn]');if(!t)return;ev.preventDefault();ev.stopPropagation();
 if(t.dataset.kk){SEC=SEC===t.dataset.kk?null:t.dataset.kk;render();return;}
 if(t.dataset.kz){if(SEC)return ata(t.dataset.kz);const B=birlikler().filter(u=>sv.diz217[u.k]===t.dataset.kz);if(B.length){SEC=B[0].k;render();}return;}
 const a=t.dataset.kn;if(a==='oto'){sv.diz217=otomatik(sv.arazi||'ova');render();}else if(a==='yedek')ata(null);else if(a==='basla')basla();},true);
let SURUK=null;
document.addEventListener('pointerdown',ev=>{const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;const k=ev.target.closest&&ev.target.closest('[data-kk]');if(!k)return;SURUK={k:k.dataset.kk,x:ev.clientX,y:ev.clientY,hay:null};},true);
document.addEventListener('pointermove',ev=>{if(!SURUK)return;if(!SURUK.hay&&Math.hypot(ev.clientX-SURUK.x,ev.clientY-SURUK.y)>12){const B=birlikler().find(u=>u.k===SURUK.k);SURUK.hay=document.createElement('div');SURUK.hay.id='kn2hay';SURUK.hay.textContent=B?B.ik:'?';document.body.appendChild(SURUK.hay);}
 if(SURUK.hay){SURUK.hay.style.left=ev.clientX+'px';SURUK.hay.style.top=ev.clientY+'px';ev.preventDefault();}},{passive:false});
document.addEventListener('pointerup',ev=>{if(!SURUK)return;const s=SURUK;SURUK=null;if(!s.hay)return;s.hay.remove();const el=document.elementFromPoint(ev.clientX,ev.clientY);const z=el&&el.closest&&el.closest('[data-kz]');
 if(z){SEC=s.k;ata(z.dataset.kz);}const yut=e=>{e.stopPropagation();e.preventDefault();document.removeEventListener('click',yut,true);};document.addEventListener('click',yut,true);setTimeout(()=>document.removeEventListener('click',yut,true),50);},true);
const css=document.createElement('style');css.textContent=`
.kn217{display:flex;flex-direction:column;gap:5px;padding:8px 10px 10px}
.kn2u{display:flex;justify-content:space-between;align-items:center;color:#f3e2b8}.kn2u b{font-size:19px}.kn2u span{font-size:13px;opacity:.85}
.kn2n{font-size:13px;color:#ffd8c8;background:rgba(140,30,20,.25);border-radius:8px;padding:4px 8px}.kn2n em{opacity:.7}
.kn2s{width:100%;aspect-ratio:360/250;border-radius:10px;border:1px solid rgba(224,179,84,.5);display:block;touch-action:none}
.kn2s [data-kz]{cursor:pointer}
.kn2i{font-size:13px;text-align:center;color:#ffe6a8;min-height:17px}
.kn2g{display:grid;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:5px}
.kn2k{min-height:54px;border-radius:10px;border:1px solid rgba(224,179,84,.45);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;padding:3px 2px;touch-action:none}
.kn2k i{display:block;font-style:normal;font-size:19px;line-height:1.1}.kn2k b{display:block;font-size:13px}.kn2k small{display:block;font-size:11px;opacity:.75;line-height:1.15}
.kn2k.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#ffe08a}
.kn2e{font-size:11px;line-height:1.3;background:rgba(255,255,255,.04);border-radius:8px;padding:4px 8px;min-height:40px}.kn2e p{margin:1px 0}
.kn2b{display:grid;grid-template-columns:1fr 1.4fr;gap:6px}.kn2b button{min-height:48px;border-radius:11px;font:inherit;font-weight:900;font-size:15px}
.kn2b .ikinci{border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8}.kn2b .ana{border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font-size:17px}
#kn2hay{position:fixed;z-index:9900;font-size:34px;pointer-events:none;transform:translate(-50%,-60%);filter:drop-shadow(0 3px 6px #000)}
.kn2st{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#f3e2b8;padding:2px 6px;margin:2px 0}
.kn2st i{display:inline-block;width:70px;height:5px;border-radius:3px;background:rgba(255,255,255,.15);vertical-align:middle;margin-left:4px}.kn2st u{display:block;height:100%;border-radius:3px;text-decoration:none}`;document.head.appendChild(css);
})();

/* ================= ADIM 218: SERBEST DOLAŞMA · ZAMAN KONTROLÜ · KOVALAMACA (Bannerlord) =================
   1) Haritada boş bir yere dokun → "📍 Buraya git": ordun oraya yürür ve orada ⛺ ordugâh kurar (S.poz218).
      Ordugâhtan istediğin şehre/yere/noktaya yola çıkarsın; yol, gün ve gider ordugâhtan hesaplanır.
   2) Yolculukta sağ altta ⏸/▶ (durdur-sürdür), ⏩ (hızlandır) ve ⛺ (burada dur, ordugâh kur).
      Yoldayken başka bir şehre ya da yere dokunursan ordu durur ve yeni hedef seçilir (yön değiştirme).
   3) Savaştığın krallığın ordusu yakınından geçersen seni görür ve peşine düşer: ⚔ savaş · 🐎 kaç · 🏳 teslim ol.
      Senden çok zayıf ordular kaçar. Aynı ordu bir kez gördükten sonra birkaç gün seni rahat bırakır. */
(function(){
if(typeof window==='undefined'||window.__sd218)return;window.__sd218=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const yazG=m=>{try{gunlukYaz(m);}catch(e){}};
const tst=m=>{try{toast(m);}catch(e){}};
function enYakin(x,y){let b=null,d=1e9;for(const c in CITIES){const C=CITIES[c],e=Math.hypot(C.x-x,C.y-y);if(e<d){d=e;b=c;}}return b;}
/* ---------- konum çekirdeği ---------- */
try{const _h=hedefXY;hedefXY=function(a){if(a&&a.nokta)return a.nokta;return _h.apply(this,arguments);};}catch(e){}
try{const _y=yolXY;yolXY=function(a){if(a&&a.fromXY){const A=a.fromXY,B=hedefXY(a);return {x:A.x+(B.x-A.x)*a.p,y:A.y+(B.y-A.y)*a.p,sol:B.x<A.x};}return _y.apply(this,arguments);};}catch(e){}
try{const _yb=yolBilgi;yolBilgi=function(hedef){const P=S&&S.poz218;if(!P)return _yb.apply(this,arguments);
 const yer=YER[hedef]&&!CITIES[hedef]?YER[hedef]:null,B=yer||CITIES[hedef];let g=Math.max(1,Math.round(gunNokta(P,B)));let deniz=false;try{deniz=denizOran(P,B)>=0.25;}catch(e){}if(deniz)g=Math.max(1,Math.round(g*0.75));
 const navlun=deniz?Math.ceil((3+partiSayi()*0.35)*g):0;return {g,deniz,navlun,sinir:false,gider:Math.ceil(g*gunlukGider())+navlun};};}catch(e){}
try{const _yo=yolaBasla;yolaBasla=function(){const P=S.poz218;const r=_yo.apply(this,arguments);try{if(P&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.fromXY){S.aktif.fromXY={x:P.x,y:P.y};S.poz218=null;}}catch(e){}return r;};}catch(e){}
function noktayaGit(x,y){try{if(denizde(x,y)){tst('🌊 Denizin ortasına ordugâh kurulmaz.');return;}}catch(e){}
 const A=S.poz218||CITIES[S.sehir];let g=Math.max(1,Math.round(gunNokta(A,{x,y})));const gider=Math.ceil(g*gunlukGider());
 if(S.para<gider){tst('💰 Yol giderine paran yetmiyor.');return;}
 const c=enYakin(x,y);S.mod='dunya';S.hedef=null;S.hedefYer=null;UI.nokta218=null;
 const o={tur:'yol',from:S.sehir,fromXY:{x:A.x,y:A.y},to:c,nokta:{x,y},gun:g,sure:cl(3+g*0.9,3,45),encAt:0.3+Math.random()*0.4,duraklar:[],durakI:0};S.poz218=null;
 if((UI.harZoom||1)<2){UI.harZoom=2;UI.harOto=true;}isBaslat(o);}
try{const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='yol'&&a.nokta){S.aktif=null;S.poz218={x:a.nokta.x,y:a.nokta.y};S.mod='dunya';S.hedef=null;S.say=S.say||{};S.say.yol=(S.say.yol||0)+1;
  try{kazan('binicilik',Math.ceil(a.gun/2)*3);}catch(e){}yazG(`⛺ ${CA(enYakin(a.nokta.x,a.nokta.y))} yakınlarında ordugâh kurdun.`);tst('⛺ Ordugâh kuruldu');try{kaydet();}catch(e){}render();return;}
 const r=_b.apply(this,arguments);try{if(a&&a.tur==='yol'&&S.mod==='sehir'&&!S.aktif)sehirKaydi();}catch(e){}return r;};}catch(e){}
function dur(msj){const a=S.aktif;if(!a||a.tur!=='yol')return false;let P;try{P=yolXY(a);}catch(e){return false;}S.aktif=null;try{zamanla();}catch(e){}
 S.poz218={x:P.x,y:P.y};S.mod='dunya';S.hedef=null;S.hedefYer=null;yazG(msj||`⛺ Yolu yarıda bıraktın; ${CA(enYakin(P.x,P.y))} yakınlarında ordugâh kurdun.`);return true;}
/* oyuncu işareti ordugâhta */
try{const _oi=oyuncuIsaret;oyuncuIsaret=function(c){const P=S&&S.poz218;if(!P)return _oi.apply(this,arguments);
 return `<g class="oyuncu durgun" transform="translate(${P.x.toFixed(2)} ${P.y.toFixed(2)}) scale(.9)">${birlikSVG({from:S.sehir,to:S.sehir,p:0}).replace('id="birlik"','')}<path d="M-2.6 1.6 L-1.2 -1 L.2 1.6z" fill="#e2d3ac" stroke="#5a4628" stroke-width=".2"/></g>`;};}catch(e){}
try{const _d=dunyaHTML;dunyaHTML=function(){let h=_d.apply(this,arguments);try{const P=S.poz218;if(P&&!S.aktif){const C=CITIES[S.sehir];h=h.replace(`<circle class="here" cx="${C.x}" cy="${C.y}"`,`<circle class="here" cx="${P.x.toFixed(2)}" cy="${P.y.toFixed(2)}"`);}}catch(e){}return h;};}catch(e){}
/* savaş ya da yoldaki teke tek bitince oyuncu kendiliğinden şehre sürüklenmez: yolda durur, ne yapacağını kendi seçer.
   Vardığı yerde (in, köy) dövüştüyse orada ordugâhta kalır. */
const DOMV=()=>typeof document!=='undefined'&&!!document.body;
function dovusSonu(){const a=S&&S.aktif;if(!a||a.tur!=='yol'||!a.dovus9||S.ekran!=='oyun')return;if(S.savas||S.duello||S.esirSecim||S.enc||S.ikna||S.kov218||S.olum||S.yerOlay||S.dal||window.__in195son)return;
 a.dovus9=0;S.kovSavas218=0;if(a.yer&&(a.p||0)>=1){dur('⛺ Dövüşten sonra olduğun yerde ordugâh kurdun.');try{kaydet();}catch(e){}return;}
 a.durdu=true;a.bekle218=true;a.kart9=1;try{kaydet();}catch(e){}}
if(DOMV()){try{const _sb=savasBaslat;savasBaslat=function(){const r=_sb.apply(this,arguments);if(S.aktif&&S.aktif.tur==='yol')S.aktif.dovus9=1;return r;};}catch(e){}
 try{const _db=duelloBaslat;duelloBaslat=function(){const r=_db.apply(this,arguments);if(S.aktif&&S.aktif.tur==='yol'&&S.duello)S.aktif.dovus9=1;return r;};}catch(e){}}
window.__sd218={noktayaGit,dur,enYakin,dovusSonu};
/* ---------- kovalamaca ---------- */
function kovKontrol(){const a=S.aktif;if(!a||a.tur!=='yol'||a.durdu||S.savas||S.enc||S.kov218||S.esir207)return;const D=S.npc169;if(!D||!D.or)return;let P;try{P=yolXY(a);}catch(e){return;}
 D.gor218=D.gor218||{};
 for(const p of D.or){let hasim=false;try{hasim=p.kul!=='oyuncu'&&diplo(p.kul).d==='savas';}catch(e){}if(!hasim)continue;
  const A=CITIES[p.from],B=CITIES[p.to];if(!A||!B)continue;const x=A.x+(B.x-A.x)*p.t,y=A.y+(B.y-A.y)*p.t;if(Math.hypot(x-P.x,y-P.y)>7)continue;
  if(S.gun-(D.gor218[p.id]||-99)<6)continue;D.gor218[p.id]=S.gun;
  const ad=(p.lord?p.lord+' · ':'')+((typeof KUL_AD!=='undefined'&&KUL_AD[p.kul])||'Düşman')+' ordusu';
  if(p.sayi<orduSay()*0.6){tst(`🏃 ${ad} seni görünce kaçtı.`);yazG(`🏃 ${ad} seni görünce geri çekildi.`);continue;}
  a.durdu=true;S.kov218={id:p.id,ad,sayi:p.sayi};if(typeof document==='undefined'||!document.body){kovSec(orduSay()>=p.sayi*.7?'savas':'kac');return;}try{render();}catch(e){}return;}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{kovKontrol();}catch(e){}return r;};}catch(e){}
function kovSec(k){const K=S.kov218;if(!K)return;const a=S.aktif;S.kov218=null;
 if(k==='savas'){try{if(window.__bl207o&&orduSay()>=20)window.__bl207o(K.id);else{savasBaslat({ad:K.ad,sayi:K.sayi});}}catch(e){}S.kovSavas218=1;render();return;}
 if(k==='kac'){const b=(S.beceri&&S.beceri.binicilik)||0;const sans=cl(.35+b/1000*.4+((S.stok&&S.stok.binek)?.1:0)+(orduSay()<K.sayi*.5?.15:0)-(orduSay()>150?.15:0),.1,.9);
  if(Math.random()<sans){if(a){a.durdu=false;try{zamanla();}catch(e){}}S.son={metin:`🐎 Atları kamçıladın; ${K.ad} izini kaybetti.`,chg:[]};try{kazan('binicilik',6);}catch(e){}render();return;}
  try{savasBaslat({ad:K.ad,sayi:K.sayi});if(S.savas){S.savas.dmoral=Math.min(100,(S.savas.dmoral||60)+10);S.savas.kayit.push('Kaçamadın; yakalandın!');if(window.__bl207o)S.savas.bl207o={or:K.id};}}catch(e){}S.kovSavas218=1;render();return;}
 if(k==='teslim'){const kayip=Math.round((S.para||0)*.3);S.para-=kayip;try{const O=S.ordu;for(const t in O)O[t]=Math.floor(O[t]*.7);orduSay();}catch(e){}
  let P=null;try{if(a)P=yolXY(a);}catch(e){}S.aktif=null;try{zamanla();}catch(e){}if(P)S.poz218={x:P.x,y:P.y};S.mod='dunya';
  S.esir207={kim:K.ad,gun:S.gun,kayip,deneme:0};yazG(`🏳 ${K.ad} karşısında teslim oldun.`);render();return;}}
window.__kov218=kovSec;
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`
#sd218h{position:fixed;right:10px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:61;display:flex;flex-direction:column;gap:8px}
#sd218h button{width:48px;height:48px;border-radius:50%;border:1.5px solid rgba(232,194,90,.85);background:rgba(14,10,6,.86);color:#f3dfa6;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.5)}
#sd218h button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
#sd218k{position:fixed;left:8px;right:8px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:62;background:rgba(20,13,6,.95);border:1px solid #c9a227;border-radius:14px;padding:10px 12px;color:#f3e2b8;box-shadow:0 6px 18px rgba(0,0,0,.55)}
#sd218k b{font-size:15px}#sd218k p{margin:3px 0 8px;font-size:13px;opacity:.85}#sd218k .bb{display:flex;gap:8px}#sd218k .bb button{flex:1;min-height:44px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.06);color:#f3e2b8;font:inherit;font-weight:800;font-size:15px}
#sd218k .bb button.ana{background:linear-gradient(160deg,#b3261e,#6a120c);border-color:#f0d37a;color:#fff}
#sd218p{position:fixed;z-index:60;width:22px;height:22px;margin:-22px 0 0 -11px;font-size:22px;pointer-events:none;filter:drop-shadow(0 2px 3px #000)}
body.harPoz .harsheet [data-a="sehreDon"],body.harPoz .harsheet [data-a="sehirKusat"]{display:none!important}
#kv218{position:fixed;inset:0;z-index:9750;background:rgba(8,4,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#kv218 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c0281e;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}
#kv218 h3{margin:0 0 6px;font-size:19px;color:#ffb4a0}#kv218 p{font-size:15px;margin:4px 0 12px}#kv218 .b{display:flex;flex-direction:column;gap:7px}
#kv218 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#kv218 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}`;document.head.appendChild(css);
function harita(){return S&&S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel&&!S.savas&&!S.duello&&!S.kusatma&&!S.yerOlay&&!S.mola&&!S.esirSecim&&!S.esir207;}
function el(id,h){let o=document.getElementById(id);if(h==null){if(o)o.remove();return null;}if(!o){o=document.createElement('div');o.id=id;document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;return o;}
function arayuz(){try{
 const yol=S&&S.aktif&&S.aktif.tur==='yol';if(yol&&S.aktif.bekle218&&!S.aktif.durdu)S.aktif.bekle218=false;document.body.classList.toggle('harPoz',!!(S&&S.poz218)&&harita());
 if(S&&S.poz218&&harita()){const hh=document.querySelector('.harsheet .harhandle');if(hh&&/kapısı dışında/.test(hh.textContent)){hh.innerHTML=hh.innerHTML.replace(/📍[^·<]*kapısı dışında/,'⛺ Ordugâh · '+CA(enYakin(S.poz218.x,S.poz218.y))+' yakınları');}}
 /* zaman düğmeleri */
 if(harita()&&yol&&!S.enc&&!S.kov218)el('sd218h',`<button data-sd="dur" class="${S.aktif.bekle218?'on':''}" title="Durdur / sürdür">${S.aktif.bekle218?'▶':'⏸'}</button><button data-sd="hiz" class="${(UI.hiz||1)>1?'on':''}" title="Hızlandır">⏩</button><button data-sd="kamp" title="Burada dur, ordugâh kur">⛺</button>`);else el('sd218h',null);
 /* nokta kartı */
 const N=UI.nokta218;if(harita()&&!yol&&N){const A=S.poz218||CITIES[S.sehir];const g=Math.max(1,Math.round(gunNokta(A,N)));const gd=Math.ceil(g*gunlukGider());const c=enYakin(N.x,N.y);
  el('sd218k',`<b>📍 Buraya git</b><p>${CA(c)} yakınları · ${g} gün · ≈${gd} akçe. Varınca orada ⛺ ordugâh kurarsın.</p><div class="bb"><button data-sd="git" class="ana">🚶 Yola çık</button><button data-sd="iptal">✕</button></div>`);}
 else if(harita()&&!yol&&S.poz218&&!S.hedef&&!S.hedefYer){const c=enYakin(S.poz218.x,S.poz218.y);
  el('sd218k',`<b>⛺ Ordugâhtasın</b><p>${CA(c)} yakınlarında. Haritada bir şehre, yere ya da boş bir noktaya dokun.</p><div class="bb"><button data-sd="bekle">⏳ 1 gün bekle</button><button data-sd="sehir" class="ana">🏙 ${ekTR(CA(c),'ye')} git</button></div>`);}
 else if(harita()&&yol&&S.aktif.kart9&&S.aktif.bekle218&&!S.enc&&!S.kov218){const a=S.aktif;let P=null;try{P=yolXY(a);}catch(e){}let su=false;try{su=denizde(P.x,P.y);}catch(e){}const vr=a.nokta?'':(a.yer&&YER[a.yer]?YER[a.yer].ad:CA(a.to));
  el('sd218k',`<b>⚔ Dövüş bitti</b><p>${P?CA(enYakin(P.x,P.y))+' yakınlarında, yoldasın. ':''}Yola devam et, burada kal ya da haritada başka bir yere dokun.</p><div class="bb">${su?'':'<button data-sd="kamp">⛺ Burada kal</button>'}<button data-sd="dur" class="ana">▶ ${vr?vr+': devam':'Yola devam'}</button></div>`);}
 else el('sd218k',null);
 if(!(harita()&&!yol&&N))el('sd218p',null);
 /* kovalamaca kartı */
 const K=S&&S.kov218;if(K&&S.ekran==='oyun')el('kv218',`<div class="k"><h3>⚔ Peşine düştüler!</h3><p><b>${K.ad}</b> (${K.sayi} kişi) seni gördü ve üstüne sürüyor.</p><div class="b"><button data-kv="savas">⚔ Savaş<small>meydan savaşı</small></button><button data-kv="kac">🐎 Kaç<small>binicilik ve hafif ordu işe yarar</small></button><button data-kv="teslim">🏳 Teslim ol<small>keseden ve ordudan kayıp, esir düşersin</small></button></div></div>`);else el('kv218',null);
 /* kovalamaca savaşı bitti: yola devam */
 if(S&&S.kovSavas218&&!S.savas){S.kovSavas218=0;if(S.aktif&&S.aktif.tur==='yol'&&S.aktif.durdu&&!S.enc){S.aktif.durdu=false;try{zamanla();}catch(e){}}}
 /* ordugâhtayken şehir ekranına ışınlanma olmasın */
 if(S&&S.poz218&&S.mod==='sehir'&&!S.aktif){S.mod='dunya';S.panel=null;S.hedef=S.sehir;tst('⛺ Önce şehre gitmelisin.');}
}catch(e){if(window.console)console.error('sd218',e);}}
const _r=render;render=function(){try{dovusSonu();}catch(e){}const x=_r.apply(this,arguments);arayuz();return x;};
document.addEventListener('click',ev=>{
 const b=ev.target.closest&&ev.target.closest('[data-sd],[data-kv]');
 if(b){ev.preventDefault();ev.stopPropagation();const k=b.dataset.sd,v=b.dataset.kv;if(v)return kovSec(v);const a=S.aktif;
  if(k==='dur'&&a){if(a.bekle218){a.bekle218=false;a.durdu=false;a.kart9=0;}else{a.bekle218=true;a.durdu=true;}try{zamanla();}catch(e){}render();return;}
  if(k==='hiz'){UI.hiz=(UI.hiz||1)>1?1:3;render();return;}
  if(k==='kamp'){if(dur()){try{kaydet();}catch(e){}render();}return;}
  if(k==='git'&&UI.nokta218){const N=UI.nokta218;el('sd218p',null);noktayaGit(N.x,N.y);return;}
  if(k==='iptal'){UI.nokta218=null;el('sd218p',null);render();return;}
  if(k==='bekle'){try{gunIsle();}catch(e){}tst('⏳ Bir gün ordugâhta bekledin.');try{kaydet();}catch(e){}render();return;}
  if(k==='sehir'&&S.poz218){S.hedef=enYakin(S.poz218.x,S.poz218.y);render();return;}
  return;}
 /* yoldayken başka hedefe dokun: dur ve yön değiştir */
 try{if(S&&S.ekran==='oyun'&&S.mod==='dunya'&&S.aktif&&S.aktif.tur==='yol'&&!S.enc&&!S.savas){const h=ev.target.closest&&ev.target.closest('.harkap [data-c],.harkap [data-y]');if(h){dur();}}}catch(e){}
},true);
/* boş yere dokunma: 212 en yakın yeri seçemezse nokta seç */
document.addEventListener('click',ev=>{try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif||S.enc||S.savas)return;const sv=ev.target.closest&&ev.target.closest('.harkap svg');if(!sv)return;
 if(ev.target.closest('[data-c],[data-y],[data-a],[data-np],button'))return;if(ev.defaultPrevented)return;
 const pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const m=sv.getScreenCTM();if(!m)return;const p=pt.matrixTransform(m.inverse());
 S.hedef=null;S.hedefYer=null;UI.nokta218={x:p.x,y:p.y};const pin=el('sd218p','📍');if(pin){pin.style.left=ev.clientX+'px';pin.style.top=ev.clientY+'px';}render();}catch(e){}},false);
})();

/* ================= ADIM 219: KENDİ ŞEHRİNİ SAVUN + KUŞATMA KULESİ & MERDİVENLER =================
   A) Şehrin kuşatılınca o şehirdeysen (ya da gelirsen) "🛡 Surlara çık": surların üstünden düşman ordugâhına bakarsın.
      Her gün bir iş: 🧱 surları onar · 🏹 burçtan ok yağdır · 🌙 gece baskını (gerçek savaş) · ⏳ bekle.
      Son gün düşman hücuma kalkar: 3 dalga. Merdiven, kule ya da koç hangi kanattan geliyorsa (sol · kapı · sağ)
      yedeği oraya sür; bir kez 🔥 kızgın yağ dökebilirsin. Başarı savunmayı büyütür, sonra kuşatma sonuçlanır.
      Şehirde değilsen eskisi gibi kendiliğinden sonuçlanır.
   B) Kendi kuşatmanda ⚒ Aletler'e 🗼 Kuşatma kulesi eklendi (20 kereste · 4 gün): hücumda surları aşmayı çok kolaylaştırır.
      Merdiven hücumu artık kalenin önünde oynanır: dayadığın her merdiven sura yaslanır, kule varsa sura yürür. */
(function(){
if(typeof window==='undefined'||window.__sv219)return;window.__sv219=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const DOM=()=>typeof document!=='undefined'&&!!document.body;
const P=k=>{try{return window.__kusParca?window.__kusParca(k):null;}catch(e){return null;}};
/* ---------- savunma durumu ---------- */
function Q(c){const M=S.mulk&&S.mulk[c];return M&&M.kusat?M.kusat:null;}
function guc(c){const M=S.mulk[c],q=Q(c);if(!M||!q)return {s:0,t:0};return {s:Math.round(mulkSavunma(c)*(1+q.ek)),t:q.t};}
/* son gün: oyuncu şehirdeyse önce hücum mini oyunu */
try{const _kc=krlKusatCoz;krlKusatCoz=function(c,iptal){const q=Q(c);
 if(!iptal&&q&&DOM()&&S.sehir===c&&!S.aktif&&S.mod==='sehir'&&!q.oyun219){q.bekle219=1;S.svn219={c,faz:'hucum'};try{render();}catch(e){}return;}
 return _kc.apply(this,arguments);};}catch(e){}
/* gün işlemi: bekleyen hücum varsa krlGun her gün çağırmaya çalışır; sorun değil */
function is(c,k){const q=Q(c),M=S.mulk[c];if(!q)return null;if(q.is219===S.gun&&k!=='bekle')return 'Bugün zaten bir iş yaptın. ⏳ Bekle ile günü geçir.';
 let m='';
 if(k==='onar'){if((q.onar219||0)>=4)return 'Surlar daha fazla tahkim edilemez.';if((S.stok.kereste||0)>=8){S.stok.kereste-=8;}else if(S.para>=150){S.para-=150;}else return '8 kereste ya da 150 akçe gerek.';q.onar219=(q.onar219||0)+1;q.ek+=.08;m='Taş ve harçla gedikleri kapattın; savunma +%8.';try{kazan('muhendis',6);}catch(e){}}
 else if(k==='ok'){const d=Math.round(q.t*(.03+cl(((S.beceri.taktik||0)+(S.beceri.dovus||0))/6000,0,.05)));q.t=Math.max(10,q.t-d);m=`Burçlardan ok yağdırdın; düşman ordugâhında ≈${d} kişilik güç eridi.`;try{kazan('taktik',4);}catch(e){}}
 else if(k==='baskin'){const n=Math.max(20,Math.round(q.t*.22/3));try{savasBaslat({ad:KA(q.k)+' öncüleri (gece baskını)',sayi:n});if(S.savas)S.savas.svn219=c;}catch(e){}q.is219=S.gun;return null;}
 else if(k==='bekle'){try{gunIsle();}catch(e){}return 'Bir gün surlarda bekledin.'+(Q(c)?` Hücuma ${Math.max(0,Q(c).bit-S.gun)} gün.`:'');}
 q.is219=S.gun;return m;}
/* gece baskını sonucu */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const c=sv&&sv.svn219;const r=_sb.apply(this,arguments);try{if(c){const q=Q(c);if(q){if(s==='zafer'){q.t=Math.round(q.t*.8);q.motor219=Math.max(0,(q.motor219||2)-1);sv.kayit.push('Düşmanın kuşatma aletlerini yaktın; ordusu %20 eridi.');}else{const M=S.mulk[c];M.garnizon=Math.round(M.garnizon*.9);}}}}catch(e){}return r;};}catch(e){}
window.__sv219f={is,guc,Q};
if(!DOM())return;
/* ---------- surlardan görünüm (canvas) ---------- */
function manzara(ctx,c,t,G){const W=360,H=240,q=Q(c);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2a3a');g.addColorStop(.45,'#b0683a');g.addColorStop(.62,'#d89a52');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#5a4a3e';ctx.beginPath();ctx.moveTo(0,112);for(let x=0;x<=W;x+=18)ctx.lineTo(x,104+Math.sin(x*.04)*6);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 const zg=ctx.createLinearGradient(0,110,0,190);zg.addColorStop(0,'#7a7444');zg.addColorStop(1,'#4e4a2a');ctx.fillStyle=zg;ctx.fillRect(0,112,W,80);
 /* düşman ordugâhı */const cz=(k,x,y,w)=>{const p=P(k);if(!p)return false;const h=w*p.height/p.width;ctx.drawImage(p,x-w/2,y-h,w,h);return true;};
 [[40,124,26],[90,121,22],[150,120,20],[230,121,22],[290,123,26],[330,126,22]].forEach(([x,y,w],i)=>{if(!cz(i%2?'cadir':'cadir2',x,y,w)){ctx.fillStyle='#d8c9a2';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x,y-w*.7);ctx.lineTo(x+w/2,y);ctx.fill();}});
 const mot=q?(q.motor219==null?2:q.motor219):0;if(mot>=1)cz('mancinik',110,142,26);if(mot>=2)cz('top',250,144,30);
 /* düşman askerleri */ctx.fillStyle='#2a1208';const n=q?cl(Math.round(q.t/25),8,40):10;for(let i=0;i<n;i++){const x=20+((i*53)%330),y=130+((i*17)%30);ctx.beginPath();ctx.arc(x,y-3,1.4,0,7);ctx.fill();ctx.fillRect(x-1.2,y-2,2.4,4);}
 /* sancaklar */let rk='#b33';try{rk=KUL_RENK[q.k]||rk;}catch(e){}[[60,108],[200,106],[310,110]].forEach(([x,y],i)=>{ctx.strokeStyle='#2a1a0a';ctx.beginPath();ctx.moveTo(x,y+14);ctx.lineTo(x,y);ctx.stroke();const d=Math.sin(t*3+i)*1.4;ctx.fillStyle=rk;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+9,y+1+d);ctx.lineTo(x,y+5);ctx.fill();});
 /* hücum dalgası: şeritlerden gelenler */
 if(G&&G.dalga){const L={sol:70,kapi:180,sag:290};G.dalga.forEach(d=>{const x=L[d.serit],y=150+d.p*48,s=.6+d.p*.7;if(d.tip==='kule'&&!cz('kule',x,y,22*s)){ctx.fillStyle='#5a3a1a';ctx.fillRect(x-6*s,y-30*s,12*s,30*s);}
  if(d.tip==='merdiven'){for(let i=0;i<3;i++){ctx.fillStyle='#2a1208';ctx.beginPath();ctx.arc(x-8+i*8,y-4*s,1.8*s,0,7);ctx.fill();}if(!cz('merdiven',x+10,y,5*s)){ctx.strokeStyle='#6a4a24';ctx.beginPath();ctx.moveTo(x+8,y);ctx.lineTo(x+12,y-20*s);ctx.stroke();}}
  if(d.tip==='koc')cz('koc',x,y,34*s);
  if(d.yag){ctx.fillStyle=`rgba(255,140,40,${.6*Math.abs(Math.sin(t*10))})`;ctx.beginPath();ctx.arc(x,y-8,14*s,0,7);ctx.fill();}});}
 /* bizim surlar: ön planda mazgallar ve savunanlar */
 ctx.fillStyle='#8e7a58';ctx.fillRect(0,196,W,44);ctx.strokeStyle='rgba(60,45,30,.6)';for(let y=204;y<240;y+=8){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 for(let x=0;x<W;x+=40){ctx.fillStyle='#a8946e';ctx.fillRect(x,180,24,18);ctx.strokeStyle='#4a3a24';ctx.strokeRect(x,180,24,18);}
 let kul='osm';try{kul=S.civ.k;}catch(e){}const T=kul==='osm'?['def_okcu','def_tufek','def_agir']:['def_arbalet','def_tas','def_agir'];
 [28,108,188,268,348].forEach((x,i)=>{const p=P(T[i%3]);if(p){const w=34,h=w*p.height/p.width;ctx.drawImage(p,0,0,p.width,p.height*.7,x-w/2+4,198-h*.7+Math.sin(t*2+i)*.6,w,h*.7);}});}
/* ---------- savunma ekranı ---------- */
let G=null,raf=0;
function ekran(){const V=S.svn219,c=V.c,q=Q(c);if(!q){S.svn219=null;return '';}const {s,t}=guc(c);const kal=Math.max(0,q.bit-S.gun);const bugun=q.is219===S.gun;
 const btn=(k,ik,ad,alt,dis)=>`<button data-sv2="${k}" ${dis?'disabled':''}><b>${ik} ${ad}</b><small>${alt}</small></button>`;
 return `<div class="win sv219"><h3>🛡 ${esc2(CA(c))} surları · hücuma ${kal} gün</h3><canvas class="sv2c" width="720" height="480"></canvas>
 <div class="sv2s"><span>🛡 Savunma <b>${s}</b></span><span>⚔ Düşman <b>≈${t}</b></span><span>👥 Garnizon <b>${S.mulk[c].garnizon}</b></span></div>
 <div class="sv2o"><i style="width:${cl(s/(s+t)*100,3,97)}%"></i></div>
 ${V.m?`<div class="sv2m">${esc2(V.m)}</div>`:''}
 ${V.faz==='hucum'?`<div class="sv2g">${btn('hucum','⚔','Hücumu karşıla','3 dalga · yedeği doğru kanada sür')}</div>`:
 `<div class="sv2g">${btn('onar','🧱','Surları onar','8 kereste ya da 150 akçe · savunma +%8',bugun)}${btn('ok','🏹','Ok yağmuru','burçlardan düşman ordugâhına',bugun)}${btn('baskin','🌙','Gece baskını','öncülerle savaş · aletlerini yak',bugun||orduSay()<10)}${btn('bekle','⏳','1 gün bekle','zaman geçsin')}</div>`}
 <button class="sv2x" data-sv2="kapat">← Şehre dön</button></div>`;}
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
/* ---------- hücum mini oyunu ---------- */
function hucumBasla(){const V=S.svn219;G={c:V.c,dalga:null,no:0,ok:0,yag:1,t0:performance.now(),bekle:.8,log:[]};yeniDalga();}
function yeniDalga(){if(!G)return;G.no++;const S3=['sol','kapi','sag'],tip=['merdiven','kule','koc'];const n=G.no>=3?2:1;const L=[];const kar=S3.slice().sort(()=>R()-.5);
 for(let i=0;i<n;i++){const sr=kar[i];L.push({serit:sr,tip:sr==='kapi'?'koc':tip[rr(0,1)],p:0,hiz:.16+G.no*.04+R()*.05,tut:false});}G.dalga=L;G.yazi=`Dalga ${G.no}/3: ${L.map(d=>({sol:'sol kanat',kapi:'kapı',sag:'sağ kanat'}[d.serit])).join(' ve ')}!`;}
function gonder(sr){if(!G||!G.dalga)return;const now=performance.now();if(G.cd&&now<G.cd){G.yazi='Yedek hâlâ yolda… bekle!';return;}const d=G.dalga.find(x=>x.serit===sr&&!x.tut);if(d){d.tut=true;G.yazi=`Yedek ${({sol:'sol kanada',kapi:'kapıya',sag:'sağ kanada'})[sr]} koştu!`;G.cd=now+350;}else{G.yazi='Orada düşman yok; yedeği boşa sürdün!';G.cd=now+1400;}}
function yag(){if(!G||!G.yag||!G.dalga)return;const d=G.dalga.find(x=>!x.tut);if(d){d.tut=true;d.yag=true;G.yag=0;G.yazi='🔥 Kızgın yağ döküldü!';}}
function adimG(dt){if(!G||!G.dalga)return;let bitti=true;G.dalga.forEach(d=>{if(d.son)return;if(d.tut){d.geri=(d.geri||0)+dt;d.p=Math.max(0,d.p-dt*.3);if(d.geri>.9)d.son='durdu';else bitti=false;return;}d.p+=d.hiz*dt;if(d.p>=1){d.son='girdi';}else bitti=false;});
 if(bitti){const ok=G.dalga.filter(d=>d.son==='durdu').length,top=G.dalga.length;G.ok+=ok;G.log.push(`${ok}/${top}`);if(G.no>=3)return hucumBitir();G.dalga=null;G.yazi=ok===top?'Dalga püskürtüldü!':'Bir kanatta surlara tırmandılar!';setTimeout(()=>{if(G)yeniDalga();},900);}}
function hucumBitir(){const c=G.c,q=Q(c),top=4;const oran=G.ok/top;G=null;cancelAnimationFrame(raf);
 if(q){q.ek+=(oran-.5)*.6;q.oyun219=1;q.bekle219=0;}S.svn219=null;try{krlKusatCoz(c);}catch(e){}
 S.son={metin:`Surlarda ${Math.round(oran*5)}/5 saldırıyı karşıladın. `+(S.mulk[c]&&S.mulk[c].kusat?'':((S.mulk[c]?`${CA(c)} hâlâ senin.`:`${CA(c)} düştü.`))),chg:[]};try{kaydet();}catch(e){}render();}
function hucumHTML(){return `<div class="k"><h3>⚔ Düşman hücumda!</h3><canvas class="sv2c" id="sv2h" width="720" height="480"></canvas><div class="sv2y" id="sv2y"></div>
 <div class="sv2b"><button data-sv2h="sol">⬅ Sol kanat</button><button data-sv2h="kapi">🚪 Kapı</button><button data-sv2h="sag">Sağ kanat ➡</button></div>
 <button class="sv2yag" data-sv2h="yag">🔥 Kızgın yağ (1)</button></div>`;}
function ov(h){let o=document.getElementById('sv219o');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sv219o';document.body.appendChild(o);o.innerHTML=h;}}
function dongu(){cancelAnimationFrame(raf);let son=performance.now();const f=now=>{const dt=Math.min(.05,(now-son)/1000);son=now;
  const cv=document.querySelector('#sv2h')||document.querySelector('canvas.sv2c');if(!cv||!S||(!S.svn219&&!G)){return;}
  if(G)adimG(dt);const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);try{manzara(ctx,G?G.c:S.svn219.c,now/1000,G);}catch(e){}
  if(G){const y=document.getElementById('sv2y');if(y)y.textContent=G.yazi||'';const yb=document.querySelector('[data-sv2h=yag]');if(yb)yb.disabled=!G.yag;}
  raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
/* ---------- ekrana bağla ---------- */
const _r=render;render=function(){const app=document.getElementById('app');const V=S&&S.svn219;
 if(V&&S.son&&!S.savas&&typeof S.son.metin==='string'){V.m=S.son.metin;S.son=null;}
 if(V&&S.ekran==='oyun'&&!S.savas&&!S.duello&&!S.son&&!S.olay161&&!S.konusma&&app){if(!Q(V.c)){S.svn219=null;return _r.apply(this,arguments);}const x=_r.apply(this,arguments);app.innerHTML=ekran();dongu();return x;}
 const x=_r.apply(this,arguments);
 try{/* kuşatılan şehrindeysen surlara çık düğmesi */if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.panel&&!S.aktif&&Q(S.sehir)&&app&&!app.querySelector('.sv2gir')){const w=app.querySelector('.win');if(w){w.insertAdjacentHTML('afterbegin',`<button class="sv2gir" data-sv2="gir">🛡 ${esc2(CA(S.sehir))} kuşatma altında · surlara çık</button>`);}}}catch(e){}
 return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sv2],[data-sv2h]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const k=b.dataset.sv2,h=b.dataset.sv2h;
 if(h){if(h==='yag')yag();else gonder(h);return;}
 if(k==='gir'){S.svn219={c:S.sehir,faz:Q(S.sehir)&&Q(S.sehir).bekle219?'hucum':'gun'};render();return;}
 if(k==='kapat'){S.svn219=null;cancelAnimationFrame(raf);render();return;}
 if(k==='hucum'){ov(hucumHTML());hucumBasla();dongu();const t=setInterval(()=>{if(!G){clearInterval(t);ov(null);}},300);return;}
 const V=S.svn219;if(!V)return;const m=is(V.c,k);if(k==='baskin'){render();return;}V.m=m;if(Q(V.c)&&Q(V.c).bekle219)V.faz='hucum';try{kaydet();}catch(e){}render();},true);
/* ---------- B) kuşatma kulesi + merdivenli hücum görüntüsü ---------- */
try{const _kh=kusHucum;kusHucum=function(){const K=S.kusatma;let eski=null;try{if(K&&K.motor214&&K.motor214.kule){eski=K.sur;K.sur=Math.max(0,K.sur*.55);}}catch(e){}const r=_kh.apply(this,arguments);try{if(eski!=null&&S.kusatma===K&&!K.bitti)K.sur=eski;}catch(e){}return r;};}catch(e){}
function kuleKur(){const K=S.kusatma;if(!K)return null;K.motor214=K.motor214||{};if(K.motor214.kule)return 'Kule zaten hazır.';if((S.stok.kereste||0)<20)return '🗼 Kuşatma kulesi için 20 kereste gerek.';S.stok.kereste-=20;K.motor214.kule=1;try{kusGun(4);}catch(e){}try{kazan('muhendis',10);}catch(e){}
 try{K.kayit.unshift('🗼 Dört günde deriyle kaplı bir kuşatma kulesi yükselttin. Hücumda surlara yanaşacak.');}catch(e){}return '🗼 Dört günde deriyle kaplı bir kuşatma kulesi yükselttin. Hücumda surların çok daha kolay aşılır.';}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ks219]');if(!b)return;ev.preventDefault();ev.stopPropagation();try{yap(kuleKur);}catch(e){}},true);
/* aletler sekmesine kule düğmesi */
const _r2=render;render=function(){const x=_r2.apply(this,arguments);try{const g=document.querySelector('.ks214 .ks2g');const on=document.querySelector('.ks214 .ks2t button.on');if(g&&on&&on.dataset.ks2t==='alet'&&!g.querySelector('[data-ks219]')){const K=S.kusatma,v=K&&K.motor214&&K.motor214.kule;
 g.insertAdjacentHTML('beforeend',`<button data-ks219="kule" ${v?'disabled':''}><b>🗼 Kuşatma kulesi</b><small>${v?'hazır · hücumda surlara yanaşır':'20 kereste · 4 gün · hücum çok kolaylaşır'}</small></button>`);}}catch(e){}return x;};
/* merdiven hücumu: kale önünde merdivenler ve kule */
let mgr=0;
function hucumSahne(){const o=document.getElementById('ks214o');const K=S.kusatma;if(!o||!K){mgr=0;return;}if(!o.querySelector('#ks2hc')){const bar=o.querySelector('.mgbar');if(!bar||!/Merdiven/.test(o.textContent)){mgr=requestAnimationFrame(hucumSahne);return;}bar.insertAdjacentHTML('beforebegin','<canvas id="ks2hc" width="720" height="480" style="width:100%;aspect-ratio:3/2;border-radius:10px;margin-bottom:8px;display:block"></canvas>');}
 const cv=o.querySelector('#ks2hc'),ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const t=performance.now()/1000;try{window.__kc216f.cephe(ctx,K,t,{bar:0});}catch(e){}
 const n=o.querySelectorAll('.mgs .ok,.mgs .tam').length;const mr=P('merdiven');const xs=[95,135,235,275];for(let i=0;i<n*1+Math.min(n,1);i++){const x=xs[i%4];if(mr)ctx.drawImage(mr,x-6,96,12,84);else{ctx.strokeStyle='#6a4a24';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,178);ctx.lineTo(x+4,96);ctx.stroke();}}
 if(K.motor214&&K.motor214.kule){const kp=P('kule');const xk=40+Math.min(1,(t%8)/6)*55;if(kp)ctx.drawImage(kp,xk-16,100,32,68);}
 ctx.fillStyle='#2a1208';for(let i=0;i<14;i++){const x=40+((i*29)%280),y=200+((i*7)%20);ctx.beginPath();ctx.arc(x,y-4,2,0,7);ctx.fill();ctx.fillRect(x-1.6,y-2,3.2,5);}
 mgr=requestAnimationFrame(hucumSahne);}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ks2="__hucum"]');if(b){cancelAnimationFrame(mgr);setTimeout(()=>{mgr=requestAnimationFrame(hucumSahne);},60);}},true);
const css=document.createElement('style');css.textContent=`
.sv219{padding:8px 10px}.sv219 h3{margin:0 0 6px}.sv2c{width:100%;aspect-ratio:3/2;border-radius:10px;border:1px solid rgba(224,179,84,.5);display:block}
.sv2s{display:flex;justify-content:space-between;font-size:13px;margin:6px 2px 3px}.sv2o{height:7px;border-radius:4px;background:#7a2a1e;overflow:hidden;margin:0 2px 6px}.sv2o i{display:block;height:100%;background:#5aa0d8}
.sv2m{font-size:13px;font-style:italic;border-left:2px solid #c9a227;padding-left:6px;margin:0 2px 6px;opacity:.9}
.sv2g{display:grid;grid-template-columns:1fr 1fr;gap:6px}.sv2g button{min-height:52px;border-radius:10px;border:1px solid rgba(224,179,84,.4);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;text-align:left;padding:5px 9px}
.sv2g button b{display:block;font-size:15px}.sv2g button small{display:block;font-size:11px;opacity:.75}.sv2g button:disabled{opacity:.4}
.sv2x{margin-top:8px;width:100%;min-height:40px;border-radius:10px;border:1px solid rgba(224,179,84,.35);background:none;color:#f3e2b8;font:inherit}
.sv2gir{display:block;width:100%;min-height:46px;margin:0 0 6px;border-radius:11px;border:1.5px solid #e0604a;background:linear-gradient(160deg,#7a1e14,#3a0e08);color:#fff;font:inherit;font-weight:800;font-size:15px;animation:sv2p 1.4s ease-in-out infinite}@keyframes sv2p{50%{box-shadow:0 0 12px #e0604a}}
#sv219o{position:fixed;inset:0;z-index:9810;background:rgba(6,4,2,.9);display:flex;align-items:center;justify-content:center;padding:8px}
#sv219o .k{width:100%;max-width:440px;background:#241a10;border:1px solid #c0281e;border-radius:14px;padding:10px;color:#f3e2b8;text-align:center}#sv219o h3{margin:0 0 6px;color:#ffb4a0}
.sv2y{min-height:20px;font-weight:800;font-size:15px;margin:6px 0;color:#ffe6a8}.sv2b{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.sv2b button{min-height:58px;border-radius:12px;border:1.5px solid #f0d37a;background:linear-gradient(160deg,#3a5a8a,#1a2a4a);color:#fff;font:inherit;font-weight:900;font-size:15px}
.sv2b button:active{transform:scale(.96)}.sv2yag{margin-top:8px;width:100%;min-height:46px;border-radius:11px;border:1.5px solid #ffb04a;background:linear-gradient(160deg,#b3561e,#6a2a0c);color:#fff;font:inherit;font-weight:900}.sv2yag:disabled{opacity:.35}`;document.head.appendChild(css);
})();

/* ================= ADIM 220: SİYASET — LORDLARI SAFINA ÇEK, İLTİCA, SAF DEĞİŞTİREN BEYLER =================
   Bannerlord'daki klan kopmaları ve lord kazanma:
   · Kendi devletin varken başka bir krallığın lordunun huzurunda "👑 Sancağıma katıl": ilişki, nam, devletinin gücü,
     hitabet ve teklif ettiğin kese ikna şansını belirler. Kabul ederse şehriyle birlikte sana geçer.
     Reddederse küser; efendisi de duyar.
   · İltica teklifleri: sana yakın duran (ilişki 50+) lordlar, efendileri zayıflayınca ya da seninle savaştayken
     kendiliğinden kapını çalabilir.
   · Yaşayan siyaset: savaştaki krallıklar arasında sınır beyleri zaman zaman saf değiştirir (haber akışına düşer).
   · Vasallık: sana küsen vasal krallıklar bağımsızlığını ilan edebilir. */
(function(){
if(typeof window==='undefined'||window.__sy220)return;window.__sy220=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const LA=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return 'Lord';}}};
const il=c=>{try{return (S.lordIliski&&S.lordIliski[c])||0;}catch(e){return 0;}};
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const haber=m=>{try{krlHaber(m);}catch(e){try{akisEkle(m);}catch(x){}}};
const HUKUMDAR=c=>/Padişah|Sultan|Şah\b|Kral|Çar\b|Doj|Doge|İmparator|Kaiser|Roi|Re\b|Han\b/i.test(LA(c)+' '+((CITY_EK[c]||{}).unvan||''));
function benimSehir(){try{return mulkler().length;}catch(e){return 0;}}
function sans(c,kese){const k=sahipOf(c);let D={};try{D=diplo(k);}catch(e){}const kral=(()=>{try{return Object.keys(CITIES).filter(x=>sahipOf(x)===k).length;}catch(e){return 5;}})();
 let p=.05+cl((il(c)-30)/140,0,.45)+cl(benimSehir()/40,0,.18)+cl((S.itibar||0)/20000,0,.12)+cl(((S.beceri&&S.beceri.hitabet)||0)/3000,0,.15);
 if(D.d==='savas')p+=.08;if(kral<=3)p+=.1;if(kese>=3000)p+=.18;else if(kese>=1000)p+=.09;if(HUKUMDAR(c))p=0;try{if(CITY_EK[c].b>=4)p*=.6;}catch(e){}
 return cl(p,0,.85);}
function devredil(c,neden){const eski=sahipOf(c);let b=2;try{b=CITY_EK[c].b||2;}catch(e){}S.sahip=S.sahip||{};S.mulk=S.mulk||{};
 S.sahip[c]='oyuncu';S.mulk[c]={garnizon:60+b*35,vergi:'orta',huzur:65,vali:null,alinan:S.gun,eski,eskiLord:(CITY_EK[c]||{}).lord,iltica:1};S.lordIliski[c]=100;
 if(S.hizmet&&S.hizmet.lord===c)S.hizmet=null;try{const D=diplo(eski);D.il=Math.max(-100,D.il-25);if(D.d!=='savas'&&R()<.5){D.d='savas';D.bas=S.gun;D.skor=0;haber(`⚔ ${KA(eski)}, ${ekTR(LA(c),'in')} ihanetine öfkelendi ve sana savaş açtı!`);}}catch(e){}
 try{itibarEkle(60+b*30);}catch(e){}try{lordUygula();}catch(e){}
 haber(`👑 ${LA(c)}, ${CA(c)} ile birlikte ${ekTR(KA(eski),'den')} ayrılıp ${(S.devlet&&S.devlet.ad)||S.ad} sancağına katıldı${neden?' ('+neden+')':''}.`);}
/* ---------- haftalık siyaset ---------- */
function haftalik(){
 /* AI krallıklar arası saf değiştirme */
 try{if(R()<.05){const savas=[];const K=krlKrallar();K.forEach(a=>K.forEach(b=>{if(a<b){try{if(window.__dn156&&window.__dn156.savas&&window.__dn156.savas(a,b))savas.push([a,b]);}catch(e){}}}));
  if(!savas.length&&K.length>1){const a=K[Math.floor(R()*K.length)],b=K.filter(x=>x!==a)[Math.floor(R()*(K.length-1))];savas.push([a,b]);}
  const [a,b]=savas[Math.floor(R()*savas.length)];const La=Object.keys(CITIES).filter(c=>sahipOf(c)===a&&!HUKUMDAR(c));const Lb=Object.keys(CITIES).filter(c=>sahipOf(c)===b);
  if(La.length>=3&&Lb.length){const sinir=La.map(c=>[c,Math.min(...Lb.map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((x,y)=>x[1]-y[1])[0];
   if(sinir&&sinir[1]<25){const c=sinir[0];S.sahip=S.sahip||{};S.sahip[c]=b;haber(`🔀 ${LA(c)}, ${CA(c)} ile ${ekTR(KA(a),'den')} koptu ve ${ekTR(KA(b),'ye')} bağlılık yemini etti.`);}}}}catch(e){}
 /* iltica teklifleri (oyuncunun devleti varken) */
 try{if(S.devlet&&!S.ilt220){const L=Object.keys(CITIES).filter(c=>{const k=sahipOf(c);return k!=='oyuncu'&&il(c)>=50&&!HUKUMDAR(c);});
  for(const c of L){if(S.gun-((S.ilt220son||{})[c]||-999)<120)continue;if(R()<sans(c,0)*.25){S.ilt220={c};S.ilt220son=S.ilt220son||{};S.ilt220son[c]=S.gun;break;}}}}catch(e){}
 /* küsen vasallar bağımsızlık ilan eder */
 try{Object.keys(S.diplo||{}).forEach(k=>{const D=S.diplo[k];if(D.vasal&&D.il<-20&&R()<.12){D.vasal=false;D.d='baris';D.il=Math.max(-100,D.il-10);haber(`🏳 ${KA(k)} vasallığını bozdu ve bağımsızlığını ilan etti!`);}});}catch(e){}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===3)haftalik();}catch(e){}return r;};}catch(e){}
function teklif(c,kese){if(!S.devlet)return 'Önce kendi devletini kurmalısın.';if(sahipOf(c)==='oyuncu')return null;if(HUKUMDAR(c))return `${LA(c)} bir hükümdar; sancağını kimseye vermez.`;
 S.yk220=S.yk220||{};if(S.gun-(S.yk220[c]||-99)<30)return `${LA(c)} bu konuyu ${30-(S.gun-S.yk220[c])} gün daha konuşmak istemiyor.`;S.yk220[c]=S.gun;
 if(kese>S.para)return 'Kesen bu teklife yetmiyor.';const p=sans(c,kese);try{kazan('hitabet',6);}catch(e){}
 if(R()<p){S.para-=kese;devredil(c,kese?`${fk(kese)} akçe`:'');return `“${S.devlet.ad} sancağı altında daha güçlü olacağız.” ${LA(c)} elini öptü: ${CA(c)} artık senin!`;}
 S.lordIliski[c]=Math.max(-100,il(c)-10);try{const D=diplo(sahipOf(c));D.il=Math.max(-100,D.il-8);}catch(e){}
 return `${LA(c)} başını iki yana salladı: “Efendime verdiğim sözü bozamam.” Küstü (ilişki −10); efendisi de bu teklifi duyacak.`;}
window.__sy220f={sans,teklif,haftalik,devredil};
if(typeof document==='undefined'||!document.body)return;
/* ---------- lord paneline düğme ---------- */
const css=document.createElement('style');css.textContent=`
.sy2b{display:block;width:100%;min-height:48px;margin:6px 0;border-radius:11px;border:1.5px solid #e8c25a;background:linear-gradient(160deg,#5a3a10,#2a1a06);color:#ffe6a8;font:inherit;font-weight:800;font-size:15px;text-align:left;padding:6px 12px}.sy2b small{display:block;font-weight:600;font-size:11px;opacity:.8}
#sy220{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#sy220 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}
#sy220 h3{margin:0 0 6px;font-size:19px}#sy220 p{font-size:15px;line-height:1.45;margin:6px 0 12px}#sy220 .b{display:flex;flex-direction:column;gap:7px}
#sy220 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#sy220 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}#sy220 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('sy220');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sy220';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
let PANEL=null;
function teklifHTML(c){const s0=Math.round(sans(c,0)*100),s1=Math.round(sans(c,1000)*100),s3=Math.round(sans(c,3000)*100);
 return `<div class="k"><h3>👑 ${ekTR(LA(c),'yi')} sancağına çağır</h3><p>${CA(c)} şehriyle birlikte ${ekTR(KA(sahipOf(c)),'den')} ayrılıp ${S.devlet.ad} sancağına geçmesini istiyorsun. Gönlünü ne çelecek?</p><div class="b">
 <button data-sy="0">🗣 Sadece sözle<small>şans ≈%${s0}</small></button><button data-sy="1000" ${S.para<1000?'disabled':''}>💰 1.000 akçe hediye<small>şans ≈%${s1}</small></button><button data-sy="3000" ${S.para<3000?'disabled':''}>💰 3.000 akçe ve tımar sözü<small>şans ≈%${s3}</small></button><button data-sy="vazgec">Vazgeç</button></div></div>`;}
function ilticaHTML(c){return `<div class="k"><h3>📜 Gizli bir mektup</h3><p>${CA(c)} beyi ${LA(c)} yazıyor: “${KA(sahipOf(c))} bizi kendi kaderimize bıraktı. ${S.devlet.ad} sancağı altında yer verirsen, şehrimle birlikte sana katılırım.”</p><div class="b"><button data-syi="kabul">🤝 Kabul et<small>${CA(c)} senin olur · ${KA(sahipOf(c))} öfkelenir</small></button><button data-syi="ret">✋ Reddet<small>ilişki −5</small></button></div></div>`;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sy],[data-syi],[data-sy2]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.sy2){PANEL=S.sehir;ov(teklifHTML(S.sehir));return;}
 if(b.dataset.sy){const v=b.dataset.sy;const c=PANEL;ov(null);PANEL=null;if(v==='vazgec'||!c)return;const m=teklif(c,+v);if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 if(b.dataset.syi){const I=S.ilt220;S.ilt220=null;ov(null);if(!I)return;const c=I.c;if(sahipOf(c)==='oyuncu'){render();return;}
  if(b.dataset.syi==='kabul'){devredil(c,'iltica');S.son={metin:`${LA(c)} ${CA(c)} kapılarını sancağına açtı.`,chg:[]};}else{S.lordIliski[c]=Math.max(-100,il(c)-5);}
  try{kaydet();}catch(e){}render();}},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.kov218||S.svn219||document.getElementById('bl208')||document.getElementById('sr210'));
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&S.panel==='lord'&&S.devlet&&sahipOf(S.sehir)!=='oyuncu'&&!HUKUMDAR(S.sehir)){const w=document.querySelector('#app .win');if(w&&!w.querySelector('[data-sy2]')){const h=w.querySelector('h3');const s=Math.round(sans(S.sehir,0)*100);
  (h||w.firstChild)&&(h?h.insertAdjacentHTML('afterend',`<button class="sy2b" data-sy2="1">👑 Sancağıma katıl<small>${CA(S.sehir)} şehriyle birlikte · şans ≈%${s} (keseyle artar)</small></button>`):0);}}
 if(S&&S.ilt220&&S.ekran==='oyun'&&!mesgul())ov(ilticaHTML(S.ilt220.c));else if(!PANEL&&document.getElementById('sy220')&&!(S&&S.ilt220))ov(null);
}catch(e){if(window.console)console.error('sy220',e);}return x;};
})();

/* ================= ADIM 221: SÖYLENTİ ↔ KESİN BİLGİ =================
   Her haberin başında bir güven işareti:
     🟢 kesin (kendi gözünle, kendi işin, kendi topraklarında) · 🔵 rapor (tüccar, ulak, gerçek dünya olayı)
     🟡 söylenti (han, sokak, uzak diyarlardan laf) · 🔴 asılsız çıktı
   · Uzak diyarlardan gelen dünya lafları söylentidir; bir kısmı sonradan asılsız çıkar ("🔴 Asılsız çıktı: …"),
     bir kısmı doğrulanır (işaret 🟢 olur).
   · Olayın geçtiği şehir görüş mesafendeyse (ya da senin şehrinse) bir derece daha güvenilir sayılır.
   · Hancının dedikoduları da 🟡 ile gelir (eski doğru/yalan sınaması aynen sürer).
   · Bildirim akışına dokununca 📰 Haberler açılır: işarete göre süz, sayfa sayfa oku.
   Sonraki istihbarat modülleri window.__bil221.ek(fn) ile seviye ekleyebilir. */
(function(){
if(typeof window==='undefined'||window.__bil221)return;
const DOT=['🔴','🟡','🔵','🟢'],AD=['asılsız','söylenti','rapor','kesin'];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const EK=[];let URET=0;
function konum(){try{if(S.poz218)return S.poz218;const C=CITIES[S.sehir];return C?{x:C.x,y:C.y}:null;}catch(e){return null;}}
let ADL=null;function adlar(){if(!ADL){ADL=Object.keys(CITIES).map(c=>[c,CITIES[c].ad]).filter(a=>a[1]&&a[1].length>2).sort((a,b)=>b[1].length-a[1].length);}return ADL;}
function sehirlerde(m){const r=[];for(const [c,ad] of adlar()){if(m.indexOf(ad)>=0)r.push(c);if(r.length>=3)break;}return r;}
function seviye(m,t,uret){if(t==='oyuncu')return 3;let e=uret?1:2;const L=sehirlerde(m);
 try{if(L.some(c=>sahipOf(c)==='oyuncu'))return 3;}catch(e_){}
 const p=konum();if(p&&L.length){const r=18+(((S.beceri&&S.beceri.izsurme)||0)/100);const d=Math.min(...L.map(c=>Math.hypot(CITIES[c].x-p.x,CITIES[c].y-p.y)));if(d<=r)e++;}
 for(const f of EK){try{e=f(e,m,t,L)??e;}catch(x){}}
 return cl(e,1,3);}
const tem=m=>String(m).replace(/^(🔴|🟡|🔵|🟢)\s/,'');
function isaretle(x,e){x.e=e;x.m=DOT[e]+' '+tem(x.m);}
/* ---------- akışa işaret ---------- */
try{const _u=akisUret;akisUret=function(){URET++;try{return _u.apply(this,arguments);}finally{URET--;}};}catch(e){}
try{const _a=akisEkle;akisEkle=function(m,t){if(typeof m!=='string'||!S)return _a.apply(this,arguments);
 const e=seviye(tem(m),t,URET>0);const r=_a.call(this,DOT[e]+' '+tem(m),t);
 try{const x=S.akis&&S.akis[0];if(x){x.e=e;if(URET>0&&e===1&&!/^(☠|Asılsız)/.test(tem(m))){const B=S.bil221=S.bil221||{q:[]};
  const R=Math.random();if(R<.15)B.q.push({gun:S.gun+7+Math.floor(Math.random()*14),m:tem(m),yalan:1});else if(R<.4)B.q.push({gun:S.gun+5+Math.floor(Math.random()*10),m:tem(m)});if(B.q.length>20)B.q=B.q.slice(-20);}}}catch(x){}
 return r;};}catch(e){}
function kuyruk(){const B=S.bil221;if(!B||!B.q||!B.q.length)return;const kal=[];
 for(const q of B.q){if(S.gun<q.gun){kal.push(q);continue;}const x=(S.akis||[]).find(a=>tem(a.m)===q.m);
  if(q.yalan){if(x)isaretle(x,0);const kisa=q.m.length>90?q.m.slice(0,88)+'…':q.m;URET++;try{akisEkle('Asılsız çıktı: '+kisa.replace(/^\S+\s/,''),'dunya');}finally{URET--;}const y=S.akis&&S.akis[0];if(y)isaretle(y,0);}
  else if(x&&x.e>0)isaretle(x,3);}
 B.q=kal;}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{kuyruk();}catch(e){}return r;};}catch(e){}
/* ---------- hancı dedikodusu ---------- */
try{const _d=dedikoduUret;dedikoduUret=function(){const m=_d.apply(this,arguments);return typeof m==='string'?'🟡 '+m:m;};}catch(e){}
window.__bil221={DOT,AD,seviye,ek:f=>EK.push(f),tem};
/* ---------- akış sayfasında işaret açıklaması ---------- */
try{const _h=akisHTML;akisHTML=function(){let h=_h.apply(this,arguments);return h.replace('<div class="akisliste">',`<p class="note bl2ac">${[3,2,1,0].map(i=>DOT[i]+' '+AD[i]).join(' · ')} <button class="bl2b" data-bl221="ac">📰 Süz</button></p><div class="akisliste">`);};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`
.bl2b{min-height:30px;padding:2px 10px;border-radius:9px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:13px;font-weight:700}
#bl221{position:fixed;inset:0;z-index:9740;background:rgba(8,5,2,.82);display:flex;align-items:center;justify-content:center;padding:12px}
#bl221 .k{width:100%;max-width:440px;max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:#211810;border:1px solid #c9a227;border-radius:14px;padding:12px;color:#f3e2b8}
#bl221 h3{margin:0 0 8px;font-size:19px;text-align:center}
#bl221 .c{display:flex;gap:5px;margin-bottom:8px}#bl221 .c button{flex:1;min-height:36px;border-radius:9px;border:1px solid rgba(201,162,39,.4);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:11px;font-weight:700;padding:0 2px;white-space:nowrap;overflow:hidden}#bl221 .c button.on{background:#6a4a14;border-color:#e8c25a}
#bl221 .l{flex:1;min-height:0;overflow:hidden}#bl221 .l p{margin:0 0 7px;font-size:13px;line-height:1.35;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.04)}#bl221 .l p small{opacity:.65;margin-right:4px}
#bl221 .a{display:flex;gap:6px;align-items:center;margin-top:6px}#bl221 .a button{min-height:42px;border-radius:10px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px;padding:0 14px}#bl221 .a .s{flex:1;text-align:center;font-weight:700}`;document.head.appendChild(css);
const V={f:-1,s:0};const SAY=()=>innerHeight<760?5:6;
function liste(){return (S.akis||[]).filter(x=>V.f<0||(x.e??2)===V.f);}
function ciz(){let o=document.getElementById('bl221');if(!o){o=document.createElement('div');o.id='bl221';document.body.appendChild(o);}
 const L=liste(),n=SAY(),sy=Math.max(1,Math.ceil(L.length/n));V.s=cl(V.s,0,sy-1);
 const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 o.innerHTML=`<div class="k"><h3>📰 Haberler</h3><div class="c">${[[-1,'Tümü'],[3,DOT[3]],[2,DOT[2]],[1,DOT[1]],[0,DOT[0]]].map(([v,a])=>`<button class="${V.f===v?'on':''}" data-bl221="f" data-v="${v}">${a}${v>=0?' '+AD[v]:''}</button>`).join('')}</div>
 <div class="l">${L.slice(V.s*n,V.s*n+n).map(x=>`<p><small>${x.gun}. gün</small>${e(String(x.m).replace(/<[^>]+>/g,'')).slice(0,170)}</p>`).join('')||'<p>Bu işarette haber yok.</p>'}</div>
 <div class="a"><button data-bl221="g" ${V.s<=0?'disabled':''}>‹</button><span class="s">${V.s+1}/${sy}</span><button data-bl221="i" ${V.s>=sy-1?'disabled':''}>›</button><button data-bl221="k">Kapat</button></div></div>`;}
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 if(t.closest('#hb212')&&t.closest('#hb212>div')){ev.preventDefault();ev.stopPropagation();V.f=-1;V.s=0;ciz();return;}
 const b=t.closest('[data-bl221]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.bl221;
 if(a==='ac'){V.f=-1;V.s=0;ciz();}else if(a==='f'){V.f=+b.dataset.v;V.s=0;ciz();}else if(a==='g'){V.s--;ciz();}else if(a==='i'){V.s++;ciz();}
 else if(a==='k'){const o=document.getElementById('bl221');if(o)o.remove();}},true);
})();

/* ================= ADIM 222: MEVSİMSEL LOJİSTİK VE COĞRAFYA =================
   · Kışın dağ geçitleri karla kapanabilir (Balkanlar, Alpler, Karpatlar, Toros, Doğu Anadolu, Zagros).
     Kapalı bir geçitten geçen yola çıkarken kart: ↪ Dolaş (yol çok uzar) · ⛰ Zorla geç (askerinin bir kısmını
     kara ve soğuğa verirsin; İaşe ve levazımcı yoldaş kaybı azaltır) · Vazgeç.
     Açık geçitler de kışın karlıdır: yol biraz uzar.
   · İlkbaharda nehirler taşabilir (Tuna, Dinyeper, İdil, Fırat-Dicle): o yoldan geçen sefer uzar.
   · Kışın deniz yolu fırtınalıdır, yazın çöl yolu (Suriye çölü, Sina) sıcaktır: ikisi de uzar.
   · Haritada ❄ kapalı geçit, 🌊 taşkın işaretleri; kapanma ve taşma haberleri bildirim akışına düşer.
   · Lord orduları da kışın kapalı geçitlerde yavaşlar. */
(function(){
if(typeof window==='undefined'||window.__cg222)return;window.__cg222=1;
const Z=[
 {id:'balkan',ad:'Balkan geçitleri',t:'dag',p:[[137,113,9],[120,107,6]]},
 {id:'alp',ad:'Alp geçitleri',t:'dag',p:[[75,88,10]]},
 {id:'karpat',ad:'Karpat geçitleri',t:'dag',p:[[118,78,9]]},
 {id:'toros',ad:'Gülek Boğazı (Toros)',t:'dag',p:[[195,147,8]]},
 {id:'kafkas',ad:'Doğu Anadolu dağları',t:'dag',p:[[247,134,11]]},
 {id:'zagros',ad:'Zagros geçitleri',t:'dag',p:[[262,158,8]]},
 {id:'tuna',ad:'Tuna',t:'nehir',p:[[95,83,6],[107,93,6],[125,104,6],[150,103,6]]},
 {id:'dinyeper',ad:'Dinyeper',t:'nehir',p:[[168,62,6],[176,80,6]]},
 {id:'idil',ad:'İdil',t:'nehir',p:[[275,55,6],[272,75,6]]},
 {id:'firat',ad:'Fırat ve Dicle',t:'nehir',p:[[228,150,8]]},
 {id:'suriye',ad:'Suriye çölü',t:'col',p:[[228,170,15]]},
 {id:'sina',ad:'Sina çölü',t:'col',p:[[185,180,7]]}];
const R=Math.random;
const mev=()=>{try{return mevsim();}catch(e){return 'yaz';}};
const G=()=>{const c=S.cog222=S.cog222||{};c.kapali=c.kapali||{};c.tasma=c.tasma||{};return c;};
function segD(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));}
function kesen(A,B){return Z.filter(z=>z.p.some(([x,y,r])=>segD(x,y,A.x,A.y,B.x,B.y)<=r));}
function durum(A,B,deniz,mod){const c=G(),m=mev(),L=kesen(A,B);let f=1;const not=[],kap=[];
 for(const z of L){
  if(z.t==='dag'){if((c.kapali[z.id]||0)>S.gun){kap.push(z);if(mod!=='zorla'){f*=1.7;not.push(`⛰ ${z.ad} karla kapalı · dolaşıyorsun`);}else not.push(`⛰ ${z.ad} kapalı · zorla geçiyorsun`);}
   else if(m==='kis'){f*=1.15;not.push(`❄ ${z.ad} karlı`);}}
  else if(z.t==='nehir'&&(c.tasma[z.id]||0)>S.gun){f*=1.5;not.push(`🌊 ${z.ad} taştı`);}
  else if(z.t==='col'&&m==='yaz'){f*=1.2;not.push(`☀ ${z.ad} kavuruyor`);}}
 if(deniz&&m==='kis'){f*=1.3;not.push('🌊 Kış denizi fırtınalı');}
 return {f:Math.min(f,3),not,kap};}
function nokta(h){const yer=YER[h]&&!CITIES[h]?YER[h]:null;return yer||CITIES[h];}
function bas(){try{if(S.poz218)return S.poz218;return CITIES[S.sehir];}catch(e){return null;}}
/* ---------- yol süresi ---------- */
try{const _yb=yolBilgi;yolBilgi=function(hedef){const YB=_yb.apply(this,arguments);try{const A=bas(),B=nokta(hedef);if(!A||!B||!YB)return YB;
 const D=durum(A,B,YB.deniz,G().mod);YB.cog222=D;if(D.f>1.001){const g0=YB.g;YB.g=Math.max(1,Math.round(g0*D.f));YB.gider=Math.ceil((YB.gider||0)*YB.g/Math.max(1,g0));}}catch(e){}return YB;};}catch(e){}
/* ---------- yola çıkarken kapalı geçit kartı ---------- */
let BEKLE=null;
try{const _yo=yolaBasla;yolaBasla=function(zorla){let D=null;try{const yer=S.hedefYer&&YER[S.hedefYer]?YER[S.hedefYer]:null,to=yer?yer.id:S.hedef;const A=bas(),B=to&&nokta(to);if(A&&B)D=durum(A,B,false,'zorla');}catch(e){}
 const c=G();
 if(D&&D.kap.length&&!c.mod){if(typeof process!=='undefined'&&process.versions&&process.versions.node){c.mod='dolas';}
  else{BEKLE={zorla,ad:D.kap.map(z=>z.ad).join(', ')};kart();return;}}
 const mod=c.mod;const r=_yo.apply(this,arguments);c.mod=null;
 try{if(S.aktif&&S.aktif.tur==='yol'){if(mod)S.aktif.cog222=mod;const YB=yolBilgi(S.aktif.yer||S.aktif.to);if(YB&&YB.cog222&&YB.cog222.not.length){try{toast(YB.cog222.not.slice(0,2).join(' · '));}catch(e){}}}}catch(e){}
 return r;};}catch(e){}
try{const _b=bitir;bitir=function(){const a=S&&S.aktif;const r=_b.apply(this,arguments);try{if(a&&a.tur==='yol'&&a.cog222==='zorla'){const n=orduSay();if(n>0){
 const iase=((S.beceri&&S.beceri.iase)||0)/1000,lev=(S.yoldas||[]).some(y=>y.uzm==='iase'||y.rol173==='levazim')?0.4:0;
 const oran=Math.max(.02,(.05+R()*.1)*(1-iase*.6)*(1-lev));const k=askerKayip(Math.max(1,Math.round(n*oran)));
 try{gunlukYaz(`⛰ Karlı geçitte ${k} askerini soğuğa ve uçurumlara verdin.`);}catch(e){}try{toast(`⛰ Geçitte ${k} asker kaybettin`);}catch(e){}}}}catch(e){}return r;};}catch(e){}
/* ---------- haftalık: geçit kapanır, nehir taşar; lord orduları yavaşlar ---------- */
function hafta(){const c=G(),m=mev();
 for(const z of Z){
  if(z.t==='dag'&&m==='kis'&&(c.kapali[z.id]||0)<=S.gun&&R()<.4){c.kapali[z.id]=S.gun+14+Math.floor(R()*15);try{akisEkle(`🌨 ${z.ad} karla kapandı; kervanlar ve ordular dolaşmak zorunda.`,'dunya');}catch(e){}}
  if(z.t==='nehir'&&m==='ilkbahar'&&(c.tasma[z.id]||0)<=S.gun&&R()<.25){c.tasma[z.id]=S.gun+7+Math.floor(R()*8);try{akisEkle(`🌊 ${z.ad} taştı; köprüler su altında, yollar çamur.`,'dunya');}catch(e){}}}
 for(const k of Object.keys(c.kapali))if(c.kapali[k]<=S.gun)delete c.kapali[k];
 for(const k of Object.keys(c.tasma))if(c.tasma[k]<=S.gun)delete c.tasma[k];}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S.gun%7===5)hafta();
 const c=G();if(Object.keys(c.kapali).length&&S.npc169&&S.npc169.or){for(const o of S.npc169.or){const A=CITIES[o.from],B=CITIES[o.to];if(!A||!B||o.t==null)continue;
  if(kesen(A,B).some(z=>(c.kapali[z.id]||0)>S.gun)&&R()<.5)o.t=Math.max(0,o.t-0.5/Math.max(1,o.gun||5));}}}catch(e){}return r;};}catch(e){}
window.__cg222f={Z,kesen,durum,hafta};
/* ---------- haritada işaret (DOM; harita önbelleğinden bağımsız) ---------- */
function isaretSVG(){const c=G();let s='';for(const z of Z){const kp=(c.kapali[z.id]||0)>S.gun,ts=(c.tasma[z.id]||0)>S.gun;if(!kp&&!ts)continue;const [x,y]=z.p[0];
 s+=`<circle cx="${x}" cy="${y}" r="3.2" fill="${kp?'#e8f0ff':'#bfe0ff'}" stroke="${kp?'#5a7aa8':'#2a6ab0'}" stroke-width=".5" opacity=".92"/><text x="${x}" y="${y+1.25}" font-size="3.4" text-anchor="middle">${kp?'❄':'🌊'}</text>`;}return s;}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#cg222{position:fixed;inset:0;z-index:9745;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#cg222 .k{width:100%;max-width:420px;background:#1d2230;border:1px solid #9ab4d8;border-radius:14px;padding:14px;color:#e8eef8;text-align:center}#cg222 h3{margin:0 0 6px;font-size:19px}#cg222 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#cg222 .b{display:flex;flex-direction:column;gap:7px}#cg222 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(154,180,216,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#cg222 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const sv=document.querySelector('.harkap svg');if(sv&&S&&S.cog222){const h=isaretSVG();let g=sv.querySelector('g.cg222');if(!h){if(g)g.remove();}else{if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','cg222');g.setAttribute('pointer-events','none');}if(g.dataset.h!==h){g.innerHTML=h;g.dataset.h=h;}if(g.parentNode!==sv||sv.lastChild!==g)sv.appendChild(g);}}}catch(e){}return x;};
function kart(){let o=document.getElementById('cg222');if(!o){o=document.createElement('div');o.id='cg222';document.body.appendChild(o);}
 let gd='?',gz='?';try{const c=G();c.mod='dolas';const y1=yolBilgi(S.hedefYer||S.hedef);c.mod='zorla';const y2=yolBilgi(S.hedefYer||S.hedef);c.mod=null;gd=y1.g;gz=y2.g;}catch(e){G().mod=null;}
 o.innerHTML=`<div class="k"><h3>⛰ Geçit karla kapalı</h3><p>${BEKLE.ad} kar altında. Rehberler başını sallıyor: "Bu mevsimde oradan ordu geçmez, efendi."</p><div class="b">
 <button data-cg="dolas">↪ Dolaş<small>yol ${gd} gün · kayıp yok</small></button><button data-cg="zorla">⛰ Zorla geç<small>yol ${gz} gün · askerinin %5–15'i soğuğa gider (İaşe azaltır)</small></button><button data-cg="vaz">Vazgeç</button></div></div>`;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-cg]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const v=b.dataset.cg,o=document.getElementById('cg222');if(o)o.remove();const B=BEKLE;BEKLE=null;if(v==='vaz'||!B)return;G().mod=v;try{yolaBasla(B.zorla);}catch(e){G().mod=null;}},true);
})();

/* ================= ADIM 223: ZİNCİRLEME PANİK =================
   Konuşlandırmadaki her bölgenin (sol kanat, ön merkez, sağ kanat, arka) ayrı morali var.
   · Her turda kayıplar ve düşmanın niyeti bölgeleri farklı sarsar: kanattan dolanma kanatları, ok yağmuru
     piyadeyi, yığın hücum merkezi vurur. İyi emir bütün bölgeleri toparlar, kötü emir sarsar.
   · Bölge morali 25'in altına düşerse o bölge DAĞILIR: içindeki birlikler savaşmaz, komşu bölgeler −15 sarsılır,
     kanat çökerse arka da −10 (zincirleme panik).
   · Sen (⚑) bir bölgedeysen o bölge daha geç dağılır (eşik 15) ve daha az sarsılır; yoldaşlar da biraz tutar.
   · 📯 Toparla: bir tur harcar; Hitabet ve Taktik şansı artırır, yorgunluk azaltır. Başarırsa bölge 45 moralle döner.
   · Aynı korku düşmanda da var: düşman morali 30'un altına inince safları çözülür, vuruşların +%15 etkili olur. */
(function(){
if(typeof window==='undefined'||window.__pn223)return;window.__pn223=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));const ZN=['sol','on','sag','arka'];
const KOM={sol:['on'],sag:['on'],on:['sol','sag','arka'],arka:['on']};
const AD={sol:'Sol kanat',on:'Ön merkez',sag:'Sağ kanat',arka:'Arka saf'};
function dolu(sv){const D=sv.diz217||{},o={};for(const u of ['piyade','okcu','suvari']){const z=D[u];if(z&&ZN.includes(z))(o[z]=o[z]||[]).push(u);}return o;}
function P(sv){if(!sv.pan223){const m=cl((S.asker&&S.asker.moral)||70,30,100);sv.pan223={m:{sol:m,on:m,sag:m,arka:m},k:{}};}return sv.pan223;}
function oran(){try{return orduOran();}catch(e){return {piyade:.5,okcu:.25,suvari:.25};}}
function kacanPay(sv){const p=sv.pan223;if(!p)return 0;const d=dolu(sv),o=oran();let f=0;for(const z in p.k)if(p.k[z]&&d[z])for(const u of d[z])f+=o[u]||0;return cl(f,0,.75);}
/* güç: dağılan birlikler savaşmaz; düşman çözülürse vuruş artar */
try{const _g=orduGucHam;orduGucHam=function(){let v=_g.apply(this,arguments);try{const sv=S&&S.savas;if(sv&&!sv.bitti&&sv.pan223){v*=1-kacanPay(sv);if((sv.dmoral||100)<30)v*=1.15;}}catch(e){}return v;};}catch(e){}
function guncelle(sv){const p=P(sv),d=dolu(sv),s=sv.son||{},D=sv.diz217||{};const kb=s.bk||0,top=Math.max(1,(S.asker&&S.asker.sayi||0)+kb);
 const taban=kb/top*120;const L=[];
 for(const z of ZN){if(!d[z]||p.k[z])continue;let dm=taban;
  if(s.n==='kanat'&&(z==='sol'||z==='sag'))dm*=1.6;if(s.n==='ok'&&d[z].includes('piyade'))dm*=1.3;if(s.n==='hucum'&&z==='on')dm*=1.5;if(s.n==='siper')dm*=.6;
  dm+=s.kotu?8:s.iyi?-6:1;if(D.sen===z)dm*=.6;else if(D.yoldas===z)dm*=.8;
  p.m[z]=cl(p.m[z]-dm,0,100);}
 for(const z of ZN){if(!d[z]||p.k[z])continue;const esik=D.sen===z?15:25;if(p.m[z]<esik){p.k[z]=1;L.push(z);}}
 for(const z of L){sv.kayit.push(`⚠ ${AD[z]} dağıldı! Askerler silahlarını atıp kaçıyor.`);try{S.asker.moral=cl(S.asker.moral-6,0,100);}catch(e){}
  for(const k of KOM[z])if(d[k]&&!p.k[k])p.m[k]=cl(p.m[k]-15,0,100);if((z==='sol'||z==='sag')&&d.arka&&!p.k.arka)p.m.arka=cl(p.m.arka-10,0,100);
  for(const k of ZN){if(!d[k]||p.k[k])continue;const e2=D.sen===k?15:25;if(p.m[k]<e2){p.k[k]=1;sv.kayit.push(`⚠ Panik yayıldı: ${AD[k]} de çözüldü!`);}}}
 if((sv.dmoral||100)<30&&!p.dc){p.dc=1;sv.kayit.push('🏳 Düşmanın safları çözülüyor! Vuruşların daha etkili.');}}
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;const id0=sv&&sv.son?sv.son.id:0;const r=_e.apply(this,arguments);
 try{const s2=S.savas;if(s2&&s2.diz217&&s2.faz!=='konus'&&s2.son&&s2.son.id!==id0&&!s2.bitti)guncelle(s2);}catch(e){}return r;};}catch(e){}
function toparla(){const sv=S.savas;if(!sv||sv.bitti||!sv.pan223)return null;const p=sv.pan223,d=dolu(sv);
 const z=ZN.filter(z=>p.k[z]&&d[z]).sort((a,b)=>(a==='on'?-1:0)-(b==='on'?-1:0))[0];if(!z)return null;
 const sans=cl(.3+((S.beceri.hitabet||0)+(S.beceri.taktik||0))/2400-(sv.yor217||0)/250+((sv.diz217||{}).sen===z?.15:0),.1,.85);
 sv.tur=(sv.tur||0)+1;sv.yor217=cl((sv.yor217||0)+6,0,90);try{kazan('hitabet',3);}catch(e){}
 if(Math.random()<sans){p.k[z]=0;p.m[z]=45;sv.kayit.push(`📯 Borazanlar öttü, sancak kalktı: ${AD[z]} yeniden saf tuttu.`);try{S.asker.moral=cl(S.asker.moral+4,0,100);}catch(e){}}
 else{for(const k of ZN)if(d[k]&&!p.k[k])p.m[k]=cl(p.m[k]-5,0,100);sv.kayit.push(`📯 Toparlamaya çalıştın ama kaçanlar dinlemedi.`);}
 try{kaydet();}catch(e){}render();return true;}
window.__pn223f={guncelle,toparla,kacanPay,dolu};
/* ---------- savaş ekranında bölge moral çubukları + Toparla ---------- */
try{const _st=savasTamHTML;savasTamHTML=function(){let h=_st.apply(this,arguments);try{const sv=S.savas;if(sv&&sv.diz217&&sv.faz!=='konus'&&!sv.bitti){const p=P(sv),d=dolu(sv);
 const IK={sol:'⬅',on:'⬆',sag:'➡',arka:'⬇'};
 const bar=ZN.filter(z=>d[z]).map(z=>{const m=Math.round(p.m[z]),k=p.k[z];return `<span class="pn2z${k?' k':''}">${IK[z]}<i><u style="width:${k?100:m}%;background:${k?'#a02a20':m<40?'#e0604a':m<65?'#e8c25a':'#7ad48a'}"></u></i></span>`;}).join('');
 const kac=ZN.some(z=>p.k[z]&&d[z]);
 const s=`<div class="pn2st">${bar}${kac?'<button class="pn2b" data-pn223="1">📯 Toparla</button>':''}</div>`;
 if(h.indexOf('class="kn2st"')>=0)h=h.replace(/(<div class="kn2st">[\s\S]*?<\/span><\/div>)/,'$1'+s);}}catch(e){}return h;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.pn2st{display:flex;gap:5px;align-items:center;padding:0 6px;margin:1px 0 2px;font-size:11px;color:#f3e2b8}
.pn2z{flex:1;display:flex;align-items:center;gap:3px;min-width:0}.pn2z i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;display:block}.pn2z u{display:block;height:100%}
.pn2z.k{animation:pn2y .8s infinite}@keyframes pn2y{50%{opacity:.35}}
.pn2b{flex:none;min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #e8c25a;background:#6a2a14;color:#ffe6a8;font:inherit;font-weight:800;font-size:13px}`;document.head.appendChild(css);
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-pn223]');if(!b)return;ev.preventDefault();ev.stopPropagation();toparla();},true);
})();

/* ================= ADIM 224: KALICI SAKATLIK VE SAVAŞ TRAVMASI =================
   · Savaşta yenilirken ya da göğüs göğüse çarpışmada yaralanınca, ciddi düellolarda (arena ve turnuva hariç)
     yenilince kalıcı bir yara alabilirsin. Kart gelir: "Bırak sarsınlar" (yara kalıcı) ya da "Riskli tedavi"
     (Hekimlik ve hekim yoldaş şansı artırır; tutmazsa yara kalır, travma artar).
     🦯 Göz: kişisel güç −%8, düşman niyetini okuma −%10 · 💪 Kol: kişisel güç −%15
     🦵 Bacak: yolculuk +%10 · 🩹 Yüz yarası: korkutucu görünüm (korku +, yalnız görüntü)
   · Hekimlik 300'ü geçince sakatlanma ihtimali yarıya iner; hekim yoldaş da azaltır.
   · Travma: savaşlar biriktirir (yenilgi daha çok). 50'yi geçince savaş başında moral −5, geceleri kâbus (enerji).
     Her gün biraz, evinin olduğu şehirde daha hızlı azalır.
   · Karakter ekranında yaraların rozet olarak görünür. */
(function(){
if(typeof window==='undefined'||window.__yr224)return;window.__yr224=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const T={goz:{ik:'🦯',ad:'Tek göz',not:'Kişisel güç −%8 · niyet okuma −%10'},kol:{ik:'💪',ad:'Sakat kol',not:'Kişisel güç −%15'},bacak:{ik:'🦵',ad:'Aksak bacak',not:'Yolculuk +%10 uzun'},yuz:{ik:'🩹',ad:'Yüz yarası',not:'Korkutucu görünüm'}};
const OLAY={goz:'Bir ok gözünün kenarına saplandı.',kol:'Bir balta kolunu kemiğe kadar yardı.',bacak:'Atın üstüne devrildi, bacağın ezildi.',yuz:'Bir kılıç yüzünü yanağından çenene kadar açtı.'};
const Y=()=>{const y=S.yara224=S.yara224||{l:[],tr:0};y.l=y.l||[];y.tr=y.tr||0;return y;};
const var_=k=>Y().l.some(x=>x.t===k);
const hekim=()=>((S.beceri&&S.beceri.hekimlik)||0);
const hekimY=()=>(S.yoldas||[]).some(y=>y.uzm==='hekimlik'||y.rol173==='hekim');
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
function risk(p){if(hekim()>300)p*=.5;if(hekimY())p*=.7;return p;}
function yaraAl(sebep){const bos=Object.keys(T).filter(k=>!var_(k));if(!bos.length)return;const t=bos[Math.floor(R()*bos.length)];
 if(node()){ekle(t);return;}if(window.__kriz226&&window.__kriz226('yara',{t}))return;S.yk224={t,sebep};}
function ekle(t){const y=Y();if(var_(t))return;y.l.push({t,gun:S.gun});if(t==='yuz')S.korku=(S.korku||0)+5;try{gunlukYaz(`${T[t].ik} Kalıcı yara: ${T[t].ad} (${T[t].not}).`);}catch(e){}}
function travma(n){const y=Y();y.tr=cl(y.tr+n,0,100);}
/* ---------- tetikleyiciler ---------- */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const r=_sb.apply(this,arguments);try{if(sv&&!sv.svn219){const yen=s!=='zafer';const yar=!!sv.yarali;
 travma(yen?12:(sv.ilk||0)>150?5:2);let p=yen?(sv.kendin||yar?.08:.03):(yar?.03:0);if(p&&R()<risk(p))yaraAl('savas');}}catch(e){}return r;};}catch(e){}
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;const r=_db.apply(this,arguments);try{const t=d&&d.tip;if(!z&&!/^(arena|turnuva|ogretici|ogrreis|egitim)$/.test(t||'')&&R()<risk(.04))yaraAl('duello');}catch(e){}return r;};}catch(e){}
/* ---------- etkiler ---------- */
try{const _k=kisiselGuc;kisiselGuc=function(){let v=_k.apply(this,arguments);try{if(S&&S.yara224){if(var_('goz'))v*=.92;if(var_('kol'))v*=.85;v=Math.round(v);}}catch(e){}return v;};}catch(e){}
try{const _n=savasNiyetDogruluk;savasNiyetDogruluk=function(){let v=_n.apply(this,arguments);try{if(S&&S.yara224&&var_('goz'))v=Math.max(.3,v-.1);}catch(e){}return v;};}catch(e){}
try{const _gn=gunNokta;gunNokta=function(){let g=_gn.apply(this,arguments);try{if(S&&S.yara224&&var_('bacak'))g*=1.1;}catch(e){}return g;};}catch(e){}
try{const _sbs=savasBaslat;savasBaslat=function(){const r=_sbs.apply(this,arguments);try{if(S.yara224&&S.yara224.tr>=50&&S.asker){S.asker.moral=cl(S.asker.moral-5,0,100);if(S.savas&&S.savas.kayit)S.savas.kayit.push('😰 Eski savaşların sesleri kulağında; elin titriyor.');}}catch(e){}return r;};}catch(e){}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{const y=S.yara224;if(y&&y.tr>0){const ev=S.ev2&&S.ev2.c===S.sehir&&!S.aktif;y.tr=cl(y.tr-(ev?3:0.7),0,100);
 if(y.tr>=50&&R()<.08){S.enerji=Math.max(0,(S.enerji??100)-15);try{gunlukYaz('😰 Gece kâbusla uyandın; savaş meydanı gözünün önünden gitmiyor.');}catch(e){}}}}catch(e){}return r;};}catch(e){}
function tedavi(t){try{kazan('hekimlik',8);}catch(e){}if(R()*100<Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100))return '⚕ Cerrahın elleri titremedi; yara temiz kapandı. Şanslısın.';ekle(t);travma(10);return `Tedavi tutmadı. ${T[t].ik} ${T[t].ad} artık senin bir parçan.`;}
window.__yr224f={T,ekle,yaraAl,travma,Y,tedavi,OLAY,sansY:()=>Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100)};
/* ---------- karakter ekranında rozetler ---------- */
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{const y=S.yara224;if(y&&(y.l.length||y.tr>=25)){
 const r=y.l.map(x=>`<span class="yr2r" data-yr224="${x.t}">${T[x.t].ik} ${T[x.t].ad}</span>`).join('')+(y.tr>=25?`<span class="yr2r" data-yr224="tr">😰 Travma ${Math.round(y.tr)}</span>`:'');
 h=h.replace('</h3>','</h3><div class="yr2s">'+r+'</div>');}}catch(e){}return h;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.yr2s{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.yr2r{font-size:13px;padding:2px 7px;border-radius:8px;background:rgba(160,42,32,.25);border:1px solid rgba(224,96,74,.5)}
#yr224{position:fixed;inset:0;z-index:9746;background:rgba(10,3,2,.84);display:flex;align-items:center;justify-content:center;padding:14px}
#yr224 .k{width:100%;max-width:420px;background:#2a1412;border:1px solid #c0503a;border-radius:14px;padding:14px;color:#f6e2d8;text-align:center}#yr224 h3{margin:0 0 6px;font-size:19px}#yr224 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#yr224 .b{display:flex;flex-direction:column;gap:7px}#yr224 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(224,120,96,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#yr224 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}`;document.head.appendChild(css);
const sans=()=>Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218);
function ov(h){let o=document.getElementById('yr224');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='yr224';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const K=S&&S.yk224;if(K&&S.ekran==='oyun'&&!mesgul()){const t=T[K.t];
 ov(`<div class="k" style="background-image:linear-gradient(rgba(20,10,6,.72),rgba(20,10,6,.9)),url(kart/mekan/hekim.jpg);background-size:cover;background-position:center"><h3>${t.ik} Ağır yara</h3><p>${OLAY[K.t]} Cerrah başını sallıyor: "Ya böyle sararız, iz kalır; ya da şansımızı deneriz."</p><div class="b">
 <button data-yr2="sar">🩹 Bırak, sarsınlar<small>${t.ad}: ${t.not}</small></button><button data-yr2="tedavi">⚕ Riskli tedavi<small>şans ≈%${sans()} · tutmazsa yara kalır, travma +10</small></button></div></div>`);}
 else if(!K)ov(null);}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-yr2],[data-yr224]');if(!b)return;
 if(b.dataset.yr224){const k=b.dataset.yr224;try{toast(k==='tr'?'😰 Travma: 50\'yi geçince savaş başında moral −5 ve kâbuslar. Evinde dinlenmek iyi gelir.':T[k].ad+': '+T[k].not);}catch(e){}return;}
 ev.preventDefault();ev.stopPropagation();const K=S.yk224;S.yk224=null;ov(null);if(!K)return;
 if(b.dataset.yr2==='tedavi'){try{kazan('hekimlik',8);}catch(e){}if(R()*100<sans()){S.son={metin:'⚕ Cerrahın elleri titremedi; yara temiz kapandı. Şanslısın.',chg:[]};}else{ekle(K.t);travma(10);S.son={metin:`Tedavi tutmadı. ${T[K.t].ik} ${T[K.t].ad} artık senin bir parçan.`,chg:[]};}}
 else ekle(K.t);try{kaydet();}catch(e){}render();},true);
})();

/* ================= ADIM 225: KITLIKTA NARH, STOKÇULUK, EKMEK İSYANI =================
   · Senin şehrinde bir gıda kıtlığı başlayınca kart: 📜 Narh koy (fiyat tavanı; tüccar mal getirmez, stok erir,
     karaborsa güvenliği düşürür) · 🌾 Ambarları aç (hazineden akçe; kıtlık kısalır) · 🤷 Serbest bırak (fiyat uçar).
   · Kıtlık sürdükçe şehrin isyan riski birikir (serbestte hızlı, narhta yavaş, ambar açınca düşer).
     Risk 70'i geçince 🔥 Ekmek isyanı: ambarları aç / askerleri sal / bekle.
   · Stokçuluk: kıtlık olan şehirde heybende 50+ o gıdadan varsa halk fark eder. Kart: ucuza dağıt (nam ve halkın
     gönlü) · muhafız tut · umursama (ambarın basılabilir).
   · Başka şehirlerde de ekmek isyanları çıkar; haberi akışa düşer, şehrin refahı ve güvenliği sarsılır. */
(function(){
if(typeof window==='undefined'||window.__nr225)return;window.__nr225=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const CDE=c=>{try{return ekle(CA(c),'de');}catch(e){return CA(c)+'\'de';}};const MA=g=>{try{return MALLAR[g].ad.toLowerCase();}catch(e){return g;}};
const yemek=g=>{try{return MALLAR[g].kat==='yemek';}catch(e){return false;}};
const N=()=>{const n=S.nr225=S.nr225||{narh:{},isyan:{},soruldu:{},muh:{},stok:{}};['narh','isyan','soruldu','muh','stok'].forEach(k=>n[k]=n[k]||{});return n;};
const benim=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const H=(c,k,n)=>{try{window.__sh192&&window.__sh192.etki(c,k,n);}catch(e){}};
const kitlik=c=>(S.sok||[]).filter(s=>s.c===c&&yemek(s.g)&&(s.tip==='kitlik'||s.tip==='talep')&&s.son>S.gun);
const tavan=g=>MALLAR[g].b*1.02;
/* ---------- fiyat tavanı ---------- */
try{const _f=fiyat;fiyat=function(c,g){let v=_f.apply(this,arguments);try{const n=S&&S.nr225&&S.nr225.narh[c+'|'+g];if(n&&n>S.gun)v=Math.min(v,tavan(g));}catch(e){}return v;};}catch(e){}
/* ---------- kararlar ---------- */
function narhKoy(c,g){const n=N();n.narh[c+'|'+g]=S.gun+20;n.soruldu[c+'|'+g]=S.gun;try{gunlukYaz(`📜 ${CDE(c)} ${MA(g)} için narh koydun.`);}catch(e){}return `Kadı narhı ilan etti: ${MA(g)} artık en çok ${Math.ceil(tavan(g))} akçe. Tüccarlar homurdanıyor.`;}
function ambar(c,g){const n=N();const bedel=Math.round(150+((CITY_EK[c]||{}).b||2)*120);n.soruldu[c+'|'+g]=S.gun;
 if(S.para<bedel)return `Hazinede ${bedel} akçe yok; ambarlar kapalı kaldı.`;S.para-=bedel;S.pazar[c][g]=(S.pazar[c][g]||0)+Math.round(hedef(c,g)*.6);
 (S.sok||[]).forEach(s=>{if(s.c===c&&s.g===g)s.son=Math.min(s.son,S.gun+3);});n.isyan[c]=cl((n.isyan[c]||0)-30,0,100);H(c,'sadakat',6);
 return `Ambarlar açıldı (−${bedel} akçe). Ekmek kuyrukları kısaldı, halk adını hayırla anıyor.`;}
function serbest(c,g){N().soruldu[c+'|'+g]=S.gun;return 'Fiyatlara karışmadın. Tüccarlar keyifli; yoksul mahalleler söyleniyor.';}
function isyanSec(c,k){const n=N();n.isyan[c]=k==='bekle'?60:20;const M=S.mulk[c];
 if(k==='ambar'){const g=(kitlik(c)[0]||{}).g||'bugday';return ambar(c,g);}
 if(k==='asker'){if(M){M.garnizon=Math.max(10,Math.round(M.garnizon*.9));}S.korku=(S.korku||0)+8;H(c,'sadakat',-12);try{itibarEkle(-20);}catch(e){}return 'Askerler meydanı kılıçla boşalttı. Sokaklar sustu ama kimse unutmayacak.';}
 if(M)M.garnizon=Math.max(10,Math.round(M.garnizon*.85));H(c,'sadakat',-8);H(c,'refah',-8);return 'Ayaklananlar çarşıyı yağmaladı, birkaç asker linç edildi. Kendi kendine söndü ama bedeli ağır.';}
function dagit(c,g){const n=N();const m=S.stok[g]||0;const f=Math.max(1,Math.floor(MALLAR[g].b*.8));S.para+=m*f;S.pazar[c][g]=(S.pazar[c][g]||0)+m;S.stok[g]=0;n.stok[c]=S.gun;
 try{itibarEkle(10+Math.round(m/10));}catch(e){}H(c,'sadakat',4);try{window.__sh131&&window.__sh131.halk&&window.__sh131.halk(5);}catch(e){}return `${m} ${MALLAR[g].br||'birim'} ${MA(g)} ucuzdan halka dağıttın (+${m*f} akçe). Fırıncılar adını dua ile anıyor.`;}
/* ---------- günlük / haftalık ---------- */
let KART=null;
function gunluk(){const n=N();
 for(const k of Object.keys(n.narh)){if(n.narh[k]<=S.gun){delete n.narh[k];continue;}const [c,g]=k.split('|');if(S.pazar[c]&&S.pazar[c][g]>0)S.pazar[c][g]=Math.max(0,S.pazar[c][g]-Math.max(1,Math.round(S.pazar[c][g]*.03)));if(R()<.3)H(c,'guvenlik',-1);}
 for(const c of Object.keys(S.mulk||{})){if(!benim(c))continue;const K=kitlik(c);
  if(!K.length){n.isyan[c]=Math.max(0,(n.isyan[c]||0)-2);continue;}
  const narh=K.some(s=>(n.narh[c+'|'+s.g]||0)>S.gun);n.isyan[c]=cl((n.isyan[c]||0)+(narh?1.2:3.5),0,100);
  for(const s of K){const k=c+'|'+s.g;if(n.soruldu[k]&&S.gun-n.soruldu[k]<30)continue;if(!KART){if(node()){narhKoy(c,s.g);}else KART={t:'narh',c,g:s.g};}break;}
  if(n.isyan[c]>=70&&!KART){if(node())isyanSec(c,'ambar');else if(!(window.__kriz226&&window.__kriz226('isyan',{c})))KART={t:'isyan',c};}}
 const c=S.sehir;if(c&&!S.aktif){const K=kitlik(c);for(const s of K){if((S.stok[s.g]||0)>=50&&S.gun-(n.stok[c]||-99)>20&&!KART){n.stok[c]=S.gun;if(node())break;KART={t:'stok',c,g:s.g};break;}}}}
function haftalik(){const n=N();
 const c=S.sehir;if(c){const K=kitlik(c);for(const s of K){if((S.stok[s.g]||0)>=50&&(n.muh[c]||0)<S.gun&&R()<.25){const kay=Math.round(S.stok[s.g]*(.3+R()*.3));S.stok[s.g]-=kay;try{gunlukYaz(`🔥 Aç kalabalık ambarını bastı: ${kay} ${MA(s.g)} gitti.`);toast(`🔥 Ambarın basıldı: −${kay} ${MA(s.g)}`);}catch(e){}break;}}}
 const L=[...new Set((S.sok||[]).filter(s=>yemek(s.g)&&s.son>S.gun&&!benim(s.c)).map(s=>s.c))];
 for(const x of L){if(R()<.06){H(x,'refah',-6);H(x,'guvenlik',-8);try{akisEkle(`🔥 ${CDE(x)} ekmek isyanı: aç kalabalık fırınları bastı.`,'dunya');}catch(e){}}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();if(S.gun%7===2)haftalik();}catch(e){}return r;};}catch(e){}
window.__nr225f={narhKoy,ambar,serbest,isyanSec,dagit,kitlik,gunluk,haftalik};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#nr225{position:fixed;inset:0;z-index:9744;background:rgba(10,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#nr225 .k{width:100%;max-width:420px;background:#2a1d0e;border:1px solid #d49a3a;border-radius:14px;padding:14px;color:#f6e6c8;text-align:center}#nr225 h3{margin:0 0 6px;font-size:19px}#nr225 p{font-size:15px;line-height:1.45;margin:6px 0 12px}
#nr225 .b{display:flex;flex-direction:column;gap:7px}#nr225 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(212,154,58,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#nr225 .b button small{display:block;font-weight:600;font-size:11px;opacity:.75}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.son||S.yk224||S.svn219||document.getElementById('bl208')||document.getElementById('sy220'));
function ov(h){let o=document.getElementById('nr225');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='nr225';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
function kartHTML(K){const c=K.c,g=K.g;const b=Math.round(150+((CITY_EK[c]||{}).b||2)*120);
 if(K.t==='narh')return `<div class="k"><h3>🌾 ${CDE(c)} kıtlık</h3><p>Pazara ${MA(g)} gelmiyor; fiyat her gün biraz daha çıkıyor. Kadı kapında: "Narh koyalım mı efendim?"</p><div class="b">
 <button data-nr="narh">📜 Narh koy<small>fiyat en çok ${Math.ceil(tavan(g))} akçe · tüccar getirmez, karaborsa doğar</small></button><button data-nr="ambar" ${S.para<b?'disabled':''}>🌾 Ambarları aç<small>−${b} akçe · kıtlık kısalır, halk sever</small></button><button data-nr="serbest">🤷 Serbest bırak<small>fiyat uçar · isyan riski hızla artar</small></button></div></div>`;
 if(K.t==='isyan')return `<div class="k"><h3>🔥 ${CDE(c)} ekmek isyanı</h3><p>Aç kalabalık fırınları basıyor, subaşının konağına taş atılıyor. Ne emredersin?</p><div class="b">
 <button data-nr="i_ambar">🌾 Ambarları aç<small>akçe · isyan söner, sadakat +</small></button><button data-nr="i_asker">⚔ Askerleri sal<small>korku + · sadakat −12 · nam −</small></button><button data-nr="i_bekle">⏳ Bekle, kendi söner<small>garnizon ve refah zarar görür</small></button></div></div>`;
 return `<div class="k"><h3>👀 Halk ambarına göz dikti</h3><p>Kıtlık var ve senin heybende ${S.stok[g]||0} ${MA(g)} duruyor. Çarşıda "Stokçu!" diye fısıldaşıyorlar.</p><div class="b">
 <button data-nr="dagit">🤲 Ucuza dağıt<small>taban fiyatın altında sat · nam ve halkın gönlü</small></button><button data-nr="muh" ${S.para<60?'disabled':''}>🛡 Muhafız tut<small>−60 akçe · 2 hafta ambar güvende</small></button><button data-nr="umur">🤷 Umursama<small>ambarın basılabilir</small></button></div></div>`;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(KART&&S&&S.ekran==='oyun'&&!mesgul())ov(kartHTML(KART));else if(!KART)ov(null);
 const pd=document.querySelector('.pzdur');if(pd&&S&&S.sehir){const K=kitlik(S.sehir);if(K.length&&!pd.querySelector('.nr2s')){const n=N();const s=K[0];const nh=(n.narh[S.sehir+'|'+s.g]||0)>S.gun;
  const sp=pd.querySelector('span');const h=`<span class="nr2s" style="color:#e8a24a">🌾 Kıtlık: ${MA(s.g)}${nh?` · narh ≤${Math.ceil(tavan(s.g))}`:''}</span>`;if(sp)sp.outerHTML=h;else pd.insertAdjacentHTML('beforeend',' · '+h);}}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-nr]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const K=KART;KART=null;ov(null);if(!K)return;const v=b.dataset.nr;let m='';
 if(v==='narh')m=narhKoy(K.c,K.g);else if(v==='ambar')m=ambar(K.c,K.g);else if(v==='serbest')m=serbest(K.c,K.g);
 else if(v.startsWith('i_'))m=isyanSec(K.c,v.slice(2));else if(v==='dagit')m=dagit(K.c,K.g);
 else if(v==='muh'){S.para-=60;N().muh[K.c]=S.gun+14;m='İki iri yarı bekçi ambarının önüne dikildi.';}else m='Fısıltılara kulak asmadın.';
 if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();

