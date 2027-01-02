/* ================= CANLI SAVAŞ ALANI =================
   Bütün meydan savaşları (S.savas) burada oynanır; ödül, kayıp ve sonuç yine savasBitir'den geçer.
   Akış: diziliş (konus) → savaş (canli) → sığmayan ordu varsa ara (ara) → yeniden diziliş … → son
   Ölçü birimi: harita birimi. Bir figür = bir asker. Haritalar oyun_41, çizim oyun_42 (WebGL), düşman komutanı oyun_43.
   WebGL açılmazsa ya da node testinde (__sim196) eski emirli savaş ekranı (oyun_26) çalışır. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||!document.createElement||window.__sim196||window.__canliSavas||!window.Cizici||!window.HARITALAR)return;
const KOK=document.createElement('div');KOK.id='canliSv';KOK.innerHTML=`<div id="cs_sahne"><canvas id="cs_alan" aria-label="Savaş alanı"></canvas>
<div id="cs_yazi" role="status"></div>
<div id="cs_ust"><div class="kuv"><div><b id="cs_nb">0</b><span>Senin ordun</span><i class="bar"><i id="cs_cb"></i></i></div><div id="cs_dal"></div><div><b id="cs_nd">0</b><span id="cs_dad"></span><i class="bar"><i id="cs_cd"></i></i></div></div></div>
<canvas id="cs_kucuk" width="224" height="202" aria-label="Küçük harita: dokunduğun yere gider"></canvas><div id="cs_fps">60 FPS</div>
<div id="cs_yan"><button data-cse="cekil">Geri çekil</button><div id="cs_zaman"><button data-cse="dur" id="cs_dur">Durdur</button><button data-cse="hiz" id="cs_hiz">1x</button></div><button data-cse="duel" id="cs_duel" hidden></button><button data-cse="saf" id="cs_saf" hidden></button><button data-cse="ok" id="cs_ok" hidden></button><button data-cse="yedek" id="cs_yedek"></button><button data-cse="destek" id="cs_destek"></button></div>
<div id="cs_alt"><div id="cs_ipucu"></div><div id="cs_emir"></div><div id="cs_kart"></div></div>
<div id="cs_panel" hidden></div></div>`;
const EL={};KOK.querySelectorAll('[id]').forEach(e=>EL[e.id.slice(3)]=e);const $=id=>EL[id];
const cl=(x,a,b)=>x<a?a:x>b?b:x,uzak=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),R=Math.random;

/* ================= AYARLAR: dengeyi buradan değiştir ================= */
/* sahaya sığan asker: açık haritada 500'e 500, dar haritada daha az. Fazla düşman dalga olur, fazla dost figür başına çoğalır */
const SIGAR={ova:500,tepe:400,kar:450,col:500,kopru:220,orman:160,gecit:150,ic_avr:170,ic_dog:180,ic_ita:180,ic_lib:180,ic_osm:180,ic_rus:170},HIZ=[1,.5,.25];
let KADEME=0,DALGA_SINIR=250,FIGUR=250,ELLE=false;try{KADEME=cl(+localStorage.getItem('tlh_sv_kademe')||0,0,2);}catch(e){}
const TIP={
 p:{ad:'Piyade',can:100,vur:20,cd:.95,hiz:52,menzil:32,ara:27,boy:66,tut:150},
 o:{ad:'Okçu',  can:62, vur:9, cd:1.1,hiz:52,menzil:30,ara:29,boy:66,tut:0,ok:19,okm:460,okcd:2.1},
 s:{ad:'Süvari',can:145,vur:25,cd:1.0,hiz:122,menzil:38,ara:40,boy:84,tut:270},
 k:{ad:'Sen',   can:320,vur:38,cd:.8, hiz:110,menzil:40,ara:40,boy:92,tut:110}};
const DUVAR={ok:.1,del:.5,vur:.42,hiz:.6,ara:21,yuruyen:.45,siper:.45};/* yuruyen: kalkanı kaldırıp yürüyenin yediği ok · siper: duvarın ardındaki okçunun yediği ok */   /* kalkan duvarı: oktan ve darbeden alınan hasar, yürüyüş hızı, sıklık */
const HUCUM_CARP=2.3;                          /* koşarak çarpan süvarinin ilk darbesi */
const YUKSEK=1.28;/* yüksek yerdeki okçunun menzili */
/* sahadaki hareketlerin bedeli ve ödülü */
/* sap: hızını yitirip yayanın içine saplanan atlının vuruşu · sapy: yayanın ona vuruşu, sapm: uzun mızrakla · miz: mızrağa çarpan atlının yarası, mMiz: yitirdiği yürek · on: yayaya önden çarpmanın payı (yandan ve arkadan tamdır) */
const TK={sap:.5,sapy:1.75,sapm:2.7,miz:85,mMiz:22,on:.62,arka:1.45,dag:1.35,su:1.2,tepe:1.15,pusu:1.5,mOlum:4,mArka:7,mCarp:12,mPusu:14,mKomutan:26,mGeri:1.6,toparla:6};
const bilir=k=>!!(AYAR&&AYAR.kt&&AYAR.kt[k]);/* okunan savaş kitabı (KITAP_SAVAS) */
/* medeniyetin ve kademenin birlik değerleri; aynı tür asker aynı nesneyi paylaşır */
let TPK={};function birlikTip(md,r,el,dost){if(r==='k')return TIP.k;const a=md+r+(el?1:0)+(dost?1:0);if(TPK[a])return TPK[a];const c=(MED[md]||MED.yok)[r],US=MED_USTA[r],T=Object.assign({},TIP[r]);
 for(const q of ['can','vur','hiz','ok','okm','okcd'])if(c[q]&&T[q]&&(el||!US.includes(q)))T[q]*=c[q];for(const q of ['mizrak','tuf','del','zirh','carp','yar','atli','duv'])if(c[q]!=null&&(el||!US.includes(q)))T[q]=c[q];
 if(T.mizrak)T.menzil=50;if(T.atli)T.boy=80;if(dost&&T.tuf&&bilir('yaylim'))T.tuf=Object.assign({},T.tuf,{cd:T.tuf.cd*.72});return TPK[a]=T;}
const RENK={p:'#ffd75a',o:'#8fe59a',s:'#ffa566',k:'#ffffff',all:'#9fd4ff'};

let AYAR=null;/* oyundan gelen savaş: savasOku() */

/* ================= DURUM ================= */
let AK='ova',AYNA=false,yon0=null,H,G,faz='konus',B=[],D=[],OK=[],FX=[],OLU=[],dalga=1,dalgaN=1,kalan=0,sure=0,bitisT=0,sec=null,bol=null,dur=false,hizX=1,istat;
const EMIR={p:{L:[]},o:{L:[]},s:{L:[]},k:{L:[]}};let kapali=true,olu={},komutanDustu=false;                    /* rol → {mod:'tut'|'hucum', duvar, L:[çizgiler]} */
const cam={x:0,y:0,z:1};let W=360,Y=640,DPR=1,altPay=170,ustPay=64;

/* ================= HARİTA ================= */
const kare=(x,y)=>{const r=G[Math.floor(y/20)];return r?r[Math.floor(x/20)]:'#';};
const engel=(x,y)=>{if(x<14||y<20||x>H.w-14||y>H.h-10)return true;return kare(x,y)==='#';};
function serbest(x,y){x=cl(x,20,H.w-20);y=cl(y,30,H.h-16);if(!engel(x,y))return {x,y};
 for(let r=14;r<420;r+=14)for(let i=0,n=Math.max(8,r/5|0);i<n;i++){const a=i/n*6.283,q=x+Math.cos(a)*r,w=y+Math.sin(a)*r;if(!engel(q,w))return {x:q,y:w};}return {x,y};}
function gorur(a,b){const d=uzak(a,b),n=Math.ceil(d/12);for(let i=1;i<n;i++)if(engel(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true;}
/* ağaçların arasında kalan, ulaşılamayan boşlukları kapat: asker oraya sıkışmasın */
function adaKapat(M){if(M.ok)return;M.ok=1;const g=M.g.map(r=>r.split('')),w=g[0].length,h=g.length,E=new Uint8Array(w*h);let en=null,eb=0;
 for(let s=0;s<w*h;s++){if(E[s]||g[s/w|0][s%w]==='#')continue;const L=[s];E[s]=1;for(let i=0;i<L.length;i++){const x=L[i]%w,y=L[i]/w|0;for(const [X,Z] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(X<1||Z<1||X>=w-1||Z>=h)continue;const n=Z*w+X;if(!E[n]&&g[Z][X]!=='#'){E[n]=1;L.push(n);}}}if(L.length>eb){eb=L.length;en=L;}}
 const A=new Set(en);M.g=g.map((r,y)=>r.map((c,x)=>c!=='#'&&!A.has(y*w+x)?'#':c).join(''));}
/* engelin çevresinden yol (A*, 20 birimlik kareler) */
let AG,AF,AT,AN=0;
function yolBul(a,b){const w=G[0].length,h=G.length;if(!AG||AG.length!==w*h){AG=new Float32Array(w*h);AF=new Int32Array(w*h);AT=new Int32Array(w*h);}
 AN++;const c=p=>cl(p.y/20|0,0,h-1)*w+cl(p.x/20|0,0,w-1),s=c(a),e=c(b),ex=e%w,ey=e/w|0,q=[[0,s]];AG[s]=0;AT[s]=AN;AF[s]=-1;let say=0,son=-1,eh=1e9;
 const it=v=>{let i=q.push(v)-1;while(i){const p=(i-1)>>1;if(q[p][0]<=v[0])break;q[i]=q[p];i=p;}q[i]=v;};
 const al=()=>{const t=q[0],v=q.pop();if(q.length){let i=0;for(;;){let k=i*2+1;if(k>=q.length)break;if(k+1<q.length&&q[k+1][0]<q[k][0])k++;if(q[k][0]>=v[0])break;q[i]=q[k];i=k;}q[i]=v;}return t;};
 while(q.length&&say++<2600){const n=al()[1],x=n%w,y=n/w|0,hh=Math.hypot(x-ex,y-ey);if(hh<eh){eh=hh;son=n;}if(n===e)break;
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const X=x+i,Z=y+j;if(X<1||Z<1||X>=w-1||Z>=h||G[Z][X]==='#')continue;if(i&&j&&(G[y][X]==='#'||G[Z][x]==='#'))continue;
   const m=Z*w+X,g=AG[n]+(i&&j?1.414:1)*(G[Z][X]==='s'?1.8:1);if(AT[m]!==AN||g<AG[m]-.001){AT[m]=AN;AG[m]=g;AF[m]=n;it([g+Math.hypot(X-ex,Z-ey),m]);}}}
 const P=[];for(let n=son;n>=0&&n!==s;n=AF[n])P.push({x:(n%w)*20+10,y:(n/w|0)*20+10});P.reverse();return P;}

/* ================= BİRLİKLER ================= */
let NO=0;
function asker(rol,dost,x,y,bt){bt=bt||(dost?AYAR.kad[rol]&&AYAR.kad[rol][0]:{md:AYAR.dmed,el:0})||{md:'yok',el:0};const T=birlikTip(bt.md,rol,bt.el,dost),md=MED[bt.md]||MED.yok,p=serbest(x,y),g=dost?AYAR.guc[rol]*(bt.g||1):AYAR.dguc,cg=Math.sqrt(g),yr=dost?1:AYAR.bc.yar;return {T,mor:rol==='k'?999:(62+38*md.dis)*md.inat*(dost&&bilir('yurek')?1.25:1),bt,fx:0,fy:dost?-1:1,mod:'tut',dv:false,kl:0,ger:0,giz:0,sur:0,dag:0,boz:0,bozN:0,tfc:R()*2,durT:0,no:NO++,rol,dost,x:p.x,y:p.y,sx:p.x,sy:p.y,can:T.can*cg*yr,can0:T.can*cg,guc:cg,cd:R()*.6,okcd:R()*2,vur:0,ph:R()*9,yon:1,kos:0,yur:0,yol:null,ay:0,hf:0,bas:0,it:0,hiz:0,
 ad:dost?{p:'d_p',o:'d_o',s:'d_s',k:'d_k'}[rol]:AYAR.gor[rol==='k'?'s':rol]};}
const grup=r=>B.filter(u=>r==='all'||u.rol===r);
/* ikiye bölünen birlikte emir yalnız seçili yarıya gider */
let yar=null;const BOL={p:0,o:0,s:0};const emG=r=>B.filter(u=>(r==='all'||u.rol===r)&&(yar==null||r!==sec||u.kl===yar));
function bolustur(n,a,b){const p=Math.round(n*a),o=Math.round(n*b);return [p,o,n-p-o];}
function baslat(){AK=AYAR.harita;const M=HARITALAR[AK];adaKapat(M);AYNA=AYAR.ayna;
 H={w:M.w,h:M.h,g:AYNA?M.g.map(r=>r.split('').reverse().join('')):M.g,dy:M.dy||(AK==='kopru'?.17:.3),cz:M.cz||(AK==='kopru'?.56:.5)};G=H.g;yon0=null;AKIL.sifirla();zeminYukle();TPK={};atlasSifirla();ormanKur();BOL.p=BOL.o=BOL.s=0;yar=null;SAY={arka:0,tuzak:0,pusu:0,bozgun:0};bozS=[0,0];bozT=[0,0];B=[];D=[];OK=[];FX=[];OLU=[];NO=0;sure=0;dalga=1;kalan=AYAR.nD;dalgaN=Math.ceil(AYAR.nD/DALGA_SINIR);
 olu={p:0,o:0,s:0,k:0};YDK=[];destek=null;nisP=null;OKB=window.__ok62?window.__ok62.savas():null;komutanDustu=false;bitisT=0;const {p,o,s}=AYAR.nB;istat={olen:0,kirilan:0,nB:p+o+s};
 for(const k in TIP)EMIR[k]={mod:'tut',duvar:false,L:[],hl:[[],[]]};
 const ekle=(r,n)=>{for(let i=0;i<n;i++)B.push(asker(r,true,H.w/2,H.h*.7,AYAR.kad[r]&&AYAR.kad[r][i]));};ekle('p',p);ekle('o',o);ekle('s',s);if(acikSv&&acikSv.du101==='y')komutanDustu=true;/* düelloda yenildin: savaşa çıkamazsın */else ekle('k',1);
 onerilen();dusmanKur();faz='konus';sec=p?'p':o?'o':s?'s':'k';bol=null;dur=false;hizX=1;setTimeout(()=>{if(faz==='konus'&&AYAR.akil)yazi('İzci: '+AKIL.ipucu());},2300);arayuz();/* alt panelin yüksekliği belli olunca kamera kurulur; yoksa ordu panelin altında kalıyordu */kamera0();ipucu();}
function onerilen(){const w=H.w,h=H.h,x=w/2,np=grup('p').length,no=grup('o').length,ns=grup('s').length,g=Math.min(w*.31,Math.max(110,np*27/4)),pr=Math.ceil(np/(2*g/DUVAR.ara+1)),og=Math.min(w*.31,Math.max(g*.8,no*29/8)),or=Math.ceil(no/(2*og/29+1)),y=h*(H.cz+(pr+or>7?.05:pr+or>4?.1:.16)),oy=y+Math.max(74,pr*DUVAR.ara+34);
 const sw=Math.min(w/2-g-60,Math.max(100,ns*40/8));EMIR.p.L=[[{x:x-g,y},{x:x+g,y}]];EMIR.o.L=[[{x:x-og,y:oy},{x:x+og,y:oy}]];EMIR.s.L=[[{x:x-g-50-sw,y:y+20},{x:x-g-50,y:y+20}],[{x:x+g+50,y:y+20},{x:x+g+50+sw,y:y+20}]];EMIR.k.L=[[{x,y:Math.min(h-40,oy+Math.max(80,or*29+30))}]];
 dzn=null;BOL.p=BOL.o=BOL.s=0;yar=null;for(const r in EMIR){EMIR[r].mod='tut';EMIR[r].hl=[[],[]];EMIR[r].duvar=r==='p';yerlestir(r,true);}}
function dusmanKur(){const n=Math.min(kalan,Math.ceil(kalan/(dalgaN-dalga+1)));kalan-=n;const T=AYAR;const ds=AYAR.akil&&dalga>1?AKIL.ders(T.oran):{o:T.oran,s:''};const lid=n>7||dalgaN>1;let [p,o,s]=bolustur(lid?n-1:n,ds.o[0],ds.o[1]);D=[];if(ds.s)setTimeout(()=>yazi(ds.s),60);
 const x=H.w*(.43+R()*.14),sr=Math.min(Math.max(12,Math.min(30,Math.ceil(p/5))),Math.ceil(p/2)),osr=Math.max(12,Math.min(30,Math.ceil(o/4))),skt=Math.max(2,Math.ceil(s/14));const y=HARITALAR[AK].res?H.h*H.dy:Math.max(H.h*Math.min(H.dy,.24),Math.min(H.h*H.dy,(Math.ceil(p/sr)+Math.ceil(o/osr))*34+70));const dg=AYAR.haydut?34:5;const e=(r,X,Z)=>D.push(asker(r,false,X+(R()-.5)*dg,Z+(R()-.5)*dg,{md:AYAR.dmed,el:AYAR.dmed!=='hay'&&D.length%2===0?1:0}));
 for(let i=0;i<p;i++){const c=i%sr,k=i/sr|0,m=Math.min(sr,p-k*sr);e('p',x+(c-(m-1)/2)*34,y-k*34);}
 const ys=y-Math.ceil(p/sr)*34-26;for(let i=0;i<o;i++){const c=i%osr,k=i/osr|0,m=Math.min(osr,o-k*osr);e('o',x+(c-(m-1)/2)*36,ys-k*34);}
 for(let i=0;i<s;i++){const g=i%2?1:-1,j=i>>1;e('s',cl(x+g*(sr*17+70+(j%skt)*42),30,H.w-30),y-(j/skt|0)*44+10);}
 if(lid){const b=asker('k',false,x,ys-60);b.can=b.can0=200*Math.sqrt(AYAR.dguc);D.push(b);}D.forEach(u=>{u.bek=u.rol==='s'?5+R()*3:u.rol==='k'?14:R()*.7;});istat.dalgaIlk=n;if(AYAR.akil)AKIL.kur(B,D,H);}

/* ================= ÇİZGİ → DİZİLİŞ ================= */
const boyu=P=>{let L=0;for(let i=1;i<P.length;i++)L+=uzak(P[i],P[i-1]);return L;};
function sade(P){const o=[P[0]];for(const p of P)if(uzak(p,o[o.length-1])>9)o.push(p);const s=P[P.length-1];if(uzak(s,o[o.length-1])>2)o.push(s);return o;}
function duzMu(P){const L=boyu(P);return L>120&&uzak(P[0],P[P.length-1])/L>.93;}
/* n askeri çizgilere yay; sığmayan arkadaki sıraya geçer */
function yay(L,n,ara){const U=[];if(!n||!L.length)return U;const uz=L.map(boyu),top=uz.reduce((a,b)=>a+b,0);
 if(top<ara*1.5){const c=L[0][L[0].length-1],k=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++)U.push({x:c.x+(i%k-(Math.min(k,n)-1)/2)*ara,y:c.y+(i/k|0)*ara});return U;}
 const kap=L.map(P=>Math.floor(boyu(P)/ara)+1),kt=kap.reduce((a,b)=>a+b,0);let r=0,kl=n;
 while(kl>0){const bu=Math.min(kt,kl);let v=0;L.forEach((P,i)=>{const m=i===L.length-1?bu-v:Math.min(kap[i],Math.round(bu*kap[i]/kt));v+=m;
   for(let j=0;j<m;j++){let d=m===1?uz[i]/2:(m<kap[i]&&r?(uz[i]-(m-1)*ara)/2+j*ara:j/(m-1)*uz[i]),k=1;
    while(k<P.length-1&&d>uzak(P[k],P[k-1])){d-=uzak(P[k],P[k-1]);k++;}
    const a=P[k-1],b=P[k]||a,s=uzak(a,b)||1,f=cl(d/s,0,1);let nx=-(b.y-a.y)/s,ny=(b.x-a.x)/s;if(ny<0){nx=-nx;ny=-ny;}U.push({x:a.x+(b.x-a.x)*f+nx*r*ara,y:a.y+(b.y-a.y)*f+ny*r*ara});}});
  kl-=bu;r++;}
 return U;}
