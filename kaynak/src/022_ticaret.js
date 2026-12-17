/* ================= TİCARET ================= */
function maliyetEkle(g,n,t){const m=S.maliyet[g]||{a:0,t:0};m.a+=n;m.t+=t;S.maliyet[g]=m;}
function al(g,n){const c=S.sehir;let top=0,k=0;
 for(let i=0;i<n;i++){const f=alis1(c,g);if(S.para<f||S.pazar[c][g]<1)break;S.para-=f;S.pazar[c][g]-=1;top+=f;k++;}
 if(!k)return 'Alamadın: paran ya da pazardaki mal yetmedi.';
 const ind=Math.round(top*topAl(top));S.para+=ind;top-=ind;S.stok[g]=(S.stok[g]||0)+k;maliyetEkle(g,k,top);S.alisYer=S.alisYer||{};S.alisYer[g]={c,gun:S.gun,f:Math.round(top/k)};return `${k} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} aldın, tanesi ort. ${Math.round(top/k)}, toplam ${top} akçe${ind>0?` (toptan indirimi −${ind})`:''}. Fiyat şimdi ${alis1(c,g)}.`;}
function sat(g,n){S.say=S.say||{};S.say.sat=(S.say.sat||0)+1;const c=S.sehir;let top=0,k=0,kar=0;const m=S.maliyet[g];
 for(let i=0;i<n;i++){if(!(S.stok[g]>0))break;const f=satis1(c,g);S.stok[g]--;S.pazar[c][g]+=1;top+=f;k++;
  if(m&&m.a>0){const ort=m.t/m.a;kar+=f-ort;m.a--;m.t-=ort;}}
 if(!k)return null;const prim=Math.round(top*topSat(top));top+=prim;kar+=prim;S.para+=top;S.toptanPrim=prim;
 if(kar>0)kazan('ticaret',Math.min(30,Math.round(kar/3)+1));
 if(kar>=50){ITIBAR_SERBEST=true;itibarEkle(Math.min(12,Math.round(kar/60)));ITIBAR_SERBEST=false;}
 const ay=S.alisYer&&S.alisYer[g],ort0=m&&k?Math.round((top-kar)/k):null;
 if(m){S.ticaret=S.ticaret||{kar:0,kayit:[]};S.ticaret.kar+=Math.round(kar);S.ticaret.kayit.unshift({gun:S.gun,g,n:k,a:ort0,s:Math.round(top/k),kar:Math.round(kar),c,n0:ay?ay.c:null});S.ticaret.kayit=S.ticaret.kayit.slice(0,40);}
 return `${k} ${MALLAR[g].br} ${MALLAR[g].ad.toLowerCase()} sattın, ${top} akçe aldın${prim>0?` (toptan primi +${prim})`:''}.${m?` ${ay&&ay.c!==c?ekle(CITIES[ay.c].ad,'da'):'Tanesini'} ${ort0} akçeye almıştın, burada ${Math.round(top/k)} akçeye sattın: ${kar>=0?'kâr':'zarar'} ${isaret(Math.round(kar))} akçe.`:''}`;}
function kilicSat(i){const w=S.kiliclar[i];if(!w)return null;const f=silahFiyat(S.sehir,w);S.kiliclar.splice(i,1);S.para+=f;S.pazar[S.sehir].kilic+=1;kazan('ticaret',4);return `${silahAd(w)} ${f} akçeye satıldı.`;}
