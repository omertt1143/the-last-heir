"""Günün hediyesi (oyun_96): günde bir, onuncuda kılıç, sıra bozulmaz, kılıç yalnız görünüş."""
import sys,json
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
HAZ="()=>{__rk95.sure=1;S.hikayeKart=null;S.son=null;S.tanit=new Proxy({},{get:()=>1,has:()=>true});S.mod='sehir';S.panel=null;UI.sekme='harita';render();}"
GUN="(i)=>{const g=Date;window.__g0=window.__g0||g;const t=window.__g0.now()+i*864e5,O=window.__g0;window.Date=class extends O{constructor(...a){a.length?super(...a):super(t);}static now(){return t;}};render();}"
TAS="()=>{const r=document.querySelector('#hd96 .k').getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),innerHeight];}"
with basla('/tmp/hediye96',W,H) as t:
    p=t.pg;t.kur();p.evaluate(HAZ);p.wait_for_timeout(500);t.sh('sehir')
    r=p.evaluate("()=>{const a=document.querySelector('.hd96b').getBoundingClientRect(),b=document.querySelector('a[data-ks=bilgi]').getBoundingClientRect();return [a.left,a.right,b.left,b.right,innerWidth];}");t.ol('düğme satıra sığar',r[1]<=r[2] and r[3]<=r[4],str(r))
    para0=p.evaluate('S.para');top=0
    for i in range(10):
        p.evaluate(GUN,i*2 if i>4 else i)  # beşinciden sonra gün kaçırılır
        p.click('.hd96b');p.wait_for_timeout(150)
        if i in(0,9):t.sh(f'pencere{i}');x=p.evaluate(TAS);t.ol(f'pencere sığar {i+1}',x[0]>=0 and x[1]<=x[2],str(x))
        p.click('#hd96 [data-hd96=al]')
        if i==2:
            p.click('#rk95 button');p.wait_for_timeout(150);t.ol('erken kapatınca hediye yok',p.evaluate('S.hd96.n')==2);p.click('#hd96 [data-hd96=al]')
        p.wait_for_selector('#rk95 button.h');p.click('#rk95 button');p.wait_for_timeout(200)
        if i in(0,9):t.sh(f'alindi{i}')
        t.ol(f'{i+1}. gün alındı, ikincisi yok',p.evaluate('S.hd96.n')==i+1 and not p.query_selector('#hd96 [data-hd96=al]'))
        p.click('#hd96 [data-hd96=x]');p.wait_for_timeout(100);t.ol('düğme kalktı',not p.query_selector('.hd96b')) if i in(0,9) else None
    w=p.evaluate("S.kiliclar.filter(x=>x.hd)");pr=p.evaluate('S.para');t.ol('360 akçe ve bir kılıç',len(w)==1 and pr-para0==360,json.dumps([w,pr-para0]))
    t.ol('gücü aynı kalitedeki kılıçla bir',p.evaluate("silahGucu(S.kiliclar.find(x=>x.hd))===silahGucu({t:'kilic',q:45})"))
    p.evaluate("()=>{const i=S.kiliclar.findIndex(x=>x.hd);envKusan&&envKusan('w'+i);UI.sekme='envanter';UI.envSec=null;render();}") if p.evaluate("typeof envKusan")=='function' else p.evaluate("()=>{const i=S.kiliclar.findIndex(x=>x.hd),w=S.kiliclar.splice(i,1)[0];if(S.donanim.silah)S.kiliclar.push(S.donanim.silah);S.donanim.silah=w;UI.sekme='envanter';UI.envSec=null;render();}")
    p.wait_for_timeout(500);t.sh('envanter');t.ol('envanterde altın resim',p.evaluate("!!document.querySelector('.u76.hd')"))
    t.ol('hediye kılıç satılmaz',p.evaluate("()=>{S.kiliclar.push({t:'kilic',q:45,hd:'altin',ad:'x'});const n=S.kiliclar.length,a=S.para;kilicSat(n-1);const o=S.kiliclar.length===n&&S.para===a;S.kiliclar.pop();return o;}"))
    p.evaluate("()=>{const e=S.hd96;S.hd96=null;render();}");t.ol('yeni hayatta aynı gün yok',not p.query_selector('.hd96b'))
    p.evaluate("()=>{S.hd96={n:19,g:'',k:1};}");p.evaluate(HAZ);p.evaluate(GUN,40);p.click('.hd96b');p.click('#hd96 [data-hd96=al]');p.wait_for_selector('#rk95 button.h');a=p.evaluate('S.para');p.click('#rk95 button');p.wait_for_timeout(200)
    t.ol('ikinci turda kılıç yerine akçe',p.evaluate('S.para')==a+120 and p.evaluate("S.kiliclar.concat([S.donanim.silah]).filter(x=>x&&x.hd).length")==1)
    p.click('#hd96 [data-hd96=x]');p.evaluate(GUN,41);p.evaluate("()=>{window.__o=window.__ogr240;window.__ogr240=()=>true;render()}");t.ol('öğreticide yok',not p.query_selector('.hd96b'));p.evaluate("()=>{window.__ogr240=window.__o}")
    p.context.set_offline(True);p.evaluate('render()');t.ol('çevrimdışında yok',not p.query_selector('.hd96b'))
    p.evaluate("()=>{localStorage.setItem('tlh_rksiz_deneme','1');render()}");a=p.evaluate('S.para');p.click('.hd96b');p.click('#hd96 [data-hd96=al]');p.wait_for_timeout(200);t.ol('reklamsız sürümde izlemeden',p.evaluate('S.para')==a+20 and not p.query_selector('#rk95'));p.context.set_offline(False)
    p.evaluate("()=>{window.Date=window.__g0;const h=document.getElementById('hd96');if(h)h.remove();duelloBaslat({tip:'arena',ad:'Rüstem',hasar:10,kalan:6});render();}");p.wait_for_timeout(1500)
    IZ="()=>{const d=S.duello;d.tur=(d.tur||0)+1;d.anim={h:'sag',c:'vsol',t:'vur',vur:1,yedi:0};d.faz='sonuc';render();}"
    p.evaluate(IZ);b=0
    for i in range(6):
        p.wait_for_timeout(40);t.sh(f'duello{i}')
