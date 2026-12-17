import sys,json,random
from playwright.sync_api import sync_playwright
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 1
STEPS=int(sys.argv[2]) if len(sys.argv)>2 else 1200
JS_STEP='''async (arg)=>{
 const {n,seed,bl}=arg;let sd=seed>>>0;const rnd=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
 window.__rec=window.__rec||{noop:{},cnt:{},stuck:0,errs:[],seq:[]};const R=window.__rec;
 const vis=e=>{if(e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||cs.pointerEvents==='none')return false;let p=e;while(p&&p!==document.body){if(getComputedStyle(p).display==='none')return false;p=p.parentElement;}return true;};
 const hs=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return h;};const snap=()=>{try{return hs(JSON.stringify(S))+'|'+hs(document.getElementById('app').innerHTML)}catch(e){return 'x'}};const an=e=>e.dataset.a||(e.dataset.b?'b_'+e.dataset.b:e.dataset.c?'c_'+e.dataset.c:e.dataset.y?'y_'+e.dataset.y:'?');const NAV=['sekme','defterMal','envSlot','envSec','envGiy','envCikar','girisSek','geriHikaye'];
 for(let i=0;i<n;i++){
  try{
  if(i%120===60&&S.ekran==='oyun'&&!S.olum){S.para=Math.max(S.para,25000);S.itibar=Math.max(S.itibar,S.itibar+250);S.can=100;S.enerji=100;S.acGun=0;}
  if(S.ekran==='oyun'){for(const k of ['para','itibar','can','enerji']){if(typeof S[k]==='number'&&!isFinite(S[k])){R.errs.push('NaN:'+k);S[k]=100;}}if(S.para<0)R.errs.push('NEGPARA:'+S.para);
   const ov=document.documentElement.scrollHeight-innerHeight;if(ov>3&&!document.querySelector('.duelfs')){const kk='OVER:'+(S.panel||UI.sekme)+':'+(S.sohbet?'sohbet':'')+(S.tanis?'tanis':'')+(S.hanciKonus?'hanci':'');R.noop[kk]=(R.noop[kk]||0)+1;if(R.seq.length<40)R.seq.push(kk+' mod='+S.mod+' ov='+ov+' pgon='+document.body.classList.contains('pgon')+' pb='+((document.getElementById('pgbar')||{style:{}}).style.display)+' kids='+[...document.getElementById('app').children].map(e=>(e.className||e.id)+':'+Math.round(e.getBoundingClientRect().height)).join(','));}
   [...document.querySelectorAll('button')].filter(vis).forEach(b=>{if(!b.textContent.trim()&&!b.querySelector('svg,img')&&!b.getAttribute('aria-label')){const kk='EMPTYBTN:'+(b.dataset.a||'?');R.noop[kk]=(R.noop[kk]||0)+1;}});}
  if(S.ekran!=='oyun'){ // restart flow
    const q=(a,d)=>{const e=document.createElement('div');e.setAttribute('data-a',a);Object.entries(d||{}).forEach(([k,v])=>e.setAttribute('data-'+k,v));document.body.appendChild(e);e.click();e.remove();};
    q('yeni');q('donemSec',{k:'d1550'});S.ad='T';q('civ',{i:0});q('dogum',{k:'bursa'});q('kimlikIleri');for(let j=0;j<3;j++)q('secim',{i:1});q('yer',{y:'han'});q('basla');q('yemin');q('ogrAtla');
    document.querySelectorAll('button').forEach(b=>{if(/Atla/.test(b.textContent))b.click();});R.seq.push('RESTART');continue;}
  document.querySelectorAll('button').forEach(b=>{if(/^(Atla|Anladım|Tamam|Devam)/.test(b.textContent.trim())&&rnd()<0.5&&b.dataset.a!==undefined&&false)b.click();});
  if(i%40===0&&S.ekran==='oyun'&&!S.aktif&&!S.savas&&!S.duello&&S.mod==='dunya'){S.mod='sehir';S.hedef=null;render();}
  let all=[...document.querySelectorAll('[data-a],[data-b],[data-c],[data-y]')].filter(vis).filter(e=>!bl.includes(an(e)));{const g=all.filter(e=>!NAV.includes(an(e)));if(g.length&&rnd()>0.08)all=g;else if(!g.length){const nx=[...document.querySelectorAll('#pgbar .pgr button')].filter(b=>!b.disabled);if(nx.length){const last=nx[nx.length-1];last.click();if(rnd()<0.3&&nx.length>1)nx[0].click();}}if(rnd()<0.25&&UI.sekme!=='harita'&&S.ekran==='oyun'&&!S.aktif){UI.sekme='harita';S.panel=rnd()<0.5?S.panel:null;render();}}
  if(!all.length){R.stuck++;R.seq.push('STUCK:'+S.ekran+':'+(S.panel||'')+':'+Object.keys(S).filter(k=>S[k]&&typeof S[k]==='object'&&['sohbet','tanis','hanciKonus','ikna','duello','savas','kusatma','olum','dugun','enc','mola','yerOlay','esirSecim','hikayeKart','huzur'].includes(k)).join(','));
    // try pager
    const pb=[...document.querySelectorAll('#pgbar button')].filter(b=>!b.disabled);if(pb.length)pb[Math.floor(rnd()*pb.length)].click();await new Promise(r=>setTimeout(r,20));
    if(R.stuck%5===0){S.aktif=null;S.sohbet=null;S.tanis=null;S.hanciKonus=null;S.ikna=null;S.hikayeKart=null;S.mola=null;render();}
    continue;}
  // prefer unseen actions
  const HI=/calis|sat|al$|git|yol|kervan|arena|dinlen|oku|kabul|hediye|emir|saldir|duello|savas|ikna|sohbet|tanis|hanci|krl|kur|insaat|yap|ver|teklif|bagis|kilic|dov|ogren|ye|ic|ode|borc|kredi|iste|sec|devam|tamam|kapat|ilerle|turnuva|kusat|fethet|yemin|gir|oyna|bahis|zar|ok|kal/i;const LO=/^har|^atmo|sehreDon|dunyayaCik|hizlan|harita|detay|ayar|ses|tema|gor$|gorRast|rehber|ansik/i;const w=all.map(e=>{const a=an(e);const k=a+':'+(e.dataset.k||e.dataset.i||e.dataset.v||e.dataset.b||e.dataset.c||e.dataset.y||'');return (HI.test(a)?3:1)*(LO.test(a)?0.08:1)/(1+(R.cnt[k]||0)*0.3);});
  let tot=w.reduce((a,b)=>a+b,0),x=rnd()*tot,idx=0;for(;idx<w.length;idx++){x-=w[idx];if(x<=0)break;}if(idx>=all.length||idx<0)idx=all.length-1;
  const el=all[idx];const key=an(el)+':'+(el.dataset.k||el.dataset.i||el.dataset.v||el.dataset.b||el.dataset.c||el.dataset.y||'');const label=(el.textContent||'').trim().replace(/\\s+/g,' ').slice(0,40);
  const before=snap();el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));R.cnt[key]=(R.cnt[key]||0)+1;
  if(rnd()<0.1){const pb=[...document.querySelectorAll('#pgbar button')].filter(b=>!b.disabled);if(pb.length)pb[Math.floor(rnd()*pb.length)].click();}
  if(S&&S.aktif){UI.hiz=3;await new Promise(r=>setTimeout(r,25));}
  const after=snap();if(before===after){const nk=key+'|'+label;R.noop[nk]=(R.noop[nk]||0)+1;}
  }catch(e){R.errs.push('LOOP:'+(e&&e.message||e).toString().slice(0,160));}
 }
 return {gun:S.gun,para:S.para,ekran:S.ekran,olum:!!S.olum,acts:Object.keys(R.cnt).length,stuck:R.stuck};
}'''
BL=['yeni','sil','kayitSil','sifirla','menu','hile','indir','ayar','girisSek','ovKapat','sesHizli','cikis','kayitYukle','ad','ayarSek','tema']
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append('PAGE:'+str(e)[:200]));pg.on('console',lambda m:errs.append('CON:'+m.text[:200]) if m.type=='error' else None)
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(500)
    pg.evaluate("()=>{S.ekran='baslangic';}")
    res=None
    for k in range(STEPS//100):
        res=pg.evaluate(JS_STEP,{'n':100,'seed':SEED*1000+k,'bl':BL})
        pg.evaluate("()=>{if(S&&S.ekran==='oyun'){S.hikayeKart&&0;}}")
    rec=pg.evaluate("()=>window.__rec")
    out={'res':res,'errs':sorted(set(errs+rec['errs']))[:25],'noop':sorted(rec['noop'].items(),key=lambda x:-x[1])[:40],'cnt':len(rec['cnt']),'stuck':rec['stuck'],'seq':rec['seq'][:12],'topcnt':sorted(rec['cnt'].items(),key=lambda x:-x[1])[:10]}
    json.dump(out,open('/tmp/crawl_%d.json'%SEED,'w'),ensure_ascii=False,indent=1)
    print(json.dumps(out,ensure_ascii=False)[:3000])
    b.close()
