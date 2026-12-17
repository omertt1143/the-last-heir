/* ===== ADIM 157d: TEST HİLE MENÜSÜ (🛠) ===== */
(function(){
const H={};
const sessiz=fn=>{const _t=toast;toast=function(){};try{return fn();}finally{toast=_t;}};
function gunler(n){sessiz(()=>{for(let i=0;i<n;i++){if(S.olum)break;S.hikayeKart=null;S.parsomen=false;gunIsle();}});}
function sehirAl(c){S.sahip=S.sahip||{};S.mulk=S.mulk||{};const eski=sahipOf(c);S.sahip[c]='oyuncu';S.mulk[c]=S.mulk[c]||{garnizon:80,vergi:'orta',huzur:60,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[c].lord};try{lordUygula();}catch(e){}}
const E={
 para:()=>{S.para+=100000;return '+100.000 akçe';},
 para1m:()=>{S.para+=1000000;return '+1.000.000 akçe';},
 itibar:()=>{S.itibar+=1000;return 'İtibar +1000 (nam: '+nam()+')';},
 beceri:()=>{Object.keys(S.beceri).forEach(k=>S.beceri[k]=1000);return 'Bütün beceriler 1000';},
 can:()=>{S.can=100;S.enerji=100;S.acGun=0;return 'Can ve enerji doldu';},
 asker:()=>{askerEkle('acemi',100);return '+100 acemi asker (kapasite sınırı geçerli olabilir)';},
 mal:()=>{Object.keys(MALLAR).forEach(g=>{if(!MALLAR[g].ozel)S.stok[g]=(S.stok[g]||0)+50;});return 'Her maldan +50';},
 gun1:()=>{gunler(1);return '+1 gün';},
 gun30:()=>{gunler(30);return '+30 gün';},
 gun365:()=>{gunler(365);return '+1 yıl';},
 gun3650:()=>{gunler(3650);return '+10 yıl (inzivasız)';},
 dunya:()=>{try{window.__dn156.dunyaAy();}catch(e){}return 'Dünya motoru bir ay çalıştı';},
 banka:()=>{S.banka=S.banka||{mev:{},bank:{},top:0};S.banka.bank=S.banka.bank||{};S.banka.bank[S.sehir]={sahip:sahipOf(S.sehir),halk:Math.round(1500*CITY_EK[S.sehir].b),bas:S.gun,muhafiz:false};return S.sehir+'’da banka açıldı';},
 serm:()=>{const T=window.__tf156.TF();T.serm+=100000;T.aktif=1;return 'Tefecilik sermayesi +100.000';},
 sehirbu:()=>{sehirAl(S.sehir);return CITIES[S.sehir].ad+' senin oldu';},
 sehir5:()=>{const L=Object.keys(CITIES).filter(c=>sahipOf(c)!=='oyuncu').sort((a,b)=>Math.hypot(CITIES[a].x-CITIES[S.sehir].x,CITIES[a].y-CITIES[S.sehir].y)-Math.hypot(CITIES[b].x-CITIES[S.sehir].x,CITIES[b].y-CITIES[S.sehir].y)).slice(0,5);L.forEach(sehirAl);return 'En yakın 5 şehir senin: '+L.map(c=>CITIES[c].ad).join(', ');},
 kervan:()=>{S.itibar=Math.max(S.itibar,500);let n=0;S.kervanlar=S.kervanlar||[];for(let i=0;i<kervanMax();i++){const p=S.para;S.para=Math.max(S.para,KERVAN_BEDEL);if(kervanKur())n++;}return n+' kervan kuruldu';},
 paraE:()=>{S.para=Math.max(0,S.para-100000);return 'Akçe −100.000 (şimdi '+S.para+')';},
 paraS:()=>{S.para=340;return 'Akçe sıfırlandı (340)';},
 itibarE:()=>{S.itibar=Math.max(0,S.itibar-1000);return 'İtibar −1000 (nam '+nam()+')';},
 itibarS:()=>{S.itibar=0;return 'İtibar 0';},
 beceriS:()=>{Object.keys(S.beceri).forEach(k=>S.beceri[k]=0);return 'Beceriler 0';},
 beceriE:()=>{Object.keys(S.beceri).forEach(k=>S.beceri[k]=Math.max(0,S.beceri[k]-100));return 'Beceriler −100';},
 askerS:()=>{S.ordu={};try{orduSay();}catch(e){}return 'Ordu sıfırlandı';},
 malS:()=>{S.stok={};S.maliyet={};return 'Stok sıfırlandı';},
 kitapAl:()=>{S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];let n=0;Object.keys(KITAPLAR).forEach(k=>{if(!S.kitaplar.includes(k)&&!S.okunan.includes(k)){S.kitaplar.push(k);n++;}});return n+' kitap çantana girdi (okumadın)';},
 kitapOku:()=>{S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];let n=0;Object.keys(KITAPLAR).forEach(k=>{if(!S.okunan.includes(k)){kitapBitir(k);S.kitaplar=S.kitaplar.filter(x=>x!==k);n++;}});S.son=null;return n+' kitap okundu, beceriler arttı';},
 kitapS:()=>{S.kitaplar=[];S.okunan=[];return 'Kitaplar sıfırlandı (beceri puanları kalır)';},
 sermS:()=>{const T=window.__tf156.TF();T.serm=0;T.aktif=0;T.mek=[];return 'Tefecilik sermayesi sıfırlandı';},
 bankaS:()=>{if(S.banka){S.banka.bank={};S.banka.mev={};}return 'Banka ve mevduat sıfırlandı';},
 kervanS:()=>{S.kervanlar=[];S.def157=null;return 'Kervanlar silindi';},
 atolyeAc:()=>{const t=Object.keys(ATOLYE_TUR)[0];S.atolyeler=S.atolyeler||[];if(!S.atolyeler.some(a=>a.sehir===S.sehir)){S.atolyeler.push({tur:t,sehir:S.sehir});return 'Atölye kuruldu';}return 'Burada zaten atölye var';},
 atolyeS:()=>{S.atolyeler=[];return 'Atölyeler silindi';},
 sehirS:()=>{Object.keys(S.mulk||{}).forEach(c=>{if(S.sahip)delete S.sahip[c];});S.mulk={};try{lordUygula();}catch(e){}return 'Şehirlerin elinden alındı (eski sahiplere döndü)';},
 tf0:()=>{try{const T=window.__tf156.TF();T.kr={};T.soh=0;T.kac={};T.mek=[];}catch(e){}return 'Tefeci borçları ve şöhret sıfırlandı';},
 isim:()=>{S.olum=null;return 'Ölüm bayrağı temizlendi';},
 gec:()=>{const sel=document.getElementById&&document.getElementById('h157sec');const c=sel&&sel.value;if(c&&CITIES[c]){S.sehir=c;S.mod='sehir';S.aktif=null;S.panel=null;return 'Işınlandın: '+CITIES[c].ad;}return 'Şehir seçilmedi';}
};
function ac(){let o=document.getElementById('h157');if(o){o.remove();return;}
 o=document.createElement('div');o.id='h157';o.style.cssText='position:fixed;inset:0;z-index:9998;background:#000c;overflow:auto;padding:12px';
 const B=(k,t)=>`<button class="chip" onclick="window.__hile157.tik('${k}')" style="margin:3px">${t}</button>`;
 const Sat=(ad,a)=>`<p style="margin:10px 0 2px"><b>${ad}</b></p>${a.map(([k,t])=>B(k,t)).join('')}`;
 o.innerHTML=`<div style="max-width:420px;margin:0 auto;color:#f2e6c4"><h3>🛠 Test menüsü</h3><div id="h157m" style="min-height:22px;color:#f2c75c;font-size:13px;position:sticky;top:0;background:#000d;padding:4px 0"></div>
 ${Sat('Akçe',[['para','+100k'],['para1m','+1M'],['paraE','−100k'],['paraS','⟲ Sıfırla']])}
 ${Sat('İtibar / nam',[['itibar','+1000'],['itibarE','−1000'],['itibarS','⟲ Sıfırla']])}
 ${Sat('Beceriler',[['beceri','Hepsi 1000'],['beceriE','−100'],['beceriS','⟲ Sıfırla']])}
 ${Sat('Kitaplar',[['kitapAl','Hepsini çantaya al'],['kitapOku','Hepsini oku (beceri artar)'],['kitapS','⟲ Sıfırla']])}
 ${Sat('Mal / ordu / can',[['mal','Mallar +50'],['malS','⟲ Stok sıfırla'],['asker','+100 asker'],['askerS','⟲ Ordu sıfırla'],['can','Can/enerji full']])}
 ${Sat('Zaman',[['gun1','+1 gün'],['gun30','+30 gün'],['gun365','+1 yıl'],['gun3650','+10 yıl'],['dunya','Dünya motoru +1 ay']])}
 ${Sat('Banka / tefecilik',[['banka','Burada banka aç'],['serm','Sermaye +100k'],['sermS','⟲ Sermaye sıfırla'],['tf0','⟲ Borç ve şöhret sıfırla'],['bankaS','⟲ Banka sil']])}
 ${Sat('Ticaret',[['kervan','Kervanları kur (maks.)'],['kervanS','⟲ Kervanları sil'],['atolyeAc','Burada atölye kur'],['atolyeS','⟲ Atölyeleri sil']])}
 ${Sat('Şehirler',[['sehirbu','Bu şehri al'],['sehir5','En yakın 5 şehri al'],['sehirS','⟲ Şehirlerimi geri ver']])}
 ${Sat('Diğer',[['isim','Ölüm bayrağını temizle']])}
 <p style="margin:10px 0 2px"><b>Işınlan</b></p><select id="h157sec" style="width:70%;padding:6px">${Object.keys(CITIES).sort().map(c=>`<option value="${c}">${CITIES[c].ad}</option>`).join('')}</select> ${B('gec','Git')}
 <p style="text-align:center;margin-top:14px"><button class="chip" onclick="window.__hile157.tik('kapat')">Kapat</button></p></div>`;
 document.body.appendChild(o);}
function dugme(){try{if(!document.body||document.getElementById('h157b'))return;const b=document.createElement('button');b.id='h157b';b.textContent='🛠';b.style.cssText='position:fixed;right:6px;bottom:70px;z-index:9997;opacity:.45;font-size:18px;background:#000a;border:1px solid #c9a24a;border-radius:50%;width:36px;height:36px;color:#fff';b.onclick=()=>tik('ac');document.body.appendChild(b);}catch(e){}}
function tik(k){try{
 if(k==='ac'){ac();return;}if(k==='kapat'){const o=document.getElementById('h157');if(o)o.remove();render();return;}
 const f=E[k];if(!f)return;let m='';try{m=f();}catch(e){m='Hata: '+e.message;}
 try{kaydet();}catch(e){}const el=document.getElementById('h157m');if(el)el.textContent='✔ '+m;}catch(e){}}
const _r157=render;render=function(){const r=_r157.apply(this,arguments);try{if(S&&S.ekran==='oyun')dugme();}catch(e){}return r;};
window.__hile157={E,H,tik};
})();
