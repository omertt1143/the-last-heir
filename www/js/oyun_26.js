/* ================= ADIM 243: ÇİZEREK KONUŞLANDIRMA + YUKARIDAN SAVAŞ =================
   Ömer'in istediği temel mantık: birliği seç (🛡 piyade, 🏹 okçu, 🐎 süvari, ⚑ sen), savaş alanına parmakla
   çizgi çiz, askerler o çizgi boyunca yayılır. Aynı birliğe en çok üç çizgi (ör. süvariyi iki kanada bölmek).
   Taktikler tek tuş değil: 📖 Taktikler kitabında okunur, oyuncu kendisi çizer. Çizim şekli tanınır
   (kalkan duvarı, okçu hattı, hilal, böl) ve o dizilişe uyan emir verilince küçük bir üstünlük sağlar.
   Çizgilerden eski bölge sistemi (sol/ön/sağ/arka) de çıkarılır, savaş motoru ve dengesi aynı kalır.
   Savaş ekranı tam ekran ve yukarıdan bakış: çizgi film tarzı arazi, mavi (biz) ve kırmızı (düşman) birlikler,
   uçan oklar, hasar sayıları; askerler çizdiğin yerlerden başlar, kayıp verdikçe azalır. */
(function(){
if(typeof document==='undefined'||!document.head||!document.createElement||window.__tv243)return;window.__tv243=1;
const KF=()=>window.__kn217f||{};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Ömer'in görselleri: birlik atlası (12 sayfa x 4x4 kare, 128 px) ve arazi atlası (3x3, 540x960) ---------- */
const IMG=window.__tvIMG||{};const SP=new Image(),AZ=new Image();let spOk=0,azOk=0;SP.onload=()=>{spOk=1;};AZ.onload=()=>{azOk=1;for(const k in ZC)delete ZC[k];};if(IMG.b)SP.src=IMG.b;if(IMG.a)AZ.src=IMG.a;
const SH={d_p:0,d_o:1,d_s:2,d_k:3,e_p:4,e_o:5,e_s:6,h_p:7,r_p:8,f_p:9,v_o:10,fx:11};
function sayfa(dost,rol){if(dost)return {p:'d_p',o:'d_o',s:'d_s',k:'d_k'}[rol];let ad='';try{ad=(S.savas.dusman.ad||'').toLocaleLowerCase('tr');}catch(e){}
 if(/haydut|eşkıya|eskiya|çete|kaçak|korsan|soyguncu|yağmacı/.test(ad))return rol==='s'||rol==='k'?'e_s':'h_p';
 const T={p:'e_p',o:'e_o',s:'e_s',k:'e_s'};if(/rus|mosk|kazak|strelets|moskof/.test(ad))T.p='r_p';if(/safevi|kızılbaş|acem|şah|iran/.test(ad))T.p='f_p';if(/venedik|ceneviz|ital|frank|alman|macar|habsburg|şövalye|leh|avusturya/.test(ad))T.o='v_o';return T[rol];}
function kare(g,ad,r,c,x,y,S2,flip){const n=SH[ad];if(n==null||!spOk)return false;const sx=(n%4)*512+c*128,sy=Math.floor(n/4)*512+r*128;g.drawImage(SP,sx,sy,128,128,x-S2/2,y-S2*.62,S2,S2);return true;}
const TIP={piyade:{ik:'🛡',ad:'Piyade',rol:'p'},okcu:{ik:'🏹',ad:'Okçu',rol:'o'},suvari:{ik:'🐎',ad:'Süvari',rol:'s'},sen:{ik:'⚑',ad:'Sen',rol:'k'}};
let SEC='piyade',CIZ=null,KITAP=0;
function birl(){try{return (KF().birlikler?KF().birlikler():[]).filter(u=>TIP[u.k]);}catch(e){return [];}}
/* ---------- çizgi geometrisi (0..1 alan koordinatı) ---------- */
const uz=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;};
function sadelestir(P){const o=[P[0]];for(let i=1;i<P.length;i++){const q=o[o.length-1];if(Math.hypot(P[i][0]-q[0],P[i][1]-q[1])>0.012)o.push(P[i]);}if(o.length===1&&P.length>1)o.push(P[P.length-1]);return o;}
function merkez(L){let x=0,y=0,n=0;L.forEach(P=>P.forEach(p=>{x+=p[0];y+=p[1];n++;}));return n?[x/n,y/n]:null;}
/* çizgi boyunca n asker; sığmazsa arkaya (düşmandan uzağa) yeni sıra */
function yay(L,n,ar,asp){const U=[];if(!L||!L.length||n<=0)return U;const top=L.reduce((a,P)=>a+Math.max(uz(P),0),0);
 if(top<0.03){const c=merkez(L)||[.5,.75],k=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++)U.push([c[0]+((i%k)-(k-1)/2)*ar,c[1]+Math.floor(i/k)*ar*asp]);return U;}
 const kap=Math.max(1,Math.floor(top/ar)+L.length),sira=Math.ceil(n/kap),satir=Math.ceil(n/sira);let i=0;
 for(let r=0;r<sira;r++){const m=Math.min(satir,n-i);if(m<=0)break;for(let j=0;j<m;j++){let d=(j+.5)/m*top;let P=null,k=0;for(const Q of L){const lq=uz(Q);if(d<=lq||Q===L[L.length-1]){P=Q;break;}d-=lq;}if(!P)P=L[0];
   let a=P[0],b=P[0];for(k=1;k<P.length;k++){const s=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]);if(d<=s||k===P.length-1){const f=s?cl(d/s,0,1):0;a=P[k-1];b=P[k];const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;let nx=-(b[1]-a[1]),ny=b[0]-a[0];const nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;if(ny<0){nx=-nx;ny=-ny;}U.push([x+nx*r*ar*asp,y+ny*r*ar*asp]);break;}d-=s;}
   if(P.length===1)U.push([P[0][0],P[0][1]+r*ar*asp]);i++;}}
 return U;}
/* ---------- çizgiden bölge ve taktik ---------- */
function bolge(L,arazi){if(L.length>1)L=[L.slice().sort((a,b)=>uz(b)-uz(a))[0]];const c=merkez(L);if(!c)return null;if(c[0]<0.3)return 'sol';if(c[0]>0.7)return 'sag';return c[1]<0.74?'on':'arka';}
function duz(P){const L=uz(P);if(L<0.08)return 0;const a=P[0],b=P[P.length-1];return Math.hypot(b[0]-a[0],b[1]-a[1])/L;}
function taktik(C){const T=[];const p=(C.piyade||[]).slice().sort((a,b)=>uz(b)-uz(a))[0],o=(C.okcu||[]).slice().sort((a,b)=>uz(b)-uz(a))[0],s=C.suvari||[];
 const my=P=>P?P.reduce((a,q)=>a+q[1],0)/P.length:0,gen=P=>P?Math.max(...P.map(q=>q[0]))-Math.min(...P.map(q=>q[0])):0;
 if(p&&gen(p)>0.3){const a=p[0],b=p[p.length-1],orta=p[Math.floor(p.length/2)],uc=(a[1]+b[1])/2;
  if(orta[1]-uc>0.05)T.push({k:'kanat',ad:'🌙 Hilal',m:'Piyadenin uçları öne kıvrık: düşmanı ortaya çekip kanatlardan sarar.'});
  else if(duz(p)>0.9&&(!o||my(o)>my(p)+0.02))T.push({k:'kalkan',ad:'🛡 Kalkan duvarı',m:'Piyade önde, düz ve sık bir hat: göğüs göğüse dayanıklı.'});}
 if(o&&duz(o)>0.85&&gen(o)>0.25&&(!p||my(o)>my(p)+0.02))T.push({k:'okcu',ad:'🏹 Okçu hattı',m:'Okçular piyadenin arkasında düz bir hatta: ok yağmuru güçlü.'});
 if(s.length>=2){const cx=s.map(P=>P.reduce((a,q)=>a+q[0],0)/P.length);if(Math.min(...cx)<0.4&&Math.max(...cx)>0.6)T.push({k:'merkez',ad:'↔ Böl',m:'Süvari iki kanada bölündü: düşmanı iki yandan sıkıştırır.'});}
 return T;}
function guncelle(sv){const C=sv.ciz243||{};const D={};for(const k in TIP){if(C[k]&&C[k].length){const b=bolge(C[k],sv.arazi);if(b)D[k]=b;}}
 if((S.yoldas||[]).length)D.yoldas=D.suvari||D.piyade||'on';sv.diz217=D;sv.tk243=taktik(C);}
function oneri(sv){const C={},B=birl().map(u=>u.k);
 if(B.includes('piyade'))C.piyade=[[[.24,.64],[.5,.63],[.76,.64]]];if(B.includes('okcu'))C.okcu=[[[.3,.76],[.7,.76]]];
 if(B.includes('suvari'))C.suvari=[[[.06,.62],[.14,.7]],[[.94,.62],[.86,.7]]];C.sen=[[[.5,.86]]];sv.ciz243=C;guncelle(sv);}
/* ---------- düşman dizilişi ---------- */
function dusmanBirlik(sv,nE){const k=sv.komp||'karma';const o=sv.ic41?[.62,.38,0]:{kalkanli:[.6,.2,.2],suvari:[.35,.2,.45],okcu:[.35,.45,.2],karma:[.45,.3,.25]}[k]||[.45,.3,.25];
 const np=Math.max(2,Math.round(nE*o[0])),no=Math.max(1,Math.round(nE*o[1])),ns=Math.max(0,nE-np-no);const U=[];
 const ad=String((sv.dusman&&sv.dusman.ad)||'').toLowerCase();const daginik=/haydut|eşkıya|eskiya|çete|kaçak|korsan|soyguncu|yağmacı/.test(ad);
 let sd=7;for(const ch of ad)sd=(sd*31+ch.charCodeAt(0))>>>0;const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
 if(daginik){/* çeteler dağınık: birkaç küme, düzensiz */
  const kum=[[.2,.15],[.5,.21],[.8,.13],[.38,.08],[.68,.07]];const T=[];for(let i=0;i<np;i++)T.push('p');for(let i=0;i<no;i++)T.push('o');for(let i=0;i<ns;i++)T.push('s');
  for(let i=T.length-1;i>0;i--){const j=Math.floor(rn()*(i+1));const x=T[i];T[i]=T[j];T[j]=x;}
  T.forEach((r,i)=>{const c=kum[i%kum.length];U.push({rol:r,hx:cl(c[0]+(rn()-.5)*.2,.05,.95),hy:cl(c[1]+(rn()-.5)*.12,.04,.27)});});
  U.push({rol:'k',hx:.5+(rn()-.5)*.2,hy:.05});return U;}
 /* lord ordusu: düzenli saflar, kanatlarda süvari */
 const sp=.046,st=.034;
 const blok=(n,cx,y0,sira,rol)=>{for(let i=0;i<n;i++){const r=Math.floor(i/sira),c=i%sira,m=Math.min(sira,n-r*sira);U.push({rol,hx:cx+(c-(m-1)/2)*sp,hy:y0-r*st});}};
 const sirP=Math.min(12,Math.ceil(np/2)),satP=Math.ceil(np/sirP);blok(np,.5,.27,sirP,'p');blok(no,.5,.27-satP*st-.02,Math.min(12,no),'o');
 const sh=Math.ceil(ns/2);for(let i=0;i<ns;i++){const sag=i>=sh,j=sag?i-sh:i;U.push({rol:'s',hx:sag?.88+(j%2)*.05:.08+(j%2)*.05,hy:.26-Math.floor(j/2)*.045});}
 U.push({rol:'k',hx:.5,hy:.04});return U;}
/* ---------- figürler ---------- */
function figurSay(sv){const B=birl();const top=B.filter(u=>u.k!=='sen').reduce((a,u)=>a+u.n,0)||1;const per=Math.max(1,Math.ceil(top/56));const o={};B.forEach(u=>{o[u.k]=u.k==='sen'?1:Math.max(1,Math.round(u.n/per));});
 const nE=cl(Math.round(((sv.dusman&&sv.dusman.sayi)||20)/per),4,64);return {o,per,nE};}
