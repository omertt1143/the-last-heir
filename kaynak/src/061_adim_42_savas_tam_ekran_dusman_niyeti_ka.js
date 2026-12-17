/* ================= ADIM 42: SAVAŞ — tam ekran, düşman niyeti, karşı taktik, moral bozgunu, vuruş hissi ================= */
const DNIYET={hucum:{ad:'yığın hücuma kalkıyor',i:'🐗',kisa:'Yığın hücum'},ok:{ad:'okçularını mevziye sürüyor',i:'🏹',kisa:'Ok yağmuru'},kanat:{ad:'kanattan dolanmaya çalışıyor',i:'🐎',kisa:'Kanattan dolanma'},siper:{ad:'siper alıp bekliyor',i:'🪵',kisa:'Siper'}};
const EMIR2=[
 {k:'kalkan',ad:'Kalkan duvarı',i:'🛡',not:'Hücumu kırar, oklardan korur'},
 {k:'okcu',ad:'Ok yağmuru',i:'🏹',not:'Siperdekini yıpratır'},
 {k:'kanat',ad:'Süvariyle kanat',i:'🐎',not:'Okçuları ezer'},
 {k:'merkez',ad:'Merkezden hücum',i:'⚔',not:'Dolananın boşalttığı merkezi yarar'}];
const KARSI={kalkan:{hucum:[1.9,0.35],ok:[0.6,0.5],kanat:[0.7,1.35],siper:[0.35,0.3]},okcu:{hucum:[1.1,1],ok:[1,0.9],kanat:[0.7,1.25],siper:[1.75,0.6]},kanat:{hucum:[0.8,1.2],ok:[1.9,0.6],kanat:[1.1,1],siper:[1.1,0.9]},merkez:{hucum:[1,1.3],ok:[1.25,0.9],kanat:[1.8,0.7],siper:[0.65,1.4]}};
const DOGRU_KARSI={hucum:'kalkan',ok:'kanat',kanat:'merkez',siper:'okcu'};
let SAV_T=null;
function savasBaslat(d){const n=Math.round(d.sayi*Z().dusman);
 S.savas={arazi:rnd(Object.keys(ARAZI)),duzen:'serbest',yedek:false,biz:orduSay(),dusman:{ad:d.ad,sayi:n},ilk:n,tur:0,max:5,kayit:[],bitti:false,sonuc:null,dmoral:55+Math.floor(Math.random()*20),faz:'sec',niyetSay:{}};
 savasNiyet();}
function savasNiyetDogruluk(){return Math.min(0.95,0.62+S.beceri.taktik/1000*0.6+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.1:0)+(S.savas&&S.savas.ogr?1:0));}
function savasNiyet(){const sv=S.savas;const w={hucum:3,kanat:2,ok:1.6,siper:1.1};
 if(sv.dmoral<40)w.siper+=2;if(sv.son&&sv.son.n)w[sv.son.n]*=0.45;
 let t=Object.values(w).reduce((a,b)=>a+b,0)*Math.random(),n='hucum';for(const k in w){t-=w[k];if(t<=0){n=k;break;}}
 sv.niyet=n;const dg=savasNiyetDogruluk();sv.gorunen=Math.random()<dg?n:rnd(Object.keys(DNIYET).filter(x=>x!==n));sv.kesin=dg>=0.9;}
