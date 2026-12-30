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
 {ad:'Serseri',ik:'🧢',p:0,acar:'Kese kapma, yüzük oyunu, mahalle şampiyonu'},
 {ad:'Yankesici',ik:'👛',p:18,acar:'Konak soygunu, kaçak kayığı'},
 {ad:'Kabadayı',ik:'🗡',p:130,acar:'Kendi tayfan (3 adam), sahte belge, çete baskını'},
 {ad:'Sokak Ağası',ik:'🎩',p:320,acar:'Tayfa 6 adam, hazine konvoyu, haftalık haraç'},
 {ad:'Sokakların Sultanı',ik:'👑',p:650,acar:'Tayfa 10 adam, saray soygunu; her şehirde adın korkuyla anılır'}];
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
 const p=Math.max(8,Math.min(92,30+sk*12+m.g*1.5-__ar99.oku(sh)/3-(m.is.t==='ev'?5:0)));const r=R()*100;let msg;
 if(r<p){const brut=Math.round((I.p[0]+R()*(I.p[1]-I.p[0]))*(0.7+bOf(sh)*0.3)*(1+sk*0.08));
  if(m.sad<30&&R()<0.35){s.adam=s.adam.filter(x=>x!==m);msg=`🐍 ${m.ad} ${ekTR(shAd(sh),'de')}ki ${I.ad.toLocaleLowerCase('tr')} işinden ${brut} akçeyle döndü... sana değil. Ganimetle sırra kadem bastı.`;}
  else if(m.is.t==='ev'){const pay=Math.round(brut*0.3),net=Math.round((brut-pay)*0.35);S.para+=net;const g=sec(['gumus','gumus','mucevher','kumas']),n=1+(sk>=3?1:0);try{const y=YR();y.kacak=y.kacak||{};y.kacak[g]=(y.kacak[g]||0)+n;}catch(e){}const K=(window.__y85&&window.__y85.KACAK[g])||{ik:'📦',ad:g};m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;__ar99.ekle(sh,2);puan(1);
   msg=`🔓 ${m.ad} ${ekTR(shAd(sh),'de')} bir ev soydu: ${K.ik} ${K.ad} ×${n} ve ${net} akçe getirdi (atölyede işle).`;m.durum='bos';m.is=null;}
  else{const pay=Math.round(brut*0.3),net=brut-pay;S.para+=net;m.g++;m.sad=Math.min(100,m.sad+4);if(R()<0.25&&m[I.sk]<5)m[I.sk]++;__ar99.ekle(sh,2);puan(1);
   msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'den')} döndü: ${brut} akçe, payı ${pay}, sana ${net}.`;m.durum='bos';m.is=null;}}
 else if(r<p+(100-p)*0.55){m.durum='bos';m.is=null;m.sad=Math.max(0,m.sad-3);msg=`${I.ik} ${m.ad} ${ekTR(shAd(sh),'de')} eli boş döndü; iş kokmuş, vazgeçmiş.`;}
 else{m.durum='zindan';m.zb=gun()+10;m.is=null;m.sad=Math.max(0,m.sad-8);__ar99.ekle(sh,4);msg=`⛓ ${m.ad} ${ekTR(shAd(sh),'de')} yakalandı, zindanda. Kefaletini ödemezsen 10 gün yatacak.`;}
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
 if(r<2){h+=`<div class="sr-kilitli"><p>🔒 Tayfa kurmak için <b>Kabadayı</b> olmalısın.</p><p class="k">Puan getirenler: kese kapmak (+6), konak soymak (+10), kaçak kayığı (+14), sahte belge (+14), mahalle şampiyonu (+10), namlıları devirmek (+15 ve fazlası).</p>
  ${RT.map((t,i)=>`<div class="sr-sat${i<=r?' on':''}"><b>${t.ik} ${t.ad}</b><small>${t.p} puan · ${t.acar}</small></div>`).join('')}</div>`;return h;}
 h+=`<div class="sr-baslik"><span>Tayfan ${s.adam.length}/${kap}</span><button class="sr-bul" data-sr="bul" ${s.adam.length<kap?'':'disabled'}>➕ Adam bul</button></div><div class="sr-liste">`;
 if(!s.adam.length)h+=`<p class="sy-not2 k">Henüz adamın yok. Meyhanede iş arayanlara bak.</p>`;
 s.adam.forEach(m=>{const d=m.durum==='is'?`${ISLER[m.is.t].ik} ${ekTR(esc2(shAd(m.is.sh)),'de')} · ${Math.max(0,m.is.bit-gun())} gün`:m.durum==='zindan'?`⛓ zindanda · ${Math.max(0,m.zb-gun())} gün`:m.durum==='uzak'&&window.__is99?window.__is99.yazi(m):'boşta';
  const bt=m.durum==='bos'?Object.keys(ISLER).map(k=>`<button class="sr-gn" data-sr="gonder" data-id="${m.id}" data-is="${k}" ${rutbe()>=ISLER[k].r?'':'disabled'}>${ISLER[k].ik}</button>`).join('')+(window.__is99?`<button class="sr-gn" data-is99="${m.id}">🗺</button>`:''):m.durum==='zindan'?`<button class="sr-gn k" data-sr="kefalet" data-id="${m.id}" ${S.para>=120?'':'disabled'}>💰120</button>`:'';
  h+=`<div class="sr-adam"><img src="${porAdam(m)}" alt=""><span><b>${esc2(m.ad)}</b><small>👛${m.el} 🔓${m.kilit} 💪${m.kol} · sadakat ${m.sad}${m.g?' · '+m.g+' iş':''}</small><small class="d">${d}</small></span><span class="sr-bt">${bt}</span></div>`;});
 h+=`</div><div class="sy-alt">${r>=3?'🎩 Haftalık haraç kesesi her yedinci gün gelir. ':''}👛 🔓 📦 bu şehirde kısa iş, 🗺 uzak iş: hırsızlık, sabotaj, rüşvet, kervan haberi. Sonucu birkaç gün sonra haber gelir.</div>`;return h;}
function ac(m){UI.sr187=m||'tayfa';let o=document.getElementById('sr187');if(!o){o=document.createElement('div');o.id='sr187';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sr187');if(o)o.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapat(){UI.sr187=null;const o=document.getElementById('sr187');if(o)o.remove();try{render();}catch(e){}}
function tikla(b){const a=b.dataset.sr,s=ST();
 if(a==='kapat')return kapat();if(a==='ac')return ac('tayfa');if(a==='bul')return ac('bul');if(a==='geri')return ac('tayfa');
 if(a==='al'){const i=s.aday.findIndex(x=>x.id===b.dataset.id),A=s.aday[i];if(!A||S.para<A.ucret||s.adam.length>=kapasite())return;S.para-=A.ucret;s.aday.splice(i,1);s.adam.push(A);try{toast(`🤝 ${A.ad} tayfana katıldı.`);}catch(e){}return ac('tayfa');}
 if(a==='gonder'){gonder(b.dataset.id,b.dataset.is);return ciz();}
 if(a==='kefalet'){const m=s.adam.find(x=>x.id===b.dataset.id);if(m&&S.para>=120){S.para-=120;m.durum='bos';m.sad=Math.min(100,m.sad+10);try{toast(`💰 ${m.ad} kefaletle çıktı; minnettar (+10 sadakat).`);}catch(e){}}return ciz();}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sr]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sr187',e);}},true);
window.__sr187={ST,rutbe,puan,gunSR,gonder,adaylar,RT,kapasite,ac,kapat};

bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.sr187)gunSR();}catch(e){}return r;});
/* arka sokak paneli: rütbe şeridi, kilitli kartlar, rütbe adı */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;try{const s=ST(),r=rutbe(),T=RT[r],N=RT[r+1];
 h=h.replace(/Rütben: <b>([^<]+)<\/b>/,(m,eski)=>`Rütben: <b>${T.ad}</b>${/Serseri|Sokak adamı/.test(eski)?'':' · '+eski}`);
 const ser=`<button class="sr-serit" data-sr="ac"><span class="sr-sik">${T.ik}</span><span class="sr-st"><b>${T.ad}</b><span class="sy-nam"><i style="width:${N?Math.min(100,Math.round((s.sp-T.p)/(N.p-T.p)*100)):100}%"></i></span></span><span class="sr-ty">👥 ${r>=2?'Tayfa '+s.adam.length:'Tayfa 🔒'}</span></button>`;
 h=h.replace('<div class="sy-bant">',ser+'<div class="sy-bant">');
 }catch(e){}return h;}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sr187css';st.textContent=`
