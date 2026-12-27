/* DERİNLİK VE KÜÇÜK ANİMASYONLAR (Ömer, 26 Aralık: "her tarafa uygula"): window.__dr98
   Oyundaki mekân resmi hangi parçada görünürse görünsün (SEC listesi) üstüne aynı resmin derinlikli, canlı hâli çizilir. Yalnız görünüştür, kural içermez.
   • Tek WebGL tuvali (GL) ve tek 2B tuval (toz, kar, duman, kıvılcım, kuş) vardır; render() sayfayı yeniden kurunca ikisi yeni sahnenin içine taşınır.
   • Haritalar kaynak/gorsel/derinlik.py ile üretilir (kart/derinlik/, oyun_98_harita.js). Haritası olmayan resim eskisi gibi düz durur.
   • Parmak ya da fare sahneyi kaydırır, bırakınca hafifçe salınır; dokunuşu çalmaz.
   • "Animasyonlar" kapalıysa ya da efekt kalitesi düşükse hiç çalışmaz. Telefon yetişemezse önce çözünürlük iner, sonra kapanır.
   Düello kendi tuvalinde aynı haritayı kullanır (oyun_31, __dr98.duello). */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.head||window.__dr98||!window.DRN98||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var T=window.DRN98,KARE=128,SUT=16,ODAK=.38,cl=function(x,a,b){return Math.max(a,Math.min(b,x));},R0=Math.random;
