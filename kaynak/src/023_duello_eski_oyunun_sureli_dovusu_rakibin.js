/* ================= DÜELLO (eski oyunun süreli dövüşü: rakibin hamlesini oku, doğru karşılığı ver) ================= */
const HAMLE=[{k:'sol',m:'soldan savuruyor',d:'sol'},{k:'sag',m:'sağdan savuruyor',d:'sag'},{k:'ust',m:'kılıcını tepeden indiriyor',d:'egil'},{k:'acik',m:'nefeslenip açık veriyor',d:'saldir'}];
const CEVAP=[['sol','⬅ Soldan geleni karşıla'],['sag','Sağdan geleni karşıla ➡'],['egil','⬇ Eğil'],['saldir','⚔ Saldır']];
let DUEL_T=null;
function vurusGerek(ek){return clamp(Math.round(10-S.beceri.dovus/150-silahQ()/25),5,10)+ek;}