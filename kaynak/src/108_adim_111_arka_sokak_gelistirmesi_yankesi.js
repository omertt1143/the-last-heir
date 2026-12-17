/* ================= ADIM 111: ARKA SOKAK GELİŞTİRMESİ — yankesicilik sekmesi · lord eşine erken yaklaşma · sokaktan isyan ================= */
(function(){
if(typeof window==='undefined'||window.__sk111)return;window.__sk111=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};y.lider=y.lider||{};y.cete=y.cete||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;
const bb=c=>CITY_EK[c].b;
const cete=c=>{const y=Y();if(!y.cete[c]){const h=tohum('cete85'+c),L=kulIsim(c).h;y.cete[c]={lider:L[h%L.length],n:7+bb(c)*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}return y.cete[c];};
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bar=(v,col,ad)=>`<div style="margin:3px 0"><small style="color:var(--muted)">${ad} ${Math.round(v)}/100</small><div style="height:7px;border-radius:4px;background:#0006"><div style="height:7px;border-radius:4px;width:${clamp(v,0,100)}%;background:${col}"></div></div></div>`;
const ISY=c=>{S.isyan111=S.isyan111||{};return S.isyan111[c]=S.isyan111[c]||{ates:0,hazir:0,son:-9};};

/* ---------------- YANKESİCİLİK ---------------- */
const HEDEF=window.__HEDEF112=[
 {k:'halk',ad:'Pazar kalabalığı',ik:'🧺',b:.42,od:[30,90],ce:40,dm:6,hs:3,not:'Az riskli, az kazançlı.'},
 {k:'tuccar',ad:'Şişman tüccarın kesesi',ik:'💰',b:.30,od:[110,260],ce:90,dm:12,hs:6,not:'Adamları yakalarsa sert döver.'},
 {k:'asker',ad:'Sarhoş askerin kemeri',ik:'🪖',b:.24,od:[160,340],ce:120,dm:18,hs:8,not:'Kılıçlı biri; yakalanmak pahalı.'},
 {k:'soylu',ad:'Soylunun maiyeti',ik:'👑',b:.16,od:[320,700],ce:250,dm:22,hs:14,lord:-12,nam:1,not:'Büyük kese; yakalanırsan lord duyar.'}];
function cepSans(h,c){const y=Y();return clamp(h.b+(S.beceri.izsurme||0)/600+(S.beceri.ticaret||0)/2500+y.saygi/500-y.heat/350,.06,.85);}
function cepYap(k){const c=S.sehir,y=Y(),h=HEDEF.find(x=>x.k===k);if(!h||!y.bilgi.cep||S.aktif)return null;
 if(h.nam&&nam()<h.nam)return null;
 y.cepGun=y.cepGun===gn()?y.cepGun:gn();y.cepSay=(y.cepGunKey===gn())?y.cepSay:0;y.cepGunKey=gn();
 if((y.cepSay||0)>=3)return '🕵 Bugün üç kere denedin; mahalle seni tanımaya başladı. Yarın yine dene.';
 if(y.heat>=90)return '🚨 Aranman çok yüksek; her köşede göz var. Önce ortalık yatışsın.';
 y.cepSay=(y.cepSay||0)+1;
 const p=cepSans(h,c);
 if(Math.random()<p){const g=Math.round(rr(h.od[0],h.od[1])*(0.7+bb(c)*0.3));S.para+=g;heat(h.hs);y.saygi++;kazan('izsurme',h===HEDEF[0]?2:4);
  return `${h.ik} ${h.ad}: kalabalıkta bir omuz, bir bıçak, bir an... Kese cebinde. +${fmt(g)} akçe. (aranma +${h.hs})`;}
 const ce=Math.min(S.para,h.ce);S.para-=ce;S.can=Math.max(5,(S.can??100)-h.dm);heat(h.hs*2);
 let ek='';if(h.lord){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+h.lord,0,100);ek=` ${CITY_EK[c].lord} olayı duydu; ilişkiniz bozuldu.`;}
 return `🚨 ${h.ad}: elin yakalandı! Dayak yedin (can −${h.dm}) ve ${fmt(ce)} akçe ceza ödedin. (aranma +${h.hs*2})${ek}`;}
function cepHTML(){const c=S.sehir,y=Y(),mes=!!S.aktif;
 if(!y.bilgi.cep)return `<div class="sec"><h4>👛 Yankesicilik</h4><p class="note">Bu işi bilmiyorsun. Önce <b>📜 Yasak bilgi</b> sekmesinden Yankesicilik dersi almalısın (350 akçe).</p><div class="chips"><button class="chip" data-a="krl" data-t="y85" data-k="sek" data-v="bilgi">📜 Yasak bilgiye git</button></div></div>`;
 const kal=3-((y.cepGunKey===gn()?y.cepSay:0)||0);
 return `<div class="sec"><h4>👛 Yankesicilik</h4><p class="note">Kalabalığın içinde kimin cebinin dolu, kimin gözünün açık olduğunu biliyorsun. Başarı şansı <b>izsürme</b> ve <b>ticaret</b> becerine, <b>saygına</b> bağlı; aranman yükseldikçe düşer. Günde en çok 3 deneme. Bugün kalan: <b>${kal}</b>.</p>
 <div class="chips">${HEDEF.map(h=>{const p=Math.round(cepSans(h,c)*100),kil=h.nam&&nam()<h.nam;return `<button class="chip" data-a="mg112" data-g="cep" data-h="${h.k}" ${mes||kal<=0||kil||y.heat>=90?'disabled':''}>${h.ik} ${h.ad} · şans ≈ %${p}<small>${kil?'Nam '+NAM[h.nam].ad+' gerek.':`Kazanç ~${h.od[0]}–${h.od[1]} akçe · ${h.not}`}</small></button>`;}).join('')}</div></div>`;}

/* ---------------- SOKAKTAN İSYAN ---------------- */
function isyanGuc(c){const y=Y(),C=cete(c),I=ISY(c);const P=C.n*5+I.ates*1.5+I.hazir*2+y.saygi*0.5+orduSay()*1.2;const G=Math.round(sehirGarnizon(c)*0.35)+40;return {P,G,p:clamp(P/(P+G),.1,.88)};}
function isyanHTML(){const c=S.sehir,y=Y(),C=cete(c),I=ISY(c),mes=!!S.aktif,sahip=sahipOf(c);
 if(sahip==='oyuncu')return `<div class="sec"><h4>🔥 Sokak isyanı</h4><p class="note">${CITIES[c].ad} zaten senin. Halk seni ayakta tutuyor.</p></div>`;
 const L=!!y.lider[c],gs=isyanGuc(c),sart=[[L,'Çetenin başındasın'],[C.n>=10,`En az 10 çete adamı (${C.n})`],[I.ates>=50,`Halkın öfkesi 50 (${Math.round(I.ates)})`],[I.hazir>=40,`Silah hazırlığı 40 (${Math.round(I.hazir)})`],[y.heat<=80,'Aranma 80 altında'],[(S.can??100)>40,'Canın 40 üstünde']];
 const hazir=sart.every(s=>s[0]);
 return `<div class="sec"><h4>🔥 Sokak isyanı — ${CITIES[c].ad}</h4><p class="note">Surlar yerine sokaklar: halkı fısıltıyla ısıt, çetene silah dağıt, bir gece fenerleri aynı anda söndür. ${KUL_AD[sahip]} garnizonu içerden çökerse şehir senin olur. Başarısız olursan çete dağılır, sen de yaralanırsın.</p>
 ${bar(I.ates,'#d8483a','🔥 Halkın öfkesi')}${bar(I.hazir,'#6a8fd8','🗡 Silah hazırlığı')}${bar(clamp(C.n*4,0,100),'#8a7a5a',`🏴 Çete gücü (${C.n} adam)`)}
 <div class="chips"><button class="chip" data-a="sk111" data-k="ayak" ${mes||I.son===gn()||S.para<120?'disabled':''}>📣 Mahalleyi ayağa kaldır · 120 akçe<small>Meyhane ve hamam köşelerinde fısıltı. Öfke +12 civarı. Günde bir.</small></button>
 <button class="chip" data-a="sk111" data-k="silah" ${mes||!L||S.para<250||I.hazir>=100?'disabled':''}>🗡 Çeteye silah dağıt · 250 akçe<small>${L?'Hazırlık +15; aranma +8.':'Çetenin başında olmalısın.'}</small></button></div>
 <p class="muted">${sart.map(s=>`${s[0]?'✅':'⬜'} ${s[1]}`).join('<br>')}</p>
 <p class="note">Tahmini başarı şansı: <b>%${Math.round(gs.p*100)}</b> (senin gücün ${Math.round(gs.P)} / içerdeki savunma ${Math.round(gs.G)})</p>
 <div class="chips"><button class="chip savasac" data-a="sk111" data-k="baslat" ${mes||!hazir?'disabled':''}>🔥 İsyanı başlat<small>Şehri ele geçirme şansı. Kaybedersen çetenin yarısını ve canını yitirirsin.</small></button></div></div>`;}
function isyanYap(k){const c=S.sehir,y=Y(),C=cete(c),I=ISY(c);if(S.aktif||sahipOf(c)==='oyuncu')return null;
 if(k==='ayak'){if(I.son===gn()||S.para<120)return null;S.para-=120;I.son=gn();const g=Math.round(12+(S.beceri.hitabet||0)/80+Math.random()*4);I.ates=clamp(I.ates+g,0,100);heat(5);kazan('hitabet',3);return `📣 Meyhanelerde, hamam köşelerinde, çeşme başlarında fısıldadın. Halkın öfkesi arttı (+${g}). Aranma +5.`;}
 if(k==='silah'){if(!y.lider[c]||S.para<250||I.hazir>=100)return null;S.para-=250;I.hazir=clamp(I.hazir+15,0,100);heat(8);return `🗡 Çete adamlarına kılıç, pala ve hançer dağıttın. Hazırlık ${Math.round(I.hazir)}/100. Aranma +8.`;}
 if(k==='baslat'){if(!y.lider[c]||C.n<10||I.ates<50||I.hazir<40||y.heat>80||(S.can??100)<=40)return null;
  const gs=isyanGuc(c),eski=sahipOf(c);
  if(Math.random()<gs.p){const kayip=Math.round(C.n*0.3);C.n=Math.max(5,C.n-kayip);y.saygi+=40;itibarEkle(60);heat(-Math.min(30,y.heat));
   Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=clamp((S.lordIliski[k2]||0)-20,0,100));
   const m=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=70;}catch(e){}delete S.isyan111[c];
   return `🔥 Gece yarısı fenerler aynı anda söndü. Sokaklardan çıkan kalabalık kapıları kırdı; garnizon içerden çöktü. ${m} (çeteden ${kayip} adam kaybettin; halk seni hâlâ destekliyor.)`;}
  C.n=Math.max(3,Math.round(C.n*0.5));S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,500));heat(30);I.ates=0;I.hazir=Math.floor(I.hazir/2);S.lordIliski[c]=0;
  let ek='';if(Math.random()<.5){delete y.lider[c];ek=' Çetenin başındaki yerini de kaybettin.';}
  return `💥 İsyan sönük başladı; garnizon önceden uyarılmıştı. Çetenin yarısı kırıldı, sen yaralı halde kaçtın (can −30, 500 akçe kaybı, aranma +30).${ek}`;}
 return null;}