var AD=/kart\/((?:arka|mekan|yer|sehir|cephe)\/\w+|savas\/arazi_\w+|sahne_\w+|giris_arka)\.jpg/;
/* öncelik sırası: üstte açılan pencere, tam ekran sahne, pencere içindeki resim */
var SEC=['#yr67>i','.nf-cres','.g94','#mk61 .ar','#dm66 .ar','.gs179z','.gs179y','.fon68','.fsres','.hy-f','.g54z','.gy-sehir','#app .win .asahne img.m181img','svg.sh200sv image.sp182'];
var sakin=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches),BIT=0;
function acik(){try{return !BIT&&!sakin&&!(typeof CFG!=='undefined'&&(CFG.az||CFG.fx==='d'));}catch(e){return !BIT;}}
/* ---- sahnenin huyu: adından ve haritasından çıkar ---- */
function huy(ad,t){var g=t[3],ic=g<.06,gece=/gece|sokak|casus|yakala|sonuc_yenilgi|isyan/.test(ad)||t[4]<.26,o={hava:[],kay:[],gok:0,kip:null,ates:t[5].length?1:0,isik:null};
 if(/kar$|kar_|s_kervan_kis|arazi_kar|liman_mos|sokak_mos|pazar_mos|arka\/kapi_mos/.test(ad))o.hava.push(['kar',90]);
 else if(/sonuc_yenilgi|bataklik/.test(ad))o.hava.push(['yagmur',70]);
 else if(/orman|kestane|ipli_koy|arka\/koy|arazi_(ova|tepe|koy|gecit)|sonuc_zafer|avlu|harabe|degirmen/.test(ad))o.hava.push(['yaprak',7],['toz',12,'255,244,200']);
 else if(/col|arena|turnuva|meydan|kusatma/.test(ad))o.hava.push(['toz',26,'255,214,160']);
 else o.hava.push(['toz',ic?20:10,t[5].length||ic?'255,196,120':'255,250,230']);
 t[5].forEach(function(a,i){if(i<4)o.kay.push(['kor',a[0],a[1],1.2+a[2]*5,.45+a[2]*.6]);});
 if(t[5].length&&t[5][0][2]>.28)o.isik=[t[5][0][0],t[5][0][1],.5];
 if(/kamp_gece|sonuc_yenilgi/.test(ad))t[5].slice(0,3).forEach(function(a){o.kay.push(['duman',a[0],a[1]-.05,1.1,.9,/yenilgi/.test(ad)?'40,42,48':'150,150,165',/yenilgi/.test(ad)?.3:.13]);});
 if(/^sehir\/|yer\/(han|pazar|kapi|saray)_/.test(ad)&&g>.02)[[.2,.6],[.42,.72],[.63,.58],[.82,.7]].forEach(function(a){o.kay.push(['duman',a[0],a[1],.6,.6,'205,190,180',.15]);});
 if(/hamam/.test(ad))[[.25,.62],[.5,.6],[.75,.64]].forEach(function(a){o.kay.push(['duman',a[0],a[1],1,1.2,'240,240,240',.13]);});
 if(g>.1&&/gece/.test(ad))o.gok=['yildiz',34];else if(g>.1&&!gece)o.gok=[/liman|tersane|sehir\/|kopru/.test(ad)?'marti':'karga',/yenilgi|liman|tersane|sehir\//.test(ad)?6:4];
 if(/sonuc_zafer/.test(ad))o.kip=[0,.015,26,4.2];else if(/orman|kervan_kis/.test(ad))o.kip=[0,.0036,20,1.2];else if(ad==='sehir/osm')o.kip=[0,.004,90,5];else o.kip=[1,.0035,55,1.9];
 return o;}
/* ---- WebGL ---- */
var cv=null,gl=null,P=null,U={},toz=document.createElement('canvas'),tx=toz.getContext('2d'),ATL={},DOK={},SIR=[],HAT={};toz.className='drn98t';
var FSB='vec2 uv(vec2 p,float k){p-=kam*(k-odak);p=mer+(p-mer)/(1.+z*k);return (p-bas)/res;}\n';
var FS='precision highp float;varying vec2 v;uniform sampler2D r,d;uniform vec2 boy,res,bas,kam,mer;uniform vec4 kip;uniform vec3 isik;uniform float z,odak,t,ates;\n'+FSB+
'void main(){vec2 p=v*boy;float k=1.,ok=1.,oh=-1.;vec2 s=uv(p,1.);for(int i=0;i<=22;i++){k=1.-float(i)/22.;s=uv(p,k);float h=texture2D(d,s).r;if(h>=k){float a=h-k,b=max(ok-oh,0.);if(i>0){k=mix(k,ok,a/(a+b+1e-4));s=uv(p,k);}break;}ok=k;oh=h;}\n'+
'vec3 m=texture2D(d,s).rgb;vec2 w=s;if(kip.x<.5){float f=s.x*kip.z-t*kip.w;w+=m.g*kip.y*vec2(sin(f+s.y*9.)*.45,sin(f)+.4*sin(f*2.3+s.y*14.));}else w+=m.g*kip.y*vec2(sin(s.y*kip.z*3.-t*kip.w)+.5*sin(s.y*kip.z*7.+t*kip.w*1.7),.35*sin(s.x*kip.z+t*kip.w));\n'+
'if(ates>.5)w+=m.b*vec2(sin(s.y*95.+t*11.)*.0028*(1.-s.y),sin(s.x*70.+t*8.)*.002);vec3 c=texture2D(r,clamp(w,.002,.998)).rgb;\n'+
'if(kip.x>.5&&m.g>.05){vec2 h=floor(s*vec2(150.,260.)+vec2(sin(s.y*70.+t*.6)*2.,0.));float n=fract(sin(dot(h,vec2(12.9,78.2)))*43758.5);c+=m.g*smoothstep(.93,1.,n)*pow(max(0.,sin(t*(1.+n*2.)+n*400.)),6.)*.45;}\n'+
'float ti=ates>.5?.16+.17*sin(t*9.+s.x*30.)+.12*sin(t*23.+s.x*50.):.1+.1*sin(t*.7+s.x*9.);c+=c*m.b*ti*vec3(1.25,1.,.7);\n'+
'if(isik.z>0.){float q=1.-smoothstep(0.,isik.z,length((s-isik.xy)*vec2(1.,boy.y/boy.x*res.x/res.y)));c*=1.+q*vec3(1.2,.95,.65)*(.1+.08*sin(t*9.)+.05*sin(t*23.+1.));}gl_FragColor=vec4(c,1.);}';
function glKur(){cv=document.createElement('canvas');cv.className='drn98';gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl){BIT=1;return false;}
 var sh=function(t,k){var s=gl.createShader(t);gl.shaderSource(s,k);gl.compileShader(s);return s;};P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){BIT=1;return false;}
 gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 ['r','d','boy','res','bas','kam','mer','kip','isik','z','odak','t','ates'].forEach(function(u){U[u]=gl.getUniformLocation(P,u);});gl.uniform1i(U.r,0);gl.uniform1i(U.d,1);
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();birak();DOK={};SIR=[];gl=null;});cv.addEventListener('webglcontextrestored',function(){glKur();iste();});return true;}
function yukle(u){return new Promise(function(o,x){var i=new Image();i.onload=function(){o(i);};i.onerror=x;i.src=u;});}
/* resmin üç haritasını (derinlik, hareket, ateş) tek renkli kareye toplar */
function harita(n){var b=Math.floor(n/(SUT*SUT)),k=n%(SUT*SUT),x=k%SUT*KARE,y=Math.floor(k/SUT)*KARE;ATL[b]=ATL[b]||Promise.all(['d','h','i'].map(function(h){return yukle('kart/derinlik/'+h+b+'.webp');}));
 return ATL[b].then(function(L){var c=document.createElement('canvas');c.width=c.height=KARE;var g=c.getContext('2d',{willReadFrequently:true}),K=L.map(function(i){g.clearRect(0,0,KARE,KARE);g.drawImage(i,x,y,KARE,KARE,0,0,KARE,KARE);return g.getImageData(0,0,KARE,KARE).data;}),o=g.createImageData(KARE,KARE);
  for(var i=0;i<KARE*KARE*4;i+=4){o.data[i]=K[0][i];o.data[i+1]=K[1][i]<10?0:K[1][i];o.data[i+2]=K[2][i]<10?0:K[2][i];o.data[i+3]=255;}g.putImageData(o,0,0);return {c:c,d:o.data};});}
