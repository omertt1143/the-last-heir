/* ================= ADIM 114: KUŞATMA SİSTEMİ BAŞTAN + MEYDAN SAVAŞI ZORLUĞU ================= */
(function(){
if(typeof window==='undefined'||window.__ks114)return;window.__ks114=1;
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bOf=K=>{try{return K.sehir?CITY_EK[K.sehir].b:3;}catch(e){return 3;}};
function kInit(K){if(K.v114)return K;K.v114=1;
 K.garnizon=Math.round(K.garnizon*1.4);K.ilk=K.garnizon;
 K.yemek=26+bOf(K)*3;K.ablukaGun=0;K.hast=0;K.tahkim=false;K.kesif=false;K.dalga=0;
 K.yardimDurum='yok';K.yardimGun=rr(7,12);K.yardimSayi=Math.max(50,Math.round((K.ilk*0.5+orduSay()*0.5)*Z().dusman));K.tetik=null;K.sur=Math.max(K.sur,100);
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
 savasBaslat({ad:'Yardım ordusu',sayi:K.yardimSayi/Z().dusman,kus:true});const sv=S.savas;if(sv){sv.kus=true;if(K.tahkim||avantaj){S.asker.moral=clamp(S.asker.moral+8,0,100);sv.dmoral=clamp(sv.dmoral-10,0,100);sv.kayit.push(avantaj?'Önceden yola çıkıp karşıladın; arazi avantajı sende.':'Tahkim edilmiş kampın moralini yükseltti.');}}}
function yardimSonuc(s){const K=S.kusatma;if(!K)return;
 if(s==='zafer'){K.yardimDurum='yok';K.dalga++;K.moral=clamp(K.moral-30,5,100);K.garnizon=Math.max(1,Math.round(K.garnizon*0.9));
  if(K.dalga<2){K.yardimGun=K.gun+rr(12,17);K.yardimSayi=Math.round(K.yardimSayi*1.15);ekM(K,'Yardım ordusu dağıldı! Ama kaleden gelen haberciler ikinci bir ordunun toplandığını söylüyor.');}
  else ekM(K,'Yardım ordusu dağıldı. Kaleye yardım edecek kimse kalmadı!');}
 else{K.bitti=true;K.zafer=false;K.sonMetin=s==='cekildi'?'Yardım ordusunu dağıtamadın; surlarla onların arasında kalmamak için çekildin. Kuşatma bozuldu, kalan ordun seninle.':'Yardım ordusu seni surlarla kendi arasında sıkıştırdı; kuşatma bozuldu, ordun dağıldı.';itibarEkle(-8);}}
const _sb=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti;const r=_sb.apply(this,arguments);try{if(sv&&sv.kus&&!once)yardimSonuc(s);}catch(e){if(window.console)console.error('ks114 sb',e);}return r;};

window.__ks114f={yardimSavas};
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
 if(K.bitti)return `<div class="win"><h3>❖ ${K.zafer?'Kale düştü!':'Kuşatma başarısız'}</h3>${scene('savas')}<div class="tx"><p>${esc(/* ayrıntı sonuç kartında yazdı; burada ilk üç cümle yeter, düğme ekranda kalsın */(String(K.sonMetin||'').match(/[^.!?]+(?:\.\d+[^.!?]*)*[.!?]+/g)||[K.sonMetin]).slice(0,3).join(''))}</p><div class="log">${K.kayit.slice(0,2).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div><div class="chips"><button class="go" data-a="kusKapat">Devam et</button></div></div>`;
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
const _sbas=savasBaslat;savasBaslat=function(d){const r=_sbas.apply(this,arguments);
 try{const sv=S.savas;if(sv&&!sv.ogr&&!sv.d114){sv.d114=1;const k=(sv.kus||(d&&d.kus))?1:1.35;/* yardım ordusu ekranda yazan sayıda gelir */sv.dusman.sayi=Math.round(sv.dusman.sayi*k);sv.ilk=sv.dusman.sayi;sv.dmoral=clamp(sv.dmoral+10,0,100);sv.max=Math.max(sv.max,6);}}catch(e){}return r;};
const _se=savasEmir2;savasEmir2=function(k){const sv=S.savas;const once=sv&&!sv.bitti?sv.tur:null;const r=_se.apply(this,arguments);
 try{if(sv&&!sv.ogr&&sv.d114&&!sv.bitti&&once!==null&&sv.tur>once&&k!=='cek'){
   const F=sv.f||1,ek=Math.round(sv.dusman.sayi*0.10*F*(1-Math.min(.4,S.beceri.taktik/1500))*(1-Math.min(.15,zirh()/250)));
   const kb=askerKayipSv(Math.min(ek,S.asker.sayi));S.asker.moral=clamp(S.asker.moral-3*F,0,100);sv.kayit.push(`Düşmanın yedek birlikleri de çarpışmaya girdi: sen −${kb} daha.`);
   if(sv.tur===Math.max(3,Math.round((sv.max||5)*0.5))&&!sv.dalga){sv.dalga=1;const e2=Math.round(sv.ilk*0.2);sv.dusman.sayi+=e2;sv.dmoral=clamp(sv.dmoral+12,0,100);sv.kayit.push(`📯 Düşmanın ikinci dalgası geldi: +${e2} asker!`);}
   if(S.asker.sayi<=0)savasBitir('yenilgi');else if(S.asker.moral<=12)savasBitir('bozgun');}}catch(e){if(window.console)console.error('ks114 se',e);}return r;};
window.__ks114={kInit,gunOlay};
})();

/* ================= ADIM 116: EVLİ HANIMI İKNA ETMEK ZOR ================= */
(function(){
if(typeof window==='undefined'||window.__zor116)return;window.__zor116=1;
const X=window.__as9;if(!X||!X.eylem)return;
const _e=X.eylem;
const okd=()=>!S.aktif&&!S.savas&&!S.duello&&!S.enc;
X.eylem=function(e,key){
 const A=S.ask9||{},s=(A.sv||{})[key];
 if(!s||S.sehir!==s.c||!okd()||['tanis','mektup','hediye','bulus'].indexOf(e)<0)return _e.apply(this,arguments);
 if(s.sad==null)s.sad=(s.tur==='kral'?72:60)+Math.floor(Math.random()*26);
 if(e==='mektup'||e==='hediye'){
  if(s.tanis&&s.kd&&S.gun<s.kd){toast('Hanım cevap vermiyor; '+(s.kd-S.gun)+' gün bekle');return;}
  const g0=s.gonul,r0=s.risk;const r=_e.apply(this,arguments);
  if(s.gonul<=g0)return r;
  const d=s.gonul-g0;s.kd=S.gun+2;
  const p=clamp(.72-s.sad/230+((S.beceri.hitabet||0)+(S.beceri.siyaset||0))/4500+g0/400,.12,.6);
  let ek;
  if(Math.random()<p){const n=Math.max(1,Math.round(d*clamp(1.3-s.sad/70,.4,.7)));s.gonul=g0+n;ek=` Evli bir hanımı kolay ikna edemezsin: gönül yalnızca +${n}.`;}
  else{s.gonul=Math.max(0,g0-3);s.risk=clamp(r0+8,0,100);ek=' Hanım hediyeyi/mektubu iade etti ve “Ben evliyim” dedi. (gönül −3, risk +8)';
   if(Math.random()<.15){s.risk=clamp(s.risk+15,0,100);try{S.lordIliski[s.c]=Math.max(0,(S.lordIliski[s.c]||0)-8);}catch(_){}ek+=' Dedikodu salonda dolaştı; lordun güveni sarsıldı.';}}
  if(S.aw&&S.aw.m){S.aw.m+=ek;render();}
  return r;}
 if(e==='bulus'){
  if(s.gonul<60){toast('Evli hanım gönül 60 olmadan gizlice buluşmaz');return;}
  if(s.son!==S.gun&&Math.random()<.1+s.risk/450&&!(A.casusBit>S.gun)){S.aw={tip:'yakala',key:key};kaydet();render();window.scrollTo(0,0);return;}
  const r0=s.risk,r=_e.apply(this,arguments);if(s.risk>r0)s.risk=clamp(s.risk+5,0,100);return r;}
 return _e.apply(this,arguments);};
})();

/* ================= ADIM 117: DÖNEM PAKETİ KATMANI (motor / içerik ayrımı) =================
 Motorlar (savaş, kuşatma, düello, şehir, ekonomi, banka, diplomasi, gizli işler, kayıt) dönemi bilmez;
 içeriği DONEM.al() paketinden okur. Yeni çağ = yeni paket (DONEM.kaydet). 1550 paketi mevcut içeriği gösterir. */
(function(){
if(typeof window==='undefined'||window.DONEM)return;
const g=n=>{try{return eval(n);}catch(e){return undefined;}};
const SOZLESME=['meta','sehirler','sehirEk','devletler','unvanlar','nam','mallar','mekan','mekanOzel','hikaye','ruya','ruyalar','dovus','gorev','sinema'];
const POZ={rakip:{
 sol:H=>({arka:H.kilic(62,62,14,-24),kollar:H.kol(114,140,62,62)+H.kol(186,140,176,200)}),
 sag:H=>({arka:H.kilic(238,62,286,-24),kollar:H.kol(186,140,238,62)+H.kol(114,140,124,200)}),
 ust:H=>({arka:H.kilic(150,22,150,-38),kollar:H.kol(114,140,144,26)+H.kol(186,140,156,26)}),
 gsol:H=>({kollar:H.kol(114,140,104,170)+H.kol(186,140,214,190),on:H.kalkan(100)+H.kilic(214,190,262,236)}),
 gsag:H=>({kollar:H.kol(186,140,196,170)+H.kol(114,140,86,190),on:H.kalkan(200)+H.kilic(86,190,38,236)}),
 acik:H=>({kollar:H.kol(114,140,108,214)+H.kol(186,140,206,218),on:H.kilic(206,218,250,318),bas:10})},
 yumruk:{
 sol:H=>({kollar:H.kol(114,140,62,62)+H.kol(186,140,176,200)}),
 sag:H=>({kollar:H.kol(186,140,238,62)+H.kol(114,140,124,200)}),
 ust:H=>({kollar:H.kol(114,140,134,30)+H.kol(186,140,166,30)}),
 gsol:H=>({kollar:H.kol(114,140,122,100)+H.kol(186,140,210,186)}),
 gsag:H=>({kollar:H.kol(186,140,178,100)+H.kol(114,140,92,186)}),
 acik:H=>({kollar:H.kol(114,140,108,214)+H.kol(186,140,206,218),bas:10})}};
const paketler={};
const D={sozlesme:SOZLESME,
 kaydet(p){const eksik=D.dogrula(p);if(eksik.length&&window.console)console.warn('Dönem paketi eksik:',p&&p.meta&&p.meta.id,eksik);paketler[p.meta.id]=p;return eksik;},
 dogrula(p){return SOZLESME.filter(k=>!p||p[k]==null);},
 liste(){return Object.keys(paketler).map(k=>({id:k,ad:paketler[k].meta.ad,yil:paketler[k].meta.yil}));},
 id(){return (typeof S!=='undefined'&&S&&S.donem)||'d1550';},
 al(id){return paketler[id||D.id()]||paketler.d1550;},
 sec(id){if(!paketler[id])return false;S.donem=id;return true;}};
D.kaydet({
 meta:{id:'d1550',ad:'1550’ler · Büyük Hanedanlar',yil:1550,baslik:'The Last Heir'},
 get sehirler(){return g('CITIES');},get sehirEk(){return g('CITY_EK');},
 get devletler(){return g('KUL_AD');},get unvanlar(){return window.__KRAL_UNVAN;},
 get nam(){return g('NAM');},get mallar(){return g('MALLAR');},
 get mekan(){return g('KUL_MEKAN');},get mekanOzel(){return g('MEKAN_OZEL');},
 get hikaye(){return g('HIKAYE');},get ruya(){return g('RUYA');},get ruyalar(){return g('RUYALAR');},get gorev(){return window.__g1550;},get sinema(){return window.__sn90&&window.__sn90.SC;},
 get dovus(){return {hamle:g('HAMLE2'),tus:g('DUEL_BTN'),poz:POZ};}
});
window.DONEM=D;
})();

/* ================= ADIM 118: ARAYÜZ KAYMA / GERİ ATMA DÜZELTMESİ ================= */
(function(){
if(typeof window==='undefined'||window.__ui118||typeof document.createElement!=='function'||typeof window.scrollTo!=='function')return;window.__ui118=1;
const st=document.createElement('style');
st.textContent='html{overflow-y:scroll;scrollbar-gutter:stable;overflow-anchor:none}body{overflow-anchor:none}button,.tile,.chip,[data-a]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}.chip{min-height:46px}.tile{min-height:78px}#app{min-height:100vh}';
document.head.appendChild(st);
const sig=()=>{try{return [S.ekran,S.mod,S.panel,S.sehir,S.aw&&S.aw.tip,!!S.duello,!!S.savas,!!S.kusatma,!!S.enc,!!S.hikayeKart,!!S.mola,!!S.dugun,!!S.ruya,!!S.parsomen,!!S.olum,!!S.esirSecim,!!S.yerOlay].join('|');}catch(e){return '';}};
let last='';
const SEL='.win,.tx,.duelfs,.liste,.sec,.panel';
const _r=render;
render=function(){
 const _ap=document.getElementById('app');const y=window.scrollY||document.documentElement.scrollTop||(_ap&&_ap.scrollTop)||0,s=sig(),same=s===last;/* 190: #app kendi kaydığında onun konumu da korunur */
 const inner=[...document.querySelectorAll(SEL)].map(e=>e.scrollTop);
 const h=document.getElementById('app');if(same&&h&&y)h.style.minHeight=h.offsetHeight+'px';
 const r=_r.apply(this,arguments);
 last=s;
 if(same&&(y||inner.some(v=>v))){
  window.scrollTo(0,y);
  [...document.querySelectorAll(SEL)].forEach((e,i)=>{if(inner[i])e.scrollTop=inner[i];});
  requestAnimationFrame(()=>{window.scrollTo(0,y);const a=document.getElementById('app');if(a)a.style.minHeight='';});
 }
 return r;};
})();

/* ================= ADIM 119: EKONOMİ/DİPLOMASİ KRİZLERİ + SES YÖNETİCİSİ + DÖNEM ALANLARI ================= */
(function(){
if(typeof window==='undefined'||window.__genis119||typeof window.localStorage==='undefined')return;window.__genis119=1;
const log=(m,t)=>{try{gunlukYaz(m);S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);if(t!==false&&typeof toast==='function')toast(m.slice(0,80));}catch(e){}};
const rnd=Math.random;
/* ---- iltizam krizleri ---- */
const _ig=iltizamGun;
iltizamGun=function(){
 const L=S.iltizam||[];
 if(L.length&&!(S.gun%7)){
  L.forEach(I=>{
   if(I.kriz&&S.gun>=I.kriz.bit)I.kriz=null;
   if(!I.kriz&&rnd()<.1){
    const t=['kurak','isyan','tahsildar'][Math.floor(rnd()*3)];
    if(t==='tahsildar'){const z=Math.round(I.bedel*.12);S.para=Math.max(0,S.para-z);log(`🕳 ${CITIES[I.sehir].ad} iltizamında tahsildar parayı yedi: −${z} akçe.`);}
    else I.kriz={tur:t,bit:S.gun+14};
    if(t==='kurak')log(`🌵 ${CITIES[I.sehir].ad} çevresinde kuraklık: iki hafta vergi %45 düşük.`);
    if(t==='isyan')log(`🔥 ${CITIES[I.sehir].ad} halkı vergiye isyan etti: iki hafta vergi %45 düşük.`);}});
 }
 const p0=S.para;const r=_ig.apply(this,arguments);
 if(L.length&&!(S.gun%7)){const kayip=L.filter(I=>I.kriz).length;const g=S.para-p0;
  if(kayip&&g>0){const z=Math.round(g*.45*Math.min(1,kayip/Math.max(1,L.length)));S.para-=z;log(`📉 Kriz yüzünden bu hafta ${z} akçe tahsilat kaybı.`,false);}
  haftalikDip();}
 return r;};
/* ---- borç temerrüdü ---- */
const _ag=alacakGun;
alacakGun=function(){
 const L=S.alacak||[];
 L.forEach(A=>{if(S.gun>=A.vade&&!A.uzadi&&rnd()<.18){A.uzadi=1;A.vade=S.gun+21;
   try{S.lordIliski[A.sehir]=Math.max(0,(S.lordIliski[A.sehir]||0)-5);}catch(e){}
   log(`⏳ ${A.lord} borcu ödeyemedi, 21 gün süre istedi. Güvenin sarsıldı.`);}});
 return _ag.apply(this,arguments);};
/* ---- ittifak kırılması ve siyasi baskı ---- */
let sonHafta=-1;
function haftalikDip(){
 if(sonHafta===S.gun)return;sonHafta=S.gun;
 try{Object.keys(KUL_AD).forEach(k=>{const X=diplo(k);if(!X.ittifak)return;
  if(X.il<25&&rnd()<.35){X.ittifak=false;X.il=Math.max(-100,X.il-15);log(`💔 ${KUL_AD[k]} ittifakı bozdu: ilişkiler soğumuştu.`);}
  else if(rnd()<.05){X.il=Math.max(-100,X.il-10);log(`🗣 ${KUL_AD[k]} divanında seni ilgilendiren bir dedikodu dolaştı; ilişki −10.`);}
  else if(rnd()<.04&&S.para>=400){const z=200;S.para-=z;X.il=Math.min(100,X.il+8);log(`🎁 ${KUL_AD[k]} müttefik olarak armağan bekliyordu; ${z} akçe gönderdin, ilişki +8.`);}});}catch(e){}
}
/* ---- ses yöneticisi ---- */
const KEY='ta_ses';let st={sfx:1,muzik:.6,sessiz:false};try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const tanim={},cal={};let muz=null,muzAd=null;
const AM={
 slotlar:['baslik','han','harita','savas','kusatma','dugun','ruya','tik','para','zafer','yenilgi','kilic','kalkan','yumruk'],
 kaydet(ad,url,o){tanim[ad]=Object.assign({url,loop:false,tur:'sfx'},o||{});return AM;},
 kaydetToplu(m,o){Object.keys(m).forEach(k=>AM.kaydet(k,m[k],o));return AM;},
 cal(ad){const t=tanim[ad];if(!t||!t.url||st.sessiz)return null;try{const a=new Audio(t.url);a.volume=Math.min(1,(t.tur==='muzik'?st.muzik:st.sfx)*(t.vol==null?1:t.vol));a.play().catch(()=>{});return a;}catch(e){return null;}},
 muzik(ad){if(muzAd===ad)return;AM.durdur();const t=tanim[ad];if(!t||!t.url||st.sessiz)return;try{muz=new Audio(t.url);muz.loop=true;muz.volume=Math.min(1,st.muzik*(t.vol==null?1:t.vol));muz.play().catch(()=>{});muzAd=ad;}catch(e){}},
 durdur(){try{if(muz){muz.pause();muz=null;}}catch(e){}muzAd=null;},
 ayar(o){Object.assign(st,o||{});try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}if(muz)muz.volume=st.sessiz?0:st.muzik;return Object.assign({},st);},
 durum(){return {tanimli:Object.keys(tanim).filter(k=>tanim[k].url),bos:AM.slotlar.filter(k=>!tanim[k]||!tanim[k].url),ayar:Object.assign({},st)};}
};
AM.slotlar.forEach(k=>{tanim[k]={url:null,loop:false,tur:['baslik','han','harita','savas','kusatma','dugun','ruya'].includes(k)?'muzik':'sfx'};});
window.AudioManager=AM;
/* ---- dönem paketi: para, rütbe, başlangıç ---- */
try{const D=window.DONEM;if(D){['para','rutbeler','baslangic'].forEach(k=>{if(D.sozlesme.indexOf(k)<0)D.sozlesme.push(k);});
 const P=D.al('d1550');
 P.para={ad:'akçe',kisa:'ak',sembol:'💰'};
 Object.defineProperty(P,'rutbeler',{get(){try{return (0,eval)('NAM');}catch(e){return null;}},enumerable:true,configurable:true});
 P.baslangic={para:100,silah:'tahta kılıç',metin:()=>{try{return (0,eval)('RUYA');}catch(e){return null;}}};}}catch(e){}
})();

