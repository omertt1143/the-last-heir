/* ===== ADIM 58: KRALLIĞIM (divan, savaş, diplomasi, vasallık, hanedan) ===== */
const KRL_FAK={ord:{ad:'Ordu ağaları',i:'⚔'},tuc:{ad:'Esnaf ve tüccar',i:'⚖'},ulm:{ad:'Ulema',i:'🕌'}};
const KRL_FERMAN={
 serbest:{ad:'Serbest pazar',i:'🛒',not:'Gelir +%12. Tüccar sevinir, ulema söylenir.',f:{tuc:2,ulm:-1},mal:0},
 sefer:{ad:'Seferberlik',i:'🥁',not:'Savunma +%15, garnizon gideri −%30. Ordu sevinir; huzur haftada −1.',f:{ord:2,tuc:-1},mal:0},
 vakif:{ad:'Vakıf ve medrese',i:'🕌',not:'Haftada 40 akçe. Huzur +1. Ulema sevinir.',f:{ulm:3},mal:40},
 adalet:{ad:'Adalet fermanı',i:'📜',not:'Huzur haftada +2, gelir −%8. Ordu ağaları homurdanır.',f:{ord:-1,ulm:1},mal:0},
 agir:{ad:'Ağır haraç',i:'💰',not:'Gelir +%15, huzur haftada −2. Herkes biraz küser.',f:{ord:-1,tuc:-1,ulm:-1},mal:0}};
function krl(){if(!S.krl)S.krl={fak:{ord:50,tuc:50,ulm:50},ferman:{},tac:false,varis:null,edu:0,talep:null,gunTalep:S.gun};return S.krl;}
function diplo(k){S.diplo=S.diplo||{};return S.diplo[k]=S.diplo[k]||{d:'baris',il:0,skor:0,bas:0,haraci:0,haraciBit:0,vasal:false,akraba:false,ittifak:false,ateskeBit:0,hediye:-99};}
const krlSehirSay=k=>Object.keys(CITIES).filter(c=>sahipOf(c)===k).length;
const krlKrallar=()=>Object.keys(KUL_AD).filter(k=>k!=='oyuncu'&&(krlSehirSay(k)>0||(S.diplo&&S.diplo[k]&&S.diplo[k].vasal)));
function krlMesafe(k){let m=99;mulkler().forEach(c=>Object.keys(CITIES).forEach(x=>{if(sahipOf(x)===k)m=Math.min(m,hamGun(c,x));}));return m;}
function mesruiyet(){const K=krl(),L=mulkler();if(!L.length)return 0;const hz=L.reduce((a,c)=>a+S.mulk[c].huzur,0)/L.length,fo=(K.fak.ord+K.fak.tuc+K.fak.ulm)/3;
 const sv=Object.keys(S.diplo||{}).filter(k=>S.diplo[k].d==='savas'&&S.gun-S.diplo[k].bas>40).length*6;
 return Math.round(clamp(15+Math.min(L.length,10)*3+(K.tac?15:0)+(K.varis?8:0)+hz*0.2+(fo-50)*0.3-sv,0,100));}
const krlFe=f=>!!krl().ferman[f];
function krlGelirCarp(){const K=krl();return 1+(krlFe('serbest')?.12:0)-(krlFe('adalet')?.08:0)+(krlFe('agir')?.15:0)+(K.fak.tuc>75?.08:K.fak.tuc<25?-.15:0)+(mesruiyet()>70?.05:0);}
function krlSavCarp(){const K=krl(),D=S.diplo||{};let ek=0;Object.keys(D).forEach(k=>{if(D[k].ittifak)ek+=.12;if(D[k].vasal)ek+=.06;});
 return 1+(krlFe('sefer')?.15:0)+(K.fak.ord>75?.1:K.fak.ord<25?-.2:0)+Math.min(.3,ek);}