#sr187{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 url(kart/mekan/meyhane2.jpg) center/cover;color:#f3e6c6}
#sr187::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.88) 40%,rgba(10,6,4,.96))}
.sr-serit{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0 0;padding:7px 12px;border-radius:12px;border:1.5px solid #e0b354;background:linear-gradient(90deg,rgba(90,60,14,.9),rgba(30,18,8,.95));color:#f6e7c4;text-align:left}
.sr-sik{font-size:28px}.sr-st{flex:1;display:flex;flex-direction:column;gap:3px}.sr-st b{font-size:15px}.sr-ty{font-size:13px;white-space:nowrap}
.sr-rutbe{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;border:1.5px solid #e0b354;background:radial-gradient(circle at 15% 50%,rgba(170,110,30,.4),rgba(20,10,5,.85))}
.sr-ik{font-size:50px}.sr-rb{flex:1;display:flex;flex-direction:column;gap:3px}.sr-rb b{font-size:22px;color:#ffe2a0}.sr-rb small{font-size:13px;opacity:.85}
.sr-merdiven{display:flex;align-items:center;justify-content:center;gap:3px}.sr-merdiven i{width:34px;height:34px;border-radius:50%;border:2px solid #6a5a3a;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;background:rgba(0,0,0,.5);filter:grayscale(1);opacity:.6}
.sr-merdiven i.on{filter:none;opacity:1;border-color:#c99a3c}.sr-merdiven i.su{box-shadow:0 0 12px #ffd98a;border-color:#ffd98a}.sr-merdiven b{width:18px;height:2px;background:#6a5a3a}
.sr-kilitli{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}.sr-kilitli p{margin:0;font-size:15px}.sr-kilitli p.k{font-size:13px;opacity:.85}
.sr-sat{padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.4);display:flex;flex-direction:column;opacity:.65}.sr-sat.on{opacity:1;border:1px solid #c99a3c}.sr-sat b{font-size:15px}.sr-sat small{font-size:11px;opacity:.85}
.sr-baslik{display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#ffd98a}
.sr-bul{border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:15px}.sr-bul:disabled{opacity:.4}
.sr-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
.sr-adam{display:flex;align-items:center;gap:10px;padding:5px 8px;border-radius:12px;background:rgba(0,0,0,.45);border:1px solid rgba(201,154,60,.5)}
.sr-adam img{width:46px;height:54px;object-fit:cover;border-radius:8px;flex:none}.sr-adam.aday img{width:70px;height:82px}
.sr-adam>span:nth-child(2){flex:1;display:flex;flex-direction:column;line-height:1.2;min-width:0}.sr-adam b{font-size:15px}.sr-adam small{font-size:11px;opacity:.9}.sr-adam small.d{color:#e9cf96}
.sr-adam.aday small{font-size:13px;letter-spacing:1px;color:#ffd98a}.sr-bos{opacity:.25}
.sr-bt{display:flex;gap:4px}.sr-gn{width:38px;height:38px;border-radius:9px;border:1.5px solid #c99a3c;background:#3a2214;font-size:17px;padding:0}.sr-gn:disabled{opacity:.3}.sr-gn.k{width:auto;padding:0 8px;font-size:13px;color:#fff}
.sr-al{display:flex;flex-direction:column;align-items:center;border-radius:10px;border:1.5px solid #6fbf73;background:#1f4a22;color:#fff;padding:6px 12px;font-size:15px}.sr-al small{font-size:11px;opacity:.85}.sr-al:disabled{opacity:.4}
@media (max-height:700px){.sr-ik{font-size:38px}.sr-adam img{width:38px;height:44px}}`;document.head.appendChild(st);}
window.__sr187.ok=1;window.__sr187x=1;
})();

/* ================= ADIM 188: RÜTBEYLE GELEN BİLGİLER =================
   "Yasak bilgi" satın alma kalktı: bilgiler sokak rütbesiyle kendiliğinden gelir. Gizli işlerin kendisi oyun_56…59'dedir. */
(function(){
if(typeof window==='undefined'||window.__gi188)return;window.__gi188=1;
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.bilgi=y.bilgi||{};return y;};
const rutbe=()=>{try{return window.__sr187?window.__sr187.rutbe():0;}catch(e){return 0;}};
function bilgiEsitle(){try{const y=YR(),r=rutbe();if(r>=1){y.bilgi.cep=1;y.bilgi.kilit=1;}if(r>=2){y.bilgi.kirli=1;y.bilgi.sahte=1;}if(r>=3){y.bilgi.zehir=1;y.bilgi.barutk=1;}
 const k=r>=4?5:r>=3?3:r;if((y.kad134||0)<k)y.kad134=k;}catch(e){}}
try{bilgiEsitle();}catch(e){}
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
try{const f=gfn('gunIsle');if(typeof f==='function'){window.__giTmp=function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')bilgiEsitle();}catch(e){}return r;};(0,eval)('gunIsle=window.__giTmp');}}catch(e){}
try{const f=gfn('render');if(typeof f==='function'){window.__giTmp2=function(){try{if(UI&&UI.arkaSek==='bilgi')UI.arkaSek='dovus';}catch(e){}return f.apply(this,arguments);};(0,eval)('render=window.__giTmp2');}}catch(e){}
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;try{bilgiEsitle();if(UI.arkaSek==='bilgi')UI.arkaSek='dovus';
 h=h.replace(/<button class="[^"]*" data-a="krl" data-t="y85" data-k="sek" data-v="bilgi">[^<]*<\/button>/,'');}catch(e){}return h;}});}catch(e){}

})();

/* ================= ADIM 190: KÜÇÜK DÜZELTMELER =================
   1) Aynı ekranda bir düğmeye basınca (pazarda ürün, miktar, kategori) kaydırma yukarı atmasın.
   2) Düello bitince tek sonuç: sonuç kartında "Tamam" düello ekranını da kapatır, aynı yazı bir de üstte bildirim olarak çıkmaz. */
(function(){
if(typeof window==='undefined'||window.__dz190)return;window.__dz190=1;
const anahtar=()=>{try{return [S.ekran,S.mod,S.panel,UI.sekme,!!S.duello,!!S.savas,!!S.sohbet,!!S.tanis,!!S.huzur,UI.sy185||''].join('|');}catch(e){return '';}};
let sonAnahtar=null;const KAY=new Set();try{document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.nodeType===1)KAY.add(t);},true);}catch(e){}
try{const _r=render;render=function(){let kayit=null;const app=document.getElementById&&document.getElementById('app');
 try{if(app&&sonAnahtar===anahtar()){kayit=[];let el=null;KAY.forEach(e0=>{if(!e0.isConnected){KAY.delete(e0);return;}if(e0===app){kayit.push([-1,app.scrollTop,'#app']);return;}if(!app.contains(e0)||e0 instanceof SVGElement||e0.classList.contains('harkap')||!(e0.scrollTop>0))return;el=el||app.getElementsByTagName('*');kayit.push([Array.prototype.indexOf.call(el,e0),e0.scrollTop,e0.className]);});}}catch(e){kayit=null;}
 const r=_r.apply(this,arguments);
 try{const k=anahtar();if(kayit&&kayit.length&&k===sonAnahtar){const el=app.getElementsByTagName('*');kayit.forEach(([i,t,c])=>{if(i===-1){if(t>0)app.scrollTop=t;return;}let e=el[i];if(!e||e.className!==c){/* yapı biraz değiştiyse aynı sınıflı ilk kaydırılabilir öğe */e=Array.prototype.find.call(el,x=>!(x instanceof SVGElement)&&x.className===c&&x.scrollHeight>x.clientHeight+4);}if(e){e.scrollTop=t;KAY.add(e);}});}sonAnahtar=k;}catch(e){}
 return r;};}catch(e){}

/* 2) düello sonucu: tek ekran */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target;if(!b||b.id!=='s134b')return;
 setTimeout(()=>{try{const d=S.duello;if(d&&d.bitti&&typeof duelloKapat==='function'){const m=d.sonMetin;window.__sonSus=m;/* pencerede okundu: sonuç kartı ve bildirim yinelemesin */try{duelloKapat();}finally{window.__sonSus=null;}if(S.son&&S.son.metin===m)S.son=null;render();}}catch(e){}},30);},true);
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='dz190css';st.textContent=`.duelfs:not(.svfs) .dsonuc .as9s{display:none}body:has(#s134) #app .duelfs{visibility:hidden}`;document.head.appendChild(st);}
})();
/* 3) "Devam et" asla takılmasın: yükleme sırasında bir ekran hata verirse yarım kalan durumlar temizlenip tekrar denenir.
   Hiçbir durumda sessizce durmaz; açamazsa sebebini sayfanın içinde gösterir (alert iframe içinde çalışmaz). */
(function(){if(typeof document==='undefined'||!document.body||window.__dv190)return;window.__dv190=1;
 const kac=t=>String(t==null?'':t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const uyar=(bas,metin)=>{try{const e0=document.getElementById('uy190');if(e0)e0.remove();
  const d=document.createElement('div');d.id='uy190';
  d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:18px';
  d.innerHTML='<div style="max-width:330px;background:#141210;border:1px solid #5c4a22;border-radius:12px;padding:14px 16px;color:#ece6da;font:500 15px/1.5 Georgia,serif"><b style="color:#d4a84b;display:block;margin-bottom:6px">'+kac(bas)+'</b><div style="font-size:13px;word-break:break-word">'+kac(metin)+'</div><button id="uy190k" style="margin-top:12px;width:100%;background:transparent;border:1px solid #5c4a22;color:#d4a84b;border-radius:10px;padding:9px;font:inherit">Tamam</button></div>';
  document.body.appendChild(d);const kb=d.querySelector('#uy190k');if(kb)kb.onclick=()=>{try{d.remove();}catch(e){}};}catch(e){}};
 const SAHNE=['duello','savas','sohbet','tanis','huzur','hikayeKart','son','aktif','panel','kusatma','dal','konusma','olay161','enc','aw','sofra'];
 const temizle=o=>{SAHNE.forEach(x=>{try{delete o[x];}catch(e){}});
  try{Object.keys(o).forEach(x=>{const v=o[x];if(v&&typeof v==='object'&&!Array.isArray(v)&&(v.soz||v.anlat))delete o[x];});}catch(e){}return o;};
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="devam"]');if(!b)return;
  ev.preventDefault();ev.stopPropagation();
  let k=null,yh=null;try{k=yukle();}catch(e){yh=(e&&e.message)||String(e);}
  if(!k){
   /* kayıt duruyor ama yükleyici reddetti: yarım kalan sahneleri atıp bir daha dene */
   let ham=null,nd='';try{ham=localStorage.getItem(KAYIT);}catch(e){}if(!ham){try{ham=localStorage.getItem(YEDEK);if(ham)nd=' (yedekten)';}catch(e){}}
   let o=null,bz='';try{o=ham?JSON.parse(ham):null;}catch(e){bz=': '+((e&&e.message)||'');}
   if(o&&o.ad){const yedekHam=ham;try{o.ekran='oyun';temizle(o);localStorage.setItem(KAYIT,JSON.stringify(o));k=yukle();}catch(e){}
    if(!k){try{localStorage.setItem(KAYIT,yedekHam);}catch(e){}}}
   if(!k){let n='kayıt bulunamadı';
    if(ham&&!o)n='kayıt okunamadı'+bz;
    else if(o&&o.v!==SURUM)n='kayıt sürümü '+o.v+', oyun sürümü '+SURUM;
    else if(o&&!o.ad)n='kayıtta karakter yok (ekran: '+o.ekran+')';
    else if(o)n='kayıt açılmıyor (ekran: '+o.ekran+', '+o.gun+'. gün)';
    if(yh)n+=' · hata: '+yh;
    try{if(window.console)console.error('devam-tani',n,yh);}catch(e){}
    uyar('Devam edilemedi',n+nd+'. Kayıtlar ekranından eski bir kaydı açmayı deneyebilirsin.');return;}}
  const kur=()=>{S=k;if(!S.intikam){intikamKur();S.parsomen=false;}S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';if(S.duello&&!S.duello.bitti)duelloTur();render();};
  try{try{SFX.can();}catch(e){}kur();}
  catch(e1){if(window.console)console.error('devam',e1);
   /* 1. kurtarma: yarım kalan sahneleri at */
   try{k=temizle(yukle()||{});k.ekran='oyun';kur();}
   catch(e2){if(window.console)console.error('devam2',e2);
    /* 2. kurtarma: sahneleri at, haritaya dön, paneli kapat */
    try{k=temizle(yukle()||{});k.ekran='oyun';k.mod='sehir';k.panel=null;k.yolcu=null;k.yol=null;UI.sekme='karakter';kur();}
    catch(e3){if(window.console)console.error('devam3',e3);
     uyar('Kayıt açılırken hata',((e3&&e3.message)||String(e3))+' · ilk hata: '+((e1&&e1.message)||String(e1)));return;}}}
  try{zamanla();}catch(e){}},true);})();
/* kullanıcı isteği: üstte çıkan kırmızı bildirim (toast) her yerden kaldırıldı; sonuçlar kartlarda */
(function(){if(typeof document==='undefined'||!document.head)return;const st=document.createElement('style');st.textContent='#toast{display:none!important}';document.head.appendChild(st);})();

/* ================= ADIM 191: ARKA SOKAK EĞİTİM KARTLARI =================
   Her yeni işin ekranı ilk açıldığında resimli, kısa bir "nasıl oynanır" kartı çıkar.
   Sonradan sağ alttaki ❔ ile yeniden açılır. */
(function(){
if(typeof window==='undefined'||window.__tk191)return;window.__tk191=1;
const K={
 /* ---- şehir yapıları ---- */
 pazar:{ad:'Pazar',ik:'⚖',img:'kart/mekan/pazar.jpg',m:[['🟢','<b>Ucuz</b> olanı al'],['🔴','<b>Pahalı</b> şehirde sat'],['🗡','Silah tezgâhı da burada']]},
 arena:{ad:'Arena',ik:'🏟',img:'kart/arka/arena.jpg',m:[['⚔','<b>Dövüş:</b> akçe ve nam'],['🪖','<b>Asker al:</b> ordun büyür'],['🏆','<b>Turnuva:</b> üç tur, büyük ödül']]},
 han:{ad:'Han',ik:'🏚',img:'kart/mekan/han.jpg',m:[['🛏','<b>Kal:</b> can ve enerji dolar'],['🗣','<b>Hancı:</b> haber ve iş'],['🧑‍🤝‍🧑','<b>Yoldaş</b> burada bulunur']]},
 tuccar:{ad:'Tüccar',ik:'🧳',img:'kart/mekan/pazar2.jpg',m:[['👘','<b>Terzi:</b> iyi giyin, saygı gör'],['🐪','<b>Kervan:</b> senin yerine ticaret'],['📚','<b>Sahaf:</b> kitap, kalıcı beceri']]},
 demirci:{ad:'Demirci',ik:'⚒',img:'kart/mekan/demirhane.jpg',m:[['🗡','<b>Silah</b> dövdür'],['🛡','<b>Zırh</b> al'],['🔨','Zanaatin artınca kalite artar']]},
 lord:{ad:'Lordun salonu',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🙇','<b>Huzur:</b> konuş, gönlünü kazan'],['🎁','<b>Hediye:</b> ilişki artar'],['📜','<b>Hizmet:</b> maaş, tımar, ordu']]},
 banka:{ad:'Sarraf',ik:'🏦',img:'kart/mekan/sarraf.jpg',m:[['💰','<b>Yatır:</b> faiz kazan'],['📝','<b>Borç al:</b> zamanında öde'],['⚠','Ödemeyene sarraf peşine düşer']]},
 mulk:{ad:'Mülk',ik:'🏡',img:'kart/mekan/hazine.jpg',m:[['🌾','<b>Çiftlik, maden, han</b> al'],['📈','Her hafta gelir'],['⏳','Kendini ~10 haftada öder']]},
 atolye0:{ad:'Atölye',ik:'🏗',img:'kart/mekan/atolye.jpg',m:[['🏗','<b>Kur</b>, kendi üretsin'],['💵','Her hafta satar'],['🌾','Hammadde yakınsa kâr artar']]},
 kervan:{ad:'Kervan',ik:'🐪',img:'kart/mekan/pazar2.jpg',m:[['🧑‍💼','<b>Kervanbaşı</b> tut'],['🛡','<b>Muhafız</b> koy, yağma azalır'],['💵','Kâr kendiliğinden gelir']]},
 sahaf:{ad:'Sahaf',ik:'📚',img:'kart/mekan/kutuphane.jpg',m:[['📖','<b>Kitap al</b>, oku'],['⭐','Beceri kalıcı artar'],['🔎','Kitap nadir; görünce al']]},
 mekan:{ad:'Mekân',ik:'🕌',img:'kart/mekan/cami.jpg',m:[['🙏','<b>İbadet:</b> can ve ordu morali'],['🧑‍🤝‍🧑','Kişilerle tanış']]},
 harita:{ad:'Dünya haritası',ik:'🗺',img:'kart/mekan/ordugah.jpg',m:[['👆','<b>Şehre dokun</b>, yola çık'],['🍞','<b>Erzak</b> al, yolda tükenmesin'],['🏴','Haydutları kovala, yağmala']]},
 arka:{ad:'Arka sokaklar',ik:'🕶',img:'kart/arka/sokak.jpg',m:[['🥊','<b>Yasak dövüş:</b> saygı kazan'],['🕶','<b>Gizli işler:</b> kese, baskın, soygun'],['🔥','Dikkat: <b>aranma</b> artar']]},
 /* ---- arka sokak işleri ---- */
 namli:{ad:'Sokağın Namlıları',ik:'🏆',img:'kart/cep/cukur.jpg',m:[['🥊','Önce <b>mahalle şampiyonunu</b> yen'],['📍','Aynı şehirde, <b>3 sıra üstüne</b> meydan oku'],['👑','Bir numara: <b>Demir Dalan</b>']]},
 tayfa:{ad:'Tayfa',ik:'👥',img:'kart/arka/sokak.jpg',m:[['🤝','<b>Adam</b> tut'],['🗺','<b>İşe</b> gönder'],['💵','Haftalık pay öde']]},
 atolye:{ad:'Atölye · kara borsa',ik:'⚒',img:'kart/mekan/atolye.jpg',m:[['🎒','Çalıntı mal <b>ham satılmaz</b>'],['⚒','Atölyede <b>işle</b>'],['🕶','<b>Kara borsada</b> sat']]},
 /* ---- devlet ve savaş ---- */
 divan:{ad:'Divan',ik:'🏛',img:'kart/mekan/divan.jpg',m:[['🗳','Lordlar <b>oy</b> verir'],['🎖','<b>Nüfuzla</b> ikna et'],['🏰','Tımar ve savaş burada karar']]},
 sefer:{ad:'Ortak sefer',ik:'🚩',img:'kart/mekan/ordugah.jpg',m:[['📜','Ulak gelir: <b>katıl</b>'],['🥁','Orduyla <b>yürü</b>'],['🏰','Hücumu sen aç, ganimet al']]},
 in:{ad:'Eşkıya ini',ik:'🏕',img:'kart/savas/arazi_orman.jpg',m:[['🌙','<b>Gece baskını:</b> nöbetçileri yen'],['👑','Sonda <b>reis</b> çıkar'],['💰','Yağma ve esirler senin']]},
 duello:{ad:'Rakibin duruşunu oku',ik:'⚔',ozel:1}};

function aktif(){try{
 const gor=el=>!!(el&&(el.offsetParent!==null||el.getClientRects().length));
 if(gor(document.querySelector('#nf193 .nf-liste')))return 'divan';
 if(gor(document.querySelector('#sf194')))return 'sefer';
 if(gor(document.querySelector('.in195 .in-bil')))return 'in';
 if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&document.querySelector('.duelfs'))return 'duello';
 if(document.getElementById('gz52'))return null;/* gizli işlerin kendi anlatımı var */
 if(UI.sy185)return 'namli';
 if(UI.sr187)return 'tayfa';
 if(S.panel==='arka'&&(UI.arkaSek==='atolye'||UI.arkaSek==='kbors'))return 'atolye';
 if(S.ekran!=='oyun'||S.hikayeKart||S.sohbet||S.konusma||S.enc||S.yerOlay||S.savas||S.duello||S.kusatma)return null;
 if(S.mod==='dunya'&&!S.panel&&!(S.aktif&&!S.aktif.durdu))return 'harita';
 const p=S.panel||'';if(!p)return null;
 if(p==='tuccar'){const t=UI.tucSek;return (t==='kervan'||t==='sahaf')?t:'tuccar';}
 if(p.startsWith('m_'))return 'mekan';if(p==='atolye')return 'atolye0';
 return ({pazar:1,arena:1,han:1,demirci:1,lord:1,banka:1,mulk:1,arka:1,kervan:1})[p]?p:null;}catch(e){}return null;}
function durusHTML(){const st=(S.duello&&S.duello.set179)||'kabadayi';
 const P=[[2,'⟵ Soldan savuruyor','🛡 Sol blok'],[3,'Sağdan savuruyor ⟶','🛡 Sağ blok'],[4,'⬇ Tepeden indiriyor','⬇ Eğil'],[5,'Solunu kapattı','⚔ Sağ vuruş'],[6,'Sağını kapattı','⚔ Sol vuruş'],[7,'Dengesi bozuk','⚔ Hemen vur']];
 return `<div class="tk-kart dr195"><div class="tk-ic"><small>Nasıl oynanır · tur durdu</small><b>⚔ Rakibin duruşunu oku</b>
 <p class="dr-not">Rakip vurmadan önce kolunu ve kılıcını kaldırır. Duruşa bak, alttaki düğmeye bas.</p>
 <div class="dr-iz">${P.map(([k,a,b])=>`<div><i style="background-image:url(kart/duel/${st}.webp);background-position:${((k-1)/6*100).toFixed(3)}% 0"></i><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <p class="dr-not">Ok her zaman çıkmaz; dövüş becerin arttıkça daha sık görürsün. Sağ üstteki ❔ bu kartı yeniden açar.</p>
 <button class="tk-ok" data-tk="ok">Anladım, devam</button></div></div>`;}
function goster(k){const T=K[k];if(!T)return;let o=document.getElementById('tk191');if(!o){o=document.createElement('div');o.id='tk191';document.body.appendChild(o);}
 if(T.ozel){o.innerHTML=durusHTML();return;}
 o.innerHTML=`<div class="tk-kart"><div class="tk-res" style="background-image:url(${(window.__krallik&&__krallik.yer||String)(T.img)})"><span>${T.ik}</span></div><div class="tk-ic"><small>Nasıl oynanır</small><b>${T.ad}</b>
  ${T.m.map(([i,t])=>`<div class="tk-m"><i>${i}</i><span>${t}</span></div>`).join('')}<button class="tk-ok" data-tk="ok">Anladım</button></div></div>`;}
function kapat(){const o=document.getElementById('tk191');if(o)o.remove();try{if(S.duello&&!S.duello.bitti&&S.duello.faz==='sec'&&typeof duelloSaat==='function'){duelloSaat();render();}}catch(e){}}
let son=null;
function bak(){if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const k=aktif();
 let q=document.getElementById('tk191q');
 if(!k){if(q)q.remove();son=null;return;}
 if(!q){q=document.createElement('button');q.id='tk191q';q.dataset.tk='q';q.textContent='❔';document.body.appendChild(q);}
 q.dataset.k=k;
 /* 30 Aralık (eleştirmen: ilk iki dakikada beş "Nasıl oynanır" kartı): öğretici parmağı yol gösterirken kart kendiliğinden açılmaz; o yer öğreticiden sonra ilk girişte anlatılır. Düello kartı kalır (tur durur, okumayı o öğretir). */
 if(k!==son&&k!=='duello'&&S.rp229z&&!S.rp229serbest)return;
 if(k!==son){son=k;S.tanit=S.tanit||{};const a='x191_'+k;if(S.tanit[a]==null){S.tanit[a]=S.gun||0;if(!S.ogretici&&!document.getElementById('tk191')){try{goster(k);}catch(e){}}}}}
if(typeof document!=='undefined'&&document.body){setInterval(bak,350);
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-tk]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.dataset.tk==='ok')kapat();else if(b.dataset.tk==='q')goster(b.dataset.k);},true);}
window.__tk191={goster,K,aktif};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='tk191css';st.textContent=`
#tk191{position:fixed;inset:0;z-index:9800;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72);animation:tkAc .25s ease-out}
@keyframes tkAc{from{opacity:0}}
.tk-kart{width:100%;max-width:400px;max-height:94vh;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:2px solid #e0b354;background:#1c120a;color:#f3e6c6;box-shadow:0 10px 40px rgba(0,0,0,.8);animation:syPop .4s ease-out}
.tk-res{position:relative;height:150px;flex:none;background:center/cover}.tk-res::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,#1c120a)}
.tk-res span{position:absolute;left:14px;bottom:-4px;z-index:1;font-size:44px;filter:drop-shadow(0 3px 6px #000)}
.tk-ic{display:flex;flex-direction:column;gap:9px;padding:6px 16px 16px;overflow:auto}
.tk-ic>small{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.tk-ic>b{font-size:22px;color:#ffe2a0;margin-top:-6px}
.tk-m{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35}.tk-m i{font-style:normal;font-size:19px;width:26px;flex:none;text-align:center}.tk-m b{color:#ffd98a}
.tk-ok{margin-top:6px;min-height:50px;border-radius:12px;border:1.5px solid #ffd98a;background:linear-gradient(180deg,#c99a3c,#8a6420);color:#1c1008;font-size:17px;font-weight:700}
#tk191q{position:fixed;right:max(10px,calc(50% - 197px));top:auto;bottom:calc(74px + env(safe-area-inset-bottom));z-index:9650;width:34px;height:34px;padding:0;border-radius:50%;border:1.5px solid #c99a3c;background:rgba(20,12,6,.85);font-size:19px;box-shadow:0 3px 10px rgba(0,0,0,.6)}
/* 199: resim önde, kısa satırlar */
.tk-res{height:min(34vh,230px)!important}.tk-ic{gap:8px!important;padding:4px 14px 14px!important}
.tk-m{align-items:center!important;gap:12px!important;font-size:17px!important;line-height:1.25!important;background:rgba(255,255,255,.045);border:1px solid rgba(224,179,84,.25);border-radius:12px;padding:9px 12px}
.tk-m i{font-size:28px!important;width:34px!important}
@media (max-height:700px){.tk-res{height:120px!important}.tk-m{font-size:15px!important;padding:7px 10px}}`;document.head.appendChild(st);}
})();

/* düello sırasında eğitim kartı açıkken tur süresi işlemesin */
(function(){if(typeof window==='undefined'||typeof duelloCevap!=='function')return;const f=duelloCevap;
 window.__dc191=function(c){if(c==null&&typeof document!=='undefined'&&document.getElementById&&document.getElementById('tk191')&&S.duello&&!S.duello.bitti){try{S.duello.basla=Date.now();duelloSaat();}catch(e){}return;}return f.apply(this,arguments);};
 try{(0,eval)('duelloCevap=window.__dc191');}catch(e){}
 if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent=`.dr195 .tk-ic{max-height:92vh;overflow:hidden}.dr195 .dr-not{font-size:13px;margin:4px 0;opacity:.85;line-height:1.35}
.dr-iz{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.dr-iz>div{display:flex;flex-direction:column;align-items:center;text-align:center;background:rgba(0,0,0,.28);border-radius:9px;padding:4px 2px}
.dr-iz i{display:block;width:100%;aspect-ratio:360/470;max-height:17vh;background-size:700% 100%;background-repeat:no-repeat}
.dr-iz span{font-size:11px;line-height:1.2;color:#f1dfb4;margin-top:2px}.dr-iz b{font-size:13px;color:#ffd98a;margin-top:1px}`;document.head.appendChild(st);}})();

/* ================= ADIM 192: ŞEHRİN HALİ — refah · sadakat · güvenlik (Bannerlord gibi) =================
   💰 Refah: pazar ve atölye kârını, şehrin vergisini belirler. Kıtlık, yağma, kuşatma, el değiştirme düşürür.
   🤝 Sadakat: halkın efendisine bağlılığı. Düşükse garnizon zayıflar, isyan çıkar. Senin şehrinde "huzur" ile aynıdır.
   🛡 Güvenlik: muhafız ve devriye. Yüksekse arka sokak işleri zorlaşır; suç arttıkça düşer.
   Her şehirde bir şerit; dokununca açıklama ve (senin şehrinde) şenlik, devriye, çarşı yatırımı. */
(function(){
if(typeof window==='undefined'||window.__sh192)return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const bOf=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const benim=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const taban=c=>({refah:38+bOf(c)*12,sadakat:58,guvenlik:55+bOf(c)*5});
function D(){return S.sh192=S.sh192||{s:{},sahip:{},heat:0,son:{}};}
function H(c){const d=D();let h=d.s[c];if(!h){const t=taban(c),r=((c.charCodeAt(0)*7+c.length*13)%17)-8;h=d.s[c]={refah:cl(t.refah+r,10,95),sadakat:cl(t.sadakat-r/2,10,95),guvenlik:t.guvenlik};}
 if(benim(c))h.sadakat=S.mulk[c].huzur;return h;}
function etki(c,k,n){if(!c||!CITIES[c])return;const h=H(c);if(k==='sadakat'&&benim(c)){S.mulk[c].huzur=cl(S.mulk[c].huzur+n,0,100);h.sadakat=S.mulk[c].huzur;return;}h[k]=cl(Math.round(h[k]+n),0,100);}
const refahCarp=c=>0.7+H(c).refah/170;
const guv=c=>H(c).guvenlik;

/* ---- etkiler ---- */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__shTmp=fab(f);try{(0,eval)(ad+'=window.__shTmp');}catch(e){}}
bagla('mulkGelir',f=>function(c){return Math.round(f.apply(this,arguments)*refahCarp(c));});
bagla('sehirGarnizon',f=>function(c){const g=f.apply(this,arguments);try{if(!benim(c))return Math.round(g*(0.72+H(c).sadakat/180));}catch(e){}return g;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{etki(c,'refah',-15);etki(c,'guvenlik',-25);}catch(e){}return r;});
function haftalik(){const d=D();Object.keys(CITIES).forEach(c=>{const h=H(c),t=taban(c);
  h.refah=cl(h.refah+Math.sign(t.refah-h.refah)*Math.min(2,Math.abs(t.refah-h.refah)),0,100);
  if(!benim(c))h.sadakat=cl(h.sadakat+Math.sign(t.sadakat-h.sadakat)*Math.min(2,Math.abs(t.sadakat-h.sadakat)),0,100);
  h.guvenlik=cl(h.guvenlik+Math.sign(t.guvenlik-h.guvenlik)*Math.min(h.guvenlik<35?5:2,Math.abs(t.guvenlik-h.guvenlik)),0,100);
  /* sadakat refahı izler: yoksul şehir efendisine küser */
  if(h.refah<30&&!benim(c))h.sadakat=cl(h.sadakat-2,0,100);
  if(benim(c)&&h.refah<30)S.mulk[c].huzur=cl(S.mulk[c].huzur-1,0,100);
  /* isyan: yabancı şehirde sadakat dipteyse */
  if(!benim(c)&&h.sadakat<20&&Math.random()<0.15){h.sadakat=45;h.refah=cl(h.refah-10,0,100);h.guvenlik=cl(h.guvenlik-15,0,100);
   try{S.garAI=S.garAI||{};S.garAI[c]=Math.round((S.garAI[c]||0)-sehirGarnizon(c)*0.25);}catch(e){}
   try{akisEkle(`🔥 ${CITIES[c].ad} halkı ${ekTR(lordAd(c),'ye')} karşı ayaklandı! Garnizon kırıldı; şehir şimdi zayıf.`,'dunya');}catch(e){}}});}
function gunluk(){const d=D();
 /* el değişen şehirler */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(d.sahip[c]&&d.sahip[c]!==s){etki(c,'refah',-12);const h=H(c);if(!benim(c))h.sadakat=30;h.guvenlik=cl(h.guvenlik-20,0,100);}d.sahip[c]=s;});
 /* oyuncunun bulunduğu şehirde artan aranma = suç = güvenlik düşer */
 try{const y=(S.yeralti&&S.yeralti.heat)||0;if(d.hs===S.sehir&&y>d.heat&&S.sehir)etki(S.sehir,'guvenlik',-(y-d.heat)*0.6);d.heat=y;d.hs=S.sehir;}catch(e){}
 /* kuşatma altındaki şehir */
 try{if(S.kusatma&&S.kusatma.sehir)etki(S.kusatma.sehir,'refah',-1);}catch(e){}
 if(S.gun%7===0)haftalik();}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
/* dünya haberlerinde kuşatma ve yağma geçen şehir etkilenir */
bagla('akisEkle',f=>function(m){try{if(typeof m==='string'&&/kuşat|yağma|yaktı|talan/i.test(m)){Object.keys(CITIES).forEach(c=>{if(m.indexOf(CITIES[c].ad)>=0)etki(c,'refah',/yağma|talan|yaktı/i.test(m)?-6:-3);});}}catch(e){}return f.apply(this,arguments);});

/* ---- şerit ve kart ---- */
const renk=v=>v>=65?'#7ccf8a':v>=35?'#e8c070':'#e8806a';
const kelime=(k,v)=>({refah:v>=65?'Zengin':v>=35?'Orta halli':'Yoksul',sadakat:v>=65?'Bağlı':v>=35?'Kararsız':'Huzursuz',guvenlik:v>=65?'Sıkı':v>=35?'Normal':'Kanunsuz'})[k];
function serit(c){const h=H(c);return `<button class="sh-serit" data-sh="ac">${[['refah','💰'],['sadakat','🤝'],['guvenlik','🛡']].map(([k,i])=>`<span><i>${i}</i><b style="color:${renk(h[k])}">${kelime(k,h[k])}</b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em></span>`).join('')}</button>`;}
const EYL={senlik:{ad:'Şenlik düzenle',ik:'🎉',k:'sadakat',n:10,ek:['refah',-2],f:b=>200*b,not:'Halka yemek, helva, cirit: gönüller kazanılır.'},
 devriye:{ad:'Devriye artır',ik:'🛡',k:'guvenlik',n:15,f:b=>150*b,not:'Gece bekçileri, mahalle subaşıları.'},
 yatirim:{ad:'Çarşıya yatırım',ik:'🏗',k:'refah',n:8,f:b=>400*b,not:'Bedesten onarımı, yeni dükkânlar, yol.'},
 sadaka:{ad:'Fakirlere sadaka',ik:'🤲',k:'refah',n:2,f:b=>50*b,not:'Aşevine bağış; halk ve bey seni anar.'}};
function kartHTML(c){const h=H(c),b=bOf(c),ben=benim(c),d=D();d.son[c]=d.son[c]||{};
 const sat=(k,i,ad,acik)=>`<div class="sh-sat"><i>${i}</i><div><b>${ad} <span style="color:${renk(h[k])}">${h[k]} · ${kelime(k,h[k])}</span></b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em><small>${acik}</small></div></div>`;
 const L=ben?['senlik','devriye','yatirim']:['sadaka'];
 return `<div class="sh-kart"><div class="sh-ust"><b>🏙 ${CITIES[c].ad} · şehrin hali</b><button class="sy-x" data-sh="kapat">✕</button></div>
 ${sat('refah','💰','Refah',`Pazar ve atölye kârı ${Math.round((refahCarp(c)-1)*100)>=0?'+':''}${Math.round((refahCarp(c)-1)*100)}%${ben?', vergi de buna bağlı':''}. Kıtlık, yağma ve kuşatma düşürür.`)}
 ${sat('sadakat','🤝',ben?'Sadakat (huzur)':'Sadakat',ben?'15\'in altına düşerse halk ayaklanır. Vergi, vali ve refah etkiler.':`Efendisine bağlılık. Düşükse garnizon zayıf (${Math.round((0.72+h.sadakat/180-1)*100)}%), 20'nin altında isyan çıkabilir.`)}
 ${sat('guvenlik','🛡','Güvenlik','Yüksekse muhafızlar sıkı, arka sokak işleri zor. Suç işledikçe düşer.')}
 <div class="sh-eyl">${L.map(k=>{const E=EYL[k],m=E.f(b),bekle=(d.son[c][k]||-99)+(k==='sadaka'?15:30)-(S.gun||0);return `<button data-sh="e" data-k="${k}" ${S.para>=m&&bekle<=0?'':'disabled'}><span>${E.ik}</span><b>${E.ad}</b><small>${bekle>0?bekle+' gün sonra':m+' akçe'}</small></button>`;}).join('')}</div>
 <p class="sh-not">${ben?'Bu şehir senin: yatırımların doğrudan geliri ve huzuru etkiler.':'Bu şehir senin değil; ama hali ticaretini ve arka sokak işlerini etkiler.'}</p></div>`;}
function ac(){let o=document.getElementById('sh192');if(!o){o=document.createElement('div');o.id='sh192';document.body.appendChild(o);}o.innerHTML=kartHTML(S.sehir);}
function kapat(){const o=document.getElementById('sh192');if(o)o.remove();try{render();}catch(e){}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sh]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sh,c=S.sehir;if(a==='ac')return ac();if(a==='kapat')return kapat();
 if(a==='e'){const E=EYL[b.dataset.k],m=E.f(bOf(c)),d=D();if(S.para<m)return;S.para-=m;etki(c,E.k,E.n);if(E.ek)etki(c,E.ek[0],E.ek[1]);d.son[c]=d.son[c]||{};d.son[c][b.dataset.k]=S.gun||0;
  if(b.dataset.k==='sadaka'){try{S.lordIliski[c]=cl((S.lordIliski[c]||0)+2,-100,100);S.halkSev=cl((S.halkSev==null?50:S.halkSev)+2,0,100);}catch(e){}}
  try{toast(`${E.ik} ${E.ad}: ${CITIES[c].ad} ${E.k==='refah'?'refahı':E.k==='sadakat'?'sadakati':'güvenliği'} +${E.n}`);}catch(e){}ac();}},true);
bagla('render',f=>function(){const r=f.apply(this,arguments);try{const k=document.querySelector('#app .ks-kim');if(k&&S.sehir&&!k.parentNode.querySelector('.sh-serit')){const d=document.createElement('div');d.innerHTML=serit(S.sehir);k.parentNode.insertBefore(d.firstChild,k);}}catch(e){}return r;});
window.__sh192={H,etki,refahCarp,guv,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sh192css';st.textContent=`
.sh-serit{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin:6px 0 2px;padding:6px 8px;border-radius:10px;border:1px solid rgba(201,154,60,.5);background:rgba(0,0,0,.35);color:#f3e6c6}
.sh-serit span{display:flex;flex-direction:column;align-items:center;gap:2px}.sh-serit i{font-style:normal;font-size:13px}.sh-serit b{font-size:11px}
.sh-serit em,.sh-sat em{display:block;width:100%;height:4px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.sh-serit u,.sh-sat u{display:block;height:100%}
#sh192{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(0,0,0,.72)}
.sh-kart{width:100%;max-width:410px;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;border:2px solid #c99a3c;background:linear-gradient(180deg,#24170c,#140c06);color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7)}
.sh-ust{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#ffd98a}
.sh-sat{display:flex;gap:10px}.sh-sat>i{font-style:normal;font-size:22px}.sh-sat>div{flex:1;display:flex;flex-direction:column;gap:3px}.sh-sat b{font-size:15px}.sh-sat small{font-size:13px;opacity:.8}.sh-sat em{height:6px}
.sh-eyl{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px}
.sh-eyl button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4}.sh-eyl button:disabled{opacity:.4}
.sh-eyl span{font-size:22px}.sh-eyl b{font-size:13px}.sh-eyl small{font-size:11px;opacity:.8}
.sh-not{font-size:13px;opacity:.75;margin:0}`;document.head.appendChild(st);}
})();

/* ================= ADIM 193: NÜFUZ VE DİVAN OYLAMASI (Bannerlord'daki krallık kararları gibi) =================
   🎖 Nüfuz: zaferler, fetihler, turnuvalar ve hizmetle kazanılır; divanda oyları çevirmeye harcanır.
   Sancakbeyi/tımarlı isen devletin beyleri ~3 haftada bir divanda oylar: savaş, barış, yasa, yeni alınan şehrin tımarı.
   Kendi devletin varsa ordu ağaları, esnaf ve ulema oylar: savaş, barış, ferman.
   Her beyin huyu ve sana bakışı oyunu belirler; nüfuzunla kararsızı kazanır, karşıdakini ikna edersin. Kaybeden taraf sana küser. */
(function(){
if(typeof window==='undefined'||window.__nf193)return;window.__nf193=1;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rn=Math.random,sec=a=>a[Math.floor(rn()*a.length)];
const gun=()=>S.gun||0;
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const kAd=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const kisa=x=>String(x).split(' ').slice(-2).join(' ');
const HUKUMDARMI=c=>/Padişah|Sultan|Şah\b|Kral|Çar\b|Doj|İmparator|Kaiser|Roi|Re\b/i.test(lAd(c));
const lAd=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return c;}}};
function NF(){const n=S.nf193=S.nf193||{n:5,son:gun(),oy:null,ert:0,gec:[],timar:{},yeni:{},sahip:{}};return n;}
const nufuz=()=>{const n=NF();if(!isFinite(n.n))n.n=5;return Math.floor(n.n);};
function nEkle(x,neden){const n=NF();if(!isFinite(n.n))n.n=5;if(!isFinite(x))return;n.n=Math.max(0,n.n+x);if(x>=3&&neden)try{toast(`🎖 Nüfuz +${Math.round(x)} · ${neden}`);}catch(e){}}
function devlet(){try{if(S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord){const k=sahipOf(S.hizmet.lord);if(k&&k!=='oyuncu')return {tip:'vasal',k};}
 if(typeof mulkler==='function'&&mulkler().length)return {tip:'hukumdar',k:'oyuncu'};}catch(e){}return null;}
const huy=c=>{try{return window.__lh175.huylar(c);}catch(e){return [];}};
const HUY_AD={comert:'💰',onurlu:'⚖',hilekar:'🦊',gaddar:'🗡',merhamet:'🕊',sakaci:'😄',kibirli:'👑',dindar:'📿'};
const DUSM=k=>{try{return [...new Set(DUSMANLAR.filter(x=>x[0]===k||x[1]===k).map(x=>x[0]===k?x[1]:x[0]))].filter(x=>x!==k&&Object.keys(CITIES).some(c=>sahipOf(c)===x));}catch(e){return [];}};

/* ---- yasalar ---- */
const YASA={
 osur:{ad:'Ağır öşür',ik:'💰',not:'Hazine dolar; köylü ezilir.',etki:{refah:-6,sadakat:-4},huy:{gaddar:2,kibirli:1,hilekar:1,merhamet:-2,comert:-1}},
 bekci:{ad:'Yol ve çarşı bekçileri',ik:'🛡',not:'Suç azalır; masrafı esnafa kalır.',etki:{guvenlik:12,refah:-2},huy:{onurlu:2,gaddar:1,hilekar:-2}},
 ikram:{ad:'Bayram ikramı',ik:'🎉',not:'Halk sevinir; hazine sarsılır.',etki:{sadakat:8,refah:-3},huy:{comert:2,dindar:1,sakaci:1,kibirli:-1}},
 gumruk:{ad:'Gümrük indirimi',ik:'🐪',not:'Kervanlar çoğalır; beylerin geliri azalır.',etki:{refah:7,guvenlik:-3},huy:{comert:1,hilekar:1,sakaci:1,kibirli:-1,gaddar:-1}},
 medrese:{ad:'Medrese ve imaret vakfı',ik:'📿',not:'Halkın gönlü ve ulema memnun.',etki:{sadakat:6,refah:1},huy:{dindar:2,merhamet:1,onurlu:1,hilekar:-1}}};
const HUY_SAVAS={gaddar:2,kibirli:1.5,onurlu:0.5,hilekar:0.5,merhamet:-2,dindar:-0.5,comert:-0.5,sakaci:-0.5};

/* ---- önerge üret ---- */
function oneri(){const D=devlet();if(!D)return null;const n=NF();
 if(D.tip==='vasal'){const k=D.k,sh=Object.keys(CITIES).filter(c=>sahipOf(c)===k);
  const lordlar=sh.sort(()=>rn()-0.5).slice(0,7);if(lordlar.length<2)return null;
  const yeni=Object.keys(n.yeni).filter(c=>n.yeni[c]===k&&sahipOf(c)===k&&!n.timar[c]);
  const sv=Object.keys(S.sv193||{}).filter(x=>x.split('|')[0]===k&&S.sv193[x]>gun());
  const t=[];if(yeni.length)t.push('timar','timar');if(sv.length)t.push('baris');t.push('savas','yasa','yasa');
  const tip=sec(t);let o={tip,k,vasal:1,secmen:lordlar.filter(c=>c!==S.hizmet.lord).slice(0,6).concat([S.hizmet.lord]).filter((v,i,a)=>a.indexOf(v)===i)};
  if(tip==='savas'){const X=sec(DUSM(k));if(!X)return null;o.x=X;o.baslik=`${E(kAd(X),'ye')} savaş açılsın mı?`;o.not=`Sınırda ${kAd(X)} ile gerginlik var. Savaşı seven beyler ganimet görüyor, diğerleri kayıp.`;}
  else if(tip==='baris'){const p=sv[0].split('|')[1];o.x=p;o.baslik=`${kAd(p)} ile barış yapılsın mı?`;o.not='Sefer uzadı; asker yorgun, hazine boşalıyor.';}
  else if(tip==='yasa'){const y=sec(Object.keys(YASA));o.y=y;const Y=YASA[y];o.baslik=`${Y.ik} ${Y.ad} yasası çıksın mı?`;o.not=Y.not+' Etki: '+Object.keys(Y.etki).map(z=>({refah:'refah',sadakat:'sadakat',guvenlik:'güvenlik'}[z]+' '+(Y.etki[z]>0?'+':'')+Y.etki[z])).join(', ')+' (bütün şehirlerinde).';}
  else{const c=sec(yeni);o.c=c;const ad=o.secmen.filter(x=>x!==c&&x!==S.hizmet.lord&&!HUKUMDARMI(x)).slice(0,2);if(!ad.length)return null;o.aday=['BEN'].concat(ad);o.baslik=`${shAd(c)} kimin tımarı olsun?`;o.not=`${kAd(k)} ${E(shAd(c),'yi')} yeni aldı. Divan şehrin gelirini kime vereceğini oyluyor.`;}
  return o;}
 /* hükümdar: divanda üç zümre */
 const K=krl(),dus=Object.keys(S.diplo||{}).filter(x=>S.diplo[x].d==='savas');const t=['ferman','ferman'];if(dus.length)t.push('baris');const yak=(typeof krlKrallar==='function'?krlKrallar():[]).filter(x=>!(S.diplo&&S.diplo[x]&&(S.diplo[x].d==='savas'||S.diplo[x].vasal||S.diplo[x].ittifak)));if(yak.length)t.push('savas');
 const tip=sec(t);let o={tip,k:'oyuncu',hukum:1,secmen:['ord','tuc','ulm']};
 if(tip==='ferman'){const f=sec(Object.keys(KRL_FERMAN).filter(x=>!K.ferman[x]));if(!f)return null;o.f=f;const F=KRL_FERMAN[f];o.baslik=`${F.i} ${F.ad}${/fermanı$/.test(F.ad)?'':' fermanı'} çıksın mı?`;o.not=F.not;}
 else if(tip==='baris'){o.x=sec(dus);o.baslik=`${kAd(o.x)} ile barış yapılsın mı?`;o.not='Divan savaşın uzamasından rahatsız.';}
 else{o.x=sec(yak);o.baslik=`${E(kAd(o.x),'ye')} savaş açılsın mı?`;o.not='Ordu ağaları sınırda fırsat görüyor.';}
 return o;}
/* ---- eğilim: -2 (kesin hayır) … +2 (kesin evet) ---- */
function egilim(o,v){let s=0;
 if(o.hukum){const K=krl(),f=K.fak[v]||50,Z={ord:{savas:1.5,baris:-1},tuc:{savas:-1.5,baris:1.5},ulm:{savas:-0.5,baris:1}};
  if(o.tip==='ferman'){const F=KRL_FERMAN[o.f];s=(F.f[v]||0)*0.9;}else s=(Z[v][o.tip]||0);s+=(f-50)/40;return cl(s+(rn()-0.5)*0.6,-2,2);}
 const h=huy(v),il=(S.lordIliski&&S.lordIliski[v])||0;
 if(o.tip==='savas')h.forEach(x=>s+=HUY_SAVAS[x]||0);
 else if(o.tip==='baris')h.forEach(x=>s-=(HUY_SAVAS[x]||0));
 else if(o.tip==='yasa')h.forEach(x=>s+=YASA[o.y].huy[x]||0);
 return cl(s+(rn()-0.5)*0.8,-2,2);}
function tımarOy(o,v){if(o.aday.indexOf(v)>0)return v;const il=(S.lordIliski&&S.lordIliski[v])||0;const w=o.aday.map(a=>a==='BEN'?il/25+(rn()*1.2):1+rn()*1.4);return o.aday[w.indexOf(Math.max(...w))];}
function baslat(){const o=oneri();if(!o)return false;o.bas=gun();o.ikna={};o.oy=o.secmen.map(v=>({v,e:o.tip==='timar'?null:egilim(o,v),aday:o.tip==='timar'?tımarOy(o,v):null}));NF().oy=o;return true;}

/* ---- ikna ---- */
const bec=k=>(S.beceri&&S.beceri[k])||0;
function ikna(o,i,yon){const V=o.oy[i];if(!V||o.ikna[V.v])return;const n=NF();
 const zor=o.tip==='timar'?(V.aday==='BEN'?0:(o.aday.indexOf(V.v)>0?99:2)):(Math.sign(V.e)===yon?0:Math.abs(V.e)<0.6?1:2);
 if(zor===0||zor===99)return;const bedel=zor===1?10:25;if(n.n<bedel)return 'Nüfuzun yetmiyor.';n.n-=bedel;o.ikna[V.v]=1;
 const il=o.hukum?(krl().fak[V.v]-50):((S.lordIliski&&S.lordIliski[V.v])||0);const p=0.45+bec('hitabet')/2500+il/250-(zor===2?0.15:0);
 try{kazan('hitabet',4);}catch(e){}
 if(rn()<p){if(o.tip==='timar')V.aday='BEN';else V.e=yon*(0.8+rn()*0.6);V.ikn=1;return 'İkna oldu.';}
 V.red=1;return 'Dinledi ama fikrini değiştirmedi.';}
/* ---- sonuç ---- */
function kapat(o,secim){const n=NF();let ev=0,ha=0,sayac={};
 o.oy.forEach(V=>{if(o.tip==='timar')sayac[V.aday]=(sayac[V.aday]||0)+1;else if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});
 const benim=o.hukum?2:1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());let gecti,kazanan;
 if(o.tip==='timar'){sayac.BEN=(sayac.BEN||0)+benim;kazanan=Object.keys(sayac).sort((a,b)=>sayac[b]-sayac[a])[0];}
 else{if(secim==='evet')ev+=benim;else if(secim==='hayir')ha+=benim;gecti=ev>ha;}
 let m='';
 if(o.tip==='timar'){if(kazanan==='BEN'){n.timar[o.c]=gun();nEkle(5);m=`🏰 Divan ${E(shAd(o.c),'in')} tımarını sana verdi! Şehrin gelirinden haftalık pay alacaksın.`;try{itibarEkle(30);}catch(e){}}
  else{m=`${shAd(o.c)} tımarı ${E(lAd(kazanan),'ye')} verildi.`;n.timar[o.c]=-1;}
  o.oy.forEach(V=>{if(V.aday!=='BEN'&&kazanan==='BEN'){try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)-3,-100,100);}catch(e){}}});}
 else{const ben=secim==='evet'?1:secim==='hayir'?-1:0;
  if(gecti)m=uygula(o);else m=`Divan reddetti: ${o.baslik.replace(/ mı\?$/,'').replace(/sın$/,'madı').replace(/sun$/,'madı')}.`;
  o.oy.forEach(V=>{if(!ben)return;const ayni=Math.sign(V.e)===ben;if(o.hukum){const K=krl();K.fak[V.v]=cl(K.fak[V.v]+(ayni?2:-4),0,100);}else try{S.lordIliski[V.v]=cl((S.lordIliski[V.v]||0)+(ayni?2:-3),-100,100);}catch(e){}});
  if(ben&&(gecti?ben>0:ben<0))nEkle(3);}
 n.gec.unshift({g:gun(),b:o.baslik,s:o.tip==='timar'?(kazanan==='BEN'?'sen':lAd(kazanan)):(gecti?'kabul':'ret')});n.gec=n.gec.slice(0,6);
 n.oy=null;n.son=gun();try{akisEkle('🏛 '+m,'oyuncu');gunlukYaz('🏛 '+m);}catch(e){}return m;}
function uygula(o){const sh=window.__sh192;
 if(o.hukum){const D=o.x?diplo(o.x):null;
  if(o.tip==='savas'){D.d='savas';D.bas=gun();D.skor=0;D.il=Math.max(-100,D.il-30);return `Divan kabul etti: ${E(kAd(o.x),'ye')} savaş ilan edildi!`;}
  if(o.tip==='baris'){D.d='ateskes';D.ateskeBit=gun()+60;D.il=Math.min(100,D.il+15);return `Divan kabul etti: ${kAd(o.x)} ile ateşkes imzalandı.`;}
  krl().ferman[o.f]=true;return `Divan kabul etti: ${KRL_FERMAN[o.f].ad}${/fermanı$/.test(KRL_FERMAN[o.f].ad)?'':' fermanı'} yürürlükte.`;}
 if(o.tip==='savas'){S.sv193=S.sv193||{};S.sv193[o.k+'|'+o.x]=gun()+240;try{window.__dn156.P()[o.k].m=Math.min(1,window.__dn156.P()[o.k].m+0.1);}catch(e){}return `${kAd(o.k)} divanı ${E(kAd(o.x),'ye')} savaş ilan etti! Sınırlarda akınlar başlayacak.`;}
 if(o.tip==='baris'){S.sv193=S.sv193||{};delete S.sv193[o.k+'|'+o.x];return `${kAd(o.k)} ile ${kAd(o.x)} barış yaptı.`;}
 const Y=YASA[o.y];Object.keys(CITIES).filter(c=>sahipOf(c)===o.k).forEach(c=>Object.keys(Y.etki).forEach(z=>{try{sh&&sh.etki(c,z,Y.etki[z]);}catch(e){}}));
 return `${kAd(o.k)} divanı ${Y.ad} yasasını çıkardı.`;}

/* ---- günlük ---- */
function gunluk(){const n=NF(),D=devlet();
 /* kim neyi aldı */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(n.sahip[c]&&n.sahip[c]!==s&&s!=='oyuncu'){n.yeni[c]=s;delete n.timar[c];}n.sahip[c]=s;});
 if(D){n.n+=D.tip==='hukumdar'?0.6:0.4;}
 /* tımar geliri */
 if(gun()%7===0){let top=0;Object.keys(n.timar).forEach(c=>{if(n.timar[c]<0)return;if(!D||D.tip!=='vasal'||sahipOf(c)!==D.k){delete n.timar[c];return;}
   try{top+=Math.round(CITY_EK[c].b*120*(window.__sh192?window.__sh192.refahCarp(c):1));}catch(e){}});if(top){S.para+=top;try{S.raporlar.unshift({gun:gun(),m:`🏰 Tımar geliri: +${top} akçe (${Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', ')}).`});}catch(e){}}}
 if(n.oy&&gun()-n.oy.bas>10){kapat(n.oy,null);}
 if(!n.oy&&D&&gun()-n.son>=26+Math.floor(rn()*10))baslat();}
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__nfTmp=fab(f);try{(0,eval)(ad+'=window.__nfTmp');}catch(e){}}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{nEkle(25,'şehir fethi');}catch(e){}return r;});
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);try{if(z&&d&&(d.tip==='turnuva'||d.tip==='arena'))nEkle(d.tip==='turnuva'?2:1);}catch(e){}return r;});
bagla('render',f=>function(){try{const sv=S.savas;if(sv&&sv.sonuc==='zafer'&&!sv.nf193){sv.nf193=1;nEkle(Math.min(15,4+Math.round(((sv.ilk||(sv.dusman&&sv.dusman.sayi)||40))/40)),'savaş zaferi');}}catch(e){}return f.apply(this,arguments);});

/* ---- ekran ---- */
const lordIsim=(o,v)=>o.hukum?({ord:'⚔ Ordu ağaları',tuc:'⚖ Esnaf ve tüccar',ulm:'🕌 Ulema'}[v]):lAd(v);
function satir(o,V,i){const ad=lordIsim(o,V.v),alt=o.hukum?`gönül ${Math.round(krl().fak[V.v])}`:`${shAd(V.v)} · ${huy(V.v).map(x=>HUY_AD[x]||'').join('')} · ❤${(S.lordIliski&&S.lordIliski[V.v])||0}`;
 let rozet,ikn='';
 if(o.tip==='timar'){const a=V.aday;rozet=`<span class="nf-r ${a==='BEN'?'ev':'ha'}">${a==='BEN'?'Sana':esc2(kisa(lAd(a)))}</span>`;
  if(a!=='BEN'&&o.aday.indexOf(V.v)<0&&!o.ikna[V.v])ikn=`<button data-nf="ikna" data-i="${i}" data-y="1" ${nufuz()>=25?'':'disabled'}>🎖25</button>`;}
 else{const e=V.e;rozet=`<span class="nf-r ${e>0.15?'ev':e<-0.15?'ha':'ka'}">${e>0.15?(e>1.2?'Kesin evet':'Evet'):e<-0.15?(e<-1.2?'Kesin hayır':'Hayır'):'Kararsız'}</span>`;
  const y=o.yan||0;if(y&&!o.ikna[V.v]&&Math.sign(e)!==y){const b=Math.abs(e)<0.6?10:25;ikn=`<button data-nf="ikna" data-i="${i}" data-y="${y}" ${nufuz()>=b?'':'disabled'}>🎖${b}</button>`;}}
 if(V.ikn)ikn='<i class="nf-ok">✓ ikna</i>';else if(V.red)ikn='<i class="nf-no">✗</i>';
 const yuz=o.hukum?`<span class="nf-ik">${({ord:'⚔',tuc:'⚖',ulm:'🕌'})[V.v]}</span>`:`<span class="nf-yuz">${(()=>{try{return portre({tip:'lord',kul:sahipOf(V.v),seed:'lord'+V.v+lAd(V.v),ruh:'notr'});}catch(e){return '';}})()}</span>`;
 return `<div class="nf-sat">${yuz}<span class="nf-ad"><b>${esc2(ad)}</b><small>${alt}</small></span>${rozet}${ikn}</div>`;}
function ekran(){const n=NF(),o=n.oy;if(!o)return '';
 const say=()=>{let ev=0,ha=0;o.oy.forEach(V=>{if(V.e>0.15)ev++;else if(V.e<-0.15)ha++;});return [ev,ha];};
 let alt;
 if(o.tip==='timar'){const s={};o.oy.forEach(V=>s[V.aday]=(s[V.aday]||0)+1);s.BEN=(s.BEN||0)+1+((()=>{try{return window.__vs227f?window.__vs227f.ekOy():0;}catch(e){return 0;}})());
  alt=`<div class="nf-say">${o.aday.map(a=>`<span>${a==='BEN'?'Sen':esc2(kisa(lAd(a)))}: <b>${s[a]||0}</b></span>`).join('')}</div>
  <p class="nf-ip">Kendine oy veriyorsun. Kararsız beyleri 🎖 nüfuzla kendi tarafına çekebilirsin.</p>
  <div class="sy-btn2"><button data-nf="sonuc" data-s="ben">🏛 Oylamayı kapat</button><button data-nf="sonra">⏳ Sonra</button></div>`;}
 else{const [ev,ha]=say();
  alt=`<div class="nf-say"><span>✅ Evet <b>${ev}</b></span><span>❌ Hayır <b>${ha}</b></span><span>🎖 Nüfuz <b>${nufuz()}</b></span></div>
  ${o.yan?`<p class="nf-ip">Sen <b>${o.yan>0?'EVET':'HAYIR'}</b> diyorsun${o.hukum?' (hükümdar oyu ×2)':''}. Karşı taraftakileri nüfuzla iknaya çalış, sonra oylamayı kapat.</p>
   <div class="sy-btn2"><button data-nf="sonuc" data-s="${o.yan>0?'evet':'hayir'}">🏛 Oylamayı kapat</button><button data-nf="yan" data-y="0">↩ Taraf değiştir</button></div>`
  :`<p class="nf-ip">Önce tarafını seç. Kazanan tarafta olursan nüfuz kazanırsın; karşı oy verdiğin beyler biraz küser.</p>
   <div class="sy-btn2"><button class="ev" data-nf="yan" data-y="1">✅ Evet de</button><button class="ha" data-nf="yan" data-y="-1">❌ Hayır de</button></div>`}
  <button class="nf-sonra" data-nf="sonra">⏳ Sonra karar ver (${Math.max(0,10-(gun()-o.bas))} gün)</button>`;}
 return `<div class="sy-ust"><b>🏛 ${o.hukum?'Divan-ı Hümayun':kAd(o.k)+' divanı'}</b><button class="sy-x" data-nf="sonra">✕</button></div>
 <div class="nf-bas"><b>${esc2(o.baslik)}</b><small>${esc2(o.not||'')}</small></div>
 <div class="nf-liste">${o.oy.map((V,i)=>satir(o,V,i)).join('')}</div>${alt}`;}
function ac(){let el=document.getElementById('nf193');if(!el){el=document.createElement('div');el.id='nf193';document.body.appendChild(el);}el.innerHTML=`<div class="sy-ic">${ekran()}</div>`;}
function kapatEkran(){const el=document.getElementById('nf193');if(el)el.remove();try{render();}catch(e){}}
function sonucGoster(m){let el=document.getElementById('nf193');if(!el)return;el.innerHTML=`<div class="sy-ic"><div class="sy-ust"><b>🏛 Divanın kararı</b><span></span></div><div class="sy-sonuc iyi"><div class="sy-buyukik">🏛</div><p>${esc2(m)}</p><small>🎖 Nüfuz ${nufuz()}</small></div><div class="sy-btn2"><button data-nf="kapat">Tamam</button><span></span></div></div>`;}
/* divan çağrısı: sakin anda haber kartı */
let sonCagri=-1;
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.ekran!=='oyun')return;const n=NF();if(!n.oy||n.oy.gordu||document.getElementById('nf193'))return;
 if(S.aktif||S.duello||S.savas||S.kusatma||S.sohbet||S.hikayeKart||(window.__sv50&&window.__sv50.acik)||document.querySelector('#sy185,#sr187,#gz52,#tk191,#sh192,#lh175ov'))return;
 if(sonCagri===gun())return;sonCagri=gun();
 let el=document.createElement('div');el.id='nf193';document.body.appendChild(el);
 el.innerHTML=`<div class="nf-cagri"><div class="nf-cres"></div><small>Ulak geldi</small><b>🏛 Divan toplanıyor</b><p>${esc2(n.oy.baslik)}</p><div class="sy-btn2"><button data-nf="ac">🏛 Divana git</button><button data-nf="sonra">⏳ Sonra</button></div></div>`;}catch(e){}},1200);
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-nf]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.nf,n=NF(),o=n.oy;
 if(a==='ac'||a==='gor'){if(o)o.gordu=1;return ac();}
 if(a==='sonra'){if(o)o.gordu=1;return kapatEkran();}
 if(a==='kapat')return kapatEkran();
 if(!o)return;
 if(a==='yan'){o.yan=+b.dataset.y;return ac();}
 if(a==='ikna'){const r=ikna(o,+b.dataset.i,+b.dataset.y);if(r)try{toast(r);}catch(e){}return ac();}
 if(a==='sonuc'){const m=kapat(o,b.dataset.s==='ben'?null:b.dataset.s);return sonucGoster(m);}},true);
/* Krallık ve hizmet ekranlarına nüfuz satırı + divan düğmesi */
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='lord')return h;try{const D=devlet(),n=NF();if(!D)return h;
 const s=`<button class="nf-serit" data-nf="${n.oy?'gor':'kapat'}">🎖 Nüfuz <b>${nufuz()}</b>${n.oy?' · 🏛 Divanda oylama var':''}${Object.keys(n.timar).filter(c=>n.timar[c]>=0).length?' · 🏰 Tımar: '+Object.keys(n.timar).filter(c=>n.timar[c]>=0).map(shAd).join(', '):''}</button>`;
 const i=h.indexOf('<div class="tx">');return i>=0?h.slice(0,i)+s+h.slice(i):s+h;}catch(e){return h;}}});}catch(e){}
window.__nf193={NF,nufuz,nEkle,baslat,oneri,ikna,kapat,devlet,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='nf193css';st.textContent=`
#nf193{position:fixed;inset:0;z-index:9650;display:flex;justify-content:center;align-items:center;background:#120b07 url(kart/mekan/divan.jpg) center/cover;color:#f3e6c6}
#nf193::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.6),rgba(10,6,4,.9) 35%,rgba(10,6,4,.96))}
.nf-cagri{position:relative;width:88%;max-width:380px;display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:16px;border:2px solid #e0b354;background:rgba(28,18,10,.95);text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.7);animation:syPop .4s ease-out}
.nf-cres{height:120px;margin:-16px -16px 4px;border-radius:14px 14px 0 0;background:url(kart/mekan/divan.jpg) center/cover}
.nf-cagri small{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c99a3c}.nf-cagri b{font-size:19px;color:#ffe2a0}.nf-cagri p{margin:0;font-size:15px}
.nf-bas{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0b354;background:rgba(80,40,14,.55)}.nf-bas b{font-size:17px;color:#ffe2a0}.nf-bas small{font-size:13px;opacity:.85}
.nf-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px;overflow:hidden}
.nf-sat{display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:10px;background:rgba(0,0,0,.42);min-height:44px}
.nf-yuz{width:36px;height:42px;flex:none;border-radius:7px;overflow:hidden}.nf-yuz svg{width:100%;height:100%}.nf-ik{width:36px;text-align:center;font-size:22px}
.nf-ad{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.2}.nf-ad b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nf-ad small{font-size:11px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nf-r{font-size:13px;font-weight:700;padding:3px 8px;border-radius:12px;white-space:nowrap}.nf-r.ev{background:#2f6b33}.nf-r.ha{background:#8a2414}.nf-r.ka{background:#6a5a2a}
.nf-sat button{border-radius:9px;border:1.5px solid #e0b354;background:#5a3a10;color:#fff;font-size:13px;padding:5px 8px}.nf-sat button:disabled{opacity:.35}
.nf-ok{font-style:normal;color:#7ccf8a;font-size:13px}.nf-no{font-style:normal;color:#e8806a}
.nf-say{display:flex;justify-content:space-around;font-size:15px;padding:6px;border-radius:10px;background:rgba(0,0,0,.45)}
.nf-ip{font-size:13px;margin:0;opacity:.85}
.sy-btn2 button.ev{border-color:#6fbf73}.sy-btn2 button.ha{border-color:#e0503c}
.nf-sonra{background:none;border:0;color:#c99a3c;font-size:13px;padding:4px}
.nf-serit{display:block;width:100%;margin:6px 0;padding:7px 10px;border-radius:10px;border:1.5px solid #e0b354;background:rgba(80,40,14,.6);color:#f6e7c4;font-size:13px;text-align:left}`;document.head.appendChild(st);}
})();