/* ================= ADIM 120: MOTOR ÇEKİRDEĞİ (Engine) =================
 Olay yolu, sistem kaydı, standart eylem hattı, kayıt sürümü, içerik doğrulama, kendi kendine test.
 İçerik (şehir, hikâye, ses, portre) DONEM paketinden ve AudioManager'dan gelir; motor dönemi bilmez. */
(function(){
if(typeof window==='undefined'||window.Engine)return;
const dinle={},sistemler={},eylemler={};
const E={
 surum:1,
 on(ad,fn){(dinle[ad]=dinle[ad]||[]).push(fn);return E;},
 off(ad,fn){dinle[ad]=(dinle[ad]||[]).filter(f=>f!==fn);return E;},
 emit(ad,veri){(dinle[ad]||[]).slice().forEach(f=>{try{f(veri);}catch(e){if(window.console)console.error('Engine.on '+ad,e);}});(dinle['*']||[]).forEach(f=>{try{f(ad,veri);}catch(e){}});return E;},
 /* sistem: {ad, gun(), kaydet(), yukle(), test()} */
 sistem(ad,o){sistemler[ad]=Object.assign({ad},o||{});return E;},
 sistemler(){return Object.keys(sistemler);},
 /* eylem: ad, fn(veri) -> metin | undefined | null. Hat: kontrol → uygula → günlük → olay → kayıt → çizim */
 eylem(ad,fn,o){eylemler[ad]={fn,o:o||{}};return E;},
 yap(ad,veri){const A=eylemler[ad];if(!A)return false;
  if(A.o.kosul&&!A.o.kosul(veri)){E.emit('eylem.red',{ad,veri});return false;}
  yap(()=>{const m=A.fn(veri);if(typeof m==='string'&&A.o.gunluk!==false)try{gunlukYaz(m);}catch(e){}E.emit('eylem',{ad,veri,metin:m});return m;});return true;},
 eylemler(){return Object.keys(eylemler);},
 /* içerik */
 icerik(){return window.DONEM?window.DONEM.al():null;},
 ses(){return window.AudioManager||null;},
 /* kayıt şeması */
 sema(){return {surum:E.surum,alanlar:['v','ekran','para','gun','sehir','beceri','donem']};},
 /* kendi kendine test */
 test(){const s=[];const ok=(ad,d)=>s.push({ad,ok:!!d});
  try{ok('durum var',typeof S==='object'&&S);ok('para sayı ve ≥0',typeof S.para==='number'&&S.para>=0&&isFinite(S.para));
   ok('gün sayı',typeof S.gun==='number'&&isFinite(S.gun));
   ok('dönem paketi tam',window.DONEM&&window.DONEM.dogrula(window.DONEM.al()).length===0);
   ok('ses yöneticisi',!!window.AudioManager);
   ok('kayıt çevrimi',(()=>{try{const j=JSON.stringify(S);return JSON.parse(j).gun===S.gun;}catch(e){return false;}})());
   ok('sistemler yanıt veriyor',Object.keys(sistemler).every(k=>!sistemler[k].test||sistemler[k].test()!==false));
  }catch(e){s.push({ad:'çökme: '+e.message,ok:false});}
  return {tamam:s.every(x=>x.ok),sonuc:s};}
};
window.Engine=E;
/* mevcut oyuna bağlantılar: gün ve eylem olayları */
try{
 const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);E.emit('gun',{gun:S&&S.gun});return r;};
 const _y=yap;yap=function(fn){const g0=S&&S.gun,p0=S&&S.para;const r=_y.apply(this,arguments);E.emit('aksiyon',{gun:S&&S.gun,dgun:(S&&S.gun)-g0,dpara:(S&&S.para)-p0});return r;};
 const _k=kaydet;kaydet=function(){if(S&&!S.donem)S.donem='d1550';if(S&&S.motor!==E.surum)S.motor=E.surum;return _k.apply(this,arguments);};
}catch(e){}
/* çekirdek sistemlerin kaydı */
E.sistem('dovus',{test:()=>typeof duelloBaslat==='function'&&typeof duelloCevap==='function'})
 .sistem('savas',{test:()=>typeof savasBaslat==='function'})
 .sistem('kusatma',{test:()=>typeof kusatmaHTML==='function'})
 .sistem('sehir',{test:()=>typeof sehirHTML==='function'})
 .sistem('ekonomi',{test:()=>typeof iltizamAl==='function'})
 .sistem('diplomasi',{test:()=>typeof diplo==='function'})
 .sistem('hanedan',{test:()=>Array.isArray(S.cocuklar||[])});
})();

/* ================= ADIM 121: DÖNEM PAKETİ GERÇEK VERİYLE ÇALIŞIR (uygula) =================
 Motorlar şehir/mal/hikâye vb. verisini global "etkin dönem tamponlarından" okur.
 Paket kendi verisini taşır; DONEM.uygula(id) tamponları paketin verisiyle doldurur. */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.DONEM.uygula)return;
const D=window.DONEM;
const ICERIK=['CITIES','CITY_EK','KUL_AD','MALLAR','NAM','HIKAYE','RUYA','RUYALAR','KUL_MEKAN','MEKAN_OZEL','HAMLE2','DUEL_BTN','CIVS','CIV_EK','HOME_EK','TARIH','SAHSIYET','SAHISLAR','DUNYA_YAZI','ROADS','KOYLER','SEHIR_URETIM','RUMELI','SEHIR_GORUNUM','SEHIR_YERLESIM','HANLAR','ELIT','DENIZ_YOL','ZIRHLAR','ATOLYE_TUR','ASKERLER','ASKER_KUL','SILAHLAR','ADLAR','CETE','KITAPLAR','KITAP_ARM','AILE','KILIT','REHBER','KRL_ANIT','KRL_YAPI','KUL_ISIM','KUL_OZ','HAN_KULTUR','KIYAFET','KALE_TUR','EMIRLER','BINALAR','EMLAK_TUR','KRL_OLAY','NEHIRLER','DAGLAR','DUNYA_ADA','DUNYA_DENIZ','SIMGE','ASAMALAR','DEVLET_AD'];
const gl=n=>(0,eval)(n);
const klon=v=>{try{return structuredClone(v);}catch(e){return Array.isArray(v)?v.slice():Object.assign({},v);}};
D.icerikAdlari=ICERIK;
D.turet=[()=>{const O=gl('ORIJ_LORD'),E=gl('CITY_EK');Object.keys(O).forEach(k=>delete O[k]);Object.keys(E).forEach(c=>{O[c]={lord:E[c].lord,unvan:E[c].unvan};});}];
D.veriAl=function(){const o={};ICERIK.forEach(n=>{try{o[n]=klon(gl(n));}catch(e){}});return o;};
D.aktifId='d1550';
/* 1550 paketi: açılıştaki saf veriyi taşır */
D.al('d1550').veri=D.veriAl();
D.uygula=function(id){
 const p=D.al(id);if(!p||!p.veri||(p.meta&&p.meta.id!==id&&id))return false;
 ICERIK.forEach(n=>{
  if(!(n in p.veri))return;
  let t;try{t=gl(n);}catch(e){return;}
  const src=klon(p.veri[n]);
  if(Array.isArray(t)){t.length=0;src.forEach(x=>t.push(x));}
  else{Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,src);}
 });
 D.turet.forEach(fn=>{try{fn();}catch(e){if(window.console)console.error('turet',e);}});
 D.aktifId=id;try{if(typeof S==='object'&&S)S.donem=id;}catch(e){}
 try{if(window.Engine)window.Engine.emit('donem',{id});}catch(e){}
 return true;};
const _sec=D.sec;
D.sec=function(id){return D.uygula(id);};
/* paket kaydederken veri yoksa uyarı: yeni dönem kendi veri alanını getirmeli */
const _k=D.kaydet;
D.kaydet=function(p){const e=_k.apply(this,arguments);if(p&&!p.veri&&window.console)console.warn('Dönem paketinde "veri" yok:',p.meta&&p.meta.id,'(uygula için gerekli)');return e;};
/* kayıttaki dönem etkin dönemle farklıysa çizimden önce uygula */
try{const _r=render;render=function(){try{if(typeof S==='object'&&S&&S.donem&&S.donem!==D.aktifId)D.uygula(S.donem);}catch(e){}return _r.apply(this,arguments);};}catch(e){}
try{const _f=fresh;fresh=function(){const s=_f.apply(this,arguments);if(s&&!s.donem)s.donem=D.aktifId||'d1550';return s;};}catch(e){}
})();

/* ================= ADIM 123: DÖNEM GÖRÜNÜMÜ (para birimi, takvim, başlangıç yılı) ================= */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.__donem123||typeof document.createTreeWalker!=='function')return;window.__donem123=1;
const D=window.DONEM;
D.al('d1550').meta.takvim='Anno Domini MDL \u00b7 H. 957';
D.al('d1550').meta.altyazi='Yetimden h\u00fck\u00fcmdara';
const ayar=()=>{try{const p=D.al();return {para:(p.para&&p.para.ad)||'ak\u00e7e',takvim:p.meta.takvim,alt:p.meta.altyazi};}catch(e){return {para:'ak\u00e7e'};}};
function boya(kok,a){
 const tw=document.createTreeWalker(kok,NodeFilter.SHOW_TEXT);const l=[];let n;while((n=tw.nextNode()))l.push(n);
 l.forEach(t=>{let v=t.nodeValue;if(!v)return;let w=v;
  if(a.para!=='ak\u00e7e')w=w.replace(/ak\u00e7e/g,a.para).replace(/Ak\u00e7e/g,a.para.charAt(0).toUpperCase()+a.para.slice(1));
  if(a.takvim)w=w.replace('Anno Domini MDL \u00b7 H. 957',a.takvim);
  if(a.alt)w=w.replace('Yetimden h\u00fck\u00fcmdara',a.alt);
  if(w!==v)t.nodeValue=w;});}
D.boya=function(){const a=ayar();if(a.para==='ak\u00e7e'&&(!a.takvim||a.takvim.indexOf('MDL')>=0)&&(!a.alt||a.alt==='Yetimden h\u00fck\u00fcmdara'))return;const k=document.getElementById('app');if(k)boya(k,a);document.querySelectorAll('.toast,#toast').forEach(e=>boya(e,a));};
const _r=render;render=function(){const r=_r.apply(this,arguments);try{D.boya();}catch(e){}return r;};
try{const _t=toast;toast=function(m){const r=_t.apply(this,arguments);try{setTimeout(D.boya,0);}catch(e){}return r;};}catch(e){}
/* başlangıç yılı pakettendir */
try{const _f=fresh;fresh=function(){const s=_f.apply(this,arguments);try{const y=D.al().meta.yil;if(typeof y==='number')s.yil0=y;}catch(e){}return s;};}catch(e){}
})();

/* ================= ADIM 128: DÖNEM SEÇİM EKRANI (başla → dönem → medeniyet) =================
 Yalnız birden fazla dönem paketi kayıtlıysa görünür. Seçimden sonra arayüz aynı kalır; içerik ve atmosfer paketten gelir. */
(function(){
if(typeof window==='undefined'||!window.DONEM||window.__donem128)return;window.__donem128=1;
const D=window.DONEM;
D.al('d1550').meta.tanitim='Krallar, tüccarlar ve korsanlar çağı: üç kıtaya yayılan imparatorluklar, hanedanlar ve entrikalar.';
const coklu=()=>typeof document.createElement==='function';
const YAKIN='';
function ekranDonem(){
 const L=D.liste().map(x=>{const p=D.al(x.id),sec=S.donem===x.id;
  return `<button class="chip ${sec?'on':''}" data-a="donemSec" data-i="${x.id}">${x.id==='d1550'?'1500’ler':p.meta.ad}<small>${p.meta.tanitim||p.meta.takvim||''}</small></button>`;}).join('');
 return `<div class="win"><h3>❖ Dönemini seç</h3><div class="sec"><p class="note">Hangi çağda yaşayacağını seç. Dönem; hikâyeyi, şehirleri, medeniyetleri ve oyunun atmosferini belirler. Oyunun işleyişi ve arayüzü aynı kalır.</p></div><div class="chips">${L}${YAKIN}</div><div class="sec"><button class="mini" data-a="donemGeri">‹ Ana menü</button></div></div>`;}
D.ekranDonem=ekranDonem;
const _r=render;
render=function(){
 try{
  if(S&&coklu()&&!S.donemOk&&(S.ekran==='kimlik'||S.ekran==='medeniyet')){let L=[];try{L=D.liste();}catch(e){}
   if(L.length===1){const id=L[0].id;try{D.uygula(id);S.donem=id;S.yil0=D.al(id).meta.yil;}catch(e){}S.donemOk=true;}else S.ekran='donem';}
  if(S&&S.ekran==='donem'){const a=document.getElementById('app');if(a){a.innerHTML=ekranDonem();window.scrollTo(0,0);return;}}
 }catch(e){}
 return _r.apply(this,arguments);};
function tikla(a,b){
 try{
  if(a==='donemSec'){const id=b&&b.dataset&&b.dataset.i;if(id&&D.al(id)&&D.al(id).meta.id===id){D.uygula(id);S.donem=id;S.yil0=D.al(id).meta.yil;S.donemOk=true;S.civ=null;S.dogum=null;S.medOk=false;S.ekran='kimlik';render();window.scrollTo(0,0);}return true;}
  if(a==='donemGeri'){S.ekran='baslangic';S.donemOk=false;render();return true;}
  if(a==='medGeri'&&coklu()){let L=[];try{L=D.liste();}catch(e){}if(L.length===1)return false;S.donemOk=false;S.ekran='donem';render();return true;}
 }catch(e){}
 return false;}
if(typeof window.addEventListener==='function'&&typeof document.addEventListener==='function')document.addEventListener('click',function(ev){const t=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!t)return;if(tikla(t.dataset.a,t)){ev.stopImmediatePropagation();ev.preventDefault();}},true);
})();

/* ================= ADIM 129: KOMPAKT HUD, YÜZEN MESAJ ÇUBUĞU, BİTEN TURNUVA GÖSTERGESİ ================= */
(function(){
if(typeof window==='undefined'||window.__ui129||typeof document.createElement!=='function'||typeof window.addEventListener!=='function')return;window.__ui129=1;
const st=document.createElement('style');
st.textContent=`
.hud{gap:5px!important;padding-top:4px!important}
.hud .hi{font-size:15px!important;padding:1px 9px!important;border-width:1px!important;line-height:1.45!important;box-shadow:none!important}
.kocbar,.hedefserit{font-size:13px!important;padding:3px 9px!important;margin:4px 10px 0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35!important}
.kocbar small,.kocbar span{font-size:13px!important}
#nav button{padding-top:4px!important;padding-bottom:3px!important}
#nav b{font-size:19px!important}
#topbar,.kocbar,.hedefserit,.win>h3.sabit{position:static!important}
#topbar{background:none!important;padding-bottom:4px!important;margin-bottom:2px!important}
#toast{top:calc(env(safe-area-inset-top,0px) + 6px)!important;bottom:auto!important;font-size:13px!important;padding:5px 12px!important;max-width:92%!important;line-height:1.3!important;font-weight:600!important;opacity:.96}
#sonbar{position:fixed;left:8px;right:8px;z-index:60;background:linear-gradient(180deg,rgba(58,42,24,.97),rgba(24,16,8,.97));border:1px solid var(--gold2,#c9a24a);border-radius:12px;padding:7px 11px;box-shadow:0 6px 18px rgba(0,0,0,.6);color:var(--fg,#eee);font-size:15px;line-height:1.35;opacity:0;transition:opacity .25s;pointer-events:auto}
#sonbar.on{opacity:1}
#sonbar .t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-style:italic}
#sonbar.ac .t{-webkit-line-clamp:12}
#sonbar .c{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
#sonbar .c span{font-size:13px;padding:0 8px;border-radius:10px;border:1px solid var(--line,#555)}
#sonbar .c .up{color:var(--green,#7fd18a)}#sonbar .c .dn{color:#ff9d8e}
`;
document.head.appendChild(st);
/* mesaj artık sayfayı itmez; yüzen çubukta görünür */
try{window.sonHTML=undefined;}catch(e){}
try{sonHTML=function(){return '';};}catch(e){}
let son=null,zam=null;
function kapat(){const b=document.getElementById('sonbar');if(b){b.classList.remove('on');setTimeout(()=>{if(b.parentNode)b.parentNode.removeChild(b);},260);}if(zam){clearTimeout(zam);zam=null;}}
function goster(){
 const m=S.son;if(!m||!m.metin)return;
 let b=document.getElementById('sonbar');if(b&&b.parentNode)b.parentNode.removeChild(b);
 b=document.createElement('div');b.id='sonbar';
 const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 b.innerHTML='<div class="t">'+esc(m.metin)+'</div>'+((m.chg&&m.chg.length)?'<div class="c">'+m.chg.map(([t,u])=>'<span class="'+(u?'up':'dn')+'">'+esc(t)+'</span>').join('')+'</div>':'');
 const nav=document.getElementById('nav');const h=nav?nav.getBoundingClientRect().height:0;const fit=()=>{const pb=document.getElementById('pgbar');const ph=pb&&pb.style.display!=='none'&&pb.offsetHeight?pb.offsetHeight:0;b.style.bottom=(h+ph+8)+'px';};fit();const iv=setInterval(()=>{if(!b.parentNode){clearInterval(iv);return;}fit();},200);
 b.addEventListener('click',function(){if(b.classList.contains('ac'))kapat();else{b.classList.add('ac');if(zam)clearTimeout(zam);zam=setTimeout(kapat,9000);}});
 document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));
 if(zam)clearTimeout(zam);zam=setTimeout(kapat,Math.min(11000,3800+String(m.metin).length*55));}
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{if(S&&S.ekran==='oyun'){if(S.son&&S.son!==son){son=S.son;goster();}}else{kapat();}}catch(e){}
 return r;};
