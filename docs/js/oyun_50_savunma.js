/* ================= ŞEHİR SAVUNMASI · EKRAN VE OYUNA BAĞLANTI =================
   Kendi şehrin (S.mulk[c].kusat) ya da içine girdiğin dost şehir (S.vs227.ks) kuşatılınca savunmayı oyuncu yönetir.
   Kurallar oyun_48'de, abluka oyunları oyun_49'da. Şehirde değilsen, WebGL yoksa ya da node testinde eskisi gibi kendiliğinden sonuçlanır.
   Akış: gun (ekip yerleştir → geceyi geçir) · huruc (gece çıkışı, canlı) → diz (diziliş) → canli (hücum) → son */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||!document.createElement||window.__sim196||window.__sv50||!window.SAVUNMA48||!window.SAVUNMA49||!window.Cizici||!window.__tvIMG)return;
const KOK=document.createElement('div');KOK.id='savun50';KOK.innerHTML=`<div id="sv_sahne"><canvas id="sv_alan" aria-label="Kuşatılan şehrin içi"></canvas><div id="sv_yerler"></div><div id="sv_yazi" role="status"></div><div id="sv_ust"></div><div id="sv_fps">60 FPS</div>
<div id="sv_yan"><button data-e="benok" id="sv_ok" hidden></button><button data-e="don50" id="sv_don">Şehre dön</button><button data-e="hiz" id="sv_hiz">1x</button><button data-e="dur" id="sv_dur">Durdur</button></div>
<div id="sv_alt"><div id="sv_ipucu"></div><div id="sv_ic"></div></div><div id="sv_panel" hidden></div></div>`;
let H=null,acik=false,donuyor=false;const gr=n=>K?Math.max(n>0?1:0,Math.round(n*K.per)):n,AD=()=>KUL_AD[H.k]||'Düşman',SA=()=>CITIES[H.c].ad;
const Olaylar=window.SAVUNMA49,Q=window.SAVUNMA48,{W:GW,H:GH,SX,DX,TIP,YER,YERNE,ALETAD}=Q,$=i=>KOK.querySelector('#sv_'+i),cl=(x,a,b)=>x<a?a:x>b?b:x,uzak=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const YP={burc:[430,425,14],sur:[150,525,11],usta:[710,525,8],dinle:[150,745,10],kapi:[430,650,9],kuyu:[250,930,12],ambar:[610,930,15],yol:[430,1070,7]};
const RENK={p:'#ffd75a',o:'#8fe59a',s:'#ffa566',k:'#ffffff'},rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),RK={};for(const k in RENK)RK[k]=rgb(RENK[k]);const KOYU=[.04,.055,.12],BEYAZ=[1,1,1];
let K,T,faz='gun',ekip=[],sec=null,AIM=-1,dur=false,hizX=1,biriken=0,ciz=null,bitis=0,ogr={};
const cam={x:0,y:0,z:1};let W=400,Y=800,DPR=1,altPay=170,ustPay=64;

/* ================= SES ================= */
const sonSes={};function ses(k,v,ara){if(window.__sessiz||!window.SFX)return;const t=performance.now();if(sonSes[k]&&t-sonSes[k]<(ara||.3)*1000)return;sonSes[k]=t;const X=window.SFX;try{if(k==='kalabalik_hucum')X.kalabalik('hucum');else if(k==='kalabalik_zafer')X.kalabalik('zafer');else if(X[k])X[k](k==='kilic'?.45:1);}catch(e){}}
function yazi(s,b){const e=$('yazi');e.textContent=s;e.className=b?'b':'';void e.offsetWidth;e.classList.add('ac');}

/* ================= AKIŞ ================= */
function gunAc(){faz='gun';sakla();T=Q.Savas(K,'hucum',false);sec=null;AIM=-1;T.D=[];T.ALET=T.ALET.map(m=>Object.assign(m,{koc:{x:430,y:215},kule:{x:560,y:190}}[m.tip]||{}));dur=false;panelKapat();kur();kamera();if(K.elci===1&&K.hucum)elci();}
function elci(){panel(`<h2>Elçi geldi</h2><p>Düşman komutanı şehri teslim etmeni istiyor. Askerin senin cevabını bekliyor.</p><button class="ana" data-e="red">Reddet<br><small>Direnç 8 artar</small></button><button data-e="oyala">Oyala<br><small>Duvarcılar bütün suru 20 onarır, direnç 10 düşer</small></button>`);}
/* gece: düşmanın işi haber olarak gelir, karşılığını oyuncu verir */
let OL=null,olBit=0,olSon=null;
const IKON={kuyu:12,sabotaj:15,sizma:11,rusvet:9,lagim:10,pusu:7,izci:14},ikon=n=>`<i class="svx_ik" style="background-position:${n%4*100/3}% ${(n>>2)*100/3}%"></i>`;
let OG=null;const yardN=()=>Math.max(4,Math.round(K.ilk*.24));
function gece(){const g=K.plan.gizli,g2=K.plan.gizli2;ses('boru',.5);if(K.plan.sira)return siraSende();const n=x=>ekip.includes(Q.IS[x].kar);
 if(g2)return panel(`<h2>İki yerden haber!</h2><p>Aynı anda iki yere birden saldırdılar. Sen yalnız birine yetişebilirsin, ötekini oradaki nöbetçi tutar. Nöbetçi yoksa kaybedersin.</p>${[g,g2].map(x=>`<button class="svx_sec" data-ol="${x}">${ikon(IKON[x])}<span><b>${Olaylar.BILGI[x].ad}</b><small>${n(x)?'Nöbetçin var':'Nöbetçi yok!'}</small></span></button>`).join('')}`);
 const b=Olaylar.BILGI[g];panel(`<h2>${b.ad}</h2><p>${b.haber}</p><p>${n(g)?'Oraya adam koymuştun, işin kolay olacak.':'Orada nöbetçin yok, bu işi sen çözeceksin.'}</p><button class="ana" data-ol="${g}">Karşılık ver</button>`);}
/* üçüncü gece: bu kez hamleyi savunan yapar */
function siraSende(){panel(`<h2>Sıra sende</h2><p>Düşman toplarını kuruyor, sabaha saldıracak. Bu gece tek bir hamle yapabilirsin.</p><button class="svx_sec" data-e="s-huruc" ${K.sav.s<3?'disabled':''}>${ikon(5)}<span><b>Gece hurucu</b><small>${K.sav.s<3?'Bunun için yeterli süvarin yok':gr(K.sav.s)+' süvariyle çık, toplarını yak'}</small></span></button><button class="svx_sec" data-e="s-ulak">${ikon(6)}<span><b>Yardım çağır</b><small>Ulak geçerse savaşta ${gr(yardN())} süvari yetişir</small></span></button><button class="svx_sec" data-e="s-duvar">${ikon(8)}<span><b>Suru pekiştir</b><small>Bütün sur ve kapı 25 sağlamlaşır</small></span></button>`);}
function siraYap(h){Q.geceyiCoz(K,ekip,{});ekip=[];if(!gunGec())return;if(h==='huruc')return hurucBasla();if(h==='ulak'){OG='ulak';return olayAc();}K.duvar=K.duvar.map(v=>Math.min(130,v+25));K.kapi=Math.min(130,K.kapi+25);sakla();ses('kalkan',.5);panel('<h2>Sur pekişti</h2><p>Bütün gece taş taşındı. Sur ve kapı 25 sağlamlaştı.</p><button class="ana" data-e="savas">Savaşa hazırlan</button>');kur();}
function olayAc(){const g=OG,n=!!Q.IS[g]&&ekip.includes(Q.IS[g].kar);if(g==='rusvet')return kapiciAc(n);faz='olay';T=Q.Savas(K,'hucum',false);T.B=[];T.D=[];T.ALET=[];T.kazan=[];T.btop=[];T.itop=[];sec=null;AIM=-1;dur=false;olBit=0;olSon=null;panelKapat();
 OL=Olaylar[g]({Z,alet,alev,bar,cizgi,ses,R:Math.random,q:n,atli:(x,y,f,T,yur)=>kareCiz('d_s',yur?1:0,Math.floor(T*(yur?9:2))%4,x,y,84,!f),yaz:s=>yazi(s),bitir:ok=>{if(olSon==null){olSon=ok;olBit=.9;ses(ok?'kalabalik_zafer':'yenilgi',.35);yazi(ok?'Başardın!':'Olmadı!',1);}},
  kare:(r,k,sr,x,y,b,f)=>kareCiz(Q.DUSMAN[K.dusman][r],sr,k,x,y,b,f),halk:(ad,k,x,y,b,f,a)=>{if(!Z.sec('h'))return;const i=['koylu','hanim','hamal','ekmekci','kocakari','yabanci'].indexOf(ad),w=b*144/188;Z.kutu(x-(f?-w:w)/2,y-b,f?-w:w,b,i%2*440+k*144+.5,(i>>1)*200+.5,143,187,1,1,1,a==null?1:a,0);Z.sec('b');},
  parca:(ad,x,y,w,a,f)=>{if(!Z.sec('h'))return;const p={kuyu:[0,620,200,230],araba:[220,640,220,150],tas:[460,640,90,60],cengel:[560,640,70,70]}[ad],h=w*p[3]/p[2];Z.kutu(x-(f?-w:w)/2,y-h,f?-w:w,h,p[0],p[1],p[2],p[3],1,1,1,a==null?1:a,0);Z.sec('b');},
  yari:(r,x,y,b,f,a)=>{const n=SH[Q.DUSMAN[K.dusman][r]],sx=n%4*512,sy=(n/4|0)*512+128;Z.kutu(x-b/2,y-b*.88*f,b,b*.88*f,sx+.5,sy+.5,127,112*f,1,1,1,a,0);}});
 kur();kamera();}
/* rüşvet: üç kapıcının izlerini karşılaştır, satılmışı bul */
let KP=null;const IZ=[['Kesesi','ağır, içinde yabancı akçe var','hafif, birkaç mangır'],['Çizmesi','taze çamurlu, surun dışına çıkmış','kuru ve temiz'],['Gece nöbeti','kimse onu yerinde görmemiş','arkadaşları yanındaydı diyor']],KAD=['Şişman Yakup','İhtiyar Hamza','Kâtip İlyas'];
function kapiciAc(n){const s=Math.random()*3|0,A=[0,1,2].map(i=>{const o=[0,0,0];if(i===s){o.fill(1);if(Math.random()<.5)o[Math.random()*3|0]=0;}else o[Math.random()*3|0]=1;return o;});KP={s,A,acik:[[0,0,0],[0,0,0],[0,0,0]],hak:n?7:5,sec:0};faz='gun';kapiciCiz();}
function kapiciCiz(){const k=KP;panel(`<h2>Satılmış kapıcı</h2><p>Biri düşmanla anlaştı. Satılmışta <b>en az iki</b> kötü iz var, suçsuzda <b>yalnız bir</b>. ${k.hak} şeye daha bakabilirsin.</p><div class="svx_kap">${KAD.map((a,i)=>`<button data-kp="${i}" class="${k.sec===i?'on':''}"><i style="background-position:${i*50}% 0"></i>${a}</button>`).join('')}</div><div class="svx_iz">${IZ.map((z,j)=>k.acik[k.sec][j]?`<div class="${k.A[k.sec][j]?'k':''}"><b>${z[0]}</b> ${z[k.A[k.sec][j]?1:2]}</div>`:`<button data-iz="${j}" ${k.hak?'':'disabled'}>${z[0]}: bak</button>`).join('')}</div><p class="svx_not">${KAD.map((a,i)=>`${a.split(' ')[1]}: ${k.acik[i].filter((v,j)=>v&&k.A[i][j]).length} kötü, ${k.acik[i].filter((v,j)=>v&&!k.A[i][j]).length} temiz`).join(' · ')}</p><button class="ana" data-e="sucla">${KAD[k.sec]} satılmış!</button>`);}
/* 3B savunma (oyun_99_kusatma3b): akış orada, bu ekran yalnız gece işi, huruç ve şehir içi için açılır; bitince sonucu DIS'e verir */
let U3=false,DIS=null;
function alt3(f){DIS=f;olSon=null;bitis=0;biriken=0;st='';hizX=1;dur=false;PT.clear();ciz=null;document.body.appendChild(KOK);$('hiz').textContent='1x';$('yazi').className='';$('yazi').textContent='';on=0;ft=0;sirada=0;if(!donuyor){donuyor=true;requestAnimationFrame(dongu);}}
function don3(r){const f=DIS;DIS=null;OL=null;OG=null;KOK.remove();panelKapat();f(r);}
const U3A={get K(){return K;},get T(){return T;},Q,gr,get ad(){return AD();},get sehir(){return SA();},get dost(){return H.tip==='dost';},get savunan(){return garOku()+orduSay();},get kale(){return window.__kc216f.geo({sehir:H.c}).ad;},ilk:false,yardN,sakla:()=>sakla(),gunGec:()=>gunGec(),
 okv:()=>{if(K.okb&&K.okb.n!==K.okb.yz){K.okb.yz=K.okb.n;window.__ok62.esit(K.okb);}},yay:()=>window.__ok62?window.__ok62.savas():null,
 olay(g,L,f){alt3(f);ekip=L;OG=g;T=Q.Savas(K,'hucum',false);T.D=[];T.ALET=[];olayAc();},huruc(f){alt3(f);hurucBasla();},sehirIci(t,f){alt3(f);T=t;ikinci();},
 sonuc(t,z){T=t;return sonucla(z);},bit(){kapat();render();},don(){sakla();kapat();try{kaydet();}catch(e){}render();},
 klasik(){/* 3B açılamadı: kaldığı yerden bu ekranla sürer */if(!acik)return;U3=false;DIS=null;ac2(true);}};
