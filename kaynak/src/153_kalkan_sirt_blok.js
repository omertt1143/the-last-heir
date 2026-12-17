/* ================= ADIM 159s: İKİNCİ EL (KALKAN), SIRT (YAY), DÜELLODA BLOK KIRILMASI VE RAKİP BLOĞU ================= */
const KALKANLAR={
 tahtakal:{ad:'Tahta kalkan',slot:'sol',z:10,b:30,kes:2,del:3,ag:2,f:150},
 derikal:{ad:'Deri kaplı kalkan',slot:'sol',z:15,b:70,kes:3,del:5,ag:2,f:420},
 yuvkal:{ad:'Osmanlı yuvarlak kalkanı',slot:'sol',z:20,b:160,kes:4,del:7,ag:3,f:1100},
 umbokal:{ad:'Demir umbolu kalkan',slot:'sol',z:25,b:300,kes:6,del:9,ag:4,f:2400},
 siperkal:{ad:'Çelik siperli kalkan',slot:'sol',z:30,b:600,kes:8,del:12,ag:5,f:5200,buyuk:1},
 pavez:{ad:'Pavez (büyük kalkan)',slot:'sol',z:36,b:900,kes:9,del:18,ag:8,f:7000,buyuk:1}};
Object.keys(KALKANLAR).forEach(k=>{if(!ZIRHLAR[k])ZIRHLAR[k]=KALKANLAR[k];});
SLOTAD.sol='Kalkan (sol el)';SLOTAD.sirt='Sırt (yay)';
const IKI_EL=['cifte','balta'];const YAYLAR=['yay','arbalet'];
function yayMi(w){return !!(w&&YAYLAR.includes(w.t));}
function kalkan(){const k=S.donanim&&S.donanim.sol;return k&&ZIRHLAR[k]&&ZIRHLAR[k].slot==='sol'?ZIRHLAR[k]:null;}
function kalkanVar(){const w=S.donanim&&S.donanim.silah;return !!kalkan()&&!(w&&IKI_EL.includes(w.t));}
/* bloğun tutma şansı: kalkan + güç (dövüş becerisi) − rakibin zorluğu */
/* 162: blok kırılması dengelendi — kusursuz oynayan normal rakibi ~%85, güçlü finalisti ~%60 yener. Üst üste iki kez kırılmaz, bir düelloda en çok 4 kez kırılır */
function blokTutar(d){if(d&&(d.sonKir||(d.blokKir||0)>=4))return 1;const K=kalkanVar()?kalkan():null,dv=(S.beceri&&S.beceri.dovus)||0;let p=(K?0.78+K.z/250:0.68)+Math.min(0.08,dv/1000*0.08)-((d&&d.ek)||0)*0.015-((d&&d.hasar||10)>18?0.03:0);return clamp(p,0.6,0.97);}
/* rakibin senin vuruşunu bloklama şansı: ezici silah (gürz, balta) kalkanı daha kolay deler */
function rakipBlok(d){let p=0.16+((d&&d.ek)||0)*0.03+(d&&d.tip==='arena'?0.04:0);const w=S.donanim&&S.donanim.silah;if(w){try{p-=silahStat(w)[2]/600;}catch(e){}}p-=((S.beceri&&S.beceri.dovus)||0)/5000;return clamp(p,0.04,0.4);}
function silahYerles(w){if(yayMi(w)){if(S.donanim.sirt)S.kiliclar.push(S.donanim.sirt);S.donanim.sirt=w;return 'sirt';}if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;if(IKI_EL.includes(w.t)&&kalkan())toast('🛡 Bu silah iki elle tutulur; kalkan düelloda işe yaramaz.');return 'silah';}
/* yay sırtta da sayılır */
yayVar=function(){const w=S.donanim&&S.donanim.silah;return !!(yayMi(w)||yayMi(S.donanim&&S.donanim.sirt)||S.kiliclar.some(yayMi));};
yayGuc=function(){const L=[S.donanim&&S.donanim.silah,S.donanim&&S.donanim.sirt,...S.kiliclar].filter(yayMi);return L.length?Math.max(...L.map(x=>x.q||30)):0;};
/* güç: kalkan da katkı verir */
{const _kg=kisiselGuc;kisiselGuc=function(){return _kg.apply(this,arguments)+(kalkanVar()?Math.round(kalkan().z*1.5):0);};}
/* ikon */
{const _zi=zirhIkon;zirhIkon=function(Z){if(Z&&Z.slot==='sol'){const m=Z.z>=30?'#c8ced6':Z.z>=20?'#9a7a4a':'#8a6a44',k=Z.z>=25?'#e8c25a':'#5a3e1e';return `<svg viewBox="0 0 32 32" width="30" height="30"><circle cx="16" cy="16" r="13" fill="${m}" stroke="${k}" stroke-width="2.4"/><circle cx="16" cy="16" r="4" fill="${k}"/><circle cx="16" cy="16" r="8.5" fill="none" stroke="${k}" stroke-width="1.2" opacity=".7"/></svg>`;}return _zi.apply(this,arguments);};}
/* envanter: yuvalar, giyme, çıkarma */
{const _gb=giyiliBilgi;giyiliBilgi=function(s){if(s==='sirt'){const v=S.donanim.sirt;if(!v)return null;return {ad:silahAd(v),ik:`<span class="eemo">${silahIkon(v.t)}</span>`,kd:v.q>=80?'k4':v.q>=65?'k3':v.q>=50?'k2':v.q>=35?'k1':'k0'};}return _gb.apply(this,arguments);};}
{const _ey=esyalar;esyalar=function(){const L=_ey.apply(this,arguments);L.forEach(e=>{if(e.tur==='silah'&&e.id[0]==='w'){const w=S.kiliclar[+e.id.slice(1)];if(yayMi(w))e.slot='sirt';}});return L;};}
{const _ed=esyaDetay;esyaDetay=function(id){if(id==='s_sirt'){const v=S.donanim.sirt;if(!v)return `<div class="edetay"><b>${SLOTAD.sirt}</b><p class="note">Sırtın boş. Bir yay kuşanırsan buraya geçer; kılıcın elinde kalır, savaşta okçu olarak da dövüşebilirsin.</p></div>`;const st=silahStat(v);return `<div class="edetay"><b>${silahIkon(v.t)} ${silahAd(v)}</b><small>Sırtında · yay gücü ${v.q||30}</small>${['Kesme','Delme','Ezme','Hız','Erişim'].map((a,i)=>statSatir(a,st[i],100)).join('')}<div class="ebt"><button class="mini" data-a="envCikar" data-s="sirt" ${S.aktif?'disabled':''}>Çıkar</button></div></div>`;}
 let h=_ed.apply(this,arguments);if(id==='s_sol'&&kalkan()){const K=kalkan();h=h.replace(/<small>[^<]*<\/small>[\s\S]*?<div class="ebt">/,`<small>Sol elinde · blok tutma şansı %${Math.round(blokTutar({})*100)}</small>${statSatir('Blok gücü',K.z,40)}${statSatir('Oka karşı',K.del,20)}${statSatir('Ağırlık',K.ag,10,'#b3261e')}<p class="note">${IKI_EL.includes((S.donanim.silah||{}).t)?'⚠ Elindeki silah iki elle tutuluyor; kalkan şu an düelloda işe yaramıyor.':'Düelloda doğru tarafı bloklasan bile güçsüzken blok kırılabilir; kalkan ve dövüş becerisi bloğu sağlamlaştırır.'}</p><div class="ebt">`);}
 if(/^w\d+$/.test(id)){const w=S.kiliclar[+id.slice(1)];if(yayMi(w))h=h.replace('⚔ Kuşan','🏹 Sırtına as');}
 return h;};}
{const _eg=envGiy;envGiy=function(id){if(id&&id[0]==='w'){const i=+id.slice(1),w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);const yer=silahYerles(w);UI.envSec='s_'+yer;return yer==='sirt'?`${silahAd(w)} sırtına astın; kılıcın elinde kaldı.`:`${silahAd(w)} kuşandın.`;}return _eg.apply(this,arguments);};}
{const _ec=envCikar;envCikar=function(s){if(s==='sirt'){const v=S.donanim.sirt;if(!v)return null;S.kiliclar.push(v);S.donanim.sirt=null;return `${silahAd(v)} çantana koydun.`;}return _ec.apply(this,arguments);};}
{const _kt=krlTik;krlTik=function(a,b){
 if(a==='kusan'){yap(()=>{const i=+b.dataset.i,w=S.kiliclar[i];if(!w)return null;S.kiliclar.splice(i,1);const yer=silahYerles(w);return yer==='sirt'?`${silahAd(w)} sırtına astın.`:`${silahAd(w)} kuşandın.`;});return true;}
 if(a==='silahKusanYeni'&&S.yeniSilah){const w=S.yeniSilah;S.yeniSilah=null;const yer=silahYerles(w);S.son={metin:silahAd(w)+(yer==='sirt'?' sırtına astın.':' kuşandın.'),chg:[]};kaydet();render();return true;}
 return _kt.apply(this,arguments);};}
try{const st=document.createElement('style');st.textContent='.ysilah{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}.ysilah>.yuva{flex:0 0 auto;min-width:70px}.ysilah>p{flex:1 1 100%}.dblok{display:block;text-align:center;font-size:11.5px;opacity:.85;margin:2px 0}';document.head.appendChild(st);}catch(e){}
{const _dh=duelloHTML;duelloHTML=function(){let h=_dh.apply(this,arguments);try{const d=S.duello;if(d&&!d.bitti&&!['ogretici','ogrreis'].includes(d.tip)){const kv=kalkanVar(),K=kalkan();h=h.replace('<div class="dbtn"',`<span class="dblok">${kv?'🛡 '+esc(K.ad):'✋ Kalkansız'} · bloğun tutar %${Math.round(blokTutar(d)*100)} · rakip bloklar %${Math.round(rakipBlok(d)*100)}</span><div class="dbtn"`);}}catch(e){}return h;};}
