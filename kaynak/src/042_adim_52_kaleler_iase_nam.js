/* ================= ADIM 52: KALELER, İAŞE, NAM ================= */
SKILLS.push({k:'iase',ad:'İaşe'});
const KALE_TUR={
 hisar:{ad:'Hisar',ek:'Kalesi',ik:'🏰',baslik:'Hisar garnizonu',not:'Sınır hisarları ağır piyadenin ocağıdır: köylerin gençleri burada nöbet tutup silah çalışır. Her gün kapıdan yeni delikanlılar gelir.',
  birim:[['acemi',12,5],['azap',3,2]],gorev:{ad:'🛡 Kale nöbeti tut',not:'Surlarda bir gün; dövüş +, lord ilişkisi +3, nam; hisara yeni gençler yazılır.',beceri:'dovus'},
  hik:'Surlarda nöbetçiler, avluda kılıç talimi yapan gençler. Muhafız ağası seni kapıda karşıladı.'},
 derbent:{ad:'Derbent',ek:'Derbendi',ik:'🗼',baslik:'Derbent askerleri',not:'Yol boylarındaki derbent kaleleri kervanları korur; burada okçu yetişir. Kervan malı da doğrudan, ucuza alınır.',
  birim:[['okcu',6,3],['acemi',6,2]],gorev:{ad:'🧭 Yol devriyesi çık',not:'Bir gün yol boyu devriye; iz sürme +, lord ilişkisi +3, nam; derbende yeni okçu adayları yazılır.',beceri:'izsurme'},mal:true,
  hik:'Yol üstünde kuleli bir geçit. Derbend ağası, geçen kervanların harç defterini bir kenara bırakıp seni selamladı.'},
 konak:{ad:'Atlı konak',ek:'Konağı',ik:'🐎',baslik:'Atlı bölüğü',not:'Atlı konaklar hafif süvarinin yurdudur: atlar burada beslenir, akıncılar burada yetişir. Süvari pahalıdır ama kanat taktiği için şarttır.',
  birim:[['akinci',4,2],['acemi',4,2]],gorev:{ad:'🐎 Atlı talimine katıl',not:'Bir gün at üstü talim; binicilik +, lord ilişkisi +3, nam; konağa yeni binicilik adayları yazılır.',beceri:'binicilik'},
  hik:'Geniş bir ahır avlusu, kişneyen atlar. Atbaşı seni kamçısını çalıp selamladı.'}};
(function(){const L=['hisar','derbent','konak'];Object.values(YER).forEach(Y=>{if(Y.tur!=='koy')return;Y.kale=L[Y.i%3];Y.koyAd=Y.koyAd||Y.ad;Y.ad=Y.koyAd+' '+KALE_TUR[Y.kale].ek;});})();
YER_IK.koy='🏰';YER_TUR_AD.koy='Kale';
function kaleMx(Y,t,bz,pb){const b=CITY_EK[Y.c].b,il=(S.lordIliski[Y.c]||0);return Math.max(2,Math.round(bz+b*pb-(S.korku||0)/8+(t==='acemi'||t==='okcu'||t==='akinci'?il/10:il/25)));}
function kaleHavuz(Y){S.kaleHavuz=S.kaleHavuz||{};const T=KALE_TUR[Y.kale],kul=SEHIR_KULTUR(Y.c);let H=S.kaleHavuz[Y.id];
 if(!H){H=S.kaleHavuz[Y.id]={gun:S.gun,p:{},e:2};T.birim.forEach(([t,bz,pb])=>{H.p[tk(t,kul)]=kaleMx(Y,t,bz,pb);});}
 const g=S.gun-H.gun;if(g>0){T.birim.forEach(([t,bz,pb])=>{const k=tk(t,kul),mx=kaleMx(Y,t,bz,pb);H.p[k]=Math.min(mx,(H.p[k]||0)+mx/8*g);});H.e=Math.min(6,(H.e||0)+g*2);H.gun=S.gun;}return H;}
