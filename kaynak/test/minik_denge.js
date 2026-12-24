/* Küçük oyunların zorluğu: beceri 0'dayken ortalama bir elin (0,25 sn tepki, el titremesi) kazanma oranı. node kaynak/test/minik_denge.js */
const fs=require('fs'),path=require('path');const G={};global.window={__mk61:{OYUN:G,ses(){},titre(){}}};
eval(fs.readFileSync(path.join(__dirname,'../../js/oyun_64_minik_ek.js'),'utf8'));
const W=414,H=736,dt=1/60,N=600,gs=s=>{let x=0;for(let i=0;i<6;i++)x+=Math.random()-.5;return x*s*1.41;};
const EL={ /* her karede bir kez; b: oyunun kendisi, o: durum, h: elin hafızası */
 r_ok(b,o,h){if(o.u||o.ok<=0||o.mt)return;if(!h.t){h.t=o.t+1.6+Math.random();o.n=[200,200];}if(o.t>=h.t){const i=[0,1,2].find(i=>!o.H[i].k),e=o.t;o.t+=.32;const p=b.yer(o,i,W,H);o.t=e;const s=b.sap(o);o.n=[p[0]-s[0]*.5-o.r*.7+gs(13),p[1]+20-s[1]*.5+gs(13)];b.birak(o);h.t=0;}},
 r_tas(b,o,h){if(o.as==='aci'||o.as==='guc'){const c=o.as==='aci'?.28:.8;if(h.as!==o.as){h.as=o.as;h.b=o.t+.9+Math.random()*1.2;}if(o.t<h.b||h.v==null){h.v=o.v;return;}if((h.v-c)*(o.v-c)<=0&&!h.p)h.p=o.t+Math.max(0,gs(.055)+.03);h.v=o.v;if(h.p&&o.t>=h.p){h.p=0;h.v=null;b.bas(o);}}else h.as=o.as;},
 r_at(b,o,h){(h.L=h.L||[]).push([o.x,o.v]);const g=h.L[Math.max(0,h.L.length-15)],z=g[0]+g[1]*.7;h.d=Math.abs(z)>.1?(z>0?-1:1):0;o.y=h.d;return h.d!==0;},
 r_fincan(b,o,h){if(o.as==='sec'&&o.t>.4){const d=Math.random()<[.95,.8,.62][o.tur]||0,s=d?o.P[o.n]:(o.P[o.n]+1+Math.floor(Math.random()*2))%3;b.bas(o,W*(.2+.3*s),H*.6,W,H);}},
 r_davul(b,o,h){h.i=h.i||0;if(h.i>15)return;if(h.z==null)h.z=o.L[h.i].t+gs(.075);if(o.t>=h.z){b.bas(o);h.i++;h.z=null;}},
 r_ors(b,o,h){if(h.n!==o.n7){h.n=o.n7;h.v=o.tav+gs(.05)+o.hz*gs(.09);}if(o.h>=h.v&&o.v<=.3){b.birak(o);return false;}return true;},
 r_halat(b,o,h){if(h.y!==o.y||h.b==null||o.bt<dt*2){h.y=o.y;if(o.bt<dt*2)h.b=.36+Math.abs(gs(.12));}if(o.bt>=h.b&&!(o.kay>0)){const s=Math.random()<.95?o.y:-o.y;b.bas(o,s<0?10:W-10,0,W);h.b=.36+Math.abs(gs(.12));}}};
let kotu=0;Object.keys(EL).forEach(k=>{let z=0;for(let n=0;n<N;n++){const b=G[k],o=b.kur(0,0),h={};o.W=W;o.Y=H;for(let i=0;i<60*90&&o.son==null;i++){const s=EL[k](b,o,h);b.adim(o,dt,s);}z+=o.son?1:0;}const y=Math.round(z/N*100);console.log(k,'%'+y);if(y<35||y>93)kotu++;});
console.log(kotu?'DENGE BOZUK '+kotu:'TEMİZ');
