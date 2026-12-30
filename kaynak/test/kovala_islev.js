/* Kovalamaca çalışıyor mu: avlanma, kervan, lord, çetenin ve lordun kovalaması. Olaylar arası bekleme AÇIKKEN bakar (av97.py kapatır). NODE_PATH=…/node_modules node kaynak/test/kovala_islev.js */
const KOK=process.argv[2]||require('path').join(__dirname,'../..');const G=require('./jsdom_oyun.js')(KOK,7);const run=G.run,J=c=>JSON.parse(run('JSON.stringify('+c+')')||'null');let kotu=0;const ol=(a,ok,e)=>{console.log((ok?'✓ ':'✗ ')+a,ok?'':JSON.stringify(e));if(!ok)kotu++;};
const BAS=require('fs').readFileSync(KOK+'/kaynak/test/sweep158.py','utf8').split("JS='''")[1].split("'''")[0];G.adv(2000);run('('+BAS.replace('async','')+')({})');G.adv(1000);
run(`S.rp229serbest=1;S.yol199=null;if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});
window.kur=(o)=>{clearInterval(TICK);['aktif','av97','avk97','dv67','enc','konusma','hikayeKart','olay161','son','poz218','mola','savas','duello','kov218','kr226','esir207','esirSecim','encCete','hizmet','kvS97','parsomen','ruya','tanis'].forEach(k=>S[k]=null);['np169k','nr225','kr226','fl54','dv67','tk238k','bl208','nf193','gc37','bl79','om99','kd99','al99'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});if(__fl54.acik())__fl54.kapat();
 UI.hiz=1;S.gun=800;S.para=3000;S.can=100;S.enerji=100;S.gorevler=[];S.nem238=[];S.ordu={};if(o.n)askerEkle('azap',o.n);S.asker.sayi=o.n;S.stok.bugday=900;S.gece37='kamp';S.diplo={};S.sehir='edirne';S.mod='dunya';UI.sekme='harita';S.panel=null;S.ceteler=[];S.npc169=null;render();
 if(o.cete){const A=CITIES.edirne;let x,y;for(let a=0;a<6.3;a+=.3){x=A.x+Math.cos(a)*7;y=A.y+Math.sin(a)*7;if(!denizde(x,y))break;}S.ceteler=[{id:'cete_t',c:'edirne',x,y,sayi:o.cete,ad:'Kara Yusuf',dog:S.gun,omur:60}];ceteSenkron();render();}const Y=__yt78.YT();Y.ys=0;Y.so=Y.t;};
window.bas=s=>{const b=document.querySelector(s);if(!b||b.disabled)return false;b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true;};
window.tem=()=>{['kr226','son','dv67','konusma','olay161','hikayeKart','mola'].forEach(k=>S[k]=null);['kr226','dv67','nr225','bl208','kd99','om99','al99','nf193','sf78'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});if(__fl54.acik())__fl54.kapat();}`);
const yur=(kos,n=900)=>{for(let i=0;i<n;i++){G.adv(100);run('tem()');if(run(kos))return i/10;}return null;};
/* 1 sen kovala: çete */
run('kur({n:33,cete:12})');run("__av97.kart('cete_t')");ol('çeteye dokununca kart ve düğme',run("!!document.querySelector('[data-av=bas]:not([disabled])')"));run("bas('[data-av=bas]')");G.adv(1500);
ol('peşine düşünce şerit çıkıyor',/Kara Yusuf/.test(run("(document.getElementById('av97')||{}).textContent||''")),run("(document.getElementById('av97')||{}).textContent||''"));let s=yur("!!S.savas||!S.av97");ol('33 asker 12 haydudu yakalıyor, savaş açılıyor',run('!!S.savas'),s);console.log('   sn',s);
/* 2 kervan */
run('kur({n:60})');run("(()=>{const D=__yh169.N(),k=D.kv[0];Object.assign(k,{from:'edirne',to:'selanik',t:.1,kul:'ven',sayi:20});window.__k=k.id;__yh169.kartAc(k.id);})()");ol('kervan kartında peşine düş',run("bas('[data-av=bas]')"));s=yur("!!S.savas||!S.av97");ol('kervan yakalanınca savaş',run('!!S.savas'),s);
/* 3 lord ordusu, barışta iki kez sorar */
run('kur({n:60})');run("(()=>{const D=__yh169.N(),k=D.or.find(o=>o.kul!==sahipOf('edirne')&&o.kul!=='oyuncu')||D.or[0];Object.assign(k,{from:'edirne',to:'selanik',t:.1,sayi:20});window.__k=k.id;window.__kul=k.kul;__yh169.kartAc(k.id);})()");run("bas('[data-av=bas]')");ol('lorda saldırmak ikinci kez soruyor',run("!!document.querySelector('[data-em]')&&!S.av97"));run("bas('[data-em]')");s=yur("!!S.savas||!S.av97");ol('lord ordusu yakalanınca savaş',run('!!S.savas&&diplo(__kul).d==="savas"'),s);
/* 4 onlar kovalar: olaydan hemen sonra yola çıkılıyor */
const yola=(n)=>{run(`kur({n:${n}});S.hedef='belgrad' in CITIES?'belgrad':'selanik';yolaBasla(true);S.aktif.encAt=2;S.aktif.duraklar=[];`);};
const koy="(()=>{const a=S.aktif,P=yolXY(a);let x,y;for(let g=0;g<6.3;g+=.3){x=P.x+Math.cos(g)*5;y=P.y+Math.sin(g)*5;if(!denizde(x,y))break;}S.ceteler=[{id:'cete_t',c:'edirne',x,y,sayi:14,ad:'Kara Yusuf',dog:S.gun,omur:60}];ceteSenkron();})()";
yola(5);console.log('   yol günü',run('S.aktif.gun'));
let bs=null;for(let i=0;i<900&&run('!!S.aktif');i++){G.adv(100);run('tem()');if(i%50===0)run('if(S.aktif&&!S.aktif.kv97)'+koy);if(run('!!(S.aktif&&S.aktif.kv97)')){bs=i/10;break;}}
ol('az askerle çete peşine düşüyor (olaydan kaç sn sonra)',bs!=null,bs);console.log('   sn',bs);G.adv(200);
ol('kırmızı şerit',/peşinde/.test(run("(document.getElementById('av97')||{}).textContent||''")));console.log('   ',run("(document.getElementById('av97')||{}).textContent"),'|',run("(document.getElementById('bl79')||{}).textContent"));
s=yur("!!S.kov218||!S.aktif||!S.aktif.kv97");console.log('   sonuç',run("S.kov218?'yakalandı':'kurtuldu'"),s,run('JSON.stringify(S.kov218)'));
if(run('!!S.kov218')){ol('haraç düğmesi',run("bas('[data-kv=harac]')")&&!run('!!S.kov218'));}
ol('15 gün dolmadan ikinci çete düşmez',J('S.kvS97')!=null);
/* 5 düşman lord */
yola(10);run("(()=>{const D=__yh169.N();window.__o=D.or[0];__o.kul=[...new Set(Object.keys(CITIES).map(sahipOf))].find(k=>k!==sahipOf('edirne')&&k!=='oyuncu');diplo(__o.kul).d='savas';})()");bs=null;for(let i=0;i<900&&run('!!S.aktif');i++){run("(()=>{const a=S.aktif,o=__o;if(a&&!a.kv97&&!o.av){o.from=a.from;o.to=a.to;o.t=Math.max(0,a.p-.12);o.gun=a.gun;o.sayi=40;}S.ceteler=[];})()");G.adv(100);run('tem()');if(run('!!(S.aktif&&S.aktif.kv97)')){bs=i/10;break;}}
ol('savaştaki lordun ordusu peşine düşüyor',bs!=null&&run("S.aktif.kv97.tip")==='or',bs);console.log('   sn',bs,run("(document.getElementById('bl79')||{}).textContent"));
/* 6 kaçırılan kızın kardeşi / soyulan kervan arayı beklemez */
yola(5);run("S.kvS97=S.gun;S.avk97={kul:'ven',gun:S.gun-1};S.hedef=null;S.aktif.gun=Math.max(5,S.aktif.gun)");bs=null;for(let i=0;i<900&&run('!!S.aktif');i++){run('S.ceteler=S.ceteler.filter(c=>/cete_k/.test(c.id))');G.adv(100);run('tem()');if(run('!!(S.aktif&&S.aktif.kv97)')){bs=i/10;break;}}
ol('soyduğun kervanın adamları 15 günü beklemez',bs!=null,bs);
/* 7 büyük orduyu küçük çete kovalamaz */
yola(80);let k=0;for(let i=0;i<900&&run('!!S.aktif');i++){if(i%50===0)run(koy);G.adv(100);run('tem()');if(run('!!(S.aktif&&S.aktif.kv97)')){k=1;break;}}ol('80 askeri 14 kişilik çete kovalamaz',!k);
console.log('hata',JSON.stringify(G.err));console.log(kotu?'SORUN '+kotu:'TEMİZ');