function coz(ok){if(DIS)return don3(ok);if(OG==='ulak'){OG=null;faz='gun';K.yardim=ok?yardN():0;sakla();gunSahne();return panel(`<h2>${ok?'Ulak geçti':'Ulak yakalandı'}</h2><p>${ok?'Yardım ordusu yolda. Hücum başlayınca yetişecek.':'Yardım gelmeyecek. Tek başınasın.'}</p><button class="ana" data-e="savas">Savaşa hazırlan</button>`);}const O=Q.geceyiCoz(K,ekip,OG?{[OG]:ok}:{});if(!gunGec())return;OG=null;ekip=[];faz='gun';const kt=O.some(o=>!o.iyi);ses(kt?'hasar':'kalkan',.5);panel(`<h2>Gece ne oldu</h2><ul>${O.length?O.map(o=>`<li class="${o.iyi?'iyi':''}">${o.s}</li>`).join(''):'<li class="iyi">Gece sakin geçti.</li>'}</ul>${K.hucum?'<p>Abluka bitti. Düşman toplarını surların önüne sürüyor!</p>':''}<button class="ana" data-e="${K.hucum?'savas':'sabah'}">${K.hucum?'Savaşa hazırlan':K.gun+'. geceye geç'}</button>`);gunSahne();}
function gunSahne(){OL=null;T=Q.Savas(K,'hucum',false);T.D=[];T.ALET=[];kur();kamera();}
function dizil(){faz='diz';T=Q.Savas(K,'hucum');sec='p';AIM=-1;panelKapat();kur();kamera();}
function basla(){if(window.__ok62&&T.asama<2)K.okb=window.__ok62.savas();if(T.asama>1){faz='canli';sec=null;biriken=0;T.emir('B',{k:'icbasla'});T.adim();ses('boru',.7);ses('kalabalik_hucum',.5);yazi('Sancağı koru!',1);kur();return;}faz='canli';dur=false;$('dur').textContent='Durdur';$('dur').classList.remove('on');sec=null;biriken=0;ses('boru',.7);setTimeout(()=>ses('kalabalik_hucum',.45),500);setTimeout(kamera,60);yazi('Top savaşı başladı!',1);kur();}
/* surlar aşıldı: savaş durur, şehrin içinde yeniden dizilirsin */
/* meydanda top yoktur (Ömer, 27 Aralık: çok güçlüydü); yerine içeri giren düşman sınırlıdır, 2,35 katı denenerek bulundu */
function ikinci(){T.itop=[];{const n=T.D.length+T.arka.length,m=Math.min(n,Math.round(T.B.length*2.35));T.arka.length=Math.max(0,m-T.D.length);if(T.D.length>m)T.D.length=m;T.ilkD2=m;}faz='diz';sec='p';AIM=-1;ciz=null;panel(`<h2>Şehre girdiler!</h2><p>Surlar aşıldı. Kalan askerin meydanda toplandı.</p><dl style="grid-template-columns:1fr 1fr"><div><dt>Senin askerin</dt><dd>${gr(T.B.length)}</dd></div><div><dt>İçeri giren düşman</dt><dd>${gr(T.D.length+T.arka.length)}</dd></div></dl><p>Halk da silahlandı, ${gr(T.halk)} gönüllü saflara katıldı. Askerini diz, son savaş burada.</p><button class="ana" data-e="kapat">2. aşama: askerini diz</button>`);kur();kamera();}
function hurucBasla(){faz='huruc';dur=false;$('dur').textContent='Durdur';$('dur').classList.remove('on');T=Q.Savas(K,'huruc');sec=null;biriken=0;panelKapat();ses('at',.6);yazi('Aletleri yak, sabah olmadan dön',0);kur();kamera();}
function bitti(){if(DIS&&faz!=='huruc')return don3(T.sonuc);if(faz==='huruc'){const r=Q.hurucIsle(K,T);kayipYaz();sakla();if(DIS)return don3(r);panel(`<h2>${r.y.length?'Huruç başarılı':'Huruç boşa gitti'}</h2><p>${r.y.length?r.y.map(a=>ALETAD[a]).join(', ')+' yandı.':'Hiçbir aleti yakamadın.'} ${r.kayip?gr(r.kayip)+' süvari kaybettin.':'Bütün süvarin döndü.'}</p><button class="ana" data-e="savas">Savaşa hazırlan</button>`);faz='son';return;}
 faz='son';sec=null;const z=T.sonuc==='zafer';ses(z?'kalabalik_zafer':'yenilgi',.6);const r=sonucla(z);panel(`<h2>${z?'Şehir kurtuldu!':'Şehir düştü'}</h2><dl><div><dt>Kalan askerin</dt><dd>${r.kalan}</dd></div><div><dt>Ölen askerin</dt><dd>${r.olen}</dd></div><div><dt>Kırılan düşman</dt><dd>${r.kirilan}</dd></div></dl><p>${z?`${AD()} ordusu surların önünden çekildi.${r.kurt?` ${r.kurt} yaralın iyileşip safa döndü.`:''}`:T.birak?'Şehri düşmana bıraktın.':T.sancak>=100?'Düşman sancağı ele geçirdi.':'Savunacak asker kalmadı.'}</p>${r.m?`<p>${r.m}</p>`:''}<button class="ana" data-e="bit50">${z?'Şehre dön':'Devam et'}</button>`);kur();}

/* ================= ARAYÜZ ================= */
function panel(h){const p=$('panel');p.innerHTML=`<div class="svx_kutu">${h}</div>`;p.hidden=false;}function panelKapat(){$('panel').hidden=true;$('panel').innerHTML='';}
function kur(){const g=faz==='gun';KOK.classList.toggle('gun',g);$('hiz').hidden=$('dur').hidden=faz!=='canli'&&faz!=='huruc';donDug();yerler();ustKur();altKur();boyut();}
const okv=()=>!!(K&&K.okb&&window.__ok62&&T&&T.B.some(u=>u.rol==='k'));let okS='';
function okYaz(){const b=$('ok'),v=faz==='canli'&&okv();b.hidden=!v;if(!v)return;b.className=K.okb.nis?'on':'';b.disabled=K.okb.n<1;const h=window.__ok62.dugme(K.okb);if(okS!==h){okS=h;b.innerHTML=h;}}
function donDug(){okYaz();const b=$('don'),g=faz==='gun'&&!K.hucum;b.hidden=!(g||faz==='canli'&&dur);b.textContent=g?'Şehre dön':'Şehri bırak';}
function yerler(){$('yerler').innerHTML=faz==='gun'?Object.keys(YP).map(k=>{const s=YP[k][2],o=ekip.includes(k),h=K.ipucu.includes(k);return `<button class="svx_yer${o?' on':''}${h?' svx_sup':''}" data-y="${k}" aria-pressed="${o}"><i style="background-position:${s%4*100/3}% ${(s>>2)*100/3}%"></i><b>${YER[k]}</b></button>`;}).join(''):'';yerKoy();}
function yerKoy(){KOK.querySelectorAll('.svx_yer').forEach(b=>{const p=YP[b.dataset.y];b.style.left=(p[0]-cam.x)*cam.z+'px';b.style.top=(p[1]-cam.y)*cam.z+'px';});}
const enZ=K=>Math.round(Math.min(...K.duvar));
function ustKur(){const u=$('ust');if(faz==='olay'){u.innerHTML=`<div id="sv_gb">${Olaylar.BILGI[OG].ad}</div><div id="sv_od"></div><i class="svx_bar" id="sv_ob"><i></i></i>`;return;}if(faz==='gun'){const D=[['Erzak',K.yemek+' gün',K.yemek/12,'#e8c25a'],['Direnç','%'+K.moral,K.moral/100,'#8fc6ff'],['Savunan',gr(Q.savN(K)),Q.savN(K)/K.ilk,'#4a9be8'],['Kapı','%'+Math.round(K.kapi),K.kapi/100,'#cbb994']];u.innerHTML=`<div id="sv_gb">${K.hucum?'Hücum günü':`${K.gun}. gece / ${Q.GECE} · ${K.plan&&K.plan.sira?'sıra sende':'şehir abluka altında'}`}</div><div id="sv_dort">${D.map(d=>`<div><small>${d[0]}</small><b>${d[1]}</b><i class="svx_bar"><i style="width:${cl(d[2],0,1)*100}%;background:${d[3]}"></i></i></div>`).join('')}</div>`;return;}
 u.innerHTML=`<div class="svx_kuv"><div><b id="sv_nb"></b> <span>${faz==='huruc'?'Süvarin':'Savunan'}</span><i class="svx_bar"><i id="sv_cb"></i></i></div><div id="sv_dal"></div><div><span>${AD()}</span> <b id="sv_nd"></b><i class="svx_bar"><i id="sv_cd"></i></i></div></div>`;say();}
