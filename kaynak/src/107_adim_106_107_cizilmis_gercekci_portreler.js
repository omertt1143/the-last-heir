/* ================= ADIM 106+107: ÇİZİLMİŞ (GERÇEKÇİ) PORTRELER ================= */
(function(){
if(typeof window==='undefined'||window.__img106)return;window.__img106=1;
const IMG={"kanuni-suleyman": "01_kanuni_sultan_suleyman", "sehzade-mustafa": "02_sehzade_mustafa", "mimar-sinan": "03_mimar_sinan", "ebussuud-efendi": "04_ebussuud_efendi", "mihrimah-sultan": "05_mihrimah_sultan", "sokollu-mehmed": "06_sokollu_mehmed_pasa", "matrakci-nasuh": "07_matrakci_nasuh", "piri-reis": "08_piri_reis", "fuzuli-sair": "09_fuzuli", "michelangelo-b": "10_michelangelo_buonarroti", "tiziano-v": "11_tiziano_vecellio", "cellini-b": "12_benvenuto_cellini", "cosimo-medici": "13_i_cosimo_de_medici", "andrea-doria": "14_andrea_doria", "nostra-damus": "15_nostradamus", "henri-ii": "16_ii_henri", "caterina-medici": "17_catherine_de_medici", "ivan-grozny": "18_iv_i_van", "sah-tahmasp": "19_sah_tahmasp", "ferdinand-i": "20_i_ferdinand", "zygmunt-august": "21_ii_zygmunt_august", "devlet-giray": "22_devlet_giray", "hans-sachs": "23_hans_sachs", "edirne_sahisMimar Davud Ağa": "24_mimar_davud_aga", "selanik_sahisMoşe Almosnino": "25_mose_almosnino", "belgrad_sahisSokollu Mehmed Paşa": "26_sokollu_mehmed_pasa", "bursa_sahisŞeyh Üftâde": "27_seyh_uftade", "izmir_sahisTurgut Reis": "28_turgut_reis", "ankara_sahisAziz Mahmud Hüdâyî": "29_aziz_mahmud_hudayi", "konya_sahisMevlevî Postnişini": "30_mevlevi_postnisini", "halep_sahisİbn el-Hanbelî": "31_i_bn_el_hanbeli", "sam_sahisTakiyüddin": "32_takiyuddin", "kudus_sahisKudüs Kustosu": "33_kudus_kustosu", "erzurum_sahisİskender Paşa": "34_i_skender_pasa", "trabzon_sahisHasan Reis": "35_hasan_reis", "sofya_sahisSofyalı Bâlî Efendi": "36_sofyali_bali_efendi", "kefe_sahisKefeli Hacı Hüseyin": "37_kefeli_haci_huseyin", "azak_sahisAzak Beyi": "38_azak_beyi", "budin_sahisArslan Paşa": "39_arslan_pasa", "zara_sahisZara Podestà'sı": "40_zara_podest_si", "kandiye_sahisDomenikos Theotokopoulos": "41_domenikos_theotokopoulos", "prag_sahisMordekay Maisel": "42_mordekay_maisel", "novgorod_sahisBaşpiskopos Pimen": "43_baspiskopos_pimen", "smolensk_sahisSmolensk Voyvodası": "44_smolensk_voyvodasi", "orkapi_sahisPerekop Kapıcıbaşısı": "45_perekop_kapicibasisi", "tebriz_sahisSâdıkî Bey": "46_sadiki_bey", "kazvin_sahisI. Tahmasb": "47_i_tahmasb", "isfahan_sahisGıyâseddin Ustası": "48_giyaseddin_ustasi", "erdebil_sahisErdebil Dergâh Şeyhi": "49_erdebil_dergah_seyhi", "hemedan_sahisBayram Han": "50_bayram_han", "resht_sahisMirza Ipekçi": "51_mirza_ipekci", "napoli_sahisGiambattista della Porta": "52_giambattista_della_porta", "lyon_sahisLouise Labé": "53_louise_lab", "varsova_sahisJan Kochanowski": "54_jan_kochanowski", "lviv_sahisİvan Fedorov": "55_i_van_fedorov", "kazan_sahisKazan Molla": "56_kazan_molla", "nijni_sahisGrigori Stroganov": "57_grigori_stroganov", "yaroslavl_sahisYaroslavl Tüccarı": "58_yaroslavl_tuccari", "pskov_sahisBaşrahip Kornili": "59_basrahip_kornili", "ryazan_sahisRyazan Sınır Voyvodası": "60_ryazan_sinir_voyvodasi", "vologda_sahisAnthony Jenkinson": "61_anthony_jenkinson", "hacitarhan_sahisHacıtarhan Hanı": "62_hacitarhan_hani", "saraycik_sahisİsmail Bey": "63_i_smail_bey", "wilno_sahisMikołaj Radziwiłł": "64_miko_aj_radziwi", "kiev_sahisKonstantin Ostrogski": "65_konstantin_ostrogski", "minsk_sahisSimon Budny": "66_simon_budny", "danzig_sahisDanzig Patriği": "67_danzig_patrigi", "poznan_sahisPoznan Kuyumcusu": "68_poznan_kuyumcusu", "konigsberg_sahisPrusya Dükü Albrecht": "69_prusya_duku_albrecht", "riga_sahisGotthard Kettler": "70_gotthard_kettler"};window.__IMG=IMG;
window.__PORIMG=IMG;
const KUL=['osm','saf','kir','mos','ven','ita','alm','fra','leh'];
const kk=k=>KUL.indexOf(k)>=0?k:'osm';
function tip2(o){const t=o.tip,y=o.yas;
 if(t==='padisah')return 'hukumdar';if(t==='lord')return 'lord';
 if(t==='tuccar')return (y!=null&&y>=65)?'yasli_erkek':'tuccar';
 if(t==='hanci')return 'yasli_erkek';
 if(t==='kiz')return (y!=null&&y>=45)?'yasli_kadin':'genc_kadin';
 if(t==='dul')return (y!=null&&y>=45)?'yasli_kadin':'genc_kadin';
 if(t==='delikanli')return (y!=null&&y>=55)?'yasli_erkek':'genc_erkek';
 return null;}
function sar(k,ruh,sd,yuz){
 const h=(typeof tohum==='function'?tohum(sd||k):0)>>>0,v=(h>>>3)%4,flip=!!(v&1)&&!yuz,zoom=(v&2)&&!yuz;
 let ek='';
 if(ruh==='kizgin')ek='<rect width="120" height="140" fill="#b01010" opacity=".16"/><rect width="120" height="140" fill="url(#pi6k)" />';
 else if(ruh==='mutlu')ek='<rect width="120" height="140" fill="#ffd890" opacity=".1"/>';
 else if(ruh==='utangac')ek='<rect width="120" height="140" fill="#ff7a8a" opacity=".08"/>';
 const tr=(flip?'translate(120 0) scale(-1 1) ':'')+(zoom?'translate(-5.4 -2) scale(1.09)':'');
 const im=`<image href="por/${k}.jpg" x="0" y="0" width="120" height="140" preserveAspectRatio="xMidYMid slice"/>`;
 return `<svg viewBox="0 0 120 140" class="portre portreImg"><defs><radialGradient id="pi6k" cx=".5" cy=".45" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#400" stop-opacity=".55"/></radialGradient></defs><g class="nefes">${tr?`<g transform="${tr.trim()}">${im}</g>`:im}</g>${ek}</svg>`;}
const _p=portre;
portre=function(o){o=o||{};const sd=o.seed||'';let k=IMG[sd];
 if(!k&&sd.indexOf('Sokollu Mehmed')>=0)k=IMG['sokollu-mehmed'];
 if(k)return sar(k,o.ruh||'notr',sd,true);
 if(sd.indexOf('oyuncu-')===0){const kadin=o.tip==='kiz',fi=o.fi||((typeof S!=='undefined'&&S&&S.gorunum&&S.ad&&sd==='oyuncu-'+S.ad&&S.gorunum.fi)||(((typeof tohum==='function'?tohum(sd):0)>>>0)%3+1));
  return sar('oyuncu_'+kk(o.kul)+'_'+(kadin?'kadin':'erkek')+'_'+['1_acik_ten','2_esmer_ten','3_koyu_ten'][(fi-1)%3],o.ruh||'notr',sd,true);}
 if(o.tip==='haydut')return sar('haydut_haydut',o.ruh||'notr',sd);
 if(o.tip==='reis')return sar('haydut_reis',o.ruh||'notr',sd);
 const t=tip2(o);if(!t)return _p.apply(this,arguments);
 return sar(kk(o.kul)+'_'+t,o.ruh||'notr',sd);};
window.__cocukImg=function(o){const y=o.yas==null?8:o.yas;if(y<4)return sar('bebek_'+kk(o.kul)+'_'+(o.cins==='k'?'kiz':'erkek'),'notr',(o.seed||o.ad||'c')+'',true);
 return sar(kk(o.kul)+'_cocuk_'+(o.cins==='k'?'kiz':'erkek'),'notr',(o.seed||o.ad||'c')+'');};

/* karakter yaratma: yüz seçimi (3 hazır yüz) */
const _gr=gorRast;gorRast=function(){_gr.apply(this,arguments);S.gorunum.fi=1+Math.floor(Math.random()*3);};
const _gh=gorHTML;gorHTML=function(){gorunum();if(!S.gorunum.fi)S.gorunum.fi=1+Math.floor(Math.random()*3);
 const kadin=S.cins==='kadin',kul=S.civ?S.civ.k:'osm',ad=['Açık ten','Esmer ten','Koyu ten'];
 const thumb=i=>`<button class="yuzb ${S.gorunum.fi===i?'on':''}" data-a="gor" data-k="fi" data-v="${i}" style="padding:0;border:2px solid ${S.gorunum.fi===i?'#d4a84a':'#4a3a22'};border-radius:10px;background:#000;width:30%;overflow:hidden;position:relative"><svg viewBox="0 0 120 140" style="display:block;width:100%"><image href="por/oyuncu_${kk(kul)}_${kadin?'kadin':'erkek'}_${['1_acik_ten','2_esmer_ten','3_koyu_ten'][i-1]}.jpg" width="120" height="140" preserveAspectRatio="xMidYMid slice"/></svg><small style="position:absolute;left:0;right:0;bottom:0;background:#000a;color:#fff;font-size:10px;padding:2px 0">${ad[i-1]}</small></button>`;
 return `<div class="gorkutu"><div class="gorprt">${oyuncuPortre('notr','gk')}<button class="mini" data-a="gorRast">🎲 Rastgele</button></div><div class="gorsag"><h4>Yüzünü seç</h4><div style="display:flex;gap:6px;justify-content:space-between">${[1,2,3].map(thumb).join('')}</div><p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak.</p></div></div>`;};
})();

