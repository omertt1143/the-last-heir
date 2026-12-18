/* ================= ADIM 203: SADELEŞTİRME + DENGE =================
   • Üst bar: yalnız akçe, nam, ordu, erzak.
   • Pencere sırası: aynı anda tek pencere; ötekiler sırada bekler.
   • Açık bir olay penceresi varken başka sekmede kalınmaz (pencere görünmezde takılmasın).
   • Lord salonu: Konuş · Hediye · Hizmet önde, geri kalanı "Diğer".
   • Krallık sekmesi yalnız şehir sahibiyken.
   • Tek "Görevler" listesi: yol, rehber, intikam, hikâye/rüya, ulak işleri, mektuplar.
   • Asker sayıları tam sayı.
   • Ekonomi: hazine masrafı (kademeli) + çok emlakte azalan getiri.
   • Soy tükenince: evlatlık / uzak akraba / sadık yoldaş.
   • Oyuncunun atı: yol hızı, kaçış/kovalama, savaş-düello, itibar; haftalık bakım.
   • Uzun listeler kaydırma yerine sayfa sayfa (‹ 1/3 ›). */
(function(){
if(typeof window==='undefined'||window.__sd203)return;window.__sd203=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__sdTmp=fab(f);try{(0,eval)(ad+'=window.__sdTmp');}catch(e){}}
const DOM=typeof document!=='undefined'&&!!document.body&&!!document.createElement;
const fm=n=>{try{return fmt(n);}catch(e){return String(Math.round(n));}};
const sehrim=()=>{try{return mulkler().length>0;}catch(e){return false;}};

/* ---------- 1) ÜST BAR ---------- */
bagla('hudHTML',f=>function(){try{const e=erzakGun(),ym=yemekToplam();
 let h=`<span class="hi ${S.para<10?'bad':''}">💰 ${fmt(S.para)}</span><span class="hi">⭐ ${NAM[nam()].ad}</span>`;
 h+=`<span class="hi">🛡 ${Math.floor(S.asker.sayi||0)}${cap()>0?'/'+cap():''}</span>`;
 h+=`<span class="hi ${(e!==null&&e<=2)||(ym===0)?'bad':''}">🍞 ${ym}${e!==null?' · '+e+' gün':''}</span>`;
 return h;}catch(x){return f.apply(this,arguments);}});

/* ---------- 2) TAM SAYI ASKER ---------- */
function tamla(){try{if(!S||!S.ordu)return;let t=0;Object.keys(S.ordu).forEach(k=>{let v=+S.ordu[k]||0;if(v%1){const a=Math.floor(v);v=a+(Math.random()<v-a?1:0);}if(v<=0)delete S.ordu[k];else{S.ordu[k]=v;t+=v;}});
 if(S.asker)S.asker.sayi=t;}catch(e){}}
bagla('orduSay',f=>function(){tamla();return f.apply(this,arguments);});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);tamla();return r;});
bagla('savasBitir',f=>function(){const r=f.apply(this,arguments);tamla();return r;});
window.__tamla203=tamla;

/* ---------- 3) SAVAŞ TAKILMASIN ---------- */
bagla('savasEmir2',f=>function(k){const sv=S.savas;
 if(sv&&!sv.bitti&&sv.rapor&&!sv.ogr){sv.rapor=null;sv.raporAcik=false;sv.faz='sec';}
 const r=f.apply(this,arguments);
 try{const s=S.savas;if(s&&!s.bitti){s.n203=(s.n203||0)+1;const lim=Math.max(s.max||5,5)+4;
  if(s.tur>=lim||s.n203>=lim*2){s.rapor=null;s.raporAcik=false;savasBitir(s.dmoral<S.asker.moral?'zafer':'cekildi');}}}catch(e){}
 return r;});

/* ---------- 4) EKONOMİ ---------- */
const ESIK=20000;
function masraf(p){const x=Math.max(0,p-ESIK);if(!x)return 0;const a=Math.min(x,100000),b=Math.min(Math.max(0,x-100000),900000),c=Math.min(Math.max(0,x-1000000),4000000),d=Math.max(0,x-5000000);
 return Math.round(a*0.004+b*0.012+c*0.03+d*0.06);}
window.__masraf203=masraf;
bagla('haftalik',f=>function(){const r=f.apply(this,arguments);try{
 const m=masraf(S.para);if(m>0){S.para-=m;S.m203=S.m203||{ay:0,top:0};S.m203.ay+=m;S.m203.top+=m;}
 const A=atBilgi();if(A.bakim){const b=Math.min(S.para,A.bakim);S.para-=b;}
 if(A.nam&&S.sehir&&S.lordIliski){const c=S.sehir;const v=S.lordIliski[c]||0;if(v<30)S.lordIliski[c]=Math.min(30,v+A.nam*0.5);}
 if(S.gun%28===0&&S.m203&&S.m203.ay>0){gunlukYaz(`🏦 Hazine masrafı: bu ay ${fm(S.m203.ay)} akçe (kâhyalar, muhafızlar, rüşvet ve bahşiş). Kasada ${fm(ESIK)} akçe üstü para masraf getirir.`);S.m203.ay=0;}
}catch(e){}return r;});
bagla('emlakGun',f=>function(){const p0=S.para;const r=f.apply(this,arguments);try{const n=(S.emlak||[]).length,d=S.para-p0;
 if(d>0&&n>4){const k=1/(1+0.12*(n-4));S.para=p0+Math.round(d*k);}}catch(e){}return r;});

