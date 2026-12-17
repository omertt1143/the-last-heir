/* ================= ADIM 209: İLK 10 DAKİKA =================
   Yeni başlayan oyuncu için tek bir "İlk hedef" kartı: adım adım küçük hedefler; bitince normal görev şeridine döner.
   İlk 10 günde rastgele kartlar (barış/yoldaş/fidye, rastgele olay) yeni oyuncuyu boğmasın diye susar. */
(function(){
if(typeof window==='undefined'||window.__ih209)return;window.__ih209=1;
const gfn=a=>{try{return (0,eval)('typeof '+a+'==="function"?'+a+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__b9Tmp=fab(f);try{(0,eval)(ad+'=window.__b9Tmp');}catch(e){}}
const stok=()=>{try{return Object.values(S.stok||{}).reduce((a,b)=>a+(+b||0),0);}catch(e){return 0;}};
const asker=()=>{try{return Math.floor(S.asker.sayi||0);}catch(e){return 0;}};
const ADIM=[
 {i:'🛒',m:'Pazardan ucuz bir mal al',ip:'Şehirde “Pazar”a gir; yeşil fiyatlı malları seç.',ok:()=>stok()>0},
 {i:'🐎',m:'Malı başka bir şehre götür',ip:'Haritadan yakın bir şehre yola çık.',ok:I=>S.sehir&&S.sehir!==I.c0},
 {i:'💰',m:'Malı kârla sat',ip:'Pazarda “Sat”. Kırmızı fiyat kâr demek.',ok:I=>S.para>I.p0+60},
 {i:'⚔',m:'10 asker topla',ip:'Köylerden ya da meyhaneden adam topla.',ok:()=>asker()>=10},
 {i:'🏆',m:'Bir haydut çetesini yen',ip:'Haritadaki ☠ çetelere saldır.',ok:I=>(S.itibar||0)>=I.n0+20},
];
function I(){if(!S.ih209){S.ih209={a:0,c0:S.sehir,p0:S.para||0,n0:S.itibar||0};
 /* eski kayıt: oyun zaten ilerlemişse hiç başlatma */
 if((S.gun||0)>20||(S.itibar||0)>200)S.ih209.a=ADIM.length;}return S.ih209;}
function ilerle(){const X=I();while(X.a<ADIM.length&&ADIM[X.a].ok(X)){X.a++;if(X.a===2)X.p0=Math.min(X.p0,S.para);X.n0=Math.min(X.n0,S.itibar||0);
 try{toast(X.a<ADIM.length?'🎯 Aferin! Sıradaki hedef: '+ADIM[X.a].m:'🎯 İlk hedefler bitti. Dünya artık senin.');}catch(e){}}
 return X.a<ADIM.length?ADIM[X.a]:null;}
window.__ih209f={ilerle,ADIM,aktif:()=>S&&S.ih209&&S.ih209.a<ADIM.length};
window.__ih209g=function(){try{const A=ilerle();if(!A)return null;const X=I();return {ik:'🎯',b:`İlk hedef · ${X.a+1}/${ADIM.length}`,m:A.i+' '+A.m,ip:A.ip};}catch(e){return null;}};
bagla('hedefSeritHTML',f=>function(){try{const A=ilerle();if(A){const X=I();
 return `<div class="hedefserit ih209"><b>🎯 İlk hedef ${X.a+1}/${ADIM.length}</b> ${A.i} ${A.m}<small>${A.ip}</small></div>`;}}catch(e){}return f.apply(this,arguments);});
/* ilk günlerde rastgele kartları ertele */
bagla('gunIsle',f=>function(){const yeni=S.ih209&&S.ih209.a<ADIM.length&&(S.gun||0)<10;const k=yeni?S.kart208:null;const r=f.apply(this,arguments);
 try{if(yeni){if(S.kart208&&S.kart208.length&&(!k||S.kart208.length>k.length))S.kart208=k||[];}}catch(e){}return r;});
})();
