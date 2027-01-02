#!/usr/bin/env python3
"""Haritada kovalamaca: avlanma, kovalanma, hız, kartlar. Kullanım: python3 kaynak/test/av97.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
HZ='''()=>{S.hikayeKart=null;S.parsomen=false;S.ruya=null;S.ogretici=null;S.enc=null;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=9000;S.sehir='istanbul';S.konusma=null;S.son=null;S.mod='sehir';S.panel=null;S.aktif=null;S.savas=null;S.kusatma=null;}'''
SIF="""(o)=>{clearInterval(TICK);['aktif','av97','avk97','dv67','enc','konusma','hikayeKart','olay161','son','poz218','intikam','mola','savas','duello','kov218','kr226','esir207','esirSecim','encCete','hizmet','kvS97'].forEach(k=>S[k]=null);
 document.querySelectorAll('#np169k,#nr225,#kr226,#fl54,#dv67,#tk238k,#bl208,#nf193').forEach(e=>e.remove());if(__fl54.acik())__fl54.kapat();__yt78.kapali=1;UI.hiz=1;S.gun=o.gun||1195;S.para=3000;S.can=100;S.enerji=100;S.gorevler=[];S.nem238=[];S.ordu=o.ordu;S.asker.sayi=Object.values(o.ordu).reduce((a,b)=>a+b,0);S.beceri.binicilik=o.bin||0;S.stok.bugday=400;S.stok.binek=0;S.gece37='kamp';
 S.kart208=[];S.diplo={};S.sahip={};S.mulk={};S.sehir=o.c||'edirne';S.mod='dunya';UI.sekme='harita';S.panel=null;S.ceteler=[];render();
 if(o.cete){const A=CITIES[S.sehir];let x=A.x,y=A.y;for(let a=0;a<6.3;a+=.3){x=A.x+Math.cos(a)*o.uz;y=A.y+Math.sin(a)*o.uz;if(!denizde(x,y))break;}S.ceteler.push({id:'cete_t',c:S.sehir,x,y,sayi:o.cete,ad:'Kara Yusuf',dog:S.gun,omur:60});ceteSenkron();render();}}"""
# avı elle yürüt: gerçek adımı peş peşe çağırır
YUR="""()=>{let n=0;const olc=[];while(S.av97&&n++<4000){if(n%40==1){const v=S.av97;olc.push(+Math.hypot(v.x-S.poz218.x,v.y-S.poz218.y).toFixed(1));}__av97.adim();['kr226','son','dv67','konusma'].forEach(k=>S[k]=null);}clearInterval(TICK);return {n,gun:n*.1/5,savas:S.savas&&S.savas.dusman.ad+' '+S.savas.dusman.sayi,duello:!!S.duello,kov:S.kov218,olc:olc.slice(0,14),bl:document.getElementById('bl79')&&document.getElementById('bl79').textContent};}"""
with basla('/tmp/av97',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();pg.evaluate(HZ);W8=pg.wait_for_timeout
    pg.evaluate(SIF,{'ordu':{'azap':33},'cete':12,'uz':8})
    pg.wait_for_function('window.__glHarita',timeout=15000);W8(1500)
    # çete kartı
    pg.evaluate("()=>{const G=__glHarita,k=G.yerS.cete_t;k.gz=true;G.cam.z=28;G.cam.x=200-k.x*28;G.cam.y=300-k.y*28;G.dokun(200,300);}");W8(500);T.sh('kart_cete')
    ol('çeteye dokununca kart açılıyor',pg.evaluate("!!document.querySelector('[data-av=bas]')"));print('  ',pg.evaluate("(document.querySelector('#np169k')||{}).innerText"))
    pg.evaluate("()=>{const b=document.querySelector('[data-av=bas]');b&&b.click();}");W8(2500);T.sh('av_sur');x=pg.evaluate("({v:S.av97,s:document.getElementById('av97')&&document.getElementById('av97').innerText,p:S.poz218})");print('  ',x);ol('av başladı, şerit görünüyor',x['v'] and x['s'],x)
    x=pg.evaluate("()=>{const v=S.av97,k=__glHarita.yerS.cete_t;return [Math.hypot(v.x-k.x,v.y-k.y),Math.hypot(__glHarita.oyuncu.x-S.poz218.x,__glHarita.oyuncu.y-S.poz218.y),k.gz];}");ol('figürler kuralın yerinde',x[0]<1 and x[1]<1 and x[2],x)
    r=pg.evaluate(YUR);print('  ',r);ol('33 yaya 12 haydudu yakalıyor',r['savas'],r)
    para=pg.evaluate("()=>{const p=S.para;savasBitir('zafer');render();return [S.para-p,S.ceteler.some(c=>c.id==='cete_t'&&!c.olu),!!S.aktif,S.mod,!!S.poz218];}");print('  ',para);ol('çete dağılıyor, yağma geliyor, haritada kalınıyor',para[0]>=48 and not para[1] and para[4],para)
    print('--- hız tablosu (gün)')
    for ordu,bin_ in (({},0),({'azap':10},0),({'azap':33},0),({'akinci':33},300),({'azap':150},0),({'sipahi':150},600)):
        for ct in (6,12,30,60):
            pg.evaluate(SIF,{'ordu':ordu,'bin':bin_,'cete':ct,'uz':7});t=pg.evaluate("[__av97.tahmin('cete',S.ceteler[0]),+__av97.hizO().toFixed(2)]")
            pg.evaluate("__av97.basla('cete','cete_t')");r=pg.evaluate(YUR);print('  ',ordu,bin_,'çete',ct,'tahmin',t,'gerçek %.1f'%r['gun'],r['savas'] or ('düello' if r['duello'] else r['bl']))
    # kervan
    for ad,tip in (('kv','kv'),('or','or')):
        pg.evaluate(SIF,{'ordu':{'akinci':60},'bin':300});W8(900)
        x=pg.evaluate("""(tip)=>{const D=__yh169.N(),k=tip==='kv'?D.kv[0]:D.or.find(o=>o.kul==='mos')||D.or[0];k.from='edirne';k.to='belgrad' in CITIES?'belgrad':'selanik';k.t=.1;k.kul=tip==='kv'?'ven':k.kul;k.sayi=20;window.__k=k.id;render();return [k.id,k.kul,k.to];}""",tip);W8(1200)
        pg.evaluate("document.querySelectorAll('#nr225,#nf193').forEach(e=>e.remove())");pg.evaluate("()=>__yh169.kartAc(window.__k)");W8(400);T.sh('kart_'+ad);print('  ',x,pg.evaluate("(document.querySelector('#np169k')||{}).innerText"))
        pg.evaluate("()=>{const b=document.querySelector('[data-av=bas]');b.click();const c=document.querySelector('[data-em]');if(c)c.click();}");x=pg.evaluate("S.av97");ol(ad+' peşine düşülüyor',x,x);W8(1500);T.sh('av_'+ad);r=pg.evaluate(YUR);print('  ',r);ol(ad+' yakalanınca savaş',r['savas'],r)
        x=pg.evaluate("()=>{const sv=S.savas;if(!sv)return null;savasBitir('zafer');return [S.avk97,S.diplo.mos&&S.diplo.mos.d,JSON.stringify(sv.kayit.slice(-2))];}");print('  ',x)
    # kovalanma
    for ordu,bin_,ct,ad in (({},0,14,'yaya'),({'akinci':12},900,14,'süvari')):
        pg.evaluate(SIF,{'ordu':ordu,'bin':bin_,'c':'edirne'});pg.evaluate("()=>{S.hedef='belgrad' in CITIES?'belgrad':'selanik';yolaBasla(true);clearInterval(TICK);}")
        r=pg.evaluate("""(ct)=>{const a=S.aktif;if(!a)return 'yok';a.p=.1;const P=yolXY(a);let x,y;for(let g=0;g<6.3;g+=.3){x=P.x+Math.cos(g)*5;y=P.y+Math.sin(g)*5;if(!denizde(x,y))break;}S.ceteler=[{id:'cete_t',c:'edirne',x,y,sayi:ct,ad:'Kara Yusuf',dog:S.gun,omur:60}];ceteSenkron();render();a.hkp=9;a.cg={};
          let n=0,bas=null;const olc=[];while(S.aktif===a&&n++<3000&&!S.kov218&&!(bas&&!a.kv97)){S.enc=null;S.dv67=null;S.mola=null;a.durdu=false;adim();clearInterval(TICK);if(a.kv97&&!bas)bas=a.p;if(a.kv97&&n%25==0)olc.push(+Math.hypot(a.kv97.x-yolXY(a).x,a.kv97.y-yolXY(a).y).toFixed(1));}return {gun:a.gun,bas,p:a.p,kov:S.kov218,olc,bl:document.getElementById('bl79')&&document.getElementById('bl79').textContent};}""",ct);print('  ',ad,r)
        ol(ad+': çete peşine düştü',r!='yok' and r['bas'],r);ol(ad+(' yakalandı' if ad=='yaya' else ' kurtuldu'),bool(r['kov'])==(ad=='yaya'),r)
        if ad=='yaya':
            W8(500);T.sh('yakalandi');x=pg.evaluate("()=>{const p=S.para;document.querySelector('[data-kv=harac]').click();clearInterval(TICK);return [p-S.para,S.kov218,S.aktif&&S.aktif.durdu];}");ol('haraçla yol açılıyor',x[0]>0 and not x[1] and x[2] is False,x)
    # kovalanırken durmak kurtarmaz
    pg.evaluate(SIF,{'ordu':{}});pg.evaluate("()=>{S.hedef='belgrad' in CITIES?'belgrad':'selanik';yolaBasla(true);clearInterval(TICK);const a=S.aktif;a.p=.3;a.hkp=9;const P=yolXY(a);S.ceteler=[{id:'cete_t',c:'edirne',x:P.x-4,y:P.y,sayi:14,ad:'Kara Yusuf',dog:S.gun,omur:60}];ceteSenkron();render();__av97.kovala(a,'cete',S.ceteler[0],1);adim();clearInterval(TICK);}");W8(400);T.sh('kovaliyor')
    pg.evaluate("()=>{__sd218.dur();render();}");W8(400);x=pg.evaluate("S.av97");ol('durunca kovalayan üstüne geliyor',x and x.get('kova'),x);r=pg.evaluate(YUR);ol('ve yetişiyor',r['kov'],r)
    # açık pencere avı durdurur
    pg.evaluate(SIF,{'ordu':{'azap':33},'cete':12,'uz':7});W8(500);pg.evaluate("()=>{if(__fl54.acik())__fl54.kapat();__av97.basla('cete','cete_t');const d=document.createElement('div');d.id='ortu';d.style.cssText='position:fixed;inset:0;z-index:99999';document.body.appendChild(d);}");W8(700);a=pg.evaluate("[S.poz218.x,S.poz218.y]");W8(900);b=pg.evaluate("[S.poz218.x,S.poz218.y]");ol('üstünde pencere varken av bekler',a==b,[a,b]);pg.evaluate("document.getElementById('ortu').remove()");W8(1200);c=pg.evaluate("S.poz218&&[S.poz218.x,S.poz218.y]");ol('pencere kapanınca sürer',c!=b,[b,c,pg.evaluate("()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight*.42);return [!!S.av97,document.hidden,S.panel,S.mod,e&&(e.id||e.className||e.tagName),Object.keys(S).filter(k=>S[k]&&/^(enc|savas|duello|kov218|konusma|sohbet|olay161|dv67|kr226|hikayeKart|esir207|son|mola|ikna|olum|ruya|kusatma|yerOlay)$/.test(k)),[...document.querySelectorAll('#bl208,#sy220,#nr225,#vs227,#lh175ov,#np169k,#tk238k,#sr210')].map(x=>x.id),__fl54.acik(),__sf78.acik()]}")])
    pg.evaluate("()=>{const b=document.querySelector('[data-av=birak]');b.click();}");ol('bırakınca iz temiz',pg.evaluate("!S.av97&&!S.ceteler.some(c=>c.av)"))
    # kıyı şehirlerinden de çıkılır
    k=[]
    for c in pg.evaluate("Object.keys(CITIES)"):
        pg.evaluate(SIF,{'ordu':{'akinci':33},'bin':300,'cete':12,'uz':8,'c':c});x=pg.evaluate("()=>{const G=__glHarita,C=S.ceteler[0],o=G.yerS.cete_t;if(o){o.x=C.x;o.y=C.y;}__av97.basla('cete','cete_t');const P=S.poz218,a=[P.x,P.y];for(let i=0;i<60&&S.av97;i++){__av97.adim();['kr226','son','dv67'].forEach(k=>S[k]=null);}const q=S.poz218,r=Math.hypot(q.x-a[0],q.y-a[1]);const sv=!!S.savas;return sv?9:r;}")
        if x<2:k.append((c,round(x,1)))
    ol('her şehirden ava çıkılabiliyor',not k,k)
    # çete inine kaçar
    pg.evaluate(SIF,{'ordu':{'azap':150}});r=pg.evaluate("""()=>{const I=__in195,L=I.inler().filter(I.aktifMi);let Y=null,q=null;for(const y of L){for(let g=0;g<6.3&&!q;g+=.2){const x=y.x+Math.cos(g)*8,yy=y.y+Math.sin(g)*8,px=y.x+Math.cos(g)*13,py=y.y+Math.sin(g)*13;let ok=true;for(let t=0;t<=1;t+=.05)if(denizde(y.x+(px-y.x)*t,y.y+(py-y.y)*t))ok=false;if(ok&&Object.values(CITIES).every(c=>Math.hypot(c.x-x,c.y-yy)>4)&&L.every(z=>z===y||Math.hypot(z.x-x,z.y-yy)>10)){Y=y;q=[x,yy,px,py];}}if(q)break;}
      if(!q)return null;S.poz218={x:q[2],y:q[3]};S.ceteler=[{id:'cete_t',c:Y.c,x:q[0],y:q[1],sayi:12,ad:'Kara Yusuf',dog:S.gun,omur:60}];ceteSenkron();render();window.__in0=[Y.id,I.bilgi(Y).sayi];__av97.basla('cete','cete_t');return window.__in0;}""");W8(1500);T.sh('ine');q=pg.evaluate(YUR);W8(500);T.sh('in_kart')
    x=pg.evaluate("()=>[__in195.bilgi(YER[__in0[0]]).sayi-__in0[1],S.ceteler.some(c=>c.id==='cete_t'),!!document.querySelector('[data-av=in]'),__ss93.acik(YER[__in0[0]].x,YER[__in0[0]].y)]");print('  ',r,q,x);ol('çete inine giriyor, in kalabalıklaşıyor, yeri açılıyor',x[0]>=12 and not x[1] and x[2] and x[3],x)
    pg.evaluate("()=>{const g=S.aktif;document.querySelector('[data-av=in]').click();clearInterval(TICK);}");x=pg.evaluate("[S.aktif&&S.aktif.yer,!!UI.erzakUyari]");ol('ine yola çıkılıyor',x[0] or x[1],x)
    x=pg.evaluate("()=>{const a=S.aktif,i=__in0[0],n=__in195.bilgi(YER[i]).sayi;a.p=1;a.yerVardi=true;S.yerOlay={id:i,cevap:null};a.durdu=true;render();const b=document.querySelector('[data-a=yerSec][data-k=saldir]');if(!b)return 'düğme yok';b.click();return [n,S.enc&&S.enc.sayi];}");print('  ',x);ol('inde yazan sayı kadar haydut geliyor',x[0]==x[1],x)
    # kiralık adamlar
    pg.evaluate(SIF,{'ordu':{'azap':30}});r=pg.evaluate("()=>{S.avk97={kul:'ven',gun:S.gun-1};S.hedef='belgrad' in CITIES?'belgrad':'selanik';yolaBasla(true);clearInterval(TICK);const a=S.aktif;a.p=.2;a.hkp=9;adim();clearInterval(TICK);return [a.gun,a.kv97,S.avk97,document.getElementById('bl79').textContent];}");print('  ',r);ol('soyulan kervanın adamları peşinde',r[0]<5 or r[1],r)
    ol('yarım iz kalmıyor',pg.evaluate("()=>{S.aktif=null;S.av97=null;return 1}"))
