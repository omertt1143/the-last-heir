/* ================= ADIM 37: YENİ PORTRELER — gölgeli yüz, gerçekçi göz, dokulu sakal, kültüre göre başlık ve kıyafet ================= */
function portre(o){const r=tohum(o.seed||o.tip),pk=(a,k)=>a[(r>>>k)%a.length];
 const karis=(h,c,t)=>{const a=parseInt(h.slice(1),16),b=parseInt(c.slice(1),16);const m=(x,y)=>Math.round(x+(y-x)*t);return '#'+[16,8,0].map(sh=>m((a>>sh)&255,(b>>sh)&255).toString(16).padStart(2,'0')).join('');};
 const kulA=o.kul||'osm',KUZEY=['alm','mos','leh','fra'].includes(kulA);
 const TEN=KUZEY?['#f2d6c0','#ecccb0','#e6c2a2']:['#ecc8a6','#e2b890','#d4a47c','#c49068','#b07c58'];
 const SACK={alm:['#a87a42','#c8a468','#7a4e26','#3e2614','#5e3a1c'],fra:['#3e2614','#7a4e26','#a87a42','#24160c'],mos:['#a87a42','#7a4e26','#c8a468','#3e2614'],leh:['#c8a468','#a87a42','#7a4e26','#3e2614'],ven:['#7a4e26','#3e2614','#a87a42','#24160c'],ita:['#24160c','#3e2614','#7a4e26','#a87a42']};
 const SAC=SACK[kulA]||['#1a110a','#28180e','#3e2614','#5a3a1e','#100a06'];
 const ELB=['#8a1f3e','#1f4a7a','#2f6a4a','#5a2a7a','#9a3a1e','#1f5a6a','#6a4a1a','#2a2a4a','#7a2a1a'];
 const GOZ=KUZEY?['#4a6a9a','#5a7a4a','#6a5a3a','#3a5a7a','#7a8a9a']:['#4a2c18','#5a4022','#3a5a30','#3a4a6a','#6a5030'];
 const tip=o.tip,ruh=o.ruh||'notr',kadin=tip==='kiz'||tip==='dul',yasli=tip==='hanci',kral=tip==='padisah',haydut=tip==='haydut'||tip==='reis';
 const ten=o.ten||pk(TEN,2),sac=o.sac||pk(SAC,5),elb=o.elb||pk(ELB,8),goz=o.goz||pk(GOZ,11);
 const kul={ita:'ven',fra:'alm',leh:'mos'}[kulA]||kulA;
 const id='p'+(r%99991)+tip.slice(0,2)+(o.uid||'');
 const yasR=o.yas!=null?o.yas:tip==='delikanli'?20:kadin?24:kral?48:yasli?62:[30,36,42,52,58][(r>>>16)%5];
 const kir=yasR>=50,cokYasli=yasR>=68||yasli;
 const tenK=karis(ten,'#5a2a18',.38),tenA=karis(ten,'#fff6ea',.35),tenD=karis(ten,'#3a1a10',.55);
 const sakR=cokYasli?'#cfc8bc':kir?karis(sac,'#d8d2c6',.55):sac,sakK=karis(sakR,'#000000',.35),sakA=karis(sakR,'#ffffff',.25);
 /* yüz ölçüleri */
 const fw=(kadin?19.5:21.5)+(o.yuzTip?{dar:-1.8,orta:0,genis:1.9}[o.yuzTip]:[0,1,-1,1.6,.5][(r>>>20)%5]),y0=kadin?1:0;
 const L=60-fw,R=60+fw,EY=64+y0;
 const yuzD=kadin?`M${L} 57 Q${L} 36 60 34 Q${R} 36 ${R} 57 Q${R} 72 ${R-5.5} 82 Q${R-11} 94 60 95.5 Q${L+11} 94 ${L+5.5} 82 Q${L} 72 ${L} 57Z`
  :`M${L} 57 Q${L-.5} 35 60 33 Q${R+.5} 35 ${R} 57 Q${R+.6} 72 ${R-4} 83 Q${R-10} 96.5 60 97.5 Q${L+10} 96.5 ${L+4} 83 Q${L-.6} 72 ${L} 57Z`;
 const defs=`<defs>
 <radialGradient id="${id}t" cx=".4" cy=".36" r=".72"><stop offset="0" stop-color="${tenA}"/><stop offset=".55" stop-color="${ten}"/><stop offset="1" stop-color="${tenK}"/></radialGradient>
 <linearGradient id="${id}y" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2e0" stop-opacity=".1"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a0e04" stop-opacity=".34"/></linearGradient>
 <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${karis(kral?'#c9a24a':elb,'#ffffff',.18)}"/><stop offset=".55" stop-color="${kral?'#a8862e':elb}"/><stop offset="1" stop-color="${karis(kral?'#5a3e10':elb,'#000000',.6)}"/></linearGradient>
 <radialGradient id="${id}b" cx=".42" cy=".34" r=".85"><stop offset="0" stop-color="${kral?'#6a4a1e':'#4a3826'}"/><stop offset=".6" stop-color="${kral?'#2e1e0c':'#22180e'}"/><stop offset="1" stop-color="#080504"/></radialGradient>
 <radialGradient id="${id}i" cx=".42" cy=".38" r=".6"><stop offset="0" stop-color="${karis(goz,'#ffffff',.35)}"/><stop offset=".7" stop-color="${goz}"/><stop offset="1" stop-color="${karis(goz,'#000000',.55)}"/></radialGradient>
 <linearGradient id="${id}s" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ebe4d6"/><stop offset="1" stop-color="#b8ae9a"/></linearGradient>
 <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${karis(sac,'#ffffff',.18)}"/><stop offset="1" stop-color="${karis(sac,'#000000',.4)}"/></linearGradient>
 <radialGradient id="${id}k" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#9a7a54"/><stop offset="1" stop-color="#4a3420"/></radialGradient>
 <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tenK}"/><stop offset="1" stop-color="${karis(tenK,'#000',.25)}"/></linearGradient>
 <radialGradient id="${id}l"><stop offset="0" stop-color="${kral?'#f2c75c':'#f0d4a0'}" stop-opacity="${kral?.3:.14}"/><stop offset="1" stop-color="#f0d4a0" stop-opacity="0"/></radialGradient>
 <clipPath id="${id}c"><path d="${yuzD}"/></clipPath>
 ${[50.3,69.7].map((x,i)=>`<clipPath id="${id}g${i}"><path d="${gozYol(x,EY,i?1:-1,kadin)}"/></clipPath>`).join('')}
 </defs>`;
 /* arka plan ve ışık halesi */
 let s=`<rect width="120" height="140" fill="url(#${id}b)"/><ellipse cx="56" cy="54" rx="50" ry="48" fill="url(#${id}l)" ${kral?'class="hale"':''}/>`;
 /* arkadaki saç (kadın) */
 let arka='';
 if(kadin&&!['alm'].includes(kul)&&tip!=='dul')arka=`<path d="M${L-6} 60 Q${L-11} 110 ${L-2} 140 H${R+2} Q${R+11} 110 ${R+6} 60 Q${R+2} 28 60 28 Q${L-2} 28 ${L-6} 60Z" fill="url(#${id}h)"/>${[0,1,2,3,4,5].map(i=>`<path d="M${L-4+i*1.2} ${66+i*4} Q${L-7+i} ${100} ${L-3+i*1.5} 136" stroke="${karis(sac,'#000',.4)}" stroke-width=".5" fill="none" opacity=".5"/><path d="M${R+4-i*1.2} ${66+i*4} Q${R+7-i} 100 ${R+3-i*1.5} 136" stroke="${karis(sac,'#fff',.2)}" stroke-width=".45" fill="none" opacity=".45"/>`).join('')}`;
 /* gövde ve kıyafet */
 const gov=govdeCiz(o,{id,tip,kul,kulA,kadin,kral,haydut,yasli,elb,ten,tenK,karis,r});
 /* boyun */
 const boyun=`<path d="M${kadin?51:49} 86 L${kadin?51:48.5} 104 Q60 ${kadin?109:111} ${kadin?69:71.5} 104 L${kadin?69:71} 86Z" fill="url(#${id}n)"/><path d="M${kadin?51:49} 92 Q60 101 ${kadin?69:71} 92 L${kadin?69:71} 88 Q60 96 ${kadin?51:49} 88Z" fill="#1a0804" opacity=".3"/>${!kadin?`<path d="M57 98 Q60 101 63 98" stroke="${tenD}" stroke-width=".5" fill="none" opacity=".5"/>`:''}`;
 /* kulaklar */
 const kulak=[[L+.6,-1],[R-.6,1]].map(([x,d])=>`<path d="M${x} 60 Q${x+d*5} 57 ${x+d*5.2} 64 Q${x+d*5} 72 ${x+d*1} 74 Q${x} 70 ${x} 60Z" fill="${ten}" stroke="${tenK}" stroke-width=".5"/><path d="M${x+d*1.2} 62 Q${x+d*3.6} 61 ${x+d*3.4} 65 Q${x+d*3} 69 ${x+d*1.4} 70" stroke="${tenD}" stroke-width=".7" fill="none" opacity=".55"/>${kadin?`<circle cx="${x+d*1.4}" cy="76" r="1.5" fill="#e8c25a" stroke="#7a5a1a" stroke-width=".3"/><path d="M${x+d*1.4} 77.5 v3" stroke="#c9a24a" stroke-width=".5"/><circle cx="${x+d*1.4}" cy="81.5" r="1.2" fill="${pk(['#c0392b','#2e7a8a','#f6f0e0'],13)}"/>`:''}`).join('');
 /* yüz: taban, hacim, alın ışığı, yanak */
 const yanakOp=ruh==='utangac'?.42:ruh==='mutlu'?.28:kadin?.2:.1;
 let yuz=`<path d="${yuzD}" fill="url(#${id}t)"/><g clip-path="url(#${id}c)"><path d="${yuzD}" fill="url(#${id}y)"/>
  <ellipse cx="56" cy="43" rx="12" ry="6" fill="#fff" opacity=".1"/>
  <ellipse cx="${L+6}" cy="${77+y0}" rx="6" ry="4" fill="#e06a5a" opacity="${yanakOp}"/><ellipse cx="${R-6}" cy="${77+y0}" rx="6" ry="4" fill="#e06a5a" opacity="${yanakOp*0.9}"/>
  <path d="M${L} 80 Q${L+5} 92 60 97 Q${R-5} 92 ${R} 80 L${R} 100 L${L} 100Z" fill="#3a1408" opacity="${kadin?.08:.12}"/>
  <path d="M${R-6} 56 Q${R-2} 70 ${R-5} 82" stroke="#2a0c04" stroke-width="3.5" fill="none" opacity=".12"/></g>`;
 /* yaşa göre çizgiler */
 if(kir||cokYasli)yuz+=`<g fill="none" stroke="${tenD}" stroke-linecap="round" opacity="${cokYasli?.55:.35}"><path d="M50 ${48+y0} Q60 ${45.5+y0} 70 ${48+y0}" stroke-width=".55"/><path d="M52 ${51.5+y0} Q60 ${49.5+y0} 68 ${51.5+y0}" stroke-width=".45"/><path d="M${L+3.5} ${66+y0} l-2.2 1.4 M${L+3.6} ${68.5+y0} l-1.8 1" stroke-width=".45"/><path d="M${R-3.5} ${66+y0} l2.2 1.4 M${R-3.6} ${68.5+y0} l1.8 1" stroke-width=".45"/><path d="M54 ${77+y0} Q51.5 ${81+y0} 52.5 ${86+y0} M66 ${77+y0} Q68.5 ${81+y0} 67.5 ${86+y0}" stroke-width=".6"/></g>`;
 if(haydut)yuz+=`<path d="M${R-8} ${70+y0} l4.5 7" stroke="#8a3a2a" stroke-width=".9" opacity=".7"/><path d="M${R-7.6} ${71.6+y0} l1.5 -.6 M${R-6.4} ${73.6+y0} l1.5 -.6 M${R-5.2} ${75.6+y0} l1.5 -.6" stroke="#8a3a2a" stroke-width=".4" opacity=".6"/>`;
 /* gözler, kaşlar, burun, ağız */
 const kasR=ruh==='kizgin'?2.4:ruh==='mutlu'||ruh==='utangac'?-1.2:0;
 const kas=[[50.3,-1],[69.7,1]].map(([x,d])=>{const ic=x-d*5.8,dis=x+d*6.2;const y=EY-6.2+(kadin?-.6:0);return `<path d="M${ic} ${y+1+kasR} Q${x-d*1} ${y-2.8} ${dis} ${y-0.4} Q${x} ${y-1.2+(kadin?.3:0)} ${ic} ${y+(kadin?1.7:2.4)+kasR}Z" fill="${cokYasli?'#a8a094':karis(sac,'#000',.15)}" opacity="${kadin?.85:.95}"/>`;}).join('');
 const gozler=[[50.3,0,-1],[69.7,1,1]].map(([x,i,d])=>gozCiz(x,EY,d,id,i,kadin,ruh,tenK,tenD)).join('');
 const burun=`<g fill="none" stroke-linecap="round"><path d="M${61.6} ${EY+1} Q${63.4} ${EY+8} ${63.2} ${EY+12}" stroke="${tenK}" stroke-width="1.8" opacity=".35"/><path d="M59.4 ${EY+1} Q58.8 ${EY+7} 59 ${EY+10.5}" stroke="#fff" stroke-width="1.1" opacity=".22"/>
  <path d="M56.2 ${EY+12.5} Q57 ${EY+15.2} 59.2 ${EY+14.4} M60.8 ${EY+14.4} Q63 ${EY+15.2} 63.8 ${EY+12.5}" stroke="${tenD}" stroke-width=".8" opacity=".7"/></g>
  <ellipse cx="60" cy="${EY+12.6}" rx="2.6" ry="1.9" fill="${tenA}" opacity=".45"/><ellipse cx="58" cy="${EY+14.6}" rx=".9" ry=".5" fill="#2a0e06" opacity=".55"/><ellipse cx="62" cy="${EY+14.6}" rx=".9" ry=".5" fill="#2a0e06" opacity=".55"/>`;
 const dud=kadin?'#b8485a':karis(tenK,'#8a2a2a',.35),dudA=kadin?'#d86a78':karis(ten,'#b04a4a',.3);const MY=EY+20.5+(kadin?-0.5:0);
 const agiz=ruh==='mutlu'?`<path d="M53.6 ${MY-.5} Q60 ${MY+3.2} 66.4 ${MY-.5} Q60 ${MY+6} 53.6 ${MY-.5}Z" fill="#5a1a14"/><path d="M55 ${MY+.2} Q60 ${MY+2.2} 65 ${MY+.2} L64.4 ${MY+1.2} Q60 ${MY+2.6} 55.6 ${MY+1.2}Z" fill="#f4efe6"/><path d="M54 ${MY-.4} Q60 ${MY+6.6} 66 ${MY-.4}" stroke="${dud}" stroke-width="1" fill="none"/><path d="M52.6 ${MY-1.2} q1 .2 1.2 .9 M67.4 ${MY-1.2} q-1 .2 -1.2 .9" stroke="${tenD}" stroke-width=".5" fill="none" opacity=".6"/>`
  :ruh==='kizgin'?`<path d="M54.5 ${MY+.8} Q60 ${MY-1} 65.5 ${MY+.8}" stroke="#4a1410" stroke-width="1.1" fill="none"/><path d="M55.5 ${MY+1.2} Q60 ${MY+2.6} 64.5 ${MY+1.2}" stroke="${dud}" stroke-width="1.3" fill="none" opacity=".8"/>`
  :`<path d="M54 ${MY} Q57 ${MY-1.6} 60 ${MY-.7} Q63 ${MY-1.6} 66 ${MY} Q60 ${MY+.6} 54 ${MY}Z" fill="${dud}"/><path d="M54.6 ${MY+.2} Q60 ${MY+4.2} 65.4 ${MY+.2} Q60 ${MY+1.2} 54.6 ${MY+.2}Z" fill="${dudA}"/><path d="M54 ${MY} Q60 ${MY+.9} 66 ${MY}" stroke="#4a1410" stroke-width=".6" fill="none"/><ellipse cx="60" cy="${MY+2.2}" rx="2" ry=".6" fill="#fff" opacity=".22"/>`;
 /* sakal */
 let sakal='';
 if(!kadin&&o.sakal!=='yok'){const STL={osm:['tam','tam','kisa','biyik'],saf:['tam','biyik','kisa','biyik'],kir:['biyik','kisa','tam','sivri'],ven:['kisa','sivri','temiz','kisa'],ita:['kisa','sivri','temiz','tam'],alm:['kisa','tam','sivri','kisa'],fra:['sivri','kisa','biyik','sivri'],mos:['uzun','uzun','tam','uzun'],leh:['palabiyik','palabiyik','kisa','palabiyik']}[kulA]||['tam'];
  const stil=o.sakal?o.sakal:tip==='delikanli'&&yasR<28?(r%3?'ince':'temiz'):yasli?'yasli':haydut?(r%2?'kisa':'tam'):kral&&kulA==='osm'?'tam':STL[(r>>>18)%STL.length];
  sakal=sakalCiz(stil,{MY,EY,L,R,sakR,sakK,sakA,r,kral,haydut,ten,id});}
 /* saç ve başlık */
 const bas=basCiz({id,tip,kul,kulA,kadin,kral,haydut,yasli,elb,sac,sakR,L,R,r,karis,pk,cokYasli});
 const konus=o.konusuyor?' konus':'';
 return `<svg viewBox="0 0 120 140" class="portre${kral?' heybet':''}">${defs}${s}${arka}<g class="nefes">${gov}${boyun}${kulak}${yuz}${kas}${gozler}${burun}<g class="agiz${konus}">${agiz}</g>${sakal}${bas}</g><rect width="120" height="140" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/></svg>`;}
function gozYol(x,y,d,kadin){const w=kadin?5.6:5.3,dy=kadin?-.6:-.3;return `M${x-d*w} ${y} Q${x-d*1.6} ${y-(kadin?3.9:3.5)} ${x+d*w} ${y+dy} Q${x+d*1.2} ${y+2.7} ${x-d*w} ${y}Z`;}
function gozCiz(x,y,d,id,i,kadin,ruh,tenK,tenD){const w=kadin?5.6:5.3,gy=ruh==='utangac'?1:ruh==='kizgin'?-.2:0,ka=ruh==='kizgin'?.9:ruh==='mutlu'?.5:0;
 return `<g class="goz"><path d="${gozYol(x,y,d,kadin)}" fill="#f2ece4"/><g clip-path="url(#${id}g${i})"><circle cx="${x+d*.3}" cy="${y-.2+gy}" r="2.55" fill="url(#${id}i)"/><circle cx="${x+d*.3}" cy="${y-.2+gy}" r="2.55" fill="none" stroke="#1a0a04" stroke-width=".35" opacity=".6"/><circle cx="${x+d*.3}" cy="${y-.2+gy}" r="1.15" fill="#080404"/><path d="${gozYol(x,y,d,kadin)}" fill="none" stroke="#3a1a0a" stroke-width="2.2" opacity=".18"/><rect x="${x-7}" y="${y-5+ka}" width="14" height="${3.2}" fill="${tenK}" opacity="${ka?.9:0}"/></g>
 <circle cx="${x+d*.3+.8}" cy="${y-1.1+gy}" r=".62" fill="#fff" opacity=".9"/>
 <path d="M${x-d*w} ${y} Q${x-d*1.6} ${y-(kadin?3.9:3.5)} ${x+d*w} ${y+(kadin?-.6:-.3)}" stroke="#1a0a04" stroke-width="${kadin?1.25:1}" fill="none" stroke-linecap="round"/>${kadin?`<path d="M${x+d*(w-.4)} ${y-.9} l${d*1.6} -1.1 M${x+d*(w-1.6)} ${y-1.8} l${d*1.2} -1.2" stroke="#1a0a04" stroke-width=".6" stroke-linecap="round"/>`:''}
 <path d="M${x-d*(w-1)} ${y-2.2} Q${x-d*1} ${y-5} ${x+d*(w-.6)} ${y-2}" stroke="${tenD}" stroke-width=".55" fill="none" opacity=".45"/>
 <path d="M${x-d*(w-.6)} ${y+.6} Q${x+d*1} ${y+3} ${x+d*(w-.8)} ${y+.6}" stroke="${tenK}" stroke-width=".55" fill="none" opacity=".5"/></g>`;}
function sakalCiz(stil,P){const {MY,EY,L,R,sakR,sakK,sakA,r,kral,haydut,ten}=P;
 const tel=(n,x0,x1,y0,y1,boy)=>{let s='';for(let i=0;i<n;i++){const t=((r>>>(i%28))%100)/100,u=((r>>>((i*5)%27))%100)/100;const x=x0+(x1-x0)*((i+t)/n),y=y0+(y1-y0)*u;const e=(x-60)/18;s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(e*1.2).toFixed(2)} ${(boy*.5).toFixed(1)} ${(e*0.6).toFixed(2)} ${boy.toFixed(1)}" stroke="${i%3?sakK:sakA}" stroke-width="${i%3?.5:.4}" fill="none" opacity="${i%3?.55:.5}"/>`;}return s;};
 const biyik=`<path d="M${51.5} ${MY-1.6} Q55 ${MY-4.6} 60 ${MY-2.8} Q65 ${MY-4.6} ${68.5} ${MY-1.6} Q66 ${MY-.6} 63.5 ${MY-1.4} Q60 ${MY-1.6} 56.5 ${MY-1.4} Q54 ${MY-.6} ${51.5} ${MY-1.6}Z" fill="${sakR}"/>${tel(8,52.5,67.5,MY-3.6,MY-2,1.4)}`;
 const kisaYol=`M${L+3} ${EY+6} Q${L+3.5} ${MY+9} 60 ${MY+13} Q${R-3.5} ${MY+9} ${R-3} ${EY+6} Q${R-4} ${MY+2} 65 ${MY+3} Q60 ${MY+4.2} 55 ${MY+3} Q${L+4} ${MY+2} ${L+3} ${EY+6}Z`;
 const tamYol=`M${L+1.5} ${EY+3} Q${L+1} ${MY+14} 60 ${MY+(kral?24:19)} Q${R-1} ${MY+14} ${R-1.5} ${EY+3} Q${R-2.5} ${MY+3} 65.5 ${MY+3.4} Q60 ${MY+5} 54.5 ${MY+3.4} Q${L+2.5} ${MY+3} ${L+1.5} ${EY+3}Z`;
 const uzunYol=`M${L+1} ${EY+2} Q${L-1} ${MY+22} 60 ${MY+36} Q${R+1} ${MY+22} ${R-1} ${EY+2} Q${R-2.5} ${MY+3} 65.5 ${MY+3.4} Q60 ${MY+5} 54.5 ${MY+3.4} Q${L+2.5} ${MY+3} ${L+1} ${EY+2}Z`;
 const govde=(d,n,y1)=>`<path d="${d}" fill="${sakK}" opacity=".45" transform="translate(.6 .9)"/><path d="${d}" fill="${sakR}"/><path d="${d}" fill="none" stroke="${sakR}" stroke-width="1.2" opacity=".5" stroke-dasharray=".6 .9"/>${tel(n,L+3,R-3,MY+2,y1,3.2)}`;
 return {ince:`<path d="M53 ${MY-1.8} Q60 ${MY-3.4} 67 ${MY-1.8}" stroke="${sakR}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M50 ${MY+3} Q60 ${MY+9} 70 ${MY+3}" stroke="${sakR}" stroke-width="5" fill="none" opacity=".08"/>`,
  temiz:`<path d="M${L+3} ${EY+8} Q60 ${MY+14} ${R-3} ${EY+8}" stroke="#3a2418" stroke-width="7" fill="none" opacity=".07"/>`,
  yasli:biyik,biyik:biyik+(haydut?`<path d="M${L+3} ${EY+8} Q60 ${MY+14} ${R-3} ${EY+8}" stroke="#2a1a10" stroke-width="7" fill="none" opacity=".14"/>`:''),
  kisa:govde(kisaYol,22,MY+11)+biyik,tam:govde(tamYol,30,MY+16)+biyik,uzun:govde(uzunYol,40,MY+32)+biyik,
  palabiyik:`<path d="M52 ${MY-1.6} Q56 ${MY-4.8} 60 ${MY-2.8} Q64 ${MY-4.8} 68 ${MY-1.6} Q74 ${MY+1} 76 ${MY+10} Q72 ${MY+5} 66.5 ${MY-.4} Q60 ${MY-1.2} 53.5 ${MY-.4} Q48 ${MY+5} 44 ${MY+10} Q46 ${MY+1} 52 ${MY-1.6}Z" fill="${sakR}"/>${tel(10,46,74,MY-3,MY+4,2)}`,
  sivri:biyik+`<path d="M55.5 ${MY+3} Q60 ${MY+2} 64.5 ${MY+3} Q63.5 ${MY+11} 60 ${MY+17} Q56.5 ${MY+11} 55.5 ${MY+3}Z" fill="${sakR}"/>${tel(7,56,64,MY+3,MY+11,3)}`}[stil]||'';}
function govdeCiz(o,P){const {id,tip,kul,kulA,kadin,kral,haydut,yasli,elb,karis,r}=P;
 const omuz=`M4 140 Q6 112 32 104 Q45 99.5 ${kadin?50:49} 99 L${kadin?70:71} 99 Q75 99.5 88 104 Q114 112 116 140Z`;
 let g=`<path d="${omuz}" fill="url(#${id}e)"/><path d="M30 108 Q36 124 34 140 M90 108 Q84 124 86 140" stroke="#000" stroke-width="2.2" fill="none" opacity=".16"/><path d="M14 122 Q22 112 34 108" stroke="#fff" stroke-width="1.4" fill="none" opacity=".12"/>`;
 const altin='#e2bc5a',altinK='#8a6418';
 if(kadin){const ic=pk2(['#f2e6c8','#e8d8f0','#d8e8e0'],r,9);
  g+=`<path d="M46 99 Q60 ${kul==='alm'?106:114} 74 99 L71 99 Q60 108 49 99Z" fill="${ic}"/><path d="M44 101 Q60 118 76 101" stroke="${altin}" stroke-width="1.4" fill="none"/><path d="M46.5 104 Q60 118 73.5 104" stroke="${altin}" stroke-width=".6" fill="none" stroke-dasharray="1.2 1.4"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const a=i/8;const x=47+a*26,y=104+Math.sin(a*Math.PI)*9;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i===4?1.6:1}" fill="${i===4?'#b3261e':'#f2dc96'}" stroke="${altinK}" stroke-width=".25"/>`;}).join('')}<path d="M20 124 Q30 116 40 120 M100 124 Q90 116 80 120" stroke="#000" stroke-width="1" fill="none" opacity=".18"/>`;
  return g;}
 if(haydut){g+=`<path d="M48 99 Q60 110 72 99 L70 99 Q60 105 50 99Z" fill="#d8ccb0"/><path d="M30 106 Q50 120 82 140 L92 140 Q62 116 38 104Z" fill="#5a3a20" stroke="#2a1808" stroke-width=".5"/>${[0,1,2,3,4].map(i=>`<circle cx="${42+i*9.4}" cy="${112.5+i*5.8}" r="1.1" fill="#b8a070" stroke="#3a2410" stroke-width=".3"/>`).join('')}<path d="M18 140 Q20 120 34 112 L40 140Z M102 140 Q100 120 86 112 L80 140Z" fill="#3a2a1a" opacity=".55"/>`;return g;}
 if(yasli){g+=`<path d="M47 99 Q60 108 73 99 L72 99 Q60 104 48 99Z" fill="#e8dfcc"/><path d="M38 116 Q60 112 82 116 L84 140 H36Z" fill="#e6dcc6"/><path d="M38 116 Q60 112 82 116" stroke="#a89a7a" stroke-width=".8" fill="none"/><path d="M44 118 V140 M76 118 V140" stroke="#000" stroke-width=".6" opacity=".12"/>`;return g;}
 const islam=['osm','saf','kir'].includes(kulA);
 if(islam){const ic=karis(elb,'#f2e6c8',.6);
  g+=`<path d="M48.5 99 L60 124 L71.5 99 Q60 106 48.5 99Z" fill="${ic}"/>${[0,1,2,3].map(i=>`<path d="M${50+i*.4} ${102+i*4.6} Q60 ${104+i*4.6} ${70-i*.4} ${102+i*4.6}" stroke="${karis(ic,'#000',.25)}" stroke-width=".4" fill="none" opacity=".6"/>`).join('')}
  <path d="M48.5 99 L60 124 L71.5 99" stroke="${karis(elb,'#000',.45)}" stroke-width="1.4" fill="none"/>${[0,1,2].map(i=>`<path d="M${55-i*1.6} ${110+i*6} H${65+i*1.6}" stroke="${altin}" stroke-width="1.2" stroke-linecap="round"/><circle cx="${55-i*1.6}" cy="${110+i*6}" r=".9" fill="${altin}"/><circle cx="${65+i*1.6}" cy="${110+i*6}" r=".9" fill="${altin}"/>`).join('')}`;
  if(tip==='lord'||kral){const kurk=kral?'#f4eee2':'#6a4628',kk=kral?'#cfc6b2':'#3e2614';
   g+=`<path d="M32 104 Q26 122 30 140 H44 Q42 122 48.5 100Z" fill="${kurk}"/><path d="M88 104 Q94 122 90 140 H76 Q78 122 71.5 100Z" fill="${kurk}"/>${Array.from({length:26},(_,i)=>{const sag=i%2,y=104+((i*7)%34),x=sag?(80+((i*13)%8)):(33+((i*11)%8));return `<path d="M${x} ${y} q${sag?-.8:.8} 1.4 ${sag?.4:-.4} 2.6" stroke="${kk}" stroke-width=".55" fill="none" opacity=".7"/>`;}).join('')}${kral?[0,1,2,3,4,5,6].map(i=>`<path d="M${36+(i%2)*4} ${110+i*4.2} q.4 1 0 1.6" stroke="#111" stroke-width="1.1" stroke-linecap="round"/><path d="M${84-(i%2)*4} ${110+i*4.2} q-.4 1 0 1.6" stroke="#111" stroke-width="1.1" stroke-linecap="round"/>`).join('')+`<path d="M8 140 Q10 120 30 112" stroke="${altin}" stroke-width="1" fill="none" stroke-dasharray="2 2" opacity=".6"/>`:''}`;}
  return g;}
 /* Avrupa ve Moskova */
 if(kul==='mos'){g+=`<path d="M48 99 Q60 103 72 99 L72 93 Q60 98 48 93Z" fill="${altin}" stroke="${altinK}" stroke-width=".4"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${50+i*4}" cy="${96.6}" r=".8" fill="#b3261e"/>`).join('')}<path d="M60 99 V140" stroke="${altin}" stroke-width="2.4"/>${[0,1,2,3,4].map(i=>`<path d="M56 ${106+i*7} H64" stroke="${altin}" stroke-width="1.1"/>`).join('')}`;
  if(tip==='lord'||kral)g+=`<path d="M30 104 Q24 124 28 140 H42 Q40 122 47 100Z M90 104 Q96 124 92 140 H78 Q80 122 73 100Z" fill="#5a3a20"/>`;return g;}
 const yaka=tip==='lord'||kral||tip==='tuccar';
 g+=`<path d="M49 99 Q60 108 71 99 L70.5 99 Q60 103 49.5 99Z" fill="#f2ece0"/><path d="M60 102 V140" stroke="${karis(elb,'#000',.5)}" stroke-width="1.2"/>${[0,1,2,3,4].map(i=>`<circle cx="61.6" cy="${108+i*6.4}" r="1" fill="${altin}" stroke="${altinK}" stroke-width=".25"/>`).join('')}`;
 if(yaka)g+=`<path d="M46 96 Q60 104 74 96 Q75 99.5 71 101.5 Q60 107 49 101.5 Q45 99.5 46 96Z" fill="#f8f4ec" stroke="#c8beaa" stroke-width=".4"/>${Array.from({length:13},(_,i)=>`<path d="M${47.5+i*2} ${97.5+Math.sin(i/12*Math.PI)*4} q.6 1.6 0 3" stroke="#c8beaa" stroke-width=".4" fill="none"/>`).join('')}`;
 if(tip==='lord'||kral)g+=`<path d="M38 106 Q60 132 82 106" stroke="${altin}" stroke-width="1.3" fill="none" stroke-dasharray="1.6 .9"/><circle cx="60" cy="${121}" r="3" fill="${altin}" stroke="${altinK}" stroke-width=".5"/><path d="M30 104 Q24 124 28 140 H42 Q40 122 47 100Z M90 104 Q96 124 92 140 H78 Q80 122 73 100Z" fill="${kral?'#f4eee2':'#4a2e1a'}" opacity=".95"/>`;
 return g;}