/* biten turnuvanın göstergesi kalkar */
try{const _tb=turnuvaBurada;turnuvaBurada=function(c){c=c||S.sehir;const t=_tb.call(this,c);if(!t)return t;const kat=(S.turnuvaKatil||{})[c+'_'+t.d],T=S.turnuva,aktif=T&&T.c===c&&!T.bitti;if(kat&&!aktif)return undefined;return t;};}catch(e){}
})();

/* ================= ADIM 130: ARKA SOKAK SONUÇLARI — nam değişmez, korku artar, mahalle tepki verir ================= */
(function(){
if(typeof window==='undefined'||window.__sokak130)return;window.__sokak130=1;
const SUC=['cep','ksat','kbSat','soygun','meydan','dovus','kal'];
const K=()=>{S.sokak130=S.sokak130||{k:{}};return S.sokak130.k;};
const own=c=>{try{return typeof sahipOf==='function'&&sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const heat=()=>((S.yeralti||{}).heat)||0;
function etki(c,dh){ /* dh: aranma artışı; döner: [metin, chg[]] */
 const k=K(),chg=[];dh=Math.max(1,dh);
 k[c]=cl((k[c]||0)+dh*1.2,0,100);
 const kg=Math.max(1,Math.round(dh/4));S.korku=cl((S.korku||0)+kg,0,100);chg.push(['Korku +'+kg,false]);
 let ek='';
 if(own(c)){const M=S.mulk[c],d=Math.max(1,Math.round(dh/4)+(k[c]>=50?1:0));M.huzur=cl(M.huzur-d,0,100);chg.push(['Huzur −'+d+' ('+CITIES[c].ad+')',false]);
  if(k[c]>=40)ek=' Kendi şehrinin halkı artık kapısını sana kapatıyor; vergi huzurla birlikte düşer.';}
 else if(heat()>=50){const L=S.lordIliski||(S.lordIliski={});const d=Math.max(1,Math.round(dh/5));L[c]=cl((L[c]||0)-d,0,100);chg.push(['Lord ilişkisi −'+d,false]);}
 return [ek,chg];}
function ekle(ek,chg){ if(S.son&&S.son.metin){S.son.metin+=ek;S.son.chg=(S.son.chg||[]).concat(chg);} else S.son={metin:ek||'Sokağın havası ağırlaştı.',chg:chg}; }
/* eylem sonrası */
try{const _kt=krlTik;krlTik=function(a,b){
 const d=b&&b.dataset,sc=a==='krl'&&d&&d.t==='y85'&&SUC.indexOf(d.k)>=0&&d.k!=='kal';
 if(!sc)return _kt.apply(this,arguments);
 const h0=heat(),it0=S.itibar,c=S.sehir,r=_kt.apply(this,arguments);
 try{ if(S.itibar>it0)S.itibar=it0; /* suç nam kazandırmaz */
  const dh=heat()-h0; if(dh>0&&S.ekran==='oyun'){const [ek,chg]=etki(c,dh);ekle(ek,chg);} }catch(e){if(window.console)console.error('s130',e);}
 return r;};}catch(e){}
/* düello sonucu (çukur dövüşü / çete reisi) */
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello,sok=d&&(d.tip==='sokak'||d.tip==='cetelider');
 if(!sok)return _db.apply(this,arguments);
 const h0=heat(),it0=S.itibar,c=S.sehir,r=_db.apply(this,arguments);
 try{ if(S.itibar>it0)S.itibar=it0;
  const dh=Math.max(heat()-h0,2);const [ek,chg]=etki(c,dh);d.sonMetin=(d.sonMetin||'')+ek;d.chg=(d.chg||[]).concat(chg);}catch(e){if(window.console)console.error('s130d',e);}
 return r;};}catch(e){}
/* arka sokak panelinde mahalle korkusu */
try{const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 const v=Math.round(K()[S.sehir]||0),o=own(S.sehir);
 const s=v>=70?'Halk senden dehşetle kaçıyor; her an isyan çıkabilir.':v>=40?'Mahalle seni tanıyor ve senden çekiniyor.':v>=15?'Fısıltılar seni izliyor.':'Sokaklar henüz seni tanımıyor.';
 return `<div class="tx"><p class="muted">😨 ${CITIES[S.sehir].ad} korkusu: <b style="color:${v>=70?'#d8483a':v>=40?'#e8a838':'#6fd18a'}">${v}/100</b> · ${s}${o?' Bu şehir senin; suçun bedelini kendi halkın öder (huzur ↓, vergi ↓).':''} Nam değişmez, ama korku ve tepki birikir.</p></div>`+h;}});}catch(e){}
