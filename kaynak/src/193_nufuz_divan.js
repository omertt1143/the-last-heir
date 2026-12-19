/* ================= ADIM 193: NÜFUZ VE DİVAN OYLAMASI (Bannerlord'daki krallık kararları gibi) =================
   🎖 Nüfuz: zaferler, fetihler, turnuvalar ve hizmetle kazanılır; divanda oyları çevirmeye harcanır.
   Sancakbeyi/tımarlı isen devletin beyleri ~3 haftada bir divanda oylar: savaş, barış, yasa, yeni alınan şehrin tımarı.
   Kendi devletin varsa ordu ağaları, esnaf ve ulema oylar: savaş, barış, ferman.
   Her beyin huyu ve sana bakışı oyunu belirler; nüfuzunla kararsızı kazanır, karşıdakini ikna edersin. Kaybeden taraf sana küser. */
(function(){
if(typeof window==='undefined'||window.__nf193)return;window.__nf193=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rn=Math.random,sec=a=>a[Math.floor(rn()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const kAd=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const kisa=x=>String(x).split(' ').slice(-2).join(' ');
const HUKUMDARMI=c=>/Padişah|Sultan|Şah\b|Kral|Çar\b|Doj|İmparator|Kaiser|Roi|Re\b/i.test(lAd(c));
const lAd=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return c;}}};
function NF(){const n=S.nf193=S.nf193||{n:5,son:gun(),oy:null,ert:0,gec:[],timar:{},yeni:{},sahip:{}};return n;}
const nufuz=()=>{const n=NF();if(!isFinite(n.n))n.n=5;return Math.floor(n.n);};
function nEkle(x,neden){const n=NF();if(!isFinite(n.n))n.n=5;if(!isFinite(x))return;n.n=Math.max(0,n.n+x);if(x>=3&&neden)try{toast(`🎖 Nüfuz +${Math.round(x)} · ${neden}`);}catch(e){}}
function devlet(){try{if(S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord){const k=sahipOf(S.hizmet.lord);if(k&&k!=='oyuncu')return {tip:'vasal',k};}
 if(typeof mulkler==='function'&&mulkler().length)return {tip:'hukumdar',k:'oyuncu'};}catch(e){}return null;}
const huy=c=>{try{return window.__lh175.huylar(c);}catch(e){return [];}};
const HUY_AD={comert:'💰',onurlu:'⚖',hilekar:'🦊',gaddar:'🗡',merhamet:'🕊',sakaci:'😄',kibirli:'👑',dindar:'📿'};
const DUSM=k=>{try{return [...new Set(DUSMANLAR.filter(x=>x[0]===k||x[1]===k).map(x=>x[0]===k?x[1]:x[0]))].filter(x=>x!==k&&Object.keys(CITIES).some(c=>sahipOf(c)===x));}catch(e){return [];}};

/* ---- yasalar ---- */
const YASA={
 osur:{ad:'Ağır öşür',ik:'💰',not:'Hazine dolar; köylü ezilir.',etki:{refah:-6,sadakat:-4},huy:{gaddar:2,kibirli:1,hilekar:1,merhamet:-2,comert:-1}},
 bekci:{ad:'Yol ve çarşı bekçileri',ik:'🛡',not:'Suç azalır; masrafı esnafa kalır.',etki:{guvenlik:12,refah:-2},huy:{onurlu:2,gaddar:1,hilekar:-2}},
 ikram:{ad:'Bayram ikramı',ik:'🎉',not:'Halk sevinir; hazine sarsılır.',etki:{sadakat:8,refah:-3},huy:{comert:2,dindar:1,sakaci:1,kibirli:-1}},
 gumruk:{ad:'Gümrük indirimi',ik:'🐪',not:'Kervanlar çoğalır; beylerin geliri azalır.',etki:{refah:7,guvenlik:-3},huy:{comert:1,hilekar:1,sakaci:1,kibirli:-1,gaddar:-1}},
 medrese:{ad:'Medrese ve imaret vakfı',ik:'📿',not:'Halkın gönlü ve ulema memnun.',etki:{sadakat:6,refah:1},huy:{dindar:2,merhamet:1,onurlu:1,hilekar:-1}}};
const HUY_SAVAS={gaddar:2,kibirli:1.5,onurlu:0.5,hilekar:0.5,merhamet:-2,dindar:-0.5,comert:-0.5,sakaci:-0.5};

/* ---- önerge üret ---- */
function oneri(){const D=devlet();if(!D)return null;const n=NF();
 if(D.tip==='vasal'){const k=D.k,sh=Object.keys(CITIES).filter(c=>sahipOf(c)===k);
  const lordlar=sh.sort(()=>rn()-0.5).slice(0,7);if(lordlar.length<2)return null;
  const yeni=Object.keys(n.yeni).filter(c=>n.yeni[c]===k&&sahipOf(c)===k&&!n.timar[c]);
  const sv=Object.keys(S.sv193||{}).filter(x=>x.split('|')[0]===k&&S.sv193[x]>gun());
  const t=[];if(yeni.length)t.push('timar','timar');if(sv.length)t.push('baris');t.push('savas','yasa','yasa');
  const tip=sec(t);let o={tip,k,vasal:1,secmen:lordlar.filter(c=>c!==S.hizmet.lord).slice(0,6).concat([S.hizmet.lord]).filter((v,i,a)=>a.indexOf(v)===i)};
  if(tip==='savas'){const X=sec(DUSM(k));if(!X)return null;o.x=X;o.baslik=`${E(kAd(X),'ye')} savaş açılsın mı?`;o.not=`Sınırda ${kAd(X)} ile gerginlik var. Savaşı seven beyler ganimet görüyor, diğerleri kayıp.`;}
  else if(tip==='baris'){const p=sv[0].split('|')[1];o.x=p;o.baslik=`${kAd(p)} ile barış yapılsın mı?`;o.not='Sefer uzadı; asker yorgun, hazine boşalıyor.';}
  else if(tip==='yasa'){const y=sec(Object.keys(YASA));o.y=y;const Y=YASA[y];o.baslik=`${Y.ik} ${Y.ad} yasası çıksın mı?`;o.not=Y.not+' Etki: '+Object.keys(Y.etki).map(z=>({refah:'refah',sadakat:'sadakat',guvenlik:'güvenlik'}[z]+' '+(Y.etki[z]>0?'+':'')+Y.etki[z])).join(', ')+' (bütün şehirlerinde).';}
  else{const c=sec(yeni);o.c=c;const ad=o.secmen.filter(x=>x!==c&&x!==S.hizmet.lord&&!HUKUMDARMI(x)).slice(0,2);if(!ad.length)return null;o.aday=['BEN'].concat(ad);o.baslik=`${shAd(c)} kimin tımarı olsun?`;o.not=`${kAd(k)} ${E(shAd(c),'yi')} yeni aldı. Divan şehrin gelirini kime vereceğini oyluyor.`;}
  return o;}
 /* hükümdar: divanda üç zümre */
 const K=krl(),dus=Object.keys(S.diplo||{}).filter(x=>S.diplo[x].d==='savas');const t=['ferman','ferman'];if(dus.length)t.push('baris');const yak=(typeof krlKrallar==='function'?krlKrallar():[]).filter(x=>!(S.diplo&&S.diplo[x]&&(S.diplo[x].d==='savas'||S.diplo[x].vasal||S.diplo[x].ittifak)));if(yak.length)t.push('savas');
 const tip=sec(t);let o={tip,k:'oyuncu',hukum:1,secmen:['ord','tuc','ulm']};
 if(tip==='ferman'){const f=sec(Object.keys(KRL_FERMAN).filter(x=>!K.ferman[x]));if(!f)return null;o.f=f;const F=KRL_FERMAN[f];o.baslik=`${F.i} ${F.ad}${/fermanı$/.test(F.ad)?'':' fermanı'} çıksın mı?`;o.not=F.not;}
 else if(tip==='baris'){o.x=sec(dus);o.baslik=`${kAd(o.x)} ile barış yapılsın mı?`;o.not='Divan savaşın uzamasından rahatsız.';}
 else{o.x=sec(yak);o.baslik=`${E(kAd(o.x),'ye')} savaş açılsın mı?`;o.not='Ordu ağaları sınırda fırsat görüyor.';}
 return o;}
/* ---- eğilim: -2 (kesin hayır) … +2 (kesin evet) ---- */
function egilim(o,v){let s=0;
 if(o.hukum){const K=krl(),f=K.fak[v]||50,Z={ord:{savas:1.5,baris:-1},tuc:{savas:-1.5,baris:1.5},ulm:{savas:-0.5,baris:1}};
  if(o.tip==='ferman'){const F=KRL_FERMAN[o.f];s=(F.f[v]||0)*0.9;}else s=(Z[v][o.tip]||0);s+=(f-50)/40;return cl(s+(rn()-0.5)*0.6,-2,2);}
 const h=huy(v),il=(S.lordIliski&&S.lordIliski[v])||0;
 if(o.tip==='savas')h.forEach(x=>s+=HUY_SAVAS[x]||0);
 else if(o.tip==='baris')h.forEach(x=>s-=(HUY_SAVAS[x]||0));
 else if(o.tip==='yasa')h.forEach(x=>s+=YASA[o.y].huy[x]||0);
 return cl(s+(rn()-0.5)*0.8,-2,2);}
function tımarOy(o,v){if(o.aday.indexOf(v)>0)return v;const il=(S.lordIliski&&S.lordIliski[v])||0;const w=o.aday.map(a=>a==='BEN'?il/25+(rn()*1.2):1+rn()*1.4);return o.aday[w.indexOf(Math.max(...w))];}
function baslat(){const o=oneri();if(!o)return false;o.bas=gun();o.ikna={};o.oy=o.secmen.map(v=>({v,e:o.tip==='timar'?null:egilim(o,v),aday:o.tip==='timar'?tımarOy(o,v):null}));NF().oy=o;return true;}

/* ---- ikna ---- */
const bec=k=>(S.beceri&&S.beceri[k])||0;
function ikna(o,i,yon){const V=o.oy[i];if(!V||o.ikna[V.v])return;const n=NF();
 const zor=o.tip==='timar'?(V.aday==='BEN'?0:(o.aday.indexOf(V.v)>0?99:2)):(Math.sign(V.e)===yon?0:Math.abs(V.e)<0.6?1:2);
 if(zor===0||zor===99)return;const bedel=zor===1?10:25;if(n.n<bedel)return 'Nüfuzun yetmiyor.';n.n-=bedel;o.ikna[V.v]=1;
 const il=o.hukum?(krl().fak[V.v]-50):((S.lordIliski&&S.lordIliski[V.v])||0);const p=0.45+bec('hitabet')/2500+il/250-(zor===2?0.15:0);
 try{kazan('hitabet',4);}catch(e){}
 if(rn()<p){if(o.tip==='timar')V.aday='BEN';else V.e=yon*(0.8+rn()*0.6);V.ikn=1;return 'İkna oldu.';}
 V.red=1;return 'Dinledi ama fikrini değiştirmedi.';}
/* ---- sonuç ---- */
function kapat(o,secim){const n=NF();let ev=0,ha=0,sayac={};
 o.oy.forEach(V=>{if(o.tip==='timar')sayac[V.aday]=(sayac[V.aday]||0)+1;else if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});
 const benim=o.hukum?2:1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());let gecti,kazanan;
 if(o.tip==='timar'){sayac.BEN=(sayac.BEN||0)+benim;kazanan=Object.keys(sayac).sort((a,b)=>sayac[b]-sayac[a])[0];}
 else{if(secim==='evet')ev+=benim;else if(secim==='hayir')ha+=benim;gecti=ev>ha;}
 let m='';
 if(o.tip==='timar'){if(kazanan==='BEN'){n.timar[o.c]=gun();nEkle(5);m=`🏰 Divan ${E(shAd(o.c),'in')} tımarını sana verdi! Şehrin gelirinden haftalık pay alacaksın.`;try{itibarEkle(30);}catch(e){}}
  else{m=`${shAd(o.c)} tımarı ${E(lAd(kazanan),'ye')} verildi.`;n.timar[o.c]=-1;}
  o.oy.forEach(V=>{if(V.aday!=='BEN'&&kazanan==='BEN'){try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)-3,0,100);}catch(e){}}});}
 else{const ben=secim==='evet'?1:secim==='hayir'?-1:0;
  if(gecti)m=uygula(o);else m=`Divan reddetti: ${o.baslik.replace(/ mı\?$/,'').replace(/sın$/,'madı').replace(/sun$/,'madı')}.`;
  o.oy.forEach(V=>{if(!ben)return;const ayni=Math.sign(V.e)===ben;if(o.hukum){const K=krl();K.fak[V.v]=cl(K.fak[V.v]+(ayni?2:-4),0,100);}else try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)+(ayni?2:-3),0,100);}catch(e){}});
  if(ben&&(gecti?ben>0:ben<0))nEkle(3);}
 n.gec.unshift({g:gun(),b:o.baslik,s:o.tip==='timar'?(kazanan==='BEN'?'sen':lAd(kazanan)):(gecti?'kabul':'ret')});n.gec=n.gec.slice(0,6);
 n.oy=null;n.son=gun();try{akisEkle('🏛 '+m,'oyuncu');gunlukYaz('🏛 '+m);}catch(e){}return m;}
