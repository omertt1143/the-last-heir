/* ================= GİRİŞ VE KARAKTER ================= */
function adimlar(n){return `<div class="steps">${[0,1,2,3,4].map(i=>`<span class="${i<=n?'on':''}"></span>`).join('')}</div>`;}
function bonusHarita(){const o={};if(!S.civ)return o;const e=CIV_EK[S.civ.k];Object.entries(e.beceri).forEach(([k,v])=>o[k]=(o[k]||0)+v);Object.entries((HOME_EK[S.dogum]||{beceri:{}}).beceri).forEach(([k,v])=>o[k]=(o[k]||0)+v);return o;}
function ekranKimlik(){
 const civ=CIVS.map((c,i)=>{const e=CIV_EK[c.k],sec=S.civ&&S.civ.k===c.k;
  return `<button class="chip ${sec?'on':''}" data-a="civ" data-i="${i}" ${e.acik?'':'disabled'}>${c.ad}${e.acik?'':' · bölgesi henüz açılmadı'}<small>${c.bolge} · ${c.d}</small></button>${sec?civDetay(c.k):''}`;}).join('');
 return `${adimlar(0)}<div class="win"><h3>❖ Sen kimsin?</h3><div class="sec">
 <label>Adın</label><input type="text" id="ad" maxlength="24" value="${esc(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
 <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div>
 ${gorHTML()}
 <h4>Hangi medeniyette doğdun? (1500'ler)</h4></div><div class="chips">${civ}</div>
 <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;}
function civDetay(k){const e=CIV_EK[k];const b=Object.entries(e.beceri).map(([s,v])=>SKAD(s)+' +'+v).join(', ');
 let h=`<div class="civd"><b>Bu seçimin etkisi:</b> ${e.ozet}<br><span class="muted">Başlangıç becerileri: ${b} · asker ücreti ×${e.askerCarpan}</span>`;
 if(e.sehirler.length)h+=`<div style="margin-top:8px"><b>Doğduğun şehir</b> (şehrin bonusu da eklenir):</div><div class="seg wrap">`+e.sehirler.map(s=>`<button class="${S.dogum===s?'on':''}" data-a="dogum" data-k="${s}">${CITIES[s].ad}</button>`).join('')+`</div><div class="muted">${HOME_EK[S.dogum]?CITIES[S.dogum].ad+': '+HOME_EK[S.dogum].not:''}</div><div class="muted">Askerlerin: ${Object.values(ASKER_KUL[k]||ASKER_KUL.osm).slice(1,4).join(', ')}…</div>`;
 return h+'</div>';}
function ekranCocuk(){const a=ASAMALAR[S.asama];
 return `${adimlar(2)}<div class="win"><h3>❖ Çocukluk · ${a.yas} yaşın</h3>${scene(a.yas===5?'koy':a.yas===10?'pazar':'kapi')}<div class="tx"><p>${a.b} Bu yaşta ne yaptın?</p></div>
 <div class="chips">${a.s.map((s,i)=>`<button class="chip" data-a="secim" data-i="${i}">${s.m}<small>${Object.entries(s.e).map(([k,v])=>SKAD(k)+' +'+v).join(' · ')}</small></button>`).join('')}</div></div>`;}
function ekranHikaye(){const c=S.civ,sh=CITIES[S.dogum].ad;
 return `${adimlar(3)}<div class="win"><h3>❖ Hikâyen</h3>${scene('kapi')}<div class="tx"><p>${esc(S.ad)}, ${ekle(sh,'da')} doğdun. Anne ve babanı haydutlar öldürdü. Tek çocuktun; evin de, gidecek yerin de yok. Cebinde biriktirdiğin 150 akçe var.</p><p class="muted">İlk adımını nerede atacaksın?</p></div>
 <div class="chips"><button class="chip" data-a="yer" data-y="han">🏚 ${c.han} · ${sh}<small>Ucuz, kalabalık; kervancılar ve tüccarlar burada konuşur.</small></button>
 <button class="chip" data-a="yer" data-y="merkez">🏛 ${c.merkez} · ${sh}<small>Şehrin kalbi; pazar ve lordun salonu birkaç adım ötede.</small></button></div></div>`;}
function ekranOzet(){const bon=bonusHarita();
 return `${adimlar(4)}<div class="win"><h3>❖ Hazır mısın?</h3><div class="tx"><p><b>${esc(S.ad)}</b> · ${S.cins==='erkek'?'Erkek':'Kadın'} · 15 yaşında · ${S.civ.ad}, ${CITIES[S.dogum].ad}</p>
 <p class="muted">Konum: ${esc(S.mekan)} · Para: 400 akçe · Nam: Kimsesiz</p></div><div class="sec"><h4>Başlangıç becerileri</h4>
 ${SKILLS.map(s=>{const v=(S.beceri[s.k]||0)+(bon[s.k]||0);return `<div class="sk"><span>${s.ad}</span><span class="bar"><i style="width:${v/10}%"></i></span><b>${v}${bon[s.k]?' <span class="dot">+'+bon[s.k]+'</span>':''}</b></div>`}).join('')}
 <p class="note">Altın renkli sayı medeniyet ve doğduğun şehirden gelir. Beceriler 0-1000 arasıdır; yaptıkça gelişir, ilk puanlar hızlı gelir.</p>
 <button class="go" data-a="basla">Hayata başla</button><button class="link" data-a="geriHikaye">← Geri</button></div></div>`;}
