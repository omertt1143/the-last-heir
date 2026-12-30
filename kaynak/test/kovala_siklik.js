/* Kovalamaca ne sıklıkta çıkıyor: bot N yolculuk yapar (3-9 gün). OLAY=1: her yola bir olaydan hemen sonra çıkılır (gerçek oyuncu gibi).
   NODE_PATH=…/node_modules OLAY=1 node kaynak/test/kovala_siklik.js . <tohum> <yolculuk> <asker> <nam puanı> <şehirde sn> <hız> <savaşılan devlet> */
const [,,KOK,seed,YOL,ORDU,ITB,SN,HIZ,SAVAS]=process.argv;const G=require('./jsdom_oyun.js')(KOK,+seed||1);const run=G.run;
const BAS=require('fs').readFileSync(KOK+'/kaynak/test/sweep158.py','utf8').split("JS='''")[1].split("'''")[0];
G.adv(2000);run('('+BAS.replace('async','')+')({})');G.adv(1000);
run(`(()=>{S.rp229serbest=1;S.yol199=null;if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=20000;S.gun=${process.env.GUN||60};S.itibar=${ITB};S.ordu={};if(${ORDU})askerEkle('azap',${ORDU});S.asker.sayi=${ORDU};S.stok.bugday=2000;S.sehir='bursa';S.gece37='kamp';window.__sav=${SAVAS||0};
 window.__KP=['hikayeKart','tanis','ruya','parsomen','dugun','aw','sohbet','enc','esirSecim','esir207','son','olay161','konusma','olum','kr226','dv67','savas','duello','kusatma','mola','yerOlay','ikna','kov218','hanciKonus'];
 window.__ID=['kr226','nr225','dv67','yr67','sonkart','mn61','mk61','bl208','sy220','vs227','lh175ov','np169k','tk238k','sr210','vs98','sf78','gz52','gc37','om99','kd99','tk191','nf193','al99','ml99'];
 window.__sil=()=>{const o=[];__KP.forEach(k=>{if(S[k]){o.push(k==='enc'?'enc:'+S.enc.tip:k==='kov218'?'kov:'+S.kov218.av:k);S[k]=null;}});__ID.forEach(i=>{const e=document.getElementById(i);if(e){o.push('#'+i);e.remove();}});if(window.__fl54&&__fl54.acik()){o.push('fl54');__fl54.kapat();}if(window.__kd99&&__kd99.kapat&&__kd99.acik()){o.push('kd99');__kd99.kapat();}S.can=100;S.enerji=100;return o;};})()`);
const say={};const ek=(k,n=1)=>say[k]=(say[k]||0)+n;let kv=0,or=0,izinli=0,aday=0,orAday=0,gunT=0,bas=[],basOr=[];
for(let t=0;t<+YOL;t++){
 for(let s=0;s<+SN;s+=5){G.adv(5000);const o=run('__sil()');o.forEach(x=>ek('şehir '+x));if(o.length)G.adv(4000);}
 run(`(()=>{S.av97=null;S.aktif=null;S.poz218=null;S.para=20000;S.stok.bugday=2000;S.itibar=${ITB};S.hizmet=null;S.panel=null;if(__sav){const me=CITIES[S.sehir],ks=[...new Set(Object.keys(CITIES).sort((x,y)=>Math.hypot(CITIES[x].x-me.x,CITIES[x].y-me.y)-Math.hypot(CITIES[y].x-me.x,CITIES[y].y-me.y)).map(sahipOf))].filter(k=>k!=='oyuncu').slice(0,__sav);ks.forEach(k=>{diplo(k).d='savas';});}
  S.ordu={};if(${ORDU})askerEkle('azap',${ORDU});S.asker.sayi=${ORDU};
  const L=Object.keys(CITIES).filter(c=>c!==S.sehir).map(c=>[c,yolBilgi(c)]).filter(x=>!x[1].deniz&&x[1].g>=3&&x[1].g<=9);const b=L.length?L[Math.floor(Math.random()*L.length)][0]:Object.keys(CITIES)[0];S.hedef=b;S.hedefYer=null;UI.erzakUyari=null;yolaBasla(true);if(${process.env.OLAY||0}){const y=__yt78.YT();y.so=y.t;}})()`);
 if(!run('!!S.aktif')){ek('çıkamadı');run("S.sehir=Object.keys(CITIES)[Math.floor(Math.random()*60)]");continue;}
 ek('yol');gunT+=run('S.aktif.gun');let gA=0,gO=0,gI=0,kvG=0,adm=0,b0=null;
 while(adm++<2500){run(`if(S.aktif&&${HIZ}>1)UI.hiz=${HIZ}`);G.adv(100);
  const r=JSON.parse(run(`JSON.stringify((()=>{const a=S.aktif;if(!a)return {bit:1};const P=yolXY(a),n=S.asker.sayi;const c=a.p>=.08&&a.p<=.7&&a.gun>=3&&!a.deniz&&S.ceteler.some(c=>{if(c.olu||c.prl||c.od||c.gorev||(a.cg&&a.cg[c.id])||c.sayi<Math.max(4,n*.9))return false;const d=Math.hypot(c.x-P.x,c.y-P.y);return d>3&&d<8;});
    let o=0;const D=S.npc169;if(D)for(const p of D.or){if(p.kul==='oyuncu'||diplo(p.kul).d!=='savas')continue;const A=CITIES[p.from],B=CITIES[p.to];if(Math.hypot(A.x+(B.x-A.x)*p.t-P.x,A.y+(B.y-A.y)*p.t-P.y)<=7&&p.sayi>=n*.6)o=1;}
    return {c,o,i:__yt78.izin(2),k:a.kv97&&a.kv97.tip,p:a.p,d:a.durdu,olay:__KP.some(k=>S[k])||__ID.some(i=>document.getElementById(i))};})())`));
  if(r.bit)break;if(r.c)gA=1;if(r.o)gO=1;if(r.i&&r.c)gI=1;if(r.k&&!kvG){kvG=r.k;}
  if(r.olay||r.d){G.adv(+process.env.OKU||6000);run('__sil()').forEach(x=>ek(x));run(`if(S.aktif){S.aktif.durdu=false;S.aktif.bekle218=false;UI.erzakUyari=null;zamanla();render();}`);}}
 if(gA)aday++;if(gO)orAday++;if(gI)izinli++;if(kvG==='cete')kv++;if(kvG==='or')or++;
  if(run('!!S.aktif')){ek('bitmedi');run('S.aktif=null');}
}
console.log(JSON.stringify({ordu:+ORDU,itb:+ITB,sn:+SN,hiz:+HIZ,savas:+SAVAS||0,yol:say.yol,ortGun:+(gunT/say.yol).toFixed(1),yolda_cete_yakin:aday,ayni_sure_izinli:izinli,CETE_KOVALADI:kv,duşmanOrduYakın:orAday,ORDU_KOVALADI:or,gun:run('S.gun'),say,err:G.err}));