function bizimBirlik(sv,asp){const C=sv.ciz243||{},F=figurSay(sv),U=[];const ar=.05;
 for(const k in TIP){const n=F.o[k];if(!n)continue;let L=C[k];if(!L||!L.length){const vars={piyade:[[[.25,.64],[.75,.64]]],okcu:[[[.3,.77],[.7,.77]]],suvari:[[[.06,.62],[.14,.7]],[[.94,.62],[.86,.7]]],sen:[[[.5,.88]]]};L=vars[k];}
  yay(L,n,k==='suvari'?ar*1.25:ar,asp).forEach(p=>{const q=serbest([cl(p[0],.03,.97),cl(p[1],.3,.97)]);U.push({rol:TIP[k].rol,hx:q[0],hy:q[1]});});}
 return U;}
/* __eng243 engeller: orman/su/kaya hücreleri (27x48) — asker buraya yerleşemez */
const WH243={w:414,h:794};const MP243=["GAAM8eADn/AA7/sAODuADhIAB4DwA8A/AeABgPAA9HgADHwQAB4AAAcAAAGAAAAgAAABgAAAAAAAAAAAAAAAAAAAABAAAAYAAAAAAAY+AAAHQAADxwAAcsAAA/AAAHgAAAWAAADAAAAAAMAAADAAAAAAAAAAAAAAAAAAAAAAAAA4AQAGAAAAAAAACAAABpAAAf4AAfNAADMoAAH9AAH/+AD/","AAMAAAAgMAAGDmAAwBeADADgAABUAAw/AAHAAAAYAAABgAAAHBAAAPsAAAf+AAAAAAAAAAAAAAAAAAAAAwAAA/AAAPIAAAAAAAAAAAAAAAAAAAAAIAAA5gAAA+AAAHwAAALAAAP+AAH7wAAHwAAAHwAAAYAAAAAAAEAAABwgAAAAAAAGAAAB4AAAPOAAH8AAB/4AAN6AAP/xAB//ABJ/wAH/","9/AAH94AA/wAAH+AAAJAAAFgAAA8AAAHgAAA8AAAbAAAHAAAAoAAAPAIAA4AAAF/gAA+8AAB/8AAH+QAA/+AAH/gQB/8HAf/g6D/4PgB/B+Gfwfxf8D/P/g///gH//4A//4AHc/ABCn+AIJ/4AAH/AAAd4AAB3gYAP8AAA+AAAPQAAA4AAAA4AAAPAAAD8AAA/IAAP8AMB/wAHv/AZ//8B//","AAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAABAAAARAAAAAAIAAAAAAAAAAAAAgAAAMAAAHAAAAwAAALAAAAMOAABgAAAsAAABAAAAMAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","AAD/4AA//AAB/4+AH/P4Af5/gAPH4ADQeAABAAAAYAAAAAAAAAAAAAP4AAH/8AA//gAP/8AA//AAB/wAAOAAABgAAAgAAAAAAAAAAAB4AAAPAAAB4AAAAAAAIAAAGAcAD8HwP/4+B//HwD/8+gf/ngB/4DAP/AAAf5AAAHYAAAAAAAAcgAAH/4AAH/gAA/+AAH/wAA/+AAH/4AA//gAD/uAA","///8////n/+/8//34H///B///gP//tg//8AD//4M//eD//8Aff/8B///wP///A///+B///wH/P/A/9/4P///B///EH8uRwfn/OD4yAw+OAAf/8Ag//wQP//uN//tj///gf//8B7//gA//8C///wH/fsA+//AH3//w//v4D/s/gP/n/4P///H/+97///Cf///n///4///uf//93///+////n/","BwAAAeAEAD4AiA+AEwH4ANgPAB4DgABAfgB+BwAHmKAAQwYAAAbAAYHcAGA/gBwf8AYDzgGAvwAcF+ADA/AAAH4AIC8AAAHAAJgAABOAAAPwAAA1gAAAteAAPbxAB7AAAC4eAAfDgADgcAAYHgAGAeAA4AcAHiBgB4R+AMGPgBAj8AAA7gCIH8APg/AD8P4ALB9AAfH4AP7+AB//wAHvvAAO","wgAGP+AA//wAH/4AAPfAAD7wAAf4AABvgAADYAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAYAAAHgAAH+AAB6wAA/+AP/P4P/n4D4A/AOAHYDgB4B8APP+AA//wAA/wAAOAAABAAAAYAAADAAAAYAAATAAAHAAAAAgAAAEAAABAAAAYAAAHAAAArAAAH8AAI/oADn/gAMf+AHv","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAA8AAAcAAAGAAADgAAAwAAAYAAAOAAAHAABhgAAJwAAA8AAAeAAAHAAAAgAAAAAAAEAgABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAARgAAB4AAB8AAAfAAAGQAAAwAAAAAAAAAAAAAAAAAAAAAAAAAMAAABgAAAYAAAAAAAAA"];const MK243={};
function anNo243(){try{const sv=S&&S.savas;if(!sv||!azOk)return -1;if(sv.__an243==null)araziNo(sv.arazi||'ova');return sv.__an243==null?-1:sv.__an243;}catch(e){return -1;}}
function maske243(an){if(an<0||an>8)return null;if(MK243[an])return MK243[an];const b=atob(MP243[an]),m=new Uint8Array(1296);for(let i=0;i<1296;i++)m[i]=(b.charCodeAt(i>>3)>>(7-(i&7)))&1;return MK243[an]=m;}
function engelMi(x,y){if(y<.3)return false;const m=maske243(anNo243());if(!m)return false;const w=WH243.w,h=WH243.h,k=Math.max(w/540,h/960);const tx=270+(x*w-w/2)/k,ty=480+(y*h-h/2)/k;const cx=Math.floor(cl(tx,0,539)/20),cy=Math.floor(cl(ty,0,959)/20);return m[cy*27+cx]===1;}
function serbest(p){const x=p[0],y=p[1];if(!engelMi(x,y))return [x,y];for(let r=.02;r<.6;r+=.02){const n=Math.max(8,Math.round(r*90));for(let i=0;i<n;i++){const a=(i/n)*6.2832+r*7;const nx=x+Math.cos(a)*r*.75,ny=y+Math.sin(a)*r;if(nx<.03||nx>.97||ny<.3||ny>.96)continue;if(!engelMi(nx,ny))return [cl(nx+(Math.random()-.5)*.012,.03,.97),cl(ny+(Math.random()-.5)*.012,.3,.96)];}}return [x,y];}
function engelCiz(g,w,h){try{const sv=S&&S.savas;const PS=window.__ps243||{};if(!sv||!(sv.faz==='konus'||PS.acik))return;const m=maske243(anNo243());if(!m)return;const k=Math.max(w/540,h/960);g.save();g.fillStyle='rgba(190,40,30,.26)';g.strokeStyle='rgba(255,120,100,.35)';g.lineWidth=1;for(let cy=0;cy<48;cy++)for(let cx=0;cx<27;cx++){if(!m[cy*27+cx])continue;const sx=(cx*20-270)*k+w/2,sy=(cy*20-480)*k+h/2;if(sy+20*k<h*.3)continue;g.fillRect(sx,Math.max(sy,h*.3),20*k+.5,20*k+.5);}g.restore();}catch(e){}}
/* ---------- arazi zemini (çizgi film, yukarıdan) ---------- */
const ZC={};
function araziNo(A){let sec=-1;try{const sv=S.savas;if(sv&&sv.__an243!=null)return sv.__an243;const F=window.__sa230f;if(F&&F.sec)sec=F.sec(sv);let n;if([0,6,7].includes(sec))n=7;else if(sec===1)n=8;else{const r=Math.floor(Math.random()*100);n=A==='tepe'?[3,4][r%2]:A==='orman'?5:A==='gecit'?6:[0,1,2][r%3];}if(sv)sv.__an243=n;return n;}catch(e){return 0;}}
/* kuşatmanın 2. aşaması kale içinde geçer (sv.ic41, oyun_45): zemin kale avlusu, engel yok */
const AV41={};function avlu41(){let k='avr';try{k=window.__kc216f.geo(S.kusatma).ad;}catch(e){}if(k==='dag')k='avr';const a=AV41[k]||(AV41[k]=Object.assign(new Image(),{src:'kart/mekan/avlu_'+k+'.webp',ad41:k}));return a.complete&&a.naturalWidth?a:null;}window.__avlu41=avlu41;
function zemin(A,w,h,R){WH243.w=w;WH243.h=h;
 const av=S&&S.savas&&S.savas.ic41&&avlu41();if(av){const key='avlu:'+av.ad41+w+'x'+h+':'+R;if(ZC[key])return ZC[key];const c=document.createElement('canvas');c.width=Math.round(w*R);c.height=Math.round(h*R);const g=c.getContext('2d');if(!g)return null;/* arkadaki yapının dibi ekranın üstünden %8 aşağı gelsin: düşman safı meydanda dursun, çatıda değil */const nw=av.naturalWidth,nh=av.naturalHeight,dip=nh*({avr:.235,osm:.225,ita:.25,rus:.175,dog:.185,lib:.16}[av.ad41]||.2),sh=Math.min((nh-dip)/.92,nw*h/w),sw=sh*w/h;g.drawImage(av,(nw-sw)/2,nh-sh,sw,sh,0,0,c.width,c.height);return ZC[key]=c;}const an=azOk?araziNo(A):-1;const key=A+':'+an+':'+w+'x'+h+':'+R;if(ZC[key])return ZC[key];const c=document.createElement('canvas');c.width=Math.round(w*R);c.height=Math.round(h*R);const g=c.getContext('2d');if(!g)return null;g.setTransform(R,0,0,R,0,0);
 if(an>=0){const sx=(an%3)*540,sy=Math.floor(an/3)*960,k=Math.max(w/540,h/960),dw=540*k,dh=960*k;g.drawImage(AZ,sx,sy,540,960,(w-dw)/2,(h-dh)/2,dw,dh);g.strokeStyle='rgba(60,50,30,.4)';g.setLineDash([10,8]);g.lineWidth=2;g.beginPath();g.moveTo(0,h*.3);g.lineTo(w,h*.3);g.stroke();g.setLineDash([]);const v=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.45,w/2,h/2,Math.max(w,h)*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,20,5,.3)');g.fillStyle=v;g.fillRect(0,0,w,h);ZC[key]=c;return c;}
 let s=7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};
 const ana={ova:['#a9bd6e','#97ad5f'],tepe:['#b3b06c','#9c9a5a'],orman:['#8fae5e','#7a9a4e'],gecit:['#b5a978','#9a8f62']}[A]||['#a9bd6e','#97ad5f'];
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,ana[1]);gr.addColorStop(.5,ana[0]);gr.addColorStop(1,ana[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<180;i++){g.fillStyle='rgba(60,80,30,'+(.05+rnd()*.08)+')';g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*16,2+rnd()*6,rnd()*3,0,6.3);g.fill();}
 /* patikalar */g.strokeStyle='rgba(214,190,130,.75)';g.lineWidth=Math.max(5,w*.014);g.lineCap='round';
 g.beginPath();g.moveTo(w*.42,0);g.bezierCurveTo(w*.55,h*.3,w*.38,h*.6,w*.52,h);g.stroke();g.beginPath();g.moveTo(0,h*.47);g.bezierCurveTo(w*.3,h*.42,w*.6,h*.55,w,h*.5);g.stroke();
 g.strokeStyle='rgba(150,120,70,.35)';g.lineWidth=1.2;g.stroke();
 /* dere */g.strokeStyle='#6fa7c9';g.lineWidth=Math.max(5,w*.016);g.beginPath();g.moveTo(0,h*.9);g.bezierCurveTo(w*.15,h*.86,w*.22,h*.95,w*.34,h);g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.2;g.stroke();
 if(A==='tepe'){for(let r=4;r>=1;r--){g.strokeStyle='rgba(110,95,50,.45)';g.lineWidth=1.6;g.beginPath();g.ellipse(w*.5,h*.9,w*.12*r,h*.035*r,0,0,6.3);g.stroke();}g.fillStyle='rgba(150,140,80,.35)';g.beginPath();g.ellipse(w*.5,h*.9,w*.2,h*.06,0,0,6.3);g.fill();}
 if(A==='gecit'){g.fillStyle='#8a7f63';[[0,0],[1,0]].forEach(([sx])=>{g.beginPath();const x0=sx?w:0,d=sx?-1:1;g.moveTo(x0,0);g.lineTo(x0+d*w*.2,h*.1);g.lineTo(x0+d*w*.24,h*.5);g.lineTo(x0+d*w*.18,h);g.lineTo(x0,h);g.fill();g.strokeStyle='#5a523e';g.lineWidth=2;g.stroke();});}
 /* ağaçlar */const agac=(x,y,r)=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x+r*.3,y+r*.5,r,r*.5,0,0,6.3);g.fill();g.fillStyle='#4f7a34';g.beginPath();g.arc(x,y,r,0,6.3);g.fill();g.fillStyle='#679a43';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.6,0,6.3);g.fill();g.strokeStyle='#2f4a22';g.lineWidth=1.2;g.beginPath();g.arc(x,y,r,0,6.3);g.stroke();};
 const n=A==='orman'?60:16;for(let i=0;i<n;i++){const kenar=rnd()<.5;const x=A==='orman'?rnd()*w*.3:(kenar?rnd()*w*.12:w-rnd()*w*.12),y=rnd()*h;agac(x,y,w*.018+rnd()*w*.012);}
 /* orta çizgi */g.strokeStyle='rgba(60,50,30,.45)';g.setLineDash([10,8]);g.lineWidth=2;g.beginPath();g.moveTo(0,h*.3);g.lineTo(w,h*.3);g.stroke();g.setLineDash([]);
 /* kenar gölgesi */const v=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.4,w/2,h/2,Math.max(w,h)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(40,30,10,.35)');g.fillStyle=v;g.fillRect(0,0,w,h);
 ZC[key]=c;return c;}
