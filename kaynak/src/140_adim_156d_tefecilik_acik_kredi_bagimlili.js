/* ===== ADIM 156d: tefecilik (açık kredi → bağımlılık → haciz), savunmasız şehir çekimi, Nizam paneli ===== */
(function(){
const TF=()=>{S.tf156=S.tf156||{kr:{},soh:0,sonHacz:-999,haczN:0,kac:{},log:[]};S.tf156.serm=S.tf156.serm||0;S.tf156.mek=S.tf156.mek||[];return S.tf156;};
const CAPK={kolay:3000,normal:4000,zor:5500,efsane:7000},FAIZ={kolay:0.03,normal:0.025,zor:0.02,efsane:0.015};
const zk=()=>(S&&S.zorluk)||'normal';
const cap=c=>CITY_EK[c].b*(CAPK[zk()]||4000);
const bag=c=>{const k=TF().kr[c];return k?k.borc/cap(c):0;};
const fk=n=>(typeof fmt==='function'?fmt(n):String(n));
const rnd1=Math.random;
const komsuDevlet=c=>{let best=null,bd=1e9;['osm','ven','alm','mos','kir','saf'].forEach(k=>{if(k===sahipOf(c))return;Object.keys(CITIES).forEach(x=>{if(sahipOf(x)!==k||(S.mulk&&S.mulk[x]))return;const d=Math.hypot(CITIES[x].x-CITIES[c].x,CITIES[x].y-CITIES[c].y);if(d<bd){bd=d;best=k;}});});return bd<=45?best:null;};
const haber=m=>{try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);akisEkle(m,'oyuncu');}catch(e){}};
/* --- eylemler --- */
function kredi(c,n,mek){const T=TF(),il=S.lordIliski[c]||0;
 if(sahipOf(c)==='oyuncu')return 'Bu şehir zaten senin.';if(T.soh>=5)return 'Tefeci diye anılıyorsun; lordlar kapıyı kapadı. Şöhret düşene dek kredi verilmez.';
 if(il<10&&n>500&&!mek)return 'Lord seni tanımıyor: ilk kredi en çok 500 akçe olabilir.';if((T.serm||0)<n)return 'Bankadaki tefecilik sermayen yetmiyor (önce bankaya sermaye yatır).';{const kk=T.kr[c];if(kk&&S.gun-kk.son<10)return `Lord yeni kredi için ${10-(S.gun-kk.son)} gün beklemeli.`;}
 const k=T.kr[c]=T.kr[c]||{borc:0,ilk:S.gun,son:S.gun};if(k.borc+n>cap(c)*1.6)return 'Lord bu kadar borç taşıyamaz; bu şehrin sınırı '+fk(Math.round(cap(c)*1.6))+' akçe.';
 T.serm-=n;k.borc+=n;k.son=S.gun;S.lordIliski[c]=Math.min(100,il+(mek?6:4));try{kazan('ticaret',4);}catch(e){}
 return `${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${fk(n)} akçeyi aldı. Toplam borcu ${fk(k.borc)} (sınırın %${Math.round(bag(c)*100)}'i). Faiz her ay işliyor.`;}
function tahsil(c){const T=TF(),k=T.kr[c];if(!k||k.borc<=0)return 'Alacak yok.';
 const oran=bag(c)>=1?0.15:0.35,al=Math.round(k.borc*oran);T.serm=(T.serm||0)+al;k.borc-=al;k.son=S.gun;T.soh=Math.min(10,T.soh+0.5);S.lordIliski[c]=Math.max(0,(S.lordIliski[c]||0)-8);
 return `${CITY_EK[c].lord} zorla ${fk(al)} akçe ödedi. Kalan borç ${fk(k.borc)}; para bankadaki sermayene döndü. İlişki −8, tefeci şöhreti +0.5.`;}
function hacizHaz(c){const T=TF(),k=T.kr[c];if(!k)return 'Bu lorda borç vermedin.';if(k.borc<cap(c))return 'Haciz için borç şehrin sınırına (%100) ulaşmalı.';if(S.gun-k.ilk<60)return `Borç yeterince eskimedi: ${60-(S.gun-k.ilk)} gün daha bekle (lord henüz sana muhtaç değil).`;
 if(S.gun-T.sonHacz<90)return `Lordlar seni izliyor; son hacizden ${90-(S.gun-T.sonHacz)} gün geçmeli.`;if(typeof nam==='function'&&nam()<1)return 'Haciz için en az “Tanınan” nam gerek.';return null;}