(function(){const g=mulkGelir,s=mulkSavunma;mulkGelir=function(c){return Math.round(g(c)*krlGelirCarp());};mulkSavunma=function(c){return Math.round(s(c)*krlSavCarp());};})();
function krlHaber(m,t){akisEkle(m,t||'oyuncu');gunlukYaz(m);}
function krlHaftalik(L){const K=krl();let net=0;
 Object.keys(K.ferman).filter(f=>K.ferman[f]).forEach(f=>{const F=KRL_FERMAN[f];net-=F.mal;Object.keys(F.f).forEach(x=>K.fak[x]=clamp(K.fak[x]+F.f[x],0,100));
  L.forEach(c=>{const M=S.mulk[c],d={vakif:1,adalet:2,sefer:-1,agir:-2}[f]||0;if(d)M.huzur=clamp(M.huzur+d,0,100);if(f==='sefer')net+=Math.round(M.garnizon*0.7*0.3);});});
 ['ord','tuc','ulm'].forEach(x=>{K.fak[x]=clamp(K.fak[x]+(K.fak[x]>50?-.5:.5),0,100);});
 if(K.fak.ulm<25)L.forEach(c=>S.mulk[c].huzur=clamp(S.mulk[c].huzur-2,0,100));
 if(K.fak.ord<25&&Math.random()<.3){const c=rnd(L);S.mulk[c].garnizon=Math.max(10,Math.round(S.mulk[c].garnizon*.9));krlHaber(`⚔ Ordu ağalarının küskünlüğü yüzünden ${CITIES[c].ad} garnizonundan askerler firar etti.`);}
 if(mesruiyet()<25)L.forEach(c=>S.mulk[c].huzur=clamp(S.mulk[c].huzur-1,0,100));
 const D=S.diplo||{};
 Object.keys(D).forEach(k=>{const X=D[k];if(X.haraci){net+=X.haraci;}});
 L.forEach(c=>{const M=S.mulk[c];if(M.huzur>=50&&M.garnizon<120)M.garnizon++;});
 if(net)S.para=Math.max(0,S.para+net);
 // diplomasi
 krlKrallar().forEach(k=>{const X=diplo(k),yak=krlMesafe(k)<=8;
  if(X.akraba||X.ittifak)X.il=clamp(X.il+1,-100,100);else if(yak&&!X.vasal&&X.d!=='ateskes')X.il=clamp(X.il-1,-100,100);
  if(X.akraba)X.il=Math.max(X.il,20);
  if(X.d==='baris'&&!X.vasal&&!X.ittifak&&!X.akraba&&yak&&X.il<=-30&&Math.random()<.12){X.d='savas';X.bas=S.gun;X.skor=0;krlHaber(`⚔ ${KUL_AD[k]} sana savaş ilan etti! Sınır şehirlerini koru.`);toast('⚔ '+KUL_AD[k]+' savaş ilan etti');}
  if(X.vasal&&mesruiyet()<35&&Math.random()<.12){X.vasal=false;X.haraci=0;X.d='savas';X.bas=S.gun;X.skor=0;krlHaber(`🔥 Vasalın ${KUL_AD[k]} bağımsızlığını ilan etti ve sana savaş açtı!`);}
  if(X.d==='savas'){const hd=L.filter(c=>{let m=99;Object.keys(CITIES).forEach(x=>{if(sahipOf(x)===k)m=Math.min(m,hamGun(c,x));});return m<=10;});
   if(hd.length&&S.gun>=(X.dinlen||0)&&Math.random()<.28){const c=rnd(hd);if(S.mulk[c]&&!S.mulk[c].kusat)krlKusatBasla(k,c);}}});
 // fraksiyon talebi
 if(K.talep&&S.gun-K.talep.gun>15){K.fak[K.talep.f]=clamp(K.fak[K.talep.f]-8,0,100);krlHaber(`${KRL_FAK[K.talep.f].i} ${KRL_FAK[K.talep.f].ad} talebinin yanıtsız kalmasına bozuldu.`);K.talep=null;}
 if(!K.talep&&S.gun-K.gunTalep>=35&&Math.random()<.5){K.gunTalep=S.gun;K.talep={f:rnd(Object.keys(KRL_FAK)),para:Math.min(300,60+L.length*30),gun:S.gun};toast('🏛 Divanda bir talep var');}
}
function krlGun(){if(!S||!mulkler().length)return;krl();Object.keys(S.diplo||{}).forEach(k=>{const D=S.diplo[k];if(D.d==='ateskes'&&S.gun>=D.ateskeBit)D.d='baris';if(D.haraci>0&&D.haraciBit&&S.gun>D.haraciBit&&!D.vasal){D.haraci=0;D.haraciBit=0;}if(D.haraci<0&&D.haraciBit&&S.gun>D.haraciBit){D.haraci=0;D.haraciBit=0;}});
 if(S.gun%7===0)krlHaftalik(mulkler());}
