#!/usr/bin/env python3
"""Görsel denetim: hazır kayıtları tarayıcıda açar, bütün ekranları gezer, ana görseli hâlâ ÇİZİM (SVG) olan ekranları bulur.
Kullanım: python3 test/gorsel_denetim.py kayit1.json [kayit2.json ...]   → /tmp/gd/<kayıt>_<ekran>.png + /tmp/gd/rapor.json"""
import sys,json,os
from playwright.sync_api import sync_playwright
os.makedirs('/tmp/gd',exist_ok=True)
F='/home/claude/tg.html'
OLC=r"""()=>{const vw=innerWidth,vh=innerHeight;const gor=e=>{const r=e.getBoundingClientRect();return r.width>40&&r.height>40&&r.bottom>0&&r.top<vh&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'&&parseFloat(getComputedStyle(e).opacity)>0.05;};
 const alan=e=>{const r=e.getBoundingClientRect();return Math.max(0,Math.min(r.right,vw)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,vh)-Math.max(r.top,0));};
 let resim=0,cizim=0;const cz=[];
 document.querySelectorAll('img,image').forEach(e=>{if(gor(e)&&/kart\/|por\/|data:image|\.jpg|\.webp|\.png/.test(e.getAttribute('src')||e.getAttribute('href')||''))resim+=alan(e);});
 document.querySelectorAll('body *').forEach(e=>{if(e.closest('svg'))return;const b=getComputedStyle(e).backgroundImage;if(b&&/url\(/.test(b)&&/kart\/|por\/|data:image\/(jpeg|webp|png)/.test(b)&&gor(e)&&!/ZEMIN|zemin/.test(e.className||''))resim+=alan(e)*0.9;});
 document.querySelectorAll('svg').forEach(s=>{if(!gor(s)||s.closest('button,#nav,#topbar,.ust,.g2ust'))return;const n=s.querySelectorAll('path,rect,circle,ellipse,polygon').length,im=s.querySelectorAll('image').length;const a=alan(s);if(n>=25&&!im&&a>vw*90){cizim+=a;cz.push((s.id||s.getAttribute('class')||s.parentElement.className||'svg')+':'+n+':'+Math.round(a/vw));}});
 return {resim:Math.round(resim/vw),cizim:Math.round(cizim/vw),cz:cz.slice(0,4)};}"""
def ekranlar(pg):
    B=pg.evaluate("()=>{const b=(typeof BINALAR!=='undefined'?BINALAR.map(x=>x.k):[]);let m=[];try{m=mekanlar(S.sehir).map(x=>'m_'+x.tur);}catch(e){}return [...new Set(b.concat(m).concat(['kervan','liman','banka','arena','arka','evim','varis']))];}")
    L=[("sehir","UI.sekme='harita';S.panel=null;S.mod='sehir';")]
    L+= [("panel_"+k,f"UI.sekme='harita';S.mod='sehir';S.panel='{k}';") for k in B]
    L+= [("sekme_"+k,f"S.panel=null;S.mod='sehir';UI.sekme='{k}';") for k in ['karakter','envanter','ordu','defter','harem','krallik','ansik']]
    L+= [("dunya","UI.sekme='harita';S.panel=null;S.mod='dunya';"),
         ("savas","UI.sekme='harita';S.panel=null;S.mod='sehir';savasBaslat({ad:'Kara Murad çetesi',sayi:60});"),
         ("duello","S.savas=null;duelloBaslat({ad:'Kabadayı Ali',ek:0});"),
         ("kusatma","S.duello=null;const c=Object.keys(CITIES).find(c=>c!==S.sehir&&!(S.mulk&&S.mulk[c]));const c2=Object.keys(CITIES).find(x=>x!==S.sehir&&sahipOf(x)!=='oyuncu');S.sehir=c2;S.mod='sehir';try{sehirKusatBas();}catch(e){}"),
         ("varis","S.kusatma=null;UI.sekme='harita';S.mod='sehir';S.panel='varis';")]
    return L
rapor={}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':794})
    pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#nav{padding-bottom:34px!important}#kapigec,#nm170,#pk171,#tk191,#tk191q,#sinema,#sh192,#nf193,#sf194{display:none!important}';document.head.appendChild(s);});")
    for kf in sys.argv[1:]:
        ad=os.path.basename(kf).replace('.json','');k=open(kf).read()
        pg.goto('file://'+F);pg.wait_for_timeout(500)
        ok=pg.evaluate("(j)=>{try{localStorage.setItem('ta_acilis','1');const o=JSON.parse(j);S=null;const r=kayitYukleObj(o);S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.hikayeKart=null;return r&&S&&S.ekran;}catch(e){return 'HATA '+e.message;}}",k)
        if os.environ.get('ZENGIN'):pg.evaluate("()=>{try{S.itibar=Math.max(S.itibar,2500);askerEkle('acemi',300);const L=Object.keys(CITIES).filter(c=>c!==S.sehir).slice(0,3);L.forEach(c=>fethet(c));S.ev2=S.ev2||{c:S.sehir,sv:2,oda:8,harem:true,calisma:true};S.ev2.harem=true;}catch(e){console.log(e)}}")
        pe=[];pg.on('pageerror',lambda e:pe.append(str(e)[:150]))
        R=rapor[ad]={'yukle':ok,'ekran':{}}
        for e,js in ekranlar(pg):
            n0=len(pe)
            try:pg.evaluate("()=>{S.hikayeKart=null;S.son=null;S.olay161=null;S.enc=null;S.yerOlay=null;"+js+"render();}")
            except Exception as ex:R['ekran'][e]={'hata':str(ex)[:120]};continue
            pg.wait_for_timeout(900)
            o=pg.evaluate(OLC);o['js']=pe[n0:n0+2]
            try:o['bos']=pg.evaluate("()=>{const w=document.querySelector('#app .win,.duelfs,.savasfs,.kusfs');return !w||(w.innerText||'').trim().length<10}")
            except Exception:pass
            R['ekran'][e]=o
            pg.screenshot(path=f'/tmp/gd/{ad}_{e}.png')
        pg.evaluate("()=>{S.savas=null;S.duello=null;S.kusatma=null;}")
    b.close()
json.dump(rapor,open('/tmp/gd/rapor.json','w'),ensure_ascii=False,indent=0)
for ad,R in rapor.items():
    print('==',ad,R['yukle'])
    for e,o in R['ekran'].items():
        if 'hata' in o:print('  ✗',e,o['hata']);continue
        isaret='🖌 ÇİZİM' if o['cizim']>o['resim'] and o['cizim']>120 else ('· resimsiz' if o['resim']<60 else '')
        if isaret or o.get('js') or o.get('bos'):print('  ',isaret,e,'resim',o['resim'],'cizim',o['cizim'],o['cz'],o.get('js') or '','BOŞ' if o.get('bos') else '')
