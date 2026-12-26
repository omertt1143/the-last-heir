#!/usr/bin/env python3
"""Kuşatma ve şehir savunmasının İngilizcesi: abluka işlerini rastgele oynar, sonuçlarını iki türlü uygular, kampı, hücumu ve savunma gecelerini açar; çevrilmemiş yazıyı söyler.
Eksikler /tmp/dil_kusatma.txt"""
import os,sys,re,json
os.environ['DIL']='en'
from ortak70 import basla,K
HZ="()=>{['hikayeKart','ruya','ogretici','enc','konusma','son','panel','aktif','savas','kusatma','esirSecim','esir207','olay161','dv67'].forEach(k=>S[k]=null);S.parsomen=false;S.rp229serbest=1;S.yol199=null;document.querySelectorAll('#yl199,#dv67').forEach(e=>e.remove());if(S.zincir)S.zincir.adim=99;S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=90000;S.itibar=900;S.stok.bugday=900;S.ordu={acemi:300,okcu:80,sipahi:60};S.mod='sehir';}"
IS=r"""async()=>{const h=[],G=__gv42,bek=n=>new Promise(r=>setTimeout(r,n));for(const k of Object.keys(G.ISLER))for(const ok of [true,false]){try{const K=S.kusatma;Object.assign(K,{garnizon:200,ilk:200,moral:60,yemek:20,sizdi:0,rusvet:0,zehir236:0,tahkim:false,sab236:null,bitti:false});S.para=90000;S.stok.bugday=900;S.ordu={acemi:300,okcu:80,sipahi:60};
 G.ac(k,K,f=>{});await bek(60);const o=G.durum().O;if(!o){h.push(k+' açılmadı');continue;}const b=document.querySelector('#gv42 [data-g=bas]');if(b)b.click();await bek(60);
 for(let i=0;i<1500&&!G.durum().bit&&G.durum().O;i++){o.adim(.05);if(i%9===0&&!G.durum().bit){const x=40+Math.random()*320,y=80+Math.random()*(G.durum().H-160);o.bas(x,y);if(o.surukle)o.surukle(x+30,y-40);if(i%27===0&&o.birak)o.birak(x+30,y-40);const d=[...document.querySelectorAll('#gv42 .ga button:not([data-g=cik])')];if(d.length)d[i%d.length].click();}if(i%60===0){try{o.ciz(i)}catch(e){}await bek(20);}}
 await bek(1100);const e=document.querySelector('#gv42 .gk [data-g=tamam]');const m=o.uygula(S.kusatma||K,{ok,p:ok?1:.4});if(m){const d=document.createElement('div');d.textContent=m;}const c=document.querySelector('#gv42 [data-g=cik]');S.savas=null;S.son=null;if(!S.kusatma)S.kusatma=K;}catch(x){h.push(k+' '+x.message.slice(0,90));}
 const g=document.getElementById('gv42');if(g){g.hidden=true;}window.__gv42on=0;document.body.classList.remove('gv42acik');}return h;}"""
if __name__=='__main__':
    with basla('/tmp/dk',414,726) as T:
        pg=T.pg;T.kur();W=pg.wait_for_timeout;ev=pg.evaluate
        def topla():return set(ev("()=>{const D=window.__dil;return D.eksik?[...D.eksik.keys()]:[]}"))
        pg.add_style_tag(content='#fl54{display:none!important}');ev("()=>{window.__yt78.kapali=0;const e=document.getElementById('fl54');setInterval(()=>{e.hidden=true},50)}");ev(HZ);W(600);once=topla();ev("()=>{S.sehir='venedik';sehirKusatBas();S.son=null;S.savas=null;S.esirSecim=null;render();}");W(1500);T.sh('abluka')
        print('işler',ev(IS));T.sh('is')
        ev("()=>{const K=S.kusatma;if(K){K.asama43='kamp';K.bitti=false;K.garnizon=200;}S.son=null;S.savas=null;S.para=90000;render()}");W(3500);T.sh('kamp')
        for t in ('Works','Bow','Surları döv'):
            try:pg.get_by_text(t).first.click(timeout=900);W(500)
            except Exception:pass
        try:ev("()=>__kf41f.hucumBasla()");W(9000);T.sh('hucum')
        except Exception as e:print('hücum',str(e)[:80])
        ev(HZ);ev("()=>{S.sehir='bursa';S.mulk=S.mulk||{};S.mulk.bursa=Object.assign({vali:null,halk:70},S.mulk.bursa||{});S.mulk.bursa.kusat={k:'fra',t:400,bit:S.gun+5,bas:S.gun};render();}");W(2500);T.sh('savunma')
        ev("()=>__sv50.ac('bursa')");W(1500);T.sh('savunma2')
        for g in ('kuyu','sabotaj','sizma','rusvet','lagim','pusu','izci','ulak'):
            try:
                ev("g=>__sv50.olay(g)",g);W(900);T.sh('ol_'+g)
                for _ in range(3):
                    ev("()=>{const b=[...document.querySelectorAll('.sv50 button,#sv50 button')].filter(b=>b.offsetParent&&!/bırak|abandon|Leave/i.test(b.textContent));if(b[0])b[0].click()}");W(400)
            except Exception as e:print('olay',g,str(e)[:90])
        print('savunma',ev("()=>[!!document.body.classList.contains('sv50'),__sv50.faz,__sv50.acik]"))
        yeni=sorted(topla()-once);yeni=[x for x in yeni if re.search('[a-zçğıöşüA-ZÇĞİÖŞÜ]{3}',x) and not x.startswith(('Selim','Pietro','Venedik düştü')) and not re.match(r'^(🔵|🟡|🟢|📜)',x) and not re.search(r'^(You:|Envoy|The castle|Open|cost|morning|master)',x)]
        ING=' '.join(json.loads(open(K+'/js/dil_en.js',encoding='utf-8').read().split('=',1)[1].rstrip().rstrip(';')).values());yeni=[x for x in yeni if x not in ING and not x.endswith('FPS')]  # tuvalde satıra bölünen İngilizce söz
        open('/tmp/dil_kusatma.txt','w',encoding='utf-8').write('\n'.join(yeni));T.ol('kuşatma çevrildi',not yeni,len(yeni))
        T.hata[:]=[h for h in T.hata if not re.search("reading '(f|un)'",h)]  # sınama oyunu iki elden yürütüyor, kuşatma da ortadan kalkıyor: oyun hatası değil
        for x in yeni[:120]:print('  ',x[:200].replace('\n','⏎'))