/* asker karesi gölgesiyle birlikte bir kez hazırlanır; her karede yalnız kopyalanır */
const HZ=new Map();
function hazirKare(ad,r,c,S2,atli,R){
 const k=ad+r+c+'|'+S2.toFixed(1)+'|'+R;let o=HZ.get(k);if(o)return o;if(HZ.size>420)HZ.clear();
 const px=Math.ceil(S2*R)+2,cv=document.createElement('canvas');cv.width=px;cv.height=px;const q=cv.getContext('2d');if(!q)return null;q.setTransform(R,0,0,R,0,0);
 q.fillStyle='rgba(0,0,0,.28)';q.beginPath();q.ellipse(S2/2,S2*.92,S2*(atli?.3:.2),S2*.07,0,0,6.3);q.fill();if(!kare(q,ad,r,c,S2/2,S2*.62,S2))return null;HZ.set(k,cv);return cv;}
let CR=1;
function asker(g,u,x,y,sz,dost,t,hf){if(spOk){const ad=sayfa(dost,u.rol);if(ad){let r=0,c=Math.floor(t*2+(u.ph||0))%4;if(u.ol>0){r=3;c=Math.min(3,Math.floor(u.ol*5));}else if(u.at>0||u.vur>0){r=2;c=Math.floor(t*8+(u.ph||0))%4;}else if(u.mv){r=1;c=Math.floor(t*7+(u.ph||0))%4;}if(ad==='d_k'&&r>1)r=r===3?1:0;
 const atli=u.rol==='s'||u.rol==='k',S2=sz*(atli?3.6:2.9);const hz=hazirKare(ad,r,c,S2,atli,CR);if(hz)g.drawImage(hz,Math.round((x-S2/2)*CR)/CR,Math.round((y-S2*.62)*CR)/CR,hz.width/CR,hz.height/CR);
 else kare(g,ad,r,c,x,y,S2);if(hf>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,hf)*.5;kare(g,ad,r,c,x,y,S2);g.restore();}return;}}
 const yon=dost?-1:1,bob=Math.sin(t*3+(u.ph||0))*sz*.04;y+=bob;const ana=dost?'#2f62b0':'#a8342b',koyu=dost?'#1b3f7a':'#6e1d16',kalkan=dost?'#d9b45a':'#7a2a22',kask=dost?'#f3efe2':'#6b6b70';
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+sz*.12,y+sz*.32,sz*(u.rol==='s'?.55:.36),sz*.16,0,0,6.3);g.fill();
 if(u.rol==='s'||u.rol==='k'&&dost){g.fillStyle=dost?'#7a4a26':'#5a3a22';g.beginPath();g.ellipse(x,y,sz*.24,sz*.55,0,0,6.3);g.fill();g.fillStyle='#3a2414';g.beginPath();g.arc(x,y+yon*sz*.52,sz*.14,0,6.3);g.fill();}
 g.fillStyle=hf>0?'#fff':ana;g.strokeStyle=koyu;g.lineWidth=Math.max(1,sz*.06);g.beginPath();g.arc(x,y,sz*.3,0,6.3);g.fill();g.stroke();
 if(u.rol==='p'){g.strokeStyle='#5a4428';g.lineWidth=Math.max(1,sz*.07);g.beginPath();g.moveTo(x+sz*.32,y-yon*sz*.1);g.lineTo(x+sz*.32,y+yon*sz*.85);g.stroke();g.fillStyle='#cfd3d8';g.beginPath();g.moveTo(x+sz*.32,y+yon*sz*.98);g.lineTo(x+sz*.25,y+yon*sz*.8);g.lineTo(x+sz*.39,y+yon*sz*.8);g.fill();
  g.fillStyle=kalkan;g.strokeStyle=dost?'#8a6a20':'#3a120e';g.beginPath();g.arc(x-sz*.05,y+yon*sz*.3,sz*.26,0,6.3);g.fill();g.stroke();g.fillStyle=dost?'#f6e3a0':'#c9b090';g.beginPath();g.arc(x-sz*.05,y+yon*sz*.3,sz*.07,0,6.3);g.fill();}
 if(u.rol==='o'){g.strokeStyle='#6a4a24';g.lineWidth=Math.max(1,sz*.08);g.beginPath();g.arc(x,y+yon*sz*.15,sz*.42,dost?Math.PI*1.15:Math.PI*.15,dost?Math.PI*1.85:Math.PI*.85);g.stroke();g.strokeStyle='rgba(240,230,200,.8)';g.lineWidth=1;g.beginPath();g.moveTo(x-sz*.38,y+yon*sz*.0);g.lineTo(x+sz*.38,y+yon*sz*.0);g.stroke();
  if(u.at>0){g.strokeStyle='#3a2a14';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+yon*sz*.7);g.stroke();}}
 if(u.rol==='s'){g.strokeStyle='#5a4428';g.lineWidth=Math.max(1,sz*.07);g.beginPath();g.moveTo(x+sz*.25,y+yon*-sz*.2);g.lineTo(x+sz*.3,y+yon*sz*1.05);g.stroke();}
 g.fillStyle=kask;g.beginPath();g.arc(x,y-yon*sz*.04,sz*.17,0,6.3);g.fill();if(dost){g.fillStyle='#c9c4b4';g.beginPath();g.arc(x,y-yon*sz*.04,sz*.08,0,6.3);g.fill();}else{g.fillStyle='#9a9aa2';g.beginPath();g.arc(x-sz*.05,y-yon*sz*.08,sz*.06,0,6.3);g.fill();}
 if(u.rol==='k'){g.strokeStyle='#3a2a14';g.lineWidth=Math.max(1.2,sz*.06);g.beginPath();g.moveTo(x-sz*.35,y);g.lineTo(x-sz*.35,y-sz*1.3);g.stroke();g.fillStyle=dost?'#2a6fd0':'#c0302a';g.beginPath();g.moveTo(x-sz*.35,y-sz*1.3);g.lineTo(x+sz*.35,y-sz*1.15);g.lineTo(x-sz*.35,y-sz*.95);g.fill();
  if(dost){g.fillStyle='#f3d36a';g.beginPath();g.arc(x-sz*.12,y-sz*1.14,sz*.08,0,6.3);g.fill();g.fillStyle='#2a6fd0';g.beginPath();g.arc(x-sz*.08,y-sz*1.15,sz*.07,0,6.3);g.fill();}}}
/* ---------- konuşlandırma ekranı ---------- */
function konusHTML(){const sv=S.savas;if(!sv.ciz243)oneri(sv);guncelle(sv);const B=birl();if(!B.find(u=>u.k===SEC))SEC=(B[0]||{}).k||'sen';
 let N=null;try{N=DNIYET[sv.gorunen||sv.niyet];}catch(e){}let AR={};try{AR=ARAZI[sv.arazi||'ova']||{};}catch(e){}
 const C=sv.ciz243||{},T=sv.tk243||[],E=(KF().etki?KF().etki(sv):{N:[]});
 const kart=B.map(u=>`<button class="tvk${SEC===u.k?' on':''}" data-t243="${u.k}"><i>${u.ik}</i><b>${u.ad}</b><small>${u.k==='sen'?(C.sen&&C.sen.length?'yerinde':'dokun'):Math.floor(u.n)+' · '+((C[u.k]||[]).length?(C[u.k].length+' çizgi'):'çizilmedi')}</small></button>`).join('');
 const ip=SEC==='sen'?'⚑ Sancağını dikmek istediğin yere dokun':`${TIP[SEC]?TIP[SEC].ik+' '+TIP[SEC].ad:''}: kendi yarında parmağınla çizgi çiz, askerler çizgiye yayılsın`;
 const tk=T.length?T.map(x=>`<b>${x.ad}</b>`).join(' · '):'Henüz tanınan bir taktik yok';
 const kitap=KITAP?`<div class="tvkitap"><div class="tvki"><h3>📖 Taktikler</h3>
  <p><b>🛡 Kalkan duvarı:</b> Piyadeyi en öne, düz ve uzun tek bir çizgiyle çiz. Okçular arkasında kalsın. Kalkan Duvarı emriyle saldırınca güçlenir.</p>
  <p><b>🏹 Okçu hattı:</b> Okçuları piyadenin arkasına, düz bir çizgiyle çiz. Okçu Hattı emrinde ok yağmuru sertleşir.</p>
  <p><b>🌙 Hilal:</b> Piyadeyi uçları düşmana doğru kıvrık bir yay gibi çiz (ortası geride). Hilal emrinde düşmanı kanatlardan sarar.</p>
  <p><b>↔ Böl:</b> Süvariyi iki ayrı çizgiyle iki kanada çiz. Böl emrinde düşmanı iki yandan sıkıştırır.</p>
  <p><b>⚑ Komutan:</b> Önde dikersen moral artar ama kendin dövüşürsün; geride dikersen düşmanın niyetini daha iyi okursun.</p>
  <button data-d243="kapat">Tamam</button></div></div>`:'';
 return `<div class="duelfs svfs tv243d">
 <div class="tvust"><b>⚔ Konuşlandır</b><span>${AR.ik||''} ${esc(AR.ad||sv.arazi||'')}</span><button data-d243="kitap">📖 Taktikler</button></div>
 <div class="tvnot">${N?`${N.i} Düşman <b>${esc(N.ad)}</b>${sv.kesin?'':' <em>(kesin değil)</em>'} · `:''}${esc(sv.dusman.ad)}</div>
 <div class="tvalan"><canvas class="tv243c" data-mod="konus"></canvas><div class="tvip">${ip}</div></div>
 <div class="tvalt"><div class="tvtk">${tk}</div><div class="tvg">${kart}</div>
 <div class="tvb"><button data-d243="sil">🧽 Sil</button><button data-d243="oto">⚡ Önerilen</button><button class="ana" data-kn="basla">⚔ Savaşa başla</button></div>
 <div class="tve">${(E.N||[]).slice(0,2).map(x=>esc(x)).join(' · ')}</div></div>${kitap}</div>`;}
try{const _st=savasTamHTML;savasTamHTML=function(){const sv=S.savas;if(sv&&sv.faz==='konus'&&!sv.bitti&&!window.__sim196){try{return konusHTML();}catch(e){if(window.console)console.error('tv243',e);}}
 let h=_st.apply(this,arguments);if(sv&&!sv.bitti&&h.indexOf('<div class="duelfs svfs bvon"')===0)h=h.replace('class="duelfs svfs bvon"','class="duelfs svfs bvon tv243fs"');return h;};}catch(e){}
