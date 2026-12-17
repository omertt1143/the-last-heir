/* ================= ADIM 113: DÖVÜŞ — rakip çeşitliliği, morarma, zorluk, arka sokak turnuvası, performans ================= */
(function(){
if(typeof window==='undefined'||window.__dv113)return;window.__dv113=1;
const Y=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.bilgi=y.bilgi||{};return y;};
const heat=n=>{const y=Y();y.heat=clamp(y.heat+n,0,100);};
const gn=()=>S.gun||0;

/* ---------- performans: dövüş ekranında arka plan animasyonlarını durdur ---------- */
if(document.head&&document.createElement){const st=document.createElement('style');st.id='dv113css';
 st.textContent=`.duelfs .fsarka,.duelfs .fsarka *{animation:none!important}.duelfs .fsres{inset:0;transform:none!important;will-change:auto}.duelfs .fsov{display:none!important}
.duelfs .fsarka svg *{filter:none!important}.duelfs svg .dok{animation-duration:.5s!important}
.savasfs .fsarka,.savasfs .fsarka *{animation:none!important}.savasfs .fsres{inset:0;transform:none!important}
svg.savasalan .bayrak path,svg.savasalan .kahraman path:last-child{animation:none!important}`;
 document.head.appendChild(st);}

/* ---------- rakip tipleri ---------- */
const ARC=[
 {k:'pehlivan',ad:'Pehlivan',hs:1.25,su:.3,kal:1,sx:1.14,sy:1.04},
 {k:'kasap',ad:'Kasap',hs:1.1,su:0,kal:1,sx:1.1,sy:1},
 {k:'gemici',ad:'Gemici',hs:1,su:0,kal:0,sx:1,sy:1},
 {k:'hirsiz',ad:'Hırsız',hs:.85,su:-.3,kal:0,sx:.9,sy:1.03},
 {k:'asker',ad:'Eski asker',hs:1.15,su:-.2,kal:0,sx:1.04,sy:1.02},
 {k:'kulhan',ad:'Külhanbeyi',hs:1.05,su:-.1,kal:0,sx:1,sy:1}];
const arcOf=d=>d&&d.arc!=null?ARC[d.arc%ARC.length]:ARC[tohum('arc'+(d&&d.ad))%ARC.length];
function yamaTen(svg){const m=svg.match(/<circle cx="150" cy="100" r="30" fill="(#[0-9a-fA-F]{6})"/);return m?m[1]:'#d8a983';}
function gorselUygula(d,svg){
 if(!d||d.tip==='ogretici'||d.tip==='ogrreis')return svg;
 const A=arcOf(d),ten=yamaTen(svg),sag=d.tip==='sokak';
 const hr=Math.max(0,Math.min(1,1-d.kalan/Math.max(1,d.gerek)));
 let govde='',bas='';
 if(A.k==='kasap')govde=`<path d="M124 150 L176 150 L180 242 L120 242Z" fill="#e9e2d2"/><path d="M130 190 l8 6 M158 210 l9 4 M140 224 l7 -3" stroke="#a01a14" stroke-width="3" stroke-linecap="round"/><path d="M124 150 Q150 142 176 150" stroke="#b8ab90" stroke-width="3" fill="none"/>`;
 else if(A.k==='gemici')govde=`<path d="M114 140 Q150 128 186 140 L176 240 L124 240Z" fill="#e6e2d6"/>${[152,168,184,200,216,232].map(y=>`<path d="M${118-(y-152)*0.05} ${y} H${182+(y-152)*0.05}" stroke="#2a5a9a" stroke-width="6"/>`).join('')}`;
 else if(A.k==='asker')govde=`<circle cx="112" cy="142" r="11" fill="#8a929c" stroke="#4a5058" stroke-width="2"/><circle cx="188" cy="142" r="11" fill="#8a929c" stroke="#4a5058" stroke-width="2"/><path d="M122 144 L178 144" stroke="#5a3a1a" stroke-width="5"/>`;
 else if(A.k==='pehlivan'&&sag)govde=`<ellipse cx="136" cy="156" rx="12" ry="5" fill="#fff" opacity=".18"/><ellipse cx="166" cy="190" rx="9" ry="4" fill="#fff" opacity=".14"/>`;
 else if(A.k==='kulhan')govde=`<path d="M146 136 L150 200 L154 136Z" fill="#7a1a1a" opacity=".6"/><path d="M118 156 q8 6 14 0 M168 170 q8 6 14 0" stroke="#1a3a5a" stroke-width="2.6" fill="none"/>`;
 if(A.k==='pehlivan')bas+=`<path d="M134 116 Q150 120 166 116 L172 124 Q150 130 128 124Z" fill="#1a1008"/><ellipse cx="150" cy="82" rx="14" ry="3" fill="#fff" opacity=".22"/>`;
 if(A.k==='kasap')bas+=`<path d="M128 112 Q150 134 172 112 Q166 134 150 138 Q134 134 128 112Z" fill="#2a1a10" opacity=".35"/>`;
 if(A.k==='gemici')bas+=`<path d="M121 84 Q150 68 179 84 L179 92 Q150 78 121 92Z" fill="#2a5a9a"/><path d="M178 86 l14 6 l-12 4Z" fill="#2a5a9a"/><circle cx="188" cy="104" r="3" fill="#d4a84b"/>`;
 if(A.k==='hirsiz')bas+=`<path d="M112 112 Q104 40 150 36 Q196 40 188 112 L178 98 Q180 68 150 66 Q120 68 122 98Z" fill="#1c1c26"/><path d="M122 98 Q150 90 178 98 L176 106 Q150 98 124 106Z" fill="#1c1c26" opacity=".75"/>`;
 if(A.k==='asker')bas+=`<path d="M130 88 L148 118" stroke="#a01a14" stroke-width="3" stroke-linecap="round"/><path d="M128 100 L136 98" stroke="#e8d8c0" stroke-width="2" opacity=".6"/>`;
 if(A.k==='kulhan')bas+=`<circle cx="161" cy="101" r="8" fill="#14100c"/><path d="M121 88 L180 106" stroke="#14100c" stroke-width="2"/><path d="M164 112 l8 4 M164 117 l8 3" stroke="#1a3a5a" stroke-width="2"/><circle cx="121" cy="108" r="3" fill="#d4a84b"/>`;
 if(!sag){ /* kılıç rakiplerde morarma/kan: yumruk rakibinin kendi yarası var */
  const y=(a,b)=>hr>a?`opacity="${Math.min(.85,(hr-a)/(b-a)*.85+.15).toFixed(2)}"`:'opacity="0"';
  bas+=`<ellipse cx="163" cy="100" rx="11" ry="9" fill="#5a2a6a" ${y(.2,.6)}/><ellipse cx="163" cy="101" rx="8" ry="6" fill="#2a1030" ${y(.55,.9)}/><ellipse cx="136" cy="112" rx="9" ry="7" fill="#3a3a7a" ${y(.3,.8)}/><path d="M148 104 Q146 116 149 122" stroke="#b01810" stroke-width="3" fill="none" stroke-linecap="round" ${y(.35,.5)}/><path d="M130 90 L142 88" stroke="#b01810" stroke-width="3" stroke-linecap="round" ${y(.65,.85)}/>`;
  if(hr>.5)govde+=`<path d="M132 176 l10 4 M168 160 l-8 6" stroke="#a01a14" stroke-width="2.6" stroke-linecap="round" opacity="${hr>.7?.85:.5}"/>`;}
 const mG=sag?'<path d="M122 230H178" stroke="#4a3418" stroke-width="2"/>':'<path d="M150 134 L150 210" stroke="#000" stroke-opacity=".2" stroke-width="3"/>';
 if(govde&&svg.indexOf(mG)>=0)svg=svg.replace(mG,mG+govde);
 const i0=svg.indexOf('<svg'),i1=svg.indexOf('>',i0)+1,i2=svg.lastIndexOf('</svg>');
 if(i0<0||i2<0)return svg;
 return svg.slice(0,i1)+`<g transform="translate(150 330) scale(${A.sx} ${A.sy}) translate(-150 -330)">`+svg.slice(i1,i2)+bas+`</g></svg>`;}

const _rs=rakipSVG;rakipSVG=function(d){let s=_rs.apply(this,arguments);try{s=gorselUygula(d,s);}catch(e){if(window.console)console.error('dv113 gorsel',e);}return s;};

/* ---------- zorluk: zırh/silah hasarı sıfırlamasın; rakip güçlenir ---------- */
const _db=duelloBaslat;duelloBaslat=function(o){const r=_db.apply(this,arguments);
 try{const d=S.duello;if(d&&d.tip!=='ogretici'&&d.tip!=='ogrreis'&&!d.ogr&&!d.dv113){d.dv113=1;
  const A=arcOf(d);
  if(d.tip==='sokak'){if(d.arc==null)d.arc=Math.floor(Math.random()*ARC.length);const B=ARC[d.arc];d.ad=B.ad+' '+d.ad;d.hasar=Math.round(d.hasar*B.hs);d.sure=Math.max(2.4,Math.round((d.sure+B.su)*10)/10);d.kalan+=B.kal;d.gerek+=B.kal;}
  const g=1+Math.min(.9,zirh()/70+(S.beceri.dovus||0)/800);d.hasar=Math.round((d.hasar||10)*g*1.3);d.sure=Math.max(2,Math.round(d.sure*0.9*10)/10);if(['sokak','arena','cetelider'].indexOf(d.tip)>=0){d.kalan+=1;d.gerek+=1;}
 }}catch(e){if(window.console)console.error('dv113 baslat',e);}return r;};
const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);try{const d=S.duello;if(d&&!d.bitti){const k=1-d.can/Math.max(1,d.canMax);
  const t=k>.85?'Gözün şişti, ayakta zor duruyorsun.':k>.65?'Dudağın patladı, ağzında kan tadı var.':k>.4?'Gözünün altı morarmaya başladı.':'';
  if(t)h=h.replace('<p class="dnot">',`<p class="dnot" style="color:#e8a090">🩸 ${t}</p><p class="dnot">`);}}catch(e){}return h;};

