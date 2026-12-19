/* ================= ADIM 215: KUŞATMA MİNİ OYUNLARI (gerçek) =================
   🏗 Nişan al ve at (mancınık / mangonel / top): açıyı ve gücü sen ayarlarsın, rüzgâr var; taş eğri çizer.
      Surun neresine düşerse orası yıkılır; burçlara isabet savunan öldürür, alt sıraya isabet suru daha çok yıkar. Günde 3 atış.
   🪵 Koçbaşı muharebesi: İLERLE / DUR (kalkan) / VUR. Okçu yağmuru ve kızgın yağ önceden uyarır; o an kalkanı kaldır.
      Kapıya varınca vuruş ibresi tepede iken VUR. Kapı kırılırsa sur çöker; mürettebat ölürse askerin gider. Günde bir.
   Görseller (varsa): kart/kusatma/mancinik.png, top.png, koc.png, kale_saglam.webp … */
(function(){
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__ko215)return;window.__ko215=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const IMG={};function img(ad){try{const p=window.__kusParca&&window.__kusParca(ad.replace(/\.(png|webp)$/,''));if(p)return p;}catch(e){}if(IMG[ad]!==undefined)return IMG[ad];IMG[ad]=null;const i=new Image();i.onload=()=>{IMG[ad]=i;};i.onerror=()=>{IMG[ad]=false;};i.src='kart/kusatma/'+ad;return null;}
const MOT=K=>{K.motor214=K.motor214||{};return K.motor214;};
const muh=()=>{try{return muhEf();}catch(e){return 0;}};
let G=null,raf=0;
function kapat(){cancelAnimationFrame(raf);G=null;const o=document.getElementById('ko215');if(o)o.remove();}
function kutu(h){let o=document.getElementById('ko215');if(!o){o=document.createElement('div');o.id='ko215';document.body.appendChild(o);}o.innerHTML=h;return o;}
function sfx(t){try{if(typeof SFX==='undefined')return;if(t==='at'&&SFX.boru)SFX.boru(.3);if(t==='vur'&&SFX.davul)SFX.davul(1);if(t==='tok'&&SFX.tok)SFX.tok();}catch(e){}}
function kayit(K,m){try{K.kayit.unshift(m);K.kayit=K.kayit.slice(0,8);}catch(e){}}
function askerKaybet(n){try{const O=S.ordu;let k=n;const tip=Object.keys(O).sort((a,b)=>O[b]-O[a]);for(const t of tip){if(k<=0)break;const d=Math.min(O[t],k);O[t]-=d;k-=d;if(!O[t])delete O[t];}try{orduSay();}catch(e){}}catch(e){}}

/* ============ ARKA PLAN ÇİZİMİ (ortak) ============ */
function zemin(ctx,W,H,K,duvarX,duvarH){const sur=cl(K.sur,0,100);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1a2e');g.addColorStop(.6,'#8a4a2a');g.addColorStop(1,'#d88a3a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const bg=img(sur>66?'kale_saglam.webp':sur>30?'kale_hasarli.webp':'kale_yikik.webp');if(bg){ctx.globalAlpha=.35;ctx.drawImage(bg,0,0,W,H*.8);ctx.globalAlpha=1;}
 ctx.fillStyle='#3a2a2a';for(let i=0;i<8;i++){const x=duvarX+10+i*12,h=20+((i*37)%30);ctx.fillRect(x,H-40-duvarH-h,10,h);}
 const gz=ctx.createLinearGradient(0,H-40,0,H);gz.addColorStop(0,'#5b5a3a');gz.addColorStop(1,'#2e2a18');ctx.fillStyle=gz;ctx.fillRect(0,H-40,W,40);}

/* ============ 🏗 NİŞAN AL VE AT ============ */
const TIP={mancinik:{ad:'🏗 Mancınık',v:1,g:1,hasar:5,img:'mancinik.png'},mangonel:{ad:'🏗 Mangonel',v:.92,g:1,hasar:4,img:'mangonel.png'},top:{ad:'💣 Balyemez top',v:1.35,g:1,hasar:8,img:'top.png'}};
function nisan(){const K=S.kusatma;if(!K)return;const M=MOT(K);const tip=M.top?'top':'mancinik';
 const W=360,H=220;const dx=rr(228,262);
 G={tur:'nisan',tip,T:TIP[tip],W,H,dx,dh:62,ac:45,guc:60,atis:0,max:3,ruz:(R()*2-1)*(14-cl(muh()/60,0,8)),mermi:null,iz:[],parca:[],sonuc:[],hasarSeg:[0,0,0,0,0],ol:0,dus:0,bitti:false};
 kutu(`<div class="k"><h3>${G.T.ad} · nişan al</h3><canvas id="ko2c" width="${W*2}" height="${H*2}"></canvas>
 <div class="kr"><span>Rüzgâr <b id="ko2r"></b></span><span>Atış <b id="ko2a">0/3</b></span></div>
 <label>Açı <b id="ko2av">45°</b><input type="range" id="ko2ac" min="15" max="75" value="45"></label>
 <label>Güç <b id="ko2gv">60</b><input type="range" id="ko2gu" min="20" max="100" value="60"></label>
 <button class="ana" data-ko="at">🔥 AT!</button><button class="ince" data-ko="kapat">Bitir</button></div>`);
 const ac=document.getElementById('ko2ac'),gu=document.getElementById('ko2gu');
 ac.oninput=()=>{G.ac=+ac.value;document.getElementById('ko2av').textContent=G.ac+'°';};gu.oninput=()=>{G.guc=+gu.value;document.getElementById('ko2gv').textContent=G.guc;};
 document.getElementById('ko2r').textContent=(G.ruz>0?'→ ':'← ')+Math.abs(G.ruz).toFixed(0);
 const t0={t:performance.now()};const f=now=>{if(!G||G.tur!=='nisan')return;const dt=Math.min(.05,(now-t0.t)/1000);t0.t=now;adimN(dt);cizN();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function atN(){if(!G||G.mermi||G.atis>=G.max)return;const a=G.ac*Math.PI/180,v=(60+G.guc*1.4)*G.T.v;G.mermi={x:44,y:G.H-62,vx:Math.cos(a)*v,vy:-Math.sin(a)*v};G.iz=[];G.atis++;sfx('at');
 document.getElementById('ko2a').textContent=G.atis+'/'+G.max;}
function adimN(dt){const P=G.mermi;if(P){P.vx+=G.ruz*.45*dt;P.vy+=120*dt;P.x+=P.vx*dt;P.y+=P.vy*dt;G.iz.push([P.x,P.y]);if(G.iz.length>60)G.iz.shift();
  const zem=G.H-40,ust=zem-G.dh;
  if(P.x>=G.dx&&P.x<=G.dx+26&&P.y>=ust-10){isabet(P);G.mermi=null;}
  else if(P.y>=zem||P.x>G.W+20){G.sonuc.push(0);patla(P.x,Math.min(P.y,zem),'#8a7a5a',8);G.mermi=null;sfx('tok');sonKontrol();}}
 G.parca=G.parca.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;return p.t>0;});}
function patla(x,y,c,n){for(let i=0;i<n;i++)G.parca.push({x,y,vx:(R()*2-1)*70,vy:-R()*110,t:.6+R()*.5,c,r:1.5+R()*2.5});}
function isabet(P){const zem=G.H-40,ust=zem-G.dh;const yuk=(P.y-ust)/G.dh;/* <0: burç */const seg=cl(Math.floor((P.y-ust+10)/(G.dh+10)*5),0,4);
 let p=1;if(yuk<0.12){p=2;G.ol+=rr(6,14);}else if(yuk>0.6){p=2;}const d=G.T.hasar*(p>=2?1.5:1)*(1+cl(muh()/800,0,.5));G.dus+=d;G.hasarSeg[seg]+=1;G.sonuc.push(p);
 patla(P.x,P.y,'#c9b48a',16);patla(P.x,P.y,'#ff9a3a',6);sfx('vur');sonKontrol();}
function sonKontrol(){if(G.atis>=G.max&&!G.mermi)setTimeout(()=>{if(G&&G.tur==='nisan'&&!G.bitti)bitirN();},900);}
function cizN(){const c=document.getElementById('ko2c');if(!c)return;const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const {W,H,dx,dh}=G,K=S.kusatma;
 zemin(ctx,W,H,K,dx,dh);const zem=H-40,ust=zem-dh;
 /* sur */ctx.fillStyle='#b9a685';ctx.strokeStyle='#4a3a24';ctx.lineWidth=1;ctx.fillRect(dx,ust,26,dh);ctx.strokeRect(dx,ust,26,dh);
 for(let i=0;i<3;i++)ctx.fillRect(dx+i*9,ust-7,6,7);
 G.hasarSeg.forEach((h,i)=>{if(!h)return;const y=ust+i*dh/5;ctx.fillStyle='rgba(20,10,4,'+cl(.25*h,0,.8)+')';ctx.beginPath();ctx.moveTo(dx,y+4);ctx.lineTo(dx+10+h*3,y+dh/10);ctx.lineTo(dx,y+dh/5);ctx.fill();});
 /* savunanlar */ctx.fillStyle='#1a1208';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(dx+4+i*9,ust-10,2,0,7);ctx.fill();}
 /* alet */const im=img(G.T.img);if(im)ctx.drawImage(im,8,zem-52,60,54);else{ctx.strokeStyle='#3a2410';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(16,zem);ctx.lineTo(70,zem);ctx.moveTo(26,zem);ctx.lineTo(42,zem-28);ctx.lineTo(58,zem);ctx.stroke();
  const a=G.ac*Math.PI/180;ctx.beginPath();ctx.moveTo(42,zem-28);ctx.lineTo(42+Math.cos(a)*24,zem-28-Math.sin(a)*24);ctx.stroke();}
 /* nişan çizgisi */if(!G.mermi&&G.atis<G.max){const a=G.ac*Math.PI/180,v=(60+G.guc*1.4)*G.T.v;let x=44,y=H-62,vx=Math.cos(a)*v,vy=-Math.sin(a)*v;ctx.fillStyle='rgba(255,240,200,.6)';
  for(let i=0;i<24;i++){for(let k=0;k<4;k++){vx+=G.ruz*.45*.02;vy+=120*.02;x+=vx*.02;y+=vy*.02;}ctx.beginPath();ctx.arc(x,y,1.3,0,7);ctx.fill();}}
 /* mermi ve iz */ctx.strokeStyle='rgba(255,230,180,.5)';ctx.lineWidth=1;ctx.beginPath();G.iz.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 if(G.mermi){ctx.fillStyle=G.tip==='top'?'#222':'#6a5a4a';ctx.beginPath();ctx.arc(G.mermi.x,G.mermi.y,G.tip==='top'?2.6:3.4,0,7);ctx.fill();}
 G.parca.forEach(p=>{ctx.fillStyle=p.c;ctx.globalAlpha=cl(p.t,0,1);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});ctx.globalAlpha=1;
 /* sonuç işaretleri */ctx.font='bold 13px serif';G.sonuc.forEach((p,i)=>{ctx.fillStyle=p>=2?'#ffd24a':p?'#7ad48a':'#e0604a';ctx.fillText(p>=2?'★':p?'✓':'✗',W-60+i*18,18);});}
