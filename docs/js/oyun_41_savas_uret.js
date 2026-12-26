/* ================= ÜRETİLEN SAVAŞ ALANI (window.__su41) =================
   Haritada durulan yerden savaş alanı üretir: arazi, kıyı, nehir, yakındaki köy, kale ve mevsim neyse alan da odur.
   Çıktı oyunun savaş haritasıyla (oyun_41 HARITALAR) aynı biçimdedir: {w:1480,h:1340,g:[67 satır × 74 kare]}
   # engel · s su, bataklık (yavaşlatır) · h yüksek yer · . açık
   Güvenceler: iki ordunun dizildiği yer boştur, aralarında yol vardır, ulaşılamayan boşluk kalmaz, iki yarı birbirine yakın zorluktadır. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||window.__su41||!window.URETIM||!window.HARITALAR)return;
const {zar,fbm,cl,yum}=URETIM,CW=74,CH=67,KR=20,W=1480,H=1340,DZ=14,DA=18;   /* DZ düşmanın, DA oyuncunun dizildiği satır sayısı */
const AD={ova:'Açık ova',orman:'Orman içi',tepe:'Tepelik',kar:'Kuzey düzlüğü',col:'Çöl',nehir:'Nehir boyu',gecit:'Dağ geçidi'};
/* yer bilgisinden (URETIM.yer) alanın parçaları */
function kur(Y,r,kis){const o={tur:Y.tur,kis:kis&&Y.y<112&&Y.col<.4&&Y.tur!=='col',col:Y.col,kl:Y.kl};
  o.koy=Y.koy&&Y.koy.d<2.6?Y.koy.k:null;o.kale=Y.kale&&Y.kale.d<3.2?Y.kale.k:null;o.kiyi=Y.kiyi||0;
  if(Y.nehir&&o.tur!=='gecit'&&o.tur!=='nehir')o.nehir=1;
  const z=r();o.ek=o.koy?'':z<.16&&!o.kiyi?'gol':z<.30&&Y.col<.4&&(Y.islak<5||Y.y<80)?'bataklik':z<.46?'harabe':z<.56&&Y.orman>.15&&Y.col<.4?'kutuk':'';
  o.duz=['serpme','iki yan','ortada koru','çapraz','açıklık'][r()*5|0];o.hava=['','','aksam','sis','bulut'][r()*5|0];o.kavsak=r()<.35;return o;}
function ad(M){const o=M.o,a=o.koy?'Köy içi':o.kiyi?(o.tur==='gecit'?'Dağlık kıyı':o.tur==='orman'?'Kıyı ormanı':o.tur==='col'?'Çöl kıyısı':'Deniz kıyısı'):o.kale?{hisar:'Hisar önü',derbent:'Derbent önü',konak:'Konak önü'}[o.kale.tur]:AD[o.tur];
  const e=[];if(o.koy)e.push(o.koy.ad);if(o.kale)e.push(o.kale.ad);if(o.nehir||o.tur==='nehir'&&a!==AD.nehir)e.push('nehir');if(o.ek)e.push({gol:'göl',bataklik:'bataklık',harabe:'eski harabe',kutuk:'kesik orman'}[o.ek]);if(M.tep.length)e.push('yüksek yer');if(o.kis)e.push('kar');if(o.hava)e.push({aksam:'akşam',sis:'sisli',bulut:'bulutlu'}[o.hava]);return[a,e.join(', ')];}