function uygula(o){const sh=window.__sh192;
 if(o.hukum){const D=diplo(o.x);
  if(o.tip==='savas'){D.d='savas';D.bas=gun();D.skor=0;D.il=Math.max(-100,D.il-30);return `Divan kabul etti: ${E(kAd(o.x),'ye')} savaş ilan edildi!`;}
  if(o.tip==='baris'){D.d='ateskes';D.ateskeBit=gun()+60;D.il=Math.min(100,D.il+15);return `Divan kabul etti: ${kAd(o.x)} ile ateşkes imzalandı.`;}
  krl().ferman[o.f]=true;return `Divan kabul etti: ${KRL_FERMAN[o.f].ad}${/fermanı$/.test(KRL_FERMAN[o.f].ad)?'':' fermanı'} yürürlükte.`;}
 if(o.tip==='savas'){S.sv193=S.sv193||{};S.sv193[o.k+'|'+o.x]=gun()+240;try{window.__dn156.P()[o.k].m=Math.min(1,window.__dn156.P()[o.k].m+0.1);}catch(e){}return `${kAd(o.k)} divanı ${E(kAd(o.x),'ye')} savaş ilan etti! Sınırlarda akınlar başlayacak.`;}
 if(o.tip==='baris'){S.sv193=S.sv193||{};delete S.sv193[o.k+'|'+o.x];return `${kAd(o.k)} ile ${kAd(o.x)} barış yaptı.`;}
 const Y=YASA[o.y];Object.keys(CITIES).filter(c=>sahipOf(c)===o.k).forEach(c=>Object.keys(Y.etki).forEach(z=>{try{sh&&sh.etki(c,z,Y.etki[z]);}catch(e){}}));
 return `${kAd(o.k)} divanı ${Y.ad} yasasını çıkardı.`;}

