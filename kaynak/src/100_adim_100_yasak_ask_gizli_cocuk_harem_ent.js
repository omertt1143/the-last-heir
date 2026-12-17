/* ================= ADIM 100: YASAK AŞK · GİZLİ ÇOCUK · HAREM · ENTRİKA — mantık ================= */
(function(){
if(typeof window==='undefined'||window.__as9)return;window.__as9={};
const X=window.__as9;
const A9=()=>{S.ask9=S.ask9||{};const a=S.ask9;a.sv=a.sv||{};a.gc=a.gc||[];a.hr=a.hr||[];a.bek=a.bek||[];a.ent=a.ent||{ic:0,dis:0};a.destek=a.destek||{};a.av=a.av||null;a.casusBit=a.casusBit||0;a.pusuGun=a.pusuGun||0;a.olayGun=a.olayGun||0;return a;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ERK=()=>S.cins!=='kadin';/* oyuncu erkekse hedef hanım, kadınsa bey */
const hn=()=>ERK()?'k':'e';
const KRAL_BASKENT={istanbul:'osm',venedik:'ven',viyana:'alm',moskova:'mos',bahcesaray:'kir',kazvin:'saf'};
const KRAL_UNVAN={osm:'Padişah',ven:'Doge',alm:'Arşidük',mos:'Knez',kir:'Han',saf:'Şah',ita:'Dük',fra:'Kral',leh:'Kral'};window.__KRAL_UNVAN=KRAL_UNVAN;
function hedefler(c){const E=CITY_EK[c],h=[];
 h.push({key:'l:'+c,c,tur:'lord',kral:null,unvan:E.unvan+' '+E.lord,kim:`${ekle(E.lord,'in')} ${ERK()?'hanımı':'eşi'}`});
 const kk=KRAL_BASKENT[c];if(kk&&nam()>=2)h.push({key:'k:'+kk,c,tur:'kral',kral:kk,unvan:KRAL_UNVAN[kk],kim:`${KRAL_UNVAN[kk]}’ın ${ERK()?'haseki hanımı':'eşi'}`});
 return h;}
function sev(t){const A=A9();let s=A.sv[t.key];if(!s){const kul=SEHIR_KULTUR(t.c);s=A.sv[t.key]={key:t.key,id:'as'+(Object.keys(A.sv).length+1)+t.key.length,ad:adSec(kul,hn()),c:t.c,tur:t.tur,kral:t.kral,kim:t.kim,yas:19+Math.floor(Math.random()*12),kul,gonul:0,risk:0,tanis:false,son:-99,hamile:null,mek:0,buluste:0,yakali:false};}return s;}
const lordAd=s=>s.tur==='kral'?KRAL_UNVAN[s.kral]:CITY_EK[s.c].lord;
const durumOk=()=>!S.aktif&&!S.savas&&!S.duello&&!S.enc;
/* ---------- küçük etki uygulayıcı ---------- */
function ap(e,c){let m=[];const A=A9();
 if(e.para){S.para=Math.max(0,S.para+e.para);m.push(`💰 ${e.para>0?'+':''}${e.para}`);}
 if(e.it){if(e.it>0)itibarEkle(e.it);else S.itibar=Math.max(0,S.itibar+e.it);m.push(`⭐ ${e.it>0?'+':''}${e.it}`);}
 if(e.ic){A.ent.ic=cl(A.ent.ic+e.ic,0,100);m.push(`🕸 iç gerilim ${e.ic>0?'+':''}${e.ic}`);}
 if(e.dis){A.ent.dis=cl(A.ent.dis+e.dis,0,100);m.push(`🕸 dış tehdit ${e.dis>0?'+':''}${e.dis}`);}
 if(e.can){S.can=cl((S.can??100)+e.can,5,100);m.push(`❤ can ${e.can>0?'+':''}${e.can}`);}
 if(e.risk&&c&&c.s){c.s.risk=cl(c.s.risk+e.risk,0,100);}
 ['a','b'].forEach(w=>{const d=e['k'+w];if(d&&c&&c[w]){c[w].kisk=cl(c[w].kisk+d,0,100);m.push(`💢 ${c[w].ad} kıskançlık ${d>0?'+':''}${d}`);}});
 if(e.kall){A.hr.forEach(w=>w.kisk=cl(w.kisk+e.kall,0,100));m.push(`💢 hanımlar ${e.kall>0?'+':''}${e.kall}`);}
 if(e.go){A.hr.forEach(w=>w.gonul=cl(w.gonul+e.go,0,100));}
 if(e.lord&&c&&c.c){S.lordIliski[c.c]=cl((S.lordIliski[c.c]||0)+e.lord,0,100);}
 if(e.bk){kazan(e.bk,6);}
 if(e.sk){kazan(e.sk[0],e.sk[1]);m.push(`📈 ${e.sk[0]} +${e.sk[1]}`);}
 if(e.mor){S.asker.moral=cl(S.asker.moral+e.mor,0,100);m.push(`🛡 moral ${e.mor>0?'+':''}${e.mor}`);}
 if(e.stok){S.stok[e.stok[0]]=(S.stok[e.stok[0]]||0)+e.stok[1];m.push(`📦 ${MALLAR[e.stok[0]].ad} +${e.stok[1]}`);}
 if(e.rall){Object.values(A.sv).forEach(s=>s.risk=cl(s.risk+e.rall,0,100));}
 if(e.av&&c&&c.s)X.dusman(c.s,e.av>1);
 return m;}
X.ap=ap;
/* ---------- düşmanlık ---------- */
X.dusman=function(s,sert){const A=A9();if(!A.av||sert)A.av={c:s.c,lord:lordAd(s),kral:s.kral||null,bas:S.gun,sert:!!sert};
 S.lordIliski[s.c]=0;s.yakali=true;
 if(s.kral){const D=diplo(s.kral);D.d='savas';D.bas=S.gun;D.skor=0;D.il=-100;D.ateskeBit=0;D.vasal=false;D.ittifak=false;}
 gunlukYaz(`💢 ${lordAd(s)} aşkını öğrendi; sana düşman oldu.`);};
X.barisKanParasi=function(){const A=A9();if(!A.av)return null;const bd=A.av.kral?3500:1500;if(S.para<bd)return `Kan parası için ${bd} akçe gerek.`;
 S.para-=bd;const k=A.av.kral;if(k){const D=diplo(k);D.d='ateskes';D.ateskeBit=S.gun+90;}A.av=null;itibarEkle(0);gunlukYaz('🕊 Kan parası ödendi; düşmanlık sona erdi.');return `🕊 ${bd} akçe kan parası ödedin. Düşman aile, intikamı bıraktı; yine de aranızda soğukluk var.`;};
/* ---------- eylemler ---------- */
X.islem=function(d){const A=A9();const k=d.k;
 if(k==='ac'){UI.as9={tab:UI.as9&&UI.as9.tab||'sv'};S.aw={tip:'hub'};kaydet();render();window.scrollTo(0,0);return;}
 if(k==='kapat'){S.aw=null;kaydet();render();window.scrollTo(0,0);return;}
 if(k==='sek'){UI.as9=UI.as9||{};UI.as9.tab=d.v;S.aw={tip:'hub'};render();return;}
 if(k==='devam'){const a0=S.aw;if(a0&&a0.don==='kisi'&&A.sv[a0.key])S.aw={tip:'kisi',key:a0.key};else if(a0&&a0.don==='hub'){UI.as9=UI.as9||{};if(a0.tab)UI.as9.tab=a0.tab;S.aw={tip:'hub'};}else{S.aw=null;const b=A.bek.shift();if(b)S.aw=b;}kaydet();render();window.scrollTo(0,0);return;}
 if(k==='baris'){const m=X.barisKanParasi();S.aw={tip:'sonuc',sahne:'mektup',m,ba:'Tamam'};kaydet();render();return;}
 if(k==='casus'){if(S.para<200){toast('200 akçe gerek');return;}S.para-=200;A.casusBit=S.gun+60;S.aw={tip:'sonuc',sahne:'casus',m:'🕵 Güvendiğin bir adamı saray hizmetkârlarının arasına soktun. 60 gün boyunca yakalanma ihtimalin azalır ve dışarıdan gelen tehditleri erken duyarsın.',ba:'Tamam'};kaydet();render();return;}
 if(k==='sev'){const t=hedefler(S.sehir).find(x=>x.key===d.key);if(!t)return;const s=sev(t);UI.as9=UI.as9||{};UI.as9.hedef=s.key;S.aw={tip:'kisi',key:s.key};kaydet();render();window.scrollTo(0,0);return;}
 if(k==='geri'){S.aw={tip:'hub'};render();return;}
 if(k==='gen'&&X.genSec)return X.genSec(+d.i);
 if(k==='egit'&&X.egit)return X.egit(d.ad,d.e);
 if(k==='gorev'&&X.gorev)return X.gorev(d.id,d.e);
 if(k==='eylem')return X.eylem(d.e,d.key);
 if(k==='yak')return X.yakalaSec(d.e);
 if(k==='olay')return X.olaySec(+d.i);
 if(k==='varis')return X.varisSec(d.e,d.id);
 if(k==='hHediye'||k==='hVakit'){const w=A.hr.find(x=>x.id===d.id);if(!w)return;
   if(k==='hHediye'){if(S.para<100){toast('100 akçe gerek');return;}S.para-=100;w.gonul=cl(w.gonul+10,0,100);w.kisk=cl(w.kisk-15,0,100);S.aw={tip:'sonuc',sahne:'harem',m:`🎁 ${w.ad} hediyeni kabul etti; kaşları gevşedi.`,ba:'Tamam',don:'hub'};}
   else{w.gonul=cl(w.gonul+6,0,100);w.kisk=cl(w.kisk-8,0,100);S.aw={tip:'sonuc',sahne:'harem',m:`🕯 ${w.ad} ile akşamı baş başa geçirdin. Kıskançlığı yatıştı.`,ba:'Tamam',don:'hub'};}
   kaydet();render();return;}
 if(k==='haremAl'){return X.haremAl(d.id);}
};
X.eylem=function(e,key){const A=A9();const s=A.sv[key];if(!s)return;const E=CITY_EK[s.c];
 if(S.sehir!==s.c||!durumOk()){toast('Bunun için o şehirde olmalısın');return;}
 let m='',sahne='mektup';const gz=(S.beceri.siyaset+S.beceri.izsurme)/3000;
 if(e==='tanis'){const need=s.tur==='kral'?2:1;if(nam()<need){toast(`Bu hanıma yaklaşmak için nam ${NAM[need].ad} olmalı`);return;}
   s.tanis=true;s.gonul+=6;s.risk+=2;sahne='gece';m=`Divanda ${s.ad} ile göz göze geldin. ${ERK()?'Peçesinin arkasından':'Bakışlarıyla'} sana bir an fazla baktı. ${s.kim} olduğunu biliyorsun; bu oyun tehlikeli.`;}
 else if(e==='mektup'){if(!s.tanis||S.para<30){toast('30 akçe gerek / önce tanışmalısın');return;}S.para-=30;const g=6+Math.round(S.beceri.hitabet/60)+Math.floor(Math.random()*6);s.gonul=cl(s.gonul+g,0,100);s.risk=cl(s.risk+5,0,100);s.mek++;
   m=`Güvendiğin bir cariye mektubunu ${s.ad}’a ulaştırdı. Cevabı mühürlü ve kokulu geldi. (gönül +${g})`;}
 else if(e==='hediye'){if(!s.tanis){toast('Önce tanışmalısın');return;}const l=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);
   if(l.length){S.stok[l[0]]--;m=`${MALLAR[l[0]].ad} hediyeni gizlice gönderdin; ${s.ad} onu saklıyor.`;}else{if(S.para<150){toast('Hediye ya da 150 akçe gerek');return;}S.para-=150;m=`150 akçelik bir hediyeyi aracı vasıtasıyla yolladın.`;}
   s.gonul=cl(s.gonul+12,0,100);s.risk=cl(s.risk+4,0,100);}
 else if(e==='bulus'){if(s.gonul<40){toast('Gönül 40 olmadan buluşamazsın');return;}if(s.son===S.gun){toast('Bu gece zaten buluştunuz; gün geçsin');return;}
   const casus=A.casusBit>S.gun;let p=.1+s.risk/220+(s.tur==='kral'?.08:0)-gz-(casus?.1:0);p=cl(p,.04,.75);
   if(Math.random()<p){S.aw={tip:'yakala',key:key};kaydet();render();window.scrollTo(0,0);return;}
   s.son=S.gun;s.buluste++;s.gonul=cl(s.gonul+8,0,100);s.risk=cl(s.risk+11,0,100);sahne='gece';
   const r=Math.random();m=`Gece yarısı bahçe kapısı aralandı; ${s.ad} ile kimse görmeden buluştunuz. `;
   if(!s.hamile&&s.buluste>=2&&r<.22){s.hamile={gun:S.gun};m+='Aylar sonra bir haber gelecek gibi...';}
   else if(r<.5){const ipucu=['Lordun sandık anahtarlarını nerede sakladığını fısıldadı.','Sarayda kendi ordusunun maaşını geciktirdiğini anlattı.','Bir sonraki sefer planını kulağına söyledi.'];m+=rnd(ipucu);kazan('siyaset',8);itibarEkle(4);}
   else m+='Sabaha karşı ayrıldınız; kalbin hızlı atıyor.';}
 else if(e==='kes'){s.gonul=0;s.risk=Math.max(0,s.risk-20);S.aw={tip:'sonuc',sahne:'mektup',m:`${s.ad} ile ilişkini bitirdin. Sırlar sende kaldı.`,ba:'Tamam',don:'hub'};kaydet();render();return;}
 S.aw={tip:'sonuc',sahne,m,ba:'Devam',don:'kisi',key};kaydet();render();window.scrollTo(0,0);};
/* ---------- yakalanma ---------- */
X.yakalaSec=function(e){const A=A9();const aw=S.aw;const s=A.sv[aw&&aw.key];if(!s)return;const E=CITY_EK[s.c],lord=lordAd(s),kral=s.tur==='kral';
 const bit=(m,ok,dus)=>{if(dus)X.dusman(s,dus>1);s.risk=cl(s.risk+(ok?10:25),0,100);S.aw={tip:'sonuc',sahne:ok?'gece':'yakala',m,ba:'Devam',don:'kisi',key:s.key};kaydet();render();window.scrollTo(0,0);};
 if(e==='duello'){S.aw=null;duelloBaslat({tip:'as9',ad:`${lord} kapıcıbaşısı`,hasar:14+(kral?8:0),sure:3,ek:kral?2:1,as9:{key:s.key,g:'yakala'}});kaydet();render();window.scrollTo(0,0);return;}
 if(e==='kac'){const p=cl(.32+(S.beceri.binicilik+S.beceri.izsurme)/500,.15,.8);if(Math.random()<p)bit(`Duvardan atladın, atının üstünde karanlığa karıştın. Muhafızlar seni göremedi ama kimin olduğunu tahmin ediyorlar.`,true,1);
   else{S.para=Math.max(0,S.para-300);bit(`Kaçarken yakalandın. Muhafızlar kemerini ve 300 akçeni aldı; ${lord} her şeyi öğrendi.`,false,kral?2:1);}return;}
 if(e==='rusvet'){const c=kral?700:400;if(S.para<c){toast(`${c} akçe gerek`);return;}S.para-=c;const p=cl(.5+S.beceri.siyaset/400,.3,.85);
   if(Math.random()<p)bit(`${c} akçe cebe girdi, muhafızların dili düğümlendi. Bu gece olmamış sayılacak.`,true,0);else bit(`Muhafız parayı aldı ama yine de seni ele verdi. ${lord} öfkeden deliye döndü.`,false,kral?2:1);return;}
 if(e==='af'){if((S.lordIliski[s.c]||0)<50&&nam()<3){toast('Af için ilişki 50 ya da nam Nam salmış olmalı');return;}const p=.4;
   if(Math.random()<p){S.lordIliski[s.c]=cl((S.lordIliski[s.c]||0)-40,0,100);S.itibar=Math.max(0,S.itibar-60);bit(`${lord} seni dinledi. Çok sert sözler ettikten sonra "bir daha olmaz" diyerek bıraktı. İtibarın sarsıldı.`,true,0);}
   else bit(`Af dilemen ${lord}’ı daha da öfkelendirdi: "Ayağıma gelip şimdi mi saygı?"`,false,1);return;}
};
/* düello bitiş kancası */
(function(){const _kapat=duelloKapat,_bitir=duelloBitir;
 duelloBitir=function(z){const d=S.duello;if(d&&d.tip==='as9'){const p=snap();d.bitti=true;d.zafer=z;d.sonMetin=z?'Kapıcıbaşını yere serdin; yol açıldı.':'Kapıcıbaşı seni yenip kolundan tuttu.';d.chg=fark(p);return;}return _bitir.apply(this,arguments);};
 duelloKapat=function(){const d=S.duello;if(d&&d.tip==='as9'){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;X.duelloSon(d);return;}return _kapat.apply(this,arguments);};})();
X.duelloSon=function(d){const A=A9();const g=d.as9||{};const s=A.sv[g.key];
 if(g.g==='yakala'&&s){const kral=s.tur==='kral';
   if(d.zafer){itibarEkle(30);kazan('dovus',14);X.dusman(s,false);S.aw={tip:'sonuc',sahne:'yakala',m:`Kapıcıbaşını devirip karanlığa karıştın. ${lordAd(s)} yine de kimin yaptığını biliyor; düşmanlık başladı.`,ba:'Devam',don:'kisi',key:s.key};}
   else{S.para=Math.max(0,S.para-400);S.can=cl((S.can??100)-20,5,100);X.dusman(s,kral);S.aw={tip:'sonuc',sahne:'yakala',m:`Yenildin, 400 akçen alındı ve sokağa atıldın. ${lordAd(s)} seni artık canlı istemiyor.`,ba:'Devam',don:'kisi',key:s.key};}}
 else if(g.g==='pusu'){if(d.zafer){itibarEkle(25);S.aw={tip:'sonuc',sahne:'casus',m:'Kiralık katili devirdin. Üstünde lordun mührünü taşıyan bir kese vardı.',ba:'Tamam'};S.para+=150;}else{S.can=cl((S.can??100)-25,5,100);S.para=Math.max(0,S.para-250);S.aw={tip:'sonuc',sahne:'casus',m:'Katil seni yaralayıp keseni alarak kayboldu. Bir daha dikkatli ol.',ba:'Tamam'};}}
 else if(g.g==='suik'){if(d.zafer){itibarEkle(30);S.aw={tip:'sonuc',sahne:'casus',m:'Suikastçıyı yakaladın; kimin yolladığını itiraf ettirdin ve harem güvenliği arttı.',ba:'Tamam'};A.ent.dis=cl(A.ent.dis-20,0,100);}else{S.can=cl((S.can??100)-30,5,100);S.aw={tip:'sonuc',sahne:'casus',m:'Suikastçı seni hançerle yaraladı ve pencereden kaçtı.',ba:'Tamam'};A.ent.dis=cl(A.ent.dis+10,0,100);}}
 kaydet();render();window.scrollTo(0,0);};
/* ---------- harem ---------- */
X.haremAl=function(id){const A=A9();const k=S.kisiler.find(x=>x.id===id);if(!k||!S.es||k.evli||k.gonul<70||nam()<2){toast('Şart: evli, nam Saygın, gönül 70');return;}
 const bd=Math.round((MEHIR[k.tur]||300)*1.6);if(S.para<bd){toast(`${bd} akçe gerek`);return;}
 if(k.tur==='lord'&&(S.lordIliski[k.sehir]||0)<40){toast('Lordla ilişki 40 olmalı');return;}
 if(!A.hr.some(x=>x.id===S.es)){const e0=S.kisiler.find(x=>x.id===S.es);if(e0)A.hr.push({id:e0.id,ad:e0.ad,kim:e0.kim,sehir:e0.sehir,tur:e0.tur,gonul:70,kisk:10,bas:S.esGun||S.gun,cocuk:0,son:S.gun,ana:true,kul:e0.kul,cins:e0.cins});}
 S.para-=bd;k.evli=true;A.hr.push({id:k.id,ad:k.ad,kim:k.kim,sehir:k.sehir,tur:k.tur,gonul:60,kisk:25,bas:S.gun,cocuk:0,son:S.gun,kul:k.kul,cins:k.cins});
 A.hr.forEach(w=>{if(w.id!==k.id)w.kisk=cl(w.kisk+25,0,100);});
 if(k.tur==='lord'){S.lordIliski[k.sehir]=cl((S.lordIliski[k.sehir]||0)+25,0,100);itibarEkle(80);}
 gunlukYaz(`🏰 ${k.ad} ikinci eşin oldu (harem).`);S.sohbet=null;
 S.aw={tip:'sonuc',sahne:'harem',m:`💍 ${k.ad} ile evlendin; haremin büyüdü. ${A.hr.length>=2?'İlk eşin ve diğerleri bakışlarını kaçırmıyor. Entrika çıkacak gibi.':''}`,ba:'Harema bak',don:'hub',tab:'hr'};kaydet();render();window.scrollTo(0,0);};
X.haremGun=function(){const A=A9();if(!A.hr.length)return;
 if(S.gun%30===0){const n=A.hr.length,gid=n*35;if(S.para>=gid)S.para-=gid;else{A.hr.forEach(w=>w.kisk=cl(w.kisk+10,0,100));gunlukYaz('Harem harcamaları ödenemedi; hanımlar sızlanıyor.');}
  A.hr.forEach(w=>{w.kisk=cl(w.kisk+(n-1)*2-(w.gonul>70?3:0),0,100);w.gonul=cl(w.gonul-(w.kisk>70?3:0)+(w.kisk<30?1:0),0,100);
   if((S.gun-w.son)>=330&&S.evBirlik!=null&&S.gun-S.evBirlik<=30&&!(window.__ev159&&window.__ev159.odaDolu()>=window.__ev159.odaKap())&&Math.random()<.2&&w.cocuk<5){w.son=S.gun;w.cocuk++;const cins=Math.random()<.5?'k':'e';const ad=rnd((ADLAR[cins][w.kul||'osm']||ADLAR[cins].osm).filter(a=>!(S.cocuklar||[]).some(c=>c.ad===a))||['Yeni']);
    S.cocuklar=(S.cocuklar||[]).concat([{ad:ad||'Yeni',cins,dogum:S.gun,anne:w.ad}]);gunlukYaz(`${w.ad} bir ${cins==='k'?'kız':'oğul'} doğurdu: ${ad}.`);toast(`👶 ${w.ad} ${cins==='k'?'kız':'oğul'} doğurdu`);}});
  const ort=A.hr.reduce((a,w)=>a+w.kisk,0)/n;A.ent.ic=cl(Math.round(n>1?ort*.9+n*3:ort*.3),0,100);
  if(A.ent.ic>=85&&Math.random()<.5){A.ent.ic-=20;const w=rnd(A.hr);S.can=cl((S.can??100)-18,5,100);gunlukYaz(`${w.ad} kıskançlıktan sana zehirli şerbet uzattı.`);A.bek.push({tip:'sonuc',sahne:'harem',m:`💀 ${w.ad}, kıskançlıktan çıldırıp şerbetine zehir kattı! Zamanında fark ettin ama çok kötü oldun. Haremdeki gerginlik sınırı aştı. (can -18)`,ba:'Tamam'});}
  if(A.hr.length>=2&&S.gun>A.olayGun&&Math.random()<.55){A.olayGun=S.gun+18;X.olayUret(true);}
  else if(S.gun>A.olayGun&&Math.random()<.35&&(Object.values(A.sv).some(s=>s.gonul>=30)||A.hr.length)){A.olayGun=S.gun+18;X.olayUret(false);}}};
/* ---------- olaylar ---------- */
const OL={
 zehir:{s:'harem',ic:1,b:'Zehirli şerbet',m:c=>`${c.a.ad} ile ${c.b.ad} arasındaki kıskançlık kanlı bir noktaya geldi. Mutfaktan bir hizmetçi, ${c.b.ad} için hazırlanan şerbetin "acı badem" koktuğunu fısıldıyor.`,o:[
  {t:'🔍 Mutfağı denetle',p:c=>.45+S.beceri.bilgi/400,ok:{ic:-12,it:20,ka:12},ko:{can:-15,kb:20,ic:15},mo:'Hizmetçilerin sorgusunda şerbeti bir cariyenin hazırladığı ortaya çıktı.',mk:'Şerbeti kimin hazırladığı bulunamadı; zehir ayakları altında dökülmüştü.'},
  {t:'👸 Hizmetçiyi sorguya çek',p:c=>.6,ok:{ka:-15,ic:-8,it:10},ko:{kall:10,it:-20},mo:'Cariye itiraf etti: emri veren oydu. Cezası verildi.',mk:'Suçsuz bir hizmetçiyi cezalandırdın; hanımlar seni adaletsiz buldu.'},
  {t:'🤫 Örtbas et (150 akçe)',p:c=>1,ok:{para:-150,ic:10},ko:{},mo:'Olay kapatıldı ama ateş küllerin altında yanıyor.',mk:''}]},
 dedikodu:{s:'harem',ic:1,b:'Harem dedikodusu',m:c=>`${c.a.ad} bütün haremde ${c.b.ad} için "bir sevgilisi var" diye dedikodu yayıyor. ${c.b.ad} gözyaşları içinde sana geldi.`,o:[
  {t:'🔎 Gerçeği araştır',p:c=>.5+S.beceri.hitabet/500,ok:{ic:-10,kb:-10},ko:{kb:15,ic:8},mo:'Dedikodunun yalan olduğu ortaya çıktı; bütün harem utandı.',mk:'Araştırman dedikoduyu daha da büyüttü.'},
  {t:'😠 İkisini de azarla',p:c=>1,ok:{kall:5,ic:5,it:5},ko:{},mo:'İkisi de susup köşelerine çekildi.',mk:''},
  {t:'🎁 Hediyelerle gönlünü al (200 akçe)',p:c=>1,ok:{para:-200,ka:-20,kb:-20},ko:{},mo:'Hediyeler yumuşattı; gerginlik şimdilik bitti.',mk:''}]},
 veliaht:{s:'harem',ic:1,b:'Veliaht kavgası',m:c=>`${c.a.ad} ve ${c.b.ad}, çocuklarından hangisinin senin yanında oturacağı konusunda kavga ediyor. İkisi de "benim evladım ilk sırada" diyor.`,o:[
  {t:'⚖ Adil davran (siyaset)',p:c=>.4+S.beceri.siyaset/400,ok:{kall:-8,it:10,ic:-6},ko:{kall:10,ic:8},mo:'Kararın adil bulundu; ikisi de yatıştı.',mk:'Adaletin kimseyi memnun etmedi.'},
  {t:'🧒 Büyüğü yanına al',p:c=>1,ok:{ka:-15,kb:20,ic:6},ko:{},mo:'Büyük çocuğun annesi sevindi, diğeri kinle baktı.',mk:''},
  {t:'🚚 Çocukları taşraya gönder (300 akçe)',p:c=>1,ok:{para:-300,kall:-10,ic:-5},ko:{},mo:'Çocuklar konağa gönderildi; kavga için sebep kalmadı.',mk:''}]},
 casusH:{s:'casus',ic:0,b:'Hizmetçi casusu',m:c=>`Haremdeki bir cariyenin sır sattığını fark ettin. Mektupları ${c.s?lordAd(c.s):'bir lordun'} adamlarına gidiyor.`,o:[
  {t:'🕵 Yakala (iz sürme)',p:c=>.4+S.beceri.izsurme/400,ok:{dis:-15,it:15},ko:{dis:15},mo:'Cariyeyi suçüstü yakalayıp bilgi çıkardın.',mk:'Cariye kaçtı, sana ait bir mektubu da götürdü.'},
  {t:'💰 Rüşvetle sustur (250 akçe)',p:c=>.8,ok:{para:-250,dis:-8},ko:{para:-250,dis:10},mo:'Cariye parayı alıp sustu.',mk:'Parayı aldı ama yine konuştu.'},
  {t:'🎭 Yanlış bilgi besle (siyaset)',p:c=>.35+S.beceri.siyaset/350,ok:{dis:-20,it:25,bk:'siyaset'},ko:{dis:20,it:-10},mo:'Sahte sırlarla düşmanı yanılttın.',mk:'Düşman oyunu fark etti.'}]},
 santaj:{s:'casus',ic:0,b:'Şantaj mektubu',m:c=>`Bir tüccar, ${c.s.ad} ile mektuplaştığını bildiğini söylüyor; susmasını istiyorsan 400 akçe vermelisin, yoksa ${lordAd(c.s)}’a haber verecek.`,o:[
  {t:'💰 Öde (400 akçe)',p:c=>1,ok:{para:-400,dis:-5},ko:{},mo:'Tüccar parayı alıp kayboldu.',mk:''},
  {t:'🗡 Adamı sustur (dövüş)',p:c=>.4+S.beceri.dovus/400,ok:{it:10,dis:-10},ko:{can:-12,risk:25,dis:10},mo:'Tüccarı karanlık bir sokakta korkuttun; bir daha ağzını açmadı.',mk:'Tüccar kaçtı ve her şeyi yaydı.'},
  {t:'🤷 Aldırma',p:c=>.35,ok:{it:5},ko:{av:1},mo:'Tüccar blöf yapıyormuş; kimseye bir şey diyemedi.',mk:'Tüccar gerçekten konuştu; lord öğrendi.'}]},
 suik:{s:'casus',ic:0,b:'Gece suikastçısı',m:c=>`Cariye kılığında bir suikastçı odana girmeye çalışıyor; hançerinin parıltısını perdenin ardından fark ettin.`,o:[
  {t:'⚔ Yüzleş',p:c=>0,ok:{},ko:{},mo:'',mk:'',duel:'suik'},
  {t:'🛏 Odanı değiştir (bilgi)',p:c=>.5+S.beceri.bilgi/400,ok:{dis:-10,it:10},ko:{can:-20,dis:10},mo:'Odanı değiştirdin; suikastçı boş yatağa saldırdı ve yakalandı.',mk:'Kaçamadın; yara aldın.'},
  {t:'🛡 Muhafız artır (200 akçe)',p:c=>1,ok:{para:-200,dis:-15},ko:{},mo:'Yeni muhafızlar kapıları tuttu.',mk:''}]},
 siyasiNikah:{s:'harem',ic:1,b:'Siyasi nikâh önerisi',m:c=>`Rakip bir lordun elçisi, kızını eşin olarak önerdi. Kabul edersen ittifak sağlam olur ama haremde kıyamet kopar.`,o:[
  {t:'💍 Kabul et',p:c=>1,ok:{it:60,kall:25,ic:15,lord:15},ko:{},mo:'İttifak imzalandı; hanımların suratı asık.',mk:''},
  {t:'🙏 Nezaketle reddet',p:c=>1,ok:{lord:-5,kall:-5},ko:{},mo:'Elçi kırgın ayrıldı ama düşman olmadı.',mk:''}]}
};
X.olayUret=function(ic){const A=A9();const ks=Object.keys(OL).filter(k=>!!OL[k].ic===!!ic);
 const k=rnd(ks);const c={};
 if(ic){if(A.hr.length<2)return;const a=rnd(A.hr),b=rnd(A.hr.filter(x=>x!==a));c.a=a;c.b=b;}
 const svs=Object.values(A.sv).filter(s=>s.gonul>=30);if(svs.length)c.s=rnd(svs);
 if((k==='santaj')&&!c.s)return;
 A.bek.push({tip:'olay',k,ctx:{a:c.a&&c.a.id,b:c.b&&c.b.id,s:c.s&&c.s.key}});};
X.olayCtx=function(aw){const A=A9();return{a:A.hr.find(x=>x.id===aw.ctx.a),b:A.hr.find(x=>x.id===aw.ctx.b),s:A.sv[aw.ctx.s],c:aw.ctx.s&&A.sv[aw.ctx.s]?A.sv[aw.ctx.s].c:S.sehir};};
X.olaySec=function(i){const aw=S.aw;if(!aw||aw.tip!=='olay')return;const D=OL[aw.k],o=D.o[i];if(!o)return;const c=X.olayCtx(aw);
 const cost=o.ok&&o.ok.para<0?-o.ok.para:0;if(cost&&S.para<cost){toast(`${cost} akçe gerek`);return;}
 if(o.duel){S.aw=null;duelloBaslat({tip:'as9',ad:'Gölge suikastçı',hasar:18,sure:2.8,ek:2,as9:{g:o.duel}});kaydet();render();window.scrollTo(0,0);return;}
 const ok=Math.random()<o.p(c);const e=ok?o.ok:o.ko;const m=ap(e,c);const txt=ok?o.mo:o.mk;
 S.aw={tip:'sonuc',sahne:D.s,m:txt+(m.length?'\n'+m.join(' · '):''),ba:'Devam'};kaydet();render();window.scrollTo(0,0);};
X.OL=OL;
/* ---------- günlük ---------- */
X.gun=function(){const A=A9();
 if(S.gun%3===0)Object.values(A.sv).forEach(s=>{s.risk=Math.max(0,s.risk-1);});
 Object.values(A.sv).forEach(s=>{if(s.hamile&&S.gun-s.hamile.gun>=270){const cins=Math.random()<.5?'k':'e';const ad=adSec(s.kul||'osm',cins);const g={id:'gc'+S.gun+s.id,ad,cins,dogum:S.gun,anne:s.ad,c:s.c,kral:s.kral,tur:s.tur,durum:s.yakali?'ortaya':'gizli',son:S.gun};A.gc.push(g);s.hamile=null;
   A.bek.push({tip:'sonuc',sahne:'dogum',m:`👶 ${s.ad} gizlice bir ${cins==='k'?'kız':'oğul'} doğurdu: ${ad}. ${s.yakali?`${lordAd(s)} çocuğun kendi kanından olmadığını biliyor; kimse bir şey demiyor.`:`${lordAd(s)} çocuğu kendi evladı sanıyor. Sır yalnız sende ve annesinde.`}`,ba:'Tamam'});gunlukYaz(`👶 ${s.ad} senden olan bir çocuk doğurdu (gizli).`);}});
 if(A.av&&!A.av.kral&&S.gun-A.av.bas>150){A.av=null;gunlukYaz('Düşman lordun öfkesi zamanla yatıştı.');}
 if(A.av&&A.av.kral&&diplo(A.av.kral).d!=='savas'&&S.gun-A.av.bas>20)A.av=null;
 if(S.gun%30===0){A.gc.forEach(g=>{if(g.durum==='atildi'||g.durum==='hak')return;const yas=Math.floor((S.gun-g.dogum)/365);
   if(g.durum==='gizli'&&Math.random()<.012){g.durum='ortaya';X.dusman({c:g.c,kral:g.kral,tur:g.tur,key:'gc',yakali:true,ad:g.anne},false);A.bek.push({tip:'sonuc',sahne:'yakala',m:`🔥 Sır ortaya çıktı! ${g.tur==='kral'?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord}, ${g.ad} adlı çocuğun gözlerinin sana benzediğini fark etti. Düşmanlık başladı.`,ba:'Tamam'});}
   else if(yas>=10&&Math.random()<.05&&(g.bekle||0)<=S.gun){g.bekle=S.gun+999;A.bek.push({tip:'varis',id:g.id});}
   else if(yas>=10&&(g.bekle||0)>S.gun&&g.bekle<S.gun+999&&false){}});}
 if(S.gun%7===0)Object.keys(A.destek).forEach(c=>{if(A.destek[c]){S.para+=25;}});
 X.haremGun();};
/* ---------- veliaht kararı ---------- */
X.varisSec=function(e,id){const A=A9();const g=A.gc.find(x=>x.id===id);if(!g)return;const kral=g.tur==='kral',lord=kral?KRAL_UNVAN[g.kral]:CITY_EK[g.c].lord;
 if(e==='hak'){const ay=cl(Math.floor((S.gun-g.dogum)/365)/16,.4,1);let p=cl(.22+S.itibar/7000+(typeof guc==='function'?guc()/1500:0),.12,.8)*ay*(kral?.6:1)*(g.durum==='ortaya'?.8:1);
   if(Math.random()<p){g.durum='hak';const b=g.c;S.sahip=S.sahip||{};S.mulk=S.mulk||{};const eski=sahipOf(b);S.sahip[b]='oyuncu';S.mulk[b]={garnizon:30,vergi:'orta',huzur:50,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[b].lord};S.lordIliski[b]=100;try{lordUygula();}catch(x){}
     itibarEkle(kral?800:400);S.cocuklar=(S.cocuklar||[]).concat([{ad:g.ad,cins:g.cins,dogum:g.dogum,anne:g.anne}]);if(kral){const D=diplo(g.kral);D.akraba=true;D.il=60;S.para+=2000;}
     S.aw={tip:'sonuc',sahne:'varis',m:`👑 Hakkını ilan ettin! ${g.ad}’ın babası olduğunu herkese açıkladın. ${CITIES[b].ad} senin oldu ve çocuk sofranda oturuyor.`,ba:'Devam'};}
   else{A.av={c:g.c,lord:lord,kral:g.kral||null,bas:S.gun,sert:true};S.itibar=Math.max(0,S.itibar-150);S.lordIliski[g.c]=0;g.bekle=S.gun+90;
     S.aw={tip:'sonuc',sahne:'yakala',m:`Hak iddian reddedildi. Divan, seni "gizlice yatak odasına sızan alçak" ilan etti. İtibarın sarsıldı ve peşine adamlar düştü.`,ba:'Devam'};}}
 else if(e==='destek'){A.destek[g.c]=true;S.lordIliski[g.c]=100;S.para+=600;g.durum='destek';
   S.aw={tip:'sonuc',sahne:'varis',m:`🤝 Gizlice ${g.ad}’ı destekledin. Tahtta senin kanın oturuyor; sana düzenli ihsan ve dostluk gönderecek. (haftalık +25 akçe)`,ba:'Devam'};}
 else if(e==='oldur'){g.durum='atildi';S.asker.moral=cl(S.asker.moral-8,0,100);S.lordIliski[g.c]=cl((S.lordIliski[g.c]||0)+10,0,100);A.ent.ic=cl(A.ent.ic+10,0,100);
   S.aw={tip:'sonuc',sahne:'casus',m:`🩸 Kimse bilmeyecek: ${g.ad} bir "ateşli hastalıktan" öldü. Sır seninle toprağa gömüldü; ama vicdanın ağır. (asker morali -8)`,ba:'Devam'};}
 else{g.bekle=S.gun+90;S.aw={tip:'sonuc',sahne:'varis',m:`Sustun. ${g.ad} tahtta senin kim olduğunu bilmeden oturuyor.`,ba:'Devam'};}
 kaydet();render();window.scrollTo(0,0);};
/* ---------- pusu (idle) ---------- */
X.pusu=function(){const A=A9();if(!A.av||!sakinMi()||S.gun<A.pusuGun||S.ekran!=='oyun'||S.parsomen)return;
 A.pusuGun=S.gun+8+Math.floor(Math.random()*7);if(Math.random()<.4)return;
 const ad=A.av.lord+' adamları';toast('⚠ '+ad+' peşinde!');
 if(S.asker.sayi>=10)savasBaslat({ad,sayi:10+Math.floor(Math.random()*12)+(A.av.sert?10:0)});
 else duelloBaslat({tip:'as9',ad:`${A.av.lord}’in kiralık katili`,hasar:15,sure:3,ek:1,as9:{g:'pusu'}});};
window.__as9.A9=A9;window.__as9.hedefler=hedefler;window.__as9.sev=sev;window.__as9.lordAd=lordAd;window.__as9.KRAL_UNVAN=KRAL_UNVAN;
})();