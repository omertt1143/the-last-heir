/* ================= ADIM 99b: ŞEHİRLERE ÖZGÜ SİMGE YAPILAR — özel yapılar ve şehir tablosu ================= */
(function(){
if(typeof window==='undefined'||!window.__anit99||window.__anit99.B)return;window.__anit99.B=1;
const {R,P,KB,ONION,SPIRE,WIN,SL,CREN,FLAG,HAC,MN,CAMI,KALE,ORTH,GOTIK,KULE,GD,ST,f}=window.__anit99.K;
const Y=window.__anit99.Y={};
const T=(a,b,c)=>`${a}`; /* placeholder */
/* dağ / tepe arka planı */
const dg=(w,h,c,kar)=>o=>P(`M${-w} 0 L${f(-w*.45)} ${f(-h*.62)} L${f(-w*.2)} ${f(-h*.5)} L${f(w*.12)} ${-h} L${f(w*.42)} ${f(-h*.55)} L${f(w*.68)} ${f(-h*.7)} L${w} 0Z`,c)+(kar?`<path d="M${f(w*.12-w*.11)} ${f(-h*.78)} L${f(w*.12)} ${-h} L${f(w*.12+w*.12)} ${f(-h*.74)} L${f(w*.12+w*.05)} ${f(-h*.8)} L${f(w*.12)} ${f(-h*.72)} L${f(w*.12-w*.05)} ${f(-h*.82)}Z" fill="#f4f6fa" opacity=".92"/>`:'');
const tp=(w,h,c)=>o=>P(`M${-w} 0 Q${f(-w*.4)} ${f(-h*.95)} 0 ${-h} Q${f(w*.4)} ${f(-h*.95)} ${w} 0Z`,c);
const kl=p=>o=>KALE(o,p),cm=p=>o=>CAMI(o,p),ku=p=>o=>KULE(o,p),og=p=>o=>ORTH(o,p),go=p=>o=>GOTIK(o,p);
const S={};
S.galata=o=>{let s=R(-7.5,-40,15,40,'#d5c6a2');for(let i=1;i<6;i++)s+=`<rect x="-7.5" y="${-i*7}" width="15" height=".5" fill="#000" opacity=".14"/>`;
 s+=WIN(-1.2,-14,2.4,5,o)+WIN(-1.2,-27,2.4,5,o)+R(-10.6,-43.4,21.2,3.4,'#bda878');for(let i=0;i<8;i++)s+=`<rect x="${f(-10+i*2.8)}" y="-46.6" width=".8" height="3.2" fill="#8a7a58"/>`;
 s+=R(-8.6,-58,17.2,14.6,'#dccfae');for(let i=0;i<5;i++)s+=WIN(-7+i*3.1,-54,1.7,5.6,o);
 s+=R(-10.2,-60.2,20.4,2.4,'#bda878')+P('M-10.4 -60.2 Q-5 -72 0 -86 Q5 -72 10.4 -60.2Z','#6c7480')+R(-1.1,-90,2.2,5,'#d8cfb8')+`<circle cx="0" cy="-91" r="1" fill="#e8c25a"/>`;return s;};
S.ayasofya=o=>{let s=MN(-45,64,o,'#efe6d2','#7a8aa0',3.4,2)+MN(45,64,o,'#efe6d2','#7a8aa0',3.4,2)+MN(-35,50,o,'#efe6d2','#7a8aa0',3.2,2)+MN(35,50,o,'#efe6d2','#7a8aa0',3.2,2);
 s+=R(-24,-20,48,20,'#d6a080')+R(-31,-27,8,27,'#c68e70')+R(23,-27,8,27,'#c68e70')+KB(-22,-20,11,'#8c98a8',9)+KB(22,-20,11,'#8c98a8',9)+R(-16,-28,32,8,'#d6a080');
 for(let i=0;i<9;i++)s+=SL(-14+i*3.5,-26.6,1.2,4.4,o);
 s+=KB(0,-28,18,'#8c98a8',14);for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*5)} -28 Q${f(k*4.4)} -36 ${f(k*1.6)} -40.6" stroke="#000" opacity=".2" fill="none" stroke-width=".45"/>`;
 s+=`<path d="M0 -42 v-4" stroke="#e8c25a" stroke-width=".8"/>`+HAC(0,-46,'#8c98a8');for(let i=0;i<5;i++)s+=WIN(-17+i*7,-13,3.4,12,o);return s;};