/* ---------- 5) AT ---------- */
const AT={
 yabu:{ad:'Yaşlı beygir',ik:'🐴',b:0,hiz:1,kac:0,sav:0,nam:0,bakim:0,not:'Ayağının altında bir hayvan; o kadar.'},
 kir:{ad:'Kır at',ik:'🐎',b:450,hiz:0.9,kac:0.12,sav:0.04,nam:0,bakim:4,not:'Sağlam, yorulmaz. Yolları kısaltır.'},
 arap:{ad:'Arap atı',ik:'🐎',b:2600,hiz:0.8,kac:0.28,sav:0.07,nam:1,bakim:12,not:'Rüzgâr gibi; kaçan da kovalayan da sensin. Beyler gıptayla bakar.'},
 savas:{ad:'Küheylan savaş atı',ik:'🏇',b:6500,hiz:0.86,kac:0.18,sav:0.14,nam:2,bakim:25,not:'Zırhlı süvari atı: savaşta ve düelloda üstünlük, sarayda itibar.'}
};
window.AT203=AT;
function atBilgi(){const k=(S&&S.at203&&AT[S.at203])?S.at203:'yabu';return Object.assign({k},AT[k]);}
window.__at203=atBilgi;
bagla('gunNokta',f=>function(A,B){const g=f.apply(this,arguments);try{const a=atBilgi();if(a.hiz>=1)return g;const n=S.asker?S.asker.sayi||0:0;
 const hz=n<=20?a.hiz:1-(1-a.hiz)*0.35;return Math.max(1,Math.round(g*hz));}catch(e){return g;}});
bagla('kisiselGuc',f=>function(){const g=f.apply(this,arguments);try{return Math.round(g*(1+atBilgi().sav));}catch(e){return g;}});
bagla('duelloBaslat',f=>function(d){try{const a=atBilgi();if(d&&typeof d.hasar==='number'&&a.sav)d.hasar=Math.max(1,Math.round(d.hasar*(1-a.sav)));}catch(e){}return f.apply(this,arguments);});
bagla('itibarEkle',f=>function(n){try{if(n>0){const a=atBilgi();if(a.nam)n=n*(1+a.nam*0.03);}}catch(e){}return f.call(this,n);});
function kacSans(e){const a=atBilgi();return Math.max(0.1,Math.min(0.9,0.2+a.kac+(S.beceri.binicilik||0)/900-(e&&e.sayi?Math.min(0.15,e.sayi/400):0)));}
bagla('encHTML',f=>function(){let h=f.apply(this,arguments);try{const e=S.enc;if(e&&e.tip==='haydut'&&!e.intikam){const a=atBilgi(),p=Math.round(kacSans(e)*100);
 const ch=`<button class="chip" data-a="encSec" data-k="at203kac">${a.ik} Atını mahmuzla, kaç<small>${a.ad} · kurtulma ≈%${p}</small></button>`;
 h=h.replace(/<\/div><\/div>$/,ch+'</div></div>');}}catch(x){}return h;});
bagla('encSec',f=>function(k){const e=S.enc;if(k!=='at203kac'||!e)return f.apply(this,arguments);let m;const a=atBilgi();
 if(Math.random()<kacSans(e)){kazan('binicilik',8);m=`${a.ad} toz bulutunu ardında bıraktı; haydutlar el sallamaktan öteye geçemedi.`;}
 else{const k2=Math.max(5,Math.round(S.para*0.12));S.para=Math.max(0,S.para-k2);kazan('binicilik',3);m=`Atın yetişemedi; seni çevirip ${k2} akçeni aldılar.`;}
 S.enc=null;if(S.aktif)S.aktif.durdu=false;return m;});
bagla('savasBitir',f=>function(s){const sv=S.savas,once=S.para;const r=f.apply(this,arguments);try{if(s==='zafer'&&sv&&sv.ganimet){const a=atBilgi();const ek=Math.round(sv.ganimet*a.kac);
 if(ek>0){S.para+=ek;sv.ganimet+=ek;sv.kayit.push(`${a.ik} Kaçanları atınla kovaladın: +${ek} akçe ganimet.`);}}}catch(e){}return r;});
