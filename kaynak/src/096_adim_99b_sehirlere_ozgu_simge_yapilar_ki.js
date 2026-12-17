/* ================= ADIM 99b: ŞEHİRLERE ÖZGÜ SİMGE YAPILAR — kit ================= */
(function(){
if(typeof window!=='undefined'&&window.__anit99)return;if(typeof window!=='undefined')window.__anit99={};
const f=n=>Math.round(n*10)/10;
const GD='<defs><linearGradient id="anH" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#14081c" stop-opacity=".36"/><stop offset=".42" stop-color="#14081c" stop-opacity=".02"/><stop offset=".78" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient></defs>';
const ST='stroke="#2a1d12" stroke-width=".4" stroke-opacity=".7"';
const R=(x,y,w,h,c,sh)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}" ${ST}/>`+(sh===0?'':`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#anH)"/>`);
const P=(d,c,sh)=>`<path d="${d}" fill="${c}" ${ST}/>`+(sh===0?'':`<path d="${d}" fill="url(#anH)"/>`);
const KB=(cx,by,r,c,ry)=>{ry=ry||r*.92;return P(`M${f(cx-r)} ${f(by)} A${f(r)} ${f(ry)} 0 0 1 ${f(cx+r)} ${f(by)}Z`,c);};
const ONION=(cx,by,r,h,c)=>P(`M${f(cx-r*.5)} ${f(by)} C${f(cx-r*1.6)} ${f(by-h*.3)} ${f(cx-r*.45)} ${f(by-h*.62)} ${f(cx)} ${f(by-h)} C${f(cx+r*.45)} ${f(by-h*.62)} ${f(cx+r*1.6)} ${f(by-h*.3)} ${f(cx+r*.5)} ${f(by)}Z`,c)+`<path d="M${f(cx)} ${f(by-h)} v-${f(r*.8)}" stroke="#e8c25a" stroke-width=".7"/><path d="M${f(cx-r*.28)} ${f(by-h-r*.45)} h${f(r*.56)}" stroke="#e8c25a" stroke-width=".6"/>`;
const SPIRE=(cx,by,w,h,c)=>P(`M${f(cx-w/2)} ${f(by)} L${f(cx)} ${f(by-h)} L${f(cx+w/2)} ${f(by)}Z`,c);
const WIN=(x,y,w,h,o,c)=>`<path d="M${f(x)} ${f(y+h)} V${f(y+w/2)} a${f(w/2)} ${f(w/2)} 0 0 1 ${f(w)} 0 V${f(y+h)}Z" fill="${o&&o.gece?'#ffcf6a':(c||'#2a2030')}" opacity=".88"/>`;
const SL=(x,y,w,h,o)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${o&&o.gece?'#ffcf6a':'#2a2030'}" opacity=".8"/>`;
const CREN=(x,y,w,c,n)=>{let s='';n=n||Math.max(2,Math.round(w/3));const cw=w/(n*2-1);for(let i=0;i<n;i++)s+=`<rect x="${f(x+i*cw*2)}" y="${f(y-2.2)}" width="${f(cw)}" height="2.4" fill="${c}" ${ST}/>`;return s;};
const FLAG=(x,y,c)=>`<path d="M${f(x)} ${f(y)} v-9" stroke="#3a2414" stroke-width=".6"/><path class="bayrak" d="M${f(x)} ${f(y-9)} l6 1.6 l-6 2Z" fill="${c||'#b3261e'}"/>`;
const HAC=(x,y,c)=>`<path d="M${f(x)} ${f(y)} v-3" stroke="#e8c25a" stroke-width=".5"/><circle cx="${f(x)}" cy="${f(y-3.6)}" r="1" fill="#e8c25a"/><circle cx="${f(x+.5)}" cy="${f(y-3.6)}" r=".8" fill="${c||'#7a8aa0'}"/>`;
/* minare */
const MN=(x,h,o,c,cap,w,ser)=>{c=c||'#efe8d8';cap=cap||'#7a8aa0';w=w||2.8;ser=ser==null?2:ser;let s=R(x-w/2,-h,w,h,c);
 for(let i=0;i<ser;i++){const y=-h*(.6+i*.2);s+=R(x-w*.95,y,w*1.9,1.3,'#d8cfb8')+`<rect x="${f(x-w*.95)}" y="${f(y+1.3)}" width="${f(w*1.9)}" height="1.4" fill="#000" opacity=".22"/>`;}
 s+=SPIRE(x,-h,w*1.25,w*3.8,cap)+`<circle cx="${f(x)}" cy="${f(-h-w*3.8-1.4)}" r=".8" fill="#e8c25a"/>`;return s;};
/* yarım-kubbeli klasik cami */
const CAMI=(o,p)=>{p=p||{};const r=p.r||14,c=p.c||'#7a8aa0',bh=r*.85,bw=r*1.7,body=p.body||'#e9dfc8';let s='';
 (p.mn||[[-r*2.1,r*4.4,2],[r*2.1,r*4.4,2]]).forEach(m=>s+=MN(m[0],m[1],o,p.mc,p.cap||c,m[3]||2.8*r/14,m[2]));
 s+=R(-bw,-bh,bw*2,bh,body)+KB(-r*1.15,-bh,r*.72,c)+KB(r*1.15,-bh,r*.72,c)+KB(-bw,-bh,r*.32,c)+KB(bw,-bh,r*.32,c);
 s+=R(-r*.95,-bh-r*.24,r*1.9,r*.24,body)+KB(0,-bh-r*.24,r*.98,c);
 for(let i=-3;i<=3;i++)s+=SL(i*r*.22-.6,-bh-r*.2,1.2,r*.16,o);
 const top=-bh-r*.24-r*.98*.92;s+=`<path d="M0 ${f(top)} v-${f(r*.5)}" stroke="#e8c25a" stroke-width=".7"/>${HAC(0,top-r*.5,c)}`;
 for(let i=0;i<7;i++){const x=-bw+r*.26+i*(bw*2-r*.52)/6;s+=WIN(x-r*.13,-bh*.72,r*.26,bh*.72,o);}
 return s;};
/* kale */
const KALE=(o,p)=>{p=p||{};const w=p.w||70,h=p.h||14,c=p.c||'#c8b898',n=p.n||4,roof=p.roof||'cone',rc=p.rc||'#a8502e',hill=p.hill||0;let s='';
 if(hill)s+=P(`M${f(-w*.8)} 0 Q${f(-w*.35)} ${f(-hill*.9)} ${f(-w*.1)} ${f(-hill)} L${f(w*.1)} ${f(-hill)} Q${f(w*.35)} ${f(-hill*.9)} ${f(w*.8)} 0Z`,p.hc||'#8a7a52',0);
 s+=`<g transform="translate(0 ${-hill})">`+R(-w/2,-h,w,h,c)+CREN(-w/2,-h,w,c);
 s+=`<path d="M-4 0 V-6 a4 4 0 0 1 8 0 V0Z" fill="#241810"/>`;
 for(let i=0;i<n;i++){const x=-w/2+i*w/(n-1),tw=7+(i%2)*2,th=h+7+((i*5)%3)*5;s+=R(x-tw/2,-th,tw,th,c)+SL(x-.6,-th*.7,1.2,3,o);
  if(roof==='cone')s+=SPIRE(x,-th,tw+2,tw*1.3,rc);else if(roof==='tent')s+=SPIRE(x,-th,tw+1.5,tw*2.1,rc);else s+=CREN(x-tw/2,-th,tw,c,2);}
 if(p.keep){const kw=p.keep[0],kh=p.keep[1];s+=R(-kw/2,-kh,kw,kh,p.kc||c)+(p.kr?SPIRE(0,-kh,kw+3,kw*1.1,p.kr):CREN(-kw/2,-kh,kw,p.kc||c,3));for(let j=0;j<3;j++)s+=SL(-kw/2+2+j*(kw-4)/2-.6,-kh*.7,1.2,3.4,o);s+=FLAG(0,-kh-(p.kr?kw*1.1:0));}
 if(p.dome)s+=ONION(p.dome[0],-h,p.dome[1],p.dome[2],p.dome[3]);
 return s+'</g>';};
/* ortodoks kilise */
const ORTH=(o,p)=>{p=p||{};const bw=p.w||34,bh=p.h||20,c=p.c||'#efe6d2';let s='';
 s+=R(-bw/2,-bh,bw,bh,c);for(let i=0;i<4;i++)s+=`<path d="M${f(-bw/2+i*bw/4)} ${-bh} q${f(bw/8)} -5 ${f(bw/4)} 0Z" fill="${p.zk||'#b05a3a'}" ${ST}/>`;
 for(let i=0;i<5;i++)s+=WIN(-bw/2+3+i*(bw-6)/4-1,-bh*.6,2,bh*.5,o);
 (p.d||[[0,7,15,'#d4a84b']]).forEach(([dx,r,h,col,dr])=>{const dh=dr==null?4:dr;s+=R(dx-r*.55,-bh-dh,r*1.1,dh,c)+ONION(dx,-bh-dh,r,h,col);});return s;};
/* gotik cephe */
const GOTIK=(o,p)=>{p=p||{};const c=p.c||'#cfc6b0',rf=p.rf||'#4a5a5a';let s='';
 const nh=p.nh||24,nw=p.nw||52;
 s+=R(-nw/2,-nh,nw,nh,c);s+=P(`M${f(-nw/2-1)} ${-nh} L0 ${f(-nh-nw*.2)} L${f(nw/2+1)} ${-nh}Z`,rf);
 if(p.fl)s+=SPIRE(p.fl[0],-nh-nw*.12,3.4,p.fl[1],rf);
 (p.tw||[[-16,13,52,'sp'],[16,13,52,'sp']]).forEach(([x,w,h,rk])=>{s+=R(x-w/2,-h,w,h,c);for(let j=0;j<3;j++)s+=`<path d="M${f(x-w/2+2.2+j*w/3.4)} ${f(-h*.45-j*0)} v-6 a1.3 1.3 0 0 1 2.6 0 v6Z" fill="#241810" opacity=".8"/>`;
  s+=`<rect x="${f(x-w/2)}" y="${f(-h*.62)}" width="${f(w)}" height="1.2" fill="#000" opacity=".2"/>`;
  if(rk==='sp')s+=SPIRE(x,-h,w+1,w*1.6,rf);else if(rk==='kb')s+=KB(x,-h,w*.5,'#5a8a6a');else if(rk==='flat')s+=CREN(x-w/2,-h,w,c,3);else if(rk==='kr')s+=P(`M${f(x-w/2)} ${-h} L${f(x-w*.3)} ${f(-h-6)} L${f(x)} ${f(-h-3)} L${f(x+w*.3)} ${f(-h-6)} L${f(x+w/2)} ${-h}Z`,rf);});
 if(p.rose!==0)s+=`<circle cx="0" cy="${f(-nh*.62)}" r="${f(nh*.22)}" fill="${o.gece?'#ffcf6a':'#3a4a7a'}" stroke="#e8c25a" stroke-width=".5"/><circle cx="0" cy="${f(-nh*.62)}" r="${f(nh*.1)}" fill="#e8c25a" opacity=".5"/>`;
 for(let i=-1;i<=1;i++)s+=`<path d="M${f(i*9-3)} 0 V-6 L${f(i*9)} -10 L${f(i*9+3)} -6 V0Z" fill="#2a1a10"/>`;
 return s;};
/* kule (kare/yuvarlak, çatı türleri) */
const KULE=(o,p)=>{p=p||{};const w=p.w||12,h=p.h||50,c=p.c||'#cfc6b0',rf=p.rf||'#4a5a5a';let s='';
 s+=R(-w/2,-h,w,h,c);if(p.band)for(let i=1;i<h/9;i++)s+=`<rect x="${f(-w/2)}" y="${f(-i*9)}" width="${w}" height=".6" fill="#000" opacity=".16"/>`;
 for(let i=0;i<(p.win||2);i++)s+=WIN(-1.1,-h*(.3+i*.25),2.2,4.4,o);
 if(p.clock)s+=`<circle cx="0" cy="${f(-h*.82)}" r="${f(w*.28)}" fill="#f0e8d0" stroke="#3a2a18" stroke-width=".5"/><path d="M0 ${f(-h*.82)} v-${f(w*.2)} M0 ${f(-h*.82)} l${f(w*.14)} 1" stroke="#222" stroke-width=".5"/>`;
 const rt=p.roof||'cone';
 if(rt==='cone')s+=SPIRE(0,-h,w+2,w*1.5,rf);else if(rt==='tent')s+=SPIRE(0,-h,w+2,w*2.6,rf);else if(rt==='dome')s+=KB(0,-h,w*.55,rf);else if(rt==='onion')s+=ONION(0,-h,w*.7,w*1.3,rf);else if(rt==='cren')s+=CREN(-w/2,-h,w,c,3)+R(-w*.28,-h-5,w*.56,5,c)+SPIRE(0,-h-5,w*.7,w*.8,rf);
 else if(rt==='step'){s+=R(-w*.38,-h-4,w*.76,4,c)+R(-w*.26,-h-8,w*.52,4,c)+SPIRE(0,-h-8,w*.6,w*1.2,rf);}
 return s;};
const GOVDE={R,P,KB,ONION,SPIRE,WIN,SL,CREN,FLAG,HAC,MN,CAMI,KALE,ORTH,GOTIK,KULE,GD,ST,f};
window.__anit99.K=GOVDE;
})();