/* ================= ADIM 102: YAŞAYAN 3 BOYUTLU HARİTA (window.__h3b) =================
   Ömer, 2 Ocak 2027: Bannerlord gibi harita. Yalnız çizer, kural içermez: yol, sis, çete, kovalama, gece ve dokunuş oyun_29_harita'nındır.
   oyun_29_harita kur() eski sahneyi yine kurar ama basmaz; her karede yerleri buradan okunur (M). Kamera da onundur (cam.x,y,z), burada eğik bakışa çevrilir.
   Uzaklık (d): d>135 yalnız şehirler · daha yakında kaleler, ordular · d<62 köyler. Dünya oyun biriminin iki katıdır.
   Veri: kart/harita3b/{arazi.png,atlas.webp,z_*.webp}; üretimi kaynak/gorsel/harita3b/. three.js duello3b/js'tendir, harita ilk açılınca iner.
   Resim, three.js ya da WebGL olmazsa eski harita çalışır. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||window.__h3b)return;
let T3=null;const W=640,H=380,TW=1600,TH=950,K=TW/W,YOL='kart/harita3b/';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},hyp=Math.hypot;
let seed=7;const sr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
/* ---------- arazi verisi ---------- */
const NT=new Float32Array(65536);{for(let i=0;i<65536;i++)NT[i]=sr()}
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y);let f=x-xi,g=y-yi;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=(yi&255)<<8,b=((yi+1)&255)<<8,c=xi&255,d=(xi+1)&255;
 const p=NT[a+c],q=NT[a+d],r=NT[b+c],s=NT[b+d];return p+(q-p)*f+(r-p+(p-q-r+s)*f)*g}
let SD,MT,DR,RV,HT,NRM;
function build(img){const c=document.createElement('canvas');c.width=TW;c.height=TH*2;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const d=g.getImageData(0,0,TW,TH*2).data,N=TW*TH;
 SD=new Float32Array(N);MT=new Float32Array(N);DR=new Float32Array(N);RV=new Float32Array(N);HT=new Float32Array(N);
 for(let i=0;i<N;i++){SD[i]=(d[i*4]-128)/7/K;MT[i]=d[i*4+1]/255;DR[i]=d[i*4+2]/255;RV[i]=d[(i+N)*4]/255}
 for(let y=0,i=0;y<TH;y++)for(let x=0;x<TW;x++,i++){const wx=x/K,wz=y/K,s=SD[i];let h;
  if(s<=0)h=Math.max(-1.2,s*.25);else{let n=vn(wx*.11,wz*.11)*.55+vn(wx*.27+9,wz*.27)*.3;h=.12+ss(0,5,s)*n*1.1;const m=MT[i];
   if(m>.04){let r=1-Math.abs(vn(wx*.3+40,wz*.3+7)*2-1);r=r*r;let r2=1-Math.abs(vn(wx*.75+3,wz*.75+70)*2-1);h+=m*ss(0,3,s)*(.5+r*1.7+r2*r*.8)}
   h=lerp(h,.1,(1-ss(.1,.75,RV[i]))*.85)}HT[i]=h}
 const o=new Uint8Array(N*4);
 for(let y=0,i=0;y<TH;y++)for(let x=0;x<TW;x++,i++){const l=HT[x?i-1:i],r=HT[x<TW-1?i+1:i],u=HT[y?i-TW:i],b=HT[y<TH-1?i+TW:i];
  const nx=(l-r)*K/2,nz=(u-b)*K/2,q=1/Math.sqrt(nx*nx+nz*nz+1);o[i*4]=128+nx*q*127;o[i*4+1]=128+nz*q*127;o[i*4+2]=clamp(128+SD[i]*K*7,0,255);o[i*4+3]=RV[i]*255}
 NRM=o}
