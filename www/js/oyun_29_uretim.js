/* ================= ÜRETİLEN DÜNYA · KURAL (window.URETIM) =================
   Çizim yok, DOM yok. Aynı tohum (S.ur29) her zaman aynı dünyayı verir; kayda yalnız tohum yazılır.
   Kıyı, şehir, yol ve nehir DEĞİŞMEZ: hepsi oyunun kendi verisinden okunur, üretilen her şey onların boş bıraktığı yere konur.
   Arazi boyalı zemin resminden okunur: resimde yeşil olan yer orman, koyu kahve olan yer dağ, açık sarı olan yer çöl olur. */
(function(){
'use strict';
if(typeof window==='undefined'||window.URETIM||typeof CITIES==='undefined')return;
let YOL=null;   /* yol ağı ve deniz maskesi: oyun_29_harita verir */
const WW=320,WH=190,GW=640,GH=380,PC=8;          /* PC: bir parçanın kenarı (harita birimi) */
const cl=(x,a,b)=>x<a?a:x>b?b:x,yum=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
/* konuma bağlı rastgele sayı: sıra önemli değildir, her yer kendi başına üretilebilir */
function kar(s,x,y,k){let h=(s|0)^Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(k|0,1274126177);h=Math.imul(h^(h>>>13),1274126177);h=Math.imul(h^(h>>>16),2246822519);return ((h^(h>>>14))>>>0)/4294967296;}
function zar(s,x,y,k){let t=(kar(s,x,y,k)*4294967296)|0;return function(){t=(t+0x6D2B79F5)|0;let r=Math.imul(t^(t>>>15),1|t);r=(r+Math.imul(r^(r>>>7),61|r))^r;return ((r^(r>>>14))>>>0)/4294967296;};}
function gur(s,x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,a=u*u*(3-2*u),b=v*v*(3-2*v),p=kar(s,X,Y,7),q=kar(s,X+1,Y,7),r=kar(s,X,Y+1,7),t=kar(s,X+1,Y+1,7);return p+(q-p)*a+(r-p)*b+(p-q-r+t)*a*b;}
const fbm=(s,x,y)=>gur(s,x,y)*.55+gur(s+11,x*2.1,y*2.1)*.3+gur(s+23,x*4.3,y*4.3)*.15;

/* ---------- arazi ızgaraları (bir kez kurulur, tohumdan bağımsız) ---------- */
/* parça parça çalışır (generator): harita açılırken telefon takılmasın */
function* araziKur(px,yolAgi){YOL=yolAgi;   /* px: zemin resminin 1280×760 hâli (RGBA) */
  const W=1280,H=760,O=new Float32Array(GW*GH),D=new Float32Array(GW*GH),C=new Float32Array(GW*GH),su=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++){const r=px[i*4],b=px[i*4+2];su[i]=b>r-4?1:0;}
  const SU=YOL.SU;
  for(let y=0;y<GH;y++){if(y%12===0)yield;for(let x=0;x<GW;x++){let r=0,g=0,b=0,n=0;
    for(let dy=-1;dy<=2;dy++)for(let dx=-1;dx<=2;dx++){const X=x*2+dx,Y=y*2+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(su[j])continue;r+=px[j*4];g+=px[j*4+1];b+=px[j*4+2];n++;}
    const i=y*GW+x;if(!n)continue;r/=n;g/=n;b/=n;const l=(r+g+b)/3,ye=cl((g/r-.85)/.17,0,1);
    O[i]=ye*yum(140,95,l);D[i]=yum(118,66,l)*(1-ye*.75);if(y<144&&x>170&&x<600)D[i]*=.25*yum(110,144,y)+.12;   /* Rus ve Leh ovası: koyu orman dağ sayılmasın */C[i]=yum(138,168,l)*(1-ye);}}
  /* yumuşat */
  const bul=(A,n)=>{for(let k=0;k<n;k++){const B=A.slice();for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++){const i=y*GW+x;A[i]=(B[i]*2+B[i-1]+B[i+1]+B[i-GW]+B[i+GW])/6;}}return A;};
  bul(O,1);yield;bul(D,2);yield;bul(D,1);yield;bul(C,2);yield;bul(C,2);yield;
  /* uzaklık ızgaraları: yola, nehre, suya */
  const uz=(isle)=>{const U=new Float32Array(GW*GH).fill(9);isle((x,y,R)=>{const x0=Math.max(0,(x-R)*2|0),x1=Math.min(GW-1,(x+R)*2|0),y0=Math.max(0,(y-R)*2|0),y1=Math.min(GH-1,(y+R)*2|0);
      for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){const d=Math.hypot(X/2+.25-x,Y/2+.25-y),i=Y*GW+X;if(d<U[i])U[i]=d;}});return U;};
  const boy=(p,f)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.3));for(let k=0;k<n;k++)f(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n);}};
  const yolN=[];
  yield;const YU=uz(k=>YOL.kenar.forEach(e=>{if(!e.deniz)boy(e.pts,(x,y)=>{k(x,y,4);yolN.push([x,y]);});}));
  yield;const nehir=YOL.nehir;
  const NU=uz(k=>nehir.forEach(p=>boy(p,(x,y)=>k(x,y,3))));
  const kova={};yolN.forEach(p=>{const a=(p[0]/6|0)+','+(p[1]/6|0);(kova[a]=kova[a]||[]).push(p);});
  yield;
  /* suya uzaklık: iki geçişli */
  const S=new Float32Array(GW*GH);for(let i=0;i<GW*GH;i++){const x=i%GW,y=i/GW|0,j=(y*2)*W+x*2;S[i]=SU[i]||(su[j]&&su[j+1]&&su[j+W]&&su[j+W+1])?0:99;}
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x;if(x)S[i]=Math.min(S[i],S[i-1]+.5);if(y)S[i]=Math.min(S[i],S[i-GW]+.5);if(x&&y)S[i]=Math.min(S[i],S[i-GW-1]+.7);if(y&&x<GW-1)S[i]=Math.min(S[i],S[i-GW+1]+.7);}
  for(let y=GH-1;y>=0;y--)for(let x=GW-1;x>=0;x--){const i=y*GW+x;if(x<GW-1)S[i]=Math.min(S[i],S[i+1]+.5);if(y<GH-1)S[i]=Math.min(S[i],S[i+GW]+.5);if(x<GW-1&&y<GH-1)S[i]=Math.min(S[i],S[i+GW+1]+.7);if(x&&y<GH-1)S[i]=Math.min(S[i],S[i+GW-1]+.7);}
  const al=(A)=>(x,y)=>{const X=cl(x*2-.5,0,GW-1.01),Y=cl(y*2-.5,0,GH-1.01),i=Y|0,j=X|0,u=X-j,v=Y-i,k=i*GW+j;return (A[k]*(1-u)+A[k+1]*u)*(1-v)+(A[k+GW]*(1-u)+A[k+GW+1]*u)*v;};
  const suP=(x,y)=>{const X=cl(x*4|0,0,W-1),Y=cl(y*4|0,0,H-1);return su[Y*W+X];};
  yield;
  /* kaleler: YER'deki 188 kale (yerleri aşağıdaki KALE_YER ile düzeltilmiştir) */
  const kaleler=Object.values(YER).filter(Y=>Y.tur==='koy').map(Y=>({id:Y.id,ad:Y.ad,x:Y.x,y:Y.y,tur:Y.kale,c:Y.c,r:{hisar:1,derbent:.6,konak:.95}[Y.kale],res:Y.kale+'_'+kaleYore(Y),yol:[]}));
  const yB2=(x,y,R)=>{let e=null,d=R;const a=x/6|0,b=y/6|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)(kova[(a+i)+','+(b+j)]||[]).forEach(p=>{const q=Math.hypot(p[0]-x,p[1]-y);if(q<d){d=q;e=p;}});return e&&[e[0],e[1],d];};
  kaleler.forEach((k,i)=>{const h=yB2(k.x,k.y+.5,7);if(!h)return;const n=Math.ceil(h[2]/.1),P=[],g=(kar(3,i,1,1)-.5)*h[2]*.4;for(let q=0;q<=n;q++){const t=q/n,b=Math.sin(t*3.1416)*g,X=k.x+(h[0]-k.x)*t+(h[1]-k.y)/h[2]*b,Y=k.y+.5+(h[1]-k.y-.5)*t-(h[0]-k.x)/h[2]*b;if(suP(X,Y))return;P.push([X,Y]);}k.yol=P;});
  return{kaleler,orman:al(O),dag:al(D),col:al(C),yolU:al(YU),nehirU:al(NU),suU:al(S),nehir,
    islak:(x,y,r)=>suP(x,y)||YOL.denizMi(x,y)||suP(x-r,y)||suP(x+r,y)||suP(x,y-r)||suP(x,y+r),
    yolBul(x,y,R){let e=null,d=R;const a=x/6|0,b=y/6|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)(kova[(a+i)+','+(b+j)]||[]).forEach(p=>{const q=Math.hypot(p[0]-x,p[1]-y);if(q<d){d=q;e=p;}});return e&&{x:e[0],y:e[1],d};}};}