function kaleBirim(Y,t){return Math.max(3,Math.round(birimUcret(t)*0.85));}
koyHavuz=kaleHavuz;
koyHTML=function(){const O=S.yerOlay,Y=YER[O.id],c=Y.c,kul=SEHIR_KULTUR(c),T=KALE_TUR[Y.kale],H=kaleHavuz(Y),bos=cap()-orduSay(),M=MALLAR[Y.g];
 const f=Math.ceil(alis1(c,Y.g)*0.6),geri=gunNokta(Y,CITIES[c]);let el='';
 if(Y.elit&&Y.kale==='hisar'){const E=ASKERLER[ELIT[Y.elit][0][0]],eu=E.pesin,en=H.e;el=`<div class="sec elitsec"><h4>🌟 Seçkin ocak</h4><p class="note">Bu hisar ${ekle(CITIES[c].ad,'in')} seçkin askerlerini yetiştirir. Günde 2 aday çıkar (en çok 6 birikir). Pahalıdırlar ama iki üç acemiye bedeldirler: ${ELIT[Y.elit].map(x=>x[1]).join(' → ')}.</p>
  <table><tr><td>${E.ik} <b>${E.ad}</b><br><span class="note">${SINIFAD[E.sinif]} · güç ${E.guc} · günde ${E.ucret} akçe</span></td><td class="r note">${en} aday<br>${eu} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="elit1" ${en>0&&bos>0&&S.para>=eu?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="elit2" ${en>1&&bos>1&&S.para>=eu*2?'':'disabled'}>2</button></td></tr></table></div>`;}
 const satir=Object.keys(H.p).map(t=>{const A=ASKERLER[t],n=Math.floor(H.p[t]),u=kaleBirim(Y,t),ok=n>0&&bos>0&&S.para>=u;return `<tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe</span></td><td class="r note">${n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="tp|${t}|1" ${ok?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="tp|${t}|5" ${ok?'':'disabled'}>5</button><button class="mini" data-a="yerSec" data-k="tp|${t}|99" ${ok?'':'disabled'}>Hepsi</button></td></tr>`;}).join('');
 const gk=(S.koyYardim||{})[Y.id]!=null&&S.gun-(S.koyYardim||{})[Y.id]<14;
 return `<div class="win"><h3>${T.ik} ${Y.ad}</h3><div class="loc">📍 ${CITIES[c].ad} çevresi · ${T.ad}${T.mal?' · '+M.ad.toLowerCase()+' geçer':''}</div>${scene('kapi')}
 <div class="tx"><p>${T.hik}</p></div>${sonHTML()}
 <div class="sec"><h4>🛡 ${T.baslik}</h4><p class="note">${T.not} Hazır ${Object.keys(H.p).reduce((a,t)=>a+Math.floor(H.p[t]),0)} kişi var; havuz birkaç günde dolar, lordla ilişkin arttıkça kale daha çok asker verir. Ordunda ${bos} yer var.</p><table>${satir}</table></div>${el}
 <div class="chips">${T.mal?`<button class="chip" data-a="yerSec" data-k="mal" ${S.para>=f*5?'':'disabled'}>${ik(Y.g)} 5 ${M.ad.toLowerCase()} al · ${f*5} akçe<small>Kervan harcından, şehirden %40 ucuz.</small></button>`:''}
 <button class="chip" data-a="yerSec" data-k="yardim" ${gk?'disabled':''}>${T.gorev.ad} · 1 gün<small>${T.gorev.not} İki haftada bir.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">🧭 Yola devam · ${ekle(CITIES[c].ad,'ye')} ${geri} gün</button></div></div>`;};
