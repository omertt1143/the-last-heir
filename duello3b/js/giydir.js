/* YENİÇERİ (parça resminden): k/tam.js'teki parçaları düello iskeletine giydirir.
   Kullanım: const y=tamGiydir(bedenKur(sahne,...),çizici); her karede y.ciz(dövüşçü, saniye).
   15 kemik her karede Dovuscu'nun eklemlerinden okunur. İskelet, hareket ve dövüş kuralı değişmez. */
const tamGiydir=(()=>{
const KEMIK=['kalca','govde','ustkolR','altkolR','ustkolL','altkolL','ustbR','altbR','ayakR','ustbL','altbL','ayakL','bas','elR','elL','bilekR','bilekL','kalkan'];
const KEMIK_BAS={kalca:'kalca',govde:'gov',ustkolR:'go',altkolR:'gde',ustkolL:'so',altkolL:'sde',ustbR:'gk',altbR:'gd',ayakR:'ga',ustbL:'sk',altbL:'sd',ayakL:'sa',kalkan:'sde'};
const BAS_IN=.016,acB64=(s,T)=>{if(typeof s!=='string')return s.slice();/* .bin paketi hazır dizi verir */const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
function tamAg(adlar,TAM){const P=adlar.map(a=>{const y=TAM.parca[a];return [a,{K:y.K,p:acB64(y.p,Int16Array),n:acB64(y.n,Int8Array),uv:acB64(y.uv,Uint16Array),f:acB64(y.f,Uint16Array),si:acB64(y.si,Uint8Array),sw:acB64(y.sw,Uint8Array)}];});
 const n=P.reduce((t,[,y])=>t+y.p.length/3,0),m=P.reduce((t,[,y])=>t+y.f.length,0),p=new Float32Array(n*3),no=new Float32Array(n*3),uv=new Float32Array(n*2),si=new Uint16Array(n*4),sw=new Float32Array(n*4),f=new Uint32Array(m);let o=0,fo=0;
 for(const [ad,y] of P){const k=y.p.length/3,ix=y.K.map(a=>a==='el'?12:Math.max(0,KEMIK.indexOf(a)));
  for(let i=0;i<k*3;i++){p[o*3+i]=y.p[i]/1e4;no[o*3+i]=y.n[i]/100;}for(let i=0;i<k*2;i++)uv[o*2+i]=y.uv[i]/1e4;
  for(let i=0;i<k;i++){let t=0;for(let j=0;j<4;j++)t+=y.sw[i*4+j];for(let j=0;j<4;j++){si[(o+i)*4+j]=ix[y.si[i*4+j]]||0;sw[(o+i)*4+j]=y.sw[i*4+j]/(t||1);}}
  for(let i=0;i<y.f.length;i++)f[fo+i]=y.f[i]+o;o+=k;fo+=y.f.length;}
 const g=new THREE.BufferGeometry(),A=(a,b)=>new THREE.BufferAttribute(a,b);g.setAttribute('position',A(p,3));g.setAttribute('normal',A(no,3));g.setAttribute('uv',A(uv,2));g.setAttribute('skinIndex',A(si,4));g.setAttribute('skinWeight',A(sw,4));g.setIndex(A(f,1));return g;}
/* paket: TAM ya da HAY gibi bir giysi takımı */
const DK={};/* aynı resim iki kez yüklenmesin */
/* benim: oyuncunun kendisi; yalnız ön kollar, eller ve kılıç giyinir, çünkü dövüş onun gözünden görünür */
function tamGiydir(ic,hazir,ortam,PK,benim){PK=PK||PAKET.tam;const AD=PK.ad||'tam',AY=PK.ayar||{},var_=a=>!!PK.parca[a];
 const G=ic.G,sz=[],yuk=(ad,renk)=>{if(!hazir&&DK[ad])return DK[ad];let t;sz.push(new Promise(ol=>{t=DK[ad]=new THREE.TextureLoader().load('k/'+ad+KV,()=>ol(t),undefined,()=>ol(null));}));if(renk)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;};
 const kareli=yuk(AD+'_kareli.webp',1),duzDoku=kareli,kab=yuk(AD+'_kabart.webp'),met=yuk(AD+'_metal.webp'),alfa=yuk(AD+'_alfa.webp');
 tamGiydir.bek=()=>Promise.all(sz);
 const J={};for(const k in DURUS)J[k]=new V(...DURUS[k]);
 const kemikler=KEMIK.map(a=>{const b=new THREE.Bone();b.name=a;G.add(b);return b;}),B={};KEMIK.forEach((a,i)=>B[a]=kemikler[i]);
 const ters=KEMIK.map(a=>{const j=J[KEMIK_BAS[a]];return j?new THREE.Matrix4().makeTranslation(-j.x,-j.y,-j.z):new THREE.Matrix4();}),isk=new THREE.Skeleton(kemikler,ters),mats=[];
 const mat=o=>{const m=new THREE.MeshStandardMaterial(Object.assign({side:THREE.DoubleSide,map:kareli,bumpMap:kab,bumpScale:AY.kab||.006,metalnessMap:met,roughnessMap:met,metalness:1,roughness:1},o));if(ortam)m.envMap=ortam;m.emissive=ic.mat.emissive;mats.push(m);return m;};
 const agla=(adlar,m)=>{const x=new THREE.SkinnedMesh(tamAg(adlar,PK),m);x.bind(isk,new THREE.Matrix4());x.frustumCulled=false;x.castShadow=x.receiveShadow=true;G.add(x);return x;};
 const ayri=['kilic','kabza','kalkan','yuz','elR_kav','elL_kav','elR_acik','elL_acik'],giy=mat(PK.ad?{skinning:true,alphaMap:alfa,alphaTest:.5}:{skinning:true}),govde=agla(Object.keys(PK.parca).filter(a=>benim?/^(kolluk|kayis|iclik)/.test(a):!ayri.includes(a)),giy),tenM=mat({skinning:true,map:yuk(AD+'_ten.webp',1),bumpMap:yuk(AD+'_ten_k.webp'),bumpScale:.0016,metalnessMap:null,roughnessMap:null,metalness:0,roughness:.68,envMapIntensity:.7}),elM=mat({skinning:true,map:tenM.map,bumpMap:null,metalnessMap:null,roughnessMap:null,metalness:0,roughness:.7,envMapIntensity:.7}),bos=()=>{const x=new THREE.Object3D();G.add(x);return x;},ten=benim?bos():agla(['yuz'],tenM),eller={};for(const k of['elR_kav','elL_kav','elR_acik','elL_acik'])eller[k]=var_(k)?agla([k],elM):bos();const kalkan=var_('kalkan')&&!benim?agla(['kalkan'],giy):bos(),kabza=var_('kabza')&&!benim?agla(['kabza'],giy):bos();
 /* kılıç: resimdeki pala, iskeletin kılıcının yerine */
 const kilicAg=new THREE.Mesh(tamAg(['kilic'],PK),mat({bumpScale:.002,metalness:.45,envMapIntensity:1.8}));kilicAg.castShadow=true;const eskiKilic=[...ic.KG.children];ic.KG.add(kilicAg);
 const ETEK=benim?{ag:bos(),ilk(){},ciz(){}}:tamEtek(G,J.kalca,mat({alphaMap:alfa,alphaTest:.5}),PK),ORTU=benim||AY.ortu===false?{ag:bos(),ilk(){},ciz(){}}:tamOrtu(G,mat({bumpScale:.003})),PEL=benim||!AY.pelerin?{ag:bos(),ilk(){},ciz(){}}:tamPelerin(G,mat({alphaMap:alfa,alphaTest:.5}),AY.pelerin);
 const Q={};KEMIK.forEach(k=>Q[k]=B[k].quaternion);const e=new V(),o=new V(),qq=new THREE.Quaternion(),solX=new V(),bX=new V(),solY=new V(0,1,0),M_=new THREE.Matrix4();
 const uz=(ad,ust,a,b,ja,jb)=>{e.copy(J[jb]).sub(J[ja]).normalize().applyQuaternion(Q[ust]);o.copy(b).sub(a).normalize();Q[ad].copy(Q[ust]).premultiply(qq.setFromUnitVectors(e,o));B[ad].position.copy(a);};
 const giyAg=[govde,ten,...Object.values(eller),kalkan,kabza,ETEK.ag,ORTU.ag,PEL.ag],kemikAg=G.children.filter(x=>x!==ic.KG&&!x.isBone&&!giyAg.includes(x));let hal_='giyili',kal=AY.kalkan!==false,poz=false;
 const gor=()=>{const g=hal_!=='iskelet';for(const x of kemikAg)x.visible=hal_!=='giyili';for(const x of giyAg)x.visible=g;kalkan.visible=g&&kal;eller.elR_kav.visible=g&&(!poz||!var_('elR_acik'));eller.elR_acik.visible=g&&poz;eller.elL_kav.visible=g&&(kal||!var_('elL_acik'));eller.elL_acik.visible=g&&!kal;kabza.visible=g&&poz;ic.KG.visible=!(poz&&g);kilicAg.visible=g;for(const x of eskiKilic)x.visible=!g;for(const m of mats){const s=hal_==='yari';if(m.transparent!==s){m.transparent=s;m.needsUpdate=true;}m.opacity=s?.42:1;m.depthWrite=!s;}};
 /* kalkan: kılıç ya da gövde içinden geçecekse ön kolun çevresinde en yakın boş açıya döner */
 const kD=J.se.clone().sub(J.sde),kN=new V(.8,.3,.52),kO=new V(),ekn=new V(),kQ=new THREE.Quaternion(),n_=new V(),c_=new V(),w_=new V();{const u=kD.clone().normalize();kN.addScaledVector(u,-kN.dot(u)).normalize();kO.copy(kD).multiplyScalar(.62).addScaledVector(kN,.085);}let kAci=0,kHed=0;
 const kalkanKoy=(E,kil,sn)=>{ekn.subVectors(E[15],E[14]).normalize();const bedel=a=>{kQ.setFromAxisAngle(ekn,a).multiply(Q.altkolL);n_.copy(kN).applyQuaternion(kQ);c_.copy(kO).applyQuaternion(kQ).add(E[14]);let t=Math.abs(a)*.5,on=0;
   if(!poz)for(let i=0;i<=16;i++){w_.copy(E[18]).addScaledVector(kil,-.14+i*.0615).sub(c_);const h=w_.dot(n_),r=Math.sqrt(Math.max(0,w_.lengthSq()-h*h));if(r<.25&&(Math.abs(h)<.04||i&&on*h<0))t+=3;on=h;}
   for(const j of[10,11,12,9,17,18]){w_.copy(E[j]).sub(c_);const h=w_.dot(n_),r=Math.sqrt(Math.max(0,w_.lengthSq()-h*h)),k=j<13?.13:.06;if(r<.24&&Math.abs(h)<k)t+=j<13?2:1.5;}return t;};
  let en=bedel(kHed)-.35;for(let a=-2.1;a<2.2;a+=.3){const b=bedel(a);if(b<en){en=b;kHed=a;}}
  kAci+=(kHed-kAci)*(1-Math.exp(-sn*16));Q.kalkan.copy(Q.altkolL).premultiply(kQ.setFromAxisAngle(ekn,kAci));B.kalkan.position.copy(E[14]);};
 const y={ic,B,G,KG:ic.KG,mat:ic.mat,sn:.016,hal(h){hal_=h;gor();},kalkan(k){kal=k;gor();},poz(p){poz=p;gor();},kareli(k){for(const m of mats)if(m!==tenM&&m!==elM)m.map=k?kareli:duzDoku;},sifirla(){ETEK.ilk();ORTU.ilk();PEL.ilk();},
  ciz(d,sn){sn=sn||Math.max(.001,this.sn);ic.ciz(d);const E=d.E;
   Q.kalca.copy(ic.legen.quaternion);B.kalca.position.copy(E[0]);Q.govde.copy(ic.gogus.quaternion);B.govde.position.copy(E[13]).add(E[16]).multiplyScalar(.5);
   uz('ustkolR','govde',E[16],E[17],'go','gde');uz('altkolR','ustkolR',E[17],E[18],'gde','ge');uz('ustkolL','govde',E[13],E[14],'so','sde');uz('altkolL','ustkolL',E[14],E[15],'sde','se');
   uz('ustbR','kalca',E[5],E[6],'gk','gd');uz('altbR','ustbR',E[6],E[7],'gd','ga');uz('ayakR','altbR',E[7],E[8],'ga','gp');uz('ustbL','kalca',E[1],E[2],'sk','sd');uz('altbL','ustbL',E[2],E[3],'sd','sa');uz('ayakL','altbL',E[3],E[4],'sa','sp');
   Q.bas.copy(ic.kafa.quaternion);o.set(0,-BAS_IN,.004).applyQuaternion(Q.bas);B.bas.position.copy(ic.kafa.position).add(o);
   [['elL',0],['elR',1]].forEach(([k,i])=>{B[k].position.copy(ic.kol[4+i].position);Q[k].copy(ic.kol[4+i].quaternion);});
   /* sol el: bilek ön kolu izler, baş parmak önde ya da üstte kalır */
   {const z=o.copy(E[15]).sub(E[14]).normalize(),x=e.copy(E[13]).sub(E[16]).normalize();solY.crossVectors(z,x);if(solY.lengthSq()>.04){solY.normalize();solX.crossVectors(solY,z);Q.elL.setFromRotationMatrix(M_.makeBasis(solX,solY,z));}B.elL.position.copy(E[15]).addScaledVector(solY,-.035);}
   if(var_('kalkan')&&!benim)kalkanKoy(E,d.kil,sn);
   /* bilek: ön kolla eli birbirine yumuşak bağlar */
   for(const [k,a,b] of[['R',17,18],['L',14,15]]){const z=o.copy(E[b]).sub(E[a]).normalize(),h=e.set(0,1,0).applyQuaternion(Q['el'+k]);h.addScaledVector(z,-h.dot(z));if(h.lengthSq()>.01){h.normalize();bX.crossVectors(h,z);Q['bilek'+k].setFromRotationMatrix(M_.makeBasis(bX,h,z));B['bilek'+k].position.copy(E[b]).addScaledVector(h,-.035);}}
   ETEK.ciz(E,Q.kalca,sn);ORTU.ciz(B.bas,ic.gogus,sn);PEL.ciz(E,B.govde,sn);}};
 gor();if(benim){/* dirsek ucu yuvarlak kapanır */const m=mat({map:null,color:new THREE.Color(0x232a3a).convertSRGBToLinear(),bumpMap:null,metalnessMap:null,roughnessMap:null,metalness:0,roughness:.95});for(const a of['altkolR','altkolL']){const s=new THREE.Mesh(new THREE.SphereGeometry(.0545,20,14),m);s.castShadow=true;B[a].add(s);/* yen geriye, kadrajın dışına uzar: aşağı bakınca kol kesik boru gibi durmaz */const [j0,j1]=a==='altkolR'?[J.gde,J.ge]:[J.sde,J.se],ek=j0.clone().sub(j1).normalize(),u=new THREE.Mesh(new THREE.CylinderGeometry(.096,.09,.64,20,1),m);u.quaternion.setFromUnitVectors(new V(0,1,0),ek);u.position.copy(ek).multiplyScalar(.27);B[a].add(u);}y.kol=[govde,eller.elR_kav,eller.elL_kav,ic.KG,B.altkolR,B.altkolL];eller.elL_kav.visible=true;eller.elL_acik.visible=false;}return y;}
const aralik=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t;};
/* ETEK: önü ve yanları yırtmaçlı kumaş, üstünde kuşağın sarkan ucu. Kalçadan asılır, geriden gelir, bacağın içine giremez. Ölçüler resmin pikseli. */
function tamEtek(G,JK,mat,PK){const AY=PK.ayar||{};const S=385,CX=337.5,DIS=[[345,70],[366,66],[374,73],[384,79],[400,84.5],[420,89.5],[440,93],[460,96],[500,101],[550,107]],DUV=[[366,64],[380,74],[400,81],[420,86],[440,89.5],[455,90.5],[500,95.5],[548,100]],IC=[[366,.3],[374,1.2],[400,7.5],[440,13.5],[480,18],[520,22],[566,25.5]],DER=[[345,.139],[366,.126],[400,.158],[460,.187],[560,.222]];
 const SAT=17,kol=[];[[0,11],[1,21],[2,11]].forEach(([p,m])=>{for(let j=0;j<m;j++)kol.push([p,j/(m-1)]);});const C=kol.length,n=C*SAT,R=new Float32Array(n*3),uv=new Float32Array(n*2),rk=new Float32Array(n*3),yon=new Array(n),sy=[],idx=[];
 for(let r=0;r<SAT;r++)for(let k=0;k<C;k++){const [p,t]=kol[k],i=r*C+k,q=r/(SAT-1);let hem=p===1?559-10*Math.pow(Math.abs(t*2-1),3):p===0?566-18*t:p===2?548+18*t:0,ust=366,f,ek=0,px,py;
  if(p===3){hem=464+10.5*t;ust=341;}const y=ust+q*(hem-ust)*(AY.boy||.68),wi=aralik(DIS,y)*(1+(AY.en===undefined?.10:AY.en)*q)+1.5,xi=aralik(IC,y)*(AY.ic===undefined?1:AY.ic),du=aralik(DUV,y)-1.5;
  if(p===0){const f0=Math.acos(-xi/wi);f=f0+(Math.PI-f0)*t;px=CX-(xi+.6+(du-xi-.6)*t);}
  else if(p===1){f=Math.PI+Math.PI*t;px=1003.5-(t*2-1)*du;}
  else if(p===2){const f0=Math.acos(xi/wi);f=f0*t;px=CX+(xi+.6+(du-xi-.6)*(1-t));}
  else{const sol=aralik([[341,373.5],[400,376],[475,379.5]],y),sag=aralik([[341,398],[375,400.5],[465,415]],y),x=sag+(sol-sag)*t-CX;f=Math.acos(Math.min(.98,x/wi));ek=.016+.012*Math.max(0,1-Math.abs(y-352)/22)+.006*Math.sin(t*9.4);px=x+CX+(t<.5?-1:1)*1.2;}
  py=Math.min(y,hem-1.5);const cs=Math.cos(f),sn=Math.sin(f),s=Math.max(0,(y-366)/(560-366));
  if(p<3)ek+=.0055*Math.sin(f*11+p)*Math.min(1,s*3);const dz=aralik(DER,y);R[i*3]=cs*(wi/S+ek);R[i*3+1]=(738-y)/S-JK.y;R[i*3+2]=sn*(dz+ek);const j_=(r*(p===1?21:11)+(k-[0,11,32][p]))*2,u=[PK.etek[p][j_],PK.etek[p][j_+1]];uv[i*2]=u[0];uv[i*2+1]=u[1];
  yon[i]=[cs,sn];sy.push(s);if(r<SAT-1&&k<C-1&&kol[k+1][0]===p)idx.push(i,i+1,i+C,i+1,i+C+1,i+C);}
 const ge=new THREE.BufferGeometry(),pos=new Float32Array(n*3),L=new Float32Array(n*3),it=new Float32Array(n),i2=new Float32Array(n);ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.BufferAttribute(uv,2));ge.setIndex(idx);
 const m=new THREE.Mesh(ge,mat);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;G.add(m);
 /* yan dikiş: yırtmacın başına kadar ön ve arka bitişik */
 const esl=[[10,11],[31,32]],DK=Array.from({length:SAT},(_,r)=>{const y=366+r/(SAT-1)*183;return Math.max(0,Math.min(1,(470-y)/22));}),bag=(r,a)=>esl.some(x=>x[0]===a)&&DK[r]>0;
 const p=new V(),h=new V(),q0=new THREE.Quaternion(),nn=new V(),d=new V(),ax=new V(),v=new V(),YN=yon.map(()=>new V());let ilk=true;
 return {ag:m,ilk(){ilk=true;},ciz(E,qk,sn){const KP=[[E[5],E[6],.125,.118],[E[6],E[7],.118,.085],[E[1],E[2],.125,.118],[E[2],E[3],.118,.085]];
  v.set(0,0,1).applyQuaternion(qk);q0.setFromAxisAngle(UST,Math.atan2(v.x,v.z));for(let i=0;i<n;i++)YN[i].set(yon[i][0],0,yon[i][1]).applyQuaternion(q0);
  if(!ilk&&Math.hypot(L[0]-E[0].x,L[2]-E[0].z)>.7)ilk=true;
  for(let i=0;i<n;i++){const s=sy[i],j=i*3,ty=kol[i%C][0]===3?.018:0;p.set(R[j],R[j+1],R[j+2]);h.copy(p).applyQuaternion(q0);p.applyQuaternion(qk).lerp(h,.75*s).add(E[0]);const u=ilk||s<.04?1:1-Math.exp(-sn*(44-35*s));L[j]+=(p.x-L[j])*u;L[j+1]+=(p.y-L[j+1])*Math.max(u,.5);L[j+2]+=(p.z-L[j+2])*u;
   let t=0;if(s>.02){nn.copy(YN[i]);for(const [A,B,r0,r1] of KP){ax.subVectors(B,A);const l=ax.length();ax.divideScalar(l);d.set(L[j],L[j+1],L[j+2]).sub(A);const w0=d.dot(ax),w=Math.max(0,Math.min(l,w0)),r=r0+(r1-r0)*w/l+ty;d.addScaledVector(ax,-w);const na=w===w0?nn.dot(ax):0,nx=nn.x-ax.x*na,ny=nn.y-ax.y*na,nz=nn.z-ax.z*na,aa=nx*nx+ny*ny+nz*nz,bb=d.x*nx+d.y*ny+d.z*nz,cc=d.lengthSq()-r*r,D=bb*bb-aa*cc;if(D>0&&aa>.05)t=Math.max(t,(-bb+Math.sqrt(D))/aa);}}it[i]=Math.min(t,.42)*Math.min(1,s*6);}
  ilk=false;for(let r=1;r<SAT;r++)for(let k=0;k<C;k++){const i=r*C+k;it[i]=Math.max(it[i],it[i-C]*.93);}
  for(let z=0;z<6;z++){for(let r=1;r<SAT;r++)for(let k=0;k<C;k++){const i=r*C+k,g=kol[k][0],sol=k&&(kol[k-1][0]===g||bag(r,k-1))?it[i-1]:it[i],sag=k<C-1&&(kol[k+1][0]===g||bag(r,k))?it[i+1]:it[i],alt=r<SAT-1?it[i+C]:it[i];i2[i]=Math.max(it[i],(sol+sag+it[i-C]+alt+it[i]*2)/6);}for(let k=0;k<C;k++)i2[k]=it[k];it.set(i2);}
  for(let i=0;i<n;i++){const j=i*3,t=it[i],y=YN[i];pos[j]=L[j]+y.x*t;pos[j+1]=Math.max(.03,L[j+1]+t*t*.35);pos[j+2]=L[j+2]+y.z*t;}
  for(const [a,b] of esl)for(let r=0;r<SAT;r++){const i=(r*C+a)*3,j=(r*C+b)*3,w=DK[r]/2;for(let k=0;k<3;k++){const A=pos[i+k],B=pos[j+k];pos[i+k]=A+(B-A)*w;pos[j+k]=B+(A-B)*w;}}
  ge.attributes.position.needsUpdate=true;ge.computeVertexNormals();const N=ge.attributes.normal.array;for(const [a,b] of esl)for(let r=0;r<SAT;r++){if(!DK[r])continue;const i=(r*C+a)*3,j=(r*C+b)*3;for(let k=0;k<3;k++)N[i+k]=N[j+k]=(N[i+k]+N[j+k])/2;}}};}
/* BÖRKÜN YATIRTMASI: tepeden arkaya sarkan keçe. Tepesi başa bağlı, ucu geriden gelir, sırta girmez. */
function tamOrtu(G,mat){const S=385,SU=13,SA=20,n=SU*SA,p=new Float32Array(n*3),uv=new Float32Array(n*2),L=new Float32Array(n*3),I=[],R=[],ZT=[[39.2,-.030],[41,-.066],[46,-.094],[55,-.117],[66,-.126],[95,-.131],[140,-.142],[208,-.156]],HW=[[40,43.6],[60,43.8],[110,45.5],[150,49],[180,52],[208,55]];
 for(let r=0;r<SA;r++)for(let k=0;k<SU;k++){const q=Math.pow(r/(SA-1),1.25),u=k/(SU-1)*2-1,y=39.2+q*(165+5*(1-Math.abs(u)**2)+1.5*Math.sin(u*7)),hw=aralik(HW,y),s=(y-40)/170,i=r*SU+k,z=aralik(ZT,y)+(y>43?.05*u**4*(1-s*.55)*Math.min(1,(y-43)/20):0)+.007*Math.sin(u*6.5+.8)*s;R.push([u*hw/S,.12-(y-115)/S,z,s]);const ty=Math.min(1,(y-39)/170),c=[(934.5-u*(63+10*ty*ty))/1024,1-(26+ty*(210+6*(1-u*u)))/1024];uv[i*2]=c[0];uv[i*2+1]=c[1];if(r<SA-1&&k<SU-1)I.push(i,i+SU,i+1,i+1,i+SU,i+SU+1);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(I.reverse());const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;G.add(m);
 const a=new V(),b=new V(),c=new V(),ters=new THREE.Quaternion();let ilk=true;
 return {ag:m,ilk(){ilk=true;},ciz(K,S_,sn){ters.copy(S_.quaternion).invert();if(!ilk&&Math.hypot(L[0]-K.position.x,L[2]-K.position.z)>.8)ilk=true;
  for(let i=0;i<n;i++){const [x,y,z,s]=R[i],j=i*3;a.set(x,y,z).applyQuaternion(K.quaternion).add(K.position);const d=Math.max(0,s-.4)/.6;if(d>0){b.set(x,.13,z).applyQuaternion(K.quaternion).add(K.position);b.y-=.13-y;a.lerp(b,d*.8);}
   const u=ilk||s<.4?1:1-Math.exp(-sn*(34-24*d));L[j]+=(a.x-L[j])*u;L[j+1]+=(a.y-L[j+1])*Math.max(u,.6);L[j+2]+=(a.z-L[j+2])*u;
   c.set(L[j],L[j+1],L[j+2]).sub(S_.position).applyQuaternion(ters);const sn_=-.172+.1*Math.max(0,Math.abs(c.x)-.13);if(c.y<.24&&c.y>-.3&&Math.abs(c.x)<.26&&c.z>sn_&&c.z<.1){const g_=Math.min(1,(.24-c.y)/.1);c.z+=(sn_-c.z)*g_;}c.applyQuaternion(S_.quaternion).add(S_.position);p[j]=c.x;p[j+1]=c.y;p[j+2]=c.z;}
  ilk=false;g.attributes.position.needsUpdate=true;g.computeVertexNormals();}};}
/* PELERİN: omuzdan sırta asılı yırtık kumaş. Üst sırası gövdeye bağlı, altı geriden gelir; sırta ve bacağa girmez. PL: resimde üst sol, üst sağ, üst y, alt sol, alt sağ, alt y */
function tamPelerin(G,mat,PL){const SU=17,SA=16,n=SU*SA,p=new Float32Array(n*3),L=new Float32Array(n*3),uv=new Float32Array(n*2),R=[],I=[],J0=new V(...DURUS.gov);
 for(let r=0;r<SA;r++)for(let k=0;k<SU;k++){const q=r/(SA-1),u=k/(SU-1)*2-1,i=r*SU+k,g=.185+.075*q;R.push([u*g*(1-.05*u*u),1.415-q*.80-J0.y-.02*u*u*(1-q),-.158-.045*q+.075*u*u*(1-q*.5)-.012*Math.cos(u*13)*q-J0.z,q]);uv[i*2]=(PL[0]+PL[1])/2+(PL[1]-PL[0]+(PL[4]-PL[3]-PL[1]+PL[0])*q)/2*-u;uv[i*2+1]=1-(PL[2]+(PL[5]-PL[2])*q);if(r<SA-1&&k<SU-1)I.push(i,i+SU,i+1,i+1,i+SU,i+SU+1);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(I);const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;G.add(m);
 const a=new V(),b=new V(),c=new V(),ar=new V(),q0=new THREE.Quaternion(),t_=new THREE.Quaternion(),ax=new V();let ilk=true;
 return {ag:m,ilk(){ilk=true;},ciz(E,K,sn){t_.copy(K.quaternion).invert();ar.set(0,0,-1).applyQuaternion(K.quaternion);q0.setFromAxisAngle(UST,Math.atan2(-ar.x,-ar.z));ar.set(0,0,-1).applyQuaternion(q0);if(!ilk&&Math.hypot(L[0]-K.position.x,L[2]-K.position.z)>.9)ilk=true;
  for(let i=0;i<n;i++){const [x,y,z,q]=R[i],j=i*3;a.set(x,y,z).applyQuaternion(K.quaternion).add(K.position);b.set(x,R[i%SU][1],z).applyQuaternion(q0);b.y+=0;c.set(x,R[i%SU][1],z).applyQuaternion(K.quaternion);b.set(b.x*.5+c.x*.5,c.y+(y-R[i%SU][1]),b.z*.5+c.z*.5).add(K.position);a.lerp(b,Math.min(1,q*1.4));
   const u=ilk||q<.08?1:1-Math.exp(-sn*(30-22*q));L[j]+=(a.x-L[j])*u;L[j+1]+=(a.y-L[j+1])*Math.max(u,.5);L[j+2]+=(a.z-L[j+2])*u;
   c.set(L[j],L[j+1],L[j+2]).sub(K.position).applyQuaternion(t_);const sz=-.165-J0.z+.075*Math.min(1,(c.x/.2)**2);if(c.y>-.55&&c.z>sz)c.z=sz;c.applyQuaternion(K.quaternion).add(K.position);
   for(const [A,B,r0] of [[E[5],E[6],.125],[E[6],E[7],.1],[E[1],E[2],.125],[E[2],E[3],.1]]){ax.subVectors(B,A);const l2=ax.lengthSq(),w=Math.max(0,Math.min(1,b.copy(c).sub(A).dot(ax)/l2));b.copy(A).addScaledVector(ax,w);const d=a.copy(c).sub(b).dot(ar),yan=Math.sqrt(Math.max(0,a.lengthSq()-d*d));if(yan<r0){const ger=Math.sqrt(r0*r0-yan*yan);if(d<ger)c.addScaledVector(ar,ger-d);}}
   c.y=Math.max(.04,c.y);p[j]=c.x;p[j+1]=c.y;p[j+2]=c.z;}
  ilk=false;g.attributes.position.needsUpdate=true;g.computeVertexNormals();}};}
/* kullanılmayan dövüşçünün resimlerini bellekten at */
tamGiydir.temizle=ad=>{for(const k in DK)if(k.startsWith(ad+'_')){DK[k].dispose();delete DK[k];}};
return tamGiydir;})();
