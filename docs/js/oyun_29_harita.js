/* ================= ADIM 29: WEBGL HARİTA =================
   Dünya haritası artık WebGL ile (PixiJS) çizilir; eski SVG harita kaldırıldı.
   Oyun mantığına (S.hedef, S.hedefYer, S.aktif, yolaBasla, olaylar) dokunulmaz: yalnız çizim değişti.
   • Kalıcı bir tuval (#glm) her render'dan sonra yeni .harkap içine taşınır; harita dışında durur.
   • Şehir, yer, ordu, kervan ve haydut verileri oyun durumundan okunur; dokunuşlar eski tıklama
     yollarına (data-c, data-y, data-np) sentetik tıklama olarak gider.
   • Atlı ve gemi, pürüzsüz kara yolu üzerinde S.aktif.p ilerlemesini izler; denize girerken attan inip gemiye biner. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__gl29||typeof CITIES==='undefined')return;window.__gl29=1;
var WW=320,WH=190,TX=4096,TY=2432,KS=TX/WW;
var MASKE=null,GW=640,GH=380,GN=GW*GH,SU,ENG,DW,aG,aS,aP,aC,aSt=0,gridHazir=false;
function gridKur(){if(gridHazir)return;gridHazir=true;
  var b=atob(window.GL_SU||''),i,x,y,dx,dy,nx,ny,m;MASKE=new Uint8Array(b.length);for(i=0;i<b.length;i++)MASKE[i]=b.charCodeAt(i);
  SU=new Uint8Array(GN);ENG=new Uint8Array(GN);DW=new Uint8Array(GN);aG=new Float32Array(GN);aS=new Int32Array(GN);aP=new Int32Array(GN);aC=new Int32Array(GN);
  for(i=0;i<GN;i++)SU[i]=(MASKE[i>>3]>>(7-(i&7)))&1;
  for(y=0;y<GH;y++)for(x=0;x<GW;x++){if(SU[y*GW+x]){for(dy=-1;dy<=1;dy++)for(dx=-1;dx<=1;dx++){nx=x+dx;ny=y+dy;if(nx>=0&&ny>=0&&nx<GW&&ny<GH)ENG[ny*GW+nx]=1;}}}
  for(i=0;i<GN;i++)DW[i]=ENG[i]?0:9;
  for(y=0;y<GH;y++)for(x=0;x<GW;x++){i=y*GW+x;m=DW[i];if(x>0)m=Math.min(m,DW[i-1]+1);if(y>0){m=Math.min(m,DW[i-GW]+1);if(x>0)m=Math.min(m,DW[i-GW-1]+1);if(x<GW-1)m=Math.min(m,DW[i-GW+1]+1);}DW[i]=m;}
  for(y=GH-1;y>=0;y--)for(x=GW-1;x>=0;x--){i=y*GW+x;m=DW[i];if(x<GW-1)m=Math.min(m,DW[i+1]+1);if(y<GH-1){m=Math.min(m,DW[i+GW]+1);if(x<GW-1)m=Math.min(m,DW[i+GW+1]+1);if(x>0)m=Math.min(m,DW[i+GW-1]+1);}DW[i]=m;}
}
function denizMi(x,y){var ix=Math.max(0,Math.min(639,(x*2)|0)),iy=Math.max(0,Math.min(379,(y*2)|0)),i=iy*640+ix;return (MASKE[i>>3]>>(7-(i&7)))&1;}

function hucre(x,y){return Math.max(0,Math.min(GH-1,(y*2)|0))*GW+Math.max(0,Math.min(GW-1,(x*2)|0));}
function uzunluk(p){var s=0;for(var i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s;}
function yakin(x,y,a,b,r){return Math.hypot(x-a[0],y-a[1])<r||Math.hypot(x-b[0],y-b[1])<r;}
function ptsKotu(pts,A,B){for(var i=0;i<pts.length;i++){var p=pts[i],q=pts[i-1]||p;for(var s=0;s<2;s++){var x=s?(p[0]+q[0])/2:p[0],y=s?(p[1]+q[1])/2:p[1];if(yakin(x,y,A,B,1.3))continue;if(ENG[hucre(x,y)])return true;}}return false;}
function netMi(ax,ay,bx,by,temiz){var A=[ax,ay],B=[bx,by],L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(L/.25));
  for(var i=0;i<=n;i++){var t=i/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;if(yakin(x,y,A,B,1.4))continue;var c=hucre(x,y);if(ENG[c]||(temiz&&DW[c]<2))return false;}return true;}
function serbestHucre(cx,cy,blk){if(!blk[cy*GW+cx])return cy*GW+cx;
  for(var r=1;r<=12;r++){var best=-1,bd=1e9;for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;var nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;
    if(!blk[ny*GW+nx]){var d=dx*dx+dy*dy;if(d<bd){bd=d;best=ny*GW+nx;}}}if(best>=0)return best;}return -1;}
var DX8=[1,-1,0,0,1,1,-1,-1],DY8=[0,0,1,-1,1,-1,1,-1];
function chaikin(p,n){for(var k=0;k<n;k++){var q=[p[0]];for(var i=0;i<p.length-1;i++){var a=p[i],b=p[i+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}q.push(p[p.length-1]);p=q;}return p;}
function landPath(x1,y1,x2,y2,gevsek){
  var blk=gevsek?SU:ENG,c1=hucre(x1,y1),c2=hucre(x2,y2),s=serbestHucre(c1%GW,(c1/GW)|0,blk),t=serbestHucre(c2%GW,(c2/GW)|0,blk);if(s<0||t<0)return null;
  var sx=s%GW,sy=(s/GW)|0,tx=t%GW,ty=(t/GW)|0,pad=60,bx0=Math.max(0,Math.min(sx,tx)-pad),bx1=Math.min(GW-1,Math.max(sx,tx)+pad),by0=Math.max(0,Math.min(sy,ty)-pad),by1=Math.min(GH-1,Math.max(sy,ty)+pad);
  aSt++;var hf=[],hi=[];
  function push(f,i){var k=hf.length;hf.push(f);hi.push(i);while(k>0){var p=(k-1)>>1;if(hf[p]<=hf[k])break;var tf=hf[p];hf[p]=hf[k];hf[k]=tf;var ti=hi[p];hi[p]=hi[k];hi[k]=ti;k=p;}}
  function pop(){var top=hi[0],lf=hf.pop(),li=hi.pop();if(hf.length){hf[0]=lf;hi[0]=li;var k=0,n=hf.length;for(;;){var l=2*k+1,r=l+1,m=k;if(l<n&&hf[l]<hf[m])m=l;if(r<n&&hf[r]<hf[m])m=r;if(m===k)break;var tf=hf[m];hf[m]=hf[k];hf[k]=tf;var ti=hi[m];hi[m]=hi[k];hi[k]=ti;k=m;}}return top;}
  function h(i){var dx=Math.abs((i%GW)-tx),dy=Math.abs(((i/GW)|0)-ty);return dx+dy-.586*Math.min(dx,dy);}
  aG[s]=0;aS[s]=aSt;aP[s]=-1;push(h(s),s);var bulundu=false;
  while(hf.length){var i=pop();if(aC[i]===aSt)continue;aC[i]=aSt;if(i===t){bulundu=true;break;}
    var x=i%GW,y=(i/GW)|0;
    for(var d=0;d<8;d++){var nx=x+DX8[d],ny=y+DY8[d];if(nx<bx0||nx>bx1||ny<by0||ny>by1)continue;var ni=ny*GW+nx;if(blk[ni]||aC[ni]===aSt)continue;
      var w=DW[ni],c=(d>3?1.414:1)*(1+(w<6?(6-w)*.5:0)),ng=aG[i]+c;if(aS[ni]!==aSt||ng<aG[ni]){aS[ni]=aSt;aG[ni]=ng;aP[ni]=i;push(ng+h(ni),ni);}}}
  if(!bulundu)return null;
  var raw=[],c=t;while(c!==-1){raw.push([((c%GW)+.5)/2,(((c/GW)|0)+.5)/2]);c=aP[c];}raw.reverse();
  raw=[[x1,y1]].concat(raw).concat([[x2,y2]]);
  // sadeleştir: sahilden uzak ve düz giden en uzun doğrular
  var out=[raw[0]],i0=0,n=raw.length;
  while(i0<n-1){var j2=n-1;while(j2>i0+1&&!netMi(raw[i0][0],raw[i0][1],raw[j2][0],raw[j2][1],true))j2--;out.push(raw[j2]);i0=j2;}
  // yumuşat: Catmull-Rom
  var sp=[out[0]],A=[x1,y1],B=[x2,y2],kotu=false;
  for(var k=0;k<out.length-1;k++){var p0=out[Math.max(0,k-1)],p1=out[k],p2=out[k+1],p3=out[Math.min(out.length-1,k+2)],L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),m=Math.max(2,Math.ceil(L/.7));
    for(var q=1;q<=m;q++){var u=q/m,u2=u*u,u3=u2*u,px=.5*((2*p1[0])+(-p0[0]+p2[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*u3),py=.5*((2*p1[1])+(-p0[1]+p2[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*u3);sp.push([px,py]);}}
  if(ptsKotu(sp,A,B))sp=chaikin(raw,2);
  return sp;
}
function stubYol(ax,ay,bx,by){if(Math.hypot(bx-ax,by-ay)<.4||netMi(ax,ay,bx,by,false))return[[ax,ay],[bx,by]];return landPath(ax,ay,bx,by)||landPath(ax,ay,bx,by,true)||[[ax,ay],[bx,by]];}
  function dug(x,y){for(var i=0;i<dugum.length;i++){var dx=dugum[i][0]-x,dy=dugum[i][1]-y;if(dx*dx+dy*dy<0.16)return i;}dugum.push([x,y]);komsu.push([]);return dugum.length-1;}
  function kenarEkle(a,b,deniz){if(a===b)return;var d=Math.hypot(dugum[a][0]-dugum[b][0],dugum[a][1]-dugum[b][1]);var k={a:a,b:b,d:d,deniz:deniz};kenar.push(k);komsu[a].push(k);komsu[b].push(k);}
  function enYakinDugum(x,y){var en=0,ed=1e9;for(var i=0;i<dugum.length;i++){var d=Math.hypot(dugum[i][0]-x,dugum[i][1]-y);if(d<ed){ed=d;en=i;}}return{i:en,d:ed};}
  function egriKur(){
    kenar.forEach(function(k){var A=dugum[k.a],B=dugum[k.b],L=k.d||1;k.ux=(B[0]-A[0])/L;k.uy=(B[1]-A[1])/L;});
    function tang(n,k){var ox=k.a===n?k.ux:-k.ux,oy=k.a===n?k.uy:-k.uy,best=null,bd=1;
      komsu[n].forEach(function(e){if(e===k||e.deniz)return;var ex=e.a===n?e.ux:-e.ux,ey=e.a===n?e.uy:-e.uy,d=ox*ex+oy*ey;if(d<bd){bd=d;best=[ex,ey];}});
      if(best&&bd<-.35){var tx=ox-best[0],ty=oy-best[1],l=Math.hypot(tx,ty)||1;return[tx/l,ty/l];}return[ox,oy];}
    kenar.forEach(function(k){var A=dugum[k.a],B=dugum[k.b],L=k.d||1,n=Math.max(5,Math.ceil(L/1.0)),pts=[];
      if(k.deniz){for(var i=0;i<=n;i++){var t=i/n;pts.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]);}k.pts=pts;return;}
      var Ta=tang(k.a,k),Tb=tang(k.b,k),m0=[Ta[0]*L*.9,Ta[1]*L*.9],m1=[-Tb[0]*L*.9,-Tb[1]*L*.9],hs=(((k.a+1)*73856093)^((k.b+1)*19349663))>>>0,bow=(((hs%1000)/1000)-.5)*Math.min(3.2,L*.26),px=-k.uy,py=k.ux;
      for(var i=0;i<=n;i++){var t=i/n,t2=t*t,t3=t2*t,h00=2*t3-3*t2+1,h10=t3-2*t2+t,h01=-2*t3+3*t2,h11=t3-t2,s=Math.sin(Math.PI*t)*bow;
        pts.push([h00*A[0]+h10*m0[0]+h01*B[0]+h11*m1[0]+px*s,h00*A[1]+h10*m0[1]+h01*B[1]+h11*m1[1]+py*s]);}
      k.pts=pts;
      if(ptsKotu(pts,A,B)){var lp=landPath(A[0],A[1],B[0],B[1])||landPath(A[0],A[1],B[0],B[1],true);
        if(lp){k.pts=lp;k.d=uzunluk(lp);egriS.d++;}else{k.deniz=true;k.pts=[];for(var i2=0;i2<=n;i2++){var t2=i2/n;k.pts.push([A[0]+(B[0]-A[0])*t2,A[1]+(B[1]-A[1])*t2]);}egriS.f++;}}
    });
  }
  
  function yol(a,b,denizOk){
    var N=dugum.length,dist=new Array(N).fill(1e9),onc=new Array(N).fill(-1),ked=new Array(N).fill(null),kul=new Array(N).fill(false);dist[a]=0;
    for(var it=0;it<N;it++){var u=-1,m=1e9;for(var i=0;i<N;i++)if(!kul[i]&&dist[i]<m){m=dist[i];u=i;}if(u<0||u===b)break;kul[u]=true;
      komsu[u].forEach(function(k){if(k.deniz&&!denizOk)return;var v=k.a===u?k.b:k.a;var nd=dist[u]+k.d;if(nd<dist[v]){dist[v]=nd;onc[v]=u;ked[v]=k;}});}
    if(dist[b]>=1e9)return null;var idx=[],c=b;while(c!==-1){idx.push(c);c=onc[c];}idx.reverse();
    var pts=[dugum[idx[0]]],sea=[];for(var j=1;j<idx.length;j++){var e=ked[idx[j]],ep=e.pts;if(e.a!==idx[j-1])ep=ep.slice().reverse();for(var q=1;q<ep.length;q++){pts.push(ep[q]);sea.push(!!e.deniz);}}pts.sea=sea;return pts;
  }
  function uzun(p){var s=0;for(var i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s;}
  function Rota(p,s){this.p=p;this.s=s||null;this.c=[0];for(var i=1;i<p.length;i++)this.c.push(this.c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));this.L=this.c[this.c.length-1];}
  Rota.prototype.at=function(d){d=Math.max(0,Math.min(this.L,d));var i=1;while(i<this.c.length-1&&this.c[i]<d)i++;var a=this.p[i-1],b=this.p[i]||a,s=this.c[i]-this.c[i-1]||1,t=(d-this.c[i-1])/s;
    return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),sea:this.s?!!this.s[i-1]:false};};
/* ---------- rota planı (oyunun düz çizgisi yerine pürüzsüz kara yolu) ---------- */
function yakinDugumler(x,y,k){var L=[];for(var i=0;i<dugum.length;i++)L.push({i:i,d:Math.hypot(dugum[i][0]-x,dugum[i][1]-y)});L.sort(function(a,b){return a.d-b.d;});return L.slice(0,k);}
function planRota(ox,oyy,tx,ty,hedefN,denizTercih,serbest){
  var sAd=serbest?yakinDugumler(ox,oyy,4):[enYakinDugum(ox,oyy)],eN=hedefN!=null?{i:hedefN,d:Math.hypot(dugum[hedefN][0]-tx,dugum[hedefN][1]-ty)}:enYakinDugum(tx,ty);
  var ad=[],yp=null,dn=false;
  sAd.forEach(function(sN){var yp=null,dn=false;
  if(denizTercih){yp=yol(sN.i,eN.i,true);dn=!!(yp&&yp.sea.some(function(v){return v;}));if(!yp){yp=yol(sN.i,eN.i,false);dn=false;}}
  else{yp=yol(sN.i,eN.i,false);if(!yp){yp=yol(sN.i,eN.i,true);dn=!!yp;}}
  if(yp){var y0=yp[0],y1=yp[yp.length-1],Sb=stubYol(ox,oyy,y0[0],y0[1]),E=stubYol(y1[0],y1[1],tx,ty),pts=Sb.slice(),sea=[],i;
    for(i=1;i<Sb.length;i++)sea.push(false);
    for(i=1;i<yp.length;i++)pts.push(yp[i]);sea=sea.concat(yp.sea);
    for(i=1;i<E.length;i++){pts.push(E[i]);sea.push(false);}
    ad.push({pts:pts,sea:sea,L:uzun(pts),cost:uzun(yp)+(uzun(Sb)+uzun(E))*1.6,gemi:dn,yp:yp});}});
  yp=ad.length?ad[0].yp:null;
  var d=Math.hypot(tx-ox,ty-oyy);
  if(!denizTercih&&!denizMi(tx,ty)&&d>.3&&(!yp||d<18)){var lp=landPath(ox,oyy,tx,ty);if(lp){var ls=[];for(var li=1;li<lp.length;li++)ls.push(false);ad.push({pts:lp,sea:ls,L:uzun(lp),cost:uzun(lp)*1.6,gemi:false});}}
  if(!ad.length)return null;ad.sort(function(a,b){return a.cost-b.cost;});return ad[0];}
var RC=(typeof WeakMap!=='undefined')?new WeakMap():null;
function aktifRota(a){var r=RC&&RC.get(a);if(r&&r.fx===!!a.fromXY)return r;
  var A=a.fromXY||CITIES[a.from],B=hedefXY(a),hn=(!a.nokta&&!a.yer&&sehir[a.to])?sehir[a.to].n:null,pl=null;
  try{pl=planRota(A.x,A.y,B.x,B.y,hn,!!a.deniz,!!a.fromXY);}catch(e){}
  r=pl?new Rota(pl.pts,pl.sea):new Rota([[A.x,A.y],[B.x,B.y]],[!!a.deniz]);
  r.fx=!!a.fromXY;if(RC)RC.set(a,r);return r;}
function oyuncuKonum(){var P0=null;try{P0=S.poz218||CITIES[S.sehir];}catch(e){}return P0||{x:160,y:95};}
var dugum=[],kenar=[],komsu=[],sehir={},sehirler=[],egriS={d:0,f:0},grafHazir=false;
function grafKur(){if(grafHazir)return;gridKur();grafHazir=true;
  ROADS.forEach(function(r){var A=CITIES[r[0]],B=CITIES[r[1]];if(!A||!B)return;var dn=0;try{dn=DENIZ_YOL.indexOf(yolAnahtar(r[0],r[1]))>=0?1:0;}catch(e){}kenarEkle(dug(A.x,A.y),dug(B.x,B.y),dn);});
  Object.keys(CITIES).forEach(function(k){var C=CITIES[k],c={id:k,ad:C.ad,x:C.x,y:C.y,big:(CITY_EK[k]&&CITY_EK[k].b>=3)?1:0};
    var en=-1,ed=1e9;for(var i=0;i<dugum.length;i++){var d=Math.hypot(dugum[i][0]-c.x,dugum[i][1]-c.y);if(d<ed){ed=d;en=i;}}
    var n;if(ed<2.6)n=en;else{n=dug(c.x,c.y);kenarEkle(n,en,0);}c.n=n;sehir[k]=c;sehirler.push(c);});
  egriKur();}

