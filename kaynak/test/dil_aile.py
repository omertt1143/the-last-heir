#!/usr/bin/env python3
"""Aile olayları, isyan eden oğul, prenses ve kazanılan yoldaşların İngilizcesi: isyan.py, prenses.py, yoldaslar.py'deki gezintileri yürütür, her cümleyi sözlükten geçirir.
Eksikler /tmp/dil_aile.txt"""
import os,sys,re
os.environ['DIL']='en'
from ortak70 import basla,K
def al(d,n=0):return open(f'{K}/kaynak/test/{d}.py',encoding='utf-8').read().split('r=pg.evaluate("""')[n+1].split('"""')[0].replace('\\\\','\\')
SAR=r"""()=>{const D=__dil;D.eksik=new Map();window.__gor=0;const f=(x,d)=>{if(typeof x==='string'){if(/\p{L}{2}/u.test(x)){__gor++;const t=x.replace(/<[^>]*>/g,'');const y=D.cevir(t);if(y===t)D.eksik.set(t,1);}}};
 const g=o=>{if(!o)return;[o.ad,o.kim,o.anlat,o.soz].forEach(x=>f(x));(o.sec||[]).forEach(s=>{f(s[0]);f(s[2]);});(Array.isArray(o.chg)?o.chg:[]).forEach(c=>f(Array.isArray(c)?c[0]:c));if(o.devam)g(o.devam);};
 for(const id in __h53.BY){const E=__h53.BY[id];['kur','sec'].forEach(a=>{const e=E[a];if(!e||e.__s)return;E[a]=function(){const r=e.apply(this,arguments);try{g(r)}catch(x){}return r;};E[a].__s=1;});}}"""
EV=r"""()=>{const h=[];const sak=JSON.stringify(S),E=__h53.BY;let n=0;for(const c of ['erkek','kadin'])for(const id of Object.keys(E).filter(x=>/^h_/.test(x)))for(let t=0;t<4;t++)for(const nk of ['a1','b1'])for(const sk of [0,1,2,3,4,5]){try{S=JSON.parse(sak);S.cins=c;S.para=90000;S.beceri=Object.assign({},S.beceri);if(t%2)for(const k in S.beceri)S.beceri[k]=100;else for(const k in S.beceri)S.beceri[k]=1;const ks=S.kisiler.filter(k=>k.cins==='k'),v={a:ks[0].id,b:(ks[1]||ks[0]).id,c:'Selim',d:'Kasım',n:300,k:'vergi',t:['lord','kervan','sinir'][t%3],yer:'bursa',s:'bursa',ok:t%2};S.cocuklar[0].bag=t*30;S.sehir=t%2?'istanbul':'bursa';const e=E[id];const o=e.kur(v);if(!o||!o.sec||!o.sec[sk])continue;e.sec(o.sec[sk][1],v);n++;}catch(x){h.push(id+' '+x.message.slice(0,70));}}S=JSON.parse(sak);return [n,[...new Set(h)]];}"""
if __name__=='__main__':
    with basla('/tmp/da',414,726) as T:
        pg=T.pg;T.kur();pg.evaluate(SAR);KUR=open(K+'/kaynak/test/isyan.py',encoding='utf-8').read().split('KUR="""')[1].split('"""')[0].replace('\\\\','\\')
        print('ev',pg.evaluate(EV));r=pg.evaluate(al('isyan'),KUR);print('isyan',r['n'],r['k'][:3]);T.kur(bag=70);r=pg.evaluate(al('prenses'));print('prenses',r['n'],r['k'][:3])
        try:
            T.kur(bag=70);r=pg.evaluate(al('yoldaslar'));print('yoldaş',str(r)[:200])
        except Exception as e:print('yoldaş',str(e)[:200])
        ad=re.compile(r"^[\W\d_]*[A-ZÇĞİÖŞÜ][\w'’çğıöşü-]*( [A-ZÇĞİÖŞÜ][\w'’çğıöşü-]*){0,2}[\W_]*$")
        L=[x for x in pg.evaluate("()=>[...__dil.eksik.keys()]") if re.search('[a-zçğıöşü]{3}',x) and not ad.match(x) and not re.search(r'^\W*[A-ZÇĞİÖŞÜ]\w+ [+−]\d+$|^\W*[+−]?[\d.]+ akçe$|  |\{\w+\}|undefined',x)]
        open('/tmp/dil_aile.txt','w',encoding='utf-8').write('\n'.join(sorted(L)));print(pg.evaluate('__gor'),'yazı');T.ol('aile hikâyeleri çevrildi',not L,len(L))
        for x in sorted(L)[:70]:print('  ',x[:230])