function pk2(a,r,k){return a[(r>>>k)%a.length];}
function basCiz(P){const {id,tip,kul,kulA,kadin,kral,haydut,yasli,elb,sac,sakR,L,R,r,karis,pk,cokYasli}=P;
 const altin='#e2bc5a',altinK='#8a6418';
 const sacUst=(renk)=>`<path d="M${L-1} 58 Q${L-2} 31 60 28.5 Q${R+2} 31 ${R+1} 58 Q${R-1.5} 44 ${R-7} 40 Q66 37 60 38.5 Q51 37 ${L+6} 41 Q${L+1.5} 45 ${L-1} 58Z" fill="${renk}"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${L+4+i*4.6} ${33.5+Math.abs(3-i)*.9} Q${L+5+i*4.4} ${37} ${L+3+i*4.8} ${41}" stroke="${karis(renk,'#000',.4)}" stroke-width=".45" fill="none" opacity=".55"/>`).join('')}<path d="M${L+8} 33 Q60 29.5 ${R-10} 32" stroke="#fff" stroke-width="1.2" fill="none" opacity=".15"/>`;
 const favori=(renk)=>`<path d="M${L} 52 Q${L-.4} 62 ${L+1} 67 L${L+2.4} 67 Q${L+1.4} 60 ${L+2.6} 52Z M${R} 52 Q${R+.4} 62 ${R-1} 67 L${R-2.4} 67 Q${R-1.4} 60 ${R-2.6} 52Z" fill="${renk}"/>`;
 const sarik=(rx,ry,cy,kavuk,ust)=>{const sw=`url(#${id}s)`;
  return `<ellipse cx="60" cy="${cy+ry*0.55}" rx="${rx}" ry="${ry*0.42}" fill="#1a0804" opacity=".25"/>${kavuk?`<path d="M${60-rx*0.42} ${cy-ry*0.4} Q${60-rx*0.46} ${cy-ry-ust} 60 ${cy-ry-ust-2} Q${60+rx*0.46} ${cy-ry-ust} ${60+rx*0.42} ${cy-ry*0.4}Z" fill="${kavuk}"/><path d="M${60-rx*0.2} ${cy-ry-ust+1} Q60 ${cy-ry-ust-1} ${60+rx*0.25} ${cy-ry-ust+2}" stroke="#fff" stroke-width="1" fill="none" opacity=".22"/>`:''}
  <ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}" fill="${sw}"/>${[0,1,2,3,4].map(i=>{const yy=cy-ry*0.7+i*ry*0.34,dx=rx*Math.sqrt(Math.max(.05,1-Math.pow((yy-cy)/ry,2)));return `<path d="M${(60-dx+1.5).toFixed(1)} ${(yy+(i%2?1:-1)).toFixed(1)} Q60 ${(yy+ry*0.32).toFixed(1)} ${(60+dx-1.5).toFixed(1)} ${(yy-(i%2?1.5:-.5)).toFixed(1)}" stroke="#b0a68e" stroke-width="${i%2?.9:.6}" fill="none" opacity=".75"/>`;}).join('')}
  <ellipse cx="${60-rx*0.35}" cy="${cy-ry*0.35}" rx="${rx*0.3}" ry="${ry*0.18}" fill="#fff" opacity=".4"/>`;};
 const sorguc=(x,y,h,renk,kalin)=>`<path d="M${x} ${y} Q${x+h*0.35} ${y-h*0.55} ${x+h*0.12} ${y-h}" stroke="${renk||'#f6f2ea'}" stroke-width="${kalin||2}" fill="none" stroke-linecap="round" class="sorguc"/><path d="M${x+.4} ${y-h*0.2} Q${x+h*0.3} ${y-h*0.55} ${x+h*0.14} ${y-h*0.9}" stroke="#fff" stroke-width=".5" fill="none" opacity=".6" class="sorguc"/>`;
 const mucevher=(x,y,rr,renk)=>`<circle cx="${x}" cy="${y}" r="${rr+1}" fill="${altin}" stroke="${altinK}" stroke-width=".5"/><circle cx="${x}" cy="${y}" r="${rr}" fill="${renk}"/><circle cx="${x-rr*0.35}" cy="${y-rr*0.35}" r="${rr*0.3}" fill="#fff" opacity=".7"/>`;
 const kurkBas=(y1,y2,renk1,renk2)=>`<path d="M${L-3} ${y2} Q${L-4} ${y1} 60 ${y1-2} Q${R+4} ${y1} ${R+3} ${y2} Q60 ${y2-5} ${L-3} ${y2}Z" fill="${renk1}"/>${Array.from({length:22},(_,i)=>{const x=L-2+i*(R-L+4)/21,yy=y2-3+((i*7)%5)-Math.sin(i/21*Math.PI)*4;return `<path d="M${x.toFixed(1)} ${yy.toFixed(1)} q.5 -1.6 1.2 -2.6" stroke="${i%2?renk2:karis(renk1,'#fff',.25)}" stroke-width=".7" fill="none" opacity=".75"/>`;}).join('')}`;
 /* kadınlar */
 if(kadin){
  if(tip==='dul')return `<path d="M${L-5} 68 Q${L-6} 32 60 29 Q${R+6} 32 ${R+5} 68 Q${R+7} 96 ${R+3} 112 L${R-1} 112 Q${R+1} 84 ${R-2} 60 Q${R-7} 42 60 42 Q${L+7} 42 ${L+2} 60 Q${L-1} 84 ${L+1} 112 L${L-3} 112 Q${L-7} 96 ${L-5} 68Z" fill="url(#${id}s)"/><path d="M${L+1} 50 Q60 38 ${R-1} 50" stroke="#b0a68e" stroke-width="1" fill="none"/><path d="M${L-2} 70 Q${L-3} 92 ${L} 108 M${R+2} 70 Q${R+3} 92 ${R} 108" stroke="#a89e86" stroke-width=".7" fill="none" opacity=".6"/>`;
  const sacOn=`<path d="M${L} 60 Q${L-1} 38 60 36 Q${R+1} 38 ${R} 60 Q${R-3} 46 66 44 Q61 48 56 44 Q${L+3} 46 ${L} 60Z" fill="url(#${id}h)"/><path d="M${L+4} 50 Q55 42 59 45 M${R-4} 50 Q65 42 61 45" stroke="${karis(sac,'#fff',.3)}" stroke-width=".6" fill="none" opacity=".5"/>`;
  if(kul==='ven')return sacOn+`<ellipse cx="60" cy="33" rx="13" ry="8.5" fill="url(#${id}h)"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${48.5+i*3.3}" cy="${39.5-Math.sin(i/7*Math.PI)*4.5}" r="1.1" fill="#fbf6ea" stroke="#b8ae9a" stroke-width=".2"/>`).join('')}${mucevher(60,36.5,1.4,'#2e6a8a')}`;
  if(kul==='alm')return `<path d="M${L-3} 66 Q${L-4} 30 60 28 Q${R+4} 30 ${R+3} 66 Q${R} 50 60 46 Q${L} 50 ${L-3} 66Z" fill="url(#${id}s)"/><path d="M${L-1} 66 Q${L-3} 84 ${L+4} 96 L${L+7} 94 Q${L+1} 82 ${L+2} 66Z M${R+1} 66 Q${R+3} 84 ${R-4} 96 L${R-7} 94 Q${R-1} 82 ${R-2} 66Z" fill="url(#${id}s)"/><path d="M${L+1} 48 Q60 40 ${R-1} 48" stroke="#b0a68e" stroke-width=".9" fill="none"/>`;
  if(kul==='mos')return sacOn+`<path d="M${L-1} 52 Q${L} 18 60 14 Q${R} 18 ${R+1} 52 Q60 42 ${L-1} 52Z" fill="url(#${id}e)"/><path d="M${L-1} 52 Q60 42 ${R+1} 52" stroke="${altin}" stroke-width="1.8" fill="none"/>${[0,1,2,3,4].map(i=>`<circle cx="${47+i*6.5}" cy="${28+Math.abs(2-i)*3.2}" r="1.8" fill="${altin}" stroke="${altinK}" stroke-width=".3"/>`).join('')}${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${45+i*3.75}" cy="${50.5-Math.sin(i/8*Math.PI)*3}" r="1" fill="#fbf6ea"/>`).join('')}`;
  if(kul==='saf')return `<path fill-rule="evenodd" d="M${L-4} 70 Q${L-5} 30 60 27 Q${R+5} 30 ${R+4} 70 Q${R+6} 100 ${R+1} 140 H${L-1} Q${L-6} 100 ${L-4} 70Z M${L+2} 62 Q${L+2} 40 60 38 Q${R-2} 40 ${R-2} 62 Q${R-2} 82 ${R-7} 90 Q${R-12} 98 60 99 Q${L+12} 98 ${L+7} 90 Q${L+2} 82 ${L+2} 62Z" fill="#2a1a22"/><path d="M${L-1} 62 Q${L} 42 60 40 Q${R} 42 ${R+1} 62 Q${R-4} 48 60 47 Q${L+4} 48 ${L-1} 62Z" fill="url(#${id}h)"/><path d="M${L+1} 46 Q60 38 ${R-1} 46" stroke="${altin}" stroke-width="1.1" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${47+i*4.3}" cy="${44.8-Math.sin(i/6*Math.PI)*3}" r=".9" fill="${altin}"/>`).join('')}`;
  /* Osmanlı / varsayılan: yemeni, hotoz ve altın dizisi */
  const ort=pk(['#7a1f3a','#2f5a7a','#5a2a7a','#2f6a4a'],15);
  return sacOn+`<path d="M${L+2} 40 Q60 22 ${R-2} 40 Q${R} 44 ${R-2} 46 Q60 38 ${L+2} 46 Q${L} 44 ${L+2} 40Z" fill="${ort}"/><path d="M${L+2} 45 Q60 37 ${R-2} 45" stroke="${altin}" stroke-width="1.4" fill="none"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const a=Math.PI*(0.12+i*0.095);return `<circle cx="${(60-18.5*Math.cos(a)).toFixed(1)}" cy="${(46-4.6*Math.sin(a)).toFixed(1)}" r="1.3" fill="${altin}" stroke="${altinK}" stroke-width=".3"/>`;}).join('')}${mucevher(60,33,1.6,'#b3261e')}<path d="M${R-3} 42 Q${R+12} 68 ${R+8} 112 Q${R+4} 80 ${R-5} 48Z" fill="#fbf6ea" opacity=".22"/>${(r>>>22)%3===1?[L-1,R+1].map(x=>`<path d="M${x} 66 Q${x+(x<60?-3:3)} 92 ${x} 122" fill="none" stroke="${sac}" stroke-width="5.2" stroke-linecap="round"/>${[0,1,2,3,4,5].map(i=>`<path d="M${x-2.4} ${74+i*7.6} q2.4 2.4 4.8 0" fill="none" stroke="#000" stroke-width=".5" opacity=".35"/>`).join('')}<circle cx="${x}" cy="124" r="1.9" fill="#b3261e"/>`).join(''):''}`;}
 /* erkekler */
 const sc=cokYasli?'#cfc8bc':sakR;
 if(yasli)return favori(sc)+`<path d="M${L} 54 Q${L} 34 60 33 Q${R} 34 ${R} 54 Q${R-2} 46 60 45 Q${L+2} 46 ${L} 54Z" fill="url(#${id}k)"/><path d="M${L} 54 Q60 47 ${R} 54" stroke="#3a2410" stroke-width="1.6" fill="none"/><path d="M${L+6} 38 Q60 34 ${R-8} 38" stroke="#fff" stroke-width=".9" fill="none" opacity=".18"/>`;
 if(haydut){const bez=pk(['#6a1a14','#3a2a1a','#2a3a4a','#5a4a2a'],14);
  return favori(sc)+`<path d="M${L-1.5} 56 Q${L-2} 30 60 28 Q${R+2} 30 ${R+1.5} 56 Q${R-3} 47 60 46 Q${L+3} 47 ${L-1.5} 56Z" fill="${bez}"/>${[0,1,2].map(i=>`<path d="M${L+1} ${50-i*5} Q60 ${44-i*5.5} ${R-1} ${50-i*5}" stroke="${karis(bez,'#000',.4)}" stroke-width=".8" fill="none" opacity=".6"/>`).join('')}<path d="M${R} 48 Q${R+6} 52 ${R+9} 64 Q${R+5} 58 ${R+1} 56Z M${R} 50 Q${R+3} 58 ${R+4} 70 Q${R+1} 62 ${R-1} 56Z" fill="${bez}"/><path d="M${L+4} 36 Q60 31 ${R-6} 35" stroke="#fff" stroke-width=".9" fill="none" opacity=".15"/>`;}
 if(tip==='delikanli'&&!['saf','kir','mos','leh'].includes(kulA)&&kulA!=='osm')return sacUst(`url(#${id}h)`)+favori(sc)+`<path d="M${L+2} 40 Q60 26 ${R-2} 40 Q60 34 ${L+2} 40Z" fill="${karis(elb,'#000',.3)}"/>`;
 if(kulA==='leh')return favori(sc)+kurkBas(40,54,'#5a3a20','#2a1808')+`<path d="M${L+1} 44 Q${L+2} 24 60 22 Q${R-2} 24 ${R-1} 44Z" fill="${tip==='lord'||kral?'#8a1f2a':'#2a4a3a'}"/>${kurkBas(42,54,'#6a4628','#2a1808')}${mucevher(R-6,47,1.8,'#b3261e')}${sorguc(R-6,45,30,'#f6f2ea',2.4)}`;
 if(kulA==='fra')return favori(sc)+`<ellipse cx="60" cy="43" rx="${R-L+6}" ry="6.5" fill="#141414" transform="rotate(-6 60 43)"/><path d="M${L+2} 45 Q58 28 ${R-2} 42Z" fill="#1c1c1c"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${L+6+i*5.4}" cy="${42.6-Math.sin(i/5*Math.PI)*2.6}" r=".9" fill="${altin}"/>`).join('')}${sorguc(R-6,40,22,'#f4f1ea',2)}${kral?`<path d="M${L+4} 36 Q${L+6} 26 ${L+9} 31 Q${L+13} 22 60 28 Q${R-13} 22 ${R-9} 31 Q${R-6} 26 ${R-4} 36Z" fill="${altin}" stroke="${altinK}" stroke-width=".6"/>${mucevher(60,30,1.4,'#b3261e')}`:''}`;
 if(kul==='ven')return favori(sc)+sacUst(`url(#${id}h)`)+`<path d="M${L} 47 Q${L-1} 30 60 29 Q${R+1} 30 ${R} 47 Q60 41 ${L} 47Z" fill="${tip==='lord'||kral?'#8a1f2a':'#2a2a3a'}"/><path d="M${L} 47 Q60 41 ${R} 47" stroke="${tip==='lord'||kral?altin:'#4a4a5a'}" stroke-width="1.4" fill="none"/>${kral?`<path d="M60 29 Q${R+4} 22 ${R+6} 34 Q${R} 30 60 32Z" fill="#8a1f2a" stroke="${altin}" stroke-width=".8"/>`:''}`;
 if(kul==='alm')return favori(sc)+sacUst(`url(#${id}h)`)+`<ellipse cx="58" cy="41" rx="${R-L+5}" ry="7" fill="#161616" transform="rotate(-9 58 41)"/><path d="M${L+2} 44 Q56 31 ${R-4} 39Z" fill="#202020"/><path d="M${R-6} 38 Q${R+10} 26 ${R+16} 12 Q${R+8} 30 ${R-2} 41Z" fill="#f6f2ea" class="sorguc"/><path d="M${R-4} 37 Q${R+8} 28 ${R+14} 15" stroke="#c8beaa" stroke-width=".4" fill="none" class="sorguc"/>${kral?`<path d="M${L+5} 36 Q${L+7} 25 ${L+10} 30 Q${L+14} 21 60 27 Q${R-14} 21 ${R-10} 30 Q${R-7} 25 ${R-5} 36Z" fill="${altin}" stroke="${altinK}" stroke-width=".6"/>`:''}`;
 if(kul==='mos')return favori(sc)+`<path d="M${L} 50 Q${L-2} 16 60 13 Q${R+2} 16 ${R} 50Z" fill="${tip==='lord'||kral?'#6a2e1e':'#6a5236'}"/><path d="M${L+4} 46 Q${L+3} 20 56 16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".14"/><path d="M${R-3} 48 Q${R-1} 22 64 15" stroke="#000" stroke-width="4" fill="none" opacity=".22"/>${Array.from({length:18},(_,i)=>{const x=L+2+(i%6)*(R-L-4)/5,y=20+Math.floor(i/6)*9;return `<path d="M${x.toFixed(1)} ${y} q.6 2 0 3.6" stroke="#2a1408" stroke-width=".6" fill="none" opacity=".45"/>`;}).join('')}${kurkBas(44,54,'#7a5a3a','#3a2410')}${kral?`${mucevher(60,20,2,'#b3261e')}<path d="M60 12 V5 M57 8 H63" stroke="${altin}" stroke-width="1.4"/>`:tip==='lord'?mucevher(60,26,1.5,'#2e6a8a'):''}`;
 if(kul==='kir')return favori(sc)+`<path d="M${L+1} 50 Q${L+2} 26 60 24 Q${R-2} 26 ${R-1} 50Z" fill="${tip==='lord'||kral?'#2a5a6a':'#6a2a2a'}"/>${kurkBas(44,54,'#e6dcc8','#8a7a5a')}${mucevher(60,27,1.4,altin)}${kral?sorguc(60,26,18,'#f6f2ea',2.2):''}`;
 if(kul==='saf')return favori(sc)+sarik(kral?27:23,kral?13:10.5,45,null,0)+`<path d="M52 44 Q52 26 56 11 Q60 7 64 11 Q68 26 68 44Z" fill="#b3261e"/>${[0,1,2,3,4].map(i=>`<path d="M${53.5+i*3.2} 42 Q${55.5+i*2.2} 24 ${57.6+i*1.2} 12" stroke="#6a0e0e" stroke-width=".7" fill="none"/>`).join('')}<path d="M57 13 Q58 26 57 40" stroke="#fff" stroke-width="1" fill="none" opacity=".25"/>${kral?mucevher(60,40,2.2,'#2e7a8a')+sorguc(60,12,14,'#f6f2ea',2.4):''}`;
 /* Osmanlı sarığı */
 const S2=kral?{rx:30,ry:18,cy:37}:tip==='tuccar'?{rx:21,ry:12,cy:43}:tip==='lord'?{rx:25,ry:14.5,cy:41}:{rx:22,ry:12.5,cy:43};
 const kavuk=kral?'#b3261e':tip==='tuccar'?pk(['#2f6a4a','#7a1f1f','#f6f2ea'],14):tip==='delikanli'?'#9a2a1e':'#8a1f1f';
 return favori(sc)+sarik(S2.rx,S2.ry,S2.cy,kavuk,kral?8:5)+(tip!=='tuccar'&&tip!=='delikanli'?mucevher(60,S2.cy+3,kral?3.4:2.2,kral?'#b3261e':'#2e7a8a')+sorguc(60,S2.cy,kral?42:30,'#f6f2ea',kral?3.2:2)+(kral?sorguc(58.5,S2.cy,36,'#f6f2ea',2.6).replace(/ q/g,' q')+`<path d="M60 ${S2.cy} Q63 ${S2.cy-26} 57 ${S2.cy-44}" stroke="#1a1a1a" stroke-width="2.4" fill="none" class="sorguc"/>`:''):'');}

/* ================= ADIM 38: RESSAM DOKUSU — sahnelere ve şehir panoramasına fırça kenarı, ışık ve tuval dokusu ================= */
function boyaDefs(p,w,h,o){o=o||{};const sc=o.sc!=null?o.sc:2.4;
 return `<filter id="${p}b" x="-1%" y="-1%" width="102%" height="102%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${o.fq||0.045}" numOctaves="2" seed="${o.seed||7}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${sc}" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="${p}d" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${o.gq||1.6}" numOctaves="1" seed="3" result="t"/><feDiffuseLighting in="t" surfaceScale=".9" lighting-color="#fff6e6" result="l"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting><feColorMatrix in="l" type="matrix" values="0 0 0 0 .22  0 0 0 0 .14  0 0 0 0 .06  -1.1 0 0 0 1" /></filter>
 <radialGradient id="${p}v" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0a0502" stop-opacity="${o.vin||.55}"/></radialGradient>
 <linearGradient id="${p}i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c8" stop-opacity="${o.isik||.16}"/><stop offset=".55" stop-color="#fff0c8" stop-opacity="0"/><stop offset="1" stop-color="#2a1000" stop-opacity=".18"/></linearGradient>`;}
function boyaUst(p,w,h,o){o=o||{};return `<rect width="${w}" height="${h}" fill="url(#${p}i)" pointer-events="none"/><rect width="${w}" height="${h}" filter="url(#${p}d)" opacity="${o.doku||.22}" pointer-events="none"/><rect width="${w}" height="${h}" fill="url(#${p}v)" pointer-events="none"/>`;}

