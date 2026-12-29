/* Yeraltı ekonomisi: kaçak mal ve gizli atölye, oyunun kendi fiyat kurallarıyla (oyun_08 kfiyat/kbfiyat).
   Ölçülen: kaçakta ve yasal malda bir seferin en iyi kârı (aynı başlangıç parası ve yük sınırıyla), atölye partisinin kârı ve
   atölyenin kendini kaç partide ödediği. 3 haftalık fiyat dönemi ve birkaç başlangıç şehri gezilir.
   node olc_yeralti.js <tohum> [para=3000] */
'use strict';
const {O,yeniOyun}=require('./ortak.js');
const TOH=+process.argv[2]||1,PARA=+process.argv[3]||3000;
const S=yeniOyun(TOH);const Y8=O.oy('window.__y85'),C=O.oy('CITIES'),M=O.oy('MALLAR');
const KC=Y8.KACAK,RC=Y8.RECETE;const cap=Y8.kacakCap(),kap=O.oy('kapasite()');
const yakin=(c,n)=>{const A=C[c];return Object.keys(C).filter(x=>x!==c).sort((p,q)=>Math.hypot(C[p].x-A.x,C[p].y-A.y)-Math.hypot(C[q].x-A.x,C[q].y-A.y)).slice(0,n);};
const gunYol=(a,b)=>{const s=S.sehir;S.sehir=a;let g=4;try{g=O.oy(`yolBilgi('${b}')`).g||4;}catch(e){}S.sehir=s;return g;};
const sonuc={TOH,PARA,kacakCap:cap,kapasite:kap,ornek:[],ozet:{}};
const ekle=(k,v)=>{(sonuc.ozet[k]=sonuc.ozet[k]||[]).push(v);};
for(const bas of ['bursa','istanbul','edirne','izmir','halep']){if(!C[bas])continue;
 for(const hafta of [0,3,6]){S.gun=hafta*7;S.sehir=bas;
  const L=yakin(bas,6);
  /* kaçak: en iyi tek sefer */
  let k=null;for(const g in KC){if(KC[g].soygun||KC[g].calinti)continue;const a=Y8.kfiyat(bas,g);const n=Math.min(cap,Math.floor(PARA/a));for(const c of L){const s=Math.round(Y8.kfiyat(c,g)*0.9);const kar=(s-a)*n;if(!k||kar>k.kar)k={g,c,a,s,n,kar,gun:gunYol(bas,c)};}}
  /* yasal: en iyi tek sefer */
  let y=null;for(const g in M){if(M[g].ozel||M[g].kat==='hayvan')continue;let a;try{a=O.oy(`alis1('${bas}','${g}')`);}catch(e){continue;}if(!a)continue;const n=Math.min(kap,Math.floor(PARA/a));for(const c of L){let s=0;try{s=O.oy(`satis1('${c}','${g}')`);}catch(e){continue;}const kar=(s-a)*n;if(!y||kar>y.kar)y={g,c,a,s,n,kar,gun:gunYol(bas,c)};}}
  /* atölye: girdiyi bu şehirden al, ürünü yakındaki en iyi şehirde sat */
  const at=[];for(const r in RC){const R=RC[r];let gir=R.para;for(const g in R.gir)gir+=Y8.kfiyat(bas,g)*R.gir[g];let en=0,ec=bas;for(const c of [bas].concat(L)){const f=Y8.kbfiyat(c,r);if(f>en){en=f;ec=c;}}
   const yerel=Y8.kbfiyat(bas,r)*R.adet;at.push({r,gir,adet:R.adet,satYerel:yerel,satEn:en*R.adet,karYerel:yerel-gir,karEn:en*R.adet-gir,gun:R.gun});}
  at.sort((a,b)=>b.karYerel-a.karYerel);const iyi=at[0];const bedel=Y8.atBedel(bas);
  ekle('kacakKar',k.kar);ekle('kacakBirim',Math.round(k.kar/k.n));ekle('yasalBirim',Math.round(y.kar/y.n));ekle('kacakGun',k.gun);ekle('yasalKar',y.kar);ekle('yasalGun',y.gun);ekle('atolyeKarParti',iyi.karYerel);ekle('atolyeGunParti',iyi.gun);ekle('atolyeBedel',bedel);
  ekle('atolyeZararliTarif',at.filter(x=>x.karYerel<=0).length);ekle('atolyeTarif',at.length);
  if(hafta===0)sonuc.ornek.push({bas,kacak:k,yasal:y,atolye:at.slice(0,3).map(x=>({r:x.r,gir:x.gir,sat:x.satYerel,kar:x.karYerel,gun:x.gun})),atolyeEnKotu:at.slice(-2).map(x=>({r:x.r,kar:x.karYerel})),bedel});}}
const ort=a=>Math.round(a.reduce((p,q)=>p+q,0)/a.length);
sonuc.ort={};for(const k in sonuc.ozet)sonuc.ort[k]=ort(sonuc.ozet[k]);delete sonuc.ozet;
sonuc.hata=O.HATA;O.yaz(JSON.stringify(sonuc));