function dagit(L,S,isinla){/* her yere en yakın askeri ver */const k=L.slice();for(const s of S){if(!k.length)break;let e=0,ed=1e9;for(let i=0;i<k.length;i++){const d=(k[i].x-s.x)**2+(k[i].y-s.y)**2;if(d<ed){ed=d;e=i;}}
  const u=k.splice(e,1)[0],p=serbest(s.x,s.y);u.sx=p.x;u.sy=p.y;u.yol=null;u.rota=null;u.yur=1;u.hedef=null;if(isinla){u.x=u.ex=p.x;u.y=u.ey=p.y;u.yur=0;}}}
function duvarYon(P){const a=P[0],b=P[P.length-1],L=uzak(a,b)||1;let x=(b.y-a.y)/L,y=-(b.x-a.x)/L;if(D.length){let q=0,w=0;for(const u of D){q+=u.x;w+=u.y;}if((q/D.length-(a.x+b.x)/2)*x+(w/D.length-(a.y+b.y)/2)*y<0){x=-x;y=-y;}}else if(y>0){x=-x;y=-y;}yon0={x,y};}
function yerlestir(r,isinla,L,g){const E=EMIR[r];L=L||E.L;g=g||grup(r);if(!L.length)return;if(r==='p'&&E.duvar)duvarYon(L[0]);g.forEach(u=>{u.mod='tut';u.ger=0;u.dv=r==='p'&&!!E.duvar;if(u.dv){u.yx=yon0.x;u.yy=yon0.y;}});dagit(g,yay(L,g.length,E.duvar&&r==='p'?DUVAR.ara:TIP[r].ara),isinla);if(isinla)gizTara(1);}
/* ================= KİTAPTAN ÖĞRENİLEN DÜZENLER (KITAP_DUZEN, oyun_43) =================
   dzPlan yalnız geometri üretir: her parça {r rol, n kaç asker, L çizgiler ya da N noktalar, a aralık, yon kalkanın baktığı yan}. y=0 ön sınır, aşağı doğru artar. */
let dzn=null;const dzBilir=id=>KITAP_DUZEN[id].k.some(k=>(S.okunan||[]).includes(k));
function dzPlan(id,w,np,no,ns,yn){const x=w/2,A=DUVAR.ara,ON={x:0,y:-1},R=[],en=Math.min(w*.36,460),hat=(q,y,g)=>[{x:q-g,y},{x:q+g,y}],sira=(n,g,a)=>Math.ceil(n/(2*g/a+1)),ek=(r,n,L,a,yon)=>{if(n>0)R.push({r,n,L,a,yon});};let k={x,y:200};
 const ok=(y,g)=>{const G=Math.max(60,Math.min(en,g));ek('o',no,[hat(x,y,G)],29);return y+sira(no,G,29)*29;},iki=(y,g,q)=>{const s=Math.ceil(ns/2),b=cl(Math.ceil(Math.sqrt(s*1.6))*20,40,Math.max(50,w/2-g-q-30));ek('s',s,[hat(x-g-q-b,y,b)],40);ek('s',ns-s,[hat(x+g+q+b,y,b)],40);};
 if(id==='testudo'){const o=Math.ceil(np*.46),b=Math.ceil((np-o)/2),d=Math.max(1,Math.ceil(b/2)*A),g=Math.max(o*A/4,70);ek('p',o,[hat(x,0,g)],A,ON);ek('p',b,[[{x:x-g,y:A*2+d},{x:x-g,y:A*2}]],A,{x:-1,y:0});ek('p',np-o-b,[[{x:x+g,y:A*2},{x:x+g,y:A*2+d}]],A,{x:1,y:0});const y=ok(A*2+30,g-A*2-14);iki(Math.max(y,A*2+d)+50,0,30);k.y=Math.max(y,A*2+d)+24;}
 else if(id==='tabur'){const kn=Math.max(76,Math.min(w*.3,np*A/8)),c=[.3,.22,.22].map(q=>Math.round(np*q));c.push(np-c[0]-c[1]-c[2]);const b=kn*1.5;ek('p',c[0],[hat(x,0,kn)],A,ON);ek('p',c[1],[[{x:x-kn,y:A+b},{x:x-kn,y:A}]],A,{x:-1,y:0});ek('p',c[2],[[{x:x+kn,y:A},{x:x+kn,y:A+b}]],A,{x:1,y:0});ek('p',c[3],[hat(x,b+A*2,kn)],A,{x:0,y:1});
  const y=ok(A*2+26,kn-A*2-10),yer=b-y-10,s=sira(ns,Math.max(40,kn-60),40)*40;ek('s',ns,[hat(x,s<yer?y+30:b+A*3+60,Math.max(40,kn-60))],40);k.y=Math.min(y+14,b);}
 else if(id==='falanks'){const g=Math.max(50,np*A/10),d=sira(np,g,A)*A;ek('p',np,[hat(x,0,g)],A,ON);iki(d*.5,g,46);const y=ok(d+34,g*1.5);k.y=y+30;}
 else if(id==='kalkanokcu'){const g=Math.max(70,Math.min(en,np*A/4)),d=sira(np,g,A)*A;ek('p',np,[hat(x,0,g)],A,ON);const y=ok(d+22,g);ek('s',ns,[hat(x,y+46,Math.max(60,Math.min(g,ns*20/2)))],40);k.y=y+20;}
 else if(id==='cekic'){const g=Math.max(70,Math.min(en*.8,np*A/6)),d=sira(np,g,A)*A,q=x-yn*Math.min(90,w/2-g-40),b=Math.max(50,Math.min(150,ns*40/8));ek('p',np,[hat(q,0,g)],A,ON);const G=Math.max(60,Math.min(en,g));ek('o',no,[hat(q,d+26,G)],29);ek('s',ns,[hat(cl(q+yn*(g+80+b),30+b,w-30-b),20,b)],40);k={x:q,y:d+26+sira(no,G,29)*29+30};}
 else if(id==='hilal'){const g=Math.max(110,Math.min(en,np*A/4.4)),h=Math.min(110,g*.42),P=[];for(let i=-6;i<=6;i++)P.push({x:x+g*i/6,y:h*(1-(i/6)**2)});ek('p',np,[P],A,ON);iki(h*.4,g,40);const s=Math.ceil(boyu(P)/A);k.y=ok(h+Math.ceil(np/s)*A+26,g*.6)+30;}
 else if(id==='sahte'){const g=Math.max(80,Math.min(en,np*27/6)),d=sira(np,g,27)*27;ek('p',np,[hat(x,0,g)],27);const a=Math.ceil(no/2),G=Math.max(45,Math.min(150,a*29/6)),c=Math.max(G+40,g*.6);ek('o',a,[hat(x-c,d+120,G)],29);ek('o',no-a,[hat(x+c,d+120,G)],29);iki(d+110,c+G,40);k.y=d+140;}
 else if(id==='kama'){const N=[];for(let r=0;N.length<ns;r++)for(let i=0;i<=r*2&&N.length<ns;i++)N.push({x:x+(i%2?-1:1)*Math.ceil(i/2)*40,y:r*42});const b=ns?N[N.length-1].y+60:0;if(ns)R.push({r:'s',n:ns,N});const g=Math.max(70,Math.min(en,np*A/4)),d=sira(np,g,A)*A;ek('p',np,[hat(x,b,g)],A,ON);k.y=ok(b+d+28,g)+30;}
 else{const o=Math.ceil(np*.6),g=Math.max(70,Math.min(en,o*A/4)),d=sira(o,g,A)*A;ek('p',o,[hat(x,0,g)],A,ON);const y=ok(d+24,g);ek('p',np-o,[hat(x,y+26,g*.85)],A,ON);iki(y+20,g,50);k.y=y+26+sira(np-o,g*.85,A)*A+28;}
 return {R,k};}
/* parçanın duracağı noktalar */const dzNokta=q=>q.N||yay(q.L,q.n,q.a);
function duzenKur(id){const w=H.w,np=grup('p').length,no=grup('o').length,ns=grup('s').length;
 /* atlı, önü daha açık olan yana toplanır */let yn=0;for(let y=H.h*.3;y<H.h*.8;y+=40)for(let x=40;x<w*.4;x+=40)yn+=(engel(x,y)?1:0)-(engel(w-x,y)?1:0);const P=dzPlan(id,w,np,no,ns,yn<0?-1:1);let alt=P.k.y;P.R.forEach(q=>{q.Q=dzNokta(q);q.Q.forEach(p=>{if(p.y>alt)alt=p.y;});});
 const s=H.h*H.cz,y0=Math.max(s+14,Math.min(H.h*(H.cz+.12),H.h-46-alt));BOL.p=BOL.o=BOL.s=0;yar=null;const kalan={p:grup('p'),o:grup('o'),s:grup('s')},kay=p=>({x:cl(p.x,26,w-26),y:Math.min(H.h-30,p.y+y0)});
 for(const r in EMIR){EMIR[r].mod='tut';EMIR[r].hl=[[],[]];EMIR[r].L=[];EMIR[r].duvar=false;}
 for(const q of P.R){const g=kalan[q.r].splice(0,q.n);if(q.L)EMIR[q.r].L.push(...q.L.map(l=>l.map(kay)));if(q.yon)EMIR.p.duvar=true;g.forEach(u=>{u.mod='tut';u.ger=0;u.kl=0;u.dv=!!q.yon;if(q.yon){u.yx=u.fx=q.yon.x;u.yy=u.fy=q.yon.y;}else{u.fx=0;u.fy=-1;}});dagit(g,q.Q.map(kay),true);}
 EMIR.k.L=[[kay(P.k)]];dagit(grup('k'),[kay(P.k)],true);gizTara(1);dzn=id;}
/* seçim sayfası: küçük resim aynı geometriden çizilir */
function dzResim(id){const P=dzPlan(id,620,34,16,12,1);let s='',alt=1;const N=[];P.R.forEach(q=>dzNokta(q).forEach(p=>{N.push([p,q.r]);alt=Math.max(alt,p.y);}));const xs=N.map(n=>n[0].x),x0=Math.min(...xs),x1=Math.max(...xs),o=Math.min(56/(x1-x0||1),40/alt);for(const [p,r] of N)s+=`<circle cx="${(32+(p.x-(x0+x1)/2)*o).toFixed(1)}" cy="${(24+(p.y-alt/2)*o).toFixed(1)}" r="${r==='s'?2.3:1.8}" fill="${RENK[r]}"/>`;return `<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true">${s}</svg>`;}
function dzPanel(){const p=$('panel'),L=Object.keys(KITAP_DUZEN),kac=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');p.hidden=false;
 p.innerHTML=`<div class="cs_kutu cs_dz"><h2>Düzen seç</h2><div class="dzl"><button data-csd="" class="${dzn?'':'on'}"><b>Önerilen</b><small>Komutanlarının dizilişi</small></button>${L.map(id=>{const F=KITAP_DUZEN[id],b=dzBilir(id);return `<button data-csd="${id}" class="${dzn===id?'on':''}" ${b?'':'disabled'}>${b?dzResim(id):''}<span><b>${F.ad}</b><small>${b?F.n:'<i>Kitabı: </i>'+F.k.filter(k=>KITAPLAR[k]).map(k=>'<i>'+kac(KITAPLAR[k].ad)+'</i>').join(' / ')}</small></span></button>`;}).join('')}</div><button data-cse="kapat">Kapat</button></div>`;}
function dzSec(id){panelKapat();if(id){if(!dzBilir(id))return;duzenKur(id);yazi(KITAP_DUZEN[id].ad);ses('boru',.5);}else onerilen();sec=null;arayuz();kamera0();}
/* bir çizim bitti */
function cizimBitti(c){let P=sade(c.P);const konus=faz==='konus';dzn=null;if(konus){const s=H.h*H.cz;P=P.map(p=>({x:p.x,y:Math.max(s,p.y)}));}
 const roller=c.rol==='all'?['p','o','s','k']:[c.rol];
 if(c.tur==='yol'){if(boyu(P)<24)return;const g=c.g||emG(c.rol),p0=P[0];if(!g.length)return;
  /* yolun sonu düşmandan uzağa gidiyorsa bu bir geri çekilmedir */const son=P[P.length-1],ger=geriMi(p0,son);
  g.forEach(u=>{const dx=u.sx-p0.x,dy=u.sy-p0.y,yk=Math.hypot(dx,dy)>420?.0:1;u.rota=P.slice(1).map(q=>serbest(q.x+dx*yk,q.y+dy*yk));const s=u.rota[u.rota.length-1];u.sx=s.x;u.sy=s.y;u.yol=null;u.yur=1;u.tak=0;u.hedef=null;u.mod='tut';u.ger=ger?1:0;});
  roller.forEach(r=>EMIR[r].L=[]);ses(c.rol==='s'||c.rol==='all'?'at':'boru',.5);return;}
 roller.forEach(r=>{const E=EMIR[r],g=c.g&&c.rol===r?c.g:emG(r);if(!g.length)return;let Q=P,L;
  if(c.rol==='all'){const od={p:0,s:0,o:80,k:150}[r];Q=P.map(p=>({x:p.x,y:p.y+od}));if(r==='s'){const a=P[0],b=P[P.length-1],L=uzak(a,b)||1,ux=(b.x-a.x)/L,uy=(b.y-a.y)/L;Q=null;E.L=[[{x:a.x-ux*130,y:a.y-uy*130},{x:a.x-ux*50,y:a.y-uy*50}],[{x:b.x+ux*50,y:b.y+uy*50},{x:b.x+ux*130,y:b.y+uy*130}]];}}
  if(r==='k')Q=[Q[c.rol==='all'?Q.length>>1:Q.length-1]];
  if(Q){L=[Q];const yk=g.length<grup(r).length?g[0].kl:-1;if(yk>=0){E.hl[yk]=L;E.L=E.hl[0].concat(E.hl[1]);}else{E.hl=[[],[]];E.L=L;}}else L=E.L;
  const dv=r==='p'&&Q&&duzMu(Q);if(r==='p'){if(dv&&!g[0].dv&&c.rol==='p')yazi('Kalkan duvarı kuruluyor');E.duvar=dv;}
  const son=L[0][L[0].length>>1],o={x:0,y:0};g.forEach(u=>{o.x+=u.x/g.length;o.y+=u.y/g.length;});const ger=!konus&&geriMi(o,son);yerlestir(r,konus,L,g);if(ger)g.forEach(u=>u.ger=1);});
 if(!konus)ses(c.rol==='s'?'at':c.rol==='p'&&EMIR.p.duvar?'kalkan':'boru',.5);arayuz();}