S.suley=o=>CAMI(o,{r:13,c:'#7a8aa0',mn:[[-33,60,3],[33,60,2],[-25,46,2],[25,46,2]]});
S.sanmarco=o=>{let s=R(-34,-20,68,20,'#e6d8b8');[[-27,6.4],[-13.5,6.4],[0,9.4],[13.5,6.4],[27,6.4]].forEach(([x,r])=>{s+=R(x-r*.75,-20-r*.45,r*1.5,r*.45,'#e6d8b8')+ONION(x,-20-r*.45,r*.95,r*2,'#a9b6ae');});
 for(let i=0;i<5;i++){const x=-27+i*13.5;s+=WIN(x-3.2,-19.6,6.4,9,o,'#d4a84b')+WIN(x-2.8,-10,5.6,10,o);}
 s+=`<rect x="-34" y="-11" width="68" height="1.2" fill="#c8b890"/>`;return s;};
S.campanile=o=>{let s=R(-5.5,-64,11,64,'#b8512f');for(let i=1;i<9;i++)s+=`<rect x="-5.5" y="${-i*7}" width="11" height=".4" fill="#000" opacity=".16"/>`;
 s+=R(-6.8,-74,13.6,10,'#ecdfc0');for(let i=0;i<3;i++)s+=`<rect x="${f(-4.9+i*3.4)}" y="-72.4" width="2.4" height="7" fill="#2a1a10" opacity=".8"/>`;
 s+=R(-7.4,-75.6,14.8,1.8,'#d8c8a0')+P('M-6.6 -75.6 L0 -92 L6.6 -75.6Z','#3f8a6a')+`<circle cx="0" cy="-93" r="1.3" fill="#e8c25a"/>`;return s;};
S.ducale=o=>{let s=R(-31,-26,62,26,'#f0e4d0');for(let i=0;i<10;i++){const x=-30+i*6.1;s+=`<path d="M${f(x)} 0 V-8 L${f(x+2.5)} -11.4 L${f(x+5)} -8 V0Z" fill="#2a1a10" opacity=".78"/>`;}
 for(let i=0;i<9;i++){const x=-27+i*6.1;s+=`<path d="M${f(x)} -12 V-17 L${f(x+2.5)} -20 L${f(x+5)} -17 V-12Z" fill="#2a1a10" opacity=".7"/>`;}
 for(let i=0;i<13;i++)s+=`<path d="M${f(-30+i*4.6)} -23 l2.3 -2.3 l2.3 2.3 l-2.3 2.3Z" fill="#e0a890" opacity=".85"/>`;
 s+=CREN(-31,-26,62,'#f0e4d0',12);return s;};
S.kolezyum=o=>{const hA=x=>x<-14?14:x<-4?19:22;let s=P('M-42 0 V-14 L-28 -14 L-24 -19 L-8 -19 L-4 -22 L40 -22 V0Z','#d8c398');
 for(let t=0;t<3;t++)for(let i=0;i<12;i++){const x=-39+i*6.7,y=-(t+1)*6.8+.4;if(-y>hA(x)-1)continue;s+=`<path d="M${f(x)} ${f(y+5.6)} V${f(y+2.4)} a1.6 1.6 0 0 1 3.2 0 V${f(y+5.6)}Z" fill="#3a2a1c" opacity=".8"/>`;}
 for(let t=1;t<3;t++)s+=`<rect x="-42" y="${-t*6.8-.6}" width="${t===1?82:44}" height=".9" fill="#a8946a" opacity=".7"/>`;
 s+=`<path d="M-42 0 V-14 L-28 -14 L-24 -19 L-8 -19 L-4 -22 L40 -22 V0Z" fill="url(#anH)"/>`;return s;};
