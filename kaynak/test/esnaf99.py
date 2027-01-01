"""Hancı ve yaşlı tüccarla oturma (oyun_99_esnaf): 62 şehrin ikisi de açılır, konular gerçek değer söyler, sığar. Kullanım: esnaf99.py [en boy]. Hikâyelerin yolları: KIM=h,t lorddert99.py"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
T=open(os.path.dirname(os.path.abspath(__file__))+'/lord_konus.py').read()
SIF=re.search(r'^SIF="(.*)"$',T,re.M).group(1);SIGMA=T.split('SIGMA="""')[1].split('"""')[0]
KIR=r'[{}¦|@]|undefined|null|NaN|\[object'
with basla('/tmp/esnaf99',W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#bl79,#lh175ov,#yl199,#tk191{display:none!important}')
    J("()=>{"+SIF+"S.hikayeKart=null;S.kn99=null;S.es63=null;S.sb63=null;S.gd71=null;S.dd99=null;S.gorevler=[];S.para=5000}")
    yaz=lambda:J("()=>document.querySelector('#sl79').innerText");d=lambda w:J("(w)=>{const b=document.querySelector('#sl79 footer button[data-w='+w+']');if(!b)throw Error('yok '+w+': '+document.querySelector('#sl79 footer').textContent);b.click()}",w)
    # gerçek kapılar
    J("()=>{S.sehir='edirne';S.mod='sehir';S.panel='han';hanciAc();render()}");x=J("()=>{const b=document.querySelector('[data-t=sb63][data-k=hanci]');return b&&!b.disabled&&b.textContent}");ol('handa düğmesi var, hikâyenin adını söyler',x and 'Tek ayakkabı' in x,x);J("()=>document.querySelector('[data-t=sb63][data-k=hanci]').click()");pg.wait_for_timeout(300);t.sh('1hanci');ol('hancı açıldı','Mehmed Ağa' in yaz(),yaz());d('veda')
    J("()=>{S.hanciKonus=null;S.panel='tuccar';render();const b=document.querySelector('[data-a=tucSek][data-k=haber]');b.click()}");pg.wait_for_timeout(300);x=J("()=>{const b=document.querySelector('[data-t=sb63][data-k=tuccar]');return b&&!b.disabled}");ol('Sohbet ve haber’de tüccarın düğmesi',x);J("()=>document.querySelector('[data-t=sb63][data-k=tuccar]').click()");pg.wait_for_timeout(300);t.sh('2tuccar')
    d('uzun');ol('uzun sohbet eskisi gibi açılır',J("()=>__sb63.acik()"));J("()=>__sb63.kapat()")
    kot=[];ad={};n=0
    for c in J("()=>Object.keys(CITIES)"):
        for tip,L in (('hanci',['yer','yol','nasil']),('tuccar',['mal','usta','nasil'])):
            J("([t,c])=>{S.sehir=c;S.panel=t==='hanci'?'han':'tuccar';S.gun+=1;S.ceteler=[{id:'x',x:CITIES[c].x+3,y:CITIES[c].y,sayi:44},{id:'y',x:CITIES[c].x,y:CITIES[c].y+8,sayi:12}];__es63.ac(t,c)}",[tip,c]);x=J(SIGMA)
            if x:kot.append((c,tip,'liste',x))
            if tip=='tuccar':ad[c]=J("()=>document.querySelector('#sl79 header b').textContent")
            for w in L:
                d(w);m=yaz();x=J(SIGMA);n+=1
                if x or re.search(KIR,m):kot.append((c,tip,w,x,m[-300:]))
                if w=='yol' and not('doğu tarafında, 44 kişilik' in m and '1 çete daha' in m):kot.append((c,'yol',m))
                if w=='nasil' and J("()=>!!document.querySelector('#sl79 [data-w=nscvp]')"):d('nscvp');x=J(SIGMA);x and kot.append((c,tip,'cevap',x))
            J("()=>__sl79.kapat()")
    ol('%d konu 124 kişide sığıyor ve temiz'%n,not kot,kot[:6]);print(sorted(ad.items())[:12])
    x=[k for k in J("()=>Object.keys(HANLAR)") if not J("(c)=>Object.values(__ld99.coz()).some(z=>z.kim==='h:'+c&&z.yer)",k)];ol('her hancının hikâyesi ve şehir sözü var',not x,x);x=[k for k in J("()=>Object.keys(CITIES)") if not J("(c)=>Object.values(__ld99.coz()).some(z=>z.kim==='t:'+c)",k)];ol('her tüccarın hikâyesi var',not x,x)
    # tüccarın önerdiği mal gerçekten daha pahalı satılır
    x=J("()=>{const o=[];for(const c of Object.keys(CITIES)){const s=__es63.gotur(c),m=/^(.+?) al, (.+) götür/.exec(s);if(!m)continue;const g=Object.keys(MALLAR).find(k=>MALLAR[k].ad===m[1]),k=Object.keys(CITIES).find(k=>ekle(CITIES[k].ad,'ye')===m[2]);if(!g||!k||fiyat(k,g)<=fiyat(c,g))o.push(s)}return o}");ol('fiyat sözü doğru',not x,x[:4]);print(J("()=>['edirne','venedik','moskova'].map(c=>__es63.gotur(c)+' | '+__es63.usta(c))"))
    # zincir: heybe İstanbul’dan Belgrad’a
    J("()=>{S.kn99=null;S.es63=null}")
    def git(c):J("(c)=>{S.gun+=12;S.sehir=c;S.panel='han';render();__es63.ac('hanci',c)}",c);d('kn_hikaye')
    def sec(*L):
        for i,m in enumerate(L):
            if i:d('ldsur')
            J("(m)=>{const b=[...document.querySelectorAll('#sl79 [data-w=ldcvp]')].find(x=>x.textContent.includes(m));if(!b)throw Error('cevap yok '+m+': '+document.querySelector('#sl79 footer').textContent);b.click()}",m)
        return J("()=>document.querySelector('#sl79 main').textContent")
    git('istanbul');sec('ben sorarım');git('istanbul');m=sec('Sildin mi','Bırakırım');ol('zincir Görevler’e yazılır','Mehmed Ağa, Edirne' in m,m[-200:]);x=J("()=>__ld99.gorevler().map(g=>g.ip)");ol('nerede olduğu yazar',x==['Edirne hanı › Hancı › Otur, uzun uzun konuş'],x)
    git('edirne');sec('un serp');git('edirne');sec('Ne yaptın','Uğrarım');git('sofya');sec('Kapıyı çal');git('sofya');sec('Şehri alıp','Götürürüm');git('belgrad');sec('Çizgi eğri');git('belgrad');d_=sec('Çizgiyi sildin');d('ldsur');m=J("()=>document.querySelector('#sl79 main').textContent");ol('heybe sahibine ulaşır','İsmail! Heyben' in m,m[-200:]);t.sh('3son')
