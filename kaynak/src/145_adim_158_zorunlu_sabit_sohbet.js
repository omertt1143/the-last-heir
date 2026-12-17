/* ===== ADIM 158: ZORUNLU / SABİT SOHBET ===== */
(function(){
const ZS_IZIN={sohbetSec:1,sohbetKapat:1,tanisSec:1,tanisKapat:1,hanciKonu:1,hanciKapat:1,krl:1,zs158:1,iknaSec:1,iknaDevam:1,iknaSon:1,iknaVazgec:1};
window.__zs158={IZIN:ZS_IZIN};
function aktif(){try{return !!(S&&S.ekran==='oyun'&&(S.sohbet||S.tanis||S.hanciKonus));}catch(e){return false;}}
window.zorSohbet=aktif;
window.zsIzin=function(a,b){if(!aktif())return true;if(a==='krl'&&b&&b.dataset&&b.dataset.t!=='zs158'&&!(S.sohbet||S.tanis||S.hanciKonus))return true;return !!ZS_IZIN[a];};
/* sohbet çıkışı serbest mi? */
function sohbetBitti(){const s=S.sohbet;return !s||s.faz==='son'||!!s.sonuc||s.tur==null;}
function tanisBitti(){const T=S.tanis;if(!T)return true;if(T.secildi==null){const P=SAHISLAR.find(x=>x.id===T.id);return !P.sec.some(C=>(!C.m2||S.para>=C.m2)&&(!C.need||Object.keys(C.need).every(g=>(S.stok[g]||0)>=C.need[g])));}return (T.devam||0)>=(T.hedef||2);}
function hanciBitti(){const H=S.hanciKonus;return !H||H.faz==='son';}
window.zsKapat=function(t){let ok=t==='sohbet'?sohbetBitti():t==='tanis'?tanisBitti():hanciBitti();
 if(!ok){try{toast('💬 Sohbet bitmeden ayrılamazsın; biraz daha konuş.');}catch(e){}return false;}
  return true;};
/* ---- kişi sohbeti: ikna menüsü tarzı, tam ekran, hitabet+şans ---- */
const HAL={merak:{ad:'Meraklı',i:'👀',s:['Nereden geldin, ne işle uğraşıyorsun?','Yabancı yüzler ilgimi çeker.','Anlat bakalım, neler gördün?']},
 neseli:{ad:'Neşeli',i:'😄',s:['Bugün keyfim yerinde, bir şey söyle de güleyim!','Hava güzel, insanın içi açık.','Sıkıcı laflardan hoşlanmam ben.']},
 hayal:{ad:'Hayalperest',i:'✨',s:['Uzak diyarları hep merak ederim.','Keşke ben de yollara düşebilsem.','Hiç efsane bir şeye tanık oldun mu?']},
 ciddi:{ad:'Ciddi',i:'🧐',s:['Boş sözden hoşlanmam. Ne düşünüyorsun?','Bilgili insanlara saygım var.','Söylediklerini tartarım.']},
 kusku:{ad:'Kuşkulu',i:'🤨',s:['Sen kimsin, ne istiyorsun?','Güzel sözlere çabuk kanmam.','Gözlerini görmeden güvenmem.']}};
const FAV={aile:'merak',saka:'neseli',cesaret:'hayal',ilim:'ciddi'};
const ETKI={merak:{aile:[3,0],saka:[1,0],cesaret:[2,0],ilim:[1,1],ovgu:[1,1],hediye:[2,0]},neseli:{aile:[1,0],saka:[3,0],cesaret:[1,0],ilim:[0,1],ovgu:[2,0],hediye:[2,0]},
 hayal:{aile:[1,0],saka:[0,1],cesaret:[3,0],ilim:[2,0],ovgu:[1,0],hediye:[2,0]},ciddi:{aile:[2,0],saka:[0,2],cesaret:[1,1],ilim:[3,0],ovgu:[0,2],hediye:[1,0]},
 kusku:{aile:[2,0],saka:[0,1],cesaret:[0,2],ilim:[1,1],ovgu:[0,3],hediye:[1,1]}};
const YOL=[['aile','💬','Ailesini sor'],['saka','😄','Şaka yap'],['cesaret','⚔','Maceranı anlat'],['ilim','📜','Beyit oku'],['ovgu','🌹','İltifat et'],['hediye','🎁','Hediye ver']];
const SEN={aile:['Ailenizi, memleketinizi merak ettim; anlatır mısınız?','Köyünüzü, sofranızı özledim sanki; anlatsanıza.'],saka:['Dün handa öyle bir şey oldu ki...','Size bir fıkra anlatayım, gülmezseniz ben bilirim.'],
 cesaret:['Geçen sefer yolda haydutlarla karşılaştım...','Bir çölde üç gün susuz yürüdüm; hâlâ rüyama girer.'],ilim:['Bir beyit okuyayım: ...','Okuduğum bir şiir vardı, tam size göre.'],ovgu:['Gözlerinizdeki ışık bu şehrin güneşinden parlak.','Sizi görünce söz aklımdan uçtu.'],hediye:['Küçük bir armağanım var, kabul eder misiniz?','Sizin için getirdim.']};
function poemSay(){try{return Object.keys(((S.oz133||{}).bil)||{}).length;}catch(e){return 0;}}
function hediyeler(){return Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);}
function turAc(sh,k){const fav=FAV[KISILIK[k.kis].konu]||'merak';sh.hal=Math.random()<0.55?fav:rnd(Object.keys(HAL));sh.soz=rnd(HAL[sh.hal].s);sh.faz='sec';sh.son=null;sh.tur++;}
const _ac=sohbetAc;sohbetAc=function(id){const r=_ac.apply(this,arguments);const sh=S.sohbet;if(sh){sh.tur=null;sh.amac=null;}return r;};
window.__iknaBasla=function(amac){const sh=S.sohbet;if(!sh)return;const k=S.kisiler.find(x=>x.id===sh.id);if(!k)return;sh.amac=amac;sh.tur=0;sh.max=amac==='teklif'?5:4;sh.gk=0;sh.bik=0;sh.p=snap();sh.faz='sec';sh.sonuc=null;turAc(sh,k);};
function sec(n){const sh=S.sohbet,k=S.kisiler.find(x=>x.id===sh.id);if(!sh||sh.faz!=='sec')return;
 let [ik,bk]=ETKI[sh.hal][n];let not='';
 if(n==='hediye'){const l=hediyeler();if(!l.length)return;const g=k.hediye,ver=l.includes(g)?g:l[0];S.stok[ver]--;if(ver===g){ik+=2;not=MALLAR[ver].ad+' tam sevdiği şeydi!';}else not=MALLAR[ver].ad+' için teşekkür etti.';}
 if(n==='ilim'){const pb=poemSay();if(pb>0){ik+=1;not='Öğrendiğin şiiri okudun.';}else if(S.beceri.bilgi>=25){ik=Math.max(0,ik-1);not='Bildiğin beyit az; kekeledin.';}else{ik=0;bk=1;not='Okuyacak beyit bilmiyorsun; sözün havada kaldı.';}}
 if(n==='cesaret'&&S.itibar<100){ik=0;bk=Math.max(bk,1);not='Anlatacak adın sanın yok; inandıramadın.';}
 const sans=Math.random();let sn='';if(sans<0.12){ik=Math.max(0,ik-1);bk++;sn='🎲 Şanssız an: tam sırasında biri girdi.';}else if(sans>0.88){ik++;sn='🎲 Şanslı an: ortam tam yerinde.';}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700+kiyHit()/300);ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=3?'iyi':bk>=2?'kotu':ik>=1?'orta':'bos';
 sh.gk+=ik;sh.bik=clamp(sh.bik+bk-(kat==='iyi'?1:0),0,6);
 const tep={iyi:['(Gözleri parladı) Böyle konuşan birine az rastlanır.','(Güldü) Hoşuma gitti, devam et.'],orta:['Hımm, fena değil.','(Hafifçe gülümsedi.)'],bos:['(Omuz silkti.)','Peki...'],kotu:['(Yüzünü ekşitti) Bunu duymak istemezdim.','Böyle söz mü olur?']}[kat];
 sh.son={n,soz:rnd(SEN[n]),tepki:rnd(tep),ik,bk,kat,not:[not,sn].filter(Boolean).join(' ')};sh.faz='sonuc';kazan('hitabet',kat==='iyi'?3:1);}
