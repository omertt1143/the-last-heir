/* SON SAHNE: yenilen rakip kılıcını düşürüp diz çöker; karara göre son darbe iner, elinden tutulup kaldırılır ya da elleri arkada esir alınır.
   Yalnız görünüştür. Duruşlar elle yazılmış kemik yönleridir (x sol, y yukarı, z oyuncuya doğru), aradaki geçişi yumuşatır. */
{
const AGAC=HAREKET.ata,A=(s,t)=>s.map((x,i)=>t&&t[i]?t[i]:x).map(x=>v3(...x).normalize());
/* kemik sırası: kalça-sol, uyluk, baldır, ayak | sağ dördü | bel, göğüs, boyun, baş | sol omuz, üst kol, ön kol | sağ omuz, üst kol, ön kol */
const DIZ_=[[.9,-.4,.1],[.2,-.82,.54],[0,-.2,-.98],[0,-.5,-.86],[-.9,-.4,.1],[-.2,-.82,.54],[0,-.2,-.98],[0,-.5,-.86],[0,.98,.18],[0,.93,.36],[0,.84,.54],[0,.72,.69],[.98,.1,.1],[.3,-.9,.3],[-.35,-.45,.82],[-.98,.1,.1],[-.3,-.9,.3],[.35,-.45,.82]];
const POZ={
 diz:{y:DIZ_},
 bekle:{y:A(DIZ_,{8:[0,1,.06],9:[0,.98,.18],10:[0,.97,.24],11:[0,.98,.2]}).map(x=>x.toArray())},
 uzat:{y:A(DIZ_,{8:[0,.97,.2],9:[.06,.95,.3],10:[0,.95,.3],11:[0,.98,.15],16:[-.05,-.1,.99],17:[.05,.3,.95]}).map(x=>x.toArray())},
 tek:{y:[[.9,-.4,.1],[.12,-.95,.1],[0,-.25,-.97],[0,-.8,-.6],[-.9,-.3,.1],[-.15,-.15,.97],[0,-1,-.08],[-.1,-.12,.99],[0,.93,.36],[0,.9,.42],[0,.92,.38],[0,.97,.2],[.98,.1,.1],[.3,-.9,.3],[0,-.6,.8],[-.98,.1,.1],[-.1,-.2,.97],[.05,.3,.95]]},
 ayakta:{y:[[.9,-.4,0],[.1,-.99,.06],[0,-.99,-.1],[.25,-.15,.95],[-.9,-.4,0],[-.1,-.99,.06],[0,-.99,-.1],[-.25,-.15,.95],[0,1,.03],[0,.99,.08],[0,.98,.15],[0,1,.03],[.98,.05,0],[.2,-.97,.05],[.05,-.95,.3],[-.98,.05,0],[-.2,-.97,.05],[-.05,-.95,.3]]},
 selam:{y:[[.9,-.4,0],[.1,-.99,.02],[0,-.99,-.08],[.25,-.15,.95],[-.9,-.4,0],[-.1,-.99,.02],[0,-.99,-.08],[-.25,-.15,.95],[0,.95,.3],[0,.88,.48],[0,.8,.6],[0,.75,.66],[.98,.05,0],[.2,-.97,.1],[.05,-.9,.43],[-.98,.05,0],[-.25,-.9,.35],[.75,.35,.55]]},
 esir:{y:A(DIZ_,{11:[0,.6,.8],13:[.35,-.86,-.36],14:[-.8,-.45,-.4],16:[-.35,-.86,-.36],17:[.8,-.45,-.4]}).map(x=>x.toArray())},
 /* yana yığılır: sol yanı yerde */
 yerde:{y:[[.1,-.95,0],[-.1,.02,.99],[-.25,.02,-.96],[-.3,.1,-.94],[-.1,.95,0],[-.35,-.25,.9],[-.3,-.1,-.95],[-.3,-.1,-.94],[.98,.04,.15],[.98,-.02,.2],[.96,-.16,.2],[.96,-.12,.25],[.25,-.55,.5],[.75,-.1,.65],[.5,0,.86],[-.1,.75,-.3],[-.2,-.55,.8],[.3,-.25,.9]],yer:1}};
for(const k in POZ)POZ[k].y=POZ[k].y.map(q=>v3(...q).normalize());
const say=(k,q)=>{for(let i=0;i<18;i++)k.y[i].copy(q.y[i]);k.h=q.h;};
/* yönlerden iskelet; en alçak eklem yere değer */
function dik(y,E,yat){E[0].set(0,0,0);for(let j=1;j<19;j++)E[j].copy(y[j-1]).multiplyScalar(UZ[j]).add(E[AGAC[j]]);
 const pay=[.13,.11,.08,.08,.03,.11,.08,.08,.03,.14,.15,.1,.1,.1,.06,.05,.1,.06,.05];let alt=9;for(const j of yat>.5?[0,1,2,3,5,6,7,9,10,13]:[2,3,4,6,7,8])alt=Math.min(alt,E[j].y-pay[j]);for(const e of E)e.y-=alt;if(yat>.3)for(let j=9;j<19;j++)E[j].y=Math.max(E[j].y,pay[j]);return E;}
Object.assign(Saha.prototype,{
 sonBasla(){const b=this.b,y=[];for(let j=1;j<19;j++)y.push(b.E[j].clone().sub(b.E[AGAC[j]]).applyAxisAngle(UST,-b.bak).normalize());
  this.va=this.vb=null;b.blok=null;this.sn={t:0,tur:'',ev:0,evT:0,y,yat:0,h:1.75,bak:1.08,sira:[],el:0};this.sonGit('diz',.95);},
 sonGit(ad,sure,f){const n=this.sn;n.sira.push({ad,sure,t:0,f});},
 /* karar: 'oldur' ve 'af' oyuncunun çubuğunu bekler (ev 1), 'esir' kendiliğinden */
 sonSec(tur){const n=this.sn;if(!n)return;n.tur=tur;n.ev=1;n.evT=0;this.sonGit(tur==='esir'?'esir':'bekle',tur==='esir'?.8:.7);if(tur==='af')n.h=1.28;else n.h=1.5;},
 sonGer(v){const n=this.sn;if(n&&n.tur==='oldur'&&n.ev===1)n.ger=v;},
 sonYap(){const n=this.sn;if(!n||n.ev!==1)return false;n.ev=2;n.evT=0;const a=this.a;
  if(n.tur==='oldur'){n.ger=false;this.ps&&(this.ps.w=0);const c=K.tepeden.c;a.oynat('tepeden',c*GER,c*(1-GER)/HAREKET.fps/.17,.04);n.h=1.18;this.iy=-.5;}
  else if(n.tur==='af')this.sonGit('uzat',.45);return true;},
 sonBitti(){const n=this.sn;return !!n&&n.ev===9;},
 sonAdim(s,olay){const n=this.sn,b=this.b,a=this.a;n.t+=s;n.evT+=s;
  const q=n.sira[0];if(q){if(!q.bas){q.bas=n.y.map(x=>x.clone());q.yat=n.yat;}q.t+=s;const u=Math.min(1,q.t/q.sure),e=q.ad==='yerde'?u*u*(1.9-.9*u):yum(u),P=POZ[q.ad];for(let i=0;i<18;i++)n.y[i].copy(q.bas[i]).lerp(P.y[i],e).normalize();n.yat=q.yat+((P.yer||0)-q.yat)*e;if(u>=1){n.sira.shift();if(q.f)q.f();}}
  const t=n.y.map(x=>x.clone());if(n.ev<3||n.tur!=='oldur'){const f=Math.sin(this.z*3.4)*.03;t[9].z+=f;t[10].z-=f;t[13].z+=f*.5;t[16].z+=f*.5;}
  dik(t,b.E,n.yat);for(const e of b.E)b.dunya(e);b.ayak=[null,null];b.kil.copy(b.yon(v3(-.3,-.2,.9))).normalize();
  if(n.yat>.25)b.bakis=null;if(this.saf)n.h=1.95;
  /* son darbe */
  if(n.tur==='oldur'&&n.ev===2&&n.evT>.16){n.ev=3;n.evT=0;n.h=1.75;this.hasT=.28;this.hasG=1;this.sars=1;this.sac(b.E[13].clone().lerp(b.E[11],.5),26,1.5,'#e9cfa6');n.sira.length=0;this.sonGit('yerde',.85,()=>{this.sars=.5;this.sac(b.E[10].clone().setY(.05),30,.9,'#c9ab80');olay&&olay('yere');});olay&&olay('darbe');}
  if(n.tur==='oldur'&&n.ev===3){if(n.evT>.5&&!n.ind){n.ind=1;a.oynat('gard',4,0,.5);this.pozA='gard';}if(n.evT>2.3)n.ev=9;}
  /* el verip kaldırma */
  if(n.tur==='af'){if(n.ev===2&&n.evT>.55){n.ev=3;n.evT=0;n.h=1.12;olay&&olay('tuttu');this.sonGit('tek',.6);this.sonGit('ayakta',.75);}
   if(n.ev===3&&n.evT>1.75){n.ev=4;n.evT=0;n.h=1.55;this.sonGit('selam',.5);this.sonGit('selam',.55);this.sonGit('ayakta',.5);}
   if(n.ev===4&&n.evT>1.7)n.ev=9;
   const hed=n.ev===2||n.ev===3?1:n.ev===1&&n.ger?.55:0;n.el+=(hed-n.el)*(1-Math.exp(-s*(n.ev===4?7:9)));
   if(n.el>.02){const w=yum(n.el),oA=a.E[13],oB=b.E[16],orta=oA.clone().lerp(oB,n.ev===3?.5:.56);orta.y-=.05;
    const hA=a.E[15].clone().lerp(orta,w);uzan(oA,hA,UZ[14],UZ[15],a.E[14].clone().setY(a.E[14].y-.3),a.E[14]);a.E[15].copy(hA);
    if(n.ev>1){const hB=b.E[18].clone().lerp(orta,w);uzan(oB,hB,UZ[17],UZ[18],b.E[17].clone().setY(b.E[17].y-.3),b.E[17]);b.E[18].copy(hB);}}}
  if(n.tur==='esir'&&n.ev===1&&n.evT>1.9)n.ev=9;
  const bak=n.yat>.05?1.0-.72*n.yat:Math.max(.72,b.E[12].y-.12);n.bak+=(bak-n.bak)*Math.min(1,s*6);},
 /* düşen kılıç yerde kalır */
 sonCiz(s){const n=this.sn,KG=this.on.KG;if(this.yum)return;if(n.t<.3)return;
  if(!n.kp){n.kp=KG.position.clone();n.kq=KG.quaternion.clone();n.kv=0;n.ks=0;const il=v3(Math.sin(this.don),0,Math.cos(this.don)),so=v3(il.z,0,-il.x),uc=so.clone().multiplyScalar(-.75).addScaledVector(il,-.55).normalize();n.hp=this.b.yer.clone().addScaledVector(so,-.5).addScaledVector(il,-.15);const z=UST.clone(),x=uc.clone().cross(z).normalize();n.hq=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,uc,z));this.on.kalkan(false);}
  n.ks=Math.min(1,n.ks+s/.42);const u=n.ks;KG.position.copy(n.kp).lerp(n.hp,u);KG.position.y=n.kp.y+(.03-n.kp.y)*u*u;KG.quaternion.copy(n.kq).slerp(n.hq,u);if(u>=1&&!n.kd){n.kd=1;this.sonSes&&this.sonSes('kilic');}}
});
}