/* ---- günlük ---- */
function gunluk(){const n=NF(),D=devlet();
 /* kim neyi aldı */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(n.sahip[c]&&n.sahip[c]!==s&&s!=='oyuncu'){n.yeni[c]=s;delete n.timar[c];}n.sahip[c]=s;});
 if(D){n.n+=D.tip==='hukumdar'?0.6:0.4;}
 /* tımar geliri */
 if(gun()%7===0){let top=0;Object.keys(n.timar).forEach(c=>{if(n.timar[c]<0)return;if(!D||D.tip!=='vasal'||sahipOf(c)!==D.k){delete n.timar[c];return;}
   try{top+=Math.round(CITY_EK[c].b*120*(window.__sh192?window.__sh192.refahCarp(c):1));}catch(e){}});if(top){S.para+=top;try{S.raporlar.unshift({gun:gun(),m:`🏰 Tımar geliri: +${top} akçe (${Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', ')}).`});}catch(e){}}}
 if(n.oy&&gun()-n.oy.bas>10){kapat(n.oy,null);}
 if(!n.oy&&D&&gun()-n.son>=26+Math.floor(rn()*10))baslat();}
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__nfTmp=fab(f);try{(0,eval)(ad+'=window.__nfTmp');}catch(e){}}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{nEkle(25,'şehir fethi');}catch(e){}return r;});
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);try{if(z&&d&&(d.tip==='turnuva'||d.tip==='arena'))nEkle(d.tip==='turnuva'?2:1);}catch(e){}return r;});
bagla('render',f=>function(){try{const sv=S.savas;if(sv&&sv.sonuc==='zafer'&&!sv.nf193){sv.nf193=1;nEkle(Math.min(15,4+Math.round(((sv.ilk||(sv.dusman&&sv.dusman.sayi)||40))/40)),'savaş zaferi');}}catch(e){}return f.apply(this,arguments);});