function smp(A,x,z){x=clamp(x*K-.5,0,TW-1.01);z=clamp(z*K-.5,0,TH-1.01);const a=x|0,b=z|0,f=x-a,g=z-b,i=b*TW+a;return (A[i]*(1-f)+A[i+1]*f)*(1-g)+(A[i+TW]*(1-f)+A[i+TW+1]*f)*g}
const hgt=(x,z)=>Math.max(0,smp(HT,x,z));
const VN={tr:'Değirmendere Kavaklı Bağlıca Akpınar Karaağaç Söğütlü Çiftlikköy Taşköprü Elmalı Yenice Kızılca Çayırbaşı Güzelyurt Derbentli Cevizli Sazlıdere Balçık Dutluca Ortaköy Demirciler Pınarbaşı Arpalık Koyunlu Kirazlı',
sf:'Gülabad Serdrud Çemenli Baharistan Dehkan Narbağ Aliabad Sengabad Kerimabad Bağmişe Şahbulak Zerdab',
eu:'Waldau Steinbach Mühlen Neudorf Altkirch Lindau Birken Rosental Eichberg Talheim Grünau Krems',
la:'San Marco Villanova Monteluce Castelbruno Olivar Fuente Real Valdoro Pinar Santa Lucia Campo Verde Riva Alta Torrebianca Rocca Vigna',
fr:'Beaulieu Clairval Montfleur Saint-Rémy Vignolles Chantelle Belmont Roche Bois-Joli Fontaine',
sl:'Zelenka Dubrava Nowa Wola Brzezina Sosnovka Lipnik Kamenka Berezovo Polana Jablonka',
en:'Ashford Millbrook Oakham Wexley Thornby Greenhill Stowe Harwell',
ar:'Ayn Zeytun Beyt Nur Hurmalık Tel Ahmer Vadi Hasan Kasr Yeşil Bir Selam'};
const UV={"dag0":[2,1538,257,212,0.88],"dagk0":[263,1538,257,212,0.88],"dag1":[524,1538,257,212,0.88],"dagk1":[785,1538,257,212,0.88],"dag2":[1046,1538,257,212,0.88],"dagk2":[1307,1538,257,212,0.88],"dag3":[1568,1538,257,212,0.88],"dagk3":[2,1754,257,212,0.88],"dag4":[263,1754,257,212,0.88],"dagk4":[524,1754,257,212,0.88],"dagc0":[785,1754,257,212,0.88],"dagc1":[1046,1754,257,212,0.88],"dagc2":[1307,1754,257,212,0.88],"kavak0":[1568,1754,68,163,0.94],"kavak1":[1640,1754,68,163,0.94],"kavak2":[1712,1754,68,163,0.94],"cam0":[1784,1754,97,153,0.93],"cam1":[1885,1754,97,153,0.93],"cam2":[2,1970,97,153,0.93],"cam3":[103,1970,97,153,0.93],"cam4":[204,1970,97,153,0.93],"servi0":[305,1970,52,152,0.94],"servi1":[361,1970,52,152,0.94],"servi2":[417,1970,52,152,0.94],"hus0":[473,1970,90,146,0.93],"hus1":[567,1970,90,146,0.93],"hus2":[661,1970,90,146,0.93],"mese0":[755,1970,126,135,0.92],"mese1":[885,1970,126,135,0.92],"mese2":[1015,1970,126,135,0.92],"mese3":[1145,1970,126,135,0.92],"mese4":[1275,1970,126,135,0.92],"palm0":[1405,1970,107,135,0.93],"palm1":[1516,1970,107,135,0.93],"palm2":[1627,1970,107,135,0.93],"tepe0":[1738,1970,224,117,0.72],"tepec0":[2,2127,224,117,0.72],"tepe1":[230,2127,224,117,0.72],"tepec1":[458,2127,224,117,0.72],"tepe2":[686,2127,224,117,0.72],"tepec2":[914,2127,224,117,0.72],"zeytin0":[1142,2127,107,97,0.9],"zeytin1":[1253,2127,107,97,0.9],"zeytin2":[1364,2127,107,97,0.9],"kaya0":[1475,2127,87,58,0.8],"kayac0":[1566,2127,87,58,0.8],"kaya1":[1657,2127,87,58,0.8],"kayac1":[1748,2127,87,58,0.8],"kaya2":[1839,2127,87,58,0.8],"kayac2":[1930,2127,87,58,0.8],"cali0":[2,2248,62,48,0.85],"cali1":[68,2248,62,48,0.85],"cali2":[134,2248,62,48,0.85],"evk0":[2,2300,168,162,0.72],"evk1":[174,2300,168,162,0.72],"evk2":[346,2300,168,162,0.72],"eva0":[518,2300,168,162,0.72],"eva1":[690,2300,168,162,0.72],"eva2":[862,2300,168,162,0.72],"evb0":[1034,2300,168,162,0.72],"evb1":[1206,2300,168,162,0.72],"evb2":[2,2466,168,162,0.72],"evc0":[174,2466,168,162,0.72],"evc1":[346,2466,168,162,0.72],"evc2":[518,2466,168,162,0.72],"cami":[690,2466,168,196,0.78],"mescit":[862,2466,168,179,0.76],"kilise":[1034,2466,168,196,0.8],"kiliseo":[1206,2466,168,196,0.78],"degirmen":[2,2666,168,196,0.76],"hisar_i":[174,2666,263,218,0.62],"hisar_k":[441,2666,263,218,0.62],"hisar_v":[708,2666,263,218,0.62],"hisar_o":[975,2666,263,218,0.62],"hisar_c":[2,2888,263,218,0.62],"derbent_i":[269,2888,168,196,0.74],"derbent_k":[441,2888,168,196,0.74],"derbent_v":[613,2888,168,196,0.74],"derbent_o":[785,2888,168,196,0.74],"derbent_c":[957,2888,168,196,0.74],"konak_i":[1129,2888,240,168,0.64],"konak_k":[2,3110,240,168,0.64],"konak_v":[246,3110,240,168,0.64],"konak_o":[490,3110,240,168,0.64],"konak_c":[734,3110,240,168,0.64],"kamp":[1506,2300,330,311,0.62],"hkale":[1506,2616,330,258,0.6],"g00":[1506,2880,104,104,0.62],"g01":[1613,2880,104,104,0.62],"g02":[1720,2880,104,104,0.62],"g03":[1827,2880,104,104,0.62],"g04":[1934,2880,104,104,0.62],"g10":[1506,2987,104,104,0.62],"g11":[1613,2987,104,104,0.62],"g12":[1720,2987,104,104,0.62],"g13":[1827,2987,104,104,0.62],"g14":[1934,2987,104,104,0.62],"g20":[1506,3094,104,104,0.62],"g21":[1613,3094,104,104,0.62],"g22":[1720,3094,104,104,0.62],"g23":[1827,3094,104,104,0.62],"g24":[1934,3094,104,104,0.62],"yikik":[1846,2300,200,163,0.6],"s_i":[0,3284,404,388,0.6],"s_o":[408,3284,404,388,0.6],"s_v":[816,3284,404,388,0.6],"s_k":[1224,3284,404,388,0.6],"s_kk":[1632,3284,404,322,0.6],"kv0":[0,3676,220,154,0.93],"at0":[0,3834,170,182,0.9],"kv1":[224,3676,220,154,0.93],"at1":[174,3834,170,182,0.9],"kv2":[448,3676,220,154,0.93],"at2":[348,3834,170,182,0.9],"kv3":[672,3676,220,154,0.93],"at3":[522,3834,170,182,0.9],"kv4":[896,3676,220,154,0.93],"at4":[696,3834,170,182,0.9],"kv5":[1120,3676,220,154,0.93],"at5":[870,3834,170,182,0.9],"kv6":[1344,3676,220,154,0.93],"at6":[1044,3834,170,182,0.9],"kv7":[1568,3676,220,154,0.93],"at7":[1218,3834,170,182,0.9],"kv8":[1792,3676,220,154,0.93],"at8":[1392,3834,170,182,0.9],"ak0":[0,385,118,126,0.9],"ak1":[122,385,118,126,0.9],"ak2":[244,385,118,126,0.9],"ak3":[366,385,118,126,0.9],"ak4":[488,385,118,126,0.9],"ak5":[610,385,118,126,0.9],"ak6":[732,385,118,126,0.9],"ak7":[854,385,118,126,0.9],"ak8":[976,385,118,126,0.9],"g30":[0,900,106,106,0.62],"g31":[107,900,106,106,0.62],"g32":[214,900,106,106,0.62],"g33":[321,900,106,106,0.62],"g34":[428,900,106,106,0.62],"g40":[535,900,106,106,0.62],"g41":[642,900,106,106,0.62],"g42":[749,900,106,106,0.62],"g43":[856,900,106,106,0.62],"g44":[963,900,106,106,0.62],"g50":[1070,900,106,106,0.62],"g51":[1177,900,106,106,0.62],"g52":[1284,900,106,106,0.62],"g53":[1391,900,106,106,0.62],"g54":[1498,900,106,106,0.62],"g60":[1605,900,106,106,0.62],"g61":[1712,900,106,106,0.62],"g62":[1819,900,106,106,0.62],"g63":[1926,900,106,106,0.62],"g64":[0,1412,106,106,0.62],"g70":[107,1412,106,106,0.62],"g71":[214,1412,106,106,0.62],"g72":[321,1412,106,106,0.62],"g73":[428,1412,106,106,0.62],"g74":[535,1412,106,106,0.62],"g80":[642,1412,106,106,0.62],"g81":[749,1412,106,106,0.62],"g82":[856,1412,106,106,0.62],"g83":[963,1412,106,106,0.62],"g84":[1070,1412,106,106,0.62],"g90":[1177,1412,106,106,0.62],"g91":[1284,1412,106,106,0.62],"g92":[1391,1412,106,106,0.62],"g93":[1498,1412,106,106,0.62],"g94":[1605,1412,106,106,0.62],"y_harabe":[1110,388,112,76,0.7],"y_maden":[1256,388,120,80,0.72],"y_oba":[1402,388,120,101,0.72],"y_kacak":[1548,388,123,81,0.72],"y_pusu":[1694,388,84,120,0.8],"unlem":[1850,390,90,90,0.5],"h0":[1572,3834,54,133,0.95],"h1":[1630,3834,54,143,0.95],"h2":[1688,3834,54,128,0.95],"h3":[1746,3834,54,145,0.95],"h4":[1804,3834,54,148,0.95],"f00":[0,4002,72,92,0.13],"f10":[304,4002,72,92,0.98],"f01":[76,4002,72,92,0.13],"f11":[380,4002,72,92,0.98],"f02":[152,4002,72,92,0.13],"f12":[456,4002,72,92,0.98],"f03":[228,4002,72,92,0.13],"f13":[532,4002,72,92,0.98],"isik":[612,4002,92,92,0.5],"golge":[708,4002,92,92,0.5],"tarla0":[804,4002,160,92,0.5],"tarla1":[968,4002,160,92,0.5],"tarla2":[1132,4002,160,92,0.5],"tarla3":[1296,4002,160,92,0.5]};
const VS=`varying vec2 vU;varying float vH;varying vec3 vP;void main(){vU=uv;vH=position.y;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec2 vU;varying float vH;varying vec3 vP;uniform sampler2D uT,uD,uF,uR,uS,g0,g1,g2,g3;uniform float uTime,uFar,uNight,uDist,uV,uK;
uniform sampler2D uZ;float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uZ,(i+f+.5)/256.).r;}
vec3 tl(sampler2D s,vec2 w,float m){vec3 a=texture2D(s,w/7.5).rgb,b=texture2D(s,vec2(w.y*.61+w.x*.79,w.y*.79-w.x*.61)/13.+.37).rgb;return mix(a,b,m);}
void main(){vec2 w=vP.xz;vec4 t=texture2D(uT,vU);float near=1.-smoothstep(60.,200.,uDist);
float d1=n(w*1.7),d2=n(w*5.3+7.),d3=n(w*.35),d4=n(w*.11+4.);
float sd=(t.b*255.-128.)/17.5+(d1-.5)*.2*near+(d2-.5)*.08*near;
vec3 N=normalize(vec3((t.r-.502)*2.,.62,(t.g-.502)*2.));vec3 L=normalize(vec3(-.62,.62,-.42));float li=clamp(dot(N,L),0.,1.);
float dry=clamp(texture2D(uD,vU).r+(d3-.5)*.28,0.,1.),m=smoothstep(.3,.75,d3*.7+d1*.3);
vec3 cim=tl(g0,w,m);cim*=mix(vec3(.84,.93,.82),vec3(1.14,1.08,.92),d4);
float fo2=smoothstep(.5,.62,n(w*.16+20.)+(d1-.5)*.2);cim=mix(cim,cim*vec3(.62,.76,.58),fo2*.7*(1.-.5*near));
vec3 kum=tl(g1,w,m)*mix(vec3(1.02,.97,.92),vec3(.95,.9,.82),d4);
vec3 kay=tl(g2,w,m)*vec3(1.1,1.08,1.05);
float dd=dry+(dot(kum,vec3(.33))-.62)*.35;vec3 g=mix(cim,kum,smoothstep(.34,.62,dd));
g=mix(g,mix(kay,kay*vec3(1.16,.98,.78),dry),smoothstep(.75,1.7,vH+(d1-.5)*.6)*.85);
g*=.66+li*.56;
vec4 yo=texture2D(uR,vU);float rd=max(yo.r,(yo.g-.16)*uV)+(d2-.5)*.1*near;float rt=mix(.68,.34,smoothstep(40.,260.,uDist));float ra=(1.-smoothstep(170.,330.,uDist)*.75)*step(0.,sd-.25);
vec3 yol=mix(vec3(.74,.60,.40),vec3(.64,.50,.32),d2);g=mix(g,g*.55,smoothstep(rt-.2,rt-.02,rd)*ra*.75);g=mix(g,yol*(.8+li*.3),smoothstep(rt,rt+.1,rd)*ra);
g=mix(g,vec3(.90,.79,.56)*(.72+li*.4),smoothstep(.62,.2,sd+(d1-.5)*.25)*.92);
float kr=uK*smoothstep(.15,.55,(1.-dry)*smoothstep(330.,90.,w.y)+(d3-.5)*.35+(d1-.5)*.12);g=mix(g,vec3(.90,.93,.97)*(.72+li*.36),kr*.86);
float rw=mix(.17,.34,smoothstep(60.,300.,uDist)),rq=t.a+(d1-.5)*.07*near;
g=mix(g,vec3(.25,.19,.11),(1.-smoothstep(rw,rw+.1,rq))*.75);g=mix(g,mix(vec3(.19,.43,.50),vec3(.30,.57,.62),n(w*vec2(2.,4.)+uTime*.3)*near),1.-smoothstep(rw*.72,rw*.86,rq));
vec4 te=texture2D(uF,vU+(vec2(n(w*.22),n(w*.22+50.))-.5)*vec2(.0095,.0155)+(vec2(d1,n(w*1.7+30.))-.5)*vec2(.003,.005));
float bd=smoothstep(.5,.95,te.a)*step(.05,te.a);g=mix(g,te.rgb*(.5+li*.6),uFar*(te.a>.05?.2:0.)+bd*(.12+.45*uFar));
float dp=clamp(-sd/6.,0.,1.);vec2 sw=w+vec2(uTime*.12,uTime*.05)+vec2(sin(w.y*1.3+uTime*.6),cos(w.x*1.1+uTime*.5))*.12;
vec3 su=tl(g3,sw,.4);float sl=dot(su,vec3(.33));vec3 s=mix(vec3(.33,.62,.62),vec3(.13,.36,.45),smoothstep(0.,.9,dp));s=mix(s,vec3(.10,.28,.38),smoothstep(.3,1.,n(w*.035)+dp*.3-.2)*.8);s*=.72+sl*.85*mix(.5,1.,near)+.14*(1.-near);
float a1=fract(-sd*.95-uTime*.11+n(w*.8)*.35),fo=smoothstep(.09,.0,abs(a1-.5))*smoothstep(1.9,.25,-sd)*step(.08,-sd)*smoothstep(.3,.6,n(w*1.4+uTime*.1));
s=mix(s,vec3(.90,.95,.91),fo*.6*near);s=mix(s,vec3(.88,.94,.9),smoothstep(.2,.06,-sd)*.65);
float wv=n(sw*vec2(1.2,5.));s+=near*smoothstep(.76,.86,wv)*.09;
vec3 c=mix(s,g,smoothstep(-.03,.03,sd));c=mix(c,vec3(.17,.12,.07),smoothstep(mix(.07,.16,1.-near),.0,abs(sd))*.72);
float cl=smoothstep(.54,.8,n(w*.045+vec2(uTime*.05,uTime*.015))*.7+n(w*.13+vec2(uTime*.06,0.))*.3);c*=1.-cl*.22;
c=mix(c,c*vec3(.46,.54,.86)+vec3(.0,.012,.04),uNight*.72);
float sf=texture2D(uS,vU+(vec2(n(w*.3),n(w*.3+40.))-.5)*.006).r;vec3 sc=vec3(.135,.15,.245)*(1.+.5*(n(w*.07+uTime*.03)-.5)+.25*(n(w*.24-uTime*.05)-.5));sc=mix(sc*1.22,sc*.8,smoothstep(-.03,.03,-sd));sc+=vec3(.16,.16,.2)*smoothstep(mix(.09,.3,uFar),.0,abs(sd));c=mix(c,sc,clamp(sf*1.04,0.,1.));vec2 e=min(vU,1.-vU);c=mix(vec3(.05,.13,.18),c,smoothstep(0.,.02,min(e.x*1.6,e.y)));
gl_FragColor=vec4(c,1.);}`;
const SP=7000,ATW=2048,ATH=4096;let sg,sP,sS,sU,sC,smat,sn=0;
const SVS=`attribute vec3 iP;attribute vec4 iS;attribute vec4 iU;attribute vec4 iC;varying vec2 vU;varying vec4 vC;uniform float uN;
void main(){vec2 q=position.xy;vU=vec2(mix(iU.x,iU.z,iS.w>0.?q.x:1.-q.x),mix(iU.w,iU.y,q.y));vC=iC;vec4 m=modelViewMatrix*vec4(iP,1.);vec4 b=m;m.xy+=vec2((q.x-.5)*iS.x,(q.y-1.+iS.z)*iS.y);b.z+=iS.y*.75+.3;gl_Position=projectionMatrix*m;vec4 c=projectionMatrix*b;gl_Position.z=c.z/c.w*gl_Position.w;}`;
const SFS=`precision mediump float;varying vec2 vU;varying vec4 vC;uniform sampler2D uA;uniform float uN;void main(){vec4 t=texture2D(uA,vU);if(vC.a<0.){gl_FragColor=vec4(t.rgb*vC.rgb*-vC.a,0.);return;}vec3 c=t.rgb*vC.rgb;c=mix(c,c*vec3(.46,.54,.86)+vec3(.0,.012,.04)*t.a,uN*.72);gl_FragColor=vec4(c,t.a)*vC.a;if(t.a<.01)discard;}`;
function spriteSetup(img,SC){const t=new T3.Texture(img);t.premultiplyAlpha=true;t.flipY=false;t.generateMipmaps=true;t.minFilter=T3.LinearMipmapLinearFilter;t.anisotropy=2;t.needsUpdate=true;
 sg=new T3.InstancedBufferGeometry();sg.setAttribute('position',new T3.Float32BufferAttribute([0,0,0,1,0,0,1,1,0,0,1,0],3));sg.setIndex([0,1,2,0,2,3]);
 const A=(n,k)=>{const a=new T3.InstancedBufferAttribute(new Float32Array(SP*k),k);a.setUsage(T3.DynamicDrawUsage);sg.setAttribute(n,a);return a};sP=A('iP',3);sS=A('iS',4);sU=A('iU',4);sC=A('iC',4);
 smat=new T3.ShaderMaterial({vertexShader:SVS,fragmentShader:SFS,uniforms:{uA:{value:t},uN:{value:0}},transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,blendEquation:T3.AddEquation});
 const m=new T3.Mesh(sg,smat);m.frustumCulled=false;m.renderOrder=5;SC.add(m);
 for(const k in UV){const q=UV[k];q.u=[(q[0]+.6)/ATW,(q[1]+.6)/ATH,(q[0]+q[2]-.6)/ATW,(q[1]+q[3]-.6)/ATH];q.r=q[3]/q[2]}
 for(let r=0;r<12;r++)for(let c=0;c<16;c++)UV['a'+r+'_'+c]=Object.assign([c*128,r*128,128,128,.92],{u:[(c*128+1)/ATW,(r*128+1)/ATH,(c*128+127)/ATW,(r*128+127)/ATH],r:1})}