/* kalenin mimarisi bulunduğu yöreden gelir, el değiştirince değişmez */
function kaleYore(Y){const k=CITY_EK[Y.c].kul;return (k==='osm'||k==='saf')&&Y.y>146&&Y.x>150?'c':{osm:'i',saf:'i',kir:'i',mos:'o',ven:'v',ita:'v'}[k]||'k';}

/* ---------- köy adları: yörenin diliyle iki parçadan kurulur ---------- */
const AD={
 tr:[['Kara','Ak','Kızıl','Yeni','Çam','Taş','Kuru','Göl','Ala','Sarı','Koca','Güzel','Orta','Değirmen','Elma'],['köy','pınar','dere','tepe','viran','ağaç','hisar','kaya','ova','bel','kuyu','kışla']],
 sl:[['Bel','Nov','Star','Krasn','Dubr','Zel','Vesel','Bor','Gor','Mal','Kamen','Sosn','Lip'],['ovo','ino','itsa','ovka','evo','any','ava','itsı']],
 le:[['Now','Star','Lip','Dąbr','Brzez','Jasn','Wol','Zielon','Kam','Sosn'],['owo','ice','ów','anka','owa','ina']],
 al:[['Alten','Neu','Ober','Unter','Wald','Stein','Mühl','Birken','Linden','Rosen','Hirsch'],['dorf','bach','heim','berg','feld','hausen','au','brunn']],
 fr:[['Mont','Beau','Clair','Haute','Ville','Roche','Bel','Font','Château'],['val','mont','fort','neuve','bois','court','vigny','lieu']],
 it:[['Monte','Castel','Rocca','Borgo','Villa','Serra','Colle','Torre'],['verde','nuovo','vecchio','chiaro','fiore','rosso','maggiore','alto']],
 ar:[['Tel','Ayn','Bir','Deyr','Kefr','Vadi','Beyt'],[' Ahmer',' Zeytun',' Salih',' Esved',' Nur',' Hasan',' Rumman',' Cedid']],
 fa:[['Ali','Hasan','Şah','Nur','Bag','Gol','Mehr','Kerim','Deh'],['abad','dan','stan','gerd','şehr','rud','kend']]};

