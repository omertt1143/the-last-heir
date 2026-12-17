/* ===== ADIM 61: kuşatma yönetimi, vasal ordusu, darbe ===== */
function krlKusatCoz(c,iptal){const M=S.mulk[c];if(!M||!M.kusat)return;const Q=M.kusat,k=Q.k,X=diplo(k);M.kusat=null;if(iptal)return;
 const t=Q.t,s=Math.round(mulkSavunma(c)*(1+Q.ek));
 if(s>=t){X.skor=Math.min(100,X.skor+8);M.garnizon=Math.max(10,Math.round(M.garnizon*.97));krlHaber(`🛡 ${KUL_AD[k]} ordusu ${ekle(CITIES[c].ad,'yi')} kuşattı; surlardan püskürttün (savunma ${s} / saldırı ${t}).`);toast('🛡 '+CITIES[c].ad+' kuşatması püskürtüldü');}
 else{X.skor=Math.max(-100,X.skor-15);X.dinlen=S.gun+28;M.eski=k;mulkKaybet(c,'saldiri',s,t);}}
function krlKusatBasla(k,c){const M=S.mulk[c];if(!M||M.kusat)return;if(M.tefeci&&S.gun-(M.alinan||0)<120)return;const t=Math.round(mulkTehdit(c)*(0.8+Math.random()*.5)*(1+Math.min(krlSehirSay(k),12)/16));
 M.kusat={k,t,bit:S.gun+5,ek:0,sorti:false};const m=`⚔ ${KUL_AD[k]} ordusu ${ekle(CITIES[c].ad,'yi')} kuşattı! 5 gün içinde karar ver: Krallık › ${CITIES[c].ad}.`;krlHaber(m);toast('⚔ '+CITIES[c].ad+' kuşatma altında!');}
const KRL_DARBE_SAY={ord:'Ordu ağaları',tuc:'Esnaf ve tüccar',ulm:'Ulema'};
function krlDarbe(){const K=krl(),L=mulkler();const f=K.komplo.f;K.komplo=null;K.tac=false;
 const zen=L.slice().sort((a,b)=>mulkGelir(b)-mulkGelir(a))[0];if(zen){const M=S.mulk[zen];S.sahip[zen]=M.eski;if(M.vali&&S.yoldas.length<3)S.yoldas.push(M.vali);delete S.mulk[zen];lordUygula();}
 S.para=Math.round(S.para*.7);Object.keys(K.fak).forEach(x=>K.fak[x]=45);K.varis=K.varis;
 const m=`🗡 ${KRL_DARBE_SAY[f]} saray darbesi yaptı! Tacın elinden alındı, ${zen?CITIES[zen].ad+' şehrini yitirdin, ':''}hazinenin bir kısmı yağmalandı. Tacı yeniden giymen gerek.`;krlHaber(m);toast('🗡 Saray darbesi!');}
(function(){const g=krlGun;krlGun=function(){g.apply(this,arguments);if(!S)return;const L=mulkler();if(!L.length)return;const K=krl();
 L.forEach(c=>{const M=S.mulk[c];if(M&&M.kusat){if(diplo(M.kusat.k).d!=='savas')krlKusatCoz(c,true);else if(S.gun>=M.kusat.bit)krlKusatCoz(c);}});
 if(K.komplo&&S.gun>=K.komplo.bit)krlDarbe();
 else if(!K.komplo&&S.gun%7===0&&S.devlet){const mes=mesruiyet(),ks=Object.keys(K.fak).sort((a,b)=>K.fak[a]-K.fak[b]);if(mes<35&&K.fak[ks[0]]<30&&Math.random()<.3){K.komplo={f:ks[0],gun:S.gun,bit:S.gun+14};const m=`🗡 ${KRL_DARBE_SAY[ks[0]]} sana karşı komplo kuruyor! 14 gün içinde Divan'dan karar ver.`;krlHaber(m);toast('🗡 Komplo kokusu!');}}};})();
