/* ===== 166: AĞIZ ve ÜSLUP · her uygarlığın kendi kelimeleri, her kişinin kendi söz alışkanlığı (bütün konuşma balonlarına uygulanır) ===== */
(function(){
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const HARF='A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîûœæ';
const BUY=s=>s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s;
const ARAP=['halep','kahire','sam','kudus','bagdat'];
/* uygarlık ağızları: ünlem, hitap, sevgi sözü, yemin, veda, içki, mekân ve din kelimeleri */
const AG={
 osm:{ex:['Vallahi','Maşallah','Aman','Hay Allah','Eyvallah','Bre'],hE:null,hK:null},
 arap:{ex:['Vallahi','Yâ Rabbi','Yallah','Maşallah','Yâ Allah'],hE:'yâ sîdî',hK:'yâ sittî',can:'habibi',icki:{kahve:'Yemen kahvesi'},yer:{}},
 ven:{xn:1,ex:['Per Bacco','Santa Madonna','Corpo di Bacco','Ostrega'],hE:'messer',hK:'madonna',can:'cara mia',oath:'Per Dio',veda:'Addio',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'taverna',handa:'tavernada',hana:'tavernaya',handan:'tavernadan',hancı:'tavernacı',çarşı:'piazza',çarşıda:'piazzada',çarşıya:'piazzaya',çarşıdan:'piazzadan'}},
 ita:{xn:1,ex:['Madonna mia','Per Dio','Santo cielo','Diamine'],hE:'signore',hK:'signora',can:'cara mia',oath:'Per Dio',veda:'Addio',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'osteria',handa:'osteriada',hana:'osteriaya',handan:'osteriadan',hancı:'osteriacı',çarşı:'piazza',çarşıda:'piazzada',çarşıya:'piazzaya',çarşıdan:'piazzadan'}},
 alm:{xn:1,ex:['Ach','Mein Gott','Donnerwetter','Herrgott'],hE:'mein Herr',hK:'gnädige Frau',can:'Liebling',oath:'Bei Gott',veda:'Gott befohlen',icki:{şerbet:'bira',kahve:'bira'},yer:{han:'Gasthaus',handa:'Gasthaus’ta',hana:'Gasthaus’a',handan:'Gasthaus’tan',hancı:'Wirt'}},
 mos:{xn:1,ex:['Gospodi','Bojemoy','Ah, batyuşka','Nu'],hE:'batyuşka',hK:'matuşka',can:'golubuşka',oath:'Bogom klyanus',veda:'S Bogom',icki:{şerbet:'kvas',kahve:'sbiten'},yer:{han:'korçma',handa:'korçmada',hana:'korçmaya',handan:'korçmadan',hancı:'korçmacı',çarşı:'torg',çarşıda:'torgda',çarşıya:'torga',çarşıdan:'torgdan',hamam:'banya',hamamda:'banyada',hamama:'banyaya'}},
 kir:{ex:['Ay, Tengrim','Vallahi','Ay, yarabbim','Hay, kardaşım'],hE:'mırza',hK:'biyim',veda:'Sav bol',icki:{şerbet:'kımız',kahve:'kımız'},yer:{}},
 saf:{ex:['Ey vâh','Be-Hodâ','Yâ Ali','Âferin'],hE:'âğâ',hK:'hânım',can:'cânım',oath:'Be-Hodâ',veda:'Hodâ hâfız',icki:{kahve:'şerbet'},yer:{han:'kârvansaray',handa:'kârvansarayda',hana:'kârvansaraya',handan:'kârvansaraydan',çarşı:'bâzâr',çarşıda:'bâzârda',çarşıya:'bâzâra',çarşıdan:'bâzârdan'}},
 fra:{xn:1,ex:['Mon Dieu','Parbleu','Ma foi','Sacrebleu'],hE:'monsieur',hK:'madame',can:'mon cœur',oath:'Ma foi',veda:'Adieu',icki:{şerbet:'şarap',kahve:'şarap'},yer:{han:'auberge',handa:'auberge’de',hana:'auberge’e',handan:'auberge’den',hancı:'aubergeci'}},
 leh:{xn:1,ex:['Jezus Maria','O Boże','Psiakrew','Ej, panie'],hE:'panie',hK:'pani',can:'kochanie',oath:'Na Boga',veda:'Z Bogiem',icki:{şerbet:'bal şarabı',kahve:'bal şarabı'},yer:{han:'karçma',handa:'karçmada',hana:'karçmaya',handan:'karçmadan',hancı:'karçmacı'}}
};
/* Hristiyan ağızlarda din kelimeleri */
const XN=[['Allah’a emanet ol','{veda}'],['Allah’a emanet','{veda}'],['Elhamdülillah','Tanrı’ya şükür'],['Bismillah','Tanrı’nın adıyla'],['İnşallah','Tanrı izin verirse'],['inşallah','Tanrı izin verirse'],['Maşallah','Tanrı korusun'],['maşallah','Tanrı korusun'],['Vallahi','{oath}'],['vallahi','{oath}'],['Allah’ın','Tanrı’nın'],['Allah’a','Tanrı’ya'],['Allah’tan','Tanrı’dan'],['Allah’ım','Tanrım'],['Allahım','Tanrım'],['Allah','Tanrı'],['camiye','kiliseye'],['camide','kilisede'],['camiden','kiliseden'],['camii','kilisesi'],['cami','kilise'],['imam','papaz'],['Hicaz’a gitmek','Kudüs’ü görmek']];
/* her kişinin kendi söz alışkanlığı */
const TIC=[{pre:'Bak! '},{suf:', değil mi?',nokta:1},{pre:'Hani derler ya… '},{suf:' Ne diyeyim…'},{pre:'Doğrusu şu: '},{suf:' Hah!'},{pre:'Şimdi şöyle: '},{suf:', derim ben.',nokta:1},{pre:'Hımm… '},{suf:' Ne dersin?'},{pre:'Dinle beni: '},{suf:' İşte öyle.'},{pre:'Ee… '},{suf:' Anladın sen onu.'},null,null];