let sonDal='';function say(){if(!$('nb'))return;$('nb').textContent=gr(T.B.length);const dn=T.D.length+(T.arka?T.arka.length:0);$('nd').textContent=gr(dn);$('cb').style.width=T.B.length/T.ilkB*100+'%';$('cd').style.width=dn/T.ilkD*100+'%';const du=T.evre==='duello'&&faz==='canli',k=Math.max(0,Math.ceil((du?Q.DUELLO:T.sure)-T.t)),t=faz==='diz'?'Diziliş':T.asama>1?'Şehir içi':T.aksam||k===0?'Akşam oldu':`${du?'Toplar ':''}${k/60|0}:${String(k%60).padStart(2,'0')}`;if(t!==sonDal){sonDal=t;}$('dal').textContent=t;}
const KA={p:'Piyade',o:'Okçu',s:'Süvari',k:'Sen'};
function altKur(){const c=$('ic');c.style.display='grid';c.style.gap='7px';
 if(faz==='gun'){const h=K.ipucu.map(k=>YER[k]),al=Object.keys(K.alet).filter(a=>K.alet[a]);let m;if(K.plan.sira)m='Düşman bu gece toplarını kuruyor. <b>Hamle sırası sende.</b>';else if(h.length&&K.plan.gizli2)m=`Bu gece <b>iki yerden</b> gelecekler: <b>${h.slice(0,-1).join(', ')}</b> ve <b>${h[h.length-1]}</b>${h.length>2?' içinden':''}`;else if(h.length)m=`${K.gozcu?'Gözcün bu geceki hedefi gördü':'Bu gece bir şey olacak'}: <b>${h.slice(0,-1).join(', ')}</b> ya da <b>${h[h.length-1]}</b>`;else m='Bu gece gizli bir hazırlık görünmüyor. Onarım zamanı.';
  c.innerHTML=`<p id="sv_haber">${m}</p><div id="sv_gd"><button data-e="gec">Savaşa geç<small>ablukayı atla</small></button><button class="ana" data-e="gece">Geceyi geçir<small>${ekip.length}/${Q.EKIP} ekip görevde</small></button></div>`;$('ipucu').textContent=ogr.y||`${Q.EKIP} ekibin var. Görev vereceğin yerlere dokun.`;return;}
 if(faz==='olay'){c.innerHTML=`<p id="sv_haber">${Olaylar.BILGI[OG].nasil}</p>`;$('ipucu').textContent='';return;}
 if(faz==='son'){$('ipucu').textContent='';return;}
 const b=(k,a,d,cs)=>`<button data-e="${k}" class="${cs||''}" ${d?'disabled':''}>${a}</button>`,n=r=>T.B.filter(u=>u.rol===r).length;let e='';
 if(faz==='diz'&&T.asama>1)e=b('oneri','Önerilen diziliş')+b('basla','Savaşı başlat',0,'ana');
 else if(faz==='canli'&&T.asama>1){const h=sec?T.EMIR[sec].mod==='hucum':0;if(sec==='s'||sec==='k')e=b('i-sol','Soldan vur')+b('i-sag','Sağdan vur')+b('h-sancak','Sancağı koru');else if(sec)e=b('i-huc',h?'Dur, bekle':'Hücum',0,h?'on':'')+b('i-geri','Geri çekil')+b('h-sancak','Sancağı koru');else e=b('i-hepsi','Herkes hücum')+b('b-sancak','Hepsi sancağa');}
 else if(faz==='diz')e=b('oneri','Önerilen diziliş')+b('basla','Hücumu karşıla',0,'ana');
 else if(faz==='huruc')e=b('don','Hepsi şehre dönsün',0,'ana');
 else if(sec==='p')e=b('h-sur','Sura çık')+b('h-kapi','Kapıyı tut')+(T.duvar.some(v=>v<=0)?b('h-gedik','Gediğe koş'):b('h-cik','Dışarı saldır'))+b('h-sancak','Sancağı koru');
 else if(sec==='o')e=b('h-sur','Sura çık')+b('h-sancak','Meydana in')+b('ates',T.atesD>0?`Ateşli ok<small id="sv_ad">${Math.ceil(T.atesD)} sn</small>`:'Ateşli ok<small>kule ve koçbaşına</small>',T.atesD>0);
 else if(sec==='s'||sec==='k')e=(sec==='s'?b('pusu',T.pusD>0?`Pusu<small id="sv_ad">${Math.ceil(T.pusD)} sn</small>`:'Pusu baskını<small>yandan vur</small>',T.pusD>0||n('s')<3):'')+b('h-cik','Dışarı çık<small>aleti yak</small>',!T.ALET.some(m=>m.can>0))+b('h-kapi','Kapıyı tut')+b('h-sancak','Sancağı koru');
 else e=b('b-sancak','Hepsi içeri çekilsin')+b('b-sur','Piyade ve okçu sura');
 const kl=faz==='huruc'?['s','k']:['p','o','s','k'];c.innerHTML=`<div id="sv_emir">${e}</div><div id="sv_kart" style="grid-template-columns:repeat(${kl.length+1},1fr)">${kl.map(r=>`<button data-r="${r}" class="${sec===r?'on':''}" ${n(r)?'':'disabled'}><i class="r-${r}"></i><b>${KA[r]}</b><small>${r==='k'?(n(r)?'komutan':'yaralı'):gr(n(r))}</small></button>`).join('')}<button data-r="" class="${sec?'':'on'}"><i class="r-h"></i><b>Harita</b><small>gezdir</small></button></div>`;ipucu();}
function ipucu(){const e=$('ipucu');let s='';if(faz==='canli'&&okv()&&K.okb.nis)s='Vuracağın düşmana dokun';else if(AIM>=0)s=AIM>9?'Topu nereye atsın? Şehre giren düşmana dokun':'Topu nereye atsın? Surun dışına dokun';else if(faz==='diz')s=sec?`Parmağınla çiz, ${KA[sec].toLocaleLowerCase('tr')} oraya dizilsin`:'Haritayı iki parmakla yaklaştır';else if(faz==='huruc')s='Süvarinden bir alete yol çiz. Yanına varınca yakarlar';else if(faz==='canli'&&T.asama>1)s=sec?`${KA[sec]} için çizgi çiz ya da emir ver`:'Askerden başla, gideceği yolu çiz';else if(faz==='canli')s=sec?`${KA[sec]} için çizgi çiz ya da emir ver`:T.evre==='duello'?'Düşman topuna dokun, ateş et. Yıkılan sura dokun, duvarcı gitsin':T.t-T.eT<25?'Merdivene ve kazana dokun. Dışarı dokunursan top atar':'';e.textContent=s;e.style.marginBottom=faz==='canli'&&okv()&&K.okb.nis?Math.max(8,innerHeight-$('alt').offsetHeight-190)+'px':'';}

/* ================= ÇİZİM ================= */
const c=$('alan');let Z=null,zYok=false;/* WebGL ilk savunmada kurulur */function hazirMi(){if(zYok||window.__eskiSavas)return false;if(!Z){try{Z=window.Cizici(c);}catch(e){}if(!Z){zYok=true;return false;}}return !Z.gl.isContextLost();}
const im=u=>{const i=new Image();i.src=u;return i;},RS={};let HL,SP,AL;/* resimler de ilk açılışta yüklenir */let ATL=null;const hazir=i=>i&&i.complete&&i.naturalWidth;
function gorsel(){const y='kart/kusatma/';if(!HL){HL=im(y+'sv_halk.webp');SP=im(window.__tvIMG.b);AL=im(y+'yeni.webp');}const k=K.sehir;if(!RS[k])RS[k]=im(y+'sv_'+k+'.webp');}
const SH={d_p:0,d_o:1,d_s:2,d_k:3,e_p:4,e_o:5,e_s:6,h_p:7,r_p:8,f_p:9,v_o:10,fx:11},TERS={d_k:1,e_s:1};
const NA={kazan:[0,0,330,329],otag:[334,0,328,320],kazan_dok:[666,0,330,309],manc_bos:[0,333,328,298],kapi4:[332,333,230,278],kapi3:[566,333,230,274],manc:[0,635,328,268],kaya:[377,1153,210,200],cadir:[0,1153,266,218],merdiven:[270,1153,103,204],kule:[591,1153,164,188],sandik:[298,907,266,238],ates:[0,1375,252,174],top:[256,1375,194,162],koc:[636,640,260,155],moloz:[568,907,420,224]};
function kareCiz(ad,r,k,x,y,b,flip,a,f){const n=SH[ad],sx=n%4*512+k*128,sy=(n/4|0)*512+r*128,w=flip?-b:b;Z.kutu(x-w/2,y-b*.88,w,b,sx+.5,sy+.5,127,127,1,1,1,a==null?1:a,f||0);}
/* alet: x orta, y taban */
function alet(ad,x,y,w,flip,a,f,koyu){if(!Z.sec(ad==='koc'?'h':'a'))return;const p=NA[ad],h=w*p[3]/p[2],k=koyu?.3:1;Z.kutu(x-(flip?-w:w)/2,y-h,flip?-w:w,h,p[0]+1,p[1]+1,p[2]-2,p[3]-2,k,k,k,a==null?1:a,f||0);Z.sec('b');}
function askerCiz(u,t,x,y,sc){const b=TIP[u.rol].boy,atli=u.rol==='s'||u.rol==='k';let r=0,k=Math.floor(t*2+u.ph)%4;if(u.vur>0){r=2;k=cl(Math.floor((1-u.vur/.45)*4),0,3);}else if(u.mv>0){r=1;k=Math.floor(t*(atli?9:7)+u.ph)%4;}if(u.ad==='d_k'&&r===2)r=1;
 Z.golge(x,y,b*(atli?.29:.21),b*.085,.3);if(u.dost&&sc===u.rol)Z.halka(x,y,b*(atli?.35:.28),b*.14,RK[u.rol],1);
 const sag=u.yon>0,flip=(u.ad==='d_s'||atli||u.vur>0)&&(TERS[u.ad]?!sag:u.ad==='d_s'?sag:!sag);kareCiz(u.ad,r,k,x,y,b,flip,1,u.hf>0?.4:0);
 if(u.uyku>0)Z.nokta(x+10,y-b*.86-Math.abs(Math.sin(t*2+u.ph))*5,3,3,BEYAZ,.8);
 if(u.can<u.can0*.98){const w=atli?30:22,f=cl(u.can/u.can0,0,1),Y=y-b*(atli?.86:.8);Z.dolu(x-w/2-1,Y-1,w+2,5,.05,.055,.09,.75);if(u.dost)Z.dolu(x-w/2,Y,w*f,3,.37,.7,1,1);else Z.dolu(x-w/2,Y,w*f,3,1,.42,.3,1);}}
function bar(x,y,w,o,c,h){h=h||5;Z.dolu(x-w/2-1.5,y-1.5,w+3,h+3,.05,.04,.05,.85);Z.dolu(x-w/2,y,w*cl(o,0,1),h,c[0],c[1],c[2],1);}
const rnk=o=>o>.6?[.55,.85,.6]:o>.3?[.93,.76,.35]:[.95,.4,.28];
function cizgi(P,renk,kesik,kal,ok){if(P.length<2)return;for(let tur=0;tur<2;tur++){const K=tur?kal:kal+3,C=tur?renk:KOYU,a=tur?1:.45;let kl=0;for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],L=uzak(A,B);if(!L)continue;if(!kesik){Z.cubuk(A.x,A.y,B.x,B.y,K,C,a);if(i>1)Z.nokta(A.x,A.y,K*.5,K*.5,C,a);continue;}let d=0;while(d<L){const m=kl%19,dl=Math.min(L-d,(m<10?10:19)-m+.01);if(m<10){const p=d/L,q=(d+dl)/L;Z.cubuk(A.x+(B.x-A.x)*p,A.y+(B.y-A.y)*p,A.x+(B.x-A.x)*q,A.y+(B.y-A.y)*q,K,C,a);}d+=dl;kl+=dl;}}}
 if(ok){const b=P[P.length-1];let a=P[0];for(let i=P.length-2;i>=0;i--)if(uzak(P[i],b)>22){a=P[i];break;}const w=Math.atan2(b.y-a.y,b.x-a.x);Z.okucu(b.x+Math.cos(w)*6,b.y+Math.sin(w)*6,w,18,KOYU,.6);Z.okucu(b.x+Math.cos(w)*6,b.y+Math.sin(w)*6,w,15,renk,1);}}
function alev(x,y,s,t){for(let i=0;i<5;i++){const p=(t*1.6+i*.21+x*.01)%1,w=s*(1-p)*.42;Z.nokta(x+Math.sin(t*6+i*2)*s*.12*(1+p),y-p*s*1.1,w,w*1.25,[1,.45+.4*(1-p),.12],.85*(1-p*.6));}for(let i=0;i<2;i++){const p=(t*.7+i*.5)%1;Z.nokta(x+p*14,y-s-p*50,8+p*14,8+p*12,[.22,.2,.2],.35*(1-p));}}
/* surdaki çatlak: hasar arttıkça uzar */
function catlak(i,v){if(v>=85||v<=0)return;const n=Math.ceil((85-v)/17),x=SX[i],C=[.12,.07,.04];for(let j=0;j<n;j++){let X=x-26+j*13,Y=566+(j*37%30);for(let q=0;q<5;q++){const a=X+((q*7+j*5)%3-1)*9+(j%2?3:-3),b=Y+16+((q+j)%3)*3;Z.cubuk(X,Y,a,b,4-q*.5,C,.85);X=a;Y=b;}Z.cubuk(x-22+j*12,484,x-26+j*12+((j%3)-1)*8,503,3,C,.8);}}
const KAL=[2,1.6,1.3,1.1];let kal=0,kilit=false;
function boyut(){DPR=Math.min(KAL[kal],window.devicePixelRatio||1);W=c.clientWidth||400;Y=c.clientHeight||800;c.width=Math.round(W*DPR);c.height=Math.round(Y*DPR);altPay=$('alt').offsetHeight;ustPay=$('ust').offsetHeight;sinir();}
const zMin=()=>Math.min(W/GW,(Y-altPay-ustPay)/900);
function sinir(){cam.z=cl(cam.z,Math.min(zMin(),W/GW),2.4);const w=W/cam.z,h=Y/cam.z,a=altPay/cam.z,u=ustPay/cam.z;cam.x=w>GW?(GW-w)/2:cl(cam.x,0,GW-w);const g=h-a-u;cam.y=g>GH?-u-(g-GH)/2:cl(cam.y,-u,GH-h+a);yerKoy();}
function kamera(){boyut();if(T.asama>1&&faz!=='gun'&&faz!=='olay'){/* saldırıdaki gibi geniş açı: bütün meydan görünür */const h=Y-altPay-ustPay;cam.z=Math.min(W/830,h/640);cam.x=(GW-W/cam.z)/2;cam.y=1275-(Y-altPay)/cam.z;sinir();return;}
 const od=faz==='olay'?OL.odak:T.asama>1&&faz!=='gun'?[430,975,700]:null;if(T.asama===1&&(faz==='canli'||faz==='diz')){const g=Y-altPay-ustPay;cam.z=Math.min(W/600,g/760);cam.x=430-W/cam.z/2;cam.y=Math.max(-ustPay/cam.z,(faz==='diz'?900:790)-(Y-altPay)/cam.z);sinir();return;}
 if(od){const h=Y-altPay-ustPay;cam.z=Math.min(W/od[2],h/(faz==='olay'?Math.min(620,od[2]*.95):560));cam.x=od[0]-W/cam.z/2;cam.y=od[1]-(ustPay+h/2)/cam.z;sinir();return;}cam.z=Math.min(W/GW,1.05);if(faz==='gun')cam.z=Math.min(cam.z,(Y-altPay-ustPay)/860);const g=(Y-altPay-ustPay)/cam.z;cam.x=(GW-W/cam.z)/2;cam.y=(faz==='huruc'?0:faz==='gun'?1160-g:Math.max(0,Math.min(180,1230-g)))-ustPay/cam.z;sinir();}