/* ---------------- ARAYÜZ ---------------- */
const SEK=[['isyan','🔥 Sokak isyanı']];
const _pi=panelIcerik;
PANEL_ON.push(k=>{if(k==='arka'&&UI.arkaSek==='cep')UI.arkaSek='bilgi';});PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 try{if((UI.arkaSek||'dovus')==='bilgi'&&Y().bilgi.cep){const q=h.lastIndexOf('</div>');h=h.slice(0,q)+cepHTML()+h.slice(q);}}catch(e){}
 const sk=UI.arkaSek||'dovus',my=SEK.some(s=>s[0]===sk);
 const btns=SEK.map(([v,a])=>`<button class="${sk===v?'on':''}" data-a="krl" data-t="y85" data-k="sek" data-v="${v}">${a}</button>`).join('');
 const i=h.indexOf('<div class="seg wrap">');
 if(i<0)return h;const j=h.indexOf('</div>',i);
 let out=h.slice(0,j)+btns+h.slice(j);
 if(my){/* seçili sekme bizimse: orijinal içeriği (çete sekmesi) atıp kendi içeriğimizi koy */
  const a=out.indexOf('</div>',out.indexOf('<div class="seg wrap">'))+6;
  out=out.slice(0,a)+`<div class="${UI.arkaAnim?'arkain':''}">`+(sk==='cep'?cepHTML():isyanHTML())+'</div>';
  /* 'on' vurgusunu düzelt: orijinaldeki seçili düğmeyi kaldır */
  const s0=out.indexOf('<div class="seg wrap">'),s1=out.indexOf('</div>',s0);
  out=out.slice(0,s0)+out.slice(s0,s1).replace(/class="on" data-a="krl" data-t="y85" data-k="sek" data-v="(?!cep|isyan)/g,'class="" data-a="krl" data-t="y85" data-k="sek" data-v="')+out.slice(s1);}
 return out;}});