/* ---- ekran ---- */
const lordIsim=(o,v)=>o.hukum?({ord:'⚔ Ordu ağaları',tuc:'⚖ Esnaf ve tüccar',ulm:'🕌 Ulema'}[v]):lAd(v);
function satir(o,V,i){const ad=lordIsim(o,V.v),alt=o.hukum?`gönül ${Math.round(krl().fak[V.v])}`:`${shAd(V.v)} · ${huy(V.v).map(x=>HUY_AD[x]||'').join('')} · ❤${(S.lordIliski&&S.lordIliski[V.v])||0}`;
 let rozet,ikn='';
 if(o.tip==='timar'){const a=V.aday;rozet=`<span class="nf-r ${a==='BEN'?'ev':'ha'}">${a==='BEN'?'Sana':esc2(kisa(lAd(a)))}</span>`;
  if(a!=='BEN'&&o.aday.indexOf(V.v)<0&&!o.ikna[V.v])ikn=`<button data-nf="ikna" data-i="${i}" data-y="1" ${nufuz()>=25?'':'disabled'}>🎖25</button>`;}
 else{const e=V.e;rozet=`<span class="nf-r ${e>0.15?'ev':e<-0.15?'ha':'ka'}">${e>0.15?(e>1.2?'Kesin evet':'Evet'):e<-0.15?(e<-1.2?'Kesin hayır':'Hayır'):'Kararsız'}</span>`;
  const y=o.yan||0;if(y&&!o.ikna[V.v]&&Math.sign(e)!==y){const b=Math.abs(e)<0.6?10:25;ikn=`<button data-nf="ikna" data-i="${i}" data-y="${y}" ${nufuz()>=b?'':'disabled'}>🎖${b}</button>`;}}
 if(V.ikn)ikn='<i class="nf-ok">✓ ikna</i>';else if(V.red)ikn='<i class="nf-no">✗</i>';
 const yuz=o.hukum?`<span class="nf-ik">${({ord:'⚔',tuc:'⚖',ulm:'🕌'})[V.v]}</span>`:`<span class="nf-yuz">${(()=>{try{return portre({tip:'lord',kul:sahipOf(V.v),seed:'lord'+V.v+lAd(V.v),ruh:'notr'});}catch(e){return '';}})()}</span>`;
 return `<div class="nf-sat">${yuz}<span class="nf-ad"><b>${esc2(ad)}</b><small>${alt}</small></span>${rozet}${ikn}</div>`;}
