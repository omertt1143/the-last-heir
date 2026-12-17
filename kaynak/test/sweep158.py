import json,sys
from playwright.sync_api import sync_playwright
JS='''async (cfg)=>{
 window.__pgOff=true;
 const q=(a,d)=>{const e=document.createElement('div');e.setAttribute('data-a',a);Object.entries(d||{}).forEach(([k,v])=>e.setAttribute('data-'+k,v));document.body.appendChild(e);e.click();e.remove();};
 window.__q=q;
 q('yeni');q('donemSec',{k:'d1550'});S.ad='T';q('civ',{i:0});q('dogum',{k:'bursa'});q('kimlikIleri');for(let j=0;j<3;j++)q('secim',{i:1});q('yer',{y:'han'});q('basla');q('yemin');q('ogrAtla');
 document.querySelectorAll('button').forEach(b=>{if(/Atla/.test(b.textContent))b.click();});
 S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;
 return 'ok';}'''
SWEEP='''async (cfg)=>{
 const out={errs:[],noop:[],bad:[],empty:[],checked:0,panels:{}};
 const vis=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;let p=e;while(p&&p!==document.body){const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden')return false;p=p.parentElement;}return true;};
 const hs=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return h;};
 const BL=['yeni','sil','kayitSil','menu','girisSek','sesHizli','hile','panelKapat','sekme','geriHikaye','ovKapat','indir','ayar'];
 const an=e=>e.dataset.a||(e.dataset.b?'b_'+e.dataset.b:e.dataset.c?'c_'+e.dataset.c:'?');
 const base=JSON.stringify(S);
 const errsBefore=window.__errs.length;
 const restore=()=>{S=JSON.parse(base);S.hikayeKart=null;S.son=null;S.huzur=S.huzur;render();};
 const setup=cfg.setup;
 for(const pn of cfg.panels){
  S=JSON.parse(base);setup&&eval(setup);S.panel=pn;S.mod='sehir';S.hikayeKart=null;UI.sekme='harita';render();if(S.hikayeKart){S.hikayeKart=null;render();}if(S.hikayeKart){S.hikayeKart=null;render();}
  const saved0=JSON.stringify(S);
  const tabs=[...document.querySelectorAll('[data-a]')].filter(vis).filter(e=>/Sek$/.test(e.dataset.a)).map((e,i)=>i);
  const states=[['',saved0]];
  for(const ti of tabs){S=JSON.parse(saved0);render();if(S.hikayeKart){S.hikayeKart=null;render();}const T=[...document.querySelectorAll('[data-a]')].filter(vis).filter(e=>/Sek$/.test(e.dataset.a))[ti];if(!T)continue;T.dispatchEvent(new MouseEvent('click',{bubbles:true}));if(S.hikayeKart){S.hikayeKart=null;render();}states.push([(T.dataset.a+'='+(T.dataset.k||T.dataset.i||'')),JSON.stringify(S)]);}
  for(const [stn,saved] of states){const pnn=pn+(stn?'['+stn+']':'');S=JSON.parse(saved);render();if(S.hikayeKart){S.hikayeKart=null;render();}
  const txt=document.getElementById('app').innerText;
  if(/undefined|NaN|\\[object|null\\b/.test(txt))out.bad.push(pnn+': metinde undefined/NaN/null → '+(txt.match(/.{0,30}(undefined|NaN|\\[object|null\\b).{0,30}/)||[''])[0].replace(/\\n/g,' '));
  const btns=[...document.querySelectorAll('[data-a],[data-b]')].filter(vis).filter(e=>!BL.includes(an(e)));
  out.panels[pnn]=btns.length;
  const seen=new Set();
  for(let i=0;i<btns.length;i++){
   S=JSON.parse(saved);render();if(S.hikayeKart){S.hikayeKart=null;render();}
   const L=[...document.querySelectorAll('[data-a],[data-b]')].filter(vis).filter(e=>!BL.includes(an(e)));
   const e=L[i];if(!e)continue;const label=(e.textContent||'').trim().replace(/\\s+/g,' ').slice(0,36);const key=an(e)+':'+(e.dataset.k||e.dataset.i||'')+'|'+label;
   if(!label&&!e.querySelector('svg,img')&&!e.getAttribute('aria-label')){out.empty.push(pnn+':'+an(e));}
   if(e.disabled){continue;}
   const b4=hs(JSON.stringify(S))+'|'+hs(document.getElementById('app').innerHTML);
   const n0=window.__errs.length;
   window.__tt='';const _tt=toast;toast=function(m){window.__tt+=String(m).slice(0,80)+' ';};
   try{e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));}catch(x){out.errs.push(pnn+' '+key+' THROW '+x.message);}
   await new Promise(r=>setTimeout(r,5));toast=_tt;
   if(window.__errs.length>n0)out.errs.push(pnn+' '+key+' → '+window.__errs.slice(n0).join(' / ').slice(0,200));
   const a4=hs(JSON.stringify(S))+'|'+hs(document.getElementById('app').innerHTML);
   if(a4===b4)out.noop.push(pnn+' '+key+(window.__tt?' [toast: '+window.__tt+']':' [sessiz]'));
   const t2=document.getElementById('app').innerText;if(/undefined|NaN|\\[object/.test(t2))out.bad.push(pnn+' '+key+' sonrası: '+(t2.match(/.{0,30}(undefined|NaN|\\[object).{0,30}/)||[''])[0].replace(/\\n/g,' '));
   out.checked++;
  }
  }
 }
 return out;}'''
cfgs=[
 {'ad':'fakir','setup':"S.para=60;"},
 {'ad':'zengin','setup':"S.para=90000;S.itibar=900;S.can=100;S.stok.kolye=2;S.stok.sarap=3;S.stok.kumas=4;"},
]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("window.__errs=[];window.addEventListener('error',e=>window.__errs.push('E:'+e.message));const ce=console.error;console.error=function(){window.__errs.push('C:'+[...arguments].join(' ').slice(0,150));ce.apply(console,arguments);}")
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(500)
    pg.evaluate(JS);pg.wait_for_timeout(800)
    panels=pg.evaluate("()=>BINALAR.map(b=>b.k).concat(['m_hamam','m_ibadet','m_kimiz'])")
    allout={}
    for c in cfgs:
        c['panels']=['han','pazar','lord']
        r=pg.evaluate(SWEEP,c);allout[c['ad']]=r
        print(c['ad'],'kontrol',r['checked'],'hata',len(r['errs']),'noop',len(r['noop']),'bad',len(r['bad']),'bosbtn',len(r['empty']))
    json.dump(allout,open('/tmp/sweep.json','w'),ensure_ascii=False,indent=1)
    b.close()