S.pantheon=o=>{let s=KB(0,-26,12,'#9aa6a8',9)+R(-12,-26,24,12,'#c8bfa8')+R(-17,-14,34,14,'#d8d0bc')+P('M-19 -14 L0 -24 L19 -14Z','#cfc6b0');for(let i=0;i<8;i++)s+=R(-15.5+i*4.4,-14,1.7,14,'#efe8d8',0);return s;};
S.angelo=o=>R(-18,-7,36,7,'#b8a888')+R(-13,-24,26,17,'#c4b494')+R(-8.5,-32,17,8,'#c4b494')+CREN(-8.5,-32,17,'#c4b494',4)+`<path d="M0 -32 v-6 M-3 -35 h6" stroke="#6a5a42" stroke-width=".8"/>`+WIN(-1,-17,2,6,o);
S.duomo=o=>{let s=R(-27,-20,54,20,'#efe6d6');for(let i=0;i<9;i++)s+=`<rect x="${f(-27+i*6)}" y="-20" width="1" height="20" fill="#e0b6a0" opacity=".7"/>`;
 s+=R(-13,-31,26,11,'#efe6d6')+KB(0,-31,14,'#c4603a',17);for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*3.9)} -31 Q${f(k*3.2)} -42 ${f(k*1)} -47.4" stroke="#efe6d6" fill="none" stroke-width=".8"/>`;
 s+=R(-2.6,-55,5.2,8,'#efe6d6')+SPIRE(0,-55,6,6,'#c4603a')+`<circle cx="0" cy="-62" r="1" fill="#e8c25a"/>`;for(let i=0;i<4;i++)s+=WIN(-19+i*10.6,-14,3,11,o);return s;};
S.giotto=o=>{let s=R(-5.5,-62,11,62,'#efe6d6');for(let i=0;i<8;i++)s+=`<rect x="-5.5" y="${-i*8-3}" width="11" height="1.8" fill="${i%2?'#c9d6c0':'#e8bfae'}" opacity=".6"/>`;
 for(let i=0;i<3;i++)s+=WIN(-1.6,-18-i*14,3.2,7,o);return s+R(-6.8,-65,13.6,3.4,'#c4603a');};
S.vecchio=o=>{let s=R(-17,-22,34,22,'#c8a46a')+R(-19,-26,38,4,'#c8a46a')+CREN(-19,-26,38,'#c8a46a',9)+R(-3.8,-62,7.6,36,'#c8a46a')+R(-6.6,-68,13.2,6,'#c8a46a')+CREN(-6.6,-68,13.2,'#c8a46a',4)+R(-3.2,-78,6.4,10,'#c8a46a')+SPIRE(0,-78,8,7,'#8a3a22');
 for(let i=0;i<5;i++)s+=WIN(-13+i*6.4,-17,3,9,o);return s;};
S.vesuv=o=>P('M-70 0 L-12 -40 L-6 -36 L0 -38 L6 -36 L12 -40 L70 0Z','#7a6a62')+`<g opacity=".7"><circle class="duman d1" cx="0" cy="-44" r="5" fill="#bdb4ae"/><circle class="duman d2" cx="3" cy="-50" r="6" fill="#cfc8c2"/></g>`;
S.piramit=o=>P('M-60 0 L-34 -36 L-8 0Z','#d2b678')+P('M-30 0 L0 -44 L30 0Z','#dcc084')+P('M12 0 L36 -30 L60 0Z','#d2b678');
S.sahra=o=>{let s=R(-48,-9,27,9,'#cfc7ae')+KB(-34,-9,8,'#8a9aa8',8)+R(-17,-13,34,13,'#2a6aa8');for(let i=0;i<8;i++)s+=WIN(-15.4+i*4,-11,2.5,10,o,'#e6e2cc');
 s+=R(-17,-14.8,34,2,'#e8c25a')+R(-9.5,-21,19,6.2,'#2a6aa8')+KB(0,-21,12.5,'#e8c25a',13.5)+`<path d="M0 -33.6 v-4" stroke="#e8c25a" stroke-width=".7"/>`+HAC(0,-37.6,'#e8c25a');
 s+=R(24,-50,5,50,'#d8c9a4')+R(22.6,-38,7.8,1.4,'#bba878')+SPIRE(26.5,-50,6.5,9,'#8a7a62');return s;};
