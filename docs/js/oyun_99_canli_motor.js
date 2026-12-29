/* CANLI PORTRE motoru — window.CanliPortre. Boydan figürü (por/boy/<ad>.webp) konuşturur: göz kırpar, bakar, mimik yapar, söze göre ağzını oynatır.
   Resme dokunmaz: kıyafet ve gövde çizimdeki gibi kalır, yalnız yüz (ve çok az baş) oynar. Ölçüler oyun_99_canli_veri.js, derinlik por/boy/derin.webp.
   var p=CanliPortre.ac(kutu,{bul:function(ad){return Promise.all([resim,maske])}}); p.goster(ad); p.konus('Hoş geldin.',{yaz:function(t){}}); p.bitir(); p.ifade('kizgin'); p.dur(true); p.kapat();
   Kullanan: oyun_99_canli.js. Hazırlama kaynak/gorsel/canli/. */
(function(W){'use strict';
var VER=W.CANLI_PORTRE_VERI||{},BOS={ki1:0,kd1:0,ki2:0,kd2:0,kx:0,ax:0,a1:0,a2:0,goz:0,kis:0,bx:0,by:0,yan:0,one:0,egik:0};
var IFADE={sakin:{},memnun:{ax:6,a1:-7,a2:-7,kis:3.5,ki1:-2,ki2:-2,kd1:-4,kd2:-4,egik:.025,one:-.02},
 kizgin:{ki1:9,ki2:9,kd1:-3,kd2:-3,kx:5,a1:4,a2:4,ax:-3,goz:.14,kis:2,one:.05},
 supheli:{ki1:-7,kd1:-11,ki2:6,kd2:2,goz:.2,kis:2,bx:3,a2:-3,ax:-1,egik:-.05,yan:-.07},
 uzgun:{ki1:-9,ki2:-9,kd1:4,kd2:4,kx:3,a1:5,a2:5,goz:.24,by:2.5,one:.06,egik:.03}};
/* ---- söze göre yüz ---- */
var DUYGU=[['kizgin',/liar|traitor|treason|shut up|get out|enemy|ambush|how dare|kılıç|cellat|hain|tuzak|sahte|yazmadım|ateş kus|dilini kes|ağzına alma|kurtaramam|düşman|pusu|küser|defol|sus!|alçak|namussuz|geber|yalancı/],
 ['uzgun',/miss you|died|dead|grave|lonely|alone|tired|sorry|weep|özle|ölüm|öldü|mezar|kayb|yalnız|unutama|yaralı|uyuyama|uyku|cevap yazm|yorgun|gitmezsem|kaçıyor|kimse bana|babam da|kalmadı|hiç unutma|istemeden|ağla|yetim|keder|üzgün|hasta/],
 ['memnun',/welcome|friend|thank|glad|pleased|well done|beautiful|güzel|sever|memnun|dost|hoşuma|hoş geldin|rahat|misafir|sofra|iyi bir|anlaş|bereket|elini ver|sözünü tuttu|gözünü (yere|kaçır|kırp)|teşekkür|sağ ol|müjde|bayram|gülü|tebrik/],
 ['supheli',/who sent|why |secret|are you sure|watching|suspicio|kim gönder|neden|belki hak|sanıyor|yoksa|arkamızda|gizli|izliyor|emin|bedel|bedava|istiyorsun|kulağı|kulak|söyler\.|gözüm üst|denedi|sınamak|nereden|kimsin/]],
 ZIT={kizgin:'memnun',memnun:'kizgin',uzgun:'memnun'};
function duygu(p,ana){var s=p.toLocaleLowerCase('tr'),b=DUYGU.filter(function(d){return d[1].test(s)&&ZIT[ana]!==d[0]}).map(function(d){return d[0]});return b.indexOf(ana)>=0||!b.length?ana:b[0]}
function parcala(m,ana){var c=[];(m.match(/[^.!?…]+[.!?…]+["”’']?\s*|[^.!?…]+$/g)||[m]).forEach(function(cum){var p=cum.length>46?cum.match(/[^,:;]+[,:;]?\s*/g):[cum];p.forEach(function(x,i){c.push({y:duygu(x,ana),m:x,soru:/\?["”’']?\s*$/.test(cum),un:/!["”’']?\s*$/.test(cum),bas:i===0})})});return c}
var HARF={a:[.86,0],e:[.56,-.08],'ı':[.32,-.04],i:[.27,-.12],o:[.58,.3],'ö':[.48,.32],u:[.3,.4],'ü':[.26,.42],m:[0,0],b:[0,0],p:[0,0],f:[.08,0],v:[.1,.05],w:[.16,.3],s:[.14,-.08],z:[.14,-.08],'ş':[.18,.2],'ç':[.2,.16],c:[.2,.14],j:[.2,.16],y:[.24,-.08]},
 TEMPO={kizgin:.86,uzgun:1.28,supheli:1.1,memnun:.98,sakin:1.05},SES={kizgin:1.18,uzgun:.8,supheli:.9,memnun:1.06,sakin:1},KHIZ={yavas:1.5,normal:1,hizli:.62,aninda:0},hizAd='normal';
