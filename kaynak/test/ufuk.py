#!/usr/bin/env python3
"""Yolların öğretici sonrası (oyun_84): tek satırlık ufuk hedefi, dünyadan gelenler, ödünç asker, ticaret öğreticisi. Kullanım: ufuk.py [en boy]. Resimler /tmp/uf"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,726)
# zinciri baştan sona yürütür: her düğümde i. seçeneği seçer, yazıyı toplar
YUR="""([a,secimler])=>{const N=__zn67,Z=N.ZN[a],yazi=[];N.basla(a);let n=0;while(N.D()[a].d!=='son'&&n++<12){const z=N.D()[a],d=Z.d[z.d];if(d.kos&&!d.kos(z.v)){const g=(S.gorevler||[]).find(g=>g.uf===a);if(g)gorevBitir(g,'');if(d.kos&&!d.kos(z.v)){yazi.push('BEKLİYOR '+z.d);break;}}
  S.gun+=(d.bek||0);const c=N.yeri(z,d);if(c)S.sehir=c;S.panel=d.yer==='yol'?null:d.yer;const o=d.E.kur();yazi.push(o.anlat,o.soz,o.ad,o.kim,N.V(d.davet,z.v));if(N.IPU[a]&&N.IPU[a][z.d])N.IPU[a][z.d].forEach(x=>yazi.push(N.V(x,z.v)));if(d.oz)d.oz.forEach(x=>yazi.push(N.V(x,z.v)));let L=o.sec,m=0,r=null;const d0=z.d;while(L&&L.length&&m++<9){const A=L.filter(x=>!x[2]);if(!A.length){yazi.push('KİLİT');break;}const x=A[(secimler+m)%A.length];yazi.push(x[0]);r=d.E.sec(x[1],o);if(r.kavga){yazi.push('kavga');r=d.E.sec(d.a[x[1]][3].kavga.w,o);}yazi.push(r.anlat||(r.devam&&r.devam.anlat),r.soz||(r.devam&&r.devam.soz));L=r.devam&&r.devam.sec;}if(N.D()[a].d===d0){yazi.push('TAKILDI '+d0);break;}}return yazi.filter(x=>x!=null);}"""
def zincir(T,ad,on=''):
    for s in range(4):
        T.kur(para=5000);T.pg.evaluate("()=>{S.para=5000;S.zn67={};S.gorevler=[];S.uf84={k:'kervan',i:0,b:{}};S.hizmet=null;S.beceri.hitabet=60;"+on+"}")
        y=T.pg.evaluate(YUR,[ad,s]);k=[x for x in y if any(q in x for q in('undefined','NaN','[object','{','TAKILDI','BEKLİYOR','KİLİT'))]
        T.ol(f'{ad} #{s} bitiyor',not k and len(y)>4,k)
YALNIZ=os.environ.get('PARMAK')
if __name__=='__main__':
  with basla('/tmp/uf',W,H) as T:
    pg,ol=T.pg,T.ol
    for a in ('ufortak','ufborc','ufcagri','ufsaray'):zincir(T,a)
    # liste: tek ufuk satırı, en altta, rozette yok
    T.kur();pg.evaluate("()=>{S.koken='tuccar';S.intikam={bitti:true};S.gorevler=[];S.uf84=null;S.yol199=null;S.beceri.ticaret=31;S.mulk={};S.sahip={};S.kervanlar=[];S.atolyeler=[];S.zn67={};render();}")
    L=pg.evaluate("__gorev203().map(g=>[g.b,g.m,g.ip,g.ufuk])");ol('tek ufuk satırı',[x[3] for x in L].count(1)==1 and L[-1][3]==1,L);ol('hedef bir tık ötede',L[-1][1]=='Ticaret becerini 50 yap' and '31 / 50' in L[-1][2],L)
    ol('rozette yok',pg.evaluate("(()=>{const i=document.querySelector('#gd213 i');return !i||i.textContent===''})()"));pg.evaluate("document.getElementById('gd213').click()");pg.wait_for_timeout(300);T.sh('liste')
    pg.locator('[data-uf84="deg"]').click();pg.wait_for_timeout(200);ol('başka yol',pg.evaluate("S.uf84.k")=='kilic');T.sh('liste2')
    # hedef dolunca kişi gelir, akçe gelmez
    pg.evaluate("()=>{const o=document.getElementById('sd203');if(o)o.remove();__uf84.sec('kervan');S.beceri.ticaret=60;}");p=pg.evaluate("S.para");pg.evaluate("render()");ol('hedef doldu, tüccar bekliyor',pg.evaluate("S.uf84.i===1&&S.zn67.ufortak&&S.zn67.ufortak.d==='teklif'") and pg.evaluate("S.para")==p);T.sh('oldu')
    pg.evaluate("()=>{S.ol161={son:{},gun:S.gun};/* rastgele olay kartın önüne geçmesin */S.sehir=S.zn67.ufortak.v.c;S.mod='sehir';S.panel='pazar';render();}");pg.wait_for_timeout(500);ol('haber kartı',pg.locator('#dv67').count()==1);T.sh('haber');pg.locator('#dv67 [data-g="1"]').click();pg.wait_for_timeout(1800);T.sh('sahne');ol('sahne sığıyor',not T.sig(),T.sig())
    # ödünç asker
    r=pg.evaluate("()=>{S.konusma=null;S.olay161=null;S.dv67=null;S.panel=null;S.ordu={};orduSay();S.lordIliski={edirne:20};__uf84.odunc('edirne',20,null);const a=orduSay();askerKayip(3);__uf84.iade();return [a,orduSay(),S.lordIliski.edirne,S.uf84.od];}");ol('ödünç asker geri döner',r==[20,0,23,None],r)
    # âlim: yeni oyunda yok, eski kayıtta çalışır
    ol('âlim seçimde yok','data-k="alim"' not in pg.evaluate("ekranKoken()"));pg.evaluate("()=>{S.koken='alim';S.uf84=null;render();}");ol('eski âlim saraya bağlı',pg.evaluate("S.uf84.k")=='saray')
    # ticaret öğreticisi: masraf geri döner, çatışma iki kişilik
    T.kur();r=pg.evaluate("""()=>{S.koken='tuccar';S.uf84=null;S.gun=1;S.itibar=0;S.para=380;S.ordu={};orduSay();S.stok={};S.maliyet={};S.sehir='edirne';S.gorevler=[];__yl199.baslat('kervan',true);S.rp229z=1;S.rp229serbest=0;render();const p0=S.para;const g=Object.keys(MALLAR).find(g=>S.pazar.edirne[g]>10&&alis1('edirne',g)<12&&alis1('edirne',g)>2);al(g,5);__yl199.kontrol();const a1=S.yol199.adim;S.havuz={};const t=Object.keys(havuz('edirne'))[0];topla(t,3);S.yol199.son=null;__yl199.kontrol();const a2=S.yol199.adim;S.yol199.son=null;S.aktif={tur:'yol',from:'edirne',to:'istanbul',p:.5,gun:3,gecen:1,encAt:.3};const k=karsilasma();const e=S.enc&&S.enc.sayi;S.enc=null;S.aktif=null;S.sehir='istanbul';const m=sat(g,5);__yl199.kontrol();return [p0,S.para,a1,a2,k,e,m,S.yol199&&S.yol199.adim,orduSay()];}""")
    ol('mal → asker → satış',r[2]==1 and r[3]==2 and r[7]==3,r);ol('çatışma kolay',r[4] and r[5]==2,r);ol('masraf geri döndü',r[1]>=r[0],r)
    pg.evaluate("()=>{S.yol199.son=null;S.yol199.giris=1;S.para=200;S.konusma=null;S.enc=null;S.savas=null;S.yol199.adim=3;S.panel=null;S.mod='sehir';S.rp229off=0;render();}");pg.wait_for_timeout(400);pg.evaluate("S.hikayeKart=null;S.son=null;render()");pg.wait_for_timeout(900);ol('öğretici bitti, ufuk kaldı',pg.evaluate("!!S.rp229serbest&&!S.yol199&&S.uf84.k==='kervan'"),pg.evaluate("[S.rp229serbest,S.yol199,S.uf84]"));T.sh('bitti')
    # rehber parmağının gösterdiği yere basa basa ticaret öğreticisi baştan sona yürür
    T.yukle();T.kur();pg.evaluate("""()=>{S.koken='tuccar';S.uf84=null;S.gun=1;S.itibar=0;S.para=380;S.ordu={};orduSay();S.stok={};S.maliyet={};S.pazar=S.pazar;S.sehir='edirne';S.gorevler=[];S.havuz={};S.intikam={bitti:true};S.hizmet=null;S.yoldas=[];S.beceri={...S.beceri};S.enerji=100;S.rp229z=1;S.rp229serbest=0;__yl199.baslat('kervan',true);S.mod='sehir';S.panel=null;S.tanit=new Proxy({},{get:()=>1,has:()=>true});render();}""")
    iz=[];takip=0
    for i in range(int(os.environ.get('N','260'))):
        pg.wait_for_timeout(260)
        d=pg.evaluate("""()=>{if(S.rp229serbest)return ['bitti'];if(S.hikayeKart){S.hikayeKart=null;render();return ['kart'];}const y=document.querySelector('#yl199 [data-yl]');if(y){y.click();return ['yl'];}if(S.enc){return ['enc',S.enc.sayi];}if(S.savas)return ['savas',!!S.savas.bitti];if(S.esirSecim){esirSec('serbest');render();return ['esir'];}if(S.son&&document.querySelector('#sonbar button')){}const o=document.getElementById('rp229');if(!o||o.style.display==='none')return ['yok',S.aktif?Math.round(S.aktif.p*100):null,S.panel,S.mod];const h=o.querySelector('.h').getBoundingClientRect();return ['el',h.left+h.width/2,h.top+h.height/2,o.querySelector('.b span').textContent,S.yol199.adim];}""")
        if not iz or iz[-1][:1]+iz[-1][3:]!=d[:1]+d[3:]:iz.append(d)
        if d[0]=='bitti':break
        if d[0]=='el':pg.mouse.click(d[1],d[2])
        if d[0]=='enc':
            T.sh('cete');pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='encSec';b.dataset.k='harac';document.getElementById('app').appendChild(b);b.click();}")
        if d[0]=='savas':pg.evaluate("()=>{S.savas=null;if(S.aktif)S.aktif.durdu=false;render();}")
    son=pg.evaluate("[S.para,orduSay(),S.sehir,S.uf84,S.son&&S.son.metin]");ol('parmakla yürüyerek öğretici bitiyor',d[0]=='bitti' and son[0]>=380,[iz[-14:],son]);print([x[3] for x in iz if x[0]=='el'],son);T.sh('yuru')