try{const _sh=savasHTML;savasHTML=function(){const sv=S.savas;if(sv&&sv.faz==='konus'&&!sv.bitti&&!window.__sim196){try{return konusHTML();}catch(e){}}return _sh.apply(this,arguments);};}catch(e){}
/* taktik üstünlüğü: tanınan şekle uyan emir verilince güç +%10 */
let TKA=1;
try{const _g=orduGucHam;orduGucHam=function(){const v=_g.apply(this,arguments);return v*TKA;};}catch(e){}
try{const _e=savasEmir2;savasEmir2=function(k){const sv=S.savas;TKA=1;try{if(sv&&!sv.bitti&&sv.faz!=='konus'&&(sv.tk243||[]).some(x=>x.k===k))TKA=1.1;}catch(e){}try{return _e.apply(this,arguments);}finally{TKA=1;}};}catch(e){}
/* başlarken çizgiler bölgeye çevrilsin */
document.addEventListener('click',ev=>{const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;const t=ev.target.closest&&ev.target.closest('[data-t243],[data-d243],[data-kn="basla"]');if(!t)return;
 if(t.dataset.kn==='basla'){guncelle(sv);try{if(sv.tk243&&sv.tk243.length)sv.kayit.push('Taktik: '+sv.tk243.map(x=>x.ad).join(', ')+'.');}catch(e){}return;}
 ev.preventDefault();ev.stopImmediatePropagation();
 if(t.dataset.t243){SEC=t.dataset.t243;render();return;}
 const a=t.dataset.d243;if(a==='kitap'){KITAP=1;render();}else if(a==='kapat'){KITAP=0;render();}
 else if(a==='oto'){oneri(sv);render();}else if(a==='sil'){if(sv.ciz243)delete sv.ciz243[SEC];guncelle(sv);render();}},true);
/* parmakla çizim */
function alanXY(c,e){const r=c.getBoundingClientRect();return [cl((e.clientX-r.left)/r.width,0,1),cl((e.clientY-r.top)/r.height,0,1)];}
document.addEventListener('pointerdown',e=>{const c=e.target&&e.target.closest&&e.target.closest('canvas.tv243c[data-mod="konus"]');if(!c)return;const sv=S&&S.savas;if(!sv||sv.faz!=='konus')return;e.preventDefault();
 try{c.setPointerCapture(e.pointerId);}catch(x){}const p=alanXY(c,e);p[1]=Math.max(.3,p[1]);CIZ={c,P:[p],id:e.pointerId};},true);
document.addEventListener('pointermove',e=>{if(!CIZ||e.pointerId!==CIZ.id)return;const p=alanXY(CIZ.c,e);p[1]=Math.max(.3,p[1]);CIZ.P.push(p);e.preventDefault();},{capture:true,passive:false});
function bitir(e){if(!CIZ||e.pointerId!==CIZ.id)return;const sv=S&&S.savas,c=CIZ;CIZ=null;if(!sv||!SEC)return;let P=sadelestir(c.P);
 sv.ciz243=sv.ciz243||{};if(SEC==='sen'){P=[P[P.length-1]];sv.ciz243.sen=[P];}else{const L=sv.ciz243[SEC]=(sv.ciz243[SEC]||[]);if(uz(P)<0.03)P=[P[0]];L.push(P);while(L.length>3)L.shift();}
 guncelle(sv);render();}
document.addEventListener('pointerup',bitir,true);document.addEventListener('pointercancel',bitir,true);
/* ---------- savaş sırasında yönlendirme: bir birliğe dokun, gideceği yolu çiz ---------- */
let CB=null;window.__cb243=1;const ROLK={p:'piyade',o:'okcu',s:'suvari',k:'sen'};
document.addEventListener('pointerdown',e=>{const c=e.target&&e.target.closest&&e.target.closest('canvas.tv243c[data-mod="savas"]');if(!c)return;const sv=S&&S.savas;if(!sv||sv.faz==='konus'||sv.bitti||!SV||SV.sv!==sv)return;
 const p=alanXY(c,e);let en=null,ed=.2;const PS=window.__ps243||{};if(PS.acik==='yer'&&PS.grup){en={rol:PS.grup};}else{SV.D.forEach(u=>{if(u.ol)return;const d=Math.hypot(u.x-p[0],u.y-p[1]);if(d<ed){ed=d;en=u;}});}if(!en)return;
 e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(x){}CB={c,rol:en.rol,P:[p],id:e.pointerId};},true);
document.addEventListener('pointermove',e=>{if(!CB||e.pointerId!==CB.id)return;CB.P.push(alanXY(CB.c,e));e.preventDefault();},{capture:true,passive:false});
function cbBitir(e){if(!CB||e.pointerId!==CB.id)return;const c=CB;CB=null;const sv=S&&S.savas;if(!sv||!SV||SV.sv!==sv)return;const P=sadelestir(c.P);if(uz(P)<0.04)return;
 const k=ROLK[c.rol];sv.ciz243=sv.ciz243||{};if(!k){}else if(k==='sen'){sv.ciz243.sen=[[P[P.length-1]]];}else{const L=sv.ciz243[k]=(sv.ciz243[k]||[]);L.push(P);while(L.length>3)L.shift();}
 const p0=P[0];SV.D.forEach(u=>{if(u.ol||(c.rol!=='all'&&u.rol!==c.rol))return;u.yol=P.slice(1).map(q=>serbest([cl(u.hx+(q[0]-p0[0]),.03,.97),cl(u.hy+(q[1]-p0[1]),.3,.96)]));});
 SV.iz=SV.iz||[];SV.iz.push({P,t:0});try{guncelle(sv);}catch(x){}try{render();}catch(x){}}
document.addEventListener('pointerup',cbBitir,true);document.addEventListener('pointercancel',cbBitir,true);
/* ---------- Dizilimler / Yerleştir / Böl ---------- */
window.__ps243=window.__ps243||{acik:null,grup:'p'};
const GRN={p:'🛡 Piyade',o:'🏹 Okçu',s:'🐎 Süvari',k:'⚑ Sen',all:'👥 Hepsi'};
const DZL=[['duvar','▬ Kalkan duvarı'],['cember','⭕ Çember'],['ok','═ Ok dizilimi'],['hilal','🌙 Hilal'],['kama','▲ Kama'],['ayrik','⁘ Ayrık dur']];
function grupU(g){return ((SV&&SV.D)||[]).filter(u=>!u.ol&&(g==='all'||u.rol===g));}
function pozlar(f,n,ay){const P=[];const sp=Math.min(.07,.78/Math.max(1,n));
 if(f==='duvar'||f==='ok'){const sat=n>14?2:1,sut=Math.ceil(n/sat);for(let i=0;i<n;i++){const r=Math.floor(i/sut),c=i%sut,m=Math.min(sut,n-r*sut);P.push([.5+(c-(m-1)/2)*Math.min(.06,.8/sut),ay+r*.04]);}}
 else if(f==='cember'){const R=.06+.011*Math.sqrt(n);for(let i=0;i<n;i++){const a=i/n*6.283;P.push([.5+Math.cos(a)*R,ay+Math.sin(a)*R*1.05]);}}
 else if(f==='hilal'){for(let i=0;i<n;i++){const q=n>1?i/(n-1):.5,u=(q*2-1);P.push([.5+u*.36,ay-.09*u*u+.05]);}}
 else if(f==='kama'){let r=0,i=0;while(i<n){const m=r*2+1;for(let c=0;c<m&&i<n;c++,i++)P.push([.5+(c-(m-1)/2)*.055,ay+r*.04]);r++;}}
 else{const kol=Math.ceil(Math.sqrt(n*1.6));let sd=11;const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};for(let i=0;i<n;i++){const r=Math.floor(i/kol),c=i%kol;P.push([.5+(c-(kol-1)/2)*.085+(rn()-.5)*.04,ay+r*.07+(rn()-.5)*.03]);}}
 return P.map(p=>[cl(p[0],.04,.96),cl(p[1],.32,.95)]);}
function dizUygula(g,f){const L=grupU(g);if(!L.length)return;const sv=S.savas;const ay=g==='o'?.76:g==='s'?.6:g==='k'?.88:g==='all'?.6:.6;const Pz=pozlar(f,L.length,ay);
 const Ls=L.slice().sort((a,b)=>a.hx-b.hx||a.hy-b.hy),Ps=Pz.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);Ls.forEach((u,i)=>{u.yol=[serbest(Ps[i])];});
 sv.ciz243=sv.ciz243||{};
 if(g==='p'&&f==='duvar')sv.ciz243.piyade=[[[.15,.6],[.85,.6]]];
 if(g==='p'&&f==='hilal')sv.ciz243.piyade=[[[.15,.5],[.3,.57],[.5,.62],[.7,.57],[.85,.5]]];
 if(g==='o'&&f==='ok')sv.ciz243.okcu=[[[.15,.77],[.85,.77]]];
 if(g==='s'&&f==='ayrik')sv.ciz243.suvari=[[[.1,.6],[.2,.62]],[[.8,.62],[.9,.6]]];
 try{guncelle(sv);}catch(x){}SV.iz=SV.iz||[];}
function bolUygula(g,n){const L=grupU(g).sort((a,b)=>a.hx-b.hx);if(!L.length)return;const sv=S.savas;
 if(n===0){L.forEach(u=>{u.yol=[serbest([u.ox,u.oy])];});return;}
 const par=Math.ceil(L.length/n),xs=n===2?[.2,.8]:[.18,.5,.82];
 for(let k=0;k<n;k++){const G=L.slice(k*par,(k+1)*par);if(!G.length)continue;const cx=G.reduce((a,u)=>a+u.hx,0)/G.length,cy=G.reduce((a,u)=>a+u.hy,0)/G.length;G.forEach(u=>{u.yol=[serbest([cl(xs[k]+(u.hx-cx),.04,.96),cl(u.hy-cy+(g==='s'?.56:.6),.32,.95)])];});}
 if(g==='s'&&n>=2){sv.ciz243=sv.ciz243||{};sv.ciz243.suvari=[[[.08,.6],[.16,.6]],[[.84,.6],[.92,.6]]];try{guncelle(sv);}catch(x){}}}
function panelHTML(k){const ps=window.__ps243;const gr=k==='bol'?['p','o','s']:['p','o','s','k','all'];
 let h='<div class="tvpg">'+(k==='bol'?gr:(k==='yer'?gr:gr.filter(x=>x!=='k'))).map(x=>'<button class="tvpc'+(ps.grup===x?' on':'')+'" data-pg="'+x+'">'+GRN[x]+'</button>').join('')+'</div>';
 if(k==='diz')h+='<div class="tvpg">'+DZL.map(([a,n])=>'<button class="tvpc" data-pf="'+a+'">'+n+'</button>').join('')+'</div>';
 else if(k==='bol')h+='<div class="tvpg"><button class="tvpc" data-pb="2">✂ İkiye böl</button><button class="tvpc" data-pb="3">✂ Üçe böl</button><button class="tvpc" data-pb="0">⤵ Toparla</button></div>';
 else h+='<div class="tvpn">Grubu seç, sonra ekranda parmağınla gideceği yolu çiz.</div>';
 return h;}
function panelAc(f){const ps=window.__ps243,pp=f&&f.querySelector('.tvhpp');if(!pp)return;if(!ps.acik){pp.hidden=true;pp.innerHTML='';}else{pp.hidden=false;pp.innerHTML=panelHTML(ps.acik);}
 f.querySelectorAll('[data-p243]').forEach(b=>b.classList.toggle('on',b.dataset.p243===ps.acik));}
document.addEventListener('click',e=>{const f=document.querySelector('.tv243fs');if(!f)return;const ps=window.__ps243;const b=e.target&&e.target.closest&&e.target.closest('[data-p243],[data-pg],[data-pf],[data-pb]');if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.dataset.p243){ps.acik=ps.acik===b.dataset.p243?null:b.dataset.p243;if(ps.acik==='bol'&&ps.grup==='k'||ps.acik==='diz'&&ps.grup==='k')ps.grup='p';panelAc(f);return;}
 if(b.dataset.pg){ps.grup=b.dataset.pg;panelAc(f);return;}
 if(b.dataset.pf){dizUygula(ps.grup,b.dataset.pf);try{render();}catch(x){}return;}
 if(b.dataset.pb){bolUygula(ps.grup,+b.dataset.pb);return;}},true);
