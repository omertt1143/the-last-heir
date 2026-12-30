/* ================= ADIM 41: KUŞATMA MEYDANI =================
   Tek ekran, iki aşama:
   • YERLEŞTİR: birlikleri ve aletleri parmakla diz, kurulmamış alete dokunup oracıkta kur. "Surları döv" bir gün geçirir,
     mancınığın ve topun atışlarını sen yaparsın.
   • HÜCUM (1. aşama, surlar): amaç şehre girmek. Kapıdan, gedikten, kuleden ve merdivenden girenler "şehre giriş"i doldurur.
     Dolunca 2. aşama başlar: kalan savunanlarla kale içinde oyunun savaş ekranı açılır (sv.ic41). Kazanırsan kale düşer,
     kaybedersen surların dışına atılırsın, kuşatma sürer.
     Koçbaşı ve kule kendi gider, okçular kendi atar, topu ve mancınığı sen atarsın; sen piyadeye dokunup yolunu çizersin.
     Kale de karşılık verir: surdan ok ve taş, burçtan mancınık. Komutanın zekâsı (komutan()) çıkış baskınlarını yönetir:
     toy komutan rastgele çıkar; kurnaz komutan başıboş aleti kollar, yan kapıdan çıkar, aleti yakar, sıkışınca çekilir.
     Hazırlıkta da yanında asker olmayan aleti gece baskınında yakabilir.
   Hasar ve kayıp katsayıları eski kurallardandır (oyun_11 kusHucum, oyun_22 vur); burada zamana yayılır.
   Çizim WebGL'dedir (PixiJS, harita ve düello gibi). ciz() tek yerden yazar: g ya WebGL uyarlayıcısıdır (glAc) ya da
   WebGL açılmazsa düz 2B tuvaldir. Bağlam kaybolursa yeniden kurulur, üst üste olursa 2B'ye geçilir.
   Kalenin çizimi ve kalıcı hasarı oyun_22'dedir (__kc216f). Askerler savaş ekranının atlasındandır (__tvIMG). */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__kf41||!window.__kc216f||typeof kusatmaHTML!=='function')return;window.__kf41=1;
const KC=window.__kc216f,P=KC.parca,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.random,rr=(a,b)=>a+Math.floor(R()*(b-a+1)),mix=(a,b,t)=>a+(b-a)*t;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const muh=()=>{try{return muhEf();}catch(e){return 0;}},ses=(k,g)=>{try{SFX[k]&&SFX[k](g);}catch(e){}},erz=()=>{try{return erzakGun()||0;}catch(e){return 0;}};
const M=K=>K.motor214=K.motor214||{};
const ATIS=3,ALET={mancinik:['Mancınık','mancinik'],top:['Top','top'],koc:['Koçbaşı','koc'],kule:['Kule','kule']};
/* ---------- asker atlası ---------- */
const SP=new Image(),AZ=new Image(),TV=window.__tvIMG||{};if(TV.b)SP.src=TV.b;if(TV.a)AZ.src=TV.a;
/* çizgi film parçalar (alet, kamp, sur savunması, moloz) tek levhadadır */
const N={},NA={"kazan":[0,0,330,329],"otag":[334,0,328,320],"kazan_dok":[666,0,330,309],"manc_bos":[0,333,328,298],"kapi4":[332,333,230,278],"kapi3":[566,333,230,274],"hasir":[800,333,218,272],"manc":[0,635,328,268],"kayalar":[332,635,328,256],"kazik":[664,635,288,256],"araba":[0,907,294,242],"sandik":[298,907,266,238],"moloz":[568,907,420,224],"cadir":[0,1153,266,218],"merdiven":[270,1153,103,204],"kaya":[377,1153,210,200],"kule":[591,1153,164,188],"gulle":[759,1153,240,178],"ates":[0,1375,252,174],"top":[256,1375,194,162]},NI=new Image(),BS=new Image();NI.onload=()=>{for(const k in NA){const [x,y,w,h]=NA[k],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d',CB).drawImage(NI,x,y,w,h,0,0,w,h);N[k]=c;}};NI.src='kart/kusatma/yeni.webp';BS.src='kart/kusatma/baskin.webp';
const SAY={bas:12,e_o:5,d_p:0,d_o:1,d_k:3,e_p:4,r_p:8,f_p:9,v_o:10,fx:11};
/* Hız: hiçbir şey her karede büyük resimden çizilmez. Her çizim ekrandaki boyunda bir kez hazırlanır (HZ), sonra o küçük resim basılır. */
const CB={willReadFrequently:true};/* karta yüklenecek tuval işlemci belleğinde durur; Safari'de yükleme beklemesi olmaz */
const HZ=new Map();let KZ=1;
function hazir(key,w,h,f,en){/* w,h çizim ölçüsü, en meydandaki genişliği */const b=Math.max(8,Math.min(900,Math.ceil((en||w)*KZ/10)*10)),k=key+'|'+b;let c=HZ.get(k);if(c)return c;if(HZ.size>700)HZ.clear();c=document.createElement('canvas');c.width=b;c.height=Math.max(1,Math.ceil(h*b/w));const x=c.getContext('2d',CB);x.scale(b/w,b/w);if(f(x)===false)return null;HZ.set(k,c);return c;}
const IC={};function top_(renk,kenar){const k=renk+(kenar||'');return hazir('t'+k,40,40,q=>{q.fillStyle=kenar||renk;q.beginPath();q.arc(20,20,19,0,7);q.fill();if(kenar){q.fillStyle=renk;q.beginPath();q.arc(20,20,16,0,7);q.fill();q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.arc(15,15,5,0,7);q.fill();}},16);}
function daire(renk,kenar,x,y,r){const c=top_(renk,kenar);g.drawImage(c,x-r,y-r,r*2,r*2);}
function yaziR(s,c){const k=s+c;let o=IC[k];if(o)return o;const n=Object.keys(IC);if(n.length>70)n.slice(0,35).forEach(i=>{if(GL)GL.sil(IC[i]);delete IC[i];});o=document.createElement('canvas');const f="800 40px Lora,Palatino,Georgia,serif";let x=o.getContext('2d',CB);x.font=f;o.width=Math.ceil(x.measureText(s).width)+24;o.height=58;x=o.getContext('2d',CB);x.font=f;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=9;x.strokeStyle='rgba(20,10,4,.88)';x.strokeText(s,o.width/2,30);x.fillStyle=c;x.fillText(s,o.width/2,30);return IC[k]=o;}
/* kes: karenin üstten görünen payı (surdaki asker mazgalın ardında, belden yukarısı çizilir) */
function kare(g,ad,r,c,x,y,s,flip,kes){if(!SP.complete||!SP.naturalWidth)return;if(ad==='bas'&&!(BS.complete&&BS.naturalWidth))ad=dusman();if(!kes&&!HF&&ad!=='fx'&&r<3){const k=hazir('gl',60,12,q=>{q.fillStyle='rgba(20,12,4,.28)';q.beginPath();q.ellipse(30,6,29,5.5,0,0,7);q.fill();},30),w=s*(ad==='d_k'?.6:.34);if(k)g.drawImage(k,x-w/2,y-s*.055,w,w*.2);}
 const u=kes?y-s*kes:y-s*.82;kes=kes||1;if(g.gl){g.kare(SAY[ad],r,c,x,u,s,flip,kes);return;}
 const h=hazir(ad+r+c+(flip?'f':'')+kes,100,100*kes,q=>{const n=SAY[ad],b=n===12;if(flip){q.translate(100,0);q.scale(-1,1);}q.drawImage(b?BS:SP,(b?0:n%4*512)+c*128,(b?0:Math.floor(n/4)*512)+r*128,128,128*kes,0,0,100,100*kes);},s);if(h)g.drawImage(h,x-s/2,u,s,s*kes);}
/* ---------- kök ---------- */
const kok=document.createElement('div');kok.id='kf41';kok.hidden=true;
kok.innerHTML=`<div class="kfc" role="img" aria-label="Kuşatma meydanı"><canvas></canvas></div><div class="kfu"></div><div class="kff" aria-hidden="true"></div><div class="kfy" hidden><i class="yuz"></i><b>BASKIN!</b></div><div class="kfg"><b>Şehre girdik!</b></div><div class="kfm" role="status"></div><div class="kfa"></div><div class="kfp" hidden></div>`;
document.body.appendChild(kok);
const YZ=kok.querySelector('.kfc'),cv=kok.querySelector('canvas'),q=s=>kok.querySelector(s);let g=null,GL=null,glKapali=false,glSon=0,glBirak=0;
/* ---------- WebGL ---------- */
const RENK={};function rnk(c){let r=RENK[c];if(r)return r;if(c[0]==='#'){if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];r=[parseInt(c.slice(1,7),16),1];}else{const m=c.match(/[\d.]+/g).map(Number);r=[(m[0]<<16)+(m[1]<<8)+m[2],m[3]==null?1:m[3]];}return RENK[c]=r;}
/* 2B tuval gibi kullanılan ince uyarlayıcı: resimler hazır sprite'lara, çizgiler Graphics'e gider; sıra korunur */
function glAc(){const X=window.PIXI,eskiMax=X.settings.SPRITE_MAX_TEXTURES;try{X.settings.SPRITE_MAX_TEXTURES=4;}catch(e){}const app=new X.Application({width:2,height:2,antialias:false,autoStart:false,backgroundColor:0x120c07,powerPreference:'high-performance',resolution:1});
 if(!app.renderer||app.renderer.type!==X.RENDERER_TYPE.WEBGL){try{app.destroy(true);}catch(e){}throw new Error('WebGL yok');}
 try{app.renderer.render(app.stage);}catch(e){}try{X.settings.SPRITE_MAX_TEXTURES=eskiMax;}catch(e){}
 const v=app.view,dunya=new X.Container(),ark=new X.Container(),fig=new X.Container();app.stage.addChild(dunya);dunya.addChild(ark,fig);const kaleSp=new X.Sprite(),gokSp=new X.Sprite(),zemSp=new X.Sprite();ark.addChild(gokSp,kaleSp,zemSp);
 let spB=null,bsB=null,KR=[],TX=new Map(),SPR=[],GRF=[],si=0,gi=0,liste=[],kc=null,kn=-1,zc=null,yol=[],son=null,st={x:0,y:0,r:0},yg=[],dash=null;
 const dok=(c,mip)=>{let t=TX.get(c);if(!t){t=new X.Texture(new X.BaseTexture(c,{mipmap:mip===false?X.MIPMAP_MODES.OFF:X.MIPMAP_MODES.ON,scaleMode:X.SCALE_MODES.LINEAR}));TX.set(c,t);}return t;};
 const sil=c=>{const t=TX.get(c);if(t){t.destroy(true);TX.delete(c);}};
 const grf=()=>{let o=GRF[gi];if(!o){o=GRF[gi]=new X.Graphics();o.parent=fig;}gi++;o.clear();o.alpha=a.globalAlpha;o.position.set(st.x,st.y);o.rotation=st.r;liste.push(o);return o;};
 const nk=(x,y)=>{if(!son)yol.push(son=[]);son.push(x,y);};
 const a={gl:true,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'',lineJoin:'',
  save(){yg.push([st.x,st.y,st.r,a.globalAlpha]);},restore(){const z=yg.pop();if(z){st.x=z[0];st.y=z[1];st.r=z[2];a.globalAlpha=z[3];}},
  translate(x,y){const c=Math.cos(st.r),n=Math.sin(st.r);st.x+=x*c-y*n;st.y+=x*n+y*c;},rotate(r){st.r+=r;},setLineDash(d){dash=d&&d.length?d:null;},
  drawImage(c,x,y,w,h){let o=SPR[si];if(!o){o=SPR[si]=new X.Sprite();o.parent=fig;}si++;const t=dok(c);if(o.texture!==t)o.texture=t;o.scale.set(w/c.width,h/c.height);if(st.r){const k=Math.cos(st.r),n=Math.sin(st.r);o.position.set(st.x+x*k-y*n,st.y+x*n+y*k);}else o.position.set(st.x+x,st.y+y);o.rotation=st.r;o.alpha=a.globalAlpha;liste.push(o);},
  /* asker karesi: atlas tek dokudur, kareler onun parçalarıdır */kare(n,r,c,x,y,s,f,kes){const o1={mipmap:X.MIPMAP_MODES.ON,scaleMode:X.SCALE_MODES.LINEAR},b=n===12;if(!spB)spB=new X.BaseTexture(SP,o1);if(b&&!bsB)bsB=new X.BaseTexture(BS,o1);const i=n*16+r*4+c+(kes<1?1000:0),t=KR[i]||(KR[i]=new X.Texture(b?bsB:spB,new X.Rectangle((b?0:n%4*512)+c*128,(b?0:Math.floor(n/4)*512)+r*128,128,Math.round(128*kes))));let o=SPR[si];if(!o){o=SPR[si]=new X.Sprite();o.parent=fig;}si++;if(o.texture!==t)o.texture=t;const k=s/128;o.scale.set(f?-k:k,k);o.position.set(st.x+x+(f?s/2:-s/2),st.y+y);o.rotation=0;o.alpha=a.globalAlpha;liste.push(o);},
  beginPath(){yol=[];son=null;},moveTo(x,y){son=null;nk(x,y);},lineTo:nk,closePath(){if(son)son.push(son[0],son[1]);},
  quadraticCurveTo(cx,cy,x,y){const n=son.length,x0=son[n-2],y0=son[n-1];for(let i=1;i<=18;i++){const t=i/18,u=1-t;nk(u*u*x0+2*u*t*cx+t*t*x,u*u*y0+2*u*t*cy+t*t*y);}},
  ellipse(x,y,rx,ry){son=null;for(let i=0;i<=36;i++)nk(x+Math.cos(i*Math.PI/18)*rx,y+Math.sin(i*Math.PI/18)*ry);son=null;},arc(x,y,r){a.ellipse(x,y,r,r);},
  fill(){const o=grf(),[c,al]=rnk(a.fillStyle);yol.forEach(p=>{o.beginFill(c,al);o.drawPolygon(p);o.endFill();});},
  stroke(){const o=grf(),[c,al]=rnk(a.strokeStyle);o.lineStyle({width:a.lineWidth,color:c,alpha:al,cap:'round',join:'round'});yol.forEach(p=>{if(!dash){o.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)o.lineTo(p[i],p[i+1]);return;}
   let ac=true,kl=dash[0];for(let i=2;i<p.length;i+=2){let x=p[i-2],y=p[i-1];const dx=p[i]-x,dy=p[i+1]-y;let u=Math.hypot(dx,dy);if(u<.01)continue;const ex=dx/u,ey=dy/u;while(u>0){const k=Math.min(u,kl);if(ac){o.moveTo(x,y);o.lineTo(x+ex*k,y+ey*k);}x+=ex*k;y+=ey*k;u-=k;kl-=k;if(kl<=0){ac=!ac;kl=dash[ac?0:1];}}}});},
  /* kare başı ve sonu */
  basla(t,sx,sy){si=gi=0;liste=[];a.globalAlpha=1;st.x=st.y=st.r=0;yg.length=0;dash=null;kaleHazir(t);const ze=zemin();if(kc!==kaleC){if(kc)sil(kc);kc=kaleC;kaleSp.texture=dok(kc,false);gokSp.texture=new X.Texture(kaleSp.texture.baseTexture,new X.Rectangle(0,0,kc.width,3));kaleSp.width=W;kaleSp.height=240*Y.k;gokSp.width=W;kn=kaleN;}else if(kn!==kaleN){kn=kaleN;kaleSp.texture.baseTexture.update();}
   if(zc!==ze){if(zc)sil(zc);zc=ze;zemSp.texture=dok(ze,false);zemSp.position.set(0,Y.yb+8);zemSp.width=W;zemSp.height=ze.h;}
   gokSp.visible=KM.y<0;gokSp.y=KM.y-20;gokSp.height=22-KM.y;dunya.scale.set(KM.z);dunya.position.set(-KM.x*KM.z+sx,-KM.y*KM.z+sy);},
  bitir(){fig.children=liste;app.renderer.render(app.stage);},
  sil,adet:()=>TX.size,
  boyut(w,h,r){app.renderer.resolution=r;app.renderer.resize(w,h);},
  yok(){try{fig.children=[];TX.forEach(t=>t.destroy(true));TX.clear();if(spB)spB.destroy();if(bsB)bsB.destroy();GRF.forEach(o=>{o.parent=null;o.destroy();});SPR.forEach(o=>{o.parent=null;});v.remove();app.destroy(true);}catch(e){}},v};
 v.addEventListener('webglcontextlost',()=>{if(GL===a){const n=Date.now();if(n-glSon<20000)glKapali=true;glSon=n;glYok();}});
 YZ.appendChild(v);return a;}
function glYok(){IST=0;const o=GL;GL=null;g=null;if(o)setTimeout(()=>o.yok(),0);if(o)o.v.style.display='none';OLC=true;RT=0;arK='';HZ.clear();for(const k in IC)delete IC[k];}
function cizici(){if(g)return;HZ.clear();if(!glKapali&&window.PIXI&&!window.__kf41_2b){try{GL=glAc();g=GL;}catch(e){glKapali=true;GL=null;if(window.console)console.warn('kf41: WebGL açılmadı, 2B çizim',e);}}if(!g)g=cv.getContext('2d',{alpha:false});cv.style.display=GL?'none':'block';RMAX=GL?2:1.5;RT=0;OLC=true;}
/* SW,SH ekran; W,H meydan; KM kamera */
let K=null,SW=0,SH=0,W=0,H=0,U=1,RT=1,raf=0,son=0,Y={},SEC=null,H1=null,BR=[],B=[],KO=null,KU=null,uc=[],par=[],yaz=[],kaleC=null,zem=null,zemK='',sars=0,kol={mancinik:0,top:0},ikon={},sonHUD=0,EL=null,mesajT=0;
const KM={x:0,y:0,z:1},UST=()=>Y.hud/KM.z,ALT=()=>Y.alt/KM.z;
/* ---------- yerleşim ve kamera ---------- */
let acT=0,OLC=true,RMAX=1.5,agir=0;try{const ro=new ResizeObserver(()=>{OLC=true;});ro.observe(kok);ro.observe(q('.kfa'));}catch(e){setInterval(()=>{OLC=true;},500);}
function boyut(){if(!OLC&&SW)return true;const w=kok.clientWidth,h=kok.clientHeight;if(!w||!h)return false;OLC=false;const r=Math.min(RMAX,window.devicePixelRatio||1),alt=q('.kfa').offsetHeight;
 if(Y.alt!==alt&&SW){Y.alt=alt;q('.kfm').style.bottom=alt+6+'px';kisit();}
 if(w===SW&&h===SH&&r===RT)return true;const ayni=w===SW&&h===SH;RT=r;if(GL)GL.boyut(w,h,r);else{HZ.clear();cv.width=Math.round(w*r);cv.height=Math.round(h*r);}if(ayni)return true;SW=w;SH=h;
 if((!KC.geo(K).GM.resim||!N.top||!zemImg())&&performance.now()-acT<4000){SW=0;OLC=true;return false;}W=cl(w*1.8,640,940);U=W/460;const G=KC.geo(K),k=W/360;
 Y={alt,hud:q('.kfu').offsetHeight,k,x0:0,y0:0,G,yt:G.GM.YT*k,yb:G.GM.YB*k,gx:(G.GM.kx+G.GM.kw/2)*k,gw:G.GM.kw*k,son:240*k,dx:G.DX.map(([a,b])=>[a*k,b*k])};
 Y.L=Math.max(W*1.02,(h-Y.hud-alt)/(w/W)-Y.yb-10);Y.yf=Y.yb+Y.L;H=Y.yf+16;Y.zk=w/W;zemK='';kaleC=null;q('.kfm').style.bottom=alt+6+'px';
 KM.z=Y.zk*1.1;KM.x=(W-w/KM.z)/2;KM.y=Y.yt-70*U-Y.hud/KM.z;kisit();if(!H1)diz();return true;}
