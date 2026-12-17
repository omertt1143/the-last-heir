/* ================= KUŞATMA ================= */
const ASILER=['Asi sipahi Deli Hüsrev','Asi sipahi Kara Davud','Asi zaim Yahya Bey','Asi sipahi Murad Bey','Asi subaşı Kasım'];
function kusatmaBas(id){const g=S.gorevler.find(x=>x.id===id);if(!g)return null;S.kusatma={id,ad:g.kale,garnizon:g.garnizon,ilk:g.garnizon,sur:100,moral:80,gun:0,kayit:[],sizdi:false,rusvet:false};S.panel=null;return `${g.kale} önlerine vardın; çadırları kurdun. Surlar yüksek, kapılar kapalı.`;}
function kusGun(n){for(let i=0;i<n;i++){gunIsle();S.kusatma.gun++;}}
function kusHucum(){const K=S.kusatma;const o=orduOran();let r=0;
 for(;r<3&&K.garnizon>0&&orduSay()>0;r++){const biz=orduGucHam()*(S.asker.moral/100)*(1+S.beceri.taktik/1000)*(0.8+0.4*o.piyade);const onlar=K.garnizon*(1+K.sur/100)*(K.moral/100+0.5);
  const ok=Math.round(biz*0.3),bk=askerKayipSv(Math.round(onlar*0.25));K.garnizon=Math.max(0,K.garnizon-ok);K.kayit.unshift(`Hücum ${r+1}: surlarda ${ok} savunan düştü, sen ${bk} asker kaybettin.`);}
 kazan('taktik',3);S.asker.moral=clamp(S.asker.moral-4,0,100);
 if(K.garnizon<=0)return kusZafer();
 if(orduSay()<=0){K.kayit.unshift('Ordun surların dibinde eridi.');return kusBitir(false);}
 K.moral=clamp(K.moral-5,10,100);return 'Hücum püskürtüldü; savunanlar da yoruldu. Yeniden dene ya da surları zayıflat.';}
function kusZafer(){const K=S.kusatma,g=S.gorevler.find(x=>x.id===K.id);const gan=K.ilk*5;S.para+=gan;let m=`${K.ad} düştü! ${gan} akçe ganimet.`;if(K.sehir){m+=' '+fethet(K.sehir);S.sehir=K.sehir;}if(g){S.lordIliski[g.sehir]=clamp((S.lordIliski[g.sehir]||0)+15,0,100);m+=' '+gorevBitir(g,`${g.veren} zaferini kutladı.`);}
 for(const t in S.ordu)S.tecrube[t]=(S.tecrube[t]||0)+S.ordu[t]*6;gunlukYaz(`${K.ad} kuşatmayla alındı.`);return kusBitir(true,m);}