/* ADIM 110/111: eylem sonrası sayfa kaymasın — tıklanan düğme ekranda aynı yerde kalacak şekilde ayarlanır */
(function(){
if(typeof window==='undefined'||typeof window.scrollY!=='number'||window.__scr110)return;window.__scr110=1;
const sig=()=>{try{return [S.ekran,S.mod,S.panel,S.sehir,UI.sekme,!!S.savas,!!S.aktif,!!S.enc,!!S.duello,!!S.kusatma,!!S.dugun,!!S.mola,!!S.hikayeKart,S.acik].join('|');}catch(e){return '';}};
let anc=null;
const selOf=el=>{let s='';for(const k in el.dataset)s+='['+'data-'+k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+'="'+String(el.dataset[k]).replace(/"/g,'\\"')+'"]';return s;};
document.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-a]'):null;
 if(!t){anc=null;return;}try{anc={sel:selOf(t),top:t.getBoundingClientRect().top,y:window.scrollY,t:Date.now()};}catch(er){anc=null;}},true);
const _r=render;
render=function(){const y=window.scrollY,s0=sig(),a=anc&&Date.now()-anc.t<400?anc:null;
 const r=_r.apply(this,arguments);
 if(y>0&&sig()===s0){
  const fix=()=>{let ty=y;if(a){try{const el=document.querySelector(a.sel);if(el)ty=window.scrollY+(el.getBoundingClientRect().top-a.top);}catch(e){}}
   ty=Math.max(0,Math.round(ty));if(Math.abs(window.scrollY-ty)>1)window.scrollTo(0,ty);};
  fix();requestAnimationFrame(fix);setTimeout(fix,120);}
 return r;};
})();