function doku(im){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]);});gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);return t;}
function dokuAl(ad){if(DOK[ad])return DOK[ad];var o=DOK[ad]={h:0};SIR.push(ad);if(SIR.length>5){var e=SIR.shift();if(e===(A&&A.ad)){SIR.push(e);e=SIR.shift();}if(DOK[e]&&DOK[e].h){gl.deleteTexture(DOK[e].r);gl.deleteTexture(DOK[e].d);}delete DOK[e];}
 o.p=Promise.all([yukle('kart/'+ad+'.jpg'),harita(T[ad][0])]).then(function(L){if(!gl||DOK[ad]!==o)return;gl.activeTexture(gl.TEXTURE0);o.r=doku(L[0]);o.d=doku(L[1].c);o.oran=L[0].width/L[0].height;o.dv=L[1].d;o.h=1;});o.p.catch(function(){delete DOK[ad];/* resim ya da harita inmedi (ya da dosyadan açıldı): bu sahne düz kalır */if((HAT[ad]=(HAT[ad]||0)+1)>1)delete T[ad];});return o;}
/* ---- hangi sahne ekranda ---- */
var A=null,W=1,H=1,Y={},cam={x:0,y:0,z:0},hed={x:0,y:0},bas=null,son=-9,coz=1,KIS=[];
function resimAdi(e){var u='';if(e.tagName==='IMG')u=e.getAttribute('src')||'';else if(e.tagName==='image')u=e.getAttribute('href')||'';else{u=e.style.backgroundImage||e.style.background||e.style.getPropertyValue('--f')||'';if(!AD.test(u))u=getComputedStyle(e,/^gs179/.test(String(e.className).split(' ').filter(function(c){return /^gs179/.test(c);})[0]||'')?'::before':null).backgroundImage||'';}var m=AD.exec(u);return m&&T[m[1]]?m[1]:'';}
/* kendi sahnesini çizen tam ekranlar açıkken alttaki sayfa için boşuna çizilmez */
var TAM='#dl30,#canliSv,#kf41,#ab43,#savun50,#gz52,#dnz60,#sinema';
function ortulu(){var L=document.querySelectorAll(TAM);for(var i=0;i<L.length;i++){var r=L[i].getBoundingClientRect();if(r.width>200&&r.height>innerHeight*.6&&getComputedStyle(L[i]).visibility!=='hidden')return true;}return false;}
function bul(){if(ortulu())return null;for(var i=0;i<SEC.length;i++){var L=document.querySelectorAll(SEC[i]);for(var j=L.length-1;j>=0;j--){var e=L[j],r=e.getBoundingClientRect();if(r.width<200||r.height<64||r.bottom<=0||r.top>=innerHeight)continue;if(e.closest('[hidden]'))continue;var ad=resimAdi(e);if(ad)return {e:e,ad:ad,s:i,r:r};}}return null;}
function birak(){if(A&&A.e&&A.e.classList)A.e.classList.remove('drn98v');KIS.forEach(function(k){k.e.style.translate='';});KIS=[];A=null;if(cv)cv.remove();toz.remove();}
function konum(s){/* css: "50% 40%" → kesilen payın nereden kesileceği */var p=String(s||'').split(' '),y=function(q){return /%$/.test(q)?parseFloat(q)/100:.5;};return [y(p[0]),y(p[1]||p[0])];}
function tara(){bekle=0;if(window.__ks99)__ks99.yerles();if(!acik()){if(A)birak();return;}if(document.hidden)return;var B=bul();if(!B){if(A)birak();return;}if(!cv&&!glKur())return;if(!gl)return;
 var e=B.e,o=dokuAl(B.ad);if(!o.h){o.p.then(iste,function(){});if(A&&A.ad!==B.ad)birak();if(!A)return;}
 if(A&&A.e===e&&A.ad===B.ad&&A.r99===(e.getAttribute('data-r99')||'')&&cv.isConnected&&Math.abs(B.r.width-W)<1&&Math.abs(B.r.height-H)<1)return;
 var yeni=!A||A.ad!==B.ad;if(A&&A.e!==e&&A.e.classList)A.e.classList.remove('drn98v');if(!o.h)return;
 var t=T[B.ad],cs=getComputedStyle(e),kp,k,svg=e.tagName==='image',img=e.tagName==='IMG',sn=/gs179/.test(e.className);k=svg?[.5,.5]:img?konum(cs.objectPosition):konum(sn?'50% 50%':cs.backgroundPosition);kp=svg?e.ownerSVGElement:img?e.parentElement:e;
 A={e:e,ad:B.ad,t:t,o:o,k:k,h:yeni?huy(B.ad,t):A.h,r99:e.getAttribute('data-r99')||'',yr:e.closest&&e.closest('#yr67')?1:0,z0:0};
 var st='';if(svg){/* şehir resmi svg'nin içindedir: tuval tam üstüne oturur */var op=kp.parentElement;while(op&&op!==document.body&&getComputedStyle(op).position==='static')op=op.parentElement;var a=kp.getBoundingClientRect(),b=op.getBoundingClientRect(),gc=!!kp.querySelector('rect[fill="#0a0820"]');st='left:'+(a.left-b.left-op.clientLeft)+'px;top:'+(a.top-b.top-op.clientTop+op.scrollTop)+'px;width:'+a.width+'px;height:'+a.height+'px;'+(gc?'filter:brightness(.66) saturate(.8);':'')+'-webkit-mask:linear-gradient(#000,#000);';W=a.width;H=a.height;kp.after(cv);cv.after(toz);}
 else if(img){/* offset* animasyonun büyütmesini saymaz ve tuvalle aynı kutuya göredir */W=e.offsetWidth;H=e.offsetHeight;st='left:'+e.offsetLeft+'px;top:'+e.offsetTop+'px;width:'+W+'px;height:'+H+'px;'+(cs.filter!=='none'?'filter:'+cs.filter+';':'');e.after(cv);cv.after(toz);}
 else if(sn){W=innerWidth;H=innerHeight;st='position:fixed;left:0;top:0;width:100%;height:100%;filter:brightness(.5);';e.insertBefore(cv,e.firstChild);cv.after(toz);}
 else{e.classList.add('drn98v');W=e.clientWidth;H=e.clientHeight;st='left:0;top:0;width:100%;height:100%;';e.insertBefore(cv,e.firstChild);cv.after(toz);}
 cv.style.cssText=toz.style.cssText=st;A.bs=svg||img||sn?'cover':cs.backgroundSize;olc();kisiBul();if(yeni){cam.z=0;tozKur();}ciz(performance.now()/1000,0);if(!don)don=requestAnimationFrame(dongu);}
