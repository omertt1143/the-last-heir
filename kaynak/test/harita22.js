const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {portre,dunyaHTML,SAHISLAR,get S(){return S},set S(v){S=v},fresh,pazarKur,UI,sahislarAnsikHTML,tanisHTML,diyalogHTML};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
G.S=G.fresh();G.S.sehir='istanbul';G.S.ekran='oyun';G.S.mod='dunya';G.S.ad='Ömer';G.S.cins='erkek';G.pazarKur();
const css=`<style>.lbl{fill:#f6ecd0;font-size:5.6px;font-family:Georgia,serif;paint-order:stroke;stroke:#2a1d0e;stroke-width:2px}.road{stroke:#e8d49a;stroke-width:1.1;stroke-dasharray:3 3;opacity:.8;fill:none}.here{fill:none;stroke:#f2c75c;stroke-width:2}</style>`;
const h=G.dunyaHTML();const svg=h.match(/<svg viewBox="0 0 320 190"[^>]*>[\s\S]*?<\/svg>/)[0].replace(/<svg [^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="1600" height="950">'+css);
fs.writeFileSync('gor/dunya22.svg',svg);
// portreler
const ns=(s,w,h)=>s.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);
let x=0,row='';const P=G.SAHISLAR;P.forEach((p,i)=>{const s=G.portre(Object.assign({uid:'t'+i},p.p)).replace('<svg ',`<svg x="${(i%8)*124}" y="${Math.floor(i/8)*170}" width="120" height="140" `);row+=s+`<text x="${(i%8)*124+60}" y="${Math.floor(i/8)*170+155}" font-size="11" text-anchor="middle" fill="#eee" font-family="Georgia">${p.ad.slice(0,20)}</text>`;});
fs.writeFileSync('gor/sahislar.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="992" height="${Math.ceil(P.length/8)*170}"><rect width="100%" height="100%" fill="#1a140e"/>${row}</svg>`);
// çeşitlilik
let r2='';const kul=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];let k=0;kul.forEach((c,j)=>{['kiz','lord','tuccar','delikanli'].forEach((t,i)=>{for(let s=0;s<2;s++){const sv=G.portre({tip:t,kul:c,seed:c+t+s+'q',uid:'v'+k}).replace('<svg ',`<svg x="${(i*2+s)*84}" y="${j*100}" width="80" height="94" `);r2+=sv;k++;}});});
fs.writeFileSync('gor/cesit.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="672" height="900"><rect width="100%" height="100%" fill="#1a140e"/>${r2}</svg>`);
console.log('ok',P.length);
