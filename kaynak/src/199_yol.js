/* ================= ADIM 199: YOLUN — kökene göre görev zinciri =================
   Kullanıcı isteği: oyun baştan çok serbest bırakmasın; kökenine ve çocukluğuna göre görev versin, en az 1. nam kademesine
   (Tanınan, itibar 60) kadar oyuncuyu yönlendirsin.
   4 yol: 🕯 Sokak · ⚔ Kılıç · ⚖ Kervan · 🏛 Saray. Her yol 6 adım; her adım küçük ödül verir (akçe + itibar).
   · Üstteki hedef şeridi yolun adımını gösterir; dokununca doğrudan oraya götürür.
   · Adım bitince kart: ödül + sıradaki görev. Oyunun başında yolu anlatan giriş kartı.
   · Karakter sekmesinde "Senin yolun" kartı: adımlar, ilerleme, yolu değiştirme.
   · Hazır kayıtlarda ve zaten tanınmış (itibar ≥ 60) eski oyunlarda kendiliğinden başlamaz; karakter sekmesinden açılabilir.
   Hiçbir sistemi kilitlemez; yalnız yön gösterir. */
(function(){
if(typeof window==='undefined'||window.__yl199)return;window.__yl199=1;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const say=k=>((S.say||{})[k]||0);
const ordu=()=>{try{return Math.floor(orduSay());}catch(e){return 0;}};
const stokTop=()=>{try{return Object.entries(S.stok||{}).filter(([k])=>!!(typeof MALLAR!=='undefined'&&MALLAR[k])).reduce((a,[,v])=>a+(+v||0),0);}catch(e){return 0;}};
const sr=()=>S.sr187||{sp:0,r:0,adam:[]};
const lordMax=()=>{try{return Math.max(0,...Object.values(S.lordIliski||{}));}catch(e){return 0;}};
const kupa=()=>(S.kupalar||[]).length+Object.keys(S.turnuvaKatil||{}).length+Object.keys((S.gt239&&S.gt239.gun)||{}).length;
const git=(o)=>()=>{try{S.olay161=null;S.hikayeKart=null;if(o.dunya){S.mod='dunya';S.panel=null;UI.sekme='harita';}else{if(S.mod==='dunya'&&!S.aktif){S.mod='sehir';}UI.sekme=o.sekme||'harita';S.panel=o.panel||null;}
 if(o.ui)Object.assign(UI,o.ui);render();}catch(e){}};
/* baz: adım başlarken anlık değerler */
const BAZ=()=>({arena:(S.yol199&&S.yol199.ev.arena)||0,haydut:say('haydut'),sat:say('sat'),sehir:S.sehir,stok:stokTop(),sp:sr().sp||0,dovus:(S.beceri||{}).dovus||0,
 kupa:kupa(),atolye:(S.atolyeler||[]).length,kervan:(S.kervanlar||[]).length,kabul:Object.keys(S.kabulGun||{}).length,soz:((S.beceri||{}).siyaset||0)+((S.beceri||{}).hitabet||0)});
const YOL={
 sokak:{ik:'🕯',ad:'Sokak yolu',giris:'Sokakta büyüdün. Kimse sana bir şey vermedi; ne aldıysan kendin aldın. Bu şehrin arka sokakları seni tanır, sen de onları. Önce bir kese kes, adını duyur; sonra sokaklara hükmet.',
  A:[{m:'Arka sokaklara git',ip:'Şehir › Han ve sokaklar › Arka sokaklar',ok:B=>S.panel==='arka',go:git({panel:'arka'}),o:{para:20,itibar:5}},
     {m:'Çarşıda ilk kesesini kes',ip:'Arka sokaklar › Yankesicilik: bir kişi seç, yaklaş, kes',ok:B=>(sr().sp||0)>B.sp,go:git({panel:'arka',ui:{sy185:'cep'}}),o:{para:30,itibar:10}},
     {m:'Sokakta 6 puan daha topla',ip:'Yankesicilik, yasak dövüş, gizli işler puan verir',ok:B=>(sr().sp||0)>=B.sp+6,go:git({panel:'arka'}),o:{para:40,itibar:12}},
     {m:'Yankesici rütbesine yüksel',ip:'Sokak puanı 40 olunca rütbe gelir',ok:B=>(sr().r||0)>=1||(sr().sp||0)>=40,go:git({panel:'arka'}),o:{para:60,itibar:15}},
     {m:'Tayfana ilk adamı al',ip:'Arka sokaklar › 👥 Tayfa',ok:B=>(sr().adam||[]).length>=1,go:git({panel:'arka',ui:{sr187:'tayfa'}}),o:{para:80,itibar:15}},
     {m:'Kabadayı rütbesine yüksel',ip:'Sokak puanı 130',ok:B=>(sr().r||0)>=2||(sr().sp||0)>=130,go:git({panel:'arka'}),o:{para:150,itibar:25}}]},
 kilic:{ik:'⚔',ad:'Kılıç yolu',giris:'Avluda talim sesiyle büyüdün. Kılıç senin dilin. Önce arenada adını duyur, sonra adam topla ve yolları kesen haydutları kovala. Bir lord seni fark edene kadar durma.',
  A:[{m:'Arenada dövüş dersi al ya da dövüş',ip:'Dış mahalle › Arena',ok:B=>((S.beceri||{}).dovus||0)>=B.dovus+5,go:git({panel:'arena'}),o:{para:20,itibar:5}},
     {m:'Arenada bir rakibi yen',ip:'Arena › Dövüş: rakibin hamlesini oku',ok:B=>(S.yol199.ev.arena||0)>B.arena,go:git({panel:'arena'}),o:{para:40,itibar:10}},
     {m:'10 asker topla',ip:'Arena › Asker al (ya da köylerden)',ok:B=>ordu()>=10,go:git({panel:'arena'}),o:{para:60,itibar:10}},
     {m:'Haritada bir haydut çetesini yen',ip:'Harita › 🏴 işaretine dokun, git, saldır',ok:B=>say('haydut')>B.haydut,go:git({dunya:1}),o:{para:80,itibar:15}},
     {m:'Bir turnuvaya katıl',ip:'Arena › Turnuva',ok:B=>kupa()>B.kupa,go:git({panel:'arena'}),o:{para:60,itibar:12}},
     {m:'Bir lordun hizmetine gir',ip:'Saray › Lordun salonu › Hizmet ve asker',ok:B=>!!S.hizmet,go:git({panel:'lord'}),o:{para:120,itibar:20}}]},
 kervan:{ik:'⚖',ad:'Kervan yolu',giris:'Evde terazi, defter ve yabancı diller vardı. Sen akçenin dilini bilirsin: ucuz al, pahalı sat. Önce bir mal al, başka şehirde kârla sat; sonra atölyeler, kervanlar.',
  A:[{m:'Pazardan bir mal al',ip:'Çarşı › Pazar › bir mala dokun › Al',ok:B=>stokTop()>B.stok,go:git({panel:'pazar'}),o:{para:20,itibar:5}},
     {m:'Malı başka bir şehirde sat',ip:'Haritadan başka şehre git, Pazar › Sat',ok:B=>say('sat')>B.sat&&S.sehir!==B.sehir,go:git({dunya:1}),o:{para:40,itibar:10}},
     {m:'500 akçe biriktir',ip:'Ucuz aldığını pahalı sat',ok:B=>(S.para||0)>=500,go:git({panel:'pazar'}),o:{para:0,itibar:12}},
     {m:'Bir atölye aç',ip:'Çarşı › Atölye / dükkân',ok:B=>(S.atolyeler||[]).length>B.atolye,go:git({panel:'atolye'}),o:{para:80,itibar:15}},
     {m:'İlk kervanını yola çıkar',ip:'Çarşı › Tüccar › 🐪 Kervanlar',ok:B=>(S.kervanlar||[]).length>B.kervan,go:git({panel:'tuccar',ui:{tucSek:'kervan'}}),o:{para:100,itibar:15}},
     {m:'3.000 akçe biriktir',ip:'Atölye ve kervan geliri birikir',ok:B=>(S.para||0)>=3000,go:git({panel:'pazar'}),o:{para:0,itibar:25}}]},
 saray:{ik:'🏛',ad:'Saray yolu',giris:'Eski bir adın, tanıdık kapıların var; ama cebin boş. Saray dili senin dilin. Önce lordun huzuruna çık, gönlünü kazan, hizmetine gir; sonra kendi tımarını al.',
  A:[{m:'Lordun huzuruna çık',ip:'Saray › Lordun salonu › Huzur',ok:B=>Object.keys(S.kabulGun||{}).length>B.kabul||S.panel==='lord'&&!!S.huzur,go:git({panel:'lord'}),o:{para:20,itibar:5}},
     {m:'Bir lordla ilişkini 15\'e çıkar',ip:'Huzurda sohbet, methiye, hediye',ok:B=>lordMax()>=15,go:git({panel:'lord'}),o:{para:40,itibar:10}},
     {m:'Siyaset ve hitabetini 10 puan artır',ip:'Huzur konuşmaları, han sohbetleri, kitaplar',ok:B=>(((S.beceri||{}).siyaset||0)+((S.beceri||{}).hitabet||0))>=B.soz+10,go:git({panel:'lord'}),o:{para:40,itibar:12}},
     {m:'Bir lordun hizmetine gir',ip:'Lordun salonu › Hizmet ve asker',ok:B=>!!S.hizmet,go:git({panel:'lord'}),o:{para:80,itibar:15}},
     {m:'Bir lordla ilişkini 40\'a çıkar',ip:'Hizmet et, görev yap, hediye ver',ok:B=>lordMax()>=40,go:git({panel:'lord'}),o:{para:100,itibar:15}},
     {m:'Tımar al',ip:'Lordun salonu › Hizmet › Tımar (nam ve ilişki gerekir)',ok:B=>!!(S.hizmet&&/timar|zeamet/.test(S.hizmet.tur)),go:git({panel:'lord'}),o:{para:150,itibar:25}}]}};
function yolSec(){const k=S.koken||'';if(k==='oksuz')return 'sokak';if(k==='asker')return 'kilic';if(k==='tuccar'||k==='esnaf')return 'kervan';if(k==='dusmus'||k==='alim')return 'saray';
 const b=S.beceri||{};const p={kilic:(b.dovus||0)+(b.binicilik||0)/2+(b.taktik||0),kervan:(b.ticaret||0)+(b.zanaat||0)/2,saray:(b.siyaset||0)+(b.hitabet||0),sokak:(b.izsurme||0)};
 if(k==='koylu')p.kilic+=6;return Object.keys(p).sort((a,c)=>p[c]-p[a])[0];}
function Y(){return S.yol199;}
function baslat(k,sessiz){S.yol199={k,adim:0,baz:BAZ(),ev:{arena:0},bitti:false,giris:sessiz?1:0,son:null,t0:S.gun||0};}
function adimObj(){const y=Y();if(!y||y.bitti)return null;return YOL[y.k].A[y.adim]||null;}
let sonArena=null;
function kontrol(){if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;
 if(S.yol199===undefined){const yeni=(S.itibar||0)<60&&!S._hazir;if(yeni)baslat(yolSec(),false);else S.yol199=null;}
 const y=Y();if(!y||y.bitti)return;y.ev=y.ev||{arena:0};
 try{const top=(S.arenaLog||[])[0];if(top&&top!==sonArena){if(sonArena!==null&&/yendin|kazandın|zafer|yere serildi|ödül aldın|pes etti/i.test(top)&&!/seni yendi|seni yere/i.test(top))y.ev.arena=(y.ev.arena||0)+1;sonArena=top;}else if(sonArena===null)sonArena=top||'';}catch(e){}
 if(S.duello||S.savas||S.dal||y.son)return;
 const A=adimObj();if(!A)return;let ok=false;try{ok=A.ok(y.baz||BAZ());}catch(e){}
 if(ok){S.para=(S.para||0)+(A.o.para||0);try{itibarEkle(A.o.itibar||0);}catch(e){S.itibar=(S.itibar||0)+(A.o.itibar||0);}
  try{gunlukYaz(`🧭 ${YOL[y.k].ad}: "${A.m}" tamam.`);}catch(e){}
  y.son={m:A.m,o:A.o,i:y.adim};y.adim++;y.baz=BAZ();if(y.adim>=YOL[y.k].A.length)y.bitti=true;try{kaydet();}catch(e){}}}
/* ---- kartlar ---- */
function kart(ic){let o=document.getElementById('yl199');if(!o){o=document.createElement('div');o.id='yl199';document.body.appendChild(o);}o.innerHTML=`<div class="yl-k">${ic}</div>`;}
function kartKapat(){const o=document.getElementById('yl199');if(o)o.remove();}
function girisKart(){const y=Y(),T=YOL[y.k],A=adimObj();let kk='';try{const K=(window.KOKEN||[]).find(x=>x.k===S.koken);if(K)kk=K.ik+' '+K.ad;}catch(e){}
 kart(`<div class="yl-res yl-${y.k}"><span>${T.ik}</span></div><small>${kk?esc2(kk)+' · ':''}Senin yolun</small><b>${T.ik} ${T.ad}</b><p>${esc2(T.giris)}</p>
 <div class="yl-ilk">İlk görev: <b>${esc2(A.m)}</b><em>${esc2(A.ip)}</em></div><p class="yl-not">Tanınan olana kadar görevler seni yönlendirir. Üstteki şeride dokunursan seni görevin yerine götürür. Yolu karakter sekmesinden değiştirebilirsin.</p>
 <div class="yl-b"><button data-yl="git">${T.ik} Yola koyul</button></div>`);}
function tamamKart(){const y=Y(),T=YOL[y.k],s=y.son,A=adimObj();
 kart(`<div class="yl-res yl-${y.k} ok"><span>✔</span></div><small>${T.ik} ${T.ad} · görev ${s.i+1}/${T.A.length}</small><b>Görev tamam</b><p>${esc2(s.m)}</p>
 <div class="yl-od">${s.o.para?`<span>🪙 +${s.o.para} akçe</span>`:''}${s.o.itibar?`<span>⭐ +${s.o.itibar} itibar</span>`:''}</div>
 ${A?`<div class="yl-ilk">Sıradaki: <b>${esc2(A.m)}</b><em>${esc2(A.ip)}</em></div>`:`<div class="yl-ilk"><b>Yolu tamamladın!</b><em>Artık dünya senin; dilediğin gibi oyna.</em></div>`}
 <div class="yl-b">${A?`<button data-yl="git">➜ Görevin yerine git</button><button class="ikinci" data-yl="kapat">Sonra</button>`:`<button data-yl="kapat">Tamam</button>`}</div>`);}
const mesgul=()=>!document.body||S.duello||S.savas||S.dal||S.sohbet||S.konusma||S.hikayeKart||S.olum||S.dugun||S.parsomen||S.enc||S.yerOlay||(S.aktif&&!S.aktif.durdu)||[...document.querySelectorAll('#sy185,#sz186,#sr187,#gi188,#tk191,#sh192,#nf193,#sf194,#in195s,#hs198,#pk171,#nm170,#sinema')].some(e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');
function kartBak(){try{if(typeof S==='undefined'||!S||S.ekran!=='oyun'||document.getElementById('yl199'))return;const y=Y();if(!y)return;if(mesgul())return;
 if(!y.giris){y.giris=1;try{kaydet();}catch(e){}girisKart();return;}
 if(y.son){tamamKart();y.son=null;try{kaydet();}catch(e){}}}catch(e){}}
/* ---- hedef şeridi: yol önce gelir ---- */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__ylTmp=fab(f);try{(0,eval)(ad+'=window.__ylTmp');}catch(e){}}
bagla('aktifHedef',f=>function(){try{const A=adimObj();if(A){const y=Y();return {i:YOL[y.k].ik,m:`Yolun ${y.adim+1}/${YOL[y.k].A.length}: ${A.m}`,ip:A.ip,yol:1};}}catch(e){}return f.apply(this,arguments);});
bagla('hedefSeritHTML',f=>function(){let h=f.apply(this,arguments);try{if(adimObj()&&h)h=h.replace('class="hedefserit" data-a="sekme" data-v="defter"','class="hedefserit yl199s'+((S.itibar||0)<60?' yl-on':'')+'" data-yl="git"');}catch(e){}return h;});
bagla('render',f=>function(){try{kontrol();}catch(e){}const r=f.apply(this,arguments);try{karakterKart();}catch(e){}try{setTimeout(kartBak,40);}catch(e){}return r;});
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{kontrol();}catch(e){}return r;});
/* ---- karakter sekmesi kartı ---- */
function karakterKart(){if(typeof UI==='undefined'||UI.sekme!=='karakter'||S.panel)return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.yl-kk'))return;const y=Y();
 let h='';if(!y){h=`<div class="yl-kk"><b>🧭 Yolun yok</b><p class="note">Kökenine göre görevler istersen bir yol seç.</p><div class="yl-sec">${Object.keys(YOL).map(k=>`<button data-yl="sec" data-k="${k}">${YOL[k].ik} ${YOL[k].ad}</button>`).join('')}</div></div>`;}
 else{const T=YOL[y.k];h=`<div class="yl-kk"><b>${T.ik} ${T.ad}${y.bitti?' · tamamlandı':` · ${y.adim}/${T.A.length}`}</b>
  <div class="yl-ad">${T.A.map((a,i)=>`<p class="${i<y.adim?'ok':i===y.adim&&!y.bitti?'su':''}">${i<y.adim?'✔':i===y.adim&&!y.bitti?'➜':'·'} ${esc2(a.m)}</p>`).join('')}</div>
  <details><summary>Yolu değiştir</summary><div class="yl-sec">${Object.keys(YOL).filter(k=>k!==y.k).map(k=>`<button data-yl="sec" data-k="${k}">${YOL[k].ik} ${YOL[k].ad}</button>`).join('')}<button data-yl="birak">Yolsuz, serbest oyna</button></div></details></div>`;}
 const h3=w.querySelector('h3');if(h3)h3.insertAdjacentHTML('afterend',h);}
