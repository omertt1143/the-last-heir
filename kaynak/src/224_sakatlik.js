/* ================= ADIM 224: KALICI SAKATLIK VE SAVAŞ TRAVMASI =================
   · Savaşta yenilirken ya da göğüs göğüse çarpışmada yaralanınca, ciddi düellolarda (arena ve turnuva hariç)
     yenilince kalıcı bir yara alabilirsin. Kart gelir: "Bırak sarsınlar" (yara kalıcı) ya da "Riskli tedavi"
     (Hekimlik ve hekim yoldaş şansı artırır; tutmazsa yara kalır, travma artar).
     🦯 Göz: kişisel güç −%8, düşman niyetini okuma −%10 · 💪 Kol: kişisel güç −%15
     🦵 Bacak: yolculuk +%10 · 🩹 Yüz yarası: korkutucu görünüm (korku +, yalnız görüntü)
   · Hekimlik 300'ü geçince sakatlanma ihtimali yarıya iner; hekim yoldaş da azaltır.
   · Travma: savaşlar biriktirir (yenilgi daha çok). 50'yi geçince savaş başında moral −5, geceleri kâbus (enerji).
     Her gün biraz, evinin olduğu şehirde daha hızlı azalır.
   · Karakter ekranında yaraların rozet olarak görünür. */
(function(){
if(typeof window==='undefined'||window.__yr224)return;window.__yr224=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const T={goz:{ik:'🦯',ad:'Tek göz',not:'Kişisel güç −%8 · niyet okuma −%10'},kol:{ik:'💪',ad:'Sakat kol',not:'Kişisel güç −%15'},bacak:{ik:'🦵',ad:'Aksak bacak',not:'Yolculuk +%10 uzun'},yuz:{ik:'🩹',ad:'Yüz yarası',not:'Korkutucu görünüm'}};
const OLAY={goz:'Bir ok gözünün kenarına saplandı.',kol:'Bir balta kolunu kemiğe kadar yardı.',bacak:'Atın üstüne devrildi, bacağın ezildi.',yuz:'Bir kılıç yüzünü yanağından çenene kadar açtı.'};
const Y=()=>{const y=S.yara224=S.yara224||{l:[],tr:0};y.l=y.l||[];y.tr=y.tr||0;return y;};
const var_=k=>Y().l.some(x=>x.t===k);
const hekim=()=>((S.beceri&&S.beceri.hekimlik)||0);
const hekimY=()=>(S.yoldas||[]).some(y=>y.uzm==='hekimlik'||y.rol173==='hekim');
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
function risk(p){if(hekim()>300)p*=.5;if(hekimY())p*=.7;return p;}
function yaraAl(sebep){const bos=Object.keys(T).filter(k=>!var_(k));if(!bos.length)return;const t=bos[Math.floor(R()*bos.length)];
 if(node()){ekle(t);return;}if(window.__kriz226&&window.__kriz226('yara',{t}))return;S.yk224={t,sebep};}
function ekle(t){const y=Y();if(var_(t))return;y.l.push({t,gun:S.gun});if(t==='yuz')S.korku=(S.korku||0)+5;try{gunlukYaz(`${T[t].ik} Kalıcı yara: ${T[t].ad} (${T[t].not}).`);}catch(e){}}
function travma(n){const y=Y();y.tr=cl(y.tr+n,0,100);}
/* ---------- tetikleyiciler ---------- */
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas;const r=_sb.apply(this,arguments);try{if(sv&&!sv.svn219){const yen=s!=='zafer';const yar=!!sv.yarali;
 travma(yen?12:(sv.ilk||0)>150?5:2);let p=yen?(sv.kendin||yar?.08:.03):(yar?.03:0);if(p&&R()<risk(p))yaraAl('savas');}}catch(e){}return r;};}catch(e){}
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello;const r=_db.apply(this,arguments);try{const t=d&&d.tip;if(!z&&!/^(arena|turnuva|ogretici|ogrreis|egitim)$/.test(t||'')&&R()<risk(.04))yaraAl('duello');}catch(e){}return r;};}catch(e){}
/* ---------- etkiler ---------- */
try{const _k=kisiselGuc;kisiselGuc=function(){let v=_k.apply(this,arguments);try{if(S&&S.yara224){if(var_('goz'))v*=.92;if(var_('kol'))v*=.85;v=Math.round(v);}}catch(e){}return v;};}catch(e){}
try{const _n=savasNiyetDogruluk;savasNiyetDogruluk=function(){let v=_n.apply(this,arguments);try{if(S&&S.yara224&&var_('goz'))v=Math.max(.3,v-.1);}catch(e){}return v;};}catch(e){}
try{const _gn=gunNokta;gunNokta=function(){let g=_gn.apply(this,arguments);try{if(S&&S.yara224&&var_('bacak'))g*=1.1;}catch(e){}return g;};}catch(e){}
try{const _sbs=savasBaslat;savasBaslat=function(){const r=_sbs.apply(this,arguments);try{if(S.yara224&&S.yara224.tr>=50&&S.asker){S.asker.moral=cl(S.asker.moral-5,0,100);if(S.savas&&S.savas.kayit)S.savas.kayit.push('😰 Eski savaşların sesleri kulağında; elin titriyor.');}}catch(e){}return r;};}catch(e){}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{const y=S.yara224;if(y&&y.tr>0){const ev=S.ev2&&S.ev2.c===S.sehir&&!S.aktif;y.tr=cl(y.tr-(ev?3:0.7),0,100);
 if(y.tr>=50&&R()<.08){S.enerji=Math.max(0,(S.enerji??100)-15);try{gunlukYaz('😰 Gece kâbusla uyandın; savaş meydanı gözünün önünden gitmiyor.');}catch(e){}}}}catch(e){}return r;};}catch(e){}