const dusOrt=()=>{let x=0,y=0,n=0;for(const u of D)if(!u.giz&&!u.kac){x+=u.x;y+=u.y;n++;}return n?{x:x/n,y:y/n}:{x:H.w/2,y:0};};
function geriMi(a,b){const o=dusOrt();return uzak(b,o)-uzak(a,o)>60;}
/* ================= MORAL, PUSU, SİPER ================= */
let SAY={arka:0,tuzak:0,pusu:0,bozgun:0},bozS=[0,0],bozT=[0,0],ORM=null,gizT=0;
/* ağaçlık, kayalık kıyısı: orada kıpırdamadan duran birlik görünmez */
function ormanKur(){const w=G[0].length,h=G.length;ORM=new Uint8Array(w*h);if(HARITALAR[AK].res)return;/* şehir içinde saklanılmaz */const K=new Uint8Array(w*h);/* denize, haritanın kenarındaki büyük kütlelere ağaçlık denmez */for(let s=0;s<w*h;s++){if(K[s]||G[s/w|0][s%w]!=='#')continue;const L=[s];K[s]=1;for(let i=0;i<L.length;i++){const X=L[i]%w,Y=L[i]/w|0;for(const [a,b] of [[X+1,Y],[X-1,Y],[X,Y+1],[X,Y-1]])if(a>=0&&b>=0&&a<w&&b<h&&!K[b*w+a]&&G[b][a]==='#'){K[b*w+a]=1;L.push(b*w+a);}}if(L.length>420)for(const q of L)K[q]=2;}for(let y=3;y<h-3;y++)for(let x=3;x<w-3;x++){if(G[y][x]==='#')continue;let n=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(K[(y+j)*w+x+i]===1)n++;if(n>=5)ORM[y*w+x]=1;}}
const ormanda=u=>!!ORM[cl(u.y/20|0,0,G.length-1)*G[0].length+cl(u.x/20|0,0,G[0].length-1)];
/* düşmanın atlı saklayabileceği yer: orta hatta, kenara yakın ağaçlık */
function pusuYeri(){const w=G[0].length,h=G.length;let e=null,ep=0;for(let y=Math.round(h*.3);y<h*.5;y+=2)for(let x=4;x<w-4;x+=2){if(!ORM[y*w+x]||Math.abs(x/w-.5)<.2)continue;let n=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(ORM[cl(y+j,0,h-1)*w+cl(x+i,0,w-1)])n++;if(n>ep){ep=n;e={x:x*20+10,y:y*20+10};}}return ep>12?e:null;}
function gizTara(ilk){for(const u of B){if(u.rol==='k')continue;const o=u.giz;u.giz=ormanda(u)&&!u.yur&&u.mod!=='hucum'&&(ilk||u.durT>1)&&u.vur<=0&&!D.some(d=>!d.kac&&uzak(d,u)<(bilir('pusu')?130:175))?1:0;if(o&&!u.giz&&!ilk){u.sur=9;}}}
/* duvarın hemen ardındaki okçu siperdedir */
function siperTara(){const D1=B.filter(u=>u.dv&&!u.yur);for(const u of B){u.sip=0;if(u.rol!=='o')continue;for(const v of D1){const dx=v.x-u.x,dy=v.y-u.y,d=dx*dx+dy*dy;if(d<17000&&dx*v.yx+dy*v.yy>Math.sqrt(d)*.55){u.sip=1;break;}}}
 const P=D.filter(u=>u.rol==='p'&&u.bekler>.5);for(const u of D){u.sip=0;if(u.rol!=='o')continue;for(const v of P)if(Math.abs(v.x-u.x)<34&&Math.abs(v.y-u.y)<120&&(v.x-u.x)*v.bx+(v.y-u.y)*v.by>0){u.sip=1;break;}}}
function sars_(v,r,n){/* çevredeki silah arkadaşlarının morali düşer */const L=v.dost?B:D;for(const u of L)if(u!==v&&u.can>0&&Math.abs(u.x-v.x)<r&&Math.abs(u.y-v.y)<r)u.mor-=n;}
/* süvari çarpınca çevre sarsılır; önden gelen yüz atlı aynı askeri yüz kez korkutmaz (2,5 saniyede bir), arkadan gelen her seferinde korkutur */
function carpSars(v,arka){if(arka)return sars_(v,62,TK.mCarp*.88);const L=v.dost?B:D;for(const u of L)if(u!==v&&u.can>0&&!(u.crT>sure)&&Math.abs(u.x-v.x)<62&&Math.abs(u.y-v.y)<62){u.mor-=TK.mCarp*.4;u.crT=sure+2.5;}}
function bozul(u){if(tek()||u.rol==='k'||u.boz>0||u.kac)return;u.bozN++;u.hedef=null;u.dag=0;u.bekler=0;u.giz=0;if(!u.dost&&u.bozN>1){u.kac=1;return;}u.boz=TK.toparla*(u.dost?bilir('topar')?.5:1:bilir('korku')?1.6:1);const s=u.dost?1:0;if(!u.dost)SAY.bozgun++;if(++bozS[s]>=6&&sure-bozT[s]>9){bozT[s]=sure;bozS[s]=0;const L=(u.dost?B:D).filter(q=>q.boz>0),x=L.reduce((a,q)=>a+q.x,0)/L.length,o=(u.dost?B:D).reduce((a,q)=>a+q.x,0)/(u.dost?B:D).length,k=x<o-60?'sol':x>o+60?'sağ':'';yazi(u.dost?(k?'Askerin '+k+'da bozuldu, yardım et!':'Askerin bozuldu, toparlanıyor'):(k?'Düşman '+k+'da bozuldu!':'Düşman ortadan yarıldı!'));if(!u.dost)ses('kalabalik_zafer',.3,4);}}
function kacis(u,dt){u.boz-=dt;const t=yakin(u,u.dost?D:B,200),y=u.dost?1:-1;let hx=u.x,hy=u.y+y*120;if(t){const k=90/(uzak(u,t)||1);hx+=(u.x-t.x)*k;hy+=(u.y-t.y)*k*.5;}yuru(u,cl(hx,30,H.w-30),cl(hy,30,H.h-24),u.T.hiz*1.12,dt);
 if(u.boz<=0){u.mor=48;u.kos=0;if(u.dost&&u.mod!=='hucum')u.yur=1;}}
/* okçu hedefini seçer: duvara boşa atmaz, dağılanı ve açıktaki okçuyu yeğler */
function okHedef(u,L,mz){let en=null,ep=1e9;for(const v of L){if(v.can<=0||v.giz)continue;const d=uzak(u,v);if(d>mz)continue;let p=d*.5+v.can*.4;if(korunur(v,u))p+=u.T.del?120:400;if(v.sip)p+=70;if(v.dag>0)p-=130;if(v.boz>0)p+=60;if(v.rol==='o')p-=50;if(v.rol==='s')p-=v.T.zirh?0:40;if(v.rol==='p'&&v.bekler>.5)p+=30;if(p<ep){ep=p;en=v;}}return en;}
/* ================= SAVAŞ ================= */
/* yakınlık ızgarası: binlik ordularda herkes herkese bakmasın, yalnız çevresindeki karelere baksın */
const IZ=60,IW=32,IH=30,IB=[],ID=[];for(let i=0;i<IW*IH;i++){IB.push([]);ID.push([]);}
const izi=(x,y)=>cl(y/IZ|0,0,IH-1)*IW+cl(x/IZ|0,0,IW-1);
function izgara(){for(const [Q,L] of [[IB,B],[ID,D]]){for(let i=0;i<Q.length;i++)Q[i].length=0;for(const u of L)if(u.can>0&&!u.giz)Q[izi(u.x,u.y)].push(u);}}
function yakin(u,L,m,oncelik,zayif){const Q=L===B?IB:ID,ux=u.x,uy=u.y;let e=null;
 for(let y=m>420&&!oncelik?190:m;;y=y<500?y*2.4:9999){if(y>m)y=m;const m2=y*y;let ed=y>=9999?1e9:y+(zayif?60:0);const x0=cl((ux-y)/IZ|0,0,IW-1),x1=cl((ux+y)/IZ|0,0,IW-1),y0=cl((uy-y)/IZ|0,0,IH-1),y1=cl((uy+y)/IZ|0,0,IH-1);
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const K=Q[j*IW+i];for(let n=0;n<K.length;n++){const v=K[n];if(v.can<=0)continue;const dx=v.x-ux,dy=v.y-uy;let d=dx*dx+dy*dy;if(d>m2)continue;d=Math.sqrt(d);if(oncelik&&v.rol===oncelik)d*=.55;d+=(v.sar||0)*9;if(zayif){d+=v.can*.18;if(korunur(v,u))d+=45;}if(d<ed){ed=d;e=v;}}}
  if(e||y>=m)return e;}}
function yuru(u,hx,hy,hiz,dt){let t={x:hx,y:hy};const d0=Math.hypot(hx-u.x,hy-u.y);if(d0<2)return d0;u.ay-=dt;
 if(u.ay<=0){if(gorur(u,t)){u.ay=.7+R()*.5;u.yol=null;}else if(yolHak>0){yolHak--;u.ay=.9+R()*.7;u.yol=yolBul(u,t);}}
 if(u.yol&&u.yol.length){while(u.yol.length>1&&uzak(u,u.yol[0])<16)u.yol.shift();if(uzak(u,u.yol[0])<10)u.yol.shift();if(u.yol.length)t=u.yol[0];}
 const d=Math.hypot(t.x-u.x,t.y-u.y)||1;if(kare(u.x,u.y)==='s')hiz*=.55;const s=Math.min(hiz*dt,d),vx=(t.x-u.x)/d*s,vy=(t.y-u.y)/d*s;
 if(!engel(u.x+vx,u.y+vy)||engel(u.x,u.y)){u.x+=vx;u.y+=vy;}else if(!engel(u.x+vx,u.y))u.x+=vx;else if(!engel(u.x,u.y+vy))u.y+=vy;else u.ay=0;
 u.mv=.15;u.durT=0;u.hiz=hiz;if(s>.01){u.fx=(t.x-u.x)/d||0;u.fy=(t.y-u.y)/d||0;}if(Math.abs(vx)>.12)u.yon=vx<0?-1:1;u.dik=vy<0?-1:1;return d0;}
/* kalkan duvarı baktığı yönü korur; yandan ve arkadan gelen darbe işler */
function korunur(v,a){if(!v.dv||v.yur||v.boz>0)return false;if(!a||v.yx==null||v.dost&&bilir('cift'))return true;const dx=a.x-v.x,dy=a.y-v.y,d=Math.hypot(dx,dy)||1;return (dx*v.yx+dy*v.yy)/d>-.05;}
/* dikilmiş mızrak: atlı önden çarpamaz */
const mizrakli=(v,a)=>{if(v.rol!=='p'||v.boz>0||v.dag>0||v.yur||v.mod==='hucum'||!v.dost&&!(v.bekler>.5)&&!v.T.mizrak)return false;if(!v.T.mizrak&&v.dost)return false;const dx=a.x-v.x,dy=a.y-v.y,d=Math.hypot(dx,dy)||1;return (dx*v.fx+dy*v.fy)/d>-.1;};
const arkadan=(v,a)=>{const dx=a.x-v.x,dy=a.y-v.y,d=Math.hypot(dx,dy)||1;return (dx*v.fx+dy*v.fy)/d<-.35;};
const okMenzil=u=>u.T.okm*(u.dost?AYAR.bc.men:1)*(kare(u.x,u.y)==='h'?YUKSEK:1);
function hasar(v,n,a,okmu,del){if(SAF&&v.dost&&v.rol==='k')return;const bc=AYAR.bc;n*=v.dost?bc.dem*(okmu&&v.rol==='s'?bc.atl:1):(sure<20?bc.bas:1)*(okmu?bc.zir:a&&a.rol==='s'&&v.rol==='o'?bc.hil:1);
 const E=korunur(v,a);
 if(E)n*=okmu?(del?DUVAR.del:DUVAR.ok):DUVAR.vur*(v.T.duv||1);
 else{if(okmu&&v.dv&&v.yur&&!v.ger)n*=v.dost&&bilir('yuru')?.2:DUVAR.yuruyen;else if(v.rol==='p'&&!v.dost&&v.bekler>.5)n*=okmu?(del?.85:.6):.74;
  if(okmu&&v.sip)n*=DUVAR.siper;
  if(a&&arkadan(v,a)&&!(v.dost&&v.ger&&bilir('cekil'))){n*=TK.arka+(!v.dost&&bilir('ors')?.2:0);v.mor-=TK.mArka;if(a.rol&&!v.dost)SAY.arka++;}}
 if(okmu&&v.T.zirh)n*=v.T.zirh;if(v.dag>0)n*=TK.dag;const zv=kare(v.x,v.y);if(zv==='s')n*=TK.su;if(a&&a.rol&&!okmu&&zv!=='h'&&kare(a.x,a.y)==='h')n*=TK.tepe;
 v.can-=n;v.mor-=n/v.can0*26;v.hf=.18;if(E&&okmu&&R()<.5)FX.push({k:'kalkan',x:v.x,y:v.y-22,t:0,d:.35});
 if(v.can<=0&&!v.ol){v.ol=1;sars_(v,80,v.rol==='k'?0:TK.mOlum);if(v.rol==='k')for(const u of v.dost?B:D)u.mor-=TK.mKomutan;OLU.push({ad:v.ad,x:v.x,y:v.y,t:0,rol:v.rol,boy:v.T.boy,yon:v.yon});if(v.dost){olu[v.rol]++;if(v.rol!=='k')istat.olen++;else{komutanDustu=true;yazi(tek()?'Yere serildin':'Yaralandın! Askerin sensiz dövüşüyor');ses('yenilgi',.5);}}else{istat.kirilan++;if(v.rol==='k')yazi('Düşman komutanı düştü, askeri sarsıldı!');}}
 else if(v.mor<=0)bozul(v);
 if(v.can>0&&!okmu&&a&&R()<.35)FX.push({k:'vur',x:(v.x+a.x)/2,y:(v.y+a.y)/2-18,t:0,d:.3});}
const liderVar=()=>B.some(u=>u.rol==='k');
function darbe(u,v){const T=u.T;let carpti=0,n=T.vur*u.guc*(.95+R()*.1);if(u.dost&&u.lider)n*=1.15;if(u.dost&&u.rol==='k'&&bilir('silahsor'))n*=1.2;if(u.dv&&!u.yur&&!(u.dost&&bilir('saf')))n*=.8;
 {const d=uzak(u,v)||1;u.fx=(v.x-u.x)/d;u.fy=(v.y-u.y)/d;}
 if(u.sur>0){n*=TK.pusu+(u.dost&&bilir('pusu')?.25:0);if(u.sur>0&&!u.surS){u.surS=1;sars_(v,95,TK.mPusu*.35);v.mor-=TK.mPusu;if(u.dost)SAY.pusu++;}}
 if(u.rol==='s'&&u.kos>(u.dost&&bilir('at')?.6:1)){const dv=korunur(v,u)&&!T.yar||mizrakli(v,u);if(dv){hasar(u,v.T.mizrak?TK.miz:32,v);if(v.T.mizrak)u.mor-=TK.mMiz;FX.push({k:'kalkan',x:v.x,y:v.y-20,t:0,d:.4});}else{carpti=1;n*=HUCUM_CARP*(v.rol==='p'&&!T.yar&&!arkadan(v,u)&&(!v.dost||v.mod!=='hucum')?(u.dost&&bilir('kama')?.78:TK.on):1)*(T.carp||1)*(u.dost?AYAR.bc.huc:1);carpSars(v,arkadan(v,u));v.mor-=TK.mCarp;if(korunur(v,u)){/* hüsar duvarı yardı */v.dv=false;}}FX.push({k:'toz',x:v.x,y:v.y,t:0,d:.5});u.kos=0;}
 if(v.rol==='s'&&u.rol==='p')n*=T.mizrak?TK.sapm:TK.sapy;else if(u.rol==='s'&&v.rol==='p'&&!carpti&&!arkadan(v,u))n*=TK.sap;/* atlının gücü hızındadır: vur, geri çek, yeniden sür */hasar(v,n,u);u.vur=.38;u.cd=T.cd*(.95+R()*.1);if(v.x!==u.x)u.yon=v.x<u.x?-1:1;ses('kilic',.25,.13);}
/* çarpışmadan önceki tüfek ya da tabanca atışı */
function tufekAt(u,v){const F=u.T.tuf,d=uzak(u,v);u.tfc=F.cd*(.95+R()*.1);u.vur=.45;u.yon=v.x<u.x?-1:1;u.fx=(v.x-u.x)/d;u.fy=(v.y-u.y)/d;OK.push({x0:u.x+u.fx*14,y0:u.y-26,x1:v.x,y1:v.y-10,t:0,d:.06+d/1700,n:F.n*u.guc*(.95+R()*.1),dost:u.dost,h:2,del:1,v});FX.push({k:'duman',x:u.x+u.fx*22,y:u.y-6,t:0,d:.9});ses('tufek',.3,.07);}
function okAt(u,v){const T=u.T,d=uzak(u,v),t=T.del?.12+d/1100:.35+d/460,s=4+d*.04;u.fx=(v.x-u.x)/(d||1);u.fy=(v.y-u.y)/(d||1);OK.push({x0:u.x,y0:u.y-24,x1:v.x+(R()-.5)*s*2,y1:v.y-8+(R()-.5)*s*2,t:0,d:t,n:T.ok*u.guc*(.95+R()*.1),dost:u.dost,h:T.del?5:26+d*.16,del:T.del});if(T.del)FX.push({k:'duman',x:u.x+u.fx*20,y:u.y-6,t:0,d:.7});u.okcd=T.okcd*(.92+R()*.16)*(u.dost?AYAR.bc.okh*(sure<AYAR.bc.dol?.5:1):1);u.vur=.45;u.yon=v.x<u.x?-1:1;ses(T.del?'tufek':'ok',.22,.1);}
/* karakterin oku: nişanlı atış tam, kendiliğinden atış daha zayıf ve seyrek */
function benOk(u,v,oto){const o=OKB,d=uzak(u,v);if(!o||o.n<=0||u.okcd>0||d>o.men)return false;o.n--;o.at++;u.okcd=o.dol*(oto?1.35:1);u.dolT=u.okcd;u.vur=.45;u.yayT=.6;u.yayA=Math.atan2(v.y-20-u.y+46,v.x-u.x);u.yon=v.x<u.x?-1:1;
 OK.push({x0:u.x,y0:u.y-46,x1:v.x,y1:v.y-10,t:0,d:.22+d/(o.kun?760:560),n:o.has*(bilir('silahsor')?1.2:1)*(oto?.7:1)*(.9+R()*.2),dost:true,h:o.kun?10+d*.05:22+d*.13,v,ben:1});ses('ok',.3);if(!oto||o.n<1)okYaz();return true;}
