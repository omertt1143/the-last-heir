/* ===== ADIM 59b: şehir yapıları, olaylar, kutucuk arayüz ===== */
const KRL_YAPI={
 sur:{ad:'Sur',i:'🧱',c:[600,1200,2400],g:[10,16,24],not:'Savunma her seviyede +%18.'},
 pazar:{ad:'Pazar yeri',i:'🏪',c:[500,1000,2000],g:[8,12,18],not:'Şehir vergisi her seviyede +%10.'},
 kisla:{ad:'Kışla',i:'🏯',c:[450,900,1700],g:[8,14,20],not:'Garnizon sınırı +40, haftalık yeni asker +1.'},
 imaret:{ad:'İmaret',i:'🍲',c:[400,800,1500],g:[6,10,16],not:'Huzur her hafta +1.'}};
const krlYp=(c,k)=>((S.mulk[c]||{}).yapi||{})[k]||0;
(function(){const g=mulkGelir,s=mulkSavunma;
 mulkGelir=function(c){return Math.round(g(c)*(1+.1*krlYp(c,'pazar')));};
 mulkSavunma=function(c){const M=S.mulk[c];return Math.round(s(c)*(1+.18*krlYp(c,'sur'))*(M&&M.zayif&&S.gun<M.zayif?.9:1));};})();
const KRL_OLAY=[
 {k:'yangin',w:3,f:(c,M)=>{const d=krlYp(c,'imaret')?4:8;M.huzur=clamp(M.huzur-d,0,100);return `🔥 ${ekTR(CITIES[c].ad,'de')} çarşıda yangın çıktı; huzur −${d}.`;}},
 {k:'bereket',w:3,f:(c,M)=>{S.para+=80;return `🌾 ${ekTR(CITIES[c].ad,'de')} bereketli bir hasat oldu; hazineye 80 akçe girdi.`;}},
 {k:'kervan',w:2,f:(c,M)=>{const p=60+krlYp(c,'pazar')*40;S.para+=p;return `🐪 ${ekTR(CITIES[c].ad,'ye')} zengin bir kervan uğradı; gümrükten ${p} akçe aldın.`;}},
 {k:'veba',w:1,f:(c,M)=>{M.garnizon=Math.max(10,Math.round(M.garnizon*.9));M.huzur=clamp(M.huzur-3,0,100);return `☠ ${ekTR(CITIES[c].ad,'de')} hastalık yayıldı; garnizondan erler öldü, huzur −3.`;}},
 {k:'sur',w:3,f:(c,M)=>{if(krlYp(c,'sur')>=2)return null;M.zayif=S.gun+30;M.olay={t:'sur',gun:S.gun};return `🧱 ${CITIES[c].ad} surunda bir burç çatladı! Onarmazsan 30 gün savunma −%10.`;}}];
function krlOlay(L){L.forEach(c=>{const M=S.mulk[c];if(Math.random()>.07)return;const H=[];KRL_OLAY.forEach(o=>{for(let i=0;i<o.w;i++)H.push(o);});const o=rnd(H),m=o.f(c,M);if(m){krlHaber(m);toast(m.slice(0,60));}});}
(function(){const g=krlGun;krlGun=function(){g.apply(this,arguments);if(!S||!mulkler().length)return;mulkler().forEach(c=>{const M=S.mulk[c];if(M.insaat&&S.gun>=M.insaat.bit){M.yapi=M.yapi||{};const k=M.insaat.k;M.yapi[k]=(M.yapi[k]||0)+1;M.insaat=null;const m=`🏗 ${CITIES[c].ad}: ${KRL_YAPI[k].ad} ${M.yapi[k]}. seviyeye çıktı.`;krlHaber(m);toast(m);}
  if(S.gun%7===0){const kl=krlYp(c,'kisla'),im=krlYp(c,'imaret');if(im)M.huzur=clamp(M.huzur+im,0,100);if(kl&&M.huzur>=40&&M.garnizon<120+40*kl)M.garnizon+=1;}});
 if(S.gun%7===0)krlOlay(mulkler());};})();
function krlSehirHTML(c){const M=S.mulk[c];if(!M)return '';const ins=M.insaat;
 const ch=Object.keys(KRL_YAPI).map(k=>{const Y=KRL_YAPI[k],lv=krlYp(c,k),mx=Y.c.length;const ok=lv<mx&&!ins&&S.para>=Y.c[lv];
  return `<button class="chip" data-a="krl" data-t="yapi" data-k="${k}" data-i="${c}" ${ok?'':'disabled'}>${Y.i} ${Y.ad} · ${lv}/${mx}<small>${lv>=mx?'En üst seviye.':ins?'İnşaat sürüyor.':Y.c[lv]+' akçe, '+Y.g[lv]+' gün. '+Y.not}</small></button>`;});
 let ol='';if(M.olay&&M.olay.t==='sur')ol=`<button class="chip" data-a="krl" data-t="onar" data-i="${c}" ${S.para>=120?'':'disabled'}>🔨 Surdaki çatlağı onar<small>120 akçe. Savunma cezası kalkar.</small></button>`;
 return `<div class="sec"><h4>🏰 ${CITIES[c].ad}</h4><div class="chips"><button class="chip" data-a="krl" data-t="geri">⬅ Şehirlere dön<small>Krallık özeti.</small></button><button class="chip" data-a="krl" data-t="bilgi" data-k="${c}">🛡 Savunma · ${mulkSavunma(c)}<small>Huzur ${M.huzur}, garnizon ${M.garnizon}, vergi ${mulkGelir(c)}/hf</small></button>${ol}</div>
 <h4>🏗 Yapılar</h4>${ins?`<p class="note">🏗 İnşaat: ${KRL_YAPI[ins.k].ad} · ${Math.max(0,ins.bit-S.gun)} gün kaldı.</p>`:''}<div class="chips">${ch.join('')}</div></div>`;}
