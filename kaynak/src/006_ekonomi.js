/* ================= EKONOMİ ================= */
function hedef(c,g){return Math.max(5,MALLAR[g].t*CITY_EK[c].b*25);}
function sokBul(c,g){return S.sok.find(s=>s.c===c&&s.g===g);}
/* Fiyat = taban × (hedef stok / mevcut stok)^0.5, en çok 2 kat, en az yarısı */
function fiyat(c,g){const st=S.pazar[c][g],h=hedef(c,g);return MALLAR[g].b*Math.pow(clamp((h+2)/(st+2),0.25,4),0.5);}
function marj(){const es=S.es&&S.kisiler&&S.kisiler.find(x=>x.id===S.es);return clamp(0.07-S.beceri.ticaret/4000-nam()*0.004-(es&&es.tur==='tuccar'?0.015:0),0.015,0.07);}
const tTop=()=>1+((S&&S.beceri&&S.beceri.ticaret)||0)/1000;
const topSat=v=>Math.min(0.04,v/90000)*tTop(), topAl=v=>Math.min(0.02,v/150000)*tTop();
function silahDeger(w){return SILAHLAR[w.t].b*(Math.pow(w.q/40,1.8)*0.8+0.45);}
function silahFiyat(c,w){return Math.max(1,Math.floor(Math.sqrt(fiyat(c,'kilic')/90)*silahDeger(w)*(1-marj())));}
function bolluk(c,g){const q=S.pazar[c][g]/hedef(c,g);return q>=1.5?['Bol','bol']:q>=0.7?['','']:q>=0.3?['Az','']:['Kıt','kit'];}
/* 161: üretim ve hedef stok sabit tablolardan gelir; günlük hesapta önbellekten okunur */
const _UR={},_HD={};
function uretimi(c,g){const k=c+'|'+g+'|'+CITY_EK[c].b;const v=_UR[k];if(v!==undefined)return v;return _UR[k]=uretimi0(c,g);}
function uretimi0(c,g){let u=0;(KOYLER[c]||[]).forEach(([kg])=>{if(kg===g)u+=MALLAR[g].t*KOY_URETIM;});(SEHIR_URETIM[c]||[]).forEach(([sg,f])=>{if(sg===g)u+=MALLAR[g].t*f;});if(MALLAR[g].kat==='mamul'||g==='kumas')u+=MALLAR[g].t*CITY_EK[c].b*0.5;if(g==='kilic')u+=MALLAR[g].t*CITY_EK[c].b*0.4;return u;}
function pazarKur(){
 S.pazar={};for(const c in CITIES){S.pazar[c]={};for(const g in MALLAR){S.pazar[c][g]=hedef(c,g)*(uretimi(c,g)>0?1.5:0.5)*(0.85+Math.random()*0.3);}}
 for(let i=0;i<30;i++)pazarGun();
}
const _PT={};function pazTablo(c,GK){const b=CITY_EK[c].b,k=c+'|'+b+'|'+GK.length;let T=_PT[k];if(T)return T;T={t:[],u:[],h:[]};GK.forEach(g=>{T.t.push(MALLAR[g].t*b);T.u.push(uretimi(c,g));T.h.push(hedef(c,g));});return _PT[k]=T;}
function pazarGun(){
 /* 161: aynı hesap, önbellekli tablolarla (günlük işlemin en ağır kısmıydı) */
 const GK=Object.keys(MALLAR),sokM=S.sok.length?{}:null;if(sokM)S.sok.forEach(x=>{const k=x.c+'|'+x.g;if(!sokM[k])sokM[k]=x;});
 for(const c in CITIES){const P=S.pazar[c],T=pazTablo(c,GK);
  for(let i=0;i<GK.length;i++){const g=GK[i];const sk=sokM&&sokM[c+'|'+g];let tuk=T.t[i],ur=T.u[i];
   if(sk){if(sk.tip==='talep')tuk*=2.5;if(sk.tip==='kitlik')ur=0;if(sk.tip==='bolluk')ur*=2;}
   const v=P[g]+ur-tuk*(0.9+Math.random()*0.2),mx=T.h[i]*4;P[g]=v<0?0:v>mx?mx:v;if(v!==v)P[g]=NaN;}}
 /* Kervanlar: fazlası olan şehirden eksik olan şehre mal taşınır */
 const CK=Object.keys(CITIES),TT=CK.map(c=>pazTablo(c,GK)),PP=CK.map(c=>S.pazar[c]);const ec=[],ed=[];
 for(let i=0;i<GK.length;i++){const g=GK[i];let havuz=0,E=0,n=0;
  for(let j=0;j<CK.length;j++){const h=TT[j].h[i],P=PP[j],st=P[g];
   if(st>1.2*h){const x=(st-1.2*h)*0.12;P[g]-=x;havuz+=x;}
   else if(st<0.9*h){const d=0.9*h-st;ec[n]=j;ed[n]=d;n++;E+=d;}}
  if(E>0&&havuz>0)for(let q=0;q<n;q++){const d=ed[q];PP[ec[q]][g]+=Math.min(d,havuz*d/E);}}
 S.sok=S.sok.filter(s=>s.son>S.gun);
 if(S.sok.length<4&&Math.random()<0.07)sokYarat();
}
function sokYarat(){
 const r=Math.random();const sure=10+Math.floor(Math.random()*16);
 if(r<0.75){const c=rnd(Object.keys(KOYLER));const [g,koy]=rnd(KOYLER[c]);if(sokBul(c,g))return;
  const tip=r<0.5?'kitlik':'bolluk';
  const metin=tip==='kitlik'?`${koy} köyünü haydutlar yağmaladı; ${CITIES[c].ad} pazarına ${MALLAR[g].ad.toLowerCase()} gelmiyor.`:`${koy} köyünde bereketli hasat; ${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLowerCase()} bollaşıyor.`;
  S.sok.push({c,g,tip,son:S.gun+sure,bas:S.gun,metin});
  try{window.__sh192&&window.__sh192.etki(c,'refah',tip==='kitlik'?-4:2);}catch(e){}
 }else{const c=rnd(Object.keys(CITIES));const [g,neden]=rnd([['at','sefer hazırlığı'],['demir','sefer hazırlığı'],['kilic','sefer hazırlığı'],['bugday','ordu iaşesi'],['kumas','büyük bir düğün'],['sarap','bayram şenliği'],['kereste','tersane yapımı']]);if(sokBul(c,g))return;
  S.sok.push({c,g,tip:'talep',son:S.gun+sure,bas:S.gun,metin:`${ekle(CITIES[c].ad,'de')} ${neden}: ${MALLAR[g].ad.toLowerCase()} aranıyor, fiyatı yükseliyor.`});}
 const s=S.sok[S.sok.length-1];if(s&&S.ekran==='oyun'&&s.c===S.sehir&&S.mod==='sehir')gunlukYaz('Çarşıda duyuldu: '+s.metin);
}
/* Bir gün geçer: pazar, geçim, ordu ücreti ve erzak */
function gunIsle(){if(S)enerjiYenile(12);akisGun();kervanGun();mulkGun();dunyaGun();yasGun();yoldasGun();emlakGun();iltizamGun();alacakGun();vakifGun();zaferKontrol();if((S.can??100)<100)S.can=Math.min(100,(S.can??100)+2);
 S.gun++;pazarGun();
 /* geçim */
 const esH=S.es&&S.kisiler.find(x=>x.id===S.es);const bedava=esH&&esH.tur==='han'&&esH.sehir===S.sehir&&S.mod==='sehir'&&!S.aktif;
 if(bedava){S.acGun=0;}else if(S.para>=GECIM){S.para-=GECIM;S.acGun=0;}else{S.para=0;S.acGun++;}
 /* ordu ve yoldaş ücreti (günlük) */
 const ucret=orduUcret()+S.yoldas.reduce((a,y)=>a+y.ucret,0);
 S.ucretKesir+=ucret;const ode=Math.floor(S.ucretKesir);
 if(ode>0){if(S.para>=ode){S.para-=ode;S.ucretKesir-=ode;}
  else{S.ucretKesir=0;if(S.asker.sayi){S.asker.moral=clamp(S.asker.moral-6,0,100);gunlukYaz('Ücretler ödenemedi; askerler homurdanıyor.');}
   if(S.yoldas.length){const y=S.yoldas.pop();gunlukYaz(y.ad+' maaşını alamadığı için ayrıldı.');toast(y.ad+' ayrıldı: maaş ödenmedi');}}}
 /* erzak: 1 çuval buğday 20 adam-gün */
 const p=partiSayi();
 if(p){S.erzakKesir+=p/ADAM_GUN_CUVAL;let ac=false;
  while(S.erzakKesir>=1){const g=YEMEKLER.filter(x=>(S.stok[x]||0)>0).sort((x,y)=>S.stok[y]-S.stok[x])[0];if(g){S.stok[g]--;S.erzakKesir--;}else{ac=true;S.erzakKesir=0;break;}}
  if(ac){if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral-5,0,100);aclikGun();}
  else if(S.asker.sayi){const tavan=yemekCesit()>=3?85:yemekCesit()===2?75:70;if(S.asker.moral<tavan)S.asker.moral++;}
  if(S.asker.sayi&&S.asker.moral<25){const kac=Math.max(1,Math.ceil(S.asker.sayi*0.1*(1-Math.min(0.6,(S.korku||0)/150))));askerKayip(kac);gunlukYaz(kac+' asker gece kaçtı (moral düşük); adın lekelendi.');toast(kac+' asker kaçtı');}}
 gorevSure();cocukGun();tarihGun();
 if(S.hizmet&&S.hizmet.tur==='parali'){S.hizmetKesir+=6+0.8*S.asker.sayi;const o=Math.floor(S.hizmetKesir);S.para+=o;S.hizmetKesir-=o;
  if((S.gun-S.hizmet.bas)%10===0){itibarEkle(5*(1));S.lordIliski[S.hizmet.lord]=clamp((S.lordIliski[S.hizmet.lord]||0)+1,0,100);}}
 if(S.hizmet&&S.hizmet.tur!=='parali'&&(S.lordIliski[S.hizmet.lord]||0)<10){const l=CITY_EK[S.hizmet.lord];gunlukYaz(`${l.lord} sana güvenini yitirdi; tımarın geri alındı.`);toast('Tımarın elinden alındı');S.hizmet=null;}
 if(S.gun%7===0)haftalik();
}
function haftalik(){
 let top=0;const sat=[];
 S.atolyeler.forEach(a=>{const T=ATOLYE_TUR[a.tur];let alis=0,n=0;
  for(let i=0;i<ATOLYE_GIRDI;i++){if(S.pazar[a.sehir][T.g]<1)break;alis+=fiyat(a.sehir,T.g);S.pazar[a.sehir][T.g]-=1;n++;}
  const cik=Math.floor(n*ATOLYE_CIKTI/ATOLYE_GIRDI);let satis=0;
  for(let i=0;i<cik;i++){satis+=fiyat(a.sehir,T.c);S.pazar[a.sehir][T.c]+=1;}
  const sansA=ticSans()*((typeof window!=='undefined'&&window.__sh192)?window.__sh192.refahCarp(a.sehir):1),kar=Math.round((satis-alis-ATOLYE_UCRET)*ATOLYE_OLCEK*sansA/(1+0.08*Math.max(0,S.atolyeler.length-1)));a.son={alis:Math.round(alis*ATOLYE_OLCEK),satis:Math.round(satis*ATOLYE_OLCEK),kar,n,cik,gun:S.gun};top+=kar;a.top=(a.top||0)+kar;a.ciro=(a.ciro||0)+a.son.satis;a.girdi=(a.girdi||0)+a.son.alis;a.hafta=(a.hafta||0)+1;
  sat.push(`${T.ad} (${CITIES[a.sehir].ad}): ${isaret(kar)}`);});
 if(S.hizmet&&HIZMET[S.hizmet.tur].gelir){const H=HIZMET[S.hizmet.tur];S.para+=H.gelir;S.raporlar.unshift({gun:S.gun,m:`${H.ad}: ${S.hizmet.koy} köyünden ${H.gelir} akçe tımar geliri.`});if(S.gun%14===0)itibarEkle(5*(1));}
 if(S.atolyeler.length){S.para=Math.max(0,S.para+top);S.raporlar.unshift({gun:S.gun,m:'Haftalık atölye raporu: '+sat.join(' · ')});S.raporlar=S.raporlar.slice(0,12);toast('Atölyeler bu hafta: '+isaret(top)+' akçe');}
}
/* Dedikodu: doğruluğu ticaret becerisine bağlı */
function dedikoduUret(){
 const dogruOlas=0.45+S.beceri.ticaret/1000*0.5;const dogru=Math.random()<dogruOlas;let d;
 if(dogru){
  const sk=S.sok.filter(s=>s.c!==S.sehir);
  if(sk.length&&Math.random()<0.6){const s=rnd(sk);d={c:s.c,g:s.g,yon:s.tip==='bolluk'?-1:1,mesaj:s.metin};}
  else{let en=null;for(const c in CITIES){if(c===S.sehir)continue;for(const g in MALLAR){const r=fiyat(c,g)/MALLAR[g].b;const u=Math.abs(Math.log(r));if(!en||u>en.u)en={c,g,r,u};}}
   const yon=en.r>1?1:-1;d={c:en.c,g:en.g,yon,mesaj:`${ekle(CITIES[en.c].ad,'de')} ${MALLAR[en.g].ad.toLowerCase()} ${yon>0?'çok pahalanmış':'çok ucuzlamış'}.`};}
 }else{const c=rnd(Object.keys(CITIES).filter(x=>x!==S.sehir)),g=rnd(Object.keys(MALLAR)),yon=Math.random()<.5?1:-1;
  d={c,g,yon,mesaj:yon>0?`${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLowerCase()} kıtmış, fiyatı fırlamış.`:`${ekle(CITIES[c].ad,'de')} ${MALLAR[g].ad.toLowerCase()} bollaşmış, yok pahasına satılıyor.`};}
 Object.assign(d,{gun:S.gun,kaynak:S.sehir,durum:'?'});
 S.dedikodu.unshift(d);S.dedikodu=S.dedikodu.slice(0,14);return d.mesaj;
}
/* Pazarı görünce o şehirle ilgili dedikoduları sına ve fiyatları deftere yaz */
function pazarGor(c){
 S.fiyatDefteri[c]={gun:S.gun,f:Object.fromEntries(Object.keys(MALLAR).map(g=>[g,satis1(c,g)]))};
 S.dedikodu.forEach(d=>{if(d.c===c&&d.durum==='?'&&S.gun-d.gun<=30){const r=fiyat(c,d.g)/MALLAR[d.g].b;d.durum=(d.yon>0?r>1.12:r<0.88)?'doğru':'yalan';}});
}
