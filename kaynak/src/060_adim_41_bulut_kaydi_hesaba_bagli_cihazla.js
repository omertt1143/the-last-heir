/* ================= ADIM 41: BULUT KAYDI — hesaba bağlı, cihazlar arası, tarayıcı hafızası silinse de kalır ================= */
const BULUT={db:null,ref:null,hazir:false,durum:'bekliyor',son:0,yaziyor:false,bekleyen:false,zamanlayici:null,sonZ:0};
async function bulutSikistir(str){try{if(typeof CompressionStream==='undefined')return null;const cs=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));const u=new Uint8Array(await new Response(cs).arrayBuffer());let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b);}catch(e){return null;}}
async function bulutAc(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(ds).text();}
function yerelZaman(){try{const r=localStorage.getItem(KAYIT);if(!r)return 0;const k=JSON.parse(r);return k&&k.ekran==='oyun'?(k._z||1):0;}catch(e){return 0;}}
async function bulutBaslat(){try{
  if(typeof window==='undefined'||!window.claude||typeof window.claude.use!=='function'){BULUT.durum='yok';return;}
  const db=await window.claude.use('db'),us=await window.claude.use('user');if(!db||!us){BULUT.durum='yok';return;}
  const id=await us.id();if(!id){BULUT.durum='yok';return;}
  BULUT.db=db;BULUT.ref=db.doc('data/users/'+id+'/kayit');
  let snap=null;try{snap=await BULUT.ref.get();}catch(e){await new Promise(r=>setTimeout(r,800+Math.random()*700));snap=await BULUT.ref.get();}
  BULUT.hazir=true;BULUT.durum='hazir';
  if(snap&&snap.exists){const d=snap.data();if(d&&d.v===SURUM){let j=null;try{j=d.gz?await bulutAc(d.gz):d.ham;}catch(e){j=null;}
   if(j){const k=JSON.parse(j);BULUT.sonZ=d.z||0;
    /* bulut daha yeniyse ya da yerelde kayıt yoksa yerele indir */
    if(k&&k.ekran==='oyun'&&(d.z||0)>yerelZaman()){try{localStorage.setItem(KAYIT,j);}catch(e){BULUT.yedekJ=j;}
     if(!S||S.ekran!=='oyun'){try{render();toast('☁ Bulut kaydın bulundu: '+(k.ad||'')+' · '+k.gun+'. gün');}catch(e){}}}}}}
  if(S&&S.ekran==='oyun')bulutYaz(true);
 }catch(e){BULUT.durum='hata';}}
async function bulutYaz(hemen){if(!BULUT.hazir||!BULUT.ref||!S||S.ekran!=='oyun')return;
 const simdi=Date.now();if(!hemen&&simdi-BULUT.son<20000){if(!BULUT.zamanlayici)BULUT.zamanlayici=setTimeout(()=>{BULUT.zamanlayici=null;bulutYaz(true);},20000-(simdi-BULUT.son));return;}
 if(BULUT.yaziyor){BULUT.bekleyen=true;return;}
 BULUT.yaziyor=true;BULUT.son=simdi;
 try{const j=JSON.stringify(S);const gz=await bulutSikistir(j);const govde={v:SURUM,z:S._z||simdi,gun:S.gun,ad:S.ad||'',civ:S.civ?S.civ.k:'',cins:S.cins||'',fi:(S.gorunum&&S.gorunum.fi)||0};
  if(gz)govde.gz=gz;else if(j.length<240000)govde.ham=j;else{BULUT.yaziyor=false;return;}
  await BULUT.ref.set(govde);BULUT.durum='kayitli';BULUT.sonZ=govde.z;
 }catch(e){BULUT.durum=e&&e.code==='quota_exceeded'?'dolu':'hata';}
 BULUT.yaziyor=false;if(BULUT.bekleyen){BULUT.bekleyen=false;setTimeout(()=>bulutYaz(true),1500);}}
