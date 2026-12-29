/* Arka sokak gizli işleri: sekiz oyunun hepsini iki elle oynar (usta ve acemi) ve her seviyede kazanma oranı ile kazancı yazar.
   Oyunların kendi kur/adim/bas/surukle/birak/dugme işlevleri çalışır; bot oyunun iç durumuna bakarak karar verir,
   insan eli yerine zamanlama ve isabet hatası (gürültü) ekler. node olc_gizli.js [oyun,oyun] [deneme=12]   (BODY=1 gerekir) */
'use strict';
const {O}=require('./ortak.js');const {hazir,oyna}=require('./gz.js');const {GZ}=hazir(1);
const R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v,N=()=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
const EL={usta:{zam:.02,isabet:.8,tepki:.25,kayip:.02},acemi:{zam:.07,isabet:2.4,tepki:.5,kayip:.09}};

/* ---------- kese kapma ---------- */
function kese(e){return (o,G,dt,s)=>{s.bek=(s.bek||0)-dt;
 if(o.tut){const v=o.tut.t/G.T(o);if(s.hd==null)s.hd=.76+N()*e.zam;if(v>=s.hd){G.birak(o);s.hd=null;s.bek=e.tepki;}return;}
 if(s.bek>0)return;let h=null,hp=-1;for(const p of o.k2){if(p.kz||p.bitti||p.x<30||p.x>o.W-30)continue;if(G.gorur(o,p))continue;
  const yak=o.bek.some(b=>{const q=G.isik(o,b);return Math.abs(p.x+p.yon*p.v*1.2-q.x)<q.rx*1.25&&Math.abs(G.yy(o,p.z)-q.y)<q.ry*1.6;});if(yak&&e!==EL.acemi)continue;
  const pu=(p.ad===o.ist?3:1)*p.deg+p.z;if(pu>hp){hp=pu;h=p;}}
 if(h){const Y=G.yy(o,h.z),b=G.bb(o,h.z);G.bas(o,h.x,Y-b*.5);}};}
/* ---------- yüzük ---------- */
function yuzuk(e,dur){return (o,G,dt,s)=>{if(o.faz==='bahis'){const B=[...G.alt(o).matchAll(/data-k="(\d+)" (disabled)?/g)].filter(m=>!m[2]).map(m=>+m[1]);G.dugme(o,String(Math.max(...B)));s.iz=o.yz2;s.bil=1;return;}
 if(o.faz==='goster'){s.bil=1;s.izc=o.f[o.yz2];return;}
 if(o.faz==='karis'){if(o.h&&o.h!==s.h){s.h=o.h;if(s.bil&&o.h.c.some(c=>(c.a===s.izc||c.b===s.izc))){const kay=e.kayip+Math.max(0,.3-o.hiz)*(e===EL.usta?.9:1.8)+(o.h.c.some(c=>c.al)?.04:0);if(R()<kay)s.bil=0;}}return;}
 if(o.faz==='sec'){const f=s.bil?s.izc:o.f[R()*o.f.length|0];G.bas(o,f.x,f.y-40);return;}
 if(o.faz==='karar'){if(o.tur>=dur)G.dugme(o,'al');else G.dugme(o,'dv');}};}
/* ---------- gizlenme (konak ve saray 1. perde) ---------- */
function gizlen(e){return (o,G0,dt,s)=>{if(o.perde&&o.perde!==1)return;const G=o.gz;if(!G||o.t<1.95&&!o.perde)return;const p=G.p,ZG=s.ZG;
 s.tk=(s.tk||0)-dt;const tehl=G.bk.some(b=>b.det>.18||b.d==='kov'),yakin=G.bk.some(b=>{const d=Math.hypot(b.x-p.x,b.yy-p.y);if(d>(b.mz||4)+1.6)return false;const a=Math.atan2(p.y-b.yy,p.x-b.x);let f=Math.abs(a-b.a)%(2*Math.PI);if(f>Math.PI)f=2*Math.PI-f;return f<.95&&ZG.los(G,b.x,b.yy,p.x,p.y);});
 let hedef;if(tehl||yakin){if(!s.sak||s.tk<=0){let en=null,ed=1e9;for(const q of G.sak){const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<ed){ed=d;en=q;}}s.sak=en&&ed<7?en:null;s.tk=.6;}hedef=s.sak;s.bekle=1.2+R()*.6;}
 else if(s.bekle>0&&p.gz){s.bekle-=dt;o.joy=null;return;}
 if(!hedef){const kalan=G.mal.filter(a=>!a.al);if(G.s.hedef&&!kalan.some(a=>Math.hypot(a.x-p.x,a.y-p.y)<4))hedef=[G.hx,G.hy];else if(kalan.length){let en=null,ed=1e9;for(const a of kalan){const d=Math.hypot(a.x-p.x,a.y-p.y);if(d<ed){ed=d;en=a;}}hedef=[en.x,en.y];if(ed<.5){o.joy=null;return;}}else hedef=[G.kx,G.ky];}
 if(!hedef){o.joy=null;return;}const r=ZG.yol(G,p.x,p.y,hedef[0],hedef[1]);let w=r[0]||hedef;if(r.length>1&&Math.hypot(w[0]-p.x,w[1]-p.y)<.25)w=r[1];
 if((p.x|0)===(hedef[0]|0)&&(p.y|0)===(hedef[1]|0))w=hedef;const dx=w[0]-p.x+N()*.04*e.isabet,dy=w[1]-p.y+N()*.04*e.isabet,d=Math.hypot(dx,dy)||1,m=.6,D=7+48*m;o.joy={x0:0,y0:0,x:dx/d*D,y:dy/d*D};};}
