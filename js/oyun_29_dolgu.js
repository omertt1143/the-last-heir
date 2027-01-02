/* ================= ÜRETİLEN DÜNYA · HARİTAYA ÇİZİMİ (window.__ur29) =================
   oyun_29_harita kur() içinden çağrılır ve aynı sahneye üç şey ekler:
   1) zemin gölgelendiricisi: boyalı resmi yakında keskinleştirir, ot, kum ve dalga dokusu bindirir, kışın kuzeye kar yağdırır
   2) parçalar: yalnız ekranda görünen 8×8 birimlik kareler üretilir (oyun_29_uretim), her katmanı tek seferde çizilen bir ağdır (Mesh)
   3) kaleler: YER'deki 188 kale, bağlı olduğu şehrin sahibinin bayrağıyla. Dokunuş, sis ve yolculuk oyun_29_harita'nın kendi kuralıdır
   Atlas ve arazi ilk karelerde azar azar hazırlanır; hazır olana ya da resim inmezse harita eski hâliyle durur. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ur29||!window.URETIM||!window.__at29)return;
const WW=320,WH=190,PC=URETIM.PC,cl=URETIM.cl,yum=URETIM.yum;
let arazi=null,uret=null,son=null;   /* arazi bir kez kurulur; harita baştan kurulsa da durur */
/* dünyanın tohumu kayıttadır; eski kayıt ilk açılışta kendi tohumunu alır */
function tohum(){if(S.ur29==null){let h=7;const a=String(S.ad||'')+(S.dogum||'')+(S.cins||'');for(let i=0;i<a.length;i++)h=(Math.imul(h,31)+a.charCodeAt(i))|0;S.ur29=(Math.abs(h)%899000)+1000+(S.gun>3?0:Math.random()*90000|0);}return S.ur29;}
function dunya(){if(!arazi||!S)return null;const t=tohum();if(!uret||uret.tohum!==t){uret=URETIM.Uretim(t,arazi);if(son)son.sifirla();}return uret;}
function konum(){const G=window.__glHarita;if(G&&G.oyuncu&&G.oyuncu.init)return{x:G.oyuncu.x,y:G.oyuncu.y};return S.poz218||CITIES[S.sehir];}
function kur(o){
  const {P,app,world,cam,tex,SU,GW,GH,kenar,sehirler,denizMi,nehir}=o;
  const gt=(function(){   /* döşenebilir gürültü: R ince tane, G yumuşak bulut, B ot vuruşu */
    const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n),d=im.data,r=URETIM.zar(5,1,1,1);
    const kat=(o)=>{const A=new Float32Array(o*o);for(let i=0;i<o*o;i++)A[i]=r();return(u,v)=>{u=u/n*o;v=v/n*o;const X=u|0,Y=v|0,a=u-X,b=v-Y,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(i,j)=>A[(j%o)*o+i%o];return(q(X,Y)*(1-s)+q(X+1,Y)*s)*(1-t)+(q(X,Y+1)*(1-s)+q(X+1,Y+1)*s)*t;};};
    const a=kat(8),b=kat(16),e=kat(32),f=kat(64),h=kat(128),B=new Float32Array(n*n);
    for(let k=0;k<2600;k++){let u=r()*n,v=r()*n;const L=5+r()*9,eg=(r()-.5)*.8,s=r()<.5?-1:1,g=.35+r()*.65;for(let t=0;t<L;t++){const i=((v|0)&255)*n+((u|0)&255);B[i]=cl(B[i]+s*g*(1-t/L),-1,1);u+=eg*t/L;v-=1;}}
    for(let i=0;i<n*n;i++){const X=i%n,Y=i/n|0;d[i*4]=255*(e(X,Y)*.2+f(X,Y)*.4+h(X,Y)*.4);d[i*4+1]=255*(a(X,Y)*.5+b(X,Y)*.32+e(X,Y)*.18);d[i*4+2]=127+B[i]*127;d[i*4+3]=255;}
    x.putImageData(im,0,0);return P.Texture.from(c,{mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR,wrapMode:P.WRAP_MODES.REPEAT});})();
  const zU={uZ:tex,uG:gt,uYk:1,uKis:0,uT:0,uAc:1};
  const zSh=P.Shader.from(`precision highp float;attribute vec2 aP;uniform mat3 translationMatrix;uniform mat3 projectionMatrix;varying vec2 vP;void main(){vP=aP;gl_Position=vec4((projectionMatrix*translationMatrix*vec3(aP,1.)).xy,0.,1.);}`,
`precision highp float;varying vec2 vP;uniform sampler2D uZ,uG;uniform float uYk,uKis,uT,uAc;
void main(){
  vec2 k=vec2(1./320.,1./190.);
  vec3 g1=texture2D(uG,vP*.23).rgb,g2=texture2D(uG,vP*.71+.37).rgb;
  vec2 p=vP+uAc*uYk*((g1.rg-.5)*.16+(g2.rg-.5)*.05);          /* fırça titremesi: bulanık kenarı el çizimi gibi gösterir */
  vec3 c=texture2D(uZ,p*k).rgb;
  if(uAc>.5){
    vec3 y=texture2D(uZ,p*k,3.2).rgb;c=clamp(c+(c-y)*.45*uYk,0.,1.);
    float su=smoothstep(.0,.07,c.b-c.r),l=dot(c,vec3(.33)),col=smoothstep(.52,.68,l)*(1.-su);
    vec3 g3=texture2D(uG,vP*vec2(.42,.42)).rgb;float ot=(g3.b-.5)*2.;
    float kum=texture2D(uG,vec2(vP.x*.10+g1.g*.05,vP.y*.62)).g-.5;
    vec3 t=c*(1.+(g1.g-.5)*.34+(g2.r-.5)*.20+ot*.17*(1.-col)+kum*.42*col);
    t+=vec3(-.012,.018,-.01)*(texture2D(uG,vP*.061).g-.5)*6.*(1.-col);
    vec2 q=vP*vec2(.16,.34);float d1=texture2D(uG,q+vec2(uT*.006,uT*.004)).g,d2=texture2D(uG,q*1.7-vec2(uT*.007,-uT*.003)).g,w=d1+d2-1.;
    vec3 s=c*(1.+w*.38)+vec3(.09,.12,.13)*smoothstep(.05,.0,abs(w-.09))*d1;
    c=mix(c,mix(t,s,su),uYk);
    }
  c*=1.-uYk*(uAc>.5?.10:.05+.16*(1.-g2.r));                         /* eski ince boya dokusunun koyuluğu */
  if(uAc>.5){float su=smoothstep(.0,.07,texture2D(uZ,p*k).b-texture2D(uZ,p*k).r),l=dot(c,vec3(.33))+.08;
    float ks=uKis*(1.-su)*smoothstep(122.,52.,vP.y+(g1.g-.5)*34.+(g2.r-.5)*14.);
    c=mix(c,vec3(.90,.91,.92)*(.80+l*.42+(g1.g-.5)*.16),ks*.84);
  }
  gl_FragColor=vec4(c,1.);}`,zU);
  const zG=new P.Geometry().addAttribute('aP',[0,0,WW,0,WW,WH,0,WH],2).addIndex([0,1,2,0,2,3]);
  const zM=new P.Mesh(zG,zSh);world.addChild(zM);

  /* ---------- parça ağları ---------- */
  const VS=`precision highp float;attribute vec2 aP;attribute vec2 aU;attribute vec4 aE;uniform mat3 translationMatrix;uniform mat3 projectionMatrix;uniform float uT;varying vec2 vU;varying vec2 vE;void main(){vU=aU;vE=vec2(aE.y,aE.z);vec2 p=aP;p.x+=aE.x*aE.z*(sin(uT*1.7+aP.x*.9+aP.y*.6)*.045+sin(uT*3.1+aP.x*2.3)*.015);gl_Position=vec4((projectionMatrix*translationMatrix*vec3(p,1.)).xy,0.,1.);}`;
  const FS=`precision mediump float;varying vec2 vU;varying vec2 vE;uniform sampler2D uA;uniform float uAl,uKis;void main(){vec4 c=texture2D(uA,vU,-.6);float l=dot(c.rgb,vec3(.33))/max(c.a,.01);float k=uKis*vE.x*smoothstep(.20,.50,l+vE.y*.16)*smoothstep(.02,.22,vE.y);c.rgb=mix(c.rgb,vec3(.93,.95,.97)*c.a,k*.88);gl_FragColor=c*uAl;}`;
  const prog=P.Program.from(VS,FS),SH=[0,1,2].map(()=>new P.Shader(prog,{uA:P.Texture.EMPTY,uT:0,uAl:1,uKis:0}));
  let AT=null,aTex=null;const zemK=new P.Container(),incK=new P.Container(),nesK=new P.Container(),koyK=new P.Container();nesK.sortableChildren=true;
  function ag(L,sh){const n=L.length;if(!n)return null;const V=new Float32Array(n*4*8),I=new (n*4>65535?Uint32Array:Uint16Array)(n*6);let v=0;
    for(let i=0;i<n;i++){const o=L[i],K=AT.K[o[0]];if(!K)throw new Error('resim yok: '+o[0]);const s=o[3],x0=o[1]-K.w*s/2,x1=x0+K.w*s,y0=o[2]-K.h*s*K.t,y1=y0+K.h*s,b=i*4;
      const q=[[x0,y0,K.u0,K.v0,1],[x1,y0,K.u1,K.v0,1],[x1,y1,K.u1,K.v1,0],[x0,y1,K.u0,K.v1,0]];for(const e of q){V[v++]=e[0];V[v++]=e[1];V[v++]=e[2];V[v++]=e[3];V[v++]=o[5]*s;V[v++]=o[4];V[v++]=e[4];V[v++]=0;}
      I.set([b,b+1,b+2,b,b+2,b+3],i*6);}
    const bf=new P.Buffer(V,true,false),g=new P.Geometry().addAttribute('aP',bf,2,false,P.TYPES.FLOAT,32,0).addAttribute('aU',bf,2,false,P.TYPES.FLOAT,32,8).addAttribute('aE',bf,4,false,P.TYPES.FLOAT,32,16).addIndex(new P.Buffer(I,true,true));
    return new P.Mesh(g,sh);}
  const PR=new Map();let kare=0,ilk=false,sade=0,yav=0,fT=0,fN=0,is=null,hata=0,kis=0,T=0,oz=-1;
  function sil(p){[p.a,p.b,p.c].forEach(m=>{if(m){const g=m.geometry;m.destroy();g.destroy();}});p.ad.forEach(t=>t.destroy(true));}
  function sifirla(){PR.forEach(sil);PR.clear();ilk=false;}
  function parcaKur(i,j,k){const q=uret.parca(i,j),p={a:ag(q.zemin,SH[0]),b:ag(q.nesne,SH[1]),c:sade>1?null:ag(q.ince,SH[2]),ad:[],kare};
    if(p.a)zemK.addChild(p.a);if(p.c)incK.addChild(p.c);if(p.b){p.b.zIndex=j;nesK.addChild(p.b);}
    q.koy.forEach(k=>{const t=new P.Text(k.ad,{fontFamily:'Georgia, serif',fontSize:26,fontStyle:'italic',fill:0xfff3d2,stroke:0x2a1b0c,strokeThickness:6,lineJoin:'round'});t.resolution=1.5;t.anchor.set(.5,0);t.position.set(k.x,k.y+.95+k.boy*.12);koyK.addChild(t);p.ad.push(t);});oz=-1;
    PR.set(k,p);}
  function parcalar(W,H){const z=cam.z,on=z>8;kare++;nesK.visible=zemK.visible=on;incK.visible=on&&z>17&&sade<2;koyK.visible=z>19;if(!on)return;
    const m=2.6,x0=Math.max(0,Math.floor((-cam.x/z-m)/PC)),x1=Math.min(Math.ceil(WW/PC)-1,Math.floor(((W-cam.x)/z+m)/PC)),y0=Math.max(0,Math.floor((-cam.y/z-m)/PC)),y1=Math.min(Math.ceil(WH/PC)-1,Math.floor(((H-cam.y)/z+m)/PC));
    const L=[],mx=(W/2-cam.x)/z/PC-.5,my=(H/2-cam.y)/z/PC-.5;
    for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const k=j*100+i,p=PR.get(k);if(p)p.kare=kare;else L.push([Math.hypot(i-mx,j-my),i,j,k]);}
    if(L.length){L.sort((a,b)=>a[0]-b[0]);const t=performance.now();for(const s of L){parcaKur(s[1],s[2],s[3]);if(performance.now()-t>7)break;}}else ilk=true;
    PR.forEach((p,k)=>{const g=p.kare===kare;[p.a,p.b,p.c].forEach(m=>{if(m)m.visible=g;});p.ad.forEach(t=>{t.visible=g;});if(!g&&PR.size>130&&p.kare<kare-240){sil(p);PR.delete(k);}});}

  /* ---------- kaleler: oyun_29_harita yerYap/olcekle/sahipSenk çağırır ---------- */
  const kT={},KL=[];
  function doku(ad){const q=AT.K[ad];return kT[ad]||(kT[ad]=new P.Texture(aTex.baseTexture,new P.Rectangle(q.u0*AT.tuval.width,q.v0*AT.tuval.height,(q.u1-q.u0)*AT.tuval.width,(q.v1-q.v0)*AT.tuval.height)));}
  function renk(c){let k='osm';try{k=sahipOf(c);}catch(e){}return parseInt(String(k==='oyuncu'?'#f2c75c':KUL_RENK[k]||'#dddddd').slice(1),16);}
  function kaleBoya(k){const r=renk(k.Y.c);if(r===k.r)return;k.r=r;
    k.bay.clear().lineStyle(1.6,0x1a120a).moveTo(0,4).lineTo(0,-20).lineStyle(1,0x1a120a).beginFill(r).drawPolygon([0,-20,15,-20,11.5,-15.5,15,-11,0,-11]).endFill();
    k.bg.clear().lineStyle(1.2,r,.9).beginFill(0x100b06,.74).drawRoundedRect(0,0,k.ew,k.eh,5).endFill();}
  function kaleKur(Y,spr){const tur=Y.kale,ad=tur+'_'+URETIM.kaleYore(Y),q=AT.K[ad];spr.texture=doku(ad);spr.anchor.set(.5,q.t-.08);
    const bay=new P.Graphics(),yo=ad.slice(-1),b={hisar:[.09,-1.16],derbent:[-.06,-1.30],konak:[-.72,-.86]}[tur];bay.position.set(b[0]*__at29.PX,(b[1]+.08*q.h+(yo==='c'&&tur!=='hisar'?.2:0)-(yo==='o'&&tur==='hisar'?.08:0))*__at29.PX);spr.addChild(bay);
    const et=new P.Container(),t=new P.Text(window.__dil?window.__dil.cevir(Y.ad):Y.ad,{fontFamily:o.font,fontSize:20,fontWeight:'700',fill:0xf4e6bd}),bg=new P.Graphics();t.resolution=1.5;const k={Y,spr,bay,bg,et,ew:t.width+14,eh:t.height+4,r:-1};
    t.position.set(7,2);et.addChild(bg,t);et.pivot.set(k.ew/2,0);et.position.set(Y.x,Y.y+{hisar:1,derbent:.6,konak:.95}[tur]*.62+.2);o.etiket().addChild(et);et.visible=false;KL.push(k);kaleBoya(k);return k;}
  /* üst üste binen kale adı yazılmaz: önce şehir adları ve şehirlerin kendisi yer tutar */
  function etiket(kutu,z){const B=kutu.slice();sehirler.forEach(c=>{const b=c.px*Math.max(.34,Math.min(1.3,z/28))*.4;B.push([c.x*z+cam.x-b,c.y*z+cam.y-b*.75,c.x*z+cam.x+b,c.y*z+cam.y+b*.8]);});
    const s=.5*Math.max(.9,Math.min(1.25,z/28));KL.forEach(k=>{const X=k.et.x*z+cam.x,Y=k.et.y*z+cam.y,w=k.ew*s/2+2,h=k.eh*s,r=[X-w,Y-1,X+w,Y+h+1];k.yer=z>=17&&!B.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);if(k.yer)B.push(r);});}
  const kaleOl=z=>Math.max(1,Math.min(1.9,22/z))/__at29.PX*1.12;

  /* ---------- hazırlık ve kare ---------- */
  function hazirla(){const t=performance.now();
    if(!AT){if(!is){is='r';__at29.yukle().then(a=>{AT=a;is='a';}).catch(()=>{is=null;if(++hata>3)is='yok';});}return false;}
    if(!aTex){aTex=P.Texture.from(AT.tuval,{mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR});SH.forEach(s=>{s.uniforms.uA=aTex;});return false;}
    if(!arazi){if(is==='a'){const c=document.createElement('canvas');c.width=1280;c.height=760;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';const r=tex.baseTexture.resource&&tex.baseTexture.resource.source;if(!r||!(r.naturalWidth||r.width))return false;x.drawImage(r,0,0,1280,760);
        is=URETIM.araziKur(x.getImageData(0,0,1280,760).data,{SU,kenar,sehirler,denizMi,nehir,yerler:Object.values(YER).filter(Y=>Y.x!==undefined&&!/^(koy|cete|kamp|kyum)$/.test(Y.tur)).map(Y=>({x:Y.x,y:Y.y,r:1.1}))});return false;}
      while(performance.now()-t<9){const q=is.next();if(q.done){arazi=q.value;is='tamam';break;}}return false;}
    return !!dunya();}
  function kareyap(dt,W,H){
    let hz=false;try{hz=hazirla();}catch(e){if(window.console&&hata++<2)console.error('ur29',e);}
    T+=o.efekt?dt:0;const z=cam.z;let a=5;try{a=ayNo();}catch(e){}const kh=a<=1||a===11?1:0;kis+=(kh-kis)*Math.min(1,dt*2);if(Math.abs(kh-kis)<.01)kis=kh;
    const u=zSh.uniforms;u.uYk=yum(5,16,z);u.uKis=kis;u.uT=sade?0:T;SH.forEach((s,i)=>{s.uniforms.uT=sade>1?0:T;s.uniforms.uAl=[yum(9,14,z),yum(8,12.5,z),yum(17,23,z)][i];s.uniforms.uKis=kis;});koyK.alpha=yum(19,24,z);
    if(hz){parcalar(W,H);if(oz!==z){oz=z;const s=.42*Math.max(.9,Math.min(1.3,z/28))/z;PR.forEach(p=>p.ad.forEach(t=>t.scale.set(s)));}}
    KL.forEach(k=>{const v=!!k.yer&&k.spr.visible;if(k.et.visible!==v)k.et.visible=v;if(v){k.et.alpha=k.spr.alpha;k.et.scale.set(.5*Math.max(.9,Math.min(1.25,z/28))/z);}});
    /* telefon zorlanırsa önce çözünürlük, sonra otlar ve salınım azalır */
    fT+=app.ticker.elapsedMS;fN++;if(fT>600){const f=fN*1000/fT;fT=fN=0;if(ilk&&f<40&&sade<3&&!document.hidden){if(++yav>5){yav=0;sade++;if(sade!==2&&app.renderer.resolution>1.25){app.renderer.resolution=Math.max(1.25,app.renderer.resolution*.78);app.renderer.resize(W,H);}if(sade===2)incK.visible=false;}}else yav=0;}
    return hz;}
  let yolOn=false;
  /* yakında kesik çizgi yerine toprak yol; çizdiyse true döner */
  function yol(g,z){if(!uret||z<=13){yolOn=false;return false;}if(yolOn)return true;yolOn=true;g.clear();const cp={cap:P.LINE_CAP.ROUND,join:P.LINE_JOIN.ROUND};
    [[.44,0x5a3d1c,.42],[.34,0xd9b87c,.96],[.09,0xa67c43,.5]].forEach(s=>{g.lineStyle({width:s[0],color:s[1],alpha:s[2],...cp});kenar.forEach(k=>{if(k.deniz)return;const p=k.pts;g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);});});return true;}
  son={sifirla};
  return{zemK,incK,nesK,koyK,doku,kare:kareyap,yol,etiket,kaleKur,kaleOl,kaleHazir:()=>!!aTex,sahip(){KL.forEach(kaleBoya);},get hazir(){return !!uret;},durum:()=>({parca:PR.size,sade,is:typeof is==='string'?is:'arazi',kale:KL.length,kis})};}
