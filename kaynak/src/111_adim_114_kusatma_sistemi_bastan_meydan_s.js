/* ================= ADIM 114: KUŞATMA SİSTEMİ BAŞTAN + MEYDAN SAVAŞI ZORLUĞU ================= */
(function(){
if(typeof window==='undefined'||window.__ks114)return;window.__ks114=1;
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bOf=K=>{try{return K.sehir?CITY_EK[K.sehir].b:3;}catch(e){return 3;}};
function kInit(K){if(K.v114)return K;K.v114=1;
 K.garnizon=Math.round(K.garnizon*1.4);K.ilk=K.garnizon;
 K.yemek=26+bOf(K)*3;K.ablukaGun=0;K.hast=0;K.tahkim=false;K.kesif=false;K.dalga=0;
 K.yardimDurum='yok';K.yardimGun=rr(7,12);K.yardimSayi=Math.max(50,Math.round(K.ilk*0.5+orduSay()*0.5));K.tetik=null;K.sur=Math.max(K.sur,100);
 return K;}
const kesifVar=()=>S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');
function ekM(K,m){K.kayit.unshift(m);K.kayit=K.kayit.slice(0,8);}
/* ---- gün akışı ---- */
kusGun=function(n){const K=kInit(S.kusatma);for(let i=0;i<n&&!K.tetik&&!K.bitti&&S.kusatma===K;i++){gunIsle();K.gun++;gunOlay(K);}};
function gunOlay(K){
 K.yemek-=(K.ablukaGun>0?2:1);if(K.ablukaGun>0)K.ablukaGun--;
 if(K.yemek<=0){const k=Math.round(K.garnizon*0.04)+1;K.garnizon=Math.max(0,K.garnizon-k);K.moral=clamp(K.moral-3,5,100);if(K.gun%2===0)ekM(K,`Kalede kıtlık: ${k} savunan açlıktan düştü.`);}
 if(K.gun%3===0&&K.sur<100&&!K.topladi){K.sur=Math.min(100,K.sur+4);}
 if(K.gun%6===0&&K.garnizon>0&&K.garnizon<K.ilk*0.9&&K.yemek>0){const ek=Math.round(K.ilk*0.03);K.garnizon+=ek;ekM(K,`Şehirden gizlice ${ek} milis kaleye sızdı.`);}
 if((erzakGun()||0)<=0){S.asker.moral=clamp(S.asker.moral-2,0,100);const f=askerKayip(Math.round(orduSay()*0.03));if(f)ekM(K,`Erzaksız ordu: ${f} asker kaçtı.`);}
 K.hast+=((erzakGun()||0)>0?1.2:3)-(K.tahkim?0.5:0);
 if(K.gun>8&&Math.random()<K.hast/260){const k=askerKayip(Math.max(1,Math.round(orduSay()*0.025)));ekM(K,`🤒 Kampta salgın: ${k} asker hastalıktan öldü.`);K.hast=Math.max(0,K.hast-12);}
 if(K.garnizon>K.ilk*0.25&&Math.random()<0.14){const kb=Math.round(orduSay()*0.04*(K.tahkim?0.5:1))+2,k2=askerKayipSv?askerKayipSv(kb):askerKayip(kb);K.sur=Math.min(100,K.sur+6);ekM(K,`🌙 Gece çıkışı! Savunanlar kampa saldırıp ${k2} askerini kesti, siper işlerini yaktı (sur +6).`);}
 const ac=K.yardimDurum==='yok'&&K.dalga<2&&K.gun>=K.yardimGun-(kesifVar()||K.kesif?8:4);
 if(ac){K.yardimDurum='yolda';ekM(K,`📯 Gözcüler haber verdi: bir yardım ordusu (≈${kesifVar()||K.kesif?K.yardimSayi:'bilinmiyor'}) kaleye doğru yola çıkmış! Zaman daralıyor.`);}
 if(K.yardimDurum==='yolda'&&K.gun>=K.yardimGun){K.tetik='yardim';}}
function yardimSavas(K,avantaj){K.tetik=null;K.yardimDurum='savas';
 savasBaslat({ad:'Yardım ordusu',sayi:K.yardimSayi});const sv=S.savas;if(sv){sv.kus=true;if(K.tahkim||avantaj){S.asker.moral=clamp(S.asker.moral+8,0,100);sv.dmoral=clamp(sv.dmoral-10,0,100);sv.kayit.push(avantaj?'Önceden yola çıkıp karşıladın; arazi avantajı sende.':'Tahkim edilmiş kampın moralini yükseltti.');}}}
function yardimSonuc(s){const K=S.kusatma;if(!K)return;
 if(s==='zafer'){K.yardimDurum='yok';K.dalga++;K.moral=clamp(K.moral-30,5,100);K.garnizon=Math.max(1,Math.round(K.garnizon*0.9));
  if(K.dalga<2){K.yardimGun=K.gun+rr(12,17);K.yardimSayi=Math.round(K.yardimSayi*1.15);ekM(K,'Yardım ordusu dağıldı! Ama kaleden gelen haberciler ikinci bir ordunun toplandığını söylüyor.');}
  else ekM(K,'Yardım ordusu dağıldı. Kaleye yardım edecek kimse kalmadı!');}
 else{K.bitti=true;K.zafer=false;K.sonMetin='Yardım ordusu seni surlarla kendi arasında sıkıştırdı; kuşatma bozuldu, ordun dağıldı.';itibarEkle(-8);}}
const _sb=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti;const r=_sb.apply(this,arguments);try{if(sv&&sv.kus&&!once)yardimSonuc(s);}catch(e){if(window.console)console.error('ks114 sb',e);}return r;};

/* ---- hücum ---- */
kusHucum=function(){const K=kInit(S.kusatma),o=orduOran();let msg=[];
 for(let w=0;w<2&&K.garnizon>0&&orduSay()>0;w++){
  const biz=orduGucHam()*(S.asker.moral/100)*(1+S.beceri.taktik/1000)*(0.8+0.4*o.piyade)*((erzakGun()||0)>0?1:0.85);
  const onlar=K.garnizon*(1+K.sur/55)*(K.moral/100+0.55)*1.25;
  const gedik=1+(100-K.sur)/80;
  const ok=Math.round(biz*0.2*gedik),bk=askerKayipSv(Math.min(Math.max(1,Math.round(orduSay()*0.35)),Math.round(onlar*0.16*(K.sur>50?1.2:0.9))));
  K.garnizon=Math.max(0,K.garnizon-ok);K.kayit.unshift(`${w+1}. dalga: surlarda ${ok} savunan düştü, sen ${bk} asker kaybettin.`);
  if(orduSay()<orduSay()*0+8)break;}
 kazan('taktik',3);S.asker.moral=clamp(S.asker.moral-6,0,100);K.kayit=K.kayit.slice(0,8);
 kusGun(1);
 if(S.kusatma!==K||K.bitti)return K.sonMetin||null;
 if(K.garnizon<=0)return kusZafer();
 if(orduSay()<=0){K.kayit.unshift('Ordun surların dibinde eridi.');return kusBitir(false);}
 K.moral=clamp(K.moral-6,5,100);
 return `Hücum püskürtüldü (kalan savunan ${K.garnizon}). ${K.sur>50?'Surlar sağlam; önce koç, mancınık ya da top kullan.':'Gedik hâlâ dar; bir dalga daha gerek.'}`;};
kusZafer=function(){const K=S.kusatma,g=S.gorevler.find(x=>x.id===K.id);const gan=K.ilk*8;S.para+=gan;let m=`${K.ad} düştü! ${fmt(gan)} akçe ganimet.`;if(K.sehir){m+=' '+fethet(K.sehir);S.sehir=K.sehir;}if(g){S.lordIliski[g.sehir]=clamp((S.lordIliski[g.sehir]||0)+15,0,100);m+=' '+gorevBitir(g,`${g.veren} zaferini kutladı.`);}
 for(const t in S.ordu)S.tecrube[t]=(S.tecrube[t]||0)+S.ordu[t]*6;gunlukYaz(`${K.ad} kuşatmayla alındı.`);return kusBitir(true,m);};

/* ---- eylemler ---- */
kusEylem=function(k){const K=kInit(S.kusatma);if(K.bitti)return null;let m;
 if(k==='hucum')return kusHucum();
 if(k==='koc'){if((S.stok.kereste||0)<6||(S.stok.demir||0)<2)return 'Koçbaşı için 6 kereste ve 2 demir gerek.';S.stok.kereste-=6;S.stok.demir-=2;K.sur=Math.max(0,K.sur-30);kazan('zanaat',8);kazan('muhendis',6);m='İki gün çalıştın; demir başlıklı koçbaşı kapıyı dövüyor. Surlar %30 zayıfladı.';kusGun(2);}
 else if(k==='mancinik'){if(muhEf()<100)return 'Mancınık kurmak için mühendislik 100 ya da bir mühendis yoldaş gerek.';if((S.stok.kereste||0)<12||(S.stok.demir||0)<4)return 'Mancınık için 12 kereste ve 4 demir gerek.';const gn=Math.max(3,5-Math.floor(muhEf()/200)),az=Math.min(60,40+Math.floor(muhEf()/25));S.stok.kereste-=12;S.stok.demir-=4;K.sur=Math.max(0,K.sur-az);kazan('zanaat',8);kazan('muhendis',14);m=`${gn} günde mancınığı kurdun; taşlar surları dövüyor. Surlar %${az} zayıfladı.`;kusGun(gn);}
 else if(k==='top'){if(muhEf()<300)return 'Top dökmek için mühendislik 300 ya da usta (seviye 8+) bir mühendis yoldaş gerek.';if((S.stok.demir||0)<10||(S.stok.komur||0)<4)return 'Top için 10 demir ve 4 kömür gerek.';S.stok.demir-=10;S.stok.komur-=4;K.sur=Math.max(0,K.sur-70);K.moral=clamp(K.moral-15,5,100);kazan('zanaat',10);kazan('muhendis',20);m='Altı günde bir balyemez döktün. Gürleyen gülleler surda büyük bir gedik açtı!';kusGun(Math.max(4,6-Math.floor(muhEf()/250)));}
 else if(k==='abluka'){if((erzakGun()||0)<6)return 'Abluka için en az 6 günlük erzak gerek.';K.ablukaGun=5;const y0=K.yemek;m=`Beş gün kaleyi sıkı kuşattın; yollar ve su yolları kapalı. Kalenin erzakı hızla eriyor (kalan ≈${Math.max(0,y0-10)} gün). Ama zaman senin lehine işlemiyor: yardım ordusu yaklaşıyor olabilir.`;K.moral=clamp(K.moral-6,5,100);kusGun(5);}
 else if(k==='tahkim'){if(K.tahkim||S.para<150)return K.tahkim?null:'Kampı tahkim etmek için 150 akçe gerek.';S.para-=150;K.tahkim=true;m='Kampın etrafına hendek, siper ve çit çektirdin. Gece çıkışları ve yardım ordusu karşısında daha dirençlisin; salgın da yavaşlar.';kusGun(1);}
 else if(k==='kesif'){if(S.para<50)return 'İzciler için 50 akçe gerek.';S.para-=50;K.kesif=true;kusGun(1);const ds=K.yardimDurum==='savas'?'yok':K.dalga>=2?'Kaleye yardım edecek kimse kalmamış gibi.':`Yardım ordusu ≈${K.yardimSayi} kişi, tahminen ${Math.max(0,K.yardimGun-K.gun)} gün sonra burada.`;m='İzcilerin döndü. '+ds;}
 else if(k==='karsila'){if(K.yardimDurum!=='yolda')return null;kusGun(0);yardimSavas(K,true);return 'Yardım ordusunu beklemeden onları arazide karşılamak için yola çıktın!';}
 else if(k==='siz'){if(K.sizdi)return null;K.sizdi=true;const ok=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');kusGun(1);if(ok){K.sur=Math.max(0,K.sur-60);K.moral=clamp(K.moral-20,5,100);kazan('izsurme',15);m='Gece bir su yolundan içeri sızdınız; kapıyı içeriden açtınız! Surlar çok zayıfladı.';}else{const kb=askerKayip(Math.round(orduSay()*0.15));m=`Sızma fark edildi; ${kb} asker oklara hedef oldu. (İz sürme 200 ya da iz sürücü yoldaş gerek.)`;}}
 else if(k==='rusvet'){if(K.rusvet)return null;K.rusvet=true;const u=K.garnizon*12;if(S.para<u)return `Rüşvet için ${fmt(u)} akçe gerek.`;if(S.beceri.hitabet>=120){S.para-=u;K.sur=Math.max(0,K.sur-50);K.garnizon=Math.round(K.garnizon*0.6);kazan('hitabet',12);m=`Kapı nöbetçilerinin ağası ${fmt(u)} akçeye kapıyı açmaya razı oldu; savunanların bir kısmı kaçtı.`;}else{S.para-=Math.round(u/2);m='Aracı paranın yarısını alıp ortadan kayboldu. (Hitabet 120 gerek.)';}kusGun(1);}
 else if(k==='teslim'){if(K.garnizon<orduSay()/4||K.moral<25){K.garnizon=0;return kusZafer();}K.moral=clamp(K.moral+4,5,100);m='Elçin geri döndü: "Kale düşmez!" diye haykırdılar.';kusGun(1);}
 else if(k==='kaldir'){const sh=K.sehir;S.kusatma=null;return sh?'Kuşatmayı kaldırdın; ordun surlardan çekildi.':'Kuşatmayı kaldırıp şehre döndün. Görev hâlâ elinde.';}
 else return null;
 if(S.kusatma===K&&!K.bitti){if(K.garnizon<=0)return kusZafer();if(K.tetik==='yardim'){yardimSavas(K,false);m=(m||'')+' 📯 Yardım ordusu geldi! Meydan savaşı başlıyor.';}}
 return m;};

/* ---- ekran ---- */
kusatmaHTML=function(){const K=kInit(S.kusatma);
 if(K.bitti)return `<div class="win"><h3>❖ ${K.zafer?'Kale düştü!':'Kuşatma başarısız'}</h3>${scene('savas')}<div class="tx"><p>${esc(K.sonMetin)}</p><div class="log">${K.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div><div class="chips"><button class="go" data-a="kusKapat">Devam et</button></div></div>`;
 const e=erzakGun();const kes=kesifVar()||K.kesif,kal=Math.max(0,K.yardimGun-K.gun);
 const yd=K.yardimDurum==='yolda'?`<p class="note" style="color:#e8886a">📯 <b>YARDIM ORDUSU YOLDA!</b> ${kes?`≈${K.yardimSayi} kişi, ~${kal} gün sonra burada.`:'Ne zaman geleceği belli değil.'} Önce kaleyi al ya da onları karşıla.</p>`:K.dalga>=2?'<p class="note">Yardım ordusu kalmadı; kale yalnız.</p>':`<p class="note">📯 Yardım ordusu: ${kes?`≈${K.yardimSayi} kişi, ~${kal} gün sonra yola çıkar.`:'bilinmiyor — büyük bir şehir yardımsız bırakılmaz. Uzun oyalanırsan gelirler.'}</p>`;
 const sizOk=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');
 const op=[['hucum','🪜 Hücum et',`İki dalga. Sur sağlam olduğunda kayıp çok büyük (şu an ×${(1+K.sur/55).toFixed(1)}). Önce surları zayıflat.`],
  ['koc','🪵 Koçbaşı · 2 gün',`6 kereste, 2 demir. Surlar −%30. Sende ${S.stok.kereste||0} kereste, ${S.stok.demir||0} demir.`],
  ['mancinik','🏗 Mancınık · 3-5 gün',`12 kereste, 4 demir. Mühendislik 100 (şu an ${muhEf()}). Surlar −%40…60.`],
  ['top','💣 Balyemez top · 4-6 gün',`10 demir, 4 kömür. Mühendislik 300 (şu an ${muhEf()}). Surlar −%70.`],
  ['abluka','⛺ Sıkı abluka · 5 gün',`6 günlük erzak gerek (sende ${e||0}). Kalenin erzakını iki kat hızlı yer; ama yardım ordusu zamanla gelir.`],
  ['tahkim','🛡 Kampı tahkim et',K.tahkim?'Yapıldı.':'150 akçe. Gece çıkışı ve salgın zararı azalır; yardım ordusuna karşı moral +.'],
  ['kesif','🔭 İzci gönder · 1 gün','50 akçe. Yardım ordusunun gücünü ve varış gününü öğrenirsin.'],
  ...(K.yardimDurum==='yolda'?[['karsila','⚔ Yardım ordusunu karşıla','Beklemeden arazide meydan savaşı. Önceden gidersen arazi avantajı sende.']]:[]),
  ['siz','🌙 Gece gizlice sız',K.sizdi?'Bir kez denendi.':`İz sürme 200 ya da iz sürücü yoldaş (${sizOk?'var':'yok'}). Başarırsan surlar çok zayıflar.`],
  ['rusvet','💰 Nöbetçilere rüşvet',K.rusvet?'Bir kez denendi.':`${fmt(K.garnizon*12)} akçe, hitabet 120.`],
  ['teslim','🏳 Teslim ol çağrısı','Savunan ordunun dörtte birinden azsa ya da morali 25\'in altındaysa teslim olur.'],
  ['kaldir','↩ Kuşatmayı kaldır','Şehre dönersin.']];
 return `<div class="win"><h3>❖ Kuşatma · ${esc(K.ad)}</h3>${scene('savas')}<div class="sec">
 <div class="sk"><span>Surlar</span><span class="bar"><i style="width:${K.sur}%;background:var(--muted)"></i></span><b>${Math.round(K.sur)}</b></div>
 <div class="sk"><span>Savunan</span><span class="bar"><i style="width:${Math.min(100,K.garnizon/K.ilk*100)}%;background:var(--red)"></i></span><b>${K.garnizon}</b></div>
 <div class="sk"><span>Moralleri</span><span class="bar"><i style="width:${K.moral}%"></i></span><b>${Math.round(K.moral)}</b></div>
 <div class="sk"><span>Kale erzakı</span><span class="bar"><i style="width:${Math.min(100,Math.max(0,K.yemek)/(26+bOf(K)*3)*100)}%;background:#c9a24a"></i></span><b>${kes||K.gun>5?Math.max(0,K.yemek)+' gün':'?'}</b></div>
 <div class="sk"><span>Kamp sağlığı</span><span class="bar"><i style="width:${Math.max(0,100-K.hast)}%;background:#6fd18a"></i></span><b>${Math.round(Math.max(0,100-K.hast))}</b></div>
 <p class="note">Senin ordun ${orduSay()} kişi (güç ≈${Math.round(orduGucHam())}), moral ${Math.round(S.asker.moral)}, erzak ${e||0} gün · kuşatmanın ${K.gun}. günü.</p>${yd}</div>
 ${sonHTML()}<div class="chips">${op.map(([k,a,n])=>`<button class="chip ${k==='kaldir'?'exit':''} ${k==='karsila'?'savasac':''}" data-a="kus" data-k="${k}" ${(k==='siz'&&K.sizdi)||(k==='rusvet'&&K.rusvet)||(k==='tahkim'&&K.tahkim)?'disabled':''}>${a}<small>${n}</small></button>`).join('')}</div>
 <div class="tx"><div class="log">${K.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div></div>`;};

/* ---------------- MEYDAN SAVAŞI: zorlaştırma ---------------- */
const _sbas=savasBaslat;savasBaslat=function(){const r=_sbas.apply(this,arguments);
 try{const sv=S.savas;if(sv&&!sv.ogr&&!sv.d114){sv.d114=1;const k=sv.kus?1:1.35;sv.dusman.sayi=Math.round(sv.dusman.sayi*k);sv.ilk=sv.dusman.sayi;sv.dmoral=clamp(sv.dmoral+10,0,100);sv.max=Math.max(sv.max,6);}}catch(e){}return r;};
const _se=savasEmir2;savasEmir2=function(k){const sv=S.savas;const once=sv&&!sv.bitti?sv.tur:null;const r=_se.apply(this,arguments);
 try{if(sv&&!sv.ogr&&sv.d114&&!sv.bitti&&once!==null&&sv.tur>once&&k!=='cek'){
   const F=sv.f||1,ek=Math.round(sv.dusman.sayi*0.10*F*(1-Math.min(.4,S.beceri.taktik/1500))*(1-Math.min(.15,zirh()/250)));
   const kb=askerKayipSv(Math.min(ek,S.asker.sayi));S.asker.moral=clamp(S.asker.moral-3*F,0,100);sv.kayit.push(`Düşmanın yedek birlikleri de çarpışmaya girdi: sen −${kb} daha.`);
   if(sv.tur===Math.max(3,Math.round((sv.max||5)*0.5))&&!sv.dalga){sv.dalga=1;const e2=Math.round(sv.ilk*0.2);sv.dusman.sayi+=e2;sv.dmoral=clamp(sv.dmoral+12,0,100);sv.kayit.push(`📯 Düşmanın ikinci dalgası geldi: +${e2} asker!`);}
   if(S.asker.sayi<=0)savasBitir('yenilgi');else if(S.asker.moral<=12)savasBitir('bozgun');}}catch(e){if(window.console)console.error('ks114 se',e);}return r;};
window.__ks114={kInit,gunOlay};
})();
