/* ===== geç oyun para çukurları: anıtlar (şehir başına bir tane) ===== */
const KRL_ANIT={
 saray:{ad:'Saray',i:'🏛',c:4000,g:40,not:'Meşruiyet +5, şehirde huzur +10 ve haftalık vergi +%10.',ek:'Şehir sarayı yenilenir; vali yoksa bile huzur artar.'},
 camii:{ad:'Külliye / katedral',i:'🕌',c:6000,g:60,not:'Huzur haftada +2, ulema sadakati haftada +1, nam +150.'},
 akademi:{ad:'Akademi',i:'📚',c:5000,g:50,not:'Her hafta bilgi ve mühendislik +1 (sende), nam +100.'},
 donanma:{ad:'Tersane',i:'⚓',c:7000,g:70,not:'Savunma +%25, vergi +%12 (liman geliri).'},
 kale:{ad:'Büyük kale',i:'🏰',c:9000,g:90,not:'Savunma +%60. Kuşatma süresi 2 gün uzar.'}};
(function(){const g=mulkGelir,s=mulkSavunma;
 mulkGelir=function(c){const M=S.mulk[c],a=(M&&M.anit)||{};return Math.round(g(c)*(1+(a.saray?.1:0)+(a.donanma?.12:0)));};
 mulkSavunma=function(c){const M=S.mulk[c],a=(M&&M.anit)||{};return Math.round(s(c)*(1+(a.donanma?.25:0)+(a.kale?.6:0)));};
 const mg=mesruiyet;mesruiyet=function(){let b=mg();Object.values(S.mulk||{}).forEach(M=>{if(M.anit&&M.anit.saray)b+=5;});return Math.min(100,b);};
 const kg=krlGun;krlGun=function(){kg.apply(this,arguments);if(!S||!mulkler().length)return;mulkler().forEach(c=>{const M=S.mulk[c];if(M.anInsaat&&S.gun>=M.anInsaat.bit){const k=M.anInsaat.k;M.anit=M.anit||{};M.anit[k]=1;M.anInsaat=null;if(k==='saray')M.huzur=clamp(M.huzur+10,0,100);if(k==='camii')itibarEkle(150);if(k==='akademi')itibarEkle(100);const m=`🏛 ${CITIES[c].ad}: ${KRL_ANIT[k].ad} tamamlandı! Adın dillerde.`;krlHaber(m);toast(m.slice(0,60));}
  if(S.gun%7===0&&M.anit){if(M.anit.camii){M.huzur=clamp(M.huzur+2,0,100);const K=krl();K.fak.ulm=clamp(K.fak.ulm+1,0,100);}if(M.anit.akademi){beceriArt('bilgi',1);beceriArt('muhendis',1);}}});};
 const sh=krlSehirHTML;krlSehirHTML=function(c){let h=sh(c);const M=S.mulk[c];if(!M)return h;const ins=M.anInsaat,var_=M.anit||{};
  const ch=Object.keys(KRL_ANIT).map(k=>{const A=KRL_ANIT[k],y=var_[k];return `<button class="chip" data-a="krl" data-t="anit" data-k="${k}" data-i="${c}" ${y||ins||S.para<A.c?'disabled':''}>${A.i} ${A.ad} · ${y?'tamam':A.c+' akçe'}<small>${y?'İnşa edildi. '+A.not:ins?'Bir anıt inşa ediliyor.':A.g+' gün. '+A.not}</small></button>`;}).join('');
  return h.replace(/<\/div>$/,'')+`<h4>🏛 Büyük yapılar</h4>${ins?`<p class="note">🏗 ${KRL_ANIT[ins.k].ad} inşaatı · ${Math.max(0,ins.bit-S.gun)} gün kaldı.</p>`:''}<div class="chips">${ch}</div></div>`;};
 const kb=krlKusatBasla;krlKusatBasla=function(k,c){kb.apply(this,arguments);const M=S.mulk[c];if(M&&M.kusat&&M.anit&&M.anit.kale&&!M.kusat.kaleEk){M.kusat.bit+=2;M.kusat.kaleEk=1;}};
 const t=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='anit'){const k=b.dataset.k,i=b.dataset.i,M=S.mulk[i],A=KRL_ANIT[k];if(M&&A&&!M.anInsaat&&!(M.anit&&M.anit[k])&&S.para>=A.c){S.para-=A.c;M.anInsaat={k,bit:S.gun+A.g};kaydet();toast(`🏗 ${ekTR(CITIES[i].ad,'de')} ${A.ad} inşaatı başladı.`);}render();return true;}return t(a,b);};})();