var host=null,G=null;
function kur(){
  var P=window.PIXI;if(!P||!window.GL_ZEMIN)return null;
  /* 3 boyutlu harita (oyun_29_harita3b): açıksa bu sahne kurulur ve yürür ama basılmaz; her karede yerleri B3 okur ve çizer */
  var H3=!!(window.__h3b&&window.__h3b.olur()&&window.__h3b.hazir()),B3=null;
  grafKur();
  var DPR=Math.min(window.devicePixelRatio||1,2);
  var W=Math.max(1,host.clientWidth||innerWidth),H=Math.max(1,host.clientHeight||innerHeight);
  var app=new P.Application({width:W,height:H,antialias:false,autoDensity:true,resolution:DPR,backgroundColor:0x0b1a24,powerPreference:'high-performance',autoStart:false});
  host.appendChild(app.view);app.view.style.cssText='display:block;width:100%;height:100%;touch-action:none';
  var tuval=host;
  /* telefon arka planda ekran kartı belleğini silerse bir kez çizilen dokular (bayrak, halka, atlı) boş döner: harita baştan kurulur */
  app.view.addEventListener('webglcontextrestored',function(){setTimeout(function(){yenidenKur(app);},0);});
  var DIL=function(x){return window.__dil?window.__dil.cevir(x):x;};
  var FONT=(function(){try{return getComputedStyle(document.body).fontFamily||'Georgia, serif';}catch(e){return 'Georgia, serif';}})();
  var world=new P.Container();app.stage.addChild(world);
  var cam={x:0,y:0,z:H3?42:25,zmin:1,zmax:H3?100:56};
  var tex=H3?P.Texture.WHITE:P.Texture.from(window.GL_ZEMIN,{mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR});
  var taban=new P.Sprite(tex);taban.scale.set(1/KS);world.addChild(taban);
  /* yakında zemin resmi bulanıklaşır: üstüne ince boya dokusu biner (256'lık karo, zoomla belirir) */
  var doku=null;if(P.TilingSprite&&!H3){(function(){var n=256,c=document.createElement('canvas');c.width=c.height=n;var g=c.getContext('2d'),im=g.createImageData(n,n),d=im.data,i,q=1234567,r=function(){q=(q*16807)%2147483647;return q/2147483647;};
    for(i=0;i<n*n;i++){var v=214+r()*41;d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v;d[i*4+3]=255;}g.putImageData(im,0,0);
    for(i=0;i<900;i++){var x=r()*n,y=r()*n,l=3+r()*9,e=-.5+r()*.5,b=r()<.5;g.strokeStyle=b?'rgba(120,116,100,'+(.12+r()*.2)+')':'rgba(255,255,255,'+(.15+r()*.3)+')';g.lineWidth=.6+r();
      for(var ox=-n;ox<=n;ox+=n)for(var oy1=-n;oy1<=n;oy1+=n){if(x+ox<-14||x+ox>n+14||y+oy1<-14||y+oy1>n+14)continue;g.beginPath();g.moveTo(x+ox,y+oy1);g.quadraticCurveTo(x+ox+l*.5,y+oy1+e*l-1.5,x+ox+l,y+oy1+e*l);g.stroke();}}
    doku=new P.TilingSprite(P.Texture.from(c,{mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR}),WW,WH);doku.tileScale.set(1/32);doku.blendMode=P.BLEND_MODES.MULTIPLY;world.addChild(doku);})();}
  /* üretilen dünya (oyun_29_dolgu): zemini o çizer, ağaç, köy ve kaleleri o koyar. Kurulamazsa harita eskisi gibidir */
  var UR=null;if(window.__ur29&&P.Mesh&&!H3)try{UR=__ur29.kur({P:P,app:app,world:world,cam:cam,tex:tex,SU:SU,GW:GW,GH:GH,kenar:kenar,sehirler:sehirler,denizMi:denizMi,font:FONT,efekt:!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches),
    nehir:NEHIRLER.map(function(p){return chaikin(p.map(function(q){return [HX(q[0]),HY(q[1])];}),2);}),etiket:function(){return kaleEt;}});taban.visible=false;if(doku){doku.visible=false;doku=null;}}catch(e){UR=null;taban.visible=true;if(window.console)console.error('ur29',e);}
  var kaleEt=new P.Container();
  /* siyasi parseller ve mevsim: kara maskesiyle kırpılır */
  var parselKap=new P.Container();world.addChild(parselKap);
  var sezonG=new P.Graphics();parselKap.addChild(sezonG);
  var parselG=new P.Graphics();parselKap.addChild(parselG);
  var maskC=document.createElement('canvas');maskC.width=GW;maskC.height=GH;
  (function(){var x=maskC.getContext('2d'),im=x.createImageData(GW,GH),d=im.data;for(var i=0;i<GN;i++){d[i*4]=d[i*4+1]=d[i*4+2]=255;d[i*4+3]=SU[i]?0:255;}x.putImageData(im,0,0);})();
  var maskSpr=new P.Sprite(P.Texture.from(maskC,{scaleMode:P.SCALE_MODES.LINEAR}));maskSpr.scale.set(WW/GW);maskSpr.renderable=false;world.addChild(maskSpr);parselKap.mask=maskSpr;
  var nehirG=new P.Graphics();world.addChild(nehirG);
  if(UR)world.addChild(UR.zemK,UR.incK);
  var bolgeKat=new P.Container();world.addChild(bolgeKat);

  /* ---------- oyun verisi ---------- */
  var KR={};Object.keys(KUL_RENK).forEach(function(k){KR[k]={renk:KUL_RENK[k],ad:(typeof KUL_AD!=='undefined'&&KUL_AD[k])||k};});
  KR.oyuncu={renk:'#f2c75c',ad:'Sen'};
  function krKod(k){return KR[k]?k:'osm';}
  function hex(s){return parseInt(String(s).replace('#',''),16);}

  function dokuYap(g,res){var t=app.renderer.generateTexture(g,{resolution:res||3,scaleMode:P.SCALE_MODES.LINEAR});g.destroy();return t;}
  function rng(seed){var s=seed%2147483647;if(s<=0)s+=2147483646;return function(){s=s*16807%2147483647;return (s-1)/2147483646;};}
  var INK=0x2a1b0c;
  /* bayrak (dalgalanan kısım ayrı sprite) */
  var bayrakT={};
  function bayrakDoku(renk,tur){var key=renk+'|'+tur;/* sayı+undefined NaN olup bütün bayrakları aynı renge düşürüyordu */if(bayrakT[key])return bayrakT[key];
    var g=new P.Graphics();
    if(tur==='kuru'){g.lineStyle(1,0x000000).beginFill(0x15100c).drawPolygon([0,-4.5,14,-4.5,11,0,14,4.5,0,4.5]).endFill();
      g.lineStyle(0).beginFill(0xf2e6c4).drawCircle(5.2,-.6,2.3).drawRect(4,.8,2.4,1.6).endFill();g.beginFill(0x15100c).drawCircle(4.4,-.9,.7).drawCircle(6.1,-.9,.7).endFill();}
    else{g.lineStyle(1,0x1a120a).beginFill(renk).drawPolygon([0,-4,13,-4,10,0,13,4,0,4]).endFill();g.lineStyle(0).beginFill(0xffffff,.28).drawRect(0,-4,13,2).endFill();}
    var t=dokuYap(g,3);bayrakT[key]=t;return t;}
  function bayrak(renk,tur){var s=new P.Sprite(bayrakDoku(renk,tur));s.anchor.set(0,.5);return s;}

  /* şehir ikonları */
  var STIL={osm:'i',saf:'i',kir:'i',mos:'o',ven:'v',alm:'k',ita:'k',fra:'k',leh:'k',oyuncu:'k'};
  function merlon(g,a,r,w,h){var cx=Math.cos(a)*r,cy=Math.sin(a)*r,c=Math.cos(a+1.5708),s=Math.sin(a+1.5708),dx=Math.cos(a),dy=Math.sin(a);
    g.drawPolygon([cx-c*w/2,cy-s*w/2,cx+c*w/2,cy+s*w/2,cx+c*w/2+dx*h,cy+s*w/2+dy*h,cx-c*w/2+dx*h,cy-s*w/2+dy*h]);}
  function minare(g,x,h,S,col){g.lineStyle(1,0x3a2a14).beginFill(0xf4ecd4).drawRect(x-1.7*S,-h,3.4*S,h+8*S).endFill();g.drawRect(x-2.7*S,-h*.58,5.4*S,1.6*S);
    g.beginFill(col).drawPolygon([x-2.3*S,-h,x,-h-7*S,x+2.3*S,-h]).endFill();}
  function sogan(g,x,yb,s,col){g.lineStyle(1,0x3a2a14).beginFill(col).moveTo(x-3.6*s,yb).bezierCurveTo(x-6.8*s,yb-5*s,x-1.2*s,yb-9*s,x,yb-14*s).bezierCurveTo(x+1.2*s,yb-9*s,x+6.8*s,yb-5*s,x+3.6*s,yb).closePath().endFill();
    g.lineStyle(1,0x3a2a14).moveTo(x,yb-14*s).lineTo(x,yb-18*s).moveTo(x-1.6*s,yb-16.4*s).lineTo(x+1.6*s,yb-16.4*s);}
  function sehirDoku(kod,buyuk){
    var g=new P.Graphics(),c=hex(KR[kod].renk),st=STIL[kod]||'k',R=buyuk?32:24,S=buyuk?1.28:1,r=rng(kod.charCodeAt(0)*31+kod.charCodeAt(1)*7+(buyuk?99:1));
    g.beginFill(0xf2e6c4,.22).drawCircle(0,0,R+7).endFill();
    g.beginFill(0x1a120a,.24).drawEllipse(0,R*.7,R*1.02,R*.3).endFill();
    g.lineStyle(0).beginFill(0xd8c594).drawCircle(0,0,R).endFill();
    g.beginFill(0xcbb680,.7).drawCircle(-R*.18,-R*.2,R*.7).endFill();
    // surlar
    g.lineStyle(3.6,0x40301a).drawCircle(0,0,R);g.lineStyle(2,0xb9a67e).drawCircle(0,0,R);
    g.lineStyle(.9,0x40301a).beginFill(0xcdbb90);var N=buyuk?22:15;for(var i=0;i<N;i++)merlon(g,i*6.2832/N,R+1,3.4,3.6);g.endFill();
    // evler
    var roof=[0xb5532e,0x9a4a2c,0xc2693a,0x8a4a30],wall=[0xeee0bc,0xe0cea2,0xf2e8cc];
    var hn=buyuk?17:9;g.lineStyle(.8,0x3a2a14);
    for(var h=0;h<hn;h++){var ring=h%2?.42:.7,a=h*2.399+r()*.5,x=Math.cos(a)*R*ring*(h%2?1:.95),y=Math.sin(a)*R*ring*.92+3;if(Math.hypot(x,y-3)<R*.3)continue;
      g.beginFill(wall[h%3]).drawRect(x-2.8,y-1.4,5.6,4.2).endFill();g.beginFill(roof[(h+((r()*4)|0))%4]).drawPolygon([x-3.6,y-1.4,x,y-5.2,x+3.6,y-1.4]).endFill();}
    // simge yapı
    if(st==='i'){
      g.lineStyle(1.2,0x3a2a14).beginFill(0xf4ecd4).drawRect(-8*S,-1*S,16*S,9*S).endFill();
      g.beginFill(0x58a2ac).moveTo(-8*S,-1*S).bezierCurveTo(-8*S,-14*S,8*S,-14*S,8*S,-1*S).closePath().endFill();
      g.beginFill(0x58a2ac).moveTo(-8*S,2*S).bezierCurveTo(-13*S,-3*S,-13*S,-3*S,-13*S,2*S).closePath().endFill();
      g.lineStyle(0).beginFill(0xe8c25a).drawRect(-.7,-19*S,1.4,6*S).drawCircle(0,-19.5*S,1.4).endFill();
      minare(g,-14*S,17*S,S,0x58a2ac);minare(g,14*S,17*S,S,0x58a2ac);
      if(buyuk){minare(g,-19.5*S,14*S,S,0x58a2ac);minare(g,19.5*S,14*S,S,0x58a2ac);}
    }else if(st==='o'){
      g.lineStyle(1.2,0x3a2a14).beginFill(0xf6efd8).drawRect(-9*S,0,18*S,9*S).endFill();g.beginFill(0x3c5aa0).drawRect(-1.8*S,3*S,3.6*S,6*S).endFill();
      sogan(g,0,0,1.5*S,0xe0b43c);sogan(g,-8*S,1,1*S,0x3c7a5a);sogan(g,8*S,1,1*S,0x3c7a5a);
      if(buyuk){sogan(g,-14*S,3,.8*S,0xc24a3a);sogan(g,14*S,3,.8*S,0xc24a3a);}
    }else if(st==='v'){
      g.lineStyle(1.2,0x3a2a14).beginFill(0xeee6d0).drawRect(-12*S,1*S,17*S,7*S).endFill();
      [-8,-2,4].forEach(function(x){g.beginFill(0xd9d4c0).moveTo((x-3.6)*S,1*S).bezierCurveTo((x-3.6)*S,-7*S,(x+3.6)*S,-7*S,(x+3.6)*S,1*S).closePath().endFill();});
      g.lineStyle(1.2,0x3a2a14).beginFill(0xc9654a).drawRect(7*S,-14*S,5*S,22*S).endFill();g.beginFill(0x6a9a7a).drawPolygon([6*S,-14*S,9.5*S,-23*S,13*S,-14*S]).endFill();
      g.lineStyle(0).beginFill(0xe8c25a).drawCircle(9.5*S,-23.6*S,1.3).endFill();
    }else{
      g.lineStyle(1.2,0x3a2a14).beginFill(0xf1e8cd).drawRect(-11*S,-1*S,15*S,9*S).endFill();g.beginFill(0xa5452e).drawPolygon([-12.2*S,-1*S,-3.5*S,-9*S,5.2*S,-1*S]).endFill();
      g.lineStyle(.9,0x3a2a14).beginFill(0x6f8fb8).drawCircle(-3.5*S,2.6*S,2.2*S).endFill();
      g.lineStyle(1.2,0x3a2a14).beginFill(0xf1e8cd).drawRect(5*S,-12*S,6*S,20*S).endFill();g.beginFill(0xa5452e).drawPolygon([4.2*S,-12*S,8*S,-23*S,11.8*S,-12*S]).endFill();
      if(buyuk){g.beginFill(0xf1e8cd).drawRect(-17*S,-6*S,5*S,14*S).endFill();g.beginFill(0xa5452e).drawPolygon([-17.8*S,-6*S,-14.5*S,-15*S,-11.2*S,-6*S]).endFill();}
    }
    // kuleler (başkentler)
    if(buyuk){for(var q=0;q<4;q++){var aa=.785+q*1.5708,tx=Math.cos(aa)*R,ty=Math.sin(aa)*R;
      g.lineStyle(1.2,0x3a2a14).beginFill(0xcdbb90).drawCircle(tx,ty,4.6).endFill();g.beginFill(c).drawPolygon([tx-5,ty-1.5,tx,ty-9,tx+5,ty-1.5]).endFill();}}
    // sancak direği
    var fx=-R*.66,fy=-R*.14,ph=(buyuk?20:15);g.lineStyle(1.5,0x1a120a).moveTo(fx,fy+3).lineTo(fx,fy-ph);
    var t=dokuYap(g,Math.max(3,Math.min(6,DPR*2)));t.__fx=fx;t.__fy=fy-ph+3;return t;
  }
  function gemiYap(govde,yelken,bayrakRenk,buyuk){var g=new P.Graphics(),S=buyuk?1.25:1;
    g.beginFill(0xffffff,.22).drawEllipse(0,12*S,24*S,3.4*S).endFill();
    g.lineStyle(1.4,INK).beginFill(govde).moveTo(-17*S,0).bezierCurveTo(-14*S,10*S,-8*S,12*S,0,12*S).bezierCurveTo(8*S,12*S,15*S,10*S,19*S,-2*S).lineTo(-17*S,0).closePath().endFill();
    g.lineStyle(0).beginFill(0xd9b86a).drawRect(-15*S,2*S,32*S,1.6*S).endFill();
    g.lineStyle(1.4,INK).moveTo(-5*S,0).lineTo(-5*S,-22*S).moveTo(7*S,0).lineTo(7*S,-18*S);
    g.lineStyle(1,INK).beginFill(yelken).drawPolygon([-4*S,-21*S,-4*S,-3*S,-17*S,-5*S]).endFill();
    g.beginFill(yelken).drawPolygon([8*S,-17*S,8*S,-2*S,20*S,-4*S]).endFill();
    g.lineStyle(1,INK).moveTo(19*S,-2*S).lineTo(25*S,-7*S);
    var t=dokuYap(g,3);t.__fx=-5*S;t.__fy=-22*S;return t;}
  var gemiT=gemiYap(0x6e4524,0xf6efd8,0xb23a24,false);
  var oyGemiT=gemiYap(0x7a2a1c,0xf4e4b0,0xe8c25a,true);
  function arabaYap(){var g=new P.Graphics();
    g.beginFill(0x1a120a,.22).drawEllipse(0,8,17,3.4).endFill();
    g.lineStyle(1.3,INK).beginFill(0x6e4524).drawRoundedRect(-13,-5,26,10,2).endFill();
    g.beginFill(0xe3d3a4).moveTo(-11,-5).bezierCurveTo(-10,-17,10,-17,11,-5).closePath().endFill();
    g.lineStyle(.8,0x8a7448).moveTo(-5,-5).lineTo(-5,-13).moveTo(0,-5).lineTo(0,-14).moveTo(5,-5).lineTo(5,-13);
    g.lineStyle(1,INK).beginFill(0x2a1b0c).drawCircle(-8,6,3.8).drawCircle(8,6,3.8).endFill();
    g.lineStyle(0).beginFill(0xcbb68a).drawCircle(-8,6,1.5).drawCircle(8,6,1.5).endFill();
    g.lineStyle(1.3,INK).moveTo(13,2).lineTo(21,0);g.lineStyle(1,INK).beginFill(0x8a5a30).drawEllipse(25,0,5,3).drawCircle(29,-3,2).endFill();
    return dokuYap(g,3);}
  var arabaT=arabaYap();
  function orduYap(kod){var g=new P.Graphics(),c=hex(KR[kod].renk);
    g.beginFill(0x1a120a,.24).drawEllipse(0,9,19,4).endFill();
    for(var i=0;i<5;i++){var x=-12+i*6;g.lineStyle(1,INK).beginFill(0x3a2a22).drawCircle(x,3,2.5).endFill();g.lineStyle(0).beginFill(0x6a4a34).drawRect(x-2.2,4,4.4,6).endFill();
      g.lineStyle(1.1,0x2a1a10).moveTo(x+2.8,10).lineTo(x+2.8,-8);g.lineStyle(0).beginFill(0xd0d4d8).drawPolygon([x+2.2,-8,x+2.8,-12,x+3.4,-8]).endFill();}
    g.lineStyle(1.5,0x1a120a).moveTo(-14,8).lineTo(-14,-22);
    var t=dokuYap(g,3);t.__fx=-14;t.__fy=-22;return t;}
  var kampT=(function(){var g=new P.Graphics();
    g.beginFill(0x2a0e0a,.3).drawEllipse(0,4,31,24).endFill();
    g.lineStyle(1.4,0x2a1a0c).beginFill(0xb08d5a).drawEllipse(0,3,25,19).endFill();
    g.lineStyle(1.2,0x2a1a0c).beginFill(0x8a5e34);for(var i=0;i<22;i++){var a=i*.2856,x=Math.cos(a)*25,y=3+Math.sin(a)*19;if(y>17&&Math.abs(x)<7)continue;g.drawPolygon([x-2.1,y+5,x-2.1,y-4,x,y-8,x+2.1,y-4,x+2.1,y+5]);}g.endFill();
    function cadir(x,y,k,c1,c2){g.lineStyle(1.5,0x2a1a0c).beginFill(c1).drawPolygon([x-10*k,y+8*k,x,y-11*k,x+10*k,y+8*k]).endFill();g.lineStyle(0).beginFill(c2).drawPolygon([x,y-11*k,x+10*k,y+8*k,x+3.4*k,y+8*k]).endFill();g.beginFill(0x20100a).drawPolygon([x-3*k,y+8*k,x,y-2*k,x+3*k,y+8*k]).endFill();}
    cadir(-12,-3,.95,0xc2402c,0x8e2a1c);cadir(12,-4,.95,0xd8c08a,0xa88a54);cadir(0,-9,1.1,0xb8392a,0x7e2418);
    g.lineStyle(1.8,0x1a120a).moveTo(19,4).lineTo(19,-26);
    var t=dokuYap(g,3);t.__fx=19;t.__fy=-26;return t;})();
  /* gezen çete: 2, 4 ya da 6 yaya haydut (iki adım karesi), önde kara bayrak */
  function ceteYap(n,f){var g=new P.Graphics(),K=[0x4a3526,0x5a2a20,0x3a3a30,0x6a4a2a,0x2e2a34,0x54402a],SR=[0x8e2a1c,0x2a1b0c,0xcbb68a,0x3a2a1a,0x6e1c18,0x2a1b0c];
    g.beginFill(0x1a120a,.28).drawEllipse(0,9,7+n*3.2,4.2).endFill();
    for(var i=0;i<n;i++){var x=(i-(n-1)/2)*(n>4?6.4:7.6),y=(i%2?3:-1),a=((i+f)%2?1:-1)*3;
      g.lineStyle(2.8,0x2a1a10).moveTo(x-1,y).lineTo(x-1+a,y+7).moveTo(x+1,y).lineTo(x+1-a,y+7);
      g.lineStyle(1.3,INK).beginFill(K[i]).drawRoundedRect(x-4.2,y-12,8.4,13,2.4).endFill();
      g.lineStyle(1.1,INK).beginFill(0xd8a878).drawCircle(x,y-15.6,3.7).endFill();g.beginFill(SR[i]).drawEllipse(x,y-18.4,4.4,2.6).endFill();
      if(i%2)g.lineStyle(1.8,0xc8ccd0).moveTo(x+4,y-6).lineTo(x+9.5,y-15);else g.lineStyle(2,0x6a4524).moveTo(x+4,y-5).lineTo(x+7,y-19);}
    var bx=-(n-1)/2*(n>4?6.4:7.6)-5;g.lineStyle(1.8,0x1a120a).moveTo(bx,8).lineTo(bx,-30);
    var t=dokuYap(g,3);t.__fx=bx;t.__fy=-30;return t;}
  var ceteT=[2,4,6].map(function(n){return [ceteYap(n,0),ceteYap(n,1)];}),ceteBoyu=function(n){return n>30?2:n>12?1:0;};
  /* haydutlu yol: kurukafalı uyarı direği (dokununca ne olduğu yazılır) */
  var pusuT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.28).drawEllipse(0,13,9,3).endFill();g.lineStyle(3,0x4a2c14).moveTo(0,13).lineTo(0,-2);
    g.lineStyle(1.6,0x2a1a0c).beginFill(0x8e2a1c).drawRoundedRect(-11,-17,22,17,3).endFill();
    g.lineStyle(0).beginFill(0xf0e4c8).drawCircle(0,-10,5).drawRect(-2.8,-7,5.6,4.6).endFill();g.beginFill(0x1a120a).drawCircle(-1.9,-10,1.4).drawCircle(1.9,-10,1.4).endFill();return dokuYap(g,3);})();
  var atesT=(function(){var g=new P.Graphics();
    g.beginFill(0xffa040,.3).drawCircle(0,0,10).endFill();g.beginFill(0xffd070,.55).drawCircle(0,-1,5.5).endFill();
    g.lineStyle(0).beginFill(0xe8501c).drawPolygon([-3.2,3,0,-9,3.2,3]).endFill();g.beginFill(0xffd070).drawPolygon([-1.5,3,0,-4,1.5,3]).endFill();
    return dokuYap(g,3);})();
  function atYap(p,biniciVar,iv){var g=new P.Graphics(),TW=6.2832,dur=p<0;
    g.lineStyle(0).beginFill(0xffffff,.001).drawRect(-26,-40,54,58).endFill();
    g.beginFill(0x1a120a,.24).drawEllipse(0,15,22,3.6).endFill();
    var LEG=0x4a2c14;
    function bacak(hx,hy,ph,on){var a=dur?0:Math.sin(TW*ph),c=dur?0:Math.cos(TW*ph),fx=hx+a*9,fy=14-Math.max(0,c)*4.5,kx=hx+a*5+(on?2:-2),ky=hy+(fy-hy)*.5-Math.max(0,c)*2;
      g.lineStyle(3.2,LEG).moveTo(hx,hy).lineTo(kx,ky).lineTo(fx,fy);g.lineStyle(3.8,0x1a120a).moveTo(fx,fy).lineTo(fx+(on?1.8:-1),fy+.4);}
    var sw=Math.sin(TW*(dur?(iv||0):p)),hb=sw*1.3;
    bacak(-9,4,p+.5,0);bacak(-5,4,p+.68,0);
    g.lineStyle(2.4,0x2a1608).moveTo(-12,-2).bezierCurveTo(-19,-3-sw*2.5,-24,2-sw*3,-22,9+sw*3.5);
    g.lineStyle(1.3,INK).beginFill(0x7a4a24).drawEllipse(0,0,14,6.2).endFill();
    bacak(9,4,p,1);bacak(5,4,p+.18,1);
    g.lineStyle(1.3,INK).beginFill(0x7a4a24).drawPolygon([8,-3,14,-14+hb,19,-12+hb,14,0]).endFill();
    g.beginFill(0x7a4a24).drawPolygon([14,-14+hb,24,-9+hb,23,-4+hb,17,-7+hb]).endFill();
    g.lineStyle(0).beginFill(0x1a120a).drawCircle(20,-9+hb,1).endFill();
    g.lineStyle(2,0x2a1608).moveTo(9,-4).lineTo(14,-14.5+hb).lineTo(16.5,-15.5+hb+sw*1.4);
    g.lineStyle(0).beginFill(0xc23a24).drawRect(-6,-5.5,10,3).endFill();
    if(biniciVar){var ln=sw*.8;
      g.lineStyle(1.2,INK).beginFill(0x8e2a1c).drawRoundedRect(-3.4+ln,-15,7,11,2).endFill();
      g.beginFill(0xe3b88a).drawCircle(ln,-18.5,3.5).endFill();g.lineStyle(0).beginFill(0x2a1b0c).drawEllipse(ln,-21.4,4.6,2.6).endFill();g.beginFill(0xe8c25a).drawRect(ln-4.6,-20.6,9.2,1).endFill();
      g.lineStyle(1.5,0x1a120a).moveTo(-6.5,-4).lineTo(-6.5,-36);}
    var t=dokuYap(g,3);t.__fx=-6.5;t.__fy=-36;return t;}
  var atT=[];for(var fi=0;fi<6;fi++)atT.push(atYap(fi/6,true));for(var ii=0;ii<4;ii++)atT.push(atYap(-1,true,ii/4));
  var atYalnizT=atYap(-1,false);
  function yayaYap(f){var g=new P.Graphics(),a=f?1:-1;
    g.lineStyle(0).beginFill(0xffffff,.001).drawRect(-10,-28,20,34).endFill();
    g.beginFill(0x1a120a,.24).drawEllipse(0,5,7,2).endFill();
    g.lineStyle(2.6,0x3a2a1a).moveTo(-1,-6).lineTo(-1+a*4,5).moveTo(1,-6).lineTo(1-a*4,5);
    g.lineStyle(1.2,INK).beginFill(0x8e2a1c).drawRoundedRect(-4,-17,8,12,2).endFill();
    g.beginFill(0xe3b88a).drawCircle(0,-21,3.6).endFill();g.lineStyle(0).beginFill(0x2a1b0c).drawEllipse(0,-24,4.6,2.6).endFill();g.beginFill(0xe8c25a).drawRect(-4.6,-23.2,9.2,1).endFill();
    return dokuYap(g,3);}
  var yayaT=[yayaYap(0),yayaYap(1)];
  var halkaT=(function(){var g=new P.Graphics();g.lineStyle(3,0xe8c25a,1).drawCircle(0,0,28);return dokuYap(g,3);})();
  var oyHaloT=(function(){var g=new P.Graphics();g.beginFill(0xffffff,.18).drawCircle(0,0,26).endFill();g.lineStyle(2,0xffffff,.85).drawCircle(0,0,22);return dokuYap(g,3);})();
  var pinT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.3).drawEllipse(0,1,8,2.6).endFill();
    g.lineStyle(1.6,0x1a120a).beginFill(0xe8c25a).moveTo(0,0).bezierCurveTo(-10,-12,-9,-24,0,-24).bezierCurveTo(9,-24,10,-12,0,0).closePath().endFill();
    g.lineStyle(0).beginFill(0x8e2a1c).drawCircle(0,-16,3.6).endFill();return dokuYap(g,3);})();
  var puffT=(function(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return P.Texture.from(c);})();
  var kusT=[0,1].map(function(f){var g=new P.Graphics();g.lineStyle(1.8,0x1a120a);
    if(f===0){g.moveTo(-7,-3).quadraticCurveTo(-3,-5,0,0).quadraticCurveTo(3,-5,7,-3);}else{g.moveTo(-7,3).quadraticCurveTo(-3,1,0,0).quadraticCurveTo(3,1,7,3);}
    return dokuYap(g,3);});
  var bulutT=(function(){var c=document.createElement('canvas');c.width=768;c.height=512;var x=c.getContext('2d');
    var s=12345;function r(){s=(s*16807)%2147483647;return s/2147483647;}
    for(var i=0;i<22;i++){var cx=r()*768,cy=r()*512,rad=50+r()*90;for(var ox=-768;ox<=768;ox+=768){var gr=x.createRadialGradient(cx+ox,cy,0,cx+ox,cy,rad);gr.addColorStop(0,'rgba(8,14,22,.55)');gr.addColorStop(1,'rgba(8,14,22,0)');x.fillStyle=gr;x.beginPath();x.arc(cx+ox,cy,rad,0,6.283);x.fill();}}
    var t=P.Texture.from(c);t.baseTexture.wrapMode=P.WRAP_MODES.REPEAT;return t;})();

  var yolG=new P.Graphics();world.addChild(yolG);
  if(UR)world.addChild(UR.nesK,UR.koyK);
  var yerKat=new P.Container();world.addChild(yerKat);world.addChild(kaleEt);var seyirKat=new P.Container();world.addChild(seyirKat);
  /* sis (oyun_93): gidilmeyen yerin üstünü örter; şehirler, yol çizgisi ve oyuncu üstünde kalır */
  var sisC=document.createElement('canvas'),sisSpr=null,sisN=-1,sisX=null,sisIm=null,onKat=new P.Container();
  if(window.__ss93){sisC.width=__ss93.GX;sisC.height=__ss93.GY;sisX=sisC.getContext('2d');sisIm=sisX.createImageData(sisC.width,sisC.height);
    for(var si=0;si<sisIm.width*sisIm.height;si++){var sx0=si%sisIm.width,sy0=(si/sisIm.width)|0,m0=1+.13*Math.sin(sx0*.23+Math.sin(sy0*.17)*2)*Math.cos(sy0*.29+Math.sin(sx0*.11)*2);sisIm.data[si*4]=34*m0;sisIm.data[si*4+1]=38*m0;sisIm.data[si*4+2]=62*m0;}
    sisSpr=new P.Sprite(P.Texture.from(sisC,{scaleMode:P.SCALE_MODES.LINEAR}));sisSpr.scale.set(2);world.addChild(sisSpr);}
  world.addChild(onKat);
  function sisCiz(){if(!sisSpr||sisN===__ss93.surum)return;sisN=__ss93.surum;var a=__ss93.alfa(),d=sisIm.data;for(var i=0;i<a.length;i++){var v=a[i];d[i*4+3]=Math.round(250*v*v*(3-2*v));}sisX.putImageData(sisIm,0,0);sisSpr.texture.baseTexture.update();}
  var rotaG=new P.Graphics();world.addChild(rotaG);
  var parKat=new P.Container();world.addChild(parKat);
  var sehirKat=new P.Container();world.addChild(sehirKat);
  var etiketKat=new P.Container();world.addChild(etiketKat);
  var ustKat=new P.Container();world.addChild(ustKat);
  var kusKat=new P.Container();world.addChild(kusKat);
  var bulut=new P.TilingSprite(bulutT,W,H);bulut.alpha=.14;bulut.tileScale.set(1.4);app.stage.addChild(bulut);
  /* ---------- şehirler ---------- */
  var tCache={};
  function sehirT(kod,big){if(resT&&resT.sehir){var sk=STIL[kod]||'k';if(kod==='ita')sk='v';if(sk==='k'&&!big)sk='kk';return resT.sehir[sk];}var key=kod+(big?'B':'S');return tCache[key]||(tCache[key]=sehirDoku(kod,!!big));}
  function etiketBg(c){c.bg.clear().lineStyle(1.6,hex(KR[c.k].renk),.95).beginFill(0x100b06,.84).drawRoundedRect(0,0,c.ew,c.eh,6).endFill();}
  sehirler.forEach(function(c){c.roz=c.rozK=null;/* harita yeniden kurulduysa eskisinin simgeleri kalmasın */
    var kk='osm';try{kk=krKod(sahipOf(c.id));}catch(e){}c.k=kk;
    var t=sehirT(c.k,c.big);
    var s=new P.Sprite(t);s.anchor.set(.5);s.position.set(c.x,c.y);sehirKat.addChild(s);c.spr=s;c.px=c.big?146:108;/* kaleler haritayla birlikte büyür (Ömer) */c.tw=t.width;
    var b=bayrak(hex(KR[c.k].renk));b.position.set(t.__fx,t.__fy);s.addChild(b);c.bay=b;c.ph=(c.x*.37+c.y*.21)%6.28;
    var cont=new P.Container();
    var yaz=new P.Text(DIL(c.ad),{fontFamily:FONT,fontSize:22,fontWeight:'700',fill:0xf4e6bd});yaz.resolution=2;
    var w=yaz.width+16,h=yaz.height+6;
    var bg=new P.Graphics();c.bg=bg;c.ew=w;c.eh=h;etiketBg(c);
    yaz.position.set(8,3);cont.addChild(bg,yaz);cont.pivot.set(w/2,0);cont.position.set(c.x,c.y);
    etiketKat.addChild(cont);c.et=cont;
  });
  function sehirBoya(c){var t=sehirT(c.k,c.big);c.spr.texture=t;c.tw=t.width;if(resT)c.px=c.big?164:126;c.bay.texture=bayrakDoku(hex(KR[c.k].renk));c.bay.position.set(t.__fx,t.__fy);etiketBg(c);}
  /* kale simgeleri: taç büyük şehir, çapa liman, yıldız oyuncunun şehri. Kaleyle büyür, uzaktan bakınca gizlenir */
  var rozT={};function rozDoku(t){if(rozT[t])return rozT[t];var g=new P.Graphics(),z=t==='tac'?0x7a1f2a:t==='capa'?0x1f4f7a:t==='cadir'?0xf4e6bd:0x1f6a3a;
    g.lineStyle(1,0x1a120a).beginFill(0xe8c25a).drawCircle(0,0,8).endFill();g.lineStyle(0).beginFill(z).drawCircle(0,0,6.6).endFill();
    if(t==='tac'){g.beginFill(0xffe08a).drawPolygon([-4.4,2.8,-4.8,-2.6,-2.2,-.2,0,-4,2.2,-.2,4.8,-2.6,4.4,2.8]).endFill();}
    else if(t==='capa'){g.lineStyle(1.3,0xf4f8ff).drawCircle(0,-3.6,1.1).moveTo(0,-2.4).lineTo(0,4.2).moveTo(-2.2,-1).lineTo(2.2,-1).moveTo(-4,.8).quadraticCurveTo(-3,4.2,0,4.3).quadraticCurveTo(3,4.2,4,.8);}
    else if(t==='cadir'){g.beginFill(0xb3261e).drawPolygon([-4.8,3.6,-3.6,-.4,0,-4.4,3.6,-.4,4.8,3.6]).endFill().beginFill(0xf4e6bd).drawPolygon([-1.7,3.6,-1.1,-.6,0,-4,1.1,-.6,1.7,3.6]).endFill().beginFill(0x3a1a10).drawPolygon([-.9,3.6,0,.4,.9,3.6]).endFill();}
    else{var p=[];for(var i=0;i<10;i++){var r=i%2?2:4.8,a=-1.5708+i*.62832;p.push(Math.cos(a)*r,Math.sin(a)*r);}g.beginFill(0xffe08a).drawPolygon(p).endFill();}
    return rozT[t]=dokuYap(g,Math.max(3,Math.min(6,DPR*2)));}
  function rozSenk(){sehirler.forEach(function(c){var L=[];try{if(S.mulk&&S.mulk[c.id])L.push('yildiz');}catch(e){}if(c.big)L.push('tac');try{if(window.__dnz&&__dnz.var&&__dnz.var(c.id))L.push('capa');}catch(e){}try{if(window.__pan99&&__pan99.haritada(c.id))L.push('cadir');}catch(e){}
    var k=L.join();if(c.rozK===k)return;c.rozK=k;(c.roz||[]).forEach(function(s){s.destroy();});var R=resT?33:c.big?35:27;
    c.roz=L.map(function(t,i){var s=new P.Sprite(rozDoku(t)),a=t==='cadir'?-2.3:[.1,.85,-.65][i];s.anchor.set(.5);s.position.set(Math.cos(a)*R,Math.sin(a)*R);s.scale.set(c.big?1:.85);s.visible=cam.z>=14;c.spr.addChild(s);return s;});});}
  /* parseller: her şehir bir parsel, sahibinin renginde */
  function sezCiz(){var a=0;try{a=ayNo();}catch(e){}var col=0,al=0;
    if(a<=1||a===11){col=0xdfe9f5;al=.2;}else if(a>=5&&a<=7){col=0xffe9b0;al=.07;}else if(a>=8&&a<=10){col=0xd58a3a;al=.13;}else if(a>=2&&a<=4){col=0x7fbf5a;al=.06;}
    sezonG.clear();if(al)sezonG.beginFill(col,al).drawRect(0,0,WW,WH).endFill();return a;}
  function yolCiz(g,pts){g.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);}
  function parselCiz(){var Gs;try{Gs=parselGeo();}catch(e){return;}parselG.clear();
    var rk=function(k){return hex(k==='oyuncu'?'#f2c75c':(KUL_RENK[k]||'#dddddd'));};
    var ic=[],sinir=[],dis=[];
    Object.keys(Gs).forEach(function(i){var Pn=Gs[i];if(!Pn||Pn.length<3||!CITIES[i])return;var sh=sahipOf(i);
      parselG.lineStyle(0).beginFill(rk(sh),.34);parselG.moveTo(Pn[0][0][0],Pn[0][0][1]);for(var n=1;n<Pn.length;n++)parselG.lineTo(Pn[n][0][0],Pn[n][0][1]);parselG.closePath().endFill();
      Pn.forEach(function(e,n){var p=e[0],L=e[1],q=Pn[(n+1)%Pn.length][0],seg=[p[0],p[1],q[0],q[1]];
        if(L===-1){dis.push([seg,rk(sh)]);return;}
        if(L<i)return;
        if(sahipOf(L)===sh)ic.push(seg);else sinir.push(seg);});});
    var yuv={cap:P.LINE_CAP.ROUND,join:P.LINE_JOIN.ROUND};
    parselG.lineStyle({width:.06,color:0xfff6dc,alpha:.3,cap:yuv.cap});ic.forEach(function(s){parselG.moveTo(s[0],s[1]);parselG.lineTo(s[2],s[3]);});
    dis.forEach(function(d){parselG.lineStyle({width:.15,color:d[1],alpha:.5,cap:yuv.cap});parselG.moveTo(d[0][0],d[0][1]);parselG.lineTo(d[0][2],d[0][3]);});
    parselG.lineStyle({width:.18,color:0x2a1608,alpha:.8,cap:yuv.cap,join:yuv.join});sinir.forEach(function(s){parselG.moveTo(s[0],s[1]);parselG.lineTo(s[2],s[3]);});}
  var sonSahip='',sonAy=-1;
  function sahipSenk(zorla){var key='',ch=false;
    try{sehirler.forEach(function(c){var k=krKod(sahipOf(c.id));key+=k.charAt(0)+k.charAt(1)+k.length;if(k!==c.k){c.k=k;sehirBoya(c);ch=true;}});}catch(e){return;}
    if(ch)olcekle();if(UR&&(ch||zorla))UR.sahip();
    rozSenk();
    if(zorla||key!==sonSahip){sonSahip=key;parselCiz();}
    var a=-1;try{a=ayNo();}catch(e){}if(a!==sonAy){sonAy=a;sezCiz();}}
  /* nehirler */
  (function(){try{var Ls=NEHIRLER.map(function(p){return chaikin(p.map(function(q){return [HX(q[0]),HY(q[1])];}),2);});
    var cp={cap:P.LINE_CAP.ROUND,join:P.LINE_JOIN.ROUND};
    Ls.forEach(function(p,i){nehirG.lineStyle({width:(i<14?.38:.26)+.14,color:0x1d4560,alpha:.55,cap:cp.cap,join:cp.join});yolCiz(nehirG,p);});
    Ls.forEach(function(p,i){nehirG.lineStyle({width:(i<14?.38:.26),color:0x5f9ec0,alpha:.9,cap:cp.cap,join:cp.join});yolCiz(nehirG,p);});
    Ls.forEach(function(p,i){nehirG.lineStyle({width:(i<14?.38:.26)*.3,color:0xbfe2f0,alpha:.55,cap:cp.cap,join:cp.join});yolCiz(nehirG,p);});}catch(e){}})();
  /* bölge ve deniz adları */
  (function(){try{DUNYA_YAZI.forEach(function(r){var deniz=r[3].charAt(0)==='d',fs=r[4];
    var tx=new P.Text(DIL(r[0]),{fontFamily:'Cinzel, Georgia, serif',fontSize:48,fontStyle:'italic',fontWeight:'700',fill:deniz?0xd6ecf6:0x2e1c08,stroke:deniz?0x0f2e44:0xf2e6c4,strokeThickness:6,letterSpacing:deniz?5:3});
    tx.anchor.set(.5);tx.resolution=2;tx.alpha=deniz?.8:.62;tx.__s=fs/48;tx.scale.set(tx.__s);tx.position.set(HX(r[1]),HY(r[2]));if(r[5])tx.rotation=r[5]*Math.PI/180;bolgeKat.addChild(tx);});}catch(e){}})();

  /* ---------- haydut kampları, özel yerler, köyler ---------- */
  var kamplar=[],yerler=[],hareketli=[];
  function evCiz(g,x,y,wall,roof){g.lineStyle(.8,0x3a2a14).beginFill(wall).drawRect(x-4,y-2,8,6).endFill();g.beginFill(roof).drawPolygon([x-5.4,y-2,x,y-7.5,x+5.4,y-2]).endFill();}
  var koyT=(function(){var g=new P.Graphics();g.lineStyle(0).beginFill(0xc8b050,.8).drawPolygon([-15,5,-3,9,2,3,-11,0]).endFill();g.beginFill(0x9ab45a,.7).drawPolygon([3,6,14,3,16,9,5,11]).endFill();
    evCiz(g,-5,-3,0xeee0bc,0xb5532e);evCiz(g,5,-5,0xe0cea2,0x9a4a2c);evCiz(g,1,3,0xf2e8cc,0xc2693a);return dokuYap(g,3);})();
  var kacakT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.3).drawEllipse(0,6,13,3.4).endFill();g.lineStyle(1.2,0x3a2410).moveTo(-5,5).lineTo(4,2).moveTo(-4,2).lineTo(5,5);
    g.lineStyle(0).beginFill(0xff9a2a,.95).drawCircle(0,1,3.6).endFill();g.beginFill(0xfff2a0).drawCircle(0,.6,1.7).endFill();
    g.lineStyle(1,0x2a1a0c).beginFill(0x8a6a3a).drawEllipse(-10,5,4.4,2.6).endFill();g.beginFill(0x6a5a44).drawEllipse(10,6,4,2.4).endFill();
    g.beginFill(0x5a4a3a).drawPolygon([-3,-2,-9,-10,-15,-2]).endFill();return dokuYap(g,3);})();
  var harabeT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.28).drawEllipse(0,8,14,3).endFill();g.lineStyle(.9,0x6a5a40);
    [[-9,10],[-1,13],[7,9]].forEach(function(c){g.beginFill(0xe6dcc4).drawRoundedRect(c[0]-2.4,-c[1]+8,4.8,c[1],1).endFill();});
    g.lineStyle(2.4,0xd8ccb0).moveTo(-9,-4).quadraticCurveTo(-5,-9,-1,-5);g.lineStyle(.9,0x6a5a40).beginFill(0xcfc4aa).drawRoundedRect(2,5,7,3,1).endFill();return dokuYap(g,3);})();
  var madenT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.3).drawEllipse(0,8,15,3.4).endFill();g.lineStyle(1,0x3a2a1a).beginFill(0x8a7050).drawPolygon([-14,8,-6,-8,6,-8,14,8]).endFill();
    g.beginFill(0x2a1a0e).drawPolygon([-5,8,-5,-1,0,-4,5,-1,5,8]).endFill();g.lineStyle(2,0x6a4a24).moveTo(-6,8).lineTo(-6,-2).lineTo(0,-5).lineTo(6,-2).lineTo(6,8);
    g.lineStyle(1,0x2a1a0e).beginFill(0x6a6a6a).drawRect(8,4,6,4).endFill();return dokuYap(g,3);})();
  var obaT=(function(){var g=new P.Graphics();g.beginFill(0x1a120a,.28).drawEllipse(0,8,15,3).endFill();
    [[-8,3,6],[6,0,7],[1,8,5]].forEach(function(c){g.lineStyle(.9,0x6a5a3a).beginFill(0xf4ecd6).drawCircle(c[0],c[1],c[2]).endFill();g.beginFill(0x8a6a44).drawPolygon([c[0]-c[2]*.9,c[1]-c[2]*.35,c[0],c[1]-c[2]*1.6,c[0]+c[2]*.9,c[1]-c[2]*.35]).endFill();});return dokuYap(g,3);})();
  function cetePx(b){return resT?116:[46,60,78][b];}
  function ceteKoy(Y,i){var b=ceteBoyu(Y.sayi||0),T=ceteT[b],s=new P.Sprite(T[0]);s.anchor.set(.5,.75);s.position.set(Y.x,Y.y);yerKat.addChild(s);
    var f=bayrak(0,'kuru');f.position.set(T[0].__fx,T[0].__fy);s.addChild(f);
    var e=new P.Text('',{fontFamily:'Georgia,serif',fontSize:26,fontWeight:'700',fill:0xffe2b0,stroke:0x2a0c08,strokeThickness:6,lineJoin:'round'});e.anchor.set(.5,0);e.scale.set(.5);e.y=11;s.addChild(e);
    return{x:Y.x,y:Y.y,ex:Y.x,ey:Y.y,cete:1,boy:b,spr:s,bay:f,et:e,ph:i*1.37,px:cetePx(b),tw:T[0].width,yon:1};}
  function ceteEtiket(o,Y){var t='';try{t=ceteGoster(Y);}catch(e){t=String(Y.sayi||'');}
    /* büyüyen haydut reisi (oyun_99_haydutbas): adı yazar, figürü iridir */
    var R='';try{R=window.__hb99?window.__hb99.ad(Y.id,'\n'):'';}catch(e){}if(R)t='👑 '+R+'\n'+t;
    if(o.yz!==t){o.yz=t;o.et.text=t;if(!!R!==!!o.reis){o.reis=!!R;o.px=cetePx(o.boy)*(R?1.25:1);o.et.style.fill=R?0xffd75e:0xffe2b0;o.et.style.align='center';o.et.scale.set((R?.3:.5)*(o.yon||1),R?.3:.5);}}}
  function ceteYuru(k,dt){var V=window.__av97&&window.__av97.konum(k.id);if(V){/* kovalamacada: oyun_97 nereye götürürse */var vx=V.x-k.x,vy=V.y-k.y,vk=Math.min(1,dt*7);k.ex=V.x;k.ey=V.y;k.hx=V.x;k.hy=V.y;k.bek=0;k.x+=vx*vk;k.y+=vy*vk;return Math.hypot(vx,vy)>.03;}
    var d=Math.hypot(k.ex-k.x,k.ey-k.y),i,a,r;if(k.hx==null){k.hx=k.x;k.hy=k.y;}
    if(!efekt){k.x=k.ex;k.y=k.ey;return false;}
    if(d>2.6){k.hx=k.ex;k.hy=k.ey;k.bek=0;}
    if(k.bek>0){k.bek-=dt;return false;}
    var ux=k.hx-k.x,uy=k.hy-k.y,m=Math.hypot(ux,uy);
    if(m<.06){for(i=0;i<8;i++){a=Math.random()*6.283;r=.9+Math.random()*1.3;k.hx=k.ex+Math.cos(a)*r;k.hy=k.ey+Math.sin(a)*r*.8;if(Math.hypot(k.hx-k.x,k.hy-k.y)<.9)continue;try{if(denizde(k.hx,k.hy)){k.hx=k.x;k.hy=k.y;continue;}}catch(e){}break;}
      k.bek=.4+Math.random()*1.4;return false;}
    var h=Math.min(m,dt*(d>2.6?Math.min(4,.8+d*.35):.8));k.x+=ux/m*h;k.y+=uy/m*h;return true;}
  function pusuKoy(x,y,i){var s=new P.Sprite(pusuT);s.anchor.set(.5,.8);s.position.set(x,y);yerKat.addChild(s);return{x:x,y:y,spr:s,pusu:1,ph:i,px:38,tw:pusuT.width};}
  function kampYap(x,y,i,kale){if(resT){var K=resimKamp(kale);K.spr.position.set(x,y);yerKat.addChild(K.spr);return{x:x,y:y,spr:K.spr,bay:K.bay,ates:K.ates,ph:i*1.37,px:kale?142:106,tw:BR,sayac:i*.17,res:1};}
    var s=new P.Sprite(kampT);s.anchor.set(.5);s.position.set(x,y);yerKat.addChild(s);
    var b=bayrak(0,'kuru');b.position.set(kampT.__fx,kampT.__fy);s.addChild(b);
    var f=new P.Sprite(atesT);f.anchor.set(.5,.7);f.position.set(0,5);s.addChild(f);
    return{x:x,y:y,spr:s,bay:b,ates:f,ph:i*1.37,px:76,tw:kampT.width,sayac:i*.17};}
  var yolHay={},yerS={};
  function kenarBul(p,q){var A=sehir[p],B=sehir[q];if(!A||!B)return null;var na=A.n,nb=B.n;for(var i=0;i<komsu[na].length;i++){var k=komsu[na][i];if((k.a===na&&k.b===nb)||(k.a===nb&&k.b===na))return{k:k,ters:k.a!==na};}return null;}
  function hayduSenk(){var seen={},ch=false;
    ROADS.forEach(function(r){var p=r[0],q=r[1],key=p+'|'+q,h=false;try{h=yolHaydutlu(p,q);}catch(e){}if(!h)return;seen[key]=1;
      if(!yolHay[key]){var e=kenarBul(p,q);if(!e)return;var pts=e.ters?e.k.pts.slice().reverse():e.k.pts,t=.4+(hsh(p+q)%20)/100,R=new Rota(pts),pp=R.at(R.L*t);
        var o=pusuKoy(pp.x,pp.y,kamplar.length);yolHay[key]=o;kamplar.push(o);ch=true;}});
    Object.keys(yolHay).forEach(function(key){if(!seen[key]){var o=yolHay[key];o.spr.destroy({children:true});kamplar.splice(kamplar.indexOf(o),1);delete yolHay[key];ch=true;}});
    return ch;}
  function yerYap(Y){var o,i=Object.keys(yerS).length;
    if(Y.tur==='cete'){o=ceteKoy(Y,i);o.kamp=1;kamplar.push(o);ceteEtiket(o,Y);}
    else if(Y.tur==='kyum'){/* oyuncunun kurduğu köy (oyun_99_koykur): resmi basamakla değişir */
      var kk=krKod(Y.kul),sh=Y.kad>=3,t9=sh?sehirT(kk,false):Y.kad&&UR&&UR.kaleHazir()?UR.doku((Y.kad===1?'konak_':'derbent_')+(STIL[kk]||'k')):resT?resT.kamp:kampT,s9=new P.Sprite(t9);s9.anchor.set(.5,Y.kad===2&&!sh?.62:.5);s9.position.set(Y.x,Y.y);yerKat.addChild(s9);
      var b9=bayrak(0xf2c75c);b9.position.set(sh?t9.__fx:0,sh?t9.__fy:-t9.height*.42);s9.addChild(b9);var e9=new P.Container(),y9=new P.Text(DIL(Y.ad),{fontFamily:FONT,fontSize:22,fontWeight:'700',fill:0xf4e6bd}),g9=new P.Graphics();y9.resolution=2;g9.lineStyle(1.6,0xf2c75c,.95).beginFill(0x100b06,.84).drawRoundedRect(0,0,y9.width+16,y9.height+6,6).endFill();y9.position.set(8,3);e9.addChild(g9,y9);e9.pivot.set((y9.width+16)/2,0);e9.position.set(Y.x,Y.y);etiketKat.addChild(e9);
      o={x:Y.x,y:Y.y,spr:s9,px:[92,112,104,122][Y.kad]||122,tw:t9.width,et9:e9,im:Y.kad+Y.ad+!!resT+!!(UR&&UR.kaleHazir())};yerler.push(o);}
    else if(Y.tur==='kamp'){o=kampYap(Y.x,Y.y,i,window.__in195&&window.__in195.kaleMi&&window.__in195.kaleMi(Y));o.kamp=1;kamplar.push(o);}
    else{var T=Y.tur==='koy'?koyT:Y.tur==='kacak'?kacakT:Y.tur==='harabe'?harabeT:Y.tur==='maden'?madenT:obaT;
      var s=new P.Sprite(T);s.anchor.set(.5);s.position.set(Y.x,Y.y);yerKat.addChild(s);o={x:Y.x,y:Y.y,spr:s,px:Y.tur==='koy'?26:66,tw:T.width,koy:Y.tur==='koy'};yerler.push(o);if(o.koy&&UR&&UR.kaleHazir())o.kl=UR.kaleKur(Y,s);}
    o.id=Y.id;o.tur=Y.tur;return o;}
  function yerSenk(){var seen={},ch=false;
    Object.keys(YER).forEach(function(id){var Y=YER[id];if(!Y||Y.olu||Y.x===undefined)return;if(Y.tur==='kamp'&&window.__in195&&!window.__in195.aktifMi(Y))return;/* basılan kamp, yenisi kurulana kadar haritada yoktur */seen[id]=1;var o=yerS[id];
      if(o&&o.et9&&o.im!==Y.kad+Y.ad+!!resT+!!(UR&&UR.kaleHazir())){o.et9.destroy({children:true});o.spr.destroy({children:true});yerler.splice(yerler.indexOf(o),1);delete yerS[id];o=null;}
      if(!o){o=yerS[id]=yerYap(Y);ch=true;}
      if(o.cete){/* yürüyerek gelir (kare döngüsü); boyu değişirse resmi de değişir */o.ex=Y.x;o.ey=Y.y;ceteEtiket(o,Y);var b=ceteBoyu(Y.sayi||0);if(b!==o.boy){o.boy=b;o.px=cetePx(b)*(o.reis?1.25:1);o.tw=ceteT[b][0].width;o.bay.position.set(ceteT[b][0].__fx,ceteT[b][0].__fy);ch=true;}return;}
      if(o.x!==Y.x||o.y!==Y.y){o.x=Y.x;o.y=Y.y;o.spr.position.set(Y.x,Y.y);}});
    Object.keys(yerS).forEach(function(id){if(!seen[id]){var o=yerS[id];if(o.et9)o.et9.destroy({children:true});o.spr.destroy({children:true});var a=o.kamp?kamplar:yerler,k=a.indexOf(o);if(k>=0)a.splice(k,1);delete yerS[id];ch=true;}});
    return ch;}
  /* ---------- yürüyen ordular ve kervanlar (S.npc169) ---------- */
  var birimler={},RK={},ordT={};
  function birimRota(p,q){var key=p+'|'+q;if(RK[key])return RK[key];var e=kenarBul(p,q),r;
    if(e){r=new Rota(e.ters?e.k.pts.slice().reverse():e.k.pts,null);r.deniz=!!e.k.deniz;}
    else{var A=sehir[p],B=sehir[q];if(!A||!B)return null;r=new Rota([[A.x,A.y],[B.x,B.y]],null);r.deniz=false;}
    RK[key]=r;return r;}
  function birimDoku(u){var ordu=u.ordu,deniz=u.rota&&u.rota.deniz;
    if(deniz)return{t:gemiT,px:76};
    if(ordu){var k=krKod(u.p.gk||u.p.kul);if(resT)return{t:ordT[k][0],K:ordT[k],px:u.p.dv?112:158};/* dv: şehrin yol devriyesi (oyun_99_garnizon), ordudan küçük */return{t:ordT[k]||(ordT[k]=orduYap(k)),px:92};}
    return resT?{t:arabaT[0],K:arabaT,px:112}:{t:arabaT,px:70};}
  function birimEkle(p,ordu){var u=birimler[p.id],key=p.from+'|'+p.to;
    if(!u){var s=new P.Sprite(resT?arabaT[0]:arabaT);s.anchor.set(.5,.75);seyirKat.addChild(s);
      u={id:p.id,ordu:ordu,spr:s,bay:null,p:p,key:'',vt:p.t||0,ph:Object.keys(birimler).length*.9,px:44,tw:s.texture.width,sayac:0,yon:1};birimler[p.id]=u;hareketli.push(u);}
    u.p=p;
    if(u.key!==key){if(u.rota&&!u.rota.deniz&&u.vt<.98&&u.vt>0)u.eski={rota:u.rota,vt:u.vt};u.key=key;u.rota=birimRota(p.from,p.to);u.vt=p.t||0;
      var d=birimDoku(u);u.spr.texture=d.t;u.tw=d.t.width;u.px=d.px;u.K=d.K||null;u.spr.anchor.set(.5,d.t===gemiT?.72:d.t.__ay||.75);
      if(u.bay){u.bay.destroy();u.bay=null;}
      var kod=ordu?krKod(p.kul):krKod(p.kul);
      if(ordu||d.t===gemiT){var b=bayrak(hex(KR[kod].renk));b.position.set(d.t.__fx,d.t.__fy);u.spr.addChild(b);u.bay=b;}
      u.gemi=d.t===gemiT;olcekle();}
    return u;}
  function birimSenk(){var D=S&&S.npc169,seen={};
    if(D){(D.kv||[]).forEach(function(p){seen[p.id]=1;birimEkle(p,false);});(D.or||[]).forEach(function(p){seen[p.id]=1;birimEkle(p,true);});}
    if(window.__gr99)try{window.__gr99.yol().forEach(function(p){seen[p.id]=1;birimEkle(p,true);});}catch(e){}
    Object.keys(birimler).forEach(function(id){if(!seen[id]){var u=birimler[id];u.spr.destroy({children:true});hareketli.splice(hareketli.indexOf(u),1);delete birimler[id];}});}

  /* ---------- kuşlar ---------- */
  var kuslar=[];for(var i=0;i<7;i++){var ks=new P.Sprite(kusT[0]);ks.anchor.set(.5);kusKat.addChild(ks);var rr=rng(i*977+13);
    kuslar.push({spr:ks,x:rr()*WW,y:rr()*WH,vx:(rr()<.5?-1:1)*(2.2+rr()*2),vy:(rr()-.5)*1.2,ph:rr()*6});}

  /* ---------- parçacıklar ---------- */
  var puflar=[],havuz=[];
  function puf(x,y,o){if(puflar.length>240)return;var s=havuz.pop();if(!s){s=new P.Sprite(puffT);s.anchor.set(.5);parKat.addChild(s);}
    s.visible=true;s.tint=o.tint;s.position.set(x,y);puflar.push({s:s,t:0,m:o.m,vx:o.vx||0,vy:o.vy||0,s0:o.s0,s1:o.s1,a0:o.a});}
  function parcikGuncelle(dt){
    for(var i=puflar.length-1;i>=0;i--){var p=puflar[i];p.t+=dt;var u=p.t/p.m;
      if(u>=1){p.s.visible=false;havuz.push(p.s);puflar.splice(i,1);continue;}
      p.s.x+=p.vx*dt/cam.z;p.s.y+=p.vy*dt/cam.z;var sz=(p.s0+(p.s1-p.s0)*u)/cam.z/64;p.s.scale.set(sz);p.s.alpha=p.a0*Math.pow(1-u,1.3);}
  }
  function ekranda(x,y,m){var sx=x*cam.z+cam.x,sy=y*cam.z+cam.y;return sx>-m&&sx<W+m&&sy>-m&&sy<H+m;}
  /* ---------- oyuncu ---------- */
  var oyuncu={x:0,y:0,gemi:false,gecis:null,T:null,init:false};
  var oyHalo=new P.Sprite(oyHaloT);oyHalo.anchor.set(.5);ustKat.addChild(oyHalo);
  var oy=new P.Sprite(atT[6]);oy.anchor.set(.5,.74);ustKat.addChild(oy);
  var oyBay=bayrak(0xe8c25a);oy.addChild(oyBay);oyBay.position.set(atT[0].__fx,atT[0].__fy);
  var oyBayG=bayrak(0xe8c25a);oyBayG.visible=false;oy.addChild(oyBayG);oyBayG.position.set(oyGemiT.__fx,oyGemiT.__fy);
  var halka=new P.Sprite(halkaT);halka.anchor.set(.5);halka.visible=false;ustKat.addChild(halka);
  var pin=new P.Sprite(pinT);pin.anchor.set(.5,1);pin.visible=false;ustKat.addChild(pin);
  var gAt=new P.Sprite(atYalnizT);gAt.anchor.set(.5,.74);gAt.visible=false;ustKat.addChild(gAt);
  var gGem=new P.Sprite(oyGemiT);gGem.anchor.set(.5,.72);gGem.visible=false;ustKat.addChild(gGem);
  var gBin=new P.Sprite(yayaT[0]);gBin.anchor.set(.5,.9);gBin.visible=false;ustKat.addChild(gBin);
  function sc(t,px){return px*Math.max(.9,Math.min(1.3,cam.z/28))/cam.z/t.width;}
  var kapiK=0,kapiS=null;
  var rotaOnizleme=null,oyS=1,oyTex=-1,planKey='',hedefKey='';

  /* ---------- kamera ---------- */
  function sinirla(){cam.zmin=Math.max(W/WW,H/WH)*(cam.gz?1:2);/* bütün dünya tek ekrana sığmaz: sıkışıyordu (Ömer); öğretici uzak hedef için gz ile sınırı kaldırır */if(cam.z<cam.zmin)cam.z=cam.zmin;if(cam.z>cam.zmax)cam.z=cam.zmax;
    cam.x=Math.min(0,Math.max(W-WW*cam.z,cam.x));cam.y=Math.min(0,Math.max(H-WH*cam.z,cam.y));}
  var sonZ=-1,bulutX=0;
  function uygula(){sinirla();world.position.set(cam.x,cam.y);world.scale.set(cam.z);bulut.tilePosition.set(-cam.x*.25+bulutX,-cam.y*.25);if(Math.abs(cam.z-sonZ)>1e-4){sonZ=cam.z;olcekle();}}
  function merkez(wx,wy,z){cam.z=z;cam.x=W/2-wx*z;cam.y=H/2-wy*z;uygula();}
  function olcekle(){
    var z=cam.z,k=1/z,kucuk=Math.max(.6,Math.min(1.3,z/28)),kale=Math.max(.34,Math.min(1.3,z/28));
    sehirler.forEach(function(c){c.spr.scale.set(c.px*kale*k/c.tw);(c.roz||[]).forEach(function(s){s.visible=z>=14;});});
    kamplar.forEach(function(c){var f=c.px*kucuk*k/c.tw;c.spr.scale.set(f*(c.yon||1),f);if(c.et){var eo=c.reis?.3:.5;c.et.visible=z>=(c.reis?13:20);c.et.scale.set(eo*(c.yon||1),eo);}});
    gorevOlcek(k,kucuk);
    yerler.forEach(function(y){if(y.et9){var ko=y.px*Math.max(.5,Math.min(1.3,z/28));y.spr.scale.set(ko*k/y.tw);y.et9.scale.set(Math.max(.5,Math.min(.72,.5+(z-10)/80))*k);y.et9.y=y.y+(ko*.42+3)*k;y.et9.visible=z>=4;y.uz=false;return;}if(y.kl){y.spr.scale.set(UR.kaleOl(z));y.uz=z<8;return;}y.spr.scale.set(y.px*kucuk*k/y.tw);y.uz=y.koy&&z<(H3?16:49);});
    hareketli.forEach(function(h){var f=h.px*.8*Math.max(.85,Math.min(1.25,z/28))*k/h.tw,sg=h.spr.scale.x<0?-1:1;h.spr.scale.set(f*sg,f);});
    oyS=(resT?74:64)*Math.max(.9,Math.min(1.3,z/28))*k/atT[0].width;oy.scale.set(oyS*(oy.scale.x<0?-1:1),oyS);
    oyHalo.scale.set(58*k/oyHaloT.width*Math.max(.9,Math.min(1.2,z/28)));
    pin.scale.set(34*k/pinT.height);
    halka.scale.set(1/z);
    lb=Math.max(.5,Math.min(.72,.5+(z-10)/80));var ls=lb*k;sehirler.forEach(function(c){c.et.scale.set(ls);c.et.y=c.y+(c.px*kale*.52+3)*k;c.et.x=c.x;});
    if(doku){doku.alpha=Math.max(0,Math.min(1,(z-7)/9));doku.visible=doku.alpha>0;}bolgeKat.visible=z<58;var bk=Math.min(1,6/z);bolgeKat.children.forEach(function(t){t.scale.set(t.__s*bk);});
    roadCiz();etiketSec();rotaCiz();
  }
  var lb=.5;
  function etiketSec(){
    var z=cam.z,list=sehirler.slice().sort(function(a,b){return b.big-a.big;}),kutu=[];
    list.forEach(function(c){var gor=true;if(z<2.4&&!c.big)gor=false;if(z<1.7)gor=false;
      if(gor){var w=c.ew*lb,h=c.eh*lb,sx=c.x*z+cam.x-w/2,sy=c.et.y*z+cam.y,r=[sx-3,sy-2,sx+w+3,sy+h+2];
        for(var i=0;i<kutu.length;i++){var q=kutu[i];if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){gor=false;break;}}if(gor)kutu.push(r);}
      c.et.visible=gor;});
    if(UR)UR.etiket(kutu,z);
  }

  function kesik(g,pts,dash,gap){var on=true,rem=dash;g.moveTo(pts[0][0],pts[0][1]);
    for(var i=1;i<pts.length;i++){var ax=pts[i-1][0],ay=pts[i-1][1],bx=pts[i][0],by=pts[i][1],L=Math.hypot(bx-ax,by-ay);if(L<1e-6)continue;var ux=(bx-ax)/L,uy=(by-ay)/L,t=0;
      while(L-t>rem){t+=rem;var x=ax+ux*t,y=ay+uy*t;if(on)g.lineTo(x,y);else g.moveTo(x,y);on=!on;rem=on?dash:gap;}
      rem-=(L-t);if(on)g.lineTo(bx,by);else g.moveTo(bx,by);}}
  var roadZ=-1;
  function roadCiz(){var z=cam.z;if(UR){if(UR.yol(yolG,z)){roadZ=-1;return;}}if(roadZ>0&&Math.abs(z/roadZ-1)<.04)return;roadZ=z;yolG.clear();
    kenar.forEach(function(k){if(k.deniz){yolG.lineStyle(1.3/z,0xd8ecf6,.16);kesik(yolG,k.pts,3/z,7/z);}else{yolG.lineStyle(1.9/z,0x2a1b0c,.12);kesik(yolG,k.pts,8/z,6/z);}});
    kenar.forEach(function(k){if(!k.deniz){yolG.lineStyle(1.3/z,0xf6ecc4,.34);kesik(yolG,k.pts,8/z,6/z);}});}
  function rotaCiz(){
    rotaG.clear();if(!rotaOnizleme)return;var p=rotaOnizleme,w=3.2/cam.z;
    rotaG.lineStyle(w*2,0x1a120a,.5);rotaG.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)rotaG.lineTo(p[i][0],p[i][1]);
    rotaG.lineStyle(w,0xe8c25a,1);kesik(rotaG,p,9/cam.z,6/cam.z);
  }
  /* ---------- oyuncu hareketi, biniş ve iniş ---------- */
  var takip=true;
  function takipKam(x,y,dt){if(takip){cam.x+=(W/2-x*cam.z-cam.x)*Math.min(1,dt*5);cam.y+=(H*.4-y*cam.z-cam.y)*Math.min(1,dt*5);uygula();}}
  function gecisBaslat(tip,T){
    var ah=Math.max(.6,Math.min(3.2,T.rota.L-T.d-.2)),a=T.rota.at(T.d),b=T.rota.at(T.d+ah);
    oyuncu.gecis={tip:tip,t:0,dur:1.5,T:T,ax:a.x,ay:a.y,bx:b.x,by:b.y,dir:Math.cos(a.ang)<0?-1:1,ah:ah,fo:0};
    oyuncu.x=a.x;oyuncu.y=a.y;}
  function gecisGuncelle(dt){
    var g=oyuncu.gecis,u=Math.min(1,(g.t+=dt)/g.dur),bin=g.tip==='bin';
    function cl(v){return Math.max(0,Math.min(1,v));}
    var wu=cl(((bin?u-.15:u-.1))/.6),wx=g.ax+(g.bx-g.ax)*wu,wy=g.ay+(g.by-g.ay)*wu,fr=((g.t*8)|0)%2;
    var sA=sc(atYalnizT,64),sG=sc(oyGemiT,72),sB=sc(yayaT[0],36);
    gAt.scale.set(g.dir*sA,sA);gGem.scale.set(g.dir*sG,sG);gBin.scale.set(g.dir*sB,sB);
    gGem.visible=gAt.visible=true;
    if(bin){gGem.position.set(g.bx,g.by);gGem.alpha=cl(u/.3);gAt.position.set(g.ax,g.ay);gAt.alpha=u<.7?1:cl(1-(u-.7)/.3);gBin.visible=u>.12&&u<.82;gGem.rotation=Math.sin(zaman*1.8)*.05;}
    else{gGem.position.set(g.ax,g.ay);gGem.alpha=u<.75?1:cl(1-(u-.75)/.25);gAt.position.set(g.bx,g.by);gAt.alpha=cl((u-.5)/.3);gBin.visible=u>.08&&u<.82;gGem.rotation=Math.sin(zaman*1.8)*.05;}
    gBin.texture=yayaT[fr];gBin.position.set(wx,wy-(Math.abs(Math.sin(g.t*14))*.5)/cam.z*1.5);
    oyuncu.x=wx;oyuncu.y=wy;takipKam(wx,wy,dt);
    if(efekt){g.fo-=dt;if(g.fo<=0){g.fo=.14;var sx=bin?g.bx:g.ax,sy2=bin?g.by:g.ay;puf(sx+(Math.random()-.5)*1.4,sy2+.7,{tint:0xffffff,m:1.5,s0:8,s1:26,a:.6});}}
    if(u>=1){var T=g.T;oyuncu.gemi=bin;T.d+=g.ah;var q=T.rota.at(T.d);oyuncu.x=q.x;oyuncu.y=q.y;oy.scale.x=g.dir*oyS;oy.__yon=g.dir;
      gAt.visible=gGem.visible=gBin.visible=false;oyuncu.gecis=null;}}

  /* ---------- etkileşim ---------- */
  var ptr={},nPtr=0,hiz={x:0,y:0},sonT=0,pinch=null,tapBas=null,sonTik=0,ucus=null;
  var dalga=[];var dalgaG=new P.Graphics();ustKat.addChild(dalgaG);
  function rel(e){var r=tuval.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(B3){/* eğik bakışta parmağın altındaki yer: düz kameranın pikseline çevrilir */var q=B3.yer(x,y);return{x:q[0]*cam.z+cam.x,y:q[1]*cam.z+cam.y};}return{x:x,y:y};}
  function uc(wx,wy,z,sn){takip=false;ucus={t:0,d:sn||.7,cx0:(W/2-cam.x)/cam.z,cy0:(H/2-cam.y)/cam.z,z0:cam.z,wx:wx,wy:wy,z1:z};}
  function zoomA(px,py,nz){nz=Math.max(cam.zmin,Math.min(cam.zmax,nz));var wx=(px-cam.x)/cam.z,wy=(py-cam.y)/cam.z;cam.z=nz;cam.x=px-wx*nz;cam.y=py-wy*nz;uygula();}
  tuval.addEventListener('contextmenu',function(e){e.preventDefault();});
  tuval.addEventListener('pointerdown',function(e){var p=rel(e);
    try{tuval.setPointerCapture&&tuval.setPointerCapture(e.pointerId);}catch(x){}ucus=null;
    ptr[e.pointerId]=p;nPtr=Object.keys(ptr).length;hiz.x=hiz.y=0;
    if(nPtr===1)tapBas={x:p.x,y:p.y,t:performance.now()};
    if(nPtr===2){var k=Object.keys(ptr),a=ptr[k[0]],b=ptr[k[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:cam.z};tapBas=null;takip=false;}});
  tuval.addEventListener('pointermove',function(e){
    if(!ptr[e.pointerId])return;var onc=ptr[e.pointerId],yeni=rel(e);
    if(nPtr===1){var dx=yeni.x-onc.x,dy=yeni.y-onc.y;
      if(tapBas&&Math.hypot(yeni.x-tapBas.x,yeni.y-tapBas.y)>9){tapBas=null;takip=false;}
      if(!tapBas){cam.x+=dx;cam.y+=dy;var t=performance.now(),dt=Math.max(1,t-sonT);hiz.x=hiz.x*.6+dx/dt*.4*16;hiz.y=hiz.y*.6+dy/dt*.4*16;sonT=t;uygula();}}
    else if(nPtr===2&&pinch){ptr[e.pointerId]=yeni;var k=Object.keys(ptr),a=ptr[k[0]],b=ptr[k[1]];var d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
      var nz=Math.max(cam.zmin,Math.min(cam.zmax,pinch.z*d/pinch.d));var wx=(mx-cam.x)/cam.z,wy=(my-cam.y)/cam.z;cam.z=nz;cam.x=mx-wx*nz;cam.y=my-wy*nz;uygula();return;}
    ptr[e.pointerId]=yeni;});
  function birak(e){if(!ptr[e.pointerId])return;var p=rel(e);delete ptr[e.pointerId];nPtr=Object.keys(ptr).length;if(nPtr<2)pinch=null;
    if(tapBas&&nPtr===0){if(performance.now()-tapBas.t<420)dokun(p.x,p.y);}tapBas=null;}
  tuval.addEventListener('pointerup',birak);
  tuval.addEventListener('pointercancel',function(e){delete ptr[e.pointerId];nPtr=Object.keys(ptr).length;pinch=null;tapBas=null;});
  tuval.addEventListener('lostpointercapture',function(e){if(ptr[e.pointerId]){delete ptr[e.pointerId];nPtr=Object.keys(ptr).length;pinch=null;tapBas=null;}});
  tuval.addEventListener('wheel',function(e){e.preventDefault();var p=rel(e);zoomA(p.x,p.y,cam.z*Math.exp(-e.deltaY*.0015));takip=false;ucus=null;},{passive:false});
  function proxyTik(attr,val){var e=document.createElement('span');e.setAttribute(attr,val);e.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none';
    (document.querySelector('.harkap')||document.body).appendChild(e);
    try{e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));}finally{if(e.parentNode)e.parentNode.removeChild(e);}}
  function dokun(px,py){
    var now=performance.now(),wx=(px-cam.x)/cam.z,wy=(py-cam.y)/cam.z;
    dalga.push({x:wx,y:wy,t:0});
    if(now-sonTik<320){sonTik=0;zoomA(px,py,cam.z*(H3?1.7:2));return;}
    sonTik=now;
    var en=null,ed=1e9,z=cam.z;
    function dene(d,thr,tip,id){if(d<thr&&d<ed){ed=d;en={tip:tip,id:id};}}
    if(B3){sehirler.forEach(function(c){dene(B3.olc('c',c,wx,wy)*34,34,'c',c.id);});
      Object.keys(gorF).forEach(function(i){var o=gorF[i];if(o.tap)dene(B3.olc(o.K?'kamp':'cete',o,wx,wy)*30,30,'c',o.tap);});
      hareketli.forEach(function(u){if(u.gz!==false)dene(B3.olc('np',u,wx,wy)*30,30,'np',u.id);});
      kamplar.forEach(function(k){if(k.gz===false)return;if(k.pusu)dene(B3.olc('y',k,wx,wy)*24,24,'pusu',1);else if(k.id)dene(B3.olc(k.cete?'cete':'kamp',k,wx,wy)*29,29,'y',k.id);});
      yerler.forEach(function(k){if(k.uz||k.gz===false)return;dene(B3.olc('y',k,wx,wy)*28,28,'y',k.id);});}
    else{sehirler.forEach(function(c){var ya=Math.max(34,c.px*Math.max(.34,Math.min(1.3,z/28))*.5+4);dene(Math.hypot(c.x-wx,c.y-wy)*z*34/ya,34,'c',c.id);});
    Object.keys(gorF).forEach(function(i){var o=gorF[i];if(o.tap)dene(Math.hypot(o.x-wx,o.y-14/z-wy)*z*.9,o.K?36:28,'c',o.tap);});
    hareketli.forEach(function(u){if(u.gz!==false)dene(Math.hypot(u.spr.x-wx,u.spr.y-wy)*z*.8,30,'np',u.id);});
    kamplar.forEach(function(k){if(k.id&&k.gz!==false)dene(Math.hypot(k.x-wx,k.y-wy)*z*.9,28,'y',k.id);});
    kamplar.forEach(function(k){if(k.pusu&&k.gz!==false)dene(Math.hypot(k.x-wx,k.y-wy)*z*.95,22,'pusu',1);});
    yerler.forEach(function(k){if(k.uz||k.gz===false)return;dene(Math.hypot(k.x-wx,k.y-(k.kl?.35:0)-wy)*z*.9,k.koy?24:28,'y',k.id);});}
    /* şehrin üstüne denk gelen kervan, ordu ya da çete dokunuşu çalmaz: şehre basıldıysa şehir seçilir, ötekiler için haritayı yaklaştır */
    if(en&&en.tip!=='c'){var sEn=null,sD=30;sehirler.forEach(function(c){var d=B3?B3.olc('c',c,wx,wy)*30:Math.hypot(c.x-wx,c.y-wy)*z;if(d<sD){sD=d;sEn=c.id;}});
      if(sEn&&ed+(en.tip==='np'?20:10)>sD)en={tip:'c',id:sEn};}
    var A=S&&S.ekran==='oyun'&&S.mod==='dunya';if(!A)return;
    /* zaten gidilen yere dokunmak yolculuğu baştan başlatmaz (gemi parası ikinci kez alınmaz); duruyorsa devam ettirir */
    var ak=S.aktif;if(en&&ak&&ak.tur==='yol'&&!ak.nokta&&(en.tip==='c'?!ak.yer&&ak.to===en.id:en.tip==='y'&&ak.yer===en.id)){
      if(ak.bekle218)proxyTik('data-sd','dur');else try{toast('🧭 Zaten oraya gidiyorsun.');}catch(e){}return;}
    if(en&&en.tip==='pusu'){try{toast('☠ Bu yolu haydutlar kesiyor. Geçerken pusuya düşebilirsin.');}catch(e){}return;}
    if(en&&en.tip==='y'&&en.id==='koyum'&&window.__ky99&&window.__ky99.dokun())return;
    if(en&&en.tip==='y'&&YER[en.id]&&YER[en.id].tur==='cete'&&!S.enc&&!S.savas&&window.__av97&&window.__av97.kart(en.id))return;/* çete: peşine düş ya da yanaş */
    if(en){proxyTik(en.tip==='c'?'data-c':en.tip==='y'?'data-y':'data-np',en.id);
      if(en.tip!=='np'&&!S.aktif&&!S.enc&&!S.savas&&!S.yerOlay&&(S.hedefYer||(S.hedef&&(S.hedef!==S.sehir||S.poz218)))){try{yolaBasla(false);}catch(e){}}
      return;}
    if(S.enc||S.savas||S.yerOlay)return;
    var F=window.__sd218;
    if(S.aktif){
      if(S.aktif.tur==='yol'&&(!S.aktif.durdu||S.aktif.bekle218)&&F){
        if(denizMi(wx,wy)){try{toast('🌊 Denizin ortasına ordugâh kurulmaz.');}catch(e){}return;}
        try{F.dur();F.noktayaGit(wx,wy);}catch(e){}}
      return;}
    if(denizMi(wx,wy)){try{toast('🌊 Denizin ortasına ordugâh kurulmaz.');}catch(e){}return;}
    S.hedef=null;S.hedefYer=null;UI.nokta218={x:wx,y:wy};render();
    if(F){var pop=document.getElementById('sd218p');if(pop)pop.remove();try{F.noktayaGit(wx,wy);}catch(e){}}}
  /* ---------- seçim: rota önizleme, halka, iğne ---------- */
  function aktifVar(){return S&&S.aktif&&S.aktif.tur==='yol'?S.aktif:null;}
  function hedefBul(){if(aktifVar())return null;
    if(S.hedefYer&&YER[S.hedefYer]&&YER[S.hedefYer].x!==undefined)return{x:YER[S.hedefYer].x,y:YER[S.hedefYer].y,key:'y'+S.hedefYer,n:null};
    if(S.hedef&&sehir[S.hedef])return{x:sehir[S.hedef].x,y:sehir[S.hedef].y,key:'c'+S.hedef,n:sehir[S.hedef].n};
    if(UI.nokta218)return{x:UI.nokta218.x,y:UI.nokta218.y,key:'n',nok:1,n:null};
    return null;}
  function hedefSenk(ilk){
    if(aktifVar())return;
    var h=hedefBul(),P0=oyuncuKonum();
    if(!h){if(planKey||hedefKey){planKey='';hedefKey='';rotaOnizleme=null;rotaCiz();}halka.visible=false;pin.visible=false;return;}
    var key=h.key+'|'+P0.x.toFixed(1)+','+P0.y.toFixed(1);
    if(h.nok){pin.visible=true;halka.visible=false;pin.position.set(h.x,h.y);}else{halka.visible=true;pin.visible=false;halka.position.set(h.x,h.y);}
    if(key!==planKey){planKey=key;var pl=null;try{pl=planRota(P0.x,P0.y,h.x,h.y,h.n,false,!!S.poz218);}catch(e){}rotaOnizleme=pl?pl.pts:null;rotaCiz();}
    if(h.key!==hedefKey){hedefKey=h.key;if(!ilk){var zz=Math.max(cam.z,25);uc(h.x,h.y+(H*.2)/zz,zz,.7);}}}
  /* ---------- görüş: açılmış yerdeki her şey görünür (Ömer: yalnız dibindekiler görününce "kayboldular"); görev ya da hedef olan sisin üstünde de durur ---------- */
  var gorX=-99,gorY=-99;
  function gorSenk(){var Q=window.__ss93;if(!Q)return;Q.ac(oyuncu.x,oyuncu.y);gorX=oyuncu.x;gorY=oyuncu.y;sisCiz();
    var r=Q.R(),onem={};(S.ceteler||[]).forEach(function(C){if(C.gorev||C.av)onem[C.id]=1;});if(S.hedefYer)onem[S.hedefYer]=1;if(S.aktif&&S.aktif.yer)onem[S.aktif.yer]=1;
    function yk(x,y){return Math.hypot(x-oyuncu.x,y-oyuncu.y)<=r;}
    kamplar.concat(yerler).forEach(function(o){var on=!!onem[o.id];o.gz=!!(on||Q.acik(o.x,o.y)||((o.cete||o.pusu)&&yk(o.x,o.y)));var kat=on&&!Q.acik(o.x,o.y)?onKat:yerKat;if(o.spr.parent!==kat)kat.addChild(o.spr);});
    hareketli.forEach(function(h){h.gz=!!h.p.av||h.p.kul==='oyuncu'||Q.acik(h.spr.x,h.spr.y)||yk(h.spr.x,h.spr.y);});}
  function gorCiz(dt){var k=Math.min(1,dt*4),f=function(o){var h=o.gz===false||o.uz?0:1;if(o.al==null)o.al=h;o.al+=(h-o.al)*k;if(Math.abs(h-o.al)<.03)o.al=h;o.spr.alpha=o.al;o.spr.visible=o.al>0;};kamplar.forEach(f);yerler.forEach(f);hareketli.forEach(f);}
  /* ---------- senkron: oyun durumundan görünümü güncelle ---------- */
  function senk(ilk){
    var ch=false;
    try{sahipSenk(false);}catch(e){}
    try{ch=yerSenk()||ch;}catch(e){}
    try{ch=hayduSenk()||ch;}catch(e){}
    try{birimSenk();}catch(e){}
    try{atliSec();gorevSenk();}catch(e){}
    if(ch)olcekle();
    try{gorSenk();}catch(e){}
    try{hedefSenk(ilk);}catch(e){}}

  /* ---------- ana döngü ---------- */
  var efekt=true;if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)efekt=false;
  bulut.visible=kusKat.visible=parKat.visible=efekt;
  var zaman=0,senkT=0,urHaz=0,kaleHaz=0;
  function ilkKonum(){var P0=oyuncuKonum();oyuncu.x=P0.x;oyuncu.y=P0.y;oyuncu.gemi=false;oyuncu.gecis=null;oyuncu.T=null;oyuncu.init=true;ucus=null;rotaOnizleme=null;rotaCiz();
    gAt.visible=gGem.visible=gBin.visible=false;ptr={};nPtr=0;pinch=null;tapBas=null;
    var a=aktifVar();if(a){var r=aktifRota(a),q=r.at(Math.max(0,Math.min(1,a.p||0))*r.L);oyuncu.x=q.x;oyuncu.y=q.y;}
    planKey='';hedefKey='';cam.gz=0;merkez(oyuncu.x,oyuncu.y+(a?0:(H*.12)/Math.max(cam.z,28)),Math.max(cam.z,a?29:28));takip=!!a;}
  function oyuncuGuncelle(dt){
    var a=aktifVar(),gal=false;
    if(oyuncu.gecis){gecisGuncelle(dt);}
    else if(a){
      var T=oyuncu.T;
      if(!T||T.a!==a){var r=aktifRota(a);T=oyuncu.T={a:a,rota:r,d:Math.max(0,Math.min(1,a.p||0))*r.L};oyuncu.gemi=false;
        rotaOnizleme=r.p;rotaCiz();halka.visible=false;pin.visible=false;planKey='';hedefKey='';
        var q0=r.at(T.d);if(T.d<.5){oyuncu.x=q0.x;oyuncu.y=q0.y;}
        /* hedefe başlayan uçuş (hedefSenk) iptal: kamera hedefe kayıp geri sıçramasın, oyuncuya yumuşakça dönsün */
        cam.gz=0;var z1=Math.max(cam.z,29);uc(oyuncu.x,oyuncu.y+H*.1/z1,z1,.5);}
      var tgt=Math.max(0,Math.min(1,a.p||0))*T.rota.L,gap=tgt-T.d;
      T.d+=gap*Math.min(1,dt*6);if(Math.abs(tgt-T.d)<.004)T.d=tgt;
      var q=T.rota.at(T.d);
      if(q.sea!==oyuncu.gemi){if(T.rota.L-T.d>.6&&gap>.01&&oyuncu.init){gecisBaslat(q.sea?'bin':'in',T);return gal;}oyuncu.gemi=q.sea;}
      oyuncu.x=q.x;oyuncu.y=q.y;var sol=Math.cos(q.ang)<0;oy.scale.x=(sol?-1:1)*oyS;oy.__yon=sol?-1:1;
      gal=gap>.02&&!a.durdu;
      takipKam(q.x,q.y,dt);
      if(gal&&efekt&&ekranda(q.x,q.y,50)){oy.__s=(oy.__s||0)-dt;if(oy.__s<=0){oy.__s=oyuncu.gemi?.13:.09;var yn=oy.__yon||1;
        if(oyuncu.gemi)puf(q.x-Math.cos(q.ang)*2,q.y+.6,{tint:0xffffff,m:1.7,s0:7,s1:24,a:.6});else puf(q.x-yn*2.4,q.y+.8,{tint:0xcdb88c,m:1.3,vx:-yn*6,vy:-8,s0:6,s1:22,a:.55});}}}
    else{
      if(oyuncu.T){oyuncu.T=null;rotaOnizleme=null;rotaCiz();planKey='';hedefKey='';}
      oyuncu.gemi=false;var P0=oyuncuKonum(),dx=P0.x-oyuncu.x,dy=P0.y-oyuncu.y,dd=Math.hypot(dx,dy);
      if(dd>25||!oyuncu.init){oyuncu.x=P0.x;oyuncu.y=P0.y;oyuncu.init=true;}
      else if(dd>.04){var st=S.av97?dd*Math.min(1,dt*7):Math.min(dd,12*dt);oyuncu.x+=dx/dd*st;oyuncu.y+=dy/dd*st;gal=true;var sl=dx<0;oy.scale.x=(sl?-1:1)*oyS;oy.__yon=sl?-1:1;}
      if(S.av97)takipKam(oyuncu.x,oyuncu.y,dt);}
    return gal;}
  app.ticker.add(function(){
    var dtMs=app.ticker.elapsedMS,dt=Math.min(.05,dtMs/1000);zaman+=dt;
    senkT-=dt;if(senkT<=0){senkT=.7;senk(false);}
    if(ucus){ucus.t+=dt;var u=Math.min(1,ucus.t/ucus.d),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,z=ucus.z0*Math.pow(ucus.z1/ucus.z0,e),cx=ucus.cx0+(ucus.wx-ucus.cx0)*e,cy=ucus.cy0+(ucus.wy-ucus.cy0)*e;
      cam.z=z;cam.x=W/2-cx*z;cam.y=H/2-cy*z;uygula();if(u>=1){ucus=null;takip=!!oyuncu.T;}}
    if(nPtr===0&&(Math.abs(hiz.x)>.05||Math.abs(hiz.y)>.05)){cam.x+=hiz.x;cam.y+=hiz.y;var f=Math.pow(.92,dtMs/16.7);hiz.x*=f;hiz.y*=f;uygula();}
    /* şehir bayrakları ve bacalar */
    if(efekt&&cam.z>=2){for(var i=0;i<sehirler.length;i++){var c=sehirler[i],b=c.bay;b.skew.y=Math.sin(zaman*4.2+c.ph)*.3;b.scale.x=1+.1*Math.sin(zaman*6.1+c.ph);}
      sehirler.forEach(function(c){if(c.big&&cam.z>=3&&ekranda(c.x,c.y,30)){c.dum=(c.dum||0)-dt;if(c.dum<=0){c.dum=1.1;puf(c.x-1.2/cam.z*6,c.y-c.px*.3/cam.z,{tint:0xe6e0d4,m:2.4,vx:5,vy:-9,s0:4,s1:14,a:.4});}}});}
    /* kamplar */
    kamplar.forEach(function(k){if(k.pusu)return;
      if(k.cete){/* devriye: kendi yerinin çevresinde noktadan noktaya yürür, arada durur (Ömer, 26 Aralık: "haydutlar duruyor") */
        var yur=ceteYuru(k,dt),ux=k.hx-k.x;k.spr.position.set(k.x,k.y);if(!ekranda(k.x,k.y,60))return;
        if(yur&&Math.abs(ux)>.05){var yn=ux<0?-1:1;if(yn!==k.yon){k.yon=yn;k.spr.scale.x=Math.abs(k.spr.scale.x)*yn;k.et.scale.x=Math.abs(k.et.scale.x)*yn;}}
        if(efekt){k.spr.texture=ceteT[k.boy][yur?Math.floor(zaman*(resT?6:3.2)+k.ph)%ceteT[k.boy].length:0];k.bay.skew.y=Math.sin(zaman*5+k.ph)*.32;}return;}
      var f=.88+.12*Math.sin(zaman*9+k.ph)+.05*Math.sin(zaman*23+k.ph*2);
      if(efekt){k.ates.alpha=.75+.25*f;if(!k.res)k.ates.scale.set(.9+.12*f);else k.ates.alpha=.35+.6*f;k.bay.skew.y=Math.sin(zaman*5+k.ph)*(k.res?.16:.32);k.bay.scale.x=1+.1*Math.sin(zaman*7+k.ph);
        if(k.gz!==false&&ekranda(k.x,k.y,40)&&cam.z>=2.2){k.sayac-=dt;if(k.sayac<=0){k.sayac=.45;puf(k.x+.4/cam.z,k.y-4/cam.z*3,{tint:0x6a645c,m:2.2,vx:6,vy:-14,s0:6,s1:24,a:.5});}}}});
    if(UR){if(UR.kare(dt,W,H)&&!urHaz){urHaz=1;roadZ=-1;roadCiz();}
      if(!kaleHaz&&UR.kaleHazir()){kaleHaz=1;yerler.forEach(function(o){if(o.koy&&!o.kl&&YER[o.id])o.kl=UR.kaleKur(YER[o.id],o.spr);});olcekle();}}
    gorevCiz();
    /* ordu ve kervanlar: oyunun günlük ilerlemesini yumuşatarak izler */
    var ya=aktifVar(),gs=ya&&!ya.durdu?Math.max(.6,ya.sure/ya.gun/(UI.hiz||1)):5;
    hareketli.forEach(function(h){
      var r=h.rota;if(!r)return;var tt=h.p.t||0,gn=Math.max(1,h.p.gun||4),yr=false,q;
      if(h.eski){/* gün dönünce yeni yola geçti ama figür daha varmadı: önce eski yolunu bitirir */h.eski.vt+=dt*3/h.eski.rota.L;yr=true;if(h.eski.vt>=1)h.eski=null;else q=h.eski.rota.at(h.eski.vt*h.eski.rota.L);}
      if(h.p.av){/* kovalamacada: oyun_97 yürütür */if(h.ax==null){h.ax=h.spr.x;h.ay=h.spr.y;}var kx=h.p.av.x-h.ax,ky=h.p.av.y-h.ay,kk=Math.min(1,dt*7);h.ax+=kx*kk;h.ay+=ky*kk;h.vt=tt;yr=Math.hypot(kx,ky)>.03;q={x:h.ax,y:h.ay,ang:Math.abs(kx)<.02?(h.spr.scale.x<0?3.14:0):Math.atan2(ky,kx)};h.eski=null;}
      if(!q){
        if(tt<h.vt-.5)h.vt=tt;
        var ara=tt-h.vt;
        if(ara>.0005){h.vt=Math.min(tt,h.vt+dt/gn/gs*Math.max(1,ara*gn));yr=true;}   /* günlük yolunu bütün güne yayar; sıçrayıp durmaz */
        else if(!ya&&/^(kv|or)/.test(h.p.id)&&tt<.95){h.p.t=h.vt=Math.min(.95,tt+dt/gn/18);yr=true;}   /* oyuncu haritada dururken dünya yavaşça yürür; varış yine gün geçince olur */
        q=r.at(Math.max(0,Math.min(1,h.vt))*r.L);}
      if(h.ax!=null&&!h.p.av){/* bırakılınca yoluna yürüyerek döner */var gx=q.x-h.ax,gy=q.y-h.ay,gm=Math.hypot(gx,gy);if(gm<.1)h.ax=null;else{var gs2=Math.min(gm,dt*4);h.ax+=gx/gm*gs2;h.ay+=gy/gm*gs2;yr=true;q={x:h.ax,y:h.ay,ang:Math.atan2(gy,gx)};}}
      h.spr.position.set(q.x,q.y);
      var sol=Math.cos(q.ang)<0,sc2=Math.abs(h.spr.scale.x);h.spr.scale.x=sol?-sc2:sc2;
      if(efekt){if(h.gemi){h.spr.rotation=Math.sin(zaman*1.6+h.ph)*.07;if(h.bay)h.bay.skew.y=Math.sin(zaman*5+h.ph)*.3;
          if(h.gz!==false&&ekranda(q.x,q.y,50)){h.sayac-=dt;if(h.sayac<=0){h.sayac=.16;puf(q.x-Math.cos(q.ang)*2.2,q.y-Math.sin(q.ang)*2.2+.6,{tint:0xffffff,m:1.6,s0:6,s1:20,a:.55});}}}
        else{if(h.K)h.spr.texture=kareSec(h.K,yr,h.ph);else if(yr) h.spr.rotation=Math.sin(zaman*9+h.ph)*.025;if(h.bay)h.bay.skew.y=Math.sin(zaman*5+h.ph)*.3;
          if(yr&&h.gz!==false&&ekranda(q.x,q.y,50)){h.sayac-=dt;if(h.sayac<=0){h.sayac=.28;puf(q.x-Math.cos(q.ang)*1.4,q.y+.5,{tint:0xcdb88c,m:1.4,vx:-4,vy:-6,s0:5,s1:18,a:.45});}}}}});
    /* oyuncu */
    var gal=oyuncuGuncelle(dt);if(Math.abs(oyuncu.x-gorX)+Math.abs(oyuncu.y-gorY)>1)try{gorSenk();}catch(e){}gorCiz(dt);
    oy.visible=!oyuncu.gecis;
    var yeniT=oyuncu.gemi?-2:resT?(gal?1+((zaman*11)|0)%8:0):(gal?(((zaman*11)|0)%6):6+(((zaman*3)|0)%4));
    if(yeniT!==oyTex){oyTex=yeniT;if(yeniT===-2){oy.texture=oyGemiT;oy.anchor.set(.5,.72);oyBay.visible=false;oyBayG.visible=true;}else{oy.texture=atT[yeniT];oy.anchor.set(.5,resT?.9:.74);oyBay.visible=true;oyBayG.visible=false;}}
    oyS=(oyuncu.gemi?72:resT?74*(1-.2*kapiK):64)*Math.max(.9,Math.min(1.3,cam.z/28))/cam.z/oy.texture.width;
    var yb=oy.scale.x<0?-1:1,zp=efekt&&!gal?Math.sin(zaman*3)*.025:0,bob=efekt&&oyuncu.gemi?Math.sin(zaman*2.2)*.5/cam.z*2:0;
    oy.scale.set(yb*oyS,oyS*(1+zp));oy.position.set(oyuncu.x,oyuncu.y+bob+(gal&&!oyuncu.gemi&&efekt?-Math.abs(Math.sin(zaman*9))*.6/cam.z*1.5:0));
    oy.rotation=efekt&&oyuncu.gemi?Math.sin(zaman*1.8)*.05:0;
    oyBay.skew.y=Math.sin(zaman*6)*.3;oyBayG.skew.y=Math.sin(zaman*6)*.3;oyBay.scale.x=oyBayG.scale.x=1+.1*Math.sin(zaman*8);
    /* şehirdeyken atlı şehri örtmesin: kapının önünde durur (yalnız çizim) */
    var kc=null;if(resT&&!gal&&!oyuncu.gemi&&!aktifVar())for(var ki=0;ki<sehirler.length;ki++){var ks_=sehirler[ki];if(Math.hypot(ks_.x-oyuncu.x,ks_.y-oyuncu.y)<1.2){kc=ks_;break;}}
    kapiK+=((kc?1:0)-kapiK)*Math.min(1,dt*6);if(kc)kapiS=kc;if(kapiS&&kapiK>.01){var kb=kapiS.px*Math.max(.34,Math.min(1.3,cam.z/28))/cam.z*kapiK;oy.x-=kb*.44;oy.y+=kb*.34;}
    oyHalo.position.set(oy.x,oy.y);oyHalo.alpha=.65+(efekt?.25*Math.sin(zaman*3):0);
    if(halka.visible){var pl=(zaman*1.4)%1;halka.alpha=1-pl*.7;halka.scale.set((1+pl*.25)/cam.z*Math.max(.9,Math.min(1.3,cam.z/28)));}
    if(pin.visible&&efekt){pin.scale.y=Math.abs(pin.scale.x)*(1+.04*Math.sin(zaman*4));}
    /* kuşlar */
    if(efekt)kuslar.forEach(function(k){k.x+=k.vx*dt;k.y+=k.vy*dt;if(k.x<-6)k.x=WW+6;if(k.x>WW+6)k.x=-6;if(k.y<0)k.y=WH;if(k.y>WH)k.y=0;
      var fr=((zaman*7+k.ph)|0)%2;k.spr.texture=kusT[fr];k.spr.position.set(k.x,k.y);var s=15/cam.z/kusT[0].width;k.spr.scale.set(s*(k.vx<0?-1:1),s);});
    parcikGuncelle(dt);
    dalgaG.clear();for(var i=dalga.length-1;i>=0;i--){var d=dalga[i];d.t+=dt;if(d.t>.5){dalga.splice(i,1);continue;}var u2=d.t/.5;dalgaG.lineStyle(2/cam.z,0xf2e6c4,1-u2);dalgaG.drawCircle(d.x,d.y,(6+u2*26)/cam.z);}
    bulutX+=efekt?dt*14:0;if(efekt)bulut.tilePosition.set(-cam.x*.25+bulutX,-cam.y*.25);
  });
  function boyut(){var w=host.clientWidth,h=host.clientHeight;if(!w||!h||(w===W&&h===H))return;W=w;H=h;app.renderer.resize(W,H);app.view.style.width='100%';app.view.style.height='100%';bulut.width=W;bulut.height=H;uygula();if(B3)B3.boy(W,H);}
  function zoomDugme(yon){cam.gz=0;var z=cam.z*(yon>0?1.6:1/1.6);var cx=(W/2-cam.x)/cam.z,cy=(H/2-cam.y)/cam.z;uc(cx,cy,Math.max(cam.zmin,Math.min(cam.zmax,z)),.35);}
  function orta(){takip=false;cam.gz=0;var a=aktifVar();uc(oyuncu.x,oyuncu.y+(a?0:(H*.12)/Math.max(cam.z,28)),Math.max(cam.z,a?29:27),.6);if(a)setTimeout(function(){takip=true;},650);}
  /* öğretici: gösterilen şehir ekran dışındaysa oyuncuyla ikisini birden sığdır */
  function goster(c){var k=sehir[c];if(!k)return;var dx=Math.abs(k.x-oyuncu.x),dy=Math.abs(k.y-oyuncu.y),z;cam.gz=1;sinirla();z=Math.max(cam.zmin,Math.min(28,(W-150)/Math.max(1,dx),(H-330)/Math.max(1,dy)));uc((k.x+oyuncu.x)/2,(k.y+oyuncu.y)/2+30/z,z,.6);}
  boyut();uygula();
  /* ---------- gece (oyun_37): karartma üstüne şehir, kamp ve oyuncu ışıkları ---------- */
  var geceV=0,geceG=new P.Sprite(P.Texture.WHITE);geceG.visible=false;app.stage.addChild(geceG);
  var isikKat=new P.Container();isikKat.visible=false;app.stage.addChild(isikKat);var isiklar=[];
  function isik(i){var s=isiklar[i];if(!s){s=new P.Sprite(puffT);s.anchor.set(.5);s.blendMode=P.BLEND_MODES.ADD;isikKat.addChild(s);isiklar[i]=s;}s.visible=true;return s;}
  var gKamp=new P.Sprite(kampT);gKamp.anchor.set(.5);gKamp.visible=false;ustKat.addChild(gKamp);
  function geceCiz(dt){
    var g=window.__gece37?window.__gece37():null,h=g?g.k:0;geceV+=(h-geceV)*Math.min(1,dt*4);if(Math.abs(h-geceV)<.004)geceV=h;
    var v=geceV;gKamp.visible=!!(g&&g.kamp);if(gKamp.visible){gKamp.position.set(oyuncu.x+30/cam.z,oyuncu.y);gKamp.scale.set(44/cam.z/kampT.width);}
    geceG.visible=isikKat.visible=v>.01;if(v<=.01)return;
    var u=Math.min(1,v*1.3),kr=function(a,b){return Math.round(a+(b-a)*u);};   /* akşam kızılı → gece mavisi */
    geceG.tint=(kr(0xa8,0x08)<<16)|(kr(0x48,0x12)<<8)|kr(0x18,0x36);geceG.alpha=.6*v;geceG.width=W;geceG.height=H;
    isikKat.position.set(cam.x,cam.y);isikKat.scale.set(cam.z);
    var n=0,k=1/cam.z/64,s,i,o;
    for(i=0;i<sehirler.length;i++){o=sehirler[i];if(!ekranda(o.x,o.y,60))continue;s=isik(n++);s.position.set(o.x,o.y);s.tint=0xffb85a;s.scale.set((o.big?104:74)*k);s.alpha=v*(.42+(efekt?.05*Math.sin(zaman*5+o.ph):0));}
    for(i=0;i<kamplar.length;i++){o=kamplar[i];if(o.gz===false||!ekranda(o.x,o.y,40))continue;s=isik(n++);s.position.set(o.x,o.y);s.tint=0xff7a2a;s.scale.set(44*k);s.alpha=v*(.42+(efekt?.08*Math.sin(zaman*9+(o.ph||0)):0));}
    s=isik(n++);s.position.set(oyuncu.x+(gKamp.visible?15/cam.z:0),oyuncu.y);s.tint=0xffcf86;s.scale.set((gKamp.visible?170:120)*k);s.alpha=v*(gKamp.visible?.34:.22);
    for(;n<isiklar.length;n++)isiklar[n].visible=false;}
  app.ticker.add(function(){geceCiz(Math.min(.05,app.ticker.elapsedMS/1000));});

  /* ---------- Ömer'in çizimleri ve yürüyen birlikler (25 Aralık) ----------
     Kamp, yıkık kamp ve haydut kalesi kart/harita/*.webp; ordu, çete, kervan ve görev figürleri savaş atlasından (__tvIMG.b) dört kareye dizilir.
     Resimler inene kadar (ya da inmezse) eski çizimler durur. */
  var BR=76,resT=null,gorF={},yikF={},gorSay=0;
  function resimYukle(u){return new Promise(function(ok,hay){var i=new Image();i.onload=function(){ok(i);};i.onerror=hay;i.src=u;});}
  function resDoku(im){return new P.Texture(new P.BaseTexture(im,{resolution:im.naturalWidth/BR,mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR}));}
  /* L: [hücre sütunu, satırı, x, y, boy, aynala, kare sırası]; HALK: sv_halk'tan [sx,sy,w,h] kareleri */
  function grupYap(at,hk,L,bayrakX){var BW=76,BH=58,K=4,c=document.createElement('canvas');c.width=BW*K*4;c.height=BH*K;var g=c.getContext('2d');g.scale(K,K);
    L=L.slice().sort(function(a,b){return a.y-b.y;});
    for(var f=0;f<4;f++){var X=f*BW+BW/2,Y=BH*.75;
      g.fillStyle='rgba(26,18,10,.3)';L.forEach(function(o){g.beginPath();g.ellipse(X+o.x,Y+o.y,o.g||o.b*.25,o.b*.085,0,0,6.3);g.fill();});
      if(bayrakX!=null){g.strokeStyle='#1a120a';g.lineWidth=1.4;g.beginPath();g.moveTo(X+bayrakX,Y+2);g.lineTo(X+bayrakX,Y-39);g.stroke();}
      L.forEach(function(o,i){var k=(f+i)%4,zp=o.s?0:Math.abs(Math.sin(k*1.5708))*-.9;g.save();g.translate(X+o.x,Y+o.y+zp);if(o.a)g.scale(-1,1);
        if(o.h){var r=o.h[k%o.h.length],w=o.b*r[2]/r[3];g.drawImage(o.im||hk,r[0],r[1],r[2],r[3],-w/2,-o.b,w,o.b);}
        else g.drawImage(at,(o.c+k)*128+1,o.r*128+1,126,126,-o.b/2,-o.b*.9,o.b,o.b);g.restore();});}
    var bt=new P.BaseTexture(c,{resolution:K,mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR}),T=[];
    for(f=0;f<4;f++){var t=new P.Texture(bt,new P.Rectangle(f*BW,0,BW,BH));t.__fx=bayrakX==null?0:bayrakX;t.__fy=-36;T.push(t);}return T;}
  /* dokuz kareli şeritte ilk kare durma, sekizi yürüyüştür */
  function kareSec(T,yur,ph){var n=Math.floor(zaman*(T.length===9?10:6)+(ph||0));return T.length===9?T[yur?1+n%8:0]:T[yur?n%4:0];}
  function seritDoku(im,ay,fx,fy){var w=im.naturalWidth/9,bt=new P.BaseTexture(im,{resolution:w/BR,mipmap:P.MIPMAP_MODES.ON,scaleMode:P.SCALE_MODES.LINEAR}),T=[];
    for(var i=0;i<9;i++){var t=new P.Texture(bt,new P.Rectangle(i*BR,0,BR-.01,bt.height-.01));t.__ay=ay;t.__fx=fx||0;t.__fy=fy||0;T.push(t);}return T;}
  /* atlı oyuncunun cinsiyetine göredir; kayıt yüklenince ya da varis başa geçince değişir */
  var atliT=null;function atliSec(){if(!atliT)return;var T=S&&S.cins==='kadin'?atliT.k:atliT.e;if(atT!==T){atT=T;oyTex=-9;}}
  function resimKur(at,hk,R){
    var TUC=[[31,207,73,180],[178,207,68,180],[323,207,76,180]],BEY=[[481,407,67,180],[621,406,66,181],[770,407,68,180]];
    function yaya(r,c,x,y,b){return{c:c,r:r,x:x,y:y,b:b||27};}
    function atli(d,x,y,b){return d?{c:8,r:1,x:x,y:y,b:b||35,a:1}:{c:8,r:5,x:x,y:y,b:b||35};}
    var kmt={c:12,r:1,x:14,y:3,b:35},h=function(x,y,b){return yaya(5,12,x,y,b);};
    ceteT=[[h(-7,0),h(7,2)],[h(-15,-1),h(-5,3),h(6,-2),h(16,2)],[h(-21,-2),h(-12,3),h(-3,-3),h(5,4),h(13,-2),h(22,2)]].map(function(L,i){return grupYap(at,hk,L,[-17,-25,-31][i]);});
    var OD={osm:[kmt,yaya(0,0,-20,-1),yaya(0,0,-8,3),atli(1,0,-7)],kir:[kmt,atli(1,-20,-2),atli(1,-5,4),atli(1,1,-8)],saf:[atli(1,17,2),yaya(9,4,-20,0,31),yaya(9,4,-9,4,31),yaya(9,4,1,-3,31)],
      mos:[yaya(9,0,-20,-1,31),yaya(9,0,-9,4,31),yaya(9,0,2,-3,31),yaya(9,0,13,3,31)],ven:[atli(0,17,2),yaya(9,8,-20,0),yaya(9,8,-9,4),yaya(5,0,1,-3)],
      fra:[atli(0,17,2),yaya(5,4,-20,0),yaya(5,0,-9,4),yaya(5,0,1,-3)],alm:[atli(0,17,2),yaya(5,0,-20,0),yaya(5,0,-9,4),yaya(9,8,1,-3)],leh:[atli(0,17,2),atli(0,-18,-1),atli(0,-2,4)]};
    ordT={};Object.keys(KR).forEach(function(k){ordT[k]=grupYap(at,hk,OD[k]||OD.alm,-31);});
    arabaT=seritDoku(R.kervan,.93);atliT={e:seritDoku(R.atli,.9,-16.7,-68),k:seritDoku(R.atli_k,.9,-16.7,-68)};atliSec();oyBay.position.set(atT[0].__fx,atT[0].__fy);
    var kw=R.kervan.naturalWidth/9,kh=R.kervan.naturalHeight,arb=function(x,y){return{im:R.kervan,h:[1,3,5,7].map(function(i){return[i*kw,0,kw,kh];}),x:x,y:y,b:38,g:1,s:1};};
    gorT={ulak:grupYap(at,hk,[atli(1,0,2,42)]),mal:grupYap(at,hk,[arb(-7,-1),{h:TUC,x:27,y:3,b:25}]),bey:grupYap(at,hk,[{h:BEY,x:-6,y:1,b:28,s:1},yaya(5,0,9,3)]),
      kervan:arabaT,cete:ceteT[1]};
    resT={kamp:resDoku(R.kamp),yikik:resDoku(R.yikik),kale:resDoku(R.kale),bayrak:resDoku(R.bayrak),sehir:{}};
    ['i','o','v','k','kk'].forEach(function(s){var t=resDoku(R['s_'+s]);t.__fx=s==='kk'?8.3:-21;t.__fy=s==='kk'?-24.5:-19;resT.sehir[s]=t;});
    ikT={};sehirler.forEach(function(c){c.rozK=null;sehirBoya(c);});rozSenk();
    /* eskileri kaldır, senk yenilerini kurar */
    Object.keys(yerS).forEach(function(id){var o=yerS[id];if(!o.kamp)return;o.spr.destroy({children:true});kamplar.splice(kamplar.indexOf(o),1);delete yerS[id];});
    Object.keys(birimler).forEach(function(id){var u=birimler[id];u.spr.destroy({children:true});hareketli.splice(hareketli.indexOf(u),1);delete birimler[id];});
    senk(false);olcekle();}
  var gorT={};
  /* resimli kamp ya da haydut kalesi: bayrak ve ateş ayrı parçadır, oynar */
  function resimKamp(kale){var s=new P.Sprite(kale?resT.kale:resT.kamp);s.anchor.set(.5);var y=new P.Container(),b=new P.Sprite(resT.bayrak);
    if(kale){var d=new P.Graphics();d.lineStyle(1.1,0x2a1a0e).moveTo(0,-17).lineTo(0,-39);s.addChild(d);y.position.set(.3,-38.5);b.scale.set(.25);}else{y.position.set(5.2,-34.8);b.scale.set(.2);}
    y.addChild(b);s.addChild(y);var a=new P.Container();(kale?[[-8.6,1.9],[12.6,2.6]]:[[2.4,14.4]]).forEach(function(q){var p=new P.Sprite(puffT);p.anchor.set(.5);p.tint=0xff8a2a;p.blendMode=P.BLEND_MODES.ADD;p.position.set(q[0],q[1]);p.scale.set((kale?9:12)/puffT.width);a.addChild(p);});s.addChild(a);
    return{spr:s,bay:y,ates:a};}
  /* ---- görev figürleri: işin geçtiği yerde gidip gelir, tepesinde altın ünlem durur ---- */
  function unlem(){var c=new P.Container(),g=new P.Graphics();g.lineStyle(1.2,0x3a2008).beginFill(0xf2c75c).drawCircle(0,0,6.4).endFill();var t=new P.Text('!',{fontFamily:'Georgia,serif',fontSize:40,fontWeight:'700',fill:0x3a2008});t.anchor.set(.5);t.scale.set(.27);c.addChild(g,t);return c;}
  function yanYer(c,n){var A=CITIES[c],Y=[[5.6,1.2],[-5.6,1.4],[4.4,-3.6],[-4.6,-3.4],[0,6.6]];for(var i=0;i<5;i++){var q=Y[(i+n)%5],x=A.x+q[0],y=A.y+q[1],kot=0;for(var d=-2;d<=2;d++)if(denizMi(x+d,y))kot=1;
      if(!kot&&!sehirler.some(function(s){return s.id!==c&&Math.hypot(s.x-x,s.y-y)<4.2;}))return[x,y];}return[A.x+Y[n%2][0]*.75,A.y+2];}
  function gorevYap(k,tip,x,y,tap){var o=gorF[k];if(o&&o.tip===tip&&o.x0===x&&o.y0===y)return;if(o)o.spr.destroy({children:true});
    var kap=new P.Container(),i=null,K=null;if(tip==='kale'){K=resimKamp(1);i=K.spr;}else if(tip!=='isaret'){i=new P.Sprite(gorT[tip][0]);i.anchor.set(.5,gorT[tip][0].__ay||.75);}
    if(i)kap.addChild(i);if(tip==='cete'){var by=bayrak(0,'kuru');by.position.set(gorT.cete[0].__fx,gorT.cete[0].__fy);i.addChild(by);}var u=unlem();kap.addChild(u);gorKat.addChild(kap);gorSay++;
    gorF[k]={tip:tip,x0:x,y0:y,x:x,y:y,spr:kap,ic:i,K:K,un:u,uy:tip==='kale'?-45:tip==='isaret'?-34:tip==='kervan'?-56:-40,tap:tap,ph:gorSay*1.7,px:tip==='kale'?142:116,tw:BR};olcekle();}
  var gorKat=new P.Container();world.addChildAt(gorKat,world.getChildIndex(etiketKat)+1);
  function gorevSenk(){if(!resT)return;var var_={},say={};function koy(k,tip,x,y,tap){var_[k]=1;gorevYap(k,tip,x,y,tap);}
    function yan(c){var n=say[c]=(say[c]==null?-1:say[c])+1;return yanYer(c,n);}
    (S.gorevler||[]).forEach(function(g){var c,q;try{
      if(g.tur==='haydut'){if(g.cete&&yerS[g.cete]){var_['g'+g.id]=1;var o=yerS[g.cete];gorevYap('g'+g.id,'isaret',o.ex,o.ey,null);if(gorF['g'+g.id])gorF['g'+g.id].iz=o;}
        else if(!g.cete&&g.yol&&CITIES[g.yol[0]]&&CITIES[g.yol[1]]){q=yolOrta(g.yol);koy('g'+g.id,'cete',q[0],q[1],g.yol[1]);}}
      else if(g.tur==='mektup'&&CITIES[g.hedef]){q=yan(g.hedef);koy('g'+g.id,'ulak',q[0],q[1],g.hedef);}
      else if(g.tur==='mal'&&CITIES[g.sehir]){q=yan(g.sehir);koy('g'+g.id,'mal',q[0],q[1],g.sehir);}
      else if(g.tur==='kervan'){var yolda=S.aktif&&S.aktif.kvg===g.id;c=yolda?g.hedef:g.sehir;if(!CITIES[c])return;if(yolda){koy('g'+g.id,'isaret',CITIES[c].x,CITIES[c].y,null);var_.refakat=1;gorevYap('refakat','kervan',0,0,null);gorF.refakat.ref=1;}else{q=yan(c);koy('g'+g.id,'kervan',q[0],q[1],c);}}
      else if(g.tur==='kale'&&CITIES[g.sehir]){var A=CITIES[g.sehir];q=yan(g.sehir);koy('g'+g.id,'kale',A.x+(q[0]-A.x)*1.4,A.y+(q[1]-A.y)*1.4,g.sehir);}
      else if((g.hedef||g.sehir)&&CITIES[g.hedef||g.sehir]){c=g.hedef||g.sehir;q=yan(c);koy('g'+g.id,'bey',q[0],q[1],c);}}catch(e){}});
    try{var ek=window.__er99&&window.__er99.haritada();if(ek){var_.er=1;gorevYap('er','kervan',0,0,null);gorF.er.ref=1;gorF.er.er=ek;}}catch(e){}
    try{var I=S.intikam;if(I&&!I.bitti&&I.asama===1&&I.yol){var p=yolOrta(I.yol);koy('intikam','cete',p[0],p[1],I.yol[1]);}}catch(e){}
    Object.keys(gorF).forEach(function(k){if(!var_[k]){gorF[k].spr.destroy({children:true});delete gorF[k];}});
    /* basılan kampın yıkıntısı üç gün durur; dokunulmaz */
    var yk={};Object.keys(YER).forEach(function(id){var Y=YER[id];if(Y.tur!=='kamp')return;var o=S.in195&&S.in195[id];if(!o||o.temiz==null||S.gun-o.temiz>3)return;var hx=window.__in195.kaleMi(Y);yk[id]=1;
      if(!yikF[id]){var s=new P.Sprite(hx?resT.kale:resT.yikik);s.anchor.set(.5);s.position.set(Y.x,Y.y);yerKat.addChild(s);yikF[id]={spr:s,px:hx?142:106,tw:BR,x:Y.x,y:Y.y};olcekle();}});
    Object.keys(yikF).forEach(function(id){if(!yk[id]){yikF[id].spr.destroy();delete yikF[id];}});}
  function yolOrta(L){var e=kenarBul(L[0],L[1]),A=CITIES[L[0]],B=CITIES[L[1]];if(!e)return[(A.x+B.x)/2,(A.y+B.y)/2];var R=new Rota(e.k.pts),q=R.at(R.L*.5);return[q.x,q.y];}
  function gorevOlcek(k,kucuk){if(!resT)return;[gorF,yikF].forEach(function(M){Object.keys(M).forEach(function(i){var o=M[i];o.spr.scale.set(o.px*kucuk*k/o.tw);});});}
  function gorevCiz(){Object.keys(gorF).forEach(function(k){var o=gorF[k];
    if(o.iz){o.x=o.iz.x;o.y=o.iz.y;}
    else if(o.ref){var yn=oy.__yon||1;o.x=oyuncu.x-yn*82/cam.z;o.y=oyuncu.y+6/cam.z;o.spr.visible=!oyuncu.gemi&&!oyuncu.gecis;o.un.visible=false;o.ic.scale.x=yn;o.ic.texture=kareSec(o.er&&ordT[krKod(o.er)]||gorT.kervan,S.aktif&&!S.aktif.durdu,0);}
    else if(o.ic&&!o.K){var w=(zaman*.16+o.ph)%2,ileri=w<1,u=ileri?w:2-w;/* yolun başında ve sonunda biraz bekler */var e=Math.max(0,Math.min(1,(u-.12)/.76)),yur=efekt&&e>0&&e<1;if(!efekt)e=.5;
      o.x=o.x0+(e-.5)*3.4;o.ic.scale.x=ileri?1:-1;o.ic.texture=kareSec(gorT[o.tip],yur,o.ph);}
    if(o.K&&efekt){o.K.bay.skew.y=Math.sin(zaman*5+o.ph)*.16;o.K.ates.alpha=.55+.4*Math.sin(zaman*9+o.ph);}
    o.spr.position.set(o.x,o.y);o.un.y=o.uy+(efekt?Math.sin(zaman*3.4+o.ph)*1.8:0);});}
  try{if(window.__tvIMG&&__tvIMG.b){var RK_='kart/harita/';Promise.all([resimYukle(__tvIMG.b),resimYukle('kart/kusatma/sv_halk.webp'),resimYukle(RK_+'kamp.webp'),resimYukle(RK_+'kamp_yikik.webp'),resimYukle(RK_+'kale.webp'),resimYukle(RK_+'bayrak.webp')].concat(['atli_k','atli','kervan','sehir_i','sehir_o','sehir_v','sehir_k','sehir_kk'].map(function(a){return resimYukle(RK_+a+'.webp');}))).then(function(L){if(!app.stage)return;/* resimler inene kadar harita yeniden kurulduysa */resimKur(L[0],L[1],{kamp:L[2],yikik:L[3],kale:L[4],bayrak:L[5],atli_k:L[6],atli:L[7],kervan:L[8],s_i:L[9],s_o:L[10],s_v:L[11],s_k:L[12],s_kk:L[13]});}).catch(function(e){if(window.console)console.error('harita resimleri',e);});}}catch(e){}
  /* ---------- 3 boyutlu harita bağlantısı ---------- */
  if(H3)try{B3=window.__h3b.kur({host:host,cam:cam,oyuncu:oyuncu,sehirler:sehirler,kenar:kenar,kamplar:kamplar,yerler:yerler,hareketli:hareketli,gorF:gorF,yikF:yikF,STIL:STIL,krKod:krKod,DIL:DIL,FONT:FONT,gece:function(){return geceV;},
      durum:function(){var T=oyuncu.T,L=rotaOnizleme,a=0;if(T){L=[[oyuncu.x,oyuncu.y]];for(var i=0;i<T.rota.p.length;i++)if(T.rota.c[i]>T.d)L.push(T.rota.p[i]);}try{a=Math.floor((S.asker&&S.asker.sayi)||0);}catch(e){}
        return{x:oyuncu.x,y:oyuncu.y,gemi:oyuncu.gemi,kapi:kapiK,sehir:kapiS,asker:a,kadin:S.cins==='kadin',kamp:gKamp.visible,halka:halka.visible?halka.position:null,pin:pin.visible?pin.position:null,av:S.av97&&!S.av97.kova?S.av97:null,rota:L,hedef:S.aktif?S.aktif.yer||S.aktif.to:S.hedefYer||S.hedef,dalga:dalga};}});
    B3.boy(W,H);app.view.style.display='none';app.ticker.remove(app.render,app);
    app.ticker.add(function(){try{B3.kare(Math.min(.05,app.ticker.elapsedMS/1000),app.ticker.elapsedMS);}catch(e){if(!B3.hata&&window.console)console.error('h3b',e);B3.hata=1;}});
    if(window.__ur29&&__ur29.arka)setTimeout(function(){__ur29.arka({SU:SU,kenar:kenar,sehirler:sehirler,denizMi:denizMi,nehir:NEHIRLER.map(function(p){return chaikin(p.map(function(q){return [HX(q[0]),HY(q[1])];}),2);})});},2500);
  }catch(e){if(window.console)console.error('h3b',e);window.__h3yok=1;throw e;}
  var API={h3:B3,host:host,ekran:function(x,y){return B3?B3.ekran(x,y):[x*cam.z+cam.x,y*cam.z+cam.y];},ur:function(){return UR&&UR.durum();},app:app,cam:cam,oyuncu:oyuncu,sehirler:sehirler,birimler:birimler,yerS:yerS,kamplar:kamplar,gorF:gorF,yikF:yikF,atli:function(){return atliT&&atT===atliT.k?'k':'e';},resim:function(){return !!resT;},boyut:boyut,senk:senk,ilkKonum:ilkKonum,zoomDugme:zoomDugme,orta:orta,goster:goster,
    baslat:function(){app.start();},durdur:function(){app.stop();},sahip:function(){sahipSenk(true);},planRota:planRota,dokun:dokun,takipEt:function(){takip=true;},
    yolDurum:function(){return{p:oyuncu.T?oyuncu.T.d/oyuncu.T.rota.L:null,gemi:oyuncu.gemi,gecis:!!oyuncu.gecis,x:oyuncu.x,y:oyuncu.y};}};
  /* deniz haritası aynı şehir resimlerini ve bölge adlarını kullanır (oyun_60) */
  var ikT={};API.ikon=function(kod,big){var k=krKod(kod)+(big?'B':'S');if(ikT[k])return ikT[k];try{var e=app.renderer.extract||app.renderer.plugins.extract,s=new P.Sprite(sehirT(krKod(kod),big));ikT[k]=e.canvas(s).toDataURL();}catch(x){ikT[k]='';}return ikT[k];};
  API.yazilar=function(){return bolgeKat.children.map(function(t){return [t.text,t.x,t.y,t.__s*48,t.rotation,t.style.letterSpacing>3?1:0];});};
  sahipSenk(true);sezCiz();yerSenk();hayduSenk();birimSenk();olcekle();
  return API;
}