function atAl(k){const T=AT[k];if(!T||k==='yabu'||S.at203===k)return null;const eski=AT[S.at203]||null;const geri=eski?Math.round(eski.b*0.4):0;
 if(S.para+geri<T.b)return null;S.para=S.para+geri-T.b;S.at203=k;kazan('binicilik',5);gunlukYaz(`🐎 ${T.ad} aldın${geri?` (eski atını ${geri} akçeye sattın)`:''}.`);
 return `${T.ik} ${T.ad} artık senin. ${T.not}`;}
function atKart(){const a=atBilgi();
 return `<div class="at203k"><span class="at203i">${a.ik}</span><div><b>${a.ad}</b><small>${a.hiz<1?`Yol −%${Math.round((1-a.hiz)*100)} · `:''}${a.kac?`Kaçış/kovalama +%${Math.round(a.kac*100)} · `:''}${a.sav?`Savaş +%${Math.round(a.sav*100)}`:'Henüz iyi bir atın yok.'}${a.bakim?` · bakım ${a.bakim}/hafta`:''}</small></div></div>`;}
function atPazarHTML(){const a=atBilgi();const eski=AT[S.at203];const geri=eski?Math.round(eski.b*0.4):0;
 return `<div class="sd203p"><h3>🐎 At pazarı</h3>${atKart()}<div class="at203l">${['kir','arap','savas'].map(k=>{const T=AT[k],ben=a.k===k,yok=S.para+geri<T.b;
 return `<button class="at203b ${ben?'on':''}" data-sd203="atal" data-k="${k}" ${ben||yok?'disabled':''}><span class="at203i">${T.ik}</span><b>${T.ad}</b><small>${ben?'Senin atın':fm(T.b)+' akçe'}</small><em>Yol −%${Math.round((1-T.hiz)*100)} · Kaç +%${Math.round(T.kac*100)} · Savaş +%${Math.round(T.sav*100)}${T.nam?' · itibar':''}</em></button>`;}).join('')}</div>
 ${geri?`<p class="sd203n">Yenisini alırsan eski atın ${fm(geri)} akçeye gider.</p>`:''}<button class="go sd203x" data-sd203="kapat">Tamam</button></div>`;}

/* ---------- 6) SOY TÜKENİNCE ---------- */
const ADLAR={e:['Mehmed','Ahmed','Osman','Selim','Murad','Hasan','Yusuf','Kasım'],k:['Ayşe','Fatma','Hatice','Hümaşah','Gevher','Safiye']};
const rad=c=>{const L=ADLAR[c];return L[Math.floor(Math.random()*L.length)];};
function kurtarSecenek(){const L=[];
 L.push({k:'evlat',ik:'🧒',m:'Bir yetimi evlat edin',n:'16 yaşında bir yetim adını taşır. Para ve mülkün %80\'i kalır; nam ve beceriler epey düşer.'});
 L.push({k:'akraba',ik:'🧔',m:'Uzak bir akrabayı çağır',n:'Tecrübeli bir kuzen gelir. Mirasın yarısı paylaşılır; beceriler daha az düşer.'});
 const Y=(S.yoldas||[]).slice().sort((a,b)=>(b.lvl||b.xp||0)-(a.lvl||a.xp||0))[0];
 if(Y)L.push({k:'yoldas',ik:'🛡',m:`${Y.ad} sancağı devralsın`,n:'En sadık yoldaşın hanedanı kurtarır. Ordu ve şehirler ona bağlı kalır; paranın %70\'i kalır.'});
 return L;}
function kurtar(k){if(!S.olum)return null;const ad0=S.ad;let ad,cins,yas,pk,bk,ik;
 if(k==='evlat'){cins=Math.random()<0.5?'e':'k';ad=rad(cins);yas=16;pk=0.8;bk=0.4;ik=0.5;}
 else if(k==='akraba'){cins='e';ad=rad('e');yas=26+Math.floor(Math.random()*8);pk=0.5;bk=0.6;ik=0.6;
  if((S.emlak||[]).length>1)S.emlak=S.emlak.filter((e,i)=>i%2===0);}
 else if(k==='yoldas'){const Y=(S.yoldas||[]).slice().sort((a,b)=>(b.lvl||b.xp||0)-(a.lvl||a.xp||0))[0];if(!Y)return null;ad=Y.ad;cins=Y.cins==='k'?'k':'e';yas=30;pk=0.7;bk=0.55;ik=0.65;S.yoldas=S.yoldas.filter(x=>x!==Y);}
 else return null;
 S.para=Math.round(S.para*pk);S.ad=ad;S.cins=cins==='k'?'kadin':'erkek';S.yasBaz=yas;S.yasGun=S.gun;
 Object.keys(S.beceri).forEach(x=>S.beceri[x]=Math.round(S.beceri[x]*bk));S.itibar=Math.round(S.itibar*ik);
 S.es=null;S.esGun=null;S.can=100;S.olum=null;S.ruyaGoruldu=true;try{lordUygula();}catch(e){}
 const m=k==='evlat'?`${ad0} toprağa verildi. Evlat edindiği ${ad} adını ve sancağını taşıyacak.`:k==='akraba'?`${ad0} toprağa verildi. Uzak akrabası ${ad} mirası devraldı.`:`${ad0} toprağa verildi. Sadık yoldaşı ${ad} hanedanı ayakta tuttu.`;
 gunlukYaz(m);try{akisEkle('✝ '+m,'oyuncu');}catch(e){}return m+' Hikâye sürüyor.';}
