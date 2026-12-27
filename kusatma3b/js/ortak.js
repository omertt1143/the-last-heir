/* ORTAK: dokular, gölgelendirici ekleri (meşale ışığı, kir, çatlak), yardımcılar */
import * as T3 from 'three';
export const cl = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, R = Math.random, ara = (a, b) => a + R() * (b - a);
export const yum = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const rast = t => { let s = (t * 7919 + 13) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
/* bütün malzemelerin paylaştığı değerler; ates[7] top alevidir */
export const U = { gece: { value: 0 }, kesit: { value: 0 }, t: { value: 0 }, ates: { value: Array.from({ length: 8 }, () => new T3.Vector4(0, -999, 0, 0)) }, catl: { value: null }, isik: { value: new T3.Color('#fff') }, kar: { value: 0 }, ek: { value: null } };/* kar: üstü karlı · ek: bloklarda ikinci kaplama (ahşap galeri, çini) */
const ISIK = `uniform vec4 ates[8];uniform float gece;
vec3 mesale(vec3 vp,vec3 n){vec3 s=vec3(0.);for(int i=0;i<8;i++){float g=ates[i].w;if(g>.01){vec3 L=(viewMatrix*vec4(ates[i].xyz,1.)).xyz-vp;float d2=dot(L,L);float nl=max(dot(n,L)*inversesqrt(d2+.01),0.);s+=vec3(1.,.50,.17)*g*(nl*.8+.2)/(1.+d2*.045);}}return s;}`;
export function donat(m, o = {}) {/* o.tas: blok · o.kir: dipte koyuluk ve akıntı izi */
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { kesit: U.kesit, ates: U.ates, gece: U.gece, catl: U.catl, kar: U.kar, ek: U.ek });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;${o.tas ? 'attribute vec4 aUV;attribute vec3 aH;varying vec3 vH;varying float vY;' : ''}`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>\n${o.tas ? `vH=aH;vY=1.;vec2 q=vec2(position.x,position.y)+.5;if(abs(normal.z)<.5){vY=0.;q=abs(normal.x)>.5?vec2(position.z*.7+.5,position.y+.5):vec2(position.x+.5,position.z*.7+.5);}vMapUv=aUV.xy+q*aUV.zw;${o.nor ? 'vNormalMapUv=vMapUv;' : ''}` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${ISIK}uniform sampler2D catl,ek;uniform float kar,kesit;varying vec3 vW;${o.tas ? 'varying vec3 vH;varying float vY;' : ''}`)
      .replace('#include <map_fragment>', `${o.kes ? 'if(kesit>.5&&((vW.z<-6.95&&abs(vW.x)<22.4)||(vW.y>11.9&&abs(vW.x)<10.4)))discard;' : ''}\n#include <map_fragment>\n${o.kir ? `{vec3 k=texture2D(catl,vec2((vW.x+vW.z)*.031,vW.y*.045)).rgb;float ak=smoothstep(.45,.85,k.b);diffuseColor.rgb*=mix(1.,.80,ak)*mix(.92,1.10,k.g);diffuseColor.rgb*=mix(.62,1.,smoothstep(-.2,2.6,vW.y+k.g*1.4));}` : ''}
${o.tas ? `if(vH.y>1.5)diffuseColor.rgb=texture2D(ek,vMapUv*vec2(1.,1.1)).rgb*(vY<.5?.7:1.);{float ic=vH.y>1.5?0.:vH.y;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.70,.58),ic);if(vY<.5)diffuseColor.rgb*=vec3(.82,.76,.68);
float h=vH.x;if(h>.02){float e=texture2D(catl,vMapUv*${o.nor ? '1.35' : '.8'}).r,g=texture2D(catl,vMapUv*2.7+.3).r;float w=.05+h*.13;float c=smoothstep(w,w*.35,e);float c2=smoothstep(.10*h,.02,g)*step(.45,h);diffuseColor.rgb*=1.-.86*max(c,c2*.8)*smoothstep(.02,.22,h);diffuseColor.rgb*=1.-.26*h;}
diffuseColor.rgb*=1.-vH.z*.72;}` : ''}`)
      .replace('#include <lights_lambert_fragment>', `${o.karsiz ? '' : `if(kar>.5){float wy=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);float kn=texture2D(catl,vW.xz*.05+vW.y*.02).g;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),smoothstep(.38,.62,wy+(kn-.5)*.55));}`}\n#include <lights_lambert_fragment>`)
      .replace('#include <aomap_fragment>', `reflectedLight.directDiffuse+=diffuseColor.rgb*mesale(-vViewPosition,normal);\n#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => 'k3d' + JSON.stringify(o); return m;
}
/* ---- resim levhası: kampın eşyası ve ağaçlar; ikinci adımda askerler de bunu kullanacak. Hep kameraya döner, tek çizimde gider ---- */
export function levhalar(doku, olcu, L) {
  const g = new T3.InstancedBufferGeometry(), n = L.length; g.setAttribute('position', new T3.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const P = new Float32Array(n * 3), B = new Float32Array(n * 2), V = new Float32Array(n * 4);
  L.forEach((o, i) => { P.set([o.x, o.y, o.z], i * 3); const r = olcu.p[o.ad]; B.set([o.w * (o.ters ? -1 : 1), o.w * r[3] / r[2]], i * 2); V.set([(r[0] + 1) / olcu.w, 1 - (r[1] + r[3] - 1) / olcu.h, (r[2] - 2) / olcu.w, (r[3] - 2) / olcu.h], i * 4); });
  g.setAttribute('iP', new T3.InstancedBufferAttribute(P, 3)); g.setAttribute('iB', new T3.InstancedBufferAttribute(B, 2)); g.setAttribute('iV', new T3.InstancedBufferAttribute(V, 4)); g.instanceCount = n;
  const m = new T3.ShaderMaterial({ side: T3.DoubleSide, uniforms: { ...T3.UniformsLib.fog, d: { value: doku }, isik: U.isik, ates: U.ates, gece: U.gece }, fog: true,
    vertexShader: `attribute vec3 iP;attribute vec2 iB;attribute vec4 iV;varying vec2 u;varying vec3 vp;\n#include <fog_pars_vertex>\nvoid main(){vec3 k=cameraPosition-iP;vec2 r=normalize(vec2(k.z,-k.x));float yk=smoothstep(12.,24.,length(k.xz));/* kameranın dibine gelen ağaç görüşü kapatmaz */vec3 p=iP+(vec3(r.x,0.,r.y)*position.x*iB.x+vec3(0.,position.y*iB.y,0.))*yk;u=iV.xy+vec2(position.x+.5,position.y)*iV.zw;vec4 mvPosition=viewMatrix*vec4(p,1.);vp=mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `uniform sampler2D d;uniform vec3 isik;varying vec2 u;varying vec3 vp;\n#include <common>\n#include <fog_pars_fragment>\n${ISIK}void main(){vec4 c=texture2D(d,u);if(c.a<.5)discard;vec3 q=c.rgb*(isik+mesale(vp,normalize(vec3(0.,.35,1.)))*.9);gl_FragColor=vec4(q,1.);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
  const o = new T3.Mesh(g, m); o.frustumCulled = false; return o;
}
/* ---- yer lekesi: duvar dibi gölgesi, gülle çukuru, moloz tozu ---- */
export function lekeler(EN = 150) {
  const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const A = new Float32Array(EN * 4), B = new Float32Array(EN * 4), a = new T3.InstancedBufferAttribute(A, 4), b = new T3.InstancedBufferAttribute(B, 4); g.setAttribute('iA', a); g.setAttribute('iB', b); g.instanceCount = 0;
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { isik: U.isik, d: U.catl }, vertexShader: 'attribute vec4 iA,iB;varying vec2 v;varying vec4 k;varying float t;void main(){v=position.xz;k=iB;t=iA.x*.13+iA.z*.07;gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+position.x*iA.w,iA.y+.05,iA.z+position.z*iB.w,1.);}', fragmentShader: `uniform vec3 isik;uniform sampler2D d;varying vec2 v;varying vec4 k;varying float t;void main(){float n=texture2D(d,v*.22+t).g-.5,r=length(v)+n*.5;float a=smoothstep(1.,.25,r);vec3 c=vec3(.05,.035,.02);if(k.y>.5&&k.y<1.5){a=smoothstep(.95,.7,r)*.85;c=mix(vec3(.10,.065,.04),vec3(.36,.26,.17),smoothstep(.45,.8,r))*isik;}else if(k.y>1.5){a*=.75;c=vec3(.50,.45,.37)*isik;}gl_FragColor=vec4(pow(c,vec3(.4545)),a*k.x);}` });
  const mesh = new T3.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 1; let sab = 0, n = 0; return { mesh, koy(x, y, z, r, rz, tip = 0, al = .5, kalici) { const i = kalici ? sab++ : sab + (n++ % (EN - sab)); A.set([x, y, z, r], i * 4); B.set([al, tip, 0, rz], i * 4); g.instanceCount = Math.min(EN, Math.max(g.instanceCount, i + 1)); a.needsUpdate = b.needsUpdate = true; }, sil() { n = 0; g.instanceCount = sab; } };
}
/* ---- parçacık: duman, toz, kıvılcım; tek çizim ---- */
export function parcacik(EN = 420) {
  const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = new Float32Array(EN * 4), B = new Float32Array(EN * 4), C = new Float32Array(EN * 2), a = new T3.InstancedBufferAttribute(A, 4), b = new T3.InstancedBufferAttribute(B, 4), c = new T3.InstancedBufferAttribute(C, 2);[a, b, c].forEach(q => q.setUsage(T3.DynamicDrawUsage));
  g.setAttribute('iA', a); g.setAttribute('iB', b); g.setAttribute('iC', c); g.instanceCount = 0;
  const tv = document.createElement('canvas'); tv.width = tv.height = 128; const x = tv.getContext('2d'), rs = rast(5); for (let i = 0; i < 46; i++) { const an = rs() * 6.28, r = rs() * 34, s = 12 + rs() * 22, X = 64 + Math.cos(an) * r, Y = 64 + Math.sin(an) * r, q = x.createRadialGradient(X, Y, 0, X, Y, s), k = Math.round(150 + rs() * 105); q.addColorStop(0, `rgba(${k},${k},${k},.42)`); q.addColorStop(1, `rgba(${k},${k},${k},0)`); x.fillStyle = q; x.fillRect(0, 0, 128, 128); }
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.CustomBlending, blendSrc: T3.OneFactor, blendDst: T3.OneMinusSrcAlphaFactor, uniforms: { d: { value: new T3.CanvasTexture(tv) }, isik: U.isik },
    vertexShader: `attribute vec4 iA,iB;attribute vec2 iC;varying vec2 u;varying vec4 r;varying float ek;void main(){u=position.xy*.5+.5;r=iB;ek=iC.y;float c=cos(iC.x),s=sin(iC.x);vec4 p=viewMatrix*vec4(iA.xyz,1.);p.xy+=mat2(c,s,-s,c)*position.xy*iA.w;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform sampler2D d;uniform vec3 isik;varying vec2 u;varying vec4 r;varying float ek;void main(){vec4 t=texture2D(d,u);float a=t.a*r.a*smoothstep(1.,.7,length(u*2.-1.));vec3 c=r.rgb*mix((.55+.6*t.r)*(isik*.9+.06),vec3(1.),ek);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545))*a,a*(1.-ek));}` });
  const mesh = new T3.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 8; const L = [];
  const o = { mesh, L, oran: 1, renk: new T3.Color(),
    at(p) {/* x,y,z, vx,vy,vz, t ömür, s0,s1 boy, c renk, a saydamlık, ek ışık, g çekim, su sürtünme */if (L.length >= EN || (o.oran < 1 && R() > o.oran && !p.ek)) return; o.renk.set(p.c); L.push({ vx: 0, vy: 0, vz: 0, g: 0, su: 1.2, ek: 0, ...p, y0: p.t, r: o.renk.r, gr: o.renk.g, b: o.renk.b, d: R() * 6.28, dv: ara(-.5, .5) }); },
    adim(dt) { let n = 0; for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t -= dt; if (p.t <= 0) { L[i] = L[L.length - 1]; L.pop(); } }
      for (const p of L) { const s = Math.exp(-p.su * dt); p.vx *= s; p.vz *= s; p.vy = p.vy * s - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .1) { p.y = .1; p.vy = 0; } p.d += p.dv * dt; const k = 1 - p.t / p.y0; A.set([p.x, p.y, p.z, mix(p.s0, p.s1, Math.sqrt(k))], n * 4); B.set([p.r, p.gr, p.b, p.a * Math.min(1, k * 9) * (1 - k) * (p.ek ? 1 : 1.3 - .3 * k)], n * 4); C[n * 2] = p.d; C[n * 2 + 1] = p.ek; n++; }
      g.instanceCount = n; if (n) { for (const [q, w] of [[a, 4], [b, 4], [c, 2]]) { q.clearUpdateRanges(); q.addUpdateRange(0, n * w); q.needsUpdate = true; } } } };
  return o;
}
/* ---- alevler: meşale, kamp ateşi, yangın; gölgelendiricide yanar ---- */
export function alevler(EN = 24) {
  const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const A = new Float32Array(EN * 4), a = new T3.InstancedBufferAttribute(A, 4); g.setAttribute('iA', a); g.instanceCount = 0;
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: { t: U.t, gece: U.gece, d: U.catl },
    vertexShader: `attribute vec4 iA;varying vec2 u;varying float f;void main(){u=position.xy*3.;f=iA.x*3.1+iA.z;vec4 p=viewMatrix*vec4(iA.xyz,1.);p.xy+=u*iA.w;p.z+=.5;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform float t,gece;uniform sampler2D d;varying vec2 u;varying float f;void main(){float y=u.y+.75;float n=texture2D(d,vec2(u.x*.16+f,y*.13-t*.55+f)).g-.5,n2=texture2D(d,vec2(u.x*.3-f,y*.22-t*.95)).g-.5;float x=u.x+(n*1.1+n2*.7)*y*.55;float w=.52*(1.-y*.42)*smoothstep(-.12,.35,y);float k=1.-smoothstep(w*.25,w+.05,abs(x));k*=step(0.,y+.12)*(1.-smoothstep(1.3,2.35,y+n*.9));vec3 c=mix(vec3(1.,.20,.02),vec3(1.,.82,.36),k*k)*k*1.5;float h=max(0.,1.-length(u)/3.);c+=vec3(1.,.42,.12)*h*h*h*(.10+.62*gece)*(1.+n*.5);gl_FragColor=vec4(c,1.);}` });
  const mesh = new T3.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 9; return { mesh, koy(L) { L.slice(0, EN).forEach((p, i) => A.set(p, i * 4)); g.instanceCount = Math.min(EN, L.length); a.needsUpdate = true; } };
}
