/* WebGL çizici: bütün figürler, oklar ve çizgiler tek seferde ekran kartına gider.
   Birlik atlasının boş karelerine (1536,384) gölge, halka, yumuşak çubuk ve ok ucu eklenir; böylece doku değişmez. */
window.Cizici=function(cv){
 const op={alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'};
 const gl=cv.getContext('webgl2',op)||cv.getContext('webgl',op);if(!gl)return null;const iki=!!gl.texStorage2D;
 const MAX=5000,A=new Float32Array(MAX*36);let n=0,pr,vb,ib,uK,doku={},aktif=null,kx=1,ky=1,ox=0,oy=0;
 function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
 function kur(){pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p,t;attribute vec4 c;attribute float f;uniform vec4 k;varying vec2 v;varying vec4 q;varying float w;void main(){v=t;q=c;w=f;gl_Position=vec4(p*k.xy+k.zw,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D s;varying vec2 v;varying vec4 q;varying float w;void main(){vec4 x=texture2D(s,v);gl_FragColor=vec4((x.rgb*q.rgb+x.a*w)*q.a,x.a*q.a);}'));
  ['p','t','c','f'].forEach((a,i)=>gl.bindAttribLocation(pr,i,a));gl.linkProgram(pr);gl.useProgram(pr);uK=gl.getUniformLocation(pr,'k');
  vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,A.byteLength,gl.DYNAMIC_DRAW);
  const I=new Uint16Array(MAX*6);for(let i=0,j=0;i<MAX;i++,j+=4)I.set([j,j+1,j+2,j,j+2,j+3],i*6);ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
  [[2,0],[2,8],[4,16],[1,32]].forEach(([s,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,36,o);});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(.039,.11,.235,1);doku={};aktif=null;}
 kur();cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',kur);
 function yukle(ad,kaynak,mip){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,kaynak);
  mip=mip&&iki;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  doku[ad]={t,w:kaynak.naturalWidth||kaynak.width,h:kaynak.naturalHeight||kaynak.height};aktif=null;}
 function atlasHazirla(im){const c=document.createElement('canvas');c.width=2048;c.height=1536;const g=c.getContext('2d');g.drawImage(im,0,0);const X=1536,Y=384;g.clearRect(X,Y,512,128);
  const r=g.createRadialGradient(X+64,Y+64,0,X+64,Y+64,58);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(.7,'rgba(0,0,0,.85)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(X,Y,128,128);
  g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(X+192,Y+64,54,0,6.3);g.stroke();
  const b=g.createLinearGradient(0,Y+44,0,Y+84);b.addColorStop(0,'rgba(255,255,255,0)');b.addColorStop(.22,'#fff');b.addColorStop(.78,'#fff');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(X+260,Y+44,120,40);
  g.fillStyle='#fff';g.fillRect(X+388,Y+4,40,40);g.beginPath();g.moveTo(X+500,Y+84);g.lineTo(X+440,Y+50);g.lineTo(X+440,Y+118);g.closePath();g.fill();
  g.beginPath();g.arc(X+410,Y+92,18,0,6.3);g.fill();return c;}
 function bosalt(){if(!n||!aktif){n=0;return;}gl.bufferSubData(gl.ARRAY_BUFFER,0,n===MAX?A:A.subarray(0,n*36));gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);n=0;}
 const D={gl,yukle,atlasHazirla,var:ad=>!!doku[ad],sil(ad){if(doku[ad]){gl.deleteTexture(doku[ad].t);delete doku[ad];aktif=null;}},
  bas(z,cx,cy,W,H){gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);kx=2*z/W;ky=-2*z/H;ox=-cx*kx-1;oy=-cy*ky+1;gl.uniform4f(uK,kx,ky,ox,oy);n=0;},
  sec(ad){const d=doku[ad];if(!d||d===aktif)return !!d;bosalt();aktif=d;gl.bindTexture(gl.TEXTURE_2D,d.t);return true;},
  /* serbest dörtgen: dört köşe + doku dikdörtgeni */
  dort(x0,y0,x1,y1,x2,y2,x3,y3,u,v,w,h,r,g,b,a,f){if(n===MAX)bosalt();const W=aktif.w,H=aktif.h,U=u/W,V=v/H,U1=(u+w)/W,V1=(v+h)/H;let i=n*36;
   const k=(x,y,s,t)=>{A[i]=x;A[i+1]=y;A[i+2]=s;A[i+3]=t;A[i+4]=r;A[i+5]=g;A[i+6]=b;A[i+7]=a;A[i+8]=f;i+=9;};k(x0,y0,U,V);k(x1,y1,U1,V);k(x2,y2,U1,V1);k(x3,y3,U,V1);n++;},
  kutu(x,y,w,h,u,v,s,t,r,g,b,a,f){D.dort(x,y,x+w,y,x+w,y+h,x,y+h,u,v,s,t,r,g,b,a,f||0);},
  dolu(x,y,w,h,r,g,b,a){D.kutu(x,y,w,h,1536+400,384+16,16,16,r,g,b,a,0);},
  golge(x,y,rx,ry,a){D.kutu(x-rx,y-ry,rx*2,ry*2,1536,384,128,128,1,1,1,a,0);},
  halka(x,y,rx,ry,c,a){D.kutu(x-rx,y-ry,rx*2,ry*2,1536+128,384,128,128,c[0],c[1],c[2],a,0);},
  nokta(x,y,rx,ry,c,a){D.kutu(x-rx,y-ry,rx*2,ry*2,1536+392,384+74,36,36,c[0],c[1],c[2],a,0);},
  cubuk(ax,ay,bx,by,kal,c,a){let dx=bx-ax,dy=by-ay;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const nx=-dy*kal*.62,ny=dx*kal*.62;D.dort(ax+nx,ay+ny,bx+nx,by+ny,bx-nx,by-ny,ax-nx,ay-ny,1536+280,384+44,80,40,c[0],c[1],c[2],a,0);},
  okucu(x,y,w,b,c,a){const X=Math.cos(w)*b,Y=Math.sin(w)*b;D.dort(x-X+Y,y-Y-X,x+X+Y,y+Y-X,x+X-Y,y+Y+X,x-X-Y,y-Y+X,1536+436,384+46,68,76,c[0],c[1],c[2],a,0);},
  bitir:bosalt};return D;};