function okuAt(q){const u=B.find(b=>b.rol==='k');if(!OKB||!u)return;const h=window.__ok62.hedef(OKB,u,q,D,cam.z);if(h.err)return yazi(h.err);if(u.okcd>0)return yazi(OKB.kun?'Yay kuruluyor':'Yay geriliyor');benOk(u,h.v);ipucu();}
/* SAFLARA DAL (oyun_100_onsaf): karakter ön safta kendi gözünden dövüşürken harita ağır akar, çizilmez; haritadaki komutana darbe işlemez, canı oradan gelir */
let SAF=0;const SAF_HIZ=.35,kom=()=>B.find(u=>u.rol==='k'&&u.can>0);
function safYaz(){{const q=$('duel');q.hidden=!(faz==='konus'&&window.__dn101&&window.__dn101.olur(acikSv));if(!q.hidden)q.innerHTML='Düelloya çağır<small>'+window.__dn101.alt(acikSv.dusman.sayi)+'</small>';}const b=$('saf'),v=!!window.__os100&&faz==='canli'&&!!kom()&&!(acikSv&&acikSv.ogr);b.hidden=!v;if(v)b.textContent=window.__os100.suren?'Saflara dön':'Saflara dal';}
window.__sv44={get faz(){return faz;},get okb(){return OKB;},get ak(){return AK;},get per(){return AYAR.per;},get hay(){return AYAR.haydut;},kom,sag:()=>D.filter(u=>u.can>0),saf(v,can){SAF=v?1:0;if(v){dur=false;sec=null;}else{on=performance.now();biriken=0;const k=kom();if(k&&can!=null)k.can=Math.max(1,k.can0*can/100);}sayac();arayuz();},
 /* ön safta düşürülen adam: komutana en yakın düşman figürü; başları en sona kalır */oldur(){const k=kom()||{x:H.w/2,y:H.h*.6},L=D.filter(u=>u.can>0),Q=L.filter(u=>u.rol!=='k'&&!u.kac),A=Q.length?Q:L;if(!A.length)return;const v=A.reduce((a,u)=>uzak(u,k)<uzak(a,k)?u:a);hasar(v,1e7,null,false);},
 dusur(){const k=kom();SAF=0;if(k)hasar(k,1e7,null,false);arayuz();},yazi,ciz:()=>arayuz(),redYaz,okEsit(){if(OKB)window.__ok62.esit(OKB);okYaz();}};
function okYaz(){safYaz();const b=$('ok'),v=!!OKB&&(faz==='canli'||faz==='konus')&&B.some(u=>u.rol==='k');b.hidden=!v;if(!v)return;b.className=OKB.nis?'on':'';b.disabled=faz!=='canli'||OKB.n<1;b.innerHTML=window.__ok62.dugme(OKB);}
function dostAdim(u,dt){const T=u.T,dv=u.dv;if(u.boz>0)return kacis(u,dt);u.durT+=dt;
 if(u.rol==='k'&&OKB){if(u.yayT>0)u.yayT-=dt;if(u.okcd<=0&&!SAF&&!OKB.nis&&OKB.n>0){const v=yakin(u,D,OKB.men*.9);if(v&&uzak(u,v)>62)benOk(u,v,1);}}
 if(u.yur){/* emirdeki yere yürür; yolda önüne gelene vurur ama durmaz. Geri çekilen vurmaz, hızlı gider, sırtı açıktır */
  let h={x:u.sx,y:u.sy};if(u.rota&&u.rota.length>1){h=u.rota[0];if(uzak(u,h)<34){u.rota.shift();u.ay=0;h=u.rota[0];}}else u.rota=null;
  yuru(u,h.x,h.y,T.hiz*(u.ger?(bilir('cekil')?1.38:1.22):dv?(bilir('yuru')?.8:DUVAR.hiz):1)*(BOL[u.rol]&&bilir('kol')?1.12:1)*(u.rol==='s'?1.1:1),dt);if(u.rol==='s'&&!u.ger)u.kos+=dt;
  if(!u.ger&&u.cd<=0){const v=yakin(u,D,T.menzil+6);if(v){darbe(u,v);u.cd*=1.2;}}
  if(T.atli&&u.okcd<=0&&!u.kac){const v=okHedef(u,D,okMenzil(u));if(v)okAt(u,v);}/* atlı okçu giderken de atar */
  u.tak=(u.tak||0)+dt;if(uzak(u,{x:u.sx,y:u.sy})<7||u.tak>40){u.yur=0;u.tak=0;u.kos=0;if(u.ger){u.ger=0;/* döner, yüzünü düşmana verir */const o=dusOrt(),d=uzak(u,o)||1;u.fx=(o.x-u.x)/d;u.fy=(o.y-u.y)/d;if(dv){u.yx=u.fx;u.yy=u.fy;}}}return;}
 const hc=u.mod==='hucum';
 if(u.rol==='o'){const c=yakin(u,D,T.menzil);
  /* üstüne gelenden bir iki adım geri sekip atmayı sürdürür */u.kacis=Math.min(4,(u.kacis==null?4:u.kacis)+dt*.15);const t=!hc&&yakin(u,D,T.atli?150:80);if(t&&t.rol!=='o'&&u.kacis>0&&u.y<H.h-60){u.kacis-=dt;const k=90/(uzak(u,t)||1);yuru(u,u.x+(u.x-t.x)*k,u.y+(u.y-t.y)*k+30,T.hiz*1.05,dt);if(!T.atli||u.okcd>0)return;}
  if(c){if(u.cd<=0)darbe(u,c);return;}
  if(u.okcd<=0){const v=okHedef(u,D,okMenzil(u));if(v){okAt(u,v);return;}}else if(yakin(u,D,okMenzil(u)))return;
  if(hc){const y=yakin(u,D,9999);if(y)yuru(u,y.x,y.y,T.hiz,dt);return;}
  if(uzak(u,{x:u.sx,y:u.sy})>8)yuru(u,u.sx,u.sy,T.hiz,dt);return;}
 if(u.giz)return;/* pusudaki kıpırdamaz */
 if(T.tuf&&u.tfc<=0){const h=yakin(u,D,T.tuf.men);if(h&&uzak(u,h)>T.menzil+8){tufekAt(u,h);if(u.rol==='p')return;}}
 let v=u.hedef;u.ara=(u.ara||0)-dt;if(!v||v.can<=0||v.giz||u.ara<=0){u.ara=.5;if(hc)v=yakin(u,D,9999);else{const m=dv?T.menzil+14:T.tut;v=yakin({x:u.sx,y:u.sy},D,m)||yakin(u,D,T.menzil+4);}u.hedef=v;if(v)v.sar=(v.sar||0)+1;}
 if(v){const d=uzak(u,v);if(d<=T.menzil){if(u.cd<=0)darbe(u,v);u.kos=Math.max(0,u.kos-dt);}else{yuru(u,v.x,v.y,T.hiz*(u.rol==='s'&&d>70?1.15:1),dt);u.kos+=dt;}return;}
 u.kos=0;if(uzak(u,{x:u.sx,y:u.sy})>8)yuru(u,u.sx,u.sy,T.hiz*.8,dt);else if(dv){u.fx=u.yx;u.fy=u.yy;}}
function dusmanAdim(u,dt){const T=u.T;
 if(u.kac){yuru(u,u.x,24,T.hiz*1.5,dt);u.kacT=(u.kacT||0)+dt;if(u.y<60||u.kacT>9){/* ağaca takılan kaçak savaşı kilitlemesin */u.can=0;u.ol=1;istat.kirilan++;}return;}
 if(u.boz>0)return kacis(u,dt);if(AYAR.akil)return AKIL.birim(u,dt);
 if(u.bek>0){u.bek-=dt;if(!yakin(u,B,150))return;u.bek=0;}
 if(u.rol==='o'){const c=yakin(u,B,T.menzil);if(c){if(u.cd<=0)darbe(u,c);return;}const v=yakin(u,B,T.okm-20);if(v&&(u.ok==null||u.ok>0)){if(u.okcd<=0){okAt(u,v);u.ok=(u.ok==null?22:u.ok)-1;}return;}const y=yakin(u,B,9999);if(y)yuru(u,y.x,y.y,T.hiz*.85,dt);return;}
 let v=u.hedef;u.ara=(u.ara||0)-dt;if(!v||v.can<=0||u.ara<=0){u.ara=.5+R()*.5;v=yakin(u,B,9999,u.rol==='s'?'o':null);u.hedef=v;if(v)v.sar=(v.sar||0)+1;}
 if(!v)return;const d=uzak(u,v);if(d<=T.menzil){if(u.cd<=0)darbe(u,v);u.kos=0;}else{yuru(u,v.x,v.y,T.hiz*(d>280?.78:1),dt);if(d<260)u.kos+=dt;}}
let yolHak=6;const ADIM=1/30;
const KQ=30,KW=52,KH=48,KI=[];for(let i=0;i<KW*KH;i++)KI.push([]);
function itis(){for(let i=0;i<KI.length;i++)if(KI[i].length)KI[i].length=0;for(const L of [B,D])for(const u of L)if(u.can>0){u.at=u.rol==='s'||u.rol==='k';u.sab=u.dv&&!u.yur?.25:1;const q=u.kq=cl(u.y/KQ|0,0,KH-1)*KW+cl(u.x/KQ|0,0,KW-1);KI[q].push(u);}
 const cift=(a,b)=>{const m=a.at||b.at?28:a.dost===b.dost?19:22,dx=b.x-a.x,dy=b.y-a.y,q=dx*dx+dy*dy;if(q>=m*m)return;const d=Math.sqrt(q),k=Math.min(1.6,(m-d)*.25),nx=d?dx/d:R()-.5,ny=d?dy/d:R()-.5,ka=k*a.sab,kb=k*b.sab;if(!engel(a.x-nx*ka,a.y-ny*ka)){a.x-=nx*ka;a.y-=ny*ka;}if(!engel(b.x+nx*kb,b.y+ny*kb)){b.x+=nx*kb;b.y+=ny*kb;}};
 for(let y=0;y<KH;y++)for(let x=0;x<KW;x++){const K=KI[y*KW+x],n=K.length;if(!n)continue;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)cift(K[i],K[j]);
  for(let k=0;k<4;k++){const X=x+(k===0?1:k-2),Q=k===0?y:y+1;if(X<0||X>=KW||Q>=KH)continue;const M=KI[Q*KW+X];if(M.length)for(let i=0;i<n;i++)for(let j=0;j<M.length;j++)cift(K[i],M[j]);}}}
/* telefon kalabalığı taşıyamazsa sonraki savaşlarda sahaya daha az figür çıkar (bir figür daha çok asker olur) */
let hz=0,hn=0;function olc(ms){hz+=ms;if(++hn<240)return;const o=hz/hn;hz=hn=0;if(o>15&&KADEME<2&&B.length+D.length>150){KADEME++;try{localStorage.setItem('tlh_sv_kademe',KADEME);}catch(e){}}}
function adim(dt){sure+=dt;if(destek&&!bitisT&&(destek.kalan-=dt)<=0)destekGeldi();if(YDK.length&&!asker_var())yedekSur();yolHak=Math.min(14,6+(B.length+D.length>>6));izgara();gizT-=dt;if(gizT<=0){gizT=.35;gizTara();siperTara();}if(AYAR.akil&&D.length&&B.length)AKIL.adim(B,D,dt);for(const u of B){u.ex=u.x;u.ey=u.y;}for(const u of D){u.ex=u.x;u.ey=u.y;}const l=B.find(u=>u.rol==='k');
 for(const u of B)u.sar=0;for(const u of D)u.sar=0;for(const u of B)if(u.hedef)u.hedef.sar=(u.hedef.sar||0)+1;for(const u of D)if(u.hedef)u.hedef.sar=(u.hedef.sar||0)+1;
 for(const u of B){u.lider=l&&uzak(u,l)<(bilir('sancak')?340:230);}
 for(const L of [B,D])for(const u of L){if(u.can<=0)continue;u.cd-=dt;u.okcd-=dt;u.tfc-=dt;if(u.sur>0)u.sur-=dt;else u.surS=0;if(u.mor<100)u.mor+=dt*(u.lider?2.6:1.3)*(u.vur>0?.4:1);if(u.vur>0)u.vur-=dt;if(u.mv>0)u.mv-=dt;if(u.hf>0)u.hf-=dt;(u.dost?dostAdim:dusmanAdim)(u,dt);}
 /* üst üste binmesinler */itis();
 OK=OK.filter(o=>{o.t+=dt;if(o.v&&o.v.can>0){o.x1=o.v.x;o.y1=o.v.y-10;}if(o.t<o.d)return true;if(o.v&&o.v.can>0){hasar(o.v,o.n,{x:o.x0,y:o.y0},true,o.del);FX.push({k:'vur',x:o.v.x,y:o.v.y-18,t:0,d:.3});return false;}const L=o.dost?D:B;let e=null,ed=20;for(const v of L){if(v.can<=0)continue;const d=Math.hypot(v.x-o.x1,v.y-8-o.y1);if(d<ed){ed=d;e=v;}}if(e)hasar(e,o.n,{x:o.x0,y:o.y0},true,o.del);else OLU.push({ok:1,x:o.x1,y:o.y1+8,t:0,a:Math.atan2(o.y1-o.y0,o.x1-o.x0)});return false;});
 B=B.filter(u=>u.can>0);D=D.filter(u=>u.can>0);if(OLU.length>260)OLU.splice(0,OLU.length-260);
 const ky=D.filter(u=>!u.kac&&!(u.boz>0)).length;if(!tek()&&D.length&&ky<=Math.max(1,istat.dalgaIlk*.16)&&!D.every(u=>u.kac)&&!bitisT){D.forEach(u=>u.kac=1);yazi('Düşman kaçıyor!');}
 if(!bitisT&&(!D.length||!asker_var()&&!YDK.length))bitisT=1.3;if(bitisT){bitisT-=dt;if(bitisT<=0){bitisT=0;dalgaBitti();}}}
/* tek: ordun yokken çeteye tek başına girilen savaş (oyun_101_denge); savaşı karakterin kendisi yürütür, kimse kaçmaz */
const tek=()=>!!(acikSv&&acikSv.tek100),asker_var=()=>B.some(u=>u.rol!=='k'||tek());
function dalgaBitti(){if(!asker_var())return son(false);if(!D.length&&dalga>=dalgaN)return son(true);faz='ara';sec=null;OK=[];kayipIsle();ses('kalabalik_zafer',.5);panel();arayuz();}
function sonraki(yeniden){dalga++;OLU=OLU.filter(o=>o.ok);B.forEach(u=>{u.mor=100;u.boz=0;u.can=Math.min(u.can0,u.can+u.can0*.35);u.hedef=null;u.kos=0;u.yol=null;u.rota=null;});dusmanKur();panelKapat();
 if(yeniden){faz='konus';for(const r in EMIR)EMIR[r].mod='tut';{const d=dzn;onerilen();if(d)duzenKur(d);}sec=['p','o','s','k'].find(r=>grup(r).length)||null;kamera0();ipucu();}else{B.forEach(u=>{u.mod='tut';u.ger=0;const p=serbest(u.x,Math.max(u.y,H.h*H.cz));u.sx=p.x;u.sy=p.y;u.yur=1;});basla();}arayuz();}
function basla(){if(!B.length)return;faz='canli';sec=null;bol=null;yar=null;dur=false;bitisT=0;ses('boru',.7);setTimeout(()=>ses('kalabalik_hucum',.45),500);yazi(dalgaN>1?dalga+'. dalga':'Savaş başladı',1);arayuz();ipucu();}
function son(z){faz='son';sec=null;ses(z?'kalabalik_zafer':'yenilgi',.6);yazi(z?'Zafer!':tek()?'Yere serildin':'Ordun dağıldı',1);arayuz();const a=AYAR;setTimeout(()=>{if(AYAR===a&&!kapali)savasSonu(z);},1700);}
function hucum(r){const g=emG(r);g.forEach(u=>{u.mod='hucum';u.dv=false;u.ger=0;u.yur=0;u.rota=null;u.hedef=null;u.ara=0;if(u.giz){u.giz=0;u.sur=9;}});(r==='all'?['p','o','s','k']:[r]).forEach(k=>{EMIR[k].L=[];EMIR[k].hl=[[],[]];});ses('kalabalik_hucum',.5);yazi((r==='all'?'Bütün ordu':(yar==null?'':yar?'Sağ ':'Sol ')+TIP[r].ad.replace(/^./,c=>yar==null?c:c.toLocaleLowerCase('tr')))+' hücuma kalktı');arayuz();}
/* çarpışmadan sıyrıl: olduğu dizilişle geriye çekilir, durunca döner. Duvar emri varsa duvarı yeniden kurar */
function geriCek(r){const g=emG(r);if(!g.length)return;const o=dusOrt();let x=0,y=0;g.forEach(u=>{x+=u.x/g.length;y+=u.y/g.length;});let ax=x-o.x,ay=y-o.y;const L=Math.hypot(ax,ay)||1;ax/=L;ay=Math.max(.55,ay/L);const m=r==='s'?330:215;
 g.forEach(u=>{const p=serbest(cl(u.x+ax*m*.6,30,H.w-30),Math.min(H.h-36,u.y+ay*m));u.sx=p.x;u.sy=p.y;u.mod='tut';u.yur=1;u.ger=1;u.tak=0;u.rota=null;u.yol=null;u.hedef=null;u.kos=0;u.giz=0;});(r==='all'?['p','o','s','k']:[r]).forEach(k=>{EMIR[k].L=[];});ses('boru',.6);yazi('Geri çekiliyorsunuz');arayuz();}