function ekran(){const n=NF(),o=n.oy;if(!o)return '';
 const say=()=>{let ev=0,ha=0;o.oy.forEach(V=>{if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});return [ev,ha];};
 let alt;
 if(o.tip==='timar'){const s={};o.oy.forEach(V=>s[V.aday]=(s[V.aday]||0)+1);s.BEN=(s.BEN||0)+1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());
  alt=`<div class="nf-say">${o.aday.map(a=>`<span>${a==='BEN'?'Sen':esc2(kisa(lAd(a)))}: <b>${s[a]||0}</b></span>`).join('')}</div>
  <p class="nf-ip">Kendine oy veriyorsun. Kararsız beyleri 🎖 nüfuzla kendi tarafına çekebilirsin.</p>
  <div class="sy-btn2"><button data-nf="sonuc" data-s="ben">🏛 Oylamayı kapat</button><button data-nf="sonra">⏳ Sonra</button></div>`;}
 else{const [ev,ha]=say();
  alt=`<div class="nf-say"><span>✅ Evet <b>${ev}</b></span><span>❌ Hayır <b>${ha}</b></span><span>🎖 Nüfuz <b>${nufuz()}</b></span></div>
  ${o.yan?`<p class="nf-ip">Sen <b>${o.yan>0?'EVET':'HAYIR'}</b> diyorsun${o.hukum?' (hükümdar oyu ×2)':''}. Karşı taraftakileri nüfuzla iknaya çalış, sonra oylamayı kapat.</p>
   <div class="sy-btn2"><button data-nf="sonuc" data-s="${o.yan>0?'evet':'hayir'}">🏛 Oylamayı kapat</button><button data-nf="yan" data-y="0">↩ Taraf değiştir</button></div>`
  :`<p class="nf-ip">Önce tarafını seç. Kazanan tarafta olursan nüfuz kazanırsın; karşı oy verdiğin beyler biraz küser.</p>
   <div class="sy-btn2"><button class="ev" data-nf="yan" data-y="1">✅ Evet de</button><button class="ha" data-nf="yan" data-y="-1">❌ Hayır de</button></div>`}
  <button class="nf-sonra" data-nf="sonra">⏳ Sonra karar ver (${Math.max(0,10-(gun()-o.bas))} gün)</button>`;}
 return `<div class="sy-ust"><b>🏛 ${o.hukum?'Divan-ı Hümayun':kAd(o.k)+' divanı'}</b><button class="sy-x" data-nf="sonra">✕</button></div>
 <div class="nf-bas"><b>${esc2(o.baslik)}</b><small>${esc2(o.not||'')}</small></div>
 <div class="nf-liste">${o.oy.map((V,i)=>satir(o,V,i)).join('')}</div>${alt}`;}
