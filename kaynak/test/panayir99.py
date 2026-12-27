"""Panayır ve Gezgin Kumpanya (oyun_99_panayir + tiyatro/): yılda iki kez mi, yeri en az kuşatılmışlardan mı, hangi oyunu oynuyor, etkisi gerçek mi.
python3 kaynak/test/panayir99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/pan99/"""
import sys
sys.path.insert(0,__file__.rsplit('/',1)[0])
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
with basla('/tmp/pan99',W,H) as t:
    pg=t.pg;t.kur();E=lambda s:pg.evaluate(s)
    E("""()=>{window.__tz=()=>{['konusma','hikayeKart','olay161','son','aw','tanis','sohbet','parsomen','huzur','enc','yerOlay','dv67','esirSecim','esir207','kov218','savas','aktif','hedef'].forEach(k=>{S[k]=null});const e=document.getElementById('dv67');if(e)e.remove()};
     window.__pan0=(o)=>{S.pan99=null;S.rp229z=null;S.mulk={};S.es=null;S.gun=400;S.sehir='istanbul';S.kusatma=null;S.cins='erkek';__tz();__pan99.D();Object.assign(S.pan99,o||{})};__pan0();
     S.al99={gl:{},son:9e9,yen:9e9};S.om99&&(S.om99.son=9e9)}""")
    r=E("""()=>{const L=[],g0=S.gun;for(let g=g0;g<g0+365*3;g++){S.gun=g;__pan99.gun();const p=S.pan99.p;if(p&&(!L.length||L[L.length-1].b!==p.b))L.push({b:p.b,s:p.s,c:p.c,m:p.m,d:g,mv:(()=>{const a=S.gun;S.gun=p.b;const m=mevsim();S.gun=a;return m})()})}return L}""")
    t.ol('3 yılda 6 panayır',len(r)==6,r);t.ol('biri baharda biri güzde, 12 gün, en çok 30 gün önce belli',all(x['s']-x['b']==12 and x['b']-x['d']<=30 and x['mv']==('sonbahar' if x['m']=='güz' else 'ilkbahar') for x in r),r)
    r=E("""()=>{__pan0();const A=Object.keys(CITIES),az=A.slice(-5);A.forEach(c=>S.pan99.kus[c]=az.includes(c)?1:2+A.indexOf(c)%3);const g=new Set();for(let i=0;i<60;i++)g.add(__pan99.yerSec());const a=[...g].every(c=>az.includes(c))&&g.size>1;
      __pan0();S.mulk={bursa:{huzur:60,kusat:{k:'saf',bit:S.gun+5}}};__pan99.izle();__pan99.izle();const b=S.pan99.kus.bursa===1;let k=0;for(let i=0;i<80;i++)if(__pan99.yerSec()==='bursa')k++;S.mulk={};
      __pan0();S.sahip=S.sahip||{};const e=sahipOf('edirne');S.sahip.edirne=e==='saf'?'ven':'saf';__pan99.izle();const c=S.pan99.kus.edirne===1;S.sahip.edirne=e;
      S.sf194={L:[{durum:'yuruyor',var:S.gun+1,hedef:'konya',k:'saf',x:'osm'}],say:1,son:0,ben:null,gec:[]};__pan99.izle();__pan99.izle();const d=S.pan99.kus.konya===1;S.sf194.L=[];return [a,b,k===0,c,d]}""")
    for ad,x in zip(('yer en az kuşatılmışlardan','kendi şehrindeki kuşatma bir kez sayılır','kuşatma altındaki şehir seçilmez','el değiştiren şehir sayılır','devletlerin seferi sayılır'),r):t.ol(ad,x)
    t.ol('haber deftere düşer, kuşatılırsa yer değişir',E("""()=>{__pan0();let g=S.gun;while(!S.pan99.p){S.gun=++g;__pan99.gun()}const c=S.pan99.p.c;const h=/panayırı \\d+ gün sonra/.test(S.gunluk[0].m);S.mulk[c]={huzur:50,kusat:{k:'saf',bit:9e9}};S.gun=S.pan99.p.b;__pan99.gun();const y=S.pan99.p.c;S.mulk={};return h&&y!==c&&/kuşatma altında/.test(S.gunluk[0].m)}"""),E("()=>S.gunluk.slice(0,3)"))
    KURF="(o)=>{__pan0(o);S.mulk={istanbul:{huzur:60,garnizon:80,eski:'osm',alinan:1}};S.pan99.p={c:'istanbul',b:S.gun-1,s:S.gun+11,m:'bahar',h:2,i:0};__tz();S.panel=null;S.mod='sehir';render();__tz();S.mod='dunya';UI.sekme='harita';UI.sm36='istanbul';render()}"
    pg.evaluate(KURF,{});pg.wait_for_timeout(400);t.sh('harita');t.ol('harita menüsünde düğme',E("()=>!!document.querySelector('#sm36 .pan99b')"));t.ol('sığar',not t.sig('#sm36 button'),t.sig('#sm36 button'))
    E("()=>{S.mod='sehir';S.panel=null;__tz();render()}");pg.wait_for_timeout(400);t.sh('sehir');t.ol('şehir menüsünde düğme',E("()=>document.querySelectorAll('#app .pan99k').length===1&&document.querySelectorAll('#app .pan99b').length===2"));t.ol('şehir menüsü sığar',not t.sig('#app .sh200 button'),t.sig('#app .sh200 button'))
    t.ol('başka şehirde düğme yok',E("()=>{S.sehir='bursa';render();const a=!document.querySelector('.pan99k');S.sehir='istanbul';render();return a}"))
    y=E("""()=>{const f=()=>fiyat('istanbul',Object.keys(MALLAR)[0]),a=f(),p=S.pan99.p;S.pan99.p=null;const b=f();S.pan99.p=p;return [a/b,__pan99.haritada('istanbul'),__pan99.haritada('bursa')]}""")
    t.ol('pazar onda bir ucuz, simge yalnız panayır şehrinde',abs(y[0]-.9)<.001 and y[1] and not y[2],y)
    E("()=>document.querySelector('#app .pan99y').click()");pg.wait_for_timeout(900);t.sh('testi');t.ol('testi atışı açılır',E("()=>__mk61.acik()"))
    y=E("""()=>{const o=[],p=S.pan99.p,s=()=>S.para;o.push(!__pan99.yarisVar());p.o=0;let a=s();__pan99.yarisBitti(0);o.push(s()===a&&!p.o);__pan99.yarisBitti(1);o.push(s()===a+100&&p.o===1);__pan99.yarisBitti(1);o.push(s()===a+100);S.gun++;o.push(__pan99.yarisVar());S.gun--;return o}""")
    t.ol('günde bir kez, ödül panayırda bir kez',all(y),y);E("()=>{document.querySelectorAll('#mk61').forEach(e=>e.remove())}")
    sec=E("""()=>{const o=[];const s=(e)=>{Object.assign(S.pan99,{sv:null,ev:-1,gor:-1},e);return __pan99.oyunSec().oyun};o.push(s({}));o.push(s({sv:{g:390,r:'z',n:120,m:300}}));o.push(s({sv:{g:390,r:'y',n:120,m:300}}));S.es={ad:'X'};o.push(s({sv:{g:390,r:'z',n:1,m:300},ev:395}));o.push(s({sv:{g:390,r:'z',n:1,m:300},ev:395,gor:396}));S.es=null;return o}""")
    t.ol('en yeni olay oynanır',sec==['genel','zafer','yenilgi','dugun','genel'],sec)
    def oyna(ad,o,cins,yol):
        pg.evaluate(KURF,o);E(f"()=>{{S.cins='{cins}';if({'true' if o.get('ev') else 'false'})S.es={{ad:'X'}};S.itibar=100;S.mod='sehir';S.panel=null;__tz();render();document.querySelector('.pan99b:not(.pan99y)').click()}}")
        pg.wait_for_function("()=>{const f=document.querySelector('#pan99 iframe');return f&&f.contentWindow.K_&&!document.querySelector('#pan99 .b')}",timeout=20000);f=[x for x in pg.frames if 'tiyatro' in x.url][0]
        pg.wait_for_timeout(500);t.sh(ad+'_0');f.click('#cev button.go');met=[];bek=0
        for i in range(700):
            pg.wait_for_timeout(120);s=f.evaluate("()=>[document.getElementById('soz').textContent,document.querySelectorAll('#cev:not(.iz) button').length,!document.getElementById('son').hidden,document.getElementById('ad').textContent]")
            if s[2]:break
            if s[1]>=3:
                n=len(met);b=f.locator('#cev button');t.sorun.append(ad+' sığmaz') if f.evaluate("()=>[...document.querySelectorAll('button')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.bottom>innerHeight+1||r.right>innerWidth+1)})") else None
                if bek==0:t.sh(ad+'_1')
                met+=b.all_text_contents();f.evaluate('(i)=>{const b=document.querySelectorAll("#cev:not(.iz) button")[i];if(b)b.click()}',yol if bek==0 else 0);bek+=1;pg.wait_for_timeout(300)
            else:
                f.evaluate("()=>document.getElementById('soz').click()")
                if s[0] and len(s[0])>12:met.append(s[3]+': '+s[0])
        pg.wait_for_timeout(400);t.sh(ad+'_2');m=f.evaluate("()=>document.getElementById('son').textContent+document.getElementById('tab').textContent");T='\n'.join(met)+m
        t.ol(f'{ad}: sona varır',s[2],s);t.ol(f'{ad}: etki gerçek',('İtibar' in m or 'kazanç yok' in m) and 'öneri' not in m,m)
        i=E("()=>[S.itibar,S.mulk.istanbul.huzur,S.pan99.p.i,S.gunluk[0].m]");f.click('#son button')
        t.ol(f'{ad}: çıkınca oyun sürer, düğme gider',E("()=>!__pan99.acik()&&!document.querySelector('.pan99b:not(.pan99y)')&&!document.body.classList.contains('pan99v')"));return T,i
    T,i=oyna('zafer',{'sv':{'g':395,'r':'z','n':140,'m':320}},'erkek',0);t.ol('gerçek sayılar',('320 Kişiye Karşı' in T) and i[0]>100 and i[1]>60 and i[2]==1,(T[-300:],i))
    T,i=oyna('durdur',{'sv':{'g':395,'r':'y','n':140,'m':320}},'erkek',2);t.ol('durdurunca itibar 3 düşer',i[0]==97 and i[1]==60,i)
    T,i=oyna('kadin',{'ev':395},'kadin',0);t.ol('kadın karakterde gelin şaşırır, bey denmez',('Gelin Şaşırdı' in T) and not any(x in T for x in('beyimiz','Beyimiz','asıl bey','damat bey','Bıyığım o kadar')),T)
    T,i=oyna('genel',{},'erkek',1);t.ol('olay yoksa çarşı oyunu',('Bey Çarşıda' in T),T[-200:])