function savasEmir2(k){const sv=S.savas;if(!sv||sv.bitti)return;if(sv.faz==='sonuc')sv.faz='sec';
 if(k==='cek'){const kayip=askerKayipSv(Math.round(S.asker.sayi*0.15));S.asker.moral=clamp(S.asker.moral-8,0,100);sv.kayit.push(`Geri çekildin. ${kayip} asker kayboldu.`);sv.anim=null;return savasBitir('cekildi');}
 const erz=(erzakGun()||0)>0,o=orduOran(),A=sv.arazi,n=sv.niyet;let ozel=1,ad;
 if(k==='yedek'){if(sv.yedek)return;sv.yedek=true;ozel=1.35;S.asker.moral=clamp(S.asker.moral+10,0,100);k='merkez';ad='Yedek kuvvet';}
 if(k==='pusu'){if(A!=='orman'||sv.tur>0)return;ozel=1.6;sv.dmoral-=15;k='kanat';ad='Pusu';}
 const E=EMIR2.find(x=>x.k===k);ad=ad||E.ad;
 const [m,lm]=KARSI[k][n];
 const fit=Math.min(1.4,{kalkan:0.75+o.piyade*0.6,okcu:0.55+o.okcu*1.6,kanat:0.55+o.suvari*1.6,merkez:0.8+o.piyade*0.45}[k]);
 const ter=(k==='kanat'&&A==='ova'?1.2:1)*(k==='okcu'&&A==='tepe'?1.25:1)*(k==='kanat'&&A==='orman'?0.7:1)*(k==='kalkan'&&A==='gecit'?1.25:1)*(k==='merkez'&&A==='gecit'?1.15:1);
 const guc=orduGucHam()*(0.5+S.asker.moral/200)*(1+S.beceri.taktik/1000)*fit*ter*m*ozel*(erz?1:0.85)+S.yoldas.length*4+(sv.kendin?kisiselGuc()/15:0);
 const F=sv.f||1;/* F: büyük savaşlarda dalga başı etki (uzun savaş) */
 const dk=Math.min(sv.dusman.sayi,Math.round(guc*0.27*F));
 const dg=sv.dusman.sayi*0.7*(0.5+sv.dmoral/200);
 const bk=Math.round(dg*0.3*lm*(1-Math.min(0.6,S.beceri.taktik/1000))*(1-Math.min(0.2,zirh()/190))*(A==='gecit'?0.85:1)*F);
 const once=sv.dusman.sayi;sv.dusman.sayi=Math.max(0,sv.dusman.sayi-dk);const kb=askerKayipSv(Math.min(bk,S.asker.sayi));
 const iyi=m>=1.7,kotu=m<=0.7;
 sv.dmoral=clamp(sv.dmoral-(dk/Math.max(1,once))*90*(0.55+0.45*F)-(iyi?14:kotu?-4:3)*F,0,100);
 S.asker.moral=clamp(S.asker.moral+(iyi?8:kotu?-8:0)*F-(kb/Math.max(1,S.asker.sayi+kb))*60*(0.55+0.45*F),0,100);
 const metin=iyi?`${ad} tam yerinde! ${DNIYET[n].kisa} çöktü.`:kotu?`${ad} ters düştü: düşman ${DNIYET[n].kisa.toLowerCase()} yaptı.`:`${ad}: çetin bir çarpışma.`;
 sv.son={k,n,dk,bk:kb,iyi,kotu,metin,id:(sv.son?sv.son.id:0)+1};sv.anim=k;sv.sonNiyet=n;sv.sonKayip=kb;sv.animN=(sv.animN||0)+1;
 sv.kayit.push(`${metin} Düşman −${dk}, sen −${kb}.`);sv.tur++;kazan('taktik',iyi?3:1);
 if(sv.kendin){S.asker.moral=clamp(S.asker.moral+3,0,100);kazan('dovus',8);if(kb>dk&&zirh()<20&&!sv.yarali){sv.yarali=true;sv.kayit.push('Göğüs göğüse çarpışmada yaralandın!');}}
 sv.faz='sonuc';
 if(sv.dusman.sayi<=0)return savasBitir('zafer');
 if(sv.dmoral<=18){sv.kayit.push(`Düşmanın morali çöktü; kalan ${sv.dusman.sayi} kişi silahını atıp kaçtı!`);return savasBitir('zafer');}
 if(S.asker.sayi<=0)return savasBitir('yenilgi');
 if(S.asker.moral<=12)return savasBitir('bozgun');
 if(sv.tur>=sv.max)return savasBitir(sv.dmoral<S.asker.moral?'zafer':'cekildi');
 savasNiyet();}
