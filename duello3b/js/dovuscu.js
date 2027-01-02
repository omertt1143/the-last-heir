/* İSKELET: hareketi okur, ayağı yere basar, kılıcı rakibin kılıcına yetiştirir. Görüntüden bağımsızdır:
   poz() 19 eklemin ve kılıcın dünya konumunu verir; üstüne ister kemik, ister çizilmiş kıyafet giydirilir. */
const V=THREE.Vector3,v3=(x,y,z)=>new V(x,y,z),KIL=.84,UZ=HAREKET.uz,ATA=HAREKET.ata,K=HAREKET.klip;
const EK={kalca:0,sk:1,sd:2,sa:3,sp:4,gk:5,gd:6,ga:7,gp:8,bel:9,gogus:10,boyun:11,tepe:12,so:13,sde:14,se:15,go:16,gde:17,ge:18};
const yum=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x);};
/* klibin f karesindeki kemik yönleri (18 kemik + kılıç) */
function ornek(ad,f,o){const k=K[ad];f=Math.max(0,Math.min(k.n-1.001,f));const i=Math.floor(f),u=f-i;
 for(let j=0;j<18;j++){const a=(i*18+j)*3,b=a+54,d=k.d;o[j].set(d[a]+(d[b]-d[a])*u,d[a+1]+(d[b+1]-d[a+1])*u,d[a+2]+(d[b+2]-d[a+2])*u).normalize();}
 const a=i*3,d=k.k;o[18].set(d[a]+(d[a+3]-d[a])*u,d[a+1]+(d[a+4]-d[a+1])*u,d[a+2]+(d[a+5]-d[a+2])*u).normalize();
 return o;}
const yonler=()=>Array.from({length:19},()=>v3(0,0,1));
/* yerel iskelet: kalça başlangıçta, en alttaki ayak yerde */
function kur(y,E){E[0].set(0,0,0);for(let j=1;j<19;j++)E[j].copy(y[j-1]).multiplyScalar(UZ[j]).add(E[ATA[j]]);
 const alt=Math.min(E[3].y-.07,E[7].y-.07,E[4].y-.02,E[8].y-.02);for(const e of E)e.y-=alt;return E;}
/* iki kemikli uzanma: a kökü, h hedef, kut dirseğin/dizin baktığı yer */
function uzan(a,h,L1,L2,kut,orta){const d=h.clone().sub(a);let l=d.length();const en=(L1+L2)*.995;if(l>en){d.multiplyScalar(en/l);l=en;h.copy(a).add(d);}
 const n=d.clone().divideScalar(l||1),c=(L1*L1-L2*L2+l*l)/(2*l),s=Math.sqrt(Math.max(0,L1*L1-c*c)),p=kut.clone().sub(a);p.addScaledVector(n,-p.dot(n));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();
 orta.copy(a).addScaledVector(n,c).addScaledVector(p,s);}
