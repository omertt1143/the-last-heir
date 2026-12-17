/* ================= ADIM 30: İLTİZAM, SARRAFLIK, VAKIF, ZAFER YOLLARI, ZORLUK ================= */
/* ---- zorluk ---- */
const ZORLUK={kolay:{ad:'Kolay',i:'🌱',itibar:1.5,dusman:0.8,marj:0.7,risk:0.6,m:'İtibar hızlı gelir, düşmanlar zayıf, pazar dostça.'},normal:{ad:'Normal',i:'⚖',itibar:1,dusman:1,marj:1,risk:1,m:'Tasarlandığı gibi.'},zor:{ad:'Zor',i:'🔥',itibar:0.75,dusman:1.2,marj:1.25,risk:1.4,m:'İtibar yavaş, düşmanlar kalabalık, tüccarlar açgözlü.'},efsane:{ad:'Efsane',i:'💀',itibar:0.55,dusman:1.4,marj:1.5,risk:1.8,m:'Gerçek bir 16. yüzyıl: acımasız ve yavaş.'}};
const Z=()=>ZORLUK[(S&&S.zorluk)||'normal']||ZORLUK.normal;
/* ---- iltizam: bir şehrin bir yıllık vergisini peşin satın al ---- */
const iltizamBedel=c=>Math.round(CITY_EK[c].b*1400*(1+Math.max(0,yilNow()-(S.yil0||1550))/60));
function iltizamUygun(c){return ['osm','saf','kir'].includes(sahipOf(c))&&sahipOf(c)!=='oyuncu';}
function iltizamAl(c){S.iltizam=S.iltizam||[];if(!iltizamUygun(c)||S.iltizam.some(x=>x.sehir===c)||nam()<1)return null;const f=iltizamBedel(c);if(S.para<f)return null;
 S.para-=f;S.iltizam.push({sehir:c,bedel:f,bas:S.gun,top:0,sahip:sahipOf(c)});kazan('siyaset',10);gunlukYaz(`${CITIES[c].ad} iltizamını ${f} akçeye aldın.`);
 return `Kadı huzurunda mukataa defterine adın yazıldı: ${ekle(CITIES[c].ad,'in')} bir yıllık vergisi senin. Mültezimler her hafta toplayıp getirecek.`;}
function iltizamGun(){const L=S.iltizam||[];if(!L.length||S.gun%7)return;let top=0;
 for(let i=L.length-1;i>=0;i--){const I=L[i];if(sahipOf(I.sehir)!==I.sahip){L.splice(i,1);const m=`📜 ${CITIES[I.sehir].ad} el değiştirdi; iltizamın geçersiz kaldı.`;gunlukYaz(m);toast(m);continue;}
  const sok=(S.sok||[]).some(s=>s.c===I.sehir&&s.g==='bugday');const g=Math.round(I.bedel/52*1.5*(0.98+S.beceri.siyaset/900+S.beceri.ticaret/2500)*(sok?0.6:1)/Z().risk**0.25);S.para+=g;I.top+=g;top+=g;
  if(S.gun-I.bas>=364){L.splice(i,1);const m=`📜 ${CITIES[I.sehir].ad} iltizamı bitti: ${I.bedel} akçe verdin, ${I.top} akçe topladın (${isaret(I.top-I.bedel)}).`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}}
 if(top){S.raporlar.unshift({gun:S.gun,m:`📜 İltizam tahsilatı: +${top} akçe`});S.raporlar=S.raporlar.slice(0,14);}}
/* ---- sarraflık: lordlara faizle borç ---- */
const faizOrani=()=>0.12+S.beceri.ticaret/2500;
function borcVer(c,n){S.alacak=S.alacak||[];if(sahipOf(c)==='oyuncu'||S.para<n||S.alacak.some(a=>a.sehir===c)||(S.lordIliski[c]||0)<10)return null;
 S.para-=n;S.alacak.push({sehir:c,lord:CITY_EK[c].lord,ana:n,faiz:Math.round(n*faizOrani()),vade:S.gun+90});S.lordIliski[c]=clamp((S.lordIliski[c]||0)+6,0,100);kazan('ticaret',6);
 return `${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${n} akçeyi aldı; 90 gün sonra ${n+Math.round(n*faizOrani())} akçe olarak geri ödeyecek. "Bu iyiliği unutmam."`;}
