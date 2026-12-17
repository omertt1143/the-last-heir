const fs=require('fs');const html=fs.readFileSync('tg.html','utf8');const js=html.split('<script>')[1].split('</script>')[0];
const el={innerHTML:'',style:{setProperty(){}},setAttribute(){}};
const f=new Function('document','window','localStorage','setInterval','clearInterval','setTimeout','clearTimeout',js+';return {get S(){return S},set S(v){S=v},fresh,pazarKur,dunyaHTML,UI,lordUygula};');
const G=f({documentElement:{style:{setProperty(){}},dataset:{}},querySelector:()=>el,getElementById:()=>null,addEventListener(){}},{scrollTo(){}},{getItem:()=>null,setItem(){},removeItem(){}},()=>0,()=>{},()=>0,()=>{});
G.S=G.fresh();G.S.ekran='oyun';G.S.civ={k:'osm',ad:'Osmanlı'};G.S.sehir='izmir';G.pazarKur();G.S.mod='dunya';
G.S.sahip={konya:'oyuncu',ankara:'oyuncu',halep:'oyuncu',tebriz:'osm'};G.S.mulk={konya:{garnizon:100,vergi:'orta',huzur:60,eski:'osm'},ankara:{garnizon:100,vergi:'orta',huzur:60,eski:'osm'},halep:{garnizon:100,vergi:'orta',huzur:60,eski:'osm'}};
G.S.aktif={tur:'yol',from:'izmir',to:'kandiye',gun:4,p:0.5,gecen:2,durdu:true,deniz:true,sure:5};G.UI.harZoom=2;
const css=`<style>.lbl{fill:#f6ecd0;font-family:Georgia,serif;paint-order:stroke;stroke:#2a1d0e;stroke-width:1.2px}.road{stroke:#e8d49a;stroke-width:.8;stroke-dasharray:3 3;opacity:.8;fill:none}.road.deniz{stroke:#bfe0f0}.here,.dest{fill:none;stroke:#f2c75c;stroke-width:1.2}.klbl{font-size:1.8px;font-family:Georgia,serif;fill:#2a1d0e;text-anchor:middle}.gemide .byon{display:none}.karada .gemi{display:none}</style>`;
const h=G.dunyaHTML();const svg=h.match(/<svg viewBox="0 0 320 190"[^>]*>[\s\S]*?<\/svg><\/div>/)[0].replace('</div>','').replace(/<svg [^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="110 110 130 78" width="1100" height="660">`+css);fs.writeFileSync('gor/z27.svg',svg);