function devam(){const sh=S.sohbet;if(!sh||sh.faz!=='sonuc')return;const k=S.kisiler.find(x=>x.id===sh.id);
 if(sh.bik>=6){sh.sebep='bik';bitir(sh,k);}else if(sh.tur>=sh.max){sh.sebep='tur';bitir(sh,k);}else turAc(sh,k);}
function bitir(sh,k){if(sh.amac){const am=sh.amac,esik=am==='teklif'?12:9;let d=sh.gk*2+Math.round(S.beceri.hitabet/100)+Math.round(kiyHit()/4);const ok=sh.sebep!=='bik'&&d>=esik;sh.tur=null;sh.amac=null;sh.faz=null;k.son=S.gun;k.konus++;
 if(ok){sh.iknaOk=am;const m=sohbetSec(am);sh.iknaOk=null;return m;}
 k.gonul=clamp(k.gonul-5,0,100);const ret={teklif:`${k.ad} teklifini nazikçe geri çevirdi: "Henüz hazır değilim... beni biraz daha tanımalısın."`,tavsiye:`${k.ad} başını iki yana salladı: "Babama böyle bir şey söyleyemem."`}[am]||`${k.ad} ikna olmadı.`;
 sh.sonuc={m:ret};S.son={metin:ret,chg:fark(sh.p).concat([[`💗 Gönül −5 (${k.gonul}/100)`,false]])};return;}
 let d=sh.gk*2;if(sh.sebep==='bik')d=Math.max(-6,d-8);d+=Math.round(S.beceri.hitabet/100);d+=Math.round(kiyHit()/4);
 k.gonul=clamp(k.gonul+d,0,100);k.son=S.gun;k.konus++;sh.d=d;sh.faz='son';
 const m=sh.sebep==='bik'?`${k.ad} sabrını yitirdi ve konuşmayı yarıda bıraktı.`:d>=18?`${k.ad} sohbetten çok memnun ayrıldı.`:d>=8?`${k.ad} gülümseyerek ayrıldı.`:d>0?`Sohbet nazikçe bitti.`:`${k.ad} pek ilgilenmedi.`;
 sh.sonM=m;S.son={metin:m,chg:fark(sh.p).concat([[`💗 Gönül ${isaret(d)} (${k.gonul}/100)`,d>0]])};}