S.iwan=o=>{let s=KB(40,-26,13,'#2fa8c8',17)+R(27,-26,26,26,'#e8d8b0')+R(27,-27,26,2,'#2f8ab0');for(let k=-3;k<=3;k++)s+=`<path d="M${f(40+k*3.6)} -26 Q${f(40+k*3)} -37 ${f(40+k*.9)} -42" stroke="#f4f0dc" fill="none" stroke-width=".55" opacity=".75"/>`;
 s+=R(-16,-46,32,46,'#dccaa0')+R(-16,-46,32,3,'#2fa0c0')+P('M-9 0 V-27 L0 -40 L9 -27 V0Z','#1f5f8a')+P('M-6 0 V-24 L0 -34 L6 -24 V0Z','#143e5a',0);
 for(let r=0;r<4;r++)for(let c=0;c<4;c++)s+=`<circle cx="${f(-4.2+c*2.8)}" cy="${f(-30+r*5.4)}" r=".55" fill="#e8c25a" opacity=".85"/>`;
 s+=MN(-16,70,o,'#e2d3ad','#2fa8c8',3.3,2)+MN(16,70,o,'#e2d3ad','#2fa8c8',3.3,2);return s;};
S.basil=o=>{let s=R(-25,-16,50,16,'#b83c2e')+R(-25,-17.4,50,1.6,'#efe6d2',0)+R(-5.6,-38,11.2,22,'#b83c2e')+P('M-7 -38 L0 -66 L7 -38Z','#c9482e')+`<path d="M0 -66 v-5 M-1.8 -69 h3.6" stroke="#e8c25a" stroke-width=".8"/>`;
 [[-20,5.2,12,'#2f8a5a'],[-12,5.6,15,'#d4a84b'],[12,5.6,15,'#2a5aa8'],[20,5.2,12,'#c4603a'],[-6.8,4.6,13,'#e8c25a'],[6.8,4.6,13,'#2f8a5a']].forEach(([x,r,h,c],i)=>{s+=R(x-r*.55,-16-(i%2?3:5),r*1.1,i%2?3:5,'#efe6d2')+ONION(x,-16-(i%2?3:5),r,h,c);for(let j=0;j<3;j++)s+=`<path d="M${f(x-r*.6+j*r*.5)} ${f(-16-(i%2?3:5)-h*.15)} l${f(r*.8)} ${f(-h*.28)}" stroke="#fff" stroke-width=".7" opacity=".55"/>`;});
 for(let i=0;i<6;i++)s+=WIN(-22+i*8,-12,2.6,9,o);return s;};
S.yurt=o=>R(-7,-6,14,6,'#e8dcc0')+P('M-8.4 -6 Q0 -17.4 8.4 -6Z','#f0e8d2')+`<path d="M-2 0 V-4 a2 2 0 0 1 4 0 V0Z" fill="#3a2414"/>`+`<path d="M0 -14 v-4" stroke="#6a4a2a" stroke-width=".6"/>`;
S.ark=o=>{let s=R(-22,-52,44,52,'#a8623e')+CREN(-22,-52,44,'#a8623e',8)+P('M-9 0 V-32 Q0 -50 9 -32 V0Z','#241810');for(let i=0;i<5;i++)s+=`<rect x="-22" y="${-i*10-4}" width="44" height=".5" fill="#000" opacity=".2"/>`;return s;};
S.talar=o=>{let s=R(-27,-26,54,26,'#e8d8b0')+R(-27,-26,54,3,'#2fa0c0')+R(-30,-32,60,6,'#7a5a3a');for(let i=0;i<6;i++)s+=R(-25+i*9.8,-26,1.8,26,'#8a4a2a')+WIN(-21+i*9.8,-14,4,12,o,'#3a2a22');s+=P('M-30 -32 L-24 -40 L24 -40 L30 -32Z','#6a4a2a');return s;};
S.stephan=o=>{let s=R(-36,-18,52,18,'#cfc6b0')+P('M-38 -18 L-32 -42 L18 -42 L16 -18Z','#b8683c');for(let i=0;i<9;i++)s+=`<path d="M${f(-33+i*5.2)} -42 l2.6 6 l2.6 -6" fill="${i%2?'#2f6a8a':'#e8c25a'}" opacity=".75"/><path d="M${f(-33+i*5.2)} -30 l2.6 6 l2.6 -6" fill="${i%2?'#e8c25a':'#2f6a8a'}" opacity=".7"/>`;
 s+=R(18,-62,13,62,'#cfc6b0');for(let j=0;j<4;j++)s+=WIN(21+((j%2)*5),-12-j*12,2.6,7,o);s+=R(17,-64,15,3,'#bba878')+P('M18 -64 Q22 -84 24.5 -104 Q27 -84 31 -64Z','#7a8a82')+R(-37,-34,10,16,'#cfc6b0')+KB(-32,-34,6,'#7a8a82');return s;};