// haftalık saldırı artık kuşatma başlatır
(function(){const f=krlHaftalik;krlHaftalik=function(L){const ols=L.map(c=>S.mulk[c]);f.apply(this,arguments);};})();
(function(){const t=krlTik,d=krlDivan,sh=krlSehirHTML,dis=krlDis;
 krlDivan=function(){const K=krl();let kp='';if(K.komplo){const C=K.komplo;kp=`<div class="sec"><h4>🗡 Komplo!</h4><p class="note">${KRL_DARBE_SAY[C.f]} tacını elinden almak istiyor. ${Math.max(0,C.bit-S.gun)} gün içinde karar vermezsen darbe olur.</p><div class="chips"><button class="chip" data-a="krl" data-t="bastir" ${orduSay()>=30&&S.para>=200?'':'disabled'}>⛓ Bastır<small>200 akçe, en az 30 asker. Sadakat −15, korku +10.</small></button><button class="chip" data-a="krl" data-t="taviz" ${S.para>=300?'':'disabled'}>🤝 Taviz ver · 300 akçe<small>Sadakat +25. Komplo dağılır.</small></button></div></div>`;}return kp+d();};
 krlSehirHTML=function(c){let h=sh(c);const M=S.mulk[c];if(M&&M.kusat){const Q=M.kusat,s=Math.round(mulkSavunma(c)*(1+Q.ek));
  const ch=`<div class="sec"><h4>⚔ Kuşatma · ${Math.max(0,Q.bit-S.gun)} gün</h4><p class="note">${KUL_AD[Q.k]} ordusu surların önünde. Tahmini savunma <b>${s}</b> / saldırı <b>≈${Q.t}</b>. ${S.sehir===c?'Ordun şehirde, savunmaya katılıyor.':'Ordun şehirde olursa savunmaya katılır.'}</p><div class="chips"><button class="chip" data-a="krl" data-t="dagit" data-i="${c}" ${S.para>=100&&Q.ek<.4?'':'disabled'}>💰 Garnizona bahşiş · 100 akçe<small>Savunma +%10 (en çok +%40).</small></button><button class="chip" data-a="krl" data-t="sorti" data-i="${c}" ${!Q.sorti&&M.garnizon>=30?'':'disabled'}>⚔ Sorti<small>Garnizonun %10'u kaybedilir, savunma +%20.</small></button><button class="chip" data-a="krl" data-t="rusvet" data-i="${c}" ${S.para>=Math.round(Q.t*0.6)?'':'disabled'}>🪙 Rüşvet · ${Math.round(Q.t*0.6)} akçe<small>Komutanı satın alırsın; ordu çekilir. Saldırı gücünün %60'ı kadar pahalı.</small></button></div></div>`;h=h.replace('<h4>🏗 Yapılar</h4>',ch.replace(/^<div class="sec">/,'').replace(/<\/div><\/div>$/,'</div>')+'<h4>🏗 Yapılar</h4>');}return h;};
 krlDis=function(){let h=dis.apply(this,arguments);const k=UI.krlKral;if(!k||!S.devlet)return h;const X=diplo(k);if(!(X.vasal||X.ittifak))return h;
  const n=krlSehirSay(k),say=Math.round((X.vasal?25:15)*Math.max(1,n)),bek=Math.max(0,(X.cagir||-99)+30-S.gun),bos=cap()-orduSay();
  const b=`<div class="chips"><button class="chip" data-a="krl" data-t="cagir" data-k="${k}" ${bek===0&&bos>0&&!S.aktif?'':'disabled'}>📯 Ordusunu çağır · +${Math.min(say,Math.max(0,bos))} asker<small>${bek?bek+' gün sonra tekrar.':bos<=0?'Ordu sınırın dolu.':X.vasal?'Vasalın birliklerini gönderir; 30 günde bir.':'Müttefik yardım birliği yollar (ilişki −5); 30 günde bir.'}</small></button></div>`;
  return h.replace('<div class="chips">',b+'<div class="chips">');};
 krlTik=function(a,b){if(a==='krl'){const x=b.dataset.t,k=b.dataset.k,i=b.dataset.i,K=krl();
  if(x==='cagir'){const X=diplo(k),n=krlSehirSay(k),say=Math.min(Math.round((X.vasal?25:15)*Math.max(1,n)),cap()-orduSay());if(say>0&&S.gun-(X.cagir||-99)>=30){askerEkle('acemi',say);X.cagir=S.gun;if(!X.vasal)X.il=clamp(X.il-5,-100,100);const m=`📯 ${KUL_AD[k]} ${say} askerlik birlik gönderdi.`;krlHaber(m);toast(m);}kaydet();render();return true;}
  if(x==='dagit'){const M=S.mulk[i];if(M&&M.kusat&&S.para>=100&&M.kusat.ek<.4){S.para-=100;M.kusat.ek+=.1;toast('Garnizona bahşiş dağıtıldı.');}kaydet();render();return true;}
  if(x==='sorti'){const M=S.mulk[i];if(M&&M.kusat&&!M.kusat.sorti&&M.garnizon>=30){M.kusat.sorti=true;M.kusat.ek+=.2;M.garnizon=Math.round(M.garnizon*.9);toast('⚔ Sorti çıkıldı.');}kaydet();render();return true;}
  if(x==='rusvet'){const M=S.mulk[i];if(M&&M.kusat){const c=Math.round(M.kusat.t*0.6);if(S.para>=c){S.para-=c;const kk=M.kusat.k;M.kusat=null;diplo(kk).dinlen=S.gun+21;const m=`🪙 ${KUL_AD[kk]} komutanına ${c} akçe verdin; ordu ${CITIES[i].ad} önünden çekildi.`;krlHaber(m);toast(m.slice(0,60));}}kaydet();render();return true;}
  if(x==='bastir'&&K.komplo&&orduSay()>=30&&S.para>=200){S.para-=200;K.fak[K.komplo.f]=clamp(K.fak[K.komplo.f]-15,0,100);korkuEkle(10);const m='⛓ Komplocuları bastırdın; elebaşılar zindana atıldı.';K.komplo=null;krlHaber(m);toast(m);kaydet();render();return true;}
  if(x==='taviz'&&K.komplo&&S.para>=300){S.para-=300;K.fak[K.komplo.f]=clamp(K.fak[K.komplo.f]+25,0,100);const m='🤝 Tavizlerle komplo dağıldı.';K.komplo=null;krlHaber(m);toast(m);kaydet();render();return true;}}
  return t(a,b);};})();

