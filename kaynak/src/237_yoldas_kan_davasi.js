/* ================= ADIM 237: YOLDAŞ KİMYASI VE KAN DAVASI =================
   YOLDAŞLAR ARASI KİMYA
   · Her yoldaşın bir mizacı var (adından gelir): Onurlu, Hilekâr, Şakacı, Kibirli, Dindar, Gaddar, Merhametli, Cömert.
     Zıt mizaçlar (Onurlu–Hilekâr, Şakacı–Kibirli, Gaddar–Merhametli, Dindar–Hilekâr) her hafta birbirini sinir eder;
     birlikte kazanılan savaşlar herkesi yakınlaştırır.
   · İkili −60'a düşünce kavga kartı: birinin tarafını tut ya da barıştırmaya çalış (Hitabet).
     −90'da biri kafayı vurup ayrılır ve sana kin besleyebilir. +60 olanlar can dostu: ordunun gücü +%5.
   · Ordu sekmesinde dostluklar ve gerginlikler tek satırda yazar.
   KAN DAVASI (NEMESİS)
   · Esir idam edince, çete reisini yenince ya da küskün bir yoldaş ayrılınca birinin akrabası intikam yemini edebilir.
   · Kan davalıları her ay güçlenir; yolculukta seni bulabilir: savaş kendiliğinden başlar.
     Yenersen davası biter (ama bazen başka bir akraba yemin eder); yenilirsen daha da güçlenir.
   · 📋 Görevler'de "🩸 Kan davaları" olarak görünür. */
(function(){
if(typeof window==='undefined'||window.__yk237)return;window.__yk237=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const MZ=['Onurlu','Hilekâr','Şakacı','Kibirli','Dindar','Gaddar','Merhametli','Cömert'];
const ZIT=[['Onurlu','Hilekâr'],['Şakacı','Kibirli'],['Gaddar','Merhametli'],['Dindar','Hilekâr']];
const mz=y=>{if(y.mz237)return y.mz237;let h=7;for(const c of String(y.ad||''))h=(h*31+c.charCodeAt(0))>>>0;y.mz237=MZ[h%MZ.length];return y.mz237;};
const K=()=>{const k=S.kim237=S.kim237||{};return k;};
const anah=(a,b)=>[a.ad,b.ad].sort().join('|');
const zit=(a,b)=>ZIT.some(([x,y])=>(mz(a)===x&&mz(b)===y)||(mz(a)===y&&mz(b)===x));
function ciftler(){const L=(S.yoldas||[]).filter(y=>y&&y.ad&&!y.cocuk);const o=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)o.push([L[i],L[j]]);return o;}
let KART=null;
function haftalik(){const k=K();for(const [a,b] of ciftler()){const s=anah(a,b);let v=k[s]||0;v+=zit(a,b)?-8:2;v+=Math.round((R()-.5)*6);if(mz(a)===mz(b))v+=2;k[s]=cl(v,-100,100);
 if(k[s]<=-90){ayril(a,b);continue;}
 if(k[s]<=-60&&!KART){if(node())barisir(a,b);else KART={a:a.ad,b:b.ad};}}}
function bul(ad){return (S.yoldas||[]).find(y=>y.ad===ad);}
function ayril(a,b){const k=K();const giden=(a.lvl||1)<=(b.lvl||1)?a:b;const kalan=giden===a?b:a;S.yoldas=(S.yoldas||[]).filter(y=>y!==giden);delete k[anah(a,b)];
 try{akisEkle(`💢 ${giden.ad}, ${kalan.ad} ile kavgadan sonra eşyalarını toplayıp ordudan ayrıldı.`,'oyuncu');}catch(e){}
 if(R()<.4)nemEkle(giden.ad,'seni ve ordunu terk etti; şimdi sana kin besliyor',Math.round(20+(giden.lvl||3)*6));}
function barisir(a,b){K()[anah(a,b)]=-20;}
/* birlikte zafer */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const r=_sb.apply(this,arguments);try{if(s==='zafer'){const k=K();for(const [a,b] of ciftler()){const x=anah(a,b);k[x]=cl((k[x]||0)+4,-100,100);}}
 /* kan davası savaşı sonucu */
 if(sv&&sv.nem238){const N=(S.nem238||[]).find(n=>n.id===sv.nem238);if(N){if(s==='zafer'){N.durum='bitti';try{akisEkle(`🩸 ${N.ad} ile kan davan kapandı: yere serildi.`,'oyuncu');}catch(e){}if(R()<.3)nemEkle(N.ad.split(' ')[0]+' oğlu','babasını öldürdün',Math.round(N.guc*.8));}
  else{N.guc=Math.round(N.guc*1.25);try{window.__yr224f&&window.__yr224f.travma(8);}catch(e){}}}}
 /* çete reisi akrabası */
 if(sv&&s==='zafer'&&(sv.cete233||/çetesi/.test((sv.dusman&&sv.dusman.ad)||''))&&R()<.12){const ad=((sv.dusman&&sv.dusman.ad)||'Haydut').replace(/ çetesi.*/,'');nemEkle(ad+"'in kardeşi",'çetesini dağıttın',Math.round(25+R()*30));}
}catch(e){}return r;};}catch(e){}
/* güç */
try{const _g=orduGucHam;orduGucHam=function(){let v=_g.apply(this,arguments);try{if(S&&S.kim237&&S.savas){const k=S.kim237;if(ciftler().some(([a,b])=>(k[anah(a,b)]||0)>=60))v*=1.05;}}catch(e){}return v;};}catch(e){}
/* ---------- kan davası ---------- */
function nemEkle(ad,sebep,guc){const L=S.nem238=S.nem238||[];if(L.filter(n=>n.durum!=='bitti').length>=5)return;const n={id:'n'+S.gun+Math.floor(R()*999),ad,sebep,guc:Math.max(15,guc||30),gun:S.gun,durum:'aktif'};L.push(n);
 try{akisEkle(`🩸 ${ad} intikam yemini etti: "${sebep}." Bir gün karşına çıkacak.`,'oyuncu');}catch(e){}}