function tedavi(t){try{kazan('hekimlik',8);}catch(e){}if(R()*100<Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100))return '⚕ Cerrahın elleri titremedi; yara temiz kapandı. Şanslısın.';ekle(t);travma(10);return `Tedavi tutmadı. ${T[t].ik} ${T[t].ad} artık senin bir parçan.`;}
window.__yr224f={T,ekle,yaraAl,travma,Y,tedavi,OLAY,sansY:()=>Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100)};
/* ---------- karakter ekranında rozetler ---------- */
try{const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{const y=S.yara224;if(y&&(y.l.length||y.tr>=25)){
 const r=y.l.map(x=>`<span class="yr2r" data-yr224="${x.t}">${T[x.t].ik} ${T[x.t].ad}</span>`).join('')+(y.tr>=25?`<span class="yr2r" data-yr224="tr">😰 Travma ${Math.round(y.tr)}</span>`:'');
 h=h.replace('</h3>','</h3><div class="yr2s">'+r+'</div>');}}catch(e){}return h;};}catch(e){}
if(typeof document==='undefined'||!document.body)return;
const css=document.createElement('style');css.textContent=`.yr2s{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.yr2r{font-size:12px;padding:2px 7px;border-radius:8px;background:rgba(160,42,32,.25);border:1px solid rgba(224,96,74,.5)}
#yr224{position:fixed;inset:0;z-index:9746;background:rgba(10,3,2,.84);display:flex;align-items:center;justify-content:center;padding:14px}
#yr224 .k{width:100%;max-width:420px;background:#2a1412;border:1px solid #c0503a;border-radius:14px;padding:14px;color:#f6e2d8;text-align:center}#yr224 h3{margin:0 0 6px;font-size:19px}#yr224 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#yr224 .b{display:flex;flex-direction:column;gap:7px}#yr224 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(224,120,96,.5);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:800;font-size:15px}#yr224 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}`;document.head.appendChild(css);
const sans=()=>Math.round(cl(.2+hekim()/1500+(hekimY()?.2:0),.1,.8)*100);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218);
function ov(h){let o=document.getElementById('yr224');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='yr224';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const K=S&&S.yk224;if(K&&S.ekran==='oyun'&&!mesgul()){const t=T[K.t];
 ov(`<div class="k"><h3>${t.ik} Ağır yara</h3><p>${OLAY[K.t]} Cerrah başını sallıyor: "Ya böyle sararız, iz kalır; ya da şansımızı deneriz."</p><div class="b">
 <button data-yr2="sar">🩹 Bırak, sarsınlar<small>${t.ad}: ${t.not}</small></button><button data-yr2="tedavi">⚕ Riskli tedavi<small>şans ≈%${sans()} · tutmazsa yara kalır, travma +10</small></button></div></div>`);}
 else if(!K)ov(null);}catch(e){}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-yr2],[data-yr224]');if(!b)return;
 if(b.dataset.yr224){const k=b.dataset.yr224;try{toast(k==='tr'?'😰 Travma: 50\'yi geçince savaş başında moral −5 ve kâbuslar. Evinde dinlenmek iyi gelir.':T[k].ad+': '+T[k].not);}catch(e){}return;}
 ev.preventDefault();ev.stopPropagation();const K=S.yk224;S.yk224=null;ov(null);if(!K)return;
 if(b.dataset.yr2==='tedavi'){try{kazan('hekimlik',8);}catch(e){}if(R()*100<sans()){S.son={metin:'⚕ Cerrahın elleri titremedi; yara temiz kapandı. Şanslısın.',chg:[]};}else{ekle(K.t);travma(10);S.son={metin:`Tedavi tutmadı. ${T[K.t].ik} ${T[K.t].ad} artık senin bir parçan.`,chg:[]};}}
 else ekle(K.t);try{kaydet();}catch(e){}render();},true);
})();