S.zuraw=o=>{let s=R(-16,-26,32,26,'#a8452e')+P('M-6 0 V-14 a6 6 0 0 1 12 0 V0Z','#241810')+R(-14,-42,28,16,'#8a5a32')+P('M-16 -42 L0 -56 L16 -42Z','#5a3a22')+R(-22,-30,8,30,'#a8452e')+P('M-23 -30 L-18 -42 L-13 -30Z','#5a3a22')+R(14,-30,8,30,'#a8452e')+P('M13 -30 L18 -42 L23 -30Z','#5a3a22');
 s+=`<circle cx="0" cy="-34" r="6" fill="none" stroke="#3a2414" stroke-width="1"/><path d="M-6 -34 h12 M0 -40 v12" stroke="#3a2414" stroke-width=".8"/>`;return s;};
S.petri=o=>R(-14,-22,28,22,'#b8523a')+R(-14,-22,28,2,'#8a3a22',0)+R(-5.5,-44,11,22,'#b8523a')+P('M-7 -44 Q-3 -60 0 -90 Q3 -60 7 -44Z','#5a7a6a')+WIN(-1.2,-34,2.4,6,o)+`<circle cx="0" cy="-91" r="1" fill="#e8c25a"/>`;
S.soyembika=o=>{let s='';for(let i=0;i<5;i++){const w=14-i*2.4,y=-i*10;s+=R(-w/2,y-10,w,10,i%2?'#e8dcc0':'#efe6d2')+`<rect x="${f(-w/2)}" y="${f(y-6)}" width="${w}" height="1.2" fill="#b8523a" opacity=".6"/>`+WIN(-1,y-8.6,2,4,o);}
 s+=SPIRE(0,-50,6.6,14,'#2f8a6a')+`<circle cx="0" cy="-66" r="1" fill="#e8c25a"/>`+`<path d="M0 -64 v-3" stroke="#e8c25a"/>`;return s;};
S.sultanhasan=o=>{let s=R(-30,-36,44,36,'#cbb68c');for(let i=0;i<8;i++)s+=`<rect x="-30" y="${-i*4.6-2}" width="44" height="2" fill="#b0603e" opacity=".4"/>`;
 s+=P('M-14 0 V-22 Q-8 -32 -2 -22 V0Z','#2a1a10',0)+R(-30,-38,44,3,'#8a6a4a')+CREN(-30,-38,44,'#cbb68c',10);
 s+=`<g>${R(17,-30,7,30,'#d2bd92')}${R(15.5,-38,10,3,'#c0aa80')}${R(17.5,-52,6,14,'#d6c196')}${R(16,-56,9,2.6,'#c0aa80')}${R(18.2,-66,3.6,10,'#d8c39a')}${ONION(20,-66,2.4,6,'#c8b88a')}</g>`;return s;};
S.lanterna=o=>R(-12,-9,24,9,'#9a8a72')+R(-7,-40,14,31,'#d8d0bc')+R(-8.6,-42,17.2,3,'#bcb298')+R(-5,-54,10,12,'#d8d0bc')+R(-6.4,-56,12.8,2.6,'#bcb298')+`<rect x="-3" y="-62" width="6" height="6" fill="${o.gece?'#ffcf6a':'#e8c25a'}" opacity=".9"/>`+SPIRE(0,-62,8,6,'#5a5a62')+WIN(-1.1,-26,2.2,5,o);
S.sanlorenzo=o=>{let s=R(-25,-22,50,22,'#efe6d2');for(let i=0;i<9;i++)s+=`<rect x="-25" y="${-i*2.5-1.5}" width="50" height="1.2" fill="#2a2a30" opacity=".75"/>`;s+=R(-19,-34,10,12,'#efe6d2')+R(9,-34,10,12,'#efe6d2')+KB(0,-22,9,'#a8582e',10)+WIN(-3,-14,6,14,o)+SPIRE(-14,-34,11,9,'#7a5a42')+SPIRE(14,-34,11,9,'#7a5a42');return s;};
S.ulu=o=>{let s=MN(-39,44,o,'#e9dfc8','#7a8a7a',3,2)+MN(39,44,o,'#e9dfc8','#7a8a7a',3,2);for(let i=0;i<5;i++){const x=-27+i*13.5;s+=R(x-5,-18,10,4,'#d8c8a0')+KB(x,-18,5,'#7a8a7a');}
 s+=R(-35,-14,70,14,'#d8c8a0');for(let i=0;i<5;i++)s+=KB(-27+i*13.5,-14,6.6,'#6a7a6a');for(let i=0;i<9;i++)s+=WIN(-31+i*7.8,-10,3,10,o);return s;};