/* ---------- kaçak kayığı ---------- */
function kayik(e){return (o,G,dt,s)=>{o.d0=o.d0||[0,0];s.k=(s.k||0)-dt;if(s.k>0)return;s.k=e.tepki*.4;let en=o.d,ep=1e9;
 for(let d=.04;d<=1;d+=.06){let c=Math.abs(d-o.d)*30;for(let t=.15;t<=1.6;t+=.15){const u=o.yol+o.v*t;for(const a of o.n){if(a.t==='kule'||a.al)continue;const ad=a.t==='dev'?G.dd(o,a):a.d,au=a.t==='dev'?a.u-a.v*t:a.u;const X=G.X(o,au,ad)-(o.v*t)*(.62+.38*ad),dx=Math.abs(X-o.x),qa=G.Q(o,ad);if(Math.abs(ad-d)>.12)continue;
    if(a.t==='kaya'&&dx<(56+26*a.s)*qa+10)c+=400;if(a.t==='dev'&&dx<118*qa+10)c+=500;if(a.t==='fici'&&dx<72*qa)c-=60;if(a.t==='saz'&&dx<66*qa)c-=8;}}
  if(o.al>40)c+=0;if(c<ep){ep=c;en=d;}}
 o.hd=cl(en+N()*.03*e.isabet,.02,1);o.hx=o.x;
 if(o.isk&&!o.sak&&o.al>55)o.d0=null;};}
/* ---------- ferman ---------- */
function ferman(e){return (o,G,dt,s)=>{if(o.muh)return;const S2=o.s[o.i];if(!S2)return;s.j=s.j==null?0:s.j;
 if(!o.ciz1){s.bek=(s.bek||0)-dt;if(s.bek>0)return;const [a,b]=G.e(o,S2[Math.max(0,o.j-1)]);G.bas(o,a,b);s.j=Math.max(0,o.j-1);s.nx=0;s.ny=0;return;}
 const hiz=(e===EL.usta?15:10)*dt;s.j=Math.min(S2.length-1,s.j+hiz);const i=s.j|0,f=s.j-i,A=S2[i],B=S2[Math.min(S2.length-1,i+1)];s.nx=s.nx*.9+N()*.35*e.isabet;s.ny=s.ny*.9+N()*.35*e.isabet;
 const ux=A[0]+(B[0]-A[0])*f+s.nx,uy=A[1]+(B[1]-A[1])*f+s.ny;const [x,y]=G.e(o,[ux,uy]);G.surukle(o,x,y);if(!o.ciz1)s.bek=e.tepki;};}
/* ---------- çete baskını ---------- */
function baskin(e){return (o,G,dt,s)=>{s.k=(s.k||0)-dt;if(s.k>0)return;s.k=e.tepki*.5;if(o.guc>=100)G.dugme(o,'guc');
 const koy=(t,l)=>{if(o.sc!==t)G.dugme(o,t);const b={bicak:2,kalkan:3,ok:3}[t];if(o.en<b)return;G.bas(o,o.W/2+(l-1)*o.W*.31,o.H-54);};
 const E=o.u.filter(u=>!u.d&&u.can>0);let en=null;for(const u of E)if(!en||u.y>en.y)en=u;if(!en){if(o.en>=9)koy('kalkan',(s.l=((s.l||0)+1)%3));return;}
 let t=en.tip==='e3'?'bicak':en.tip==='e1'?'kalkan':en.tip==='reis'?'kalkan':'bicak';if(e===EL.acemi&&R()<.35)t=['bicak','kalkan','ok'][R()*3|0];koy(t,en.tip==='reis'?1:en.l);};}
