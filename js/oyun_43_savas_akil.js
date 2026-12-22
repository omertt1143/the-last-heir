/* DÜŞMAN KOMUTANI
   Her yarım saniyede sahaya bakar ve bir safha seçer:
   yaklas  → bütün piyade tek hat hâlinde yürür, tek tek koşmaz
   ok      → hat durur, okçular öne çıkıp yıpratır (senin kalkan duvarına ok atmaz, açıktakini seçer)
   karsila → sen hücuma kalkarsan mızraklar dikilir, atlının çarpması boşa çıkar
   vur     → orta bekler, iki uç hattını sarar, sonra hep birlikte yüklenir
   Süvari yandan dolanıp okçuna iner, vurur, çekilir, yine gelir. Okçu yaklaşandan kaçar.
   Dalga aralarında oyuncunun ne yaptığını not eder, sonraki dalgayı ona göre kurar. */
window.DusmanAkli=function(M){/* M: savaş motorunun verdiği işlevler */
 const {uzak,yakin,yuru,serbest,darbe,okAt,TIP,EMIR,yazi,cl}=M,R=Math.random;
 let A,B,D,H;const DERS={duvar:0,suvari:0,hucum:0,n:0};
 const ort=L=>{let x=0,y=0;for(const u of L){x+=u.x;y+=u.y;}return {x:x/L.length,y:y/L.length};},rol=(L,r)=>L.filter(u=>u.rol===r&&!u.kac);
 function kur(b,d,h){B=b;D=d;H=h;A={faz:'yaklas',t:0,dt:0,top:0,yan:0,hz:0,soz:{}};const P=rol(D,'p');if(P.length){const c=ort(P),g=Math.max(1,...P.map(u=>Math.abs(u.x-c.x)));P.forEach(u=>{u.sira=(u.x-c.x)/g;u.kol=0;});
   const s=P.slice().sort((a,b)=>b.y-a.y);const n=Math.max(Math.ceil(P.length/2),1)>30?30:Math.ceil(P.length/2);s.forEach((u,i)=>u.kol=i/n|0);for(let k=0;k*n<P.length;k++){const L=P.filter(u=>u.kol===k).sort((a,b)=>a.x-b.x);L.forEach((u,i)=>{u.yer=i-(L.length-1)/2;u.sira=L.length>1?u.yer/((L.length-1)/2):0;});}}
  D.forEach(u=>{u.st=0;u.vt=0;u.kan=0;u.bekler=0;u.kacis=7;u.ok=30;});A.pn=P.length;}
 function soyle(k,s){if(A.soz[k])return;A.soz[k]=1;yazi(s);}
 function faz(f){A.faz=f;A.t=0;if(f==='ok'){A.p0=rol(D,'p').reduce((a,u)=>a+u.can,0);soyle('ok','Düşman okçusu öne çıktı');}if(f==='karsila')soyle('kar','Düşman mızraklarını dikti');if(f==='vur')soyle('vur',A.pn>7?'Düşman seni sarmaya geliyor':'Düşman hücuma kalktı');}
 function dusun(){const P=rol(D,'p'),O=rol(D,'o'),bp=rol(B,'p'),N=bp.length>3?bp:B;if(!N.length)return;const m=ort(N),e=ort(P.length?P:D);let ax=m.x-e.x,ay=m.y-e.y;const L=Math.hypot(ax,ay)||1;ax/=L;ay/=L;if(A.faz==='vur'&&A.a){ax=A.a.x;ay=A.a.y;}
  A.m=m;A.a={x:ax,y:ay};A.n={x:ay,y:-ax};A.gw=0;for(const u of N)A.gw=Math.max(A.gw,Math.min(320,Math.abs((u.x-m.x)*A.n.x+(u.y-m.y)*A.n.y)));
  if(!A.yan){let s=0;for(const u of rol(B,'s'))s+=Math.sign((u.x-m.x)*A.n.x+(u.y-m.y)*A.n.y);A.yan=s>0?-1:s<0?1:R()<.5?-1:1;}
  let gelen=0,dm=1e9;for(const u of B){const d=uzak(u,e);if(d<dm)dm=d;if(u.rol!=='o'&&u.mv>0&&d<390&&(u.x-(u.gx==null?u.x:u.gx))*-ax+(u.y-(u.gy==null?u.y:u.gy))*-ay>5)gelen++;u.gx=u.x;u.gy=u.y;}
  const dov=B.filter(u=>u.rol!=='o').length||1;A.hucum=gelen/dov>.32||gelen>9;if(A.hucum)DERS.hucum++;if(EMIR.p.duvar)DERS.duvar++;DERS.n++;
  if(A.faz==='yaklas'||A.faz==='ok'){const uzk=A.faz==='ok'?300:320;const bas=A.c&&A.faz==='ok'?A.c:serbest(m.x-ax*uzk,m.y-ay*uzk);A.c=bas;}
  const d0=P.length?P.reduce((a,u)=>a+(u.slot?uzak(u,u.slot):99),0)/P.length:0;
  if(A.faz==='yaklas'){if(A.hucum&&dm<330)faz('karsila');else if(A.t>16||d0<34)faz(O.length>3?'ok':'vur');}
  else if(A.faz==='ok'){const c=P.reduce((a,u)=>a+u.can,0);if(A.hucum)faz('karsila');else if(A.t>17||O.length<3||c<A.p0*.82)faz('vur');}
  else if(A.faz==='karsila'){if(!A.hucum&&A.t>3.5||A.t>12)faz('vur');}
  for(const u of P)u.slot=serbest(A.c.x+A.n.x*(u.yer||0)*31-ax*(u.kol||0)*32,A.c.y+A.n.y*(u.yer||0)*31-ay*(u.kol||0)*32);}
 function vurus(u,v,T,dt,hz){const d=uzak(u,v);if(d<=T.menzil){if(u.cd<=0)darbe(u,v);u.kos=0;return true;}yuru(u,v.x,v.y,T.hiz*(hz||1),dt);if(d<260)u.kos+=dt;return false;}
 function piyade(u,dt){const T=TIP.p;let v=u.hedef;u.ara=(u.ara||0)-dt;if(!v||v.can<=0||u.ara<=0){u.ara=.35+R()*.3;v=yakin(u,B,A.faz==='vur'?9999:78,null,true);u.hedef=v;}
  const d=v?uzak(u,v):1e9;if(d<70||A.faz!=='vur'&&v)return void vurus(u,v,T,dt);
  if(A.faz!=='vur'){const q=u.slot,k=q?uzak(u,q):0;if(k>9){u.bekler=k<40?u.bekler:0;yuru(u,q.x,q.y,T.hiz*(k>90?1.12:.9),dt);}else{u.bekler+=dt;u.dik=1;}return;}
  u.bekler=0;if(Math.abs(u.sira)>.5&&!u.kan&&A.pn>7){const s=Math.sign(u.sira),q=serbest(A.m.x+A.n.x*s*(A.gw+58)+A.a.x*22,A.m.y+A.n.y*s*(A.gw+58)+A.a.y*22);if(uzak(u,q)<46||A.t>11)u.kan=1;else return void yuru(u,q.x,q.y,T.hiz*1.18,dt);}
  else if(!u.kan&&A.pn>7&&A.t<2.6&&d>150)return;if(v)vurus(u,v,T,dt,1.08);}
 function okcu(u,dt){const T=TIP.o;let tk=yakin(u,B,96),td=96;if(tk){if(tk.rol==='o'||tk.rol==='p'&&EMIR.p.duvar&&!tk.yur)tk=null;else td=uzak(u,tk);}
  if(tk&&u.kacis>0&&u.y>70&&u.x>50&&u.x<H.w-50){u.kacis-=dt;const k=130/(td||1);yuru(u,u.x+(u.x-tk.x)*k-A.a.x*40,u.y+(u.y-tk.y)*k-A.a.y*40,T.hiz*1.12,dt);return;}
  const c=yakin(u,B,T.menzil);if(c){if(u.cd<=0)darbe(u,c);return;}
  const mz=M.okMenzil(u)-12;if(u.okcd<=0&&u.ok>0){let en=null,ep=1e9;for(const v of B){const d=uzak(u,v);if(d>mz)continue;let p=d*.5+v.can*.6;if(M.korunur(v,u))p+=400;if(v.rol==='o')p-=70;if(v.rol==='s')p-=30;if(p<ep){ep=p;en=v;}}
   if(en){u.ok--;okAt(u,en);return;}}
  if(u.ok<=0){const v=yakin(u,B,9999);if(v)vurus(u,v,T,dt);return;}
  if(A.faz==='yaklas'){const q=serbest(A.c.x+(u.x-A.c.x)*.985-A.a.x*78,A.c.y-A.a.y*78);if(uzak(u,q)>26)yuru(u,q.x,q.y,T.hiz,dt);return;}
  const v=yakin(u,B,9999,'o');if(v&&uzak(u,v)>mz-14)yuru(u,v.x,v.y,T.hiz,dt);}
 function suvari(u,dt){const T=TIP.s;u.st=u.st||0;
  /* kendi okçusuna inen olursa önce onu karşılar */u.ara=(u.ara||0)-dt;if(u.ara<=0){u.ara=.4+R()*.2;u.koru=null;for(const o of D){if(o.rol!=='o')continue;const v=yakin(o,B,110);if(v&&v.rol!=='o'&&uzak(u,v)<430){u.koru=v;break;}}if(!u.koru)u.koru=yakin(u,B,u.st<2?115:0,'s');
    if(u.koru&&M.korunur(u.koru,u))u.koru=null;}
  if(u.koru&&u.koru.can>0)return void vurus(u,u.koru,T,dt,1.1);
  const N=A.n,X=A.a,m=A.m,y=A.yan;
  if(A.faz==='yaklas'&&A.t<7){const q=serbest(A.c.x+N.x*y*(A.gw*.5+190)-X.x*30,A.c.y+N.y*y*(A.gw*.5+190)-X.y*30);if(uzak(u,q)>55)yuru(u,q.x,q.y,T.hiz*.55,dt);return;}
  if(u.st===0||u.st===1){soyle('suv','Düşman atlısı yandan dolanıyor');const f=u.st?[A.gw*.7+150,215]:[A.gw+230,-40],q=serbest(cl(m.x+N.x*y*f[0]+X.x*f[1],40,H.w-40),cl(m.y+N.y*y*f[0]+X.y*f[1],50,H.h-30));u.dol=(u.dol||0)+dt;if(uzak(u,q)<85||u.dol>7){u.st++;u.dol=0;}else yuru(u,q.x,q.y,T.hiz,dt);return;}
  if(u.st===3){u.vt-=dt;const v=yakin(u,B,260);if(u.vt<=0||!v){u.st=2;u.vt=0;return;}const k=150/(uzak(u,v)||1);yuru(u,cl(u.x+(u.x-v.x)*k,40,H.w-40),cl(u.y+(u.y-v.y)*k,40,H.h-24),T.hiz*1.1,dt);return;}
  let v=u.hedef;if(!v||v.can<=0||u.ara>.35){let ep=1e9;v=null;for(const b of B){let p=uzak(u,b)+b.can*.4;if(b.rol==='o')p-=190;if(M.korunur(b,u))p+=330;if(p<ep){ep=p;v=b;}}u.hedef=v;}
  if(!v)return;if(vurus(u,v,T,dt,1.12))u.vt+=dt;if(u.vt>2.3&&u.can>30&&B.length>6){u.st=3;u.vt=1.5+R()*.5;}}
 function komutan(u,dt){const T=TIP.k,v=yakin(u,B,130);if(v)return void vurus(u,v,T,dt);if(D.length<7){const h=yakin(u,B,9999);if(h)vurus(u,h,T,dt);return;}const q=serbest(A.c.x-A.a.x*150,A.c.y-A.a.y*150);if(uzak(u,q)>40)yuru(u,q.x,q.y,T.hiz*.5,dt);}
 return {kur,sifirla(){for(const k in DERS)DERS[k]=0;},get faz(){return A&&A.faz;},
  adim(b,d,dt){B=b;D=d;A.t+=dt;A.top+=dt;A.dt-=dt;if(A.dt<=0||!A.m){A.dt=.5;dusun();}if(A.top>75&&A.faz!=='vur')faz('vur');},
  birim(u,dt){if(!A.m)return;({p:piyade,o:okcu,s:suvari,k:komutan})[u.rol](u,dt);},
  /* sonraki dalganın birleşimi: [piyade, okçu] payı ve oyuncuya gösterilecek cümle */
  ders(or){const n=DERS.n||1,o=or.slice();let s='';if(DERS.duvar/n>.6){o[1]+=.13;o[0]-=.13;s='Kalkan duvarını gördüler, daha çok okçuyla geliyorlar.';}else if(DERS.hucum/n>.16){o[0]+=.14;o[1]-=.05;s='Hücumunu gördüler, mızraklı piyadeyi artırdılar.';}this.sifirla();return {o,s};}};};
