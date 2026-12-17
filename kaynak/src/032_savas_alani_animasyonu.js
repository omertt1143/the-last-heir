/* ================= SAVAŞ ALANI ANİMASYONU ================= */
function askerFig(x,y,renk,sinif,cls,st){const s=sinif==='suvari',biz=renk==='#2a4a8a',f=n=>(+n).toFixed(2);const ky=karisR(renk,'#000',.45),ac=karisR(renk,'#fff',.25);
 const bas=biz?`<ellipse cx="${f(x)}" cy="${f(y-(s?6.4:5.4))}" rx="1.5" ry="1" fill="#f2ece0"/>`:`<path d="M${f(x-1.4)} ${f(y-(s?5.6:4.6))} Q${f(x)} ${f(y-(s?7.6:6.6))} ${f(x+1.4)} ${f(y-(s?5.6:4.6))}Z" fill="#4a4a52"/>`;
 let at='';if(s)at=`<path d="M${f(x-3.6)} ${f(y+4.4)} v2.2 M${f(x-2.4)} ${f(y+4.4)} v2.2 M${f(x+2.2)} ${f(y+4.4)} v2.2 M${f(x+3.4)} ${f(y+4.4)} v2.2" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path d="M${f(x-4.6)} ${f(y+3)} Q${f(x-4.4)} ${f(y+1.4)} ${f(x-2.6)} ${f(y+1.5)} L${f(x+2.6)} ${f(y+1.5)} Q${f(x+3.6)} ${f(y+1.2)} ${f(x+4.4)} ${f(y-.6)} L${f(x+5.4)} ${f(y-1)} L${f(x+5.6)} ${f(y+.4)} Q${f(x+4.6)} ${f(y+1.4)} ${f(x+4.2)} ${f(y+3)} Q${f(x+3.6)} ${f(y+4.6)} ${f(x+2)} ${f(y+4.6)} L${f(x-2.6)} ${f(y+4.6)} Q${f(x-4.6)} ${f(y+4.6)} ${f(x-4.6)} ${f(y+3)}Z" fill="#6a4426"/><path d="M${f(x-4.6)} ${f(y+2.4)} q-1.4 .6 -1.2 2.6" stroke="#2a1a0a" stroke-width=".6" fill="none"/>`;
 const yy=s?y-1:y;
 const govde=`${s?'':`<path d="M${f(x-.8)} ${f(yy+1.4)} l-.3 2.6 M${f(x+.8)} ${f(yy+1.4)} l.3 2.6" stroke="#2a1a0a" stroke-width=".7" stroke-linecap="round"/>`}<path d="M${f(x-1.9)} ${f(yy+1.8)} Q${f(x-2.2)} ${f(yy-2.2)} ${f(x-1.1)} ${f(yy-3.2)} Q${f(x)} ${f(yy-3.7)} ${f(x+1.1)} ${f(yy-3.2)} Q${f(x+2.2)} ${f(yy-2.2)} ${f(x+1.9)} ${f(yy+1.8)}Z" fill="${renk}"/><path d="M${f(x+.4)} ${f(yy-3.3)} Q${f(x+2.2)} ${f(yy-2.2)} ${f(x+1.9)} ${f(yy+1.8)} L${f(x+.6)} ${f(yy+1.8)}Z" fill="${ky}"/><path d="M${f(x-1.7)} ${f(yy-.6)} H${f(x+1.7)}" stroke="#c9a24a" stroke-width=".35"/><circle cx="${f(x)}" cy="${f(yy-4.5)}" r="1.25" fill="#e2b48e"/>${bas.replace(/y-\(s\?[^)]*\)/g,'')}`;
 const silah=sinif==='okcu'?`<path d="M${f(x+2.3)} ${f(yy-4.8)} q2.2 2.8 0 5.6" fill="none" stroke="#3a2414" stroke-width=".55"/><path d="M${f(x+2.3)} ${f(yy-4.8)} V${f(yy+.8)}" stroke="#d8ccb0" stroke-width=".2"/>`:`<path d="M${f(x+2.2)} ${f(yy+2)} L${f(x+2.2)} ${f(yy-(s?11:9.5))}" stroke="#5a3a1e" stroke-width=".5"/><path d="M${f(x+1.8)} ${f(yy-(s?11:9.5))} l.4 -1.6 l.4 1.6Z" fill="#c8ccd0"/>${sinif==='piyade'?`<ellipse cx="${f(x-1.9)}" cy="${f(yy-.6)}" rx="1.3" ry="2" fill="${ac}" stroke="${ky}" stroke-width=".3"/><circle cx="${f(x-1.9)}" cy="${f(yy-.6)}" r=".4" fill="#c9a24a"/>`:''}`;
 return `<g class="${cls||''}" style="${st||''}"><g transform="translate(${x} ${y}) scale(1.75) translate(${-x} ${-y})"><ellipse cx="${f(x+.6)}" cy="${f(y+(s?6.6:4.3))}" rx="${s?5:2.4}" ry=".8" fill="#1a1006" opacity=".3"/>${at}${govde}${silah}</g></g>`;}
