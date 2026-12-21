/* ================= ADIM 187: SOKAK RÜTBESİ + TAYFA =================
   Arka sokakta yaptığın her iş sokak puanı getirir; puan rütbeyi yükseltir, rütbe yeni işleri açar:
   Serseri → Yankesici → Kabadayı → Sokak Ağası → Sokakların Sultanı.
   Kabadayı olunca kendi tayfanı kurarsın: adam tutar, onları yankesiciliğe, ev soymaya, kaçakçılığa gönderirsin.
   Adamın becerisi, sadakati ve şehrin aranma durumu sonucu belirler; sadakatsiz adam ganimetle kaçabilir. */
(function(){
if(typeof window==='undefined'||window.__sr187)return;
let _x=0x71b3e9;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const kulOf=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const bOf=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;y.lider=y.lider||{};return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__srTmp=fab(f);try{(0,eval)(ad+'=window.__srTmp');}catch(e){}}

const RT=[
 {ad:'Serseri',ik:'🧢',p:0,acar:'Yankesicilik, mahalle şampiyonu'},
 {ad:'Yankesici',ik:'👛',p:18,acar:'Ev soyma (küçük evler), kaçakçılık (şarap, tütün, kitap)'},
 {ad:'Kabadayı',ik:'🗡',p:130,acar:'Kendi tayfan (3 adam), tüccar konağı, kuyumcu, barut ve ipek'},
 {ad:'Sokak Ağası',ik:'🎩',p:320,acar:'Tayfa 6 adam, kadının konağı, haftalık haraç'},
 {ad:'Sokakların Sultanı',ik:'👑',p:650,acar:'Tayfa 10 adam; her şehirde adın korkuyla anılır'}];
const ST=()=>{const s=S.sr187=S.sr187||{};s.sp=s.sp||0;s.adam=s.adam||[];s.aday=s.aday||[];s.r=s.r||0;s.hafta=s.hafta||gun();return s;};
function rutbe(){const s=ST();let r=0;RT.forEach((t,i)=>{if(s.sp>=t.p)r=i;});
 const n=Object.keys(YR().lider).filter(c=>YR().lider[c]).length;if(n>=1)r=Math.max(r,2);if(n>=3)r=Math.max(r,3);
 if(r===4){try{const nl=S.nl185;const birinci=nl&&nl.L&&nl.L[0]==='BEN';if(!birinci&&n<4)r=3;}catch(e){r=3;}}
 return r;}
const kapasite=()=>[0,0,3,6,10][rutbe()];
function puan(n){const s=ST();const once=rutbe();s.sp+=Math.max(0,Math.round(n));const yeni=rutbe();
 if(yeni>once&&yeni>s.r){s.r=yeni;const T=RT[yeni];
  try{S.hikayeKart={baslik:T.ik+' '+T.ad,satir:[['','Sokak seni tanımaya başladı. Kapı aralarında adın fısıldanıyor.','Bıçak çekenler artık önce sana bakıyor.','Esnaf haraç kesesini kendi eliyle uzatıyor.','Yedi düvelin arka sokakları tek bir adı anıyor.'][yeni],'Açılanlar: '+T.acar+'.'],odul:'Yeni sokak rütben: '+T.ad,dugme:'Devam et'};}catch(e){}
  try{gunlukYaz('🎖 Sokak rütben yükseldi: '+T.ad);}catch(e){}}}
/* hangi iş hangi rütbede */
const EV_R={dul:1,esnaf:1,tuccar:2,kuyumcu:2,kadi:3};const YUK_R={sarap:1,tutun:1,kitap:1,barut:2,ipek:2};
function izin(a){const r=rutbe();if((a==='ev'||a==='kacak')&&r<1){try{toast('🔒 Önce Yankesici ol: pazarda birkaç kese kes, mahalle şampiyonunu yen.');}catch(e){}return false;}return true;}

/* ---------------- TAYFA ---------------- */
const AD={osm:['Hüsnü','Cafer','Veli','Rıza','Kâzım','Tahir','Recep','Nuri'],saf:['Bahram','Kâmran','Ferhad','Rüstem'],kir:['Kurtka','Aydar','Bulat','Temir'],mos:['Grişka','Stepan','Yegor','Fedka'],ven:['Nino','Bepi','Toni','Zuan'],ita:['Paolo','Rocco','Enzo','Gigi'],alm:['Klaus','Jörg','Hänsel','Utz'],fra:['Pierrot','Gilles','Rémy','Jacquot'],leh:['Janek','Bolek','Stach','Wojtek']};
const LAK=['Çolak','Sinsi','Kara','Tilki','Bıçkın','Kedi','Sessiz','Topal','Kırpık','Çakal','Gölge','Sırık'];
const ONEK={kir:'kir_',mos:'mos_',saf:'saf_',osm:''};
const POOL={el:{'':['yankesici','sarhos','koylu'],x:['yankesici','sarhos','koylu']},kilit:{'':['sahte_kuyumcu','liman_iscisi','gece_bekcisi'],x:['kuyumcu','ulak','kervan']},kol:{'':['kabadayi','pehlivan','yarali_asker'],x:['kabadayi','pehlivan','asker']}};
function porAdam(m){const on=ONEK[m.kul]===undefined?'bati_':ONEK[m.kul];const en=m.el>=m.kilit&&m.el>=m.kol?'el':m.kol>=m.kilit?'kol':'kilit';
 const L=POOL[en][on?'x':''];let h=0;for(const ch of String(m.id))h=(h*31+ch.charCodeAt(0))>>>0;return `por/rol_${on}${L[h%L.length]}.jpg`;}
function adayUret(c){const k=kulOf(c);const top=5+Math.floor(R()*3);const a=[1,1,1];for(let i=3;i<top;i++)a[Math.floor(R()*3)]++;const sk=a.map(x=>Math.min(5,x));
 return {id:'a'+Math.floor(R()*1e9),ad:sec(LAK)+' '+sec(AD[k]||AD.osm),kul:k,el:sk[0],kilit:sk[1],kol:sk[2],sad:50+Math.floor(R()*30),ucret:60+(sk[0]+sk[1]+sk[2])*22+Math.floor(R()*30),durum:'bos',g:0};}
function adaylar(){const s=ST();if(!s.aday.length||s.adayGun!==Math.floor(gun()/7)||s.adaySh!==S.sehir){s.aday=[adayUret(S.sehir),adayUret(S.sehir)];s.adayGun=Math.floor(gun()/7);s.adaySh=S.sehir;}return s.aday;}
const ISLER={cep:{ad:'Yankesicilik',ik:'👛',gun:1,sk:'el',p:[25,80],r:0},ev:{ad:'Ev soyma',ik:'🔓',gun:2,sk:'kilit',p:[70,220],r:1},kacak:{ad:'Kaçakçılık',ik:'📦',gun:3,sk:'kol',p:[110,280],r:1}};
function gonder(id,is){const s=ST(),m=s.adam.find(x=>x.id===id),I=ISLER[is];if(!m||m.durum!=='bos'||rutbe()<I.r)return;
 m.durum='is';m.is={t:is,bit:gun()+I.gun,sh:S.sehir};try{toast(`${I.ik} ${m.ad} ${ekTR(shAd(S.sehir),'de')} işe çıktı (${I.gun} gün).`);}catch(e){}}
function isSonuc(m){const s=ST(),I=ISLER[m.is.t],sh=m.is.sh,sk=m[I.sk];const y=YR();
 const p=Math.max(8,Math.min(92,30+sk*12+m.g*1.5-y.heat/3-(m.is.t==='ev'?5:0)));const r=R()*100;let msg;
 if(r<p){const brut=Math.round((I.p[0]+R()*(I.p[1]-I.p[0]))*(0.7+bOf(sh)*0.3)*(1+sk*0.08));
  if(m.sad<30&&R()<0.35){s.adam=s.adam.filter(x=>x!==m);msg=`🐍 ${m.ad} ${shAd(sh)}'daki ${I.ad.toLowerCase()} işinden ${brut} akçeyle döndü... sana değil. Ganimetle sırra kadem bastı.`;}
  else if(m.is.t==='ev'){const pay=Math.round(brut*0.3),net=Math.round((brut-pay)*0.35);S.para+=net;const g=sec(['gumus','gumus','mucevher','kumas']),n=1+(sk>=3?1:0);try{const y=YR();y.kacak=y.kacak||{};y.kacak[g]=(y.kacak[g]||0)+n;}catch(e){}const K=(window.__y85&&window.__y85.KACAK[g])||{ik:'📦',ad:g};m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;heat(2);puan(1);
   msg=`🔓 ${m.ad} ${ekTR(shAd(sh),'de')} bir ev soydu: ${K.ik} ${K.ad} ×${n} ve ${net} akçe getirdi (atölyede işle).`;m.durum='bos';m.is=null;}
  else{const pay=Math.round(brut*0.3),net=brut-pay;S.para+=net;m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;heat(2);puan(1);
   msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'den')} döndü: ${brut} akçe, payı ${pay}, sana ${net}.`;m.durum='bos';m.is=null;}}
 else if(r<p+(100-p)*0.55){m.durum='bos';m.is=null;m.sad=Math.max(0,m.sad-3);msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'de')} eli boş döndü; iş kokmuş, vazgeçmiş.`;}
 else{m.durum='zindan';m.zb=gun()+10;m.is=null;m.sad=Math.max(0,m.sad-8);heat(4);msg=`⛓ ${m.ad} ${ekTR(shAd(sh),'de')} yakalandı, zindanda. Kefaletini ödemezsen 10 gün yatacak.`;}
 try{S.raporlar.unshift({gun:gun(),m:msg});}catch(e){}try{gunlukYaz(msg);}catch(e){}try{toast(msg);}catch(e){}}