/* günlük: sönme + sonuçlar */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const k=K();
 if(S.gun%2===0)Object.keys(k).forEach(c=>{k[c]=Math.max(0,k[c]-1);if(k[c]<=0)delete k[c];});
 if(S.gun%7!==0)return r;
 Object.keys(k).forEach(c=>{const v=k[c];if(v<35)return;
  if(own(c)){const M=S.mulk[c];
   if(v>=70&&Math.random()<.35){M.huzur=cl(M.huzur-12,0,100);M.garnizon=Math.max(10,Math.round(M.garnizon*.9));k[c]=cl(v-25,0,100);const m=`🔥 ${ekTR(CITIES[c].ad,'de')} korkudan bıkan halk ayaklandı! Huzur −12, garnizondan asker firar etti; mahalle bir süre sessiz kalacak.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}
   else if(Math.random()<.4){M.huzur=cl(M.huzur-4,0,100);const m=`🚪 ${CITIES[c].ad} esnafı kepenk indirdi: "Kendi hükümdarımızdan korkuyoruz." Huzur −4.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}}
  else if(S.sehir===c&&Math.random()<.25&&!S.aktif&&!S.savas&&!S.duello){S.can=Math.max(5,(S.can??100)-15);k[c]=cl(v-10,0,100);const m=`🗡 ${CITIES[c].ad} sokaklarında bir gece yolun kesildi: mahallenin intikamı! Can −15.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}
  else if(!own(c)&&v>=50){const L=S.lordIliski||(S.lordIliski={});L[c]=cl((L[c]||0)-2,0,100);}});
 S.raporlar=(S.raporlar||[]).slice(0,14);}catch(e){}return r;};}catch(e){}
})();

/* ================= ADIM 131: HER SEÇİMİN SONUCU — halkın gönlü, korku, husumet, huzur ================= */
(function(){
if(typeof window==='undefined'||window.__sonuc131)return;window.__sonuc131=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const SV=()=>{if(S.halkSev==null)S.halkSev=50;return S.halkSev;};
const sev=n=>{S.halkSev=cl(SV()+n,0,100);return n;};
const hus=n=>{S.husumet=cl((S.husumet||0)+n,0,100);};
const own=()=>{try{return mulkler();}catch(e){return [];}};
const rap=m=>{try{gunlukYaz(m);}catch(e){}try{S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,70));}catch(e){}};
const kor=n=>{S.korku=cl((S.korku||0)+n,0,100);};
const huz=(c,n)=>{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=cl(S.mulk[c].huzur+n,0,100);};
/* esirler */
try{const _e=esirSec;esirSec=function(k){const r=_e.apply(this,arguments);let ek='';
 if(k==='fidye'){sev(-2);hus(3);ek=' Esirlerin ailesi seni satıcı olarak anıyor (halkın gönlü −2, husumet +3).';}
 else if(k==='isci'){sev(-4);hus(4);ek=' Zorla çalıştırılan esirlerin hikâyesi yayıldı (halkın gönlü −4, husumet +4).';}
 else if(k==='serbest'){sev(6);hus(-5);ek=' Merhametin dillerde (halkın gönlü +6, husumet −5).';}
 else{sev(-10);ek=' Halkın gönlü −10.';}
 return r+ek;};}catch(e){}
/* fetih */
try{const _f=fethet;fethet=function(c){const r=_f.apply(this,arguments);try{kor(10);hus(6);sev(-6);huz(c,-12);}catch(e){}
 return r+' Fetihin bedeli: korku +10, husumet +6, halkın gönlü −6; şehirde huzur düştü (−12).';};}catch(e){}
/* vergi seçimi: anında geri bildirim */
try{if(typeof document!=='undefined'&&typeof window.addEventListener==='function'&&typeof document.createElement==='function'){document.addEventListener('click',function(ev){const b=ev.target&&ev.target.closest?ev.target.closest('[data-a="vergi"]'):null;if(!b||!S.mulk)return;const M=S.mulk[S.sehir];if(!M)return;const o=M.vergi,y=b.dataset.k;
 setTimeout(function(){try{if(!y||y===o)return;const r={dusuk:0,orta:1,yuksek:2};const d=r[y]-r[o];if(d>0){sev(-3*d);toast('Vergi arttı: halkın gönlü −'+3*d);}else if(d<0){sev(3*-d);toast('Vergi indi: halkın gönlü +'+3*-d);}}catch(e){}},0);},true);}}catch(e){}
/* haftalık sonuçlar */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==0)return r;const L=own();if(!L.length)return r;
 const vg=L.reduce((a,c)=>a+({dusuk:-1,orta:0,yuksek:1}[(S.mulk[c]||{}).vergi]||0),0)/L.length;sev(-1.5*vg);
 const hz=L.reduce((a,c)=>a+S.mulk[c].huzur,0)/L.length;if(hz>=70)sev(0.5);if(hz<35)sev(-1);
 const v=SV();
 if(v<=25){L.forEach(c=>huz(c,-2));if(Math.random()<.3)rap('🗣 Halk seni lanetliyor; çarşıda hükümdarın adı küfürle anılıyor. Şehirlerinde huzur −2.');}
 else if(v>=75){L.forEach(c=>huz(c,1));if(Math.random()<.2)rap('🌹 Halk seni seviyor; mahallelerde adına dua ediliyor. Şehirlerinde huzur +1.');}
 if((S.korku||0)>=60&&v<=30&&Math.random()<.06&&!S.aktif&&!S.savas&&!S.duello){S.can=Math.max(5,(S.can??100)-20);kor(-15);rap('🗡 Korku ve nefret bir arada: saraya sızan biri sana suikast girişiminde bulundu! Can −20, korku −15.');}
 }catch(e){}return r;};}catch(e){}
/* karakter ekranı */
try{const _k=karakterHTML;karakterHTML=function(){const h=_k.apply(this,arguments);const v=Math.round(SV());const s=v>=75?'Halk seni seviyor.':v>=45?'Halk tarafsız.':v>=25?'Halk huzursuz.':'Halk sana düşman.';
 const row=`<div class="sk"><span>Halkın gönlü</span><span class="bar"><i style="width:${v}%;background:#6fd18a"></i></span><b>${v}</b></div><p class="note">${s} Vergi, esir kararları, fetih ve arka sokak suçları halkın gönlünü etkiler; düşükse şehirlerinde huzur ve gelir düşer, korkuyla birleşirse suikast riski doğar.</p>`;
 const i=h.indexOf('<div class="sk"><span>Husumet</span>');return i>=0?h.slice(0,i)+row+h.slice(i):h;};}catch(e){}
})();

/* ================= ADIM 132: DİPLOMASİ, İHANET VE RÜŞVETİN SONUÇLARI ================= */
(function(){
if(typeof window==='undefined'||window.__sonuc132)return;window.__sonuc132=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sev=n=>{S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n,0,100);};
const kor=n=>{S.korku=cl((S.korku||0)+n,0,100);};
const ek=(t,chg)=>{if(S.son&&S.son.metin){S.son.metin+=' '+t;S.son.chg=(S.son.chg||[]).concat(chg||[]);}else S.son={metin:t,chg:chg||[]};try{toast(t.slice(0,70));}catch(e){}};
const digerleri=(k,n)=>{Object.keys(S.diplo||{}).forEach(x=>{if(x!==k&&x!=='oyuncu'){const D=S.diplo[x];D.il=cl(D.il+n,-100,100);}});};
const duzenle=(f)=>f;
/* diplomasi */
try{const _kt=krlTik;krlTik=function(a,b){
 const d=b&&b.dataset,t=a==='krl'&&d?d.t:null,L=['ittifakBoz','savas','bar1','bar2','bar3','bar4','evlen','vasalBirak'];
 if(!t||L.indexOf(t)<0||!d.k||!S.diplo)return _kt.apply(this,arguments);
 const X=diplo(d.k),d0=X.d,it0=X.ittifak,v0=X.vasal,ak0=X.akraba,r=_kt.apply(this,arguments);
 try{
  if(t==='ittifakBoz'&&it0&&!X.ittifak){digerleri(d.k,-5);sev(-2);ek('Sözünden döndün: diğer devletler seni güvenilmez buluyor (ilişkiler −5, halkın gönlü −2).',[['Güven −5',false]]);}
  else if(t==='savas'&&d0!=='savas'&&X.d==='savas'){sev(-2);kor(2);if(d0==='ateskes'){digerleri(d.k,-8);sev(-2);ek('Ateşkesi bozdun; ahde vefasız sayıldın (ilişkiler −8, halkın gönlü −4).',[['Güven −8',false]]);}else ek('Savaş vergisi ve oğullar cepheye gidiyor (halkın gönlü −2, korku +2).',[['Gönül −2',false]]);}
  else if(t==='bar3'&&!v0&&X.vasal){kor(6);digerleri(d.k,-4);ek('Bir hükümdarı diz çöktürmen komşuları ürküttü (korku +6, ilişkiler −4).',[['Korku +6',false]]);}
  else if(t==='bar2'&&d0==='savas'&&X.d==='ateskes'){kor(3);}
  else if((t==='bar1'||t==='bar4')&&d0==='savas'&&X.d==='ateskes'){sev(2);ek('Halk barıştan memnun (halkın gönlü +2).',[['Gönül +2',true]]);}
  else if(t==='evlen'&&!ak0&&X.akraba){sev(2);ek('Hanedan evliliği şehirlerde şenlikle karşılandı (halkın gönlü +2).',[['Gönül +2',true]]);}
  else if(t==='vasalBirak'&&v0&&!X.vasal){sev(3);X.il=cl(X.il+10,-100,100);ek('Vasalı serbest bırakman cömertlik sayıldı (halkın gönlü +3).',[['Gönül +3',true]]);}
 }catch(e){if(window.console)console.error('s132',e);}
 return r;};}catch(e){}
/* yasak aşk: yakalanırsa skandal; fısıltılar */
try{const X=window.__as9;if(X&&X.eylem){const _e=X.eylem;X.eylem=function(e,key){const r=_e.apply(this,arguments);try{
  if(S.aw&&S.aw.tip==='yakala'&&S.aw.key===key){const s=((S.ask9||{}).sv||{})[key];if(s&&!s._sk132){s._sk132=S.gun;sev(-8);if(S.lordIliski&&S.lordIliski[s.c]!=null)S.lordIliski[s.c]=cl(S.lordIliski[s.c]-25,0,100);try{gunlukYaz('Yasak aşk ortaya çıktı; saray ve çarşı seni konuşuyor.');}catch(x){}}}
  if(S.aw&&S.aw.tip!=='yakala'){const s=((S.ask9||{}).sv||{})[key];if(s)s._sk132=0;}
 }catch(x){}return r;};}}catch(e){}
/* günlük: gizli ilişkinin fısıltısı, rüşvetin bedeli */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==3)return r;
 const sv=((S.ask9||{}).sv)||{};Object.keys(sv).forEach(k=>{const s=sv[k];if(!s||!(s.buluste>=1)||s.risk<55||Math.random()>.1)return;
  sev(-3);if(S.lordIliski&&S.lordIliski[s.c]!=null)S.lordIliski[s.c]=cl(S.lordIliski[s.c]-6,0,100);s.risk=cl(s.risk+4,0,100);
  const m='🤫 Saray hizmetkârları gece bahçedeki gölgeyi konuşuyor; söylenti dolaşıyor. Halkın gönlü −3, lord ilişkisi −6, yakalanma riski +4.';try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}catch(x){}});
 }catch(e){}return r;};}catch(e){}
/* rüşvet: alışırlar */
try{const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='y85'&&d.k==='rusvet'))return _kt2.apply(this,arguments);
 const r=_kt2.apply(this,arguments);try{const y=S.yeralti||{};const w=S.rus132=(S.rus132||[]).filter(g=>S.gun-g<=14);w.push(S.gun);S.rus132=w;
  if(w.length>=3){y.saygi=Math.max(0,(y.saygi||0)-1);if(Math.random()<.25){y.heat=cl((y.heat||0)+10,0,100);ek('Subaşı rüşvete alıştı; adamının dili gevşedi ve aranma +10.',[['Aranma +10',false]]);}else ek('Subaşı her hafta kapına dayanıyor; saygın zedelendi (−1).',[['Saygı −1',false]]);}}catch(e){}
 return r;};}catch(e){}
})();

/* ================= ADIM 133: OZANLAR, ŞİİR, DESTAN ve TARİHSEL HABERLER ================= */
(function(){
if(typeof window==='undefined'||window.__ozan133)return;window.__ozan133=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const O=()=>{S.oz133=S.oz133||{bil:{},des:[],oku:{},din:{},hab:{}};const o=S.oz133;o.bil=o.bil||{};o.des=o.des||[];o.oku=o.oku||{};o.din=o.din||{};o.hab=o.hab||{};return o;};
const yil=()=>{try{return Math.floor(yilNow());}catch(e){return 1551;}};
const d1550=()=>!S.donem||S.donem==='d1550';
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* Gerçek eserler: sözleri koda gömülmez; ozet kendi cümlelerimizle. Sözleri eklemek için window.OZAN_METIN={id:'...'} */
const ESER=[
 {id:'leyla',ad:'Leyla vü Mecnun',sair:'Fuzûlî',yil:1535,cul:['osm','saf','kir'],tur:'ask',q:3,ozet:'Çölde Leyla’ya duyduğu aşkla aklını yitiren Mecnun’un hasreti; kavuşmayan âşıkların en ünlü hikâyesi.',not:'Fuzûlî Bağdat’ta yaşıyor; şiirleri Anadolu’dan İran’a dillerde.'},
 {id:'su',ad:'Su Kasidesi',sair:'Fuzûlî',yil:1540,cul:['osm','saf'],tur:'lord',q:3,ozet:'Suyun her hâlini bir yüce kişiye övgüye çeviren, ağır ve görkemli bir kaside.',not:'Kaside, bir devlet adamını övmek için yazılan törensel şiir türüdür.'},
 {id:'muhibbi',ad:'Muhibbî Gazelleri',sair:'Sultan Süleyman (Muhibbî)',yil:1520,cul:['osm','kir'],tur:'lord',q:3,ozet:'Padişahın “Muhibbî” mahlasıyla yazdığı gazeller; taht sahibinin gönül ve ayrılık duyguları.',not:'Kanuni, saray şairlerine bizzat kulak verir ve kendisi de divan sahibidir.'},
 {id:'mihri',ad:'Mihrî Hatun’un Gazelleri',sair:'Mihrî Hatun',yil:1500,cul:['osm','kir'],tur:'ask',q:2,ozet:'Amasyalı kadın şairin cesur, kendinden emin aşk gazelleri.',not:'Mihrî Hatun Amasyalıdır; dönemin en tanınmış kadın şairlerindendir.'},
 {id:'cem',ad:'Cem Sultan Divanı',sair:'Cem Sultan',yil:1495,cul:['osm','kir','saf'],tur:'ask',q:2,ozet:'Tahtı kardeşine kaptıran, sürgünde ölen şehzadenin gurbet ve gönül yangını.',not:'Cem Sultan II. Bayezid’in kardeşidir; yıllarca Avrupa’da rehin tutuldu.'},
 {id:'yunus',ad:'Yunus Emre İlahileri',sair:'Yunus Emre',yil:1320,cul:['osm','kir','saf'],tur:'halk',q:1,ozet:'Sevgi, hoşgörü ve gönül birliğini anlatan sade ve derin halk ilahileri.',not:'Yunus’un dizeleri tekkelerde ve köy odalarında yüz yıllardır okunur.'},
 {id:'pir',ad:'Pir Sultan Abdal Nefesleri',sair:'Pir Sultan Abdal',yil:1540,cul:['osm','saf','kir'],tur:'halk',q:2,isyan:1,ozet:'Zulme baş kaldıran, halkın yanında duran ateşli nefesler.',not:'Sivas yöresinde Pir Sultan, Kızılbaş inancının sevilen ozanıdır; devlet bu sesten rahatsızdır.'},
 {id:'dede',ad:'Dede Korkut Hikâyeleri',sair:'Dede Korkut (anonim)',yil:1400,cul:['osm','saf','kir'],tur:'yigit',q:2,ozet:'Oğuz beylerinin yiğitlik, kan davası ve ata sözleriyle örülü destan hikâyeleri.',not:'Dede Korkut anlatıları Oğuz boylarının hafızasıdır.'},
 {id:'battal',ad:'Battalnâme',sair:'Anonim',yil:1300,cul:['osm','kir'],tur:'yigit',q:1,ozet:'Seyyid Battal Gazi’nin Bizans sınırındaki kahramanlıkları.',not:'Gaziler ve akıncılar bu hikâyeyi çadır başlarında dinler.'},
 {id:'hafiz',ad:'Hâfız Divanı',sair:'Hâfız-ı Şîrâzî',yil:1390,cul:['saf','osm','kir'],tur:'ask',q:3,ozet:'Şiraz bahçelerinde şarap, güzel ve gönül üzerine ince gazeller.',not:'Hâfız’ın şiirleri İran’da fal gibi açılıp okunur.'},
 {id:'sehname',ad:'Şehnâme',sair:'Firdevsî',yil:1010,cul:['saf','osm'],tur:'yigit',q:3,ozet:'Rüstem’in ve eski İran şahlarının destansı tarihi.',not:'Firdevsî’nin Şehnâme’si Safevi ve Osmanlı sarayında okunur.'},
 {id:'hatayi',ad:'Hatâyî Şiirleri',sair:'Şah İsmail (Hatâyî)',yil:1510,cul:['saf'],tur:'halk',q:2,isyan:1,ozet:'Safevi kurucusunun Türkçe şiirleri; Kızılbaş gazilerin sesi.',not:'Şah İsmail 1524’te öldü; oğlu Şah Tahmasp tahtta.'},
 {id:'nevai',ad:'Hamse',sair:'Ali Şîr Nevâî',yil:1485,cul:['kir','osm','saf'],tur:'lord',q:2,ozet:'Çağatay Türkçesiyle yazılan beş mesnevi; Türk dilinin ağırlığını anlatır.',not:'Nevâî Herat’ta 1501’de öldü; Türkçeyi Farsça kadar ince olarak savundu.'},
 {id:'canzo',ad:'Canzoniere',sair:'Francesco Petrarca',yil:1374,cul:['ita','ven','fra','alm','leh'],tur:'ask',q:3,ozet:'Laura’ya duyulan karşılıksız aşkı işleyen soneler.',not:'Soneler İtalya’da tüm şairlerin örneğidir; matbaayla her yere yayılıyor.'},
 {id:'orlando',ad:'Çılgın Orlando',sair:'Ludovico Ariosto',yil:1516,cul:['ita','ven','fra','alm','leh'],tur:'yigit',q:3,ozet:'Şövalye Orlando’nun aşk yüzünden aklını yitirmesi ve Şarlman’ın savaşları.',not:'Ariosto 1533’te öldü; Orlando Furioso soylu salonlarında okunur.'},
 {id:'dante',ad:'İlahi Komedya',sair:'Dante Alighieri',yil:1320,cul:['ita','ven','fra','alm','leh'],tur:'halk',q:2,ozet:'Cehennem, Araf ve Cennet’te bir ruhun yolculuğu.',not:'Dante’nin eseri İtalyanca yazıldığı için halk da okur.'},
 {id:'bembo',ad:'Rime',sair:'Pietro Bembo',yil:1530,cul:['ita','ven'],tur:'lord',q:2,ozet:'Dilin inceliğini ve aşkın zarafetini öven soylu soneler.',not:'Bembo Venedik’in ünlü edibidir; kardinal oldu.'},
 {id:'roland',ad:'Roland Destanı',sair:'Anonim',yil:1100,cul:['fra'],tur:'yigit',q:2,ozet:'Roncevaux geçidinde Roland’ın ihanete uğrayıp ölümüne direnişi.',not:'Şövalyelik hikâyelerinin en eskisi sayılır.'},
 {id:'ronsard',ad:'Odalar',sair:'Pierre de Ronsard',yil:1550,cul:['fra'],tur:'lord',q:3,ozet:'Antik yöntemle yazılmış, soylulara ve aşka seslenen yeni Fransız ode’leri.',not:'Ronsard ve Pléiade 1549’dan beri Fransız şiirini yeniliyor.'},
 {id:'villon',ad:'Büyük Ahit',sair:'François Villon',yil:1461,cul:['fra'],tur:'ask',q:2,ozet:'Hırsız şairin ölüm, yoksulluk ve kaybedilmiş aşk üzerine alaylı vasiyeti.',not:'Villon sokak şairi ve haydut diye anılır.'},
 {id:'nibe',ad:'Nibelungenlied',sair:'Anonim',yil:1200,cul:['alm'],tur:'yigit',q:2,ozet:'Siegfried’in ölümü ve Kriemhild’in öç yemini.',not:'Alman soyluları bu destanı kış gecelerinde dinler.'},
 {id:'hans',ad:'Meisterlieder',sair:'Hans Sachs',yil:1520,cul:['alm'],tur:'halk',q:2,ozet:'Nürnberg esnafının gündelik hayatını ve aksak yönlerini anlatan şarkılar.',not:'Hans Sachs Nürnberg’de ayakkabıcı ve Meistersinger’dir.'},
 {id:'walther',ad:'Minnesang Şarkıları',sair:'Walther von der Vogelweide',yil:1200,cul:['alm'],tur:'ask',q:2,ozet:'Saray aşkının ve şövalyelerin incelikli şarkıları.',not:'Walther orta çağın en ünlü Alman ozanıdır.'},
 {id:'ilya',ad:'İlya Muromets Bilinası',sair:'Anonim (bilina)',yil:1200,cul:['mos'],tur:'yigit',q:2,ozet:'Otuz yıl yatalak kalan İlya’nın Kiev knezini kurtaran kahramanlığı.',not:'Bilinalar Rus köylerinde ve sarayda gezgin ozanlarca söylenir.'},
 {id:'dobrynya',ad:'Dobrinya Nikitiç Bilinası',sair:'Anonim (bilina)',yil:1200,cul:['mos'],tur:'yigit',q:2,ozet:'Yılan Gorınıç’ı yenen bogatırın hikâyesi.',not:'Moskova’da bilina söyleyenler halkın sevgilisidir.'},
 {id:'zadon',ad:'Zadonşçina',sair:'Anonim',yil:1390,cul:['mos'],tur:'lord',q:2,ozet:'1380 Kulikovo zaferini ve Dimitri Donskoy’u öven savaş şiiri.',not:'Moskova knezleri Tatar boyunduruğunu kıran zaferleri severek anar.'},
 {id:'bogu',ad:'Bogurodzica',sair:'Anonim',yil:1250,cul:['leh'],tur:'lord',q:2,ozet:'Meryem’e yakarış; Polonya şövalyelerinin savaştan önce söylediği ilahi.',not:'Bogurodzica Grunwald’da bile söylenmiş sayılır.'},
 {id:'rej',ad:'Mezmurlar Kitabı (Rej)',sair:'Mikołaj Rej',yil:1546,cul:['leh'],tur:'halk',q:1,ozet:'Mezmurları Lehçeye çeviren, halkın dilinde yazan ilk büyük şair.',not:'Rej Lehçe edebiyatın babası sayılır.'}
];
const BAKI={id:'baki',ad:'Baki’nin Gazelleri',sair:'Bâkî',yil:1555,cul:['osm'],tur:'ask',q:3,ozet:'Genç şairin ince, ahenkli, İstanbul zarafetli gazelleri.',not:'Bâkî 1526 doğumludur; sarayda adı yükseliyor.'};
ESER.push(BAKI);
const ADLAR={osm:['Kul Yadigâr','Dede Sefil','Âşık Derviş'],saf:['Âşık Gülbaz','Dede Hüsrev','Saz Kerem'],kir:['Dede Yadigâr','Tuğrul Âşık','Saz Nogay'],ita:['Maestro Lorenzo','Messer Tommaso','Cantore Piero'],ven:['Maestro Zuan','Messer Bortolo','Cantastorie Nane'],fra:['Jongleur Gautier','Ménestrel Aimery','Trouvère Colin'],alm:['Spielmann Konrad','Meister Jörg','Sänger Hans'],mos:['Skomorokh Danila','Gusliar Fyodor','Kalika Mitya'],leh:['Śpiewak Mikołaj','Lutnik Jan','Bard Stach']};
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const ozanSehirler=()=>Object.keys(CITIES).filter((c,i)=>i%5===1||i%5===3);
const ozVar=c=>ozanSehirler().indexOf(c);
function bards(c){const idx=ozVar(c);if(idx<0)return [];const k=kul(c),Y=yil(),pool=ESER.filter(e=>e.cul.indexOf(k)>=0&&(!d1550()||e.yil<=Y));
 const sira=['lord','ask','yigit'],kul3=[],nm=ADLAR[k]||ADLAR.osm;
 for(let i=0;i<3;i++){let p=pool.filter(e=>e.tur===sira[i]&&kul3.indexOf(e)<0);if(!p.length)p=pool.filter(e=>kul3.indexOf(e)<0);if(!p.length)break;const e=p[(idx+i)%p.length];kul3.push(e);}
 return kul3.map((e,i)=>({ad:nm[i%nm.length],e,fiyat:[0,140,220,320][e.q]||200}));}
const TURAD={lord:'saray övgüsü',ask:'aşk şiiri',yigit:'yiğitlik destanı',halk:'halk türküsü'};
const kisaMetin=e=>{const t=window.OZAN_METIN&&window.OZAN_METIN[e.id];return t?String(t):'';};
const esc2=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
/* tarihsel haberler */
const TARIH=[
 [1552,1566,'Moskova Çarı IV. İvan, Kazan Hanlığı’nı aldı (1552); Volga artık Rus suyu.'],
 [1556,1566,'Astrahan Hanlığı da Rus eline geçti (1556); Hazar yolu Moskova’ya açıldı.'],
 [1547,1566,'Moskova Büyük Prensi İvan “Çar” unvanını aldı (1547).'],
 [1555,1566,'Augsburg Dini Barışı (1555): Alman prensleri kendi mezheplerini seçecek.'],
 [1545,1563,'Trento Konsili toplanıyor; Katolik kilisesi Luther’e cevabını arıyor.'],
 [1558,1566,'İngiltere’de I. Elizabeth tahta çıktı (1558).'],
 [1556,1566,'V. Karl tahttan çekildi (1556); imparatorluğu kardeşi Ferdinand ile oğlu Felipe arasında bölündü.'],
 [1543,1566,'Kopernik, Dünya’nın Güneş’in çevresinde döndüğünü yazan kitabını bastırdı (1543); çoğu kişi buna gülüyor.'],
 [1543,1566,'Vesalius, insan vücudunu kesip çizdiği kitabını yayımladı (1543); hekimler Galenos’u yeniden tartışıyor.'],
 [1541,1566,'Budin 1541’de Osmanlı’ya katıldı; Orta Macaristan artık Osmanlı eyaleti.'],
 [1552,1566,'Eğri Kalesi 1552’de Osmanlı kuşatmasına dayandı; Macar kaptan Dobó İstvan şehri kurtardı.'],
 [1560,1566,'Cerbe Deniz Savaşı (1560): Osmanlı donanması Haçlı donanmasını Tunus açıklarında bozdu.'],
 [1565,1566,'Malta kuşatması (1565) başarısız oldu; Turgut Reis orada şehit düştü.'],
 [1548,1566,'Kanuni 1548–49’da İran seferine çıktı; Tebriz ve Van alındı ama Şah Tahmasb kaçarak savaştan kaçındı.'],
 [1559,1566,'Konya Ovası’nda Şehzade Selim, kardeşi Bayezid’in ordusunu bozdu (1559); Bayezid İran’a sığındı.'],
 [1553,1566,'Piri Reis, Hürmüz’ü alamayınca 1553’te idam edildi; haritası ise Topkapı’da duruyor.'],
 [1565,1566,'Sokollu Mehmed Paşa 1565’te sadrazam oldu; devletin işleri onun elinde.'],
 [1556,1566,'Hint’te Ekber, Babür tahtına çocuk yaşta oturdu (1556); Delhi’de yeni bir devir açılıyor.'],
 [1556,1566,'Fuzulî 1556’da Kerbela’da öldü; “Leyla ile Mecnun”u hâlâ meclislerde okunur.'],
 [1557,1566,'Hayalî Bey’in ölümüyle (1557) divan şiirinin bir devri kapandı; Bâkî’nin adı yükseliyor.'],
 [1541,1564,'Michelangelo Sistina Şapeli’nde “Son Yargı”yı tamamladı (1541); Roma’da bunu konuşmayan yok.'],
 [1519,1566,'Magellan’ın filosundan sağ kalan tek gemi dünyayı dolaşıp döndü (1522).'],
 [1521,1566,'Cortés, Aztek başkenti Tenochtitlan’ı aldı (1521); Yeni Dünya’nın altını İspanya’ya akıyor.'],
 [1532,1566,'Pizarro, İnka hükümdarını esir etti (1532); Peru gümüşü Avrupa’ya akıyor.'],
 [1500,1700,'Fugger ailesi Augsburg’dan imparatorlara ve papalara borç verir; krallar onlara borçludur.'],
 [1500,1700,'Timar düzeninde sipahi, kendisine verilen köylerin gelirinden atını besler; sefer çağrısında cebelüsü ile gelir.'],
 [1500,1700,'Yeniçeriler padişahın kapıkulu piyadesidir; devşirme çocuklarından yetişirler.'],
 [1500,1700,'Muhtesip çarşıyı denetler; narh defterini aşan esnaf kırbaçlanır ya da dükkânı kapatılır.'],
 [1500,1700,'Osmanlı’da gayrimüslimler kendi cemaat kurallarına göre yaşar; ağır vergi cizyeyle ödenir.'],
 [1500,1700,'Ahilik geleneği: çırak, kalfa, usta basamaklarını geçmeden dükkân açılmaz.'],
 [1500,1700,'Venedik düka altını Akdeniz’de her pazarda geçer; Osmanlı’da ise sultani altınlar kesilir.'],
 [1500,1700,'Hanlar yol boyunca bir günlük yürüyüş mesafesine kurulur; vakıflar yolcuya yemek verir.'],
 [1500,1700,'Hicri takvim yılı daha kısadır; 1550 yılı Hicri 957 yılına denk gelir.'],
 [1500,1700,'İstanbul’da matbaa yoktur; kitaplar hattatların elinde, sahaflarda el yazması satılır.'],
 [1540,1566,'Şah Tahmasb İran’da hüküm sürüyor; Osmanlı’yla barış da savaş da onun elinde.'],
 [1541,1566,'Transilvanya, Osmanlı’ya haraç verip kendi prensiyle yönetiliyor.'],
 [1547,1566,'Lehistan’da II. Zigmunt August tahtta (1548’den beri); kral ile soylular sürekli çekişiyor.'],
 [1555,1566,'Nostradamus “Kehanetler”ini yayımladı (1555); Fransa’da herkes bilmece çözmeye çalışıyor.'],
 [1559,1566,'Cateau-Cambrésis Barışı (1559): Fransa ile İspanya yıllarca süren İtalya savaşını bitirdi.'],
 [1500,1700,'Cenovalı Andrea Doria, Akdeniz’de İspanya donanmasını yönetir; Barbaros’un en büyük rakibidir.'],
 [1520,1566,'Kanuni Sultan Süleyman tahtta; Avrupa’da ona “Muhteşem” derler, bizde “Kanuni”.'],
 [1550,1557,'Mimar Sinan, Süleymaniye’nin temelini attı; cami 1557’ye kadar yükselecek.'],
 [1548,1566,'Şehzade Camii bitti; Sinan’ın “çıraklık” eseri diyorlar.'],
 [1550,1558,'Hürrem Sultan sarayda sözü geçen biri; padişahın en yakınlarından.'],
 [1553,1566,'Şehzade Mustafa, babasının emriyle Ereğli’de boğduruldu; ordu ve halk yas tuttu.'],
 [1555,1566,'Amasya Antlaşması imzalandı: Osmanlı ile Safevi arasında barış.'],
 [1546,1566,'Barbaros Hayreddin Paşa 1546’da öldü; Preveze’nin kahramanı Akdeniz’in efsanesi.'],
 [1551,1566,'Turgut Reis, Trablusgarp’ı Malta Şövalyeleri’nden aldı (1551).'],
 [1552,1566,'Moskova, Kazan Hanlığı’nı aldı; Volga yolu artık IV. İvan’ın.'],
 [1556,1566,'Astrahan da Moskova’ya geçti; Hazar yolu kapandı.'],
 [1547,1566,'IV. İvan, 1547’de “Çar” unvanıyla taç giydi.'],
 [1555,1566,'Augsburg Barışı: Alman prensleri hangi mezhebi seçerse ülkesi onu izleyecek.'],
 [1556,1566,'İmparator V. Karl tahtı bıraktı; Habsburg miras ikiye bölündü.'],
 [1554,1566,'İstanbul’da ilk kahvehaneler açıldı; Tahtakale’de tüccarlar kahve içip sohbet ediyor.'],
 [1543,1566,'Kopernik’in “Dünya güneşin etrafında” kitabı yayımlandı; Vesalius insan anatomisini çizdi.'],
 [1541,1566,'Budin’de Osmanlı eyaleti kuruldu; Macaristan’ın ortası artık bizim.'],
 [1540,1566,'Cizvit tarikatı onaylandı; Roma, Reform’a karşı yeni bir ordu yetiştiriyor.'],
 [1547,1558,'İngiltere’de VIII. Henry öldü; küçük Edward kral oldu, sonra Mary, 1558’de Elizabeth.'],
 [1545,1563,'Trento Konsili toplanıyor; Katolik Kilise Luther’e cevap veriyor.'],
 [1551,1577,'Kırım’da Devlet Giray Han tahtta; Moskova’ya akınlar sürer.'],
 [1555,1566,'Hümayun, Delhi’yi yeniden aldı; Hindistan’da Babür hanedanı toparlanıyor.'],
 [1553,1566,'Piri Reis, Hint Okyanusu seferi sonrası idam edildi; dünya haritası hâlâ Topkapı’da.'],
 [1546,1566,'Martin Luther 1546’da öldü; Cenevre’de Calvin ayrı bir mezhep kuruyor.'],
 [1530,1566,'Malta Şövalyeleri Malta’yı Karl’dan aldı; Akdeniz’de Osmanlı’nın baş belası.'],
 [1556,1566,'Bağdat’tan haber: Fuzûlî veba yüzünden vefat etti.'],
 [1544,1566,'Rüstem Paşa sadrazamlık yapıyor; servetini herkes konuşur.'],
 [1493,1566,'Yahudi matbaacılar 1493’ten beri İstanbul’da basıyor; Müslüman matbaa yok.'],
 [1526,1566,'Mohaç 1526’da Macar kralı öldü; o günden beri Orta Avrupa bambaşka.'],
 [1538,1566,'Preveze 1538’de Haçlı donanması dağıldı; Akdeniz Osmanlı’nın gölü.']
];
const FR=['Hancı fısıldıyor: ','Bir derviş anlattı: ','Kervancılar konuşuyor: ','Yaşlı bir tüccar dedi ki: ','Meyhanede bir yeniçeri söylüyordu: '];
function tarihNot(kayit){if(!d1550())return null;const o=O(),Y=yil(),a=TARIH.map((t,i)=>[i,t]).filter(([i,t])=>t[0]<=Y&&Y<=t[1]);if(!a.length)return null;
 let n=a.filter(([i])=>!o.hab[i]);if(!n.length){o.hab={};n=a;}const [i,t]=rnd(n);if(kayit)o.hab[i]=1;return rnd(FR)+t[2];}
/* sohbetteki dedikoduya tarih serpiştir */
try{const _d=dedikoduUret;dedikoduUret=function(){if(d1550()&&Math.random()<.3){const t=tarihNot(true);if(t)return t;}return _d.apply(this,arguments);};}catch(e){}
/* destan */
function derle(tur){const y=S.yeralti||{},n={fetih:(typeof mulkler==='function'?mulkler().length:0),haydut:((S.say||{}).haydut||0),yol:((S.say||{}).yol||0),sokak:y.saygi||0};
 const ad=S.ad||'Yiğit';
 if(tur==='fetih'){const L=(typeof mulkler==='function'?mulkler():[]).slice(0,3).map(c=>CITIES[c].ad).join(', ');return {ad:'Fetih Destanı',n:n.fetih,metin:`${ad}, ${n.fetih} şehrin kapısını açtı;\n${L} divan durdu önünde.\nKılıç söyledi, kale sustu,\nadı hanlarda destan oldu.`};}
 if(tur==='haydut')return {ad:'Yol Bekçisi Destanı',n:n.haydut,metin:`${n.haydut} çete dağıldı ${ad}’ın gölgesinde;\nkervan sarraf gibi rahat geçti yoldan.\nEşkıya adını duyunca eğdi başını,\nyollar emin, hancılar dua eder.`};
 if(tur==='yol')return {ad:'Yollar Türküsü',n:n.yol,metin:`${ad} ${n.yol} yol yürüdü, toz yedi, taş aştı;\nkâh karda, kâh ovada konakladı.\nHer han bir hikâye, her kapı bir selam;\nyolcu dediler, ama yürek dediler adına.`};
 return {ad:'Gölge Sokaklar Fısıltısı',n:n.sokak,metin:`Çarşının arkasında ${ad}’ın adı alçak sesle anılır;\nkim bilir kaç kapı açtı, kaç kilidi çözdü.\nSubaşı görmez, ama herkes bilir:\ngece sokağın efendisi odur.`};}
function mevcutTurler(){const o=O(),r=[],y=S.yeralti||{},say=S.say||{};const ml=(typeof mulkler==='function'?mulkler().length:0);
 if(ml>0)r.push('fetih');if((say.haydut||0)>0)r.push('haydut');if((say.yol||0)>=3)r.push('yol');if((y.saygi||0)>=10)r.push('sokak');return r;}
const DES_NOT={fetih:'Lord +, korku +2, nam +4',haydut:'Halkın gönlü +2, lord +',yol:'Halkın gönlü +1',sokak:'Korku +4, halkın gönlü −1'};
/* arayüz */
function bolum(){const c=S.sehir,o=O(),B=bards(c);if(!B.length)return '';const dis=S.aktif?'disabled':'',bil=Object.keys(o.bil);
 let h=`<div class="sec"><h4>🎶 Ozanlar</h4><p class="note">Handa üç gezgin ozan saz çalıyor. Para karşılığı şiir öğretirler; öğrendiğini lorda, hanımlara ya da halka okuyabilirsin.${d1550()?'':''}</p><div class="chips">`;
 B.forEach((b,i)=>{const var_=!!o.bil[b.e.id];h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="ogren" data-id="${b.e.id}" ${var_||S.para<b.fiyat||dis?'disabled':''}>🪕 ${esc2(b.ad)}: ${esc2(b.e.ad)}<small>${esc2(b.e.sair)} · ${TURAD[b.e.tur]} · ${var_?'öğrendin':b.fiyat+' akçe'}</small></button>`;});
 h+='</div>';
 if(o.goster)h+=`<div class="tx"><p><b>${esc2(o.goster.baslik)}</b></p><p class="muted"><i>${esc2(o.goster.metin).replace(/\n/g,'<br>')}</i></p>${o.goster.not?`<p class="note">📖 ${esc2(o.goster.not)}</p>`:''}</div><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="kapat">✖ Kapat</button></div>`;
 if(bil.length){h+='<h5>🎤 Okuyacağın şiirler</h5>';bil.forEach(id=>{const e=ESER.find(x=>x.id===id);if(!e)return;h+=`<div class="chips"><div class="chip" style="cursor:default;opacity:.92">${esc2(e.ad)}<small>${esc2(e.sair)}</small></div><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="lord" ${dis}>👑 Lorda oku</button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="kiz" ${dis}>💞 Hanımlara oku</button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="halk" ${dis}>🍻 Handa oku</button></div>`;});}
 const T=mevcutTurler();
 h+='<h5>✍ Ozana destan yazdır</h5><p class="note">Yaptıklarını ozana anlat; 250 akçeye destan yazar. Başka şehirlerin ozanları da zamanla söylemeye başlar.</p><div class="chips">';
 const adlar={fetih:'🏰 Fetihlerim',haydut:'🗡 Yolları temizledim',yol:'🧭 Yolculuklarım',sokak:'🕳 Gölge sokaklar'};
 T.forEach(t=>{const d=derle(t),son=o.des.find(x=>x.tur===t);const yeni=!son||d.n>son.n;h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="yaz" data-tur="${t}" ${(!yeni||S.para<250||dis)?'disabled':''}>${adlar[t]}<small>${son&&!yeni?'Yeni bir şey yapmadın':'250 akçe · '+DES_NOT[t]}</small></button>`;});
 if(!T.length)h+='<p class="note">Henüz destanlık bir şey yapmadın.</p>';h+='</div>';
 if(o.des.length){h+='<h5>📜 Destanların</h5>';o.des.forEach(d=>{const yay=(d.sehirler||[]).length;h+=`<div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="d:${d.tur}" data-h="lord" ${dis}>👑 ${esc2(d.ad)}<small>${yay} şehirde söyleniyor · lorda oku</small></button><button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="d:${d.tur}" data-h="halk" ${dis}>🍻 Handa oku</button></div>`;});}
 const dinle=o.des.filter(d=>(d.sehirler||[]).indexOf(c)>=0&&d.yazan!==c);
 if(dinle.length){h+='<h5>🎵 Ozan senin destanını söylüyor</h5><div class="chips">';dinle.forEach(d=>{h+=`<button class="chip" data-a="krl" data-t="oz133" data-k="dinle" data-tur="${d.tur}" ${S.para<25||dis?'disabled':''}>👂 ${esc2(d.ad)}<small>25 akçe · ozanın söylediğini dinle</small></button>`;});h+='</div>';}
 h+='<div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="haber" '+(S.para<10||dis?'disabled':'')+'>📰 Hancıdan haber al<small>10 akçe · dönemin gelişmeleri</small></button></div></div>';
 return h;}
window.__eser133=ESER;window.__oz133o=O;
function haberBolum(){return '';}
try{const _h=hanHTML;hanHTML=function(){let h=_h.apply(this,arguments);try{if(typeof S!=='undefined'&&S.ekran==='oyun'){let b=bolum();if(!ozVar(S.sehir)<0||true){if(b)h+=b;else h+=`<div class="sec"><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="haber" ${S.para<10||S.aktif?'disabled':''}>📰 Hancıdan haber al<small>10 akçe · dönemin gelişmeleri</small></button></div></div>`;}}}catch(e){if(window.console)console.error('oz133',e);}return h;};}catch(e){}
/* eylemler */
function etkiOku(e,h,c,id){const o=O();const t=e.tur;let lord=0,kiz=0,sv=0,ko=0;
 if(h==='lord'){lord=t==='lord'?10:t==='yigit'?6:t==='ask'?3:1;if(e.isyan)lord=-4;}
 else if(h==='kiz'){kiz=t==='ask'?9:t==='yigit'?4:3;}
 else{sv=t==='halk'?4:t==='yigit'?2:1;if(e.isyan)sv=5;}
 return {lord,kiz,sv};}
const L=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+n,0,100);};
const SV=n=>{S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n,0,100);};
function oku(id,h){const c=S.sehir,o=O();let e;
 if(id.indexOf('d:')===0){const d=o.des.find(x=>x.tur===id.slice(2));if(!d)return null;e={id:id,ad:d.ad,tur:'destan',metin:d.metin,des:d};}
 else{e=ESER.find(x=>x.id===id);if(!e||!o.bil[id])return null;}
 const key=id+'|'+h+'|'+c;if(o.oku[key]!=null&&S.gun-o.oku[key]<6)return '⏳ Bu şiiri burada az önce okudun; dinleyenler hâlâ onu konuşuyor. '+(6-(S.gun-o.oku[key]))+' gün bekle.';
 if(e.des){const d=e.des;let chg=[],m='';
  if(d.tur==='fetih'){if(h==='lord'){L(c,8);chg.push(['Lord +8',true]);}S.korku=cl((S.korku||0)+2,0,100);chg.push(['Korku +2',false]);if(!d['n'+c]){d['n'+c]=1;itibarEkle(4);chg.push(['Nam +4',true]);}}
  else if(d.tur==='haydut'){SV(2);chg.push(['Halkın gönlü +2',true]);if(h==='lord'){L(c,5);chg.push(['Lord +5',true]);}}
  else if(d.tur==='yol'){SV(1);chg.push(['Halkın gönlü +1',true]);}
  else{S.korku=cl((S.korku||0)+4,0,100);SV(-1);chg.push(['Korku +4',false]);chg.push(['Halkın gönlü −1',false]);}
  o.oku[key]=S.gun;o.goster={baslik:d.ad,metin:d.metin};S.son={metin:`🎤 ${d.ad} destanını ${h==='lord'?'lordun huzurunda':'handa'} okudun; salon sustu.`,chg};return undefined;}
 const ef=etkiOku(e,h,c,id);let chg=[],m='';
 if(h==='lord'){if(!(S.lordIliski&&c in S.lordIliski)&&!(CITY_EK[c]&&CITY_EK[c].lord))return null;L(c,ef.lord);chg.push(['Lord '+(ef.lord>=0?'+':'')+ef.lord,ef.lord>=0]);m=ef.lord<0?`${CITY_EK[c].lord} “isyan şiiri” diye kaşlarını çattı; dizelerden hoşlanmadı.`:`${CITY_EK[c].lord} ${e.ad} dizelerini sessizce dinledi ve başıyla onayladı.`;}
 else if(h==='kiz'){const r=window.__sir135&&window.__sir135.siir(c,ef.kiz);if(!r){return 'Burada seni tanıyan, şiirini dinleyecek bir hanım yok. Önce lordun sofrasında hanımefendiyle tanış.';}chg.push(['Gönül +'+r.n,true]);m=`${r.ad} ${e.ad} dizelerini dinlerken gözünü kaçırdı; yanakları kızardı.`;}
 else{SV(ef.sv);chg.push(['Halkın gönlü +'+ef.sv,true]);m=`Hanın herkesi ${e.ad} dizelerini dinledi; kimi gözünü sildi, kimi masaya vurdu.`;}
 try{kazan('hitabet',3);}catch(x){}o.oku[key]=S.gun;
 o.goster={baslik:e.ad+' — '+e.sair,metin:kisaMetin(e)||('Ozanın okuduğu eser: '+e.ozet),not:e.not};
 S.son={metin:'🎤 '+m,chg};return undefined;}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='oz133'))return _kt.apply(this,arguments);
 const o=O();let m=null;
 try{
  if(d.k==='kapat'){o.goster=null;render();return true;}
  if(d.k==='ogren'){const B=bards(S.sehir).find(x=>x.e.id===d.id);if(!B||o.bil[d.id]||S.para<B.fiyat)return true;S.para-=B.fiyat;o.bil[d.id]=1;try{kazan('hitabet',5);}catch(x){}
   o.goster={baslik:B.e.ad+' — '+B.e.sair,metin:kisaMetin(B.e)||('Ozan sazını akort etti ve anlattı: '+B.e.ozet),not:B.e.not};m=`🪕 ${B.ad} sana ${B.e.ad} eserinin ezgisini ve sözlerini öğretti (${B.fiyat} akçe).`;S.son={metin:m,chg:[['Şiir öğrendin',true]]};}
  else if(d.k==='oku'){const r=oku(d.id,d.h);if(typeof r==='string')m=r,S.son={metin:r,chg:[]};}
  else if(d.k==='yaz'){const T=mevcutTurler();if(T.indexOf(d.tur)<0||S.para<250)return true;const dd=derle(d.tur),son=o.des.find(x=>x.tur===d.tur);if(son&&dd.n<=son.n)return true;S.para-=250;
   const yeni={tur:d.tur,ad:dd.ad,n:dd.n,metin:dd.metin,gun:S.gun,yazan:S.sehir,sehirler:[S.sehir]};if(son)Object.assign(son,yeni);else o.des.push(yeni);
   o.goster={baslik:dd.ad,metin:dd.metin};S.son={metin:`✍ Ozan ${dd.ad} adlı destanı yazdı; ilk kez bu handa söylendi (250 akçe).`,chg:[['Destan yazıldı',true]]};}
  else if(d.k==='dinle'){const dd=o.des.find(x=>x.tur===d.tur);if(!dd||S.para<25)return true;S.para-=25;const key=d.tur+'|'+S.sehir;o.goster={baslik:dd.ad+' (ozanın söylediği)',metin:dd.metin};let chg=[];
   if(!o.din[key]){o.din[key]=1;itibarEkle(2);chg.push(['Nam +2',true]);}SV(1);chg.push(['Halkın gönlü +1',true]);S.son={metin:`👂 Bu hanın ozanı senin destanını söylüyor; adın buraya kadar ulaşmış.`,chg};}
  else if(d.k==='haber'){if(S.para<10)return true;const t=tarihNot(true);S.para-=10;S.son={metin:t||'Hancı omuz silkti: “Bu aralar önemli bir haber yok.”',chg:[]};}
 }catch(e){if(window.console)console.error('oz133',e);}
 kaydet();render();return true;};
/* haftalık yayılma */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==5)return r;const o=O(),oz=ozanSehirler();o.des.forEach(d=>{if((d.sehirler||[]).length>=oz.length)return;if(Math.random()<.3){const k=oz.filter(c=>(d.sehirler||[]).indexOf(c)<0);if(k.length){d.sehirler.push(rnd(k));const m=`🎶 ${d.ad} destanı yeni bir şehre ulaştı; ozanlar adını söylüyor.`;gunlukYaz(m);}}});}catch(e){}return r;};}catch(e){}
})();

/* ================= ADIM 134: MİNİ OYUN SONUÇ EKRANI + SOKAK OKULU (5 KADEME) ================= */
(function(){
if(typeof window==='undefined'||window.__sokak134)return;window.__sokak134=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const Y=()=>{S.yeralti=S.yeralti||{};return S.yeralti;};
const KAD=[{ad:'Çırak',f:250,sg:0},{ad:'Kalfa',f:600,sg:5},{ad:'Usta',f:1300,sg:12},{ad:'Üstat',f:2600,sg:25},{ad:'Gölge Efendisi',f:5000,sg:45}];
const kad=()=>Y().kad134||0;
const NOT=['Dar sokakları öğrenirsin.','Yan bakışlardan korunursun.','Rüşvet zincirleri tanırsın.','Subaşıların nöbet saatlerini bilirsin.','Sokağın bütün kapıları sana açılır.'];
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const guvenli=typeof document!=='undefined'&&typeof document.createElement==='function';
/* --- kademe ayarı: iş sonrası düzeltme (aranma ↓, kazanç ↑, kayıp iadesi) --- */
function duzelt(a0){const t=kad();if(!t)return [];const y=Y(),chg=[];
 const dp=S.para-a0.para,dh=(y.heat||0)-a0.heat;
 if(dh>0){const az=Math.round(dh*0.08*t);if(az>0){y.heat=cl(y.heat-az,0,100);chg.push(['Aranma −'+az+' (okul)',true]);}}
 if(dp>0){const ek=Math.round(dp*0.04*t);if(ek>0){S.para+=ek;chg.push(['+'+fm(ek)+' akçe (okul)',true]);}}
 else if(dp<0){const iade=Math.round(-dp*0.06*t);if(iade>0){S.para+=iade;chg.push(['İade +'+fm(iade),true]);}}
 return chg;}
const an=()=>({para:S.para,can:S.can??100,it:S.itibar,ko:S.korku||0,heat:Y().heat||0,sg:Y().saygi||0});
let bekle=null;
/* --- eylem yakalama --- */
try{const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='kad134'){if(d.k==='yuksel'){const y=Y(),t=y.kad134||0,K=KAD[t];if(!K||S.para<K.f||(y.saygi||0)<K.sg||S.aktif)return true;S.para-=K.f;y.kad134=t+1;
   const m=t+1>=5?'🏆 Sokak okulunu bitirdin: artık “Gölge Efendisi”sin! Aranma çok daha az artıyor, işlerden kazancın artıyor, kayıpların kısmen iade ediliyor.':`📚 ${K.ad} kademesini tamamladın (${t+1}/5). ${NOT[t]} İşler biraz kolaylaştı.`;
   S.son={metin:m,chg:[['Kademe '+(t+1)+'/5',true]]};try{toast(m.slice(0,70));}catch(e){}}
  kaydet();render();return true;}
 if(a==='mg112'){bekle=an();S.mgSon134=null;}
 else if(a==='krl'&&d&&d.t==='y85'&&['cep','ksat','kbSat','soygun'].indexOf(d.k)>=0){const a0=an(),r=_kt.apply(this,arguments);try{const c=duzelt(a0);if(c.length&&S.son){S.son.chg=(S.son.chg||[]).concat(c);}}catch(e){}return r;}
 return _kt.apply(this,arguments);};}catch(e){}
/* --- sonuç ekranı --- */
function sonucEkran(a0,son){if(!guvenli)return;const c=duzelt(a0);const m=String(son.metin||'');
 const kayip=/ters gitti|yakalandı|yakalan/.test(m)&&!/\+\d/.test(m.split('.')[0]||'');const bas=!/ters gitti|elin yakalandı/.test(m);
 const f=(l,n,iyi)=>n?`<div class="s134r ${((n>0)===iyi)?'up':'dn'}"><span>${l}</span><b>${n>0?'+':''}${fm(Math.round(n))}</b></div>`:'';
 const a1=an(),rows=f('Akçe',a1.para-a0.para,true)+f('Can',a1.can-a0.can,true)+f('Nam',a1.it-a0.it,true)+f('Aranma',a1.heat-a0.heat,false)+f('Korku',a1.ko-a0.ko,false)+f('Saygı',a1.sg-a0.sg,true);
 let ov=document.getElementById('s134');if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
 ov=document.createElement('div');ov.id='s134';
 ov.innerHTML=`<div class="s134c ${bas?'ok':'bad'}"><div class="s134i">${bas?'🏆':'💥'}</div><h3>${bas?'Başardın!':'Olmadı…'}</h3><p>${m.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))}</p><div class="s134g">${rows||'<div class="s134r"><span>Değişim yok</span><b>—</b></div>'}</div>${c.length?'<p class="s134o">'+c.map(x=>x[0]).join(' · ')+'</p>':''}<button id="s134b">Tamam</button></div>`;
 document.body.appendChild(ov);ov.addEventListener('click',function(e){if(e.target.id==='s134b'||e.target===ov){ov.parentNode&&ov.parentNode.removeChild(ov);}});
 const sb=document.getElementById('sonbar');if(sb&&sb.parentNode)sb.parentNode.removeChild(sb);}
if(guvenli&&document.head&&!document.getElementById('s134css')){const st=document.createElement('style');st.id='s134css';st.textContent=`#s134{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px}
.s134c{width:100%;max-width:360px;background:linear-gradient(180deg,#2a2112,#16110a);border:2px solid var(--accent,#d9b061);border-radius:18px;padding:20px 16px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.6)}
.s134c.bad{border-color:#c4402e}.s134i{font-size:54px;line-height:1}.s134c h3{margin:6px 0 6px;font-size:22px}
.s134c p{font-size:15px;line-height:1.45;margin:6px 0}.s134g{margin:12px 0;display:grid;gap:6px}
.s134r{display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.05);font-size:15px}
.s134r.up b{color:#7fd18a}.s134r.dn b{color:#ff9d8e}.s134o{color:#e8c872;font-size:13px!important}
.seg.segtile.wrap{display:grid!important;grid-auto-flow:row!important;grid-template-columns:repeat(4,1fr)!important;grid-auto-columns:unset!important}.seg.segtile.wrap button{min-height:58px}
#s134b{width:100%;padding:12px;border-radius:12px;border:0;background:var(--accent,#d9b061);color:#1b1611;font-weight:800;font-size:17px;margin-top:6px}`;document.head.appendChild(st);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(bekle&&S&&S.ekran==='oyun'&&S.son&&S.son!==S.mgSon134&&!document.getElementById('mg112')){const a0=bekle;bekle=null;S.mgSon134=S.son;sonucEkran(a0,S.son);}}catch(e){}return r;};
/* --- sokak okulu paneli (Yasak bilgi sekmesi) --- */
try{const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 let sk='dovus';try{sk=(typeof UI!=='undefined'&&UI.arkaSek)||'dovus';}catch(e){}if(sk!=='bilgi')return h;
 const y=Y(),t=kad(),dis=S.aktif?'disabled':'';let s=`<div class="sec"><h4>🎓 Sokak okulu · ${t}/5</h4><p class="note">Sokağın ustaları sana kademe kademe bir şey öğretir; her kademe daha pahalı ve daha fazla saygı ister. Beş kademeyi bitirince işler kolaylaşır: aranma daha az artar, kazancın artar, kayıpların iade edilir.</p><div class="chips">`;
 KAD.forEach((K,i)=>{const done=i<t,cur=i===t;s+=`<button class="chip" ${cur?`data-a="krl" data-t="kad134" data-k="yuksel"`:''} ${(!cur||S.para<K.f||(y.saygi||0)<K.sg||dis)?'disabled':''}>${done?'✅':cur?'📚':'🔒'} ${i+1}. ${K.ad}<small>${done?'tamamlandı':K.f+' akçe'+(K.sg?' · saygı '+K.sg+'+':'')}</small></button>`;});
 s+=`</div>${t?`<p class="note">Şu anki etkin: aranma artışı −%${8*t}, iş kazancı +%${4*t}, başarısız işte iade %${6*t}${t>=5?', gün başı aranma −1':''}.</p>`:''}</div>`;return s+h;}});}catch(e){}
/* gölge efendisi: günlük aranma */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&kad()>=5){const y=Y();y.heat=Math.max(0,(y.heat||0)-1);}}catch(e){}return r;};}catch(e){}
})();

