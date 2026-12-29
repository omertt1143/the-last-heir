/* Savaş yolu ölçümü.
   haydut: ordu kurulur, haydut çetesiyle oyunun eski emirli savaşında (düğümde açılan savaş) çarpışılır; ganimet, esir, kayıp, itibar sayılır.
   sehir:  bir şehir fethedilir (oyunun fethet() işlevi), 180 gün vergi ve garnizon gideri izlenir; aynı tohumla fethetmeyen oyunla kıyaslanır.
   node olc_savas.js haydut <tohum> <ordu> <cete> [n=20]
   node olc_savas.js sehir <tohum> <şehir|-> [garnizon=200] */
'use strict';
const {O,yeniOyun,modalKapat}=require('./ortak.js');
const MOD=process.argv[2]||'haydut',TOH=+process.argv[3]||1;
const S=yeniOyun(TOH);S.para=200000;S.itibar=400;
const nakit=()=>{let n=S.para;Object.values((S.banka&&S.banka.mev)||{}).forEach(h=>n+=(h&&+h.t)||0);return Math.round(n);};
if(MOD==='haydut'){const ORD=+process.argv[4]||60,CETE=+process.argv[5]||15,N=+process.argv[6]||20;
 const r={MOD,TOH,ORD,CETE,n:0,zafer:0,ganimet:0,esir:0,kayip:0,itibar:0,para:0,ucretGun:0};
 for(let i=0;i<N;i++){S.ordu={};O.oy('orduSay()');O.oy(`askerEkle('azap',${Math.round(ORD*0.6)})`);O.oy(`askerEkle('okcu',${Math.round(ORD*0.25)})`);O.oy(`askerEkle('akinci',${ORD-Math.round(ORD*0.6)-Math.round(ORD*0.25)})`);
  S.asker.moral=70;S.stok.bugday=Math.max(S.stok.bugday||0,500);if(i===0)r.ucretGun=Math.round(O.oy('orduUcret()'));
  const n0=O.oy('orduSay()'),p0=S.para,i0=S.itibar;O.oy(`savasBaslat({ad:'Haydutlar',sayi:${CETE}})`);
  for(let k=0;k<80&&S.savas&&!S.savas.bitti;k++){O.cizer();const L=O.dugmeler().filter(b=>!b.dis&&/^(kendin|emir2)$/.test(b.d.a||''));const b=L.find(x=>x.d.k==='merkez')||L.find(x=>x.d.a==='kendin')||L.find(x=>x.d.k!=='cek');if(!b)break;O.bas(b);}
  if(!S.savas||!S.savas.bitti){S.savas=null;continue;}r.n++;if(S.savas.sonuc==='zafer')r.zafer++;r.ganimet+=S.savas.ganimet||0;r.esir+=(S.esirSecim&&S.esirSecim.esir)||0;
  r.kayip+=n0-O.oy('orduSay()');r.itibar+=S.itibar-i0;r.para+=S.para-p0;S.esirSecim=null;O.tikla({a:'savasKapat'});S.savas=null;modalKapat();}
 const ort=k=>+(r[k]/Math.max(1,r.n)).toFixed(1);r.ort={zafer:ort('zafer'),ganimet:ort('ganimet'),esir:ort('esir'),kayip:ort('kayip'),itibar:ort('itibar'),para:ort('para')};
 r.esirFiyat=O.oy('8+((CITY_EK[S.sehir]||{}).b||1)*2');r.hata=O.HATA;O.yaz(JSON.stringify(r));}
else if(MOD==='sehir'){const C=process.argv[4]&&process.argv[4]!=='-'?process.argv[4]:null,G=+process.argv[5]||200,GUN=180;
 const r={MOD,TOH,C,G,egri:[]};S.para=200000;
 if(C){O.oy(`askerEkle('azap',300)`);S.stok.bugday=3000;try{O.oy(`fethet('${C}')`);}catch(e){r.fethetHata=String(e.message).slice(0,80);}
  const M=S.mulk&&S.mulk[C];r.alindi=!!M;if(M){M.garnizon=G;M.huzur=Math.max(M.huzur||0,60);}S.ordu={};O.oy('orduSay()');}
 const n0=nakit();for(let g=0;g<GUN;g++){try{O.oy('gunIsle()');}catch(e){}modalKapat();if(C&&S.mulk&&S.mulk[C]){const M=S.mulk[C];M.garnizon=Math.max(M.garnizon,G);M.kusat=null;}if(g%30===29)r.egri.push(nakit()-n0);}
 r.fark=nakit()-n0;r.mulkSay=Object.keys(S.mulk||{}).length;try{r.gelirTahmin=C?Math.round(O.oy(`typeof mulkGelir==='function'?mulkGelir('${C}'):0`)):0;}catch(e){}r.hata=O.HATA;O.yaz(JSON.stringify(r));}
