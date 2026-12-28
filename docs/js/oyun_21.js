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
const yol=(k,o)=>({k,git:()=>window.__yl199.git(o)(),btn:`<button class="chip" data-sd203="ipgit" data-k="${k}">Git ›</button>`});
function ipuclari(){const L=[];try{
 if(!evli()&&(S.itibar||0)>=60)L.push({ik:'💍',...yol('evlen',{panel:'han',ui:{hanSek:'kisi'}}),b:'İpucu',ipucu:1,m:'Ev al ve evlen: aile, harem ve çocuklar açılır.',ip:'Han › Kişiler ya da tanıştığın biriyle gönül ilişkisi.'});
 if((S.asker&&S.asker.sayi||0)>=30)L.push({ik:'🚩',b:'İpucu',ipucu:1,m:'Savaş çıkınca beyler ortak sefer toplar; katılabilirsin.',ip:'Haritada ordu toplanan şehre git.'});
 if((S.para||0)>=3000)L.push({ik:'🏦',...yol('faiz',{panel:'banka'}),b:'İpucu',ipucu:1,m:'Bankada “Tefecilik” bölümünden lordlara faizle borç ver.',ip:'Şehir › Banka › Tefecilik.'});
 const A=window.__at203?window.__at203():null;if(A&&A.k==='yabu'&&(S.para||0)>=450)L.push({ik:'🐎',...yol('at',{panel:'pazar'}),b:'İpucu',ipucu:1,m:'İyi bir at yolu kısaltır, haydutlardan kaçırır.',ip:'Ticaret › At pazarı.'});
 if(!(S.kervanlar||[]).length&&(S.para||0)>=1500)L.push({ik:'🐪',...yol('kervan',{panel:'tuccar',ui:{tucSek:'kervan'}}),b:'İpucu',ipucu:1,m:'Kervan kur: mallar sen yokken de taşınır.',ip:'Ticaret › Tüccar › Kervanlar.'});
}catch(e){}const g=Math.floor((S.gun||0)/7);return L.length>2?[L[g%L.length],L[(g+1)%L.length]]:L;}
/* ---- rüya hedefinin kısa adı, şartları ve öteki yolları (Görevler kartı) ---- */
window.__ruyaDurum=function(H){try{const i=HIKAYE.indexOf(H),I=window.__yl199.iler,sehir=mulkler().length,sr=window.__sr187,RT=sr&&sr.RT||[],r=rutbe();
 const rt=n=>[r>=n,(RT[n]?RT[n].ad:n+'.')+' rütbesi'],lord=n=>I('Lordla ilişki',enIyiLord(),n),srv=n=>I('Servet',sv(),n),sh=n=>I('Şehir',sehir,n);
 const D=[{ip:'Haritada bir şehrin kapısından “Kuşat”.',st:[[nam()>=2,'Nam '+NAM[2].ad],I('Asker',orduSay(),50)],ya:[srv(20000),rt(3),lord(60)]},
  {st:[[evli(),'Evlen'],[cocuk(),'Çocuk']]},{st:[sh(3),[!!S.devlet,'Devlet ilanı']],ya:[srv(60000),rt(4)]},{st:[lord(70)]},
  {m:'Bir başkenti fethet',ip:'Büyük şehirler başkenttir.',ya:[lord(90)]},{st:[srv(150000)]},{st:[sh(12)]},{st:[I('İtibar',S.itibar,5000)]},{st:[sh(22)]}][i];
 if(!D)return null;const tamam=H.kos?H.kos():!!(H.alt&&H.alt());
 return Object.assign({m:H.hedef.replace(/ \(.*$/,'').replace(/\.$/,'')},D,tamam?{ip:'Şart tamam: bir gece uyu, rüya gerisini söyler.'}:{});}catch(e){return null;}};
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
 savasBaslat({ad:`${KUL_AD[p.kul]||'Yabancı'} kervan muhafızları`,sayi:p.sayi});
 if(S.savas)S.savas.bl207={kv:id,yuk:p.yuk,sayi:p.sayi};render();}