function kisit(){KM.z=cl(KM.z,Y.zk,Y.zk*3.2);KM.x=cl(KM.x,0,Math.max(0,W-SW/KM.z));/* göğün üstündeki boşluk göstergenin altında kalır */const a=-UST()*.35,b=H+ALT()-SH/KM.z;KM.y=cl(KM.y,Math.min(a,b),Math.max(a,b));}
function yakin(kat,sx,sy){const x=KM.x+sx/KM.z,y=KM.y+sy/KM.z;KM.z=cl(KM.z*kat,Y.zk,Y.zk*3.2);KM.x=x-sx/KM.z;KM.y=y-sy/KM.z;kisit();}
const dny=(sx,sy)=>[KM.x+sx/KM.z,KM.y+sy/KM.z];
const olc=y=>(.8+.32*cl((y-Y.yb)/Y.L,0,1))*U;
const ILK={p1:[.23,.57],p2:[.5,.57],p3:[.77,.57],o1:[.36,.43],o2:[.64,.43],mancinik:[.15,.86],top:[.85,.86],koc:[.36,.34],kule:[.85,.36]};
const yerAl=k=>{const v=(K.kf41yer&&K.kf41yer[k])||ILK[k];return [v[0]*W,Y.yb+v[1]*Y.L];};
const yerKoy=(k,x,y)=>{K.kf41yer=K.kf41yer||{};K.kf41yer[k]=[+(x/W).toFixed(3),+((y-Y.yb)/Y.L).toFixed(3)];};
/* koçbaşı kapıya dayanınca kafası kapının ortasına değer */const KS=()=>.66*U,KOX=()=>Y.gx-(KBU-8)*KS();
let NS={};const YER={mancinik:()=>[NS.mancinik.x,NS.mancinik.y,124*U],top:()=>[NS.top.x,NS.top.y,122*U]};
/* ---------- birlikler ---------- */
function sayilar(){let o=0,t=1;try{t=Math.max(1,orduSay());o=orduOran().okcu||0;}catch(e){}const n=cl(Math.round(t/10),12,66),ok=Math.round(n*cl(o,0,.6));return {p:Math.max(5,n-ok),o:ok};}
const kavis=(x,y,r,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r);}};/* WebGL çizicide arc hep tam dairedir, yay parçası çizgiyle çizilir; fillRect de yoktur */
/* karakter at üstünde: hücumda yol çizilir, yayıyla burçtakileri ve baskıncıları vurur (oyun_62) */
let BN=null,OKB=null;const okMen=()=>(Y.yb-Y.yt)+OKB.men/560*Y.L*.78;
function diz(){const n=sayilar();B=[];BR=[];BN={id:'ben',ad:'d_o',x:W/2,y:Y.yb+Y.L*.78,yol:[],hed:null,vardi:false,cd:0,at:0,yn:0};const kur=(ids,ad,top)=>ids.forEach((id,i)=>{const a=Math.floor(top/ids.length)+(i<top%ids.length?1:0);if(!a)return;const [x,y]=yerAl(id),br={id,ad,x,y,yol:[],hed:null,vardi:false,mer:[],mt:0,sl:[]};BR.push(br);const kl=Math.min(a,6);
  for(let j=0;j<a;j++){const r=Math.floor(j/kl),bu=Math.min(kl,a-r*kl),ox=((j%kl)-(bu-1)/2)*20*U+(r%2?5*U:0),oy=(r-(Math.ceil(a/kl)-1)/2)*19*U;br.sl.push([ox,oy]);B.push({br,ad,ox,oy,si:j,x:x+ox,y:y+oy,f:R()*9,d:'dur',t:0});}});
 kur(['p1','p2','p3'],'d_p',n.p);kur(n.o>7?['o1','o2']:['o1'],'d_o',n.o);
 const nes=k=>{const [x,y]=yerAl(k);return {id:k,x,y,yol:[],hed:null,vardi:false,v:0};};NS={mancinik:nes('mancinik'),top:nes('top')};KO=M(K).koc?nes('koc'):null;KU=M(K).kule?nes('kule'):null;}
const canli=br=>B.filter(b=>b.br===br&&b.d!=='ol').length;
/* ---------- kale ve zemin ---------- */
let AR=null,arK='',kaleN=0;
/* kale bir kez hazırlanır ve değişmez; hasar aşağıda ayrı katmandır. Böylece darbede ne resim değişir ne de karta yeniden yüklenir */
function kaleHazir(t){if(kaleC)return;const o=1.6;kaleC=document.createElement('canvas');kaleC.width=Math.ceil(W*o);kaleC.height=Math.ceil(240*Y.k*o);kaleC.o=o;
 const x=kaleC.getContext('2d',CB),k=Y.k*o;x.setTransform(k,0,0,k,0,0);KC.cephe(x,K,t,{hasarsiz:1,atessiz:1,okcusuz:1});kaleN++;HS=[];tasR=null;}
/* ---------- HASAR KATMANI: kalenin kendi taşından ve renginden üretilir ---------- */
let HS=[],tasR=null;const payu=()=>(Y.G.GM.YT-(Y.G.GM.MT||Y.G.GM.YT))*Y.k+4*U;
function tasRengi(){if(tasR)return tasR;let r=150,g0=135,b=110;try{const [a,e]=Y.dx[1],d=kaleC.getContext('2d').getImageData(Math.round((a+(e-a)*.3)*kaleC.o),Math.round(mix(Y.yt,Y.yb,.55)*kaleC.o),40,30).data;r=g0=b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g0+=d[i+1];b+=d[i+2];}const n=d.length/4;r/=n;g0/=n;b/=n;}catch(e){}tasR=k=>`rgb(${[r,g0,b].map(v=>Math.round(cl(v*k,0,255))).join()})`;tasR.ton=`rgb(${((L,m)=>L.map(v=>Math.round(v/m*Math.min(255,m*245))).join())([r/150,g0/143,b/132],Math.max(r/150,g0/143,b/132))})`;return tasR;}
const asama=hp=>hp<=0?4:hp<30?3:hp<55?2:hp<82?1:0;
function rast(t){let s=t*7919+13;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};}
function catlak(q,x,y,b,rs,L){q.beginPath();q.moveTo(x,y);let a=1.57+(rs()-.5);for(let i=0;i<5;i++){a=1.57+(rs()-.5)*2.4;x+=Math.cos(a)*b/5;y+=Math.sin(a)*b/5;q.lineTo(x,y);}q.strokeStyle='rgba(28,16,8,.85)';q.lineWidth=L;q.stroke();q.translate(1.2,.8);q.strokeStyle='rgba(255,240,205,.28)';q.lineWidth=L*.5;q.stroke();q.translate(-1.2,-.8);}
/* yıkıntı: tek resim, kalenin taş rengine boyanır */
function moloz(q,w,yer,en){const p=N.moloz;if(!p)return;tasRengi();const c=document.createElement('canvas');c.width=p.width;c.height=p.height;const x=c.getContext('2d');x.drawImage(p,0,0);x.globalCompositeOperation='multiply';x.fillStyle=tasR.ton;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(p,0,0);const h=en*p.height/p.width;q.drawImage(c,w/2-en/2,yer-h,en,h);}
function hasarResmi(i,st){const [a,b]=Y.dx[i],w=b-a,h=Y.yb-Y.yt,P0=payu(),EK=16*U,HH=h+P0+22*U;return hazir('hs'+i+st+Y.G.ad,w+EK*2,HH,q=>{const rs=rast(i*31+st*7+5),o=kaleC.o,T=tasRengi();q.lineJoin=q.lineCap='round';q.translate(EK,P0);
 /* delik: arkadaki gök ve şehir, surun kendi resminin üst kısmından; kenarı taş kalınlığı gibi */
 const oyuk=(pts,der)=>{const ust=-P0;const yol=()=>{q.beginPath();pts.forEach((p,j)=>q[j?'lineTo':'moveTo'](p[0]*w,p[1]*h));q.closePath();};q.save();yol();q.clip();const kay=Math.min(h+P0,Y.yt+ust);q.save();q.translate(0,2*ust);q.scale(1,-1);/* ayna: üst kenarda arkadaki şehirle birleşir */q.drawImage(kaleC,(a-8*U)*o,(Y.yt+ust-kay)*o,(w+16*U)*o,kay*o,-8*U,ust-kay,w+16*U,kay);q.restore();const gr=q.createLinearGradient(0,-P0,0,h);gr.addColorStop(0,'rgba(46,30,18,.2)');gr.addColorStop(.14,'rgba(46,30,18,.72)');gr.addColorStop(.38,'rgba(40,26,16,.95)');gr.addColorStop(1,'rgba(24,14,8,.97)');q.fillStyle=gr;q.fillRect(-EK,-P0,w+EK*2,HH);const kn=()=>{q.beginPath();pts.slice(1,-1).forEach((p,j)=>q[j?'lineTo':'moveTo'](p[0]*w,p[1]*h));};kn();q.strokeStyle=T(.5);q.lineWidth=10*U;q.stroke();kn();q.strokeStyle=T(.92);q.lineWidth=5.5*U;q.stroke();q.restore();q.beginPath();pts.slice(1,-1).forEach((p,j)=>q[j?'lineTo':'moveTo'](p[0]*w,p[1]*h));q.strokeStyle='#2b170a';q.lineWidth=2.4*U;q.stroke();};
 const T0=-P0/h,T1=0;if(st===2)oyuk([[.38,T0],[.4,T1],[.45,.1],[.52,.07],[.58,.12],[.63,T1],[.65,T0]],.3);
 if(st===3)oyuk([[.24,T0],[.26,T1],[.29,.06],[.33,.2],[.4,.24],[.46,.38],[.55,.34],[.62,.42],[.68,.2],[.76,.14],[.8,T1],[.82,T0]],.5);
 if(st===4)oyuk([[.08,T0],[.09,T1],[.12,.08],[.17,.26],[.15,.42],[.24,.62],[.22,.86],[.3,.98],[.74,.98],[.82,.8],[.78,.58],[.87,.4],[.85,.2],[.91,T1],[.93,T0]],.78);
 q.save();const nc=[0,2,3,4,3][st];for(let k=0;k<nc;k++)catlak(q,w*(st===4?(k%2?.05:.95):.18+rs()*.64),h*(.26+rs()*.28),h*(.3+rs()*.3),rs,(1+st*.16)*U);q.restore();
 if(st>1)moloz(q,w,h+[0,0,7,10,14][st]*U,w*[0,0,.85,1.25,1.6][st]);},w+EK*2);}
function kapiResmi(st){const G0=Y.G.GM,w=Y.gw,ust=G0.kTop*Y.k,h=Y.yb-ust,EK=12*U;return hazir('kh'+st+Y.G.ad,w+EK*2,h+EK*2,q=>{const rs=rast(st*17+3);q.lineJoin=q.lineCap='round';q.translate(EK,EK);const siv=Y.G.ad==='osm'||Y.G.ad==='dog',kem=()=>{q.beginPath();q.moveTo(0,h);if(siv){q.lineTo(0,w*.62);q.quadraticCurveTo(w*.04,w*.22,w/2,0);q.quadraticCurveTo(w*.96,w*.22,w,w*.62);}else{q.lineTo(0,w/2);q.arc(w/2,w/2,w/2,Math.PI,0);}q.lineTo(w,h);q.closePath();};q.save();kem();q.clip();const kr=N['kapi'+st];if(kr)q.drawImage(kr,-1*U,0,w+2*U,h+1*U);
 else if(st===4){const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#120a06');gr.addColorStop(.75,'#2c190c');gr.addColorStop(1,'#5a3a1e');q.fillStyle=gr;q.fillRect(0,0,w,h);[[0,.3,.16,.75],[.05,.62,.3,.4],[.84,.22,.17,.8],[.68,.66,.3,.36]].forEach(([x,yy,e,b])=>{q.save();q.translate(x*w+e*w/2,yy*h);q.rotate((rs()-.5)*.3);q.beginPath();q.moveTo(-e*w/2,b*h);q.lineTo(-e*w/2,4*U);q.lineTo(-e*w*.1,-5*U);q.lineTo(e*w*.15,6*U);q.lineTo(e*w/2,-2*U);q.lineTo(e*w/2,b*h);q.closePath();q.fillStyle='#7a4c26';q.fill();q.strokeStyle='#2b170a';q.lineWidth=2*U;q.stroke();q.restore();});}
 else{for(let k=0;k<st*2;k++)catlak(q,w*(.2+rs()*.6),h*(.2+rs()*.3),h*(.3+rs()*.25),rs,(1.1+st*.2)*U);if(st===3){q.beginPath();for(let j=0;j<9;j++){const a=j/9*6.283,r=w*(j%2?.1:.24);q[j?'lineTo':'moveTo'](w*.5+Math.cos(a)*r,h*.55+Math.sin(a)*r*1.2);}q.closePath();q.fillStyle='#140b06';q.fill();q.strokeStyle='#4a2c14';q.lineWidth=2.5*U;q.stroke();}}
 q.restore();},w+EK*2);}
function hasarCiz(dt){const c=KC.C(K);for(let i=0;i<5;i++){const st=asama(i<4?c.duvar[i]:c.kapi),z=HS[i]||(HS[i]={st,on:st,t:1});if(z.st!==st){z.on=z.st;z.st=st;z.t=0;}z.t=Math.min(1,z.t+dt*4);
  const cz=(k,al)=>{if(!k||al<=0)return;const r=i<4?hasarResmi(i,k):kapiResmi(k);if(!r)return;g.globalAlpha=al;if(i<4){const [a,b]=Y.dx[i],w=b-a+32*U;g.drawImage(r,a-16*U,Y.yt-payu(),w,w*r.height/r.width);}else{const w=Y.gw+24*U;g.drawImage(r,Y.gx-w/2,Y.G.GM.kTop*Y.k-12*U,w,w*r.height/r.width);}g.globalAlpha=1;};
  if(z.t<1)cz(z.on,z.st>z.on?1:1-z.t);cz(z.st,z.t);}
 /* kapı canı */if(c.kapi>0&&c.kapi<100||H1&&c.kapi>0){const w=Y.gw+16*U,x=Y.gx-w/2,yy=Y.G.GM.kTop*Y.k-15*U,kt=(r,x,yy,w,h)=>{const k=hazir('kt'+r,8,8,q=>{q.fillStyle=r;q.fillRect(0,0,8,8);},8);g.drawImage(k,x,yy,w,h);};kt('#1c1008',x-2*U,yy-2*U,w+4*U,9*U);kt(c.kapi>50?'#7ad48a':c.kapi>20?'#e8c25a':'#e0604a',x,yy,w*c.kapi/100,5*U);}}
function arka(t){kaleHazir(t);const ze=zemin(),z=KM.z*RT,k=[KM.x.toFixed(1),KM.y.toFixed(1),z.toFixed(3),kaleN,zemK,cv.width,cv.height].join();if(k!==arK){arK=k;if(!AR)AR=document.createElement('canvas');if(AR.width!==cv.width||AR.height!==cv.height){AR.width=cv.width;AR.height=cv.height;}
  const c=AR.getContext('2d',{alpha:false});c.setTransform(1,0,0,1,0,0);c.fillStyle='#120c07';c.fillRect(0,0,AR.width,AR.height);c.setTransform(z,0,0,z,-KM.x*z,-KM.y*z);if(KM.y<0)c.drawImage(kaleC,0,0,kaleC.width,3,0,KM.y-2,W,-KM.y+3);c.drawImage(kaleC,0,0,W,240*Y.k);c.drawImage(ze,0,Y.yb+8,W,ze.h);}return AR;}
const ZAD={rus:'kar',dog:'col',lib:'col',ita:'cayir',avr:'cayir',osm:'toprak',dag:'toprak'},ZI={};
function zemImg(){const a=ZAD[KC.geo(K||S.kusatma).ad]||'toprak',i=ZI[a]||(ZI[a]=Object.assign(new Image(),{src:'kart/kusatma/zemin_'+a+'.webp'}));return i.complete&&i.naturalWidth?i:null;}
function zemin(){const ad=Y.G.ad,im=zemImg(),key=[W,H,ad,!!im].join();if(zemK===key)return zem;zemK=key;
 const ust=Y.yb+8,h=H-ust+60,o=1.3;zem=document.createElement('canvas');zem.h=h;zem.width=Math.ceil(W*o);zem.height=Math.ceil(h*o);const c=zem.getContext('2d',CB);c.setTransform(o,0,0,o,0,0);
 c.fillStyle={kar:'#dfe8ee',col:'#d9b271',cayir:'#7f8a3f',toprak:'#6d5033'}[ZAD[ad]]||'#6d5a43';c.fillRect(0,0,W,h);
 if(im){if(h<W*1.5)c.drawImage(im,0,0,W,Math.max(h,W));else{c.drawImage(im,0,0,W,h/2+1);c.save();c.translate(0,h);c.scale(1,-1);c.drawImage(im,0,0,W,h/2);c.restore();}}
 c.globalCompositeOperation='destination-in';const gr=c.createLinearGradient(0,0,0,Math.max(40,Y.son-ust));gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.25,'rgba(0,0,0,.1)');gr.addColorStop(.92,'#000');c.fillStyle=gr;c.fillRect(0,0,W,h);return zem;}
/* gerçekçi parçaları asker çizimleriyle aynı tarza getirir: canlı renk + koyu kontur (iPhone'da ctx.filter olmadığı için elle) */
const IS={};function isle(ad){if(N[ad])return N[ad];if(IS[ad])return IS[ad];const p=P[ad];if(!p)return null;const e=Math.max(3,Math.round(p.width/70)),w=p.width+e*2,h=p.height+e*2,a=document.createElement('canvas'),o=document.createElement('canvas');a.width=o.width=w;a.height=o.height=h;
 const c=a.getContext('2d'),d=o.getContext('2d');c.drawImage(p,e,e);try{const I=c.getImageData(0,0,w,h),v=I.data;for(let i=0;i<v.length;i+=4){if(!v[i+3])continue;const l=v[i]*.3+v[i+1]*.59+v[i+2]*.11;for(let j=0;j<3;j++){let n=l+(v[i+j]-l)*1.45;n=(n-110)*1.08+132;const q=Math.round(n/22)*22;v[i+j]=n*.55+q*.45;}}c.putImageData(I,0,0);}catch(x){}
 for(let i=0;i<14;i++){const u=i/14*6.283;d.drawImage(a,Math.cos(u)*e*.8,Math.sin(u)*e*.8);}d.globalCompositeOperation='source-in';d.fillStyle='#2b170a';d.fillRect(0,0,w,h);d.globalCompositeOperation='source-over';d.drawImage(a,0,0);return IS[ad]=o;}