var bekle=0,don=0;function iste(){if(!bekle)bekle=requestAnimationFrame(tara);}
function olc(){/* konuşma sahnesi (oyun_99_sahne) resmin yerini kendisi verir */var ye=A.r99?A.r99.split(',').map(Number):null;var q=Math.min(devicePixelRatio||1,1.75)*coz,w=Math.max(2,Math.round(W*q)),h=Math.max(2,Math.round(H*q));if(cv.width!==w||cv.height!==h){cv.width=toz.width=w;cv.height=toz.height=h;gl.viewport(0,0,w,h);}tx.setTransform(q,0,0,q,0,0);
 var o=A.o.oran,m=/(\d+(?:\.\d+)?)%\s*$/.exec(A.bs||''),sw,sh;if(m&&/auto/.test(A.bs)){sh=H*m[1]/100;sw=sh*o;}else{sw=Math.max(W,H*o);sh=sw/o;}var pay=1.12;Y.w=sw*pay;Y.h=sh*pay;Y.x=(W-Y.w)*A.k[0];Y.y=m&&/auto/.test(A.bs)?-Y.h*.05:(H-Y.h)*A.k[1];
 if(ye){Y.x=ye[0];Y.y=ye[1];Y.w=ye[2];Y.h=ye[3];Y.gez=0;return;}
 /* geniş resim dar yerdeyse manzara gezilir; kenar görünmesin diye pay bırakılır */var p=W*.05;Y.gez=Math.max(0,Math.min(W*.3,-Y.x-p,Y.x+Y.w-W-p));if(m)Y.gez=Math.min(Y.gez,W*.16);/* önünde ayrı çizilmiş kişi olan sahne: zemin ayaklarının altından kaymasın */if(A.e.classList&&A.e.classList.contains('hy-f'))Y.gez=Math.min(Y.gez,W*.03);}