koySec=function(k){const O=S.yerOlay,Y=YER[O.id],c=Y.c,H=kaleHavuz(Y),a=S.aktif,T=KALE_TUR[Y.kale];
 if(k==='devam'){S.yerOlay=null;if(a)a.durdu=false;return null;}
 if(k.startsWith('tp|')){const [,t,ns]=k.split('|');if(H.p[t]==null)return null;const u=kaleBirim(Y,t);let n=Math.min(+ns,Math.floor(H.p[t]),cap()-orduSay(),Math.floor(S.para/u));if(n<=0)return null;S.para-=n*u;H.p[t]-=n;askerEkle(t,n);return `${ekle(Y.ad,'den')} ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${n*u} akçe).`;}
 if(k.startsWith('elit')){const E=ELIT[Y.elit][0][0],A=ASKERLER[E];let n=k==='elit2'?2:1;n=Math.min(n,H.e,cap()-orduSay(),Math.floor(S.para/A.pesin));if(n<=0)return null;S.para-=n*A.pesin;H.e-=n;askerEkle(E,n);return `${n} ${A.ad} sancağına katıldı (${n*A.pesin} akçe).`;}
 if(k==='mal'&&T.mal){const f=Math.ceil(alis1(c,Y.g)*0.6)*5;if(S.para<f)return null;S.para-=f;S.stok[Y.g]=(S.stok[Y.g]||0)+5;maliyetEkle(Y.g,5,f);return `Kervan harcından 5 ${MALLAR[Y.g].ad.toLowerCase()} aldın (${f} akçe).`;}
 if(k==='yardim'){S.koyYardim=S.koyYardim||{};if(S.koyYardim[Y.id]!=null&&S.gun-S.koyYardim[Y.id]<14)return null;S.koyYardim[Y.id]=S.gun;gunIsle();S.lordIliski[c]=clamp((S.lordIliski[c]||0)+3,0,100);itibarEkle(Math.max(4,Math.round(14/namBolen())));kazan(T.gorev.beceri,10);Object.keys(H.p).forEach(t=>{H.p[t]+=2;});return `Gün boyu kale halkıyla çalıştın. ${ekle(CITY_EK[c].lord,'in')} adamları seni andı; birkaç genç daha sancağa yazılmak istiyor.`;}
 return null;};
koylerSVG=function(){let s='';Object.values(YER).filter(Y=>Y.tur==='koy').forEach(Y=>{const x=Y.x,y=Y.y,sec=S.hedefYer===Y.id,kul=SEHIR_KULTUR(Y.c),rk=KUL_RENK[kul]||'#8a6a3a';
 const kule=(dx,w,hh)=>`<rect x="${F2(x+dx)}" y="${F2(y-hh)}" width="${w}" height="${hh}" fill="#b9a98a" stroke="#4a3a24" stroke-width=".12"/><path d="M${F2(x+dx-.08)} ${F2(y-hh)}h${F2(w+.16)}l-.1 -.3h-.25v.2h-.3v-.2h-.3v.2h-.3v-.2h-.25z" fill="#8f7f62"/>`;
 s+=`<g class="koy" data-y="${Y.id}"><ellipse cx="${F2(x+.1)}" cy="${F2(y+.15)}" rx="1.5" ry=".45" fill="#1a0e04" opacity=".3"/>${kule(-1.1,.7,1.4)}${kule(.4,.7,1.4)}<rect x="${F2(x-.55)}" y="${F2(y-1)}" width="1" height="1" fill="#cbbb9a" stroke="#4a3a24" stroke-width=".12"/><path d="M${F2(x-.2)} ${F2(y)}v-.5a.2 .2 0 0 1 .4 0v.5z" fill="#2a1a0c"/><path d="M${F2(x)} ${F2(y-1.4)}v-.9l.8 .25l-.8 .25" fill="${rk}"/>
 ${Y.elit&&Y.kale==='hisar'?`<circle cx="${F2(x)}" cy="${F2(y-.4)}" r="2.3" fill="none" stroke="#e8c25a" stroke-width=".2" stroke-dasharray=".5 .35"/>`:''}${sec?`<circle cx="${F2(x)}" cy="${F2(y-.4)}" r="2.9" fill="none" stroke="#f2c75c" stroke-width=".35"/>`:''}<text x="${F2(x)}" y="${F2(y+1.8)}" class="klbl">${Y.ad}</text></g>`;});return s;};
