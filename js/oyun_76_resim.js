/* HİKÂYE RESİMLERİ (Ömer'in resimleri, 24 Aralık). Kişiler por/z_*.jpg, dikey sahneler kart/arka/s_*.jpg.
   H: hangi hikâyenin hangi düğümünde kim (r) ve neresi (f) görünür. Kural içermez. Yeni resim gelince buraya bir satır eklenir.
   Üçüncü alan (e): kişinin yanında duran küçük eşya resmi (por/z_e_*.jpg).
   Usta işi, zırh, mal ve yaylar 4x4 atlaslardadır: kart/usta/*.webp (US tablosu: atlas ve hücre). */
(function(){
'use strict';
var N=typeof window!=='undefined'&&window.__zn67;if(!N||typeof portre!=='function')return;
var H={
 at:{iz:['at'],adi:['at'],gece:['at','kamp_gece'],veda:['at','bozkir_yol']},
 casus:{yol:['mektup','kamp_gece']},nefer:{ates:[0,'kamp_gece']},
 harita:{magara:[0,'magara']},
 anasi:{ana:['perdeci']},
 yazma:{ilk:['yazmaci'],cesme:['yazmaci'],gece:['yazmaci','yazma_tezgahi'],nikah:['yazmaci']},
 reis:{pusu:['komsu_reis'],'in':['komsu_reis','demirhane']},
 usta:{ocak:['demirci'],bez:['demirci',0,'kilic'],siparis:['demirci'],iz:['demirci',0,'kilic'],kuyu:['demirci','kuyu'],hazine:['demirci'],donus:['demirci'],degirmen:[0,'degirmen'],kestane:['e_kup','kestane']},
 kuskanat:{ev:[0,0,'kus'],donus:[0,0,'kus']},
 tepe:{yamac:[0,'gozcu_kulesi'],sofra:['tek_kollu']},
 kopru:{gece:[0,'kopru_gece'],gecis:[0,'kopru_gunduz']},
 salgin:{ip:[0,'ipli_koy']},
 sahte:{yuz:['adini_tasiyan']},
 mezar:{tas:[0,'tasci'],kim:['siyah_ortulu'],gun:['siyah_ortulu','bozkir_yol']},
 sandik:{kap:['sandikli',0,'sandik'],demir:[0,0,'sandik'],ac:['sandikli','bozkir_yol','sandik']},
 ninni:{ses:['sutnine'],tasci:[0,0,'tas'],gece:['tas','kamp_gece']},
 oteki:{rahip:['rahip_ciragi','yanik_mabet'],karsi:['oteki_varis'],atolye:['oteki_varis'],kara:['kara_katip','bozkir_yol'],soz:['oteki_varis']},
 miras:{gece:['kimsesiz'],mektup:['mektup'],tas:[0,'tasci'],son2:['kimsesiz','dikili_tas']}
};
var eksik=[];
Object.keys(H).forEach(function(z){Object.keys(H[z]).forEach(function(d){var n=N.ZN[z]&&N.ZN[z].d[d],x=H[z][d];if(!n){eksik.push(z+'.'+d);return;}if(x[0])n.res='z_'+x[0];if(x[1])n.fon='arka/s_'+x[1]+'.jpg';if(x[2]){var k=n.E.kur;n.E.kur=function(){var o=k.apply(this,arguments);if(o&&o.p)o.p.esy=x[2];return o;};}});});
/* yolda çıkan köpek */
try{var O=window.__ol161;O.OLAY.concat(O.YOL).forEach(function(E){if(E.id!=='rs_kopek'||E._r76)return;E._r76=1;var k=E.kur;E.kur=function(){var o=k.apply(this,arguments);if(o&&o.p)o.p.res='z_kopek';return o;};});}catch(e){}

function resimli(r){return '<svg viewBox="0 0 120 140" class="portre"><image href="por/'+r+'.jpg" width="120" height="140" preserveAspectRatio="xMidYMid slice"/></svg>';}

/* yoldaşın yüzü: her uzmanlığın resmi, o uzmanlığın hikâyesini taşıyan yoldaşındır; aynı uzmanlıktan ikinci kişi kendi genel yüzünde kalır */
function yoldas(ad){var s=S&&S.yl73,u,a;if(!s)return null;for(u in s.s||{})if(s.s[u]===ad)return 'z_yl_'+u;a=s.ac;return a&&a.b==='al'&&!a.oz&&a.ad===ad&&!(s.s||{})[a.u]?'z_yl_'+a.u:null;}
var TAC={osm:'dog05 dog09 dog14 tac00 sul00 sul01 sul02 sul04 sul06 sul08 sul10 sul12 sul14',saf:'dog05 dog09 dog14 tac00',kir:'kir03 kir07 tac02',mos:'mos03 mos07 mos09 tac03 asc08 asc10',leh:'leh03 leh07 asi09',alm:'alm03 alm07 tac01',ven:'bat13 tac01 sar02 sar06 sar11 sar15',ita:'bat13 tac01 sar02 sar06 sar11 sar15',fra:'bat13 tac01'};
var UZM=/^z_yl_(dovus|izsurme|binicilik|muhendis|hekimlik|iase)$/;
function kim(o){if(!o)return null;var r=o.res,sd=o.seed;if(typeof r==='string'&&/^z_/.test(r))return r;if(typeof sd!=='string'||typeof S==='undefined'||!S)return null;
 if(sd.indexOf('yl')===0){r=yoldas(sd.slice(2));return UZM.test(r||'')?r:null;}
 /* kazanılan dört yoldaş (oyun_72_yoldas): o zincirin kişisi */
 var m=/^zn(davut|hekim72|izci72|saatci)/.exec(sd),dv;if(m&&!o.hay){if(m[1]!=='davut')return r?'z_yd_'+m[1]:null;dv=S.zn67&&S.zn67.davut;return dv&&dv.v&&sd==='zndavut'+dv.v.ad?'z_yd_davut':null;}
 /* yabancı prenses: kendi krallığının taçlı yüzlerinden biri */
 var pr=S.prn,T;if(pr&&pr.id&&S.cins!=='kadin'&&sd===pr.id+pr.ad){T=(TAC[pr.k]||'').split(' ').filter(Boolean).map(function(x){return 'x_'+x;});if(/^(ven|ita|fra)$/.test(pr.k||''))T.push('z_prenses');return T.length?T[har(sd)%T.length]:null;}
 /* başkaldıran oğul: isyandan sonra da bu yüzle kalır */
 if(sd.charAt(0)==='c'){var oc=(S.cocuklar||[]).find(function(c){return 'c'+c.ad+c.dogum===sd;});if(oc&&oc.cins!=='k'&&(oc.asi||oc.y76)){oc.y76=1;return 'z_ogul';}}
 /* yazmacı kadın hikâye dışında da (aile, mektup) aynı yüzdedir */
 var y=S.zn67&&S.zn67.yazma,id=y&&y.v&&y.v.kid;if(id&&sd===id+y.v.ad)return 'z_yazmaci';return null;}
var _p=portre;portre=function(o){var r=null;try{r=kim(o);}catch(e){}var h=r?resimli(r):_p.apply(this,arguments);return o&&o.esy&&typeof h==='string'?h+'<i class="esy76" style="background-image:url(por/z_'+(o.esy==='tas'?'tas':'e_'+o.esy)+'.jpg)"></i>':h;};

/* ===== USTA İŞİ RESİMLERİ: [atlas, hücre] ===== */
var DG={osm:1,saf:1,kir:1},kulu=function(c){try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
var SD={kilic:['silah1',0,2,3,9,13],yatagan:['silah1',1],pala:['silah1',2,13],mizrak:['silah1',6],kargi:['silah1',6],gurz:['silah1',4,11],balta:['silah1',5,15],yay:['yay',1,5,14,11],kisayay:['yay',0,6],uzunyay:['yay',2],arbalet:['yay',3,10]},
 SB={kilic:['silah2',0,8,9,2],yatagan:['silah1',1],pala:['silah2',14],mizrak:['silah2',7],kargi:['silah2',6],gurz:['silah2',10],balta:['silah2',4,11],elbalta:['silah2',5],ikielli:['silah2',1],cifte:['silah2',1,0,8],yay:['yay',11,9],kisayay:['yay',0,6],uzunyay:['yay',2],arbalet:['yay',7,12,10,3]},
 SO={trabzon:['silah1',7],prag:['yay',4],pskov:['silah1',4]},
 ZG={istanbul:2,selanik:0,bursa:0,ankara:0,venedik:15,viyana:1,moskova:15,bahcesaray:2,tebriz:15,bagdat:3,sofya:4,roma:1,paris:1,krakow:2,yaroslavl:3,vologda:4,saraycik:4,wilno:2,danzig:1, zara:7,varsova:7, lviv:8, smolensk:14,isfahan:14,floransa:11,cenova:11,pskov:11,nijni:14,minsk:14},
 M1='bursa,istanbul,halep,izmir,konya,belgrad,budin,venedik,viyana,prag,nurnberg,moskova,novgorod,smolensk,bahcesaray,orkapi'.split(','),
 M2='kazvin,isfahan,konigsberg,bagdat,danzig,sofya,kefe,amasya,roma,floransa,napoli,paris,varsova,krakow,lviv,kazan'.split(','),
 M3='yaroslavl,pskov,vologda,saraycik,wilno,kiev,poznan,riga,hemedan,zara,erzurum,trabzon,-,kudus,ankara,-'.split(','),
 MO={edirne:['mal1',2],marsilya:['mal1',2],selanik:['mal2',9],kandiye:['mal1',6],cenova:['mal1',0],tebriz:['mal1',4],erdebil:['mal1',4],nijni:['mal1',5],hacitarhan:['mal1',5],kahire:['mal1',13],sam:['mal2',1],lyon:['mal2',1],azak:['mal3',1],ryazan:['mal2',12],minsk:['mal2',12],resht:['mal2',7]};
function hucre(a){return a?'<i class="u76" style="background-image:url(kart/usta/'+a[0]+'.webp);background-position:'+(a[1]%4*100/3).toFixed(3)+'% '+((a[1]>>2)*100/3).toFixed(3)+'%"></i>':'';}
var har=function(c){var n=0,i;for(i=0;i<c.length;i++)n+=c.charCodeAt(i)*(i+1);return n;};
function yeri(n,c){var U=window.__us71,x=U&&U.isi(c),d=DG[kulu(c)],L,i;if(!x)return null;
 if(n==='silah'){if(SO[c])return SO[c];L=(d?SD:SB)[x[0]]||SD[x[0]]||SB[x[0]];return L?[L[0],L[1+har(c)%(L.length-1)]]:null;}
 if(n==='zirh'){if(ZG[c]!=null&&U.IS[c])return ['zirh',ZG[c]];i={govde:d?2:1,bas:d||c==='belgrad'||c==='budin'?5:6,kol:d?8:12,bacak:9,sol:d?10:14}[x[2]];return i==null?null:['zirh',i];}
 if(MO[c])return MO[c];if((i=M1.indexOf(c))>=0)return ['mal1',i];if((i=M2.indexOf(c))>=0)return ['mal2',i];if((i=M3.indexOf(c))>=0)return ['mal3',i];return null;}
var YR={kisayay:0,yay:5,uzunyay:2,arbalet:3,agirarbalet:4};
window.__rs76={H:H,eksik:eksik,kim:kim,yeri:yeri,silah:silahR,zirh:zirhR,esya:function(n,c){return hucre(yeri(n,c));},yay:function(t){return YR[t]==null?'':hucre(['yay',YR[t]]);}};
/* ===== ÇANTA: silah ve zırhın gerçek resmi (Ömer, 25 Aralık). Resmi olmayan eşya eski simgesiyle kalır; yeni atlas gelince satırı eklenir ===== */
var CS={kilic:[['silah1',0],['silah1',2],['silah1',3],['silah1',9]],pala:[['silah1',13],['silah2',14]],yatagan:[['silah1',1]],cifte:[['silah2',0],['silah2',13]],balta:[['silah1',5],['silah1',15],['silah2',4]],elbalta:[['silah2',5]],mizrak:[['silah1',6],['silah2',7]],kargi:[['silah2',6]],gurz:[['silah1',4],['silah1',11],['silah2',10]],ikielli:[['silah2',1],['silah2',8]],yay:[['yay',5],['yay',1]],kisayay:[['yay',0]],uzunyay:[['yay',2]],arbalet:[['yay',3]],agirarbalet:[['yay',4]],sopa:[['mal_hayvan',15]]},
 CZ={demirkasket:7,migfer:7,morion:7,celikmig:6,celata:6,armet:6,tolga:5,cicak:5,kasnakli:5,sisak:5,kulahhud:5,derizirh:4,brigandin:0,zincir:3,halkazirh:3,pullu:2,bekhter:2,karacena:2,korazin:15,cahar:15,krug:1,levhagogus:1,jandarm:1,ustazirh:1,demirkol:8,bazuband:8,levhakol:12,dizcek:9,safdiz:9,levhadiz:9,celikbac:9,yuvkal:10,umbokal:14,siperkal:14,pavez:11,
  deribas:['mal_hayvan',4],kecekulah:['mal_hayvan',5],kece:['mal_hayvan',6],gambeson:['mal_hayvan',7],derikol:['mal_hayvan',8],derimanset:['mal_hayvan',9],zinckol:['mal_hayvan',10],derizeyl:['mal_hayvan',11],zincbac:['mal_hayvan',12],tahtakal:['mal_hayvan',13],derikal:['mal_hayvan',14]},
 /* mallar: atlas → 16 karenin mal adları, sırayla */
 CM={};(function(T){Object.keys(T).forEach(function(a){T[a].split(' ').forEach(function(g,i){CM[g]=[a,i];});});})({mal_yiyecek:'bugday balik zeytin uzum peksimet pirinc nohut sogan peynir incir bal pastirma sarap bira zeytinyagi havyar',mal_ham:'arpa yun deri demir komur kereste tuz celik dimisk boynuz pamuk bakir sahtiyan kagit nal halat',mal_hediye:'sabun mum comlek bez ipek kumas kolye mucevher cam kurk hali saat baharat kahve kehribar okuz',mal_hayvan:'at katir binek deve'});
/* w.hd: hediye kılıcı, yalnız görünüş (oyun_96) */
function silahR(w){if(!w)return '';if(w.hd)return '<i class="u76 hd" style="background-image:url(kart/usta/'+w.hd+'.webp)"></i>';if(w.us){var y=yeri('silah',w.us);if(y)return hucre(y);}var L=CS[w.t];return L?hucre(L[Math.round(w.q||0)%L.length]):'';}
function zirhR(k){if(!k)return '';if(k.indexOf('us_')===0)return hucre(yeri('zirh',k.slice(3)));var z=CZ[k];return z==null?'':hucre(Array.isArray(z)?z:['zirh',z]);}
CM.kilic=['silah1',0];function malR(g){return hucre(CM[g]);}window.__rs76.malR=malR;
/* eşya kimliği (w0, z1, s_silah…) → [resim, silah] */
function bul76(id){var D=S.donanim||{},x=id.slice(2);if(/^m_/.test(id))return [malR(x)];if(/^w\d/.test(id)){var w=(S.kiliclar||[])[+id.slice(1)];return [silahR(w),w];}if(/^z\d/.test(id))return [zirhR((S.canta||[])[+id.slice(1)])];
 if(id==='s_silah'||id==='s_sirt')return [silahR(D[x]),D[x]];if(/^s_(bas|govde|kol|bacak|sol)$/.test(id))return [zirhR(D[x])];return [''];}
/* çantadaki eşyaya dokununca ayrıntı ekranın altında açılır (eskiden öteki bölümde kalıp görünmüyordu) */
function pen76(){return !!(typeof UI!=='undefined'&&S&&S.ekran==='oyun'&&UI.sekme==='envanter'&&UI.envSec&&UI.envSec.slice(0,2)!=='s_');}
function pencere76(){var o=document.getElementById('ed76'),h=pen76()?esyaDetay(UI.envSec):'';if(!h||S.yeniSilah||S.konusma||S.olay161){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='ed76';document.body.appendChild(o);}h=h.replace('<div class="edetay">','<div class="edetay"><button class="x76" data-ed76="x" aria-label="Kapat">✕</button>');if(o.__h!==h){o.__h=h;o.innerHTML=h;}}
if(typeof document!=='undefined'&&document.body){var _rn76=render;render=function(){var x=_rn76.apply(this,arguments);try{pencere76();}catch(e){}return x;};
 window.addEventListener('click',function(ev){var t=ev.target,o=document.getElementById('ed76');if(!o||!t||!t.closest||!o.contains(t))return;if(t===o||t.closest('[data-ed76]')){ev.preventDefault();ev.stopImmediatePropagation();UI.envSec=null;render();}},true);}
try{var _ey76=esyalar;esyalar=function(){var L=_ey76.apply(this,arguments);try{L.forEach(function(e){var r=bul76(e.id);if(r[0])e.ik=r[0];if(r[1])e.q76=r[1].q;var ad=r[1]&&SILAHLAR[r[1].t]&&!r[1].us&&!r[1].hd?SILAHLAR[r[1].t].ad:e.ad;e.ik+=(r[1]&&r[1].q?'<u class="q76">'+Math.round(r[1].q)+'</u>':'')+'<em class="a76">'+esc(String(ad).replace(/\s*\(.*/,''))+'</em>';});}catch(x){}return L;};
 var _gb76=giyiliBilgi;giyiliBilgi=function(s){var g=_gb76.apply(this,arguments);try{var r=g&&bul76('s_'+s)[0];if(r)g.ik=r;}catch(x){}return g;};
 var _ed76=esyaDetay;esyaDetay=function(id){var h=_ed76.apply(this,arguments);try{var r=bul76(id)[0];if(r&&/^m_/.test(id))h=h.replace('<b>'+ik(id.slice(2))+' ','<b>');if(r&&h)h=h.replace(/(<div class="edetay">)\s*<b>(?:🗡|⚔|🪓|🔨|🔱|🏹)?\s*/u,function(m,a){return a+r+'<b>';});}catch(x){}return h;};
 var _en76=envanterHTML;envanterHTML=function(){var h=_en76.apply(this,arguments);try{if(pen76())h=h.replace(esyaDetay(UI.envSec),'');var n=esyalar().length,y=Math.round(yuk()),k=Math.round(kapasite());h=h.replace('<div class="kutugrid">','<div class="y76"><span>🎒 Yük <b'+(y>k?' class="k"':'')+'>'+y+'/'+k+'</b></span><span>'+(n?n+' eşya':'Çantan boş')+'</span></div><div class="kutugrid g76">');}catch(x){}return h;};}catch(e){if(typeof console!=='undefined')console.error('canta76',e);}
if(typeof document!=='undefined'&&document.head){var st=document.createElement('style');st.textContent='.y76{display:flex;justify-content:space-between;font-size:14px;margin:7px 2px 0;color:var(--muted)}.y76 b{color:var(--fg)}.y76 .k{color:#ff9a86}.kutu{overflow:hidden}.g76 .kutu:not(.bos){border-width:2px;background:radial-gradient(circle at 50% 38%,#34302a,#14120f 78%)}.g76 .kutu .u76{width:100%;height:100%;border-radius:0;box-shadow:none;background-color:transparent}.g76 .kutu .eemo{font-size:30px;margin-bottom:11px;filter:drop-shadow(0 3px 3px #000a)}.g76 .kutu .eikon{width:62%;height:62%;margin-bottom:11px}.a76{position:absolute;left:0;right:0;bottom:0;padding:9px 3px 0;border-bottom:3px solid #0b0907;font:600 11px/1.1 var(--k-f,inherit);font-style:normal;color:#f3e6c8;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;background:linear-gradient(transparent,#0b0907e6 45%)}.q76{position:absolute;top:3px;left:4px;font:700 11px/15px system-ui;text-decoration:none;color:#f6e7c2;background:#0b0907b0;border-radius:6px;padding:0 4px}.g76 .kutu .kn2{z-index:1;top:3px;right:4px;bottom:auto;left:auto;font:700 12px/16px system-ui;color:#1a1208;background:var(--accent);border-radius:7px;padding:0 5px;text-shadow:none}#ed76{position:fixed;inset:0;z-index:9200;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,5,4,.55);padding:0 10px calc(env(safe-area-inset-bottom,0px) + 80px)}#ed76 .edetay{position:relative;width:100%;max-width:440px;box-sizing:border-box;margin:0;padding:12px 14px;border:1.5px solid var(--accent);border-radius:14px;background:var(--card);color:var(--fg);box-shadow:0 10px 30px #000a;animation:ed76 .16s ease-out}@keyframes ed76{from{transform:translateY(14px);opacity:0}}#ed76 .edetay>b{display:block;font-size:18px;padding-right:38px}#ed76 .edetay>small{display:block;font-size:13px;color:var(--muted);min-height:40px}#ed76 .sk{clear:both}#ed76 .edetay>.sk~.sk{clear:none}#ed76 .ebt{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;clear:both}#ed76 .ebt button{flex:1;min-height:46px;font-size:15px;margin:0}#ed76 .x76{position:absolute;top:6px;right:6px;width:38px;height:38px;border:0;background:none;color:var(--muted);font-size:18px}.g76[style*="--kk"] .a76{display:none}.g76[style*="--kk"] .eemo,.g76[style*="--kk"] .eikon{margin-bottom:0}.yuva .u76{width:42px;height:42px;border-radius:7px}.p5m i:has(>.u76){width:100%;display:flex;justify-content:center}.p5m .u76{width:46px;height:46px}@media(max-height:770px){.p5m .u76{width:40px;height:40px}}.edetay>.u76{float:left;width:68px;height:68px;margin:0 10px 4px 0;border-radius:10px;box-shadow:0 0 0 1.5px var(--accent)}.u76{display:block;width:52px;height:52px;border-radius:9px;background:#191814 0 0/400% 400% no-repeat;box-shadow:0 0 0 1px #0008,inset 0 0 0 1px #ffffff14}.esy76{display:none}html body .boy68:has(.esy76){overflow:visible}html body .boy68:has(.esy76)>svg{border-radius:11px!important}.boy68 .esy76{display:block;position:absolute;left:calc(100% + 14px);top:-16%;width:50%;aspect-ratio:6/7;border-radius:11px;background:#1a100a center/cover;border:2px solid var(--k-m,#e6bd62);box-shadow:0 0 0 2px #0b0705cc,0 8px 20px #000b}';document.head.appendChild(st);}
})();

/* ===== PAZARIN GİRİŞİ (Ömer, 25 Aralık): en üstte şehrin usta işi, altta yay ve at dükkânı; hepsi resimli ===== */
(function(){if(typeof document==='undefined'||!document.head||!window.__rs76)return;
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
function usta(){var U=window.__us71;if(!U)return '';var c=S.sehir,R=window.__rs76,w=U.ustaSilah(c),x=U.isi(c),Z=ZIRHLAR['us_'+c];if(!w||!x||!Z)return '';
 return '<button class="us76" data-us71="usta"><span class="b">🌟 '+E(CITIES[c].ad)+' ustalarının işi</span><span class="r">'+[['silah',w.ad],['zirh',Z.ad],['mal',x[4]]].map(function(a){return '<span>'+(R.esya(a[0],c)||'<i class="u76"></i>')+'<b>'+E(a[1])+'</b></span>';}).join('')+'</span></button>';}
function dukkan(){var L=[],y=S.donanim&&S.donanim.sirt,R=window.__rs76,at=null;try{at=window.__at203&&window.__at203();}catch(e){}
 if(window.__ok62)L.push('<button data-ok62="ac"><span class="g">'+R.yay('yay')+R.yay('arbalet')+'</span><span><b>Yay ve ok</b><small>'+(S.oklar||0)+' okun var</small></span></button>');
 if(at)L.push('<button data-sd203="atpazar"><span class="g at"></span><span><b>At pazarı</b><small>'+E(at.ad)+'</small></span></button>');
 return L.length?'<div class="dk76">'+L.join('')+'</div>':'';}
var _pi=panelIcerik;panelIcerik=function(k){var h=_pi.apply(this,arguments);try{if(k==='pazar'&&typeof h==='string'&&h.indexOf('class="p5g"')>=0)h=h.replace('<div class="pz51">',function(m){return '<div class="pz51 pz76">'+usta();}).replace('<div class="p5a">',function(m){return dukkan()+m;});}catch(e){if(window.console)console.error('pz76',e);}return h;};
var st=document.createElement('style');st.textContent='.us76{display:block;width:100%;padding:0;border:1.5px solid var(--accent)!important;border-radius:12px;overflow:hidden;background:linear-gradient(180deg,#2b2419,#14110d)!important;color:#f3e6c8!important;text-align:left}.us76 .b{display:block;padding:7px 10px 5px;font:700 16px/1.2 var(--k-f,inherit);color:#f0d48a}.us76 .r{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:0 8px 8px}.us76 .r>span{display:flex;flex-direction:column;align-items:center;min-width:0;gap:3px}.us76 .u76{width:100%;max-width:92px;height:auto;aspect-ratio:1;border-radius:10px}.us76 .r b{font-size:13px;line-height:1.15;font-weight:600;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
 '.pz76 .p5r{height:auto;background-image:none!important;border:0;border-radius:9px;background:rgba(0,0,0,.28)}.pz76 .p5d{background:none}.pz76 .p5g i{height:50px}.pz76 .p5g small{font-size:13px}.pz76 .p5f{font-size:13px}'+
 '.dk76{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dk76 button{display:flex;align-items:center;gap:9px;padding:6px 8px;border:1.5px solid var(--accent);border-radius:12px;background:var(--card);text-align:left;min-width:0}.dk76 .g{position:relative;flex:none;width:52px;height:52px;border-radius:9px;overflow:hidden;background:#191814}.dk76 .g .u76{position:absolute;inset:0;width:52px;height:52px}.dk76 .g .u76+.u76{display:none}.dk76 .at{background:url(por/z_at.jpg) center 30%/cover}.dk76 b{display:block;font-size:15px;line-height:1.2}.dk76 small{display:block;font-size:13px;color:var(--muted);line-height:1.2}'+
 '@media(max-height:700px){.us76 .u76{max-width:64px}.pz76 .p5g i{height:36px}.dk76 .g,.dk76 .g .u76{width:42px;height:42px}}';document.head.appendChild(st);
})();
