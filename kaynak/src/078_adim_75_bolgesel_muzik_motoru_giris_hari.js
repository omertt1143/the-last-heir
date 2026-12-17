/* ===== Adım 75: BÖLGESEL MÜZİK MOTORU (giriş, harita, savaş, han) ===== */
(function(){
 const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
 const M={on:false,id:0,k:null,tm:null,nodes:[],mg:null,snd:null,NB:null,son:null};
 const vol=()=>Math.max(.0002,.5*(window.sesVol?window.sesVol('vMuz'):1));
 const kapali=()=>!!(typeof CFG!=='undefined'&&CFG&&(CFG.ses===false||CFG.amb===0));
 function nb(c){if(M.NB&&M.NB.sampleRate===c.sampleRate)return M.NB;const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return M.NB=b;}
 function ir(c){const n=Math.floor(c.sampleRate*2.2),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.4);}return b;}
 const eg=(g,t,pk,a,end)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,end);};
 /* temel sesler */
 function tn(c,t,f1,f2,dur,type,pk,att){const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);eg(g,t,pk,att||.004,t+dur);o.connect(g).connect(M.snd);o.start(t);o.stop(t+dur+.05);}
 function nz(c,t,dur,type,f,q,pk,att){const s=c.createBufferSource();s.buffer=nb(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;const g=c.createGain();eg(g,t,pk,att||.003,t+dur);s.connect(fl).connect(g).connect(M.snd);s.start(t,R(0,1.5),dur+.05);}
 function pl(c,t,f,v,o){o=o||{};const dur=o.dur||1.2;const parts=o.parts||[['sawtooth',1,1,0]];const lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(o.l0||4200,t);lp.frequency.exponentialRampToValueAtTime(Math.max(120,o.l1||800),t+dur);lp.Q.value=o.q||1.2;eg(g,t,v,o.att||.004,t+dur);parts.forEach(([ty,m,pg,dt])=>{const z=c.createOscillator(),zg=c.createGain();z.type=ty;z.frequency.value=f*m;z.detune.value=dt||0;zg.gain.value=pg;z.connect(zg).connect(lp);z.start(t);z.stop(t+dur+.05);});lp.connect(g).connect(M.snd);if(o.tick)nz(c,t,.02,'bandpass',o.tick,1,v*.4);}
 function sus(c,t,f,dur,o){try{return sus0(c,t,f,dur,o);}catch(e){}}
 function sus0(c,t,f,dur,o){o=o||{};const v=o.v||.08,att=o.att||.06,rel=o.rel||.25,parts=o.parts||[['sawtooth',1,1,0]];const g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lp||2400;lp.Q.value=o.q||1;const vb=c.createOscillator(),vg=c.createGain();vb.frequency.value=o.vib||5.2;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime((o.vd||.006)*f,t+Math.min(dur*.7,.5));vb.connect(vg);const end=t+dur+rel;
  parts.forEach(([ty,m,pg,dt])=>{const z=c.createOscillator(),zg=c.createGain();z.type=ty;z.frequency.value=f*m;z.detune.value=dt||0;zg.gain.value=pg;vg.connect(z.frequency);z.connect(zg).connect(lp);z.start(t);z.stop(end+.05);});vb.start(t);vb.stop(end+.05);
  if(o.bp){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=o.bp;b.Q.value=o.bq||1.6;const bg=c.createGain();bg.gain.value=o.bm||1.6;lp.connect(b).connect(bg).connect(g);}else lp.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+att);g.gain.setValueAtTime(Math.max(.0002,v),Math.max(t+att,t+dur));g.gain.exponentialRampToValueAtTime(.0001,end);g.connect(M.snd);
  if(o.br)nz(c,t,dur+rel,'bandpass',f*3,3,v*o.br,att);}
 /* çalgılar: (c,t,f,dur_s,v) */
 const I={
  kanun:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.5,l0:5800,l1:900,parts:[['sawtooth',1,1,-5],['sawtooth',1,.8,6],['triangle',2,.35,0]],tick:3000});},
  ud:(c,t,f,d,v)=>{pl(c,t,f,v*1.2,{dur:1.1,l0:1900,l1:340,parts:[['triangle',1,1,0],['sawtooth',1,.4,3],['sine',.5,.5,0]],tick:1400});},
  santur:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.3,l0:9000,l1:2400,att:.002,parts:[['sine',1,1,-4],['sine',1,.9,5],['sine',2.76,.28,0],['sine',4.2,.12,0]],tick:5000});},
  mand:(c,t,f,d,v)=>{const n=Math.max(2,Math.min(9,Math.round(d/.07)));for(let i=0;i<n;i++)pl(c,t+i*.07,f,v*(.8-i*.03),{dur:.28,l0:4800,l1:1100,parts:[['triangle',1,1,0],['sawtooth',2,.2,0]]});},
  bala:(c,t,f,d,v)=>{const n=Math.max(2,Math.min(11,Math.round(d/.06)));for(let i=0;i<n;i++)pl(c,t+i*.06,f,v*(.85-i*.025),{dur:.22,l0:5600,l1:1500,parts:[['sawtooth',1,.7,0],['triangle',2,.5,0]],tick:2600});},
  lute:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.3,l0:3400,l1:600,parts:[['triangle',1,1,0],['sawtooth',2,.18,0]],tick:2200});},
  harp:(c,t,f,d,v)=>{pl(c,t,f,v,{dur:1.8,l0:3000,l1:500,att:.003,parts:[['sine',1,1,0],['sine',2,.3,0],['triangle',3,.12,0]]});},
  kopuz:(c,t,f,d,v)=>{pl(c,t,f,v*1.3,{dur:.9,l0:2600,l1:420,q:3,parts:[['sawtooth',1,1,0],['square',.5,.25,0]],tick:1100});},
  ney:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.5),{v,att:.18,rel:.5,lp:2300,vib:5,vd:.007,br:.5,parts:[['sine',1,1,0],['sine',2,.1,0],['triangle',3,.04,0]]}),
  flute:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.4),{v,att:.1,rel:.35,lp:3200,vib:5.4,vd:.005,br:.35,parts:[['sine',1,1,0],['triangle',2,.08,0]]}),
  fiddle:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.9,att:.07,rel:.18,lp:2800,vib:5.8,vd:.008,parts:[['sawtooth',1,1,-6],['sawtooth',1,.7,7]]}),
  zurna:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.22),{v:v*1.1,att:.03,rel:.1,lp:3600,q:2,bp:1250,bq:1.2,bm:2,vib:6,vd:.01,parts:[['sawtooth',1,1,-8],['sawtooth',1,1,9],['square',2,.15,0]]}),
  acc:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.8,att:.05,rel:.15,lp:2100,vib:4.5,vd:.003,parts:[['sawtooth',1,1,-9],['sawtooth',1,.9,10],['square',2,.5,0]]}),
  pad:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,1),{v:v*.6,att:.9,rel:1.2,lp:900,vib:.3,vd:.002,parts:[['sawtooth',1,1,-12],['sawtooth',1,1,12],['sawtooth',.5,.8,0]]}),
  boru:(c,t,f,d,v)=>sus(c,t,f,Math.max(d,.3),{v:v*.9,att:.04,rel:.18,lp:1500,q:2,vib:4.5,vd:.004,parts:[['sawtooth',1,1,0],['sawtooth',2,.3,5],['square',.5,.5,0]]})
 };
 /* vurmalılar */
 const D={
  K:(c,t,v)=>{tn(c,t,78,36,.7,'sine',v*1.1,.005);tn(c,t,52,28,.9,'sine',v*.7,.008);nz(c,t,.14,'lowpass',700,.8,v*.7);},
  D:(c,t,v)=>{tn(c,t,125,62,.28,'sine',v*.95);nz(c,t,.05,'bandpass',1500,1.4,v*.5);},
  T:(c,t,v)=>{tn(c,t,205,115,.1,'triangle',v*.6);nz(c,t,.045,'bandpass',2500,2,v*.55);},
  S:(c,t,v)=>{nz(c,t,.06,'highpass',6500,1,v*.35);},
  Z:(c,t,v)=>{nz(c,t,.55,'highpass',5200,.8,v*.5,.003);tn(c,t,2900,2850,.3,'sine',v*.06);},
  F:(c,t,v)=>{tn(c,t,170,95,.16,'sine',v*.8);nz(c,t,.05,'bandpass',1800,1.2,v*.4);nz(c,t+.02,.12,'highpass',6800,1,v*.25);},
  G:(c,t,v)=>{tn(c,t,150,85,.12,'sine',v*.7);nz(c,t,.04,'bandpass',2100,1.5,v*.4);}
 };
 /* ölçeklerde nota */
 const nt=(sc,ton,d)=>{const n=sc.length,o=Math.floor(d/n),i=((d%n)+n)%n;return ton*Math.pow(2,(sc[i]+12*o)/12);};
 /* ===== SAHNE TANIMLARI ===== */
 const HIC=[0,1,4,5,7,8,10],SAFS=[0,1,3,5,7,8,11],MAJ=[0,2,4,5,7,9,11],DOR=[0,2,3,5,7,9,10],HMN=[0,2,3,5,7,8,11],PEN=[0,3,5,7,10],PMJ=[0,2,4,7,9],MIX=[0,2,4,5,7,9,10],NMN=[0,2,3,5,7,8,10];
 /* cell: vuruş süreleri toplamı bar; perc: grid(vuruş) + desen */
 const SC={};
 SC.han={
  osm:[{sc:HIC,ton:146.83,bpm:[84,96],bar:4,cell:[.5,.5,.5,.5,1,1],lead:'kanun',alt:'ney',bass:'ud',perc:{g:.5,p:'D.T.D.TTD.T.D.T.',fn:'F'},v:.12,pd:1,dr:'ud'},
       {sc:HIC,ton:164.81,bpm:[100,112],bar:4,cell:[.25,.25,.5,.5,.5,.5,.5,.5,.5],lead:'kanun',alt:'ney',bass:'ud',perc:{g:.5,p:'D.TTD.T.',fn:'F'},v:.11,pd:1,dr:'ud'}],
  saf:[{sc:SAFS,ton:130.81,bpm:[80,92],bar:4,cell:[.5,.5,.5,.5,.5,.5,.5,.5],lead:'santur',alt:'ney',bass:'ud',perc:{g:.5,p:'D.TTD.T.',fn:'F'},v:.12,dr:'ud'},
       {sc:SAFS,ton:146.83,bpm:[68,78],bar:3,cell:[.5,.5,.5,.5,1],lead:'santur',alt:'ney',bass:'ud',perc:{g:.5,p:'D..T.T',fn:'F'},v:.11,dr:'ud'}],
  ven:[{sc:MAJ,ton:196,bpm:[104,116],bar:3,cell:[.5,.5,.5,.5,.5,.5],lead:'mand',alt:'flute',bass:'lute',perc:{g:.5,p:'D.TD.T',fn:'G'},v:.1,dr:'lute'},
       {sc:MIX,ton:174.61,bpm:[92,104],bar:4,cell:[1,.5,.5,1,1],lead:'mand',alt:'flute',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'lute'}],
  alm:[{sc:DOR,ton:146.83,bpm:[96,108],bar:3,cell:[1,.5,.5,1],lead:'fiddle',alt:'flute',bass:'lute',perc:{g:1,p:'D.T',fn:'G'},v:.1,dr:'fifth'},
       {sc:MAJ,ton:174.61,bpm:[88,100],bar:4,cell:[.5,.5,1,.5,.5,1],lead:'lute',alt:'fiddle',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'fifth'}],
  mos:[{sc:HMN,ton:146.83,bpm:[104,120],bar:4,cell:[.5,.5,.5,.5,.5,.5,.5,.5],lead:'bala',alt:'acc',bass:'lute',perc:{g:.5,p:'D.TTD.T.',fn:'G'},v:.1,dr:'fifth'},
       {sc:NMN,ton:130.81,bpm:[76,88],bar:4,cell:[1,1,.5,.5,1],lead:'bala',alt:'acc',bass:'lute',perc:{g:1,p:'D.TT',fn:'G'},v:.1,dr:'fifth'}],
  kir:[{sc:PEN,ton:130.81,bpm:[92,104],bar:4,cell:[.5,.5,.5,.5,1,1],lead:'kopuz',alt:'flute',bass:null,perc:{g:.5,p:'D.DT.D.T',fn:'F'},v:.12,dr:'fifth'},
       {sc:PEN,ton:146.83,bpm:[110,122],bar:3,cell:[.5,.5,.5,.5,.5,.5],lead:'kopuz',alt:'ney',bass:null,perc:{g:.5,p:'D.TD.T',fn:'F'},v:.11,dr:'fifth'}]
 };
 SC.harita={
  osm:[{sc:DOR,ton:146.83,bpm:[60,70],bar:4,cell:[1,.5,.5,1,1],lead:'harp',alt:'ney',bass:'ud',perc:null,v:.14,dr:'pad',rest:.2}],
  saf:[{sc:NMN,ton:130.81,bpm:[58,68],bar:4,cell:[1,1,.5,.5,1],lead:'santur',alt:'ney',bass:null,perc:null,v:.14,dr:'pad',rest:.2}],
  ven:[{sc:PMJ,ton:196,bpm:[66,76],bar:4,cell:[.5,.5,1,.5,.5,1],lead:'harp',alt:'flute',bass:'lute',perc:null,v:.14,dr:'pad',rest:.15}],
  alm:[{sc:MAJ,ton:174.61,bpm:[64,74],bar:4,cell:[1,.5,.5,1,1],lead:'lute',alt:'flute',bass:'lute',perc:null,v:.14,dr:'pad',rest:.2}],
  mos:[{sc:DOR,ton:146.83,bpm:[60,70],bar:4,cell:[1,1,.5,.5,1],lead:'harp',alt:'acc',bass:null,perc:null,v:.14,dr:'pad',rest:.2}],
  kir:[{sc:PEN,ton:146.83,bpm:[58,68],bar:4,cell:[1,.5,.5,1,1],lead:'kopuz',alt:'flute',bass:null,perc:{g:2,p:'F.',fn:'F'},v:.14,dr:'pad',rest:.25}]
 };
 SC.savas=[
  {ad:'mehter',sc:HIC,ton:146.83,bpm:[100,110],bar:4,cell:[.5,.5,.5,.5,1,.5,.5],lead:'zurna',alt:'boru',bass:null,perc:{g:.5,p:'K.T.D.TTK.T.D.T.',fn:'D',kos:1,zil:1},v:.12,dr:'savas',step:[1,2,1,0,3],rest:.05},
  {ad:'kos',sc:HIC,ton:110,bpm:[74,84],bar:4,cell:[1.5,.5,1,1],lead:'zurna',alt:'boru',bass:null,perc:{g:1,p:'KDKD',fn:'D',kos:1,zil:1},v:.12,dr:'savas',step:[1,0,1,2],rest:.1},
  {ad:'hucum',sc:HIC,ton:164.81,bpm:[126,138],bar:3,cell:[.5,.25,.25,.5,.5,.5,.5],lead:'zurna',alt:'boru',bass:null,perc:{g:.5,p:'KTTDTT',fn:'D',zil:1},v:.12,dr:'savas',step:[1,1,2,0],rest:.03}
 ];
 SC.giris=[
  {sc:HIC,ton:146.83,bpm:[54,62],bar:4,cell:[2,1,1],lead:'ney',alt:'ney',arp:'kanun',bass:'ud',perc:{g:2,p:'K...',fn:'D',kos:1},v:.1,dr:'pad',rest:.1,giris:1},
  {sc:NMN,ton:130.81,bpm:[58,66],bar:4,cell:[1.5,.5,1,1],lead:'ney',alt:'flute',arp:'harp',bass:'ud',perc:{g:2,p:'K.T.',fn:'D',kos:1},v:.1,dr:'pad',rest:.1,giris:1}
 ];
 /* ===== sahne seçimi ===== */
 const KMAP={osm:'osm',saf:'saf',ven:'ven',ita:'ven',alm:'alm',fra:'alm',mos:'mos',leh:'mos',kir:'kir'};
 function kul(){try{const c=S&&S.sehir;return KMAP[SEHIR_KULTUR(c)]||'osm';}catch(e){return 'osm';}}
 function sahne(){try{
  if(!S||S.ekran!=='oyun')return 'giris';
  if(S.duello)return (S.duello.tip==='ogretici')?null:'savas';
  if(S.savas||S.kusatma)return 'savas';
  if(S.ikna)return null;
  if(S.mod==='dunya')return 'harita:'+kul();
  if(S.mod==='sehir'){const pn=S.panel;if(pn==='han'||pn==='pazar'||pn==='tuccar')return 'han:'+kul();if(!pn||pn==='lord'||pn==='cami'||pn==='atolye')return 'harita:'+kul();return null;}
  return null;}catch(e){return null;}}
 /* ===== çalma ===== */
 function bar(c,t,V,K,B,bi,son){
  const cell=V.cell;let tt=t;const n=V.sc.length;
  /* davul/def */
  if(V.perc){const pf=V.perc,g=pf.g*B;const pat=pf.p;for(let i=0;i<pat.length;i++){const ch=pat[i];if(ch==='.')continue;const x=t+i*g;if(x>=t+V.bar*B-.001)break;(D[ch]||D[pf.fn])(c,x,V.v*(ch==='K'?1.1:ch==='D'?.9:.7)*(pf.fn==='D'?1:.9));}
   if(pf.zil)for(let b=0;b<V.bar;b++)if((b%2)===1)D.S(c,t+(b+.5)*B,V.v*.5);
   if(pf.kos&&V.bar>=3){/* kös vuruşu */D.K(c,t,V.v*1.1);if(V.bar===4)D.K(c,t+2*B,V.v*.9);}
   if(V.dr==='savas'&&bi%4===3&&!son)D.Z(c,t+(V.bar-.5)*B,V.v*.9);}
  /* bas */
  if(V.bass&&I[V.bass]){const r=K.kok;I[V.bass](c,t,nt(V.sc,V.ton/2,r),B*2,V.v*1.1);if(V.bar>=4)I[V.bass](c,t+2*B,nt(V.sc,V.ton/2,r+(Math.random()<.5?4:0)),B*2,V.v*.9);}
  /* arpej (giriş) */
  if(V.arp){for(let i=0;i<V.bar*2;i++){const d=K.kok+[0,2,4,2,0,2,4,7][i%8];if(Math.random()<.85)I[V.arp](c,t+i*B*.5,nt(V.sc,V.ton,d),B*.5,V.v*.7);}}
  /* ana ezgi */
  cell.forEach((len,i)=>{const d=len*B,ilk=i===0,son_=i===cell.length-1;
   if(Math.random()<(V.rest||.1)&&!ilk&&!(son&&son_)){tt+=d;return;}
   const w=V.step||[1,1,-1,2,-2,0,1,-1,3];
   if(ilk&&Math.random()<.4)K.deg=K.kok+P([0,2,4,-3]);
   else if(son&&son_)K.deg=K.kok+P([0,0,4,-3]);
   else{const s=P(w);K.deg+=(Math.random()<.5?1:-1)*Math.abs(s);if(Math.random()<.08)K.deg+=P([3,-3,4]);}
   K.deg=Math.max(K.kok-4,Math.min(K.kok+8,K.deg));
   const f=nt(V.sc,V.ton,K.deg),uz=son&&son_?d*2.5:d;
   const L=(son&&son_&&V.alt)?V.alt:(V.giris?V.lead:(V.alt&&len>=1.5&&Math.random()<.4?V.alt:V.lead));
   if(I[L])I[L](c,tt,f,uz,V.v*(ilk?1.1:1));
   if(!V.giris&&Math.random()<.14&&len>=.5&&I[L]&&V.lead!=='ney')I[V.lead](c,tt-.06,nt(V.sc,V.ton,K.deg+1),.1,V.v*.5);
   tt+=d;});
  return t+V.bar*B;}
 function surucu(my,anahtar){
  const c=_AC;if(!c)return;const [tip,kl]=anahtar.split(':');let havuz=SC[tip];if(kl)havuz=havuz[kl]||havuz.osm;
  let V=P(havuz),varSay=0,K={deg:0,kok:0},B=60/R(V.bpm[0],V.bpm[1]),next=c.currentTime+.8,barSay=0,nobet=0;
  const surucuDrone=()=>{try{const f=V.ton;if(V.dr==='pad'){[1,1.5,.5].forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter(),lf=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.value=f*m*(i===2?.5:1);o.detune.value=R(-8,8);lp.type='lowpass';lp.frequency.value=520;g.gain.value=.018*(i===2?1.4:1);lf.frequency.value=R(.05,.12);lg.gain.value=.008;lf.connect(lg).connect(g.gain);o.connect(lp).connect(g).connect(M.snd);o.start();lf.start();M.nodes.push(o,lf);});}
   else if(V.dr==='fifth'||V.dr==='savas'||V.dr==='ud'||V.dr==='lute'){const lst=V.dr==='savas'?[[f/2,.03],[f/2*1.5,.015],[f/4,.025]]:[[f/2,.022],[f/2*1.5,.012]];lst.forEach(([ff,vv])=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=ff;o.detune.value=R(-6,6);lp.type='lowpass';lp.frequency.value=V.dr==='savas'?420:300;g.gain.value=vv;o.connect(lp).connect(g).connect(M.snd);o.start();M.nodes.push(o);});}}catch(e){}};
  surucuDrone();
  const adim=()=>{if(!M.on||M.id!==my)return;while(next<c.currentTime+4){
    barSay++;const kapan=(barSay%4===0);
    if(barSay>1&&barSay%12===0){/* varyasyon değişir */const aday=havuz.filter(x=>x!==V);if(aday.length&&Math.random()<.8){V=P(aday);B=60/R(V.bpm[0],V.bpm[1]);K.kok=0;K.deg=0;M.nodes.forEach(n=>{try{if(n.stop)n.stop();n.disconnect();}catch(e){}});M.nodes=[];surucuDrone();}}
    if(barSay%4===1)K.kok=P([0,0,0,2,4,-3]);
    if(barSay%4===3&&tip!=='savas')next+=B*R(.5,1.5);
    next=bar(c,next,V,K,B,barSay-1,kapan);}};
  adim();M.tm=setInterval(adim,900);}
 function dur(hizli){try{if(!M.on&&!M.mg)return;const c=_AC,mg=M.mg,nodes=M.nodes;M.on=false;M.id++;clearInterval(M.tm);M.tm=null;M.k=null;if(c&&mg){try{mg.gain.cancelScheduledValues(c.currentTime);mg.gain.setTargetAtTime(.0001,c.currentTime,hizli?.15:.7);}catch(e){}setTimeout(()=>{nodes.forEach(n=>{try{if(n.stop)n.stop();}catch(e){}});try{mg.disconnect();}catch(e){}},hizli?900:3800);}M.nodes=[];M.mg=null;M.snd=null;}catch(e){}}
 function bas(anahtar){try{const c=_AC;if(!c||c.state!=='running')return;
  if(M.on)dur(true);
  const mg=c.createGain();mg.gain.setValueAtTime(.0001,c.currentTime);mg.gain.exponentialRampToValueAtTime(vol(),c.currentTime+(anahtar==='savas'?1.2:3.5));
  const cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;mg.connect(cp).connect(c.destination);
  const snd=c.createGain(),dry=c.createGain(),cv=c.createConvolver(),rg=c.createGain();dry.gain.value=.78;cv.buffer=ir(c);rg.gain.value=anahtar==='savas'?.35:.55;snd.connect(dry).connect(mg);snd.connect(cv);cv.connect(rg).connect(mg);
  M.mg=mg;M.snd=snd;M.nodes=[mg,snd,dry,cv,rg,cp];M.on=true;M.k=anahtar;const my=++M.id;surucu(my,anahtar);}catch(e){M.on=false;}}
 function kur(){try{
  if(kapali()||document.hidden){if(M.on)dur();return;}
  const a=sahne();
  if(!a){if(M.on)dur();return;}
  if(M.on&&M.k===a)return;
  if(!_AC||_AC.state!=='running')return;
  bas(a);}catch(e){}}
 window.musKur=kur;window.musAktif=()=>M.k;window.musDur=dur;
 /* eski menü müziği yerine */
 try{if(window.muzikDur)window.muzikDur();}catch(e){}
 const eskiDur=window.muzikDur;
 window.muzikKur=kur;window.muzikBas=kur;window.muzikDur=function(){try{dur();}catch(e){}};window.muzikCalisiyor=()=>M.on;
 const _sg=window.sesGuncelle;window.sesGuncelle=function(){try{_sg&&_sg.apply(this,arguments);if(M.mg&&M.on&&_AC)M.mg.gain.setTargetAtTime(vol(),_AC.currentTime,.05);}catch(e){}};
 /* ekran değişince, ses bağlamı hazır olunca */
 const _rm=render;render=function(){const r=_rm.apply(this,arguments);try{kur();}catch(e){}return r;};
 if(document.body){['click','touchend'].forEach(ev=>document.addEventListener(ev,()=>{try{if(kapali())return;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running'){const p=_AC.resume();if(p&&p.then)p.then(()=>setTimeout(kur,50));}setTimeout(kur,80);}catch(e){}},{passive:true,capture:true}));}
 if(document.addEventListener)document.addEventListener('visibilitychange',()=>{try{if(document.hidden)dur(true);else kur();}catch(e){}});
 /* handan çalgı döngüsünü kaldır: müzik motoru üstlenir */
})();