/* ================= ADIM 135: SIRLI AŞK — lord hanımlarıyla gizli ilişki (baştan yazıldı, ekrana dağıtıldı) ================= */
(function(){
if(typeof window==='undefined'||window.__sir135)return;window.__sir135=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const SR=()=>{S.sir135=S.sir135||{w:{}};S.sir135.w=S.sir135.w||{};return S.sir135;};
const AD={osm:['Zehra','Hatice','Gülnuş','Şirin','Nigâr','Sâliha','Fahriye','Hümâ'],saf:['Gülnâz','Pervin','Nergis','Mahperi','Şirin'],kir:['Nurbike','Saadet','Hanzade','Ayşe'],ita:['Lucrezia','Isabella','Caterina','Chiara','Beatrice'],ven:['Lucrezia','Isabetta','Chiara','Paola','Cecilia'],fra:['Isabeau','Marguerite','Jeanne','Aliénor','Catherine'],alm:['Anna','Katharina','Margarethe','Elisabeth','Ursula'],mos:['Anastasia','Yelena','Marfa','Yevdokia','Irina'],leh:['Jadwiga','Barbara','Katarzyna','Zofia']};
const TIP={yalniz:{ad:'yalnız ve duygusal',m:{konus:1,hediye:.8,siir:1.5,mektup:1.4},sad:62,not:'Şiir ve mektuplara zayıf.'},
 nese:{ad:'neşeli ve cana yakın',m:{konus:1.3,hediye:1.2,siir:1,mektup:1},sad:58,not:'Sohbet ve hediyeden hoşlanır.'},
 hirsli:{ad:'hırslı ve hesaplı',m:{konus:.8,hediye:1.6,siir:.7,mektup:.9},sad:66,not:'Değerli hediyelere meyilli.'},
 dindar:{ad:'dindar ve ağırbaşlı',m:{konus:.6,hediye:.5,siir:.8,mektup:.5},sad:88,not:'Çok zor ikna olur; sabır ister.'},
 kurnaz:{ad:'kurnaz ve temkinli',m:{konus:1,hediye:1,siir:1,mektup:1},sad:70,not:'İzlerini iyi siler; ama seni de sınar.'}};
const TIPK=Object.keys(TIP);
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const lordVar=c=>{try{return CITY_EK[c]&&CITY_EK[c].lord&&sahipOf(c)!=='oyuncu';}catch(e){return false;}};
function esHan(c){if(!lordVar(c))return null;const R=SR(),L=CITY_EK[c].lord;let w=R.w[c];
 if(!w||w.lord!==L){const h=hs('sir135'+c+L),k=kul(c),pool=AD[k]||AD.osm;
  w=R.w[c]={c,lord:L,ad:pool[h%pool.length],yas:19+h%17,tip:TIPK[(h>>>3)%TIPK.length],asama:0,gonul:0,sup:0,sad:0,bul:0,mek:0,son:-99,kd:{},kor:0,cocuk:[],not:[]};
  w.sad=TIP[w.tip].sad+(h>>>7)%12;}
 return w;}
const ASAMA=['Tanımıyor','Takdim edildi','Sırdaş','Buluşmaya razı','Sevgili','Kader birliği'];
const gun=()=>S.gun;
const hit=()=>(S.beceri&&S.beceri.hitabet)||0;
function sup(w,n){const k=w.kor&&gun()<w.kor?.5:1;w.sup=cl(w.sup+n*(n>0?k:1),0,100);}
function not(w,t){w.not.unshift({g:gun(),t});w.not=w.not.slice(0,6);}
function terfi(w){const eski=w.asama;
 if(w.asama===1&&w.gonul>=25)w.asama=2;
 if(w.asama===2&&w.gonul>=(w.tip==='dindar'?70:50)&&w.mek>=2)w.asama=3;
 if(w.asama===3&&w.bul>=1)w.asama=4;
 if(w.asama===4&&w.bul>=6&&w.gonul>=85)w.asama=5;
 return w.asama>eski?` (${ASAMA[w.asama]})`:'';}
function kart(b,satir,odul){S.hikayeKart={baslik:b,satir,odul:odul||'',dugme:'Tamam'};}
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
/* ---- ARAYÜZ BÖLÜMLERİ ---- */
function bar(l,v,c){return `<div class="sk"><span>${l}</span><span class="bar"><i style="width:${v}%;background:${c}"></i></span><b>${Math.round(v)}</b></div>`;}
function lordBolum(c){const w=esHan(c);if(!w)return '';const dis=mesgul()?'disabled':'',L=CITY_EK[c];
 const gir=(typeof nam==='function'&&nam()>=1)||(S.kabulIzin&&S.kabulIzin[c]===gun());
 if(!gir)return '';
 const il=(S.lordIliski&&S.lordIliski[c])||0;
 let h=`<div class="sec"><h4>🍽 ${esc(L.unvan)} ${esc(L.lord)}’un sofrası</h4>`;
 if(w.asama===0){h+=`<p class="note">Sofrada lordun eşi yer alıyor. ${il>=15?'Lord seni sofrasına alacak kadar tanıyor.':'Lord seni henüz yakın saymıyor; sofraya oturmak için ilişkini artır (15+).'}</p>`;
  h+=il>=15&&!dis?`<div class="chips"><button class="chip" data-a="krl" data-t="sir135" data-k="takdim">🍽 Sofraya otur, hanımefendiyle tanış<small>Lord eşini sana takdim eder.</small></button></div></div>`:'</div>';return h;}
 h+=`<p class="note"><b>${esc(w.ad)}</b> · ${w.yas} yaşında · ${TIP[w.tip].ad}. ${TIP[w.tip].not} <br>Durum: <b>${ASAMA[w.asama]}</b> · son sohbet ${w.son>-90?(gun()-w.son)+' gün önce':'—'}</p>`;
 h+=bar('Gönül',w.gonul,'#e8a2b8')+(w.asama>=2?bar('Lordun şüphesi',w.sup,w.sup>=60?'#c4402e':'#a8601c'):'');
 const kd=(k,n)=>(w.kd[k]||-99)+n<=gun();
 const bek=(k,n)=>Math.max(1,(w.kd[k]||-99)+n-gun());
 let btn='',not2=[];
 if(kd('konus',1)&&!dis)btn+=`<button class="chip" data-a="krl" data-t="sir135" data-k="konus">🗣 Sofrada sohbet et<small>Herkesin gözü önünde; şüphe az artar.</small></button>`;else if(!kd('konus',1))not2.push(`Sohbet için ${bek('konus',1)} gün bekle.`);
 const st=Object.keys(S.stok||{}).filter(g=>S.stok[g]>0&&typeof MALLAR!=='undefined'&&MALLAR[g]&&!MALLAR[g].ozel);
 const gv=st.map(g=>[g,(()=>{try{return satis1(c,g);}catch(e){return 0;}})()]).sort((a,b)=>b[1]-a[1]).slice(0,2);
 if(kd('hediye',3)&&!dis)gv.forEach(([g,d])=>{btn+=`<button class="chip" data-a="krl" data-t="sir135" data-k="hediye" data-g="${g}">🎁 ${esc(MALLAR[g].ad)} armağan et<small>Değeri ${d} akçe.</small></button>`;});else if(!kd('hediye',3)&&gv.length)not2.push(`Armağan için ${bek('hediye',3)} gün bekle.`);
 const ESR=window.__eser133||[],bil=Object.keys(((S.oz133||{}).bil)||{});
 if(w.asama>=1&&!dis)bil.forEach(id=>{const e=ESR.find(x=>x.id===id);if(!e)return;btn+=`<button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="kiz">📜 ${esc(e.ad)} oku<small>${esc(e.sair)} · ${w.asama>=1?'hanıma okursun':''}</small></button>`;});
 if(w.asama>=1&&!bil.length)not2.push('Şiir okumak için handaki ozanlardan bir şiir öğren.');
 h+=(btn?`<div class="chips">${btn}</div>`:'')+(not2.length?`<p class="note">${not2.join(' ')}</p>`:'');
 try{const G0=(S.oz133||{}).goster;if(G0&&w.asama>=1)h+=`<div class="tx"><p><b>${esc(G0.baslik)}</b></p><p class="muted"><i>${esc(G0.metin).replace(/\n/g,'<br>')}</i></p></div><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="kapat">✖ Kapat</button></div>`;}catch(e){}
 if(w.asama>=2)h+=`<p class="note">🕯 Gizli haberleşme ve buluşma ayarlamak için han ve arka sokaklara uğra: oradaki aracılar işini görür.</p>`;
 return h+'</div>';}
function hanBolum(c){const w=esHan(c);if(!w||w.asama<2)return '';const dis=mesgul()?'disabled':'',kd=(k,n)=>(w.kd[k]||-99)+n<=gun();
 let h=`<div class="sec"><h4>🕯 Gizli haberleşme · ${esc(w.ad)}</h4><p class="note">Handa ağzı sıkı bir haberci ve oda kiralayan hancı var. ${w.asama>=3?'Buluşmayı buradan ayarlayabilirsin.':'Önce mektuplaşıp gönlünü kazan.'}</p><div class="chips">`;
 h+=`<button class="chip" data-a="krl" data-t="sir135" data-k="mektup" ${kd('mektup',3)&&S.para>=30&&!dis?'':'disabled'}>✉ Mektup yazdır · 30 akçe<small>Haberci saraya sokulur; ele geçerse şüphe artar. 3 günde bir.</small></button>`;
 if(w.asama>=3){[['bahce','🌳 Bahçe kapısı',0,'Ücretsiz; en çok nöbetçi olan yer.',.13],['oda','🛏 Han odası · 60 akçe',60,'Sessiz ve ağzı sıkı.',.08],['kervan','🐪 Kervansaray gecesi · 40 akçe',40,'Kalabalıkta kaybolursunuz.',.10]].forEach(([k,a,f,n])=>{h+=`<button class="chip" data-a="krl" data-t="sir135" data-k="bulus" data-y="${k}" ${kd('bulus',4)&&S.para>=f&&w.gonul>=(w.tip==='dindar'?70:50)&&!dis?'':'disabled'}>${a}<small>${n} 4 günde bir.</small></button>`;});}
 h+='</div></div>';return h;}
function arkaBolum(c){const w=esHan(c);if(!w||w.asama<2)return '';const dis=mesgul()?'disabled':'';
 return `<div class="sec"><h4>🤫 Saray hizmetkârları</h4><p class="note">Sokakta hizmetkârların dilini bağlayan ve söylenti satan biri var. ${w.kor&&gun()<w.kor?'Şu an ağızlar kapalı.':''}</p><div class="chips"><button class="chip" data-a="krl" data-t="sir135" data-k="rusvet" ${S.para>=80&&!dis&&!(w.kor&&gun()<w.kor)?'':'disabled'}>💰 Hizmetkârı kayır · 80 akçe<small>14 gün şüphe yarı hızla artar, şimdi de −10.</small></button></div></div>`;}
function karakterBolum(){const R=SR(),L=Object.values(R.w).filter(w=>w.asama>=1);if(!L.length)return '';
 let h='<h4>💋 Sırlarım</h4>';L.forEach(w=>{h+=`<p class="note"><b>${esc(w.ad)}</b> · ${esc(CITIES[w.c].ad)} (${esc(w.lord)}’un eşi) · ${ASAMA[w.asama]}${w.hamile?' · 🤰 hamile':''}${w.kopar?' · ilişki bitti':''}</p>`+bar('Gönül',w.gonul,'#e8a2b8')+(w.asama>=2?bar('Şüphe',w.sup,'#a8601c'):'');
  (w.cocuk||[]).forEach((k,i)=>{const yas=Math.floor((gun()-k.dogum)/365);h+=`<div class="chips"><button class="chip" ${k.destek||S.para<200||yas>=14?'disabled':''} data-a="krl" data-t="sir135" data-k="destek" data-c="${w.c}" data-i="${i}">👶 ${esc(k.ad)} (${yas} yaş)<small>${k.destek?'Gizlice destekliyorsun':'Gizlice destek ver · 200 akçe'} · ${k.durum==='bilinir'?'sır ortaya çıktı':'sır saklı'}</small></button></div>`;});});
 return h;}
/* ---- PANEL BAĞLAMA ---- */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(typeof h!=='string')return h;
 try{if(k==='lord'){h=h.replace(/<div class="chips"><button class="chip" data-a="salon112"[\s\S]*?<\/button><\/div>/,'');h+=lordBolum(S.sehir);}
  else if(k==='arka')h=arkaBolum(S.sehir)+h;}catch(e){if(window.console)console.error('sir135',e);}return h;}});