function uretBir(T,Y,kis){const r=zar(T,7,7,900),o=kur(Y,r,kis),tur=o.tur,G=Array.from({length:CH},()=>Array(CW).fill('.')),N=[],Z=[],s0=(r()*1e6)|0;
  const koy=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<CW&&y<CH)G[y][x]=c;};
  /* deniz: bir yanda, girilmez */
  let den=null;if(o.kiyi){const a=r()*9,g=5.4+r()*2.4;den={y:o.kiyi,x:y=>{const d=g+(fbm(s0+77,y*.07,a)-.5)*5+3.4*yum(DZ,DZ+9,y)*yum(CH-DA,CH-DA-9,y)*(.5+Math.sin(y*.11+a)*.5);return o.kiyi<0?d:CW-d;}};for(let y=0;y<CH;y++)for(let x=0;x<CW;x++)if(o.kiyi<0?x<den.x(y)-.6:x>den.x(y)-.4)G[y][x]='#';}
  const dn=(x,y,p)=>den&&(den.y<0?x<den.x(y)+p:x>den.x(y)-p);
  /* yol: güneyden kuzeye, her zaman açık */
  const kY=o.kale?(o.kiyi?-o.kiyi:r()<.5?-1:1):0,yx=kY?CW/2-kY*(5+r()*8):24+r()*26,a1=r()*6.28,a2=r()*6.28,g1=4+r()*8,f1=.06+r()*.05,yolX=[];for(let y=0;y<CH;y++)yolX.push(cl(yx+Math.sin(y*f1+a1)*g1+Math.sin(y*.19+a2)*2.2,15,CW-15));
  /* yan yol */
  let yan=null;if(o.kavsak||o.koy){const y0=(o.kale?34:24)+r()*(o.kale?8:16),e=(r()-.5)*.4,b=r()*6;yan=x=>y0+(x-CW/2)*e+Math.sin(x*.1+b)*2.4;}
  const yolda=(x,y,p)=>Math.abs(x-yolX[cl(y|0,0,CH-1)])<p||yan&&Math.abs(y-yan(x))<p*.8;
  /* nehir, dere */
  let su=null;const dere=(tur==='ova'||tur==='orman'||tur==='kar'||tur==='tepe')&&!o.ek&&r()<.26;if(tur==='nehir'||o.nehir||dere){const ana=!dere,y0=CH/2+(r()-.5)*(ana?9:18),eg=(r()-.5)*.42,b=r()*6.28,gn=ana?2.1+r()*1.2:.9+r()*.5,g2=2+r()*4;su={gn,ana,y:x=>y0+(x-CW/2)*eg+Math.sin(x*.1+b)*g2+Math.sin(x*.27+b)*.9};
    let kx=yolX[33];for(let k=0;k<6;k++)kx=yolX[cl(su.y(kx)|0,0,CH-1)];su.kopru=[kx];if(ana||r()<.4)su.kopru.push(kx<CW/2?CW*.76+r()*5:CW*.18+r()*5);
    for(let x=0;x<CW;x++){const c=su.y(x);for(let y=Math.floor(c-gn);y<=c+gn;y++)if(!dn(x,y,0))koy(x,y,su.kopru.some(k=>Math.abs(k-x-.5)<2.2)?'.':'s');}}
  const suY=(x,y,p)=>su&&Math.abs(su.y(x)-y)<su.gn+p;
  const mer=(x,y)=>x>11&&x<CW-11&&(y<DZ||y>=CH-DA);
  /* göl ya da bataklık */
  const gol=[];if(o.ek==='gol'||o.ek==='bataklik'){const n=o.ek==='gol'?1:4;for(let k=0;k<n*14&&gol.length<n;k++){const a=o.ek==='gol'?7+r()*4:4+r()*3,b=a*.55,x=10+r()*(CW-20),y=DZ+b+2+r()*(CH-DZ-DA-2*b-4);if(Math.abs(x-yolX[y|0])<a+3||suY(x,y,b+2)||yan&&Math.abs(yan(x)-y)<b+2.5||dn(x,y,a+2)||gol.some(g=>Math.hypot(g.x-x,(g.y-y)*1.5)<g.a+a+1))continue;gol.push({x,y,a,b});for(let j=0;j<CH;j++)for(let i=0;i<CW;i++)if(((i+.5-x)/a)**2+((j+.5-y)/b)**2<.92)G[j][i]=o.ek==='gol'?'#':'s';}}
  const golde=(x,y,p)=>gol.some(g=>((x-g.x)/(g.a+p))**2+((y-g.y)/(g.b+p))**2<1);
  /* yüksek yer */
  const tep=[],nt=o.koy?(r()<.3?1:0):tur==='tepe'?2+(r()*2|0):tur==='gecit'?1:tur==='orman'?(r()<.4?1:0):r()<.5?1:0;
  for(let k=0;k<nt*24&&tep.length<nt;k++){const uz=r()<.35,a=(uz?10:7)+r()*5,b=a*(uz?.38:.62),x=12+r()*(CW-24),y=DZ+4+r()*(CH-DZ-DA-8);let kes=dn(x,y,a+2)||golde(x,y,a)||tep.some(t=>Math.hypot(t.x-x,(t.y-y)*1.4)<t.a+a+3)||yan&&Math.abs(yan(x)-y)<b+2.5;for(let q=-b;q<=b;q++)if(Math.abs(yolX[cl(y+q|0,0,CH-1)]-x)<a+2.5)kes=true;if(su)for(let q=-a;q<=a;q++)if(Math.abs(su.y(x+q)-y)<b+su.gn+1.5)kes=true;if(!kes)tep.push({x,y,a,b});}
  tep.forEach(t=>{for(let y=0;y<CH;y++)for(let x=0;x<CW;x++)if(((x+.5-t.x)/t.a)**2+((y+.5-t.y)/t.b)**2<1)G[y][x]='h';});
  const tepde=(x,y)=>{for(const t of tep){const d=((x-t.x)/t.a)**2+((y-t.y)/t.b)**2;if(d<1.5)return d<.55?1:2;}return 0;};
  /* engel koyucu: R yarıçaplı ayak izi */
  const eng=(x,y,R,ad,ol,yas)=>{yas=yas||1.2;if(x<R*.7||y<1.5||x>CW-R*.7||y>CH-.5)return false;if(mer(x,y-R*.3)||mer(x-R*.8,y)||mer(x+R*.8,y)||yolda(x,y,1.9+R)||dn(x,y,R+.6)||suY(x,y,1+R*.8)||golde(x,y,R+.6))return false;if(su&&su.kopru.some(k=>Math.abs(k-x)<4&&Math.abs(su.y(x)-y)<9))return false;
    if(N.some(n=>Math.hypot(n.x-x,(n.y-y)*1.25)<(n.R+R)*.82))return false;const t=tepde(x,y);if(t===2||t===1&&(R>2||r()<.8))return false;
    N.push({x,y,R,ad,o:ol});const q=Math.max(.6,R);for(let j=Math.floor(y-q);j<=y+q*.4;j++)for(let i=Math.floor(x-q);i<=x+q;i++)if(Math.hypot(i+.5-x,(j+.5-y+q*.25)*yas)<q&&!mer(i+.5,j+.5))koy(i,j,'#');return true;};
  /* yakındaki kale: düşman tarafındaki yanda yükselir */
  if(o.kale){o.kaleV=0;for(let k=0;k<160&&!o.kaleV;k++){const u=k/160,R=(o.kale.tur==='derbent'?4:5.4)*(1-u*.3),y=DZ+8+r()*(9+u*22),d=6+r()*(5+u*9),x=kY<0?d:CW-d;if(eng(x,y,R,o.kale.res,1.45*(1-u*.2),1.5))o.kaleV=1;}}
  /* köy: evler yolun iki yanında, ortada ibadet yeri; arkada tarla */
  if(o.koy){const e=o.koy.ev,sim={k:'cami',a:'kiliseo',b:'kilise',c:'mescit'}[e];for(let k=0;k<30;k++){const y=DZ+8+r()*13,s=r()<.5?-1:1;if(eng(yolX[y|0]+s*(6.5+r()*5),y,3.1,sim,1.6,1.5))break;}
    const n=7+o.koy.boy*3;for(let k=0,m=0;k<260&&m<n;k++){const y=DZ+3+r()*(CH-DZ-DA-5),s=r()<.5?-1:1,x=yolX[y|0]+s*(5.2+Math.abs(r()-r())*19);if(eng(x,y,2.5,'ev'+e+(r()*3|0),1.75+r()*.2,1.5))m++;}
    if(e!=='c')for(let k=0;k<20;k++)if(eng(8+r()*(CW-16),DZ+4+r()*(CH-DZ-DA-8),1.8,'degirmen',1.7,1.5))break;
    for(let k=0;k<60&&Z.length<4+o.koy.boy;k++){const x=6+r()*(CW-12),y=DZ+3+r()*(CH-DZ-DA-4);if(yolda(x,y,6)||dn(x,y,5)||suY(x,y,4)||tepde(x,y)||N.some(q=>Math.hypot(q.x-x,(q.y-y)*1.3)<q.R+4.5)||Z.some(q=>Math.hypot(q[1]-x,(q[2]-y)*1.4)<8.4))continue;Z.push([e==='c'?'bag'+(r()*2|0):'tarla'+(r()*4|0),x,y,2.1]);}
    for(let k=0;k<9;k++)eng(6+r()*(CW-12),DZ+2+r()*(CH-DZ-DA-4),.8,'saman',1.9);}
  /* harabe: yıkık sütun ve duvarlar */
  if(o.ek==='harabe'){for(let k=0;k<20;k++){const cx=14+r()*(CW-28),cy=DZ+6+r()*(CH-DZ-DA-12);if(yolda(cx,cy,7)||suY(cx,cy,6)||dn(cx,cy,8)||tepde(cx,cy))continue;Z.push(['meydan',cx,cy,4.4]);for(let q=0;q<11;q++){const a=q/11*6.28;if(r()<.78)eng(cx+Math.cos(a)*7,cy+Math.sin(a)*4.4,.75,'*sutun'+(r()*3|0),1);}eng(cx+(r()-.5)*4,cy+(r()-.5)*2,1.6,'*duvar',1);break;}}
  /* dağ geçidi: iki yanda kaya duvarları */
  const col=tur==='col',dagA=col||o.col>.42?'dagc':'dag';
  if(tur==='gecit')for(let y=2;y<CH+3;y+=3.1)for(const s of[0,1]){if(den&&(s?1:-1)===den.y)continue;const g=9.5+fbm(s0+s*9,y*.09,3)*16;for(let d=1;d<g;d+=5.2){const x=s?CW-d:d;if(Math.abs(x-yolX[cl(y|0,0,CH-1)])>7.5&&!((y<DZ||y>CH-DA)&&d>9))eng(x+(r()-.5)*1.5,y+(r()-.5),3,(o.kis?'dagk':dagA)+(r()*(dagA==='dagc'&&!o.kis?3:5)|0),.95+r()*.35);}}
  /* ağaç ve kayalar: her alanın kendi dizilişi */
  const yog=({ova:.09,orman:.6,tepe:.2,kar:.22,col:.035,nehir:.16,gecit:.2}[tur])*(o.koy?.5:1),kayaP={ova:.012,orman:.012,tepe:.05,kar:.03,col:.045,nehir:.02,gecit:.06}[tur],kx=20+r()*34,ky=CH/2+(r()-.5)*12,ce=r()<.5?-1:1;
  for(let y=1;y<CH;y+=2.7)for(let x=1;x<CW;x+=2.7){const X=x+(r()-.5)*2.1,V=y+(r()-.5)*2.1,f=fbm(s0,X*.075,V*.09),kn=yum(14,2,Math.min(X,CW-X));let q=0;
    if(o.duz==='iki yan')q=yum(24,8,Math.min(X,CW-X))*.2-.06;else if(o.duz==='ortada koru')q=yum(13,5,Math.hypot(X-kx,(V-ky)*1.3))*.34-.05;else if(o.duz==='çapraz')q=yum(9,2,Math.abs((X-CW/2)*ce-(V-CH/2)*1.1))*.26-.05;else if(o.duz==='açıklık')q=-yum(20,10,Math.hypot(X-kx,(V-ky)*1.3))*.4+.05;
    const p=yum(.42,.68,f+kn*.24+(yog-.2)*.42+q)*Math.min(1,yog*1.5+kn*.35+Math.max(0,q)*1.2),z=r(),v=r()*3|0,v5=r()*5|0;
    if(o.koy&&Z.some(q=>Math.abs(q[1]-X)<8.2&&Math.abs(q[2]-V+.8)<5.4))continue;
    if(z<kayaP)eng(X,V,1.15,(col?'kayac':'kaya')+v,1.05+r()*.6);
    else if(z<p){const u=r();if(o.ek==='kutuk'&&u<.6){eng(X,V,.6,'*kutuk',1);continue;}
      eng(X,V,1.15,col?(u<.4?'palm':'calik')+v:tur==='kar'||tur==='gecit'?'cam'+v5:tur==='tepe'?(u<.4?'cam'+v5:u<.7?'cali'+v:'mese'+v5):akdeniz()?(u<.3?'servi'+v:u<.6?'zeytin'+v:'mese'+v5):kuzeyli()?(u<.5?'cam'+v5:u<.72?'hus'+v:'mese'+v5):(u<.13?'cali'+v:u<.22?'cam'+v5:u<.3?'kavak'+v:'mese'+v5),.86+r()*.36);}}
  function akdeniz(){return Y.y>103&&Y.tur!=='kar';}function kuzeyli(){return Y.y<62;}
  /* ulaşılamayan yerleri kapat, iki tarafın bağlı olduğunu denetle */
  const E=new Uint8Array(CW*CH),L=[(CH-4)*CW+(yolX[CH-4]|0)];E[L[0]]=1;for(let i=0;i<L.length;i++){const x=L[i]%CW,y=L[i]/CW|0;for(const[a,b]of[[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(a<0||b<0||a>=CW||b>=CH)continue;const n=b*CW+a;if(!E[n]&&G[b][a]!=='#'){E[n]=1;L.push(n);}}}
  const bag=!!E[3*CW+(yolX[3]|0)];let ust=0,alt=0;for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){if(G[y][x]!=='#'&&!E[y*CW+x])G[y][x]='#';const v=G[y][x]==='#'?1:G[y][x]==='h'?-.6:G[y][x]==='s'?.4:0;if(y<CH/2)ust+=v;else alt+=v;}
  return{T,tur,o,w:W,h:H,g:G.map(a=>a.join('')),N,Z,su,den,gol,tep,yolX,yan,bag,fark:Math.abs(ust-alt)};}