function bitirN(){const K=S.kusatma,g=G;g.bitti=true;kapat();if(!K)return;K.sur=Math.max(0,K.sur-g.dus);K.garnizon=Math.max(0,K.garnizon-g.ol);const is=g.sonuc.filter(x=>x).length;K.moral=cl(K.moral-is*3,5,100);K.atis214=K.gun;
 try{kazan('muhendis',4+is*3);}catch(e){}
 const m=is?`${is}/${g.max} isabet! Surlar %${Math.round(g.dus)} yıkıldı${g.ol?`, burçlarda ${g.ol} savunan düştü`:''}.`:'Taşların hepsi boşa düştü; rüzgârı hesaba katmak lazım.';
 kayit(K,'🎯 '+m);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}

/* ============ 🪵 KOÇBAŞI MUHAREBESİ ============ */
function koc(){const K=S.kusatma;if(!K)return;const W=360,H=200;
 const mur=cl(Math.round(orduSay()*.12),12,60);
 G={tur:'koc',W,H,mod:'dur',mes:0,can:100,mur,kapi:100,t:0,dalga:null,sonraki:2.2,salla:0,vur:0,parca:[],ok:[],bitti:false,log:''};
 kutu(`<div class="k"><h3>🪵 Koçbaşı</h3><canvas id="ko3c" width="${W*2}" height="${H*2}"></canvas>
 <div class="kr"><span>Mürettebat <b id="ko3m"></b></span><span>Kapı <b id="ko3k"></b></span></div><div class="ko3u" id="ko3u">Hazır. İLERLE'ye bas.</div>
 <div class="ko3b"><button data-ko="ilerle" class="ilerle">⬆ İLERLE</button><button data-ko="dur" class="dur on">🛡 DUR</button></div>
 <button class="ana" data-ko="vur" id="ko3v" disabled>💥 VUR!</button><button class="ince" data-ko="kapat">Geri çekil</button></div>`);
 const t0={t:performance.now()};const f=now=>{if(!G||G.tur!=='koc')return;const dt=Math.min(.05,(now-t0.t)/1000);t0.t=now;adimK(dt);cizK();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function modK(m){if(!G||G.tur!=='koc')return;G.mod=m;document.querySelectorAll('#ko215 .ko3b button').forEach(b=>b.classList.toggle('on',b.dataset.ko===m));}
function adimK(dt){const K=S.kusatma;G.t+=dt;const vardi=G.mes>=100;
 if(G.mod==='ilerle'&&!vardi)G.mes=Math.min(100,G.mes+dt*14);
 G.salla+=dt*3.2;
 /* dalgalar */
 if(!G.dalga){G.sonraki-=dt;if(G.sonraki<=0){const yag=G.mes>70&&R()<.55;G.dalga={tip:yag?'yag':'ok',t:yag?1.3:1.1};}}
 else{G.dalga.t-=dt;if(G.dalga.t<=0){const korur=G.mod==='dur';const vur=G.dalga.tip==='yag'?(korur?6:rr(22,32)):(korur?2:rr(10,18));G.can=Math.max(0,G.can-vur);
   G.log=korur?(G.dalga.tip==='yag'?'Kalkanlar kızgın yağı tuttu!':'Oklar kalkanlara saplandı.'):(G.dalga.tip==='yag'?'Kızgın yağ döküldü! Adamlar yandı.':'Ok yağmuru! Kayıplar var.');
   for(let i=0;i<10;i++)G.ok.push({x:G.mes*2.2+40+R()*40,y:-10-R()*30,vy:200+R()*80,t:.7});if(!korur)sfx('tok');
   G.dalga=null;G.sonraki=1.6+R()*2.2-(G.mes/100)*.6;}}
 G.ok=G.ok.filter(o=>{o.t-=dt;o.y+=o.vy*dt;return o.t>0;});G.parca=G.parca.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;return p.t>0;});
 const u=document.getElementById('ko3u');if(u){u.textContent=G.dalga?(G.dalga.tip==='yag'?'🔥 KIZGIN YAĞ GELİYOR! DUR!':'🏹 OK YAĞMURU GELİYOR! DUR!'):(G.log||(vardi?'Kapıdasın! İbre tepede iken VUR.':'İLERLE, okçular hedef alınca DUR.'));u.className='ko3u'+(G.dalga?' uyar':'');}
 const v=document.getElementById('ko3v');if(v)v.disabled=!vardi||G.mod==='dur';
 const mm=document.getElementById('ko3m');if(mm)mm.textContent=Math.ceil(G.mur*G.can/100)+'/'+G.mur;const kk=document.getElementById('ko3k');if(kk)kk.textContent=Math.round(G.kapi)+'%';
 if(G.can<=0&&!G.bitti)bitirK(false);if(G.kapi<=0&&!G.bitti)bitirK(true);}
