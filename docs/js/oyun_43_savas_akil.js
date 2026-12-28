/* ================= MEDENİYETLER: savaşta kim nasıl dövüşür =================
   Bütün denge bu tablodadır. Sayılar temel birliğe (savas.js TIP) göre çarpandır; yazılmayan 1'dir.
   can, vur, hiz · ok (ok hasarı), okm (menzil), okcd (iki atış arası) · zirh (oktan alınan hasar)
   mizrak: uzun mızrak, atlı önden çarpamaz, uzaktan dürter · tuf: çarpışmadan önce tüfek ya da tabanca {men,n,cd}
   del: atışı kalkanı deler (tüfek, kundaklı yay) · carp: süvarinin koşarak çarpması · yar: kalkan duvarını yarar
   atli: okçusu at üstünde · duv: kalkan duvarı ne kadar sağlam (küçük = iyi)
   dis: disiplin 0–1; düşükse geri çekilenin peşine kolay takılır · inat: moral · plan: komutanın sevdiği oyun */
window.MED={
 osm:{ad:'Osmanlı',dis:.75,inat:1.15,plan:'hilal',oran:[.45,.3],renk:'#2b62ad',src:['d_p','d_o','d_s'],
  p:{ad:'Yeniçeri',can:1.12,vur:1.12,duv:.8,tuf:{men:190,n:30,cd:7}},o:{ad:'Kemankeş',okm:1.12,okcd:.82},s:{ad:'Sipahi',hiz:1.08},
  soz:'Yeniçeri göğüs göğüse gelmeden tüfeğini boşaltır, kalkan duvarı en sağlam onunkidir. Kemankeş uzağa ve hızlı atar.'},
 alm:{ad:'Alman',dis:.9,inat:1.1,plan:'savun',oran:[.55,.25],renk:'#c89a1c',src:['e_p','v_o','e_s'],
  p:{ad:'Landsknecht',can:1.15,vur:1.05,hiz:.88,mizrak:1,duv:1.1},o:{ad:'Arkebüzcü',ok:2.5,okm:.84,okcd:2.25,del:1},s:{ad:'Reiter',can:1.1,hiz:.95,tuf:{men:120,n:44,cd:6}},
  soz:'Uzun mızrak ormanı: atlı önden giremez ama ağır yürür. Arkebüz kalkanı deler, yavaş dolar. Reiter yaklaşıp tabancasını boşaltır.'},
 fra:{ad:'Fransız',dis:.5,inat:1,plan:'yuklen',oran:[.45,.22],renk:'#35489c',src:['e_p','v_o','e_s'],
  p:{ad:'Mızraklı piyade',mizrak:1,hiz:.94},o:{ad:'Arbaletçi',ok:1.85,okcd:1.9,del:1},s:{ad:'Jandarm',can:1.28,vur:1.1,hiz:.96,zirh:.6,carp:1.22},
  soz:'Jandarm zırhlı şövalyedir: ok zor işler, koşarak çarpması hat dağıtır. Şövalye kaçanı kovalamaya dayanamaz.'},
 ven:{ad:'Venedik',dis:.8,inat:.95,plan:'savun',oran:[.45,.37],renk:'#9c2340',src:['e_p','v_o','e_s'],
  p:{ad:'Zırhlı fanti',can:1.2,vur:1.12,zirh:.6,hiz:.94},o:{ad:'Arbaletçi',ok:2.15,okm:1.1,okcd:1.95,del:1},s:{ad:'Stradiot',hiz:1.22,can:.88},
  soz:'Zırhlı fantiye ok az işler. Arbalet uzaktan kalkanı deler ama geç kurulur. Stradiot hafif ve çok hızlıdır, vur kaç için biçilmiş.'},
 ita:{ad:'İtalyan',dis:.65,inat:.9,plan:'pusu',oran:[.48,.27],renk:'#7a3f91',src:['e_p','v_o','e_s'],
  p:{ad:'Pikeli fante',mizrak:1},o:{ad:'Arkebüzcü',ok:2.4,okm:.86,okcd:2.2,del:1},s:{ad:'Kondotiyer',can:1.18,vur:1.1,zirh:.75,carp:1.12},
  soz:'Mızrak ve arkebüz birlikte çalışır. Paralı askerdir: iyi dövüşür, bozulunca çabuk kaçar.'},
 mos:{ad:'Moskof',dis:.7,inat:1.4,plan:'savun',oran:[.52,.26],renk:'#3b7a45',src:['r_p','e_o','e_s'],
  p:{ad:'Strelets',vur:1.38,can:1.02,hiz:.95,tuf:{men:170,n:32,cd:8}},o:{ad:'Okçu',okm:1.04},s:{ad:'Boyar süvarisi',can:1.05},
  soz:'Strelets önce tüfeğini atar, sonra berdişiyle girer; yakında en sert piyade odur. İnatçıdır, kolay kaçmaz.'},
 kir:{ad:'Kırım',dis:.35,inat:.95,plan:'sahte',oran:[.25,.42],renk:'#2c8a8a',src:['d_p','d_s','d_s'],
  p:{ad:'Tatar piyadesi',can:1.12,vur:1.1,hiz:1.06},o:{ad:'Atlı okçu',atli:1,hiz:2.05,can:1.25,okm:.86,okcd:.95},s:{ad:'Nogay atlısı',hiz:1.2,can:.92},
  soz:'Okçusu at üstündedir: vurur, kaçar, peşine düşeni yorar. Piyadesi zırhsız ama çeviktir, uzun mızrak görünce yandan dolaş.'},
 leh:{ad:'Leh',dis:.45,inat:1.05,plan:'yuklen',oran:[.38,.25],renk:'#c23a4c',src:['e_p','e_o','e_s'],
  p:{ad:'Hajduk',can:.94,tuf:{men:170,n:26,cd:8}},o:{ad:'Kazak okçusu',okcd:.92},s:{ad:'Kanatlı hüsar',can:1.22,vur:1.12,hiz:1.06,carp:1.6,yar:1},
  soz:'Kanatlı hüsarın hücumu kalkan duvarını bile yarar. Uzun mızrağın karşısında durur. Piyadesi hafiftir.'},
 saf:{ad:'Safevi',dis:.5,inat:1.1,plan:'hilal',oran:[.38,.28],renk:'#c9481f',src:['f_p','e_o','d_s'],
  p:{ad:'Tüfengçi',vur:1.05,can:.95,hiz:1.04,tuf:{men:200,n:28,cd:8}},o:{ad:'Kızılbaş okçusu',okm:1.06},s:{ad:'Kızılbaş süvarisi',vur:1.22,hiz:1.12,carp:1.15},
  soz:'Kızılbaş süvarisi hızlı ve hiddetlidir, yandan girince çok can alır. Tüfengçi uzaktan ateş eder ama kalabalıkta tutunamaz.'},
 hay:{ad:'Haydut',dis:.25,inat:.75,plan:'yuklen',oran:[.5,.25],src:['h_p','e_o','e_s'],p:{},o:{},s:{}},
 yok:{ad:'',dis:.6,inat:1,plan:'hilal',oran:[.47,.28],src:['e_p','e_o','e_s'],p:{},o:{},s:{}}};