/* şehir panoraması: bulutlar ve katmanlı uzak dağlar */
function sirt(y0,gen,tepe,n,h,yumus){/* yumuşak sırt çizgisi: tepe noktaları eğrilerle bağlanır */let p=[];for(let i=0;i<=n;i++){const x=i*gen/n,u=((h>>>((i*5)%27))%100)/100,v=((h>>>((i*3+7)%27))%100)/100;p.push([x,y0-tepe*(0.35+0.65*u)*(i%2?1:0.55+0.45*v)]);}
 let d=`M-4 ${y0+40} L-4 ${p[0][1].toFixed(1)}`;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=` Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;}d+=` L${gen+4} ${p[p.length-1][1].toFixed(1)} L${gen+4} ${y0+40}Z`;return {d,p};}
function bulutlar(c,vk,gece){const h=hsh('bulut'+c+Math.floor(S.gun/3));if(gece)return '';const renk=vk==='aksam'?['#ffd8b0','#c88a7a']:['#ffffff','#c8d4e0'];
 let s=`<defs><radialGradient id="svbl" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="${renk[0]}" stop-opacity=".95"/><stop offset=".7" stop-color="${renk[0]}" stop-opacity=".55"/><stop offset="1" stop-color="${renk[1]}" stop-opacity="0"/></radialGradient></defs>`;
 for(let i=0;i<4;i++){const x=(h>>>(i*5))%340+10,y=14+((h>>>(i*3+2))%40),w=28+((h>>>(i*4))%30);s+=`<g class="bulut" style="animation-delay:-${i*7}s" opacity="${.55+((h>>>i)%30)/100}">${[0,1,2,3,4].map(j=>`<ellipse cx="${(x+(j-2)*w*0.22).toFixed(1)}" cy="${(y-(j%2)*3-(j===2?4:0)).toFixed(1)}" rx="${(w*(j===2?0.32:0.24)).toFixed(1)}" ry="${(w*(j===2?0.17:0.12)).toFixed(1)}" fill="url(#svbl)"/>`).join('')}</g>`;}return s;}
function uzakManzara(c,tip,gece,kis,mv){const h=hsh('manz'+c),dagli=['dag','tepe','kale'].includes(tip);
 const k1=gece?'#262440':'#8a9cb8',k2=gece?'#1e1c34':'#6e8298',k3=gece?'#181628':(mv==='sonbahar'?'#8a7a52':mv==='yaz'?'#8a8a5a':'#6a8a5a');
 let s=`<defs><linearGradient id="svm1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k1}"/><stop offset="1" stop-color="${k1}" stop-opacity=".2"/></linearGradient><linearGradient id="svm2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k2}"/><stop offset="1" stop-color="${k2}" stop-opacity=".6"/></linearGradient><linearGradient id="svm3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k3}"/><stop offset="1" stop-color="${karisR(k3,'#000',.35)}"/></linearGradient><linearGradient id="svkr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef6" stop-opacity="0"/></linearGradient></defs>`;
 if(dagli){const A=sirt(96,360,44,9,h,1),B=sirt(106,360,26,12,h>>>3,1);
  s+=`<path d="${A.d}" fill="url(#svm1)" opacity=".85"/>`;
  if(kis||tip==='dag')s+=A.p.filter((q,i)=>i%2&&q[1]<70).map(q=>`<path d="M${(q[0]-11).toFixed(1)} ${(q[1]+9).toFixed(1)} Q${(q[0]-4).toFixed(1)} ${(q[1]-1).toFixed(1)} ${q[0].toFixed(1)} ${(q[1]+.5).toFixed(1)} Q${(q[0]+5).toFixed(1)} ${(q[1]-1).toFixed(1)} ${(q[0]+12).toFixed(1)} ${(q[1]+10).toFixed(1)} Q${q[0].toFixed(1)} ${(q[1]+6).toFixed(1)} ${(q[0]-11).toFixed(1)} ${(q[1]+9).toFixed(1)}Z" fill="url(#svkr)" opacity=".9"/>`).join('');
  s+=`<path d="${B.d}" fill="url(#svm2)" opacity=".9"/>`;}
 else{const B=sirt(104,360,10,8,h,1);s+=`<path d="${B.d}" fill="url(#svm1)" opacity=".7"/>`;}
 const C=sirt(118,360,8,10,h>>>5,1);s+=`<path d="${C.d}" fill="url(#svm3)" opacity=".9"/>`;
 /* uzak ağaçlar: yuvarlak tepeler */
 for(let i=0;i<14;i++){const x=((h>>>(i%27))%340)+8,y=116+((h>>>((i*3)%27))%6);if(x>140&&x<220)continue;s+=`<ellipse cx="${x}" cy="${y}" rx="${3+(i%3)}" ry="${2.4+(i%2)}" fill="${karisR(k3,'#000',.3)}" opacity=".75"/>`;}
 return s;}
function karisR(h,c,t){const a=parseInt(h.slice(1),16),b=parseInt(c.length===4?'#000000'.slice(1):c.slice(1),16);const m=(x,y)=>Math.round(x+(y-x)*t);return '#'+[16,8,0].map(sh=>m((a>>sh)&255,(b>>sh)&255).toString(16).padStart(2,'0')).join('');}

/* şehir evleri: gölgeli duvar, kiremit sıraları, saçak gölgesi, çerçeveli pencere */
function sehirEvDefs(){return `<linearGradient id="svdv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1404" stop-opacity=".28"/></linearGradient>
 <linearGradient id="svct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
 <linearGradient id="svzm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
 <radialGradient id="svpn"><stop offset="0" stop-color="#ffd890" stop-opacity=".9"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient>`;}
function evCiz(x,y,w,h,kul,o){o=o||{};const kis=o.kis,gece=o.gece;let s='';const f=n=>(+n).toFixed(1);
 const K={osm:{d:'#efe6d2',c:'#b5502e',t:'osm'},saf:{d:'#dcc49c',c:null,t:'saf'},kir:{d:'#e8dcc0',c:'#7a5230',t:'osm'},ven:{d:'#e8a878',c:'#c05a36',t:'ven'},ita:{d:'#e8c48a',c:'#c05a36',t:'ven'},alm:{d:'#efe3c4',c:'#5a4038',t:'alm'},fra:{d:'#e6dccb',c:'#46506a',t:'alm'},leh:{d:'#efe3c4',c:'#8a4430',t:'alm'},mos:{d:'#b88a5a',c:'#3f6a4a',t:'mos'}}[kul]||{d:'#efe6d2',c:'#b5502e',t:'osm'};
 const duvar=o.renk||K.d,cat=K.c,catK=cat?karisR(cat,'#000',.35):null;
 /* duvar */
 s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${duvar}"/>`;
 if(K.t==='mos')s+=Array.from({length:Math.ceil(h/3.2)},(_,i)=>`<rect x="${f(x)}" y="${f(y+i*3.2)}" width="${f(w)}" height="2.9" rx="1.4" fill="${i%2?'#a87a4a':'#b88a5a'}" stroke="#5a3a1a" stroke-width=".3"/>`).join('');
 if(K.t==='alm')s+=`<path d="M${f(x)} ${f(y+h*0.45)} H${f(x+w)} M${f(x+w*0.33)} ${f(y)} V${f(y+h)} M${f(x+w*0.66)} ${f(y)} V${f(y+h)} M${f(x)} ${f(y)} L${f(x+w*0.33)} ${f(y+h*0.45)} M${f(x+w)} ${f(y)} L${f(x+w*0.66)} ${f(y+h*0.45)}" stroke="#5a3418" stroke-width="1.1"/>`;
 s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#svdv)"/><rect x="${f(x)}" y="${f(y+h-2.2)}" width="${f(w)}" height="2.2" fill="#6a5a44" opacity=".45"/>`;
 /* pencereler */
 const pn=Math.max(1,Math.floor(w/11));for(let i=0;i<pn;i++){const wx=x+(i+0.5)*w/pn-2.2,wy=y+h*0.26,wh=h*0.24;
  const ic=gece?'#ffcf6a':'#2a1d14';
  if(K.t==='ven'||K.t==='saf')s+=`<path d="M${f(wx-.5)} ${f(wy+wh+.6)} V${f(wy+1.5)} a2.7 2.7 0 0 1 5.4 0 V${f(wy+wh+.6)}Z" fill="#f6eedc" opacity=".8"/><path d="M${f(wx)} ${f(wy+wh)} V${f(wy+2)} a2.2 2.2 0 0 1 4.4 0 V${f(wy+wh)}Z" fill="${ic}"/>`;
  else s+=`<rect x="${f(wx-.6)}" y="${f(wy-.6)}" width="5.6" height="${f(wh+1.2)}" fill="#5a3a1e"/><rect x="${f(wx)}" y="${f(wy)}" width="4.4" height="${f(wh)}" fill="${ic}"/><path d="M${f(wx+2.2)} ${f(wy)} V${f(wy+wh)}" stroke="#5a3a1e" stroke-width=".4"/>${K.t==='osm'?`<rect x="${f(wx-1.4)}" y="${f(wy-.6)}" width="1" height="${f(wh+1.2)}" fill="#6a3e1e"/><rect x="${f(wx+5)}" y="${f(wy-.6)}" width="1" height="${f(wh+1.2)}" fill="#6a3e1e"/>`:''}`;
  if(gece)s+=`<circle cx="${f(wx+2.2)}" cy="${f(wy+wh/2)}" r="5" fill="url(#svpn)" opacity=".7"/>`;}
 /* çatı */
 const kar=kis?'#f4f6fa':null;
 if(K.t==='alm'){const t=y-h*0.78;s+=`<path d="M${f(x-2.5)} ${f(y+.5)} Q${f(x+w*0.2)} ${f(y-h*0.3)} ${f(x+w/2)} ${f(t)} Q${f(x+w*0.8)} ${f(y-h*0.3)} ${f(x+w+2.5)} ${f(y+.5)}Z" fill="${cat}"/><path d="M${f(x+w/2)} ${f(t)} Q${f(x+w*0.8)} ${f(y-h*0.3)} ${f(x+w+2.5)} ${f(y+.5)} L${f(x+w/2)} ${f(y+.5)}Z" fill="#000" opacity=".22"/>${[1,2,3].map(i=>{const yy=t+(y-t)*i/4,dx=(w/2+2.5)*i/4;return `<path d="M${f(x+w/2-dx)} ${f(yy)} H${f(x+w/2+dx)}" stroke="${catK}" stroke-width=".5" opacity=".7"/>`;}).join('')}${kar?`<path d="M${f(x-2.5)} ${f(y+.5)} Q${f(x+w*0.2)} ${f(y-h*0.3)} ${f(x+w/2)} ${f(t)} L${f(x+w/2+1)} ${f(t+3)} Q${f(x+w*0.25)} ${f(y-h*0.15)} ${f(x+1)} ${f(y+.5)}Z" fill="${kar}"/>`:''}`;}
 else if(K.t==='mos'){const t=y-h*0.85;s+=`<path d="M${f(x-3)} ${f(y+.5)} Q${f(x+w*0.3)} ${f(y-h*0.2)} ${f(x+w/2)} ${f(t)} Q${f(x+w*0.7)} ${f(y-h*0.2)} ${f(x+w+3)} ${f(y+.5)}Z" fill="${cat}"/><path d="M${f(x+w/2)} ${f(t)} Q${f(x+w*0.7)} ${f(y-h*0.2)} ${f(x+w+3)} ${f(y+.5)} L${f(x+w/2)} ${f(y+.5)}Z" fill="#000" opacity=".25"/><path d="M${f(x+w/2-3)} ${f(y-h*0.35)} q3 -4 6 0" fill="none" stroke="#e8c25a" stroke-width=".8"/>${kar?`<path d="M${f(x-3)} ${f(y+.5)} Q${f(x+w*0.3)} ${f(y-h*0.2)} ${f(x+w/2)} ${f(t)} L${f(x+w/2+1)} ${f(t+3)} Q${f(x+w*0.3)} ${f(y-h*0.08)} ${f(x+1)} ${f(y+.5)}Z" fill="${kar}"/>`:''}`;}
 else if(K.t==='saf'){s+=`<rect x="${f(x-1)}" y="${f(y-3)}" width="${f(w+2)}" height="3.2" rx=".6" fill="#b89a72"/><rect x="${f(x-1)}" y="${f(y-3)}" width="${f(w+2)}" height="1" fill="#fff" opacity=".25"/><path d="M${f(x)} ${f(y+3)} H${f(x+w)}" stroke="#2f8ab0" stroke-width="1.6"/><path d="M${f(x)} ${f(y+3)} H${f(x+w)}" stroke="#e8c25a" stroke-width=".4" stroke-dasharray="1.2 1.2"/>${kar?`<rect x="${f(x-1)}" y="${f(y-4)}" width="${f(w+2)}" height="2" rx="1" fill="${kar}"/>`:''}`;}
 else{const ven=K.t==='ven',t=y-h*(ven?0.3:0.36),o2=ven?2:3.5;
  s+=`<path d="M${f(x-o2)} ${f(y+.8)} Q${f(x+w*0.1)} ${f(y-1)} ${f(x+w*0.22)} ${f(t+1.2)} L${f(x+w*0.78)} ${f(t+1.2)} Q${f(x+w*0.9)} ${f(y-1)} ${f(x+w+o2)} ${f(y+.8)}Z" fill="${cat}"/>${[0.3,0.55,0.8].map(q=>`<path d="M${f(x-o2+ (w*0.22+o2)*(1-q))} ${f(t+1.2+(y-t)*q)} H${f(x+w+o2-(w*0.22+o2)*(1-q))}" stroke="${catK}" stroke-width=".55" opacity=".75"/>`).join('')}<path d="M${f(x+w*0.78)} ${f(t+1.2)} Q${f(x+w*0.9)} ${f(y-1)} ${f(x+w+o2)} ${f(y+.8)} L${f(x+w*0.7)} ${f(y+.8)}Z" fill="#000" opacity=".2"/><path d="M${f(x-o2)} ${f(y+.8)} H${f(x+w+o2)}" stroke="#3a1a0a" stroke-width=".8"/><rect x="${f(x)}" y="${f(y+.8)}" width="${f(w)}" height="2" fill="#000" opacity=".22"/>${kar?`<path d="M${f(x-o2)} ${f(y+.8)} Q${f(x+w*0.1)} ${f(y-1)} ${f(x+w*0.22)} ${f(t+1.2)} L${f(x+w*0.78)} ${f(t+1.2)} Q${f(x+w*0.9)} ${f(y-1)} ${f(x+w+o2)} ${f(y+.8)} L${f(x+w+o2-1)} ${f(y-.5)} Q${f(x+w*0.5)} ${f(t+4)} ${f(x-o2+1)} ${f(y-.5)}Z" fill="${kar}" opacity=".95"/>`:''}`;
  if(ven&&w>14)s+=`<path d="M${f(x+w*0.75)} ${f(t+1)} v-5 h2.4 v5" fill="#a8502e"/><path d="M${f(x+w*0.75-1)} ${f(t-4.6)} h4.4 l-.8 -1.6 h-2.8Z" fill="#7a3a22"/>`;
  if(kul==='osm'&&w>22)s+=`<rect x="${f(x+w*0.55+.8)}" y="${f(y+h*0.15+1)}" width="${f(w*0.35)}" height="${f(h*0.32)}" fill="#000" opacity=".25"/><rect x="${f(x+w*0.55)}" y="${f(y+h*0.15)}" width="${f(w*0.35)}" height="${f(h*0.32)}" fill="#9a6432"/><rect x="${f(x+w*0.55)}" y="${f(y+h*0.15)}" width="${f(w*0.35)}" height="${f(h*0.32)}" fill="url(#svdv)"/>${[0.25,0.5,0.75].map(q=>`<rect x="${f(x+w*0.55+w*0.35*q-1.2)}" y="${f(y+h*0.2)}" width="2.4" height="${f(h*0.18)}" fill="${gece?'#ffcf6a':'#3a2414'}"/>`).join('')}`;}
 if(o.kapi!==false)s+=`<path d="M${f(x+w/2-4.2)} ${f(y+h)} V${f(y+h*0.66)} a4.2 4.2 0 0 1 8.4 0 V${f(y+h)}Z" fill="#d8ccb0" opacity=".6"/><path d="M${f(x+w/2-3.4)} ${f(y+h)} V${f(y+h*0.68)} a3.4 3.4 0 0 1 6.8 0 V${f(y+h)}Z" fill="#4a2c16"/><path d="M${f(x+w/2)} ${f(y+h*0.62)} V${f(y+h)}" stroke="#2a1608" stroke-width=".4"/>`;
 return s;}
function pazarCiz(o){const [x,w]=SV_BINA.pazar,y=170;const R=['#b3261e','#2f6a4a','#d4a84b','#2a5aa8'];let s='';
 for(let i=0;i<3;i++){const sx=x+4+i*23,r=R[i];
  s+=`<path d="M${sx} ${y} V${y+22} M${sx+21} ${y} V${y+22}" stroke="#4a3018" stroke-width="1"/><rect x="${sx+2}" y="${y+3}" width="17" height="10" rx="1" fill="#8a6a3a"/><rect x="${sx+2}" y="${y+3}" width="17" height="10" fill="url(#svdv)"/>
  ${[['#d8b84a','#7a3a6a','#6a7a3a'][i],['#c8a040','#e0603a','#b8a878'][i],'#a8714a'].map((c,j)=>`<ellipse cx="${sx+6+j*5}" cy="${y+3}" rx="2.4" ry="1.7" fill="${c}"/><ellipse cx="${sx+5.4+j*5}" cy="${y+2.4}" rx=".9" ry=".5" fill="#fff" opacity=".35"/>`).join('')}
  <path d="M${sx-1.5} ${y+1} Q${sx+10.5} ${y-11} ${sx+22.5} ${y+1}Z" fill="${r}"/>${[0,1].map(j=>`<path d="M${sx+4+j*9} ${y-4.5+Math.abs(.5-j)*2} Q${sx+6+j*9} ${y-1} ${sx+6+j*9} ${y+1}" stroke="#f5efe2" stroke-width="2.2" fill="none" opacity=".75"/>`).join('')}<path d="M${sx+10.5} ${y-5} Q${sx+17} ${y-3} ${sx+22.5} ${y+1} L${sx+10.5} ${y+1}Z" fill="#000" opacity=".18"/>${[0,1,2,3].map(j=>`<path d="M${sx-1.5+j*6} ${y+1} q3 3.2 6 0" fill="${r}"/>`).join('')}`;}
 return s;}