function bekle(r){emG(r).forEach(u=>{u.mod='tut';u.sx=u.x;u.sy=u.y;u.yur=0;u.ger=0;u.rota=null;u.hedef=null;});arayuz();}
function duvarDegis(){const E=EMIR.p,g=sec==='p'?emG('p'):grup('p');if(!g.length)return;const v=!g.some(u=>u.dv);E.duvar=v;if(!v){g.forEach(u=>u.dv=false);return arayuz();}
 const kn=faz==='konus',yk=g.length<grup('p').length?g[0].kl:-1;let L=kn?(yk>=0?E.hl[yk]:E.L):[];if(!L.length){const x=g.reduce((a,u)=>a+u.x,0)/g.length,y=g.reduce((a,u)=>a+u.y,0)/g.length,w=Math.max(60,g.length*DUVAR.ara/6),o=dusOrt(),d=Math.hypot(o.x-x,o.y-y)||1,nx=-(o.y-y)/d,ny=(o.x-x)/d;/* yüzü düşmana döner */L=[[{x:x-nx*w,y:y-ny*w},{x:x+nx*w,y:y+ny*w}]];}
 yazi('Kalkan duvarı kuruluyor');ses('kalkan',.5);yerlestir('p',kn,L,g);arayuz();}
/* ikiye böl: soldakiler bir kol, sağdakiler öteki kol olur; her kola ayrı emir verilir */
function bolDegis(){if(!sec||sec==='k'||sec==='all')return;if(BOL[sec]){BOL[sec]=0;yar=null;grup(sec).forEach(u=>u.kl=0);yazi('Birlik yeniden bir arada');}
 else{const g=grup(sec).sort((a,b)=>a.x-b.x);if(g.length<2)return;g.forEach((u,i)=>u.kl=i<g.length/2?0:1);BOL[sec]=1;yar=0;yazi('Sol yarı seçili. Karta dokun, sağ yarıya geç');}EMIR[sec].hl=[[],[]];arayuz();}
/* ================= YEDEK KUVVET VE DESTEK =================
   Yedek: dizilirken ordunun dörtte biri saha dışında bekler; bir kez, dinç ve %35 daha güçlü girer.
   Destek: 100 ve üstü düşmanda vassallar çağrılır, uzaklıklarına göre savaş içinde yetişir ve orduda kalır (oyun_12'nin vassal kuralları). */
let YDK=[],destek=null,OKB=null,nisP=null;/* OKB: karakterin yayı (oyun_62) */
const yedekVar=()=>AYAR.taktik>=50||bilir('ikihat')||!!(acikSv&&(acikSv.kus||acikSv.ic41));/* kuşatma savaşlarında yedek herkese açık */
function yedekAyir(){if(faz!=='konus'||acikSv&&acikSv.yedek)return;if(YDK.length){B.push(...YDK);YDK=[];}else{for(const r of ['p','o','s']){const g=grup(r),n=Math.floor(g.length/4);for(const u of g.slice(g.length-n))YDK.push(u);}B=B.filter(u=>!YDK.includes(u));}
 if(dzn)duzenKur(dzn);else for(const r of ['p','o','s'])yerlestir(r,true);sb=-1;if(AYAR.akil)AKIL.kur(B,D,H);arayuz();}
/* yeni gelenler kenardan girer, kendi birliğinin yanına yürür ve onun emrine uyar */
function sahayaGir(L,x,y){const en=Math.min(14,Math.ceil(Math.sqrt(L.length*2)));L.forEach((u,i)=>{const p=serbest(x+(i%en-(en-1)/2)*30,y-(i/en|0)*28);u.x=u.ex=p.x;u.y=u.ey=p.y;u.yol=null;u.rota=null;u.hedef=null;u.ay=0;u.tak=0;});
 for(const r of ['p','o','s']){const g=L.filter(u=>u.rol===r);if(!g.length)continue;const e=grup(r),o=e.length?e:B.length?B:g,ox=o.reduce((a,u)=>a+u.x,0)/o.length,oy=o.reduce((a,u)=>a+u.y,0)/o.length,k=Math.min(16,g.length);
  g.forEach((u,i)=>{const p=serbest(ox+(i%k-(k-1)/2)*TIP[r].ara,Math.min(H.h-30,oy+58+(i/k|0)*28));u.sx=p.x;u.sy=p.y;u.yur=EMIR[r].mod==='hucum'?0:1;});}
 B.push(...L);sb=-1;}
function yedekSur(){if(!YDK.length)return;const L=YDK;YDK=[];const k=Math.sqrt(1.35);L.forEach(u=>{u.can*=k;u.can0*=k;u.guc*=k;});sahayaGir(L,H.w/2,H.h-34);if(acikSv)acikSv.yedek=true;S.asker.moral=cl(S.asker.moral+10,0,100);ses('boru',.7);yazi('Yedek kuvvet sahada!');arayuz();}
const vasAsker=c=>((CITY_EK[c]&&CITY_EK[c].b)||1)*40+15;
function vasGelir(){try{const sv=acikSv,f=S.sf143;if(!sv||sv.ogr||sv.destek144||AYAR.gerD0<100||!f||!mulkler().length)return [];return Object.keys(f.vas||{}).filter(c=>f.vas[c]&&!(f.kont&&f.kont[c])&&f.vas[c].sad>=15);}catch(e){return [];}}
function destekCagir(){const L=vasGelir();if(destek||!L.length)return;let g=6;for(const c of L)try{g=Math.max(g,yolBilgi(c).g+2);}catch(e){}destek={L,kalan:cl(g,6,16)*2.5};ses('boru',.6);yazi('Vassallara haber gitti');arayuz();}
function destekGeldi(){const f=S.sf143;f.kont=f.kont||{};const ad=[],L=[];let top=0,gp=0,np=0;for(const t in S.ordu)if(ASKERLER[t]&&ASKERLER[t].sinif==='piyade'){np+=S.ordu[t];gp+=S.ordu[t]*ASKERLER[t].guc;}
 /* gelenler acemi ve azaptır: seninkiler yeniçeriyse onlar kadar güçlü değildir */const zayif=np?Math.sqrt(cl((.6*ASKERLER.acemi.guc+.4*ASKERLER.azap.guc)/(gp/np),.4,1)):1;for(const c of destek.L){const v=f.vas[c];if(!v||f.kont[c])continue;const n=vasAsker(c),p=Math.round(n*.6);askerEkle('acemi',p);askerEkle('azap',n-p);f.kont[c]={n,gun:S.gun};v.sad=cl(v.sad-5,0,100);top+=n;ad.push(CITY_EK[c].lord);
  const m=Math.max(1,Math.round(n/AYAR.per));AYAR.ger.p+=n;AYAR.nB.p+=m;for(let i=0;i<m;i++){const u=asker('p',true,H.w/2,H.h-40);u.can*=zayif;u.can0*=zayif;u.guc*=zayif;L.push(u);}}
 destek=null;acikSv.destek144=true;if(!top)return arayuz();AYAR.topB+=top;S.asker.moral=cl(S.asker.moral+4*ad.length,0,100);sahayaGir(L,R()<.5?230:H.w-230,H.h-34);acikSv.kayit.push(`⚑ Destek geldi: ${ad.join(', ')} · ${top} taze asker.`);ses('at',.6);ses('kalabalik_hucum',.5);yazi((ad.length>1?ad.length+' vassal':ad[0])+' '+top+' askerle geldi!');arayuz();}

const AKIL=DusmanAkli({kt:bilir,uzak,yakin,yuru,serbest,darbe,okAt,tufekAt,okHedef,korunur,okMenzil,yazi,cl,say:k=>SAY[k]++,bilgi:()=>({med:MED[AYAR.dmed],dalga,pusu:pusuYeri()})});

/* ================= SES ================= */
const sonSes={};
function ses(k,v,ara){if(window.__sessiz||!window.SFX)return;const t=performance.now();if(sonSes[k]&&t-sonSes[k]<(ara||.3)*1000)return;sonSes[k]=t;const X=window.SFX;try{
 if(k==='kilic')X.kilic&&X.kilic(.45);else if(k==='ok')X.ok&&X.ok();else if(k==='boru')X.boru&&X.boru(1);else if(k==='tufek')X.tufek&&X.tufek();else if(k==='kalkan')X.kalkan&&X.kalkan();else if(k==='at')(X.at||X.boru)(1);else if(k==='kalabalik_hucum')X.kalabalik&&X.kalabalik('hucum');/* zafer ve yenilgi sesini savasBitir çalar */}catch(e){}}

/* ================= ÇİZİM ================= */
const c=$('alan'),mk=$('kucuk'),mg=mk.getContext('2d'),Z=window.Cizici(c);if(!Z)return;
const SP=new Image();if(window.__tvIMG&&window.__tvIMG.b)SP.src=window.__tvIMG.b;const ZM={};let ZR=null;
function zeminYukle(){const k=AK;if(!ZM[k]&&HARITALAR[k].ur){for(const i in ZM)if(i[0]==='u'){delete ZM[i];Z.sil('z'+i);}ZM[k]=__su41.zemin(k);}if(!ZM[k]){ZM[k]=new Image();ZM[k].src=HARITALAR[k].res||'kart/savas/hrt_'+k+'.webp';}ZR=ZM[k];kucukZ=null;/* kale içi harita dikeydir: küçük harita da dikey olur */const ic=!!HARITALAR[k].res;if(ic!==mkIc){mkIc=ic;mk.width=ic?126:mk0[0];mk.height=ic?224:mk0[1];mk.style.width=ic?'74px':'';mk.style.height=ic?'131px':'';$('fps').style.marginTop=ic?'32px':'';}}
let mkIc=false;const mk0=[mk.width,mk.height];
let ATL=null,kucukZ=null;const hazir=i=>i&&i.complete&&i.naturalWidth;
const SH={d_p:0,d_o:1,d_s:2,d_k:3,e_p:4,e_o:5,e_s:6,h_p:7,r_p:8,f_p:9,v_o:10,fx:11};
const SOL={};/* sola bakan sayfalar: kaynağı Osmanlı süvarisi olanlar */
/* her savaşta iki tarafın kıyafeti hazırlanır: medeniyetin sayfası alınır, kumaşı kendi rengine boyanır */
const KAY={d_p:0,d_o:1,d_s:2,e_p:4,e_o:5,e_s:6,r_p:8,f_p:9,v_o:10};let atlK='';
function atlasSifirla(){const k=[AYAR.gk.p,AYAR.gk.o,AYAR.gk.s,AYAR.dmed].join();if(k!==atlK){atlK=k;ATL=null;Z.sil('b');}}
function birlikAtlasi(){const c=document.createElement('canvas');c.width=2048;c.height=1536;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(SP,0,0);
 [[0,['d_p','d_o','d_s']],[4,['e_p','e_o','e_s']]].forEach(([yr,ad],t)=>{['p','o','s'].forEach((rl,i)=>{const m=t?AYAR.dmed:AYAR.gk[rl],M=MED[m]||MED.yok,s=M.src[i],h=t&&AYAR.gk[rl]===m?'#8e2430':t?M.renk||'#8e2430':M.renk||'#2b62ad',hc=rgb(h);const n=KAY[s],a=(yr+i)%4*512,b=((yr+i)/4|0)*512;g.clearRect(a,b,512,512);g.drawImage(SP,n%4*512,(n/4|0)*512,512,512,a,b,512,512);SOL[ad[i]]=s==='d_s';
   if(m==='osm'&&!t||m==='hay')return;const I=g.getImageData(a,b,512,512),v=I.data,mavi=s[0]==='d';for(let q=0;q<v.length;q+=4){if(v[q+3]<20)continue;const r=v[q],y=v[q+1],l=v[q+2],mx=Math.max(r,y,l),mn=Math.min(r,y,l);if(mx-mn<34)continue;const kumas=mavi?l>r*1.18&&l>=y*1.02:r>y*1.75&&r>l*1.45&&y<118;if(!kumas)continue;const p=mx/255*1.28;v[q]=Math.min(255,hc[0]*255*p*1.15);v[q+1]=Math.min(255,hc[1]*255*p*1.15);v[q+2]=Math.min(255,hc[2]*255*p*1.15);}g.putImageData(I,a,b);});});
 c.toBlob(b=>{if(b)KOK.style.setProperty('--b','url('+URL.createObjectURL(b)+')');},'image/png');return Z.atlasHazirla(c);}/* bu sayfalar sağa bakar; ötekiler sola ya da öne */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),RK={};for(const k in RENK)RK[k]=rgb(RENK[k]);const KOYU=[.04,.055,.12],BEYAZ=[1,1,1];
function kareCiz(ad,r,k,x,y,b,flip,a,f){const n=SH[ad],sx=n%4*512+k*128,sy=(n/4|0)*512+r*128,w=flip?-b:b;Z.kutu(x-w/2,y-b*.88,w,b,sx+.5,sy+.5,127,127,1,1,1,a==null?1:a,f||0);}
function askerCiz(u,t,x,y,sc){if(u.giz&&!u.dost&&!bilir('iz'))return;const b=u.T.boy,atli=u.rol==='s'||u.rol==='k'||u.T.atli;let r=0,k=Math.floor(t*2+u.ph)%4;
 if(u.vur>0){r=2;k=cl(Math.floor((1-u.vur/.45)*4),0,3);}else if(u.mv>0){r=1;k=Math.floor(t*(atli?9:7)+u.ph)%4;}
 if(u.ad==='d_k'&&r===2)r=1;
 Z.golge(x,y,b*(atli?.29:.21),b*.085,.3);Z.halka(x,y,b*(atli?.3:.23),b*.1,u.dost?[.3,.66,1]:[1,.3,.2],.75);
 if(u.dost&&sc&&(sc==='all'||sc===u.rol)&&(yar==null||sc!==sec||u.kl===yar))Z.halka(x,y,b*(atli?.38:.31),b*.15,RK[u.rol],1);
 const sag=u.yon>0,flip=(atli||u.vur>0)&&(SOL[u.ad]?sag:!sag);
 kareCiz(u.ad,r,k,x,y,b,flip,u.giz?.42:1,u.hf>0?.4:0);
 if(u.T.mizrak){/* uzun mızrak: dururken ileri uzanır, yürürken dik */const ile=u.vur>0||!u.yur&&!(u.mv>0),fx=ile?u.fx*46:u.yon*5,fy=ile?u.fy*34-8:-52,x0=x-(ile?fx*.35:0),y0=y-(ile?20:4);Z.cubuk(x0,y0,x+fx,y0+fy,2.6,[.42,.27,.13],1);Z.cubuk(x+fx*.86,y0+fy*.86,x+fx,y0+fy,3.6,[.86,.9,.95],1);}
 if(u.T.yar&&u.boz<=0){const s=u.yon;Z.cubuk(x-s*6,y-30,x+s*46,y-(u.kos>1?30:66),2.8,[.72,.2,.2],1);}
 if(u.dv&&!u.boz)kareCiz('fx',3,0,x+1,y-(u.yur?9:1),b*(u.yur?.5:.62));
 if(u.boz>0||u.kac){Z.cubuk(x+9,y-b*.55,x+9,y-b*1.02,2,[.3,.2,.1],1);Z.dolu(x+9,y-b*1.02,13,9,1,1,1,.95);}/* beyaz bayrak: bozuldu */
 else if(u.dag>0)Z.nokta(x,y-b*.95,4,4,[1,.62,.15],1);/* turuncu nokta: hattından koptu */
 if(u.can<u.can0*.98&&faz!=='son'){const w=atli?30:22,f=cl(u.can/u.can0,0,1),Y=y-b*(atli?.86:.8);Z.dolu(x-w/2-1,Y-1,w+2,5,.05,.055,.09,.75);if(u.dost)Z.dolu(x-w/2,Y,w*f,3,.37,.7,1,1);else Z.dolu(x-w/2,Y,w*f,3,1,.42,.3,1);}}
/* kesikli ya da düz çizgi; gölgesi altında */
function cizgi(P,renk,kesik,kal,ok){if(P.length<2)return;for(let tur=0;tur<2;tur++){const K=tur?kal:kal+3,C=tur?renk:KOYU,a=tur?1:.45;let kl=0;
  for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],L=uzak(A,B);if(!L)continue;if(!kesik){Z.cubuk(A.x,A.y,B.x,B.y,K,C,a);if(i>1)Z.nokta(A.x,A.y,K*.5,K*.5,C,a);continue;}
   let d=0;while(d<L){const m=kl%19,dl=Math.min(L-d,(m<10?10:19)-m+.01);if(m<10){const p=d/L,q=(d+dl)/L;Z.cubuk(A.x+(B.x-A.x)*p,A.y+(B.y-A.y)*p,A.x+(B.x-A.x)*q,A.y+(B.y-A.y)*q,K,C,a);}d+=dl;kl+=dl;}}}
 if(ok){const b=P[P.length-1];let a=P[0];for(let i=P.length-2;i>=0;i--)if(uzak(P[i],b)>22){a=P[i];break;}const w=Math.atan2(b.y-a.y,b.x-a.x);Z.okucu(b.x+Math.cos(w)*6,b.y+Math.sin(w)*6,w,18,KOYU,.6);Z.okucu(b.x+Math.cos(w)*6,b.y+Math.sin(w)*6,w,15,renk,1);}}
