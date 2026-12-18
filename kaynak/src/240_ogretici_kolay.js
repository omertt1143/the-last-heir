/* ================= ADIM 240: ÖĞRETİCİ SÜRESİNCE KOLAY OYUN =================
   Kullanıcı isteği: zorunlu öğretici bitene kadar oyun yeni başlayana kolay olsun, bittikten sonra normal ayarlar.
   Yalnızca YENİ oyunlarda (S.rp229z) çalışır; süren kayıtlara dokunmaz.
   · Yorulma yok: enerji hep dolu.
   · Bütün dövüşler (turnuva, sokak, haydut reisi, düello) yumuşak: rakip az vurur, çabuk pes eder, ölüm yok.
   · Al-sat: alırken ucuz, satarken pahalı; zarar etmez.
   · Ordu savaşlarında askerin %50 güçlü.
   · Krizler, kan davası, meydan okuyanlar, kavga kartları öğretici boyunca çıkmaz. */
(function(){
if(typeof window==='undefined'||window.__ok240)return;window.__ok240=1;
const ogr=()=>{try{return !!(S&&S.ekran==='oyun'&&S.rp229z&&!S.rp229serbest);}catch(e){return false;}};
window.__ogr240=ogr;
/* enerji */
try{const _e=enerjiHarca;enerjiHarca=function(){if(ogr()){S.enerji=100;return true;}return _e.apply(this,arguments);};}catch(e){}
try{const _e=enerji;enerji=function(){if(ogr())S.enerji=100;return _e.apply(this,arguments);};}catch(e){}
/* dövüş */
try{const _d=duelloBaslat;duelloBaslat=function(o){const r=_d.apply(this,arguments);try{const d=S.duello;if(d&&ogr()&&!/^(ogretici|ogrreis)$/.test(d.tip||'')&&!d.kolay240){d.kolay240=1;
 if(typeof d.hasar==='number')d.hasar=Math.max(3,Math.round(d.hasar*.5));if(typeof d.ek==='number')d.ek=0;
 if(d.kalan!=null&&!d.kolay229){d.kalan=d.gerek=Math.max(2,Math.round(d.kalan*.6));}
 if(d.sure)d.sure=Math.max(d.sure,4.2);(d.kayit=d.kayit||[]).push('🔰 Öğretici: rakipler sana karşı yumuşak.');}}catch(e){}return r;};}catch(e){}
/* ölüm yok: yenilgide can 30'un altına düşmez */
try{const _db=duelloBitir;duelloBitir=function(z){const r=_db.apply(this,arguments);try{if(ogr()&&(S.can??100)<30)S.can=30;if(ogr()&&S.olum)S.olum=null;}catch(e){}return r;};}catch(e){}
/* al-sat: alırken %15 indirim, satarken en az %20 kâr */
try{const _a=al;al=function(g,n){if(!ogr())return _a.apply(this,arguments);const p0=S.para;let r=_a.apply(this,arguments);try{const har=p0-S.para;if(har>0){const ger=Math.round(har*.15);S.para+=ger;const m=S.maliyet&&S.maliyet[g];if(m)m.t=Math.max(0,m.t-ger);if(typeof r==='string')r+=` 🔰 Acemi indirimi −${ger}.`;}}catch(e){}return r;};}catch(e){}
try{const _s=sat;sat=function(g,n){if(!ogr())return _s.apply(this,arguments);const p0=S.para,m=S.maliyet&&S.maliyet[g],ort=m&&m.a>0?m.t/m.a:0,st0=(S.stok||{})[g]||0;let r=_s.apply(this,arguments);
 try{const adet=st0-((S.stok||{})[g]||0),gel=S.para-p0,min=Math.round(ort*adet*1.2);if(adet>0&&ort>0&&gel<min){S.para+=min-gel;if(typeof r==='string')r+=` 🔰 Acemi tüccar desteği: +${min-gel} akçe, zarar etmedin.`;}}catch(e){}return r;};}catch(e){}
/* ordu */
try{const _g=orduGucHam;orduGucHam=function(){const v=_g.apply(this,arguments);return ogr()&&S.savas?v*1.5:v;};}catch(e){}
/* kesintiler */
try{const k=window.__kriz226;if(k){const w=function(){if(ogr())return;return k.apply(this,arguments);};Object.assign(w,k);window.__kriz226=w;}}catch(e){}
try{const _g=gunIsle;gunIsle=function(){const x=_g.apply(this,arguments);try{if(ogr()){S.enerji=100;S.kr226=null;S.olay161=null;if(S.cog222)S.cog222.kapali={};}}catch(e){}return x;};}catch(e){}
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='#app .win:has(> .sec.huzur) > .sahne{display:none!important}';document.head.appendChild(st);}
try{const _r=render;render=function(){try{if(ogr()&&S.olay161)S.olay161=null;}catch(e){}return _r.apply(this,arguments);};}catch(e){}
})();
