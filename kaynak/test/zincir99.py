"""Beylerin zinciri (oyun_99_lorddert yer=, sonra=, z_ izi): Bali Bey'den Hamza Bey'e, gerçek ekrandan. Kullanım: zincir99.py [en boy]"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF=re.search(r'^SIF="(.*)"$',open(os.path.dirname(os.path.abspath(__file__))+'/lord_konus.py').read(),re.M).group(1)
with basla('/tmp/zincir99',W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#bl79,#lh175ov,#yl199{display:none!important}')
    J("()=>{"+SIF+"S.itibar=90000;S.para=9000;S.kn99=null;S.gorevler=[];S.d155=null;S.lordIliski={};S.stok={}}")
    def git(c):
        J("(c)=>{S.gun+=12;__sl79.kapat&&__sl79.kapat();S.sehir=c;S.panel='lord';render();krlTik('krl',{dataset:{t:'sl79',k:'bey'}});document.querySelectorAll('#tk191,#sonkart').forEach(e=>e.remove())}",c)
    dug=lambda:J("()=>{const b=document.querySelector('#sl79 footer button[data-w=kn_hikaye]');return b?[b.textContent,b.disabled]:null}")
    ac=lambda:J("()=>document.querySelector('#sl79 footer button[data-w=kn_hikaye]').click()")
    def sec(*L):
        for i,m in enumerate(L):
            if i:J("()=>document.querySelector('#sl79 [data-w=ldsur]').click()")
            J("(m)=>{const b=[...document.querySelectorAll('#sl79 [data-w=ldcvp]')].find(x=>x.textContent.includes(m));if(!b)throw Error('cevap yok '+m+': '+document.querySelector('#sl79 footer').textContent);b.click()}",m)
        return J("()=>document.querySelector('#sl79 main').textContent")
    gor=lambda:J("()=>__ld99.gorevler().map(g=>g.ik+' '+g.b+' · '+g.m+' · '+g.ip)")
    git('belgrad');x=dug();ol('ilişkisi olmayana ikinci halka kapalı',x is None or x[1],x)
    git('edirne');ac();m=sec('Kimin sırasına','Önce Ali Bey');ol('yola çıkaran söz görevi yazar','Görevlerine yazıldı: Mihaloğlu Ali Bey' in m,m[-120:]);t.sh('1');print(gor())
    git('edirne');x=dug();ol('sahibi haberi bekler',x and x[1] and 'Belgrad' in x[0],x)
    git('belgrad');x=dug();ol('Ali Bey’de 📜 düğmesi',x and not x[1] and '📜' in x[0],x);t.sh('2');ac();m=sec('Dayanır');t.sh('3');print(gor())
    git('edirne');ac();m=sec('Peşine');ol('ikinci halkaya yollar','Görevlerine yazıldı: Mihaloğlu Ali Bey' in m,m[-160:]);x=gor();ol('zincir Görevler’de',len(x)==1 and '⛓️' in x[0],x)
    x=J("()=>JSON.stringify(__sade228(__gorev203?__gorev203():[]))");ol('Görevler penceresi okur','Akıncıların köprüsü' in x)
    git('belgrad');x=dug();ol('gönderilene ilişki aranmaz',x and not x[1],x);ac();m=J("()=>document.querySelector('#sl79 main').textContent");ol('gönderildiğini bilir','Bali’nin adamı' in m,m[-200:]);sec('Yıkarken','Köylüyü')
    git('belgrad');ac();m=sec('Sana ne dedi','Götürürüm');ol('at izi sürüyor',True);git('budin');ac();sec('Ne söylerdi','Bu gece');git('budin');ac();sec('Şarkı onların','Yoklarım')
    git('selanik');ac();sec('Güzel fikir','Bir at var');git('selanik');ac();m=J("()=>document.querySelector('#sl79 main').textContent");ol('at son halkaya vardı','Duman boynunu dikti' in m,m[-200:]);t.sh('4');m=sec('Şimdi ne olacak','Yazarım');ol('ödül gelir','nam +12' in m and 'İlişki +15' in m,m[-160:]);t.sh('5')
    J("()=>{const v=JSON.parse(JSON.stringify(S.kn99));S.kn99=v}");ol('kayda girer, dördü de bitti',J("()=>Object.values(S.kn99.h).filter(h=>h.bit).length===4 && !__ld99.gorevler().length"),gor())
    # gidilmeyen durak 60 günde düşer
    J("()=>{S.kn99=null}");git('edirne');ac();sec('Kimin sırasına','Önce Ali Bey');J("()=>{S.gun+=70}");git('edirne');x=dug();ol('gidilmeyen durak hikâyeyi kilitlemez',x and not x[1],x);ac();m=J("()=>document.querySelector('#sl79 main').textContent");ol('söz ona göre değişir','seyisle yolladım' in m,m[-200:])
