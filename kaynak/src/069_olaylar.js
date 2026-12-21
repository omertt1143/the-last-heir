/* ================= OLAYLAR ================= */
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='harAra'){UI.harAra=t.value;const e=document.getElementById('harSonuc');if(e)e.innerHTML=harAraSonuc();}});
document.addEventListener('click',ev=>{
 const ad=document.getElementById('ad');if(S&&ad)S.ad=ad.value.trim();
 const yy=ev.target.closest('[data-y]');
 if(yy&&S&&S.ekran==='oyun'&&S.mod==='dunya'&&!S.aktif&&!S.enc&&!S.savas){S.hedefYer=yy.dataset.y;S.hedef=null;UI.erzakUyari=null;kaydet();render();yolPaneleKaydir();return;}
 const sh=ev.target.closest('[data-c]');
 if(sh&&S&&S.ekran==='oyun'&&S.mod==='dunya'&&!S.aktif&&!S.enc&&!S.savas){const k=sh.dataset.c;if(k!==S.sehir){S.hedef=k;S.hedefYer=null;UI.erzakUyari=null;kaydet();render();try{if(sh.classList&&sh.classList.contains('chip'))kameraTakip(CITIES[k],true);}catch(e){}yolPaneleKaydir();}return;}
 const bn=ev.target.closest('[data-b]');
 if(bn&&S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.savas&&!S.aktif){const kid=binaKilit(bn.dataset.b);if(kid&&!acik(kid)){const K=KILIT.find(x=>x.id===kid);toast(`🔒 ${K.ad}: ${kilitKosul(K)}`);return;}S.panel=bn.dataset.b;S.son=null;kaydet();render();window.scrollTo(0,0);return;}
 const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(S&&S.ekran==='oyun'&&krlTik(a,b))return;
 if(a==='ovKapat'){$('#ov').hidden=true;UI.silOnay=false;return;}
 if(a==='menu'){menuAc();return;}
 if(a==='girisSek'){UI.girisSek=b.dataset.k;render();return;}
 if(a==='girisKod'){UI.girisKod=!UI.girisKod;render();return;}
 if(a==='kayitIceYukle'){const t=document.getElementById('kayitGir');const k=kayitCoz(t&&t.value);if(!k||!kayitYukleObj(k))toast('Kod okunamadı');return;}
 if(a==='yedekYukle'){const k=yedekBilgi();if(k)kayitYukleObj(k);return;}
 if(a==='zorlukSet'){if(S&&S.ekran==='oyun'){S.zorluk=b.dataset.k;kaydet();toast('Zorluk: '+ZORLUK[b.dataset.k].ad);}else{CFG.zorluk=b.dataset.k;cfgKaydet();}if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='hepsiAcik'){CFG.hepsiAcik=b.dataset.v==='1';cfgKaydet();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='azSet'){CFG.az=b.dataset.v==='1';cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='fs'){CFG.fs=+b.dataset.i;cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='sk'){CFG.sk=+b.dataset.i;cfgKaydet();ayarla();if($('#ov')&&!$('#ov').hidden)menuAc();else render();return;}
 if(a==='testPara'){if(S&&S.ekran==='oyun'){S.para+=1000;kaydet();render();toast('+1000 akçe eklendi');}return;}
 if(a==='kaydetBtn'){kaydet();toast('Kaydedildi ✓');return;}
 if(a==='anaMenu'){kaydet();clearInterval(TICK);$('#ov').hidden=true;S={...S,ekran:'baslangic'};S=fresh();S.ekran='baslangic';render();return;}
 if(a==='sifirla'){if(!UI.silOnay){UI.silOnay=true;menuAc();return;}UI.silOnay=false;sil();clearInterval(TICK);$('#ov').hidden=true;S=fresh();S.ekran='baslangic';render();return;}
 if(a==='yeni'){let yd=null;try{yd=window.__eskiYedekle&&window.__eskiYedekle();}catch(e){}S=fresh();S.zorluk=CFG.zorluk||'normal';S.ekran='kimlik';render();if(yd)setTimeout(()=>{try{toast(yd.yuva?`💾 ${yd.ad} adlı eski oyunun ${yd.yuva}. kayıt yuvasında duruyor; Kayıtlar bölümünden yükleyebilirsin.`:`💾 Kayıt yuvaları dolu; ${yd.ad} adlı eski oyun «önceki oyun» olarak saklandı.`);}catch(e){}},300);return;}
 if(a==='devam'){const k=yukle();if(!k)return;S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();zamanla();return;}
 if(a==='gor'){gorunum();S.gorunum[b.dataset.k]=b.dataset.v;const y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(a==='gorRast'){gorRast();const y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(a==='cins'){S.cins=b.dataset.v;const y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(a==='civ'){const c=CIVS[+b.dataset.i];S.civ=c;if(!CIV_EK[c.k].sehirler.includes(S.dogum))S.dogum=CIV_EK[c.k].sehirler[0];render();return;}
 if(a==='dogum'){S.dogum=b.dataset.k;render();return;}
 if(a==='kimlikIleri'){if(!S.ad){hata('Önce bir ad yaz.');return;}if(!S.civ){hata('Bir medeniyet seç.');return;}S.ekran='cocuk';S.asama=0;render();window.scrollTo(0,0);return;}
 if(a==='secim'){const s=ASAMALAR[S.asama].s[+b.dataset.i];for(const k in s.e)beceriArt(k,s.e[k]);S.asama++;if(S.asama>=ASAMALAR.length)S.ekran='hikaye';render();window.scrollTo(0,0);return;}
 if(a==='yer'){S.mekan=b.dataset.y==='han'?S.civ.han:S.civ.merkez;S.ekran='ozet';render();return;}
 if(a==='geriHikaye'){S.ekran='hikaye';render();return;}
 if(a==='basla'){const bon=bonusHarita();for(const k in bon)beceriArt(k,bon[k]);S.askerCarpan=CIV_EK[S.civ.k].askerCarpan;S.acik={};S.sehir=S.dogum;S.mod='sehir';S.para=340;S.donanim.silah={t:'sopa',q:25};S.husumet=0;S.gun=0;pazarKur();kisilerKur();intikamKur();S.parsomen=false;S.ogrGoruldu=true;try{gunlukYaz('İntikam yemini ettin.');}catch(e){}S.ekran='oyun';UI.sekme='harita';
  S.son={metin:`${ekle(CITIES[S.sehir].ad,'dasın')}, ${S.mekan.toLowerCase()} önünde. Cebinde ${S.para} akçe var ve günde ${GECIM} akçe geçimin gidiyor. Para kazanmak için atölyede gündelik çalışabilir, pazarda ucuz alıp başka şehirde pahalı satabilir ya da arenada şansını deneyebilirsin.`,chg:[]};
  gunlukYaz('Yeni hayat: '+CITIES[S.sehir].ad);kaydet();render();window.scrollTo(0,0);return;}
 if(!S||S.ekran!=='oyun')return;
 if(typeof window.zsIzin==='function'&&!window.zsIzin(a,b)){try{toast('💬 Sohbet bitmeden ayrılamazsın.');}catch(e){}return;}
 if(a==='sekme'){const v=b.dataset.v;if(v==='harita'&&!S.aktif&&!S.savas&&!S.enc&&!S.duello&&!S.kusatma&&!S.esirSecim&&!S.yeniSilah&&!S.ruya&&!S.parsomen&&!S.dugun){S.panel=null;S.sohbet=null;S.hanciKonus=null;S.incele=null;if(S.mod==='dunya')S.hedef=null;}UI.sekme=v;render();window.scrollTo(0,0);return;}
 if(a==='hizlan'){UI.hiz=UI.hiz>1?1:3;render();return;}
 if(a==='defterMal'){UI.defterMal=b.dataset.g;render();return;}
 if(a==='encSec'){yap(()=>encSec(b.dataset.k));zamanla();return;}
 if(a==='emir'){yap(()=>{savasEmir(+b.dataset.i);return null;});return;}
 if(a==='emir2'){clearTimeout(SAV_T);yap(()=>{savasEmir2(b.dataset.k);return null;});SAV_T=setTimeout(()=>{if(S.savas&&!S.savas.bitti&&S.savas.faz==='sonuc'){S.savas.faz='sec';render();}},1900);return;}
 if(a==='savasKapat'){yap(()=>{const sv=S.savas;if(sv.yarali){for(let i=0;i<4;i++)gunIsle();S.yaraliGun=S.gun+4;gunlukYaz('Yaralandın; dört gün hekim başında yattın.');}if(!S.esirSecim){S.savas=null;if(S.aktif)S.aktif.durdu=false;}else S.savas=null;return sv.sonuc==='zafer'?`${sv.dusman.ad} çetesini dağıttın.`:sv.sonuc==='yenilgi'?'Yenildin; yola kalanlarla devam ediyorsun.':sv.sonuc==='bozgun'?'Bozguna uğradın; dağılan askerlerini toplayıp yola devam ediyorsun.':'Geri çekildin.';});zamanla();return;}
 if(a==='esir'){yap(()=>esirSec(b.dataset.k));zamanla();return;}
 if(a==='dugunKapat'){S.son={metin:S.dugun.m,chg:[]};S.dugun=null;kaydet();render();return;}
 if(a==='envSlot'){UI.envSlot=UI.envSlot===b.dataset.s?null:b.dataset.s;UI.envSec=null;render();return;}
 if(a==='envSec'){UI.envSec=UI.envSec===b.dataset.id?null:b.dataset.id;render();return;}
 if(a==='envGiy'){yap(()=>envGiy(b.dataset.id));return;}
 if(a==='envCikar'){yap(()=>envCikar(b.dataset.s));return;}
 if(a==='envSat'){yap(()=>envSat(b.dataset.id));return;}
 if(a==='harKul'){UI.harKul=b.dataset.k;render();return;}
 if(a==='kiyGiy'){S.donanim.kiyafet=b.dataset.k;S.son={metin:kiyAd(b.dataset.k)+' giydin.',chg:[]};kaydet();render();return;}
 if(a==='kiyAl'){yap(()=>{const k=b.dataset.k,f=kiyFiyat(S.sehir,k);if(S.para<f)return null;S.para-=f;S.kiyafetler=(S.kiyafetler||['entari']).concat([k]);S.donanim[KIYAFET[k].slot]=k;return `Terzi ölçünü aldı; ${kiyAd(k)} üzerine tam oturdu.`;});return;}
 if(a==='yemin'){S.parsomen=false;if(S.gun===0&&!S.ogrGoruldu){S.ogrGoruldu=true;ogrBasla(false);}gunlukYaz('İntikam yemini ettin.');kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ruyaRastUyan'){const m=RUYALAR[S.ruya.tip].etki();S.ruya=null;S.son={metin:m,chg:[]};kaydet();render();return;}
 if(a==='hanciKonu'){hanciKonu(b.dataset.k);kaydet();render();return;}
 if(a==='hanciKapat'){if(!window.zsKapat('hanci'))return;S.hanciKonus=null;kaydet();render();return;}
 if(a==='ruyaSor'){S.ruya={asama:1};kaydet();render();return;}
 if(a==='ruyaUyan'){S.ruya=null;S.son={metin:'Ter içinde uyandın. Han sessiz, ocak sönmüş. Ama içinde yeni bir ateş var: yalnız intikam değil, bütün dünyayı avucuna almak. Yaşlı adamın sesi hâlâ kulağında.',chg:[]};gunlukYaz('Handa bir rüya gördün: ileride olacağın kişi seni dünyanın hâkimi olacağına müjdeledi.');kaydet();render();return;}
 if(a==='arenaGir'){arenaAdla();const i=+b.dataset.i,r=ARENA[i];if(S.yaraliGun&&S.gun<S.yaraliGun){S.son={metin:'Yaraların daha iyileşmedi; arena hekimi seni geri çevirdi.',chg:[]};render();return;}if(S.itibar<r.itibar||S.para<5)return;if(!enerjiHarca('duello'))return;S.para-=5;duelloBaslat({tip:'arena',ad:r.ad,hasar:[12,24,40][i],sure:[4,3.2,2.5][i],ek:[0,2,4][i],odul:r.odul,nm:r.nm});kaydet();render();window.scrollTo(0,0);return;}
 if(a==='duello'){duelloCevap(b.dataset.k);return;}
 if(a==='duelloKapat'){duelloKapat();return;}
 if(a==='duelloTeslim'){duelloTeslim();return;}
 if(a==='acilisGit'){acilisGit();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='acilisTamam'){(S.acilisK||[]).shift();kaydet();render();return;}
 if(a==='ogrIleri'){ogrIleri();kaydet();render();window.scrollTo(0,0);const e=$('.ogric');if(e)e.scrollTop=0;return;}
 if(a==='ogrGon'){const g=S.ogretici&&S.ogretici.gon&&S.ogretici.gon[+b.dataset.i];if(g)g.al=!g.al;render();return;}
 if(a==='ogrDuello'){ogrDuello();kaydet();render();return;}
 if(a==='ogrSec'){ogrSec(b.dataset.k);kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ogrBitir'){ogrBitir();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='ogrAtla'){if(S.ogretici){if(S.duello||S.ikna||S.savas)return;S.ogretici=null;S.son={metin:'Öğreticiyi atladın. Yeni özellikler ilerledikçe açılacak; açıldıkça nasıl kullanılacağını göstereceğim.',chg:[]};}kaydet();render();return;}
 if(a==='ogrTekrar'){if(!sakinMi())return;$('#ov').hidden=true;ogrBasla(true);UI.sekme='harita';kaydet();render();window.scrollTo(0,0);return;}
 if(a==='iknaSec'){iknaSec(b.dataset.k);kaydet();render();return;}
 if(a==='iknaDevam'){iknaDevam();kaydet();render();return;}
 if(a==='iknaSon'){const p=snap();iknaSon(b.dataset.k);kaydet();render();zamanla();window.scrollTo(0,0);return;}
 if(a==='iknaVazgec'){iknaVazgec();kaydet();render();zamanla();return;}
 if(a==='harZoom'){const i=HZOOM.indexOf(UI.harZoom||1);UI.harZoom=HZOOM[(i+1)%HZOOM.length];render();return;}
 if(a==='kendin'){kendinSec(b.dataset.v);kaydet();render();return;}
 if(a==='okAt'){let pos=null;try{const m=document.querySelector('.okisaret'),br=document.querySelector('.okbar');if(m&&br){const r1=m.getBoundingClientRect(),r2=br.getBoundingClientRect();pos=((r1.left+r1.width/2-r2.left)/r2.width)*100;}}catch(e){}okAt(pos);kaydet();render();return;}
 if(a==='meydan'){meydanDuello();kaydet();render();return;}
 if(a==='duzen'){if(S.savas){S.savas.duzen=b.dataset.k;S.savas.kayit.push(DUZEN[b.dataset.k].ad+' kuruldu.');}kaydet();render();return;}
 if(a==='kusatmaBas'){yap(()=>kusatmaBas(b.dataset.id));window.scrollTo(0,0);return;}
 if(a==='kus'){yap(()=>kusEylem(b.dataset.k));return;}
 if(a==='kusKapat'){const K=S.kusatma;S.kusatma=null;S.son={metin:K.sonMetin,chg:[]};kaydet();render();return;}
 if(a==='sohbetAc'){sohbetAc(b.dataset.id);kaydet();render();window.scrollTo(0,0);return;}
 if(a==='sohbetSec'){sohbetSec(b.dataset.k);kaydet();render();return;}
 if(a==='sohbetKapat'){if(!window.zsKapat('sohbet'))return;const zk=S.son;S.sohbet=null;kaydet();render();return;}
 if(a==='tanisAc'){if(S.aktif)return;S.tanisilan=S.tanisilan||{};S.tanis={id:b.dataset.id,secildi:null};S.son=null;kaydet();render();window.scrollTo(0,0);return;}
 if(a==='tanisSec'){yap(()=>tanisSec(+b.dataset.i));return;}
 if(a==='molaSec'){yap(()=>molaSec(b.dataset.k));zamanla();return;}
 if(a==='yerSec'){yap(()=>yerSec(b.dataset.k));zamanla();return;}
 if(a==='erzakYol'){yap(()=>{const U=UI.erzakUyari;if(!U)return null;const m=erzakAl(U.g+2);UI.erzakUyari=null;return m;});return;}
 if(a==='yolaCikZorla'){yolaBasla(true);return;}
 if(a==='harZoomSet'){UI.harZoom=+b.dataset.z;UI.harOto=false;render();return;}

 if(a==='sehirKusat'){yap(sehirKusatBas);window.scrollTo(0,0);return;}
 if(a==='vergi'){const M=(S.mulk||{})[S.sehir];if(M){M.vergi=b.dataset.k;kaydet();render();}return;}
 if(a==='garnizon'){yap(()=>{const M=S.mulk[S.sehir],n=+b.dataset.n;if(!M)return null;if(n>0){if(orduSay()<n)return null;askerKayip(n);M.garnizon+=n;return `${n} asker garnizona katıldı (${M.garnizon}).`;}if(M.garnizon<=20||orduSay()-n>cap())return null;M.garnizon+=n;askerEkle(tk('acemi',SEHIR_KULTUR(S.sehir)),-n);return `Garnizondan ${-n} asker ordunu katıldı.`;});return;}
 if(a==='valiAta'){yap(()=>{const M=S.mulk[S.sehir],i=S.yoldas.findIndex(y=>y.ad===b.dataset.ad);if(!M||M.vali||i<0)return null;M.vali=S.yoldas.splice(i,1)[0];lordUygula();return `${M.vali.ad} ${CITIES[S.sehir].ad} valisi oldu.`;});return;}
 if(a==='valiCagir'){yap(()=>{const M=S.mulk[S.sehir];if(!M||!M.vali||S.yoldas.length>=3)return null;const v=M.vali;M.vali=null;S.yoldas.push(v);lordUygula();return `${v.ad} valilikten çekilip yanına döndü.`;});return;}
 if(a==='devletKur'){yap(()=>{if(S.devlet||mulkler().length<3)return null;S.devlet={ad:DEVLET_AD[+b.dataset.i](S),gun:S.gun};const m=`🏳 ${S.ad}, “${S.devlet.ad}” adıyla devletini ilan etti!`;akisEkle(m,'oyuncu');gunlukYaz(m);itibarEkle(Math.round(200/namBolen()));hikayeKontrol();return m;});return;}
 if(a==='hikayeKapat'){S.hikayeKart=null;kaydet();render();window.scrollTo(0,0);return;}
 if(a==='varisSec'){yap(()=>varisSec(+b.dataset.i));zamanla();return;}
 if(a==='cocukYoldas'){yap(()=>{const c=(S.cocuklar||[]).find(x=>x.ad===b.dataset.ad);if(!c||S.yoldas.length>=3||S.yoldas.some(y=>y.ad===c.ad))return null;S.yoldas.push({ad:c.ad,uzm:rnd(['dovus','izsurme','binicilik']),ucret:0,cocuk:true,cins:c.cins,dogum:c.dogum,lvl:1,xp:0});return `${c.ad} artık yanında, sancağını taşıyor.`;});return;}
 if(a==='kvAta'){yap(()=>kvYoldasAta(b.dataset.id,b.dataset.ad));return;}
 if(a==='kvCagir'){yap(()=>kvYoldasCagir(b.dataset.id));return;}
 if(a==='kayitDisa'){const k=kayitKodu();$('#ovc').innerHTML=`<label>Kayıt kodun (${Math.round(k.length/1024)} KB)</label><textarea id="kayitKod" readonly style="width:100%;height:160px;font-size:11px">${k}</textarea><button class="go" data-a="kayitKopyala">📋 Kopyala</button><p class="note">Bu kodu not defterine ya da kendine mesaj olarak sakla. Başka cihazda ☰ › Kayıt kodu yükle ile devam edersin.</p>`;return;}
 if(a==='kayitKopyala'){const t=document.getElementById('kayitKod');try{navigator.clipboard.writeText(t.value);toast('Kopyalandı ✓');}catch(e){t.select();document.execCommand&&document.execCommand('copy');toast('Kopyalandı');}return;}
 if(a==='kayitIce'){$('#ovc').innerHTML=`<label>Kayıt kodunu yapıştır</label><textarea id="kayitGir" style="width:100%;height:160px;font-size:11px" placeholder="TG1:..."></textarea><button class="go" data-a="kayitIceYukle">📥 Yükle</button><p class="note">Şu anki oyunun bu kayıtla değişir.</p>`;return;}

 if(a==='sehirSek'){UI.sehirSek=b.dataset.k;render();return;}
 if(a==='emAl'){yap(()=>emlakAl(b.dataset.k,S.sehir,b.dataset.u));return;}
 if(a==='emSat'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);return e?emlakSat(e,b.dataset.g,e.depo[b.dataset.g]||0):null;});return;}
 if(a==='emYukle'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);return e?emlakAl2Stok(e,b.dataset.g,e.depo[b.dataset.g]||0):null;});return;}
 if(a==='emEk'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.ekildi||mevsim()!=='ilkbahar')return null;const t=emlakTohum(e);if(S.para<t)return null;S.para-=t;e.ekildi=true;kazan('zanaat',3);return `Tarlalar sürüldü, ${MALLAR[e.urun].ad.toLowerCase()} ekildi (${t} akçe tohum ve ırgat). Hasat sonbaharda.`;});return;}
 if(a==='emKahya'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.kahya||S.para<150)return null;S.para-=150;e.kahya=true;return 'Bir kâhya tuttun; her ilkbahar tohum parasını öder, tarlaları o ektirir.';});return;}
 if(a==='emUrun'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.ekildi)return null;e.urun=b.dataset.g;return `Bu yıl ${MALLAR[e.urun].ad.toLowerCase()} ekilecek.`;});return;}
 if(a==='emYuk'){yap(()=>{const e=(S.emlak||[]).find(x=>x.id===b.dataset.id);if(!e||e.lvl>=3)return null;const f=emlakYukselt(e);if(S.para<f)return null;S.para-=f;e.lvl++;return `${EMLAK_TUR[e.tur].ad} geliştirildi: seviye ${e.lvl}.`;});return;}
 if(a==='emSatis'){yap(()=>{const L=S.emlak||[],i=L.findIndex(x=>x.id===b.dataset.id);if(i<0)return null;const e=L[i],f=Math.round(emlakBedel(e.tur,e.sehir)*0.6*e.lvl);L.splice(i,1);S.para+=f;return `${EMLAK_TUR[e.tur].ad} ${f} akçeye satıldı.`;});return;}
 if(a==='gemiAl'){yap(gemiAl);return;}
 if(a==='borcVer'){yap(()=>borcVer(S.sehir,+b.dataset.n));return;}
 if(a==='iltizam'){yap(()=>iltizamAl(S.sehir));return;}
 if(a==='vakif'){yap(()=>vakifKur(S.sehir,b.dataset.k));return;}
 if(a==='vezirOl'){yap(()=>vezirOl(S.sehir));return;}
 if(a==='demSek'){UI.demSek=b.dataset.k;render();return;}
 if(a==='silahKat'){UI.silahKat=b.dataset.k;UI.silahSec=null;render();return;}
 if(a==='tucSek'){UI.tucSek=b.dataset.k;UI.dukSec=null;render();return;}
 if(a==='dukSec'){UI.dukSec=UI.dukSec===b.dataset.k?null:b.dataset.k;render();return;}
 if(a==='kervanKur'){yap(kervanKur);return;}
 if(a==='kervanMuh'){yap(()=>{const kv=(S.kervanlar||[]).find(x=>x.id===b.dataset.id);if(!kv||kv.muh>=40||S.para<100)return null;S.para-=100;kv.muh+=5;return `${ekle(kv.ad,'in')} kervanına 5 muhafız katıldı (${kv.muh}).`;});return;}
 if(a==='kervanDagit'){yap(()=>{const L=S.kervanlar||[],i=L.findIndex(x=>x.id===b.dataset.id);if(i<0)return null;const kv=L[i];L.splice(i,1);S.para+=400;return `${ekle(kv.ad,'in')} kervanını dağıttın; develer ve kalan mal 400 akçeye satıldı.`;});return;}
 if(a==='mekanSec'){yap(()=>mekanSec(b.dataset.k));return;}
 if(a==='gitDirek'){if(S.aktif)return;S.hedef=b.dataset.k;S.hedefYer=null;UI.erzakUyari=null;yolaBasla(false);if(!S.aktif)yolPaneleKaydir();return;}
 if(a==='tanisKapat'){if(!window.zsKapat('tanis'))return;S.tanis=null;S.son=null;kaydet();render();return;}
 if(S.aktif&&a!=='sehreDon')return; /* uzun iş sürerken başka eylem yok */
 if(a==='panelKapat'){S.panel=null;S.son=null;kaydet();render();return;}
 if(a==='dunyayaCik'){S.mod='dunya';S.panel=null;S.son=null;kaydet();render();window.scrollTo(0,0);return;}
 if(a==='sehreDon'){if(S.aktif)return;S.mod='sehir';S.hedef=null;S.son=null;kaydet();render();return;}
 if(a==='yolaCik'){yolaBasla(false);return;}
 if(a==='kitapAl'){yap(()=>{const K=KITAPLAR[b.dataset.k];S.kitaplar=S.kitaplar||[];if(!K||S.para<K.f||S.kitaplar.includes(b.dataset.k))return null;S.para-=K.f;S.kitaplar.push(b.dataset.k);return `${K.ik} ${K.ad} kitabını satın aldın (${K.f} akçe). Okuyunca ${kitapNot(K)}.`;});return;}
 if(a==='kitapOku'){const K=KITAPLAR[b.dataset.k];if(!K)return;isBaslat({tur:'oku',gun:K.gun,sure:Math.max(2,K.gun*0.8),kitap:b.dataset.k});return;}
 if(a==='bahis'){yap(()=>{const n=+b.dataset.n,T=S.turnuva;if(!T||T.bahis||S.para<n)return null;S.para-=n;T.bahis=n;return `Bahisçiye kendi adına ${n} akçe yatırdın. Kazanırsan ${Math.round(n*BAHIS_ORAN[T.tur])} akçe alırsın.`;});return;}
 if(a==='huzurCevap'){yap(()=>{huzurCevap(+b.dataset.i);return null;});return;}
 if(a==='huzurKapat'){S.huzur=null;kaydet();render();return;}
 if(a==='dinlen'){isBaslat({tur:'dinlen',gun:1,sure:1.2});return;}
 if(a==='calis'){if(!enerjiHarca('calis'))return;isBaslat({tur:'calis',gun:1,sure:2});return;}
 if(a==='silahSec'){UI.silahSec=UI.silahSec===b.dataset.k?null:b.dataset.k;render();return;}
 if(a==='silahYap'){const t=UI.silahSec;if(!t)return;const md=UI.maden||'demir';const G=tarif(t,md);if(!Object.keys(G).every(x=>(S.stok[x]||0)>=G[x]))return;Object.keys(G).forEach(x=>{S.stok[x]-=G[x];const m=S.maliyet[x];if(m&&m.a>0){const o=m.t/m.a;m.a=Math.max(0,m.a-G[x]);m.t=Math.max(0,m.t-o*G[x]);}});
  if(!enerjiHarca('kilic'))return;isBaslat({tur:'kilic',silah:t,maden:madenli(t)?md:null,gun:SILAHLAR[t].gun,sure:Math.max(5,3+17*(1-S.beceri.zanaat/1000))});return;}
 if(a==='silahTamam'){S.kiliclar.push(S.yeniSilah);S.yeniSilah=null;kaydet();render();return;}
 if(a==='silahKusanYeni'){if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=S.yeniSilah;S.yeniSilah=null;S.son={metin:silahAd(S.donanim.silah)+' kuşandın.',chg:[]};kaydet();render();return;}
 if(a==='incele'){S.incele=+b.dataset.i;UI.sekme='harita';render();window.scrollTo(0,0);return;}
 if(a==='inceleKapat'){S.incele=null;UI.sekme='karakter';render();return;}
 if(a==='al'){yap(()=>al(b.dataset.t,+b.dataset.n));return;}
 if(a==='sat'){yap(()=>sat(b.dataset.t,+b.dataset.n));return;}
 if(a==='kilicSat'){yap(()=>kilicSat(+b.dataset.i));return;}
 if(a==='pazarKat'){UI.pazarKat=b.dataset.k;UI.malSec=null;render();return;}
 if(a==='malSec'){UI.malSec=UI.malSec===b.dataset.g?null:b.dataset.g;UI.miktar=1;render();return;}
 if(a==='miktar'){const g=UI.malSec,v=b.dataset.v;if(v==='max'){const sa=S.stok[g]||0;const [ka]=topFiyat(S.sehir,g,999,1);UI.miktar=Math.max(1,Math.max(ka,sa));}else UI.miktar=clamp((UI.miktar||1)+(+v),1,999);render();return;}
 if(a==='eksikAl'){yap(()=>eksikAl(UI.silahSec,UI.maden||'demir'));return;}
 if(a==='madenSec'){UI.maden=b.dataset.k;render();return;}
 if(a==='hanci'){hanciAc();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='gorevAl'){yap(()=>gorevKabul(b.dataset.id));return;}
 if(a==='teslim'){yap(()=>gorevTeslim(b.dataset.id));return;}
 if(a==='erzakAl'){yap(()=>erzakAl());return;}
 if(a==='zirhAl'){yap(()=>{const k=b.dataset.k,Z=ZIRHLAR[k],f=zirhFiyat(S.sehir,k);if(S.para<f)return null;S.para-=f;if(S.donanim[Z.slot])S.canta.push(S.donanim[Z.slot]);S.donanim[Z.slot]=k;return `${Z.ad} aldın ve giydin. Zırhın artık ${zirh()}.`;});return;}
 if(a==='zirhSat'){yap(()=>{const i=+b.dataset.i,k=S.canta[i];if(!k)return null;const f=Math.round(zirhFiyat(S.sehir,k)/2);S.canta.splice(i,1);S.para+=f;return `${ZIRHLAR[k].ad} ${f} akçeye satıldı.`;});return;}
 if(a==='giy'){yap(()=>{const i=+b.dataset.i,k=S.canta[i];if(!k)return null;const sl=ZIRHLAR[k].slot;S.canta.splice(i,1);if(S.donanim[sl])S.canta.push(S.donanim[sl]);S.donanim[sl]=k;return `${ZIRHLAR[k].ad} giydin.`;});return;}
 if(a==='cikar'){yap(()=>{const sl=b.dataset.s,v=S.donanim[sl];if(!v)return null;if(sl==='silah')S.kiliclar.push(v);else S.canta.push(v);S.donanim[sl]=null;return `${SLOTAD[sl]} çıkarıldı.`;});return;}
 if(a==='kusan'){yap(()=>{const i=+b.dataset.i,w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;return `${silahAd(w)} kuşandın.`;});return;}
 if(a==='hediye'){yap(()=>{const c=S.sehir,g=b.dataset.g;if(!(S.stok[g]>0))return null;const d=satis1(c,g),n=hediyeEtki(c,g);S.stok[g]--;const m=S.maliyet[g];if(m&&m.a>0){const o=m.t/m.a;m.a--;m.t-=o;}S.hediyeGun[c]=S.gun;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+n,0,100);if(d>=100)itibarEkle(5*(1));kazan('siyaset',Math.min(15,2+Math.round(d/40)));
  return nam()<1?`Kâtip ${MALLAR[g].ad.toLowerCase()} hediyeni ${CITY_EK[c].unvan.toLowerCase()} ${CITY_EK[c].lord} adına teslim aldı. Henüz huzura çıkamazsın, ama adın duyuldu. İlişki ${S.lordIliski[c]}/100.`:`${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${MALLAR[g].ad.toLowerCase()} hediyeni memnuniyetle kabul etti. İlişki ${S.lordIliski[c]}/100.`;});return;}
 if(a==='sohbet'){yap(()=>{S.sohbetGun[S.sehir]=S.gun;kazan('hitabet',4);return 'Bir tüccar anlattı: '+dedikoduUret();});return;}
 if(a==='egitim'){yap(()=>{const k=b.dataset.k,n=+b.dataset.n,u=egitimUcret(k,n);if(S.para<u)return 'Bu derse paran yetmiyor ('+u+' akçe).';if(!enerjiHarca('egitim'))return null;S.para-=u;beceriArt(k,n);return `${SKAD(k)} dersi aldın: +${n} puan, ${u} akçe.`;});return;}
 if(a==='topla'){yap(()=>topla(b.dataset.k,+b.dataset.n));return;}
 if(a==='arenaSek'){UI.arenaSek=b.dataset.k;render();return;}
 if(a==='turnuvaGir'){yap(()=>turnuvaGir());return;}
 if(a==='turnuvaTur'){if(S.yaraliGun&&S.gun<S.yaraliGun){toast('Yaraların iyileşmeden dövüşemezsin.');return;}if(!enerjiHarca('turnuva'))return;turnuvaTur();kaydet();render();window.scrollTo(0,0);return;}
 if(a==='turnuvaBirak'){yap(()=>{if(S.turnuva)S.turnuva.bitti=true;return 'Turnuvadan çekildin.';});return;}
 if(a==='turnuvaHedef'){const k=b.dataset.c;if(!CITIES[k])return;S.panel=null;S.mod='dunya';S.hedef=k;S.hedefYer=null;UI.sekme='harita';kaydet();render();yolPaneleKaydir();return;}
 if(a==='talim'){yap(()=>{const u=talimUcret();if(!orduSay()||S.talimGun===S.gun||S.para<u)return null;S.para-=u;S.talimGun=S.gun;for(const t in S.ordu)if(S.ordu[t]>0)S.tecrube[t]=(S.tecrube[t]||0)+S.ordu[t]*4;S.asker.moral=clamp(S.asker.moral+3,0,100);return `Askerlerin bütün gün talim yaptı: tecrübe arttı, moral +3.`;});return;}
 if(a==='terfi'){yap(()=>terfi(b.dataset.k,b.dataset.u));return;}
 if(a==='asker'){yap(()=>{const u=askerUcret();if(cap()-S.asker.sayi<5||S.para<u)return null;S.para-=u;askerEkle('azap',5);return `${CITIES[S.sehir].ad} köylerinden 5 genç sancağına katıldı. Onları beslemek için pazardan buğday almayı unutma.`;});return;}
 if(a==='bahsis'){yap(()=>{if(S.para<BAHSIS)return null;S.para-=BAHSIS;S.kabulIzin[S.sehir]=S.gun;return 'Kâtip akçeleri avucunda tarttı, gülümsedi: "Bugün efendimin keyfi yerinde."';});return;}
 if(a==='hizmet'){yap(()=>hizmetAl(b.dataset.k));return;}
 if(a==='hizmetBirak'){yap(()=>hizmetBirak());return;}
 if(a==='hayir'){yap(()=>{const c=S.sehir,n=nam(),f=400*(n+1)*(n+1);S.hayirGun=S.hayirGun||{};if(S.para<f||(S.hayirGun[c]!=null&&S.gun-S.hayirGun[c]<30))return null;S.para-=f;S.hayirGun[c]=S.gun;const it=80*(n+1);ITIBAR_SERBEST=true;itibarEkle(it);ITIBAR_SERBEST=false;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+6,0,100);kazan('siyaset',6);return `${ekTR(CITIES[c].ad,'de')} aşevi ve çeşme yaptırdın (${f} akçe). Halk seni dualarla anıyor: nam +${it}, ilişki +6.`;});return;}
 if(a==='sarSek'){UI.sarSek=b.dataset.k;render();return;}
 if(a==='kabul'){yap(()=>{huzurAc();return null;});return;}
 if(a==='arena'){yap(()=>arenaDovus(+b.dataset.i,b.dataset.s));return;}
 if(a==='yoldasTut'){yap(()=>{const y=yoldasAday(S.sehir)[+b.dataset.i];if(S.para<y.bedel||S.yoldas.length>=3)return null;S.para-=y.bedel;S.yoldas.push({ad:y.ad,uzm:y.uzm,ucret:y.ucret});return `${y.ad} yoldaşın oldu. Günde ${y.ucret} akçe ücret alacak.`;});return;}
 if(a==='atolyeAc'){yap(()=>{const t=b.dataset.t;if(S.para<ATOLYE_BEDEL||S.atolyeler.some(x=>x.sehir===S.sehir))return null;S.para-=ATOLYE_BEDEL;S.atolyeler.push({tur:t,sehir:S.sehir,son:null});gunlukYaz(ATOLYE_TUR[t].ad+' açtın ('+CITIES[S.sehir].ad+').');return `${ATOLYE_TUR[t].ad} açıldı. Hafta sonunda ilk kâr ya da zarar kasana işlenecek.`;});return;}
 if(a==='atolyeSat'){yap(()=>{const i=S.atolyeler.findIndex(x=>x.sehir===S.sehir);if(i<0)return null;const t=S.atolyeler[i].tur;S.atolyeler.splice(i,1);S.para+=ATOLYE_BEDEL/2;return `${ATOLYE_TUR[t].ad} satıldı.`;});return;}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&S&&S.ekran==='kimlik'&&document.activeElement&&document.activeElement.id==='ad'){e.preventDefault();const b=document.querySelector('[data-a="kimlikIleri"]');if(b)b.click();}});
