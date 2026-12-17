import json,sys
from playwright.sync_api import sync_playwright
src=open('/home/claude/test/sweep158.py').read()
START=src.split("JS='''")[1].split("'''")[0]
DRIVE='''async (cfg)=>{
 const {goal,max,pref,seed,setup,avoid,rapor}=cfg;const AV=avoid?new RegExp(avoid,'i'):null;let sd=seed>>>0;const rnd=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
 if(setup)eval(setup);render();
 const vis=e=>{if(e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;let p=e;while(p&&p!==document.body){const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden'||cs.pointerEvents==='none')return false;p=p.parentElement;}return true;};
 const BL=['yeni','sil','kayitSil','menu','girisSek','sesHizli','hile','geriHikaye','ovKapat','indir','ayar','sekme'];
 const an=e=>e.dataset.a||(e.dataset.b?'b_'+e.dataset.b:e.dataset.c?'c_'+e.dataset.c:e.dataset.y?'y_'+e.dataset.y:'?');
 const P=new RegExp(pref||'.^','i');const log=[];let steps=0,stuck=0;const n0=window.__errs.length;const seen={};
 const ok=()=>{try{return eval(goal);}catch(e){return false;}};
 while(steps<max&&!ok()){
  steps++;
  let L=[...document.querySelectorAll('[data-a],[data-b],[data-c],[data-y]')].filter(vis).filter(e=>!BL.includes(an(e)));
  if(AV){const L2=L.filter(e=>!AV.test(an(e)+' '+(e.dataset.k||'')+' '+(e.textContent||'')));if(L2.length)L=L2;}
  if(!L.length){stuck++;const pb=[...document.querySelectorAll('#pgbar .pgr button')].filter(b=>!b.disabled);if(pb.length){pb[pb.length-1].click();continue;}
    log.push('SOFTLOCK@'+steps+' '+Object.keys(S).filter(k=>S[k]&&typeof S[k]==='object'&&/savas|duello|kusat|sohbet|tanis|hanci|ikna|olum|dugun|enc|mola|esir|hikayeKart|ruya|huzur|yerOlay/.test(k)).join(','));break;}
  const w=L.map(e=>{const k=an(e)+(e.dataset.k||e.dataset.i||'');return (P.test(an(e)+' '+(e.dataset.t||'')+' '+(e.dataset.k||'')+' '+(e.textContent||''))?4:1)/(1+(seen[k]||0)*0.5);});
  let x=rnd()*w.reduce((a,b)=>a+b,0),i=0;for(;i<w.length;i++){x-=w[i];if(x<=0)break;}if(i>=L.length)i=L.length-1;
  const e=L[i];const k=an(e)+(e.dataset.k||e.dataset.i||'');seen[k]=(seen[k]||0)+1;
  e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
  if(S.aktif){UI.hiz=3;await new Promise(r=>setTimeout(r,20));}else await new Promise(r=>setTimeout(r,2));
  if(S.duello&&!S.duello.bitti)await new Promise(r=>setTimeout(r,30));
 }
 let rp='';try{rp=rapor?String(eval(rapor)):'';}catch(e){rp='rapor hata '+e.message;}
 return {basari:ok(),rp,steps,stuck,log,errs:window.__errs.slice(n0).slice(0,6),gun:S.gun,para:Math.round(S.para),son:((S.son&&S.son.metin)||'').replace(/<[^>]+>/g,'').slice(0,140),ow:(S.sahip||{}).edirne,duel:S.duello?{b:S.duello.bitti,z:S.duello.zafer}:null,vis:[...document.querySelectorAll('[data-a],[data-b]')].filter(vis).slice(0,8).map(e=>an(e)+':'+(e.textContent||'').trim().slice(0,14)).join(' | '),kart:S.hikayeKart&&S.hikayeKart.baslik};
}'''
SC=[
 ('banka_tef2',"S.hikayeKart=null;S.panel='banka';S.tanit=S.tanit||{};S.tanit.banka=1;S.gun=100;S.para=90000;S.itibar=600;S.can=100;S.sehir='ankara';S.mod='sehir';UI.sekme='harita';S.banka={mev:{},bank:{ankara:{sahip:sahipOf('ankara'),halk:3000,bas:0,muhafiz:false}},top:0};window.__tf156.TF().serm=40000;S.lordIliski.ankara=40;for(let i=0;i<8;i++){S.gun+=7;try{window.__tf156.mektup();}catch(e){}}",'Kredi|kredi|borç|Ver|ver|tefec|Tefec|tahsil|Tahsil|haciz|Haciz|Kabul|kabul',120,'false','sekme|panelKapat|Çek|çek|yat|Yat',"JSON.stringify({kr:window.__tf156.TF().kr,serm:window.__tf156.TF().serm,log:window.__tf156.TF().log.slice(-3)}).slice(0,380)"),
 ('banka_tef',"S.hikayeKart=null;S.sohbet=null;S.panel='banka';S.tanit=S.tanit||{};S.tanit.banka=1;S.para=90000;S.itibar=600;S.can=100;S.sehir='ankara';S.mod='sehir';UI.sekme='harita';",'banka|Banka|ac|yat|kredi|borç|ver|tahsil|haciz|sermaye|tefec|Sermaye',160,'false','sekme|panelKapat',"JSON.stringify({tf:window.__tf156.TF(),para:Math.round(S.para)}).slice(0,300)"),
 ('kervan',"S.acik=S.acik||{};S.acik.kervan=1;S.acik.atolye=1;if(S.zincir){S.zincir.ac.lonca=1;S.zincir.ac.hoca=1;}UI.tucSek='kervan';S.hikayeKart=null;S.panel='tuccar';S.tanit.tuccar=1;S.para=90000;S.itibar=600;S.sehir='bursa';S.mod='sehir';UI.sekme='harita';",'kervan|Kervan|kur|Kur|gönder|yola',160,'false','sekme|panelKapat',"'kervan:'+((S.kervanlar||[]).length)+' para '+Math.round(S.para)"),
 ('atolye',"S.acik=S.acik||{};S.acik.kervan=1;S.acik.atolye=1;if(S.zincir){S.zincir.ac.lonca=1;S.zincir.ac.hoca=1;}S.hikayeKart=null;S.panel='atolye';S.tanit.atolye=1;S.para=90000;S.itibar=600;S.sehir='bursa';S.mod='sehir';UI.sekme='harita';",'atolye|Atölye|kur|al|yap|çalış|calis|dükkan',120,'false','sekme|panelKapat',"'atolye:'+JSON.stringify(S.atolyeler||S.atolye||null).slice(0,120)"),
 ('olum',"S.hikayeKart=null;S.panel=null;S.olum={yas:70,gun:S.gun};",'devam|Devam|yeni|vâris|varis|mirasçı|Tamam',40,'!S.olum',None,"'olum sonrası:'+S.ekran+' gun='+S.gun"),
 ('savas_haydut',"S.ordu={acemi:40,okcu:10};S.para=5000;S.hikayeKart=null;savasBaslat({ad:'Haydut',sayi:20});S.savas.ogr=false;",'emir|kendin|vur|saldir|devam|tamam|kapat|esir|ganimet',400,'!S.savas&&!S.esirSecim&&!S.hikayeKart&&!S.duello','çekil|Geri|kaç|Teslim'),
 ('savas_buyuk',"S.hikayeKart=null;S.ordu={acemi:60,okcu:20};S.para=5000;savasBaslat({ad:'Sipahi alayi',sayi:120});S.savas.ogr=false;",'emir|kendin|vur|saldir|devam|tamam|kapat|esir|ganimet',600,'!S.savas&&!S.esirSecim&&!S.hikayeKart&&!S.duello&&!S.olum','çekil|Geri|kaç|Teslim'),
 ('kusatma_sehir',"S.hikayeKart=null;S.duello=null;S.savas=null;S.itibar=900;S.para=60000;S.ordu={acemi:300,okcu:80,sipahi:60};S.sehir='edirne';sehirKusatBas();",'Hücum|Koçbaşı|Mancınık|Balyemez|Sıkı abluka|İzci|Gece gizlice|rüşvet|Devam|Tamam|Kapat',500,'!S.kusatma&&!S.savas&&!S.esirSecim&&!S.hikayeKart&&!S.duello','Kuşatmayı kaldır|Teslim ol|ovKapat'),
 ('ikna_haydut',"S.hikayeKart=null;S.kusatma=null;S.itibar=500;iknaBaslat({ad:'Reis',sayi:20,ogr:false});",'ikna|devam|son|anlayis|ovgu|kurnaz',120,'!S.ikna&&!S.savas&&!S.duello',None),
 ('sohbet_kisi',"S.hikayeKart=null;S.ikna=null;S.panel=null;S.mod='sehir';UI.sekme='harita';{const k=S.kisiler.find(x=>x.son!==S.gun);k.son=-9;k.tanis=false;sohbetAc(k.id);}",'zs158|sohbet',150,'!S.sohbet',None),
 ('tarihi_kisi',"S.hikayeKart=null;S.sohbet=null;S.tanisilan={};S.tanis={id:SAHISLAR[0].id,secildi:null};",'zs158|tanis',150,'!S.tanis',None),
 ('hanci',"S.hikayeKart=null;S.tanis=null;S.hanciKonus={c:S.sehir,satir:[{kim:'o',m:'Hos geldin.'}],sorulan:[],ruh:'notr',keyif:false};",'zs158|hanci',150,'!S.hanciKonus',None),
 ('inziva_10yil',"S.hikayeKart=null;S.hanciKonus=null;S.ruya=null;S.dugun=null;S.panel='han';S.tanit=S.tanit||{};S.tanit.han=1;S.para=900000;S.itibar=500;S.can=100;S.aktif=null;S.mod='sehir';UI.sekme='harita';S.yas0=S.yas0;",'10 yıl|Tamam|Anladım|Devam|tamam',200,'S.gun>3600||S.olum','1 ay|1 yıl≈|5 yıl|Arena|Pazar|Han|Kervan|Lord|Dinlen|çalış'),
]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("window.__errs=[];window.addEventListener('error',e=>window.__errs.push('E:'+e.message));const ce=console.error;console.error=function(){window.__errs.push('C:'+[...arguments].join(' ').slice(0,150));ce.apply(console,arguments);}")
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(500);pg.evaluate(START);pg.wait_for_timeout(600)
    pg.evaluate("()=>{window.__pgOff=true;S.hikayeKart=null;S.tanit=S.tanit||{};}")
    res={}
    only=sys.argv[1:] 
    for name,setup,pref,mx,goal,avoid,*rp in SC:
        if only and name not in only:continue
        try:
            r=pg.evaluate(DRIVE,{'goal':goal,'max':mx,'pref':pref,'seed':7,'setup':setup,'avoid':avoid,'rapor':(rp[0] if rp else None)})
        except Exception as ex:r={'EXC':str(ex)[:300]}
        res[name]=r;print(name,json.dumps(r,ensure_ascii=False)[:420])
    json.dump(res,open('/tmp/senaryo.json','w'),ensure_ascii=False,indent=1)
    b.close()