const dunyaya=(X,Y)=>({x:X/cam.z+cam.x,y:Y/cam.z+cam.y});
function ciz1(t,ar){if(!ATL&&hazir(SP))ATL=Z.atlasHazirla(SP);if(ATL&&!Z.var('b'))Z.yukle('b',ATL);if(hazir(AL)&&!Z.var('a'))Z.yukle('a',AL);if(hazir(HL)&&!Z.var('h'))Z.yukle('h',HL);const zk='z'+K.sehir,uk=zk,zi=RS[K.sehir];if(hazir(zi)&&!Z.var(zk))Z.yukle(zk,zi);
 Z.bas(cam.z,cam.x,cam.y,W,Y);if(Z.sec(zk))Z.kutu(0,0,GW,GH,0,0,1290,1949,1,1,1,1);const dv=T.duvar,gs=faz==='huruc'||faz==='gun'||faz==='olay';
 if(Z.sec(uk))dv.forEach((v,i)=>{if(v<=0)Z.kutu(SX[i]-50,445,100,262,0,2308,150,392,1,1,1,1);});
 if(!Z.sec('b')||!Z.var('a'))return Z.bitir();
 if(T.kapi<100){if(T.kapi<=0)alet('kapi4',430,690,88);else if(T.kapi<60)alet('kapi3',430,690,88);}if(T.kapiA>0&&T.kapi>0)Z.dolu(396,592,68,98,.06,.04,.03,.92);
 dv.forEach((v,i)=>catlak(i,v));
 if(faz==='gun'&&K.gun>0){const n=K.asama==='kamp'?6:3;for(let i=0;i<n;i++){alet(i===1?'otag':'cadir',[250,430,620,120,740,330][i],[70,80,75,100,110,45][i],i===1?100:74);}for(let i=0;i<14;i++){const x=70+i*57,y=K.asama==='kamp'?250+(i%3)*18:140+(i%3)*14;Z.golge(x,y,14,5,.3);kareCiz(Q.DUSMAN[K.dusman][i%4===3?'o':'p'],0,Math.floor(t*2+i)%4,x,y,62);}}
 if(faz==='huruc')[[150,70],[330,60],[530,55],[740,75]].forEach((p,i)=>{alet(i===1?'otag':'cadir',p[0],p[1],i===1?100:76);});
 if(faz==='huruc'){alet('ates',420,120,46);alev(420,96,22,t);}
 for(const o of T.OLU){if(o.y>488||o.ok)continue;kareCiz(o.ad,3,Math.min(3,o.t*6|0),o.x,o.y+4,TIP[o.rol].boy,false,o.t>.6?.5:1);}for(const o of T.OLU)if(o.ok&&o.y<488)Z.cubuk(o.x,o.y,o.x-Math.cos(o.a)*9,o.y-14,2.4,[.29,.19,.08],.8);
 const yer=u=>{u.X=u.ex==null?u.x:u.ex+(u.x-u.ex)*ar;u.Y=u.ey==null?u.y:u.ey+(u.y-u.ey)*ar;};const dis=[],ic=[];for(const L of [T.B,T.D])for(const u of L){if(u.gec>0)continue;yer(u);if(u.tir)u.Y=532-52*Math.min(1,u.tir.t/u.tir.d);(u.y<490||u.tir?dis:ic).push(u);}
 const Ds=dis.map(u=>({y:u.tir?487:u.Y,f:()=>askerCiz(u,t,u.X,u.Y,sec)}));
 T.ALET.forEach(m=>Ds.push({y:m.y,f:()=>{const o=m.can<=0,s=(m.at||0)>0?Math.sin(t*40)*2:0,W={mancinik:96,top:84,koc:132,kule:118}[m.tip],ad={mancinik:m.at>0?'manc_bos':'manc',top:'top',koc:'koc',kule:'kule'}[m.tip];Z.golge(m.x,m.y,W*.42,W*.1,.35);alet(ad,m.x+s,m.y+(m.tip==='koc'&&m.at>0?8:4),W,m.tip==='mancinik'&&m.x>430||m.tip==='top'&&m.x>430,1,m.hf>0?.35:0,o);if(o)alev(m.x,m.y-20,m.kul==null?46:0,t);else{if(m.yan>0)alev(m.x+14,m.y-18,30,t);if(m.can<m.can0)bar(m.x,m.y-W*.95,46,m.can/m.can0,[1,.6,.25]);}}}));
 T.MER.forEach(m=>Ds.push({y:486,f:()=>{const p=m.d==='tasi'?cl(m.t/1.6,0,1):1,k=m.d==='dus'?m.t/.9:0,x=m.x+(m.sal>0?Math.sin(t*50)*3:0);alet('merdiven',x+k*30,520+(1-p)*70+k*50,46,false,1-k*.7);if(m.d==='daya')bar(m.x,414,34,m.can,[1,.86,.4],4);}}));
 Ds.sort((a,b)=>a.y-b.y).forEach(d=>d.f());
 /* üst katman: burçlar ve mazgallar, gedik olan yer boş */if(Z.sec(uk)){let x=0;const g=dv.map((v,i)=>v<=0?i:-1).filter(i=>i>=0).sort((a,b)=>SX[a]-SX[b]);const p=(a,b)=>{if(b>a)Z.kutu(a,270.7,b-a,234.3,a*1.5,1951,(b-a)*1.5,351.5,1,1,1,1);};g.forEach(i=>{p(x,DX[i][0]);x=DX[i][1];});p(x,GW);Z.sec('b');}
 dv.forEach((v,i)=>{if(v>0&&(v<100||gs===false))bar(SX[i],674,56,v/100,rnk(v/100));});if(T.kapi>0&&faz!=='olay')bar(430,580,56,T.kapi/100,rnk(T.kapi/100));
 /* sancak ve meydan */alet('sandik',560,1205,70);{const X=430,Yy=1170;Z.golge(X,Yy,16,6,.4);Z.cubuk(X,Yy,X,Yy-120,7,[.2,.12,.06],1);Z.cubuk(X,Yy,X,Yy-120,4,[.6,.4,.2],1);for(let i=0;i<8;i++){const a=X+i*8,y=Yy-118+Math.sin(t*4-i*.7)*i*.6;Z.dolu(a,y,8.6,40,.09,.32+.02*Math.sin(t*4-i*.7),.68,1);Z.dolu(a,y,8.6,3,.9,.74,.38,1);Z.dolu(a,y+37,8.6,3,.9,.74,.38,1);}const my=Yy-98+Math.sin(t*4-2.4)*2;Z.nokta(X+32,my,10,10,[.95,.8,.42],1);Z.nokta(X+36,my-1,8,8,[.09,.32,.68],1);if(T.sancak>0){Z.halka(X,Yy,95,58,[1,.35,.25],.8);bar(X+14,Yy-136,90,T.sancak/100,[1,.35,.25],8);}}
 for(const o of T.OLU){if(o.y<=488)continue;if(o.ok){Z.cubuk(o.x,o.y,o.x-Math.cos(o.a)*9,o.y-14,2.4,[.29,.19,.08],.8);continue;}const b=TIP[o.rol].boy;if(o.ad==='d_k')continue;kareCiz(o.ad,3,Math.min(3,o.t*6|0),o.x,o.y+4,b,false,o.t>.6?.5:1);}
 if(faz==='diz')for(const r in T.EMIR)for(const P of T.EMIR[r].L)cizgi(P,RK[r],true,sec===r?4:2.5);
 T.kazan.forEach(k=>ic.push({Y:566,kz:k}));T.btop.forEach((k,i)=>ic.push({Y:567,bt:k,i}));if(faz!=='huruc')T.itop.forEach((k,i)=>ic.push({Y:k.y+4,bt:k,i:i+10}));ic.sort((a,b)=>a.Y-b.Y);
 for(const u of ic){if(u.kz){const k=u.kz;if(k.dok>0){alet('kazan_dok',k.x,540,64);for(let i=0;i<5;i++)Z.cubuk(k.x-18+i*9,478,k.x-18+i*9,498,4,[.2,.12,.05],.9);}else alet('kazan',k.x,540,60,false,k.dol>0?.75:1);if(k.dol>0)bar(k.x,476,40,1-k.dol/16,[1,.7,.3],4);else if(faz==='canli')Z.halka(k.x,538,34,12,[1,.72,.3],.55+.4*Math.sin(t*4));}
  else if(u.bt){const k=u.bt,bz=k.can!=null&&k.can<=0;alet('top',k.x,k.y+8+(k.at>0?5:0),u.i>9?84:66,u.i>9?u.i===11:u.i>1,1,0,bz);if(bz)alev(k.x,k.y-8,14,t);else if(k.can<100)bar(k.x,k.y+12,40,k.can/100,[.5,.8,1],4);if(k.dol>0)bar(k.x,k.y-(u.i>9?74:58),40,1-k.dol/(u.i>9?10:9),[1,.7,.3],4);else if(faz==='canli'&&!bz)Z.halka(k.x,k.y+6,36,13,AIM===u.i?BEYAZ:[1,.72,.3],AIM===u.i?1:.55+.4*Math.sin(t*4));}else askerCiz(u,t,u.X,u.Y,sec);}
 if(faz==='canli'&&T.asama===1)T.usta.forEach(u=>{const is=u.is&&!u.yur,h=u.is;Z.golge(u.x,u.y+4,20,7,.35);if(Z.sec('h')){[-13,13].forEach((d,i)=>{const w=54,y=u.y+6-(is?Math.abs(Math.sin(t*8+i))*4:u.yur?Math.abs(Math.sin(t*10+i))*3:0);Z.kutu(u.x+d-w/2,y-70,w,70,(is?1:2)*144+.5,200.5,143,187,1,1,1,1,0);});Z.sec('b');}if(is){const a=Math.sin(t*9)*.7;Z.cubuk(u.x+4,u.y-34,u.x+4+Math.cos(a-1)*22,u.y-34+Math.sin(a-1)*22,5,[.45,.28,.14],1);if(u.p>0)bar(u.x,u.y+14,60,u.p,[1,.85,.4],6);}});
 if(faz==='canli'&&T.evre!=='ic'&&T.usta.some(u=>!u.is)){dv.forEach((v,i)=>{if(v<60&&!T.usta.some(u=>u.is&&u.is.tip==='duvar'&&u.is.i===i))Z.halka(SX[i],640,34+Math.sin(t*5)*4,26,v<=0?[1,.35,.25]:[1,.82,.4],.9);});if(T.kapi<60&&!T.usta.some(u=>u.is&&u.is.tip==='kapi'))Z.halka(430,640,44+Math.sin(t*5)*4,40,[1,.35,.25],.9);}
 for(const o of T.AT){const p=Math.min(1,(o.t+(ar-1)/30)/o.d),x=o.x0+(o.x-o.x0)*p,y=o.y0+(o.y-o.y0)*p-Math.sin(p*Math.PI)*o.h;if(o.tip!=='btop'&&o.tip!=='itop'){Z.halka(o.x,o.y+4,20+22*(1-p),9+10*(1-p),[1,.3,.2],.9);}if(o.tip==='mancinik')alet('kaya',x,y+12,26);else Z.nokta(x,y,8,8,[.1,.1,.12],1);}
 for(const o of T.OK){const p=Math.min(1,(o.t+(ar-1)/30)/o.d);if(p<0)continue;const q=p-.05,f=p=>o.y0+(o.y1-o.y0)*p-Math.sin(p*Math.PI)*o.h,x=o.x0+(o.x1-o.x0)*p,y=f(p),a=o.x0+(o.x1-o.x0)*q,b=f(q),l=Math.hypot(x-a,y-b)||1,C=(x-a)/l,s=(y-b)/l;Z.cubuk(x-C*20,y-s*20,x,y,3,[.23,.15,.06],1);Z.cubuk(x-C*20,y-s*20,x-C*15,y-s*15,5,o.dost?[.87,.94,1]:[1,.83,.77],1);if(o.al)Z.nokta(x,y,6,6,[1,.6,.15],.95);}
 for(const f of T.FX){const k=Math.min(3,f.t/f.d*4|0);if(f.k==='toz')kareCiz('fx',1,k,f.x,f.y+8,64);else if(f.k==='patla'){kareCiz('fx',1,k,f.x,f.y+30,110);kareCiz('fx',2,k,f.x,f.y+34,84);}else if(f.k==='yag'){for(let i=0;i<14;i++){const a=i*2.4,r=f.t/f.d*60;Z.nokta(f.x+Math.cos(a)*r*(.4+i%3*.3),f.y-6-Math.abs(Math.sin(a))*r*.5,7,5,[.24,.14,.05],.9*(1-f.t/f.d));}}else kareCiz('fx',2,k,f.x,f.y+16,30);}
 if(faz==='canli'&&okv()){const u=T.B.find(u=>u.rol==='k'&&u.can>0),X=window.__ok62,o=K.okb;if(u&&u.X!=null&&Z.sec('b')){if(o.nis)X.menzil(Z,u.X,u.Y,o.men,t);if(u.yayT>0||o.nis)X.yayCiz(Z,u.X+(u.yon>0?8:-8),u.Y-50,u.yayT>0?u.yayA:-1.4,o.kun,!(u.yayT>0)&&u.okcd<=0);if(u.okcd>0&&u.dolT)X.dolum(Z,u.X,u.Y-98,1-u.okcd/u.dolT);}}
 if(ciz&&ciz.P.length>1){cizgi(ciz.P,RK[ciz.rol],false,5,ciz.tur==='yol');if(ciz.tur==='hat'&&ciz.rol!=='k')for(const p of T.yay([sade(ciz.P)],T.B.filter(u=>u.rol===ciz.rol).length,TIP[ciz.rol].ara))Z.nokta(p.x,p.y,9,5,RK[ciz.rol],.55);}
 if(faz==='huruc'){Z.dolu(cam.x-9,cam.y-9,W/cam.z+18,Y/cam.z+18,.02,.04,.14,.42);T.ALET.forEach(m=>{if(m.can<=0||m.yan>0)Z.golge(m.x,m.y-20,1,1,0);});}
 if(faz==='olay'&&OL){Z.dolu(cam.x-9,cam.y-9,W/cam.z+18,Y/cam.z+18,.02,.04,.14,OL.gece);OL.ciz(t);}
 Z.bitir();}

