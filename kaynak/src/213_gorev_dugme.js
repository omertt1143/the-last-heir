/* ================= ADIM 213: GÖREVLER HUD'DAN ÇIKTI =================
   Üst çubuğun altındaki görev şeridi (ilk hedef, intikam, rehber…) artık görünmez; hepsi 📋 Görevler penceresinde.
   Üst çubukta 👤'nin yanına sayılı küçük bir 📋 düğmesi gelir. Yalnız acil uyarılar (kuşatılan şehir, komplo) şerit olarak kalır. */
(function(){
if(typeof document==='undefined'||!document.body||window.__gd213)return;window.__gd213=1;
const st=document.createElement('style');st.textContent=`
.hedefserit:not([style*="b3261e"]){display:none!important}
#gd213{position:relative;width:38px;height:38px;border-radius:10px;border:1px solid rgba(224,179,84,.6);background:rgba(20,13,6,.75);color:#f3e2b8;font-size:18px;display:inline-flex;align-items:center;justify-content:center;margin-right:6px;padding:0}
#gd213 i{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;border-radius:9px;background:#b3261e;color:#fff;font-style:normal;font-size:11px;font-weight:800;line-height:17px;padding:0 4px}`;document.head.appendChild(st);
function uygula(){try{if(!S||S.ekran!=='oyun')return;const tbb=document.querySelector('#topbar .tbb');if(!tbb)return;
 const n=(window.__gorev203?window.__gorev203():[]).length;let b=document.getElementById('gd213');
 if(!b){b=document.createElement('button');b.id='gd213';b.dataset.sd203='gorev';b.setAttribute('aria-label','Görevler');tbb.insertBefore(b,tbb.firstChild);}
 const h=`📋${n?`<i>${n}</i>`:''}`;if(b.innerHTML!==h)b.innerHTML=h;}catch(e){}}
const _r=render;render=function(){const x=_r.apply(this,arguments);uygula();return x;};
})();