(function(){const m=mulkGun;mulkGun=function(){m.apply(this,arguments);krlGun();};})();
(function(){const f=fethet;fethet=function(c){const k=sahipOf(c),r=f.apply(this,arguments);if(k&&k!=='oyuncu'){const D=diplo(k);if(D.d!=='savas'){D.d='savas';D.bas=S.gun;}D.skor=Math.min(100,D.skor+25);D.il=Math.max(-100,D.il-20);D.ittifak=false;D.vasal=false;D.haraci=0;}return r;};
 const sb=sehirKusatBas;sehirKusatBas=function(){const k=sahipOf(S.sehir),r=sb.apply(this,arguments);if(r&&k&&k!=='oyuncu'){const D=diplo(k);if(D.d==='ateskes'||D.ittifak||D.vasal){const K=krl();Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-10,0,100));}if(D.d!=='savas'){D.d='savas';D.bas=S.gun;D.skor=0;}D.il=Math.max(-100,D.il-40);D.ittifak=false;D.vasal=false;D.haraci=0;}return r;};
 const v=varisSec;varisSec=function(i){const K=krl(),V=varisler(),c=V[i],mir=!!(c&&K.varis&&c.ad===K.varis),edu=K.edu,be={},it=S.itibar;Object.keys(S.beceri).forEach(x=>be[x]=S.beceri[x]);
  const r=v.apply(this,arguments);if(!r)return r;
  if(mir){Object.keys(be).forEach(x=>S.beceri[x]=Math.round(be[x]*(0.7+0.05*edu)));S.itibar=Math.round(it*0.85);Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));K.varis=null;K.edu=0;return r+' Veliaht olarak yetiştirildiğin için divan seni sevinçle kabul etti.';}
  if(mulkler().length){Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-10,0,100));K.varis=null;K.edu=0;return r+' Veliaht belirlenmediği için divan çekişti; loncalar küstü.';}
  return r;};})();
/* arayüz */
function krlAd(k){return `<b style="color:${KUL_RENK[k]||'#ddd'}">${KUL_AD[k]}</b>`;}
function krlNet(){const L=mulkler();let n=0;L.forEach(c=>n+=mulkGelir(c)-Math.round(S.mulk[c].garnizon*0.7));Object.keys(krl().ferman).filter(f=>krl().ferman[f]).forEach(f=>n-=KRL_FERMAN[f].mal);Object.values(S.diplo||{}).forEach(X=>{if(X.haraci)n+=X.haraci;});return n;}
function krlOzet(){const K=krl(),L=mulkler(),mes=mesruiyet();
 return `<div class="sec"><h4>👑 ${S.devlet?esc(S.devlet.ad):'Topraklarım'} · ${unvanOyuncu()}${K.tac?' · taç giydi':''}</h4>
 ${statSatir('Meşruiyet',mes,100,mes<30?'#b3261e':'#6fd18a')}${Object.keys(KRL_FAK).map(x=>statSatir(KRL_FAK[x].i+' '+KRL_FAK[x].ad,Math.round(K.fak[x]),100,K.fak[x]<25?'#b3261e':'#d4a84b')).join('')}
 <p class="note">${L.length} şehir · haftalık net ≈ <b>${isaret(krlNet())}</b> akçe. Meşruiyet 70'in üstünde gelir artar; 25'in altında şehirlerde huzur düşer, vasallar ayaklanır.</p></div>
 <div class="sec"><h4>🏰 Şehirlerim</h4>${L.map(c=>{const M=S.mulk[c];return `<p class="note"><b>${CITIES[c].ad}</b> · huzur ${M.huzur} · garnizon ${M.garnizon} · savunma ${mulkSavunma(c)} · vergi ${mulkGelir(c)}/hf</p>`;}).join('')}
 <p class="note">Vergiyi, garnizonu ve valiyi şehrin sarayından ayarlarsın.</p></div>
 <div class="sec">${devletHTML()}${S.devlet&&!K.tac&&L.length>=3?`<div class="chips"><button class="chip" data-a="krl" data-t="tac" ${S.para>=1200?'':'disabled'}>👑 Taç giy<small>1200 akçe. Meşruiyet +15, her lonca +10, nam kazanırsın.</small></button></div>`:''}</div>`;}
