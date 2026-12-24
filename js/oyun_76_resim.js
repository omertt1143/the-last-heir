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
window.__rs76={H:H,eksik:eksik,kim:kim,yeri:yeri,esya:function(n,c){return hucre(yeri(n,c));},yay:function(t){return YR[t]==null?'':hucre(['yay',YR[t]]);}};
if(typeof document!=='undefined'&&document.head){var st=document.createElement('style');st.textContent='.u76{display:block;width:52px;height:52px;border-radius:9px;background:#191814 0 0/400% 400% no-repeat;box-shadow:0 0 0 1px #0008,inset 0 0 0 1px #ffffff14}.esy76{display:none}html body .boy68:has(.esy76){overflow:visible}html body .boy68:has(.esy76)>svg{border-radius:11px!important}.boy68 .esy76{display:block;position:absolute;left:calc(100% + 14px);top:-16%;width:50%;aspect-ratio:6/7;border-radius:11px;background:#1a100a center/cover;border:2px solid var(--k-m,#e6bd62);box-shadow:0 0 0 2px #0b0705cc,0 8px 20px #000b}';document.head.appendChild(st);}
})();
