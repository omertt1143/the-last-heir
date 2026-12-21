/* ================= ADIM 112: YASAK BİLGİ MİNİ OYUNLARI + GİZLİ İŞLER KAPISI (lordun eşiyle salonda tanışma) ================= */
(function(){
if(typeof window==='undefined'||window.__mg112)return;window.__mg112=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bb=c=>CITY_EK[c].b;
const A9=()=>window.__as9.A9();

/* ---------------- OVERLAY ÇATISI ---------------- */
let OV=null,STOP=[];
function temizle(){STOP.forEach(f=>{try{f();}catch(e){}});STOP=[];}
function kapat(){temizle();if(OV&&OV.parentNode)OV.parentNode.removeChild(OV);OV=null;}
function css(){if(document.getElementById('mg112css'))return;const s=document.createElement('style');s.id='mg112css';
 s.textContent=`#mg112{position:fixed;inset:0;z-index:99999;background:rgba(8,6,4,.94);display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit;color:#f0e2c4;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#mg112 .mgp{width:100%;max-width:420px;background:#2b2118;border:2px solid #8a6a3a;border-radius:14px;padding:16px;box-shadow:0 8px 40px #000a}
#mg112 h3{margin:0 0 4px;font-size:19px;color:#f3d48a}
#mg112 .mgs{font-size:13px;opacity:.85;margin:0 0 12px;line-height:1.4}
#mg112 .mgb{display:block;width:100%;min-height:58px;margin-top:10px;border-radius:12px;border:2px solid #c9a35a;background:#6a4a22;color:#fff3d6;font-size:18px;font-weight:700;touch-action:manipulation}
#mg112 .mgb:active{background:#8a6330}
#mg112 .mgb.g{background:#2f3a2a;border-color:#6a8a4a;min-height:44px;font-size:15px}
#mg112 .mgb.x{background:transparent;border-color:#6a5a44;min-height:40px;font-size:14px;font-weight:400;opacity:.8}
#mg112 .mgbar{position:relative;height:38px;border-radius:10px;background:#120d08;border:1px solid #6a5a44;overflow:hidden;margin:10px 0}
#mg112 .mgz{position:absolute;top:0;bottom:0;background:#4f9a47aa;border-left:2px solid #7ad06a;border-right:2px solid #7ad06a}
#mg112 .mgm{position:absolute;top:0;bottom:0;width:6px;background:#ffe9a8;box-shadow:0 0 8px #ffe9a8}
#mg112 .mgbig{font-size:54px;text-align:center;margin:8px 0;min-height:70px}
#mg112 .mgrow{display:flex;gap:8px}
#mg112 .mgrow .mgb{margin-top:6px;min-height:64px;font-size:26px}
#mg112 .mgpg{height:14px;border-radius:7px;background:#120d08;overflow:hidden;margin:8px 0}
#mg112 .mgpg i{display:block;height:14px;background:#d8a83a;width:0}
#mg112 input[type=range]{width:100%;height:36px}
#mg112 .mgl{display:flex;justify-content:space-between;font-size:14px;margin-top:6px}`;
 document.head.appendChild(s);}
function acik(baslik,aciklama){css();kapat();OV=document.createElement('div');OV.id='mg112';
 OV.innerHTML=`<div class="mgp"><h3></h3><p class="mgs"></p><div class="mga"></div></div>`;
 OV.querySelector('h3').textContent=baslik;OV.querySelector('.mgs').textContent=aciklama;document.body.appendChild(OV);return OV.querySelector('.mga');}
function mk(par,html){const d=document.createElement('div');d.innerHTML=html;const e=d.firstElementChild;par.appendChild(e);return e;}
function dugme(par,metin,fn,cls,hizli){const b=document.createElement('button');b.className='mgb '+(cls||'');b.textContent=metin;
 if(hizli){b.addEventListener('pointerdown',e=>{e.preventDefault();fn(e);});}else b.addEventListener('click',fn);par.appendChild(b);return b;}
function sonuc(A,skor,metin,cb){temizle();A.innerHTML='';
 mk(A,`<div class="mgbig">${skor===2?'🌟':skor===1?'✅':'💥'}</div>`);
 const p=mk(A,`<p class="mgs" style="text-align:center;font-size:15px"></p>`);p.textContent=metin;
 dugme(A,'Devam',()=>{kapat();cb(skor);});}
function raf(fn){let on=true,t0=null,son=0;const d=t=>{if(!on)return;if(t0===null){t0=t;son=t;}const dt=Math.min(.05,(t-son)/1000);son=t;fn(dt,(t-t0)/1000);requestAnimationFrame(d);};requestAnimationFrame(d);STOP.push(()=>{on=false;});}
function zamanla(fn,ms){const h=setTimeout(fn,ms);STOP.push(()=>clearTimeout(h));return h;}

/* ---------------- 1) KİLİT: zamanlama çubuğu ---------------- */
function gKilit(A,o,cb){
 const w=clamp(15+(S.beceri.izsurme||0)/30+(S.beceri.zanaat||0)/50-(o.d||0)*3,11,30);
 let pins=0,hata=0,pos=0,yon=1,zs=0;
 const bilgi=mk(A,`<div class="mgl"><span id="mkp">🔩 Pim 0/3</span><span id="mkh">❌ 0/2</span></div>`);
 const bar=mk(A,`<div class="mgbar"><div class="mgz"></div><div class="mgm"></div></div>`);
 const z=bar.querySelector('.mgz'),m=bar.querySelector('.mgm');
 const yeniZ=()=>{zs=rr(8,Math.round(92-w));z.style.left=zs+'%';z.style.width=w+'%';};yeniZ();
 raf(dt=>{const sp=50+pins*22+(o.d||0)*10;pos+=yon*sp*dt;if(pos>=100){pos=100;yon=-1;}if(pos<=0){pos=0;yon=1;}m.style.left=`calc(${pos}% - 3px)`;});
 let bitti=false;
 dugme(A,'🗝 ÇEVİR',()=>{if(bitti)return;
  if(pos>=zs&&pos<=zs+w){pins++;A.querySelector('#mkp').textContent=`🔩 Pim ${pins}/3`;if(pins>=3){bitti=true;sonuc(A,hata===0?2:1,hata===0?'Üç pim da tek seferde yerine oturdu. Kilit usulca açıldı.':'Biraz zorlandın ama kilit açıldı.',cb);}else yeniZ();}
  else{hata++;A.querySelector('#mkh').textContent=`❌ ${hata}/2`;if(hata>=2){bitti=true;sonuc(A,0,'Tel kırıldı, kilit sıkıştı. Gürültü yükseldi!',cb);}}},'',true);
}

/* ---------------- 2) YANKESİCİLİK: bakmıyorken uzan ---------------- */
function gCep(A,o,cb){
 const d=o.d||1,beceri=((S.beceri.izsurme||0)/400);
 let ilerle=0,tut=false,bakiyor=false,uyar=false,kal=rr(10,16)/10,gecen=0,bitti=false;
 const gz=mk(A,`<div class="mgbig"></div>`);
 const pg=mk(A,`<div class="mgpg"><i></i></div>`);const pi=pg.querySelector('i');
 const durum=()=>{gz.textContent=bakiyor?'👀':uyar?'😒':'😴';gz.style.filter=bakiyor?'drop-shadow(0 0 10px #e04a3a)':uyar?'drop-shadow(0 0 10px #e0a63a)':'none';};durum();
 const ac=mk(A,`<p class="mgs" style="text-align:center"></p>`);
 const yaz=()=>{ac.textContent=bakiyor?'BAKIYOR! Elini çek!':uyar?'Dönmek üzere... dikkat!':'Bakmıyor — basılı tut ve uzan.';};yaz();
 raf((dt,t)=>{if(bitti)return;gecen=t;kal-=dt;
  if(kal<=0){if(bakiyor){bakiyor=false;kal=(rr(16,28)/10)/(0.8+d*0.3);}else{bakiyor=true;kal=rr(8,15)/10*(0.9+d*0.15);}uyar=false;}
  else if(!bakiyor&&kal<0.55){uyar=true;}
  durum();yaz();
  if(tut){if(bakiyor){bitti=true;sonuc(A,0,'Gözleri seni buldu! Elin cebin içindeyken yakalandın.',cb);return;}
   ilerle+=(24+beceri*14)*dt;pi.style.width=Math.min(100,ilerle)+'%';
   if(ilerle>=100){bitti=true;sonuc(A,gecen<=8.5?2:1,gecen<=8.5?'Tek hamlede, hiç kıpırdamadan çektin. Kimse bir şey fark etmedi.':'Biraz sürdü ama kese senin cebinde.',cb);}}});
 const b=dugme(A,'🤏 BASILI TUT: UZAN',()=>{},'',false);
 const dn=e=>{e.preventDefault();tut=true;},up=e=>{e.preventDefault();tut=false;};
 b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}

/* ---------------- 3) SAHTE MÜHÜR: sırayı hatırla ---------------- */
function gSahte(A,o,cb){
 const SY=['☪','✦','❖','⚜'];const n=5;const dizi=Array.from({length:n},()=>rr(0,3));
 let idx=0,hata=0,girdi=false,bitti=false;
 const gz=mk(A,`<div class="mgbig">…</div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center">Mühür desenini ezberle.</p>`);
 const satir=mk(A,`<div class="mgrow"></div>`);
 SY.forEach((s,i)=>{const b=dugme(satir,s,()=>{if(!girdi||bitti)return;
  if(i===dizi[idx]){idx++;ac.textContent=`Doğru (${idx}/${n})`;if(idx>=n){bitti=true;sonuc(A,hata===0?2:1,hata===0?'Mühür kusursuz basıldı; kâtip bile ayırt edemez.':'Birkaç yanlış vuruştan sonra mühür tamamlandı; hafif bir leke kaldı.',cb);}}
  else{hata++;ac.textContent=`Yanlış! (${hata}/2)`;if(hata>=2){bitti=true;sonuc(A,0,'Desen tutmadı; sahte olduğu hemen anlaşılır.',cb);}}},'',true);});
 let k=0;const hizli=Math.max(380,720-(S.beceri.bilgi||0)/3);
 const goster=()=>{if(k>=n){gz.textContent='❓';girdi=true;ac.textContent='Şimdi sırayla bas.';return;}gz.textContent=SY[dizi[k]];k++;zamanla(()=>{gz.textContent='';zamanla(goster,150);},hizli);};
 zamanla(goster,700);
}

/* ---------------- 4) ZEHİR: damla say ---------------- */
function gZehir(A,o,cb){
 let tur=0,puan=0,sayi=0,hedef=rr(3,8),calis=true,bitti=false;
 const bil=mk(A,`<div class="mgl"><span id="mzt"></span><span id="mzp"></span></div>`);
 const gz=mk(A,`<div class="mgbig" style="font-size:64px">0</div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center"></p>`);
 const yaz=()=>{A.querySelector('#mzt').textContent=`⚗ Şişe ${tur+1}/2`;A.querySelector('#mzp').textContent=`Puan ${puan}`;ac.textContent=`Tam ${hedef} damla damlat.`;};yaz();
 const hz=Math.max(70,150-(S.beceri.bilgi||0)/15);
 const h=setInterval(()=>{if(!calis)return;sayi=(sayi+1)%11;gz.textContent=sayi;},hz);STOP.push(()=>clearInterval(h));
 dugme(A,'💧 DURDUR',()=>{if(!calis||bitti)return;calis=false;const f=Math.abs(sayi-hedef);const p=f===0?2:f===1?1:0;puan+=p;
  ac.textContent=p===2?'Tam isabet!':p===1?'Bir damla fark...':`Tutmadı (${sayi} damladı).`;
  zamanla(()=>{tur++;if(tur>=2){bitti=true;sonuc(A,puan>=4?2:puan>=2?1:0,puan>=4?'İki şişe de kusursuz; ne tadı ne kokusu var.':puan>=2?'Karışım iş görür; biraz kokusu kalmış.':'Karışım bozuldu, buharı yüzüne vurdu.',cb);}else{hedef=rr(3,8);sayi=0;calis=true;yaz();}},900);},'',true);
}

/* ---------------- 5) KİRLİ DÖVÜŞ: taş-kâğıt-makas (Kum > Kafa > Diz > Kum) ---------------- */
function gKirli(A,o,cb){
 const HAM=['Kum','Kafa','Diz'];const IPUC=['elini yere değdiriyor','başını geri çekiyor','ağırlığını bacağına veriyor'];
 const yen=(a,b)=>(a===0&&b===1)||(a===1&&b===2)||(a===2&&b===0);
 let ben=0,o2=0,kayip=0,opp,tell,kilit=false,bitti=false;
 const bil=mk(A,`<div class="mgl"><span id="mkb"></span></div>`);
 const ac=mk(A,`<p class="mgs" style="text-align:center;font-size:15px;min-height:42px"></p>`);
 const guv=mk(A,`<p class="mgs" style="text-align:center;opacity:.65">Kum Kafa'yı, Kafa Dizi, Diz Kum'u yener. Rakibin hareketinden ipucu al — ama hep doğru söylemez.</p>`);
 const satir=mk(A,`<div class="mgrow"></div>`);
 const yaz=()=>{A.querySelector('#mkb').textContent=`Sen ${ben} — ${o2} Rakip`;};
 const yeni=()=>{opp=rr(0,2);const dogru=Math.random()<(0.72-(o.d||0)*0.06);tell=dogru?opp:(opp+rr(1,2))%3;ac.textContent=`Rakip ${IPUC[tell]}…`;kilit=false;yaz();};
 HAM.forEach((a,i)=>dugme(satir,['🏖','🤕','🦵'][i]+'\n'+a,()=>{if(kilit||bitti)return;kilit=true;
  let t;if(i===opp)t=`İkiniz de ${HAM[i]} seçtiniz; yeniden.`;
  else if(yen(i,opp)){ben++;t=`${HAM[i]} → ${HAM[opp]} yendi! Adam yere düştü.`;}else{o2++;kayip++;t=`${HAM[opp]}, ${ekTR(HAM[i],'yi')} yendi. Yumruğu yedin.`;}
  ac.textContent=t;yaz();
  if(ben>=2||o2>=2){bitti=true;const w=ben>=2;zamanla(()=>sonuc(A,w?(kayip===0?2:1):0,w?(kayip===0?'Hiç vurulmadan yere serdin; kalabalık alkışlıyor.':'Bir yumruk yedin ama adam yerde.'):'Kenara çöktün; parayı aldılar.',cb),900);}
  else zamanla(yeni,1000);},'',true));
 yeni();
}

/* ---------------- 6) BARUT: oran ayarla (kükürt / kömür / güherçile) ---------------- */
function gBarut(A,o,cb){
 const HD=[10,15,75];const AD=['Kükürt','Kömür','Güherçile'];
 const v=[rr(25,45),rr(25,45),rr(25,45)];let test=4,bitti=false;
 const ac=mk(A,`<p class="mgs" style="text-align:center;min-height:56px">Doğru oranı bul: karışımdan hiçbirinin ağırlığı sana söylenmez. “Test”le ipucu al (${test} hak).</p>`);
 const sl=[];AD.forEach((a,i)=>{const w=mk(A,`<div><div class="mgl"><span>${a}</span><span class="pv"></span></div><input type="range" min="1" max="100" value="${v[i]}"></div>`);const inp=w.querySelector('input'),pv=w.querySelector('.pv');
  inp.addEventListener('input',()=>{v[i]=+inp.value;pv.textContent='●'.repeat(Math.ceil(v[i]/20));});pv.textContent='●'.repeat(Math.ceil(v[i]/20));sl.push(inp);});
 const pay=()=>{const t=v[0]+v[1]+v[2];return v.map(x=>x/t*100);};
 const tb=dugme(A,`🔍 Test et (${test})`,()=>{if(test<=0||bitti)return;test--;const p=pay();
  ac.textContent=AD.map((a,i)=>{const f=p[i]-HD[i];return `${a}: ${Math.abs(f)<=4?'tam':f>0?'fazla':'az'}`;}).join(' · ');tb.textContent=`🔍 Test et (${test})`;if(!test)tb.disabled=true;},'g',false);
 dugme(A,'💥 KARIŞTIR',()=>{if(bitti)return;bitti=true;const p=pay();const e=p.reduce((s,x,i)=>s+Math.abs(x-HD[i]),0);
  sonuc(A,e<=7?2:e<=16?1:0,e<=7?'Oran kusursuz; yanışı temiz ve güçlü.':e<=16?'Karışım iş görür; biraz zayıf yanıyor.':'Karışım ya nemli ya da fazla sert; patlama yüzüne geldi.',cb);},'',false);
}

const OYUN={kilit:['🗝 Kilit açma','Yeşil bölgedeyken ÇEVİR\'e bas. Üç pimi yerine oturt; iki hata kilidi bozar.',gKilit],
 cep:['👛 Yankesicilik','Hedef bakmıyorken butona basılı tutup uzan. Bakınca bırak! Dönmeden önce uyarır.',gCep],
 sahte:['📜 Mühür basma','Beliren deseni ezberle, sonra aynı sırayla bas. İki hata mührü bozar.',gSahte],
 zehir:['🧪 Zehir karıştırma','Sayaç koşarken tam istenen damlada DURDUR. İki şişe var.',gZehir],
 kirli:['🥊 Kirli dövüş','Rakibin ipucuna bak, doğru hamleyi seç. İki tur kazanan alır.',gKirli],
 barutk:['💥 Barut karıştırma','Üç malzemenin oranını ayarla. Test ipucu verir ama sayısı sınırlı.',gBarut]};
function baslat(g,o,cb){if(typeof document==='undefined'||!OYUN[g]){cb(1);return;}const [b,a,fn]=OYUN[g];const A=acik(b,a);
 dugme(A,'Vazgeç',()=>kapat(),'x',false);
 /* vazgeç düğmesini en alta almak için oyun önce eklensin */
 const vaz=A.lastChild;A.removeChild(vaz);fn(A,o||{},cb);A.appendChild(vaz);}
window.__mg112={baslat,kapat};

/* ---------------- İŞLER (öğrenilen her yasak bilgi için) ---------------- */
const IS={
 kilit:{ik:'🗝',ad:'Ambar soygunu',not:'Bir tüccar ambarının kilidini aç, sandıkları boşalt.',od:[120,260],ok:{heat:6},fail:{para:80,can:10,heat:8},xp:'zanaat'},
 sahte:{ik:'📜',ad:'Sahte ferman sat',not:'Kâtipler için mühürlü ferman düzenle. Başarılı olunca aranman düşer.',od:[200,420],ok:{heat:-15},fail:{para:150,heat:15},xp:'bilgi'},
 zehir:{ik:'🧪',ad:'Zehir siparişi',not:'Bir saray hizmetlisinin siparişi: iki şişe, iz bırakmayacak.',od:[250,520],ok:{heat:4},fail:{can:15,para:100,heat:6},xp:'bilgi'},
 kirli:{ik:'🥊',ad:'Bahisli dövüş',not:'Meyhane arkasında bahisli kirli dövüş; kazanırsan kese senin.',od:[150,360],ok:{can:5,heat:5},fail:{can:15,heat:5},xp:'dovus'},
 barutk:{ik:'💥',ad:'Barut siparişi',not:'Çeteler için kaçak barut karıştır. Hata ölümcül olabilir.',od:[300,650],ok:{heat:8},fail:{can:20,para:150,heat:10},xp:'zanaat'}};
function isKal(k){const y=Y();y.mg112=y.mg112||{};const m=y.mg112;if(m.gun!==gn()){m.gun=gn();m.say={};}return 2-((m.say[k])||0);}
function isHTML(){const y=Y(),mes=!!S.aktif;const ks=Object.keys(IS).filter(k=>y.bilgi[k]);
 if(!ks.length)return `<p class="note" style="margin-top:10px">Bir ders aldığında o bilginin kendi mini oyunu ve işi burada açılır.</p>`;
 return `<div class="sec"><h4>🎯 Öğrendiklerin: işler</h4><p class="note">Her iş bir mini oyun. Ne kadar iyi oynarsan o kadar kazanırsın; kusursuzsa ödül %60 artar. Her iş günde iki kez.</p><div class="chips">${ks.map(k=>{const J=IS[k],kal=isKal(k);return `<button class="chip" data-a="mg112" data-g="${k}" ${mes||kal<=0||y.heat>=90?'disabled':''}>${J.ik} ${J.ad}<small>${J.not} (${J.od[0]}–${J.od[1]} akçe · bugün ${kal} hak)</small></button>`;}).join('')}</div></div>`;}
function isBitir(k,skor){const y=Y(),J=IS[k],c=S.sehir;const m=y.mg112;m.say[k]=(m.say[k]||0)+1;
 if(skor>=1){const g=Math.round(rr(J.od[0],J.od[1])*(0.7+bb(c)*0.3)*(skor===2?1.6:1));S.para+=g;
  if(J.ok.can)S.can=Math.max(5,(S.can??100)-J.ok.can);
  heat(J.ok.heat||0);y.saygi++;const xp=kazan(J.xp,skor===2?6:3);
  return `${J.ik} ${J.ad}: ${skor===2?'kusursuz bir iş!':'iş tamam.'} +${fmt(g)} akçe. (${J.ok.heat>0?`aranma +${J.ok.heat}`:`aranma ${J.ok.heat}`}${J.ok.can?`, can −${J.ok.can}`:''})`;}
 const ce=Math.min(S.para,J.fail.para||0);S.para-=ce;if(J.fail.can)S.can=Math.max(5,(S.can??100)-J.fail.can);heat(J.fail.heat||0);
 return `${J.ik} ${J.ad}: iş ters gitti!${ce?` ${fmt(ce)} akçe kaybettin.`:''}${J.fail.can?` Can −${J.fail.can}.`:''} Aranma +${J.fail.heat||0}.`;}

/* ---------------- YANKESİCİLİK entegrasyonu ---------------- */
const ZOR={halk:.6,tuccar:.9,asker:1.2,soylu:1.4};
function cepMg(k,skor){const y=Y(),c=S.sehir;const H=(window.__HEDEF112||[]).find(x=>x.k===k);if(!H)return null;
 y.cepGunKey=gn();y.cepSay=(y.cepSay||0)+1;
 if(skor>=1){const g=Math.round(rr(H.od[0],H.od[1])*(0.7+bb(c)*0.3)*(skor===2?1.4:1));S.para+=g;heat(H.hs);y.saygi++;kazan('izsurme',H.k==='halk'?2:4);
  return `${H.ik} ${H.ad}: ${skor===2?'tertemiz bir hamle! ':''}Kese cebinde. +${fmt(g)} akçe. (aranma +${H.hs})`;}
 const ce=Math.min(S.para,H.ce);S.para-=ce;S.can=Math.max(5,(S.can??100)-H.dm);heat(H.hs*2);let ek='';
 if(H.lord){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+H.lord,0,100);ek=` ${CITY_EK[c].lord} olayı duydu; ilişkiniz bozuldu.`;}
 return `🚨 ${H.ad}: elin yakalandı! Dayak yedin (can −${H.dm}) ve ${fmt(ce)} akçe ceza ödedin. (aranma +${H.hs*2})${ek}`;}

/* ---------------- KLİK YÖNLENDİRME ---------------- */
const _kt=krlTik;
krlTik=function(a,b){if(a==='mg112'){const d=b.dataset||{},g=d.g;
  if(S.aktif)return true;
  if(g==='cep'){const y=Y();if(!y.bilgi.cep||(y.cepGunKey===gn()&&(y.cepSay||0)>=3)||y.heat>=90)return true;
   const z=ZOR[d.h]||1;baslat('cep',{d:z},sk=>{yap(()=>{try{return cepMg(d.h,sk);}catch(e){if(window.console)console.error('cepMg',e);return null;}});});return true;}
  if(IS[g]){const y=Y();if(!y.bilgi[g]||isKal(g)<=0||y.heat>=90)return true;
   baslat(g,{d:Math.min(2,(S.beceri[IS[g].xp]||0)>300?0:1)},sk=>{yap(()=>{try{return isBitir(g,sk);}catch(e){if(window.console)console.error('isBitir',e);return null;}});});return true;}
  return true;}
 if(a==='salon112'){const c=S.sehir;yap(()=>{const A=A9();A.salon=A.salon||{};if(A.salon[c])return null;A.salon[c]=true;
   return `🏰 Divan töreninin ardından ${CITY_EK[c].unvan.toLowerCase()} ${CITY_EK[c].lord} seni salonda eşiyle tanıştırdı. Kadın ince bir tebessümle başını eğdi; bu kapının ardında "Gizli işler" var. Şehir meydanında 💋 Gizli işler kapısı açıldı.`;});return true;}
 return _kt.apply(this,arguments);};

/* ---------------- ARKA SOKAK: Yasak bilgi sekmesine işler ---------------- */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arka'&&(UI.arkaSek||'dovus')==='bilgi')h+=isHTML();
  if(k==='lord'&&sahipOf(S.sehir)!=='oyuncu'){const c=S.sehir,A=A9();A.salon=A.salon||{};const gir=nam()>=1||S.kabulIzin[c]===S.gun;
   if(gir&&(UI.sarSek||'huzur')==='huzur'&&!A.salon[c]&&!Object.keys(A.sv||{}).length&&!(A.hr||[]).length)
    h+=`<div class="chips"><button class="chip" data-a="salon112" ${S.aktif?'disabled':''}>🏰 Salona geç, ${ekle(CITY_EK[c].lord,'in')} eşiyle tanış<small>Lordun salonunda eşiyle tanışmak gizli işlerin kapısını açar.</small></button></div>`;}}catch(e){if(window.console)console.error('mg112 panel',e);}
 return h;}});
