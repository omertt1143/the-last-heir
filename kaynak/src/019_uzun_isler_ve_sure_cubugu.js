/* ================= UZUN İŞLER VE SÜRE ÇUBUĞU ================= */
function isBaslat(o){S.aktif=Object.assign({p:0,gecen:0,durdu:false,prev:snap()},o);S.son=null;kaydet();render();zamanla();}
function zamanla(){clearInterval(TICK);if(!S||!S.aktif||S.aktif.durdu)return;TICK=setInterval(adim,100);}
function bitir(){const a=S.aktif;S.aktif=null;let m='';
 if(a.tur==='yol'){S.say=S.say||{};S.say.yol=(S.say.yol||0)+1;if(a.yer&&YER[a.yer]){const gg=gunNokta(YER[a.yer],CITIES[a.to]);for(let i=0;i<gg;i++)gunIsle();}if(UI.harOto){UI.harZoom=1;UI.harOto=false;}S.sehir=a.to;S.mod='sehir';S.panel=null;S.hedef=null;S.mekan='Şehir kapısı';const bx=kazan('binicilik',Math.ceil(a.gun/2)*3);
  m=a.yer&&YER[a.yer]?`${YER[a.yer].ad} ardında kaldı; ${ekle(CITIES[a.to].ad,'ye')} döndün.`:`${ekle(CITIES[a.to].ad,'ye')} vardın. ${a.gun} gün yol gittin.`;gunlukYaz(m);}
 else if(a.tur==='kilic'){const t=a.silah||'kilic',w={t,q:silahKalite(t,a.maden),m:a.maden||undefined};S.yeniSilah=w;kazan('zanaat',20+Math.round(SILAHLAR[t].zor/20));m=`${SILAHLAR[t].gun} gün örsün başındaydın. ${silahAd(w)} hazır. Bu şehirde ≈${silahFiyat(S.sehir,w)} akçe eder.`;}
 else if(a.tur==='calis'){const u=gundelik();S.para+=u;kazan('zanaat',5);m=`Bir gün boyunca bir ustanın yanında ter döktün ve ${u} akçe kazandın.`;}
 else if(a.tur==='oku'){m=kitapBitir(a.kitap);}
 else if(a.tur==='dinlen'){S.say=S.say||{};S.say.dinlen=(S.say.dinlen||0)+1;enerjiYenile(75);S.can=Math.min(100,(S.can??100)+25);m=`Handa bir gün dinlendin. Çarşıdaki fiyatlar biraz değişti.`;if(!S.ruyaGoruldu&&(S.itibar||0)>=60){S.ruyaGoruldu=true;S.ruya={asama:0};m='Han odasında gözlerin kapandı; derin, tuhaf bir uykuya daldın…';}else if(S.ruyaGoruldu&&Math.random()<0.06&&(S.gun-(S.ruyaGun||-99))>=10){S.ruyaGun=S.gun;S.ruya={tip:rastgeleRuya()};m='Gece yine bir rüya gördün…';}if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral+2,0,100);}
 S.son={metin:m,chg:fark(a.prev)};kaydet();render();
}
function karsilasma(){
 S.misillemeSavas=false;
 if(!(S.aktif&&S.aktif.deniz)&&(S.husumet||0)>=8&&Math.random()<Math.min(0.4,S.husumet/220)){const ord=orduSay(),ad=rnd(haydutAdlar());S.misillemeSavas=true;S.enc={tip:'haydut',ad:ad+' ve dostları',sayi:Math.max(8,Math.round(ord*0.7)+Math.round(S.husumet/4)),metin:`Öldürdüğün adamların dostları yolunu kesti: "Kanları yerde kalmayacak!" ${ad} intikam için pusu kurmuş.`};return true;}
 if(S.aktif&&S.aktif.deniz){if(Math.random()<0.15){const ord=orduSay();S.enc={tip:'haydut',ad:rnd(['Cezayirli korsan reisi','Maltız korsan','Uskok korsan reisi','Kara Hasan Reis']),sayi:Math.max(10,Math.round(ord*0.6)+8),metin:'Ufukta kara yelkenler! Korsan kadırgası gemine yanaşıyor; kancalar atıldı, güvertede kılıçlar çekildi.'};return true;}return false;}
 if(intikamYolda()){const ord=orduSay();S.enc={tip:'haydut',ad:CETE.reis,sayi:Math.max(25,Math.round(ord*0.9)+10),intikam:true,metin:`Kollarında kızıl akrep dövmeleri... ${CETE.ad} çetesi! Önlerinde, ailenin katili ${CETE.reis} sırıtıyor: "Bir yetim daha mı? Ananın yanına sen de gidersin."`};izKazan();return true;}
 const gq=S.gorevler.find(x=>x.tur==='haydut'&&x.yol.includes(S.aktif.from)&&x.yol.includes(S.aktif.to));
 if(gq){const ad=rnd(haydutAdlar());S.enc={tip:'haydut',ad,sayi:gq.sayi,metin:`Aradığın çete bu! ${ad} ve ${gq.sayi} adamı yolu kesmiş.`};izKazan();return true;}
 const korkutur=nam()>=2&&S.asker.sayi>=25;const ord=orduSay();
 const olas=(korkutur?0.14:(S.yoldas.some(y=>y.uzm==='izsurme')?0.13:0.2))+(yolHaydutlu(S.aktif.from,S.aktif.to)?0.1:0);
 if(Math.random()>=olas)return false;
 if(Math.random()<(korkutur?0.5:0.6)){const ad=rnd(haydutAdlar()),sayi=Math.max([4,6,8,10,12,14][nam()]+Math.floor(Math.random()*[9,14,22,24,26,28][nam()]),Math.round(ord*(korkutur?0.8+Math.random()*0.5:0.4+Math.random()*0.6)));
  S.enc={tip:'haydut',ad,sayi,metin:`${ad} ve ${sayi} adamı yolu kesmiş. "Harçlık bırakın, yoksa kanınız dökülür!"`};}
 else{const v=rnd(['kervan','yarali','koylu']);
  if(v==='kervan')S.enc={tip:'olay',v,metin:'Yol üstünde bir kervanın arabası çamura saplanmış; tüccarlar yardım istiyor.',secenek:[['yardim','🤝 Yardım et · 1 gün','İtibar ve hitabet; bir gün kaybedersin.'],['sohbet','🗣 Tüccarlarla sohbet et','Başka şehirlerden haber alırsın.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};
  else if(v==='yarali')S.enc={tip:'olay',v,metin:'Yol kenarında yaralı bir sipahi oturuyor; atı kaçmış, birliğinden ayrı düşmüş.',secenek:[['sar','🩹 Yarasını sar, yanına al','Ordu sınırın elveriyorsa sana katılır.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};
  else S.enc={tip:'olay',v,metin:'Bir köylü yol kenarında elindeki çuvalları ucuza satmak istiyor: "Hasat bol geldi, pazara yetiştiremem."',secenek:[['al','🌾 3 çuval buğday al · 9 akçe','Erzak için işe yarar.'],['gec','➡ Yoluna devam et','Hiçbir şey değişmez.']]};}
 izKazan();return true;
}
function izKazan(){kazan('izsurme',6);}