S.hansaray=o=>{let s=R(-42,-12,84,12,'#efe6d2')+P('M-46 -12 L-40 -22 L40 -22 L46 -12Z','#a8502e')+R(-30,-22,60,8,'#e8dcc0')+P('M-33 -22 L-28 -31 L28 -31 L33 -22Z','#a8502e');
 for(let i=0;i<9;i++)s+=WIN(-37+i*9,-9,3,8,o);for(let i=0;i<6;i++)s+=WIN(-24+i*9,-20,2.6,6,o);s+=MN(-52,44,o,'#efe6d2','#3a7aa8',3,1)+MN(52,44,o,'#efe6d2','#3a7aa8',3,1);return s;};
S.mevlana=o=>{let s=R(-26,-12,52,12,'#e0d4b4')+KB(-17,-12,5,'#2fa89a')+KB(17,-12,5,'#2fa89a')+R(-8,-24,16,12,'#d8c9a8');
 s+=P('M-8.2 -24 C-11 -30 -5 -38 -2.6 -44 C-1.5 -48 -.6 -52 0 -56 C.6 -52 1.5 -48 2.6 -44 C5 -38 11 -30 8.2 -24Z','#2fa89a');for(let k=-3;k<=3;k++)s+=`<path d="M${f(k*2.2)} -24 L${f(k*.5)} -52" stroke="#1f7a70" stroke-width=".5" opacity=".6"/>`;
 s+=`<path d="M0 -56 v-5" stroke="#e8c25a" stroke-width=".7"/>`+HAC(0,-61,'#2fa89a')+MN(28,52,o,'#e0d4b4','#2fa89a',3,1);for(let i=0;i<5;i++)s+=WIN(-22+i*9,-9,3,8,o);return s;};
S.halep=o=>{let s=P('M-48 0 L-28 -34 L28 -34 L48 0Z','#c9b284')+R(-22,-54,44,20,'#d8c498')+CREN(-22,-54,44,'#d8c498',8)+R(-7,-64,14,10,'#d8c498')+CREN(-7,-64,14,'#d8c498',3)+P('M-6 -34 V-42 a6 6 0 0 1 12 0 V-34Z','#241810')+KB(14,-54,7,'#7a8a82')+R(10,-58,8,4,'#d8c498');
 s+=R(56,-56,8,56,'#d8c498')+R(54.6,-58,10.8,3,'#bfa878')+R(56.6,-66,6.8,8,'#d8c498')+SPIRE(60,-66,8,8,'#8a7a62');for(let i=0;i<4;i++)s+=WIN(-17+i*10,-48,3,9,o);return s;};
S.sam=o=>{let s=R(-36,-14,72,14,'#e0d2a8')+P('M-14 -14 V-24 L0 -30 L14 -24 V-14Z','#d6c89c')+R(-9,-26,18,12,'#d6c89c')+KB(0,-26,11,'#8a9a8a',13)+R(-4,-14,8,14,'#241810');for(let i=0;i<9;i++)s+=WIN(-33+i*7.6,-11,2.6,10,o);
 s+=R(-45,-46,7,46,'#e0d2a8')+CREN(-45,-46,7,'#e0d2a8',2)+SPIRE(-41.5,-46,8,8,'#8a9a8a')+R(38,-56,7,56,'#e0d2a8')+CREN(38,-56,7,'#e0d2a8',2)+SPIRE(41.5,-56,8,9,'#8a9a8a');return s;};
