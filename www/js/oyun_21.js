/* ================= ADIM 205: SADE PAZAR (tek ekran, zıplamasız) =================
   Üstte tek satır durum · kategori çipleri · mal kartları (2-3 sütun) · sabit yükseklikte al/sat paneli · altta 4 küçük düğme.
   Eski ayrıntılı pazar "⋯ Ayrıntı" içinde durur (hiçbir sistem silinmedi). */
(function(){
if(typeof window==='undefined'||window.__pz205)return;window.__pz205=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
const eski=gfn('pazarHTML');if(!eski)return;
function kart(c,g,sec){const sa=S.stok[g]||0,a=alis1(c,g),s=satis1(c,g),[bt,bc]=bolluk(c,g);const r=fiyat(c,g)/MALLAR[g].b;const ok=r<0.85?'<i class="pzu1">▼</i>':r>1.15?'<i class="pzd1">▲</i>':'';
 return `<button class="pzm ${sec?'on':''}" data-a="pzsec" data-g="${g}"><span class="pzi">${ik(g)}</span><b>${MALLAR[g].ad}${ok}</b><small>${a} / ${s}</small>${sa?`<em>${sa}</em>`:''}${bt?`<u class="${bc}">${bt}</u>`:''}</button>`;}
function panel(c,g){if(!g)return `<div class="pzp bos">Bir mala dokun.</div>`;const mesgul=!!S.aktif,n=UI.miktar||1,sa=S.stok[g]||0;
 const [ka,ta]=topFiyat(c,g,n,1),[ks,ts]=topFiyat(c,g,Math.min(n,sa),-1);const m=S.maliyet[g]&&S.maliyet[g].a>0?S.maliyet[g].t/S.maliyet[g].a:null;let en=null;try{en=enIyiSatis(g);}catch(e){}
 return `<div class="pzp"><div class="pzb"><span class="pzi">${ik(g)}</span><div><b>${MALLAR[g].ad}</b><small>Sende ${sa}${m?` · ort. ${Math.round(m)}`:''}${en?` · ${CITIES[en.c].ad} ${en.f}`:''}</small></div></div>
 <div class="pzn"><button data-a="miktar" data-v="-5">−5</button><button data-a="miktar" data-v="-1">−1</button><b>${n}</b><button data-a="miktar" data-v="1">+1</button><button data-a="miktar" data-v="5">+5</button><button data-a="miktar" data-v="max">Tümü</button></div>
 <div class="pzab"><button class="pzal" data-a="al" data-t="${g}" data-n="${n}" ${ka>0&&!mesgul?'':'disabled'}>Al ${ka}<small>${fmt(ta)} akçe</small></button><button class="pzsa" data-a="sat" data-t="${g}" data-n="${n}" ${ks>0&&!mesgul?'':'disabled'}>Sat ${ks}<small>${fmt(ts)} akçe${m&&ks?` (${isaret(Math.round(ts-m*ks))})`:''}</small></button></div></div>`;}
function sade(){const c=S.sehir;try{pazarGor(c);}catch(e){}const kat=UI.pazarKat||'yemek';const e=erzakGun();
 const L=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel&&MALLAR[g].kat===kat);
 if(!UI.malSec||!L.includes(UI.malSec)){UI.malSec=L[0]||null;UI.miktar=1;}
 const at=window.__at203?window.__at203():null;const kl=(S.kiliclar||[]).length;
 return `<div class="pz205">
 <div class="pzdur">💰 ${fmt(S.para)} · 🎒 ${Math.round(yuk())}/${Math.round(kapasite())}${yuk()>kapasite()?' ⚠':''} · 🍞 ${e!==null?e+' gün':yemekToplam()} · <span style="opacity:.7">fiyat al/sat</span></div>
 <div class="pzkat">${KATLAR.map(([k,a])=>`<button class="${k===kat?'on':''}" data-a="pazarKat" data-k="${k}">${a}</button>`).join('')}</div>
 <div class="pzgrid ${L.length>9?'dort':L.length>4?'uc':''}">${L.map(g=>kart(c,g,g===UI.malSec)).join('')}</div>
 ${panel(c,UI.malSec)}
 <div class="pzalt">${partiSayi()?`<button data-a="erzakAl" ${S.aktif?'disabled':''}>🍞<small>10 gün erzak</small></button>`:''}<button data-pz205="el">📦<small>Elimdekiler</small></button>${at?`<button data-sd203="atpazar">${at.ik}<small>At pazarı</small></button>`:''}<button data-pz205="ayr">⋯<small>${kl?'Silah, giysi':'Ayrıntı'}</small></button></div>
 </div>`;}
function elim(){const c=S.sehir;let h='';try{h=elimdekilerHTML(c);}catch(e){}const mesgul=!!S.aktif;
 const kl=(S.kiliclar||[]).length?`<div class="sec"><h4>⚔ Silahların</h4>${S.kiliclar.map((w,i)=>`<button class="mini" data-a="kilicSat" data-i="${i}" ${mesgul?'disabled':''}>${silahIkon(w.t)} ${silahAd(w)} → ${silahFiyat(c,w)} akçe</button>`).join(' ')}</div>`:'';
 return `<div class="pz205"><button class="chip pzgeri" data-pz205="ana">‹ Pazar</button>${h||'<p class="note">Satılacak ticaret malın yok.</p>'}${kl}</div>`;}
window.__pzTmp=function(){try{if(typeof document==='undefined'||!document.body)return eski.apply(this,arguments);
 if(UI.pz205==='ayr')return `<div class="pz205"><button class="chip pzgeri" data-pz205="ana">‹ Pazar</button></div>`+eski.apply(this,arguments);
 if(UI.pz205==='el')return elim();return sade();}catch(e){if(window.console)console.error('pz205',e);return eski.apply(this,arguments);}};
try{(0,eval)('pazarHTML=window.__pzTmp');}catch(e){}
if(typeof document==='undefined'||!document.body)return;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-pz205],[data-a="pzsec"]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.a==='pzsec'){if(UI.malSec!==b.dataset.g){UI.malSec=b.dataset.g;UI.miktar=1;}render();return;}
 UI.pz205=b.dataset.pz205==='ana'?null:b.dataset.pz205;render();try{window.scrollTo(0,0);}catch(e){}},true);
/* paneli terk edince sıfırla */
const _r=render;render=function(){try{if(S&&S.panel!=='pazar'&&UI.pz205)UI.pz205=null;}catch(e){}const x=_r.apply(this,arguments);return x;};
const css=document.createElement('style');css.textContent=`
html body #app .win:has(.pz205 .pzgrid) .asahne,html body #app .win:has(.pz205 .pzgrid) .sfscene{display:none!important}
.pz205{display:flex;flex-direction:column;gap:7px;padding:6px 8px 4px}
.pzdur{text-align:center;font-size:13px;color:var(--muted,#c9b48a);background:rgba(0,0,0,.25);border-radius:9px;padding:4px}
.pzkat{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.pzkat button{border:1px solid rgba(201,162,39,.35);background:rgba(255,255,255,.04);color:inherit;border-radius:9px;padding:6px 0;font-size:11px;line-height:1.1;min-height:38px}
.pzkat button.on{background:linear-gradient(180deg,#7a1f22,#4d1214);border-color:var(--accent,#c9a227);color:#f6e7c4;font-weight:700}
.pzgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
.pzgrid.uc{grid-template-columns:repeat(3,1fr)}.pzgrid.dort{grid-template-columns:repeat(4,1fr)}.pzgrid.dort .pzm{min-height:54px;padding:4px 1px}.pzgrid.dort .pzm b{font-size:11px}.pzgrid.dort .pzm u{display:none}
.pzm{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 3px;border-radius:10px;border:1px solid rgba(201,162,39,.25);background:rgba(244,228,193,.05);color:inherit;font:inherit;min-height:62px}
.pzgrid.uc .pzm{min-height:56px;padding:4px 2px}
.pzm.on{border-color:var(--accent,#c9a227);background:rgba(201,162,39,.16);box-shadow:inset 0 0 0 1px rgba(201,162,39,.5)}
.pzm .pzi{font-size:19px;line-height:1}.pzm b{font-size:13px;line-height:1.15;text-align:center}.pzm small{font-size:11px;color:var(--accent,#c9a227)}
.pzm em{position:absolute;top:3px;right:4px;font-style:normal;font-size:11px;background:var(--accent,#c9a227);color:#1a1208;border-radius:7px;padding:0 4px;font-weight:700}
.pzm u{position:absolute;top:3px;left:4px;text-decoration:none;font-size:11px;opacity:.85}.pzm u.bol{color:var(--green,#7fbf6a)}.pzm u.kit{color:var(--red,#d66)}
.pzu1{font-style:normal;color:var(--green,#7fbf6a);margin-left:2px}.pzd1{font-style:normal;color:var(--red,#d66);margin-left:2px}
.pzp{min-height:132px;box-sizing:border-box;border:1px solid rgba(201,162,39,.45);border-radius:12px;background:linear-gradient(180deg,rgba(244,228,193,.08),rgba(0,0,0,.2));padding:7px 8px;display:flex;flex-direction:column;gap:6px}
.pzp.bos{align-items:center;justify-content:center;font-size:13px;opacity:.7}
.pzb{display:flex;gap:8px;align-items:center}.pzb .pzi{font-size:28px}.pzb b{display:block;font-size:15px}.pzb small{font-size:11px;opacity:.8}
.pzn{display:grid;grid-template-columns:1fr 1fr 1.2fr 1fr 1fr 1.4fr;gap:4px;align-items:center}
.pzn button{min-height:32px;border-radius:8px;border:1px solid rgba(201,162,39,.35);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:13px;padding:0}
.pzn b{text-align:center;font-size:17px}
.pzab{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.pzab button{min-height:44px;border-radius:10px;font:inherit;font-weight:700;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.pzab small{font-weight:400;font-size:11px;opacity:.9}
.pzal{border:1px solid #e0b354;background:linear-gradient(180deg,#d9a83f,#9c7020);color:#1d1407}
.pzsa{border:1px solid rgba(201,162,39,.6);background:linear-gradient(180deg,#6b1b1e,#3f0f11);color:#f6e7c4}
.pzab button[disabled]{opacity:.45}
.pzalt{display:flex;gap:5px}.pzalt button{flex:1;min-height:44px;border-radius:10px;border:1px solid rgba(201,162,39,.3);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:17px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
.pzalt small{font-size:11px;opacity:.85}
.pzgeri{align-self:flex-start;min-height:34px!important;width:auto!important}
`;document.head.appendChild(css);
})();

/* ================= ADIM 206: ANA HİKÂYE UZADI + YOLLAR + İPUÇLARI =================
   • Rüya zinciri 5 adımdan 9 adıma çıktı; araya fetih dışı adımlar girdi (aile, saray, servet, nam).
   • Fetih adımlarına alternatif yollar: tüccar servetle, sokak adamı rütbeyle, saraylı ilişkiyle ilerleyebilir.
   • Görevler listesine bağlama göre ipuçları: harem, sefer, tefecilik, at, kervan. */
(function(){
if(typeof window==='undefined'||window.__hu206||typeof HIKAYE==='undefined')return;window.__hu206=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__huTmp=fab(f);try{(0,eval)(ad+'=window.__huTmp');}catch(e){}}
const sv=()=>{try{return servet();}catch(e){return S.para||0;}};
const enIyiLord=()=>Math.max(0,...Object.values(S.lordIliski||{}).map(v=>+v||0));
const rutbe=()=>{try{return window.__sr187.rutbe();}catch(e){return 0;}};
const evli=()=>!!S.es,cocuk=()=>(S.cocuklar||[]).length>0;
/* yeni adımlar (kos: kendi koşulu) */
const YENI={
 aile:{kos:()=>evli()&&cocuk(),hedef:'Bir aile kur: evlen ve bir çocuğun olsun.',kart:['Rüyada bir ocak başı. Yaşlı adam bir beşiği sallıyor.','“Kılıç bir ömür sürer; soy yüz yıl.”','“Bir yuva kur. Adını taşıyacak birini bırak.”'],odul:{itibar:120,para:400}},
 saray:{kos:()=>enIyiLord()>=70,hedef:'Bir hükümdarın ya da lordun yakın adamı ol (ilişki 70+).',kart:['Rüyada bir divan. Herkes eğilmiş, bir tek sen ayaktasın.','“Taht sahibinin kulağı, ordudan güçlüdür.”','“Bir lordun en güvendiği adamı ol.”'],odul:{itibar:250,para:800}},
 hazine:{kos:()=>sv()>=150000,hedef:'Servetini 150.000 akçeye çıkar.',kart:['Rüyada altın dolu bir mahzen. Yaşlı adam bir sikkeyi parmaklarında çeviriyor.','“Altın kılıçtan sessizdir ama daha çok kapı açar.”','“Hazineni doldur; devletini o taşıyacak.”'],odul:{itibar:500,para:0}},
 nam:{kos:()=>(S.itibar||0)>=5000,hedef:'Adın destanlara geçsin (itibar 5.000).',kart:['Rüyada çarşıda bir meddah senin hikâyeni anlatıyor.','“Halk seni anlatmaya başladıysa, artık ölümsüzsün.”'],odul:{itibar:0,para:2000}}};
/* araya yerleştir: 0 ilk şehir · 1 aile · 2 üç şehir · 3 saray · 4 başkent · 5 hazine · 6 on iki şehir · 7 nam · 8 yirmi iki şehir */
const ESKI=HIKAYE.slice();
if(ESKI.length===5){HIKAYE.length=0;HIKAYE.push(ESKI[0],YENI.aile,ESKI[1],YENI.saray,ESKI[2],YENI.hazine,ESKI[3],YENI.nam,ESKI[4]);
 /* fetih adımlarına başka yollar */
 ESKI[0].alt=()=>sv()>=20000||rutbe()>=3||enIyiLord()>=60;ESKI[0].altNot='ya da 20.000 akçe servet · sokakta Ağa rütbesi · bir lordla 60+ ilişki';
 ESKI[1].alt=()=>sv()>=60000||rutbe()>=4;ESKI[1].altNot='ya da 60.000 akçe servet · yeraltı baronluğu';
 ESKI[2].alt=()=>enIyiLord()>=90;ESKI[2].altNot='ya da bir hükümdarla 90+ ilişki';
 [ESKI[0],ESKI[1],ESKI[2]].forEach(H=>{if(H.altNot&&!/ya da/.test(H.hedef))H.hedef=H.hedef.replace(/\.$/,'')+' ('+H.altNot+').';});}
/* eski kayıtlar: 5 adımlık dizindeki konumu yeni dizine taşı */
const ESKI_MAP=[0,2,4,6,8];
function tasima(){if(!S||S.hikaye==null||S.hk206)return;S.hk206=1;if(S.hikaye>0&&S.hikaye<ESKI_MAP.length)S.hikaye=ESKI_MAP[S.hikaye];else if(S.hikaye>=5)S.hikaye=9;}
bagla('hikayeKontrol',f=>function(){try{tasima();if(!S||!S.intikam||!S.intikam.bitti||!S.hikayeAcildi)return f.apply(this,arguments);
 if(!(S.uyku149Gun!=null&&S.gun-S.uyku149Gun<=1))return;
 const H=HIKAYE[S.hikaye||0];if(!H)return;const ok=H.kos?H.kos():(H.alt&&H.alt());
 if(ok){S.para+=H.odul.para;try{itibarEkle(H.odul.itibar);}catch(e){}S.hikaye++;const N=HIKAYE[S.hikaye];gunlukYaz('🎯 Rüyanın hedefi tamamlandı: '+H.hedef);
  S.hikayeKart={baslik:H.son?'Rüya gerçek oldu':'Rüya',satir:(N?N.kart:H.kart),odul:`Ödül: ${H.odul.para} akçe, itibar +${H.odul.itibar}.`,dugme:H.son?'Hükmetmeye devam et':'Uyan',son:!!H.son};return;}
 if(H.kos)return;}catch(e){if(window.console)console.error('hu206',e);}return f.apply(this,arguments);});
/* ---- ipuçları (Görevler listesinde, en çok 2) ---- */
function ipuclari(){const L=[];try{
 if(!evli()&&(S.itibar||0)>=60)L.push({ik:'💍',b:'İpucu',m:'Ev al ve evlen: aile, harem ve çocuklar açılır.',ip:'Han › Kişiler ya da tanıştığın biriyle gönül ilişkisi.'});
 if((S.asker&&S.asker.sayi||0)>=30)L.push({ik:'🚩',b:'İpucu',m:'Savaş çıkınca beyler ortak sefer toplar; katılabilirsin.',ip:'Haritada ordu toplanan şehre git.'});
 if((S.para||0)>=3000)L.push({ik:'🏦',b:'İpucu',m:'Bankada “Tefecilik” bölümünden lordlara faizle borç ver.',ip:'Şehir › Banka › Tefecilik.'});
 const A=window.__at203?window.__at203():null;if(A&&A.k==='yabu'&&(S.para||0)>=450)L.push({ik:'🐎',b:'İpucu',m:'İyi bir at yolu kısaltır, haydutlardan kaçırır.',ip:'Pazar › At pazarı.'});
 if(!(S.kervanlar||[]).length&&(S.para||0)>=1500)L.push({ik:'🐪',b:'İpucu',m:'Kervan kur: mallar sen yokken de taşınır.',ip:'Şehir › Tüccar › Kervanlar.'});
}catch(e){}const g=Math.floor((S.gun||0)/7);return L.length>2?[L[g%L.length],L[(g+1)%L.length]]:L;}
window.__ipucu206=ipuclari;
})();

/* ================= ADIM 207: BANNERLORD'DAN EKSİKLER =================
   • Kervan baskını: haritadaki yabancı kervanı soyabilirsin (muhafızlarla savaş; ganimet + suçun bedeli).
   • Esir düşmek: savaşta yenilir ya da bozguna uğrarsan esir düşebilirsin; kaç, fidye öde ya da bekle.
   • Yoldaş devriyesi: bir yoldaşına asker verip haydut avına gönder; günler sonra ganimet ya da kayıpla döner. */
(function(){
if(typeof window==='undefined'||window.__bl207)return;window.__bl207=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__blTmp=fab(f);try{(0,eval)(ad+'=window.__blTmp');}catch(e){}}
const R=()=>Math.random();const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const asker=()=>Math.floor((S.asker&&S.asker.sayi)||0);
const kulSehir=k=>Object.keys(CITIES).filter(c=>{try{return SEHIR_KULTUR(c)===k;}catch(e){return false;}});
const MAL={ipek:'ipek',baharat:'baharat',tuz:'tuz','kumaş':'kumas','şarap':'sarap','kürk':'kurk',demir:'demir','zeytinyağı':'zeytinyagi','halı':'hali','buğday':'bugday',kereste:'kereste',bakir:'bakir','bakır':'bakir'};
function ordudanAl(p){const al={};Object.keys(S.ordu||{}).forEach(t=>{const n=Math.floor(S.ordu[t]*p);if(n>0){al[t]=n;S.ordu[t]-=n;if(S.ordu[t]<=0)delete S.ordu[t];}});try{orduSay();}catch(e){}return al;}
function orduyaVer(al,kayip){let top=0;Object.keys(al).forEach(t=>{const n=Math.max(0,Math.round(al[t]*(1-kayip)));if(n){S.ordu[t]=(S.ordu[t]||0)+n;top+=n;}});try{orduSay();}catch(e){}return top;}

/* ---------- 1) KERVAN BASKINI ---------- */
function kervanSoy(id){const D=S.npc169;const p=D&&D.kv.find(x=>x.id===id);if(!p)return;
 if(asker()<10){S.son={metin:'Kervanı basmak için en az 10 askerin olmalı.',chg:[]};render();return;}
 kulSehir(p.kul).forEach(c=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,(S.lordIliski[c]||0)-6);});
 S.yeralti=S.yeralti||{};S.yeralti.heat=Math.min(100,(S.yeralti.heat||0)+15);
 try{gunlukYaz(`🗡 ${KUL_AD[p.kul]||''} kervanına saldırdın. Bu, o ülkenin lordlarında unutulmayacak.`);}catch(e){}
 savasBaslat({ad:`${KUL_AD[p.kul]||'Yabancı'} kervan muhafızları`,sayi:Math.max(8,Math.round(p.sayi*1.3))});
 if(S.savas)S.savas.bl207={kv:id,yuk:p.yuk,sayi:p.sayi};render();}