function korkuEkle(n){S.korku=clamp((S.korku||0)+n,0,100);if(typeof toast==='function')try{toast('Korku +'+n)}catch(e){}}
/* İaşe: ordu besleyip yönetmekle gelişir */
(function(){const _er=erzakAl;erzakAl=function(){const r=_er.apply(this,arguments);if(r&&S.beceri)kazan('iase',4);return r;};
 const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.korku>0&&S.gun%5===0)S.korku=Math.max(0,S.korku-1);if(S&&S.beceri&&S.asker&&S.asker.sayi>=15&&S.gun%4===0&&(S.asker.moral||0)>=40)kazan('iase',2);}catch(e){}return r;};
 const _r=render;render=function(){if(S&&S.beceri&&S.beceri.iase==null)S.beceri.iase=0;if(S&&S.beceri){if(S.beceri.muhendis==null)S.beceri.muhendis=0;if(S.beceri.hekimlik==null)S.beceri.hekimlik=0;}const r=_r.apply(this,arguments);try{const tb=document.getElementById('topbar');if(tb&&tb.offsetHeight)document.documentElement.style.setProperty('--tbh',(tb.offsetHeight-1)+'px');}catch(e){}try{window.tileDonustur&&window.tileDonustur();}catch(e){}return r;};})();

SILAHLAR.sopa={ad:'Tahta kılıç',girdi:{kereste:1},zor:0,gun:1,b:6,s:[10,4,28,40,45]};
(function(){const _k=karakterHTML;karakterHTML=function(){const h=_k.apply(this,arguments),ko=Math.round(S.korku||0),hu=Math.round(S.husumet||0);
 const bl=`<h4>🩸 Ün ve korku</h4><div class="sk"><span>Korku</span><span class="bar"><i style="width:${ko}%;background:var(--red)"></i></span><b>${ko}</b></div><div class="sk"><span>Husumet</span><span class="bar"><i style="width:${hu}%;background:#a8601c"></i></span><b>${hu}</b></div><p class="note">Korku: askerlerin firarını azaltır, ama kaleler ve halk senden çekinir; idamla artar. Husumet: öldürdüğün adamların dostları intikam peşindedir; yüksekse yollarda pusuya düşersin. İntikamcıları yenersen azalır, zamanla da söner.</p>`;
 return h.replace('<h4>Beceriler (0-1000)</h4>',bl+'<h4>Beceriler (0-1000)</h4>');};
 const _g2=gunIsle;gunIsle=function(){const r=_g2.apply(this,arguments);try{if(S&&S.husumet>0&&S.gun%6===0)S.husumet=Math.max(0,S.husumet-1);}catch(e){}return r;};})();