function ac(){let el=document.getElementById('nf193');if(!el){el=document.createElement('div');el.id='nf193';document.body.appendChild(el);}el.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapatEkran(){const el=document.getElementById('nf193');if(el)el.remove();try{render();}catch(e){}}
function sonucGoster(m){let el=document.getElementById('nf193');if(!el)return;el.innerHTML=`<div class="sy-ic"><div class="sy-ust"><b>🏛 Divanın kararı</b><span></span></div><div class="sy-sonuc iyi"><div class="sy-buyukik">🏛</div><p>${esc2(m)}</p><small>🎖 Nüfuz ${nufuz()}</small></div><div class="sy-btn2"><button data-nf="kapat">Tamam</button><span></span></div></div>`;}
/* divan çağrısı: sakin anda haber kartı */
let sonCagri=-1;
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const n=NF();if(!n.oy||n.oy.gordu||document.getElementById('nf193'))return;
 if(S.aktif||S.duello||S.savas||S.sohbet||S.hikayeKart||document.querySelector('#sy185,#sz186,#sr187,#gi188,#tk191,#sh192,#lh175ov'))return;
 if(sonCagri===gun())return;sonCagri=gun();
 let el=document.createElement('div');el.id='nf193';document.body.appendChild(el);
 el.innerHTML=`<div class="nf-cagri"><div class="nf-cres"></div><small>Ulak geldi</small><b>🏛 Divan toplanıyor</b><p>${esc2(n.oy.baslik)}</p><div class="sy-btn2"><button data-nf="ac">🏛 Divana git</button><button data-nf="sonra">⏳ Sonra</button></div></div>`;}catch(e){}},1200);
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-nf]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.nf,n=NF(),o=n.oy;
 if(a==='ac'||a==='gor'){if(o)o.gordu=1;return ac();}
 if(a==='sonra'){if(o)o.gordu=1;return kapatEkran();}
 if(a==='kapat')return kapatEkran();
 if(!o)return;
 if(a==='yan'){o.yan=+b.dataset.y;return ac();}
 if(a==='ikna'){const r=ikna(o,+b.dataset.i,+b.dataset.y);if(r)try{toast(r);}catch(e){}return ac();}
 if(a==='sonuc'){const m=kapat(o,b.dataset.s==='ben'?null:b.dataset.s);return sonucGoster(m);}},true);