bagla('savasBitir',f=>function(s){const sv=S.savas;const r=f.apply(this,arguments);try{
 if(sv&&sv.bl207){const K=sv.bl207;const D=S.npc169;
  if(s==='zafer'){if(D)D.kv=D.kv.filter(x=>x.id!==K.kv);const g=MAL[K.yuk];const n=Math.max(4,Math.round(K.sayi*1.5));const ek=Math.round(K.sayi*25);
   if(g&&typeof MALLAR!=='undefined'&&MALLAR[g]){S.stok[g]=(S.stok[g]||0)+n;sv.kayit.push(`🐪 Kervanın yükü senin: ${n} ${MALLAR[g].br||''} ${MALLAR[g].ad.toLowerCase()} ve ${ek} akçe.`);}else sv.kayit.push(`🐪 Kervanın sandıklarından ${ek} akçe çıktı.`);
   S.para+=ek;try{halkGonulEkle&&halkGonulEkle(S.sehir,-2);}catch(e){}}}
 if(sv&&sv.bl207o&&s==='zafer'){const D=S.npc169;if(D)D.or=D.or.filter(x=>x.id!==sv.bl207o.or);try{itibarEkle(25);}catch(e){}sv.kayit.push(`⚑ ${sv.bl207o.lord||'Düşman'} ordusu dağıldı; namın bütün ülkeye yayıldı.`);}
 /* ---------- 2) ESİR DÜŞMEK ---------- */
 if(sv&&!sv.kus&&!S.esir207&&(s==='yenilgi'||(s==='bozgun'&&R()<.35))){const kayip=Math.round((S.para||0)*.25);S.para-=kayip;
  S.esir207={kim:(sv.dusman&&sv.dusman.ad)||'düşman',gun:S.gun,kayip,deneme:0};try{gunlukYaz(`⛓ ${S.esir207.kim} seni esir aldı. Kesendeki ${kayip} akçeyi aldılar.`);}catch(e){}}
}catch(e){if(window.console)console.error('bl207',e);}return r;});
function fidye(){const ust=Math.max(150,(S.para||0)*.6);return Math.round(Math.min(ust,150+(S.itibar||0)*.25)/10)*10;}
function esirHTML(){const E=S.esir207;const g=S.gun-E.gun;const f=fidye();const kac=Math.round(kacSans()*100);
 return `<div class="es207"><h3>⛓ Esirsin</h3><p>${esc(E.kim)} seni zincire vurdu. ${g} gündür bir çadırın direğine bağlısın.${E.kayip?` Kesendeki ${fk(E.kayip)} akçeyi aldılar.`:''}</p>
 <div class="es207b"><button data-bl="kac">🔓 Kaçmaya çalış<small>şans ≈%${kac} · yakalanırsan dövülürsün</small></button>
 <button data-bl="fidye" ${S.para<f?'disabled':''}>💰 Fidyeni öde<small>${fk(f)} akçe</small></button>
 <button data-bl="bekle">⏳ Bekle<small>${g>=10?'bırakılman yakın':'günler geçer, ordun dağılabilir'}</small></button></div></div>`;}
function kacSans(){const E=S.esir207||{deneme:0};return Math.max(.1,Math.min(.8,.18+((S.beceri.izsurme||0)+(S.beceri.dovus||0))/1500+(E.deneme||0)*.05+(window.__at203&&window.__at203().kac||0)*.3));}
function esirBitir(m){S.esir207=null;S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}
function esirTik(k){const E=S.esir207;if(!E)return;
 if(k==='kac'){E.deneme++;try{kazan('izsurme',6);}catch(e){}if(R()<kacSans())return esirBitir('Gece nöbetçi uyuyakaldı. İplerini kemirip karanlığa karıştın. Özgürsün!');
  try{S.can=Math.max(10,(S.can||100)-25);}catch(e){}try{gunIsle();gunIsle();}catch(e){}render();S.son={metin:'Yakalandın. Dövüldün, iplerini sıktılar. (can −25)',chg:[]};render();return;}
 if(k==='fidye'){const f=fidye();if(S.para<f)return;S.para-=f;return esirBitir(`${fk(f)} akçe fidye ödendi. Atını ve kılıcını geri verdiler.`);}
 if(k==='bekle'){const gun=3+Math.floor(R()*3);for(let i=0;i<gun;i++){try{gunIsle();}catch(e){}}
  try{Object.keys(S.ordu||{}).forEach(t=>{S.ordu[t]=Math.floor(S.ordu[t]*.85);});orduSay();}catch(e){}
  if(S.gun-E.gun>=10||R()<.3)return esirBitir(`${gun} gün daha geçti. Sonunda seni bir köy yolunda serbest bıraktılar; ordunun bir kısmı dağılmış.`);render();}}

/* ---------- 3) YOLDAŞ DEVRİYESİ ---------- */
function dvHTML(){const Y=(S.yoldas||[]);const a=asker();
 return `<div class="es207"><h3>🧭 Devriyeye gönder</h3><p>Bir yoldaşına asker ver; yolları haydutlardan temizlesin. 7–12 gün sonra ganimetle ya da kayıpla döner.</p>
 <div class="es207b">${Y.map((y,i)=>`<button data-bl="dvsec" data-i="${i}" class="${UI.dv207i===i?'on':''}">${esc(y.ad)}<small>seviye ${y.lvl||1}${y.uzm?' · '+y.uzm:''}</small></button>`).join('')||'<p>Yoldaşın yok.</p>'}</div>
 <div class="es207b">${[.2,.35,.5].map(p=>`<button data-bl="dvgit" data-p="${p}" ${UI.dv207i==null||a<20?'disabled':''}>⚔ ${Math.floor(a*p)} asker<small>%${Math.round(p*100)}</small></button>`).join('')}</div>
 <button class="es207k" data-bl="dvkapat">Vazgeç</button></div>`;}
function dvGonder(p){const Y=S.yoldas[UI.dv207i];if(!Y||asker()<20)return;const al=ordudanAl(p);const n=Object.values(al).reduce((a,b)=>a+b,0);
 S.dv207={ad:Y.ad,lvl:Y.lvl||1,al,n,don:S.gun+7+Math.floor(R()*6),c:S.sehir};S.yoldas=S.yoldas.filter(x=>x!==Y);S.dv207.y=Y;UI.dv207=null;UI.dv207i=null;
 try{gunlukYaz(`🧭 ${Y.ad}, ${n} askerle devriyeye çıktı.`);}catch(e){}S.son={metin:`${Y.ad} ${n} askerle yola çıktı. Dönünce haber getirecek.`,chg:[]};render();}
function dvDonus(){const D=S.dv207;if(!D||S.gun<D.don)return;const guc=D.n*(1+D.lvl*.08);const r=R();let kayip,m;
 if(r<.15&&guc<60){kayip=.55;m=`${D.ad} pusuya düştü! Askerlerinin yarısını yitirip döndü.`;}
 else if(r<.45){kayip=.15;const g=Math.round(D.n*6);S.para+=g;m=`${D.ad} iki haydut çetesini dağıttı: ${g} akçe ganimet, birkaç yaralı.`;}
 else{kayip=.06;const g=Math.round(D.n*12+60);S.para+=g;try{itibarEkle(Math.max(3,Math.round(D.n/5)));}catch(e){}m=`${D.ad} yolları temizledi! ${g} akçe ganimet getirdi; namın köylere yayıldı.`;}
 const don=orduyaVer(D.al,kayip);S.yoldas.push(D.y);try{kazan('taktik',3);}catch(e){}S.dv207=null;try{gunlukYaz('🧭 '+m);}catch(e){}
 S.dv207son={metin:m+` (${don} asker döndü)`};}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{dvDonus();if(S.esir207&&S.gun-S.esir207.gun>15){S.esir207=null;gunlukYaz('⛓ Seni sonunda serbest bıraktılar.');}}catch(e){}return r;});

