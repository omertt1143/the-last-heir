/* Gizli işlerle geçen günler: her gün ~87 enerji (handa dinlenme + gün), işler sırayla seçilir ve oyunlar GERÇEKTEN oynanır (usta el).
   Oyunun kuralları aynen: aynı gün/hafta aynı işte kazanç düşer, büyük işlerin bekleme günü, aranma (günde 1,5 söner), aranma 40 üstünde iş bitse de yakalanma.
   Seçenek: AYAR=simdi|yeni  (yeni: oyun_56'nın yeni sabitlerini okur)  node olc_gizligun.js <gün=60> [şehir değiştir: 0/1] */
'use strict';
const {O}=require('./ortak.js');const {hazir,oyna}=require('./gz.js');const {GZ,S}=hazir(1);const {OYUN,EL}=require('./olc_gizli.js');
const GUN=+process.argv[2]||60,EL1=EL[process.env.EL||'usta'];const C=O.oy('window.__gz52.C')||{};
const ENRJ=C.ENRJ||{kese:10,yuzuk:8,konak:15,kayik:14,ferman:14,baskin:22,konvoy:28,saray:35},BEK=C.BEK||{baskin:3,konvoy:7,saray:20};
const HT={};for(const i of GZ.IS)HT[i.k]=i.ht;const carp=[1,1.3,1.6,1.9,2.2];const L0=+process.env.LV||5;const LVK=process.env.LVK?JSON.parse(process.env.LVK):{};const Lk=k=>LVK[k]||L0;
let heat=0,top=0,gun=0,kov=0,shIs=0,yol=0,enArt=0;const HOP=+process.env.HOP||0;const TNA={konak:1,kayik:1,ferman:2,baskin:2,konvoy:2,saray:2};const bk={},hf=[],say={},kaz={},yak={};const ort={};/* iş başına gözlenen ortalama net */
const payF=(k,nGun,nHafta)=>k==='yuzuk'?1:[1,1,.7,.5,.35][Math.min(4,nGun)]*[1,1,.85,.7,.55,.45][Math.min(5,nHafta)];
for(gun=0;gun<GUN;gun++){if(yol>0){yol--;enArt+=12;continue;}let en=Math.min(100,87+enArt);enArt=0;const bugun={};if(HOP&&(kov>0||heat>=40)){kov=0;heat=0;shIs=0;yol=1;enArt=12;continue;}if(kov>0){kov--;heat=Math.max(0,heat-1.5);continue;}
 for(let g=0;g<12&&en>0;g++){const ad=Object.keys(ENRJ).filter(k=>en>=ENRJ[k]&&!(bk[k]>gun)&&(!HOP||shIs>=(TNA[k]||0)));if(!ad.length)break;
  const deg=k=>{const nh=hf.filter(x=>gun-x[0]<7&&x[1]===k).length;const tah=(ort[k]!=null?ort[k]:GZ.IS.find(i=>i.k===k).para*carp[Lk(k)-1]*.9)*payF(k,bugun[k]||0,nh);return tah/ENRJ[k];};
  ad.sort((a,b)=>deg(b)-deg(a));const k=ad[0];if(deg(k)<=0)break;en-=ENRJ[k];const nh=hf.filter(x=>gun-x[0]<7&&x[1]===k).length;const pf=payF(k,bugun[k]||0,nh);bugun[k]=(bugun[k]||0)+1;hf.push([gun,k]);
  const r=oyna(GZ,k,Lk(k),(o,G,dt,s)=>{if(!s.ZG)s.ZG=GZ.GZ;return OYUN[k](EL1)(o,G,dt,s);},{sure:k==='konvoy'?900:k==='saray'?600:300});
  /* politikayı her karede yeniden kurmamak için: */
  let net;const ya=heat<40?0:Math.min(.5,(heat-30)/140);
  if(r.zafer&&r.para>0){if(k!=='yuzuk'&&Math.random()<ya){net=-Math.round(r.taban*pf*.15);kov=4;yak[k]=(yak[k]||0)+1;}else net=k==='yuzuk'?r.net:Math.round(r.para*pf);heat=Math.min(100,heat+HT[k]);if(BEK[k])bk[k]=gun+BEK[k];kaz[k]=(kaz[k]||0)+1;shIs++;}
  else{net=r.net;heat=Math.min(100,heat+Math.round(HT[k]*1.6));}
  say[k]=(say[k]||0)+1;ort[k]=ort[k]==null?net/pf:Math.max(ort[k]*.7+.3*net/Math.max(.3,pf),1);top+=net;if(kov)break;}
 heat=Math.max(0,heat-1.5);}
O.yaz(JSON.stringify({gun:GUN,LVK,gunluk:Math.round(top/GUN),top,say,kaz,yak,heat:Math.round(heat)}));
