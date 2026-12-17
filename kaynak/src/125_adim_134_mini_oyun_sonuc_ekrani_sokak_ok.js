/* ================= ADIM 134: MİNİ OYUN SONUÇ EKRANI + SOKAK OKULU (5 KADEME) ================= */
(function(){
if(typeof window==='undefined'||window.__sokak134)return;window.__sokak134=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const Y=()=>{S.yeralti=S.yeralti||{};return S.yeralti;};
const KAD=[{ad:'Çırak',f:250,sg:0},{ad:'Kalfa',f:600,sg:5},{ad:'Usta',f:1300,sg:12},{ad:'Üstat',f:2600,sg:25},{ad:'Gölge Efendisi',f:5000,sg:45}];
const kad=()=>Y().kad134||0;
const NOT=['Dar sokakları öğrenirsin.','Yan bakışlardan korunursun.','Rüşvet zincirleri tanırsın.','Subaşıların nöbet saatlerini bilirsin.','Sokağın bütün kapıları sana açılır.'];
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const guvenli=typeof document!=='undefined'&&typeof document.createElement==='function';
/* --- kademe ayarı: iş sonrası düzeltme (aranma ↓, kazanç ↑, kayıp iadesi) --- */
function duzelt(a0){const t=kad();if(!t)return [];const y=Y(),chg=[];
 const dp=S.para-a0.para,dh=(y.heat||0)-a0.heat;
 if(dh>0){const az=Math.round(dh*0.08*t);if(az>0){y.heat=cl(y.heat-az,0,100);chg.push(['Aranma −'+az+' (okul)',true]);}}
 if(dp>0){const ek=Math.round(dp*0.04*t);if(ek>0){S.para+=ek;chg.push(['+'+fm(ek)+' akçe (okul)',true]);}}
 else if(dp<0){const iade=Math.round(-dp*0.06*t);if(iade>0){S.para+=iade;chg.push(['İade +'+fm(iade),true]);}}
 return chg;}
const an=()=>({para:S.para,can:S.can??100,it:S.itibar,ko:S.korku||0,heat:Y().heat||0,sg:Y().saygi||0});
let bekle=null;
/* --- eylem yakalama --- */
try{const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='kad134'){if(d.k==='yuksel'){const y=Y(),t=y.kad134||0,K=KAD[t];if(!K||S.para<K.f||(y.saygi||0)<K.sg||S.aktif)return true;S.para-=K.f;y.kad134=t+1;
   const m=t+1>=5?'🏆 Sokak okulunu bitirdin: artık “Gölge Efendisi”sin! Aranma çok daha az artıyor, işlerden kazancın artıyor, kayıpların kısmen iade ediliyor.':`📚 ${K.ad} kademesini tamamladın (${t+1}/5). ${NOT[t]} İşler biraz kolaylaştı.`;
   S.son={metin:m,chg:[['Kademe '+(t+1)+'/5',true]]};try{toast(m.slice(0,70));}catch(e){}}
  kaydet();render();return true;}
 if(a==='mg112'){bekle=an();S.mgSon134=null;}
 else if(a==='krl'&&d&&d.t==='y85'&&['cep','ksat','kbSat','soygun'].indexOf(d.k)>=0){const a0=an(),r=_kt.apply(this,arguments);try{const c=duzelt(a0);if(c.length&&S.son){S.son.chg=(S.son.chg||[]).concat(c);}}catch(e){}return r;}
 return _kt.apply(this,arguments);};}catch(e){}