bagla('olumHTML',f=>function(){let h=f.apply(this,arguments);try{if(varisler().length)return h;
 const ch=kurtarSecenek().map(o=>`<button class="chip" data-sd203="kurtar" data-k="${o.k}">${o.ik} ${esc(o.m)}<small>${o.n}</small></button>`).join('');
 h=h.replace('Arkasında yolunu sürdürecek bir evlat kalmadı.','Arkasında evlat kalmadı. Ama hanedan burada bitmek zorunda değil.');
 h=h.replace(/<div class="chips">[\s\S]*<\/div><\/div>$/,`<div class="chips">${ch}<button class="chip" data-a="sifirla">↺ Yeni bir hayata başla<small>Bu soy burada biter.</small></button></div></div>`);}catch(e){}return h;});
window.__kurtar203=kurtar;

/* ---------- 7) GÖREVLER LİSTESİ ---------- */
function gorevler(){const L=[];
 try{const g=window.__ih209g&&window.__ih209g();if(g)L.push(g);}catch(e){}
 try{const Yl=window.__yl199;const A=Yl&&Yl.adimObj();if(A){const y=S.yol199;const T=Yl.YOL[y.k];L.push({ik:T.ik,b:`Yol · ${y.adim+1}/${T.A.length}`,m:A.m,ip:A.ip,btn:'<button class="chip" data-sd203="yolgit">Git ›</button>'});}}catch(e){}
 try{const R=REHBER.find(r=>(S.rehber||{})[r.id]==null);if(R)L.push({ik:'📌',b:'Rehber',m:R.m,ip:R.ip});}catch(e){}
 try{const I=S.intikam;if(I&&!I.bitti)L.push({ik:'🗡',b:'İntikam',m:CETE.ad+' çetesini bul',ip:'Hancılara intikamı sor; izi sür.'});}catch(e){}
 try{const H=hikayeHedef();if(H)L.push({ik:'🌙',b:'Rüya · hikâye',m:H.hedef});}catch(e){}
 try{(S.gorevler||[]).forEach(g=>{const kal=g.son-S.gun;L.push({ik:'📜',b:`İş · ${kal} gün`,m:(g.metin||'').replace(/<[^>]+>/g,''),ip:g.veren?('Veren: '+g.veren+(g.sehir&&CITIES[g.sehir]?' · '+CITIES[g.sehir].ad:'')):''});});}catch(e){}
 try{(window.__kanca204?window.__kanca204():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__ipucu206?window.__ipucu206():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__sir210?window.__sir210():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__vs227g?window.__vs227g():[]).forEach(x=>L.push(x));}catch(e){}
 try{(window.__nem238g?window.__nem238g():[]).forEach(x=>L.push(x));}catch(e){}
 try{if(window.__sade228)return window.__sade228(L);}catch(e){}
 try{const n=window.__gl159?window.__gl159.okunmamis():0;if(n)L.push({ik:'✉',b:'Ulak',m:`${n} okunmamış mektup`,btn:'<button class="chip" data-sd203="mektup">Oku ›</button>'});}catch(e){}
 return L;}
window.__gorev203=gorevler;
function gorevHTML(){const L=gorevler();
 return `<div class="sd203p"><h3>📋 Görevler</h3>${L.length?`<div class="gv203l">${L.map(g=>`<div class="gv203"><span class="gv203i">${g.ik}</span><div><small>${esc(g.b)}</small><b>${esc(g.m)}</b>${g.ip?`<em>${esc(g.ip)}</em>`:''}</div>${g.btn||''}</div>`).join('')}</div>`:'<p class="sd203n">Şu an bekleyen bir görev yok. Şehirde iş ara ya da yola çık.</p>'}<button class="go sd203x" data-sd203="kapat">Kapat</button></div>`;}