/* ================= DOKUNMA ================= */
const PT=new Map();let kay=null;const yerE=e=>{const r=c.getBoundingClientRect();return {X:e.clientX-r.left,Y:e.clientY-r.top};};
function sade(P){const o=[P[0]];for(const p of P)if(uzak(p,o[o.length-1])>9)o.push(p);const s=P[P.length-1];if(uzak(s,o[o.length-1])>2)o.push(s);return o;}
const boyu=P=>{let L=0;for(let i=1;i<P.length;i++)L+=uzak(P[i],P[i-1]);return L;};
function askerBul(q){let e=null,d=34/Math.min(1,cam.z);T.B.forEach(u=>{const m=Math.hypot(u.x-q.x,u.y-18-q.y);if(m<d){d=m;e=u;}});return e;}
let bas=null;
c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(x){}const p=yerE(e);PT.set(e.pointerId,p);if(PT.size===2){ciz=null;bas=null;const [a,b]=[...PT.values()];kay={z:cam.z,d:Math.hypot(a.X-b.X,a.Y-b.Y)||1,m:dunyaya((a.X+b.X)/2,(a.Y+b.Y)/2)};return;}if(PT.size>2)return;kay=null;bas={X:p.X,Y:p.Y,m:false};const q=dunyaya(p.X,p.Y);if(faz==='olay'){if(OL&&olSon==null)OL.bas(q);return;}if(faz!=='diz'&&faz!=='canli'&&faz!=='huruc')return;if(AIM>=0)return;
 if(faz==='canli'&&okv()&&K.okb.nis){const u=askerBul(q);if(u&&u.rol==='k')ciz={rol:'k',tur:'yol',P:[q],id:e.pointerId};return;}
 if(sec)ciz={rol:sec,tur:faz==='huruc'?'yol':'hat',P:[q],id:e.pointerId};else{const u=askerBul(q);if(u)ciz={rol:u.rol,tur:faz==='diz'?'hat':'yol',P:[q],id:e.pointerId};}});
c.addEventListener('pointermove',e=>{const o=PT.get(e.pointerId);if(!o)return;const p=yerE(e);if(faz==='olay'){PT.set(e.pointerId,p);if(OL&&OL.sur&&olSon==null&&PT.size===1)OL.sur(dunyaya(p.X,p.Y));return;}if(PT.size===2&&kay){PT.set(e.pointerId,p);const [a,b]=[...PT.values()];cam.z=cl(kay.z*Math.hypot(a.X-b.X,a.Y-b.Y)/kay.d,zMin(),2);cam.x=kay.m.x-(a.X+b.X)/2/cam.z;cam.y=kay.m.y-(a.Y+b.Y)/2/cam.z;sinir();return;}
 if(bas&&!bas.m){if(Math.hypot(p.X-bas.X,p.Y-bas.Y)<10)return;bas.m=true;}if(ciz&&ciz.id===e.pointerId){const q=dunyaya(p.X,p.Y),s=ciz.P[ciz.P.length-1];q.x=cl(q.x,26,GW-26);q.y=cl(q.y,14,GH-20);if(ciz.rol==='o'||faz==='diz')q.y=Math.max(q.y,508);if(uzak(q,s)>4)ciz.P.push(q);}else if(PT.size===1){cam.x-=(p.X-o.X)/cam.z;cam.y-=(p.Y-o.Y)/cam.z;sinir();}PT.set(e.pointerId,p);});
function birak(e){if(faz==='olay'){PT.delete(e.pointerId);kay=null;bas=null;if(OL&&OL.birak)OL.birak();return;}const p=PT.get(e.pointerId);PT.delete(e.pointerId);if(PT.size<2)kay=null;const C=ciz;if(C&&C.id===e.pointerId)ciz=null;if(e.type==='pointercancel'||!p||!bas){bas=null;return;}const dokun=!bas.m;bas=null;if(dokun)return dokunma(dunyaya(p.X,p.Y));if(!C)return;const P=sade(C.P);if(boyu(P)<14)return;
 if(C.tur==='yol'){T.emir('B',{k:'yol',rol:C.rol,P:P.map(q=>({x:Math.round(q.x),y:Math.round(q.y)}))});ses(C.rol==='s'||C.rol==='k'?'at':'boru',.5);}else hat(C.rol,[C.rol==='k'?[P[P.length-1]]:P]);}
c.addEventListener('pointerup',birak);c.addEventListener('pointercancel',birak);
function hat(r,L){L=L.map(P=>P.map(q=>({x:Math.round(q.x),y:Math.round(q.y)})));if(faz==='diz'&&T.asama>1){T.emir('B',{k:'hat',rol:r,L:L.map(P=>P.map(q=>({x:q.x,y:Math.max(905,q.y)})))});T.adim();}else if(faz==='diz'){T.hat(r,L.map(P=>P.map(q=>({x:q.x,y:Math.max(508,q.y)}))),true);}else{T.emir('B',{k:'hat',rol:r,L});ses(r==='s'?'at':'boru',.4);}}
function dokunma(q){if(faz==='canli'&&okv()&&K.okb.nis){const u=T.B.find(u=>u.rol==='k'),h=window.__ok62.hedef(K.okb,u,q,T.D,cam.z,v=>!(v.gec>0));if(h.err)return yazi(h.err);if(u.okcd>0)return yazi(K.okb.kun?'Yay kuruluyor':'Yay geriliyor');T.emir('B',{k:'benok',no:h.v.no});ipucu();return;}if(faz==='canli'){
  if(AIM>9){if(q.y>695)T.emir('B',{k:'itop',i:AIM-10,x:Math.round(q.x),y:Math.round(q.y)});AIM=-1;ipucu();return;}
  if(AIM>=0){if(q.y<488){T.emir('B',{k:'btop',i:AIM,x:Math.round(q.x),y:Math.round(q.y)});AIM=-1;}else AIM=-1;ipucu();return;}
  const m=T.MER.filter(m=>m.d==='daya'&&Math.abs(m.x-q.x)<34&&q.y>390&&q.y<498).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];if(m){T.emir('B',{k:'it',no:m.no});return;}
  const b=T.btop.findIndex(k=>Math.abs(k.x-q.x)<46&&q.y>470&&q.y<575);if(b>=0){if(T.btop[b].can<=0){T.emir('B',{k:'usta',tip:'btop',i:b});return yazi('Duvarcılar topa gidiyor');}if(T.btop[b].dol>0)return yazi('Top dolduruluyor');AIM=b;ipucu();return;}
  const it=T.itop.findIndex(k=>Math.abs(k.x-q.x)<52&&Math.abs(k.y-20-q.y)<52);if(it>=0){if(T.itop[it].dol>0)return yazi('Top dolduruluyor');AIM=10+it;ipucu();return;}
  if(T.usta.length&&q.y>562&&q.y<735){const d=T.duvar.findIndex((v,i)=>v<100&&Math.abs(SX[i]-q.x)<44),kp=T.kapi<100&&Math.abs(q.x-430)<56;if(kp||d>=0){T.emir('B',kp?{k:'usta',tip:'kapi',i:0}:{k:'usta',tip:'duvar',i:d});ses('kalkan',.3);yazi('Duvarcılar yola çıktı');return;}}
  const k=T.kazan.findIndex(k=>Math.abs(k.x-q.x)<40&&q.y>495&&q.y<575);if(k>=0){if(T.kazan[k].dol>0)return yazi('Yağ yeniden kaynıyor');T.emir('B',{k:'kazan',i:k});return;}}
 /* dışarı dokununca en yakın dolu top ateş eder */if(faz==='canli'&&q.y<470&&T.btop.length&&!T.B.some(u=>u.y<490&&Math.hypot(u.x-q.x,u.y-18-q.y)<34)){const L=T.btop.map((b,i)=>[b,i]).filter(z=>z[0].dol<=0&&z[0].can>0&&!z[0].yo).sort((a,b)=>Math.abs(a[0].x-q.x)-Math.abs(b[0].x-q.x));if(!L.length)return yazi('Toplar dolduruluyor');T.emir('B',{k:'btop',i:L[0][1],x:Math.round(q.x),y:Math.round(q.y)});return;}
 if(faz==='canli'||faz==='diz'||faz==='huruc'){const u=askerBul(q);if(u){sec=sec===u.rol&&faz!=='diz'?null:u.rol;altKur();}}}
/* 2. aşamanın hazır emirleri */
function icEmir(h){const m=(r,v)=>T.emir('B',{k:'mod',rol:r,mod:v});if(h==='hepsi'){['p','o','s','k'].forEach(r=>r!=='o'&&m(r,'hucum'));ses('kalabalik_hucum',.4);yazi('Hücum!');}
 else if(h==='huc'){m(sec,T.EMIR[sec].mod==='hucum'?'tut':'hucum');setTimeout(altKur,120);}else if(h==='geri')hat(sec,[[{x:270,y:sec==='o'?1130:1080},{x:590,y:sec==='o'?1130:1080}]]);
 else{const x=h==='sol'?200:660,d=T.D.reduce((a,u)=>({x:a.x+u.x/T.D.length,y:a.y+u.y/T.D.length}),{x:0,y:0});T.emir('B',{k:'yol',rol:sec,P:[{x,y:1060},{x,y:Math.max(730,Math.round(d.y-60))},{x:Math.round(d.x),y:Math.max(730,Math.round(d.y-50))}]});ses('at',.5);}}