/* Krallık ve hizmet ekranlarına nüfuz satırı + divan düğmesi */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='lord')return h;try{const D=devlet(),n=NF();if(!D)return h;
 const s=`<button class="nf-serit" data-nf="${n.oy?'gor':'kapat'}">🎖 Nüfuz <b>${nufuz()}</b>${n.oy?' · 🏛 Divanda oylama var':''}${Object.keys(n.timar).filter(c=>n.timar[c]>=0).length?' · 🏰 Tımar: '+Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', '):''}</button>`;
 const i=h.indexOf('<div class="tx">');return i>=0?h.slice(0,i)+s+h.slice(i):s+h;}catch(e){return h;}}});}catch(e){}
window.__nf193={NF,nufuz,nEkle,baslat,oneri,ikna,kapat,devlet,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='nf193css';st.textContent=`
#nf193{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:#120b07 url(kart/mekan/divan.jpg) center/cover;color:#f3e6c6}
#nf193::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.9) 35%,rgba(10,6,4,.96))}
.nf-cagri{position:relative;width:88%;max-width:380px;display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:16px;border:2px solid #e0b354;background:rgba(28,18,10,.95);text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.7);animation:syPop .4s ease-out}
.nf-cres{height:120px;margin:-16px -16px 4px;border-radius:14px 14px 0 0;background:url(kart/mekan/divan.jpg) center/cover}
.nf-cagri small{font-size:11.5px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.nf-cagri b{font-size:20px;color:#ffe2a0}.nf-cagri p{margin:0;font-size:15px}
.nf-bas{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0b354;background:rgba(80,40,14,.55)}.nf-bas b{font-size:17px;color:#ffe2a0}.nf-bas small{font-size:12.5px;opacity:.85}
.nf-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px;overflow:hidden}
.nf-sat{display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:10px;background:rgba(0,0,0,.42);min-height:44px}
.nf-yuz{width:36px;height:42px;flex:none;border-radius:7px;overflow:hidden}.nf-yuz svg{width:100%;height:100%}.nf-ik{width:36px;text-align:center;font-size:24px}
.nf-ad{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.2}.nf-ad b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nf-ad small{font-size:11px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nf-r{font-size:12px;font-weight:700;padding:3px 8px;border-radius:12px;white-space:nowrap}.nf-r.ev{background:#2f6b33}.nf-r.ha{background:#8a2414}.nf-r.ka{background:#6a5a2a}
.nf-sat button{border-radius:9px;border:1.5px solid #e0b354;background:#5a3a10;color:#fff;font-size:13px;padding:5px 8px}.nf-sat button:disabled{opacity:.35}
.nf-ok{font-style:normal;color:#7ccf8a;font-size:12px}.nf-no{font-style:normal;color:#e8806a}
.nf-say{display:flex;justify-content:space-around;font-size:14px;padding:6px;border-radius:10px;background:rgba(0,0,0,.45)}
.nf-ip{font-size:12.5px;margin:0;opacity:.85}
.sy-btn2 button.ev{border-color:#6fbf73}.sy-btn2 button.ha{border-color:#e0503c}
.nf-sonra{background:none;border:0;color:#c99a3c;font-size:13px;padding:4px}
.nf-serit{display:block;width:100%;margin:6px 0;padding:7px 10px;border-radius:10px;border:1.5px solid #e0b354;background:rgba(80,40,14,.6);color:#f6e7c4;font-size:13.5px;text-align:left}`;document.head.appendChild(st);}
})();