function haciz(c){const e=hacizHaz(c);if(e)return e;const T=TF(),eski=sahipOf(c),k=T.kr[c];
 S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip[c]='oyuncu';S.mulk[c]={garnizon:40,vergi:'orta',huzur:40,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[c].lord,tefeci:1};S.lordIliski[c]=60;
 try{lordUygula();}catch(e){}delete T.kr[c];delete T.kac[c];T.sonHacz=S.gun;T.haczN++;T.soh=Math.min(10,T.soh+2);
 try{diplo(eski).skor=Math.max(-100,(diplo(eski).skor||0)-3);}catch(e){}
 try{itibarEkle(Math.round(60*CITY_EK[c].b/(typeof namBolen==='function'?namBolen():1))+20);}catch(e){}
 try{hikayeKontrol();}catch(e){}
 const m=`📜 ${CITIES[c].ad} borcunu ödeyemedi; kadı hükmü ile şehir sana devredildi. Savaş yok, düşman yok; ama garnizon yalnız 40 er, halk tefeciye kızgın. Komşular 120 gün çekimser kalır; sonra zayıf şehre göz dikerler: bu sürede garnizonu güçlendir.`;haber(m);
 return m;}
/* --- aylık işleyiş --- */
const bankVar=()=>Object.keys((S.banka&&S.banka.bank)||{}).length>0;
function mektup(){const T=TF();
 T.mek=T.mek.filter(m=>{if(S.gun<=m.bit&&sahipOf(m.c)!=='oyuncu')return true;S.lordIliski[m.c]=Math.max(0,(S.lordIliski[m.c]||0)-1);return false;});
 if(!bankVar()||!T.aktif||T.serm<2000||T.mek.length>=4||T.soh>=5||rnd1()>0.9)return;
 const var_=Object.keys(CITIES).filter(c=>sahipOf(c)!=='oyuncu'&&!T.kac[c]&&!T.mek.some(m=>m.c===c)&&!(S.mulk&&S.mulk[c]));
 const w=var_.map(c=>{const b=bag(c);return T.kr[c]?(b<1?3:0.2):1;});let t=w.reduce((a,x)=>a+x,0)*rnd1(),c=var_[var_.length-1];for(let i=0;i<var_.length;i++){t-=w[i];if(t<=0){c=var_[i];break;}}
 if(!c)return;const mx=Math.max(0,Math.round(cap(c)*1.6-((T.kr[c]&&T.kr[c].borc)||0)));
 const op=[2000,5000,10000].filter(n=>n<=T.serm&&n<=mx&&n<=Math.max(2000,cap(c)*0.5));if(!op.length)return;const n=op[Math.floor(rnd1()*op.length)];
 T.mek.push({c,n,gun:S.gun,bit:S.gun+40});haber(`📨 ${CITY_EK[c].unvan} ${CITY_EK[c].lord} (${CITIES[c].ad}) bankana mektup yolladı: ${fk(n)} akçe borç istiyor. Bankanın Tefecilik bölümünde cevap ver.`);}
