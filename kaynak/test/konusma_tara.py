#!/usr/bin/env python3
"""Her mekânın, her sekmenin her etkin butonuna basar (durum her seferinde geri yüklenir).
Rapor: konuşma sahnesine dönenler, konuşma gibi olup dönmeyenler, hatalar."""
import json,re,sys
from playwright.sync_api import sync_playwright
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
SET="""window.__pgOff=false;S.hikayeKart=null;S.acik=S.acik||{};['atolye','demirci','emlak','fetih','kervan','mekan','ordu','saray','sarraf','tuccar'].forEach(k=>S.acik[k]=1);
if(S.zincir){S.zincir.adim=99;['lonca','hoca','pazar','arena','tuccar','demirci','saray','hamam','harita','atolye','mulk','kapi','han','lord','sahaf','arka'].forEach(k=>S.zincir.ac[k]=1);}
S.tanit=S.tanit||{};['han','demirci','lord','atolye','m_hamam','m_ibadet','tuccar','arena','banka','arka','mulk','pazar','kervan','sahaf','haber','terzi','zirh','dovus','asker','egitim','kara','cete','isyan','ocak','mal','bilgi'].forEach(k=>S.tanit[k]=1);
S.para=90000;S.itibar=3000;S.lordIliski={istanbul:60};S.ordu={acemi:30,okcu:10};S.hanciKonus=null;S.sohbet=null;S.tanis=null;S.dugun=null;S.huzur=null;S.konusma=null;S.mod='sehir';S.sehir='istanbul';S.beceri.hitabet=300;S.beceri.dovus=300;"""
DURUM=[]
for pn,key,vals in [('lord','lordSek',[None,'huzur','konu','hediye','hizmet','kisi']),('han','hanSek',[None,'kisi']),('tuccar','tucSek',['terzi','kervan','sahaf','haber']),('arka','arkaSek',['dovus','mal','bilgi','atolye','kara','cete','isyan','ocak']),('arena','arenaSek',[None,'asker','egitim']),('demirci','demSek',[None,'zirh'])]:
    for v in vals:DURUM.append((pn,key,v))