/* ---------- çizim döngüsü ---------- */
let YAVAS=0,yvN=0,yvT=0;/* saniyede 40 kareye ulaşamayan telefonda savaş tuvali biraz düşük çözünürlükte çizilir */
function boyut(c){const R=Math.min(YAVAS?1.25:2,Math.max(1,window.devicePixelRatio||1)),w=c.clientWidth||c.parentElement&&c.parentElement.clientWidth||360,h=c.clientHeight||c.parentElement&&c.parentElement.clientHeight||520;
 if(c.width!==Math.round(w*R)||c.height!==Math.round(h*R)){c.width=Math.round(w*R);c.height=Math.round(h*R);}CR=R;return {w,h,R};}
function konusCiz(c,t){const sv=S&&S.savas;if(!sv)return;const {w,h,R}=boyut(c);const g=c.getContext('2d');if(!g)return;g.setTransform(R,0,0,R,0,0);
 const z=zemin(sv.arazi||'ova',w,h,R);if(z){g.drawImage(z,0,0,w,h);engelCiz(g,w,h);}const sz=Math.max(10,Math.min(w,h)*.045);
 /* bizim yarı vurgusu */g.fillStyle='rgba(40,90,180,.08)';g.fillRect(0,h*.3,w,h*.7);g.save();g.font='bold 12px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,14,8,.85)';g.fillStyle='#ffe2a0';g.strokeText('▼ düşman buradan gelir',w/2,h*.285);g.fillText('▼ düşman buradan gelir',w/2,h*.285);g.restore();
 const F=figurSay(sv),ks=(()=>{try{return (S.beceri.izsurme||0)>=100||(S.yoldas||[]).some(y=>y.uzm==='izsurme'||y.uzm==='taktik')||(S.beceri.taktik||0)>=150;}catch(e){return false;}})();
 const E=dusmanBirlik(sv,F.nE);E.forEach((u,i)=>{const gizli=!ks&&(u.rol==='o'||(u.rol==='s'&&u.hx<.5));if(gizli)return;u.ph=i;asker(g,u,u.hx*w,u.hy*h,sz,false,t,0);});
 if(!ks){g.fillStyle='rgba(230,225,210,.2)';[[.13,.16],[.72,.1]].forEach(([x,y])=>{g.beginPath();g.ellipse(x*w,y*h,w*.12,h*.06,0,0,6.3);g.fill();});g.fillStyle='#3a2a14';g.font='bold '+Math.round(sz*1.2)+'px sans-serif';g.textAlign='center';g.fillText('?',.13*w,.3*h+sz*.4);g.fillText('?',.5*w,.2*h+sz*.4);}
 const asp=w/h;const U=bizimBirlik(sv,asp);U.forEach((u,i)=>{u.ph=i;asker(g,u,u.hx*w,u.hy*h,sz,true,t,0);});
 /* çizgiler */const C=sv.ciz243||{};const renk={piyade:'#ffd75a',okcu:'#7fe08a',suvari:'#ff9a5a',sen:'#ffffff'};
 for(const k in C){(C[k]||[]).forEach(P=>{if(P.length<2)return;g.strokeStyle=renk[k]||'#fff';g.globalAlpha=k===SEC?.9:.45;g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0]*w,p[1]*h):g.moveTo(p[0]*w,p[1]*h));g.stroke();g.setLineDash([]);g.globalAlpha=1;});}
 if(CIZ&&CIZ.c===c&&CIZ.P.length>1){g.strokeStyle=renk[SEC]||'#fff';g.lineWidth=4;g.lineCap='round';g.beginPath();CIZ.P.forEach((p,i)=>i?g.lineTo(p[0]*w,p[1]*h):g.moveTo(p[0]*w,p[1]*h));g.stroke();}}
/* savaş: yukarıdan bakış, kayıplarla azalan figürler, emir gelince çarpışma */
let SV=null;
/* düşman safları sıra sıra gelir: ön yarı hemen, gerisi sonraki dalgalarda; süvari ikinci dalgada kanattan */
function sirala(E){const p=E.filter(u=>u.rol==='p').sort((a,b)=>b.hy-a.hy);p.forEach((u,i)=>{u.sira=i<p.length*.5?0:i<p.length*.8?1:2;});E.forEach(u=>{if(u.rol==='s')u.sira=1;});}
function savasKur(sv,w,h){const F=figurSay(sv);const asp=w/h;const D=bizimBirlik(sv,asp).map((u,i)=>Object.assign(u,{x:u.hx,y:u.hy,ox:u.hx,oy:u.hy,ph:i,at:0,hf:0,ol:0}));const E=dusmanBirlik(sv,F.nE).map((u,i)=>Object.assign(u,{x:u.hx,y:u.hy,ph:i+50,at:0,hf:0,ol:0}));
 SV={sv,D,E,A0:Math.max(1,(S.asker&&S.asker.sayi)||1),B0:Math.max(1,sv.dusman.sayi||1),ok:[],fx:[],son:sv.son?sv.son.id:0,cat:0,sn:0,last:0};}
function savasCiz(c,t){const sv=S&&S.savas;if(!sv)return;const {w,h,R}=boyut(c);const g=c.getContext('2d');if(!g)return;g.setTransform(R,0,0,R,0,0);
 if(!SV||SV.sv!==sv)savasKur(sv,w,h);const V=SV,dt=window.__bvPause?0:Math.min(.05,V.last?t-V.last:.016);V.last=t;
 const z=zemin(sv.arazi||'ova',w,h,R);if(z){g.drawImage(z,0,0,w,h);engelCiz(g,w,h);}const sz=Math.max(10,Math.min(w,h)*.045);
 /* AKTİF SAVAŞ: saflar yürür, çarpışır ve dövüş dalga aralarında da sürer. Sayılar ve düşen figürler her dalganın kaybını birkaç saniyeye yayar. */
 const A=(S.asker&&S.asker.sayi)||0,B=sv.dusman.sayi||0;if(V.gA==null){V.gA=A;V.gB=B;V.nD=V.D.filter(u=>u.rol!=='k').length;V.nE=V.E.filter(u=>u.rol!=='k').length;V.A0=Math.max(1,A);V.B0=Math.max(1,B);sirala(V.E);}
 const ak=(g,h,b)=>g+cl(h-g,-b,b);V.gA=ak(V.gA,A,Math.max(3,Math.abs(A-V.gA)*.7)*dt);V.gB=ak(V.gB,B,Math.max(3,Math.abs(B-V.gB)*.7)*dt);if(sv.bitti){V.gA=A;V.gB=B;}
 const canli=(L,hedef,dost)=>{const on=L.filter(u=>!u.ol&&u.rol!=='k');let n=on.length;if(n>hedef){const y=on.filter(u=>u.vur),K=y.length?y:on;for(let i=0;i<n-hedef&&K.length;i++){const u=K.splice(0|Math.random()*K.length,1)[0];u.ol=.001;}}
  else if(n<hedef&&!dost){for(;n<Math.min(64,hedef);n++){const u={rol:Math.random()<.7?'p':'o',hx:.2+Math.random()*.6,hy:-.06-Math.random()*.08,ph:n,at:0,hf:0,ol:0,sira:0};u.x=u.hx;u.y=u.hy;L.push(u);}}};
 canli(V.D,Math.max(A>0?1:0,Math.round(V.nD*V.gA/V.A0)),true);canli(V.E,Math.max(B>0?1:0,Math.round(V.nE*V.gB/V.B0)),false);V.D=V.D.filter(u=>!(u.ol>1.3));V.E=V.E.filter(u=>!(u.ol>1.3));
 /* dalga: arkada bekleyen saflar da hücuma kalkar */
 if(V.tur==null)V.tur=sv.tur||0;if((sv.tur||0)>V.tur){V.tur=sv.tur;if(B>0&&!sv.bitti)V.bn={t:0,s:'⚔ '+(sv.tur+1)+'. DALGA'};}
 if(sv.son&&sv.son.id!==V.son){V.son=sv.son.id;V.cat=2.4;V.dk=sv.son.dk||0;V.bk=sv.son.bk||0;V.k=sv.son.k||'';V.fxSay=0;}
 const cat=V.cat>0;if(V.cat>0)V.cat-=dt;const asp=w/h,cd=V.D.filter(u=>!u.ol),ce=V.E.filter(u=>!u.ol);V.bas=(V.bas||0)+dt;
 const yak=(u,L)=>{let e=null,m=9;for(let i=0;i<L.length;i++){const o=L[i],a=(o.x-u.x)*asp,b=o.y-u.y,d=a*a+b*b;if(d<m){m=d;e=o;}}return [e,Math.sqrt(m)];};
 const adim=(u,L,dost)=>{if(u.at>0)u.at-=dt;if(u.hf>0)u.hf-=dt*2.5;u.vur=0;u.mv=false;if(u.ol>0){u.ol+=dt;return;}if(!dt)return;
  let hx=null,hy=0,hz=u.rol==='s'?.15:.075,menz=.05;if(u.t==null||(u.t-=dt)<=0){u.t=.25+Math.random()*.2;const q=yak(u,L);u.e=q[0];}const e=u.e&&!u.e.ol?u.e:null,d=e?Math.hypot((e.x-u.x)*asp,e.y-u.y):9;
  if(u.yol&&u.yol.length){hx=u.yol[0][0];hy=u.yol[0][1];hz=.3;if(Math.hypot(hx-u.x,hy-u.y)<.012){u.yol.shift();u.dur=1;return;}if(d<menz&&u.yol.length<2)u.yol=[];}
  else if(e&&d<menz&&u.rol!=='k'){u.vur=1;const k=Math.sin(t*9+u.ph)*.006;u.x+=(e.x>u.x?1:-1)*Math.abs(k)*dt*4;return;}
  else if(u.rol==='p'||u.rol==='s'){const git=dost?(!u.dur||d<.17):(u.sira||0)<=V.tur||d<.12;if(git&&e&&V.bas>.6){hx=e.x;hy=e.y;}else if(!dost){hx=u.hx;hy=u.hy;}}
  else if(u.rol==='o'){/* okçu safın gerisinde kalır, cephe ilerledikçe izler */const men=.3;if(!u.dur&&e&&d>men+.08&&V.bas>2){hx=u.x;hy=e.y+(dost?men:-men);hz=.045;}}
  if(hx==null)return;const a=(hx-u.x),b=hy-u.y,m=Math.hypot(a*asp,b);if(m<.004)return;const st=Math.min(m,hz*dt)/m;let nx=u.x+a*st,ny=u.y+b*st;
  if(engelMi(nx,ny)&&!engelMi(u.x,u.y)){const yn=(u.ph%2?1:-1)*hz*dt/asp;if(!engelMi(u.x+yn,u.y))nx=u.x+yn,ny=u.y;else if(!engelMi(u.x-yn,u.y))nx=u.x-yn,ny=u.y;u.sk=(u.sk||0)+dt;if(u.sk>1.2){nx=u.x+a*st;ny=u.y+b*st;if(u.sk>2.4)u.sk=0;}}
  u.x=nx;u.y=ny;u.mv=true;};
 V.D.forEach(u=>adim(u,ce,true));V.E.forEach(u=>adim(u,cd,false));
 /* aynı saftakiler üst üste binmesin */if(dt)[cd,ce].forEach(L=>{for(let i=0;i<L.length;i++)for(let k=i+1;k<L.length;k++){const p=L[i],q=L[k],a=(q.x-p.x)*asp,b=(q.y-p.y)*1.5,m=a*a+b*b;if(m<.00116&&m>0){const f=Math.sqrt(m),z=(.034-f)*.5*Math.min(1,dt*9)/f;p.x-=a*z/asp;q.x+=a*z/asp;p.y-=b*z/1.5;q.y+=b*z/1.5;}}});
 cd.forEach(u=>{u.x=cl(u.x,.03,.97);u.y=cl(u.y,.1,.97);u.hx=u.x;u.hy=u.y;});ce.forEach(u=>{u.x=cl(u.x,.03,.97);u.y=Math.min(.95,u.y);});
 /* çarpışma kıvılcımı ve sesi */V.kv=(V.kv||0)-dt;if(dt&&V.kv<=0){const K=cd.concat(ce).filter(u=>u.vur);V.kv=K.length?Math.max(.09,1.5/K.length):.4;if(K.length){const u=K[0|Math.random()*K.length],o=u.e||u;V.fx.push({x:(u.x+o.x)/2*w,y:(u.y+o.y)/2*h,t:.25,n:'',dost:true});o.hf=.7;if((V.ss=(V.ss||0)-1)<=0){V.ss=5;try{SFX.kilic(.45);}catch(e){}}}}
 /* oklar */V.sn-=dt;const ar=cat?.07:.16;
 while(V.sn<=0&&!sv.bitti){V.sn+=ar;const dost=Math.random()<.55;const K=(dost?V.D:V.E).filter(u=>!u.ol),Hd=(dost?V.E:V.D).filter(u=>!u.ol);const ks=K.filter(u=>u.rol==='o');const a=(ks.length?ks:K)[Math.floor(Math.random()*(ks.length||K.length))],hd=Hd[Math.floor(Math.random()*Hd.length)];if(!a||!hd)break;a.at=.25;V.ok.push({a,hd,t:0,d:.7+Math.random()*.3,x0:a.x,y0:a.y,dost});}
 const ciz=[];V.E.forEach(u=>ciz.push([u,false]));V.D.forEach(u=>ciz.push([u,true]));ciz.sort((p,q)=>p[0].y-q[0].y);
 ciz.forEach(([u,d])=>{if(u.ol>1.2)return;g.save();if(u.ol>0){g.globalAlpha=Math.max(0,1-u.ol/1.2);g.translate(u.x*w,u.y*h);g.rotate(u.ol*1.3);g.translate(-u.x*w,-u.y*h);}asker(g,u,u.x*w,u.y*h,sz,d,t,u.hf);g.restore();});
 V.ok=V.ok.filter(o=>{o.t+=dt/o.d;const p=Math.min(1,o.t);const x0=o.x0*w,y0=o.y0*h,x1=o.hd.x*w,y1=o.hd.y*h;const x=x0+(x1-x0)*p,y=y0+(y1-y0)*p-Math.sin(p*Math.PI)*h*.06;const q=Math.max(0,p-.06),xq=x0+(x1-x0)*q,yq=y0+(y1-y0)*q-Math.sin(q*Math.PI)*h*.06;
  g.strokeStyle='#4a3014';g.lineWidth=1.6;g.beginPath();g.moveTo(xq,yq);g.lineTo(x,y);g.stroke();g.fillStyle='#f3e3b0';g.beginPath();g.arc(x,y,1.6,0,6.3);g.fill();
  if(o.t>=1){o.hd.hf=1;let n='';if(cat&&V.fxSay<6){V.fxSay++;const tot=o.dost?V.dk:V.bk;if(tot>0)n=(o.dost?'+':'-')+Math.max(1,Math.round(tot/(2+Math.random()*3)));}V.fx.push({x:x1,y:y1,t:0,n,dost:o.dost});return false;}return true;});
 V.fx=V.fx.filter(f=>{f.t+=dt;const a=1-f.t/.9;if(a<=0)return false;if(spOk){const fc=Math.min(3,Math.floor((1-a)*4));kare(g,'fx',1,fc,f.x,f.y+sz*.6,sz*2.2);kare(g,'fx',2,fc,f.x,f.y+sz*.4,sz*1.6);}else{g.fillStyle='rgba(225,205,160,'+(a*.5)+')';g.beginPath();g.arc(f.x-3,f.y+2,10*(1-a)+3,0,6.3);g.arc(f.x+4,f.y,8*(1-a)+2,0,6.3);g.fill();g.fillStyle='rgba(255,210,100,'+(a*.9)+')';g.beginPath();g.arc(f.x,f.y,4*(1-a)+2,0,6.3);g.fill();}
  if(f.n){g.globalAlpha=a;g.font='bold '+Math.round(sz*.9)+'px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,14,8,.85)';const yy=f.y-sz-(1-a)*sz*1.5;g.strokeText(f.n,f.x,yy);g.fillStyle=f.dost?'#fff6d0':'#ff5a44';g.fillText(f.n,f.x,yy);g.globalAlpha=1;}return true;});
 if(CB&&CB.P.length>1){g.save();g.strokeStyle='#ffd966';g.lineWidth=4;g.lineCap='round';g.lineJoin='round';g.setLineDash([2,9]);g.beginPath();CB.P.forEach((q,i)=>i?g.lineTo(q[0]*w,q[1]*h):g.moveTo(q[0]*w,q[1]*h));g.stroke();g.restore();}
 if(V.iz){V.iz=V.iz.filter(o=>{o.t+=dt;const a=1-o.t/1.6;if(a<=0)return false;g.save();g.globalAlpha=a*.8;g.strokeStyle='#8fd0ff';g.lineWidth=3;g.lineCap='round';g.beginPath();o.P.forEach((q,i)=>i?g.lineTo(q[0]*w,q[1]*h):g.moveTo(q[0]*w,q[1]*h));g.stroke();g.restore();return true;});}
 if(V.k0==null)V.k0=t;if(sv.faz==='sec'&&t-V.k0<8){g.save();g.globalAlpha=Math.min(1,(8-(t-V.k0))/2)*.9;g.font='bold '+Math.round(Math.max(12,sz*.78))+'px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,14,8,.9)';const ty=h*.3;g.strokeText('✍ Birliğe dokun, gideceği yolu çiz',w/2,ty);g.fillStyle='#ffe9a8';g.fillText('✍ Birliğe dokun, gideceği yolu çiz',w/2,ty);g.restore();}
 if(V.bn){V.bn.t+=dt;const a=1-V.bn.t/2.4;if(a<=0)V.bn=null;else{g.save();g.globalAlpha=Math.min(1,a*1.6);g.font='bold '+Math.round(sz*1.5)+'px serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(20,10,4,.9)';g.strokeText(V.bn.s,w/2,h*.42);g.fillStyle='#ffd978';g.fillText(V.bn.s,w/2,h*.42);g.restore();}}
 /* sayaç */g.font='bold '+Math.round(Math.max(13,sz*.8))+'px sans-serif';g.textAlign='center';const txt='● DOST: '+Math.round(V.gA)+'    ● DÜŞMAN: '+Math.round(V.gB);const tw=g.measureText(txt).width+28;const bx=w/2-tw/2,by=8;
 g.fillStyle='rgba(60,40,20,.85)';g.strokeStyle='#d9b45a';g.lineWidth=2;g.beginPath();g.rect(bx,by,tw,sz*1.4);g.fill();g.stroke();g.fillStyle='#f6ecd0';g.fillText(txt,w/2,by+sz*.98);
 g.fillStyle='#4a8cf0';g.beginPath();g.arc(bx+16,by+sz*.7,5,0,6.3);g.fill();}