function gunSR(){const s=ST();
 s.adam.slice().forEach(m=>{if(m.durum==='is'&&m.is&&gun()>=m.is.bit)isSonuc(m);else if(m.durum==='zindan'&&gun()>=m.zb){m.durum='bos';m.sad=Math.max(0,m.sad-10);try{toast(`🔓 ${m.ad} zindandan çıktı; sana biraz küs.`);}catch(e){}}});
 if(gun()-s.hafta>=7){s.hafta=gun();const ucret=s.adam.length*15;if(ucret){if(S.para>=ucret){S.para-=ucret;}else s.adam.forEach(m=>m.sad=Math.max(0,m.sad-20));}
  s.adam.forEach(m=>{if(m.sad<10&&m.durum==='bos'){s.adam=s.adam.filter(x=>x!==m);try{toast(`🚶 ${m.ad} tayfadan ayrıldı.`);}catch(e){}}});
  if(rutbe()>=3){const h=Math.round(40+bOf(S.sehir)*30+s.adam.length*10);S.para+=h;try{toast(`🎩 Mahalle esnafından haftalık haraç: +${h} akçe.`);}catch(e){}heat(1);}}}

/* ---------------- EKRAN ---------------- */
const nokta=n=>'●'.repeat(n)+'<span class="sr-bos">'+'●'.repeat(5-n)+'</span>';
function ekran(){const s=ST(),r=rutbe(),T=RT[r],N=RT[r+1];const kap=kapasite();
 const pr=N?Math.round((s.sp-T.p)/(N.p-T.p)*100):100;
 let h=`<div class="sy-ust"><b>👥 Sokak yolun</b><button class="sy-x" data-sr="kapat">✕</button></div>
 <div class="sr-rutbe"><div class="sr-ik">${T.ik}</div><div class="sr-rb"><small>Sokak rütben</small><b>${T.ad}</b><span class="sy-nam"><i style="width:${Math.min(100,pr)}%"></i></span><small>${N?`${s.sp}/${N.p} puan · sıradaki: <b>${N.ad}</b>`:'En tepedesin.'}</small></div></div>
 <div class="sr-merdiven">${RT.map((t,i)=>`<i class="${i<=r?'on':''}${i===r?' su':''}" title="${t.ad}">${t.ik}</i>`).join('<b></b>')}</div>`;
 if(UI.sr187=='bul'){const A=adaylar();
  h+=`<p class="sy-not2">${esc2(shAd(S.sehir))} meyhanesinde iş arayan iki adam. Haftada 15 akçe pay alırlar, ganimetin %30'u onların.</p><div class="sr-liste">${A.map(a=>`<div class="sr-adam aday"><img src="${porAdam(a)}" alt=""><span><b>${esc2(a.ad)}</b><small>👛 ${nokta(a.el)}</small><small>🔓 ${nokta(a.kilit)}</small><small>💪 ${nokta(a.kol)}</small></span><button class="sr-al" data-sr="al" data-id="${a.id}" ${S.para>=a.ucret&&s.adam.length<kap?'':'disabled'}>Tut<small>${a.ucret} akçe</small></button></div>`).join('')}</div>
  <div class="sy-btn2"><button data-sr="geri">↩ Tayfaya dön</button><span></span></div>`;return h;}
 if(r<2){h+=`<div class="sr-kilitli"><p>🔒 Tayfa kurmak için <b>Kabadayı</b> olmalısın.</p><p class="k">Puan getirenler: kese kesmek (+5), ev soymak (+8 ile +20), yük geçirmek (+10), mahalle şampiyonu (+10), namlıları devirmek (+15 ve fazlası).</p>
  ${RT.map((t,i)=>`<div class="sr-sat${i<=r?' on':''}"><b>${t.ik} ${t.ad}</b><small>${t.p} puan · ${t.acar}</small></div>`).join('')}</div>`;return h;}
 h+=`<div class="sr-baslik"><span>Tayfan ${s.adam.length}/${kap}</span><button class="sr-bul" data-sr="bul" ${s.adam.length<kap?'':'disabled'}>➕ Adam bul</button></div><div class="sr-liste">`;
 if(!s.adam.length)h+=`<p class="sy-not2 k">Henüz adamın yok. Meyhanede iş arayanlara bak.</p>`;
 s.adam.forEach(m=>{const d=m.durum==='is'?`${ISLER[m.is.t].ik} ${ekTR(esc2(shAd(m.is.sh)),'de')} · ${Math.max(0,m.is.bit-gun())} gün`:m.durum==='zindan'?`⛓ zindanda · ${Math.max(0,m.zb-gun())} gün`:'boşta';
  const bt=m.durum==='bos'?Object.keys(ISLER).map(k=>`<button class="sr-gn" data-sr="gonder" data-id="${m.id}" data-is="${k}" ${rutbe()>=ISLER[k].r?'':'disabled'}>${ISLER[k].ik}</button>`).join(''):m.durum==='zindan'?`<button class="sr-gn k" data-sr="kefalet" data-id="${m.id}" ${S.para>=120?'':'disabled'}>💰120</button>`:'';
  h+=`<div class="sr-adam"><img src="${porAdam(m)}" alt=""><span><b>${esc2(m.ad)}</b><small>👛${m.el} 🔓${m.kilit} 💪${m.kol} · sadakat ${m.sad}${m.g?' · '+m.g+' iş':''}</small><small class="d">${d}</small></span><span class="sr-bt">${bt}</span></div>`;});
 h+=`</div><div class="sy-alt">${r>=3?'🎩 Haftalık haraç kesesi her yedinci gün gelir. ':''}Adam göndermek için 👛 🔓 📦 düğmesine bas; sonucu birkaç gün sonra haber olarak gelir.</div>`;return h;}