const HAZIR={p:{sur:()=>[[{x:90,y:540},{x:330,y:540}],[{x:530,y:540},{x:770,y:540}]],kapi:()=>[[{x:310,y:790},{x:550,y:790}]],sancak:()=>[[{x:310,y:1090},{x:550,y:1090}]]},o:{sur:()=>[[{x:70,y:516},{x:790,y:516}]],sancak:()=>[[{x:300,y:1140},{x:560,y:1140}]]},s:{kapi:()=>[[{x:280,y:860},{x:580,y:860}]],sancak:()=>[[{x:270,y:1040},{x:590,y:1040}]]},k:{kapi:()=>[[{x:430,y:880}]],sancak:()=>[[{x:430,y:1130}]]}};
function emirDug(k){const h=k.slice(2);if(k[0]==='b'){if(h==='sur'){hat('p',HAZIR.p.sur());hat('o',HAZIR.o.sur());yazi('Herkes sura!');}else{['p','o','s','k'].forEach(r=>hat(r,HAZIR[r].sancak()));yazi('Sancağın çevresine çekiliyorlar');}return;}
 if(h==='gedik'){const L=T.duvar.map((v,i)=>v<=0?i:-1).filter(i=>i>=0).map(i=>[{x:Math.max(130,SX[i]-60),y:750},{x:Math.min(730,SX[i]+60),y:750}]);if(L.length)hat('p',L);return;}
 if(h==='cik'){const m=T.ALET.filter(m=>m.can>0).sort((a,b)=>({mancinik:1,top:0,koc:3,kule:2}[a.tip]-{mancinik:1,top:0,koc:3,kule:2}[b.tip]))[0];if(!m)return;T.emir('B',{k:'yol',rol:sec,P:[{x:430,y:700},{x:430,y:440},{x:m.x,y:m.y+30}]});ses('at',.6);yazi(ALETAD[m.tip]+' için dışarı çıkıyorlar');return;}
 hat(sec,HAZIR[sec][h]());}
KOK.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||!K||b.disabled)return;if(b.dataset.e!=='bit50'||faz==='son')ses('tik');if(b.dataset.kp){KP.sec=+b.dataset.kp;return kapiciCiz();}if(b.dataset.iz){KP.acik[KP.sec][+b.dataset.iz]=1;KP.hak--;ses('kalkan',.2);return kapiciCiz();}if(b.dataset.y){const k=b.dataset.y,i=ekip.indexOf(k);if(i>=0)ekip.splice(i,1);else if(ekip.length<Q.EKIP)ekip.push(k);else{ogr.y='Üç ekibin de görevde. Önce birini geri al.';altKur();return;}ogr.y=YER[k]+': '+YERNE[k];ses('kalkan',.3);yerler();altKur();return;}
 if(b.dataset.r!=null){if(K.okb)K.okb.nis=0;okYaz();sec=b.dataset.r||null;AIM=-1;altKur();return;}const k=b.dataset.e||(b.dataset.ol?'ol':'');if(!k)return;
 if(k==='benok'){if(K.okb){K.okb.nis=K.okb.nis?0:1;AIM=-1;sec=null;okYaz();altKur();}return;}
 if(b.dataset.ol){OG=b.dataset.ol;olayAc();}else if(k==='gece'){ogr.y='';gece();}else if(k.startsWith('s-'))siraYap(k.slice(2));else if(k==='sucla'){const ok=KP.sec===KP.s;ses(ok?'kalabalik_zafer':'yenilgi',.4);coz(ok);}else if(k==='pusu'){const x=T.D.filter(u=>u.y<488);T.emir('B',{k:'pusu',yan:x.length&&x.reduce((a,u)=>a+u.x,0)/x.length>430?1:0});}else if(k[0]==='i'&&k[1]==='-')icEmir(k.slice(2));else if(k==='sabah')gunAc();else if(k==='savas')elci();else if(k==='gec'){Q.kampKur(K);K.elci=1;elci();}else if(k==='red'||k==='oyala'){Q.elciYanit(K,k==='oyala');dizil();}else if(k==='huruc')panel(`<h2>Gece hurucu</h2><p>${gr(K.sav.s)} süvari ve sen gizlice çıkarsınız. Alete yaklaşınca yakarsınız. Nöbetçiler uyanmadan bitirip kapıya dön.</p><button class="ana" data-e="hbas">Çıkalım</button><button data-e="kapat">Vazgeç</button>`);
 else if(k==='hbas')hurucBasla();else if(k==='dizil')dizil();else if(k==='basla')basla();else if(k==='oneri'&&T.asama>1){T.icDiz();}else if(k==='oneri'){T=Q.Savas(K,'hucum');altKur();}
 else if(k==='don'){['s','k'].forEach(r=>T.emir('B',{k:'hat',rol:r,L:HAZIR[r].kapi()}));ses('boru',.5);yazi('Şehre dönüyorlar');}else if(k==='ates'){T.emir('B',{k:'ates'});}else if(/^[hb]-/.test(k))emirDug(k);
 else if(k==='don50'){if(faz==='gun'){sakla();kapat();try{kaydet();}catch(x){}render();}else panel('<h2>Şehri bırak</h2><p>Savunmayı bırakırsan şehir düşmanın olur. Kalan askerin seninle çekilir.</p><button class="ana" data-e="kapat">Savaşa devam</button><button data-e="birak50">Şehri bırak</button>');}else if(k==='birak50'){T.birak=1;T.sonuc='yenilgi';bitti();}else if(k==='bit50'){kapat();render();}else if(k==='kapat'){if(faz==='son')bittiGeri();else panelKapat();}
 else if(k==='dur'){dur=!dur;b.textContent=dur?'Devam':'Durdur';b.classList.toggle('on',dur);donDug();}else if(k==='hiz'){hizX=hizX===1?2:1;b.textContent=hizX+'x';}});
/* parmak basılıyken düğmeler yeniden çizilirse tarayıcı dokunuşu yutar (asker düştükçe olur): parmak kalkınca aynı düğmenin yenisine basılmış sayılır */
{let B=null;KOK.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');B=b&&{b,x:e.clientX,y:e.clientY,s:[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join('')};},true);
document.addEventListener('pointerup',e=>{const d=B;B=null;if(!d||d.b.isConnected||!d.s||!KOK.isConnected||Math.hypot(e.clientX-d.x,e.clientY-d.y)>24)return;const b=KOK.querySelector('button'+d.s);if(b&&!b.disabled&&b.offsetParent)b.click();},true);}
function bittiGeri(){if(T.tur==='huruc')gunAc();else bitti();}

/* ================= DÖNGÜ ================= */
let on=0,sirada=0,fn=0,ft=0,yavas=0,st='';const KARE=1000/60,ADIM=1/30;
function dongu(ms){if(!acik||U3&&!DIS){donuyor=false;return;}requestAnimationFrame(dongu);if(Z.gl.isContextLost())return;if(ms<sirada-2)return;sirada=Math.max(sirada+KARE,ms-KARE);const dt=Math.min(.1,(ms-on)/1000||.016);on=ms;fn++;
 if(ms-ft>=500){const f=ft?fn*1000/(ms-ft):60;ft=ms;fn=0;$('fps').textContent=Math.min(60,Math.round(f))+' FPS';if(kilit||!Z.var('b'))yavas=0;else if(f<54&&!document.hidden){if(++yavas>=3&&kal===KAL.length-1){if(yavas>=6){if(f>27&&f<33){kal=0;boyut();}kilit=true;}}else if(yavas>=3){do kal++;while(kal<KAL.length-1&&KAL[kal]>=(window.devicePixelRatio||1));yavas=0;boyut();}}else yavas=0;}
 if(faz==='olay'&&OL){if(olSon==null){OL.adim(Math.min(dt,.05));const d=$('od'),k=OL.kalan();if(d&&d.textContent!==OL.durum())d.textContent=OL.durum();const o=$('ob');if(o){o.style.visibility=k==null?'hidden':'visible';o.firstChild.style.width=(k||0)*100+'%';}}else if((olBit-=dt)<=0&&$('panel').hidden)coz(olSon);}
 const akar=(faz==='canli'||faz==='huruc')&&!dur&&$('panel').hidden;if(akar){biriken=Math.min(biriken+dt*hizX*(ciz&&ciz.P.length>2?.3:1),ADIM*4);while(biriken>=ADIM&&!T.sonuc){T.adim();biriken-=ADIM;}T.haber.splice(0).forEach(h=>h.ses?ses(h.ses,h.v,h.a):yazi(h.s,h.b));if(K.okb&&K.okb.n!==K.okb.yz){K.okb.yz=K.okb.n;window.__ok62.esit(K.okb);okYaz();}if(T.dizBekle&&faz==='canli'){if(K.okb)K.okb.nis=0;ikinci();return;}say();const k=[sec,T.asama,T.evre,Math.ceil(T.pusD),T.B.length,Math.ceil(T.atesD),T.duvar.filter(v=>v<=0).length,T.ALET.filter(m=>m.can>0).length,T.t>30].join();if(k!==st){st=k;altKur();}if(T.sonuc){if((bitis+=dt)>1){bitis=0;bitti();}}}
 ciz1(ms/1000,akar?cl(biriken/ADIM,0,1):1);}
addEventListener('resize',()=>{if(!acik)return;boyut();if(faz==='gun'||faz==='olay')kamera();});

/* ================= OYUNA BAĞLANTI ================= */
const SINIF={piyade:'p',okcu:'o',suvari:'s'},PAY={p:.52,o:.34,s:.14},ROL=['p','o','s'];
const dostKs=()=>{try{const v=S.vs227&&S.vs227.ks;return v&&v.ic?v:null;}catch(e){return null;}};
/* savunulacak kuşatma: önce kendi şehrin, yoksa içine girdiğin dost şehir */
function bul(c){const M=S.mulk&&S.mulk[c];if(M&&M.kusat)return {tip:'mulk',c,q:M.kusat,k:M.kusat.k,bit:M.kusat.bit,t:M.kusat.t};const d=dostKs();if(d&&d.c===c&&!(S.mulk&&S.mulk[c]))return {tip:'dost',c,q:d,k:d.k,bit:d.bit,t:d.guc};return null;}
const sehirde=c=>S.sehir===c&&S.mod==='sehir'&&!S.aktif;
const garOku=()=>H.tip==='mulk'?S.mulk[H.c].garnizon||0:H.q.gar50==null?(H.q.gar50=Math.round((90+((CITY_EK[H.c]||{}).b||2)*80)/1.6+(H.q.yardim||0))):H.q.gar50;
const garYaz=n=>{if(H.tip==='mulk')S.mulk[H.c].garnizon=n;else H.q.gar50=n;};
/* garnizon da piyade, okçu, süvari diye bölünür; toplam hep aynı kalır */
function garBol(G){const s=Math.round(G*PAY.s),o=Math.round(G*PAY.o);return {p:G-o-s,o,s};}
function orduBol(){const g={p:0,o:0,s:0};for(const t in S.ordu){const a=ASKERLER[t],r=a&&SINIF[a.sinif];if(r)g[r]+=S.ordu[t];}return g;}
const bec=k=>{try{return S.beceri[k]||0;}catch(e){return 0;}};
/* kendi şehrinde saldırı bir güç puanıdır (kişi = 1,5 katı); dost şehirde ekranda zaten kişi yazar */const kat=()=>H.tip==='dost'?1:1.5;
let YZ={p:0,o:0,s:0};/* kayıpları yazılmış figürler: kalan sayı */
function kurK(){const v=H.q.sv50,G=garBol(garOku()),O=orduBol(),D=ROL.reduce((a,r)=>a+G[r]+O[r],0),BC=window.__bcSavun?window.__bcSavun():{kal:1,az:1,moral:0,duvar:1},A=Math.max(8,v?v.A:Math.round(H.t*kat()*BC.az)),D0=Math.max(D,v?v.D0:D),per=Math.max(1,D/100,A/300),sav={};
 ROL.forEach(r=>sav[r]=Math.round((G[r]+O[r])/per));if(sav.p+sav.o+sav.s<4)sav.p+=4-(sav.p+sav.o+sav.s);
 let guc=D,moral=70,duvar=100;try{if(H.tip==='mulk'){const M=S.mulk[H.c];guc=mulkSavunma(H.c)*(1+(H.q.ek||0));moral=cl(42+(M.huzur||50)*.4,35,85);duvar=cl(100+8*krlYp(H.c,'sur')-(M.zayif?15:0),80,130);}else guc=window.__vs227f.savunma(H.q);}catch(e){}moral=cl(moral+BC.moral,35,95);duvar=cl(duvar*BC.duvar,80,130);
 const b=(CITY_EK[H.c]||{}).b||2,gece=cl(H.bit-S.gun,0,Q.GECE);let kul='osm';try{kul=CITY_EK[H.c].kul;}catch(e){}
 const a={tohum:v?v.tohum:(Math.random()*4294967296)>>>0,sehir:['kahire','sam','kudus','bagdat'].includes(H.c)?'lib':{osm:'osm',ven:'ita',ita:'ita',mos:'rus',kir:'dog',saf:'dog'}[kul]||'avr',med:kul,dusman:H.k,z:b>=3?.8:.5,per,sav,moral,duvar,kalite:cl(guc/Math.max(1,D)/1.7*kat()/1.5*(1+bec('taktik')/2500),H.tip==='dost'?.55:.7,1.7)*BC.kal,bc:BC,sen:cl(.8+kisiselGuc()/600,.8,1.9),sald:Math.max(6,Math.round(A/per)),gun:Q.GECE+1-gece,savas:gece<1};
 K=Q.Gun(a);if(v){for(const k in v.K)K[k]=JSON.parse(JSON.stringify(v.K[k]));K.R=Q.zar(v.r);const g=Math.min(Q.GECE,Math.max(v.K.gun,a.gun));if(!K.hucum){if(gece<1)Q.kampKur(K);else if(g!==K.gun){K.gun=g;Q.planla(K);}}}
 K.ilk=Math.max(4,Math.round(D0/per));K.sald0=Math.max(K.sald,Math.round((v?v.A0:A)/per));H.A0=v?v.A0:A;H.D0=D0;ROL.forEach(r=>YZ[r]=K.sav[r]);}