function savasAlaniSVG(sv,ciplak){const A=sv.arazi||'ova',an=sv.anim||'';const zemin={ova:'#8a9a52',tepe:'#7d8a4a',orman:'#5f7a3a',gecit:'#9a8a62'}[A];
 const o=S.ordu,toplam=orduSay()||1;const bizN=Math.min(42,Math.max(4,Math.round(toplam/1.4))),dN=Math.min(42,Math.max(2,Math.round(sv.dusman.sayi/1.4))),ilkD=Math.min(42,Math.max(2,Math.round(sv.ilk/1.4)));
 const oran=orduOran();const sN=Math.round(bizN*oran.suvari),okN=Math.round(bizN*oran.okcu),pN=Math.max(1,bizN-sN-okN);
 let g='';
 const kat=(n,x0,y0,renk,sinif,cls,cols)=>{let h='';for(let i=0;i<n;i++){const cx=x0+Math.floor(i/cols)*-9+(i%2)*2,cy=y0+(i%cols)*10;h+=askerFig(cx,cy,renk,sinif,cls);}return h;};
 const bizRenk='#2a4a8a',dRenk='#6a3a22';
 /* senin ordun */
 const pCls=an==='merkez'||an==='yedek'?'ilerle':'',sCls=an==='kanat'?'hucum':'';
 g+=`<g class="${pCls}">${kat(pN,128,62,bizRenk,'piyade','',6)}</g>`;
 g+=`<g>${kat(okN,70,64,bizRenk,'okcu','',5)}</g>`;
 g+=`<g class="${sCls}">${kat(Math.ceil(sN/2),120,50,bizRenk,'suvari','',1)}${kat(Math.floor(sN/2),120,128,bizRenk,'suvari','',1)}</g>`;
 if(sv.kendin)g+=`<g class="${pCls} kahraman"><g transform="translate(152 92) scale(1.9) translate(-152 -92)"><rect x="150.2" y="88" width="3.6" height="6" rx="1" fill="#d4a84b"/><circle cx="152" cy="86.3" r="1.7" fill="#e8c39e"/><path d="M154.5 94 V80" stroke="#3a2a1a" stroke-width=".6"/><path d="M154.5 80 h5 l-1.5 1.5 1.5 1.5 h-5z" fill="#b3261e"/></g></g>`;
 if(an&&sv.sonKayip){const nk=Math.min(10,Math.max(1,Math.round(sv.sonKayip/1.4)));for(let i=0;i<nk;i++)g+=askerFig(146+(i%2)*6,60+i*8,bizRenk,'piyade','dus',`animation-delay:${(1.2+i*0.07).toFixed(2)}s`);}
 if(an==='yedek')g+=`<g class="yedekgel">${kat(6,40,70,bizRenk,'piyade','',3)}</g>`;
 if(an==='pusu')g+=`<g class="pusucik">${kat(6,200,22,bizRenk,'piyade','',3)}</g>`;
 /* düşman */
 let dh='';for(let i=0;i<ilkD;i++){const cx=200+Math.floor(i/7)*9+(i%2)*2,cy=60+(i%7)*10;const dus=i>=dN;dh+=askerFig(cx,cy,dRenk,'piyade',dus?(an?'dus':'olu'):'',dus&&an?`animation-delay:${(1+(i%6)*0.08).toFixed(2)}s`:'');}
 g+=`<g class="${an&&(sv.sonNiyet==='hucum'||sv.sonNiyet==='kanat')?'dsaldir':an==='merkez'?'karsila':''}">${dh}</g>`;
 if(an&&sv.sonNiyet==='ok'){for(let i=0;i<20;i++){const x0=236+(i%4)*5,y0=56+(i%6)*4,dx=-(130+((i*37)%40)),dy=((i*13)%40)-14;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(0.3+i*0.045).toFixed(2)}s" stroke="#3a0a06" stroke-width="1.3"/>`;}}
 /* bayraklar */
 g+=`<g class="bayrak"><line x1="140" y1="40" x2="140" y2="60" stroke="#3a2a1a"/><path d="M140 40 h12 l-3 3 3 3 h-12z" fill="#b3261e"/></g><g class="bayrak"><line x1="262" y1="40" x2="262" y2="60" stroke="#3a2a1a"/><path d="M262 40 h-12 l3 3 -3 3 h12z" fill="#3a3a3a"/></g>`;
 /* ok yağmuru */
 if(an==='okcu'||an==='pusu'){for(let i=0;i<26;i++){const x0=68+(i%4)*5,y0=56+(i%6)*4,dx=150+((i*37)%40),dy=((i*13)%40)-14;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i*0.045).toFixed(2)}s" stroke="#1a0f08" stroke-width="1.3"/>`;}}
 if(an)g+=Array.from({length:5},(_,i)=>`<ellipse class="toz" cx="${170+i*10}" cy="${70+i*12}" rx="14" ry="6" fill="#d8c8a0" style="animation-delay:${(0.8+i*0.1).toFixed(2)}s"/>`).join('');
 if(an==='merkez'||an==='kanat'||an==='yedek')g+=Array.from({length:8},(_,i)=>`<circle class="kv3" cx="${190+(i%3)*6}" cy="${52+i*7}" r="1.6" fill="#ffd27a" style="animation-delay:${(1+i*0.07).toFixed(2)}s"/>`).join('');
 return `${ciplak?'':oranBarHTML(sv)}<svg viewBox="0 0 320 150" class="savasalan"${ciplak?' preserveAspectRatio="xMidYMid slice"':''}><defs>${boyaDefs('sa',320,150,{sc:2})}</defs><g transform="translate(160 75) scale(1.02) translate(-160 -75)"><g filter="url(#sab)">${araziSVG(A)}</g></g>${g}<rect width="320" height="150" fill="url(#sa_vg)"/>${boyaUst('sa',320,150,{doku:.15,vin:.3})}</svg>`;}