/* aynı yerden birkaç aday çıkarır, iki tarafa en denk olanını seçer */
function uret(T,Y,kis){let e=null,ef=0;for(let k=0;k<5;k++){const a=uretBir((T+k*7919)|0,Y,kis);if(a.bag){const f=a.fark+(a.o.kale&&!a.o.kaleV?400:0);if(!e||f<ef){e=a;ef=f;}}}if(e&&e.o.kale&&!e.o.kaleV)e.o.kale=null;return e;}

function karis(a,b,t){const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');}
let karA=null;/* karlı ağaçlar: atlasın üstü beyazlatılmış kopyası */
function karliAtlas(AT){if(karA)return karA;const c=document.createElement('canvas');c.width=AT.tuval.width;c.height=AT.tuval.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(AT.tuval,0,0);
  Object.keys(AT.K).forEach(ad=>{if(!/^(cam|mese|hus|kavak|cali|kaya|ev|kilise|cami|servi|hisar|derbent|konak|degirmen|tarla|saman)/.test(ad))return;const k=AT.K[ad],X=Math.round(k.u0*c.width),Y=Math.round(k.v0*c.height),w=Math.round((k.u1-k.u0)*c.width),h=Math.round((k.v1-k.v0)*c.height),im=x.getImageData(X,Y,w,h),d=im.data;
    for(let i=0;i<w*h;i++){const y=(i/w|0)/h,l=(d[i*4]+d[i*4+1]+d[i*4+2])/765,t=yum(.18,.46,l+(1-y)*.14)*yum(1,.82,y)*.86;d[i*4]+=(236-d[i*4])*t;d[i*4+1]+=(242-d[i*4+1])*t;d[i*4+2]+=(247-d[i*4+2])*t;}x.putImageData(im,X,Y);});return karA=c;}
function ciz(M,AT,c){c.width=W;c.height=H;const g=c.getContext('2d'),r=zar(M.T,3,3,901),o=M.o,t=o.kis?'kar':M.tur,K=AT.K,A=o.kis?karliAtlas(AT):AT.tuval;g.lineCap=g.lineJoin='round';
  let R={ova:['#93a348','#7d9040','#abb65a'],orman:['#76893c','#5f7332','#8d9c49'],tepe:['#a39d4e','#8a8340','#bcb563'],kar:o.kis?['#dfe5e8','#c3ced6','#f3f5f4']:['#8b9c55','#74874a','#a4b06a'],col:['#d9ab69','#c4924f','#ecc78a'],nehir:['#8ba046','#748c3d','#a5b459'],gecit:['#99895a','#7f7046','#b3a26d']}[t];
  if(t!=='kar'&&t!=='col')R=R.map((h,i)=>karis(karis(h,['#cda45e','#b98d48','#e0bd7c'][i],Math.min(.6,o.col*1.1)),'#6f8f3a',r()*.22));
  g.fillStyle=R[0];g.fillRect(0,0,W,H);
  for(let i=0;i<150;i++){const x=r()*W,y=r()*H,a=70+r()*170,q=g.createRadialGradient(0,0,0,0,0,1),k=r()<.5?R[1]:R[2];q.addColorStop(0,k+'77');q.addColorStop(1,k+'00');g.save();g.translate(x,y);g.scale(a,a*.5);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();}
  for(let i=0;i<5200;i++){const x=r()*W,y=r()*H,l=4+r()*8;g.strokeStyle=(r()<.5?R[1]:R[2])+'aa';g.lineWidth=1+r()*1.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.3,y-l*.5,x,y-l);g.stroke();}
  const bas=(ad,x,y,ol)=>{const k=K[ad],w=k.w*__at29.PX*ol,h=k.h*__at29.PX*ol;g.drawImage(A,k.u0*A.width,k.v0*A.height,(k.u1-k.u0)*A.width,(k.v1-k.v0)*A.height,x-w/2,y-h*k.t,w,h);};
  M.Z.forEach(z=>bas(z[0],z[1]*KR,z[2]*KR,z[3]));
  const cz=(P,w,s)=>{g.strokeStyle=s;g.lineWidth=w;g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();};
  const suR=o.kis?['#2c4c5e','#7fa9bd','#a9cad5']:t==='col'?['#2c6470','#58a3a8','#8cc9c4']:['#2f5d70','#5a93a6','#77adbb'],kum=o.kis?'#b8bcbd':t==='col'?'#c99b5e':'#b79f6c';
  const dalga=(x,y,w)=>{g.strokeStyle='rgba(230,245,248,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y-4,x+w,y);g.stroke();};
  /* yüksek yer */
  M.tep.forEach(p=>{for(let k=0;k<2;k++){const s=1-k*.3,X=p.x*KR,Y=(p.y-k*.9)*KR,a=p.a*KR*s,b=p.b*KR*s,P=[];for(let q=0;q<52;q++){const f=q/52*6.283,u=1+(fbm(M.T+k,Math.cos(f)*2.4+9,Math.sin(f)*2.4+9)-.5)*.34;P.push([X+Math.cos(f)*a*u,Y+Math.sin(f)*b*u]);}
      const yo=d=>{g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]+d):g.moveTo(q[0],q[1]+d));g.closePath();};
      yo(32);g.fillStyle='rgba(30,22,8,.25)';g.fill();yo(22);g.fillStyle=t==='kar'&&o.kis?'#8f8d86':t==='col'?'#a8713c':'#8d7d62';g.fill();g.strokeStyle='#2a1d10';g.lineWidth=2.4;g.stroke();
      g.save();yo(22);g.clip();for(let q=0;q<P.length;q++){const e=P[q],n=P[(q+1)%52];if(e[1]<Y-b*.3)continue;g.fillStyle=['#a99a7d','#776850','#c0b194','#94846a'][(q*7+k)%4]+(t==='col'?'66':'aa');g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(n[0],n[1]);g.lineTo(n[0]+(q%3-1)*2,n[1]+22);g.lineTo(e[0],e[1]+22);g.fill();g.strokeStyle='rgba(42,29,16,.6)';g.lineWidth=1.4;g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(e[0]+(q%3-1)*3,e[1]+22);g.stroke();}g.restore();
      const f=g.createLinearGradient(X-a,Y-b,X+a,Y+b);f.addColorStop(0,R[2]);f.addColorStop(1,R[0]);yo(0);g.fillStyle=f;g.fill();g.lineWidth=2;g.strokeStyle='#2a1d10';g.stroke();for(let q=0;q<40;q++){const u=r()*6.28,d=Math.sqrt(r())*.85,x=X+Math.cos(u)*a*d,y=Y+Math.sin(u)*b*d;g.strokeStyle=R[1]+'cc';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+1,y-7);g.stroke();}}});
  /* göl, bataklık */
  M.gol.forEach(p=>{const P=[];for(let q=0;q<60;q++){const f=q/60*6.283,u=1+(fbm(M.T+5,Math.cos(f)*2+4,Math.sin(f)*2+4)-.5)*.3;P.push([p.x*KR+Math.cos(f)*p.a*KR*u,p.y*KR+Math.sin(f)*p.b*KR*u]);}const yo=()=>{g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();},bt=o.ek==='bataklik';
    yo();g.strokeStyle='#2a1d10';g.lineWidth=20;g.stroke();g.strokeStyle=bt?'#6f6a3c':kum;g.lineWidth=15;g.stroke();const f=g.createRadialGradient(p.x*KR,p.y*KR,10,p.x*KR,p.y*KR,p.a*KR);f.addColorStop(0,bt?'#46553a':suR[0]);f.addColorStop(1,bt?'#6b7a4c':suR[1]);g.fillStyle=f;g.fill();for(let i=0;i<14;i++){const u=r()*6.28,d=Math.sqrt(r())*.75;dalga(p.x*KR+Math.cos(u)*p.a*KR*d,p.y*KR+Math.sin(u)*p.b*KR*d,8+r()*10);}
    for(let i=0;i<(bt?30:14);i++){const u=r()*6.28,d=bt?.3+r()*.75:.96+r()*.1;bas('saz'+(r()*3|0),p.x*KR+Math.cos(u)*p.a*KR*d,p.y*KR+Math.sin(u)*p.b*KR*d,.9+r()*.5);}});
  /* nehir, yollar */
  const yolC=o.kis?['#a9a08c','#cfc8b7','#dcd7c9']:t==='col'?['#b1803f','#e6c188','#f0d3a2']:['#8a6a3a','#c9a468','#d9b87c'],yolY=(P,w)=>{cz(P,w+6,yolC[0]);cz(P,w,yolC[1]);cz(P,w*.45,yolC[2]);for(let i=0;i<w*5;i++){const q=P[r()*P.length|0];g.fillStyle=yolC[0]+'88';g.beginPath();g.ellipse(q[0]+(r()-.5)*w*.85,q[1]+(r()-.5)*w*.7,2+r()*2,1.6,0,0,7);g.fill();}};
  if(M.su){const P=[];for(let x=-2;x<=CW+2;x+=.5)P.push([x*KR,(M.su.y(x)+.4)*KR]);const w=M.su.gn*2*KR;cz(P,w+22,'#2a1d10');cz(P,w+17,o.kis?'#a9a396':'#8d7547');cz(P,w+3,suR[0]);cz(P,w-3,suR[1]);cz(P,w*.45,suR[2]);for(let i=0;i<90;i++){const q=P[r()*P.length|0];dalga(q[0],q[1]+(r()-.5)*w*.75,9+r()*9);}}
  if(M.yan){const P=[];for(let x=-1;x<=CW+1;x++)P.push([x*KR,(M.yan(x)+.5)*KR]);/* nehre denk gelirse sığlıktan geçer */yolY(P,34);}
  {const P=[];for(let y=-1;y<=CH+1;y++)P.push([(M.yolX[cl(y,0,CH-1)]+.5)*KR,y*KR]);yolY(P,52);}
  if(M.su){if(M.yan){const w=M.su.gn*2*KR;for(let x=0;x<CW;x++)if(Math.abs(M.su.y(x)-M.yan(x))<M.su.gn+2){g.save();g.globalAlpha=.55;g.fillStyle=suR[1];g.fillRect(x*KR,(M.su.y(x)+.4)*KR-w/2,KR+1,w);g.restore();}}
    M.su.kopru.forEach(k=>{const x=k*KR,y=(M.su.y(k)+.4)*KR,u=M.su.gn*KR+17;g.fillStyle='rgba(20,12,4,.35)';g.fillRect(x-38,y-u+8,84,u*2);g.strokeStyle='#2a1d10';g.lineWidth=2;const tas=o.kl==='b'||o.kl==='k';for(let q=-u;q<u;q+=11){g.fillStyle=tas?(r()<.5?'#a99f8a':'#968b75'):r()<.5?'#a17645':'#93693b';g.fillRect(x-40,y+q,80,11);g.strokeRect(x-40,y+q,80,11);}g.fillStyle=tas?'#857a66':'#6b4a28';for(const s of[-43,37]){g.fillRect(x+s,y-u-4,6,u*2+8);g.strokeRect(x+s,y-u-4,6,u*2+8);}});}
  /* deniz */
  if(M.den){const s=M.den.y,P=p=>{const L=[];for(let y=-1;y<=CH+1;y+=.5)L.push([(M.den.x(cl(y,0,CH))+s*p)*KR,y*KR]);return L;},dl=(p,f)=>{const L=P(p);g.beginPath();g.moveTo(s<0?-9:W+9,-30);L.forEach(q=>g.lineTo(...q));g.lineTo(s<0?-9:W+9,H+30);g.closePath();g.fillStyle=f;g.fill();return L;};
    dl(-2.6,kum+'88');dl(-1.7,kum);const L=dl(0,suR[1]);cz(L,3,'#2a1d10');cz(P(.35),5,'rgba(240,250,250,.75)');dl(1.6,suR[0]+'99');dl(3.4,suR[0]);for(let i=0;i<70;i++){const y=r()*CH,d=.8+r()*8;dalga((M.den.x(y)+s*d)*KR,y*KR,8+r()*12);}}
  /* harabe ve kütükler */
  const oz={sutun:(x,y,n)=>{const h=[92,54,30][n];g.fillStyle='rgba(20,16,6,.35)';g.beginPath();g.ellipse(x+14,y,26,8,0,0,7);g.fill();const f=g.createLinearGradient(x-13,0,x+13,0);f.addColorStop(0,'#e9e0c8');f.addColorStop(.6,'#c4b899');f.addColorStop(1,'#8b7f66');g.fillStyle=f;g.strokeStyle='#2a1d10';g.lineWidth=2.4;g.beginPath();g.moveTo(x-12,y);g.lineTo(x-11,y-h+4);g.lineTo(x-3,y-h-5);g.lineTo(x+4,y-h+3);g.lineTo(x+11,y-h-2);g.lineTo(x+12,y);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(70,58,38,.5)';g.lineWidth=1.4;for(const q of[-6,0,6]){g.beginPath();g.moveTo(x+q,y-3);g.lineTo(x+q,y-h+8);g.stroke();}g.fillStyle='#b9ad8f';g.strokeStyle='#2a1d10';g.lineWidth=2.2;g.fillRect(x-17,y-6,34,10);g.strokeRect(x-17,y-6,34,10);if(!n){g.fillRect(x-17,y-h-8,34,11);g.strokeRect(x-17,y-h-8,34,11);}},
    duvar:(x,y)=>{const u=[40,58,34,66,48,22,30];u.forEach((h,i)=>{const X=x-63+i*18;for(let q=0;q<h;q+=11){g.fillStyle=['#c9bd9f','#b3a688','#a09375'][(i*3+q)%3];g.strokeStyle='#2a1d10';g.lineWidth=1.6;g.fillRect(X,y-q-11,18,11);g.strokeRect(X,y-q-11,18,11);}});},
    kutuk:(x,y)=>{g.fillStyle='rgba(20,16,6,.3)';g.beginPath();g.ellipse(x+6,y,20,7,0,0,7);g.fill();g.fillStyle='#6e4e30';g.strokeStyle='#241709';g.lineWidth=2.2;g.beginPath();g.moveTo(x-13,y);g.lineTo(x-10,y-15);g.lineTo(x+10,y-15);g.lineTo(x+14,y);g.closePath();g.fill();g.stroke();g.fillStyle='#d9b680';g.beginPath();g.ellipse(x,y-15,10.5,5,0,0,7);g.fill();g.stroke();g.lineWidth=1;g.beginPath();g.ellipse(x,y-15,5,2.3,0,0,7);g.stroke();}};
  for(let i=0;i<420;i++){const x=r()*W,y=r()*H,X=x/KR|0,Y=y/KR|0,q=M.g[Y][X];if(q==='s'||Math.abs(x/KR-M.yolX[Y])<2.6||M.yan&&Math.abs(y/KR-M.yan(x/KR))<2||M.den&&(M.den.y<0?X<M.den.x(Y)+3:X>M.den.x(Y)-3)||M.gol.some(p=>((X-p.x)/(p.a+1))**2+((Y-p.y)/(p.b+1))**2<1))continue;const v=r()*3|0,u=r();bas((t==='col'?(u<.5?'otc':'cakilc'):o.kis?(u<.3?'cakil':'otc'):u<.7?'oty':u<.85?'cicek':'cakil')+v,x,y,.8+r()*.5);}
  M.N.slice().sort((a,b)=>a.y-b.y).forEach(n=>{if(n.ad[0]==='*'){const m=/^\*(\D+)(\d?)/.exec(n.ad);oz[m[1]](n.x*KR,n.y*KR,+m[2]);}else bas(n.ad,n.x*KR,n.y*KR,n.o);});
  /* hava */
  const ort=(k,f)=>{g.globalCompositeOperation=k;g.fillStyle=f;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';};
  if(o.hava==='aksam'){const f=g.createLinearGradient(0,0,W,H);f.addColorStop(0,'#ffc27a');f.addColorStop(1,'#8a6f9c');g.globalAlpha=.55;ort('multiply',f);g.globalAlpha=1;}
  if(o.hava==='bulut')for(let i=0;i<7;i++){const x=r()*W,y=r()*H,a=170+r()*200,q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(20,28,40,.34)');q.addColorStop(.6,'rgba(20,28,40,.22)');q.addColorStop(1,'rgba(20,28,40,0)');g.save();g.translate(x,y);g.scale(a,a*.5);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore();}
  if(o.hava==='sis')for(let i=0;i<34;i++){const x=r()*W,y=r()*H,a=160+r()*240,q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(232,236,236,.30)');q.addColorStop(1,'rgba(232,236,236,0)');g.save();g.translate(x,y);g.scale(a,a*.36);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore();}}

/* ---------- oyuna bağlantı: oyun_44 haritaSec, zeminYukle ---------- */
const BUYUK={ova:500,nehir:300,kar:450,col:500,tepe:360,orman:200,gecit:180};
const slim=Y=>({tur:Y.tur,orman:+Y.orman.toFixed(2),dag:+Y.dag.toFixed(2),col:+Y.col.toFixed(2),nehir:Y.nehir,x:+Y.x.toFixed(1),y:+Y.y.toFixed(1),islak:+Math.min(99,Y.islak).toFixed(1),kiyi:Y.kiyi,kl:Y.kl,
  kale:Y.kale&&Y.kale.d<3.2?{d:Y.kale.d,k:{ad:Y.kale.k.ad,tur:Y.kale.k.tur,res:Y.kale.k.res}}:null,koy:Y.koy&&Y.koy.d<2.6?{d:Y.koy.d,k:{ad:Y.koy.k.ad,ev:Y.koy.k.ev,boy:Y.koy.k.boy}}:null});
/* tohum ve yer bilgisi savaşa yazılır (sv.ur41): oyun kapanıp açılınca alan aynı kurulur */
function koy(sv){const u=sv.ur41,M=uret(u.t,u.Y,u.k);if(!M)return false;const k=sv.hrt41='u'+u.t;for(const i in HARITALAR)if(/^u-?\d/.test(i)&&i!==k)delete HARITALAR[i];
  const o=M.o,yer=Math.round(BUYUK[M.tur]*(o.koy?.55:1)*(o.kiyi?.8:1)*(o.ek==='gol'?.85:1));HARITALAR[k]={w:W,h:H,g:M.g,dy:.2,cz:.6,sg:yer,ad:ad(M)[0],yer:o.koy?o.koy.ad:o.kale?o.kale.ad:'',ur:M};sv.ayna41=0;return true;}
function sec(sv){try{if(sv.ogr||sv.ic41)return false;if(sv.ur41)return koy(sv);const D=window.__ur29,P=D&&D.uret&&D.konum();if(!P)return false;const Y=D.uret.yer(P.x,P.y);if(!Y)return false;
  let kis=false;try{const a=ayNo();kis=a<=1||a===11;}catch(e){}/* aynı yerde yapılan her savaşın alanı aynı araziyi taşır, dizilişi değişir */
  sv.ur41={t:(Math.imul(D.uret.tohum,31)^Math.imul(P.x*4|0,7349)^Math.imul(P.y*4|0,9151)^Math.imul(S.gun|0,104729))|0,k:kis,Y:slim(Y)};return koy(sv);}catch(e){if(window.console)console.error('su41',e);sv.ur41=null;return false;}}
/* zemin resmi: atlas hazır olunca çizilir. Savaş çizicisi resim beklediği için tuvale resim gibi davranacak alanlar eklenir */
function zemin(k){const M=HARITALAR[k],c=document.createElement('canvas');c.complete=false;c.naturalWidth=0;const yap=AT=>{ciz(M.ur,AT,c);c.naturalWidth=W;c.naturalHeight=H;c.complete=true;};
  __at29.yukle().then(AT=>setTimeout(()=>yap(AT),20)).catch(()=>{const g=c.getContext('2d');c.width=74;c.height=67;M.g.forEach((s,y)=>{for(let x=0;x<74;x++){g.fillStyle={'#':'#4d5f2c','s':'#5a93a6','h':'#b5b063'}[s[x]]||'#8ba046';g.fillRect(x,y,1,1);}});c.naturalWidth=74;c.naturalHeight=67;c.complete=true;});return c;}
window.__su41={sec,zemin,uret,ciz,ad,slim};
})();