function ac(m){UI.sr187=m||'tayfa';let o=document.getElementById('sr187');if(!o){o=document.createElement('div');o.id='sr187';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sr187');if(o)o.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapat(){UI.sr187=null;const o=document.getElementById('sr187');if(o)o.remove();try{render();}catch(e){}}
function tikla(b){const a=b.dataset.sr,s=ST();
 if(a==='kapat')return kapat();if(a==='ac')return ac('tayfa');if(a==='bul')return ac('bul');if(a==='geri')return ac('tayfa');
 if(a==='al'){const i=s.aday.findIndex(x=>x.id===b.dataset.id),A=s.aday[i];if(!A||S.para<A.ucret||s.adam.length>=kapasite())return;S.para-=A.ucret;s.aday.splice(i,1);s.adam.push(A);try{toast(`🤝 ${A.ad} tayfana katıldı.`);}catch(e){}return ac('tayfa');}
 if(a==='gonder'){gonder(b.dataset.id,b.dataset.is);return ciz();}
 if(a==='kefalet'){const m=s.adam.find(x=>x.id===b.dataset.id);if(m&&S.para>=120){S.para-=120;m.durum='bos';m.sad=Math.min(100,m.sad+10);try{toast(`💰 ${m.ad} kefaletle çıktı; minnettar (+10 sadakat).`);}catch(e){}}return ciz();}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sr]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sr187',e);}},true);
window.__sr187={ST,rutbe,puan,izin,EV_R,YUK_R,gunSR,gonder,adaylar,RT,kapasite,ac,kapat};

bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.sr187)gunSR();}catch(e){}return r;});
/* arka sokak paneli: rütbe şeridi, kilitli kartlar, rütbe adı */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;try{const s=ST(),r=rutbe(),T=RT[r],N=RT[r+1];
 h=h.replace(/Rütben: <b>([^<]+)<\/b>/,(m,eski)=>`Rütben: <b>${T.ad}</b>${/Serseri|Sokak adamı/.test(eski)?'':' · '+eski}`);
 const ser=`<button class="sr-serit" data-sr="ac"><span class="sr-sik">${T.ik}</span><span class="sr-st"><b>${T.ad}</b><span class="sy-nam"><i style="width:${N?Math.min(100,Math.round((s.sp-T.p)/(N.p-T.p)*100)):100}%"></i></span></span><span class="sr-ty">👥 ${r>=2?'Tayfa '+s.adam.length:'Tayfa 🔒'}</span></button>`;
 h=h.replace('<div class="sy-bant">',ser+'<div class="sy-bant">');
 if(r<1){h=h.replace('<small>Gece, kilit ve sessizlik</small>','<small>🔒 Yankesici olunca</small>').replace('<small>Yükü şehre sok</small>','<small>🔒 Yankesici olunca</small>');}
 }catch(e){}return h;}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sr187css';st.textContent=`