const MAKI=103;  /* bu enlemin güneyi Akdeniz bitkisi */
function Uretim(tohum,A){
  const T=tohum|0,sehL=YOL.sehirler.map(c=>({x:c.x,y:c.y,r:c.big?3.3:2.6,kul:CITY_EK[c.id].kul,id:c.id})),koyB={};
  /* şehir ve kaleler 12 birimlik kovalarda: yakındakilere bakmak yeter */
  const kova={};sehL.concat(A.kaleler.map(k=>({x:k.x,y:k.y,r:{hisar:1.45,derbent:.95,konak:1.35}[k.tur]})),YOL.yerler).forEach(c=>{const a=c.x/12|0,b=c.y/12|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const n=(a+i)+','+(b+j);(kova[n]=kova[n]||[]).push(c);}});
  const sehirU=(x,y)=>{let e=99;for(const c of kova[(x/12|0)+','+(y/12|0)]||[]){const d=Math.hypot(x-c.x,(y-c.y)*1.12)-c.r;if(d<e)e=d;}return e;};
  const yakinS=(x,y)=>{let e=null,m=1e9;for(const c of sehL){const d=(x-c.x)**2+(y-c.y)**2;if(d<m){m=d;e=c;}}return e;};
  const kuzey=y=>yum(70,30,y);
  /* köyün dili ve ev biçimi: en yakın şehrin krallığı + coğrafya */
  function kultur(x,y){const c=yakinS(x,y),k=c.kul;
    if(y>146&&x>150||y>160&&x>60)return x>256&&k==='saf'?'fa':'ar';
    if(k==='saf')return 'fa';if(k==='fra')return 'fr';if(k==='ven'||k==='ita')return y>130&&x>125?'tr':x>78?'sl':'it';if(k==='alm')return 'al';if(k==='leh')return 'le';if(k==='mos')return 'sl';
    if(k==='osm'&&x<142&&y<126)return 'sl';if(k==='osm'&&x<112)return 'sl';return 'tr';}
  const EV={tr:'k',sl:'a',le:'a',al:'b',fr:'b',it:'b',ar:'c',fa:'c'};
  const KH=8.5;   /* köy ızgarası: her hücrede en çok bir köy */
  function koyAl(i,j){const a=i+','+j;if(a in koyB)return koyB[a];let s=null;const r=zar(T,i,j,101);
    for(let k=0;k<7&&!s;k++){const x=(i+.12+r()*.76)*KH,y=(j+.12+r()*.76)*KH;if(x<3||y<3||x>WW-3||y>WH-3)continue;
      const su=A.suU(x,y);if(su<1.7||A.islak(x,y,.9)||A.nehirU(x,y)<1.3||A.dag(x,y)>.42)continue;const yu=A.yolU(x,y);if(yu<1.7||sehirU(x,y)<1.5)continue;
      const c=A.col(x,y),o=A.orman(x,y),sulu=Math.min(su,A.nehirU(x,y)<8?A.nehirU(x,y):99)<4;
      const p=.8-(c>.5?(sulu?.15:.6):0)-(o>.55?.3:0)-(yu<4?0:.12);
      if(r()>p)continue;
      const kl=kultur(x,y),ad=AD[kl],bo=r();s={x,y,kl,ev:EV[kl],i,j,boy:bo<.3?0:bo<.8?1:2,ad:ad[0][r()*ad[0].length|0]+ad[1][r()*ad[1].length|0],vaha:c>.5,z:zar(T,i,j,102),yol:[],tarla:[]};
      /* ana yola bağlanan patika: suya girmez */
      const h=A.yolBul(x,y,7.5);
      if(h){const n=Math.ceil(h.d/.09),eg=(r()-.5)*h.d*.5,ux=(h.y-y)/h.d,uy=-(h.x-x)/h.d,P=[];let ok=true;
        for(let q=0;q<=n;q++){const t=q/n,b=Math.sin(t*Math.PI)*eg+(gur(T+5,x+t*h.d*.9,y)-.5)*.7*Math.sin(t*Math.PI),X=x+(h.x-x)*t+ux*b,Y=y+(h.y-y)*t+uy*b;if(A.islak(X,Y,.15)){ok=false;break;}P.push([X,Y]);}
        if(ok)s.yol=P;}
      /* tarlalar: köyün çevresinde halka hâlinde, birbirine değmeden */
      const nt=(s.vaha?1:3)+s.boy+(r()*3|0);let a0=r()*6.28;
      for(let q=0;q<nt*3&&s.tarla.length<nt;q++){a0+=1.05+r()*.5;const R=1.75+s.boy*.25+r()*1.1,X=x+Math.cos(a0)*R*1.15,Y=y+Math.sin(a0)*R*.85;
        if(A.islak(X,Y,.75)||A.yolU(X,Y)<.85||A.nehirU(X,Y)<.8||A.dag(X,Y)>.45||sehirU(X,Y)<.4||s.tarla.some(t=>Math.hypot(t[0]-X,(t[1]-Y)*1.5)<1.35)||s.yol.some(p=>Math.hypot(p[0]-X,p[1]-Y)<.62))continue;
        s.tarla.push([X,Y,r()*4|0]);}}
    return koyB[a]=s;}
  function koyler(x0,y0,x1,y1){const L=[];for(let j=Math.floor(y0/KH);j<=Math.floor(y1/KH);j++)for(let i=Math.floor(x0/KH);i<=Math.floor(x1/KH);i++){const k=koyAl(i,j);if(k)L.push(k);}return L;}

  /* ---------- bir parçanın içeriği ----------
     zemin: tarla, patika, gölge gibi yere yapışan şeyler · nesne: ağaç, ev, dağ (arkadan öne sıralı) · ince: ot, çiçek, çakıl (yalnız yakında)
     her öğe: [ad, x, y, ölçek, kar 0-1, sallanma 0-1] */
  function parca(pi,pj){const X0=pi*PC,Y0=pj*PC,zemin=[],nesne=[],ince=[];
    if(X0>=WW||Y0>=WH||X0<0||Y0<0)return{zemin,nesne,ince,koy:[]};
    const yk=koyler(X0-6,Y0-6,X0+PC+6,Y0+PC+6),ic=yk.filter(k=>k.x>=X0&&k.x<X0+PC&&k.y>=Y0&&k.y<Y0+PC);
    const dolu=[];   /* büyük öğeler: [x,y,r] */
    const bos=(x,y,r)=>{if(x<.3||y<.3||x>WW-.3||y>WH-.3||A.islak(x,y,.2+r*.4)||A.yolU(x,y)<.34+r*.6||A.nehirU(x,y)<.3+r*.5||sehirU(x,y)<r*.6)return false;
      for(const k of yk){const d=Math.hypot(x-k.x,(y-k.y)*1.25);if(d<1.25+k.boy*.3+r*.6)return false;if(d>9)continue;
        for(const t of k.tarla)if(Math.abs(t[0]-x)<.72+r*.5&&Math.abs(t[1]-y)<.46+r*.5)return false;
        for(let q=0;q<k.yol.length;q+=2){const p=k.yol[q];if(Math.abs(p[0]-x)<.26+r*.5&&Math.abs(p[1]-y)<.26+r*.4)return false;}}
      return true;};
    const bos2=(x,y,r)=>{for(const d of dolu)if(Math.hypot(d[0]-x,(d[1]-y)*1.5)<d[2]+r)return false;return true;};

    /* dağ, tepe, kayalık, kum tepesi */
    const DA=1.55,n1=Math.ceil(PC/DA)+1,i0=Math.floor(X0/DA),j0=Math.floor(Y0/DA);
    for(let j=j0;j<j0+n1;j++)for(let i=i0;i<i0+n1;i++){const r=zar(T,i,j,201),x=(i+.15+r()*.7)*DA,y=(j+.15+r()*.7)*DA;if(x<X0||y<Y0||x>=X0+PC||y>=Y0+PC)continue;
      const d=A.dag(x,y),c=A.col(x,y),f=fbm(T+31,x*.13,y*.13),s=r(),u=r(),v=(r()*3|0),v5=r()*5|0;
      if(d>.6&&s<.1+d*.62){const o=.6+(d-.6)*1.2+u*u*.42+(u>.86&&d>.72?.4:0);if(bos(x,y,.75*o)&&bos2(x,y,.5*o)){const buz=d>.84&&o>.95&&y<130;nesne.push([c>.42?'dagc'+v:(buz?'dagk':'dag')+v5,x,y,o,yum(130,60,y)*.6,0]);dolu.push([x,y,.72*o]);}}
      else if(d>.26&&s<.42){const o=.7+u*.6;if(bos(x,y,.6*o)){nesne.push([(c>.4?'tepec':'tepe')+v,x,y,o,yum(110,40,y)*.5,0]);dolu.push([x,y,.6*o]);}}
      else if(c>.55&&f>.52&&s<.6){if(bos(x,y,.7)){zemin.push(['kum'+v,x,y,.8+u*.6,0,0]);}}
      else if(s<.13+d*.3&&bos(x,y,.35)){nesne.push([(c>.45?'kayac':'kaya')+v,x,y,.7+u*.6,yum(100,40,y)*.5,0]);dolu.push([x,y,.3]);}}

    /* ağaçlar */
    const AG=.5,n2=Math.ceil(PC/AG)+1,i2=Math.floor(X0/AG),j2=Math.floor(Y0/AG);
    for(let j=j2;j<j2+n2;j++)for(let i=i2;i<i2+n2;i++){const s=kar(T,i,j,301),x=(i+.08+kar(T,i,j,302)*.84)*AG,y=(j+.08+kar(T,i,j,303)*.84)*AG;if(x<X0||y<Y0||x>=X0+PC||y>=Y0+PC)continue;
      const o=A.orman(x,y),d=A.dag(x,y),c=A.col(x,y),f=fbm(T+41,x*.21,y*.21),su=Math.min(A.suU(x,y),A.nehirU(x,y));
      let p=yum(.5,.78,o*.75+f*.62+d*.12);p*=1-yum(.72,.95,d)*.75;            /* gür orman */
      p=Math.max(p,(1-c)*(.012+.05*yum(.55,.75,f)));                            /* ovada tek tük ağaç, küçük koru */
      if(su<2.2)p=Math.max(p,c>.45?.13:.09);                                   /* su boyu */
      if(c>.55&&su>=2.2)p=.012;
      if(s>p)continue;
      const u=kar(T,i,j,304),w=kar(T,i,j,305),v0=kar(T,i,j,306);let ad,ol=.82+w*.42;
      const soguk=cl(yum(66,26,y)*1.05+d*.75,0,1);
      if(c>.45){ad=su<2.6?(u<.8?'palm':'cali'):(u<.75?'calik':'palm');}
      else if(u<soguk*.95)ad='cam';
      else if(y>MAKI&&o<.5&&d<.5&&A.suU(x,y)<14)ad=u<.42?'servi':u<.8?'zeytin':'mese';
      else if(y<60&&u>.86)ad='hus';
      else if(o<.25&&u>.72)ad='kavak';
      else ad=w<.12?'cali':'mese';
      const r=ad==='cali'||ad==='calik'?.12:.2;if(!bos(x,y,r)||!bos2(x,y,.08))continue;
      nesne.push([ad+(v0*(ad==='mese'||ad==='cam'?5:3)|0),x,y,ol,yum(96,34,y)*.95+d*.35,ad==='palm'||ad==='kavak'?1:.6]);}

    /* kaleden ana yola inen patika */
    for(const k of A.kaleler){if(k.x<X0||k.x>=X0+PC||k.y<Y0||k.y>=Y0+PC)continue;for(let q=0;q<k.yol.length;q++)zemin.push(['iz'+q%3,k.yol[q][0],k.yol[q][1],1.05,.9*kuzey(k.y),0]);}
    /* köyler */
    for(const k of ic){const r=zar(T,k.i,k.j,103);
      for(let q=0;q<k.yol.length;q++)zemin.push(['iz'+(q%3),k.yol[q][0],k.yol[q][1],.85+r()*.35,.9*kuzey(k.y),0]);
      k.tarla.forEach(t=>zemin.push([(k.vaha?'bag':'tarla')+(k.vaha?t[2]%2:t[2]),t[0],t[1],.92+r()*.2,.8,0]));
      zemin.push(['meydan',k.x,k.y+.1,1+k.boy*.22,.9*kuzey(k.y),0]);
      const nE=4+k.boy*2+(r()*2|0),ev=[];
      const sim={k:'cami',a:'kiliseo',b:'kilise',c:'mescit'}[k.ev];if(k.boy>0)ev.push([sim,k.x+(r()-.5)*.3,k.y-.28,1]);else ev.push(['ev'+k.ev+'0',k.x,k.y-.2,1]);
      for(let q=0,a=r()*6.28;q<nE;q++){a+=6.283/nE;const R=.72+k.boy*.17+r()*.14;ev.push(['ev'+k.ev+(r()*3|0),k.x+Math.cos(a)*R*1.12,k.y+.16+Math.sin(a)*R*.7,.92+r()*.16]);}
      ev.forEach(e=>nesne.push([e[0],e[1],e[2],e[3],.9*kuzey(k.y)+.25,0]));
      if(k.boy>0&&k.ev!=='c'&&r()<.55)nesne.push(['degirmen',k.x+(r()<.5?-1:1)*(1.55+k.boy*.2),k.y-.35,1,.4,0]);
      if(k.vaha)for(let q=0;q<5;q++){const a=r()*6.28,X=k.x+Math.cos(a)*1.45,Y=k.y+Math.sin(a)*1;if(!A.islak(X,Y,.1))nesne.push(['palm'+(r()*3|0),X,Y,.9+r()*.3,0,1]);}
      else{for(let q=0;q<3;q++){const a=r()*6.28,X=k.x+Math.cos(a)*1.4,Y=k.y+Math.sin(a)*.95;if(A.yolU(X,Y)>.4)nesne.push([['saman','kuyu',k.ev==='c'?'palm1':'mese1'][q],X,Y,.9,.4,0]);}
        if(k.tarla.length&&r()<.7){const t=k.tarla[0];for(let q=0;q<5;q++)nesne.push(['koyun',t[0]+(r()-.5)*1.1,t[1]+.62+(r()-.5)*.3,.85+r()*.3,0,0]);}}}

    /* ince ayrıntı */
    const IN=.62,n3=Math.ceil(PC/IN)+1,i3=Math.floor(X0/IN),j3=Math.floor(Y0/IN);
    for(let j=j3;j<j3+n3;j++)for(let i=i3;i<i3+n3;i++){const s=kar(T,i,j,401);if(s>.62)continue;const x=(i+kar(T,i,j,402))*IN,y=(j+kar(T,i,j,403))*IN;if(x<X0||y<Y0||x>=X0+PC||y>=Y0+PC)continue;
      if(A.islak(x,y,.12)||A.yolU(x,y)<.2||A.nehirU(x,y)<.3)continue;const c=A.col(x,y),o=A.orman(x,y),u=kar(T,i,j,404),v=kar(T,i,j,405)*3|0,su=Math.min(A.suU(x,y),A.nehirU(x,y));let ad;
      if(su<.9&&u<.5&&c<.7)ad='saz';else if(c>.5)ad=u<.4?'cakilc':s<.2?'otc':'';else if(u<.62)ad=o>.3?'oty':'ot';else if(u<.76)ad='cicek';else if(u<.9)ad='cakil';else ad='';
      if(ad&&!yk.some(k=>Math.hypot(k.x-x,k.y-y)<1.2||k.tarla.some(t=>Math.abs(t[0]-x)<.7&&Math.abs(t[1]-y)<.45)))ince.push([ad+v,x,y,.75+kar(T,i,j,406)*.5,.3,ad==='saz'?1:0]);}
    nesne.sort((a,b)=>a[2]-b[2]);
    return{zemin,nesne,ince,koy:ic};}

  /* bir noktanın arazisi: harita kartı ve savaş alanı bunu okur */
  function yer(x,y){const o=A.orman(x,y),d=A.dag(x,y),c=A.col(x,y),f=fbm(T+41,x*.21,y*.21),su=Math.min(A.suU(x,y),A.nehirU(x,y));let ag=0;
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=x+i*.6,Y=y+j*.6;ag+=yum(.5,.78,A.orman(X,Y)*.75+fbm(T+41,X*.21,Y*.21)*.62+A.dag(X,Y)*.12);}ag/=25;
    const tur=d>.5?'gecit':c>.5?'col':ag>.42?'orman':d>.22?'tepe':y<34?'kar':A.nehirU(x,y)<2.2?'nehir':'ova';
    return{tur,orman:ag,dag:d,col:c,nehir:A.nehirU(x,y)<2.2,soguk:yum(60,26,y),x,y,islak:su,kiyi:(()=>{const s=[0,0,0,0];for(let q=1;q<=6;q++){const d=q*.55;[[x-d,y],[x+d,y],[x,y-d],[x,y+d]].forEach((p,i)=>{if(YOL.denizMi(p[0],p[1]))s[i]++;});}return s[0]||s[1]?(s[0]>=s[1]?-1:1):s[2]+s[3]>2?(kar(T,x*4|0,y*4|0,9)<.5?-1:1):0;})(),kale:A.kaleler.map(k=>({k,d:Math.hypot(k.x-x,k.y-y)})).sort((a,b)=>a.d-b.d)[0],sehir:sehL.map(k=>({k,d:Math.hypot(k.x-x,k.y-y)})).sort((a,b)=>a.d-b.d)[0],kl:EV[kultur(x,y)],
      koy:koyler(x-6,y-6,x+6,y+6).map(k=>({k,d:Math.hypot(k.x-x,k.y-y)})).sort((a,b)=>a.d-b.d)[0]};}
  return{tohum:T,parca,koyler,yer,kultur,PC};}