function ay(){const T=TF();const f=FAIZ[zk()]||0.025;try{mektup();}catch(e){}
 Object.keys(T.kr).forEach(c=>{const k=T.kr[c];if(sahipOf(c)==='oyuncu'){delete T.kr[c];return;}
  k.borc=Math.round(k.borc*(1+f));const b=bag(c);
  if(b>=0.5)S.lordIliski[c]=Math.min(80,(S.lordIliski[c]||0)+1);
  if(b>=1.3&&!T.kac[c]&&rnd1()<0.25){const kd=komsuDevlet(c);if(kd){T.kac[c]={bit:S.gun+20,k:kd};haber(`⚠ ${CITY_EK[c].lord} borç altında eziliyor; ${KUL_AD[kd]} himayesine sığınmayı düşünüyor. 20 gün içinde haczetmezsen ${CITIES[c].ad} onlara geçer, alacağın batar.`);}}});
 Object.keys(T.kac).forEach(c=>{const K=T.kac[c];if(S.gun<K.bit)return;delete T.kac[c];const k=T.kr[c];if(!k||sahipOf(c)==='oyuncu')return;
  const kd=K.k;S.sahip=S.sahip||{};S.sahip[c]=kd;delete T.kr[c];haber(`🏃 ${CITY_EK[c].lord}, ${ekTR(CITIES[c].ad,'yi')} ${ekTR(KUL_AD[kd],'ye')} bağladı; ${fk(k.borc)} akçelik alacağın battı.`);});
 if(T.soh>0)T.soh=Math.max(0,T.soh-0.6);
 if(T.soh>=5){Object.keys(CITIES).forEach(c=>{if(sahipOf(c)!=='oyuncu')S.lordIliski[c]=Math.max(0,(S.lordIliski[c]||0)-1);});}
 if(T.soh>=3){try{const K=krl();K.fak.ulm=Math.max(0,K.fak.ulm-1);}catch(e){}}
 /* savunmasız şehir komşuların iştahını kabartır */
 try{Object.keys(S.mulk||{}).forEach(c=>{const M=S.mulk[c];if(!M||M.kusat)return;const sv=mulkSavunma(c),th=mulkTehdit(c),r=sv/Math.max(1,th);if(r>=0.8)return;
  const p=Math.min(0.45,0.12+(0.8-r)*0.5);if(rnd1()<p){const kd=komsuDevlet(c);if(kd&&typeof krlKusatBasla==='function')krlKusatBasla(kd,c);}});}catch(e){}}
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'){if(S.gun%30===11)ay();else if(S.gun%7===3&&Math.random()<0.35)mektup();}}catch(e){if(window.console)console.error('tefeci156',e);}return r;};
/* --- arayüz: sarraf bölümü --- */
function tefHTML(c){if(sahipOf(c)==='oyuncu')return '';const T=TF(),k=T.kr[c],mes=!!S.aktif,il=S.lordIliski[c]||0;
 let h=`<div class="sec"><h4>🏦 Tefecilik · açık kredi</h4><p class="note">Lorda borç ver; faiz her ay işler (%${Math.round((FAIZ[zk()]||0.025)*1000)/10}). Borç şehrin sınırına varınca kadı hükmüyle şehri devralırsın: savaşsız, düşmansız. Ama şehir savunmasız gelir, lordlar “tefeci” der. Şöhretin: <b>${T.soh.toFixed(1)}/10</b>.</p>`;
 if(k){const b=bag(c),d=b<0.3?'rahat':b<0.7?'bağımlı':b<1?'sana muhtaç':'batık';
  h+=`<p class="note">${esc(CITY_EK[c].lord)}: borç <b>${fk(k.borc)}</b> / sınır ${fk(cap(c))} → <b>${d}</b> (%${Math.round(b*100)}).${T.kac[c]?` ⚠ Kaçıyor: ${T.kac[c].bit-S.gun} gün.`:''}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="tahsil" data-c="${c}" ${mes?'disabled':''}>💸 Borcu tahsil et<small>Borcun %${b>=1?15:35}'i nakit; ilişki −8, şöhret +0.5.</small></button><button class="chip" data-a="krl" data-t="t156" data-k="haciz" data-c="${c}" ${(mes||hacizHaz(c))?'disabled':''}>📜 Haciz: şehri devral<small>${hacizHaz(c)||'Borç sınıra ulaştı; savaşsız devralırsın (garnizon 25, huzur 35).'}</small></button></div>`;}
 h+=`<div class="chips">${[500,1500,4000].map(n=>`<button class="chip" data-a="krl" data-t="t156" data-k="kredi" data-c="${c}" data-n="${n}" ${(mes||S.para<n||(il<10&&n>500)||T.soh>=5)?'disabled':''}>🏦 ${n} akçe kredi<small>${(il<10&&n>500)?'Lord seni tanımıyor: önce 500’lük küçük kredi ver (ilişki 10 gerek).':T.soh>=5?'Şöhretin kötü; kapılar kapalı.':'Borç artar, bağımlılık büyür.'}</small></button>`).join('')}</div></div>`;return h;}