/* paneller: uzun yazılı seçenekler küçük simgeli karolara döner */
(function(){
 const st=document.createElement&&document.head?document.createElement('style'):null;
 const css=`.chips.tilegrid{padding-left:0;padding-right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.chips.tilegrid.k2{grid-template-columns:repeat(2,1fr)}
 .tilegrid .chip{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:3px;padding:10px 4px 8px;min-height:84px;font-size:13.5px;line-height:1.15;border-radius:14px;background:linear-gradient(180deg,rgba(212,168,75,.12),rgba(0,0,0,.15))}
 .tilegrid .chip .ti{font-size:28px;line-height:1.1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}.tilegrid>*:not(.chip){grid-column:1/-1}.tilegrid .chip b{font-weight:600}.tilegrid .chip em.fy{font-style:normal;font-size:11.5px;color:var(--accent)}
 .tilegrid .chip small{display:none;font-size:10.5px;color:var(--muted);line-height:1.2}body.detay .tilegrid .chip small{display:block}
 .tilegrid .chip.exit{grid-column:1/-1;flex-direction:row;min-height:0;padding:10px;gap:8px}.tilegrid .chip.exit .ti{font-size:18px}
 .seg.segtile{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.seg.segtile button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 2px;min-height:62px;font-size:12.5px;line-height:1.15;text-align:center}.seg.segtile .ti{font-size:22px;line-height:1.1}.seg.segtile b{font-weight:600}
 .detaybtn{grid-column:1/-1;background:none;border:0;color:var(--muted);font-size:12px;padding:2px;text-align:center}`;
 if(st){st.textContent=css;document.head.appendChild(st);}
 window.tileDonustur=function(){try{const app=document.getElementById('app');if(!app||!app.querySelectorAll)return;
  if(!S||S.ekran!=='oyun')return;const EM=/^\s*(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)\s*/u;
  app.querySelectorAll('.win .seg').forEach(g=>{if(g.classList.contains('segtile'))return;g.classList.add('segtile');[...g.children].forEach(c=>{if(!c.matches||!c.matches('button'))return;const n=c.firstChild;let em='•';if(n&&n.nodeType===3){const m=n.nodeValue.match(EM);if(m){em=m[1];n.nodeValue=n.nodeValue.slice(m[0].length);}}const b=document.createElement('b');while(c.firstChild)b.appendChild(c.firstChild);const ti=document.createElement('span');ti.className='ti';ti.textContent=em;c.appendChild(ti);c.appendChild(b);});});
  app.querySelectorAll('.win').forEach(w=>{
   const panel=!!w.querySelector('h3.sabit');
   w.querySelectorAll('.chips').forEach(G=>{if(G.classList.contains('tilegrid'))return;const L=[...G.children].filter(c=>c.classList&&c.classList.contains('chip'));if(L.length<2)return;
    const N=L.filter(c=>!c.classList.contains('exit'));if(!panel&&N.some(c=>!EM.test(c.textContent)))return;
    const hz=c=>{const sm=c.querySelector('small');let t=c.textContent;if(sm)t=t.replace(sm.textContent,'');return t.replace(EM,'').trim();};
    let mx=0;L.forEach(c=>{const p=hz(c).split(/ · |: /)[0];if(!c.classList.contains('exit'))mx=Math.max(mx,p.length);});
    if(mx>40)return;
    G.classList.add('tilegrid');if(mx>18)G.classList.add('k2');let det=false;
    L.forEach(c=>{const sm=c.querySelector('small');if(sm)det=true;const n=c.firstChild;let em=null;
     if(n&&n.nodeType===3){const m=n.nodeValue.match(EM);if(m){em=m[1];n.nodeValue=n.nodeValue.slice(m[0].length);}}
     let full=''; [...c.childNodes].forEach(x=>{if(x!==sm)full+=x.textContent;}); full=full.trim();
     const parts=full.split(/ · |: /),main=parts[0],ex=parts.slice(1).join(' · ');
     if(!em){const K=[[/sohbet|konuş|dinle|söyle/i,'🗣'],[/kal|dinlen|uyu/i,'🛏'],[/talim|eğit/i,'🥁'],[/yap|kur|inşa|onar/i,'🔨'],[/al\b|satın/i,'🛒'],[/sat\b|sat$/i,'💰'],[/yol|git|çık/i,'🧭'],[/hayır|bağış|sadaka/i,'🤲'],[/iş|görev/i,'📜'],[/yazıl|katıl/i,'🏆'],[/kuşat|saldır/i,'⚔'],[/ders|öğren|oku/i,'📖'],[/hediye|armağan/i,'🎁']];const k=K.find(x=>x[0].test(main));em=k?k[1]:'▫';}
     while(c.firstChild&&c.firstChild!==sm)c.removeChild(c.firstChild);
     const b=document.createElement('b');b.textContent=main;const ti=document.createElement('span');ti.className='ti';ti.textContent=em;c.insertBefore(b,sm||null);c.insertBefore(ti,b);
     if(ex){const xp=ex.split(' · '),sn=xp[xp.length-1];if(xp.length>1&&/akçe|gün/.test(sn)&&sn.length<=22){const e=document.createElement('em');e.className='fy';e.textContent=sn;c.insertBefore(e,sm||null);const rest=xp.slice(0,-1).join(' · ');if(sm)sm.textContent=rest+' · '+sm.textContent;else{const s2=document.createElement('small');s2.textContent=rest;c.appendChild(s2);det=true;}}else if(ex.length<=22){const e=document.createElement('em');e.className='fy';e.textContent=ex;c.insertBefore(e,sm||null);}else if(sm){sm.textContent=ex+' · '+sm.textContent;}else{const s2=document.createElement('small');s2.textContent=ex;c.appendChild(s2);det=true;}}});
    if(det){const d=document.createElement('button');d.className='detaybtn';d.textContent='ⓘ ayrıntıları göster / gizle';G.appendChild(d);}
   });});}catch(e){}};
 if(document.body)document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.detaybtn');if(b){document.body.classList.toggle('detay');e.stopPropagation();}},true);
})();