/* telefon yetişemezse yalnız çözünürlük biraz düşer, hız düşmez */
const KAL=[2,1.6,1.3,1.1];let kal=0,kilit=false;
function boyut(){DPR=Math.min(KAL[kal],window.devicePixelRatio||1);W=c.clientWidth||360;Y=c.clientHeight||640;c.width=Math.round(W*DPR);c.height=Math.round(Y*DPR);altPay=$('alt').offsetHeight;ustPay=$('ust').offsetHeight;kamSinir();}
const zMin=()=>Math.max(W/H.w,.3);
function kamSinir(){if(!H)return;cam.z=cl(cam.z,zMin(),2);const w=W/cam.z,h=Y/cam.z,a=altPay/cam.z,u=ustPay/cam.z;cam.x=w>H.w?(H.w-w)/2:cl(cam.x,0,H.w-w);cam.y=h-a-u>H.h?(H.h-h+a-u)/2:cl(cam.y,-u,H.h-h+a);}
function kamera0(){boyut();cam.z=cl(W/720,.5,1.05);const h=Y/cam.z,b=EMIR.p.L[0],x=b?(b[0].x+b[b.length-1].x)/2:H.w/2;cam.x=x-W/cam.z/2;cam.y=H.h*.8-(Y-altPay)/cam.z;kamSinir();}
const dunyaya=(X,Z)=>({x:X/cam.z+cam.x,y:Z/cam.z+cam.y});
const SIRA=[];
function ciz1(t,ar){if(!ATL&&hazir(SP))ATL=birlikAtlasi();if(ATL&&!Z.var('b'))Z.yukle('b',ATL);const zk='z'+AK;if(hazir(ZR)&&!Z.var(zk))Z.yukle(zk,ZR);
 Z.bas(cam.z,cam.x,cam.y,W,Y);if(Z.sec(zk))Z.kutu(0,0,H.w,H.h,AYNA?ZR.naturalWidth:0,0,AYNA?-ZR.naturalWidth:ZR.naturalWidth,ZR.naturalHeight,1,1,1,1);if(!Z.sec('b'))return Z.bitir();
 const x0=cam.x-50,x1=cam.x+W/cam.z+50,y0=cam.y-10,y1=cam.y+Y/cam.z+90,gor=(x,y)=>x>x0&&x<x1&&y>y0&&y<y1;
 if(faz==='konus'){const y=H.h*H.cz;Z.dolu(0,0,H.w,y,.6,.1,.08,.1);for(let x=Math.max(0,Math.floor(x0/28)*28);x<Math.min(H.w,x1);x+=28)Z.dolu(x,y-1.5,16,3,1,.96,.84,.8);}
 if(ciz&&ciz.P.length>1)for(let y=0;y<G.length;y++){if(y*20<y0-20||y*20>y1)continue;const s=G[y];for(let x=0;x<s.length;x++)if(s[x]==='#'){let e=x;while(s[e+1]==='#')e++;Z.dolu(x*20,y*20,(e-x+1)*20,20,.75,.16,.12,.22);x=e;}}
 for(const o of OLU){if(!gor(o.x,o.y))continue;if(o.ok){Z.cubuk(o.x,o.y,o.x-Math.cos(o.a)*9,o.y-14,2.4,[.29,.19,.08],.8);continue;}
  const b=o.boy||TIP[o.rol].boy,f=Math.min(3,o.t*6|0);if(o.ad==='d_k'){const w=Math.min(1,o.t*2)*1.4,C=Math.cos(w)*b/2,S=Math.sin(w)*b/2,y=o.y-b*.2;Z.dort(o.x-C+S,y-S-C,o.x+C+S,y+S-C,o.x+C-S,y+S+C,o.x-C-S,y-S+C,1536,0,128,128,1,1,1,.6,0);}else kareCiz(o.ad,3,f,o.x,o.y+4,b,false,o.t>.6?.5:1);}
 if(faz==='konus')for(const r in EMIR)if(r!=='k')for(const P of EMIR[r].L)cizgi(P,RK[r],true,sec===r?4:2.5);
 let n=0;for(const L of [B,D])for(const u of L){if(u.can<=0)continue;u.X=u.ex==null?u.x:u.ex+(u.x-u.ex)*ar;u.Y=u.ey==null?u.y:u.ey+(u.y-u.ey)*ar;if(gor(u.X,u.Y))SIRA[n++]=u;}SIRA.length=n;SIRA.sort((a,b)=>a.Y-b.Y);const sc=sec||(ciz&&ciz.rol);for(let i=0;i<n;i++)askerCiz(SIRA[i],t,SIRA[i].X,SIRA[i].Y,sc);
 for(const o of OK){const p=Math.min(1,(o.t+(ar-1)*ADIM)/o.d);if(p<0)continue;const q=p-.05,f=p=>o.y0+(o.y1-o.y0)*p-Math.sin(p*Math.PI)*o.h,x=o.x0+(o.x1-o.x0)*p,y=f(p),a=o.x0+(o.x1-o.x0)*q,b=f(q),l=Math.hypot(x-a,y-b)||1,c=(x-a)/l,s=(y-b)/l;Z.cubuk(x-c*20,y-s*20,x,y,3,[.23,.15,.06],1);Z.cubuk(x-c*20,y-s*20,x-c*15,y-s*15,5,o.dost?[.87,.94,1]:[1,.83,.77],1);}
 for(const f of FX){const k=Math.min(3,f.t/f.d*4|0);if(f.k==='toz')kareCiz('fx',1,k,f.x,f.y+8,64);else if(f.k==='duman')kareCiz('fx',1,k,f.x,f.y-f.t*16,34+f.t*20,false,.8*(1-f.t/f.d));else if(f.k==='vur')kareCiz('fx',2,k,f.x,f.y+16,30);else kareCiz('fx',2,k,f.x,f.y+20,38);}
 if(OKB){const u=B.find(b=>b.rol==='k'&&b.can>0),X=window.__ok62;if(u&&u.X!=null){if(OKB.nis&&faz==='canli')X.menzil(Z,u.X,u.Y,OKB.men,t);if(u.yayT>0||OKB.nis)X.yayCiz(Z,u.X+(u.yon>0?8:-8),u.Y-50,u.yayT>0?u.yayA:u.yon>0?-.15:Math.PI+.15,OKB.kun,!(u.yayT>0)&&u.okcd<=0);if(u.okcd>0&&u.dolT&&faz==='canli')X.dolum(Z,u.X,u.Y-98,1-u.okcd/u.dolT);}}
 if(ciz&&ciz.P.length>1){cizgi(ciz.P,RK[ciz.rol],false,5,ciz.tur==='yol');if(ciz.tur==='hat'&&ciz.rol!=='k'&&ciz.rol!=='all'){const n=(ciz.g||emG(ciz.rol)).length,q=sade(ciz.P);for(const p of yay([q],Math.ceil(n),ciz.rol==='p'&&duzMu(q)?DUVAR.ara:TIP[ciz.rol].ara))Z.nokta(p.x,p.y,9,5,RK[ciz.rol],.55);}}
 Z.bitir();}
function kucukCiz(){const w=mk.width,h=mk.height,k=w/H.w;if(!kucukZ&&hazir(ZR)){kucukZ=document.createElement('canvas');kucukZ.width=w;kucukZ.height=h;const q=kucukZ.getContext('2d');if(AYNA){q.translate(w,0);q.scale(-1,1);}q.drawImage(ZR,0,0,w,h);q.fillStyle='rgba(10,20,45,.25)';q.fillRect(0,0,w,h);}if(kucukZ)mg.drawImage(kucukZ,0,0);
 for(const [L,r] of [[D,'#ff4a30'],[B,'#4db4ff']]){mg.fillStyle=r;for(const u of L)if(u.dost||!u.giz)mg.fillRect(u.x*k-2,u.y*k-2,u.rol==='k'?6:4,u.rol==='k'?6:4);}
 mg.strokeStyle='#fff';mg.lineWidth=2;const vy=cam.y+ustPay/cam.z,vh=(Y-ustPay-altPay)/cam.z;mg.strokeRect(cl(cam.x*k,1,w),cl(vy*k,1,h),Math.min(w-2,W/cam.z*k),Math.min(h-2,vh*k));}

/* ================= DOKUNMA ================= */
let ciz=null;const PT=new Map();const dokunulan=q=>{let e=null,m=34/Math.min(1,cam.z);for(const u of B){const d=Math.hypot(u.x-q.x,u.y-18-q.y);if(d<m){m=d;e=u;}}return e;};let kay=null;
function yer(e){const r=c.getBoundingClientRect();return {X:e.clientX-r.left,Y:e.clientY-r.top};}
c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(x){}const p=yer(e);PT.set(e.pointerId,p);
 if(PT.size===2){ciz=null;const [a,b]=[...PT.values()];kay={z:cam.z,d:Math.hypot(a.X-b.X,a.Y-b.Y)||1,m:dunyaya((a.X+b.X)/2,(a.Y+b.Y)/2)};return;}if(PT.size>2)return;
 kay=null;const q=dunyaya(p.X,p.Y);if(faz!=='konus'&&faz!=='canli')return;
 if(OKB&&OKB.nis&&faz==='canli'){nisP={id:e.pointerId,X:p.X,Y:p.Y};const u=yakin({x:q.x,y:q.y+18},B,34/Math.min(1,cam.z));if(u&&u.rol==='k')ciz={rol:'k',tur:'yol',P:[q],id:e.pointerId,X:p.X,Y:p.Y};return;}
 if(sec)ciz={rol:sec,tur:'hat',P:[q],id:e.pointerId,X:p.X,Y:p.Y};
 else{const u=dokunulan(q);if(u)ciz={rol:u.rol,g:BOL[u.rol]?grup(u.rol).filter(v=>v.kl===u.kl):null,kl:u.kl,tur:faz==='canli'?'yol':'hat',P:[q],id:e.pointerId,X:p.X,Y:p.Y};}});
c.addEventListener('pointermove',e=>{const o=PT.get(e.pointerId);if(!o)return;const p=yer(e);
 if(PT.size===2&&kay){PT.set(e.pointerId,p);const [a,b]=[...PT.values()];cam.z=cl(kay.z*Math.hypot(a.X-b.X,a.Y-b.Y)/kay.d,zMin(),2);cam.x=kay.m.x-(a.X+b.X)/2/cam.z;cam.y=kay.m.y-(a.Y+b.Y)/2/cam.z;kamSinir();return;}
 if(ciz&&ciz.id===e.pointerId){ciz.X=p.X;ciz.Y=p.Y;const q=dunyaya(p.X,p.Y),s=ciz.P[ciz.P.length-1];q.x=cl(q.x,14,H.w-14);q.y=cl(q.y,24,H.h-12);if(uzak(q,s)>4)ciz.P.push(q);}
 else if(PT.size===1){cam.x-=(p.X-o.X)/cam.z;cam.y-=(p.Y-o.Y)/cam.z;kamSinir();}PT.set(e.pointerId,p);});
function birak(e){const np=nisP&&nisP.id===e.pointerId?nisP:null,ps=PT.get(e.pointerId);if(np){nisP=null;if(ps&&PT.size===1&&e.type!=='pointercancel'&&Math.hypot(ps.X-np.X,ps.Y-np.Y)<12){PT.delete(e.pointerId);ciz=null;kay=null;return okuAt(dunyaya(ps.X,ps.Y));}}PT.delete(e.pointerId);if(PT.size<2)kay=null;if(ciz&&ciz.id===e.pointerId){const k=ciz;ciz=null;if(e.type!=='pointercancel'){if(k.tur==='yol'&&boyu(k.P)<12){sec=k.rol;yar=BOL[k.rol]?k.kl:null;arayuz();return;}cizimBitti(k);}}}
c.addEventListener('pointerup',birak);c.addEventListener('pointercancel',birak);
c.addEventListener('wheel',e=>{e.preventDefault();const p=yer(e),m=dunyaya(p.X,p.Y);cam.z=cl(cam.z*Math.exp(-e.deltaY*.0015),zMin(),2);cam.x=m.x-p.X/cam.z;cam.y=m.y-p.Y/cam.z;kamSinir();},{passive:false});
function kucukGit(e){const r=mk.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*H.w-W/cam.z/2;cam.y=(e.clientY-r.top)/r.height*H.h-(Y-altPay+ustPay)/cam.z/2;kamSinir();}
mk.addEventListener('pointerdown',e=>{e.preventDefault();mk.setPointerCapture(e.pointerId);kucukGit(e);});mk.addEventListener('pointermove',e=>{if(e.buttons)kucukGit(e);});
/* çizerken parmak kenara gelince harita kayar */
function kenar(dt){if(!ciz||ciz.P.length<3)return;const v=330*dt/cam.z,m=26;let dx=0,dy=0;if(ciz.X<m)dx=-v;if(ciz.X>W-m)dx=v;if(ciz.Y<ustPay+m)dy=-v;if(ciz.Y>Y-altPay-m)dy=v;if(dx||dy){cam.x+=dx;cam.y+=dy;kamSinir();const q=dunyaya(ciz.X,ciz.Y);q.x=cl(q.x,14,H.w-14);q.y=cl(q.y,24,H.h-12);if(uzak(q,ciz.P[ciz.P.length-1])>4)ciz.P.push(q);}}

/* ================= ARAYÜZ ================= */
function yazi(s,buyuk){const y=$('yazi');y.textContent=s;y.className=buyuk?'b':'';void y.offsetWidth;y.classList.add('ac');}
function ipucu(){const i=$('ipucu');let s='';if(faz==='konus')s=dzn&&!sec?KITAP_DUZEN[dzn].y:sec==='k'?'Durmak istediğin yere dokun':sec?'Alt yarıya çizgi çiz, '+(sec==='all'?'ordun':TIP[sec].ad.toLocaleLowerCase('tr'))+' oraya dizilsin':'Tek parmakla haritayı gezdir';
 else if(faz==='canli'&&OKB&&OKB.nis&&!dur)s='Vuracağın düşmana dokun';else if(faz==='canli')s=dur?'Durdu. Emirlerini ver, sonra devam et':sec==='k'?'Gideceğin yere dokun':sec?'Çizgi çiz, '+(sec==='all'?'ordu':TIP[sec].ad.toLocaleLowerCase('tr'))+' oraya geçsin':'Askerin üstünden başlayıp yolunu çiz';i.textContent=s;i.hidden=!s;i.style.marginBottom=OKB&&OKB.nis&&faz==='canli'&&!dur?Math.max(8,Y-altPay-236)+'px':'';/* nişanda yazı yukarı çıkar, karakterin üstünü örtmez */}
const dg=(k,a,s,d)=>`<button data-cse="${k}"${s?' class="'+s+'"':''}${d?' disabled':''}>${a}</button>`;
const kartYazi=(r,k)=>r==='k'?(k?'komutan':'yaralı'):(n=>n>99?n:n+' asker')(gercek(r));
/* asker düştükçe düğmelerdeki sayı yerinde değişir (düğme yeniden kurulmaz, basılan parmak boşa gitmez) */
function kartSay(){const say={};for(const u of B)say[u.rol]=1;$('kart').querySelectorAll('[data-csr]').forEach(b=>{const r=b.dataset.csr;if(!r)return;const e=b.lastElementChild,y=r==='all'?String(gercekTop()):kartYazi(r,say.k);if(e.textContent!==y)e.textContent=y;if(r!=='all'&&!say[r]&&!b.disabled)b.disabled=true;});}
function arayuz(){const say={};for(const u of B)say[u.rol]=(say[u.rol]||0)+1;const oy=faz==='konus'||faz==='canli';$('alt').hidden=!oy;if(oy){
 const kart=[['','Harita','gezdir'],['p'],['o'],['s'],['k'],['all','Hepsi',gercekTop()]];
 $('kart').innerHTML=kart.map(([r,ad,s])=>{const ol=r&&r!=='all'&&!say[r],on=(sec||'')===r;return `<button data-csr="${r}" class="${on?'on':''}" ${ol?'disabled':''} aria-pressed="${on}"><i class="r-${r||'h'}"></i><b>${ad||TIP[r].ad}</b>${BOL[r]?`<em>${on&&yar!=null?(yar?'Sağ yarı':'Sol yarı'):'2 yarı'}</em>`:''}<small>${s!=null?s:kartYazi(r,say.k)}</small></button>`;}).join('');
 const r=sec||'all',dvr=grup('p').some(u=>u.dv),bd=!sec||sec==='k'||sec==='all',bl=dg('bol',BOL[sec]?'Birleştir':'İkiye böl',BOL[sec]?'on':'',bd);let e='';
 if(faz==='konus')e=(acikSv&&acikSv.ogr?dg('oneri','Önerilen'):dg('duzen','Düzen seç',dzn?'on':''))+dg('duvar','Kalkan duvarı',dvr?'on':'',!say.p)+bl+dg('basla','Savaş','ana');
 else e=dg('duvar','Kalkan duvarı',dvr?'on':'',!say.p||(sec&&sec!=='p'&&sec!=='all'))+dg('bekle','Yerinde dur')+bl+dg('geri','Geri çek','gck')+dg('hucum',(r==='all'?'Topyekûn ':'')+'Hücum','ana');
 $('emir').innerHTML=e;$('emir').className=faz;}
 $('dur').hidden=$('hiz').hidden=faz!=='canli';$('dur').textContent=dur?'Devam':'Durdur';$('dur').className=dur?'on':'';$('hiz').textContent=hizX+'x';
 {const y=$('yedek'),kn=faz==='konus',kul=acikSv&&(acikSv.yedek||acikSv.ogr)||AYAR.topB<12;y.hidden=kul||!(kn||faz==='canli'&&YDK.length);y.disabled=!yedekVar();y.className=kn&&YDK.length?'on':'';y.innerHTML=kn?(yedekVar()?(YDK.length?'Yedek: '+yedekSay():'Yedek ayır'):'Yedek<small>taktik 50</small>'):'Yedeği sür';}
 destekYaz();okYaz();
 $('dal').hidden=dalgaN<2;$('dal').textContent='Dalga '+dalga+'/'+dalgaN;$('dad').textContent=AYAR.ad;sayac();ipucu();const a=$('alt').offsetHeight;if(a!==altPay){altPay=a;if(H)kamSinir();}}