const _sc=sarrafChipHTML;sarrafChipHTML=function(c){let n='';return _sc.apply(this,arguments)+n;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='t156'){const d=b.dataset,c=d.c||S.sehir;let m=null;
  if(d.k==='kredi')m=kredi(c,+d.n);else if(d.k==='serm'){const T=TF();if(d.n==='cek'){const x=Math.floor(T.serm);S.para+=x;T.serm-=x;if(T.serm<2000)T.aktif=0;m=`📤 ${fk(x)} akçe sermayeden çekildi.`;}else{const x=+d.n;if(!bankVar())m='Önce kendi bankanı açmalısın.';else if(!T.aktif&&x<20000)m='Tefecilik işine en az 20.000 akçeyle başlanır.';else if(S.para<x)m='Yeterli akçen yok.';else{S.para-=x;T.serm+=x;if(T.serm>=20000)T.aktif=1;m=`🏦 ${fk(x)} akçe tefecilik sermayesine yattı. Lordlar borç için yazmaya başlayacak.`;}}}else if(d.k==='mekK'){const T=TF(),i=+d.i,M=T.mek[i];if(!M)m='Mektup geçersiz.';else{m=kredi(M.c,M.n,true);if(/aldı/.test(m))T.mek.splice(i,1);}}else if(d.k==='mekR'){const T=TF();T.mek.splice(+d.i,1);m='Mektubu cevapsız bıraktın.';}else if(d.k==='tahsil')m=tahsil(c);else if(d.k==='haciz')m=haciz(c);
  if(m){S.son={metin:m,chg:[]};kaydet();}render();return true;}
 return _kt.apply(this,arguments);};
/* --- Nizam paneli (Krallık › Güç altı) --- */
function nizamHTML(){const T=TF(),M=Object.keys(S.mulk||{}),y=S.yeralti||{},hz=T.sonHacz>-999?Math.max(0,90-(S.gun-T.sonHacz)):0;
 const al=Object.keys(T.kr).reduce((a,c)=>a+T.kr[c].borc,0),sav=M.filter(c=>{const r=mulkSavunma(c)/Math.max(1,mulkTehdit(c));return r<0.8;});
 const sat=(i,a,v,s)=>`<p class="note"><b>${i} ${a}:</b> ${v}<br><small>${s}</small></p>`;
 return `<div class="sec"><h4>⚖ Nizam · hangi yolun bedeli ne</h4>`
 +sat('⚔','Fetih',`${M.length} şehir elinde`,'Düşman kurar: koalisyon baskını, eski sahibin geri alma saldırısı, rüşvet ve garnizon masrafı. Karşılığı: hızlı toprak.')
 +sat('🏦','Tefecilik',`${Object.keys(T.kr).length} lord borçlu · alacak ${fk(al)} · şöhret ${T.soh.toFixed(1)}/10`,`Savaşsız şehir (haciz) ${hz?`· yeni haciz ${hz} gün sonra`:'· haciz hakkın hazır'}. Bedeli: şehir savunmasız gelir, ulema ve lordlar tefeciden hoşlanmaz, batık lord başka devlete kaçabilir.`)
 +sat('🕳','Yeraltı',`aranma ${Math.round(y.heat||0)}/100`,'Hızlı akçe ve çete gücü; aranma yükselince han, lordlar ve kadınlar yüz çevirir, rakip baronlar elçi yollar.')
 +sat('🏳','Devlet',S.devlet?esc(S.devlet.ad):'henüz kurulmadı','Meşruiyet, esnaf-ulema-ordu dengesi ve komşuların saygısı gerekir; kurmak sorumluluk getirir.')
 +sat('🛡','Savunmasız şehirler',sav.length?sav.map(c=>CITIES[c].ad).join(', '):'yok','Savunması tehdidin %80’inin altında kalan şehre komşu devletler kuşatma açar. Garnizon ve vali ile kapat.')
 +`</div>`;}