/* ---------- arayüz ---------- */
if(typeof document==='undefined'||!document.body)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=document.createElement('style');css.textContent=`
#bl207{position:fixed;inset:0;z-index:9750;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
.es207{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8)}
.es207 h3{margin:0 0 6px;text-align:center;font-size:22px}.es207 p{font-size:15px;line-height:1.4;margin:6px 0 10px;text-align:center;opacity:.9}
.es207b{display:flex;flex-direction:column;gap:7px;margin:6px 0}
.es207b button,.es207k{display:flex;flex-direction:column;align-items:center;min-height:50px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px;padding:6px}
.es207b button.on{background:rgba(201,162,39,.2);border-color:var(--accent,#c9a227)}
.es207b small{font-weight:400;font-size:13px;opacity:.8}.es207b button[disabled]{opacity:.45}.es207k{width:100%;margin-top:6px;min-height:40px}
.bl207b{margin-top:6px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('bl207');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='bl207';document.body.appendChild(o);}o.innerHTML=h;}
/* ordu kartına "saldır" (yalnız savaştaysan) */
function savasta(k){try{const D=diplo(k);return D&&D.d==='savas';}catch(e){return false;}}window.savasta=savasta;
function orduSaldir(id){const D=S.npc169;const p=D&&D.or.find(x=>x.id===id);if(!p)return;if(asker()<20){S.son={metin:'Bir orduya saldırmak için en az 20 askerin olmalı.',chg:[]};render();return;}
 savasBaslat({ad:(p.lord?p.lord+' · ':'')+(KUL_AD[p.kul]||'Düşman')+' ordusu',sayi:p.sayi});if(S.savas)S.savas.bl207o={or:id,lord:p.lord,kul:p.kul};render();}
window.__bl207o=orduSaldir;
/* kervan kartına "soy" düğmesi */
try{new MutationObserver(()=>{const k=document.getElementById('np169k');if(!k||k.querySelector('[data-bl="soy"]'))return;const sel=k.querySelector('[data-np2="selam"]');if(sel&&!k.querySelector('[data-bl="saldir"]')){const D=S.npc169;const p=D&&D.or.find(x=>x.id===sel.dataset.id);if(p&&savasta(p.kul)){const b=document.createElement('button');b.dataset.bl='saldir';b.dataset.id=p.id;b.className='bl207b';b.textContent=asker()<20?'⚔ Saldır (en az 20 asker)':'⚔ Düşman ordusuna saldır';if(asker()<20)b.disabled=true;sel.after(b);}}
 const kb=k.querySelector('[data-np2="kervan"]');if(!kb)return;
 const b=document.createElement('button');b.dataset.bl='soy';b.dataset.id=kb.dataset.id;b.className='bl207b';b.textContent=asker()<10?'🗡 Kervanı soy (en az 10 asker)':'🗡 Kervanı soy · suç sayılır';if(asker()<10)b.disabled=true;kb.after(b);}).observe(document.body,{childList:true});}catch(e){}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-bl]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();const k=b.dataset.bl;
 if(k==='saldir'){const n=document.getElementById('np169k');if(n)n.remove();orduSaldir(b.dataset.id);return;}
 if(k==='soy'){const n=document.getElementById('np169k');if(n)n.remove();kervanSoy(b.dataset.id);return;}
 if(['kac','fidye','bekle'].includes(k)){esirTik(k);return;}
 if(k==='dvac'){UI.dv207=1;UI.dv207i=null;render();return;}
 if(k==='dvsec'){UI.dv207i=+b.dataset.i;render();return;}
 if(k==='dvgit'){dvGonder(+b.dataset.p);return;}
 if(k==='dvkapat'){UI.dv207=null;render();return;}},true);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&S.esir207&&!S.savas&&!S.son)ov(esirHTML());
 else if(S&&S.ekran==='oyun'&&UI.dv207&&!S.son)ov(dvHTML());else ov(null);
 if(S&&S.dv207son&&!S.son&&!S.esir207){S.son={metin:S.dv207son.metin,chg:[]};S.dv207son=null;setTimeout(()=>render(),0);}
 /* ordu sekmesinde devriye düğmesi */
 if(UI.sekme==='ordu'&&!S.panel){const app=document.getElementById('app');if(app&&!app.querySelector('[data-bl="dvac"]')){const w=app.querySelector('.win .sec')||app.querySelector('.win');
  if(w){const d=document.createElement('button');d.className='chip';d.dataset.bl='dvac';if(S.dv207){d.disabled=true;d.innerHTML=`🧭 ${esc(S.dv207.ad)} devriyede<small>${Math.max(0,S.dv207.don-S.gun)} gün sonra döner · ${S.dv207.n} asker</small>`;}
   else{d.innerHTML=`🧭 Yoldaşı devriyeye gönder<small>${(S.yoldas||[]).length?'haydut avı · ganimet ve nam':'önce bir yoldaş edin'}</small>`;if(!(S.yoldas||[]).length||asker()<20)d.disabled=true;}w.appendChild(d);}}}
}catch(e){if(window.console)console.error('bl207 ui',e);}return x;};
window.__bl207={kervanSoy,esirTik,dvGonder,dvDonus,fidye};
})();

/* ================= ADIM 208: BANNERLORD'DAN KALANLAR =================
   1) Barış teklifi ve pazarlık: savaştaki krallık, savaşın gidişatına göre barış önerir (haraç öder ya da ister, şehir bırakır).
      Hızlı büyüyen oyuncuya komşular daha kolay savaş açar.
   2) Köy baskını: haritadaki köyü yağmala → mal, akçe; köylü, lord ve halk tepkisi; köy 60 gün üretmez, asker vermez.
   3) Yoldaş istekleri: yoldaşlar zamanla ücret artışı, ayrılmak, evlenmek ya da tımar ister.
   4) Turnuvalarda başka şehirlerden gelen namlı rakipler; şampiyonluk unvanları.
   5) Zindan: savaşta yakalanan lordlar ve esirler; fidye pazarlığı, serbest bırakma, ateşkes karşılığı değişim; esirler kaçabilir. */
(function(){
if(typeof window==='undefined'||window.__bl208)return;window.__bl208=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__b8Tmp=fab(f);try{(0,eval)(ad+'=window.__b8Tmp');}catch(e){}}
const R=()=>Math.random(),fk=n=>{try{return fmt(n);}catch(e){return String(n);}},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ad=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const mulk=()=>{try{return mulkler();}catch(e){return [];}};
const kartlar=()=>{S.kart208=S.kart208||[];return S.kart208;};
function kartEkle(k){if(kartlar().some(x=>x.tip===k.tip&&x.k===k.k&&x.y===k.y))return;kartlar().push(k);}

/* ---------- 1) BARIŞ TEKLİFİ + GENİŞLEME KORKUSU ---------- */
function haftalik(){const L=mulk();if(!L.length)return;let K=[];try{K=krlKrallar();}catch(e){return;}
 K.forEach(k=>{const D=diplo(k);
  /* hızlı genişleme: çok şehir + yüksek nam komşuları ürkütür */
  if(D.d==='baris'&&!D.vasal&&!D.ittifak&&!D.akraba){let yak=99;try{yak=krlMesafe(k);}catch(e){}
   const korku=(L.length>=4?.03:0)+(L.length>=8?.04:0)+((S.itibar||0)>=3000?.02:0);if(yak<=8&&D.il<10&&R()<korku){D.d='savas';D.bas=S.gun;D.skor=0;D.il=Math.max(-100,D.il-20);
    try{krlHaber(`⚔ ${ad(k)} hızla büyümenden korktu ve sana savaş açtı!`);}catch(e){}kartEkle({tip:'ilan',k});}}
  /* barış teklifi */
  if(D.d==='savas'&&S.gun-(D.bas||0)>=30&&S.gun-(D.teklif208||-99)>=45&&R()<.35){D.teklif208=S.gun;const sk=D.skor||0;
   const tip=sk>=70?'sehir':sk>=30?'haracAl':sk<=-20?'haracVer':'esit';kartEkle({tip:'baris',k,y:tip,gun:S.gun});}});}
function barisHTML(c){const k=c.k,D=diplo(k),A=ad(k),L=mulk();const har=Math.max(40,Math.round(L.length*35));
 if(c.tip==='ilan')return {b:`⚔ ${esc(A)} savaş açtı`,m:`Elçi kapıya bir mızrak saplayıp gitti. ${esc(A)} senin hızla büyümenden korkuyor. Sınır şehirlerini koru.`,s:[['Anlaşıldı','tamam']]};
 const T={sehir:`Savaşı kaybettiklerini biliyorlar. Barış karşılığında bir şehirlerini bırakmayı, üstüne haftalık ${har} akçe haraç ödemeyi teklif ediyorlar.`,
  haracAl:`Savaş onlar için kötü gidiyor. Barış için haftalık ${har} akçe haraç ödemeyi öneriyorlar.`,
  esit:'İki taraf da yoruldu. Hiçbir şey ödemeden barış öneriyorlar.',
  haracVer:`Savaş senin için kötü gidiyor. Barış için senden haftalık ${har} akçe haraç istiyorlar.`}[c.y];
 const s=[['🕊 Kabul et','kabul']];if(c.y!=='haracVer')s.push(['🗣 Daha fazlasını iste','fazla']);else s.push(['🗣 Haracı indirmeye çalış','indir']);s.push(['⚔ Reddet, savaş sürsün','ret']);
 return {b:`🕊 ${esc(A)} elçisi: barış`,m:T,s};}
function barisSec(c,k){const D=diplo(c.k),A=ad(c.k),L=mulk();let har=Math.max(40,Math.round(L.length*35));
 if(k==='ret'){D.il=Math.max(-100,D.il-5);return `${A} elçisini geri gönderdin. Savaş sürüyor.`;}
 if(k==='fazla'){if((S.beceri.hitabet||0)/900+.3>R()){har=Math.round(har*1.6);try{kazan('hitabet',6);}catch(e){}}else{D.il=Math.max(-100,D.il-8);return `Elçi bu küstahlığa kızdı ve döndü. Savaş sürüyor.`;}}
 if(k==='indir'){if((S.beceri.hitabet||0)/900+.25>R()){har=Math.round(har*.5);try{kazan('hitabet',6);}catch(e){}}}
 D.d='ateskes';D.ateskeBit=S.gun+120;D.bas=S.gun;D.il=cl(D.il+15,-100,100);
 let ek='';
 if(c.y==='sehir'){D.haraci=har;D.haraciBit=S.gun+240;let cs=[];try{cs=Object.keys(CITIES).filter(x=>sahipOf(x)===c.k).sort((a,b)=>(CITY_EK[a].b||1)-(CITY_EK[b].b||1));}catch(e){}
  if(cs.length>1){const x=cs[0];try{fethet(x);D.d='ateskes';ek=` ${CITIES[x].ad} artık senin.`;}catch(e){}}}
 else if(c.y==='haracAl'){D.haraci=har;D.haraciBit=S.gun+180;}
 else if(c.y==='haracVer'){D.haraci=-har;D.haraciBit=S.gun+180;}
 try{krlHaber(`🕊 ${A} ile barış imzalandı.`);}catch(e){}
 return `${A} ile barış imzalandı.${D.haraci>0?` Haftada ${D.haraci} akçe haraç alacaksın.`:D.haraci<0?` Haftada ${-D.haraci} akçe haraç ödeyeceksin.`:''}${ek}`;}

/* ---------- 2) KÖY BASKINI ---------- */
const YG=()=>{S.yg208=S.yg208||{};return S.yg208;};
const yanik=id=>YG()[id]!=null&&S.gun<YG()[id];
bagla('koyHTML',f=>function(){let h=f.apply(this,arguments);try{const Y=YER[S.yerOlay.id];if(sahipOf(Y.c)==='oyuncu')return h;
 if(yanik(Y.id)){h=h.replace('<div class="sec">',`<p class="note" style="color:#e07a5f">🔥 Bu köy yağmalandı. ${YG()[Y.id]-S.gun} gün daha üretim yok, asker çıkmıyor.</p><div class="sec">`);
  h=h.replace(/data-k="(topla[^"]*|tp\|[^"]*|mal|elit[^"]*)"/g,'data-k="$1" disabled');return h;}
 const a=Math.floor((S.asker&&S.asker.sayi)||0);h=h.replace('<button class="chip exit"',`<button class="chip" data-a="yerSec" data-k="yagma" ${a<15?'disabled':''}>🔥 Köyü yağmala<small>${a<15?'en az 15 asker':'mal ve akçe · lord, halk ve köylüler unutmaz'}</small></button><button class="chip exit"`);}catch(e){}return h;});
bagla('koySec',f=>function(k){if(k!=='yagma')return f.apply(this,arguments);const O=S.yerOlay,Y=YER[O.id],c=Y.c;if(yanik(Y.id))return null;
 const a=Math.floor((S.asker&&S.asker.sayi)||0);if(a<15)return null;const g=Y.g,n=10+Math.floor(a/6),p=40+Math.floor(a*2);
 S.stok[g]=(S.stok[g]||0)+n;S.para+=p;YG()[Y.id]=S.gun+60;
 S.lordIliski=S.lordIliski||{};S.lordIliski[c]=Math.max(-100,(S.lordIliski[c]||0)-20);
 try{const k2=sahipOf(c);if(k2&&k2!=='oyuncu'){const D=diplo(k2);D.il=Math.max(-100,D.il-15);}}catch(e){}
 try{halkGonulEkle&&halkGonulEkle(c,-6);}catch(e){}try{S.pazar[c][g]=Math.round((S.pazar[c][g]||0)*.4);}catch(e){}
 try{const H=koyHavuz(Y);H.n=0;H.e=0;}catch(e){}try{S.asker.moral=Math.min(100,S.asker.moral+4);}catch(e){}
 S.yerOlay=null;if(S.aktif){if(window.__sd218&&typeof document!=='undefined'&&document.body)window.__sd218.dur(`⛺ ${Y.ad} yakınında ordugâh kurdun.`);else S.aktif.durdu=false;}try{gunlukYaz(`🔥 ${Y.ad} köyünü yağmaladın.`);}catch(e){}
 return `Köy alevler içinde kaldı. ${n} ${MALLAR[g]?MALLAR[g].ad.toLowerCase():'mal'} ve ${p} akçe topladın. ${CITIES[c].ad} lordu ve halkı bunu unutmayacak; ${CITIES[c].ad} pazarında ${MALLAR[g]?MALLAR[g].ad.toLowerCase():'mal'} kıtlığı başladı.`;});

/* ---------- 3) YOLDAŞ İSTEKLERİ ---------- */
function yoldasAy(){const Y=S.yoldas||[];if(!Y.length||R()>.35)return;const y=Y[Math.floor(R()*Y.length)];y.sad=y.sad==null?60:y.sad;
 const L=mulk();const tipler=['ucret','ucret','ayril','evlen'];if(L.length)tipler.push('timar');if(y.sad<35)tipler.push('ayril','ayril');
 kartEkle({tip:'yoldas',y:y.ad,k:tipler[Math.floor(R()*tipler.length)],gun:S.gun});}
function yoldasHTML(c){const y=(S.yoldas||[]).find(x=>x.ad===c.y);if(!y)return null;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const T={ucret:[`${esc(y.ad)} çadırına geldi:`,`“Yıllardır yanındayım. Ücretimi artırmanın vakti geldi.”`,[[`💰 Artır (günde +${Math.max(1,Math.round((y.ucret||1)*.3))})`,'evet'],['🗣 İkna et, bekle','ikna'],['❌ Reddet','hayir']]],
  ayril:[`${esc(y.ad)} heybesini toplamış:`,`“Bu yol bana göre değil. Ayrılmak istiyorum.”`,[['🗣 Kalması için konuş','ikna'],[`💰 ${u*3} akçe ver, kalsın`,'para'],['👋 Bırak gitsin','hayir']]],
  evlen:[`${esc(y.ad)} utana sıkıla yanına geldi:`,`“Bir köyde gönlümü birine kaptırdım. Düğün için izin ve biraz yardım…”`,[[`💍 ${u*4} akçe düğün hediyesi`,'evet'],['🙂 İzin ver, hediye yok','izin'],['❌ İzin verme','hayir']]],
  timar:[`${esc(y.ad)} sana bir dilekçe uzattı:`,`“Sana sadık kaldım. Bir köyün tımarını bana verir misin?”`,[[`🌾 Tımar ver (ayda ${u*2} akçe gelirden vazgeç)`,'evet'],['🗣 “Zamanı gelince”','ikna'],['❌ Reddet','hayir']]]}[c.k];
 return {b:'🛡 Yoldaşın bir şey istiyor',m:T[0]+' '+T[1],s:T[2]};}
function yoldasSec(c,k){const i=(S.yoldas||[]).findIndex(x=>x.ad===c.y);if(i<0)return null;const y=S.yoldas[i];y.sad=y.sad==null?60:y.sad;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const ikna=()=>(S.beceri.hitabet||0)/800+y.sad/200>R();const git=()=>{S.yoldas.splice(i,1);try{gunlukYaz(`👋 ${y.ad} yanından ayrıldı.`);}catch(e){}return `${y.ad} yanından ayrıldı.`;};
 if(c.k==='ucret'){if(k==='evet'){y.ucret=(y.ucret||1)*1.3;y.sad=cl(y.sad+15,0,100);return `${y.ad} memnun; sana daha sadık.`;}if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+3,0,100);return `${y.ad} şimdilik bekleyecek.`;}y.sad-=15;return `${y.ad} kırıldı.`;}y.sad-=25;if(y.sad<20)return git();return `${y.ad} sustu ama gözlerinde bir kırgınlık var.`;}
 if(c.k==='ayril'){if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+20,0,100);return `${y.ad} kalmaya karar verdi.`;}return git();}if(k==='para'){if(S.para<u*3)return null;S.para-=u*3;y.sad=cl(y.sad+25,0,100);return `${y.ad} keseyi aldı, kalıyor.`;}return git();}
 if(c.k==='evlen'){if(k==='evet'){if(S.para<u*4)return null;S.para-=u*4;y.sad=cl(y.sad+30,0,100);y.evli=true;return `${y.ad} evlendi; düğünde senin adına kadeh kaldırdılar.`;}if(k==='izin'){y.sad=cl(y.sad+8,0,100);y.evli=true;return `${y.ad} evlendi.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} yüzünü çevirdi.`;}
 if(c.k==='timar'){if(k==='evet'){y.timar=true;y.sad=100;S.tm208=(S.tm208||0)+u*2;return `${y.ad} artık bir tımar sahibi. Ömür boyu sana bağlı.`;}if(k==='ikna'){if(ikna())return `${y.ad} sabredecek.`;y.sad-=15;return `${y.ad} hayal kırıklığına uğradı.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} kırıldı.`;}}

/* ---------- 4) TURNUVA: NAMLI RAKİPLER + UNVAN ---------- */
const NR=()=>{if(!S.nr208){const L=[];Object.keys(CITIES).forEach(c=>{try{if((CITY_EK[c].b||1)>=3){const n=kulIsim(c).a;L.push({ad:(n[n.length-1]||'Yiğit')+' · '+CITIES[c].ad,c,nam:40+Math.floor(R()*60),gal:0});}}catch(e){}});S.nr208=L.slice(0,14);}return S.nr208;};
const UNVAN=[[1,'Turnuva Şampiyonu'],[3,'Üç Arenanın Galibi'],[5,'Meydanların Aslanı'],[8,'Arenaların Efsanesi']];
function unvan(){const n=(S.kupalar||[]).length;let u=null;UNVAN.forEach(([k,a])=>{if(n>=k)u=a;});return u;}
window.__unvan208=unvan;
bagla('turnuvaGir',f=>function(){const r=f.apply(this,arguments);try{const T=S.turnuva;if(T&&T.tur===0){const L=NR().filter(x=>x.c!==T.c).sort((a,b)=>b.nam-a.nam);
  const yarı=L[Math.floor(R()*Math.min(6,L.length))],sam=L[0];T.nr=[null,yarı,sam];if(yarı)T.rakip[1]=yarı.ad;if(sam)T.rakip[2]=sam.ad+' (namlı şampiyon)';}}catch(e){}return r;});
bagla('turnuvaTur',f=>function(){const r=f.apply(this,arguments);try{const T=S.turnuva,d=S.duello;if(T&&d&&T.nr&&T.nr[T.tur]){d.hasar=Math.round(d.hasar*(1+T.nr[T.tur].nam/400));}}catch(e){}return r;});
bagla('turnuvaSonuc',f=>function(z){const T=S.turnuva;const once=unvan();let m=f.apply(this,arguments);try{if(T&&T.nr){const x=T.nr[T.tur]||T.nr[2];
  if(z&&x){x.nam=Math.max(10,x.nam-15);}else if(!z&&x){x.nam+=5;x.gal++;}
  const u=unvan();if(z&&T.bitti&&u&&u!==once){m+=` Yeni unvanın: “${u}”!`;try{itibarEkle(60);akisEkle(`${S.ad} artık “${u}” diye anılıyor.`);}catch(e){}}}}catch(e){}return m;});

/* ---------- 5) ZİNDAN ---------- */
const ZN=()=>{S.zn208=S.zn208||{lord:[],asker:0};return S.zn208;};
bagla('savasBitir',f=>function(s){const sv=S.savas;const r=f.apply(this,arguments);try{
 if(s==='zafer'&&sv&&sv.bl207o&&R()<.55){const or=sv.bl207o;const k=(sv.dusman&&sv.dusman.ad||'').split(' · ').pop();ZN().lord.push({ad:or.lord||'Bir bey',k:or.kul||null,gun:S.gun});
  sv.kayit.push(`⛓ ${or.lord||'Düşman beyi'} esir düştü! Zindana atıldı.`);}}catch(e){}return r;});
bagla('esirSec',f=>function(k){if(k==='zindan'){const n=S.esirSecim.esir;ZN().asker+=n;S.esirSecim=null;return `${n} esir zindana atıldı. Fidye ya da değiş tokuş için tutuluyor.`;}return f.apply(this,arguments);});
bagla('esirHTML',f=>function(){let h=f.apply(this,arguments);try{h=h.replace('<button class="chip" data-a="esir" data-k="isci">','<button class="chip" data-a="esir" data-k="zindan">⛓ Zindana at<small>sonra fidye ya da değiş tokuş; kaçabilirler</small></button><button class="chip" data-a="esir" data-k="isci">');}catch(e){}return h;});
function zindanHafta(){const Z=ZN();if(Z.asker>0){const k=Math.floor(Z.asker*(.05+R()*.08));if(k>0){Z.asker-=k;try{gunlukYaz(`⛓ Zindandan ${k} esir kaçtı.`);}catch(e){}}}
 Z.lord=Z.lord.filter(l=>{if(R()<.04){try{gunlukYaz(`⛓ ${l.ad} zindandan kaçtı!`);}catch(e){}return false;}return true;});
 if(Z.lord.length&&R()<.25){const l=Z.lord[0];kartEkle({tip:'fidye',y:l.ad,k:l.k||'x',gun:S.gun});}}
function fidyeTutar(l){return 400+Math.round((S.itibar||0)*.08);}
function fidyeHTML(c){const Z=ZN();const l=Z.lord.find(x=>x.ad===c.y);if(!l)return null;const t=fidyeTutar(l);const sv=l.k&&(()=>{try{return diplo(l.k).d==='savas';}catch(e){return false;}})();
 const s=[[`💰 Fidyeyi kabul et (${fk(t)})`,'kabul'],['🗣 Daha fazla iste','fazla'],['🕊 Karşılıksız bırak','birak']];if(sv)s.splice(2,0,['🤝 Ateşkes karşılığı bırak','degis']);
 return {b:`⛓ Fidye elçisi: ${esc(l.ad)}`,m:`${esc(l.ad)} için bir elçi geldi. Kapının önünde bir sandık duruyor; ${fk(t)} akçe teklif ediyorlar.`,s};}
function fidyeSec(c,k){const Z=ZN();const i=Z.lord.findIndex(x=>x.ad===c.y);if(i<0)return null;const l=Z.lord[i];let t=fidyeTutar(l);const Dk=l.k?(()=>{try{return diplo(l.k);}catch(e){return null;}})():null;
 if(k==='fazla'){if((S.beceri.hitabet||0)/900+.3>R()){t=Math.round(t*1.7);Z.lord.splice(i,1);S.para+=t;return `Pazarlık tuttu: ${fk(t)} akçe fidye alındı. ${l.ad} serbest.`;}if(Dk)Dk.il=Math.max(-100,Dk.il-5);return `Elçi gücendi ve gitti. ${l.ad} zindanda kalıyor.`;}
 Z.lord.splice(i,1);
 if(k==='kabul'){S.para+=t;if(Dk)Dk.il=cl(Dk.il+3,-100,100);return `${fk(t)} akçe fidye alındı. ${l.ad} serbest.`;}
 if(k==='degis'&&Dk){Dk.d='ateskes';Dk.ateskeBit=S.gun+90;Dk.il=cl(Dk.il+10,-100,100);return `${l.ad} karşılığında 90 günlük ateşkes imzalandı.`;}
 if(Dk)Dk.il=cl(Dk.il+15,-100,100);try{itibarEkle(15);}catch(e){}return `${l.ad} karşılıksız serbest bırakıldı. Cömertliğin konuşuluyor.`;}

/* ---------- zamanlayıcı ---------- */
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S.gun%7===0){haftalik();zindanHafta();}if(S.gun%30===5)yoldasAy();
 if(S.gun%30===0&&S.tm208)S.para=Math.max(0,S.para-S.tm208);}catch(e){if(window.console)console.error('bl208',e);}return r;});

/* ---------- kart penceresi ---------- */
function kartHTML(c){if(c.tip==='baris'||c.tip==='ilan')return barisHTML(c);if(c.tip==='yoldas')return yoldasHTML(c);if(c.tip==='fidye')return fidyeHTML(c);return null;}
function kartSec(c,k){if(c.tip==='ilan')return null;if(c.tip==='baris')return barisSec(c,k);if(c.tip==='yoldas')return yoldasSec(c,k);if(c.tip==='fidye')return fidyeSec(c,k);return null;}
window.__bl208={haftalik,yoldasAy,zindanHafta,kartlar,unvan,NR,ZN};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#bl208{position:fixed;inset:0;z-index:9740;background:rgba(8,5,2,.78);display:flex;align-items:center;justify-content:center;padding:14px}
#bl208 .k{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8)}
#bl208 h3{margin:0 0 6px;text-align:center;font-size:19px}#bl208 p{font-size:15px;line-height:1.45;text-align:center;margin:6px 0 10px}
#bl208 .b{display:flex;flex-direction:column;gap:7px}#bl208 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px}
.un208{display:inline-block;margin:4px 0 8px;padding:3px 10px;border-radius:12px;background:rgba(201,162,39,.18);border:1px solid var(--accent,#c9a227);font-size:13px}`;document.head.appendChild(css);
function ov(h){let o=document.getElementById('bl208');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='bl208';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-b8]');if(!b)return;ev.preventDefault();ev.stopPropagation();const c=kartlar()[0];if(!c)return;
 let m=null;try{m=kartSec(c,b.dataset.b8);}catch(e){}kartlar().shift();if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 if(S&&S.ekran==='oyun'&&kartlar().length&&!mesgul()){let c=kartlar()[0],K=kartHTML(c);while(!K&&kartlar().length>1){kartlar().shift();c=kartlar()[0];K=kartHTML(c);}if(!K){kartlar().shift();ov(null);}
  else ov(`<div class="k"><h3>${K.b}</h3><p>${K.m}</p><div class="b">${K.s.map(([t,k])=>`<button data-b8="${k}">${t}</button>`).join('')}</div></div>`);}else ov(null);
 if(UI.sekme==='karakter'&&!S.panel){const u=unvan();const app=document.getElementById('app');if(u&&app&&!app.querySelector('.un208')){const h3=app.querySelector('.win h3');if(h3){const d=document.createElement('div');d.className='un208';d.textContent='🏆 '+u;h3.after(d);}}}
}catch(e){if(window.console)console.error('bl208 ui',e);}return x;};
})();

/* ================= ADIM 209: İLK 10 DAKİKA =================
   Yeni başlayan oyuncu için tek bir "İlk hedef" kartı: adım adım küçük hedefler; bitince normal görev şeridine döner.
   İlk 10 günde rastgele kartlar (barış/yoldaş/fidye, rastgele olay) yeni oyuncuyu boğmasın diye susar. */
(function(){
if(typeof window==='undefined'||window.__ih209)return;window.__ih209=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__b9Tmp=fab(f);try{(0,eval)(ad+'=window.__b9Tmp');}catch(e){}}
const stok=()=>{try{return Object.values(S.stok||{}).reduce((a,b)=>a+(+b||0),0);}catch(e){return 0;}};
const asker=()=>{try{return Math.floor(S.asker.sayi||0);}catch(e){return 0;}};
const ADIM=[
 {i:'🛒',m:'Pazardan ucuz bir mal al',ip:'Şehirde “Pazar”a gir; yeşil fiyatlı malları seç.',ok:()=>stok()>0},
 {i:'🐎',m:'Malı başka bir şehre götür',ip:'Haritadan yakın bir şehre yola çık.',ok:I=>S.sehir&&S.sehir!==I.c0},
 {i:'💰',m:'Malı kârla sat',ip:'Pazarda “Sat”. Kırmızı fiyat kâr demek.',ok:I=>S.para>I.p0+60},
 {i:'⚔',m:'10 asker topla',ip:'Köylerden ya da meyhaneden adam topla.',ok:()=>asker()>=10},
 {i:'🏆',m:'Bir haydut çetesini yen',ip:'Haritadaki ☠ çetelere saldır.',ok:I=>(S.itibar||0)>=I.n0+20},
];
function I(){if(!S.ih209){S.ih209={a:0,c0:S.sehir,p0:S.para||0,n0:S.itibar||0};
 /* eski kayıt: oyun zaten ilerlemişse hiç başlatma */
 if((S.gun||0)>20||(S.itibar||0)>200)S.ih209.a=ADIM.length;}return S.ih209;}
function ilerle(){const X=I();while(X.a<ADIM.length&&ADIM[X.a].ok(X)){X.a++;if(X.a===2)X.p0=Math.min(X.p0,S.para);X.n0=Math.min(X.n0,S.itibar||0);
 try{toast(X.a<ADIM.length?'🎯 Aferin! Sıradaki hedef: '+ADIM[X.a].m:'🎯 İlk hedefler bitti. Dünya artık senin.');}catch(e){}}
 return X.a<ADIM.length?ADIM[X.a]:null;}
window.__ih209f={ilerle,ADIM,aktif:()=>S&&S.ih209&&S.ih209.a<ADIM.length};
window.__ih209g=function(){try{const A=ilerle();if(!A)return null;const X=I();return {ik:'🎯',b:`İlk hedef · ${X.a+1}/${ADIM.length}`,m:A.i+' '+A.m,ip:A.ip};}catch(e){return null;}};
bagla('hedefSeritHTML',f=>function(){try{const A=ilerle();if(A){const X=I();X.gt=X.gt||{};if(!X.gt[X.a])X.gt[X.a]=Date.now();if(Date.now()-X.gt[X.a]>75000)return f.apply(this,arguments);return `<div class="hedefserit ih209"><b>🎯 İlk hedef ${X.a+1}/${ADIM.length}</b> ${A.i} ${A.m}<small>${A.ip}</small></div>`;}}catch(e){}return f.apply(this,arguments);});
/* ilk günlerde rastgele kartları ertele */
bagla('gunIsle',f=>function(){const yeni=S.ih209&&S.ih209.a<ADIM.length&&(S.gun||0)<10;const k=yeni?S.kart208:null;const r=f.apply(this,arguments);
 try{if(yeni){if(S.kart208&&S.kart208.length&&(!k||S.kart208.length>k.length))S.kart208=k||[];}}catch(e){}return r;});
})();