const _kt=krlTik;
krlTik=function(a,b){if(a==='sk111'){const d=b.dataset;yap(()=>{try{return d.k==='cep'?cepYap(d.h):isyanYap(d.k);}catch(e){if(window.console)console.error('sk111',e);return null;}});return true;}return _kt.apply(this,arguments);};

/* ---------------- LORDUN EŞİ: erken seviyede kolaylaştırma ---------------- */
const X=window.__as9;
if(false&&X&&X.eylem){const _e=X.eylem;
 X.eylem=function(e,key){const A=S.ask9||{},s=(A.sv||{})[key];
  if(s&&s.tur==='lord'&&nam()<2&&(S.sehir===s.c)&&!S.aktif&&!S.savas&&!S.duello&&!S.enc){
   if(e==='tanis'&&nam()<1){s.tanis=true;s.gonul=(s.gonul||0)+10;s.risk=(s.risk||0)+2;
    S.aw={tip:'sonuc',sahne:'gece',m:`Arka sokaktan bir dellâl kadın aracı oldu: ${s.ad} bir pazar günü cariyeleriyle çıktığında göz göze geldiniz. Namın yok ama gözün keskin; ${s.kim} olduğunu biliyorsun. Bu oyun tehlikeli ama kapı aralandı. (gönül +10)`,ba:'Devam',don:'kisi',key};kaydet();render();window.scrollTo(0,0);return;}
   if(e==='mektup'||e==='hediye'){const g0=s.gonul;const r=_e.apply(this,arguments);
    if(s.gonul>g0){const ek=6;s.gonul=clamp(s.gonul+ek,0,100);if(S.aw&&S.aw.m){S.aw.m+=` (acemi şansı: gönül +${ek})`;render();}}return r;}
   if(e==='bulus'&&s.gonul>=30&&s.gonul<40){const g0=s.gonul,d=40-g0;s.gonul=40;const r=_e.apply(this,arguments);s.gonul=Math.max(0,s.gonul-d);return r;}
  }
  return _e.apply(this,arguments);};}
})();