krlOzet=function(){const K=krl(),L=mulkler(),mes=mesruiyet(),sev=v=>v<25?'kötü':v<50?'zayıf':v<75?'iyi':'çok iyi';
 const T=[['⚖ Meşruiyet',mes,'Meşruiyet 70 üstünde gelir artar, 25 altında huzur düşer ve vasallar ayaklanır.']].concat(Object.keys(KRL_FAK).map(x=>[KRL_FAK[x].i+' '+KRL_FAK[x].ad,Math.round(K.fak[x]),'Sadakat 25 altına inerse ceza, 75 üstünde bonus var.']));
 return `<div class="sec"><h4>👑 ${S.devlet?esc(S.devlet.ad):'Topraklarım'} · ${unvanOyuncu()}${K.tac?' · taçlı':''}</h4><div class="chips">${T.map(t=>`<button class="chip" data-a="krl" data-t="bilgi" data-k="${esc(t[2])}">${t[0]} · ${sev(t[1])} ${t[1]}</button>`).join('')}<button class="chip" data-a="krl" data-t="bilgi" data-k="Şehir vergisi, haraç ve fermanlar dahil haftalık net gelir.">💰 Haftalık net · ${isaret(krlNet())} akçe</button></div></div>
 <div class="sec"><h4>🏰 Şehirlerim</h4><div class="chips">${L.map(c=>`<button class="chip" data-a="krl" data-t="sehir" data-k="${c}">🏰 ${CITIES[c].ad}${S.mulk[c].insaat?' 🏗':''} · savunma ${mulkSavunma(c)}<small>huzur ${S.mulk[c].huzur} · garnizon ${S.mulk[c].garnizon}</small></button>`).join('')}</div></div>
 <div class="sec">${devletHTML()}${S.devlet&&!K.tac&&L.length>=3?`<div class="chips"><button class="chip" data-a="krl" data-t="tac" ${S.para>=1200?'':'disabled'}>👑 Taç giy<small>1200 akçe. Meşruiyet +15.</small></button></div>`:''}</div>`;};
(function(){const d=krlDis,ozet=krlOzet;
 krlDis=function(){const K=krl();if(!S.devlet)return d();
  if(!UI.krlKral){const ks=krlKrallar().sort((a,b)=>krlMesafe(a)-krlMesafe(b));return `<div class="sec"><h4>🌍 Krallıklar</h4><div class="chips">${ks.map(k=>{const X=diplo(k),du=X.vasal?'vasalın':X.ittifak?'müttefik':X.d==='savas'?'savaşta':X.d==='ateskes'?'ateşkes':'barış';return `<button class="chip" data-a="krl" data-t="kral" data-k="${k}">${X.d==='savas'?'⚔':X.vasal?'🏳':X.ittifak?'🤝':'🏴'} ${KUL_AD[k]} · ${du}<small>ilişki ${X.il>0?'+':''}${Math.round(X.il)} · ${krlSehirSay(k)} şehir</small></button>`;}).join('')}</div></div>`;}
  const k=UI.krlKral;return `<div class="chips"><button class="chip" data-a="krl" data-t="geri">⬅ Krallıklara dön<small>Liste.</small></button></div>`+d().split('<div class="sec"><h4>').filter(p=>p.includes(`>${KUL_AD[k]}</b>`)).map(p=>'<div class="sec"><h4>'+p).join('');};})();
(function(){const t=krlTik;krlTik=function(a,b){
 if(a==='krl'){const x=b.dataset.t,k=b.dataset.k,i=b.dataset.i;
  if(x==='bilgi'){toast(k.length<4||CITIES[k]?'Savunma: garnizon, huzur, sur ve vali toplamı.':k);return true;}
  if(x==='sehir'){UI.krlSehir=k;render();window.scrollTo(0,0);return true;}
  if(x==='kral'){UI.krlKral=k;render();window.scrollTo(0,0);return true;}
  if(x==='geri'){UI.krlSehir=null;UI.krlKral=null;render();window.scrollTo(0,0);return true;}
  if(x==='yapi'){const M=S.mulk[i],Y=KRL_YAPI[k];if(M&&!M.insaat){const lv=krlYp(i,k);if(lv<Y.c.length&&S.para>=Y.c[lv]){S.para-=Y.c[lv];M.insaat={k,bit:S.gun+Y.g[lv],bas:S.gun};kaydet();toast(`🏗 ${ekTR(CITIES[i].ad,'de')} ${Y.ad} inşaatı başladı.`);}}render();return true;}
  if(x==='onar'){const M=S.mulk[i];if(M&&S.para>=120){S.para-=120;M.zayif=0;M.olay=null;kaydet();toast('🔨 Sur onarıldı.');}render();return true;}}
 return t(a,b);};})();
(function(){const kh=krallikHTML;krallikHTML=function(){if(UI.krlSehir&&S.mulk[UI.krlSehir]&&(UI.krlSek||'ozet')==='ozet'){return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan']].map(([k,i,a])=>`<button class="${k==='ozet'?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${krlSehirHTML(UI.krlSehir)}</div>`;}return kh();};})();