/* ================= ADIM 210: SIRLAR (uzun soluklu yan hikâyeler) =================
   Ana hedeften koparmadan, birkaç hafta süren ve şehirden şehre iz sürdüren üç sır:
   1) Kara Tur'un Palası: efsane bir akıncının mezarına gömülen palayı bul (oyunun en güçlü silahı).
   2) Hâkimin ölümü: yirmi yıl önceki bir ölümü araştır, ipuçlarını topla, katili kendin bul (her oyunda katil değişir).
   3) Batık kadırganın hazinesi: yarım bir harita, bir liman, rakip korsanlar, dalış.
   Her adım yakın bir şehirde, belli bir mekânda (han, demirci, arka sokak...) bekler; Görevler listesinde yazar.
   Durum: S.sr210 = { <id>: {a:adım, c:şehir, gun:açılış günü, v:{...}, bitti} } */
(function(){
if(typeof window==='undefined'||window.__sr210)return;window.__sr210=1;
const R=()=>Math.random(),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const beceri=k=>{try{return S.beceri[k]||0;}catch(e){return 0;}};
const sans=k=>.35+cl(beceri(k)/1000,0,1)*.5;
const asker=()=>{try{return Math.floor(S.asker.sayi||0);}catch(e){return 0;}};
const nam=n=>{try{itibarEkle(n);}catch(e){S.itibar=(S.itibar||0)+n;}};
const lordIl=(c,n)=>{S.lordIliski=S.lordIliski||{};S.lordIliski[c]=cl((S.lordIliski[c]||0)+n,-100,100);};
const yaz=m=>{try{gunlukYaz(m);}catch(e){}};
const MEK={han:'Han',demirci:'Demirci',arka:'Arka sokak',lord:'Lord',m_ibadet:'İbadethane',kapi:'şehre varınca',banka:'Sarraf',pazar:'Pazar',tuccar:'Tüccar'};
const LIMAN=['istanbul','selanik','izmir','venedik','zara','kandiye','kefe','trabzon','napoli','cenova','marsilya','danzig','riga','konigsberg','azak'];
function mesafe(a,b){try{const A=CITIES[a],B=CITIES[b];const dx=(A.lon-B.lon)*Math.cos((A.lat+B.lat)/2*Math.PI/180),dy=A.lat-B.lat;return Math.sqrt(dx*dx+dy*dy);}catch(e){return 99;}}
function sehirSec(bas,r0,r1,havuz,haric){const L=(havuz||Object.keys(CITIES)).filter(c=>CITIES[c]&&c!==bas&&!(haric||[]).includes(c)).sort((a,b)=>mesafe(bas,a)-mesafe(bas,b));
 if(!L.length)return bas;const i=Math.min(L.length-1,r0+Math.floor(R()*(r1-r0+1)));return L[i];}
const ST=()=>{S.sr210=S.sr210||{};return S.sr210;};

/* ---------- efsane silah: ad ve güç ---------- */
try{const _ad=silahAd;silahAd=function(w){return w&&w.ad?`${w.ad} (kalite ${w.q})`:_ad.apply(this,arguments);};}catch(e){}

/* =================== 1) KARA TUR'UN PALASI =================== */
const PALA={id:'pala',ik:'🗡',ad:"Kara Tur'un Palası",
 basla:()=>S.gun>=12&&S.panel==='han',
 giris:{b:'🗡 Yaşlı akıncının hikâyesi',m:()=>`Ocak başında tek gözlü yaşlı bir akıncı oturuyor. Seni süzdükten sonra fısıldıyor: “Kara Tur Bey'i bilir misin? Hiç yenilmedi. Öldüğünde palasını da yanına gömdüler… Dımışk çeliği, kırk yıl körelmedi.” Koynundan mühürlü, yırtık bir mektup çıkarıyor. “Yarısı bende kaldı. Öbür yarısı nerede, bilmem.”`,
  s:[['📜 Mektubu al, izi sür','evet'],['🙄 Han masalı bunlar','hayir']]},
 adim:[
  {p:'demirci',yer:[1,4],bekle:3,ipucu:'Mühürdeki işareti tanıyacak bir demirci',
   b:'⚒ Mühürdeki işaret',m:()=>`Demirci mektubun mührüne uzun uzun bakıyor. “Bu çekiç işareti dedemin ustasına ait. Kara Tur Bey'in palasını o dövmüş. Kabzasını yapan usta da… bunu bilmek bedava değil, yiğidim.”`,
   s:()=>[[`💰 50 akçe ver`,'para',S.para<50],[`🗣 Dil dök (hitabet)`,'dil']],
   son:(k,v)=>{if(k==='para'){S.para-=50;return {m:'Demirci keseyi alıp yaklaşıyor: “Mektubun öbür yarısı bir yatakçının elinde. Arka sokaklarda bulursun onu.”',ileri:1};}
    if(R()<sans('hitabet')){try{kazan('hitabet',8);}catch(e){}return {m:'Lafı dedesinin ustalığına getiriyorsun; demirci gururlanıp anlatıyor: “Mektubun öbür yarısı bir yatakçının elinde. Arka sokaklarda bulursun onu.”',ileri:1};}
    S.para=Math.max(0,S.para-80);return {m:'Demirci güldü: “Lafla peynir gemisi yürümez.” 80 akçe saydın, sonunda anlattı: mektubun öbür yarısı bir yatakçının elinde, arka sokaklarda.',ileri:1};}},
  {p:'arka',yer:[3,8],bekle:4,ipucu:'Mektubun öbür yarısını tutan yatakçı',
   b:'🕶 Yatakçı',m:()=>`Loş bir köşede sıska bir adam, mektubun öbür yarısını parmaklarının arasında çeviriyor. “Kara Tur'un mezarını arayan çok oldu. Hiçbiri dönmedi.”`,
   s:()=>[[`💰 200 akçeye satın al`,'para',S.para<200],[`🤫 Fark ettirmeden araklat (iz sürme)`,'cal'],[`⚔ Adamlarınla sıkıştır (en az 10 asker)`,'ordu',asker()<10]],
   son:(k)=>{if(k==='para'){S.para-=200;return {m:'Mektup tamamlandı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    if(k==='ordu'){return {m:'Adamların kapıyı tutunca yatakçının dili çözüldü; mektubu masaya bıraktı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    if(R()<sans('izsurme')){try{kazan('izsurme',8);}catch(e){}return {m:'Bir kadeh dökülürken mektup çoktan senin koynundaydı. Satırlar bir türbeden ve “yaşlı imamın bileceği” bir yazıdan bahsediyor.',ileri:1};}
    S.can=Math.max(5,(S.can||50)-15);return {m:'Yakalandın! Yatakçının adamları seni sokağa attı (can −15). Bir dahaki gelişinde başka bir yol dene.',ileri:0};}},
  {p:'m_ibadet',yer:[1,5],bekle:3,ipucu:'Eski yazıyı okuyabilecek yaşlı imam',
   b:'🕌 Yaşlı imam',m:()=>`Ak sakallı imam mektubu gün ışığına tutuyor. “Bu eski bir yazı… Kara Tur Bey'in türbesi ${CA(ST().pala.v.son)} kapısının dışında, servilerin arasında. Ama dikkat et evlat, mezar soyguncuları da bu türbeyi arıyor.”`,
   pre:st=>{st.v.son=sehirSec(S.sehir,2,7);},
   s:()=>[[`🤲 Sadaka bırak (30 akçe, nam +)`,'sadaka',S.para<30],['🙏 Teşekkür et, yola çık','tamam']],
   son:(k)=>{if(k==='sadaka'){S.para-=30;nam(20);}return {m:`Türbe ${CA(ST().pala.v.son)} kapısının dışında. Gece gitmek en iyisi.`,ileri:1,hedef:ST().pala.v.son};}},
  {p:'kapi',sabit:1,bekle:2,ipucu:'Servilerin arasındaki türbe',
   b:'⚱ Kara Tur Bey türbesi',m:()=>`Gece. Servilerin arasındaki türbenin kapısı aralık… İçeride fener ışığı ve kürek sesleri var: mezar soyguncuları senden önce gelmiş! Üç kişiler; biri palanın kınını çoktan çıkarmış.`,
   s:()=>[['⚔ Üstlerine yürü (dövüş)','dovus'],[`🛡 Adamlarınla kuşat (en az 10 asker)`,'ordu',asker()<10],['🗣 “Bu türbe lanetli!” diye korkut (hitabet)','korkut']],
   son:(k)=>{let ok=false,m='';
    if(k==='ordu'){ok=true;m='Adamların türbeyi sarınca soyguncular kürekleri bırakıp karanlığa kaçtı.';}
    else if(k==='dovus'){ok=R()<sans('dovus')+.1;try{kazan('dovus',10);}catch(e){}m=ok?'Fenerin ışığında kılıçlar çaştı; üçü de toprağa serildi.':'';}
    else{ok=R()<sans('hitabet');m=ok?'Sesin türbenin kubbesinde yankılandı; soyguncular ne olduğunu anlamadan kaçtı.':'';}
    if(!ok){S.can=Math.max(5,(S.can||50)-20);return {m:'Soyguncular seni yaraladı ve kaçtılar, ama palayı bulamadılar; hâlâ içeride bir yerde (can −20). Yaraların iyileşince tekrar gel.',ileri:0};}
    const w={t:'pala',q:115,m:'dimisk',ad:"Kara Tur'un Palası"};S.kiliclar=S.kiliclar||[];S.kiliclar.push(w);nam(250);
    try{akisEkle(`${S.ad||'Bir yiğit'}, Kara Tur Bey'in kayıp palasını buldu.`);}catch(e){}
    return {m:`${m} Taş sandukanın altından kırk yıldır körelmeyen Dımışk çeliğini çıkarıyorsun: 🗡 Kara Tur'un Palası (kalite 115) artık senin. Çantana koydun; envanterden kuşanabilirsin. Nam +250.`,ileri:1};}}
 ]};

/* =================== 2) HÂKİMİN ÖLÜMÜ =================== */
const SUC={katip:'kâtip Yusuf',tuccar:'kayınbirader tüccar Hasan',seyis:'seyis Ali'};
const OLUM={id:'olum',ik:'🔎',ad:'Hâkimin ölümü',
 basla:()=>S.gun>=40&&S.panel==='han',
 kur:st=>{st.v.suc=['katip','tuccar','seyis'][Math.floor(R()*3)];st.v.ev=S.sehir;},
 giris:{b:'🔎 Siyahlar içinde bir kadın',m:()=>`Siyahlar giymiş bir kadın masana oturuyor. “Babam, bu şehrin eski hâkimiydi. Yirmi yıl önce attan düşüp öldü dediler. İnanmadım. Babam çocukluğundan beri at üstündeydi.” Gözleri dolu. “Sen yabancısın, kimseye borcun yok. Gerçeği bul… karşılığını veririm.”`,
  s:[['🔎 Araştırmayı üstlen','evet'],['😔 Geçmişi deşmek bana düşmez','hayir']]},
 adim:[
  {p:'lord',sabit:1,ev:1,bekle:2,ipucu:'Lordun divanındaki eski kayıtlar',
   b:'📜 Divan kayıtları',m:()=>`Divan kâtibi tozlu bir defteri açıyor. Ölüm kaydı kısa: “Atından düştü.” Ama bir alt satırda başka bir not var: atın ertesi sabah ahırda sapasağlam bulunduğu… ve seyis Ali'nin aynı hafta şehirden ayrıldığı.`,
   s:()=>[['📝 Not al','tamam']],
   pre:st=>{st.v.b=sehirSec(st.v.ev,1,4);},
   son:()=>({m:`Seyis Ali'nin izini sürmen gerek. Duyduğuna göre ${ekTR(CA(ST().olum.v.b),'de')} bir handa çalışıyor.`,ileri:1,hedef:ST().olum.v.b})},
  {p:'han',sabit:1,bekle:3,ipucu:'Eski seyis Ali',
   b:'🐎 Eski seyis',m:()=>{const v=ST().olum.v;return v.suc==='seyis'
    ?`Yaşlı seyis seni görünce yüzü kül gibi oluyor. “O gece Efendi'yi hiç görmedim!” diyor… ama az sonra atı kendi eliyle eyerlediğini anlatıyor. Söyledikleri birbirini tutmuyor. Sofrada kâtip Yusuf'la tüccar Hasan'ın olduğunu da ekliyor.`
    :`Yaşlı seyis içini çekiyor. “Efendi attan düşmedi. Akşam sofradan kalkınca fenalaştı, onu yatağına ben taşıdım. Sofrada kâtip Yusuf'la kayınbiraderi tüccar Hasan vardı. Sabah ‘atı sen ürküttün’ diye beni suçlayacaklardı… kaçtım.”`;},
   s:()=>[['📝 Not al','tamam'],['💰 Ağzı sıkı dursun diye 20 akçe ver','para',S.para<20]],
   pre:st=>{st.v.c3=sehirSec(st.v.ev,1,5,null,[st.v.b]);},
   son:k=>{if(k==='para')S.para-=20;return {m:`Para izi her şeyi söyler. ${CA(ST().olum.v.c3)} sarrafının eski defterlerine bakmalısın.`,ileri:1,hedef:ST().olum.v.c3};}},
  {p:'banka',sabit:1,bekle:3,ipucu:'Sarrafın eski defterleri',
   b:'💰 Sarrafın defterleri',m:()=>{const v=ST().olum.v;const T={
    tuccar:'Tüccar Hasan ölümden bir ay önce hâkime yüklü bir borç senedi imzalamış. Ölümden sonra o senet hiç tahsil edilmemiş; senet kayıp.',
    katip:'Kâtip Yusuf adına, ölümden üç gün sonra, kimden geldiği yazılmayan büyük bir para yatırılmış. Bir kâtibin yıllık maaşının on katı.',
    seyis:'Seyis Ali ölümden bir hafta sonra başka bir şehirde dört at satın almış. Bir seyisin böyle parası olmaz.'};
    return `Sarraf, akçe karşılığında eski defterleri açıyor. ${T[v.suc]} Ötekilerin hesaplarında olağan dışı bir şey yok.`;},
   s:()=>[[`💰 Defterler için 60 akçe öde`,'para',S.para<60],['🗣 Sarrafı ikna et (ticaret)','dil']],
   son:(k)=>{if(k==='para')S.para-=60;else if(R()>sans('ticaret')){S.para=Math.max(0,S.para-100);}else{try{kazan('ticaret',6);}catch(e){}}
    return {m:`Bir iz daha kaldı: hâkimi öldüren zehir. ${ekTR(CA(ST().olum.v.ev),'in')} arka sokaklarındaki yaşlı aktar o zehri kime sattığını hatırlayabilir.`,ileri:1,hedef:ST().olum.v.ev};}},
  {p:'arka',sabit:1,ev:1,bekle:2,ipucu:'Zehri satan yaşlı aktar',
   b:'🌿 Yaşlı aktar',m:()=>{const v=ST().olum.v;const T={
    katip:'parmakları mürekkep lekeliydi, kaftanının yeninde kalem yarığı vardı',
    tuccar:'sırtında ipek kaftan, parmaklarında yüzükler vardı; Halep sabunu kokuyordu',
    seyis:'üstü at kokuyordu, çizmeleri nal tozundan griydi'};
    return `Aktar kapıyı kapatıp sesini alçaltıyor. “Yirmi yıl oldu ama unutmadım. O zehri bir gece biri aldı. Yüzünü örtmüştü… ama ${T[v.suc]}.”`;},
   s:()=>[['📝 Not al','tamam']],
   son:()=>({m:`Artık her şey elinde. ${CA(ST().olum.v.ev)} lordunun huzuruna çık ve suçluyu söyle.`,ileri:1})},
  {p:'lord',sabit:1,ev:1,bekle:1,ipucu:'Lordun huzurunda suçluyu söyle',
   b:'⚖ Huzurda',m:()=>`Lordun huzurunda hâkimin kızı da var. Bütün gözler sende. Kayıtlar, seyisin anlattıkları, sarrafın defteri, aktarın sözleri… Hâkimi kim öldürdü?`,
   s:()=>[['✒ Kâtip Yusuf','katip'],['💍 Tüccar Hasan','tuccar'],['🐎 Seyis Ali','seyis']],
   son:(k)=>{const v=ST().olum.v,c=v.ev;
    if(k===v.suc){nam(300);lordIl(c,20);S.para+=500;try{akisEkle(`${ekTR(CA(c),'de')} yirmi yıllık bir cinayet çözüldü.`);}catch(e){}
     return {m:`${SUC[k]} önce inkâr etti, sonra dizlerinin üstüne çöktü. Yirmi yıllık sır çözüldü. Hâkimin kızı ağlayarak elini öptü ve babasının 500 akçelik kesesini sana verdi. ${CA(c)} lordu sana minnettar (ilişki +20, nam +300).`,ileri:1};}
    nam(-40);lordIl(c,-10);return {m:`${SUC[k]} suçsuzluğunu kanıtladı. Asıl suçlu ${SUC[v.suc]} idi; telaşından kendini ele verdi, ama hâkimin gözünde küçük düştün (lord ilişkisi −10). Hâkimin kızı yine de teşekkür etti: “En azından gerçeği öğrendim.”`,ileri:1};}}
 ]};

/* =================== 3) BATIK KADIRGANIN HAZİNESİ =================== */
const HAZ={id:'hazine',ik:'🗺',ad:'Batık kadırganın hazinesi',
 basla:()=>S.gun>=90&&S.panel==='pazar'&&LIMAN.includes(S.sehir),
 kur:st=>{st.v.c1=sehirSec(S.sehir,0,3,LIMAN);},
 giris:{b:'🗺 Sarhoş bir gemici',m:()=>`İskele tarafından gelen sarhoş bir gemici koluna yapışıyor. “Ağam… otuz yıl önce bir kadırga battı, ambarı altın doluydu! Harita bende.” Koynundan tuzlu suyla lekelenmiş, yarım bir harita çıkarıyor. “Yüz akçe ver, senin olsun.”`,
  s:()=>[[`💰 100 akçeye haritayı al`,'evet',S.para<100],['🍶 Sarhoş zırvası','hayir']],para:100},
 adim:[
  {p:'han',sabit:1,bekle:3,ipucu:'Kıyıyı tanıyacak yaşlı bir reis',
   pre:st=>{},
   b:'⚓ Yaşlı reis',m:()=>`Yaşlı bir reis haritayı görünce gözlerini kısıyor. “Bu kıyıyı bilirim. Burada battıysa yerini ancak ben bulurum. Hazinenin dörtte biri benim olursa, dalışta yanında olurum.”`,
   s:()=>[['🤝 Anlaş: dörtte bir onun','ortak'],['🙅 Hepsi benim','yalniz']],
   son:(k)=>{const st=ST().hazine;st.v.ortak=k==='ortak';st.v.c2=sehirSec(S.sehir,1,5,LIMAN,[st.v.c1]);
    return {m:`${k==='ortak'?'Reis elini sıkıyor. ':''}Bir söylenti var: aynı haritanın öbür yarısı ${CA(st.v.c2)} arka sokaklarında, bir korsanın elinde.`,ileri:1,hedef:st.v.c2};}},
  {p:'arka',sabit:1,bekle:3,ipucu:'Haritanın öbür yarısı: bir korsan',
   b:'🏴‍☠️ Korsan',m:()=>`Kulağı kesik bir korsan, haritanın öbür yarısını bıçağının ucunda tutuyor. “Sen de mi o kadırgayı arıyorsun? Ya parayı sayarsın, ya da bıçağımla tanışırsın.”`,
   s:()=>[[`💰 150 akçe öde`,'para',S.para<150],['⚔ Bıçağıyla tanış (dövüş)','dovus'],['🎲 Zarla oyna: kazanan alır','zar']],
   son:(k)=>{const st=ST().hazine;let ok=true,m='';
    if(k==='para'){S.para-=150;m='Korsan parayı dişleyip haritayı fırlattı.';}
    else if(k==='dovus'){ok=R()<sans('dovus')+.1;try{kazan('dovus',8);}catch(e){}m=ok?'Kısa bir boğuşma… korsan yerde, harita sende.':'';}
    else{ok=R()<.5;m=ok?'Zarlar altı-altı geldi! Korsan küfrederek haritayı bıraktı.':'';}
    if(!ok){S.can=Math.max(5,(S.can||50)-10);S.para=Math.max(0,S.para-50);return {m:'Kaybettin; korsan keseni de hafifletti (can −10, −50 akçe). Haritayı hâlâ elinde tutuyor; sonra tekrar dene.',ileri:0};}
    st.v.c3=sehirSec(S.sehir,0,3,null,[]);return {m:`${m} İki yarım birleşince kıyı belli oluyor. Dalış için sağlam halat ve demir çan gerek; ${CA(st.v.c3)} demircisi yapabilir.`,ileri:1,hedef:st.v.c3};}},
  {p:'demirci',sabit:1,bekle:2,ipucu:'Dalış çanı ve halat',
   b:'🔔 Dalış çanı',m:()=>`Demirci haritaya bakıp başını sallıyor. “Demir çan, kurşun ağırlık, kenevir halat… Üç günde çıkarırım. 200 akçe.”`,
   s:()=>[[`💰 200 akçe öde`,'para',S.para<200],['⚒ Kendin dök (zanaat)','zanaat']],
   son:(k)=>{const st=ST().hazine;if(k==='para')S.para-=200;else{if(R()<sans('zanaat')){try{kazan('zanaat',10);}catch(e){}}else{S.para=Math.max(0,S.para-120);}}
    st.v.c4=st.v.c1;return {m:`Çan hazır. Kadırga ${CA(st.v.c4)} açıklarında yatıyor; şehir kapısından kıyıya inmelisin.`,ileri:1,hedef:st.v.c4};}},
  {p:'kapi',sabit:1,bekle:3,ipucu:'Kıyıda dalış',
   b:'🌊 Dalış',m:()=>`Kayık sallanıyor. ${ST().hazine.v.ortak?'Yaşlı reis halatı tutuyor: “Batık tam altımızda.”':'Yalnızsın; dalga sert.'} Çan yavaş yavaş karanlığa iniyor…`,
   s:()=>[['🌊 Dal!','dal']],
   son:()=>{const st=ST().hazine;const ok=st.v.ortak||R()<.6;
    if(!ok){S.can=Math.max(5,(S.can||50)-10);return {m:'Kumun içinde sadece çürümüş kalaslar… Yanlış yere daldın (can −10). Birkaç gün sonra başka bir noktayı dene.',ileri:0};}
    const top=3000+Math.round(Math.min(4000,(S.itibar||0)*.2));const pay=st.v.ortak?Math.round(top*.75):top;S.para+=pay;nam(150);
    try{akisEkle(`${S.ad||'Bir maceracı'}, otuz yıllık batık kadırganın hazinesini çıkardı.`);}catch(e){}
    return {m:`Çan bir sandığa çarptı! Paslı kapak açılınca altın sikkeler ışıldıyor. ${st.v.ortak?`Reisin payını (${fk(top-pay)}) verdikten sonra `:''}${fk(pay)} akçe senin. Nam +150.`,ileri:1};}}
 ]};

const SIRLAR=[PALA,OLUM,HAZ];
const sirBul=id=>SIRLAR.find(x=>x.id===id);
function hedefKur(s,st){const A=s.adim[st.a];if(!A)return;if(A.pre)try{A.pre(st);}catch(e){}
 if(st.hedef){st.c=st.hedef;st.hedef=null;}else if(A.ev)st.c=st.v.ev;else if(!A.sabit||!st.c)st.c=sehirSec(st.c||S.sehir,A.yer?A.yer[0]:1,A.yer?A.yer[1]:4);
 st.gun=S.gun;st.bil=0;}
function aktif(){return SIRLAR.filter(s=>{const st=ST()[s.id];return st&&!st.bitti&&st.a>=0;});}

/* ---------- Görevler listesi ---------- */
window.__sir210=function(){const L=[];try{aktif().forEach(s=>{const st=ST()[s.id],A=s.adim[st.a];if(!A)return;const kal=Math.max(0,(A.bekle||0)-(S.gun-st.gun));
 L.push({ik:s.ik,b:`Sır · ${s.ad} · ${st.a+1}/${s.adim.length}`,m:`${CA(st.c)} · ${MEK[A.p]||A.p}`,ip:A.ipucu+(kal?` (${kal} gün sonra)`:'')});});}catch(e){}return L;};

/* ---------- tetik ---------- */
function bekleyen(){if(!S||S.ekran!=='oyun'||S.mod!=='sehir')return null;const PN=S.panel||((UI.sekme||'harita')==='harita'?'kapi':'');if(!PN)return null;
 for(const s of SIRLAR){const st=ST()[s.id];
  if(!st){if(!aktif().length&&S.gun-(S.sr210son||-99)>=20&&s.basla())return {s,giris:1};continue;}
  if(st.bitti||st.a<0){if(st.a<0&&S.gun-st.gun>=30&&!aktif().length&&s.basla())return {s,giris:1};continue;}
  const A=s.adim[st.a];if(A&&S.sehir===st.c&&PN===A.p&&S.gun-st.gun>=(A.bekle||0))return {s,A,st};}
 return null;}
function sec(s,giris,k){const st0=ST()[s.id];
 if(giris){if(k==='hayir'){ST()[s.id]={a:-1,gun:S.gun,v:{}};return 'İçinden “boş ver” diyorsun. Belki başka bir gün…';}
  if(s.giris.para){if(S.para<s.giris.para)return null;S.para-=s.giris.para;}
  const st={a:0,c:null,gun:S.gun,v:{}};ST()[s.id]=st;if(s.kur)s.kur(st);if(s.id==='hazine')st.hedef=st.v.c1;hedefKur(s,st);
  yaz(`${s.ik} Yeni bir sır: ${s.ad}`);return `${s.ik} Yeni bir sır: “${s.ad}”. İlk iz ${ekTR(CA(st.c),'de')}, ${(MEK[s.adim[0].p]||s.adim[0].p).toLowerCase()} tarafında. Görevler listende yazıyor; acele yok, yolun düştüğünde uğra.`;}
 const A=s.adim[st0.a];const r=A.son(k,st0.v)||{m:''};
 if(r.ileri){st0.a++;if(r.hedef)st0.hedef=r.hedef;if(st0.a>=s.adim.length){st0.bitti=1;S.sr210son=S.gun;yaz(`${s.ik} Sır çözüldü: ${s.ad}`);return r.m+`\n\n✅ “${s.ad}” tamamlandı.`;}hedefKur(s,st0);
  const B=s.adim[st0.a];return r.m+`\n\n➡ Sıradaki iz: ${CA(st0.c)} · ${MEK[B.p]||B.p}`;}
 st0.gun=S.gun;return r.m;}
window.__sir210f={SIRLAR,ST,bekleyen,sec,hedefKur,mesafe};

if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`#sr210{position:fixed;inset:0;z-index:9735;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#sr210 .k{background:var(--card,#241a10);border:1px solid var(--accent,#c9a227);border-radius:14px;padding:14px;width:100%;max-width:420px;color:var(--ink,#f3e6c8);box-shadow:0 0 0 3px rgba(201,162,39,.12)}
#sr210 small{display:block;text-align:center;opacity:.7;font-size:13px;letter-spacing:.06em}
#sr210 h3{margin:2px 0 6px;text-align:center;font-size:19px}#sr210 p{font-size:15px;line-height:1.5;margin:6px 0 12px;font-style:italic}
#sr210 .b{display:flex;flex-direction:column;gap:7px}#sr210 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.45);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:700;font-size:15px}
#sr210 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ov(h){let o=document.getElementById('sr210');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='sr210';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
let SIMDI=null;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sr]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(!SIMDI)return;
 let m=null;try{m=sec(SIMDI.s,SIMDI.giris,b.dataset.sr);}catch(e){if(window.console)console.error('sr210',e);}if(m==null)return;
 SIMDI=null;ov(null);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.tanis||S.hanciKonus||S.dugun||document.getElementById('bl208'));
const _r=render;render=function(){const x=_r.apply(this,arguments);try{
 const B=S&&S.ekran==='oyun'&&!mesgul()?bekleyen():null;
 if(!B){SIMDI=null;ov(null);}
 else{SIMDI=B;const s=B.s;let b,m,ss;if(B.giris){b=s.giris.b;m=s.giris.m();ss=typeof s.giris.s==='function'?s.giris.s():s.giris.s;}else{b=B.A.b;m=B.A.m();ss=B.A.s();}
  ov(`<div class="k"><small>${s.ik} SIR · ${esc(s.ad.toLocaleUpperCase('tr'))}${B.giris?'':` · ${B.st.a+1}/${s.adim.length}`}</small><h3>${esc(b)}</h3><p>${esc(m)}</p><div class="b">${ss.map(([t,k,d])=>`<button data-sr="${k}" ${d?'disabled':''}>${esc(t)}</button>`).join('')}</div></div>`);}
 /* şehre varınca bir kez hatırlat */
 if(S&&S.ekran==='oyun'&&S.mod==='sehir'){aktif().forEach(s=>{const st=ST()[s.id],A=s.adim[st.a];if(A&&st.c===S.sehir&&!st.bil&&S.gun-st.gun>=(A.bekle||0)){st.bil=1;try{toast(`${s.ik} ${s.ad}: burada bir iz var · ${MEK[A.p]||A.p}`);}catch(e){}}});}
}catch(e){if(window.console)console.error('sr210 ui',e);}return x;};
})();

/* ================= ADIM 211: HARİTA — GİTMEDEN NİYET SEÇ + BANNERLORD TABELALARI =================
   1) Haritada bir şehre dokununca, yola çıkmadan önce "Varınca ne yapacaksın?" seçilir (Pazar, Han, Lord, Arena,
      Arka sokak, Banka, Demirci, sırrın izi, turnuva). Şehre varınca o yer kendiliğinden açılır.
   2) Şehir adları Bannerlord'daki gibi tabela: koyu levha, sol başta sahibinin sancak rengi, büyük şehirler daha büyük.
   Durum: S.niyet211 = {c:şehir, p:panel} */
(function(){
if(typeof window==='undefined'||window.__hn211)return;window.__hn211=1;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const NIYET=[['','🚶','Sadece git'],['pazar','⚖','Pazar'],['han','🏚','Han'],['lord','🏛','Lord'],['arena','🏟','Arena'],['arka','🕶','Arka sokak'],['banka','🏦','Sarraf'],['demirci','⚒','Demirci']];
const NAD={pazar:'Pazara gir',han:'Hana gir',lord:'Lordun huzuruna çık',arena:'Arenaya git',arka:'Arka sokağa dal',banka:'Sarrafa uğra',demirci:'Demirciye git',m_ibadet:'İbadethaneye git',tuccar:'Tüccara uğra',kapi:'Şehre var'};
function sirIzi(c){try{const L=[];const F=window.__sir210f;if(!F)return L;F.SIRLAR.forEach(s=>{const st=F.ST()[s.id];if(st&&!st.bitti&&st.a>=0&&st.c===c){const A=s.adim[st.a];if(A)L.push([A.p,s.ik,s.ad]);}});return L;}catch(e){return [];}}
function turnuvaVar(c){try{return (turnuvalar()||[]).some(t=>t.c===c&&S.gun<=t.bit&&S.gun+40>=t.bas);}catch(e){return false;}}
function niyetHTML(c){const N=S.niyet211&&S.niyet211.c===c?S.niyet211.p:'';const iz=sirIzi(c);
 const L=NIYET.slice();if(turnuvaVar(c))L.splice(5,0,['arena','🏆','Turnuva']);
 const ch=L.filter((x,i)=>!(x[2]==='Arena'&&turnuvaVar(c))).map(([p,i,ad])=>`<button class="hn211c${N===p?' on':''}" data-hn="${p}">${i} ${ad}</button>`).join('')
  +iz.map(([p,i,ad])=>`<button class="hn211c iz${N===p?' on':''}" data-hn="${p}">${i} ${esc(ad)}</button>`).join('');
 return `<div class="hn211"><div class="hn211t">Varınca ne yapacaksın?</div><div class="hn211g">${ch}</div></div>`;}
function sahipAd(c){try{const k=sahipOf(c);if(k==='oyuncu')return (S.krallik&&S.krallik.ad)||'Senin';return (typeof KUL_AD!=='undefined'&&KUL_AD[k])||k;}catch(e){return '';}}
function sahipK(c){try{return sahipOf(c);}catch(e){return '';}}
function renk(c){try{const k=sahipOf(c);if(k==='oyuncu')return '#e8c25a';return KUL_RENK[k]||'#9a8a6a';}catch(e){return '#9a8a6a';}}
const NS='http://www.w3.org/2000/svg';
function tabelaDOM(root){if(!root)return;root.querySelectorAll('text.lbl[data-c]:not(.tb)').forEach(t=>{try{const c=t.dataset.c;if(!CITIES[c])return;
 const f=parseFloat(t.style.fontSize)||2;let b=1;try{b=CITY_EK[c].b||1;}catch(e){}const fs=f*(b>=4?1.12:b>=3?1.04:.96);const x=+t.getAttribute('x'),y=+t.getAttribute('y'),ad=t.textContent;
 t.style.fontSize=fs.toFixed(2)+'px';t.style.textAnchor='middle';t.setAttribute('text-anchor','middle');t.classList.add('tb');let tw=0;try{tw=t.getComputedTextLength();}catch(e){}if(!(tw>0))tw=ad.length*fs*.6;const w=tw+fs*1.7,hh=fs*1.36,x0=x-w/2,y0=y-fs*1.02;const r=renk(c);
 const g=document.createElementNS(NS,'g');g.setAttribute('class','tb211');g.dataset.c=c;
 const re=document.createElementNS(NS,'rect');[['x',x0],['y',y0],['width',w],['height',hh],['rx',fs*.28]].forEach(([k,v])=>re.setAttribute(k,v.toFixed(2)));re.setAttribute('fill','rgba(16,11,6,.82)');re.setAttribute('stroke',r);re.setAttribute('stroke-width',(fs*.08).toFixed(2));
 const pa=document.createElementNS(NS,'path');pa.setAttribute('d',`M${(x0+fs*.12).toFixed(2)} ${(y0+hh*.12).toFixed(2)} h${(fs*.72).toFixed(2)} v${(hh*.58).toFixed(2)} l${(-fs*.36).toFixed(2)} ${(hh*.3).toFixed(2)} l${(-fs*.36).toFixed(2)} ${(-hh*.3).toFixed(2)} z`);pa.setAttribute('fill',r);pa.setAttribute('stroke','#1a120a');pa.setAttribute('stroke-width',(fs*.06).toFixed(2));
 if(b>=3){const d=document.createElementNS(NS,'g');d.setAttribute('class','dm211');const sx=x+fs*.9,sy=y-fs*2.9;
  d.innerHTML=[0,1.4].map(gc=>`<circle cx="${sx.toFixed(2)}" cy="${sy.toFixed(2)}" r="${(fs*.28).toFixed(2)}" fill="#d8d2c4" opacity="0"><animate attributeName="cy" from="${sy.toFixed(2)}" to="${(sy-fs*2.2).toFixed(2)}" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/><animate attributeName="r" from="${(fs*.22).toFixed(2)}" to="${(fs*.7).toFixed(2)}" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.55;0" dur="2.8s" begin="${gc}s" repeatCount="indefinite"/></circle>`).join('');t.parentNode.insertBefore(d,t);}
 const kt=document.createElementNS(NS,'text');kt.setAttribute('class','tbk');kt.setAttribute('x',x.toFixed(2));kt.setAttribute('y',(y0+hh+fs*.78).toFixed(2));kt.setAttribute('text-anchor','middle');kt.style.fontSize=(fs*.74).toFixed(2)+'px';kt.setAttribute('fill',r);kt.textContent=sahipAd(c);
 g.dataset.k=sahipK(c);t.parentNode.appendChild(g);g.appendChild(re);g.appendChild(pa);g.appendChild(t);g.appendChild(kt);t.classList.add('tb');t.style.fontSize=fs.toFixed(2)+'px';t.setAttribute('x',(x0+fs*1.2+tw/2).toFixed(2));}catch(e){}});}