/* kuşatmanın hâli kayda yazılır: çıkıp yeniden girince kaldığı geceden sürer */
function sakla(){if(!H||!H.q)return;const o={};for(const k in K)if(!['R','ayar','sav','per','kalite','bc','sen','ilk','sald','sald0','sehir','dusman','z'].includes(k)&&typeof K[k]!=='function')o[k]=K[k];const A=Math.round(K.sald*K.per);H.q.sv50={K:JSON.parse(JSON.stringify(o)),r:K.R.al(),tohum:K.ayar.tohum,A,A0:H.A0,D0:H.D0};
 if(H.tip==='mulk')H.q.t=Math.max(10,Math.round(A/1.5));else H.q.guc=Math.max(40,A);if(K.hucum)H.q.son50=1;}
/* düşen figürler gerçek askere çevrilir; ordu ve garnizon payınca kaybeder */
function dusur(r,n,kurtar){const o0=orduSay(),O=orduBol(),G=garBol(garOku());let olen=0,kurt=0,gd=0;for(let i=0;i<n;i++){const a=O[r],g=G[r];if(a+g<=0)break;const y=Math.random()<kurtar;if(Math.random()*(a+g)<g){G[r]--;if(y)kurt++;else{gd++;olen++;}continue;}O[r]--;if(y){kurt++;continue;}olen++;let q=Math.random()*(a);for(const t in S.ordu){if(!ASKERLER[t]||SINIF[ASKERLER[t].sinif]!==r)continue;q-=S.ordu[t];if(q<0){if(--S.ordu[t]<=0)delete S.ordu[t];break;}}}
 if(gd)garYaz(Math.max(H.tip==='mulk'?Math.min(10,garOku()):0,garOku()-gd));vasKayip(o0,o0-orduSay());return {olen,kurt};}
function kayipYaz(kalan,kurtar){const o={olen:0,kurt:0};const k=kalan||K.sav;ROL.forEach(r=>{const n=YZ[r]-k[r];if(n<=0)return;YZ[r]=k[r];const x=dusur(r,Math.round(n*K.per),1-(1-(kurtar||0))*(window.__bcKayip?window.__bcKayip():1));o.olen+=x.olen;o.kurt+=x.kurt;});return o;}
/* her gece oyunda bir gün geçer; bu sırada kuşatma kalkarsa ekran kapanır */
function gunGec(){kayipYaz();sakla();const son=H.q;try{gunIsle();}catch(e){if(window.console)console.error('savunma gun',e);}const y=S.olum?null:bul(H.c);if(y&&y.q===son){H.bit=y.bit;H.t=y.t;/* gün içinde kaçan ya da gelen asker de sayılsın */const G=garBol(garOku()),O=orduBol();ROL.forEach(r=>YZ[r]=K.sav[r]=Math.round((G[r]+O[r])/K.per));sakla();try{kaydet();}catch(e){}return true;}kapat();try{kaydet();}catch(e){}render();return false;}
function sonucla(z){const say=r=>T.B.filter(u=>u.rol===r&&!u.ek).length,kalan={};ROL.forEach(r=>kalan[r]=Math.min(YZ[r],say(r)));const hek=Math.min(.4,(bec('hekimlik')+(typeof yoldasEf==='function'?yoldasEf('hekimlik'):0))/1000);
 const x=kayipYaz(kalan,(z?.45:.25)+hek*.6),r={olen:x.olen,kurt:x.kurt,kirilan:gr(T.ist.kirilan),m:''},c=H.c,k=H.k,ad=CITIES[c].ad;
 try{kazan('taktik',8);kazan('dovus',4);if(YZ.o>0)kazan('okculuk',6);if(x.kurt)kazan('hekimlik',4);}catch(e){}S.asker.moral=cl(S.asker.moral+(z?8:-15),0,100);if(window.__bcSavunSon)window.__bcSavunSon(z);
 if(H.tip==='mulk'){const M=S.mulk[c],X=diplo(k);r.kalan=garOku()+orduSay();const s=Math.round(mulkSavunma(c)),t=H.q.t;M.kusat=null;
  if(z){X.skor=Math.min(100,X.skor+8);X.dinlen=S.gun+21;M.huzur=cl((M.huzur||50)+5,0,100);try{itibarEkle(40);}catch(e){}krlHaber(`🛡 ${KUL_AD[k]} ordusu ${ekle(ad,'yi')} kuşattı; savunmayı sen yönettin ve püskürttün.`);}
  else{X.skor=Math.max(-100,X.skor-15);X.dinlen=S.gun+28;M.eski=k;r.kalan=orduSay();mulkKaybet(c,'saldiri',s,t);}}
 else{r.kalan=garOku()+orduSay();if(!z)r.kalan=orduSay();delete H.q.sv50;try{r.m=window.__vs227f.ksBitir(z)||'';}catch(e){}r.m=r.m.replace(/^[^\p{L}]+/u,'');}
 try{kaydet();}catch(e){}return r;}
function tema(){let R=null;try{R=window.__krallik.simdi();}catch(e){}const y=KOK.style;if(R){y.setProperty('--g',R.g);y.setProperty('--p',R.p1);y.setProperty('--m',R.m);y.setProperty('--mk',R.mk);y.setProperty('--y',R.y);y.setProperty('--s',R.s);y.setProperty('--f',R.f||'Georgia');}if(!y.getPropertyValue('--b'))y.setProperty('--b','url('+window.__tvIMG.b+')');}
function kapat(){acik=false;if(U3&&window.__k3b)window.__k3b.savBitti();U3=false;DIS=null;H=null;KOK.remove();document.body.classList.remove('sv50');panelKapat();}
function ac(c){const h=bul(c);if(!h||!sehirde(c)||acik||!hazirMi())return false;H=h;const ilk=!h.q.sv50;kurK();acik=true;if(window.__k3b&&window.__k3b.var()){U3=true;ekip=[];document.body.classList.add('sv50');gorsel();tema();U3A.ilk=ilk;sakla();return window.__k3b.sav(U3A);}return ac2(ilk);}
function ac2(ilk){ekip=[];OL=null;OG=null;olSon=null;bitis=0;biriken=0;st='';hizX=1;ogr={};PT.clear();ciz=null;gorsel();tema();document.body.appendChild(KOK);document.body.classList.add('sv50');$('hiz').textContent='1x';$('yazi').className='';$('yazi').textContent='';on=0;ft=0;sirada=0;
 sakla();if(K.hucum)dizil();else gunAc();
 if(ilk||K.hucum)panel(`<h2>${K.hucum?'Hücum günü':'Şehir kuşatıldı'}</h2><p>${AD()} ordusu ${SA()} önünde. ${H.tip==='dost'?'Şehrin beyi savunmayı sana bıraktı.':'Savunma senin elinde.'}</p><dl style="grid-template-columns:1fr 1fr"><div><dt>Savunan</dt><dd>${garOku()+orduSay()}</dd></div><div><dt>Kuşatan</dt><dd>${gr(K.sald)}</dd></div></dl><p>${K.hucum?'Düşman bugün saldırıyor. Askerini surlara diz.':'Geceleri gizli işler çevirecekler, sen karşılık vereceksin. Sonra büyük hücum gelecek.'}</p><button class="ana" data-e="kapat">${K.hucum?'Askerini diz':'Savunmanın başına geç'}</button>`);
 if(!donuyor){donuyor=true;requestAnimationFrame(dongu);}return true;}
const bosMu=()=>S&&S.ekran==='oyun'&&!S.savas&&!S.duello&&!S.kusatma&&!S.son&&!S.konusma&&!S.enc&&!S.hikayeKart&&!S.olum&&!S.esirSecim&&!S.olay161;
/* aynı anda tek pencere: açık bir bildirim penceresi varken savaş kendiliğinden açılmaz, o kapanınca açılır */
const pencere=()=>[...document.body.children].some(e=>{if(e===KOK||e.id==='app'||!e.offsetHeight||e.offsetHeight<innerHeight*.8)return false;const g=getComputedStyle(e);return g.position==='fixed'&&g.pointerEvents!=='none'&&+g.zIndex>=9000;});
/* son gün oyuncu şehirdeyse sonuç zarla değil bu savaşla belirlenir */
const _kc=krlKusatCoz;krlKusatCoz=function(c,iptal){const q=S.mulk&&S.mulk[c]&&S.mulk[c].kusat;if(!iptal&&q&&sehirde(c)&&hazirMi()){q.son50=1;return;}return _kc.apply(this,arguments);};
/* dost şehrin son hücumu (oyun_23 çağırır) */
const dostSon=q=>{if(!sehirde(q.c)||!hazirMi())return false;q.son50=1;return true;};
const _r=render;render=function(){const x=_r.apply(this,arguments);if(acik)return x;try{if(S&&S.svn219!==undefined)delete S.svn219;if(!bosMu()||!sehirde(S.sehir))return x;const h=bul(S.sehir);if(!h)return x;
  if((h.q.son50||S.gun>=h.bit)&&!pencere()&&ac(S.sehir))return x;const app=document.getElementById('app'),w=app&&!S.panel&&(UI.sekme||'harita')==='harita'&&app.querySelector('.win');
  if(!w||app.querySelector('.sv50gir')||!hazirMi())return x;/* yer kaplamaz: şehir resminin altına biner */const resim=[...w.children].find(e=>e.tagName==='svg'||e.tagName==='IMG'||e.tagName==='CANVAS'),vs=app.querySelector('.vs2k'),dg=t=>`<button class="sv50gir" data-sv50="1">${t}</button>`;
  if(vs&&h.tip==='dost'){vs.querySelector('.r').insertAdjacentHTML('afterbegin',dg('Savunmayı yönet'));return x;}
  const ic=`<div class="sv50yer">${dg(`${CITIES[h.c].ad} kuşatma altında<small>Hücuma ${Math.max(0,h.bit-S.gun)} gün · savunmanın başına geç</small>`)}</div>`;if(resim)resim.insertAdjacentHTML('afterend',ic);else w.insertAdjacentHTML('beforeend',ic);}catch(e){if(window.console)console.error('savunma',e);if(acik)kapat();}return x;};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sv50]');if(!b)return;e.preventDefault();e.stopPropagation();ses('tik');ac(S.sehir);},true);