function aylik(){for(const n of (S.nem238||[]))if(n.durum==='aktif')n.guc=Math.round(n.guc*1.08+3);}
function pusu(){for(const n of (S.nem238||[])){if(n.durum!=='aktif')continue;
 const a=S.aktif;if(a&&a.tur==='yol'&&!S.savas&&!S.kov218&&S.gun-n.gun>20&&R()<.07){n.gun=S.gun;try{savasBaslat({ad:`${n.ad} (kan davası)`,sayi:n.guc});if(S.savas){S.savas.nem238=n.id;(S.savas.kayit=S.savas.kayit||[]).push(`🩸 ${n.ad} yolunu kesti: "${n.sebep}! Bugün hesabı kapatacağız!"`);}}catch(e){}break;}}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(window.__ogr240&&window.__ogr240())return r;if(S.gun%7===1)haftalik();if(S.gun%10===4)aylik();pusu();}catch(e){}return r;};}catch(e){}
window.__nem238g=function(){const L=[];try{(S.nem238||[]).filter(n=>n.durum==='aktif').forEach(n=>L.push({ik:'🩸',b:'Kan davası · güç '+n.guc,m:n.ad,ip:n.sebep}));}catch(e){}return L;};
window.__yk237f={mz,haftalik,aylik,pusu,nemEkle,K,anah};
if(typeof document==='undefined'||!document.body)return;
/* esir idamı */
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-a="esir"][data-k="idam"]');if(!b||!S)return;const E=S.esirSecim||{};const ad=E.kaynak||(S.savas&&S.savas.dusman&&S.savas.dusman.ad)||'Esir';if(R()<.3)setTimeout(()=>nemEkle(String(ad).replace(/ çetesi.*| ordusu.*/,'')+"'in kardeşi",'kardeşini idam ettin',Math.round(20+R()*30)),0);}catch(e){}},true);
const css=document.createElement('style');css.textContent=`#ki237{position:fixed;inset:0;z-index:9742;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#ki237 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#ki237 h3{margin:0 0 6px;font-size:19px}#ki237 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#ki237 .b{display:flex;flex-direction:column;gap:7px}#ki237 .b button{min-height:46px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#ki237 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}
.yk237{font-size:12px;opacity:.85;margin:4px 0}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.kr226||S.yk224||document.querySelector('#bl208,#sy220,#nr225,#vs227,#yl199 .yl-k'));
function ov(h){let o=document.getElementById('ki237');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='ki237';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 if(KART&&!mesgul()){const a=bul(KART.a),b=bul(KART.b);if(!a||!b){KART=null;ov(null);}else ov(`<div class="k"><h3>💢 Ordugâhta kavga</h3><p>${a.ad} (${mz(a)}) ile ${b.ad} (${mz(b)}) yine birbirine girdi. Askerler etraflarında toplandı; senden bir söz bekliyorlar.</p><div class="b">
 <button data-ki="a">🤝 ${ekTR(a.ad,'in')} tarafını tut<small>${b.ad} kırılır</small></button><button data-ki="b">🤝 ${ekTR(b.ad,'in')} tarafını tut<small>${a.ad} kırılır</small></button><button data-ki="baris">🕊 İkisini barıştır<small>Hitabet şansı · tutmazsa daha da kötüleşir</small></button></div></div>`);}
 else if(!KART)ov(null);
 if(UI.sekme==='ordu'&&!document.querySelector('#app .yk237')&&(S.yoldas||[]).length>1){const k=K();const L=ciftler().map(([a,b])=>[a,b,k[anah(a,b)]||0]).filter(z=>Math.abs(z[2])>=30).sort((p,q)=>Math.abs(q[2])-Math.abs(p[2])).slice(0,3);
  const w=document.querySelector('#app .win');if(w&&L.length)w.insertAdjacentHTML('beforeend',`<p class="yk237">${L.map(([a,b,v])=>`${v>0?'❤':'⚡'} ${a.ad}–${b.ad}`).join(' · ')}</p>`);}
}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-ki]');if(!b)return;ev.preventDefault();ev.stopPropagation();const Kk=KART;KART=null;ov(null);if(!Kk)return;
 const a=bul(Kk.a),c=bul(Kk.b);if(!a||!c){render();return;}const k=K(),s=anah(a,c);let m;
 if(b.dataset.ki==='baris'){const p=cl(.3+((S.beceri.hitabet||0)/1500),.2,.8);try{kazan('hitabet',6);}catch(e){}if(R()<p){k[s]=0;m=`Ateşin başında ikisini konuşturdun; sonunda el sıkıştılar.`;}else{k[s]=-80;m=`Barıştırmaya çalıştın ama daha çok alevlendi. Biri yakında gidebilir.`;}}
 else{const kazanan=b.dataset.ki==='a'?a:c,kirgin=kazanan===a?c:a;k[s]=-45;kirgin.kirgin237=S.gun;m=`${kazanan.ad} haklı dedin. ${kirgin.ad} sessizce çadırına çekildi; kırgın.`;}
 S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();
