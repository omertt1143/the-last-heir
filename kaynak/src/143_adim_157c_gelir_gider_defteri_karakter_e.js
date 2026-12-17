/* ===== ADIM 157c: Gelir-gider defteri (karakter ekranı ve kervan paneli) ===== */
const _kg157=kervanGun;kervanGun=function(){const kb={};(S.kervanlar||[]).forEach(k=>{kb[k.id]=k.top||0;});const r=_kg157.apply(this,arguments);
 try{const ids={};(S.kervanlar||[]).forEach(k=>{ids[k.id]=1;});Object.keys(kb).forEach(id=>{if(!ids[id]){const D=S.def157=S.def157||{kk:0,kt:0};D.kk++;D.kt+=kb[id];}});}catch(e){}return r;};
function gelirGiderHTML(){
 const D=S.def157||{kk:0,kt:0},kl=S.kervanlar||[],at=S.atolyeler||[],f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),col=n=>n>=0?'#7ccf8a':'#e8806a';
 const ord=orduUcret(),yol=(S.yoldas||[]).reduce((a,y)=>a+y.ucret,0),kira=(S.ev2&&S.ev2.kira)?4:0,gun=GECIM+ord+yol+kira;
 const row=(a,b)=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${a}</span><b style="color:${col(b)}">${f(b)}</b></p>`;
 let h=`<div class="sec"><h4>📒 Gelir-gider defteri</h4><p class="note"><b>Sabit giderlerin (günlük):</b></p>${row('🍞 Geçim',-GECIM)}${ord?row('🛡 Ordu maaşı',-ord):''}${yol?row('🧑‍🤝‍🧑 Yoldaş maaşı',-yol):''}${kira?row('🔑 Ev kirası',-kira):''}${row('Toplam (günlük)',-gun)}<p class="note" style="text-align:right"><small>≈ yılda ${f(-gun*365)} akçe</small></p>`;
 if(kl.length||D.kk){const top=kl.reduce((a,k)=>a+(k.top||0),0)+D.kt,sf=kl.reduce((a,k)=>a+(k.sefer||0),0);
  h+=`<p class="note"><b>🐪 Kervanlar:</b> ${kl.length} çalışıyor${D.kk?`, ${D.kk} yağmalandı/dağıldı`:''} · ${sf} sefer</p>`+kl.map(k=>row(`${esc(k.ad)} (${k.sefer||0} sefer${k.sefer?`, sefer başı ${Math.round((k.top||0)/k.sefer)}`:''})`,k.top||0)).join('')+(D.kk?row('Yok olanların kârı',D.kt):'')+row('Kervan toplamı (net, kuruluş bedeli hariç)',top);}
 if(at.length){h+=`<p class="note"><b>🏗 Atölye / dükkân:</b></p>`+at.map(a=>{const T=ATOLYE_TUR[a.tur];
   return row(`${T.ad} (${CITIES[a.sehir].ad}) · ${a.hafta||0} hafta${a.hafta?` · satış ${a.ciro} · gider ${a.ciro-a.top} · haftalık ort. ${f(a.top/a.hafta)}`:' · ilk hafta bekleniyor'}`,a.top||0);}).join('')+row('Atölye toplamı (net, kuruluş bedeli hariç)',at.reduce((a,x)=>a+(x.top||0),0));}
 const tf=S.tf156&&S.tf156.kr?Object.keys(S.tf156.kr).reduce((a,c)=>a+S.tf156.kr[c].borc,0):0;
 if(tf)h+=`<p class="note"><b>🏦 Tefeci alacağı:</b> ${tf.toLocaleString('tr-TR')} akçe lordlarda alacak.</p>`;
 if(!kl.length&&!at.length&&!tf)h+='<p class="note">Henüz kervan, atölye ya da alacağın yok: gelirin yalnızca iş, savaş ve ticaretten gelir.</p>';
 return h+'</div>';}
// 160: gelir-gider artık yalnızca evde · const _kv157=kervanHTML;kervanHTML=function(){return _kv157.apply(this,arguments)+(()=>{try{return gelirGiderHTML();}catch(e){return '';}})();};
// 160: gelir-gider artık yalnızca evde · const _kr157=karakterHTML;karakterHTML=function(){let h=_kr157.apply(this,arguments);try{const i=h.lastIndexOf('</div></div>');if(i>0)h=h.slice(0,i)+gelirGiderHTML()+h.slice(i);}catch(e){}return h;};
