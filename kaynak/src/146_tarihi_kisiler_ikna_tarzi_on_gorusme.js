/* ===== TARİHİ KİŞİLER: ikna tarzı ön görüşme ===== */
const SEN2={aile:['Huzurunuzda bulunmak şeref, efendim.','Adınızı çok duydum; saygılarımı sunarım.'],saka:['Yolda duyduğum bir fıkra vardı...','Biraz neşe katmak istedim efendim.'],cesaret:['Yollarda nice tehlike atlattım efendim...','Korkmak bilmem; adımı sorun.'],ilim:['Okuduğum bir beyit aklıma geldi...','Bilgiye hürmetim büyüktür.'],ovgu:['Adınız şehirden şehre dolaşıyor.','Sizi görmek ömrüme değer.'],hediye:['Küçük bir armağanım var.','Kabul buyurursanız...']};
const YOL2=[['aile','🙇','Saygı göster'],['saka','😄','Şaka yap'],['cesaret','⚔','Cesaretini anlat'],['ilim','📜','Bilgini göster'],['ovgu','🌹','Öv'],['hediye','🎁','Armağan sun']];
function tInit(T){if(T.tur!=null)return;const P=SAHISLAR.find(x=>x.id===T.id);let h=0;for(const c of P.id)h=(h*31+c.charCodeAt(0))>>>0;T.baz=Object.keys(HAL)[h%5];T.tur=0;T.max=4;T.gk=0;T.bik=0;T.faz='ikna';tTur(T);}
function tTur(T){T.hal=Math.random()<0.6?T.baz:rnd(Object.keys(HAL));T.soz=rnd(HAL[T.hal].s);T.faz='ikna';T.son=null;T.tur++;}
function tSec(n){const T=S.tanis;if(!T||T.faz!=='ikna')return;let [ik,bk]=ETKI[T.hal][n];let not='';
 if(n==='hediye'){const l=hediyeler();if(!l.length)return;const ver=l[0];S.stok[ver]--;ik+=1;not=MALLAR[ver].ad+' armağan ettin.';}
 if(n==='ilim'){if(poemSay()>0){ik+=1;not='Öğrendiğin şiirle konuştun.';}else if(S.beceri.bilgi<25){ik=0;bk=1;not='Bilgin yetmedi; söz havada kaldı.';}}
 if(n==='cesaret'&&S.itibar<100){ik=0;bk=Math.max(bk,1);not='Adın sanın yok; inandıramadın.';}
 const sn=Math.random();let st='';if(sn<0.12){ik=Math.max(0,ik-1);bk++;st='🎲 Şanssız an: bir görevli lafı kesti.';}else if(sn>0.88){ik++;st='🎲 Şanslı an: tam yerinde bir söz oldu.';}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700);ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=3?'iyi':bk>=2?'kotu':ik>=1?'orta':'bos';T.gk+=ik;T.bik=clamp(T.bik+bk-(kat==='iyi'?1:0),0,6);
 const tep={iyi:['(Başını salladı) Seni dinlemeye değer.','(Gülümsedi) Akıllı bir yolcusun.'],orta:['Hımm.','(Dikkatle süzdü.)'],bos:['(Sessiz kaldı.)','Peki.'],kotu:['(Kaşlarını çattı) Bu yakışmadı.','Haddini aştın.']}[kat];
 T.son={soz:rnd(SEN2[n]),tepki:rnd(tep),ik,bk,kat,not:[not,st].filter(Boolean).join(' ')};T.faz='sonuc';kazan('hitabet',kat==='iyi'?3:1);}
function tDevam(){const T=S.tanis;if(!T||T.faz!=='sonuc')return;if(T.bik>=6||T.tur>=T.max){T.faz='sec';T.carpan=T.gk>=7?1:T.gk>=3?0.7:0.4;T.bikti=T.bik>=6;if(T.bekle!=null){const i=T.bekle;T.bekle=null;try{const m=tanisSec(i);if(m)S.son=Object.assign({metin:m},S.son&&S.son.chg?{chg:S.son.chg}:{});}catch(e){}}}else tTur(T);}
const _tH2=tanisHTML;tanisHTML=function(){const T=S.tanis;if(!T)return _tH2.apply(this,arguments);if(T.secildi==null&&T.tur!=null&&T.faz!=='sec')return tIknaHTML(T);
 let h=_tH2.apply(this,arguments);if(T.secildi==null&&T.carpan!=null){const m=T.carpan>=1?'🤝 Güvenini kazandın; ödül tam.':T.carpan>=0.7?'🙂 Fena izlenim bırakmadın; ödül %70.':'😐 Soğuk bir tanışma oldu; ödül %40.';h=h.replace('<div class="chips">',()=>`<p class="note" style="text-align:center">${m}</p><div class="chips">`);}return h;};
function tIknaHTML(T){const P=SAHISLAR.find(x=>x.id===T.id);const por=portre(Object.assign({uid:'ts'},P.p,{ruh:T.son?(T.son.kat==='iyi'?'mutlu':T.son.kat==='kotu'?'kizgin':'notr'):'notr',konusuyor:true}));
 const bar=(v,m,c)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${c}"></i></span>`;const S2=T.son,H=HAL[T.hal],gor=S.beceri.hitabet>=60;const hl=hediyeler();
 return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="dust"><div class="dad2">⭐ ${esc(P.ad)}</div><span class="iktur">Tur ${T.tur}/${T.max}</span></div>
 <div class="ikbar"><span>🤝 Güven</span>${bar(T.gk,7,'linear-gradient(90deg,#3a9a4a,#8ee08a)')}<b>${T.gk}/7</b></div>
 <div class="ikbar"><span>😒 Sabır</span>${bar(T.bik,6,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${T.bik}/6</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>${S2.not?`<p class="dnot">${esc(S2.not)}</p>`:''}`:`<div class="ikbalon o">${tur1(T,P)}</div>`}
 <div class="ikhal">${gor?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne düşündüğünü kestiremiyorsun <small>(hitabet 60 olunca görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="krl" data-t="zs158" data-k="tdv">▶ Devam</button>`:`<div class="ikbtn">${YOL2.map(([n,i,a])=>`<button data-a="krl" data-t="zs158" data-k="tsc" data-n="${n}" ${n==='hediye'&&!hl.length?'disabled':''}><b>${i}</b>${a}</button>`).join('')}</div>`}
 <p class="dnot">Önce güvenini kazan: ödülün büyüklüğü bu görüşmeye bağlı. Sohbet bitmeden ayrılamazsın.</p></div>`;}
function tur1(T,P){return T.tur===1&&!T.son?P.giris:'“'+esc(T.soz)+'”';}