const _kh=krallikHTML;krallikHTML=function(){let h=_kh.apply(this,arguments);try{if((UI.krlSek||'ozet')==='guc'&&typeof h==='string'){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+nizamHTML()+h.slice(i);}}catch(e){}return h;};
function bankTefHTML(){const T=TF(),mes=!!S.aktif,al=Object.keys(T.kr);
 if(!bankVar())return `<div class="sec"><h4>🏦 Tefecilik</h4><p class="note">Tefecilik için önce <b>kendi bankanı</b> açmalısın (Nam: ${NAM[2].ad}). Banka açınca buraya en az 20.000 akçe sermaye yatırarak lordlara borç vermeye başlarsın.</p></div>`;
 let h=`<div class="sec"><h4>🏦 Tefecilik · bankanın kredi bölümü</h4><p class="note">Bankana <b>sermaye</b> yatır (başlamak için en az 20.000 akçe); lordlar mektup yollayıp borç ister. Kabul edersen borç verirsin, o lordla ilişkin düzelir (+6). Faiz her ay işler; borç şehrin sınırına varırsa kadı hükmüyle şehri devralırsın. Şöhretin: <b>${T.soh.toFixed(1)}/10</b>${T.soh>=5?' (kapılar kapalı)':''}.</p><p class="note">Sermayen: <b>${fk(Math.round(T.serm))} akçe</b></p><div class="chips">${[20000,50000,100000].map(n=>`<button class="chip" data-a="krl" data-t="t156" data-k="serm" data-n="${n}" ${S.para>=n&&!mes?'':'disabled'}>📥 ${fk(n)} yatır</button>`).join('')}${T.serm>0?`<button class="chip" data-a="krl" data-t="t156" data-k="serm" data-n="cek" ${mes?'disabled':''}>📤 Sermayeyi çek</button>`:''}</div></div>`;
 h+=`<div class="sec"><h4>📨 Gelen mektuplar</h4>${T.mek.length?T.mek.map((m,i)=>`<p class="note"><b>${esc(CITY_EK[m.c].unvan)} ${esc(CITY_EK[m.c].lord)}</b> (${CITIES[m.c].ad}): ${fk(m.n)} akçe borç istiyor · ${Math.max(0,m.bit-S.gun)} gün içinde cevap ver. İlişkin: ${S.lordIliski[m.c]||0}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="mekK" data-i="${i}" ${mes||T.serm<m.n?'disabled':''}>✅ Borç ver · ${fk(m.n)}${T.serm<m.n?'<small>Sermaye yetmiyor.</small>':''}</button><button class="chip" data-a="krl" data-t="t156" data-k="mekR" data-i="${i}" ${mes?'disabled':''}>✖ Reddet</button></div>`).join(''):`<p class="note">${!T.aktif?'Mektup gelmesi için en az 20.000 akçe sermaye yatır.':T.serm<2000?'Sermayen çok azaldı; mektup için daha fazla yatır.':'Şimdilik bekleyen mektup yok; lordlar aylık yazar.'}</p>`}</div>`;
 if(al.length)h+=`<div class="sec"><h4>📒 Borçlu lordlar</h4>${al.map(c=>{const k=T.kr[c],b=bag(c),d=b<0.3?'rahat':b<0.7?'bağımlı':b<1?'sana muhtaç':'batık',hz=hacizHaz(c);return `<p class="note"><b>${esc(CITY_EK[c].lord)}</b> (${CITIES[c].ad}): borç ${fk(k.borc)} / sınır ${fk(cap(c))} → <b>${d}</b> %${Math.round(b*100)}${T.kac[c]?` ⚠ kaçıyor: ${T.kac[c].bit-S.gun} gün`:''}</p><div class="chips"><button class="chip" data-a="krl" data-t="t156" data-k="tahsil" data-c="${c}" ${mes?'disabled':''}>💸 Tahsil<small>%${b>=1?15:35}, ilişki −8</small></button><button class="chip" data-a="krl" data-t="t156" data-k="haciz" data-c="${c}" ${mes||hz?'disabled':''}>📜 Haciz<small>${hz||'Şehri devral (garnizon 40).'}</small></button></div>`;}).join('')}</div>`;
 return h;}
PANEL_EK.push({k:'banka',yer:'son',f:()=>bankTefHTML()});
window.__tf156={bankTefHTML,mektup,TF,kredi,tahsil,haciz,hacizHaz,ay,cap,bag,nizamHTML,tefHTML};
})();
