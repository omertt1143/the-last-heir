if (typeof document !== 'undefined' && document.body && !(typeof process !== 'undefined' && process.versions && process.versions.node)) {
/* ODA ÇİZİCİSİ (Ömer, 27 Aralık: derin, elle kaydırılan mekân): window.ODA(tuval,{koptu}). Yalnız çizer, kural içermez. Kullanan: oyun_99_han_oda.js.
   Oda değişebilir: O.kur(ad, {W, H, ufuk, orta, yan, isik, ates, pencere, ay, ana, masa}) ve O.gec(ad).
   ODA: tek resimden derin, kaydırılabilir mekân. Sıra: oda, arkadaki kişiler, onların masası, öndeki kişiler, onların masası.
   Derinlik (derin) resmin ortasına uzaklıktan hesaplanır; yakın olan kaydırınca daha hızlı kayar. Ölçü birimi 1980×1114 oda. */
window.ODA = function (tuval, o) {
  'use strict';
  const gl = tuval.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  /* Derinlik yalnız x'e bağlıdır: y de katılınca kaydırdıkça sütunlar ve duvar çizgileri yana yatıyordu (Ömer: "eğik duruyor"). Dikey çizgi hep dik kalır. */
  const KAY = 0.1, odalar = {}; let A = null;
  const derinlik = (q, x) => Math.min(1, Math.pow((x - q.orta) / (q.W * 0.6), 2) * q.yan), derin = (x, y) => derinlik(A, x, y);
  const ORT = `#version 300 es
precision highp float;uniform vec4 cam;uniform vec2 ek;
vec4 izdus(vec2 p,float d){vec2 s=vec2((p.x-cam.x)*cam.z*(1.+${KAY}*(d-.3)),(p.y-cam.y)*cam.z);return vec4(s.x/ek.x*2.,-s.y/ek.y*2.,0.,1.);}`;
  const ISIK = `
uniform float T,gun,kor,az;uniform vec4 ls[8];uniform float ana,kara;
float g(vec2 p,vec2 c,float r){vec2 d=(p-c)/r;return exp(-dot(d,d));}
float tit(float n){return 1.+az*(.10*sin(T*7.3+n)+.07*sin(T*12.1+n*2.3)+.05*sin(T*3.1+n*.7));}
vec3 isik(vec2 p){vec3 a=vec3(0.);for(int i=0;i<8;i++)a+=vec3(1.,i==0?.5:.6,i==0?.18:.26)*g(p,ls[i].xy,max(ls[i].z,1.))*ls[i].w*tit(float(i)*2.1);return a;}`;
  const yap = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); }); gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
  const PO = yap(ORT + `
layout(location=0) in vec3 a;out vec2 v;void main(){v=a.xy;gl_Position=izdus(a.xy,a.z);}`, `#version 300 es
precision highp float;in vec2 v;out vec4 c;uniform sampler2D t,m;uniform vec3 ka,ates,pen,ay;uniform vec2 oda;uniform float bul,los;${ISIK}
vec3 al(vec2 u){if(bul<.02)return texture(t,u).rgb;vec2 e=vec2(.0016,.0028)*bul;float l=bul*3.4;return (textureLod(t,u,l).rgb*2.+textureLod(t,u+e*vec2(1.,1.),l).rgb+textureLod(t,u+e*vec2(-1.,1.),l).rgb+textureLod(t,u+e*vec2(1.,-1.),l).rgb+textureLod(t,u-e,l).rgb)/6.;}
void main(){float a=1.;if(ka.x+ka.y+ka.z>0.){a=dot(texture(m,v/oda).rgb,ka);if(a<.01)discard;}
vec2 p=v;float at=ates.z*smoothstep(95.,30.,abs(p.x-ates.x))*smoothstep(-80.,-10.,p.y-ates.y)*smoothstep(68.,40.,p.y-ates.y);if(at>0.)p+=az*at*vec2(sin(p.y*.09+T*6.)*3.+sin(p.y*.17+T*9.7)*2.,sin(p.x*.08+T*5.)*4.);
vec3 x=al(p/oda);vec3 i=isik(v);
vec3 gece=x*(.92+i*.62)+i*i*.035;if(ay.z>0.)gece+=x*vec3(.35,.5,.75)*g(v,ay.xy,ay.z);gece*=mix(vec3(1.),vec3(.10,.12,.17)+i*.55,kara);gece+=at*vec3(.5,.2,.04)*x*(tit(1.)-.75);
float pn=g(v,pen.xy,62.)*pen.z;vec2 q=v-pen.xy;float bo=q.y*.86-q.x*.5,en=q.x*.86+q.y*.5;float hz=smoothstep(0.,120.,bo)*exp(-pow(en/(34.+max(bo,0.)*.32),2.))*exp(-max(bo,0.)/430.)*pen.z;
vec3 sab=x*vec3(1.30,1.28,1.24)*(1.+i*.22)+pn*vec3(.55,.62,.68)*.75+hz*vec3(.30,.31,.29)*(.75+x*1.6)+vec3(.012,.014,.016);
vec3 r=mix(gece,sab,gun);r*=1.-los;c=vec4(r*a,a)*1.;c.rgb*=1.-kor;c.a=a;}`);
  const PK = yap(ORT + `
layout(location=0) in vec2 a;uniform vec4 yer;uniform vec4 har;out vec2 v;out vec2 w;
void main(){v=a;float yk=1.-a.y;vec2 p=vec2(yer.x+(a.x-.5)*yer.z*har.w,yer.y-yk*yer.w*(1.+har.x));p.x+=har.y*yk*yk*yer.w;p.y+=har.z*yk*yk*yer.w;w=p;gl_Position=izdus(p,derinK);}`.replace('uniform vec4 har;', 'uniform vec4 har;uniform float derinK;'), `#version 300 es
precision highp float;in vec2 v;in vec2 w;out vec4 c;uniform sampler2D t;uniform float bul,los,par,golge,sr;uniform vec4 har;${ISIK}
void main(){vec4 x=bul>.02?textureLod(t,v,bul*3.):texture(t,v,.35);if(x.a<.004)discard;vec3 i=isik(w);
/* kişi odanın içinde dursun: renk odaya çekilir, kenarlar yuvarlanıp koyulaşır, ışıklı yandaki kenar parlar */
float lu=dot(x.rgb,vec3(.3,.59,.11));x.rgb=mix(x.rgb,lu*vec3(1.14,.98,.80),.24);float ic=smoothstep(.42,.98,textureLod(t,v,4.6).a);vec2 kn=vec2(textureLod(t,v+vec2(.05,0.),4.).a-textureLod(t,v-vec2(.05,0.),4.).a,0.);
x.rgb*=mix(.50,1.,ic);x.rgb+=x.a*(1.-ic)*max(0.,-kn.x*sign(ana-w.x))*vec3(.34,.20,.09)*(.35+dot(i,vec3(.5)));float yan=clamp((v.x-.5)*2.*har.w,-1.,1.);float ates=sign(ana-w.x);float ken=smoothstep(.1,.85,yan*ates);
vec3 gece=x.rgb*(vec3(.60,.50,.41)+i*.55+ken*vec3(.30,.16,.05)*exp(-abs(w.x-ana)/620.));gece*=mix(vec3(1.),vec3(.12,.14,.2)+i*.6,kara);vec3 sab=x.rgb*(vec3(.80,.79,.76)+i*.12);vec3 r=mix(gece,sab,gun);
r*=mix(1.,.45,smoothstep(.72,1.,v.y));r*=mix(1.,.5,golge*(1.-gun*.6));r*=par;r*=(1.-los)*(1.-kor);c=vec4(r,x.a)*sr;}`);
  const PT = yap(ORT + `
layout(location=0) in vec4 a;uniform float T,oran;uniform vec2 oda;out float s;void main(){vec2 p=vec2(mod(a.x*oda.x+sin(T*.13+a.w*9.)*30.+T*4.*a.w,oda.x),mod(a.y*oda.y-T*(5.+7.*a.w),oda.y*.8)+60.);gl_Position=izdus(p,a.z);gl_PointSize=(1.6+a.w*2.6)*oran;s=.5+.5*sin(T*.9+a.w*40.);}`, `#version 300 es
precision highp float;in float s;out vec4 c;uniform float los,kor;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*s*.32*(1.-los)*(1.-kor);c=vec4(vec3(1.,.8,.5)*a,0.);}`);
  /* ağ */
  const NX = 66, NY = 38;
  const vao = (veri, n, idx) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(veri), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, n, gl.FLOAT, false, 0, 0); if (idx) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); } return v; };
  const kd = [];
  for (let i = 0; i < 9; i++) kd.push(0, i / 8, 1, i / 8);
  const VK = vao(kd, 2), tz = []; for (let i = 0; i < 46; i++) tz.push(Math.random(), Math.random(), Math.random(), Math.random()); const VT = vao(tz, 4);
  gl.bindVertexArray(null);
  const doku = (im, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return t; };
  /* masa: [ad, maskedeki kanal, derinlik noktası x, y, bölge x0, x1, y0, y1]; arkadan öne sıralı. Kanalı paylaşan masalar yan yana durmaz. */
  function kur(ad, q) {
    const P = [], I = [], ks = (x0, x1, y0, y1) => { const ix = []; for (let j = Math.floor(y0 / q.H * NY); j < Math.min(Math.ceil(y1 / q.H * NY), NY); j++) for (let i = Math.floor(x0 / q.W * NX); i < Math.min(Math.ceil(x1 / q.W * NX), NX); i++) { const k = j * (NX + 1) + i; ix.push(k, k + 1, k + NX + 1, k + 1, k + NX + 2, k + NX + 1); } return ix; };
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const x = q.W * i / NX, y = q.H * j / NY; P.push(x, y, derinlik(q, x, y)); }
    const hep = ks(0, q.W, 0, q.H); q.v = vao(P, 3, hep); q.n = hep.length; q.masalar = q.masa.map(m => { const ix = ks(m[4], m[5], m[6], m[7]); return { ad: m[0], ka: m[1], d: derinlik(q, m[2], m[3]), v: vao(P, 3, ix), n: ix.length }; });
    q.ls = new Float32Array(32); q.isik.forEach((l, i) => q.ls.set(l, i * 4)); gl.bindVertexArray(null); odalar[ad] = q;
  }
  let oran = Math.min(window.devicePixelRatio || 1, 2.5), gen = 1, yuk = 1; const kt = {};
  const O = {
    get W() { return A.W; }, get H() { return A.H; }, get ls() { return A.ls; }, kur, gec(ad) { A = odalar[ad]; }, derin, cam: { x: 700, y: 560, z: 0.8 }, durum: { gun: 0, bul: 0, los: 0, kor: 1, az: 1, kara: 0 },
    oda(ad, im, mk) { odalar[ad].to = doku(im, true); odalar[ad].tm = doku(mk, false); }, kisi(k, im) { if (kt[k]) return; kt[k] = doku(im, true); O.boy[k] = [im.width, im.height]; }, boy: {}, var_: k => !!kt[k], hazir: ad => !!(odalar[ad] && odalar[ad].to),
    /* kullanılmayan yüzler ekran kartından silinir */
    temizle(L) { for (const k in kt) if (L.indexOf(k) < 0) { gl.deleteTexture(kt[k]); delete kt[k]; } }, boz() { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
    /* gidilen odanın dışındakiler ekran kartından silinir */
    birak(ad) { const q = odalar[ad]; if (q && q.to) { gl.deleteTexture(q.to); gl.deleteTexture(q.tm); q.to = q.tm = null; } },
    masaD: m => A.masalar.find(q => q.ad === m).d,
    boyut() { gen = tuval.clientWidth; yuk = tuval.clientHeight; const w = Math.round(gen * oran), h = Math.round(yuk * oran); if (tuval.width !== w || tuval.height !== h) { tuval.width = w; tuval.height = h; } },
    /* telefon yetişemezse çözünürlük biraz iner; işe yaramazsa (örneğin pil koruması kareyi 30'da tutuyorsa) geri çıkar. 1,6'nın altına inmez, yoksa oda bulanıklaşır */
    kis() { if (oran <= 1.6) return false; O.eskiOran = oran; oran = Math.max(1.6, oran * 0.85); O.boyut(); return true; }, geri() { if (O.eskiOran) { oran = O.eskiOran; O.eskiOran = 0; O.boyut(); } }, oran: () => oran,
    ekran(x, y, d) { const c = O.cam; return [(x - c.x) * c.z * (1 + KAY * (d - 0.3)) + gen / 2, (y - c.y) * c.z + yuk / 2]; },
    /* L: [{k, m, x, y, h, soluk, egim, bas, yon, par, golge, sr}] */
    ciz(T, L) {
      const c = O.cam, d = O.durum; gl.viewport(0, 0, tuval.width, tuval.height); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const ortak = p => { gl.useProgram(p.p); gl.uniform4f(p.u.cam, c.x, c.y, c.z, 0); gl.uniform2f(p.u.ek, gen, yuk); gl.uniform1f(p.u.T, T % 600); p.u.gun && gl.uniform1f(p.u.gun, d.gun); gl.uniform1f(p.u.kor, d.kor); p.u.az && gl.uniform1f(p.u.az, d.az); p.u.bul && gl.uniform1f(p.u.bul, d.bul); gl.uniform1f(p.u.los, d.los); p.u['ls[0]'] && gl.uniform4fv(p.u['ls[0]'], A.ls); p.u.ana && gl.uniform1f(p.u.ana, A.ana); p.u.kara && gl.uniform1f(p.u.kara, d.kara); p.u.oda && gl.uniform2f(p.u.oda, A.W, A.H); };
      ortak(PK); gl.uniform1i(PK.u.t, 0); ortak(PO); gl.uniform1i(PO.u.t, 0); gl.uniform1i(PO.u.m, 1); gl.uniform3fv(PO.u.ates, A.ates); gl.uniform3fv(PO.u.pen, A.pencere); gl.uniform3fv(PO.u.ay, A.ay);
      const od = () => { gl.useProgram(PO.p); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, A.tm); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.to); };
      od(); gl.uniform3f(PO.u.ka, 0, 0, 0); gl.bindVertexArray(A.v); gl.drawElements(gl.TRIANGLES, A.n, gl.UNSIGNED_SHORT, 0);
      for (const M of A.masalar) {
        const q = L.filter(e => e.m === M.ad && kt[e.k]); if (!q.length) continue;
        gl.useProgram(PK.p); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(VK); gl.uniform1f(PK.u.derinK, M.d);
        for (const e of q) { const b = O.boy[e.k]; gl.bindTexture(gl.TEXTURE_2D, kt[e.k]); gl.uniform4f(PK.u.yer, e.x, e.y, b[0] * e.h, b[1] * e.h); gl.uniform4f(PK.u.har, e.soluk, e.egim, e.bas, e.yon); gl.uniform1f(PK.u.par, e.par); gl.uniform1f(PK.u.golge, e.golge); gl.uniform1f(PK.u.sr, e.sr); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 18); }
        od(); gl.uniform3f(PO.u.ka, M.ka === 0 ? 1 : 0, M.ka === 1 ? 1 : 0, M.ka === 2 ? 1 : 0); gl.bindVertexArray(M.v); gl.drawElements(gl.TRIANGLES, M.n, gl.UNSIGNED_SHORT, 0);
      }
      if (d.az) { ortak(PT); gl.uniform1f(PT.u.oran, oran); gl.bindVertexArray(VT); gl.drawArrays(gl.POINTS, 0, 46); }
      gl.bindVertexArray(null);
    }
  };
  tuval.addEventListener('webglcontextlost', e => { e.preventDefault(); o && o.koptu && o.koptu(); });
  return O;
};
}
