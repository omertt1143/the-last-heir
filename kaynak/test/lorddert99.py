"""Beylerin kendi dertleri (oyun_99_lorddert): bütün yollar biter, her bölüm ve sahne sığar. Kullanım: lorddert99.py [en boy] [bölüm/kaç] [oyun sayısı]; bölüm yalnız sığma denetimini paylaştırır (1/4 … 4/4 aynı anda çalışabilir)."""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
BOL=[int(x) for x in sys.argv[3].split('/')] if len(sys.argv)>3 else [1,1];OYUN=int(sys.argv[4]) if len(sys.argv)>4 else 200
L=open(os.path.dirname(os.path.abspath(__file__))+'/lord_konus.py').read()
SIF=re.search(r'^SIF="(.*)"$',L,re.M).group(1);SIGMA=L.split('SIGMA="""')[1].split('"""')[0]
KIR=r'[{}¦|@]|undefined|null|NaN|\biz=|(?:^|\s)[?!][a-zçğıöşü_]\w*'
with basla('/tmp/lorddert99_%d'%BOL[0],W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#bl79,#lh175ov,#yl199{display:none!important}')
    def hal(c,il=60,ek=''):
        J("([c,i,e])=>{const STK=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:(typeof k==='string'&&MALLAR[k]?99:undefined)});"+SIF+"const bk=c;c=__ld99.SH(c);S.gun=1800;S.sehir=c;S.itibar=90000;S.para=9000;S.lordIliski={};S.lordIliski[c]=i;S.d155=null;if(bk!==c&&bk[0]==='b')__d155.D().bey[bk.slice(2)].il=i;S.stok=STK();S.kabulIzin={};S.kabulGun={};S.sl79=null;S.sy79=null;S.kn99=null;S.gd71=null;S.gorevler=[];S.dd99=null;S.kt99={sr:new Proxy({},{get:()=>S.gun})};eval(e);S.panel=bk!==c&&bk[0]!=='b'?'han':'lord';render();if(bk!==c&&bk[0]!=='b')__es63.ac(bk[0]==='h'?'hanci':'tuccar',c);else if(bk!==c)krlTik('krl',{dataset:{t:'sl79',k:'bey'}});else __sl79.ac();document.querySelectorAll('#tk191,#sonkart').forEach(e=>e.remove())}",[c,il,ek])
    bas=lambda m:J("(m)=>{const b=document.querySelector('#sl79 footer button[data-w=\"'+m+'\"]');if(!b||b.disabled)throw Error('yok '+m+': '+document.querySelector('#sl79 footer').textContent);b.click()}",m)
    yaz=lambda:J("()=>document.querySelector('#sl79 main').textContent")
    J('()=>{S.gun=1800}')
    AG=J("()=>Object.fromEntries(Object.entries(__ld99.coz()).filter(([k,z])=>z.kim).map(([k,z])=>[k,z.kim]))");KIM=os.environ.get('KIM');AG={a:c for a,c in AG.items() if not KIM or (c[0] in KIM.split(',') if c[1]==':' else 's' in KIM.split(','))}# KIM=h,t esnaf · b,s beyler
    AG_=AG;print(AG)
    x=J("()=>Object.values(__ld99.coz()).map(z=>z.kim).filter(c=>c).filter(c=>!__ld99.uygunBey(c)||!__ld99.adi(c)||!CITIES[__ld99.SH(c)])");ol('her hikâyenin sahibi var, hükümdar değil',not x,x)
    x=J("()=>{const C=__ld99.coz(),o=[];for(const k in C)if(C[k].ses&&__sl79.huy(C[k].kim)!==C[k].ses)o.push(k);return o}");ol('hikâyesi olan bey kendi ağzıyla konuşur',not x,x)
    if 'sert' in AG:c=AG['sert'];hal(c,10);ol('ilişki yetmeden görünmez',J("(c)=>__ld99.dugme(c)===null",c))
    # bütün yollar: her cevap dizisi bir sona varır
    r=J("""(AG)=>{const o={hata:[],son:{},yol:0};const K=JSON.stringify,IZ=[...new Set(String(LDERT_SOZ).match(/z_\\w+/g))];for(const a in AG){const c=AG[a],OYUN=OYSAY;const Z=__ld99.coz()[a],zn=Z.zn,E=zn&&__zn67.ZN[zn].d.gel;const sh=__ld99.SH(c),SET=()=>{Object.values(AG).forEach(k=>{if(k[1]===':'&&k[0]!=='b')return;if(k[1]===':')__d155.D().bey[k.slice(2)].il=70;else S.lordIliski[k]=70});S.stok={};Object.keys(MALLAR).forEach(k=>S.stok[k]=99);S.para=9000;};const sr=Object.values(zn?LDERT_ZN[zn].d.a:{}).map(x=>x[3]&&x[3].is).filter(Boolean).map(f=>{const v={};f(v);return v.r});
      for(let t=0;t<OYUN;t++){let k=t*7919+13;const sec=n=>{k=(k*1103515245+12345)&0x7fffffff;return (k>>8)%n};S.kn99=null;__ld99.H();if(sec(2)){S.kn99.h.$z={};S.kn99.h.$z[a]='konya';}if(sec(2)){S.kn99.h.$i={};IZ.forEach(k=>S.kn99.h.$i[k]=1);}S.gorevler=[];S.zn67={};S.sehir=sh;S.lordIliski={};SET();S.gun=1800;/* 1554: Amasya’da şehzade yok */let g=0,bit=null;
       while(g++<60){S.gun+=20;const yk=__ld99.nerede(a);if(yk!==c){o.gz=(o.gz||0)+1;if(!__ld99.uygunBey(yk))o.hata.push(a+' '+yk+' uygun değil');if(!__ld99.gorevler().some(g=>g.c===__ld99.SH(yk)&&g.ik==='📜'))o.hata.push(a+' yol görevlerde yok');const dd=__ld99.dugme(c);if(!dd||!dd[3])o.hata.push(a+' sahibi beklemiyor');if(sec(6)===0){S.gun+=70;__ld99.dugme(c);continue;}}S.sehir=__ld99.SH(yk);const q=__ld99.ac(yk);if(!q){const d=__ld99.dugme(c),z=zn&&__zn67.D()[zn];if(S.gorevler.length){const g=S.gorevler[0];if(!g.ld)o.hata.push('ld yok');if(sec(2)){gorevBitir(g,'x');}S.gorevler=[];S.ceteler=(S.ceteler||[]).slice(0,40);SET();continue;}if(z&&z.d!=='son'){if(!(__zn67.yeri(z,E)))o.hata.push(a+' yer yok');z.d='son';z.v.r=sr[sec(sr.length)];continue;}const h=__ld99.H()[a];if(h&&h.bit){bit=h.gor[h.gor.length-1];break;}if(d){SET();continue;}o.hata.push(a+' takıldı '+K(h));break;}
        let u=q,m=0;while(u&&m++<6){if(!u.o.length||!u.l.length){o.hata.push(a+' boş tur');break;}const A=u.o.filter(y=>!y.d);if(!A.length){o.hata.push(a+' hepsi kapalı');break;}const q=A[sec(A.length)],r=q.f(q.dama?sec(2):undefined);u=r.sur?r.sur():null;}SET();}
       if(!bit)o.hata.push(a+' bitmedi');else o.son[a+'.'+bit]=(o.son[a+'.'+bit]||0)+1;o.yol++;}}o.hata=[...new Set(o.hata)].slice(0,8);return o}""".replace("OYSAY",str(OYUN)),AG)
    ol('%d rastgele oyun bir sona varır'%r['yol'],not r['hata'],r['hata']);print(r['son'])
    b=J("(AL)=>{const o=[];const C=__ld99.coz();for(const a of AL)C[a].L.filter(s=>s.son).forEach(s=>o.push(a+'.'+s.id));return o}",list(AG));x=[k for k in b if k not in r['son']];ol('bütün sonlara varılabilir',not x,x)
    # her bölüm, tur, cevap ekrana sığar
    kot=[];n=0
    for a,c0 in list(AG.items())[BOL[0]-1::BOL[1]]:
        for s in J("(a)=>__ld99.coz()[a].L.map(s=>[s.id,s.n.length,s.yer||null,[...new Set(s.n.flatMap(n=>n.h.map(h=>h.v||h.y).concat(n.o.map(h=>h.v||h.y))).filter(Boolean))]])",a):
            c=s[2] or c0
            for fl in ([None]+s[3]):
                for nd in range(s[1]):
                    i=0
                    while i<4:
                        hal(c,60,"S.zn67={};__ld99.H()['%s']={a:'%s|'+__ld99.adi('%s'),c:'%s',gor:[],ic:'%s',n:%d,top:0,g:S.gun,b:{%s},yz:1};__ld99.H().$i={%s}"%(a,c0,c0,c0,s[0],nd,(fl+':1') if fl and fl[:2]!='z_' else '',(fl+':1') if fl and fl[:2]=='z_' else ''))
                        if c[1]!=':':bas('konular')
                        if i==0 and nd==0:
                            x=J(SIGMA)
                            if x:kot.append((a,s[0],'liste',x))
                        bas('kn_hikaye');m=yaz();x=J(SIGMA)
                        if x:kot.append((a,s[0],nd,x))
                        k=J("()=>document.querySelectorAll('#sl79 [data-w=ldcvp]').length")
                        if J("(i)=>{const b=document.querySelectorAll('#sl79 [data-w=ldcvp]')[i];return !!b&&b.disabled}",i):kot.append((a,s[0],nd,i,'kapalı'));break
                        if i>=k:break
                        J("(i)=>document.querySelectorAll('#sl79 [data-w=ldcvp]')[i].click()",i);n+=1
                        if J("()=>__dama66.acik()"):pg.wait_for_timeout(400);t.sh('dama');ol('dama tahtası önde',J("()=>!!document.elementFromPoint(innerWidth/2,innerHeight/2).closest('#dm66')"));J("()=>__dama66.D.bitir(1)");J("()=>document.querySelector('#dm66 [data-d=tamam]').click()");pg.wait_for_timeout(200);ol('dama bitince konuşma döner',J("()=>!document.getElementById('sl79').hidden&&/fısıldaşıyor/.test(document.querySelector('#sl79 main').textContent)"))
                        m+=yaz();x=J(SIGMA)
                        if x:kot.append((a,s[0],nd,i,x))
                        if re.search(KIR,m):kot.append((a,s[0],nd,i,m))
                        i+=1
    ol('%d cevap sığıyor ve temiz'%n,not kot,kot[:8])
    if BOL[0]>1 or KIM:
        if os.environ.get('DIL')=='en':pg.wait_for_timeout(400);os.makedirs('/tmp/dil_topla',exist_ok=True);open('/tmp/dil_topla/lorddert99_%d.json'%BOL[0],'w').write(J("localStorage.getItem('__ek')||'{}'"))
        print('BÖLÜM TEMİZ' if not kot else 'BÖLÜM SORUNLU',flush=True);os._exit(0 if not kot else 1)
    c=AG['sert'];hal(c,60);bas('konular');t.sh('1liste');bas('kn_hikaye');t.sh('2bolum')
    # sahneler: kurulur, sığar, sonucu beye döner
    for a,c in [(a,c) for a,c in AG.items() if J("(a)=>!!__ld99.coz()[a].zn",a)]:
        hal(c,60);z=J("(a)=>__ld99.coz()[a].zn",a)
        J("([a,c])=>{__ld99.H()[a]={a:c+'|'+__ld99.adi(c),c:c,gor:['1','2','3'],g:S.gun-40,b:{yol:1},n:0};if(a==='taras')__ld99.H()[a].gor=['1'];else if(a!=='sert')__ld99.H()[a].gor=['1','2'];__ld99.dugme(c);__sl79.kapat()}",[a,c])
        ol(a+': sahne Görevler’de',J("(z)=>{const L=__sade228(__gorev203?__gorev203():[]);return JSON.stringify(L).includes(LDERT_ZN[z].isim)}",z))
        ol(a+': handa çıkar',J("([z])=>{const v=__zn67.D()[z].v;S.sehir=v.c;S.panel='han';S.mod='sehir';return __zn67.uygun(z)}",[z]),J("(z)=>__zn67.D()[z]",z))
        A=J("(z)=>Object.keys(LDERT_ZN[z].d.a)",z);kt=[]
        for k in A:
            J("([z,k])=>{S.olay161=null;__ol161.olayBaslat(__zn67.ZN[z].d.gel.E,false);if(k!=='bas'){const E=__zn67.ZN[z].d.gel.E;}render()}",[z,k]);pg.wait_for_timeout(250)
            if k=='bas':t.sh('sahne_'+a);x=t.sig();kt+=x
        # sahne boyunca bas
        J("(z)=>{const E=__zn67.ZN[z].d.gel.E,x=E.kur();const son=Object.entries(LDERT_ZN[z].d.a).find(e=>e[1][3]&&e[1][3].is)[0];E.sec(son,x);S.olay161=null;S.panel=null}",z)
        ol(a+': sahne sığar',not kt,kt);ol(a+': iş bitince bey çağırır',J("()=>__ld99.gorevler().length===1") and J("(c)=>{const d=__ld99.dugme(c);return d&&!d[3]}",c),J("(c)=>[__ld99.gorevler(),__ld99.dugme(c)]",c))
        J("()=>{S.zn67={};S.kn99=null}")
    # savaş beyi: düğme, görev, mal ve ödül
    hal('b:durak',5,"S.stok={}");t.sh('3bey');x=J(SIGMA);ol('savaş beyi ekranı sığar',not x,x);bas('kn_hikaye');J("()=>document.querySelectorAll('#sl79 [data-w=ldcvp]')[1].click()");bas('ldsur');ol('malı yetmeyenin seçeneği kapalı',J("()=>{const b=document.querySelectorAll('#sl79 [data-w=ldcvp]')[0];return b.disabled&&/20 buğday/.test(b.textContent)}"));t.sh('4mal');x=J("()=>__ld99.gorevler()");ol('istenen mal Görevler’de',len(x)==1 and 'buğday' in x[0]['m'],x)
    hal('b:durak',5,"__ld99.H().durak={a:'b:durak|'+__ld99.adi('b:durak'),c:'b:durak',gor:['1'],g:S.gun-20,b:{soz:1},n:0,top:0}");bas('kn_hikaye');J("()=>document.querySelectorAll('#sl79 [data-w=ldcvp]')[0].click()");t.sh('5gorev');ol('çete görevi haritaya yazılır',J("()=>S.gorevler.length===1&&S.gorevler[0].tur==='haydut'&&S.gorevler[0].ld===1&&/verdiği görevi/.test(__ld99.dugme('b:durak')[2])"),yaz())
    J("()=>{const g=S.gorevler[0];gorevBitir(g,'x');S.gorevler=[];S.gun+=1}");x=J("()=>__ld99.gorevler()");ol('görev bitince haber bekler',len(x)==1,x)