function krlDivan(){const K=krl(),act=Object.keys(K.ferman).filter(f=>K.ferman[f]).length;let tl='';
 if(K.talep){const T=K.talep,F=KRL_FAK[T.f],tx={ord:'Ordu ağaları maaş ve ganimet payı istiyor.',tuc:'Esnaf, çarşıya yeni bir bedesten için avans bekliyor.',ulm:'Ulema, şehrin camisinin onarımı için bağış istiyor.'}[T.f];
  tl=`<div class="sec"><h4>🏛 Divanda talep</h4><p class="note">${F.i} <b>${F.ad}:</b> ${tx} (${Math.max(0,15-(S.gun-T.gun))} gün içinde yanıt ver)</p><div class="chips"><button class="chip" data-a="krl" data-t="talepOk" ${S.para>=T.para?'':'disabled'}>✔ Karşıla (${T.para} akçe)<small>Sadakat +15.</small></button><button class="chip" data-a="krl" data-t="talepRed">✖ Reddet<small>Sadakat −10.</small></button></div></div>`;}
 return tl+`<div class="sec"><h4>📜 Fermanlar (${act}/3)</h4><p class="note">Aynı anda en çok üç ferman yürürlükte olabilir; etkileri her hafta işler.</p><div class="chips">${Object.keys(KRL_FERMAN).map(f=>{const F=KRL_FERMAN[f],on=K.ferman[f];return `<button class="chip${on?' on':''}" data-a="krl" data-t="ferman" data-k="${f}" ${!on&&act>=3?'disabled':''}>${F.i} ${F.ad} · ${on?'açık':'kapalı'}<small>${F.not}</small></button>`;}).join('')}</div></div>`;}
function krlDis(){const K=krl(),cocuk=(S.cocuklar||[]).filter(c=>Math.floor((S.gun-c.dogum)/365)>=16&&c.ad!==K.varis);
 if(!mulkler().length)return `<div class="sec"><h4>🌍 Diplomasi</h4><p class="note">Diplomasi için önce en az bir şehir fethetmelisin.</p></div>`;
 const ks=krlKrallar().sort((a,b)=>krlMesafe(a)-krlMesafe(b));
 return ks.map(k=>{const X=diplo(k),n=krlSehirSay(k),yak=krlMesafe(k),gun=S.gun-X.bas;
  const durum=X.vasal?'🏳 Vasalın':X.ittifak?'🤝 Müttefik':X.d==='savas'?`⚔ Savaşta (skor ${X.skor>0?'+':''}${X.skor}, ${gun}. gün)`:X.d==='ateskes'?`🕊 Ateşkes (${Math.max(0,X.ateskeBit-S.gun)} gün)`:'☮ Barış';
  const ch=[];
  if(X.d==='savas'){const hz=gun>=7;
   ch.push(`<button class="chip" data-a="krl" data-t="bar1" data-k="${k}" ${hz&&X.skor>=-20?'':'disabled'}>🕊 Ateşkes iste<small>${hz?'Skor −20 ve üstü olmalı. 60 gün.':'Savaşın ilk haftasında barış istenmez.'}</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar2" data-k="${k}" ${hz&&X.skor>=25?'':'disabled'}>💰 Haraç şart koş<small>Skor +25 gerekir. Haftada ${60+n*12} akçe, 100 gün.</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar3" data-k="${k}" ${hz&&X.skor>=45?'':'disabled'}>🏳 Vasal yap<small>Skor +45 gerekir. Haftada ${100+n*15} akçe haraç öder; savunmana katkı verir. Meşruiyet 35'in altına inerse ayaklanır.</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar4" data-k="${k}" ${hz&&X.skor<=-25&&S.para>=250?'':'disabled'}>🙇 Haraç öde (250 akçe)<small>Skor −25 ve altında. 90 gün ateşkes.</small></button>`);}
  else{
   ch.push(`<button class="chip" data-a="krl" data-t="hediye" data-k="${k}" ${S.para>=100&&S.gun-X.hediye>=10?'':'disabled'}>🎁 Elçi gönder (100 akçe)<small>İlişki +${12+Math.floor((S.beceri.siyaset||0)/80)}. 10 günde bir.</small></button>`);
   if(X.ittifak)ch.push(`<button class="chip" data-a="krl" data-t="ittifakBoz" data-k="${k}">✂ İttifakı boz<small>İlişki −20.</small></button>`);
   else if(!X.vasal)ch.push(`<button class="chip" data-a="krl" data-t="ittifak" data-k="${k}" ${X.il>=40&&X.d==='baris'?'':'disabled'}>🤝 İttifak öner<small>${X.il>=40?'Müttefikler saldırmaz ve savunmana yardım eder.':'İlişki en az 40 olmalı.'}</small></button>`);
   if(X.vasal)ch.push(`<button class="chip" data-a="krl" data-t="vasalBirak" data-k="${k}">🕊 Vasallıktan çöz<small>Haraç biter.</small></button>`);
   if(!X.vasal&&!X.ittifak)ch.push(`<button class="chip savasac" data-a="krl" data-t="savas" data-k="${k}" ${orduSay()>=30&&!S.aktif&&n>0?'':'disabled'}>⚔ Savaş ilan et<small>${X.d==='ateskes'?'Ateşkesi bozarsan loncalar sana güvenmez (−8).':'Sınırdaki şehirlerin saldırıya uğrar; sen de şehirlerini kuşatabilirsin.'}</small></button>`);
   if(!X.vasal&&cocuk.length)cocuk.slice(0,2).forEach(c=>ch.push(`<button class="chip" data-a="krl" data-t="evlen" data-k="${k}" data-i="${esc(c.ad)}" ${S.para>=600&&Math.floor((S.gun-c.dogum)/365)>=14?'':'disabled'}>💍 ${esc(c.ad)}'${c.cins==='k'?'yı gelin':'ı damat'} ver (600 akçe)<small>İlişki +35, akrabalık ve ittifak. Evlat hanenden ayrılır; en az 14 yaşında olmalı.</small></button>`));}
  return `<div class="sec"><h4>${krlAd(k)} · ${durum}</h4><div class="sk"><span>İlişki</span><span class="bar"><i style="width:${Math.round((X.il+100)/2)}%;background:${X.il<-20?'#b3261e':X.il>30?'#6fd18a':'#d4a84b'}"></i></span><b>${X.il>0?'+':''}${Math.round(X.il)}</b></div><p class="note">${n} şehir · sana ${yak>=99?'—':yak+' gün'} uzaklıkta${X.akraba?' · akraba hanedan':''}${X.haraci>0?` · sana haftada ${X.haraci} akçe haraç öder`:X.haraci<0?` · haftada ${-X.haraci} akçe haraç ödüyorsun`:''}</p><div class="chips">${ch.join('')}</div></div>`;}).join('');}
