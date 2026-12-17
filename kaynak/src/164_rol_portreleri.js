/* ===== 171: ROL PORTRELERİ · bölgesel haydutlar, derviş/keşiş, ulak, sokak çocuğu, sarhoş, kabadayı… kendi yüzleriyle ===== */
(function(){
const ROL=['haydut_mos','haydut_bati','haydut_saf','haydut_kir','dervis_osm','kesis_bati','ulak','yankesici','sarhos','kabadayi','sahte_kuyumcu','koylu','yarali_asker','kervan_tuccari','dertli_kadin','pehlivan','orman_korucusu','gece_bekcisi','seyyah_alim','liman_iscisi','gezgin_ozan','demircilik_ustasi','koy_bilgesi','korsan_kaptani','bati_ulak','bati_yankesici','bati_sarhos','bati_kabadayi','bati_kuyumcu','bati_koylu','bati_asker','bati_kervan','bati_kadin','bati_pehlivan','mos_ulak','mos_sarhos','mos_koylu','mos_asker','mos_kervan','mos_kadin','mos_yankesici','mos_kabadayi','mos_kuyumcu','mos_pehlivan','saf_ulak','saf_koylu','saf_asker','saf_kervan','saf_kadin','saf_pehlivan','kir_ulak','kir_koylu','kir_asker','kir_kervan','kir_kadin','kir_pehlivan','saf_yankesici','saf_kabadayi','saf_kuyumcu','saf_sarhos','kir_yankesici','kir_kabadayi','kir_kuyumcu','kir_sarhos'];
const BOLGE_EK={ulak:'ulak',yankesici:'yankesici',sarhos:'sarhos',kabadayi:'kabadayi',sahte_kuyumcu:'kuyumcu',koylu:'koylu',yarali_asker:'asker',kervan_tuccari:'kervan',dertli_kadin:'kadin',pehlivan:'pehlivan'};
function bolgeVar(r,kul){const e=BOLGE_EK[r];if(!e)return r;const g=['ven','ita','alm','fra'].includes(kul)?'bati':['mos','leh'].includes(kul)?'mos':kul==='saf'?'saf':kul==='kir'?'kir':null;if(g&&ROL.includes(g+'_'+e))return g+'_'+e;return r;}
const XN=['ven','ita','alm','fra','leh','mos'];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
function resim(k,ruh,sd){const h=hs(sd||k),flip=!!((h>>>3)&1);let ek='';
 if(ruh==='kizgin')ek='<rect width="120" height="140" fill="#b01010" opacity=".16"/>';else if(ruh==='mutlu')ek='<rect width="120" height="140" fill="#ffd890" opacity=".1"/>';else if(ruh==='korkmus')ek='<rect width="120" height="140" fill="#2040a0" opacity=".1"/>';
 const im=`<image href="por/rol_${k}.jpg" x="0" y="0" width="120" height="140" preserveAspectRatio="xMidYMid slice"/>`;
 return `<svg viewBox="0 0 120 140" class="portre portreImg"><g class="nefes">${flip?`<g transform="translate(120 0) scale(-1 1)">${im}</g>`:im}</g>${ek}</svg>`;}
function bolgeKul(){try{const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;return SEHIR_KULTUR(c);}catch(e){return 'osm';}}
function haydutRol(kul){return ({mos:'haydut_mos',leh:'haydut_mos',ven:'haydut_bati',ita:'haydut_bati',alm:'haydut_bati',fra:'haydut_bati',saf:'haydut_saf',kir:'haydut_kir'})[kul]||null;}
/* genel konuşmacılar (konuşma kartı): mekâna ve ada göre rol */
function genelRol(o){const sd=String(o.seed||'');if(sd.indexOf('ks')!==0)return null;const ad=sd.slice(2).toLocaleLowerCase('tr');
 if(/ozan|âşık|aşık|şair/.test(ad))return 'gezgin_ozan';if(/bekçi|bekci|gece/.test(ad))return 'gece_bekcisi';if(/âlim|alim|hoca|sahaf|müderris|kâtip/.test(ad))return 'seyyah_alim';
 if(/korsan|reis/.test(ad))return 'korsan_kaptani';if(/hamal|gemici|kayıkçı|liman|balıkçı/.test(ad))return 'liman_iscisi';if(/avcı|korucu|oduncu/.test(ad))return 'orman_korucusu';
 if(/köylü|ihtiyar|bilge|yaşlı|muhtar/.test(ad))return 'koy_bilgesi';if(/demirci|usta/.test(ad))return 'demircilik_ustasi';if(/derviş|dervis/.test(ad))return XN.includes(o.kul)?'kesis_bati':'dervis_osm';
 const pn=S&&S.panel;if(pn==='demirci')return 'demircilik_ustasi';if(pn==='arka')return 'kabadayi';if(pn==='m_ibadet')return XN.includes(o.kul)?'kesis_bati':'dervis_osm';return null;}
const _p=portre;portre=function(o){o=o||{};try{
 if(o.rol&&ROL.includes(o.rol))return resim(bolgeVar(o.rol,o.kul||bolgeKul()),o.ruh,o.seed);
 if(o.tip==='haydut'){const r=haydutRol(o.kul||bolgeKul());if(r)return resim(r,o.ruh,o.seed);}
 if(o.tip==='delikanli'||o.tip==='haydut'){const r=genelRol(o);if(r)return resim(r,o.ruh,o.seed);}}catch(e){}
 return _p.apply(this,arguments);};
/* şehir ve yol olaylarında kimin yüzü */
const OLR={bakan:'liman_iscisi',bilek:'pehlivan',sarhos:'sarhos',dervis:'@dervis',yankesici:'yankesici',nadir:'sahte_kuyumcu',harac:'kabadayi',kadin:'dertli_kadin',ulak:'ulak',kervan:'kervan_tuccari'};
function olayRol(o){if(!o||!o.p||o.p.rol)return;let r=OLR[o.id];if(!r)return;if(o.id==='kadin'&&o.ad&&o.v&&o.v.ad&&o.ad!==o.v.ad)return;if(r==='@dervis'){r=XN.includes(SEHIR_KULTUR(S.sehir))?'kesis_bati':'dervis_osm';}o.p.rol=r;}
const KDEV={dervis:'Gezgin keşiş'};
const _r=render;render=function(){try{const o=S&&S.olay161;if(o){olayRol(o);if(o.id==='dervis'&&o.p&&o.p.rol==='kesis_bati'&&o.ad==='Gezgin derviş'){o.ad='Gezgin keşiş';o.anlat=String(o.anlat||'').replace(/derviş/g,'keşiş');}}
 const K=S&&S.konusma;if(K&&K.p&&!K.p.rol&&K.ad){if(K.ad==='Gezgin derviş')K.p.rol=XN.includes(SEHIR_KULTUR(S.sehir))?'kesis_bati':'dervis_osm';else if(K.ad==='Gezgin keşiş')K.p.rol='kesis_bati';else if(K.ad==='Yankesici')K.p.rol='yankesici';else if(K.ad==='Seyyar satıcı')K.p.rol='sahte_kuyumcu';else if(K.ad==='Yaralı ulak')K.p.rol='ulak';}}catch(e){}
 const sonuc=_r.apply(this,arguments);try{if(typeof document!=='undefined'&&document.querySelector){const sc=document.querySelector('#app .asahne.s-ev');if(sc)sc.classList.toggle('s-oda',S.panel==='evim'&&UI.evSek==='oda');const dg=document.querySelector('#app .win.dugun');if(dg&&S.dugun){const k=(S.kisiler||[]).find(x=>x.id===S.dugun.es);const ku=k?SEHIR_KULTUR(k.sehir):'';dg.classList.toggle('resimdugun',!!k);dg.classList.toggle('d-bati',XN.includes(ku));dg.classList.toggle('d-dogu',ku==='saf'||ku==='kir');}}}catch(e){}return sonuc;};
/* yol karşılaşması ekranına konuşanın yüzü */
const _e=encHTML;encHTML=function(){let h=_e.apply(this,arguments);try{const e=S.enc;if(!e)return h;const kul=bolgeKul();let p=null,ad='',kim='';
 if(e.tip==='haydut'){const deniz=S.aktif&&S.aktif.deniz;p=deniz?{rol:'korsan_kaptani'}:{tip:e.intikam?'reis':'haydut',kul};ad=e.ad||'Haydut';const tm=String(e.metin||'').match(/: ([^!"]+)!/);kim=(deniz?'Korsan':tm?tm[1]:'Yol kesen')+(e.sayi?` · ${e.sayi} adam`:'');}
 else if(e.v==='kervan'){p={rol:'kervan_tuccari'};ad='Tüccar';kim='Yolda kalmış';}else if(e.v==='yarali'){p={rol:'yarali_asker'};ad='Yaralı asker';kim='Birliğinden ayrı düşmüş';}else if(e.v==='koylu'){p={rol:'koylu'};ad='Köylü';kim='Yol kenarında';}
 if(!p)return h;const q=String(e.metin||'').match(/"([^"]+)"/);const soz=e.tip==='haydut'?(q?'“'+esc(q[1])+'”':'('+esc(e.metin)+')'):'('+esc(String(e.metin||'').replace(/\s*"[^"]*"\s*/g,' ').replace(/:\s*$/,'').trim())+')'+(q?' “'+esc(q[1])+'”':'');
 const por=portre(Object.assign({seed:'enc'+ad,kul,ruh:e.tip==='haydut'?'kizgin':'notr',konusuyor:true,uid:'enc'},p));
 h=h.replace('<div class="win"><h3>❖ Yolda bir olay</h3>','<div class="win enc171 encsoz"><h3>❖ Yolda bir olay</h3>').replace(/(<div class="loc">[\s\S]*?<\/div>)/,`$1${diyalogHTML(por,ad,kim,soz,'o')}`);}catch(err){}
 return h;};
window.__rol171={ROL,haydutRol,bolgeVar};
/* resimli sahneler: çocukluk, hikâye, düğün, oda */
const resimSahne=f=>`<div class="asahne resimli" style="background-image:url('kart/${f}.jpg')"></div>`;
function sahneIle(fn,harita){return function(){const sc=scene;scene=k=>harita[k]?resimSahne(harita[k]):sc(k);try{return fn.apply(this,arguments);}finally{scene=sc;}};}
if(typeof window.ekranCocuk==='function')window.ekranCocuk=sahneIle(window.ekranCocuk,{koy:'sahne_cocukluk_5',pazar:'sahne_cocukluk_10',kapi:'sahne_cocukluk_14'});
if(typeof window.ekranHikaye==='function'){const _h1=sahneIle(window.ekranHikaye,{kapi:'aile_oksuz'}),_h2=sahneIle(window.ekranHikaye,{kapi:'sahne_cocukluk_14'});window.ekranHikaye=function(){return (!S.koken||S.koken==='oksuz'?_h1:_h2).apply(this,arguments);};}

/* karakter yaratma: medeniyet ve aile kartları resimli */
if(typeof window.ekranMedeniyet==='function'){const _m=window.ekranMedeniyet;window.ekranMedeniyet=function(){let h=_m.apply(this,arguments);try{h=h.replace(/<button class="chip ?(on)?" data-a="civ" data-i="(\d+)"/g,(m,on,i)=>{const c=CIVS[+i];return c?`<button class="chip kartli${on?' on':''}" style="--kr:url('kart/med_${c.k}.jpg')" data-a="civ" data-i="${i}"`:m;});}catch(e){}return h;};}
if(typeof window.ekranKoken==='function'){const _k=window.ekranKoken;window.ekranKoken=function(){let h=_k.apply(this,arguments);try{h=h.replace(/<button class="chip ?(on)?" data-a="koken" data-k="([a-z]+)"/g,(m,on,k)=>`<button class="chip kartli aile${on?' on':''}" style="--kr:url('kart/aile_${k}.jpg')" data-a="koken" data-k="${k}"`);}catch(e){}return h;};}
try{const st=document.createElement?document.createElement('style'):null;if(st&&document.head){st.textContent='.enc171 .asahne{display:none}.enc171 .diyalog{margin:6px 8px}.enc171.encsoz .tx{display:none}.asahne.resimli{height:150px;background:center/cover no-repeat;border-radius:6px}.asahne.s-oda{background:url(kart/sahne_oda.jpg) center/cover}.asahne.s-oda>*{visibility:hidden}.resimdugun .dugunsahne{background:linear-gradient(rgba(10,6,2,.3),rgba(10,6,2,.5)),url(kart/sahne_dugun_osm.jpg) center/cover!important}.resimdugun.d-bati .dugunsahne{background:linear-gradient(rgba(10,6,2,.35),rgba(10,6,2,.55)),url(kart/sahne_dugun.jpg) center/cover!important}.resimdugun.d-dogu .dugunsahne{background:linear-gradient(rgba(10,6,2,.3),rgba(10,6,2,.5)),url(kart/sahne_dugun_dogu.jpg) center/cover!important}@media (max-height:760px){.enc171 .diyalog .dport{width:92px!important;flex:0 0 92px}}.chip.kartli{position:relative;min-height:104px;background:linear-gradient(90deg,rgba(14,9,4,.88) 0%,rgba(14,9,4,.55) 55%,rgba(14,9,4,.15) 100%),var(--kr) center/cover no-repeat!important;align-items:flex-start;justify-content:flex-end;text-align:left;text-shadow:0 1px 3px #000,0 0 8px #000;color:#fff3d6!important}.chip.kartli small{color:#f0e2c0!important;max-width:78%}.chip.kartli.aile{min-height:86px}.chip.kartli.on{outline:3px solid #ffd76a;outline-offset:1px}.chip.kartli[disabled]{filter:grayscale(.8) brightness(.6)}';document.head.appendChild(st);}}catch(e){}
})();