/* --- sonuç ekranı --- */
function sonucEkran(a0,son){if(!guvenli)return;const c=duzelt(a0);const m=String(son.metin||'');
 const kayip=/ters gitti|yakalandı|yakalan/.test(m)&&!/\+\d/.test(m.split('.')[0]||'');const bas=!/ters gitti|elin yakalandı/.test(m);
 const f=(l,n,iyi)=>n?`<div class="s134r ${((n>0)===iyi)?'up':'dn'}"><span>${l}</span><b>${n>0?'+':''}${fm(Math.round(n))}</b></div>`:'';
 const a1=an(),rows=f('Akçe',a1.para-a0.para,true)+f('Can',a1.can-a0.can,true)+f('Nam',a1.it-a0.it,true)+f('Aranma',a1.heat-a0.heat,false)+f('Korku',a1.ko-a0.ko,false)+f('Saygı',a1.sg-a0.sg,true);
 let ov=document.getElementById('s134');if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
 ov=document.createElement('div');ov.id='s134';
 ov.innerHTML=`<div class="s134c ${bas?'ok':'bad'}"><div class="s134i">${bas?'🏆':'💥'}</div><h3>${bas?'Başardın!':'Olmadı…'}</h3><p>${m.replace(/[&<>]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]))}</p><div class="s134g">${rows||'<div class="s134r"><span>Değişim yok</span><b>—</b></div>'}</div>${c.length?'<p class="s134o">'+c.map(x=>x[0]).join(' · ')+'</p>':''}<button id="s134b">Tamam</button></div>`;
 document.body.appendChild(ov);ov.addEventListener('click',function(e){if(e.target.id==='s134b'||e.target===ov){ov.parentNode&&ov.parentNode.removeChild(ov);}});
 const sb=document.getElementById('sonbar');if(sb&&sb.parentNode)sb.parentNode.removeChild(sb);}
if(guvenli&&document.head&&!document.getElementById('s134css')){const st=document.createElement('style');st.id='s134css';st.textContent=`#s134{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px}
.s134c{width:100%;max-width:360px;background:linear-gradient(180deg,#2a2112,#16110a);border:2px solid var(--accent,#d9b061);border-radius:18px;padding:20px 16px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.6)}
.s134c.bad{border-color:#c4402e}.s134i{font-size:54px;line-height:1}.s134c h3{margin:6px 0 6px;font-size:22px}
.s134c p{font-size:14px;line-height:1.45;margin:6px 0}.s134g{margin:12px 0;display:grid;gap:6px}
.s134r{display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.05);font-size:15px}
.s134r.up b{color:#7fd18a}.s134r.dn b{color:#ff9d8e}.s134o{color:#e8c872;font-size:13px!important}
.seg.segtile.wrap{display:grid!important;grid-auto-flow:row!important;grid-template-columns:repeat(4,1fr)!important;grid-auto-columns:unset!important}.seg.segtile.wrap button{min-height:58px}
#s134b{width:100%;padding:12px;border-radius:12px;border:0;background:var(--accent,#d9b061);color:#1b1611;font-weight:800;font-size:16px;margin-top:6px}`;document.head.appendChild(st);}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(bekle&&S&&S.ekran==='oyun'&&S.son&&S.son!==S.mgSon134&&!document.getElementById('mg112')){const a0=bekle;bekle=null;S.mgSon134=S.son;sonucEkran(a0,S.son);}}catch(e){}return r;};
/* --- sokak okulu paneli (Yasak bilgi sekmesi) --- */
try{const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 let sk='dovus';try{sk=(typeof UI!=='undefined'&&UI.arkaSek)||'dovus';}catch(e){}if(sk!=='bilgi')return h;
 const y=Y(),t=kad(),dis=S.aktif?'disabled':'';let s=`<div class="sec"><h4>🎓 Sokak okulu · ${t}/5</h4><p class="note">Sokağın ustaları sana kademe kademe bir şey öğretir; her kademe daha pahalı ve daha fazla saygı ister. Beş kademeyi bitirince işler kolaylaşır: aranma daha az artar, kazancın artar, kayıpların iade edilir.</p><div class="chips">`;
 KAD.forEach((K,i)=>{const done=i<t,cur=i===t;s+=`<button class="chip" ${cur?`data-a="krl" data-t="kad134" data-k="yuksel"`:''} ${(!cur||S.para<K.f||(y.saygi||0)<K.sg||dis)?'disabled':''}>${done?'✅':cur?'📚':'🔒'} ${i+1}. ${K.ad}<small>${done?'tamamlandı':K.f+' akçe'+(K.sg?' · saygı '+K.sg+'+':'')}</small></button>`;});
 s+=`</div>${t?`<p class="note">Şu anki etkin: aranma artışı −%${8*t}, iş kazancı +%${4*t}, başarısız işte iade %${6*t}${t>=5?', gün başı aranma −1':''}.</p>`:''}</div>`;return s+h;}});}catch(e){}
/* gölge efendisi: günlük aranma */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&kad()>=5){const y=Y();y.heat=Math.max(0,(y.heat||0)-1);}}catch(e){}return r;};}catch(e){}
})();