function krlHanedan(){const K=krl(),es=S.es?S.kisiler.find(x=>x.id===S.es):null,C=S.cocuklar||[];
 return `<div class="sec"><h4>👨‍👩‍👧 Hanedan</h4><p class="note">${es?`Eşin <b>${esc(es.ad)}</b>. `:'Evli değilsin. '}Ölümünde mirası devralacak çocuğunu şimdiden seç; seçilmiş ve eğitilmiş varis, beceri ve namını daha az kaybeder, divan da sevinir. Seçilmeyen biri tahta çıkarsa loncalar küser.</p>
 <p class="note">Veliaht: <b>${K.varis?esc(K.varis):'belirlenmedi'}</b>${K.varis?` · eğitim ${K.edu}/5`:''}</p>
 <div class="chips">${C.map(c=>{const y=Math.floor((S.gun-c.dogum)/365),on=K.varis===c.ad;return `<button class="chip${on?' on':''}" data-a="krl" data-t="veliaht" data-i="${esc(c.ad)}">${c.cins==='k'?'👧':'👦'} ${esc(c.ad)} · ${y} yaş${on?' ✔':''}<small>${on?'Veliaht.':y>=16?'Veliaht ilan et.':'Henüz küçük; yine de veliaht ilan edebilirsin.'}</small></button>`;}).join('')||'<p class="note">Henüz çocuğun yok. Han ve saray sohbetlerinde evlenebilirsin.</p>'}
 ${K.varis?`<button class="chip" data-a="krl" data-t="edu" ${K.edu<5&&S.para>=150?'':'disabled'}>🎓 Veliahda hoca tut (150 akçe)<small>Tahta çıktığında beceri kaybı azalır (${K.edu}/5).</small></button>`:''}</div></div>`;}