/* büyük ordularda bir figür birkaç askerdir: ekranda hep gerçek sayı yazar */
const gercek=r=>{const n=AYAR.nB[r];return n?Math.round(AYAR.ger[r]*(grup(r).length+YDK.reduce((a,u)=>a+(u.rol===r),0))/n):0;},gercekTop=()=>tek()?(B.length?1:0):gercek('p')+gercek('o')+gercek('s'),gercekD=()=>{const n=D.length+kalan;return n?Math.max(1,Math.round(AYAR.gerD*n/AYAR.nD)):0;};
const yedekSay=()=>Math.round(YDK.length*AYAR.per);let dsn=-1;
function destekYaz(){const b=$('destek'),v=faz==='canli'&&(destek||vasGelir().length);b.hidden=!v;if(!v)return;b.disabled=!!destek;dsn=destek?Math.max(1,Math.ceil(destek.kalan)):-1;b.textContent=destek?'Destek '+dsn+' sn':'Destek çağır';}
let sb=-1,sd=-1;function sayac(){if(destek&&Math.ceil(destek.kalan)!==dsn)destekYaz();const b=B.length,d=D.length+kalan;if(b!==sb){sb=b;const n=gercekTop();$('nb').textContent=n;$('cb').style.width=n/Math.max(1,AYAR.topB)*100+'%';kartSay();}if(d!==sd){sd=d;const n=gercekD();$('nd').textContent=n;$('cd').style.width=n/AYAR.gerD*100+'%';}}
function panelKapat(){$('panel').hidden=true;}
function panel(){const p=$('panel');p.hidden=false;p.innerHTML=`<div class="cs_kutu"><h2>${dalga}. dalga kırıldı</h2><dl><div><dt>Kalan askerin</dt><dd>${gercekTop()}</dd></div><div><dt>Kaybın</dt><dd>${AYAR.topB-gercekTop()}</dd></div><div><dt>Düşman kaybı</dt><dd>${AYAR.gerD-gercekD()}</dd></div></dl><p>Düşmanın kalan ${gercekD()} askeri sahaya giriyor. Yaralıların sarıldı.</p><button class="ana" data-cse="yeniden">Yeniden dizil</button><button data-cse="aynen">Olduğun yerde karşıla</button></div>`;}
function cekilSor(){if(faz==='son'||faz==='ara')return;const p=$('panel');p.hidden=false;p.innerHTML=`<div class="cs_kutu"><h2>Geri çekil</h2><p>${tek()?'Kaçarken kesendeki akçenin bir kısmını düşürürsün.':"Savaşı bırakırsan kalan askerinin yaklaşık yüzde 15'i yolda kaybolur, moral düşer."}</p><button class="ana" data-cse="cekilTamam">Çekil</button><button data-cse="kapat">Savaşa dön</button></div>`;}
KOK.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.csd!=null)return dzSec(b.dataset.csd);if(b.dataset.csr!=null){if(OKB)OKB.nis=0;const y=b.dataset.csr||null;if(y&&y===sec&&BOL[y])yar=yar==null?0:yar===0?1:null;else{sec=y;yar=null;}arayuz();return;}
 const k=b.dataset.cse,r=sec||'all';if(!k)return;
 if(k==='basla'||k==='tek'){panelKapat();basla();if(tek())window.__os100.ac();}else if(k==='saf')window.__os100.ac();else if(k==='duel')window.__dn101.cagir();else if(k==='ok'){if(OKB){OKB.nis=OKB.nis?0:1;sec=null;bol=null;arayuz();}}else if(k==='oneri'){onerilen();arayuz();}else if(k==='duzen')dzPanel();else if(k==='duvar')duvarDegis();else if(k==='hucum')hucum(r);else if(k==='bekle')bekle(r);else if(k==='bol')bolDegis();else if(k==='geri')geriCek(r);
 else if(k==='yeniden')sonraki(true);else if(k==='aynen')sonraki(false);else if(k==='cekil')cekilSor();else if(k==='cekilTamam')cekil();else if(k==='kapat')panelKapat();else if(k==='yedek'){if(faz==='konus')yedekAyir();else yedekSur();}else if(k==='destek')destekCagir();
 else if(k==='dur'){dur=!dur;arayuz();}else if(k==='hiz'){hizX=hizX===1?2:1;arayuz();}});

/* ================= DÖNGÜ ================= */
let on=0,kt=0,biriken=0,sirada=0,fn=0,ft=0,yavas=0;const KARE=1000/60;
let calisiyor=false;function dongu(ms){if(kapali){calisiyor=false;return;}requestAnimationFrame(dongu);if(ms<sirada-2)return;/* 90/120 Hz ekranda da 60 */sirada=Math.max(sirada+KARE,ms-KARE);
 const dt=Math.min(.1,(ms-on)/1000||.016);on=ms;fn++;if(ms-ft>=500){const f=ft?fn*1000/(ms-ft):60;ft=ms;fn=0;$('fps').textContent=Math.min(60,Math.round(f))+' FPS';
  if(kilit||SAF||!Z.var('b'))yavas=0;else if(f<54&&!document.hidden){if(++yavas>=3&&kal===KAL.length-1){/* düşük çözünürlük de işe yaramadıysa sınır telefondandır (ör. pil tasarrufu 30'a kilitler): netliği geri ver */if(yavas>=6){if(f>27&&f<33){kal=0;boyut();}kilit=true;}}else if(yavas>=3){do kal++;while(kal<KAL.length-1&&KAL[kal]>=(window.devicePixelRatio||1));yavas=0;boyut();}}else yavas=0;}
 const akar=faz==='canli'&&!dur&&$('panel').hidden;if(akar){biriken=Math.min(biriken+dt*(SAF?SAF_HIZ:hizX)*(ciz&&ciz.P.length>2?.3:1),ADIM*4);while(biriken>=ADIM&&faz==='canli'){const q=performance.now();adim(ADIM);olc(performance.now()-q);biriken-=ADIM;}sayac();if(OKB&&OKB.n!==OKB.yz){OKB.yz=OKB.n;window.__ok62.esit(OKB);okYaz();}}
 if(SAF){if(faz!=='canli')window.__os100.savasBitti();for(const o of OLU)o.t+=dt;FX.length=0;return;}const ar=faz==='canli'?cl(biriken/ADIM,0,1):1;for(const o of OLU)o.t+=dt;if(FX.length)FX=FX.filter(f=>(f.t+=dt)<f.d);kenar(dt);ciz1(ms/1000,ar);if(ms-kt>200){kt=ms;kucukCiz();}}
addEventListener('resize',()=>{if(!kapali)boyut();});

/* ================= OYUNA BAĞLANTI ================= */
const SINIF={piyade:'p',okcu:'o',suvari:'s'};let acikSv=null;
const HAYDUT=/haydut|eşkıya|eskiya|çete|kaçak|korsan|soyguncu|yağmacı|kiralık|adamları/;
function gorunus(ad){const g={p:'e_p',o:'e_o',s:'e_s'};if(HAYDUT.test(ad))g.p='h_p';if(/rus|mosk|kazak|strelets/.test(ad))g.p='r_p';if(/safevi|kızılbaş|acem|şah|iran/.test(ad))g.p='f_p';if(/venedik|ceneviz|ital|frank|frans|alman|macar|habsburg|şövalye|leh|avusturya/.test(ad))g.o='v_o';return g;}
/* arazi + mevsim + yer → harita (seçim savaşa yazılır: oyun kapanıp açılınca değişmez) */
function haritaSec(sv){if(sv.hrt41&&HARITALAR[sv.hrt41])return;
 /* meydan savaşının alanı haritadaki yerinden üretilir (oyun_41_savas_uret); üretilemezse aşağıdaki hazır haritalar */if((!sv.hrt41||sv.ur41)&&window.__su41&&__su41.sec(sv))return;
 /* kuşatmanın 2. aşaması (sv.ic41, oyun_45) kale avlusunda geçer */if(sv.ic41){let a='avr';try{a=window.__kc216f.geo(S.kusatma).ad;}catch(e){}sv.hrt41=HARITALAR['ic_'+a]?'ic_'+a:'ic_avr';sv.ayna41=0;return;}let k=-1;try{k=window.__sa230f.sec(sv);}catch(e){}const A=sv.arazi||'ova';
 sv.hrt41=[0,6,7].includes(k)?'kar':k===1?'col':k===4||k===5?'kopru':A==='tepe'?'tepe':A==='orman'?'orman':A==='gecit'?'gecit':R()<.3?'kopru':'ova';sv.ayna41=R()<.5?1:0;}
/* ordunun gerçek gücü figürlere yansır: birlik cinsi, moral, taktik, erzak */
const E_KUL={ist:'osm',ven:'ven',via:'alm',mos:'mos',saf:'saf',kir:'kir',fra:'fra',leh:'leh',ita:'ita'};
/* birlik türü → medeniyet ve kademe (sekban her yerden toplanır, medeniyeti yoktur) */
function turBilgi(t){const a=ASKERLER[t]||{},m=/^e_([a-z]{3})/.exec(t);return {md:m&&E_KUL[m[1]]||(MED[a.kul]?a.kul:t==='sekban'?'yok':'osm'),el:(a.tier||0)>=3||m?1:0,guc:a.guc||1};}
/* düşmanın medeniyeti: savaşa yazılır, bir daha değişmez */
const kucuk=s=>String(s||'').toLocaleLowerCase('tr');
function dusmanMed(sv,k,hy){if(MED[sv.dmed])return sv.dmed;let m=null;const kl=c=>{const x=c&&CITY_EK[c]&&CITY_EK[c].kul;return MED[x]?x:null;};
 try{if(sv.bl207o&&MED[sv.bl207o.kul])m=sv.bl207o.kul;if(!m&&(sv.kus||sv.ic41)&&S.kusatma)m=kl(S.kusatma.sehir);
  if(!m&&!hy)for(const [x,q] of [['alm',/macar|habsburg|avusturya|alman|imparator/],['mos',/\brus|mosk|kazak|strelets/],['saf',/kızılbaş|acem|safev|\bşah\b|iran/],['kir',/tatar|kırım|nogay/],['ita',/ceneviz|ital|papalık|milano|floransa/],['fra',/frans|frank/],['leh',/\bleh|lehistan|polon/],['ven',/venedik/],['osm',/osmanlı/]])if(q.test(k)){m=x;break;}
  if(!m&&!hy&&typeof KUL_AD!=='undefined')for(const x in KUL_AD)if(MED[x]&&KUL_AD[x]&&k.includes(kucuk(KUL_AD[x]).split(' ')[0])){m=x;break;}
  if(!m&&!hy)for(const c in CITY_EK){const L=kucuk(CITY_EK[c].lord),A=kucuk((CITIES[c]||{}).ad);if(L.length>3&&k.includes(L)||A.length>3&&k.includes(A)){m=kl(c);if(m)break;}}
  if(!m&&hy)m='hay';if(!m)m=kl(S.sehir);}catch(e){}
 return sv.dmed=MED[m]?m:'yok';}
function savasOku(sv){haritaSec(sv);if(!ELLE)DALGA_SINIR=FIGUR=Math.round((SIGAR[sv.hrt41]||HARITALAR[sv.hrt41].sg)*HIZ[KADEME]);const ger={p:0,o:0,s:0},gt={p:0,o:0,s:0};for(const t in S.ordu){const a=ASKERLER[t],r=a&&SINIF[a.sinif];if(!r)continue;ger[r]+=S.ordu[t];gt[r]+=S.ordu[t]*a.guc;}
 const topB=ger.p+ger.o+ger.s,gerD=Math.max(1,Math.round(sv.dusman.sayi)),ham=gt.p+gt.o+gt.s||1,per=Math.max(1,Math.ceil(topB/FIGUR),Math.ceil(gerD/(DALGA_SINIR*4)));
 const nB={};for(const r in ger)nB[r]=ger[r]?Math.max(1,Math.round(ger[r]/per)):0;
 let erz=1;try{erz=(erzakGun()||0)>0?1:.85;}catch(e){}const g=orduGucHam()/ham*(.5+S.asker.moral/200)/.85*(1+(S.beceri.taktik||0)/1000)*erz*(1+Math.min(.15,(S.yoldas||[]).length*4/ham));
 const kad={},gk={},ktp={};for(const r of ['p','o','s']){/* figürler ordudaki gerçek paya göre dağılır; güçlüler ön safta */
  const L=Object.keys(S.ordu).filter(t=>S.ordu[t]>0&&ASKERLER[t]&&SINIF[ASKERLER[t].sinif]===r).map(t=>Object.assign(turBilgi(t),{n:S.ordu[t]})).sort((a,b)=>b.guc-a.guc),or=gt[r]/(ger[r]||1),Q=[];let to=0;for(const x of L){to+=x.n;const h=Math.round(to/ger[r]*nB[r]);while(Q.length<h)Q.push({md:x.md,el:x.el,g:x.guc/(or||1)});}kad[r]=Q;
  const s={};L.forEach(x=>s[x.md]=(s[x.md]||0)+x.n);gk[r]=Object.keys(s).sort((a,b)=>s[b]-s[a])[0]||'osm';if(gk[r]==='yok')gk[r]='osm';}
 try{(S.okunan||[]).forEach(id=>{const x=KITAP_SAVAS[id];if(x)ktp[x[0]]=1;});}catch(e){}
 const guc={};for(const r in ger)guc[r]=ger[r]?(q=>cl(Math.pow(q,q>1.3?1.22:.95),.3,7))(gt[r]/ger[r]*g*(window.__bcSinif?window.__bcSinif(r):1))/* az ama seçkin asker kalabalığa karşı tutunabilsin */:1;let zr=0;try{zr=zirh();}catch(e){}guc.k=cl((1+zr/190)*(1+(S.beceri.dovus||0)/700),1,3.5);
 const gerD0=sv.gerD0=Math.max(sv.gerD0||0,gerD);const ad=String(sv.dusman.ad||'Düşman'),k=ad.toLocaleLowerCase('tr'),hy=HAYDUT.test(k);
 return {bc:window.__bcSavas?window.__bcSavas():{men:1,dem:1,atl:1,bas:1,zir:1,hil:1,huc:1,okh:1,dol:0,yar:1},ad,gor:{p:'e_p',o:'e_o',s:'e_s'},haydut:hy,harita:sv.hrt41,ayna:!!sv.ayna41,akil:sv.ogr||hy||gerD<20?0:1,oran:sv.ic41?[.62,.38]:{kalkanli:[.6,.2],suvari:[.35,.2],okcu:[.35,.45]}[sv.komp]||(MED[sv.dmed]||MED.yok).oran,
  per,gerD0,taktik:S.beceri.taktik||0,nB,ger,topB,nD:Math.max(1,Math.round(gerD/per)),gerD,guc,kad,gk,kt:ktp,dmed:dusmanMed(sv,k,hy),dguc:sv.ogr?.4:(sv.zg||1)**2*(hy?.9:1.06)*(.5+(sv.dmoral==null?65:sv.dmoral)/200)/.85,islenen:{p:0,o:0,s:0},olen:0,ist0:sv.ist&&sv.ist.canli?{d:sv.ist.d,b:sv.ist.b}:{d:0,b:0}};}
/* düşen figürler gerçek kayba döner; hekimlik bir kısmını kurtarır. Her dalga sonunda işlenir ve kaydedilir */
function kayipIsle(){const sv=acikSv;if(!sv)return;let hk=0;try{hk=(S.beceri.hekimlik||0)+(typeof yoldasEf==='function'?yoldasEf('hekimlik'):0);}catch(e){}let kurt=0,top=0;const once=orduSay();
 for(const r of ['p','o','s']){const y=AYAR.ger[r]-gercek(r)-AYAR.islenen[r];if(y<=0)continue;AYAR.islenen[r]+=y;const k=Math.max(0,Math.round(y*(1-Math.min(.4,hk/1000))*(window.__bcKayip?window.__bcKayip():1)));kurt+=y-k;top+=k;
  for(let i=0;i<k;i++){const L=Object.keys(S.ordu).filter(t=>S.ordu[t]>0&&ASKERLER[t]&&SINIF[ASKERLER[t].sinif]===r),n=L.reduce((a,t)=>a+S.ordu[t],0);if(!n)break;let q=R()*n;for(const t of L){q-=S.ordu[t];if(q<0){if(--S.ordu[t]<=0)delete S.ordu[t];break;}}}}
 AYAR.olen=(AYAR.olen||0)+top;if(kurt>0){try{kazan('hekimlik',4);gunlukYaz(`🩺 Hekimlik: ${kurt} yaralı ölümden kurtarıldı.`);}catch(e){}}vasKayip(once,once-orduSay());
 const d=gercekD();sv.ist={iyi:0,kotu:0,en:null,canli:1,d:AYAR.ist0.d+AYAR.gerD-d,b:AYAR.ist0.b+AYAR.olen};sv.dusman.sayi=d;sv.tur=dalga;sv.max=dalgaN;
 if(top)S.asker.moral=cl(S.asker.moral-top/Math.max(1,AYAR.topB)*25,0,100);if(faz==='ara')try{kaydet();}catch(e){}}
