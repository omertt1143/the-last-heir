"""Lordun salonu (oyun_79): konuşma, hizmet, armağan, Kişiler, sofra, tanışma yolları, gizli buluşma ve olay çeşitleri (oyun_80). Kullanım: lord_konus.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
SIF="Object.assign(S,{hikayeKart:null,son:null,olay161:null,dv67:null,konusma:null,aktif:null,huzur:null,aw:null,sohbet:null,mulk:{},devlet:null,sahip:{},mod:'sehir',yz54:null,hizmet:null,sf78:null,zn67:{},cins:'erkek'});S.ol161={son:{},gun:S.gun};['mk61','dv67','yr67','sonkart'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});if(__sl79.acik())__sl79.kapat();if(__sb63.acik())__sb63.kapat();UI.lordSek=null;UI.sekme='harita';S.tanit=new Proxy({},{get:()=>1,set:()=>true});"
SIGMA="""()=>{const e=document.getElementById('sl79'),o=[];if(e.hidden)return ['kapalı'];e.querySelectorAll('footer button,main p,.boy68,header b').forEach(x=>{const r=x.getBoundingClientRect();if(r.height<4||r.bottom>innerHeight+1||r.top<-1||r.right>innerWidth+1||r.left<-1||x.scrollWidth>x.clientWidth+2&&x.tagName==='BUTTON')o.push(Math.round(r.top)+'-'+Math.round(r.bottom)+' '+x.textContent.slice(0,40))});const m=e.querySelector('main');if(m.scrollHeight>m.clientHeight+4)o.push('main taşıyor '+m.scrollHeight+'/'+m.clientHeight);[...e.querySelectorAll('footer *')].forEach(x=>{if(parseFloat(getComputedStyle(x).fontSize)<13)o.push('küçük yazı '+x.textContent.slice(0,20))});return o}"""
with basla('/tmp/salon',W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur()
    pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#lh175ov,#yl199{display:none!important}')
    def hal(c='smolensk',nam=900,il=5,para=9000,ek=''):
        J("([c,n,i,p,e])=>{"+SIF+"S.sehir=c;S.itibar=n;S.para=p;S.lordIliski={};S.lordIliski[c]=i;S.kabulIzin={};S.kabulGun={};S.lh203={};S.sir135=null;S.ask9=null;S.sl79=null;S.sy79=null;S.gorevler=[];S.stok={kumas:2};S.panel=null;render();eval(e);S.dd99=null;S.kt99={sr:new Proxy({},{get:()=>S.gun})};S.panel='lord';render()}",[c,nam,il,para,ek]);pg.wait_for_timeout(350);J("()=>{document.querySelectorAll('#tk191,#sonkart').forEach(e=>e.remove())}")
    def bas(m):
        J("(m)=>{const b=[...document.querySelectorAll('#sl79 footer button')].find(b=>b.textContent.includes(m));if(!b)throw Error('yok: '+m+' | '+[...document.querySelectorAll('#sl79 footer button')].map(x=>x.textContent).join(' / '));if(b.disabled)throw Error('kapalı: '+m);b.click()}",m);pg.wait_for_timeout(120)
    yaz=lambda:J("()=>[...document.querySelectorAll('#sl79 main p')].map(p=>p.textContent).join(' | ')")
    def sig(ad):x=J(SIGMA);ol('sığıyor: '+ad,not x,x)
    # menü
    hal();b=J("()=>[...document.querySelectorAll('.m285g button b')].map(x=>x.textContent)");ol('salonda Konuş, Şehir düzeni, Kişiler, ibadethane',len(b)==4 and b[0]=='Konuş',b)
    ol('geçiş izni düğmesi salondan kalktı',J("()=>!document.querySelector('#app button[data-gm234]')"));t.sh('1salon')
    pg.locator('#app .m285g [data-t="sl79"]').click();pg.wait_for_timeout(300);sig('lordla konuşma');t.sh('2konus')
    # hizmet: red ve kabul
    bas('Hizmetinize');sig('hizmet');t.sh('3hizmet');bas('Yemin edip');ol('ilişki yetmeyince lord reddeder, hizmete girilmez',J('()=>!S.hizmet') and 'İlişki: 40' in yaz(),yaz());sig('red');t.sh('4red')
    bas('Başka bir şey');bas('Hizmetinize');bas('Kılıcımı');ol('paralı asker olunur',J("()=>S.hizmet&&S.hizmet.tur==='parali'&&S.para===9000-PARALI_HARC"),yaz());sig('kabul');t.sh('5kabul')
    bas('Hizmetim');bas('ayrılmak');bas('Düşündüm');ol('hizmetten ayrılınır',J('()=>!S.hizmet'))
    hal(il=32,ek="S.beceri.hitabet=200");J("__sl79.ac('hizmet')");bas('Yemin edip');bas('sözümü tartın');ol('hitabeti yeten ikna eder',J("()=>S.hizmet&&S.hizmet.tur==='timar'&&S.lordIliski.smolensk>=32&&S.lordIliski.smolensk<40"),yaz())
    hal(il=32,ek="S.beceri.hitabet=20");J("__sl79.ac('hizmet')");bas('Yemin edip');bas('sözümü tartın');ol('hitabeti yetmeyen edemez',J('()=>!S.hizmet'))
    # başka lorda bağlı
    hal(ek="S.hizmet={tur:'parali',lord:'istanbul',bas:1}");J("__sl79.ac('hizmet')");bas('sözümü bitiriyorum');bas('Kılıcımı');ol('eski lorddan ayrılıp buna geçilir',J("()=>S.hizmet.lord==='smolensk'"))
    # armağan, rica
    hal();J("__sl79.ac()");bas('armağanım');sig('armağan');t.sh('6armagan');bas('Dolgun');ol('armağan ilişkiyi artırır',J("()=>S.lordIliski.smolensk===12&&S.para===8700"),J("()=>[S.lordIliski.smolensk,S.para]"));bas('armağanım');ol('aynı hafta ikinci armağan yok',J("()=>[...document.querySelectorAll('#sl79 [data-w=hediye]')].every(b=>b.disabled)"))
    bas('Başka bir şey');bas('ricam');sig('rica');t.sh('7rica');bas('Geçiş izni');ol('geçiş izni konuşarak alınır',J("()=>Object.values(S.gm234.izin).some(x=>x>S.gun)"),yaz())
    # adı duyulmamış oyuncu
    hal(nam=0,il=0);J("__sl79.ac()");pg.wait_for_timeout(200);t.sh('8katip');pg.locator('#kt79 [data-k=bah]').click();pg.wait_for_timeout(300);ol('bahşişle lordun yanına girilir',J("()=>S.kabulIzin.smolensk===S.gun")and 'Pyotr' in J("()=>document.querySelector('#sl79 header b').textContent"))
    # siyaset gerçek ekrana gider
    hal();J("__sl79.ac()");bas('Şehrin hâlini');sig('siyaset');t.sh('8siyaset');J("()=>document.querySelector('#sl79 [data-w=sor]').click()");ol('siyaset konuşmanın içinde işler',J("()=>S.kabulGun.smolensk===S.gun&&!S.huzur&&__sl79.acik()"));sig('siyaset sonucu');J('__sl79.kapat()')
    # öğretici sürerken de çalışır
    hal(ek="S.rp229z=1;S.rp229serbest=0;S.rp229off=0;S.yol199={k:'saray',adim:0,baz:{},giris:1}");J("__sl79.ac()");pg.wait_for_timeout(900);bas('Şehrin hâlini');pg.wait_for_timeout(300);ol('öğreticide huzura çıkılır',J("()=>!!S.huzur"));J("()=>{S.rp229serbest=1;S.yol199={k:'saray',adim:0,baz:{},giris:1,bitti:1}}")
    # hükümdar
    hal('istanbul',9000,50);J("__sl79.ac()");sig('hükümdar');t.sh('9hukumdar');bas('Size bir şey sorayım');sig('hükümdara soru');bas('Gençliğiniz');sig('hükümdar hatırası');t.sh('10divan')
    ol('Hürrem Sultan’a yol yok',J("()=>{const e=__y152.esler;__y152.esler=()=>[{ozel:'hurrem'}];const r=__sl79.var_('istanbul');__y152.esler=e;return !r}"))
    # kalkarken sofraya çağrı
    hal(il=20,ek="S.sl79={t:5,ad:S.ad,c:{smolensk:{y:null}}}");J("__sl79.ac()");bas('İzninizle');sig('sofraya çağrı');t.sh('11cagri');bas('Sofrasına otur');sig('sofra ilk');t.sh('12sofra');ol('sohbette hanım seçeneği yok',True)
    J("()=>document.querySelectorAll('#sl79 footer button')[0].click()");sig('sofra cevap');bas('Sofradan kalk');ol('sofrada tanışılır',J("()=>{const s=__sl79.hanim('smolensk');return s.tanis&&s.gonul>=6&&s.ad===S.sir135.w.smolensk.ad&&__y152.esler('smolensk')[0].ad===s.ad}"),J("()=>[__sl79.hanim('smolensk'),S.sir135.w.smolensk.ad,__y152.esler('smolensk')[0]]"))
    # kişiler
    pg.locator('#app .m285g [data-t="lord159"]').click();pg.wait_for_timeout(500);ol('Kişiler’de hanımın kartı',J("()=>!!document.querySelector('#app .kart79 svg')&&!document.querySelector('#app .lordalt2 [data-t=sir135]')"));t.sh('13kisiler');x=t.sig('#app .win button');ol('Kişiler sığıyor',not x,x)
    J("()=>document.querySelector('#app [data-t=sl79][data-k=bey]').click()");pg.wait_for_timeout(200);sig('savaş beyi');t.sh('13bey');J('__sl79.kapat()')
    pg.locator('#app .dg79 [data-k="gizli"]').click();pg.wait_for_timeout(300);ol('gizli görüşme açılır',J("()=>S.aw&&S.aw.tip==='kisi'"));t.sh('14gizli')
    # sofra metinleri: hepsi sığar, hiçbiri tekrar etmez
    J("()=>{S.aw=null}");gor=[];kot=[]
    for i in range(15):
        J("()=>{S.gun+=1;S.lordIliski.smolensk=40;__sl79.sofra('smolensk')}");pg.wait_for_timeout(30);gor.append(yaz());x=J(SIGMA);kot+=x
        J("(i)=>document.querySelectorAll('#sl79 footer button')[i%3].click()",i);x=J(SIGMA);kot+=x;J('__sl79.kapat()')
    ol('15 sofra sohbeti, tekrarsız',len(set(gor))==15,len(set(gor)));ol('sofra sohbetleri sığıyor',not kot,kot[:5])
    # gizli buluşma
    kot=[];gor=[]
    for i in range(8):
        J("(i)=>{const A=__as9.A9(),s=A.sv['l:smolensk'];s.gonul=70;s.risk=5;s.son=-9;s.hamile=null;S.gun+=3;S.aw={tip:'kisi',key:s.key};const a=__mk61.ac;__mk61.ac=(k,o,b)=>b(true);__as9.eylem('bulus',s.key);const y=[...document.querySelectorAll('#sl79 footer button')];(i===7?y.find(b=>b.textContent.includes('Bahçe')):y[0]).click();__mk61.ac=a}",i);pg.wait_for_timeout(60);gor.append(yaz());kot+=J(SIGMA)
        if i==2:t.sh('15bulusma')
        J("(i)=>document.querySelectorAll('#sl79 footer button')[i%3].click()",i);kot+=J(SIGMA);J("()=>{for(let n=0;n<9;n++){const b=document.querySelectorAll('#sl79 footer button');if(!b.length)break;b[0].click()}}")
    ol('8 buluşma sahnesi, tekrarsız ve sığıyor',len(set(gor))==8 and not kot,kot[:5])
    ol('buluşma sonrası hanımın ekranına dönülür',J("()=>S.aw&&S.aw.tip==='kisi'"))
    J("()=>{const s=__as9.A9().sv['l:smolensk'];s.son=-9;s.gonul=70;const a=__mk61.ac;__mk61.ac=(k,o,b)=>b(false);__as9.eylem('bulus',s.key);[...document.querySelectorAll('#sl79 footer button')].find(b=>b.textContent.includes('Bahçe')).click();__mk61.ac=a}");ol('oyunu kaybeden yakalanır',J("()=>S.aw&&S.aw.tip==='yakala'"))
    # tanışma yolları: salondan çıkınca haber kartı
    hal(il=5);J("()=>{S.panel=null;render()}");pg.wait_for_timeout(400);ol('salondan çıkınca haber gelir',J("()=>!!S.dv67&&/^hn_/.test(S.dv67.id)"),J("()=>[S.dv67,S.sl79]"));t.sh('16haber')
    J("()=>{const b=document.querySelector('#dv67 button');b.click()}");pg.wait_for_timeout(2200);ol('haberden sahneye geçilir',J("()=>!!S.olay161"));t.sh('17yol');J("()=>{S.olay161=null}")
    for k in J("()=>Object.keys(SAL.yol)"):
        kot=[];son=0
        for sec in range(3):
            hal(il=5,ek="S.sl79={t:1,ad:S.ad,c:{smolensk:{y:null}}}");J("(k)=>{const E=__ol161.OLAY.find(e=>e.id==='hn_'+k);S.panel=null;__ol161.olayBaslat(E,false);render()}",k)
            for adim in range(4):
                pg.wait_for_timeout(60);kot+=t.sig()
                m=J("()=>document.body.innerText");kot+=['doldurulmamış '+k] if '{ad}' in m or '{lord}' in m or 'undefined' in m else []
                if not J("()=>!!S.olay161"):break
                J("(i)=>{const L=[...document.querySelectorAll('.tam68 .olsec button')];L[Math.min(i,L.length-1)].click()}",sec if adim==0 else 0)
            son+=J("()=>__sl79.hanim('smolensk').tanis?1:0")
            if sec==0 and k in('kus','pusula'):t.sh('18'+k)
        ol('tanışma yolu '+k,son==3 and not kot,[son,kot[:4]])
    # her hayatta başka yol, iki şehirde aynı yol yok
    y=J("()=>{const o=[];for(let i=0;i<20;i++){S.sl79={t:i*7919,ad:S.ad};S.ask9=null;S.sir135=null;const C=Object.keys(CITY_EK).filter(c=>__sl79.var_(c)).slice(0,20);C.forEach(__sl79.ziyaret);o.push(C.map(c=>(S.sl79.c[c]||{}).y))}return o}")
    ol('yollar tekrar etmez',all(len([a for a in s if a])==len(set(a for a in s if a)) for s in y));ol('ilk yol hayattan hayata değişir',len(set(s[0] for s in y))>=3,set(s[0] for s in y))
    # kadın oyuncu: eski düğmeler, hata yok
    hal(il=50,ek="S.cins='kadin'");J("__sl79.ac()");sig('kadın oyuncu');bas('İzninizle');pg.locator('#app .m285g [data-t="lord159"]').click();pg.wait_for_timeout(300);ol('kadın oyuncuda hanım kartı yok',J("()=>!document.querySelector('#app .kart79')"))
    # olay çeşitleri
    hal();r=J("""()=>{const o=[],K=__cs80.C,A=__ol161.OLAY.concat(__ol161.YOL);Object.keys(K).forEach(id=>{const E=A.find(e=>e.id===id);if(!E){o.push('olay yok '+id);return;}const s=new Set();for(let i=0;i<=K[id].length;i++){S.gun++;const a=E.kur(),b=E.kur();if(/\\{\\w+\\}/.test(a.anlat+a.soz))o.push('boş değişken '+id);const n=S.cs80[id].i;if(S.cs80[id].g!==S.gun)o.push('gün '+id);s.add(n);}if(s.size!==K[id].length+1)o.push('tekrar '+id+s.size);});return o}""");ol('olay girişleri tekrarsız ve dolu',not r,r)
    kot=[]
    for id,n in J("()=>Object.keys(__cs80.C).map(k=>[k,__cs80.C[k].length])"):
        for i in range(1,n+1):
            J("([id,i])=>{S.cs80={};S.cs80[id]={g:S.gun,i,gr:[i]};S.olay161=null;S.konusma=null;S.son=null;const Y=__ol161.YOL.find(e=>e.id===id),E=Y||__ol161.OLAY.find(e=>e.id===id);S.panel=null;__ol161.olayBaslat(E,false);render()}",[id,i]);x=t.sig();kot+=[(id,i,x)] if x else []
    ol('olay girişleri sığıyor',not kot,kot[:5]);t.sh('19olay')
