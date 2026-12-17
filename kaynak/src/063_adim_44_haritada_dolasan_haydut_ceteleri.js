/* ================= ADIM 44: HARİTADA DOLAŞAN HAYDUT ÇETELERİ — küçük, orta, büyük ================= */
YER_IK.cete='🏴';YER_TUR_AD.cete='Haydut çetesi';
function ceteBoy(){const r=Math.random();return r<0.5?5+Math.floor(Math.random()*8):r<0.85?13+Math.floor(Math.random()*18):31+Math.floor(Math.random()*30);}
function ceteYeni(yakin,kucuk){const Ls=Object.keys(CITIES);for(let deneme=0;deneme<30;deneme++){const c=yakin&&deneme<20?yakin:rnd(Ls),A=CITIES[c],a=Math.random()*6.283,d=4+Math.random()*7;const x=clamp(A.x+Math.cos(a)*d,8,312),y=clamp(A.y+Math.sin(a)*d*0.85,22,184);
  if(typeof denizde==='function'&&denizde(x,y))continue;
  const id='cete_'+(S.ceteSay=(S.ceteSay||0)+1);return {id,c,x:+x.toFixed(2),y:+y.toFixed(2),sayi:kucuk?5+Math.floor(Math.random()*6):ceteBoy(),ad:rnd(haydutAdlar()),dog:S.gun,omur:35+Math.floor(Math.random()*30)};}
 return null;}
function ceteSenkron(){if(!S)return;S.ceteler=S.ceteler||[];Object.keys(YER).filter(k=>k.startsWith('cete_')&&!S.ceteler.some(c=>c.id===k)&&!(S.aktif&&S.aktif.yer===k)&&!(S.yerOlay&&S.yerOlay.id===k)).forEach(k=>delete YER[k]);
 S.ceteler.forEach(C=>{YER[C.id]={id:C.id,c:C.c,x:C.x,y:C.y,tur:'cete',ad:C.ad+' çetesi',sayi:C.sayi,olu:!!C.olu};});}
function ceteGun(){if(!S||S.ekran!=='oyun')return;S.ceteler=S.ceteler||[];const hedefte=id=>(S.aktif&&S.aktif.yer===id)||S.hedefYer===id||(S.yerOlay&&S.yerOlay.id===id);
 if(!S.ceteIlk){S.ceteIlk=true;for(let i=0;i<3;i++){const C=ceteYeni(S.sehir,true);if(C)S.ceteler.push(C);}}
 S.ceteler=S.ceteler.filter(C=>hedefte(C.id)||(!C.olu&&S.gun-C.dog<C.omur));
 S.ceteler.forEach(C=>{if(hedefte(C.id))return;if(Math.random()<0.25){const a=Math.random()*6.283,nx=clamp(C.x+Math.cos(a)*1.2,8,312),ny=clamp(C.y+Math.sin(a)*1.2,22,184);if(!(typeof denizde==='function'&&denizde(nx,ny))){C.x=+nx.toFixed(2);C.y=+ny.toFixed(2);}}if(Math.random()<0.03&&C.sayi<60)C.sayi+=1+Math.floor(Math.random()*3);});
 while(S.ceteler.filter(C=>!C.olu).length<18){const kucukYakin=S.ceteler.filter(C=>!C.olu&&C.sayi<=12&&Math.hypot(C.x-CITIES[S.sehir].x,C.y-CITIES[S.sehir].y)<16).length<2;const C=ceteYeni(kucukYakin?S.sehir:null,kucukYakin);if(!C)break;S.ceteler.push(C);}
 ceteSenkron();}
function ceteSil(id){(S.ceteler||[]).forEach(C=>{if(C.id===id)C.olu=true;});if(S.hedefYer===id)S.hedefYer=null;ceteSenkron();}
function ceteGoster(C){const kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');return kesif?String(C.sayi):'~'+Math.max(5,Math.round(C.sayi/5)*5);}
function ceteSimge(Y){const x=Y.x,y=Y.y,f=n=>(+n).toFixed(2),n=Y.sayi,boy=n<=12?0.8:n<=30?1:1.25,renk=n<=12?'#c8a040':n<=30?'#d06a2a':'#c0281e';
 return `<g transform="translate(${f(x)} ${f(y)}) scale(${boy})"><ellipse cx=".3" cy="1.2" rx="2.6" ry=".7" fill="#1a0e04" opacity=".35"/>${[-1.1,0,1.1].map((dx,i)=>`<ellipse cx="${dx}" cy="${i===1?-.2:.2}" rx=".42" ry=".6" fill="#2a1a10"/><circle cx="${dx}" cy="${i===1?-1:-.6}" r=".3" fill="#d8a880"/>`).join('')}<path d="M1.5 .6 V-3" stroke="#2a1a0e" stroke-width=".18"/><path d="M1.5 -3 Q2.4 -3.3 3.2 -2.8 Q2.5 -2.5 3 -2 Q2.2 -2.2 1.5 -2Z" fill="${renk}"/></g><g transform="translate(${f(x-2.2)} ${f(y-2.6)})"><circle r="1.25" fill="${renk}" stroke="#1a0e04" stroke-width=".18"/><text y=".45" text-anchor="middle" font-size="1.25" font-weight="bold" fill="#fff" font-family="Georgia,serif">${n<=12?'S':n<=30?'O':'B'}</text></g>`;}

HIKAYE.forEach((H,i)=>{if(H.kart&&H.kart.length>=2&&!H.kart.some(t=>t.startsWith('—')))H.kart.splice(1,0,['— Yine sen... Kimsin, neden hep rüyama giriyorsun?','— Ne yapmamı istiyorsun benden?','— Bunu nasıl başarırım?','— Bu yolun sonu nereye çıkıyor?'][i%4]);});