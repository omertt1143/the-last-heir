/* ================= ADIM 167: ŞEHİR EKRANI SADELEŞTİRME — "Burada kimler var" + 4 semt (Bannerlord usulü) =================
   Hiçbir sistem silinmez: eski bina düğmeleri DOM'da kalır, semte göre gösterilir/gizlenir; tıklamalar eski yoldan çalışır. */
(function(){
if(typeof window==='undefined'||window.__ss167||typeof render!=='function')return;window.__ss167=1;
const SEMT=[
 {k:'carsi',ad:'Çarşı',ik:'⚖',b:['pazar','tuccar','demirci','atolye','banka','sahaf','sarraf','kuyumcu','terzi','lonca']},
 {k:'han',ad:'Han ve sokaklar',ik:'🏚',b:['han','arka','m_hamam','hamam','meyhane','kiralik']},
 {k:'saray',ad:'Saray',ik:'🏛',b:['lord','saray','m_ibadet','divan','kadi','medrese','m_medrese']},
 {k:'dis',ad:'Dış mahalle',ik:'🏟',b:['arena','mulk','emlak','harita','dunyayaCik','kapi','liman','m_liman']}];
const semtOf=key=>{const s=SEMT.find(x=>x.b.includes(key));return s?s.k:(/^m_/.test(key)?'dis':'carsi');};
const CSS=`
.ks-kim{padding:8px 10px 2px}
.ks-kim>p{display:flex;justify-content:space-between;margin:0 0 5px;font-size:12px;color:#d9c08a;letter-spacing:.5px;font-family:'Cinzel',Georgia,serif}
.ks-kis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.ks-p{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:2px 0;color:#f3e6c6;font:inherit;min-width:0}
.ks-yuz{width:54px;height:54px;border-radius:50%;overflow:hidden;border:2px solid #c99a3c;box-shadow:0 2px 6px rgba(0,0,0,.6);background:#1a0f0a}
.ks-yuz svg,.ks-yuz img{width:100%;height:100%;object-fit:cover;display:block}
.ks-p b{font-size:11.5px;font-weight:600;line-height:1.15;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ks-p small{font-size:10.5px;color:#cdb68a;line-height:1.1;white-space:nowrap}
.ks-p.yeni .ks-yuz{border-color:#f0cd6a;box-shadow:0 0 0 2px rgba(240,205,106,.35),0 2px 6px rgba(0,0,0,.6)}
.ks-p.soluk{opacity:.55}
.ks-semt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px 10px 10px}
.win.ks-on>svg{height:clamp(120px,19vh,175px)!important;width:100%!important;display:block}
.win.ks-on details.sehirbilgi{display:none}
.win.ks-on.ks-bilgi details.sehirbilgi{display:block}
.ks-kim>p a{color:#e8c25a;text-decoration:none;font-family:inherit}
.ks-sb{display:flex;align-items:center;gap:9px;text-align:left;padding:10px 10px;border-radius:12px;border:1px solid #9a7432;background:linear-gradient(180deg,#3a2218,#1f120c);color:#f6e8c8;font:inherit;box-shadow:inset 0 1px 0 rgba(255,230,160,.15),0 3px 8px rgba(0,0,0,.45)}
.ks-sb i{font-style:normal;font-size:22px;width:34px;height:34px;flex:0 0 34px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#2a1a08;border:1px solid #d9a441}
.ks-sb b{display:block;font-size:14px;font-family:'Cinzel',Georgia,serif}
.ks-sb small{display:block;font-size:11px;color:#cdb68a;line-height:1.2}
.ks-geri{margin:8px 10px 0;background:rgba(0,0,0,.3);color:#f2dca4;border:1px solid rgba(217,164,65,.6);border-radius:18px;padding:5px 12px;font:inherit;font-size:13px}
.ks-baslik{margin:6px 12px 0;font-family:'Cinzel',Georgia,serif;color:#f6dc9a;font-size:15px}
.win.ks-on .sehirtiles.ks-gizli{display:none!important}
.win.ks-on .sehirtiles button.ks-yok{display:none!important}
/* sahne artık sadece görüntü: yan yana binalarda yanlış yere dokunma olmasın */
.win.ks-on svg [data-b],.win.ks-on svg .bina{pointer-events:none!important}
/* büyük düğmeler ve simgeler */
.ks-sb{padding:8px 10px;min-height:56px}
.ks-sb i{font-size:28px;width:46px;height:46px;flex:0 0 46px}
.ks-sb b{font-size:15.5px}
.ks-yuz{width:56px;height:56px}
.ks-p b{font-size:12.5px}
.win.ks-on .sehirtiles{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;padding:10px!important}
.win.ks-on .sehirtiles .tile{display:flex!important;flex-direction:row!important;align-items:center!important;gap:10px!important;text-align:left!important;min-height:66px!important;padding:10px!important;border-radius:12px!important;border:1px solid #9a7432!important;background:linear-gradient(180deg,#3a2218,#1f120c)!important;box-shadow:inset 0 1px 0 rgba(255,230,160,.15),0 3px 8px rgba(0,0,0,.45)!important;width:auto!important;height:auto!important}
.win.ks-on .sehirtiles .tile .ti{font-size:28px!important;width:46px!important;height:46px!important;flex:0 0 46px!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:50%!important;background:#2a1a08!important;border:1px solid #d9a441!important;margin:0!important}
.win.ks-on .sehirtiles .tile b{display:block;font-size:15px!important;color:#f6e8c8}
.win.ks-on .sehirtiles .tile small{display:block;font-size:11.5px!important;color:#cdb68a!important;line-height:1.2}
`;
if(document.head){const st=document.createElement('style');st.id='ss167';st.textContent=CSS;document.head.appendChild(st);}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const yuz=o=>{try{return portre(o);}catch(e){return '';}};
function kisiler(c,var_){const L=[];
 /* lord */
 if(var_.has('lord')){let R=null;try{R=window.__t152&&window.__t152.rulerOf(c);}catch(e){}if(!R){try{const E=CITY_EK[c]||{};if(E.lord)R={ad:E.lord};}catch(e){}}const il=(S.lordIliski&&S.lordIliski[c])||0;
  const hal=il>=40?'dost':il>=10?'ılımlı':il>=-10?'mesafeli':'soğuk';
  L.push({ad:R?R.ad.split(' ').slice(-2).join(' '):'Lord',hal,y:yuz({tip:'lord',kul:kul(c),seed:c+'lord',ruh:il>=30?'mutlu':'notr',uid:'ks1'}),at:'data-b="lord"'});}
 /* tanıştığın kişiler (en sevenden başla) */
 const T=(S.kisiler||[]).filter(k=>k.sehir===c&&k.tanis&&!k.olu&&!k.evli).sort((a,b)=>(b.gonul||0)-(a.gonul||0)).slice(0,2);
 T.forEach((k,i)=>{const g=k.gonul||0,bugun=k.son===S.gun;
  const hal=bugun?'bugün konuştunuz':g>=60?'seni seviyor':g>=30?'seni bekliyor':g>=10?'ilgili':'tanıdık';
  const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';
  L.push({ad:k.ad,hal,y:yuz({tip:ptip,yas:k.yas,kul:k.kul||kul(c),seed:k.id+k.ad,ruh:g>=30?'mutlu':'notr',uid:'ks'+(i+2)}),at:bugun?'data-ks="bugun"':`data-a="sohbetAc" data-id="${esc(k.id)}"`,cls:bugun?'soluk':(g>=30?'yeni':'')});});
 /* hancı */
 if(var_.has('han')&&L.length<4){let ad='Hancı';try{ad=(HANLAR[c]||[])[1]||ad;}catch(e){}
  let hal='hal hatır';try{const I=S.intikam;if(I&&I.asama===0&&!(I.sorulan||[]).includes(c))hal='dedikodu var';}catch(e){}
  L.push({ad,hal,y:yuz({tip:'hanci',kul:kul(c),seed:c+'hanci',ruh:'notr',uid:'ks5'}),at:'data-b="han"',cls:hal==='dedikodu var'?'yeni':''});}
 /* yoldan geçen biri: günde bir dedikodu */
 if(L.length<4){const bugun=S.sohbetGun&&S.sohbetGun[c]===S.gun;
  L.push({ad:'Bir yolcu',hal:bugun?'yoluna gitti':'kervandan',y:yuz({tip:'tuccar',kul:kul(c),seed:c+'yolcu'+(S.gun%7),ruh:'notr',uid:'ks6'}),at:bugun?'data-ks="bugun"':'data-ks="yolcu"',cls:bugun?'soluk':''});}
 return L;}
function duzenle(){
 try{if(!S||S.ekran!=='oyun'||S.mod!=='sehir'||S.panel||S.aktif||S.savas||S.dugun)return;}catch(e){return;}
 const app=document.getElementById('app');if(!app)return;
 const T=app.querySelector('.sehirtiles');if(!T)return;const win=T.closest('.win');if(!win||win.classList.contains('ks-on'))return;
 const c=S.sehir;if(UI.semtSehir!==c){UI.semt=null;UI.semtSehir=c;}
 const btn=[...T.querySelectorAll('button')];
 const key=b=>b.dataset.b||b.dataset.v||b.dataset.a||'';
 const var_=new Set(btn.map(b=>b.dataset.b).filter(Boolean));
 win.classList.add('ks-on');
 try{const sv=win.querySelector(':scope>svg');if(sv)sv.setAttribute('preserveAspectRatio','xMidYMid slice');}catch(e){}
 /* kişiler */
 const K=kisiler(c,var_);
 const kim=document.createElement('div');kim.className='ks-kim';
 kim.innerHTML=`<p><span>Burada kimler var</span><a href="#" data-ks="bilgi">ℹ ${esc((CITIES[c]||{}).ad||'')} hakkında</a></p><div class="ks-kis">${K.map(k=>`<button class="ks-p ${k.cls||''}" ${k.at}><span class="ks-yuz">${k.y}</span><b>${esc(k.ad)}</b><small>${esc(k.hal)}</small></button>`).join('')}</div>`;
 T.parentNode.insertBefore(kim,T);
 /* az bina varsa (oyunun başı) eski düzen kalır */
 if(btn.length<=4)return;
 const grup={};btn.forEach(b=>{const s=semtOf(key(b));(grup[s]=grup[s]||[]).push(b);});
 if(UI.semt&&grup[UI.semt]){const S0=SEMT.find(x=>x.k===UI.semt);
  btn.forEach(b=>{b.classList.toggle('ks-yok',semtOf(key(b))!==UI.semt);const bb=b.querySelector(':scope>b'),sm=b.querySelector(':scope>small');if(bb&&!b.querySelector('.ks-m')){const w=document.createElement('span');w.className='ks-m';w.style.cssText='display:flex;flex-direction:column;min-width:0';bb.before(w);w.appendChild(bb);if(sm)w.appendChild(sm);}});
  const ust=document.createElement('div');ust.innerHTML=`<button class="ks-geri" data-ks="geri">‹ Şehir</button><div class="ks-baslik">${S0.ik} ${S0.ad}</div>`;
  T.parentNode.insertBefore(ust,T);kim.remove();return;}
 const sg=document.createElement('div');sg.className='ks-semt';
 sg.innerHTML=SEMT.filter(s=>grup[s.k]).map(s=>{const ad=grup[s.k].map(b=>{const x=b.querySelector('b');return x?x.textContent.trim():'';}).filter(Boolean);
  return `<button class="ks-sb" data-ks="semt" data-k="${s.k}"><i>${s.ik}</i><span><b>${s.ad}</b><small>${esc(ad.slice(0,3).join(', ').toLocaleLowerCase('tr'))}${ad.length>3?'…':''}</small></span></button>`;}).join('');
 T.classList.add('ks-gizli');T.parentNode.insertBefore(sg,T);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{duzenle();}catch(e){if(window.console)console.error('ss167',e);}return r;};
if(document.body)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-ks]');if(!b)return;const t=b.dataset.ks;
 ev.stopImmediatePropagation();ev.preventDefault();
 if(t==='semt'){const k=b.dataset.k;const T=document.querySelector('.sehirtiles');const tek=T?[...T.querySelectorAll('button')].filter(x=>semtOf(x.dataset.b||x.dataset.v||x.dataset.a||'')===k):[];
  if(tek.length===1){tek[0].click();return;}UI.semt=k;render();try{window.scrollTo(0,0);}catch(e){}return;}
 if(t==='geri'){UI.semt=null;render();return;}
 if(t==='bilgi'){const w=b.closest('.win');if(w){w.classList.add('ks-bilgi');const d=w.querySelector('details.sehirbilgi');if(d){d.open=true;try{d.scrollIntoView({block:'nearest'});}catch(e){}}}return;}
 if(t==='yolcu'){try{S.sohbetGun=S.sohbetGun||{};S.sohbetGun[S.sehir]=S.gun;try{kazan('hitabet',4);}catch(e){}let d='';try{d=dedikoduUret();}catch(e){}d=String(d||'Yollar bu ara karışık.').replace(/[“”"]/g,'');S.son={metin:`Kervandan inen bir yolcu yanına oturdu: “${d}”`,chg:[]};kaydet();render();}catch(e){}return;}
 if(t==='bugun'){try{toast('Bugün zaten konuştunuz; yarın yine gel.');}catch(e){}return;}},true);
window.__ss167={SEMT,semtOf};
})();