function kusBitir(z,m){const K=S.kusatma;K.bitti=true;K.zafer=z;K.sonMetin=m||(z?'Kale alındı.':'Kuşatma başarısız oldu.');if(!z)itibarEkle(-8);return K.sonMetin;}
function kusEylem(k){const K=S.kusatma;
 if(k==='hucum')return kusHucum();
 if(k==='koc'){if((S.stok.kereste||0)<6||(S.stok.demir||0)<2)return 'Koçbaşı için 6 kereste ve 2 demir gerek.';S.stok.kereste-=6;S.stok.demir-=2;kusGun(2);K.sur=Math.max(0,K.sur-40);kazan('zanaat',8);kazan('muhendis',6);return 'İki gün çalıştın; demir başlıklı koçbaşı kapıyı dövüyor. Surlar %40 zayıfladı.';}
 if(k==='mancinik'){if(muhEf()<100)return 'Mancınık kurmak için mühendislik 100 ya da bir mühendis yoldaş gerek.';if((S.stok.kereste||0)<12||(S.stok.demir||0)<4)return 'Mancınık için 12 kereste ve 4 demir gerek.';const gn=Math.max(2,4-Math.floor(muhEf()/200)),az=Math.min(90,70+Math.floor(muhEf()/25));S.stok.kereste-=12;S.stok.demir-=4;kusGun(gn);K.sur=Math.max(0,K.sur-az);kazan('zanaat',8);kazan('muhendis',14);return `${gn} günde mancınığı kurdun; taşlar surları dövüyor. Surlar %${az} zayıfladı.`;}
 if(k==='top'){if(muhEf()<300)return 'Top dökmek için mühendislik 300 ya da usta (seviye 8+) bir mühendis yoldaş gerek.';if((S.stok.demir||0)<10||(S.stok.komur||0)<4)return 'Top için 10 demir ve 4 kömür gerek.';S.stok.demir-=10;S.stok.komur-=4;kusGun(Math.max(3,6-Math.floor(muhEf()/250)));K.sur=0;K.moral=clamp(K.moral-15,10,100);kazan('zanaat',10);kazan('muhendis',20);return 'Altı günde bir balyemez döktün. Gürleyen gülleler surda gedik açtı!';}
 if(k==='abluka'){if((erzakGun()||0)<10)return 'Abluka için en az 10 günlük erzak gerek.';kusGun(10);const k2=Math.round(K.garnizon*0.3);K.garnizon-=k2;K.moral=clamp(K.moral-25,10,100);return `On gün kaleyi kuşattın; yollar kapalı. Açlık ve hastalık ${k2} savunanı götürdü, moralleri çöküyor.`;}
 if(k==='siz'){if(K.sizdi)return null;K.sizdi=true;const ok=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');kusGun(1);if(ok){K.sur=0;K.moral=clamp(K.moral-20,10,100);kazan('izsurme',15);return 'Gece bir su yolundan içeri sızdınız; kapıyı içeriden açtınız! Surlar artık engel değil.';}const kb=askerKayip(Math.round(orduSay()*0.15));return `Sızma fark edildi; ${kb} asker oklara hedef oldu. (İz sürme 200 ya da iz sürücü yoldaş gerek.)`;}
 if(k==='rusvet'){if(K.rusvet)return null;K.rusvet=true;const u=K.garnizon*12;if(S.para<u)return `Rüşvet için ${u} akçe gerek.`;if(S.beceri.hitabet>=120){S.para-=u;K.sur=0;K.garnizon=Math.round(K.garnizon*0.5);kazan('hitabet',12);return `Kapı nöbetçilerinin ağası ${u} akçeye kapıyı açmaya razı oldu; savunanların yarısı da kaçtı.`;}S.para-=Math.round(u/2);return 'Aracı paranın yarısını alıp ortadan kayboldu. (Hitabet 120 gerek.)';}
 if(k==='teslim'){if(K.garnizon<orduSay()/3||K.moral<30){K.garnizon=0;return kusZafer();}K.moral=clamp(K.moral+5,10,100);return 'Elçin geri döndü: "Kale düşmez!" diye haykırdılar.';}
 if(k==='kaldir'){const sh=K.sehir;S.kusatma=null;return sh?'Kuşatmayı kaldırdın; ordun surlardan çekildi.':'Kuşatmayı kaldırıp şehre döndün. Görev hâlâ elinde.';}
 return null;}
function kusatmaHTML(){const K=S.kusatma;
 if(K.bitti)return `<div class="win"><h3>❖ ${K.zafer?'Kale düştü!':'Kuşatma başarısız'}</h3>${scene('savas')}<div class="tx"><p>${esc(K.sonMetin)}</p><div class="log">${K.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div><div class="chips"><button class="go" data-a="kusKapat">Devam et</button></div></div>`;
 const e=erzakGun();const sizOk=S.beceri.izsurme>=200||S.yoldas.some(y=>y.uzm==='izsurme');
 const op=[['hucum','🪜 Merdivenlerle hücum et',`Surlar ne kadar sağlamsa savunanlar o kadar güçlü (şu an ×${(1+K.sur/100).toFixed(1)}). Piyade surda daha iyi dövüşür.`],
  ['koc','🪵 Koçbaşı yap · 2 gün',`6 kereste, 2 demir. Surlar −%40. Sende ${S.stok.kereste||0} kereste, ${S.stok.demir||0} demir.`],
  ['mancinik','🏗 Mancınık kur · 4 gün',`12 kereste, 4 demir. Mühendislik 100 ya da mühendis yoldaş gerek (şu an ${muhEf()}). Mühendislik arttıkça daha hızlı ve güçlü.`],
  ['top','💣 Balyemez top dök · 6 gün',`10 demir, 4 kömür. Mühendislik 300 gerek (şu an ${muhEf()}). Surlar yerle bir.`],
  ['abluka','⛺ Abluka · 10 gün',`10 günlük erzak gerek (sende ${e||0}). Savunanların %30'u açlıktan düşer, moralleri çöker.`],
  ['siz','🌙 Gece gizlice sız',K.sizdi?'Bir kez denendi.':`İz sürme 200 ya da iz sürücü yoldaş gerek (${sizOk?'var':'yok'}). Başarırsan kapıyı içeriden açarsın.`],
  ['rusvet','💰 Nöbetçilere rüşvet ver',K.rusvet?'Bir kez denendi.':`${K.garnizon*12} akçe, hitabet 120.`],
  ['teslim','🏳 Teslim ol çağrısı yap','Savunan senin ordunun üçte birinden azsa ya da morali 30\'un altındaysa teslim olur.'],
  ['kaldir','↩ Kuşatmayı kaldır','Şehre dönersin; görev sürer.']];
 return `<div class="win"><h3>❖ Kuşatma · ${esc(K.ad)}</h3>${scene('savas')}<div class="sec">
 <div class="sk"><span>Surlar</span><span class="bar"><i style="width:${K.sur}%;background:var(--muted)"></i></span><b>${K.sur}</b></div>
 <div class="sk"><span>Savunan</span><span class="bar"><i style="width:${K.garnizon/K.ilk*100}%;background:var(--red)"></i></span><b>${K.garnizon}</b></div>
 <div class="sk"><span>Moralleri</span><span class="bar"><i style="width:${K.moral}%"></i></span><b>${K.moral}</b></div>
 <p class="note">Senin ordun ${orduSay()} kişi (güç ≈${Math.round(orduGucHam())}), moral ${Math.round(S.asker.moral)}, erzak ${e||0} gün · kuşatmanın ${K.gun}. günü.</p></div>
 ${sonHTML()}<div class="chips">${op.map(([k,a,n])=>`<button class="chip ${k==='kaldir'?'exit':''}" data-a="kus" data-k="${k}" ${(k==='siz'&&K.sizdi)||(k==='rusvet'&&K.rusvet)?'disabled':''}>${a}<small>${n}</small></button>`).join('')}</div>
 <div class="tx"><div class="log">${K.kayit.slice(0,4).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div></div>`;}
