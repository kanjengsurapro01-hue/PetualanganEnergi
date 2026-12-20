/**
 * konten.js — Seluruh teks, pertanyaan, kunci jawaban, umpan balik, & langkah merakit.
 * Guru dapat mengedit isi teks di file ini tanpa perlu menyentuh js/app.js.
 */

const KONTEN = {
  app: {
    judul: 'Petualangan Energi',
    sandiGuru: 'energiguru',
    tokenLayar5: '', // Kosongkan ('') agar token 4 angka berubah otomatis setiap hari; isi misal '2580' jika ingin token tetap
    jumlahLayar: 5,
    namaLayar: [
      'Tebak Energi',
      'Cerita Adik',
      'Petunjuk Merakit',
      'Jejak Perubahan Energi',
      'Kuis Penutup & Refleksi'
    ]
  },

  layar1: {
    judul: 'Tebak Energi',
    subjudul: 'Bagaimana energi berubah bentuk pada benda di bawah ini?',
    labelBank: 'Pilih kartu energi, lalu klik kotak kosong!',
    kartu: [
      { id: 'kimia', label: 'Energi kimia (baterai)', icon: '🔋' },
      { id: 'listrik', label: 'Energi listrik', icon: '⚡' },
      { id: 'cahaya', label: 'Energi cahaya', icon: '💡' },
      { id: 'gerak', label: 'Energi gerak', icon: '💨' }
    ],
    benda: [
      {
        id: 'senter',
        nama: 'Senter',
        kunciAwal: 'kimia',
        kunciAkhir: 'cahaya',
        feedbackBenar: 'Tepat! Energi di dalam baterai berubah menjadi cahaya.',
        hint: 'Petunjuk: Baterai menyimpan energi kimia.'
      },
      {
        id: 'kipas',
        nama: 'Kipas Angin',
        kunciAwal: 'listrik',
        kunciAkhir: 'gerak',
        feedbackBenar: 'Tepat! Energi listrik berubah menjadi energi gerak pada kipas angin.',
        hint: 'Petunjuk: Kipas angin membutuhkan aliran listrik agar bisa berputar.'
      }
    ],
    feedbackSalah: 'Hampir! Coba lagi.',
    bannerSelesai: 'Energi bisa berubah bentuk!'
  },

  layar2: {
    judul: 'Cerita Adik',
    subjudul: 'Yuk bantu adik menemukan cara menggerakkan mobilnya!',
    panel1: {
      teks: 'Adik punya mobil-mobilan. Hari ini baterainya habis, dan adik jadi sedih.',
      pertanyaan: 'Mengapa mobil adik berhenti?',
      pilihan: [
        { id: 'A', label: 'Tidak ada energi, baterainya habis.', benar: true, feedback: 'Benar! Mobil butuh energi supaya bisa bergerak.' },
        { id: 'B', label: 'Rodanya copot.', benar: false, feedback: 'Hampir! Coba perhatikan baterainya lagi ya.' },
        { id: 'C', label: 'Adik tidak mau main.', benar: false, feedback: 'Bukan itu. Adik masih ingin bermain mobilnya.' }
      ]
    },
    panel2: {
      pertanyaan: 'Maukah kalian membantu adik? Energi apa di sekitar kita yang bisa dipakai?',
      kartu: [
        {
          id: 'udara',
          label: 'Udara',
          benar: true,
          feedback: 'Menarik! Mari kita buktikan dengan benda ini.'
        },
        {
          id: 'air',
          label: 'Air',
          benar: false,
          feedback: 'Air bisa memutar kincir, tetapi kita tidak punya air mengalir di sini.'
        },
        {
          id: 'batu',
          label: 'Batu',
          benar: false,
          feedback: 'Batu tidak bisa jadi sumber energi untuk menggerakkan mobil.'
        },
        {
          id: 'cahaya',
          label: 'Cahaya lampu',
          benar: false,
          feedback: 'Cahaya perlu panel surya supaya jadi gerak, dan kita belum punya.'
        }
      ]
    },
    panel3: {
      pertanyaan: 'Bagaimana kita membuat mobil bergerak tanpa baterai?',
      bahan: [
        { nama: 'Botol plastik', icon: '🧴' },
        { nama: 'Tutup botol', icon: '⭕' },
        { nama: 'Sedotan', icon: '🥤' },
        { nama: 'Tusuk sate', icon: '🥢' },
        { nama: 'Balon', icon: '🎈' }
      ],
      pesanSemangat: 'Yay! Bahan-bahan sudah siap. Ayo kita rakit mobil bertenaga balon!'
    }
  },

  layar3: {
    judul: 'Petunjuk Merakit',
    subjudul: 'Ikuti 5 langkah berikut untuk merakit mobil bertenaga balon.',
    durasiTimerDetik: 240, // 04:00
    peringatanDetik: 30,
    pesanWaktuHabis: 'Waktu habis, ayo uji mobilmu!',
    videoUrl: 'https://www.tiktok.com/@puspaipteksundial/video/7522811934564044088',
    videoShortUrl: 'https://vt.tiktok.com/ZSGsPxTfn/',
    videoIdTikTok: '7522811934564044088',
    langkah: [
      {
        nomor: 1,
        standar: 'Pasang tusuk sate ke dalam sedotan, lalu pasang tutup botol di kedua ujungnya sebagai roda.',
        bergambar: 'Tusuk • Sedotan • Roda',
        ikonBergambar: ['🥢', '🥤', '⭕']
      },
      {
        nomor: 2,
        standar: 'Tempel dua poros roda di bagian bawah botol, depan dan belakang, sejajar.',
        bergambar: 'Tempel • 2 Poros • Sejajar',
        ikonBergambar: ['🧴', '📏', '🛞']
      },
      {
        nomor: 3,
        standar: 'Pasang balon pada ujung sedotan lain dan kencangkan.',
        bergambar: 'Pasang • Balon • Kencangkan',
        ikonBergambar: ['🎈', '🥤', '🎗️']
      },
      {
        nomor: 4,
        standar: 'Tempel sedotan balon di atas botol dengan ujung sedotan mengarah ke belakang.',
        bergambar: 'Tempel Atas • Arah Belakang',
        ikonBergambar: ['⬆️', '🧴', '⬅️']
      },
      {
        nomor: 5,
        standar: 'Tiup balon lewat sedotan, tutup ujungnya dengan jari, taruh di lantai datar, lalu lepaskan.',
        bergambar: 'Tiup • Tahan • Lepaskan',
        ikonBergambar: ['💨', '☝️', '🚀']
      }
    ]
  },

  layar4: {
    judul: 'Jejak Perubahan Energi',
    subjudul: 'Klik setiap tahap untuk melihat bagaimana udara menggerakkan mobil!',
    tahap: [
      { id: 1, label: '1. Sebelum dilepas', kotakAlur: 1 },
      { id: 2, label: '2. Saat dilepas', kotakAlur: 2 },
      { id: 3, label: '3. Mobil bergerak', kotakAlur: 3 }
    ],
    alur: [
      'Udara di dalam balon',
      'Udara mendorong mobil',
      'Energi gerak'
    ],
    levelUdara: [
      { label: 'Sedikit', persen: 40, skalaBalon: 0.72 },
      { label: 'Sedang', persen: 65, skalaBalon: 1.0 },
      { label: 'Banyak', persen: 90, skalaBalon: 1.32 }
    ],
    tulisanBawah: 'Makin banyak udara, mobil biasanya melaju lebih jauh. Cocokkah dengan mobil kalian?'
  },

  layar5: {
    judul: 'Kuis Penutup & Refleksi',
    subjudul: 'Uji pemahamanmu lewat 10 tantangan seru untuk meraih bintang Engineer Cilik!',
    soal: [
      {
        id: 1,
        tipe: 'pilihan_ganda',
        level: 'C4 • Menganalisis',
        kasus: 'Raka meniup balon di mobil botolnya sampai besar. Saat ujung sedotan dilepas, mobilnya malah melaju mundur, bukan maju ke depan.',
        pertanyaan: 'Kesalahan apa yang paling mungkin terjadi saat Raka merakit mobilnya?',
        pilihan: [
          { id: 'A', label: 'Balon yang dipakai terlalu besar', benar: false },
          { id: 'B', label: 'Tutup botol yang dipakai terlalu ringan', benar: false },
          { id: 'C', label: 'Ujung sedotan terpasang menghadap ke depan', benar: true },
          { id: 'D', label: 'Lantai tempat uji coba terlalu licin', benar: false }
        ],
        umpanBalikBenar: 'Analisis tepat! Udara mendorong mobil ke arah berlawanan. Karena ujung sedotan menghadap ke depan, udara keluar ke depan dan mobil terdorong mundur.',
        umpanBalikSalah: 'Hampir! Ingat arah dorongan udara: mobil selalu bergerak berlawanan dengan arah keluarnya udara dari sedotan.'
      },
      {
        id: 2,
        tipe: 'kartu_klik',
        level: 'C4 • Menganalisis',
        kasus: 'Kamu sudah mengenal cara kerja senter berbaterai dan kipas angin yang berputar. Sekarang perhatikan mobil remot mainan yang memakai baterai agar bisa melaju.',
        pertanyaan: 'Lengkapi perubahan energi pada mobil remot:',
        awalan: 'Energi',
        tengah: 'berubah menjadi energi',
        kartu: [
          { id: 'kimia', label: 'kimia', icon: '🔋' },
          { id: 'gerak', label: 'gerak', icon: '🏎️' },
          { id: 'listrik', label: 'listrik', icon: '⚡' },
          { id: 'cahaya', label: 'cahaya', icon: '💡' }
        ],
        kunci: ['kimia', 'gerak'],
        umpanBalikBenar: 'Hebat! Kamu berhasil menghubungkan dua konsep: baterai menyimpan energi kimia, dan mobil yang melaju menghasilkan energi gerak.',
        umpanBalikSalah: 'Coba ingat lagi: baterai menyimpan energi apa, dan saat mobil melaju itu termasuk energi apa?'
      },
      {
        id: 3,
        tipe: 'pilihan_ganda',
        level: 'C4 • Menganalisis',
        kasus: 'Balon pada mobil Dina sudah ditiup penuh. Saat jari dilepas, terdengar bunyi udara keluar dari sedotan, tetapi mobilnya hanya diam di tempat.',
        pertanyaan: 'Penyebab yang paling mungkin membuat mobil Dina tidak mau bergerak adalah...',
        pilihan: [
          { id: 'A', label: 'Tusuk sate tersangkut kuat di dalam sedotan poros sehingga roda macet', benar: true },
          { id: 'B', label: 'Warna balon yang dipasang terlalu gelap', benar: false },
          { id: 'C', label: 'Botol plastik yang dipakai terlalu bening', benar: false },
          { id: 'D', label: 'Dina meniup balon di dalam ruangan kelas', benar: false }
        ],
        umpanBalikBenar: 'Tepat sekali! Meski ada dorongan udara, mobil tetap tidak bisa melaju jika rodanya macet atau terlalu seret berputar.',
        umpanBalikSalah: 'Coba cek bagian mobil yang bertugas membuat mobil bisa menggelinding di lantai.'
      },
      {
        id: 4,
        tipe: 'pilihan_ganda',
        level: 'C4 • Menganalisis',
        kasus: 'Dengan ukuran balon yang sama, mobil Kelompok 1 melaju sejauh 3 meter di lantai keramik licin. Namun, saat diuji di atas karpet berbulu tebal, mobil hanya melaju setengah meter.',
        pertanyaan: 'Mengapa jarak tempuh mobil menjadi jauh lebih pendek di atas karpet?',
        pilihan: [
          { id: 'A', label: 'Udara di dalam balon tiba-tiba hilang saat ditaruh di karpet', benar: false },
          { id: 'B', label: 'Berat botol plastik bertambah saat menyentuh karpet', benar: false },
          { id: 'C', label: 'Sedotan balon menjadi lebih pendek saat di atas karpet', benar: false },
          { id: 'D', label: 'Permukaan karpet yang kasar menahan laju putaran roda mobil', benar: true }
        ],
        umpanBalikBenar: 'Cerdas! Permukaan yang kasar seperti karpet menghambat putaran roda sehingga mobil lebih cepat berhenti.',
        umpanBalikSalah: 'Bandingkan permukaan lantai keramik yang licin dengan karpet yang berbulu kasar—mana yang membuat roda lebih mudah berputar?'
      },
      {
        id: 5,
        tipe: 'pilihan_ganda',
        level: 'C5 • Mengevaluasi',
        kasus: 'Tiga mobil ditiup dengan ukuran balon yang sama:',
        dataPercobaan: [
          { nama: 'Mobil A', kondisi: 'Botol kosong, roda lurus sejajar', jarak: '250 cm' },
          { nama: 'Mobil B', kondisi: 'Botol diisi kerikil, roda lurus sejajar', jarak: '70 cm' },
          { nama: 'Mobil C', kondisi: 'Botol kosong, roda miring', jarak: '90 cm' }
        ],
        pertanyaan: 'Penilaian mana yang paling sesuai dengan data percobaan di atas?',
        pilihan: [
          { id: 'A', label: 'Menambah kerikil membuat mobil melaju paling jauh', benar: false },
          { id: 'B', label: 'Roda yang miring tidak memengaruhi jarak tempuh mobil', benar: false },
          { id: 'C', label: 'Badan mobil yang ringan dan roda sejajar membuat energi udara bekerja paling efektif', benar: true },
          { id: 'D', label: 'Semua mobil pasti melaju sama jauh asalkan ukuran balonnya sama', benar: false }
        ],
        umpanBalikBenar: 'Evaluasi yang akurat! Data menunjukkan beban berat (kerikil) dan roda miring sama-sama mengurangi jarak tempuh mobil.',
        umpanBalikSalah: 'Perhatikan kembali angka jarak Mobil A (250 cm) dibanding Mobil B (70 cm) dan Mobil C (90 cm).'
      },
      {
        id: 6,
        tipe: 'pilihan_ganda',
        level: 'C5 • Mengevaluasi',
        kasus: 'Bayu ingin membuat perahu mainan plastik agar bisa melaju sendiri di atas bak berisi air tenang tanpa baterai. Ia punya empat ide: (1) menaruh batu di atas perahu, (2) memasang balon tiup dengan sedotan mengarah ke belakang, (3) menyinari perahu dengan senter, (4) menempelkan baterai kosong.',
        pertanyaan: 'Ide mana yang paling tepat dipilih Bayu, dan mengapa?',
        pilihan: [
          { id: 'A', label: 'Ide (1), karena batu yang berat membuat perahu melaju cepat', benar: false },
          { id: 'B', label: 'Ide (2), karena udara yang keluar dari balon tetap bisa mendorong perahu maju di atas air', benar: true },
          { id: 'C', label: 'Ide (3), karena cahaya senter langsung mendorong plastik perahu', benar: false },
          { id: 'D', label: 'Ide (4), karena baterai kosong masih bisa bergerak sendiri di air', benar: false }
        ],
        umpanBalikBenar: 'Tepat! Prinsip dorongan udara dari balon bukan hanya bekerja di darat, tetapi juga bisa mendorong perahu mainan di atas air.',
        umpanBalikSalah: 'Cari ide yang benar-benar menghasilkan tenaga dorong ke arah belakang agar perahu melaju ke depan.'
      },
      {
        id: 7,
        tipe: 'pilihan_ganda',
        level: 'C5 • Mengevaluasi',
        kasus: 'Budi berkata, "Kalau aku meniup balon sedikit saja, mobilku pasti melaju paling jauh karena udaranya lebih hemat."',
        pertanyaan: 'Bagaimana penilaianmu terhadap pendapat Budi?',
        pilihan: [
          { id: 'A', label: 'Tepat, karena balon kecil lebih ringan dan mudah terbang', benar: false },
          { id: 'B', label: 'Tepat, karena udara yang sedikit mendorong jauh lebih kuat', benar: false },
          { id: 'C', label: 'Kurang tepat, karena balon yang ditiup sedikit tidak bisa kempes', benar: false },
          { id: 'D', label: 'Kurang tepat, karena udara yang sedikit memberi dorongan lebih kecil sehingga jaraknya biasanya lebih dekat', benar: true }
        ],
        umpanBalikBenar: 'Betul! Semakin sedikit udara yang disimpan di balon, semakin kecil pula tenaga dorong untuk menggerakkan mobil.',
        umpanBalikSalah: 'Ingat kembali simulasi di Layar 4: saat balon diisi udara sedikit, apakah mobil melaju lebih jauh atau lebih dekat?'
      },
      {
        id: 8,
        tipe: 'pilihan_ganda',
        level: 'C6 • Mencipta',
        kasus: 'Pada lomba kelas, semua kelompok hanya boleh meniup balon sebanyak 3 kali dengan ukuran balon yang sama. Kelompokmu ingin mobil melaju lebih jauh dari kelompok lain tanpa melanggar aturan.',
        pertanyaan: 'Rancangan perbaikan mana yang paling cerdas untuk dilakukan?',
        pilihan: [
          { id: 'A', label: 'Memastikan badan botol kosong, poros roda sejajar, dan roda berputar lancar tanpa tersangkut', benar: true },
          { id: 'B', label: 'Menambahkan tanah liat di dalam botol agar mobil terasa lebih mantap', benar: false },
          { id: 'C', label: 'Mengikat balon secara longgar agar udara cepat keluar ke segala arah', benar: false },
          { id: 'D', label: 'Mengarahkan ujung sedotan balon lurus ke atas seperti cerobong', benar: false }
        ],
        umpanBalikBenar: 'Ide engineer sejati! Karena jumlah udara dibatasi, cara terbaik adalah membuat mobil ringan dan rodanya selancar mungkin.',
        umpanBalikSalah: 'Pikirkan cara agar dorongan udara yang sama bisa membawa mobil lebih jauh—apakah mobil perlu dibuat lebih ringan dan rodanya lebih lancar?'
      },
      {
        id: 9,
        tipe: 'kartu_klik',
        level: 'C6 • Mencipta',
        kasus: 'Senter Adik sering habis baterai saat dipakai belajar malam. Kamu ingin merancang lampu meja pengganti yang dicolokkan ke stopkontak dinding agar tidak perlu sering mengganti baterai.',
        pertanyaan: 'Lengkapi perubahan energi pada rancangan lampu mejamu:',
        awalan: 'Energi',
        tengah: 'berubah menjadi energi',
        kartu: [
          { id: 'listrik', label: 'listrik', icon: '⚡' },
          { id: 'cahaya', label: 'cahaya', icon: '💡' },
          { id: 'kimia', label: 'kimia', icon: '🔋' },
          { id: 'gerak', label: 'gerak', icon: '💨' }
        ],
        kunci: ['listrik', 'cahaya'],
        umpanBalikBenar: 'Rancangan tepat! Dengan memakai colokan dinding, kamu mengubah energi listrik menjadi energi cahaya tanpa bergantung pada baterai.',
        umpanBalikSalah: 'Coba periksa lagi: colokan dinding mengalirkan energi apa, dan lampu meja menghasilkan energi apa?'
      },
      {
        id: 10,
        tipe: 'pilihan_ganda',
        level: 'C6 • Mencipta',
        kasus: 'Saat diuji coba, mobil balon kelompokmu selalu berbelok tajam ke kanan lalu menabrak dinding sebelum udara di balon habis.',
        pertanyaan: 'Langkah perbaikan apa yang paling tepat kamu rancang agar mobil melaju lurus ke depan?',
        pilihan: [
          { id: 'A', label: 'Meniup balon lebih pelan agar tabrakan ke dinding tidak terlalu keras', benar: false },
          { id: 'B', label: 'Meluruskan kedua poros sedotan roda agar sejajar dan menempatkan sedotan balon tepat di tengah lurus ke belakang', benar: true },
          { id: 'C', label: 'Melepas dua roda belakang agar mobil hanya memakai dua roda depan', benar: false },
          { id: 'D', label: 'Menutup setengah lubang sedotan menggunakan selotip agar udara keluar lambat', benar: false }
        ],
        umpanBalikBenar: 'Solusi jitu! Mobil yang terus berbelok biasanya disebabkan oleh poros roda yang miring atau posisi semburan sedotan yang tidak lurus di tengah.',
        umpanBalikSalah: 'Agar mobil berjalan lurus, bagian apa saja yang posisinya harus sejajar dan lurus ke belakang?'
      }
    ],
    refleksi: {
      pertanyaan: 'Perasaanku hari ini:',
      pilihan: [
        { id: 'sedih', label: 'Sedih' },
        { id: 'biasa', label: 'Biasa' },
        { id: 'senang', label: 'Senang' },
        { id: 'sangat-senang', label: 'Sangat senang' }
      ]
    }
  }
};