/* ================= ADIM 39: AÇIK HAVA SAHNELERİ YENİDEN — köy, kapı, savaş, liman, oba ================= */
const SH={
 f:n=>(+n).toFixed(1),
 gok:(id,renk,gx,gy,gr,gc)=>`<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">${renk.map((c,i)=>`<stop offset="${(i/(renk.length-1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="${id}s"><stop offset="0" stop-color="${gc||'#fff6d8'}"/><stop offset=".18" stop-color="${gc||'#fff6d8'}" stop-opacity=".9"/><stop offset=".45" stop-color="${gc||'#ffe2a0'}" stop-opacity=".35"/><stop offset="1" stop-color="${gc||'#ffe2a0'}" stop-opacity="0"/></radialGradient>`,
 gokCiz:(id,gx,gy,gr)=>`<rect width="320" height="140" fill="url(#${id}g)"/><circle cx="${gx}" cy="${gy}" r="${gr}" fill="url(#${id}s)"/>`,
 bulut:(x,y,w,renk,op)=>{const e=(dx,dy,rx,ry)=>`<ellipse cx="${SH.f(x+dx*w)}" cy="${SH.f(y+dy*w)}" rx="${SH.f(rx*w)}" ry="${SH.f(ry*w)}"/>`;return `<g fill="${renk||'#fff'}" opacity="${op||.75}">${e(-.32,.02,.26,.1)}${e(-.08,-.06,.24,.15)}${e(.18,-.02,.22,.12)}${e(.38,.03,.18,.08)}${e(0,.06,.5,.08)}</g><g fill="#7a6a8a" opacity="${(op||.75)*0.18}">${e(0,.1,.46,.05)}</g>`;},
 sirt:(y0,tepe,n,h,renk,op)=>{const S2=sirt(y0,320,tepe,n,h,1);return `<path d="${S2.d}" fill="${renk}" opacity="${op||1}"/>`;},
 agac:(x,y,s,a,b)=>{a=a||'#5a7a3a';b=b||'#2e4a22';const c=(dx,dy,r,f)=>`<circle cx="${SH.f(x+dx*s)}" cy="${SH.f(y+dy*s)}" r="${SH.f(r*s)}" fill="${f}"/>`;
  return `<ellipse cx="${SH.f(x+2*s)}" cy="${SH.f(y+1*s)}" rx="${SH.f(9*s)}" ry="${SH.f(2*s)}" fill="#1a1006" opacity=".3"/><path d="M${SH.f(x-1*s)} ${SH.f(y)} Q${SH.f(x-.6*s)} ${SH.f(y-8*s)} ${SH.f(x-2*s)} ${SH.f(y-13*s)} L${SH.f(x+1.6*s)} ${SH.f(y-13*s)} Q${SH.f(x+.8*s)} ${SH.f(y-7*s)} ${SH.f(x+1.4*s)} ${SH.f(y)}Z" fill="#4a3018"/>${c(-3.5,-14,6,b)}${c(4,-15,6.5,b)}${c(0,-20,7,b)}${c(-4.5,-16.5,5,a)}${c(1.5,-21.5,5.5,a)}${c(5,-17,4.4,a)}${c(-1.5,-19,3,karisR(a,'#fff8d0',.35))}`;},
 insan:(x,y,s,renk,bas)=>`<g transform="translate(${SH.f(x)} ${SH.f(y)}) scale(${s})"><ellipse cx="0" cy="0" rx="4" ry="1" fill="#000" opacity=".3"/><path d="M-3 0 Q-3.4 -8 -1.8 -11 Q0 -12.4 1.8 -11 Q3.4 -8 3 0Z" fill="${renk}"/><path d="M.6 -11 Q2.6 -8 2.4 0 L3 0 Q3.4 -8 1.8 -11Z" fill="#000" opacity=".25"/><circle cx="0" cy="-13.4" r="2" fill="#d8a880"/>${bas==='sarik'?'<ellipse cx="0" cy="-15" rx="2.6" ry="1.7" fill="#f2ece0"/>':bas==='sapka'?'<ellipse cx="0" cy="-15" rx="3.4" ry=".9" fill="#2a1a10"/><ellipse cx="0" cy="-15.6" rx="1.8" ry="1.2" fill="#2a1a10"/>':'<path d="M-2 -14.4 Q0 -16.6 2 -14.4Z" fill="#4a2a14"/>'}</g>`,
 cimen:(y0,y1,n,h,renk)=>Array.from({length:n},(_,i)=>{const x=(hsh(h+'c'+i)%320),y=y0+(hsh(h+'y'+i)%Math.max(1,(y1-y0)));return `<path d="M${x} ${y} q-.6 -2.6 -1.6 -3.6 M${x} ${y} q.4 -2.8 1.2 -4 M${x+.6} ${y} q.8 -2 2 -2.8" stroke="${renk}" stroke-width=".5" fill="none" opacity=".55"/>`;}).join(''),
 duman:(x,y,s)=>`<g class="duman d1" opacity=".55"><path d="M${x} ${y} q-3 -6 1 -10 q4 -4 0 -10 q-3 -5 2 -9" stroke="#e8e4dc" stroke-width="${2.6*s}" fill="none" stroke-linecap="round"/></g>`
};
const SAHNE2={
 koy:()=>{const h='koy';let s=`<defs>${SH.gok('k',['#7eaad4','#b8d0e2','#f2dcb2'],250,34,40)}<linearGradient id="ktr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa45a"/><stop offset="1" stop-color="#5a7a36"/></linearGradient><linearGradient id="kyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c08a"/><stop offset="1" stop-color="#b8945a"/></linearGradient><linearGradient id="kdv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8dcc0"/><stop offset=".7" stop-color="#d8c8a2"/><stop offset="1" stop-color="#a8946e"/></linearGradient><linearGradient id="kct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c06a3e"/><stop offset="1" stop-color="#8a3e22"/></linearGradient></defs>`;
  s+=SH.gokCiz('k',250,34,40)+SH.bulut(80,26,60,'#fff',.8)+SH.bulut(190,18,44,'#fff',.6);
  s+=SH.sirt(78,22,7,hsh('k1'),'#9aaebf',.9)+SH.sirt(86,14,9,hsh('k2'),'#7e9a7a',.95)+SH.sirt(96,8,8,hsh('k3'),'url(#ktr)');
  /* tarlalar */
  s+=`<path d="M0 98 Q80 92 150 100 L120 140 H0Z" fill="#c8b050" opacity=".85"/>${Array.from({length:9},(_,i)=>`<path d="M0 ${101+i*4.2} Q70 ${95+i*4.6} ${146-i*3} ${103+i*4.4}" stroke="#9a8434" stroke-width=".7" fill="none" opacity=".6"/>`).join('')}<path d="M190 100 Q260 94 320 98 V140 H220Z" fill="#7a9a44"/>${Array.from({length:8},(_,i)=>`<path d="M${200+i*2} ${103+i*4.6} Q270 ${98+i*4.8} 320 ${101+i*4.8}" stroke="#5a7a30" stroke-width=".7" fill="none" opacity=".55"/>`).join('')}`;
  /* yol */
  s+=`<path d="M150 140 Q166 118 158 106 Q152 98 162 92 L170 92 Q162 98 168 106 Q178 120 186 140Z" fill="url(#kyl)"/>`;
  /* evler */
  [[34,70,30,22],[78,74,26,18],[214,72,32,22],[256,77,24,17]].forEach(([x,y,w,hh],i)=>{const t=y-hh*0.55;
   s+=`<ellipse cx="${x+w/2+3}" cy="${y+hh+1}" rx="${w*0.7}" ry="3" fill="#2a1a08" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#kdv)"/>${Array.from({length:5},(_,j)=>`<path d="M${x} ${y+3+j*3.8} H${x+w}" stroke="#8a7a5a" stroke-width=".35" opacity=".4"/>`).join('')}
   <path d="M${x-3} ${y+1} Q${x+w*0.12} ${y-2} ${x+w*0.25} ${t} L${x+w*0.75} ${t} Q${x+w*0.88} ${y-2} ${x+w+3} ${y+1}Z" fill="url(#kct)"/>${[.35,.65].map(q=>`<path d="M${x-3+(w*0.25+3)*(1-q)} ${t+(y+1-t)*q} H${x+w+3-(w*0.25+3)*(1-q)}" stroke="#6a2a12" stroke-width=".5" opacity=".7"/>`).join('')}<path d="M${x+w*0.75} ${t} Q${x+w*0.88} ${y-2} ${x+w+3} ${y+1} L${x+w*0.6} ${y+1}Z" fill="#000" opacity=".2"/><rect x="${x}" y="${y+1}" width="${w}" height="1.6" fill="#000" opacity=".25"/>
   <path d="M${x+w*0.6} ${y+hh} V${y+hh*0.5} a3 3 0 0 1 6 0 V${y+hh}Z" fill="#4a2c16"/><rect x="${x+w*0.15}" y="${y+hh*0.3}" width="5" height="5" fill="#2a1a0c" stroke="#6a4424" stroke-width=".8"/>${i%2===0?SH.duman(x+w*0.3,t-2,.8):''}`;});
  s+=SH.agac(130,96,1.1)+SH.agac(298,100,1.4,'#6a8a3a','#34521e')+SH.agac(8,94,.9);
  /* çit ve kuyu */
  s+=`<path d="M0 118 Q60 114 128 120" stroke="#6a4a2a" stroke-width="1.2" fill="none"/>${Array.from({length:10},(_,i)=>`<path d="M${4+i*13} ${121-i*.4} v-9" stroke="#5a3a1e" stroke-width="1.6" stroke-linecap="round"/>`).join('')}
  <ellipse cx="238" cy="122" rx="11" ry="3.4" fill="#5a5048"/><path d="M227 122 V112 Q238 108 249 112 V122 Q238 126 227 122Z" fill="#8a8070"/><path d="M227 112 Q238 116 249 112" stroke="#5a5048" stroke-width=".8" fill="none"/><path d="M227 122 V112 Q232 113 234 115 V125" fill="#000" opacity=".12"/><path d="M229 112 V98 M247 112 V98 M227 98 H249" stroke="#5a3a1e" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=SH.insan(178,126,1.1,'#7a2a1e','sarik')+SH.insan(196,124,.95,'#2a4a6a','basortu')+SH.cimen(104,138,40,h,'#3a5a1e');
  return s;},
 kapi:()=>{let s=`<defs>${SH.gok('kp',['#86aed2','#c4d8e4','#f4e0b8'],60,26,34)}<linearGradient id="kpk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a7a5e"/><stop offset=".3" stop-color="#d4c4a0"/><stop offset=".55" stop-color="#c4b490"/><stop offset="1" stop-color="#6a5a42"/></linearGradient><linearGradient id="kpd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8b894"/><stop offset="1" stop-color="#9a8a6a"/></linearGradient><linearGradient id="kpi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a120a"/><stop offset="1" stop-color="#3a2a1a" stop-opacity="0"/></linearGradient><linearGradient id="kpy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8b48a"/><stop offset="1" stop-color="#a08a60"/></linearGradient></defs>`;
  s+=SH.gokCiz('kp',60,26,34)+SH.bulut(230,22,54,'#fff',.7);
  /* sur duvarı */
  s+=`<rect y="40" width="320" height="70" fill="url(#kpd)"/>${Array.from({length:7},(_,i)=>`<path d="M0 ${46+i*9.5} H320" stroke="#7a6a4e" stroke-width=".5" opacity=".5"/>`).join('')}${Array.from({length:70},(_,i)=>`<path d="M${(i*23+(i%7)*9)%320} ${46+(i%7)*9.5} v9.5" stroke="#7a6a4e" stroke-width=".45" opacity=".4"/>`).join('')}${Array.from({length:3},(_,i)=>`<path d="M0 ${52+i*19} H320" stroke="#a8452e" stroke-width="1.4" opacity=".45"/>`).join('')}
  ${Array.from({length:16},(_,i)=>`<path d="M${i*20+2} 41 V35 Q${i*20+8} 32 ${i*20+14} 35 V41Z" fill="#b8a884"/>`).join('')}<rect y="40" width="320" height="4" fill="#000" opacity=".18"/>`;
  /* yuvarlak burçlar */
  [[64,26],[256,26]].forEach(([x,r])=>{s+=`<path d="M${x-r} 112 V26 H${x+r} V112Z" fill="url(#kpk)"/>${Array.from({length:9},(_,j)=>`<path d="M${x-r} ${32+j*9} Q${x} ${35+j*9} ${x+r} ${32+j*9}" stroke="#6a5a42" stroke-width=".5" fill="none" opacity=".55"/>`).join('')}${Array.from({length:6},(_,j)=>`<path d="M${x-r+2+j*9} 26 V19 Q${x-r+5.5+j*9} 16.5 ${x-r+9+j*9} 19 V26Z" fill="#c8b894"/>`).join('')}<path d="M${x-r} 26 Q${x} 30 ${x+r} 26" stroke="#000" stroke-width="2" fill="none" opacity=".18"/><path d="M${x-4} 64 V56 a4 4 0 0 1 8 0 V64Z" fill="#1a120a"/><path d="M${x-.5} 20 V2" stroke="#3a2414" stroke-width="1"/><path class="bayrak" d="M${x} 2 Q${x+9} -1 ${x+16} 3 Q${x+9} 5 ${x+15} 9 Q${x+8} 7 ${x} 9Z" fill="#b3261e"/>`;});
  /* kapı kemeri */
  s+=`<path d="M122 112 V66 Q122 34 160 32 Q198 34 198 66 V112Z" fill="#a89874"/><path d="M128 112 V68 Q128 42 160 40 Q192 42 192 68 V112Z" fill="#6a5a40"/>${Array.from({length:11},(_,i)=>{const a=Math.PI*(i/10);return `<path d="M${SH.f(160-35*Math.cos(a))} ${SH.f(68-28*Math.sin(a))} L${SH.f(160-31*Math.cos(a))} ${SH.f(68-24.5*Math.sin(a))}" stroke="#4a3a26" stroke-width=".8"/>`;}).join('')}
  <path d="M134 112 V70 Q134 48 160 46 Q186 48 186 70 V112Z" fill="#cfe0c8"/>${SH.sirt(98,8,6,hsh('kpm'),'#8aa070')}<path d="M134 112 V96 Q160 92 186 96 V112Z" fill="#9aae6a"/><path d="M152 112 L156 98 H164 L168 112Z" fill="#d8c49a"/><path d="M134 112 V70 Q134 48 160 46 Q186 48 186 70 V112Z" fill="url(#kpi)" opacity=".55"/>`;
  s+=`<rect y="110" width="320" height="30" fill="url(#kpy)"/><path d="M134 110 L108 140 H212 L186 110Z" fill="#d4c098"/>${Array.from({length:34},(_,i)=>{const hx=hsh('kt'+i);const y=113+(hx%26),x=160+((hx>>>5)%100-50)*(0.4+(y-110)/40);return `<ellipse cx="${SH.f(x)}" cy="${y}" rx="${SH.f(2+(y-110)/12)}" ry="${SH.f(.8+(y-110)/30)}" fill="#8a7650" opacity=".45"/>`;}).join('')}`;
  s+=SH.insan(112,124,1.3,'#2a4a6a','sarik')+SH.insan(208,126,1.3,'#7a1f1f','sarik')+`<path d="M115 109 V96 M205 111 V98" stroke="#3a2414" stroke-width=".8"/><path d="M114 96 l1 -4 l1 4Z M204 98 l1 -4 l1 4Z" fill="#c8c8c8"/>`+SH.insan(150,132,.9,'#6a4a2a','basortu');
  return s;},
 savas:()=>{let s=`<defs>${SH.gok('sv2',['#3a4258','#7a5a62','#d88a5a','#f2c88a'],214,92,70,'#ffe0a0')}<linearGradient id="svz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6a46"/><stop offset="1" stop-color="#3a3020"/></linearGradient><linearGradient id="svtz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c88a" stop-opacity="0"/><stop offset="1" stop-color="#e8b87a" stop-opacity=".5"/></linearGradient></defs>`;
  s+=SH.gokCiz('sv2',214,92,70)+SH.bulut(70,30,90,'#4a4458',.7)+SH.bulut(250,22,100,'#5a4a5a',.6)+SH.bulut(150,44,70,'#c87a5a',.45);
  s+=SH.sirt(98,26,7,hsh('sv1'),'#5a5068',.85)+SH.sirt(104,12,9,hsh('sv2'),'#6a5a52',.9);
  /* uzak ordu safları */
  const saf=(y,n,renk,mz,sc)=>Array.from({length:n},(_,i)=>{const x=6+i*(308/n)+((hsh(y+'s'+i)%4)-2);return `<circle cx="${SH.f(x)}" cy="${y}" r="${SH.f(1.1*sc)}" fill="${renk}"/><path d="M${SH.f(x-1*sc)} ${y+1} Q${SH.f(x)} ${SH.f(y-1*sc)} ${SH.f(x+1*sc)} ${y+1} V${SH.f(y+3.4*sc)} H${SH.f(x-1*sc)}Z" fill="${renk}"/>${i%4===0?`<path d="M${SH.f(x+.8*sc)} ${y+2} V${SH.f(y-8*sc)}" stroke="${renk}" stroke-width=".4"/>`:''}${i%(mz||12)===0?`<path d="M${SH.f(x+.8*sc)} ${SH.f(y-8*sc)} Q${SH.f(x+4*sc)} ${SH.f(y-9*sc)} ${SH.f(x+6*sc)} ${SH.f(y-7*sc)} Q${SH.f(x+4*sc)} ${SH.f(y-5.6*sc)} ${SH.f(x+.8*sc)} ${SH.f(y-5.4*sc)}Z" fill="#b3261e"/>`:''}`;}).join('');
  s+=`<rect y="104" width="320" height="36" fill="url(#svz)"/>`+`<g opacity=".55">${saf(104,60,'#2a2028',10,.8)}</g>`+`<g opacity=".75">${saf(110,46,'#241a14',9,1)}</g><rect y="96" width="320" height="22" fill="url(#svtz)"/>`;
  /* duman sütunları */
  [[40,104],[270,100]].forEach(([x,y])=>{s+=`<g opacity=".5">${[0,1,2,3].map(j=>`<ellipse cx="${x+j*3}" cy="${y-j*12}" rx="${7+j*4}" ry="${5+j*2}" fill="#4a4048" opacity="${.6-j*.1}"/>`).join('')}</g>`;});
  /* yuvarlak çadırlar */
  [[28,118,13],[74,116,10],[248,117,12]].forEach(([x,y,r])=>{s+=`<path d="M${x-r} ${y} Q${x-r*0.9} ${y-r*0.9} ${x} ${y-r*1.3} Q${x+r*0.9} ${y-r*0.9} ${x+r} ${y}Z" fill="#efe2c4"/><path d="M${x} ${y-r*1.3} Q${x+r*0.9} ${y-r*0.9} ${x+r} ${y} H${x+r*0.2}Z" fill="#000" opacity=".2"/><path d="M${x-r*0.3} ${y} Q${x} ${y-r*0.6} ${x+r*0.3} ${y}Z" fill="#3a2a1a"/><path d="M${x} ${y-r*1.3} V${y-r*1.9}" stroke="#3a2414" stroke-width=".7"/><path d="M${x} ${y-r*1.9} q3 -.6 5 .6 q-2 .8 -5 1.4Z" fill="#b3261e"/>`;});
  /* ön saf: arkadan askerler */
  for(let i=0;i<14;i++){const x=10+i*22+(i%3)*2,y=140,sc=1.3+(i%2)*.15;s+=`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-6 0 Q-7 -14 -4 -18 Q0 -21 4 -18 Q7 -14 6 0Z" fill="#1a120c"/><circle cx="0" cy="-21" r="3.6" fill="#1a120c"/>${i%3===0?'<ellipse cx="0" cy="-23.4" rx="4.4" ry="2.6" fill="#2a1e16"/>':i%3===1?'<path d="M-3.6 -22 Q0 -29 3.6 -22Z" fill="#2a2a30"/><path d="M0 -28.5 V-31" stroke="#2a2a30" stroke-width=".8"/>':'<path d="M-4 -22 Q0 -26 4 -22 L3 -21 H-3Z" fill="#3a2a1a"/>'}<path d="M${4+(i%2)} -10 L${6+(i%2)} -${40+(i%4)*4}" stroke="#2a1a10" stroke-width="1"/><path d="M${5.6+(i%2)} -${40+(i%4)*4} l.6 -3 l.6 3Z" fill="#9a9a9a"/></g>`;}
  s+=`<path d="M156 140 V44" stroke="#2a1b10" stroke-width="2"/><path class="bayrak" d="M157 44 Q172 40 188 46 Q178 52 186 60 Q170 56 157 60Z" fill="#b3261e"/><path d="M168 48 a5 5 0 1 0 0 8 a4 4 0 1 1 0 -8Z" fill="#f5efe0"/>`;
  return s;},
 liman:()=>{let s=`<defs>${SH.gok('lm2',['#78a4d0','#b4cce0','#f4dcb0'],268,30,36)}<linearGradient id="lmd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8aa8"/><stop offset=".4" stop-color="#2e5e7e"/><stop offset="1" stop-color="#1a3a52"/></linearGradient><linearGradient id="lmk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8dcc4"/><stop offset=".6" stop-color="#d4c4a2"/><stop offset="1" stop-color="#8a7a5e"/></linearGradient><linearGradient id="lmy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a44"/><stop offset="1" stop-color="#5a4028"/></linearGradient></defs>`;
  s+=SH.gokCiz('lm2',268,30,36)+SH.bulut(70,24,56,'#fff',.75)+SH.bulut(180,14,40,'#fff',.55)+`<path d="M40 30 q4 -3 8 0 q4 -3 8 0 M232 20 q3 -2.4 6 0 q3 -2.4 6 0" stroke="#3a3a4a" stroke-width=".7" fill="none"/>`;
  s+=SH.sirt(70,14,8,hsh('lmt'),'#9aa48a',.9);
  /* kıyı kasabası */
  for(let i=0;i<16;i++){const x=96+i*12+((i*7)%5),hh=10+(i*5)%9,y=72-hh+((i*3)%4);s+=`<rect x="${x}" y="${y}" width="11" height="${hh}" fill="${['#efe4cc','#e4c8a0','#d8b48c'][i%3]}"/><rect x="${x}" y="${y}" width="11" height="${hh}" fill="url(#lmk)" opacity=".35"/><path d="M${x-1.5} ${y+.5} Q${x+5.5} ${y-4} ${x+12.5} ${y+.5}Z" fill="#b5502e"/><rect x="${x+3.5}" y="${y+hh*0.35}" width="3" height="3.4" fill="#2a1a0c"/>`;}
  s+=`<path d="M206 72 V24 Q214 20 222 24 V72Z" fill="url(#lmk)"/>${[0,1,2,3].map(j=>`<path d="M206 ${32+j*10} Q214 ${34+j*10} 222 ${32+j*10}" stroke="#7a6a52" stroke-width=".5" fill="none"/>`).join('')}<path d="M204 25 Q214 4 224 25Z" fill="#4a5a6a"/><path d="M214 6 Q219 15 224 25 L214 25Z" fill="#000" opacity=".22"/><rect x="212" y="38" width="4" height="6" rx="2" fill="#1a120a"/>`;
  /* deniz */
  s+=`<rect y="72" width="320" height="68" fill="url(#lmd)"/>${Array.from({length:22},(_,i)=>{const hx=hsh('dl'+i);const y=78+hx%52,x=hx>>>8&255;return `<path d="M${x%320} ${y} q${4+(y-72)/10} -1.5 ${8+(y-72)/5} 0" stroke="#d8ecf6" stroke-width="${.5+(y-72)/80}" fill="none" opacity="${.25+(y-72)/180}"/>`;}).join('')}<ellipse cx="268" cy="90" rx="7" ry="16" fill="#ffe8b0" opacity=".14"/>${[0,1,2,3,4].map(j=>`<path d="M${262+(j%2)*4} ${78+j*7} h${6+j}" stroke="#fff4d0" stroke-width=".8" opacity=".5"/>`).join('')}`;
  /* gemiler */
  const gemi=(x,y,sc,yelk)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-30 0 Q0 7 30 0 Q26 10 0 11 Q-24 10 -30 0Z" fill="#5a3a1e"/><path d="M-28 2 Q0 8 28 2" stroke="#c8a06a" stroke-width="1" fill="none"/><path d="M-28 0 Q-36 -2 -40 -6" stroke="#3a2414" stroke-width="1.4" fill="none"/><path d="M-6 0 V-42" stroke="#3a2414" stroke-width="1.6"/><path d="M-26 -10 Q-8 -46 18 -40 Q8 -24 -6 -6Z" fill="${yelk}"/><path d="M-26 -10 Q-8 -46 18 -40" stroke="#8a7a5a" stroke-width=".6" fill="none"/><path d="M-6 -42 q6 -2 10 1 q-4 1 -10 3Z" fill="#b3261e"/>${Array.from({length:7},(_,i)=>`<path d="M${-22+i*7} 3 l-3 8" stroke="#2a1a0a" stroke-width=".8"/>`).join('')}</g><path d="M${x-30*sc} ${y+10*sc} Q${x} ${y+14*sc} ${x+30*sc} ${y+10*sc}" stroke="#0e2a3e" stroke-width="${3*sc}" fill="none" opacity=".35"/>`;
  s+=`<g class="gemiyuz">${gemi(80,100,.9,'#f2ead6')}</g>${gemi(250,88,.45,'#e8dcc0')}`;
  /* iskele */
  s+=`<path d="M0 118 H320 V140 H0Z" fill="url(#lmy)"/>${Array.from({length:12},(_,i)=>`<path d="M${i*28+4} 118 V140" stroke="#3a2614" stroke-width="1.2"/>`).join('')}<path d="M0 118 H320" stroke="#c8a06a" stroke-width="1"/><rect y="118" width="320" height="3" fill="#000" opacity=".2"/>
  <g transform="translate(276 118)"><ellipse cx="0" cy="-5" rx="9" ry="6" fill="#8a5a32"/><path d="M-9 -5 H9 M-8 -8 H8 M-8 -2 H8" stroke="#4a2a14" stroke-width=".6"/><ellipse cx="-3" cy="-8" rx="3" ry="1.4" fill="#fff" opacity=".15"/></g>${SH.insan(236,126,1.1,'#4a5a2a','sarik')}${SH.insan(30,128,1,'#7a2a1e','sapka')}`;
  return s;},
 cadir:()=>{let s=`<defs>${SH.gok('cd',['#9ab8d8','#e8c8a8','#f2d8b0'],60,40,36)}<linearGradient id="cdz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8a868"/><stop offset="1" stop-color="#6a7a3a"/></linearGradient><radialGradient id="cdk" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fbf4e6"/><stop offset=".7" stop-color="#e2d4b8"/><stop offset="1" stop-color="#a8987a"/></radialGradient></defs>`;
  s+=SH.gokCiz('cd',60,40,36)+SH.bulut(220,24,70,'#fff',.6);
  const D=sirt(84,320,46,7,hsh('cdd'),1);s+=`<path d="${D.d}" fill="#8c9ab4"/>`+D.p.filter((q,i)=>i%2&&q[1]<60).map(q=>`<path d="M${SH.f(q[0]-10)} ${SH.f(q[1]+9)} Q${SH.f(q[0]-3)} ${SH.f(q[1])} ${SH.f(q[0])} ${SH.f(q[1]+1)} Q${SH.f(q[0]+4)} ${SH.f(q[1])} ${SH.f(q[0]+11)} ${SH.f(q[1]+10)} Q${SH.f(q[0])} ${SH.f(q[1]+6)} ${SH.f(q[0]-10)} ${SH.f(q[1]+9)}Z" fill="#f4f6fa" opacity=".9"/>`).join('');
  s+=SH.sirt(98,10,9,hsh('cdt'),'url(#cdz)')+`<rect y="104" width="320" height="36" fill="#7a8a44"/>`;
  /* otağ */
  s+=`<ellipse cx="156" cy="124" rx="56" ry="6" fill="#2a1a08" opacity=".3"/><path d="M102 122 V104 Q104 76 156 70 Q208 76 210 104 V122 Q156 128 102 122Z" fill="url(#cdk)"/><path d="M102 104 Q156 112 210 104" stroke="#8a2a1e" stroke-width="3" fill="none"/><path d="M102 104 Q156 112 210 104" stroke="#e8c25a" stroke-width=".8" fill="none" stroke-dasharray="2 2"/>${Array.from({length:9},(_,i)=>`<path d="M${108+i*12} 106 Q${110+i*11.5} 90 ${156+(i-4)*3} 72" stroke="#a8987a" stroke-width=".5" fill="none" opacity=".6"/>`).join('')}<path d="M140 122 V102 Q156 92 172 102 V122Z" fill="#9a3a22"/><path d="M144 122 V104 Q156 96 168 104 V122Z" fill="#3a1a0e"/><path d="M146 72 Q156 64 166 72" stroke="#5a3a1e" stroke-width="2" fill="none"/>${SH.duman(158,64,1)}`;
  /* atlar */
  const at=(x,y,sc,r)=>`<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="1" rx="12" ry="2" fill="#000" opacity=".25"/><path d="M-8 0 V-8 M-5 0 V-8 M5 0 V-8 M8 0 V-8" stroke="${r}" stroke-width="2" stroke-linecap="round"/><path d="M-10 -8 Q-10 -14 -4 -14 L5 -14 Q9 -15 11 -20 L13 -23 Q16 -24 17 -21 L16 -19 Q13 -18 12 -14 Q11 -7 6 -7 L-6 -7 Q-10 -6 -10 -8Z" fill="${r}"/><path d="M-10 -12 Q-14 -10 -13 -4" stroke="${r}" stroke-width="2" fill="none"/><path d="M11 -20 Q9 -22 6 -18" stroke="#2a1a0a" stroke-width="1.2" fill="none"/></g>`;
  s+=at(252,126,1,'#5a3a22')+at(284,122,.8,'#8a6a44')+at(48,128,.9,'#3a2a1e')+SH.insan(232,128,1.1,'#2a5a6a','sapka')+SH.cimen(106,138,40,'cd','#4a5a1e');
  return s;}
};