window.bvCanvas=function(sv){return '<canvas class="tv243c" data-mod="savas"></canvas>';};
(function dongu(ms){requestAnimationFrame(dongu);if(document.hidden)return;try{const t=ms/1000;const L=document.getElementsByClassName('tv243c');for(let i=0;i<L.length;i++){const c=L[i];if(c.dataset.mod==='konus')konusCiz(c,t);else savasCiz(c,t);}if(!L.length){yvN=0;}else if(!YAVAS){if(!yvN)yvT=ms;yvN++;if(ms-yvT>=2500){if(yvN*1000/(ms-yvT)<40)YAVAS=1;yvN=0;}}}catch(e){if(!dongu.e){dongu.e=1;if(window.console)console.error('tv243',e);}}})(0);

/* savaş ekranı düzeni: alan tam ekran; üstte ince bilgi şeridi, altta yalnız SALDIR / GERİ ÇEKİL / DURAKLAT.
   Tek tuşlu diziliş düğmeleri yok: Saldır, çizdiğin şekilden tanınan dizilişle yapılır. Askerlere seslenme kartı ortada ayrı pencere. */
function dizilisSec(sv,f){const kilit=k=>{const b=f&&f.querySelector('[data-a="emir2"][data-k="'+k+'"]');return !b||b.disabled;};
 const T=(sv.tk243||[]).map(x=>x.k);for(const k of T){if(!kilit(k))return k;}return 'kalkan';}
function duzenle(){const f=document.querySelector('.svfs.tv243fs');if(!f||f.__d243)return;f.__d243=1;const sv=S&&S.savas;if(!sv)return;
 const dz=dizilisSec(sv,f);window.__bvDz=dz;
 const ust=document.createElement('div');ust.className='tvhu';const alt=document.createElement('div');alt.className='tvha';const gz=document.createElement('div');gz.className='tvhg';
 const TA={kalkan:'🛡 Kalkan duvarı',okcu:'🏹 Okçu hattı',kanat:'🌙 Hilal',merkez:'↔ Böl'};
 const ken=(sv.tk243||[]).find(x=>x.k===dz);
 [...f.children].forEach(c=>{if(c.classList.contains('svsahne')||c.classList.contains('srov'))return;
  if(c.matches('.svniyet,.srserit,.dmesaj,.ss176o,.kn2st,.svalt'))ust.appendChild(c);
  else if(c.matches('.bvact,.bvmsg'))alt.appendChild(c);
  else if(c.matches('.pn2st')){const b=c.querySelector('button');if(b){const d=document.createElement('div');d.className='tvhx';d.appendChild(b);alt.appendChild(d);}gz.appendChild(c);}
  else if(c.matches('.bvtab,.svnot,.fsarka,.svust'))gz.appendChild(c);
  else if((c.tagName==='BUTTON'&&c.dataset.a!=='emir2')||(c.querySelector&&c.querySelector('button:not([data-a="emir2"])')&&!c.matches('.svbtn')))alt.insertBefore(c,alt.firstChild);
  else gz.appendChild(c);});
 const sb=[...gz.querySelectorAll('button')].filter(b=>b.dataset.a!=='emir2'&&!b.dataset.bv&&!b.closest('.svust,.fsarka,.pn2st'));if(sb.length){const d=document.createElement('div');d.className='tvhx';sb.forEach(b=>d.appendChild(b));alt.insertBefore(d,alt.firstChild);}
 const dl=document.createElement('div');dl.className='tvhd';dl.innerHTML='Diziliş: <b>'+(ken?ken.ad:TA[dz])+'</b>'+(ken?' (çizdiğin)':' · 📖 taktikleri çizerek kurarsın');alt.insertBefore(dl,alt.firstChild);
 const pn=document.createElement('div');pn.className='tvhp';pn.innerHTML='<div class="tvhpp" hidden></div><div class="tvhb"><button data-p243="diz">📐 Dizilimler</button><button data-p243="yer">✋ Yerleştir</button><button data-p243="bol">✂ Böl</button></div>';alt.appendChild(pn);
 f.appendChild(ust);f.appendChild(alt);f.appendChild(gz);panelAc(f);}
/* telefonda (Claude uygulamasının içindeki görünümde) 100vh güvenilmez: yükseklik pencereden ölçülür, savaş ve konuşlandırma
   ekranı sayfanın kendi kapsayıcısından çıkarılıp gövdeye taşınır, böylece hiçbir üst öğe onu küçültemez */
function boyH(){try{const H=Math.round((window.visualViewport&&visualViewport.height)||window.innerHeight||document.documentElement.clientHeight||700),W=Math.round(Math.min((window.visualViewport&&visualViewport.width)||9999,document.documentElement.clientWidth||9999,window.innerWidth||9999));if(!(W>0&&W<9999))W=390;document.documentElement.style.setProperty('--tvH',H+'px');document.documentElement.style.setProperty('--tvW',W+'px');}catch(e){}}
boyH();addEventListener('resize',boyH);try{if(window.visualViewport){visualViewport.addEventListener('resize',boyH);visualViewport.addEventListener('scroll',boyH);}}catch(e){}addEventListener('orientationchange',()=>setTimeout(boyH,250));
function tasi(){const yeni=[...document.querySelectorAll('#app .svfs.tv243fs,#app .svfs.tv243d')];document.querySelectorAll('body>.svfs.tv243fs,body>.svfs.tv243d').forEach(e=>{if(!yeni.includes(e))e.remove();});
 if(yeni.length){boyH();yeni.forEach(e=>document.body.appendChild(e));document.body.classList.add('tv243acik');}else document.body.classList.remove('tv243acik');}
