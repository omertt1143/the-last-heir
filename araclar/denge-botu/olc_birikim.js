/* Yalnız biriktiren: X akçe bankaya, 5 yıl hiçbir şey yapmadan beklenir; yıl sonu toplam (kese + mevduat). node olc_birikim.js <X> */
'use strict';
const {O,yeniOyun,gunGec,modalKapat,servet}=require('./ortak.js');
const X=+process.argv[2]||100000;const S=yeniOyun(1);const t=d=>O.tikla(d);
S.para=X+500;S.panel=null;t({b:'banka'});let k=X;for(const v of [5000,2000,500])while(k>=v){t({a:'krl',t:'y85',k:'mevYatir',n:String(v)});k-=v;}S.panel=null;
const top=()=>S.para+Object.values((S.banka&&S.banka.mev)||{}).reduce((a,h)=>a+((h&&+h.t)||0),0);
const r=[Math.round(top())];for(let y=1;y<=5;y++){for(let g=0;g<372;g++){gunGec(1);modalKapat();if(S.para<200)S.para=200;}r.push(Math.round(top()));}
O.yaz(JSON.stringify({X,r,yuzde:r.slice(1).map((v,i)=>+((v/r[i]-1)*100).toFixed(1))}));