if(typeof document!=='undefined'&&document.body&&document.addEventListener){
 setInterval(kartBak,300);
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-yl]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();const a=b.dataset.yl;
  if(a==='git'){kartKapat();const A=adimObj();if(A)A.go();return;}
  if(a==='kapat'){kartKapat();return;}
  if(a==='sec'){baslat(b.dataset.k,false);try{kaydet();}catch(e){}render();return;}
  if(a==='birak'){S.yol199=null;S.rp229serbest=1;try{kaydet();}catch(e){}render();return;}},true);
 const st=document.createElement('style');st.textContent=`
#yl199{position:fixed;inset:0;z-index:9640;display:flex;align-items:center;justify-content:center;background:rgba(8,5,3,.8);padding:14px}
#yl199 .yl-k{width:100%;max-width:400px;max-height:92vh;overflow:hidden;background:linear-gradient(#2c1d10,#160e07);border:1.5px solid #c9a24a;border-radius:16px;padding:0 0 12px;display:flex;flex-direction:column;gap:6px;color:#f1e2c0;box-shadow:0 10px 30px rgba(0,0,0,.6)}
#yl199 .yl-k>*:not(.yl-res){margin-left:14px;margin-right:14px}
#yl199 .yl-res{height:120px;background-size:cover;background-position:center;display:flex;align-items:flex-end;justify-content:center;font-size:40px;border-bottom:1px solid rgba(201,162,74,.5)}
#yl199 .yl-res span{transform:translateY(22px);width:58px;height:58px;border-radius:50%;background:#1d1209;border:2px solid #e8c25a;display:flex;align-items:center;justify-content:center;font-size:28px}
.yl-sokak{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/arka/sokak.jpg)}.yl-kilic{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/arka/arena.jpg)}
.yl-kervan{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/mekan/pazar.jpg)}.yl-saray{background-image:linear-gradient(transparent,rgba(0,0,0,.4)),url(kart/mekan/divan.jpg)}
#yl199 small{margin-top:24px;color:#d9b866;font-size:11px;letter-spacing:.5px;text-transform:uppercase}
#yl199 b{font-size:19px;color:#f6e3b0}#yl199 p{font-size:13px;line-height:1.45;margin:0}
#yl199 .yl-ilk{background:rgba(232,194,90,.1);border:1px solid rgba(232,194,90,.45);border-radius:10px;padding:8px 10px;font-size:13px}
#yl199 .yl-ilk b{font-size:15px;display:block}#yl199 .yl-ilk em{display:block;font-style:normal;font-size:11px;opacity:.8;margin-top:2px}
#yl199 .yl-not{font-size:11px;opacity:.75}
#yl199 .yl-od{display:flex;gap:8px}#yl199 .yl-od span{background:rgba(0,0,0,.35);border:1px solid rgba(232,194,90,.4);border-radius:9px;padding:4px 10px;font-size:13px}
#yl199 .yl-b{display:flex;gap:8px;margin-top:4px}#yl199 .yl-b button{flex:1;min-height:46px;border-radius:12px;border:1.5px solid #ffd98a;background:linear-gradient(#8a2a1a,#5a1810);color:#fff3d6;font-size:15px;font-weight:700}
#yl199 .yl-b button.ikinci{flex:.6;background:rgba(0,0,0,.3);border-color:rgba(232,194,90,.5);font-weight:400}
.hedefserit.yl199s{cursor:pointer}.hedefserit.yl199s.yl-on{border-color:#e8c25a!important;box-shadow:0 0 0 1px rgba(232,194,90,.5),0 0 12px rgba(232,194,90,.35);animation:yl199p 2.4s ease-in-out infinite}
@keyframes yl199p{0%,100%{box-shadow:0 0 0 1px rgba(232,194,90,.4),0 0 6px rgba(232,194,90,.2)}50%{box-shadow:0 0 0 1px rgba(232,194,90,.8),0 0 16px rgba(232,194,90,.5)}}
.yl-kk{margin:6px 0 8px;padding:9px 10px;border-radius:12px;border:1.5px solid rgba(232,194,90,.55);background:rgba(232,194,90,.07)}
.yl-kk>b{font-size:15px;color:#f6e3b0}.yl-ad p{margin:3px 0;font-size:13px;opacity:.7}.yl-ad p.ok{opacity:.55;text-decoration:line-through}.yl-ad p.su{opacity:1;color:#ffd98a;font-weight:700}
.yl-sec{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.yl-sec button{min-height:40px;border-radius:10px;border:1px solid rgba(232,194,90,.6);background:rgba(0,0,0,.3);color:#f1e2c0;font-size:13px}
.yl-kk summary{font-size:13px;margin-top:6px;color:#d9b866}`;document.head.appendChild(st);}
window.__yl199={YOL,yolSec,baslat,kontrol,adimObj};
})();
/* köken seçimi: her ailenin yolu düğmede */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='.chip.kd200 em{display:block;font-style:normal;font-size:13px;color:#e8c25a;margin:2px 0 1px;font-weight:700}.chip.kd200.on em{color:#5a2408}';document.head.appendChild(st);})();