function kaydet(){if(!S)return;S._z=Date.now();let j=null;try{j=JSON.stringify(S);}catch(e){return;}
 try{localStorage.setItem(KAYIT,j);}catch(e){try{localStorage.removeItem(YEDEK);localStorage.setItem(KAYIT,j);}catch(e2){}}
 try{if(S.ekran==='oyun'&&(S._yedekGun==null||S.gun-S._yedekGun>=10)){/* 162: yeni karakter ilk 30 günde başka birinin yedeğini ezmesin */let ez=true;if(S.gun<30){try{const e=JSON.parse(localStorage.getItem(YEDEK)||'null');if(e&&e.ekran==='oyun'&&e.ad!==S.ad&&e.gun>S.gun)ez=false;}catch(x){}}if(ez){S._yedekGun=S.gun;localStorage.setItem(YEDEK,j);}}}catch(e){}
 bulutYaz(false);}
function bulutDurumHTML(){const d=BULUT.durum;return d==='kayitli'?'☁ Bulut kaydı açık · son kayıt '+new Date(BULUT.sonZ).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):d==='hazir'?'☁ Bulut kaydı hazır':d==='dolu'?'☁ Bulut kaydı dolu':d==='hata'?'☁ Bulut kaydına şu an ulaşılamıyor; cihazına kaydediliyor':d==='yok'?'Bulut kaydı bu görünümde yok; cihazına kaydediliyor':'☁ Bulut kaydı aranıyor…';}
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&S.ekran==='oyun'){try{localStorage.setItem(KAYIT,JSON.stringify(S));}catch(e){}bulutYaz(true);}});
 if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('pagehide',()=>{if(S&&S.ekran==='oyun'){try{localStorage.setItem(KAYIT,JSON.stringify(S));}catch(e){}bulutYaz(true);}});
 setTimeout(bulutBaslat,0);}

function elimdekilerHTML(c){const L=Object.keys(S.stok).filter(g=>S.stok[g]>0&&MALLAR[g]&&!MALLAR[g].ozel&&S.maliyet[g]&&S.maliyet[g].a>0&&!YEMEKLER.includes(g));if(!L.length)return '';
 let top=0;const sat=L.map(g=>{const n=S.stok[g],ort=S.maliyet[g].t/S.maliyet[g].a,[ks,ts]=topFiyat(c,g,n,-1),kar=ts-ort*ks;top+=kar;const ay=S.alisYer&&S.alisYer[g];
  return `<div class="ozsat"><span class="mik">${ik(g)}</span><span><b>${n} ${MALLAR[g].ad.toLowerCase()}</b><small>${ay?ekle(CITIES[ay.c].ad,'den')+' ':''}ort. ${Math.round(ort)} akçeye aldın · burada hepsi ${fmt(ts)}</small></span><b style="color:${kar>=0?'var(--green)':'var(--red)'}">${isaret(Math.round(kar))}</b></div>`;}).join('');
 return `<div class="sec ozet"><h4>📦 Elindeki mallar burada satılırsa</h4>${sat}<div class="ozsat top"><span>Toplam</span><b style="color:${top>=0?'var(--green)':'var(--red)'}">${top>=0?'kâr':'zarar'} ${isaret(Math.round(top))} akçe</b></div>${S.ticaret&&S.ticaret.kayit.length?`<p class="note">Şimdiye kadarki ticaret kârın: <b>${isaret(S.ticaret.kar)}</b> akçe · ayrıntı evindeki Defter'de</p>`:''}</div>`;}
function ticaretDefterHTML(){const T=S.ticaret;if(!T||!T.kayit.length)return '';const en=T.kayit.reduce((a,b)=>b.kar>a.kar?b:a,T.kayit[0]);
 return `<h4>💰 Ticaret defteri · toplam ${isaret(T.kar)} akçe</h4><p class="note">En kârlı satışın: ${en.n} ${MALLAR[en.g].ad.toLowerCase()}, ${en.n0?CITIES[en.n0].ad+' → ':''}${CITIES[en.c].ad}, ${isaret(en.kar)} akçe.</p><div class="tdefter">${T.kayit.slice(0,12).map(x=>`<div class="ozsat"><span class="mik">${ik(x.g)}</span><span><b>${x.n} ${MALLAR[x.g].ad.toLowerCase()}</b><small>${x.gun}. gün · ${x.n0?CITIES[x.n0].ad+' ('+x.a+') → ':''}${CITIES[x.c].ad} (${x.s})</small></span><b style="color:${x.kar>=0?'var(--green)':'var(--red)'}">${isaret(x.kar)}</b></div>`).join('')}</div>`;}