class Dovuscu{
 constructor(){this.y=yonler();this.y0=yonler();this.g=yonler();this.E=Array.from({length:19},()=>v3(0,0,0));this.kil=v3(0,1,0);this.ad='gard';this.f=0;this.gk=v3(.16,.6,.78).normalize();this.gec=1;this.sure=.01;this.yer=v3(0,0,0);this.bak=0;this.ayak=[null,null];this.hiz=0;this.z=Math.random()*9;this.yas=0;this.egY=v3(0,0,0);this.eg=0;this.cok=0;this.blok=null;ornek('gard',4,this.y);}
 oynat(ad,f,hiz,sure){for(let i=0;i<19;i++)this.y0[i].copy(this.y[i]);this.ad=ad;this.f=f;this.hiz=hiz;this.gec=0;this.sure=sure;}
 dunya(p){return p.applyAxisAngle(UST,this.bak).add(this.yer);}
 yon(p){return p.applyAxisAngle(UST,this.bak);}
 adim(s){this.z+=s;this.f+=this.hiz*HAREKET.fps*s;this.gec=Math.min(1,this.gec+s/this.sure);const u=yum(this.gec);
  if(this.ad==='gard')this.f=4;if(K[this.ad].don)while(this.f>=K[this.ad].n-1.01)this.f-=K[this.ad].n-1;
  ornek(this.ad,this.f,this.g);if(this.ad==='gard')this.g[18].copy(this.gk);for(let i=0;i<19;i++)this.y[i].copy(this.y0[i]).lerp(this.g[i],u).normalize();
  const t=yonler();for(let i=0;i<19;i++)t[i].copy(this.y[i]);
  /* nefes ve tetikte salınım */
  const n=Math.sin(this.z*3.1)*.022;if(this.ad==='gard'||this.ad[0]==='b'){t[8].x+=Math.sin(this.z*2.7)*.05;t[9].x+=Math.sin(this.z*2.7)*.04;}t[9].z+=n;t[10].z-=n;t[13].y+=n*1.5;t[16].y+=n*1.5;t[18].x+=Math.sin(this.z*1.7)*.035;t[18].y+=Math.sin(this.z*2.1)*.02;
  /* sarsıntı ve çökme */
  /* sarsıntı bir karede sıçramasın, hızla binsin */this.eb=(this.eb||0)+(this.eg-(this.eb||0))*Math.min(1,s*22);if(this.eb>.001){const e=this.eb;for(const j of[8,9,10,11]){t[j].addScaledVector(this.egY,e*(.35+(j-8)*.12));}for(const j of[12,13,15,16])t[j].addScaledVector(this.egY,e*.25);t[18].y-=e*.5;this.eg*=Math.pow(.02,s);}
  if(this.cok>0){const c=yum(this.cok);for(const j of[8,9,10])t[j].z+=c*.45;t[11].z+=c*1.1;t[15].lerp(v3(-.3,-.9,.25),c);t[16].lerp(v3(-.35,-.9,.1),c);t[16+1].lerp(v3(-.1,-.9,.4),c);t[18].lerp(v3(-.5,-.55,.6),c);t[13].lerp(v3(.25,-.95,.1),c);t[14].lerp(v3(-.2,-.5,.8),c);}
  for(const q of t)q.normalize();
  const E=kur(t,this.E);let dus=this.ad==='gard'?.05:0;dus+=(this.ad==='gard'||this.ad[0]==='b'?.03+Math.sin(this.z*6.2)*.022:0)+(this.cok>0?yum(this.cok)*.42:0);
  for(let j=0;j<19;j++)if(j===0||j>8||j===1||j===5)E[j].y-=dus;
  for(const e of E)this.dunya(e);this.kil.copy(t[18]);this.yon(this.kil);
  if(!this.serbest)this.ayakla(s);if(this.blok)this.karsila();}
 /* ayaklar yere kilitli; gövde uzaklaşınca sırayla adım atar */
 ayakla(s){[[1,2,3,4],[5,6,7,8]].forEach(([k,d,a,p],i)=>{const E=this.E,hed=E[a].clone(),uc=E[p].clone().sub(E[a]),kut=E[d].clone().add(this.yon(v3(0,0,.5)));let A=this.ayak[i];
   if(!A)A=this.ayak[i]={y:hed.clone(),u:uc.clone(),t:1};const o=this.ayak[1-i],yere=hed.y<.16,uz=Math.hypot(hed.x-A.y.x,hed.z-A.y.z);
   if(A.t>=1&&(uz>.34||(uz>.1&&(!o||o.t>=1)))){A.t=0;A.b=A.y.clone();A.bu=A.u.clone();A.s=uz>.34?.15:.2;}
   if(A.t<1){A.t=Math.min(1,A.t+s/A.s);const q=yum(A.t);A.y.copy(A.b).lerp(hed,q);A.y.y+=Math.sin(Math.PI*A.t)*Math.min(.11,.04+uz*.2);A.u.copy(A.bu).lerp(uc,q);}
   else A.y.y+=((yere?Math.max(.07,Math.min(.1,hed.y)):hed.y)-A.y.y)*Math.min(1,s*10);
   E[a].copy(A.y);uzan(E[k],E[a],UZ[d],UZ[a],kut,E[d]);E[p].copy(E[a]).addScaledVector(A.u.clone().normalize(),UZ[p]);if(E[p].y<.02)E[p].y=.02;});}
 /* kılıcı, gelen kılıcın geçeceği noktaya dik koyar */
 karsila(){const b=this.blok,w=yum(b.w),E=this.E;if(w<=0)return;const el=b.n.clone().addScaledVector(b.b,-KIL*b.yer),h=E[18].clone().lerp(el,w),kut=E[17].clone();
  uzan(E[16],h,UZ[17],UZ[18],kut,E[17]);E[18].copy(h);/* kol yetişmediyse kılıç yine de temas noktasından geçsin */const kb=b.n.clone().sub(h),l=kb.length();this.kil.lerp(l>.12?kb.divideScalar(l):b.b,w).normalize();}
}
const UST=v3(0,1,0);
/* saldırı klibinin temas anındaki kılıcı, saldıranın kendi eksenlerinde */
const TEMAS={};for(const ad of['soldan','sagdan','solalt','sagalt','tepeden']){const E=Array.from({length:19},()=>v3(0,0,0)),y=yonler(),c=K[ad].c;kur(ornek(ad,c,y),E);const onceki=Array.from({length:19},()=>v3(0,0,0)),y2=yonler();kur(ornek(ad,c-2,y2),onceki);
 const uc=E[18].clone().addScaledVector(y[18],KIL*.66);TEMAS[ad]={el:E[18].clone(),k:y[18].clone(),n:uc,hiz:uc.clone().sub(onceki[18].clone().addScaledVector(y2[18],KIL*.66)).normalize(),uc:E[18].clone().addScaledVector(y[18],KIL)};}
