/* ===== Adım 79: MEDENİYET SEÇİMİ AYRI EKRAN ===== */
(function(){
 const E=x=>esc(x==null?'':String(x));
 /* adım çubuğu 6 nokta: medeniyet + eski 5 adım */
 adimlar=function(n){const k=S&&S.ekran==='medeniyet'?0:n+1;return `<div class="steps">${[0,1,2,3,4,5].map(i=>`<span class="${i<=k?'on':''}"></span>`).join('')}</div>`;};
 window.ekranMedeniyet=function(){
  const liste=CIVS.map((c,i)=>{const e=CIV_EK[c.k],sec=S.civ&&S.civ.k===c.k;
   return `<button class="chip ${sec?'on':''}" data-a="civ" data-i="${i}" ${e.acik?'':'disabled'}>${c.ad}${e.acik?'':' · bölgesi henüz açılmadı'}<small>${c.bolge} · ${c.d}</small></button>${sec?civDetay(c.k):''}`;}).join('');
  return `${adimlar(0)}<div class="win"><h3>❖ Medeniyetini seç</h3><div class="sec"><p class="note">Hangi topraklarda doğacağını seç. Medeniyet; başlangıç becerilerini, askerlerini, çevrendeki şehirleri ve ilk karşılaşacağın insanları belirler. Sonraki adımda adını ve görünüşünü seçeceksin.</p></div>
  <div class="chips">${liste}</div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="medIleri">Karakterini oluştur →</button><button class="mini" data-a="medGeri" style="margin-top:8px">‹ Ana menü</button></div></div>`;};
 /* karakter ekranı: yalnız ad, cinsiyet, görünüş */
 const _ek2=ekranKimlik;
 ekranKimlik=function(){const c=S.civ,sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'';
  return `${adimlar(0)}<div class="win"><h3>❖ Karakterini oluştur</h3><div class="sec">
  <div class="civd" style="margin:0 0 10px"><b>🏛 ${E(c?c.ad:'')}</b>${sh?' · '+E(sh):''}<br><span class="muted">${E(c?c.bolge:'')}</span> <button class="mini" data-a="medDegis" style="margin-left:6px">Değiştir</button></div>
  <label>Adın</label><input type="text" id="ad" maxlength="24" value="${E(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
  <button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button>
  <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div>
  ${gorHTML()}</div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;};
 /* yazılan ad hemen kaydedilsin (önceden İleri'ye basınca boş sayılabiliyordu) */
 if(document.body){document.addEventListener('input',ev=>{try{const t=ev.target;if(t&&t.id==='ad'&&S)S.ad=t.value.trim();}catch(e){}},true);document.addEventListener('click',ev=>{try{const ad=document.getElementById('ad');if(S&&ad&&ad.value.trim())S.ad=ad.value.trim();}catch(e){}},true);}
 /* yönlendirme: yeni hayat önce medeniyet ekranına gider */
 const _r=render;render=function(){try{if(S&&S.ekran==='kimlik'&&!S.medOk)S.ekran='medeniyet';}catch(e){}return _r.apply(this,arguments);};
 if(document.body)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b||!S)return;const a=b.dataset.a,dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
  if(a==='medIleri'){dur();if(!S.civ){const e=document.getElementById('hata');if(e)e.textContent='Bir medeniyet seç.';return;}if(!S.dogum||!CITIES[S.dogum])S.dogum=CIV_EK[S.civ.k].sehirler[0];S.medOk=true;S.ekran='kimlik';render();window.scrollTo(0,0);return;}
  if(a==='medGeri'){dur();if(window.DONEM&&!(window.DONEM.liste&&window.DONEM.liste().length===1)){S.donemOk=false;S.ekran='donem';render();window.scrollTo(0,0);return;}S.ekran='baslangic';UI.girisSek='ana';render();window.scrollTo(0,0);return;}
  if(a==='medDegis'){dur();const ad=document.getElementById('ad');if(ad)S.ad=ad.value;S.medOk=false;S.ekran='medeniyet';render();window.scrollTo(0,0);return;}
  if(a==='kimlikIleri'&&S.ekran==='medeniyet'){dur();if(!S.ad){hata('Önce bir ad yaz.');return;}if(!S.civ){hata('Bir medeniyet seç.');return;}S.medOk=true;S.ekran='koken';render();window.scrollTo(0,0);return;}
 }catch(e){}},true);
})();