/* ---- kamera ve çizim ---- */
function gen(){var o=typeof CFG!=='undefined'&&CFG.fx==='o'?.65:1;return Math.min(W,H*1.5,620)*.085*o;}
function ekran(ix,iy,d){var x=Y.x+cam.x*Y.gez+ix*Y.w,y=Y.y+iy*Y.h,mx=Y.x+cam.x*Y.gez+A.t[1]*Y.w,my=Y.y+A.t[2]*Y.h,b=1+cam.z*d,g=gen();return [mx+(x-mx)*b+cam.x*g*(d-ODAK),my+(y-my)*b+cam.y*g*.55*(d-ODAK)];}
function ciz(t,dt){var g=gen(),h=A.h,o=A.o;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.r);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,o.d);
 gl.uniform2f(U.boy,W,H);gl.uniform2f(U.res,Y.w,Y.h);gl.uniform2f(U.bas,Y.x+cam.x*Y.gez,Y.y);gl.uniform2f(U.kam,cam.x*g,cam.y*g*.55);gl.uniform2f(U.mer,Y.x+cam.x*Y.gez+A.t[1]*Y.w,Y.y+A.t[2]*Y.h);gl.uniform1f(U.z,cam.z);gl.uniform1f(U.odak,ODAK);gl.uniform1f(U.t,t%900);gl.uniform4fv(U.kip,h.kip);gl.uniform3fv(U.isik,h.isik||[0,0,0]);gl.uniform1f(U.ates,h.ates);gl.drawArrays(gl.TRIANGLES,0,3);
 for(var i=0;i<KIS.length;i++){var k=KIS[i];k.e.style.translate=(cam.x*(g*(k.d-ODAK)*1.25+Y.gez*.35)).toFixed(1)+'px '+(cam.y*g*.4*(k.d-ODAK)).toFixed(1)+'px';}
 tozCiz(t,dt,g);}
/* öndeki kişiler (haydutlar, muhafızlar) kendi derinliğinde kayar, ayaklarının altında yumuşak gölge durur */
function kisiBul(){KIS.forEach(function(k){k.e.style.translate='';});KIS=[];/* konuşan kişi ve önündeki eşya: masa resmin içindeyse onunla aynı hızda kayar */if(A.e.classList&&A.e.classList.contains('fon68')){var bo=A.e.parentElement.querySelector('.boy68'),oe=bo&&bo.querySelector('.on99'),q=A.r99?A.r99.split(',').map(Number):[],yk=q.length>4?(derin(q[4],q[5])-ODAK)/1.25:.24;if(bo&&bo.querySelector('.bdn99')){KIS.push({e:bo,d:ODAK+yk*.55});if(oe)KIS.push({e:oe,d:ODAK+yk*.45});}return;}if(!A.e.classList||!A.e.classList.contains('hy-f'))return;var s=A.e.parentElement;[].forEach.call(s.querySelectorAll(':scope>.hy-a,:scope>.hy-r,:scope>.ys-k'),function(e){var h=e.offsetHeight||0,b=h/(s.clientHeight||1),d=cl(.2+b*.55,.3,.8),g=e.previousElementSibling;KIS.push({e:e,d:d});
  if(h>40){if(!g||g.className!=='drn98g'){g=document.createElement('i');g.className='drn98g';e.before(g);}g.style.cssText='left:'+e.style.left+';width:'+Math.round(h*.62)+'px;height:'+Math.round(h*.1)+'px;z-index:'+(getComputedStyle(e).zIndex||1)+(e.classList.contains('hy-r')?';left:50%':'');KIS.push({e:g,d:d});}});}
