/* ================= ADIM 229: REHBER PARMAĞI (yeni başlayan için resimli yol gösterme) =================
   Yolun (kökene göre görev zinciri) şu anki adımı için ekranda neye dokunacağını gösterir:
   dokunulacak düğmenin etrafında parlayan halka + 👆 parmak + kısa bir balon ("Pazara gir", "Al'a bas"...).
   Ekran değiştikçe parmak bir sonraki dokunuşa geçer: şehir → bina → sekme → düğme; harita → şehir → yola çık.
   Balondaki ✕ ile kapatılır (Karakter › Senin yolun'dan ya da yeni oyunda yeniden açılır).
   Başka bir pencere (kart, konuşma, savaş) açıkken görünmez. */
(function(){
if(typeof window==='undefined'||window.__rp229)return;window.__rp229=1;
if(typeof document==='undefined'||!document.body)return;
const $=s=>document.querySelector(s);
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
const yaz=(re,kap)=>{const L=[...document.querySelectorAll((kap||'#app')+' button')].filter(b=>vis(b)&&!b.disabled&&re.test((b.textContent||'').replace(/\s+/g,' ')));return L[0]||null;};
const sehirde=()=>S.mod==='sehir'&&!S.panel&&!S.aktif;
const haritada=()=>S.mod==='dunya';
const bina=b=>$(`#app .sh200 [data-b="${b}"]`)||$(`#app .sd228t [data-b="${b}"]`);
const geri=()=>$('#app .win h3 .geri')||$('#app [data-a="panelKapat"]');
function cik(){if(S.panel)return [geri(),'Geri dön'];if(sehirde())return [$('#app [data-sd228c]')||$('#app [data-a="dunyayaCik"]'),'Şehirden çık'];return [null];}
function binaya(b,ad){if(S.panel===b)return null;if(S.panel)return [geri(),'Geri dön, sonra '+ad];if(haritada()&&!S.aktif)return [$(`#app text.lbl[data-c="${S.sehir}"]`)||$('.harsheet [data-a="sehreDon"]'),'Şehre gir'];if(sehirde())return [bina(b),ad];return [null];}
function komsu(){try{const c=S.sehir,L=(komsular(c)||[]).filter(x=>CITIES[x]);if(L.length)return L.sort((a,b)=>Math.hypot(CITIES[a].x-CITIES[c].x,CITIES[a].y-CITIES[c].y)-Math.hypot(CITIES[b].x-CITIES[c].x,CITIES[b].y-CITIES[c].y))[0];}catch(e){}return null;}
function yolculuk(hedefSec){/* haritada bir şehre git */
 if(S.aktif)return [null];if(!haritada())return cik();
 const y=$('.harsheet [data-a="yolaCik"]');if(y&&vis(y))return [y,'Yola çık'];
 const c=hedefSec();if(c){const t=$(`#app text.lbl[data-c="${c}"]`)||$(`#app g.tb211[data-c="${c}"]`);if(t)return [t,`${CITIES[c].ad} şehrine dokun`];}return [null];}
function enKar(){try{const c=S.sehir,K=(komsular(c)||[]).filter(x=>CITIES[x]);let en=null;for(const g in MALLAR){if(MALLAR[g].ozel||!(S.pazar[c]&&S.pazar[c][g]>0))continue;const a=alis1(c,g);if(a>(S.para||0)*.4)continue;for(const d of K){const k=Math.floor(satis1(d,g)*(1-(window.__gm234f?window.__gm234f.oran(d):0)))-a;if(!en||k>en.k)en={g,c:d,k};}}return en&&en.k>0?en:null;}catch(e){return null;}}
function satYeri(g){try{const c=S.sehir,K=(komsular(c)||[]).filter(x=>CITIES[x]);return K.sort((a,b)=>satis1(b,g)-satis1(a,g))[0]||null;}catch(e){return komsu();}}
function pazarAl(ucuz){const r=binaya('pazar','Pazara gir');if(r)return r;if(ucuz){const E=enKar();if(E){const kart=$(`#app [data-a="pzsec"][data-g="${E.g}"]`);if(kart&&!kart.classList.contains('on'))return [kart,`Bunu al: ${ekTR(CITIES[E.c].ad,'de')} tanesi ~${E.k} akçe kârlı`];if(!kart){const tab=$(`#app .pzkat [data-k="${MALLAR[E.g].kat}"]`);if(tab)return [tab,`Kârlı mal burada: ${MALLAR[E.g].ad}`];}}else{const L=[...document.querySelectorAll('#app [data-a="pzsec"]')];const bol=L.find(b=>/Bol/.test(b.textContent));if(bol&&!bol.classList.contains('on'))return [bol,'Bol (ucuz) mala dokun'];}}const al=$('#app [data-a="al"]:not([disabled])');if(ucuz&&al&&vis(al)&&(+al.dataset.n||1)<5&&(()=>{try{return alis1(S.sehir,al.dataset.t)*((+al.dataset.n||1)+5)<=(S.para||0)*.7;}catch(e){return false;}})()){const p5=yaz(/^\s*\+5\s*$/);if(p5)return [p5,'Miktarı artır: +5'];}if(al&&vis(al))return [al,'Al\'a bas'];const g=$('#app [data-a="pzsec"]');return [g,'Bir mala dokun'];}
function pazarSat(karli){const r=binaya('pazar','Pazara gir, malını sat');if(r)return r;const sat=$('#app [data-a="sat"]:not([disabled])');if(sat&&vis(sat)){if(karli&&/\(−\d+\)/.test(sat.textContent)){S.rp229zarar=S.sehir;return [geri(),'Burada zararına! Başka şehre götür'];}return [sat,'Sat\'a bas'];}
 let g=null;try{const L=[...document.querySelectorAll('#app [data-a="pzsec"]')];g=L.find(b=>(S.stok[b.dataset.g]||0)>0&&!b.classList.contains('on'));}catch(e){}if(g)return [g,'Aldığın mala dokun'];
 const k=[...document.querySelectorAll('#app .pzkat button,#app [data-pz205]')].find(b=>vis(b));return [k,'Malının sekmesini bul'];}
function sekmeDugme(panel,ad,sekRe,dugRe,dugAd){const r=binaya(panel,ad);if(r)return r;const d=dugRe&&yaz(dugRe);if(d)return [d,dugAd];const s=sekRe&&yaz(sekRe);if(s)return [s,'Bu sekmeye dokun'];return [null];}
const Y=()=>S.yol199;
const ZN={kervan:2,kilic:2,sokak:2,saray:1};
function zorunlu(){const y=Y();if(!y||y.bitti||!S.rp229z||S.rp229serbest)return false;if(y.adim>=(ZN[y.k]||2)){S.rp229serbest=1;try{S.son={metin:'🎓 Öğretici bitti! Artık serbestsin: dilediğin yere git, dilediğini yap. 📋 Görevler yolunu göstermeye devam edecek.',chg:[]};kaydet();setTimeout(()=>{try{render();}catch(e){}},50);}catch(e){}return false;}return true;}
function hedef(){const y=Y();if(!y||y.bitti||S.rp229off)return [null];{const sy=document.getElementById('sy185'),C=UI.cp185;if(sy&&UI.sy185==='cep'&&C){const q=x=>{const e=sy.querySelector(x);return e&&!e.disabled&&vis(e)?e:null;};
 if(C.faz==='sec'){const h=q('[data-sy="hedef"]');if(h)return [h,'Bu keseyi seç'];const k=q('[data-sy="kisi"]');if(k)return [k,'Kesesi şişkin birine dokun'];}
 if(C.faz==='yaklas'){if(C.dur==='dalgin'){const e=q('[data-k="adim"]');if(e)return [e,'Dalgın! Yaklaş'];}const e=q('[data-k="karis"]');if(e)return [e,'Etrafına bakıyor: kalabalığa karış'];}
 if(C.faz==='cek'){const e=q(C.dur==='dalgin'?'[data-k="kes"]':'[data-k="suz"]');if(e)return [e,C.dur==='dalgin'?'Dalgın: ipi kes!':'Tetikte: süzdür, az ama güvenli'];}
 if(C.faz==='kac'){const e=q('[data-sy="h"]');if(e)return [e,'Kaç! Bir sokağa dal'];}
 if(C.faz==='son'){const e=q('[data-sy="kapat"]');if(e)return [e,'Arka sokağa dön'];}}}if(S.huzur&&S.panel==='lord'){const H=S.huzur;if(H.cevap){const kb=$('#app [data-a="huzurKapat"]');if(kb&&vis(kb))return [kb,'Huzurdan çekil'];}else{const xi=(H.sec||[]).findIndex(z=>z.d);const cb=xi>=0&&$(`#app [data-a="huzurCevap"][data-i="${xi}"]`);if(cb&&vis(cb))return [cb,'İpucu: lordun derdine uygun söz bu'];}}if(y.son){if(S.panel)return [geri(),'✅ Görev tamam! Geri dön'];return [null];}const k=y.k,a=y.adim,B=y.baz||{};if(S.enc&&!(k==='kilic'&&a===3)){const sira=(k==='kilic'||k==='sokak')?['reis','savas','kac','ode']:['ode','kac','reis','savas'];let eb=null;for(const q of sira){const e=$(`#app [data-a="encSec"][data-k="${q}"]:not([disabled])`);if(e&&vis(e)){eb=e;break;}}if(eb)return [eb,{ode:'Haracı ver, yoluna devam et',kac:'Geri çekil, yoluna bak',reis:'Reisi teke tek dövüşe çağır',savas:'Savaşa gir'}[eb.dataset.k]];}if(UI.erzakUyari){const eb=$('#app [data-a="erzakYol"]');if(eb&&vis(eb))return [eb,'Erzakın yok! Önce yol erzağı al'];}
 if(k==='kervan'){
  if(a===0)return pazarAl();
  if(a===1){if(S.sehir===B.sehir){if(S.panel==='pazar'||sehirde()||S.panel)return cik();return yolculuk(komsu);}if(haritada()&&!S.aktif){const g=$('.harsheet [data-a="sehreDon"]');return [g||$(`#app text.lbl[data-c="${S.sehir}"]`),'Şehre gir'];}return pazarSat();}
  if(a===2||a===5){const elde=Object.entries(S.stok||{}).some(([g,v])=>v>0&&!!MALLAR[g]&&(S.rp229al||{})[g]);
   if(!elde)return pazarAl(true);
   if(S.rp229alc===S.sehir||S.rp229zarar===S.sehir){if(S.panel||sehirde())return cik();const g0=Object.keys(S.rp229al||{}).find(g=>S.stok[g]>0);return yolculuk(()=>g0?satYeri(g0):komsu());}
   if(haritada()&&!S.aktif){const g=$('.harsheet [data-a="sehreDon"]');return [g||$(`#app text.lbl[data-c="${S.sehir}"]`),'Şehre gir'];}return pazarSat(true);}
  if(a===3)return sekmeDugme('atolye','Atölyeye gir',null,/Atölye|atölye|dükkânı|tezgâhı|ocağı/,'Bir atölye aç');
  if(a===4)return sekmeDugme('tuccar','Tüccara gir',/Kervanlar/,/kervan kur/i,'Kervanını kur');}
 if(k==='kilic'){
  if(a===0)return sekmeDugme('arena','Arenaya gir',/^\s*🥊?\s*Dövüş\s*$/,/Dövüş dersi/,'Dövüş dersi al');
  if(a===1)return sekmeDugme('arena','Arenaya gir',/^\s*🥊?\s*Dövüş\s*$/,/pehlivan|ödül \d+ akçe/i,'Bir rakip seç');
  if(a===2)return sekmeDugme('arena','Arenaya gir',/Asker al/,/^\s*\+5\s*$/,'Asker al: +5');
  if(a===3){if(S.enc){const eb=$('#app [data-a="encSec"][data-k="reis"]:not([disabled])')||$('#app [data-a="encSec"][data-k="savas"]:not([disabled])');if(eb&&vis(eb))return [eb,eb.dataset.k==='reis'?'Reisi teke tek dövüşe çağır':'Savaşa gir'];}if(S.yerOlay){const sb=$('#app [data-a="yerSec"][data-k="saldir"]:not([disabled])');if(sb&&vis(sb))return [sb,'Saldır! Haydutlara dal'];}if(S.aktif)return [null];if(!haritada())return cik();let e=null,yk='';try{if(!Object.keys(YER).some(i=>YER[i]&&YER[i].tur==='cete'&&!YER[i].olu)&&typeof ceteYeni==='function'){const C=ceteYeni(S.sehir,true);if(C){S.ceteler=S.ceteler||[];S.ceteler.push(C);try{ceteSenkron();}catch(x){}setTimeout(()=>{try{render();}catch(x){}},30);}}const P=S.poz218||CITIES[S.sehir];const L=Object.keys(YER).filter(i=>YER[i]&&YER[i].tur==='cete'&&!YER[i].olu).sort((a,b)=>Math.hypot(YER[a].x-P.x,YER[a].y-P.y)-Math.hypot(YER[b].x-P.x,YER[b].y-P.y));const id=L[0];e=id&&$(`#app [data-y="${id}"]`);yk=id&&YER[id].c&&CITIES[YER[id].c]?CITIES[YER[id].c].ad:'';}catch(x){}const y=$('.harsheet [data-a="yolaCik"]');if(y&&vis(y))return [y,'Yola çık, çeteye saldır'];return [e,'🏴 Haydut çetesine dokun',yk?`🏴 En yakın haydut çetesi ${yk} yakınında: haritayı oraya kaydır, 🏴 işaretine dokun`:null];}
  if(a===4){const r=binaya('arena','Arenaya gir');if(r)return r;const tr=$('#app [data-gt239="tur"]:not([disabled])')||$('#app [data-gt239="ac"][data-t="tek"]:not([disabled])');if(tr&&vis(tr))return [tr,tr.dataset.gt239==='tur'?'Sıradaki tur: dövüşe çık':'Günlük turnuva: Teke tek'];const sk=yaz(/Turnuva/);if(sk)return [sk,'Turnuva sekmesine dokun'];return [null];}
  if(a===5){const r=sekmeDugme('lord','Lorda git',null,/sancağına katıl/i,'Paralı asker ol: sancağına katıl');if(r&&r[0])return r;return sekmeDugme('lord','Lorda git',null,/Hizmet/,'Hizmet sekmesine dokun');}}
 if(k==='saray'){
  const yedek=r=>{const c=S.sehir,kg=(S.kabulGun||{})[c],kalan=kg!=null&&S.gun-kg<7?7-(S.gun-kg):0,hb=(S.lh203||{})[c],hed=(S.para||0)>=100&&!(hb!=null&&S.gun-hb<7),blok=kalan&&!hed;
  if(S.panel==='lord'){const pg=$('#pg203:not([hidden]) [data-d="1"]:not([disabled])');if(pg&&vis(pg)&&!(r&&r[0]&&vis(r[0])))return [pg,'Sonraki sayfaya geç'];if(kalan&&hed){const h=$('#app [data-sd203="hediyeac"]');if(h&&vis(h))return [h,'Huzura '+kalan+' gün var; şimdilik hediye ver'];}}
  const bitik=S.rp229lg===S.gun;if(r&&r[0]&&!r[0].disabled&&!blok&&!(bitik&&S.panel!=='lord'))return r;if(S.panel==='lord')S.rp229lg=S.gun;if(!sehirde()&&!S.panel)return r||[null];if(S.panel&&S.panel!=='han')return [geri(),kalan?'Lord seni '+kalan+' gün sonra dinler; geri dön':'Lord bugün başka iş görmez; geri dön'];const d=$('#app [data-a="dinlen"]:not([disabled])');if(S.panel==='han'&&d&&vis(d))return [d,kalan>1?'Bir gece dinlen; huzura '+kalan+' gün var':'Bir gece dinlen, yarın yine huzura çık'];return [bina('han'),kalan>1?'Lord '+kalan+' gün sonra dinler; hana git':'Hana git, bir gece kal'];};
  if(a===0||a===2)return yedek(sekmeDugme('lord','Lordun salonuna gir',null,/Konuş|Kâtibe bahşiş|Huzura çık/,'Lordla konuş'));
  if(a===1||a===4)return yedek(sekmeDugme('lord','Lordun salonuna gir',null,/Konuş|Kâtibe bahşiş|Huzura çık/,'Gönlünü kazan: huzura çık, doğru sözü söyle'));
  if(a===3||a===5)return sekmeDugme('lord','Lordun salonuna gir',null,/Hizmet/,'Hizmete gir');}
 if(k==='sokak'){
  if(a===0)return binaya('arka','Arka sokaklara gir')||[null];
  if(a===1||a===2||a===3){const gi=document.getElementById('gi188');if(gi){const y=gi.querySelector('[data-sy="cep"]');if(y)return [y,'Yankesicilik: kese kes'];}if(window.__tk238f&&window.__tk238f.yorgun())return sekmeDugme('han','Yorgunsun: hana git',null,/dinlen/i,'Bir gece kal, dinlen');const r=sekmeDugme('arka','Arka sokaklara gir',null,/Yankesici|Kese|Cep/i,'Yankesicilik: kese kes');if(r&&r[0])return r;return sekmeDugme('arka','Arka sokaklara gir',null,/^\s*🕶?\s*Gizli işler\s*›?\s*$/,'Gizli işler');}
  if(a===5)return sekmeDugme('arka','Arka sokaklara gir',null,/Dövüş|Gizli işler/,'Dövüş ya da gizli iş');
  if(a===4)return sekmeDugme('arka','Arka sokaklara gir',null,/Tayfa/,'Tayfana adam al');}
 return [null];}
/* engel: üstte bir pencere varsa gösterme */
const ENGEL='#yl199,#bl208,#sr210,#nr225,#kr226,#vs227,#sy220,#yr224,#cg222,#bl221,#tk191,#sh192,#sd228p,.sd203p,#kv218';
function duelloIp(){try{const d=S.duello;if(!d||d.bitti||d.faz!=='sec'||(S.rp229d||0)>=3)return null;const H=HAMLE2[d.hamle];if(!H)return null;const k=H.dogru||H.acik||(H.k==='acik'?'vsag':null);if(!k)return null;const b=document.querySelector(`[data-a="duello"][data-k="${k}"]`);if(!b||b.disabled)return null;
 const ad={bsol:'Soldan geliyor: Sol blok',bsag:'Sağdan geliyor: Sağ blok',egil:'Tepeden iniyor: Eğil'}[k]||(H.k==='kor'?`Kapalı tarafa değil, ${k==='vsag'?'sağdan':'soldan'} vur`:'Açık verdi: VUR!');return [b,ad];}catch(e){return null;}}
function engel(){if(!S||S.ekran!=='oyun'||S.konusma||S.savas||S.duello||S.hikayeKart||S.enc||S.olay161||S.kusatma||S.esirSecim||S.yerOlay)return true;/* sıra: önce sinematik, sonra yol kartı, sonra mekân tanıtımı, en son parmak */if(document.getElementById('sinema')||document.getElementById('kapigec')||(S.yol199&&!S.yol199.bitti&&(!S.yol199.giris||S.yol199.son)))return true;try{const T=window.__tk191,k=T&&T.aktif();if(k&&T.K[k]&&!S.ogretici&&(!S.tanit||S.tanit['x191_'+k]==null))return true;}catch(e){}return [...document.querySelectorAll(ENGEL)].some(e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&e.getBoundingClientRect().height>0;});}
let el=null;
function ciz(){let o=document.getElementById('rp229');let t=null,yazi='';try{const dI=!document.querySelector('#tk191')&&duelloIp();if(dI){t=dI[0];yazi=dI[1];}else if(!engel()){const r=hedef();t=r&&r[0];yazi=r&&r[1]||'';}}catch(e){t=null;}
 if(!t||!vis(t)){const ser=(()=>{try{if(engel())return null;const r=hedef();return r&&r[2];}catch(e){return null;}})();if(ser){if(!o){o=document.createElement('div');o.id='rp229';o.innerHTML='<div class="h"></div><div class="p">👆</div><div class="b"><span></span><button data-rp229="x">✕</button></div>';document.body.appendChild(o);}o.style.display='block';o.classList.remove('zr');o.querySelector('.h').style.cssText='display:none';o.querySelector('.p').style.cssText='display:none';const b=o.querySelector('.b');b.querySelector('span').textContent=ser;b.style.cssText=`left:12px;right:12px;top:${innerHeight*.16}px`;return;}if(o)o.style.display='none';return;}
 const R=t.getBoundingClientRect();const cx=R.left+R.width/2,cy=R.top+R.height/2;
 const ust=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,cx)),Math.min(innerHeight-1,Math.max(0,cy)));if(!(t instanceof SVGElement)&&ust&&!(t.contains(ust)||ust.contains(t)||ust===t)&&!ust.closest('#rp229')){if(o)o.style.display='none';return;}
 if(!o){o=document.createElement('div');o.id='rp229';o.innerHTML='<div class="h"></div><div class="p">👆</div><div class="b"><span></span><button data-rp229="x">✕</button></div>';document.body.appendChild(o);}
 o.style.display='block';o.classList.toggle('zr',zorunlu());const pad=4,h=o.querySelector('.h'),p=o.querySelector('.p'),b=o.querySelector('.b');p.style.display='';
 h.style.cssText=`left:${R.left-pad}px;top:${R.top-pad}px;width:${R.width+pad*2}px;height:${R.height+pad*2}px`;
 const asagi=cy<innerHeight*.55;p.style.left=(cx-14)+'px';p.style.top=(asagi?R.bottom+2:R.top-40)+'px';p.classList.toggle('ters',!asagi);
 b.querySelector('span').textContent=yazi;const bw=Math.min(240,innerWidth-20);let bl=Math.max(10,Math.min(innerWidth-bw-10,cx-bw/2));
 b.style.cssText=`left:${bl}px;width:${bw}px;top:${asagi?R.bottom+40:R.top-82}px`;}