function vurK(){if(!G||G.tur!=='koc'||G.mes<100||G.mod==='dur')return;const s=Math.sin(G.salla);/* tepe: s≈1 */const iyi=s>.82,orta=s>.4;const d=iyi?rr(11,16):orta?rr(5,8):2;G.kapi=Math.max(0,G.kapi-d);
 for(let i=0;i<(iyi?14:6);i++)G.parca.push({x:300,y:150+R()*20,vx:-R()*60,vy:-R()*90,t:.6,c:iyi?'#e8b06a':'#8a6a4a',r:2});G.log=iyi?'💥 Tam vuruş! Kapı inledi.':orta?'Vuruş.':'Zamanlama kötü.';sfx(iyi?'vur':'tok');}
function cizK(){const c=document.getElementById('ko3c');if(!c)return;const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const {W,H}=G,K=S.kusatma;zemin(ctx,W,H,K,286,70);
 const zem=H-40;/* sur ve kapı */ctx.fillStyle='#b9a685';ctx.fillRect(286,zem-78,74,78);ctx.strokeStyle='#4a3a24';ctx.strokeRect(286,zem-78,74,78);for(let i=0;i<6;i++)ctx.fillRect(288+i*12,zem-86,7,8);
 ctx.fillStyle=G.kapi>0?'#4a2c14':'#120804';ctx.beginPath();ctx.moveTo(296,zem);ctx.lineTo(296,zem-34);ctx.arc(312,zem-34,16,Math.PI,0);ctx.lineTo(328,zem);ctx.fill();
 if(G.kapi<70){ctx.strokeStyle='#1a0a04';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(304,zem-40);ctx.lineTo(314,zem-24);ctx.lineTo(306,zem-10);ctx.stroke();}
 if(G.kapi<35){ctx.beginPath();ctx.moveTo(320,zem-44);ctx.lineTo(312,zem-28);ctx.lineTo(322,zem-6);ctx.stroke();}
 /* savunanlar ve uyarı */ctx.fillStyle='#1a1208';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(292+i*14,zem-92,2.2,0,7);ctx.fill();}
 if(G.dalga){ctx.font='bold 22px serif';ctx.fillText(G.dalga.tip==='yag'?'🔥':'🏹',300,zem-100);}
 /* koç */const x=20+G.mes*2.2,s=G.mes>=100?Math.sin(G.salla):0;const im=img('koc.png');
 if(im)ctx.drawImage(im,x-10+s*6,zem-46,80,48);else{ctx.fillStyle='#6a4a24';ctx.strokeStyle='#2a1808';ctx.beginPath();ctx.moveTo(x,zem);ctx.lineTo(x+10,zem-28);ctx.lineTo(x+56,zem-28);ctx.lineTo(x+66,zem);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#4a2a10';ctx.fillRect(x+2+s*8,zem-18,70,6);ctx.fillStyle='#777';ctx.fillRect(x+68+s*8,zem-20,6,10);
  if(G.mod==='dur'){ctx.fillStyle='#8a6a3a';for(let i=0;i<4;i++)ctx.fillRect(x+6+i*14,zem-36,12,8);}}
 /* adamlar */ctx.fillStyle='#2a1406';const n=Math.ceil(6*G.can/100);for(let i=0;i<n;i++){ctx.beginPath();ctx.arc(x+8+i*10,zem-6,2.2,0,7);ctx.fill();}
 /* oklar */ctx.strokeStyle='#1a1208';ctx.lineWidth=1;G.ok.forEach(o=>{ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(o.x-3,o.y-8);ctx.stroke();});
 G.parca.forEach(p=>{ctx.fillStyle=p.c;ctx.globalAlpha=cl(p.t,0,1);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});ctx.globalAlpha=1;
 /* vuruş ibresi */if(G.mes>=100){const s2=Math.sin(G.salla);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(110,10,140,10);ctx.fillStyle='rgba(80,200,110,.7)';ctx.fillRect(110+140*.91-8,10,16,10);ctx.fillStyle='#fff6d6';ctx.fillRect(110+(s2+1)/2*140-2,7,4,16);}
 /* ilerleme */ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(10,H-12,W-20,5);ctx.fillStyle='#e8c25a';ctx.fillRect(10,H-12,(W-20)*G.mes/100,5);}
