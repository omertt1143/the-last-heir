"""Lordla konuyu sen aç (oyun_99_konu): her ağız, her konu, her cevap; sığma, bekleme, sınır, iz, görev. Kullanım: konu99.py [en boy]"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
L=open(os.path.dirname(os.path.abspath(__file__))+'/lord_konus.py').read()
SIF=re.search(r'^SIF="(.*)"$',L,re.M).group(1);SIGMA=L.split('SIGMA="""')[1].split('"""')[0]
with basla('/tmp/konu99',W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#lh175ov,#yl199{display:none!important}')
    def hal(c,il=5,ek=''):
        J("([c,i,e])=>{"+SIF+"S.sehir=c;S.itibar=90000;S.para=9000;S.lordIliski={};S.lordIliski[c]=i;S.kabulIzin={};S.kabulGun={};S.sl79=null;S.sy79=null;S.kn99=null;S.gd71=null;S.gorevler=[];S.dd99=null;S.kt99={sr:new Proxy({},{get:()=>S.gun})};eval(e);S.panel='lord';render();__sl79.ac();document.querySelectorAll('#tk191,#sonkart').forEach(e=>e.remove())}",[c,il,ek])
    bas=lambda m:J("(m)=>{const b=document.querySelector('#sl79 footer button[data-w=\"'+m+'\"]');if(!b)throw Error('yok '+m+': '+document.querySelector('#sl79 footer').textContent);b.click()}",m)
    yaz=lambda:J("()=>document.querySelector('#sl79 main').textContent")
    # biçim
    x=J("""()=>{const C=__kn99.coz(),o=[];['sert','hesap','bilge','sen'].forEach(a=>__kn99.KONU.forEach(k=>{const L=C[a+'.'+k[0]];if(!L)return o.push('yok '+a+k[0]);['a','b','c'].forEach(i=>{if(!L.find(s=>s.id.endsWith('.'+i)&&s.a!=null))o.push(a+k[0]+i)});}));Object.values(C).flat().forEach(s=>{if(!s.h[0]||s.o.length<2||s.o.some(q=>!q.t||!q.k||/\\|/.test(q.k)))o.push('bozuk '+s.id)});return o}""");ol('bütün sahneler tam',not x,x)
    print(J("()=>{const C=Object.values(__kn99.coz()).flat();return C.length+' sahne, '+C.reduce((a,s)=>a+s.o.length,0)+' cevap'}"))
    x=J("()=>Object.keys(CITY_EK).map(c=>[c,__kn99.liste(c).length,__kn99.dusman(c)]).filter(x=>x[1]<3)");ol('her lordda konu var',not x,x)
    # menü ve ilk konuşma
    hal('edirne');x=J(SIGMA);ol('ana menü sığıyor',not x,x);t.sh('1kok');bas('konular');x=J(SIGMA);ol('konu listesi sığıyor',not x,x);t.sh('2konular');bas('kn_vergi');x=J(SIGMA);ol('konu sığıyor',not x,x);t.sh('3vergi');bas('kncvp');t.sh('4cevap');x=J(SIGMA);ol('cevap sığıyor',not x,x)
    bas('konular');ol('aynı konu bekler',J("()=>document.querySelector('[data-w=kn_vergi]').disabled"))
    # her sahnenin her cevabı ekrana sığar, yer tutucu kalmaz
    kot=[];kac=0
    AG=J("()=>{const o={};Object.keys(CITY_EK).forEach(c=>{const h=__sl79.huy(c);if(!o[h]&&!__t152.rulerOf(c)&&__kn99.komsu(c)&&!/ardinal|Türbe|eclis|Beyleri/.test(CITY_EK[c].unvan+CITY_EK[c].lord))o[h]=c;});o.R=Object.keys(CITY_EK).find(c=>__t152.rulerOf(c));return o}");print(AG)
    for a,c in AG.items():
        for k in (['aile'] if a=='R' else ['savas','vergi','komsu','aile','ben']):
            S0=J("([a,k])=>__kn99.coz()[a+'.'+k].map(s=>[s.id,s.a,s.iz,s.hal,s.o.length])",[a,k])
            for sid,mn,iz,hl,n in S0:
                for i in range(n):
                    hal(c,60 if mn is None else max(mn,5),"const d=__kn99.D(S.sehir);d.r=__kn99.coz()['%s.%s'].map(s=>s.id).filter(x=>x!=='%s');%s"%(a,k,sid,"d.iz['%s']=S.gun-9;"%iz if iz else ''))
                    J("(h)=>{__kn99.zor=h}",hl)
                    bas('konular');bas('kn_'+k)
                    if i==0:
                        x=J(SIGMA)
                        if x:kot.append((sid,x))
                    b=pg.locator('#sl79 [data-w=kncvp]');m=yaz()
                    if b.count()<=i:continue
                    J("(i)=>document.querySelectorAll('#sl79 [data-w=kncvp]')[i].click()",i);kac+=1;m+=yaz();x=J(SIGMA)
                    if x:kot.append((sid,i,x))
                    if re.search(r'[{}¦|]|undefined|null|NaN',m):kot.append((sid,i,m[:200]))
    J('()=>{__kn99.zor=null}')
    ol('%d konuşma sığıyor ve temiz'%kac,not kot,kot[:12])
    # sınır
    hal('edirne',45);J("()=>{for(let g=0;g<5;g++)__kn99.KONU.forEach(k=>{S.kn99&&(__kn99.D('edirne').g={});const q=__kn99.ac(k[0],'edirne');if(q){const o=q.o[0];o.f()}})}");ol('haftalık ilişki sınırı',J("()=>S.lordIliski.edirne<=53"),J("()=>S.lordIliski.edirne"))
    # yalan
    hal('edirne',20,"__kn99.D('edirne').iz.yalan=S.gun-9");bas('konular');bas('kn_ben');ol('yalan yüzüne vurulur',re.search('yalan|Tutmadı|doğru değildi|uydurmuştun',yaz()) is not None,yaz());t.sh('5yalan')
    # görev
    c=AG['sert'];hal(c,45,"const d=__kn99.D(S.sehir);d.r=['sert.komsu.a','sert.komsu.b']");bas('konular');bas('kn_komsu');t.sh('6mektup');bas('kncvp');ol('mektup görevi yazılır',J("()=>S.gorevler.length===1&&S.gorevler[0].tur==='mektup'"),yaz());x=J(SIGMA);ol('görev cevabı sığıyor',not x,x);t.sh('7gorev')
    # uzun oyun: konu hiç tükenmez
    x=J("()=>{const o=[];Object.keys(CITY_EK).forEach(c=>{S.lordIliski[c]=80;for(let g=0;g<9;g++){S.gun+=9;__kn99.liste(c).forEach(k=>{const q=__kn99.ac(k[0],c);if(!q||!q.o.length)o.push(c+k[0]);else q.o[g%q.o.length].f();S.gorevler=[];});}});return o}");ol('hiçbir lordda konu tükenmez',not x,x[:5])
