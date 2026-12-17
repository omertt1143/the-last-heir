/* ================= ENVANTER, ZIRH, HEDİYE ================= */
function toplaHTML(turler,baslik,not){const c=S.sehir,H=havuz(c),bos=cap()-orduSay(),mesgul=!!S.aktif;
 const l=turler.filter(t=>H[t]>0||t.startsWith('acemi')||t==='sekban').map(t=>{const A=ASKERLER[t],u=birimUcret(t),n=H[t]||0;
  return `<tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe${A.ust?' · terfi: '+A.ust.map(u=>ASKERLER[u].ad).join(' / '):''}</span></td><td class="r note">${n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="topla" data-k="${t}" data-n="1" ${n>0&&bos>0&&S.para>=u&&!mesgul?'':'disabled'}>1</button><button class="mini" data-a="topla" data-k="${t}" data-n="5" ${n>0&&bos>0&&S.para>=u&&!mesgul?'':'disabled'}>5</button></td></tr>`;}).join('');
 return `<div class="sec"><h4>${baslik}</h4><p class="note">${not} Ordu sınırında ${bos} yer var.</p><table>${l}</table></div>`;}
function hizmetHTML(gir){const c=S.sehir,E=CITY_EK[c],t=nam(),il=S.lordIliski[c]||0,H=S.hizmet,mesgul=!!S.aktif;
 let h='<div class="sec"><h4>⚜ Lordun hizmeti</h4>';
 if(H&&H.lord!==c)h+=`<p class="note">Şu an ${ekle(CITY_EK[H.lord].lord,'in')} (${CITIES[H.lord].ad}) hizmetindesin: ${HIZMET[H.tur].ad}. Başka bir lorda bağlanmak için önce ondan ayrılmalısın.</p></div>`;
 else if(H){const sonra=H.tur==='parali'?'timar':H.tur==='timar'?'zeamet':null;
  h+=`<p class="note">Durumun: <b>${HIZMET[H.tur].ad}</b>${H.koy?' · '+H.koy+' köyü':''} · ${S.gun-H.bas} gündür hizmettesin.</p><p class="note">${HIZMET[H.tur].not}</p></div><div class="chips">`;
  if(sonra){const N=HIZMET[sonra],ok=t>=N.nam&&il>=N.iliski;h+=`<button class="chip" data-a="hizmet" data-k="${sonra}" ${ok&&gir&&!mesgul?'':'disabled'}>⚜ ${sonra==='timar'?'Sadakat yemini et, tımar iste':'Zeamet iste'}<small>${N.not} Gerekli: nam ${NAM[N.nam].ad} (sende ${NAM[t].ad}), ilişki ${N.iliski} (sende ${il}).</small></button>`;}
  h+=`<button class="chip exit" data-a="hizmetBirak" ${mesgul?'disabled':''}>Hizmetten ayrıl<small>${H.tur==='parali'?'Sözleşme biter, ilişki 5 düşer.':'Yeminini bozarsın: tımar gider, ilişki 25 ve itibar 5 düşer.'}</small></button></div>`;}
 else{const P=HIZMET.parali,T=HIZMET.timar;const pOk=t>=P.nam&&gir,tOk=t>=T.nam&&il>=T.iliski&&gir;
  h+=`<p class="note">Hizmet dereceleri: Kimsesiz → bahşişle görüşme · ${NAM[1].ad} → paralı asker · ${NAM[2].ad} + ilişki 30 → tımarlı sipahi · ${NAM[3].ad} + ilişki 60 → zeamet.</p></div><div class="chips">
  <button class="chip" data-a="hizmet" data-k="parali" ${pOk&&S.para>=PARALI_HARC&&!mesgul?'':'disabled'}>⚔ Paralı asker olarak sancağına katıl · ${PARALI_HARC} akçe harç<small>${P.not}${t<P.nam?' Gerekli nam: '+NAM[1].ad+'.':''}</small></button>
  <button class="chip" data-a="hizmet" data-k="timar" ${tOk&&!mesgul?'':'disabled'}>⚜ Sadakat yemini et, vasalı ol<small>${T.not} Gerekli: nam ${NAM[2].ad} (sende ${NAM[t].ad}), ilişki 30 (sende ${il}).</small></button></div>`;}
 return h;}