const css=document.createElement('style');css.textContent=`#savun50{position:fixed;inset:0;z-index:9000;color-scheme:dark;--g:#0a2148;--p:#12305f;--m:#e6bd62;--mk:#8f6a26;--y:#f4efe2;--s:#a9c3d9;--a:#c63c23;--f:Georgia;background:var(--g);color:var(--y);font:15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;user-select:none;-webkit-user-select:none;overflow:hidden}
body.sv50 #app,body.sv50 #nav,body.sv50 #topbar{visibility:hidden}
#savun50 *{box-sizing:border-box;min-width:0}
#savun50 [hidden]{display:none!important}
#savun50 #sv_alt,#savun50 #sv_ust{opacity:.985}/* bazı tarayıcılar alttaki panel kadar yeri üstten siyah bırakıyordu */
#savun50 button{font:inherit;color:var(--y);background:var(--p);border:1px solid color-mix(in srgb,var(--m) 55%,transparent);border-radius:10px;min-height:44px;padding:4px 8px;font-weight:600;touch-action:manipulation;cursor:pointer;margin:0;box-shadow:none;text-shadow:none;width:auto}
#savun50 button:disabled{opacity:.42}
#savun50 button:focus-visible,#savun50 input:focus-visible+span{outline:3px solid #fff;outline-offset:1px}
#savun50 button.on{background:var(--m);color:#1b1405;border-color:#fff1c4}
#savun50 button.ana{background:var(--a);border:1.5px solid var(--m);color:#fff;font-weight:800}
#savun50 h2{font:400 32px/1.05 var(--f),Georgia,serif;color:var(--m);margin:0 0 12px;text-align:center;background:none;border:0}
#savun50 p{color:inherit}
#savun50 #sv_sahne{position:fixed;inset:0}
#savun50 #sv_alan{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
#savun50 #sv_ust{position:absolute;inset:0 0 auto;padding:calc(env(safe-area-inset-top,0px) + 6px) 10px 8px;background:var(--g);border-bottom:2px solid var(--mk)}
#savun50 .svx_kuv{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center}
#savun50 .svx_kuv>div:last-child{text-align:right}
#savun50 .svx_kuv b{font-size:20px;font-variant-numeric:tabular-nums}
#savun50 .svx_kuv span{font-size:13px;color:var(--s)}
#savun50 .svx_bar{display:block;height:6px;border-radius:3px;background:#061630;overflow:hidden;margin-top:3px}
#savun50 .svx_bar i{display:block;height:100%;background:#4a9be8}
#savun50 .svx_kuv>div:last-child .svx_bar i{background:#e2563b;margin-left:auto}
#savun50 #sv_dal{font:400 21px/1 var(--f),Georgia,serif;color:var(--m);white-space:nowrap;text-align:center}
#savun50 #sv_dort{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:4px}
#savun50 #sv_dort small{font-size:13px;color:var(--s);display:block;line-height:1.1}
#savun50 #sv_dort b{font-size:17px;line-height:1.2}
#savun50 #sv_gb{text-align:center;font:400 22px/1.1 var(--f),Georgia,serif;color:var(--m)}
#savun50 #sv_yan{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 66px);display:flex;gap:6px}
#savun50 #sv_yan button{font-size:13px;min-height:44px;padding:2px 10px;background:color-mix(in srgb,var(--g) 88%,transparent)}
#savun50 #sv_fps{position:absolute;left:8px;top:calc(env(safe-area-inset-top,0px) + 70px);background:color-mix(in srgb,var(--g) 80%,transparent);border-radius:7px;padding:2px 8px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;pointer-events:none}
#savun50.gun #sv_fps{display:none}
#savun50.gun #sv_yan{top:calc(env(safe-area-inset-top,0px) + 92px)}
#savun50 #sv_alt{position:absolute;inset:auto 0 0;padding:8px 8px calc(env(safe-area-inset-bottom,0px) + 8px);background:var(--g);border-top:2px solid var(--mk);display:grid;gap:7px}
#savun50 #sv_ipucu{position:absolute;left:0;right:0;bottom:100%;margin:0 auto 8px;width:max-content;max-width:94%;background:color-mix(in srgb,var(--g) 90%,transparent);border-radius:9px;padding:5px 11px;font-size:14px;text-align:center;pointer-events:none}
#savun50 #sv_ipucu:empty{display:none}
#savun50 #sv_emir{display:grid;gap:6px;grid-auto-flow:column;grid-auto-columns:1fr}
#savun50 #sv_emir button{font-size:14px;line-height:1.15}
#savun50 #sv_emir small{display:block;font-size:12px;font-weight:500;opacity:.9}
#savun50 #sv_kart{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
#savun50 #sv_kart button{padding:3px 1px;min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;line-height:1.15}
#savun50 #sv_kart b{font-size:13px}
#savun50 #sv_kart small{font-size:12px;font-weight:500;opacity:.85}
#savun50 #sv_kart i{width:40px;height:36px;background:var(--b) 0 0/640px 480px no-repeat}
#savun50 #sv_kart .r-p{background-position:0 -1px}
#savun50 #sv_kart .r-o{background-position:-160px -1px}
#savun50 #sv_kart .r-s{background-position:-320px -1px}
#savun50 #sv_kart .r-k{background-position:-480px -1px}
#savun50 #sv_kart .r-h{background:none;position:relative}
#savun50 #sv_kart .r-h::before,#savun50 #sv_kart .r-h::after{content:"";position:absolute;background:currentColor;border-radius:2px}
#savun50 #sv_kart .r-h::before{left:19px;top:5px;width:3px;height:26px}
#savun50 #sv_kart .r-h::after{left:7px;top:16px;width:26px;height:3px}
#savun50 #sv_haber{margin:0;font-size:15px;text-align:center;line-height:1.3}
#savun50 #sv_haber b{color:var(--m)}
#savun50 #sv_haber.k{color:#ffb3a0}
#savun50 #sv_gd{display:grid;grid-template-columns:1fr 1.35fr;gap:7px}
#savun50 #sv_gd button{min-height:52px;font-size:16px}
#savun50 #sv_gd small{display:block;font-size:12.5px;font-weight:500;opacity:.92}
#savun50 .svx_yer{position:absolute;transform:translate(-50%,-50%);width:88px;padding:0;min-height:0;border:0;background:none;display:flex;flex-direction:column;align-items:center}
#savun50 .svx_yer i{width:50px;height:50px;border-radius:50%;border:2.5px solid var(--mk);background:var(--p) url(kart/kusatma/simge.webp) 0 0/400% 400% no-repeat;background-origin:content-box;padding:4px;box-shadow:0 3px 9px #000a}
#savun50 .svx_yer b{margin-top:-7px;padding:1px 8px;border-radius:9px;background:color-mix(in srgb,var(--g) 95%,transparent);border:1px solid var(--mk);font-size:13.5px;line-height:1.35;white-space:nowrap}
#savun50 .svx_yer.svx_sup i{border-color:#ff8a6a;box-shadow:0 0 0 3px rgba(226,86,59,.55),0 3px 9px #000a}
#savun50 .svx_yer.on i{border-color:#fff1c4;background-color:#2f7fd0;box-shadow:0 0 0 4px rgba(90,170,255,.75),0 3px 9px #000a}
#savun50 .svx_yer.on b{background:var(--m);color:#1b1405}
#savun50 .svx_yer:focus-visible{outline:none}
#savun50 .svx_yer:focus-visible b{outline:3px solid #fff}
#savun50 #sv_yazi{position:absolute;left:0;right:0;top:19%;text-align:center;font:400 23px/1.1 var(--f),Georgia,serif;color:#fff;text-shadow:0 2px 0 #0a1c3c,0 0 10px #0a1c3c,0 0 4px #0a1c3c;pointer-events:none;opacity:0;padding:0 16px}
#savun50 #sv_yazi.b{font-size:38px;color:#ffe09a}
#savun50 #sv_yazi.ac{animation:svyz 2.1s ease-out}
@keyframes svyz{0%{opacity:0;transform:scale(1.25)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}#savun50 #sv_panel{position:absolute;inset:0;background:rgba(5,14,32,.66);display:grid;place-items:center;padding:16px;overflow:auto}
#savun50 .svx_kutu{width:100%;max-width:400px;background:var(--p);border:2px solid var(--m);outline:1px solid var(--mk);outline-offset:-8px;border-radius:16px;padding:22px 20px}
#savun50 .svx_kutu>button{width:100%;min-height:50px;margin-top:10px;font-size:16px}
#savun50 .svx_kutu>p{margin:0 0 12px;text-align:center}
#savun50 .svx_kutu ul{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:8px}
#savun50 .svx_kutu li{padding:8px 11px;border-radius:9px;background:rgba(198,60,35,.32);line-height:1.35}
#savun50 .svx_kutu li.iyi{background:rgba(74,155,232,.28)}
#savun50 dl{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 8px;text-align:center}
#savun50 dt{font-size:13px;color:var(--s)}
#savun50 dd{margin:0;font-size:28px;font-weight:700}
#savun50 dl div{display:flex;flex-direction:column-reverse}
#savun50 fieldset{border:0;padding:0;margin:0 0 10px;display:grid;grid-template-columns:1fr 1fr;gap:6px}
#savun50 legend{padding:0 0 4px;color:var(--s);font-size:14px}
#savun50 fieldset label{position:relative}
#savun50 fieldset input{position:absolute;opacity:0;inset:0}
#savun50 fieldset span{display:grid;place-items:center;min-height:44px;border:1px solid rgba(230,189,98,.5);border-radius:10px;font-weight:600;font-size:14px}
#savun50 fieldset input:checked+span{background:var(--m);color:#1b1405}
#savun50 .svx_hrt{grid-template-columns:repeat(3,1fr)}
#savun50 .svx_hrt span{min-height:68px;background:var(--g) center 62%/cover;align-items:end}
#savun50 .svx_hrt b{width:100%;text-align:center;font-size:12.5px;line-height:1.1;padding:3px 1px;background:color-mix(in srgb,var(--g) 88%,transparent);border-radius:0 0 8px 8px;color:var(--y)}
#savun50 .svx_hrt input:checked+span{box-shadow:0 0 0 3px var(--m)}
#savun50 .svx_hrt input:checked+span b{background:var(--m);color:#1b1405}
#savun50 .svx_sec{display:grid;grid-template-columns:54px 1fr;gap:12px;align-items:center;text-align:left;padding:8px 12px!important}
#savun50 .svx_sec small{display:block;font-size:13.5px;font-weight:500;color:var(--s)}
#savun50 .svx_sec b{font-size:17px}
#savun50 .svx_ik{width:54px;height:54px;border-radius:50%;border:2px solid var(--m);background:var(--g) url(kart/kusatma/simge.webp) 0 0/400% 400% no-repeat;background-origin:content-box;padding:4px}
#savun50 #sv_od{text-align:center;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}
#savun50 .svx_kap{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#savun50 .svx_kap button{display:flex;flex-direction:column;align-items:center;font-size:13px;line-height:1.15;padding:4px 2px 7px}
#savun50 .svx_kap i{width:92px;height:90px;background:url(kart/kusatma/sv_halk.webp) 0 0/343.5px auto no-repeat;margin-bottom:4px}
#savun50 .svx_iz{display:grid;gap:6px;margin-top:8px}
#savun50 .svx_iz div{min-height:44px;padding:9px 11px;border-radius:10px;background:rgba(74,155,232,.28);line-height:1.3}
#savun50 .svx_iz div.k{background:rgba(198,60,35,.4)}
#savun50 .svx_kutu>.svx_not{margin:10px 0 0;font-size:13px;color:var(--s)}
#savun50 .sr{display:flex;justify-content:space-between;font-size:14px}
#savun50 .sr output{font-weight:700}
#savun50 input[type=range]{width:100%;height:34px;accent-color:var(--m);margin:0}
@media(min-width:760px){#savun50 #sv_alt{left:50%;right:auto;width:640px;transform:translateX(-50%);border:2px solid var(--mk);border-bottom:0;border-radius:14px 14px 0 0}
}@media(max-height:700px){#savun50 #sv_kart button{min-height:50px}
#savun50 #sv_kart i{height:20px;background-size:512px 384px}
#savun50 #sv_kart .r-o{background-position:-126px -2px}
#savun50 #sv_kart .r-s{background-position:-254px -2px}
#savun50 #sv_kart .r-k{background-position:-382px -2px}
#savun50 #sv_kart .r-h::before{top:0;height:18px}
#savun50 #sv_kart .r-h::after{top:8px}
#savun50 .svx_yer i{width:42px;height:42px}
}@media(prefers-reduced-motion:reduce){#savun50 #sv_yazi.ac{animation-name:svyzs}
@keyframes svyzs{0%,80%{opacity:1}100%{opacity:0}}}
#savun50 #sv_yan button.on{background:var(--m);color:#1b1405}.sv50yer{position:relative;height:0;margin:0!important;z-index:3}.sv50yer .sv50gir{position:absolute;left:10px;right:10px;bottom:12px;width:auto;margin:0}html body #app .sv50gir{display:block;min-height:54px;border-radius:11px;border:1.5px solid #ffb4a0;background:linear-gradient(160deg,#9a2417,#4a1009)!important;color:#fff!important;font:inherit;font-weight:800;font-size:16px;line-height:1.25;padding:4px 8px;text-align:center}.sv50gir small{display:block;font-weight:500;font-size:13px;color:#ffe3da}html body #app .vs2k .sv50gir{min-height:42px;font-size:13px}`;document.head.appendChild(css);
window.__sv50={get U3(){return U3;},olBitir(ok){olSon=!!ok;olBit=0;}/* sınama */,ac,dostSon,get acik(){return acik;},get T(){return T;},get K(){return K;},get H(){return H;},get faz(){return faz;},get cam(){return cam;},get OL(){return OL;},ilerle(n){for(let i=0;i<n&&!T.sonuc&&!T.dizBekle;i++)T.adim();},olay(g){K.plan={gizli:g};OG=g;olayAc();}};
})();