/* bunlar yalnız usta askerde bulunur (tier 3: yeniçeri, jandarm, hüsar…); çırak tüfeksizdir ama kalkanı, mızrağı, yayı aynıdır */
window.MED_USTA={p:['tuf','vur'],o:['okcd'],s:['tuf','yar','carp','zirh','vur']};
/* SAVAŞ KİTAPLARI: okunan her kitap meydanda bir şey değiştirir (motor: AYAR.kt, oyun_44; kitap sayfası: oyun_99_kitap) */
window.KITAP_SAVAS={
 taktika:['iz','Sahte kaçışı tanırsın, ağaçların arasındaki pusuyu görürsün. Göçebe kaçarsa peşine düşme, dönmesini bekle.'],
 anabasis:['cekil','Geri çekilen askerin daha hızlı gider, sırtından yediği vuruş fazladan can almaz.'],
 stratagemata:['hile','Vurup geri çekildiğinde peşine takılan düşman artar. Kopanı okçun ve atlın karşılasın.'],
 furusiyye:['at','Atlın kısa koşudan sonra da sert çarpar. Vur, geri çek, yeniden sür.'],
 vegetius:['yuru','Kalkan duvarı yürürken de oktan korur ve daha hızlı ilerler. Okçuyu ardına al, birlikte yürüt.'],
 gallia:['cift','Kalkan duvarı arkadan gelene de kapalıdır. Sarıldığında bozma, yardım yetişsin.'],
 makyavel:['saf','Kalkan duvarındaki asker vuruşundan bir şey yitirmez.'],
 iskender:['ors','Piyaden önden tutarken arkadan vurduğun düşman daha çok can verir.'],
 tevarih:['kol','İkiye böldüğün birliğin kolları daha hızlı yürür. Kanatları aç, düşmanı ortana al.'],
 zafername:['korku','Bozulan düşman daha geç toparlanır. Kaçanı bırak, ayakta kalana dön.'],
 babur:['yaylim','Tüfekli ve tabancalı askerin daha çabuk doldurur.'],
 korkut:['yurek','Askerin daha geç bozulur.'],
 sehname:['sancak','Sancağının askere verdiği yürek daha uzaktan duyulur.'],
 ilyada:['pusu','Ağaçların arasına sakladığın birlik daha geç görülür, çıkınca daha sert vurur.'],
 igor:['topar','Bozulan askerin yarı sürede toparlanıp döner.'],
 aelian:['kama','Atlın piyadeye önden çarpınca da hattı sarsar. Tek yere yığ, hattı oradan yar.'],
 strategikon:['ikihat','Taktiğin 50 olmadan da yedek kuvvet ayırabilirsin. Geride tut, hat sallanınca sür.'],
 tuhfe:['silahsor','Kendi kılıcın ve okun beşte bir daha sert işler.']};