Object.assign(SAHNE2,{
 divan:()=>{let s=`<defs><linearGradient id="dvd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1c"/><stop offset="1" stop-color="#22180f"/></linearGradient><linearGradient id="dvs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a4630"/><stop offset=".35" stop-color="#c8ae80"/><stop offset=".6" stop-color="#9a8058"/><stop offset="1" stop-color="#3a2a1a"/></linearGradient><radialGradient id="dvl"><stop offset="0" stop-color="#ffd890" stop-opacity=".85"/><stop offset=".4" stop-color="#ffb850" stop-opacity=".3"/><stop offset="1" stop-color="#ffb850" stop-opacity="0"/></radialGradient><linearGradient id="dvi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0" stop-opacity=".35"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></linearGradient><linearGradient id="dvh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a2a2a"/><stop offset="1" stop-color="#5a1418"/></linearGradient><pattern id="dvc" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#f2ece0"/><path d="M5 0 Q8 5 5 10 Q2 5 5 0Z" fill="#2a5a8a"/><circle cx="0" cy="0" r="2" fill="#2a5a8a"/><circle cx="10" cy="10" r="2" fill="#2a5a8a"/></pattern></defs>`;
  s+=`<rect width="320" height="140" fill="url(#dvd)"/><path d="M0 0 H320 L290 14 H30Z" fill="#1a120a"/><rect y="66" width="320" height="8" fill="url(#dvc)" opacity=".9"/><rect y="66" width="320" height="8" fill="#000" opacity=".25"/>`;
  [[30,80],[120,80],[210,80]].forEach(([x,w])=>{const c=x+w/2;s+=`<path d="M${x+6} 98 V46 Q${x+6} 22 ${c} 12 Q${x+w-6} 22 ${x+w-6} 46 V98Z" fill="#160f08"/><path d="M${x+14} 98 V50 Q${x+14} 30 ${c} 22 Q${x+w-14} 30 ${x+w-14} 50 V98Z" fill="#2a1e12"/><path d="M${c-9} 62 V44 Q${c-9} 34 ${c} 30 Q${c+9} 34 ${c+9} 44 V62Z" fill="#ffe2a0"/>${[[-4,40,'#c0392b'],[4,40,'#2e7a8a'],[0,50,'#e8c25a'],[-4,56,'#2e6a4a'],[4,56,'#7a3a8a']].map(([dx,dy,r])=>`<circle cx="${c+dx}" cy="${dy}" r="2.6" fill="${r}" opacity=".75"/>`).join('')}<path d="M${c-9} 62 L${c-22} 132 H${c+22} L${c+9} 62Z" fill="url(#dvi)" opacity=".5"/><path d="M${x+6} 98 V46 Q${x+6} 22 ${c} 12 Q${x+w-6} 22 ${x+w-6} 46 V98" fill="none" stroke="#c9a24a" stroke-width="1.4"/>`;});
  [30,110,200,290].forEach(x=>{s+=`<rect x="${x-5}" y="20" width="10" height="80" fill="url(#dvs)"/><path d="M${x-7} 20 H${x+7} L${x+5} 24 H${x-5}Z" fill="#c9a24a"/><path d="M${x-7} 100 H${x+7} L${x+6} 96 H${x-6}Z" fill="#8a7050"/>`;});
  s+=`<path d="M160 0 V22" stroke="#6a5a3a"/><ellipse cx="160" cy="26" rx="24" ry="5" fill="none" stroke="#c9a24a" stroke-width="1.4"/>${Array.from({length:7},(_,i)=>`<circle cx="${139+i*7}" cy="${26+Math.sin(i/6*Math.PI)*4}" r="12" fill="url(#dvl)"/><path d="M${137.5+i*7} ${23+Math.sin(i/6*Math.PI)*4} h3 l-.5 3 h-2Z" fill="#ffe8a0"/>`).join('')}`;
  s+=`<rect y="96" width="320" height="10" fill="#4a1a1e"/>${Array.from({length:8},(_,i)=>`<path d="M${6+i*40} 98 Q${6+i*40} 86 ${14+i*40} 86 H${36+i*40} Q${44+i*40} 86 ${44+i*40} 98Z" fill="url(#dvh)"/><path d="M${10+i*40} 91 H${40+i*40}" stroke="#e8c25a" stroke-width=".6" opacity=".7"/><ellipse cx="${20+i*40}" cy="89" rx="7" ry="1.4" fill="#fff" opacity=".15"/>`).join('')}`;
  s+=`<rect y="106" width="320" height="34" fill="#2a1410"/><path d="M60 108 H260 L300 140 H20Z" fill="#7a1c22"/><path d="M68 111 H252 L286 137 H34Z" fill="none" stroke="#e8c25a" stroke-width="1.2" opacity=".7"/><path d="M76 114 H244 L272 134 H48Z" fill="none" stroke="#2a4a6a" stroke-width="2" opacity=".7"/><ellipse cx="160" cy="124" rx="34" ry="7" fill="#2a4a6a" opacity=".75"/><ellipse cx="160" cy="124" rx="22" ry="4.4" fill="#e8c25a" opacity=".55"/><ellipse cx="160" cy="124" rx="10" ry="2" fill="#7a1c22"/>`;
  return s;},
 meyhane:()=>{let s=`<defs><linearGradient id="myd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2a1a"/><stop offset="1" stop-color="#24180e"/></linearGradient><radialGradient id="myo"><stop offset="0" stop-color="#ffb04a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff7a20" stop-opacity=".45"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient><radialGradient id="myl2"><stop offset="0" stop-color="#ffd890" stop-opacity=".7"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient><linearGradient id="myf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3a1e"/><stop offset=".4" stop-color="#9a6a3a"/><stop offset="1" stop-color="#3a2410"/></linearGradient><linearGradient id="myk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3a2a"/><stop offset=".4" stop-color="#8a7a62"/><stop offset="1" stop-color="#3a2e22"/></linearGradient></defs>`;
  s+=`<rect width="320" height="140" fill="url(#myd)"/>${Array.from({length:12},(_,i)=>`<path d="M${i*28} 0 V108" stroke="#2a1a0e" stroke-width=".6" opacity=".6"/>`).join('')}<path d="M0 8 H320" stroke="#1a0f06" stroke-width="7"/>${[0,1,2,3].map(i=>`<path d="M${i*96+20} 0 V108" stroke="#2a1a0c" stroke-width="7"/><path d="M${i*96+17} 0 V108" stroke="#5a3a20" stroke-width="1" opacity=".6"/>`).join('')}`;
  /* ocak */
  s+=`<circle cx="52" cy="92" r="60" fill="url(#myo)"/><path d="M18 108 V62 Q18 50 30 48 H74 Q86 50 86 62 V108Z" fill="url(#myk)"/><path d="M30 108 V76 Q30 66 52 64 Q74 66 74 76 V108Z" fill="#160c06"/><path d="M38 108 Q40 92 46 96 Q48 84 52 90 Q56 80 58 92 Q64 88 66 108Z" fill="#ff8a2a"/><path d="M44 108 Q46 98 50 100 Q52 92 55 100 Q58 98 60 108Z" fill="#ffe08a"/><path d="M40 82 H64" stroke="#2a1a10" stroke-width="1"/><path d="M52 82 V88" stroke="#2a1a10"/><path d="M44 88 Q52 100 60 88Z" fill="#2a2a2a"/><g class="duman d1" opacity=".35"><path d="M52 48 q-4 -8 1 -14 q5 -6 0 -14" stroke="#c8c0b0" stroke-width="3" fill="none"/></g>`;
  /* raf ve kavanozlar */
  s+=`<rect x="104" y="40" width="96" height="3" fill="#6a4424"/><rect x="104" y="43" width="96" height="2" fill="#000" opacity=".3"/>${Array.from({length:8},(_,i)=>{const x=110+i*11.5,c=['#7a2e3a','#3a6a4a','#c9a24a','#5a3a6a'][i%4];return `<path d="M${x-3.4} 40 Q${x-4} 32 ${x-2} 30 V27 H${x+2} V30 Q${x+4} 32 ${x+3.4} 40Z" fill="${c}"/><path d="M${x-2.6} 39 Q${x-3} 33 ${x-1.6} 31" stroke="#fff" stroke-width=".7" fill="none" opacity=".35"/>`;}).join('')}`;
  /* fıçılar */
  [[236,98,14],[268,98,14],[252,72,13]].forEach(([x,y,r])=>{s+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.15}" fill="url(#myf)"/><path d="M${x-r*0.75} ${y-r*0.85} Q${x} ${y-r*0.6} ${x+r*0.75} ${y-r*0.85} M${x-r*0.75} ${y+r*0.85} Q${x} ${y+r*0.6} ${x+r*0.75} ${y+r*0.85}" stroke="#2a1a0a" stroke-width="1.4" fill="none"/><ellipse cx="${x}" cy="${y}" rx="${r*0.3}" ry="${r*0.35}" fill="#3a2410" opacity=".55"/><circle cx="${x}" cy="${y}" r="1.2" fill="#8a6a3a"/>`;});
  /* lambalar */
  [100,180].forEach(x=>{s+=`<path d="M${x} 8 V20" stroke="#2a1a0a"/><circle cx="${x}" cy="26" r="30" fill="url(#myl2)"/><path d="M${x-5} 20 H${x+5} L${x+3} 30 H${x-3}Z" fill="#c9a24a"/><path d="M${x-3} 22 H${x+3} L${x+2} 28 H${x-2}Z" fill="#ffe8a0"/>`;});
  /* masa ve müşteriler */
  s+=`<rect y="106" width="320" height="34" fill="#3a2614"/>${Array.from({length:8},(_,i)=>`<path d="M0 ${110+i*4} H320" stroke="#2a1a0c" stroke-width=".5" opacity=".6"/>`).join('')}<ellipse cx="150" cy="118" rx="46" ry="6" fill="#000" opacity=".3"/><path d="M104 108 Q150 102 196 108 L194 113 Q150 107 106 113Z" fill="#8a5a2e"/><path d="M114 112 V134 M186 112 V134" stroke="#5a3a1e" stroke-width="3.4"/><circle cx="150" cy="102" r="14" fill="url(#myl2)"/><path d="M148.6 104 V98 H151.4 V104Z" fill="#f4eee0"/><path d="M150 98 Q149 95 150 93.6 Q151 95 150 98Z" fill="#ffd060"/>${[[122,104],[170,104]].map(([x,y])=>`<path d="M${x-2.4} ${y} Q${x-2.6} ${y-4} ${x} ${y-4.4} Q${x+2.6} ${y-4} ${x+2.4} ${y}Z" fill="#c9a24a"/>`).join('')}
  <g fill="#0e0806">${[[96,128,1],[206,130,1.1],[132,136,1.2]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-18" r="5"/><ellipse cx="0" cy="-22" rx="6" ry="3.4"/><path d="M-9 4 Q-10 -10 -4 -13 Q0 -14 4 -13 Q10 -10 9 4Z"/></g>`).join('')}</g>`;
  return s;}
});

let ZEMIN_URL=null;
function zeminURL(){if(ZEMIN_URL)return ZEMIN_URL;if(typeof ZEMIN_RAS_VERI==='undefined')return '';
 try{if(typeof atob==='function'&&typeof Blob!=='undefined'&&typeof URL!=='undefined'&&URL.createObjectURL&&typeof document!=='undefined'&&document.createElement){const v=ZEMIN_RAS_VERI,i=v.indexOf(','),mime=v.slice(5,v.indexOf(';')),b=atob(v.slice(i+1)),u=new Uint8Array(b.length);for(let k=0;k<b.length;k++)u[k]=b.charCodeAt(k);ZEMIN_URL=URL.createObjectURL(new Blob([u],{type:mime}));return ZEMIN_URL;}}catch(e){}
 ZEMIN_URL=ZEMIN_RAS_VERI;return ZEMIN_URL;}
function girisSvg(){const f=n=>(+n).toFixed(1);
 const minare=(x,by,h,c)=>`<path d="M${x-1.3} ${by} V${by-h} H${x+1.3} V${by}Z" fill="${c}"/><path d="M${x-2} ${by-h*0.62} H${x+2} V${by-h*0.6} H${x-2}Z M${x-1.9} ${by-h*0.85} H${x+1.9} V${by-h*0.83} H${x-1.9}Z" fill="${c}"/><path d="M${x-1.4} ${by-h} Q${x-.6} ${by-h-5} ${x} ${by-h-9} Q${x+.6} ${by-h-5} ${x+1.4} ${by-h}Z" fill="${c}"/>`;
 const kubbe=(x,by,r,c)=>`<path d="M${x-r} ${by} Q${x-r} ${by-r*1.05} ${x} ${by-r*1.1} Q${x+r} ${by-r*1.05} ${x+r} ${by}Z" fill="${c}"/><path d="M${x} ${by-r*1.1} V${by-r*1.1-4}" stroke="${c}" stroke-width=".8"/>`;
 const cami=(x,by,r,c,mn)=>`<rect x="${x-r*1.6}" y="${by-r*0.55}" width="${r*3.2}" height="${r*0.55+1}" fill="${c}"/>${kubbe(x-r*1.05,by-r*0.5,r*0.45,c)}${kubbe(x+r*1.05,by-r*0.5,r*0.45,c)}${kubbe(x,by-r*0.5,r,c)}${(mn===4?[-2.3,-1.9,1.9,2.3]:[-1.9,1.9]).map(k=>minare(x+k*r,by,r*2.6,c)).join('')}`;
 const evler=(y,n,c,h0)=>Array.from({length:n},(_,i)=>{const x=i*360/n+((i*37)%9),w=10+(i*13)%9,h=h0+(i*7)%6;return `<path d="M${f(x)} ${y} V${y-h} Q${f(x+w/2)} ${y-h-3} ${f(x+w)} ${y-h} V${y}Z" fill="${c}"/>`;}).join('');
 return `<svg viewBox="0 0 360 200" class="girissvg" preserveAspectRatio="xMidYMid slice"><defs>
 <linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0c24"/><stop offset=".4" stop-color="#2c1e44"/><stop offset=".68" stop-color="#7a3a4a"/><stop offset=".86" stop-color="#d8784a"/><stop offset="1" stop-color="#f2b064"/></linearGradient>
 <radialGradient id="gsg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb060" stop-opacity=".5"/><stop offset="1" stop-color="#ff8040" stop-opacity="0"/></radialGradient>
 <linearGradient id="gsd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a4a"/><stop offset=".35" stop-color="#2a1a30"/><stop offset="1" stop-color="#0a0812"/></linearGradient>
 <linearGradient id="gsy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd080" stop-opacity=".7"/><stop offset="1" stop-color="#ffd080" stop-opacity="0"/></linearGradient>
 ${boyaDefs('gs',360,200,{sc:1.6,vin:.5,isik:.08})}</defs>
 <g filter="url(#gsb)"><rect x="-4" y="-4" width="368" height="208" fill="url(#gsk)"/>
 ${Array.from({length:46},(_,i)=>`<circle class="yld" style="animation-delay:${(i%7)*0.4}s" cx="${(i*83)%360}" cy="${(i*31)%86}" r="${i%6?0.55:1.1}" fill="#fff" opacity="${.5+(i%3)*.2}"/>`).join('')}
 <path d="M300 30 a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22Z" fill="#fff4d6"/><circle cx="300" cy="40" r="26" fill="#fff4d6" opacity=".06"/>
 <circle cx="182" cy="140" r="90" fill="url(#gsg)"/>
 ${SH.bulut(80,96,90,'#c86a5a',.35)}${SH.bulut(260,104,80,'#b0605a',.3)}
 <path d="${sirt(136,360,14,9,hsh('gsir'),1).d}" fill="#4a2a44" opacity=".8"/>
 <g fill="#3a2038" opacity=".9">${evler(150,26,'#3a2038',8)}${cami(70,146,9,'#3a2038',2)}${cami(290,144,10,'#3a2038',4)}<path d="M236 150 V112 Q240 108 244 112 V150Z"/><path d="M234.5 112 Q240 94 245.5 112Z"/></g>
 <g>${evler(166,22,'#160c18',10)}${cami(182,160,20,'#120a16',4)}<path d="M0 166 H360 V170 H0Z" fill="#120a16"/></g>
 <rect x="-4" y="168" width="368" height="36" fill="url(#gsd)"/>
 <path d="M150 170 H214 L204 200 H160Z" fill="url(#gsy)" opacity=".55"/>${Array.from({length:14},(_,i)=>`<path d="M${f(160+((i*29)%44))} ${170+i*2.2} h${f(6+(i%4)*3)}" stroke="#ffe0a0" stroke-width=".7" opacity="${f(.7-i*.04)}"/>`).join('')}
 <g transform="translate(86 182)"><path d="M-22 0 Q0 5 22 0 Q18 6 0 7 Q-18 6 -22 0Z" fill="#0a0610"/><path d="M-4 0 V-26" stroke="#0a0610" stroke-width="1.2"/><path d="M-18 -6 Q-6 -30 14 -26 Q6 -14 -4 -3Z" fill="#0a0610"/>${Array.from({length:6},(_,i)=>`<path d="M${-16+i*6} 2 l-2 6" stroke="#0a0610" stroke-width=".7"/>`).join('')}</g></g>
 <g class="gkartal" fill="#0b0810"><path d="M40 60 q8 -6 16 0 q8 -6 16 0 q-8 2 -16 6 q-8 -4 -16 -6Z"/></g>
 ${boyaUst('gs',360,200,{doku:.18,vin:.5})}</svg>`;}

/* ================= ADIM 41: BULUT KAYDI — hesaba bağlı, cihazlar arası, tarayıcı hafızası silinse de kalır ================= */
const BULUT={db:null,ref:null,hazir:false,durum:'bekliyor',son:0,yaziyor:false,bekleyen:false,zamanlayici:null,sonZ:0};
async function bulutSikistir(str){try{if(typeof CompressionStream==='undefined')return null;const cs=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));const u=new Uint8Array(await new Response(cs).arrayBuffer());let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b);}catch(e){return null;}}
async function bulutAc(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(ds).text();}
function yerelZaman(){try{const r=localStorage.getItem(KAYIT);if(!r)return 0;const k=JSON.parse(r);return k&&k.ekran==='oyun'?(k._z||1):0;}catch(e){return 0;}}
async function bulutBaslat(){try{
  if(typeof window==='undefined'||!window.claude||typeof window.claude.use!=='function'){BULUT.durum='yok';return;}
  const db=await window.claude.use('db'),us=await window.claude.use('user');if(!db||!us){BULUT.durum='yok';return;}
  const id=await us.id();if(!id){BULUT.durum='yok';return;}
  BULUT.db=db;BULUT.ref=db.doc('data/users/'+id+'/kayit');
  let snap=null;try{snap=await BULUT.ref.get();}catch(e){await new Promise(r=>setTimeout(r,800+Math.random()*700));snap=await BULUT.ref.get();}
  BULUT.hazir=true;BULUT.durum='hazir';
  if(snap&&snap.exists){const d=snap.data();if(d&&d.v===SURUM){let j=null;try{j=d.gz?await bulutAc(d.gz):d.ham;}catch(e){j=null;}
   if(j){const k=JSON.parse(j);BULUT.sonZ=d.z||0;
    /* bulut daha yeniyse ya da yerelde kayıt yoksa yerele indir */
    if(k&&k.ekran==='oyun'&&(d.z||0)>yerelZaman()){try{localStorage.setItem(KAYIT,j);}catch(e){BULUT.yedekJ=j;}
     if(!S||S.ekran!=='oyun'){try{render();toast('☁ Bulut kaydın bulundu: '+(k.ad||'')+' · '+k.gun+'. gün');}catch(e){}}}}}}
  if(S&&S.ekran==='oyun')bulutYaz(true);
 }catch(e){BULUT.durum='hata';}}
async function bulutYaz(hemen){if(!BULUT.hazir||!BULUT.ref||!S||S.ekran!=='oyun')return;
 const simdi=Date.now();if(!hemen&&simdi-BULUT.son<20000){if(!BULUT.zamanlayici)BULUT.zamanlayici=setTimeout(()=>{BULUT.zamanlayici=null;bulutYaz(true);},20000-(simdi-BULUT.son));return;}
 if(BULUT.yaziyor){BULUT.bekleyen=true;return;}
 BULUT.yaziyor=true;BULUT.son=simdi;
 try{const j=JSON.stringify(S);const gz=await bulutSikistir(j);const govde={v:SURUM,z:S._z||simdi,gun:S.gun,ad:S.ad||'',civ:S.civ?S.civ.k:'',cins:S.cins||'',fi:(S.gorunum&&S.gorunum.fi)||0};
  if(gz)govde.gz=gz;else if(j.length<240000)govde.ham=j;else{BULUT.yaziyor=false;return;}
  await BULUT.ref.set(govde);BULUT.durum='kayitli';BULUT.sonZ=govde.z;
 }catch(e){BULUT.durum=e&&e.code==='quota_exceeded'?'dolu':'hata';}
 BULUT.yaziyor=false;if(BULUT.bekleyen){BULUT.bekleyen=false;setTimeout(()=>bulutYaz(true),1500);}}
function kaydet(){if(!S)return;S._z=Date.now();let j=null;try{j=JSON.stringify(S);}catch(e){return;}
 try{localStorage.setItem(KAYIT,j);}catch(e){try{localStorage.removeItem(YEDEK);localStorage.setItem(KAYIT,j);}catch(e2){}}
 try{if(S.ekran==='oyun'&&(S._yedekGun==null||S.gun-S._yedekGun>=10)){/* 162: yeni karakter ilk 30 günde başka birinin yedeğini ezmesin */let ez=true;if(S.gun<30){try{const e=JSON.parse(localStorage.getItem(YEDEK)||'null');if(e&&e.ekran==='oyun'&&e.ad!==S.ad&&e.gun>S.gun)ez=false;}catch(x){}}if(ez){S._yedekGun=S.gun;localStorage.setItem(YEDEK,j);}}}catch(e){}
 bulutYaz(false);}
function bulutDurumHTML(){const d=BULUT.durum;return d==='kayitli'?'☁ Bulut kaydı açık · son kayıt '+new Date(BULUT.sonZ).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):d==='hazir'?'☁ Bulut kaydı hazır':d==='dolu'?'☁ Bulut kaydı dolu':d==='hata'?'☁ Bulut kaydına şu an ulaşılamıyor; cihazına kaydediliyor':d==='yok'?'Bulut kaydı bu görünümde yok; cihazına kaydediliyor':'☁ Bulut kaydı aranıyor…';}
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&S.ekran==='oyun'){try{localStorage.setItem(KAYIT,JSON.stringify(S));}catch(e){}bulutYaz(true);}});
 if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('pagehide',()=>{if(S&&S.ekran==='oyun'){try{localStorage.setItem(KAYIT,JSON.stringify(S));}catch(e){}bulutYaz(true);}});
 setTimeout(bulutBaslat,0);}

function elimdekilerHTML(c){const L=Object.keys(S.stok).filter(g=>S.stok[g]>0&&MALLAR[g]&&!MALLAR[g].ozel&&S.maliyet[g]&&S.maliyet[g].a>0&&!YEMEKLER.includes(g));if(!L.length)return '';
 let top=0;const sat=L.map(g=>{const n=S.stok[g],ort=S.maliyet[g].t/S.maliyet[g].a,[ks,ts]=topFiyat(c,g,n,-1),kar=ts-ort*ks;top+=kar;const ay=S.alisYer&&S.alisYer[g];
  return `<div class="ozsat"><span class="mik">${ik(g)}</span><span><b>${n} ${MALLAR[g].ad.toLowerCase()}</b><small>${ay?ekle(CITIES[ay.c].ad,'den')+' ':''}ort. ${Math.round(ort)} akçeye aldın · burada hepsi ${fmt(ts)}</small></span><b style="color:${kar>=0?'var(--green)':'var(--red)'}">${isaret(Math.round(kar))}</b></div>`;}).join('');
 return `<div class="sec ozet"><h4>📦 Elindeki mallar burada satılırsa</h4>${sat}<div class="ozsat top"><span>Toplam</span><b style="color:${top>=0?'var(--green)':'var(--red)'}">${top>=0?'kâr':'zarar'} ${isaret(Math.round(top))} akçe</b></div>${S.ticaret&&S.ticaret.kayit.length?`<p class="note">Şimdiye kadarki ticaret kârın: <b>${isaret(S.ticaret.kar)}</b> akçe · ayrıntı evindeki Defter'de</p>`:''}</div>`;}
function ticaretDefterHTML(){const T=S.ticaret;if(!T||!T.kayit.length)return '';const en=T.kayit.reduce((a,b)=>b.kar>a.kar?b:a,T.kayit[0]);
 return `<h4>💰 Ticaret defteri · toplam ${isaret(T.kar)} akçe</h4><p class="note">En kârlı satışın: ${en.n} ${MALLAR[en.g].ad.toLowerCase()}, ${en.n0?CITIES[en.n0].ad+' → ':''}${CITIES[en.c].ad}, ${isaret(en.kar)} akçe.</p><div class="tdefter">${T.kayit.slice(0,12).map(x=>`<div class="ozsat"><span class="mik">${ik(x.g)}</span><span><b>${x.n} ${MALLAR[x.g].ad.toLowerCase()}</b><small>${x.gun}. gün · ${x.n0?CITIES[x.n0].ad+' ('+x.a+') → ':''}${CITIES[x.c].ad} (${x.s})</small></span><b style="color:${x.kar>=0?'var(--green)':'var(--red)'}">${isaret(x.kar)}</b></div>`).join('')}</div>`;}
/* ================= ADIM 42: SAVAŞ — tam ekran, düşman niyeti, karşı taktik, moral bozgunu, vuruş hissi ================= */
const DNIYET={hucum:{ad:'yığın hücuma kalkıyor',i:'🐗',kisa:'Yığın hücum'},ok:{ad:'okçularını mevziye sürüyor',i:'🏹',kisa:'Ok yağmuru'},kanat:{ad:'kanattan dolanmaya çalışıyor',i:'🐎',kisa:'Kanattan dolanma'},siper:{ad:'siper alıp bekliyor',i:'🪵',kisa:'Siper'}};
const EMIR2=[
 {k:'kalkan',ad:'Kalkan duvarı',i:'🛡',not:'Hücumu kırar, oklardan korur'},
 {k:'okcu',ad:'Ok yağmuru',i:'🏹',not:'Siperdekini yıpratır'},
 {k:'kanat',ad:'Süvariyle kanat',i:'🐎',not:'Okçuları ezer'},
 {k:'merkez',ad:'Merkezden hücum',i:'⚔',not:'Dolananın boşalttığı merkezi yarar'}];
const KARSI={kalkan:{hucum:[1.9,0.35],ok:[0.6,0.5],kanat:[0.7,1.35],siper:[0.35,0.3]},okcu:{hucum:[1.1,1],ok:[1,0.9],kanat:[0.7,1.25],siper:[1.75,0.6]},kanat:{hucum:[0.8,1.2],ok:[1.9,0.6],kanat:[1.1,1],siper:[1.1,0.9]},merkez:{hucum:[1,1.3],ok:[1.25,0.9],kanat:[1.8,0.7],siper:[0.65,1.4]}};
const DOGRU_KARSI={hucum:'kalkan',ok:'kanat',kanat:'merkez',siper:'okcu'};
let SAV_T=null;
function savasBaslat(d){const n=Math.round(d.sayi*Z().dusman);
 S.savas={arazi:rnd(Object.keys(ARAZI)),duzen:'serbest',yedek:false,biz:orduSay(),dusman:{ad:d.ad,sayi:n},ilk:n,tur:0,max:5,kayit:[],bitti:false,sonuc:null,dmoral:55+Math.floor(Math.random()*20),faz:'sec',niyetSay:{}};
 savasNiyet();}
function savasNiyetDogruluk(){return Math.min(0.95,0.62+S.beceri.taktik/1000*0.6+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.1:0)+(S.savas&&S.savas.ogr?1:0));}
function savasNiyet(){const sv=S.savas;const w={hucum:3,kanat:2,ok:1.6,siper:1.1};
 if(sv.dmoral<40)w.siper+=2;if(sv.son&&sv.son.n)w[sv.son.n]*=0.45;
 let t=Object.values(w).reduce((a,b)=>a+b,0)*Math.random(),n='hucum';for(const k in w){t-=w[k];if(t<=0){n=k;break;}}
 sv.niyet=n;const dg=savasNiyetDogruluk();sv.gorunen=Math.random()<dg?n:rnd(Object.keys(DNIYET).filter(x=>x!==n));sv.kesin=dg>=0.9;}
function savasEmir2(k){const sv=S.savas;if(!sv||sv.bitti)return;if(sv.faz==='sonuc')sv.faz='sec';
 if(k==='cek'){const kayip=askerKayipSv(Math.round(S.asker.sayi*0.15));S.asker.moral=clamp(S.asker.moral-8,0,100);sv.kayit.push(`Geri çekildin. ${kayip} asker kayboldu.`);sv.anim=null;return savasBitir('cekildi');}
 const erz=(erzakGun()||0)>0,o=orduOran(),A=sv.arazi,n=sv.niyet;let ozel=1,ad;
 if(k==='yedek'){if(sv.yedek)return;sv.yedek=true;ozel=1.35;S.asker.moral=clamp(S.asker.moral+10,0,100);k='merkez';ad='Yedek kuvvet';}
 if(k==='pusu'){if(A!=='orman'||sv.tur>0)return;ozel=1.6;sv.dmoral-=15;k='kanat';ad='Pusu';}
 const E=EMIR2.find(x=>x.k===k);ad=ad||E.ad;
 const [m,lm]=KARSI[k][n];
 const fit=Math.min(1.4,{kalkan:0.75+o.piyade*0.6,okcu:0.55+o.okcu*1.6,kanat:0.55+o.suvari*1.6,merkez:0.8+o.piyade*0.45}[k]);
 const ter=(k==='kanat'&&A==='ova'?1.2:1)*(k==='okcu'&&A==='tepe'?1.25:1)*(k==='kanat'&&A==='orman'?0.7:1)*(k==='kalkan'&&A==='gecit'?1.25:1)*(k==='merkez'&&A==='gecit'?1.15:1);
 const guc=orduGucHam()*(0.5+S.asker.moral/200)*(1+S.beceri.taktik/1000)*fit*ter*m*ozel*(erz?1:0.85)+S.yoldas.length*4+(sv.kendin?kisiselGuc()/15:0);
 const F=sv.f||1;/* F: büyük savaşlarda dalga başı etki (uzun savaş) */
 const dk=Math.min(sv.dusman.sayi,Math.round(guc*0.27*F));
 const dg=sv.dusman.sayi*0.7*(0.5+sv.dmoral/200);
 const bk=Math.round(dg*0.3*lm*(1-Math.min(0.6,S.beceri.taktik/1000))*(1-Math.min(0.2,zirh()/190))*(A==='gecit'?0.85:1)*F);
 const once=sv.dusman.sayi;sv.dusman.sayi=Math.max(0,sv.dusman.sayi-dk);const kb=askerKayipSv(Math.min(bk,S.asker.sayi));
 const iyi=m>=1.7,kotu=m<=0.7;
 sv.dmoral=clamp(sv.dmoral-(dk/Math.max(1,once))*90*(0.55+0.45*F)-(iyi?14:kotu?-4:3)*F,0,100);
 S.asker.moral=clamp(S.asker.moral+(iyi?8:kotu?-8:0)*F-(kb/Math.max(1,S.asker.sayi+kb))*60*(0.55+0.45*F),0,100);
 const metin=iyi?`${ad} tam yerinde! ${DNIYET[n].kisa} çöktü.`:kotu?`${ad} ters düştü: düşman ${DNIYET[n].kisa.toLowerCase()} yaptı.`:`${ad}: çetin bir çarpışma.`;
 sv.son={k,n,dk,bk:kb,iyi,kotu,metin,id:(sv.son?sv.son.id:0)+1};sv.anim=k;sv.sonNiyet=n;sv.sonKayip=kb;sv.animN=(sv.animN||0)+1;
 sv.kayit.push(`${metin} Düşman −${dk}, sen −${kb}.`);sv.tur++;kazan('taktik',iyi?3:1);
 if(sv.kendin){S.asker.moral=clamp(S.asker.moral+3,0,100);kazan('dovus',8);if(kb>dk&&zirh()<20&&!sv.yarali){sv.yarali=true;sv.kayit.push('Göğüs göğüse çarpışmada yaralandın!');}}
 sv.faz='sonuc';
 if(sv.dusman.sayi<=0)return savasBitir('zafer');
 if(sv.dmoral<=18){sv.kayit.push(`Düşmanın morali çöktü; kalan ${sv.dusman.sayi} kişi silahını atıp kaçtı!`);return savasBitir('zafer');}
 if(S.asker.sayi<=0)return savasBitir('yenilgi');
 if(S.asker.moral<=12)return savasBitir('bozgun');
 if(sv.tur>=sv.max)return savasBitir(sv.dmoral<S.asker.moral?'zafer':'cekildi');
 savasNiyet();}
function savasEmir(i){const e=EMIRLER[i];if(!e)return;return savasEmir2(e.k==='merkez'||e.k==='okcu'||e.k==='kanat'||e.k==='yedek'||e.k==='pusu'||e.k==='cek'?e.k:'merkez');}
function kazanmaOrani(sv){const erz=(erzakGun()||0)>0;const biz=orduGucHam()*(0.5+S.asker.moral/200)*(1+S.beceri.taktik/1000)*(erz?1:0.85)+S.yoldas.length*4;const onlar=sv.dusman.sayi*0.7*(0.5+(sv.dmoral==null?65:sv.dmoral)/200)*1.15;return clamp(Math.round(biz/(biz+onlar||1)*100),1,99);}
function savasTamHTML(){const sv=S.savas,A=ARAZI[sv.arazi||'ova'],kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');
 const ds=kesif||sv.ogr?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;const p=kazanmaOrani(sv);const son=sv.faz==='sonuc'?sv.son:null;
 const bar=(v,c)=>`<span class="bar"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></span>`;
 const N=DNIYET[sv.gorunen||sv.niyet];
 const ust=`<div class="svust"><div><b>🛡 Sen · ${Math.floor(S.asker.sayi)}</b>${bar(S.asker.moral,S.asker.moral<30?'var(--red)':'#5a9ad8')}<small>moral ${Math.round(S.asker.moral)}</small></div><div class="svoran"><b>%${p}</b><small>kazanma</small></div><div><b>${esc(sv.dusman.ad)} · ${ds} ⚔</b>${bar(sv.dmoral,sv.dmoral<30?'#e8c25a':'#c0502a')}<small>moral ${Math.round(sv.dmoral)} · 18'de bozulur</small></div></div>`;
 const niyet=son?`<div class="dmesaj ${son.iyi?'vur':son.kotu?'yedi':'bos'}">${esc(son.metin)}</div>`:`<div class="svniyet"><span class="svni">${N.i}</span><span>Düşman <b>${N.ad}</b>${sv.kesin?'':' <em>(keşfin kesin değil)</em>'}</span></div>`;
 const koc=sv.ogr?`<div class="kocbar">🎓 Düşmanın niyetine karşı gelen emri seç: hücuma 🛡 kalkan, oka 🐎 süvari, dolanana ⚔ merkez, siperdekine 🏹 ok. Parlayan düğme doğru karşılık.</div>`:'';
 const sahne=`<div class="svsahne ${son?'sars a-'+(son.iyi?'vur':son.kotu?'yedi':'takas'):''}" data-k="${son?son.id:''}">${savasAlaniSVG(son?sv:Object.assign({},sv,{anim:null,sonNiyet:null,sonKayip:0}),true)}${son?`<b class="dsayi vur" style="left:72%">−${son.dk}</b><b class="dsayi yedi" style="left:28%;top:40%">−${son.bk}</b>`:''}</div>`;
 const ilk=sv.tur===0?`<div class="seg svkendin"><button class="${sv.kendin?'':'on'}" data-a="kendin" data-v="0">⛺ Çadırdan yönet</button><button class="${sv.kendin?'on':''}" data-a="kendin" data-v="1">⚔ Önde savaş</button></div>`:'';
 const btn=`<div class="svbtn">${EMIR2.map(e=>`<button class="${sv.ogr&&!son&&DOGRU_KARSI[sv.niyet]===e.k?'ipucu':''}" data-a="emir2" data-k="${e.k}"><b>${e.i}</b>${e.ad}<small>${e.not}</small></button>`).join('')}</div>
 <div class="svek">${!sv.yedek?`<button class="chip" data-a="emir2" data-k="yedek">🎺 Yedeği sür<small>bir kez, +%35</small></button>`:''}${sv.arazi==='orman'&&sv.tur===0?`<button class="chip" data-a="emir2" data-k="pusu">🌲 Pusu<small>+%60</small></button>`:''}<button class="chip exit" data-a="emir2" data-k="cek">🏳 Geri çekil<small>%15 kayıp</small></button></div>`;
 return `<div class="duelfs svfs">${ust}${koc}${niyet}${sahne}${(window.bvBar&&!son)?window.bvBar(sv):''}<div class="svalt"><span>${A.ik} ${A.ad} · tur ${Math.min(sv.tur+1,sv.max)}/${sv.max}</span><span>${Object.keys(S.ordu).filter(t=>S.ordu[t]>0).map(t=>ASKERLER[t].ik+S.ordu[t]).join(' ')}</span></div>${ilk}${btn}</div>`;}
function savasSonTamHTML(){const sv=S.savas;const bs={zafer:'⚔ Zafer!',yenilgi:'Yenilgi',cekildi:'Geri çekildin',bozgun:'Bozgun!'}[sv.sonuc];
 return `<div class="duelfs svfs"><div class="dsonuc ${sv.sonuc==='zafer'?'z':'y'}"><h2>${bs}</h2><p class="dalt">${esc(sv.dusman.ad)}</p><div class="svsahne">${(window.bvCanvas?window.bvCanvas(sv):savasAlaniSVG(sv,true))}</div><div class="log">${sv.kayit.slice(-5).map(x=>`<p>${esc(x)}</p>`).join('')}</div>${sv.sonuc==='zafer'?`<p>Ganimet <b>${sv.ganimet} akçe</b> · esir <b>${sv.esir}</b> · itibar <b>+${sv.itibar}</b></p>`:''}<button class="go" data-a="savasKapat">Devam et</button></div></div>`;}

function savasHTML(){return savasTamHTML();}
function savasSonucHTML(){return savasSonTamHTML();}
/* ================= ADIM 43: ARENA MEKÂNI — turnuva, asker alımı (büyük kartlar), eğitim, dövüş ================= */
BINALAR.push({k:'arena',ad:'Arena',i:'🏟',sahne:'arena'});
SAHNE2.arena=()=>{let s=`<defs>${SH.gok('ar',['#86aed2','#c8d8e4','#f2dcb2'],250,26,34)}<linearGradient id="arz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c89a"/><stop offset="1" stop-color="#c0a070"/></linearGradient><linearGradient id="art" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4a2a"/><stop offset=".5" stop-color="#9a7046"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient></defs>`;
 s+=SH.gokCiz('ar',250,26,34)+SH.bulut(90,20,50,'#fff',.7);
 /* tribünler */
 s+=`<path d="M0 46 Q160 26 320 46 V78 Q160 60 0 78Z" fill="url(#art)"/>${Array.from({length:4},(_,i)=>`<path d="M0 ${52+i*7} Q160 ${33+i*7} 320 ${52+i*7}" stroke="#3a2410" stroke-width=".8" fill="none" opacity=".6"/>`).join('')}`;
 s+=Array.from({length:60},(_,i)=>{const x=4+i*5.3,row=i%4,y=50+row*7-Math.sin(x/320*Math.PI)*18+((i*7)%3);const c=['#8a1f1f','#2a4a7a','#e8d8b0','#3a6a3a','#6a3a6a'][i%5];return `<circle cx="${x.toFixed(1)}" cy="${(y-3).toFixed(1)}" r="1.5" fill="#d8a880"/><path d="M${(x-2).toFixed(1)} ${y.toFixed(1)} q2 -3 4 0 v2 h-4Z" fill="${c}"/>`;}).join('');
 /* sancaklar */
 [30,110,210,290].forEach((x,i)=>{s+=`<path d="M${x} 64 V20" stroke="#3a2414" stroke-width="1.2"/><path class="bayrak" d="M${x} 20 Q${x+9} 17 ${x+16} 22 Q${x+9} 25 ${x+15} 30 Q${x+8} 28 ${x} 30Z" fill="${['#b3261e','#2a5a8a','#e8c25a','#2f6a4a'][i]}"/>`;});
 /* kum alan ve çit */
 s+=`<path d="M0 78 Q160 60 320 78 V140 H0Z" fill="url(#arz)"/>${Array.from({length:30},(_,i)=>`<ellipse cx="${(i*41)%320}" cy="${88+(i*13)%48}" rx="${3+(i%3)}" ry="1" fill="#a88a5a" opacity=".35"/>`).join('')}<path d="M0 80 Q160 62 320 80" stroke="#5a3a1e" stroke-width="3" fill="none"/>${Array.from({length:22},(_,i)=>{const x=i*15+4,y=80-Math.sin(x/320*Math.PI)*18;return `<path d="M${x} ${y.toFixed(1)} v8" stroke="#4a2c14" stroke-width="2.2" stroke-linecap="round"/>`;}).join('')}`;
 /* iki pehlivan */
 const d=(x,r,yon)=>`<g transform="translate(${x} 120) scale(${yon} 1)"><ellipse cx="0" cy="0" rx="10" ry="2.4" fill="#000" opacity=".25"/><path d="M-3 0 l1 -12 M3 0 l-1 -12" stroke="#3a2414" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 -12 Q-6 -26 0 -28 Q6 -26 5 -12Z" fill="${r}"/><circle cx="0" cy="-31" r="3.6" fill="#d8a880"/><ellipse cx="0" cy="-33.6" rx="4" ry="2.4" fill="#f2ece0"/><path d="M4 -22 L16 -34" stroke="#d8dde2" stroke-width="1.6" stroke-linecap="round"/><path d="M4 -22 L6 -20" stroke="#5a3a1e" stroke-width="2"/><ellipse cx="-5" cy="-19" rx="3.4" ry="5" fill="#8a6a3a" stroke="#4a2c14" stroke-width=".6"/></g>`;
 s+=`<path d="M154 92 l6 -4 l-2 6 l6 -2" stroke="#fff6c0" stroke-width="1.4" fill="none" opacity=".9"/>`;
 return s;};
/* ---------- turnuvalar ---------- */
function turnuvalar(d){d=d==null?Math.floor(S.gun/30):d;const L=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=2).sort();const out=[];const h=hsh('trn'+d);
 for(let i=0;i<5&&out.length<4;i++){const c=L[(h>>>(i*5))%L.length];if(out.some(x=>x.c===c))continue;const bas=d*30+((h>>>(i*3))%10),bit=bas+12+((h>>>(i*4))%6);out.push({c,bas,bit,d,silah:['kılıç','gürz','mızrak','kılıç ve kalkan'][(h>>>(i*2))%4]});}
 return out;}
function turnuvaBurada(c){c=c||S.sehir;return turnuvalar().find(t=>t.c===c&&S.gun>=t.bas&&S.gun<=t.bit);}
function turnuvaHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva,mesgul=!!S.aktif,b=CITY_EK[c].b,gir=15*b;
 let h='';
 if(T&&T.c===c&&!T.bitti){const tur=['Çeyrek final','Yarı final','Final'][T.tur];h=`<div class="sec trnaktif"><h4>🏆 ${CITIES[c].ad} turnuvası · ${tur}</h4><p>Sıradaki rakibin: <b>${esc(T.rakip[T.tur])}</b>.</p><button class="go" data-a="turnuvaTur" ${mesgul?'disabled':''}>⚔ ${tur} dövüşüne çık</button><button class="chip exit" data-a="turnuvaBirak">Turnuvadan çekil</button></div>`;}
 else if(t){const kat=(S.turnuvaKatil||{})[c+'_'+t.d];h=`<div class="sec trnaktif"><h4>🏆 ${CITIES[c].ad} ${t.silah} turnuvası</h4><p>Meydan kalabalık; davullar çalıyor. Üç tur düello var: çeyrek final, yarı final ve final.</p><p class="note">Ödüller: çeyrek finali geçmek nam +15, yarı finali geçmek nam +40, şampiyonluk <b>nam +${90+40*b}</b> ve <b>${60*b} akçe</b>. Giriş ${gir} akçe.</p><button class="go" data-a="turnuvaGir" ${kat||mesgul||S.para<gir?'disabled':''}>${kat?'Bu turnuvaya zaten katıldın':'🏆 Turnuvaya yazıl · '+gir+' akçe'}</button></div>`;}
 else h=`<div class="tx"><p>Bu ay ${CITIES[c].ad} arenasında turnuva yok. Aşağıdaki takvimden en yakın turnuvayı seç; "📍 Yol" düğmesi haritada hedefler.</p></div>`;
 return h+turnuvaListeHTML();}