try{const _hh=hanHTML;hanHTML=function(){let h=_hh.apply(this,arguments);try{h+=hanBolum(S.sehir);}catch(e){}return h;};}catch(e){}
try{const _ka=karakterHTML;karakterHTML=function(){let h=_ka.apply(this,arguments);try{const b=karakterBolum();if(b){const i=h.indexOf('<h4>🩸 Ün ve korku</h4>');h=i>=0?h.slice(0,i)+b+h.slice(i):h+b;}}catch(e){}return h;};}catch(e){}
/* eski ayrı ekran: yalnız harem varsa kalsın */

/* ---- EYLEMLER ---- */
function yakala(w,ek){const c=w.c;w.sup=Math.max(w.sup,78);w.gonul=cl(w.gonul-10,0,100);S.can=Math.max(5,(S.can??100)-10);
 if(S.lordIliski)S.lordIliski[c]=cl((S.lordIliski[c]||0)-20,0,100);
 kart('Basıldınız!',[`${esc(CITY_EK[c].lord)}’un bir nöbetçisi seni ${esc(w.ad)} ile görmüş.`,'Fısıltılar saraya kadar ulaştı; lord henüz kesin bir şey bilmiyor ama gözü üzerinde.',ek||'Kimseyle konuşmadan kaçıp gittin.'],'Lord ilişkisi −20, can −10, şüphe yüksek; bir süre uzak dur.');
 not(w,'Basıldınız; lord sinirli.');}