S.bagdat=o=>{let s=MN(-34,50,o,'#e8c25a','#e8c25a',3,2)+MN(34,50,o,'#e8c25a','#e8c25a',3,2)+R(-27,-14,54,14,'#2f78b8');for(let i=0;i<8;i++)s+=WIN(-24.4+i*6.5,-11,3.6,11,o,'#e6e2cc');
 s+=R(-27,-15.6,54,2,'#e8c25a')+KB(-11,-15.6,10,'#e8c25a',12)+KB(11,-15.6,10,'#e8c25a',12);s+=HAC(-11,-27.6,'#e8c25a')+HAC(11,-27.6,'#e8c25a');return s;};
S.cifteMinare=o=>{let s=R(-17,-32,34,32,'#c4aa80')+P('M-8 0 V-24 Q0 -42 8 -24 V0Z','#241810')+R(-17,-34,34,2.4,'#2a9aa8')+CREN(-17,-34,34,'#c4aa80',6);
 for(const x of [-13,13]){s+=R(x-2.6,-54,5.2,22,'#c4aa80')+R(x-2.7,-50,5.4,2,'#2a9aa8')+R(x-2.7,-44,5.4,2,'#2a9aa8')+SPIRE(x,-54,6.4,10,'#2a9aa8');}return s;};
S.trabAya=o=>{let s=R(-20,-18,40,18,'#c8a878')+R(-9,-28,18,10,'#c8a878')+SPIRE(0,-28,22,16,'#a8582e')+`<path d="M0 -44 v-4 M-1.6 -46 h3.2" stroke="#e8c25a" stroke-width=".7"/>`;for(let i=0;i<4;i++)s+=WIN(-14+i*8,-13,3,12,o);return s;};
S.amasyaKaya=o=>{let s=P('M-52 0 L-48 -66 L-14 -70 L40 -64 L56 0Z','#a89878');for(let i=0;i<4;i++)s+=`<rect x="${f(-36+i*18)}" y="${f(-50+(i%2)*8)}" width="9" height="12" fill="#2a1d12" opacity=".82"/><rect x="${f(-37+i*18)}" y="${f(-52+(i%2)*8)}" width="11" height="2" fill="#6a5a42" opacity=".8"/>`;
 return s+R(-12,-80,20,10,'#b8a888')+CREN(-12,-80,20,'#b8a888',4);};
S.palis=o=>{let s='';for(let i=0;i<14;i++)s+=P(`M${f(-28+i*4)} 0 V-16 L${f(-26+i*4)} -20 L${f(-24+i*4)} -16 V0Z`,'#8a6a42',0);return s;};
S.ahsap=o=>R(-22,-14,44,14,'#e8d8b0')+P('M-30 -14 L-14 -34 L14 -34 L30 -14Z','#b5502e')+[0,1,2,3,4].map(i=>R(-19+i*9,-14,1.6,14,'#8a4a2a')+WIN(-15+i*9,-10,3,8,o,'#3a2a22')).join('');
S.tepeKule=(w,h)=>o=>R(-w/2,-h,w,h,'#b8523a')+CREN(-w/2,-h,w,'#b8523a',3)+WIN(-1,-h*.6,2,5,o);
S.ratusz=o=>{let s=R(-25,-20,50,20,'#d8b090');for(let i=0;i<7;i++)s+=`<path d="M${f(-22+i*6.5)} 0 V-8 a2.6 2.6 0 0 1 5.2 0 V0Z" fill="#2a1a10" opacity=".7"/>`;for(let i=0;i<9;i++)s+=P(`M${f(-25+i*5.6)} -20 L${f(-22.2+i*5.6)} -25 L${f(-19.4+i*5.6)} -20Z`,'#e8c8a0',0);for(let i=0;i<5;i++)s+=WIN(-19+i*9,-16.6,2.6,5.4,o);return s;};
S.stol=o=>R(-30,-24,60,24,'#b8523a')+P('M-32 -24 L-26 -36 L26 -36 L32 -24Z','#4a5a5a')+[0,1,2,3,4,5,6].map(i=>WIN(-26+i*8.6,-17,3,10,o)).join('');
S.gediminas=o=>tp(50,38,'#6a8a52')(o)+R(-9,-60,18,22,'#b8523a')+CREN(-9,-60,18,'#b8523a',4)+WIN(-1,-52,2,6,o);
Y.S=S;Y.dg=dg;Y.tp=tp;Y.kl=kl;Y.cm=cm;Y.ku=ku;Y.og=og;Y.go=go;
})();