/* alev, bayrak, duman */
function alevC(g,x,y,s,t){g.save();g.globalCompositeOperation='lighter';[['rgba(255,90,20,.55)',1,0],['rgba(255,170,40,.7)',.66,1],['rgba(255,240,170,.85)',.36,2]].forEach(([c,k,i])=>{const w=s*k*.5,h=s*k*(1.25+Math.sin(t*11+x+i)*.18),e=Math.sin(t*7+x*.3+i)*s*.12;g.fillStyle=c;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*1.2,y-h*.45,x+e,y-h);g.quadraticCurveTo(x+w*1.2,y-h*.45,x+w,y);g.quadraticCurveTo(x,y+w*.5,x-w,y);g.fill();});g.restore();
}
function bayrakC(g,x,y,h,c,t){g.strokeStyle='#2b170a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();const w=h*.72,b=h*.4,d=i=>Math.sin(t*4-i*2+x)*h*.05*i;g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(x+w*.5,y-h+d(1)-2,x+w,y-h+d(1.6)+b*.12);g.lineTo(x+w*.78,y-h+b*.5+d(1.4));g.lineTo(x+w,y-h+b*.9+d(1.6));g.quadraticCurveTo(x+w*.5,y-h+b+d(1),x,y-h+b);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=2;g.stroke();}
function alev(x,y,s,t){const n=Math.floor(t*10+x)%8,c=hazir('a'+n,120,170,q=>{const T=n/8*2.9;q.save();[[0,1],[.33,.8],[.66,.6]].forEach(([o,k])=>{const p=(n/8+o)%1;q.fillStyle=`rgba(60,52,46,${.3*(1-p)})`;q.beginPath();q.arc(60+Math.sin(o*9)*6+p*14,120-p*95,8+p*17,0,7);q.fill();});q.restore();alevC(q,60,155,40,T);},s*3);if(c)g.drawImage(c,x-s*1.5,y-s*3.875,s*3,s*4.25);}
function bayrak(x,y,h,c,t){const n=Math.floor(t*8+x)%8,k=hazir('b'+c+n,100,116,q=>{bayrakC(q,8,110,100,c,n/8*Math.PI/2);},h);if(k)g.drawImage(k,x-h*.08,y-h*1.1,h,h*1.16);}
const krk=()=>{try{const k=sahipOf(K.sehir);return KUL_RENK[k]||'#b3322a';}catch(e){return '#b3322a';}};
function er(x,y,r,t,s,flip){kare(g,'d_p',r,Math.floor(t)%4,x,y,(s||60)*olc(y),flip);}
function golge(x,y,w){g.fillStyle='rgba(20,12,4,.3)';g.beginPath();g.ellipse(x,y-2,w*.46,w*.12,0,0,7);g.fill();}
function parca(ad,x,y,w,o){const p=isle(ad);if(!p)return;const f=!!(o&&o.flip),hh=100*p.height/p.width,c=hazir('p'+ad+(f?'f':''),100,hh+8,q=>{if(ad==='top'||ad==='kule'||ad==='manc'||ad==='manc_bos'){q.fillStyle='rgba(20,12,4,.28)';q.beginPath();q.ellipse(50,hh-6,46,9,0,0,7);q.fill();}if(f){q.translate(100,0);q.scale(-1,1);}q.drawImage(p,0,0,100,hh);},w);if(c)g.drawImage(c,x-w/2,y-w*hh/100,w,w*(hh+8)/100);}
/* mazgalın ardındaki alet: altı kesilir */
function surda(ad,x,y,w,pay,f){const p=N[ad];if(!p)return;const hh=100*p.height/p.width*pay,c=hazir('s'+ad+(f?'f':''),100,hh,q=>{if(f){q.translate(100,0);q.scale(-1,1);}q.drawImage(p,0,0,100,100*p.height/p.width);},w);if(c)g.drawImage(c,x-w/2,y-w*hh/100,w,w*hh/100);}
/* yanıp kömürleşmiş alet */
function yanik(tip,x,y){const ad={mancinik:'manc_bos',top:'top',kule:'kule'}[tip],w=(tip==='koc'?150:tip==='kule'?92:tip==='top'?88:104)*U,p=ad&&N[ad],hh=p?100*p.height/p.width:52,c=hazir('ynk'+tip,100,hh,q=>{if(p)q.drawImage(p,0,0,100,hh);else kocKat(q,43,47,.43,0,3);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(22,13,8,.8)';q.fillRect(0,0,100,hh);},w);if(c)g.drawImage(c,x-w/2,y-w*hh/100*.9,w,w*hh/100*.9);}
const MSUR=i=>[Y.G.OKX[i]*Y.k,Y.yt];
/* koçbaşı: çatısız tekerlekli kızak, A ayaklara iplerle asılı uzun kütük, ucunda tunç koç kafası (sağa, kapıya bakar) */
const KBU=118;
function kocKat(c,x,y,s,it,kat){const t=0;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin=c.lineCap='round';const K0='#2b170a',ln=(w,r,f)=>{c.strokeStyle=K0;c.lineWidth=w+4.5;c.beginPath();f();c.stroke();c.strokeStyle=r;c.lineWidth=w;c.beginPath();f();c.stroke();};
 const tek=(a,b,r,k)=>{c.fillStyle=K0;c.beginPath();c.arc(a,b,r+2.4,0,7);c.fill();c.fillStyle=k?'#7a4c24':'#b87a40';c.beginPath();c.arc(a,b,r,0,7);c.fill();c.fillStyle=k?'#4a2c12':'#6b4020';c.beginPath();c.arc(a,b,r*.62,0,7);c.fill();c.strokeStyle=k?'#7a4c24':'#c98b4e';c.lineWidth=2.6;for(let i=0;i<3;i++){const u=i*1.047+x*.05;c.beginPath();c.moveTo(a-Math.cos(u)*r*.8,b-Math.sin(u)*r*.8);c.lineTo(a+Math.cos(u)*r*.8,b+Math.sin(u)*r*.8);c.stroke();}c.fillStyle='#e0b350';c.beginPath();c.arc(a,b,3,0,7);c.fill();};
 if(kat!==1&&kat!==2){c.fillStyle='rgba(20,12,4,.32)';c.beginPath();c.ellipse(4,0,80,11,0,0,7);c.fill();
 [-34,46].forEach(a=>tek(a,-22,12,1));[-28,40].forEach(a=>ln(5,'#7d4d24',()=>{c.moveTo(a-13,-30);c.lineTo(a,-96);c.lineTo(a+13,-30);}));
 }
 if(kat!==0&&kat!==2){/* kütük ve kafa */c.save();
 const g2=c.createLinearGradient(0,-60,0,-42);g2.addColorStop(0,'#d99c58');g2.addColorStop(.45,'#b47437');g2.addColorStop(1,'#744316');c.fillStyle=K0;c.fillRect(-88,-62,172,22);c.fillStyle=g2;c.fillRect(-85.5,-59.5,168,17);c.fillStyle='#e9c48c';c.strokeStyle=K0;c.lineWidth=2.4;c.beginPath();c.ellipse(-86,-51,5,10.5,0,0,7);c.fill();c.stroke();
 [-62,-6,62].forEach(b=>{c.fillStyle='#5d656f';c.fillRect(b,-62,8,22);c.strokeRect(b,-62,8,22);});
 /* koç kafası, yandan */c.fillStyle='#c8963c';c.strokeStyle=K0;c.lineWidth=3;c.beginPath();c.moveTo(78,-68);c.quadraticCurveTo(92,-76,102,-66);c.lineTo(119,-49);c.quadraticCurveTo(124,-42,117,-37);c.lineTo(106,-36);c.quadraticCurveTo(98,-33,90,-36);c.lineTo(78,-38);c.closePath();c.fill();c.stroke();c.fillStyle='#ecc46a';c.beginPath();c.ellipse(101,-61,8,3,.75,0,7);c.fill();
 c.fillStyle=K0;c.beginPath();c.arc(103,-55,2.5,0,7);c.arc(117,-44,1.6,0,7);c.fill();c.lineWidth=2;c.beginPath();c.moveTo(119,-39);c.lineTo(109,-41);c.stroke();
 const bo=()=>{c.beginPath();c.moveTo(94,-68);c.bezierCurveTo(80,-84,60,-66,68,-48);c.bezierCurveTo(74,-34,95,-38,92,-52);c.bezierCurveTo(90,-60,79,-59,80,-51);};c.strokeStyle=K0;c.lineWidth=13;bo();c.stroke();c.strokeStyle='#f0e2c0';c.lineWidth=8;bo();c.stroke();c.strokeStyle='#b99f6c';c.lineWidth=1.6;[[84,-74],[72,-68],[67,-56],[72,-44],[83,-41]].forEach(([a,b],k)=>{const u=[-1.2,-2,2.9,2.3,1.6][k];c.beginPath();c.moveTo(a-Math.cos(u)*3.4,b-Math.sin(u)*3.4);c.lineTo(a+Math.cos(u)*3.4,b+Math.sin(u)*3.4);c.stroke();});c.restore();}
 if(kat!==0&&kat!==1){/* ön ayaklar, kızak ve tekerlekler */ln(6,'#a86a34',()=>{c.moveTo(-46,-97);c.lineTo(54,-97);});[-40,30].forEach(a=>ln(6,'#b87a40',()=>{c.moveTo(a-14,-20);c.lineTo(a+4,-95);c.lineTo(a+18,-20);}));ln(8,'#9a6030',()=>{c.moveTo(-66,-19);c.lineTo(62,-19);});[-44,38].forEach(a=>tek(a,-13,13));}c.restore();}
function kocCiz(x,y,s,it){const at=k=>{const c=hazir('koc'+k,230,120,q=>kocKat(q,100,108,1,0,k),230*s);if(c)g.drawImage(c,x+(k===1?it*s:0)-100*s,y-108*s-(k===1?Math.abs(it)*.12*s:0),230*s,120*s);};at(0);at(1);
 g.strokeStyle='#e8d3a0';g.lineWidth=2.6*s;g.beginPath();[-32,36].forEach(a=>{[-5,5].forEach(d=>{g.moveTo(x+a*s,y-94*s);g.lineTo(x+(a+d+it)*s,y-46*s);});});g.stroke();at(2);}
/* ---------- olaylar ---------- */
function yazi(s,x,y,c){yaz.push({s,x,y,c:c||'#ffe6a8',t:0});if(yaz.length>7)yaz.shift();}
function toz(x,y,n,c,h){if(HF)n=Math.ceil(n/3);for(let i=0;i<n&&par.length<160;i++)par.push({x,y,vx:(R()*2-1)*(h||70)*U,vy:-R()*(h||70)*1.3*U,t:.4+R()*.6,c,r:(1+R()*3)*U});}
function mesaj(s,sn){q('.kfm').textContent=s;mesajT=sn||0;}
const hazirMi=a=>M(K)[a]&&!(H1&&H1.dol[a]>0)&&!(BM&&(BM.el[a]<=0||BM.dol[a]>0));
/* NIS: seçili top ya da mancınık. Kaleye dokununca o atar; doluyorsa hazır olan öteki atar */
let NIS=null;const baskinda=(x,y)=>!!(CK&&Math.hypot(CK.x-x,CK.y-y)<85*U),vurulur=(x,y)=>baskinda(x,y)||bolge(x,y).tip!=='bos';
function okAtis(x,y){const o=OKB;if(!H1||!o||!BN)return false;if(o.n<=0){mesaj('Okun kalmadı, pazardan al',2);return true;}const b=bolge(x,y),bs=baskinda(x,y);if(!bs&&b.tip!=='burc'&&b.tip!=='kule'&&b.tip!=='kapikule'){mesaj('Ok sura işlemez, burçtaki okçulara nişan al',2.5);return true;}
 const d=Math.hypot(x-BN.x,y-BN.y);if(d>okMen()){mesaj('Menzil dışı. Atından surlara doğru yol çiz',2.5);return true;}if(BN.cd>0){mesaj(o.kun?'Yay kuruluyor':'Yay geriliyor',1.2);return true;}
 o.n--;o.at++;window.__ok62.esit(o);BN.cd=o.dol;BN.at=.6;BN.a=Math.atan2(y-BN.y+46*U,x-BN.x);BN.yn=x<BN.x?-1:1;ses('ok');uc.push({ok:1,ben:1,x0:BN.x,y0:BN.y-46*U,x,y,t:0,s:.25+d/((o.kun?900:680)*U),h:(o.kun?12:46)*U});hud();return true;}
/* 1 birlik: Türk yayının oku; kundaklı yay bir atışta birkaç kişi eksiltir */
function okIsabet(u){if(!H1||!OKB)return;const w=OKB.has/60,b=bolge(u.x,u.y);if(baskinda(u.x,u.y)){const o=Math.max(1,Math.round(CK.g0*.05*w));CK.g=Math.max(0,CK.g-o);dus(o);yazi(`−${o} baskıncı`,u.x,u.y-16*U,'#ffe6a8');}
 else{const n=Math.max(1,Math.round(w*1.4));dus(n);yazi(`−${n} savunan`,u.x,u.y-16*U,'#ffe6a8');if(b.tip==='burc'){const c=KC.C(K);let e=-1,m=20;Y.G.OKX.forEach((ox,i)=>{const d=Math.abs(ox-b.wx);if(c.okcu[i]&&d<m){m=d;e=i;}});BN.is=(BN.is||0)+w;if(e>=0&&BN.is>=1.9){BN.is=0;c.okcu[e]=false;}}}
 par.push({fx:1,x:u.x,y:u.y,t:.3,m:.3,s:34*U});hud();}
function kaleyeAt(x,y){if(NIS==='ok'&&H1&&OKB)return okAtis(x,y);const L=[NIS,'top','mancinik'].filter((a,i,D)=>a&&M(K)[a]&&D.indexOf(a)===i);if(!L.length)return false;const a=L.find(hazirMi);if(a)atesEt(a,x,y);else mesaj(BM?'Atışların bitti ya da dolduruyor':'Dolduruyorlar, biraz bekle',2);hud();return true;}
function bolge(x,y){const k=Y.k,wx=x/k,wy=y/k,{GM,DX}=Y.G;
 if(wx>=GM.kx-6&&wx<=GM.kx+GM.kw+6&&wy>=GM.kTop-8&&wy<=GM.YB+8)return {tip:'kapi',ad:'Kapı'};
 const i=DX.findIndex(([a,b])=>wx>=a&&wx<b);if(i>=0&&wy<GM.YT+3&&wy>GM.YT-24)return {tip:'burc',i,wx,ad:'Okçular'};if(i>=0&&wy>=GM.YT&&wy<=GM.YB+10)return {tip:'duvar',i,ad:'Sur'};
 if(wy>GM.YT-34&&wy<GM.YB+6)return wx>=DX[1][1]&&wx<DX[2][0]?{tip:'kapikule',ad:'Kapı kulesi'}:{tip:'kule',ad:'Burç'};
 return {tip:'bos',ad:''};}
function atesEt(a,x,y){if(!hazirMi(a)){mesaj(BM&&BM.el[a]<=0?'Bugünlük atışı bitti':'Dolduruyor, biraz bekle',2);return;}
 const oto=false;if(H1)H1.dol[a]=a==='top'?8:6;else if(BM){BM.el[a]--;K.bm41={g:K.gun||0,el:{mancinik:BM.el.mancinik,top:BM.el.top}};BM.dol[a]=1.1;BM.bos=0;}const y0=YER[a](),sap=cl(9-muh()/90,2.5,9)*Y.k;kol[a]=1;ses(a==='top'?'top':'mancinik');if(a==='top'){toz(y0[0]-46*U,y0[1]-56*U,12,'#d8cfc2',60);sars=Math.max(sars,.25);}
 uc.push({a,x0:y0[0]-(a==='top'?48*U:0),y0:y0[1]-(a==='top'?58*U:110*U),x:x+(R()*2-1)*sap,y:y+(R()*2-1)*sap*.8,t:0,s:a==='top'?.6:1.2,h:(a==='top'?26:170)*U,oto});}
/* bir gün surları döv: kurulu her aletin 3 atışı var, nişanı oyuncu alır; atışlar bitince gün geçer */
let BM=null;
function dov(){if(BM||H1)return;const al=['mancinik','top'].filter(a=>M(K)[a]);if(!al.length)return gunGec();SEC=null;KURP=null;const es=K.bm41&&K.bm41.g===(K.gun||0)?K.bm41.el:null;/* oyun kapanıp açılınca atışlar yenilenmez */BM={el:{mancinik:al.includes('mancinik')?(es?es.mancinik:ATIS):0,top:al.includes('top')?(es?es.top:ATIS):0},dol:{mancinik:0,top:0},bos:0};NIS=al.includes('top')?'top':al[0];KM.y=-UST();kisit();mesaj('Kaleye dokun, oraya atsınlar',0);dugmeler();}
function dovAdim(dt){if(!BM)return;for(const a in BM.dol)BM.dol[a]=Math.max(0,BM.dol[a]-dt);if(!BM.son&&BM.el.mancinik+BM.el.top>0)return;BM.bos+=dt;if(BM.bos<1.8||uc.length)return;BM=null;gunGec();}
function gunGec(){islem(()=>{kusGun(1);if(!K||K.bitti)return '';const g=geceBaskin();return 'Bir gün geçti.'+(g||' '+((K.kayit&&K.kayit[0])||''));});}
function isabet(u){if(u.dus)return karsi(u);const c=KC.C(K),b=bolge(u.x,u.y),top=u.a==='top',z=(H1?.8:1)*(window.__bcSur?window.__bcSur(top):1);let s='',tut=true;
 if(H1&&baskinda(u.x,u.y)){/* çıkış birliğine isabet */const o=Math.max(1,Math.round(CK.g0*(top?.4:.28)));CK.g=Math.max(0,CK.g-o);dus(o);s=`−${o} baskıncı`;}
 else if(b.tip==='burc'){let n=0;Y.G.OKX.forEach((ox,i)=>{if(c.okcu[i]&&Math.abs(ox-b.wx)<(top?22:13)){c.okcu[i]=false;n++;}});const o=Math.round(n*rr(8,15)*z);dus(o);c.duvar[b.i]=Math.max(0,c.duvar[b.i]-(top?8:3)*z);s=o?`−${o} savunan`:'';}
 else if(b.tip==='kapi'){const d=Math.round((top?24:rr(10,15))*z);const v=c.kapi;c.kapi=Math.max(0,c.kapi-d);s=c.kapi<=0?(v>0?'KAPI KIRILDI!':''):`Kapı −${d}`;}
 else if(b.tip==='duvar'){const d=Math.round((top?rr(26,34):rr(8,12))*z),v=c.duvar[b.i];c.duvar[b.i]=Math.max(0,v-d);if(top&&!u.oto)[b.i-1,b.i+1].forEach(j=>{if(j>=0&&j<4)c.duvar[j]=Math.max(0,c.duvar[j]-8);});s=c.duvar[b.i]<=0?(v>0?'GEDİK AÇILDI!':''):`Sur −${d}`;}
 else if(b.tip==='kule'||b.tip==='kapikule'){const o=Math.max(1,Math.round((b.tip==='kule'?rr(2,6):rr(3,8))*z));dus(o);s=`−${o} savunan`;}
 else{tut=false;s='Boşa gitti';}
 toz(u.x,u.y,top?26:16,'#b9a07a',110);toz(u.x,u.y,8,top?'#ff9a3a':'#6a5a4a',90);par.push({fx:1,x:u.x,y:u.y,t:.4,m:.4,s:(top?90:64)*U});sars=Math.max(sars,top?.35:.2);if(s)yazi(s,u.x,u.y-16*U,tut?'#ffe6a8':'#d8cfc2');
 K.sur=KC.hesapSur(c);
 if(!u.oto&&tut){K.moral=cl(K.moral-3,5,100);try{kazan('muhendis',3);}catch(e){}if(K.garnizon<=0&&!H1){yap(()=>kusZafer());return;}}
 if(!H1){try{kaydet();}catch(e){}}hud();}
function dus(n){if(H1){H1.G=Math.max(0,H1.G-n);}else K.garnizon=Math.max(0,K.garnizon-n);}
/* ---------- HÜCUM ---------- */
const SURE=80;
function hucumBasla(){if(H1||!K)return;let o={piyade:1};try{o=orduOran();}catch(e){}SEC=null;const A=orduSay();if(!B.length)diz();
 OKB=window.__ok62?window.__ok62.savas():null;if(OKB&&OKB.n>0&&BN)BN.yol=[[W*.5,Y.yb+Y.L*.34]];/* atını ordunun yanına sürer, yayı kaleye yetişsin */H1={t:0,A,A0:A,G:K.garnizon,G0:Math.max(1,K.garnizon),biz:orduGucHam()*(S.asker.moral/100)*(1+S.beceri.taktik/1000)*(.8+.4*o.piyade)*(erz()>0?1:.85),stok:9,ok:0,okT:0,ic:0,gir:false,dol:{mancinik:2,top:3},bit:0,kz:0,fig:B.length,sonA:A,olu:0,ici:0,yn:0,gedN:0,ckN:0,ck:16+R()*8,kt:5,td:3,oy:6,dk:[1,1,1,1,1]};{const y=K.yedek41||['p3'];BR.forEach(b=>{b.yedek=b.ad==='d_p'&&y.includes(b.id);b.bekle=false;b.oto=0;});}CK=null;BM=null;NIS=M(K).top?'top':M(K).mancinik?'mancinik':OKB&&OKB.n>0?'ok':null;KM.y=-UST();kisit();
 if(KO&&KC.C(K).kapi>0)emir(KO,[],Y.gx,Y.yb);if(KU)emir(KU,[],(Y.dx[3][0]+Y.dx[3][1])/2,Y.yb);
 ses('boru');try{SFX.kalabalik&&SFX.kalabalik();}catch(e){}mesaj(NIS?'Kaleye dokun: ateş! Askere dokun: yolunu çiz':'Askerine dokun, gideceği yolu çiz',8);dugmeler();}
/* sahadaki figürler ordunun SAHA kadarıdır; düşen ya da şehre giren figürün yerine arkadan yenisi gelir, asker gerçekten bitene kadar */
const SAHA=.45,kisi=()=>H1.A0*SAHA/Math.max(1,H1.fig);
/* açık kapı ve gedikler; birlik en yakın ve en boş olana gider */
function acikYer(b){const c=KC.C(K),L=c.duvar.map((v,i)=>v<=0?(Y.dx[i][0]+Y.dx[i][1])/2:null).filter(v=>v!=null);if(c.kapi<=0)L.push(Y.gx);if(!L.length)return null;
 const yuk=x=>BR.filter(o=>o!==b&&o.ad==='d_p'&&canli(o)&&o.hed&&(o.hed.tip==='kapi'||o.hed.tip==='gedik')&&Math.abs(o.hed.x-x)<20*U).length*150*U;return L.map(x=>[x,Math.abs(x-b.x)+yuk(x)]).sort((p,q)=>p[1]-q[1])[0][0];}
const surYeri=b=>{const a=acikYer(b);if(a!=null)return a;const [p,q]=Y.dx[{p1:0,p2:1,p3:2}[b.id]];return (p+q)/2;};
/* kapı kırılınca ya da gedik açılınca merdivendeki ve boştaki birlikler oraya akar; geride tuttuğun ve elle durdurduğun birlik kalır */
function yolAcildi(){const L=BR.filter(b=>b.ad==='d_p'&&canli(b)&&!b.yedek&&!b.bekle&&!(b.hed&&b.hed.tip!=='mer'));L.forEach(b=>{b.hed=null;});L.forEach(b=>emir(b,[],acikYer(b),Y.yb));mesaj(L.length?'Yol açıldı! Birlikler içeri akıyor':'Yol açıldı, askerini içeri sür!',4);}
function yedekDegis(id){const b=BR.find(o=>o.id===id);if(!b||!canli(b))return;b.yedek=!b.yedek;K.yedek41=BR.filter(o=>o.yedek).map(o=>o.id);if(b.yedek){const p=yerAl(b.id);emir(b,[],p[0],Math.max(p[1],Y.yb+.42*Y.L));b.hed=null;mesaj('Bu birlik geride kalır, baskın çıkarsa karşılar',3);}else{emir(b,[],surYeri(b),Y.yb);mesaj('Hücuma katılıyor',2);}dugmeler();}
/* bırakılan yer kalede nereye denk geliyor */
function hedef(x,y){if(y>Y.yb+34*U||y<Y.yt-70*U)return null;const c=KC.C(K);if(Math.abs(x-Y.gx)<Y.gw*.95)return {tip:'kapi',x:Y.gx};
 if(KU&&KU.vardi&&Math.abs(x-KU.x)<34*U)return {tip:'kule',x:KU.x};let i=Y.dx.findIndex(([a,b])=>x>=a&&x<b);if(i<0)i=x<Y.gx?(x<Y.dx[0][0]?0:1):(x>=Y.dx[3][1]?3:2);const [a,b]=Y.dx[i];
 return c.duvar[i]<=0?{tip:'gedik',i,x:(a+b)/2}:{tip:'mer',i,x:cl(x,a+16*U,b-16*U)};}
/* ---- savunanlar nerede: surun beş yeri (4 sur + kapı), ortalama 1. Komutan askerini senin yığıldığın yere kaydırır ama geç yetişir ---- */
const yerNo=b=>{if(b.hed)return b.hed.tip==='kapi'?4:b.hed.tip==='kule'?(b.hed.x<Y.gx?1:2):b.hed.i;if(Math.abs(b.x-Y.gx)<Y.gw)return 4;let e=0,d=1e9;Y.dx.forEach(([a,c],i)=>{const m=Math.abs((a+c)/2-b.x);if(m<d){d=m;e=i;}});return e;};
function savunanKay(dt){const h=H1,z=komutan(K).z,t=[0,0,0,0,0];let n=0;BR.forEach(b=>{if(b.ad!=='d_p'||!canli(b)||b.y>Y.yb+.5*Y.L)return;const c=canli(b);t[yerNo(b)]+=c;n+=c;});if(KO&&KO.hed&&KC.C(K).kapi>0){t[4]+=3;n+=3;}
 for(let i=0;i<5;i++)h.dk[i]+=((n?.45+.55*5*t[i]/n:1)-h.dk[i])*Math.min(1,dt/mix(15,8,z));
 BR.forEach(b=>{if(b.ad!=='d_p'||!b.vardi||!b.hed||b.sasT)return;if(h.dk[yerNo(b)]<.72&&h.t>6){b.sasT=1;h.sas=(h.sas||0)+1;yazi('Şaşırttın!',b.x,Y.yt-34*U,'#a8f0b0');mesaj('Burada savunan az, savunanlar yetişmeden gir!',4);}});}
const dirH=i=>H1&&H1.dk?H1.dk[i]:1;
function emir(o,yol,x,y){o.bos=0;if(H1&&o.ad==='d_p'){o.sasT=0;o.emT=H1.t;/* sura dayanmışken geri çekilen birlik: komutan peşine düşebilir */if((o.hed||o.y<Y.yb+.3*Y.L)&&!hedef(x,y)&&y>Y.yb+.4*Y.L)o.cekT=H1.t;}o.oto=0;o.bekle=!!H1&&!hedef(x,y);o.mer&&o.mer.forEach(m=>{if(m.d==='tasi'){H1&&H1.stok++;m.d='sil';}else if(m.d==='daya')m.br=null;});if(o.mer)o.mer=[];
 let h=hedef(x,y);if(!H1&&(h||y<Y.yb+.22*Y.L)){h=null;mesaj('Buradan öte ok menzili, hücumda gidersin',3);y=Y.yb+.22*Y.L;yol=yol.filter(p=>p[1]>y);}if(!H1)yol=[];
 if(h&&o===KO){if(h.tip!=='kapi'){h={tip:'kapi',x:Y.gx};}}
 if(h&&o===KU){if(h.tip==='kapi'||h.tip==='gedik'){const i=x<Y.gx?1:2;h={tip:'mer',i,x:(Y.dx[i][0]+Y.dx[i][1])/2};}}
 if(h&&o.ad==='d_o'){h=null;y=Y.yb+.2*Y.L;yol=yol.filter(p=>p[1]>y);}
 if(h){const yy=o===KO?Y.yb+12*U:o===KU?Y.yb+12*U:Y.yb+30*U;yol=yol.filter(p=>p[1]>yy+4);yol.push([o===KO?KOX():h.x,yy]);}
 else yol.push([cl(x,30*U,W-30*U),cl(y,o===NS.mancinik||o===NS.top?Y.yb+.5*Y.L:H1?Y.yb+44*U:Y.yb+.22*Y.L,Y.yf-10*U)]);
 /* yol hiçbir zaman surun üstünden ya da meydanın dışından geçmez */const ey=Y.yb+(h?12:44)*U,son1=yol.length-1;yol=yol.map((p,i)=>[cl(p[0],i===son1&&h?-60*U:30*U,W-30*U),cl(p[1],ey,Y.yf-10*U)]);
 o.yol=yol;o.hed=h;o.vardi=false;if(h&&o.yedek){o.yedek=false;K.yedek41=BR.filter(b=>b.yedek).map(b=>b.id);setTimeout(dugmeler,0);}if(o.v!=null)o.v=0;
 if(h){if(h.tip==='kapi'&&o!==KO&&KC.C(K).kapi>0)mesaj('Kapı sağlam, önce koçbaşını sür',3);else mesaj('',0);}}
function hepsi(){if(!H1)return;const c=KC.C(K);if(KO&&c.kapi>0&&!KO.hed)emir(KO,[],Y.gx,Y.yb);if(KU&&!KU.hed)emir(KU,[],(Y.dx[3][0]+Y.dx[3][1])/2,Y.yb);
 BR.filter(b=>b.ad==='d_p'&&!b.yedek&&!b.hed&&canli(b)).forEach(b=>emir(b,[],surYeri(b),Y.yb));BR.forEach(b=>{b.oto=0;});mesaj(BR.some(b=>b.yedek&&canli(b))?'Hücum! Geride tuttuğun birlik bekliyor':'Hücum! Şehre girin!',2);}
const mers=()=>BR.reduce((a,b)=>a.concat(b.mer),[]);
/* bir birliğin içeri girebileceği yollar */
function girisler(br){const c=KC.C(K),h=br.hed;if(!H1||!h||!br.vardi)return [];if(h.tip==='mer'&&c.duvar[h.i]<=0){h.tip='gedik';h.x=(Y.dx[h.i][0]+Y.dx[h.i][1])/2;}
 if(h.tip==='mer')return br.mer.filter(m=>m.d==='daya').map(m=>({x:m.x,tip:'mer',m}));if(h.tip==='kule')return KU&&KU.vardi?[{x:KU.x,tip:'kule'}]:[];if(h.tip==='gedik')return [{x:h.x,tip:'gedik'}];return c.kapi<=0?[{x:Y.gx,tip:'kapi'}]:[];}
function temas(){let t=0;const v={};BR.forEach(b=>{if(b.ad!=='d_p'||!canli(b))return;const L=girisler(b);if(!L.length)return;const k=L[0].tip==='mer'?'m'+b.id:L[0].tip+Math.round(L[0].x),w=L[0].tip==='mer'?.42*L.length:{kule:1.1,kapi:1.3,gedik:1.1}[L[0].tip];t+=(v[k]?w*.35:w)*(b.oto?.4:1);v[k]=1;});return t;}
function yuru(o,hz,dt){let k=hz*dt;while(k>0&&o.yol.length){const [x,y]=o.yol[0],a=x-o.x,e=y-o.y,u=Math.hypot(a,e);if(u<=k){o.x=x;o.y=y;k-=u;o.yol.shift();if(!o.yol.length)return true;}else{o.x+=a/u*k;o.y+=e/u*k;k=0;}}return false;}
function hareket(dt){if(BN){yuru(BN,118*U,dt);BN.cd=Math.max(0,BN.cd-dt);BN.at=Math.max(0,BN.at-dt);}BR.forEach(b=>{if(yuru(b,(b.ad==='d_o'?46:b.yedek&&CK?96:54)*U,dt)){b.vardi=true;b.mt=0;if(!H1)yerKoy(b.id,b.x,b.y);}});
 for(const a in NS)if(yuru(NS[a],60*U,dt)&&!H1)yerKoy(a,NS[a].x,NS[a].y);
 if(KO&&yuru(KO,38*U,dt)){KO.vardi=true;if(!H1)yerKoy('koc',KO.x,KO.y);}if(KU&&yuru(KU,30*U,dt)){KU.vardi=!!KU.hed;if(!H1)yerKoy('kule',KU.x,KU.y);else if(KU.vardi){yazi('Kule sura yapıştı!',KU.x,Y.yt-30*U);ses('kalkan');sars=.3;mesaj('Askerini kuleye sürükle',4);}}}
/* ---------- KALENİN KARŞI SALDIRISI ---------- */
let CK=null;/* kapıdan çıkan birlik */
const uzak=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function komutan(k){if(k.kmt41)return k.kmt41;let b=2,ad='Kale komutanı',h=0;try{b=CITY_EK[k.sehir].b;ad=CITY_EK[k.sehir].lord||ad;}catch(e){}for(const c of String(k.sehir||k.ad))h=(h*31+c.charCodeAt(0))%997;let d=1;try{d=Z().dusman||1;}catch(e){}
 const z=cl(.12+b*.16+h/997*.32+(d-1)*.5,.12,1);return k.kmt41={ad,z,un:z<.38?'toy':z<.62?'tecrübeli':'kurnaz'};}
const koruma=(x,y,r)=>BR.reduce((a,b)=>a+(b.ad==='d_p'&&Math.hypot(b.x-x,b.y-y)<r*U?canli(b):0),0);
/* baskın hedefleri: alet ne kadar değerli, yanında ne kadar asker var */
function hedefler(){const L=[],m=M(K),f=Math.max(1,B.filter(b=>b.d!=='ol'&&b.ad==='d_p').length),e=(tip,o,d)=>{const k=koruma(o.x,o.y,170);L.push({tip,o,k,p:d-k/f*1.6});};if(KO&&KC.C(K).kapi>0)e('koc',KO,1);if(m.top)e('top',NS.top,.95);if(m.mancinik)e('mancinik',NS.mancinik,.8);if(KU)e('kule',KU,.7);BR.forEach(b=>{if(b.ad==='d_o'&&canli(b))e('okcu',b,.55);});return L;}
function cikisDusun(dt){const h=H1,z=komutan(K).z;h.ck-=dt;
 /* vur ve çekil: toy ve tecrübeli komutan geri kaçanın peşinden kapıyı açar, kurnaz olan yutmaz */if(!CK&&!h.bit&&!h.tz&&h.gedN===0&&h.G>h.G0*.4&&KC.C(K).kapi>0){const b=BR.find(b=>b.cekT!=null&&h.t-b.cekT>1.2&&h.t-b.cekT<5&&canli(b));if(b){h.tz=1;if(z<.62){h.ckN++;cikisBas({tip:'okcu',o:b},z);CK.tz=1;mesaj('Peşinize düştüler, kapı açıldı! Dönüp yollarını kes',5);return;}mesaj('Komutan kurnaz, peşinize düşmedi',3);}}if(CK||h.ck>0||h.G<h.G0*.34||h.t>SURE-14||h.bit||h.ckN>=(z>.62?2:1)||h.gedN>0&&h.ici>0/* içeri giriliyorsa kapıyı savunurlar */)return;h.dus=(h.dus||0)+dt;if(h.dus<.6)return;h.dus=0;h.bek=(h.bek||0)+.6;const L=hedefler();if(!L.length)return;let hd;
 if(R()<z){hd=L.sort((a,b)=>b.p-a.p)[0];/* akıllı komutan açık bekler, çok beklerse yine çıkar */if(hd.p<.45&&h.bek<9)return;}else hd=L[0|R()*L.length];h.bek=0;h.ckN++;h.ck=mix(40,26,z)+R()*6;cikisBas(hd,z);}
function cikisBas(hd,z){const h=H1,n=cl(Math.round(h.G/h.G0*7)+3+Math.round(z*3),5,13),yan=z>.6&&hd.tip!=='koc'&&R()<.8,sx=!yan?Y.gx:hd.o.x<Y.gx?Y.dx[0][0]+6*U:Y.dx[3][1]-6*U,g=h.G*(.1+.1*z);CK={hd:hd.o,tip:hd.tip,z,cx:sx,x:sx,y:Y.yb+6*U,g,g0:g,t:0,yak:0,sv:false,geri:false,B:[]};for(let i=0;i<n;i++){const kl=Math.min(n,4),r=Math.floor(i/kl);CK.B.push({ox:((i%kl)-(kl-1)/2)*22*U,oy:r*20*U-18*U,x:sx+(R()*2-1)*12*U,y:Y.yb-6*U,f:R()*9,d:'yuru',t:0,g:-i*.1});}
 const ne={koc:'koçbaşına',top:'topa',mancinik:'mancınığa',kule:'kuleye',okcu:'okçularına'}[hd.tip];mesaj(`${yan?'Yan kapıdan baskın!':'Dışarı hücum!'} ${ne[0].toUpperCase()+ne.slice(1)} geliyorlar`,5);yazi('BASKIN!',sx,Y.yb-30*U,'#ff9d8e');ses('boru');try{SFX.kalabalik();}catch(e){}}
/* yanan alet elden gider */
let AL=[];
function yakAlet(tip,o){AL.push({x:o.x,y:o.y,t:14,tip});M(K)[tip]=0;if(tip==='koc')KO=null;if(tip==='kule')KU=null;if(NIS===tip)NIS=M(K).top?'top':M(K).mancinik?'mancinik':OKB?'ok':null;dugmeler();yazi('Yandı!',o.x,o.y-90*U,'#ff9d8e');ses('hasar');sars=.35;}
function cikisAdim(dt){const c=CK,h=H1;if(!c)return;c.t+=dt;let pay=0,yk=null,yd=1e9;BR.forEach(b=>{if(b.ad!=='d_p'||!canli(b)||c.tz&&b.yol.length&&b.cekT!=null&&h.t-b.cekT<9/* çekilen birlik dövüşmez, peşine takar */)return;const d=uzak(b,c);if(d<125*U)pay+=canli(b)*(b.yedek?1.7:1);/* dinlenmiş yedek daha iyi dövüşür */if(d<yd){yd=d;yk=b;}});
 const guc=h.biz*h.A/h.A0*(pay/Math.max(1,h.fig)),bitti=c.tip!=='okcu'&&!M(K)[c.tip];
 if(!c.geri&&(c.g<c.g0*mix(.15,.45,c.z)||c.t>32||bitti||c.z>.6&&guc*.5>c.g&&c.t>3)){c.geri=true;c.sv=false;if(c.z>.6&&!bitti)mesaj('Baskıncılar sıkışınca kaleye çekiliyor',3);}
 /* dışarı çıkanın yolunu kapıda kesersen onlarla birlikte içeri girersin */if(!c.kes&&c.cx===Y.gx&&c.t>2&&c.y>Y.yb+70*U&&KC.C(K).kapi>0&&BR.some(b=>b.ad==='d_p'&&canli(b)>2&&b.emT>h.t-c.t&&Math.hypot(b.x-Y.gx,b.y-Y.yb)<140*U)){c.kes=1;BR.forEach(b=>{b.bekle=false;});c.geri=true;c.sv=false;c.g*=.5;const q=KC.C(K);q.kapi=0;K.sur=KC.hesapSur(q);if(KO){KO.hed=null;KO.yol=[];}yazi('KAPI AÇIK!',Y.gx,Y.yb-64*U,'#a8f0b0');mesaj('Yollarını kestin, kapı açık kaldı! İçeri!',5);ses('boru');sars=.3;}
 const o=c.hd,engel=yk&&yd<(c.tz&&!c.geri&&c.y<Y.yb+135*U?0:60)*U,/* öfkeyle çıkan, kapının önünde oyalanmaz */hx=c.geri?c.cx:o.x,hy=c.geri?Y.yb+4*U:Math.max(Y.yb+36*U,o.y-18*U),a=hx-c.x,e=hy-c.y,m=Math.hypot(a,e),yakin1=m<40*U;c.sv=!c.geri&&(engel||yakin1);if(!c.sv){const k=Math.min(m,(c.geri?76:64)*U*dt);if(m>1){c.x+=a/m*k;c.y+=e/m*k;}if(c.geri&&m<8*U){CK=null;return;}}
 c.kb=c.sv&&yakin1&&c.tip==='koc';
 /* alete ulaştılar ve başında asker yoksa yakarlar */if(!c.geri&&yakin1&&!engel&&c.tip!=='okcu'){if(!c.yak){yazi('Yakıyorlar!',o.x,o.y-100*U,'#ff9d8e');mesaj('Aleti yakıyorlar, asker yetiştir!',4);}c.yak+=dt;if(R()<dt*5)toz(o.x+(R()*2-1)*30*U,o.y-20*U,3,'#ff9a3a',60);if(c.yak>8)yakAlet(c.tip,o);}
 BR.forEach(b=>{if(b.ad==='d_p'&&!b.hed&&!c.geri&&uzak(b,c)>58*U&&(b.yedek||!b.yol.length&&uzak(b,c)<230*U))b.yol=[[c.x,c.y+36*U]];});
 if(c.sv||pay&&!c.geri){const on=Math.min(c.g,guc*.07*dt),bz=c.g*(c.tip==='okcu'&&yakin1&&!pay?.075:.05)*dt;c.g-=on;h.G=Math.max(0,h.G-on);h.A=Math.max(0,h.A-bz);if(R()<dt*3)ses('kilic',.5);if(R()<dt*4)par.push({fx:1,x:c.x+(R()*2-1)*50*U,y:c.y+(8+R()*22)*U,t:.3,m:.3,s:34*U});}
 const sag=c.B.filter(b=>b.d!=='ol');if(sag.length>Math.max(1,Math.ceil((c.n0=c.n0||c.B.length)*c.g/c.g0))){const b=sag[0|R()*sag.length];b.d='ol';b.t=0;}
 c.B.forEach(b=>{b.t+=dt;b.f+=dt;if(b.g<0){b.g+=dt;return;}if(b.d==='ol')return;const X=c.x+b.ox,Z=c.y+b.oy,p=X-b.x,r=Z-b.y,w=Math.hypot(p,r),k=88*U*dt;if(w<=k){b.x=X;b.y=Z;b.d=c.sv?'sav':'dur';}else{b.x+=p/w*k;b.y+=r/w*k;b.d=c.sv&&w<30*U?'sav':'yuru';}});c.B=c.B.filter(b=>!(b.d==='ol'&&b.t>2));}
/* hazırlıkta gece baskını: yanında asker olmayan alet yanabilir */
function geceBaskin(){const z=komutan(K).z;if((K.gun||0)-(K.gb41==null?-9:K.gb41)<4||R()>.08+.17*z||K.garnizon<K.ilk*.25)return '';K.gb41=K.gun||0;const L=[];const m=M(K);[['koc',KO],['kule',KU],['top',NS.top],['mancinik',NS.mancinik]].forEach(([t,o])=>{if(m[t]&&o&&!koruma(o.x,o.y,185))L.push([t,o]);});
 if(L.length&&!K.tahkim){const [t,o]=L[0|R()*L.length],ad=ALET[t][0];yakAlet(t,o);K.kayit.unshift(`Gece baskını: ${ad} yandı.`);return ` Gece baskın yaptılar! Başında asker olmayan alet yandı: ${ad}.`;}
 const k=Math.max(2,Math.round(K.garnizon*.05));K.garnizon=Math.max(1,K.garnizon-k);const l=askerKayipSv(Math.max(1,Math.round(k*.6)));return ` Gece baskın yaptılar, nöbetçilerin püskürttü: ${k} savunan düştü, ${l} asker kaybettin.`;}
/* burçtan gelen taş (dus 1) ve surdan bırakılan kaya (dus 2) */
function karsi(u){const h=H1;toz(u.x,u.y,u.dus===1?20:9,'#b9a07a',100);sars=Math.max(sars,u.dus===1?.22:.1);if(!h)return;let n=u.dus===1?2:1;if(u.dus===1){ses('koc');h.A=Math.max(0,h.A-h.A0*.012*(.5+.5*h.G/h.G0));}else if(u.m)u.m.can-=.14;
 B.filter(b=>b.d!=='ol'&&(u.dus===1?Math.hypot(b.x-u.x,b.y-u.y)<56*U:b.d==='tir'&&b.yol&&b.yol.m===u.m)).slice(0,n).forEach(b=>{b.d='ol';b.t=0;if(u.dus===2)b.y=Y.yb+10*U;});}
function kaleAtis(dt){const h=H1,c=KC.C(K),g=h.G/h.G0;h.kt-=dt;if(h.kt<=0&&h.G>0){h.kt=mix(8,4.5,g)*(h.ok>0?1.5:1);const L=BR.filter(canli).concat(KO&&KO.hed?[KO]:[]);if(L.length){const o=L[0|R()*L.length],sol=R()<.5;ses('mancinik');const mv=c.duvar[sol?0:3]>0;(H1.mk=H1.mk||{})[sol?0:9]=.9;uc.push({a:'tas',dus:1,x0:mv?MSUR(sol?0:9)[0]:sol?Y.dx[0][0]-22*U:Y.dx[3][1]+22*U,y0:Y.yt-34*U,x:o.x+(R()*2-1)*46*U,y:o.y+(R()*2-1)*22*U,t:0,s:1.5,h:120*U});}}
 h.td-=dt;if(h.td<=0){h.td=mix(3.4,1.7,g);const L=mers().filter(m=>m.d==='daya');if(L.length){const m=L[0|R()*L.length];uc.push({a:'tas',dus:2,m,x0:m.x,y0:Y.yt-6*U,x:m.x,y:Y.yb+4*U,t:0,s:.65,h:14*U});}}
 if(h.mk)for(const i in h.mk)h.mk[i]-=dt;if(KO&&KO.vardi&&KO.hed&&c.kapi>0){h.kaz=(h.kaz||2.2)-dt;if(h.kaz<=0)h.kaz=3.6;if(h.kaz>2.6)toz(Y.gx+12*U,Y.G.GM.KB*Y.k+4*U,1,'#3a2412',22);}else h.kaz=0;cikisDusun(dt);cikisAdim(dt);}
function hucumAdim(dt){const h=H1,c=KC.C(K);h.t+=dt;if(h.bit){h.bit-=dt;if(h.bit<=0)hucumBitir();return;}
 kaleAtis(dt);savunanKay(dt);/* emir almayan piyade beklemez, kendi sur bölümüne yürür; bir yere yolladığın birlik orada durur */BR.forEach(b=>{if(b.yedek){if(!CK&&!b.yol.length){const p=yerAl(b.id);if(Math.hypot(p[0]-b.x,p[1]-b.y)>24*U)b.yol=[p];}return;}if(b.ad!=='d_p'||b.hed||b.yol.length||b.bekle||!canli(b))return;b.bos=(b.bos||0)+dt;if(b.bos>5&&!CK){emir(b,[],surYeri(b),Y.yb);b.oto=1;/* emirsiz yürüyen birlik içeri yarı hızla girer */}});h.oy-=dt;if(h.oy<=0){h.oy=13;okYagdir();}
 h.ok=Math.max(0,h.ok-dt);h.okT=Math.max(0,h.okT-dt);for(const a in h.dol)h.dol[a]=Math.max(0,h.dol[a]-dt);
 /* merdivenler: birlik sura varınca iki merdiven dayar, devrilirse yenisini getirir */
 BR.forEach(b=>{const e=b.hed;if(b.vardi&&e&&e.tip==='mer'&&c.duvar[e.i]>0&&canli(b)){b.mt-=dt;const n=b.mer.filter(m=>m.d!=='dus').length;if(n<2&&b.mt<=0){if(h.stok>0){h.stok--;b.mt=n?1.6:.5;const d=b.mer.some(m=>m.d!=='dus'&&m.yn<0)?1:-1;b.mer.push({i:e.i,x:e.x+d*15*U,yn:d,d:'tasi',t:0,can:1,sx:b.x,sy:b.y+50*U});hud();}else if(!n&&!h.uy){h.uy=1;mesaj('Merdiven bitti, kapıyı ya da gediği dene',4);}}}
  b.mer.forEach(m=>{m.t+=dt;if(m.d==='tasi'){if(m.t>1.8){m.d='daya';m.t=0;ses('kalkan');toz(m.x,Y.yb,6,'#b9a07a');}}else if(m.d==='daya'){m.can-=dt*cl(dirH(m.i),.35,1.8)/((9+muh()/150+(h.ok>0?8:0))*(1.6-.6*h.G/h.G0));if(m.can<=0||c.duvar[m.i]<=0){m.d='dus';m.t=0;if(c.duvar[m.i]>0)yazi('Merdiven devrildi',m.x,Y.yt-16*U,'#ff9d8e');}}});b.mer=b.mer.filter(m=>m.d!=='sil'&&!(m.d==='dus'&&m.t>1));});
 if(KO&&KO.vardi&&KO.hed&&c.kapi>0&&!(CK&&CK.kb)){KO.v+=dt;if(KO.v>1.5){KO.v=0;/* 30 Aralık: koçbaşı üçte bir daha az vurur (düz kurallarda surdan 30 yerine 20) */const d=Math.max(1,Math.round((5+muh()/60)*(2/3)*(window.__bcSur?window.__bcSur(0):1)));c.kapi=Math.max(0,c.kapi-d);K.sur=KC.hesapSur(c);ses('koc');sars=Math.max(sars,.22);toz(Y.gx,Y.yb-22*U,10,'#8a6a44',80);yazi(c.kapi<=0?'KAPI KIRILDI!':`Kapı −${d}`,Y.gx,Y.yb-64*U);if(c.kapi<=0){try{SFX.kalabalik();}catch(e){}KO.hed=null;KO.yol=[[Math.max(95*U,Y.gx-175*U),Y.yb+100*U]];}}}
 /* kayıplar: eski dalga kuralı, saniyeye bölünmüş */
 const tem=temas(),pf=Math.min(1.5,tem*.55),ged=c.duvar.filter(v=>v<=0).length+(c.kapi<=0?1:0),ok1=BR.filter(b=>b.ad==='d_o'&&!b.yol.length&&b.y<Y.yb+Y.L*.46&&canli(b)).length,sur=K.sur*(KU&&KU.vardi?.55:1)*Math.pow(.45,ged); if(ged>h.gedN){h.gedN=ged;yolAcildi();}const L=B.filter(b=>b.d!=='ol'),yk=L.length?L.filter(b=>b.y<Y.yb+Y.L*.4).length/L.length:0;
 const biz=h.biz*h.A/h.A0,on=h.G*(1+sur/55)*(K.moral/100+.55)*1.25,vur=(biz*.145*(1+(100-sur)/80)*pf/21+biz*.0022*ok1)*dt,al=Math.min(h.A*.35,on*.16*(sur>50?1.2:.9))*(.22*yk+.7*Math.min(1,pf))*(h.ok>0?.6:1)*(ok1?.9:1)/15*dt;
 const taban=h.G0*.28;h.G=Math.max(taban,h.G-vur);h.A=Math.max(0,h.A-al);
 /* şehre giriş */let iw=0;BR.forEach(b=>{if(b.ad!=='d_p'||!canli(b))return;girisler(b).slice(0,2).forEach(x=>{const w=dirH(yerNo(b));iw+={mer:.16,kule:.55,gedik:1,kapi:1.2}[x.tip]*(b.oto?.5:1)*(x.tip==='mer'||x.tip==='kule'?cl(1.8-.8*w,.5,1.6):cl(1.35-.35*w,.75,1.25));});});h.ic=Math.min(100,h.ic+dt*Math.min(2.2,iw)*2.4*(CK&&CK.sv?.5:1));
 {const ks=kisi();h.olu+=h.sonA-h.A;h.sonA=h.A;if(h.olu>=ks&&L.length){h.olu-=ks;const a=L.filter(b=>b.y<Y.yb+Y.L*.45&&b.d!=='gir'),b=(a.length?a:L)[0|R()*(a.length||L.length)];b.d='ol';b.t=0;}
  /* takviye */h.yn-=dt;if(h.yn<=0&&L.length<Math.min(h.fig,Math.ceil((h.A-h.ici)/ks))){h.yn=.28;let en=null,eb=0;BR.forEach(b=>{const k=b.sl.length-canli(b);if(k>eb){eb=k;en=b;}});if(en){const du=new Set(B.filter(b=>b.br===en&&b.d!=='ol').map(b=>b.si)),si=en.sl.findIndex((v,i)=>!du.has(i)),[ox,oy]=en.sl[si];B.push({br:en,ad:en.ad,ox,oy,si,x:cl(en.x+ox,30*U,W-30*U),y:Y.yf-6*U,f:R()*9,d:'yuru',t:0,ye:1});}}}
 const sag=Math.ceil(10*h.G/h.G0*Math.min(1,K.garnizon/(K.ilk||1)+.2));if(c.okcu.filter(Boolean).length>sag)c.okcu[c.okcu.lastIndexOf(true)]=false;
 h.kz-=dt;if(h.kz<=0){h.kz=.18;const s=L.filter(b=>b.y<Y.yb+Y.L*.5);if(s.length&&h.G>0){const b=s[0|R()*s.length],i=0|R()*10;uc.push({ok:1,x0:Y.G.OKX[i]*Y.k,y0:Y.yt-8*U,x:b.x+rr(-6,6),y:b.y-8*U,t:0,s:.6,h:18*U});if(h.ok<=0)ses('ok');}
  const oo=L.filter(b=>b.d==='at');if(oo.length&&R()<.6){const b=oo[0|R()*oo.length],i=0|R()*10;uc.push({ok:1,x0:b.x,y0:b.y-20*U,x:Y.G.OKX[i]*Y.k,y:Y.yt-4*U,t:0,s:.8,h:60*U});}if(tem>0&&R()<.3)ses('kilic',.4);}
 if(h.ic>=100||h.G<=taban+.5){h.bit=2.6;h.gir=true;q('.kfg').classList.add('ac');mesaj('Şehre girdik! Sokaklarda savaş başlıyor');ses('boru');try{SFX.kalabalik('zafer');}catch(e){}dugmeler();}else if(h.A<h.A0*.12){h.bit=1.2;mesaj('Ordun dağıldı');dugmeler();}else if(h.t>SURE&&!iw){h.bit=1.2;mesaj('Hava karardı, askerler geri çekiliyor');dugmeler();}}
function okYagdir(){const s=B.filter(b=>b.ad==='d_o'&&b.d!=='ol');if(!s.length)return;H1.ok=4;ses('ok');for(let i=0,n=Math.max(10,s.length*2);i<n;i++){const b=s[i%s.length];uc.push({ok:1,x0:b.x,y0:b.y-14*U,x:mix(Y.dx[0][0],Y.dx[3][1],R()),y:Y.yt+rr(-12,6)*U,t:-R()*.7,s:.8,h:110*U});}H1.G=Math.max(0,H1.G-Math.max(1,H1.biz*.01));}
function hucumBitir(){const h=H1,k=K;if(!h)return;if(OKB){window.__ok62.bitti(OKB);if(NIS==='ok')NIS=null;}if(BN){BN.yol=[];BN.x=W/2;BN.y=Y.yb+Y.L*.78;}H1=null;EL=null;CK=null;uc=[];const olen=Math.min(h.A0,Math.round(h.A0-h.A)),k0=k.garnizon;if(h.gir)return iceGir(k,h,olen);k.garnizon=Math.max(0,Math.round(h.G));
 yap(()=>{const kayip=olen>0?askerKayipSv(olen):0,vur=k0-k.garnizon;k.kayit.unshift(`Hücum: ${vur} savunan düştü, sen ${kayip} asker kaybettin.`);k.kayit=k.kayit.slice(0,8);
  kazan('taktik',3);S.asker.moral=cl(S.asker.moral-6,0,100);if(k.garnizon<=0)return kusZafer();kusGun(1);if(S.kusatma!==k||k.bitti)return k.sonMetin||null;if(k.garnizon<=0)return kusZafer();
  if(orduSay()<=0){k.kayit.unshift('Ordun surların dibinde eridi.');return kusBitir(false);}
  k.moral=cl(k.moral-6,5,100);return (`Hücum püskürtüldü. ${vur} savunan düştü, ${kayip} asker kaybettin. Kalede ${k.garnizon} savunan kaldı.`)+yardim(k);});if(K&&S.kusatma===k&&!k.bitti)diz();/* yardım ordusu savaşı açtıysa kuşatma sahası kapanmıştır */}
/* ---------- 2. AŞAMA: kale içinde savaş ekranı ---------- */
try{if(typeof ARAZI==='object'&&!ARAZI.kaleici)Object.defineProperty(ARAZI,'kaleici',{value:Object.assign({},ARAZI.ova,{ad:'Kale içi',i:'🏰'}),enumerable:false});}catch(e){}
function iceGir(k,h,olen){if(olen>0)askerKayipSv(olen);k.garnizon=Math.max(10,Math.round(h.G+k.ilk*.1));/* şehirden silahlanan milis */k.moral=cl(k.moral-8,5,100);k.kayit.unshift('Surlar aşıldı, savaş kale içine taşındı.');k.kayit=k.kayit.slice(0,8);
 if(orduSay()<=0){yap(()=>kusBitir(false));return;}savasBaslat({ad:k.ad+' garnizonu',sayi:k.garnizon,kus:true});const sv=S.savas;if(!sv){yap(()=>kusZafer());return;}
 sv.ic41=1;sv.arazi='kaleici';sv.__an243=-1;sv.dusman.sayi=sv.ilk=k.garnizon;sv.dmoral=cl(k.moral,20,90);S.son=null;kaydet();render();}
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti;const r=_sb.apply(this,arguments);try{if(sv&&sv.ic41&&!once&&S.kusatma){S.kusatma.ic41son=s;S.kusatma.ic41kal=Math.max(0,Math.round(sv.dusman.sayi||0));}}catch(e){if(window.console)console.error('kf41 ic',e);}return r;};}catch(e){}
/* savaş ekranı kapanınca sonucu kuşatmaya işle */
function icSonuc(){const k=S&&S.kusatma;if(!k||!k.ic41son||S.savas||S.esirSecim||S.duello)return;const s=k.ic41son;k.ic41son=null;setTimeout(()=>{if(S.kusatma!==k||k.bitti)return;if(s==='zafer'){k.garnizon=0;yap(()=>kusZafer());return;}
 if(orduSay()<=0){yap(()=>kusBitir(false));return;}k.garnizon=Math.max(5,k.ic41kal||5);islem(()=>{kusGun(1);return `Kale içinde tutunamadın, surların dışına çekildin. Kalede ${k.garnizon} savunan kaldı.`;});},0);}
/* her savaş kendi akar: dalgalar beklemeden birbirini izler (eğitim savaşı hariç). Duraklat, parmak ekrandayken ve açık pencere akışı bekletir */
let akT=0,akP=0;['pointerdown','pointerup','pointercancel'].forEach(o=>window.addEventListener(o,()=>{akP=o==='pointerdown'?Date.now():0;if(akT>1)akT=1;},{passive:true,capture:true}));
setInterval(()=>{const sv=typeof S!=='undefined'&&S&&S.savas,cs=window.__canliSavas;if(!sv||cs&&cs.d.acik||sv.ogr||sv.faz==='konus'||S.duello){akT=0;return;}if(sv.rapor&&!sv.raporAcik&&sv.faz==='sec'&&!sv.bitti){/* haberci kartı akışı kesmesin; sen önde dövüşüyorsan meydan düellosu yine çıkar */try{krlTik('krl',{dataset:{t:'sr159',k:'tamam'}});}catch(e){sv.rapor=null;render();}return;}const b=document.querySelector('[data-bv="saldir"]');if(sv.bitti||sv.faz!=='sec'||!b||!b.offsetWidth){akT=0;return;}
 const r=b.getBoundingClientRect(),u=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(document.hidden||window.__bvPause||(window.__ps243||{}).acik||akP&&Date.now()-akP<8000||!u||!b.contains(u))return;akT+=.5;const n=b.lastChild;if(n&&n.nodeType===3){const y='⚔ SALDIR '+Math.max(1,Math.ceil(4-akT));if(n.nodeValue!==y)n.nodeValue=y;}if(akT>=4){akT=0;b.click();}},500);
function yardim(k){if(S.kusatma===k&&!k.bitti&&k.tetik==='yardim'&&window.__ks114f){window.__ks114f.yardimSavas(k,false);return ' 📯 Yardım ordusu geldi! Meydan savaşı başlıyor.';}return '';}
/* ---------- figür hareketi ---------- */
function figur(dt){const GR=new Map(BR.map(b=>[b,girisler(b)]));
 B.forEach((b,n)=>{b.t+=dt;b.f+=dt;if(b.d==='ol')return;const br=b.br,L=GR.get(br)||[],hz=(b.ad==='d_o'?62:74)*U*dt;
  const git=(x,y)=>{const a=x-b.x,e=y-b.y,u=Math.hypot(a,e);if(u<=hz){b.x=x;b.y=y;return true;}b.x+=a/u*hz;b.y+=e/u*hz;return false;};
  const sal=H1&&!H1.bit&&br.hed&&br.vardi&&b.ad==='d_p';
  if(b.ye){/* takviye koşarak yetişir */if(!br.vardi||!br.hed?git(br.x+b.ox,br.y+b.oy)||git(br.x+b.ox,br.y+b.oy):git(br.x+b.ox*.8,br.y+60*U)||git(br.x+b.ox*.8,br.y+60*U))b.ye=0;b.d='yuru';return;}
  if(!sal){if(b.d==='tir'||b.d==='ust'||b.d==='gir')b.y=Y.yb+8;b.yol=null;const dur=git(br.x+b.ox,br.y+b.oy);b.d=!dur||br.yol.length?'yuru':CK&&CK.sv&&b.ad==='d_p'&&uzak(br,CK)<125*U?'sav':H1&&b.ad==='d_o'&&br.y<Y.yb+Y.L*.46?'at':'dur';return;}
  if(b.d==='tir'){const m=b.yol&&b.yol.m;if(m&&m.d!=='daya'){b.d='yuru';b.y=Y.yb+8*U;b.yol=null;return;}b.y-=46*U*dt;if(b.y<=Y.yt+4*U){b.d='ust';b.t=0;}return;}
  if(b.d==='ust'){const m=b.yol&&b.yol.m;if(m&&m.d!=='daya'){b.d='yuru';b.x=m.x;b.y=Y.yb+8*U;b.yol=null;}else if(b.t>1.2&&sigar()){b.d='ic';H1.ici+=kisi();}return;}
  if(b.d==='gir'){b.y-=26*U*dt;if(b.y<Y.yb-26*U)b.d='ic';return;}
  if(!b.yol||(b.yol.m&&b.yol.m.d!=='daya'))b.yol=L.length?L[n%L.length]:null;
  if(!b.yol){b.d=git(br.x+b.ox*.8,br.y+26*U+b.oy*.7)?'sav':'yuru';return;}
  const s=((n%3)-1)*9*U;if(git(b.yol.x+(b.yol.tip==='mer'?0:s),Y.yb+(b.yol.tip==='mer'||b.yol.tip==='kule'?8:14+(n%4)*9)*U)){const y=b.yol,tr=y.tip==='mer'||y.tip==='kule';if(tr?B.filter(o=>o!==b&&(o.d==='tir'||o.d==='ust')&&o.yol&&o.yol.x===y.x).length<3:sigar()){b.d=tr?'tir':'gir';b.t=0;if(!tr)H1.ici+=kisi();}else b.d='sav';}else b.d='yuru';});
 B=B.filter(b=>b.d!=='ic'&&!(b.d==='ol'&&b.t>2.2));}
/* içeri giren asker sayısı "Şehre giriş" yüzdesiyle birlikte artar */
const sigar=()=>H1&&H1.ici<H1.A0*.6*H1.ic/100;
/* ---------- çizim ---------- */
const altin='#ffe08a';
function halkaC(x,y,rx,ry){g.fillStyle='rgba(255,224,138,.2)';g.strokeStyle=altin;g.lineWidth=3*U;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.stroke();}
function yolCiz(x,y,L,c){if(!L.length)return;g.strokeStyle='rgba(20,10,4,.6)';g.lineWidth=7*U;g.lineJoin=g.lineCap='round';const p=()=>{g.beginPath();g.moveTo(x,y);L.forEach(a=>g.lineTo(a[0],a[1]));g.stroke();};p();g.strokeStyle=c;g.lineWidth=4*U;g.setLineDash([12*U,9*U]);p();g.setLineDash([]);const a=L[L.length-1];g.fillStyle=c;g.beginPath();g.arc(a[0],a[1],7*U,0,7);g.fill();}
function ciz(t){const z=KM.z*RT,sx=Math.round((R()*2-1)*sars*8),sy=Math.round((R()*2-1)*sars*8);if(GL){KZ=Y.zk*2.6;GL.basla(t,sx/RT,sy/RT);}else{KZ=Math.pow(1.12,Math.round(Math.log(z)/Math.log(1.12)));const ar=arka(t);g.setTransform(1,0,0,1,0,0);g.drawImage(ar,sx,sy);g.setTransform(z,0,0,z,-KM.x*z+sx,-KM.y*z+sy);}
 hasarCiz(H1&&H1.dur?0:.016);const m=M(K),c=KC.C(K),L=[],e=(y,f)=>L.push([y,f]),fr=krk(),h41=Y.yb-Y.yt;
 if(Y.G.GM.kt){const [bx,by]=Y.G.GM.kt;[bx,360-bx].forEach(x=>bayrak(x*Y.k,by*Y.k+3*U,34*U,fr,t));}
 c.duvar.forEach((v,i)=>{if(v<45){const [a,b]=Y.dx[i];if(v<30)alev(a+(b-a)*(i%2?.86:.14),v<=0?Y.yb-2*U:Y.yt+h41*.55,(v<=0?24:18)*U,t+i*3);}});if(c.kapi<=0)alev(Y.gx+12*U,Y.yb-3,22*U,t);
 /* surdaki savunanlar */const da=Y.G.ad==='osm'||Y.G.ad==='lib'||Y.G.ad==='dog'?'e_o':'v_o';c.okcu.forEach((v,i)=>{if(!v)return;const wx=Y.G.OKX[i],k=Y.G.DX.findIndex(([a,b])=>wx>=a&&wx<b);if(k>=0&&c.duvar[k]<=0)return;if(i===0||i===9){const s=H1&&H1.mk&&H1.mk[i]>0;surda(s?'manc_bos':'manc',wx*Y.k,Y.yt,46*U,.74,i===9);return;}const at=H1&&!H1.bit&&!(H1.ok>0);kare(g,da,at?2:0,Math.floor(t*(at?2.4:1.6)+i*1.7)%4,wx*Y.k,Y.yt+1,(H1&&H1.ok>0?40:50)*U,false,.7);});
 /* savunanın yığıldığı ve boş bıraktığı yer gözle görünür */if(H1&&!H1.bit&&H1.dk)Y.dx.forEach(([a,b],i)=>{if(c.duvar[i]<=0)return;const n=Math.round(H1.dk[i]*2.2-1.2);for(let j=0;j<n;j++)kare(g,dusman(),0,Math.floor(t*1.8+j)%4,a+(b-a)*(j+.7)/(n+.4),Y.yt+2,44*U,false,.66);if(H1.dk[i]<.62)yazDur('zayıf',(a+b)/2,Y.yt-30*U,'#a8f0b0');else if(H1.dk[i]>1.7)yazDur('kalabalık',(a+b)/2,Y.yt-46*U,'#ffb4a4');});
 if(c.kapi>0)surda(H1&&H1.kaz>2.6?'kazan_dok':'kazan',Y.gx,Y.G.GM.KB*Y.k,40*U,.72);
 if(!H1&&!BM){const my=Y.yb+.2*Y.L;g.strokeStyle='rgba(255,190,150,.75)';g.lineWidth=3*U;g.setLineDash([14*U,12*U]);g.beginPath();g.moveTo(0,my);g.lineTo(W,my);g.stroke();g.setLineDash([]);yazDur('kalenin ok menzili',cl(W*.58,KM.x+100/KM.z,KM.x+(SW-100)/KM.z),my-8*U,'#ffd9bf');
  Object.keys(ALET).forEach(a=>{if(m[a])return;const [x,yy]=yerAl(a);g.globalAlpha=.6;if(a==='koc')kocCiz(x,yy,KS(),0);else parca(a==='mancinik'?'manc':a,x,yy,(a==='kule'?92:a==='top'?88:104)*U,{flip:a==='top'});g.globalAlpha=1;yazDur('+ Kur',x,yy-34*U,altin);});}
 if(CK)CK.B.forEach(b=>{if(b.g<0)return;let r=0,k=Math.floor(b.f*2)%4;if(b.d==='ol'){r=3;k=Math.min(3,Math.floor(b.t*5));}else if(b.d==='yuru'){r=1;k=Math.floor(b.f*7)%4;}else if(b.d==='sav'){r=2;k=Math.floor(b.f*4)%4;}e(b.y+(b.d==='ol'?-6:0),()=>{if(b.d==='ol')g.globalAlpha=cl(2-b.t,0,1);kare(g,'bas',r,k,b.x,b.y,62*olc(b.y));g.globalAlpha=1;});});
 AL.forEach(a=>e(a.y,()=>{g.globalAlpha=cl(a.t,0,1);yanik(a.tip,a.x,a.y);g.globalAlpha=1;if(a.t<5)return;alev(a.x-14*U,a.y,40*U*Math.min(1,(a.t-5)/3),t);alev(a.x+16*U,a.y+4*U,30*U*Math.min(1,(a.t-5)/3),t+2);}));
 /* seçili birlik, çizilen yollar */
 if(H1||EL&&EL.o){[...BR,KO,KU,BN].forEach(o=>{if(o&&o.yol.length)yolCiz(o.x,o.y,o.yol,'#8fd0ff');});}
 if(H1)BR.forEach(b=>{if(b.yedek&&canli(b)&&!CK)yazDur('geride',b.x,b.y-58*U,'#bfe0ff');});
 const sl=EL&&EL.o||SEC&&(BR.find(b=>b.id===SEC)||(SEC==='koc'?KO:SEC==='kule'?KU:NS[SEC]||null));if(sl)halkaC(sl.x,sl.y,(sl===KO?84:sl===KU?46:NS[sl.id]?64:74)*U,(sl===KO?26:sl===KU?22:44)*U);
 const ya=Y.yf-Y.L*.05;e(ya,()=>{bayrak(W*.4,ya-4,58*U,'#2f6fc4',t);parca('otag',W*.27,ya,118*U);});e(ya+1,()=>parca('cadir',W*.7,ya,86*U));e(ya+2,()=>parca('sandik',W*.88,ya+2,52*U));e(ya-6*U,()=>parca('araba',W*.08,ya-4*U,58*U));
 e(ya+3,()=>{parca('ates',W*.5,ya+4*U,50*U);alev(W*.5,ya-14*U,22*U,t);});
 if(K.tahkim)[[.07,.3],[.93,.3],[.07,.55],[.93,.55]].forEach(([a,b])=>{const y=Y.yb+Y.L*b;e(y,()=>parca('kazik',W*a,y,62*U,{flip:a>.5}));});
 /* okçuların önünde hasır siper */BR.forEach(b=>{if(b.ad!=='d_o'||b.yol.length||!canli(b))return;const y=b.y-30*U;e(y,()=>[-36,36].forEach(d=>parca('hasir',b.x+d*U,y,30*U)));});
 if(m.mancinik){const [x,y,w]=YER.mancinik();e(y,()=>{parca(kol.mancinik>.35?'manc_bos':'manc',x,y,w*.84);parca('kayalar',x+w*.72,y+14*U,38*U);const v=kol.mancinik>0;er(x+w*.52,y+3,v?2:1,v?t*8:0);er(x-w*.44,y+5,v?2:1,v?t*8+2:0,0,true);});}
 if(m.top){const [x,y,w]=YER.top();e(y,()=>{parca('top',x+kol.top*9*U,y,w*.72,{flip:1});if(kol.top>.55){const f=hazir('flas',60,60,q=>{const r=q.createRadialGradient(30,30,2,30,30,29);r.addColorStop(0,'#fffbe0');r.addColorStop(.35,'#ffd35a');r.addColorStop(.7,'rgba(255,130,30,.6)');r.addColorStop(1,'rgba(255,90,20,0)');q.fillStyle=r;q.fillRect(0,0,60,60);},60*U);g.drawImage(f,x-w*.36-30*U,y-w*.58-30*U,60*U,60*U);}const v=kol.top>0;er(x+w*.1,y+9*U,v?2:1,v?t*8:0);parca('gulle',x-w*.52,y+10*U,38*U);});}
 if(KO){const vr=KO.vardi&&KO.hed?(u=>u<.75?-22*Math.sin(u/.75*1.57):-22+30*(u-.75)/.25)(KO.v/1.5):0,yr=KO.yol.length||vr,s=KS();e(KO.y,()=>{[[-58,-30],[8,-32]].forEach(([a,b],i)=>er(KO.x+a*s,KO.y+b*s,1,yr?t*7+i:0,56));kocCiz(KO.x,KO.y,s,vr);[[-78,2],[-8,9],[24,8]].forEach(([a,b],i)=>er(KO.x+a*s,KO.y+b*s,1,yr?t*7+i*2:0,56));});}
 if(KU){const p=cl((Y.yb+Y.L*.3-KU.y)/(Y.L*.28),0,1),KA=N.kule?N.kule.height/N.kule.width:1.15,kw=mix(96*U,(Y.yb-Y.yt)*1.3/KA,p),kh=kw*KA,yr=KU.yol.length>0;e(KU.y+1,()=>{const kx=KU.x+(yr?Math.sin(t*9)*U:0);parca('kule',kx,KU.y,kw);bayrak(kx-kw*.05,KU.y-kh*.9,kh*.24,'#2f6fc4',t);er(kx-kw*.45,KU.y+8*U,1,yr?t*7:0);er(kx+kw*.4,KU.y+9*U,1,yr?t*7+2:0);});}
 mers().forEach(o=>{const im0=isle('merdiven');if(!im0)return;const hh=(Y.yb-Y.yt)*1.12,ww=hh*im0.width/im0.height,im=hazir('mer',100,100*hh/ww,q=>{q.drawImage(im0,0,0,100,100*hh/ww);},ww);
  if(o.d==='tasi'){const p=cl(o.t/1.8,0,1),y=mix(o.sy,Y.yb+10*U,p);e(y,()=>{const x=mix(o.sx,o.x,p);g.save();g.translate(x,y-18*U);g.rotate(Math.PI/2*(1-Math.max(0,p*4-3)));g.drawImage(im,-ww*.4,-hh*.4,ww*.8,hh*.8);g.restore();[-20,20].forEach((d,i)=>er(x+d*U,y+4,1,t*7+i));});}
  else if(o.d!=='sil')e(Y.yb+4,()=>{g.save();g.translate(o.x,Y.yb+8*U);if(o.d==='dus'){g.rotate(o.t*1.5);g.globalAlpha=Math.max(0,1-o.t);}else if(o.can<.35)g.rotate(Math.sin(t*22)*.035);g.drawImage(im,-ww/2,-hh,ww,hh);g.restore();});});
 B.forEach(b=>{const s=60*olc(b.y);if(b.d==='tir'){e(Y.yb+14*U,()=>kare(g,b.ad,1,Math.floor(b.f*7)%4,b.x,b.y,50*U));return;}if(b.d==='ust'){if(!b.yol||b.yol.tip!=='mer'&&b.yol.tip!=='kule')return;e(Y.yb+15*U,()=>{kare(g,b.ad,2,Math.floor(b.f*8)%4,b.x-10*U,Y.yt+7*U,50*U);kare(g,dusman(),2,Math.floor(b.f*8+1)%4,b.x+13*U,Y.yt+6*U,50*U);});return;}
  let r=0,k=Math.floor(b.f*2)%4;if(b.d==='ol'){r=3;k=Math.min(3,Math.floor(b.t*5));}else if(b.d==='yuru'||b.d==='gir'){r=1;k=Math.floor(b.f*7)%4;}else if(b.d==='at'||b.d==='sav'){r=2;k=Math.floor(b.f*(b.d==='at'?2.2:3))%4;}else if(b.ad==='d_p'){r=1;k=0;}
  e(b.d==='ol'?b.y-6:b.y,()=>{if(b.d==='ol')g.globalAlpha=cl(2.2-b.t,0,1);else if(b.d==='gir')g.globalAlpha=cl((b.y-Y.yb+26*U)/(16*U),0,1);kare(g,b.ad,r,k,b.x,b.y,s);g.globalAlpha=1;});});
 if(BN)e(BN.y,()=>{const yr=BN.yol.length>0,x=BN.x,y=BN.y,X=H1&&OKB&&(NIS==='ok'||BN.at>0);if(X&&NIS==='ok'&&!H1.bit){g.strokeStyle='rgba(255,224,138,.6)';g.lineWidth=3*U;g.setLineDash([10*U,10*U]);g.beginPath();kavis(x,y,okMen(),Math.PI*1.08,Math.PI*1.92,40);g.stroke();g.setLineDash([]);}
  const sg=yr?BN.yol[0][0]>=x:BN.yn>=0;kare(g,'d_k',yr?1:H1?2:0,Math.floor(t*(yr?8:2))%4,x,y,90*U,!sg);
  if(X){const a=BN.at>0?BN.a:-1.45,cx=x+Math.cos(a)*14*U,cy=y-46*U+Math.sin(a)*14*U,rr0=(OKB.kun?11:17)*U;g.save();g.translate(cx,cy);g.rotate(a);g.lineCap='round';if(OKB.kun){g.strokeStyle='#5a3a1e';g.lineWidth=5*U;g.beginPath();g.moveTo(-16*U,0);g.lineTo(8*U,0);g.stroke();}g.strokeStyle=OKB.kun?'#c3cad4':'#5a3a1e';g.lineWidth=4*U;g.beginPath();kavis(-6*U,0,rr0,-1.15,1.15,8);g.stroke();g.strokeStyle='#f2ead6';g.lineWidth=1.6*U;g.beginPath();const ex=-6*U+Math.cos(1.15)*rr0,ey=Math.sin(1.15)*rr0,kx=BN.at>0||BN.cd>0?ex:-9*U;g.moveTo(ex,-ey);g.lineTo(kx,0);g.lineTo(ex,ey);g.stroke();g.restore();
   if(BN.cd>0){const cz=(c,k,u)=>{g.strokeStyle=c;g.lineWidth=k*U;g.beginPath();g.moveTo(x-19*U,y-97*U);g.lineTo(x-19*U+38*U*u,y-97*U);g.stroke();};cz('rgba(10,12,20,.8)',8,1);cz('#ffc04a',4,Math.max(.02,1-BN.cd/OKB.dol));}}});
 L.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
 uc.forEach(u=>{if(u.t<0)return;const s=u.t,x=mix(u.x0,u.x,s),y=mix(u.y0,u.y,s)-Math.sin(s*Math.PI)*u.h;if(u.ok){const s2=Math.min(1,s+.04),a=Math.atan2(mix(u.y0,u.y,s2)-Math.sin(s2*Math.PI)*u.h-y,mix(u.x0,u.x,s2)-x);const ok=hazir('ok',60,12,q=>{q.strokeStyle='#2a1a0a';q.lineWidth=5;q.beginPath();q.moveTo(8,6);q.lineTo(48,6);q.stroke();q.fillStyle='#d8dde2';q.beginPath();q.moveTo(60,6);q.lineTo(45,0);q.lineTo(45,12);q.fill();q.fillStyle='#f2ead6';q.fillRect(0,1,11,10);},20*U);g.save();g.translate(x,y);g.rotate(a);g.drawImage(ok,-17*U,-1.7*U,17*U,3.4*U);g.restore();return;}
  if(u.a==='top'||!N.kaya)daire('#3a3733','#1c1008',x,y,8.5*(1-s*.4)*U);else{const r=15*(1-s*.35)*U,c=hazir('kaya',30,30,q=>q.drawImage(N.kaya,0,0,30,29),30*U);g.drawImage(c,x-r,y-r,r*2,r*2);}});
 par.forEach(p=>{if(p.fx){kare(g,'fx',2,Math.min(3,Math.floor((1-p.t/p.m)*4)),p.x,p.y+p.s*.32,p.s);return;}g.globalAlpha=cl(p.t*1.6,0,1);daire(p.c,'',p.x,p.y,p.r);});g.globalAlpha=1;
 if(EL&&EL.o)yolCiz(EL.o.x,EL.o.y,EL.yol,altin);
 if(EL&&EL.nis&&EL.git){const [x,y]=EL.n,a=YER[EL.nis](),b=bolge(x,y),iyi=b.tip!=='bos',cc=iyi?altin:'#c9bba0';g.strokeStyle=cc;g.lineWidth=4*U;g.setLineDash([10*U,8*U]);g.beginPath();g.moveTo(a[0],a[1]-60*U);g.quadraticCurveTo((a[0]+x)/2,Math.min(a[1],y)-(EL.nis==='top'?20:130)*U,x,y);g.stroke();g.setLineDash([]);
  g.lineWidth=3.5*U;g.beginPath();g.arc(x,y,17*U,0,7);[[0,-1],[0,1],[1,0],[-1,0]].forEach(([p,r])=>{g.moveTo(x+p*9*U,y+r*9*U);g.lineTo(x+p*26*U,y+r*26*U);});g.stroke();if(b.ad)yazDur(b.ad,x,y-34*U,cc);}
 yaz.forEach(y=>{g.globalAlpha=cl(2.4-y.t*1.5,0,1);yazDur(y.s,cl(y.x,KM.x+85/KM.z,KM.x+(SW-85)/KM.z),y.y-y.t*24*U,y.c);});g.globalAlpha=1;isit();if(GL)GL.bitir();}
function yazDur(s,x,y,c){const o=yaziR(s,c),k=.43/KM.z;g.drawImage(o,x-o.width*k/2,y-o.height*k*.7,o.width*k,o.height*k);}
function dusman(){const a=Y.G.ad;return a==='rus'?'r_p':a==='dog'?'f_p':'e_p';}
let fpN=0,fpT=0;
/* oyun sırasında yeni resim yüklenmesin: alev, bayrak ve hasar resimleri boş karelerde önceden hazırlanır */
let IST=0;function isit(){if(!GL||IST>=64)return;const n=IST++;g.globalAlpha=.004;const x=KM.x+20,y0=KM.y+20;if(n<8)alev(x,y0,20*U,n/10+.001);else if(n<16)bayrak(x,y0,30*U,krk(),(n-8)/8+.001);else if(n<24)bayrak(x,y0,30*U,'#2f6fc4',(n-16)/8+.001);else if(n<40){const i=(n-24)%4,st=1+((n-24)>>2),r=hasarResmi(i,st);if(r)g.drawImage(r,x,y0,20,20);}else if(n<44){const r=kapiResmi(n-39);if(r)g.drawImage(r,x,y0,20,20);}else if(n===44)parca('manc_bos',x,y0,40);else if(n===45)surda('manc_bos',x,y0,46*U,.74,true);else if(n===46)surda('manc_bos',x,y0,46*U,.74);else if(n===47)surda('kazan_dok',x,y0,40*U,.72);else if(n===48)kare(g,'bas',0,0,x,y0,40);else if(n<53)yanik(['mancinik','top','kule','koc'][n-49],x,y0);g.globalAlpha=1;}
let jsT=0,jsN=0,enU=0,HF=false,iyi=0,cikT=-99,tavan=9,anaU=0,anaN=0;/* HF: telefon yine de zorlanıyorsa toz ve gölge azalır */
function dongu(ms){raf=requestAnimationFrame(dongu);if(!K||document.hidden||window.__gv42on){son=0;return;}const js0=performance.now();const t=ms/1000,fark=son?t-son:.016,dt=H1&&H1.dur?0:Math.min(.06,fark);son=t;cizici();if(!boyut())return;
 if(fark>.03&&fark<.4)agir++;else agir=Math.max(0,agir-.5);if(agir>30&&RMAX>.75){RMAX=RMAX>1.5?1.5:RMAX>1.25?1.2:RMAX>1?1:.75;agir=0;OLC=true;HF=RMAX<1;if(t-cikT<8)tavan=RMAX;iyi=0;}iyi=fark<.0205?iyi+1:Math.max(0,iyi-3);if(iyi>200&&RMAX<Math.min(tavan,1.5)){RMAX=RMAX<1?1:RMAX<1.2?1.2:1.5;HF=false;iyi=0;agir=0;cikT=t;OLC=true;}enU=Math.max(enU,fark);
 fpN++;fpT+=fark;if(fpT>=.5){yz(q('.kff'),`${Math.min(60,Math.round(fpN/fpT))} FPS`);enU=0;anaU=0;fpN=0;fpT=0;jsT=jsN=0;}
 for(const a in kol)kol[a]=Math.max(0,kol[a]-dt*1.6);sars=Math.max(0,sars-dt);if(mesajT>0&&(mesajT-=dt)<=0)ipucu();
 uc=uc.filter(u=>{u.t+=dt/u.s;if(u.t<1)return true;if(!u.ok)isabet(u);else if(u.ben)okIsabet(u);return false;});if(!K)return;
 AL=AL.filter(a=>(a.t-=dt)>0);par=par.filter(p=>{p.t-=dt;if(!p.fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=170*U*dt;}return p.t>0;});yaz=yaz.filter(y=>(y.t+=dt)<1.6);
 kenar(dt);hareket(dt);dovAdim(dt);if(!K)return;if(K.hemen41&&!H1){/* ablukadan doğrudan hücum */delete K.hemen41;hucumBasla();}if(H1){hucumAdim(dt);if(!K)return;}figur(dt);ciz(t);if(t-sonHUD>.3){sonHUD=t;hud();}jsT+=performance.now()-js0;jsN++;/* ana: çizimden sonra sayfanın başka işlerle ne kadar tıkandığı */if(++anaN%6===0){const a=performance.now();setTimeout(()=>{anaU=Math.max(anaU,performance.now()-a);},0);}}
/* ---------- parmak ---------- */
const PR=new Map();let pin=0;
const ekr=ev=>{const r=YZ.getBoundingClientRect();return [ev.clientX-r.left,ev.clientY-r.top];};
function neVar(x,y){const m=M(K),pay=10/KM.z;if(H1&&BN&&Math.abs(x-BN.x)<34*U+pay&&y<BN.y+14*U+pay&&y>BN.y-84*U)return {o:BN};if(!H1)for(const a in ALET)if(!m[a]){const [ex,ey]=yerAl(a);if(Math.abs(x-ex)<62*U+pay&&y<ey+14*U&&y>ey-90*U)return {kur:a};}
 for(const a of ['top','mancinik'])if(m[a]){const [ex,ey,w]=YER[a]();if(Math.abs(x-ex)<w*.42+pay&&y<ey+14*U+pay&&y>ey-w*(a==='top'?.62:.85))return H1||BM?{nis:a}:{o:NS[a]};}
 const al=on=>{if(H1)return null;/* hücumda koçbaşı ve kule kendi gider */if(KU&&on===!KU.vardi&&Math.abs(x-KU.x)<42*U+pay&&y<KU.y+14*U&&y>KU.y-150*U)return {o:KU};if(KO&&on===!(KO.vardi&&KO.hed||KC.C(K).kapi<=0)&&x>KO.x-80*U-pay&&x<KO.x+92*U+pay&&y<KO.y+16*U&&y>KO.y-88*U)return {o:KO};return null;},ilk=al(true);if(ilk)return ilk;
 let en=null,u=1;BR.forEach(b=>{if(!canli(b))return;let cx=b.x,cy=b.y-14*U;if(b.vardi&&b.hed)cy+=24*U;const d=Math.hypot((x-cx)/(76*U+pay),(y-cy)/(50*U+pay));if(d<u){u=d;en=b;}});return en?{o:en}:al(false);}
YZ.addEventListener('pointerdown',ev=>{if(!K)return;ev.preventDefault();try{YZ.setPointerCapture(ev.pointerId);}catch(e){}const p=ekr(ev);PR.set(ev.pointerId,p);
 if(PR.size===2){EL=null;const [a,b]=[...PR.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1]);return;}if(PR.size>2)return;const [x,y]=dny(...p),v=H1&&H1.bit?null:neVar(x,y);if(BM&&v&&!v.nis)for(const k in v)delete v[k];EL={id:ev.pointerId,s:p,son:p,git:false,yol:[],n:[x,y],...(v||{})};});
YZ.addEventListener('pointermove',ev=>{if(!K||!PR.has(ev.pointerId))return;const p=ekr(ev),e0=PR.get(ev.pointerId);PR.set(ev.pointerId,p);
 if(PR.size===2){const [a,b]=[...PR.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);KM.x-=(p[0]-e0[0])/2/KM.z;KM.y-=(p[1]-e0[1])/2/KM.z;if(pin>0)yakin(d/pin,(a[0]+b[0])/2,(a[1]+b[1])/2);pin=d;return;}
 if(!EL||EL.id!==ev.pointerId)return;if(!EL.git&&Math.hypot(p[0]-EL.s[0],p[1]-EL.s[1])<9)return;EL.git=true;EL.son=p;
 if(EL.o||EL.nis)sur();else{KM.x-=(p[0]-e0[0])/KM.z;KM.y-=(p[1]-e0[1])/KM.z;kisit();}});
/* parmak altında kalmasın diye nişangâh parmağın biraz üstündedir */
function sur(){const p=EL.son;if(EL.nis){EL.n=dny(p[0],p[1]-44);return;}const n=dny(p[0],p[1]-(EL.o===KU||EL.o===KO?0:0)),l=EL.yol[EL.yol.length-1]||[EL.o.x,EL.o.y];EL.n=n;if(Math.hypot(n[0]-l[0],n[1]-l[1])>16*U)EL.yol.push(n);}
/* sürüklerken ekranın kenarına gelince meydan kayar */
function kenar(dt){if(!EL||!EL.git||!(EL.o||EL.nis))return;const [x,y]=EL.son,h=330*dt/KM.z,a=KM.x,b=KM.y;if(x<34)KM.x-=h;if(x>SW-34)KM.x+=h;if(y<Y.hud+(EL.nis?74:34))KM.y-=h;if(y>SH-Y.alt-24)KM.y+=h;kisit();if(a!==KM.x||b!==KM.y)sur();}
function birak(ev){if(!PR.has(ev.pointerId))return;PR.delete(ev.pointerId);const e=EL;if(!e||e.id!==ev.pointerId)return;EL=null;if(!K||ev.type==='pointercancel')return;
 if(e.git){if(e.nis){NIS=e.nis;if(vurulur(...e.n))atesEt(e.nis,...e.n);hud();return;}if(e.o){if(H1&&H1.bit)return;emir(e.o,e.yol,...e.n);SEC=null;ses('tik');}return;}
 /* dokunma: kurulmamış alet kurulur; birlik seçilir, sonra gideceği yere dokunulur */
 if(e.o===BN&&BN){if(OKB){NIS='ok';hud();mesaj('Burçtaki okçuya dokun, ok at',3);}return;}const [x,y]=dny(...e.s);if((H1&&!H1.bit||BM)&&e.nis){NIS=e.nis;hud();return mesaj('Şimdi kalede vuracağı yere dokun',3);}if((H1&&!H1.bit&&!SEC&&(!e.o||y<Y.yb-6*U)||BM)&&vurulur(x,y)&&kaleyeAt(x,y))return;if(BM)return;if(e.kur){SEC=null;KURP=e.kur;return dugmeler();}if(KURP){KURP=null;dugmeler();}
 if(SEC&&(!e.o&&!e.nis||y<Y.yb+30*U&&H1)){const o=BR.find(b=>b.id===SEC)||(SEC==='koc'?KO:SEC==='kule'?KU:NS[SEC]);if(H1&&NS[SEC]){if(bolge(x,y).tip!=='bos')atesEt(SEC,x,y);}else if(o)emir(o,[],x,y);SEC=null;return;}
 if(e.nis||e.o){const id=e.nis||e.o.id;SEC=SEC===id?null:id;ipucu();}}
YZ.addEventListener('pointerup',birak);YZ.addEventListener('pointercancel',birak);
YZ.addEventListener('wheel',ev=>{ev.preventDefault();yakin(ev.deltaY<0?1.12:.89,...ekr(ev));},{passive:false});
/* ---------- gösterge ve düğmeler: savaş ekranıyla aynı dil ---------- */
let KURP=null;/* yazı düğümü yerinde değişir; textContent sayfayı izleyen öteki parçaları her seferinde uyandırıyordu */const yz=(e,v)=>{if(!e)return;const n=e.firstChild;if(n&&n.nodeType===3&&!n.nextSibling){if(n.nodeValue!==v)n.nodeValue=v;}else e.textContent=v;};
function hud(){if(!K)return;atisHud();const h=H1,u=q('.kfu');if(!u.querySelector('.kfd'))u.innerHTML='<div class="kfd"><span><i></i>DOST: <b></b></span><span class="du"><i></i>DÜŞMAN: <b></b></span></div><div class="kfk"></div><div class="kfq"><i class="yuz"></i><span></span></div>';
 const b=u.querySelectorAll('b'),c=KC.C(K),kes=K.kesif||(S.beceri.izsurme||0)>=100;yz(b[0],String(Math.round(h?h.A:orduSay())));yz(b[1],String(Math.round(h?h.G:K.garnizon)));
 const kp=c.kapi>0?'Kapı %'+Math.ceil(c.kapi):'Kapı kırık',yo=K.yardimDurum==='yolda';yz(u.querySelector('.kfk'),h?`${kp} · Şehre giriş %${Math.floor(h.ic)} · ${h.t<SURE?Math.ceil(SURE-h.t)+' sn':'son gayret'}`:`${K.ad}, ${(K.gun||0)+1}. gün · Sur %${Math.round(K.sur)}${yo?` · Yardım ordusu ${kes?Math.max(0,K.yardimGun-K.gun)+' günde':'yolda'}`:''}`);{const m=komutan(K);const e=u.querySelector('.kfq');e.hidden=!!h;yz(e.lastChild,`${m.ad}, ${m.un} komutan`);const p={toy:0,'tecrübeli':50,kurnaz:100}[m.un]+'% 0';kok.querySelectorAll('.yuz').forEach(y=>{if(y.dataset.p!==p){y.dataset.p=p;y.style.backgroundPosition=p;}});const b=!(CK&&!CK.geri&&CK.t<6);if(q('.kfy').hidden!==b)q('.kfy').hidden=b;}u.querySelector('.kfk').classList.toggle('acil',!h&&yo);}
/* Tutumlu marangoz yeteneği */const kuleKer=()=>Math.round(20*(1-.2*(window.__bcV?window.__bcV('Tutumlu marangoz'):0)));
const mlz=k=>{const m=window.kusMalz(k);return [['kereste','kereste'],['demir','demir'],['komur','kömür']].filter(x=>m[x[0]]).map(x=>m[x[0]]+' '+x[1]).join(', ');};
const INS={get koc(){return [mlz('koc'),'2 gün'];},get mancinik(){return [mlz('mancinik'),'mühendislik 100'];},get top(){return [mlz('top'),'mühendislik 300'];},get kule(){return [kuleKer()+' kereste','4 gün'];}};
const sim=(n,b)=>`<i class="sm" style="background-position:${n%4*100/3}% ${(n>>2)*100/3}%${b?`;width:${b}px;height:${b}px`:''}"></i>`;
function ik(ad){const n={mancinik:0,top:1,kule:3}[ad];if(n!=null)return sim(n,48);if(!ikon[ad]){try{if(ad==='koc'){const c=document.createElement('canvas');c.width=150;c.height=150;const x=c.getContext('2d');kocKat(x,68,112,.62,0,3);ikon[ad]=c.toDataURL();}else if(P[ad])ikon[ad]=isle(ad).toDataURL();}catch(e){}}return ikon[ad]?`<img src="${ikon[ad]}" alt="">`:'';}
/* top ve mancınık düğmesi: seçer, dolumu gösterir */
function atisDug(){const L=['mancinik','top'].filter(a=>M(K)[a]),ok=H1&&OKB;return L.length||ok?`<div class="kfat" style="grid-template-columns:repeat(${L.length+(ok?1:0)},1fr)">${ok?`<button data-kf="nis" data-k="ok"><i style="font-style:normal;font-size:26px">🏹</i><span><b>${L.length>1?'Yay':E(OKB.ad)}</b><small>hazır</small></span><i class="dl"></i></button>`:''}${L.map(a=>`<button data-kf="nis" data-k="${a}">${sim(a==='top'?1:0,40)}<span><b>${ALET[a][0]}</b><small>hazır</small></span><i class="dl"></i></button>`).join('')}</div>`:'';}
function atisHud(){if(!H1&&!BM)return;kok.querySelectorAll('[data-kf="nis"]').forEach(b=>{const a=b.dataset.k;if(a==='ok'){if(!OKB)return;const d=BN?BN.cd:0;b.classList.toggle('sec',NIS==='ok');b.classList.toggle('hz',!d&&OKB.n>0);yz(b.querySelector('small'),OKB.n>0?`${OKB.n} ok`:'ok bitti');b.querySelector('.dl').style.transform=`scaleX(${cl(1-d/OKB.dol,0,1)})`;return;}const d=(H1||BM).dol[a],hz=hazirMi(a),tm=H1?(a==='top'?8:6):1.1;b.classList.toggle('sec',NIS===a);b.classList.toggle('hz',!!hz);yz(b.querySelector('small'),BM?`${BM.el[a]} atış`:hz?'ATEŞE HAZIR':`${Math.ceil(d)} sn`);b.querySelector('.dl').style.transform=`scaleX(${cl(1-d/tm,0,1)})`;});}
function dugmeler(){if(!K)return;const m=M(K),a=q('.kfa');
 if(H1){const d=H1.bit?'disabled':'';a.innerHTML=atisDug()+`<div class="kfbl">${BR.filter(b=>b.ad==='d_p').map(b=>`<button data-kf="yedek" data-k="${b.id}" class="${b.yedek?'ge':''}" aria-pressed="${!!b.yedek}" ${d}>${{p1:'Sol',p2:'Orta',p3:'Sağ'}[b.id]} birlik<small>${b.yedek?'geride':'hücumda'}</small></button>`).join('')}</div><div class="kf3"><button data-kf="hepsi" class="sal" ${d}>${sim(5)}SALDIR</button><button data-kf="cek" class="yes" ${d}>${sim(6)}ÇEKİL</button><button data-kf="dur" class="kfdur" ${d}>${H1.dur?'▶ DEVAM':'⏸ DURAKLAT'}</button></div>`;}
 else if(BM)a.innerHTML=atisDug()+'<div class="kf2" style="grid-template-columns:1fr"><button data-kf="bitir">Günü bitir</button></div>';
 else if(KURP){const s=S.stok||{};a.innerHTML=`<div class="kfi">${ik(ALET[KURP][1])}<div><b>${ALET[KURP][0]} kur</b><p>${INS[KURP].join(' · ')}</p><p class="az">Sende ${s.kereste||0} kereste, ${s.demir||0} demir, ${s.komur||0} kömür</p></div></div><div class="kf2"><button data-kf="vaz">Vazgeç</button><button data-kf="kur" data-k="${KURP}" class="hucum">Kur</button></div>`;}
 else{const f=Object.keys(ALET).map(k=>`<button data-kf="alet" data-k="${k}" class="${m[k]?'var':'yok'}">${ik(ALET[k][1])}<b>${ALET[k][0]}</b><small>${m[k]?'✓ hazır':'+ kur'}</small></button>`).join('');
  a.innerHTML=`<div class="kf4">${f}</div><div class="kfr"><button data-kf="diger">${sim(15,30)}İşler</button><button data-kf="dov">${sim(m.mancinik||m.top?8:7,30)}${m.mancinik||m.top?'Surları döv':'Bekle'}<small>1 gün</small></button><button data-kf="hucum" class="hucum">${sim(9,34)}Hücum</button></div>`;}
 hud();}
function ipucu(){if(!K)return;if(H1)return mesaj(H1.t<14&&!BR.some(b=>b.hed)?'Askerine dokun, gideceği yolu çiz':'');mesaj(SEC?'Yerini göster':'Yerleştir: birliği ya da aleti sürükle');}
/* ---------- pencereler ---------- */
function pencere(h){const p=q('.kfp');p.innerHTML=h?`<div class="k">${h}</div>`:'';p.hidden=!h;}
function digerPen(){const MY=window.__mutYardim,T=[['tahkim','Kampı tahkim et',K.tahkim?'yapıldı':'150 akçe',K.tahkim],['teslim','Teslim çağrısı','komutanla konuş'],...(K.yardimDurum==='yolda'?[['karsila','Yardım ordusunu karşıla','arazide meydan savaşı']]:[]),...(MY&&MY.var()?[['muttefik','Müttefikten yardım iste',MY.yeter()?`${MY.ad()} · 20 nüfuz`:'20 nüfuz gerek',!MY.yeter()]]:[]),['kaldir','Kuşatmayı kaldır','ordun geri çekilir']],ISM={tahkim:15,karsila:5,teslim:6,muttefik:15};
 pencere(`<h3>Kamp işleri</h3><div class="tl">${T.map(([k,a,n,d])=>`<button data-kf="is" data-k="${k}" ${d?'disabled':''} class="${k==='kaldir'?'kirm':''}">${ISM[k]!=null?sim(ISM[k],38):''}<b>${E(a)}</b><small>${E(!d&&window.__gv42&&window.__gv42.ACIK[k]||n)}</small></button>`).join('')}</div><div class="iki uc"><button data-kf="sifir">Yerleşimi sıfırla</button><button data-kf="sek" data-k="envanter">Envanter</button><button data-kf="kapat" class="hucum">Kapat</button></div>`);}
/* sonuç kartı açmadan, tek satırla bildirir; kuşatma bittiyse ya da savaş çıktıysa oyunun kendi kartı çıkar */
function islem(f){if(!K&&window.__k3b&&window.__k3b.var())return window.__k3b.islem(f);pencere('');KURP=null;const k=K;try{let m=f()||'';m+=yardim(k);if(S.kusatma===k&&!k.bitti&&!S.savas){S.son=null;kaydet();render();mesaj(String(m).replace(/\s+/g,' ').slice(0,150),5);}else{if(m)S.son={metin:m,chg:[]};kaydet();render();}}catch(e){if(window.console)console.error('kf41',e);render();}}
kok.addEventListener('click',ev=>{ev.stopPropagation();if(!K)return;const b=ev.target.closest('[data-kf]');
 if(!b){if(ev.target.classList.contains('kfp'))pencere('');return;}
 const a=b.dataset.kf,k=b.dataset.k;ses('tik');
 if(a==='kapat')return pencere('');if(a==='nis'){NIS=k;hud();return mesaj(k==='ok'?'Burçtaki okçuya ya da baskıncıya dokun':'Kalede vuracağı yere dokun',3);}if(a==='bitir'&&BM){BM.son=1;BM.bos=1.2;return;}if(BM)return;
 if(a==='vaz'){KURP=null;return dugmeler();}
 if(a==='alet'){if(!M(K)[k]){SEC=null;KURP=k;return dugmeler();}const o=k==='koc'?KO:k==='kule'?KU:NS[k];if(o){SEC=k;KM.x=o.x-SW/KM.z/2;KM.y=o.y-SH/KM.z*.5;kisit();ipucu();}return;}
 if(a==='kur'){if(k==='kule')return islem(()=>{const K1=K;if(M(K1).kule)return '';const ke=kuleKer();if((S.stok.kereste||0)<ke)return `Kule için ${ke} kereste gerek.`;S.stok.kereste-=ke;M(K1).kule=1;kusGun(4);try{kazan('muhendis',10);}catch(e){}K1.kayit.unshift('Dört günde bir kuşatma kulesi yükselttin.');return 'Kule hazır, hücumda sura yapışacak.';});/* aleti yapmak suru yıkmaz: hasarı oyuncu atışla ya da hücumda verir */return islem(()=>{const K1=K,c=KC.C(K1),d=c.duvar.slice(),kp=c.kapi,s0=K1.sur,g0=K1.gun||0,m=kusEylem(k);if(S.kusatma!==K1||!M(K1)[k])return m;c.duvar=d;c.kapi=kp;K1.sur=s0;return `${ALET[k][0]} ${K1.gun-g0} günde hazır oldu. ${k==='koc'?'Hücumda kapıya kendisi yürür.':'"Surları döv" ile ya da hücumda sen atarsın.'}`;});}
 if(a==='dov')return dov();if(a==='sifir'){K.kf41yer=null;pencere('');diz();return;}
 if(a==='diger')return digerPen();if(a==='is'){if(k==='muttefik')return islem(()=>{window.__mutYardim.cagir();return (K.kayit&&K.kayit[0])||'';});if(window.__gv42&&window.__gv42.ac(k,K,islem)){pencere('');return;}return islem(()=>kusEylem(k));}
 if(a==='sek'){pencere('');UI.sekme=k;render();return;}
 if(a==='hucum')return hucumBasla();
 if(!H1||H1.bit)return;if(a==='dur'){H1.dur=!H1.dur;mesaj(H1.dur?'Durdu, emirlerini rahatça ver':'',0);return dugmeler();}if(a==='hepsi')return hepsi();if(a==='yedek')return yedekDegis(k);if(a==='cek'){H1.dur=false;H1.bit=1.8;BR.forEach(b=>{b.hed=null;b.vardi=false;const p=yerAl(b.id);b.yol=[p];});mesaj('Geri çekiliyorlar');dugmeler();}});
/* ---------- oyuna bağlantı ---------- */
const _k=kusatmaHTML;kusatmaHTML=function(){/* kuşatma sürerken savaş ve esir kararı önce gelir */if(S.kusatma&&!S.kusatma.bitti){if(S.savas)return S.savas.bitti?savasSonucHTML():savasHTML();if(S.esirSecim)return esirHTML();}const h=_k.apply(this,arguments),k=S.kusatma;return k&&!k.bitti?'<div class="kf41y"></div>':h;};
function bagla(){const y=document.querySelector('#app .kf41y'),k=S&&S.kusatma,ac=!!(y&&k&&!k.bitti&&!S.savas&&!S.duello&&!(window.__ab43&&window.__ab43.asama(k)!=='kamp')&&!(window.__k3b&&window.__k3b.var()/* 3B ekran açık */));document.body.classList.toggle('kf41acik',ac);kok.hidden=!ac;if(!(H1&&H1.gir))q('.kfg').classList.remove('ac');
 if(!ac){if(K){K=null;H1=null;BM=null;CK=null;KURP=null;EL=null;PR.clear();cancelAnimationFrame(raf);raf=0;uc=[];par=[];yaz=[];pencere('');clearTimeout(glBirak);glBirak=setTimeout(()=>{if(!K&&GL)glYok();},15000);}return;}clearTimeout(glBirak);
 if(window.__avlu41)window.__avlu41();if(K!==k){K=k;H1=null;BM=null;CK=null;KURP=null;SEC=null;EL=null;B=[];BR=[];SW=0;OLC=true;acT=performance.now();kaleC=null;zemK='';HS=[];AL=[];}
 if(!H1){if(!(mesajT>0))ipucu();dugmeler();if(SW&&B.length){const n=sayilar(),m=M(K);if(n.p+n.o!==B.filter(b=>b.d!=='ol').length||!!m.koc!==!!KO||!!m.kule!==!!KU)diz();}}
 if(!raf){son=0;raf=requestAnimationFrame(dongu);}}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{bagla();icSonuc();}catch(e){if(window.console)console.error('kf41b',e);}return x;};