const css=document.createElement('style');css.textContent=`
#rp229{position:fixed;inset:0;pointer-events:none;z-index:9700}
#rp229 .h{position:fixed;border-radius:12px;border:3px solid #ffd54a;box-shadow:0 0 0 3px rgba(255,213,74,.25),0 0 18px 4px rgba(255,200,60,.65);animation:rp2n 1.1s ease-in-out infinite}
@keyframes rp2n{50%{box-shadow:0 0 0 7px rgba(255,213,74,.12),0 0 26px 8px rgba(255,200,60,.85)}}
#rp229 .p{position:fixed;font-size:30px;filter:drop-shadow(0 2px 3px #000);animation:rp2p .9s ease-in-out infinite}#rp229 .p.ters{transform:rotate(180deg)}
@keyframes rp2p{50%{translate:0 -7px}}
#rp229 .b{position:fixed;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:12px;background:#fff6dc;color:#2a1a08;font-weight:800;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.6);border:2px solid #e8b84a}
#rp229.zr .h{outline:9999px solid rgba(0,0,0,.58)}#rp229.zr .b button{display:none}
#rp229 .b.sall{animation:rp2s .4s}@keyframes rp2s{25%{translate:-8px 0}75%{translate:8px 0}}
#rp229 .b span{flex:1}#rp229 .b button{pointer-events:auto;width:26px;height:26px;border-radius:50%;border:none;background:rgba(0,0,0,.12);color:#2a1a08;font-weight:900;font-size:13px;padding:0}`;document.head.appendChild(css);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.rp229z==null){S.rp229z=(S.gun||0)<=2&&S.yol199&&!S.yol199.bitti&&(S.yol199.adim||0)===0?1:0;}setTimeout(ciz,60);}catch(e){}return x;};
setInterval(()=>{try{ciz();}catch(e){}},600);
addEventListener('resize',()=>{try{ciz();}catch(e){}});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-rp229]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.dataset.rp229==='ac'){S.rp229off=0;try{kaydet();}catch(e){}render();return;}S.rp229off=1;try{kaydet();}catch(e){}ciz();try{toast('Rehber parmağı kapandı. Karakter › Senin yolun\'dan açabilirsin.');}catch(e){}},true);
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{if(S.rp229off&&S.yol199&&!S.yol199.bitti)h=h.replace('</h3>','</h3><button class="chip" data-rp229="ac" style="margin:4px 0">👆 Rehber parmağını yeniden aç</button>');}catch(e){}return h;};}catch(e){}
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-a="al"],[data-a="sat"]');if(!b||!S)return;const g=b.dataset.t;if(!g)return;
 if(b.dataset.a==='al'){S.rp229al=S.rp229al||{};S.rp229al[g]=1;S.rp229alc=S.sehir;}else{setTimeout(()=>{try{if(!(S.stok[g]>0)&&S.rp229al)delete S.rp229al[g];}catch(e){}},0);}}catch(e){}},true);