/* ---------- ARKA SOKAK TURNUVASI (3 tur) ---------- */
const TT=[
 {ad:'Çırak turnuvası',i:'🥉',gir:60,odul:280,h:10,ek:1,sg:0},
 {ad:'Orta turnuva',i:'🥈',gir:250,odul:800,h:14,ek:2,sg:30},
 {ad:'Usta turnuvası',i:'🥇',gir:900,odul:2200,h:19,ek:3,sg:80}];
const TUR=['Çeyrek final','Yarı final','FİNAL'];
const ST=()=>{const y=Y();y.trn113=y.trn113||null;return y.trn113;};
function turHTML(){const y=Y(),c=S.sehir,mes=!!S.aktif,bugun=false;
 return `<div class="sec"><h4>🥊 Yasak dövüş turnuvası</h4><p class="note">Kapalı ahırda her gün bir turnuva: <b>3 tur</b>, her turda başka bir dövüşçü. Turlar arasında yalnız biraz nefes alırsın; hepsini kazanırsan büyük ödül senin, her tur kazanınca da küçük bahis payı alırsın. Günde bir turnuva.${y.bilgi.kirli?' (Kirli dövüş bilgin var: bir vuruş az gerekir.)':''}</p>
 <div class="chips">${TT.map((T,i)=>{const ok=S.para>=T.gir&&y.saygi>=T.sg&&!mes&&(S.can??100)>40&&!bugun;return `<button class="chip" data-a="trn113" data-n="${i}" ${ok?'':'disabled'}>${T.i} ${T.ad} · giriş ${T.gir} akçe<small>Şampiyon ödülü ${fmt(T.odul)} akçe + tur payları${T.sg?` · saygı ${T.sg} gerekir`:''}${bugun?' · bugün zaten katıldın':''}${(S.can??100)<=40?' · canın düşük':''}</small></button>`;}).join('')}</div></div>`;}