// bir sprite kaydı: [z sırası, x,y,z, en, boy, ayak, yön, uv, r,g,b, alfa]
const mkS=(k,x,y,z,w,f,c,a,zk,an)=>{const q=UV[k];return[zk===undefined?z:zk,x,y,z,w,w*q.r,an===undefined?q[4]:an,f||1,q.u,c?c[0]:1,c?c[1]:1,c?c[2]:1,a===undefined?1:a]};
function emit(s){if(sn>=SP)return;const i=sn++,p=sP.array,S4=sS.array,u=sU.array,c=sC.array,q=i*4;p[i*3]=s[1];p[i*3+1]=s[2];p[i*3+2]=s[3];S4[q]=s[4];S4[q+1]=s[5];S4[q+2]=s[6];S4[q+3]=s[7];const e=s[8];u[q]=e[0];u[q+1]=e[1];u[q+2]=e[2];u[q+3]=e[3];c[q]=s[9];c[q+1]=s[10];c[q+2]=s[11];c[q+3]=s[12]}
const col={};function rgb(h){if(!col[h]){const c=new T3.Color(h);col[h]=[c.r*1.1,c.g*1.1,c.b*1.1]}return col[h]}
/* ---------- kaynaklar: bir kez iner ---------- */
let soz=null,RS=null,hata=0;const ld=u=>new Promise((o,h)=>{const i=new Image();i.onload=()=>o(i);i.onerror=()=>h(new Error('inmedi '+u));i.src=u});
const uc3=()=>new Promise((o,h)=>{if(window.THREE&&window.THREE.InstancedBufferGeometry){T3=window.THREE;return o()}const s=document.createElement('script');s.src='duello3b/js/three.min.js';s.onload=()=>{T3=window.THREE;T3?o():h(new Error('three'))};s.onerror=()=>h(new Error('three inmedi'));document.head.appendChild(s)});
function gl2(){try{const c=document.createElement('canvas'),g=c.getContext('webgl2');if(!g)return false;const e=g.getExtension('WEBGL_lose_context');if(e)e.loseContext();return true}catch(e){return false}}
let gl=null;const olur=()=>{if(window.__h3yok||location.protocol==='file:'||hata>1)return false;try{if(localStorage.getItem('tlh_h3b')==='0')return false}catch(e){}if(gl===null)gl=gl2();return gl};
function yukle(){if(!soz)soz=Promise.all([uc3(),ld(YOL+'arazi.png'),ld(YOL+'atlas.webp'),...['cim','kum','kaya','su'].map(z=>ld(YOL+'z_'+z+'.webp'))]).then(L=>{RS={ar:L[1],at:L[2],z:L.slice(3)};if(!SD)build(RS.ar);RS.ar=null}).catch(e=>{soz=null;hata++;throw e});return soz}

