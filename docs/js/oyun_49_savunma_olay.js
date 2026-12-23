/* ================= ŞEHİR SAVUNMASI · ABLUKA OYUNLARI =================
   Abluka olaylarına verilen karşılıklar. Her iş ayrı bir oyundur; kuşatma ekranındaki oyunların savunan tarafı.
   Kullanım: const o=Olaylar[ad](X); o.adim(dt), o.ciz(t), o.bas(q), o.sur(q), o.birak(q). Sonuç X.bitir(true|false).
   X: {Z, alet, kare, alev, bar, halk, parca, yari, cizgi, ses, yaz, R, q}  q: o yere nöbetçi koymuşsan iş kolaylaşır */
(function(){
if(typeof window==='undefined'||window.SAVUNMA49)return;
'use strict';
const cl=(x,a,b)=>x<a?a:x>b?b:x,uz=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),BEY=[1,1,1];
const O=window.SAVUNMA49={};
O.BILGI={
 kuyu:{ad:'Kuyuda yabancılar',haber:'Kuyu başında tanımadığımız adamlar görüldü. Suya zehir katacaklar!',nasil:'Halkın arasındaki zehircileri bul ve dokun. Ellerinde yeşil şişe parlar, ürkek yürürler. Suçsuza üç kez dokunma.'},
 sabotaj:{ad:'Ambara ateşli ok',haber:'Ambarın üstüne ateşli oklar yağıyor. Erzak yanarsa aç kalırız!',nasil:'Yanan yığınlara dokunup su dök. Üç yığın kül olursa ambar gider.'},
 sizma:{ad:'Surda kanca sesleri',haber:'Nöbetçi karanlıkta kanca sesi duydu. Sura tırmanıyorlar!',nasil:'Meşaleyi parmağınla sur boyunca gezdir. Işık bir tırmananın üstünde kalınca ipini keserler.'},
 rusvet:{ad:'Satılmış kapıcı',haber:'Kapıcılardan biri düşmandan akçe almış. Bu gece kapıyı açacak!',nasil:''},
 lagim:{ad:'Yer altından ses',haber:'Bardaktaki su titriyor. Lağımcılar surun altına tünel kazıyor!',nasil:'Yere dokunup su tası koy. Halka ne kadar çoksa tünel o kadar yakın. Tünelin üstünü bulursan çökertirsin.'},
 pusu:{ad:'Yol kesildi',haber:'Düşman erzak yolunu kesti. Kervanımız dışarıda kaldı!',nasil:'Arabadan kapıya yol çiz, devriyelerin ışığına girme. Arabaya dokunursan durur ya da yürür.'},
 izci:{ad:'Sur dibinde izciler',haber:'Düşman izcileri surun zayıf yerini gördü, kampa kaçıyorlar!',nasil:'Kaçan izcinin önüne dokun, ok oraya gider. İkisi kaçarsa zayıf yeri öğrenirler.'}};

/* ---------- kuyu: kalabalıkta zehirciyi seçme ---------- */
O.kuyu=X=>{const {Z,R}=X,K={x:430,y:915},say=X.q?2:3,L=[];let t=0,tut=0,yan=0,sira=0,su=0;const ad=['koylu','hanim','hamal','ekmekci','kocakari','yabanci'];
 const yer=()=>{const a=R()*6.283,r=190+R()*90;return {x:cl(430+Math.cos(a)*r*1.05,195,665),y:cl(925+Math.sin(a)*r*.8,740,1130)};};
 const ekle=z=>{const p=yer();L.push({z,ad:ad[R()*6|0],x:p.x,y:p.y,h:z?K:R()<.5?K:yer(),hiz:z?30:34+R()*22,b:R()*2,ph:R()*9,yon:1,f:0});};for(let i=0;i<10;i++)ekle(false);
 return {odak:[430,935,620],gece:.3,durum:()=>`${tut}/${say} zehirci · ${3-yan} hak`,kalan:()=>null,
 adim(dt){t+=dt;if(sira<say&&t>1.5+sira*6.5){ekle(true);sira++;}for(const u of L){if(u.git){u.git-=dt;u.y+=(u.kac?1:0)*0;continue;}if(u.b>0){u.b-=dt;if(u.b<=0&&!u.z)u.h=uz(u.h,K)<1?yer():K;continue;}
   const d=uz(u,u.h),s=u.h===K?62:8;if(u.z){u.ph+=dt;if(Math.sin(u.ph*1.7)>.82){u.dur=1;continue;}u.dur=0;}
   if(d<s){if(u.z){u.dok=(u.dok||0)+dt;if(u.dok>(X.q?3.4:2.6))return X.bitir(false);continue;}u.b=1+R()*2;continue;}let vx=(u.h.x-u.x)/d,vy=(u.h.y-u.y)/d;if(u.z){const w=Math.sin(u.ph*2.4)*.7,c=vx;vx-=vy*w;vy+=c*w;}u.x+=vx*u.hiz*dt;u.y+=vy*u.hiz*dt*.85;if(Math.abs(vx)>.2)u.yon=vx<0?-1:1;}
  for(const a of L)for(const b of L)if(a!==b){const d=uz(a,b);if(d<30&&d>0){a.x+=(a.x-b.x)/d*dt*14;a.y+=(a.y-b.y)/d*dt*14;}}for(let i=L.length;i--;)if(L[i].git!=null&&L[i].git<=0)L.splice(i,1);if(tut>=say)X.bitir(true);},
 bas(q){let e=null,d=38;for(const u of L){if(u.git)continue;const m=Math.hypot(u.x-q.x,u.y-34-q.y);if(m<d){d=m;e=u;}}if(!e)return;if(e.z){e.git=.9;tut++;X.ses('kilic',.4);X.yaz('Zehirci yakalandı!');}else{yan++;e.git=1.1;e.ks=1;X.ses('kalkan',.3);X.yaz('Suçsuz biriydi!');if(yan>=3)X.bitir(false);}},
 ciz(T){const S=L.map(u=>({y:u.y,f(){const b=88,a=u.git?cl(u.git*1.6,0,1):1;Z.golge(u.x,u.y,17,6,.35*a);X.halk(u.ad,u.z&&u.dur?1:u.b>0?0:2,u.x,u.y+Math.abs(Math.sin(T*7+u.ph))*(u.b>0||u.dur?0:-3),b,u.yon<0,a);
   if(u.git)Z.halka(u.x,u.y-40,34,40,u.ks?[1,.35,.25]:[.5,1,.55],a);else if(u.z){const p=Math.sin(T*3.4+u.ph);if(p>.25||u.dok){Z.nokta(u.x+u.yon*13,u.y-44,9,9,[.35,1,.45],.35*(u.dok?1:p));Z.nokta(u.x+u.yon*13,u.y-44,4,5,[.55,1,.6],.95);}if(u.dok)X.bar(u.x,u.y-96,44,u.dok/(X.q?3.4:2.6),[.45,1,.4]);}}}));S.push({y:K.y+24,f(){X.parca('kuyu',K.x,K.y+34,122);}});S.sort((a,b)=>a.y-b.y).forEach(s=>s.f());}};};

/* ---------- sabotaj: yangın söndürme ---------- */
O.sabotaj=X=>{const {Z,R}=X,Y=[[260,830],[430,800],[600,830],[275,1000],[435,1020],[590,1000]].map(p=>({x:p[0],y:p[1],v:0,o:0})),OK=[],SU=[];let t=0,sn=1,el=0;const T=26;
 return {odak:[430,900,640],gece:.45,durum:()=>`Kül olan ${Y.filter(y=>y.o).length}/3`,kalan:()=>1-t/T,
 adim(dt){t+=dt;el-=dt;sn-=dt;if(sn<=0&&t<T-3){sn=cl(1.35-t*.028,.6,2)*(X.q?1.3:1);const L=Y.filter(y=>!y.o),y=L[R()*L.length|0];if(y)OK.push({y,x0:y.x+(R()-.5)*300,y0:520,t:0,d:.85});X.ses('ok',.25,.1);}
  for(let i=OK.length;i--;){const o=OK[i];o.t+=dt;if(o.t>=o.d){if(!o.y.o)o.y.v=Math.min(1,o.y.v+.3);OK.splice(i,1);}}for(let i=SU.length;i--;)if((SU[i].t+=dt)>.45)SU.splice(i,1);
  for(const y of Y)if(y.v>0&&!y.o){y.v+=dt*(X.q?.07:.1);if(y.v>=1){y.o=1;X.ses('hasar',.5);X.yaz('Bir yığın kül oldu!');if(Y.filter(q=>q.o).length>=3)return X.bitir(false);}}if(t>=T)X.bitir(true);},
 bas(q){if(el>0)return;const y=Y.filter(y=>!y.o).sort((a,b)=>Math.hypot(a.x-q.x,a.y-30-q.y)-Math.hypot(b.x-q.x,b.y-30-q.y))[0];if(!y||Math.hypot(y.x-q.x,y.y-30-q.y)>75)return;el=.26;y.v=Math.max(0,y.v-.34);SU.push({x:y.x,y:y.y-24,t:0});X.ses('kalkan',.22,.05);},
 ciz(T){for(const y of Y){Z.golge(y.x,y.y+4,58,16,.4);X.alet('sandik',y.x,y.y+8,112,false,1,0,y.o);if(y.o)X.alev(y.x,y.y-14,16,T);else if(y.v>0){Z.nokta(y.x,y.y-26,70,58,[1,.5,.12],.16+.14*y.v);const n=1+Math.ceil(y.v*3);for(let i=0;i<n;i++)X.alev(y.x-34+i*24,y.y-20-(i%2)*18,22+y.v*30,T+i);X.bar(y.x,y.y+16,72,y.v,[1,.45,.2]);}}
  for(const o of OK){const p=o.t/o.d,x=o.x0+(o.y.x-o.x0)*p,y=o.y0+(o.y.y-30-o.y0)*p-Math.sin(p*3.14)*70;Z.halka(o.y.x,o.y.y-6,46*(1.3-p*.3),17,[1,.5,.2],.7);Z.cubuk(x-(o.y.x-o.x0)*.07,y-20,x,y,3.5,[.25,.16,.07],1);Z.nokta(x,y,14,14,[1,.55,.15],.45);Z.nokta(x,y,7,7,[1,.85,.4],1);}
  for(const s of SU)for(let i=0;i<9;i++){const a=i*.7,r=s.t*130;Z.nokta(s.x+Math.cos(a)*r*.8,s.y-14+Math.sin(a)*r*.5+s.t*60,8,8,[.5,.8,1],.9*(1-s.t/.45));}}};};

/* ---------- sızma: karanlıkta meşale gezdirme ---------- */
O.sizma=X=>{const {Z,R}=X,L=[],T0={x:430,y:470},r0=X.q?118:88,say=9,hak=X.q?3:2,sure=X.q?12:9.5;let t=0,cik=0,bit=0,gir=0,sn=.6;
 return {odak:[430,470,860],gece:.8,durum:()=>`Kesilen ip ${bit}/${say} · içeri giren ${gir}/${hak}`,kalan:()=>null,
 adim(dt){t+=dt;sn-=dt;if(sn<=0&&cik<say){let x,n=0;do x=135+R()*590;while(n++<20&&(L.some(u=>!u.d&&Math.abs(u.x-x)<70)||Math.abs(x-350)<44||Math.abs(x-510)<44));L.push({x,p:0,k:0,d:0,ph:R()*9});cik++;sn=Math.max(1,2.3-cik*.14);X.ses('kalkan',.16,.1);}
  for(const u of L){if(u.d){u.d+=dt;continue;}const g=Math.hypot(u.x-T0.x,470-T0.y)<r0;if(g){u.k+=dt;if(u.k>.7){u.d=.01;bit++;X.ses('kilic',.35);}}else{u.k=Math.max(0,u.k-dt*.5);u.p+=dt/sure;if(u.p>=1){u.d=.01;u.i=1;gir++;X.ses('boru',.4);X.yaz('Biri içeri girdi!');if(gir>=hak)return X.bitir(false);}}}
  if(bit+gir>=say)X.bitir(true);},
 bas(q){T0.x=q.x;T0.y=cl(q.y,380,580);},sur(q){T0.x=q.x;T0.y=cl(q.y,380,580);},
 ciz(T){const k=1+Math.sin(T*9)*.03;for(let i=0;i<7;i++)Z.nokta(T0.x,T0.y,r0*k*(1.25-i*.15),r0*k*(1.25-i*.15),[1,.72,.34],.07);
  for(const u of L){const a=u.d?cl(1-u.d*1.6,0,1):cl(1.35-Math.hypot(u.x-T0.x,470-T0.y)/r0,0,1);if(!u.d&&a<.2&&Math.sin(T*2.2+u.ph)>.9)Z.nokta(u.x,468,3,3,[.8,.85,1],.55);/* taş kıpırtısı */if(a<=0)continue;const f=cl(.25+u.p*.75,0,1);X.yari('p',u.x,480+(u.d&&!u.i?u.d*60:0),70,f,a);X.parca('cengel',u.x+15,482,24,a);if(!u.d)X.bar(u.x,418,34,1-u.k/.7,[1,.8,.35]);}
  X.alev(T0.x,T0.y+34,26,T);Z.cubuk(T0.x,T0.y+34,T0.x,T0.y+66,8,[.35,.2,.1],1);}};};

/* ---------- lağım: su tasıyla tünel arama ---------- */
O.lagim=X=>{const {Z,R}=X,H={x:200+R()*460,y:760+R()*230},hak=(X.q?8:5)+(X.gece||0),L=[],AD=['Su kıpırdamıyor','Su hafifçe titriyor','Su titriyor','Su dalgalanıyor','Su taşacak gibi!'];let t=0,bul=0;
 return {odak:[430,880,680],gece:.45,durum:()=>`Kalan tas ${hak-L.length}`,kalan:()=>null,
 adim(dt){t+=dt;if(bul&&(bul+=dt)>1.3)X.bitir(true);else if(!bul&&L.length>=hak&&(L.son=(L.son||0)+dt)>1)X.bitir(false);},
 bas(q){if(bul||L.length>=hak)return;q={x:cl(q.x,170,690),y:cl(q.y,725,1040)};const d=uz(q,H),s=d<48?5:d<100?4:d<170?3:d<255?2:d<350?1:0;L.push({x:q.x,y:q.y,s,t});if(s===5){bul=.01;X.ses('hasar',.7);X.yaz('Tünel çöktü!');}else{X.yaz(AD[s]);X.ses('kalkan',.2);}},
 ciz(T){if(bul){Z.nokta(H.x,H.y,70*Math.min(1,bul*3),34*Math.min(1,bul*3),[.13,.08,.04],.95);Z.halka(H.x,H.y,78,40,[.6,.42,.25],.9);for(let i=0;i<10;i++){const a=i*.63,r=bul*90;Z.nokta(H.x+Math.cos(a)*r,H.y+Math.sin(a)*r*.5-Math.sin(Math.min(1,bul)*3.1)*40,9,8,[.5,.38,.24],cl(1.2-bul,0,1));}}
  for(const o of L){if(o.s===5)continue;for(let i=0;i<=o.s;i++){const p=(T*.55+i/(o.s+1))%1;if(o.s)Z.halka(o.x,o.y,18+p*(22+o.s*15),(18+p*(22+o.s*15))*.5,o.s>3?[1,.45,.25]:o.s>1?[1,.82,.4]:[.6,.85,1],(1-p)*.95);}X.parca('tas',o.x,o.y+12,42);for(let i=0;i<5;i++)Z.nokta(o.x-20+i*10,o.y+22,3.6,3.6,i<o.s+0?(o.s>3?[1,.45,.25]:[1,.82,.4]):[.3,.34,.42],1);}
  if(!L.length)Z.halka(430,880,40+Math.sin(T*4)*5,20,BEY,.7);}};};

/* ---------- yol pususu: kervanı devriyelerin arasından geçirme ---------- */
O.pusu=X=>{const {Z,R}=X,ters=X.ters,kx=R()<.5?110:750,A=ters?{x:430,y:440,dur:1,yol:[]}:{x:kx,y:70,dur:1,yol:[]},H=ters?{x:kx,y:40}:{x:430,y:455},DV=[[[180,170],[430,150]],[[690,190],[430,230]],[[120,415],[610,415]],[[720,330],[540,345]]].slice(0,X.q?3:4).map(p=>({a:p[0],b:p[1],p:R(),h:.16+R()*.06,s:1,x:0,y:0})),B0={x:A.x,y:A.y},r=X.q?66:76,T=45;let t=0,gor=0,ciz=0;
 return {odak:[430,255,860],gece:.4,durum:()=>gor>0?'Görülüyorsun!':ters?'Ulağı yeşil halkaya ulaştır':'Kervanı kapıya getir',kalan:()=>1-t/T,
 adim(dt){t+=dt;for(const d of DV){if(d.b2>0){d.b2-=dt;}else{d.p+=d.s*d.h*dt;if(d.p>1||d.p<0){d.p=cl(d.p,0,1);d.s*=-1;d.b2=1.1;}}d.x=d.a[0]+(d.b[0]-d.a[0])*d.p;d.y=d.a[1]+(d.b[1]-d.a[1])*d.p;}
  if(!A.dur&&A.yol.length){let k=(ters?104:78)*dt;while(k>0&&A.yol.length){const h=A.yol[0],d=uz(A,h);if(Math.abs(h.x-A.x)>1)A.yon=h.x<A.x?-1:1;if(d<=k){A.x=h.x;A.y=h.y;A.yol.shift();k-=d;}else{A.x+=(h.x-A.x)/d*k;A.y+=(h.y-A.y)/d*k;k=0;}}}
  const g=Math.hypot(A.x-B0.x,A.y-B0.y)>45&&DV.some(d=>uz(d,A)<r);/* çıkış yeri güvenli */gor=g?gor+dt:Math.max(0,gor-dt*1.5);if(gor>.55)return X.bitir(false);if(Math.hypot(A.x-H.x,A.y-H.y)<46)return X.bitir(true);if(t>=T)X.bitir(false);},
 bas(q){ciz=Math.hypot(q.x-A.x,q.y-20-A.y)<90||(A.yol.length&&uz(q,A.yol[A.yol.length-1])<50?2:0);this.d=q;this.m=0;if(ciz===true)this.yeni=1;},
 sur(q){if(!ciz)return;if(!this.m&&uz(q,this.d)<8)return;if(!this.m){this.m=1;if(ciz===true)A.yol=[];A.dur=0;}const s=A.yol[A.yol.length-1]||A;q={x:cl(q.x,30,830),y:cl(q.y,20,462)};if(uz(q,s)>7)A.yol.push(q);},
 birak(){if(ciz===true&&!this.m){A.dur=A.dur?0:1;X.yaz(A.dur?'Kervan durdu':'Kervan yürüyor');}ciz=0;},
 ciz(T){for(const d of DV){for(let i=0;i<4;i++)Z.nokta(d.x,d.y,r*(1-i*.16),r*(1-i*.16)*.9,[1,.75,.35],.11);Z.halka(d.x,d.y,r,r*.92,gor>0&&uz(d,A)<r?[1,.3,.2]:[1,.8,.4],.8);Z.golge(d.x-14,d.y+18,15,5,.4);X.kare('p',Math.floor(T*6)%4,1,d.x-14,d.y+20,64,d.s<0);X.kare('o',Math.floor(T*6+2)%4,1,d.x+16,d.y+26,64,d.s<0);}
  if(A.yol.length)X.cizgi([{x:A.x,y:A.y},...A.yol],[1,.84,.36],true,4,true);const y=A.y+20+(A.dur||!A.yol.length?0:Math.sin(T*12)*1.2);if(ters){Z.golge(A.x,A.y+18,22,7,.4);X.atli(A.x,A.y+20,A.yon<0,T,!A.dur&&A.yol.length);}else X.parca('araba',A.x,y,74,1,A.yon<0);if(A.dur&&!A.yol.length)Z.halka(A.x,A.y+4,48+Math.sin(T*4)*4,26,BEY,.85);if(gor>0)X.bar(A.x,A.y-44,50,gor/.55,[1,.3,.2]);Z.halka(H.x,H.y,34+Math.sin(T*3)*4,16,[.5,1,.6],.9);}};};

O.ulak=X=>O.pusu(Object.assign({},X,{ters:1}));
O.BILGI.ulak={ad:'Yardım ulağı',nasil:'Atlıdan yeşil halkaya yol çiz, devriyelerin ışığına girme. Atlıya dokunursan durur ya da yürür.'};

/* ---------- izci: kaçanın önüne ok atma ---------- */
O.izci=X=>{const {Z,R}=X,L=[],OK=[],say=6;let t=0,cik=0,sn=.5,ok=X.q?14:10,vur=0,kac=0,yay=0;
 return {odak:[430,280,860],gece:.38,durum:()=>`Ok ${ok} · vurulan ${vur}/${say} · kaçan ${kac}/2`,kalan:()=>null,
 adim(dt){t+=dt;yay-=dt;sn-=dt;if(sn<=0&&cik<say){cik++;sn=2.6;L.push({x:130+R()*600,y:440,v:58+R()*22,f:R()*6,a:26+R()*26,ph:R()*9});}
  for(const u of L){if(u.o){u.o+=dt;continue;}u.f+=dt*1.5;u.vx=Math.cos(u.f)*u.a*1.5;u.x=cl(u.x+u.vx*dt,40,820);u.y-=u.v*dt;if(u.y<25){u.o=9;kac++;X.ses('boru',.35);X.yaz('Bir izci kaçtı!');if(kac>=2)return X.bitir(false);}}
  for(let i=OK.length;i--;){const o=OK[i];o.t+=dt;if(o.t<o.d)continue;let e=null,d=30;for(const u of L)if(!u.o){const m=Math.hypot(u.x-o.x,u.y-20-o.y);if(m<d){d=m;e=u;}}if(e){e.o=.01;vur++;X.ses('kilic',.35);}else o.yer=1;OK.splice(i,1);}
  if(vur+kac>=say)return X.bitir(true);if(ok<=0&&!OK.length){X.yaz('Ok bitti!');X.bitir(false);}},
 bas(q){if(yay>0||ok<=0||q.y>470)return;yay=.3;ok--;const x0=cl(q.x+(q.x<430?60:-60),90,770),d=Math.hypot(q.x-x0,q.y-500);OK.push({x0,y0:500,x:q.x,y:q.y,t:0,d:.32+d/620});X.ses('ok',.35);},
 ciz(T){for(const u of L){if(u.o>1.4)continue;Z.golge(u.x,u.y,14,5,.35);if(u.o)X.kare('o',Math.min(3,u.o*7|0),3,u.x,u.y+4,66,false);else X.kare('o',Math.floor(T*8+u.ph)%4,1,u.x,u.y,66,u.vx<0);}
  for(const o of OK){const p=o.t/o.d,f=p=>[o.x0+(o.x-o.x0)*p,o.y0+(o.y-o.y0)*p-Math.sin(p*3.14)*46],a=f(p),b=f(Math.max(0,p-.07));Z.halka(o.x,o.y,13,13,[1,.85,.4],.9);Z.cubuk(b[0],b[1],a[0],a[1],4,[.95,.9,.75],1);}}};};
})();