function turRakip(n,rd){const y=Y(),T=TT[n],c=S.sehir,L=kulIsim(c).h,S0=ST();
 const arc=S0.arcs[rd],ad=ARC[arc].ad+' '+L[(tohum('trn'+c+gn()+rd+n)%L.length)]+' ('+TUR[rd]+')';
 const hasar=Math.round(T.h*[0.85,1,1.2][rd]),ek=Math.max(0,T.ek+(rd===2?1:0)-(y.bilgi.kirli?1:0));
 duelloBaslat({tip:'sokak',ad:ad.replace(ARC[arc].ad+' ',''),arc,hasar,sure:Math.max(2.4,3.2-T.ek*0.2-rd*0.1),ek,odul:Math.round(T.odul*0.1),sg:1,trn:1,rd,tn:n});
}
function turBasla(n){const y=Y(),T=TT[n];if(!T||S.aktif||S.duello||S.para<T.gir||y.saygi<T.sg||(S.can??100)<=40)return false;
 S.para-=T.gir;heat(4);y.trnGun=gn();const p=[0,1,2,3,4,5].sort(()=>Math.random()-.5);y.trn113={n,rd:0,arcs:p.slice(0,3)};turRakip(n,0);return true;}

/* ---------- ARENA: günlük antrenman turnuvası (düşük ücret) ---------- */
const ANT={odul:[25,40,65],son:60};
function antHTML(){const y=Y(),bugun=y.antGun===gn(),mes=!!S.aktif;
 return `<div class="sec"><h4>🏋 Günlük antrenman turnuvası</h4><p class="note">Arena çırakları için sıradan bir antrenman günü: giriş bedava, 3 maç, her biri düşük ücretli. Zorluğu hafif ama dövüş becerini yavaş yavaş geliştirir. Günde bir.</p><div class="chips"><button class="chip" data-a="ant113" ${bugun||mes||(S.can??100)<=30||(S.yaraliGun&&S.gun<S.yaraliGun)?'disabled':''}>🥋 Antrenmana katıl<small>Maç başı ${ANT.odul.join(' / ')} akçe, hepsini kazanırsan +${ANT.son}${bugun?' · bugün yaptın':''}</small></button></div></div>`;}