function agizKod(kul){let k=kul||'osm';try{if(k==='osm'&&ARAP.includes(S.sehir))k='arap';}catch(e){}return AG[k]?k:'osm';}
function kelime(txt,from,to){if(!to)return txt;const re=new RegExp(`(^|[^${HARF}])(${from.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})(?=$|[^${HARF}’'])`,'g');return txt.replace(re,(m,a)=>a+to);}
/* bir isim unvanı mı (Ebussuud Efendi, Hürrem Hanım)? önceki kelime büyük harfle başlıyorsa dokunma */
function hitapDegis(txt,from,to){if(!to)return txt;const re=new RegExp(`(^|[^${HARF}])(${from})(?=$|[^${HARF}])`,'g');
 return txt.replace(re,(m,a,w,off,all)=>{const once=all.slice(Math.max(0,off-25),off+a.length).trim();const son=once.split(/\s+/).pop()||'';if(/^[A-ZÇĞİÖŞÜ][a-zçğıöşüâîû]+$/.test(son)&&!/[.!?…,:;“"]$/.test(son))return m;const t=/^[A-ZÇĞİÖŞÜ]/.test(w)?BUY(to):to;return a+t;});}
function kulturle(t,kod){const A=AG[kod];if(kod==='osm')return t;
 if(A.xn)XN.forEach(([f,r])=>{t=kelime(t,f,r.replace('{veda}',A.veda||'Tanrı seninle olsun').replace('{oath}',A.oath||'Tanrı şahidim'));});
 t=hitapDegis(t,'[Ee]fendim',A.hE);t=hitapDegis(t,'[Ee]fendi',A.hE);t=hitapDegis(t,'[Hh]anımefendi(?=[,!?.…]|$)',A.hK);t=hitapDegis(t,'[Hh]anım(?=[,!?.…]|$)',A.hK);
 if(A.can){t=kelime(t,'canım',A.can);t=kelime(t,'Canım',BUY(A.can));}
 if(A.veda){t=kelime(t,'Hoşça kal',A.veda);t=kelime(t,'Güle güle',A.veda);t=kelime(t,'Selametle',A.veda);}
 const M=Object.assign({},A.icki||{},A.yer||{});Object.keys(M).forEach(f=>{t=kelime(t,f,M[f]);t=kelime(t,BUY(f),BUY(M[f]));});
 return t;}
/* ana dönüştürücü: t düz metin (HTML kaçışlı olabilir), sp={kul,seed} */
function agiz(t,sp,o){if(!t||typeof t!=='string')return t;o=o||{};sp=sp||{};const kod=agizKod(sp.kul);const A=AG[kod];
 if(/^\s*\(/.test(t)&&/\)\s*$/.test(t))return t; /* yalnız hareket */
 const mektup=/—\s*[^—]{1,30}$/.test(t)&&t.length>30;
 if(!o.uslup){if(window.__uy167)t=window.__uy167.yerel(t,kod);
 t=kulturle(t,kod);}
 if(mektup||o.duz)return t;
 const seed=String(sp.seed||sp.ad||'x');const h=hs(seed+'|'+t.slice(0,60));
 if(t.length<14)return t;
 const tic=TIC[hs(seed)%TIC.length];const tic2=TIC[hs(seed+'2')%TIC.length];
 const r=h%100;
 let ek=false;
 /* ünlem: ağza göre */
 if(r<22&&t.length>24&&!/^\(/.test(t)&&!/^.{0,22}!/.test(t)&&!/^(Addio|Gott|S Bogom|Z Bogiem|Adieu|Sav bol|Hodâ|Allah’a emanet)/.test(t)&&!/^[“"]?(Ah|Aman|Vallahi|Maşallah|Bre|Ach|Mon|Gospodi|Per|Santa|Ey|Yâ|Madonna|Jezus|O Boże|Ay,|Nu)/.test(t)){const ex=A.ex[(h>>>8)%A.ex.length];t=`${ex}! ${t}`;ek=true;}
 /* kişisel söz alışkanlığı */
 const T=(r>=22&&r<52)?tic:(r>=52&&r<62)?tic2:null;
 const unlemBas=/^.{0,22}!/.test(t);
 if(T&&!ek){if(T.pre&&!/^[(“]/.test(t)&&!unlemBas)t=T.pre+t;else if(T.suf){if(T.nokta){if(/\.$/.test(t))t=t.replace(/\.$/,T.suf);}else if(/[^.]\.$/.test(t))t=t+T.suf;}}
 return t;}
/* “…” içi, “Sen: … — onun sözü” ve anlatım ayırımı */
function balon(metin,sp){if(!metin||typeof metin!=='string')return metin;
 if(/^“\([^“”()]*\)”$/.test(metin))return metin.slice(1,-1);
 {const mm=metin.match(/^“(\([^()“”]*\))\s*([^()“”][\s\S]*)”$/);if(mm)metin=mm[1]+' “'+mm[2]+'”';}
 try{const kod=agizKod(sp&&sp.kul);if(window.__uy167){const y=window.__uy167.tam(metin,kod);if(y)return kulturle(y,kod);}}catch(e){}
 const m=metin.match(/^Sen: “([\s\S]*?)” — ([\s\S]*)$/);if(m)return `Sen: “${m[1]}” — ${agiz(m[2],sp)}`;
 if(/^“[\s\S]*”$/.test(metin))return '“'+agiz(metin.slice(1,-1),sp)+'”';
 if(sp&&sp.ad&&metin.indexOf(sp.ad+' ')===0)return metin.replace(/“([^”]+)”/g,(x,i)=>'“'+agiz(i,sp)+'”');
 if(/“[^”]+”/.test(metin)&&!/^“/.test(metin))return metin.replace(/“([^”]+)”/g,(x,i)=>'“'+agiz(i,sp)+'”');
 if(/^"[^"]*"$/.test(metin))return '"'+agiz(metin.slice(1,-1),sp)+'"';
 if(/"[^"]+"/.test(metin))return metin.replace(/"([^"]+)"/g,(x,i)=>'"'+agiz(i,sp,{duz:/[.!?…]$/.test(i)?0:1})+'"');
 return agiz(metin,sp);}

/* konuşanın kimliği: portre çağrısından yakala (diyalogHTML(portre(...),...) sırasıyla çağrılır) */
let SON=null;
const _p=portre;portre=function(o){try{SON=o?{kul:o.kul,seed:o.seed,tip:o.tip}:null;}catch(e){}return _p.apply(this,arguments);};
const _d=diyalogHTML;diyalogHTML=function(p,ad,unvan,metin,kim){try{if(typeof metin==='string'&&/^“\([^“”]*\)”$/.test(metin))metin=metin.slice(1,-1);if(typeof metin==='string'){const mm=metin.match(/^“(\([^()“”]*\))\s*([^()“”][\s\S]*)”$/);if(mm)metin=mm[1]+' “'+mm[2]+'”';}if(kim!=='sen'&&typeof metin==='string'){const sp=Object.assign({},SON||{},{ad});if(!sp.kul)sp.kul=SEHIR_KULTUR(S.sehir);if(!sp.seed)sp.seed=ad;metin=balon(metin,sp);}}catch(e){if(window.console)console.error('ag166',e);}SON=null;return _d.call(this,p,ad,unvan,metin,kim);};
/* ikna tarzı ekranlardaki karşı taraf balonları */
function ikbalon(h,sp){try{const kod=agizKod(sp&&sp.kul);h=h.replace(/(<div class="ikbalon sen">)([\s\S]*?)(<\/div>)/g,(m,a,i,b)=>a+kulturle(i,kod)+b);return h.replace(/(<div class="ikbalon o[^"]*">)([\s\S]*?)(<\/div>)/g,(m,a,i,b)=>a+balon(i,sp)+b);}catch(e){return h;}}
const kisi=id=>(S.kisiler||[]).find(x=>x.id===id);
const _sH=sohbetHTML;sohbetHTML=function(){let h=_sH.apply(this,arguments);try{const sh=S.sohbet;const k=sh&&kisi(sh.id);if(!k)return h;const kod=agizKod(k.kul||SEHIR_KULTUR(k.sehir));h=h.replace(/(<div class="iknason[^"]*">[\s\S]*?<h2>[\s\S]*?<\/h2><p>)([^<]*)(<\/p>)/,(m,x,i,y)=>x+balon(i,{kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ad:k.ad})+y);h=h.replace(/(<div class="balon bl2"><p>)([^<]*)(<\/p>)/,(m,a,i,b)=>a+kulturle(i,kod)+b);return ikbalon(h,{kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ad:k.ad});}catch(e){return h;}};
if(typeof tanisHTML==='function'){const _t=tanisHTML;tanisHTML=function(){const h=_t.apply(this,arguments);try{const T=S.tanis;if(!T)return h;return ikbalon(h,{kul:SEHIR_KULTUR(S.sehir),seed:'sah'+T.id});}catch(e){return h;}};}
if(typeof hanciKonusHTML==='function'){const _hk=hanciKonusHTML;hanciKonusHTML=function(){const h=_hk.apply(this,arguments);try{const H=S.hanciKonus;if(!H)return h;return ikbalon(h,{kul:SEHIR_KULTUR(H.c||S.sehir),seed:(H.c||S.sehir)+'hanci'});}catch(e){return h;}};}

if(typeof iknaHTML==='function'){const _ik=iknaHTML;iknaHTML=function(){const h=_ik.apply(this,arguments);try{const c=(S.aktif&&(S.aktif.to||S.aktif.from))||S.sehir;return ikbalon(h,{kul:SEHIR_KULTUR(c),seed:'ikna'+((S.ikna&&S.ikna.ad)||'')});}catch(e){return h;}};}
window.__ag166={AG,agiz,balon,kulturle,agizKod,TIC};
})();
