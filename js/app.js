/**
 * app.js — Logika utama "Petualangan Energi"
 * State terpusat, navigasi 5 layar, interaksi sentuh/klik/drag-drop, timer,
 * simulasi fisika mobil balon, kuis, suara sintetis Web Audio API, & QR Code.
 */

(() => {
  'use strict';

  /* ==================== STATE TERPUSAT ==================== */
  const state = {
    mode: null, // 'guru' | 'siswa'
    namaSiswa: '',
    absenSiswa: '',
    avatar: '🚀',
    layarSekarang: 1,
    selesai: { 1: false, 2: false, 3: false, 4: false, 5: false },
    modeBergambar: false,
    sisaWaktu: KONTEN.layar3.durasiTimerDetik,
    timerBerjalan: false,
    bukaKunciGuru: false,
    suaraAktif: true,
    skorKuis: 0,
    perasaan: null,

    // Detail internal per layar
    l1: {
      selectedChip: null,
      placed: { senter: { awal: null, akhir: null }, kipas: { awal: null, akhir: null } },
      wrongCount: { senter: 0, kipas: 0 }
    },
    l2: {
      p1Done: false,
      p2Selected: null,
      p2Done: false,
      mysteryOpened: false
    },
    l3: {
      step: 1,
      visited: { 1: true, 2: false, 3: false, 4: false, 5: false }
    },
    l4: {
      stage: 0,
      visitedStages: { 1: false, 2: false, 3: false },
      airLevel: 1, // 0=40%, 1=65%, 2=90%
      isMoving: false
    },
    l5: {
      unlocked: false, // Terkunci di Mode Siswa sampai token dimasukkan
      activeToken: '', // Token yang dipakai untuk membuka sesi aktif
      index: 0, // 0..9 = soal, 10 = refleksi, 11 = selesai
      answered: {}, // { [qId]: true/false } (percobaan pertama)
      selectedOption: {}, // { [qId]: indexPilihanAcak }
      shuffledPilihan: {}, // { [qId]: array pilihan teracak }
      shuffledKartu: {}, // { [qId]: array kartu teracak }
      cardStates: {} // { [qId]: { selected, placed: { s1, s2 }, done, wrongOnce } }
    }
  };

  let timerInterval = null;
  let audioCtx = null;

  /* ==================== UTILITAS & SUARA SINTETIS ==================== */
  const $ = (id) => document.getElementById(id);

  function ensureAudio() {
    if (!state.suaraAktif) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = 'sine', vol = 0.14, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const SFX = {
    pop() { playTone(520, 0.09, 'sine', 0.12); },
    benar() {
      playTone(523.25, 0.14, 'triangle', 0.16, 0);
      playTone(659.25, 0.14, 'triangle', 0.16, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.18, 0.18);
    },
    salah() {
      playTone(260, 0.14, 'sawtooth', 0.08, 0);
      playTone(195, 0.22, 'sawtooth', 0.08, 0.1);
    },
    whoosh() {
      const ctx = ensureAudio();
      if (!ctx) return;
      const dur = 0.55;
      const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(300, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.2);
      filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    },
    bell() {
      playTone(880, 0.3, 'sine', 0.18, 0);
      playTone(1174.66, 0.45, 'sine', 0.15, 0.18);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, i === 3 ? 0.42 : 0.15, 'triangle', 0.16, i * 0.11));
    }
  };

  function launchConfetti(count = 48) {
    const layer = $('confetti-layer');
    if (!layer) return;
    const colors = ['#2563EB', '#F59E0B', '#F97316', '#7C3AED', '#22C55E', '#EC4899'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = (2.1 + Math.random() * 1.8).toFixed(2) + 's';
      el.style.animationDelay = (Math.random() * 0.45).toFixed(2) + 's';
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 4500);
    }
  }

  const STORAGE_KEYS = {
    tokenRound: 'pe_guru_token_round_v1',
    usedTokens: 'pe_siswa_used_tokens_v1'
  };

  function getTodayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function loadTokenRound() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.tokenRound) || '{}');
      if (saved.date === getTodayKey() && Number.isInteger(saved.round) && saved.round >= 1) {
        return saved.round;
      }
    } catch {}
    return 1;
  }

  function saveTokenRound(round) {
    try {
      localStorage.setItem(STORAGE_KEYS.tokenRound, JSON.stringify({ date: getTodayKey(), round }));
    } catch {}
  }

  let currentTokenRound = loadTokenRound();

  function loadUsedTokens() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.usedTokens) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function markTokenUsed(token) {
    if (!token) return;
    const key = `${getTodayKey()}:${token}`;
    const used = loadUsedTokens();
    if (!used.includes(key)) {
      used.push(key);
      try {
        localStorage.setItem(STORAGE_KEYS.usedTokens, JSON.stringify(used.slice(-100)));
      } catch {}
    }
  }

  function isTokenUsed(token) {
    return loadUsedTokens().includes(`${getTodayKey()}:${token}`);
  }

  function computeTokenForRound(round = 1) {
    const custom = (KONTEN.app.tokenLayar5 || '').trim();
    if (custom) return custom.toUpperCase();
    // Hash deterministik berdasarkan tanggal + nomor sesi (sama di laptop guru & HP siswa)
    const key = `${getTodayKey()}-S${round}-PE2026`;
    let hash = 2166136261;
    for (let i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const num = (Math.abs(hash) % 9000) + 1000;
    return String(num);
  }

  function getTokenLayar5() {
    return computeTokenForRound(currentTokenRound);
  }

  function findValidRoundForToken(entered) {
    const custom = (KONTEN.app.tokenLayar5 || '').trim();
    if (custom) return entered === custom.toUpperCase() ? 1 : 0;
    // Terima token sesi valid hari ini (Sesi 1..30)
    for (let r = 1; r <= 30; r++) {
      if (computeTokenForRound(r) === entered) return r;
    }
    return 0;
  }

  function updateGuruTokenUI() {
    const tok = getTokenLayar5();
    const sessText = (KONTEN.app.tokenLayar5 || '').trim() ? 'Token Tetap' : `Sesi ${currentTokenRound}`;
    if ($('guru-token-display')) $('guru-token-display').textContent = tok;
    if ($('token-lcd-display')) $('token-lcd-display').textContent = tok;
    if ($('guru-token-session')) $('guru-token-session').textContent = sessText;
    if ($('token-lcd-session')) $('token-lcd-session').textContent = sessText;
  }

  function rotateToken() {
    if ((KONTEN.app.tokenLayar5 || '').trim()) return;
    currentTokenRound = currentTokenRound >= 30 ? 1 : currentTokenRound + 1;
    saveTokenRound(currentTokenRound);
    updateGuruTokenUI();
    SFX.pop();
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* ==================== QR CODE GENERATOR (MURNI JS, OFFLINE-SAFE) ==================== */
  // Generator QR Byte-mode ringan untuk tautan Mode Siswa (Versi 1..10, EC Level L)
  const QRGen = (() => {
    const EXP = new Array(512);
    const LOG = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 256) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

    function rsPoly(ecLen) {
      let g = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(g.length + 1).fill(0);
        for (let j = 0; j < g.length; j++) {
          next[j] ^= g[j];
          next[j + 1] ^= gfMul(g[j], EXP[i]);
        }
        g = next;
      }
      return g;
    }

    function rsEncode(data, ecLen) {
      const gen = rsPoly(ecLen);
      const res = data.concat(new Array(ecLen).fill(0));
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return res.slice(data.length);
    }

    // [version, dataCodewords, ecPerBlock, blocksG1, dataPerBlockG1, alignCenters]
    const SPECS = [
      null,
      [1, 19, 7, 1, 19, []],
      [2, 34, 10, 1, 34, [6, 18]],
      [3, 55, 15, 1, 55, [6, 22]],
      [4, 80, 20, 1, 80, [6, 26]],
      [5, 108, 26, 1, 108, [6, 30]],
      [6, 136, 18, 2, 68, [6, 34]],
      [7, 156, 20, 2, 78, [6, 22, 38]],
      [8, 194, 24, 2, 97, [6, 24, 42]],
      [9, 232, 30, 2, 116, [6, 26, 46]],
      [10, 274, 18, 4, 68, [6, 28, 50]]
    ];
    // Fix V10 group counts manually: 2 blocks of 68 + 2 blocks of 69

    function bchFormat(fmt) {
      let d = fmt << 10;
      const g = 0x537;
      for (let i = 14; i >= 10; i--) {
        if ((d >> i) & 1) d ^= g << (i - 10);
      }
      return ((fmt << 10) | d) ^ 0x5412;
    }

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(text));
      let spec = null;
      for (let v = 1; v <= 10; v++) {
        const capBytes = SPECS[v][1] - (v <= 9 ? 2 : 3);
        if (bytes.length <= capBytes) {
          spec = SPECS[v];
          break;
        }
      }
      if (!spec) return null;

      const [ver, totalData, ecLen, numBlocks, blockLen, aligns] = spec;
      const size = ver * 4 + 17;

      // Build bit stream (byte mode = 0100)
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      pushBits(4, 4);
      pushBits(bytes.length, ver <= 9 ? 8 : 16);
      bytes.forEach((b) => pushBits(b, 8));
      const maxBits = totalData * 8;
      const term = Math.min(4, maxBits - bits.length);
      for (let i = 0; i < term; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const cw = [];
      for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
        cw.push(byte);
      }
      const pads = [0xec, 0x11];
      let pi = 0;
      while (cw.length < totalData) {
        cw.push(pads[pi++ % 2]);
      }

      // Split into blocks & compute EC
      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (let b = 0; b < numBlocks; b++) {
        const len = ver === 10 && b >= 2 ? 69 : blockLen;
        const db = cw.slice(offset, offset + len);
        offset += len;
        dataBlocks.push(db);
        ecBlocks.push(rsEncode(db, ecLen));
      }

      // Interleave
      const finalCw = [];
      const maxDb = Math.max(...dataBlocks.map((d) => d.length));
      for (let i = 0; i < maxDb; i++) {
        for (const db of dataBlocks) if (i < db.length) finalCw.push(db[i]);
      }
      for (let i = 0; i < ecLen; i++) {
        for (const eb of ecBlocks) finalCw.push(eb[i]);
      }

      // Build matrix
      const mat = Array.from({ length: size }, () => new Array(size).fill(null));
      const isFunc = Array.from({ length: size }, () => new Array(size).fill(false));

      const setMod = (r, c, v, fn = true) => {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        mat[r][c] = v ? 1 : 0;
        if (fn) isFunc[r][c] = true;
      };

      const drawFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const rr = r0 + r, cc = c0 + c;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            const on =
              (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
              (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
              (r >= 2 && r <= 4 && c >= 2 && c <= 4);
            setMod(rr, cc, on, true);
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      // Alignment patterns
      if (aligns.length) {
        for (const ar of aligns) {
          for (const ac of aligns) {
            if (isFunc[ar][ac]) continue;
            for (let r = -2; r <= 2; r++) {
              for (let c = -2; c <= 2; c++) {
                const dist = Math.max(Math.abs(r), Math.abs(c));
                setMod(ar + r, ac + c, dist !== 1, true);
              }
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        if (!isFunc[6][i]) setMod(6, i, i % 2 === 0, true);
        if (!isFunc[i][6]) setMod(i, 6, i % 2 === 0, true);
      }

      // Dark module & reserve format info
      setMod(size - 8, 8, 1, true);
      for (let i = 0; i < 9; i++) {
        if (!isFunc[8][i]) setMod(8, i, 0, true);
        if (!isFunc[i][8]) setMod(i, 8, 0, true);
      }
      for (let i = 0; i < 8; i++) {
        if (!isFunc[8][size - 1 - i]) setMod(8, size - 1 - i, 0, true);
        if (!isFunc[size - 1 - i][8]) setMod(size - 1 - i, 8, 0, true);
      }

      // Place data bits (zigzag)
      const dataBits = [];
      for (const byte of finalCw) {
        for (let i = 7; i >= 0; i--) dataBits.push((byte >> i) & 1);
      }
      let bi = 0;
      let up = true;
      for (let col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < size; step++) {
          const r = up ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!isFunc[r][c]) {
              const bit = bi < dataBits.length ? dataBits[bi++] : 0;
              // Mask 0: (r + c) % 2 === 0
              const masked = ((r + c) % 2 === 0) ? bit ^ 1 : bit;
              mat[r][c] = masked;
            }
          }
        }
        up = !up;
      }

      // Write format info (EC L = 01, Mask 0 = 000 -> 01000 = 8)
      const fmtBits = bchFormat(8);
      for (let i = 0; i <= 5; i++) mat[8][i] = (fmtBits >> (14 - i)) & 1;
      mat[8][7] = (fmtBits >> 8) & 1;
      mat[8][8] = (fmtBits >> 7) & 1;
      mat[7][8] = (fmtBits >> 6) & 1;
      for (let i = 9; i < 15; i++) mat[14 - i][8] = (fmtBits >> (14 - i)) & 1;

      for (let i = 0; i <= 6; i++) mat[size - 1 - i][8] = (fmtBits >> (14 - i)) & 1;
      for (let i = 7; i < 15; i++) mat[8][size - 15 + i] = (fmtBits >> (14 - i)) & 1;

      return mat;
    }

    function renderTo(container, text, px = 210) {
      container.innerHTML = '';
      const mat = encode(text);
      if (!mat) {
        container.textContent = 'URL terlalu panjang untuk QR.';
        return;
      }
      const quiet = 2;
      const n = mat.length + quiet * 2;
      const scale = Math.max(4, Math.floor(px / n));
      const canvas = document.createElement('canvas');
      canvas.width = n * scale;
      canvas.height = n * scale;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#132238';
      for (let r = 0; r < mat.length; r++) {
        for (let c = 0; c < mat.length; c++) {
          if (mat[r][c]) {
            ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
          }
        }
      }
      container.appendChild(canvas);
    }

    return { renderTo };
  })();

  /* ==================== NAVIGASI & STATE GLOBAL ==================== */
  function tampilkanLayar(n) {
    const target = Math.max(1, Math.min(KONTEN.app.jumlahLayar, Number(n) || 1));
    state.layarSekarang = target;

    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.screen) === target);
    });

    // Tombol Buku Saku hanya tampil pada Layar 1–4 (disembunyikan di Layar 5 / Kuis)
    const btnBuku = $('btn-open-buku');
    if (btnBuku) btnBuku.classList.toggle('hidden', target > 4);
    if (target > 4 && bsState.open) closeBukuSaku();

    updateProgressUI();
    updateNavButtons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateProgressUI() {
    document.querySelectorAll('#progress-dots .dot').forEach((dot) => {
      const step = Number(dot.dataset.step);
      const isActive = step === state.layarSekarang;
      const isDone = Boolean(state.selesai[step]);
      dot.classList.toggle('active', isActive);
      dot.classList.toggle('done', isDone && !isActive);
      dot.textContent = isDone && !isActive ? '✓' : String(step);
    });
    $('footer-status').textContent = `Layar ${state.layarSekarang} dari ${KONTEN.app.jumlahLayar}`;
  }

  function updateNavButtons() {
    const prevBtn = $('btn-prev');
    const nextBtn = $('btn-next');
    prevBtn.disabled = state.layarSekarang <= 1;

    const canNext =
      state.layarSekarang < KONTEN.app.jumlahLayar &&
      (state.selesai[state.layarSekarang] || (state.mode === 'guru' && state.bukaKunciGuru));
    nextBtn.disabled = !canNext;
    nextBtn.textContent = state.layarSekarang === KONTEN.app.jumlahLayar ? 'Selesai ✓' : 'Lanjut →';
  }

  function applyMode(mode) {
    state.mode = mode;
    document.body.classList.toggle('mode-guru', mode === 'guru');
    document.body.classList.toggle('mode-siswa', mode === 'siswa');

    const badge = $('user-badge');
    if (mode === 'guru') {
      badge.textContent = 'Mode Guru';
      badge.classList.remove('is-siswa');
      updateGuruTokenUI();
    } else {
      const labelNama = state.namaSiswa.trim() || 'Siswa';
      const labelAbsen = state.absenSiswa ? `No. ${state.absenSiswa} · ` : '';
      badge.textContent = `${state.avatar} ${labelAbsen}${labelNama}`;
      badge.classList.add('is-siswa');
      closeGuruDrawer();
    }

    $('landing-screen').classList.add('hidden');
    $('app-shell').classList.remove('hidden');
    renderLayar5();
    tampilkanLayar(state.layarSekarang);
  }

  function backToLanding() {
    pauseTimer();
    closeGuruDrawer();
    $('app-shell').classList.add('hidden');
    $('landing-screen').classList.remove('hidden');
    $('mode-select-grid').classList.remove('hidden');
    $('siswa-setup-card').classList.add('hidden');
    $('guru-login-card').classList.add('hidden');
  }

  /* ==================== LAYAR 1: TEBAK ENERGI ==================== */
  function renderLayar1() {
    $('s1-title').textContent = KONTEN.layar1.judul;
    $('s1-subtitle').textContent = KONTEN.layar1.subjudul;
    $('s1-bank-label').textContent = KONTEN.layar1.labelBank;

    const objWrap = $('s1-objects');
    objWrap.innerHTML = KONTEN.layar1.benda.map((b) => {
      const placed = state.l1.placed[b.id];
      const done = placed.awal === b.kunciAwal && placed.akhir === b.kunciAkhir;
      const svgHtml = b.id === 'senter' ? SVG.senter(done) : SVG.kipas(done);

      const getChipLabel = (id) => {
        const c = KONTEN.layar1.kartu.find((k) => k.id === id);
        return c ? `${c.icon} ${c.label}` : '';
      };

      const awalFilled = Boolean(placed.awal);
      const akhirFilled = Boolean(placed.akhir);
      const pulse = Boolean(state.l1.selectedChip);

      return `
        <article class="object-card" data-benda="${b.id}">
          <div class="object-svg-wrap" id="svg-wrap-${b.id}">${svgHtml}</div>
          <h2 class="object-name">${b.nama}</h2>
          <div class="slots-row">
            <button type="button" class="target-slot ${awalFilled ? 'correct' : pulse ? 'is-pulse' : ''}"
              data-benda="${b.id}" data-slot="awal" ${awalFilled ? 'disabled' : ''}
              aria-label="Energi awal ${b.nama}">
              ${awalFilled ? `✓ ${getChipLabel(placed.awal)}` : 'Energi awal'}
            </button>
            <div class="arrow-slot ${done ? 'active' : ''}">${SVG.panahAliran()}</div>
            <button type="button" class="target-slot ${akhirFilled ? 'correct' : pulse ? 'is-pulse' : ''}"
              data-benda="${b.id}" data-slot="akhir" ${akhirFilled ? 'disabled' : ''}
              aria-label="Energi akhir ${b.nama}">
              ${akhirFilled ? `✓ ${getChipLabel(placed.akhir)}` : 'Energi akhir'}
            </button>
          </div>
          <div class="object-feedback hidden" id="fb-l1-${b.id}" role="status" aria-live="polite"></div>
        </article>`;
    }).join('');

    // Render bank kartu
    const usedIds = new Set();
    Object.values(state.l1.placed).forEach((p) => {
      if (p.awal) usedIds.add(p.awal);
      if (p.akhir) usedIds.add(p.akhir);
    });

    const bank = $('s1-bank');
    bank.innerHTML = KONTEN.layar1.kartu.map((k) => {
      const used = usedIds.has(k.id);
      const selected = state.l1.selectedChip === k.id;
      return `
        <button type="button" class="energy-chip ${selected ? 'selected' : ''} ${used ? 'used' : ''}"
          data-chip="${k.id}" draggable="${!used}" ${used ? 'disabled' : ''}>
          <span aria-hidden="true">${k.icon}</span>
          <span>${k.label}</span>
        </button>`;
    }).join('');

    // Event kartu
    bank.querySelectorAll('.energy-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.chip;
        if (usedIds.has(id)) return;
        SFX.pop();
        state.l1.selectedChip = state.l1.selectedChip === id ? null : id;
        renderLayar1();
      });
      btn.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', btn.dataset.chip);
        state.l1.selectedChip = btn.dataset.chip;
      });
    });

    // Event target slot (klik + drag-drop opsional)
    objWrap.querySelectorAll('.target-slot').forEach((slot) => {
      slot.addEventListener('click', () => {
        if (!state.l1.selectedChip) {
          slot.classList.remove('wrong');
          void slot.offsetWidth;
          slot.classList.add('wrong');
          setTimeout(() => slot.classList.remove('wrong'), 380);
          return;
        }
        tryPlaceL1(slot.dataset.benda, slot.dataset.slot, state.l1.selectedChip, slot);
      });
      slot.addEventListener('dragover', (e) => e.preventDefault());
      slot.addEventListener('drop', (e) => {
        e.preventDefault();
        const chipId = e.dataTransfer.getData('text/plain') || state.l1.selectedChip;
        if (chipId) tryPlaceL1(slot.dataset.benda, slot.dataset.slot, chipId, slot);
      });
    });

    // Restore feedback benda yang sudah selesai
    KONTEN.layar1.benda.forEach((b) => {
      const p = state.l1.placed[b.id];
      if (p.awal === b.kunciAwal && p.akhir === b.kunciAkhir) {
        showL1Feedback(b.id, 'ok', `✓ ${b.feedbackBenar}`);
      }
    });

    const allDone = KONTEN.layar1.benda.every((b) => {
      const p = state.l1.placed[b.id];
      return p.awal === b.kunciAwal && p.akhir === b.kunciAkhir;
    });
    const banner = $('s1-complete-banner');
    if (allDone) {
      banner.classList.remove('hidden');
      $('s1-banner-text').textContent = KONTEN.layar1.bannerSelesai;
      $('s1-stars').innerHTML = [0, 1, 2].map((i) => `<span style="animation-delay:${i * 0.14}s">${SVG.bintangSenyum(true)}</span>`).join('');
      if (!state.selesai[1]) {
        state.selesai[1] = true;
        SFX.fanfare();
        launchConfetti(32);
        updateProgressUI();
        updateNavButtons();
      }
    } else {
      banner.classList.add('hidden');
    }
  }

  function showL1Feedback(bendaId, type, text) {
    const el = $(`fb-l1-${bendaId}`);
    if (!el) return;
    el.className = `object-feedback ${type}`;
    el.textContent = text;
  }

  function tryPlaceL1(bendaId, slotType, chipId, slotEl) {
    const benda = KONTEN.layar1.benda.find((b) => b.id === bendaId);
    if (!benda) return;
    const expected = slotType === 'awal' ? benda.kunciAwal : benda.kunciAkhir;

    if (chipId === expected) {
      state.l1.placed[bendaId][slotType] = chipId;
      state.l1.selectedChip = null;
      SFX.benar();
      renderLayar1();
    } else {
      state.l1.wrongCount[bendaId] += 1;
      SFX.salah();
      slotEl.classList.remove('wrong');
      void slotEl.offsetWidth;
      slotEl.classList.add('wrong');
      setTimeout(() => slotEl.classList.remove('wrong'), 450);

      if (state.l1.wrongCount[bendaId] >= 2) {
        showL1Feedback(bendaId, 'hint', `✗ ${KONTEN.layar1.feedbackSalah} ${benda.hint}`);
      } else {
        showL1Feedback(bendaId, 'err', `✗ ${KONTEN.layar1.feedbackSalah}`);
      }
    }
  }

  function resetLayar1() {
    state.l1 = {
      selectedChip: null,
      placed: { senter: { awal: null, akhir: null }, kipas: { awal: null, akhir: null } },
      wrongCount: { senter: 0, kipas: 0 }
    };
    state.selesai[1] = false;
    renderLayar1();
    updateProgressUI();
    updateNavButtons();
  }

  /* ==================== LAYAR 2: CERITA ADIK ==================== */
  function renderLayar2() {
    $('s2-title').textContent = KONTEN.layar2.judul;
    $('s2-subtitle').textContent = KONTEN.layar2.subjudul;

    $('s2-adik-svg').innerHTML = SVG.adik(state.l2.mysteryOpened ? 'gembira' : 'sedih');
    $('s2-p1-text').textContent = KONTEN.layar2.panel1.teks;
    $('s2-p1-question').textContent = KONTEN.layar2.panel1.pertanyaan;

    const p1Choices = $('s2-p1-choices');
    p1Choices.innerHTML = KONTEN.layar2.panel1.pilihan.map((p) => {
      const cls = state.l2.p1Done && p.benar ? 'correct' : '';
      return `
        <button type="button" class="choice-btn ${cls}" data-id="${p.id}" ${state.l2.p1Done ? 'disabled' : ''}>
          <span class="choice-letter">${p.id}</span>
          <span>${state.l2.p1Done && p.benar ? '✓ ' : ''}${p.label}</span>
        </button>`;
    }).join('');

    p1Choices.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = KONTEN.layar2.panel1.pilihan.find((p) => p.id === btn.dataset.id);
        const fb = $('s2-p1-feedback');
        fb.classList.remove('hidden');
        if (chosen.benar) {
          state.l2.p1Done = true;
          SFX.benar();
          fb.className = 'inline-feedback ok';
          fb.textContent = `✓ ${chosen.feedback}`;
          renderLayar2();
        } else {
          SFX.salah();
          btn.classList.remove('wrong');
          void btn.offsetWidth;
          btn.classList.add('wrong');
          fb.className = 'inline-feedback err';
          fb.textContent = `✗ ${chosen.feedback}`;
        }
      });
    });

    // Panel 2
    const p2 = $('s2-panel-2');
    p2.classList.toggle('hidden', !state.l2.p1Done);
    if (state.l2.p1Done) {
      $('s2-p2-question').textContent = KONTEN.layar2.panel2.pertanyaan;
      const p2Wrap = $('s2-p2-choices');
      p2Wrap.innerHTML = KONTEN.layar2.panel2.kartu.map((k) => {
        const isSel = state.l2.p2Selected === k.id;
        const isOk = k.benar && state.l2.p2Done;
        return `
          <button type="button" class="energy-card ${isSel ? 'selected' : ''} ${isOk ? 'is-udara-ok' : ''}" data-id="${k.id}">
            ${SVG.kartuEnergiL2(k.id)}
            <span>${isOk ? '✓ ' : ''}${k.label}</span>
          </button>`;
      }).join('');

      p2Wrap.querySelectorAll('.energy-card').forEach((card) => {
        card.addEventListener('click', () => {
          const item = KONTEN.layar2.panel2.kartu.find((k) => k.id === card.dataset.id);
          state.l2.p2Selected = item.id;
          const res = $('s2-p2-result');
          const fb = $('s2-p2-feedback');
          const balloon = $('s2-balloon-svg');
          res.classList.remove('hidden');

          if (item.benar) {
            state.l2.p2Done = true;
            SFX.benar();
            fb.className = 'inline-feedback ok';
            fb.textContent = `✓ ${item.feedback}`;
            balloon.innerHTML = SVG.balonMengapung();
            balloon.classList.remove('hidden');
            renderLayar2();
          } else {
            SFX.pop();
            fb.className = 'inline-feedback info';
            fb.textContent = item.feedback;
            balloon.classList.add('hidden');
            p2Wrap.querySelectorAll('.energy-card').forEach((el) => el.classList.toggle('selected', el.dataset.id === item.id));
          }
        });
      });

      if (state.l2.p2Done) {
        const udara = KONTEN.layar2.panel2.kartu.find((k) => k.benar);
        $('s2-p2-result').classList.remove('hidden');
        $('s2-p2-feedback').className = 'inline-feedback ok';
        $('s2-p2-feedback').textContent = `✓ ${udara.feedback}`;
        $('s2-balloon-svg').innerHTML = SVG.balonMengapung();
        $('s2-balloon-svg').classList.remove('hidden');
      }
    }

    // Panel 3
    const p3 = $('s2-panel-3');
    p3.classList.toggle('hidden', !state.l2.p2Done);
    if (state.l2.p2Done) {
      $('s2-p3-question').textContent = KONTEN.layar2.panel3.pertanyaan;
      const btnMisteri = $('btn-buka-misteri');
      const rev = $('s2-mystery-reveal');
      btnMisteri.classList.toggle('hidden', state.l2.mysteryOpened);
      rev.classList.toggle('hidden', !state.l2.mysteryOpened);
      if (state.l2.mysteryOpened) {
        $('s2-box-svg').innerHTML = SVG.kotakMisteri();
        $('s2-materials').innerHTML = KONTEN.layar2.panel3.bahan.map((m, i) =>
          `<span class="mat-chip" style="animation-delay:${i * 0.08}s">${m.icon} ${m.nama}</span>`
        ).join('');
        $('s2-cheer').textContent = KONTEN.layar2.panel3.pesanSemangat;
      }
    }
  }

  function resetLayar2() {
    state.l2 = { p1Done: false, p2Selected: null, p2Done: false, mysteryOpened: false };
    state.selesai[2] = false;
    $('s2-p1-feedback').classList.add('hidden');
    $('s2-p2-result').classList.add('hidden');
    renderLayar2();
    updateProgressUI();
    updateNavButtons();
  }

  /* ==================== LAYAR 3: PETUNJUK MERAKIT & TIMER ==================== */
  function renderLayar3() {
    $('s3-title').textContent = KONTEN.layar3.judul;
    $('s3-subtitle').textContent = KONTEN.layar3.subjudul;

    const total = KONTEN.layar3.langkah.length;
    const stepObj = KONTEN.layar3.langkah[state.l3.step - 1];
    state.l3.visited[state.l3.step] = true;

    const card = $('s3-step-card');
    card.classList.toggle('is-bergambar', state.modeBergambar);
    $('btn-mode-standar').classList.toggle('active', !state.modeBergambar);
    $('btn-mode-standar').setAttribute('aria-pressed', String(!state.modeBergambar));
    $('btn-mode-bergambar').classList.toggle('active', state.modeBergambar);
    $('btn-mode-bergambar').setAttribute('aria-pressed', String(state.modeBergambar));

    $('s3-step-svg').innerHTML = SVG.langkahRakit(stepObj.nomor);
    $('s3-step-badge').textContent = `Langkah ${stepObj.nomor}/${total}`;

    const textEl = $('s3-step-text');
    const kwEl = $('s3-step-keywords');
    if (state.modeBergambar) {
      textEl.classList.add('hidden');
      kwEl.classList.remove('hidden');
      const parts = stepObj.bergambar.split('•').map((s) => s.trim());
      kwEl.innerHTML = parts.map((p, i) =>
        `<span class="kw-badge"><span>${stepObj.ikonBergambar[i] || '✨'}</span><span>${p}</span></span>`
      ).join('');
    } else {
      textEl.classList.remove('hidden');
      kwEl.classList.add('hidden');
      textEl.textContent = stepObj.standar;
    }

    $('btn-step-prev').disabled = state.l3.step <= 1;
    $('btn-step-next').disabled = state.l3.step >= total;

    const pills = $('s3-step-pills');
    pills.innerHTML = KONTEN.layar3.langkah.map((l) => {
      const act = l.nomor === state.l3.step;
      const vis = state.l3.visited[l.nomor];
      return `<button type="button" class="step-pill ${act ? 'active' : vis ? 'visited' : ''}" data-step="${l.nomor}">${l.nomor}</button>`;
    }).join('');
    pills.querySelectorAll('.step-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.pop();
        state.l3.step = Number(btn.dataset.step);
        checkLayar3Done();
        renderLayar3();
      });
    });

    $('btn-siap-uji').classList.toggle('hidden', state.l3.step !== total);
    updateTimerUI();
  }

  function checkLayar3Done() {
    if (state.l3.step === KONTEN.layar3.langkah.length && !state.selesai[3]) {
      state.selesai[3] = true;
      updateProgressUI();
      updateNavButtons();
    }
  }

  function updateTimerUI() {
    const bar = $('s3-timer-bar');
    const disp = $('timer-display');
    const alertEl = $('timer-alert');
    disp.textContent = formatTime(state.sisaWaktu);
    const isDone = state.sisaWaktu <= 0;
    const isWarn = !isDone && state.sisaWaktu <= KONTEN.layar3.peringatanDetik;
    bar.classList.toggle('timer-warn', isWarn);
    bar.classList.toggle('timer-done', isDone);
    alertEl.textContent = KONTEN.layar3.pesanWaktuHabis;
    alertEl.classList.toggle('hidden', !isDone);
  }

  function startTimer() {
    if (state.timerBerjalan || state.sisaWaktu <= 0) return;
    SFX.pop();
    state.timerBerjalan = true;
    timerInterval = setInterval(() => {
      state.sisaWaktu = Math.max(0, state.sisaWaktu - 1);
      updateTimerUI();
      if (state.sisaWaktu <= 0) {
        pauseTimer();
        SFX.bell();
      }
    }, 1000);
  }

  function pauseTimer() {
    state.timerBerjalan = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetTimer() {
    pauseTimer();
    state.sisaWaktu = KONTEN.layar3.durasiTimerDetik;
    updateTimerUI();
  }

  function resetLayar3() {
    resetTimer();
    state.l3 = { step: 1, visited: { 1: true, 2: false, 3: false, 4: false, 5: false } };
    state.selesai[3] = false;
    renderLayar3();
    updateProgressUI();
    updateNavButtons();
  }

  /* ==================== LAYAR 4: JEJAK PERUBAHAN ENERGI ==================== */
  function renderLayar4() {
    $('s4-title').textContent = KONTEN.layar4.judul;
    $('s4-subtitle').textContent = KONTEN.layar4.subjudul;
    $('s4-sim-caption').textContent = KONTEN.layar4.tulisanBawah;

    const actor = $('s4-car-actor');
    if (!actor.innerHTML.trim()) actor.innerHTML = SVG.mobilBalon();

    $('flow-arrow-1').innerHTML = SVG.panahAliran();
    $('flow-arrow-2').innerHTML = SVG.panahAliran();
    KONTEN.layar4.alur.forEach((txt, i) => {
      $(`flow-box-${i + 1}`).textContent = txt;
    });

    document.querySelectorAll('#s4-stage-btns .btn-stage').forEach((btn) => {
      const s = Number(btn.dataset.stage);
      btn.classList.toggle('active', state.l4.stage === s);
      btn.classList.toggle('visited', state.l4.visitedStages[s]);
    });

    updateFlowHighlight(state.l4.stage);
    updateBalloonScale();
    updateSliderUI();
  }

  function updateFlowHighlight(stage) {
    [1, 2, 3].forEach((i) => {
      $(`flow-box-${i}`).classList.toggle('active', stage >= i);
    });
    $('flow-arrow-1').classList.toggle('active', stage >= 2);
    $('flow-arrow-2').classList.toggle('active', stage >= 3);
  }

  function updateBalloonScale(customScale) {
    const wrap = document.querySelector('#s4-car-actor .car-balloon-wrap');
    if (!wrap) return;
    const lvl = KONTEN.layar4.levelUdara[state.l4.airLevel] || KONTEN.layar4.levelUdara[1];
    const scale = customScale !== undefined ? customScale : lvl.skalaBalon;
    wrap.style.transform = `scale(${scale})`;
  }

  function updateSliderUI() {
    $('s4-air-slider').value = String(state.l4.airLevel);
    document.querySelectorAll('#s4-slider-labels .slider-pill').forEach((pill) => {
      pill.classList.toggle('active', Number(pill.dataset.level) === state.l4.airLevel);
    });
  }

  function triggerStage(stageNum) {
    state.l4.stage = stageNum;
    state.l4.visitedStages[stageNum] = true;
    const actor = $('s4-car-actor');
    const marker = $('s4-stop-marker');
    const dust = $('s4-dust-cloud');

    actor.classList.remove('show-airflow', 'is-moving', 'balloon-pop');
    dust.classList.add('hidden');

    if (stageNum === 1) {
      SFX.pop();
      actor.style.left = '0%';
      marker.classList.add('hidden');
      updateBalloonScale(1.25);
      void actor.offsetWidth;
      actor.classList.add('balloon-pop');
    } else if (stageNum === 2) {
      SFX.whoosh();
      actor.style.left = '0%';
      actor.classList.add('show-airflow');
      updateBalloonScale(1.1);
    } else if (stageNum === 3) {
      runCarSimulation(65, false);
    }

    renderLayar4();

    if (state.l4.visitedStages[1] && state.l4.visitedStages[2] && state.l4.visitedStages[3] && !state.selesai[4]) {
      state.selesai[4] = true;
      SFX.benar();
      updateProgressUI();
      updateNavButtons();
    }
  }

  function runCarSimulation(percent, fromSimButton = true) {
    const actor = $('s4-car-actor');
    const marker = $('s4-stop-marker');
    const stopLabel = $('s4-stop-label');
    const dust = $('s4-dust-cloud');
    const stageWidth = $('s4-track-stage').clientWidth;
    const carWidth = actor.clientWidth || 160;
    const maxPct = Math.max(20, ((stageWidth - carWidth - 36) / Math.max(1, stageWidth)) * 100);
    const targetLeft = (percent / 100) * maxPct;

    SFX.whoosh();
    state.l4.isMoving = true;
    actor.style.transition = 'none';
    actor.style.left = '0%';
    void actor.offsetWidth;

    actor.style.transition = 'left 1.15s cubic-bezier(0.22, 0.9, 0.32, 1)';
    actor.classList.add('show-airflow', 'is-moving');
    dust.classList.remove('hidden');
    updateBalloonScale(0.45);
    actor.style.left = `${targetLeft.toFixed(1)}%`;

    marker.style.left = `${Math.min(96, percent)}%`;
    stopLabel.textContent = `${percent}%`;
    marker.classList.remove('hidden');

    if (fromSimButton) {
      updateFlowHighlight(3);
    }

    setTimeout(() => {
      actor.classList.remove('show-airflow', 'is-moving');
      state.l4.isMoving = false;
    }, 1200);
  }

  function resetCarPosition() {
    SFX.pop();
    const actor = $('s4-car-actor');
    actor.classList.remove('show-airflow', 'is-moving');
    actor.style.left = '0%';
    $('s4-stop-marker').classList.add('hidden');
    $('s4-dust-cloud').classList.add('hidden');
    updateBalloonScale();
  }

  function resetLayar4() {
    state.l4 = { stage: 0, visitedStages: { 1: false, 2: false, 3: false }, airLevel: 1, isMoving: false };
    state.selesai[4] = false;
    resetCarPosition();
    renderLayar4();
    updateProgressUI();
    updateNavButtons();
  }

  /* ==================== LAYAR 5: KUIS 10 SOAL HOTS & REFLEKSI ==================== */
  function prepareLayar5Shuffle() {
    state.l5.shuffledPilihan = {};
    state.l5.shuffledKartu = {};
    state.l5.cardStates = {};
    KONTEN.layar5.soal.forEach((q) => {
      if (q.tipe === 'pilihan_ganda') {
        state.l5.shuffledPilihan[q.id] = shuffleArray(q.pilihan);
      } else if (q.tipe === 'kartu_klik') {
        state.l5.shuffledKartu[q.id] = shuffleArray(q.kartu);
        state.l5.cardStates[q.id] = { selected: null, placed: { s1: null, s2: null }, done: false, wrongOnce: false };
      }
    });
  }

  function renderLayar5() {
    $('s5-title').textContent = KONTEN.layar5.judul;
    $('s5-subtitle').textContent = KONTEN.layar5.subjudul;

    if (Object.keys(state.l5.shuffledPilihan).length === 0) {
      prepareLayar5Shuffle();
    }

    const totalSoal = KONTEN.layar5.soal.length;
    const totalSteps = totalSoal + 1; // 10 soal + 1 refleksi
    const isRefleksi = state.l5.index === totalSoal;
    const isDone = state.l5.index >= totalSteps;

    const progressWrap = $('s5-progress');
    const quizCard = $('s5-quiz-card');
    const celeb = $('s5-celebration');
    const lockCard = $('s5-lock-card');

    // Kunci Layar 5 di Mode Siswa sampai kode token dari guru dimasukkan
    const lockedForSiswa = state.mode === 'siswa' && !state.l5.unlocked;
    if (lockedForSiswa) {
      lockCard.classList.remove('hidden');
      progressWrap.classList.add('hidden');
      quizCard.classList.add('hidden');
      celeb.classList.add('hidden');
      return;
    }
    lockCard.classList.add('hidden');

    if (isDone) {
      quizCard.classList.add('hidden');
      progressWrap.classList.add('hidden');
      celeb.classList.remove('hidden');
      renderCelebration();
      return;
    }

    quizCard.classList.remove('hidden');
    progressWrap.classList.remove('hidden');
    celeb.classList.add('hidden');

    const pct = isRefleksi ? 100 : Math.round(((state.l5.index + 1) / totalSoal) * 100);
    const labelText = isRefleksi ? 'Refleksi' : `Soal ${state.l5.index + 1}/${totalSoal}`;
    const hotsPill = !isRefleksi && state.mode === 'guru'
      ? `<span class="hots-badge guru-only">🎯 ${KONTEN.layar5.soal[state.l5.index].level}</span>`
      : '';

    progressWrap.innerHTML = `
      <div class="quiz-progress-meta">
        <span class="quiz-step-label">${labelText}</span>
        ${hotsPill}
      </div>
      <div class="quiz-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>`;

    if (state.l5.index < totalSoal) {
      const q = KONTEN.layar5.soal[state.l5.index];
      if (q.tipe === 'pilihan_ganda') renderQuizMCQ(quizCard, q, totalSoal);
      else renderQuizCocok(quizCard, q, totalSoal);
    } else {
      renderQuizRefleksi(quizCard);
    }
  }

  function renderQuizHeaderAndCase(q, totalSoal) {
    const levelBadge = state.mode === 'guru'
      ? `<span class="hots-badge guru-only">${q.level}</span>`
      : '';
    const dataHtml = q.dataPercobaan
      ? `<div class="exp-grid" aria-label="Data Percobaan 3 Mobil">
          ${q.dataPercobaan.map((d) => `
            <div class="exp-card">
              <span class="exp-name">🚗 ${d.nama}</span>
              <span class="exp-cond">${d.kondisi}</span>
              <span class="exp-dist">${d.jarak}</span>
            </div>`).join('')}
        </div>`
      : '';

    return `
      <div class="quiz-head-row">
        <span class="quiz-q-label">Soal ${q.id}/${totalSoal}</span>
        ${levelBadge}
      </div>
      <div class="case-box">
        <span class="case-icon" aria-hidden="true">🔍</span>
        <p class="case-text">${q.kasus}</p>
      </div>
      ${dataHtml}
      <h2 class="quiz-q-text">${q.pertanyaan}</h2>`;
  }

  function renderQuizMCQ(card, q, totalSoal) {
    const letters = ['A', 'B', 'C', 'D'];
    const options = state.l5.shuffledPilihan[q.id] || q.pilihan;
    const hasAnswered = state.l5.answered[q.id] !== undefined;
    const isCorrect = state.l5.answered[q.id] === true;
    const chosenIdx = state.l5.selectedOption[q.id];
    const nextLabel = q.id === totalSoal ? 'Lanjut ke Refleksi →' : 'Soal Berikutnya →';

    card.innerHTML = `
      ${renderQuizHeaderAndCase(q, totalSoal)}
      <div class="choice-list" id="q-mcq-list">
        ${options.map((p, idx) => {
          let cls = '';
          let mark = '';
          if (hasAnswered) {
            if (p.benar) { cls = 'correct'; mark = '✓ '; }
            else if (idx === chosenIdx) { cls = 'wrong'; mark = '✗ '; }
          }
          return `
            <button type="button" class="choice-btn ${cls}" data-idx="${idx}" ${hasAnswered ? 'disabled' : ''}>
              <span class="choice-letter">${letters[idx]}</span>
              <span>${mark}${p.label}</span>
            </button>`;
        }).join('')}
      </div>
      <div class="inline-feedback ${hasAnswered ? (isCorrect ? 'ok' : 'err') : 'hidden'}" id="q-mcq-fb" role="status" aria-live="polite">
        ${hasAnswered ? (isCorrect ? `✓ ${q.umpanBalikBenar}` : `✗ ${q.umpanBalikSalah}`) : ''}
      </div>
      <div class="quiz-actions">
        <button type="button" class="btn btn-primary ${hasAnswered ? '' : 'hidden'}" id="btn-q-next">${nextLabel}</button>
      </div>`;

    card.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const chosen = options[idx];
        state.l5.selectedOption[q.id] = idx;
        state.l5.answered[q.id] = Boolean(chosen.benar);
        if (chosen.benar) SFX.benar();
        else SFX.salah();
        recalcScore();
        renderLayar5();
      });
    });

    const nextBtn = $('btn-q-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        SFX.pop();
        state.l5.index += 1;
        renderLayar5();
      });
    }
  }

  function renderQuizCocok(card, q, totalSoal) {
    if (!state.l5.cardStates[q.id]) {
      state.l5.cardStates[q.id] = { selected: null, placed: { s1: null, s2: null }, done: false };
    }
    const cs = state.l5.cardStates[q.id];
    const cards = state.l5.shuffledKartu[q.id] || q.kartu;
    const p = cs.placed;
    const sel = cs.selected;
    const done = cs.done;
    const isCorrectAll = state.l5.answered[q.id] === true;
    const nextLabel = q.id === totalSoal ? 'Lanjut ke Refleksi →' : 'Soal Berikutnya →';

    const labelOf = (id) => {
      const k = q.kartu.find((item) => item.id === id);
      return k ? `${k.icon} ${k.label}` : '';
    };

    const getSlotClass = (slotKey, expectedId) => {
      const val = p[slotKey];
      if (!val) return sel ? 'is-pulse' : '';
      if (!done) return 'filled';
      return val === expectedId ? 'correct' : 'wrong';
    };

    const getSlotText = (slotKey, expectedId) => {
      const val = p[slotKey];
      if (!val) return '____';
      if (!done) return labelOf(val);
      return `${val === expectedId ? '✓' : '✗'} ${labelOf(val)}`;
    };

    const kunciText = `${labelOf(q.kunci[0])} → ${labelOf(q.kunci[1])}`;
    const fbClass = done ? (isCorrectAll ? 'ok' : 'err') : 'hidden';
    const fbText = done
      ? (isCorrectAll
          ? `✓ ${q.umpanBalikBenar}`
          : `✗ ${q.umpanBalikSalah} (Jawaban tepat: ${kunciText})`)
      : '';

    card.innerHTML = `
      ${renderQuizHeaderAndCase(q, totalSoal)}
      <div class="blank-sentence">
        <span>${q.awalan}</span>
        <button type="button" class="target-slot ${getSlotClass('s1', q.kunci[0])}" data-slot="s1" ${done ? 'disabled' : ''}>
          ${getSlotText('s1', q.kunci[0])}
        </button>
        <span>${q.tengah}</span>
        <button type="button" class="target-slot ${getSlotClass('s2', q.kunci[1])}" data-slot="s2" ${done ? 'disabled' : ''}>
          ${getSlotText('s2', q.kunci[1])}
        </button>
      </div>
      <div class="card-bank" id="q-cocok-bank">
        ${cards.map((k) => {
          const used = p.s1 === k.id || p.s2 === k.id;
          return `<button type="button" class="energy-chip ${sel === k.id ? 'selected' : ''} ${used ? 'used' : ''}" data-id="${k.id}" ${used || done ? 'disabled' : ''}>
            <span>${k.icon}</span><span>${k.label}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="inline-feedback ${fbClass}" id="q-cocok-fb" role="status" aria-live="polite">${fbText}</div>
      <div class="quiz-actions">
        <button type="button" class="btn btn-primary ${done ? '' : 'hidden'}" id="btn-q-next">${nextLabel}</button>
      </div>`;

    card.querySelectorAll('#q-cocok-bank .energy-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (done) return;
        SFX.pop();
        cs.selected = cs.selected === btn.dataset.id ? null : btn.dataset.id;
        renderLayar5();
      });
    });

    card.querySelectorAll('.target-slot').forEach((slot) => {
      slot.addEventListener('click', () => {
        if (done) return;
        const slotName = slot.dataset.slot;

        // Jika kotak sudah terisi dan tidak ada kartu terpilih, lepas kartu agar bisa diganti sebelum kedua kotak terisi
        if (p[slotName] && !cs.selected) {
          SFX.pop();
          p[slotName] = null;
          renderLayar5();
          return;
        }

        if (!cs.selected) return;
        p[slotName] = cs.selected;
        cs.selected = null;

        if (p.s1 && p.s2) {
          cs.done = true;
          const ok = p.s1 === q.kunci[0] && p.s2 === q.kunci[1];
          state.l5.answered[q.id] = ok;
          if (ok) SFX.benar();
          else SFX.salah();
          recalcScore();
        } else {
          SFX.pop();
        }
        renderLayar5();
      });
    });

    const nextBtn = $('btn-q-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        SFX.pop();
        state.l5.index += 1;
        renderLayar5();
      });
    }
  }

  function renderQuizRefleksi(card) {
    card.innerHTML = `
      <div class="quiz-head-row">
        <span class="quiz-q-label">Refleksi (Tidak Dinilai)</span>
      </div>
      <h2 class="quiz-q-text">${KONTEN.layar5.refleksi.pertanyaan}</h2>
      <div class="feeling-grid">
        ${KONTEN.layar5.refleksi.pilihan.map((p) => `
          <button type="button" class="feeling-card ${state.perasaan === p.id ? 'selected' : ''}" data-feel="${p.id}">
            ${SVG.perasaan(p.id)}
            <span>${p.label}</span>
          </button>`).join('')}
      </div>
      <div class="quiz-actions">
        <button type="button" class="btn btn-success btn-lg ${state.perasaan ? '' : 'hidden'}" id="btn-lihat-hasil">🎉 Lihat Hasilku!</button>
      </div>`;

    card.querySelectorAll('.feeling-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.pop();
        state.perasaan = btn.dataset.feel;
        renderLayar5();
      });
    });

    const finishBtn = $('btn-lihat-hasil');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        state.l5.index = KONTEN.layar5.soal.length + 1;
        state.selesai[5] = true;
        // Tandai token ini sudah terpakai di perangkat siswa agar tidak bisa dibuka ulang
        if (state.mode === 'siswa' && state.l5.activeToken) {
          markTokenUsed(state.l5.activeToken);
        }
        SFX.fanfare();
        launchConfetti(60);
        updateProgressUI();
        updateNavButtons();
        renderLayar5();
      });
    }
  }

  function recalcScore() {
    let score = 0;
    KONTEN.layar5.soal.forEach((q) => {
      if (state.l5.answered[q.id] === true) score += 1;
    });
    state.skorKuis = score;
  }

  function renderCelebration() {
    recalcScore();
    let starsCount = 1;
    if (state.skorKuis >= 8) starsCount = 3;
    else if (state.skorKuis >= 5) starsCount = 2;

    const starsWrap = $('s5-stars');
    starsWrap.innerHTML = [0, 1, 2].map((i) => SVG.bintangSenyum(i < starsCount)).join('');
    starsWrap.querySelectorAll('.svg-star').forEach((s, i) => {
      setTimeout(() => s.classList.add('show'), i * 240);
    });

    const identity = $('ec-identity');
    if (state.mode === 'siswa') {
      identity.classList.remove('hidden');
      $('ec-avatar').textContent = state.avatar;
      const nm = state.namaSiswa.trim() || 'Engineer Cilik';
      $('ec-name').textContent = state.absenSiswa ? `${nm} (No. Absen ${state.absenSiswa})` : nm;
    } else {
      identity.classList.add('hidden');
    }

    $('ec-score').textContent = `${state.skorKuis} / ${KONTEN.layar5.soal.length}`;
    const feelObj = KONTEN.layar5.refleksi.pilihan.find((p) => p.id === state.perasaan);
    $('ec-feeling').textContent = feelObj ? feelObj.label : '—';
  }

  function resetLayar5(relock = false) {
    state.l5 = {
      unlocked: relock ? false : state.l5.unlocked,
      activeToken: relock ? '' : state.l5.activeToken,
      index: 0,
      answered: {},
      selectedOption: {},
      shuffledPilihan: {},
      shuffledKartu: {},
      cardStates: {}
    };
    prepareLayar5Shuffle();
    state.skorKuis = 0;
    state.perasaan = null;
    state.selesai[5] = false;
    renderLayar5();
    updateProgressUI();
    updateNavButtons();
  }

  function resetAll() {
    resetLayar1();
    resetLayar2();
    resetLayar3();
    resetLayar4();
    resetLayar5(state.mode === 'siswa');
    tampilkanLayar(1);
  }

  /* ==================== PANEL GURU & MODAL ==================== */
  function openGuruDrawer() {
    if (state.mode !== 'guru') return;
    $('guru-drawer').classList.remove('hidden');
    $('guru-overlay').classList.remove('hidden');
  }

  function closeGuruDrawer() {
    $('guru-drawer').classList.add('hidden');
    $('guru-overlay').classList.add('hidden');
  }

  function openShareModal() {
    closeGuruDrawer();
    const base = window.location.href.split('?')[0].split('#')[0];
    const url = `${base}?mode=siswa`;
    $('share-url-input').value = url;
    QRGen.renderTo($('qr-container'), url, 210);
    $('copy-toast').classList.add('hidden');
    $('share-modal').classList.remove('hidden');
  }

  function openVideoModal() {
    const modal = $('video-modal');
    const iframe = $('tiktok-iframe');
    const linkBtn = $('btn-open-tiktok');
    const vidId = KONTEN.layar3.videoIdTikTok;
    const directUrl = KONTEN.layar3.videoShortUrl || KONTEN.layar3.videoUrl;

    if (linkBtn && directUrl) {
      linkBtn.href = directUrl;
      // Tampilkan tautan cadangan hanya saat dibuka dari file:// lokal
      linkBtn.classList.toggle('hidden', window.location.protocol !== 'file:');
    }
    if (iframe && vidId) {
      iframe.src = `https://www.tiktok.com/player/v1/${vidId}?music_info=0&description=0&rel=0&controls=1`;
    }
    modal.classList.remove('hidden');
  }

  function closeVideoModal() {
    const iframe = $('tiktok-iframe');
    if (iframe) iframe.src = '';
    $('video-modal').classList.add('hidden');
  }

  /* ==================== INISIALISASI & EVENT GLOBAL ==================== */
  function init() {
    // Logo SVG
    $('landing-logo-svg').innerHTML = SVG.logo();
    $('header-logo-svg').innerHTML = SVG.logo();

    // Render seluruh layar
    renderLayar1();
    renderLayar2();
    renderLayar3();
    renderLayar4();
    renderLayar5();

    // Landing mode select
    $('btn-pilih-guru').addEventListener('click', () => {
      SFX.pop();
      $('mode-select-grid').classList.add('hidden');
      $('guru-login-error').classList.add('hidden');
      $('input-sandi-guru').value = '';
      $('guru-login-card').classList.remove('hidden');
      $('input-sandi-guru').focus();
    });

    $('btn-batal-guru').addEventListener('click', () => {
      SFX.pop();
      $('guru-login-card').classList.add('hidden');
      $('guru-login-error').classList.add('hidden');
      $('input-sandi-guru').value = '';
      $('mode-select-grid').classList.remove('hidden');
    });

    $('btn-toggle-pass').addEventListener('click', () => {
      const inp = $('input-sandi-guru');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      $('btn-toggle-pass').textContent = show ? '🙈' : '👁️';
      $('btn-toggle-pass').setAttribute('aria-pressed', String(show));
    });

    $('form-login-guru').addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = $('input-sandi-guru').value.trim();
      const card = $('guru-login-card');
      const err = $('guru-login-error');
      if (entered === KONTEN.app.sandiGuru) {
        SFX.benar();
        err.classList.add('hidden');
        $('input-sandi-guru').value = '';
        $('input-sandi-guru').type = 'password';
        $('btn-toggle-pass').textContent = '👁️';
        applyMode('guru');
      } else {
        SFX.salah();
        err.classList.remove('hidden');
        card.classList.remove('shake-once');
        void card.offsetWidth;
        card.classList.add('shake-once');
        $('input-sandi-guru').select();
      }
    });

    $('btn-pilih-siswa').addEventListener('click', () => {
      SFX.pop();
      $('mode-select-grid').classList.add('hidden');
      $('siswa-setup-card').classList.remove('hidden');
      $('input-nama-siswa').focus();
    });

    $('btn-batal-siswa').addEventListener('click', () => {
      SFX.pop();
      $('siswa-setup-card').classList.add('hidden');
      $('mode-select-grid').classList.remove('hidden');
    });

    $('avatar-picker').querySelectorAll('.avatar-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.pop();
        state.avatar = btn.dataset.avatar;
        $('avatar-picker').querySelectorAll('.avatar-option').forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('selected', sel);
          b.setAttribute('aria-checked', String(sel));
        });
      });
    });

    $('btn-mulai-siswa').addEventListener('click', () => {
      SFX.benar();
      state.namaSiswa = $('input-nama-siswa').value.trim();
      state.absenSiswa = $('input-absen-siswa').value.trim();
      applyMode('siswa');
    });

    // Header
    $('btn-home').addEventListener('click', () => {
      SFX.pop();
      backToLanding();
    });

    $('btn-sound').addEventListener('click', () => {
      state.suaraAktif = !state.suaraAktif;
      $('btn-sound').textContent = state.suaraAktif ? '🔊' : '🔇';
      $('btn-sound').setAttribute('aria-pressed', String(state.suaraAktif));
      if (state.suaraAktif) SFX.pop();
    });

    $('btn-fullscreen').addEventListener('click', toggleFullscreen);
    $('btn-guru-panel').addEventListener('click', () => {
      if ($('guru-drawer').classList.contains('hidden')) openGuruDrawer();
      else closeGuruDrawer();
    });

    // Footer
    $('btn-prev').addEventListener('click', () => {
      SFX.pop();
      tampilkanLayar(state.layarSekarang - 1);
    });
    $('btn-next').addEventListener('click', () => {
      SFX.pop();
      tampilkanLayar(state.layarSekarang + 1);
    });

    // Layar 2: Buka kotak misteri
    $('btn-buka-misteri').addEventListener('click', () => {
      state.l2.mysteryOpened = true;
      state.selesai[2] = true;
      SFX.fanfare();
      launchConfetti(28);
      renderLayar2();
      updateProgressUI();
      updateNavButtons();
    });

    // Layar 3 controls
    $('btn-mode-standar').addEventListener('click', () => {
      SFX.pop();
      state.modeBergambar = false;
      renderLayar3();
    });
    $('btn-mode-bergambar').addEventListener('click', () => {
      SFX.pop();
      state.modeBergambar = true;
      renderLayar3();
    });
    $('btn-step-prev').addEventListener('click', () => {
      SFX.pop();
      if (state.l3.step > 1) { state.l3.step -= 1; renderLayar3(); }
    });
    $('btn-step-next').addEventListener('click', () => {
      SFX.pop();
      if (state.l3.step < KONTEN.layar3.langkah.length) {
        state.l3.step += 1;
        checkLayar3Done();
        renderLayar3();
      }
    });
    $('btn-siap-uji').addEventListener('click', () => {
      SFX.benar();
      state.selesai[3] = true;
      updateProgressUI();
      updateNavButtons();
      tampilkanLayar(4);
    });

    $('btn-timer-start').addEventListener('click', startTimer);
    $('btn-timer-pause').addEventListener('click', () => { SFX.pop(); pauseTimer(); });
    $('btn-timer-reset').addEventListener('click', () => { SFX.pop(); resetTimer(); });
    $('btn-lihat-video').addEventListener('click', () => { SFX.pop(); openVideoModal(); });
    $('btn-close-video').addEventListener('click', closeVideoModal);
    $('video-modal').addEventListener('click', (e) => {
      if (e.target === $('video-modal')) closeVideoModal();
    });

    // Layar 4 controls
    document.querySelectorAll('#s4-stage-btns .btn-stage').forEach((btn) => {
      btn.addEventListener('click', () => triggerStage(Number(btn.dataset.stage)));
    });
    $('s4-air-slider').addEventListener('input', (e) => {
      state.l4.airLevel = Number(e.target.value);
      updateSliderUI();
      updateBalloonScale();
    });
    document.querySelectorAll('#s4-slider-labels .slider-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        SFX.pop();
        state.l4.airLevel = Number(pill.dataset.level);
        updateSliderUI();
        updateBalloonScale();
      });
    });
    $('btn-lepas-mobil').addEventListener('click', () => {
      const lvl = KONTEN.layar4.levelUdara[state.l4.airLevel];
      runCarSimulation(lvl.persen, true);
    });
    $('btn-ulang-posisi').addEventListener('click', resetCarPosition);

    // Layar 5 ulangi semua
    $('btn-ulangi-semua').addEventListener('click', () => {
      SFX.pop();
      resetAll();
    });

    // Guru drawer events
    $('btn-close-guru').addEventListener('click', closeGuruDrawer);
    $('guru-overlay').addEventListener('click', closeGuruDrawer);
    document.querySelectorAll('#guru-jump-grid [data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SFX.pop();
        tampilkanLayar(Number(btn.dataset.jump));
        closeGuruDrawer();
      });
    });
    $('btn-reset-screen').addEventListener('click', () => {
      SFX.pop();
      const map = { 1: resetLayar1, 2: resetLayar2, 3: resetLayar3, 4: resetLayar4, 5: resetLayar5 };
      if (map[state.layarSekarang]) map[state.layarSekarang]();
      closeGuruDrawer();
    });
    $('toggle-unlock-guru').addEventListener('change', (e) => {
      state.bukaKunciGuru = e.target.checked;
      updateNavButtons();
    });
    $('btn-open-share').addEventListener('click', openShareModal);
    $('btn-close-share').addEventListener('click', () => $('share-modal').classList.add('hidden'));
    $('share-modal').addEventListener('click', (e) => {
      if (e.target === $('share-modal')) $('share-modal').classList.add('hidden');
    });

    // Token Layar 5 (Mode Guru tampilkan/ganti di LCD & Mode Siswa buka kunci)
    $('btn-show-token-lcd').addEventListener('click', () => {
      SFX.pop();
      closeGuruDrawer();
      updateGuruTokenUI();
      $('token-modal').classList.remove('hidden');
    });
    $('btn-next-token').addEventListener('click', rotateToken);
    $('btn-lcd-next-token').addEventListener('click', rotateToken);
    $('btn-close-token').addEventListener('click', () => $('token-modal').classList.add('hidden'));
    $('token-modal').addEventListener('click', (e) => {
      if (e.target === $('token-modal')) $('token-modal').classList.add('hidden');
    });

    $('form-token-l5').addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = $('input-token-l5').value.trim().toUpperCase();
      const matchedRound = findValidRoundForToken(entered);
      const err = $('token-l5-error');
      const card = $('s5-lock-card');

      if (!matchedRound) {
        SFX.salah();
        err.textContent = '✗ Kode token belum tepat. Coba periksa kode dari guru ya!';
        err.classList.remove('hidden');
        card.classList.remove('shake-once');
        void card.offsetWidth;
        card.classList.add('shake-once');
        $('input-token-l5').select();
        return;
      }

      if (isTokenUsed(entered)) {
        SFX.salah();
        err.textContent = '✗ Kamu sudah pernah mengerjakan dengan token ini! Minta token sesi baru dari Bapak/Ibu Guru.';
        err.classList.remove('hidden');
        card.classList.remove('shake-once');
        void card.offsetWidth;
        card.classList.add('shake-once');
        $('input-token-l5').select();
        return;
      }

      state.l5.unlocked = true;
      state.l5.activeToken = entered;
      err.classList.add('hidden');
      $('input-token-l5').value = '';
      SFX.benar();
      launchConfetti(22);
      renderLayar5();
    });
    $('btn-copy-link').addEventListener('click', async () => {
      const input = $('share-url-input');
      try {
        await navigator.clipboard.writeText(input.value);
      } catch {
        input.select();
        document.execCommand('copy');
      }
      SFX.pop();
      $('copy-toast').classList.remove('hidden');
      setTimeout(() => $('copy-toast').classList.add('hidden'), 2200);
    });

    // Pintasan papan ketik khusus Mode Guru
    window.addEventListener('keydown', (e) => {
      if (state.mode !== 'guru') return;
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') {
        tampilkanLayar(state.layarSekarang + 1);
      } else if (e.key === 'ArrowLeft') {
        tampilkanLayar(state.layarSekarang - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'g' || e.key === 'G') {
        if ($('guru-drawer').classList.contains('hidden')) openGuruDrawer();
        else closeGuruDrawer();
      }
    });

    // Cek parameter URL ?mode=guru / ?mode=siswa
    const params = new URLSearchParams(window.location.search);
    const urlMode = (params.get('mode') || '').toLowerCase();
    if (urlMode === 'guru') {
      // Tetap minta login kata sandi guru agar murid tidak bisa melewati lewat URL
      $('mode-select-grid').classList.add('hidden');
      $('guru-login-card').classList.remove('hidden');
      $('input-sandi-guru').focus();
    } else if (urlMode === 'siswa') {
      // Langsung tampilkan form nama & avatar Mode Siswa
      $('mode-select-grid').classList.add('hidden');
      $('siswa-setup-card').classList.remove('hidden');
    }

    initBukuSaku();
  }

  /* ==================== MODUL "BUKU SAKU ENERGI" ==================== */
  const bsState = {
    open: false,
    bab: 1, // 1..6 atau 'guru'
    read: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    diag1Active: 'tumbuhan',
    diag3On: false,
    diag4Step: 0,
    diag5Released: false,
    diag6Step: 0,
    diag7Pin: 'pltp',
    hematChecked: {},
    kamusQuery: '',
    extraOpen: { bab2: false, bab3: false, bab4: false },
    speaking: false
  };

  function bsHighlightGlossary(text) {
    let out = text;
    Object.keys(MATERI_ENERGI.tooltip).forEach((term) => {
      const re = new RegExp(`(${term})`, 'gi');
      out = out.replace(re, (m) =>
        `<button type="button" class="glossary-term" data-term="${term}">${m}</button>`
      );
    });
    return out;
  }

  function bsEnergyPill(key) {
    const w = MATERI_ENERGI.warnaEnergi[key];
    if (!w) return '';
    return `<span class="e-pill" style="background:${w.hex}">${w.nama}</span>`;
  }

  function bsStopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    bsState.speaking = false;
    const btn = $('btn-tts-buku');
    if (btn) btn.textContent = '🔊 Dengarkan Bab Ini';
  }

  function bsToggleSpeech() {
    if (!('speechSynthesis' in window)) return;
    if (bsState.speaking) {
      bsStopSpeech();
      return;
    }
    const content = $('bs-content');
    const text = content ? content.innerText.replace(/\s+/g, ' ').trim() : '';
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 0.96;
    utter.onend = () => bsStopSpeech();
    utter.onerror = () => bsStopSpeech();
    bsState.speaking = true;
    $('btn-tts-buku').textContent = '⏹ Berhenti';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  function openBukuSaku() {
    bsState.open = true;
    $('buku-saku-overlay').classList.remove('hidden');
    if (bsState.bab === 'guru' && state.mode !== 'guru') bsState.bab = 1;
    renderBukuSaku(true);
    SFX.pop();
  }

  function closeBukuSaku() {
    bsStopSpeech();
    $('bs-tooltip').classList.add('hidden');
    bsState.open = false;
    $('buku-saku-overlay').classList.add('hidden');
    SFX.pop();
  }

  function renderBukuTabs() {
    const tabsEl = $('bs-tabs');
    const showGuruTab = state.mode === 'guru';
    let html = MATERI_ENERGI.babList.map((b) => {
      const act = bsState.bab === b.id;
      const done = bsState.read[b.id];
      return `<button type="button" class="bs-tab ${act ? 'active' : done ? 'read' : ''}" data-bab="${b.id}">
        <span>${done && !act ? '✓' : b.ikon}</span><span>${b.pendek}</span>
      </button>`;
    }).join('');
    if (showGuruTab) {
      html += `<button type="button" class="bs-tab tab-guru ${bsState.bab === 'guru' ? 'active' : ''}" data-bab="guru">
        <span>🔒</span><span>Catatan Guru</span>
      </button>`;
    }
    tabsEl.innerHTML = html;
    tabsEl.querySelectorAll('.bs-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        bsStopSpeech();
        const val = btn.dataset.bab;
        bsState.bab = val === 'guru' ? 'guru' : Number(val);
        renderBukuSaku(true);
        SFX.pop();
      });
    });

    const allRead = [1, 2, 3, 4, 5, 6].every((i) => bsState.read[i]);
    $('pembaca-hebat-badge').classList.toggle('hidden', !allRead);
  }

  function renderBukuSaku(resetScroll = false) {
    const scrollBox = $('bs-body');
    const savedScroll = resetScroll ? 0 : scrollBox.scrollTop;

    if (typeof bsState.bab === 'number') bsState.read[bsState.bab] = true;
    renderBukuTabs();

    const body = $('bs-content');
    $('bs-tooltip').classList.add('hidden');

    if (bsState.bab === 1) body.innerHTML = renderBab1();
    else if (bsState.bab === 2) body.innerHTML = renderBab2();
    else if (bsState.bab === 3) body.innerHTML = renderBab3();
    else if (bsState.bab === 4) body.innerHTML = renderBab4();
    else if (bsState.bab === 5) body.innerHTML = renderBab5();
    else if (bsState.bab === 6) body.innerHTML = renderBab6();
    else if (bsState.bab === 'guru' && state.mode === 'guru') body.innerHTML = renderTabGuru();

    bindBukuEvents(body);

    const prevBtn = $('btn-bs-prev');
    const nextBtn = $('btn-bs-next');
    const status = $('bs-status');
    const isGuruTab = bsState.bab === 'guru';
    if (isGuruTab) {
      prevBtn.disabled = false;
      nextBtn.disabled = true;
      status.textContent = 'Catatan Guru';
    } else {
      prevBtn.disabled = bsState.bab <= 1;
      nextBtn.disabled = bsState.bab >= 6 && state.mode !== 'guru';
      status.textContent = `Bab ${bsState.bab} dari 6`;
    }
    scrollBox.scrollTop = savedScroll;
  }

  function renderBab1() {
    const d = MATERI_ENERGI.bab1;
    const activeBranch = d.diagram1.cabang.find((c) => c.id === bsState.diag1Active) || d.diagram1.cabang[0];
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">☀️ Bab 1: Apa Itu Energi &amp; Sumbernya</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
        <div class="bs-source-card" style="min-width:170px">
          ${SVG.sumberEnergi('matahari')}
          <span class="e-pill" style="background:#D97706">Tujuan Belajar</span>
        </div>
      </div>

      <div class="bs-card">
        <h3>🎯 Setelah Membaca, Kamu Dapat:</h3>
        <ul class="bs-goal-list">${d.tujuan.map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>

      <div class="bs-grid-2">
        <div class="bs-card">
          <h3>✨ Apa Itu Energi?</h3>
          <p>${bsHighlightGlossary(d.apaItuEnergi)}</p>
        </div>
        <div class="bs-card" style="border-color:#F472B6;background:#FDF2F8">
          <h3 style="color:#BE185D">♾️ ${d.kekekalan.judul}</h3>
          <p>${bsHighlightGlossary(d.kekekalan.isi)}</p>
        </div>
      </div>

      <div class="bs-card">
        <h3>🔋 8 Sumber Energi di Sekitar Kita</h3>
        <div class="bs-grid-4">
          ${d.sumber.map((s) => `
            <article class="bs-source-card">
              ${SVG.sumberEnergi(s.id)}
              <h4>${s.nama}</h4>
              <div class="energy-pill-row">${s.bentuk.map(bsEnergyPill).join('')}</div>
              <p>${bsHighlightGlossary(s.teks)}</p>
            </article>`).join('')}
        </div>
        <div class="bs-note-box" style="margin-top:0.9rem">💡 ${d.catatanListrik}</div>
      </div>

      <div class="bs-card">
        <h3>☀️ ${d.diagram1.judul}</h3>
        <p>${d.diagram1.petunjuk}</p>
        <div class="diag1-wrap">
          <div class="diag1-sun">${SVG.sumberEnergi('matahari')}</div>
          <div class="bs-grid-4" style="width:100%">
            ${d.diagram1.cabang.map((c) => `
              <button type="button" class="diag1-branch ${bsState.diag1Active === c.id ? 'active' : ''}" data-diag1="${c.id}">
                ${SVG.diag1Cabang(c.id)}
                <span>${c.nama}</span>
              </button>`).join('')}
          </div>
          <div class="bs-note-box" style="width:100%"><strong>${activeBranch.nama}:</strong> ${activeBranch.teks}</div>
        </div>
      </div>`;
  }

  function renderBab2() {
    const d = MATERI_ENERGI.bab2;
    const wMap = MATERI_ENERGI.warnaEnergi;
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">⚡ Bab 2: Bentuk-Bentuk Energi</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
      </div>

      <div class="flip-grid-6">
        ${d.bentuk.map((b) => {
          const w = wMap[b.id];
          return `
            <div class="flip-card round-card" data-flip role="button" tabindex="0" aria-label="${b.nama}, klik untuk membalik">
              <div class="flip-inner">
                <div class="flip-face flip-front" style="border-color:${w.hex};background:${w.bg}">
                  ${SVG.bentukEnergi(b.id)}
                  <h4 style="margin:0;font-family:var(--font-display);color:${w.hex};font-size:1.25rem">${b.nama}</h4>
                  <span class="flip-hint">Klik untuk membalik ↻</span>
                </div>
                <div class="flip-face flip-back" style="border-color:${w.hex}">
                  <h4 style="margin:0;font-family:var(--font-display);color:${w.hex}">${b.nama}</h4>
                  <p style="margin:0;font-size:0.9rem">${b.arti}</p>
                  <p style="margin:0;font-size:0.86rem;color:var(--muted)"><strong>Contoh:</strong> ${b.contoh}</p>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>

      <div class="bs-extra">
        <button type="button" class="bs-extra-toggle" data-extra="bab2" aria-expanded="${bsState.extraOpen.bab2}">
          <span><span class="extra-badge">Info Ekstra ✨</span>${d.infoEkstra.judul}</span>
          <span>${bsState.extraOpen.bab2 ? '▲ Tutup' : '▼ Buka'}</span>
        </button>
        <div class="bs-extra-body ${bsState.extraOpen.bab2 ? '' : 'hidden'}">
          <p>${bsHighlightGlossary(d.infoEkstra.isi)}</p>
          <div class="bs-grid-4" style="margin-top:0.75rem">
            ${d.infoEkstra.contoh.map((c) => `
              <div class="bs-source-card" style="border-color:#0D9488">
                ${SVG.tersimpanContoh(c.id)}
                <h4>${c.judul}</h4>
                <p>${c.teks}</p>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderBab3() {
    const d = MATERI_ENERGI.bab3;
    const on = bsState.diag3On;
    const curStep = d.diagram4.langkah.find((l) => l.nomor === bsState.diag4Step);
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">🔄 Bab 3: Perubahan Energi Sehari-hari</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
      </div>

      <div class="bs-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.7rem;flex-wrap:wrap;margin-bottom:0.75rem">
          <h3 style="margin:0">${d.diagram3.judul}</h3>
          <button type="button" class="btn ${on ? 'btn-success' : 'btn-orange'} btn-sm" id="btn-diag3-toggle">${on ? '✓ Menyala! Matikan' : '⚡ Coba Nyalakan!'}</button>
        </div>
        <div class="diag3-row">
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('baterai', on)}</div>
            <span>${d.diagram3.jalur1[0]}</span>
          </div>
          <div class="arrow-slot ${on ? 'active' : ''}">${SVG.panahAliran()}</div>
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('kabel', on)}</div>
            <span>${d.diagram3.jalur1[1]}</span>
          </div>
          <div class="arrow-slot ${on ? 'active' : ''}">${SVG.panahAliran()}</div>
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('senter-lampu', on)}</div>
            <span>${d.diagram3.jalur1[2]}</span>
          </div>
        </div>
        <div class="diag3-row">
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('stopkontak', on)}</div>
            <span>${d.diagram3.jalur2[0]}</span>
          </div>
          <div class="arrow-slot ${on ? 'active' : ''}">${SVG.panahAliran()}</div>
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('motor-kipas', on)}</div>
            <span>${d.diagram3.jalur2[1]}</span>
          </div>
          <div class="arrow-slot ${on ? 'active' : ''}">${SVG.panahAliran()}</div>
          <div class="diag3-node ${on ? 'active' : ''}">
            <div class="diag3-mini">${SVG.diagram3Node('baling-kipas', on)}</div>
            <span>${d.diagram3.jalur2[2]}</span>
          </div>
        </div>
      </div>

      <div class="bs-card">
        <h3>🃏 10 Kartu Balik Alat Sehari-hari (Klik Kartu!)</h3>
        <div class="flip-grid-10">
          ${d.alat.map((a) => `
            <div class="flip-card" data-flip role="button" tabindex="0" aria-label="${a.nama}">
              <div class="flip-inner">
                <div class="flip-face flip-front">
                  ${SVG.alatHarian(a.id)}
                  <h4 style="margin:0;font-family:var(--font-display);font-size:0.98rem">${a.nama}</h4>
                  <span class="flip-hint">Klik lihat rahasianya!</span>
                </div>
                <div class="flip-face flip-back">
                  <div class="energy-pill-row">${bsEnergyPill(a.awal)} <span>→</span> ${bsEnergyPill(a.akhir)}</div>
                  <p style="margin:0.2rem 0;font-size:0.84rem"><strong>${a.labelAwal}</strong> → <strong>${a.labelAkhir}</strong></p>
                  <p style="margin:0;font-size:0.8rem;color:var(--muted)">${a.amati}</p>
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="bs-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.7rem;flex-wrap:wrap;margin-bottom:0.65rem">
          <h3 style="margin:0">🌊 ${d.diagram4.judul}</h3>
          <button type="button" class="btn btn-primary btn-sm" id="btn-diag4-auto">▶ Alirkan Energi!</button>
        </div>
        <div class="diag4-pano-wrap">
          ${SVG.diagram4Panorama(bsState.diag4Step)}
        </div>
        <div class="bs-grid-5">
          ${d.diagram4.langkah.map((l) => `
            <button type="button" class="diag4-step ${bsState.diag4Step >= l.nomor ? 'active' : ''}" data-diag4="${l.nomor}">
              <span class="step-num-dot">${l.nomor}</span>
              ${SVG.diagram4StepIcon(l.nomor)}
              <span>${l.nama}</span>
              ${bsEnergyPill(l.energi)}
            </button>`).join('')}
        </div>
        ${curStep ? `<div class="bs-note-box" style="margin-top:0.75rem"><strong>Langkah ${curStep.nomor}:</strong> ${curStep.ket}</div>` : ''}
      </div>

      <div class="bs-extra">
        <button type="button" class="bs-extra-toggle" data-extra="bab3" aria-expanded="${bsState.extraOpen.bab3}">
          <span><span class="extra-badge">Info Ekstra ✨</span>${d.infoEkstra.judul}</span>
          <span>${bsState.extraOpen.bab3 ? '▲ Tutup' : '▼ Buka'}</span>
        </button>
        <div class="bs-extra-body ${bsState.extraOpen.bab3 ? '' : 'hidden'}">
          <p>${bsHighlightGlossary(d.infoEkstra.isi)}</p>
        </div>
      </div>`;
  }

  function renderBab4() {
    const d = MATERI_ENERGI.bab4;
    const pin = d.infoEkstra.lokasi.find((l) => l.id === bsState.diag7Pin) || d.infoEkstra.lokasi[0];
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">🇮🇩 Bab 4: Tubuh, Tumbuhan, Alam &amp; Energi di Indonesia</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
      </div>

      <div class="bs-grid-3">
        ${d.cerita.map((c) => `
          <article class="bs-source-card">
            ${SVG.ceritaAlam(c.id)}
            <h4>${c.judul}</h4>
            <p>${bsHighlightGlossary(c.teks)}</p>
          </article>`).join('')}
      </div>

      <div class="bs-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.7rem;flex-wrap:wrap;margin-bottom:0.65rem">
          <h3 style="margin:0">🎈 ${d.diagram5.judul}</h3>
          <button type="button" class="btn ${bsState.diag5Released ? 'btn-soft' : 'btn-orange'} btn-sm" id="btn-diag5-toggle">${bsState.diag5Released ? '↻ Jepit Lagi' : '💨 Lepas Jepitan!'}</button>
        </div>
        ${SVG.diagram5Balon(bsState.diag5Released)}
        <p>${bsHighlightGlossary(d.diagram5.teks)}</p>
      </div>

      <div class="bs-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.7rem;flex-wrap:wrap;margin-bottom:0.65rem">
          <h3 style="margin:0">☀️ ${d.diagram6.judul}</h3>
          <button type="button" class="btn btn-success btn-sm" id="btn-diag6-run">▶ Jalankan Rantai!</button>
        </div>
        <div class="diag6-row">
          ${d.diagram6.langkah.map((l, idx) => `
            <button type="button" class="diag6-item ${bsState.diag6Step >= idx + 1 ? 'active' : ''}" data-diag6="${idx + 1}">
              ${SVG.rantaiTubuhStep(l.id)}
              <div>${l.nama}</div>
              ${bsEnergyPill(l.bentuk)}
            </button>`).join('')}
        </div>
      </div>

      <div class="bs-extra">
        <button type="button" class="bs-extra-toggle" data-extra="bab4" aria-expanded="${bsState.extraOpen.bab4}">
          <span><span class="extra-badge">Info Ekstra ✨</span>${d.infoEkstra.judul} (Peta Interaktif)</span>
          <span>${bsState.extraOpen.bab4 ? '▲ Tutup' : '▼ Buka'}</span>
        </button>
        <div class="bs-extra-body ${bsState.extraOpen.bab4 ? '' : 'hidden'}">
          <div class="map-stage">
            ${SVG.diagram7PetaIndonesia()}
            ${d.infoEkstra.lokasi.map((loc) => `
              <button type="button" class="map-pin ${bsState.diag7Pin === loc.id ? 'active' : ''}"
                data-pin="${loc.id}" style="left:${loc.x}%;top:${loc.y}%" title="${loc.nama}">
                ${loc.ikon}
              </button>`).join('')}
          </div>
          <div class="bs-note-box" style="margin-bottom:0.75rem">
            <strong>${pin.ikon} ${pin.nama}</strong> (${pin.daerah})<br/>
            ${pin.teks}
          </div>
          <div class="bs-card" style="border-color:#0D9488;background:#F0FDFA">
            <p style="margin:0">${d.infoEkstra.penutupIlmiah}</p>
          </div>
        </div>
      </div>`;
  }

  function renderBab5() {
    const d = MATERI_ENERGI.bab5;
    const checkedCount = d.aksiHemat.filter((a) => bsState.hematChecked[a.id]).length;
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">🌱 Bab 5: Memakai Energi dengan Bijak</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
      </div>

      <div class="bs-grid-2">
        <div class="bs-card" style="border-color:#22C55E;background:#F0FDF4">
          <h3 style="color:#15803D">♻️ ${d.terbarukan.judul}</h3>
          <p><strong>Contoh:</strong> ${d.terbarukan.contoh}</p>
          <p><strong>Kelebihan:</strong> ${d.terbarukan.kelebihan}</p>
          <p><strong>Kekurangan:</strong> ${d.terbarukan.kekurangan}</p>
        </div>
        <div class="bs-card" style="border-color:#F97316;background:#FFF7ED">
          <h3 style="color:#C2410C">⏳ ${d.takTerbarukan.judul}</h3>
          <p><strong>Contoh:</strong> ${bsHighlightGlossary(d.takTerbarukan.contoh)}</p>
          <p><strong>Kelebihan:</strong> ${d.takTerbarukan.kelebihan}</p>
          <p><strong>Kekurangan:</strong> ${d.takTerbarukan.kekurangan}</p>
        </div>
      </div>

      <div class="bs-card">
        <h3>✅ 5 Aksi Hemat Energiku! (${checkedCount}/5)</h3>
        <div class="aksi-list">
          ${d.aksiHemat.map((a) => {
            const chk = Boolean(bsState.hematChecked[a.id]);
            return `
              <button type="button" class="aksi-row ${chk ? 'checked' : ''}" data-aksi="${a.id}">
                <span class="aksi-check">${chk ? '✓' : ''}</span>
                ${SVG.aksiHemat(a.id)}
                <span>${a.teks}</span>
              </button>`;
          }).join('')}
        </div>
        ${checkedCount === 5 ? `<div class="bs-note-box" style="margin-top:0.85rem;background:#DCFCE7;border-color:#22C55E;color:#15803D">🌟 ${d.pesanHematSelesai}</div>` : ''}
      </div>`;
  }

  function renderBab6() {
    const d = MATERI_ENERGI.bab6;
    const q = bsState.kamusQuery.trim().toLowerCase();
    const list = q ? d.kamus.filter((k) => k.kata.toLowerCase().includes(q) || k.arti.toLowerCase().includes(q)) : d.kamus;
    return `
      <div class="bs-hero">
        <div>
          <h2 class="bs-chapter-title">📖 Bab 6: Kamus Kata Baru &amp; Rangkuman</h2>
          <p class="bs-lead">${d.pengantar}</p>
        </div>
      </div>

      <div class="bs-card">
        <h3>📚 Kamus Mini (13 Kata Baru)</h3>
        <input type="search" id="bs-kamus-search" class="kamus-search" placeholder="Cari kata energi..." value="${bsState.kamusQuery}" />
        <div class="bs-grid-3" id="bs-kamus-list">
          ${list.map((k) => `
            <div class="kamus-card" style="border-left-color:${k.warna}">
              <h4>${k.ikon} ${k.kata}</h4>
              <p>${k.arti}</p>
            </div>`).join('')}
        </div>
      </div>

      <div class="bs-card">
        <h3>⭐ 6 Poin Rangkuman Inti</h3>
        <div class="bs-grid-3">
          ${d.rangkuman.map((r) => `
            <div class="kamus-card" style="border-left-color:${r.warna}">
              <p style="font-size:1.02rem;color:var(--text)"><strong>${r.ikon}</strong> ${r.teks}</p>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderTabGuru() {
    const g = MATERI_ENERGI.catatanGuru;
    return `
      <div class="bs-hero" style="background:linear-gradient(135deg,#EDE9FE,#DBEAFE);border-color:#A78BFA">
        <div>
          <h2 class="bs-chapter-title">🔒 ${g.judul}</h2>
          <p class="bs-lead">${g.subjudul}</p>
        </div>
      </div>

      <div class="bs-card">
        <h3>🗺️ Pemetaan ATP (Alur Tujuan Pembelajaran)</h3>
        <table class="atp-table">
          <thead><tr><th>Bab / Bagian</th><th>Pemetaan</th><th>Fokus Belajar</th></tr></thead>
          <tbody>
            ${g.pemetaanAtp.map((r) => `<tr><td><strong>${r.bab}</strong></td><td>${r.atp}</td><td>${r.fokus}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="bs-card">
        <h3>✅ Catatan Cakupan &amp; Validasi Guru</h3>
        <ul class="bs-goal-list">${g.poinValidasi.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>`;
  }

  function bindBukuEvents(container) {
    // Kamus inline tooltip
    container.querySelectorAll('.glossary-term').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.term;
        const def = MATERI_ENERGI.tooltip[key];
        if (!def) return;
        $('bs-tooltip-term').textContent = key;
        $('bs-tooltip-def').textContent = def;
        $('bs-tooltip').classList.remove('hidden');
        SFX.pop();
      });
    });

    // Info Ekstra accordion
    container.querySelectorAll('.bs-extra-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.extra;
        bsState.extraOpen[k] = !bsState.extraOpen[k];
        renderBukuSaku();
        SFX.pop();
      });
    });

    // Flip cards
    container.querySelectorAll('[data-flip]').forEach((card) => {
      const toggle = () => { card.classList.toggle('flipped'); SFX.pop(); };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });

    // Diagram 1
    container.querySelectorAll('[data-diag1]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bsState.diag1Active = btn.dataset.diag1;
        renderBukuSaku();
        SFX.pop();
      });
    });

    // Diagram 3
    const d3Btn = $('btn-diag3-toggle');
    if (d3Btn) d3Btn.addEventListener('click', () => {
      bsState.diag3On = !bsState.diag3On;
      bsState.diag3On ? SFX.benar() : SFX.pop();
      renderBukuSaku();
    });

    // Diagram 4
    container.querySelectorAll('[data-diag4]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bsState.diag4Step = Number(btn.dataset.diag4);
        renderBukuSaku();
        SFX.pop();
      });
    });
    const d4Auto = $('btn-diag4-auto');
    if (d4Auto) d4Auto.addEventListener('click', () => {
      bsState.diag4Step = 0;
      [1, 2, 3, 4, 5].forEach((n, idx) => {
        setTimeout(() => {
          if (!bsState.open || bsState.bab !== 3) return;
          bsState.diag4Step = n;
          SFX.pop();
          renderBukuSaku();
        }, idx * 450);
      });
    });

    // Diagram 5
    const d5Btn = $('btn-diag5-toggle');
    if (d5Btn) d5Btn.addEventListener('click', () => {
      bsState.diag5Released = !bsState.diag5Released;
      bsState.diag5Released ? SFX.whoosh() : SFX.pop();
      renderBukuSaku();
    });

    // Diagram 6
    container.querySelectorAll('[data-diag6]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bsState.diag6Step = Number(btn.dataset.diag6);
        renderBukuSaku();
        SFX.pop();
      });
    });
    const d6Run = $('btn-diag6-run');
    if (d6Run) d6Run.addEventListener('click', () => {
      bsState.diag6Step = 0;
      [1, 2, 3, 4].forEach((n, idx) => {
        setTimeout(() => {
          if (!bsState.open || bsState.bab !== 4) return;
          bsState.diag6Step = n;
          SFX.pop();
          renderBukuSaku();
        }, idx * 420);
      });
    });

    // Diagram 7 Peta Indonesia
    container.querySelectorAll('[data-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bsState.diag7Pin = btn.dataset.pin;
        renderBukuSaku();
        SFX.pop();
      });
    });

    // Checklist Hemat Energi
    container.querySelectorAll('[data-aksi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.aksi;
        bsState.hematChecked[id] = !bsState.hematChecked[id];
        const doneCount = MATERI_ENERGI.bab5.aksiHemat.filter((a) => bsState.hematChecked[a.id]).length;
        if (doneCount === 5) { SFX.fanfare(); launchConfetti(32); }
        else SFX.pop();
        renderBukuSaku();
      });
    });

    // Kamus Search
    const search = $('bs-kamus-search');
    if (search) {
      search.addEventListener('input', (e) => {
        bsState.kamusQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderBukuSaku();
        const fresh = $('bs-kamus-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
  }

  function initBukuSaku() {
    $('btn-buku-landing')?.addEventListener('click', openBukuSaku);
    $('btn-open-buku')?.addEventListener('click', openBukuSaku);
    $('btn-close-buku')?.addEventListener('click', closeBukuSaku);
    $('btn-close-tooltip')?.addEventListener('click', () => $('bs-tooltip').classList.add('hidden'));

    const ttsBtn = $('btn-tts-buku');
    if (ttsBtn && 'speechSynthesis' in window) {
      ttsBtn.classList.remove('hidden');
      ttsBtn.addEventListener('click', bsToggleSpeech);
    }

    $('btn-bs-prev')?.addEventListener('click', () => {
      bsStopSpeech();
      if (bsState.bab === 'guru') bsState.bab = 6;
      else if (bsState.bab > 1) bsState.bab -= 1;
      renderBukuSaku(true);
      SFX.pop();
    });

    $('btn-bs-next')?.addEventListener('click', () => {
      bsStopSpeech();
      if (typeof bsState.bab === 'number') {
        if (bsState.bab < 6) bsState.bab += 1;
        else if (state.mode === 'guru') bsState.bab = 'guru';
      }
      renderBukuSaku(true);
      SFX.pop();
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