function savasSonu(z){if(OKB)window.__ok62.bitti(OKB);const sv=acikSv;if(!sv||sv.bitti)return kapat();kayipIsle();try{kazan('taktik',2+dalgaN);if(!komutanDustu)kazan('dovus',4);if(AYAR.ger.o>0)kazan('okculuk',4+dalgaN);}catch(e){}
 if(komutanDustu&&!sv.ogr){sv.yarali=true;sv.kayit.push('Göğüs göğüse çarpışmada yaralandın!');}
 sv.kayit.push(`${AYAR.gerD-gercekD()} düşman düştü, ${AYAR.olen||0} askerini kaybettin.`);sv.rapor=null;sv.raporAcik=false;sv.faz='sonuc';kapat();savasBitir(z?'zafer':'yenilgi');try{kaydet();}catch(e){}render();}
function cekil(){const sv=acikSv;if(!sv||sv.bitti)return kapat();sv.cek54=1;if(OKB)window.__ok62.bitti(OKB);kayipIsle();sv.faz='sec';sv.rapor=null;kapat();if(orduSay()>0)savasEmir2('cek');if(!sv.bitti)savasBitir('cekildi');try{kaydet();}catch(e){}render();}
const uygun=()=>{try{const sv=S&&S.ekran==='oyun'&&S.savas;return !!(sv&&!sv.bitti&&sv.dusman&&sv.dusman.sayi>0&&!S.duello&&!S.dal&&!S.ikna&&!S.esirSecim&&!window.__eskiSavas&&!Z.gl.isContextLost()&&(orduSay()>0||sv.tek100));}catch(e){return false;}};
function tema(){let T=null;try{T=window.__krallik.simdi();}catch(e){}if(!T)return;const y=KOK.style;y.setProperty('--g',T.g);y.setProperty('--p',T.p1);y.setProperty('--m',T.m);y.setProperty('--mk',T.mk);y.setProperty('--y',T.y);y.setProperty('--s',T.s);y.setProperty('--f',T.f||'Georgia');}
function kapat(){SAF=0;if(window.__os100)window.__os100.kapat();kapali=true;acikSv=null;KOK.remove();document.body.classList.remove('cs41');}
/* kuşatmadan gelen savaş kendiliğinden açılır: neden açıldığını bir kez söyle */
function brif(sv){if(!sv.kus&&!sv.ic41||sv.brf)return;sv.brf=1;const n=gercekD(),b=gercekTop(),i=!!sv.ic41,p=$('panel');p.hidden=false;
 p.innerHTML=`<div class="cs_kutu"><h2>${i?'Şehre girdin':'Yardım ordusu geldi'}</h2><p>${i?'Surları aştın. Kalan savunanlar meydanda toplandı. Yenersen şehir senin olur, yenilirsen ordun dağılır ve kuşatma biter; zora girersen surların dışına çekil.':'Kuşatmayı kırmak için dışarıdan bir ordu geldi. Yenersen kuşatma kaldığı yerden sürer, yenilirsen kuşatma bozulur.'}</p><dl style="grid-template-columns:1fr 1fr"><div><dt>Senin ordun</dt><dd>${b}</dd></div><div><dt>${i?'Savunan':'Gelen ordu'}</dt><dd>${n}</dd></div></dl><p style="margin-top:12px">"Yedek ayır" ile bir kısmını geride tutabilirsin.</p><button class="ana" data-cse="kapat">Askerini diz</button></div>`;}
/* reis ya da lord düelloyu kabul etmedi: nedenini söyle, meydana geç */
function redYaz(){const q=window.__dn101.red(acikSv),p=$('panel');p.hidden=false;acikSv.red101=2;p.innerHTML=`<div class="cs_kutu"><h2>Düelloyu reddetti</h2><p>${q}</p>${tek()?'<button class="ana" data-cse="tek">Saflara dal</button><button data-cse="cekilTamam">Çekil</button>':'<button class="ana" data-cse="kapat">Askerini diz</button>'}</div>`;arayuz();}
function esle(){if(!uygun()){if(acikSv)kapat();return;}if(acikSv===S.savas)return;
 acikSv=S.savas;AYAR=savasOku(acikSv);kapali=false;tema();document.body.appendChild(KOK);document.body.classList.add('cs41');panelKapat();$('yazi').className='';$('yazi').textContent='';sb=sd=-1;baslat();{const M=HARITALAR[AK];if(M.ur)yazi(M.yer?M.ad+' · '+M.yer:M.ad,1);}brif(acikSv);if(window.__dn101&&window.__dn101.red(acikSv))redYaz();on=0;ft=0;biriken=0;sirada=0;if(!calisiyor){calisiyor=true;requestAnimationFrame(dongu);}}
/* savaş sürerken alttaki eski ekran hiç kurulmaz */
const BOS='<div class="duelfs svcanli" style="background:none"><p style="opacity:0">Savaş alanında çarpışma sürüyor</p></div>';
const _t=savasTamHTML;savasTamHTML=function(){return uygun()?BOS:_t.apply(this,arguments);};
const _h=savasHTML;savasHTML=function(){return uygun()?BOS:_h.apply(this,arguments);};
/* sonuç ekranı: eski savaş tuvali ve emir puanları canlı savaşta anlamsız */
const _s=savasSonTamHTML;savasSonTamHTML=function(){let h=_s.apply(this,arguments);try{if(S.savas&&S.savas.ist&&S.savas.ist.canli)h=h.replace(/<div class="svsahne">\s*<canvas[^>]*><\/canvas>\s*<\/div>/,'').replace(/<span>(Yerinde hamle|Ters düşen)<\/span><b[^>]*>[^<]*<\/b>/g,'').replace(/<p>\d+ düşman düştü, \d+ askerini kaybettin\.<\/p>/,'');h=h.replace(/<p>Ganimet: [^<]*<\/p>/g,'');/* ikisi de üstteki kutularda yazıyor */}catch(e){}return h;};
const _r=render;render=function(){const x=_r.apply(this,arguments);try{esle();}catch(e){if(window.console)console.error('canli savas',e);window.__eskiSavas=1;kapat();return _r.apply(this,arguments);}return x;};
const st=document.createElement('style');st.textContent=`#canliSv #cs_zaman{display:flex;gap:6px}#canliSv #cs_dur{flex:1}#canliSv #cs_yan small{display:block;font-size:11px;font-weight:500}#canliSv #cs_yan button:disabled{opacity:.75}
#canliSv{position:fixed;inset:0;z-index:9000;color-scheme:dark;--g:#0a2148;--p:#12305f;--m:#e6bd62;--mk:#8f6a26;--y:#f4efe2;--s:#a9c3d9;--a:#c63c23;--f:Georgia;background:var(--g);color:var(--y);font:15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;user-select:none;-webkit-user-select:none;overflow:hidden}
body.cs41 #app,body.cs41 #nav,body.cs41 #topbar{visibility:hidden}
#canliSv #cs_dad{display:inline-block;max-width:calc(100% - 52px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom}
#canliSv *{box-sizing:border-box;min-width:0}#canliSv [hidden]{display:none!important}#canliSv button{font:inherit;color:var(--y);background:var(--p);border:1px solid rgba(230,189,98,.55);border-radius:10px;min-height:44px;padding:4px 8px;font-weight:600;touch-action:manipulation;cursor:pointer}#canliSv button:disabled{opacity:.38}#canliSv button:focus-visible,#canliSv input:focus-visible+span,#canliSv input[type=range]:focus-visible{outline:3px solid #fff;outline-offset:1px}#canliSv button.on{background:var(--m);color:#1b1405;border-color:#fff1c4}#canliSv button.ana{background:var(--a);border:1.5px solid var(--m);color:#fff;font-weight:800}#canliSv h2{font:400 34px/1.05 var(--f),Georgia,serif;color:var(--m);margin:0 0 12px;text-align:center}#canliSv #cs_sahne{position:fixed;inset:0}#canliSv #cs_alan{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}#canliSv #cs_ust{position:absolute;inset:0 0 auto;padding:calc(env(safe-area-inset-top,0px) + 6px) 8px 8px;background:var(--g);border-bottom:2px solid var(--mk)}#canliSv .kuv{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center}#canliSv .kuv div:last-child{text-align:right;grid-column:3}#canliSv .kuv b{font-size:20px;font-variant-numeric:tabular-nums;margin-inline:0 5px}#canliSv .kuv span{font-size:13px;color:var(--s)}#canliSv .bar{display:block;height:6px;border-radius:3px;background:#061630;overflow:hidden;margin-top:3px}#canliSv .bar i{display:block;height:100%;background:#4a9be8}#canliSv .kuv div:last-child .bar i{background:#e2563b;margin-left:auto}#canliSv #cs_dal{font:400 20px/1 var(--f),Georgia,serif;color:var(--m);white-space:nowrap}#canliSv #cs_yan{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 66px);display:flex;flex-direction:column;gap:6px;align-items:stretch}#canliSv #cs_yan button{font-size:13px;min-height:40px;padding:2px 10px;background:var(--g)}#canliSv #cs_yan button.on{background:var(--m)}#canliSv #cs_kucuk{position:absolute;left:8px;top:calc(env(safe-area-inset-top,0px) + 66px);width:112px;height:101px;border:2px solid var(--mk);border-radius:8px;touch-action:none;background:var(--g)}#canliSv #cs_fps{position:absolute;left:8px;top:calc(env(safe-area-inset-top,0px) + 172px);background:var(--g);border-radius:7px;padding:2px 8px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;pointer-events:none}#canliSv #cs_alt{position:absolute;inset:auto 0 0;padding:8px 8px calc(env(safe-area-inset-bottom,0px) + 8px);background:var(--g);border-top:2px solid var(--mk);display:grid;gap:7px}#canliSv #cs_ipucu{position:absolute;left:0;right:0;bottom:100%;margin:0 auto 8px;width:max-content;max-width:94%;background:var(--g);border-radius:9px;padding:5px 11px;font-size:14px;text-align:center;pointer-events:none}#canliSv #cs_emir{display:grid;gap:5px;grid-template-columns:repeat(5,1fr)}#canliSv #cs_emir.konus{grid-template-columns:1fr 1fr 1fr 1.2fr}#canliSv #cs_emir button{font-size:13px;line-height:1.15;padding:4px 2px}#canliSv #cs_emir .gck{background:#7a5a17}#canliSv #cs_kart em{font:600 11px/1.1 system-ui;color:#ffe09a}#canliSv #cs_kart .on em{color:#5a2a06}#canliSv #cs_kart{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}#canliSv #cs_kart button{padding:3px 1px;min-height:74px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;line-height:1.15}#canliSv #cs_kart b{font-size:13px}#canliSv #cs_kart small{font-size:12px;font-weight:500;opacity:.85;white-space:nowrap}#canliSv #cs_kart i{width:40px;height:38px;background:var(--b) 0 0/640px 480px no-repeat}#canliSv #cs_kart .r-p{background-position:0 -1px}#canliSv #cs_kart .r-o{background-position:-160px -1px}#canliSv #cs_kart .r-s{background-position:-320px -1px}#canliSv #cs_kart .r-k{background-position:-480px -1px}#canliSv #cs_kart .r-all{background-position:-600px -441px;background-position:-480px -441px}#canliSv #cs_kart .r-h{background:none;position:relative}#canliSv #cs_kart .r-h::before,#canliSv #cs_kart .r-h::after{content:"";position:absolute;background:currentColor;border-radius:2px}#canliSv #cs_kart .r-h::before{left:19px;top:6px;width:3px;height:26px}#canliSv #cs_kart .r-h::after{left:7px;top:17px;width:26px;height:3px}#canliSv #cs_yazi{position:absolute;left:0;right:0;top:43%;text-align:center;font:400 23px/1.1 var(--f),Georgia,serif;color:#fff;text-shadow:0 2px 0 var(--g),0 0 10px var(--g),0 0 4px var(--g);pointer-events:none;opacity:0;padding:0 16px}#canliSv #cs_yazi.b{font-size:42px;color:#ffe09a}#canliSv #cs_yazi.ac{animation:csyz 2.1s ease-out}
@keyframes csyz{0%{opacity:0;transform:scale(1.25)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}#canliSv #cs_panel{position:absolute;inset:0;background:rgba(5,14,32,.66);display:grid;place-items:center;padding:16px;overflow:auto}#canliSv .cs_kutu{display:block;width:100%;max-width:400px;background:var(--p);border:2px solid var(--m);outline:1px solid var(--mk);outline-offset:-8px;border-radius:16px;padding:22px 20px}#canliSv .cs_kutu>button{width:100%;min-height:50px;margin-top:10px;font-size:16px}#canliSv .cs_kutu p{margin:10px 0;text-align:center}#canliSv dl{display:grid;grid-template-columns:repeat(3,1fr);margin:0;text-align:center}#canliSv dt{font-size:13px;color:var(--s)}#canliSv dd{margin:0;font-size:28px;font-weight:700}#canliSv dl div{display:flex;flex-direction:column-reverse}#canliSv #cs_panel .cs_kutu>p{font-size:14px;margin:0 0 12px}#canliSv #cs_panel fieldset span{min-height:40px}#canliSv #cs_panel{place-items:start center}#canliSv #cs_panel .cs_kutu{margin:auto}#canliSv input[type=range]{width:100%;height:36px;accent-color:var(--m);margin:0 0 4px}
#canliSv .cs_dz{padding:14px 12px;max-width:440px}#canliSv .cs_dz h2{font-size:26px;margin:0 0 8px}#canliSv .dzl{display:grid;grid-template-columns:1fr 1fr;gap:7px}#canliSv .dzl button{display:grid;grid-template-columns:50px 1fr;align-items:center;gap:6px;min-height:80px;padding:5px 6px;text-align:left;background:rgba(0,0,0,.22)}#canliSv .dzl button.on{background:rgba(230,189,98,.3);color:var(--y);border:2px solid var(--m)}#canliSv .dzl svg{width:50px;height:38px}#canliSv .dzl b{display:block;font-size:14.5px;line-height:1.15;color:var(--m)}#canliSv .dzl small{display:block;font-size:13px;line-height:1.2;font-weight:500;margin-top:2px}#canliSv .dzl i{font-style:normal}#canliSv .dzl button[data-csd=""],#canliSv .dzl button:disabled{display:block}#canliSv .dzl button[data-csd=""]{grid-column:1/-1;min-height:48px;text-align:center}#canliSv .dzl button:disabled{opacity:.6}
@media(min-width:760px){#canliSv #cs_alt{left:50%;right:auto;width:640px;transform:translateX(-50%);border:2px solid var(--mk);border-bottom:0;border-radius:14px 14px 0 0}}
@media(max-height:660px){#canliSv #cs_panel:has(.cs_dz){padding:6px}#canliSv .cs_dz{padding:8px}#canliSv .cs_dz h2{font-size:21px;margin:0 0 4px}#canliSv .dzl{gap:5px}#canliSv .dzl button{min-height:64px;padding:3px 5px;grid-template-columns:38px 1fr}#canliSv .dzl svg{width:38px;height:29px}#canliSv .dzl small{line-height:1.12}#canliSv .cs_dz>button{min-height:44px;margin-top:6px}#canliSv #cs_kart button{min-height:58px}#canliSv #cs_kart i{height:26px}#canliSv #cs_kart i{background-size:512px 384px}#canliSv #cs_kart .r-o{background-position:-126px -2px}#canliSv #cs_kart .r-s{background-position:-254px -2px}#canliSv #cs_kart .r-k{background-position:-382px -2px}#canliSv #cs_kart .r-all{background-position:-382px -352px}#canliSv #cs_kart .r-h::before{top:1px;height:22px}#canliSv #cs_kart .r-h::after{top:11px}#canliSv #cs_kucuk{width:90px;height:81px}#canliSv #cs_fps{top:calc(env(safe-area-inset-top,0px) + 152px)}}
@media(prefers-reduced-motion:reduce){#canliSv *,#canliSv *::before,#canliSv *::after{animation-duration:2s!important;transition:none!important}#canliSv #cs_yazi.ac{animation-name:csyzs}@keyframes csyzs{0%,80%{opacity:1}100%{opacity:0}}}
`;document.head.appendChild(st);
/* birlik atlası düğmelerde de kullanılır; 860 KB'lık yazı yerine kısa adresle verilir */
try{const u=window.__tvIMG.b,b=atob(u.split(',')[1]),n=new Uint8Array(b.length);for(let i=0;i<b.length;i++)n[i]=b.charCodeAt(i);KOK.style.setProperty('--b','url('+URL.createObjectURL(new Blob([n],{type:'image/webp'}))+')');}catch(e){}
window.__canliSavas={duzenKur,dzSec,dzPanel,geriCek,duvarDegis,bolDegis,hucumG:hucum,cizimBitti,bekle,sec(r,y){sec=r;yar=y==null?null:y;arayuz();},kapat,get d(){return {dzn,SAY,plan:AKIL.plan,yar,BOL,YDK,destek,faz,B,D,OK,EMIR,dalga,dalgaN,kalan,sure,istat,cam,H,sec,AK,AYAR,acik:!kapali,af:AKIL.faz};},adim,basla,sonraki,hucum,cekil,yedekAyir,yedekSur,destekCagir,savasSonu,onerilen,savasOku,sinir(d,f){ELLE=!!d;DALGA_SINIR=d;FIGUR=f;}};
})();