function bitirK(kirdi){const K=S.kusatma,g=G;g.bitti=true;kapat();if(!K)return;const olen=Math.round(g.mur*(1-g.can/100));askerKaybet(olen);K.koc215=K.gun;let m;
 if(kirdi){const d=Math.min(K.sur,35+rr(0,10));K.sur=Math.max(0,K.sur-d);K.moral=cl(K.moral-15,5,100);m=`Kapı paramparça oldu! Surların direnci %${d} düştü, savunanların morali sarsıldı.${olen?` ${olen} adamını kaybettin.`:''}`;try{kazan('taktik',8);}catch(e){}}
 else m=g.can<=0?`Koçbaşının mürettebatı kırıldı; ${olen} adamını kaybettin. Kapı %${Math.round(g.kapi)} sağlam.`:`Geri çekildin. Kapı %${Math.round(g.kapi)} sağlam${olen?`, ${olen} adam kaybettin`:''}.`;
 if(!kirdi&&g.kapi<100){K.sur=Math.max(0,K.sur-Math.round((100-g.kapi)*.2));}
 kayit(K,'🪵 '+m);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}
window.__nisan215=nisan;window.__koc215=koc;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ko]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.ko;
 if(a==='kapat'){if(G&&G.tur==='nisan'&&G.atis>0)return bitirN();if(G&&G.tur==='koc'&&(G.mes>0))return bitirK(false);return kapat();}
 if(a==='at')return atN();if(a==='ilerle'||a==='dur')return modK(a);if(a==='vur')return vurK();},true);