const BLOKU={soldan:'bsol',solalt:'bsol',sagdan:'bsag',sagalt:'bsag',tepeden:'btepe'};
/* KARŞILAŞMA: bir saldıran, bir savunan, üç sonuç: blok, celme, isabet */
class Dovus{
 constructor(olay){this.a=new Dovuscu();this.b=new Dovuscu();this.olay=olay||(()=>{});this.ara=2.15;this.hedefAra=2.15;this.don=0;this.t=0;this.is=null;this.sira=[];this.orta=0;this.yerlestir();}
 yerlestir(){const x=Math.sin(this.don),z=Math.cos(this.don);this.a.yer.set(-x*(this.ara/2)+x*this.orta,0,-z*(this.ara/2)+z*this.orta);this.b.yer.set(x*(this.ara/2)+x*this.orta,0,z*(this.ara/2)+z*this.orta);this.a.bak=this.don;this.b.bak=this.don+Math.PI;}
 get bos(){return !this.is&&!this.sira.length;}
 saldir(kim,ad,sonuc){this.sira.push({kim,ad,sonuc});}
 basla(q){const S=q.kim==='a'?this.a:this.b,D=S===this.a?this.b:this.a,T=TEMAS[q.ad],k=K[q.ad],isa=q.sonuc==='isabet';
  this.is={...q,S,D,T,k,t:0,Tc:.78,ilk:this.ara,mes:isa?T.uc.z-.1:Math.max(1.0,T.n.z+(q.ad==='tepeden'?.46:q.ad==='solalt'||q.ad==='sagalt'?.24:.5)),oldu:false};S.oynat(q.ad,0,0,.3);this.olay('hazir',q);}
 adim(s){this.t+=s;const q=this.is;
  if(!q){if(this.sira.length)this.basla(this.sira.shift());else{this.ara+=(2.15+Math.sin(this.t*.9)*.13-this.ara)*Math.min(1,s*2.6);this.don+=s*.13;this.orta*=Math.pow(.5,s);}}
  else{q.t+=s;const c=q.k.c,u=q.t/q.Tc;
   if(u<1){/* kurulur, bekler, patlar */q.S.hiz=0;const e=u<.62?.42*yum(u/.62):.42+.58*Math.pow((u-.62)/.38,1.35);q.S.f=c*e;this.ara=q.ilk+(q.mes-q.ilk)*yum((u-.25)/.7);
    if(q.sonuc!=='isabet'){const g=q.sonuc==='celme'?.62:.48;if(u>g&&!q.b){q.b=true;q.D.oynat(BLOKU[q.ad],0,K[BLOKU[q.ad]].c/HAREKET.fps/((1-g)*q.Tc),.2);}if(q.b)this.blokKur(q,(u-g)/(1-g)/.85);}}
   else if(!q.oldu){q.oldu=true;this.ara=q.mes;const n=q.S.dunya(q.T.n.clone());
    if(q.sonuc==='isabet'){q.S.hiz=1;const h=q.S.yon(q.T.hiz.clone()),g=h.clone().applyAxisAngle(UST,-q.D.bak);g.z-=.55;q.D.egY.copy(g.normalize());q.D.eg=1.15;q.D.kilit=0;this.olay('isabet',{...q,n,h});}
    else{q.S.hiz=q.sonuc==='celme'?-1.15:-.55;if(q.sonuc==='celme'){q.S.egY.set(-q.T.hiz.x*.6,0,-.8);q.S.eg=1;}this.olay(q.sonuc,{...q,n,h:q.S.yon(q.T.hiz.clone())});}}
   if(q.oldu){const p=q.t-q.Tc;this.ara+=(q.mes+(q.sonuc==='isabet'?.42:q.sonuc==='celme'?.3:.1)-this.ara)*Math.min(1,s*6);
    if(q.sonuc!=='isabet'){if(p<.2)this.blokKur(q,1,q.sonuc==='celme'?yum(p/.2):0);else if(q.D.blok){q.D.blok.w=Math.max(0,1-(p-.2)/.22);if(!q.D.blok.w)q.D.blok=null;}
     if(p>.24&&!q.don1){q.don1=true;q.D.oynat('gard',4,0,.34);}if(p>(q.sonuc==='celme'?.42:.26)&&!q.don2){q.don2=true;q.S.oynat('gard',4,0,.42);}}
    else if(p>.42&&!q.don2){q.don2=true;q.S.oynat('gard',4,0,.45);}
    const son={blok:this.sira.length?.34:.75,celme:this.sira.length?.3:.95,isabet:.95}[q.sonuc];if(p>son){q.D.blok=null;this.is=null;this.olay('bosta',q);}}}
  this.yerlestir();this.a.adim(s);this.b.adim(s);}
 blokKur(q,w,it){/* dikme yönü: gelen kılıca da yönüne de dik */
  const T=q.T,sa=Math.sin(this.don+(q.S===this.b?Math.PI:0)),ca=Math.cos(this.don+(q.S===this.b?Math.PI:0)),bak=q.S.bak,tasi=p=>p.clone().applyAxisAngle(UST,bak);
  const n=tasi(T.n).add(q.S===this.a?this.a.yer:this.b.yer),kalan=this.ara-q.mes;n.x+=sa*kalan;n.z+=ca*kalan;
  const k=tasi(T.k),h=tasi(T.hiz),b=k.clone().cross(h);if(q.ad==='tepeden'){const sol=v3(1,0,0).applyAxisAngle(UST,q.D.bak);if(b.dot(sol)<0)b.negate();b.y+=.12;}else if((b.y<0)!==(T.n.y<.8))b.negate();
  const ileri=v3(0,0,1).applyAxisAngle(UST,q.D.bak);b.normalize().addScaledVector(ileri,.28).normalize();if(it){n.addScaledVector(h,-.3*it);b.addScaledVector(h,-.5*it).normalize();}
  q.D.blok={n,b,w:Math.min(1,w),yer:.42};}
}