function turnuvaGir(){const c=S.sehir,t=turnuvaBurada(c);if(!t)return null;const b=CITY_EK[c].b,gir=15*b;if(S.para<gir)return 'Giriş ücretine paran yetmiyor.';
 S.turnuvaKatil=S.turnuvaKatil||{};S.turnuvaKatil[c+'_'+t.d]=true;S.para-=gir;const L=kulIsim(c).a.concat(kulIsim(c).s||[]);
 S.turnuva={c,d:t.d,tur:0,bitti:false,rakip:[rnd(L)||'Pehlivan',rnd(L)||'Yiğit',(rnd(kulIsim(c).a)||'Şampiyon')+' (şampiyon)']};UI.arenaSek='turnuva';
 return `${CITIES[c].ad} turnuvasına yazıldın. Davullar senin adını duyurdu!`;}
function turnuvaTur(){const T=S.turnuva;if(!T||T.bitti)return;const b=CITY_EK[T.c].b;const P=[{h:11,e:0,s:3.8},{h:16,e:1,s:3.3},{h:26+b*2,e:3,s:2.7}][T.tur];
 duelloBaslat({tip:'turnuva',ad:T.rakip[T.tur],hasar:P.h,sure:P.s,ek:P.e,kul:SEHIR_KULTUR(T.c)});}
let ITIBAR_SERBEST=false;
function turnuvaSonuc(z){const T=S.turnuva,b=CITY_EK[T.c].b;let m;ITIBAR_SERBEST=true;
 if(!z){T.bitti=true;m=`${T.rakip[T.tur]} seni turnuvadan eledi. ${T.tur>0?'Yine de seyirci adını öğrendi.':''}`;if(T.tur>0)itibarEkle(5);kazan('dovus',10);}
 else if(T.tur<2){const n=T.tur===0?15:40;itibarEkle(n);kazan('dovus',14);T.tur++;m=`${T.rakip[T.tur-1]} yere serildi! Nam +${n}. Sıradaki tur: ${['','yarı final','final'][T.tur]}.`;}
 else{T.bitti=true;const n=90+40*b,p=60*b;itibarEkle(n);S.para+=p;kazan('dovus',24);S.kupalar=(S.kupalar||[]);S.kupalar.push({c:T.c,gun:S.gun});m=`🏆 ŞAMPİYONSUN! ${CITIES[T.c].ad} meydanı adını haykırıyor. Nam +${n}, ödül ${p} akçe.`;gunlukYaz(`${CITIES[T.c].ad} turnuvasını kazandın.`);akisEkle(`${S.ad}, ${CITIES[T.c].ad} turnuvasında şampiyon oldu.`);}
 ITIBAR_SERBEST=false;return m;}
/* ---------- asker alımı: büyük kartlar ---------- */
function askerKartSVG(t){const A=ASKERLER[t],tier=A.tier||0,renk=tier>=3?'#8a1f1f':tier>=1?'#2a4a8a':'#7a5a3a';
 return `<svg viewBox="-10 -17 22 27" class="askersvg"><ellipse cx="1" cy="7" rx="10" ry="2" fill="#000" opacity=".25"/>${askerFig(0,0,renk,A.sinif)}</svg>`;}
function askerAlHTML(){const c=S.sehir,H=havuz(c),bos=cap()-orduSay(),mesgul=!!S.aktif;const kul=SEHIR_KULTUR(c);
 const turler=Object.keys(H).filter(t=>ASKERLER[t]);
 const kart=t=>{const A=ASKERLER[t],u=birimUcret(t),n=H[t]||0,sende=S.ordu[t]||0;const ok=k=>n>=1&&bos>=1&&S.para>=u&&!mesgul;
  return `<div class="akart"><div class="akresim">${askerKartSVG(t)}${sende?`<span class="aksende">sende ${sende}</span>`:''}</div><b>${A.ad}</b><small>${A.ik} ${SINIFAD[A.sinif]} · güç ${A.guc}</small><small>günlük ${A.ucret} akçe</small><div class="akhazir">${n} kişi hazır · tanesi <b>${u}</b></div><div class="akbtn">${[1,5,10].map(k=>`<button class="mini" data-a="topla" data-k="${t}" data-n="${k}" ${ok(k)?'':'disabled'}>+${k}</button>`).join('')}</div></div>`;};
 return `<div class="tx"><p>Arenanın talimhanesinde sancağa yazılmak isteyen gençler bekliyor. Ordu sınırında <b>${bos}</b> yer var (nam arttıkça büyür). Her hafta yeni gönüllüler gelir; lordla ilişkin arttıkça hem çoğalır hem ucuzlar.</p></div><div class="akartlar">${turler.map(kart).join('')||'<p class="note">Bu hafta gönüllü kalmadı.</p>'}</div><p class="note">Köylerde de birkaç gönüllü bulunur (haritada 🌾 köylere dokun). Başkent köylerinde seçkin askerler olur.</p>`;}
/* ---------- eğitim ---------- */
function talimUcret(){return Math.max(5,orduSay()*3);}
function egitimHTML(){const mesgul=!!S.aktif,dis=mesgul?'disabled':'';const terfi=Object.keys(S.ordu).filter(t=>S.ordu[t]>0&&(ASKERLER[t].ust||[]).some(u=>terfiSayi(t,u)>0));
 return `<div class="sec"><h4>🎖 Ordunun eğitimi</h4><div class="chips"><button class="chip" data-a="talim" ${orduSay()&&S.talimGun!==S.gun&&S.para>=talimUcret()&&!mesgul?'':'disabled'}>🥁 Bir gün talim yaptır · ${talimUcret()} akçe<small>${orduSay()?'Her askere tecrübe +4. Günde bir kez.':'Önce asker al.'}</small></button>${terfi.length?`<button class="chip" data-a="sekme" data-v="ordu">⬆ Terfi edebilecek askerlerin var<small>${terfi.map(t=>ASKERLER[t].ad).join(', ')} · Ordu sekmesinde</small></button>`:''}</div></div>
 <div class="sec"><h4>🗡 Kendi eğitimin</h4><div class="chips"><button class="chip" data-a="egitim" data-k="dovus" data-n="5" ${dis}>⚔ Arena hocasından dövüş dersi · 5 puan<small>${egitimUcret('dovus',5)} akçe</small></button><button class="chip" data-a="egitim" data-k="taktik" data-n="5" ${dis}>📚 Eski bir kumandandan taktik dersi · 5 puan<small>${egitimUcret('taktik',5)} akçe · savaşta düşmanın niyetini daha doğru görürsün</small></button><button class="chip" data-a="egitim" data-k="binicilik" data-n="5" ${dis}>🐎 Binicilik dersi · 5 puan<small>${egitimUcret('binicilik',5)} akçe</small></button></div></div>`;}
function arenaPanelHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva&&S.turnuva.c===c&&!S.turnuva.bitti;
 const sk=UI.arenaSek||(t||T?'turnuva':'asker');
 const seg=[['turnuva','🏆 Turnuva'+(t?' •':'')],['asker','🧑 Asker al'],['egitim','🎖 Eğitim'],['dovus','🥊 Dövüş']];
 const ic=sk==='turnuva'?turnuvaHTML():sk==='asker'?askerAlHTML():sk==='egitim'?egitimHTML():arenaHTML();
 return `<div class="seg wrap arenasek">${seg.map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="arenaSek" data-k="${k}">${a}</button>`).join('')}</div>${ic}`;}

/* şehir ekranı sade: büyük simge döşemeleri, ayrıntı katlanır */
/* KAYIT DEFTERİ: şehir ekranına buton ekleyen modüller buraya fonksiyon ekler: SEHIR_EK.push(c=>'<button class="tile"...>') */
const SEHIR_EK=[];function tileSuz(h){if(!window.__tileAcik)return h;return h.replace(/<button class="tile[^"]*"[^>]*>[\s\S]*?<\/button>/g,m=>{const b=m.match(/data-b="([^"]+)"/),k=b?b[1]:(/data-a="dunyayaCik"/.test(m)?'harita':null);return k&&!window.__tileAcik(k)?'':m;});}
function sehirEkTiles(){let h='';for(const f of SEHIR_EK){try{h+=f(S.sehir)||'';}catch(e){if(window.console)console.error('SEHIR_EK',e);}}return h;}
function sehirHTML(){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';const trn=turnuvaBurada(c);
 const T=(k,i,ad,alt,ek)=>`<button class="tile${ek&&ek.vurgu?' vurgu':''}" ${ek&&ek.a?`data-a="${ek.a}"`:`data-b="${k}"`} ${ek&&ek.v?`data-k="${ek.v}"`:''} ${dis}><span class="ti">${i}</span><b>${ad}</b>${alt?`<small>${alt}</small>`:''}</button>`;
 let t=T('pazar','⚖','Pazar','al, sat')+T('arena','🏟','Arena',trn?'🏆 turnuva var!':'asker, turnuva',{vurgu:!!trn})+T('han','🏚','Han','dinlen, yoldaş');
 t+=T('lord',sahipOf(c)==='oyuncu'?'👑':'🏛',sahipOf(c)==='oyuncu'?'Sarayın':'Saray',sahipOf(c)==='oyuncu'?'şehrini yönet':CITY_EK[c].unvan);
 if(acik('tuccar'))t+=T('tuccar','🧳','Tüccar',acik('kervan')?'terzi, kervan':'terzi, sohbet');
 if(acik('demirci'))t+=T('demirci','⚒','Demirci','silah, zırh');
 t+=T('atolye','🏗','Atölye',S.atolyeler.some(a=>a.sehir===c)?'atölyen var':'iş, atölye');
 if(acik('mekan'))t+=mekanlar(c).map(m=>T(m.k,m.i,m.ad.length>14?m.genel:m.ad,'')).join('');
 if(acik('emlak'))t+=T('mulk','🏡','Mülk','çiftlik, maden');
 t+=T('kapi','🗺','Harita','şehirden çık',{a:'dunyayaCik'});
 const ekstra=kilitIpucuHTML('carsi')+kilitIpucuHTML('saray')+(acik('mekan')?'':kilitIpucuHTML('mekan'));

 return `<div class="win"><h3>❖ ${CITIES[c].ad}</h3>${sehirSVG(c)}${sonHTML()}<div class="tiles sehirtiles">${tileSuz(t+sehirEkTiles())}</div>${ekstra?`<div class="chips">${ekstra}</div>`:''}
 <details class="sehirbilgi"><summary>ℹ ${CITIES[c].ad} hakkında</summary>${kulOzHTML(c)}${sehirOzetHTML(c)}<div class="tx">${sehirMetni()}</div></details></div>`;}

/* ================= ADIM 44: HARİTADA DOLAŞAN HAYDUT ÇETELERİ — küçük, orta, büyük ================= */
YER_IK.cete='🏴';YER_TUR_AD.cete='Haydut çetesi';
function ceteBoy(){const r=Math.random();return r<0.5?5+Math.floor(Math.random()*8):r<0.85?13+Math.floor(Math.random()*18):31+Math.floor(Math.random()*30);}
function ceteYeni(yakin,kucuk){const Ls=Object.keys(CITIES);for(let deneme=0;deneme<30;deneme++){const c=yakin&&deneme<20?yakin:rnd(Ls),A=CITIES[c],a=Math.random()*6.283,d=4+Math.random()*7;const x=clamp(A.x+Math.cos(a)*d,8,312),y=clamp(A.y+Math.sin(a)*d*0.85,22,184);
  if(typeof denizde==='function'&&denizde(x,y))continue;
  const id='cete_'+(S.ceteSay=(S.ceteSay||0)+1);return {id,c,x:+x.toFixed(2),y:+y.toFixed(2),sayi:kucuk?5+Math.floor(Math.random()*6):ceteBoy(),ad:rnd(haydutAdlar()),dog:S.gun,omur:35+Math.floor(Math.random()*30)};}
 return null;}
function ceteSenkron(){if(!S)return;S.ceteler=S.ceteler||[];Object.keys(YER).filter(k=>k.startsWith('cete_')&&!S.ceteler.some(c=>c.id===k)&&!(S.aktif&&S.aktif.yer===k)&&!(S.yerOlay&&S.yerOlay.id===k)).forEach(k=>delete YER[k]);
 S.ceteler.forEach(C=>{YER[C.id]={id:C.id,c:C.c,x:C.x,y:C.y,tur:'cete',ad:C.ad+' çetesi',sayi:C.sayi,olu:!!C.olu};});}
function ceteGun(){if(!S||S.ekran!=='oyun')return;S.ceteler=S.ceteler||[];const hedefte=id=>(S.aktif&&S.aktif.yer===id)||S.hedefYer===id||(S.yerOlay&&S.yerOlay.id===id);
 if(!S.ceteIlk){S.ceteIlk=true;for(let i=0;i<3;i++){const C=ceteYeni(S.sehir,true);if(C)S.ceteler.push(C);}}
 S.ceteler=S.ceteler.filter(C=>hedefte(C.id)||(!C.olu&&S.gun-C.dog<C.omur));
 S.ceteler.forEach(C=>{if(hedefte(C.id))return;if(Math.random()<0.25){const a=Math.random()*6.283,nx=clamp(C.x+Math.cos(a)*1.2,8,312),ny=clamp(C.y+Math.sin(a)*1.2,22,184);if(!(typeof denizde==='function'&&denizde(nx,ny))){C.x=+nx.toFixed(2);C.y=+ny.toFixed(2);}}if(Math.random()<0.03&&C.sayi<60)C.sayi+=1+Math.floor(Math.random()*3);});
 while(S.ceteler.filter(C=>!C.olu).length<18){const kucukYakin=S.ceteler.filter(C=>!C.olu&&C.sayi<=12&&Math.hypot(C.x-CITIES[S.sehir].x,C.y-CITIES[S.sehir].y)<16).length<2;const C=ceteYeni(kucukYakin?S.sehir:null,kucukYakin);if(!C)break;S.ceteler.push(C);}
 ceteSenkron();}
function ceteSil(id){(S.ceteler||[]).forEach(C=>{if(C.id===id)C.olu=true;});if(S.hedefYer===id)S.hedefYer=null;ceteSenkron();}
function ceteGoster(C){const kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');return kesif?String(C.sayi):'~'+Math.max(5,Math.round(C.sayi/5)*5);}
function ceteSimge(Y){const x=Y.x,y=Y.y,f=n=>(+n).toFixed(2),n=Y.sayi,boy=n<=12?0.8:n<=30?1:1.25,renk=n<=12?'#c8a040':n<=30?'#d06a2a':'#c0281e';
 return `<g transform="translate(${f(x)} ${f(y)}) scale(${boy})"><ellipse cx=".3" cy="1.2" rx="2.6" ry=".7" fill="#1a0e04" opacity=".35"/>${[-1.1,0,1.1].map((dx,i)=>`<ellipse cx="${dx}" cy="${i===1?-.2:.2}" rx=".42" ry=".6" fill="#2a1a10"/><circle cx="${dx}" cy="${i===1?-1:-.6}" r=".3" fill="#d8a880"/>`).join('')}<path d="M1.5 .6 V-3" stroke="#2a1a0e" stroke-width=".18"/><path d="M1.5 -3 Q2.4 -3.3 3.2 -2.8 Q2.5 -2.5 3 -2 Q2.2 -2.2 1.5 -2Z" fill="${renk}"/></g><g transform="translate(${f(x-2.2)} ${f(y-2.6)})"><circle r="1.25" fill="${renk}" stroke="#1a0e04" stroke-width=".18"/><text y=".45" text-anchor="middle" font-size="1.25" font-weight="bold" fill="#fff" font-family="Georgia,serif">${n<=12?'S':n<=30?'O':'B'}</text></g>`;}

HIKAYE.forEach((H,i)=>{if(H.kart&&H.kart.length>=2&&!H.kart.some(t=>t.startsWith('—')))H.kart.splice(1,0,['— Yine sen... Kimsin, neden hep rüyama giriyorsun?','— Ne yapmamı istiyorsun benden?','— Bunu nasıl başarırım?','— Bu yolun sonu nereye çıkıyor?'][i%4]);});
/* ================= ADIM 45: ENERJİ, SİLAHSIZ DÜELLO, YENİ DEMİRHANE ================= */
const ENERJI={kilic:35,calis:25,duello:15,turnuva:20,egitim:10,savas:20,talim:5};
function enerji(){if(!S)return 100;if(S.enerji==null)S.enerji=100;return S.enerji;}
function enerjiHarca(k,m){const n=ENERJI[k]||0;if(enerji()<n){toast(`Enerjin bitmiş (${Math.round(enerji())}/${n}). Git, handa bir gece dinlen.`);return false;}S.enerji=Math.max(0,enerji()-n);return true;}
function enerjiYenile(n){S.enerji=Math.min(100,enerji()+n);}
function silahsiz(){return !S.donanim||!S.donanim.silah;}
/* demirhane: çalışan usta, körük, kızgın demir, kıvılcım */
function dovmeHTML(){const a=S.aktif,T=SILAHLAR[a.silah];const f=n=>(+n).toFixed(1);
 const kiv=Array.from({length:12},(_,i)=>{const an=-0.3-Math.PI*((i*37)%100)/100*0.9,d=14+(i*7)%18;return `<circle class="kv2" style="--x:${f(Math.cos(an)*d)}px;--y:${f(Math.sin(an)*d)}px;animation-delay:${(0.42+(i%4)*0.02).toFixed(2)}s" cx="168" cy="112" r="${i%3?0.9:1.4}" fill="${i%3?'#ffd27a':'#ff8a3a'}"/>`;}).join('');
 const sv=`<svg viewBox="0 0 320 180" class="ocak2"><defs>
 <radialGradient id="o2g" cx=".22" cy=".72" r=".75"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".85"/><stop offset=".45" stop-color="#c84a1a" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <linearGradient id="o2d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a14"/><stop offset="1" stop-color="#0c0806"/></linearGradient>
 <linearGradient id="o2k" x1="0" x2="1"><stop offset="0" stop-color="#fff6c0"/><stop offset=".45" stop-color="#ffb04a"/><stop offset="1" stop-color="#c8281e"/></linearGradient>
 <linearGradient id="o2o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7078"/><stop offset=".4" stop-color="#3e444c"/><stop offset="1" stop-color="#1e2228"/></linearGradient>
 <radialGradient id="o2a"><stop offset="0" stop-color="#fff2a0"/><stop offset=".4" stop-color="#ff8a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff4a00" stop-opacity="0"/></radialGradient>
 <linearGradient id="o2t" x1="0" x2="1"><stop offset="0" stop-color="#3a2818"/><stop offset=".5" stop-color="#6a4a2a"/><stop offset="1" stop-color="#2a1a0e"/></linearGradient></defs>
 <rect width="320" height="180" fill="url(#o2d)"/>${Array.from({length:6},(_,i)=>`<path d="M${i*60} 0 V150" stroke="#1a120c" stroke-width="5"/>`).join('')}
 <rect width="320" height="180" fill="url(#o2g)" class="harl"/>
 <g transform="translate(18 0)"><path d="M0 156 V84 Q0 62 36 58 Q72 62 72 84 V156Z" fill="#4a3a2e"/>${Array.from({length:6},(_,i)=>`<path d="M0 ${92+i*11} H72" stroke="#2a1e16" stroke-width=".8"/>`).join('')}<path d="M14 156 V104 Q14 88 36 86 Q58 88 58 104 V156Z" fill="#1a0c06"/>
  <path class="alev a1" d="M20 156 Q22 128 30 136 Q32 112 38 126 Q44 108 46 130 Q52 122 52 156Z" fill="#ff7a1a"/><path class="alev a2" d="M26 156 Q28 138 34 142 Q37 126 41 140 Q46 134 46 156Z" fill="#ffd060"/>
  <rect x="26" y="10" width="20" height="50" fill="#2e241c"/><g class="duman d1" opacity=".35"><path d="M36 8 q-5 -8 2 -14 q6 -6 0 -14" stroke="#8a8078" stroke-width="5" fill="none"/></g></g>
 <g class="korukg"><path d="M96 150 L120 136 L124 146 L100 160Z" fill="#6a4a2a"/><path class="koruk" d="M100 132 Q88 140 92 152 L118 140 Q114 128 100 132Z" fill="#8a5a32" stroke="#3a2410" stroke-width=".8"/></g>
 <ellipse cx="170" cy="164" rx="70" ry="6" fill="#000" opacity=".45"/>
 <path d="M150 162 L156 132 H184 L190 162Z" fill="url(#o2t)"/>
 <path d="M126 118 Q128 112 140 112 H206 Q214 112 214 118 L206 124 H180 V132 H160 V124 H140 Q128 124 126 118Z" fill="url(#o2o)"/><path d="M126 118 Q116 116 110 120 Q118 122 128 122Z" fill="#3e444c"/><path d="M140 113 H204" stroke="#9aa2aa" stroke-width="1"/>
 <rect x="146" y="108.5" width="52" height="4" rx="2" fill="url(#o2k)" class="parla"/><circle cx="168" cy="110" r="10" fill="url(#o2a)" class="harl"/><path d="M198 110 H228" stroke="#4a3018" stroke-width="2.4" stroke-linecap="round"/>
 ${kiv}
 <g class="usta"><path d="M238 164 L242 132 M252 164 L250 132" stroke="#2a1a10" stroke-width="5" stroke-linecap="round"/><path d="M232 134 Q230 100 246 94 Q262 100 260 134Z" fill="#5a3a22"/><path d="M236 108 Q246 104 256 108 L258 134 H234Z" fill="#7a5030"/><circle cx="246" cy="86" r="8" fill="#c89070"/><path d="M238 82 Q246 72 254 82Z" fill="#2a1a10"/><path d="M240 92 Q246 98 252 92 Q250 100 246 101 Q242 100 240 92Z" fill="#3a2414"/>
  <g class="cekic2"><path d="M238 104 Q214 98 196 100" stroke="#c89070" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M200 104 L184 86" stroke="#5a3a1e" stroke-width="3" stroke-linecap="round"/><rect x="176" y="80" width="16" height="9" rx="1.5" fill="#5a6068" transform="rotate(-48 184 84)"/></g></g>
 <rect y="160" width="320" height="20" fill="#1e1610"/>${Array.from({length:5},(_,i)=>`<rect x="${268+(i%2)*10}" y="${40+i*14}" width="3" height="12" fill="#6a7078"/>`).join('')}<path d="M262 40 H300" stroke="#3a2a1a" stroke-width="3"/>
 <ellipse cx="290" cy="158" rx="16" ry="5" fill="#1a3a4a"/><ellipse cx="290" cy="157" rx="12" ry="3" fill="#2a5a6a"/></svg>`;
 return `<div class="win"><h3>❖ Örs başında · ${a.maden?MADEN[a.maden].on:''}${T.ad}</h3>${sv}
 <div class="tx"><p id="dovmeFaz">${dovmeFaz(a)}</p><p class="muted">Zanaatın yükseldikçe iş kısalır ve kalite artar. Dövmek yorar: bitince handa dinlenmen gerekebilir.</p></div></div>`;}

/* ================= ADIM 46: KİTAPLAR, TAKTİK BİLGİSİ, GANİMET, TURNUVA ÖDÜL/BAHİS/İLİŞKİ, HUZURDA SİYASET ================= */
const KITAPLAR={
 vegetius:{ad:'Askerlik Sanatı',yazar:'Vegetius',b:{taktik:60},gun:4,f:220,kul:['alm','ven','ita','fra','leh'],ik:'📕'},
 makyavel:{ad:'Savaş Sanatı (1521)',yazar:'Machiavelli',b:{taktik:90},gun:5,f:380,kul:['ven','ita','fra'],ik:'📘'},
 taktika:{ad:'Taktika',yazar:'İmparator Leon',b:{taktik:50},gun:4,f:240,kul:['osm','ven','mos'],ik:'📗'},
 iskender:{ad:'İskendernâme',yazar:'Ahmedî',b:{taktik:25,hitabet:15},gun:3,f:140,kul:['osm','saf','kir'],ik:'📙'},
 tevarih:{ad:'Tevârîh-i Âl-i Osman',yazar:'Âşıkpaşazâde',b:{bilgi:40,taktik:20},gun:4,f:180,kul:['osm'],ik:'📜'},
 kabus:{ad:'Kâbusnâme',yazar:'Keykâvus',b:{hitabet:40},gun:3,f:120,kul:['osm','saf','kir'],ik:'📒'},
 siyasetname:{ad:'Siyasetnâme',yazar:'Nizâmülmülk',b:{siyaset:60},gun:4,f:260,kul:['osm','saf'],ik:'📕'},
 kutadgu:{ad:'Kutadgu Bilig',yazar:'Yusuf Has Hâcib',b:{siyaset:40,bilgi:20},gun:4,f:200,kul:['osm','kir','saf'],ik:'📗'},
 mukaddime:{ad:'Mukaddime',yazar:'İbn Haldun',b:{siyaset:40,bilgi:40},gun:6,f:420,kul:['osm','saf'],ik:'📘'},
 bahriye:{ad:'Kitâb-ı Bahriye',yazar:'Pîrî Reis',b:{bilgi:60},gun:5,f:300,kul:['osm','ven'],ik:'🗺'},
 pacioli:{ad:'Summa de Arithmetica',yazar:'Luca Pacioli',b:{ticaret:60},gun:4,f:260,kul:['ven','ita','alm','fra'],ik:'📒'},
 furusiyye:{ad:'Furûsiyye Risalesi',yazar:'Memlûk binicileri',b:{binicilik:50,dovus:20},gun:4,f:220,kul:['osm','kir','saf'],ik:'📙'},
 prens:{ad:'Hükümdar (Il Principe)',yazar:'Machiavelli',b:{siyaset:70},gun:4,f:340,kul:['ven','ita','fra','alm'],ik:'📕'}};
for(const k in KITAPLAR)KITAPLAR[k].f=Math.round(KITAPLAR[k].f*2.2);
function sahafKitaplari(c){const kul=SEHIR_KULTUR(c),d=Math.floor(S.gun/75);return Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].kul.includes(kul)&&hsh(c+k+d)%100<(KITAPLAR[k].f>=700?14:24)).slice(0,2);}
function kitapNot(K){return Object.entries(K.b).map(([k,v])=>`${SKAD(k)} +${v}`).join(', ');}
function sahafHTML(){const c=S.sehir,mesgul=!!S.aktif;S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];const L=sahafKitaplari(c);
 const satir=k=>{const K=KITAPLAR[k],var_=S.kitaplar.includes(k),ok=S.okunan.includes(k);if(!K)return "";return `<div class="kitap"><span class="kik">${K.ik}</span><span><b>${K.ad}</b><small>${K.yazar} · ${kitapNot(K)} · ${K.gun} günde okunur</small></span>${ok?'<span class="tag">okundu</span>':var_?`<button class="mini" data-a="kitapOku" data-k="${k}" ${mesgul?'disabled':''}>📖 Oku</button>`:`<button class="mini" data-a="kitapAl" data-k="${k}" ${S.para>=K.f&&!mesgul?'':'disabled'}>${K.f} akçe</button>`}</div>`;};
 const benim=S.kitaplar.filter(k=>!S.okunan.includes(k)&&!L.includes(k));
 return `<div class="tx"><p>Sahafın tozlu raflarında elyazması kitaplar. Taktik, siyaset ve hitabet ancak okuyarak ya da bir ustadan ders alarak öğrenilir; savaş meydanı ancak bildiğini pekiştirir.</p></div><div class="sec">${L.length?L.map(satir).join(''):'<p class="note">Sahafın rafları bu sefer boş. Değerli yazma eserler çok nadir bulunur; bir ay sonra ya da başka şehirde dene. Âlimler ve hükümdarlar bazen kitap hediye eder.</p>'}</div>${benim.length?`<div class="sec"><h4>📚 Okunmamış kitapların</h4>${benim.map(satir).join('')}</div>`:''}`;}
function kitapBitir(k){const K=KITAPLAR[k];S.okunan=S.okunan||[];if(!S.okunan.includes(k))S.okunan.push(k);for(const b in K.b)beceriArt(b,K.b[b]);enerjiYenile(30);return `${K.yazar}, ${K.ad} kitabını bitirdin: ${kitapNot(K)}.`;}
/* taktik bilgisi savaşta */
const EMIR_TAKTIK={kalkan:0,merkez:0,okcu:30,kanat:80,yedek:50,pusu:120};
function savasNiyetDogruluk(){return Math.min(0.95,0.5+S.beceri.taktik/1000*0.9+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.05:0)+(S.savas&&S.savas.ogr?1:0));}
function niyetKor(sv){return S.beceri.taktik<40&&!(sv&&sv.ogr);}
/* ganimet */
function ganimetUret(n){const L=[];const r=()=>Math.random();
 const sil=Math.min(4,Math.floor(n/10)+(r()<0.5?1:0));for(let i=0;i<sil;i++){const t=rnd(['kilic','balta','mizrak','pala','gurz','yay']);const w={t,q:Math.round(18+r()*35)};S.kiliclar.push(w);L.push(`🗡 ${silahAd(w)}`);}
 if(r()<Math.min(0.9,0.25+n/40)){const z=rnd(['deribas','kece','migfer','zincir'].filter(k=>ZIRHLAR[k]));if(z){S.canta.push(z);L.push(`🛡 ${ZIRHLAR[z].ad}`);}}
 const at=Math.floor(n/15)+(r()<0.3?1:0);if(at){S.stok.binek=(S.stok.binek||0)+at;L.push(`🐎 ${at} binek atı`);}
 const mal=rnd(['deri','kumas','sarap','tuz','yun'].filter(g=>MALLAR[g]));const mn=Math.max(1,Math.round(n/6));S.stok[mal]=(S.stok[mal]||0)+mn;maliyetEkle(mal,mn,0);L.push(`${MALLAR[mal].ad} ×${mn}`);
 if(n>=30&&r()<0.35){S.stok.mucevher=(S.stok.mucevher||0)+1;L.push('💎 Mücevher');}
 return L;}
/* turnuva ödülleri ve bahis */
const TRN_ODUL={para:{ad:'ağır bir kese',i:'💰'},at:{ad:'cins bir Arap atı',i:'🐎'},zirh:{ad:'işlemeli zırh',i:'🛡'},silah:{ad:'usta işi kılıç',i:'⚔'},mucevher:{ad:'mücevher kakmalı kupa',i:'💎'}};
function trnOdulTur(t){return Object.keys(TRN_ODUL)[hsh('odul'+t.c+t.d)%5];}
function trnOdulVer(t,b){const tr=trnOdulTur(t);let m;
 if(tr==='para'){const p=60*b;S.para+=p;m=`${p} akçelik ağır bir kese`;}
 else if(tr==='at'){S.stok.binek=(S.stok.binek||0)+1;S.para+=30*b;m=`cins bir Arap atı ve ${30*b} akçe`;}
 else if(tr==='zirh'){const z=b>=3?'zincir':'migfer';S.canta.push(z);S.para+=30*b;m=`${ZIRHLAR[z].ad} ve ${30*b} akçe`;}
 else if(tr==='silah'){const w={t:rnd(['kilic','pala','yatagan']),q:72+Math.floor(Math.random()*20)};S.kiliclar.push(w);S.para+=30*b;m=`${silahAd(w)} ve ${30*b} akçe`;}
 else{S.stok.mucevher=(S.stok.mucevher||0)+2;S.para+=30*b;m=`mücevher kakmalı bir kupa (2 mücevher) ve ${30*b} akçe`;}
 return m;}
const BAHIS_ORAN=[1.3,1.5,1.8];
function bahisHTML(){const T=S.turnuva;if(!T||T.bitti)return '';const o=BAHIS_ORAN[T.tur];
 return T.bahis?`<p class="note">🎲 Bu tura kendine ${T.bahis} akçe yatırdın (kazanırsan ${Math.round(T.bahis*o)}).</p>`:`<div class="chips bahis">${[20,50,100].map(n=>`<button class="chip" data-a="bahis" data-n="${n}" ${S.para>=n?'':'disabled'}>🎲 Kendine ${n} akçe yatır<small>kazanırsan ${Math.round(n*o)} · oran ×${o}</small></button>`).join('')}</div>`;}
function bahisSonuc(z){const T=S.turnuva;if(!T||!T.bahis)return '';const b=T.bahis;T.bahis=0;if(z){const p=Math.round(b*BAHIS_ORAN[T.tur]);S.para+=p;return ` Bahisçiden ${p} akçe aldın.`;}return ` Bahse yatırdığın ${b} akçe gitti.`;}
function turnuvaIliski(c,final){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+(final?12:4),0,100);if(final){S.taninan=S.taninan||{};S.taninan[c]=S.gun;(S.kisiler||[]).filter(k=>k.sehir===c).forEach(k=>{k.gonul=clamp((k.gonul||0)+(k.id===S.turnuvaAdak?25:6),0,100);});}}
/* huzurda siyaset */
function huzurSoru(c){const ak0=(S.akis||[]).find(x=>x.t!=='oyuncu'&&S.gun-x.gun<40&&x.m&&x.m.length<140);const K0=komsular(c).filter(k=>!DENIZ_YOL.includes(yolAnahtar(c,k)));const tip=rnd(['pahali','pahali'].concat(K0.length>=3?['yol','yol']:[],ak0?['dunya']:[]));let soru,sec=[];
 if(tip==='pahali'){const L=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='yemek'||MALLAR[g].kat==='ham').map(g=>[g,fiyat(c,g)/MALLAR[g].b]).sort((a,b)=>b[1]-a[1]);
  soru='"Halk çarşıdan şikâyetçi. Söyle bakalım, en çok neyin pahalılığından yakınıyorlar?"';const d=L[0][0];const y=L.slice(-6).map(x=>x[0]).sort(()=>Math.random()-0.5).slice(0,2);
  sec=[{m:`${MALLAR[d].ad} çok pahalandı, efendim.`,d:true},...y.map(g=>({m:`${MALLAR[g].ad} fiyatından yakınıyorlar.`,d:false}))];}
 else if(tip==='yol'){const K=komsular(c).filter(k=>!DENIZ_YOL.includes(yolAnahtar(c,k)));const h=K.filter(k=>yolHaydutlu(c,k));
  soru='"Kervanlar tedirgin. Yollarda ne duydun? Hangi yol tehlikeli?"';const d=h[0];const y=K.filter(k=>k!==d).slice(0,2);
  sec=d?[{m:`${CITIES[d].ad} yolunda haydutlar pusuda.`,d:true},...y.map(k=>({m:`${CITIES[k].ad} yolu tehlikeli.`,d:false}))]:[{m:'Yollar şimdilik güvenli, efendim.',d:true},...y.map(k=>({m:`${CITIES[k].ad} yolu haydut dolu.`,d:false}))];}
 else{const ak=ak0;soru='"Uzak memleketlerden ne haber? Dünyada neler oluyor?"';
  const sahte=[`Venedik ile Osmanlı arasında barış imzalandı.`,`Moskova'da çar öldü, taht boş kaldı.`,`Kırım hanı İran'a sefere çıktı.`,`Viyana'yı veba kırıp geçiyor.`,`Fransa kralı Alman imparatoruyla ittifak yaptı.`].sort(()=>Math.random()-0.5).slice(0,2);
  sec=[{m:ak.m.replace(/<[^>]+>/g,''),d:true},...sahte.map(m=>({m,d:false}))];}
 return {c,tip,soru,sec:sec.sort(()=>Math.random()-0.5)};}
function huzurBiliyor(c,tip){const g=S.gun;return (tip==='pahali'&&S.fiyatDefteri&&S.fiyatDefteri[c]&&g-S.fiyatDefteri[c].gun<=3)||((tip==='yol'||tip==='dunya')&&((S.hanciGun&&g-(S.hanciGun[c]??-99)<=7)||(S.sohbetGun&&g-(S.sohbetGun[c]??-99)<=7)));}
function huzurHTML(){const H=S.huzur,c=S.sehir;if(!H||H.c!==c)return '';const sy=S.beceri.siyaset,bil=huzurBiliyor(c,H.tip);
 let sec=H.sec.map((x,i)=>({...x,i}));if(sy>=60&&!H.cevap){const y=sec.find(x=>!x.d);sec=sec.filter(x=>x!==y);}
 const ipucu=!H.cevap&&(sy>=150||bil);
 return `<div class="sec huzur">${diyalogHTML(portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:H.cevap?(H.cevap.d?'mutlu':'kizgin'):'notr',konusuyor:true,uid:'hz'}),CITY_EK[c].lord,CITY_EK[c].unvan,H.cevap?esc(H.cevap.tepki):H.soru,'o')}
 ${H.cevap?`<div class="chips"><button class="go" data-a="huzurKapat">Huzurdan çekil</button></div>`:`<p class="note">${bil?'💡 Halkın durumunu biliyorsun; doğru cevap belli.':'⚠ Şehrin derdini bilmiyorsun. Önce pazara, hancıya ya da tüccara uğrasaydın emin olurdun; yanlış söz ilişkini bozar.'}${sy>=60?' · Siyaset becerin bir yanlışı eledi.':''}</p>${(!bil&&!H.tahmin)?`<div class="chips"><button class="chip" data-a="huzurKapat">🍺 Önce hancıya, pazara uğrayıp öğreneyim<small>huzurdan çekil</small></button><button class="chip" data-hzt="${c}">🤞 Bilmeden tahmin et<small>yanlışsa ilişki bozulur</small></button></div>`:`<div class="chips">${sec.map(x=>`<button class="chip ${ipucu&&x.d?'ipucu':''}" data-a="huzurCevap" data-i="${x.i}">💬 ${esc(x.m)}</button>`).join('')}</div>`}`}</div>`;}
function huzurCevap(i){const H=S.huzur,c=S.sehir;const x=H.sec[i];if(!x||H.cevap)return;S.kabulGun[c]=S.gun;
 if(x.d){const n=6+Math.round(kiyHit()/4);S.lordIliski[c]=clamp((S.lordIliski[c]||0)+n,0,100);kazan('siyaset',12);itibarEkle(3);H.cevap={d:true,tepki:`"Doğru söylüyorsun. Gözün kulağın açık, bu iyi." (İlişki +${n})`};}
 else{S.lordIliski[c]=clamp((S.lordIliski[c]||0)-4,0,100);kazan('siyaset',3);H.cevap={d:false,tepki:'"Halkın derdini bilmeyen bana nasıl yol gösterecek? Boş laflarla vaktimi alma." (İlişki −4)'};}}

/* ---- savaşta kendin: arkada okçu ya da önde çarpışma ---- */
function yayVar(){const w=S.donanim&&S.donanim.silah;return !!((w&&['yay','arbalet'].includes(w.t))||S.kiliclar.some(x=>x&&['yay','arbalet'].includes(x.t)));}
function yayGuc(){const L=[S.donanim&&S.donanim.silah,...S.kiliclar].filter(x=>x&&['yay','arbalet'].includes(x.t));return L.length?Math.max(...L.map(x=>x.q||30)):0;}
function okHedefYeni(){const w=Math.round(clamp(11+S.beceri.dovus/45+yayGuc()/12,11,30));return {x:Math.round(4+Math.random()*(92-w)),w};}
function kendinSec(v){const sv=S.savas;if(!sv||sv.tur>0||sv.bitti)return;
 if(v!=='0'&&enerji()<20&&!sv.ogr){toast('Çok yorgunsun; bu savaşta ancak çadırdan yönetebilirsin.');return;}
 if(v==='2'&&!yayVar()){toast('Yayın yok. Demirciden ya da ganimetten bir yay edin.');return;}
 sv.kendin=v==='1';sv.okcuBen=v==='2';sv.okHak=sv.okcuBen?3:0;sv.okHedef=sv.okcuBen?okHedefYeni():null;sv.okSon=null;}
function savasSonKontrol(){const sv=S.savas;if(!sv||sv.bitti)return;
 if(sv.dusman.sayi<=0)return savasBitir('zafer');
 if(sv.dmoral<=18){sv.kayit.push(`Düşmanın morali çöktü; kalan ${sv.dusman.sayi} kişi silahını atıp kaçtı!`);return savasBitir('zafer');}}
function okAt(pos){const sv=S.savas;if(!sv||sv.bitti||!sv.okcuBen||sv.faz!=='sec'||!(sv.okHak>0))return;
 sv.okHak--;const H=sv.okHedef||okHedefYeni();if(pos==null||isNaN(pos))pos=Math.random()*100;
 const uz=Math.abs(pos-(H.x+H.w/2));let m,olu=0;
 if(uz<=H.w*0.2){olu=yayGuc()>=55?2:1;m=olu>1?'🎯 Tam isabet! Ok birini delip arkasındakini de düşürdü.':'🎯 Tam isabet! Bir düşman yere yığıldı.';}
 else if(uz<=H.w/2){olu=1;m='🏹 İsabet! Bir düşman yaralanıp saftan düştü.';}
 else m=rnd(['Ok bir kalkana saplandı.','Ok başlarının üstünden geçti.','Rüzgâr oku saptırdı.','Az kaldı! Ok toprağa gömüldü.']);
 olu=Math.min(olu,sv.dusman.sayi);sv.dusman.sayi-=olu;
 if(olu){sv.benOldurdum=(sv.benOldurdum||0)+olu;sv.dmoral=clamp(sv.dmoral-3*olu,0,100);S.asker.moral=clamp(S.asker.moral+1,0,100);kazan('dovus',3);sv.kayit.push(`Kendi okunla ${olu} düşman düşürdün.`);}
 sv.okSon={m,iyi:olu>0,id:(sv.okSon?sv.okSon.id:0)+1,pos:Math.round(pos)};sv.okHedef=okHedefYeni();
 savasSonKontrol();}
function meydanDuello(){const sv=S.savas;if(!sv||sv.bitti||!sv.kendin||sv.faz!=='sec'||sv.duelTur===sv.tur)return;sv.duelTur=sv.tur;
 const n=clamp(Math.round(sv.dusman.sayi/8)+2,2,4);
 duelloBaslat({tip:'meydan',ad:`${sv.dusman.ad} · ${n} nefer`,hasar:10+Math.min(10,Math.round(sv.ilk/8)),sure:3.1,ek:0,kul:'osm'});
 const d=S.duello;d.kalan=d.gerek=d.silahsiz?n*2:n;d.can=Math.max(10,Math.round(d.canMax*clamp((S.can??100)/100,0.3,1)));d.meydanN=n;}
function meydanSonuc(z,d){const sv=S.savas;if(!sv)return '';const vur=d.gerek-Math.max(0,d.kalan),olu=Math.min(sv.dusman.sayi,d.silahsiz?Math.floor(vur/2):vur);
 sv.dusman.sayi-=olu;sv.benOldurdum=(sv.benOldurdum||0)+olu;
 const kayip=Math.round((d.canMax-Math.max(0,d.can))/d.canMax*55);S.can=clamp((S.can??100)-kayip,5,100);let m;
 if(z){sv.dmoral=clamp(sv.dmoral-6-olu*3,0,100);S.asker.moral=clamp(S.asker.moral+6,0,100);kazan('dovus',10);m=`Saflara daldın ve ${olu} düşmanı kendi elinle devirdin! Askerlerin naralar atıyor.`;}
 else{sv.yarali=true;sv.kendin=false;S.asker.moral=clamp(S.asker.moral-6,0,100);kazan('dovus',4);m=`${olu?olu+' düşman devirdin ama ':''}ağır yara aldın; adamların seni saflardan çekip çadıra taşıdı.`;}
 sv.kayit.push(m);savasSonKontrol();return m;}