try{var kh=localStorage.getItem('konusma-hizi');if(kh in KHIZ)hizAd=kh}catch(e){}
/* ---- çizim ---- */
var VS='attribute vec2 a_p;attribute float a_z;attribute vec3 a_n;uniform vec4 yer;uniform vec3 bas,fr;uniform float nefes,yur,faz;varying vec2 vP;varying float vI,vY;'+
'mat3 don(vec3 a){float c=cos(a.x),s=sin(a.x);mat3 X=mat3(1.,0.,0.,0.,c,s,0.,-s,c);c=cos(a.y);s=sin(a.y);mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c);c=cos(a.z);s=sin(a.z);return mat3(c,s,0.,-s,c,0.,0.,0.,1.)*Y*X;}'+
'void main(){vP=a_p;vec2 q=(a_p-fr.xy)/fr.z+vec2(478.5,509.);vY=q.y;vec3 p=vec3((q.x-478.5)/960.,-(q.y-509.)/960.,a_z*.9);float sn=sin(faz),w=1.-smoothstep(690.,860.,q.y);'+
'p.y+=nefes*smoothstep(740.,960.,q.y)*.0022;p.x+=yur*smoothstep(1250.,1960.,q.y)*sin(faz-.9)*.02;'+
'mat3 T=don(vec3(0.,yur*sn*.026,yur*cos(faz)*.002));vec3 o=vec3(0.,-.92,0.);p=T*(p-o)+o;vec3 k=vec3(0.,-.287,-.12);vec3 a=bas*w+bas*.03*(1.-w)-vec3(0.,yur*sn*.026,0.)*w;mat3 M=don(a);p=M*(p-k)+k;'+
'vec3 L=normalize(vec3(.8,.45,.6));vI=dot(M*(T*a_n),L)-dot(a_n,L);p.x+=yur*sn*.003;p.y+=yur*(cos(faz*2.)*.5+.5)*.005;'+
'gl_Position=vec4(p.x*yer.x+yer.z,p.y*yer.y+yer.w,-p.z*.1,1.-p.z*.34);gl_Position.xy=vec2(p.x*yer.x,p.y*yer.y)+vec2(yer.z,yer.w)*gl_Position.w;}';
var FS='precision highp float;uniform sampler2D t,h;uniform vec4 kas,agz,goz,l1,l2,r1,r2,m1,b1,b2;uniform vec4 b3;uniform vec3 m2,fr,gl,ia,ib;uniform vec2 ses,k0,k1,k2,k3,yon,ayar,ab,boy;uniform float kx,an,oz,vMask,yolu,uz,dd;varying vec2 vP;varying float vI,vY;'+
'float g(vec2 d,vec2 s){d/=s;return exp(-dot(d,d));}'+
'vec3 T(vec2 p,float b){return texture2D(t,p/boy,b).rgb;}'+
'float M(vec2 p){return texture2D(h,vec2(clamp(p.x/boy.x,.002,.998),clamp(p.y/boy.y,.002,.996)*vMask)).r;}'+
'float prof(float q){float a=mix(120.,425.,smoothstep(740.,900.,q));return a+45.*smoothstep(880.,1060.,q)+34.*smoothstep(1040.,1420.,q);}'+
'vec2 lp=vec2(0.);float lw=0.,lv=0.;'+
'vec2 kapak(vec2 p,vec4 A,vec4 B){float u=(p.x-A.x)/A.y;float a=max(0.,1.-u*u);if(a<=0.)return p;float ky=B.x+B.y*u,U=ky-B.z*pow(a,.75),D=ky+B.w*pow(a,.7),C=U-clamp(B.z*.9,6.,13.)*pow(a,.45),hh=clamp(B.z*.37,2.6,5.)*a,b=goz.x,e=mix(U,D+1.,b);if(p.y<=C||p.y>D+2.)return p;'+
'if(p.y<e){float cl=smoothstep(.12,.7,b),v=(p.y-C)/max(.01,e-C);lp=vec2(p.x,ky+B.w+20.+(p.y-C)*.5);lw=cl*smoothstep(0.,.6,v)*.85*(1.-smoothstep(e-hh-1.5,e-hh+1.5,p.y))*smoothstep(0.,.55,a);lv=v;if(p.y>e-hh)p.y=U-(e-p.y);else p.y=C+(p.y-C)*(U-hh-C)/max(.01,e-hh-C);return p;}'+
'return p-goz.zw*g(p-A.zw,vec2(20.,17.));}'+
'vec2 geri(vec2 q,vec2 q0,vec2 p){vec2 d=(q-q0)*fr.z;float c=cos(an),s=sin(an);return p+vec2(d.x*c-d.y*s,d.x*s+d.y*c);}'+
/* resim: kenarda içeri doğru örnekle, altta ve yanda gövdeyi uzat */
'vec3 govde(float yn,float z,float wr,float cr,float ry,float wS,float cS,float S,float dy){vec2 q=vec2(cr+yn*z*wr,ry);vec3 dz=vec3(0.);for(int i=0;i<7;i++)dz+=T(vec2(mix(q.x,cS+yn*z*wS,.8),S-5.-float(i)*9.),1.6);dz/=7.;vec3 tq=T(q,0.);return mix(tq,dz+(tq-T(q,3.6))*mix(.6,.22,smoothstep(80.,330.,dy)),smoothstep(0.,95.,dy));}'+
'vec4 renk(vec2 p){float S=b1.x,wS=(b1.z-b1.y)*.5,cS=(b1.z+b1.y)*.5,wU=(b2.y-b2.x)*.5,X0=b2.z,X1=boy.x-b2.z;'+
'float qy=509.+(p.y-fr.y)/fr.z,qS=509.+(S-fr.y)/fr.z,kf=wS/(prof(qS)*fr.z);float kr=b1.w>.5?max(kf,1.):clamp(kf,.7,1.35);float hw=prof(qy)*fr.z*mix(kr,1.,.55*smoothstep(0.,450.,qy-qS));'+
'float u=(p.x-cS)/hw,au=abs(u),ba=1.-smoothstep(1.-6./hw,1.,au);vec3 c;float a;vec2 s=p;'+
'if(p.x<X0)s.x=2.*X0-p.x;if(p.x>X1)s.x=2.*X1-p.x;s.x=clamp(s.x,X0,X1);vec2 e=vec2(5.,0.);float m=M(s);vec2 gr=vec2(M(s+e.xy)-M(s-e.xy),M(s+e.yx)-M(s-e.yx));vec2 ic=s+gr/max(length(gr),.02)*7.*(1.-m);ic.x=clamp(ic.x,X0,X1);vec3 yu=T(ic,1.4);c=T(ic,0.);a=m;if(p.y<2.)a=0.;if(b3.w>8.){float tx=(p.x-b3.z)/(b3.w*.5);if(abs(tx)<1.5)a*=smoothstep(-2.,5.,p.y-b3.w*.17*tx*tx);}'+
'if(uz<.5){if(p.x<X0||p.x>X1)return vec4(c,0.);float k=(p.x-cS)/max(wS,1.);a*=1.*1.;return vec4(c,a);}'+
'if(p.x<X0||p.x>X1){float mk=M(vec2(p.x<X0?X0+3.:X1-3.,p.y)),ds=p.x<X0?X0-p.x:p.x-X1,iz=max(0.,p.y-(p.x<X0?b3.x:b3.y));iz=iz*.62/(1.+iz*.0022);a=smoothstep(.5,.86,mk)*ba*(1.-smoothstep(iz-5.,iz,ds));}'+
'float t1=smoothstep(S-34.,S-2.,p.y);if(t1>0.){float dy=max(0.,p.y-S),n=84.,r=mod(dy,2.*n);r=r<n?r:2.*n-r;float ry=S-6.-r,wr=mix(wS,wU,clamp(r/110.,0.,1.)),cr=mix(cS,(b2.x+b2.y)*.5,clamp(r/110.,0.,1.)),G=max(hw/wr,.6),zb=au*G;zb=zb<.5?zb:.5+(zb-.5)*(.43/max(.43,G-.5));float z=abs(p.x-cS)/wS;z=z>.95?max(.5,1.9-z):z;z=mix(z,min(zb,.93),smoothstep(10.,260.,dy));float sg=sign(u);vec3 d=govde(sg,z,wr,cr,ry,wS,cS,S,dy);if(b2.w!=0.&&sg!=b2.w)d=mix(d,govde(b2.w,z,wr,cr,ry,wS,cS,S,dy),smoothstep(6.,70.,dy));float f=smoothstep(0.,160.,dy);d*=1.-f*.5*exp(-pow((au-.67)/.045,2.))*smoothstep(1080.,1380.,qy);d*=1.-f*.4*smoothstep(.78,1.,au);d*=1.+f*.05*sin(u*21.+sin(qy*.011)*1.6);'+
'c=mix(c,d,t1);a=mix(a,min(ba,p.x<X0||p.x>X1?1.-smoothstep((p.y-(p.x<X0?b3.x:b3.y))*.62-5.,(p.y-(p.x<X0?b3.x:b3.y))*.62,p.x<X0?X0-p.x:p.x-X1):1.),t1);}return vec4(c,a);}'+
'void main(){vec2 p=vP;float c0=cos(an),s0=sin(an);vec2 d0=(p-fr.xy)/fr.z;vec2 q=vec2(d0.x*c0+d0.y*s0,-d0.x*s0+d0.y*c0)+vec2(478.5,509.),q0=q;vec3 ic=vec3(0.);float im=0.;'+
'if(q.y<900.){float ky=(l2.x+r2.x)*.5;float us=1.-smoothstep(ky-35.,ky-15.,q.y);vec2 S=vec2(34.,30.),S2=vec2(36.,30.);'+
'q-=us*(vec2(kx,kas.x)*g(q-k0,S)+vec2(0.,kas.y)*g(q-k1,S2)+vec2(-kx,kas.z)*g(q-k2,S)+vec2(0.,kas.w)*g(q-k3,S2));'+
'q.y+=smoothstep(ky,ky+10.,q.y)*goz.y*(g(q-vec2(l1.x,l2.x+12.),vec2(40.,14.))+g(q-vec2(r1.x,r2.x+12.),vec2(38.,14.)));'+
'if(ayar.y<.5)q=kapak(q,l1,l2);q=kapak(q,r1,r2);'+
'if(m2.z>0.){float X=m1.x,w=m1.y;vec2 s1=vec2(44.,34.)*clamp(w/59.,.7,1.2);q-=vec2(-agz.x,agz.y)*g(q-vec2(X-w-4.,m1.z-m2.x),s1)+vec2(agz.x,agz.z)*g(q-vec2(X+w+4.,m1.z+m2.x),s1);'+
'float dar=ses.y*g(q-vec2(X,m1.w),vec2(90.,46.));q.x=X+(q.x-X)*(1.+dar);float u=(q.x-X)/w,uo=u/mix(.97,.78,smoothstep(.1,1.,ses.x)),a=max(0.,1.-uo*uo),pr=pow(a,.85),O=31.*clamp(w/59.,.82,1.08)*ses.x,o=O*pr,kk=clamp(o/4.,0.,1.);'+
'float uc=clamp(u,-1.2,1.2),yc=m1.z+(m1.w-m1.z)*(1.-uc*uc)+m2.x*uc,yu=yc-.27*o,yl=yc+.73*o,bu=m2.y+4.,ce=m2.z-22.;'+
'if(q.y>bu&&q.y<yu)q.y+=(.27*o-1.5*kk)*smoothstep(bu,yc,q.y);'+
'else if(q.y>=yl){float gen=exp(-pow((q.x-X)/88.,2.)),d=.73*O*mix(pr,gen,smoothstep(yc+4.,yc+44.,q.y))*(1.-smoothstep(ce,ce+76.,q.y));q.y=q.y-d+2.5*kk*(1.-smoothstep(yl,yl+16.,q.y));}'+
'else if(o>.3&&q.y>=yu){float v=(q.y-yu)/max(o,.01),y=q.y-yu;ic=mix(vec3(.13,.045,.04),vec3(.44,.17,.15),smoothstep(.35,1.,v)*(1.-uo*uo));float dh=min(8.,o*.42)*(1.-.4*uo*uo),dis=smoothstep(5.,15.,o)*smoothstep(0.,1.8,y)*(1.-smoothstep(dh-1.6,dh+1.4,y))*(1.-smoothstep(.3,.78,abs(uo)));ic=mix(ic,vec3(.70,.61,.52)*(.5+.5*smoothstep(0.,4.5,y))*(1.-.5*uo*uo),dis*.88*dd);im=smoothstep(0.,2.4,y)*smoothstep(0.,2.4,yl-q.y)*smoothstep(.3,3.,o);q.y=q.y<mix(yu,yl,.5)?yc-1.:yc+1.5;}}}'+
'vec2 P=geri(q,q0,p);vec4 c;if(oz>.5)c=texture2D(t,vec2((P.x+182.)/1320.,(P.y+16.)/1976.),.6*smoothstep(790.,900.,vY));else c=renk(P);'+
'if(lw>0.){vec2 L=geri(lp,q0,p);vec3 k=oz>.5?texture2D(t,vec2((L.x+182.)/1320.,(L.y+16.)/1976.)).rgb:T(L,1.);c.rgb=mix(c.rgb,k*vec3(1.,.95,.9)*mix(.72,.88,sin(lv*3.14159)),lw);}'+
/* ağız içi, resmin kendi ışığına uysun */
'if(im>0.){float ls=oz>.5?1.:clamp(dot(T(geri(vec2(m1.x,m1.w+46.),q0,p),4.),vec3(.4))/.42,.55,1.1);c.rgb=mix(c.rgb,ic*ls,im);}'+
'float s=yolu*6.2832-vP.y*.0011-vP.x*.0016,g1=mix(1.,smoothstep(-.35,.45,sin(s)),ayar.x),yn=smoothstep(-330.,400.,dot(q0-vec2(478.,760.),yon));c.rgb*=(1.+.5*vI)*mix(gl,mix(ia,ib,yn),g1);'+
'c.a*=1.-smoothstep(ab.x,ab.y,vY);if(c.a<.01)discard;gl_FragColor=vec4(c.rgb*c.a,c.a);}';
var desteksiz=false;
function resim(u){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){no(new Error('yüklenmedi: '+u))};i.src=u})}
function ac(kutu,o){o=o||{};var kok=o.kok||'por/',cv=document.createElement('canvas'),gl=!desteksiz&&cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl){desteksiz=true;return{destek:false,goster:function(){return Promise.reject(new Error('WebGL2 yok'))},konus:yazdir,ifade:bos,mizac:bos,bitir:bos,yuru:bos,isik:bos,olcek:bos,dur:bos,kapat:bos}}
 cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none';cv.setAttribute('aria-hidden','true');if(getComputedStyle(kutu).position==='static')kutu.style.position='relative';kutu.appendChild(cv);
 var pr=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error('canlı portre',gl.getShaderInfoLog(s));gl.attachShader(pr,s)});gl.linkProgram(pr);gl.useProgram(pr);
 var U={},n=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(pr,i);U[a.name]=gl.getUniformLocation(pr,a.name)}
 function u(k){var l=U[k],v=[].slice.call(arguments,1);if(l)gl['uniform'+v.length+'f'].apply(gl,[l].concat(v))}
 gl.uniform1i(U.t,0);gl.uniform1i(U.h,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 var S={v:null,ad:null},depo=[],istek=0,oran=Math.min(W.devicePixelRatio||1,o.oran||2.5),hedef=kop(BOS),su=kop(BOS),ifadeAd='sakin',konus=0,yuvar=0,kO=0,kY=0,kirp=0,kirpZ=2,bak=[0,0],bakH=[0,0],bakZ=1,vurgu=0,soru=0,soruS=0,ses=1,yH=0,yG=0,faz=0,yolu=0,is=null,kapali=false,durdu=false,uzat=o.uzat?1:0,son=0,ort=1/60,T=0,yav=0,
  IS={golge:[1,1,1],a:[1,1,1],b:[1,1,1],yon:[1,0],dalga:0,titre:0},olcek=o.olcek||1,gozY=o.gozY||.315,altY=o.alt||[.8,.875],GUC=1.28,mz={},mzT=1; /* mz: kişinin mizacı, sakin yüzü ve söz aralarını belirler; mzT: konuşma temposu */
 function kop(x){var y={};for(var k in x)y[k]=x[k];return y}
 function doku(b,im,mip){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+b);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return x}
 function oku(im,x,y,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var k=c.getContext('2d',{willReadFrequently:true});k.drawImage(im,-x,-y);return k.getImageData(0,0,w,h).data}
 function yukle(ad){var v=VER[ad];if(!v)return Promise.reject(new Error('ölçü yok: '+ad));var e=depo.filter(function(d){return d.ad===ad})[0];if(e)return Promise.resolve(e);
  var oz=v[8]&16?1:0;return(o.bul?o.bul(ad):Promise.all([resim(kok+(oz?'canli/'+ad+'_t.webp':ad+'.jpg')),resim(kok+'canli/'+ad+(oz?'_d.png':'.webp'))])).then(function(r){if(kapali)throw new Error('kapalı');var im=r[0],hr=r[1],w=oz?480:im.width,h=oz?560:im.height,d={ad:ad,v:v,oz:oz,bw:w*2,bh:h*2,vm:oz?1:h/hr.height};
   d.t=doku(0,im,true);d.h=doku(1,oz?im:hr,false);ag(d,hr,h);depo.push(d);if(depo.length>4){var x=depo.shift();if(x===S.v)depo.push(x);else{gl.deleteTexture(x.t);gl.deleteTexture(x.h);gl.deleteBuffer(x.b);gl.deleteBuffer(x.i)}}return d})}
 /* derinlikten yüzey */
 function ag(d,hr,h){var v=d.v,r=v[2],ex=v[0],ey=v[1],b=v[7],NX=150,NY=170,x0=ex-1000*r,x1=ex+1000*r,y0=Math.min(-10,ey-540*r),y1=ey+2050*r,z=new Float32Array(NX*NY),a,gw,gh;
  if(d.oz){gw=hr.width;gh=hr.height;a=oku(hr,0,0,gw,gh);x0=-182;x1=1138;y0=-16;y1=1960}else{gw=120;gh=140;a=oku(hr,0,h,gw,gh);var A=new Float32Array(gw*gh),B;for(var i=0;i<gw*gh;i++)A[i]=a[i*4];for(var t=0;t<2;t++){B=A.slice();for(var y=1;y<gh-1;y++)for(var x=1;x<gw-1;x++){i=y*gw+x;A[i]=(B[i]*4+(B[i-1]+B[i+1]+B[i-gw]+B[i+gw])*2+B[i-gw-1]+B[i-gw+1]+B[i+gw-1]+B[i+gw+1])/16}}a=A}
  function al(X,Y){X=Math.max(0,Math.min(gw-1.001,X));Y=Math.max(0,Math.min(gh-1.001,Y));var i=X|0,j=Y|0,p=X-i,q=Y-j,g=d.oz?function(k){return(a[k*4]*256+a[k*4+1])/32767.5-1}:function(k){return a[k]/255*.7-.45},k=j*gw+i;return(g(k)*(1-p)+g(k+1)*p)*(1-q)+(g(k+gw)*(1-p)+g(k+gw+1)*p)*q}
  var P=new Float32Array(NX*NY*6),I=new Uint16Array((NX-1)*(NY-1)*6),n=0;
  for(var j=0;j<NY;j++)for(i=0;i<NX;i++){var X=x0+(x1-x0)*i/(NX-1),Y=y0+(y1-y0)*j/(NY-1),k=j*NX+i,q;if(d.oz)q=al((X+182)/1320*gw-.5,(Y+16)/1976*gh-.5);else{var L=b[5]+2,xx=Math.max(L,Math.min(d.bw-L,X)),yy=Math.max(4,Math.min(b[0]-6,Y));if(Y>b[0]){var c=(b[1]+b[2])/2,ww=(b[2]-b[1])/2;xx=c+Math.max(-.9,Math.min(.9,(X-c)/(ww*(1+.12*Math.min(1,(Y-b[0])/300)))))*ww}q=al(xx/d.bw*gw-.5,yy/d.bh*gh-.5)-Math.abs(X-xx)*.0005*(Y>b[0]?1:.6)}
   z[k]=q;P[k*6]=X;P[k*6+1]=Y;P[k*6+2]=q}
  var ux=(x1-x0)/(NX-1)/960/r,uy=(y1-y0)/(NY-1)/960/r;for(j=0;j<NY;j++)for(i=0;i<NX;i++){k=j*NX+i;var gx=(z[j*NX+Math.min(NX-1,i+1)]-z[j*NX+Math.max(0,i-1)])/(2*ux),gy=-(z[Math.min(NY-1,j+1)*NX+i]-z[Math.max(0,j-1)*NX+i])/(2*uy),l=Math.hypot(gx,gy,1);P[k*6+3]=-gx/l;P[k*6+4]=-gy/l;P[k*6+5]=1/l;if(i<NX-1&&j<NY-1){I[n++]=k;I[n++]=k+NX;I[n++]=k+1;I[n++]=k+1;I[n++]=k+NX;I[n++]=k+NX+1}}
  d.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,d.b);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);d.i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,d.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);d.n=n}
 function tak(d){S.v=d;S.ad=d.ad;var v=d.v,b=v[7],g=v[4],k=v[5],a=v[6];gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,d.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,d.h);gl.bindBuffer(gl.ARRAY_BUFFER,d.b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,d.i);
  [['a_p',2,0],['a_z',1,8],['a_n',3,12]].forEach(function(x){var l=gl.getAttribLocation(pr,x[0]);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,x[1],gl.FLOAT,false,24,x[2])}});
  u('fr',v[0],v[1],v[2]);u('an',v[3]);u('l1',g[0],g[1],g[2],g[3]);u('l2',g[4],g[5],g[6],g[7]);u('r1',g[8],g[9],g[10],g[11]);u('r2',g[12],g[13],g[14],g[15]);u('k0',k[0],k[1]);u('k1',k[2],k[3]);u('k2',k[4],k[5]);u('k3',k[6],k[7]);
  u('m1',a[0],a[1],a[2],a[3]);u('m2',a[4],a[5],v[8]&4?-1:a[6]);u('dd',v[8]&128?0:1);var kes=b[1]<=b[5]+6&&b[2]>=d.bw-b[5]-8;u('b1',b[0],b[1],b[2],kes?1:0);u('b2',b[3],b[4],b[5]+2,v[8]&32?-1:v[8]&64?1:0);u('b3',b[8],b[9],b[10],b[7]?0:b[11]);u('boy',d.bw,d.bh);u('oz',d.oz);u('vMask',d.vm);yerles()}
 function yerles(){var w=kutu.clientWidth,h=kutu.clientHeight;if(!w||!h)return;var W_=Math.round(w*oran),H_=Math.round(h*oran);if(cv.width!==W_||cv.height!==H_){cv.width=W_;cv.height=H_}gl.viewport(0,0,W_,H_);if(!S.v)return;
  var v=S.v.v,sy=.746*olcek,oy=1-2*gozY,b=v[7],ust=((v[1]-b[6])/v[2])/960*sy;
  if(b[7]&&!S.v.oz){var t=((v[1]-4)/v[2])/960*sy;if(oy+t<1.01)oy=1.01-t}else if(oy+ust>.97)oy=.97-ust;
  if(!uzat&&!S.v.oz){var al_=oy+((v[1]-b[0])/v[2])/960*sy;if(al_>-.7)oy-=Math.min(.6,al_+.7)}u('uz',uzat||S.v.oz?1:0);
  u('yer',sy*h/w,sy,0,oy);var aq=function(f){return 509+(oy-(1-2*f))/sy*960};u('ab',aq(altY[0]),aq(altY[1]))}
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();if(kapali)return;bitir();var ad=S.ad;kapali=true;if(ro)ro.disconnect();cv.remove();if(o.koptu)o.koptu(ad)});
 /* boyut değişince tuval silinir: aynı karede yeniden çizilir, kişi bir an kaybolmaz */var ro=W.ResizeObserver?new ResizeObserver(function(){yerles();if(S.v&&!kapali)ciz(0);}):null;if(ro)ro.observe(kutu);
 function ciz(dt){if(!S.v)return;var f=1-Math.exp(-dt*5.5),k;for(k in su)su[k]+=((hedef[k]||0)*GUC-su[k])*f;soruS+=(soru-soruS)*f;
  kO+=(konus-kO)*(1-Math.exp(-dt*(konus>kO?19:konus<.02?24:13)));kY+=(yuvar-kY)*(1-Math.exp(-dt*16));vurgu*=Math.exp(-dt*3.2);var b=su.goz;
  kirpZ-=dt;if(kirpZ<0){kirp=.001;kirpZ=1.8+Math.random()*3.6;if(Math.random()<.15)kirpZ=.28}bakZ-=dt;if(bakZ<0){bakH=Math.random()<.62?[0,0]:[(Math.random()-.5)*8,(Math.random()-.4)*2.5];bakZ=1.6+Math.random()*3}
  if(kirp>0){kirp+=dt;var q=kirp/.24;b=Math.max(b,q<.35?q/.35:q<.5?1:Math.max(0,1-(q-.5)/.5));if(q>=1)kirp=0}
  for(var i=0;i<2;i++)bak[i]+=(bakH[i]-bak[i])*(1-Math.exp(-dt*22));yG+=(yH-yG)*(1-Math.exp(-dt*2.2));faz+=dt*4.9*yG;yolu+=dt*.92*yG/3.6;kare(b)}
 function kare(b){var ks=vurgu*3+soruS*5,ko=konus>0||kO>.05?1:0;u('kas',su.ki1-ks,su.kd1-ks-soruS*2,su.ki2-ks,su.kd2-ks);u('kx',su.kx);u('agz',su.ax,su.a1,su.a2,0);u('goz',Math.min(1,b),su.kis,su.bx+bak[0],su.by+bak[1]);u('ses',Math.max(0,kO),kY*1.25);
  u('bas',su.one+Math.sin(T*.6)*.0025+Math.sin(T*2.1)*.005*ko+vurgu*.026+bak[1]*.003,su.yan+Math.sin(T*.37)*.007+Math.sin(T*1.15)*.008*ko+bak[0]*.004,su.egik+soruS*.035+Math.sin(T*.29)*.002);u('nefes',Math.sin(T*1.6));u('yur',yG);u('faz',faz);u('yolu',yolu);
  var al=1+IS.titre*(Math.sin(T*9.7)*.4+Math.sin(T*15.3+1)*.3+Math.sin(T*4.1)*.3);u('gl',IS.golge[0],IS.golge[1],IS.golge[2]);u('ia',IS.a[0]*al,IS.a[1]*al,IS.a[2]*al);u('ib',IS.b[0]*al,IS.b[1]*al,IS.b[2]*al);u('yon',IS.yon[0],IS.yon[1]);u('ayar',IS.dalga,S.v.v[8]&8?1:0);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,S.v.n,gl.UNSIGNED_SHORT,0)}
 function dongu(ms){if(kapali||durdu)return;var g=ms/1000-son;son=ms/1000;ort+=(Math.min(.05,Math.max(.004,g))-ort)*.12;T+=ort;
  if(S.v&&g<.3){yav=g>.024?yav+g:Math.max(0,yav-g*1.5);if(yav>1.6&&oran>1.25){yav=0;oran=Math.max(1.25,oran*.8);yerles()}}akis(ort);ciz(ort);requestAnimationFrame(dongu)}
 if(!o.elle)requestAnimationFrame(dongu);
 /* konuşma */
 function agiz(h){var v=HARF[h.toLocaleLowerCase('tr')];if(v){konus=Math.min(1,(v[0]>.05&&v[0]<.25?Math.max(v[0],konus*.5):v[0])*ses);yuvar=v[1]}else if(/\p{L}/u.test(h)){konus=Math.max(.16*ses,konus*.55);yuvar*=.5}else if(h===' '){konus*=.45;yuvar*=.5}else konus=yuvar=0}
 function ifade(k){ifadeAd=IFADE[k]?k:'sakin';var x=IFADE[ifadeAd],y;for(y in hedef)hedef[y]=(x[y]||0)+(mz[y]||0)*(ifadeAd==='sakin'?1:.35);if(o.ifadeOldu)o.ifadeOldu(ifadeAd)}
 function bitir(){if(!is)return;var i=is;is=null;konus=yuvar=soru=0;i.o.yaz&&i.o.yaz(i.m);ifade(i.p[i.p.length-1].y);i.ok()}
 function akis(dt){if(!is)return;if(!KHIZ[hizAd])return bitir();is.z-=dt/KHIZ[hizAd];while(is&&is.z<=0){var c=is.p[is.n];if(is.i>=c.m.length){if(++is.n>=is.p.length)return bitir();is.i=0;if(is.p[is.n].y!==ifadeAd)ifade(is.p[is.n].y);continue}
   if(is.i===0){ses=SES[c.y]*(c.un?1.12:1);if(c.bas)vurgu=c.un?1.15:.6}soru=c.soru&&is.i>c.m.length*.35?1:0;var h=c.m[is.i++],q=h.toLocaleLowerCase('tr');is.t+=h;is.o.yaz&&is.o.yaz(is.t);agiz(h);if(c.un&&/[aeıioöuü]/.test(q)&&Math.random()<.22)vurgu=Math.max(vurgu,.55);
   is.z+=1.02*mzT*TEMPO[c.y]*(/[.!?…]/.test(h)?.62:/[:,;]/.test(h)?.36:h===' '?.06:HARF[q]&&HARF[q][0]>.25?.118:/[mbp]/.test(q)?.085:.066)}}
 function soyle(m,s){s=s||{};bitir();m=String(m).trim();return new Promise(function(ok){if(!m)return ok();is={m:m,p:parcala(m,s.duygu||'sakin'),n:0,i:0,t:'',z:s.bekle==null?.9:s.bekle,o:s,ok:ok};s.yaz&&s.yaz('');ifade(is.p[0].y);kirp=.001;vurgu=.6})}
 return{destek:true,tuval:cv,dur:function(x){if(durdu===!!x)return;durdu=!!x;if(!durdu&&!kapali&&!o.elle){son=performance.now()/1000;requestAnimationFrame(dongu)}},goster:function(ad){var n=++istek;return yukle(ad).then(function(d){if(n!==istek||kapali)return;su=kop(BOS);kO=kY=0;tak(d);return d})},konus:soyle,bitir:bitir,ifade:ifade,mizac:function(m,t){mz=m||{};mzT=t||1;if(!is)ifade('sakin');for(var i in su)su[i]=(hedef[i]||0)*GUC},yuru:function(a){yH=a?1:0},isik:function(x){for(var k in x)IS[k]=x[k]},olcek:function(a,g){olcek=a||olcek;gozY=g||gozY;yerles()},
  kapat:function(){kapali=true;is=null;if(ro)ro.disconnect();var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();cv.remove()},
  _poz:function(k,a,y,g,bx,ya){ifade(k);for(var i in su)su[i]=(hedef[i]||0)*GUC;kO=konus=a;kY=yuvar=y;kirp=0;kirpZ=bakZ=1e9;bak=[bx||0,0];vurgu=soruS=0;if(ya!=null)su.yan=ya;T=0;yerles();kare(Math.max(su.goz,g||0))}}}
function yazdir(m,s){if(s&&s.yaz)s.yaz(m);return Promise.resolve()}function bos(){}
W.CanliPortre={ac:ac,var_mi:function(a){return!!VER[a]},hiz:function(k){if(k in KHIZ){hizAd=k;try{localStorage.setItem('konusma-hizi',k)}catch(e){}}return hizAd},ifadeler:Object.keys(IFADE)};
})(window);
