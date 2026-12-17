/* ================= ADIM 176: SAVAŞ EKRANI SADE — Bannerlord gibi: az düğme, büyük meydan, tek ekran =================
   • Kilitli emirler düğme kalabalığı yapmaz: tek satırda "taktik yükseldikçe açılır" diye yazar.
   • Niyet kutusu tek satır. Dalga ilerleyişi noktalarla.
   • Emir verince meydan büyür, iki ordu çarpışır; kayıplar ve sonuç meydanın altında kocaman yazar.
   • Ekran hiçbir telefonda kaymaz. */
(function(){
if(typeof window==='undefined'||window.__ss176||typeof savasTamHTML!=='function')return;window.__ss176=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__ssTmp=fab(f);try{(0,eval)(ad+'=window.__ssTmp');}catch(e){}}
function sadele(h){const sv=S.savas;if(!sv||sv.bitti)return h;
 /* 1) kilitli emirleri topla, düğmeleri kaldır */
 const kil=[];
 h=h.replace(/<button class="[^"]*kilitli[^"]*" data-a="emir2" data-k="([a-z]+)"[^>]*>[\s\S]*?<\/button>/g,(m,k)=>{const ad=(m.match(/<\/b>([^<]+)<small>/)||[])[1]||k;kil.push([ad.trim(),(typeof EMIR_TAKTIK!=='undefined'&&EMIR_TAKTIK[k])||0]);return '';});
 h=h.replace(/<button class="chip" data-a="emir2" data-k="(yedek|pusu)" disabled(?:="")?>([\s\S]*?)<small>🔒 taktik (\d+)<\/small><\/button>/g,(m,k,ad,t)=>{kil.push([ad.replace(/^[^\wÇĞİÖŞÜçğıöşü]+/,'').trim(),+t]);return '';});
 if(kil.length&&!sv.ogr){kil.sort((a,b)=>a[1]-b[1]);const tk=(S.beceri&&S.beceri.taktik)||0;
  const sat=`<div class="ss176k">🔒 Taktik yükseldikçe açılır: ${kil.map(([a,t])=>`${a} <b>${t}</b>`).join(' · ')} <span>(şimdi ${tk})</span></div>`;
  h=h.replace('<div class="svek">',sat+'<div class="svek">');}
 /* 2) niyet kutusu tek satır */
 h=h.replace(/<div class="svniyet kor"><span class="svni">❓<\/span><span>Düşmanın ne yapacağını kestiremiyorsun\.<em>Niyet okumak için taktik (\d+) gerek \(şimdi (\d+)\)\.[^<]*<\/em><\/span><\/div>/,(m,a,b)=>`<div class="svniyet kor ss176n"><span class="svni">❓</span><span>Düşmanın niyetini okuyamıyorsun <em>(taktik ${a} gerek)</em></span></div>`);
 /* 3) dalga noktaları */
 h=h.replace(/tur (\d+)\/(\d+)<\/span>/,(m,a,b)=>{a=+a;b=+b;let d='';for(let i=1;i<=b;i++)d+=`<i class="${i<a?'g':i===a?'s':''}"></i>`;return `dalga <span class="ss176d">${d}</span></span>`;});
 /* 4) sonuç anında kayıp özeti */
 const bek=!!(sv.rapor&&!sv.raporAcik&&sv.son);const son=sv.faz==='sonuc'||bek?sv.son:null;
 if(bek){const S2=sv.son;h=h.replace(/<div class="svniyet[^"]*">[\s\S]*?<\/div>/,`<div class="dmesaj ${S2.iyi?'vur':S2.kotu?'yedi':'bos'}">${esc(S2.metin)}</div>`);}
 if(son&&son.dk!=null){const oz=`<div class="ss176o"><span class="b">🛡 Biz <b>−${son.bk||0}</b></span><span class="d">⚔ ${esc(sv.dusman.ad)} <b>−${son.dk||0}</b></span></div>`;h=h.replace('<div class="svalt">',oz+'<div class="svalt">');}
 h=h.replace('class="duelfs svfs"',`class="duelfs svfs ss176${son?' ss176son':''}"`);
 return h;}
bagla('savasTamHTML',f=>function(){const h=f.apply(this,arguments);try{return sadele(h);}catch(e){if(window.console)console.error('ss176',e);return h;}});
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='ss176css';st.textContent=`
.ss176{overflow:hidden!important}
.ss176 .svust{margin-bottom:4px}
.ss176 .svniyet{padding:6px 10px!important;min-height:0!important;margin:4px 0!important;font-size:13.5px!important}
.ss176 .svniyet .svni{font-size:20px!important}.ss176 .svniyet em{font-size:12px}
.ss176 .svsahne{margin:4px 0!important}
.ss176 .svsahne{height:clamp(150px,25vh,200px)!important;min-height:0!important;overflow:hidden}.ss176 .svsahne svg{height:100%!important;width:100%}
.ss176.ss176son .dmesaj{font-size:16px!important;padding:8px 10px!important}
.ss176 .svkendin{margin:6px 0 4px!important}.ss176 .svkendin button{padding:6px 4px!important;min-height:0!important;font-size:14px!important}
.ss176 .svbtn{display:grid!important;grid-template-columns:1fr 1fr!important;gap:7px!important;margin-top:6px}
.ss176 .svbtn button{min-height:56px!important;padding:5px 6px!important}
.ss176 .svbtn button b{font-size:19px!important}
.ss176 .svek{display:flex!important;gap:6px;margin-top:6px}.ss176 .svek .chip{flex:1;padding:7px 6px!important;min-height:0!important}
.ss176k{font-size:12px;color:#c9b48a;margin:6px 2px 0;line-height:1.35}.ss176k b{color:#f2c75c}.ss176k span{color:#8a7a5a}
.ss176d{display:inline-flex;gap:4px;vertical-align:middle;margin-left:4px}.ss176d i{width:9px;height:9px;border-radius:50%;border:1px solid #c99a3c;display:inline-block}.ss176d i.g{background:#8a6a2a}.ss176d i.s{background:#f2c75c;box-shadow:0 0 6px #f2c75c}
.ss176 .srov{position:absolute!important;left:8px;right:8px;bottom:8px;max-height:72vh;overflow-y:auto;z-index:6;margin:0!important}
.ss176 .srov p{font-size:13.5px;margin:4px 0}
.ss176 .srdinle{display:block!important}.ss176 .srdinle .go{width:100%;margin-top:6px}
.ss176r .dsonuc>.svsahne{display:none!important}
.ss176r .dsonuc h2{margin:4px 0 2px!important}.ss176r .dalt{margin:2px 0 6px!important}
.ss176r .as9s,.ss176r .as9s svg{max-height:clamp(90px,17vh,140px)!important;height:clamp(90px,17vh,140px)!important}.ss176r .as9s svg{width:100%}
.ss176r .ganimet{margin:6px 0!important;padding:6px 8px!important}.ss176r .ganimet h4{margin:0 0 4px!important;font-size:14px}
.ss176r .srozet{margin:6px 0!important;padding:6px 8px!important}.ss176r .srozet h4{margin:0 0 4px!important;font-size:14px}
.ss176r .srtab{display:grid!important;grid-template-columns:auto auto auto auto!important;gap:2px 8px!important;font-size:12.5px}
.ss176r .sryor{font-size:13px!important;margin:4px 0 0!important}
.ss176r .log{max-height:none!important;margin:4px 0!important}.ss176r .log p{font-size:12px!important;margin:1px 0!important}.ss176r .log p:nth-child(n+3){display:none}
.ss176r .go{margin-top:6px!important}
@media (max-height:700px){.ss176 .svsahne{height:clamp(105px,17vh,125px)!important}.ss176 .svbtn{gap:5px!important}.ss176 .svbtn button{min-height:40px!important;padding:4px!important}.ss176 .svbtn button small{display:none!important}.ss176 .svbtn button b{font-size:16px!important}.ss176 .srserit,.ss176 .svniyet>span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ss176 .srserit{padding:4px 8px!important;font-size:12.5px!important}.ss176 .svniyet{padding:4px 8px!important}.ss176 .svniyet em{display:none}.ss176 .svek .chip{padding:4px!important;font-size:13px!important}.ss176 .svek .chip small{font-size:10.5px!important}.ss176 .svkendin button small{display:none}.ss176 .svust small{font-size:10.5px}
.ss176r .as9s,.ss176r .as9s svg{height:80px!important;max-height:80px!important}.ss176r .sryor{display:none}.ss176r .srozet h4{display:none}.ss176r .srslogan{font-size:13px!important}.ss176r .log p:nth-child(n+2){display:none}.ss176r .dsonuc h2{font-size:30px!important}}
.ss176o{display:flex;justify-content:space-between;gap:8px;margin:6px 0 4px;font-size:15px}
.ss176o span{flex:1;text-align:center;padding:7px 6px;border-radius:10px;background:rgba(0,0,0,.35);border:1px solid rgba(201,154,60,.4)}
.ss176o .b b{color:#e0614f}.ss176o .d b{color:#6fbf73}`;document.head.appendChild(st);}
bagla('savasSonTamHTML',f=>function(){const h=f.apply(this,arguments);try{return h.replace('class="duelfs svfs"','class="duelfs svfs ss176r"').replace(/(<div class="as9s[^"]*"[^>]*>\s*<svg)/,'$1 preserveAspectRatio="xMidYMid slice"');}catch(e){return h;}});
window.__ss176={sadele};
})();
