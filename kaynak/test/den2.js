const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,gunIsle,CITIES,BINALAR,dunyaHTML,ekranOyun,atolyeTahmin,ATOLYE_TUR,CETE,TARIH,yilNow,kaydet}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=5000;S.itibar=2000;
const bozuk=new Set();const tara=(etiket)=>{const h=app();const m=h.match(/.{0,40}(undefined|NaN|\[object Object\]|null akçe).{0,30}/g);if(m)m.forEach(x=>bozuk.add(etiket+': '+x.replace(/<[^>]+>/g,'')));};
for(const c in G.CITIES){S.sehir=c;S.mod='sehir';S.panel=null;G.render();tara(c+' şehir');
 for(const b of G.BINALAR){if(b.k==='kapi')continue;click({b:b.k});tara(c+' '+b.k);if(b.k==='tuccar'){for(const t of ['kervan','haber']){click({a:'tucSek',k:t});tara(c+' tuccar-'+t);}click({a:'tucSek',k:'terzi'});}if(b.k==='han'){for(const k of ['haber','lord','dedikodu','intikam','is']){click({a:'hanci'});if(S.hanciKonus)click({a:'hanciKonu',k});tara(c+' hanci '+k);click({a:'hanciKapat'});}}click({a:'panelKapat'});}
 for(const m of ['m_ibadet','m_hamam','m_eglence','m_zurhane','m_kimiz']){click({b:m});if(S.panel===m)tara(c+' '+m);click({a:'panelKapat'});}}
for(const s of ['karakter','envanter','ordu','defter','ansik']){click({a:'sekme',v:s});tara('sekme '+s);}
click({a:'sekme',v:'harita'});
console.log('Bozuk metin:',bozuk.size);[...bozuk].slice(0,25).forEach(x=>console.log('  ',x));
// boyutlar
S.mod='dunya';for(const z of [1,2,3.4,6]){G.UI.harZoom=z;const t0=Date.now();const h=G.dunyaHTML();console.log('harita z',z,'HTML',Math.round(h.length/1024),'KB',Date.now()-t0,'ms');}
G.kaydet();console.log('kayıt boyutu',Math.round((store['tg_yeni_save']||'').length/1024),'KB');
// uzun oyun
console.log("ÖNCE",S.para);let hataS=0;const t0=Date.now();let pp=S.para;for(let i=0;i<9000;i++){try{G.gunIsle();if(i<8)console.log("FARK",S.gun,S.para-pp,S.asker.sayi,S.ordu,S.gunluk[0]);pp=S.para;}catch(e){hataS++;if(hataS<3)console.log('gunIsle hata',e.message);}}
console.log('9000 gün sonra yıl',G.yilNow().toFixed(1),'hata',hataS,'süre',Date.now()-t0,'ms; akış',S.akis.length,'para',S.para,'kayıt',Math.round(JSON.stringify(S).length/1024),'KB','kişiler',S.kisiler.length);
console.log('DURUM',JSON.stringify({h:S.hizmet,k:(S.kervanlar||[]).length,a:S.atolyeler.length,m:Object.keys(S.mulk||{}),y:S.yoldas.length,r:S.raporlar.slice(0,3)}));console.log('son tarih olayı',G.TARIH.reduce((a,t)=>Math.max(a,t.y),0));
