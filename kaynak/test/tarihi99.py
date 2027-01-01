"""Tarihî hükümdarların hikâyeleri (oyun_99_soz_lorddert3): herkes kendi yıllarında, kendi şehrinde açılır; her yol biter, her cevap sığar. Kullanım: tarihi99.py [en boy] [oyun sayısı]"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736);OYUN=int(sys.argv[3]) if len(sys.argv)>3 else 150
L=open(os.path.dirname(os.path.abspath(__file__))+'/lord_konus.py').read()
SIF=re.search(r'^SIF="(.*)"$',L,re.M).group(1);SIGMA=L.split('SIGMA="""')[1].split('"""')[0]
KIR=r'[{}¦|@]|undefined|null|NaN|\biz=|(?:^|\s)[?!][a-zçğıöşü_]\w*'
with basla('/tmp/tarihi99',W,H) as t:
    pg=t.pg;ol=t.ol;J=pg.evaluate;t.kur();pg.add_style_tag(content='#sr210,#fl54,#bl208,#nf193,#gv79,#vr79,#bl79,#lh175ov,#yl199{display:none!important}')
    J("()=>{window.__ky=(a,y)=>{/* hikâyenin açık olduğu ilk gün (y: en erken yıl) */const Z=__ld99.coz()[a];S.mulk={};S.sahip=S.sahip||{};for(let g=0;g<9000;g+=20){S.gun=g;if(yilNow()<(y||0))continue;__th99.tazele();if(__ld99.yilUy(Z)&&__ld99.yerK(Z))return g}return -1}}")
    AD=J("()=>Object.entries(__ld99.coz()).filter(e=>e[1].kisi).map(e=>e[0])");print(len(AD),AD)
    x=J("(A)=>A.map(a=>{const g=__ky(a);return [a,g,g<0?null:__ld99.yerK(__ld99.coz()[a])]})",AD);ol('herkesin yeri ve yılı var',all(y[1]>=0 and y[2] for y in x),x);print({a:(g,c) for a,g,c in x})
    r=J("""([AD,OYUN])=>{const o={hata:[],son:{},yol:0,kes:0};for(const a of AD){const Z=__ld99.coz()[a],g0=__ky(a),gec=Z.L.map(s=>s.yl&&s.yl[0]).filter(Boolean),G=[g0].concat(gec.map(y=>__ky(a,y))).filter(g=>g>=0);
      for(let t=0;t<OYUN;t++){let k=t*7919+13;const sec=n=>{k=(k*1103515245+12345)&0x7fffffff;return (k>>8)%n};S.kn99=null;__ld99.H();if(sec(2))S.kn99.h.$i={z_mustafa:1};if(a==='h_suleyman2')S.kn99.h.h_suleyman={a:'@|Kanuni Sultan Süleyman',c:'istanbul',gor:['4'],g:0,b:{},bit:1};S.gun=G[sec(G.length)];S.para=9000;let g=0,bit=null,bos=0;S.lordIliski={};
       while(g++<60){__th99.tazele();const c=__ld99.yerK(Z);if(!c){o.kes++;bit='kesildi';break}S.lordIliski[c]=70;S.sehir=c;const h=__ld99.H()[a];if(h&&h.bit){bit=h.gor[h.gor.length-1];break}const q=__ld99.ac(c);if(!q){S.gun+=15;if(++bos>20){o.hata.push(a+' takıldı '+JSON.stringify(h));break}continue}bos=0;if(!__ld99.H()[a]){o.hata.push(a+' başka hikâye açıldı');break}
        let u=q,m=0;while(u&&m++<8){if(!u.o.length||!u.l.length){o.hata.push(a+' boş tur '+JSON.stringify(__ld99.H()[a]));break}const r=u.o[sec(u.o.length)].f();u=r.sur?r.sur():null}S.gun+=5}
       if(!bit)o.hata.push(a+' bitmedi');else if(bit!=='kesildi')o.son[a+'.'+bit]=(o.son[a+'.'+bit]||0)+1;o.yol++}}o.hata=[...new Set(o.hata)].slice(0,8);return o}""",[AD,OYUN])
    ol('%d rastgele oyun: biter ya da hükümdar değişir (%d)'%(r['yol'],r['kes']),not r['hata'],r['hata']);print(r['son'])
    b=J("(A)=>A.flatMap(a=>__ld99.coz()[a].L.filter(s=>s.son).map(s=>a+'.'+s.id))",AD);x=[k for k in b if k not in r['son']];ol('bütün sonlara varılabilir',not x,x)
    # taşınan şah: Tebriz'de başlayan hikâye Kazvin'de sürer
    x=J("()=>{S.kn99=null;__ky('h_tahmasb');const c=__ld99.yerK(__ld99.coz().h_tahmasb);S.lordIliski={};S.lordIliski[c]=70;let u=__ld99.ac(c);while(u){const r=u.o[0].f();u=r.sur?r.sur():null}while(yilNow()<1556){S.gun+=20}__th99.tazele();const d=__ld99.yerK(__ld99.coz().h_tahmasb);S.lordIliski[d]=70;const q=__ld99.dugme(d);return [c,d,q,__ld99.H().h_tahmasb.gor,__ld99.dugme(c)]}");ol('şah taşınınca hikâye peşinden gider',x[0]=='tebriz' and x[1]=='kazvin' and x[2] and not x[2][3] and x[3]==['1'],x)
    # iki hikâyeli padişah
    x=J("()=>{S.kn99=null;__ky('h_suleyman');const s=__ld99.bul('istanbul').a;__ld99.H().h_suleyman={a:'@|'+__ld99.adi('istanbul'),c:'istanbul',gor:['4'],g:0,b:{},bit:1};const o=__ld99.dugme('istanbul');__ky('h_suleyman2');S.lordIliski.istanbul=70;return [s,o,__ld99.bul('istanbul').a]}");ol('padişahın ikinci hikâyesi 1553 güzünden sonra',x==['h_suleyman',None,'h_suleyman2'],x)
    bas=lambda m:J("(m)=>{const b=document.querySelector('#sl79 footer button[data-w=\"'+m+'\"]');if(!b||b.disabled)throw Error('yok '+m+': '+document.querySelector('#sl79 footer').textContent);b.click()}",m)
    yaz=lambda:J("()=>document.querySelector('#sl79 main').textContent")
    kot=[];n=0
    for a in AD:
        for s in J("(a)=>__ld99.coz()[a].L.map(s=>[s.id,s.n.length,[...new Set(s.n.flatMap(n=>n.h.map(h=>h.v||h.y).concat(n.o.map(h=>h.v||h.y))).filter(Boolean))]])",a):
            for fl in [None]+s[2]:
                for nd in range(s[1]):
                    i=0
                    while i<4:
                        J("([a,sid,nd,fl])=>{"+SIF+"S.itibar=90000;S.para=9000;S.kabulIzin={};S.kabulGun={};S.sl79=null;S.sy79=null;S.kn99=null;S.gd71=null;S.gorevler=[];S.dd99=null;S.kt99={sr:new Proxy({},{get:()=>S.gun})};__ky(a);const Z=__ld99.coz()[a],c=__ld99.yerK(Z);S.sehir=c;S.lordIliski={};S.lordIliski[c]=60;const b={};if(fl&&fl.slice(0,2)!=='z_')b[fl]=1;if(a==='h_suleyman2')__ld99.H().h_suleyman={a:'@|'+__ld99.adi(c),c:c,gor:['4'],g:0,b:{},bit:1};__ld99.H()[a]={a:'@|'+__ld99.adi(c),c:c,gor:[],ic:sid,n:nd,top:0,g:S.gun,b:b};if(fl)__ld99.H().$i={[fl]:1};S.panel='lord';render();__sl79.ac();document.querySelectorAll('#tk191,#sonkart').forEach(e=>e.remove())}",[a,s[0],nd,fl])
                        bas('konular')
                        if nd==0 and i==0:
                            if fl is None and s[0]=='1':t.sh('liste_'+a)
                            x=J(SIGMA)
                            if x:kot.append((a,s[0],'liste',x))
                        bas('kn_hikaye');m=yaz();x=J(SIGMA)
                        if nd==0 and i==0 and fl is None and s[0]=='1':t.sh('b_'+a)
                        if x:kot.append((a,s[0],nd,x))
                        k=J("()=>document.querySelectorAll('#sl79 [data-w=ldcvp]').length")
                        if i>=k:break
                        J("(i)=>document.querySelectorAll('#sl79 [data-w=ldcvp]')[i].click()",i);n+=1;m+=yaz();x=J(SIGMA)
                        if x:kot.append((a,s[0],nd,i,x))
                        if re.search(KIR,m):kot.append((a,s[0],nd,i,m))
                        i+=1
    ol('%d cevap sığıyor ve temiz'%n,not kot,kot[:8])
