/* ================= ADIM 192: ŞEHRİN HALİ — refah · sadakat · güvenlik (Bannerlord gibi) =================
   💰 Refah: pazar ve atölye kârını, şehrin vergisini belirler. Kıtlık, yağma, kuşatma, el değiştirme düşürür.
   🤝 Sadakat: halkın efendisine bağlılığı. Düşükse garnizon zayıflar, isyan çıkar. Senin şehrinde "huzur" ile aynıdır.
   🛡 Güvenlik: muhafız ve devriye. Yüksekse arka sokak işleri zorlaşır; suç arttıkça düşer.
   Her şehirde bir şerit; dokununca açıklama ve (senin şehrinde) şenlik, devriye, çarşı yatırımı. */
(function(){
if(typeof window==='undefined'||window.__sh192)return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const bOf=c=>{try{return CITY_EK[c].b||1;}catch(e){return 1;}};
const benim=c=>{try{return sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const taban=c=>({refah:38+bOf(c)*12,sadakat:58,guvenlik:55+bOf(c)*5});
function D(){return S.sh192=S.sh192||{s:{},sahip:{},heat:0,son:{}};}
function H(c){const d=D();let h=d.s[c];if(!h){const t=taban(c),r=((c.charCodeAt(0)*7+c.length*13)%17)-8;h=d.s[c]={refah:cl(t.refah+r,10,95),sadakat:cl(t.sadakat-r/2,10,95),guvenlik:t.guvenlik};}
 if(benim(c))h.sadakat=S.mulk[c].huzur;return h;}
function etki(c,k,n){if(!c||!CITIES[c])return;const h=H(c);if(k==='sadakat'&&benim(c)){S.mulk[c].huzur=cl(S.mulk[c].huzur+n,0,100);h.sadakat=S.mulk[c].huzur;return;}h[k]=cl(Math.round(h[k]+n),0,100);}
const refahCarp=c=>0.7+H(c).refah/170;
const guv=c=>H(c).guvenlik;

/* ---- etkiler ---- */
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__shTmp=fab(f);try{(0,eval)(ad+'=window.__shTmp');}catch(e){}}
bagla('mulkGelir',f=>function(c){return Math.round(f.apply(this,arguments)*refahCarp(c));});
bagla('sehirGarnizon',f=>function(c){const g=f.apply(this,arguments);try{if(!benim(c))return Math.round(g*(0.72+H(c).sadakat/180));}catch(e){}return g;});
bagla('fethet',f=>function(c){const r=f.apply(this,arguments);try{etki(c,'refah',-15);etki(c,'guvenlik',-25);}catch(e){}return r;});
function haftalik(){const d=D();Object.keys(CITIES).forEach(c=>{const h=H(c),t=taban(c);
  h.refah=cl(h.refah+Math.sign(t.refah-h.refah)*Math.min(2,Math.abs(t.refah-h.refah)),0,100);
  if(!benim(c))h.sadakat=cl(h.sadakat+Math.sign(t.sadakat-h.sadakat)*Math.min(2,Math.abs(t.sadakat-h.sadakat)),0,100);
  h.guvenlik=cl(h.guvenlik+Math.sign(t.guvenlik-h.guvenlik)*Math.min(h.guvenlik<35?5:2,Math.abs(t.guvenlik-h.guvenlik)),0,100);
  /* sadakat refahı izler: yoksul şehir efendisine küser */
  if(h.refah<30&&!benim(c))h.sadakat=cl(h.sadakat-2,0,100);
  if(benim(c)&&h.refah<30)S.mulk[c].huzur=cl(S.mulk[c].huzur-1,0,100);
  /* isyan: yabancı şehirde sadakat dipteyse */
  if(!benim(c)&&h.sadakat<20&&Math.random()<0.15){h.sadakat=45;h.refah=cl(h.refah-10,0,100);h.guvenlik=cl(h.guvenlik-15,0,100);
   try{S.garAI=S.garAI||{};S.garAI[c]=Math.round((S.garAI[c]||0)-sehirGarnizon(c)*0.25);}catch(e){}
   try{akisEkle(`🔥 ${CITIES[c].ad} halkı ${ekTR(lordAd(c),'ye')} karşı ayaklandı! Garnizon kırıldı; şehir şimdi zayıf.`,'dunya');}catch(e){}}});}
function gunluk(){const d=D();
 /* el değişen şehirler */
 Object.keys(CITIES).forEach(c=>{let s='';try{s=sahipOf(c);}catch(e){}if(d.sahip[c]&&d.sahip[c]!==s){etki(c,'refah',-12);const h=H(c);if(!benim(c))h.sadakat=30;h.guvenlik=cl(h.guvenlik-20,0,100);}d.sahip[c]=s;});
 /* oyuncunun bulunduğu şehirde artan aranma = suç = güvenlik düşer */
 try{const y=(S.yeralti&&S.yeralti.heat)||0;if(y>d.heat&&S.sehir)etki(S.sehir,'guvenlik',-(y-d.heat)*0.6);d.heat=y;}catch(e){}
 /* kuşatma altındaki şehir */
 try{if(S.kusatma&&S.kusatma.sehir)etki(S.kusatma.sehir,'refah',-1);}catch(e){}
 if(S.gun%7===0)haftalik();}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun')gunluk();}catch(e){}return r;});
/* dünya haberlerinde kuşatma ve yağma geçen şehir etkilenir */
bagla('akisEkle',f=>function(m){try{if(typeof m==='string'&&/kuşat|yağma|yaktı|talan/i.test(m)){Object.keys(CITIES).forEach(c=>{if(m.indexOf(CITIES[c].ad)>=0)etki(c,'refah',/yağma|talan|yaktı/i.test(m)?-6:-3);});}}catch(e){}return f.apply(this,arguments);});

/* ---- şerit ve kart ---- */
const renk=v=>v>=65?'#7ccf8a':v>=35?'#e8c070':'#e8806a';
const kelime=(k,v)=>({refah:v>=65?'Zengin':v>=35?'Orta halli':'Yoksul',sadakat:v>=65?'Bağlı':v>=35?'Kararsız':'Huzursuz',guvenlik:v>=65?'Sıkı':v>=35?'Normal':'Kanunsuz'})[k];
function serit(c){const h=H(c);return `<button class="sh-serit" data-sh="ac">${[['refah','💰'],['sadakat','🤝'],['guvenlik','🛡']].map(([k,i])=>`<span><i>${i}</i><b style="color:${renk(h[k])}">${kelime(k,h[k])}</b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em></span>`).join('')}</button>`;}
const EYL={senlik:{ad:'Şenlik düzenle',ik:'🎉',k:'sadakat',n:10,ek:['refah',-2],f:b=>200*b,not:'Halka yemek, helva, cirit: gönüller kazanılır.'},
 devriye:{ad:'Devriye artır',ik:'🛡',k:'guvenlik',n:15,f:b=>150*b,not:'Gece bekçileri, mahalle subaşıları.'},
 yatirim:{ad:'Çarşıya yatırım',ik:'🏗',k:'refah',n:8,f:b=>400*b,not:'Bedesten onarımı, yeni dükkânlar, yol.'},
 sadaka:{ad:'Fakirlere sadaka',ik:'🤲',k:'refah',n:2,f:b=>50*b,not:'Aşevine bağış; halk ve bey seni anar.'}};
function kartHTML(c){const h=H(c),b=bOf(c),ben=benim(c),d=D();d.son[c]=d.son[c]||{};
 const sat=(k,i,ad,acik)=>`<div class="sh-sat"><i>${i}</i><div><b>${ad} <span style="color:${renk(h[k])}">${h[k]} · ${kelime(k,h[k])}</span></b><em><u style="width:${h[k]}%;background:${renk(h[k])}"></u></em><small>${acik}</small></div></div>`;
 const L=ben?['senlik','devriye','yatirim']:['sadaka'];
 return `<div class="sh-kart"><div class="sh-ust"><b>🏙 ${CITIES[c].ad} · şehrin hali</b><button class="sy-x" data-sh="kapat">✕</button></div>
 ${sat('refah','💰','Refah',`Pazar ve atölye kârı ${Math.round((refahCarp(c)-1)*100)>=0?'+':''}${Math.round((refahCarp(c)-1)*100)}%${ben?', vergi de buna bağlı':''}. Kıtlık, yağma ve kuşatma düşürür.`)}
 ${sat('sadakat','🤝',ben?'Sadakat (huzur)':'Sadakat',ben?'15\'in altına düşerse halk ayaklanır. Vergi, vali ve refah etkiler.':`Efendisine bağlılık. Düşükse garnizon zayıf (${Math.round((0.72+h.sadakat/180-1)*100)}%), 20'nin altında isyan çıkabilir.`)}
 ${sat('guvenlik','🛡','Güvenlik','Yüksekse muhafızlar sıkı, arka sokak işleri zor. Suç işledikçe düşer.')}
 <div class="sh-eyl">${L.map(k=>{const E=EYL[k],m=E.f(b),bekle=(d.son[c][k]||-99)+(k==='sadaka'?15:30)-(S.gun||0);return `<button data-sh="e" data-k="${k}" ${S.para>=m&&bekle<=0?'':'disabled'}><span>${E.ik}</span><b>${E.ad}</b><small>${bekle>0?bekle+' gün sonra':m+' akçe'}</small></button>`;}).join('')}</div>
 <p class="sh-not">${ben?'Bu şehir senin: yatırımların doğrudan geliri ve huzuru etkiler.':'Bu şehir senin değil; ama hali ticaretini ve arka sokak işlerini etkiler.'}</p></div>`;}
function ac(){let o=document.getElementById('sh192');if(!o){o=document.createElement('div');o.id='sh192';document.body.appendChild(o);}o.innerHTML=kartHTML(S.sehir);}
function kapat(){const o=document.getElementById('sh192');if(o)o.remove();try{render();}catch(e){}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sh]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();
 const a=b.dataset.sh,c=S.sehir;if(a==='ac')return ac();if(a==='kapat')return kapat();
 if(a==='e'){const E=EYL[b.dataset.k],m=E.f(bOf(c)),d=D();if(S.para<m)return;S.para-=m;etki(c,E.k,E.n);if(E.ek)etki(c,E.ek[0],E.ek[1]);d.son[c]=d.son[c]||{};d.son[c][b.dataset.k]=S.gun||0;
  if(b.dataset.k==='sadaka'){try{S.lordIliski[c]=cl((S.lordIliski[c]||0)+2,0,100);S.halkSev=cl((S.halkSev==null?50:S.halkSev)+2,0,100);}catch(e){}}
  try{toast(`${E.ik} ${E.ad}: ${CITIES[c].ad} ${E.k==='refah'?'refahı':E.k==='sadakat'?'sadakati':'güvenliği'} +${E.n}`);}catch(e){}ac();}},true);
bagla('render',f=>function(){const r=f.apply(this,arguments);try{const k=document.querySelector('#app .ks-kim');if(k&&S.sehir&&!k.parentNode.querySelector('.sh-serit')){const d=document.createElement('div');d.innerHTML=serit(S.sehir);k.parentNode.insertBefore(d.firstChild,k);}}catch(e){}return r;});
window.__sh192={H,etki,refahCarp,guv,ac};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sh192css';st.textContent=`
.sh-serit{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin:6px 0 2px;padding:6px 8px;border-radius:10px;border:1px solid rgba(201,154,60,.5);background:rgba(0,0,0,.35);color:#f3e6c6}
.sh-serit span{display:flex;flex-direction:column;align-items:center;gap:2px}.sh-serit i{font-style:normal;font-size:13px}.sh-serit b{font-size:11.5px}
.sh-serit em,.sh-sat em{display:block;width:100%;height:4px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.sh-serit u,.sh-sat u{display:block;height:100%}
#sh192{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(0,0,0,.72)}
.sh-kart{width:100%;max-width:410px;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;border:2px solid #c99a3c;background:linear-gradient(180deg,#24170c,#140c06);color:#f3e6c6;box-shadow:0 10px 30px rgba(0,0,0,.7)}
.sh-ust{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#ffd98a}
.sh-sat{display:flex;gap:10px}.sh-sat>i{font-style:normal;font-size:24px}.sh-sat>div{flex:1;display:flex;flex-direction:column;gap:3px}.sh-sat b{font-size:14.5px}.sh-sat small{font-size:12px;opacity:.8}.sh-sat em{height:6px}
.sh-eyl{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px}
.sh-eyl button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4}.sh-eyl button:disabled{opacity:.4}
.sh-eyl span{font-size:22px}.sh-eyl b{font-size:13px}.sh-eyl small{font-size:11px;opacity:.8}
.sh-not{font-size:12px;opacity:.75;margin:0}`;document.head.appendChild(st);}
})();
