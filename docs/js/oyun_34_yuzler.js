/* The Last Heir — YÜZLER VE ASKERLER: aynı krallıkta herkes aynı yüzü taşımasın; asker kartları ve ordugâh görevleri resimli.
   Yalnız görünüm, kural içermez. Kişinin yüzü adından seçilir, hep aynı kalır. Portreler por/x_*.jpg, askerler kart/asker/ask.webp (16×4). */
(function(){
if(typeof window==='undefined'||window.__yuz34)return;
const w=s=>s.split(' ').filter(Boolean).map(x=>'x_'+x);
const H={
 genc_kadin:{osm:'L00 L20 L21 L30 L32 M00 M10 M13 M20 O30',saf:'L02 L12 L22 M02 M11 M22 O30',kir:'L31 L32 L30 M10 M20 M31',mos:'L33 N13 M20 L21 M31',leh:'M20 M23 M30 M31 L33',ven:'L01 L13 M01 M21 M33 L23',ita:'M01 M13 M21 M33 L23 M32',alm:'L03 L11 L13 M21 M23',fra:'M03 L01 L11 L23 M23 Q20'},
 yasli_kadin:{osm:'L10 K00 K03 K11 K13 K21 K31',saf:'K21 K11 K03 L10',kir:'K20 K21 K31 L31',mos:'M12 K00 K02 K30',leh:'M12 K12 K22 K30',alm:'K03 K12 K33',fra:'K23 K33 M30',ita:'K12 K22 K33 M32',ven:'K23 K32 K33'},
 genc_erkek:{osm:'O00 O22 O21',saf:'',kir:'N11 N03',mos:'N10 N03',leh:'N00 N03',ven:'Q10 Q31',ita:'Q10 Q31',alm:'Q01 Q12',fra:'Q31 Q02'},
 lord:{osm:'O02 O22 O03',saf:'O10',kir:'N02 N11',mos:'N01',leh:'N33 N00',ven:'Q03 Q21',ita:'Q21 Q22',alm:'Q22 Q02',fra:'Q21 Q02'},
 hukumdar:{osm:'O01',ven:'Q03',alm:'Q00'},
 tuccar:{osm:'O12 O31 O21',saf:'O31 O12',kir:'O32',mos:'N32 N01',leh:'Q22 N31',ven:'Q10 Q22',ita:'Q33 Q22',alm:'Q33 Q22',fra:'Q33 N31'},
 yasli_erkek:{osm:'O11 O13 O31',saf:'O11',kir:'O32',mos:'N32',leh:'N31',ven:'N31 Q13',ita:'Q33 N31',alm:'Q33 N31',fra:'N31 Q33'},
 cocuk_erkek:{osm:'O33',ita:'Q32',ven:'Q32',fra:'Q32',alm:'N23',leh:'N23'}};
/* sonradan eklenen yüzler: yeni paket hep buraya yazılır (eski kayıtlardaki tanıdıklar H'den seçilmiş yüzünü korur) */
const EK={
 yasli_kadin:{osm:'sul03 sul05 sul07 sul09 sul11 sul13 sul15 seh02 seh06 seh10 val00 val01 val02 val03 val14',saf:'val00 val01 val02 val03 val14 seh10',kir:'val13 seh06',mos:'val08 val10',leh:'val09 val11 koy03 koy11 koy15 hal08',alm:'val04 val05 val06 val07 val12 val15 mey03 mey07 mey11 mey13 mey14 koy03 koy07 koy10 hal06 hal08 hal15',fra:'val04 val05 val06 val07 val12 val15 mey03 mey07 mey11 mey13 mey14 koy03 koy07 koy10 hal06 hal08 hal15',ita:'val04 val05 val06 val07 val12 val15 mey03 mey07 mey11 mey13 mey14 koy03 koy07 koy10 hal06 hal08 hal15',ven:'val04 val05 val06 val07 val12 val15 mey03 mey07 mey11 mey13 mey14 koy03 koy07 koy10 hal06 hal08 hal15'},
 /* Ömer'in kadın yüzleri (24 Aralık): dog doğu · kir bozkır · mos Moskova · leh Lehistan · alm Alman · bat, bab batı. Taçlı olanlar burada yoktur, prenseslerindir (oyun_76 TAC) */
 genc_kadin:{osm:'dog00 dog01 dog02 dog03 dog04 dog06 dog07 dog08 dog11 dog12 dog13 dog15 har00 har02 har06 har09 har11 har13 seh00 seh01 seh03 seh04 seh05 seh08 seh09 seh11 seh12 seh13 hal03 hal09 asi08 asi10 asb08 asb09 asb11 asb15 asc00 asc01',
  saf:'dog00 dog01 dog02 dog03 dog04 dog06 dog07 dog08 dog11 dog12 dog13 dog15 asi08 asi10 asi11 asb08 asb11 asb12 asb15 asc00 asc03 hal05',
  kir:'kir00 kir01 kir02 kir04 kir05 kir06 kir08 kir09 kir10 kir11 kir12 kir13 kir14 kir15 asc02 asc12 asc13 asc14 asc15 asi10',
  mos:'mos00 mos01 mos02 mos04 mos05 mos06 mos08 mos10 mos11 mos12 mos13 mos14 mos15 asi04 koy01',
  leh:'leh00 leh01 leh02 leh04 leh05 leh06 leh08 leh09 leh10 leh11 leh12 leh13 leh14 leh15 asi04 asi05 asi06 asi07 asb04 asb06 asb14 asc04 asc11 koy00 koy08 hal13',
  alm:'alm00 alm01 alm02 alm04 alm05 alm06 alm08 alm09 alm10 alm11 alm12 alm13 alm14 alm15 asi01 asi04 asi05 asi06 asi07 asb04 asb06 asb14 asc04 asc06 mey00 mey01 mey04 mey05 mey08 mey10 mey12 koy00 koy01 koy04 koy08 hal01 hal02 hal04 hal10 hal13',
  ven:'bat00 bat01 bat02 bat03 bat04 bat05 bat06 bat07 bat08 bat09 bat10 bat11 bat12 bat14 bat15 bab00 bab01 bab05 bab10 bab11 sar00 sar03 sar05 sar10 sar13 hal00 hal11 hal14 asi00 asi02 asi03 asi12 asi13 asi15 asb00 asb01 asb02 asb03 asb05 asb07 asb13 asc05 asc07 mey00 mey01 mey04 mey05 mey08 mey10 mey12 hal02 hal04 hal10',
  ita:'bat00 bat01 bat02 bat03 bat04 bat05 bat06 bat07 bat08 bat09 bat10 bat11 bat12 bat14 bat15 bab00 bab01 bab05 bab10 bab11 sar00 sar03 sar05 sar10 sar13 hal00 hal11 hal14 asi00 asi02 asi03 asi12 asi13 asi15 asb00 asb01 asb02 asb03 asb05 asb07 asb13 asc05 asc07 mey00 mey01 mey04 mey05 mey08 mey10 mey12 hal02 hal04 hal10',
  fra:'bat00 bat01 bat02 bat03 bat04 bat05 bat06 bat07 bat08 bat09 bat10 bat11 bat12 bat14 bat15 bab00 bab01 bab05 bab10 bab11 asi00 asi02 asi03 asi12 asi13 asi15 asb00 asb01 asb02 asb03 asb05 asb07 asb13 asc05 asc07 asb04 asc04 asc06 mey00 mey01 mey04 mey05 mey08 mey10 mey12 hal02 hal04 hal10 hal07'},
 genc_erkek:{saf:'W01 W02',kir:'W20 W30',ven:'U32 U33 baj07 baj13',ita:'U32 U33 baj07 baj13',alm:'U32 U33 baj07 baj13',fra:'U32 U33 baj07 baj13',leh:'U33',mos:'U11'},
 lord:{saf:'W00 W12 W13',kir:'W30 W33',mos:'N32',osm:'efe00 efe01 efe04 efe05 efe06 efe08 efe09 efe10 efe12 efe13 efe14',ven:'baj00 baj01 baj02 baj04 baj05 baj06 baj08 baj09 baj10 baj11 baj12',ita:'baj00 baj01 baj02 baj04 baj05 baj06 baj08 baj09 baj10 baj11 baj12',alm:'baj00 baj01 baj02 baj04 baj05 baj06 baj08 baj09 baj10 baj11 baj12',fra:'baj00 baj01 baj02 baj04 baj05 baj06 baj08 baj09 baj10 baj11 baj12'},
 tuccar:{saf:'W03',kir:'W22',ven:'U00 U03 U10 U31',ita:'U00 U03 U10 U31',alm:'U00 U03 U10 U31',fra:'U00 U03 U10 U31',leh:'U10 U31',mos:'U21'},
 yasli_erkek:{saf:'W10 W11 W13',kir:'W23',ven:'U30 U02 U00 baj03 baj14 baj15',ita:'U30 U02 U00 baj03 baj14 baj15',alm:'U30 U02 U00 baj03 baj14 baj15',fra:'U30 U02 U00 baj03 baj14 baj15',leh:'U30',mos:'U20 U21',osm:'efe03 efe07 efe11 efe15'},
 cocuk_erkek:{osm:'Y00 Y01',saf:'Y02 Y03',kir:'Y00 Y11',mos:'Y10 Y11',leh:'Y10 Y12 Y13',ven:'Y12 Y13',ita:'Y12 Y13',alm:'Y12 Y13',fra:'Y12 Y13'},
 cocuk_kiz:{osm:'Y20 Y21',saf:'Y22 Y23',kir:'Y20 Y31',mos:'Y30 Y31',leh:'Y30 Y32 Y33',ven:'Y32 Y33',ita:'Y32 Y33',alm:'Y32 Y33',fra:'Y32 Y33'}};
const EKR={bati_kadin:'mey02 mey06 mey09 mey15 koy00 koy02 koy04 koy05 koy06 koy09 koy12 koy13 koy14 hal01 hal06 hal12',dertli_kadin:'seh04 seh08 seh12 hal03',kir_asker:'W33 W21',saf_asker:'W12 W01',kir_koylu:'W31',kir_kervan:'W22',saf_kervan:'W03',
 liman_iscisi:'U02 U11',bati_koylu:'U12 U13 U23',mos_koylu:'U12 U21',koylu:'U23',orman_korucusu:'U12',korsan_kaptani:'V20 V21',yankesici:'V03',bati_yankesici:'V30 V31 V23',mos_yankesici:'V12 V23',kabadayi:'V01 V32',bati_kabadayi:'V32 V33 V10',mos_kabadayi:'V33',sarhos:'V03',bati_sarhos:'V31 U33',yarali_asker:'U30',sahte_kuyumcu:'V22',bati_kuyumcu:'V22 V31',bati_ulak:'U33',bati_pehlivan:'V33 U01',bati_kervan:'V13 U31',mos_kervan:'U21'};
const EKK={demircilik_ustasi:{kir:'W32',saf:'W32'},seyyah_alim:{saf:'W10 W02'},koy_bilgesi:{saf:'W11',kir:'W23'},gezgin_ozan:{ven:'U32',ita:'U32',alm:'U32',fra:'U32',leh:'U32'}};
const R={demircilik_ustasi:'N22 Q23',kesis_bati:'Q30 Q13',dervis_osm:'O20',korsan_kaptani:'O13',orman_korucusu:'N32',liman_iscisi:'N30',bati_koylu:'N30',mos_koylu:'N32',bati_asker:'Q12',mos_asker:'N10',kir_asker:'N11',yarali_asker:'O03',kervan_tuccari:'O32',mos_kervan:'N32',mos_kabadayi:'N03',kir_kabadayi:'N03',bati_yankesici:'N20',mos_yankesici:'N20',dertli_kadin:'K01 K10 K23',bati_kadin:'K22 K32 K33 K12',mos_kadin:'K00 K20 K30',kir_kadin:'K20 K31',saf_kadin:'K21'};
const DOGU={osm:1,saf:1,kir:1};
const RK={seyyah_alim:['O11 O21','N31 Q33 Q13'],gece_bekcisi:['O23','Q12 Q02'],kesis_bati:{mos:'N12 Q30',ita:'Q11 Q30 Q13'}};
/* oyuncunun yüzü artık kendi çiziminden geldiği için eski üç hazır yüz de halka karıştı */
const TEN=['1_acik_ten','2_esmer_ten','3_koyu_ten'];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,0x5bd1e995);return (h^h>>>15)>>>0;};
const cul=()=>{try{return SEHIR_KULTUR((S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir);}catch(e){return 'osm';}};
/* haydutlar: doğuda sarıklı, batıda geniş kenarlı şapkalı */
const HAY={d:'V00 V01 V02 V03',b:'V10 V11 V12 V13'};
function havuz(k,o){
 /* çerçeveli eski çizimler (krallığın ortak resimleri, üç hazır yüz) kaldırıldı: Ömer, 24 Aralık. Yerine geçecek yüzü olmayan (bebekler, adlı tarihî kişiler) kalır */
 const T=TEK[k]||(/^\w{3}_hukumdar$/.test(k)&&HUK[k.slice(0,3)]);if(T)return w(T);
 const L=havuz1(k,o),Y=L&&L.filter(yeniMi);return Y&&Y.length?Y:L;}
const yeniMi=x=>/^(x|z|rol)_/.test(x);
const TEK={'05_mihrimah_sultan': 'dog09', '17_catherine_de_medici': 'L23', '53_louise_lab': 'bab01'},HUK={osm:'O01 efe02',saf:'W13',kir:'N02',mos:'N01',leh:'N33',ven:'Q03',ita:'Q22',alm:'Q00',fra:'Q21'};
function havuz1(k,o){if(/^(rol_)?haydut_/.test(k)){const d=/_(saf|kir)$/.test(k)||(/_(haydut|reis)$/.test(k)&&DOGU[(o&&o.kul)||cul()]);return w(HAY[d?'d':'b']).concat(d||k.indexOf('rol_')?[]:[k]);}const L=havuz0(k,o),m=/^(\w{3})_(.+)$/.exec(k);let e='';if(m&&EK[m[2]])e=EK[m[2]][m[1]]||'';if(k.indexOf('rol_')===0){const r=k.slice(4),q=EKK[r]&&EKK[r][(o&&o.kul)||cul()];if(q)return w(q);e=EKR[r]||'';}if(m&&e&&m[2].indexOf('cocuk_')===0){/* 30 Aralık: H'deki çocuk yüzleri 14-16 yaşında delikanlıdır; 13 yaşından küçüğe yalnız EK'teki çocuk yüzleri, 14 ve üstüne önce delikanlı yüzleri */const y=o&&o.yas,hh=(H[m[2]]||{})[m[1]]||'';if(y!=null&&y<13)return w(e);if(y!=null&&y>=14&&hh)return w(hh);return w(e+' '+hh);}return e?(L||[k]).concat(w(e)):L;}
function havuz0(k,o){let m=/^(osm|saf|kir|mos|ven|ita|alm|fra|leh)_(.+)$/.exec(k);
 if(m&&H[m[2]]){let L=[k].concat(w(H[m[2]][m[1]]||''));if(m[2]==='genc_kadin'||m[2]==='genc_erkek')L=L.concat(TEN.map(t=>'oyuncu_'+m[1]+'_'+(m[2]==='genc_kadin'?'kadin':'erkek')+'_'+t));
  if(o&&o.tip==='hanci'&&!DOGU[m[1]])return ['x_N21',k];return L;}
 if(k.indexOf('rol_')===0){const r=k.slice(4),q=RK[r],c=(o&&o.kul)||cul();if(q){const s=Array.isArray(q)?q[DOGU[c]?0:1]:q[c]||R[r]||'';return [k].concat(w(s));}if(R[r])return [k].concat(w(R[r]));}
 return null;}
/* tanıdığın kişinin yüzü kayda yazılır; sonra yeni resim eklense de değişmez */
function tanidik(sd){return (S.kisiler||[]).some(k=>(k.tanis||k.id===S.es)&&k.id+k.ad===sd)||kendi(sd);}
/* kendi çocukların: kardeşler mümkün oldukça ayrı yüz alır */
function kendi(sd){return (S.cocuklar||[]).some(c=>'c'+c.ad+c.dogum===sd);}
function cevir(h,o){try{if(typeof h!=='string')return h;const m=/href="por\/([^"]+)\.jpg"/.exec(h);if(!m)return h;const sd=String((o&&(o.seed||o.ad))||m[1]);if(!S)return h;/* Kazan’ın naibesi kadındır, lord yüzü almaz */if(sd==='huk-suyumbike'||sd==='kazanlord'&&((window.__t152&&window.__t152.rulerOf('kazan'))||{}).id==='suyumbike')return h.replace(m[0],'href="por/x_sul15.jpg"');const L=havuz(m[1],o);if(!L||!L.length)return h;
 let y=null,t=false;if(S.ekran==='oyun'){if(!S.yuz35){S.yuz35={};const B=(S.kisiler||[]).filter(k=>k.tanis||k.id===S.es).map(k=>k.id+k.ad);if(!S.por34)S.por34=B;S.yuz35e=B;}t=tanidik(sd);if(t){const g=S.yuz35[sd+'|'+m[1]];if(g)y=g;else if(S.por34.indexOf(sd)>=0)y=m[1];else if((S.yuz35e||[]).indexOf(sd)>=0){const L0=havuz0(m[1],o);y=L0&&L0.length?L0[hs(sd)%L0.length]:m[1];}}}
 /* tanıdığın kişi eski çizimle kayıtlıysa o da yenilenir */
 if(y&&!yeniMi(y)&&L.some(yeniMi))y=null;
 if(!y){const n=hs(sd)%L.length;y=L[n];if(t&&kendi(sd)){const d=(S.cocuklar||[]).map(c=>S.yuz35['c'+c.ad+c.dogum+'|'+m[1]]);for(let i=0;i<L.length;i++){const z=L[(n+i)%L.length];if(d.indexOf(z)<0){y=z;break;}}}}if(t)S.yuz35[sd+'|'+m[1]]=y;return y===m[1]?h:h.replace(m[0],'href="por/'+y+'.jpg"');}catch(e){return h;}}