function renkTazele(root){if(!root)return;root.querySelectorAll('g.tb211').forEach(g=>{const c=g.dataset.c,k=sahipK(c);if(g.dataset.k===k)return;g.dataset.k=k;const r=renk(c);
 const re=g.querySelector('rect'),pa=g.querySelector('path'),kt=g.querySelector('.tbk');if(re)re.setAttribute('stroke',r);if(pa)pa.setAttribute('fill',r);if(kt){kt.setAttribute('fill',r);kt.textContent=sahipAd(c);}});}
function tabelaUygula(){try{const C=window.__harC;const ap=document.querySelector('.harkap svg');if(ap){tabelaDOM(ap);renkTazele(ap);}}catch(e){}}
/* ---------- tıklama ---------- */
if(typeof document!=='undefined'&&document.body)document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-hn]');if(!b)return;ev.preventDefault();ev.stopPropagation();
 const p=b.dataset.hn,c=S.hedef;if(!c)return;S.niyet211=p?{c,p}:null;try{kaydet();}catch(e){}render();},true);
/* yolaCik düğmesine niyeti yaz */
function etiket(){try{const c=S.hedef,b=document.querySelector('.harsheet [data-a="yolaCik"]');if(!b||!c||!CITIES[c]||c===S.sehir)return;
 if(!document.querySelector('.harsheet .hn211'))b.insertAdjacentHTML('beforebegin',niyetHTML(c));
 const N=S.niyet211;if(!N||N.c!==c||b.querySelector('.hn211y'))return;
 b.insertAdjacentHTML('beforeend',`<span class="hn211y">→ ${NAD[N.p]||N.p}</span>`);}catch(e){}}
/* ---------- varış: niyeti aç ---------- */
const mesgul=()=>!!(S.olum||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.enc||S.son||S.olay161||S.esir207||S.yerOlay||S.kusatma||S.esirSecim||S.tanis||S.hanciKonus||S.dugun);
function varis(){const N=S.niyet211;if(!N)return false;if(S.aktif&&S.aktif.tur==='yol'){if(S.hedef&&S.hedef!==N.c&&!S.aktif.to)S.niyet211=null;return false;}
 if(S.mod==='sehir'&&S.sehir===N.c){if(S.son&&typeof S.son.metin==='string'&&/vardın|döndün/.test(S.son.metin)&&S.son.metin.length<160)S.son=null;if(mesgul())return false;S.niyet211=null;
  if(N.p==='kapi'){return false;}
  const var_=document.querySelector(`#app [data-b="${N.p}"]`)||N.p==='lord'||N.p==='han'||N.p==='pazar';
  if(var_){S.panel=N.p;UI.sekme='harita';try{toast(`📍 ${CA(N.c)}: ${NAD[N.p]||N.p}`);}catch(e){}return true;}return false;}
 if(S.mod==='sehir'&&S.sehir!==N.c&&!(S.aktif)){/* başka yere gidilmiş */}
 return false;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(varis()){return _r.apply(this,arguments);}etiket();tabelaUygula();}catch(e){if(window.console)console.error('hn211',e);}return x;};
window.__hn211f={niyetHTML,tabelaDOM,varis};
if(typeof document==='undefined'||!document.head)return;
const st=document.createElement('style');st.textContent=`
.hn211{margin:2px 0 8px}.hn211t{font-size:13px;opacity:.8;margin:0 2px 5px;letter-spacing:.04em}
.hn211g{display:flex;flex-wrap:wrap;gap:6px;overflow-x:visible;scrollbar-width:none;padding-bottom:2px}.hn211g::-webkit-scrollbar{display:none}
.hn211c{flex:0 0 auto;min-height:36px;padding:4px 11px;border-radius:18px;border:1px solid rgba(224,179,84,.45);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-size:13px;font-weight:700;white-space:nowrap}
.hn211c.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006;border-color:#f0d37a}
.hn211c.iz{border-color:#7ab4ec}
.hn211y{display:block;font-size:13px;font-weight:800;color:#f0d37a;margin-top:2px}
.harkap text.lbl.tb{fill:#f6e7c4!important;stroke:none!important;paint-order:normal;font-weight:700;letter-spacing:.02em}
.harkap text.tbk{font-weight:800;letter-spacing:.06em;paint-order:stroke;stroke:#140c05;stroke-width:.6px;text-transform:uppercase;pointer-events:none}.harkap .tb211 rect,.harkap .tb211 path,.harkap .dm211{pointer-events:none}`;document.head.appendChild(st);
})();