/* ---- uçuşanlar ---- */
var TZ=[],P2=[],GK=[],PUFR={};
function puf(r){if(PUFR[r])return PUFR[r];var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d');for(var i=0;i<9;i++){var x=32+(R0()-.5)*22,y=32+(R0()-.5)*22,q=g.createRadialGradient(x,y,0,x,y,20);q.addColorStop(0,'rgba('+r+',.3)');q.addColorStop(1,'rgba('+r+',0)');g.fillStyle=q;g.fillRect(0,0,64,64);}return PUFR[r]=c;}
function derin(x,y){var d=A.o.dv;return d[(cl(Math.floor(y*KARE),0,KARE-1)*KARE+cl(Math.floor(x*KARE),0,KARE-1))*4]/255;}
function tozKur(){TZ=[];P2=[];GK=[];if(typeof CFG!=='undefined'&&CFG.fx==='o')return;var az=cl(W*H/(400*600),.3,1);A.h.hava.forEach(function(q){for(var i=0;i<q[1]*az;i++)TZ.push({t:q[0],r:q[2],x:R0(),y:R0(),d:q[0]==='kar'||q[0]==='yagmur'?.15+Math.pow(R0(),1.6)*1.6:.15+R0()*R0()*1.4,f:R0()*7,h:.7+R0()*.6});});
 if(A.h.gok)for(var i=0,n=0;i<A.h.gok[1]*4&&n<A.h.gok[1];i++){var x=R0(),y=R0()*A.t[2];if(derin(x,y)>.07)continue;n++;GK.push({t:A.h.gok[0],x:x,y:y,f:R0()*7,h:(R0()<.5?-1:1)*(.01+R0()*.014),b:.6+R0()*.7});}}
function tozCiz(t,dt,q){tx.clearRect(0,0,W,H);var i,p,x,y,k,b,s,o,olk=cl(Math.min(W/390,H/300),.55,1.5);
 for(i=0;i<GK.length;i++){p=GK[i];if(p.t==='yildiz'){o=ekran(p.x,p.y,.02);tx.globalAlpha=.2+.6*Math.pow(Math.sin(t*(.8+p.b)+p.f),2);tx.fillStyle='#dfe8ff';tx.fillRect(o[0],o[1],p.b*1.6,p.b*1.6);continue;}
  p.x+=p.h*dt;if(p.x>1.08)p.x=-.08;if(p.x<-.08)p.x=1.08;if(derin(cl(p.x,0,.99),p.y)>.1)continue;o=ekran(p.x,p.y+Math.sin(t*.5+p.f)*.008,.05);x=o[0];y=o[1];b=p.b*6*olk;k=Math.sin(t*(p.t==='karga'?7:5)+p.f)*(Math.sin(t*.4+p.f)>-.3?1:.15);tx.globalAlpha=.8;tx.strokeStyle=p.t==='karga'?'#17130f':'#f7f6f1';tx.lineWidth=b*.22;tx.lineCap='round';tx.beginPath();tx.moveTo(x-b,y-k*b*.55);tx.quadraticCurveTo(x-b*.45,y-b*.35-k*b*.2,x,y);tx.quadraticCurveTo(x+b*.45,y-b*.35-k*b*.2,x+b,y-k*b*.55);tx.stroke();}
 if(typeof CFG==='undefined'||CFG.fx!=='o')A.h.kay.forEach(function(a){if(P2.length<90&&R0()<a[3]*dt){if(a[0]==='kor')P2.push({t:'kor',x:a[1]+(R0()-.5)*.03,y:a[2],d:derin(a[1],a[2]),b:a[4],vx:(R0()-.5)*.05,vy:-(.05+R0()*.1),a:0,o:.7+R0()*1.2,f:R0()*7});else P2.push({t:'duman',x:a[1]+(R0()-.5)*.02,y:a[2],d:derin(a[1],a[2]),b:a[4],r:a[5],al:a[6],vx:.01+R0()*.012,vy:-.03-R0()*.018,a:0,o:4.5+R0()*2.5});}});
 for(i=P2.length-1;i>=0;i--){p=P2[i];p.a+=dt;if(p.a>p.o){P2.splice(i,1);continue;}k=p.a/p.o;p.x+=(p.vx+(p.t==='kor'?Math.sin(t*3+p.f)*.015:0))*dt;p.y+=p.vy*dt;o=ekran(p.x,p.y,p.d);
  if(p.t==='kor'){tx.globalCompositeOperation='lighter';tx.globalAlpha=(1-k)*(.7+.3*Math.sin(t*20+p.f));tx.fillStyle=k<.35?'#ffe2a0':'#ff8a2c';b=(1+p.b*1.2)*(1-k*.45)*olk;tx.beginPath();tx.arc(o[0],o[1],b,0,7);tx.fill();tx.globalCompositeOperation='source-over';}
  else{s=Y.h*(.04+.14*k)*p.b;tx.globalAlpha=p.al*Math.min(1,k*5)*(1-k)*2.2;tx.drawImage(puf(p.r),o[0]-s/2,o[1]-s/2,s,s);}}
 for(i=0;i<TZ.length;i++){p=TZ[i];if(p.t==='kar'){p.y+=dt*(.06+.11*p.d)*p.h;p.x+=dt*(.02*Math.sin(t*.8+p.f)+.025*p.d);}else if(p.t==='yagmur'){p.y+=dt*(1+.8*p.d);p.x-=dt*.09;}else if(p.t==='yaprak'){p.y+=dt*(.035+.04*p.d)*p.h;p.x+=dt*(.05*Math.sin(t*1.1+p.f)+.02);}else{p.y-=dt*.012*(.4+p.d);p.x+=dt*.01*Math.sin(t*.6+p.f);}
  p.x-=Math.floor(p.x);p.y-=Math.floor(p.y);s=W*1.2;x=((p.x*s+cam.x*(q*(p.d-ODAK)+Y.gez*(.3+p.d*.5)))%s+s)%s-W*.1;y=p.y*(H+30)-15+cam.y*q*.55*(p.d-ODAK);
  if(p.t==='kar'){tx.globalAlpha=p.d>1.1?.5:.85;tx.fillStyle='#f4f8ff';tx.beginPath();tx.arc(x,y,(.6+p.d*1.9)*olk,0,7);tx.fill();}
  else if(p.t==='yagmur'){tx.globalAlpha=.3;tx.strokeStyle='#c8d6e2';tx.lineWidth=.5+p.d*.5;tx.beginPath();tx.moveTo(x,y);tx.lineTo(x-1.6-p.d*1.4,y+(8+p.d*12)*olk);tx.stroke();}
  else if(p.t==='yaprak'){b=(2.6+p.d*4.4)*olk;tx.save();tx.translate(x,y);tx.rotate(p.f+t*.9*p.h);tx.scale(1,.35+.6*Math.abs(Math.sin(t*1.7+p.f)));tx.globalAlpha=.9;tx.fillStyle=['#b06a22','#c98a2e','#7d8a35'][Math.floor(p.f)%3];tx.beginPath();tx.moveTo(-b,0);tx.quadraticCurveTo(0,-b*.75,b,0);tx.quadraticCurveTo(0,b*.75,-b,0);tx.fill();tx.restore();}
  else{tx.globalAlpha=(.22+.28*Math.pow(Math.sin(t+p.f),2))*(p.d>1?.5:1);tx.fillStyle='rgb('+p.r+')';tx.beginPath();tx.arc(x,y,(.7+p.d*2.1)*olk,0,7);tx.fill();}}
 tx.globalAlpha=1;}
/* ---- döngü ---- */
var onc=0,say=0,sure=0,yavas=0;
function kamera(t,dt){var bos=!bas&&t-son>1.3,sx=bos?Math.sin(t*(Y.gez>W*.1?.24:.5))*(Y.gez>W*.1?.7:.55):hed.x,sy=bos?Math.sin(t*.37+1)*.35:hed.y,h=Math.min(1,dt*(bas?8:2));cam.x+=(sx-cam.x)*h;cam.y+=(sy-cam.y)*h;}
function dongu(ms){don=0;if(!A)return;if(!cv.isConnected){iste();don=requestAnimationFrame(dongu);return;}don=requestAnimationFrame(dongu);var t=ms/1000,dt=Math.min(.05,t-onc);onc=t;if(dt<=0||!gl)return;
 kamera(t,dt);if(A.yr){A.z0+=dt;cam.z=Math.min(1.1,A.z0*.62);cam.y=Math.sin(A.z0*8)*.35;}ciz(t,dt);
 say++;sure+=dt;if(sure>1.5){var f=say/sure;say=sure=0;if(f<42&&!document.hidden){if(++yavas>1){yavas=0;if(coz>.55){coz*=.8;olc();/* tuval silindi: aynı karede yeniden çiz, siyah kalmasın */ciz(t,0);}else if(f<24)BIT=1,birak();}}else yavas=0;}}
addEventListener('pointerdown',function(e){bas={x:e.clientX,y:e.clientY,a:cam.x,b:cam.y};hed.x=cam.x;hed.y=cam.y;},{passive:true,capture:true});
addEventListener('pointermove',function(e){if(bas){hed.x=cl(bas.a+(e.clientX-bas.x)/innerWidth*2.6,-1,1);hed.y=cl(bas.b+(e.clientY-bas.y)/innerHeight*3,-1,1);}else if(e.pointerType==='mouse'){hed.x=cl(1-e.clientX/innerWidth*2,-1,1);hed.y=cl(1-e.clientY/innerHeight*2,-1,1);}else return;son=performance.now()/1000;},{passive:true,capture:true});
['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){if(bas){bas=null;son=performance.now()/1000;}},{passive:true,capture:true});});
/* telefonu eğme: izin istemeyen telefonlarda (Android) kendiliğinden çalışır */
if(window.DeviceOrientationEvent&&!DeviceOrientationEvent.requestPermission){var g0=null,b0=null;addEventListener('deviceorientation',function(e){if(e.gamma==null||bas)return;if(g0==null){g0=e.gamma;b0=e.beta;}var x=e.gamma-g0,y=e.beta-b0;g0+=x*.02;b0+=y*.02;if(Math.abs(x)+Math.abs(y)<1.2)return;hed.x=cl(x/16,-1,1);hed.y=cl(y/20,-1,1);son=performance.now()/1000;},{passive:true});}
/* ---- bağlantı: her çizimden sonra hemen (tuval yeni sahneye aynı karede taşınır), açılan pencereler için gözcü ---- */
var tkr=0;if(typeof render==='function'){var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(A||document.querySelector(SEC.slice(6).join(',')))tara();}catch(e){if(window.console)console.error('drn98',e);}/* tekYap bazı resimleri çizimden sonra yerine koyar: bir daha bakılır */if(!tkr)tkr=setTimeout(function(){tkr=0;iste();setTimeout(iste,450);},130);return x;};}
new MutationObserver(function(L){for(var i=0;i<L.length;i++){var m=L[i];if(m.target===toz||m.target===cv)continue;iste();return;}}).observe(document.body,{childList:true});
addEventListener('resize',iste);document.addEventListener('visibilitychange',iste);document.addEventListener('click',function(){setTimeout(iste,60);setTimeout(iste,420);},{passive:true});setTimeout(iste,300);
var st=document.createElement('style');st.textContent=/* .999: opak WebGL tuvalini tarayıcı kestirmeden basınca lordla konuşmada yarısı siyah kalıyordu */'.drn98{opacity:.999}.drn98,.drn98t{position:absolute;display:block;pointer-events:none;margin:0!important;max-width:none!important;max-height:none!important;border:0!important;border-radius:inherit;z-index:0}.drn98v{animation:none!important;transform:none!important}.g94>.yz,.g94>.kv{z-index:2}'+
'.drn98g{position:absolute;bottom:1%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(0,0,0,.66),rgba(0,0,0,.34) 45%,transparent);pointer-events:none}#yr67 i.drn98v{inset:0}.gs179z>.drn98,.gs179y>.drn98,.gs179z>.drn98t,.gs179y>.drn98t{z-index:0}';document.head.appendChild(st);
window.__dr98={tara:tara,iste:iste,acik:acik,T:T,ad:function(u){var m=AD.exec(u||'');return m&&T[m[1]]?m[1]:'';},harita:harita,get A(){return A;},cam:cam,ODAK:ODAK};
})();