/* SAVAŞ DÜZENLERİ: kitaptan öğrenilen diziliş (oyun_44 duzenKur). Gizli güç VERMEZ (Ömer: taktik seçenek değil, sahada yapılan harekettir):
   yalnız askeri o şekle dizer, üstünlük duruştan gelir (hangi yana bakan kalkan, siperdeki okçu, toplu atlı). k: kitaplardan biri yeter · n: ne işe yarar · y: nasıl oynanır */
window.KITAP_DUZEN={
 testudo:{k:['vegetius'],ad:'Kaplumbağa',n:'Üç yanı kalkan, okçu içeride',y:'Sıkı dur, okunu boşalttır. Arkan açıktır, atlın orayı beklesin.'},
 falanks:{k:['anabasis','aelian'],ad:'Falanks',n:'Dar ve derin kalkan, yanında atlı',y:'Ön taraf zor yarılır. Yanlarını atlın korusun.'},
 kalkanokcu:{k:['makyavel'],ad:'Kalkan ve ok hattı',n:'Uzun duvar, ardında siperde okçu',y:'Yerinde dur, okçun eritsin. Yaklaşanı duvar tutar.'},
 cekic:{k:['furusiyye'],ad:'Çekiç ve örs',n:'Piyade tutar, atlı tek yanda toplu',y:'Piyaden tutarken atlını düşmanın arkasına sür.'},
 hilal:{k:['taktika'],ad:'Hilâl',n:'Orta geride, iki kanat önde',y:'Düşman ortaya girince kanatlarla iki yandan kapat.'},
 sahte:{k:['iskender','stratagemata'],ad:'Sahte çekilme',n:'Önde yem piyade, geride tuzak',y:'Çarpışınca piyadeni geri çek. Peşine takılanı atlın ve okçun karşılasın.'},
 tabur:{k:['tevarih'],ad:'Tabur',n:'Dört yanı kalkan, okçu içeride',y:'Etrafın sarılsa da açık yanın yok. Sabret, okçun iş görsün.'},
 kama:{k:['aelian'],ad:'Kama',n:'Atlı önde üçgen, piyade ardında',y:'Atlını tek yere hücum ettir, piyaden ardından gelsin. Uzun mızrağa sürme.'},
 ikihat:{k:['strategikon'],ad:'İki hat',n:'Önde duvar, geride ikinci hat',y:'Ön hat sallanınca ikinci hat arkasını kapatır.'}};