function patlama(w){const c=w.c;w.kopar=true;w.asama=Math.min(w.asama,2);w.sup=40;S.lordIliski[c]=0;S.halkSev=cl((S.halkSev==null?50:S.halkSev)-8,0,100);S.husumet=cl((S.husumet||0)+15,0,100);
 S.can=Math.max(5,(S.can??100)-20);S.para=Math.max(0,S.para-Math.min(S.para,300));
 const cc=(w.cocuk||[]).filter(k=>k.durum==='gizli');cc.forEach(k=>k.durum='bilinir');
 kart('Sır ortaya çıktı!',[`${esc(CITY_EK[c].unvan)} ${esc(CITY_EK[c].lord)} seni ve ${esc(w.ad)}’ı bir arada gördüğünü söyleyen şahitleri toplamış.`,'Gece adamları kapına dayandı; kılıç ve söz arasında sıyrılabildin.','Hanım köşke kapatıldı; mektuplar kesildi.'+(cc.length?' Çocuğun gerçek babası söylentilerle anılıyor.':'')],'Lord ilişkisi 0, halkın gönlü −8, husumet +15, can −20, 300 akçe tazminat.');
 try{gunlukYaz('Sır ortaya çıktı: '+CITY_EK[c].lord+' sana düşman.');}catch(e){}}
function yuk(c,k,d){const w=esHan(c);if(!w)return null;const M=TIP[w.tip].m;const ml=M[k]||1;return {w,ml};}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='sir135'))return _kt.apply(this,arguments);
 const c=S.sehir,R=SR();let m=null,chg=[];
 try{
  if(d.k==='destek'){const w=R.w[d.c],k=w&&w.cocuk[+d.i];if(k&&!k.destek&&S.para>=200){S.para-=200;k.destek=true;m=`👶 ${k.ad} için gizlice kese gönderdin; bir ebe ve bir öğretmen tutuldu.`;}}
  else {
   const w=esHan(c);if(!w||mesgul())return true;
   const M=Object.fromEntries(Object.entries(TIP[w.tip].m).map(([k,v])=>[k,v*0.5]));
   if(d.k==='takdim'){if((S.lordIliski[c]||0)<15||w.asama>0)return true;w.asama=1;w.gonul=8;w.son=gun();sup(w,1);m=`🍽 ${CITY_EK[c].lord} seni sofraya oturttu ve eşi ${w.ad}’ı takdim etti. Kadın ${TIP[w.tip].ad} biri; kibarca başını eğdi.`;chg=[['Gönül +8',true]];}
   else if(d.k==='konus'){if((w.kd.konus||-99)+1>gun())return true;w.kd.konus=gun();const p=cl(.62+hit()/600+(w.tip==='nese'?.1:0)-(w.tip==='dindar'?.2:0)-(w.kopar?.3:0),.2,.9);
    if(Math.random()<p){const n=Math.round((3+Math.random()*4)*M.konus*(w.kopar?.5:1));w.gonul=cl(w.gonul+n,0,100);w.son=gun();sup(w,1);m=`🗣 ${w.ad} ile sofrada sohbet ettin; ${rnd(['sana güldü','gözlerini kaçırdı','şiir hakkında konuştunuz','yöre hikâyelerini anlattı'])}.`;chg=[['Gönül +'+n,true]];m+=terfi(w);}
    else{w.gonul=cl(w.gonul-1,0,100);sup(w,2);m=`${w.ad} çekingen kaldı; lordun bakışı üzerinde.`;chg=[['Gönül −1',false]];}}
   else if(d.k==='hediye'){if((w.kd.hediye||-99)+3>gun())return true;const g=d.g;if(!(S.stok[g]>0))return true;const v=satis1(c,g);S.stok[g]--;w.kd.hediye=gun();
    const p=cl(.7+v/1500-(w.tip==='dindar'?.25:0),.2,.95);
    if(Math.random()<p){const n=Math.round(cl(4+v/60,4,14)*M.hediye);w.gonul=cl(w.gonul+n,0,100);w.son=gun();sup(w,3);m=`🎁 ${MALLAR[g].ad} armağanı ${w.ad}’a ulaştı; ${w.tip==='hirsli'?'değerini bildi':'gülümsedi'}.`;chg=[['Gönül +'+n,true]];m+=terfi(w);}
    else{sup(w,5);w.gonul=cl(w.gonul-2,0,100);m=`🎁 ${w.ad} armağanı geri çevirdi; “Lordumun gözü var” dedi.`;chg=[['Şüphe +5',false]];}}
   else if(d.k==='mektup'){if(w.asama<2||(w.kd.mektup||-99)+3>gun()||S.para<30)return true;S.para-=30;w.kd.mektup=gun();
    if(Math.random()<.08+w.sup/400){sup(w,20);w.gonul=cl(w.gonul-5,0,100);m='✉ Mektup ele geçirildi! Hizmetkâr kâğıdı lorda götürdü; dil dökerek yırttın ama şüphe büyüdü.';chg=[['Şüphe +20',false],['Gönül −5',false]];not(w,'Mektup ele geçti.');}
    else{const n=Math.round((5+Math.random()*3)*M.mektup);w.gonul=cl(w.gonul+n,0,100);w.mek++;w.son=gun();sup(w,4);m=`✉ ${w.ad}’tan cevap geldi: ${rnd(['“Bahçedeki gülün kokusu hâlâ aklımda.”','“Seni düşünmekten uyuyamıyorum.”','“Lord bu hafta meşgul; yazmaya devam et.”'])}`;chg=[['Gönül +'+n,true]];m+=terfi(w);}}
   else if(d.k==='rusvet'){if(S.para<80||(w.kor&&gun()<w.kor))return true;S.para-=80;w.kor=gun()+14;sup(w,-10);m='💰 Hizmetkârın cebi doldu; iki hafta ağzını açmayacak.';chg=[['Şüphe −10',true]];}
   else if(d.k==='bulus'){if(w.asama<3||(w.kd.bulus||-99)+4>gun())return true;const Y={bahce:[0,.13,'bahçe kapısında'],oda:[60,.08,'han odasında'],kervan:[40,.10,'kervansarayın gölgesinde']}[d.y||'bahce'];if(!Y||S.para<Y[0])return true;
    S.para-=Y[0];w.kd.bulus=gun();let p=Y[1]+w.sup/250-(w.kor&&gun()<w.kor?.06:0)+(w.tip==='kurnaz'?-.05:0)-(w.firsat&&gun()<=w.firsat?.08:0);p=cl(p,.03,.7);
    if(Math.random()<p){yakala(w);m=null;}
    else{w.bul++;w.gonul=cl(w.gonul+4,0,100);w.son=gun();sup(w,10);m=`🌙 ${Y[2]} ${w.ad} ile gizlice buluştun. ${rnd(['Rüzgâr mum alevini oynattı.','Uzaktan bir bekçi öksürdü, nefesinizi tuttunuz.','Sabaha karşı ayrıldınız.'])}`;chg=[['Gönül +4',true],['Şüphe +10',false]];m+=terfi(w);
     if(!w.hamile&&w.bul>=2&&Math.random()<cl(.05+w.bul*.015,.05,.15)){w.hamile={gun:gun(),haber:false};}}}
  }
 }catch(e){if(window.console)console.error('sir135',e);}
 if(m){S.son={metin:m,chg};}
 kaydet();render();return true;};
/* ozan entegrasyonu */
window.__sir135={siir:function(c,n){const w=esHan(c);if(!w||w.asama<1)return null;const g=Math.round(n*TIP[w.tip].m.siir*0.5);w.gonul=cl(w.gonul+g,0,100);w.son=gun();sup(w,2);terfi(w);return {ad:w.ad,n:g};}};
/* ---- HAFTALIK/GÜNLÜK OLAYLAR ---- */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const R=SR();
 Object.keys(R.w).forEach(c=>{const w=R.w[c];if(!w||w.asama<1)return;
  /* hamilelik */
  if(w.hamile){if(!w.hamile.haber&&gun()-w.hamile.gun>=28){w.hamile.haber=true;kart(esc(w.ad)+' bir haber gönderdi',['Gizli bir mektup: “Gönlümde seninle bir can taşıyorum.”','Lordun kendi çocuğu sanması için sessiz kalacak; ama sır ağırlaşıyor.'],'Doğuma kadar yaklaşık 8 ay var.');not(w,'Hamile olduğunu bildirdi.');}
   if(gun()-w.hamile.gun>=270){const cins=Math.random()<.5?'k':'e';let ad;try{ad=adSec(kul(c),cins);}catch(x){ad=rnd(AD[kul(c)]||AD.osm);}w.cocuk.push({id:'sc'+gun()+c,ad,cins,dogum:gun(),durum:'gizli',destek:false});w.hamile=null;const lordBilir=Math.random()<w.sup/150;if(lordBilir)sup(w,20);
    kart('Bir bebek doğdu',[`${esc(w.ad)} ${esc(ad)} adında bir ${cins==='k'?'kız':'oğlan'} doğurdu.`,lordBilir?'Lord bebeğe uzun uzun bakmış; kaşları çatık.':'Lord çocuğu kendisinin sanıyor ve sevinçli.','Gerçek yalnız ikinizde: Karakter ekranından “Sırlarım”da gizlice destek verebilirsin.'],lordBilir?'Şüphe +20':'');}}
  /* yıllık benzerlik ve 14 yaş */
  (w.cocuk||[]).forEach(k=>{const yas=(gun()-k.dogum)/365;
   if(gun()%365===0&&k.durum==='gizli'&&Math.random()<.06){sup(w,15);try{gunlukYaz('Saray, '+k.ad+'’ın yüzünün kime benzediğini konuşuyor.');}catch(e){}}
   if(!k.on&&yas>=14){k.on=true;if(k.destek){S.cocuklar=S.cocuklar||[];S.cocuklar.push({id:k.id,ad:k.ad,cins:k.cins,dogum:k.dogum,anne:w.ad});kart(k.ad+' sana geldi',[`${esc(k.ad)} on dört yaşına bastı. Gizli desteğin sayesinde okuma yazma öğrendi, kılıç tutmayı biliyor.`,'Gerçeği öğrendi ve sana geldi.'],'Çocuğun hanene katıldı.');}
    else kart(k.ad+' hakkında',[`${esc(k.ad)} on dört yaşına bastı; seni hiç tanımadan büyüdü.`,'Desteksiz kalan çocuğun kaderi lordun sarayında geçiyor.'],'');}});
  /* haftalık */
  if(gun()%7===2){
   sup(w,-3);
   if(w.asama>=2&&w.gonul>=40&&Math.random()<.25){w.firsat=gun()+3;const m=`✉ ${w.ad}’tan haber: lord bu hafta ava çıkıyor; ${rnd(['bahçe kapısı açık kalacak','nöbetçiler gevşek olacak'])}. (3 gün buluşma riski düşük)`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:gun(),m});try{toast(m.slice(0,70));}catch(e){}}
   if(w.sup>=60&&w.sup<85&&Math.random()<.4){S.lordIliski[c]=cl((S.lordIliski[c]||0)-5,0,100);const m='🤫 '+CITY_EK[c].lord+' saray fısıltılarını duydu; sana soğuk davranıyor. (Lord ilişkisi −5)';S.raporlar.unshift({gun:gun(),m});try{toast(m.slice(0,70));}catch(e){}}
   if(w.sup>=85&&Math.random()<.5)patlama(w);
   if(w.gonul>0&&w.son>-90&&gun()-w.son>60)w.gonul=Math.max(0,w.gonul-2);}
 });}catch(e){if(window.console)console.error('sir135g',e);}return r;};}catch(e){}
})();

/* ADIM 136: eski kaydı bir kez sil (yeni sürümle uyumsuz kayıt yüzünden yenilikler görünmüyordu) */
(function(){try{if(typeof localStorage==='undefined')return;
 if(localStorage.getItem('ta_build')==='b136')return;
 ['tg_yeni_save','tg_yeni_yedek','tg_onceki'].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});
 for(let i=0;i<30;i++){try{localStorage.removeItem('tg_slot_'+i);}catch(e){}}
 localStorage.setItem('ta_build','b136');
}catch(e){}})();

/* ================= ADIM 137: KİRALIK OCAĞI — arka sokakların patronu ================= */
(function(){
if(typeof window==='undefined'||window.__ocak137)return;window.__ocak137=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=S.yeralti.heat||0;S.yeralti.saygi=S.yeralti.saygi||0;return S.yeralti;};
const O=()=>{S.ocak137=S.ocak137||{c:{}};S.ocak137.c=S.ocak137.c||{};return S.ocak137;};
const TUR={
 tahsilat:{ad:'Borç tahsilatı',ik:'📒',g:3,dur:3,od:[150,320],heat:4,risk:.05,un:1,not:'Borçlu esnafı sıkıştır.',minUn:0},
 koruma:{ad:'Kervan koruması',ik:'🐪',g:4,dur:5,od:[220,420],heat:1,risk:.1,un:1,sv:1,not:'Bir tüccarın kervanını şehir dışına kadar götür.',minUn:0},
 gozdagi:{ad:'Esnafa gözdağı',ik:'👊',g:4,dur:3,od:[260,480],heat:8,risk:.1,un:2,ko:3,sv:-2,not:'İnatçı bir esnafa gözünü korkut.',minUn:2},
 lord:{ad:'Lordun özel işi',ik:'🏛',g:5,dur:4,od:[300,600],heat:4,risk:.12,un:2,lord:10,not:'Lord, sarayın adını karıştırmak istemediği bir işi sana verdi.',minUn:4},
 kacirma:{ad:'Kaçırma ve fidye',ik:'🪢',g:6,dur:6,od:[800,1800],heat:18,risk:.28,un:4,ko:4,hus:6,not:'Zengin bir tüccar oğlunu kaçır, fidyeyi al.',minUn:9},
 suikast:{ad:'Suikast',ik:'🗡',g:6,dur:7,od:[900,2200],heat:25,risk:.35,un:6,ko:5,sv:-3,hus:8,lordz:-8,not:'Bir rakibin gözü sönecek; imzayı kimse bilmeyecek.',minUn:16}};
const UN=[[0,'Kiralık Ocağı'],[5,'Tanınmış Ocak'],[15,'Gölge Teşkilatı'],[30,'Yeraltı Hükümdarı']];
const unAd=u=>UN.filter(x=>u>=x[0]).pop()[1];
const cap=o=>Math.min(40,12+Math.floor(o.un/2));
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const meşgulBirlik=o=>(o.akt||[]).reduce((a,x)=>a+x.gon,0);
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const hafta=()=>Math.floor(S.gun/7);
function teklifler(c,o){const un=o.un,izin=Object.keys(TUR).filter(k=>un>=TUR[k].minUn),h=hs('ocak'+c+'|'+hafta()),r=[];
 for(let i=0;i<4;i++){const k=izin[(h>>>(i*3))%izin.length],T=TUR[k],f=((h>>>(i*5+1))%100)/100,id=c+'|'+hafta()+'|'+i;
  if(o.bitti&&o.bitti[id])continue;
  const L=(typeof kulIsim==='function'?kulIsim(c).h:['Bilinmeyen']);
  r.push({id,k,od:Math.round((T.od[0]+(T.od[1]-T.od[0])*f)*(0.8+(CITY_EK[c].b||1)*0.1)),hedef:L[(h>>>(i*4))%L.length]});}
 return r;}
function icerik(){const c=S.sehir,o0=O(),o=o0.c[c],y=Y(),dis=mesgul()?'disabled':'';
 let h=`<div class="sec"><h4>🗡 Kiralık Ocağı · ${esc(CITIES[c].ad)}</h4>`;
 if(!o){const ok=(y.lider&&y.lider[c])||own(c),sg=(y.saygi||0)>=25;
  h+=`<p class="note">Arka sokakları yönetmenin zamanı geldi. Kiralık ocağı; para karşılığı iş görecek, kimsenin adını bilmediği bir kiralık birlik demektir: tahsilat, koruma, gözdağı, lord işleri… Şehri elinde tutuyorsan ya da buranın çetesinin başındaysan kurabilirsin.</p><p class="note">Şartlar: ${ok?'✅':'❌'} şehir senin ya da çete reisisin · ${sg?'✅':'❌'} saygı 25+ (şu an ${y.saygi||0}).</p><div class="chips"><button class="chip" data-a="krl" data-t="oc137" data-k="kur" ${ok&&sg&&S.para>=1500&&!dis?'':'disabled'}>🏚 Ocağı kur · 1500 akçe<small>Mahzende ilk altı kiralıkla başlarsın.</small></button></div></div>`;return h;}
 const bos=o.n-meşgulBirlik(o);
 h+=`<p class="note">Rütbe: <b>${unAd(o.un)}</b> · ün ${o.un} · ${o.n}/${cap(o)} kiralık (boşta ${bos}) · tecrübe ${Math.round(o.tec)} · tamamlanan iş ${o.say||0}.${own(c)?' Şehir senin: ocak haftalık himaye parası getirir.':''}</p>`;
 h+=`<div class="chips"><button class="chip" data-a="krl" data-t="oc137" data-k="al" ${o.n+3<=cap(o)&&S.para>=450&&!dis?'':'disabled'}>🧑‍🤝‍🧑 3 kiralık tut · 450 akçe<small>Sınır ${cap(o)}; ün arttıkça yükselir.</small></button><button class="chip" data-a="krl" data-t="oc137" data-k="egit" ${S.para>=300&&o.tec<60&&!dis?'':'disabled'}>🥋 Birliği eğit · 300 akçe<small>Tecrübe +10 (en çok 60).</small></button></div></div>`;
 if((o.akt||[]).length){h+='<div class="sec"><h4>⏳ Sürmekte olan işler</h4>';o.akt.forEach(a=>{const T=TUR[a.k];h+=`<p class="note">${T.ik} ${T.ad} · ${a.gon} kiralık · ${Math.max(0,a.bit-S.gun)} gün kaldı · ödül ${fm(a.od)}</p>`;});h+='</div>';}
 const L=teklifler(c,o);
 h+=`<div class="sec"><h4>📜 Bu haftanın işleri</h4><p class="note">Yeni teklifler haftada bir gelir. Ünün arttıkça ağır işler (kaçırma, suikast) açılır.</p><div class="chips">`;
 if(!L.length)h+='<p class="note">Bu hafta başka teklif yok.</p>';
 L.forEach(t=>{const T=TUR[t.k],p=Math.round(100*oran(o,T,y));h+=`<button class="chip" data-a="krl" data-t="oc137" data-k="is" data-id="${t.id}" data-tur="${t.k}" data-od="${t.od}" data-hd="${esc(t.hedef)}" ${bos>=T.g&&!dis&&(y.heat||0)<95?'':'disabled'}>${T.ik} ${T.ad} · ${fm(t.od)} akçe<small>${T.g} kiralık · ${T.dur} gün · başarı ≈ %${p} · aranma +${T.heat}${T.ko?' · korku +'+T.ko:''}</small></button>`;});
 return h+'</div></div>';}
function oran(o,T,y){return cl(.62-T.risk+o.tec/300+o.un/150-(y.heat||0)/300,.12,.92);}
/* sekmeyi arka sokaklara ekle */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 let sk='dovus';try{sk=UI.arkaSek||'dovus';}catch(e){}const my=sk==='ocak';
 const btn=`<button class="${my?'on':''}" data-a="krl" data-t="y85" data-k="sek" data-v="ocak">🗡 Kiralık ocağı</button>`;
 const i=h.indexOf('<div class="seg wrap">');if(i<0)return h;const j=h.indexOf('</div>',i);
 let out=h.slice(0,j)+btn+h.slice(j);
 if(my){const a=out.indexOf('</div>',out.indexOf('<div class="seg wrap">'))+6;out=out.slice(0,a)+'<div>'+icerik()+'</div>';
  const s0=out.indexOf('<div class="seg wrap">'),s1=out.indexOf('</div>',s0);
  out=out.slice(0,s0)+out.slice(s0,s1).replace(/class="on" data-a="krl" data-t="y85" data-k="sek" data-v="(?!ocak)/g,'class="" data-a="krl" data-t="y85" data-k="sek" data-v="')+out.slice(s1);}
 return out;}});
