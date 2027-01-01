/* GÖRÜNTÜ: kemikten beden. Eklem konumlarını okur, başka hiçbir şey bilmez. */
function birlestir(g){g.position.set(0,0,0);g.quaternion.identity();g.updateMatrixWorld(true);const ter=new THREE.Matrix4().copy(g.matrixWorld).invert(),M=new Map();
 g.traverse(x=>{if(!x.isMesh)return;const q=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone();q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(ter,x.matrixWorld));if(!M.has(x.material))M.set(x.material,[]);M.get(x.material).push(q);});
 while(g.children.length)g.remove(g.children[0]);for(const [mat,L] of M){const n=L.reduce((a,q)=>a+q.attributes.position.count,0),p=new Float32Array(n*3),nr=new Float32Array(n*3);let o=0;for(const q of L){p.set(q.attributes.position.array,o);nr.set(q.attributes.normal.array,o);o+=q.attributes.position.array.length;q.dispose();}
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(p,3));b.setAttribute('normal',new THREE.BufferAttribute(nr,3));const x=new THREE.Mesh(b,mat);x.castShadow=true;g.add(x);}}
function bedenKur(sahne,renk,kilicRenk,egri){
 const m=new THREE.MeshStandardMaterial({color:renk,roughness:.62,metalness:.02}),koyu=new THREE.MeshStandardMaterial({color:new THREE.Color(renk).multiplyScalar(.2),roughness:1}),celik=new THREE.MeshStandardMaterial({color:0xdfe6ee,roughness:.3,metalness:.25,emissive:0x59636e,emissiveIntensity:.35}),pir=new THREE.MeshStandardMaterial({color:kilicRenk,roughness:.4,metalness:.55});
 const G=new THREE.Group();sahne.add(G);const ekle=(g,mat,ust)=>{const x=new THREE.Mesh(g,mat);x.castShadow=true;(ust||G).add(x);return x;};
 /* uzun kemik: uçları topuzlu, ortası ince; boyu 1, +Y */
 const uzun=(r1,ro,r2,mat)=>{const P=[[0,-.02],[r1*.75,-.02],[r1,.03],[r1*.8,.09],[ro,.2],[ro*.9,.5],[ro,.8],[r2*.8,.91],[r2,.965],[r2*.7,1.02],[0,1.02]].map(p=>new THREE.Vector2(p[0],p[1]));return ekle(new THREE.LatheGeometry(P,12),mat||m);};
 const top=(r,ust,mat)=>ekle(new THREE.SphereGeometry(r,14,10),mat||m,ust);
 const Y=new V(0,1,0),q=new THREE.Quaternion(),t1=new V(),t2=new V(),t3=new V(),M4=new THREE.Matrix4();
 const koy=(x,a,b,kal)=>{t1.subVectors(b,a);const l=t1.length();x.position.copy(a);x.quaternion.setFromUnitVectors(Y,t1.divideScalar(l||1));x.scale.set(kal||1,l,kal||1);};
 /* eksen: y yukarı, x sol yöne */
 const eks=(x,o,ust,sol)=>{t2.copy(ust).normalize();t3.copy(sol).addScaledVector(t2,-sol.dot(t2)).normalize();t1.crossVectors(t3,t2);M4.makeBasis(t3,t2,t1);x.position.copy(o);x.quaternion.setFromRotationMatrix(M4);};
 const B=[];/* [ağ, a, b, kayma] */
 for(const [k,d,a,p,o,de,e] of[[1,2,3,4,13,14,15],[5,6,7,8,16,17,18]]){B.push([uzun(.05,.026,.046),k,d],[uzun(.045,.023,.032),d,a],[uzun(.014,.01,.018),d,a,.03],[uzun(.034,.02,.03),o,de],[uzun(.026,.014,.018),de,e],[uzun(.016,.011,.022),de,e,.026]);}
 const diz=[2,6].map(()=>top(.034)),dir=[14,17].map(()=>top(.029));
 const ayak=[0,1].map(()=>{const g=new THREE.Group();G.add(g);const t=ekle(new THREE.SphereGeometry(.042,12,8),m,g);t.scale.set(.85,.75,1.25);t.position.set(0,-.018,-.03);for(let i=-2;i<3;i++){const b=ekle(new THREE.CylinderGeometry(.008,.011,.17,6),m,g);b.rotation.x=Math.PI/2;b.rotation.z=-i*.11;b.position.set(i*.0155,-.03,.085);}return g;});
 /* kafatası */
 const K_=new THREE.Group();G.add(K_);{const g=new THREE.SphereGeometry(.098,24,18),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);x*=.84;z*=1.12;if(y<-.02){x*=1+(y+.02)*2.6;z*=z<0?1+(y+.02)*2.5:1;}p.setXYZ(i,x,y,z);}g.computeVertexNormals();const a=ekle(g,m,K_);a.position.y=.125;
  for(const s of[-1,1]){const e=ekle(new THREE.SphereGeometry(.0265,14,10),koyu,K_);e.scale.set(1.05,.95,.55);e.position.set(s*.034,.108,.093);const k=ekle(new THREE.TorusGeometry(.031,.0075,6,16),m,K_);k.position.set(s*.034,.109,.094);k.rotation.y=s*.28;const el=ekle(new THREE.SphereGeometry(.022,10,8),m,K_);el.scale.set(1,.7,1.1);el.position.set(s*.056,.078,.07);}
  const b=ekle(new THREE.ConeGeometry(.0125,.03,3),koyu,K_);b.position.set(0,.08,.104);b.scale.z=.5;
  const u=ekle(new THREE.CylinderGeometry(.04,.036,.03,14,1,false),m,K_);u.position.set(0,.052,.058);u.scale.z=1.05;
  for(let i=-3;i<4;i++)for(const y of[.041,.027]){const d=ekle(new THREE.BoxGeometry(.0092,.0125,.007),m,K_);const a=i*.3;d.position.set(Math.sin(a)*.036,y,.058+Math.cos(a)*.039);d.rotation.y=a;}
  const c=new THREE.Group();K_.add(c);const ce=ekle(new THREE.TorusGeometry(.046,.0125,8,18,Math.PI),m,c);ce.rotation.x=Math.PI/2;ce.scale.set(1,1.35,1.25);ce.position.set(0,.01,.035);for(const s of[-1,1]){const r=ekle(new THREE.CylinderGeometry(.011,.014,.062,8),m,c);r.position.set(s*.047,.038,.022);r.rotation.x=-.25;}}
 /* göğüs kafesi */
 const g_=new THREE.Group();G.add(g_);for(let i=0;i<9;i++){const u=i/8,en=.088+Math.sin(Math.min(1,u*1.25+.22)*Math.PI*.72)*.062,de=en*.74,y=.15-u*.285,ac=i<7?.16:.75+(i-7)*.3,N=[];for(const s of[-1,1]){const P=[];for(let j=0;j<=12;j++){const a=Math.PI-(Math.PI-ac)*j/12;P.push(new V(s*Math.sin(a)*en,y-.05*Math.sin(j/12*Math.PI*.5)+(j>9&&i>2?(j-9)*.008*(i-2)*.4:0),Math.cos(a)*de+.01));}ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),16,.0083,6),m,g_);}}
 {const s=ekle(new THREE.BoxGeometry(.03,.17,.012),m,g_);s.position.set(0,.045,.112);s.rotation.x=-.16;}
 const kopru=[0,1].map(()=>uzun(.016,.0095,.018)),kurek=[0,1].map(()=>{const s=new THREE.Shape();s.moveTo(0,.06);s.lineTo(.045,.04);s.lineTo(.014,-.07);s.closePath();const x=ekle(new THREE.ExtrudeGeometry(s,{depth:.008,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:2}),m,g_);return x;});kurek[0].position.set(.055,.06,-.115);kurek[1].position.set(-.055,.06,-.107);kurek[1].rotation.y=Math.PI;
 /* leğen */
 const L=new THREE.Group();G.add(L);for(const s of[-1,1]){const k=ekle(new THREE.TorusGeometry(.062,.0165,8,18,Math.PI*1.35),m,L);k.position.set(s*.066,.05,-.004);k.rotation.set(.25,s*1.0,s>0?-.35:Math.PI+.35-Math.PI*.35);const o=ekle(new THREE.TorusGeometry(.03,.0115,8,16),m,L);o.position.set(s*.042,-.045,.022);o.rotation.y=s*.5;const t=ekle(new THREE.SphereGeometry(.03,10,8),m,L);t.position.set(s*.088,-.012,.005);}
 {const s=ekle(new THREE.ConeGeometry(.045,.1,8),m,L);s.rotation.x=Math.PI+.25;s.position.set(0,.035,-.055);s.scale.z=.5;}
 const omur=Array.from({length:17},(_,i)=>{const g=new THREE.Group();G.add(g);const r=.031-i*.0009,c=ekle(new THREE.CylinderGeometry(r*.92,r,.022,10),m,g);c.scale.z=.85;const d=ekle(new THREE.ConeGeometry(.0085,.045,5),m,g);d.rotation.x=-Math.PI/2-.5;d.position.set(0,-.006,-.04);return g;});
 /* eller */
 const eller=[0,1].map(i=>{const g=new THREE.Group();G.add(g);const a=ekle(new THREE.BoxGeometry(.05,.055,.02),m,g);a.position.set(0,.03,-.022);for(let j=0;j<4;j++){const P=i?[[0,-.022],[.03,-.012],[.036,.012],[.012,.03],[-.012,.02]]:[[0,-.022],[.016,-.002],[.03,.02],[.03,.045],[.014,.058]];const y=.052-j*.016;const t=ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new V(p[0],y,p[1]))),10,.0068,6),m,g);}const b=ekle(new THREE.CylinderGeometry(.007,.008,.045,6),m,g);b.position.set(-.014,.062,.012);b.rotation.set(.9,0,.3);return g;});
 /* kılıç: +Y uç, +X keskin yan */
 const KG=new THREE.Group();G.add(KG);{const s=new THREE.Shape(),e=egri?.11:0,w=.019;s.moveTo(-w,.05);if(egri){s.quadraticCurveTo(-w+.02,KIL*.55,-e-.012,KIL);s.quadraticCurveTo(w+.045,KIL*.72,w+.006,KIL*.4);s.lineTo(w,.05);}else{s.lineTo(-w*.75,KIL*.9);s.lineTo(0,KIL);s.lineTo(w*.75,KIL*.9);s.lineTo(w,.05);}s.closePath();
  const a=ekle(new THREE.ExtrudeGeometry(s,{depth:.003,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:16}),celik,KG);a.position.z=-.0015;const k=ekle(new THREE.BoxGeometry(egri?.17:.21,.018,.024),pir,KG);k.position.y=.045;const h=ekle(new THREE.CylinderGeometry(.013,.015,.16,8),new THREE.MeshStandardMaterial({color:0x3a1d12,roughness:.9}),KG);h.position.y=-.035;const t=ekle(new THREE.SphereGeometry(.023,10,8),pir,KG);t.position.y=-.12;}
 /* parçaları birleştir: telefonda çizim sayısı azalsın */
 for(const g of[K_,g_,L,KG,...ayak,...eller,...omur])birlestir(g);
 const sl=new V(),us=new V(),p0=new V(),eskiUc=new V();let ilk=true;const W=Array.from({length:5},()=>new V()),geri=new V(),yan=new V(),p1=new V(),p2=new V(),p3=new V(),kx=new V(1,0,0);
 return {G,KG,mat:m,kafa:K_,gogus:g_,legen:L,ayak,diz,icKemik:[...kopru,...omur.slice(0,14)],kol:[B[4][0],B[5][0],B[10][0],B[11][0],eller[0],eller[1],KG],ciz(d){const E=d.E;
  for(const [x,a,b,k] of B){koy(x,E[a],E[b]);if(k){sl.subVectors(E[1],E[5]).normalize().multiplyScalar(a===2||a===14?k:-k);x.position.add(sl);}}
  diz[0].position.copy(E[2]);diz[1].position.copy(E[6]);dir[0].position.copy(E[14]);dir[1].position.copy(E[17]);
  [[3,4],[7,8]].forEach(([a,p],i)=>{us.subVectors(E[p],E[a]);const x=ayak[i];x.position.copy(E[a]);p0.set(us.x,us.y+.045,us.z).normalize();sl.crossVectors(UST,p0).normalize();t1.crossVectors(p0,sl);M4.makeBasis(sl,t1,p0);x.quaternion.setFromRotationMatrix(M4);});
  sl.subVectors(E[1],E[5]);us.subVectors(E[9],E[0]);eks(L,E[0],us,sl);
  sl.subVectors(E[13],E[16]);us.subVectors(E[11],E[9]);p0.copy(E[10]);eks(g_,p0,us,sl);
  kopru.forEach((x,i)=>{t3.copy(E[11]).lerp(E[10],.42).addScaledVector(t1.set(0,0,1).applyQuaternion(g_.quaternion),.075);koy(x,t3.clone(),E[i?16:13]);});
  /* omurga: dört noktadan geçen eğri */
  /* omurga: beş nokta arası düz geçiş, kare başına yeni nesne üretmez */
  W[0].copy(E[0]);W[1].copy(E[9]);W[2].copy(E[10]);W[3].copy(E[11]).lerp(E[10],.1);W[4].copy(E[11]).lerp(E[12],.28);geri.set(0,0,-1).applyQuaternion(g_.quaternion);yan.subVectors(E[13],E[16]);
  for(let i=0;i<17;i++){const u=.05+i/16*.93,q=Math.min(3.999,u*4),n=Math.floor(q),f=q-n;p1.copy(W[n]).lerp(W[n+1],f).addScaledVector(geri,Math.sin(Math.min(1,u*1.1)*Math.PI)*.07+.022);p2.subVectors(W[n+1],W[n]);if(f>.5&&n<3)p2.lerp(p3.subVectors(W[n+2],W[n+1]),f-.5);else if(f<.5&&n>0)p2.lerp(p3.subVectors(W[n],W[n-1]),.5-f);eks(omur[i],p1,p2,yan);}
  us.subVectors(E[12],E[11]);const hd=sl.subVectors(E[13],E[16]).clone();if(d.bakis){const il=d.bakis.clone().sub(E[12]);il.y*=.5;hd.copy(UST).cross(il).normalize().lerp(sl.normalize(),.25);us.normalize().addScaledVector(UST,.7);}eks(K_,E[11].clone().lerp(E[12],.3),us.clone(),hd.clone());
  /* kılıç ağzı hareket yönüne döner */
  KG.position.copy(E[18]);const uc=E[18].clone().addScaledVector(d.kil,KIL);if(ilk){eskiUc.copy(uc);ilk=false;}const hz=uc.clone().sub(eskiUc);eskiUc.copy(uc);if(hz.length()>.012)kx.lerp(hz.normalize(),.35);kx.addScaledVector(d.kil,-kx.dot(d.kil));if(kx.lengthSq()<1e-4)kx.set(1,0,0);kx.normalize();t3.crossVectors(kx,d.kil);M4.makeBasis(kx,d.kil,t3);KG.quaternion.setFromRotationMatrix(M4);
  t1.subVectors(E[18],E[17]).normalize();eks2(eller[1],E[18],d.kil,t1);t1.subVectors(E[15],E[14]).normalize();us.subVectors(E[13],E[16]).cross(t1).normalize();eks2(eller[0],E[15],us.dot(UST)>-.2?us:us.negate(),t1);
 }};
 function eks2(g,o,y,ileri){t2.copy(y).normalize();t3.copy(ileri).addScaledVector(t2,-ileri.dot(t2));if(t3.lengthSq()<1e-4)t3.set(1,0,0);t3.normalize();p0.crossVectors(t2,t3);M4.makeBasis(p0,t2.clone(),t3.clone());g.position.copy(o);g.quaternion.setFromRotationMatrix(M4);g.translateY(-.035);}
}
