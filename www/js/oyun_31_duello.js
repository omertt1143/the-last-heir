/* ================= ADIM 31: WEBGL DÜELLO =================
   Düello ekranı baştan yazıldı: harita gibi tek WebGL tuval (PixiJS) ve tek çizim döngüsü.
   Eski ekran her hamlede bütün sayfayı 3-4 kez silip yeniden kuruyordu (650+ öğe); kasmanın nedeni buydu.
   • Kurallar burada DEĞİL: duelloBaslat / duelloCevap / duelloBitir / duelloKapat zinciri aynen çalışır.
     Bu modül yalnız S.duello'yu okur ve çizer; S.duello'ya hiçbir şey yazmaz.
   • Düello sürerken render() sayfayı yeniden kurmaz, yalnız "değişti" işareti bırakır; döngü sıradaki karede okur.
   • Düğmeler görünmez ama gerçek <button>'dır (data-a="duello"): dokunma, rehber parmağı ve ekran okuyucu aynen çalışır.
   • Kıyafet (kiyafet), arka plan (fonSec) ve bekleyen manga (mangaSec) seçimi buradadır.
   • Bağlam kaybolursa tuval yeniden kurulur; WebGL hiç açılmazsa düello yazı ve düğmelerle oynanır (sadeHTML). */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||window.__dl30||typeof HAMLE2==='undefined'||typeof render!=='function')return;window.__dl30=1;
const OGR=['ogretici','ogrreis'],POZ={sol:2,sag:3,ust:4,gsol:5,gsag:6,acik:7};
/* 8 (yenik) ve 9 (bitkin) resimleri dövüşçünün kendisine benzemiyor (başka kişi, başka kıyafet); kullanılmaz, yerine 7 (yorgun) çizilir. */
const SIL=['kilic','yatagan','yay','pala','mizrak','gurz','balta','cifte'];
const KISI={sabir:'Sabırlı',saldir:'Saldırgan',sinsi:'Sinsi'};
const KEL=[[/Kılıcın/g,'Yumruğun'],[/kılıcın/g,'yumruğun'],[/Kılıç/g,'Yumruk'],[/kılıç/g,'yumruk'],[/kalkanla/g,'koluyla'],[/Kalkanla/g,'Koluyla'],[/Kalkanı/g,'Kolunu'],[/kalkanı/g,'kolunu'],[/kalkan/g,'kol'],[/Kalkan/g,'Kol']];
const cl=(v,a,b)=>v<a?a:v>b?b:v,karis=(a,b,t)=>a+(b-a)*t;
const cikis=t=>1-Math.pow(1-t,3);
const eski=ad=>String(ad||'').replace(/\s*\(\d+\/\d+\)$/,'');
const hs=x=>{let h=7;x=String(x||'');for(let i=0;i<x.length;i++)h=(Math.imul(h,31)+x.charCodeAt(i))>>>0;return h;};
/* ---------- rakibin kıyafeti: ada ve kültüre göre, kayıtta set179 olarak durur ---------- */
const HAV={osm:['pehlivan','yeniceri','pehlivan'],kir:['tatar','tatarok'],saf:['kizilbas','arap','bedevi'],mos:['moskof','tatar'],leh:['landsk','moskof','parali'],alm:['landsk','parali'],fra:['eskrim','parali'],ita:['eskrim','parali','korsan'],ven:['eskrim','korsan','parali'],arap:['arap','bedevi'],mem:['arap','bedevi']};
const CETE=['kabadayi','bicakci','dervis','yumruk2','korsan'],HAYDUT=['dervis','bicakci','bedevi','kabadayi','tatar'];
/* yumruk2 ve pehlivan resimleri silahlıdır; sokaktaki yumruk dövüşünde yalnız 'yumruk' takımı eli boştur */
function kiyafet(d){if(d.tip==='sokak'&&/^(yumruk2|pehlivan)$/.test(d.set179||''))d.set179='yumruk';if(d.set179)return d.set179;const ad=eski(d.ad);let L;
 if(d.tip==='sokak')L=['yumruk'];
 else if(['cetelider','cetekapi','arka'].includes(d.tip)||d.cete)L=CETE;
 else if(/haydut|eşkıya|reis|çete|yol kesen|Deli|Kara|Kanlı/i.test(ad)||d.tip==='ogrreis')L=HAYDUT;
 else if(/korsan|reis/i.test(ad))L=['korsan','bicakci'];
 else{let k=d.kul;try{if(!k&&S.sehir&&typeof SEHIR_KULTUR==='function')k=SEHIR_KULTUR(S.sehir);}catch(e){}L=HAV[k]||HAV.osm;}
 return d.set179=L[hs(ad)%L.length];}
const eliBos=d=>!!d&&(d.yumruk||d.tip==='sokak')&&kiyafet(d)==='yumruk';
/* ---------- arka plan: [resim, parlaklık, seyirci şeridi]. Zemini göz hizasında olmayan (loca, kuşbakışı, merdiven, rıhtım) resim konmaz: dövüşçü havada duruyordu (Ömer, 2 Ocak) ---------- */
function fonSec(d){const t=d.tip,A=k=>`kart/arka/${k}.jpg`;
 if(t==='saf'&&S.dal){let u='kart/savas/arazi_ova.jpg';try{u=window.__sd180.bgUrl();}catch(e){}return [u,.55,false];}
 const v=hs(S.sehir),col=S.sehir==='halep';let kis=false,b=2;try{kis=mevsim()==='kis';}catch(e){}try{b=CITY_EK[S.sehir].b;}catch(e){}
 const sey=t==='arena'||t==='turnuva'||t==='meydan';
 /* şehirdeyken krallığın kendi arenası ve sokağı */
 const K=window.__krallik,yer=k=>{const u=A(k),y=K&&K.dik?K.dik(u):u;return y!==u?y:null;};
 if(t==='arena'&&yer('arena'))return [yer('arena'),.78,sey];
 if(t==='sokak'&&!col&&!kis&&yer('sokak'))return [yer('sokak'),1,sey];
 if(t==='arena')return [A('arena'),.8,sey];
 if(t==='turnuva')return [A('turnuva'),.82,sey];
 if(t==='cetelider'||t==='cetekapi')return [A(['cete_ini','mahzen'][v%2]),.85,sey];
 if(t==='sokak')return [A(col?'col':kis?'kar':'sokak'),.85,sey];
 if(t==='ogretici'||t==='ogrreis')return [A('koy'),.8,sey];
 if(t==='kale'||t==='kusatma')return [A('harabe'),.7,sey];
 const oz={lordmey:'avlu',baron99:'mahzen',hz99:'cete_ini',varis:'harabe',kavga:'han'}[t];
 return [A(oz||(col?'col':kis?'kar':t==='reis'||t==='yol'?['s_bozkir_yol','orman'][v%2]:['koy','orman'][v%2])),.7,sey];}
/* saflara dalınca arkada bekleyen manga: [resim, yatay %] */
function mangaSec(d){const D=S.dal;if(d.tip!=='saf'||!D)return [];const L=D.dizi.map((t,i)=>i).filter(i=>i>D.i),P=[[],[82],[18,82],[12,30,82],[8,26,74,92]][Math.min(4,L.length)];return L.map((i,j)=>[`kart/cephe/${D.img[i]}.webp`,P[j]!=null?P[j]:50]);}
/* öğreticideki küçük duruş resimleri */
window.rakipSVG=function(d){const k=POZ[d&&d.hamle]||1,g=k===2||k===3;return `<svg viewBox="0 0 360 470" preserveAspectRatio="xMidYMid meet" overflow="visible"><image href="kart/duel/pehlivan_${k}.webp" x="${g?-180:0}" width="${g?720:360}" height="470"/></svg>`;};
const eskiRender=render;
const sakin=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
let KAPALI=false,G=null,kok=null,anahtar=null,kirli=false,acik=false,birakT=0;