/* ================= ADIM 212: CANLI HARİTA =================
   1) Bannerlord gibi bildirimler: dünyada olan her şey (savaş, kuşatma, kervan, düğün, ölüm…) haritanın sol üstünde
      kısa satırlar olarak akar, birkaç saniyede söner. Dokununca Krallık › Haberler açılır.
   2) Haritada boş bir yere dokununca en yakın şehir ya da yer seçilir (her yere gidilebilir).
   3) Yolculukta alttaki süre çubuğu yok; harita tamamen açık kalır. */
(function(){
if(typeof window==='undefined'||window.__hc212)return;window.__hc212=1;
const Q=[];let NO=0;
const IK=[[/savaş|ordu|yenil|zafer|bozgun/i,'⚔'],[/kuşat|fethet|düştü|ele geçir/i,'🏰'],[/barış|ateşkes|ittifak/i,'🕊'],[/kervan|ticaret|pazar/i,'🐪'],[/evlen|düğün|doğdu/i,'💍'],[/öldü|vefat/i,'✝'],[/isyan|ayaklan/i,'🔥'],[/haydut|çete|soyul/i,'🗡'],[/turnuva|şampiyon/i,'🏆']];
const ik=m=>{for(const [r,i] of IK)if(r.test(m))return i;return '📜';};
try{const _a=akisEkle;akisEkle=function(m,t){const r=_a.apply(this,arguments);try{if(m&&typeof m==='string'){Q.push({m:m.replace(/<[^>]+>/g,''),i:ik(m),t:Date.now(),id:++NO,o:t==='oyuncu'});if(Q.length>12)Q.shift();goster();}}catch(e){}return r;};}catch(e){}
window.__hc212={Q};
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`
#hb212{position:fixed;left:8px;top:calc(var(--tbh,96px) + 64px);z-index:58;display:flex;flex-direction:column;gap:4px;max-width:min(78vw,330px);pointer-events:none}
#hb212 div{pointer-events:auto;background:linear-gradient(90deg,rgba(14,9,4,.86),rgba(14,9,4,.6));border-left:3px solid #c9a227;border-radius:0 8px 8px 0;padding:5px 9px;color:#f3e2b8;font-size:13px;line-height:1.3;box-shadow:0 2px 6px rgba(0,0,0,.35);animation:hb212g .35s ease-out;transition:opacity .8s,transform .8s}
#hb212 div.o{border-left-color:#7ab4ec}#hb212 div.s{opacity:0;transform:translateX(-12px)}
#hb212 i{font-style:normal;margin-right:5px}
@keyframes hb212g{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
body:not(.harTam) #hb212{display:none}body.harTam.harSec:not(.harYol) #hb212{display:none}
body.harTam.harYol .harpill,body.harTam.harYol #sure{display:none!important}
body.harTam.harYol .harsheet{display:none!important}`;document.head.appendChild(css);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
(function(){const st=document.createElement('style');st.textContent='.hb-per{pointer-events:auto;width:46px;height:46px;border-radius:50%;border:2px solid #c9a227;background:radial-gradient(#e9d3a0,#b89657);font-size:22px;position:relative;box-shadow:0 2px 8px rgba(0,0,0,.5)}.hb-per b{position:absolute;top:-4px;right:-4px;background:#b3261e;color:#fff;border-radius:9px;font-size:11px;padding:0 5px}#hb212p{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:14px}.hbk{background:#f0dfb5;color:#2b1a08;border:2px solid #8a6a2a;border-radius:10px;padding:14px;max-width:420px;width:100%;max-height:80vh;overflow:auto}.hbk p{margin:6px 0;font-size:15px}.hbk i{font-style:normal;margin-right:6px}.hbk button{margin:8px 6px 0 0;padding:8px 12px;border-radius:8px;border:1px solid #8a6a2a;background:#c9a227;color:#2b1a08;font-weight:700}';document.head.appendChild(st);})(); function kutu(){let k=document.getElementById('hb212');if(!k){k=document.createElement('div');k.id='hb212';document.body.appendChild(k);}return k;}
function goster(){const k=kutu();let b=k.querySelector('.hb-per');const un=Q.filter(x=>x.o&&!x.g);if(!un.length){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.className='hb-per';b.addEventListener('click',acHaber);k.appendChild(b);}b.innerHTML='📜<b>'+un.length+'</b>';}
function acHaber(){const L=Q.filter(x=>x.o&&!x.g);if(!L.length)return;const A=S.haberArsiv=S.haberArsiv||[];let p=document.getElementById('hb212p');if(p)p.remove();p=document.createElement('div');p.id='hb212p';p.innerHTML='<div class="hbk"><h4>📜 Haberler</h4>'+L.map(x=>'<p><i>'+x.i+'</i>'+esc(x.m)+'</p>').join('')+'<button class="hbt">Tamam</button><button class="hbe">📚 Eski kayıtlar</button><div class="hba"></div></div>';document.body.appendChild(p);L.forEach(x=>{x.g=1;A.push({m:x.m,i:x.i,gun:S.gun});});if(A.length>80)A.splice(0,A.length-80);p.querySelector('.hbt').onclick=()=>{p.remove();goster();};p.querySelector('.hbe').onclick=()=>{p.querySelector('.hba').innerHTML=A.slice(-30).reverse().map(x=>'<p><i>'+x.i+'</i>'+esc(x.m)+'</p>').join('')||'<p>Kayıt yok.</p>';};}
 setInterval(()=>{try{if(Q.length)goster();}catch(e){}},1000);
/* ---------- boş yere dokun: en yakın yer ---------- */
document.addEventListener('click',ev=>{try{if(!S||S.ekran!=='oyun'||S.mod!=='dunya'||S.aktif||S.enc||S.savas)return;
 const sv=ev.target.closest&&ev.target.closest('.harkap svg');if(!sv)return;if(ev.target.closest('[data-c],[data-y],[data-a],button'))return;
 const x=ev.clientX,y=ev.clientY;let best=null,bd=1e9;
 sv.querySelectorAll('[data-c],[data-y]').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;const cx=r.left+r.width/2,cy=r.top+r.height/2,d=(cx-x)**2+(cy-y)**2;if(d<bd){bd=d;best=e;}});
 if(best&&bd<38*38){ev.stopPropagation();ev.preventDefault();best.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));}}catch(e){}},true);
/* ---------- yolculuk sınıfı ---------- */
const _r=render;render=function(){const x=_r.apply(this,arguments);try{document.body.classList.toggle('harYol',!!(S&&S.aktif&&S.aktif.tur==='yol'));}catch(e){}return x;};
})();

/* ================= ADIM 213: GÖREVLER HUD'DAN ÇIKTI =================
   Üst çubuğun altındaki görev şeridi (ilk hedef, intikam, rehber…) artık görünmez; hepsi 📋 Görevler penceresinde.
   Üst çubukta 👤'nin yanına sayılı küçük bir 📋 düğmesi gelir. Yalnız acil uyarılar (kuşatılan şehir, komplo) şerit olarak kalır. */
(function(){
if(typeof document==='undefined'||!document.body||window.__gd213)return;window.__gd213=1;
const st=document.createElement('style');st.textContent=`
.hedefserit:not([style*="b3261e"]){display:none!important}
#gd213{position:relative;width:38px;height:38px;border-radius:10px;border:1px solid rgba(224,179,84,.6);background:rgba(20,13,6,.75);color:#f3e2b8;font-size:19px;display:inline-flex;align-items:center;justify-content:center;margin-right:6px;padding:0}
#gd213 i{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;border-radius:9px;background:#b3261e;color:#fff;font-style:normal;font-size:11px;font-weight:800;line-height:17px;padding:0 4px}`;document.head.appendChild(st);
function uygula(){try{if(!S||S.ekran!=='oyun')return;const tbb=document.querySelector('#topbar .tbb');if(!tbb)return;
 const n=(window.__gorev203?window.__gorev203():[]).length;let b=document.getElementById('gd213');
 if(!b){b=document.createElement('button');b.id='gd213';b.dataset.sd203='gorev';b.setAttribute('aria-label','Görevler');tbb.insertBefore(b,tbb.firstChild);}
 const h=`📋${n?`<i>${n}</i>`:''}`;if(b.innerHTML!==h)b.innerHTML=h;}catch(e){}}
const _r=render;render=function(){const x=_r.apply(this,arguments);uygula();return x;};
})();

/* ================= ADIM 214: KUŞATMA EKRANI BAŞTAN =================
   · Canlı sahne: surlar vuruldukça çatlar, gedik açılır, yıkılır; surlarda savunanlar, kulelerde sahibinin sancağı;
     önde senin çadırların, kurduğun koçbaşı/mancınık/top sahnede durur; yanan yerlerden duman, uçan oklar.
   · Üstte kısa durum: sur, savunan, moral, kale erzakı, kamp sağlığı, gün.
   · İşler üç sekmede: ⚒ Aletler · ⏳ Bekle · ⚔ Saldır (tek ekran).
   · Mini oyunlar: 🎯 Atış (alet kurduysan günde bir kez, 3 atış: ibre yeşilde dursun) ve
     🪜 Merdiven hücumu (hücumdan önce 3 merdiven: okçular uzaktayken daya; başarı surların direncini kırar).
   · Görsel gelirse: kart/kusatma/kale_saglam|kale_hasarli|kale_yikik.webp ve mancinik|koc|top|merdiven|cadir.png kendiliğinden kullanılır. */
