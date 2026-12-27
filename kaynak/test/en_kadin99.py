"""Ev halkı ve hikâye kadınları İngilizcede: her cümle çevrili mi (iki cinsiyet), her ekran sığıyor mu, ekranda Türkçe kalıyor mu.
python3 kaynak/test/en_kadin99.py [en boy]   → TEMİZ bitmeli. Ekranlar /tmp/enkd99/"""
import os,sys
sys.path.insert(0,__file__.rsplit('/',1)[0]);os.environ['DIL']='en'
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,794)
TR="""const AD=/İstanbul|Gülfem|akçe/g;const tr=t=>/[ığşİĞŞ]|[«»]/.test(t.replace(AD,''))||/(?<!['’])\\b(ve|bir|için|değil|var|yok|beyim|efendim|Beyim|Efendim)\\b/.test(t.replace(AD,''));
const bozuk=(a,k)=>{if(typeof a!=='string'||!/\\p{L}{2}/u.test(a))return;const b=__dil.cevir(a);if((b===a&&!/^(Marta|Klara|Lucia|Zanetta|Nastasya|Mahbanu|Bogna|Emine|Gerda|Yuliya|Donna Caterina|Leyla|Sofia|Meryem|Seyyide|Despina|Bianca|Jadwiga|Halina)$/.test(a))||tr(b)||/[.!?”]{1}\\.$/.test(b.replace(/…/g,'')))K.add(k+' · '+a.slice(0,110)+' → '+b.slice(0,110))};"""
with basla('/tmp/enkd99',W,H) as t:
    pg=t.pg;t.kur();E=pg.evaluate
    E("()=>{S.rp229z=null;S.gun=400;S.sehir='istanbul';S.al99={gl:{},son:0,yen:-99};S.om99=null;S.ev2=null;S.es=null;S.mulk={};window.__yt78.kapali=true;__kd99.kapali=0;['konusma','hikayeKart','olay161','son','aw','tanis','sohbet','parsomen','huzur','enc','yerOlay','dv67','esirSecim','esir207','kov218','mola','ruya'].forEach(k=>{S[k]=null})}")
    for cins in('erkek','kadin'):
        r=E("(c)=>{const K=new Set();let n=0;S.cins=c;"+TR+"""const d=(a,k)=>{if(a){n++;bozuk(__kd99.V(a),k)}};for(const k of __kd99.EV.concat(__kd99.OL)){d(k.ad,k.id);d(k.kim,k.id);d(k.cag,k.id);k.z.forEach((z,i)=>{for(const a in z){const q=z[a],y=k.id+i+'.'+a;d(q.ad,y);d(q.kim,y);d(q.an,y);d(q.s,y);(q.c||[]).forEach(o=>d(o[0],y))}})}return [n,[...K]]}""",cins)
        t.ol(f'{cins}: {r[0]} cümle çevrili',r[0]>600 and not r[1],'\n   '+'\n   '.join(r[1][:60]))
    r=E("""async()=>{const K=new Set();let say=0;"""+TR+"""CanliPortre.hiz('aninda');const w=document.createTreeWalker.bind(document);
     const bak=(y)=>{say++;const h=document.querySelector('#kd99'),N=w(h,4);let x;while(x=N.nextNode())if(tr(x.data))K.add(y+' Türkçe: '+x.data.slice(0,80));
      h.querySelectorAll('footer button,main p,.kg99,.et99 span,header b,header small').forEach(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight+1||q.top<0||q.right>innerWidth+4||e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')K.add(y+' taşma '+Math.round(q.top)+' '+e.textContent.slice(0,40))});
      const b=h.querySelector('.boy68');if(b&&b.style.visibility!=='hidden'&&!h.querySelector('.kg99')&&(b.getBoundingClientRect().top<30||b.offsetHeight<140))K.add(y+' figür '+b.offsetHeight)};
     for(const c of ['erkek','kadin']){S.cins=c;for(const k of __kd99.EV.concat(__kd99.OL)){if(k.cag){__kd99.ac({k,z:0,n:'bas'});bak(k.id+' haber');__kd99.kapat()}k.z.forEach((z,i)=>{for(const a in z){S.kd99={gl:{},b:{},iz:{sargi:1,boncuk:1},bek:[],son:0,sonEv:0,git:{}};S.para=5000;S.can=50;S.mod='sehir';S.mulk={istanbul:{huzur:50,garnizon:20}};S.stok={bugday:20};
       __kd99.ac({k:Object.assign({},k,{cag:null}),z:i,n:'bas'});const H0=__kd99.hal;__kd99.kapat();__kd99.ac({k:Object.assign({},k,{cag:null}),z:i,n:a==='bas'?'bas':a});bak(k.id+i+'/'+a);__kd99.kapat()}})}}S.cins='erkek';return [say,[...K]]}""")
    t.ol(f'{r[0]} ekran İngilizce ve sığıyor',r[0]>400 and not r[1],'\n   '+'\n   '.join(r[1][:50]))
    r=E("()=>{const K=new Set();"+TR+"""S.sehir='istanbul';S.ev2={c:'istanbul',sv:2,oda:3};let n=0;const e=document.createElement('div');document.body.appendChild(e);for(const b of [-10,0,30])for(let g=600;g<640;g++){S.gun=g;S.kd99.b={kalfa:b};const h=__kd99.kart();if(!h)continue;n++;e.innerHTML=h;const w=document.createTreeWalker(e,4);let x;while(x=w.nextNode())if(tr(x.data))K.add(x.data)}e.remove();return [n,[...K]]}""")
    t.ol(f'ev kartı İngilizce ({r[0]} gün)',r[0]>50 and not r[1],r[1])
    A=lambda k,z,n:E("([k,z,n])=>{S.kd99.iz={};__kd99.ac({k:Object.assign({},__kd99.H[k],n==='cag'?{}:{cag:null}),z,n:n==='cag'?'bas':n})}",[k,z,n])
    E("()=>{CanliPortre.hiz('normal');S.para=900}")
    for k,z,n in(('gerda',0,'cag'),('kahya',0,'bas'),('katerina',0,'bas'),('despina',0,'bas'),('kalfa',0,'bas')):
        A(k,z,n);pg.wait_for_timeout(3500);t.sh(k+'_'+n);E("()=>__kd99.kapat()")