bagla('savasBitir',f=>function(s){const sv=S.savas,para0=S.para||0;const r=f.apply(this,arguments);try{
 if(sv&&sv.bl207){const K=sv.bl207;const D=S.npc169;
  if(s==='zafer'){if(D)D.kv=D.kv.filter(x=>x.id!==K.kv);const g=MAL[K.yuk];const n=Math.max(4,Math.round(K.sayi*1.5));const ek=Math.round(K.sayi*25);
   if(g&&typeof MALLAR!=='undefined'&&MALLAR[g]){S.stok[g]=(S.stok[g]||0)+n;sv.kayit.push(`🐪 Kervanın yükü senin: ${n} ${MALLAR[g].br||''} ${MALLAR[g].ad.toLocaleLowerCase('tr')} ve ${ek} akçe.`);}else sv.kayit.push(`🐪 Kervanın sandıklarından ${ek} akçe çıktı.`);
   S.para+=ek;try{halkGonulEkle&&halkGonulEkle(S.sehir,-2);}catch(e){}}}
 if(sv&&sv.bl207o&&s==='zafer'){const D=S.npc169;if(D)D.or=D.or.filter(x=>x.id!==sv.bl207o.or);try{itibarEkle(25);}catch(e){}sv.kayit.push(`⚑ ${sv.bl207o.lord||'Düşman'} ordusu dağıldı; namın bütün ülkeye yayıldı.`);}
 /* ---------- 2) ESİR DÜŞMEK ---------- */
 if(sv&&!sv.kus&&!S.esir207&&(s==='yenilgi'||(s==='bozgun'&&R()<.35))){/* bozgun ve yenilgi kesesini zaten yağmaladı: esir düşünce ikinci kez alınmaz */const alindi=para0-(S.para||0),kayip=alindi>0?alindi:Math.round((S.para||0)*.25);if(alindi<=0)S.para-=kayip;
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
 return `<div class="es207" data-g94="devriye"><h3>🧭 Devriyeye gönder</h3><p>Bir yoldaşına asker ver; yolları haydutlardan temizlesin. 7–12 gün sonra ganimetle ya da kayıpla döner.</p>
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
try{new MutationObserver(()=>{if(window.__av97)return;/* saldırmak için peşine düşülür: oyun_97 */const k=document.getElementById('np169k');if(!k||k.querySelector('[data-bl="soy"]'))return;const sel=k.querySelector('[data-np2="selam"]');if(sel&&!k.querySelector('[data-bl="saldir"]')){const D=S.npc169;const p=D&&D.or.find(x=>x.id===sel.dataset.id);if(p&&savasta(p.kul)){const b=document.createElement('button');b.dataset.bl='saldir';b.dataset.id=p.id;b.className='bl207b';b.textContent=asker()<20?'⚔ Saldır (en az 20 asker)':'⚔ Düşman ordusuna saldır';if(asker()<20)b.disabled=true;sel.after(b);}}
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
  if(D.d==='savas'&&S.gun-(D.teklif208||-99)>=45&&(window.__yr99?window.__yr99.teklif(k,D):S.gun-(D.bas||0)>=60)){D.teklif208=S.gun;const sk=D.skor||0;
   const tk=window.__yr99&&window.__yr99.o(k)>=100,tip=sk>=70?'sehir':sk>=30||tk?'haracAl':sk<=-20?'haracVer':'esit';kartEkle({tip:'baris',k,y:tip,gun:S.gun});}});}
/* pazarlıkta zar yok: karşı taraf ne kadar yorgunsa o kadar az söz yeter */
const hit=()=>Math.floor((S.beceri||{}).hitabet||0),ger=(k,t)=>window.__yr99?window.__yr99.gerek(k,t):60;
function barisHTML(c){const k=c.k,D=diplo(k),A=ad(k),L=mulk();const har=Math.max(40,Math.round(L.length*35));
 if(c.tip==='ilan')return {b:`⚔ ${esc(A)} savaş açtı`,m:`Elçi kapıya bir mızrak saplayıp gitti. ${esc(A)} senin hızla büyümenden korkuyor. Sınır şehirlerini koru.`,s:[['Anlaşıldı','tamam']]};
 const T={sehir:`Savaşı kaybettiklerini biliyorlar. Barış karşılığında bir şehirlerini bırakmayı, üstüne haftalık ${har} akçe haraç ödemeyi teklif ediyorlar.`,
  haracAl:`Savaş onlar için kötü gidiyor. Barış için haftalık ${har} akçe haraç ödemeyi öneriyorlar.`,
  esit:'İki taraf da yoruldu. Hiçbir şey ödemeden barış öneriyorlar.',
  haracVer:`Savaş senin için kötü gidiyor. Barış için senden haftalık ${har} akçe haraç istiyorlar.`}[c.y];
 const s=[['🕊 Kabul et','kabul']];if(c.y!=='haracVer'&&c.y!=='esit')s.push([`🗣 Daha fazlasını iste · hitabet ${ger(k,'fazla')} ister, sende ${hit()}`,'fazla']);else if(c.y==='haracVer')s.push([`🗣 Haracı indir · hitabet ${ger(k,'indir')} ister, sende ${hit()}`,'indir']);s.push(['⚔ Reddet, savaş sürsün','ret']);
 return {b:`🕊 ${esc(A)} elçisi: barış`,m:T,s};}
function barisSec(c,k){const D=diplo(c.k),A=ad(c.k),L=mulk();let har=Math.max(40,Math.round(L.length*35));
 if(k==='ret'){D.il=Math.max(-100,D.il-5);return `${A} elçisini geri gönderdin. Savaş sürüyor.`;}
 if(k==='fazla'){if(hit()>=ger(c.k,'fazla')){har=Math.round(har*1.6);try{kazan('hitabet',6);}catch(e){}}else{D.il=Math.max(-100,D.il-8);return `Elçi bu küstahlığa kızdı ve döndü. Savaş sürüyor.`;}}
 if(k==='indir'){if(hit()>=ger(c.k,'indir')){har=Math.round(har*.5);try{kazan('hitabet',6);}catch(e){}}}
 D.d='ateskes';D.ateskeBit=S.gun+120;D.bas=S.gun;D.il=cl(D.il+15,-100,100);
 let ek='';
 if(c.y==='sehir'){D.haraci=har;D.haraciBit=S.gun+240;let cs=[];try{cs=Object.keys(CITIES).filter(x=>sahipOf(x)===c.k).sort((a,b)=>(CITY_EK[a].b||1)-(CITY_EK[b].b||1));}catch(e){}
  if(cs.length>1){const x=cs[0];const a0=orduSay();try{fethet(x);D.d='ateskes';D.haraci=har;D.haraciBit=S.gun+240;const g=a0-orduSay();ek=` ${CITIES[x].ad} artık senin.${g>0?` ${g} askerini oraya garnizon bıraktın.`:''}`;}catch(e){}}}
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
 return `Köy alevler içinde kaldı. ${n} ${MALLAR[g]?MALLAR[g].ad.toLocaleLowerCase('tr'):'mal'} ve ${p} akçe topladın. ${CITIES[c].ad} lordu ve halkı bunu unutmayacak; ${CITIES[c].ad} pazarında ${MALLAR[g]?MALLAR[g].ad.toLocaleLowerCase('tr'):'mal'} kıtlığı başladı.`;});

/* ---------- 3) YOLDAŞ İSTEKLERİ ---------- */
function yoldasAy(){const Y=(S.yoldas||[]).filter(y=>!y.ozel&&!y.es);if(!Y.length||R()>.35)return;const y=Y[Math.floor(R()*Y.length)];y.sad=y.sad==null?60:y.sad;
 const L=mulk();const tipler=['ucret','ucret','ayril'];if(!y.evli)tipler.push('evlen');if(L.length&&!y.timar)tipler.push('timar');if(y.sad<35)tipler.push('ayril','ayril');
 kartEkle({tip:'yoldas',y:y.ad,k:tipler[Math.floor(R()*tipler.length)],gun:S.gun});}
function yoldasHTML(c){const y=(S.yoldas||[]).find(x=>x.ad===c.y);if(!y)return null;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const T={ucret:[`${esc(y.ad)} çadırına geldi:`,`“Yıllardır yanındayım. Ücretimi artırmanın vakti geldi.”`,[[`💰 Artır (günde +${Math.max(1,Math.round((y.ucret||1)*.3))})`,'evet'],['🗣 İkna et, bekle','ikna'],['❌ Reddet','hayir']]],
  ayril:[`${esc(y.ad)} heybesini toplamış:`,`“Bu yol bana göre değil. Ayrılmak istiyorum.”`,[['🗣 Kalması için konuş','ikna'],[`💰 ${u*3} akçe ver, kalsın`,'para'],['👋 Bırak gitsin','hayir']]],
  evlen:[`${esc(y.ad)} utana sıkıla yanına geldi:`,`“Bir köyde gönlümü birine kaptırdım. Düğün için izin ve biraz yardım…”`,[[`💍 ${u*4} akçe düğün hediyesi`,'evet'],['🙂 İzin ver, hediye yok','izin'],['❌ İzin verme','hayir']]],
  timar:[`${esc(y.ad)} sana bir dilekçe uzattı:`,`“Sana sadık kaldım. Bir köyün tımarını bana verir misin?”`,[[`🌾 Tımar ver (ayda ${u*2} akçe gelirden vazgeç)`,'evet'],['🗣 “Zamanı gelince”','ikna'],['❌ Reddet','hayir']]]}[c.k];
 return {b:'🛡 Yoldaşın bir şey istiyor',m:T[0]+' '+T[1],s:T[2]};}
function yoldasSec(c,k){const i=(S.yoldas||[]).findIndex(x=>x.ad===c.y);if(i<0)return null;const y=S.yoldas[i];y.sad=y.sad==null?60:y.sad;const u=Math.max(1,Math.round((y.ucret||1)*30));
 const ikna=()=>(S.beceri.hitabet||0)/800+y.sad/200>R();const git=()=>{S.yoldas.splice(i,1);if(y.timar)S.tm208=Math.max(0,(S.tm208||0)-(+y.timar>1?+y.timar:u*2));try{gunlukYaz(`👋 ${y.ad} yanından ayrıldı.`);}catch(e){}return `${y.ad} yanından ayrıldı.`;};
 if(c.k==='ucret'){if(k==='evet'){y.ucret=(y.ucret||1)*1.3;y.sad=cl(y.sad+15,0,100);return `${y.ad} memnun; sana daha sadık.`;}if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+3,0,100);return `${y.ad} şimdilik bekleyecek.`;}y.sad-=15;return `${y.ad} kırıldı.`;}y.sad-=25;if(y.sad<20)return git();return `${y.ad} sustu ama gözlerinde bir kırgınlık var.`;}
 if(c.k==='ayril'){if(k==='ikna'){if(ikna()){y.sad=cl(y.sad+20,0,100);return `${y.ad} kalmaya karar verdi.`;}return git();}if(k==='para'){if(S.para<u*3)return git();S.para-=u*3;y.sad=cl(y.sad+25,0,100);return `${y.ad} keseyi aldı, kalıyor.`;}return git();}
 if(c.k==='evlen'){if(k==='evet'){if(S.para<u*4)return 'Kesende o kadar akçe yok; düğün ertelendi.';S.para-=u*4;y.sad=cl(y.sad+30,0,100);y.evli=true;return `${y.ad} evlendi; düğünde senin adına kadeh kaldırdılar.`;}if(k==='izin'){y.sad=cl(y.sad+8,0,100);y.evli=true;return `${y.ad} evlendi.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} yüzünü çevirdi.`;}
 if(c.k==='timar'){if(k==='evet'){y.timar=u*2;y.sad=100;S.tm208=(S.tm208||0)+u*2;return `${y.ad} artık bir tımar sahibi. Ömür boyu sana bağlı.`;}if(k==='ikna'){if(ikna())return `${y.ad} sabredecek.`;y.sad-=15;return `${y.ad} hayal kırıklığına uğradı.`;}y.sad-=30;if(y.sad<25)return git();return `${y.ad} kırıldı.`;}}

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
/* "Zindana at" düğmesi kaldırıldı (Ömer, 25 Aralık), geri eklenmez; zindan yalnız esir lordlar içindir */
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
  else ov(`<div class="k" data-g94="${esc(c.tip==='yoldas'?`yoldas:${c.k}:${c.y}`:c.tip==='fidye'?`fidye:${c.k}:${c.y}`:`${c.tip}::${c.k||''}`)}"><h3>${K.b}</h3><p>${K.m}</p><div class="b">${K.s.map(([t,k])=>`<button data-b8="${k}">${t}</button>`).join('')}</div></div>`);}else ov(null);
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
 }S.ih209.a=ADIM.length;/* ilk hedefler kaldırıldı */return S.ih209;}
function ilerle(){const X=I();while(X.a<ADIM.length&&ADIM[X.a].ok(X)){X.a++;if(X.a===2)X.p0=Math.min(X.p0,S.para);X.n0=Math.min(X.n0,S.itibar||0);
 try{toast(X.a<ADIM.length?'🎯 Aferin! Sıradaki hedef: '+ADIM[X.a].m:'🎯 İlk hedefler bitti. Dünya artık senin.');}catch(e){}}
 return X.a<ADIM.length?ADIM[X.a]:null;}
window.__ih209f={ilerle,ADIM,aktif:()=>S&&S.ih209&&S.ih209.a<ADIM.length};
window.__ih209g=function(){try{const A=ilerle();if(!A)return null;const X=I();return {ik:'🎯',b:`İlk hedef · ${X.a+1}/${ADIM.length}`,m:A.i+' '+A.m,ip:A.ip};}catch(e){return null;}};
bagla('hedefSeritHTML',f=>function(){try{const A=ilerle();if(A){const X=I();X.gt=X.gt||{};if(!X.gt[X.a])X.gt[X.a]=Date.now();if(Date.now()-X.gt[X.a]>75000)return f.apply(this,arguments);return `<div class="hedefserit ih209"><b>🎯 İlk hedef ${X.a+1}/${ADIM.length}</b> ${A.i} ${A.m}<small>${A.ip}</small></div>`;}}catch(e){}return f.apply(this,arguments);});
/* ilk günlerde rastgele kartları ertele */
bagla('gunIsle',f=>function(){const yeni=(S.gun||0)<10;const k=yeni?(S.kart208||[]).slice():null;const r=f.apply(this,arguments);
 try{if(yeni){if(S.kart208&&S.kart208.length>k.length)S.kart208=k;}}catch(e){}return r;});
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
   son:(k)=>{let ek='';if(k==='para')S.para-=60;else if(R()>sans('ticaret')){ek=S.para>=100?'Sarraf ikna olmadı; 100 akçe ödedin. ':'Sarraf ikna olmadı; kesendekini verdin. ';S.para=Math.max(0,S.para-100);}else{try{kazan('ticaret',6);}catch(e){}}
    return {m:ek+`Bir iz daha kaldı: hâkimi öldüren zehir. ${ekTR(CA(ST().olum.v.ev),'in')} arka sokaklarındaki yaşlı aktar o zehri kime sattığını hatırlayabilir.`,ileri:1,hedef:ST().olum.v.ev};}},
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
   son:(k)=>{let ek='';const st=ST().hazine;if(k==='para')S.para-=200;else{if(R()<sans('zanaat')){try{kazan('zanaat',10);}catch(e){}}else{S.para=Math.max(0,S.para-120);ek='İlk döküm çatladı, demirin parası boşa gitti. ';}}
    st.v.c4=st.v.c1;return {m:ek+`Çan hazır. Kadırga ${CA(st.v.c4)} açıklarında yatıyor; şehir kapısından kıyıya inmelisin.`,ileri:1,hedef:st.v.c4};}},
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
 L.push({ik:s.ik,b:`Sır · ${s.ad} · ${st.a+1}/${s.adim.length}`,m:`${CA(st.c)} · ${MEK[A.p]||A.p}`,ip:A.ipucu+(kal?` (${kal} gün sonra)`:''),btn:CITIES[st.c]&&st.c!==S.sehir?`<button class="chip" data-sd203="sehirgit" data-c="${st.c}">🗺 Haritada</button>`:''});});}catch(e){}return L;};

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
  yaz(`${s.ik} Yeni bir sır: ${s.ad}`);/* tırnak yok: tırnaklı söz konuşma sanılıp cümleden koparılıyordu */return `${s.ik} Yeni bir sır: ${s.ad}. İlk iz ${ekTR(CA(st.c),'de')}, ${(MEK[s.adim[0].p]||s.adim[0].p).toLowerCase()} tarafında. Görevler listende yazıyor; acele yok, yolun düştüğünde uğra.`;}
 const A=s.adim[st0.a];const r=A.son(k,st0.v)||{m:''};
 if(r.ileri){st0.a++;if(r.hedef)st0.hedef=r.hedef;if(st0.a>=s.adim.length){st0.bitti=1;S.sr210son=S.gun;yaz(`${s.ik} Sır çözüldü: ${s.ad}`);return r.m+`\n\n✅ Sır tamamlandı: ${s.ad}.`;}hedefKur(s,st0);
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
 /* yeni sır, haber kartının üstüne binmez ve son olaydan sonra nefes aldırır; süren iz beklemez */
 if(!B||S.dv67||B.giris&&!SIMDI&&window.__yt78&&!window.__yt78.izin(15)){SIMDI=null;ov(null);}
 else{SIMDI=B;const s=B.s;let b,m,ss;if(B.giris){b=s.giris.b;m=s.giris.m();ss=typeof s.giris.s==='function'?s.giris.s():s.giris.s;}else{b=B.A.b;m=B.A.m();ss=B.A.s();}
  ov(`<div class="k" data-g94="sir:${B.giris?(S.panel||'kapi'):B.A.p}"><small>${s.ik} SIR · ${esc(s.ad.toLocaleUpperCase('tr'))}${B.giris?'':` · ${B.st.a+1}/${s.adim.length}`}</small><h3>${esc(b)}</h3><p>${esc(m)}</p><div class="b">${ss.map(([t,k,d])=>`<button data-sr="${k}" ${d?'disabled':''}>${esc(t)}</button>`).join('')}</div></div>`);}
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
 const n=(window.__gorev203?window.__gorev203():[]).filter(g=>!g.ipucu&&!g.ufuk).length;let b=document.getElementById('gd213');
 if(!b){b=document.createElement('button');b.id='gd213';b.dataset.sd203='gorev';b.setAttribute('aria-label','Görevler');tbb.insertBefore(b,tbb.firstChild);}
 const h=`📋${n?`<i>${n}</i>`:''}`;if(b.innerHTML!==h)b.innerHTML=h;}catch(e){}}
const _r=render;render=function(){const x=_r.apply(this,arguments);uygula();return x;};
})();

/* ================= ADIM 214: KURULAN KUŞATMA ALETLERİ =================
   Yapılan koçbaşı, mancınık ve top K.motor214'te durur. Ekran ve oyunlar oyun_45/46/47'dedir. */
(function(){
if(typeof window==='undefined'||window.__ks214)return;window.__ks214=1;
try{const _e=kusEylem;kusEylem=function(k){const K=S.kusatma,say=()=>(S.stok.kereste||0)+(S.stok.demir||0)+(S.stok.komur||0),ke=say();const r=_e.apply(this,arguments);
 try{if(K&&['koc','mancinik','top'].includes(k)&&say()<ke){K.motor214=K.motor214||{};K.motor214[k]=1;}}catch(e){}return r;};}catch(e){}
})();