#sr187{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 url(kart/mekan/meyhane2.jpg) center/cover;color:#f3e6c6}
#sr187::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.88) 40%,rgba(10,6,4,.96))}
.sr-serit{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0 0;padding:7px 12px;border-radius:12px;border:1.5px solid #e0b354;background:linear-gradient(90deg,rgba(90,60,14,.9),rgba(30,18,8,.95));color:#f6e7c4;text-align:left}
.sr-sik{font-size:26px}.sr-st{flex:1;display:flex;flex-direction:column;gap:3px}.sr-st b{font-size:15px}.sr-ty{font-size:13px;white-space:nowrap}
.sr-rutbe{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;border:1.5px solid #e0b354;background:radial-gradient(circle at 15% 50%,rgba(170,110,30,.4),rgba(20,10,5,.85))}
.sr-ik{font-size:50px}.sr-rb{flex:1;display:flex;flex-direction:column;gap:3px}.sr-rb b{font-size:21px;color:#ffe2a0}.sr-rb small{font-size:12px;opacity:.85}
.sr-merdiven{display:flex;align-items:center;justify-content:center;gap:3px}.sr-merdiven i{width:34px;height:34px;border-radius:50%;border:2px solid #6a5a3a;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;background:rgba(0,0,0,.5);filter:grayscale(1);opacity:.6}
.sr-merdiven i.on{filter:none;opacity:1;border-color:#c99a3c}.sr-merdiven i.su{box-shadow:0 0 12px #ffd98a;border-color:#ffd98a}.sr-merdiven b{width:18px;height:2px;background:#6a5a3a}
.sr-kilitli{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}.sr-kilitli p{margin:0;font-size:14px}.sr-kilitli p.k{font-size:12.5px;opacity:.85}
.sr-sat{padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.4);display:flex;flex-direction:column;opacity:.65}.sr-sat.on{opacity:1;border:1px solid #c99a3c}.sr-sat b{font-size:14px}.sr-sat small{font-size:11.5px;opacity:.85}
.sr-baslik{display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#ffd98a}
.sr-bul{border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:14px}.sr-bul:disabled{opacity:.4}
.sr-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
.sr-adam{display:flex;align-items:center;gap:10px;padding:5px 8px;border-radius:12px;background:rgba(0,0,0,.45);border:1px solid rgba(201,154,60,.5)}
.sr-adam img{width:46px;height:54px;object-fit:cover;border-radius:8px;flex:none}.sr-adam.aday img{width:70px;height:82px}
.sr-adam>span:nth-child(2){flex:1;display:flex;flex-direction:column;line-height:1.2;min-width:0}.sr-adam b{font-size:14.5px}.sr-adam small{font-size:11.5px;opacity:.9}.sr-adam small.d{color:#e9cf96}
.sr-adam.aday small{font-size:13px;letter-spacing:1px;color:#ffd98a}.sr-bos{opacity:.25}
.sr-bt{display:flex;gap:4px}.sr-gn{width:38px;height:38px;border-radius:9px;border:1.5px solid #c99a3c;background:#3a2214;font-size:17px;padding:0}.sr-gn:disabled{opacity:.3}.sr-gn.k{width:auto;padding:0 8px;font-size:13px;color:#fff}
.sr-al{display:flex;flex-direction:column;align-items:center;border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:15px}.sr-al small{font-size:11px;opacity:.85}.sr-al:disabled{opacity:.4}
@media (max-height:700px){.sr-ik{font-size:38px}.sr-adam img{width:38px;height:44px}}`;document.head.appendChild(st);}
window.__sr187.ok=1;window.__sr187x=1;
})();