for pn in ['banka','atolye','m_hamam','m_ibadet','mulk','pazar']:DURUM.append((pn,None,None))
for sk in ['karakter','envanter','defter','ordu','harem','krallik']:DURUM.append(('@'+sk,None,None))
DURUM.append(('@gizli',None,None))
ATLA=re.compile(r'^(sekme|menu|panelKapat|dunyayaCik|tile|harSheet|ayarlar|kaydet|yukle|hile|dene|envSlot|envSec|dukSec|silahSec|silahKat|incele)$')
KON_RE=re.compile(r'“|(?:anlattı|dedi|sordu|fısıldadı|söyledi|konuşuyor|anlatıyor|söylüyordu|anlatıyordu|diyordu)\s*:|"[^"]{8,}"')
sonuc=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':794})
    pe=[];pg.on('pageerror',lambda e:pe.append(str(e)[:200]))
    pg.add_init_script("window.alert=()=>{};window.confirm=()=>true;")
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(600);pg.evaluate(START);pg.wait_for_timeout(400)
    pg.evaluate("()=>{"+SET+"window.__S0=JSON.stringify(S);}")
    for pn,key,v in DURUM:
        tag=pn+('>'+v if v else '')
        if pn=='@gizli':geri="S=JSON.parse(window.__S0);UI.sekme='harita';S.panel=null;S.aw={tip:'hub'};S.son=null;S.konusma=null;render();"
        elif pn.startswith('@'):geri=f"S=JSON.parse(window.__S0);const _k=S.kisiler.find(x=>x.cins==='k')||S.kisiler[0];S.es=_k.id;_k.evli=true;S.esGun=S.gun-6000;S.cocuklar=[{{ad:'Ali',cins:'e',dogum:S.gun-5800}},{{ad:'Ayşe',cins:'k',dogum:S.gun-5600}}];UI.sekme='{pn[1:]}';S.panel=null;S.son=null;S.konusma=null;render();"
        else:geri=f"S=JSON.parse(window.__S0);UI.sekme='harita';S.panel='{pn}';UI.lordSek=null;UI.hanSek=null;"+(f"UI.{key}={json.dumps(v)};" if key else "")+"S.son=null;S.konusma=null;render();"
        pg.evaluate("()=>{"+geri+"}");pg.wait_for_timeout(250)
        n=pg.evaluate("()=>[...document.querySelectorAll('#app button')].length")
        for i in range(n):
            pg.evaluate("()=>{clearTimeout(window.DUEL_T2);clearTimeout(window.DUEL_A);"+geri+"}");pg.wait_for_timeout(120)
            info=pg.evaluate(f"""()=>{{const bs=[...document.querySelectorAll('#app button')];const b=bs[{i}];if(!b||b.disabled||b.offsetParent===null)return null;
              return {{a:b.dataset.a||'',t:b.dataset.t||'',k:b.dataset.k||'',txt:(b.innerText||'').trim().replace(/\\s+/g,' ').slice(0,50)}};}}""")
            if not info or ATLA.match(info['a']) or info['a'] in ('krl',) and info['t'] in ('lord159','han159','duk159','ks159') or info['a']=='' : continue
            if info['a'] in ('tucSek','arkaSek','arenaSek','demSek','sarSek'):continue
            n0=len(pe)
            r=pg.evaluate(f"""async()=>{{const bs=[...document.querySelectorAll('#app button')];const b=bs[{i}];b.click();await new Promise(r=>setTimeout(r,350));
              const son=S.son&&S.son.metin;return {{son:son?String(son).slice(0,220):null,kon:S.konusma?{{anlat:S.konusma.anlat,soz:S.konusma.soz.slice(0,140)}}:null,ksfs:!!document.querySelector('.ksfs'),acik:[S.huzur&&'huzur',S.tanis&&'tanis',S.sohbet&&'sohbet',S.hanciKonus&&'hanci',S.duello&&'duello',S.savas&&'savas',S.aw&&'aw',S.ikna&&'ikna'].filter(Boolean).join(',')}}}}""")
            r.update(info);r['tag']=tag;r['err']=pe[n0:]
            sonuc.append(r)
    b.close()
json.dump(sonuc,open('/tmp/konusma_tara.json','w'),ensure_ascii=False,indent=0)
kon=[r for r in sonuc if r['kon']];kacan=[r for r in sonuc if r['son'] and KON_RE.search(r['son']) and not r['kon']];hata=[r for r in sonuc if r['err']];bozuk=[r for r in sonuc if r['kon'] and not r['ksfs']]
print(f"TARANAN BUTON: {len(sonuc)} · konuşma sahnesi: {len(kon)} · kaçan konuşma: {len(kacan)} · sahne çizilmeyen: {len(bozuk)} · JS hatası: {len(hata)}")
for r in kacan:print('  KAÇAN',r['tag'],'|',r['txt'],'|',r['son'][:150])
for r in bozuk:print('  ÇİZİLMEDİ',r['tag'],'|',r['txt'])
for r in hata:print('  HATA',r['tag'],'|',r['txt'],'|',r['err'][:2])
print('--- konuşmaya dönenler ---')
for r in kon:print('  ',r['tag'],'|',r['txt'],'| ANLAT:',(r['kon']['anlat'] or '')[:60],'| SÖZ:',r['kon']['soz'][:70])
print('--- konuşma olmayan sonuçlar (örnek) ---')
seen=set()
for r in sonuc:
    if r['son'] and not r['kon'] and r['son'][:40] not in seen:
        seen.add(r['son'][:40]);print('  ',r['tag'],'|',r['txt'][:30],'|',r['son'][:110])