function kur(M){
 const host=M.host,cam=M.cam,cv=document.createElement('canvas'),ov=document.createElement('canvas');for(const c of[cv,ov]){c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';host.appendChild(c)}
 cv.className='h3gl';const g2=ov.getContext('2d');const R=new T3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}),SC=new T3.Scene(),CAM=new T3.PerspectiveCamera(40,1,1,1500);SC.background=new T3.Color('#0d1a26');
 let VW=1,VH=1,DPR=1,kal=2,tm=0,lodC=1,lodV=0,d=60,cx=0,cz=0,N=0,kis=0;
 const C0=M.sehirler.map(c=>({c,x:c.x*2,z:c.y*2,y:hgt(c.x*2,c.y*2),big:c.big}));
 /* ---------- köyler: süs; şehirlerin çevresine tohumla dizilir ---------- */
 const V=[],Q=Object.values(YER).filter(Y=>Y.tur==='koy'&&Y.x!==undefined).map(Y=>({x:Y.x*2,z:Y.y*2}));
 {seed=11;const L={osm:'tr',kir:'tr',saf:'sf',alm:'eu',ven:'la',ita:'la',fra:'fr',leh:'sl',mos:'sl'},U={},AD={la:['San Marco','Villanova','Monteluce','Castelbruno','Olivar','Fontana','Valdoro','Pinar','Santa Lucia','Campo Verde','Riva Alta','Torrebianca','Rocca','Vigna']};for(const k in VN)if(!AD[k])AD[k]=VN[k].replace('Nowa Wola','Nowa_Wola').split(' ').map(s=>s.replace('_',' '));
  const yolYakin=(x,z)=>M.kenar.some(k=>!k.deniz&&k.pts.some(p=>Math.abs(p[0]*2-x)<1.7&&Math.abs(p[1]*2-z)<1.4));
  for(const s of C0){let n=0;const ku=CITY_EK[s.c.id]?CITY_EK[s.c.id].kul:'osm',g=L[ku]||'eu',A=AD[g];for(let t=0;t<70&&n<3;t++){const a=sr()*6.283,r=5+sr()*9,x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;if(x<5||z<5||x>W-5||z>H-5||smp(SD,x,z)<1.1||smp(MT,x,z)>.5||smp(RV,x,z)<.35)continue;if(C0.some(q=>hyp(q.x-x,q.z-z)<4.6)||V.some(q=>hyp(q.x-x,q.z-z)<4)||Q.some(q=>hyp(q.x-x,q.z-z)<3.1)||yolYakin(x,z))continue;const i=U[g]=(U[g]||0)+1;V.push({x,z,i:V.length,ad:A[(i*5)%A.length],ku,ana:s,uz:sr()<.25,dr:smp(DR,x,z)});n++}}}
 const no=new Set(),yas=(x,z,r)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)no.add((x/2+a|0)+(z/2+b|0)*1000)};C0.forEach(s=>yas(s.x,s.z,1));V.forEach(s=>yas(s.x,s.z,1));Q.forEach(s=>yas(s.x,s.z,0));
 for(const k of M.kenar)if(!k.deniz)for(const p of k.pts)no.add((p[0]|0)+(p[1]|0)*1000);
 /* ---------- yollar: kesintisiz uzaklık dokusu (kırmızı ana yol, yeşil köy yolu) ---------- */
 const rt=(()=>{const c=document.createElement('canvas');c.width=2048;c.height=1216;const g=c.getContext('2d'),k=6.4;g.fillStyle='#000';g.fillRect(0,0,2048,1216);g.lineCap=g.lineJoin='round';g.globalCompositeOperation='lighten';const ana=M.kenar.filter(e=>!e.deniz).map(e=>e.pts),koy=V.map(v=>[[v.x/2,v.z/2],[(v.x+v.ana.x)/4+(NT[v.i]-.5)*1.1,(v.z+v.ana.z)/4+(NT[v.i+99]-.5)*1.1],[v.ana.x/2,v.ana.z/2]]);
  for(const ch of[0,1])for(const[w,v]of[[6,40],[4.6,85],[3.3,135],[2.1,190],[1,255]]){g.strokeStyle=ch?`rgb(0,${v},0)`:`rgb(${v},0,0)`;g.lineWidth=w;g.beginPath();for(const r of ch?koy:ana){g.moveTo(r[0][0]*k,r[0][1]*k);for(let i=1;i<r.length-1;i++)g.quadraticCurveTo(r[i][0]*k,r[i][1]*k,(r[i][0]+r[i+1][0])/2*k,(r[i][1]+r[i+1][1])/2*k);const e=r[r.length-1];g.lineTo(e[0]*k,e[1]*k)}g.stroke()}
  const t=new T3.Texture(c);t.flipY=false;t.generateMipmaps=false;t.minFilter=T3.LinearFilter;t.needsUpdate=true;return t})();
 /* ---------- devlet toprakları ---------- */
 const TX=320,TZ=190,near=new Uint8Array(TX*TZ),terr=new Uint8Array(TX*TZ*4),tT=new T3.DataTexture(terr,TX,TZ,T3.RGBAFormat);tT.magFilter=tT.minFilter=T3.LinearFilter;
 for(let j=0,i=0;j<TZ;j++)for(let k=0;k<TX;k++,i++){let b=1e9;near[i]=255;C0.forEach((p,n)=>{const q=(p.x-k*2-1)**2+(p.z-j*2-1)**2;if(q<b){b=q;near[i]=n}});if(b>1700)near[i]=255}
 const col={},rgb=h=>{if(!col[h]){const n=parseInt(String(h).slice(1),16);col[h]=[(n>>16&255)/232,(n>>8&255)/232,(n&255)/232]}return col[h]},renk=k=>k==='oyuncu'?'#f2c75c':KUL_RENK[k]||'#dddddd';let sK='';
 function toprak(){let k='';C0.forEach(s=>{k+=s.c.k+','});if(k===sK)return;sK=k;const o=j=>near[j]===undefined||near[j]===255?'':C0[near[j]].c.k;for(let i=0;i<TX*TZ;i++){if(near[i]===255){terr[i*4+3]=0;continue}const m=C0[near[i]].c.k,q=rgb(renk(m));for(let e=0;e<3;e++)terr[i*4+e]=Math.min(255,q[e]*225);terr[i*4+3]=(o(i+1)!==m||o(i-1)!==m||o(i+TX)!==m||o(i-TX)!==m)?255:110}tT.needsUpdate=true}
 toprak();
 /* ---------- sis (oyun_93) ---------- */
 const SS=window.__ss93,fw=SS?SS.GX:1,fh=SS?SS.GY:1,fD=new Uint8Array(fw*fh*4),fT=new T3.DataTexture(fD,fw,fh,T3.RGBAFormat);fT.minFilter=fT.magFilter=T3.LinearFilter;fT.needsUpdate=true;let fA=null,fS=-1,sKey='';
 function sis(){if(!SS||fS===SS.surum)return;fS=SS.surum;fA=SS.alfa();for(let i=0;i<fA.length;i++){const v=fA[i];fD[i*4]=255*v*v*(3-2*v)}fT.needsUpdate=true;sKey=''}
 const fog=(x,z)=>fA?fA[clamp(z/4|0,0,fh-1)*fw+clamp(x/4|0,0,fw-1)]:0;
 /* ---------- zemin ---------- */
 const dz=(()=>{const a=new Uint8Array(320*190*4);for(let j=0,i=0;j<190;j++)for(let k=0;k<320;k++,i++)a[i*4]=smp(DR,k*2+1,j*2+1)*255;const t=new T3.DataTexture(a,320,190,T3.RGBAFormat);t.minFilter=t.magFilter=T3.LinearFilter;t.needsUpdate=true;return t})();
 const gz=(()=>{const a=new Uint8Array(65536*4);for(let i=0;i<65536;i++)a[i*4]=NT[i]*255;const t=new T3.DataTexture(a,256,256,T3.RGBAFormat);t.wrapS=t.wrapT=T3.RepeatWrapping;t.minFilter=t.magFilter=T3.LinearFilter;t.needsUpdate=true;return t})();
 const tex=new T3.DataTexture(NRM,TW,TH,T3.RGBAFormat);tex.minFilter=tex.magFilter=T3.LinearFilter;tex.needsUpdate=true;
 const ZM=RS.z.map(i=>{const t=new T3.Texture(i);t.wrapS=t.wrapT=T3.RepeatWrapping;t.minFilter=T3.LinearMipmapLinearFilter;t.anisotropy=2;t.needsUpdate=true;return t});
 const mat=new T3.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uT:{value:tex},uD:{value:dz},uF:{value:tT},uS:{value:fT},uZ:{value:gz},uR:{value:rt},uTime:{value:0},uFar:{value:0},uNight:{value:0},uDist:{value:90},uV:{value:0},uK:{value:0},g0:{value:ZM[0]},g1:{value:ZM[1]},g2:{value:ZM[2]},g3:{value:ZM[3]}}}),U=mat.uniforms;
 {const CX=8,CZ=6,NX=72,NZ=58;for(let a=0;a<CX;a++)for(let b=0;b<CZ;b++){const g=new T3.BufferGeometry(),n=(NX+1)*(NZ+1),ps=new Float32Array(n*3),uv=new Float32Array(n*2),ix=[];let q=0;for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++,q++){const x=(a+i/NX)*W/CX,z=(b+j/NZ)*H/CZ;ps[q*3]=x;ps[q*3+1]=hgt(x,z);ps[q*3+2]=z;uv[q*2]=x/W;uv[q*2+1]=z/H;if(i<NX&&j<NZ)ix.push(q,q+NX+1,q+1,q+1,q+NX+1,q+NX+2)}
  g.setAttribute('position',new T3.BufferAttribute(ps,3));g.setAttribute('uv',new T3.BufferAttribute(uv,2));g.setIndex(ix);SC.add(new T3.Mesh(g,mat))}}
 spriteSetup(RS.at,SC);
 const ring=[];for(let i=0;i<2;i++){const g=new T3.RingGeometry(.86,1,40);g.rotateX(-Math.PI/2);const r=new T3.Mesh(g,new T3.MeshBasicMaterial({color:'#ffd877',transparent:true,opacity:.85,depthTest:false}));r.renderOrder=3;r.visible=false;SC.add(r);ring.push(r)}
 /* ---------- kamera: eski düz kameradan eğik bakış ---------- */
 const unitS=()=>.72*Math.pow(d/25,.62),setS=()=>1.3*Math.pow(d/25,.5),ppu=()=>VH/(.728*d);
 function bak(){d=VH/(.364*cam.z);cx=clamp((VW/2-cam.x)/cam.z*2,4,W-4);cz=clamp((VH/2-cam.y)/cam.z*2,4,H-4);const t=ss(40,330,d),p=lerp(.84,1.5,t),y=hgt(cx,cz)*(1-t);CAM.position.set(cx,y+Math.sin(p)*d,cz+Math.cos(p)*d);CAM.near=d*.1;CAM.far=d*5+60;CAM.updateProjectionMatrix();CAM.lookAt(cx,y,cz);CAM.updateMatrixWorld()}
 const v3=new T3.Vector3();function scr(x,y,z){v3.set(x,y,z).project(CAM);return[(v3.x+1)/2*VW,(1-v3.y)/2*VH]}
 function yer(px,py){const o=CAM.position;v3.set(px/VW*2-1,1-py/VH*2,.5).unproject(CAM).sub(o).normalize();if(v3.y>-.05)v3.y=-.05;let t=(o.y-hgt(cx,cz))/-v3.y;for(let i=0;i<5;i++)t=(o.y-hgt(clamp(o.x+v3.x*t,0,W),clamp(o.z+v3.z*t,0,H)))/-v3.y;return[(o.x+v3.x*t)/2,(o.z+v3.z*t)/2]}
 const ekran=(x,y)=>scr(x*2,hgt(x*2,y*2),y*2);
 /* ---------- dağlar ---------- */
 const MTN=[];{const c=2.7;for(let j=1;j<H/c-1;j++)for(let i=1;i<W/c-1;i++){const q=NT[(j&255)<<8|(i&255)],r=NT[((j+77)&255)<<8|((i+31)&255)],x=(i+q)*c,z=(j+r)*c,m=smp(MT,x,z);if(m<.3+q*.16||smp(SD,x,z)<1.3||smp(RV,x,z)<.42||no.has((x/2|0)+(z/2|0)*1000))continue;
  if(C0.some(s=>Math.abs(s.x-x)<3.9&&s.z-z>-5.4&&s.z-z<2.2)||Q.some(s=>Math.abs(s.x-x)<2.6&&s.z-z>-3.6&&s.z-z<1.4))continue;const e=smp(DR,x,z),kr=m>.62-(z<170?.12:0)&&e<.5,n=r*5|0,w=(2.9+m*2.9)*(.85+q*.35),k=m<.42?(e>.5?'tepec'+(n%3):'tepe'+(n%3)):e>.5?'dagc'+(n%3):(kr?'dagk':'dag')+n,L=.93+r*.14;MTN.push(mkS(k,x,hgt(x,z),z,k[0]==='t'?w*.85:w,q>.5?1:-1,[L,L,L]))}MTN.sort((a,b)=>a[0]-b[0])}
 const DOG='osm saf kir',dog=k=>DOG.includes(k);
 let sta=[];function duragan(){const r=Math.min(H,d*.62+8),rx=Math.max(r*VW/VH,d*.36)+5,key=[cx/2.5|0,cz/2.5|0,Math.round(Math.log(d)*14)].join();if(key===sKey)return;sKey=key;const o=sta=[],zc=cz-d*.06,mk=1+ss(140,420,d)*.5;
  for(const m of MTN)if(Math.abs(m[1]-cx)<rx&&Math.abs(m[3]-zc)<r+4&&fog(m[1],m[3])<.5){if(mk>1.02){const c=m.slice();c[4]*=mk;c[5]*=mk;o.push(c)}else o.push(m)}
  const k=1-ss(74,112,d);if(k>.05){const c=1.25,s=1.02*(.45+.55*k)*Math.pow(d/30,.22),kw=kis>.5?[1.25,1.3,1.4]:null;
   for(let j=Math.floor((zc-r)/c);j<(zc+r)/c;j++)for(let i=Math.floor((cx-rx)/c);i<(cx+rx)/c;i++){if(i<2||j<2)continue;const q=NT[((j&255)<<8)+(i&255)],q2=NT[(((j+91)&255)<<8)+((i+37)&255)],x=(i+q)*c,z=(j+q2)*c;if(x>W-3||z>H-3)continue;const e=smp(DR,x,z),f=vn(x*.16+20,z*.16+3);if(q<=.93&&f<.55-q*.07+e*.14)continue;if(smp(SD,x,z)<.55||smp(MT,x,z)>.45||smp(RV,x,z)<.3||no.has((x/2|0)+(z/2|0)*1000)||fog(x,z)>.5)continue;if(e>.5&&q2>.45)continue;
    const n=q2*3|0,la=62-(z/2-1)/5.8;let t;if(e>.62)t=la<34.5&&q<.75?'palm'+n:q>.5?'kayac'+n:'cali'+n;else if(e>.3)t=q<.4?'zeytin'+n:q<.6?'servi'+n:'mese'+(q2*5|0);else if(la>49.5)t=q<.55?'cam'+(q2*5|0):q<.8?'hus'+n:'mese'+(q2*5|0);else if(smp(MT,x,z)>.12)t='cam'+(q2*5|0);else t=q<.62?'mese'+(q2*5|0):q<.72?'kavak'+n:q<.8?'cali'+n:q<.84?'kaya'+n:'mese'+n;
    const w={p:1,k:t[2]==='v'?.62:.72,z:.95,s:.5,m:1.12,c:t[2]==='l'?.55:.9,h:.82}[t[0]]*s*(.82+q2*.4);o.push(mkS(t,x,hgt(x,z),z,w,q2>.5?1:-1,la>44?kw:null,k))}}
  if(d<70){const A=setS();for(const v of V){if(fog(v.x,v.z)>.5||Math.abs(v.x-cx)>rx||Math.abs(v.z-zc)>r+4)continue;const e=v.dr,g=e>.55?'evc':v.ku==='mos'||v.ku==='leh'&&v.i%2?'eva':'evk',o2=dog(v.ku),I=v.i,f=I%2?1:-1,P=[['tarla'+(v.uz?3:I%3),-.98,.12,1.05,1],['tarla'+((I+1)%3),.82,.55,.95,1],[o2?(e>.55?'mescit':'cami'):v.ku==='mos'?'kiliseo':'kilise',0,-.42,.86],[g+(I%3),-.52,-.02,.72],[g+((I+1)%3),.5,.02,.72],[g+((I+2)%3),-.08,.4,.74]];if(I%3===0)P.push(['degirmen',1.02,-.3,.72]);if(I%4===1)P.push([g+'0',-.95,-.38,.64]);
    for(const[k2,x,z,w,fl]of P){const X=v.x+x*f*A,Z=v.z+z*A;if(fl&&smp(SD,X,Z)<.5)continue;const s=mkS(k2,X,hgt(X,Z),Z,w*A,1,null,1,fl?v.z-2.5:Z);s.koy=1;o.push(s)}}}
  o.sort((a,b)=>a[0]-b[0])}
 /* ---------- şehir, kale, birlik ---------- */
 const Cw=s=>s.big?3.35:2.6,Cb=s=>s.big?1.27:k3(s)==='s_kk'?.86:1,k3=s=>{const k=s.c.k;if(k==='ita')return's_v';const t=M.STIL[k]||'k';return t==='k'&&!s.big?'s_kk':'s_'+t},Y=(r,c,f,b)=>[r,c,f,b||1.5],os=[Y(1,12,1,2),Y(1,8,-1,1.95),Y(0,0,0),Y(0,0,0),Y(1,8,-1,1.95),Y(0,0,0)],ve=[Y(5,8,1,1.95),Y(9,8,0),Y(9,8,0),Y(5,0,0),Y(9,8,0)],ORD={osm:os,kir:[Y(1,8,-1,1.95),Y(1,8,-1,1.95),Y(1,8,-1,1.95),Y(0,0,0),Y(1,8,-1,1.95)],saf:[Y(9,4,0,1.65),Y(1,8,-1,1.95),Y(9,4,0,1.65),Y(9,4,0,1.65),Y(9,4,0,1.65)],mos:[Y(5,8,1,1.95),Y(9,0,0,1.6),Y(9,0,0,1.6),Y(9,0,0,1.6),Y(9,0,0,1.6)],ven:ve,ita:ve,leh:[Y(5,8,1,1.95),Y(5,8,1,1.95),Y(5,8,1,1.95),Y(5,4,0),Y(5,8,1,1.95)],xx:[Y(5,8,1,1.95),Y(5,0,0),Y(5,4,0),Y(5,8,1,1.95),Y(5,0,0),Y(9,8,0)]};
 const SLOT=[[0,0],[-.95,.28],[.92,.32],[-.42,.72],[.5,-.5],[-1.2,-.42]],GEMI={osm:0,ven:1,ita:2,fra:3,alm:4,mos:6,leh:7,kir:8,saf:9},dyn=[],ic=(x,z)=>Math.abs(x-cx)<RX&&Math.abs(z-cz)<RR;let RX=0,RR=0;
 /* figürün yürüyüp yürümediği ve yönü yer değişiminden okunur */
 function iz(o,x,z){const q=o.__h3||(o.__h3={x,z,f:1,t:0,a:0,p:Math.random()*9});const dx=x-q.x,dz=z-q.z;if(Math.abs(dx)+Math.abs(dz)>.0015){q.t=.25;if(Math.abs(dx)>.002)q.f=dx<0?-1:1;const a=Math.atan2(dx,dz);let e=a-q.a;e=Math.atan2(Math.sin(e),Math.cos(e));q.a+=e*.15}q.x=x;q.z=z;return q}
 function fig(k,X,Z,w,s,f,an,a){dyn.push(mkS('golge',X,hgt(X,Z),Z,w*.5*s,1,[0,0,0],.34*a,Z-.01));dyn[dyn.length-1][5]*=.42;dyn.push(mkS(k,X,hgt(X,Z)+(an||0)*s,Z,w*s,f,null,a))}
 function kervan(x,z,s,q,n2,a){const mv=q.t>0,n=mv?1+(Math.floor(tm*10+q.p)%8):0;for(const[i,b]of n2>1?[[-1.15,-.2],[1,.15]]:[[0,0]])fig('kv'+n,x+i*q.f*s,z+b*s,2.3,s,q.f,0,a);fig('a5_'+(mv?Math.floor(tm*7+q.p)%4:0),x-1.9*q.f*s,z+.5*s,1.4,s,1,0,a);fig('h3',x+2.3*q.f*s,z+.55*s,.5,s,1,mv?Math.abs(Math.sin(tm*8))*.05:0,a)}
 function grup(L,n,x,z,s,q,a,sv){const mv=q.t>0,fr=Math.floor(tm*(mv||sv?7:2)+q.p)%4;for(let i=Math.min(n,L.length)-1;i>=0;i--){const e=L[i];fig('a'+e[0]+'_'+(e[1]+(mv||sv?(fr+i)%4:0)),x+SLOT[i][0]*s,z+SLOT[i][1]*s,e[3],s,e[2]?e[2]*q.f:1,0,a)}}
 const bay=(x,z,s,c,a,p)=>dyn.push(mkS('f1'+(Math.floor(tm*6+(p||0))%4),x-.55*s,hgt(x,z),z-.25*s,1.25*s,1,c,a,z-.3*s));
 const gemi=(x,z,s,q,k,a)=>{const r=Math.atan2(Math.sin(q.a),Math.cos(q.a));dyn.push(mkS('g'+(GEMI[k]||0)+Math.min(4,Math.round(Math.abs(r)/.7854)),x,Math.sin(tm*2+q.p)*.05,z,s*3,r<0?-1:1,null,a))};
 const HD=[Y(5,12,0),Y(5,12,0),Y(5,12,0),Y(5,12,0),Y(5,12,0)],KARA=[.16,.13,.12];
 function topla(){dyn.length=0;const a=setS(),u=unitS();RR=d*.75+10;RX=Math.max(RR*VW/VH,RR*.55);
  for(const s of C0){if(!ic(s.x,s.z))continue;const w=Cw(s)*a,k=k3(s),kk=k==='s_kk',i=Math.floor(tm*6+s.x)%4;dyn.push(mkS(k,s.x,s.y,s.z,w));dyn.push(mkS('f0'+i,s.x+(kk?.109:-.276)*w+w*.1,s.y+w*UV[k].r*.6,s.z,w*.24,1,rgb(renk(s.c.k)),1,s.z+.02,kk?-.48:-.02));
   if(N>.05&&d<200)dyn.push(mkS('isik',s.x,s.y+.3,s.z,w*1.25,1,[1,.66,.28],-.62*N*(.92+.08*Math.sin(tm*5+s.x)),s.z+.05))}
  if(N>.1&&lodV>.5)for(const v of V)if(ic(v.x,v.z)&&fog(v.x,v.z)<.5)dyn.push(mkS('isik',v.x,hgt(v.x,v.z)+.2,v.z,a*1.3,1,[1,.62,.25],-.42*N,v.z+.9*a));
  if(lodC>.02){
   for(const o of M.yerler){const al=(o.al===undefined?1:o.gz===false?0:o.al)*lodC,x=o.x*2,z=o.y*2;if(al<.03||!ic(x,z))continue;const Y=YER[o.id];if(!Y)continue;
    if(o.koy){const k=(Y.kale||'hisar')+'_'+URETIM.kaleYore(Y),h=k[0]==='h',w=(h?1.95:k[0]==='d'?1.4:1.85)*a*lodC;let c='osm';try{c=sahipOf(Y.c)}catch(e){}dyn.push(mkS(k,x,hgt(x,z),z,w,1,null,al));dyn.push(mkS('f1'+(Math.floor(tm*6+x)%4),x+w*(h?.12:k[0]==='d'?.1:-.3),hgt(x,z),z,w*(h?.3:.38),1,rgb(renk(c)),al,z+.02,h?2.02:k[0]==='d'?2.25:1.75));if(N>.05)dyn.push(mkS('isik',x,hgt(x,z)+.2,z,w*1.2,1,[1,.66,.28],-.5*N*al,z+.05))}
    else if(Y.tur==='kyum'){const k=Y.kad>=3?'s_'+(M.STIL[M.krKod(Y.kul)]||'k'):Y.kad===2?'derbent_i':Y.kad===1?'konak_i':'kamp',w=[1.6,1.9,1.5,2.5][Y.kad||0]*a*lodC;dyn.push(mkS(k,x,hgt(x,z),z,w,1,null,al));dyn.push(mkS('f1'+(Math.floor(tm*6)%4),x+w*.3,hgt(x,z),z,w*.34,1,rgb('#f2c75c'),al,z+.02,1.6))}
    else if(UV['y_'+o.tur])dyn.push(mkS('y_'+o.tur,x,hgt(x,z),z,a*.95*lodC,1,null,al))}
   for(const o of M.kamplar){const al=(o.gz===false?0:o.al===undefined?1:o.al)*lodC;if(al<.03||!ic(o.x*2,o.y*2))continue;const x=o.x*2,z=o.y*2;
    if(o.pusu){dyn.push(mkS('y_pusu',x,hgt(x,z),z,a*.5*lodC,1,null,al));continue}
    if(o.cete){const q=iz(o,x,z),n=[2,4,5][o.boy]||3,s=u*(o.reis?1.25:1)*lodC;grup(HD,n,x,z,s,q,al);bay(x,z,s,KARA,al,q.p);continue}
    let kl=false;try{kl=window.__in195.kaleMi(YER[o.id])}catch(e){}dyn.push(mkS(kl?'hkale':'kamp',x,hgt(x,z),z,a*(kl?2.1:1.65)*lodC,1,null,al));if(N>.05)dyn.push(mkS('isik',x,hgt(x,z),z+.1,a*1.3,1,[1,.45,.15],-.6*N*al*(.85+.15*Math.sin(tm*9+x))))}
   for(const i in M.yikF){const o=M.yikF[i],x=o.x*2,z=o.y*2;if(ic(x,z)&&fog(x,z)<.5)dyn.push(mkS('yikik',x,hgt(x,z),z,a*1.6*lodC))}
   for(const o of M.hareketli){const x=o.spr.x*2,z=o.spr.y*2,q=iz(o,x,z),al=(o.gz===false?0:o.al===undefined?1:o.al)*lodC;if(al<.03||!ic(x,z))continue;const s=u*lodC,k=M.krKod(o.p.gk||o.p.kul);if(o.gemi)gemi(x,z,s,q,k,al);else if(o.ordu){const n=o.p.sayi||60;grup(ORD[k]||ORD.xx,o.p.dv?2:clamp(Math.ceil(n/36),2,6),x,z,s*(o.p.dv?.85:1),q,al);bay(x,z,s,rgb(renk(M.krKod(o.p.kul))),al,q.p)}else kervan(x,z,s,q,2,al)}
   for(const i in M.gorF){const o=M.gorF[i],x=o.x*2,z=o.y*2;if(!ic(x,z)||o.spr&&o.spr.visible===false)continue;const q=iz(o,x,z),s=u*lodC;if(o.tip==='cete'){grup(HD,4,x,z,s,q,1);bay(x,z,s,KARA,1)}else if(o.tip==='ulak')grup([Y(1,8,-1,1.95)],1,x,z,s,q,1);else if(o.tip==='bey'){fig('h3',x,z,.6,s,q.f,0,1);fig('a5_0',x+.8*s,z+.2*s,1.45,s,1,0,1)}else if(o.er)grup(ORD[M.krKod(o.er)]||ORD.xx,4,x,z,s,q,1);else if(o.tip==='mal'||o.tip==='kervan')kervan(x,z,s,q,o.tip==='mal'?1:2,1);else if(o.tip==='kale')dyn.push(mkS('hkale',x,hgt(x,z),z,a*2.1*lodC));
    if(!o.un||o.un.visible!==false)dyn.push(mkS('unlem',x,hgt(x,z)+(o.tip==='kale'?a*1.5:u*2.5)+Math.sin(tm*3.4+x)*.08*u,z,u*.72,1,null,1,z+4))}}
  /* oyuncu */
  const P=M.durum(),px=P.x*2,pz=P.y*2,q=iz(M.oyuncu,px,pz),n0=dyn.length;ring[0].visible=ring[1].visible=false;
  if(lodC>.3){const s=u*1.1*(1-.25*P.kapi);let x=px,z=pz;if(P.kapi>.01&&P.sehir){const w=(P.sehir.big?3.35:2.6)*a;x-=w*.42*P.kapi;z+=w*.36*P.kapi}
   if(P.gemi)gemi(x,z,s,q,'osm',1);else{const mv=q.t>0,fr=Math.floor(tm*7)%4,n=clamp(Math.ceil(P.asker/40),0,4);fig((P.kadin?'ak':'at')+(mv?1+(Math.floor(tm*11)%8):0),x,z+.12*s,1.95,s,q.f,0,1);if(P.kapi<.5)for(let i=1;i<=n;i++){const r=i%2?5:9,c=i%2?0:8;fig('a'+r+'_'+(c+(mv?fr:0)),x+SLOT[i][0]*1.15*s,z+SLOT[i][1]*s,1.45,s,1,0,1)}bay(x,z,s,rgb('#f2c75c'),1);ring[0].visible=true;ring[0].position.set(x,hgt(x,z)+.12,z);ring[0].scale.setScalar(u*1.5*(1-.25*P.kapi))}
   if(P.kamp){dyn.push(mkS('kamp',x+1.9*u,hgt(x,z),z-.4,a*1.2));dyn.push(mkS('isik',x+1.9*u,hgt(x,z),z,a*1.6,1,[1,.5,.18],-.8*Math.max(.4,N),z+3))}else if(N>.05)dyn.push(mkS('isik',x,hgt(x,z)+u*.5,z,u*5,1,[1,.75,.42],-.4*N,z+1));
   for(let i=n0;i<dyn.length;i++)dyn[i][0]+=5;for(const t of[P.halka,P.pin,P.av])if(t){const X=t.x*2,Z=t.y*2;ring[1].visible=true;ring[1].material.color.set(P.av===t?'#ff5a42':'#ffe9a8');ring[1].position.set(X,hgt(X,Z)+.12,Z);ring[1].scale.setScalar(u*(t===P.pin?.7:t===P.halka?1.9:1.55)*(1+.06*Math.sin(tm*4)))}}
  duragan();dyn.sort((x,y)=>x[0]-y[0]);sn=0;let i=0,j=0;const A=sta,D=dyn;while(i<A.length||j<D.length){if(j>=D.length||(i<A.length&&A[i][0]<=D[j][0])){const s=A[i++];if(s.koy){if(lodV<.02)continue;if(lodV<.98){const c=s.slice();c[12]=lodV;emit(c);continue}}emit(s)}else emit(D[j++])}
  sg.instanceCount=sn;for(const b of[sP,sS,sU,sC]){b.updateRange.offset=0;b.updateRange.count=sn*b.itemSize;b.needsUpdate=true}return P}
 /* ---------- yazılar ---------- */
 const DIL=M.DIL,F=M.FONT;function yaz(t,x,y,px,c,w){const g=g2;g.font=`${w||700} ${px}px ${F}`;g.strokeStyle='rgba(16,12,8,.85)';g.lineWidth=px*.24;g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)}
 const LT=C0.slice().sort((a,b)=>b.big-a.big),DY=DUNYA_YAZI.map(r=>({t:r[0],x:HX(r[1])*2,z:HY(r[2])*2,dn:r[3][0]==='d',b:r[4],a:(r[5]||0)*Math.PI/180}));
 function rozet(x,y,k){const g=g2;g.fillStyle='#241a12';g.strokeStyle='#e9b949';g.lineWidth=1.4;g.beginPath();g.arc(x,y,7.5,0,7);g.fill();g.stroke();g.beginPath();if(k==='capa'){g.moveTo(x,y-4);g.lineTo(x,y+4);g.moveTo(x-3.6,y+.8);g.quadraticCurveTo(x-3,y+4.4,x,y+4.2);g.quadraticCurveTo(x+3,y+4.4,x+3.6,y+.8);g.moveTo(x-2.2,y-2);g.lineTo(x+2.2,y-2)}else if(k==='tac'){g.moveTo(x-4,y+3);g.lineTo(x-4,y-2.6);g.lineTo(x-1.8,y);g.lineTo(x,y-3.8);g.lineTo(x+1.8,y);g.lineTo(x+4,y-2.6);g.lineTo(x+4,y+3);g.closePath()}else if(k==='cadir'){g.moveTo(x-4,y+3.4);g.lineTo(x,y-4);g.lineTo(x+4,y+3.4);g.closePath()}else for(let i=0;i<=10;i++){const r=i%2?1.9:4.4,a=-1.5708+i*.62832;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke()}
 function yazilar(P){const g=g2;g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,VW,VH);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const a=setS(),u=unitS(),pp=ppu();
  if(d>48)for(const q of DY){if(!q.dn&&d<90)continue;const s=scr(q.x,0,q.z);if(s[0]<-200||s[0]>VW+200||s[1]<-60||s[1]>VH+60)continue;const px=Math.min(34,q.b*pp*.55);if(px<8)continue;g.save();g.translate(s[0],s[1]);g.rotate(q.a);g.globalAlpha=q.dn?.6:.42;g.font=`italic 700 ${px}px ${F}`;try{g.letterSpacing=px*.16+'px'}catch(e){}g.strokeStyle=q.dn?'rgba(15,46,68,.8)':'rgba(40,26,12,.7)';g.lineWidth=px*.13;const t=DIL(q.t);g.strokeText(t,0,0);g.fillStyle=q.dn?'#d6ecf6':'#f2e4c0';g.fillText(t,0,0);g.restore()}
  const L=P.rota;if(L&&L.length>1){g.fillStyle='#ffe9a8';const st=Math.max(.5,d*.011);let c=0,n=0;for(let i=1;i<L.length&&n<260;i++){const A=L[i-1],B=L[i],l=hyp(B[0]-A[0],B[1]-A[1]);if(!l)continue;for(;c<l&&n<260;c+=st,n++){const x=lerp(A[0],B[0],c/l)*2,z=lerp(A[1],B[1],c/l)*2,s=scr(x,hgt(x,z)+.1,z);if(s[0]>-5&&s[0]<VW+5&&s[1]>-5&&s[1]<VH+5){g.beginPath();g.arc(s[0],s[1],2.2,0,7);g.fill()}}c-=l}}
  const used=[],sig=(x,y,w,h)=>{for(const r of used)if(Math.abs(r[0]-x)<(r[2]+w)/2&&Math.abs(r[1]-y)<(r[3]+h)/2)return false;used.push([x,y,w,h]);return true};if(lodC>.3&&P.kapi<.5){const s=ekran(P.x,P.y);used.push([s[0],s[1]-12,34,40])}
  for(const s of LT){const p=scr(s.x,s.y,s.z);if(p[0]<-60||p[0]>VW+60||p[1]<-20||p[1]>VH+40)continue;const t=DIL(s.c.ad),px=s.big?16.5:14,y=p[1]+Cb(s)*a*pp+8,sec=P.hedef===s.c.id;if(!sig(p[0],y,t.length*px*.55,px+3)&&!sec)continue;yaz(t,p[0],y,px,sec?'#ffd877':'#fff6e0');const R=s.c.rozK?s.c.rozK.split(','):[];if(lodC>.5){let X=p[0]+g.measureText(t).width/2+11;for(const k of R){rozet(X,y,k);X+=17}}}
  if(lodC>.6){for(const o of M.kamplar){if(!o.cete||o.gz===false||!o.yz)continue;const s=ekran(o.x,o.y);if(s[0]<-20||s[0]>VW+20||s[1]<-20||s[1]>VH+20)continue;const y=s[1]+u*.95*pp+7,Z=String(o.yz).split('\n');if(sig(s[0],y,Z[0].length*7+6,14*Z.length))Z.forEach((t,i)=>yaz(DIL(t),s[0],y+i*14,o.reis&&!i?13.5:13,o.reis?'#ffd75e':'#ff9a86'))}
   for(const o of M.hareketli){if(o.gz===false||!o.ordu||o.p.dv)continue;const s=ekran(o.spr.x,o.spr.y);if(s[0]<-20||s[0]>VW+20||s[1]<-20||s[1]>VH+20)continue;const y=s[1]+u*.95*pp+7;if(o.p.sayi&&sig(s[0],y,26,14))yaz(String(Math.round(o.p.sayi)),s[0],y,13,'#fff');if(o.p.lord&&d<82&&sig(s[0],y+14,o.p.lord.length*6.6,13))yaz(DIL(o.p.lord),s[0],y+14,12.5,'#f3ead4',500)}
   if(d<100)for(const o of M.yerler){if(o.gz===false||!(o.koy||o.et9))continue;const Y=YER[o.id];if(!Y)continue;const s=ekran(o.x,o.y);if(s[0]<-30||s[0]>VW+30||s[1]<-10||s[1]>VH+30)continue;const t=DIL(Y.ad),y=s[1]+.58*a*pp+8;if(sig(s[0],y,t.length*6.9,15))yaz(t,s[0],y,13,P.hedef===o.id?'#ffd877':'#eadfc6',600)}}
  if(lodV>.5)for(const v of V){if(fog(v.x,v.z)>.5)continue;const s=scr(v.x,hgt(v.x,v.z),v.z);if(s[0]<-30||s[0]>VW+30||s[1]<-10||s[1]>VH+30)continue;const y=s[1]+.66*a*pp+8;if(sig(s[0],y,v.ad.length*6.6,14))yaz(v.ad,s[0],y,12.5,'#cfd8b4',500)}
  if(lodC<=.3||P.kapi>.5){const s=ekran(P.x,P.y),y=s[1]-(P.kapi>.5?a*1.5*pp:26);if(lodC<=.3){g.fillStyle='#ffd24a';g.strokeStyle='#33240a';g.lineWidth=2;g.beginPath();g.moveTo(s[0],y+13);g.arc(s[0],y,8,2.5,.64);g.closePath();g.stroke();g.fill();g.fillStyle='#33240a';g.beginPath();g.arc(s[0],y,3,0,7);g.fill()}}else if(P.asker)yaz(String(P.asker),...(s=>[s[0],s[1]+u*1.05*pp+6])(ekran(P.x,P.y)),14,'#ffe08a',800);
  for(const q of P.dalga){const s=ekran(q.x,q.y),t=q.t/.5;g.strokeStyle=`rgba(242,230,196,${1-t})`;g.lineWidth=2;g.beginPath();g.ellipse(s[0],s[1],6+t*26,(6+t*26)*.72,0,0,7);g.stroke()}}
 /* ---------- kare ---------- */
 let tT2=0,fn=0,ft=0,dus=0;
 function boy(w,h){VW=w;VH=h;DPR=Math.min(kal,window.devicePixelRatio||1);R.setPixelRatio(DPR);R.setSize(VW,VH,false);ov.width=VW*DPR;ov.height=VH*DPR;CAM.aspect=VW/VH;sKey='';bak()}
 function kare(dt,ms){tm+=dt;if((tT2-=dt)<0){tT2=1;toprak();let m=6;try{m=ayNo()}catch(e){}const q=m<=1||m===11?1:0;if(q!==kis){kis=q;sKey=''}}
  sis();bak();const kk=1-Math.pow(.004,dt);lodC=lerp(lodC,d<135?1:0,kk);lodV=lerp(lodV,d<62?1:0,kk);if(lodC<.01)lodC=0;if(lodV<.01)lodV=0;const far=ss(95,190,d);N=M.gece()*(1-far*.5);
  U.uTime.value=tm;U.uDist.value=d;U.uFar.value=far;U.uNight.value=N;U.uV.value=lodV;U.uK.value+=(kis-U.uK.value)*Math.min(1,dt*2);smat.uniforms.uN.value=N;
  for(const L of[M.kamplar,M.hareketli])for(const o of L)if(o.__h3&&o.__h3.t>0)o.__h3.t-=dt;for(const i in M.gorF)if(M.gorF[i].__h3)M.gorF[i].__h3.t-=dt;if(M.oyuncu.__h3)M.oyuncu.__h3.t-=dt;
  const P=topla();R.render(SC,CAM);yazilar(P);
  /* telefon yetişemezse netlik azar azar iner */
  fn++;ft+=ms;if(ft>700){const f=fn*1000/ft;son=Math.round(f);fn=ft=0;if(f<36&&!document.hidden){if(++dus>=4&&DPR>1){dus=0;kal=Math.max(1,DPR-.35);boy(VW,VH)}}else dus=0}}
 let son=0;
 /* dokunuş uzaklığı: ekrandaki resmin ortasına göre piksel */
 const olc=(tip,o,wx,wy)=>{const a=setS(),u=unitS(),pp=ppu(),t=ekran(wx,wy);let x=o.x,y=o.y,h=0,r=30;if(tip==='c'){const w=(o.big?3.35:2.6)*a*pp;h=w*.06;r=Math.max(32,w*.44)}else if(tip==='np'){x=o.spr.x;y=o.spr.y;h=u*.7*pp;r=Math.max(28,u*1.5*pp)}else if(tip==='cete'){h=u*.6*pp;r=Math.max(28,u*1.3*pp)}else if(tip==='kamp'){h=a*.2*pp;r=Math.max(28,a*.8*pp)}else{h=a*.15*pp;r=Math.max(24,a*.75*pp)}const s=ekran(x,y);return hyp(s[0]-t[0],s[1]-h-t[1])/r};
 return{kare,boy,yer,ekran,olc,yok(){try{R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}cv.remove();ov.remove()},uzak:()=>({d,lodC,lodV,sn,fps:son,dpr:DPR}),koyler:V}}
window.__h3b={yukle,kur,olur,hazir:()=>!!RS,hata:()=>hata};
})();