function savasEmir(i){const e=EMIRLER[i];if(!e)return;return savasEmir2(e.k==='merkez'||e.k==='okcu'||e.k==='kanat'||e.k==='yedek'||e.k==='pusu'||e.k==='cek'?e.k:'merkez');}
function kazanmaOrani(sv){const erz=(erzakGun()||0)>0;const biz=orduGucHam()*(0.5+S.asker.moral/200)*(1+S.beceri.taktik/1000)*(erz?1:0.85)+S.yoldas.length*4;const onlar=sv.dusman.sayi*0.7*(0.5+(sv.dmoral==null?65:sv.dmoral)/200)*1.15;return clamp(Math.round(biz/(biz+onlar||1)*100),1,99);}
function savasTamHTML(){const sv=S.savas,A=ARAZI[sv.arazi||'ova'],kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');
 const ds=kesif||sv.ogr?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;const p=kazanmaOrani(sv);const son=sv.faz==='sonuc'?sv.son:null;
 const bar=(v,c)=>`<span class="bar"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></span>`;
 const N=DNIYET[sv.gorunen||sv.niyet];
 const ust=`<div class="svust"><div><b>🛡 Sen · ${Math.floor(S.asker.sayi)}</b>${bar(S.asker.moral,S.asker.moral<30?'var(--red)':'#5a9ad8')}<small>moral ${Math.round(S.asker.moral)}</small></div><div class="svoran"><b>%${p}</b><small>kazanma</small></div><div><b>${esc(sv.dusman.ad)} · ${ds} ⚔</b>${bar(sv.dmoral,sv.dmoral<30?'#e8c25a':'#c0502a')}<small>moral ${Math.round(sv.dmoral)} · 18'de bozulur</small></div></div>`;
 const niyet=son?`<div class="dmesaj ${son.iyi?'vur':son.kotu?'yedi':'bos'}">${esc(son.metin)}</div>`:`<div class="svniyet"><span class="svni">${N.i}</span><span>Düşman <b>${N.ad}</b>${sv.kesin?'':' <em>(keşfin kesin değil)</em>'}</span></div>`;
 const koc=sv.ogr?`<div class="kocbar">🎓 Düşmanın niyetine karşı gelen emri seç: hücuma 🛡 kalkan, oka 🐎 süvari, dolanana ⚔ merkez, siperdekine 🏹 ok. Parlayan düğme doğru karşılık.</div>`:'';
 const sahne=`<div class="svsahne ${son?'sars a-'+(son.iyi?'vur':son.kotu?'yedi':'takas'):''}" data-k="${son?son.id:''}">${savasAlaniSVG(son?sv:Object.assign({},sv,{anim:null,sonNiyet:null,sonKayip:0}),true)}${son?`<b class="dsayi vur" style="left:72%">−${son.dk}</b><b class="dsayi yedi" style="left:28%;top:40%">−${son.bk}</b>`:''}</div>`;
 const ilk=sv.tur===0?`<div class="seg svkendin"><button class="${sv.kendin?'':'on'}" data-a="kendin" data-v="0">⛺ Çadırdan yönet</button><button class="${sv.kendin?'on':''}" data-a="kendin" data-v="1">⚔ Önde savaş</button></div>`:'';
 const btn=`<div class="svbtn">${EMIR2.map(e=>`<button class="${sv.ogr&&!son&&DOGRU_KARSI[sv.niyet]===e.k?'ipucu':''}" data-a="emir2" data-k="${e.k}"><b>${e.i}</b>${e.ad}<small>${e.not}</small></button>`).join('')}</div>
 <div class="svek">${!sv.yedek?`<button class="chip" data-a="emir2" data-k="yedek">🎺 Yedeği sür<small>bir kez, +%35</small></button>`:''}${sv.arazi==='orman'&&sv.tur===0?`<button class="chip" data-a="emir2" data-k="pusu">🌲 Pusu<small>+%60</small></button>`:''}<button class="chip exit" data-a="emir2" data-k="cek">🏳 Geri çekil<small>%15 kayıp</small></button></div>`;
 return `<div class="duelfs svfs">${ust}${koc}${niyet}${sahne}<div class="svalt"><span>${A.ik} ${A.ad} · tur ${Math.min(sv.tur+1,sv.max)}/${sv.max}</span><span>${Object.keys(S.ordu).filter(t=>S.ordu[t]>0).map(t=>ASKERLER[t].ik+S.ordu[t]).join(' ')}</span></div>${ilk}${btn}</div>`;}
function savasSonTamHTML(){const sv=S.savas;const bs={zafer:'⚔ Zafer!',yenilgi:'Yenilgi',cekildi:'Geri çekildin',bozgun:'Bozgun!'}[sv.sonuc];
 return `<div class="duelfs svfs"><div class="dsonuc ${sv.sonuc==='zafer'?'z':'y'}"><h2>${bs}</h2><p class="dalt">${esc(sv.dusman.ad)}</p><div class="svsahne">${savasAlaniSVG(sv,true)}</div><div class="log">${sv.kayit.slice(-5).map(x=>`<p>${esc(x)}</p>`).join('')}</div>${sv.sonuc==='zafer'?`<p>Ganimet <b>${sv.ganimet} akçe</b> · esir <b>${sv.esir}</b> · itibar <b>+${sv.itibar}</b></p>`:''}<button class="go" data-a="savasKapat">Devam et</button></div></div>`;}

function savasHTML(){return savasTamHTML();}
function savasSonucHTML(){return savasSonTamHTML();}