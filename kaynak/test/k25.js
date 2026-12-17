const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,adim,gunIsle,mankenSVG,scene,askerEkle,orduSay}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-y]'&&d.y)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=50000;S.itibar=600;S.sehir='istanbul';S.mod='sehir';S.panel=null;G.render();
ok(app().includes('Ayasofya')&&app().includes('Çemberlitaş'),'istanbul mekânları');
click({b:'m_ibadet'});ok(app().includes('Namaza dur'),'cami ekranı');click({a:'mekanSec',k:'dua'});ok(S.son&&S.son.metin.includes('ferahladı'),'dua');
click({a:'panelKapat'});click({b:'m_hamam'});S.can=40;click({a:'mekanSec',k:'yikan'});ok(S.can===80&&S.temizGun===S.gun,'hamam');
click({a:'panelKapat'});click({b:'tuccar'});ok(app().includes('tucsek')&&app().includes('mlist'),'tüccar liste');
click({a:'dukSec',k:'k_kavuk'});ok(app().includes('Diktir ve giy'),'kıyafet detay');click({a:'kiyAl',k:'kavuk'});ok(S.donanim.kafa==='kavuk','kavuk alındı');
click({a:'tucSek',k:'kervan'});ok(app().includes('Bu şehirden kervan kur'),'kervan sekmesi');click({a:'kervanKur'});ok(S.kervanlar.length===1,'kervan kuruldu: '+S.son.metin);
click({a:'kervanMuh',id:S.kervanlar[0].id});ok(S.kervanlar[0].muh===15,'muhafız');
const p0=S.para;let seferler=0;for(let i=0;i<140;i++){G.gunIsle();}const kv=S.kervanlar[0];console.log('140 gün: kervan',kv?`${kv.sefer} sefer, kâr ${kv.top}`:'yağmalandı','para farkı',S.para-p0,(S.raporlar||[]).slice(0,3).map(r=>r.m).join(' | '));
click({a:'tucSek',k:'haber'});ok(app().includes('Selamlaş'),'haber sekmesi');
S.panel=null;S.sehir='viyana';G.render();ok(app().includes('Bira bahçesi'),'viyana eğlence');click({b:'m_eglence'});G.askerEkle('azap',20);G.orduSay();S.asker.moral=50;click({a:'mekanSec',k:'askereglence'});ok(S.asker.moral===68,'askere eğlence');
click({a:'panelKapat'});click({a:'dunyayaCik'});ok(app().includes('harAra'),'arama kutusu');S.stok.bugday=100;click({a:'gitDirek',k:'prag'});ok(S.aktif&&S.aktif.to==='prag','doğrudan yola çıkıldı');
// görseller
S.aktif=null;const cfg=[{kiyafet:'kontus',kafa:'kolpak',alt:'cuha',ayak:'sahtiyan',bas:'sisak',govde:'karacena',kol:'demirkol',bacak:'levhadiz'},{kiyafet:'samur',kafa:'kavuk',alt:'cuha',ayak:'mest',bas:null,govde:null,kol:null,bacak:null},{kiyafet:'sipahi',kafa:null,alt:'cuha',ayak:'cizme',bas:'cicak',govde:'krug',kol:'bazuband',bacak:'dizcek'},{kiyafet:'safkaba',kafa:null,alt:'salvar',ayak:'mest',bas:'kulahhud',govde:'cahar',kol:'bazuband',bacak:'safdiz'},{kiyafet:'dublet',kafa:'lsapka',alt:'pluder',ayak:'cizme',bas:null,govde:null,kol:null,bacak:null},{kiyafet:'pourpoint',kafa:null,alt:'ipekcorap',ayak:'cizme',bas:'armet',govde:'jandarm',kol:'demirkol',bacak:'levhadiz'}];
let m='';cfg.forEach((c,i)=>{Object.assign(S.donanim,c);m+=G.mankenSVG().replace('<svg ',`<svg x="${(i%3)*170}" y="${Math.floor(i/3)*260}" width="160" height="250" `).replace(/id="(m\w+)"/g,`id="$1${i}"`).replace(/url\(#(m\w+)\)/g,`url(#$1${i})`);});
fs.writeFileSync('gor/manken25.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="510" height="520">${m}</svg>`);
let sc='';['cami','kilise','hamam','eglence'].forEach((k,i)=>{sc+=G.scene(k).replace('<svg ',`<svg x="${(i%2)*330}" y="${Math.floor(i/2)*150}" width="320" height="140" `).replace(/id='(\w+)'/g,`id='$1${i}'`).replace(/url\(#(\w+)\)/g,`url(#$1${i})`);});
fs.writeFileSync('gor/sahne25.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="650" height="290">${sc}</svg>`);
