/* ===== Adım 80: YENİ KARAKTER GÖRÜNÜMÜ EKRANI (boydan figür, 3D paralaks) ===== */
(function(){
const SKIN_TONES = [
      { id: 'fair', name: 'Açık Ten', hex: '#f0cbb0', dark: '#c99b7c' },
      { id: 'wheat', name: 'Buğday', hex: '#dfa87e', dark: '#b37a52' },
      { id: 'olive', name: 'Akdeniz / İran Esmeri', hex: '#c68b5e', dark: '#965f37' },
      { id: 'bronze', name: 'Bronz', hex: '#9e663e', dark: '#704222' },
      { id: 'dark', name: 'Koyu Esmer', hex: '#6e4226', dark: '#472814' }
    ];

    const HAIR_STYLES = [
      { id: 'short', label: 'Kısa Askeri (Osmanlı/Kırım)' },
      { id: 'renaissance_wavy', label: 'Omuzda Dalgalı (İtalya)' },
      { id: 'french_bob', label: 'Kıvrımlı Kesim (Fransa/Alman)' },
      { id: 'polish_czupryna', label: 'Leh Perçemi (Lehistan)' },
      { id: 'slav_thick', label: 'Gür Slav Kesimi (Moskova)' },
      { id: 'safavid_silk', label: 'Uzun İpek Perçem (Safevi)' }
    ];

    const HAIR_COLORS = [
      { id: 'black', name: 'Kuzgun Siyahı', hex: '#1a1514' },
      { id: 'darkbrown', name: 'Koyu Kestane', hex: '#3b2518' },
      { id: 'auburn', name: 'Kızıl / Bakır', hex: '#7c2d12' },
      { id: 'blonde', name: 'Kuzey Sarısı', hex: '#bfa054' },
      { id: 'gray', name: 'Kır / Ak', hex: '#9ca3af' }
    ];

    const HEADWEAR_STYLES = [
      { id: 'none', label: 'Açık Baş (Başlıksız)' },
      { id: 'kavuk', label: 'Osmanlı Kavuğu' },
      { id: 'safavid_taj', label: 'Safevi Kızılbaş Tacı' },
      { id: 'venetian_beret', label: 'Venedik / İtalyan Beresi' },
      { id: 'french_plume', label: 'Fransız Tüylü Şapkası' },
      { id: 'german_landsknecht', label: 'Alman Landsknecht Şapkası' },
      { id: 'polish_kolpak', label: 'Lehistan Sorguçlu Kalpak' },
      { id: 'muscovy_boyar', label: 'Moskova Boyar Kürk Şapkası' },
      { id: 'crimean_bork', label: 'Kırım Tatar Börkü' }
    ];

    const BROW_STYLES = [
      { id: 'eastern_arched', label: 'Kavisli Doğu (Osmanlı/Safevi)' },
      { id: 'fierce_thick', label: 'Çatık & Gür (Alman/Moskova)' },
      { id: 'renaissance_thin', label: 'İnce Rönesans (İtalya/Fransa)' },
      { id: 'steppe_sharp', label: 'Keskin Bozkır (Kırım)' },
      { id: 'warrior_straight', label: 'Kalın Düz (Lehistan)' }
    ];

    const EYE_SHAPES = [
      { id: 'almond', label: 'Badem' },
      { id: 'sharp', label: 'Keskin' },
      { id: 'wide', label: 'İri' },
      { id: 'steppe', label: 'Bozkır' }
    ];

    const EYE_COLORS = [
      { id: 'amber', name: 'Kehribar', hex: '#d97706' },
      { id: 'emerald', name: 'Zümrüt', hex: '#10b981' },
      { id: 'hazel', name: 'Ela', hex: '#84a948' },
      { id: 'brown', name: 'Koyu Kahve', hex: '#451a03' },
      { id: 'ice', name: 'Buz Mavisi', hex: '#38bdf8' }
    ];

    const NOSE_STYLES = [
      { id: 'arched', label: 'Kemerli / Doğu' },
      { id: 'straight', label: 'Düz / Roma' },
      { id: 'broad', label: 'Geniş / Bozkır' },
      { id: 'thin', label: 'İnce / Aristokrat' }
    ];

    const BEARD_STYLES = [
      { id: 'clean', label: 'Temiz Tıraş (Venedik/Fransa)' },
      { id: 'ottoman_pala', label: 'Osmanlı Pala Bıyık' },
      { id: 'safavid_mustache', label: 'Safevi İnce Kıvrık Bıyık' },
      { id: 'italian_goatee', label: 'İtalyan / Fransız Keçi Sakal' },
      { id: 'polish_sarmatian', label: 'Lehistan Uzun Sarmat Bıyık' },
      { id: 'german_forked', label: 'Alman Çatal Sakal & Bıyık' },
      { id: 'boyar_full', label: 'Moskova Boyar Uzun Sakalı' },
      { id: 'steppe_sparse', label: 'Kırım Tatar Seyrek Sakal' }
    ];

    const OUTFIT_STYLES = [
      { id: 'ottoman_kaftan', label: 'Osmanlı Sırmalı Kaftan' },
      { id: 'safavid_silk', label: 'Safevi İpek Kaftan' },
      { id: 'venetian_velvet', label: 'Venedik / İtalyan Kadife Cübbe' },
      { id: 'french_doublet', label: 'Fransız Saray Dubleti & Pelerin' },
      { id: 'german_doublet', label: 'Alman Landsknecht Zırhlı Dublet' },
      { id: 'polish_kontusz', label: 'Lehistan Kontusz Kaftanı' },
      { id: 'muscovy_shuba', label: 'Moskova Boyar Kürk Şuba' },
      { id: 'crimean_steppe', label: 'Kırım Tatar Deri Zırhı' }
    ];

    const OUTFIT_COLORS = [
      { id: 'crimson', name: 'Saray Kırmızısı', hex: '#7d1d29', trim: '#f3d782' },
      { id: 'emerald', name: 'Safevi / Zümrüt Yeşili', hex: '#165336', trim: '#e5be53' },
      { id: 'navy', name: 'Venedik / İmparatorluk Laciverti', hex: '#1b365d', trim: '#d4af37' },
      { id: 'purple', name: 'Boyar Erguvan Moru', hex: '#4a2559', trim: '#f3d782' },
      { id: 'earth', name: 'Bozkır Derisi / Toprak', hex: '#524135', trim: '#c2a887' }
    ];

    
function kkCiz(state){const LY={};
      const skinObj = SKIN_TONES.find(s => s.id === state.skin);
      const hairObj = HAIR_COLORS.find(h => h.id === state.hairColor);
      const eyeObj = EYE_COLORS.find(e => e.id === state.eyeColor);
      const outfitObj = OUTFIT_COLORS.find(o => o.id === state.outfitColor);

      const skin = skinObj.hex;
      const skinDark = skinObj.dark;
      const hair = hairObj.hex;
      const eyeHex = eyeObj.hex;
      const cloth = outfitObj.hex;
      const trim = outfitObj.trim;

      // --- KATMAN 1: ARKA PELERİN / CÜBBE KUYRUĞU ---
      let backCloakHtml = '';
      if (['ottoman_kaftan', 'safavid_silk', 'polish_kontusz', 'muscovy_shuba'].includes(state.outfit)) {
        backCloakHtml = `
          <path d="M74 175 L52 515 Q130 532 208 515 L186 175 Z" fill="#160c11" opacity="0.92"/>
          <path d="M78 175 L58 510 Q130 526 202 510 L182 175 Z" fill="${cloth}" opacity="0.45"/>
        `;
      } else if (['venetian_velvet', 'french_doublet'].includes(state.outfit)) {
        // Omuzdan sarkan asimetrik Rönesans / Fransız pelerini
        backCloakHtml = `
          <path d="M78 174 L46 455 Q110 475 176 445 L168 174 Z" fill="#130d18" opacity="0.94"/>
          <path d="M82 174 L52 448 Q110 468 170 440 L164 174 Z" fill="${cloth}" opacity="0.55"/>
        `;
      } else {
        backCloakHtml = `
          <path d="M78 178 L66 485 Q130 498 194 485 L182 178 Z" fill="#1e1316" opacity="0.82"/>
        `;
      }
      LY['back-cloak'] = backCloakHtml;

      // --- KATMAN 2: ARKA UZUN SAÇ ---
      let backHairHtml = '';
      if (state.hairStyle === 'renaissance_wavy' || state.hairStyle === 'safavid_silk') {
        backHairHtml = `
          <path d="M96 86 C85 112 83 148 92 174 C100 177 105 162 104 140 Z" fill="${hair}"/>
          <path d="M164 86 C175 112 177 148 168 174 C160 177 155 162 156 140 Z" fill="${hair}"/>
        `;
      } else if (state.hairStyle === 'french_bob' || state.hairStyle === 'slav_thick') {
        backHairHtml = `
          <path d="M94 84 C88 104 89 128 97 138 L104 125 Z" fill="${hair}"/>
          <path d="M166 84 C172 104 171 128 163 138 L156 125 Z" fill="${hair}"/>
        `;
      }
      LY['back-hair'] = backHairHtml;

      // --- KATMAN 3: BOYDAN GÖVDE, KOLLAR, PANTOLON/ŞALVAR, ÇİZMELER & KIYAFET ---
      const isWesternHose = ['venetian_velvet', 'french_doublet', 'german_doublet'].includes(state.outfit);
      let legsAndBoots = '';

      if (isWesternHose) {
        // Rönesans / Fransız / Alman Külot Pantolon (Trunkhose) & Uzun Çorap/Çizme
        legsAndBoots = `
          <!-- Kabarık Rönesans Külot Pantolon -->
          <path d="M88 335 Q80 385 95 405 L125 405 L130 375 L135 405 L165 405 Q180 385 172 335 Z" fill="${cloth}" stroke="#120c14" stroke-width="1.5"/>
          <path d="M102 342 L100 398 M114 342 L114 400 M146 342 L146 400 M158 342 L160 398" stroke="${trim}" stroke-width="2" opacity="0.75"/>
          <!-- Bacak Çorapları & Süvari Çizmeleri -->
          <path d="M96 402 L93 485 L121 485 L122 402 Z" fill="#231f29"/>
          <path d="M138 402 L139 485 L167 485 L164 402 Z" fill="#231f29"/>
          <path d="M91 480 L87 568 Q102 576 122 572 L121 480 Z" fill="#2b1b14" stroke="#120a07" stroke-width="1.5"/>
          <path d="M139 480 L138 572 Q158 576 173 568 L169 480 Z" fill="#2b1b14" stroke="#120a07" stroke-width="1.5"/>
        `;
      } else {
        // Doğu / Slav / Leh / Bozkır Şalvarı ve Çizmeleri
        const bootColor = state.outfit === 'polish_kontusz' ? '#8c2323' : (state.outfit === 'crimean_steppe' ? '#3d2a1d' : '#241712');
        legsAndBoots = `
          <path d="M94 345 L86 485 L122 485 L128 380 L132 380 L138 485 L174 485 L166 345 Z" fill="#1d1b24"/>
          <path d="M104 365 Q100 425 104 475 M156 365 Q160 425 156 475" stroke="rgba(255,255,255,0.08)" stroke-width="2" fill="none"/>
          <path d="M88 475 L84 568 Q98 576 121 572 L120 475 Z" fill="${bootColor}" stroke="#120b08" stroke-width="1.5"/>
          <path d="M140 475 L139 572 Q162 576 176 568 L172 475 Z" fill="${bootColor}" stroke="#120b08" stroke-width="1.5"/>
          <path d="M86 482 Q104 488 121 482 M139 482 Q156 488 174 482" stroke="${trim}" stroke-width="2" fill="none" opacity="0.75"/>
        `;
      }

      let torsoDesign = '';
      if (state.outfit === 'ottoman_kaftan') {
        torsoDesign = `
          <path d="M80 172 L52 302 L76 308 L96 208 Z" fill="${cloth}"/>
          <path d="M180 172 L208 302 L184 308 L164 208 Z" fill="${cloth}"/>
          <circle cx="63" cy="312" r="9" fill="${skin}"/>
          <circle cx="197" cy="312" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L196 472 L136 472 L136 320 L124 320 L124 472 L64 472 Z" fill="${cloth}"/>
          <path d="M124 170 L124 472 M136 170 L136 472" stroke="${trim}" stroke-width="2.5"/>
          <path d="M110 192 H150 M110 214 H150 M110 236 H150 M110 258 H150 M110 280 H150" stroke="${trim}" stroke-width="3" stroke-linecap="round"/>
          <path d="M84 308 Q130 320 176 308 L178 332 Q130 344 82 332 Z" fill="#d97706" stroke="${trim}" stroke-width="1.5"/>
        `;
      } else if (state.outfit === 'safavid_silk') {
        torsoDesign = `
          <path d="M80 172 L54 300 L76 306 L96 206 Z" fill="${cloth}"/>
          <path d="M180 172 L206 300 L184 306 L164 206 Z" fill="${cloth}"/>
          <circle cx="64" cy="310" r="9" fill="${skin}"/>
          <circle cx="196" cy="310" r="9" fill="${skin}"/>
          <!-- Çapraz Kapanan Safevi İpek Kaftanı -->
          <path d="M80 166 L180 166 L194 468 L66 468 Z" fill="${cloth}"/>
          <path d="M108 166 L146 310 L146 468" stroke="${trim}" stroke-width="3" fill="none"/>
          <!-- Altın İşlemeli Şal Kuşak & Hançer -->
          <path d="M83 298 Q130 312 177 298 L180 336 Q130 350 80 336 Z" fill="#f3d782" stroke="#92400e" stroke-width="1.5"/>
          <path d="M118 302 L144 344" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
        `;
      } else if (state.outfit === 'venetian_velvet') {
        torsoDesign = `
          <path d="M78 172 L52 300 L74 306 L95 206 Z" fill="${cloth}"/>
          <path d="M182 172 L208 300 L186 306 L165 206 Z" fill="${cloth}"/>
          <!-- Beyaz Dantel Manşetler -->
          <rect x="52" y="294" width="22" height="7" rx="2" fill="#f8fafc"/>
          <rect x="186" y="294" width="22" height="7" rx="2" fill="#f8fafc"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <!-- Venedik Doçe / Asilzade Kadife Cübbesi -->
          <path d="M78 166 L182 166 L192 435 L68 435 Z" fill="${cloth}"/>
          <!-- Ermin (Kakım Kürkü) Yaka Pelerini -->
          <path d="M82 166 L178 166 L186 218 Q130 232 74 218 Z" fill="#f4f1ea" stroke="${trim}" stroke-width="1.5"/>
          <circle cx="100" cy="192" r="2" fill="#1e1b18"/><circle cx="130" cy="198" r="2" fill="#1e1b18"/><circle cx="160" cy="192" r="2" fill="#1e1b18"/>
          <path d="M126 225 V435 M134 225 V435" stroke="${trim}" stroke-width="2.5"/>
        `;
      } else if (state.outfit === 'french_doublet') {
        torsoDesign = `
          <!-- Kabarık Omuzlu Fransız Dubleti -->
          <ellipse cx="82" cy="182" rx="16" ry="14" fill="${cloth}" stroke="${trim}" stroke-width="1.5"/>
          <ellipse cx="178" cy="182" rx="16" ry="14" fill="${cloth}" stroke="${trim}" stroke-width="1.5"/>
          <path d="M78 182 L54 298 L74 304 L95 208 Z" fill="${cloth}"/>
          <path d="M182 182 L206 298 L186 304 L165 208 Z" fill="${cloth}"/>
          <circle cx="64" cy="308" r="9" fill="${skin}"/>
          <circle cx="196" cy="308" r="9" fill="${skin}"/>
          <!-- V-Kesim Beli Dar Dublet & Beyaz Fırfır Yaka -->
          <path d="M82 168 L178 168 L172 345 L130 362 L88 345 Z" fill="${cloth}"/>
          <path d="M106 166 Q130 182 154 166" stroke="#f8fafc" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M130 176 V358" stroke="${trim}" stroke-width="2.5" stroke-dasharray="6 4"/>
          <path d="M88 334 L130 348 L172 334" stroke="${trim}" stroke-width="4" fill="none"/>
        `;
      } else if (state.outfit === 'german_doublet') {
        torsoDesign = `
          <!-- Alman Landsknecht Çizgili Kollar & Göğüs Zırhı -->
          <path d="M78 172 L52 298 L75 304 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L208 298 L185 304 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L176 348 L84 348 Z" fill="${cloth}"/>
          <!-- Çelik Göğüs Zırhı (Cuirass) -->
          <path d="M88 176 L172 176 L166 312 Q130 330 94 312 Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.8"/>
          <path d="M130 176 V322" stroke="#94a3b8" stroke-width="2.5"/>
          <path d="M98 205 L120 225 M162 205 L140 225" stroke="${trim}" stroke-width="2"/>
          <rect x="86" y="312" width="88" height="14" rx="2" fill="#291d16" stroke="${trim}" stroke-width="1.5"/>
        `;
      } else if (state.outfit === 'polish_kontusz') {
        torsoDesign = `
          <!-- Lehistan Kontusz Kaftanı & Pas Kontuszowy İpek Kuşağı -->
          <path d="M78 172 L52 300 L75 306 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L208 300 L185 306 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="310" r="9" fill="${skin}"/>
          <circle cx="197" cy="310" r="9" fill="${skin}"/>
          <path d="M78 166 L182 166 L196 465 L64 465 Z" fill="${cloth}"/>
          <!-- İç Zupan Yeleği -->
          <path d="M114 166 L146 166 L142 310 L118 310 Z" fill="#f3d782"/>
          <path d="M130 172 V305" stroke="#7c2d12" stroke-width="2" stroke-dasharray="4 4"/>
          <!-- Geniş Lehistan Altın Kuşağı (Pas Kontuszowy) -->
          <rect x="82" y="302" width="96" height="28" rx="3" fill="url(#goldTrimGrad)" stroke="#78350f" stroke-width="1.5"/>
          <path d="M156 330 L166 410 L152 406 Z" fill="url(#goldTrimGrad)"/>
        `;
      } else if (state.outfit === 'muscovy_shuba') {
        torsoDesign = `
          <!-- Moskova Boyar Kürk Yakalı Uzun Şuba -->
          <path d="M76 172 L48 302 L74 310 L96 205 Z" fill="${cloth}"/>
          <path d="M184 172 L212 302 L186 310 L164 205 Z" fill="${cloth}"/>
          <circle cx="60" cy="312" r="9" fill="${skin}"/>
          <circle cx="200" cy="312" r="9" fill="${skin}"/>
          <path d="M76 166 L184 166 L204 494 L56 494 Z" fill="${cloth}"/>
          <!-- Ağır Samur Kürk Yaka ve Ön Şerit -->
          <path d="M90 164 L116 164 L118 494 L94 494 Z" fill="#3b2314"/>
          <path d="M170 164 L144 164 L142 494 L166 494 Z" fill="#3b2314"/>
          <path d="M84 164 Q130 190 176 164 L182 194 Q130 220 78 194 Z" fill="#4a2c1a" stroke="${trim}" stroke-width="1.5"/>
          <path d="M118 230 H142 M118 260 H142 M118 290 H142" stroke="${trim}" stroke-width="3.5" stroke-linecap="round"/>
        `;
      } else {
        // Kırım Tatar Deri Zırhlı Bozkır Kaftanı
        torsoDesign = `
          <path d="M78 172 L54 298 L75 304 L95 205 Z" fill="${cloth}"/>
          <path d="M182 172 L206 298 L185 304 L165 205 Z" fill="${cloth}"/>
          <circle cx="63" cy="308" r="9" fill="${skin}"/>
          <circle cx="197" cy="308" r="9" fill="${skin}"/>
          <path d="M80 166 L180 166 L190 425 L70 425 Z" fill="${cloth}" stroke="#291d16" stroke-width="1.5"/>
          <!-- Kürk Omuzluk & Deri Lamellar Plakalar -->
          <path d="M76 166 Q130 186 184 166 L188 188 Q130 206 72 188 Z" fill="#3d281c"/>
          <rect x="96" y="205" width="68" height="85" rx="6" fill="#3b2b20" stroke="${trim}" stroke-width="1.5"/>
          <path d="M96 226 H164 M96 248 H164 M96 270 H164" stroke="${trim}" stroke-width="1.5" opacity="0.7"/>
          <rect x="82" y="308" width="96" height="16" rx="2" fill="#241712" stroke="${trim}" stroke-width="1.8"/>
        `;
      }

      LY['torso-body'] = legsAndBoots + torsoDesign;

      // --- KATMAN 4: BOYUN & KAFA TABANI ---
      LY['head-base'] = `
        <path d="M115 138 L113 172 Q130 182 147 172 L145 138 Z" fill="${skin}"/>
        <path d="M115 138 L113 172 Q130 182 147 172 L145 138 Z" fill="rgba(0,0,0,0.18)"/>
        <path d="M98 92 C98 66 162 66 162 92 C162 124 152 146 130 150 C108 146 98 124 98 92 Z" fill="${skin}"/>
        <path d="M98 92 C98 66 162 66 162 92 C162 124 152 146 130 150 C108 146 98 124 98 92 Z" fill="url(#skinShadeGrad)"/>
        <path d="M104 114 Q112 124 118 128 M156 114 Q148 124 142 128" stroke="${skinDark}" stroke-width="1.2" opacity="0.45" fill="none"/>
      `;

      // --- KATMAN 5: KULAKLAR ---
      LY['ears'] = `
        <path d="M98 98 C91 96 90 114 98 117" fill="${skin}" stroke="${skinDark}" stroke-width="1.2"/>
        <path d="M162 98 C169 96 170 114 162 117" fill="${skin}" stroke="${skinDark}" stroke-width="1.2"/>
      `;

      // --- KATMAN 6: GÖZLER ---
      let eyePathL = '', eyePathR = '', irisR = 3.1;
      if (state.eyeShape === 'almond') {
        eyePathL = 'M108 102 Q115 97 122 102 Q115 106.5 108 102 Z';
        eyePathR = 'M138 102 Q145 97 152 102 Q145 106.5 138 102 Z';
      } else if (state.eyeShape === 'sharp') {
        eyePathL = 'M107 101 L115 98 L123 102.5 L115 105 Z';
        eyePathR = 'M153 101 L145 98 L137 102.5 L145 105 Z';
        irisR = 2.9;
      } else if (state.eyeShape === 'steppe') {
        eyePathL = 'M106 100.5 L115 99 L123 103 L115 104.2 Z';
        eyePathR = 'M154 100.5 L145 99 L137 103 L145 104.2 Z';
        irisR = 2.7;
      } else {
        eyePathL = 'M107 102 Q115 95.5 123 102 Q115 108 107 102 Z';
        eyePathR = 'M137 102 Q145 95.5 153 102 Q145 108 137 102 Z';
        irisR = 3.5;
      }

      LY['eyes'] = `
        <g class="eye-blink-group">
          <path d="${eyePathL}" fill="#f8fafc" stroke="#291d16" stroke-width="1.1"/>
          <path d="${eyePathR}" fill="#f8fafc" stroke="#291d16" stroke-width="1.1"/>
          <circle cx="115" cy="102" r="${irisR}" fill="${eyeHex}"/>
          <circle cx="145" cy="102" r="${irisR}" fill="${eyeHex}"/>
          <circle cx="115" cy="102" r="1.4" fill="#09070b"/>
          <circle cx="145" cy="102" r="1.4" fill="#09070b"/>
          <circle cx="114" cy="100.8" r="0.8" fill="#ffffff"/>
          <circle cx="144" cy="100.8" r="0.8" fill="#ffffff"/>
        </g>
      `;

      // --- KATMAN 7: KAŞLAR ---
      let browHtml = '';
      if (state.brow === 'eastern_arched') {
        browHtml = `
          <path d="M106 95 Q114 89 123 94.5" stroke="${hair}" stroke-width="2.9" stroke-linecap="round" fill="none"/>
          <path d="M137 94.5 Q146 89 154 95" stroke="${hair}" stroke-width="2.9" stroke-linecap="round" fill="none"/>
        `;
      } else if (state.brow === 'fierce_thick') {
        browHtml = `
          <path d="M104 91 L124 96.5" stroke="${hair}" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M156 91 L136 96.5" stroke="${hair}" stroke-width="4.2" stroke-linecap="round"/>
        `;
      } else if (state.brow === 'renaissance_thin') {
        browHtml = `
          <path d="M107 94 Q115 90 123 93.5" stroke="${hair}" stroke-width="1.9" stroke-linecap="round" fill="none"/>
          <path d="M137 93.5 Q145 90 153 94" stroke="${hair}" stroke-width="1.9" stroke-linecap="round" fill="none"/>
        `;
      } else if (state.brow === 'steppe_sharp') {
        browHtml = `
          <path d="M105 90 L118 94 L123 96" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M155 90 L142 94 L137 96" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        `;
      } else {
        browHtml = `
          <path d="M105 93.5 L124 94.5" stroke="${hair}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M136 94.5 L155 93.5" stroke="${hair}" stroke-width="3.8" stroke-linecap="round"/>
        `;
      }
      LY['eyebrows'] = browHtml;

      // --- KATMAN 8: 3D GÖLGELİ BURUN ---
      let noseHtml = '';
      if (state.nose === 'arched') {
        noseHtml = `
          <path d="M128 97 L125 116 L130 120 L135 116 L132 97 Z" fill="url(#nose3DGrad)"/>
          <path d="M128 97 Q124 108 125 117 Q130 121 135 117" stroke="${skinDark}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <path d="M127 104 Q129 109 128 115" stroke="rgba(255,255,255,0.35)" stroke-width="1.2" fill="none"/>
        `;
      } else if (state.nose === 'straight') {
        noseHtml = `
          <path d="M128 98 L127 117 L133 117 L132 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M127 117 Q130 119.5 133 117" stroke="${skinDark}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.nose === 'broad') {
        noseHtml = `
          <path d="M127 98 L123 117 L137 117 L133 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M123 116 Q130 121 137 116" stroke="${skinDark}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        `;
      } else {
        noseHtml = `
          <path d="M129 98 L128 117 L132 117 L131 98 Z" fill="url(#nose3DGrad)"/>
          <path d="M128 117 Q130 119 132 117" stroke="${skinDark}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        `;
      }
      LY['nose'] = noseHtml;

      // --- KATMAN 9: DUDAKLAR, SAKAL & BIYIK (8 KÜLTÜREL STİL) ---
      let mouthHtml = `
        <path d="M122 130 Q130 128.5 138 130 Q130 133.5 122 130 Z" fill="${skinDark}" opacity="0.85"/>
      `;
      let beardHtml = '';
      if (state.beard === 'ottoman_pala') {
        beardHtml = `
          <path d="M111 128 Q122 121 130 125 Q138 121 149 128 Q142 135 130 127.5 Q118 135 111 128 Z" fill="${hair}"/>
        `;
      } else if (state.beard === 'safavid_mustache') {
        // İnce uçları yukarı kıvrık Safevi bıyığı
        beardHtml = `
          <path d="M112 124 Q118 128 130 124.5 Q142 128 148 124" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.beard === 'italian_goatee') {
        // İtalyan / Fransız Rönesans keçi sakalı & ince bıyık
        beardHtml = `
          <path d="M117 125 Q130 121.5 143 125" stroke="${hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M124 134 L130 151 L136 134 Z" fill="${hair}"/>
        `;
      } else if (state.beard === 'polish_sarmatian') {
        // Lehistan uzun sarkık Sarmat bıyığı
        beardHtml = `
          <path d="M112 142 C113 125 123 122 130 124 C137 122 147 125 148 142" stroke="${hair}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        `;
      } else if (state.beard === 'german_forked') {
        // Alman çatal sakal ve gür bıyık
        beardHtml = `
          <path d="M101 114 C101 140 112 158 124 164 L130 150 L136 164 C148 158 159 140 159 114 C152 124 144 127 130 127 C116 127 108 124 101 114 Z" fill="${hair}"/>
          <path d="M121 130 Q130 128 139 130" stroke="${skin}" stroke-width="2" fill="none"/>
        `;
      } else if (state.beard === 'boyar_full') {
        // Moskova Boyar göğse inen uzun gür sakal
        beardHtml = `
          <path d="M98 110 C96 148 108 184 130 190 C152 184 164 148 162 110 C154 123 145 126 130 126 C115 126 106 123 98 110 Z" fill="${hair}"/>
          <path d="M121 130 Q130 128 139 130" stroke="${skin}" stroke-width="2" fill="none"/>
        `;
      } else if (state.beard === 'steppe_sparse') {
        // Kırım Tatar seyrek bozkır bıyığı ve çene tutamı
        beardHtml = `
          <path d="M115 134 C118 124 124 123 130 124.5 C136 123 142 124 145 134" stroke="${hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M126 138 Q130 153 134 138 Z" fill="${hair}"/>
        `;
      }
      LY['facial-hair'] = mouthHtml + beardHtml;

      // --- KATMAN 10: ÖN SAÇ PERÇEMLERİ & 9 KÜLTÜREL BAŞLIK ---
      let frontHair = '';
      if (state.headwear === 'none') {
        if (state.hairStyle === 'short') {
          frontHair = `<path d="M97 92 C97 64 163 64 163 92 C156 78 144 76 130 78 C116 76 104 78 97 92 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'renaissance_wavy' || state.hairStyle === 'safavid_silk') {
          frontHair = `<path d="M96 95 C95 62 165 62 164 95 C158 80 144 77 130 81 C116 77 102 80 96 95 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'french_bob' || state.hairStyle === 'slav_thick') {
          frontHair = `<path d="M95 94 C94 60 166 60 165 94 C152 84 108 84 95 94 Z" fill="${hair}"/>`;
        } else if (state.hairStyle === 'polish_czupryna') {
          // Lehistan Zaporojya / Çupryna: Yanlar kazınmış, tepede uzun perçem
          frontHair = `<path d="M120 68 C126 52 142 54 146 74 C140 82 132 88 128 96 C125 84 122 76 120 68 Z" fill="${hair}"/>`;
        }
      }

      let headwearHtml = '';
      if (state.headwear === 'kavuk') {
        // Osmanlı Kavuğu
        headwearHtml = `
          <path d="M90 86 C88 46 112 36 130 36 C148 36 172 46 170 86 C152 92 108 92 90 86 Z" fill="#f8f4ea" stroke="#d6cfc2" stroke-width="1"/>
          <path d="M92 74 Q130 86 168 74" stroke="url(#goldTrimGrad)" stroke-width="4.5" fill="none"/>
          <circle cx="130" cy="56" r="5" fill="#9e1b24" stroke="url(#goldTrimGrad)" stroke-width="1.5"/>
        `;
      } else if (state.headwear === 'safavid_taj') {
        // Safevi Kızılbaş Tacı (Tac-ı Haydari: Beyaz sarık üstünde 12 dilimli kızıl başlık ve kızıl mızrak ucu)
        headwearHtml = `
          <ellipse cx="130" cy="68" rx="39" ry="20" fill="#f8f4ea" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M95 62 L165 74 M95 74 L165 62" stroke="#d4af37" stroke-width="2.5"/>
          <path d="M116 54 L120 26 L140 26 L144 54 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1"/>
          <rect x="128" y="12" width="4" height="16" rx="1" fill="#dc2626"/>
        `;
      } else if (state.headwear === 'venetian_beret') {
        // Venedik / İtalyan Rönesans Kadife Beresi
        headwearHtml = `
          <path d="M88 76 C84 54 114 48 132 50 C152 52 176 58 172 78 C154 84 106 84 88 76 Z" fill="#7d1d29" stroke="url(#goldTrimGrad)" stroke-width="1.8"/>
          <circle cx="148" cy="66" r="4" fill="url(#goldTrimGrad)"/>
        `;
      } else if (state.headwear === 'french_plume') {
        // Fransız Tüylü Saray Şapkası
        headwearHtml = `
          <ellipse cx="128" cy="70" rx="44" ry="14" transform="rotate(-8 128 70)" fill="#1e1b2e" stroke="url(#goldTrimGrad)" stroke-width="1.8"/>
          <path d="M104 68 C106 48 148 46 152 66 Z" fill="#2e294e"/>
          <path d="M148 56 Q178 34 186 58 Q166 56 148 64 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        `;
      } else if (state.headwear === 'german_landsknecht') {
        // Alman Landsknecht Geniş Kenarlı & Çift Tüylü Şapkası
        headwearHtml = `
          <ellipse cx="130" cy="72" rx="52" ry="13" fill="#261d17" stroke="#d4af37" stroke-width="1.5"/>
          <path d="M102 70 C106 50 154 50 158 70 Z" fill="#1b365d"/>
          <path d="M98 60 Q72 34 86 24 Q98 42 106 62 Z" fill="#f8fafc"/>
          <path d="M162 60 Q188 34 174 24 Q162 42 154 62 Z" fill="#f59e0b"/>
        `;
      } else if (state.headwear === 'polish_kolpak') {
        // Lehistan Kürk Kenarlı, Sorguçlu Kalpak
        headwearHtml = `
          <path d="M98 74 L104 42 L156 42 L162 74 Z" fill="#8c1d28"/>
          <rect x="92" y="68" width="76" height="17" rx="6" fill="#3b2314" stroke="#24150c" stroke-width="1"/>
          <circle cx="130" cy="64" r="5" fill="url(#goldTrimGrad)"/>
          <path d="M130 60 Q138 26 148 22 Q134 38 130 60 Z" fill="#f8fafc"/>
        `;
      } else if (state.headwear === 'muscovy_boyar') {
        // Moskova Boyar Yüksek Silindirik Samur Kürk Şapka (Gorlatnaya)
        headwearHtml = `
          <path d="M96 80 L92 22 Q130 16 168 22 L164 80 Q130 86 96 80 Z" fill="#4a2c1a" stroke="#29170d" stroke-width="1.5"/>
          <path d="M108 22 Q130 28 152 22 L148 34 Q130 40 112 34 Z" fill="#7d1d29" stroke="url(#goldTrimGrad)" stroke-width="1.2"/>
        `;
      } else if (state.headwear === 'crimean_bork') {
        // Kırım Tatar Kürk Kenarlı Konik Bozkır Börkü
        headwearHtml = `
          <path d="M98 72 L130 32 L162 72 Z" fill="#524135" stroke="url(#goldTrimGrad)" stroke-width="1.5"/>
          <rect x="92" y="68" width="76" height="17" rx="7" fill="#291d16"/>
        `;
      }

      LY['front-headwear'] = frontHair + headwearHtml;
    return LY;}
 const E=x=>esc(x==null?'':String(x));
 const PRESET={
  osm:{skin:'wheat',hairStyle:'short',hairColor:'black',headwear:'kavuk',brow:'eastern_arched',eyeShape:'almond',eyeColor:'amber',nose:'arched',beard:'ottoman_pala',outfit:'ottoman_kaftan',outfitColor:'crimson'},
  saf:{skin:'olive',hairStyle:'safavid_silk',hairColor:'black',headwear:'safavid_taj',brow:'eastern_arched',eyeShape:'almond',eyeColor:'brown',nose:'arched',beard:'safavid_mustache',outfit:'safavid_silk',outfitColor:'emerald'},
  ven:{skin:'fair',hairStyle:'renaissance_wavy',hairColor:'darkbrown',headwear:'venetian_beret',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'hazel',nose:'straight',beard:'italian_goatee',outfit:'venetian_velvet',outfitColor:'crimson'},
  alm:{skin:'fair',hairStyle:'french_bob',hairColor:'blonde',headwear:'german_landsknecht',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'straight',beard:'german_forked',outfit:'german_doublet',outfitColor:'navy'},
  mos:{skin:'fair',hairStyle:'slav_thick',hairColor:'auburn',headwear:'muscovy_boyar',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'broad',beard:'boyar_full',outfit:'muscovy_shuba',outfitColor:'purple'},
  kir:{skin:'wheat',hairStyle:'short',hairColor:'black',headwear:'crimean_bork',brow:'steppe_sharp',eyeShape:'steppe',eyeColor:'brown',nose:'broad',beard:'steppe_sparse',outfit:'crimean_steppe',outfitColor:'earth'},
  ita:{skin:'olive',hairStyle:'renaissance_wavy',hairColor:'darkbrown',headwear:'venetian_beret',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'brown',nose:'straight',beard:'italian_goatee',outfit:'venetian_velvet',outfitColor:'emerald'},
  fra:{skin:'fair',hairStyle:'french_bob',hairColor:'darkbrown',headwear:'french_plume',brow:'renaissance_thin',eyeShape:'wide',eyeColor:'hazel',nose:'straight',beard:'italian_goatee',outfit:'french_doublet',outfitColor:'navy'},
  leh:{skin:'fair',hairStyle:'polish_czupryna',hairColor:'auburn',headwear:'polish_kolpak',brow:'fierce_thick',eyeShape:'sharp',eyeColor:'ice',nose:'straight',beard:'polish_sarmatian',outfit:'polish_kontusz',outfitColor:'crimson'}};
 const TEN={fair:'#f2d6c0',wheat:'#e6c2a2',olive:'#d4a47c',bronze:'#b07c58',dark:'#8a5a3c'};
 const SAC={black:'#1a110a',darkbrown:'#3e2614',auburn:'#8a3a1e',blonde:'#c8a468',gray:'#9a948a'};
 const GOZ={amber:'#6a5030',emerald:'#3a5a30',hazel:'#6a5030',brown:'#4a2c18',ice:'#3a4a6a'};
 const SAKAL={clean:'temiz',ottoman_pala:'biyik',safavid_mustache:'biyik',italian_goatee:'kisa',polish_sarmatian:'biyik',german_forked:'tam',boyar_full:'tam',steppe_sparse:'ince'};
 /* seçimleri oyunun mevcut yüz motoruna aktar (oyun içi portreler bunu kullanır) */
 function esitle(){const k=S.kk;S.gorunum={ten:TEN[k.skin]||'#e6c2a2',sac:SAC[k.hairColor]||'#1a110a',goz:GOZ[k.eyeColor]||'#4a2c18',yuz:k.nose==='broad'?'genis':k.nose==='thin'?'dar':'orta',sakal:S.cins==='kadin'?'yok':(SAKAL[k.beard]||'temiz')};}
 function kkHazir(){const ck=S.civ?S.civ.k:'osm';if(!S.kk||S.kk.civK!==ck){S.kk=Object.assign({civK:ck,zoom:false},PRESET[ck]||PRESET.osm);if(S.cins==='kadin')S.kk.beard='clean';esitle();}
  if(S.cins==='kadin'&&S.kk.beard!=='clean'){S.kk.beard='clean';esitle();}return S.kk;}
 function kkSvg(k){if(window.KK181)try{return window.KK181.res(k);}catch(e){}const LY=kkCiz(k);const g=(id,d,h)=>`<g class="kkl" id="kk-${id}" data-depth="${d}">${h||''}</g>`;
  return `<svg viewBox="0 0 260 620" class="kkfig" aria-hidden="true"><defs>
   <linearGradient id="skinShadeGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#000" stop-opacity=".22"/><stop offset="30%" stop-color="#000" stop-opacity="0"/><stop offset="70%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".28"/></linearGradient>
   <linearGradient id="nose3DGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#fff" stop-opacity=".22"/><stop offset="50%" stop-color="#000" stop-opacity=".06"/><stop offset="100%" stop-color="#000" stop-opacity=".34"/></linearGradient>
   <linearGradient id="goldTrimGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff0bd"/><stop offset="50%" stop-color="#d4af37"/><stop offset="100%" stop-color="#7c5e18"/></linearGradient></defs>
   ${g('zemin',-4,'<ellipse cx="130" cy="576" rx="64" ry="13" fill="rgba(0,0,0,.72)"/>')}${g('arka',-9,LY['back-cloak'])}${g('sacarka',-6,LY['back-hair'])}${g('govde',2,LY['torso-body'])}${g('bas',5,LY['head-base'])}${g('kulak',3.5,LY['ears'])}${g('goz',7.5,LY['eyes'])}${g('kas',9,LY['eyebrows'])}${g('burun',11.5,LY['nose'])}${g('sakal',10,LY['facial-hair'])}${g('basl',13,LY['front-headwear'])}</svg>`;}
 const GRUP=[['skin','Ten','1. TEN RENGİ'],['hair','Saç & Başlık','2. SAÇ & BAŞLIK'],['brow','Kaş','3. KAŞ YAPISI'],['eye','Göz','4. GÖZ ŞEKLİ & RENGİ'],['nose','Burun','5. BURUN KEMERİ'],['beard','Sakal','6. SAKAL & BIYIK'],['outfit','Kıyafet','7. KIYAFET & ZIRH']];
 const chips=(key,arr,k,cls)=>arr.map(x=>`<button class="kkc ${k[key]===x.id?'on':''}" data-a="kkSet" data-k="${key}" data-v="${x.id}">${x.label}</button>`).join('');
 const dots=(key,arr,k)=>arr.map(x=>`<button class="kkd ${k[key]===x.id?'on':''}" data-a="kkSet" data-k="${key}" data-v="${x.id}" title="${x.name}" aria-label="${x.name}" style="background:${x.hex}"></button>`).join('');
 function kkKontrol(k,kadin){
  const baslik=(id,ad,ek)=>`<div class="kkh"><b>${ad}</b>${ek?`<span>${ek}</span>`:''}</div>`;
  const cn=SKIN_TONES.find(x=>x.id===k.skin);
  return `<div class="kkg" id="kkg-skin">${baslik('skin','1. TEN RENGİ',cn?cn.name:'')}<div class="kkdr">${dots('skin',SKIN_TONES,k)}</div></div>
  <div class="kkg" id="kkg-hair">${baslik('hair','2. SAÇ & BAŞLIK','')}<small>Saç kesimi</small><div class="kkgr">${chips('hairStyle',window.KK181?window.KK181.saclar(kadin):HAIR_STYLES,k)}</div><small>Saç & sakal rengi</small><div class="kkdr">${dots('hairColor',HAIR_COLORS,k)}</div><small>Başlık / serpuş / kalpak</small><div class="kkgr">${chips('headwear',HEADWEAR_STYLES,k)}</div></div>
  <div class="kkg" id="kkg-brow">${baslik('brow','3. KAŞ YAPISI','')}<div class="kkgr">${chips('brow',BROW_STYLES,k)}</div></div>
  <div class="kkg" id="kkg-eye">${baslik('eye','4. GÖZ ŞEKLİ & RENGİ','')}<div class="kkgr k3">${chips('eyeShape',EYE_SHAPES,k)}</div><small>İris rengi</small><div class="kkdr">${dots('eyeColor',EYE_COLORS,k)}</div></div>
  <div class="kkg" id="kkg-nose">${baslik('nose','5. BURUN KEMERİ','')}<div class="kkgr">${chips('nose',NOSE_STYLES,k)}</div></div>
  ${kadin?'':`<div class="kkg" id="kkg-beard">${baslik('beard','6. SAKAL & BIYIK','')}<div class="kkgr">${chips('beard',window.KK181?BEARD_STYLES.concat([{id:'short_full',label:'Kısa Dolgun Sakal'}]):BEARD_STYLES,k)}</div></div>`}
  <div class="kkg" id="kkg-outfit">${baslik('outfit','7. KIYAFET & ZIRH','')}<div class="kkgr">${chips('outfit',window.KK181?window.KK181.kiyafetler(kadin):OUTFIT_STYLES,k)}</div><small>Kumaş & kaftan rengi</small><div class="kkdr">${dots('outfitColor',OUTFIT_COLORS,k)}</div></div>`;}
 ekranKimlik=function(){const c=S.civ,sh=S.dogum&&CITIES[S.dogum]?CITIES[S.dogum].ad:'',k=kkHazir(),kadin=S.cins==='kadin';
  const tab=GRUP.filter(g=>!(kadin&&g[0]==='beard')).map(g=>`<button class="kkt" data-a="kkGit" data-k="${g[0]}">${g[1]}</button>`).join('');
  return `${adimlar(0)}<div class="win kkw"><h3>❖ Karakterini oluştur</h3>
  <div class="kkst" id="kkSahne"><div class="kkis"></div><div class="kkust"><button class="kkb" data-a="kkZoom">${k.zoom?'🧍 Boydan':'🔍 Yüz'}</button><button class="kkb" data-a="kkRast">🎲 Kültüre uygun</button></div>
   <div class="kkrig ${k.zoom?'zoom':''}"><div class="kkbr">${kkSvg(k)}</div></div><div class="kkkaide"></div>
   <div class="kkmini" title="Oyun içi yüzün">${oyuncuPortre('notr','gk')}</div><div class="kkipu">↔ Parmağınla kaydır</div></div>
  <div class="sec" data-gorkutu="1"><div class="civd" style="margin:0 0 10px"><b>🏛 ${E(c?c.ad:'')}</b>${sh?' · '+E(sh):''}<br><span class="muted">${E(c?c.bolge:'')}</span> <button class="mini" data-a="medDegis" style="margin-left:6px">Değiştir</button></div>
  <label>Adın</label><input type="text" id="ad" maxlength="24" value="${E(S.ad)}" placeholder="örn. Ömer" autocomplete="off">
  <button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button>
  <label>Cinsiyet</label><div class="seg"><button data-a="cins" data-v="erkek" class="${S.cins==='erkek'?'on':''}">Erkek</button><button data-a="cins" data-v="kadin" class="${S.cins==='kadin'?'on':''}">Kadın</button></div></div>
  <div class="kktabs">${tab}</div><div class="sec kkpanel">${kkKontrol(k,kadin)}<p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak. Köşedeki küçük resim oyun içi yüzünü gösterir.</p></div>
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kimlikIleri">İleri →</button></div></div>`;};
 /* ---- stil ---- */
 try{const css=`.kkw{padding-bottom:12px}.kkst{position:sticky;top:0;z-index:30;height:304px;margin:0 -2px 10px;border-radius:14px;overflow:hidden;border:1px solid rgba(212,175,55,.4);background:radial-gradient(circle at 50% 24%,#3a2230 0%,#1a1018 55%,#0a070c 100%);box-shadow:0 8px 24px rgba(0,0,0,.6);touch-action:pan-y}
.kkis{position:absolute;left:50%;top:14%;width:200px;height:200px;margin-left:-100px;border-radius:50%;background:rgba(245,170,60,.22);filter:blur(30px);animation:kkt 2.8s ease-in-out infinite;pointer-events:none}
@keyframes kkt{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.1)}}
.kkust{position:absolute;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;z-index:5}
.kkb{background:rgba(10,6,12,.72);border:1px solid rgba(212,175,55,.5);color:#f3e2b0;border-radius:12px;padding:6px 10px;font-size:12px;font-weight:700}
.kkrig{position:absolute;inset:36px 0 16px;display:flex;align-items:center;justify-content:center;transition:transform .65s cubic-bezier(.22,1,.36,1);transform-origin:50% 19%}
.kkrig.zoom{transform:scale(2.55) translateY(7%)}
.kkbr{width:100%;height:100%;display:flex;align-items:center;justify-content:center;animation:kkn 4.2s ease-in-out infinite;transform-origin:center 80%}
@keyframes kkn{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.008)}}
.kkfig{height:244px!important;width:auto!important;max-width:none!important;overflow:visible;filter:drop-shadow(0 14px 18px rgba(0,0,0,.8))}
.kkl{will-change:transform}
.kkkaide{position:absolute;left:50%;bottom:4px;width:170px;height:24px;margin-left:-85px;border-radius:50%;border:1.5px solid #d4af37;background:#17121b;box-shadow:0 0 0 4px rgba(212,175,55,.12);z-index:0}
.kkmini{position:absolute;right:8px;bottom:8px;width:54px;height:64px;border-radius:9px;overflow:hidden;border:2px solid #e8c25a;box-shadow:0 3px 8px rgba(0,0,0,.6);z-index:5}
.kkmini svg{width:100%;height:100%;display:block;border:0!important;box-shadow:none!important;border-radius:0!important}
.kkipu{position:absolute;left:8px;bottom:8px;font-size:10px;color:#e8d4a0;background:rgba(0,0,0,.55);border-radius:10px;padding:2px 8px;z-index:5;pointer-events:none}
.kktabs{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.kktabs::-webkit-scrollbar{display:none}
.kkt{flex:0 0 auto;border:1px solid rgba(212,175,55,.3);background:rgba(8,6,10,.6);color:#e6d9b8;border-radius:10px;padding:6px 11px;font-size:12px;font-weight:700;white-space:nowrap}
.kkg{background:linear-gradient(145deg,rgba(28,21,33,.85),rgba(14,11,18,.92));border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:10px;margin:0 0 10px;scroll-margin-top:320px}
.kkg small{display:block;color:#a99f88;font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;margin:8px 0 5px}
.kkh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.kkh b{font-size:12.5px;color:#f0d98a;letter-spacing:.5px}.kkh span{font-size:11px;color:#a99f88}
.kkgr{display:grid;grid-template-columns:1fr 1fr;gap:6px}.kkgr.k3{grid-template-columns:1fr 1fr 1fr}
.kkc{background:rgba(8,6,10,.65);border:1px solid rgba(212,175,55,.2);color:#d6cfc2;border-radius:11px;padding:8px 6px;font-size:11.5px;line-height:1.25;text-align:center}
.kkc.on{background:linear-gradient(180deg,rgba(212,175,55,.3),rgba(124,94,24,.2));border-color:#f3d782;color:#fff3c4;font-weight:700;box-shadow:0 0 12px rgba(212,175,55,.22)}
.kkdr{display:flex;flex-wrap:wrap;gap:12px;padding:3px 2px}
.kkd{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.35);padding:0}
.kkd.on{transform:scale(1.18);box-shadow:0 0 0 2px #0d0a10,0 0 0 4px #f3d782}
@media (prefers-reduced-motion:reduce){.kkbr,.kkis{animation:none}}`;
  const el=document.createElement('style');el.textContent=css;document.head.appendChild(el);}catch(e){}
 /* ---- olaylar ---- */
 function yenile(){/* sayfayı yeniden çizmeden yalnız figür, panel ve küçük resmi güncelle: kaydırma yerinde kalır */
  try{const k=kkHazir(),kadin=S.cins==='kadin',br=document.querySelector('.kkbr'),pn=document.querySelector('.kkpanel'),mi=document.querySelector('.kkmini'),rig=document.querySelector('.kkrig'),zb=document.querySelector('[data-a="kkZoom"]');
   if(!br||!pn){const y=window.scrollY;render();window.scrollTo(0,y);return;}
   const y=window.scrollY,ph=pn.getBoundingClientRect().height;
   br.innerHTML=kkSvg(k);pn.innerHTML=kkKontrol(k,kadin)+'<p class="note">Bu yüz; envanterde, düğünde, sohbetlerde ve ara sahnelerde seninle olacak. Köşedeki küçük resim oyun içi yüzünü gösterir.</p>';
   if(mi)mi.innerHTML=oyuncuPortre('notr','gk');if(rig)rig.classList.toggle('zoom',!!k.zoom);if(zb)zb.textContent=k.zoom?'🧍 Boydan':'🔍 Yüz';
   if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y);}catch(e){const y=window.scrollY;render();window.scrollTo(0,y);}}
 if(document.body){document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b||!S||S.ekran!=='kimlik')return;const a=b.dataset.a,dur=()=>{ev.stopImmediatePropagation();ev.preventDefault();};
   if(a==='kkSet'){dur();const k=kkHazir();k[b.dataset.k]=b.dataset.v;if(['brow','eyeShape','eyeColor','nose'].includes(b.dataset.k)&&!k.zoom)k.zoom=true;if(b.dataset.k==='outfit'&&k.zoom)k.zoom=false;esitle();const ad=document.getElementById('ad');if(ad&&ad.value.trim())S.ad=ad.value.trim();yenile();return;}
   if(a==='kkZoom'){dur();const k=kkHazir();k.zoom=!k.zoom;const r=document.querySelector('.kkrig');if(r)r.classList.toggle('zoom',k.zoom);b.textContent=k.zoom?'🧍 Boydan':'🔍 Yüz';return;}
   if(a==='kkRast'){dur();const k=kkHazir(),p=PRESET[S.civ?S.civ.k:'osm']||PRESET.osm,pk=arr=>arr[Math.floor(Math.random()*arr.length)].id;Object.assign(k,p);k.eyeColor=pk(EYE_COLORS);k.eyeShape=pk(EYE_SHAPES);k.nose=pk(NOSE_STYLES);k.outfitColor=pk(OUTFIT_COLORS);k.hairColor=pk(HAIR_COLORS);if(S.cins==='kadin')k.beard='clean';esitle();yenile();return;}
   if(a==='kkGit'){dur();const g=document.getElementById('kkg-'+b.dataset.k);if(g)g.scrollIntoView({behavior:'smooth',block:'start'});return;}
  }catch(e){}},true);
  /* paralaks: sahnede parmak/fare hareketi katmanları kaydırır */
  let tx=0,ty=0,cx=0,cy=0,run=false;
  const nokta=(x,y)=>{const s=document.getElementById('kkSahne');if(!s)return;const r=s.getBoundingClientRect();tx=Math.max(-1,Math.min(1,((x-r.left)/r.width)*2-1));ty=Math.max(-1,Math.min(1,((y-r.top)/r.height)*2-1));};
  document.addEventListener('mousemove',e=>nokta(e.clientX,e.clientY),{passive:true});
  document.addEventListener('touchmove',e=>{if(e.touches&&e.touches[0])nokta(e.touches[0].clientX,e.touches[0].clientY);},{passive:true});
  document.addEventListener('touchend',()=>{tx=0;ty=0;},{passive:true});
  function dongu(){const s=document.getElementById('kkSahne');if(!s||document.hidden||!S||S.ekran!=='kimlik'){run=false;return;}
   cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;const z=(S.kk&&S.kk.zoom)?.55:1;s.querySelectorAll('.kkl').forEach(l=>{const d=parseFloat(l.dataset.depth||'0');l.style.transform=`translate3d(${(cx*d*z).toFixed(2)}px,${(cy*d*.45*z).toFixed(2)}px,0)`;});requestAnimationFrame(dongu);}
  const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!run&&S&&S.ekran==='kimlik'&&document.getElementById('kkSahne')){run=true;requestAnimationFrame(dongu);}}catch(e){}return r;};}

})();