/* 3 boyutlu haritada bu çizim kurulmaz; savaş alanı, düello yeri ve köy kurma arazi bilgisini yine buradan okur: resim bir kez açılır, azar azar hesaplanır, bırakılır */
let ark=0;function arka(o){if(arazi||ark)return;ark=1;const im=new Image();im.onerror=()=>{ark=0;};im.onload=()=>{try{const c=document.createElement('canvas');c.width=1280;c.height=760;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,1280,760);im.src='';
    const it=URETIM.araziKur(x.getImageData(0,0,1280,760).data,{SU:o.SU,kenar:o.kenar,sehirler:o.sehirler,denizMi:o.denizMi,nehir:o.nehir,yerler:Object.values(YER).filter(Y=>Y.x!==undefined&&!/^(koy|cete|kamp|kyum)$/.test(Y.tur)).map(Y=>({x:Y.x,y:Y.y,r:1.1}))});
    (function adim(){const t=performance.now();while(performance.now()-t<5){const q=it.next();if(q.done){if(!arazi)arazi=q.value;return;}}setTimeout(adim,12);})();}catch(e){ark=0;if(window.console)console.error('ur29 arka',e);}};im.src=window.GL_ZEMIN;}
window.__ur29={kur,konum,dunya,arka,get uret(){return dunya();},get arazi(){return arazi;}};
})();