function krlUyariHTML(){try{if(!S||!S.mulk)return '';const L=mulkler();let h='';
 L.forEach(c=>{const M=S.mulk[c];if(M&&M.kusat)h+=`<div class="hedefserit" style="border-color:#b3261e;background:rgba(120,30,20,.35)" data-a="krlGit" data-k="${c}">⚔ <b>${CITIES[c].ad} kuşatma altında</b><small>${Math.max(0,M.kusat.bit-S.gun)} gün kaldı · karar vermek için dokun</small></div>`;});
 const K=S.krl;if(K&&K.komplo)h+=`<div class="hedefserit" style="border-color:#b3261e;background:rgba(120,30,20,.35)" data-a="krlGit" data-k="_divan">🗡 <b>Saray'da komplo</b><small>${Math.max(0,K.komplo.bit-S.gun)} gün kaldı · Divan'a git</small></div>`;
 return h;}catch(e){return '';}}
(function(){const t=krlTik;krlTik=function(a,b){if(a==='krlGit'){const k=b.dataset.k;UI.sekme='krallik';UI.krlKral=null;if(k==='_divan'){UI.krlSek='divan';UI.krlSehir=null;}else{UI.krlSek='ozet';UI.krlSehir=k;}render();window.scrollTo(0,0);return true;}return t(a,b);};})();