/* ---------- YEDEK HARİTA (30 Aralık, eleştirmen: WebGL açılmayan tarayıcıda harita bomboş kalıyor, oyun ilerlemiyordu) ----------
   WebGL yoksa ya da kur() hata verirse aynı zemin resmi düz tuvale (canvas 2d) çizilir: yollar, şehirler, oyuncu, gidilen yol.
   Şehre dokunmak WebGL haritadaki gibi data-c sentetik tıklamasıdır; kural yine oyunundur. Sürükle, iki parmak, tekerlek, çift dokunuş yakınlaştırır. Yalnız görünüm. */
function webglVar(){try{if(!window.WebGLRenderingContext)return false;var c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl')||c.getContext('experimental-webgl'));}catch(e){return false;}}
function yedekKur(){
  var cv=document.createElement('canvas'),ctx=cv.getContext&&cv.getContext('2d');if(!ctx)return null;
  try{grafKur();}catch(e){}
  host.innerHTML='';host.appendChild(cv);cv.style.cssText='display:block;width:100%;height:100%;touch-action:none';
  var img=new Image(),hazir=false;img.onload=function(){hazir=true;kirli=true;};img.src=window.GL_ZEMIN||'';
  var DPR=Math.min(window.devicePixelRatio||1,2),W=1,H=1,cam={x:0,y:0,z:6,zmin:1,zmax:40},kirli=true,calis=false,raf=0,sonTik=0;
  var DIL=function(x){return window.__dil?window.__dil.cevir(x):x;};
  var RENK={osm:'#3fa34d',ven:'#e0604a',alm:'#e8d24a',mos:'#7ab4ec',kir:'#c88ae0',saf:'#4ad0b0',ita:'#e89a4a',fra:'#5a7ae0',leh:'#e0e0e0',oyuncu:'#f2c75c'};
  function renk(c){try{var k=sahipOf(c);return (typeof KUL_RENK!=='undefined'&&KUL_RENK[k])||RENK[k]||'#dddddd';}catch(e){return '#dddddd';}}
  function sinir(){cam.zmin=Math.max(W/WW,H/WH);cam.z=Math.max(cam.zmin,Math.min(cam.zmax,cam.z));cam.x=Math.min(0,Math.max(W-WW*cam.z,cam.x));cam.y=Math.min(0,Math.max(H-WH*cam.z,cam.y));kirli=true;}
  function boyut(){W=Math.max(1,host.clientWidth||innerWidth);H=Math.max(1,host.clientHeight||innerHeight);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);sinir();}
  function ortala(x,y,z){if(z)cam.z=z;cam.x=W/2-x*cam.z;cam.y=H/2-y*cam.z;sinir();}
  function oyuncuXY(){try{var a=S.aktif;if(a&&a.tur==='yol'){var q=yolXY(a);if(q&&isFinite(q.x))return q;}}catch(e){}return oyuncuKonum();}
  function ciz(){
    ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#0b1a24';ctx.fillRect(0,0,W,H);
    if(hazir)ctx.drawImage(img,cam.x,cam.y,WW*cam.z,WH*cam.z);
    var z=cam.z,P=function(x,y){return [x*z+cam.x,y*z+cam.y];};
    ctx.lineCap='round';ctx.strokeStyle='rgba(60,38,16,.7)';ctx.lineWidth=Math.max(1.5,z*.14);ctx.beginPath();
    try{ROADS.forEach(function(r){var A=CITIES[r[0]],B=CITIES[r[1]];if(!A||!B)return;var a=P(A.x,A.y),b=P(B.x,B.y);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);});}catch(e){}ctx.stroke();
    try{var a=S.aktif;if(a&&a.tur==='yol'){var R=aktifRota(a),pts=R&&R.pts;if(pts&&pts.length){ctx.setLineDash([z*.5,z*.4]);ctx.strokeStyle='rgba(242,199,92,.95)';ctx.lineWidth=Math.max(3,z*.22);ctx.beginPath();pts.forEach(function(q,i){var p=P(q[0],q[1]);if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});ctx.stroke();ctx.setLineDash([]);}}}catch(e){}
    var yz=Math.max(10,Math.min(15,z*1.3));ctx.font='bold '+yz+'px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='top';
    sehirler.forEach(function(c){var p=P(c.x,c.y);if(p[0]<-40||p[1]<-40||p[0]>W+40||p[1]>H+40)return;var r=Math.max(3,Math.min(9,z*(c.big?.55:.38)));
      ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.283);ctx.fillStyle=renk(c.id);ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#1a120a';ctx.stroke();
      if(S&&(S.hedef===c.id&&!S.hedefYer)){ctx.beginPath();ctx.arc(p[0],p[1],r+4,0,6.283);ctx.strokeStyle='#f2c75c';ctx.lineWidth=2;ctx.stroke();}
      if(c.big||z>=7){var t=DIL(c.ad);ctx.lineWidth=3;ctx.strokeStyle='rgba(10,6,3,.85)';ctx.strokeText(t,p[0],p[1]+r+2);ctx.fillStyle='#f4e6c4';ctx.fillText(t,p[0],p[1]+r+2);}});
    var o=oyuncuXY(),q=P(o.x,o.y);ctx.beginPath();ctx.arc(q[0],q[1],Math.max(12,z*.9),0,6.283);ctx.fillStyle='rgba(242,199,92,.4)';ctx.fill();
    ctx.beginPath();ctx.arc(q[0],q[1],Math.max(6,z*.4),0,6.283);ctx.fillStyle='#f2c75c';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#3a2408';ctx.stroke();
    ctx.font='11px Georgia, serif';ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillStyle='rgba(244,230,196,.75)';ctx.fillText(DIL('Sade harita'),8,H-6);}
  function dongu(){raf=0;if(!calis)return;var hareket=!!(S&&S.aktif&&S.aktif.tur==='yol'&&!S.aktif.durdu);if(kirli||hareket){kirli=false;try{ciz();}catch(e){if(window.console)console.error('gl29y',e);}}raf=requestAnimationFrame(dongu);}
  function proxyTik(attr,val){var e=document.createElement('span');e.setAttribute(attr,val);e.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none';(document.querySelector('.harkap')||document.body).appendChild(e);
    try{e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));}finally{if(e.parentNode)e.parentNode.removeChild(e);}}
  function dokun(px,py){var now=performance.now();if(now-sonTik<320){sonTik=0;zoom(px,py,cam.z*2);return;}sonTik=now;
    var wx=(px-cam.x)/cam.z,wy=(py-cam.y)/cam.z,en=null,ed=30;
    sehirler.forEach(function(c){var d=Math.hypot(c.x-wx,c.y-wy)*cam.z;if(d<ed){ed=d;en=c.id;}});
    if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||!en||S.enc||S.savas||S.yerOlay)return;
    var ak=S.aktif;if(ak&&ak.tur==='yol'&&!ak.nokta&&!ak.yer&&ak.to===en){if(ak.bekle218)proxyTik('data-sd','dur');else try{toast('🧭 Zaten oraya gidiyorsun.');}catch(e){}return;}
    proxyTik('data-c',en);
    if(!S.aktif&&!S.enc&&!S.savas&&!S.yerOlay&&(S.hedefYer||(S.hedef&&(S.hedef!==S.sehir||S.poz218)))){try{yolaBasla(false);}catch(e){}}
    kirli=true;}
  function zoom(px,py,z2){z2=Math.max(cam.zmin,Math.min(cam.zmax,z2));var wx=(px-cam.x)/cam.z,wy=(py-cam.y)/cam.z;cam.z=z2;cam.x=px-wx*z2;cam.y=py-wy*z2;sinir();}
  var ptr={},bas=null,pinch=null,tasindi=false;
  function rel(e){var r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
  cv.addEventListener('pointerdown',function(e){try{cv.setPointerCapture(e.pointerId);}catch(x){}ptr[e.pointerId]=rel(e);var k=Object.keys(ptr);
    if(k.length===1){bas={p:rel(e),cx:cam.x,cy:cam.y};tasindi=false;}else if(k.length===2){var a=ptr[k[0]],b=ptr[k[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:cam.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};tasindi=true;}});
  cv.addEventListener('pointermove',function(e){if(!ptr[e.pointerId])return;ptr[e.pointerId]=rel(e);var k=Object.keys(ptr);
    if(pinch&&k.length>=2){var a=ptr[k[0]],b=ptr[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y);zoom(pinch.mx,pinch.my,pinch.z*d/Math.max(1,pinch.d));return;}
    if(bas){var p=rel(e),dx=p.x-bas.p.x,dy=p.y-bas.p.y;if(Math.hypot(dx,dy)>6)tasindi=true;if(tasindi){cam.x=bas.cx+dx;cam.y=bas.cy+dy;sinir();}}});
  function bit(e){var tek=Object.keys(ptr).length===1&&ptr[e.pointerId];delete ptr[e.pointerId];if(Object.keys(ptr).length<2)pinch=null;
    if(tek&&bas&&!tasindi&&e.type==='pointerup'){var p=rel(e);dokun(p.x,p.y);}if(!Object.keys(ptr).length)bas=null;}
  cv.addEventListener('pointerup',bit);cv.addEventListener('pointercancel',bit);
  cv.addEventListener('wheel',function(e){e.preventDefault();var p=rel(e);zoom(p.x,p.y,cam.z*Math.exp(-e.deltaY*.0015));},{passive:false});
  var api={yedek:true,app:null,host:cv,cam:cam,sehirler:sehirler,oyuncu:{init:false},
    boyut:function(){boyut();},ilkKonum:function(){boyut();var o=oyuncuXY();ortala(o.x,o.y,Math.max(cam.zmin,8));},
    baslat:function(){calis=true;kirli=true;if(!raf)raf=requestAnimationFrame(dongu);},durdur:function(){calis=false;if(raf)cancelAnimationFrame(raf);raf=0;},
    senk:function(){kirli=true;},orta:function(){var o=oyuncuXY();ortala(o.x,o.y);},zoomDugme:function(d){zoom(W/2,H/2,cam.z*(d>0?1.6:1/1.6));},
    takipEt:function(){var o=oyuncuXY();ortala(o.x,o.y);},goster:function(c){var k=CITIES[c];if(k)ortala(k.x,k.y);},planRota:planRota};
  return api;}
function kurGuvenli(){try{return kur();}catch(e){if(window.console)console.error('gl29',e);try{host.innerHTML='';}catch(x){}return null;}}

/* ---------- kalıcı tuval ve oyuna bağlantı ---------- */
var acik=false,h3bek=0;
function hostYap(){host=document.createElement('div');host.id='glm';host.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;touch-action:none;background:#0b1a24';}
function yenidenKur(app){if(!G||G.app!==app)return;/* eski tuvalin gecikmiş haberi */try{if(G.h3)G.h3.yok();}catch(e){}G=null;acik=false;try{if(host&&host.parentNode)host.parentNode.removeChild(host);}catch(e){}host=null;try{app.destroy(true,{children:true});}catch(e){}baglan();}
function baglan(){
  try{
    var kap=document.querySelector('.harkap');
    if(!kap||!S||S.ekran!=='oyun'||S.mod!=='dunya'){if(G&&acik){acik=false;G.durdur();}if(host&&host.parentNode)host.parentNode.removeChild(host);return;}
    if(!host)hostYap();
    if(host.parentNode!==kap)kap.appendChild(host);
    if(!G&&window.__h3b&&window.__h3b.olur()&&!window.__h3b.hazir()){/* resimler ve three.js bir kez iner; inmezse eski harita */
      if(!h3bek){h3bek=1;var h3s=function(){h3bek=0;baglan();};window.__h3b.yukle().then(h3s,h3s);}return;}
    if(!G){G=webglVar()?kurGuvenli():null;if(!G&&window.__h3yok===1)G=webglVar()?kurGuvenli():null;if(!G&&window.PIXI&&window.GL_ZEMIN&&!window.__sim196)G=yedekKur();if(!G)return;window.__glHarita=G;}
    G.boyut();
    if(!acik){acik=true;G.ilkKonum();G.baslat();}
    G.senk(false);
  }catch(e){if(window.console)console.error('gl29',e);}}
try{var _r=render;render=function(){var x=_r.apply(this,arguments);baglan();return x;};}catch(e){}
try{var _yxy=yolXY;yolXY=function(a){try{if(a&&a.tur==='yol'&&grafHazir){var r=aktifRota(a),q=r.at(Math.max(0,Math.min(1,a.p||0))*r.L);return{x:q.x,y:q.y,sol:Math.cos(q.ang)<0};}}catch(e){}return _yxy.apply(this,arguments);};}catch(e){}
window.addEventListener('click',function(ev){try{if(!G||!acik)return;var t=ev.target&&ev.target.closest&&ev.target.closest('[data-a="har140"],[data-a="harOrta"]');if(!t)return;
  ev.stopImmediatePropagation();ev.preventDefault();if(t.dataset.a==='harOrta')G.orta();else G.zoomDugme(t.dataset.k==='+'?1:-1);}catch(e){}},true);
/* kurulan şehir (oyun_99_sehirkur) tabloya girince ya da çıkınca: yollar ve harita baştan kurulur */
function yenile(){dugum=[];kenar=[];komsu=[];sehir={};sehirler=[];grafHazir=false;RC=(typeof WeakMap!=='undefined')?new WeakMap():null;if(!G)return;if(G.app)yenidenKur(G.app);else{G.durdur&&G.durdur();if(host&&host.parentNode)host.parentNode.removeChild(host);host=null;G=null;acik=false;baglan();}}
window.__gl29api={yenile:yenile,baglan:baglan,planRota:planRota,aktifRota:aktifRota,grafKur:grafKur,get G(){return G;}};
if(document.readyState!=='loading')setTimeout(baglan,0);
})();