function antRakip(rd){const L=kulIsim(S.sehir).h;const ad=ARC[(tohum('ant'+gn()+rd))%ARC.length].ad+' '+L[tohum('antn'+gn()+rd)%L.length]+' ('+['1. maç','2. maç','3. maç'][rd]+')';
 duelloBaslat({tip:'arena',ad,hasar:[7,9,11][rd],sure:[4,3.8,3.5][rd],ek:rd,odul:ANT.odul[rd],nm:1,trn:2,rd});}
function antBasla(){const y=Y();if(S.aktif||S.duello||y.antGun===gn()||(S.can??100)<=30)return false;y.antGun=gn();antRakip(0);return true;}
/* ---------- lord turnuvası: şehir eşrafından hediye ---------- */
const _ts=turnuvaSonuc;turnuvaSonuc=function(z){const T=S.turnuva,tur=T?T.tur:0,c=T?T.c:S.sehir;let r=_ts.apply(this,arguments);
 try{if(z&&T){const b=CITY_EK[c].b,fin=tur>=2,hed=Math.round((fin?90:25)*b);S.para+=hed;(S.kisiler||[]).filter(k=>k.sehir===c).forEach(k=>{k.gonul=Math.min(100,(k.gonul||0)+(fin?5:2));});
  r+=` 🎁 ${CITIES[c].ad} eşrafı hediye gönderdi: +${fmt(hed)} akçe. Ahalinin ileri gelenleriyle aran düzeliyor.`;}}catch(e){if(window.console)console.error('dv113 ts',e);}return r;};
const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;
 if(d&&d.trn===2&&d.tip==='arena'&&d.bitti){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
  if(d.zafer&&d.rd<2){S.can=Math.min(100,(S.can??100)+8);S.son={metin:d.sonMetin+` Sıradaki maç: ${d.rd+2}.`,chg:d.chg||[]};kaydet();antRakip(d.rd+1);render();window.scrollTo(0,0);return;}
  if(d.zafer){S.para+=ANT.son;kazan('dovus',10);S.son={metin:d.sonMetin+` 🥋 Antrenman günü bitti: üç maç da senin! Hocadan +${ANT.son} akçe.`,chg:d.chg||[]};}
  else S.son={metin:d.sonMetin+' Antrenman burada bitti.',chg:d.chg||[]};
  kaydet();render();window.scrollTo(0,0);return;}

 if(d&&d.trn&&d.tip==='sokak'&&d.bitti){const y=Y(),T=TT[d.tn];clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
  if(d.zafer&&d.rd<2){S.can=Math.min(100,(S.can??100)+12);y.trn113.rd=d.rd+1;S.son={metin:d.sonMetin+` ${TUR[d.rd]} bitti, nefes aldın (can +12). Sıradaki: ${TUR[d.rd+1]}.`,chg:d.chg||[]};kaydet();turRakip(d.tn,d.rd+1);render();window.scrollTo(0,0);return;}
  if(d.zafer){const pr=T.odul;S.para+=pr;y.saygi+=2+d.tn;itibarEkle(6+d.tn*6);heat(4);y.trn113=null;S.son={metin:d.sonMetin+` 🏆 ${T.ad} şampiyonu oldun! Büyük ödül: +${fmt(pr)} akçe, saygı +${3+d.tn*2}.`,chg:d.chg||[]};}
  else{y.trn113=null;S.son={metin:d.sonMetin+` Turnuvadan ${TUR[d.rd]} turunda elendin.`,chg:d.chg||[]};}
  kaydet();render();window.scrollTo(0,0);return;}
 return _dk.apply(this,arguments);};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='ant113'){yap(()=>{const ok=antBasla();return ok?undefined:null;});return true;}
 if(a==='trn113'){const n=+(b.dataset||{}).n;yap(()=>{const ok=turBasla(n);return ok?undefined:null;});return true;}
 if(a==='krl'&&b.dataset&&b.dataset.t==='y85'&&b.dataset.k==='dovus')return true; /* eski tekli dövüş kaldırıldı */
 return _kt.apply(this,arguments);};
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{
 try{if(k==='arena'&&UI.arenaSek==='dovus')h+=antHTML();
 if(k==='arka'&&(UI.arkaSek||'dovus')==='dovus'){const i0=h.indexOf('<div class="sec"><h4>🥊 Yasak dövüşler</h4>');if(i0>=0){const i1=h.indexOf('</div></div>',h.indexOf('<div class="chips">',i0));if(i1>=0)h=h.slice(0,i0)+turHTML()+h.slice(i1+12);}}}catch(e){if(window.console)console.error('dv113 panel',e);}return h;}});
window.__dv113={ARC,TT,turBasla,gorselUygula};
})();