window.duzenKitap=id=>Object.keys(KITAP_DUZEN).filter(k=>KITAP_DUZEN[k].k.includes(id)).map(k=>KITAP_DUZEN[k].ad);
/* ================= DÜŞMAN KOMUTANI =================
   Zar atmaz: medeniyetine, araziye ve senin ordunun dizilişine bakıp bir oyun seçer.
   hilal   atlısını iki kanada böler, piyadesi iki uçtan sarar
   yuklen  bütün ağırlığı zayıf kanadına verir, ok savaşını kısa keser
   savun   yerinden kıpırdamaz, atışla yıpratır, senin gelmeni bekler
   sahte   vurur, kaçar gibi yapar, peşinden geleni dönüp karşılar
   pusu    atlısının yarısını ağaçların arasına saklar
   Safhalar: yaklas → ok → vur (→ cekil → karsila → vur) · karsila: sen hücuma kalkarsan mızraklar dikilir
   Geri çekilen askerinin peşine disiplini yetmeyen düşman takılır: hattından kopar (u.dag), savunmasız kalır.
   Aynı numarayı üst üste yutmaz; dalga aralarında da ders alır. */
window.DusmanAkli=function(M){
 const {uzak,yakin,yuru,serbest,darbe,okAt,tufekAt,okMenzil,korunur,yazi,cl,bilgi}=M;
 let A,B,D,H;const DERS={duvar:0,hucum:0,geri:0,n:0};
 const ort=L=>{let x=0,y=0;for(const u of L){x+=u.x;y+=u.y;}return {x:x/L.length,y:y/L.length};},rol=(L,r)=>L.filter(u=>u.rol===r&&!u.kac&&!(u.boz>0)&&!(u.dost&&u.giz));
 function planSec(){const I=bilgi(),n=B.length||1,o=rol(B,'o').length/n,s=rol(D,'s').length;let p=I.med.plan;
  if(I.dalga>1&&s>5&&I.pusu)p='pusu';/* ilk dalga görüldü, ikincisi saklanır */
  if(p==='pusu'&&(!I.pusu||s<6))p='hilal';if(p==='savun'&&o>.45)p='yuklen';/* okçusu çok olana karşı beklemek ölmektir */if(p==='hilal'&&s<4)p='yuklen';return p;}
 function kur(b,d,h){B=b;D=d;H=h;A={faz:'yaklas',t:0,dt:0,top:0,yan:0,kand:DERS.geri>2?1:0,kovT:0,cek:0,soz:{}};A.plan=planSec();
  const P=rol(D,'p');A.bas=ort(P.length?P:D);
  if(P.length){const c=ort(P),g=Math.max(1,...P.map(u=>Math.abs(u.x-c.x)));P.forEach(u=>{u.sira=(u.x-c.x)/g;u.kol=0;});
   const s=P.slice().sort((a,b)=>b.y-a.y),n=Math.min(30,Math.ceil(P.length/2));s.forEach((u,i)=>u.kol=i/n|0);
   for(let k=0;k*n<P.length;k++){const L=P.filter(u=>u.kol===k).sort((a,b)=>a.x-b.x);L.forEach((u,i)=>{u.yer=i-(L.length-1)/2;u.sira=L.length>1?u.yer/((L.length-1)/2):0;});}}
  D.forEach(u=>{u.st=0;u.vt=0;u.kan=0;u.bekler=0;u.kacis=7;u.ok=u.T.del?18:34;u.yn=0;u.pusu=0;});
  const Q=rol(D,'s').sort((a,b)=>a.x-b.x);if(A.plan==='hilal')Q.forEach((u,i)=>u.yn=i<Q.length/2?-1:1);
  if(A.plan==='pusu'){const I=bilgi().pusu;Q.slice(0,Math.ceil(Q.length/2)).forEach((u,i)=>{const p=serbest(I.x+(i%4-1.5)*32,I.y+(i>>2)*34);u.x=u.ex=u.sx=p.x;u.y=u.ey=u.sy=p.y;u.pusu=1;u.giz=1;});}
  A.pn=P.length;}
 const IPUCU={hilal:'Atlısı iki kanada bölünmüş, seni sarmak isteyecek.',yuklen:'Bütün ağırlığı bir kanada yığılıyor.',savun:'Yerini tutuyor, senin gelmeni bekliyor.',sahte:'Bozkır usulü: kaçar gibi yaparsa peşine düşme.',pusu:'Atlısının bir kısmı ortada yok. Ağaçlıklara dikkat.'};
 function soyle(k,s){if(A.soz[k])return;A.soz[k]=1;yazi(s);}
 function faz(f){A.faz=f;A.t=0;if(f==='ok'){A.p0=rol(D,'p').reduce((a,u)=>a+u.can,0);if(A.plan!=='savun')soyle('ok','Düşman okçusu öne çıktı');}if(f==='karsila')soyle('kar','Düşman seni karşılamak için durdu');
  if(f==='vur')soyle('vur',A.pn>7?(A.plan==='yuklen'?'Düşman bir kanadına yükleniyor':'Düşman seni sarmaya geliyor'):'Düşman hücuma kalktı');}
 function dusun(){const P=rol(D,'p'),O=rol(D,'o'),bp=rol(B,'p'),N=bp.length>3?bp:B.filter(u=>!u.giz);if(!D.length)return;if(!N.length)N.push(...B);const m=ort(N),e=ort(P.length?P:D);let ax=m.x-e.x,ay=m.y-e.y;const L=Math.hypot(ax,ay)||1;ax/=L;ay/=L;if(A.faz==='vur'&&A.a){ax=A.a.x;ay=A.a.y;}
  A.m=m;A.a={x:ax,y:ay};A.n={x:ay,y:-ax};A.gw=0;for(const u of N)A.gw=Math.max(A.gw,Math.min(320,Math.abs((u.x-m.x)*A.n.x+(u.y-m.y)*A.n.y)));
  /* senin süvarinin olmadığı kanat zayıf kanattır */if(!A.yan){let s=0;for(const u of rol(B,'s'))s+=Math.sign((u.x-m.x)*A.n.x+(u.y-m.y)*A.n.y);A.yan=s>0?-1:s<0?1:m.x>H.w/2?1:-1;}
  let gelen=0,dm=1e9,ger=0;for(const u of B){if(u.giz)continue;const d=uzak(u,e);if(d<dm)dm=d;if(u.ger&&u.yur)ger++;if(u.rol!=='o'&&u.mv>0&&!u.ger&&d<420&&(u.x-(u.gx==null?u.x:u.gx))*-ax+(u.y-(u.gy==null?u.y:u.gy))*-ay>5)gelen++;u.gx=u.x;u.gy=u.y;}
  const dov=B.filter(u=>u.rol!=='o').length||1;A.hucum=gelen/dov>.32||gelen>9;if(A.hucum)DERS.hucum++;if(bp.some(u=>u.dv))DERS.duvar++;DERS.n++;
  /* sahte çekilme: kaçanı gören, disiplini yetmeyen kopar */
  A.kovT-=.5;if(ger>3&&A.kovT<=0){const kop=1-bilgi().med.dis*.7-A.kand*.34+(M.kt('hile')?.2:0);let n=0;for(const u of D){if(u.kac||u.boz>0||u.rol==='k'||u.rol==='o'||u.dag>0)continue;if((u.no*37%100)/100>=kop)continue;let y=0;for(const b of B)if(b.ger&&b.yur&&uzak(u,b)<235){y=1;break;}if(y){u.dag=6.5;u.bekler=0;n++;}}
   if(n>2){A.kovT=14;A.kand++;DERS.geri++;yazi('Düşman peşine takıldı, hattı bozuldu!');M.say('tuzak');}else if(kop<=.12)soyle('yut','Düşman bu numarayı yutmadı');}
  if(A.faz==='yaklas'||A.faz==='ok'){if(A.plan==='savun')A.c=serbest(A.bas.x,A.bas.y);else{const u=350,k=A.plan==='yuklen'?A.yan*130:0;A.c=A.c&&A.faz==='ok'?A.c:serbest(cl(m.x-ax*u+A.n.x*k,120,H.w-120),Math.max(110,m.y-ay*u+A.n.y*k));}}
  const d0=P.length?P.reduce((a,u)=>a+(u.slot?uzak(u,u.slot):99),0)/P.length:0,can=P.reduce((a,u)=>a+u.can,0);
  if(A.faz==='yaklas'){if(A.hucum&&dm<330)faz('karsila');else if(A.t>16||d0<34)faz(O.length>3?'ok':'vur');}
  else if(A.faz==='ok'){const sv=A.plan==='savun',ab=O.reduce((a,u)=>a+(u.ok>0),0);if(A.hucum&&dm<330)faz('karsila');else if(A.t>(sv?46:A.plan==='yuklen'?5:16)||ab<3||can<A.p0*(sv?.7:.8))faz('vur');}
  else if(A.faz==='karsila'){if(!A.hucum&&A.t>(A.plan==='savun'?8:3.5)||A.t>12)faz('vur');}
  else if(A.faz==='vur'){if(A.plan==='sahte'&&A.t>8&&A.cek<2&&P.length>5){A.cek++;A.c=serbest(cl(e.x-ax*190,100,H.w-100),Math.max(90,e.y-ay*190));A.faz='cekil';A.t=0;soyle('cek',M.kt('iz')?'Kaçışları sahte, peşlerine düşme!':'Düşman kaçıyor');}}
  else if(A.faz==='cekil'&&A.t>4.5)faz('karsila');
  for(const u of P)u.slot=serbest(A.c.x+A.n.x*(u.yer||0)*31-ax*(u.kol||0)*32,A.c.y+A.n.y*(u.yer||0)*31-ay*(u.kol||0)*32);}
 function vurus(u,v,T,dt,hz){const d=uzak(u,v);if(d<=T.menzil){if(u.cd<=0)darbe(u,v);u.kos=0;return true;}yuru(u,v.x,v.y,T.hiz*(hz||1),dt);if(d<260)u.kos+=dt;return false;}
 function piyade(u,dt){const T=u.T;let v=u.hedef;u.ara=(u.ara||0)-dt;if(!v||v.can<=0||v.giz||u.ara<=0){u.ara=.45;v=yakin(u,B,A.faz==='vur'||u.dag>0?9999:T.menzil+46,null,true);u.hedef=v;}
  if(u.dag>0){u.dag-=dt;if(v)vurus(u,v,T,dt,1.14);return;}
  const d=v?uzak(u,v):1e9;if(A.faz==='cekil'){if(u.slot)yuru(u,u.slot.x,u.slot.y,T.hiz*1.2,dt);return;}
  if(T.tuf&&u.tfc<=0&&d>T.menzil+8){const h=yakin(u,B,T.tuf.men);if(h)return void tufekAt(u,h);}
  if(d<T.menzil+38||A.faz!=='vur'&&v)return void vurus(u,v,T,dt);
  if(A.faz!=='vur'){const q=u.slot,k=q?uzak(u,q):0;if(k>9){u.bekler=k<40?u.bekler:0;yuru(u,q.x,q.y,T.hiz*(k>90?1.12:.9),dt);}else{u.bekler+=dt;u.dik=1;u.bx=A.a.x;u.by=A.a.y;}return;}
  u.bekler=0;const kan=A.plan==='yuklen'?u.sira*A.yan>.1:Math.abs(u.sira)>.5;
  if(kan&&!u.kan&&A.pn>7){const s=Math.sign(u.sira),q=serbest(A.m.x+A.n.x*s*(A.gw+62)+A.a.x*(A.plan==='yuklen'?60:26),A.m.y+A.n.y*s*(A.gw+62)+A.a.y*(A.plan==='yuklen'?60:26));if(uzak(u,q)<46||A.t>11)u.kan=1;else return void yuru(u,q.x,q.y,T.hiz*1.18,dt);}
  else if(!u.kan&&A.pn>7&&A.t<2.6&&d>150)return;if(v)vurus(u,v,T,dt,1.08);}
 function okcu(u,dt){const T=u.T,kc=T.atli?150:96;let tk=yakin(u,B,kc),td=kc;if(tk){if(tk.rol==='o'||tk.dv&&!tk.yur)tk=null;else td=uzak(u,tk);}
  if(tk&&u.kacis>0&&u.y>70&&u.x>50&&u.x<H.w-50){u.kacis-=dt*(T.atli?.5:1);const k=130/(td||1);yuru(u,u.x+(u.x-tk.x)*k-A.a.x*40,u.y+(u.y-tk.y)*k-A.a.y*40,T.hiz*1.12,dt);if(!T.atli||u.okcd>0)return;}
  const c=yakin(u,B,T.menzil);if(c){if(u.cd<=0)darbe(u,c);return;}
  const mz=okMenzil(u)-12;if(u.okcd<=0&&u.ok>0){const en=M.okHedef(u,B,mz);if(en){u.ok--;okAt(u,en);return;}}
  if(u.ok<=0){const v=yakin(u,B,9999);if(v)vurus(u,v,T,dt);return;}
  if(A.plan==='savun'&&A.faz!=='vur'){const q=serbest(A.c.x+(u.x-A.c.x)*.985+A.a.x*46,A.c.y+A.a.y*46);if(uzak(u,q)>40&&u.okcd>0)yuru(u,q.x,q.y,T.hiz,dt);return;}
  if(A.faz==='yaklas'){const q=serbest(A.c.x+(u.x-A.c.x)*.985-A.a.x*78,A.c.y-A.a.y*78);if(uzak(u,q)>26)yuru(u,q.x,q.y,T.hiz,dt);return;}
  const v=yakin(u,B,9999,'o');if(v&&uzak(u,v)>mz-14)yuru(u,v.x,v.y,T.hiz,dt);}
 function suvari(u,dt){const T=u.T;u.st=u.st||0;
  if(u.pusu){/* saklanan atlı: önünden geçileni ya da savaşın kızışmasını bekler */if(u.giz&&!(A.faz==='vur'&&A.t>2.5)&&!yakin(u,B,185)&&A.top<40)return;u.pusu=0;u.giz=0;u.sur=8;u.st=2;soyle('pus','Pusu! Ağaçların arasından atlı çıktı');}
  if(u.dag>0){u.dag-=dt;const v=yakin(u,B,9999);if(v)vurus(u,v,T,dt,1.12);return;}
  u.ara=(u.ara||0)-dt;if(u.ara<=0){u.ara=.5;u.koru=null;for(const o of D){if(o.rol!=='o')continue;const v=yakin(o,B,110);if(v&&v.rol!=='o'&&uzak(u,v)<430){u.koru=v;break;}}if(!u.koru)u.koru=yakin(u,B,u.st<2?115:0,'s');
    if(u.koru&&(korunur(u.koru,u)||u.koru.T.mizrak&&!u.koru.yur))u.koru=null;}
  if(T.tuf&&u.tfc<=0){const h=yakin(u,B,T.tuf.men);if(h&&uzak(u,h)>50)tufekAt(u,h);}
  if(u.koru&&u.koru.can>0&&!u.koru.giz)return void vurus(u,u.koru,T,dt,1.1);
  const N=A.n,X=A.a,m=A.m,y=u.yn||A.yan;
  if(A.plan==='savun'&&A.faz!=='vur'||A.faz==='yaklas'&&A.t<7){const q=serbest(cl(A.c.x+N.x*y*(A.gw*.5+190)-X.x*30,40,H.w-40),A.c.y+N.y*y*(A.gw*.5+190)-X.y*30);if(uzak(u,q)>55)yuru(u,q.x,q.y,T.hiz*.55,dt);return;}
  if(u.st===0||u.st===1){soyle('suv','Düşman atlısı yandan dolanıyor');const f=u.st?[A.gw*.7+150,215]:[A.gw+230,-40],q=serbest(cl(m.x+N.x*y*f[0]+X.x*f[1],40,H.w-40),cl(m.y+N.y*y*f[0]+X.y*f[1],50,H.h-30));u.dol=(u.dol||0)+dt;if(uzak(u,q)<85||u.dol>7){u.st++;u.dol=0;}else yuru(u,q.x,q.y,T.hiz,dt);return;}
  if(u.st===3){u.vt-=dt;const v=yakin(u,B,260);if(u.vt<=0||!v){u.st=2;u.vt=0;return;}const k=150/(uzak(u,v)||1);yuru(u,cl(u.x+(u.x-v.x)*k,40,H.w-40),cl(u.y+(u.y-v.y)*k,40,H.h-24),T.hiz*1.1,dt);return;}
  let v=u.hedef;if(!v||v.can<=0||v.giz||u.ara>.45){let ep=1e9;v=null;for(const b of B){if(b.giz)continue;let p=uzak(u,b)+b.can*.4;if(b.rol==='o')p-=190;if(korunur(b,u)&&!T.yar)p+=330;if(b.T.mizrak&&!b.yur)p+=300;if(p<ep){ep=p;v=b;}}u.hedef=v;}
  if(!v)return;if(vurus(u,v,T,dt,1.12))u.vt+=dt;if(u.vt>2.3&&u.can>30&&B.length>6){u.st=3;u.vt=1.7;}}
 function komutan(u,dt){const T=u.T,v=yakin(u,B,130);if(v)return void vurus(u,v,T,dt);if(D.length<7){const h=yakin(u,B,9999);if(h)vurus(u,h,T,dt);return;}const q=serbest(A.c.x-A.a.x*150,Math.max(50,A.c.y-A.a.y*150));if(uzak(u,q)>40)yuru(u,q.x,q.y,T.hiz*.5,dt);}
 return {kur,sifirla(){for(const k in DERS)DERS[k]=0;},get faz(){return A&&A.faz;},get plan(){return A&&A.plan;},ipucu:()=>IPUCU[A.plan],
  adim(b,d,dt){B=b;D=d;/* saklanan birlik yakinlik izgarasinda yoktur; asagidaki donguler de onu atlar */A.t+=dt;A.top+=dt;A.dt-=dt;if(A.dt<=0||!A.m){A.dt=.5;dusun();}if(A.top>95&&A.faz!=='vur'&&A.faz!=='cekil')faz('vur');},
  birim(u,dt){if(!A.m||!A.c)return;({p:piyade,o:okcu,s:suvari,k:komutan})[u.rol](u,dt);},
  ders(or){const n=DERS.n||1,o=or.slice();let s='';if(DERS.geri>1)s='Sahte çekilmeni gördüler, bu kez kolay kovalamazlar.';else if(DERS.duvar/n>.6){o[1]+=.13;o[0]-=.13;s='Kalkan duvarını gördüler, daha çok okçuyla geliyorlar.';}else if(DERS.hucum/n>.16){o[0]+=.14;o[1]-=.05;s='Hücumunu gördüler, piyadeyi artırdılar.';}const g=DERS.geri;this.sifirla();DERS.geri=g;return {o,s};}};};