const css=document.createElement('style');css.textContent=`
#ko215{position:fixed;inset:0;z-index:9810;background:rgba(6,4,2,.86);display:flex;align-items:center;justify-content:center;padding:10px}
#ko215 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:12px;color:#f3e2b8;text-align:center}
#ko215 h3{margin:0 0 6px;font-size:19px}#ko215 canvas{width:100%;aspect-ratio:360/220;border-radius:10px;border:1px solid rgba(224,179,84,.45);display:block;touch-action:none}
#ko3c{aspect-ratio:360/200!important}
#ko215 .kr{display:flex;justify-content:space-between;font-size:13px;margin:6px 2px}
#ko215 label{display:flex;align-items:center;gap:8px;font-size:13.5px;margin:4px 0;text-align:left}#ko215 label b{width:42px}#ko215 input[type=range]{flex:1;accent-color:#c9a227;height:28px}
#ko215 .ana{width:100%;min-height:58px;border-radius:13px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:22px;margin:6px 0}
#ko215 .ana:disabled{opacity:.35}#ko215 .ana:active{transform:scale(.97)}
#ko215 .ince{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:14px;padding:4px}
.ko3b{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}.ko3b button{min-height:52px;border-radius:12px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-weight:900;font-size:17px}
.ko3b button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
.ko3u{min-height:22px;font-size:14px;font-weight:700;margin:4px 0}.ko3u.uyar{color:#ff8a6a;animation:ko3u .35s ease-in-out infinite alternate}@keyframes ko3u{to{transform:scale(1.05)}}`;document.head.appendChild(css);
})();
