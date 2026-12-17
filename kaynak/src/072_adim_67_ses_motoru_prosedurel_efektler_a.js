/* ===== Adım 67: SES MOTORU (prosedürel efektler) + ANA MENÜ MÜZİĞİ + dokunma efektleri ===== */
(function(){
 const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
 let bus=null,mbus=null,rev=null,cmp=null,NB=null,lastT=0;
 function AC(){try{if(typeof CFG!=='undefined'&&CFG&&CFG.ses===false)return null;_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state==='suspended'||_AC.state==='interrupted'){const p=_AC.resume();if(p&&p.catch)p.catch(()=>{});}
  if(!bus||bus.__c!==_AC){cmp=_AC.createWaveShaper();{const n=2048,cv=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cv[i]=Math.tanh(x*1.2);}cmp.curve=cv;}cmp.connect(_AC.destination);bus=_AC.createGain();bus.gain.value=.9*(window.sesVol?window.sesVol('vSfx'):1);bus.__c=_AC;bus.connect(cmp);mbus=null;rev=null;NB=null;}return _AC;}catch(e){return null;}}
 function nbuf(c){if(NB)return NB;const n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NB=b;}
 function tone(c,t,f1,f2,dur,type,pk,out,att){const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);const a=att||.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur));o.connect(g).connect(out||bus);o.start(t);o.stop(t+dur+.05);return g;}
 function nz(c,t,dur,type,f1,f2,q,pk,out,att){const s=c.createBufferSource();s.buffer=nbuf(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)fl.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);fl.Q.value=q||1;const g=c.createGain(),a=att||.004;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur));s.connect(fl).connect(g).connect(out||bus);s.start(t,R(0,1.8),dur+.1);return g;}
 function echo(c,src,delay,fb,lp,mix){const d=c.createDelay(1.5),f=c.createGain(),l=c.createBiquadFilter(),m=c.createGain();d.delayTime.value=delay;f.gain.value=fb;l.type='lowpass';l.frequency.value=lp;m.gain.value=mix;src.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(m).connect(bus);setTimeout(()=>{try{d.disconnect();}catch(e){}},4000);}
 const W=(fn)=>function(){try{const c=AC();if(!c)return;return fn(c,c.currentTime+.01,...arguments);}catch(e){}};
 const SFX={
  tik:W((c,t)=>{const p=R(.92,1.08);tone(c,t,2300*p,1500*p,.03,'sine',.11);nz(c,t,.015,'highpass',3500,3500,1,.05);}),
  tok:W((c,t)=>{const p=R(.9,1.1);tone(c,t,190*p,68*p,.17,'sine',.42);tone(c,t,430*p,300*p,.07,'triangle',.08);nz(c,t,.035,'bandpass',950,700,2,.16);}),
  hata:W((c,t)=>{tone(c,t,150,110,.12,'square',.14);tone(c,t+.09,130,95,.14,'square',.14);}),
  sayfa:W((c,t)=>{nz(c,t,.22,'bandpass',1800,4200,2,.26,null,.06);tone(c,t,520,380,.05,'sine',.06);}),
  coin:W((c,t)=>{const f=R(2300,2700);[0,.07,.15].forEach((d,i)=>{[1,1.51,2.4].forEach((m,j)=>tone(c,t+d,f*m*(1+i*.12),f*m*(1+i*.12),.5-i*.08,'sine',.1/(j+1)));});nz(c,t,.02,'highpass',5000,5000,1,.06);}),
  kilic:W((c,t,g)=>{const f=R(850,1500),v=g||1;[[1,1,.9],[2.32,.7,.6],[4.17,.5,.4],[6.76,.3,.25],[9.1,.2,.15]].forEach(([m,a,d])=>tone(c,t,f*m,f*m*R(.99,1.01),d*R(.8,1.2),'sine',.1*a*v));nz(c,t,.04,'highpass',4500,4500,1,.3*v);nz(c,t,.12,'bandpass',2800,2000,3,.12*v);}),
  kilicCek:W((c,t)=>{nz(c,t,.38,'bandpass',2500,9500,7,.5,null,.08);tone(c,t+.2,2600,2600,.4,'sine',.07);}),
  kalkan:W((c,t)=>{tone(c,t,140,60,.2,'sine',.5);nz(c,t,.05,'bandpass',1300,800,2,.25);tone(c,t,700,640,.18,'triangle',.07);SFX.kilic(.35);}),
  hasar:W((c,t)=>{const f=R(110,150),o=c.createOscillator(),g=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*1.4,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+.3);b1.type='bandpass';b1.frequency.value=650;b1.Q.value=3;b2.type='lowpass';b2.frequency.value=1500;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(b1).connect(b2).connect(g).connect(bus);o.start(t);o.stop(t+.4);tone(c,t,120,45,.22,'sine',.4);nz(c,t,.06,'lowpass',900,500,1,.25);}),
  davul:W((c,t,n)=>{n=n||6;const st=R(.2,.26);for(let i=0;i<n;i++){const T=t+i*st+R(-.01,.01),big=i%3===0;tone(c,T,big?95:130,big?48:70,big?.45:.3,'sine',big?.7:.4);nz(c,T,.04,'bandpass',big?500:1200,big?300:800,1.5,big?.3:.22);}if(n>4)echo(c,bus,.31,.3,900,.25);}),
  boru:W((c,t,uz)=>{uz=uz||1.4;const o=[1,1.5,2.003].map((m,i)=>{const z=c.createOscillator();z.type='sawtooth';z.frequency.setValueAtTime(R(139,148)*m*.98,t);z.frequency.linearRampToValueAtTime(R(139,148)*m,t+.35);return z;});const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(350,t);lp.frequency.linearRampToValueAtTime(1300,t+.5);lp.Q.value=2;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.3);g.gain.setValueAtTime(.13,t+uz-.2);g.gain.exponentialRampToValueAtTime(.0001,t+uz+.35);const vb=c.createOscillator(),vg=c.createGain();vb.frequency.value=5.2;vg.gain.value=2.4;vb.connect(vg);o.forEach(z=>{vg.connect(z.frequency);z.connect(lp);z.start(t);z.stop(t+uz+.5);});vb.start(t);vb.stop(t+uz+.5);lp.connect(g).connect(bus);echo(c,g,.28,.35,1200,.3);}),
  top:W((c,t)=>{const m=c.createGain();m.gain.value=1;m.connect(bus);tone(c,t,98,30,1.5,'sine',1.1,m,.006);tone(c,t,60,24,1.9,'sine',.7,m,.01);nz(c,t,.95,'lowpass',2200,80,.8,.95,m,.003);nz(c,t,.09,'highpass',1600,1600,1,.65,m);nz(c,t+.05,2.4,'lowpass',160,60,.7,.38,m,.2);echo(c,m,.23,.38,700,.5);for(let i=0;i<14;i++){const T=t+R(.5,2.4);nz(c,T,R(.04,.12),'bandpass',R(700,3200),R(500,2000),2,R(.04,.12));}}),
  mancinik:W((c,t)=>{const o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter(),vb=c.createOscillator(),vg=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.linearRampToValueAtTime(150,t+.7);vb.frequency.value=9;vg.gain.value=14;vb.connect(vg).connect(o.frequency);b.type='bandpass';b.frequency.value=650;b.Q.value=5;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+.75);o.connect(b).connect(g).connect(bus);o.start(t);o.stop(t+.8);vb.start(t);vb.stop(t+.8);tone(c,t+.72,120,40,.25,'sine',.35);nz(c,t+.72,1,'bandpass',400,2400,1.2,.24,null,.15);const T=t+1.75;tone(c,T,85,32,.7,'sine',.85);nz(c,T,.5,'lowpass',900,150,1,.5);nz(c,T,.04,'highpass',1800,1800,1,.3);for(let i=0;i<10;i++)nz(c,T+R(.1,1.2),R(.04,.1),'bandpass',R(600,2800),R(400,1500),2,R(.04,.1));}),
  koc:W((c,t)=>{[0,.62,1.2].forEach((d,i)=>{const T=t+d;tone(c,T,72,38,.45,'sine',.9);nz(c,T,.18,'bandpass',320,180,1,.55);nz(c,T,.05,'bandpass',1900,1200,3,.32);tone(c,T,210,140,.3,'triangle',.12);});echo(c,bus,.2,.25,500,.2);}),
  ok:W((c,t)=>{for(let i=0;i<9;i++){const T=t+R(0,.4);nz(c,T,.28,'bandpass',R(2200,3200),R(5500,8000),4,R(.17,.3),null,.03);tone(c,T+.5+R(0,.15),210,110,.06,'triangle',.22);nz(c,T+.5,.03,'bandpass',1500,1500,2,.16);}}),
  at:W((c,t)=>{for(let i=0;i<12;i++){const k=i%3,T=t+Math.floor(i/3)*.34+[0,.09,.17][k]+R(-.012,.012),v=(1-i/16)*(k===2?1:.8);tone(c,T,R(105,135),65,.08,'sine',.32*v);nz(c,T,.05,'lowpass',R(450,650),300,1,.2*v);}}),
  kalabalik:W((c,t,tip,sk)=>{const z=tip==='zafer',hu=tip==='hucum',n=z?12:9,m=c.createGain();m.gain.value=1;m.connect(bus);echo(c,m,.19,.3,1400,.3);for(let i=0;i<n;i++){const T=t+R(0,hu?.18:.5),f=R(95,240)*(z?1.15:1),o=c.createOscillator(),g=c.createGain(),b1=c.createBiquadFilter(),b2=c.createBiquadFilter(),vb=c.createOscillator(),vg=c.createGain(),vw=P([[760,1180],[620,950],[900,1400],[500,1700]]);o.type='sawtooth';o.frequency.setValueAtTime(f*(hu?1.3:1),T);o.frequency.linearRampToValueAtTime(f*(hu?.8:1.1),T+(hu?.9:1.3));vb.frequency.value=R(4.5,6.5);vg.gain.value=f*.025;vb.connect(vg).connect(o.frequency);b1.type='bandpass';b1.frequency.value=vw[0];b1.Q.value=4;b2.type='bandpass';b2.frequency.value=vw[1];b2.Q.value=5;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.085,T+(hu?.08:.35));g.gain.exponentialRampToValueAtTime(.0001,T+(hu?1:1.7));o.connect(b1).connect(g);o.connect(b2).connect(g);g.connect(m);o.start(T);o.stop(T+1.8);vb.start(T);vb.stop(T+1.8);}nz(c,t,z?1.6:1.1,'bandpass',1600,1100,.8,.3,m,hu?.05:.3);}),
  zafer:W((c,t)=>{const N=[[262,.22],[330,.22],[392,.22],[523,1.1]];let T=t;N.forEach(([f,d],i)=>{[1,1.5,2].forEach((m,j)=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*(j===2?1:m)*(i===3?1:1);lp.type='lowpass';lp.frequency.value=1500;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.05,T+.03);g.gain.setValueAtTime(.05,T+d*.8);g.gain.exponentialRampToValueAtTime(.0001,T+d+.2);o.connect(lp).connect(g).connect(bus);o.start(T);o.stop(T+d+.3);});T+=d;});tone(c,T-1.1,98,50,.5,'sine',.6);SFX.kalabalik('zafer');}),
  yenilgi:W((c,t)=>{[[196,.55],[185,.55],[175,.6],[147,1.5]].reduce((T,[f,d])=>{[1,1.5].forEach(m=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*m*.5;lp.type='lowpass';lp.frequency.value=520;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.07,T+.1);g.gain.exponentialRampToValueAtTime(.0001,T+d+.25);o.connect(lp).connect(g).connect(bus);o.start(T);o.stop(T+d+.3);});return T+d;},t);tone(c,t,90,45,.6,'sine',.5);}),
  cekic:W((c,t)=>{for(let i=0;i<4;i++){const T=t+i*.27+R(-.02,.02);nz(c,T,.07,'bandpass',R(1000,1300),R(800,1000),3,.3);tone(c,T,R(380,460),R(300,360),.12,'triangle',.12);tone(c,T,150,80,.1,'sine',.25);}}),
  sizma:W((c,t)=>{for(let i=0;i<6;i++)nz(c,t+i*.26+R(0,.06),.1,'bandpass',R(1400,2600),R(1000,2000),2,.3);}),
  can:W((c,t)=>{[0,.22].forEach((d,i)=>[1,2.01,3.2].forEach((m,j)=>tone(c,t+d,(i?587:440)*m,(i?587:440)*m,1.6,'sine',.13/(j+1))));}),
  ruzgar:W((c,t)=>{nz(c,t,2.2,'bandpass',300,900,1.2,.5,null,.9);})
 };
 window.SFX=SFX;ses=function(){};
 /* ---------- ANA MENÜ MÜZİĞİ: Hicaz makamı, üretken, tekrarsız ---------- */
 const MZ={on:false,id:0,tm:null,nodes:[]};
 function ir(c){const n=Math.floor(c.sampleRate*2.6),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);}return b;}
 const HZ=[0,1,4,5,7,8,10,12,13,16];
 function muzikBas(){try{const c=AC();if(!c||MZ.on)return;if(typeof CFG!=='undefined'&&CFG&&CFG.amb===0)return;MZ.on=true;const my=++MZ.id;
  mbus=c.createGain();mbus.gain.setValueAtTime(.0001,c.currentTime);mbus.gain.exponentialRampToValueAtTime(Math.max(.0002,.55*(window.sesVol?window.sesVol('vMuz'):1)),c.currentTime+5);mbus.connect(cmp);
  const cv=c.createConvolver();cv.buffer=ir(c);const rg=c.createGain();rg.gain.value=.55;cv.connect(rg).connect(mbus);const dry=c.createGain();dry.gain.value=.8;dry.connect(mbus);const snd=c.createGain();snd.connect(dry);snd.connect(cv);
  MZ.nodes=[mbus,cv,rg,dry,snd];
  let tonik=146.83;const fr=d=>tonik*Math.pow(2,HZ[Math.max(0,Math.min(HZ.length-1,d))]/12);
  /* davetkâr pedal sesi */
  const dr=[[tonik/2,'sine',.09],[tonik*.75,'sine',.05],[tonik,'sawtooth',.012]].map(([f,ty,v])=>{const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain(),lp=c.createBiquadFilter();o.type=ty;o.frequency.value=f;lp.type='lowpass';lp.frequency.value=380;g.gain.value=v;l.frequency.value=R(.04,.09);lg.gain.value=v*.5;l.connect(lg).connect(g.gain);o.connect(lp).connect(g).connect(snd);o.start();l.start();MZ.nodes.push(o,l);return o;});
  const pluck=(t,f,v)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2.002;lp.type='lowpass';lp.frequency.setValueAtTime(3400,t);lp.frequency.exponentialRampToValueAtTime(700,t+.8);lp.Q.value=1.5;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+1.5);o.connect(lp);o2.connect(lp);lp.connect(g).connect(snd);o.start(t);o2.start(t);o.stop(t+1.6);o2.stop(t+1.6);nz(c,t,.02,'bandpass',2500,2500,1,v*.5,snd);};
  const ney=(t,f,d,v)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),vb=c.createOscillator(),vg=c.createGain();o.type='sine';o2.type='sine';o.frequency.value=f*2;o2.frequency.value=f*4.01;const g2=c.createGain();g2.gain.value=.12;vb.frequency.value=5.1;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*2*.006,t+d*.6);vb.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.28);g.gain.setValueAtTime(v,t+d-.1);g.gain.exponentialRampToValueAtTime(.0001,t+d+.5);o.connect(g);o2.connect(g2).connect(g);g.connect(snd);nz(c,t,d,'bandpass',f*4,f*4,3,v*.35,snd,.3);[o,o2,vb].forEach(z=>{z.start(t);z.stop(t+d+.6);});};
  const def=(t,k)=>{if(k==='D')tone(c,t,120,70,.3,'sine',.16,snd);else if(k==='T')nz(c,t,.06,'bandpass',2600,1900,2,.05,snd);else nz(c,t,.1,'bandpass',1500,1000,2,.035,snd);};
  const BPM=R(66,78),B=60/BPM;let next=c.currentTime+1.2,deg=2,fazSay=0,bar=0,perc=false,sonOr=0;
  const DUYEK=['D',0,'T','T','D',0,'T',0];
  const faz=()=>{ // bir müzik cümlesi (4–8 vuruş) kur
    const nn=Math.floor(R(4,8)),uz=[];let t=next;fazSay++;
    if(fazSay%7===0){tonik=P([146.83,146.83,196,110]);dr[0].frequency.setTargetAtTime(tonik/2,t,3);dr[1].frequency.setTargetAtTime(tonik*.75,t,3);dr[2].frequency.setTargetAtTime(tonik,t,3);}
    perc=fazSay>2&&Math.random()<(perc?.65:.4);
    for(let i=0;i<nn;i++){const son=i===nn-1;let st=Math.random();if(son)deg=P([0,0,4,7]);else if(st<.58)deg+=P([-1,1]);else if(st<.84)deg+=P([-2,2]);else deg+=P([-3,3,4]);deg=Math.max(0,Math.min(8,deg));
      const d=son?B*P([2,3]):B*P([.5,.5,.75,1,1,1.5]);
      const f=fr(deg);if(Math.random()<.28&&!son)pluck(t-.07,fr(deg+1),.05);
      pluck(t,f,.13+R(-.02,.02));if(Math.random()<.18&&d>B*.9){pluck(t+d*.5,f,.07);}
      if((son&&Math.random()<.7)||(i===1&&Math.random()<.22))ney(t,fr(deg),Math.max(d,B*2),.07);
      t+=d;}
    const bit=t;if(perc){const bars=Math.ceil((bit-next)/(B*4));for(let k=0;k<bars*8;k++){const tt=next+k*B*.5,x=DUYEK[k%8];if(x)def(tt,x);if(Math.random()<.2)def(tt+B*.25,'S');}}
    next=bit+R(1,3.5)*B;}; // cümleler arası nefes
  const sched=()=>{if(!MZ.on||MZ.id!==my)return;const c2=_AC;if(!c2)return;while(next<c2.currentTime+5)faz();};
  sched();MZ.tm=setInterval(sched,1200);
 }catch(e){MZ.on=false;}}
 function muzikDur(){try{if(!MZ.on)return;MZ.on=false;MZ.id++;clearInterval(MZ.tm);const c=_AC,m=mbus;if(c&&m){m.gain.cancelScheduledValues(c.currentTime);m.gain.setTargetAtTime(.0001,c.currentTime,.6);const nodes=MZ.nodes;setTimeout(()=>{nodes.forEach(n=>{try{if(n.stop)n.stop();n.disconnect();}catch(e){}});},3500);}MZ.nodes=[];}catch(e){}}
 window.muzikBas=muzikBas;window.muzikDur=muzikDur;window.muzikCalisiyor=()=>MZ.on;
 /* ekran durumuna göre: oyun dışı ekranlarda menü müziği */
 window.sesGuncelle=function(){try{if(bus&&_AC&&bus.__c===_AC)bus.gain.setTargetAtTime(Math.max(.0002,.9*window.sesVol('vSfx')),_AC.currentTime,.05);if(mbus&&MZ.on&&_AC)mbus.gain.setTargetAtTime(Math.max(.0002,.55*window.sesVol('vMuz')),_AC.currentTime,.05);if(window.ambVol)window.ambVol();}catch(e){}};
 window.muzikKur=function(){try{const oyun=S&&S.ekran==='oyun';const ok=!oyun&&!(typeof CFG!=='undefined'&&CFG&&(CFG.ses===false||CFG.amb===0));if(ok&&_AC&&_AC.state==='running'&&!MZ.on&&!document.hidden)muzikBas();else if(!ok&&MZ.on)muzikDur();}catch(e){}};
 /* ---------- dokunma efektleri ---------- */
 const FX=()=>{let f=document.getElementById('fxk');if(!f&&document.body){f=document.createElement('div');f.id='fxk';document.body.appendChild(f);}return f;};
 const sars=(a,ms)=>{const ap=document.getElementById('app');if(!ap)return;ap.style.setProperty('--sa',a+'px');ap.classList.remove('sars');void ap.offsetWidth;ap.classList.add('sars');setTimeout(()=>ap.classList.remove('sars'),ms||500);};
 const flash=(cl,ms)=>{const f=FX();if(!f)return;const d=document.createElement('div');d.className='fxflash '+(cl||'');f.appendChild(d);setTimeout(()=>d.remove(),ms||700);};
 const ucur=(em,x0,x1,hs,sn)=>{const f=FX();if(!f)return;const d=document.createElement('div');d.className='fxuc';d.style.cssText=`--x0:${x0}vw;--x1:${x1}vw;--h:${hs}vh;animation-duration:${sn}s`;d.innerHTML=`<i style="animation-duration:${sn}s">${em}</i>`;f.appendChild(d);setTimeout(()=>d.remove(),sn*1000+100);};
 const toz=(n)=>{const f=FX();if(!f)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='fxtoz';d.style.cssText=`left:${R(5,95)}vw;animation-delay:${R(0,.4)}s;width:${R(4,10)}px;height:${R(4,10)}px`;f.appendChild(d);setTimeout(()=>d.remove(),1700);}};
 const yazi=(m,x,y)=>{const f=FX();if(!f)return;const d=document.createElement('b');d.className='fxyz';d.textContent=m;d.style.left=x+'px';d.style.top=y+'px';f.appendChild(d);setTimeout(()=>d.remove(),1200);};
 window.FXK={sars,flash,ucur,toz,yazi};
 const KUS={hucum:()=>{SFX.boru(1.1);setTimeout(()=>{SFX.kalabalik('hucum');SFX.davul(8);},350);setTimeout(()=>SFX.kilic(),1100);setTimeout(()=>SFX.kilic(.8),1500);sars(5,900);toz(10);},
  koc:()=>{SFX.koc();[0,620,1200].forEach(d=>setTimeout(()=>{sars(7,380);flash('toz',300);},d));toz(12);},
  mancinik:()=>{SFX.mancinik();ucur('🪨',8,78,46,1.05);setTimeout(()=>{sars(10,700);flash('tas',600);toz(14);},1750);},
  top:()=>{SFX.top();setTimeout(()=>{flash('top',900);sars(16,1100);toz(22);},60);ucur('⚫',6,80,30,.7);},
  abluka:()=>{SFX.boru(1.8);SFX.ruzgar();},siz:()=>{SFX.sizma();},rusvet:()=>{SFX.coin();setTimeout(SFX.coin,260);},
  teslim:()=>{SFX.boru(1);},kaldir:()=>SFX.sayfa()};
 const EMR={kalkan:()=>{SFX.kalkan();sars(4,300);},okcu:()=>{SFX.ok();},kanat:()=>{SFX.at();setTimeout(()=>SFX.kalabalik('hucum'),700);sars(3,900);},merkez:()=>{SFX.boru(.8);SFX.kalabalik('hucum');SFX.davul(6);setTimeout(()=>{SFX.kilic();sars(6,500);},800);setTimeout(()=>SFX.kilic(.8),1200);},yedek:()=>{SFX.boru(1.3);setTimeout(()=>SFX.at(),500);},pusu:()=>{SFX.sizma();setTimeout(()=>SFX.kilicCek(),900);},cek:()=>{SFX.boru(1.2);}};
 const KRL={sorti:()=>{SFX.kalabalik('hucum');SFX.kilic();sars(6,500);},rusvet:()=>SFX.coin(),onar:()=>SFX.cekic(),yapi:()=>SFX.cekic(),anit:()=>{SFX.can();SFX.cekic();},savas:()=>{SFX.boru(1.6);SFX.davul(8);},ittifak:()=>SFX.can(),tac:()=>SFX.zafer(),hediye:()=>SFX.coin(),taviz:()=>SFX.coin(),evlen:()=>SFX.can(),veliaht:()=>SFX.can(),talepOk:()=>SFX.coin(),talepRed:()=>SFX.tok()};
 const SAYFA=new Set(['sekme','menu','ovKapat','panelKapat','girisSek','arenaSek','sarSek','tucSek','krlSek','demSek','harZoomSet','envSlot','envSec','anaMenu']);
 const BORU=new Set(['dunyayaCik','yolaCik','yolaCikZorla']);
 function eylem(b){const a=b.dataset.a,k=b.dataset.k,t=b.dataset.t;
  if(b.disabled){SFX.hata();return;}
  if(a==='kus'){(KUS[k]||SFX.tok)();return;}
  if(a==='emir2'){(EMR[k]||SFX.tok)();return;}
  if(a==='krl'&&KRL[t]){KRL[t]();return;}
  if(a==='sehirKusat'||a==='kusatmaBas'){SFX.boru(1.2);setTimeout(()=>SFX.davul(6),500);return;}
  if(a==='kendin'||a==='okAt'){SFX.ok();return;}
  if(a==='duello'){return;}
  if(['al','sat','emAl','emSat','envSat','kilicSat','pazarKat','bahsis','bahis','hediye','borcVer','vakif','iltizam','topla','eksikAl'].includes(a)){SFX.coin();return;}
  if(['silahYap','calis','atolyeAc','talim','egitim'].includes(a)){SFX.cekic();return;}
  if(['arenaGir','turnuvaGir','turnuvaTur','meydan'].includes(a)){SFX.kilicCek();setTimeout(()=>SFX.kalabalik('hucum'),350);return;}
  if(SAYFA.has(a)){SFX.sayfa();return;}
  if(BORU.has(a)){SFX.at();return;}
  if(a==='yemin'||a==='basla'||a==='yeni'||a==='devam'){SFX.can();return;}
  SFX.tok();}
 if(document.body){
  document.addEventListener('click',ev=>{try{const now=Date.now();const el=ev.target&&ev.target.closest?ev.target.closest('button,[data-a],.chip,.kart,.hi,.tile'):null;if(!el)return;
   if(!(typeof CFG!=='undefined'&&CFG&&CFG.az)){const f=FX();if(f){const r=document.createElement('i');r.className='rip';r.style.left=ev.clientX+'px';r.style.top=ev.clientY+'px';f.appendChild(r);setTimeout(()=>r.remove(),520);}}
   AC();setTimeout(()=>window.muzikKur&&window.muzikKur(),0);
   if(now-lastT<40)return;lastT=now;
   if(el.dataset&&el.dataset.a)eylem(el);else if(el.tagName==='BUTTON')SFX.tik();else SFX.tok();}catch(e){}},true);
  document.addEventListener('touchend',()=>{try{AC();setTimeout(()=>window.muzikKur&&window.muzikKur(),0);}catch(e){}},true);
 }
 /* düello: vuruşlar ve bloklar */
 const _dc2=duelloCevap;duelloCevap=function(c){const r=_dc2.apply(this,arguments);try{const d=S&&S.duello,a=d&&d.anim;if(a){if(a.t==='yedi'){SFX.hasar();setTimeout(()=>SFX.kilic(.6),30);sars(8,450);}else if(a.t==='vur'){SFX.kilic();setTimeout(()=>SFX.hasar(),120);sars(5,350);}else if(a.t==='blok'){SFX.kalkan();}else if(a.t==='takas'){SFX.kilic();SFX.hasar();sars(7,400);}else if(a.t==='bos'){SFX.kilicCek();}if(d.bitti)setTimeout(()=>d.zafer?SFX.zafer():SFX.yenilgi(),500);}}catch(e){}return r;};
 /* savaş başlangıcı ve sonucu */
 const _sb=savasBaslat;savasBaslat=function(){const r=_sb.apply(this,arguments);try{SFX.boru(1.5);setTimeout(()=>{SFX.davul(8);SFX.kalabalik('hucum');},700);}catch(e){}return r;};
 const _sbt=savasBitir;savasBitir=function(s){const r=_sbt.apply(this,arguments);try{const z=S.savas&&S.savas.sonuc;setTimeout(()=>{(z===true||z==='zafer'||z==='kazandi'||(z&&z.zafer))?SFX.zafer():SFX.yenilgi();},700);}catch(e){}return r;};
 const _kb2=kusBitir;kusBitir=function(z){const r=_kb2.apply(this,arguments);try{setTimeout(()=>z?SFX.zafer():SFX.yenilgi(),900);}catch(e){}return r;};
 /* render sonrası müzik durumu */
 const _rm=render;render=function(){const r=_rm.apply(this,arguments);try{window.muzikKur&&window.muzikKur();}catch(e){}return r;};
 document.addEventListener&&document.addEventListener('visibilitychange',()=>{if(document.hidden)muzikDur();else window.muzikKur&&window.muzikKur();});
 if(document.head){const st=document.createElement('style');st.textContent=`#fxk{position:fixed;inset:0;z-index:95;pointer-events:none;overflow:hidden}
 .rip{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid rgba(246,217,138,.95);box-shadow:0 0 10px rgba(246,217,138,.6);animation:ripa .5s ease-out forwards}@keyframes ripa{from{transform:scale(.4);opacity:1}to{transform:scale(5.5);opacity:0}}
 #app.sars>*:not(#nav){animation:sarsa .45s linear}@keyframes sarsa{0%{transform:translate(0,0)}12%{transform:translate(calc(var(--sa,6px)*-1),calc(var(--sa,6px)*.5))}28%{transform:translate(var(--sa,6px),calc(var(--sa,6px)*-.6))}44%{transform:translate(calc(var(--sa,6px)*-.7),calc(var(--sa,6px)*.4))}60%{transform:translate(calc(var(--sa,6px)*.5),calc(var(--sa,6px)*-.3))}80%{transform:translate(calc(var(--sa,6px)*-.2),0)}100%{transform:translate(0,0)}}
 .fxflash{position:absolute;inset:0;animation:fxf .7s ease-out forwards;background:radial-gradient(circle at 50% 55%,rgba(255,236,170,.9),rgba(255,140,40,.55) 40%,transparent 75%)}.fxflash.top{animation-duration:.9s;background:radial-gradient(circle at 50% 55%,#fff,rgba(255,170,60,.85) 35%,rgba(255,80,20,.35) 60%,transparent 80%)}.fxflash.toz,.fxflash.tas{background:radial-gradient(circle at 50% 60%,rgba(200,170,120,.55),transparent 70%)}@keyframes fxf{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
 .fxuc{position:absolute;bottom:14vh;left:var(--x0);animation:fxx linear forwards}.fxuc i{position:absolute;font-style:normal;font-size:30px;animation:fxy ease-out forwards;filter:drop-shadow(0 3px 3px #0008)}@keyframes fxx{to{left:var(--x1)}}@keyframes fxy{0%{transform:translateY(0) rotate(0)}45%{transform:translateY(calc(var(--h)*-1)) rotate(260deg);animation-timing-function:ease-in}100%{transform:translateY(0) rotate(620deg)}}
 .fxtoz{position:absolute;top:-10px;border-radius:50%;background:rgba(200,170,120,.65);animation:fxt 1.4s ease-in forwards}@keyframes fxt{to{transform:translateY(105vh);opacity:.2}}
 .fxyz{position:absolute;color:#ffd85a;font:700 22px Georgia,serif;text-shadow:0 2px 6px #000;animation:fxz 1.1s ease-out forwards}@keyframes fxz{to{transform:translateY(-60px);opacity:0}}`;document.head.appendChild(st);}
})();