function alacakGun(){const L=S.alacak||[];for(let i=L.length-1;i>=0;i--){const A=L[i];if(S.gun<A.vade)continue;L.splice(i,1);
 const ayni=CITY_EK[A.sehir].lord===A.lord&&sahipOf(A.sehir)!=='oyuncu';
 if(ayni){S.para+=A.ana+A.faiz;itibarEkle(Math.max(1,Math.round(8/namBolen())));const m=`💰 ${A.lord} borcunu ödedi: ${A.ana+A.faiz} akçe (faiz ${A.faiz}).`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m);}
 else{const g=Math.round(A.ana*0.5);S.para+=g;const m=`💸 ${A.lord} artık ${CITIES[A.sehir].ad} lordu değil; mirasçılar borcun ancak yarısını (${g} akçe) ödedi.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}}}
function sarrafChipHTML(c){if(sahipOf(c)==='oyuncu')return '';const mesgul=!!S.aktif,il=S.lordIliski[c]||0,var_=(S.alacak||[]).find(a=>a.sehir===c);
 let h=var_?`<p class="note">💰 ${var_.lord} sana ${var_.ana+var_.faiz} akçe borçlu; vade ${var_.vade-S.gun} gün sonra.</p>`:[500,1500,4000].map(n=>`<button class="chip" data-a="borcVer" data-n="${n}" ${S.para>=n&&il>=10&&!mesgul?'':'disabled'}>💰 Lorda ${n} akçe borç ver<small>${il<10?'Lord seni tanımıyor (ilişki 10 gerek).':`90 gün sonra %${Math.round(faizOrani()*100)} faizle döner; ilişki +6. Lord ölür ya da şehir düşerse yarısı döner.`}</small></button>`).join('');
 if(iltizamUygun(c)){const I=(S.iltizam||[]).find(x=>x.sehir===c),f=iltizamBedel(c);h+=I?`<p class="note">📜 İltizam sende: ${364-(S.gun-I.bas)} gün kaldı, şimdiye dek ${I.top}/${I.bedel} akçe toplandı.</p>`:`<button class="chip" data-a="iltizam" ${S.para>=f&&nam()>=1&&!mesgul?'':'disabled'}>📜 Şehrin iltizamını al · ${f} akçe<small>Bir yıllık vergiyi peşin alırsın, mültezimler her hafta toplar. Siyaset ve ticaret becerin kârı belirler (şu an beklenen ≈${Math.round(f*(0.98+S.beceri.siyaset/900+S.beceri.ticaret/2500))}). Veba ya da şehir el değiştirirse zarar edersin.${nam()<1?' Nam Tanınan gerek.':''}</small></button>`;}
 return h;}
/* ---- vakıf eserleri ---- */
const VAKIF={cesme:{ad:'Çeşme',b:300,it:20,h:2},kopru:{ad:'Köprü',b:900,it:60,h:3},medrese:{ad:'Medrese',b:2000,it:140,h:4},imaret:{ad:'İmaret (aşevi)',b:2500,it:180,h:6},cami:{ad:'Cami / kilise',b:5000,it:400,h:8},
 /* 162: geç oyun için büyük hayır eserleri (100 yıllık simülasyonda paranın harcanacak yeri azdı) */
 hamam:{ad:'Hamam',b:15000,it:900,h:10},kervansaray:{ad:'Kervansaray',b:40000,it:2000,h:14},kulliye:{ad:'Külliye',b:120000,it:6000,h:30,sart:'cami'}};
function vakifKur(c,k){S.vakif=S.vakif||{};const V=VAKIF[k];if(!V||S.para<V.b)return null;S.vakif[c]=S.vakif[c]||[];if(S.vakif[c].includes(k))return null;if(V.sart&&!S.vakif[c].includes(V.sart)){toast(`Önce bu şehirde ${VAKIF[V.sart].ad} yaptırmalısın.`);return null;}
 S.para-=V.b;S.vakif[c].push(k);itibarEkle(Math.round(V.it/Math.sqrt(namBolen())));if(S.mulk&&S.mulk[c])S.mulk[c].huzur=clamp(S.mulk[c].huzur+V.h*3,0,100);S.lordIliski[c]=clamp((S.lordIliski[c]||0)+V.h,0,100);
 const m=`🏛 ${S.ad}, ${ekle(CITIES[c].ad,'da')} bir ${V.ad.toLowerCase()} yaptırdı; halk dualar ediyor.`;akisEkle(m,'oyuncu');gunlukYaz(m);hikayeKontrol();zaferKontrol();return m;}
function vakifGun(){if(S.gun%30||!S.vakif)return;let n=0;Object.keys(S.vakif).forEach(c=>S.vakif[c].forEach(k=>{n+=VAKIF[k].h;if(S.mulk&&S.mulk[c])S.mulk[c].huzur=clamp(S.mulk[c].huzur+1,0,100);}));if(n)itibarEkle(Math.max(1,Math.round(n/namBolen())));}
function vakifHTML(c){const mesgul=!!S.aktif,var_=(S.vakif&&S.vakif[c])||[];
 return `<div class="sec"><h4>🏛 Vakıf eserleri</h4><p class="note">Hayır için yaptırdığın eserler kalıcıdır: bir kerelik büyük itibar, her ay biraz daha; şehrin huzuru ve lordla ilişkin artar. Şehir görünümünde de durur.${var_.length?' Burada yaptırdıkların: '+var_.map(k=>VAKIF[k].ad).join(', ')+'.':''}</p></div><div class="chips tilegrid">${Object.keys(VAKIF).filter(k=>!var_.includes(k)).map(k=>`<button class="chip" data-a="vakif" data-k="${k}" ${S.para>=VAKIF[k].b&&!mesgul&&!(VAKIF[k].sart&&!var_.includes(VAKIF[k].sart))?'':'disabled'}>🏛 ${VAKIF[k].ad} · ${fmt(VAKIF[k].b)}<small>${VAKIF[k].sart&&!var_.includes(VAKIF[k].sart)?'Önce '+VAKIF[VAKIF[k].sart].ad+' yaptır. ':''}İtibar +${Math.round(VAKIF[k].it/Math.sqrt(namBolen()))}, her ay +${VAKIF[k].h}.</small></button>`).join('')}</div>`;}
/* ---- servet ve zafer yolları ---- */
function servet(){let t=S.para;(S.emlak||[]).forEach(e=>t+=emlakBedel(e.tur,e.sehir)*e.lvl*0.6);(S.kervanlar||[]).forEach(k=>t+=KERVAN_BEDEL*0.6);S.atolyeler.forEach(()=>t+=400);Object.keys(S.vakif||{}).forEach(c=>S.vakif[c].forEach(k=>t+=VAKIF[k].b*0.5));(S.alacak||[]).forEach(a=>t+=a.ana);Object.values((S.tf156&&S.tf156.kr)||{}).forEach(k=>t+=k.borc*0.7);mulkler().forEach(c=>t+=CITY_EK[c].b*3000);return Math.round(t);}
const ZAFER_SERVET_T={kolay:200000,normal:600000,zor:1000000,efsane:2000000};const ZS=()=>ZAFER_SERVET_T[(S&&S.zorluk)||'normal']||600000;
function vezirUygun(c){return sahipOf(c)!=='oyuncu'&&CITY_EK[c].b>=3&&S.hizmet&&sahipOf(S.hizmet.lord)===sahipOf(c)&&S.hizmet.tur!=='parali';}
function vezirSart(c){const il=S.lordIliski[c]||0;return {siyaset:S.beceri.siyaset>=500,nam:nam()>=4,iliski:il>=80,vakif:Object.values(S.vakif||{}).reduce((a,l)=>a+l.length,0)>=3};}
function zaferKontrol(){if(!S)return;S.zaferler=S.zaferler||{};if(S.zaferler.fetih==null&&mulkler().length>=22)S.zaferler.fetih=S.gun;
 if(S.zaferler.servet==null&&servet()>=ZS()){S.zaferler.servet=S.gun;S.hikayeKart={baslik:'Ekonomik zafer · Dünyanın en zengini',satir:['Fuggerler sana borç için mektup yazıyor; Medicilerin kâtibi kapında bekliyor.',`Servetin ${fmt(servet())} akçeyi aştı. Krallar savaş açmadan önce senin keseni soruyor.`,'Rüyadaki yaşlı adam gülümsedi: “Kılıçla değil, terazinle aldın dünyayı.”'],odul:'🏆 Ekonomik zafer kazanıldı. Oynamaya devam edebilirsin.',dugme:'Devam et',son:true};}
 }
function vezirOl(c){const s=vezirSart(c);if(!vezirUygun(c)||!Object.values(s).every(Boolean))return null;S.zaferler=S.zaferler||{};S.zaferler.siyaset=S.gun;S.vezir={sehir:c,gun:S.gun};
 const f=KUL_AD[sahipOf(c)];itibarEkle(500);S.hikayeKart={baslik:'Siyasi zafer · '+({osm:'Sadrazam',saf:'Vekil-i saltanat',mos:'Boyar dumasının başı',alm:'İmparatorluk şansölyesi',fra:'Kralın baş danışmanı',leh:'Büyük kansler',ven:'Doge',ita:'Dükalığın naibi',kir:'Kalgay'}[sahipOf(c)]||'Başvezir'),satir:[`${CITY_EK[c].unvan} ${CITY_EK[c].lord} seni divana çağırdı. ${f} hükümdarı mührü senin eline verdi.`,'Artık savaşlar senin kaleminle açılıp kapanacak; tahtın gölgesi sensin.','Rüyadaki yaşlı adam fısıldadı: “Tahta oturmadın; ama taht senin gölgende duruyor.”'],odul:'🏆 Siyasi zafer kazanıldı. Oynamaya devam edebilirsin.',dugme:'Devam et',son:true};
 akisEkle(`🏛 ${S.ad} ${f} devletinin en yüksek makamına getirildi!`,'oyuncu');return 'Mühür artık sende.';}
function vezirChipHTML(c){if(!vezirUygun(c)||(S.zaferler||{}).siyaset)return '';const s=vezirSart(c),ok=Object.values(s).every(Boolean);
 return `<button class="chip savasac" data-a="vezirOl" ${ok&&!S.aktif?'':'disabled'}>🏛 Devletin en yüksek makamına aday ol<small>Siyaset 500 ${s.siyaset?'✓':'✗'} · nam Şanlı ${s.nam?'✓':'✗'} · lordla ilişki 80 ${s.iliski?'✓':'✗'} · 3 vakıf eseri ${s.vakif?'✓':'✗'}</small></button>`;}
function zaferYollariHTML(){const z=S.zaferler||{},n=mulkler().length,sv=servet(),cap=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=3);
 return `<h4>🏆 Zafer yolları</h4><p class="note">Oyunu üç yoldan kazanabilirsin; biri yeter, istersen hepsini dene.</p>
 ${statSatir('⚔ Fetih: 22 şehir',n,22,'#b3261e')}${z.fetih?'<p class="note">✅ Kazanıldı</p>':''}
 ${statSatir('💰 Servet: '+fmt(ZS())+' akçe',sv,ZS(),'#e8c25a')}${z.servet?'<p class="note">✅ Kazanıldı</p>':`<p class="note">Servetin: para + mülkler + kervanlar + atölyeler + vakıflar + alacaklar + şehirler ≈ ${fmt(sv)} akçe.</p>`}
 <div class="sk"><span>🏛 Siyaset: başvezirlik</span><span class="bar"><i style="width:${Math.min(100,S.beceri.siyaset/5)}%;background:#6a8ad0"></i></span><b>${z.siyaset?'✓':S.beceri.siyaset}</b></div><p class="note">${z.siyaset?'✅ Kazanıldı':`Bir büyük devletin hizmetine (tımar ya da vasallık) gir; başkentindeki lord salonunda aday ol. Şartlar: siyaset 500, nam Şanlı, lordla ilişki 80, 3 vakıf eseri.`}</p>`;}
