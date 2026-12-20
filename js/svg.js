/**
 * svg.js — Seluruh ilustrasi SVG kustom bergaya kartun lucu & siap dianimasikan.
 */

const SVG = {
  logo() {
    return `
      <svg viewBox="0 0 80 80" class="svg-logo" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="36" fill="url(#logoGrad)" stroke="#1D4ED8" stroke-width="4"/>
        <ellipse cx="30" cy="24" rx="11" ry="6" fill="#FFFFFF" opacity="0.28" transform="rotate(-25 30 24)"/>
        <path d="M44 14 L25 43 H39 L34 66 L56 35 H42 Z" fill="#FDE047" stroke="#92400E" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="38" cy="39" r="2.2" fill="#132238"/>
        <circle cx="45" cy="39" r="2.2" fill="#132238"/>
        <path d="M39 44 Q41.5 47 44 44" fill="none" stroke="#132238" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  },

  senter(aktif = false) {
    return `
      <svg viewBox="0 0 280 180" class="svg-benda ${aktif ? 'is-active' : ''}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Berkas cahaya saat aktif -->
        <g class="senter-beams">
          <polygon points="184,54 274,20 274,160 184,126" fill="#FEF08A" opacity="0.8"/>
          <polygon points="184,65 270,40 270,140 184,115" fill="#FDE047" opacity="0.9"/>
          <path d="M238 28 L242 18 L246 28 L256 32 L246 36 L242 46 L238 36 L228 32 Z" fill="#F59E0B" class="sparkle"/>
          <path d="M254 134 L257 126 L260 134 L268 137 L260 140 L257 148 L254 140 L246 137 Z" fill="#F97316" class="sparkle delay-1"/>
          <circle cx="222" cy="90" r="6" fill="#FFFFFF" opacity="0.85" class="sparkle delay-2"/>
        </g>

        <!-- Badan senter -->
        <rect x="28" y="64" width="112" height="52" rx="18" fill="${aktif ? '#3B82F6' : '#64748B'}" stroke="#132238" stroke-width="4"/>
        <rect x="44" y="72" width="76" height="10" rx="5" fill="#FFFFFF" opacity="0.35"/>

        <!-- Tombol senter -->
        <rect x="74" y="54" width="28" height="14" rx="6" fill="${aktif ? '#F59E0B' : '#94A3B8'}" stroke="#132238" stroke-width="3.5"/>

        <!-- Kepala senter -->
        <path d="M136 62 L176 46 Q186 44 186 56 V124 Q186 136 176 134 L136 118 Z" fill="${aktif ? '#F59E0B' : '#475569'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="184" cy="90" rx="10" ry="38" fill="${aktif ? '#FEF9C3' : '#CBD5E1'}" stroke="#132238" stroke-width="4"/>

        <!-- Wajah lucu pada senter -->
        <circle cx="62" cy="92" r="4.5" fill="#132238"/>
        <circle cx="88" cy="92" r="4.5" fill="#132238"/>
        <circle cx="63.5" cy="90.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="89.5" cy="90.5" r="1.5" fill="#FFFFFF"/>
        ${aktif
          ? '<path d="M68 100 Q75 109 82 100" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="53" cy="99" rx="5" ry="3" fill="#FCA5A5" opacity="0.8"/><ellipse cx="97" cy="99" rx="5" ry="3" fill="#FCA5A5" opacity="0.8"/>'
          : '<line x1="69" y1="102" x2="81" y2="102" stroke="#132238" stroke-width="3" stroke-linecap="round"/>'}

        <!-- Ikon baterai mini di samping -->
        <rect x="108" y="80" width="20" height="22" rx="4" fill="#DCFCE7" stroke="#132238" stroke-width="2.5"/>
        <rect x="114" y="75" width="8" height="5" rx="1.5" fill="#132238"/>
        <path d="M119 84 L114 91 H119 L117 98 L124 89 H119 Z" fill="#16A34A"/>
      </svg>`;
  },

  kipas(aktif = false) {
    return `
      <svg viewBox="0 0 280 180" class="svg-benda ${aktif ? 'is-active' : ''}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Garis angin saat aktif -->
        <g class="kipas-winds">
          <path d="M210 56 Q234 46 254 58" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
          <path d="M218 90 Q244 82 266 90" fill="none" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round"/>
          <path d="M210 124 Q234 114 254 126" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
          <circle cx="246" cy="40" r="4" fill="#7DD3FC" class="sparkle"/>
          <circle cx="258" cy="112" r="3.5" fill="#38BDF8" class="sparkle delay-1"/>
        </g>

        <!-- Kaki kipas -->
        <rect x="116" y="122" width="24" height="36" rx="8" fill="#64748B" stroke="#132238" stroke-width="4"/>
        <path d="M78 162 Q78 148 96 148 H160 Q178 148 178 162 Z" fill="${aktif ? '#7C3AED' : '#475569'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="110" cy="155" r="4" fill="#FDE047" stroke="#132238" stroke-width="2"/>
        <circle cx="128" cy="155" r="4" fill="#F97316" stroke="#132238" stroke-width="2"/>
        <circle cx="146" cy="155" r="4" fill="#22C55E" stroke="#132238" stroke-width="2"/>

        <!-- Rangka luar kipas -->
        <circle cx="128" cy="76" r="60" fill="#E0F2FE" stroke="#132238" stroke-width="5"/>
        <circle cx="128" cy="76" r="52" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3" stroke-dasharray="6 5"/>

        <!-- Baling-baling yang berputar -->
        <g class="kipas-blades">
          <path d="M128 76 C104 42 128 24 148 40 C158 48 142 66 128 76 Z" fill="${aktif ? '#3B82F6' : '#94A3B8'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C162 52 180 76 164 96 C156 106 138 90 128 76 Z" fill="${aktif ? '#60A5FA' : '#CBD5E1'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C152 110 128 128 108 112 C98 104 114 86 128 76 Z" fill="${aktif ? '#3B82F6' : '#94A3B8'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M128 76 C94 100 76 76 92 56 C100 46 118 62 128 76 Z" fill="${aktif ? '#60A5FA' : '#CBD5E1'}" stroke="#132238" stroke-width="3.5" stroke-linejoin="round"/>
        </g>

        <!-- Pusat kipas berwajah lucu -->
        <circle cx="128" cy="76" r="19" fill="${aktif ? '#F59E0B' : '#94A3B8'}" stroke="#132238" stroke-width="4"/>
        <circle cx="122" cy="73" r="2.8" fill="#132238"/>
        <circle cx="134" cy="73" r="2.8" fill="#132238"/>
        ${aktif
          ? '<path d="M122 81 Q128 87 134 81" fill="none" stroke="#132238" stroke-width="2.6" stroke-linecap="round"/>'
          : '<line x1="123" y1="82" x2="133" y2="82" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>'}
      </svg>`;
  },

  panahAliran() {
    return `
      <svg viewBox="0 0 64 32" class="svg-panah" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="4" y1="16" x2="48" y2="16" stroke="currentColor" stroke-width="5" stroke-linecap="round" class="flow-line"/>
        <path d="M40 7 L56 16 L40 25" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  },

  adik(mood = 'sedih') {
    const isHappy = mood === 'gembira';
    return `
      <svg viewBox="0 0 280 240" class="svg-adik" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Lantai lembut -->
        <ellipse cx="140" cy="212" rx="115" ry="18" fill="#DBEAFE"/>

        <!-- Karakter Adik -->
        <g transform="translate(18, 8)">
          <!-- Badan / baju -->
          <path d="M52 150 Q80 132 108 150 L118 200 H42 Z" fill="${isHappy ? '#F59E0B' : '#3B82F6'}" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <!-- Lengan -->
          ${isHappy
            ? '<path d="M50 162 L24 126" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/><path d="M50 162 L24 126" stroke="#132238" stroke-width="3.5" stroke-linecap="round" opacity="0.25"/><path d="M110 162 L136 126" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/>'
            : '<path d="M52 162 L38 192" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/><path d="M108 162 L124 190" stroke="#FDBA74" stroke-width="14" stroke-linecap="round"/>'}

          <!-- Kepala -->
          <circle cx="80" cy="96" r="46" fill="#FED7AA" stroke="#132238" stroke-width="4"/>
          <!-- Rambut lucu -->
          <path d="M36 92 C34 46 126 42 124 92 C112 72 96 68 80 74 C64 66 48 72 36 92 Z" fill="#1E293B" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>
          <path d="M74 52 Q84 36 94 52" fill="#1E293B" stroke="#132238" stroke-width="3" stroke-linecap="round"/>

          <!-- Pipi -->
          <ellipse cx="52" cy="108" rx="7" ry="4.5" fill="#FCA5A5" opacity="0.75"/>
          <ellipse cx="108" cy="108" rx="7" ry="4.5" fill="#FCA5A5" opacity="0.75"/>

          <!-- Mata berkedip -->
          <g class="adik-eyes">
            <ellipse cx="64" cy="96" rx="7" ry="8.5" fill="#132238"/>
            <ellipse cx="96" cy="96" rx="7" ry="8.5" fill="#132238"/>
            <circle cx="66.5" cy="93" r="2.6" fill="#FFFFFF"/>
            <circle cx="98.5" cy="93" r="2.6" fill="#FFFFFF"/>
          </g>

          <!-- Alis & mulut -->
          ${isHappy
            ? '<path d="M56 80 Q64 74 72 80" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M88 80 Q96 74 104 80" fill="none" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M65 112 Q80 128 95 112 Z" fill="#EF4444" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>'
            : '<path d="M56 82 L71 78" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M104 82 L89 78" stroke="#132238" stroke-width="3.2" stroke-linecap="round"/><path d="M67 121 Q80 110 93 121" fill="none" stroke="#132238" stroke-width="3.5" stroke-linecap="round"/><path d="M106 102 Q112 110 106 116 Q100 110 106 102 Z" fill="#38BDF8"/>'}
        </g>

        <!-- Mobil mainan mati + ikon baterai habis -->
        <g transform="translate(152, 134)">
          <rect x="6" y="34" width="96" height="32" rx="12" fill="#EF4444" stroke="#132238" stroke-width="4"/>
          <path d="M24 34 L36 12 H76 L88 34 Z" fill="#FCA5A5" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <rect x="40" y="18" width="32" height="12" rx="4" fill="#E0F2FE" stroke="#132238" stroke-width="2.5"/>
          <circle cx="30" cy="68" r="14" fill="#334155" stroke="#132238" stroke-width="4"/>
          <circle cx="30" cy="68" r="5" fill="#CBD5E1"/>
          <circle cx="80" cy="68" r="14" fill="#334155" stroke="#132238" stroke-width="4"/>
          <circle cx="80" cy="68" r="5" fill="#CBD5E1"/>

          ${isHappy ? '' : `
          <!-- Balon pikiran baterai habis -->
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
        <svg viewBox="0 0 110 90" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 34 H66 C78 34 78 16 64 16 C56 16 54 22 54 24" fill="none" stroke="#0EA5E9" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M18 52 H84 C96 52 96 70 82 70 C74 70 72 64 72 62" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M26 70 H54" fill="none" stroke="#7DD3FC" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="88" cy="28" r="5" fill="#38BDF8"/>
          <circle cx="18" cy="68" r="4" fill="#0EA5E9"/>
        </svg>`;
    }
    if (id === 'air') {
      return `
        <svg viewBox="0 0 110 90" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M55 12 C34 40 28 52 28 60 A27 27 0 0 0 82 60 C82 52 76 40 55 12 Z" fill="#3B82F6" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="44" cy="54" rx="5" ry="10" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 44 54)"/>
          <circle cx="48" cy="62" r="2.6" fill="#132238"/>
          <circle cx="62" cy="62" r="2.6" fill="#132238"/>
          <path d="M50 70 Q55 74 60 70" fill="none" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    if (id === 'batu') {
      return `
        <svg viewBox="0 0 110 90" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M18 68 L28 34 L56 20 L86 38 L92 68 Q92 76 80 76 H30 Q18 76 18 68 Z" fill="#94A3B8" stroke="#132238" stroke-width="4" stroke-linejoin="round"/>
          <path d="M28 34 L56 44 L86 38" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="46" cy="56" r="2.8" fill="#132238"/>
          <circle cx="64" cy="56" r="2.8" fill="#132238"/>
          <line x1="50" y1="65" x2="60" y2="65" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 110 90" class="svg-mini-card" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="55" y1="4" x2="55" y2="14" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="20" y1="22" x2="28" y2="28" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="90" y1="22" x2="82" y2="28" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="55" cy="40" r="22" fill="#FEF08A" stroke="#132238" stroke-width="4"/>
        <rect x="44" y="60" width="22" height="16" rx="5" fill="#94A3B8" stroke="#132238" stroke-width="3.5"/>
        <line x1="46" y1="68" x2="64" y2="68" stroke="#132238" stroke-width="2.5"/>
        <circle cx="48" cy="39" r="2.6" fill="#132238"/>
        <circle cx="62" cy="39" r="2.6" fill="#132238"/>
        <path d="M49 46 Q55 51 61 46" fill="none" stroke="#132238" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
  },

  balonMengapung() {
    return `
      <svg viewBox="0 0 140 160" class="svg-balon-float" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M70 106 Q62 126 74 140 T68 156" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>
        <polygon points="64,106 76,106 70,96" fill="#EC4899" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="70" cy="54" rx="44" ry="48" fill="#F43F5E" stroke="#132238" stroke-width="4"/>
        <ellipse cx="52" cy="34" rx="10" ry="16" fill="#FFFFFF" opacity="0.45" transform="rotate(24 52 34)"/>
        <circle cx="56" cy="54" r="3.8" fill="#132238"/>
        <circle cx="84" cy="54" r="3.8" fill="#132238"/>
        <path d="M60 66 Q70 76 80 66" fill="none" stroke="#132238" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
  },

  kotakMisteri() {
    return `
      <svg viewBox="0 0 180 140" class="svg-kotak-open" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Cahaya keluar dari kotak -->
        <polygon points="50,62 24,10 156,10 130,62" fill="#FEF08A" opacity="0.7"/>
        <path d="M90 16 L94 26 L104 30 L94 34 L90 44 L86 34 L76 30 L86 26 Z" fill="#F59E0B" class="sparkle"/>
        <!-- Tutup terbuka -->
        <g transform="rotate(-18 42 62)">
          <rect x="28" y="34" width="112" height="22" rx="8" fill="#F97316" stroke="#132238" stroke-width="4"/>
          <rect x="74" y="34" width="20" height="22" fill="#FDE047" stroke="#132238" stroke-width="3"/>
        </g>
        <!-- Badan kotak -->
        <rect x="38" y="62" width="104" height="64" rx="12" fill="#FB923C" stroke="#132238" stroke-width="4"/>
        <rect x="80" y="62" width="20" height="64" fill="#FDE047" stroke="#132238" stroke-width="3"/>
        <circle cx="62" cy="96" r="3.5" fill="#132238"/>
        <circle cx="118" cy="96" r="3.5" fill="#132238"/>
        <path d="M84 106 Q90 112 96 106" fill="none" stroke="#132238" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  },

  langkahRakit(nomor) {
    const commonStyle = 'stroke="#132238" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    if (nomor === 1) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="292" height="182" rx="22" fill="#EFF6FF"/>
          <!-- Tusuk sate -->
          <line x1="48" y1="108" x2="272" y2="108" stroke="#D97706" stroke-width="10" stroke-linecap="round"/>
          <!-- Sedotan -->
          <rect x="92" y="96" width="136" height="24" rx="8" fill="#38BDF8" ${commonStyle}/>
          <!-- Tutup botol kiri & kanan -->
          <ellipse cx="64" cy="108" rx="18" ry="38" fill="#EF4444" ${commonStyle}/>
          <ellipse cx="256" cy="108" rx="18" ry="38" fill="#EF4444" ${commonStyle}/>
          <!-- Panah penunjuk -->
          <path d="M160 44 V78 M148 66 L160 78 L172 66" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow"/>
          <text x="160" y="176" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#1E3A8A">1 Poros = 1 Sedotan + 1 Tusuk + 2 Tutup</text>
        </svg>`;
    }
    if (nomor === 2) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="292" height="182" rx="22" fill="#EFF6FF"/>
          <!-- Badan botol -->
          <rect x="74" y="54" width="156" height="66" rx="22" fill="#BAE6FD" ${commonStyle}/>
          <rect x="230" y="72" width="24" height="30" rx="6" fill="#0284C7" ${commonStyle}/>
          <!-- Selotip penempel -->
          <rect x="102" y="114" width="32" height="14" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <rect x="176" y="114" width="32" height="14" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <!-- Dua roda sejajar -->
          <circle cx="118" cy="134" r="24" fill="#EF4444" ${commonStyle}/>
          <circle cx="118" cy="134" r="8" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <circle cx="192" cy="134" r="24" fill="#EF4444" ${commonStyle}/>
          <circle cx="192" cy="134" r="8" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <!-- Garis sejajar -->
          <line x1="80" y1="162" x2="236" y2="162" stroke="#16A34A" stroke-width="4" stroke-dasharray="8 6"/>
          <text x="160" y="184" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#15803D">Tempel 2 poros sejajar di bawah botol</text>
        </svg>`;
    }
    if (nomor === 3) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="292" height="182" rx="22" fill="#EFF6FF"/>
          <!-- Sedotan -->
          <rect x="140" y="96" width="128" height="22" rx="8" fill="#38BDF8" ${commonStyle}/>
          <!-- Balon -->
          <ellipse cx="96" cy="107" rx="48" ry="38" fill="#F43F5E" ${commonStyle}/>
          <ellipse cx="82" cy="92" rx="14" ry="8" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 82 92)"/>
          <!-- Karet/selotip pengikat -->
          <rect x="136" y="90" width="18" height="34" rx="5" fill="#F59E0B" ${commonStyle}/>
          <path d="M145 50 V82 M134 70 L145 82 L156 70" fill="none" stroke="#EA580C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow"/>
          <text x="160" y="176" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#9A3412">Ikat erat balon pada ujung sedotan</text>
        </svg>`;
    }
    if (nomor === 4) {
      return `
        <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="292" height="182" rx="22" fill="#EFF6FF"/>
          <!-- Mobil botol -->
          <rect x="86" y="96" width="148" height="54" rx="20" fill="#BAE6FD" ${commonStyle}/>
          <rect x="234" y="110" width="20" height="24" rx="5" fill="#0284C7" ${commonStyle}/>
          <circle cx="122" cy="154" r="20" fill="#EF4444" ${commonStyle}/>
          <circle cx="200" cy="154" r="20" fill="#EF4444" ${commonStyle}/>
          <!-- Sedotan balon di atas -->
          <rect x="52" y="74" width="140" height="16" rx="6" fill="#38BDF8" ${commonStyle}/>
          <rect x="128" y="68" width="26" height="28" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>
          <ellipse cx="204" cy="68" rx="28" ry="20" fill="#F43F5E" ${commonStyle}/>
          <!-- Panah arah belakang -->
          <path d="M98 46 H48 M60 36 L48 46 L60 56" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow-x"/>
          <text x="160" y="188" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#1E3A8A">Ujung sedotan mengarah ke belakang</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 320 210" class="svg-step" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="14" y="14" width="292" height="182" rx="22" fill="#EFF6FF"/>
        <!-- Lantai datar -->
        <line x1="28" y1="168" x2="292" y2="168" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
        <!-- Mobil siap meluncur -->
        <g transform="translate(20, 0)">
          <rect x="86" y="100" width="136" height="48" rx="18" fill="#BAE6FD" ${commonStyle}/>
          <rect x="222" y="112" width="18" height="22" rx="5" fill="#0284C7" ${commonStyle}/>
          <circle cx="118" cy="150" r="18" fill="#EF4444" ${commonStyle}/>
          <circle cx="192" cy="150" r="18" fill="#EF4444" ${commonStyle}/>
          <rect x="52" y="80" width="128" height="14" rx="5" fill="#38BDF8" ${commonStyle}/>
          <!-- Balon mengembang -->
          <ellipse cx="190" cy="64" rx="42" ry="30" fill="#F43F5E" ${commonStyle}/>
          <ellipse cx="176" cy="52" rx="12" ry="7" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 176 52)"/>
          <!-- Panah arah gerak maju -->
          <path d="M242 118 H282 M270 106 L282 118 L270 130" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="bob-arrow-x"/>
          <!-- Panah udara keluar -->
          <path d="M46 87 H20" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round"/>
        </g>
        <text x="160" y="190" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="600" fill="#15803D">Tiup • Tahan dengan jari • Lepaskan!</text>
      </svg>`;
  },

  mobilBalon() {
    return `
      <svg viewBox="0 0 210 130" class="svg-mobil-balon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Semburan angin ke belakang -->
        <g class="car-airflow">
          <path d="M46 48 H8" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/>
          <path d="M44 58 H16" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
          <path d="M46 38 H22" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/>
          <polygon points="10,48 22,40 22,56" fill="#0EA5E9"/>
        </g>

        <!-- Sedotan di atas botol -->
        <rect x="46" y="42" width="102" height="12" rx="5" fill="#38BDF8" stroke="#132238" stroke-width="3.5"/>
        <!-- Selotip pengikat -->
        <rect x="98" y="38" width="20" height="22" rx="4" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/>

        <!-- Balon yang ukurannya bisa diatur dinamis -->
        <g class="car-balloon-wrap">
          <g class="car-balloon">
            <ellipse cx="148" cy="30" rx="34" ry="23" fill="#F43F5E" stroke="#132238" stroke-width="3.8"/>
            <ellipse cx="136" cy="21" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 136 21)"/>
          </g>
        </g>

        <!-- Badan botol -->
        <rect x="64" y="56" width="114" height="42" rx="16" fill="#93C5FD" stroke="#132238" stroke-width="4"/>
        <rect x="76" y="64" width="76" height="8" rx="4" fill="#FFFFFF" opacity="0.5"/>
        <rect x="178" y="67" width="16" height="20" rx="4" fill="#2563EB" stroke="#132238" stroke-width="3.5"/>

        <!-- Roda belakang -->
        <g class="car-wheel wheel-back">
          <circle cx="92" cy="100" r="18" fill="#EF4444" stroke="#132238" stroke-width="4"/>
          <circle cx="92" cy="100" r="6" fill="#FEF2F2" stroke="#132238" stroke-width="2.5"/>
          <line x1="92" y1="84" x2="92" y2="94" stroke="#132238" stroke-width="2.5"/>
          <line x1="92" y1="106" x2="92" y2="116" stroke="#132238" stroke-width="2.5"/>
        </g>

        <!-- Roda depan -->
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
        <path d="M45 6 L56.5 30.5 L83 34 L63.5 52.5 L68.5 79 L45 66 L21.5 79 L26.5 52.5 L7 34 L33.5 30.5 Z"
          fill="${aktif ? '#FACC15' : '#E2E8F0'}" stroke="${aktif ? '#B45309' : '#94A3B8'}" stroke-width="4" stroke-linejoin="round"/>
        ${aktif ? `
          <circle cx="37" cy="43" r="3.2" fill="#132238"/>
          <circle cx="53" cy="43" r="3.2" fill="#132238"/>
          <path d="M38 52 Q45 59 52 52" fill="none" stroke="#132238" stroke-width="3" stroke-linecap="round"/>
        ` : ''}
      </svg>`;
  },

  perasaan(id) {
    const configs = {
      'sedih': { fill: '#DBEAFE', stroke: '#2563EB', mouth: '<path d="M34 64 Q45 52 56 64" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '<path d="M62 46 Q67 54 62 60 Q57 54 62 46 Z" fill="#38BDF8"/>' },
      'biasa': { fill: '#FEF3C7', stroke: '#D97706', mouth: '<line x1="33" y1="60" x2="57" y2="60" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '' },
      'senang': { fill: '#DCFCE7', stroke: '#16A34A', mouth: '<path d="M31 54 Q45 69 59 54" fill="none" stroke="#132238" stroke-width="4" stroke-linecap="round"/>', extra: '<ellipse cx="27" cy="52" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.7"/><ellipse cx="63" cy="52" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.7"/>' },
      'sangat-senang': { fill: '#FEF08A', stroke: '#EA580C', mouth: '<path d="M29 52 Q45 72 61 52 Z" fill="#EF4444" stroke="#132238" stroke-width="3" stroke-linejoin="round"/>', extra: '<path d="M16 20 L19 26 L25 29 L19 32 L16 38 L13 32 L7 29 L13 26 Z" fill="#F59E0B"/><path d="M74 16 L76 21 L81 23 L76 25 L74 30 L72 25 L67 23 L72 21 Z" fill="#EC4899"/>' }
    };
    const c = configs[id] || configs['senang'];
    return `
      <svg viewBox="0 0 90 90" class="svg-face" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="45" cy="45" r="36" fill="${c.fill}" stroke="${c.stroke}" stroke-width="4.5"/>
        <circle cx="34" cy="40" r="4.5" fill="#132238"/>
        <circle cx="56" cy="40" r="4.5" fill="#132238"/>
        <circle cx="35.5" cy="38.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="57.5" cy="38.5" r="1.6" fill="#FFFFFF"/>
        ${c.mouth}
        ${c.extra}
      </svg>`;
  }
};