/* boyalı kıyıda suya, yola ya da birbirine değen kaleler birazcık kaydırıldı (en çok 3,7 birim); yolculuk da bu yerlere gider */
const KALE_YER={"k_istanbul_0":[164.62,125.13],"k_istanbul_1":[167.91,125.93],"k_istanbul_2":[154.23,128.42],"k_edirne_0":[141.29,116.72],"k_selanik_0":[129.72,126.78],"k_selanik_2":[124.69,119.61],"k_bursa_1":[158.55,127.93],"k_izmir_0":[151.92,142],"k_izmir_1":[146.43,138.84],"k_izmir_2":[153.34,133.7],"k_ankara_1":[189.12,127.66],"k_ankara_3":[182.06,135.68],"k_konya_0":[175.95,142.99],"k_halep_0":[203.42,149.78],"k_budin_1":[97.88,82.24],"k_venedik_2":[72.4,98.33],"k_zara_0":[85.97,102.5],"k_kandiye_0":[141.63,156.83],"k_kandiye_1":[143.99,157.06],"k_kandiye_2":[133.03,155.63],"k_viyana_1":[81.91,79.57],"k_viyana_2":[90.09,76.42],"k_prag_0":[79.82,73.79],"k_moskova_0":[216.35,38.97],"k_novgorod_2":[181.72,21.77],"k_smolensk_0":[178.23,47.9],"k_smolensk_2":[182.09,39.11],"k_bahcesaray_0":[184.51,97.79],"k_orkapi_2":[193.47,92.97],"k_tebriz_0":[256.82,136.13],"k_tebriz_2":[259.71,145.69],"k_kahire_0":[179.01,184.63],"k_sam_0":[202.18,162.83],"k_kudus_0":[203.09,177.32],"k_kudus_2":[198.06,172.69],"k_bagdat_0":[254.93,165.03],"k_erzurum_2":[238.54,129.61],"k_trabzon_0":[218.78,128.3],"k_trabzon_1":[225.71,125.74],"k_trabzon_2":[228.66,124.03],"k_sofya_0":[131.39,116.48],"k_kefe_0":[195.98,91.6],"k_kefe_1":[201.64,98.48],"k_amasya_1":[205.56,126.02],"k_roma_1":[59.9,115.08],"k_floransa_0":[53.28,109.25],"k_cenova_0":[39.34,104.92],"k_cenova_1":[42.13,98.19],"k_paris_0":[11.93,78.37],"k_lyon_0":[16.18,92.09],"k_lyon_1":[25.68,92.74],"k_lyon_2":[18.86,100.01],"k_krakow_0":[102.47,68.72],"k_krakow_1":[110.33,66.21],"k_varsova_0":[117.5,54.08],"k_varsova_1":[116.97,61.73],"k_varsova_2":[109.46,55.19],"k_lviv_0":[138.3,71.73],"k_nijni_1":[253.01,36.38],"k_yaroslavl_2":[218.09,28.1],"k_pskov_2":[150.15,25.84],"k_vologda_1":[229.31,22.15],"k_hacitarhan_0":[267.67,87.89],"k_hacitarhan_1":[276.55,91],"k_hacitarhan_2":[268.06,95.39],"k_azak_0":[215.48,86.92],"k_kiev_0":[170.94,63.01],"k_kiev_1":[174.77,70.22],"k_minsk_2":[157.2,45.96],"k_danzig_0":[104.21,50.23],"k_poznan_2":[93.76,60.17],"k_konigsberg_0":[105.59,46.83],"k_konigsberg_1":[115.82,38.88],"k_erdebil_2":[273.22,142.66],"k_resht_2":[276.26,141.03]};
for(const id in KALE_YER){const Y=YER[id];if(Y){Y.x=KALE_YER[id][0];Y.y=KALE_YER[id][1];}}
window.URETIM={kaleYore,Uretim,araziKur,kar,zar,gur,fbm,yum,cl,PC};
})();