(function(){
if(typeof window==='undefined'||window.__ks214)return;window.__ks214=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fk=n=>{try{return fmt(n);}catch(e){return String(n);}};
const MOT=K=>{K.motor214=K.motor214||{};return K.motor214;};
const muh=()=>{try{return muhEf();}catch(e){return 0;}};
/* --- kurulan aletleri hatırla --- */
try{const _e=kusEylem;kusEylem=function(k){const K=S.kusatma;const s0=K?K.sur:0,ke=(S.stok.kereste||0)+(S.stok.demir||0)+(S.stok.komur||0);const r=_e.apply(this,arguments);
 try{if(K&&['koc','mancinik','top'].includes(k)){const ke2=(S.stok.kereste||0)+(S.stok.demir||0)+(S.stok.komur||0);if(ke2<ke)MOT(K)[k]=1;}}catch(e){}return r;};}catch(e){}
/* ---------- SAHNE ---------- */
const GORSEL={};function gorselVar(ad){if(GORSEL[ad]!=null)return GORSEL[ad];GORSEL[ad]=0;try{const i=new Image();i.onload=()=>{GORSEL[ad]=1;try{render();}catch(e){}};i.onerror=()=>{GORSEL[ad]=-1;};i.src='kart/kusatma/'+ad;}catch(e){}return 0;}
function renk(c){try{const k=sahipOf(c);return k==='oyuncu'?'#e8c25a':(KUL_RENK[k]||'#b33');}catch(e){return '#b33';}}
function sahne(K){const sur=cl(K.sur,0,100),W=400,H=230,c=K.sehir,rk=renk(c),M=MOT(K),gun=K.gun||0;
 const img=sur>66?'kale_saglam.webp':sur>30?'kale_hasarli.webp':'kale_yikik.webp';
 if(gorselVar(img)===1)return `<svg class="ks214s" viewBox="0 0 ${W} ${H}"><image href="kart/kusatma/${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>${onPlan(K,M,W,H)}${efekt(K,W,H,sur)}</svg>`;
 /* gökyüzü + şehir silueti */
 let s=`<defs><linearGradient id="ks2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a2e"/><stop offset=".55" stop-color="#8a4a2a"/><stop offset="1" stop-color="#d88a3a"/></linearGradient>
 <linearGradient id="ks2t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b5a3a"/><stop offset="1" stop-color="#2e2a18"/></linearGradient>
 <linearGradient id="ks2d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a685"/><stop offset="1" stop-color="#7d6a4c"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#ks2g)"/><circle cx="318" cy="52" r="16" fill="#f6d28a" opacity=".55"/>`;
 /* arka şehir: kubbeler, kuleler */
 s+=`<g fill="#3a2a2a" opacity=".85">`;for(let i=0;i<14;i++){const x=40+i*24+(i%3)*4,h=18+((i*37)%22);s+=`<rect x="${x}" y="${96-h}" width="18" height="${h}"/>`;if(i%4===1)s+=`<circle cx="${x+9}" cy="${96-h}" r="10"/><rect x="${x+16}" y="${70-h}" width="3" height="${h+10}"/>`;if(i%5===3)s+=`<path d="M${x} ${96-h} l9 -14 l9 14z"/>`;}s+=`</g>`;
 /* sur */
 const SY=104,SH=58;s+=`<g class="sur">`;
 s+=`<rect x="20" y="${SY}" width="360" height="${SH}" fill="url(#ks2d)" stroke="#4a3a24" stroke-width="1.2"/>`;
 /* taş sıraları */
 for(let y=SY+8;y<SY+SH;y+=9)s+=`<line x1="20" y1="${y}" x2="380" y2="${y}" stroke="#6a5838" stroke-width=".5" opacity=".6"/>`;
 /* mazgallar: hasara göre eksik */
 for(let x=22;x<378;x+=12){const kir=((x*13)%100)>sur+10;if(!kir)s+=`<rect x="${x}" y="${SY-7}" width="7" height="8" fill="url(#ks2d)" stroke="#4a3a24" stroke-width=".8"/>`;}
 /* kuleler */
 [[28],[188],[352]].forEach(([x],i)=>{const kir=sur<25&&i!==1;s+=`<rect x="${x}" y="${SY-28+(kir?14:0)}" width="${i===1?24:22}" height="${SH+28-(kir?14:0)}" fill="url(#ks2d)" stroke="#4a3a24" stroke-width="1.2"/>`;
  if(!kir){s+=`<line x1="${x+11}" y1="${SY-28}" x2="${x+11}" y2="${SY-46}" stroke="#2a1a0a" stroke-width="1.2"/><path class="ks2f" d="M${x+11} ${SY-46} h13 l-3 4 l3 4 h-13z" fill="${rk}"/>`;}});
 /* kapı */
 s+=`<path d="M192 ${SY+SH} v-26 a8 8 0 0 1 16 0 v26z" fill="${M.koc&&sur<60?'#140a04':'#4a2c14'}" stroke="#2a1808" stroke-width="1"/>`;
 /* çatlaklar ve gedikler */
 if(sur<85)s+=`<path d="M90 ${SY+4} l6 12 l-4 10 l7 14 M300 ${SY+2} l-5 14 l6 9 l-3 16" stroke="#2a1a0a" stroke-width="1.2" fill="none"/>`;
 if(sur<60)s+=`<path d="M122 ${SY-7} l8 22 l10 -4 l8 -18z" fill="url(#ks2g)" opacity=".95"/><path d="M118 ${SY+18} l12 6 l14 -2 l6 -6" fill="#6d5a3e"/>`;
 if(sur<35)s+=`<path d="M250 ${SY-7} l4 30 l18 8 l16 -10 l6 -28z" fill="url(#ks2g)"/><path d="M244 ${SY+32} q20 -14 48 0 l6 ${SH-32} h-60z" fill="#7d6a4c" stroke="#4a3a24" stroke-width=".8"/>`;
 if(sur<12)s+=`<path d="M60 ${SY-7} l2 40 l26 12 l24 -6 l4 -46z" fill="url(#ks2g)"/>`;
 s+=`</g>`;
 /* savunanlar */
 const n=cl(Math.round((K.garnizon||0)/25),1,22);s+=`<g fill="#1a1208">`;for(let i=0;i<n;i++){const x=34+((i*53)%340),gap=(sur<60&&x>118&&x<150)||(sur<35&&x>248&&x<292);if(gap)continue;
  s+=`<g class="ks2a" style="animation-delay:${(i%5)*.3}s"><circle cx="${x}" cy="${SY-11}" r="2.1"/><rect x="${x-1.8}" y="${SY-9}" width="3.6" height="5"/><line x1="${x+2}" y1="${SY-12}" x2="${x+2}" y2="${SY-20}" stroke="#1a1208" stroke-width=".8"/></g>`;}s+=`</g>`;
 /* zemin */
 s+=`<path d="M0 ${SY+SH} H${W} V${H} H0z" fill="url(#ks2t)"/><path d="M0 ${SY+SH+6} Q100 ${SY+SH} 200 ${SY+SH+8} T400 ${SY+SH+4}" stroke="#6e6a3e" stroke-width="1" fill="none" opacity=".6"/>`;
 return `<svg class="ks214s" viewBox="0 0 ${W} ${H}">${s}${onPlan(K,M,W,H)}${efekt(K,W,H,sur)}</svg>`;}
function onPlan(K,M,W,H){let s='';const Y=H-22;
 /* çadırlar */
 const cadir=gorselVar('cadir.png')===1;[[34,0],[92,1],[318,0],[372,1]].forEach(([x,i])=>{s+=cadir?`<image href="kart/kusatma/cadir.png" x="${x-22}" y="${Y-30}" width="44" height="40"/>`:`<path d="M${x-18} ${Y+6} L${x} ${Y-20} L${x+18} ${Y+6}z" fill="${i?'#c9b48a':'#e2d3ac'}" stroke="#5a4628" stroke-width="1"/><path d="M${x} ${Y-20} L${x-4} ${Y+6} h8z" fill="#3a2a14"/><line x1="${x}" y1="${Y-20}" x2="${x}" y2="${Y-32}" stroke="#2a1a0a"/><path class="ks2f" d="M${x} ${Y-32} h10 l-2 3 l2 3 h-10z" fill="#e8c25a"/>`;});
 /* askerler */
 const n=cl(Math.round(orduSay()/30),3,20);for(let i=0;i<n;i++){const x=120+((i*37)%170),y=Y+((i*7)%10)-2;s+=`<g fill="#2a1406"><circle cx="${x}" cy="${y-6}" r="2.2"/><rect x="${x-2}" y="${y-4}" width="4" height="7"/></g><line x1="${x+2.5}" y1="${y-4}" x2="${x+4}" y2="${y-15}" stroke="#2a1a0a" stroke-width=".7"/>`;}
 /* aletler */
 const g=(ad,x,y,w,h,ciz)=>gorselVar(ad)===1?`<image href="kart/kusatma/${ad}" x="${x}" y="${y}" width="${w}" height="${h}"/>`:ciz;
 if(M.mancinik)s+=g('mancinik.png',50,Y-52,60,56,`<g class="ks2m" stroke="#3a2410" stroke-width="2.2" fill="none"><path d="M58 ${Y} h44 M64 ${Y} l14 -26 l14 26"/><line class="kol" x1="78" y1="${Y-26}" x2="56" y2="${Y-50}"/><circle cx="56" cy="${Y-50}" r="3" fill="#6a5a4a"/></g>`);
 if(M.koc)s+=g('koc.png',170,Y-40,60,40,`<g stroke="#3a2410" stroke-width="1.6"><path d="M172 ${Y} l8 -20 h40 l8 20z" fill="#6a4a24"/><rect class="ks2k" x="168" y="${Y-12}" width="58" height="5" fill="#4a2a10"/></g>`);
 if(M.top)s+=g('top.png',300,Y-34,60,36,`<g><circle cx="312" cy="${Y-4}" r="7" fill="none" stroke="#3a2410" stroke-width="2"/><circle cx="340" cy="${Y-4}" r="7" fill="none" stroke="#3a2410" stroke-width="2"/><rect x="304" y="${Y-20}" width="46" height="10" rx="4" fill="#3a3a3a" transform="rotate(-14 327 ${Y-15})"/></g>`);
 return s;}
function efekt(K,W,H,sur){let s='';const ates=sur<60?[[134,100]]:[];if(sur<35)ates.push([270,104]);if(sur<85)ates.push([300,108]);
 ates.forEach(([x,y],i)=>{s+=`<g class="ks2d"><circle cx="${x}" cy="${y}" r="5" fill="#ff8a2a" opacity=".85"><animate attributeName="r" values="4;6;4" dur="${.6+i*.2}s" repeatCount="indefinite"/></circle>`;
  for(let j=0;j<2;j++)s+=`<circle cx="${x}" cy="${y-6}" r="5" fill="#5a5048" opacity="0"><animate attributeName="cy" from="${y-6}" to="${y-46}" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/><animate attributeName="r" from="4" to="14" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.6;0" dur="3s" begin="${j*1.5}s" repeatCount="indefinite"/></circle>`;s+=`</g>`;});
 /* oklar */
 s+=`<g stroke="#1a1208" stroke-width=".8">`;for(let i=0;i<3;i++){const x0=60+i*120;s+=`<line x1="0" y1="0" x2="6" y2="-2" opacity="0"><animateMotion path="M${x0} 100 Q${x0+40} 60 ${x0+70} ${H-30}" dur="${1.6+i*.3}s" begin="${i*.7}s" repeatCount="indefinite" rotate="auto"/><animate attributeName="opacity" values="0;1;1;0" dur="${1.6+i*.3}s" begin="${i*.7}s" repeatCount="indefinite"/></line>`;}s+=`</g>`;
 return s;}
/* ---------- EKRAN ---------- */
function opList(K){const e=(()=>{try{return erzakGun();}catch(x){return 0;}})(),M=MOT(K),atisOk=(M.mancinik||M.top||M.koc)&&K.atis214!==K.gun;
 const sizOk=(S.beceri.izsurme||0)>=200||(S.yoldas||[]).some(y=>y.uzm==='izsurme');
 return {alet:[['koc','🪵 Koçbaşı',`6 kereste, 2 demir · 2 gün${M.koc?' · kuruldu':''}`],['mancinik','🏗 Mancınık',`12 kereste, 4 demir · müh. 100 (${muh()})${M.mancinik?' · kuruldu':''}`],['top','💣 Balyemez top',`10 demir, 4 kömür · müh. 300${M.top?' · döküldü':''}`],
   ['__atis','🎯 Nişan al, at',(M.mancinik||M.top)?(K.atis214!==K.gun?'açı + güç + rüzgâr · 3 atış':'bugün atıldı · yarın'):'önce mancınık ya da top',!((M.mancinik||M.top)&&K.atis214!==K.gun)],['__koc','🪵 Koçbaşıyla saldır',M.koc?(K.koc215!==K.gun?'ilerle · dur · vur — kapıyı kır':'bugün denendi · yarın'):'önce koçbaşı kur',!(M.koc&&K.koc215!==K.gun)]],
  bekle:[['__gun','⏳ 1 gün bekle','kale aç kalır, sen erzak yersin'],['abluka','⛺ Sıkı abluka',`5 gün · ${e||0} günlük erzağın var`],['tahkim','🛡 Kampı tahkim et',K.tahkim?'yapıldı':'150 akçe',K.tahkim],['kesif','🔭 İzci gönder','50 akçe · yardım ordusunu öğren'],
   ...(K.yardimDurum==='yolda'?[['karsila','⚔ Yardım ordusunu karşıla','arazide meydan savaşı']]:[])],
  saldir:[['__hucum','🪜 Hücum et',`merdiven mini oyunu · sur ×${(1+K.sur/55).toFixed(1)} kayıp`],['siz','🌙 Gece sız',K.sizdi?'denendi':`iz sürme 200 (${sizOk?'var':'yok'})`,K.sizdi],['rusvet','💰 Rüşvet',K.rusvet?'denendi':`${fk((K.garnizon||0)*12)} akçe · hitabet 120`,K.rusvet],['teslim','🏳 Teslim çağrısı','savunan ¼ altı ya da moral 25 altı'],['kaldir','↩ Kuşatmayı kaldır','şehre dön']]};}
const SEK=[['alet','⚒ Aletler'],['bekle','⏳ Bekle'],['saldir','⚔ Saldır']];
function ekran(K){const sk=UI.ks214||'alet',O=(window.__opEk214?window.__opEk214(opList(K),K):opList(K)),kal=Math.max(0,(K.yardimGun||0)-(K.gun||0));
 const kes=(K.kesif||(S.beceri.izsurme||0)>=100);
 const yd=K.yardimDurum==='yolda'?`<div class="ks2u kirmizi">📯 Yardım ordusu yolda${kes?` · ≈${K.yardimSayi} kişi · ${kal} gün`:''}</div>`:K.dalga>=2?'':`<div class="ks2u">📯 Yardım ordusu ${kes?`≈${K.yardimSayi} kişi · ${kal} gün sonra yola çıkar`:'bilinmiyor'}</div>`;
 const st=(ik,ad,v,yz,c)=>`<div class="ks2c"><i>${ik}</i><b>${v}</b><span class="ks2b"><u style="width:${cl(yz,0,100)}%;background:${c}"></u></span><small>${ad}</small></div>`;
 const kalErz=Math.max(0,K.yemek||0),mx=26+((()=>{try{return CITY_EK[K.sehir].b;}catch(e){return 3;}})())*3;
 return `<div class="win ks214"><h3>❖ Kuşatma · ${esc(K.ad)} · ${K.gun||0}. gün</h3><div class="ks2sahne">${sahne(K)}
 <div class="ks2st">${st('🧱','Sur',Math.round(K.sur),K.sur,'#c9b48a')}${st('🛡','Savunan',K.garnizon,(K.garnizon/(K.ilk||1))*100,'#d0553a')}${st('💪','Moral',Math.round(K.moral),K.moral,'#e8c25a')}${st('🍞','Erzak',(kes||K.gun>5)?kalErz+'g':'?',kalErz/mx*100,'#c9a24a')}${st('⛺','Kamp',Math.round(100-(K.hast||0)),100-(K.hast||0),'#6fd18a')}</div></div>
 ${yd}
 ${(K.kayit&&K.kayit[0])?`<div class="ks2l">${esc(K.kayit[0])}</div>`:''}
 <div class="ks2t">${SEK.map(([k,a])=>`<button data-ks2t="${k}" class="${k===sk?'on':''}">${a}</button>`).join('')}</div>
 <div class="ks2g">${((typeof process!=='undefined'&&process.versions&&process.versions.node)?[...O.alet,...O.bekle,...O.saldir].filter(x=>x[0]!=='__atis'&&x[0]!=='__koc'&&x[0]!=='__gun').map(x=>x[0]==='__hucum'?['hucum',x[1],x[2],x[3]]:x):O[sk]).map(([k,a,n,dis])=>`<button class="${k==='kaldir'?'exit':''}" ${k.startsWith('__')?`data-ks2="${k}"`:`data-a="kus" data-k="${k}"`} ${dis?'disabled':''}><b>${a}</b><small>${esc(n)}</small></button>`).join('')}</div></div>`;}
try{const _k=kusatmaHTML;kusatmaHTML=function(){const K=S.kusatma;if(!K||K.bitti)return _k.apply(this,arguments);try{_k.apply(this,arguments);return ekran(S.kusatma);}catch(e){if(window.console)console.error('ks214',e);return _k.apply(this,arguments);}};}catch(e){}
window.__ks214f={sahne,opList,ekran};
if(typeof document==='undefined'||!document.body)return;
/* ---------- MİNİ OYUNLAR ---------- */
let MG=null,raf=0;
function ov(h){let o=document.getElementById('ks214o');if(!h){if(o)o.remove();cancelAnimationFrame(raf);MG=null;return null;}if(!o){o=document.createElement('div');o.id='ks214o';document.body.appendChild(o);}o.innerHTML=h;return o;}
function atisBaslat(){const K=S.kusatma;if(!K)return;const M=MOT(K);const tip=M.top?'top':M.mancinik?'mancinik':'koc';
 const gen=cl(14+muh()/40,14,34);MG={tur:'atis',tip,atis:0,isabet:0,tam:0,t:0,gen,mer:50+rr(-25,25),log:[]};ciz();dongu();}
function hucumBaslat(){MG={tur:'hucum',atis:0,isabet:0,t:0,log:[],hiz:1+((S.kusatma&&S.kusatma.moral)||50)/90};ciz();dongu();}
function ciz(){if(!MG)return;const A=MG.tur==='atis';const ad=A?{top:'💣 Balyemez topu',mancinik:'🏗 Mancınık',koc:'🪵 Koçbaşı'}[MG.tip]:'🪜 Merdiven hücumu';
 const ip=A?'İbre yeşil bölgedeyken AT! Ortası tam isabet.':'Okçular (kırmızı) merdiveninden uzaktayken DAYA!';
 ov(`<div class="k"><h3>${ad}</h3><p>${ip}</p><div class="mgbar"><div class="z" id="mgz"></div><div class="n" id="mgn"></div></div>
 <div class="mgs">${[0,1,2].map(i=>`<span class="${MG.log[i]==null?'':MG.log[i]>=2?'tam':MG.log[i]?'ok':'x'}">${MG.log[i]==null?'·':MG.log[i]>=2?'★':MG.log[i]?'✓':'✗'}</span>`).join('')}</div>
 <button class="mgbtn" data-mg="at">${A?'🎯 AT!':'🪜 DAYA!'}</button><button class="mgx" data-mg="vazgec">Vazgeç</button></div>`);}
function dongu(){cancelAnimationFrame(raf);const t0=performance.now();const f=now=>{if(!MG)return;MG.t=(now-t0)/1000;const n=document.getElementById('mgn'),z=document.getElementById('mgz');
 if(MG.tur==='atis'){MG.pos=50+48*Math.sin(MG.t*(2.2+MG.atis*.5));if(n)n.style.left=MG.pos+'%';if(z){z.style.left=(MG.mer-MG.gen/2)+'%';z.style.width=MG.gen+'%';z.style.background='rgba(80,200,110,.55)';}}
 else{MG.pos=50+46*Math.sin(MG.t*MG.hiz*(1.6+MG.atis*.45)+MG.atis*1.7);if(z){z.style.left=(MG.pos-11)+'%';z.style.width='22%';z.style.background='rgba(210,60,40,.7)';}if(n)n.style.left='50%';}
 raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function vur(){if(!MG)return;const A=MG.tur==='atis';let puan=0;
 if(A){const d=Math.abs(MG.pos-MG.mer);puan=d<MG.gen*.18?2:d<MG.gen/2?1:0;}else{const d=Math.abs(MG.pos-50);puan=d>22?(d>34?2:1):0;}
 MG.log.push(puan);MG.atis++;if(puan)MG.isabet++;if(puan>=2)MG.tam++;if(A)MG.mer=50+rr(-30,30);
 try{if(typeof SFX!=='undefined'){puan?(SFX.davul?SFX.davul(1):0):(SFX.tok?SFX.tok():0);}}catch(e){}
 if(MG.atis>=3)return bitir();ciz();}
function bitir(){const K=S.kusatma,G=MG;ov(null);if(!K)return;let m='';
 if(G.tur==='atis'){const birim={top:7,mancinik:5,koc:3}[G.tip];const dus=G.log.reduce((a,p)=>a+(p>=2?birim*1.6:p?birim:0),0);const olu=G.log.reduce((a,p)=>a+(p?rr(2,6)*(p>=2?2:1):0),0);
  K.sur=Math.max(0,K.sur-dus);K.garnizon=Math.max(0,K.garnizon-olu);K.moral=cl(K.moral-(G.isabet*2),5,100);K.atis214=K.gun;try{kazan('muhendis',4+G.isabet*2);}catch(e){}
  m=G.isabet?`${G.isabet}/3 isabet${G.tam?` (${G.tam} tam)`:''}! Surlar %${Math.round(dus)} daha zayıfladı, ${olu} savunan düştü.`:'Üç atış da boşa gitti; surlardakiler alay etti.';
  try{K.kayit.unshift('🎯 '+m);K.kayit=K.kayit.slice(0,8);}catch(e){}S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 /* hücum: merdiven başarısı surun direncini kırar, sonra gerçek hücum */
 const s=G.log.reduce((a,p)=>a+p,0);const k=cl(s*.09,0,.5);const eski=K.sur;K.sur=Math.max(0,Math.round(K.sur*(1-k)));
 const on=s>=4?'Merdivenler tuttu, adamların burçlara çıktı!':s>=2?'Merdivenlerin bir kısmı tuttu.':'Merdivenler devrildi, okçular insafsızdı.';
 try{K.kayit.unshift('🪜 '+on);}catch(e){}
 try{yap(()=>{const r=kusEylem('hucum');return (on+(eski!==K.sur?` (sur ${Math.round(eski)} → ${Math.round(K.sur)})`:'')+(r?' '+r:''));});}catch(e){render();}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-ks2t],[data-ks2],[data-mg]');if(!t)return;ev.preventDefault();ev.stopPropagation();
 if(t.dataset.ks2t){UI.ks214=t.dataset.ks2t;render();return;}
 const a=t.dataset.ks2;if(a==='__atis')return (window.__nisan215?window.__nisan215():atisBaslat());if(a==='__koc')return window.__koc215&&window.__koc215();if(a==='__hucum')return hucumBaslat();if(a==='__gun'){try{yap(()=>{kusGun(1);return 'Bir gün bekledin. '+((S.kusatma&&S.kusatma.kayit&&S.kusatma.kayit[0])||'');});}catch(e){}return;}
 const g=t.dataset.mg;if(g==='at')return vur();if(g==='vazgec'){ov(null);return;}},true);
const css=document.createElement('style');css.textContent=`
.ks214{padding-bottom:6px}.ks214>h3{margin-bottom:4px}
.ks2sahne{position:relative;border-radius:12px;overflow:hidden;border:1px solid rgba(224,179,84,.5);margin:0 0 6px}
.ks214s{display:block;width:100%;height:auto;aspect-ratio:400/230}
.ks2st{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;padding:4px 4px 3px;background:rgba(10,6,3,.85);border-top:1px solid rgba(224,179,84,.35)}
.ks2c{text-align:center;color:#f3e2b8;line-height:1.05}.ks2c i{font-style:normal;font-size:13px}.ks2c b{display:block;font-size:15px}.ks2c small{font-size:11px;opacity:.8}
.ks2b{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.15);margin:2px 3px}.ks2b u{display:block;height:100%;border-radius:2px;text-decoration:none}
.ks2u{font-size:13px;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.05);margin:0 0 4px}.ks2u.kirmizi{background:rgba(179,38,30,.25);color:#ffb4a0;font-weight:700}
.ks2o{font-size:13px;opacity:.85;margin:0 2px 4px}.ks2l{font-size:13px;font-style:italic;opacity:.85;margin:0 2px 6px;border-left:2px solid #c9a227;padding-left:6px}
.ks2t{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:6px}.ks2t button{min-height:36px;border-radius:9px;border:1px solid rgba(224,179,84,.45);background:rgba(255,255,255,.04);color:#f3e2b8;font:inherit;font-weight:800;font-size:13px}
.ks2t button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
.ks2g{display:grid;grid-template-columns:1fr 1fr;gap:6px}.ks2g button{min-height:50px;border-radius:10px;border:1px solid rgba(224,179,84,.4);background:linear-gradient(160deg,#3a2614,#1c120a);color:#f3e2b8;font:inherit;text-align:left;padding:5px 9px}
.ks2g button b{display:block;font-size:15px}.ks2g button small{display:block;font-size:11px;opacity:.75;line-height:1.2}.ks2g button:disabled{opacity:.4}.ks2g button.exit{border-color:rgba(200,80,60,.5)}
.ks2a{animation:ks2a 1.6s ease-in-out infinite}@keyframes ks2a{50%{transform:translateY(-1px)}}
.ks2f{animation:ks2f 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}@keyframes ks2f{50%{transform:scaleX(.82) skewY(4deg)}}
.ks2k{animation:ks2k 1.3s ease-in-out infinite}@keyframes ks2k{50%{transform:translateX(8px)}}
.ks2m .kol{animation:ks2m 3s ease-in infinite;transform-box:view-box;transform-origin:78px 182px}@keyframes ks2m{0%,70%{transform:rotate(0)}80%{transform:rotate(70deg)}100%{transform:rotate(0)}}
#ks214o{position:fixed;inset:0;z-index:9800;background:rgba(6,4,2,.82);display:flex;align-items:center;justify-content:center;padding:16px}
#ks214o .k{width:100%;max-width:400px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:16px;color:#f3e2b8;text-align:center}
#ks214o h3{margin:0 0 6px;font-size:22px}#ks214o p{font-size:15px;margin:0 0 14px;opacity:.9}
.mgbar{position:relative;height:42px;border-radius:21px;background:linear-gradient(90deg,#3a2614,#5a3a1a,#3a2614);border:1px solid rgba(224,179,84,.6);overflow:hidden;margin-bottom:12px}
.mgbar .z{position:absolute;top:0;bottom:0}.mgbar .n{position:absolute;top:-2px;bottom:-2px;width:5px;margin-left:-2.5px;background:#fff6d6;box-shadow:0 0 8px #fff}
.mgs{display:flex;justify-content:center;gap:12px;margin-bottom:14px;font-size:22px}.mgs .tam{color:#ffd24a}.mgs .ok{color:#7ad48a}.mgs .x{color:#e0604a}
.mgbtn{width:100%;min-height:64px;border-radius:14px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:22px;margin-bottom:8px}
.mgbtn:active{transform:scale(.97)}.mgx{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:15px}`;document.head.appendChild(css);
})();

/* ================= ADIM 215: KUŞATMA MİNİ OYUNLARI (gerçek) =================
   🏗 Nişan al ve at (mancınık / mangonel / top): açıyı ve gücü sen ayarlarsın, rüzgâr var; taş eğri çizer.
      Surun neresine düşerse orası yıkılır; burçlara isabet savunan öldürür, alt sıraya isabet suru daha çok yıkar. Günde 3 atış.
   🪵 Koçbaşı muharebesi: İLERLE / DUR (kalkan) / VUR. Okçu yağmuru ve kızgın yağ önceden uyarır; o an kalkanı kaldır.
      Kapıya varınca vuruş ibresi tepede iken VUR. Kapı kırılırsa sur çöker; mürettebat ölürse askerin gider. Günde bir.
   Görseller (varsa): kart/kusatma/mancinik.png, top.png, koc.png, kale_saglam.webp … */
(function(){
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__ko215)return;window.__ko215=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rr=(a,b)=>a+Math.floor(R()*(b-a+1));
const IMG={};function img(ad){try{const p=window.__kusParca&&window.__kusParca(ad.replace(/\.(png|webp)$/,''));if(p)return p;}catch(e){}if(IMG[ad]!==undefined)return IMG[ad];IMG[ad]=null;const i=new Image();i.onload=()=>{IMG[ad]=i;};i.onerror=()=>{IMG[ad]=false;};i.src='kart/kusatma/'+ad;return null;}
const MOT=K=>{K.motor214=K.motor214||{};return K.motor214;};
const muh=()=>{try{return muhEf();}catch(e){return 0;}};
let G=null,raf=0;
function kapat(){cancelAnimationFrame(raf);G=null;const o=document.getElementById('ko215');if(o)o.remove();}
function kutu(h){let o=document.getElementById('ko215');if(!o){o=document.createElement('div');o.id='ko215';document.body.appendChild(o);}o.innerHTML=h;return o;}
function sfx(t){try{if(typeof SFX==='undefined')return;if(t==='at'&&SFX.boru)SFX.boru(.3);if(t==='vur'&&SFX.davul)SFX.davul(1);if(t==='tok'&&SFX.tok)SFX.tok();}catch(e){}}
function kayit(K,m){try{K.kayit.unshift(m);K.kayit=K.kayit.slice(0,8);}catch(e){}}
function askerKaybet(n){try{const O=S.ordu;let k=n;const tip=Object.keys(O).sort((a,b)=>O[b]-O[a]);for(const t of tip){if(k<=0)break;const d=Math.min(O[t],k);O[t]-=d;k-=d;if(!O[t])delete O[t];}try{orduSay();}catch(e){}}catch(e){}}

/* ============ ARKA PLAN ÇİZİMİ (ortak) ============ */
function zemin(ctx,W,H,K,duvarX,duvarH){const sur=cl(K.sur,0,100);
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1a2e');g.addColorStop(.6,'#8a4a2a');g.addColorStop(1,'#d88a3a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const bg=img(sur>66?'kale_saglam.webp':sur>30?'kale_hasarli.webp':'kale_yikik.webp');if(bg){ctx.globalAlpha=.35;ctx.drawImage(bg,0,0,W,H*.8);ctx.globalAlpha=1;}
 ctx.fillStyle='#3a2a2a';for(let i=0;i<8;i++){const x=duvarX+10+i*12,h=20+((i*37)%30);ctx.fillRect(x,H-40-duvarH-h,10,h);}
 const gz=ctx.createLinearGradient(0,H-40,0,H);gz.addColorStop(0,'#5b5a3a');gz.addColorStop(1,'#2e2a18');ctx.fillStyle=gz;ctx.fillRect(0,H-40,W,40);}

/* ============ 🏗 NİŞAN AL VE AT ============ */
const TIP={mancinik:{ad:'🏗 Mancınık',v:1,g:1,hasar:5,img:'mancinik.png'},mangonel:{ad:'🏗 Mangonel',v:.92,g:1,hasar:4,img:'mangonel.png'},top:{ad:'💣 Balyemez top',v:1.35,g:1,hasar:8,img:'top.png'}};
function nisan(){const K=S.kusatma;if(!K)return;const M=MOT(K);const tip=M.top?'top':'mancinik';
 const W=360,H=220;const dx=rr(228,262);
 G={tur:'nisan',tip,T:TIP[tip],W,H,dx,dh:62,ac:45,guc:60,atis:0,max:3,ruz:(R()*2-1)*(14-cl(muh()/60,0,8)),mermi:null,iz:[],parca:[],sonuc:[],hasarSeg:[0,0,0,0,0],ol:0,dus:0,bitti:false};
 kutu(`<div class="k"><h3>${G.T.ad} · nişan al</h3><canvas id="ko2c" width="${W*2}" height="${H*2}"></canvas>
 <div class="kr"><span>Rüzgâr <b id="ko2r"></b></span><span>Atış <b id="ko2a">0/3</b></span></div>
 <label>Açı <b id="ko2av">45°</b><input type="range" id="ko2ac" min="15" max="75" value="45"></label>
 <label>Güç <b id="ko2gv">60</b><input type="range" id="ko2gu" min="20" max="100" value="60"></label>
 <button class="ana" data-ko="at">🔥 AT!</button><button class="ince" data-ko="kapat">Bitir</button></div>`);
 const ac=document.getElementById('ko2ac'),gu=document.getElementById('ko2gu');
 ac.oninput=()=>{G.ac=+ac.value;document.getElementById('ko2av').textContent=G.ac+'°';};gu.oninput=()=>{G.guc=+gu.value;document.getElementById('ko2gv').textContent=G.guc;};
 document.getElementById('ko2r').textContent=(G.ruz>0?'→ ':'← ')+Math.abs(G.ruz).toFixed(0);
 const t0={t:performance.now()};const f=now=>{if(!G||G.tur!=='nisan')return;const dt=Math.min(.05,(now-t0.t)/1000);t0.t=now;adimN(dt);cizN();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function atN(){if(!G||G.mermi||G.atis>=G.max)return;const a=G.ac*Math.PI/180,v=(60+G.guc*1.4)*G.T.v;G.mermi={x:44,y:G.H-62,vx:Math.cos(a)*v,vy:-Math.sin(a)*v};G.iz=[];G.atis++;sfx('at');
 document.getElementById('ko2a').textContent=G.atis+'/'+G.max;}
function adimN(dt){const P=G.mermi;if(P){P.vx+=G.ruz*.45*dt;P.vy+=120*dt;P.x+=P.vx*dt;P.y+=P.vy*dt;G.iz.push([P.x,P.y]);if(G.iz.length>60)G.iz.shift();
  const zem=G.H-40,ust=zem-G.dh;
  if(P.x>=G.dx&&P.x<=G.dx+26&&P.y>=ust-10){isabet(P);G.mermi=null;}
  else if(P.y>=zem||P.x>G.W+20){G.sonuc.push(0);patla(P.x,Math.min(P.y,zem),'#8a7a5a',8);G.mermi=null;sfx('tok');sonKontrol();}}
 G.parca=G.parca.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;return p.t>0;});}
function patla(x,y,c,n){for(let i=0;i<n;i++)G.parca.push({x,y,vx:(R()*2-1)*70,vy:-R()*110,t:.6+R()*.5,c,r:1.5+R()*2.5});}
function isabet(P){const zem=G.H-40,ust=zem-G.dh;const yuk=(P.y-ust)/G.dh;/* <0: burç */const seg=cl(Math.floor((P.y-ust+10)/(G.dh+10)*5),0,4);
 let p=1;if(yuk<0.12){p=2;G.ol+=rr(6,14);}else if(yuk>0.6){p=2;}const d=G.T.hasar*(p>=2?1.5:1)*(1+cl(muh()/800,0,.5));G.dus+=d;G.hasarSeg[seg]+=1;G.sonuc.push(p);
 patla(P.x,P.y,'#c9b48a',16);patla(P.x,P.y,'#ff9a3a',6);sfx('vur');sonKontrol();}
function sonKontrol(){if(G.atis>=G.max&&!G.mermi)setTimeout(()=>{if(G&&G.tur==='nisan'&&!G.bitti)bitirN();},900);}
function cizN(){const c=document.getElementById('ko2c');if(!c)return;const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const {W,H,dx,dh}=G,K=S.kusatma;
 zemin(ctx,W,H,K,dx,dh);const zem=H-40,ust=zem-dh;
 /* sur */ctx.fillStyle='#b9a685';ctx.strokeStyle='#4a3a24';ctx.lineWidth=1;ctx.fillRect(dx,ust,26,dh);ctx.strokeRect(dx,ust,26,dh);
 for(let i=0;i<3;i++)ctx.fillRect(dx+i*9,ust-7,6,7);
 G.hasarSeg.forEach((h,i)=>{if(!h)return;const y=ust+i*dh/5;ctx.fillStyle='rgba(20,10,4,'+cl(.25*h,0,.8)+')';ctx.beginPath();ctx.moveTo(dx,y+4);ctx.lineTo(dx+10+h*3,y+dh/10);ctx.lineTo(dx,y+dh/5);ctx.fill();});
 /* savunanlar */ctx.fillStyle='#1a1208';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(dx+4+i*9,ust-10,2,0,7);ctx.fill();}
 /* alet */const im=img(G.T.img);if(im)ctx.drawImage(im,8,zem-52,60,54);else{ctx.strokeStyle='#3a2410';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(16,zem);ctx.lineTo(70,zem);ctx.moveTo(26,zem);ctx.lineTo(42,zem-28);ctx.lineTo(58,zem);ctx.stroke();
  const a=G.ac*Math.PI/180;ctx.beginPath();ctx.moveTo(42,zem-28);ctx.lineTo(42+Math.cos(a)*24,zem-28-Math.sin(a)*24);ctx.stroke();}
 /* nişan çizgisi */if(!G.mermi&&G.atis<G.max){const a=G.ac*Math.PI/180,v=(60+G.guc*1.4)*G.T.v;let x=44,y=H-62,vx=Math.cos(a)*v,vy=-Math.sin(a)*v;ctx.fillStyle='rgba(255,240,200,.6)';
  for(let i=0;i<24;i++){for(let k=0;k<4;k++){vx+=G.ruz*.45*.02;vy+=120*.02;x+=vx*.02;y+=vy*.02;}ctx.beginPath();ctx.arc(x,y,1.3,0,7);ctx.fill();}}
 /* mermi ve iz */ctx.strokeStyle='rgba(255,230,180,.5)';ctx.lineWidth=1;ctx.beginPath();G.iz.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 if(G.mermi){ctx.fillStyle=G.tip==='top'?'#222':'#6a5a4a';ctx.beginPath();ctx.arc(G.mermi.x,G.mermi.y,G.tip==='top'?2.6:3.4,0,7);ctx.fill();}
 G.parca.forEach(p=>{ctx.fillStyle=p.c;ctx.globalAlpha=cl(p.t,0,1);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});ctx.globalAlpha=1;
 /* sonuç işaretleri */ctx.font='bold 13px serif';G.sonuc.forEach((p,i)=>{ctx.fillStyle=p>=2?'#ffd24a':p?'#7ad48a':'#e0604a';ctx.fillText(p>=2?'★':p?'✓':'✗',W-60+i*18,18);});}
function bitirN(){const K=S.kusatma,g=G;g.bitti=true;kapat();if(!K)return;K.sur=Math.max(0,K.sur-g.dus);K.garnizon=Math.max(0,K.garnizon-g.ol);const is=g.sonuc.filter(x=>x).length;K.moral=cl(K.moral-is*3,5,100);K.atis214=K.gun;
 try{kazan('muhendis',4+is*3);}catch(e){}
 const m=is?`${is}/${g.max} isabet! Surlar %${Math.round(g.dus)} yıkıldı${g.ol?`, burçlarda ${g.ol} savunan düştü`:''}.`:'Taşların hepsi boşa düştü; rüzgârı hesaba katmak lazım.';
 kayit(K,'🎯 '+m);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}

/* ============ 🪵 KOÇBAŞI MUHAREBESİ ============ */
function koc(){const K=S.kusatma;if(!K)return;const W=360,H=200;
 const mur=cl(Math.round(orduSay()*.12),12,60);
 G={tur:'koc',W,H,mod:'dur',mes:0,can:100,mur,kapi:100,t:0,dalga:null,sonraki:2.2,salla:0,vur:0,parca:[],ok:[],bitti:false,log:''};
 kutu(`<div class="k"><h3>🪵 Koçbaşı</h3><canvas id="ko3c" width="${W*2}" height="${H*2}"></canvas>
 <div class="kr"><span>Mürettebat <b id="ko3m"></b></span><span>Kapı <b id="ko3k"></b></span></div><div class="ko3u" id="ko3u">Hazır. İLERLE'ye bas.</div>
 <div class="ko3b"><button data-ko="ilerle" class="ilerle">⬆ İLERLE</button><button data-ko="dur" class="dur on">🛡 DUR</button></div>
 <button class="ana" data-ko="vur" id="ko3v" disabled>💥 VUR!</button><button class="ince" data-ko="kapat">Geri çekil</button></div>`);
 const t0={t:performance.now()};const f=now=>{if(!G||G.tur!=='koc')return;const dt=Math.min(.05,(now-t0.t)/1000);t0.t=now;adimK(dt);cizK();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
function modK(m){if(!G||G.tur!=='koc')return;G.mod=m;document.querySelectorAll('#ko215 .ko3b button').forEach(b=>b.classList.toggle('on',b.dataset.ko===m));}
function adimK(dt){const K=S.kusatma;G.t+=dt;const vardi=G.mes>=100;
 if(G.mod==='ilerle'&&!vardi)G.mes=Math.min(100,G.mes+dt*14);
 G.salla+=dt*3.2;
 /* dalgalar */
 if(!G.dalga){G.sonraki-=dt;if(G.sonraki<=0){const yag=G.mes>70&&R()<.55;G.dalga={tip:yag?'yag':'ok',t:yag?1.3:1.1};}}
 else{G.dalga.t-=dt;if(G.dalga.t<=0){const korur=G.mod==='dur';const vur=G.dalga.tip==='yag'?(korur?6:rr(22,32)):(korur?2:rr(10,18));G.can=Math.max(0,G.can-vur);
   G.log=korur?(G.dalga.tip==='yag'?'Kalkanlar kızgın yağı tuttu!':'Oklar kalkanlara saplandı.'):(G.dalga.tip==='yag'?'Kızgın yağ döküldü! Adamlar yandı.':'Ok yağmuru! Kayıplar var.');
   for(let i=0;i<10;i++)G.ok.push({x:G.mes*2.2+40+R()*40,y:-10-R()*30,vy:200+R()*80,t:.7});if(!korur)sfx('tok');
   G.dalga=null;G.sonraki=1.6+R()*2.2-(G.mes/100)*.6;}}
 G.ok=G.ok.filter(o=>{o.t-=dt;o.y+=o.vy*dt;return o.t>0;});G.parca=G.parca.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;return p.t>0;});
 const u=document.getElementById('ko3u');if(u){u.textContent=G.dalga?(G.dalga.tip==='yag'?'🔥 KIZGIN YAĞ GELİYOR! DUR!':'🏹 OK YAĞMURU GELİYOR! DUR!'):(G.log||(vardi?'Kapıdasın! İbre tepede iken VUR.':'İLERLE, okçular hedef alınca DUR.'));u.className='ko3u'+(G.dalga?' uyar':'');}
 const v=document.getElementById('ko3v');if(v)v.disabled=!vardi||G.mod==='dur';
 const mm=document.getElementById('ko3m');if(mm)mm.textContent=Math.ceil(G.mur*G.can/100)+'/'+G.mur;const kk=document.getElementById('ko3k');if(kk)kk.textContent=Math.round(G.kapi)+'%';
 if(G.can<=0&&!G.bitti)bitirK(false);if(G.kapi<=0&&!G.bitti)bitirK(true);}
function vurK(){if(!G||G.tur!=='koc'||G.mes<100||G.mod==='dur')return;const s=Math.sin(G.salla);/* tepe: s≈1 */const iyi=s>.82,orta=s>.4;const d=iyi?rr(11,16):orta?rr(5,8):2;G.kapi=Math.max(0,G.kapi-d);
 for(let i=0;i<(iyi?14:6);i++)G.parca.push({x:300,y:150+R()*20,vx:-R()*60,vy:-R()*90,t:.6,c:iyi?'#e8b06a':'#8a6a4a',r:2});G.log=iyi?'💥 Tam vuruş! Kapı inledi.':orta?'Vuruş.':'Zamanlama kötü.';sfx(iyi?'vur':'tok');}
function cizK(){const c=document.getElementById('ko3c');if(!c)return;const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);const {W,H}=G,K=S.kusatma;zemin(ctx,W,H,K,286,70);
 const zem=H-40;/* sur ve kapı */ctx.fillStyle='#b9a685';ctx.fillRect(286,zem-78,74,78);ctx.strokeStyle='#4a3a24';ctx.strokeRect(286,zem-78,74,78);for(let i=0;i<6;i++)ctx.fillRect(288+i*12,zem-86,7,8);
 ctx.fillStyle=G.kapi>0?'#4a2c14':'#120804';ctx.beginPath();ctx.moveTo(296,zem);ctx.lineTo(296,zem-34);ctx.arc(312,zem-34,16,Math.PI,0);ctx.lineTo(328,zem);ctx.fill();
 if(G.kapi<70){ctx.strokeStyle='#1a0a04';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(304,zem-40);ctx.lineTo(314,zem-24);ctx.lineTo(306,zem-10);ctx.stroke();}
 if(G.kapi<35){ctx.beginPath();ctx.moveTo(320,zem-44);ctx.lineTo(312,zem-28);ctx.lineTo(322,zem-6);ctx.stroke();}
 /* savunanlar ve uyarı */ctx.fillStyle='#1a1208';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(292+i*14,zem-92,2.2,0,7);ctx.fill();}
 if(G.dalga){ctx.font='bold 22px serif';ctx.fillText(G.dalga.tip==='yag'?'🔥':'🏹',300,zem-100);}
 /* koç */const x=20+G.mes*2.2,s=G.mes>=100?Math.sin(G.salla):0;const im=img('koc.png');
 if(im)ctx.drawImage(im,x-10+s*6,zem-46,80,48);else{ctx.fillStyle='#6a4a24';ctx.strokeStyle='#2a1808';ctx.beginPath();ctx.moveTo(x,zem);ctx.lineTo(x+10,zem-28);ctx.lineTo(x+56,zem-28);ctx.lineTo(x+66,zem);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#4a2a10';ctx.fillRect(x+2+s*8,zem-18,70,6);ctx.fillStyle='#777';ctx.fillRect(x+68+s*8,zem-20,6,10);
  if(G.mod==='dur'){ctx.fillStyle='#8a6a3a';for(let i=0;i<4;i++)ctx.fillRect(x+6+i*14,zem-36,12,8);}}
 /* adamlar */ctx.fillStyle='#2a1406';const n=Math.ceil(6*G.can/100);for(let i=0;i<n;i++){ctx.beginPath();ctx.arc(x+8+i*10,zem-6,2.2,0,7);ctx.fill();}
 /* oklar */ctx.strokeStyle='#1a1208';ctx.lineWidth=1;G.ok.forEach(o=>{ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(o.x-3,o.y-8);ctx.stroke();});
 G.parca.forEach(p=>{ctx.fillStyle=p.c;ctx.globalAlpha=cl(p.t,0,1);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();});ctx.globalAlpha=1;
 /* vuruş ibresi */if(G.mes>=100){const s2=Math.sin(G.salla);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(110,10,140,10);ctx.fillStyle='rgba(80,200,110,.7)';ctx.fillRect(110+140*.91-8,10,16,10);ctx.fillStyle='#fff6d6';ctx.fillRect(110+(s2+1)/2*140-2,7,4,16);}
 /* ilerleme */ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(10,H-12,W-20,5);ctx.fillStyle='#e8c25a';ctx.fillRect(10,H-12,(W-20)*G.mes/100,5);}
