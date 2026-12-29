#!/usr/bin/env python3
"""Ateş (oyun_99_ates): her kadının kendi ateşli mektubu ve yüz yüze sözü geliyor mu, sığıyor mu, metni düzgün mü; kırılan, kocası kayıp, gönlü az olan ve lord hanımı oraya çıkmıyor mu; "isteyeceğim" göreve yazılıyor mu.
Kullanım: ates99.py [kaçta-kaç, ör. 1/4] [ad ad …] [en boy]. Resimler /tmp/at99"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
A=sys.argv[1:];PAY=next((a for a in A if re.match(r'^\d+/\d+$',a)),'1/1');NUM=[int(a) for a in A if a.isdigit()];AD=[a for a in A if re.match(r'^[a-z_]+$',a)];W,H=NUM[:2] if len(NUM)>1 else (414,726)
KUR="""(o)=>{const a=o.a;if(__fl54.acik())__fl54.kapat();const y=__dt99.YER[a],uz=y.c==='ankara'?'bursa':'ankara';S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;S.dd99=null;kisilerKur();Object.assign(S,{sehir:uz,mod:'sehir',panel:null,aktif:null,para:5000,gun:Math.max(S.gun,900),ev2:{c:uz,sv:0,oda:4,kira:true,gecik:0}});
 const d=S.dt99[a];S.kisiler.forEach(k=>{k.tanis=false;});const k=S.kisiler.find(x=>x.id===d.id);k.tanis=true;k.gonul=o.g==null?74:o.g;k.konus=2;window.__w=()=>__fl54.kim('k:'+d.id);const t=__fl54.T('k:'+d.id);t.ms=12;t.ilk=S.gun-200;t.bay=o.bay||{};if(!o.yari){const s=DERT_SOZ[a].b.filter(x=>x.son||/^8a/.test(x.id));DERT_SOZ[a].b.forEach(x=>{if(!x.son)t.gor['dert.'+a+'.'+x.id]=S.gun-60;});t.gor['dert.'+a+'.'+s[0].id]=S.gun-(o.son==null?20:o.son);}if(o.kr)t.kr=o.kr;return [__at99.ad(__w()),k.tur,k.yas,__fl54.kim('k:'+d.id).p.kul];}"""
BOZ=r"[{}]|undefined|null|NaN|\||  |[A-Za-zçğıöşü]'[a-zçğıöşü]"
YUZ="()=>{const F=__fl54,w=__w();S.sehir=w.c;S.ev2=null;F.kisiAc(w,'y');const t=F.T(w.key);return {ar:t.sahne&&t.sahne.ar,log:t.log.map(x=>x.m),o:t.sahne?F.secenek(w).map(x=>x.o.t):[]};}"
with basla('/tmp/at99',W,H) as T:
    pg,ev=T.pg,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}');T.kur();n=[0,0]
    def ol(ad,ok,ek=''):
        n[0]+=1
        if not ok:T.ol(ad,ok,ek)
    Y=ev("()=>Object.keys(__dt99.YER).filter(a=>__dt99.YER[a].tur!=='hanim')");i,k=map(int,PAY.split('/'))
    L=[a for j,a in enumerate(Y) if j%k==i-1 and (not AD or a in AD)]
    ol('her kadının ateşi var, sahipsiz ateş yok',ev("(Y)=>{const E={edirne:'edirne_s',nurnberg:'nurnberg_s',istanbul:'istanbul_l'},A=Y.map(a=>E[a]||a);return [A.filter(a=>!__at99.K[a]),Object.keys(__at99.K).filter(a=>!A.includes(a))];}",Y)==[[],[]],'eksik')
    for a in L:
        q=ev(KUR,{'a':a});ol(a+' yetişkin',q[2]>=18,q);X=ev("(a)=>__at99.K[a]",q[0])
        for o in X['mo']+X['yo']:ol(a+' cevap biçimi',len(o)==4 and len(o[0])<=66 and o[2] and -6<=o[1]<=7,o)
        ol(a+' iki yolda da söz verilebiliyor',any(o[3] for o in X['mo']) and any(o[3] for o in X['yo']) and len(X['mo'])>1 and len(X['yo'])>1)
        # mektup: sırada mı, sığıyor mu, söz göreve yazılıyor mu
        s=ev("()=>{const s=__fl54.sirada(__w(),'m');return s&&s.id;}");ol(a+' mektubu sırada',s=='ates.'+q[0],s)
        r=ev("""()=>{const F=__fl54,w=__w();F.teslim({key:w.key,sid:F.sirada(w,'m').id,yz:S.gun,tepki:'Mektubunu iki kere okudum, bir kere de komşuya anlattım, sonra pişman oldum, bir daha okudum.'},'ev');const m=F.T(w.key).mkt.slice(-1)[0];F.kisiAc(w,'m');const e=document.querySelector('#fl54 main'),olc=()=>e.scrollHeight-e.clientHeight;let tas=olc();const cv=e.querySelector('.cv');if(cv){cv.__cevir();tas=Math.max(tas,olc());cv.__cevir();}return [m.p,tas];}""")
        ol(a+' mektup metni',all(p and not re.search(BOZ,p) for p in r[0]),[p for p in r[0] if re.search(BOZ,p)]);ol(a+' mektubu sığıyor',r[1]<=8,r[1])
        if AD:pg.wait_for_timeout(200);T.sh(a+'_mektup')
        pg.locator('#fl54 [data-f=yazb]').click();s=T.sig('#fl54 footer button');ol(a+' mektup cevapları sığıyor',not s,s)
        r=ev("""()=>{const F=__fl54,w=__w(),O=F.mekSec(F.T(w.key).mek),i=O.findIndex(o=>o.bl==='ates!');F.mekCevap(w,O[i]);const a=S.ak99.a[w.key];return [a.is,a.bit-S.gun,F.sirada(w,'m')&&F.sirada(w,'m').id];}""");ol(a+' istemeye git göreve yazıldı',r[0]=='iste' and r[1]==40 and r[2]!='ates.'+q[0],r)
        # yüz yüze
        ev(KUR,{'a':a});r=ev(YUZ);ol(a+' yüz yüze sözü',r['ar']=='ht|at' and len(r['o'])>=2 and not any(re.search(BOZ,x) for x in r['log']),r);pg.wait_for_timeout(120)
        pg.evaluate("()=>{const h=document.querySelector('#fl54 header');h&&h.click();}");pg.wait_for_timeout(150);s=T.sig('#fl54 footer button');ol(a+' yüz yüze cevapları sığıyor',not s,s)
        if AD:pg.wait_for_timeout(1800);T.sh(a+'_yuz')
        r=ev("""()=>{const F=__fl54,w=__w(),O=F.secenek(w),x=O.find(x=>x.o.ht==='at!');F.sec(w,x.o);const t=F.T(w.key);return [(S.ak99.a[w.key]||{}).is,t.log.map(x=>x.m).slice(-3),!!t.ay,__at99.yuzVar(w)];}""");ol(a+' yüz yüze söz göreve yazıldı',r[0]=='iste' and r[2] and not r[3],r)
        n[1]+=1
    if i==1:
        a='sam_s';b='edirne_l'
        for ad,o in(('gönlü az',{'g':66}),('kırgın',{'bay':{'kst':1}}),('mektupta kırılmış',{'kr':1}),('hikâyesi sürüyor',{'yari':1})):
            ev(KUR,dict(a=a,**o));ol(ad+' kadının ateşi gelmez',ev("()=>[__at99.mektupVar(__w()),__at99.yuzVar(__w())]")==[False,False])
        ev(KUR,{'a':'halep_s','yari':1});ol('kocası kayıp kadın',ev("()=>[__at99.olur(__w()),__at99.mektupVar(__w())]")==[False,False])
        ev(KUR,{'a':a,'son':2});ol('son mektubun hemen ardından gelmez',not ev("()=>__at99.mektupVar(__w())"))
        r=ev("()=>{const w=(__sl79.tanis('edirne',90),__fl54.kim('sv:l:edirne'));w.k.gonul=95;return [__at99.olur(w),__at99.mektupVar(w),__at99.yuzVar(w),__ht78.basBolum(w)];}");ol('lord hanımı bu düzene girmez',r==[False,False,False,None],r)
        # küslük: soğuk karşılar, özür açar
        ev(KUR,{'a':a,'bay':{'kst':1}});r=ev(YUZ);ol('kırgın kadın soğuk karşılar',str(r['ar']).startswith('ht|kus') and len(r['o'])==3 and len(r['log'])==1,r);T.sh('kus')
        r=ev("()=>{const F=__fl54,w=__w(),x=F.secenek(w).find(x=>x.o.ht==='at');F.sec(w,x.o);return [__at99.kirgin(w)];}");ol('susup oturmak kırgınlığı kaldırmaz',r==[True],r)
        ev(KUR,{'a':a,'bay':{'kst':1}});ev(YUZ);r=ev("()=>{const F=__fl54,w=__w(),x=F.secenek(w).find(x=>x.o.ht==='at*');F.sec(w,x.o);return [__at99.kirgin(w),__at99.yuzVar(w)];}");ol('özür açar, ateş sonra gelebilir',r==[False,True],r)
        # ara basamak: hikâye sürerken
        for c in(a,b,'halep_s'):
            ev(KUR,{'a':c,'yari':1,'g':67});r=ev(YUZ);ol(c+' ara ateş',(str(r['ar']).startswith('ht|ara'))==(c!='halep_s'),r)
        T.sh('ara')
        # ateşten sonra: her görüşmede açık söz, mektupta satır, tekrar yok
        for c,g in((a,'sokak'),(b,'saray'),('sofya_s','dul')):
            ev(KUR,{'a':c});r=ev("""(g)=>{const F=__fl54,w=__w(),t=F.T(w.key);t.ay=S.gun;S.ak99={ad:S.ad,a:{},gl:{}};const Y=[],M=[];for(let i=0;i<8;i++)Y.push(__ak99.acilis(w));for(let i=0;i<16;i++){t.mek=null;S.gun+=9;F.teslim({key:w.key,gen:1,yz:S.gun},'ev');const x=t.mkt.slice(-1)[0].p.filter(p=>ATES_SOY[g].m.includes(p));M.push(...x);}return [Y.filter(x=>ATES_SOY[g].y.includes(x)).length,new Set(Y).size,M.length,new Set(M).size,__ak99.acilis(w)];}""",g);ol(g+' ateşten sonraki sözler',r[0]==8 and r[1]==8 and 6<=r[2]==r[3],r)
        # görücü ateşin önüne geçmez ama sonsuza kadar da beklemez
        ev(KUR,{'a':a});r=ev("()=>{const w=__w();const x=__at99.once(w);S.gun+=45;return [x,__at99.once(w)];}");ol('görücü sırası',r==[True,False],r)
        # kapat aç
        ev(KUR,{'a':a});r=ev("()=>{const F=__fl54,w=__w();F.teslim({key:w.key,sid:F.sirada(w,'m').id,yz:S.gun},'ev');const s=JSON.parse(JSON.stringify(S));Object.assign(S,s);return [__at99.yandi(__w()),F.mekSec(F.T(w.key).mek).length];}");ol('kayıttan sonra sürer',r[0] and r[1]>=2,r)
        # kendiliğinden gelir
        ev(KUR,{'a':a});r=ev("()=>{const F=__fl54;let g=0;while(g++<90){S.gun++;F.gun();const q=S.yz54.kuy.find(q=>S.gun>=q.g);if(q){F.teslim(q,'ev');if(/^ates/.test(q.sid||''))return g;F.T(__w().key).mek=null;}}return -1;}");ol('mektup kendiliğinden geliyor',0<r<=60,r)
        n2=ev("()=>{const L=[];for(const g in ATES_SOY){ATES_SOY[g].ara.forEach(x=>x.forEach((y,i)=>i?L.push(y[0],y[2]):L.push(y)));['y','m','kop'].forEach(k=>L.push(...ATES_SOY[g][k]));}for(const h in ATES_HUY){ATES_HUY[h].kus.forEach(x=>L.push(...x));L.push(...ATES_HUY[h].isin);}for(const a in __at99.K){const x=__at99.K[a];L.push(...x.m,x.y);x.mo.concat(x.yo).forEach(o=>L.push(o[0],o[2]));}const s={};L.forEach(x=>s[x]=(s[x]||0)+1);return [L.length,Object.keys(s).filter(x=>s[x]>1),L.filter(x=>/ {2}|\\||(^|\\s)çay(ı|ını|da)?(?![a-zçğıöşü])|dakika|telefon/.test(x))];}");ol('hiçbir söz iki kez yazılmamış',n2[1]==[] and n2[2]==[],n2);print('  söz sayısı',n2[0])
    print(f'✓ {n[1]} kadın, {n[0]} denetim',flush=True)