/* resimler geç gelirse düğme simgeleri tamamlansın */let dene=0;const bek=setInterval(()=>{if(K&&!H1&&P.kule&&P.mancinik&&!kok.querySelector('.kf4 [data-k="mancinik"] img'))dugmeler();if(++dene>60)clearInterval(bek);},500);
const css=document.createElement('style');css.id='kf41css';css.textContent=`
body.kf41acik #nav,body.kf41acik #topbar{display:none!important}body.kf41acik #app{visibility:hidden}
#kf41{position:fixed;inset:0;z-index:60;background:#120c07;overflow:hidden;max-width:560px;margin:0 auto;font-family:Lora,Palatino,'Palatino Linotype',Georgia,serif;color:#f8edd4;-webkit-user-select:none;user-select:none}#kf41[hidden],#kf41 [hidden]{display:none!important}
#kf41 .kfc{position:absolute;inset:0;touch-action:none}#kf41 canvas{position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:none;display:block}
#kf41 .kfu{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;background:linear-gradient(#0d0a08e6,#0d0a08b0 75%,#0d0a0800);pointer-events:none}
#kf41 .kfb{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:5px}#kf41 .kfb b{font-size:19px}#kf41 .kfb>*{white-space:nowrap}#kf41 .kfb span{font-size:13px;color:#e8d3a4;text-align:right}#kf41 .kfb span.acil{color:#ffab98;font-weight:700}
#kf41 .kfs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}#kf41 .kfs small{display:block;font-size:12px;color:#d9c493;line-height:1.1}#kf41 .kfs b{font-size:16px;line-height:1.2}#kf41 .kfs i{display:block;height:4px;border-radius:2px;background:#0008;overflow:hidden}#kf41 .kfs u{display:block;height:100%;transition:width .25s}
#kf41 .kfa{position:absolute;left:0;right:0;bottom:0;padding:8px 8px calc(env(safe-area-inset-bottom,0px) + 10px);background:linear-gradient(#1a120a00,#1a120ae8 14%);display:grid;gap:7px}
#kf41 .kfm{position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:94%;padding:5px 14px;border-radius:14px;background:#120c07cc;font-size:14px;font-weight:700;text-align:center;pointer-events:none}#kf41 .kfm:empty{display:none}
#kf41 .kfbl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}#kf41 .kfbl button{min-height:44px;font-size:14px;line-height:1.15;padding:3px}#kf41 .kfbl small{display:block;font-size:12.5px;font-weight:600;color:#ffcf9a}#kf41 .kfbl .ge{background:linear-gradient(#2a62a0,#173a66)!important;border-color:#8fd0ff!important}#kf41 .kfbl .ge small{color:#d3ebff}
#kf41 .kf4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}#kf41 .kf3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;min-height:58px}#kf41 .kfr{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:7px}
#kf41 button{font:inherit;color:#f8edd4;border:1.5px solid #c99a3c;border-radius:12px;background:linear-gradient(#3b2a17,#1d130a);min-height:46px;padding:4px;cursor:pointer;-webkit-tap-highlight-color:transparent;font-weight:700;font-size:15px}#kf41 button:active{filter:brightness(1.25)}#kf41 button:focus-visible{outline:3px solid #ffe08a}#kf41 button:disabled{opacity:.45}
#kf41 .kf4 button{display:flex;align-items:center;justify-content:center;gap:4px;min-height:54px;padding:3px}#kf41 .kf4 span{min-width:0;text-align:left}#kf41 .kf4 img{height:34px;width:32px;object-fit:contain;flex:none}#kf41 .kf4 button{flex-direction:column;gap:0}#kf41 .kf4 span{text-align:center}
#kf41 .kff{position:absolute;left:8px;top:calc(env(safe-area-inset-top,0px) + 116px);font:700 12px Arial,sans-serif;color:#b9f0a6;background:#0009;padding:3px 7px;border-radius:6px;pointer-events:none}
#kf41 .kf4 b{font-size:14px;line-height:1.1}
#kf41 .yok{border-style:dashed;border-color:#8f7a55}#kf41 .yok img{filter:grayscale(1) brightness(.7)}#kf41 .on{background:linear-gradient(#8a6420,#4c340e);border-color:#ffe08a;box-shadow:0 0 0 2px #ffe08a66}
#kf41 .kfd{display:flex;justify-content:center;gap:20px;width:max-content;margin:0 auto;padding:7px 16px;background:#3a2716e8;border:2px solid #d9b257;font:800 16px Arial,sans-serif;color:#f6ead0}#kf41 .kfd i{display:inline-block;width:11px;height:11px;border-radius:50%;background:#4a90ff;margin-right:7px}#kf41 .kfd .du i{background:#e2553f}#kf41 .kfk{width:max-content;margin:6px auto 0;font-size:14px;font-weight:700;text-shadow:0 1px 3px #000}
#kf41 .kf3{min-height:0!important}#kf41 .kf3 button{margin:0;padding:4px 2px;white-space:nowrap;color:#fff;font-size:clamp(13px,3.6vw,15px);min-height:50px;border-width:2px;border-color:#0c1d3a}body #kf41 .sal{background:linear-gradient(#cf3b30,#1d5aa8)!important}body #kf41 .yes{background:linear-gradient(#2f9a49,#1c6a30)!important}body #kf41 .kfdur{background:linear-gradient(#c89c48,#7d5a28)!important}#kf41 .kf2{display:grid;grid-template-columns:1fr 1fr;gap:7px}#kf41 .kf2 button{min-height:44px}
#kf41 .kf4 button{background:linear-gradient(#2b3f63,#14233f)!important;border:0!important;border-radius:14px!important;min-height:82px;box-shadow:inset 0 0 0 1.5px #5d78a8;justify-content:flex-end}#kf41 .kf4 img{height:44px!important;width:auto!important;max-width:84%}#kf41 .kf4 .yok{box-shadow:inset 0 0 0 1.5px #8d7440;background:linear-gradient(#2a2a2e,#17181c)!important}#kf41 .kf4 .var small{color:#9fe09f}#kf41 .kf4 .yok small{color:#ffd76a}
#kf41 .kfr{grid-template-columns:.8fr 1fr 1.3fr!important}#kf41 .kfr button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:54px}#kf41 .tl button{display:flex;flex-direction:column;align-items:flex-start;justify-content:center}#kf41 .kfi{display:flex;gap:12px;align-items:center;background:#14233f;border-radius:14px;padding:10px 12px;box-shadow:inset 0 0 0 1.5px #5d78a8}#kf41 .kfi img{height:74px;width:74px;object-fit:contain;flex:none}#kf41 .kfi b{font-size:18px}#kf41 .kfi p{margin:2px 0 0;font-size:14.5px}#kf41 .kfi .az{color:#d9c493;font-size:13px}#kf41 .kfq{width:max-content;margin:2px auto 0;font-size:13px;color:#e6cf9c;text-shadow:0 1px 3px #000}#kf41 .kfk.acil{color:#ffb3a0}#kf41 .kfa:empty{display:none}
#kf41 .hucum{background:linear-gradient(#a8301f,#5c130c);border-color:#f2c75c;font-size:18px}
#kf41 .kfp{position:absolute;inset:0;background:#0a0603b8;display:flex;align-items:center;justify-content:center;padding:14px}#kf41 .kfp .k{width:100%;max-width:420px;background:linear-gradient(#30220f,#1a110a);border:2px solid #c99a3c;border-radius:16px;padding:14px;text-align:center}
#kf41 .kfp h3{margin:0 0 10px;font-size:21px;color:#f6d98a;background:none;border:0;box-shadow:none}#kf41 .kfp p{margin:0 0 8px;font-size:15px;line-height:1.4}#kf41 .kfp .az{color:#d9c493;font-size:14px}#kf41 .kurr img{height:120px;max-width:80%;object-fit:contain}
#kf41 .tl{display:grid;grid-template-columns:1fr 1fr;gap:7px}#kf41 .tl button{min-height:58px;padding:5px 7px;text-align:left}#kf41 .tl b{font-size:14.5px}#kf41 .kirm{border-color:#c0503e}
#kf41 .iki{display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:10px}#kf41 .iki.uc{grid-template-columns:1fr 1fr 1fr}
#kf41 .kfat{display:grid;gap:7px}#kf41 .kfat button{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;background:linear-gradient(#2a2a2e,#17181c)!important;border:2px solid #6d6250!important}#kf41 .kfat span{display:flex;flex-direction:column;align-items:flex-start;line-height:1.15}#kf41 .kfat small{font-size:13px;color:#d9c493}#kf41 .kfat .hz{background:linear-gradient(#a8451f,#5c1f0c)!important}#kf41 .kfat .hz small{color:#ffe08a}#kf41 .kfat .sec{border-color:#ffe08a!important;box-shadow:0 0 0 2px #ffe08a66}#kf41 .kfat .dl{position:absolute;left:0;right:0;bottom:0;height:5px;background:#ffb43a;transform-origin:0 0}
#kf41 .sm{display:inline-block;flex:none;width:26px;height:26px;background:url(kart/kusatma/simge.webp) 0 0/400% 400% no-repeat;vertical-align:middle}#kf41 .kf3 button{display:flex;align-items:center;justify-content:center;gap:5px}#kf41 .kfr button{gap:1px}#kf41 .tl button{position:relative;padding-left:48px!important;min-height:62px}#kf41 .tl .sm{position:absolute;left:6px;top:50%;transform:translateY(-50%)}
#kf41 .kfq{display:flex;align-items:center;gap:7px}#kf41 .yuz{width:42px;height:42px;border-radius:50%;border:2px solid #d9b257;background:url(kart/kusatma/komutan.webp) 0 0/300% 100% no-repeat;flex:none}
#kf41 .kfy{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 84px);text-align:center;pointer-events:none}#kf41 .kfy .yuz{display:block;width:76px;height:76px;border-color:#ff8b72;box-shadow:0 2px 10px #000a}#kf41 .kfy b{display:block;margin-top:-10px;position:relative;background:#a8301f;border-radius:8px;font-size:14px;padding:1px 6px}
#kf41 .kfg{position:absolute;inset:0;background:#120c07 url(kart/kusatma/sahne_giris.webp) center/cover;opacity:0;pointer-events:none;transition:opacity .7s;display:flex;align-items:flex-end;justify-content:center}#kf41 .kfg.ac{opacity:1}#kf41 .kfg b{margin-bottom:18vh;font-size:30px;text-shadow:0 2px 8px #000,0 0 3px #000}
/* haberci kartı savaş akarken görünmez, bilgi zaten ekranda */body .tv243fs .srdinle{display:none!important}
.kc2son.kc2son{background:url(kart/kusatma/sahne_zafer.webp) center/cover!important;aspect-ratio:3/2}.kc2son.y{background-image:url(kart/kusatma/sahne_yenilgi.webp)!important}`;document.head.appendChild(css);
/* 3B hücum bitti (oyun_99_kusatma3b): sonucu aynı kural yazar. h={A0,A,G,gir}, y karakterin yayı */
function bitir3(h,y){K=S.kusatma;if(!K)return;OKB=y||null;H1=h;hucumBitir();if(!kok.hidden)return;K=null;H1=null;OKB=null;}
window.__kf41f={bitir3,N,SP,BS,zemImg,komutan,renk:()=>tasRengi()(1),durum:()=>({H1,K,B,BR,BN,OKB,CK,KO,KU,Y,KM,SEC,EL,GL,RT}),hucumBasla,ekran:(x,y)=>[(x-KM.x)*KM.z,(y-KM.y)*KM.z]};
})();
