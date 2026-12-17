/* ================= OYUN İSKELETİ ================= */
function ekranOyun(){
 const tam=S.duello?duelloHTML():S.ikna?iknaHTML():(S.savas&&!S.esirSecim)?(S.savas.bitti?savasSonTamHTML():savasTamHTML()):(S.ogretici&&!S.savas&&!S.esirSecim&&!S.parsomen)?ogreticiHTML():null;
 if(document.body&&document.body.classList)document.body.classList.toggle('kilit',!!tam);
 if(tam)return tam;
 const ust=`<div id="topbar"><div class="tb1"><span id="tbinfo">${esc(S.ad)} · ${yas()} yaşında · ${tarih()} · ${S.gun}. gün</span><span class="tbb"><button data-a="sekme" data-v="karakter" aria-label="Karakter">👤</button><button data-a="menu" aria-label="Menü">☰</button></span></div><div class="hud" data-a="sekme" data-v="karakter" id="hud">${hudHTML()}</div></div>`;
 let govde;
 if(UI.sekme==='harita')govde=anaGorunum();
 else if(UI.sekme==='karakter')govde=karakterHTML();
 else if(UI.sekme==='ordu')govde=orduHTML();
 else if(UI.sekme==='envanter')govde=`<div class="win"><h3>❖ Envanter</h3><div class="sec">${envanterHTML()}</div></div>`;
 else if(UI.sekme==='defter')govde=defterHTML();
 else if(UI.sekme==='krallik'&&(mulkler().length||(window.__baron138&&window.__baron138.ok())||(window.__kale141&&window.__kale141.ok())||(window.__harem142&&window.__harem142.ok())))govde=krallikHTML();
 else govde=ansikHTML();
 const sek=[['harita','🗺','Harita'],['karakter','👤','Karakter'],['envanter','🎒','Envanter'],['ordu','⚔','Ordu'],['defter','📜','Defter']].filter(([k])=>k!=='ordu'||acik('ordu'));
 if(mulkler().length||(window.__baron138&&window.__baron138.ok())||(window.__kale141&&window.__kale141.ok())||(window.__harem142&&window.__harem142.ok()))sek.splice(sek.findIndex(x=>x[0]==='defter'),0,['krallik','👑','Krallık']);
 const nav=`<nav id="nav"><div class="in">${sek.map(([k,i,a])=>`<button class="${UI.sekme===k?'on':''}" data-a="sekme" data-v="${k}"><b>${i}</b>${a}</button>`).join('')}</div></nav>`;
 const kilitli=!!(S.savas&&!S.savas.bitti);
 return (kilitli?ust+anaGorunum():ust+akisSeritHTML()+(UI.sekme==='harita'?krlUyariHTML()+hedefSeritHTML():'')+govde+sureHTML()+nav)+acilisOverlay();
}
function hudHTML(){const e=erzakGun(),en=Math.round(enerji());
 let h=`<span class="hi ${S.para<10?'bad':''}">💰 ${fmt(S.para)}</span><span class="hi">⭐ ${NAM[nam()].ad}</span>`;
 if(S.asker.sayi||cap()>0)h+=`<span class="hi">🛡 ${Math.floor(S.asker.sayi)}/${cap()}</span>`;
 if((S.can??100)<100)h+=`<span class="hi ${S.can<30?'bad':''}">❤ ${Math.round(S.can)}</span>`;
 if(en<60)h+=`<span class="hi ${en<25?'bad':''}">⚡ ${en}</span>`;
 if(S.asker.sayi&&S.asker.moral<50)h+=`<span class="hi ${S.asker.moral<30?'bad':''}">⚑ ${Math.round(S.asker.moral)}</span>`;
 {const ym=yemekToplam();h+=`<span class="hi ${(e!==null&&e<=2)||(ym===0)?'bad':''}" title="Toplam yemek">🍞 ${ym}${e!==null?' · '+e+' gün':''}</span>`;}
 if(yuk()>kapasite())h+=`<span class="hi bad">🎒 ${Math.round(yuk())}/${Math.round(kapasite())}</span>`;
 return h;}
function sureHTML(){const a=S.aktif;if(!a||S.savas||S.enc||S.kusatma||S.mola||S.yerOlay||S.esirSecim||a.durdu)return '';
 const ad=a.tur==='yol'?`🧭 ${CITIES[a.from].ad} → ${a.yer&&YER[a.yer]?YER[a.yer].ad:CITIES[a.to].ad}`:{kilic:'⚒ '+(a.silah?SILAHLAR[a.silah].ad:'Silah')+' dövülüyor',calis:'🔨 Gündelik iş',dinlen:'🛏 Handa dinleniyorsun',evdinlen:'🏠 Evde vakit geçiriyorsun',esvakit:'🌹 Eşinle vakit geçiriyorsun',esgece:'🌙 Gece eşinlesin',naib:'👶 Naib senin adına yönetiyor',oku:'📖 Kitap okuyorsun'}[a.tur];
 return `<div id="sure"><div class="in"><div class="row"><span id="slab">${ad} · <b>${a.gecen}/${a.gun} gün</b>${a.durdu?' · durdu':''}</span><button class="mini" data-a="hizlan">${UI.hiz>1?'⏵ Normal':'⏩ Hızlandır'}</button></div><div class="bar"><i id="sbar" style="width:${Math.round(a.p*100)}%"></i></div></div></div>`;}
function sonHTML(){if(!S.son)return '';
 return `<div class="olay">${esc(S.son.metin)}</div>${S.son.chg&&S.son.chg.length?`<div class="chg">${S.son.chg.map(([t,u])=>`<span class="${u?'up':'dn'}">${esc(t)}</span>`).join('')}</div>`:''}`;}
function anaGorunum(){
 if(S.parsomen)return parsomenHTML();
 if(S.ruya)return S.ruya.tip?ruyaRastHTML():ruyaHTML();
 if(S.yeniSilah)return yeniSilahHTML();
 if(S.duello)return duelloHTML();
 if(S.huzur&&S.huzur.c===S.sehir)return huzurWin();
 if(S.kusatma)return kusatmaHTML();
 if(S.dugun)return dugunHTML();
 if(S.sohbet)return sohbetHTML();
 if(S.tanis)return tanisHTML();
 if(S.hanciKonus)return hanciKonusHTML();
 if(S.aktif&&S.aktif.tur==='kilic')return dovmeHTML();
 if(S.incele!=null&&S.kiliclar[S.incele])return incelemeHTML();
 if(S.savas&&!S.savas.bitti)return ogrKocSavas()+savasHTML();
 if(S.savas&&S.savas.bitti)return savasSonucHTML();
 if(S.esirSecim)return esirHTML();
 if(S.olum)return olumHTML();
 if(S.hikayeKart)return hikayeKartHTML();
 if(S.mola)return molaHTML();
 if(S.yerOlay)return yerHTML();
 if(S.enc)return encHTML();
 if(S.mod==='dunya')return dunyaHTML();
 if(S.panel)return panelHTML();
 return sehirHTML();
}
