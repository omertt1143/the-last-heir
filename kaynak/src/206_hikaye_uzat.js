/* ================= ADIM 206: ANA HİKÂYE UZADI + YOLLAR + İPUÇLARI =================
   • Rüya zinciri 5 adımdan 9 adıma çıktı; araya fetih dışı adımlar girdi (aile, saray, servet, nam).
   • Fetih adımlarına alternatif yollar: tüccar servetle, sokak adamı rütbeyle, saraylı ilişkiyle ilerleyebilir.
   • Görevler listesine bağlama göre ipuçları: harem, sefer, tefecilik, at, kervan. */
(function(){
if(typeof window==='undefined'||window.__hu206||typeof HIKAYE==='undefined')return;window.__hu206=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__huTmp=fab(f);try{(0,eval)(ad+'=window.__huTmp');}catch(e){}}
const sv=()=>{try{return servet();}catch(e){return S.para||0;}};
const enIyiLord=()=>Math.max(0,...Object.values(S.lordIliski||{}).map(v=>+v||0));
const rutbe=()=>{try{return window.__sr187.rutbe();}catch(e){return 0;}};
const evli=()=>!!S.es,cocuk=()=>(S.cocuklar||[]).length>0;
/* yeni adımlar (kos: kendi koşulu) */
const YENI={
 aile:{kos:()=>evli()&&cocuk(),hedef:'Bir aile kur: evlen ve bir çocuğun olsun.',kart:['Rüyada bir ocak başı. Yaşlı adam bir beşiği sallıyor.','“Kılıç bir ömür sürer; soy yüz yıl.”','“Bir yuva kur. Adını taşıyacak birini bırak.”'],odul:{itibar:120,para:400}},
 saray:{kos:()=>enIyiLord()>=70,hedef:'Bir hükümdarın ya da lordun yakın adamı ol (ilişki 70+).',kart:['Rüyada bir divan. Herkes eğilmiş, bir tek sen ayaktasın.','“Taht sahibinin kulağı, ordudan güçlüdür.”','“Bir lordun en güvendiği adamı ol.”'],odul:{itibar:250,para:800}},
 hazine:{kos:()=>sv()>=150000,hedef:'Servetini 150.000 akçeye çıkar.',kart:['Rüyada altın dolu bir mahzen. Yaşlı adam bir sikkeyi parmaklarında çeviriyor.','“Altın kılıçtan sessizdir ama daha çok kapı açar.”','“Hazineni doldur; devletini o taşıyacak.”'],odul:{itibar:500,para:0}},
 nam:{kos:()=>(S.itibar||0)>=5000,hedef:'Adın destanlara geçsin (itibar 5.000).',kart:['Rüyada çarşıda bir meddah senin hikâyeni anlatıyor.','“Halk seni anlatmaya başladıysa, artık ölümsüzsün.”'],odul:{itibar:0,para:2000}}};
/* araya yerleştir: 0 ilk şehir · 1 aile · 2 üç şehir · 3 saray · 4 başkent · 5 hazine · 6 on iki şehir · 7 nam · 8 yirmi iki şehir */
const ESKI=HIKAYE.slice();
if(ESKI.length===5){HIKAYE.length=0;HIKAYE.push(ESKI[0],YENI.aile,ESKI[1],YENI.saray,ESKI[2],YENI.hazine,ESKI[3],YENI.nam,ESKI[4]);
 /* fetih adımlarına başka yollar */
 ESKI[0].alt=()=>sv()>=20000||rutbe()>=3||enIyiLord()>=60;ESKI[0].altNot='ya da 20.000 akçe servet · sokakta Ağa rütbesi · bir lordla 60+ ilişki';
 ESKI[1].alt=()=>sv()>=60000||rutbe()>=4;ESKI[1].altNot='ya da 60.000 akçe servet · yeraltı baronluğu';
 ESKI[2].alt=()=>enIyiLord()>=90;ESKI[2].altNot='ya da bir hükümdarla 90+ ilişki';
 [ESKI[0],ESKI[1],ESKI[2]].forEach(H=>{if(H.altNot&&!/ya da/.test(H.hedef))H.hedef=H.hedef.replace(/\.$/,'')+' ('+H.altNot+').';});}
/* eski kayıtlar: 5 adımlık dizindeki konumu yeni dizine taşı */
const ESKI_MAP=[0,2,4,6,8];
function tasima(){if(!S||S.hikaye==null||S.hk206)return;S.hk206=1;if(S.hikaye>0&&S.hikaye<ESKI_MAP.length)S.hikaye=ESKI_MAP[S.hikaye];else if(S.hikaye>=5)S.hikaye=9;}
bagla('hikayeKontrol',f=>function(){try{tasima();if(!S||!S.intikam||!S.intikam.bitti||!S.hikayeAcildi)return f.apply(this,arguments);
 const H=HIKAYE[S.hikaye||0];if(!H)return;const ok=H.kos?H.kos():(H.alt&&H.alt());
 if(ok){S.para+=H.odul.para;try{itibarEkle(H.odul.itibar);}catch(e){}S.hikaye++;const N=HIKAYE[S.hikaye];gunlukYaz('🎯 Rüyanın hedefi tamamlandı: '+H.hedef);
  S.hikayeKart={baslik:H.son?'Rüya gerçek oldu':'Rüya',satir:(N?N.kart:H.kart),odul:`Ödül: ${H.odul.para} akçe, itibar +${H.odul.itibar}.`,dugme:H.son?'Hükmetmeye devam et':'Uyan',son:!!H.son};return;}
 if(H.kos)return;}catch(e){if(window.console)console.error('hu206',e);}return f.apply(this,arguments);});
/* ---- ipuçları (Görevler listesinde, en çok 2) ---- */
function ipuclari(){const L=[];try{
 if(!evli()&&(S.itibar||0)>=60)L.push({ik:'💍',b:'İpucu',m:'Ev al ve evlen: aile, harem ve çocuklar açılır.',ip:'Han › Kişiler ya da tanıştığın biriyle gönül ilişkisi.'});
 if((S.asker&&S.asker.sayi||0)>=30)L.push({ik:'🚩',b:'İpucu',m:'Savaş çıkınca beyler ortak sefer toplar; katılabilirsin.',ip:'Haritada ordu toplanan şehre git.'});
 if((S.para||0)>=3000)L.push({ik:'🏦',b:'İpucu',m:'Bankada “Tefecilik” bölümünden lordlara faizle borç ver.',ip:'Şehir › Banka › Tefecilik.'});
 const A=window.__at203?window.__at203():null;if(A&&A.k==='yabu'&&(S.para||0)>=450)L.push({ik:'🐎',b:'İpucu',m:'İyi bir at yolu kısaltır, haydutlardan kaçırır.',ip:'Pazar › At pazarı.'});
 if(!(S.kervanlar||[]).length&&(S.para||0)>=1500)L.push({ik:'🐪',b:'İpucu',m:'Kervan kur: mallar sen yokken de taşınır.',ip:'Şehir › Tüccar › Kervanlar.'});
}catch(e){}const g=Math.floor((S.gun||0)/7);return L.length>2?[L[g%L.length],L[(g+1)%L.length]]:L;}
window.__ipucu206=ipuclari;
})();
