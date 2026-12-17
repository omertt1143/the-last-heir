/* ================= ADIM 45: ENERJİ, SİLAHSIZ DÜELLO, YENİ DEMİRHANE ================= */
const ENERJI={kilic:35,calis:25,duello:15,turnuva:20,egitim:10,savas:20,talim:5};
function enerji(){if(!S)return 100;if(S.enerji==null)S.enerji=100;return S.enerji;}
function enerjiHarca(k,m){const n=ENERJI[k]||0;if(enerji()<n){toast(`Enerjin bitmiş (${Math.round(enerji())}/${n}). Git, handa bir gece dinlen.`);return false;}S.enerji=Math.max(0,enerji()-n);return true;}
function enerjiYenile(n){S.enerji=Math.min(100,enerji()+n);}
function silahsiz(){return !S.donanim||!S.donanim.silah;}
/* demirhane: çalışan usta, körük, kızgın demir, kıvılcım */
function dovmeHTML(){const a=S.aktif,T=SILAHLAR[a.silah];const f=n=>(+n).toFixed(1);
 const kiv=Array.from({length:12},(_,i)=>{const an=-0.3-Math.PI*((i*37)%100)/100*0.9,d=14+(i*7)%18;return `<circle class="kv2" style="--x:${f(Math.cos(an)*d)}px;--y:${f(Math.sin(an)*d)}px;animation-delay:${(0.42+(i%4)*0.02).toFixed(2)}s" cx="168" cy="112" r="${i%3?0.9:1.4}" fill="${i%3?'#ffd27a':'#ff8a3a'}"/>`;}).join('');
 const sv=`<svg viewBox="0 0 320 180" class="ocak2"><defs>
 <radialGradient id="o2g" cx=".22" cy=".72" r=".75"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".85"/><stop offset=".45" stop-color="#c84a1a" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <linearGradient id="o2d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a14"/><stop offset="1" stop-color="#0c0806"/></linearGradient>
 <linearGradient id="o2k" x1="0" x2="1"><stop offset="0" stop-color="#fff6c0"/><stop offset=".45" stop-color="#ffb04a"/><stop offset="1" stop-color="#c8281e"/></linearGradient>
 <linearGradient id="o2o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7078"/><stop offset=".4" stop-color="#3e444c"/><stop offset="1" stop-color="#1e2228"/></linearGradient>
 <radialGradient id="o2a"><stop offset="0" stop-color="#fff2a0"/><stop offset=".4" stop-color="#ff8a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff4a00" stop-opacity="0"/></radialGradient>
 <linearGradient id="o2t" x1="0" x2="1"><stop offset="0" stop-color="#3a2818"/><stop offset=".5" stop-color="#6a4a2a"/><stop offset="1" stop-color="#2a1a0e"/></linearGradient></defs>
 <rect width="320" height="180" fill="url(#o2d)"/>${Array.from({length:6},(_,i)=>`<path d="M${i*60} 0 V150" stroke="#1a120c" stroke-width="5"/>`).join('')}
 <rect width="320" height="180" fill="url(#o2g)" class="harl"/>
 <g transform="translate(18 0)"><path d="M0 156 V84 Q0 62 36 58 Q72 62 72 84 V156Z" fill="#4a3a2e"/>${Array.from({length:6},(_,i)=>`<path d="M0 ${92+i*11} H72" stroke="#2a1e16" stroke-width=".8"/>`).join('')}<path d="M14 156 V104 Q14 88 36 86 Q58 88 58 104 V156Z" fill="#1a0c06"/>
  <path class="alev a1" d="M20 156 Q22 128 30 136 Q32 112 38 126 Q44 108 46 130 Q52 122 52 156Z" fill="#ff7a1a"/><path class="alev a2" d="M26 156 Q28 138 34 142 Q37 126 41 140 Q46 134 46 156Z" fill="#ffd060"/>
  <rect x="26" y="10" width="20" height="50" fill="#2e241c"/><g class="duman d1" opacity=".35"><path d="M36 8 q-5 -8 2 -14 q6 -6 0 -14" stroke="#8a8078" stroke-width="5" fill="none"/></g></g>
 <g class="korukg"><path d="M96 150 L120 136 L124 146 L100 160Z" fill="#6a4a2a"/><path class="koruk" d="M100 132 Q88 140 92 152 L118 140 Q114 128 100 132Z" fill="#8a5a32" stroke="#3a2410" stroke-width=".8"/></g>
 <ellipse cx="170" cy="164" rx="70" ry="6" fill="#000" opacity=".45"/>
 <path d="M150 162 L156 132 H184 L190 162Z" fill="url(#o2t)"/>
 <path d="M126 118 Q128 112 140 112 H206 Q214 112 214 118 L206 124 H180 V132 H160 V124 H140 Q128 124 126 118Z" fill="url(#o2o)"/><path d="M126 118 Q116 116 110 120 Q118 122 128 122Z" fill="#3e444c"/><path d="M140 113 H204" stroke="#9aa2aa" stroke-width="1"/>
 <rect x="146" y="108.5" width="52" height="4" rx="2" fill="url(#o2k)" class="parla"/><circle cx="168" cy="110" r="10" fill="url(#o2a)" class="harl"/><path d="M198 110 H228" stroke="#4a3018" stroke-width="2.4" stroke-linecap="round"/>
 ${kiv}
 <g class="usta"><path d="M238 164 L242 132 M252 164 L250 132" stroke="#2a1a10" stroke-width="5" stroke-linecap="round"/><path d="M232 134 Q230 100 246 94 Q262 100 260 134Z" fill="#5a3a22"/><path d="M236 108 Q246 104 256 108 L258 134 H234Z" fill="#7a5030"/><circle cx="246" cy="86" r="8" fill="#c89070"/><path d="M238 82 Q246 72 254 82Z" fill="#2a1a10"/><path d="M240 92 Q246 98 252 92 Q250 100 246 101 Q242 100 240 92Z" fill="#3a2414"/>
  <g class="cekic2"><path d="M238 104 Q214 98 196 100" stroke="#c89070" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M200 104 L184 86" stroke="#5a3a1e" stroke-width="3" stroke-linecap="round"/><rect x="176" y="80" width="16" height="9" rx="1.5" fill="#5a6068" transform="rotate(-48 184 84)"/></g></g>
 <rect y="160" width="320" height="20" fill="#1e1610"/>${Array.from({length:5},(_,i)=>`<rect x="${268+(i%2)*10}" y="${40+i*14}" width="3" height="12" fill="#6a7078"/>`).join('')}<path d="M262 40 H300" stroke="#3a2a1a" stroke-width="3"/>
 <ellipse cx="290" cy="158" rx="16" ry="5" fill="#1a3a4a"/><ellipse cx="290" cy="157" rx="12" ry="3" fill="#2a5a6a"/></svg>`;
 return `<div class="win"><h3>❖ Örs başında · ${a.maden?MADEN[a.maden].on:''}${T.ad}</h3>${sv}
 <div class="tx"><p id="dovmeFaz">${dovmeFaz(a)}</p><p class="muted">Zanaatın yükseldikçe iş kısalır ve kalite artar. Dövmek yorar: bitince handa dinlenmen gerekebilir.</p></div></div>`;}