/* ---- savaş ekranı (taktik kilitleri, kişisel çarpışma) ---- */
function savasTamHTML(){const sv=S.savas,A=ARAZI[sv.arazi||'ova'],kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');const tk=S.beceri.taktik,kilit=k=>!sv.ogr&&(EMIR_TAKTIK[k]||0)>tk;
 const ds=kesif||sv.ogr?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;const p=kazanmaOrani(sv);const son=sv.faz==='sonuc'?sv.son:null;
 const bar=(v,c)=>`<span class="bar"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></span>`;
 const N=DNIYET[sv.gorunen||sv.niyet];
 const ust=`<div class="svust"><div><b>🛡 Sen · ${Math.floor(S.asker.sayi)}</b>${bar(S.asker.moral,S.asker.moral<30?'var(--red)':'#5a9ad8')}<small>moral ${Math.round(S.asker.moral)}</small></div><div class="svoran"><b>%${p}</b><small>kazanma</small></div><div><b>${esc(sv.dusman.ad)} · ${ds} ⚔</b>${bar(sv.dmoral,sv.dmoral<30?'#e8c25a':'#c0502a')}<small>moral ${Math.round(sv.dmoral)} · 18'de bozulur</small></div></div>`;
 const niyet=son?`<div class="dmesaj ${son.iyi?'vur':son.kotu?'yedi':'bos'}">${esc(son.metin)}</div>`:niyetKor(sv)?`<div class="svniyet kor"><span class="svni">❓</span><span>Düşmanın ne yapacağını kestiremiyorsun.<em>Niyet okumak için taktik 40 gerek (şimdi ${tk}). Sahaftan kitap al ya da arenada ders al.</em></span></div>`:`<div class="svniyet"><span class="svni">${N.i}</span><span>Düşman <b>${N.ad}</b>${sv.kesin?'':' <em>(keşfin kesin değil)</em>'}</span></div>`;
 const koc=sv.ogr?`<div class="kocbar">🎓 Düşmanın niyetine karşı gelen emri seç: hücuma 🛡 kalkan, oka 🐎 süvari, dolanana ⚔ merkez, siperdekine 🏹 ok. Parlayan düğme doğru karşılık.</div>`:'';
 const sahne=`<div class="svsahne ${son?'sars a-'+(son.iyi?'vur':son.kotu?'yedi':'takas'):''}" data-k="${son?son.id:''}">${(window.bvCanvas?window.bvCanvas(sv):savasAlaniSVG(sv,true))}${son?`<b class="dsayi vur" style="left:72%">−${son.dk}</b><b class="dsayi yedi" style="left:28%;top:40%">−${son.bk}</b>`:''}${sv.okSon&&!son?`<b class="dsayi ${sv.okSon.iyi?'vur':'bos'} okucus" style="left:${clamp(sv.okSon.pos,10,90)}%" data-k="${sv.okSon.id}">${sv.okSon.iyi?'🎯':'✕'}</b>`:''}</div>`;
 const yorgun=enerji()<20&&!sv.ogr,yay=yayVar();
 const ilk=sv.tur===0?`<div class="seg svkendin"><button class="${!sv.kendin&&!sv.okcuBen?'on':''}" data-a="kendin" data-v="0">⛺ Çadırdan</button><button class="${sv.okcuBen?'on':''}" data-a="kendin" data-v="2" ${yay&&!yorgun?'':'disabled'}>🏹 Arkada okçu${!yay?'<small>yay yok</small>':''}</button><button class="${sv.kendin?'on':''}" data-a="kendin" data-v="1" ${yorgun?'disabled':''}>⚔ Önde savaş</button></div>${yorgun?'<p class="svnot">⚡ Yorgunsun; ancak çadırdan yönetebilirsin.</p>':(sv.kendin||sv.okcuBen)&&!sv.ogr?'<p class="svnot">⚡ Kendin savaşmak 20 enerji harcar.</p>':''}`:'';
 let kisi='';
 if(!son&&sv.okcuBen&&sv.okHak>0){const H=sv.okHedef||(sv.okHedef=okHedefYeni());const hiz=(1.5-Math.min(0.5,S.beceri.dovus/1200)).toFixed(2);
  kisi=`<div class="okmini"><div class="okbar"><i class="okhedef" style="left:${H.x}%;width:${H.w}%"><b></b></i><i class="okisaret" style="animation-duration:${hiz}s;animation-delay:-${(Math.random()*1.4).toFixed(2)}s"></i></div><button class="okbtn" data-a="okAt">🏹 Bırak<small>${sv.okHak} ok</small></button></div>${sv.okSon?`<p class="oksonuc ${sv.okSon.iyi?'iyi':''}">${esc(sv.okSon.m)}</p>`:'<p class="oksonuc">Nişangâh altın bölgedeyken bırak; ortası tam isabet.</p>'}`;}
 else if(!son&&sv.okcuBen&&sv.okSon)kisi=`<p class="oksonuc ${sv.okSon.iyi?'iyi':''}">${esc(sv.okSon.m)} Okların bitti; emrini ver.</p>`;
 else if(!son&&sv.kendin&&sv.duelTur!==sv.tur)kisi=`<button class="chip meydanbtn" data-a="meydan">⚔ Saflara dal: karşına çıkanlarla göğüs göğüse<small>Her darbe bir düşman düşürür. Yenilirsen yaralanırsın.</small></button>`;
 const btn=`<div class="svbtn">${EMIR2.map(e=>{const kl=kilit(e.k);return `<button class="${sv.ogr&&!son&&DOGRU_KARSI[sv.niyet]===e.k?'ipucu':''} ${kl?'kilitli':''}" data-a="emir2" data-k="${e.k}" ${kl?'disabled':''}><b>${kl?'🔒':e.i}</b>${e.ad}<small>${kl?'taktik '+EMIR_TAKTIK[e.k]+' gerek':e.not}</small></button>`;}).join('')}</div>
 <div class="svek">${!sv.yedek?`<button class="chip" data-a="emir2" data-k="yedek" ${kilit('yedek')?'disabled':''}>🎺 Yedeği sür<small>${kilit('yedek')?'🔒 taktik 50':'bir kez, +%35'}</small></button>`:''}${sv.arazi==='orman'&&sv.tur===0?`<button class="chip" data-a="emir2" data-k="pusu" ${kilit('pusu')?'disabled':''}>🌲 Pusu<small>${kilit('pusu')?'🔒 taktik 120':'+%60'}</small></button>`:''}<button class="chip exit" data-a="emir2" data-k="cek">🏳 Geri çekil<small>%15 kayıp</small></button></div>`;
 return `<div class="duelfs svfs bvon">${fsArka('savas')}${ust}${koc}${niyet}${sahne}${(window.bvBar&&!son)?window.bvBar(sv):''}<div class="svalt"><span>${A.ik} ${A.ad} · tur ${Math.min(sv.tur+1,sv.max)}/${sv.max}</span><span>${Object.keys(S.ordu).filter(t=>S.ordu[t]>0).map(t=>ASKERLER[t].ik+S.ordu[t]).join(' ')}</span></div>${ilk}${kisi}${btn}</div>`;}
function savasSonTamHTML(){const sv=S.savas;const bs={zafer:'⚔ Zafer!',yenilgi:'Yenilgi',cekildi:'Geri çekildin',bozgun:'Bozgun!'}[sv.sonuc];
 const gn=sv.sonuc==='zafer'?`<div class="ganimet"><h4>🎁 Ganimet</h4><div class="gnl"><span>💰 ${sv.ganimet} akçe</span>${(sv.loot||[]).map(x=>`<span>${esc(x)}</span>`).join('')}${sv.esir?`<span>⛓ ${sv.esir} esir</span>`:''}<span>⭐ nam +${sv.itibar}</span></div></div>`:'';
 return `<div class="duelfs svfs bvon">${fsArka('savas')}<div class="dsonuc ${sv.sonuc==='zafer'?'z':'y'}"><h2>${bs}</h2><p class="dalt">${esc(sv.dusman.ad)}</p><div class="svsahne">${(window.bvCanvas?window.bvCanvas(sv):savasAlaniSVG(sv,true))}</div>${sv.benOldurdum?`<p class="koc">Kendi elinle <b>${sv.benOldurdum}</b> düşman devirdin.</p>`:''}${gn}<div class="log">${sv.kayit.slice(-4).map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="go" data-a="savasKapat">Devam et</button></div></div>`;}
/* ---- turnuva: ödül, bahis, şenlik, adak ---- */
function turnuvaListeHTML(){const sim=turnuvalar(),son=turnuvalar(Math.floor(S.gun/30)+1);
 const sat=t=>{const ac=S.gun>=t.bas&&S.gun<=t.bit,bitti=S.gun>t.bit,yb=t.c!==S.sehir?yolBilgi(t.c):null;const kat=(S.turnuvaKatil||{})[t.c+'_'+t.d];const od=TRN_ODUL[trnOdulTur(t)];
  const durum=bitti?'bitti':ac?`${t.bit-S.gun} gün kaldı`:`${t.bas-S.gun} gün sonra`;
  return `<button class="chip" ${t.c!==S.sehir&&!bitti?`data-a="turnuvaHedef" data-c="${t.c}"`:'disabled'}>${od.i} ${CITIES[t.c].ad} · ${durum}<small>${t.silah} · ödül: ${od.ad}${yb?' · '+yb.g+' gün yol':' · buradasın'}${kat?' · katıldın':''}${(S.taninan||{})[t.c]!=null?' · seni tanırlar':''}</small></button>`;};
 const kume=L=>`<div class="chips">${L.map(sat).join('')}</div>`;
 return `<div class="sec"><h4>📅 Turnuva takvimi</h4><p class="note">Kareye dokun: haritada hedeflenir.</p>${kume(sim)}<h4 class="trnsonra">Gelecek ay</h4>${kume(son)}</div>`;}
function trnSeyirciHTML(c){const L=(S.kisiler||[]).filter(k=>k.sehir===c&&k.tanis&&(k.gonul||0)>=15);if(!L.length)return '';
 return `<p class="note">💐 Seyirciler arasında ${L.map(k=>`<b>${esc(k.ad)}</b>`).join(', ')} da var.${S.turnuvaAdak&&L.some(k=>k.id===S.turnuvaAdak)?` Zaferini ${esc(ekle(L.find(k=>k.id===S.turnuvaAdak).ad,'ye'))} adadın.`:' Onunla konuşup zaferini adayabilirsin.'}</p>`;}
function turnuvaHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva,mesgul=!!S.aktif,b=CITY_EK[c].b,gir=15*b,E=CITY_EK[c];let h;
 if(T&&T.c===c&&!T.bitti){const tur=['Çeyrek final','Yarı final','Final'][T.tur];const od=TRN_ODUL[trnOdulTur(T)];
  h=`<div class="sec trnaktif"><h4>🏆 ${ekTR(E.lord,'in')} şenliği · ${tur}</h4><p>Sıradaki rakibin: <b>${esc(T.rakip[T.tur])}</b>. Şampiyonluk ödülü: ${od.i} ${od.ad}.</p>${trnSeyirciHTML(c)}${bahisHTML()}<button class="go" data-a="turnuvaTur" ${mesgul?'disabled':''}>⚔ ${tur} dövüşüne çık</button><button class="chip exit" data-a="turnuvaBirak">Turnuvadan çekil</button></div>`;}
 else if(t){const kat=(S.turnuvaKatil||{})[c+'_'+t.d];const od=TRN_ODUL[trnOdulTur(t)];
  h=`<div class="sec trnaktif"><h4>🏆 ${ekTR(E.lord,'in')} şenliği · ${t.silah} turnuvası</h4><p>${E.unvan} ${E.lord} şehrin meydanında şenlik kurdurdu; davullar çalıyor, ileri gelenler locada. Üç tur düello var: çeyrek final, yarı final ve final.</p><p class="note">Şampiyona: ${od.i} <b>${od.ad}</b>, nam +${90+40*b}; ${E.lord} ve şehrin ileri gelenleriyle ilişkin artar. Çeyrek finali geçmek nam +15, yarı finali geçmek nam +40. Her tur öncesi kendine bahis yatırabilirsin. Giriş ${gir} akçe.</p>${trnSeyirciHTML(c)}<button class="go" data-a="turnuvaGir" ${kat||mesgul||S.para<gir?'disabled':''}>${kat?'Bu turnuvaya zaten katıldın':'🏆 Turnuvaya yazıl · '+gir+' akçe'}</button></div>`;}
 else h=`<div class="tx"><p>Bu ay ${CITIES[c].ad} arenasında turnuva yok. Aşağıdaki takvimden en yakın turnuvayı seç; "📍 Yol" düğmesi haritada hedefler. Her turnuvanın ödülü başkadır.</p></div>`;
 return h+turnuvaListeHTML();}
function turnuvaSonuc(z){const T=S.turnuva,b=CITY_EK[T.c].b,E=CITY_EK[T.c];let m;ITIBAR_SERBEST=true;const bh=bahisSonuc(z);
 if(!z){T.bitti=true;m=`${T.rakip[T.tur]} seni turnuvadan eledi. ${T.tur>0?'Yine de seyirci adını öğrendi.':''}`;if(T.tur>0){itibarEkle(5);turnuvaIliski(T.c,false);}kazan('dovus',10);S.turnuvaAdak=null;}
 else if(T.tur<2){const n=T.tur===0?15:40;itibarEkle(n);kazan('dovus',14);T.tur++;m=`${T.rakip[T.tur-1]} yere serildi! Nam +${n}. Sıradaki tur: ${['','yarı final','final'][T.tur]}.`;}
 else{T.bitti=true;const n=90+40*b;itibarEkle(n);const od=trnOdulVer(T,b);kazan('dovus',24);S.kupalar=(S.kupalar||[]);S.kupalar.push({c:T.c,gun:S.gun});
  const ak=S.turnuvaAdak&&(S.kisiler||[]).find(k=>k.id===S.turnuvaAdak&&k.sehir===T.c);turnuvaIliski(T.c,true);
  m=`🏆 ŞAMPİYONSUN! ${CITIES[T.c].ad} meydanı adını haykırıyor. Nam +${n}. ${E.unvan} ${E.lord} ödül olarak ${od} verdi. Bey ve şehrin ileri gelenleri artık seni tanıyor (ilişki +12).`+(ak?` Zaferini ${ekle(ak.ad,'ye')} adamıştın; locadan sana işlemeli bir mendil attı (gönül +25).`:'');
  S.turnuvaAdak=null;gunlukYaz(`${CITIES[T.c].ad} turnuvasını kazandın.`);akisEkle&&akisEkle(`${S.ad}, ${CITIES[T.c].ad} turnuvasında şampiyon oldu.`);}
 ITIBAR_SERBEST=false;return m+bh;}
function trnKonuHTML(k){if(!k||k.trnGun===S.gun)return '';const t=turnuvaBurada(k.sehir),T=S.turnuva&&S.turnuva.c===k.sehir&&!S.turnuva.bitti?S.turnuva:null;if(!t&&!T)return '';
 if(T)return S.turnuvaAdak===k.id?'':`<button class="chip" data-a="sohbetSec" data-k="turnuva">🏆 Zaferimi sana adayacağım<small>Turnuvaya yazıldın. Şampiyon olursan gönül +25.</small></button>`;
 return `<button class="chip" data-a="sohbetSec" data-k="turnuva">🏆 ${ekTR(esc(CITY_EK[k.sehir].lord),'in')} şenliğinden, turnuvadan bahset<small>Şehirde turnuva var; o da seyircilerin arasında olacak.</small></button>`;}
function trnKonus(k){k.trnGun=S.gun;const T=S.turnuva&&S.turnuva.c===k.sehir&&!S.turnuva.bitti;
 if(T){S.turnuvaAdak=k.id;return {d:8,m:`Yanakları kızardı: "Meydanda gözüm üzerinde olacak. Mendilimi şampiyona saklıyorum."`};}
 return {d:5,m:`"${k.tur==='lord'?'Babamın':'Beyimizin'} şenliği bu şehrin gururu," dedi gözleri parlayarak. "Sen de meydana çıkacak mısın?"`};}
/* ---- huzur penceresi ---- */
function huzurWin(){const c=S.sehir,E=CITY_EK[c];return `<div class="win"><h3 class="sabit"><button class="geri" data-a="huzurKapat" aria-label="Geri">←</button>❖ Huzurda · ${esc(E.unvan)} ${esc(E.lord)}</h3><div class="sahne">${scene('divan')}</div>${huzurHTML()}</div>`;}

/* ---- her şehre bir tarihî şahsiyet ---- */
(function(){
const T=[
['edirne','Mimar Davud Ağa',"Sinan'ın kalfası, Selimiye şantiyesi",'osm','tuccar','zanaat',1598,1562,0,'"Kubbe ustası mısın yoksa kubbeye bakan mı? Taş bizi sınar evlat."'],
['selanik','Moşe Almosnino','Selanik hahamı ve tarihçi','osm','tuccar','bilgi',1580,0,0,'"Selanik dillerin ve kitapların şehridir. Aradığın sır hangi dilde saklı?"'],
['belgrad','Sokollu Mehmed Paşa','Rumeli beylerbeyi','osm','lord','siyaset',1579.8,0,2,'"Sınır beyi uykusuz olur. Söyle, derdin devleti mi ilgilendiriyor, yoksa kendini mi?"'],
['bursa','Şeyh Üftâde','Bursa\'nın ünlü mutasavvıfı','osm','tuccar','hitabet',1580,0,0,'"Söz, gönülden çıkarsa gönle girer. Otur, dinle; sonra konuşuruz."'],
['izmir','Turgut Reis','Trablusgarp beylerbeyi, denizci','osm','lord','taktik',1565.6,0,2,'"Deniz haritası olmayan kaptan, yolunu kaybeder. Karada da böyle: önce düşmanı oku."'],
['ankara','Aziz Mahmud Hüdâyî','Genç âlim ve dervîş','osm','delikanli','bilgi',1628,1560,0,'Gözleri ışıl ışıl bir genç: "Bilgi yolda düşer, yolcu toplar. Ankara\'dan geçenin bir sorusu mutlaka vardır."'],
['konya','Mevlevî Postnişini',"Mevlânâ dergâhının çelebisi",'osm','tuccar','hitabet',1700,0,0,'Sema kıyafetli yaşlı bir adam: "Gel, bir kâse çorba, bir söz. Hangisi önce?"'],
['halep','İbn el-Hanbelî','Halep tarihçisi ve âlimi','osm','tuccar','bilgi',1563.5,0,0,'Kalın bir defterden başını kaldırdı: "Halep her kervanı yazar. Sen hangi sayfaya düşeceksin?"'],
['sam','Takiyüddin','Şam\'dan çıkma gökbilimci ve mühendis','osm','tuccar','bilgi',1585.3,1550,0,'Bir usturlabı ışığa tutuyordu: "Yıldızlar yalan söylemez; yalan, onları okuyanın dilindedir."'],
['kudus','Kudüs Kustosu','Franciscan rahip, Kutsal Kabir bekçisi','ita','tuccar','hitabet',1700,0,0,'"Üç dinin şehrinde sabır, kılıçtan keskindir. Hoş geldin yolcu."'],
['erzurum','İskender Paşa','Erzurum beylerbeyi','osm','lord','taktik',1571,0,2,'"Doğu sınırı deli rüzgârla sınar. Kalan, kışı bilendir."'],
['trabzon','Hasan Reis','Karadeniz kaptanı','osm','tuccar','ticaret',1700,0,0,'"Karadeniz tatlı su gibi görünür ama tuzu içeridedir. Mal mı taşıyorsun, dert mi?"'],
['sofya','Sofyalı Bâlî Efendi','Sofya\'nın şeyhi','osm','tuccar','hitabet',1553.5,0,0,'"Gönül defterine ne yazarsan yaz, kalem sabırdır."'],
['kefe','Kefeli Hacı Hüseyin','Sarraf ve köle tüccarı','osm','tuccar','ticaret',1700,0,0,'"Kefe\'de her şeyin bir fiyatı var, evlat. Pazarlık bilmeyenin cebi delik."'],
['azak','Azak Beyi','Azak kalesi muhafızı','osm','lord','izsurme',1700,0,1,'"Bozkır iz bırakmaz derler; yanlış. Bırakır, ama görmeyi bilene."'],
['budin','Arslan Paşa','Budin beylerbeyi','osm','lord','siyaset',1566,1550,2,'"Budin Macar ile Alman arasında bir dikendir. Dikenin yanında nazik olmayı öğrenirsin."'],
['zara','Zara Podestà\'sı','Venedik\'in Dalmaçya valisi','ven','tuccar','siyaset',1700,0,1,'"Cumhuriyet sabırlıdır, sabırsız tüccarı sever ama çabuk unutur."'],
['kandiye','Domenikos Theotokopoulos','Genç ikon ressamı (El Greco)','ven','delikanli','bilgi',1567,1556,0,'Fırçalı elini sildi: "Girit\'te herkes boyar, az kişi görür. Sen ne görüyorsun?"'],
['prag','Mordekay Maisel','Prag\'ın zengin tüccarı ve hayırseveri','alm','tuccar','ticaret',1601,1562,0,'"Prag altın ister, ama altın adalet ister. İkisini birlikte taşıyabilir misin?"'],
['novgorod','Başpiskopos Pimen','Novgorod başpiskoposu','mos','tuccar','hitabet',1571,0,1,'"Çar\'ın gazabı Volhov\'dan buzdan da soğuk akar. Ama dua taşları da yumuşatır."'],
['smolensk','Smolensk Voyvodası','Litvanya sınırının bekçisi','mos','lord','taktik',1700,0,1,'"Smolensk iki devletin anahtarıdır. Kapıyı kim tutarsa mektubu o yazar."'],
['orkapi','Perekop Kapıcıbaşısı','Kırım\'ın bozkır kapısı','kir','lord','izsurme',1700,0,1,'"Kapıdan sessiz geçen çoktur, ama izi silmek zordur. Ben hepsini bilirim."'],
['tebriz','Sâdıkî Bey','Safevî saray nakkaşı','saf','tuccar','zanaat',1610,1560,0,'"Bir çizgi yanlış giderse bin çizgi düzelmez. Elini titretme."'],
['kazvin','I. Tahmasb','Safevî şahı','saf','lord','siyaset',1576.5,1555,3,'"Kazvin\'in kapıları dosta açık, düşmana kapalı. Hangisisin?"'],
['isfahan','Gıyâseddin Ustası','İsfahan halı dokumacısı','saf','tuccar','zanaat',1700,0,0,'"Bir halı bir ömürdür; düğüm düğüm, nefes nefes."'],
['erdebil','Erdebil Dergâh Şeyhi','Safevî ocağının şeyhi','saf','tuccar','hitabet',1700,0,1,'"Bu ocağın külünden kılıçlar çıktı. Bak sakın külü karıştırma."'],
['hemedan','Bayram Han','Kızılbaş emiri','saf','lord','taktik',1700,0,1,'"Kızılbaş kılıcı Safevî tahtını taşıdı. Ya sen neyi taşıyorsun?"'],
['resht','Mirza Ipekçi','Gilan ipek tüccarı','saf','tuccar','ticaret',1700,0,0,'"Hazar kıyısının ipeği, İstanbul kapılarında altın eder. Sırrı bilir misin?"'],
['napoli','Giambattista della Porta','Napoli\'nin bilgini ve tabiatçısı','ita','delikanli','bilgi',1615,0,0,'"Doğa sırlarla doludur, evlat. Aynalar, mercekler, şifreler… Hangisinden başlayalım?"'],
['lyon','Louise Labé','Lyon\'un şair ve silahşor kadını','fra','kiz','hitabet',1566,0,0,'"Kılıçla da kalemle de dövüşürüm. Sen hangisinden korkarsın?"'],
['varsova','Jan Kochanowski','Lehçe şiirin kurucusu','leh','delikanli','hitabet',1584.6,0,0,'"Türkçede şiir ne kadar eskiyse Lehçede o kadar yenidir. Bana bir mısra anlat."'],
['lviv','İvan Fedorov','Matbaacı, ilk Slav kitap basan','mos','tuccar','zanaat',1583.9,1572,0,'Mürekkepli ellerini sildi: "Harf, kılıçtan uzun yaşar. Gel, dizgiyi göster."'],
['kazan','Kazan Molla','Fethedilmiş Kazan\'ın Tatar âlimi','mos','tuccar','bilgi',1700,0,0,'"Hanlığımız düştü ama dilimiz ayakta. İlim, kaleden kalıcıdır."'],
['nijni','Grigori Stroganov','Tuz ve kürk tüccarı','mos','tuccar','ticaret',1577,1555,1,'"Urallara kadar tuz, kürk, demir… Kâr bilen kazanır, korku bilen kaybeder."'],
['yaroslavl','Yaroslavl Tüccarı','Volga\'nın kürk tüccarı','mos','tuccar','ticaret',1700,0,0,'"Kürk ağır, ama cebin ağırlığını kimse tartmaz."'],
['pskov','Başrahip Kornili','Mağaralar Manastırı başrahibi','mos','tuccar','hitabet',1570.9,0,0,'"Dağda mağara, gönülde sessizlik. Orada söz azdır ama dolu."'],
['ryazan','Ryazan Sınır Voyvodası','Bozkır akınlarına karşı bekçi','mos','lord','taktik',1700,0,1,'"Tatar'+"'"+'ın atı hızlıdır, ama pusuya düşmeyi öğretirsen ağır."'],
['vologda','Anthony Jenkinson','Moskova Şirketi\'nin İngiliz tüccarı','alm','tuccar','ticaret',1611,1557,0,'"Londra\'dan Kuzey Buz Denizi\'ne, oradan Hazar\'a. Pazarın sınırı yok."'],
['hacitarhan','Hacıtarhan Hanı','Astrahan\'ın Hanı','kir','lord','siyaset',1700,0,2,'"Volga\'nın ağzında her kervan benimdir. Dostsan kapım açık."'],
['saraycik','İsmail Bey','Nogay Mirzası','kir','lord','binicilik',1563.5,0,2,'"Nogayın evi ata sığar. Atın nasıl, sen nasılsın?"'],
['wilno','Mikołaj Radziwiłł','Litvanya\'nın büyük hetmanı ve soylusu','leh','lord','siyaset',1584,0,3,'"Litvanya başka, Lehistan başka; ama taht bir. Söyle, tarafın hangisi?"'],
['kiev','Konstantin Ostrogski','Kiev voyvodası, Ortodoks prens','leh','lord','taktik',1608,0,3,'"Bozkır sınırı atın nal sesine uyanır. Biz nöbetle yaşarız."'],
['minsk','Simon Budny','Kitap yayıncısı ve düşünür','leh','tuccar','bilgi',1593,1562,0,'"Din, siyaset ve dil; her kitapta üçü kavga eder. Hangisini okumak istersin?"'],
['danzig','Danzig Patriği','Hansa tüccar loncası başı','alm','tuccar','ticaret',1700,0,1,'"Hansa kuralları taştan da sağlamdır. Hanseatik tüccar sözünden dönmez."'],
['poznan','Poznan Kuyumcusu','Altın işçisi','leh','tuccar','zanaat',1700,0,0,'"Altının dilini bilen, insanın da dilini bilir."'],
['konigsberg','Prusya Dükü Albrecht','Teutonik Düzen\'in Lutherci dükü','alm','lord','siyaset',1568.3,0,3,'"Şövalyelikten dükalığa dönüşen biri olarak diyebilirim ki: ayakta kalan, uyum sağlayandır."'],
['riga','Gotthard Kettler','Livonya Şövalyeleri\'nin son üstadı','alm','lord','taktik',1587,0,2,'"Livonya çöküyor, evlat. Çöken yerde tek kurtuluş akıllı ittifaktır."']
];
const DERS={zanaat:['işçilik','Ustalık sırlarını öğrendin.'],bilgi:['kitap ve bilim','Bilgi dağarcığın genişledi.'],siyaset:['devlet ve siyaset','Devlet işlerinin derinliğini kavradın.'],hitabet:['söz sanatı','Sözün gücünü yeniden keşfettin.'],taktik:['savaş sanatı','Meydanı yeni bir gözle okudun.'],ticaret:['ticaret','Pazarın ince hesabını anladın.'],izsurme:['iz sürme','Bozkırın ve yolun dilini öğrendin.'],binicilik:['binicilik','Atın ruhunu anladın.']};
const KITAP_ARM={zanaat:null,bilgi:'tevarih',siyaset:'siyasetname',hitabet:'kabus',taktik:'taktika',ticaret:'pacioli',izsurme:null,binicilik:'furusiyye'};
T.forEach(([sehir,ad,unvan,kul,tip,b,son,bas,nam,giris])=>{
 const id=sehir+'_sahis';if(SAHISLAR.some(x=>x.id===id))return;
 const d=DERS[b],kt=KITAP_ARM[b];
 const P={id,ad,unvan,sehir,son,bas:bas||0,nam,p:{tip,kul,seed:id+ad,yas:tip==='delikanli'?24:tip==='kiz'?32:58},giris,
  sec:[{m:`${d[0]} hakkında sohbet ettim.`,o:`${ad} uzun uzun anlattı. ${d[1]}`,e:{beceri:{[b]:14},itibar:10}},
   {m:`Hatırını sormaya geldim; küçük bir hediye getirdim. (80 akçe)`,m2:80,o:`${ad} hediyeye gülümsedi: "Bu cömertliği unutmam."${kt?' Karşılığında eski bir kitabı emanet etti.':''} Sarayda ve çarşıda adın iyi anılıyor.`,e:{para:-80,itibar:30,beceri:{[b]:6},kitap:kt}}]};
 SAHISLAR.push(P);});
const _ts=tanisSec;
tanisSec=function(i){const T0=S.tanis,P=SAHISLAR.find(x=>x.id===T0.id),C=P&&P.sec[i];const kt=C&&C.e&&C.e.kitap;const r=_ts(i);
 if(r&&kt&&S.tanis.secildi===i){S.kitaplar=S.kitaplar||[];if(!S.kitaplar.includes(kt)&&!(S.okunan||[]).includes(kt)){S.kitaplar.push(kt);S.tanis.cevap+=` <b>📚 ${KITAPLAR[kt].ad}</b> kitabını edindin.`;}}
 return r;};
})();