const _sH=sohbetHTML;sohbetHTML=function(){const sh=S.sohbet;if(!sh||sh.tur==null)return _sH.apply(this,arguments);const k=S.kisiler.find(x=>x.id===sh.id);
 const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';const kul=k.kul||SEHIR_KULTUR(k.sehir);
 const ruh=sh.faz==='son'?(sh.d>=8?'mutlu':sh.d<0?'kizgin':'notr'):(sh.son?(sh.son.kat==='iyi'?'mutlu':sh.son.kat==='kotu'?'kizgin':'notr'):(k.tanis?'notr':'utangac'));
 const por=portre({tip:ptip,yas:k.yas,kul,seed:k.id+k.ad,ruh,konusuyor:true,uid:k.konus+'z'+sh.tur});const ad=k.tanis?esc(k.ad):'Bir yabancı';
 const bar=(v,m,c)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${c}"></i></span>`;
 if(sh.sonuc)return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason z"><div class="ikpor">${por}</div><h2>${ad}</h2><p>${esc(sh.sonuc.m)}</p><button class="go" data-a="sohbetKapat">Ayrıl</button></div></div>`;
 if(sh.faz==='son'){const tk=k.gonul>=70&&!S.es&&k.tanis;return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason ${sh.d>=0?'z':'y'}"><div class="ikpor">${por}</div><h2>${sh.d>=8?'💗 Güzel sohbet':sh.d>0?'🗣 Sohbet bitti':'🙁 Olmadı'}</h2><p>${esc(sh.sonM)}</p><p class="koc">💗 Gönül ${isaret(sh.d)} · şimdi ${k.gonul}/100</p>${tk?`<button class="go" data-a="sohbetSec" data-k="teklif">💍 ${S.cins==='kadin'?'Evlilik için aracı gönder':'Evlenme teklif et'}<small> · ${MEHIR[k.tur]} akçe</small></button>`:''}<button class="${tk?'chip':'go'}" data-a="sohbetKapat">🤝 Ayrıl</button></div></div>`;}
 if(sh.faz==='selam')return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">💬 ${ad}</div></div><div class="iksahne"><div class="ikpor">${por}</div><div class="ikbalon o">“${esc(k.yer==='lord'?'Bahçede bir yabancı...':k.yer==='han'?'Ocağın başında göz göze geldik.':'Dükkânda bir yabancı yüzü gördüm.')}”</div></div><button class="go ikdevam" data-a="krl" data-t="zs158" data-k="selam">🙏 Saygıyla selam ver, kendini tanıt</button><p class="dnot">Sohbet bitmeden ayrılamazsın. Konuşmayı iyi yürüt: karşındakinin ruh hâline uygun konuyu seç.</p></div>`;
 const S2=sh.son,H=HAL[sh.hal],gor=S.beceri.hitabet>=60||k.konus>=3;const hl=hediyeler();
 return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">💬 ${ad}</div><span class="iktur">Tur ${sh.tur}/${sh.max}</span></div>
 <div class="ikbar"><span>💗 Gönül</span>${bar(k.gonul+sh.gk*2,100,'linear-gradient(90deg,#c0508a,#ff8ab8)')}<b>${k.gonul}+${sh.gk*2}</b></div>
 <div class="ikbar"><span>😒 Sabır</span>${bar(sh.bik,6,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${sh.bik}/6</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}${S2&&S2.ik?`<b class="dsayi vur">+${S2.ik*2} gönül</b>`:''}${S2&&S2.bk>0?`<b class="dsayi yedi">+${S2.bk} bıkkınlık</b>`:''}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>${S2.not?`<p class="dnot">${esc(S2.not)}</p>`:''}`:`<div class="ikbalon o">“${esc(sh.soz)}”</div>`}
 <div class="ikhal">${gor?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne hissettiğini kestiremiyorsun <small>(hitabet 60 olunca ya da tanıdıkça görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="krl" data-t="zs158" data-k="sdevam">▶ Devam</button>`:`<div class="ikbtn">${YOL.map(([n,i,a])=>{const dis=n==='hediye'&&!hl.length;return `<button data-a="krl" data-t="zs158" data-k="ss" data-n="${n}" ${dis?'disabled':''}><b>${i}</b>${a}${n==='ilim'?`<small>${poemSay()?poemSay()+' şiir biliyorsun':'şiir öğren'}</small>`:n==='cesaret'?`<small>${S.itibar>=100?'itibarın yeter':'itibar 100'}</small>`:''}</button>`;}).join('')}</div>`}
 <p class="dnot">Sohbet bitmeden ayrılamazsın. Ruh hâline uygun konuyu seç; bilmediğin şeyle başarılı olamazsın, şans da işin içinde.</p></div>`;};
/* ---- tanış: takip soruları ---- */
const TD=[['Bu şehirde ne duydun, anlat bakalım.','sehir'],['Bana bir öğüt verir misin?','ogut'],['Sizi en çok ne düşündürüyor?','dusun']];
function tdCevap(P,k){const d={sehir:`"Çarşıda herkes kendi derdinde, evlat. Gözünü açık tut; en sessiz adam en çok bilendir."`,ogut:`"Sabırlı ol. Acele eden ayağını kaydırır; bekleyen yolunu bulur."`,dusun:`"Zamanın akışı... ${P.ad.split(' ')[0]} olarak çok şey gördüm, ama her sabah yine bir şey öğreniyorum."`};return d[k];}
const _tH=tanisHTML;tanisHTML=function(){const T=S.tanis;const tam=_tH.apply(this,arguments);if(!T||T.secildi==null)return tam;
 const bit=tanisBitti();const re=/<div class="chips">([\s\S]*)<\/div><\/div>$/;
 let ch;if(bit)ch='<button class="chip exit" data-a="tanisKapat">🚪 Veda et</button>';
 else{T.sor=T.sor||[];ch=TD.filter(x=>!T.sor.includes(x[1])).map(x=>`<button class="chip" data-a="krl" data-t="zs158" data-k="tdevam" data-n="${x[1]}">💬 ${x[0]}</button>`).join('');}
 const pr=`<p class="note" style="text-align:center">💬 Sohbet ${1+Math.min(T.devam||0,T.hedef||2)}/${1+(T.hedef||2)}${bit?' · tamamlandı':''}</p>`;
 let ek='';if(T.ek&&T.ek.length)ek=T.ek.map(x=>`<p class="note"><b>Sen:</b> ${x[0]}</p><p class="note"><b>${esc(SAHISLAR.find(y=>y.id===T.id).ad)}:</b> ${x[1]}</p>`).join('');
 return tam.replace(re,()=>ek+pr+'<div class="chips">'+ch+'</div></div>');};
/* ---- hancı: ek konular ve min tur ---- */
const HE={hayat:['Hancı, sen nasıl hancı oldun?','"Babamdan kaldı bu ocak. Gençken ben de yollara düşmek isterdim; ama yolcular geldi, yollar bana geldi." Gülümsedi.'],
 hikaye:['Bu handa duyduğun en tuhaf hikâye ne?','"Bir gece bir yolcu geldi, parası kadar korkusu vardı. Sabaha kadar kapıyı gözledi; kimse gelmedi. Ertesi gün erkenden çıktı gitti. Yolun sahipleri bazen yalnız korkunun kendisidir."']};
const _hk=hanciKonu;hanciKonu=function(k){if(HE[k]){const H=S.hanciKonus;if(H.sorulan.includes(k))return;H.sorulan.push(k);kazan('hitabet',3);H.ruh='mutlu';H.satir.push({kim:'sen',m:HE[k][0]},{kim:'o',m:HE[k][1]});return;}return _hk.apply(this,arguments);};
const _hH=hanciKonusHTML;hanciKonusHTML=function(){const H=S.hanciKonus;let h=_hH.apply(this,arguments);if(!H)return h;
 const ek=Object.keys(HE).map(k=>`<button class="chip" data-a="hanciKonu" data-k="${k}" ${H.sorulan.includes(k)?'disabled':''}>${k==='hayat'?'🏠 Hayat hikâyesini sor':'📖 Bir hikâye anlat'}</button>`).join('');
 const bit=hanciBitti();
 h=h.replace(/<button class="chip exit" data-a="hanciKapat">[^<]*<\/button>/,()=>ek+(bit?'<button class="chip exit" data-a="hanciKapat">👋 Hoşça kal de</button>':''));
 const pr=`<p class="note" style="text-align:center">💬 ${Math.min(H.sorulan.length,3)}/3 soru${bit?' · istediğinde ayrılabilirsin':' · en az üç şey sormadan kalkamazsın'}</p>`;
 return h.replace(/<div class="chips">/,()=>pr+'<div class="chips">');};
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'){const k=b.dataset.k;
 if(k==='selam'&&S.sohbet&&S.sohbet.faz==='selam'){const sh=S.sohbet,kk=S.kisiler.find(x=>x.id===sh.id);kk.tanis=true;sh.gk+=3;turAc(sh,kk);kaydet();render();return true;}
 if(k==='ss'&&S.sohbet){sec(b.dataset.n);kaydet();render();return true;}
 if(k==='sdevam'&&S.sohbet){devam();kaydet();render();return true;}
 if(k==='tdevam'&&S.tanis&&S.tanis.secildi!=null){const T=S.tanis,P=SAHISLAR.find(x=>x.id===T.id),n=b.dataset.n;T.sor=T.sor||[];if(T.sor.includes(n))return true;T.sor.push(n);T.ek=T.ek||[];const q=TD.find(x=>x[1]===n)[0];T.ek.push([q,tdCevap(P,n)]);T.devam=(T.devam||0)+1;kazan('hitabet',3);}
 kaydet();render();return true;}
 return _kt.apply(this,arguments);};
/* görünüm: sohbet sırasında alt menü ve üst butonlar kapalı */
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(document.body&&document.body.classList)document.body.classList.toggle('zs',aktif());}catch(e){}return x;};
try{const st=document.createElement&&document.createElement('style');if(st&&document.head){st.textContent='body.zs #nav{display:none!important}body.zs #topbar .tbb{pointer-events:none;opacity:.35}body.zs .win{position:fixed;left:0;right:0;top:0;bottom:0;z-index:9000;margin:0;border:0;border-radius:0;overflow-y:auto;overflow-x:hidden;background:var(--bg,#14100c);padding:env(safe-area-inset-top) 0 calc(28px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}body.zs .win .tx{padding-left:14px;padding-right:14px}body.zs{overflow:hidden}';document.head.appendChild(st);}}catch(e){}
