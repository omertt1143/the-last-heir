/* ================= ADIM 138: YERALTI BARONLUĞU — Krallık sekmesi, iç isyan, lorda meydan okuma ================= */
(function(){
if(typeof window==='undefined'||window.__baron138)return;window.__baron138=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=S.yeralti.heat||0;S.yeralti.saygi=S.yeralti.saygi||0;S.yeralti.lider=S.yeralti.lider||{};S.yeralti.cete=S.yeralti.cete||{};return S.yeralti;};
const B=()=>{S.baron138=S.baron138||{har:{},ilan:0};S.baron138.har=S.baron138.har||{};return S.baron138;};
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const led=()=>{const y=Y();return Object.keys(y.lider).filter(c=>y.lider[c]&&CITIES[c]&&!own(c));};
const cn=c=>{const C=Y().cete[c];return C?C.n:10;};
const ISY=c=>{S.isyan111=S.isyan111||{};return S.isyan111[c]=S.isyan111[c]||{ates:0,hazir:0,son:-9};};
const HAR=[{ad:'Hafif haraç',m:2,at:-1,hh:0},{ad:'Orta haraç',m:3,at:1,hh:.5},{ad:'Ağır haraç',m:4.5,at:3,hh:1.5}];
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const unvan=n=>n>=7?'Yeraltı Kralı':n>=5?'Büyük Baron':n>=3?'Yeraltı Baronu':'Mahalle patronu';
window.__baron138={ok:()=>led().length>=3||(B().ilan>0)};
/* menü kapısını aç: Krallık sekmesi baronlara da görünür */
/* krallık ekranına Yeraltı sekmesi */
function guc(c){const y=Y(),I=ISY(c);const P=cn(c)*5+I.ates*1.5+I.hazir*2+y.saygi*.5+(typeof orduSay==='function'?orduSay():0)*1.2+led().length*12+nam()*15;const G=Math.round(sehirGarnizon(c)*.35)+40;return {P,G,p:cl(P/(P+G),.1,.9)};}
function bar(l,v,c){return `<div class="sk"><span>${l}</span><span class="bar"><i style="width:${cl(v,0,100)}%;background:${c}"></i></span><b>${Math.round(v)}</b></div>`;}
function yeraltiHTML(){const y=Y(),L=led(),b=B(),dis=mesgul()?'disabled':'';
 let h=`<div class="sec"><h4>🕳 Yeraltı Baronluğu · ${unvan(L.length)}</h4><p class="note">${L.length} şehrin arka sokaklarında sözün geçiyor. Haraç topla, öfkeyi ısıt; ya da bir şehri içeriden çökert. Üç şehir baronluk, beş şehir büyük baronluk, yedi şehir yeraltı krallığı demektir.</p>`;
 let top=0;L.forEach(c=>{top+=Math.round(cn(c)*HAR[b.har[c]||1].m);});
 h+=`<p class="note">Haftalık haraç: <b>${fm(top)}</b> akçe · aranma ${Math.round(y.heat)} · saygı ${y.saygi} · nam ${NAM?NAM[nam()].ad:''}</p></div>`;
 if(!L.length)return h+'<div class="sec"><p class="note">Henüz hiçbir şehirde çete reisi değilsin. Arka sokaklarda “Çete ve tefeci” sekmesinden reisleri yen.</p></div>';
 L.forEach(c=>{const I=ISY(c),har=b.har[c]||1,g=guc(c),E=CITY_EK[c],aci=S.sehir===c,n=cn(c);
  const sartI=[[n>=8,`çete ≥8 (${n})`],[I.ates>=35,`öfke ≥35 (${Math.round(I.ates)})`],[I.hazir>=30,`silah ≥30 (${Math.round(I.hazir)})`],[y.heat<=85,'aranma ≤85'],[(S.can??100)>40,'can >40'],[nam()>=1,'nam ≥ Tanınan']];
  const okI=sartI.every(s=>s[0]),sartM=[[nam()>=2,'nam ≥ Saygın'],[n>=12,'çete ≥12'],[y.saygi>=40,'saygı ≥40'],[(S.can??100)>50,'can >50']],okM=sartM.every(s=>s[0]);
  h+=`<div class="sec"><h4>🏴 ${esc(CITIES[c].ad)} <small>(${esc(E.unvan)} ${esc(E.lord)})</small></h4>${bar('Çete',n*4,'#8a7a5a')}${bar('Halkın öfkesi',I.ates,'#d8483a')}${bar('Silah hazırlığı',I.hazir,'#6a8fd8')}
  <div class="chips"><button class="chip" data-a="krl" data-t="br138" data-k="har" data-c="${c}">💰 ${HAR[har].ad} ↻<small>Haftalık ${fm(Math.round(n*HAR[har].m))} akçe; öfke ${HAR[har].at>0?'+':''}${HAR[har].at}/hafta.</small></button>
  <button class="chip" data-a="krl" data-t="br138" data-k="isyan" data-c="${c}" ${(!aci||!okI||dis)?'disabled':''}>🔥 İç isyan başlat · şans ≈ %${Math.round(g.p*100)}<small>${aci?'':'Şehirde olmalısın. '}${sartI.filter(s=>!s[0]).map(s=>s[1]).join(', ')||'Hazırsın.'}</small></button>
  <button class="chip" data-a="krl" data-t="br138" data-k="meydan" data-c="${c}" ${(!aci||!okM||dis)?'disabled':''}>⚔ ${esc(E.lord)}’a meydan oku<small>${aci?'':'Şehirde olmalısın. '}Teke tek dövüş. ${sartM.filter(s=>!s[0]).map(s=>s[1]).join(', ')||'Kazanırsan şehir senin.'}</small></button></div></div>`;});
 return h;}
const _kh=krallikHTML;
krallikHTML=function(){
 const sek=UI.krlSek||'ozet',L=led(),mk=typeof mulkler==='function'?mulkler().length:0;
 const tabs=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan'],['yeralti','🕳','Yeraltı']];
 const seg=(on,list)=>`<div class="seg">${list.map(([k,i,a])=>`<button class="${on===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>`;
 if(!mk)return `<div class="win"><h3>❖ Krallığım</h3>${seg('yeralti',[['yeralti','🕳','Yeraltı']])}${yeraltiHTML()}</div>`;
 if(sek==='yeralti')return `<div class="win"><h3>❖ Krallığım</h3>${seg('yeralti',tabs)}${yeraltiHTML()}</div>`;
 let h=_kh.apply(this,arguments);
 try{const i=h.indexOf('<div class="seg">'),j=h.indexOf('</div>',i);if(i>=0)h=h.slice(0,j)+`<button class="" data-a="krlSek" data-k="yeralti">🕳 Yeraltı</button>`+h.slice(j);}catch(e){}
 return h;};
/* eylemler */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='br138'))return _kt.apply(this,arguments);
 const c=d.c,y=Y(),bb=B();let m=null,chg=[];
 try{
  if(d.k==='har'){bb.har[c]=((bb.har[c]===undefined?1:bb.har[c])+1)%3;m=`💰 ${CITIES[c].ad}: ${HAR[bb.har[c]].ad} düzenine geçildi.`;}
  else if(d.k==='isyan'){if(mesgul()||S.sehir!==c||own(c))return true;const I=ISY(c),n=cn(c);
   if(!(n>=8&&I.ates>=35&&I.hazir>=30&&y.heat<=85&&(S.can??100)>40&&nam()>=1))return true;
   const g=guc(c),eski=sahipOf(c);
   if(Math.random()<g.p){const kay=Math.round(n*.25);if(y.cete[c])y.cete[c].n=Math.max(5,n-kay);y.saygi+=40;itibarEkle(70);y.heat=Math.max(0,y.heat-Math.min(30,y.heat));
    Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=cl((S.lordIliski[k2]||0)-20,0,100));
    const r=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=70;}catch(e){}delete S.isyan111[c];
    S.hikayeKart={baslik:'Şehir içeriden çöktü',satir:[`${esc(CITIES[c].ad)}’da fenerler aynı anda söndü; garnizon içeriden çözüldü.`,'Barondan hükümdara giden yolun ilk kapısı açıldı.'],odul:`Şehir senin · çeteden ${kay} adam kayıp`,dugme:'Tamam'};
    m='🔥 İç isyan başarılı! '+r;}
   else{if(y.cete[c])y.cete[c].n=Math.max(3,Math.round(n*.5));S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,500));y.heat=cl(y.heat+30,0,100);I.ates=0;I.hazir=Math.floor(I.hazir/2);S.lordIliski[c]=0;
    let ek='';if(Math.random()<.4){y.lider[c]=false;ek=' Çetenin başındaki yerini de kaybettin.';}
    m=`💥 İç isyan bastırıldı: çetenin yarısı kırıldı, can −30, 500 akçe kaybı, aranma +30.${ek}`;}}
  else if(d.k==='meydan'){if(mesgul()||S.sehir!==c||own(c))return true;const n=cn(c);if(!(nam()>=2&&n>=12&&y.saygi>=40&&(S.can??100)>50))return true;
   const E=CITY_EK[c];duelloBaslat({tip:'lordmey',ad:E.unvan+' '+E.lord,hasar:16+(E.b||1),sure:2.7,ek:1+Math.floor((E.b||1)/2),c});kaydet();render();return true;}
 }catch(e){if(window.console)console.error('br138',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
/* lord düellosu sonucu */
const _db=duelloBitir;
duelloBitir=function(z){const d=S.duello;if(!(d&&d.tip==='lordmey'))return _db.apply(this,arguments);
 const p=snap(),c=d.c,y=Y();d.bitti=true;d.zafer=z;
 if(z){const eski=sahipOf(c);Object.keys(CITIES).filter(k2=>sahipOf(k2)===eski).forEach(k2=>S.lordIliski[k2]=cl((S.lordIliski[k2]||0)-25,0,100));
  y.saygi+=30;itibarEkle(120);S.korku=cl((S.korku||0)+8,0,100);const r=fethet(c);try{if(S.mulk&&S.mulk[c])S.mulk[c].huzur=60;}catch(e){}
  d.sonMetin=`⚔ ${d.ad} meydanda yere serildi! Muhafızlar kılıç bıraktı, halk kapıları açtı. ${r}`;}
 else{S.can=Math.max(5,(S.can??100)-30);S.para=Math.max(0,S.para-Math.min(S.para,400));S.lordIliski[c]=0;y.heat=cl(y.heat+25,0,100);let ek='';if(Math.random()<.4){y.lider[c]=false;ek=' Çetenin başındaki yerini de kaybettin.';}
  d.sonMetin=`⚔ ${d.ad} seni yere serdi. Can −30, 400 akçe fidye ve aranma +25; lord artık seni düşman biliyor.${ek}`;}
 d.chg=fark(p);};
/* haftalık haraç, baronluk ilanı */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const L=led(),b=B(),y=Y();
 if(L.length>=3&&!b.ilan){b.ilan=S.gun;S.hikayeKart={baslik:'Yeraltı Baronu',satir:[`${L.length} şehrin arka sokaklarında adın fısıltıyla anılıyor.`,'Artık Krallık sekmesinde “🕳 Yeraltı” bölümünden haraç düzenini ve şehir ele geçirme planlarını yönetebilirsin.'],odul:'Krallık sekmesinde Yeraltı bölümü açıldı',dugme:'Tamam'};}
 if(S.gun%7===1&&L.length){let top=0;L.forEach(c=>{const hr=HAR[b.har[c]===undefined?1:b.har[c]],n=cn(c),I=ISY(c);top+=Math.round(n*hr.m);I.ates=cl(I.ates+hr.at,0,100);y.heat=cl(y.heat+hr.hh*.3,0,100);if(hr.at>=3&&Math.random()<.2){S.halkSev=cl((S.halkSev==null?50:S.halkSev)-1,0,100);}});
  if(top){S.para+=top;const m=`🕳 Yeraltı haracı: ${L.length} şehirden +${fm(top)} akçe.`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}}
 }catch(e){if(window.console)console.error('br138g',e);}return r;};}catch(e){}
})();
