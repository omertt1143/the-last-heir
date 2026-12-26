"""İzle-kazan reklamları (oyun_95): enerji, yara, ganimet, kayıp; kapatınca ödül yok, çevrimdışında ve öğreticide düğme yok."""
import sys,json
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SV="""(o)=>{S.kr226=null;S.savas=null;S.aktif=null;S.mod='sehir';S.panel=null;S.ordu={acemi:0};const t=Object.keys(ASKERLER)[0],u=Object.keys(ASKERLER)[1];S.ordu={[t]:60,[u]:40};orduSay();S.para=1000;
savasBaslat({ad:'Kara Veli çetesi',sayi:40});const sv=S.savas;askerKayip(o.k);sv.tur=2;if(o.y)sv.yarali=true;sv.ist={d:40,b:o.k,iyi:0,kotu:0,en:null,canli:1};const e=window.esirSec;savasBitir(o.s);S.esirSecim=null;S.kr226=null;const kr=document.getElementById('kr226');if(kr)kr.remove();render();return {para:S.para,ord:orduSay(),gan:sv.ganimet,rk0:sv.rk0};}"""
D="()=>({para:S.para,ord:orduSay(),top:Object.values(S.ordu).reduce((a,b)=>a+b,0),gan:S.savas&&S.savas.ganimet,y:S.savas&&S.savas.yarali,rk:S.savas&&S.savas.rk95,dug:[...document.querySelectorAll('.rk95s button')].map(b=>b.dataset.rk95),en:enerji(),gun:S.gun})"
TAS="()=>[...document.querySelectorAll('.rk95s button,.rk95t,[data-a=savasKapat],#tk238k button')].filter(e=>{const r=e.getBoundingClientRect();return !r.width||r.bottom>innerHeight||r.top<0||r.right>innerWidth||r.left<0||(()=>{const q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !(q&&(e===q||e.contains(q)));})()}).map(e=>e.textContent)"
with basla('/tmp/reklam95',W,H) as t:
    p=t.pg;t.kur();p.evaluate("()=>{__rk95.sure=1;window.__eskiSavas=1;}")
    def bitir(ad=None):
        p.wait_for_selector('#rk95',timeout=3000)
        if ad:t.sh(ad)
        p.wait_for_selector('#rk95 button.h',timeout=5000);p.click('#rk95 button');p.wait_for_timeout(300)
    # zafer + yara
    a=p.evaluate(SV,{'k':10,'s':'zafer','y':1});p.wait_for_timeout(500);d=p.evaluate(D);t.sh('zafer')
    t.ol('zaferde iki teklif',d['dug']==['yara','ganimet'],json.dumps([a,d]));x=p.evaluate(TAS);t.ol('zafer ekranı sığar',not x,str(x))
    p.click('[data-rk95=ganimet]');p.wait_for_selector('#rk95');p.evaluate("()=>{document.querySelector('#rk95 button').click()}");p.wait_for_timeout(300)
    e=p.evaluate(D);t.ol('erken kapatınca ödül yok',e['para']==d['para'] and not e['rk'] and len(e['dug'])==2,json.dumps(e))
    p.click('[data-rk95=ganimet]');bitir('reklam');e=p.evaluate(D);ek=int(a['gan']*.5+.5)
    t.ol('ganimet +%50, bir kez',e['para']==d['para']+ek and e['gan']==a['gan']+ek and e['dug']==[] ,json.dumps([d,e]));t.sh('zafer_sonra')
    p.evaluate(SV,{'k':10,'s':'zafer','y':0});p.evaluate("()=>{const a=navigator.onLine;window.__rk95.saglayici.hazir=(h=>()=>window.__kapa?false:h())(window.__rk95.saglayici.hazir);window.__kapa=1;render();}");p.wait_for_timeout(400);t.sh('zafer_dugmesiz');p.evaluate('()=>{window.__kapa=0}')
    # yara: gün geçmez
    p.evaluate(SV,{'k':10,'s':'zafer','y':1});p.wait_for_timeout(300);p.click('[data-rk95=yara]');bitir();g=p.evaluate(D)
    p.click('[data-a=savasKapat]');p.wait_for_timeout(300);e=p.evaluate(D);t.ol('yara iyileşir, dört gün geçmez',not g['y'] and e['gun']==g['gun'],json.dumps([g,e]))
    # yenilgi
    a=p.evaluate(SV,{'k':40,'s':'yenilgi','y':0});p.wait_for_timeout(500);d=p.evaluate(D);t.sh('yenilgi');kay=100-d['ord']
    x=p.evaluate(TAS);t.ol('yenilgi ekranı sığar',d['dug']==['asker'] and not x,json.dumps([d,x]))
    p.click('[data-rk95=asker]');bitir();e=p.evaluate(D);t.ol('kaybın %30u döner',e['ord']==d['ord']+int(kay*.3+1e-9)==e['top'],json.dumps([kay,d,e]))
    # enerji
    p.evaluate("()=>{S.savas=null;S.son=null;S.aktif=null;S.mod='sehir';S.enerji=5;render();toast('Enerjin bitmiş (5/25). Git, handa bir gece dinlen.');}");p.wait_for_timeout(400);t.sh('enerji')
    x=p.evaluate(TAS);t.ol('yorgunluk kartında düğme',p.evaluate("!!document.querySelector('#tk238k [data-rk95]')") and not x,str(x))
    p.click('#tk238k [data-rk95]');bitir();t.ol('+40 enerji',p.evaluate('enerji()')==45,str(p.evaluate('enerji()')))
    KART="()=>{const k=document.getElementById('tk238k');if(k)k.remove();S.enerji=5;__tk238f.kart('',25);return new Promise(r=>setTimeout(()=>{const v=!!document.querySelector('#tk238k [data-rk95]');document.getElementById('tk238k').remove();r(v);},100));}"
    t.ol('on dakika dolmadan yok',not p.evaluate(KART));p.evaluate("()=>{S.rk95.e-=11*60000}");t.ol('on dakika sonra var',p.evaluate(KART))
    p.evaluate("()=>{window._o=window.__ogr240;window.__ogr240=()=>true}");t.ol('öğreticide yok',not p.evaluate(KART));p.evaluate("()=>{window.__ogr240=window._o}")
    p.context.set_offline(True);t.ol('çevrimdışında yok',not p.evaluate(KART));p.context.set_offline(False)
    # reklamsız sürüm
    t.kur();p.wait_for_timeout(300)
    AC="()=>{S.savas=null;S.son=null;S.kr226=null;S.mod='sehir';S.panel=null;UI.gy=null;render();menuAc();}"
    TS="()=>{const c=document.getElementById('ovc'),o=[];[...c.querySelectorAll('button'),...document.querySelectorAll('#rk95m button')].forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||r.bottom>innerHeight||r.top<0)o.push(e.textContent);});return o;}"
    p.evaluate(AC);p.wait_for_timeout(300);t.sh('menu');x=p.evaluate(TS);t.ol('menü sığar',not x,str(x))
    p.click('#ovc [data-gy=rk]');p.wait_for_timeout(300);t.sh('magaza');x=p.evaluate(TS);t.ol('mağaza sayfası sığar',not x,str(x))
    p.click('[data-rk95a=geri]');p.wait_for_timeout(200);t.ol('alınmamışsa geri yüklenmez','bulunamadı' in p.inner_text('#ovc') and not p.evaluate('__rk95.satici.sahip()'))
    p.click('[data-rk95a=al]');p.wait_for_timeout(200);t.sh('odeme');p.click('#rk95m [data-m="0"]');p.wait_for_timeout(200);t.ol('vazgeçince alınmaz',not p.evaluate('__rk95.satici.sahip()'))
    p.click('[data-rk95a=al]');p.click('#rk95m [data-m="1"]');p.wait_for_timeout(300);t.sh('alindi');t.ol('onaylayınca açılır',p.evaluate('__rk95.satici.sahip()') and 'Teşekkürler' in p.inner_text('#ovc'))
    p.click('[data-rk95a=kapat]');p.click('[data-rk95a=geri]');p.wait_for_timeout(200);t.ol('geri yükleme',p.evaluate('__rk95.satici.sahip()') and 'geri yüklendi' in p.inner_text('#ovc'))
    p.evaluate("()=>{document.getElementById('ov').hidden=true;UI.gy=null;}")
    p.context.set_offline(True);a=p.evaluate(SV,{'k':10,'s':'zafer','y':1});p.wait_for_timeout(400);t.sh('sahip_zafer');p.click('[data-rk95=ganimet]');p.wait_for_timeout(300);e=p.evaluate(D)
    t.ol('sahibe izletmeden, çevrimdışı, savaşta bir kez',not p.query_selector('#rk95') and e['gan']==int(a['gan']*1.5+.5) and e['dug']==[],json.dumps([a,e]))
    p.evaluate("()=>{S.savas=null;S.rk95.e=0;S.enerji=5;render();__tk238f.kart('',25);}");p.wait_for_timeout(200);t.sh('sahip_enerji');p.click('#tk238k [data-rk95]');p.wait_for_timeout(200)
    t.ol('sahibe enerji, on dakika sınırı sürer',p.evaluate('enerji()')==45 and not p.query_selector('#rk95') and not p.evaluate(KART))
    p.context.set_offline(False)
    p.evaluate("()=>{window._s=S;S.ekran='baslangic';UI.girisSek='ayar';UI.gy=null;render();}");p.wait_for_timeout(300);t.sh('giris_ayar')
    x=p.evaluate("()=>{const e=document.querySelector('.gy.sayfa .gy-ic');return [e.scrollHeight,e.clientHeight,e.style.zoom];}");t.ol('giriş ayarları kaymaz',x[0]<=x[1]+1,str(x))
    p.click('[data-gy=rk]');p.wait_for_timeout(200);t.ol('girişten de açılır',p.is_visible('[data-rk95a=kapat]'))