try{const _db=duelloBitir;duelloBitir=function(){const r=_db.apply(this,arguments);try{S.rp229d=(S.rp229d||0)+1;}catch(e){}return r;};}catch(e){}
window.addEventListener('click',ev=>{try{if(!S||!zorunlu())return;if(document.getElementById('sinema'))return;if(!(ev.target.closest&&ev.target.closest('#app,#nav,#topbar')))return;const o=document.getElementById('rp229');if(!o||o.style.display==='none')return;const dI=duelloIp();const r=dI||hedef();const t=r&&r[0];if(!t)return;
 if(t.contains(ev.target)||ev.target===t)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();const b=o.querySelector('.b');if(b){b.classList.remove('sall');void b.offsetWidth;b.classList.add('sall');}}catch(e){}},true);
try{const _dB=duelloBaslat;duelloBaslat=function(o){const r=_dB.apply(this,arguments);try{const d=S.duello;if(d&&S.rp229z&&(S.rp229d||0)<3&&!/^(ogretici|ogrreis)$/.test(d.tip||'')){
 d.canMax=Math.round(d.canMax*1.4);d.can=Math.round(d.can*1.4);d.kalan=d.gerek=Math.max(2,Math.round(d.kalan*.65));d.sure=Math.round((d.sure||3.5)*10+12)/10;d.kolay229=1;(d.kayit=d.kayit||[]).push('🔰 Acemi dövüşü: rakip seni yoklamak istiyor, daha yavaş ve daha çabuk pes eder.');}}catch(e){}return r;};}catch(e){}
window.__rp229f={hedef,ciz,duelloIp,zorunlu};
})();