window.__salon112=function(){const A=A9();A.salon=A.salon||{};return Object.keys(A.salon).some(c=>A.salon[c])||Object.keys(A.sv||{}).length>0||(A.hr||[]).length>0;};
})();

/* ADIM 113: rüya çeşitliliği — daha çok rüya, tekrar yok, daha seyrek */
(function(){
if(typeof window==='undefined'||window.__ruya113)return;window.__ruya113=1;
if(typeof RUYALAR==='undefined')return;
const R=RUYALAR;
const ek=(k,baslik,fig,satir,etki)=>{if(!R[k])R[k]={baslik,fig,satir,etki};};
ek('baba','Babanın örsü','yasli',['Karanlık bir demirci dükkânı. Örsün başında yüzü görünmeyen bir adam çekiç sallıyor.','“Kılıç dövmek kolay,” diyor, “asıl iş onu ne zaman kınına koyacağını bilmek.”','Çekiç sesleri uzaklaşırken avucunda sıcak bir demir parçası kalıyor.'],()=>{kazan('zanaat',4);return 'Avucunda hâlâ demirin sıcaklığı var. (Zanaat +)';});
ek('bugday','Buğday tarlası','kadin',['Belinde ot, altın bir tarlada koşuyorsun. Çocuksun.','Bir kadın sesi uzaktan adını çağırıyor ama sesin yönünü bulamıyorsun.','Tarla bir anda sonsuza uzuyor; yorulmuyorsun.'],()=>{S.can=clamp((S.can??100)+10,0,100);return 'Sabaha dinç uyandın. (Can +10)';});
ek('deniz','Karanlık deniz','yasli',['Tek yelkenli bir gemidesin; rüzgâr yok ama gemi akıyor.','Güvertede bir tüccar gülümsüyor: “Her liman bir fiyat, her fiyat bir hikâye.”','Suyun dibinde parlayan şehirler görüyorsun.'],()=>{kazan('ticaret',4);return 'Pazarın dilini daha iyi anlıyorsun. (Ticaret +)';});
ek('zindan','Zindan','yasli',['Rutubetli bir koridor. Elinde paslı bir anahtar, önünde sonsuz kapı.','Yaşlı adam sırtını duvara vermiş: “Hangisi senin kapın? Kilidi dinle, kapı konuşur.”','Anahtar tam birine uyuyor; ama kapıyı açmadan uyanıyorsun.'],()=>{kazan('izsurme',4);return 'Gözün ve kulağın keskinleşti. (İzsürme +)';});
ek('taj','Ağır taç','savas',['Başında altın bir taç var ama boynun yere eğiliyor.','Salon dolu; kimse konuşmuyor, herkes senin yorulmanı bekliyor.','Tacı çıkarıp yere bırakıyorsun. Kimse tepki vermiyor.'],()=>{itibarEkle(3);return 'Büyük sözlerin ağırlığını hissettin. (İtibar +3)';});
ek('yangin','Yanan şehir','savas',['Surlar kızıl; sokaklarda duman. Elinde kovayla koşuyorsun.','Kimse sana "kahraman" demiyor, yalnız su isteyen eller uzanıyor.','Sabaha doğru yağmur başlıyor.'],()=>{S.asker.moral=clamp(S.asker.moral+4,0,100);return 'İçin hafifledi; askerler bir şey sezmiş gibi. (Moral +4)';});
ek('dost','Eski yoldaş','kurt',['Bir ateşin başında, savaşta kaybettiğin bir yoldaşla oturuyorsun.','Gülüyor: “Beni hatırlayan biri var, bu yeter.”','Ateş sönerken omzuna dokunuyor.'],()=>{S.asker.moral=clamp(S.asker.moral+3,0,100);S.can=clamp((S.can??100)+5,0,100);return 'Hüzünle karışık bir kuvvet hissediyorsun. (Moral +3, can +5)';});
ek('kervan','Kum kervanı','kurt',['Kızıl çölde bir kervana katılmışsın; develer sessiz yürüyor.','Bir derviş sana su uzatıyor: “Yolun uzun, hedef gösterir; ama su yoldadır.”','Vaha göründüğünde kumlar altın gibi parlıyor.'],()=>{S.para+=50;return 'Yastığının altında 50 akçe buldun, kim bıraktı bilmiyorsun.';});
ek('ayna','Ayna','kadin',['Gümüş bir aynanın karşısındasın ama yansıman yaşlı biri.','“Sen kimsin?” diyor yansıman. “Yoksa ben mi senim?”','Ayna çatlıyor; her parçada başka bir ben.'],()=>{kazan('hitabet',4);return 'Kendi sesini daha iyi tanıyorsun. (Hitabet +)';});
ek('ruzgar','Rüzgârın sesi','kurt',['Yüksek bir tepede rüzgâr şehirlerin adlarını fısıldıyor.','Sana bir yol gösteriyor: surlar, geçitler, kervan yolları.','Kurt ulumasıyla uyanıyorsun.'],()=>{kazan('taktik',4);return 'Harita gözünün önünde tazelendi. (Taktik +)';});
ek('suskun','Yüzsüz kalabalık','yasli',['Bir pazarda herkesin yüzü silik; ama hepsi sana dönük.','Biri avucuna bir kese bırakıp “bunu biliyorsun” diyor.','Keseyi açınca içi boş; yine de ağırlığını hissediyorsun.'],()=>{kazan('bilgi',3);return 'Sözleri düşünüyorsun; bir şey anlamak üzeresin. (Bilgi +)';});
ek('cocuk','Çocuk gülüşü','kadin',['Uzak bir avlu; çocuk gülüşleri. Gözlerini açtığında kimse yok.','Bir salıncak yavaşça sallanıyor.','Kapıdan giren ışık sana bir şey hatırlatıyor ama ne olduğunu bilemiyorsun.'],()=>{S.can=clamp((S.can??100)+6,0,100);return 'Garip bir sıcaklıkla uyandın. (Can +6)';});
window.rastgeleRuya=rastgeleRuya=function(){let l=Object.keys(R);if(S.intikam&&S.intikam.bitti)l=l.filter(k=>k!=='anne');
 S.ruyaGecmis=S.ruyaGecmis||[];let adaylar=l.filter(k=>S.ruyaGecmis.indexOf(k)<0);if(!adaylar.length){S.ruyaGecmis=S.ruyaGecmis.slice(-1);adaylar=l.filter(k=>S.ruyaGecmis.indexOf(k)<0);}
 const k=adaylar[Math.floor(Math.random()*adaylar.length)];S.ruyaGecmis.push(k);return k;};
})();