/* ---------- sayfa bağlantısı ---------- */
const css=document.createElement('style');css.id='dl30css';css.textContent=`
.duelfs.dl30y{padding:0!important;background:#120c07!important;animation:none!important}#app.sars>.dl30y{animation:none!important}
#dl30{position:absolute!important;inset:0;overflow:hidden;touch-action:manipulation;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
#dl30 canvas{position:absolute;left:0;top:0;display:block}
#dl30 button{all:unset!important;position:absolute!important;box-sizing:border-box!important;cursor:pointer!important;-webkit-tap-highlight-color:transparent!important;touch-action:manipulation!important}
#dl30 button[hidden]{display:none!important}#dl30 button:focus-visible{outline:3px solid #ffe08a!important;outline-offset:-3px!important}
.dl30b{justify-content:center;gap:10px;text-align:center}.dl30g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.dl30b h2,.dl30b h3,.dl30b p{margin:0}.dl30b .go{margin:0;padding:12px 4px;font-size:15px}.dl30b [disabled]{opacity:.45}
#dl30 .dl30s{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;document.head.appendChild(css);

const DUG=[['bsol','duello','Sol blok'],['egil','duello','Eğil'],['bsag','duello','Sağ blok'],['vsol','duello','Sol vuruş'],['tip','','Vuruş türünü değiştir'],['vsag','duello','Sağ vuruş'],['nefes','duello','Nefeslen'],['teslim','duelloTeslim','Teslim ol'],['kapat','duelloKapat','Devam et']];
const B={};let durumYazi=null;
function kokYap(){kok=document.createElement('div');kok.id='dl30';
 DUG.forEach(([k,a,ad])=>{const b=document.createElement('button');b.type='button';if(a)b.dataset.a=a;if(a==='duello')b.dataset.k=k;if(k==='tip'){b.dataset.dt177='tip';b.className='d177t';}b.setAttribute('aria-label',ad);
  b.addEventListener('pointerdown',()=>{if(G&&!b.disabled)G.bas(k);});kok.appendChild(b);B[k]=b;});
 durumYazi=document.createElement('div');durumYazi.className='dl30s';durumYazi.setAttribute('role','status');kok.appendChild(durumYazi);}
const mevcut=()=>{try{return S&&S.duello?S.duello:null;}catch(e){return null;}};
function anahtarAl(){const d=mevcut();return d?[d,!!d.bitti,S.ekran,S.mod,S.panel,UI&&UI.sekme,S.parsomen,S.ruya,S.yeniSilah]:null;}
const ayni=(a,b)=>!!a&&!!b&&a.every((x,i)=>x===b[i]);
let kurma=0;
const krlAnahtar=()=>{try{return window.__krallik.simdi().ad;}catch(e){return '';}};
function hazirla(){if(KAPALI)return false;
 if(G&&!acik&&G.krl!==krlAnahtar()){const g=G;G=null;if(kok&&kok.parentNode)kok.parentNode.removeChild(kok);kok=null;clearTimeout(birakT);try{g.yok();}catch(e){}}  /* başka krallığa geçildi: renkler yeniden çizilsin */
 if(G)return true;
 try{if(!window.PIXI)throw new Error('PIXI yok');if(!kok)kokYap();G=kur();G.krl=krlAnahtar();return true;}
 catch(e){KAPALI=true;if(window.console)console.warn('dl30: WebGL açılmadı, sade düello kullanılıyor',e);return false;}}
/* bağlam kaybı ya da çizim hatası: tuvali baştan kur; üst üste olmuyorsa sade düelloya geç */
function yenidenKur(){acik=false;anahtar=null;const g=G;G=null;if(kok&&kok.parentNode)kok.parentNode.removeChild(kok);kok=null;try{g&&g.yok();}catch(e){}
 const t=Date.now();if(t-kurma<20000)KAPALI=true;kurma=t;if(mevcut())render();}
/* WebGL'siz telefon: resimsiz, ama oynanır */
function sadeHTML(){const d=S.duello,E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),D=(a,k,ad)=>`<button class="go" data-a="${a}"${k?` data-k="${k}"`:''}${k&&d.faz!=='sec'?' disabled':''}>${ad}</button>`;
 if(d.bitti)return `<div class="duelfs dl30b"><h2>${d.zafer?'Zafer!':'Yenilgi'}</h2><p>${E(d.ad)}</p><p>${E(d.sonMetin)}</p>${D('duelloKapat','','Devam et')}</div>`;
 const H=HAMLE2[d.hamle]||HAMLE2.sol,o=OGR.includes(d.tip),ag=UI&&UI.dv177==='agir';
 return `<div class="duelfs dl30b"><h2>${E(d.ad)}</h2><p>Kalan darbe: ${d.kalan}/${d.gerek} · Can: ${Math.round(d.can)}${d.nefes!=null?' · Nefes: '+Math.round(d.nefes):''}</p><h3>${E(d.faz==='sonuc'&&d.anim?d.anim.m:H.m)}</h3><div class="dl30g">${D('duello','bsol','Sol blok')}${D('duello','egil','Eğil')}${D('duello','bsag','Sağ blok')}${D('duello','vsol','Sol vuruş')}${o?'<i></i>':`<button class="go d177t" data-dt177="tip">${ag?'Ağır':'Hızlı'} ⇄</button>`}${D('duello','vsag','Sağ vuruş')}</div>${o?'':D('duello','nefes','Nefeslen +40')}${D('duelloTeslim','','Teslim ol')}</div>`;}
window.duelloHTML=function(){return hazirla()?'<div class="duelfs dl30y"></div>':sadeHTML();};
function baglan(){if(KAPALI||!G)return;const y=document.querySelector('#app .dl30y'),d=mevcut();
 if(!y||!d){if(acik){acik=false;anahtar=null;G.dur();clearTimeout(birakT);birakT=setTimeout(()=>{if(!acik)G.birak();},15000);}return;}
 if(kok.parentNode!==y)y.appendChild(kok);
 anahtar=anahtarAl();acik=true;clearTimeout(birakT);G.ac(d);kirli=true;}
render=function(){
 if(acik&&kok.isConnected&&ayni(anahtar,anahtarAl())){kirli=true;return;}
 const x=eskiRender.apply(this,arguments);
 try{baglan();}catch(e){if(window.console)console.error('dl30',e);yenidenKur();}
 return x;};

/* ---------- çizim ---------- */
function kur(){
 const P=window.PIXI,DPR=Math.min(window.devicePixelRatio||1,2);
 const app=new P.Application({width:Math.max(1,innerWidth),height:Math.max(1,innerHeight),antialias:false,autoDensity:true,resolution:DPR,backgroundColor:0x0b0908,powerPreference:'high-performance',autoStart:false});
 if(!app.renderer||app.renderer.type!==P.RENDERER_TYPE.WEBGL)throw new Error('WebGL yok');
 kok.insertBefore(app.view,kok.firstChild);app.view.setAttribute('aria-hidden','true');
 let kayipT=0,coz=DPR,bitik=false;
 app.view.addEventListener('webglcontextlost',()=>{clearTimeout(kayipT);if(bitik)return;const bak=()=>{if(document.hidden){kayipT=setTimeout(bak,1500);return;}yenidenKur();};kayipT=setTimeout(bak,2500);});
 app.view.addEventListener('webglcontextrestored',()=>{clearTimeout(kayipT);kirli=arkaKirli=true;});
 /* renkler: bulunulan krallığın görünümünden (oyun_32); saldırı kırmızı, blok mavi kalır */
 const KR=(()=>{const o={p1:'#30220f',p2:'#120c07',m:'#c99a3c',mk:'#8f681f',y:'#f8edd4',s:'#d9c493',r:13,sr:null};try{return Object.assign(o,window.__krallik.simdi());}catch(e){return o;}})();
 const sa=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',')},${a})`,sy=h=>parseInt(h.slice(1),16),YR=Math.max(4,Math.min(16,KR.r));
 const FONT=(()=>{try{return getComputedStyle(document.body).fontFamily||'Georgia, serif';}catch(e){return 'Georgia, serif';}})();
 const kap=(u)=>{const c=new P.Container();(u||app.stage).addChild(c);return c;};
 const resim=(u,t)=>{const s=new P.Sprite(t||P.Texture.EMPTY);u.addChild(s);return s;};
 const BEYAZ=P.Texture.WHITE;

 /* katmanlar: dünya sarsılır, göstergeler ve düğmeler sarsılmaz */
 const ham=new P.Container(),PAY=14,fon=resim(ham),seyA=resim(ham),seyB=resim(ham),siraK=kap(ham),perde=resim(ham),dunya=kap(),arka=resim(dunya),golge=resim(dunya),figK=kap(dunya),izG=new P.Graphics(),fxK=kap(dunya);
 dunya.addChildAt(izG,dunya.children.indexOf(fxK));izG.blendMode=P.BLEND_MODES.ADD;
 const golB=resim(figK),figB=resim(figK),golA=resim(figK),figA=resim(figK);[golA,figA,golB,figB].forEach(s=>s.anchor.set(.5,.985));golA.tint=golB.tint=0x000000;
 arka.position.set(-PAY,-PAY);arka.blendMode=P.BLEND_MODES.NONE;ham.position.set(PAY,PAY);let arkaRT=null,arkaKirli=true;
 /* derinlik (oyun_98): hazır arka plan resminin üstüne aynı karenin derinlikli hâli çizilir; yalnız görünüş. Haritası yoksa ya da animasyonlar kapalıysa eski düz resim durur */
 const der=derKur();dunya.addChildAt(der.m,dunya.children.indexOf(arka)+1);
 const kizil=resim(app.stage),flas=resim(app.stage,BEYAZ);flas.tint=0xd21a10;flas.alpha=0;
 const hud=kap(),sonuc=kap();

 /* metin: yalnız içerik değişince yeniden çizilir */
 function yazi(u,o,ax,ay){const t=new P.Text('',Object.assign({fontFamily:FONT,fontSize:15,fontWeight:'700',fill:0xf6ead0,padding:6},o));t.resolution=DPR;t.anchor.set(ax==null?.5:ax,ay==null?.5:ay);u.addChild(t);
  t.yaz=(s,renk,en)=>{s=String(s==null?'':s);if(t.text!==s)t.text=s;if(renk!=null&&t.__r!==renk){t.__r=renk;t.style.fill=renk;}t.scale.set(1);if(en){const w=t.width;if(w>en)t.scale.set(en/w);}t.visible=!!s;return t;};return t;}
 const GLG={dropShadow:true,dropShadowColor:0x000000,dropShadowBlur:5,dropShadowDistance:1,dropShadowAlpha:.9};

 /* 2B tuvalde bir kez çizilen dokular (paneller, düğmeler) */
 let dokular=[];
 function doku(w,h,f){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*DPR));c.height=Math.max(1,Math.ceil(h*DPR));const x=c.getContext('2d');x.scale(DPR,DPR);f(x,w,h);const t=new P.Texture(new P.BaseTexture(c,{resolution:DPR}));dokular.push(t);return t;}
 function kutu(x,l,t,w,h,r){x.beginPath();x.moveTo(l+r,t);x.arcTo(l+w,t,l+w,t+h,r);x.arcTo(l+w,t+h,l,t+h,r);x.arcTo(l,t+h,l,t,r);x.arcTo(l,t,l+w,t,r);x.closePath();}
 const SIM={
  kalkan(x,s,y){x.save();if(y<0)x.scale(-1,1);x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.5,-s*.72,s*.86,-s*.72);x.quadraticCurveTo(s*.92,s*.42,0,s);x.quadraticCurveTo(-s*.92,s*.42,-s*.86,-s*.72);x.quadraticCurveTo(-s*.5,-s*.72,0,-s);x.closePath();x.fillStyle='rgba(246,234,208,.18)';x.fill();x.lineWidth=2;x.strokeStyle='#f6ead0';x.stroke();x.save();x.clip();x.fillStyle='#f6ead0';x.fillRect(0,-s,s,s*2);x.restore();x.restore();},
  egil(x,s){x.lineWidth=3.2;x.lineCap=x.lineJoin='round';x.strokeStyle='#f6ead0';[-.55,.15].forEach(o=>{x.beginPath();x.moveTo(-s*.75,s*o);x.lineTo(0,s*(o+.65));x.lineTo(s*.75,s*o);x.stroke();});},
  kilic(x,s,y){x.save();if(y<0)x.scale(-1,1);x.rotate(Math.PI/4);x.fillStyle='#f6ead0';x.beginPath();x.moveTo(0,-s*1.25);x.lineTo(s*.17,-s*.95);x.lineTo(s*.17,s*.45);x.lineTo(-s*.17,s*.45);x.lineTo(-s*.17,-s*.95);x.closePath();x.fill();x.fillStyle='#f2c75c';x.fillRect(-s*.5,s*.45,s,s*.17);x.fillRect(-s*.1,s*.62,s*.2,s*.45);x.restore();},
  vurus(x,s,y){x.save();x.translate(y*s*.95,0);x.scale(y,1);x.strokeStyle=x.fillStyle='#ffd76a';x.lineWidth=s*.42;x.lineCap='butt';x.beginPath();x.moveTo(-s*.35,-s*.55);x.quadraticCurveTo(s*.55,-s*.5,s*.75,-s*.02);x.stroke();x.beginPath();x.moveTo(s*.98,s*.85);x.lineTo(s*.2,s*.12);x.lineTo(s*1.32,-s*.2);x.closePath();x.fill();x.restore();x.save();x.translate(-y*s*.75,0);SIM.kilic(x,s*.95,y);x.restore();},
  simsek(x,s){x.fillStyle='#ffd24a';x.beginPath();x.moveTo(s*.2,-s);x.lineTo(-s*.6,s*.15);x.lineTo(-s*.05,s*.15);x.lineTo(-s*.2,s);x.lineTo(s*.6,-s*.2);x.lineTo(s*.05,-s*.2);x.closePath();x.fill();},
  gurz(x,s){x.save();x.rotate(Math.PI/5);x.fillStyle='#b98a4a';x.fillRect(-s*.12,-s*.4,s*.24,s*1.45);x.fillStyle='#f6d9a0';kutu(x,-s*.68,-s,s*1.36,s*.72,s*.14);x.fill();x.restore();}};
 let yum=false;/* eli boş dövüş: düğmelerde yumruk resimleri */
 function dugmeDoku(w,h,o){return doku(w,h,x=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,o.r[0]);g.addColorStop(1,o.r[1]);kutu(x,1,1,w-2,h-2,YR);x.fillStyle=g;x.fill();x.lineWidth=2;x.strokeStyle=o.r[2];x.stroke();
   kutu(x,4.5,4.5,w-9,h-9,Math.max(2,YR-3));x.lineWidth=1;x.strokeStyle=sa(KR.m,.38);x.stroke();
   const yan=o.yan||!o.sim,s=Math.min(h*.2,14);
   const D6=RES.get(yum?'kart/duel/ik/dugme_y.webp':'kart/duel/ik/dugme.webp');if(o.res!=null&&D6&&D6.t){const q=h*(o.alt?.54:.64),z=D6.im.height;x.drawImage(D6.im,o.res*z,0,z,z,w/2-q/2,h*.05,q,q);}
   else if(o.sim){x.save();x.translate(yan?20:w/2,yan?h/2:h*(o.alt?.27:.33));SIM[o.sim](x,s,o.y||1);x.restore();}
   x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f8edd4';const ol=(t,p,y,cx,en)=>{let f=p;do{x.font=`700 ${f}px ${FONT}`;f-=.5;}while(x.measureText(t).width>en&&f>8);x.fillText(t,cx,y);};
   const cx=yan&&o.sim?w/2+10:w/2,en=w-(yan&&o.sim?44:12);const D7=o.res!=null&&D6&&D6.t;ol(o.ad,o.p||(D7?Math.min(15,h*.215):Math.min(16.5,h*.25)),o.alt?(yan?h*.36:D7?h*.69:h*.6):(yan?h*.52:D7?h*.825:h*.74),cx,en);
   if(o.alt){x.fillStyle=o.altR||'#d9c493';ol(o.alt,11.5,yan?h*.7:D7?h*.87:h*.82,cx,en);}});}
 const MAVI=['#3b5169','#1b2836',KR.m],KIRM=['#87301f','#430f0b',KR.m],ALTN=[KR.p1,KR.p2,KR.m],ATES=['#7a3a10','#351505','#f2a040'],KOYU=[sa(KR.p1,.94),sa(KR.p2,.95),sa(KR.m,.8)];

 /* ---- resimler: yükle, sırayla (kare başına bir tane) ekran kartına aktar ---- */
 const RES=new Map();let kuyruk=[];
 function yukle(u,f){let r=RES.get(u);if(r){if(f){if(r.t)f(r.t);else r.b.push(f);}return r;}
  r={t:null,b:f?[f]:[],im:new Image()};RES.set(u,r);const im=r.im;im.decoding='async';
  const tamam=()=>{if(RES.get(u)===r)kuyruk.push(()=>{if(RES.get(u)!==r)return;const b=new P.BaseTexture(im,{scaleMode:P.SCALE_MODES.LINEAR});r.t=new P.Texture(b);try{app.renderer.texture.bind(b,0);}catch(e){}r.b.splice(0).forEach(g=>g(r.t));});};
  let deneme=0;im.onload=()=>{if(im.decode)im.decode().then(tamam,tamam);else tamam();};
  im.onerror=()=>{if(++deneme<3&&RES.get(u)===r)setTimeout(()=>{im.src=u+'?d='+deneme;},500*deneme);else RES.delete(u);};im.src=u;return r;}
 function at(u){const r=RES.get(u);if(!r)return;RES.delete(u);if(r.t)r.t.destroy(true);}
 const FXU=['vurus','blok','kan','yildiz'];

 /* ---- yerleşim ---- */
 let W=0,H=0,ust=0,alt=0,D=null,Y={},ogr=false,KD=null,fs=1,kk=1;
 const V={},isim=yazi(hud,Object.assign({fontSize:18},GLG),0,.5),canliG=new P.Graphics(),pulYazi=yazi(hud,Object.assign({fontSize:12},GLG),1,.5);hud.addChild(canliG);
 const bant=resim(hud),mesaj=yazi(hud,Object.assign({fontSize:19,wordWrap:true,align:'center',lineHeight:22},GLG)),ipucu=yazi(hud,Object.assign({fontSize:13,fontWeight:'400'},GLG));
 const cub=(r)=>{const z=resim(hud,BEYAZ),i=resim(hud,BEYAZ),d=resim(hud,BEYAZ);z.tint=sy(KR.p2);z.alpha=.82;i.tint=0xffe7c2;i.alpha=.7;d.tint=r;return {z,i,d,v:1,h:1,
  yer(x,y,w,h){this.x=x;this.y=y;this.w=w;this.b=h;z.position.set(x-1.5,y-1.5);z.width=w+3;z.height=h+3;[i,d].forEach(s=>{s.position.set(x,y);s.height=h;});},
  ciz(v,dt){this.v+=(v-this.v)*Math.min(1,dt*14);if(Math.abs(v-this.v)<.002)this.v=v;this.h=this.h<this.v?this.v:Math.max(this.v,this.h-dt*.45);d.width=Math.max(.01,this.w*this.v);i.width=Math.max(.01,this.w*this.h);},
  gor(g){z.visible=i.visible=d.visible=g;}};};
 const sure=cub(0xffa23c),can=cub(0x7bd48f),nef=cub(0x5aa8e0);
 const canY=yazi(hud,Object.assign({fontSize:14},GLG),1,.5),nefY=yazi(hud,Object.assign({fontSize:14},GLG),1,.5),benY=yazi(hud,Object.assign({fontSize:12.5},GLG),0,.5),nefA=yazi(hud,Object.assign({fontSize:12.5},GLG),0,.5),notY=yazi(hud,Object.assign({fontSize:12.5,fontWeight:'400'},GLG));
 const rozetK=kap(hud),dugK=kap(hud),halka=resim(hud),komboG=new P.Graphics();const DS={};DUG.forEach(([k])=>{if(k!=='kapat'){DS[k]=resim(dugK);DS[k].anchor.set(.5);}});hud.addChild(komboG);
 const okS=resim(fxK),vurB=yazi(fxK,Object.assign({fontSize:18},GLG)),etiket=yazi(fxK,Object.assign({fontSize:27},GLG)),sayiV=yazi(fxK,Object.assign({fontSize:30},GLG)),sayiY=yazi(fxK,Object.assign({fontSize:34},GLG));
 [okS].forEach(s=>s.anchor.set(.5));okS.visible=false;
 const FX={};FXU.forEach(k=>{const s=resim(fxK);s.anchor.set(.5);s.visible=false;FX[k]=s;});const kanB=resim(fxK);kanB.anchor.set(.5);kanB.visible=false;
 /* kıvılcım ve kan damlaları */
 const nokta=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return P.Texture.from(c);})();
 const PAR=[];for(let i=0;i<48;i++){const s=resim(fxK,nokta);s.anchor.set(.5);s.visible=false;PAR.push({s,t:1,m:1,vx:0,vy:0,g:0,b:1});}let parI=0;
 function sac(x,y,n,renk,o){if(sakin)n=n>>1;for(let i=0;i<n;i++){const p=PAR[parI=(parI+1)%PAR.length],a=(o.a||0)+(Math.random()-.5)*(o.y||6.28),v=o.v*(.4+Math.random()*.8);p.t=0;p.m=o.m*(.6+Math.random()*.6);p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;p.g=o.g;p.b=o.b*(.6+Math.random()*.8);p.s.tint=renk;p.s.blendMode=o.isik?P.BLEND_MODES.ADD:P.BLEND_MODES.NORMAL;p.s.position.set(x,y);p.s.visible=true;}}

 function yerlestir(){
  const r=kok.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height)),cs=getComputedStyle(kok),u=parseFloat(cs.paddingTop)||0,a=parseFloat(cs.paddingBottom)||0;
  const o=!!(D&&OGR.includes(D.tip)),cekil=!!(D&&D.tip==='saf');yum=eliBos(D);
  if(w===W&&h===H&&u===ust&&a===alt&&KD===o+'|'+cekil+'|'+yum)return;W=w;H=h;ust=u;alt=a;ogr=o;KD=o+'|'+cekil+'|'+yum;
  app.renderer.resize(W,H);halka.visible=false;dokular.splice(0).forEach(t=>t.destroy(true));
  const cw=Math.min(W,480),x0=(W-cw)/2+10,en=cw-20,bh=Math.round(cl(H*.1,50,82)),ar=8;Y={x0,en,cw};
  /* üst: ad, teslim, vuruş hanesi, mesaj, süre */
  let y=ust+8;const tw=cekil?104:86;V.adEn=en-tw-10;isim.position.set(x0,y+17);yer('teslim',x0+en-tw,y,tw,34,dugmeDoku(tw,34,{r:KOYU,ad:cekil?'Geri çekil':'Teslim',p:14}));
  y+=42;Y.pul=[x0,y,en];y+=17;
  const mh=H<620?46:54;bant.texture=doku(en,mh,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,sa(KR.p2,.5));g.addColorStop(.5,sa(KR.p2,.88));g.addColorStop(1,sa(KR.p2,.5));kutu(x,.75,.75,w-1.5,h-1.5,Math.min(11,YR));x.fillStyle=g;x.fill();x.lineWidth=1;x.strokeStyle=sa(KR.m,.55);x.stroke();});bant.position.set(x0,y);Y.mes=[x0+en/2,y,mh];mesaj.style.wordWrapWidth=en-16;y+=mh+4;
  sure.yer(x0+2,y,en-4,7);y+=15;Y.roz=y;
  /* alt: düğmeler, not, çubuklar */
  let b=H-alt-10;const s3=(en-ar*2)/3,s2=(en-ar)/2;b-=bh;
  if(ogr){yer('vsol',x0,b,s2,bh,dugmeDoku(s2,bh,{r:KIRM,sim:'vurus',y:-1,res:3,ad:'Sol vuruş'}));yer('vsag',x0+s2+ar,b,s2,bh,dugmeDoku(s2,bh,{r:KIRM,sim:'vurus',res:5,ad:'Sağ vuruş'}));gizle('tip');}
  else{yer('vsol',x0,b,s3,bh,dugmeDoku(s3,bh,{r:KIRM,sim:'vurus',y:-1,res:3,ad:'Sol vuruş'}));yer('vsag',x0+(s3+ar)*2,b,s3,bh,dugmeDoku(s3,bh,{r:KIRM,sim:'vurus',res:5,ad:'Sağ vuruş'}));
   V.hafif=dugmeDoku(s3,bh,{r:ALTN,sim:'simsek',res:4,ad:'Hızlı',alt:'−10 nefes'});V.agir=dugmeDoku(s3,bh,{r:ATES,sim:'gurz',res:yum?6:null,ad:'Ağır',alt:'−28 nefes · 2 kat'});yer('tip',x0+s3+ar,b,s3,bh,V.hafif);}
  b-=bh+ar;[['bsol','kalkan','Sol blok',-1],['egil','egil','Eğil',1],['bsag','kalkan','Sağ blok',1]].forEach(([k,sim,ad,yn],i)=>yer(k,x0+(s3+ar)*i,b,s3,bh,dugmeDoku(s3,bh,{r:MAVI,sim,y:yn,res:i,ad})));
  V.h3=doku(s3+8,bh+8,x=>{kutu(x,2.5,2.5,s3+3,bh+3,16);x.lineWidth=4;x.strokeStyle='#ffe08a';x.stroke();});V.h2=ogr?doku(s2+8,bh+8,x=>{kutu(x,2.5,2.5,s2+3,bh+3,16);x.lineWidth=4;x.strokeStyle='#ffe08a';x.stroke();}):V.h3;halka.anchor.set(.5);
  b-=13;notY.position.set(W/2,b);Y.not=en;b-=11;
  const nw=112,nh=44,bx=x0+44;
  if(ogr){b-=20;can.yer(bx,b+4,en-44-42,11);benY.position.set(x0,b+9);canY.position.set(x0+en,b+9);gizle('nefes');}
  else{b-=nh;yer('nefes',x0+en-nw,b,nw,nh,dugmeDoku(nw,nh,{r:KOYU,ad:'Nefeslen',alt:'+40 nefes',altR:'#9fe09f',p:14.5}));const w2=en-nw-10-44-40;can.yer(bx,b+6,w2,11);nef.yer(bx,b+28,w2,9);benY.position.set(x0,b+11);nefA.position.set(x0,b+32);canY.position.set(bx+w2+38,b+11);nefY.position.set(bx+w2+38,b+32);}
  nef.gor(!ogr);nefA.visible=nefY.visible=!ogr;benY.yaz('Can',0xf6ead0,40);if(!ogr)nefA.yaz('Nefes',0xf6ead0,42);
  /* rakip: süre çubuğu ile can çubuğu arasını doldurur */
  Y.taban=b-14;Y.et=Y.roz+62;const boy=Math.min(Y.taban-Y.roz-(ogr?0:22),H*.6);fs=Math.min(boy/463,(cw*1.08)/360);kk=fs/.817;Y.fx=W/2;Y.orta=Y.taban-463*fs*.58;
  golge.texture=doku(200,40,x=>{x.scale(1,.2);const g=x.createRadialGradient(100,100,0,100,100,100);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.6,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,200,200);});golge.anchor.set(.5);golge.position.set(Y.fx,Y.taban-4);golge.width=300*fs;golge.height=52*fs;
  okS.texture=doku(76,56,x=>{x.lineCap=x.lineJoin='round';[['rgba(40,0,0,.75)',15],['#ff5f4a',9]].forEach(([c,l])=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.moveTo(12,28);x.lineTo(62,28);x.moveTo(44,10);x.lineTo(62,28);x.lineTo(44,46);x.stroke();});});
  perde.texture=doku(8,H,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(10,6,3,.78)');g.addColorStop(.2,'rgba(10,6,3,.12)');g.addColorStop(.55,'rgba(10,6,3,0)');g.addColorStop(.74,'rgba(10,6,3,.55)');g.addColorStop(1,'rgba(10,6,3,.9)');x.fillStyle=g;x.fillRect(0,0,w,h);});perde.x=-PAY;perde.width=W+PAY*2;perde.height=H+PAY;
  if(arkaRT)arkaRT.destroy(true);arkaRT=P.RenderTexture.create({width:W+PAY*2,height:H+PAY*2,resolution:Math.min(DPR,1.5)});arka.texture=arkaRT;
  kizil.texture=doku(128,128,x=>{const g=x.createRadialGradient(64,64,26,64,64,90);g.addColorStop(0,'rgba(190,10,8,0)');g.addColorStop(.55,'rgba(200,12,8,.42)');g.addColorStop(1,'rgba(220,14,8,.95)');x.fillStyle=g;x.fillRect(0,0,128,128);});kizil.width=W;kizil.height=H;
  flas.width=W;flas.height=H;
  yer('kapat',0,0,1,1,null);V.sKey=null;V.imza=null;V.rKey=null;fonYer();siraYer();seyYer();}
 function yer(k,x,y,w,h,t){const b=B[k];b.style.setProperty('left',x+'px','important');b.style.setProperty('top',y+'px','important');b.style.setProperty('width',w+'px','important');b.style.setProperty('height',h+'px','important');if(DS[k]&&t){DS[k].texture=t;DS[k].position.set(x+w/2,y+h/2);DS[k].visible=true;}Y['b_'+k]=[x,y,w,h];b.hidden=false;}
 function gizle(k){B[k].hidden=true;if(DS[k])DS[k].visible=false;}

 /* ---- sahne: arka plan, seyirci, bekleyen manga ---- */
 const SH={fon:null,par:.8,sey:false,sira:[],set:null};
 function ortele(s,w,h){const t=s.texture;if(!t||t===P.Texture.EMPTY)return;const k=Math.max(w/t.width,h/t.height);s.scale.set(k);}
 function fonYer(){fon.anchor.set(.5,.45);ortele(fon,W*1.05+PAY*2,H*1.05+PAY*2);fon.position.set(W/2,H*.45);arkaKirli=true;}
 let seyT={};
 function seyYer(){[['coskulu',seyA],['sonuk',seyB]].forEach(([k,s])=>{if(seyT[k]){seyT[k].destroy(true);seyT[k]=null;}s.texture=P.Texture.EMPTY;s.visible=false;const r=SH.sey&&RES.get(`kart/arka/sey_${k}.jpg`);if(!r||!r.t)return;const h=Math.round(H*.26),c=document.createElement('canvas');c.width=Math.ceil(W);c.height=h;const x=c.getContext('2d'),q=Math.max(W*1.04/r.im.width,h/r.im.height);x.drawImage(r.im,(W-r.im.width*q)/2,(h-r.im.height*q)*.3,r.im.width*q,r.im.height*q);x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,h);g.addColorStop(.5,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,h);seyT[k]=s.texture=new P.Texture(new P.BaseTexture(c));s.width=W;s.height=h;});arkaKirli=true;}
 function siraYer(){siraK.removeChildren().forEach(s=>s.destroy());const h=H*.2,t=H*.4;SH.sira.forEach(([u,x])=>yukle(u,tx=>{if(!SH.sira.some(q=>q[0]===u&&q[1]===x)||siraK.children.some(s=>s.__x===x))return;const s=resim(siraK,tx);s.__x=x;s.anchor.set(.5,1);s.scale.set(h/tx.height);s.position.set(W*x/100,t);s.tint=0x8e8e8e;arkaKirli=true;}));}
 function sahneOku(d){const f=fonSec(d);SH.fon=f[0];SH.par=f[1];SH.sey=f[2];SH.sira=mangaSec(d);SH.set=kiyafet(d);}
 const pozU=k=>`kart/duel/${SH.set}_${k}.webp`;
 function pozT(k){const r=RES.get(pozU(k));return r&&r.t;}

 /* ---- olaylar: durum değişince ne oynayacak ---- */
 let kayA=0,kayB=0,zaman=0,sars=0,sarsG=0,donma=0,olay=null,izler=[],gecis=null,poz=0,pozSira=[],pozTm=0,sonTur=-1,sonHamle=null,sonAnim=-1,secT=0,basili=null,basT=0,saatBek=false,goster=false,imzaT=0,say={v:9,y:9,e:9},kirV=0;
 const UZ={};
 function kayma(k){if(k!==2&&k!==3)return 0;const u=pozU(k);if(UZ[u]==null){let n=300;try{const im=RES.get(u).im,c=document.createElement('canvas');c.width=180;c.height=118;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,180,118);const a=x.getImageData(0,0,180,118).data;n=0;for(let i=0;i<180;i++)for(let j=0;j<118;j++)if(a[(j*180+i)*4+3]>70){n=Math.max(n,Math.abs(i-90)*4+4);}}catch(e){}UZ[u]=n;}
  const t=Math.max(0,UZ[u]-(W/2-8)/fs);return k===2?t:-t;}
 function pozaGec(k,ms){if(k===poz||!pozT(k))return k===poz;figB.texture=golB.texture=figA.texture;kayB=kayA;poz=k;figA.texture=golA.texture=pozT(k);kayA=kayma(k);gecis={t:0,m:ms||.2};return true;}
 const metin=(d,s)=>{s=String(s||'');return eliBos(d)?KEL.reduce((a,[r,t])=>a.replace(r,t),s):s;};
 const nokt=(x,y)=>[Y.fx+(x-150)*kk,Y.taban+(y-331)*kk];
 const YAY={sol:[[10,40],[120,10],[250,230]],sag:[[290,40],[180,10],[50,230]],ust:[[150,-40],[185,110],[150,300]],vsol:[[-10,70],[140,120],[300,250]],vsag:[[310,70],[160,120],[0,250]]};
 function izAt(k,renk,w,kes){izler.push({p:YAY[k].map(q=>nokt(q[0],q[1])),renk,w:w*kk,kes:kes||1,t:0});}
 /* altın hediye kılıcı (oyun_96): darbenin izi altın rengidir, güce etkisi yok */
 const altin=d=>{try{const w=S.donanim&&S.donanim.silah;return !!(w&&w.hd&&!d.yumruk&&!d.silahsiz&&!ogr);}catch(e){return false;}};
 function oynat(d){const A=d.anim,H=HAMLE2[A.h]||{},biz=A.c==='vsol'||A.c==='vsag',vur=A.vur>0;olay={t:0,A,yon:A.c==='vsol'?1:-1,sal:false,geri:false};
  if(H.k==='sal'&&(A.t==='yedi'||A.t==='takas'||A.t==='blok')){olay.sal=true;pozaGec(POZ[A.h],.06);izAt(A.h,0xffe2a0,10,A.t==='blok'?.5:1);
   if(A.t==='blok'){const q=nokt(A.h==='sol'?70:A.h==='sag'?230:150,A.h==='ust'?40:120);sac(q[0],q[1],16,0xffc860,{v:260,m:.45,g:500,b:.3,isik:1});patlat('blok',q[0],q[1],150*kk,.6);sarsil(4,.2);}}
  if(biz&&(vur||A.t==='blok')){izAt(A.c,altin(d)?0xffbe1a:vur?0xffd890:0xb8d0f0,altin(d)?15:9,vur?1:.5);if(altin(d)){const q=nokt(150,130);sac(q[0],q[1],18,0xffc832,{v:300,m:.6,g:380,b:.32,isik:1});}if(vur){olay.geri=true;pozaGec(7,.06);const q=nokt(150,130);patlat('vurus',q[0],q[1],140*kk,.55);patlat('kan',q[0]+34*kk*olay.yon,q[1]+14*kk,115*kk,.8,olay.yon);sac(q[0],q[1],12,0xa3140c,{a:olay.yon>0?-.3:3.4,y:1.8,v:240,m:.6,g:620,b:.3});sarsil(A.vur>1?7:4,.25);donma=A.vur>1&&!sakin?.07:0;}else{const q=nokt(150,130);patlat('blok',q[0],q[1],150*kk,.6);sac(q[0],q[1],12,0xffc860,{v:240,m:.4,g:500,b:.3,isik:1});}}
  if(A.yedi>0){sarsil(11,.35);flas.alpha=sakin?.12:.34;kanB.__t=0;kanB.visible=true;}
  const L={isabet:['İSABET!',0xffe07a],denge:['DENGESİ BOZULDU',0xf2c75c],kir:['GARD KIRILDI!',0xffb050],blok:[biz?'RAKİP BLOKLADI':'BLOKLADIN',0xc8dcf0],yedi:['DARBE YEDİN',0xff7a68],nefes:['NEFESLENDİN',0x9fe09f]}[A.etk||{vur:'isabet',takas:'isabet',yedi:A.yedi>0?'yedi':'',blok:'blok'}[A.t]||''];
  etiket.yaz(L?L[0]:'',L?L[1]:0xffffff,Y.en);sayiV.yaz(vur?`−${A.vur} darbe`:'',0xffe9a8);sayiY.yaz(A.yedi>0?`−${A.yedi} can`:'',0xff6a58);say={v:0,y:0,e:0};}
 function patlat(k,x,y,w,m,yn){const s=FX[k],r=RES.get(`kart/duel/fx/${k}.webp`);if(!r||!r.t)return;s.texture=r.t;s.position.set(x,y);s.__k=w/r.t.width;s.__y=yn<0?-1:1;s.__t=0;s.__m=m;s.visible=true;}
 function sarsil(g,s){if(sakin)return;sarsG=g;sars=s;V.ss=s;}

 /* ---- durumu oku: yalnız "kirli" iken ---- */
 function oku(){const d=mevcut();if(!d||d!==D)return;
  const sec=d.faz==='sec'&&!d.bitti,A=d.faz==='sonuc'?d.anim:null,HM=HAMLE2[d.hamle]||HAMLE2.sol;
  if(d.bitti){hud.visible=false;sonuc.visible=!(d.s134&&Date.now()-d.s134<2000);/* sonuç penceresi (oyun_12) gelecekse aynı yazı burada da çıkmasın */okS.visible=vurB.visible=false;FX.yildiz.visible=false;pozSira=[d.zafer?7:1];pozTm=0;sonucCiz(d);DUG.forEach(([k])=>{B[k].hidden=k!=='kapat';});return;}
  hud.visible=true;sonuc.visible=false;B.kapat.hidden=true;
  if(sec&&(d.tur!==sonTur||d.hamle!==sonHamle)){const yeni=d.tur!==sonTur;sonTur=d.tur;sonHamle=d.hamle;secT=0;olay=null;let n=POZ[d.hamle]||1;pozSira=yeni?[1,n]:[n];pozTm=0;basili=null;if(yeni){saatBek=true;[etiket,sayiV,sayiY].forEach(q=>{q.visible=false;});}}
  if(A&&sonAnim!==d.tur){sonAnim=d.tur;pozSira=[];oynat(d);}
  /* üst bilgiler */
  isim.yaz(d.ad,0xfff0d0,V.adEn);pullar(d);
  let m,renk,ip='';
  let ok=null;
  if(A){m=metin(d,A.m);renk={vur:0x9be8a6,yedi:0xff9a88,blok:0xc8dcf0,takas:0xffc070,bos:0xeadfc6}[A.t]||0xeadfc6;}
  else{let gor=true;try{if(HM.k==='sal'&&window.__ok153)gor=window.__ok153.ipucuVar(d);}catch(e){}
   m=HM.k==='sal'&&!gor?'Saldırıyor — duruşuna bak!':metin(d,HM.m).replace(/[⟵⟶⬇]/g,'').trim();if(d.fake156&&HM.k==='sal')m='ALDATTI! '+m;renk={sal:0xff8468,kor:0xa8ccff,acik:0xffdc5a}[HM.k];
   ip=HM.k==='sal'?(gor?(HM.dogru==='egil'?'Eğil!':'Doğru tarafı blokla'):metin(d,'Kılıcın yönüne bak')):HM.k==='kor'?(HM.acik==='vsol'?'Kalkan sağda, soldan vur':'Kalkan solda, sağdan vur'):'Şimdi vur!';if(HM.k==='sal'&&gor)ok=d.hamle;}
  const bz=sec&&d.karsi&&d.hamle==='acik';if(bz){m='DENGESİ BOZUK!';ip='Şimdi vur!';}
  const mb=Y.mes;mesaj.style.fontSize=A?16.5:20;mesaj.style.lineHeight=A?20:23;mesaj.yaz(m,renk);const sn=mb[2]-(ip?22:6);if(mesaj.height-12>sn)mesaj.scale.set(sn/(mesaj.height-12));if(mesaj.width>Y.en-8)mesaj.scale.set(mesaj.scale.x*(Y.en-8)/mesaj.width);
  mesaj.position.set(mb[0],mb[1]+(ip?mb[2]*.38:mb[2]/2));ipucu.yaz(ip,0xe8d8b4);ipucu.position.set(mb[0],mb[1]+mb[2]-12);
  okS.visible=!!ok;if(ok){okS.rotation=ok==='sol'?Math.PI:ok==='sag'?0:Math.PI/2;okS.__p=ok==='sol'?[Math.max(46,Y.fx-168*fs),Y.orta]:ok==='sag'?[Math.min(W-46,Y.fx+168*fs),Y.orta]:[Math.min(W-40,Y.fx+120*fs),Y.et+12];okS.__y=ok;}
  vurB.visible=false;FX.yildiz.visible=false;if(bz){const r=RES.get('kart/duel/fx/yildiz.webp');if(r&&r.t){const s=FX.yildiz;s.texture=r.t;s.visible=true;s.alpha=1;s.scale.set(130*kk/r.t.width);}}
  /* çubuklar ve not */
  V.can=cl(d.can/Math.max(1,d.canMax),0,1);can.d.tint=V.can<.35?0xe0503c:0x7bd48f;canY.yaz(Math.round(d.can),0xf6ead0,36);
  if(!ogr){const nm=d.nefesMax||100,nv=d.nefes==null?nm:d.nefes;V.nef=cl(nv/nm,0,1);nef.d.tint=nv<=0?0xc8402c:V.nef<.35?0xe0a840:0x5aa8e0;nefY.yaz(Math.round(nv),0xf6ead0,36);V.agirYok=nv<28;}
  let n='',nr=0xe6d7b2;
  if(ogr)n='Sol/sağ: ekranda gördüğün taraf. Bloklarsan dengesi bozulur, sonra vur.';
  else if(d.nefes!=null&&d.nefes<=0){n='Bitkinsin! Darbelerin zayıf, ağır vuruş yok. Nefeslen.';nr=0xff9a88;}
  else if(d.yorgunNot&&d.tur<=2){n=d.yorgunNot;nr=0xe8c070;}
  else{try{const K=kalkanVar()?kalkan():null;n=`${K?K.ad:'Kalkansız'} · çubuk kızarmadan karşılık ver`;}catch(e){}}
  if(A&&!ogr&&V.can<.6){n=V.can<.15?'Gözün şişti, ayakta zor duruyorsun.':V.can<.35?'Dudağın patladı, ağzında kan tadı var.':'Gözünün altı morarmaya başladı.';nr=0xe8a090;}
  notY.yaz(n,nr,Y.not);rozetler(d);
  /* düğmeler */
  const agir=!ogr&&UI&&UI.dv177==='agir';if(!ogr){DS.tip.texture=agir?V.agir:V.hafif;B.tip.setAttribute('aria-label',agir?'Vuruş türü: Ağır. Değiştir':'Vuruş türü: Hızlı. Değiştir');}
  komboG.clear();if(!ogr&&!agir&&d.kombo){const q=Y.b_tip;for(let i=0;i<3;i++){komboG.beginFill(i<d.kombo?0xffd24a:0x3a2712);komboG.drawCircle(q[0]+q[2]-12-i*10,q[1]+12,3.6);komboG.endFill();}}
  let par=A&&A.c;if(!A&&d.tip==='ogretici')par=HM.k==='sal'?HM.dogru:HM.k==='kor'?HM.acik:'vsag';
  halka.visible=!!(par&&DS[par]&&DS[par].visible&&par!=='nefes');if(halka.visible){halka.texture=ogr&&par[0]==='v'?V.h2:V.h3;halka.position.copyFrom(DS[par].position);}V.par=sec?par:null;
  ['bsol','egil','bsag','vsol','vsag','tip','nefes'].forEach(k=>{if(ogr&&(k==='tip'||k==='nefes'))return;B[k].disabled=!sec;DS[k].alpha=sec||(A&&A.c===k)?1:.42;});
  DUG.forEach(([k])=>{if(k!=='kapat')B[k].hidden=ogr&&(k==='tip'||k==='nefes');});
  const sy=m+(ip?' '+ip:'')+` Can ${Math.round(d.can)}, rakibe kalan darbe ${d.kalan}.`;if(durumYazi.textContent!==sy)durumYazi.textContent=sy;}
 function pullar(d){const [x,y,w]=Y.pul,g=d.gerek||1,k=Math.max(0,d.kalan);canliG.clear();const cok=g>16,wy=cok?w-46:w;pulYazi.yaz(cok?`${k}/${g}`:'',0xf6ead0);pulYazi.position.set(x+w,y+5);
  if(cok){canliG.beginFill(0x1c120a,.82);canliG.drawRoundedRect(x,y,wy,10,4);canliG.endFill();canliG.beginFill(0xd8452f);canliG.drawRoundedRect(x+1.5,y+1.5,Math.max(4,(wy-3)*Math.min(1,k/g)),7,3);canliG.endFill();return;}
  const a=4,pw=(w-a*(g-1))/g;for(let i=0;i<g;i++){canliG.lineStyle(1,0x120a05,.9);canliG.beginFill(i<k?0xd8452f:0x2a1a10,i<k?1:.75);canliG.drawRoundedRect(x+i*(pw+a),y,pw,10,3);canliG.endFill();}}
 function rozetler(d){const L=[];if(!ogr){let w=null;try{w=S.donanim&&S.donanim.silah;}catch(e){}if(w&&SIL.includes(w.t))L.push(['sil_'+w.t,w.hd&&w.ad||(typeof SILAHLAR!=='undefined'&&SILAHLAR[w.t]||{}).ad||w.t]);if(KISI[d.kisi280])L.push(['tip_'+d.kisi280,KISI[d.kisi280]]);if(d.yaraKol280)L.push(['yara_'+d.yaraKol280,(d.yaraKol280==='sol'?'Sol':'Sağ')+' kol yaralı',1]);if(d.silahsiz)L.push([null,'Silahsız',1]);if(d.zirhsiz)L.push([null,'Zırhsız',1]);}
  const key=L.map(q=>q[1]).join('|')+L.filter(q=>q[0]&&(RES.get(`kart/duel/ik/${q[0]}.webp`)||{}).t).length;if(V.rKey===key)return;V.rKey=key;rozetK.removeChildren().forEach(s=>s.destroy({children:true,texture:true,baseTexture:true}));
  let rx=0,ry=0;L.forEach(([u,ad,kr],i)=>{const r=u?yukle(`kart/duel/ik/${u}.webp`,()=>{kirli=true;}):null,c=document.createElement('canvas'),x=c.getContext('2d');x.font=`700 12.5px ${FONT}`;const sol=u?27:9,w=Math.ceil(x.measureText(ad).width)+sol+10,h=25;c.width=w*DPR;c.height=h*DPR;x.scale(DPR,DPR);kutu(x,.75,.75,w-1.5,h-1.5,10);x.fillStyle='rgba(22,14,8,.84)';x.fill();x.lineWidth=1.2;x.strokeStyle=kr?'#c85a4a':'rgba(217,180,90,.65)';x.stroke();x.font=`700 12.5px ${FONT}`;x.textBaseline='middle';x.fillStyle=kr?'#ffb8aa':'#f3e2b8';x.fillText(ad,sol,h/2+.5);if(r&&r.t)x.drawImage(r.im,6,3.5,18,18);
   const s=resim(rozetK,new P.Texture(new P.BaseTexture(c,{resolution:DPR})));if(rx&&rx+w>Y.en){rx=0;ry+=28;}s.position.set(Y.x0+rx,Y.roz+ry);rx+=w+6;});Y.et=Y.roz+ry+(L.length?62:36);}
 /* sonuç paneli */
 function sonucCiz(d){const L=(d.kayit||[]).slice(0,4).map(s=>metin(d,s)),key=[d.zafer,d.sonMetin,L.join('|'),W,H].join('¦');if(V.sKey===key)return;V.sKey=key;sonuc.removeChildren().forEach(s=>s.destroy({children:true,texture:true,baseTexture:true}));
  const en=Math.min(W-24,440),ic=en-32,bh=54;const T=(s,o)=>{const t=yazi(sonuc,Object.assign({align:'center',wordWrap:true,wordWrapWidth:ic},o),.5,0);t.yaz(s);return t;};
  const zemin=resim(sonuc),bas=T(d.zafer?'Zafer!':'Yenilgi',{fontSize:32,fill:d.zafer?0xffdc6a:0xff8a78}),ad=T(d.ad,{fontSize:15,fontWeight:'400',fill:0xd8c69c});
  let p=17,met,log,h;const maks=H*.6;do{if(met){met.destroy(true);log.destroy(true);}met=T(d.sonMetin||'',{fontSize:p,lineHeight:p*1.38,fontWeight:'400'});log=T(L.join('\n'),{fontSize:p-4,lineHeight:(p-4)*1.5,fontWeight:'400',fill:0xbfae88});h=18+40+24+met.height+6+log.height+14+bh+16;p-=1;}while(h>maks&&p>=12);
  const x=(W-en)/2,y=H-alt-14-h;zemin.texture=(()=>{const c=document.createElement('canvas');c.width=en*DPR;c.height=h*DPR;const q=c.getContext('2d');q.scale(DPR,DPR);kutu(q,1.5,1.5,en-3,h-3,16);const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,sa(KR.p1,.96));g.addColorStop(1,sa(KR.p2,.98));q.fillStyle=g;q.fill();q.lineWidth=2;q.strokeStyle=d.zafer?KR.m:'#b04a38';q.stroke();
   const by=h-bh-16;kutu(q,16,by,ic,bh,13);const g2=q.createLinearGradient(0,by,0,by+bh);g2.addColorStop(0,KR.m);g2.addColorStop(1,KR.mk);q.fillStyle=g2;q.fill();q.lineWidth=1.5;q.strokeStyle='#ffe0a0';q.stroke();q.fillStyle='#1d1106';q.font=`700 18px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillText('Devam et',en/2,by+bh/2);return new P.Texture(new P.BaseTexture(c,{resolution:DPR}));})();
  zemin.position.set(x,y);let yy=y+12;bas.position.set(W/2,yy);yy+=44;ad.position.set(W/2,yy);yy+=26;met.position.set(W/2,yy);yy+=met.height+2;log.position.set(W/2,yy);yer('kapat',x+16,y+h-bh-16,ic,bh,null);Y.sonY=y;
  durumYazi.textContent=(d.zafer?'Zafer! ':'Yenilgi. ')+(d.sonMetin||'');}

 /* ---- tek döngü ---- */
 const imza=d=>d.faz+d.tur+d.hamle+'|'+d.can+'|'+d.kalan+'|'+d.nefes+'|'+d.kombo+'|'+(UI&&UI.dv177)+'|'+d.bitti+'|'+(d.sonMetin||'').length+'|'+(d.anim?d.anim.m:'');
 function kare(){
  const dt0=Math.min(.05,app.ticker.elapsedMS/1000),d=D;let dt=dt0;if(donma>0){donma-=dt0;dt=0;}zaman+=dt;
  if(kuyruk.length){const t=performance.now();do kuyruk.shift()();while(kuyruk.length&&performance.now()-t<(goster?3:8));}
  if(!d||mevcut()!==d){return;}
  imzaT+=dt0;if(imzaT>.25){imzaT=0;const i=imza(d);if(i!==V.imza){V.imza=i;kirli=true;}if(kok.clientWidth!==W||kok.clientHeight!==H){yerlestir();kirli=true;}}
  if(kirli){kirli=false;oku();}
  /* ilk görünüş: resim hazır olunca başla, ilk turun süresi o an sayılsın */
  if(!goster)V.bek=(V.bek||0)+dt0;
  if(!goster&&pozT(1)&&(V.bek>4||(fon.__u===SH.fon&&[2,3,4,5,6,7].every(pozT)))){V.bek=0;goster=true;pozaGec(1,.01);figK.alpha=0;secT=0;}
  if(goster&&figK.alpha<1)figK.alpha=Math.min(1,figK.alpha+dt0*5);golge.alpha=figK.alpha;
  secT+=dt;
  /* duruş sırası */
  if(goster&&pozSira.length){pozTm-=dt;if(pozTm<=0){const k=pozSira[0];if(pozaGec(k,k===1?.12:.22)){pozSira.shift();pozTm=.13;}}}
  if(gecis){gecis.t+=dt;const u=cl(gecis.t/gecis.m,0,1);figA.alpha=u;figB.alpha=u<.5?1:1-(u-.5)*2;if(u>=1){gecis=null;figB.alpha=0;}}
  /* süre oyuncunundur: saat, rakibin hamlesi ekranda tam belirince işlemeye başlar (hazır duruş ve geçiş süreden yemez) */
  if(saatBek&&goster&&((!pozSira.length&&!gecis)||secT>1)){saatBek=false;if(!d.bitti&&d.faz==='sec')try{duelloSaat();}catch(e){}}
  golA.alpha=figA.alpha*.34;golB.alpha=figB.alpha*.34;golB.visible=figB.visible=figB.alpha>0;
  /* gövde hareketi */
  let x=0,y=0,s=1,r=0,sy=1,parla=0;const sal=!d.bitti&&d.faz==='sec'&&(HAMLE2[d.hamle]||{}).k==='sal';
  if(!sakin){sy+=Math.sin(zaman*2.6)*.007;if(sal){const g=cl(secT/.5,0,1);s+=.02*g+Math.sin(zaman*5)*.009*g;r+=Math.sin(zaman*4.2)*.008*g;}else if(d.karsi&&d.hamle==='acik')r+=Math.sin(zaman*3.1)*.035;}
  if(d.bitti&&d.zafer&&poz===7){V.cok=Math.min(1,(V.cok||0)+dt0*1.6);const c=cikis(V.cok);sy*=1-.07*c;r+=.05*c;}else V.cok=0;
  if(olay){olay.t+=dt;const t=olay.t;if(olay.sal){const u=cl(t/.42,0,1),k=u<.3?cikis(u/.3):1-cikis((u-.3)/.7);y+=16*k;s+=.2*k;}if(olay.geri){const u=cl(t/.5,0,1),k=u<.25?u/.25:1-cikis((u-.25)/.75);x+=20*k*olay.yon;r+=.09*k*olay.yon;s-=.05*k;parla=1-cl(t/.28,0,1);}}
  const td=karis(255,96,parla)|0,ti=(255<<16)|(td<<8)|(karis(255,70,parla)|0);figA.tint=figB.tint=ti;
  const oy=d.bitti&&Y.sonY?Math.min(Y.taban,Y.sonY-6):Y.taban,ks=d.bitti&&Y.sonY?Math.min(fs,(Y.sonY-ust-16)/470):fs;
  figK.position.set(Y.fx+x,oy+y);figK.rotation=r;figK.scale.set(ks*s,ks*s*sy);figA.x=kayA;figB.x=kayB;golA.position.set(kayA+5,9);golB.position.set(kayB+5,9);golge.position.set(Y.fx+x*.6+(gecis?karis(kayB,kayA,cl(gecis.t/gecis.m,0,1)):kayA)*ks,oy-4);
  /* kılıç izleri */
  izG.clear();for(let i=izler.length-1;i>=0;i--){const z=izler[i];z.t+=dt;const u=z.t/.42;if(u>=1){izler.splice(i,1);continue;}const bas=Math.min(1,u/.42)*z.kes,son=cl((u-.3)/.7,0,1)*z.kes,al=1-cl((u-.45)/.55,0,1);if(bas-son<.02)continue;
   [[1.9,.28,z.renk],[.8,.95,0xffffff]].forEach(([g,a,c])=>{const S1=[],S2=[];for(let j=0;j<=16;j++){const v=j/16,t=karis(son,bas,v),q=1-t,p=z.p,px=q*q*p[0][0]+2*q*t*p[1][0]+t*t*p[2][0],py=q*q*p[0][1]+2*q*t*p[1][1]+t*t*p[2][1];let dx=2*q*(p[1][0]-p[0][0])+2*t*(p[2][0]-p[1][0]),dy=2*q*(p[1][1]-p[0][1])+2*t*(p[2][1]-p[1][1]);const l=Math.hypot(dx,dy)||1,w=z.w*g*Math.sin(Math.PI*Math.pow(v,1.7))*.7;S1.push(px-dy/l*w,py+dx/l*w);S2.unshift(px+dy/l*w,py-dx/l*w);}
    const N=[];for(let j=0;j<S2.length;j+=2)N.push(S2[j],S2[j+1]);izG.beginFill(c,a*al);izG.drawPolygon(S1.concat(N));izG.endFill();});}
  /* efekt resimleri, damlalar, sayılar */
  for(const k of ['vurus','blok','kan']){const f=FX[k];if(!f.visible)continue;f.__t+=dt;const u=f.__t/f.__m;if(u>=1){f.visible=false;continue;}f.alpha=u<.2?u/.2:1-(u-.2)/.8;const q=f.__k*(u<.2?karis(.5,1.08,u/.2):karis(1.08,1.2,(u-.2)/.8));f.scale.set(q*f.__y,q);}
  if(kanB.visible){const r2=RES.get('kart/duel/fx/kan.webp');kanB.__t+=dt;const u=kanB.__t/.8;if(u>=1||!r2||!r2.t)kanB.visible=false;else{kanB.texture=r2.t;kanB.position.set(W*.2,Y.taban-40);kanB.alpha=(1-u)*.95;const q=W*.36/r2.t.width*karis(.7,1.15,cikis(u));kanB.scale.set(-q,q);}}
  for(const p of PAR){if(!p.s.visible)continue;p.t+=dt;const u=p.t/p.m;if(u>=1){p.s.visible=false;continue;}p.vy+=p.g*dt;p.s.x+=p.vx*dt;p.s.y+=p.vy*dt;p.s.alpha=1-u*u;p.s.scale.set(p.b*(1-u*.5));}
  const sa=(q,t,x,y,m)=>{if(!q.visible)return;const u=t/m;if(u>=1){q.visible=false;return;}const b=q.__s||(q.__s=1),z=u<.14?karis(.4,1.18,u/.14):u<.24?karis(1.18,1,(u-.14)/.1):1;q.position.set(x,y-u*26);q.scale.set(z*b);q.alpha=u>.7?1-(u-.7)/.3:1;};
  say.e+=dt;say.v+=dt;say.y+=dt;sa(etiket,say.e,W/2,Y.et,1.1);sa(sayiV,say.v,Y.fx,Y.orta-20*kk,1.05);sa(sayiY,say.y,Y.x0+70,Y.taban-54,1.1);
  if(okS.visible){const g=okS.__y,n=Math.sin(zaman*9)*5;okS.position.set(okS.__p[0]+(g==='sol'?-n:g==='sag'?n:0),okS.__p[1]+(g==='ust'?n:0));okS.alpha=cl((secT-.12)*6,0,1);}
  if(vurB.visible){vurB.position.set(W/2,Y.et-4);const q=1+Math.sin(zaman*11)*.05;vurB.scale.set(q);}
  if(FX.yildiz.visible)FX.yildiz.position.set(Y.fx,Y.taban-405*fs+Math.sin(zaman*3)*4);
  /* göstergeler */
  if(!d.bitti){let v=0;if(d.faz==='sec'){v=d.basla?cl(1-(Date.now()-d.basla)/(d.sure*1000),0,1):1;if(document.getElementById('tk191')||!goster||saatBek)v=1;}sure.v=sure.h=v;sure.ciz(v,0);{/* kırmızı: artık blok kırılır ya da rakip karşılar (duelloGec) */let es=.3;try{if(!ogr){const hk=HAMLE2[d.hamle].k;es=hk==='sal'&&d.hamle!=='ust'?1-blokTutar(d):hk==='acik'&&!d.karsi?rakipBlok(d):.15;}}catch(e){}sure.d.tint=v<es?0xff2a1a:0xffb648;}
   can.ciz(V.can,dt0);if(!ogr)nef.ciz(V.nef,dt0);
   for(const k in DS){const q=DS[k];if(!q.visible)continue;q.scale.set(basili===k?.95:Math.min(1,q.scale.x+dt0*.6));}if(basili){basT+=dt0;if(basT>.16)basili=null;}
   if(halka.visible&&V.par)halka.alpha=.65+.35*Math.sin(zaman*7);else halka.alpha=1;}
  const kn=d.bitti?0:Math.pow(1-(V.can==null?1:V.can),1.5);kirV+=(kn-kirV)*Math.min(1,dt0*6);kizil.alpha=kirV*(kn>.45&&!sakin?.82+.18*Math.sin(zaman*5.5):1);kizil.visible=kizil.alpha>.01;
  if(flas.alpha>0)flas.alpha=Math.max(0,flas.alpha-dt0*.85);flas.visible=flas.alpha>0;
  /* arka plan ve sarsıntı */
  if(SH.sey){const kotu=d.bitti?!d.zafer:V.can<.4;if(V.kotu!==kotu){V.kotu=kotu;arkaKirli=true;}seyA.visible=!kotu&&!!seyT.coskulu;seyB.visible=kotu&&!!seyT.sonuk;seyA.alpha=.88;seyB.alpha=.7;}
  if(arkaKirli&&arkaRT){arkaKirli=false;app.renderer.render(ham,{renderTexture:arkaRT,clear:true});}
  der.hazirla(SH.fon);der.kare(zaman);
  /* telefon yetişemezse çözünürlük kademe kademe iner: önce akıcılık */
  if(goster){V.fk=(V.fk||0)+1;V.ft=(V.ft||0)+app.ticker.elapsedMS;if(V.ft>2500){const f=V.fk*1000/V.ft;V.fk=V.ft=0;if(f<45&&V.ilk&&coz>1){coz=Math.max(1,coz-.5);app.renderer.resolution=coz;app.renderer.resize(W,H);}V.ilk=1;}}
  if(sars>0){sars-=dt0;const g=sarsG*cl(sars/V.ss,0,1);dunya.position.set(Math.sin(zaman*83)*g,Math.cos(zaman*71)*g*.6);}else if(dunya.x||dunya.y)dunya.position.set(0,0);
 }
 function derKur(){
  const ge=new P.Geometry().addAttribute('aVertexPosition',[0,0,1,0,1,1,0,1],2).addIndex([0,1,2,0,2,3]);
  const u={r:P.Texture.EMPTY,d:P.Texture.EMPTY,k:[0,0],f:[0,0,1,1],t:0,at:0};
  const m=new P.Mesh(ge,P.Shader.from('precision highp float;attribute vec2 aVertexPosition;uniform mat3 translationMatrix,projectionMatrix;varying vec2 v;void main(){v=aVertexPosition;gl_Position=vec4((projectionMatrix*translationMatrix*vec3(aVertexPosition,1.)).xy,0.,1.);}',
   'precision highp float;varying vec2 v;uniform sampler2D r,d;uniform vec2 k;uniform vec4 f;uniform float t,at;void main(){float h=1.,o=1.,b=-1.;vec2 s=v;for(int i=0;i<=12;i++){h=1.-float(i)/12.;s=v-k*(h-.62);float q=texture2D(d,(s-f.xy)*f.zw).r;if(q>=h){float a=q-h,c=max(o-b,0.);if(i>0){h=mix(h,o,a/(a+c+1e-4));s=v-k*(h-.62);}break;}o=h;b=q;}vec3 c=texture2D(r,s).rgb;float e=texture2D(d,(s-f.xy)*f.zw).b;c+=c*e*(.14+.15*sin(t*9.+s.x*30.)+.1*sin(t*23.+s.x*50.))*vec3(1.25,1.,.7);gl_FragColor=vec4(c,1.);}',u));
  m.visible=false;let ad=null,doku=null;const D8=()=>window.__dr98;
  return {m,hazirla(yol){const q=D8(),a=q?q.ad(yol):'';if(a===ad)return;ad=a;if(doku){doku.destroy(true);doku=null;}if(!a)return;q.harita(q.T[a][0]).then(h=>{if(ad!==a||bitik)return;doku=P.Texture.from(h.c);}).catch(()=>{});},
   kare(z){const q=D8();m.visible=!!(doku&&arkaRT&&fon.__u===SH.fon&&q&&q.acik()&&fon.width>2);if(!m.visible)return;const w=W+PAY*2,h=H+PAY*2;m.position.set(-PAY,-PAY);m.scale.set(w,h);u.r=arkaRT;u.d=doku;u.t=z%900;
    u.f=[(fon.x-fon.width*fon.anchor.x+PAY)/w,(fon.y-fon.height*fon.anchor.y+PAY)/h,w/fon.width,h/fon.height];
    /* rakip hamle yaptıkça kamera da hafifçe kayar; kaydırma payın içinde kalır */const G2=PAY*1.5;u.k=[Math.sin(z*.55)*G2/w,Math.sin(z*.37+1)*G2*.45/h];}};
 }
 /* çizim de güvenlik ağının içinde: bir hata oyunu dondurmaz, tuval yeniden kurulur */
 app.ticker.remove(app.render,app);
 app.ticker.add(()=>{try{kare();if(!KAPALI)app.render();}catch(e){if(window.console)console.error('dl30 kare',e);yenidenKur();}});

 function ac(d){
  if(D!==d){D=d;olay=null;izler=[];pozSira=[];gecis=null;poz=0;sonTur=sonAnim=-1;sonHamle=null;basili=null;goster=false;V.bek=0;saatBek=false;sars=0;donma=0;kirV=0;V.sKey=V.rKey=V.imza=null;Y.sonY=0;say={v:9,y:9,e:9};[etiket,sayiV,sayiY,kanB,okS,vurB].forEach(s=>{s.visible=false;});for(const k in FX)FX[k].visible=false;PAR.forEach(p=>{p.s.visible=false;});
   figA.texture=figB.texture=golA.texture=golB.texture=P.Texture.EMPTY;figA.alpha=1;figB.alpha=0;flas.alpha=0;can.v=can.h=cl(d.can/Math.max(1,d.canMax),0,1);nef.v=nef.h=1;V.can=can.v;V.nef=1;
   if(d.faz==='sonuc')sonAnim=d.tur;/* yarım kalan kayıt: biten hamleyi yeniden oynatma */
   sahneOku(d);
   /* önceki rakibin resimlerini bırak, yenisini hazırla */
   for(const u of [...RES.keys()])if((/kart\/duel\/[a-z0-9]+_\d/.test(u)&&u.indexOf('kart/duel/'+SH.set+'_')<0)||(/kart\/(arka|yer)\//.test(u)&&u!==SH.fon&&!/sey_/.test(u))){if(fon.__u===u){fon.texture=P.Texture.EMPTY;fon.__u=null;}at(u);}
   yukle('kart/duel/ik/dugme.webp',()=>{W=0;yerlestir();kirli=true;});yukle('kart/duel/ik/dugme_y.webp',()=>{W=0;yerlestir();kirli=true;});W=0;yerlestir();
   if(fon.__u!==SH.fon){fon.texture=P.Texture.EMPTY;const u=SH.fon;yukle(u,t=>{if(SH.fon!==u)return;fon.texture=t;fon.__u=u;fonYer();});}
   const p=cl(Math.round(SH.par*255),60,255);fon.tint=(p<<16)|(p<<8)|p;arkaKirli=true;V.fk=V.ft=0;V.ilk=0;
   [1,2,3,4,5,6,7].forEach(k=>yukle(pozU(k)));FXU.forEach(k=>yukle(`kart/duel/fx/${k}.webp`));
   if(SH.sey)['coskulu','sonuk'].forEach(k=>yukle(`kart/arka/sey_${k}.jpg`,()=>seyYer()));}
  yerlestir();app.ticker.start();}
 return {app,ac,dur(){app.ticker.stop();},yok(){bitik=true;clearTimeout(kayipT);app.ticker.stop();app.destroy(true,{children:true,texture:true,baseTexture:true});},bas(k){basili=k;basT=0;},
  birak(){D=null;[figA,figB,golA,golB,fon].forEach(s=>{s.texture=P.Texture.EMPTY;});fon.__u=null;siraK.removeChildren().forEach(s=>s.destroy());SH.sey=false;seyYer();for(const k in FX){FX[k].texture=P.Texture.EMPTY;FX[k].visible=false;}kanB.texture=P.Texture.EMPTY;for(const u of [...RES.keys()])at(u);kuyruk=[];},
  bilgi:()=>({derin:der.m.visible,coz,poz,goster,W,H,fs,resim:RES.size,sahne:SH,kare:app.ticker.started}),yerlestir};
}
addEventListener('resize',()=>{if(acik&&G)try{G.yerlestir();kirli=true;}catch(e){}});
window.__dl30={kiyafet,fonSec,get G(){return G;},get kapali(){return KAPALI;},get acik(){return acik;},yenidenKur};
})();
