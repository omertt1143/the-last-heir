/* ================= GÖREVLER ================= */
function komsular(c){return ROADS.filter(r=>r.includes(c)).map(r=>r[0]===c?r[1]:r[0]);}
function isUret(c){const l=[];const id=()=>'g'+S.gun+'_'+Math.floor(Math.random()*1e6);
 /* 1) mal getir: bu şehirde pahalı olan bir mal */
 const pah=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat!=='hayvan'&&MALLAR[g].b<=60).sort((a,b)=>fiyat(c,b)/MALLAR[b].b-fiyat(c,a)/MALLAR[a].b);
 if(pah.length){const g=pah[Math.floor(Math.random()*3)];const n=MALLAR[g].b>=30?3:MALLAR[g].b>=12?6:10;
  l.push({id:id(),tur:'mal',veren:rnd(kulIsim(c).t),sehir:c,g,n,odul:Math.round(n*MALLAR[g].b*1.7),itibar:15,sure:20,metin:`${n} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} getir; bu şehirde bulunmuyor.`});}
 /* 2) mektup götür */
 const h=rnd(Object.keys(CITIES).filter(x=>x!==c));const gs=gunSayisi(c,h);
 l.push({id:id(),tur:'mektup',veren:rnd(kulIsim(c).t),sehir:c,hedef:h,odul:12+gs*5,itibar:8,sure:gs*2+6,metin:`Mühürlü bir mektubu ${ekle(CITIES[h].ad,'deki')} ortağına götür.`});
 /* 3) yol haydutları (lordun işi) */
 const k=rnd(komsular(c));
 l.push({id:id(),tur:'haydut',veren:CITY_EK[c].unvan+' '+CITY_EK[c].lord,sehir:c,yol:[c,k],sayi:Math.max(15+Math.floor(Math.random()*20),Math.round(orduSay()*0.8)),odul:90+Math.floor(Math.random()*60),itibar:40,sure:25,metin:`${CITIES[c].ad}–${CITIES[k].ad} yolundaki çeteyi dağıt. Yolda karşına çıkacaklar.`});
 if(nam()>=2){const asi=rnd(kulIsim(c).s),gz=Math.max(30,Math.round(orduSay()*0.7));l.push({id:id(),tur:'kale',veren:CITY_EK[c].unvan+' '+CITY_EK[c].lord,sehir:c,kale:ekle(asi,'in')+' kalesi',garnizon:gz,odul:300+gz*4,itibar:120,sure:40,metin:`${asi} kalesine kapanıp vergi vermiyor; kaleyi kuşatıp al. Şehir kapısından kuşatmaya çıkılır.`});}
 return l;}
function isListesi(c){const I=S.isler[c];if(!I||S.gun-I.gun>=7){S.isler[c]={gun:S.gun,liste:isUret(c)};}return S.isler[c].liste.filter(x=>!S.gorevler.some(g=>g.id===x.id));}
function gorevKabul(id){const c=S.sehir;const g=isListesi(c).find(x=>x.id===id);if(!g||S.gorevler.length>=MAX_GOREV)return null;
 const y=Object.assign({},g,{son:S.gun+g.sure,bas:S.gun});S.gorevler.push(y);S.isler[c].liste=S.isler[c].liste.filter(x=>x.id!==id);
 gunlukYaz('Görev aldın: '+y.metin);return `${y.veren} ile anlaştın: ${y.metin} Ödül ${y.odul} akçe, süre ${y.sure} gün.`;}
function gorevBitir(g,m){if(g.tur==='haydut'&&S.hizmet&&S.hizmet.lord===g.sehir)g.odul=Math.round(g.odul*1.5);S.para+=g.odul;itibarEkle(g.itibar);if(g.tur==='haydut')S.lordIliski[g.sehir]=clamp((S.lordIliski[g.sehir]||0)+8,0,100);
 S.gorevler=S.gorevler.filter(x=>x.id!==g.id);gunlukYaz('Görev tamam: '+g.metin);return m+` ${g.odul} akçe ödül aldın.`;}
function teslimEdilebilir(){const c=S.sehir;return S.gorevler.filter(g=>(g.tur==='mal'&&g.sehir===c&&(S.stok[g.g]||0)>=g.n)||(g.tur==='mektup'&&g.hedef===c));}
function gorevTeslim(id){const g=S.gorevler.find(x=>x.id===id);if(!g)return null;
 if(g.tur==='mal'){if((S.stok[g.g]||0)<g.n)return null;S.stok[g.g]-=g.n;const m=S.maliyet[g.g];if(m&&m.a>0){const o=m.t/m.a;m.a=Math.max(0,m.a-g.n);m.t=Math.max(0,m.t-o*g.n);}kazan('ticaret',10);return gorevBitir(g,`${g.veren} malları saydı, memnun kaldı.`);}
 if(g.tur==='mektup'){kazan('hitabet',5);return gorevBitir(g,'Mektubu ortağa teslim ettin; mührü sağlam.');}
 return null;}
function gorevSure(){S.gorevler.filter(g=>S.gun>g.son).forEach(g=>{itibarEkle(5*(-2));gunlukYaz('Görev süresi doldu: '+g.metin);toast('Görev başarısız: süre doldu');});S.gorevler=S.gorevler.filter(g=>S.gun<=g.son);}
function hayduttanZafer(){S.husumet=clamp((S.husumet||0)+(S.misillemeSavas?-12:4),0,100);S.misillemeSavas=false;S.say=S.say||{};S.say.haydut=(S.say.haydut||0)+1;yoldasXP(8);const a=S.aktif;if(!a)return '';const g=S.gorevler.find(x=>x.tur==='haydut'&&x.yol.includes(a.from)&&x.yol.includes(a.to));return (g?' '+gorevBitir(g,`${g.veren} için yolu temizledin.`):'')+intikamZafer()+kampGanimet();}
function gorevMetni(g){const kalan=g.son-S.gun;let d='';
 if(g.tur==='mal')d=`${ik(g.g)} ${CITIES[g.sehir].ad} hanına ${g.n} ${MALLAR[g.g].ad.toLowerCase()} getir (sende ${S.stok[g.g]||0})`;
 else if(g.tur==='mektup')d=`✉ Mektubu ${CITIES[g.hedef].ad} hanına götür`;
 else if(g.tur==='kale')d=`🏰 ${g.kale} (${CITIES[g.sehir].ad} kapısından kuşatmaya çık)`;
 else d=`⚔ ${CITIES[g.yol[0]].ad}–${CITIES[g.yol[1]].ad} yolundaki çeteyi dağıt`;
 return `${d} · ödül ${g.odul} · <span style="color:${kalan<=3?'var(--red)':'var(--muted)'}">${kalan} gün kaldı</span>`;}