function bitirK(kirdi){const K=S.kusatma,g=G;g.bitti=true;kapat();if(!K)return;const olen=Math.round(g.mur*(1-g.can/100));askerKaybet(olen);K.koc215=K.gun;let m;
 if(kirdi){const d=Math.min(K.sur,35+rr(0,10));K.sur=Math.max(0,K.sur-d);K.moral=cl(K.moral-15,5,100);m=`Kapı paramparça oldu! Surların direnci %${d} düştü, savunanların morali sarsıldı.${olen?` ${olen} adamını kaybettin.`:''}`;try{kazan('taktik',8);}catch(e){}}
 else m=g.can<=0?`Koçbaşının mürettebatı kırıldı; ${olen} adamını kaybettin. Kapı %${Math.round(g.kapi)} sağlam.`:`Geri çekildin. Kapı %${Math.round(g.kapi)} sağlam${olen?`, ${olen} adam kaybettin`:''}.`;
 if(!kirdi&&g.kapi<100){K.sur=Math.max(0,K.sur-Math.round((100-g.kapi)*.2));}
 kayit(K,'🪵 '+m);S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();}
window.__nisan215=nisan;window.__koc215=koc;
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ko]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.ko;
 if(a==='kapat'){if(G&&G.tur==='nisan'&&G.atis>0)return bitirN();if(G&&G.tur==='koc'&&(G.mes>0))return bitirK(false);return kapat();}
 if(a==='at')return atN();if(a==='ilerle'||a==='dur')return modK(a);if(a==='vur')return vurK();},true);
const css=document.createElement('style');css.textContent=`
#ko215{position:fixed;inset:0;z-index:9810;background:rgba(6,4,2,.86);display:flex;align-items:center;justify-content:center;padding:10px}
#ko215 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:12px;color:#f3e2b8;text-align:center}
#ko215 h3{margin:0 0 6px;font-size:19px}#ko215 canvas{width:100%;aspect-ratio:360/220;border-radius:10px;border:1px solid rgba(224,179,84,.45);display:block;touch-action:none}
#ko3c{aspect-ratio:360/200!important}
#ko215 .kr{display:flex;justify-content:space-between;font-size:13px;margin:6px 2px}
#ko215 label{display:flex;align-items:center;gap:8px;font-size:13px;margin:4px 0;text-align:left}#ko215 label b{width:42px}#ko215 input[type=range]{flex:1;accent-color:#c9a227;height:28px}
#ko215 .ana{width:100%;min-height:58px;border-radius:13px;border:2px solid #f0d37a;background:linear-gradient(160deg,#b3261e,#6a120c);color:#fff;font:inherit;font-weight:900;font-size:22px;margin:6px 0}
#ko215 .ana:disabled{opacity:.35}#ko215 .ana:active{transform:scale(.97)}
#ko215 .ince{background:none;border:none;color:#f3e2b8;opacity:.7;font:inherit;font-size:15px;padding:4px}
.ko3b{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}.ko3b button{min-height:52px;border-radius:12px;border:1px solid rgba(224,179,84,.5);background:rgba(255,255,255,.05);color:#f3e2b8;font:inherit;font-weight:900;font-size:17px}
.ko3b button.on{background:linear-gradient(160deg,#c9a227,#8a6a14);color:#1a1006}
.ko3u{min-height:22px;font-size:15px;font-weight:700;margin:4px 0}.ko3u.uyar{color:#ff8a6a;animation:ko3u .35s ease-in-out infinite alternate}@keyframes ko3u{to{transform:scale(1.05)}}`;document.head.appendChild(css);
})();

