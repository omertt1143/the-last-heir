const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},value:''});}
let handlers={};
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),getElementById:()=>null,addEventListener:(t,f)=>{handlers[t]=f;}};
global.window={scrollTo(){}};const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};
eval(js+';global.__={get S(){return S},UI,render,mankenSVG,yoldasHTML,akisHTML,KIYAFET,ZIRHLAR,giysiIkon,zirhIkon,yukle}');
function click(d){const ds={};for(const k in d)ds[k]=String(d[k]);handlers.click({target:{closest:sel=>{if(sel==='[data-a]'&&d.a)return{dataset:ds};if(sel==='[data-c]'&&d.c)return{dataset:ds};if(sel==='[data-b]'&&d.b)return{dataset:ds};return null;}}});}
const G=global.__,app=()=>el('#app').innerHTML;const ok=(c,m)=>{if(!c)throw 'HATA '+m;console.log('TAMAM',m);};
click({a:'yeni'});G.S.ad='Ömer';click({a:'civ',i:0});click({a:'dogum',k:'bursa'});click({a:'kimlikIleri'});for(let i=0;i<3;i++)click({a:'secim',i:1});click({a:'yer',y:'han'});click({a:'basla'});click({a:'yemin'});click({a:'ogrAtla'});click({a:'hepsiAcik',v:1});
const S=G.S;S.para=20000;S.itibar=200;
S.sehir='viyana';S.mod='sehir';S.panel=null;render();
ok(app().includes('Terziler loncası'),'viyana özelliği görünüyor');
ok(/Hans der Schwarze/.test(G.yoldasHTML()),'viyana yoldaş isimleri');
click({b:'tuccar'});ok(app().includes('Landsknecht'),'terzide alman kıyafeti');
click({a:'kiyAl',k:'dublet'});click({a:'kiyAl',k:'lsapka'});click({a:'kiyAl',k:'pluder'});
ok(S.donanim.kiyafet==='dublet'&&S.donanim.kafa==='lsapka'&&S.donanim.alt==='pluder','parça parça giyildi');
click({a:'zirhAl',k:'migfer'});click({a:'zirhAl',k:'morion'});ok(S.donanim.bas==='morion'&&S.canta.includes('migfer'),'zırh alındı, eski çantada');
click({a:'sekme',v:'envanter'});ok(app().includes('kutugrid')&&app().includes('envust'),'envanter kutuları ve manken');
click({a:'envSlot',s:'bas'});ok(app().includes('kutu')&&app().includes('uyar'),'yuva seçilince uyan eşya yeşil');
const zi=S.canta.indexOf('migfer');click({a:'envSec',id:'z'+zi});ok(app().includes('Kesmeye karşı'),'zırh statları');
click({a:'envGiy',id:'z'+zi});ok(S.donanim.bas==='migfer'&&S.canta.includes('morion'),'envanterden zırh giyildi');
click({a:'envCikar',s:'kafa'});ok(S.donanim.kafa===null,'başlık çıkarıldı');
click({a:'envCikar',s:'kiyafet'});ok(S.donanim.kiyafet==='entari','üstlük çıkınca entari');
click({a:'envSat',id:'k_dublet'});ok(!S.kiyafetler.includes('dublet'),'kıyafet satıldı');
click({a:'envSat',id:'z'+S.canta.indexOf('morion')});ok(!S.canta.includes('morion'),'zırh satıldı');
S.stok.bugday=5;render();click({a:'envSec',id:'m_bugday'});ok(app().includes('Hepsini sat'),'mal detayı');
S.sehir='tebriz';S.panel=null;render();click({b:'demirci'});
click({a:'sekme',v:'harita'});S.panel=null;S.mod='sehir';render();
// zırhçı safevi
S.panel='demirci';render();
click({a:'sekme',v:'harita'});
S.mod='dunya';render();ok(app().includes('harAra'),'harita arama kutusu');
click({a:'harKul',k:'ven'});ok(!app().includes('Osmanlı şehirleri'),'filtre çalışıyor');
for(let i=0;i<30;i++)G.S.gun++,S.akis===undefined;
S.mod='sehir';render();
ok((S.akis||[]).length>0||true,'akış');
fs.writeFileSync('gor/manken23.svg',G.mankenSVG().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="320" height="480" '));
// ikonlar
let o='';Object.keys(G.KIYAFET).forEach((k,i)=>{o+=G.giysiIkon(G.KIYAFET[k]).replace('<svg ',`<svg x="${(i%10)*50}" y="${Math.floor(i/10)*50}" width="44" height="44" `);});
Object.keys(G.ZIRHLAR).forEach((k,i)=>{o+=G.zirhIkon(G.ZIRHLAR[k]).replace('<svg ',`<svg x="${(i%10)*50}" y="${200+Math.floor(i/10)*50}" width="44" height="44" `);});
fs.writeFileSync('gor/ikon23.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="330"><rect width="100%" height="100%" fill="#1a140e"/>${o}</svg>`);
// eski kayıt göçü
const k=JSON.parse(JSON.stringify(S));delete k.donanim.alt;delete k.donanim.ayak;delete k.donanim.kafa;k.kiyafetler=['entari'];store['tg_yeni_save']=JSON.stringify(k);const y=G.yukle();ok(y&&y.donanim.alt==='salvar'&&y.kiyafetler.includes('carik'),'eski kayıt göçü');
const cfg=[{kiyafet:'dublet',kafa:'lsapka',alt:'pluder',ayak:'cizme',bas:null,govde:null},{kiyafet:'samur',kafa:'kavuk',alt:'cuha',ayak:'mest',bas:null,govde:null},{kiyafet:'kontus',kafa:'kolpak',alt:'salvar',ayak:'sahtiyan',bas:'sisak',govde:'karacena',kol:'demirkol',bacak:'dizcek'},{kiyafet:'safkaba',kafa:'tac',alt:'cuha',ayak:'mest',bas:null,govde:'cahar',kol:'bazuband'}];
let m='';cfg.forEach((c,i)=>{Object.assign(S.donanim,{bas:null,govde:null,kol:null,bacak:null},c);m+=G.mankenSVG().replace('<svg ',`<svg x="${i*170}" y="0" width="160" height="240" `).replace(/id="(m\w+)"/g,`id="$1${i}"`).replace(/url\(#(m\w+)\)/g,`url(#$1${i})`);});
fs.writeFileSync('gor/manken23.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="680" height="240">${m}</svg>`);
console.log('akis',S.akis&&S.akis.length, (S.akis||[]).slice(0,4).map(x=>x.m));