try{const p=portre;portre=function(o){return cevir(p.apply(this,arguments),o);};}catch(e){}
if(window.__cocukImg){const c=window.__cocukImg;window.__cocukImg=function(o){return cevir(c.apply(this,arguments),o);};}
/* ---- askerler ---- */
const A={ /* acemi azap okcu akinci yeniceri kemankes sipahi */
 osm:'D30 B00 B01 A23 D31 A20 A33',ven:'A00 B13 A01 A23 A03 C01 A02',ita:'A00 D20 D21 A02 D22 A10 B03',alm:'B20 C00 C11 B30 C13 A10 C02',fra:'A00 C20 C21 C30 C33 C31 C22',mos:'B20 B00 B01 A22 B10 A20 A23',leh:'B20 B31 B01 A30 B10 A20 B12',kir:'A20 D10 D11 A22 D12 A21 A33',saf:'B31 D00 D01 A22 D02 A21 A13'};
const TUR=['acemi','azap','okcu','akinci','yeniceri','kemankes','sipahi'],AK={sekban:'B13',e_ist1:'A32',e_ist2:'A20',e_ist3:'B00',e_ven1:'A23',e_ven2:'A02',e_via1:'C00',e_via2:'C10',e_via3:'C03',e_mos1:'B10',e_mos2:'B10',e_saf1:'D02',e_saf2:'D03',e_kir1:'D12',e_kir2:'D13',e_fra1:'C20',e_fra2:'C33',e_leh1:'B02',e_leh2:'B12',e_ita1:'D22',e_ita2:'D23'};
Object.keys(A).forEach(k=>A[k].split(' ').forEach((v,i)=>{if(v!=='-')AK[k==='osm'?TUR[i]:TUR[i]+'_'+k]=v;}));
/* asker tablosu 4096 px: iPhone her çizimde baştan açıyor, asker alırken resimler kararıyordu (Ömer, 26 Aralık). Kullanılan hücre bir kez kesilir, küçük resim olarak durur */
const HC={};let ATL=null;if(typeof document!=='undefined'&&document.body&&typeof Image!=='undefined'){const im=new Image();im.onload=()=>{ATL=im;};im.src='kart/asker/ask.webp';}
function hucre(c,x,y){if(HC[c]!==undefined||!ATL)return HC[c];try{const w=ATL.naturalWidth/16,h=ATL.naturalHeight/4,k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(ATL,x*w,y*h,w,h,0,0,w,h);HC[c]=k.toDataURL('image/jpeg',.9);}catch(e){HC[c]='';}return HC[c];}
function bg(c){const x='ABCD'.indexOf(c[0])*4+(+c[2]),y=+c[1],u=hucre(c,x,y);if(u)return `background-image:url(${u});background-size:100% 100%`;return `background-image:url(kart/asker/ask.webp);background-size:1600% 400%;background-position:${(x/15*100).toFixed(3)}% ${(y/3*100).toFixed(3)}%`;}
try{const f=askerKartSVG;askerKartSVG=function(t){return AK[t]?`<div class="ask34" style="${bg(AK[t])}"></div>`:f.apply(this,arguments);};}catch(e){}
const GOREV={izci:'B30',hekim:'B23',levazim:'B32',muhendis:'B33'};
try{const f=orduHTML;orduHTML=function(){let h=f.apply(this,arguments);try{h=h.replace(/(<button class="o173t[^>]*data-r="(\w+)"[^>]*>)<span class="ik">[^<]*<\/span>/g,(m,a,r)=>GOREV[r]?`${a}<span class="ik ik34" style="${bg(GOREV[r])}"></span>`:m);
  const L=Object.keys(ASKERLER).filter(t=>(S.ordu[t]||0)>0);let i=0;h=h.replace(/<div class="o173ur"><span>([^<]*)<\/span>/g,(m,ad)=>{const t=L.find(t=>ad===ASKERLER[t].ik+' '+ASKERLER[t].ad);return t&&AK[t]?`<div class="o173ur r34"><span><i class="mini34" style="${bg(AK[t])}"></i>${ASKERLER[t].ad}</span>`:m;});}catch(e){}return h;};}catch(e){}
window.__yuz34={H,R,havuz,AK,on:k=>[].concat(...['genc_kadin','yasli_kadin','genc_erkek','tuccar','lord','cocuk_erkek','cocuk_kiz'].map(t=>w(((H[t]||{})[k]||'')+' '+((EK[t]||{})[k]||'')))).filter((x,i,a)=>a.indexOf(x)===i).map(x=>'por/'+x+'.jpg')};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='#app .akresim{width:100%;position:relative;background:#16120d!important;border-radius:10px}.ask34{height:104px;aspect-ratio:256/236;max-width:100%;margin:0 auto;border-radius:10px;background-repeat:no-repeat;box-shadow:0 0 0 1px rgba(224,179,84,.35),inset 0 0 14px rgba(0,0,0,.5)}.o173t .ik34{width:38px;height:52px;border-radius:7px;background-repeat:no-repeat;box-shadow:0 0 0 1px rgba(224,179,84,.4)}.mini34{display:inline-block;width:30px;height:28px;vertical-align:middle;border-radius:6px;margin-right:7px;background-repeat:no-repeat;box-shadow:0 0 0 1px rgba(224,179,84,.35)}#app .r34{padding:3px 0!important}';document.head.appendChild(st);}
})();