bagla('hedefSeritHTML',f=>function(){let h=f.apply(this,arguments);try{const n=gorevler().length;if(!h&&!n)return h;
 if(!h){h=`<div class="hedefserit">📋 <b>Görevler</b></div>`;}
 h=h.replace(/<div class="hedefserit([^"]*)"[^>]*>/,`<div class="hedefserit$1" data-sd203="gorev">`).replace(/<\/div>$/,`${n>1?`<i class="gv203n">${n}</i>`:''}</div>`);}catch(e){}return h;});

/* ---------- 8) LORD HEDİYESİ ---------- */
const lordAd=c=>{try{const E=(typeof CITY_EK!=='undefined'&&CITY_EK[c])||{};if(E.lord)return E.lord;const b=lordBilgi(c);return b&&b.ad||'';}catch(e){return '';}};
function hediyeHTML(){const c=S.sehir;const son=(S.lh203||{})[c];const bek=son!=null&&S.gun-son<7;const L=lordAd(c);
 const opt=[[100,3],[300,7],[1000,15]];
 return `<div class="sd203p"><h3>🎁 Hediye</h3><p class="sd203n">${L?esc(L)+' için bir armağan.':'Lorda bir armağan.'} İlişki şimdi <b>${Math.round((S.lordIliski||{})[c]||0)}</b>.</p>
 <div class="at203l">${opt.map(([p,v])=>`<button class="at203b" data-sd203="hediye" data-p="${p}" data-v="${v}" ${bek||S.para<p?'disabled':''}><span class="at203i">${p>=1000?'💎':p>=300?'🏺':'🧺'}</span><b>${fm(p)} akçe</b><small>İlişki +${v}</small></button>`).join('')}</div>
 ${bek?`<p class="sd203n">Bu hafta zaten armağan gönderdin (${7-(S.gun-son)} gün sonra).</p>`:''}${UI.lh203ek?'<button class="chip" data-sd203="hediyeek">Ferman ve öteki armağanlar ›</button>':''}<button class="go sd203x" data-sd203="kapat">Kapat</button></div>`;}
function hediyeVer(p,v){const c=S.sehir;if(S.para<p)return null;S.lh203=S.lh203||{};if(S.lh203[c]!=null&&S.gun-S.lh203[c]<7)return null;
 S.para-=p;S.lh203[c]=S.gun;S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,Math.min(100,(S.lordIliski[c]||0)+v));kazan('hitabet',2);
 const L=lordAd(c)||'Lord';gunlukYaz(`🎁 ${L} için ${p} akçelik armağan gönderdin.`);return `${L} armağanını memnuniyetle kabul etti. İlişki +${v}.`;}

/* ---------- açık pencere varken sekmede kalma (her ortamda) ---------- */
function sekmeDuzelt(){try{if(S&&S.ekran==='oyun'){
  if(UI.sekme==='krallik'&&!sehrim())UI.sekme='harita';
  if(UI.sekme!=='harita'&&(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.parsomen))UI.sekme='harita';}}catch(e){}}
if(!DOM){const _rn=render;render=function(){sekmeDuzelt();return _rn.apply(this,arguments);};return;}
const css=document.createElement('style');css.id='sd203css';css.textContent=`
html body .q203.q203.q203,html body [id].q203.q203{display:none!important}
#sd203{position:fixed;inset:0;z-index:9700;background:rgba(8,5,2,.72);display:flex;align-items:center;justify-content:center;padding:14px}
.sd203p{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:12px;width:100%;max-width:420px;max-height:calc(100vh - 40px);overflow:auto;color:var(--ink,#f3e6c8)}
.sd203p h3{margin:0 0 8px;font-size:19px;text-align:center}
.sd203n{font-size:13px;opacity:.85;margin:6px 0;text-align:center}
.sd203x{width:100%;margin-top:8px}
.at203k{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.05);border-radius:10px;padding:8px;margin:0 0 8px}
.at203k b{display:block;font-size:15px}.at203k small{font-size:12px;opacity:.8}
.at203i{font-size:30px;line-height:1;filter:drop-shadow(0 2px 2px #000)}
.at203l{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.at203b{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;border:1px solid rgba(201,162,39,.4);background:rgba(255,255,255,.04);color:inherit;font:inherit;text-align:center}
.at203b.on{border-color:var(--accent,#c9a227);background:rgba(201,162,39,.18)}
.at203b b{font-size:13px}.at203b small{font-size:12px;color:var(--accent,#c9a227)}.at203b em{font-style:normal;font-size:11px;opacity:.75}
.at203b[disabled]{opacity:.5}
.gv203l{display:flex;flex-direction:column;gap:6px}
.gv203{display:flex;gap:8px;align-items:center;background:rgba(255,255,255,.05);border-radius:10px;padding:7px 8px}
.gv203>div{flex:1;min-width:0}.gv203 small{display:block;font-size:11px;color:var(--accent,#c9a227)}.gv203 b{display:block;font-size:14px;line-height:1.25}.gv203 em{display:block;font-style:normal;font-size:12px;opacity:.75}
.gv203i{font-size:22px}.sd203p .gv203 .chip{flex:none!important;width:auto!important;min-width:0!important;margin:0!important;min-height:34px;padding:4px 10px!important;display:inline-flex!important}
.gv203n{font-style:normal;background:var(--accent,#c9a227);color:#000;border-radius:9px;padding:0 6px;margin-left:6px;font-size:12px;font-weight:700}
.lr203{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}
.lr203 button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:66px;border-radius:12px;border:1px solid var(--accent,#c9a227);background:rgba(201,162,39,.14);color:inherit;font:inherit;font-weight:700;font-size:15px}
.lr203 button span{font-size:24px}
.lr203d{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.lr203d .chip{flex:1;min-height:34px!important;font-size:13px!important}.lr203d .chip small{display:none!important}
.lr203d::before{content:'Diğer';font-size:12px;opacity:.7;width:100%}
html body #app .pg203h.pg203h.pg203h:not(#z1):not(#z2):not(#z3),html body #app .win .pg203h.pg203h.pg203h:not(#z1):not(#z2):not(#z3){display:none!important}
#pg203{position:fixed;left:50%;transform:translateX(-50%);z-index:60;display:flex;gap:10px;align-items:center;background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:20px;padding:2px 6px;box-shadow:0 2px 8px rgba(0,0,0,.5)}
#pg203 button{min-width:44px;min-height:34px;border:0;background:none;color:var(--accent,#c9a227);font-size:22px;font-weight:700}
#pg203 b{font-size:14px;min-width:44px;text-align:center}
#pg203[hidden],body:has(#sd203) #pg203{display:none!important}
html body.pg203s #app .win .asahne,html body.pg203s #app .win .sfscene{display:block!important;height:74px!important;min-height:0!important;max-height:74px!important;overflow:hidden!important}
html body.pg203s #app .win .asahne>*,html body.pg203s #app .win .sfscene>*{height:100%!important;max-height:74px!important;object-fit:cover}
.at203c{margin:0 0 8px}
html body #app .win.ruya:has([data-sd203="kurtar"]) .asahne{height:70px!important;min-height:0!important;max-height:70px!important;overflow:hidden!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .tx{min-height:0!important;padding-top:4px!important;padding-bottom:4px!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .tx p{margin:3px 0!important;font-size:14px!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .chips .chip{min-height:0!important;padding:6px 10px!important;margin:3px 0!important}
html body #app .win.ruya:has([data-sd203="kurtar"]) .chips .chip small{font-size:11.5px!important;line-height:1.25!important}
html body.dzdiyalog #app .win .detaybtn{display:none!important}
html body #app .win:has([data-k="at203kac"]) .asahne{display:none!important}
@media (max-height:770px){.sh200b{height:clamp(62px,8.6vh,80px)!important;padding:6px 9px!important}body.sh200on #app .win>svg.sh200sv{height:92px!important}}
`;document.head.appendChild(css);
let ov=null;
function ac(html){kapat();ov=document.createElement('div');ov.id='sd203';ov.innerHTML=html;document.body.appendChild(ov);siraKontrol();}
function kapat(){const o=document.getElementById('sd203');if(o)o.remove();ov=null;}
function sonuc(m){if(m){S.son={metin:m,chg:[]};}try{kaydet();}catch(e){}render();}
document.addEventListener('click',function(ev){const b=ev.target.closest&&ev.target.closest('[data-sd203]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sd203;
 if(a==='kapat'){kapat();render();return;}
 if(a==='gorev'){ac(gorevHTML());return;}
 if(a==='yolgit'){kapat();try{const A=window.__yl199.adimObj();if(A)A.go();}catch(e){}render();return;}
 if(a==='mektup'){kapat();UI.sekme='defter';render();return;}
 if(a==='atpazar'){ac(atPazarHTML());return;}
 if(a==='atal'){const m=atAl(b.dataset.k);kapat();sonuc(m);return;}
 if(a==='hediye'){const m=hediyeVer(+b.dataset.p,+b.dataset.v);kapat();sonuc(m);return;}
 if(a==='hediyeac'){ac(hediyeHTML());return;}
 if(a==='hediyeek'){kapat();UI.lordSek='hediye';render();return;}
 if(a==='konus'){UI.lordSek='huzur';render();setTimeout(()=>{const k=document.querySelector('#app [data-a="kabul"]:not([disabled])');if(k)k.click();},30);return;}
 if(a==='hizmet'){UI.lordSek='hizmet';render();return;}
 if(a==='kurtar'){const p=typeof snap==='function'?snap():null;const m=kurtar(b.dataset.k);if(m){S.son={metin:m,chg:p&&typeof fark==='function'?fark(p):[]};}try{kaydet();}catch(e){}render();try{zamanla();}catch(e){}return;}
 if(a==='pg'){const P=UI.pg203;if(P){P.i=Math.max(0,Math.min(P.n-1,P.i+(+b.dataset.d)));sayfala(true);try{window.scrollTo(0,0);}catch(e){}}return;}
},true);

/* --- tek pencere kuralı --- */
const PASIF=['bl208','nm170','pk171','tk191','yl199','nf193','sf194','lh175ov','o173ov'];
const AKTIF=['sd203','bl207','gi188','sr187','sy185','sz186','sh192','hs198'];
let sonTik=0;document.addEventListener('pointerdown',()=>{sonTik=Date.now();},true);document.addEventListener('click',()=>{sonTik=Date.now();},true);
const gorunur=e=>{if(!e||!e.isConnected||e.hidden)return false;const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;};
const appModal=()=>{try{return !!(S&&S.ekran==='oyun'&&(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.mola||S.yerOlay||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.olay161||S.son||S.huzur&&S.huzur.c===S.sehir));}catch(e){return false;}};
const tamModal=()=>{try{return !!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.dugun||S.tanis||S.hanciKonus||S.ruya||S.kusatma||S.esirSecim||S.parsomen||S.yeniSilah||(S.huzur&&S.huzur.c===S.sehir));}catch(e){return false;}};
let kuyruk=[];
function siraKontrol(){try{
 const all=PASIF.concat(AKTIF).map(id=>document.getElementById(id)).filter(Boolean);
 all.forEach(e=>{if(!e.isConnected)kuyruk=kuyruk.filter(x=>x!==e);});
 const acikA=AKTIF.map(id=>document.getElementById(id)).filter(e=>e&&!e.classList.contains('q203')&&gorunur(e));
 const pas=PASIF.map(id=>document.getElementById(id)).filter(Boolean);
 const mod=appModal();
 let goster=null;
 if(!acikA.length&&!mod){goster=pas.find(e=>!e.classList.contains('q203')&&gorunur(e))||null;
  if(!goster){const q=kuyruk.find(e=>e.isConnected&&!e.hidden);if(q){q.classList.remove('q203');goster=q;kuyruk=kuyruk.filter(x=>x!==q);}}}
 pas.forEach(e=>{if(e===goster)return;if(!e.classList.contains('q203')){const s=getComputedStyle(e);if(s.display==='none'||e.hidden)return;e.classList.add('q203');if(!kuyruk.includes(e))kuyruk.push(e);}});
 if(acikA.length>1){acikA.slice(0,-1).forEach(e=>{if(e.id==='sd203')e.remove();});}
}catch(e){}}
window.__sira203=siraKontrol;
try{new MutationObserver(()=>{clearTimeout(siraKontrol._t);siraKontrol._t=setTimeout(siraKontrol,20);}).observe(document.body,{childList:true});}catch(e){}

/* --- sayfalama --- */
let pager=null;
function pagerEl(){if(!pager){pager=document.createElement('div');pager.id='pg203';pager.hidden=true;pager.innerHTML='<button data-sd203="pg" data-d="-1" aria-label="Önceki">‹</button><b></b><button data-sd203="pg" data-d="1" aria-label="Sonraki">›</button>';document.body.appendChild(pager);}return pager;}
function anahtar(){return [S.ekran,UI.sekme,S.panel,S.mod,UI.krlSek,UI.lordSek,UI.hanSek,UI.evSek,UI.ak201,UI.sh200d,UI.ksek,UI.karSek,UI.ansik,UI.defSek].join('|');}
const nav=()=>document.getElementById('nav');
const altSinir=()=>{const n=nav();return n&&getComputedStyle(n).display!=='none'?n.getBoundingClientRect().top:innerHeight;};
function sayfala(sadeceGoster){try{
 const app=document.getElementById('app');const P=pagerEl();
 app.querySelectorAll('.pg203h').forEach(e=>e.classList.remove('pg203h'));
 const kapa=()=>{P.hidden=true;document.body.classList.remove('pg203on');};
 if(!S||S.ekran!=='oyun'||(UI.sekme==='harita'&&!S.panel))document.body.classList.remove('pg203s');
 if(!S||S.ekran!=='oyun'||(UI.sekme==='harita'&&(tamModal()||!S.panel))||document.getElementById('sd203')||document.querySelector('#app .duelfs')||document.querySelector('#app .pz205 .pzgrid')){kapa();UI.pg203=null;return;}
 const w=app.querySelector('.win');if(!w){kapa();return;}
 const lim=altSinir()-6;const B=document.body;
 B.classList.remove('pg203s');
 if(w.getBoundingClientRect().bottom<=lim+2){kapa();UI.pg203=null;return;}
 B.classList.add('pg203s');
 if(w.getBoundingClientRect().bottom<=lim+2){kapa();UI.pg203=null;return;}
 const pgH=46,top0=w.getBoundingClientRect().top;
 /* yaprak bloklar */
 const yap=[];const av=lim-pgH;
 const in_=(el,d)=>{[...el.children].forEach(c=>{if(c.matches('h3')&&c.parentElement===w)return;if(c.matches('script,style'))return;const r=c.getBoundingClientRect();if(!r.height)return;
  if(r.height>(av-top0)*0.6&&c.children.length>1&&d<3&&!c.matches('button,svg,.scene,.asahne,canvas,table,.chip'))in_(c,d+1);else yap.push([c,r.top,r.bottom]);});};
 in_(w,0);if(yap.length<2){kapa();return;}
 let yuk=av-yap[0][1],sayfa=[];const k=anahtar();
 for(let tur=0;tur<5;tur++){sayfa=[];let bas=null,cur=[];
  yap.forEach(([c,t,b])=>{if(bas===null)bas=t;if(cur.length&&b-bas>yuk){sayfa.push(cur);cur=[];bas=t;}cur.push(c);});if(cur.length)sayfa.push(cur);
  if(sayfa.length<2){kapa();return;}
  if(!UI.pg203||UI.pg203.k!==k)UI.pg203={k,i:0,n:sayfa.length};UI.pg203.n=sayfa.length;if(UI.pg203.i>=sayfa.length)UI.pg203.i=sayfa.length-1;
  app.querySelectorAll('.pg203h').forEach(e=>e.classList.remove('pg203h'));
  sayfa.forEach((L,i)=>{if(i!==UI.pg203.i)L.forEach(c=>c.classList.add('pg203h'));});
  let mx=0;sayfa[UI.pg203.i].forEach(c=>{const r=c.getBoundingClientRect();if(r.height)mx=Math.max(mx,r.bottom);});
  if(mx<=av+1)break;yuk-=Math.max(12,mx-av);}
 P.querySelector('b').textContent=(UI.pg203.i+1)+'/'+sayfa.length;P.style.top=(altSinir()-pgH+4)+'px';P.style.bottom='auto';
 P.querySelectorAll('button')[0].disabled=UI.pg203.i===0;P.querySelectorAll('button')[1].disabled=UI.pg203.i===sayfa.length-1;
 P.hidden=false;document.body.classList.add('pg203on');
}catch(e){if(window.console)console.error('pg203',e);}}
window.__sayfala203=sayfala;

/* --- render sonrası düzenlemeler --- */
function sonra(){try{if(!S||S.ekran!=='oyun')return;
 const app=document.getElementById('app');
 /* Krallık yalnız şehir sahibine */
 const kb=document.querySelector('#nav [data-v="krallik"]');if(kb)kb.style.display=sehrim()?'':'none';
 /* Lord: üç ana düğme */
 const lk=app.querySelector('.lordkat');
 if(lk&&!app.querySelector('.lr203')){const has=k=>!!lk.querySelector(`[data-k="${k}"]`);UI.lh203ek=has('hediye');
  const row=document.createElement('div');row.className='lr203';
  row.innerHTML=`<button data-sd203="konus"><span>🤝</span>Konuş</button><button data-sd203="hediyeac"><span>🎁</span>Hediye</button><button data-sd203="hizmet" ${has('hizmet')?'':'disabled'}><span>⚔</span>Hizmet</button>`;
  lk.parentNode.insertBefore(row,lk);lk.classList.add('lr203d');lk.classList.remove('lordgrid');
  lk.querySelectorAll('[data-k="huzur"],[data-k="hediye"],[data-k="hizmet"]').forEach(b=>b.remove());if(!lk.children.length)lk.remove();}
 /* At pazarı: pazarda bir düğme */
 if(S.panel==='pazar'&&!app.querySelector('[data-sd203="atpazar"]')){const ex=app.querySelector('.win .chip.exit');const btn=document.createElement('button');btn.className='chip';btn.dataset.sd203='atpazar';const a=atBilgi();btn.innerHTML=`${a.ik} At pazarı<small>${a.ad}</small>`;
  if(ex&&ex.parentNode)ex.parentNode.insertBefore(btn,ex);else{const w=app.querySelector('.win');if(w)w.appendChild(btn);}}
 /* Envanter ve karakterde at kartı */
 if((UI.sekme==='envanter'||(UI.sekme==='karakter'&&!S.panel))&&!app.querySelector('.at203c')){const s=app.querySelector('.win .sec')||app.querySelector('.win');if(s){const d=document.createElement('div');d.className='at203c';d.innerHTML=atKart();d.dataset.sd203='atpazar';d.style.cursor='pointer';
  if(UI.sekme==='envanter')s.insertBefore(d,s.firstChild);else{const h3=app.querySelector('.win h3');if(h3&&h3.nextSibling)h3.parentNode.insertBefore(d,h3.nextSibling);}}}
}catch(e){if(window.console)console.error('sd203 sonra',e);}}
const _r=render;render=function(){
 sekmeDuzelt();
 const x=_r.apply(this,arguments);sonra();siraKontrol();sayfala();setTimeout(()=>{sayfala();siraKontrol();},90);setTimeout(sayfala,260);setTimeout(sayfala,600);return x;};
window.addEventListener('resize',()=>setTimeout(sayfala,100));
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('#pg203'))return;setTimeout(sayfala,160);setTimeout(sayfala,420);});
document.addEventListener('toggle',()=>setTimeout(sayfala,30),true);
let imgT=0;document.addEventListener('load',ev=>{if(ev.target&&ev.target.tagName==='IMG'&&ev.target.closest&&ev.target.closest('#app')){clearTimeout(imgT);imgT=setTimeout(sayfala,40);}},true);
})();