/* ---------- hazine konvoyu: 'top' = bir topçu + bir kement, sonra yalnız güçlendirir; 'tam' = bütün yuvaları doldurur ---------- */
function konvoy(e,tarz){return (o,G,dt,s)=>{if(!o.bek)return;s.k=(s.k||0)-dt;if(s.k>0)return;s.k=.2;
 const kur=(i,t)=>{o.sc=i;const b=G.menuYer(o).find(x=>x.t===t);if(b&&b.on)G.sec(o,b);o.sc=null;};const guc=i=>{const k=o.ku.find(k=>k.i===i);if(!k||k.lv>=3)return false;o.sc=i;const b=G.menuYer(o).find(x=>x.t==='guc');if(b&&b.on){G.sec(o,b);o.sc=null;return true;}o.sc=null;return false;};
 const PLAN=tarz==='hic'?[]:tarz==='tek'?[[2,'barut']]:tarz==='top'?[[2,'barut'],[5,'kement']]:[[2,'barut'],[5,'kement'],[3,'balta'],[6,'ok'],[0,'ok'],[7,'barut'],[4,'balta'],[8,'kement'],[1,'ok'],[9,'balta'],[10,'barut'],[11,'ok']];
 for(const [i,t] of PLAN){if(!o.ku.some(k=>k.i===i)){kur(i,t);if(!o.ku.some(k=>k.i===i))break;}}
 for(const [i] of PLAN)while(guc(i));
 G.dugme(o,'git');if(o.hiz!==2)G.dugme(o,'hiz');};}
/* ---------- saray: 1. perde gizlenme, 2. perde kasa halkaları, 3. perde çatılar ---------- */
function saray(e){const g1=gizlen(e);return (o,G,dt,s)=>{if(o.perde===1)return g1(o,G,dt,s);
 if(o.kart&&o.kart.o>.25){G.bas(o,0,0);return;}
 if(o.perde===2){if(o.acil)return;const h=o.hk[o.hi];if(!h)return;if(s.hi!==o.hi||s.hh!==o.hh){s.hi=o.hi;s.hh=o.hh;s.off=N()*o.hg*(e===EL.usta?.35:.9);s.son=null;}
  const a=Math.atan2(Math.sin(h.a),Math.cos(h.a)),f=a-s.off;if(s.son!=null&&Math.sign(f)!==Math.sign(s.son)&&Math.abs(f)<1)G.bas(o,o.W/2,o.H/2);s.son=f;return;}
 /* 3. perde */const p=o.p,X=o.yol+o.px;if(s.bas>0){s.bas-=dt;if(s.bas<=0)G.birak(o);return;}if(!p.yer)return;
 const c=o.c.find(c=>X>=c.x-8&&X<=c.x+c.w+8);if(!c)return;const kalan=c.x+c.w-X,ileri=o.vx*(e===EL.usta?.14:.2+R()*.12);
 const engel=c.b.some(b=>!b.vr&&c.x+b.x-X>0&&c.x+b.x-X<ileri+28)||(c.mu&&!c.mu.vr&&c.x+c.mu.x-X>0&&c.x+c.mu.x-X<ileri+36);
 if(kalan<ileri+N()*8*e.isabet||engel){G.bas(o,o.W/2,o.H/2);s.bas=.18+R()*.1;}};}

const OYUN={kese,yuzuk:e=>yuzuk(e,e===EL.usta?5:2),konak:gizlen,kayik,ferman,baskin,konvoy:e=>konvoy(e,'tam'),konvoyTop:e=>konvoy(e,'top'),konvoyTek:e=>konvoy(e,'tek'),konvoyHic:e=>konvoy(e,'hic'),saray};
module.exports={OYUN,EL};if(require.main!==module)return;
const sec=(process.argv[2]||Object.keys(OYUN).join(',')).split(','),n=+process.argv[3]||12,sonuc={};
for(const k of sec)for(const el of (process.env.EL||'usta,acemi').split(','))for(const L of [1,3,5]){const a=[];const kk=/^konvoy/.test(k)?'konvoy':k;
 for(let i=0;i<n;i++){const pol=OYUN[k](EL[el]);const pp=(o,G,dt,s)=>{if(!s.ZG)s.ZG=GZ.GZ;return pol(o,G,dt,s);};
  try{a.push(oyna(GZ,kk,L,pp,{sure:kk==='konvoy'?900:kk==='saray'?600:300}));}catch(x){a.push({hata:String(x.message).slice(0,60)});}}
 const z=a.filter(x=>x.zafer),p=a.reduce((t,x)=>t+(x.net||0),0)/n;sonuc[`${k} ${el} L${L}`]={kaz:`${z.length}/${n}`,ort:Math.round(p),taban:a[0].taban,sure:Math.round(a.reduce((t,x)=>t+(x.t||0),0)/n),zt:a.filter(x=>x.zaman).length,hata:(a.find(x=>x.hata)||{}).hata,m:(a.find(x=>!x.zafer)||{}).m};}
O.yaz(JSON.stringify(sonuc).replace(/\},/g,'},\n'));
