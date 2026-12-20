/**
 * svg.js — Seluruh ilustrasi SVG kustom bergaya kartun 3D glossy (volumetric gradients,
 * highlight, shadow) yang ringan, tajam di LCD maupun HP, dan siap dianimasikan.
 */

const SVG = {
  logo() {
    return `
      <svg viewBox="0 0 80 80" class="svg-logo" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gLogoSphere" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="55%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </radialGradient>
          <linearGradient id="gLogoBolt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="55%" stop-color="#FACC15"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="43" r="35" fill="#1E3A8A" opacity="0.25"/>
        <circle cx="40" cy="40" r="35" fill="url(#gLogoSphere)" stroke="#1E40AF" stroke-width="3.5"/>
        <ellipse cx="29" cy="22" rx="12" ry="6" fill="#FFFFFF" opacity="0.42" transform="rotate(-26 29 22)"/>
        <path d="M44 13 L24 43 H39 L34 67 L57 35 H42 Z" fill="url(#gLogoBolt)" stroke="#78350F" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="38" cy="39" r="2.3" fill="#132238"/>
        <circle cx="45" cy="39" r="2.3" fill="#132238"/>
        <path d="M39 44 Q41.5 47.5 44 44" fill="none" stroke="#132238" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  },

  senter(aktif = false) {
    return `
      <svg viewBox="0 0 280 180" class="svg-benda ${aktif ? 'is-active' : ''}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gSenterBodyOn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="45%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </linearGradient>
          <linearGradient id="gSenterBodyOff" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#94A3B8"/>
            <stop offset="50%" stop-color="#64748B"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <linearGradient id="gSenterHeadOn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FDE047"/>
            <stop offset="55%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
          <linearGradient id="gSenterBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0.18"/>
          </linearGradient>
        </defs>

        <!-- Bayangan lantai 3D -->
        <ellipse cx="108" cy="144" rx="78" ry="12" fill="#93C5FD" opacity="0.45"/>

        <!-- Berkas cahaya 3D saat aktif -->
        <g class="senter-beams">
          <polygon points="184,52 276,16 276,164 184,128" fill="url(#gSenterBeam)"/>
          <polygon points="184,66 272,42 272,138 184,114" fill="#FDE047" opacity="0.45"/>
          <path d="M238 28 L242 18 L246 28 L256 32 L246 36 L242 46 L238 36 L228 32 Z" fill="#F59E0B" class="sparkle"/>
          <path d="M254 134 L257 126 L260 134 L268 137 L260 140 L257 148 L254 140 L246 137 Z" fill="#F97316" class="sparkle delay-1"/>
          <circle cx="222" cy="90" r="7" fill="#FFFFFF" opacity="0.88" class="sparkle delay-2"/>
        </g>

        <!-- Badan silinder 3D -->
        <rect x="26" y="62" width="116" height="56" rx="20" fill="${aktif ? 'url(#gSenterBodyOn)' : 'url(#gSenterBodyOff)'}" stroke="#132238" stroke-width="4"/>
        <rect x="38" y="68" width="90" height="12" rx="6" fill="#FFFFFF" opacity="0.38"/>

        <!-- Tombol geser 3D -->
        <rect x="72" y="51" width="32" height="15" rx="7" fill="${aktif ? '#FACC15' : '#CBD5E1'}" stroke="#132238" stroke-width="3.5"/>
        <rect x="77" y="54" width="22" height="4" rx="2" fill="#FFFFFF" opacity="0.5"/>

        <!-- Kepala corong senter 3D -->
        <path d="M136 60 L176 44 Q188 42 188 54 V126 Q188 138 176 136 L136 120 Z" fill="${aktif ? 'url(#gSenterHeadOn)' : '#475569'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
        <path d="M144 63 L175 50 V62 L144 71 Z" fill="#FFFFFF" opacity="0.35"/>
        <ellipse cx="185" cy="90" rx="11" ry="40" fill="${aktif ? '#FEF9C3' : '#CBD5E1'}" stroke="#132238" stroke-width="4"/>
        <ellipse cx="184" cy="82" rx="5" ry="20" fill="#FFFFFF" opacity="0.65"/>

        <!-- Wajah lucu pada senter -->
        <circle cx="62" cy="92" r="4.8" fill="#132238"/>
        <circle cx="88" cy="92" r="4.8" fill="#132238"/>
        <circle cx="63.5" cy="90" r="1.7" fill="#FFFFFF"/>
        <circle cx="89.5" cy="90" r="1.7" fill="#FFFFFF"/>
        ${aktif
          ? '<path d="M68 100 Q75 110 82 100" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="52" cy="99" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.85"/><ellipse cx="98" cy="99" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.85"/>'
          : '<line x1="69" y1="102" x2="81" y2="102" stroke="#132238" stroke-width="3" stroke-linecap="round"/>'}

        <!-- Ikon baterai 3D mini -->
        <rect x="108" y="79" width="21" height="24" rx="5" fill="#DCFCE7" stroke="#132238" stroke-width="2.5"/>
        <rect x="114" y="74" width="9" height="5" rx="1.5" fill="#132238"/>
        <path d="M120 84 L114 92 H119 L117 99 L125 90 H120 Z" fill="#16A34A"/>
      </svg>`;
  },

  kipas(aktif = false) {
    return `
      <svg viewBox="0 0 280 180" class="svg-benda ${aktif ? 'is-active' : ''}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gKipasBaseOn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#A855F7"/>
            <stop offset="100%" stop-color="#5B21B6"/>
          </linearGradient>
          <radialGradient id="gKipasHubOn" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FDE047"/>
            <stop offset="100%" stop-color="#D97706"/>
          </radialGradient>
          <linearGradient id="gBladeOn" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
        </defs>

        <ellipse cx="128" cy="166" rx="68" ry="10" fill="#93C5FD" opacity="0.45"/>

        <!-- Garis angin 3D saat aktif -->
        <g class="kipas-winds">
          <path d="M210 56 Q234 46 254 58" fill="none" stroke="#0EA5E9" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M218 90 Q244 82 266 90" fill="none" stroke="#0284C7" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M210 124 Q234 114 254 126" fill="none" stroke="#0EA5E9" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="246" cy="40" r="4.5" fill="#7DD3FC" class="sparkle"/>
          <circle cx="258" cy="112" r="4" fill="#38BDF8" class="sparkle delay-1"/>
        </g>

        <!-- Leher & Alas 3D -->
        <rect x="115" y="122" width="26" height="36" rx="8" fill="#64748B" stroke="#132238" stroke-width="4"/>
        <rect x="119" y="126" width="7" height="24" rx="3" fill="#CBD5E1" opacity="0.5"/>
        <path d="M76 164 Q76 146 96 146 H160 Q180 146 180 164 Z" fill="${aktif ? 'url(#gKipasBaseOn)' : '#475569'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
        <rect x="96" y="149" width="64" height="4" rx="2" fill="#FFFFFF" opacity="0.32"/>
        <circle cx="110" cy="156" r="4.2" fill="#FDE047" stroke="#132238" stroke-width="2"/>
        <circle cx="128" cy="156" r="4.2" fill="#F97316" stroke="#132238" stroke-width="2"/>
        <circle cx="146" cy="156" r="4.2" fill="#22C55E" stroke="#132238" stroke-width="2"/>

        <!-- Rangka luar 3D -->
        <circle cx="128" cy="76" r="61" fill="#BAE6FD" stroke="#132238" stroke-width="5"/>
        <circle cx="128" cy="76" r="53" fill="#FFFFFF" stroke="#60A5FA" stroke-width="3" stroke-dasharray="6 5"/>

        <!-- Baling-baling 3D -->
        <g class="kipas-blades">
          <path d="M128 76 C104 42 128 24 148 40 C158 48 142 66 128 76 Z" fill="${aktif ? 'url(#gBladeOn)' : '#94A3B8'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C162 52 180 76 164 96 C156 106 138 90 128 76 Z" fill="${aktif ? '#60A5FA' : '#CBD5E1'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C152 110 128 128 108 112 C98 104 114 86 128 76 Z" fill="${aktif ? 'url(#gBladeOn)' : '#94A3B8'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C94 100 76 76 92 56 C100 46 118 62 128 76 Z" fill="${aktif ? '#60A5FA' : '#CBD5E1'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        </g>

        <!-- Pusat kipas 3D -->
        <circle cx="128" cy="76" r="20" fill="${aktif ? 'url(#gKipasHubOn)' : '#94A3B8'}" stroke="#132238" stroke-width="4"/>
        <ellipse cx="122" cy="66" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-20 122 66)"/>
        <circle cx="122" cy="74" r="3" fill="#132238"/>
        <circle cx="134" cy="74" r="3" fill="#132238"/>
        ${aktif
          ? '<path d="M122 82 Q128 88 134 82" fill="none" stroke="#132238" stroke-width="2.6" stroke-linecap="round"/>'
          : '<line x1="123" y1="83" x2="133" y2="83" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>'}
      </svg>`;
  },

  panahAliran() {
    return `
      <svg viewBox="0 0 64 32" class="svg-panah" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="4" y1="16" x2="48" y2="16" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" class="flow-line"/>
        <path d="M40 7 L56 16 L40 25" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  },

  adik(mood = 'sedih') {
    const isHappy = mood === 'gembira';
    return `
      <svg viewBox="0 0 280 240" class="svg-adik" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gSkin" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#FFEDD5"/>
            <stop offset="70%" stop-color="#FED7AA"/>
            <stop offset="100%" stop-color="#FDBA74"/>
          </radialGradient>
          <linearGradient id="gShirtHappy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="gShirtSad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
          <linearGradient id="gToyCar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FB7185"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
        </defs>

        <ellipse cx="140" cy="214" rx="116" ry="18" fill="#BFDBFE"/>

        <!-- Karakter Adik 3D -->
        <g transform="translate(18, 8)">
          <path d="M52 150 Q80 132 108 150 L118 202 H42 Z" fill="${isHappy ? 'url(#gShirtHappy)' : 'url(#gShirtSad)'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <path d="M58 154 Q80 144 102 154" fill="none" stroke="#FFFFFF" stroke-width="3.5" opacity="0.4" stroke-linecap="round"/>
          ${isHappy
            ? '<path d="M50 162 L24 126" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/><path d="M110 162 L136 126" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/>'
            : '<path d="M52 162 L38 192" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/><path d="M108 162 L124 190" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/>'}

          <!-- Kepala 3D -->
          <circle cx="80" cy="96" r="46" fill="url(#gSkin)" stroke="#132238" stroke-width="4"/>
          <path d="M36 92 C34 46 126 42 124 92 C112 72 96 68 80 74 C64 66 48 72 36 92 Z" fill="#1E293B" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>
          <path d="M56 64 Q80 56 102 64" fill="none" stroke="#64748B" stroke-width="3.5" opacity="0.45" stroke-linecap="round"/>
          <path d="M74 52 Q84 36 94 52" fill="#1E293B" stroke="#132238" stroke-width="3" stroke-linecap="round"/>

          <ellipse cx="52" cy="108" rx="7.5" ry="4.8" fill="#FCA5A5" opacity="0.8"/>
          <ellipse cx="108" cy="108" rx="7.5" ry="4.8" fill="#FCA5A5" opacity="0.8"/>

          <g class="adik-eyes">
            <ellipse cx="64" cy="96" rx="7" ry="8.5" fill="#132238"/>
            <ellipse cx="96" cy="96" rx="7" ry="8.5" fill="#132238"/>
            <circle cx="66.5" cy="93" r="2.6" fill="#FFFFFF"/>
            <circle cx="98.5" cy="93" r="2.6" fill="#FFFFFF"/>
          </g>

          ${isHappy
            ? '<path d="M56 80 Q64 74 72 80" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M88 80 Q96 74 104 80" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M65 112 Q80 128 95 112 Z" fill="#EF4444" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>'
            : '<path d="M56 82 L71 78" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M104 82 L89 78" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M67 121 Q80 110 93 121" fill="none" stroke="#132238" stroke-width="3.5" stroke-linecap="round"/><path d="M106 102 Q112 110 106 116 Q100 110 106 102 Z" fill="#38BDF8"/>'}
        </g>

        <!-- Mobil mainan 3D -->
        <g transform="translate(152, 134)">
          <rect x="6" y="34" width="96" height="32" rx="12" fill="url(#gToyCar)" stroke="#132238" stroke-width="4"/>
          <rect x="14" y="38" width="72" height="7" rx="3.5" fill="#FFFFFF" opacity="0.35"/>
          <path d="M24 34 L36 12 H76 L88 34 Z" fill="#FCA5A5" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <rect x="40" y="18" width="32" height="12" rx="4" fill="#E0F2FE" stroke="#132238" stroke-width="2.5"/>
          <circle cx="30" cy="68" r="14" fill="#334155" stroke="#132238" stroke-width="4"/>
          <circle cx="30" cy="68" r="5" fill="#CBD5E1"/>
          <circle cx="80" cy="68" r="14" fill="#334155" stroke="#132238" stroke-width="4"/>
          <circle cx="80" cy="68" r="5" fill="#CBD5E1"/>

          ${isHappy ? '' : `
          <g transform="translate(46, -68)">
            <rect x="0" y="0" width="58" height="34" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="3"/>
            <rect x="58" y="10" width="6" height="14" rx="2" fill="#B91C1C"/>
            <rect x="7" y="7" width="11" height="20" rx="2" fill="#EF4444"/>
            <path d="M36 9 L48 25 M48 9 L36 25" stroke="#B91C1C" stroke-width="3.5" stroke-linecap="round"/>
          </g>`}
        </g>
      </svg>`;
  },

  kartuEnergiL2(id) {
    if (id === 'udara') {
      return `
        <svg viewBox="0 0 120 96" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="108" height="84" rx="18" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="2.5"/>
          <path d="M16 38 H72 C84 38 84 20 70 20 C62 20 60 26 60 28" fill="none" stroke="#0284C7" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M22 56 H88 C100 56 100 74 86 74 C78 74 76 68 76 66" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M30 72 H58" fill="none" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/>
          <circle cx="94" cy="30" r="5.5" fill="#0EA5E9"/>
        </svg>`;
    }
    if (id === 'air') {
      return `
        <svg viewBox="0 0 120 96" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="gDrop" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stop-color="#93C5FD"/>
              <stop offset="55%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </radialGradient>
          </defs>
          <rect x="6" y="6" width="108" height="84" rx="18" fill="#DBEAFE" stroke="#93C5FD" stroke-width="2.5"/>
          <path d="M60 15 C38 43 32 55 32 63 A28 28 0 0 0 88 63 C88 55 82 43 60 15 Z" fill="url(#gDrop)" stroke="#132238" stroke-width="3.8" stroke-linejoin="round"/>
          <ellipse cx="48" cy="56" rx="5.5" ry="11" fill="#FFFFFF" opacity="0.6" transform="rotate(-18 48 56)"/>
          <circle cx="53" cy="64" r="2.8" fill="#132238"/>
          <circle cx="67" cy="64" r="2.8" fill="#132238"/>
          <path d="M55 72 Q60 76 65 72" fill="none" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    if (id === 'batu') {
      return `
        <svg viewBox="0 0 120 96" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="108" height="84" rx="18" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2.5"/>
          <path d="M22 72 L32 36 L60 22 L92 40 L98 72 Q98 80 86 80 H34 Q22 80 22 72 Z" fill="#94A3B8" stroke="#132238" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M32 36 L60 46 L92 40" fill="none" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="50" cy="58" r="2.8" fill="#132238"/>
          <circle cx="70" cy="58" r="2.8" fill="#132238"/>
          <line x1="55" y1="68" x2="65" y2="68" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 120 96" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="108" height="84" rx="18" fill="#FEF3C7" stroke="#FCD34D" stroke-width="2.5"/>
        <line x1="60" y1="10" x2="60" y2="19" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="26" y1="26" x2="34" y2="32" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="94" y1="26" x2="86" y2="32" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60" cy="44" r="22" fill="#FEF08A" stroke="#132238" stroke-width="3.8"/>
        <ellipse cx="52" cy="34" rx="6" ry="9" fill="#FFFFFF" opacity="0.65" transform="rotate(24 52 34)"/>
        <rect x="49" y="64" width="22" height="16" rx="5" fill="#94A3B8" stroke="#132238" stroke-width="3.5"/>
        <circle cx="53" cy="43" r="2.8" fill="#132238"/>
        <circle cx="67" cy="43" r="2.8" fill="#132238"/>
        <path d="M54 50 Q60 55 66 50" fill="none" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
  },

  balonMengapung() {
    return `
      <svg viewBox="0 0 140 160" class="svg-balon-float" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gBalloon3d" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FDA4AF"/>
            <stop offset="50%" stop-color="#F43F5E"/>
            <stop offset="100%" stop-color="#BE123C"/>
          </radialGradient>
        </defs>
        <path d="M70 106 Q62 126 74 140 T68 156" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="64,106 76,106 70,96" fill="#E11D48" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="70" cy="54" rx="44" ry="48" fill="url(#gBalloon3d)" stroke="#132238" stroke-width="4"/>
        <ellipse cx="51" cy="33" rx="11" ry="18" fill="#FFFFFF" opacity="0.52" transform="rotate(24 51 33)"/>
        <circle cx="56" cy="54" r="4" fill="#132238"/>
        <circle cx="84" cy="54" r="4" fill="#132238"/>
        <circle cx="57.5" cy="52.5" r="1.4" fill="#fff"/><circle cx="85.5" cy="52.5" r="1.4" fill="#fff"/>
        <path d="M60 66 Q70 76 80 66" fill="none" stroke="#132238" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
  },

  kotakMisteri() {
    return `
      <svg viewBox="0 0 180 140" class="svg-kotak-open" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gBoxBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FDBA74"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
        </defs>
        <polygon points="50,62 24,8 156,8 130,62" fill="#FEF08A" opacity="0.78"/>
        <path d="M90 16 L94 26 L104 30 L94 34 L90 44 L86 34 L76 30 L86 26 Z" fill="#F59E0B" class="sparkle"/>
        <g transform="rotate(-18 42 62)">
          <rect x="28" y="34" width="112" height="22" rx="8" fill="#F97316" stroke="#132238" stroke-width="4"/>
          <rect x="74" y="34" width="20" height="22" fill="#FDE047" stroke="#132238" stroke-width="3"/>
        </g>
        <rect x="38" y="62" width="104" height="64" rx="14" fill="url(#gBoxBody)" stroke="#132238" stroke-width="4"/>
        <rect x="80" y="62" width="20" height="64" fill="#FDE047" stroke="#132238" stroke-width="3"/>
        <circle cx="62" cy="96" r="3.8" fill="#132238"/>
        <circle cx="118" cy="96" r="3.8" fill="#132238"/>
        <path d="M84 106 Q90 112 96 106" fill="none" stroke="#132238" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  },

  langkahRakit(nomor) {
    const commonStyle = 'stroke="#132238" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    if (nomor === 1) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="10" y="10" width="300" height="190" rx="24" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
          <line x1="48" y1="108" x2="272" y2="108" stroke="#D97706" stroke-width="11" stroke-linecap="round"/>
          <line x1="56" y1="105" x2="264" y2="105" stroke="#FDE68A" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
          <rect x="92" y="96" width="136" height="24" rx="9" fill="#38BDF8" ${commonStyle}/>
          <rect x="98" y="100" width="124" height="6" rx="3" fill="#FFFFFF" opacity="0.45"/>
          <ellipse cx="64" cy="108" rx="19" ry="39" fill="#EF4444" ${commonStyle}/>
          <ellipse cx="59" cy="96" rx="6" ry="18" fill="#FFFFFF" opacity="0.3"/>
          <ellipse cx="256" cy="108" rx="19" ry="39" fill="#EF4444" ${commonStyle}/>
          <ellipse cx="251" cy="96" rx="6" ry="18" fill="#FFFFFF" opacity="0.3"/>
          <path d="M160 44 V78 M148 66 L160 78 L172 66" fill="none" stroke="#2563EB" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow"/>
          <text x="160" y="176" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#1E3A8A">1 Poros = 1 Sedotan + 1 Tusuk + 2 Tutup</text>
        </svg>`;
    }
    if (nomor === 2) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="10" y="10" width="300" height="190" rx="24" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
          <rect x="74" y="54" width="156" height="66" rx="22" fill="#93C5FD" ${commonStyle}/>
          <rect x="86" y="62" width="128" height="12" rx="6" fill="#FFFFFF" opacity="0.5"/>
          <rect x="230" y="72" width="24" height="30" rx="6" fill="#0284C7" ${commonStyle}/>
          <rect x="102" y="114" width="32" height="14" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <rect x="176" y="114" width="32" height="14" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <circle cx="118" cy="134" r="24" fill="#EF4444" ${commonStyle}/>
          <circle cx="118" cy="134" r="8" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <circle cx="192" cy="134" r="24" fill="#EF4444" ${commonStyle}/>
          <circle cx="192" cy="134" r="8" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <line x1="80" y1="162" x2="236" y2="162" stroke="#16A34A" stroke-width="4" stroke-dasharray="8 6"/>
          <text x="160" y="186" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#15803D">Tempel 2 poros sejajar di bawah botol</text>
        </svg>`;
    }
    if (nomor === 3) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="10" y="10" width="300" height="190" rx="24" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
          <rect x="140" y="96" width="128" height="22" rx="8" fill="#38BDF8" ${commonStyle}/>
          <rect x="146" y="100" width="114" height="5" rx="2.5" fill="#FFFFFF" opacity="0.45"/>
          <ellipse cx="96" cy="107" rx="48" ry="38" fill="#F43F5E" ${commonStyle}/>
          <ellipse cx="80" cy="90" rx="15" ry="9" fill="#FFFFFF" opacity="0.48" transform="rotate(-18 80 90)"/>
          <rect x="136" y="90" width="18" height="34" rx="5" fill="#F59E0B" ${commonStyle}/>
          <path d="M145 50 V82 M134 70 L145 82 L156 70" fill="none" stroke="#EA580C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow"/>
          <text x="160" y="176" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#9A3412">Ikat erat balon pada ujung sedotan</text>
        </svg>`;
    }
    if (nomor === 4) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="10" y="10" width="300" height="190" rx="24" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
          <rect x="86" y="96" width="148" height="54" rx="20" fill="#93C5FD" ${commonStyle}/>
          <rect x="96" y="103" width="118" height="10" rx="5" fill="#FFFFFF" opacity="0.5"/>
          <rect x="234" y="110" width="20" height="24" rx="5" fill="#0284C7" ${commonStyle}/>
          <circle cx="122" cy="154" r="20" fill="#EF4444" ${commonStyle}/>
          <circle cx="122" cy="154" r="7" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <circle cx="200" cy="154" r="20" fill="#EF4444" ${commonStyle}/>
          <circle cx="200" cy="154" r="7" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <rect x="52" y="74" width="140" height="16" rx="6" fill="#38BDF8" ${commonStyle}/>
          <rect x="128" y="68" width="26" height="28" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <ellipse cx="204" cy="68" rx="28" ry="20" fill="#F43F5E" ${commonStyle}/>
          <path d="M98 46 H48 M60 36 L48 46 L60 56" fill="none" stroke="#2563EB" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow-x"/>
          <text x="160" y="188" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#1E3A8A">Ujung sedotan mengarah ke belakang</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="10" y="10" width="300" height="190" rx="24" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
        <line x1="28" y1="168" x2="292" y2="168" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(20, 0)">
          <rect x="86" y="100" width="136" height="48" rx="18" fill="#93C5FD" ${commonStyle}/>
          <rect x="96" y="106" width="110" height="8" rx="4" fill="#FFFFFF" opacity="0.5"/>
          <rect x="222" y="112" width="18" height="22" rx="5" fill="#0284C7" ${commonStyle}/>
          <circle cx="118" cy="150" r="18" fill="#EF4444" ${commonStyle}/>
          <circle cx="118" cy="150" r="6" fill="#FEF2F2" stroke="#132238" stroke-width="2"/>
          <circle cx="192" cy="150" r="18" fill="#EF4444" ${commonStyle}/>
          <circle cx="192" cy="150" r="6" fill="#FEF2F2" stroke="#132238" stroke-width="2"/>
          <rect x="52" y="80" width="128" height="14" rx="5" fill="#38BDF8" ${commonStyle}/>
          <ellipse cx="190" cy="64" rx="42" ry="30" fill="#F43F5E" ${commonStyle}/>
          <ellipse cx="176" cy="52" rx="12" ry="7" fill="#FFFFFF" opacity="0.5" transform="rotate(-15 176 52)"/>
          <path d="M242 118 H282 M270 106 L282 118 L270 130" fill="none" stroke="#16A34A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow-x"/>
          <path d="M46 87 H20" stroke="#0EA5E9" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <text x="160" y="190" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#15803D">Tiup • Tahan dengan jari • Lepaskan!</text>
      </svg>`;
  },

  mobilBalon() {
    return `
      <svg viewBox="0 0 210 130" class="svg-mobil-balon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gCarBalloon" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FDA4AF"/>
            <stop offset="55%" stop-color="#F43F5E"/>
            <stop offset="100%" stop-color="#BE123C"/>
          </radialGradient>
          <linearGradient id="gCarBottle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="55%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
        </defs>
        <g class="car-airflow">
          <path d="M46 48 H8" stroke="#0EA5E9" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M44 58 H16" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
          <path d="M46 38 H22" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>
          <polygon points="10,48 22,40 22,56" fill="#0EA5E9"/>
        </g>

        <rect x="46" y="42" width="102" height="12" rx="5" fill="#38BDF8" stroke="#132238" stroke-width="3.5"/>
        <rect x="98" y="38" width="20" height="22" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>

        <g class="car-balloon-wrap">
          <g class="car-balloon">
            <ellipse cx="148" cy="30" rx="34" ry="23" fill="url(#gCarBalloon)" stroke="#132238" stroke-width="3.8"/>
            <ellipse cx="135" cy="20" rx="11" ry="6" fill="#FFFFFF" opacity="0.52" transform="rotate(-15 135 20)"/>
          </g>
        </g>

        <rect x="64" y="56" width="114" height="42" rx="16" fill="url(#gCarBottle)" stroke="#132238" stroke-width="4"/>
        <rect x="76" y="62" width="84" height="9" rx="4.5" fill="#FFFFFF" opacity="0.52"/>
        <rect x="178" y="67" width="16" height="20" rx="4" fill="#1D4ED8" stroke="#132238" stroke-width="3.5"/>

        <g class="car-wheel wheel-back">
          <circle cx="92" cy="100" r="18" fill="#EF4444" stroke="#132238" stroke-width="4"/>
          <circle cx="92" cy="100" r="6" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <line x1="92" y1="84" x2="92" y2="94" stroke="#132238" stroke-width="2.5"/>
          <line x1="92" y1="106" x2="92" y2="116" stroke="#132238" stroke-width="2.5"/>
        </g>

        <g class="car-wheel wheel-front">
          <circle cx="152" cy="100" r="18" fill="#EF4444" stroke="#132238" stroke-width="4"/>
          <circle cx="152" cy="100" r="6" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <line x1="152" y1="84" x2="152" y2="94" stroke="#132238" stroke-width="2.5"/>
          <line x1="152" y1="106" x2="152" y2="116" stroke="#132238" stroke-width="2.5"/>
        </g>
      </svg>`;
  },

  bintangSenyum(aktif = true) {
    return `
      <svg viewBox="0 0 90 90" class="svg-star ${aktif ? 'star-on' : 'star-off'}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gStar3d" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#FEF9C3"/>
            <stop offset="45%" stop-color="#FACC15"/>
            <stop offset="100%" stop-color="#D97706"/>
          </radialGradient>
        </defs>
        <path d="M45 6 L56.5 30.5 L83 34 L63.5 52.5 L68.5 79 L45 66 L21.5 79 L26.5 52.5 L7 34 L33.5 30.5 Z"
          fill="${aktif ? 'url(#gStar3d)' : '#E2E8F0'}" stroke="${aktif ? '#92400E' : '#94A3B8'}" stroke-width="4" stroke-linejoin="round"/>
        ${aktif ? `
          <circle cx="37" cy="43" r="3.4" fill="#132238"/>
          <circle cx="53" cy="43" r="3.4" fill="#132238"/>
          <circle cx="38.2" cy="41.8" r="1.1" fill="#fff"/>
          <circle cx="54.2" cy="41.8" r="1.1" fill="#fff"/>
          <path d="M38 52 Q45 59 52 52" fill="none" stroke="#132238" stroke-width="3" stroke-linecap="round"/>
        ` : ''}
      </svg>`;
  },

  perasaan(id) {
    const configs = {
      'sedih': { c1: '#EFF6FF', c2: '#93C5FD', stroke: '#2563EB', mouth: '<path d="M34 64 Q45 52 56 64" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '<path d="M62 46 Q67 54 62 60 Q57 54 62 46 Z" fill="#38BDF8"/>' },
      'biasa': { c1: '#FEF9C3', c2: '#FCD34D', stroke: '#D97706', mouth: '<line x1="33" y1="60" x2="57" y2="60" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '' },
      'senang': { c1: '#DCFCE7', c2: '#86EFAC', stroke: '#16A34A', mouth: '<path d="M31 54 Q45 69 59 54" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '<ellipse cx="27" cy="52" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.75"/><ellipse cx="63" cy="52" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.75"/>' },
      'sangat-senang': { c1: '#FEF9C3', c2: '#FACC15', stroke: '#EA580C', mouth: '<path d="M29 52 Q45 72 61 52 Z" fill="#EF4444" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>', extra: '<path d="M16 20 L19 26 L25 29 L19 32 L16 38 L13 32 L7 29 L13 26 Z" fill="#F59E0B"/><path d="M74 16 L76 21 L81 23 L76 25 L74 30 L72 25 L67 23 L72 21 Z" fill="#EC4899"/>' }
    };
    const c = configs[id] || configs['senang'];
    const gid = `gFace_${id}`;
    return `
      <svg viewBox="0 0 90 90" class="svg-face" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${c.c1}"/>
            <stop offset="100%" stop-color="${c.c2}"/>
          </radialGradient>
        </defs>
        <circle cx="45" cy="45" r="36" fill="url(#${gid})" stroke="${c.stroke}" stroke-width="4.5"/>
        <ellipse cx="33" cy="24" rx="12" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-24 33 24)"/>
        <circle cx="34" cy="40" r="4.5" fill="#132238"/>
        <circle cx="56" cy="40" r="4.5" fill="#132238"/>
        <circle cx="35.5" cy="38.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="57.5" cy="38.5" r="1.6" fill="#FFFFFF"/>
        ${c.mouth}
        ${c.extra}
      </svg>`;
  }
};

/* ==================== ILUSTRASI KARTUN 3D GLOSSY "BUKU SAKU ENERGI" ==================== */
Object.assign(SVG, {
  sumberEnergi(id) {
    const map = {
      matahari: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gSun3d" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#FEF9C3"/>
            <stop offset="48%" stop-color="#FACC15"/>
            <stop offset="100%" stop-color="#D97706"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#FEF9C3" stroke="#F59E0B" stroke-width="3.5"/>
        <circle cx="80" cy="60" r="46" fill="#FDE68A" opacity="0.6"/>
        <g transform="translate(80,60)"><g class="sun-rays-slow">
          <polygon points="0,-52 7,-34 -7,-34" fill="#F59E0B"/>
          <polygon points="0,52 7,34 -7,34" fill="#F59E0B"/>
          <polygon points="-52,0 -34,7 -34,-7" fill="#F59E0B"/>
          <polygon points="52,0 34,7 34,-7" fill="#F59E0B"/>
          <polygon points="-37,-37 -20,-28 -28,-20" fill="#FB923C"/>
          <polygon points="37,37 20,28 28,20" fill="#FB923C"/>
          <polygon points="37,-37 20,-28 28,-20" fill="#FB923C"/>
          <polygon points="-37,37 -20,28 -28,20" fill="#FB923C"/>
        </g></g>
        <circle cx="80" cy="60" r="29" fill="url(#gSun3d)" stroke="#B45309" stroke-width="3.5"/>
        <ellipse cx="69" cy="46" rx="10" ry="5" fill="#FFFFFF" opacity="0.6" transform="rotate(-24 69 46)"/>
        <circle cx="70" cy="57" r="3.6" fill="#132238"/><circle cx="90" cy="57" r="3.6" fill="#132238"/>
        <circle cx="71.5" cy="55.5" r="1.2" fill="#fff"/><circle cx="91.5" cy="55.5" r="1.2" fill="#fff"/>
        <ellipse cx="62" cy="66" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.8"/>
        <ellipse cx="98" cy="66" rx="5.5" ry="3.2" fill="#FCA5A5" opacity="0.8"/>
        <path d="M71 67 Q80 76 89 67" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`,

      makanan: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gApple3d" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FDA4AF"/>
            <stop offset="55%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#FCE7F3" stroke="#F472B6" stroke-width="3.5"/>
        <ellipse cx="80" cy="84" rx="54" ry="20" fill="#FFFFFF" stroke="#DB2777" stroke-width="3.5"/>
        <ellipse cx="80" cy="80" rx="39" ry="13" fill="#FDF2F8" stroke="#F472B6" stroke-width="2"/>
        <path d="M48 76 C48 48 86 48 86 76 Z" fill="#FFFFFF" stroke="#132238" stroke-width="3"/>
        <circle cx="62" cy="62" r="2" fill="#CBD5E1"/><circle cx="72" cy="58" r="2" fill="#CBD5E1"/>
        <rect x="92" y="60" width="8" height="16" rx="3" fill="#15803D"/>
        <circle cx="88" cy="54" r="10" fill="#22C55E" stroke="#132238" stroke-width="2.5"/>
        <circle cx="102" cy="54" r="10" fill="#4ADE80" stroke="#132238" stroke-width="2.5"/>
        <circle cx="95" cy="45" r="9" fill="#22C55E" stroke="#132238" stroke-width="2.5"/>
        <circle cx="54" cy="54" r="16" fill="url(#gApple3d)" stroke="#132238" stroke-width="3"/>
        <ellipse cx="48" cy="47" rx="5" ry="3.2" fill="#fff" opacity="0.55" transform="rotate(-25 48 47)"/>
        <path d="M54 38 Q58 28 65 30" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="96" cy="76" rx="18" ry="10" fill="#FFFFFF" stroke="#132238" stroke-width="2.5"/>
        <circle cx="96" cy="75" r="6" fill="#FACC15" stroke="#D97706" stroke-width="2"/>
        <path d="M120 26 L123 32 L129 35 L123 38 L120 44 L117 38 L111 35 L117 32 Z" fill="#DB2777" class="sparkle"/>
      </svg>`,

      baterai: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gBat3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F472B6"/>
            <stop offset="55%" stop-color="#DB2777"/>
            <stop offset="100%" stop-color="#831843"/>
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#FDF2F8" stroke="#F472B6" stroke-width="3.5"/>
        <ellipse cx="80" cy="96" rx="50" ry="10" fill="#FBCFE8"/>
        <rect x="26" y="34" width="96" height="54" rx="13" fill="#FFFFFF" stroke="#132238" stroke-width="4"/>
        <rect x="122" y="49" width="12" height="24" rx="4" fill="#DB2777" stroke="#132238" stroke-width="3.5"/>
        <rect x="34" y="42" width="58" height="38" rx="7" fill="url(#gBat3d)"/>
        <rect x="38" y="46" width="48" height="8" rx="4" fill="#FFFFFF" opacity="0.4"/>
        <path d="M68 44 L54 62 H66 L61 78 L78 58 H66 Z" fill="#FDE047" stroke="#92400E" stroke-width="2" stroke-linejoin="round"/>
        <text x="108" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#DB2777">+</text>
        <circle cx="38" cy="24" r="4.5" fill="#F59E0B" class="sparkle"/>
      </svg>`,

      fosil: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gGas3d" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#4ADE80"/>
            <stop offset="55%" stop-color="#16A34A"/>
            <stop offset="100%" stop-color="#14532D"/>
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#F1F5F9" stroke="#94A3B8" stroke-width="3.5"/>
        <rect x="18" y="92" width="124" height="12" rx="6" fill="#CBD5E1"/>
        <rect x="28" y="36" width="44" height="58" rx="16" fill="url(#gGas3d)" stroke="#132238" stroke-width="3.5"/>
        <rect x="39" y="24" width="22" height="14" rx="5" fill="#15803D" stroke="#132238" stroke-width="3"/>
        <rect x="35" y="44" width="10" height="34" rx="5" fill="#FFFFFF" opacity="0.4"/>
        <path d="M50 56 Q56 64 52 72 Q46 74 44 68 Q46 60 50 56 Z" fill="#FDE047"/>
        <path d="M84 92 L92 58 L118 46 L138 66 L130 94 Z" fill="#334155" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M92 58 L114 68 L138 66" fill="none" stroke="#64748B" stroke-width="3"/>
        <path d="M114 68 L110 92" fill="none" stroke="#1E293B" stroke-width="3"/>
        <path d="M84 22 C74 36 72 42 72 47 A12 12 0 0 0 96 47 C96 42 94 36 84 22 Z" fill="#1E293B" stroke="#132238" stroke-width="2.5"/>
        <ellipse cx="80" cy="44" rx="2.5" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 80 44)"/>
      </svg>`,

      kayu: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#FFEDD5" stroke="#FB923C" stroke-width="3.5"/>
        <ellipse cx="80" cy="94" rx="48" ry="12" fill="#FED7AA"/>
        <g class="flame-wobble">
          <path d="M80 18 C100 36 98 58 88 68 C102 62 104 42 98 32 C116 50 106 78 80 80 C52 78 46 50 64 32 C62 46 66 56 72 60 C64 46 66 30 80 18 Z" fill="#F97316" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>
          <path d="M80 38 C90 50 88 66 80 72 C70 68 68 54 80 38 Z" fill="#FDE047"/>
        </g>
        <rect x="30" y="74" width="100" height="16" rx="8" fill="#92400E" stroke="#132238" stroke-width="3.5" transform="rotate(-10 80 82)"/>
        <rect x="30" y="76" width="100" height="16" rx="8" fill="#B45309" stroke="#132238" stroke-width="3.5" transform="rotate(10 80 84)"/>
        <circle cx="38" cy="79" r="5" fill="#FDE68A" stroke="#132238" stroke-width="2"/>
        <circle cx="122" cy="89" r="5" fill="#FDE68A" stroke="#132238" stroke-width="2"/>
      </svg>`,

      angin: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#DCFCE7" stroke="#4ADE80" stroke-width="3.5"/>
        <path d="M22 52 A14 14 0 0 1 44 38 A18 18 0 0 1 74 44 A12 12 0 0 1 78 66 H24 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
        <path d="M72 52 H112 C122 52 122 36 110 36" fill="none" stroke="#16A34A" stroke-width="5.5" stroke-linecap="round" class="wave-pulse"/>
        <path d="M78 66 H122 C134 66 134 82 120 82" fill="none" stroke="#0EA5E9" stroke-width="5.5" stroke-linecap="round" class="wave-pulse delay-1"/>
        <rect x="122" y="54" width="7" height="48" rx="3" fill="#475569"/>
        <g transform="translate(125.5,54)"><g class="spin-inline-mid">
          <path d="M0 0 L-6 -22 Q0 -26 6 -22 Z" fill="#FFFFFF" stroke="#132238" stroke-width="2"/>
          <path d="M0 0 L22 -6 Q26 0 22 6 Z" fill="#FFFFFF" stroke="#132238" stroke-width="2"/>
          <path d="M0 0 L-22 6 Q-26 0 -22 -6 Z" fill="#FFFFFF" stroke="#132238" stroke-width="2"/>
        </g></g>
        <polygon points="36,80 56,66 64,86 44,98" fill="#EF4444" stroke="#132238" stroke-width="2.5"/>
        <line x1="36" y1="80" x2="64" y2="86" stroke="#FDE047" stroke-width="2"/>
        <path d="M44 98 Q32 104 20 100" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

      air: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3.5"/>
        <rect x="12" y="24" width="44" height="84" rx="10" fill="#64748B" stroke="#132238" stroke-width="3"/>
        <rect x="12" y="20" width="44" height="14" rx="6" fill="#22C55E"/>
        <path d="M44 26 Q74 26 78 96 H44 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
        <path d="M54 36 V88 M66 44 V90" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.7" class="steam-rise"/>
        <ellipse cx="92" cy="100" rx="52" ry="12" fill="#0EA5E9"/>
        <g transform="translate(104,70)"><g class="spin-inline-mid">
          <circle cx="0" cy="0" r="24" fill="#FEF3C7" stroke="#92400E" stroke-width="5"/>
          <line x1="-26" y1="0" x2="26" y2="0" stroke="#92400E" stroke-width="4.5"/>
          <line x1="0" y1="-26" x2="0" y2="26" stroke="#92400E" stroke-width="4.5"/>
          <line x1="-18" y1="-18" x2="18" y2="18" stroke="#92400E" stroke-width="4"/>
          <line x1="18" y1="-18" x2="-18" y2="18" stroke="#92400E" stroke-width="4"/>
          <circle cx="0" cy="0" r="7" fill="#16A34A" stroke="#132238" stroke-width="2.5"/>
        </g></g>
      </svg>`,

      panasbumi: `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="148" height="108" rx="24" fill="#FFEDD5" stroke="#FB923C" stroke-width="3.5"/>
        <g class="steam-rise">
          <path d="M62 42 Q54 28 66 16" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
          <path d="M80 38 Q72 22 86 12" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
          <path d="M98 42 Q92 28 104 18" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        </g>
        <path d="M18 104 L62 44 H98 L142 104 Z" fill="#9A3412" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M62 44 H98 L108 60 Q94 54 80 64 Q66 54 52 60 Z" fill="#F97316"/>
        <path d="M58 104 Q80 78 102 104 Z" fill="#FACC15" stroke="#EA580C" stroke-width="3"/>
        <circle cx="80" cy="96" r="6" fill="#EF4444"/>
      </svg>`
    };
    return map[id] || map.matahari;
  },

  bentukEnergi(id) {
    const map = {
      panas: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="75" cy="58" r="48" fill="#FFFFFF" opacity="0.78"/>
        <g class="flame-wobble">
          <path d="M75 12 C98 34 94 56 84 68 C100 60 104 42 96 30 C118 52 104 92 75 94 C44 92 34 52 54 30 C52 46 58 58 64 62 C54 44 58 26 75 12 Z" fill="#EA580C" stroke="#7C2D12" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M75 36 C88 52 86 74 75 82 C62 76 60 56 75 36 Z" fill="#FDE047"/>
        </g>
        <circle cx="67" cy="68" r="3" fill="#132238"/><circle cx="83" cy="68" r="3" fill="#132238"/>
        <path d="M69 75 Q75 80 81 75" fill="none" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="34" y="92" width="82" height="10" rx="5" fill="#475569" stroke="#132238" stroke-width="2.5"/>
      </svg>`,

      cahaya: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="75" cy="50" r="44" fill="#FEF08A" opacity="0.7"/>
        <line x1="75" y1="6" x2="75" y2="16" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
        <line x1="30" y1="22" x2="39" y2="30" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
        <line x1="120" y1="22" x2="111" y2="30" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
        <line x1="18" y1="54" x2="30" y2="54" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <line x1="120" y1="54" x2="132" y2="54" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <path d="M50 52 A26 26 0 1 1 100 52 C100 66 90 72 88 82 H62 C60 72 50 66 50 52 Z" fill="#FDE047" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="64" cy="40" rx="7" ry="12" fill="#FFFFFF" opacity="0.6" transform="rotate(24 64 40)"/>
        <rect x="60" y="82" width="30" height="18" rx="6" fill="#94A3B8" stroke="#132238" stroke-width="3"/>
        <line x1="62" y1="91" x2="88" y2="91" stroke="#132238" stroke-width="2.5"/>
        <circle cx="67" cy="54" r="3.2" fill="#132238"/><circle cx="83" cy="54" r="3.2" fill="#132238"/>
        <path d="M69 62 Q75 67 81 62" fill="none" stroke="#132238" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`,

      listrik: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gBolt3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
        </defs>
        <circle cx="75" cy="58" r="46" fill="#FFFFFF" opacity="0.78"/>
        <path d="M84 14 L46 62 H71 L62 102 L106 50 H80 Z" fill="url(#gBolt3d)" stroke="#1E3A8A" stroke-width="4" stroke-linejoin="round" class="sparkle"/>
        <path d="M80 24 L56 56" stroke="#BFDBFE" stroke-width="4" stroke-linecap="round"/>
        <circle cx="32" cy="34" r="5" fill="#FACC15" class="sparkle"/>
        <circle cx="118" cy="80" r="5" fill="#38BDF8" class="sparkle delay-1"/>
      </svg>`,

      bunyi: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="75" cy="58" r="46" fill="#FFFFFF" opacity="0.78"/>
        <path d="M22 44 H44 L72 22 V94 L44 72 H22 Z" fill="#9333EA" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="28" y="48" width="12" height="20" rx="4" fill="#E9D5FF" opacity="0.65"/>
        <g class="wave-pulse">
          <path d="M86 42 Q100 58 86 74" fill="none" stroke="#9333EA" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M100 28 Q122 58 100 88" fill="none" stroke="#A855F7" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <text x="118" y="34" font-family="Fredoka, sans-serif" font-size="24" fill="#7E22CE">♪</text>
      </svg>`,

      gerak: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="16" y1="96" x2="134" y2="96" stroke="#86EFAC" stroke-width="6" stroke-linecap="round"/>
        <path d="M12 40 H44 M18 28 H36 M14 52 H32" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round" class="wave-pulse"/>
        <g transform="translate(46,78)"><g class="spin-inline-mid">
          <circle cx="0" cy="0" r="18" fill="#DCFCE7" stroke="#16A34A" stroke-width="4.5"/>
          <line x1="-14" y1="0" x2="14" y2="0" stroke="#16A34A" stroke-width="2.5"/>
          <line x1="0" y1="-14" x2="0" y2="14" stroke="#16A34A" stroke-width="2.5"/>
        </g></g>
        <g transform="translate(108,78)"><g class="spin-inline-mid">
          <circle cx="0" cy="0" r="18" fill="#DCFCE7" stroke="#16A34A" stroke-width="4.5"/>
          <line x1="-14" y1="0" x2="14" y2="0" stroke="#16A34A" stroke-width="2.5"/>
          <line x1="0" y1="-14" x2="0" y2="14" stroke="#16A34A" stroke-width="2.5"/>
        </g></g>
        <path d="M46 78 L66 42 H98 L108 78 M66 42 L76 78 H46 M60 42 H74 M94 34 H104 L98 42" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

      kimia: `<svg viewBox="0 0 150 115" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="75" cy="58" r="46" fill="#FFFFFF" opacity="0.78"/>
        <rect x="20" y="38" width="58" height="40" rx="8" fill="#FCE7F3" stroke="#132238" stroke-width="3.5"/>
        <rect x="78" y="49" width="8" height="18" rx="3" fill="#DB2777" stroke="#132238" stroke-width="2.5"/>
        <rect x="26" y="44" width="32" height="28" rx="4" fill="#DB2777"/>
        <path d="M44 46 L34 60 H42 L39 70 L52 56 H44 Z" fill="#FDE047"/>
        <circle cx="106" cy="70" r="22" fill="#EF4444" stroke="#132238" stroke-width="3.5"/>
        <ellipse cx="98" cy="61" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.55" transform="rotate(-25 98 61)"/>
        <path d="M106 48 Q110 34 120 36" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    };
    return map[id] || map.panas;
  },

  tersimpanContoh(id) {
    const map = {
      ketapel: `<svg viewBox="0 0 140 100" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#CCFBF1" stroke="#2DD4BF" stroke-width="3"/>
        <path d="M48 86 V54 L28 24 M48 54 L68 24" fill="none" stroke="#92400E" stroke-width="9" stroke-linecap="round"/>
        <path d="M28 26 L108 52 L68 26" fill="none" stroke="#0D9488" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="108" cy="52" r="12" fill="#475569" stroke="#132238" stroke-width="3"/>
      </svg>`,
      bendungan: `<svg viewBox="0 0 140 100" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>
        <rect x="14" y="24" width="56" height="60" rx="6" fill="#0EA5E9"/>
        <polygon points="62,22 86,22 96,86 54,86" fill="#64748B" stroke="#132238" stroke-width="3.5"/>
        <path d="M80 30 L116 84" stroke="#0D9488" stroke-width="11" stroke-linecap="round"/>
        <path d="M86 38 L108 72" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      </svg>`,
      buah: `<svg viewBox="0 0 140 100" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#DCFCE7" stroke="#4ADE80" stroke-width="3"/>
        <rect x="52" y="44" width="14" height="44" rx="5" fill="#92400E" stroke="#132238" stroke-width="2.5"/>
        <circle cx="59" cy="34" r="26" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>
        <circle cx="88" cy="48" r="12" fill="#F97316" stroke="#132238" stroke-width="3"/>
        <path d="M88 64 V86 M80 78 L88 86 L96 78" fill="none" stroke="#0D9488" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow"/>
      </svg>`,
      balon: `<svg viewBox="0 0 140 100" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#CCFBF1" stroke="#2DD4BF" stroke-width="3"/>
        <ellipse cx="62" cy="50" rx="38" ry="29" fill="#F43F5E" stroke="#132238" stroke-width="3.5"/>
        <ellipse cx="48" cy="38" rx="10" ry="6" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 48 38)"/>
        <circle cx="54" cy="52" r="3" fill="#fff" opacity="0.75"/><circle cx="72" cy="44" r="3" fill="#fff" opacity="0.75"/><circle cx="68" cy="60" r="3" fill="#fff" opacity="0.75"/>
        <rect x="100" y="41" width="18" height="18" rx="4" fill="#0D9488" stroke="#132238" stroke-width="3"/>
      </svg>`
    };
    return map[id] || map.balon;
  },

  alatHarian(id) {
    const map = {
      senter: SVG.senter(true),
      kipas: SVG.kipas(true),
      setrika: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#FFEDD5" stroke="#FB923C" stroke-width="3.5"/>
        <path d="M26 76 H118 Q120 50 90 42 H42 L26 76 Z" fill="#F97316" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M46 42 V24 H92 V42" fill="none" stroke="#132238" stroke-width="8" stroke-linecap="round"/>
        <rect x="24" y="76" width="96" height="8" rx="4" fill="#94A3B8" stroke="#132238" stroke-width="2.5"/>
        <path d="M44 90 Q48 84 52 90 M70 90 Q74 84 78 90 M96 90 Q100 84 104 90" fill="none" stroke="#EA580C" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      kompor: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#FEF3C7" stroke="#FBBF24" stroke-width="3.5"/>
        <rect x="24" y="64" width="102" height="30" rx="9" fill="#475569" stroke="#132238" stroke-width="3.5"/>
        <circle cx="48" cy="79" r="7" fill="#FDE047" stroke="#132238" stroke-width="2"/>
        <circle cx="102" cy="79" r="7" fill="#FDE047" stroke="#132238" stroke-width="2"/>
        <path d="M52 62 Q54 44 64 52 Q75 34 86 52 Q96 44 98 62 Z" fill="#F97316" class="flame-wobble"/>
        <rect x="42" y="24" width="66" height="26" rx="6" fill="#93C5FD" stroke="#132238" stroke-width="3"/>
        <rect x="34" y="28" width="8" height="8" rx="2" fill="#132238"/><rect x="108" y="28" width="8" height="8" rx="2" fill="#132238"/>
      </svg>`,
      speaker: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#F3E8FF" stroke="#C084FC" stroke-width="3.5"/>
        <rect x="34" y="18" width="52" height="74" rx="12" fill="#9333EA" stroke="#132238" stroke-width="3.5"/>
        <circle cx="60" cy="64" r="18" fill="#FFFFFF" stroke="#132238" stroke-width="3"/>
        <circle cx="60" cy="64" r="7" fill="#7E22CE"/>
        <circle cx="60" cy="34" r="8" fill="#FFFFFF" stroke="#132238" stroke-width="2.5"/>
        <path d="M96 42 Q108 55 96 68 M106 30 Q126 55 106 80" fill="none" stroke="#9333EA" stroke-width="4.5" stroke-linecap="round" class="wave-pulse"/>
      </svg>`,
      mikrofon: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#EDE9FE" stroke="#A78BFA" stroke-width="3.5"/>
        <rect x="58" y="18" width="34" height="48" rx="17" fill="#A855F7" stroke="#132238" stroke-width="3.5"/>
        <line x1="62" y1="32" x2="88" y2="32" stroke="#F3E8FF" stroke-width="2.5"/>
        <line x1="62" y1="42" x2="88" y2="42" stroke="#F3E8FF" stroke-width="2.5"/>
        <path d="M46 54 A29 29 0 0 0 104 54" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round"/>
        <line x1="75" y1="83" x2="75" y2="94" stroke="#132238" stroke-width="5" stroke-linecap="round"/>
        <line x1="56" y1="94" x2="94" y2="94" stroke="#132238" stroke-width="5" stroke-linecap="round"/>
      </svg>`,
      blender: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#DCFCE7" stroke="#4ADE80" stroke-width="3.5"/>
        <rect x="46" y="68" width="58" height="26" rx="9" fill="#16A34A" stroke="#132238" stroke-width="3.5"/>
        <circle cx="75" cy="81" r="6" fill="#FDE047" stroke="#132238" stroke-width="2"/>
        <polygon points="44,22 106,22 96,68 54,68" fill="#E0F2FE" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="40" y="16" width="70" height="8" rx="4" fill="#15803D" stroke="#132238" stroke-width="2.5"/>
        <circle cx="68" cy="48" r="10" fill="#F97316"/>
        <circle cx="82" cy="38" r="9" fill="#FACC15"/>
        <circle cx="76" cy="58" r="7" fill="#EF4444"/>
      </svg>`,
      panelsurya: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#DBEAFE" stroke="#60A5FA" stroke-width="3.5"/>
        <circle cx="114" cy="24" r="12" fill="#FDE047" stroke="#D97706" stroke-width="3"/>
        <polygon points="26,74 48,34 108,34 90,74" fill="#2563EB" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="60" y1="34" x2="48" y2="74" stroke="#93C5FD" stroke-width="2.5"/>
        <line x1="84" y1="34" x2="70" y2="74" stroke="#93C5FD" stroke-width="2.5"/>
        <line x1="38" y1="54" x2="98" y2="54" stroke="#93C5FD" stroke-width="2.5"/>
        <rect x="54" y="74" width="12" height="22" rx="3" fill="#475569" stroke="#132238" stroke-width="2.5"/>
      </svg>`,
      mobilbensin: `<svg viewBox="0 0 150 110" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="138" height="98" rx="22" fill="#FCE7F3" stroke="#F472B6" stroke-width="3.5"/>
        <line x1="18" y1="88" x2="132" y2="88" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <rect x="24" y="50" width="102" height="28" rx="12" fill="#DB2777" stroke="#132238" stroke-width="3.5"/>
        <path d="M40 50 L54 26 H94 L108 50 Z" fill="#F472B6" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="58" y="32" width="32" height="14" rx="4" fill="#E0F2FE" stroke="#132238" stroke-width="2"/>
        <circle cx="48" cy="78" r="14" fill="#334155" stroke="#132238" stroke-width="3.5"/>
        <circle cx="48" cy="78" r="5" fill="#CBD5E1"/>
        <circle cx="102" cy="78" r="14" fill="#334155" stroke="#132238" stroke-width="3.5"/>
        <circle cx="102" cy="78" r="5" fill="#CBD5E1"/>
      </svg>`,
      ketapel: SVG.tersimpanContoh('ketapel')
    };
    return map[id] || map.senter;
  },

  ceritaAlam(id) {
    if (id === 'tubuh') return SVG.adik('gembira');
    if (id === 'tumbuhan') {
      return `<svg viewBox="0 0 180 128" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="168" height="116" rx="24" fill="#DCFCE7" stroke="#4ADE80" stroke-width="3.5"/>
        <circle cx="142" cy="30" r="18" fill="#FDE047" stroke="#D97706" stroke-width="3"/>
        <path d="M124 40 L94 64" stroke="#F59E0B" stroke-width="4.5" stroke-dasharray="6 4" stroke-linecap="round"/>
        <rect x="82" y="64" width="14" height="44" rx="5" fill="#15803D"/>
        <ellipse cx="62" cy="72" rx="26" ry="13" fill="#22C55E" stroke="#132238" stroke-width="3" transform="rotate(-24 62 72)"/>
        <ellipse cx="114" cy="66" rx="26" ry="13" fill="#4ADE80" stroke="#132238" stroke-width="3" transform="rotate(20 114 66)"/>
        <rect x="52" y="96" width="74" height="18" rx="8" fill="#B45309" stroke="#132238" stroke-width="3"/>
        <circle cx="38" cy="40" r="5" fill="#38BDF8" class="steam-rise"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 180 128" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="168" height="116" rx="24" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3.5"/>
      <path d="M40 50 A22 22 0 0 1 78 34 A26 26 0 0 1 128 42 A20 20 0 0 1 138 72 H44 Z" fill="#94A3B8" stroke="#132238" stroke-width="3.5"/>
      <path d="M92 60 L74 88 H90 L80 114 L112 80 H94 Z" fill="#FDE047" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round" class="sparkle"/>
      <path d="M22 92 H58 M16 106 H50" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round" class="wave-pulse"/>
    </svg>`;
  },

  aksiHemat(id) {
    const map = {
      lampu: `<svg viewBox="0 0 64 64" class="svg-aksi-icon" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/><circle cx="32" cy="26" r="13" fill="#FFFFFF" stroke="#132238" stroke-width="3"/><rect x="24" y="38" width="16" height="11" rx="3" fill="#94A3B8" stroke="#132238" stroke-width="2.5"/><line x1="16" y1="16" x2="48" y2="48" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/></svg>`,
      charger: `<svg viewBox="0 0 64 64" class="svg-aksi-icon" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#DBEAFE" stroke="#2563EB" stroke-width="3"/><rect x="19" y="22" width="26" height="22" rx="6" fill="#2563EB" stroke="#132238" stroke-width="3"/><line x1="25" y1="12" x2="25" y2="22" stroke="#475569" stroke-width="4" stroke-linecap="round"/><line x1="39" y1="12" x2="39" y2="22" stroke="#475569" stroke-width="4" stroke-linecap="round"/><path d="M32 44 V53" stroke="#132238" stroke-width="4"/></svg>`,
      jendela: `<svg viewBox="0 0 64 64" class="svg-aksi-icon" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#E0F2FE" stroke="#0EA5E9" stroke-width="3"/><rect x="14" y="14" width="36" height="36" rx="6" fill="#7DD3FC" stroke="#132238" stroke-width="3"/><line x1="32" y1="14" x2="32" y2="50" stroke="#132238" stroke-width="3"/><line x1="14" y1="32" x2="50" y2="32" stroke="#132238" stroke-width="3"/><circle cx="41" cy="23" r="5" fill="#FDE047"/></svg>`,
      sepeda: `<svg viewBox="0 0 64 64" class="svg-aksi-icon" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/><circle cx="19" cy="40" r="9" fill="#FFFFFF" stroke="#16A34A" stroke-width="3"/><circle cx="45" cy="40" r="9" fill="#FFFFFF" stroke="#16A34A" stroke-width="3"/><path d="M19 40 L30 24 H40 L45 40 M30 24 L34 40 H19" fill="none" stroke="#132238" stroke-width="2.5"/></svg>`,
      air: `<svg viewBox="0 0 64 64" class="svg-aksi-icon" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#CCFBF1" stroke="#0D9488" stroke-width="3"/><path d="M32 13 C20 30 18 37 18 41 A14 14 0 0 0 46 41 C46 37 44 30 32 13 Z" fill="#38BDF8" stroke="#132238" stroke-width="3"/></svg>`
    };
    return map[id] || map.lampu;
  },

  diagram5Balon(dilepas = false) {
    return `
      <svg viewBox="0 0 580 196" class="svg-diag-5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="gBal5" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FDA4AF"/>
            <stop offset="55%" stop-color="#F43F5E"/>
            <stop offset="100%" stop-color="#BE123C"/>
          </radialGradient>
        </defs>
        <rect x="10" y="12" width="256" height="172" rx="24" fill="#CCFBF1" stroke="#0D9488" stroke-width="4"/>
        <ellipse cx="122" cy="90" rx="60" ry="44" fill="url(#gBal5)" stroke="#132238" stroke-width="4"/>
        <ellipse cx="100" cy="70" rx="16" ry="9" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 100 70)"/>
        <circle cx="108" cy="92" r="4" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="132" cy="80" r="4" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="136" cy="102" r="4" fill="#FFFFFF" opacity="0.8"/>
        <rect x="180" y="80" width="26" height="20" rx="5" fill="#0D9488" stroke="#132238" stroke-width="3.5"/>
        <text x="138" y="160" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="17" font-weight="600" fill="#0F766E">1. Dijepit (Energi Tersimpan)</text>

        <path d="M274 96 H306 M296 86 L306 96 L296 106" fill="none" stroke="#132238" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="314" y="12" width="256" height="172" rx="24" fill="${dilepas ? '#DCFCE7' : '#F8FAFC'}" stroke="${dilepas ? '#16A34A' : '#CBD5E1'}" stroke-width="4"/>
        <g class="${dilepas ? 'diag5-fly' : ''}">
          <path d="M378 90 H332 M376 78 H344 M376 102 H344" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round" opacity="${dilepas ? 1 : 0.25}"/>
          <polygon points="326,90 340,82 340,98" fill="#0EA5E9" opacity="${dilepas ? 1 : 0.25}"/>
          <ellipse cx="452" cy="90" rx="${dilepas ? 40 : 50}" ry="${dilepas ? 26 : 36}" fill="url(#gBal5)" stroke="#132238" stroke-width="4"/>
          <ellipse cx="436" cy="78" rx="11" ry="6" fill="#FFFFFF" opacity="0.5"/>
          <path d="M498 90 H544 M532 78 L544 90 L532 102" fill="none" stroke="#16A34A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="${dilepas ? 1 : 0.35}"/>
        </g>
        <text x="442" y="160" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="17" font-weight="600" fill="${dilepas ? '#15803D' : '#64748B'}">2. Dilepas (Energi Gerak)</text>
      </svg>`;
  },

  diagram7PetaIndonesia() {
    return `
      <svg viewBox="0 0 820 340" class="svg-peta-ri" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="100%" stop-color="#38BDF8"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="820" height="340" rx="24" fill="url(#oceanGrad)"/>
        <path d="M44 66 Q76 52 108 66 M620 74 Q656 60 692 74 M520 282 Q558 268 596 282 M200 302 Q232 290 264 302" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.55"/>

        <path d="M52 92 C86 102 126 144 176 206 C172 224 152 226 132 204 C92 162 56 124 44 108 Z" fill="#22C55E" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="86" y="176" font-family="Fredoka, sans-serif" font-size="13" fill="#14532D" transform="rotate(42 86 176)">Sumatera</text>

        <path d="M180 232 C226 226 282 234 334 242 C338 258 320 264 268 258 C220 254 188 248 180 232 Z" fill="#22C55E" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="238" y="278" font-family="Fredoka, sans-serif" font-size="13" fill="#14532D">Jawa</text>

        <path d="M342 246 C364 242 396 244 438 248 C438 262 396 262 344 256 Z" fill="#4ADE80" stroke="#14532D" stroke-width="3" stroke-linejoin="round"/>

        <path d="M254 114 C300 94 358 106 378 136 C384 168 358 196 312 198 C272 200 242 174 244 140 Z" fill="#22C55E" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="276" y="158" font-family="Fredoka, sans-serif" font-size="14" fill="#14532D">Kalimantan</text>

        <path d="M432 124 C458 110 484 126 474 150 C498 156 502 172 482 180 C464 180 462 204 446 210 C432 210 426 186 432 162 C414 152 414 134 432 124 Z" fill="#22C55E" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="412" y="108" font-family="Fredoka, sans-serif" font-size="13" fill="#14532D">Sulawesi</text>

        <path d="M532 138 L556 132 L560 166 L536 172 Z M538 198 L576 194 L578 212 L540 214 Z" fill="#4ADE80" stroke="#14532D" stroke-width="3" stroke-linejoin="round"/>

        <path d="M608 158 C646 136 710 144 762 174 C768 202 742 224 694 224 C652 224 624 202 604 176 Z" fill="#22C55E" stroke="#14532D" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="668" y="190" font-family="Fredoka, sans-serif" font-size="15" fill="#14532D">Papua</text>

        <rect x="524" y="22" width="268" height="38" rx="19" fill="#FFFFFF" opacity="0.92" stroke="#0284C7" stroke-width="2.5"/>
        <text x="658" y="47" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" fill="#0369A1">🗺️ Peta Energi Indonesia</text>
        <g transform="translate(56,282)">
          <circle cx="0" cy="0" r="22" fill="#FFFFFF" opacity="0.9" stroke="#0284C7" stroke-width="2.5"/>
          <polygon points="0,-16 5,0 -5,0" fill="#EF4444"/>
          <polygon points="0,16 5,0 -5,0" fill="#64748B"/>
          <text x="0" y="-26" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" fill="#0369A1">U</text>
        </g>
      </svg>`;
  }
});

/* ==================== DIAGRAM VISUAL JELAS (BAB 1, BAB 3, BAB 4) ==================== */
Object.assign(SVG, {
  diag1Cabang(id) {
    if (id === 'tumbuhan') return SVG.ceritaAlam('tumbuhan');
    if (id === 'angin') return SVG.sumberEnergi('angin');
    if (id === 'fosil') return SVG.sumberEnergi('fosil');
    // Air Hujan & Sungai
    return `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="148" height="108" rx="24" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3.5"/>
      <path d="M36 46 A18 18 0 0 1 68 32 A22 22 0 0 1 110 38 A16 16 0 0 1 120 64 H40 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="3"/>
      <path d="M54 74 L48 88 M78 74 L72 88 M102 74 L96 88" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round" class="steam-rise"/>
      <path d="M18 98 Q50 88 84 98 T142 98 V108 H18 Z" fill="#0EA5E9"/>
    </svg>`;
  },

  diagram4StepIcon(nomor) {
    if (nomor === 1) return SVG.tersimpanContoh('bendungan');
    if (nomor === 2) return SVG.sumberEnergi('air');
    if (nomor === 3) {
      // Generator menghasilkan listrik
      return `<svg viewBox="0 0 140 100" class="svg-diag-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#DBEAFE" stroke="#60A5FA" stroke-width="3"/>
        <rect x="26" y="28" width="66" height="46" rx="12" fill="#2563EB" stroke="#132238" stroke-width="3.5"/>
        <rect x="34" y="34" width="46" height="8" rx="4" fill="#FFFFFF" opacity="0.4"/>
        <circle cx="58" cy="54" r="12" fill="#93C5FD" stroke="#132238" stroke-width="2.5"/>
        <path d="M104 20 L88 48 H102 L96 74 L118 44 H104 Z" fill="#FACC15" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round" class="sparkle"/>
      </svg>`;
    }
    if (nomor === 4) {
      // Tiang & kabel listrik ke rumah
      return `<svg viewBox="0 0 140 100" class="svg-diag-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="128" height="88" rx="18" fill="#EFF6FF" stroke="#93C5FD" stroke-width="3"/>
        <line x1="34" y1="84" x2="34" y2="24" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
        <line x1="20" y1="32" x2="48" y2="32" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <line x1="106" y1="84" x2="106" y2="24" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
        <line x1="92" y1="32" x2="120" y2="32" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <path d="M44 32 Q70 50 96 32" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-dasharray="6 4" class="flow-line"/>
        <circle cx="70" cy="41" r="6" fill="#FACC15" stroke="#D97706" stroke-width="2" class="sparkle"/>
      </svg>`;
    }
    // 5. Lampu menyala di rumah
    return `<svg viewBox="0 0 140 100" class="svg-diag-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="128" height="88" rx="18" fill="#FEF3C7" stroke="#FBBF24" stroke-width="3"/>
      <polygon points="30,44 70,16 110,44" fill="#EF4444" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="38" y="44" width="64" height="40" rx="6" fill="#FFFFFF" stroke="#132238" stroke-width="3.5"/>
      <circle cx="70" cy="60" r="14" fill="#FDE047" stroke="#D97706" stroke-width="2.5" class="sparkle"/>
      <line x1="70" y1="40" x2="70" y2="44" stroke="#D97706" stroke-width="3"/>
      <line x1="50" y1="54" x2="54" y2="56" stroke="#D97706" stroke-width="3"/>
      <line x1="90" y1="54" x2="86" y2="56" stroke="#D97706" stroke-width="3"/>
    </svg>`;
  },

  diagram4Panorama(activeStep = 0) {
    const s1 = activeStep >= 1;
    const s2 = activeStep >= 2;
    const s3 = activeStep >= 3;
    const s4 = activeStep >= 4;
    const s5 = activeStep >= 5;
    return `
      <svg viewBox="0 0 920 220" class="svg-diag4-pano" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gSkyPano" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E0F2FE"/>
            <stop offset="100%" stop-color="#F8FAFC"/>
          </linearGradient>
          <linearGradient id="gDamWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="912" height="212" rx="24" fill="url(#gSkyPano)" stroke="#93C5FD" stroke-width="3.5"/>
        <!-- Tanah hijau -->
        <rect x="4" y="168" width="912" height="48" rx="18" fill="#86EFAC"/>
        <rect x="4" y="168" width="912" height="10" fill="#22C55E"/>

        <!-- 1. BENDUNGAN TINGGI -->
        <g opacity="${s1 || activeStep === 0 ? 1 : 0.55}">
          <rect x="22" y="54" width="114" height="114" rx="10" fill="url(#gDamWater)" stroke="#0369A1" stroke-width="3"/>
          <path d="M32 70 Q52 62 72 70 T116 70" fill="none" stroke="#FFFFFF" stroke-width="3.5" opacity="0.7" stroke-linecap="round"/>
          <polygon points="124,48 158,48 170,174 114,174" fill="#64748B" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="26" y="20" width="132" height="24" rx="12" fill="${s1 ? '#0D9488' : '#E2E8F0'}"/>
          <text x="92" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" fill="${s1 ? '#fff' : '#334155'}">1. Bendungan</text>
        </g>

        <!-- 2. AIR JATUH & TURBIN -->
        <g opacity="${s2 || activeStep === 0 ? 1 : 0.55}">
          <path d="M150 64 Q212 72 222 168 H168 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
          <path d="M174 78 L194 156 M190 82 L208 154" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.75" class="${s2 ? 'steam-rise' : ''}"/>
          <g transform="translate(232,140)"><g class="${s2 ? 'spin-inline-mid' : ''}">
            <circle cx="0" cy="0" r="28" fill="#DCFCE7" stroke="#16A34A" stroke-width="5"/>
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#16A34A" stroke-width="4.5"/>
            <line x1="0" y1="-26" x2="0" y2="26" stroke="#16A34A" stroke-width="4.5"/>
            <line x1="-18" y1="-18" x2="18" y2="18" stroke="#16A34A" stroke-width="4"/>
            <line x1="18" y1="-18" x2="-18" y2="18" stroke="#16A34A" stroke-width="4"/>
            <circle cx="0" cy="0" r="8" fill="#F59E0B" stroke="#132238" stroke-width="2.5"/>
          </g></g>
          <rect x="176" y="20" width="112" height="24" rx="12" fill="${s2 ? '#16A34A' : '#E2E8F0'}"/>
          <text x="232" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" fill="${s2 ? '#fff' : '#334155'}">2. Turbin Berputar</text>
        </g>

        <!-- Poros penghubung turbin -> generator -->
        <rect x="260" y="135" width="70" height="10" rx="4" fill="#475569" stroke="#132238" stroke-width="2"/>

        <!-- 3. GENERATOR -->
        <g opacity="${s3 || activeStep === 0 ? 1 : 0.55}">
          <rect x="330" y="94" width="114" height="76" rx="14" fill="${s3 ? '#2563EB' : '#94A3B8'}" stroke="#132238" stroke-width="3.5"/>
          <rect x="342" y="102" width="88" height="10" rx="5" fill="#FFFFFF" opacity="0.35"/>
          <path d="M394 112 L374 138 H390 L384 160 L408 130 H392 Z" fill="#FDE047" stroke="#92400E" stroke-width="2" class="${s3 ? 'sparkle' : ''}"/>
          <rect x="326" y="20" width="122" height="24" rx="12" fill="${s3 ? '#2563EB' : '#E2E8F0'}"/>
          <text x="387" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" fill="${s3 ? '#fff' : '#334155'}">3. Generator</text>
        </g>

        <!-- 4. TIANG & KABEL LISTRIK -->
        <g opacity="${s4 || activeStep === 0 ? 1 : 0.55}">
          <line x1="518" y1="170" x2="518" y2="68" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
          <line x1="498" y1="78" x2="538" y2="78" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <line x1="654" y1="170" x2="654" y2="68" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
          <line x1="634" y1="78" x2="674" y2="78" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <path d="M444 108 Q480 86 508 78" fill="none" stroke="${s4 ? '#2563EB' : '#94A3B8'}" stroke-width="4.5" stroke-dasharray="7 5" class="${s4 ? 'flow-line' : ''}"/>
          <path d="M528 78 Q586 106 644 78" fill="none" stroke="${s4 ? '#2563EB' : '#94A3B8'}" stroke-width="4.5" stroke-dasharray="7 5" class="${s4 ? 'flow-line' : ''}"/>
          <path d="M664 78 Q708 86 734 106" fill="none" stroke="${s4 ? '#2563EB' : '#94A3B8'}" stroke-width="4.5" stroke-dasharray="7 5" class="${s4 ? 'flow-line' : ''}"/>
          <rect x="524" y="20" width="126" height="24" rx="12" fill="${s4 ? '#2563EB' : '#E2E8F0'}"/>
          <text x="587" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" fill="${s4 ? '#fff' : '#334155'}">4. Kabel ke Rumah</text>
        </g>

        <!-- 5. RUMAH & LAMPU MENYALA -->
        <g opacity="${s5 || activeStep === 0 ? 1 : 0.55}">
          <polygon points="722,102 802,52 882,102" fill="#EF4444" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="738" y="102" width="128" height="72" rx="8" fill="#FFFBEB" stroke="#132238" stroke-width="3.5"/>
          <rect x="752" y="122" width="32" height="52" rx="4" fill="#92400E" stroke="#132238" stroke-width="2.5"/>
          <rect x="802" y="116" width="48" height="36" rx="6" fill="${s5 ? '#FEF08A' : '#CBD5E1'}" stroke="#132238" stroke-width="2.5"/>
          <circle cx="826" cy="134" r="14" fill="${s5 ? '#FACC15' : '#94A3B8'}" class="${s5 ? 'sparkle' : ''}"/>
          ${s5 ? '<circle cx="826" cy="134" r="24" fill="#FDE047" opacity="0.4"/>' : ''}
          <rect x="738" y="20" width="128" height="24" rx="12" fill="${s5 ? '#D97706' : '#E2E8F0'}"/>
          <text x="802" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" fill="${s5 ? '#fff' : '#334155'}">5. Lampu Menyala!</text>
        </g>
      </svg>`;
  },

  rantaiTubuhStep(id) {
    if (id === 'matahari') return SVG.sumberEnergi('matahari');
    if (id === 'daun') return SVG.ceritaAlam('tumbuhan');
    if (id === 'piring') return SVG.sumberEnergi('makanan');
    // Anak berlari ceria
    return `<svg viewBox="0 0 160 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="148" height="108" rx="24" fill="#DCFCE7" stroke="#4ADE80" stroke-width="3.5"/>
      <line x1="20" y1="100" x2="140" y2="100" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 46 H42 M22 58 H38" stroke="#16A34A" stroke-width="4" stroke-linecap="round" class="wave-pulse"/>
      <circle cx="86" cy="34" r="16" fill="#FED7AA" stroke="#132238" stroke-width="3"/>
      <path d="M72 30 C74 14 98 14 100 30 Q86 24 72 30 Z" fill="#1E293B"/>
      <circle cx="91" cy="34" r="2" fill="#132238"/>
      <path d="M78 52 L94 52 L88 76 L72 76 Z" fill="#F97316" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88 58 L112 48 M76 58 L56 68" stroke="#FDBA74" stroke-width="7" stroke-linecap="round"/>
      <path d="M86 76 L106 96 M76 76 L58 96" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
    </svg>`;
  }
});

/* ==================== DIAGRAM 3 JELAS & NYATA (SENTER & KIPAS ANGIN) ==================== */
Object.assign(SVG, {
  diagram3Node(id, on = false) {
    if (id === 'baterai') return SVG.sumberEnergi('baterai');
    if (id === 'senter-lampu') return SVG.senter(on);
    if (id === 'baling-kipas') return SVG.kipas(on);

    if (id === 'kabel') {
      // Kabel listrik tembaga + saklar + aliran elektron saat menyala
      return `<svg viewBox="0 0 180 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="168" height="108" rx="22" fill="#EFF6FF" stroke="#60A5FA" stroke-width="3.5"/>
        <!-- Kabel pembungkus biru -->
        <path d="M18 68 C52 68 58 46 90 46 C122 46 128 68 162 68" fill="none" stroke="#1E40AF" stroke-width="18" stroke-linecap="round"/>
        <path d="M18 68 C52 68 58 46 90 46 C122 46 128 68 162 68" fill="none" stroke="#3B82F6" stroke-width="12" stroke-linecap="round"/>
        <!-- Kawat tembaga di ujung -->
        <line x1="12" y1="68" x2="26" y2="68" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <line x1="154" y1="68" x2="168" y2="68" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <!-- Arus listrik mengalir saat aktif -->
        <path d="M26 68 C56 68 60 46 90 46 C120 46 124 68 154 68" fill="none" stroke="${on ? '#FDE047' : '#93C5FD'}" stroke-width="4.5" stroke-dasharray="8 8" class="${on ? 'flow-line' : ''}"/>
        ${on ? '<circle cx="90" cy="46" r="8" fill="#FDE047" stroke="#D97706" stroke-width="2" class="sparkle"/>' : ''}
        <text x="90" y="96" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="600" fill="#1E3A8A">Kabel Tembaga</text>
      </svg>`;
    }

    if (id === 'stopkontak') {
      // Stopkontak dinding rumah + steker tercolok
      return `<svg viewBox="0 0 180 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="168" height="108" rx="22" fill="#DBEAFE" stroke="#60A5FA" stroke-width="3.5"/>
        <!-- Kotak stopkontak dinding -->
        <rect x="28" y="22" width="70" height="72" rx="14" fill="#FFFFFF" stroke="#132238" stroke-width="3.5"/>
        <circle cx="63" cy="58" r="24" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5"/>
        <circle cx="54" cy="58" r="5" fill="#132238"/>
        <circle cx="72" cy="58" r="5" fill="#132238"/>
        <!-- Steker & kabel -->
        <rect x="86" y="42" width="32" height="32" rx="8" fill="#334155" stroke="#132238" stroke-width="3"/>
        <line x1="74" y1="53" x2="86" y2="53" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
        <line x1="74" y1="63" x2="86" y2="63" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
        <path d="M118 58 H162" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
        ${on ? '<path d="M136 22 L124 40 H134 L130 54 L146 34 H136 Z" fill="#FACC15" stroke="#92400E" stroke-width="2" class="sparkle"/>' : ''}
      </svg>`;
    }

    // motor-kipas: Motor listrik nyata dengan kumparan tembaga & poros berputar
    return `<svg viewBox="0 0 180 120" class="svg-bs-icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="168" height="108" rx="22" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3.5"/>
      <!-- Badan motor listrik -->
      <rect x="34" y="34" width="84" height="52" rx="14" fill="#64748B" stroke="#132238" stroke-width="3.5"/>
      <!-- Jendela kumparan tembaga -->
      <rect x="48" y="42" width="54" height="36" rx="8" fill="#FFFBEB" stroke="#132238" stroke-width="2.5"/>
      <line x1="56" y1="44" x2="56" y2="76" stroke="#D97706" stroke-width="5"/>
      <line x1="66" y1="44" x2="66" y2="76" stroke="#EA580C" stroke-width="5"/>
      <line x1="76" y1="44" x2="76" y2="76" stroke="#D97706" stroke-width="5"/>
      <line x1="86" y1="44" x2="86" y2="76" stroke="#EA580C" stroke-width="5"/>
      <line x1="94" y1="44" x2="94" y2="76" stroke="#D97706" stroke-width="5"/>
      <!-- Poros berputar keluar ke kanan -->
      <rect x="118" y="53" width="38" height="14" rx="5" fill="#CBD5E1" stroke="#132238" stroke-width="3"/>
      <g transform="translate(154,60)"><g class="${on ? 'spin-inline-mid' : ''}">
        <circle cx="0" cy="0" r="14" fill="#22C55E" stroke="#132238" stroke-width="3"/>
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#FFFFFF" stroke-width="3"/>
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#FFFFFF" stroke-width="3"/>
      </g></g>
      ${on ? '<path d="M24 22 L16 34 H24 L20 44 L34 30 H25 Z" fill="#FACC15" stroke="#92400E" stroke-width="2" class="sparkle"/>' : ''}
    </svg>`;
  }
});