try{const _r3=render;render=function(){const x=_r3.apply(this,arguments);try{duzenle();}catch(e){if(window.console)console.error('tv243d',e);}try{tasi();}catch(e){}return x;};}catch(e){}
window.__tv243f={yay,taktik,guncelle,oneri,bizimBirlik,dusmanBirlik,konusCiz,savasCiz};
const cs=document.createElement('style');cs.textContent=`
.tv243d{position:fixed!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:var(--tvW,100vw)!important;height:var(--tvH,100vh)!important;box-sizing:border-box;transform:none!important;animation:none!important;z-index:9000;display:flex;flex-direction:column;background:#1a140c;padding:calc(env(safe-area-inset-top,0px) + 4px) 6px calc(env(safe-area-inset-bottom,0px) + 6px);gap:4px;margin:0!important;max-width:none!important;border-radius:0!important}
.tvust{display:flex;align-items:center;gap:8px;color:#f3e2b8}.tvust b{font-size:18px;flex:1}.tvust span{font-size:13px;opacity:.85}.tvust button{border:1px solid #c9a24a;background:rgba(201,162,74,.15);color:#f3e2b8;border-radius:9px;padding:6px 9px;font:inherit;font-size:13px;font-weight:700}
.tvnot{font-size:12px;color:#ffd8c8;background:rgba(140,30,20,.28);border-radius:8px;padding:3px 8px}.tvnot em{opacity:.7}
.tvalan{position:relative;flex:1;min-height:0;border-radius:10px;overflow:hidden;border:1px solid rgba(224,179,84,.5)}
.tvalan canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.tvip{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:rgba(20,14,8,.78);color:#ffe6a8;font-size:12px;padding:4px 10px;border-radius:12px;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.tvalt{display:flex;flex-direction:column;gap:4px}.tvtk{font-size:12px;color:#f3e2b8;text-align:center}.tvtk b{color:#ffd75a}
.tvg{display:grid;grid-template-columns:repeat(auto-fit,minmax(64px,1fr));gap:5px}
.tvk{min-height:50px;border-radius:10px;border:1px solid rgba(224,179,84,.45);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;padding:2px}
.tvk i{display:block;font-style:normal;font-size:18px;line-height:1.1}.tvk b{display:block;font-size:12px}.tvk small{display:block;font-size:10px;opacity:.75}
.tvk.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#ffe08a}
.tvb{display:grid;grid-template-columns:.8fr 1fr 1.5fr;gap:5px}.tvb button{min-height:46px;border-radius:11px;font:inherit;font-weight:900;font-size:14px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.06);color:#f3e2b8}
.tvb .ana{border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font-size:16px}
.tve{font-size:11px;color:#d8cdb0;text-align:center;min-height:13px}
.tvkitap{position:fixed;inset:0;background:rgba(10,6,2,.78);display:flex;align-items:center;justify-content:center;padding:14px;z-index:3}
.tvki{background:#2a1d10;border:1px solid #c9a24a;border-radius:14px;padding:12px 14px;color:#f3e2b8;max-height:100%;overflow:auto;font-size:13px;line-height:1.32}.tvki h3{margin:0 0 6px}.tvki p{margin:4px 0}@media(max-height:760px){.tvki{font-size:12.5px;line-height:1.26;padding:9px 12px}.tvkitap{padding:8px 14px}.tvki h3{margin:0 0 2px!important;font-size:15px!important}.tvki p{margin:3px 0!important}.tvkitap{padding:4px 12px!important}.tvki button{min-height:36px!important;margin-top:3px!important}}
.tvki button{width:100%;min-height:44px;margin-top:8px;border-radius:10px;border:1px solid #c9a24a;background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;font:inherit;font-weight:900}
.svfs.tv243fs{position:fixed!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:var(--tvW,100vw)!important;height:var(--tvH,100vh)!important;z-index:9000;display:block!important;margin:0!important;max-width:none!important;border-radius:0!important;padding:0!important;background:#1a140c;overflow:hidden!important;transform:none!important;animation:none!important}
.svfs.tv243fs>.svsahne{position:absolute!important;inset:0!important;height:auto!important;margin:0!important;z-index:0;border-radius:0!important;animation:none}
.svfs.tv243fs>.svsahne canvas.tv243c{touch-action:none;width:100%!important;height:100%!important;display:block;border-radius:0}
.svfs.tv243fs>.svsahne .dsayi{display:none}
.svfs.tv243fs .tvhg{display:none!important}
.tv243fs>.tvhu{position:absolute!important;left:6px;right:6px;top:calc(env(safe-area-inset-top,0px) + 40px);z-index:2;display:flex;flex-direction:column;gap:3px;pointer-events:none}
.tvhu>*{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-height:22px;background:rgba(26,18,10,.7)!important;border:0!important;border-radius:9px!important;margin:0!important;padding:2px 8px!important;font-size:12px!important;line-height:1.3!important;color:#f3e2b8;min-height:0!important;box-shadow:none!important}
.tvhu .svniyet{display:flex;align-items:center;gap:6px}.tvhu .svniyet br{display:none}.tvhu .svniyet>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tvhu .svalt{display:flex!important;justify-content:space-between}.tvhu .svniyet *{font-size:12px!important}.tvhu .svni{font-size:15px!important}
.tvhu .kn2st{display:flex!important;justify-content:space-between}
.tvhu .dmesaj{font-weight:700;text-align:center}
.tva,.tvha{}
.tvhp{position:relative}.tvha>.tvhp{overflow:visible!important;max-height:none!important;background:none!important;padding:0!important;z-index:40}.tvhpp{z-index:41}.tvhb{display:flex;gap:5px}.tvhb button{flex:1;min-height:30px;border-radius:8px;border:1px solid rgba(217,180,90,.7);background:rgba(40,28,14,.88);color:#f3e3b0;font:inherit;font-weight:700;font-size:12px}.tvhb button.on{background:#e0b354;color:#2a1a08}.tvhpp{position:absolute;left:0;right:0;bottom:100%;margin-bottom:5px;background:rgba(20,14,8,.95);border:1px solid #d9b45a;border-radius:10px;padding:6px}.tvhpp[hidden]{display:none}.tvpg{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}.tvpc{padding:5px 8px;border-radius:8px;border:1px solid rgba(217,180,90,.6);background:rgba(60,42,20,.9);color:#f3e3b0;font:inherit;font-size:12px;font-weight:700}.tvpc.on{background:#e0b354;color:#2a1a08}.tvpn{font-size:12px;color:#e8d6a0}.tv243fs>.tvha{position:absolute!important;left:0;right:0;bottom:0;z-index:2;padding:6px 8px calc(env(safe-area-inset-bottom,0px) + 8px);background:linear-gradient(rgba(20,14,8,0),rgba(20,14,8,.85) 30%);display:flex;flex-direction:column;gap:4px}
.tvha .bvact{margin:0!important}
.tvha .bvact button{padding:11px 4px!important}
.tvha .bvmsg{min-height:0!important;margin:0}
.tvhd{font-size:12px;color:#f3e2b8;text-align:center;text-shadow:0 1px 2px #000}.tvhd b{color:#ffd75a}
.tvhx{display:flex;justify-content:center}.tvhx button{border-radius:9px;border:1px solid #c9a24a;background:rgba(26,18,10,.75);color:#f3e2b8;padding:5px 10px;font:inherit;font-size:12px}
.tvha>div:not(.bvact):not(.bvmsg):not(.tvhd):not(.tvhx){background:rgba(26,18,10,.75);border-radius:9px;padding:3px 6px;font-size:12px;max-height:22vh;overflow:auto}
.tvha .seg,.tvha .svkendin{display:flex!important;gap:5px;margin:0!important}.tvha .seg button,.tvha .svkendin button{flex:1;min-height:34px!important;padding:3px 4px!important;font-size:12px!important;line-height:1.2!important}.tvha .seg button small,.tvha .svkendin button small{display:none}
.tvha button.chip,.tvha .chip{min-height:34px!important;padding:4px 8px!important;font-size:12px!important;margin:0!important}
.tvhx{flex-wrap:wrap;gap:5px}
body.tv243acik #nav,body.tv243acik #topbar{visibility:hidden}
.svfs.tv243fs .srov{position:absolute!important;inset:0!important;z-index:5!important;display:flex!important;align-items:center;justify-content:center;background:rgba(8,5,2,.6)!important;padding:12px!important;margin:0!important}
.svfs.tv243fs .srov .srkart{max-height:88vh;overflow:auto;margin:0!important;width:100%;max-width:440px}
/* harita alt paneli: haritayı kapatmasın */
.harsheet{max-height:min(40vh,calc(var(--tvH,100vh)*.4))!important}
.harsheet .harhandle{padding:5px 10px 3px!important;min-height:22px!important;font-size:12px!important}
.harsheet .go{min-height:0!important;padding:8px 10px!important;font-size:14px!important;line-height:1.25!important;margin:4px 0!important}
.harsheet .chip{min-height:34px!important;padding:5px 9px!important;font-size:13px!important;margin:3px 0!important}
.harsheet .chip small{font-size:11px!important}
.harsheet .cv240l{display:flex!important;flex-wrap:wrap;overflow-x:visible;gap:5px;-webkit-overflow-scrolling:touch;padding-bottom:2px}
.harsheet .cv240l .chip{flex:none;white-space:nowrap;padding:5px 9px!important;min-height:30px!important}
.harsheet .cv240l .chip small{display:none!important}
.harsheet .cv240>small{margin-bottom:2px!important}
.harsheet .uyari{font-size:12px!important;padding:5px 8px!important;margin:4px 0!important}
.dsonuc canvas.tv243c{width:100%;height:36vh;display:block;border-radius:8px}@media(max-height:700px){html body .dsonuc{zoom:.94}}`;
document.head.appendChild(cs);
})();


/* ===== GRUP A: şehir menüsü resim dışı, öğretici bir kez, Han İşverenler ===== */
(function(){try{
const st=document.createElement('style');st.textContent=`
body.sd228 #app .sd228t{display:none!important}
body.sd228 #app .win .sh200k{display:grid!important;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}
body.sd228 #app .win .sh200k button{min-height:50px!important}
body.sd228 #app .win .sh200p{border-top:1px dashed rgba(224,179,84,.4);padding-top:6px}`;
document.head.appendChild(st);
/* öğretici/hedef şeridi: her metin yalnız bir kez, ilk görüşten 75 sn */
const g=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
const f=g('hedefSeritHTML');
if(f){window.__hsB=function(){let h='';try{h=f.apply(this,arguments)||'';}catch(e){return '';}
 if(!h||typeof S==='undefined'||!S)return h;
 const k=h.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().slice(0,90);if(!k)return h;
 S.seritT=S.seritT||{};const n=Date.now();if(!S.seritT[k])S.seritT[k]=n;
 if(n-S.seritT[k]>75000)return '';return h;};
 try{(0,eval)('hedefSeritHTML=window.__hsB');}catch(e){}}
/* Han: İşverenler düğmesi */
const hf=g('hanHTML');
if(hf){window.__hhB=function(){let h=hf.apply(this,arguments);try{if(typeof UI!=='undefined'&&!UI.hanSek&&typeof h==='string'&&h.indexOf('class="chips hanhub"')>=0&&h.indexOf('data-iv="1"')<0){
 h=h.replace('<div class="chips hanhub">','<div class="chips hanhub"><button class="chip" data-iv="1" data-a="krl" data-t="han159" data-k="kisi">💼 İşverenler<small>iş ver, görev al</small></button>');}
 if(typeof UI!=='undefined'&&UI.hanSek==='kisi'&&typeof h==='string')h=hanAyir(h);}catch(e){}return h;};
 /* alt sayfa: işverenler ayrı; kişiler üç sekme (tanış, asker, yoldaş). Her biri tek ekrana sığar, başlık listesinden kopmaz */
 const SK=[['tanis','💬','Tanış'],['asker','⚔','Paralı asker'],['yoldas','🤝','Yoldaş']];
 var hanAyir=function(h){const d=document.createElement('div');d.innerHTML=h;const G={};let g=null;
  [...d.children].forEach(e=>{if(e.querySelector('[data-t="han159"][data-k="geri"]'))return;const h4=e.matches('.sec')&&e.querySelector(':scope>h4');
   if(h4){const t=h4.textContent;g=/İş veren/i.test(t)?'is':/Paralı/i.test(t)?'asker':/Yoldaş/i.test(t)?'yoldas':'tanis';if(g!=='tanis')h4.remove();if(g!=='tanis'&&![...e.children].some(x=>!x.matches('p.note')))return;}
   else if(e.querySelector('[data-t="oz133"]'))g='tanis';
   if(e.matches('.chips')&&e.querySelector('[data-a="panelKapat"]'))return;
   if(g)(G[g]=G[g]||[]).push(e.outerHTML);});
  if(!G.is&&!G.asker&&!G.yoldas)return h;const s=UI.hanAlt||'tanis',ic=x=>(G[x]||['<p class="note">Bugün handa böyle biri yok.</p>']).join('');
  if(s==='is'){let v=false;try{v=!!UI.isSec&&isListesi(S.sehir).some(x=>x.id===UI.isSec);}catch(e){}/* başlık yazısı ilan kartının (i154) aradığı metin: değiştirme */return '<h4 class="hanbas">📜 İş verenler</h4>'+(v?'<div class="chips"></div>':ic('is'));}
  return '<div class="hansek3">'+SK.map(([k,i,a])=>`<button class="${s===k?'on':''}" data-a="krl" data-t="han159" data-k="kisi" data-alt="${k}"><i>${i}</i>${a}</button>`).join('')+'</div>'+ic(s);};
 try{const st=document.createElement('style');st.textContent='html body #app .win>.hanbas~.chips,html body #app .win>.hansek3~.chips,html body #app .win>.lordalt~.chips{padding-left:10px!important;padding-right:10px!important;box-sizing:border-box}#app .win>.m285b~.lordalt>button{display:none!important}#app .win>.hanbas+.chips:empty{display:none!important}#app .win .hanbas{margin:8px 14px 4px;font-size:17px;color:#e8c25a}#app .win .hansek3{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:8px 10px}#app .win .hansek3 button{min-height:52px;border-radius:12px;border:1.5px solid rgba(224,179,84,.55);background:rgba(30,18,8,.85);color:#f2dfae;font:inherit;font-size:14px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}#app .win .hansek3 button i{font-style:normal;font-size:18px}#app .win .hansek3 button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#ffe08a}';document.head.appendChild(st);}catch(e){}
 try{(0,eval)('hanHTML=window.__hhB');}catch(e){}}
}catch(e){}})();

