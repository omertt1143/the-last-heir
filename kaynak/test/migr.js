const fs=require('fs');
function boot(file,store){const html=fs.readFileSync(file,'utf8');const js=html.split('<script>')[1].split('</script>')[0];
 const els={};const el=id=>els[id]||(els[id]={innerHTML:'',textContent:'',hidden:false,style:{setProperty(){}},setAttribute(){}});let h={};
 const ctx={document:{documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>h[t]=f},window:{scrollTo(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval:()=>0,clearInterval(){},setTimeout:()=>0,clearTimeout(){},console};
 const f=new Function(...Object.keys(ctx),js+';return {get S(){return S},adim};');const G=f(...Object.values(ctx));
 const click=d=>{const ds={};for(const k in d)ds[k]=String(d[k]);h.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});};
 return {G,click,app:()=>el('#app').innerHTML};}
for(const old of ['tg_v8.html','tg_v9.html','tg_v10.html']){
 const store={};let A=boot(old,store);A.click({a:'yeni'});A.G.S.ad='X';A.click({a:'civ',i:0});A.click({a:'kimlikIleri'});for(let i=0;i<3;i++)A.click({a:'secim',i:0});A.click({a:'yer',y:'han'});A.click({a:'basla'});A.G.S.kiliclar.push(old==='tg_v8.html'?40:{t:'kilic',q:40});A.click({b:'pazar'});
 let B=boot('tg.html',store);B.click({a:'devam'});B.click({a:'yemin'});B.click({a:'ogrAtla'});
 try{B.click({b:'pazar'});const a=B.app();console.log(old,'pazar uzunluk',a.length,a.includes('class="mal')?'mal var':'MAL YOK');B.click({a:'malSec',g:'bugday'});console.log(' detay',B.app().includes('detay'));}catch(e){console.log(old,'HATA',e.message,e.stack.split('\n')[1]);}
}
// yeni oyun
const store={};let A=boot('tg.html',store);A.click({a:'yeni'});A.G.S.ad='X';A.click({a:'civ',i:0});A.click({a:'kimlikIleri'});for(let i=0;i<3;i++)A.click({a:'secim',i:0});A.click({a:'yer',y:'han'});A.click({a:'basla'});A.click({a:'yemin'});A.click({a:'ogrAtla'});A.click({b:'pazar'});const a=A.app();console.log('yeni pazar',a.length,(a.match(/class="mal /g)||[]).length,'satır');
console.log(a.slice(a.indexOf('mlist')-200,a.indexOf('mlist')+600));
console.log('PANEL', A.G.S.panel, A.G.S.mod, !!A.G.S.aktif, a.slice(0,400));
for(const b of ['han','lord','tuccar','pazar','demirci','atolye','kapi']){A.click({a:'panelKapat'});A.click({b});const t=A.app();const i=t.indexOf('</svg>',t.indexOf('loc'));console.log(b,t.length-i>500?'içerik var':'BOŞ',t.length-i);}
const p0=A.G.S.para;A.click({a:'testPara'});console.log('test para',p0,'->',A.G.S.para);
// hizmet testi
{const S=A.G.S;S.sehir='istanbul';S.mod='sehir';S.aktif=null;S.panel=null;S.para=1000;A.click({a:'panelKapat'});A.click({b:'lord'});
 A.click({a:'bahsis'});console.log('bahşiş:',S.son.metin,A.app().includes('data-a="bahsis"')?'HÂLÂ KAPALI':'kapı açık');
 A.click({a:'hizmet',k:'parali'});console.log('paralı (nam0):',S.hizmet);S.itibar=20;A.click({a:'hizmet',k:'parali'});console.log(S.son.metin);
 const p=S.para;S.ordu={azap:10,okcu:0};delete S.ordu.okcu;S.asker.sayi=10;S.stok.bugday=100;for(let i=0;i<20;i++)A.G.gunIsle?0:0;
 S.itibar=35;S.lordIliski.istanbul=35;A.click({a:'hizmet',k:'timar'});console.log(S.son.metin,'cap',A.app().match(/🛡 \d+\/(\d+)/)[1]);
 S.itibar=50;S.lordIliski.istanbul=65;A.click({a:'hizmet',k:'zeamet'});console.log(S.son.metin);
 A.click({a:'sekme',v:'karakter'});A.click({a:'sekme',v:'ansik'});A.click({a:'sekme',v:'harita'});A.click({a:'hizmetBirak'});console.log(S.son.metin,S.hizmet,S.lordIliski.istanbul);}