function hizmetAl(k){const c=S.sehir,E=CITY_EK[c],N=HIZMET[k];if(nam()<N.nam||(S.lordIliski[c]||0)<N.iliski)return null;
 if(k==='parali'){if(S.para<PARALI_HARC)return null;S.para-=PARALI_HARC;S.hizmet={tur:'parali',lord:c,bas:S.gun};gunlukYaz(`${ekle(E.lord,'in')} sancağına paralı asker olarak katıldın.`);return `Kâtip adını deftere yazdı, ${PARALI_HARC} akçe harcı aldı. Artık ${E.unvan.toLocaleLowerCase('tr')} ${ekle(E.lord,'in')} paralı askerisin; her gün ücretin ödenecek.`;}
 const koy=S.hizmet&&S.hizmet.koy?S.hizmet.koy:rnd(KOYLER[c])[1];S.hizmet={tur:k,lord:c,bas:S.hizmet&&S.hizmet.lord===c?S.hizmet.bas:S.gun,koy};itibarEkle(5*((k==='timar'?4:6)));kazan('siyaset',20);
 gunlukYaz(`${ekle(E.lord,'ye')} sadakat yemini ettin: ${N.ad}, ${koy} köyü.`);
 return k==='timar'?`Divanda diz çöküp sadakat yemini ettin. ${E.unvan} ${E.lord} sana ${koy} köyünün tımarını bağışladı. Artık bir sipahisin: haftada ${N.gelir} akçe gelir, ordu sınırın +${N.capEk}.`:`${E.lord} sadakatini ödüllendirdi: tımarın zeamete çevrildi. Haftada ${N.gelir} akçe gelir, ordu sınırın +${N.capEk}.`;}
function hizmetBirak(){const H=S.hizmet;if(!H)return null;const E=CITY_EK[H.lord];if(H.tur==='parali'){S.lordIliski[H.lord]=clamp((S.lordIliski[H.lord]||0)-5,0,100);}else{S.lordIliski[H.lord]=clamp((S.lordIliski[H.lord]||0)-25,0,100);itibarEkle(5*(-5));}
 S.hizmet=null;gunlukYaz(`${ekle(E.lord,'in')} hizmetinden ayrıldın.`);return `${ekle(E.lord,'in')} hizmetinden ayrıldın.`;}
function askerUcret(){return birimUcret('azap')*5;}
function askerUcretEski(){const vas=S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord===S.sehir;return Math.round(5*ASKER_PESIN*(S.askerCarpan||1)*(1-(S.lordIliski[S.sehir]||0)/250)*(vas?0.7:1));}
function hediyeHTML(){const c=S.sehir,l=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='hediye'&&(S.stok[g]||0)>0);
 const yakin=S.hediyeGun[c]!=null&&S.gun-S.hediyeGun[c]<7;
 if(!l.length)return `<div class="sec"><p class="note">🎁 Hediye verecek bir şeyin yok. Pazarın Hediyelik bölümünden ham ipek, kumaş, gümüş kolye ya da mücevher alabilirsin.</p></div>`;
 return l.map(g=>{const d=satis1(c,g),art=hediyeEtki(c,g);return `<button class="chip" data-a="hediye" data-g="${g}" ${S.aktif?'disabled':''}>🎁 ${MALLAR[g].ad} hediye et · değeri ${d} akçe<small>İlişki +${art}${yakin?' (bu hafta zaten hediye aldı, etkisi yarım)':''}${d>=100?', itibar +1':''}. Sende ${S.stok[g]}.</small></button>`;}).join('');}
function hediyeEtki(c,g){let n=Math.max(1,Math.round(satis1(c,g)/15));if(S.hediyeGun[c]!=null&&S.gun-S.hediyeGun[c]<7)n=Math.max(1,Math.round(n/2));return n;}
function erzakAl(gun){const p=partiSayi();if(!p)return null;const hedefB=gun?Math.max(0,Math.ceil(p*gun/ADAM_GUN_CUVAL)-yemekToplam()):Math.ceil(p*10/ADAM_GUN_CUVAL);let alinan=0,top=0;const c=S.sehir;const say={};
 for(let i=0;i<hedefB;i++){const g=YEMEKLER.filter(x=>S.pazar[c][x]>=1).sort((x,y)=>alis1(c,x)-alis1(c,y))[0];if(!g)break;const f=alis1(c,g);if(S.para<f)break;S.para-=f;S.pazar[c][g]-=1;S.stok[g]=(S.stok[g]||0)+1;maliyetEkle(g,1,f);say[g]=(say[g]||0)+1;alinan++;top+=f;}
 if(!alinan)return 'Erzak alamadın: para ya da pazarda yemek yok.';
 return `Erzak aldın: ${Object.entries(say).map(([g,n])=>n+' '+MALLAR[g].ad.toLowerCase()).join(', ')} · ${top} akçe. Erzakın artık ${erzakGun()} gün.`;}
