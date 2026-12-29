/* Seferci: ordu kurar, her N günde bir haritadaki çete boyutunda (ceteBoy) bir çeteyle eski emirli savaşta çarpışır.
   Esirleri o şehrin handa satar (25+5b ile aynı hesap: oyunun fiyat1'i), kaybı yeniler, erzak alır. Ücret ve erzak gunIsle'de düşer.
   node olc_sefer.js <tohum> [ordu=60] [aralik=5] [gün=365] → tek satır JSON */
'use strict';
const {O,yeniOyun,gunGec,modalKapat}=require('./ortak.js');
const TOH=+process.argv[2]||1,ORD=+process.argv[3]||60,ARA=+process.argv[4]||5,GUN=+process.argv[5]||365;
const S=yeniOyun(TOH);S.para=40000;S.itibar=+(process.env.ITIBAR||400);
const nakit=()=>Math.round(S.para);
const kur=()=>{const n=O.oy('orduSay()');const eks=ORD-n;if(eks<=0)return 0;const a=Math.round(eks*0.6),o=Math.round(eks*0.25),k=eks-a-o;
 const bedel=a*10+o*12+k*30;S.para-=bedel;O.oy(`askerEkle('azap',${a})`);O.oy(`askerEkle('okcu',${o})`);O.oy(`askerEkle('akinci',${k})`);return bedel;};
const r={TOH,ORD,ARA,GUN,savas:0,zafer:0,ganimet:0,esirAkce:0,yenileme:0,erzak:0,ucretGun:0,atla:0};
kur();r.yenileme=0;const p0=nakit();
for(let g=0;g<GUN;g+=ARA){
 /* erzak: 20 adam-gün bir çuval; pazardan buğday */
 const ihtiyac=Math.ceil(ORD*(ARA+2)/O.oy('ADAM_GUN_CUVAL'))-(S.stok.bugday||0);if(ihtiyac>0){const f=O.oy(`alis1(S.sehir,'bugday')`)||5;S.para-=Math.round(f*ihtiyac);r.erzak+=Math.round(f*ihtiyac);S.stok.bugday=(S.stok.bugday||0)+ihtiyac;}
 gunGec(ARA);
 let cete=O.oy('ceteBoy()');if(cete>ORD*0.8){r.atla++;continue;}/* oyuncu yenemeyeceği çeteye saldırmaz */
 S.asker.moral=Math.max(S.asker.moral,60);const p1=S.para;O.oy(`savasBaslat({ad:'Haydutlar',sayi:${cete}})`);
 for(let k=0;k<80&&S.savas&&!S.savas.bitti;k++){O.cizer();const L=O.dugmeler().filter(b=>!b.dis&&/^(kendin|emir2)$/.test(b.d.a||''));const b=L.find(x=>x.d.k==='merkez')||L.find(x=>x.d.a==='kendin')||L.find(x=>x.d.k!=='cek');if(!b)break;O.bas(b);}
 if(S.savas&&S.savas.bitti){r.savas++;if(S.savas.sonuc==='zafer')r.zafer++;r.ganimet+=S.savas.ganimet||0;
  const e=(S.esirSecim&&S.esirSecim.esir)||0;const fy=e*(+(process.env.ESIRK||1))*O.oy('25+((CITY_EK[S.sehir]||{}).b||1)*5');S.para+=fy;r.esirAkce+=fy;}
 S.esirSecim=null;try{O.tikla({a:'savasKapat'});}catch(x){}S.savas=null;modalKapat();
 r.yenileme+=kur();
 if(g===0)r.ucretGun=Math.round(O.oy('orduUcret()'));
}
r.net=nakit()-p0;r.ay=Math.round(r.net/(GUN/30));r.itibarSon=S.itibar;r.hata=O.HATA;O.yaz(JSON.stringify(r));