function krallikHTML(){const sek=UI.krlSek||'ozet',T=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan']];krl();
 const ic=sek==='divan'?krlDivan():sek==='dis'?krlDis():sek==='hanedan'?krlHanedan():krlOzet();
 return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${T.map(([k,i,a])=>`<button class="${sek===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${ic}</div>`;}
function krlTik(a,b){
 if(a==='krlSek'){UI.krlSek=b.dataset.k;UI.krlSehir=null;UI.krlKral=null;render();window.scrollTo(0,0);return true;}
 if(a!=='krl')return false;const t=b.dataset.t,k=b.dataset.k,K=krl(),X=k?diplo(k):null;let m=null;
 if(t==='ferman'){K.ferman[k]=!K.ferman[k];}
 else if(t==='talepOk'&&K.talep&&S.para>=K.talep.para){S.para-=K.talep.para;K.fak[K.talep.f]=clamp(K.fak[K.talep.f]+15,0,100);m=`${KRL_FAK[K.talep.f].ad} talebi karşılandı.`;K.talep=null;}
 else if(t==='talepRed'&&K.talep){K.fak[K.talep.f]=clamp(K.fak[K.talep.f]-10,0,100);m=`${KRL_FAK[K.talep.f].ad} talebini reddettin.`;K.talep=null;}
 else if(t==='tac'&&S.para>=1200&&S.devlet&&!K.tac){S.para-=1200;K.tac=true;Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));itibarEkle(200);m='👑 Taç giydin! Başkentte davullar çalındı; meşruiyetin arttı.';krlHaber(m);}
 else if(t==='hediye'&&S.para>=100&&S.gun-X.hediye>=10){S.para-=100;X.hediye=S.gun;X.il=clamp(X.il+12+Math.floor((S.beceri.siyaset||0)/80),-100,100);m=`${KUL_AD[k]} sarayına elçi ve hediye gönderdin.`;}
 else if(t==='ittifak'&&X.il>=40&&X.d==='baris'){X.ittifak=true;X.il=clamp(X.il+10,-100,100);m=`🤝 ${KUL_AD[k]} ile ittifak kurdun.`;krlHaber(m);}
 else if(t==='ittifakBoz'){X.ittifak=false;X.il=clamp(X.il-20,-100,100);m=`${KUL_AD[k]} ile ittifak bozuldu.`;}
 else if(t==='vasalBirak'){X.vasal=false;X.haraci=0;m=`${KUL_AD[k]} vasallıktan çözüldü.`;}
 else if(t==='savas'&&orduSay()>=30&&!X.vasal&&!X.ittifak){if(X.d==='ateskes')Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-8,0,100));X.d='savas';X.bas=S.gun;X.skor=0;X.il=clamp(X.il-30,-100,100);X.haraci=0;m=`⚔ ${KUL_AD[k]}a savaş ilan ettin.`;krlHaber(m);}
 else if(t==='bar1'&&X.d==='savas'&&X.skor>=-20){X.d='ateskes';X.ateskeBit=S.gun+60;m=`🕊 ${KUL_AD[k]} ile 60 günlük ateşkes imzalandı.`;krlHaber(m);}
 else if(t==='bar2'&&X.d==='savas'&&X.skor>=25){X.d='ateskes';X.ateskeBit=S.gun+100;X.haraci=60+krlSehirSay(k)*12;X.haraciBit=S.gun+100;m=`💰 ${KUL_AD[k]} haftada ${X.haraci} akçe haraç ödemeyi kabul etti.`;krlHaber(m);}
 else if(t==='bar3'&&X.d==='savas'&&X.skor>=45){X.d='baris';X.vasal=true;X.haraci=100+krlSehirSay(k)*15;X.haraciBit=0;X.il=30;m=`🏳 ${KUL_AD[k]} sana bağlılık yemini etti; vasalın oldu.`;krlHaber(m);itibarEkle(120);}
 else if(t==='bar4'&&X.d==='savas'&&S.para>=250){S.para-=250;X.d='ateskes';X.ateskeBit=S.gun+90;m=`🙇 ${KUL_AD[k]}a 250 akçe ödeyip ateşkes aldın.`;krlHaber(m);}
 else if(t==='evlen'&&S.para>=600){const ad=b.dataset.i,i=(S.cocuklar||[]).findIndex(c=>c.ad===ad);if(i>=0&&Math.floor((S.gun-S.cocuklar[i].dogum)/365)>=14){S.para-=600;if(K.varis===ad){K.varis=null;K.edu=0;}S.cocuklar.splice(i,1);S.yoldas=S.yoldas.filter(y=>y.ad!==ad);X.akraba=true;X.ittifak=true;X.il=clamp(X.il+35,-100,100);if(X.d==='savas')X.d='baris';m=`💍 ${ad}, ${KUL_AD[k]} hanedanıyla evlendi. İki saray akraba oldu.`;krlHaber(m);}}
 else if(t==='veliaht'){const ad=b.dataset.i;if(K.varis!==ad){K.varis=ad;K.edu=0;}m=`${ad} veliaht ilan edildi.`;}
 else if(t==='edu'&&K.varis&&K.edu<5&&S.para>=150){S.para-=150;K.edu++;m=`Veliahta hoca tutuldu (${K.edu}/5).`;}
 kaydet();if(m)toast(m);render();return true;}