/* ===== ARKA SOKAK v2: beceriye dayalı yeni mekanikler (kilit refleksi, nöbetçi bakışı) ===== */
(function(){try{if(typeof document==='undefined'||window.__amg0)return;window.__amg0=1;
const st=document.createElement('style');st.textContent='#amg{position:fixed;inset:0;z-index:410;background:rgba(0,0,0,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;color:#f3e2b8;text-align:center;touch-action:manipulation}#amg h3{margin:0;font-size:22px}#amg p{margin:0;font-size:14px;opacity:.9;max-width:340px}#amg .ab{position:relative;width:min(88vw,360px);height:38px;border:2px solid #c9a227;border-radius:19px;background:#2a1a0c;overflow:hidden}#amg .az{position:absolute;top:0;bottom:0;background:rgba(80,200,90,.55)}#amg .am{position:absolute;top:-2px;width:6px;bottom:-2px;background:#fff;box-shadow:0 0 8px #fff}#amg .ag{font-size:84px;line-height:1;transition:filter .15s}#amg .ag.bak{filter:drop-shadow(0 0 18px #e33)}#amg .ag.yok{filter:drop-shadow(0 0 18px #3c5);opacity:.75}#amg .al{font-weight:800;font-size:17px;min-height:22px}#amg .as{width:min(88vw,360px);height:8px;border-radius:4px;background:#2a1a0c;overflow:hidden}#amg .as i{display:block;height:100%;background:#c9a227}#amg button{padding:15px 40px;font-size:21px;border-radius:12px;border:2px solid #c9a227;background:#c9a227;color:#2b1a08;font-weight:800}';document.head.appendChild(st);
let gec=0,acik=0;
const bitir=(o,msg,cb)=>{o.querySelector('.al').textContent=msg;setTimeout(()=>{o.remove();acik=0;cb();},700);};
function pin(baslik,ipucu,w,hiz,cb){acik=1;const c=.2+Math.random()*.6;const o=document.createElement('div');o.id='amg';
 o.innerHTML=`<h3>${baslik}</h3><p>${ipucu}</p><div class="ab"><div class="az" style="left:${(c-w/2)*100}%;width:${w*100}%"></div><div class="am"></div></div><button>TIK</button><div class="al"></div>`;
 document.body.appendChild(o);const m=o.querySelector('.am');const t0=performance.now();let p=0,bit=0;
 (function fr(t){if(bit)return;const u=((t-t0)/hiz)%2;p=u<1?u:2-u;m.style.left='calc('+(p*100)+'% - 3px)';requestAnimationFrame(fr);})(t0);
 const son=()=>{if(bit)return;bit=1;const d=Math.abs(p-c),ok=d<=w/2,q=ok?.7+.3*(1-d/(w/2)):0;bitir(o,ok?(q>.9?'Tık! Mükemmel.':'Tık. Pim oturdu.'):'Kaydı…',()=>cb(q));};
 o.querySelector('button').addEventListener('click',son);o.addEventListener('pointerdown',e=>{if(e.target.tagName!=='BUTTON')son();});}
function bakis(baslik,ipucu,yesil,cb){acik=1;const o=document.createElement('div');o.id='amg';
 o.innerHTML=`<h3>${baslik}</h3><p>${ipucu}</p><div class="ag bak">👁</div><div class="as"><i style="width:100%"></i></div><button>GEÇ!</button><div class="al">Bakıyor… bekle</div>`;
 document.body.appendChild(o);const g=o.querySelector('.ag'),L=o.querySelector('.al'),B=o.querySelector('.as i');
 let yok=false,bit=0,ts=performance.now(),kal=0,faz0=performance.now(),sure=700+Math.random()*500;const LIM=7000;
 function sonra(q,msg){if(bit)return;bit=1;bitir(o,msg,()=>cb(q));}
 (function dongu(t){if(bit)return;const gec_=t-ts;B.style.width=Math.max(0,100-gec_/LIM*100)+'%';
  if(gec_>=LIM){sonra(0,'Vakit doldu…');return;}
  if(t-faz0>=sure){yok=!yok;faz0=t;sure=yok?yesil*(.8+Math.random()*.5):600+Math.random()*700;g.className='ag '+(yok?'yok':'bak');g.textContent=yok?'🙈':'👁';L.textContent=yok?'Başını çevirdi — ŞİMDİ!':'Bakıyor… bekle';}
  requestAnimationFrame(dongu);})(ts);
 const tik=()=>{if(bit)return;if(yok){const kalan=Math.max(0,1-(performance.now()-faz0)/(yesil*1.1));sonra(.6+.4*kalan,'Sıvıştın!');}else sonra(0,'Gördü!');};
 o.querySelector('button').addEventListener('click',tik);o.addEventListener('pointerdown',e=>{if(e.target.tagName!=='BUTTON')tik();});}
const gec2=(b)=>{gec=1;try{b.click();}catch(e){}gec=0;};
window.addEventListener('click',ev=>{try{if(gec||acik)return;const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sz],[data-gi]');if(!b||b.disabled)return;
 const z=b.dataset.sz,g=b.dataset.gi;
 /* 2) KAÇAKÇILIK: nöbetçinin bakışı */
 if(z==='kh'&&b.dataset.k==='gizle'){const K=UI.sz186;if(!K||K.faz!=='nokta')return;ev.stopImmediatePropagation();ev.preventDefault();
  bakis('🙈 Yükü gizle','Muhafız bakarken bekle. Başını çevirince GEÇ! de. Erken davranırsan yakalanırsın.',Math.max(450,900-((S.beceri&&S.beceri.izsurme)||0)*-3),q=>{
   const N=K.noktalar&&K.noktalar[K.ni];if(q>0){K.supe=0;if(q>.8&&N)N.m='yorgun';}else{K.supe=(K.supe||0)+18;}gec2(b);});return;}
}catch(e){window.__amgErr=String(e&&e.stack||e).slice(0,240);}},true);
}catch(e){}})();

/* ===== GRUP C: sahte evrak süreli bakış, kütüphanede eski kayıtlar ===== */
(function(){try{if(typeof document==='undefined'||window.__grc0)return;window.__grc0=1;
const st=document.createElement('style');st.textContent='.sev-sure{margin:6px 0;height:8px;border-radius:4px;background:#2a1a0c;overflow:hidden}.sev-sure i{display:block;height:100%;background:#c9a227;transition:width .2s linear}.sev-yz{text-align:center;font-weight:800;color:#e8c25a;font-size:13px}.ekayit{width:100%;margin:8px 0;padding:12px;border-radius:12px;border:1.5px solid rgba(224,179,84,.7);background:rgba(40,26,12,.8);color:#f3e2b8;font:inherit;font-weight:700}';document.head.appendChild(st);
let kz=null;
/* kütüphane / ev paneli: eski haber kayıtları */
const g=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
try{const o=PANEL_YAP.evim;if(o){PANEL_YAP.evim=function(){let h=o.apply(this,arguments);try{if(typeof h==='string'&&h.indexOf('data-ekayit')<0)h+='<button class="ekayit" data-ekayit="1">📚 Eski kayıtlar (haberler)</button>';}catch(e){}return h;};}}catch(e){}
document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ekayit]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const A=(S.haberArsiv||[]).slice(-40).reverse();let p=document.getElementById('hb212p');if(p)p.remove();p=document.createElement('div');p.id='hb212p';
 const e=s=>String(s).replace(/[<>&]/g,'');
 p.innerHTML='<div class="hbk"><h4>📚 Eski kayıtlar</h4>'+(A.length?A.map(x=>'<p><i>'+e(x.i||'📜')+'</i>'+e(x.m)+'</p>').join(''):'<p>Henüz kayıt yok.</p>')+'<button class="hbt">Kapat</button></div>';document.body.appendChild(p);p.querySelector('.hbt').onclick=()=>p.remove();}catch(e){}},true);
}catch(e){}})();


/* ===== GRUP D: görevden haritada şehri göster ===== */
(function(){try{if(typeof document==='undefined'||window.__grd0)return;window.__grd0=1;
window.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sd203="sehirgit"]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();
 const c=b.dataset.c;if(!c||!CITIES[c])return;const o=document.getElementById('sd203');if(o)o.remove();
 window.__gSeh={c,t:Date.now()};
 if(S.mod!=='dunya'){const d=document.querySelector('[data-a="dunyayaCik"]');if(d)d.click();}
 else{try{render();}catch(e){}}
 try{toast('🗺 '+CITIES[c].ad+' haritada işaretlendi');}catch(e){}}catch(e){}},true);
setInterval(()=>{try{const G=window.__gSeh;if(!G)return;if(Date.now()-G.t>15000){window.__gSeh=null;const r=document.getElementById('gsr');if(r)r.remove();return;}
 const g=document.getElementById('harS');if(!g)return;const C=CITIES[G.c];if(!C)return;
 let r=document.getElementById('gsr');if(!r||r.parentNode!==g){if(r)r.remove();r=document.createElementNS('http://www.w3.org/2000/svg','g');r.id='gsr';r.setAttribute('pointer-events','none');
  r.innerHTML='<circle cx="'+C.x+'" cy="'+C.y+'" r="8" fill="none" stroke="#f2c75c" stroke-width="1.6"><animate attributeName="r" values="5;13;5" dur="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.2;1" dur="1.4s" repeatCount="indefinite"/></circle><text x="'+C.x+'" y="'+(C.y-12)+'" text-anchor="middle" font-size="8" fill="#f2c75c" stroke="#000" stroke-width=".4">📍 '+C.ad+'</text>';g.appendChild(r);}
 const l=g.querySelector('text.lbl[data-c="'+G.c+'"]');if(l)l.style.display='';}catch(e){}},500);
}catch(e){}})();




/* ===== GRUP E: siyasette han bilgisi şartı ===== */
(function(){try{if(typeof document==='undefined'||window.__gre0)return;window.__gre0=1;
window.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-hzt]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();if(S.huzur)S.huzur.tahmin=1;render();}catch(e){}},true);
}catch(e){}})();