/* eylemler */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='oc137'))return _kt.apply(this,arguments);
 const c=S.sehir,O0=O(),o=O0.c[c],y=Y();let m=null,chg=[];
 try{
  if(mesgul())return true;
  if(d.k==='kur'){const ok=(y.lider&&y.lider[c])||own(c);if(o||!ok||(y.saygi||0)<25||S.para<1500)return true;S.para-=1500;O0.c[c]={kur:S.gun,n:6,tec:5,un:0,say:0,akt:[],bitti:{}};m=`🏚 ${CITIES[c].ad} arka sokaklarında eski bir mahzene yerleştin; altı kiralık seni bekliyor. Kiralık ocağı kuruldu.`;chg=[['Ocak kuruldu',true]];}
  else if(o&&d.k==='al'){if(o.n+3>cap(o)||S.para<450)return true;S.para-=450;o.n+=3;m='🧑‍🤝‍🧑 Üç yeni kiralık ocağa katıldı.';chg=[['Kiralık +3',true]];}
  else if(o&&d.k==='egit'){if(S.para<300||o.tec>=60)return true;S.para-=300;o.tec=Math.min(60,o.tec+10);m='🥋 Kiralıklar bir hafta boyunca talim yaptı; el çabukluğu arttı.';chg=[['Tecrübe +10',true]];}
  else if(o&&d.k==='is'){const T=TUR[d.tur];if(!T||o.n-meşgulBirlik(o)<T.g||(y.heat||0)>=95)return true;const id=d.id;if(o.bitti[id])return true;o.bitti[id]=1;
   o.akt.push({id,k:d.tur,gon:T.g,bit:S.gun+T.dur,od:+d.od,hd:d.hd});m=`${T.ik} ${T.ad} işini üstlendin: ${T.g} kiralık yola çıktı; ${T.dur} günde haber gelecek.`;chg=[['İş başladı',true]];}
 }catch(e){if(window.console)console.error('oc137',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
/* sonuçlandırma ve haftalık gelir */
function bitir(c,o,a){const T=TUR[a.k],y=Y(),p=oran(o,T,y);const ok=Math.random()<p;let m='',chg=[];
 if(ok){S.para+=a.od;o.un+=T.un;o.say=(o.say||0)+1;o.tec=Math.min(60,o.tec+3);y.saygi+=T.un;y.heat=cl(y.heat+T.heat,0,100);
  if(T.ko)S.korku=cl((S.korku||0)+T.ko,0,100);if(T.sv)S.halkSev=cl((S.halkSev==null?50:S.halkSev)+T.sv,0,100);if(T.hus)S.husumet=cl((S.husumet||0)+T.hus,0,100);
  if(T.lord&&S.lordIliski)S.lordIliski[c]=cl((S.lordIliski[c]||0)+T.lord,0,100);
  if(T.lordz&&S.lordIliski&&Math.random()<.5)S.lordIliski[c]=cl((S.lordIliski[c]||0)+T.lordz,0,100);
  m=`${T.ik} ${T.ad} tamam: ${a.hd?a.hd+' ile iş bitti. ':''}+${fm(a.od)} akçe, ün +${T.un}.`;}
 else{const kay=Math.max(1,Math.floor(a.gon*(a.k==='suikast'||a.k==='kacirma'?.6:.35)));o.n=Math.max(2,o.n-kay);y.heat=cl(y.heat+T.heat*1.5,0,100);const ceza=Math.min(S.para,Math.round(a.od*.3));S.para-=ceza;
  if(T.ko)S.korku=cl((S.korku||0)+1,0,100);
  m=`${T.ik} ${T.ad} ters gitti! ${kay} kiralık geri dönmedi${ceza?`, ${fm(ceza)} akçe rüşvet ve ceza ödedin`:''}. Aranma +${Math.round(T.heat*1.5)}.`;}
 try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,70));}catch(e){}
 if(ok&&(a.k==='suikast'||a.k==='kacirma')){S.hikayeKart={baslik:a.k==='suikast'?'Gölgede bir ölüm':'Fidye ödendi',satir:[a.k==='suikast'?`${esc(a.hd)} sabaha çıkamadı. Kimse seni bilmiyor; ama sokak biliyor.`:`${esc(a.hd)}’ın ailesi fidyeyi ödedi; kimse tek kelime etmedi.`,'Kiralıkların adı fısıltıyla anılır.'],odul:`+${fm(a.od)} akçe · ün +${T.un}`,dugme:'Tamam'};}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const O0=O();
 Object.keys(O0.c).forEach(c=>{const o=O0.c[c];if(!o)return;
  const kalan=[];(o.akt||[]).forEach(a=>{if(S.gun>=a.bit)bitir(c,o,a);else kalan.push(a);});o.akt=kalan;
  if(S.gun%7===4){const gel=(own(c)?o.n*6+(CITY_EK[c].b||1)*30:o.n*3),gid=o.n*3,net=gel-gid;S.para=Math.max(0,S.para+net);
   if(own(c)){const y=Y();y.heat=Math.max(0,y.heat-2);}
   const m=`🗡 ${CITIES[c].ad} ocağı: himaye ${fm(gel)} − masraf ${fm(gid)} = ${net>=0?'+':''}${fm(net)} akçe.`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}});
 }catch(e){if(window.console)console.error('oc137g',e);}return r;};}catch(e){}
})();

/* ================= ADIM 138: YERALTI BARONLUĞU — Krallık sekmesi, iç isyan, lorda meydan okuma ================= */
(function(){
if(typeof window==='undefined'||window.__baron138)return;window.__baron138=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=S.yeralti.heat||0;S.yeralti.saygi=S.yeralti.saygi||0;S.yeralti.lider=S.yeralti.lider||{};S.yeralti.cete=S.yeralti.cete||{};return S.yeralti;};
const B=()=>{S.baron138=S.baron138||{har:{},ilan:0};S.baron138.har=S.baron138.har||{};return S.baron138;};
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const led=()=>{const y=Y();return Object.keys(y.lider).filter(c=>y.lider[c]&&CITIES[c]&&!own(c));};
const cn=c=>{const C=Y().cete[c];return C?C.n:10;};
const ISY=c=>{S.isyan111=S.isyan111||{};return S.isyan111[c]=S.isyan111[c]||{ates:0,hazir:0,son:-9};};
const HAR=[{ad:'Hafif haraç',m:2,at:-1,hh:0},{ad:'Orta haraç',m:3,at:1,hh:.5},{ad:'Ağır haraç',m:4.5,at:3,hh:1.5}];
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const unvan=n=>n>=7?'Yeraltı Kralı':n>=5?'Büyük Baron':n>=3?'Yeraltı Baronu':'Mahalle patronu';
window.__baron138={ok:()=>led().length>=3||(B().ilan>0)};
/* menü kapısını aç: Krallık sekmesi baronlara da görünür */
/* krallık ekranına Yeraltı sekmesi */
function guc(c){const y=Y(),I=ISY(c);const P=cn(c)*5+I.ates*1.5+I.hazir*2+y.saygi*.5+(typeof orduSay==='function'?orduSay():0)*1.2+led().length*12+nam()*15;const G=Math.round(sehirGarnizon(c)*.35)+40;return {P,G,p:cl(P/(P+G),.1,.9)};}
function bar(l,v,c){return `<div class="sk"><span>${l}</span><span class="bar"><i style="width:${cl(v,0,100)}%;background:${c}"></i></span><b>${Math.round(v)}</b></div>`;}
function yeraltiHTML(){const y=Y(),L=led(),b=B(),dis=mesgul()?'disabled':'';
 let h=`<div class="sec"><h4>🕳 Yeraltı Baronluğu · ${unvan(L.length)}</h4><p class="note">${L.length} şehrin arka sokaklarında sözün geçiyor. Haraç topla, öfkeyi ısıt; ya da bir şehri içeriden çökert. Üç şehir baronluk, beş şehir büyük baronluk, yedi şehir yeraltı krallığı demektir.</p>`;
 let top=0;L.forEach(c=>{top+=Math.round(cn(c)*HAR[b.har[c]||1].m);});
 h+=`<p class="note">Haftalık haraç: <b>${fm(top)}</b> akçe · aranma ${Math.round(y.heat)} · saygı ${y.saygi} · nam ${NAM?NAM[nam()].ad:''}</p></div>`;
 if(!L.length)return h+'<div class="sec"><p class="note">Henüz hiçbir şehirde çete reisi değilsin. Arka sokaklarda “Çete ve tefeci” sekmesinden reisleri yen.</p></div>';
 L.forEach(c=>{const I=ISY(c),har=b.har[c]||1,g=guc(c),E=CITY_EK[c],aci=S.sehir===c,n=cn(c);
  const sartI=[[n>=8,`çete ≥8 (${n})`],[I.ates>=35,`öfke ≥35 (${Math.round(I.ates)})`],[I.hazir>=30,`silah ≥30 (${Math.round(I.hazir)})`],[y.heat<=85,'aranma ≤85'],[(S.can??100)>40,'can >40'],[nam()>=1,'nam ≥ Tanınan']];
  const okI=sartI.every(s=>s[0]),sartM=[[nam()>=2,'nam ≥ Saygın'],[n>=12,'çete ≥12'],[y.saygi>=40,'saygı ≥40'],[(S.can??100)>50,'can >50']],okM=sartM.every(s=>s[0]);
  h+=`<div class="sec"><h4>🏴 ${esc(CITIES[c].ad)} <small>(${esc(E.unvan)} ${esc(E.lord)})</small></h4>${bar('Çete',n*4,'#8a7a5a')}${bar('Halkın öfkesi',I.ates,'#d8483a')}${bar('Silah hazırlığı',I.hazir,'#6a8fd8')}
  <div class="chips"><button class="chip" data-a="krl" data-t="br138" data-k="har" data-c="${c}">💰 ${HAR[har].ad} ↻<small>Haftalık ${fm(Math.round(n*HAR[har].m))} akçe; öfke ${HAR[har].at>0?'+':''}${HAR[har].at}/hafta.</small></button>
  <button class="chip" data-a="krl" data-t="br138" data-k="isyan" data-c="${c}" ${(!aci||!okI||dis)?'disabled':''}>🔥 İç isyan başlat · şans ≈ %${Math.round(g.p*100)}<small>${aci?'':'Şehirde olmalısın. '}${sartI.filter(s=>!s[0]).map(s=>s[1]).join(', ')||'Hazırsın.'}</small></button>
  <button class="chip" data-a="krl" data-t="br138" data-k="meydan" data-c="${c}" ${(!aci||!okM||dis)?'disabled':''}>⚔ ${esc(E.lord)}’a meydan oku<small>${aci?'':'Şehirde olmalısın. '}Teke tek dövüş. ${sartM.filter(s=>!s[0]).map(s=>s[1]).join(', ')||'Kazanırsan şehir senin.'}</small></button></div></div>`;});
 return h;}
const _kh=krallikHTML;
krallikHTML=function(){
 const sek=UI.krlSek||'ozet',L=led(),mk=typeof mulkler==='function'?mulkler().length:0;
 const tabs=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan'],['yeralti','🕳','Yeraltı']];
 const seg=(on,list)=>`<div class="seg">${list.map(([k,i,a])=>`<button class="${on===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>`;
 if(!mk)return `<div class="win"><h3>❖ Krallığım</h3>${seg('yeralti',[['yeralti','🕳','Yeraltı']])}${yeraltiHTML()}</div>`;
 if(sek==='yeralti')return `<div class="win"><h3>❖ Krallığım</h3>${seg('yeralti',tabs)}${yeraltiHTML()}</div>`;
 let h=_kh.apply(this,arguments);
 try{const i=h.indexOf('<div class="seg">'),j=h.indexOf('</div>',i);if(i>=0)h=h.slice(0,j)+`<button class="" data-a="krlSek" data-k="yeralti">🕳 Yeraltı</button>`+h.slice(j);}catch(e){}
 return h;};
/* eylemler */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='br138'))return _kt.apply(this,arguments);
 const c=d.c,y=Y(),bb=B();let m=null,chg=[];
 try{
  if(d.k==='har'){bb.har[c]=((bb.har[c]===undefined?1:bb.har[c])+1)%3;m=`💰 ${CITIES[c].ad}: ${HAR[bb.har[c]].ad} düzenine geçildi.`;}
  else if(d.k==='isyan'){if(mesgul()||S.sehir!==c||own(c))return true;const I=ISY(c),n=cn(c);
   if(!(n>=8&&I.ates>=35&&I.hazir>=30&&y.heat<=85&&(S.can??100)>40&&nam()>=1))return true;
   const g=guc(c),eski=sahipOf(c);
   if(Math.random()<g.p){const kay=Math.round(n*.25);if(y.cete[c])y.cete[c].n=Math.max(5,n-kay);y.saygi+=40;itibarEkle(70);y.heat=Math.max(0,y.heat-Math.min(30,y.heat));
    Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=cl((S.lordIliski[k2]||0)-20,0,100));
    const r=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=70;}catch(e){}delete S.isyan111[c];
    S.hikayeKart={baslik:'Şehir içeriden çöktü',satir:[`${esc(CITIES[c].ad)}’da fenerler aynı anda söndü; garnizon içeriden çözüldü.`,'Barondan hükümdara giden yolun ilk kapısı açıldı.'],odul:`Şehir senin · çeteden ${kay} adam kayıp`,dugme:'Tamam'};
    m='🔥 İç isyan başarılı! '+r;}
   else{if(y.cete[c])y.cete[c].n=Math.max(3,Math.round(n*.5));S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,500));y.heat=cl(y.heat+30,0,100);I.ates=0;I.hazir=Math.floor(I.hazir/2);S.lordIliski[c]=0;
    let ek='';if(Math.random()<.4){y.lider[c]=false;ek=' Çetenin başındaki yerini de kaybettin.';}
    m=`💥 İç isyan bastırıldı: çetenin yarısı kırıldı, can −30, 500 akçe kaybı, aranma +30.${ek}`;}}
  else if(d.k==='meydan'){if(mesgul()||S.sehir!==c||own(c))return true;const n=cn(c);if(!(nam()>=2&&n>=12&&y.saygi>=40&&(S.can??100)>50))return true;
   const E=CITY_EK[c];duelloBaslat({tip:'lordmey',ad:E.unvan+' '+E.lord,hasar:16+(E.b||1),sure:2.7,ek:1+Math.floor((E.b||1)/2),c});kaydet();render();return true;}
 }catch(e){if(window.console)console.error('br138',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
/* lord düellosu sonucu */
const _db=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(!(d&&d.tip==='lordmey'))return _db.apply(this,arguments);
 const p=snap(),c=d.c,y=Y();d.bitti=true;d.zafer=z;
 if(z){const eski=sahipOf(c);Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=cl((S.lordIliski[k2]||0)-25,0,100));
  y.saygi+=30;itibarEkle(120);S.korku=cl((S.korku||0)+8,0,100);const r=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=60;}catch(e){}
  d.sonMetin=`⚔ ${d.ad} meydanda yere serildi! Muhafızlar kılıç bıraktı, halk kapıları açtı. ${r}`;}
 else{S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,400));S.lordIliski[c]=0;y.heat=cl(y.heat+25,0,100);let ek='';if(Math.random()<.4){y.lider[c]=false;ek=' Çetenin başındaki yerini de kaybettin.';}
  d.sonMetin=`⚔ ${d.ad} seni yere serdi. Can −30, 400 akçe fidye ve aranma +25; lord artık seni düşman biliyor.${ek}`;}
 d.chg=fark(p);};
/* haftalık haraç, baronluk ilanı */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const L=led(),b=B(),y=Y();
 if(L.length>=3&&!b.ilan){b.ilan=S.gun;S.hikayeKart={baslik:'Yeraltı Baronu',satir:[`${L.length} şehrin arka sokaklarında adın fısıltıyla anılıyor.`,'Artık Krallık sekmesinde “🕳 Yeraltı” bölümünden haraç düzenini ve şehir ele geçirme planlarını yönetebilirsin.'],odul:'Krallık sekmesinde Yeraltı bölümü açıldı',dugme:'Tamam'};}
 if(S.gun%7===1&&L.length){let top=0;L.forEach(c=>{const hr=HAR[b.har[c]===undefined?1:b.har[c]],n=cn(c),I=ISY(c);top+=Math.round(n*hr.m);I.ates=cl(I.ates+hr.at,0,100);y.heat=cl(y.heat+hr.hh*.3,0,100);if(hr.at>=3&&Math.random()<.2){S.halkSev=cl((S.halkSev==null?50:S.halkSev)-1,0,100);}});
  if(top){S.para+=top;const m=`🕳 Yeraltı haracı: ${L.length} şehirden +${fm(top)} akçe.`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}}
 }catch(e){if(window.console)console.error('br138g',e);}return r;};}catch(e){}
})();

